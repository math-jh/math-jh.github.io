# frozen_string_literal: true
#
# graph_data.rb — 의존성 그래프 데이터 생성기.
#
# 빌드 끝(:site, :post_write)에 각 글의 "다른 글로의 교차참조"를 모아 force-graph 가
# 읽을 JSON 을 언어별로 떨군다:
#
#   assets/data/dependencies-ko.json , assets/data/dependencies-en.json
#   { "nodes": [{id,title,url,category,weight}],
#     "links": [{source,target,weight,relation,relations}] }
#
#   node = 글,  edge = 분류된 인용. 링크 IAL 의 data-lid 로 _data/link_relations.yml
#   에서 relation 을 찾는다. required·weak 은 선수 글 → 후속 글로 방향을 뒤집고,
#   forward 는 현재 글 → 나중 글이라는 원래 방향을 유지한다.
#
# 렌더된 본문(doc.content, 레이아웃·사이드바 제외)만 스캔하므로 nav/사이드바의 글
# 링크는 엣지로 잡히지 않는다. 전역 그래프(/dependencies)와 로컬 그래프(글별 2-hop)가 공유.
#
# git 이 무시하는 글(.gitignore · .git/info/exclude 에 걸린 로컬 전용 글)은 노드로도
# 엣지로도 올리지 않는다 (local_only_posts).
require "json"
require "fileutils"
require "digest"
require "open3"

