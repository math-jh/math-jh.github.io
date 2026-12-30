#!/usr/bin/env python3
"""마스트헤드 기념일 로고를 그려 _includes/doodles/<id>.html 로 쓴다.

    python3 scripts/doodles/doodles.py          # 전부 다시 그린다

<id> 는 _data/doodles.yml 의 id 이고, 이야기 페이지 /{ko,en}/days 가 이 조각들을 끼운다
(_layouts/doodle.html). 산출물은 손으로 고치지 않는다.

날을 하나 더하려면 함수 하나를 쓰고 LOGOS 에 넣는다. 함수는 크기 s 를 받아 워드마크
자리에 들어갈 HTML 을 돌려준다. s=1 은 768px 이상(글자 24px, 막대 70px), s=.625 는
휴대폰(글자 15px, 막대 50px). 공통 스타일은 _includes/doodles/common.css.

움직이는 요소에는 class="dd-mv" 를 단다. prefers-reduced-motion 이면 이 클래스의
animation 이 꺼지므로, 애니메이션을 뺀 상태가 곧 완성된 그림이어야 한다.
"""
import math
import pathlib
import random
import re

OUT = pathlib.Path(__file__).resolve().parents[2] / "_includes/doodles"
IV, BR = "#f3f1ea", "#d9a651"  # 워드마크의 상아색, 금색
WORD, LS = "BLACKBOX", 4.8  # LS: 글자 사이 (common.css 의 letter-spacing 과 같은 값)
# Merriweather Light 의 글자 폭 (em)
ADV = {"B": .6505, "L": .6125, "A": .704, "C": .649, "K": .7005, "O": .716, "X": .712}

KEYFRAMES = {
    "in": "from{opacity:0}to{opacity:1}",
    "out": "from{opacity:1}to{opacity:0}",
    "flip": "from{transform:rotate(0deg)}to{transform:rotate(180deg)}",
    "draw": "from{stroke-dashoffset:100}to{stroke-dashoffset:0}",
    "cut": "from{transform:scale(0)}to{transform:none}",
    "wide": "from{width:0}",
    # 파이: 원이 오른쪽으로 56.549 = 18π 를 굴러간다
    "track": "from{stroke-dashoffset:56.549}to{stroke-dashoffset:0}",
    "roll": "from{transform:translateX(-56.549px)}to{transform:none}",
    "spin": "from{transform:rotate(0deg)}to{transform:rotate(360deg)}",
    "push": "from{transform:translateX(-56.5px)}to{transform:none}",
    "push-s": "from{transform:translateX(-35.3px)}to{transform:none}",
    # 갈루아: 촛불
    "sway": "0%,100%{transform:none}35%{transform:skewX(3deg) scaleY(1.05)}70%{transform:skewX(-2deg) scaleY(.97)}",
    "breathe": "0%,100%{opacity:.85}40%{opacity:1}70%{opacity:.75}",
    # 리만: 막대와 글자가 함께 오른다
    "rise": "from{opacity:1;transform:scaleY(0)}to{opacity:1;transform:none}",
    "hold": "0%{opacity:0}8%{opacity:1}92%{opacity:1}100%{opacity:0}",
    "lift": "from{transform:translateY(var(--d))}to{transform:none}",
    # 스토크스: 글자 O 가 고리로 눕고 비눗방울이 출렁인다
    "lay": "from{ry:8.6px;rx:8.6px;stroke:#f3f1ea;transform:translate(-8px,-10.4px)}"
           "to{ry:3.465px;rx:10.5px;stroke:#d9a651;transform:none}",
    "room": "from{width:var(--w)}",
    "wob": "0%,100%{transform:none}25%{transform:scale(1.035,.965)}50%{transform:scale(.975,1.025)}75%{transform:scale(1.012,.988)}",
    "flow": "from{stroke-dashoffset:0}to{stroke-dashoffset:-300}",
    "flowo": "0%,100%{opacity:0}8%,85%{opacity:1}",
    # 새해: 숫자판이 지난해 숫자에서 올해 숫자로 넘어간다 (한 칸이 28)
    "wheel": "from{transform:translateY(calc((var(--n) - var(--r))*-28px))}to{transform:translateY(calc(var(--n)*-28px))}",
}


# ── 공통 부품 ────────────────────────────────────────────────────────────
def mv(name, t, d=.5, ease="ease-out"):
    return f'class="dd-mv" style="animation:dd-{name} {d}s {t:g}s {ease} both"'


