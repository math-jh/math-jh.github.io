# frozen_string_literal: true
#
# notation_index.rb — 기호 찾아보기(/ko/notations)에 빌드에 들어온 글의 기호만 남긴다.
#
# _data/notations.yml 의 defs 가운데 이번 빌드에 없는 글을 가리키는 것을 빼고, 그래서 defs 가
# 하나도 안 남은 기호와 비어 버린 과목도 뺀다. 프로덕션은 초안을 읽지 않으므로 발행된 글의
# 기호만 실리고, dev 서버(--unpublished)에서는 초안의 기호도 보인다. 처음부터 defs 가 없는
# 관례 문자는 그대로 둔다.
module NotationIndex
  module_function

  def filter(groups, urls)
    groups.filter_map do |group|
      kept = %w[conventions items].to_h { |kind| [kind, rows(group[kind], urls)] }
      next if kept["conventions"].none? { |row| row["defs"]&.any? } && kept["items"].empty?

      group.merge(kept)
    end
  end

  def rows(list, urls)
    Array(list).filter_map do |row|
      next row if Array(row["defs"]).empty?

      defs = row["defs"].select { |d| urls.include?(d["url"].split("#").first) }
      row.merge("defs" => defs) unless defs.empty?
    end
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  groups = site.data["notations"] or next
  urls = site.posts.docs.to_h { |post| [post.url, true] }
  site.data["notations"] = NotationIndex.filter(groups, urls)
end
