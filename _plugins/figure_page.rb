# frozen_string_literal: true
#
# figure_page.rb — 종이에 찍힌 QR 과 그림 하나짜리 페이지(/fig)를 잇는다.
#
#   https://math-jh.com/fig?Math/Calculus/Taylor_Theorem-1@048643786b
#                           └ 그림 이름 (한 글 안의 번호까지)  └ 인쇄한 판본의 커밋
#
# 하는 일 둘:
#   1. {% interactive %} 의 출력(<div class="ix" … data-fig="이름">)마다 QR 그림을 넣는다. 화면에서는
#      숨기고 인쇄에서만 보인다(_sass/_figure-qr.scss). 글의 content 가 아니라 완성된 output 에 넣는
#      까닭은 셋이다: 피드(content 를 싣는다)에 QR 이 새지 않고, SHA 가 바뀔 때마다 markdown 캐시
#      (markdown_store.rb)가 깨지지 않으며, lazy_images.rb 가 건드리지 않는다.
#   2. 글이 쓰는 그림마다 assets/data/fig/<이름>.json 을 낸다 — 브라우저가 YAML 을 읽지 않아도 되게.
#      /fig 페이지(_pages/common/fig.html, assets/js/custom/Fig_page.js)가 읽는다. 목록은 이번
#      빌드에 들어온 글의 원문에서 뽑으므로 프로덕션에는 발행된 글의 그림만 있다.
#
# 이미 인쇄된 종이가 이 주소를 들고 있다. 주소의 꼴(/fig?이름@SHA)과 스펙의 자리
# (assets/images/<이름>.yml)를 바꾸면 옛 QR 이 조용히 죽는다.
#
# SHA:
#   - 보통은 빌드한 커밋(HEAD). 스펙 파일이 그 커밋의 내용과 다르면(dev 에서 고치는 중이거나 아직
#     커밋하지 않은 그림) SHA 를 빼고 이름만 넣는다. 그 SHA 로는 종이의 그림을 찾을 수 없다.
#   - 개정 중인 글은 CI 가 이름을 frozen/<sha8>/<이름> 으로 바꾼다. 그때는 접두사를 떼고 그 sha8 을
#     쓴다. 종이에 찍히는 것이 바로 그 커밋의 그림이다.
#   - git 이 없으면 이름만 넣는다.
require "digest"
require "json"
require "open3"
require "yaml"

