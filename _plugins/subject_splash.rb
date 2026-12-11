# frozen_string_literal: true
#
# subject_splash.rb — 과목홈 hero 뒤에 까는 스플래시를 그 과목 글의 도식으로 빌드 때 만든다.
#
# 손으로 관리할 그림은 없다. 과목마다 이렇게 고른다:
#
#   1. 후보: 그 카테고리의 글이 {% diagram %}·{% interactive %} 로 실제로 쓰는
#      assets/images/**/*.svg (글이 없는 SVG 는 후보가 아니다). assets/diagrams/ 의 .tex 에서
#      tikz-cd 로 그린 가환도표는 뺀다 — 화살표 사각형은 과목이 달라도 모양이 같아서
#      스플래시가 과목을 구별해 주지 못한다.
#   2. 점수: 선 분량(도식 path 의 d 길이) ÷ 글자 수(dvisvgm 글리프 <use> + <text>).
#      채색이 있으면 가산, 아주 작거나 아주 길쭉하면 감점.
#   3. 다양성: 한 글(파일명에서 -N 을 뗀 이름)에서 최대 2개, 크기·분량이 똑같은
#      그림(같은 토러스를 두 글이 쓰는 경우 등)은 하나만.
#      그렇게 고른 그림이 MIN_ITEMS 개 미만이면 그 과목은 스플래시를 만들지 않는다
#      (hero 만 남는다). 글에 그림이 늘면 다음 빌드부터 저절로 생긴다.
#   4. 손 보정 — _data/categories.yml 의 과목에 두 키만 둔다 (둘 다 선택):
#        splash:         [Homology-3, Algebraic_Topology/Covering_Spaces-1]  # 먼저 넣을 그림
#        splash_exclude: [Homology-12]                                       # 후보에서 뺄 그림
#      이름은 파일명(.svg 생략 가능), 과목 폴더/파일명, 또는 assets/images 기준 경로.
#      splash 로 고정한 그림이 앞 슬롯을 차지하고 나머지는 자동으로 채운다. 고정한 그림은
#      가환도표여도 쓰고, MIN_ITEMS 를 셀 때도 넣는다.
#
# 산출: /assets/images/splash/<슬러그>.svg (1600×400). 고른 도식을 오른쪽에 몰린 슬롯
# 6개에 면적 기준 크기로 흩어 놓고, 각 도식을 휘도 mask 로 넣어 흰색으로 칠한다.
# mask 안에서 원래의 흰 칠(TikZ 의 지우개: \Rightarrow·= 의 가운데, 교차 halo, 라벨
# 바탕)은 검정으로 바꾸므로 그 자리가 **구멍**이 된다 — 칠 순서가 그대로라 ⇒ 가운데가
# 비고, 그 뒤에 그린 선은 다시 살아난다. 선과 글자는 흰색, 도형의 면은 원래 색이 흰
# 종이 위에서 진했던 만큼의 회색(옅은 바탕색 면이 흰 덩어리가 되지 않게).
#
# 색은 CSS 가 입힌다: _includes/page__hero.html 이 page.splash 가 있으면 hero 안에
# .page__hero-splash 층을 깔고, _sass/_subject-cards.scss 가 그 층을 과목 색으로 칠한 뒤
# 이 SVG 를 mask-image 로 쓴다. 그래서 색 계조는 categories.yml 의 hue/sat 그대로다.
#
# 파일은 커밋하지 않는다 (빌드 산출물). 글·도식·categories.yml 이 바뀌면 다음 빌드에
# 따라 바뀐다. serve 리빌드에서는 입력(파일 경로·mtime·크기, 보정 키)이 같으면 지난번
# 결과를 그대로 쓴다.

require "fileutils"
require "zlib"

