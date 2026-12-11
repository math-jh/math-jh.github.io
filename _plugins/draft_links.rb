# frozen_string_literal: true
#
# draft_links.rb — 프로덕션에서 아직 발행하지 않은 글(초안)을 다루는 두 가지.
#
# `published: false` 초안은 프로덕션에 페이지가 없다. _posts 를 훑어 초안의 주소 → 제목 표를
# 만들고 (frontmatter 만 읽는다), 그 표로
#   1. 찾아보기(/ko/terms 와 오버레이용 assets/data/terms.json)에서 초안을 가리키는 위치를
#      뺀다. site.data["terms"] 를 읽은 직후에 거르므로 두 페이지가 같이 따른다. 위치가 모두
#      초안이던 항목은 숨기고, 숨긴 항목을 가리키는 「참고」(see)도 뺀다. 초안 제목을 목록으로
#      내보이지 않기 위해서다 — 초안을 발행하면 다음 빌드에 저절로 돌아온다.
#   2. 글·페이지의 최종 HTML(레이아웃까지, 사이드바 글 목록 포함)에서 초안으로 가는 <a> 에
#      data-draft-title="제목" 을 단다. 클릭은 assets/js/custom/Draft_links.js 가 받아
#      _layouts/default.html 의 안내 창을 띄운다 (404 대신 「아직 발행하지 않은 글」).
#
# 초안으로 치지 않는 것:
#   - `revising: true` 인 글 — 프로덕션에서는 scripts/ci/freeze_revising_posts.py 가 마지막
#     판본으로 되돌려 발행한다.
#   - 이미 site.posts 에 있는 글 — dev 서버(`serve --unpublished`)에서는 초안도 발행 글처럼
#     뜨므로 표가 비고, 아무 링크도 바뀌지 않는다.
require "cgi"
require "yaml"

module DraftLinks
  FM_RE = /\A---\s*\r?\n(.*?)\r?\n---\s*(\r?\n|\z)/m.freeze
  # YAML 파싱 전에 거르는 값싼 검사 (글 ~1700개를 빌드마다 다 파싱하지 않도록)
  UNPUB_RE = /^published:\s*false\s*$/.freeze
  A_RE = /<a\b[^>]*>/i.freeze
  HREF_RE = /\shref\s*=\s*(["'])(.*?)\1/im.freeze

  @titles = {}
  @any_re = nil # 초안 주소 중 하나라도 들어 있나 — 대부분의 페이지를 한 번의 검색으로 건너뛴다
  class << self
    attr_accessor :titles, :any_re
  end

  module_function

  def front_matter(path)
    head = File.read(path, 64 * 1024, encoding: "UTF-8").scrub
    m = FM_RE.match(head) or return nil
    return nil unless UNPUB_RE.match?(m[1])

    data = YAML.safe_load(m[1], permitted_classes: [Date, Time], aliases: true)
    data.is_a?(Hash) ? data : nil
  rescue StandardError => e
    Jekyll.logger.warn "DraftLinks:", "#{path}: #{e.message}"
    nil
  end

  # 주소를 표의 키로: 사이트 주소·쿼리·앵커·끝의 / 와 .html 을 뗀다. 사이트 밖 주소는 nil.
  def key(href, site_url)
    h = href.to_s.strip
    h = h.delete_prefix(site_url) if site_url && !site_url.empty? && h.start_with?(site_url)
    return nil unless h.start_with?("/") && !h.start_with?("//")

    h = h.split(/[?#]/, 2).first.to_s.chomp("/").delete_suffix(".html")
    h.empty? ? nil : h
  end

  def build(site)
    published = site.posts.docs.to_h { |d| [File.expand_path(d.path), true] }
    site_url = site.config["url"].to_s
    titles = {}
    Dir.glob(File.join(site.in_source_dir("_posts"), "**", "*.{md,markdown,html}")).sort.each do |path|
      next if published[File.expand_path(path)]

      data = front_matter(path) or next
      next unless data["published"] == false
      next if data["revising"] == true

      url = key(data["permalink"], site_url) or next
      title = data["title"].to_s.strip
      titles[url] = title unless title.empty?
    end
    titles
  end

  # 초안으로 가는 <a> 에 data-draft-title 을 단다. 바뀐 것이 없으면 nil.
  def mark(html, titles, site_url)
    changed = false
    out = html.gsub(A_RE) do |tag|
      next tag if tag.include?("data-draft-title")

      href = tag[HREF_RE, 2] or next tag
      title = titles[key(CGI.unescapeHTML(href), site_url)] or next tag
      changed = true
      tag.sub(/\s*>\z/, %( data-draft-title="#{CGI.escapeHTML(title)}">))
    end
    changed ? out : nil
  end

  # _data/terms.yml 의 { 글자 => [항목, …] } 에서 초안을 가리키는 defs·refs 를 뺀다.
  # 비게 된 defs·refs 는 키째 지운다 (Liquid 에서는 빈 배열도 참이다). 원래 위치가 있었는데
  # 모두 초안이던 항목은 숨긴다. 숨긴 항목을 가리키는 see 도 뺀다. 숨긴 항목 수를 함께 돌려준다.
  def prune_terms(terms, titles, site_url)
    return [terms, 0] unless terms.is_a?(Hash)

    draft = ->(loc) { loc.is_a?(Hash) && titles.key?(key(loc["url"], site_url)) }
    hidden = {}
    pruned = terms.transform_values do |list|
      next list unless list.is_a?(Array)

      list.filter_map do |t|
        next t unless t.is_a?(Hash) && (t["defs"] || t["refs"])

        locs = %w[defs refs].to_h { |k| [k, Array(t[k]).reject(&draft)] }
        if locs.values.all?(&:empty?)
          hidden[t["id"]] = true
          next nil
        end
        t = t.dup
        locs.each { |k, v| v.empty? ? t.delete(k) : t[k] = v }
        t
      end
    end
    return [pruned, 0] if hidden.empty?

    pruned = pruned.transform_values do |list|
      next list unless list.is_a?(Array)

      list.map do |t|
        next t unless t["see"].is_a?(Array) && t["see"].any? { |s| hidden[s["id"]] }

        t = t.dup
        see = t["see"].reject { |s| hidden[s["id"]] }
        see.empty? ? t.delete("see") : t["see"] = see
        t
      end
    end
    [pruned, hidden.size]
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  titles = DraftLinks.build(site)
  DraftLinks.titles = titles
  DraftLinks.any_re = titles.empty? ? nil : Regexp.union(titles.keys)
  next if titles.empty?

  site.data["terms"], hidden = DraftLinks.prune_terms(site.data["terms"], titles, site.config["url"].to_s)
  Jekyll.logger.info "DraftLinks:", "#{titles.size} drafts, #{hidden} draft-only terms hidden"
end

Jekyll::Hooks.register [:posts, :pages], :post_render do |doc|
  next unless DraftLinks.any_re && doc.output_ext == ".html"

  html = doc.output.to_s
  next unless DraftLinks.any_re.match?(html)

  marked = DraftLinks.mark(html, DraftLinks.titles, doc.site.config["url"].to_s)
  doc.output = marked if marked
end
