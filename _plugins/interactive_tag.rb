# 인터랙티브 그림 태그.
#
#   {% interactive Math/Calculus/Taylor_Theorem-1 width="23.68em" alt="..." %}
#
# 이름 하나가 두 파일을 가리킨다:
#   assets/images/<이름>.yml        스펙 (형식: scripts/interactive/README.md)
#   assets/images/<이름>.svg        정적 대체 그림 ({% diagram %} 과 같은 인라인·팔레트 처리)
#
# 스펙은 빌드 때 JSON → base64 로 div 속성에 넣는다. base64 라서 $ _ * | < 같은 글자가
# kramdown·수식 플러그인에 닿지 않고, 출력이 한 줄이라 목록·인용(>)·::: 상자 안에서도
# 깨지지 않는다. 브라우저에서는 assets/js/interactive/core.js 가 정적 그림을 살아 있는
# 그림으로 바꾼다. JS 가 없거나 실패하면 정적 그림이 그대로 남는다.
#
# 여기서는 구조만 본다(최상위 키·버전·모듈 파일 존재). 식의 문법·이름은 CI 의
# scripts/interactive/check.mjs 가 빌드된 HTML 에서 실제 엔진으로 컴파일해 본다.
#
# 개정 중인 글은 CI 가 과거 판본으로 되돌려 빌드하고, 그때 내용이 달라진 스펙·그림은
# frozen/<sha8>/ 아래 사본으로 떠서 이름이 바뀐다 (scripts/ci/freeze_revising_posts.py).
#
# data-fig 의 이름은 _plugins/figure_page.rb 가 읽어 인쇄용 QR 을 그 자리에 넣는다.
require 'base64'
require 'json'
require 'yaml'

module Jekyll
  class InteractiveTag < Liquid::Tag
    TOP_KEYS = %w[v import view params let draw readout].freeze
    VERSIONS = [1].freeze
    MODULE_RE = /\A[a-z][a-z0-9_]*\z/
    SCRIPT = %(<script type="module" src="/assets/js/interactive/core.js"></script>).freeze

    def initialize(tag_name, markup, tokens)
      super
      m = markup.strip.match(/\A(\S+)\s*(.*)\z/m)
      raise Liquid::SyntaxError, "interactive: 이름이 없다: #{markup.inspect}" unless m
      @name = m[1]
      if @name.end_with?('.yml', '.svg')
        raise Liquid::SyntaxError, "interactive: 확장자 없이 이름만 쓴다 (#{@name})"
      end
      @attrs = {}
      m[2].scan(/(\w+)="([^"]*)"/) { |k, v| @attrs[k] = v }
    end

    def render(context)
      site = context.registers[:site]
      spec_file = File.join(site.source, 'assets/images', "#{@name}.yml")
      raise "interactive: 스펙 없음 assets/images/#{@name}.yml" unless File.file?(spec_file)

      spec = load_spec(spec_file)
      validate(spec, site)
      track(site, context, spec_file)
      track(site, context, File.join(site.source, 'assets/images', "#{@name}.svg"))

      figure = DiagramTag.figure_html(context, "#{@name}.svg", @attrs)
      # <img> 로 나가면(diagram_tag.rb 의 EXCEPTIONS) core.js 가 살릴 figure 가 없어 정적 그림으로만 남는다
      raise "interactive: 정적 그림이 인라인되지 않는다 #{@name}.svg (diagram_tag.rb 의 EXCEPTIONS)" unless figure.include?('<figure')
      data = Base64.strict_encode64(JSON.generate(spec))
      script = context.registers[:interactive_script] ? '' : SCRIPT
      context.registers[:interactive_script] = true
      %(<div class="ix" data-fig="#{@name}"#{width_style} data-ix="#{data}">#{figure}</div>#{script})
    end

    private

    # 살아 있는 그림은 core.js 가 figure 의 폭을 100% 로 바꾼다. 인쇄에서 QR 옆의 그림 칸을 원래 폭으로
    # 잡으려면(_figure-qr.scss) 그 폭이 따로 남아 있어야 한다.
    def width_style
      w = @attrs['width'].to_s
      w.match?(/\A[\d.]+(?:em|rem|px|%)\z/) ? %( style="--ix-w:#{w}") : ''
    end

    def where
      "interactive #{@name}"
    end

    def load_spec(file)
      YAML.safe_load(File.read(file, encoding: 'utf-8'), aliases: false)
    rescue Psych::Exception => e
      raise "#{where}: YAML 오류 — #{e.message}"
    end

    def validate(spec, site)
      raise "#{where}: 스펙은 맵이어야 한다" unless spec.is_a?(Hash)
      unknown = spec.keys - TOP_KEYS
      raise "#{where}: 모르는 키 #{unknown.join(', ')}" unless unknown.empty?
      raise "#{where}: v 는 #{VERSIONS.join('/')} (받은 값 #{spec['v'].inspect})" unless VERSIONS.include?(spec['v'])
      mods = spec['import'] || []
      raise "#{where}: import 는 목록" unless mods.is_a?(Array)
      mods.each do |m|
        raise "#{where}: 모듈 이름이 아니다 #{m.inspect}" unless m.is_a?(String) && m.match?(MODULE_RE)
        js = File.join(site.source, 'assets/js/interactive/modules', "#{m}.js")
        raise "#{where}: 모듈 없음 assets/js/interactive/modules/#{m}.js" unless File.file?(js)
      end
      check_scalars(spec, [])
    end

    # YAML 1.1 (Psych) 은 yes/no/on/off 를 불리언으로 읽는다. 스펙에는 불리언 자리가 없으므로
    # 그런 값이 보이면 따옴표를 빠뜨린 것이다 — 조용히 true/false 로 넘기지 않는다.
    def check_scalars(v, path)
      case v
      when Hash then v.each { |k, x| check_scalars(x, path + [k]) }
      when Array then v.each_with_index { |x, i| check_scalars(x, path + [i]) }
      when true, false, nil
        raise "#{where}: #{path.join('.')} 의 값이 #{v.inspect} 로 읽혔다 — 식이면 따옴표로 감쌀 것"
      end
    end

    # dev 서버(--incremental)가 스펙·대체 그림만 바뀌어도 이 글을 다시 렌더하게.
    def track(site, context, file)
      page = context.registers[:page]
      return unless page && page['path'] && File.file?(file)

      site.regenerator.add_dependency(site.in_source_dir(page['path']), file)
    end
  end
end

Liquid::Template.register_tag('interactive', Jekyll::InteractiveTag)