module FigurePage
  # Fig_page.js 의 ADDRESS 와 같은 규칙. 벗어난 이름에는 QR 을 달지 않는다.
  NAME_RE = %r{\A(?:[A-Za-z0-9_-]+/){0,6}[A-Za-z0-9_-]+\z}
  FROZEN_RE = %r{\Afrozen/([0-9a-f]{8})/}
  TAG_RE = /\{%-?\s*interactive\s+(\S+)\s*(.*?)-?%\}/m
  # 태그를 설명하느라 인용한 것은 그림이 아니다: 코드 펜스, raw 구간, 인라인 코드
  QUOTED_RE = /^[ \t]*(`{3,}|~{3,}).*?^[ \t]*\1[ \t]*$|\{%-?\s*raw\s*-?%\}.*?\{%-?\s*endraw\s*-?%\}|`[^`\n]+`/m
  FIG_RE = /(<div class="ix"[^>]*\sdata-fig="([^"]+)"[^>]*>)/
  SHA_LENGTH = 10
  DATA_DIR = "assets/data/fig"

  # 디스크에 원본이 없는 정적 파일. 내용이 그대로면 다시 쓰지 않는다.
  class DataFile < Jekyll::StaticFile
    def initialize(site, name, json)
      super(site, site.source, File.join(DATA_DIR, File.dirname(name)).chomp("/."), "#{File.basename(name)}.json")
      @json = json
    end

    def modified_time
      @site.time
    end

    def mtime
      modified_time.to_i
    end

    def write(dest)
      file = destination(dest)
      return false if File.file?(file) && File.read(file, encoding: "utf-8") == @json

      FileUtils.mkdir_p(File.dirname(file))
      File.write(file, @json)
      true
    end
  end

  @specs = {} # 파일 => [mtime, 크기, 스펙, blob]
  @tree = {}  # 이 커밋의 assets/images 아래 스펙: 경로 => blob

  module_function

  # 이름 => [원래 이름, frozen 의 sha8 또는 nil]
  def split(name)
    m = name.match(FROZEN_RE)
    m ? [m.post_match, m[1]] : [name, nil]
  end

  def spec_path(name)
    "assets/images/#{name}.yml"
  end

  # [스펙, git blob 이름]. 읽을 수 없으면 nil (오류는 태그가 글을 렌더하면서 낸다)
  def load(site, name)
    file = site.in_source_dir(spec_path(name))
    stat = File.stat(file)
    cached = @specs[file]
    return cached.last(2) if cached && cached.first(2) == [stat.mtime, stat.size]

    raw = File.binread(file)
    spec = YAML.safe_load(raw.dup.force_encoding("utf-8"), aliases: false)
    blob = Digest::SHA1.hexdigest("blob #{raw.bytesize}\0".b + raw)
    @specs[file] = [stat.mtime, stat.size, spec, blob]
    [spec, blob]
  rescue SystemCallError, Psych::Exception
    nil
  end

  def git(site, *args)
    out, status = Open3.capture2("git", "-C", site.source, *args, err: File::NULL)
    status.success? ? out : ""
  rescue SystemCallError
    ""
  end

  def read_head(site)
    head = git(site, "rev-parse", "HEAD").strip
    return if head == @head

    @head = head
    @tree = git(site, "ls-tree", "-r", "-z", "HEAD", "--", "assets/images").split("\0").filter_map do |line|
      meta, path = line.split("\t", 2)
      [path, meta.split[2]] if path&.end_with?(".yml")
    end.to_h
  end

  # 종이에 찍을 주소. 언제나 프로덕션 주소다 — dev 서버의 site.url 은 localhost 라 휴대전화로 못 연다.
  def address(site, name)
    base, frozen = split(name)
    return nil unless base.match?(NAME_RE)

    sha = frozen
    if sha.nil? && !@head.to_s.empty?
      _, blob = load(site, name)
      sha = @head[0, SHA_LENGTH] if blob && @tree[spec_path(name)] == blob
    end
    "#{@origin}/fig?#{base}#{"@#{sha}" if sha}"
  end

  def add_qr(site, html)
    html.gsub(FIG_RE) do
      open_tag = Regexp.last_match(1)
      url = address(site, Regexp.last_match(2))
      # 링크로 감싸는 것은 PDF 로 저장했을 때 QR 을 눌러 열 수 있게 하려는 것이다. 크기는 칸 수로 정한다(_figure-qr.scss).
      url ? %(#{open_tag}<a class="ix-qr" href="#{url}" tabindex="-1" aria-hidden="true" style="--qr:#{QrPng.side(url)}"><img alt="" src="#{QrPng.data_uri(url)}"></a>) : open_tag
    end
  end

  # 원래 이름 => JSON 의 내용. 같은 그림을 여러 글이 쓰면 글 목록에 모두 넣는다. 한국어 글을 먼저 본다:
  # 한쪽 언어만 동결돼 스펙이 둘로 갈리면 한국어 글의 것을 쓴다. 글이 아닌 페이지(dev 의 시험장)는 그 그림을
  # 쓰는 글이 없을 때만 올린다.
  def collect(site)
    docs = (site.posts.docs + site.pages).select { |d| d.content.to_s.include?("interactive") }
    figures = {}
    docs.sort_by { |d| [d.is_a?(Jekyll::Page) ? 1 : 0, d.url.start_with?("/ko/") ? 0 : 1, d.url] }.each do |doc|
      lang = doc.url[%r{\A/(ko|en)/}, 1] or next
      doc.content.gsub(QUOTED_RE, "").scan(TAG_RE) do |name, rest|
        base, = split(name)
        spec, blob = load(site, name)
        next unless spec && base.match?(NAME_RE)
        next if doc.is_a?(Jekyll::Page) && figures.key?(base)

        attrs = rest.scan(/(\w+)="([^"]*)"/).to_h
        fig = (figures[base] ||= { "name" => base, "file" => name, "blob" => blob, "width" => attrs["width"],
                                   "alt" => {}, "posts" => [], "spec" => spec })
        fig["alt"][lang] ||= attrs["alt"] if attrs["alt"]
        post = { "lang" => lang, "title" => doc.data["title"].to_s, "url" => doc.url }
        fig["posts"] << post unless fig["posts"].include?(post)
      end
    end
    figures
  end

  def prepare(site)
    @origin = YAML.safe_load(File.read(site.in_source_dir("_config.yml"), encoding: "utf-8"), aliases: true)["url"]
    read_head(site)
    collect(site).each { |name, fig| site.static_files << DataFile.new(site, name, JSON.generate(fig)) }
  end
end

Jekyll::Hooks.register(:site, :post_read) { |site| FigurePage.prepare(site) }

Jekyll::Hooks.register [:posts, :pages], :post_render do |doc|
  next unless doc.output&.include?(' data-fig="')

  doc.output = FigurePage.add_qr(doc.site, doc.output)
end