def head(x, y, deg, h, col):
    """stealth 화살촉. 끝점 (x, y), 방향 deg 는 화면 좌표에서 시계방향이 +."""
    a = math.radians(deg)

    def p(u, v):
        return f"{x + u*math.cos(a) - v*math.sin(a):.2f} {y + u*math.sin(a) + v*math.cos(a):.2f}"
    return f'<path d="M{p(0, 0)}L{p(-h, h*.4)}L{p(-h*.68, 0)}L{p(-h, -h*.4)}z" fill="{col}" stroke="none"/>'


def svg(w, box, inner, style="", attrs='fill="none" stroke-linecap="round"'):
    """폭 w px, viewBox 는 box. 높이는 비율을 따른다."""
    return (f'<svg width="{w:.1f}" height="{w*box[3]/box[2]:.1f}" viewBox="{" ".join(f"{v:g}" for v in box)}" '
            f'{attrs} style="overflow:visible;{style}">{inner}</svg>')


def glyph_x(fs):
    """각 글자의 왼쪽 x 와 전체 폭."""
    x, out = 0, []
    for c in WORD:
        out.append(x)
        x += ADV[c]*fs + LS
    return out, x - LS


def text(c, x, y, fs, extra=""):
    return f'<text x="{x:.2f}" y="{y:.2f}" text-anchor="middle" fill="{IV}" font-size="{fs}" letter-spacing="0" {extra}>{c}</text>'


# ── 1월 1일 새해: 워드마크 옆에 연도를 세는 상자 넷 ───────────────────────
def newyear(s, year="2026"):
    """숫자판에는 9, 0, 1, …, 9 가 세로로 있고 --n 번째 칸(숫자 + 1)이 보인다. --r 은 넘어가는
    칸 수. 둘 다 Doodle.js 의 setYear 가 그해에 맞게 고치고, 여기 적힌 해는 처음 값일 뿐이다."""
    before, out = str(int(year) - 1), ""
    for i, d in enumerate(year):
        strip = "".join(f'<text x="10" y="{28*k + 21}">{(k + 9) % 10}</text>' for k in range(11))
        n, r = int(d) + 1, int(d != before[i])
        out += (f'<svg x="{24*i + 1}" y="1" width="20" height="28"><g class="dd-mv" data-wheel="{i}" style="--n:{n};--r:{r};'
                f'transform:translateY(calc(var(--n)*-28px));animation:dd-wheel 1.1s .7s cubic-bezier(.6,-.2,.3,1.25) both">{strip}</g></svg>'
                f'<rect x="{24*i + 1}" y="1" width="20" height="28" fill="none" stroke="{BR}" stroke-width="1.5"/>')
    return "BLACKBOX" + svg(94*s, (0, 0, 94, 30), out, f"margin:0 0 {-1.8*s:.1f}px {12*s:g}px",
                         f'fill="{IV}" font-family="KaTeX_Main,serif" font-size="21" letter-spacing="0" text-anchor="middle"')


# ── 1월 14일 세계 논리의 날: A 는 ∀, O 는 ∅ ──────────────────────────────
def logic(s):
    a = (f'<span class="dd-mv" style="display:inline-block;letter-spacing:0;margin-right:{LS}px;color:{BR};'
         f'transform:rotate(180deg);transform-origin:50% calc(50% - .016em);animation:dd-flip .7s .5s ease-in-out both">A</span>')
    o = (f'<circle cx="9" cy="-9" r="8.6" stroke="{BR}" stroke-width="1.7"/>'
         f'<path pathLength="100" stroke-dasharray="100" d="M2.2 .8 15.8-18.8" stroke="{BR}" stroke-width="1.7" {mv("draw", 1.3, .4)}/>')
    return f'BL{a}CKB{svg(18*s, (0, -18, 18, 18), o, f"margin:0 {LS}px 0 {1.4*s:.1f}px")}X'


# ── 3월 14일 파이 데이: 지름 18 인 O 가 18π 를 굴러간다 ──────────────────
DIGITS = "3.14159 26535 89793 23846 26433 83279 50288 41971 69399 37510"