module SubjectSplash
  W = 1600
  H = 400
  MAX_ITEMS = 6
  MIN_ITEMS = 3
  OUT_DIR = "assets/images/splash"

  # [중심 x(비율), 중심 y(비율), 면적(px²), 불투명도]. 앞 슬롯일수록 크고 진하다.
  # 오른쪽에 몰아 제목이 놓이는 왼쪽을 비운다. 모바일은 오른쪽 ~1/4 만 보이므로
  # 0.86·0.95 슬롯이 그 몫이다.
  SLOTS = [
    [0.70, 0.42, 52_000, 0.36],
    [0.86, 0.64, 36_000, 0.30],
    [0.54, 0.30, 30_000, 0.28],
    [0.95, 0.26, 28_000, 0.28],
    [0.62, 0.74, 26_000, 0.24],
    [0.42, 0.66, 18_000, 0.18],
  ].freeze
  MAX_W = 520
  MAX_H = 230

  WHITE = /\A\s*(?:#fff|#ffffff|white)\s*\z/i.freeze
  KEEP = /\A\s*(?:none|transparent|inherit|url\(.*)\z/i.freeze
  NEUTRAL = /\A\s*(?:#000|#000000|black|#fff|#ffffff|white|none|currentColor)\s*\z/i.freeze
  REF_RE = /\{%-?\s*(diagram|interactive)\s+["']?([^\s"'%]+)/.freeze

  CACHE = { metrics: {}, tex: {}, out: {} }

  module_function

  def slug_for(category)
    category.split(" / ").last.to_s.downcase.tr(" ", "_")
  end

  # 카테고리 → 그 글들이 쓰는 SVG (assets/images 기준 상대경로) 목록, 등장 순서대로.
  def pools(site)
    images = File.join(site.source, "assets/images")
    pools = Hash.new { |h, k| h[k] = [] }
    site.posts.docs.each do |doc|
      cats = Array(doc.data["categories"])
      next if cats.empty?

      doc.content.to_s.scan(REF_RE) do |kind, ref|
        rel = ref.sub(%r{\A/?(assets/images/)?}, "")
        rel += ".svg" if kind == "interactive" && !rel.end_with?(".svg")
        next unless rel.end_with?(".svg")
        next unless File.file?(File.join(images, rel))

        cats.each { |c| pools[c] << rel unless pools[c].include?(rel) }
      end
    end
    pools
  end

  # assets/diagrams/<폴더>/<글>.tex 의 %%FIG 블록 → { "글-N.svg" => :tikzcd | :tikz }
  def tex_kinds(source, rel)
    dir = File.dirname(rel)
    article = File.basename(rel, ".svg").sub(/-\d+\z/, "")
    tex = File.join(source, "assets/diagrams", dir, "#{article}.tex")
    return {} unless File.file?(tex)

    key = [tex, File.mtime(tex).to_f, File.size(tex)]
    CACHE[:tex][key] ||= begin
      kinds = {}
      parts = File.read(tex, encoding: "utf-8").split(/^%%FIG (.*)$/)
      parts.drop(1).each_slice(2) do |header, body|
        name = header.to_s[/\(([^()]*\.svg)\)\s*\z/, 1]
        next unless name

        kinds[name] = body.to_s.include?("\\begin{tikzcd}") ? :tikzcd : :tikz
      end
      kinds
    end
  end

  def metrics(source, rel)
    path = File.join(source, "assets/images", rel)
    key = [path, File.mtime(path).to_f, File.size(path)]
    CACHE[:metrics][key] ||= begin
      svg = File.read(path, encoding: "utf-8")
      vb = svg[/<svg\b[^>]*\bviewBox=(['"])([^'"]+)\1/m, 2]
      nums = vb.to_s.split(/[\s,]+/).map(&:to_f)
      body = svg.gsub(%r{<defs\b.*?</defs>}m, "")
      glyphs = body.scan(/<use\b[^>]*href=(['"])#g\d/).size
      texts = body.scan(/<text\b/).size
      dlen = body.scan(/\sd=(['"])(.*?)\1/m).sum { |m| m[1].length } +
             40 * body.scan(/<(?:path|line|rect|circle|ellipse|polyline|polygon)\b/).size
      colors = body.scan(/(?:fill|stroke)=(['"])([^'"]*)\1/).map { |m| m[1] }.reject { |c| c =~ NEUTRAL }
      kind = tex_kinds(source, rel)[File.basename(rel)] || :other
      {
        rel: rel, w: nums[2].to_f, h: nums[3].to_f, glyphs: glyphs, texts: texts, dlen: dlen,
        colored: !colors.empty?, kind: kind, valid: nums.size == 4 && nums[2].positive? && nums[3].positive?
      }
    end
  end

  def score(m)
    s = m[:dlen].to_f / (((m[:glyphs] + 3 * m[:texts]) * 60) + 200)
    s *= 1.3 if m[:colored]
    s *= 0.5 if m[:w] * m[:h] < 4000
    ar = m[:w] / m[:h]
    s *= 0.3 if ar > 6 || ar < 1.0 / 6
    s
  end

  def article_of(rel)
    rel.sub(/-\d+\.svg\z/, "")
  end

  # 보정 키의 이름 하나를 실제 파일로. 후보 안에서 먼저 찾고, 없으면 경로로 본다.
  def resolve(name, pool, source, folder)
    n = name.to_s.strip.sub(%r{\A/?(assets/images/)?}, "")
    n += ".svg" unless n.end_with?(".svg")
    hit = pool.find { |rel| rel == n || rel.end_with?("/#{n}") }
    return hit if hit

    [n, "Math/#{n}", ("#{folder}/#{n}" if folder)].compact.find do |cand|
      File.file?(File.join(source, "assets/images", cand))
    end
  end

  def select(source, pool, info, category)
    folder = pool.first && File.dirname(pool.first)
    excluded = Array(info["splash_exclude"]).map { |n| resolve(n, pool, source, folder) }.compact
    pinned = Array(info["splash"]).map do |n|
      resolve(n, pool, source, folder).tap do |r|
        Jekyll.logger.warn("SubjectSplash:", "'#{category}' splash 의 '#{n}' 를 못 찾았습니다") if r.nil? && defined?(Jekyll)
      end
    end.compact.uniq

    chosen = pinned.map { |rel| metrics(source, rel) }.select { |m| m[:valid] }
    ranked = (pool - pinned - excluded).map { |rel| metrics(source, rel) }
                                       .select { |m| m[:valid] && m[:kind] != :tikzcd }
                                       .sort_by { |m| [-score(m), m[:rel]] }
    ranked.each do |m|
      break if chosen.size >= MAX_ITEMS

      same_article = chosen.count { |c| article_of(c[:rel]) == article_of(m[:rel]) }
      next if same_article >= 2
      next if chosen.any? { |c| c[:w].round == m[:w].round && c[:h].round == m[:h].round && c[:dlen] == m[:dlen] }

      chosen << m
    end
    return [] if chosen.size < MIN_ITEMS

    chosen.first(MAX_ITEMS)
  end

  # ---- 합성 ---------------------------------------------------------------

  SHAPES = %w[path rect circle ellipse polygon polyline line].freeze
  FILL_INK = 1.2 # 면 칠의 진하기 = (1 - 밝기) × 이 값. 검정 1, 회색(#808080) 0.6, 옅은 바탕 0.1대

  # mask 에 쓸 칠. 흰색은 검정(= 구멍). 선(stroke)과 글자는 흰색(= 온전히 보임).
  # 도형의 면(fill)은 원래 색이 종이 위에서 얼마나 진했는지만큼만 — 옅은 바탕색으로
  # 칠한 영역이 흰 덩어리로 뭉개지지 않게.
  def paint(value, shape_fill: false)
    return value if value =~ KEEP
    return "#000" if value =~ WHITE
    return "#fff" unless shape_fill

    rgb = rgb_of(value) or return "#fff"
    lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255.0
    v = ((1 - lum) * FILL_INK).clamp(0.0, 1.0)
    format("#%02x%02x%02x", *([(v * 255).round] * 3))
  end

  def rgb_of(value)
    hex = value.strip.downcase
    return [0, 0, 0] if hex == "black"
    return nil unless hex =~ /\A#(\h{3}|\h{6})\z/

    h = Regexp.last_match(1)
    h = h.chars.map { |c| c * 2 }.join if h.size == 3
    h.scan(/../).map { |x| x.to_i(16) }
  end

  def repaint_tag(name, attrs)
    shape = SHAPES.include?(name)
    attrs = attrs.gsub(/(\s)(fill|stroke|stop-color)=(['"])([^'"]*)\3/) do
      prop = Regexp.last_match(2)
      "#{Regexp.last_match(1)}#{prop}='#{paint(Regexp.last_match(4), shape_fill: shape && prop == "fill")}'"
    end
    attrs.gsub(/\b(fill|stroke|stop-color)\s*:\s*([^;'"]+)/) do
      prop = Regexp.last_match(1)
      "#{prop}:#{paint(Regexp.last_match(2), shape_fill: shape && prop == "fill")}"
    end
  end

  # 원래 SVG 의 안쪽만 꺼내 id 를 접두어로 격리하고, 칠을 mask 용으로 바꾼다
  # (흰색 → 검정 = 구멍, 나머지 → 흰색). 숫자는 소수 첫째 자리까지 (배경이라 0.1pt 오차는 안 보인다).
  def mask_body(svg, prefix)
    inner = svg.sub(/\A.*?<svg\b[^>]*>/m, "").sub(%r{</svg>\s*\z}m, "")
    inner = inner.gsub(/<!--.*?-->/m, "")
                 .gsub(%r{<(script|foreignObject|title|desc|metadata)\b.*?</\1>}m, "")
    inner = inner.gsub(/\bid=(['"])([^'"]+)\1/) { "id='#{prefix}#{Regexp.last_match(2)}'" }
                 .gsub(/\b(xlink:href|href)=(['"])#([^'"]+)\2/) { "#{Regexp.last_match(1)}='##{prefix}#{Regexp.last_match(3)}'" }
                 .gsub(/url\(\s*#([^)\s]+)\s*\)/) { "url(##{prefix}#{Regexp.last_match(1)})" }
    inner = inner.gsub(/<([a-zA-Z][\w:-]*)(\s[^>]*)?>/m) do
      name = Regexp.last_match(1)
      "<#{name}#{repaint_tag(name, Regexp.last_match(2).to_s)}>"
    end
    inner.gsub(/(\d\.\d)\d+/, '\1')
  end

  def fmt(x)
    format("%.1f", x).sub(/\.0\z/, "")
  end

  def compose(source, items, slug)
    rng = Random.new(Zlib.crc32(slug))
    masks = []
    rects = []
    items.each_with_index do |m, i|
      cx, cy, area, opacity = SLOTS[i]
      cx += rng.rand(-0.025..0.025)
      cy += rng.rand(-0.06..0.06)
      ar = m[:w] / m[:h]
      w = Math.sqrt(area * ar)
      h = Math.sqrt(area / ar)
      if w > MAX_W
        w = MAX_W
        h = w / ar
      end
      if h > MAX_H
        h = MAX_H
        w = h * ar
      end
      x = cx * W - w / 2
      y = cy * H - h / 2
      svg = File.read(File.join(source, "assets/images", m[:rel]), encoding: "utf-8")
      vb = svg[/<svg\b[^>]*\bviewBox=(['"])([^'"]+)\1/m, 2]
      body = mask_body(svg, "s#{i}-")
      masks << "<mask id='m#{i}' maskUnits='userSpaceOnUse' x='0' y='0' width='#{W}' height='#{H}'>" \
               "<svg x='#{fmt(x)}' y='#{fmt(y)}' width='#{fmt(w)}' height='#{fmt(h)}' viewBox='#{vb}' " \
               "preserveAspectRatio='xMidYMid meet' overflow='visible' fill='#fff'>#{body}</svg></mask>"
      rects << "<rect width='#{W}' height='#{H}' fill='#fff' fill-opacity='#{opacity}' mask='url(#m#{i})'/>"
    end
    sources = items.map { |m| m[:rel] }.join(" ")
    "<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' " \
      "viewBox='0 0 #{W} #{H}' width='#{W}' height='#{H}'>\n" \
      "<!-- subject_splash.rb: #{sources} -->\n" \
      "<defs>#{masks.join("\n")}</defs>\n#{rects.join("\n")}\n</svg>\n"
  end

  # category => { url:, svg:, items: } . 후보가 없는 과목은 빠진다.
  def build_all(site)
    subjects = (site.data.dig("categories", "subjects") || {})
    pool_by_cat = pools(site)
    out = {}
    subjects.each do |category, info|
      next unless category.start_with?("Math / ")

      pool = pool_by_cat[category] || []
      next if pool.empty? && Array(info["splash"]).empty?

      slug = slug_for(category)
      inputs = (pool + Array(info["splash"]).map(&:to_s)).map do |rel|
        p = File.join(site.source, "assets/images", rel)
        File.file?(p) ? [rel, File.mtime(p).to_f, File.size(p)] : [rel]
      end
      key = [slug, inputs, info["splash"], info["splash_exclude"]]
      out[category] = (CACHE[:out][key] ||= begin
        items = select(site.source, pool, info, category)
        if items.empty?
          nil
        else
          { url: "/#{OUT_DIR}/#{slug}.svg", name: "#{slug}.svg", svg: compose(site.source, items, slug),
            items: items.map { |m| m[:rel] } }
        end
      end)
    end
    out.compact
  end
end

if defined?(Jekyll)
  module SubjectSplash
    # 소스 파일 없이 내용만 들고 있는 정적 파일.
    class GeneratedFile < Jekyll::StaticFile
      def initialize(site, dir, name, content)
        super(site, site.source, dir, name)
        @content = content
        @generated_at = Time.now
      end

      def path
        File.join(@site.source, @dir, @name)
      end

      def mtime
        @generated_at.to_i
      end

      def modified_time
        @generated_at
      end

      def modified?
        true
      end

      def write(dest)
        target = destination(dest)
        return false if File.file?(target) && File.read(target, encoding: "utf-8") == @content

        FileUtils.mkdir_p(File.dirname(target))
        File.write(target, @content)
        true
      end
    end

    class Generator < Jekyll::Generator
      safe true
      priority :low

      def generate(site)
        splashes = SubjectSplash.build_all(site)
        splashes.each_value do |s|
          site.static_files << GeneratedFile.new(site, SubjectSplash::OUT_DIR, s[:name], s[:svg])
        end
        site.pages.each do |page|
          next unless page.data["layout"] == "archive_custom"

          s = splashes[page.data["category"]]
          page.data["splash"] ||= s[:url] if s
        end
        total = splashes.values.sum { |s| s[:svg].bytesize }
        Jekyll.logger.info "SubjectSplash:", "#{splashes.size} subjects, #{(total / 1024.0).round}KB"
      end
    end
  end
end