module GraphData
  LANGS = %w[ko en].freeze
  RELATION_PRIORITY = { "weak" => 0, "forward" => 1, "required" => 2 }.freeze
  RECOMMENDATION_LIMIT = 3

  # 분류가 끝난 링크만 그래프에 넣는다. 보통 post_write 시점의 d.content 는 raw
  # Markdown이지만 빌드 경로에 따라 렌더된 HTML일 수도 있으므로 두 표현을 모두 지원한다.
  RAW_LID_LINK_RE = %r!\]\((/(?:ko|en)/[A-Za-z0-9_\-/]+?)(?:#[^)\s]*)?\)\{:[^}]*\bdata-lid=["']([^"']+)["'][^}]*\}!.freeze
  HTML_ANCHOR_RE = %r{<a\b[^>]*>}.freeze
  HTML_HREF_RE = %r{\bhref=["'](/(?:ko|en)/[A-Za-z0-9_\-/]+?)(?:#[^"']*)?["']}.freeze
  HTML_LID_RE = /\bdata-lid=["']([^"']+)["']/.freeze


  module_function

  # 카테고리는 URL 에서 뽑는다: /ko/math/category_theory/slug -> "category_theory"
  def category_of(doc)
    seg = doc.url.split("/").reject(&:empty?)
    return seg[-2] if seg.length >= 3
    seg.length >= 2 ? seg[1] : ""
  end

  def norm(url)
    url.to_s.sub(/#.*\z/, "").sub(/\.html\z/, "").sub(%r{/\z}, "")
  end

  # _data/categories.yml 의 subjects("Math / Set Theory" → {ko, section, hue, sat, l})를
  # slug(set_theory) → hue 로.
  def hue_map(site)
    map = {}
    subjects(site).each do |key, val|
      next unless val.is_a?(Hash) && val["hue"]

      map[slug_of(key)] = val["hue"]
    end
    map
  end

  # slug → family(필터 칩·family 색). subjects 의 section 을 sections 의 family 로 옮긴다.
  # 예전에는 이 표가 여기 상수로 하드코딩돼 있었고, 거기 빠진 카테고리(복소해석학·
  # 복소기하학·층론·스택·유도대수기하·GW)가 조용히 "misc" 로 떨어져 그래프에서
  # 채도 0 의 회색 노드로 그려졌다. 이제 categories.yml 한 곳에서 파생한다.
  def family_map(site)
    sections = (site.data["categories"] || {})["sections"] || {}
    map = {}
    subjects(site).each do |key, val|
      next unless val.is_a?(Hash)

      section = sections[val["section"]] || {}
      map[slug_of(key)] = section["family"] || "misc"
    end
    map
  end

  def subjects(site)
    ((site.data["categories"] || {})["subjects"] || {})
  end

  # 필터 칩용 family 목록. Graph_page.js 가 data.families 로 받는다 — 예전엔 거기
  # FAMILIES 상수로 한 벌 더 있어서, categories.yml 에 family 를 추가해도 JS 가
  # 모르면 그 노드가 조용히 "misc"(채도 0 회색)로 떨어졌다.
  def families(site)
    ((site.data["categories"] || {})["families"] || {}).map do |key, val|
      { key: key, label: val["label"], label_ko: val["label_ko"], hue: val["hue"] }
    end
  end

  # 색인 패널의 과목 표시명과 순서 (categories.yml 의 subjects 순서 그대로).
  def categories(site)
    subjects(site).map do |key, val|
      { key: slug_of(key), label: key.split(" / ").last, label_ko: val["ko"] }
    end
  end

  def slug_of(category)
    category.to_s.split(" / ").last.to_s.downcase.gsub(" ", "_")
  end

  def color_for(cat, hmap)
    h = hmap[cat]
    h ? "hsl(#{h}, 55%, 60%)" : "#8a8f98" # hues 없는 카테고리(llm_workshop 등)는 회색
  end

  # lid → relation. 레코드 없는 lid 와 그래프가 받지 않는 값은 미분류로 본다.
  def relation_of(site, lid)
    record = (site.data["link_relations"] || {})[lid]
    relation = record.is_a?(Hash) ? record["relation"] : nil
    RELATION_PRIORITY.key?(relation) ? relation : nil
  end

  def classified_links(site, text)
    found = []
    text.to_s.scan(RAW_LID_LINK_RE) do |url, lid|
      relation = relation_of(site, lid)
      found << [url, relation] if relation
    end
    text.to_s.scan(HTML_ANCHOR_RE) do |anchor|
      href = anchor.match(HTML_HREF_RE)
      lid = anchor.match(HTML_LID_RE)
      relation = lid && relation_of(site, lid[1])
      found << [href[1], relation] if href && relation
    end
    found
  end

  # Build the citation-level semantic model once and share it between the graph
  # JSON and the per-post reading blocks.  `classified_by_source` deliberately
  # records self-links and links to pages outside the graph: the display contract
  # is "hide everything when this post has no classified IAL at all", not "hide
  # everything when this post has no usable inter-post edge".
  def dependency_model(site, lang)
    docs = site.posts.docs.select { |d| d.url.start_with?("/#{lang}/math/") }
    by_url = {}
    docs.each { |d| by_url[norm(d.url)] = d }

    classified_by_source = {}
    cited_pairs = {}
    docs.each do |d|
      src = norm(d.url)
      links = classified_links(site, d.content)
      classified_by_source[src] = true unless links.empty?

      links.each do |raw_target, relation|
        tgt = norm(raw_target)
        next if tgt == src || !by_url.key?(tgt)

        key = [src, tgt]
        entry = (cited_pairs[key] ||= {
          counts: Hash.new(0), weight: 0, relation: "weak"
        })
        entry[:counts][relation] += 1
        entry[:weight] += 1
        if RELATION_PRIORITY[relation] > RELATION_PRIORITY[entry[:relation]]
          entry[:relation] = relation
        end
      end
    end

    {
      docs: docs,
      by_url: by_url,
      classified_by_source: classified_by_source,
      cited_pairs: cited_pairs
    }
  end

  def reading_entry(doc, extra = {})
    {
      "title" => (doc.data["title"] || doc.basename).to_s,
      "url" => doc.url
    }.merge(extra)
  end

  def reachable_from(start, adjacency)
    seen = {}
    stack = Array(adjacency[start]).dup
    until stack.empty?
      node = stack.pop
      next if seen[node]

      seen[node] = true
      stack.concat(Array(adjacency[node]))
    end
    seen
  end

  # Stable topological ranking of recommendation candidates.  Required paths
  # win over every popularity signal; within the same available frontier, direct
  # citation count is the strength signal.  Reciprocal reachability means a
  # required SCC, so those candidates are tied rather than deadlocking the sort.
  def rank_recommendations(candidates, cited_pairs, by_url, index: nil)
    required_adjacency = index&.fetch(:required_adjacency) || begin
      adjacency = Hash.new { |h, k| h[k] = [] }
      cited_pairs.each do |(src, tgt), entry|
        adjacency[tgt] << src if entry[:relation] == "required"
      end
      adjacency
    end

    urls = candidates.keys
    reachability = {}
    memo = index ? index[:reachability] : {}
    urls.each { |url| reachability[url] = (memo[url] ||= reachable_from(url, required_adjacency)) }

    outgoing = Hash.new { |h, k| h[k] = [] }
    indegree = Hash.new(0)
    urls.combination(2) do |left, right|
      left_before = reachability[left][right]
      right_before = reachability[right][left]
      next if left_before == right_before # incomparable, or in the same SCC

      source, target = left_before ? [left, right] : [right, left]
      outgoing[source] << target
      indegree[target] += 1
    end

    sort_key = lambda do |url|
      candidate = candidates[url]
      doc = by_url[url]
      relation_rank = candidate[:relations].map { |r| RELATION_PRIORITY[r] }.max || 0
      [
        -candidate[:strength],
        -relation_rank,
        doc.data["weight"] ? doc.data["weight"].to_i : (1 << 30),
        (doc.data["title"] || doc.basename).to_s,
        url
      ]
    end

    ready = urls.select { |url| indegree[url].zero? }.sort_by(&sort_key)
    ordered = []
    until ready.empty?
      url = ready.shift
      ordered << url
      outgoing[url].each do |target|
        indegree[target] -= 1
        if indegree[target].zero?
          ready << target
          ready.sort_by!(&sort_key)
        end
      end
    end

    # The SCC rule above should make the candidate constraint graph acyclic.
    # Keep an explicit deterministic fallback so malformed future data cannot
    # make recommendations disappear silently.
    ordered.concat((urls - ordered).sort_by(&sort_key))
    ordered
  end

  # semantic_navigation 이 글마다 cited_pairs·docs 전체를 다시 훑으면 글 수의 제곱이 된다
  # (2026-10-31: watch 리빌드마다 742회 × ~4ms = 3.1s). 그래서 모델 하나에 대해 한 번만
  # 색인을 만든다 — 글별로 걸린 인용 쌍, required 역방향 인접 목록, 카테고리별 글, 도달
  # 집합 메모. 모델 Hash 안에 두므로 그 빌드가 끝나면 같이 버려진다. 목록은 원래 순회
  # 순서(cited_pairs·docs 삽입 순서)를 그대로 지켜 후보 삽입 순서와 동점 처리가 같다.
  def navigation_index(model)
    model[:navigation_index] ||= begin
      pairs_by_url = Hash.new { |h, k| h[k] = [] }
      required_adjacency = Hash.new { |h, k| h[k] = [] }
      model[:cited_pairs].each do |pair, entry|
        src, tgt = pair
        pairs_by_url[src] << [pair, entry]
        pairs_by_url[tgt] << [pair, entry]
        required_adjacency[tgt] << src if entry[:relation] == "required"
      end
      docs_by_category = Hash.new { |h, k| h[k] = [] }
      model[:docs].each { |doc| docs_by_category[category_of(doc)] << doc }
      {
        pairs_by_url: pairs_by_url,
        required_adjacency: required_adjacency,
        docs_by_category: docs_by_category,
        reachability: {}
      }
    end
  end

  def semantic_navigation(site, lang, current_url, limit: RECOMMENDATION_LIMIT, model: nil)
    model ||= dependency_model(site, lang)
    current = norm(current_url)
    return nil unless model[:classified_by_source][current]

    index = navigation_index(model)
    pairs = index[:pairs_by_url].fetch(current, [])

    required = []
    weak = []
    pairs.each do |(src, tgt), entry|
      next unless src == current

      target_doc = model[:by_url][tgt]
      case entry[:relation]
      when "required"
        required << reading_entry(target_doc)
      when "weak"
        weak << reading_entry(target_doc)
      end
    end

    entry_sort = lambda do |entry|
      doc = model[:by_url][norm(entry["url"])]
      [doc.data["weight"] ? doc.data["weight"].to_i : (1 << 30), entry["title"], entry["url"]]
    end
    required.sort_by!(&entry_sort)
    weak.sort_by!(&entry_sort)

    candidates = {}
    add_candidate = lambda do |url, relation, strength|
      candidate = (candidates[url] ||= { strength: 0, relations: [] })
      candidate[:strength] += strength
      candidate[:relations] << relation unless candidate[:relations].include?(relation)
    end

    pairs.each do |(src, tgt), entry|
      if tgt == current && %w[required weak].include?(entry[:relation])
        add_candidate.call(src, entry[:relation], entry[:weight])
      elsif src == current && entry[:relation] == "forward"
        add_candidate.call(tgt, "forward", entry[:weight])
      end
    end

    current_doc = model[:by_url][current]
    current_weight = current_doc.data["weight"]&.to_i
    weight_next_doc = if current_weight
      index[:docs_by_category].fetch(category_of(current_doc), [])
        .select do |doc|
          doc_weight = doc.data["weight"]&.to_i
          doc_weight && doc_weight > current_weight
        end
        .min_by do |doc|
          [doc.data["weight"].to_i, (doc.data["title"] || doc.basename).to_s, doc.url]
        end
    end
    weight_next_url = weight_next_doc && norm(weight_next_doc.url)

    next_reads = rank_recommendations(candidates, model[:cited_pairs], model[:by_url], index: index)
      .reject { |url| url == weight_next_url }
      .first(limit)
      .map do |url|
        candidate = candidates[url]
        reading_entry(model[:by_url][url], {
          "strength" => candidate[:strength],
          "relations" => candidate[:relations]
        })
      end

    {
      "required" => required,
      "weak" => weak,
      "weight_next" => weight_next_doc && reading_entry(weight_next_doc),
      "next" => next_reads
    }
  end

  # git 이 무시하는 글의 repo 상대 경로. 로컬 전용 글(미발행 연구 스트림)이 여기에 든다.
  # 무시 규칙에 걸려도 추적되는 글과, 아직 커밋하지 않았을 뿐 무시되지 않는 새 글은
  # 들지 않는다. git 을 못 부르면 아무것도 숨기지 않는다.
  def local_only_posts(site)
    out, status = Open3.capture2(
      "git", "-C", site.source, "ls-files", "--others", "--ignored",
      "--exclude-standard", "-z", "--", "_posts", err: File::NULL
    )
    return {} unless status.success?

    out.split("\0").to_h { |path| [path, true] }
  rescue SystemCallError
    {}
  end

  # Semantic dependency data for /<lang>/dependencies only.
  #
  # Aggregation happens twice. First, all citations from A to B are collapsed and
  # required wins over forward/weak. Then semantic directions are assigned and
  # reciprocal citations that reinforce the same prerequisite direction are merged.
  def build_dependencies(site, lang)
    hmap = hue_map(site)
    fmap = family_map(site)
    model = dependency_model(site, lang)
    local_only = local_only_posts(site)
    docs = model[:docs].reject { |d| local_only[d.relative_path] }
    drawn = docs.to_h { |d| [norm(d.url), true] }

    nodes = docs.map do |d|
      cat = category_of(d)
      {
        id: norm(d.url),
        title: (d.data["title"] || d.basename).to_s,
        url: d.url,
        category: cat,
        weight: d.data["weight"]&.to_i,
        hue: (hmap[cat] || 0),
        family: (fmap[cat] || "misc"),
        color: color_for(cat, hmap)
      }
    end

    directed = {}
    model[:cited_pairs].each do |(src, tgt), entry|
      next unless drawn[src] && drawn[tgt]

      relation = entry[:relation]
      edge_key = relation == "forward" ? [src, tgt] : [tgt, src]
      edge = (directed[edge_key] ||= {
        counts: Hash.new(0), weight: 0, relation: "weak"
      })
      entry[:counts].each { |kind, count| edge[:counts][kind] += count }
      edge[:weight] += entry[:weight]
      if RELATION_PRIORITY[relation] > RELATION_PRIORITY[edge[:relation]]
        edge[:relation] = relation
      end
    end

    links = directed.map do |(source, target), entry|
      {
        source: source,
        target: target,
        weight: entry[:weight],
        relation: entry[:relation],
        relations: entry[:counts]
      }
    end
    { nodes: nodes, links: links, families: families(site), categories: categories(site), classified: true }
  end
end

# incremental 빌드에서 semantic_navigation 이 바뀐 글만 다시 렌더한다.
#
# 관계는 _data/link_relations.yml 에 있고 Jekyll incremental 은 _data 를 의존성으로
# 추적하지 않는다. 그래서 글별 semantic_navigation 의 지문을 캐시 디렉토리에 남겨 두고,
# 다음 빌드에서 지문이 달라진 글에 regenerate 를 건다. 이 장치가 있어서
# ~/.local/bin/jekyll-data-rebuild-guard.py 가 원장 변경을 clean start 사유에서 뺀다
# (둘은 한 쌍이다 — 이걸 지우면 guard 의 INCREMENTAL_SAFE_DATA 에서도 원장을 빼야 한다).
module GraphData
  NAVIGATION_FINGERPRINTS = "semantic-navigation-fingerprints.json"

  module_function

  def navigation_fingerprints_path(site)
    site.in_cache_dir(NAVIGATION_FINGERPRINTS)
  end

  def navigation_fingerprint(doc)
    navigation = doc.data["semantic_navigation"]
    navigation ? Digest::SHA256.hexdigest(JSON.generate(navigation)) : "-"
  end

  def load_navigation_fingerprints(site)
    JSON.parse(File.read(navigation_fingerprints_path(site)))
  rescue StandardError
    nil
  end

  # 지문 기록이 없으면(첫 incremental 빌드) 어떤 글이 낡았는지 모르므로 전부 다시 그린다.
  # 메타데이터가 없는 글은 Jekyll 이 어차피 렌더하므로 건드리지 않는다 — regenerate 로
  # 강제하면 Jekyll 이 그 글의 메타데이터를 만들지 않아 다음 빌드에서 또 렌더된다.
  def force_changed_navigation(site)
    previous = load_navigation_fingerprints(site)
    metadata = site.regenerator.metadata
    forced = 0
    site.posts.docs.each do |doc|
      next unless metadata.key?(doc.path)

      fingerprint = navigation_fingerprint(doc)
      next if previous && previous[doc.relative_path] == fingerprint

      doc.data["regenerate"] = true
      forced += 1
    end
    Jekyll.logger.info "Semantic nav:", "#{forced} post(s) regenerated for changed navigation"
  end

  def save_navigation_fingerprints(site)
    fingerprints = site.posts.docs.to_h { |doc| [doc.relative_path, navigation_fingerprint(doc)] }
    path = navigation_fingerprints_path(site)
    FileUtils.mkdir_p(File.dirname(path))
    temporary = "#{path}.tmp-#{Process.pid}"
    File.write(temporary, JSON.generate(fingerprints))
    File.rename(temporary, path)
  end
end

Jekyll::Hooks.register :site, :pre_render do |site|
  GraphData::LANGS.each do |lang|
    model = GraphData.dependency_model(site, lang)
    site.posts.docs.each do |doc|
      next unless doc.url.start_with?("/#{lang}/math/")

      doc.data.delete("semantic_navigation")
      navigation = GraphData.semantic_navigation(site, lang, doc.url, model: model)
      doc.data["semantic_navigation"] = navigation if navigation
    end
  end
  GraphData.force_changed_navigation(site) if site.incremental?
end

# 쓰기가 끝난 빌드만 기록한다. 빌드가 중간에 죽으면 이전 지문이 남아 다음 빌드가 다시 잡는다.
Jekyll::Hooks.register :site, :post_write do |site|
  GraphData.save_navigation_fingerprints(site) if site.incremental?
end

Jekyll::Hooks.register :site, :post_write do |site|
  dir = File.join(site.dest, "assets", "data")
  GraphData::LANGS.each do |lang|
    data = GraphData.build_dependencies(site, lang)
    next if data[:nodes].empty?
    FileUtils.mkdir_p(dir)
    File.write(File.join(dir, "dependencies-#{lang}.json"), JSON.generate(data))
  end
end
