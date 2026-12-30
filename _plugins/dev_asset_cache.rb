# frozen_string_literal: true
#
# dev_asset_cache.rb — `jekyll serve` 가 내주는 js·css·json 을 브라우저가 묵혀 두지 않게 한다. 배포 빌드에는 하는 일이 없다.
#
# Jekyll 의 Servlet 은 livereload 를 켜면 HTML 이 아닌 응답에 Cache-Control 을 붙이지 않고 돌아간다(do_GET 의 이른 return).
# 그러면 앞단(Cloudflare)과 브라우저가 알아서 몇 시간씩 묵히고, 휴대폰에서 옛 engine.js 와 새 space.js 가 섞여
# 인터랙티브 그림이 전부 정적 그림으로 남았다 (2026-12-31). no-cache 는 묵히되 쓸 때마다 ETag 로 확인하라는 뜻이다.
#
# 이미 묵혀 둔 사본은 새 헤더로 지울 수 없으므로, 인터랙티브 엔진은 주소에 ?dev 를 붙여 내준다. 모듈끼리의 import 까지
# 모두 붙여야 한다 — 하나라도 빠지면 같은 파일이 두 주소로 두 번 실려 instanceof 가 어긋난다.
module DevAssetCache
  ENGINE = %r!\A/assets/js/interactive/.*\.js\z!.freeze

  def do_GET(req, res)
    rtn = super
    type = res['Content-Type'].to_s
    if type.include?('text/html')
      rewrite(res) { |s| s.gsub('"/assets/js/interactive/core.js"', '"/assets/js/interactive/core.js?dev"') }
    elsif type.match?(/javascript|css|json/)
      res['Cache-Control'] = 'no-cache'
      if req.path.match?(ENGINE)
        rewrite(res) { |s| s.gsub(%r!(from '\.{1,2}/[\w/]+\.js)'!, "\\1?dev'").gsub('./modules/${name}.js`', './modules/${name}.js?dev`') }
      elsif req.path.end_with?('/Fig_page.js')
        rewrite(res) { |s| s.gsub("import('/assets/js/interactive/core.js')", "import('/assets/js/interactive/core.js?dev')") }
      end
    end
    rtn
  end

  private

  def rewrite(res)
    return unless res.status == 200

    body = res.body
    if body.respond_to?(:read)
      text = body.read
      body.close
    else
      text = body.to_s
    end
    res.body = yield(text.b)
    res.content_length = res.body.bytesize
  end
end

Jekyll::Hooks.register :site, :after_init do |site|
  next unless site.config['serving']

  require 'jekyll/commands/serve/servlet'
  servlet = Jekyll::Commands::Serve::Servlet
  servlet.prepend(DevAssetCache) unless servlet.include?(DevAssetCache)
end
