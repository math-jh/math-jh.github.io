# frozen_string_literal: true
#
# theorem_index.rb — 이름이 붙은 정리를 모아 정리 찾아보기(/ko/theorems)의 데이터를 만든다.
#
#   ::: 정리 5 (중간값 정리)              → 이름 "중간값 정리", 라벨 "정리 5", #thm5
#   ::: misc 주장 4 (Mirror theorem) {#conj4} → 이름 "Mirror theorem", 라벨 "주장 4", #conj4
#
# 대상은 빌드에 들어온 한국어 수학 글의 정리·명제·보조정리·따름정리·주장이다. 프로덕션은 초안을
# 읽지 않으므로 발행된 글만 실리고, dev 서버(--unpublished)에서는 초안의 정리도 보인다. 손으로
# 고치는 데이터는 없고, 글의 상자 머리를 고치면 색인이 따라온다.
#
# site.data.theorem_index = [{ slug, title, items: [{ name, label, post, url }] }]
# 과목 순서는 _data/categories.yml 의 subjects, 과목 안은 글의 weight, 글 안은 나온 순서.
# 상자 머리의 문법은 fenced_theorem_blocks.rb 의 parse_header 를 그대로 쓴다. 상자가 아직
# HTML 로 바뀌기 전이어야 하므로 :post_read 에서 읽는다.
module TheoremIndex
  KINDS = (FencedTheoremBlocks::VOCAB["kinds"]
             .select { |k| k["class"] == "proposition" }.map { |k| k["ko"] } + ["주장"]).freeze
  LABEL_RE = /\A((?:#{KINDS.map { |k| Regexp.escape(k) }.join("|")})[ \t]+\d+)[ \t]*\((.+)\)\z/

  module_function

  def entries(post)
    post.content.to_s.each_line.filter_map do |line|
      head = line.chomp.match(FencedTheoremBlocks::OPEN_RE) or next
      box = FencedTheoremBlocks.parse_header(head[1], line)
      next unless box && box[:type] == :box

      m = box[:label].match(LABEL_RE) or next
      { "name" => m[2].gsub("$$", "$"), "label" => m[1],
        "post" => post.data["title"].to_s, "url" => "#{post.url}##{box[:id]}" }
    end
  end

  def build(site)
    posts = site.posts.docs.select { |post| post.url.start_with?("/ko/math/") }
    by_subject = posts.group_by { |post| Array(post.data["categories"]).first }
    (site.data.dig("categories", "subjects") || {}).filter_map do |key, subject|
      items = (by_subject[key] || [])
                .sort_by { |post| [post.data["weight"].to_f, post.url] }
                .flat_map { |post| entries(post) }
      next if items.empty?

      { "slug" => key.split(" / ").last.downcase.tr(" ", "_"), "title" => subject["ko"], "items" => items }
    end
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  site.data["theorem_index"] = TheoremIndex.build(site)
end