def pi(s):
    ease = "2.8s .5s cubic-bezier(.45,.05,.3,1) both"
    inner = (f'<line class="dd-mv" x1="10" y1="19" x2="66.549" y2="19" stroke-dasharray="56.549" style="animation:dd-track {ease}"/>'
             f'<g class="dd-mv" style="animation:dd-roll {ease}"><g class="dd-mv" style="transform-origin:66.549px 10px;animation:dd-spin {ease}">'
             '<circle cx="66.549" cy="10" r="9"/><line x1="66.549" y1="10" x2="66.549" y2="19"/></g></g>')
    roll = svg(76.549*s, (0, 0, 76.549, 20), inner, "vertical-align:-1px;margin-right:.3em",
               f'fill="none" stroke="{BR}" stroke-width="1.7" stroke-linecap="round"')
    x = f'<span class="dd-mv" style="display:inline-block;animation:dd-push{"" if s == 1 else "-s"} {ease}">X</span>'
    return f"BLACKB{roll}{x}" + (f'<span class="doodle__digits">{DIGITS}</span>' if s == 1 else "")


# ── 3월 23일 뇌터의 생일: 뉴턴의 요람 ────────────────────────────────────
PERIOD, SWINGS = 1.25, 5


def swing(side, amp):
    """한쪽 끝 글자의 감쇠 진동을 keyframes 로. 왼쪽이 떨어지면 오른쪽이 나가고, 되돌아온다."""
    total, keys = PERIOD*SWINGS, {}
    for k in range(SWINGS):
        a, t = amp*.78**k, k*PERIOD
        if side == "l":
            keys[t], keys[t + PERIOD/4], keys[t + 3*PERIOD/4] = ("ease-in", a), ("linear", 0), ("ease-out", 0)
        else:
            keys[t + PERIOD/4], keys[t + PERIOD/2], keys[t + 3*PERIOD/4] = ("ease-out", 0), ("ease-in", -a*.9), ("linear", 0)
    if side == "r":
        keys[0] = ("linear", 0)
    keys[total] = ("linear", 0)
    return "".join(f"{100*t/total:.4g}%{{transform:rotate({a:.1f}deg);animation-timing-function:{e}}}"
                   for t, (e, a) in sorted(keys.items()))


AMP = {"": 34, "-s": 20}  # 휴대폰은 왼쪽 여백이 좁다
for _sfx, _amp in AMP.items():
    for _side in "lr":
        KEYFRAMES[f"swing-{_side}{_sfx}"] = swing(_side, _amp)


def noether(s):
    fs, h, base, sfx = (24, 70, 44, "") if s == 1 else (15, 50, 30.5, "-s")
    xs, total = glyph_x(fs)
    top, out = base - .745*fs - 1.5, ""
    for i, c in enumerate(WORD):
        cx = xs[i] + ADV[c]*fs/2
        g = f'<path d="M{cx:.2f} 0V{top:.2f}" stroke="{BR}" stroke-width="{1 if s == 1 else .8}"/>' + text(c, cx, base, fs)
        if i in (0, 7):
            side = "l" if i == 0 else "r"
            rest = f"transform:rotate({AMP[sfx]}deg);" if i == 0 else ""  # 움직임이 꺼진 화면에서는 B 를 든 채로 둔다
            g = f'<g class="dd-mv" style="transform-origin:{cx:.2f}px 0;{rest}animation:dd-swing-{side}{sfx} {PERIOD*SWINGS}s .6s linear both">{g}</g>'
        out += g
    return svg(total, (0, 0, round(total, 1), h), out, "display:block")


# ── 5월 29·30일 갈루아의 마지막 밤: L 이 촛불 ────────────────────────────
def galois(s):
    gid = f"dd-glow{'' if s == 1 else '-s'}"
    candle = (f'<defs><radialGradient id="{gid}"><stop offset="0" stop-color="#f0b95c" stop-opacity=".42"/><stop offset=".4" stop-color="#f0b95c" stop-opacity=".13"/><stop offset="1" stop-color="#f0b95c" stop-opacity="0"/></radialGradient></defs>'
              f'<circle class="dd-mv" cx="6" cy="8" r="42" fill="url(#{gid})" style="pointer-events:none;animation:dd-breathe 3.4s ease-in-out infinite"/>'
              '<path d="M3 15.5q3-1.3 6 0V33H3z" fill="#f3e6c4"/><path d="M6 15v-3" stroke="#8a6a3a"/>'
              '<path class="dd-mv" d="M6 1.5c2 2.9 3 4.7 3 6.5a3 3 0 0 1-6 0c0-1.8 1-3.6 3-6.5z" fill="#f2bf63" style="transform-origin:6px 11px;animation:dd-sway 3.4s ease-in-out infinite"/>'
              f'<path d="M.8 33h15" fill="none" stroke="{BR}" stroke-width="1.7" stroke-linecap="round"/><circle cx="14.6" cy="29.6" r="2.3" fill="none" stroke="{BR}" stroke-width="1.3"/>')
    fade = "".join(f'<span style="color:{c}">{ch}</span>' for ch, c in
                   zip("ACKBOX", ("#f3dcae", "#dcc59a", "#bfab88", "#a89a80", "#968b78", "#8a8172")))
    return (f'<span style="color:#f3dcae">B</span>{svg(18*s, (0, 0, 18, 34), candle, "vertical-align:-1px;margin-right:.22em", "")}{fade}')


