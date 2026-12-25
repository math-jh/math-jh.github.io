#!/usr/bin/env python3
"""기타 과목홈(LLM 작업실·블로그 개발·주변기기) 배너의 그림을 만든다.

수학 과목홈은 _plugins/subject_splash.rb 가 글의 도식에서 배너를 만들지만, 기타
과목의 글에는 SVG 도식이 없다. 그래서 여기서 그려 커밋하고, 각 과목홈
(_pages/ko/Misc-*.md)의 frontmatter `splash:` 로 가리킨다.

규격은 플러그인 산출물과 같다: 1600×400, 투명도가 곧 진하기. 색은
_sass/_subject-cards.scss 의 .page__hero-splash 가 이 SVG 를 mask 로 써서 입힌다.
창이 넓으면 위아래가 잘리고, 폰에서는 오른쪽 1/4(x 1200~)만 보인다.

세 배너는 같은 각도로 내려다본 평행투영이다. 물체는 볼록한 기둥(밑면·윗면 윤곽)이고
옆면은 두 윤곽의 볼록껍질로 칠한다. 앞 물체가 뒤 선을 가리도록 휘도 mask 안에 회색
면으로 그린다 (검정 = 안 보임, 흰색 = 가장 진함). 그래서 먼 것부터 그려야 한다.

    python3 scripts/hero/misc_splash.py     # → assets/images/Misc/splash/*.svg

블로그 개발 배너의 글자는 본문 글꼴의 윤곽을 path 로 넣은 것이다.
"""
import math
import pathlib
import random

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "assets/images/Misc/splash"
FONT = ROOT / "assets/css/fonts/Merriweather-Regular.woff2"
PITCH = math.radians(48)  # 내려다보는 각
DASH = " stroke-dasharray='2 5'"


def n(v):
    return f"{v:.1f}".removesuffix(".0")


def gray(v):
    return "#" + f"{round(v * 255):02x}" * 3


def d_of(pts, close=True):
    return "M" + "L".join(f"{n(a)} {n(b)}" for a, b in pts) + ("Z" if close else "")


def hull(pts):
    pts = sorted({(round(a, 2), round(b, 2)) for a, b in pts})

    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and ((out[-1][0] - out[-2][0]) * (p[1] - out[-2][1])
                                    - (out[-1][1] - out[-2][1]) * (p[0] - out[-2][0])) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]

    return half(pts) + half(pts[::-1])


