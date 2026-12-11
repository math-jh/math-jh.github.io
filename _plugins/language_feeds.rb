# 언어별·카테고리별 Atom 피드를 만든다. jekyll-feed 가 만드는 /feed.xml 은 그대로 둔다
# (기존 구독자 보호). 그쪽은 한·영 글이 섞인 최근 10편이고, 여기서는 언어와 과목으로 나눈다.
#
#   /ko/feed.xml               한국어 글 전체 (최근 LIMIT 편)
#   /en/feed.xml               영어 글 전체
#   /ko/<slug>/feed.xml        한 과목의 한국어 글 (과목홈 /ko/<slug>/ 옆)
#   /en/<slug>/feed.xml        한 과목의 영어 글
#
# slug 는 과목홈과 같은 규칙이다 (HideEmptySubjectPages.slug_for: " / " 뒤를 소문자로,
# 공백을 _ 로). 카테고리는 _data/categories.yml 의 subjects 에 있는 것만 만든다.
# 글이 하나도 없는 (카테고리, 언어) 조합은 피드를 만들지 않는다.
#
# 엔트리 본문은 description(없으면 excerpt) 요약만 싣는다. 본문 수식은 브라우저에서
# KaTeX 로 렌더하므로 피드 리더에서는 TeX 원문이 그대로 보이기 때문이다. 전문은 링크로.
#
# 만든 피드 URL 표는 site.data["language_feeds"] 로 노출한다:
#   { "ko" => { "_all" => "/ko/feed.xml", "Math / Group Theory" => "/ko/group_theory/feed.xml", … },
#     "en" => { … } }
# _includes/head.html 의 <link rel="alternate"> 와 _includes/footer.html 의 피드 링크가 쓴다.
#
# 템플릿은 _includes/feed/atom.xml. 생성 페이지는 소스 파일이 없으므로 last_modified_at 에
# 평범한 Time 을 심는다 (hide_empty_subject_pages.rb 의 2026-07-18 사고 주석 참고).
#
# serve --incremental 의 watch 리빌드에서는 피드를 다시 만들지 않는다. 소스 없는 페이지라
# Regenerator 가 매번 다시 렌더하는데, 글을 저장할 때마다 피드 전부를 렌더할 이유가 없다.
# 프로세스의 첫 빌드(서버 재시작·scripts/dev/full-rebuild.sh·새벽 정기 재시작)에서 만들고,
# 그 뒤로는 출력 파일이 있으면 건너뛴다 — 새 과목의 첫 글처럼 파일이 없는 피드는 만든다.
# 일회성 build(CI)에는 영향이 없다. listing_regen_gate.rb 와 같은 자리(Regenerator)를 쓴다.

module LanguageFeeds
  LANGS = %w[ko en].freeze
  LIMIT = 20
  ALL = "_all".freeze
  STATE = { written: false } # 이 프로세스에서 쓰기까지 끝난 빌드가 있었나

  module Regen
    def regenerate?(document)
      if LanguageFeeds::STATE[:written] && document.is_a?(Jekyll::Page) && document.data["feed_lang"] &&
         site.config["serving"] && site.incremental? && File.exist?(document.destination(site.dest))
        return false
      end

      super
    end
  end

  module_function

  def lang_of(url)
    LANGS.find { |lang| url.start_with?("/#{lang}/") }
  end

  def slug_for(category)
    category.split(" / ").last.to_s.downcase.tr(" ", "_")
  end

  def label_for(category, info, lang)
    return category.split(" / ").last if lang == "en"

    (info && info["ko"]) || category.split(" / ").last
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  subjects = (site.data["categories"] || {})["subjects"] || {}

  buckets = Hash.new { |hash, key| hash[key] = [] }
  site.posts.docs.each do |doc|
    lang = LanguageFeeds.lang_of(doc.url)
    next if lang.nil?

    buckets[[LanguageFeeds::ALL, lang]] << doc
    Array(doc.data["categories"]).each do |category|
      buckets[[category, lang]] << doc if subjects.key?(category)
    end
  end

  table = LanguageFeeds::LANGS.each_with_object({}) { |lang, acc| acc[lang] = {} }
  site_title = site.config["title"].to_s
  separator = site.config["title_separator"] || "-"

  buckets.each do |(category, lang), docs|
    recent = docs.sort_by(&:date).reverse.first(LanguageFeeds::LIMIT)
    next if recent.empty?

    if category == LanguageFeeds::ALL
      dir = lang
      title = lang == "en" ? "#{site_title} (English)" : site_title
      subtitle = lang == "en" ? site.config["description_en"] : site.config["description"]
    else
      dir = File.join(lang, LanguageFeeds.slug_for(category))
      label = LanguageFeeds.label_for(category, subjects[category], lang)
      title = "#{site_title} #{separator} #{label}"
      subtitle = subjects[category] && subjects[category]["excerpt_#{lang}"]
    end
    url = "/#{dir}/feed.xml"

    page = Jekyll::PageWithoutAFile.new(site, site.source, dir, "feed.xml")
    page.data.merge!(
      "layout"           => nil,
      "permalink"        => url,
      "sitemap"          => false,
      "feed_lang"        => lang,
      "feed_category"    => category == LanguageFeeds::ALL ? nil : category,
      "feed_title"       => title,
      "feed_subtitle"    => subtitle,
      "feed_posts"       => recent,
      "last_modified_at" => recent.first.date
    )
    page.content = "{% include feed/atom.xml %}"
    site.pages << page
    table[lang][category] = url
  end

  site.data["language_feeds"] = table
  Jekyll.logger.info "LanguageFeeds:",
                     "built #{table['ko'].size} ko / #{table['en'].size} en"
end

Jekyll::Regenerator.prepend(LanguageFeeds::Regen)

# 쓰기까지 끝난 빌드가 있어야 건너뛰기 시작한다 (첫 빌드가 중간에 실패하면 다음 빌드가 만든다).
Jekyll::Hooks.register :site, :post_write do |_site|
  LanguageFeeds::STATE[:written] = true
end