# ── 8월 4일 매클레인의 생일: BLACK → BOX ─────────────────────────────────
def maclane(s):
    w, h = (56, 7.5) if s == 1 else (31, 5.2)
    tip, y, height = w - LS, -9*s, 18*s
    inner = f'<path d="M1 {y:g}H{tip - h*.6:.1f}" stroke="{BR}" stroke-width="{1.5 if s == 1 else 1.2}"/>{head(tip, y, 0, h, BR)}'
    arrow = (f'<span class="dd-mv" style="display:inline-block;position:relative;width:{w}px;height:{height:g}px;clip-path:inset(0);animation:dd-wide 1.1s .6s cubic-bezier(.4,.05,.25,1) both">'
             f'{svg(w, (0, -height, w, height), inner, "position:absolute;right:0;top:0")}</span>')
    return f"BLACK{arrow}BOX"


# ── 8월 13일 스토크스의 생일: 고리는 그대로, 비눗막만 부푼다 ──────────────
RING, KY, CZ = 10.5, .33, .944  # 고리 반지름, 가로원의 눌림, 높이의 눌림
HEIGHTS = ((0, 0), (14, 3), (32, 10), (50, 19), (66, 27), (78, 32.5), (88, 28), (95, 30.6), (100, 30))  # (%, 막의 높이)


def cap(h, u, th):
    """경계가 고리로 고정된 구면 캡 위의 점. u=0 경계, u=1 꼭대기."""
    if h < .02:
        r, z = RING*(1 - u), 0
    else:
        big = (RING*RING + h*h)/(2*h)
        zc = h - big
        p0 = math.atan2(-zc, RING)
        p = p0 + (math.pi/2 - p0)*u
        r, z = big*math.cos(p), zc + big*math.sin(p)
    return r*math.cos(th), r*math.sin(th)*KY - z*CZ


def line(points):
    return "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in points)


def outline(h, n=44):
    pts = [cap(h, u/26, 2*math.pi*t/72) for u in range(27) for t in range(72)]
    dirs = [2*math.pi*(k + .5)/n for k in range(n)]
    return line(max(pts, key=lambda q, a=a: q[0]*math.cos(a) + q[1]*math.sin(a)) for a in dirs) + "z"


def contours(h):
    return "".join(line(cap(h, u, math.pi*t/12) for t in range(13)) for u in (.27, .5, .73))


def glint(h):
    return "".join(line(cap(h, a + b*t/6, math.pi*(c + e*t/6)) for t in range(7))
                   for a, b, c, e in ((.52, .22, .86, -.1), (.36, .07, .16, .05)))


FILM = {"film": outline, "film-c": contours, "film-g": glint}
for _name, _fn in FILM.items():
    KEYFRAMES[_name] = "".join(f'{p}%{{d:path("{_fn(h)}")}}' for p, h in HEIGHTS)


