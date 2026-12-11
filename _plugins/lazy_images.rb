# 글 본문의 <img> 에 지연 로딩과 크기 힌트를 단다.
#
#   loading="lazy"    본문의 첫 그림만 빼고 (첫 화면에 걸릴 수 있는 그림은 바로 받는다)
#   decoding="async"  모든 그림
#   width/height      그림 파일에서 읽은 원래 크기. width·height 속성이 하나라도 이미
#                     있으면 건드리지 않는다 (<img width="45%"> 같은 손 지정 존중).
#
# width/height 는 렌더 폭을 바꾸지 않는다: _reset.scss 의 img { max-width:100%; height:auto }
# 와 인라인 style 의 width 가 그대로 이기고, 속성은 브라우저가 내려받기 전에 비율만 알게
# 해서 지연 로딩된 그림이 뜰 때 본문이 밀리지 않게 한다.
#
# 대상은 markdown ![](…), 본문에 직접 쓴 <img>, 그리고 {% diagram %} 이 <img> 로 내는
# PNG·예외 SVG(_plugins/diagram_tag.rb). 인라인 SVG 다이어그램은 <img> 가 아니라 HTML 안에
# 들어 있으므로 해당 없다. 크기는 /assets/… 아래 로컬 파일(png·jpeg·gif·webp·svg)만 읽는다.
#
# :post_convert 에서 돌아서 레이아웃이 아니라 본문(kramdown 출력)만 고친다.

module LazyImages
  IMG = /<img\b[^>]*>/i.freeze

  @dims = {}

  module_function

  def process(html, source)
    index = 0
    html.gsub(IMG) do |tag|
      index += 1
      rewrite(tag, source, first: index == 1)
    end
  end

  def rewrite(tag, source, first:)
    extra = []
    extra << 'loading="lazy"' unless first || tag =~ /\sloading\s*=/i
    extra << 'decoding="async"' unless tag =~ /\sdecoding\s*=/i
    unless tag =~ /\s(width|height)\s*=/i
      src = tag[/\ssrc\s*=\s*["']([^"']+)["']/i, 1]
      size = src && dimensions(source, src)
      extra << %(width="#{size[0]}" height="#{size[1]}") if size
    end
    return tag if extra.empty?

    tag.sub(/\A<img\b/i, "<img #{extra.join(' ')}")
  end

  def dimensions(source, src)
    return nil unless src.start_with?("/assets/")

    path = File.join(source, src.split(/[?#]/).first)
    return @dims[path] if @dims.key?(path)

    @dims[path] = File.file?(path) ? read_size(path) : nil
  rescue StandardError
    @dims[path] = nil
  end

  def read_size(path)
    case File.extname(path).downcase
    when ".png"           then png(path)
    when ".jpg", ".jpeg"  then jpeg(path)
    when ".gif"           then gif(path)
    when ".webp"          then webp(path)
    when ".svg"           then svg(path)
    end
  end

  def png(path)
    head = File.binread(path, 24)
    return nil unless head && head.bytesize == 24 && head[0, 8] == "\x89PNG\r\n\x1a\n".b

    head[16, 8].unpack("NN")
  end

  def gif(path)
    head = File.binread(path, 10)
    return nil unless head && head.start_with?("GIF")

    head[6, 4].unpack("vv")
  end

  def webp(path)
    head = File.binread(path, 30)
    return nil unless head && head.bytesize >= 30 && head[0, 4] == "RIFF" && head[8, 4] == "WEBP"

    case head[12, 4]
    when "VP8 " then [head[26, 2].unpack1("v") & 0x3fff, head[28, 2].unpack1("v") & 0x3fff]
    when "VP8L"
      b = head[21, 4].unpack1("V")
      [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1]
    when "VP8X" then [(head[24, 3] + "\0").unpack1("V") + 1, (head[27, 3] + "\0").unpack1("V") + 1]
    end
  end

  # SOF 마커(baseline·progressive 등)에서 높이·너비를 읽는다.
  def jpeg(path)
    File.open(path, "rb") do |f|
      return nil unless f.read(2) == "\xFF\xD8".b

      loop do
        byte = f.read(1) or return nil
        next unless byte == "\xFF".b

        marker = f.read(1) or return nil
        marker = f.read(1) while marker == "\xFF".b
        code = marker.ord
        next if code == 0xD8 || code == 0x01 || (0xD0..0xD7).cover?(code)
        return nil if code == 0xD9

        len = f.read(2)&.unpack1("n") or return nil
        if (0xC0..0xCF).cover?(code) && ![0xC4, 0xC8, 0xCC].include?(code)
          data = f.read(5) or return nil
          h, w = data[1, 4].unpack("nn")
          return [w, h]
        end
        f.seek(len - 2, IO::SEEK_CUR)
      end
    end
  end

  # width/height 속성(pt·px·단위 없음)을 CSS px 로. 없으면 viewBox.
  def svg(path)
    head = File.read(path, 4096, encoding: "utf-8")
    tag = head[/<svg\b[^>]*>/m] or return nil
    w = css_px(tag[/\swidth\s*=\s*["']([^"']+)["']/, 1])
    h = css_px(tag[/\sheight\s*=\s*["']([^"']+)["']/, 1])
    if w.nil? || h.nil?
      box = tag[/\sviewBox\s*=\s*["']([^"']+)["']/, 1]
      return nil unless box

      vals = box.split(/[\s,]+/).map(&:to_f)
      return nil unless vals.size == 4 && vals[2].positive? && vals[3].positive?

      w, h = vals[2], vals[3]
    end
    [w.round, h.round]
  end

  def css_px(value)
    return nil if value.nil?

    m = value.strip.match(/\A([\d.]+)\s*(px|pt)?\z/) or return nil
    n = m[1].to_f
    m[2] == "pt" ? n * 4 / 3 : n
  end
end

Jekyll::Hooks.register :posts, :post_convert do |doc|
  next unless doc.content.include?("<img")

  doc.content = LazyImages.process(doc.content, doc.site.source)
end
