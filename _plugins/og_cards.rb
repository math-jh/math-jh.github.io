# frozen_string_literal: true
#
# og_cards.rb — 글·과목홈마다 공유 이미지(Open Graph 카드) 주소를 정하고, 그릴 목록을 남긴다.
#
# 그림은 여기서 그리지 않는다. Ruby 쪽에는 래스터 도구가 없어서, 이 플러그인은
#   1. 글과 과목홈에 page.og_card = "/assets/images/og/<주소>.jpg" 를 심고
#      (_includes/seo.html 이 og:image·twitter:image 로 쓴다)
#   2. 빌드가 끝나면 카드마다 필요한 값(제목·과목명·색·스플래시 파일)을
#      .jekyll-cache/og-cards.json 에 적는다.
# 실제 JPEG 는 scripts/og/generate-og-cards.js (node-canvas) 가 그 목록을 읽어 _site 에 쓴다.
# CI 에서는 Jekyll build 바로 뒤 단계다. 로컬에서 보려면 build 뒤에
#   node scripts/og/generate-og-cards.js
#
# 카드 모양: 과목홈 hero 와 같은 135° 과목 색 그라데이션(글은 hero 와 같은 글별 명도),
# 그 위에 과목 스플래시(_plugins/subject_splash.rb 가 만든 SVG, 과목 색으로 칠함), 왼쪽에
# 과목명·제목·사이트명. 스플래시가 없는 과목(쓸 그림이 3개 미만)은 그라데이션만.
# 그 밖의 페이지는 site.og_image 의 기본 카드(같은 스크립트가 그린다)를 쓴다.
#
# 손으로 고른 그림을 쓰고 싶은 페이지는 frontmatter 의 header.og_image 가 이긴다.

require "json"
require "fileutils"

module OgCards
  @cards = nil
  class << self
    attr_accessor :cards
  end

  OUT_DIR = "assets/images/og"
  MANIFEST = ".jekyll-cache/og-cards.json"
  DEFAULT_HUE = 220
  DEFAULT_SAT = 24

  module_function

  def card_url(url)
    path = url.to_s.sub(%r{\A/}, "")
    path = "#{path}index" if path.empty? || path.end_with?("/")
    path = path.sub(/\.html?\z/, "").gsub(%r{[^A-Za-z0-9_\-/]}, "_")
    "/#{OUT_DIR}/#{path}.jpg"
  end

  def lang_of(url)
    url.to_s.start_with?("/en/") ? "en" : "ko"
  end

  def plain(text)
    text.to_s.gsub(/<[^>]+>/, "").gsub(/[*_`$]/, "").gsub(/\s+/, " ").strip
  end

  def subject_name(category, info, lang)
    return category.to_s.split(" / ").last if lang == "en" || info.nil? || info["ko"].to_s.empty?

    info["ko"]
  end

  def sat_of(info)
    v = info && info["sat"]
    v ? v.to_s.to_i : DEFAULT_SAT
  end

  # _layouts/default.html 의 글별 명도(--hero-l)와 같은 규칙: 같은 과목·언어 글을 weight
  # 순으로 놓고 첫 글 31 → 마지막 글 22. 한 편뿐이면 26.
  def lightness_table(site)
    table = {}
    site.posts.docs.group_by { |d| [Array(d.data["categories"]).first, lang_of(d.url)] }.each_value do |docs|
      sorted = docs.sort_by { |d| d.data["weight"].is_a?(Numeric) ? d.data["weight"] : 0 }
      span = sorted.size - 1
      sorted.each_with_index do |d, i|
        table[d.url] = span.positive? ? 31 - (i * 9 / span) : 26
      end
    end
    table
  end

  def build(site)
    subjects = site.data.dig("categories", "subjects") || {}
    splashes = {}
    site.pages.each do |page|
      next unless page.data["layout"] == "archive_custom" && page.data["category"] && page.data["splash"]

      splashes[page.data["category"]] ||= page.data["splash"]
    end
    light = lightness_table(site)
    cards = []

    add = lambda do |item, category, title, l|
      info = subjects[category]
      lang = lang_of(item.url)
      out = card_url(item.url)
      item.data["og_card"] = out
      cards << {
        "out" => out,
        "lang" => lang,
        "title" => plain(title),
        "eyebrow" => category ? subject_name(category, info, lang) : "",
        "hue" => info ? info["hue"].to_i : DEFAULT_HUE,
        "sat" => sat_of(info),
        "l" => l,
        "splash" => category ? splashes[category] : nil,
      }
    end

    site.posts.docs.each do |doc|
      next if doc.data.dig("header", "og_image")

      category = Array(doc.data["categories"]).first
      add.call(doc, category, doc.data["title"], light[doc.url] || 26)
    end
    site.pages.each do |page|
      next unless page.data["layout"] == "archive_custom" && page.data["category"]
      next if page.data.dig("header", "og_image")

      add.call(page, page.data["category"], page.data["title"], 26)
      cards.last["eyebrow"] = page.data["eyebrow"].to_s # 과목홈은 과목명이 제목이라 위에는 섹션명
    end

    default = site.config["og_image"].to_s
    unless default.empty?
      cards << {
        "out" => default.start_with?("/") ? default : "/#{default}",
        "lang" => "ko",
        "title" => site.config["title"].to_s,
        "eyebrow" => site.config["description"].to_s,
        "hue" => DEFAULT_HUE, "sat" => DEFAULT_SAT, "l" => 26, "splash" => nil,
        "default" => true,
      }
    end
    cards
  end
end

if defined?(Jekyll)
  module OgCards
    # SubjectSplash(:low) 가 과목홈에 page.splash 를 심은 다음에 돈다.
    class Generator < Jekyll::Generator
      safe true
      priority :lowest

      def generate(site)
        OgCards.cards = OgCards.build(site)
      end
    end
  end

  Jekyll::Hooks.register :site, :post_write do |site|
    cards = OgCards.cards or next
    path = site.in_source_dir(OgCards::MANIFEST)
    FileUtils.mkdir_p(File.dirname(path))
    File.write(path, JSON.pretty_generate({ "dest" => site.dest, "site_name" => site.config["title"].to_s,
                                           "cards" => cards }))
    Jekyll.logger.info "OgCards:", "#{cards.size} cards listed in #{OgCards::MANIFEST}"
  end
end