def rrect(x, y, w, h, r=0):
    """둥근 네모의 윤곽점."""
    if r <= 0:
        return [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
    out = []
    for cx, cy, a0 in ((x + w - r, y + r, -90), (x + w - r, y + h - r, 0), (x + r, y + h - r, 90), (x + r, y + r, 180)):
        out += [(cx + r * math.cos(math.radians(a0 + t)), cy + r * math.sin(math.radians(a0 + t))) for t in (0, 30, 60, 90)]
    return out


def ring(cx, cy, r, k=28):
    return [(cx + r * math.cos(2 * math.pi * i / k), cy + r * math.sin(2 * math.pi * i / k)) for i in range(k)]


def ease(q):
    return 3 * q * q - 2 * q ** 3


class Scene:
    """물체 하나를 담는 좌표계: (x 오른쪽, y 앞, z 위) → 화면."""

    def __init__(self, ox, oy, yaw, opacity):
        self.ox, self.oy, self.opacity = ox, oy, opacity
        self.c, self.s = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        self.out = []

    def p(self, x, y, z=0):
        depth = -x * self.s + y * self.c
        return (self.ox + x * self.c + y * self.s,
                self.oy + depth * math.sin(PITCH) - z * math.cos(PITCH))

    def flat(self, pts, z=0):
        return [self.p(x, y, z) for x, y in pts]

    def add(self, d, stroke=.9, width=1.3, fill=None, extra=""):
        f = f" fill='{gray(fill)}'" if fill is not None else ""
        st = f" stroke='{gray(stroke)}' stroke-width='{n(width)}'" if stroke else " stroke='none'"
        self.out.append(f"<path d='{d}'{f}{st}{extra}/>")

    def prism(self, low, high, z0, z1, top=.26, side=.09, stroke=.8, width=1.2):
        lo, hi = self.flat(low, z0), self.flat(high, z1)
        self.add(d_of(hull(lo + hi)), stroke, width, side)
        self.add(d_of(hi), stroke, width, top)

    def box(self, x, y, w, h, z0, z1, r=0, **kw):
        o = rrect(x, y, w, h, r)
        self.prism(o, o, z0, z1, **kw)

    def poly(self, pts, z=0, **kw):
        self.add(d_of(self.flat(pts, z)), **kw)

    def line(self, pts, z=0, **kw):
        self.add(d_of(self.flat(pts, z), False), **kw)

    def wall(self, pts, y=0, close=False, **kw):
        """세워 둔 판 위의 선: 점은 (x, 높이)."""
        self.add(d_of([self.p(x, y, h) for x, h in pts], close), **kw)

    def dot(self, x, y, z, r, v=.95):
        a, b = self.p(x, y, z)
        self.out.append(f"<circle cx='{n(a)}' cy='{n(b)}' r='{n(r)}' fill='{gray(v)}' stroke='none'/>")

    def svg(self):
        return f"<g opacity='{self.opacity}'>{''.join(self.out)}</g>"


def save(name, scenes):
    OUT.mkdir(parents=True, exist_ok=True)
    body = "\n".join(s.svg() for s in scenes)
    (OUT / f"{name}.svg").write_text(
        "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 400' width='1600' height='400'>\n"
        "<!-- scripts/hero/misc_splash.py -->\n"
        "<defs><mask id='m' maskUnits='userSpaceOnUse' x='0' y='0' width='1600' height='400'>"
        f"<g fill='none' stroke-linecap='round' stroke-linejoin='round'>\n{body}\n</g></mask></defs>\n"
        "<rect width='1600' height='400' fill='#fff' mask='url(#m)'/>\n</svg>\n", encoding="utf-8")


# ---- 주변기기 ---------------------------------------------------------------

def keycap(s, x, y, w, u, h=1, tall=.42, accent=False):
    g = u * .035
    X, Y, W, H = x * u + g, y * u + g, w * u - 2 * g, h * u - 2 * g
    s.prism(rrect(X, Y, W, H, u * .08), rrect(X + u * .13, Y + u * .08, W - u * .26, H - u * .27, u * .13),
            0, u * tall, top=.5 if accent else .27, side=.1, stroke=.85, width=1.1)


def tkl(s, u):
    s.box(-.45 * u, -.45 * u, 19.15 * u, 7.15 * u, -.62 * u, 0, u * .4, top=.05, side=.13, stroke=.95, width=1.6)
    rows = [(0, .5, [(x, 1) for x in (0, 2, 3, 4, 5, 6.5, 7.5, 8.5, 9.5, 11, 12, 13, 14)])]
    for r, widths in enumerate(([1] * 13 + [2], [1.5] + [1] * 12 + [1.5], [1.75] + [1] * 11 + [2.25],
                                [2.25] + [1] * 10 + [2.75], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25])):
        x, row = 0, []
        for w in widths:
            row.append((x, w))
            x += w
        rows.append((1.25 + r, (.5, .45, .4, .38, .38)[r], row))
    nav = {0: (0, 1, 2), 1: (0, 1, 2), 2: (0, 1, 2), 4: (1,), 5: (0, 1, 2)}
    for i, (y, tall, row) in enumerate(rows):
        for x, w in reversed(row + [(15.25 + c, 1) for c in nav.get(i, ())]):
            accent = (i, x) in ((0, 0), (3, 12.75)) or (i in (4, 5) and x > 15)
            keycap(s, x, y, w, u, tall=tall, accent=accent)