def stokes(s):
    w, gid = 37, f"dd-soap{'' if s == 1 else '-s'}"

    def film(name, attrs):
        return f'<path class="dd-mv" d="{FILM[name](HEIGHTS[-1][1])}" {attrs} style="animation:dd-{name} 1.7s 1.25s linear both"/>'
    ring = f'rx="{RING}" ry="{RING*KY:.3f}"'
    g = (f'<defs><radialGradient id="{gid}" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="{IV}" stop-opacity=".05"/><stop offset=".62" stop-color="{BR}" stop-opacity=".12"/><stop offset="1" stop-color="{IV}" stop-opacity=".38"/></radialGradient></defs>'
         f'<g class="dd-mv" style="transform-origin:0 0;animation:dd-wob 1.6s 2.95s ease-in-out both"><g {mv("in", 1.05, .25)}>'
         + film("film", f'fill="url(#{gid})" stroke="{IV}" stroke-width="1.1" stroke-linejoin="round"')
         + film("film-c", f'stroke="{IV}" stroke-opacity=".3" stroke-width=".6"')
         + film("film-g", f'stroke="{IV}" stroke-width="1.7"')
         + f'</g></g><ellipse {ring} stroke="{BR}" stroke-width="1.8" class="dd-mv" style="animation:dd-lay .7s .45s ease-in-out both"/>'
         f'<ellipse {ring} pathLength="100" stroke="#fff3d6" stroke-width="1.8" stroke-dasharray="12 88" class="dd-mv" style="opacity:0;animation:dd-flow 3.6s 1.2s linear both,dd-flowo 3.6s 1.2s linear both"/>'
         f'<g {mv("in", 1.1, .3)}>{head(3.4, RING*KY, 0, 7, BR)}</g>')
    start, gap = (24.2, 2.4) if s == 1 else (17.4, 3.4)  # 글자 O 로 서 있을 때의 폭, 방울과 X 사이
    return (f'BLACKB<span class="dd-mv" style="--w:{start}px;display:inline-block;position:relative;width:{w*s + gap:.1f}px;height:{18*s:g}px;animation:dd-room 1.9s .5s cubic-bezier(.3,.2,.4,1) both">'
            f'{svg(w*s, (-17.2, -14.6, w, 18), g, f"position:absolute;left:0;bottom:{-5*s:g}px")}</span>X')


# ── 9월 17일 리만의 생일: 글자 여덟이 막대 여덟 위에 선다 ─────────────────
def riemann(s):
    """막대는 8 → 24 → 72 로 는다. 세 조각으로 나누면 가운데점이 남으므로 글자는 움직이지 않는다."""
    fs, h, lo, amp, base, gap = (24, 70, 9, 21, 44, 5.2) if s == 1 else (15, 50, 6, 14.5, 30.5, 3.4)
    xs, total = glyph_x(fs)
    cells = [(x - LS/2, x + ADV[c]*fs + LS/2) for x, c in zip(xs, WORD)]
    x0, x1 = cells[0][0], cells[-1][1]

    def f(x):
        t = (x - x0)/(x1 - x0)
        return lo + amp*(.5 - .5*math.cos(2*math.pi*(.1 + 1.02*t)))*(.72 + .28*t)
    styles = ("transform-origin:0 100%;opacity:0;animation:dd-rise .8s .4s cubic-bezier(.3,.1,.3,1) both,dd-out .25s 2s both",
              "opacity:0;animation:dd-hold 1.35s 1.95s linear both", "animation:dd-in .3s 3.1s both")
    out = ""
    for m, g, st in zip((1, 3, 9), (1.2, .8, .45), styles):
        g *= 1 if s == 1 else .75
        d = ""
        for a, b in cells:
            w = (b - a)/m
            for k in range(m):
                y = f(a + w*(k + .5))
                d += f"M{a + w*k + g/2:.2f} {h}v{-y:.2f}h{w - g:.2f}v{y:.2f}z"
        out += f'<path class="dd-mv" d="{d}" fill="{BR}" style="{st}"/>'
    curve = line((x0 + (x1 - x0)*k/60, h - f(x0 + (x1 - x0)*k/60)) for k in range(61))
    out += f'<path pathLength="100" stroke-dasharray="100" d="{curve}" stroke="{IV}" stroke-width="{1.3 if s == 1 else 1}" {mv("draw", 3.4, .9, "ease-in-out")}/>'
    for (a, b), c in zip(cells, WORD):
        y = h - f((a + b)/2) - gap
        out += text(c, (a + b)/2, y, fs, f'class="dd-mv" style="--d:{base - y:.2f}px;animation:dd-lift .8s .4s cubic-bezier(.3,.1,.3,1) both"')
    return svg(total, (0, 0, round(total, 1), h), out, "display:block")


