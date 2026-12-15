# frozen_string_literal: true

# _config.yml 의 google_noindex_en_posts 가 켜져 있으면 영어 글(posts 의 /en/…)을
# sitemap.xml 에서 빼고 /sitemap-en.xml 에 따로 낸다.
#
# 그 글들에는 _includes/seo.html 이 googlebot 전용 noindex 를 내므로, robots.txt 가 모든
# 검색엔진에 알리는 sitemap.xml 로 같은 글을 제출하지 않는다. sitemap-en.xml 은 robots.txt
# 에도 페이지에도 걸지 않는다. 색인 모니터(scripts/index-monitor/inspect_monitor.py)와
# IndexNow 제출기(scripts/indexnow/submit.py)가 두 파일을 합쳐 배포된 글 목록으로 읽어,
# 영어 글을 계속 점검하고 Bing·Naver 에 제출한다 (service-map contracts.google-noindex-en-posts).
#
# 글을 빼는 방법은 jekyll-sitemap 이 존중하는 `sitemap: false` 이다. 원래 sitemap: false 인
# 글은 어느 쪽에도 넣지 않는다 — 옮긴 글에만 sitemap_en 을 달아 sitemap-en.xml 이 그것만 고른다.
module SitemapEnPosts
  TEMPLATE = <<~XML
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    {%- for doc in site.posts -%}{%- if doc.sitemap_en %}
      <url>
        <loc>{{ doc.url | replace:'/index.html','/' | absolute_url | xml_escape }}</loc>
        {%- if doc.last_modified_at or doc.date %}
        <lastmod>{{ doc.last_modified_at | default: doc.date | date_to_xmlschema }}</lastmod>
        {%- endif %}
      </url>
    {%- endif -%}{%- endfor %}
    </urlset>
  XML

  module_function

  def enabled?(site)
    site.config["google_noindex_en_posts"] == true
  end

  def en_post?(doc)
    doc.url.start_with?("/en/")
  end

  class Generator < Jekyll::Generator
    safe true
    priority :lowest

    def generate(site)
      return unless SitemapEnPosts.enabled?(site)

      moved = site.posts.docs.select do |doc|
        next false unless SitemapEnPosts.en_post?(doc) && doc.data["sitemap"] != false

        doc.data["sitemap"] = false
        doc.data["sitemap_en"] = true
      end
      return if moved.empty?

      page = Jekyll::PageWithoutAFile.new(site, site.source, "", "sitemap-en.xml")
      # 소스 파일이 없는 페이지에는 평범한 Time 을 심는다 (hide_empty_subject_pages.rb 의
      # 2026-07-18 사고: 날짜 플러그인이 없는 파일을 stat 하다 빌드가 죽었다).
      page.data.merge!(
        "layout"           => nil,
        "permalink"        => "/sitemap-en.xml",
        "sitemap"          => false,
        "last_modified_at" => moved.map(&:date).max
      )
      page.content = TEMPLATE
      site.pages << page
    end
  end
end