def split_half(s, u):
    """세로로 어긋난 6열 스플릿 키보드의 왼쪽 반."""
    drop = [.55, .5, .15, 0, .12, .25]
    edge = [(a * u, b * u) for a, b in ((-.35, .25), (1.7, .1), (2.3, -.3), (5.2, -.3), (7.6, .1),
                                        (7.6, 5.5), (6.4, 6.3), (4.4, 6), (-.35, 5))]
    s.prism(edge, edge, -.45 * u, 0, top=.05, side=.13, stroke=.95, width=1.5)
    s.prism(ring(6.8 * u, 2.6 * u, .62 * u), ring(6.8 * u, 2.6 * u, .55 * u), 0, .4 * u, top=.4)
    for r in range(4):
        for c in reversed(range(6)):
            keycap(s, c, drop[c] + r, 1, u, accent=(c, r) == (0, 0))
    keycap(s, 4.8, 4.5, 1, u, 1.35, accent=True)
    for c, y in ((3.7, 4.4), (2.65, 4.4), (1.6, 4.62)):
        keycap(s, c, y, 1, u)


def switch(s, k):
    """분해한 기계식 스위치: 아래부터 하우징, 스프링, 스템, 키캡 (mm × k)."""
    def sq(w, r=.6):
        return rrect(-w / 2 * k, -w / 2 * k, w * k, w * k, r * k)

    s.prism(sq(12), sq(13.4), 0, 5 * k)
    s.prism(sq(15.6), sq(15.6), 5 * k, 6.2 * k, top=.2)
    s.prism(ring(0, 0, 3.4 * k), ring(0, 0, 3.4 * k), 6.2 * k, 7 * k, top=.05)
    turns, steps = 6, 150
    coil = [s.p(2.3 * k * math.cos(2 * math.pi * turns * i / steps), 2.3 * k * math.sin(2 * math.pi * turns * i / steps),
                (8.5 + 9.5 * i / steps) * k) for i in range(steps + 1)]
    s.add(d_of(coil, False), .95, 1.5)
    s.prism(sq(7, .4), sq(7, .4), 20.5 * k, 23.5 * k)
    s.box(-.65 * k, -2 * k, 1.3 * k, 4 * k, 23.5 * k, 27 * k, top=.5)
    s.box(-2 * k, -.65 * k, 4 * k, 1.3 * k, 23.5 * k, 27 * k, top=.5)
    s.prism(sq(18, .8), sq(12.6, 1.6), 31 * k, 39 * k, top=.42)


def peripherals():
    big, half, sw = Scene(884, 194, 14, .5), Scene(590, 238, 14, .42), Scene(908, 146, 14, .46)
    tkl(big, 35)
    split_half(half, 25)
    switch(sw, 3.7)
    save("peripherals", [half, sw, big])


# ---- LLM 작업실 -------------------------------------------------------------

def attention(s, widths, seed):
    """토큰 한 줄과, 그 위로 세운 attention 호. 굵기가 가중치다."""
    rng = random.Random(seed)
    x, tokens, arcs = 0, [], []
    for w in widths:
        tokens.append((x, w))
        x += w + 9
    for j in range(1, len(widths)):
        for i in range(j):
            if i == j - 1 or rng.random() < .36:
                arcs.append((i, j, rng.choice((.7, 1, 1.5, 2.6))))
    for i, j, w in sorted(arcs, key=lambda t: t[2]):
        a, b = (tokens[q][0] + tokens[q][1] / 2 for q in (i, j))
        r = (b - a) / 2
        top = 150 * (1 - math.exp(-r / 120))
        s.wall([(a + r - r * math.cos(math.pi * t / 32), 14 + top * math.sin(math.pi * t / 32)) for t in range(33)],
               13, stroke=min(1, .3 + w * .27), width=w)
    for q, (x, w) in reversed(list(enumerate(tokens))):
        s.box(x, 0, w, 27, 0, 13, 4, top=.55 if q in (3, 8) else .3, side=.1, stroke=.9)
        s.line([(x + 9, 13.5), (x + w - 9, 13.5)], 13, stroke=.75, width=2)