# ── 10월 16일 사원수의 날: 다리 돌에 새긴 칼자국 ──────────────────────────
STROKES = {  # 글자: (폭, 획들). 대문자 높이 10, 아래가 +y
    "B": (5.6, [(0, -.2, 0, 10.2), (-.4, 0, 3.9, .5), (3.6, .3, 4.7, 2.6), (4.8, 2.2, 3.3, 4.6), (3.7, 4.5, -.2, 4.9), (3.0, 4.6, 5.5, 6.6), (5.5, 6.1, 5.0, 8.9), (5.3, 8.5, -.4, 10.1)]),
    "L": (4.8, [(0, -.2, 0, 10.2), (-.4, 10, 4.9, 9.8)]),
    "A": (7.0, [(3.7, -.4, 0, 10.2), (3.2, -.3, 7.0, 10.2), (1.2, 6.6, 5.9, 6.4)]),
    "C": (6.2, [(6.3, 1.9, 3.5, -.1), (4.0, -.1, .8, 2.1), (1.1, 1.6, 0, 5.4), (0, 4.8, 1.2, 8.6), (.9, 8.1, 4.0, 10.1), (3.5, 10.1, 6.4, 8.1)]),
    "K": (5.8, [(0, -.2, 0, 10.2), (5.6, -.2, -.1, 5.9), (1.7, 3.9, 6.1, 10.2)]),
    "O": (7.2, [(4.0, -.2, .8, 2.0), (1.1, 1.5, 0, 5.4), (0, 4.7, 1.2, 8.7), (.9, 8.1, 3.9, 10.2), (3.3, 10.1, 6.6, 8.0), (6.3, 8.5, 7.3, 4.7), (7.3, 5.3, 6.2, 1.4), (6.5, 1.9, 3.4, -.1)]),
    "X": (6.2, [(-.1, -.2, 6.3, 10.2), (6.2, -.3, -.1, 10.2)]),
    "i": (2.2, [(2.2, 3.6, .9, 10.1), (2.6, .7, 2.2, 2.1)]),
    "j": (3.2, [(3.2, 3.6, 1.6, 12.0), (1.9, 11.6, -.8, 13.1), (3.6, .7, 3.2, 2.1)]),
    "k": (5.0, [(2.2, -.3, .2, 10.1), (5.2, 3.7, .8, 7.4), (2.2, 6.0, 4.7, 10.2)]),
    "2": (2.6, [(-.1, -2.2, 1.2, -3.4), (.9, -3.4, 2.5, -2.3), (2.5, -2.7, 1.9, -.9), (2.2, -1.4, -.2, 1.5), (-.3, 1.3, 2.8, 1.1)]),
    "=": (5.2, [(0, 4.9, 5.3, 4.7), (-.1, 7.4, 5.2, 7.3)]),
    "-": (4.8, [(0, 6.2, 4.9, 6.0)]),
    "1": (2.4, [(0, 2.3, 2.2, -.1), (2.0, -.3, 2.0, 10.2)]),
}
FORMULA = "i2 = j2 = k2 = ijk = -1"


def carve(txt, track, wid, dark, light, width, anim=None, style="", attrs="", seed=3):
    """획 하나는 V자 홈이다. 양 끝이 뾰족한 육각형을 축으로 갈라, 왼쪽 위에서 오는 빛에 맞춰 두 면을 칠한다."""
    def rgb(c):
        return [int(c[i:i + 2], 16) for i in (1, 3, 5)]
    x, strokes = 0, []
    for i, c in enumerate(txt):
        if c == " ":
            x += 2.6
            continue
        if c == "2":
            x += .9 if txt[i - 1] in "ij" else -.5
        w, st = STROKES[c]
        strokes += [(x + a, b, x + c_, d, c) for a, b, c_, d in st]
        x += w + track
    rnd, dk, lt, out = random.Random(seed), rgb(dark), rgb(light), ""
    for i, (xa, ya, xb, yb, c) in enumerate(strokes):
        ln = math.hypot(xb - xa, yb - ya)
        ux, uy = (xb - xa)/ln, (yb - ya)/ln
        w = wid*(.62 if c == "2" else 1)*rnd.uniform(.88, 1.12)
        a, b = min(ln*.3, w*1.5), min(ln*.42, w*2.6)  # 칼이 들어갈 때 짧고 나올 때 길다

        def p(u, v):
            return f"{xa + ux*u - uy*v:.2f} {ya + uy*u + ux*v:.2f}"
        g = ""
        for side in (1, -1):
            lit = ((ux - uy)*side/math.sqrt(2) + 1)/2
            fill = "#" + "".join(f"{round(m + (n - m)*lit):02x}" for m, n in zip(dk, lt))
            g += f'<path d="M{p(0, 0)}L{p(a, w*side)}L{p(ln - b, w*side*.8)}L{p(ln, 0)}z" fill="{fill}"/>'
        if anim:
            t0, step, dur = anim
            g = f'<g class="dd-mv" style="transform-origin:{xa:.1f}px {ya:.1f}px;animation:dd-cut {dur}s {t0 + i*step:.2f}s ease-out both">{g}</g>'
        out += g
    total = x - track + 1.5
    return svg(width(total), (-.7, -4, round(total, 1), 18), out, "display:block;" + style, attrs)


