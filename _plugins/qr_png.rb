# frozen_string_literal: true
#
# qr_png.rb — 짧은 문자열을 QR 코드 PNG 로 만든다. 의존성은 Ruby 에 든 zlib 뿐이다.
#
#   QrPng.data_uri("https://math-jh.com/fig?…")  → "data:image/png;base64,…"
#
# 규격(ISO/IEC 18004) 중 쓰는 부분만 있다: 바이트 모드, 오류 정정 L, 버전 1–9 (230 바이트까지).
# 오류 정정을 가장 낮은 L 로 두는 까닭은 크기다. 주소 하나가 M 보다 한 버전 작은 그림에 들어가서, 칸의 크기를 지키면서
# 가장 작게 찍힌다. 종이의 QR 은 로고를 얹거나 긁힐 일이 드물다.
# 인라인 SVG 대신 1 비트 PNG 를 쓰는 까닭은 크기다. 80 바이트 주소 하나가 SVG path 로는 4KB 쯤,
# PNG base64 로는 1KB 가 안 된다. 칸마다 SCALE 픽셀이라 종이에서 늘려도 모서리가 번지지 않는다.
require "zlib"
require "base64"

module QrPng
  # 버전 => [블록마다 오류 정정 부호어 수, [블록마다 데이터 부호어 수…]] (오류 정정 L)
  BLOCKS = {
    1 => [7, [19]], 2 => [10, [34]], 3 => [15, [55]], 4 => [20, [80]], 5 => [26, [108]],
    6 => [18, [68] * 2], 7 => [20, [78] * 2], 8 => [24, [97] * 2], 9 => [30, [116] * 2]
  }.freeze
  ALIGN = { 1 => [], 2 => [6, 18], 3 => [6, 22], 4 => [6, 26], 5 => [6, 30], 6 => [6, 34],
            7 => [6, 22, 38], 8 => [6, 24, 42], 9 => [6, 26, 46] }.freeze
  MASKS = [
    ->(r, c) { (r + c).even? }, ->(r, _c) { r.even? }, ->(_r, c) { (c % 3).zero? }, ->(r, c) { ((r + c) % 3).zero? },
    ->(r, c) { (r / 2 + c / 3).even? }, ->(r, c) { (r * c % 2 + r * c % 3).zero? },
    ->(r, c) { (r * c % 2 + r * c % 3).even? }, ->(r, c) { ((r + c) % 2 + r * c % 3).even? }
  ].freeze
  QUIET = 2 # 그림 안의 흰 테두리(칸). 규격은 4 칸이고, 나머지는 흰 종이와 CSS 여백이 채운다.
  SCALE = 8

  EXP = Array.new(512)
  LOG = Array.new(256)
  x = 1
  255.times do |i|
    EXP[i] = EXP[i + 255] = x
    LOG[x] = i
    x <<= 1
    x ^= 0x11d if x > 255
  end
  EXP.freeze
  LOG.freeze

  @cache = {} # 문자열 => data URI
  @flips = {} # [한 변, 마스크] => 뒤집을 칸

  module_function

  def data_uri(text)
    @cache[text] ||= "data:image/png;base64,#{Base64.strict_encode64(png(matrix(text)))}"
  end

  # 그림의 한 변 (칸 수, 흰 테두리까지). 찍을 크기를 칸의 크기로 정하는 쪽이 쓴다
  def side(text)
    (@sides ||= {})[text] ||= matrix(text).size + 2 * QUIET
  end

  # 0/1 의 정사각 배열
  def matrix(text)
    bytes = text.b.bytes
    version = BLOCKS.keys.find { |v| bytes.size <= BLOCKS[v][1].sum - 2 }
    raise ArgumentError, "qr: #{bytes.size} 바이트는 너무 길다" unless version

    base, fixed = skeleton(version)
    place(base, fixed, codewords(bytes, version))
    candidates = (0..7).map { |mask| finish(base, fixed, mask) }
    candidates.min_by { |m| penalty(m) }
  end

  def codewords(bytes, version)
    ec, sizes = BLOCKS[version]
    bits = format("0100%08b", bytes.size) + bytes.map { |b| format("%08b", b) }.join + "0000"
    data = [bits].pack("B*").bytes # 꼬리 4 비트까지 합치면 언제나 바이트 경계다
    pad = [0xec, 0x11].cycle
    data << pad.next while data.size < sizes.sum
    blocks = sizes.map { |n| data.shift(n) }
    gen = generator(ec)
    checks = blocks.map { |b| remainder(b, gen) }
    (0...sizes.max).flat_map { |i| blocks.filter_map { |b| b[i] } } +
      (0...ec).flat_map { |i| checks.map { |c| c[i] } }
  end

  def generator(degree)
    (0...degree).reduce([1]) do |g, i|
      (g + [0]).each_with_index.map { |a, k| k.zero? ? a : a ^ mul(g[k - 1], EXP[i]) }
    end
  end

  def mul(a, b)
    a.zero? || b.zero? ? 0 : EXP[LOG[a] + LOG[b]]
  end

  def remainder(block, gen)
    rem = block + [0] * (gen.size - 1)
    block.size.times do |i|
      lead = rem[i]
      next if lead.zero?

      gen.each_with_index { |g, k| rem[i + k] ^= mul(g, lead) }
    end
    rem.last(gen.size - 1)
  end

  # 고정 무늬(위치·정렬·타이밍·형식 자리)를 깐 판과, 그 자리 표시
  def skeleton(version)
    n = 17 + 4 * version
    m = Array.new(n) { Array.new(n, 0) }
    fixed = Array.new(n) { Array.new(n, false) }
    put = lambda do |r, c, v|
      next if r.negative? || c.negative? || r >= n || c >= n

      m[r][c] = v
      fixed[r][c] = true
    end
    n.times { |i| [[6, i], [i, 6]].each { |r, c| put.(r, c, i.even? ? 1 : 0) } }
    [[3, 3], [3, n - 4], [n - 4, 3]].each do |r, c|
      (-4..4).each { |i| (-4..4).each { |j| d = [i.abs, j.abs].max; put.(r + i, c + j, [2, 4].include?(d) ? 0 : 1) } }
    end
    ALIGN[version].product(ALIGN[version]).each do |r, c|
      next if (r == 6 && c == 6) || (r == 6 && c == n - 7) || (r == n - 7 && c == 6)

      (-2..2).each { |i| (-2..2).each { |j| put.(r + i, c + j, [i.abs, j.abs].max == 1 ? 0 : 1) } }
    end
    # 형식 정보 자리와 언제나 검은 칸
    9.times { |i| [[8, i], [i, 8]].each { |r, c| put.(r, c, 0) unless fixed[r][c] } }
    8.times { |i| put.(8, n - 1 - i, 0); put.(n - 1 - i, 8, 0) }
    put.(n - 8, 8, 1)
    if version >= 7
      info = (version << 12) | bch(version, 12, 0x1f25)
      18.times { |i| b = info[i]; put.(i / 3, n - 11 + i % 3, b); put.(n - 11 + i % 3, i / 3, b) }
    end
    [m, fixed]
  end

  # 부호어를 오른쪽 아래부터 두 칸 폭으로 오르내리며 채운다
  def place(m, fixed, words)
    n = m.size
    bits = words.pack("C*").unpack1("B*")
    i = 0
    up = true
    (n - 1).step(1, -2) do |right|
      right -= 1 if right <= 6
      n.times do |k|
        r = up ? n - 1 - k : k
        [right, right - 1].each do |c|
          next if fixed[r][c]

          m[r][c] = bits.getbyte(i) == 49 ? 1 : 0 if i < bits.size
          i += 1
        end
      end
      up = !up
    end
  end

  def finish(base, fixed, mask)
    n = base.size
    flips = (@flips[[n, mask]] ||= Array.new(n) { |r| Array.new(n) { |c| !fixed[r][c] && MASKS[mask].(r, c) ? 1 : 0 } })
    m = base.each_with_index.map { |row, r| row.zip(flips[r]).map { |v, f| v ^ f } }
    format_bits = (0b01 << 3) | mask # 오류 정정 L 은 01
    info = ((format_bits << 10) | bch(format_bits, 10, 0x537)) ^ 0x5412
    15.times do |i|
      b = info[i]
      r = i < 6 ? i : (i < 8 ? i + 1 : n - 15 + i)
      m[r][8] = b
      c = i < 8 ? n - 1 - i : (i == 8 ? 7 : 14 - i)
      m[8][c] = b
    end
    m
  end

  def bch(value, degree, poly)
    rem = value << degree
    rem ^= poly << (rem.bit_length - poly.bit_length) while rem.bit_length >= poly.bit_length
    rem
  end

  # 규격의 벌점 넷 — 낮은 마스크가 읽기 쉽다
  def penalty(m)
    n = m.size
    lines = (m + m.transpose).map(&:join)
    score = lines.sum do |s|
      s.scan(/0{5,}|1{5,}/).sum { |run| run.size - 2 } +
        40 * (s.scan(/(?=10111010000)/).size + s.scan(/(?=00001011101)/).size)
    end
    # 같은 색 2×2 — 줄을 정수로 보고 이웃한 두 줄을 비트로 견준다
    ints = lines.first(n).map { |s| s.to_i(2) }
    full = (1 << (n - 1)) - 1
    ints.each_cons(2) { |a, b| score += 3 * (full & ~((a ^ b) | (a ^ (a >> 1)) | (b ^ (b >> 1)))).to_s(2).count("1") }
    dark = m.sum(&:sum) * 100.0 / (n * n)
    score + 10 * ((dark - 50).abs / 5).floor
  end

  def png(m)
    side = (m.size + 2 * QUIET) * SCALE
    blank = "1" * side
    edge = "1" * (QUIET * SCALE)
    rows = [blank] * (QUIET * SCALE)
    m.each { |row| rows.concat([edge + row.map { |v| (v == 1 ? "0" : "1") * SCALE }.join + edge] * SCALE) }
    rows.concat([blank] * (QUIET * SCALE))
    # 앞 줄과 같은 줄은 필터 2(up)로 전부 0 이 된다
    prev = nil
    raw = rows.map do |s|
      line = s == prev ? "\x02".b + "\0".b * (side / 8) : "\0".b + [s].pack("B*")
      prev = s
      line
    end.join
    "\x89PNG\r\n\x1a\n".b + chunk("IHDR", [side, side, 1, 0, 0, 0, 0].pack("NNC5")) +
      chunk("IDAT", Zlib::Deflate.deflate(raw, 9)) + chunk("IEND", "".b)
  end

  def chunk(type, data)
    [data.bytesize].pack("N") + type.b + data + [Zlib.crc32(type.b + data)].pack("N")
  end
end