def terminal(s, w, h):
    front = rrect(0, 0, w, h, 9)
    face = [s.p(x, 0, z) for x, z in front]
    s.add(d_of(hull([s.p(x, -12, z) for x, z in front] + face)), .85, 1.2, .16)
    s.add(d_of(face), .95, 1.5, .07)
    s.wall([(0, h - 24), (w, h - 24)], stroke=.8, width=1.1)
    for i in range(3):
        s.dot(15 + 14 * i, 0, h - 12, 3.4)
    rows = [(1, (70, 34)), (0, (120, 40)), (0, (54, 90, 26)), (1, (44, 60)), (0, (150,)), (0, (86, 64))]
    for r, (prompt, words) in enumerate(rows):
        z, x = h - 44 - 19 * r, 16
        if prompt:
            s.wall([(x, z + 5), (x + 6, z), (x, z - 5)], stroke=1, width=2)
            x += 17
        for word in words:
            s.wall([(x, z), (x + word, z)], stroke=.95 if prompt else .55, width=2.8)
            x += word + 11
    s.wall(rrect(16, h - 44 - 19 * 6 - 6, 8, 12), close=True, stroke=None, fill=1)


def raspberry_pi(s, k):
    """Raspberry Pi 5 기판 (85×56mm)."""
    def part(x, y, w, h, z, **kw):
        s.box(x * k, y * k, w * k, h * k, 0, z * k, .4 * k, **kw)

    s.box(0, 0, 85 * k, 56 * k, -1.8 * k, 0, 3 * k, top=.08, side=.2, stroke=.95, width=1.5)
    for i in range(6):
        s.line([((26 + 2.4 * i) * k, 36 * k), ((26 + 2.4 * i) * k, (39 + i * .9) * k),
                ((13 + 1.8 * i) * k, (43 + i * .9) * k), ((13 + 1.8 * i) * k, 48 * k)], stroke=.35, width=1)
    for i in range(5):
        s.line([(41 * k, (21 + 2.4 * i) * k), (45 * k, (21 + 2.4 * i) * k)], stroke=.4, width=1)
    for x, y in ((3.5, 3.5), (61.5, 3.5), (3.5, 52.5), (61.5, 52.5)):
        s.poly(ring(x * k, y * k, 2.6 * k), stroke=.6, width=1)
        s.poly(ring(x * k, y * k, 1.4 * k), stroke=.9, width=1, fill=0)
    part(7, 1, 51, 5, 2.4, top=.12)
    for r in range(2):
        for c in range(20):
            x, y = (8.4 + 2.54 * c) * k, (2.3 + 2.4 * r) * k
            s.add(d_of([s.p(x, y, 2.4 * k), s.p(x, y, 7 * k)], False), .85, 1.3)
    part(69, 2, 19, 14, 14, top=.3, side=.14)
    part(45, 19, 10, 15, 1.4)
    part(24, 19, 17, 17, 1.6, top=.2)
    part(27, 22, 11, 11, 2.6, top=.5)
    part(9, 21, 8, 8, 1.2)
    part(69, 20, 19, 14, 14, top=.3, side=.14)
    for i in reversed(range(7)):
        part(42 + 2.6 * i, 41, 1.4, 6, 3)
    part(69, 38, 19, 15.5, 14, top=.4, side=.14)
    for x, w in ((31, 7), (21, 7), (7, 9)):
        part(x, 49, w, 8.5, 3.4, top=.36)