def quaternion(s):
    navy = ("#5d6473", "#f6f3ea")
    if s != 1:
        return carve(WORD, 4, .74, *navy, lambda w: w*1.3, (.4, .05, .14))
    return carve(WORD, 4, .68, *navy, lambda w: w*1.78) + carve(FORMULA, 1.1, .6, *navy, lambda w: w*1.5, (.6, .07, .18), "margin-left:30px")


# ── 11월 8일 하우스도르프의 생일: O 와 X 를 갈라놓는 열린집합 ─────────────
def hausdorff(s):
    def ball(x, t):
        return f'<circle cx="{x}" cy="-9" r="16" stroke="{BR}" stroke-width="1.3" stroke-dasharray="3.2 3.4" {mv("in", t, .6)}/>'

    def cell(c, w):
        return f'<span style="display:inline-block;letter-spacing:0;width:{w*s:.1f}px">{c}</span>'
    balls = svg(62*s, (0, -18, 62, 18), ball(14, .7) + ball(50, 1.2), f"margin-right:{-62*s:.1f}px")
    return f'BLACKB{balls}{cell("", 4.6)}{cell("O", 36.8)}{cell("X", 24)}'


# ── 12월 17일 리의 생일: X 는 B₂ 의 긴 근 넷 ─────────────────────────────
def root(deg, ln, col, sw, h, t=None):
    a = math.radians(deg)
    x, y = math.cos(a), -math.sin(a)
    g = f'<path d="M0 0L{x*(ln - h*.7):.2f} {y*(ln - h*.7):.2f}" stroke="{col}" stroke-width="{sw:g}" fill="none"/>{head(x*ln, y*ln, -deg, h, col)}'
    return g if t is None else f'<g class="dd-mv" style="transform-origin:0 0;animation:dd-cut .45s {t:.2f}s ease-out both">{g}</g>'


def lie(s):
    size, sw, h = (20, 1.45, 5.2) if s == 1 else (12.5, 1.1, 3.7)
    v = size/2 + 1
    g = "".join(root(d, size/2, "#4a4f5c", sw*.85, h*.9, .6 + .18*i) for i, d in enumerate((0, 90, 180, 270)))
    g += "".join(root(d, size/math.sqrt(2), IV, sw, h) for d in (45, 135, 225, 315))
    return f'BLACKBO{svg(2*v, (-v, -v, 2*v, 2*v), g, f"vertical-align:{-.135 if s == 1 else -.11}em;margin-left:.02em")}'


# ── 이야기 머리의 큰 그림. 여기 없는 날은 로고를 크게 쓴다 ─────────────────
def band_pi():
    ease = "2.8s .5s cubic-bezier(.45,.05,.3,1) both"
    ticks = "".join(f"M{x} 19v1.4" for x in (10, 28, 46, 64, 66.549))
    nums = "".join(f'<text x="{x}" y="24">{n}</text>' for n, x in enumerate((10, 28, 46, 63.2)))
    return ('<div class="day-band__row">'
            '<svg class="day-band__line" viewBox="0 0 76.549 26" role="img" aria-label="π" fill="none" '
            f'stroke="{BR}" stroke-width=".3" stroke-linecap="round"><path d="M4 19h70" stroke="#5c6478" stroke-width=".15"/><path d="{ticks}" stroke="#8e96a8" stroke-width=".15"/>'
            f'<g fill="#c3c8d4" stroke="none" font-family="KaTeX_Main,serif" font-size="2.8" text-anchor="middle">{nums}<text x="67.6" y="24" font-family="KaTeX_Math,serif" font-style="italic">π</text></g>'
            f'<line class="dd-mv" x1="10" y1="19" x2="66.549" y2="19" stroke-dasharray="56.549" style="animation:dd-track {ease}"/>'
            f'<g class="dd-mv" style="animation:dd-roll {ease}"><g class="dd-mv" style="transform-origin:66.549px 10px;animation:dd-spin {ease}"><circle cx="66.549" cy="10" r="9"/><line x1="66.549" y1="10" x2="66.549" y2="19"/></g></g></svg>'
            f'<div class="day-band__digits" aria-hidden="true">{DIGITS}</div></div>')


