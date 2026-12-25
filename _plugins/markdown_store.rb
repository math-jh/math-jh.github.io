# frozen_string_literal: true
#
# markdown_store.rb — 마크다운 변환 결과를 램이 아니라 디스크에 두고, 클린 빌드 뒤에도 다시 쓴다.
#
# Jekyll 의 변환 캐시(Jekyll::Cache)는 변환 입력과 출력을 모두 프로세스가 끝날 때까지 램에 들고 있고,
# 디스크 쪽(.jekyll-cache)은 재시작 가드와 full-rebuild 가 통째로 지운다. 글 1000편에서 앞의 것은 ~100MB,
# 뒤의 것은 클린 빌드 시간의 절반 가까이였다(2026-12-23 측정). 변환은 입력 문자열과 변환 코드·설정에만
# 달려 있으므로, 그 둘의 해시를 이름으로 삼아 따로 둔다.
#
#   ~/.cache/math-jh-markdown/<변환기 지문>/<입력 SHA-256 앞 2자>/<나머지>
#
# 변환기 지문 = Ruby·Jekyll·kramdown·rouge 버전, 마크다운 관련 설정, _plugins/*.rb 전체, theorem_vocab.yml.
# 하나라도 바뀌면 새 디렉토리에서 처음부터 변환한다. 쓰지 않은 지 KEEP_DAYS 가 지난 파일은 지운다.
# 짧은 입력(제목·설명)은 한 페이지에서 여러 번 불리므로 원래의 램 캐시에 맡긴다.
# 끄기: JEKYLL_MARKDOWN_STORE=off. 다른 자리: JEKYLL_MARKDOWN_STORE=<디렉토리>.
require "digest"
require "fileutils"

module MarkdownStore
  MIN_BYTES = 2048
  KEEP_DAYS = 14
  DAY = 86_400

  module_function

  def root
    @root ||= ENV["JEKYLL_MARKDOWN_STORE"] ||
              File.join(ENV["XDG_CACHE_HOME"] || File.expand_path("~/.cache"), "math-jh-markdown")
  end

  def enabled? = root != "off"

  def fingerprint(config)
    d = Digest::SHA256.new
    d << RUBY_VERSION << Jekyll::VERSION
    %w[kramdown kramdown-parser-gfm rouge].each { |g| d << g << Gem.loaded_specs[g]&.version.to_s }
    d << config.values_at("markdown", "kramdown", "highlighter", "encoding").inspect
    (Dir[File.join(__dir__, "*.rb")].sort + [File.expand_path("../_data/theorem_vocab.yml", __dir__)]).each do |f|
      d << File.basename(f) << "\0" << File.binread(f) << "\0"
    end
    d.hexdigest[0, 16]
  end

  def fetch(dir, content)
    key = Digest::SHA256.hexdigest("#{content.encoding}\0".b << content.b)
    path = File.join(dir, key[0, 2], key[2..])
    if (stat = File.stat(path) rescue nil)
      now = Time.now
      File.utime(now, now, path) if now - stat.mtime > DAY # prune 이 마지막 사용일을 알도록
      return File.read(path, encoding: Encoding::UTF_8)
    end
    out = yield
    # 읽을 때 UTF-8 로 돌려주므로 그렇지 않은 결과는 두지 않는다.
    write(path, out) if out.is_a?(String) && out.encoding == Encoding::UTF_8
    out
  rescue SystemCallError => e
    Jekyll.logger.debug "Markdown store:", e.message
    out || yield
  end

  # 다른 빌드와 겹쳐도 반쪽 파일이 읽히지 않게 이름을 바꿔 넣는다.
  def write(path, out)
    FileUtils.mkdir_p(File.dirname(path))
    tmp = "#{path}.#{Process.pid}.tmp"
    File.binwrite(tmp, out)
    File.rename(tmp, path)
  end

  def prune
    limit = Time.now - KEEP_DAYS * DAY
    Dir[File.join(root, "*", "*", "*")].each { |f| File.delete(f) if File.mtime(f) < limit }
    Dir[File.join(root, "*", "*"), File.join(root, "*")].each { |d| Dir.rmdir(d) if Dir.empty?(d) }
  rescue SystemCallError => e
    Jekyll.logger.debug "Markdown store:", e.message
  end

  module Convert
    def convert(content)
      return super if content.bytesize < MIN_BYTES || !MarkdownStore.enabled?

      setup
      @store_dir ||= File.join(MarkdownStore.root, MarkdownStore.fingerprint(@config))
      MarkdownStore.fetch(@store_dir, content) { @parser.convert(content) }
    end
  end
end

Jekyll::Converters::Markdown.prepend(MarkdownStore::Convert)

# 프로세스마다 한 번.
Jekyll::Hooks.register(:site, :post_write) do |_site|
  next if @markdown_store_pruned || !MarkdownStore.enabled?

  @markdown_store_pruned = true
  MarkdownStore.prune
end