def metro(s):
    """의존성 그래프의 선형 보기."""
    step, gap = 40, 36
    lanes = [(0, 0, 8), (1, 1, 7), (2, 3, 8), (3, 2, 6)]
    for c, l1, l2 in ((0, 0, 1), (2, 1, 2), (1, 1, 3), (7, 1, 0), (6, 3, 2)):
        s.line([((c + t / 12) * step, (l1 + (l2 - l1) * ease(t / 12)) * gap) for t in range(13)], stroke=.75, width=1.8)
    for lane, a, b in lanes:
        s.line([(a * step, lane * gap), (b * step, lane * gap)], stroke=.75, width=1.8)
    for lane, a, b in lanes:
        for c in range(a, b + 1):
            main = (lane, c) in ((2, 5), (0, 8))
            o = ring(c * step, lane * gap, 8 if main else 5)
            s.prism(o, o, 0, 5, top=.95 if main else .6, side=.3)


def llm_workshop():
    back, pi = Scene(900, 118, 14, .34), Scene(560, 208, 14, .44)
    term, att = Scene(1300, 204, 14, .48), Scene(850, 370, 14, .52)
    metro(back)
    raspberry_pi(pi, 2.9)
    terminal(term, 246, 176)
    attention(att, (48, 66, 34, 82, 44, 58, 38, 74, 52, 32, 64), 5)
    save("llm_workshop", [back, term, pi, att])


# ---- 블로그 개발 -------------------------------------------------------------

def page_layers(s, w, h, gap):
    """블로그 화면을 층으로 띄운 것: 아래부터 격자, 뼈대, 내용."""
    def sheet(z, top):
        s.box(0, 0, w, h, z - 4, z, 7, top=top, side=.3, stroke=.95, width=1.4)

    def posts(z):
        for x, y in ((0, h), (w, h), (w, 0)):
            s.add(d_of([s.p(x, y, z), s.p(x, y, z + gap - 4)], False), .5, 1, extra=DASH)

    def text(z, x, y, widths, step, **kw):
        for i, q in enumerate(widths):
            s.line([(x, y + step * i), (x + q, y + step * i)], z, **{"stroke": .6, "width": 1.6, **kw})

    left, right, head = w * .24, w * .8, 34
    col = right - left

    sheet(0, .05)
    for i in range(1, 12):
        s.line([(w * i / 12, 0), (w * i / 12, h)], stroke=.38, width=.9)
    for i in range(1, 9):
        s.line([(0, h * i / 9), (w, h * i / 9)], stroke=.26, width=.9)
    posts(0)

    sheet(gap, .07)
    for x, y, a, b, v in ((8, 7, w - 16, head - 12, .4), (right + 10, head + 6, w - right - 20, 74, .22),
                          (left, head + 6, col, 62, .3), (10, head + 6, left - 20, h - head - 16, .22),
                          (left, head + 76, col, 52, .46), (left, head + 136, col, h - head - 146, .3)):
        s.box(x, y, a, b, gap, gap + 7, 3, top=v)
    posts(gap)

    z = 2 * gap
    sheet(z, .1)
    s.line([(0, head - 6), (w, head - 6)], z, stroke=.8, width=1.1)
    text(z, 16, 14, (70,), 0, stroke=1, width=3)
    for i in range(4):
        s.poly(ring(w - 20 - 19 * i, 14, 4.6), z, stroke=.9, width=1.1)
    s.poly(ring(left / 2 - 2, head + 22, 17), z, stroke=.95, width=1.4, fill=.45)
    text(z, 14, head + 54, (52, 38, 48, 32, 54, 42, 28, 46), 15, stroke=.55)
    text(z, left, head + 14, (100,), 0, stroke=1, width=5)
    text(z, left, head + 34, (col, col * .94, col, col * .6), 13)
    s.poly(rrect(left, head + 88, col, 50, 3), z, stroke=.9, width=1.2, fill=.24)
    text(z, left + 10, head + 100, (52,), 0, stroke=1, width=3)
    text(z, left + 10, head + 114, (col - 24, col - 70), 12)
    text(z, left, head + 152, (col, col * .7), 13)
    s.line([(right + 16, head + 12), (right + 16, head + 74)], z, stroke=.8, width=1.4)
    text(z, right + 25, head + 16, (30, 22, 32, 18), 18)
    for i in range(4):
        s.dot(right + 16, head + 16 + 18 * i, z, 2.8)