def band_galois():
    return ('<svg class="day-band__candle" viewBox="0 0 24 64" aria-hidden="true"><defs><radialGradient id="dd-night"><stop offset="0" stop-color="#f0b95c" stop-opacity=".34"/><stop offset=".25" stop-color="#e8a948" stop-opacity=".13"/><stop offset="1" stop-color="#e8a948" stop-opacity="0"/></radialGradient></defs>'
            '<circle class="dd-mv" cx="12" cy="10" r="92" fill="url(#dd-night)" style="animation:dd-breathe 3.4s ease-in-out infinite;pointer-events:none"/>'
            '<path d="M7.5 19.5q1-1.2 2.4-.9 2.2-1 4.2 0 1.5-.2 2.4.9V58h-9z" fill="#efe0ba"/><path d="M7.5 21c.2 3.5 1.4 3 1.5 6.5.1 2 1.2 2 1.2 0 0-3-.5-5 .8-7" fill="#d8c596"/><path d="M12 19v-4" stroke="#6b4f28" stroke-width=".9"/>'
            '<path class="dd-mv" d="M12 1.5c2.8 4 4.2 6.6 4.2 9.2a4.2 4.2 0 0 1-8.4 0c0-2.6 1.4-5.2 4.2-9.2z" fill="#f2bf63" style="transform-origin:12px 15px;animation:dd-sway 3.4s ease-in-out infinite"/>'
            '<path d="M1 58h22c-1 3.6-3.5 5-7 5H8c-3.5 0-6-1.4-7-5z" fill="#a37a37"/></svg>')


def band_quaternion():
    return carve(FORMULA, 1.3, .52, "#37352e", "#d9d6ca", lambda w: 700, (.5, .07, .2),
                 "max-width:100%;height:auto", 'role="img" aria-label="i² = j² = k² = ijk = −1"')


def band_lie():
    r, third, half = 88, 1/math.sqrt(3), 1/math.sqrt(2)
    kinds = {"A": [(60*i, r, IV) for i in range(6)],
             "B": [(45 + 90*i, r, IV) for i in range(4)] + [(90*i, r*half, BR) for i in range(4)],
             "G": [(30 + 60*i, r, IV) for i in range(6)] + [(60*i, r*third, BR) for i in range(6)]}
    out = ""
    for n, (k, roots) in enumerate(kinds.items()):
        g = "".join(root(d, ln, c, 1.7, 12, .4 + .7*n + .07*i) for i, (d, ln, c) in enumerate(roots))
        out += f'<figure><svg viewBox="-103 -100 206 200" aria-hidden="true">{g}</svg><figcaption><i>{k}</i><sub>2</sub></figcaption></figure>'
    return f'<div class="day-band__roots">{out}</div>'


LOGOS = dict(newyear=newyear, logic=logic, pi=pi, noether=noether, galois=galois, maclane=maclane, stokes=stokes,
             riemann=riemann, quaternion=quaternion, hausdorff=hausdorff, lie=lie)
BANDS = dict(pi=band_pi, galois=band_galois, quaternion=band_quaternion, lie=band_lie)


def with_keyframes(html):
    used = sorted(set(re.findall(r"animation:dd-([\w-]+)|,dd-([\w-]+)", html)))
    css = "".join(f"@keyframes dd-{a or b}{{{KEYFRAMES[a or b]}}}" for a, b in used)
    return f"<style>{css}</style>\n{html}\n"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, draw in LOGOS.items():
        html = f'<span class="doodle__wide">{draw(1)}</span>\n<span class="doodle__phone">{draw(.625)}</span>'
        (OUT/f"{name}.html").write_text(with_keyframes(html), encoding="utf-8")
    for name, draw in BANDS.items():
        (OUT/f"{name}-band.html").write_text(with_keyframes(draw()), encoding="utf-8")


if __name__ == "__main__":
    main()
