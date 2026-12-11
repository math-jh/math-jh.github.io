# frozen_string_literal: true
#
# draft_listing.rb — 과목홈 맨 아래 「준비 중인 글」 목록의 데이터.
#
# `published: false` 초안은 Jekyll 이 site.posts 에서 빼므로 Liquid 로는 보이지 않는다.
# 그래서 _posts 의 파일을 직접 훑어 frontmatter 만 읽고, 제목·순서만 site.data 로 넘긴다.
# 본문은 읽지도 싣지도 않는다 (목록은 제목만 보여 준다).
#
#   site.data["draft_posts"] = {
#     "Math / Sheaf Theory" => { "ko" => [ { "title" => …, "weight" => 4, "group" => … }, … ] },
#     …
#   }
#
# 목록에서 빠지는 것:
#   - `draft_list: false` 를 적은 초안 (공개 목록에 올리고 싶지 않은 글)
#   - `revising: true` 인 글 — 프로덕션에서는 scripts/ci/freeze_revising_posts.py 가 마지막
#     판본으로 되돌려 발행하므로 초안이 아니다 (옛 규약의 published: false + revising 포함)
#   - 이미 site.posts 에 들어 있는 글 — `serve --unpublished` 에서는 초안이 보통 카드로
#     뜨므로 목록에 또 넣지 않는다. 그 모드에서 목록을 미리 보려면 DRAFT_LIST_PREVIEW=1.
#
# _layouts/archive_custom.html → _includes/subject-drafts.html 이 이 데이터를 그린다.
# site.data 에 넣으므로 listing_regen_gate.rb 의 structure 지문에 자동으로 들어간다.
require "yaml"

module DraftListing
  LANGS = %w[ko en].freeze
  FM_RE = /\A---\s*\r?\n(.*?)\r?\n---\s*(\r?\n|\z)/m.freeze
  # YAML 파싱 전에 거르는 값싼 검사 (글 ~1700개를 리빌드마다 다 파싱하지 않도록)
  UNPUB_RE = /^published:\s*false\s*$/.freeze

  module_function

  def front_matter(path)
    head = File.read(path, 64 * 1024, encoding: "UTF-8").scrub
    m = FM_RE.match(head) or return nil
    return nil unless UNPUB_RE.match?(m[1])

    data = YAML.safe_load(m[1], permitted_classes: [Date, Time], aliases: true)
    data.is_a?(Hash) ? data : nil
  rescue StandardError => e
    Jekyll.logger.warn "DraftListing:", "#{path}: #{e.message}"
    nil
  end

  def lang_of(rel_path, permalink)
    seg = rel_path.split("/").find { |s| LANGS.include?(s) }
    return seg if seg

    LANGS.find { |lang| permalink.to_s.start_with?("/#{lang}/") }
  end

  def category_of(data)
    cats = data["categories"] || data["category"]
    cats = cats.first if cats.is_a?(Array)
    cats.is_a?(String) ? cats.strip : nil
  end

  def build(site)
    posts_dir = site.in_source_dir("_posts")
    published_paths = site.posts.docs.map { |d| File.expand_path(d.path) }.to_h { |p| [p, true] }
    force = ENV["DRAFT_LIST_PREVIEW"] == "1"
    out = {}

    Dir.glob(File.join(posts_dir, "**", "*.{md,markdown,html}")).sort.each do |path|
      next if !force && published_paths[File.expand_path(path)]

      data = front_matter(path) or next
      next unless data["published"] == false
      next if data["revising"] == true
      next if data["draft_list"] == false

      rel = path.delete_prefix(site.source + "/")
      lang = lang_of(rel, data["permalink"]) or next
      category = category_of(data) or next
      title = data["title"].to_s.strip
      next if title.empty?

      ((out[category] ||= {})[lang] ||= []) << {
        "title" => title,
        "weight" => data["weight"].is_a?(Numeric) ? data["weight"] : 9999,
        "group" => data["group"],
      }
    end

    out.each_value do |by_lang|
      by_lang.each_value { |list| list.sort_by! { |d| [d["weight"], d["title"]] } }
    end
    out
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  site.data["draft_posts"] = DraftListing.build(site)
end