def glyphs(s, text, size):
    """세워 둔 글자 윤곽, 곡선 위의 점(네모)과 조절점(동그라미), 기준선."""
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    from fontTools.ttLib import TTFont

    font = TTFont(FONT)
    gs, cmap, k = font.getGlyphSet(), font.getBestCmap(), size / font["head"].unitsPerEm
    os2 = font["OS/2"]
    width = sum(gs[cmap[ord(c)]].width for c in text) * k
    for v in (0, os2.sxHeight * k, os2.sCapHeight * k, -size * .24):
        s.wall([(-40, v), (width + 40, v)], stroke=.6, width=1, extra=" stroke-dasharray='1 6'")

    def xy(q):
        a, b = s.p(q[0], 0, q[1])
        return f"{n(a)} {n(b)}"

    x = 0
    for ch in text:
        name, pen = cmap[ord(ch)], DecomposingRecordingPen(gs)
        gs[name].draw(pen)
        d, on, off = "", [], []
        for op, args in pen.value:
            pts = [(x + q[0] * k, q[1] * k) for q in args if q]
            if op == "qCurveTo" and len(pts) > 1:
                # TrueType: 이어진 조절점 사이의 가운데가 곡선 위의 점이다.
                for i, c in enumerate(pts[:-1]):
                    end = pts[-1] if i == len(pts) - 2 else ((c[0] + pts[i + 1][0]) / 2, (c[1] + pts[i + 1][1]) / 2)
                    d += f"Q{xy(c)} {xy(end)}"
            elif op == "closePath":
                d += "Z"
            elif pts:
                d += {"moveTo": "M", "lineTo": "L", "curveTo": "C", "qCurveTo": "L"}[op] + " ".join(map(xy, pts))
            if pts:
                on.append(pts[-1])
                off += pts[:-1]
        s.add(d, .95, 1.7, .2)
        for q in on:
            a, b = s.p(q[0], 0, q[1])
            s.out.append(f"<rect x='{n(a - 2.3)}' y='{n(b - 2.3)}' width='4.6' height='4.6' fill='#fff'/>")
        for q in off:
            a, b = s.p(q[0], 0, q[1])
            s.out.append(f"<circle cx='{n(a)}' cy='{n(b)}' r='1.8' stroke='{gray(.6)}'/>")
        x += gs[name].width * k


def commit_graph(s):
    for x, z0, z1 in ((0, 0, 300), (44, 130, 186), (86, 40, 140)):
        s.wall([(x, z0), (x, z1)], stroke=.8, width=2)
    for x0, x1, z0, z1 in ((0, 44, 238, 186), (44, 0, 130, 66), (44, 86, 186, 140)):
        s.wall([(x0 + (x1 - x0) * ease(t / 12), z0 + (z1 - z0) * t / 12) for t in range(13)], stroke=.8, width=2)
    for x, z, big, q in ((0, 300, 1, 96), (0, 238, 0, 62), (44, 186, 0, 78), (44, 130, 0, 30), (86, 100, 0, 84),
                         (0, 66, 0, 40), (86, 40, 1, 60), (0, 0, 0, 74)):
        a, b = s.p(x, 0, z)
        s.out.append(f"<circle cx='{n(a)}' cy='{n(b)}' r='{7 if big else 5}' fill='{gray(.9 if big else .25)}' "
                     f"stroke='{gray(.95)}' stroke-width='1.6'/>")
        s.wall([(x + 20, z), (x + 20 + q, z)], stroke=.45, width=2.6)


def blog_development():
    commits, letters, page = Scene(560, 318, 14, .34), Scene(772, 278, 14, .34), Scene(1165, 236, 26, .52)
    commit_graph(commits)
    glyphs(letters, "Rag", 205)
    page_layers(page, 322, 206, 68)
    save("blog_development", [commits, letters, page])


if __name__ == "__main__":
    peripherals()
    llm_workshop()
    blog_development()
