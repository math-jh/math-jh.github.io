#!/usr/bin/env python3
"""마스트헤드 기념일 로고를 그려 _includes/doodles/<id>.html 로 쓴다.

    python3 scripts/doodles/doodles.py          # 전부 다시 그린다

<id> 는 _data/doodles.yml 의 id 이고, 이야기 페이지 /{ko,en}/play/days 가 이 조각들을 끼운다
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
    # 칸토어: 줄이 하나씩 아래에서 올라오며 위에 쌓인 것을 민다
    "push-up": "0%{transform:translateY(var(--p0));animation-timing-function:ease-out}17%,28%{transform:translateY(var(--p1));animation-timing-function:ease-out}"
               "45%,55%{transform:translateY(var(--p2));animation-timing-function:ease-out}72%,83%{transform:translateY(var(--p3));animation-timing-function:ease-out}100%{transform:none}",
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
    # 아벨: 두 낱말이 위아래로 비켜 자리를 바꾼다
    "swap": "from{transform:translate(var(--x),0)}50%{transform:translate(var(--h),var(--y))}to{transform:none}",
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


# ── 전체를 SVG 로 쓰는 로고의 글줄 ───────────────────────────────────────
def word(s, base, h, extra="", skip="", below=""):
    """글자 여덟을 밑줄 y=base 에 놓는다. extra 는 글자 위, below 는 글자 아래에 깔린다."""
    fs = 24 if s == 1 else 15
    xs, total = glyph_x(fs)
    g = "".join(text(c, x + ADV[c]*fs/2, base, fs) for i, (x, c) in enumerate(zip(xs, WORD)) if str(i) not in skip)
    return svg(total, (0, 0, round(total, 1), h), below + g + extra, "display:block")


# ── 1월 23일 힐베르트의 생일: O 는 힐베르트 곡선 ──────────────────────────
def hilbert(s):
    n, w = 8, (20 if s == 1 else 13)

    def spot(d):
        x = y = 0
        k = 1
        while k < n:
            rx = 1 & (d//2)
            ry = 1 & (d ^ rx)
            if ry == 0:
                if rx:
                    x, y = k - 1 - x, k - 1 - y
                x, y = y, x
            x, y, d, k = x + k*rx, y + k*ry, d//4, k*2
        return x*w/(n - 1), -y*w/(n - 1)
    d = line(spot(i) for i in range(n*n))
    sw = 1.25 if s == 1 else .85
    p = f'<path pathLength="100" stroke-dasharray="100" d="{d}" stroke="{BR}" stroke-width="{sw}" stroke-linejoin="round" {mv("draw", .5, 2.6, "linear")}/>'
    return f'BLACKB{svg(w, (0, -w, w, w), p, f"margin:0 {LS + 1.5*s:.1f}px {-1*s:.1f}px {1.5*s:.1f}px")}X'


# ── 2월 13일 디리클레의 생일: 칸은 일곱, 글자는 여덟 ─────────────────────
def dirichlet(s):
    fs, h, base, cell, wall = (24, 70, 53, 24.5, 21) if s == 1 else (15, 50, 38.5, 15.6, 13.5)
    total, floor = 7*cell, base + (4 if s == 1 else 2.6)
    frame = f"M.7 {floor}H{total - .7:.1f}" + "".join(f"M{min(max(i*cell, .7), total - .7):.1f} {floor}v{-wall}" for i in range(8))
    out = f'<path d="{frame}" stroke="{BR}" stroke-width="{1.4 if s == 1 else 1.1}" stroke-linejoin="round"/>'
    out += "".join(text(c, (i + .5)*cell, base, fs) for i, c in enumerate(WORD[:7]))
    y = base - .76*fs
    out += (f'<g class="dd-mv" style="--d:{-y:.1f}px;animation:dd-lift .75s .7s cubic-bezier(.5,0,.8,.6) both">'
            f'<g transform="rotate(8 {6.5*cell:.1f} {y:.1f})">{text("X", 6.5*cell, y, fs)}</g></g>')
    return svg(total, (0, 0, round(total, 1), h), out, "display:block")


# ── 3월 3일 칸토어의 생일: 가운데 1/3 을 지워 나간다 ─────────────────────
def cantor(s):
    # 평소 로고에서 시작해, 1/3 크기의 로고 둘이 아래에서 올라오며 위로 민다. 그다음은 글자가 너무 작아서
    # 굵은 선으로 잇는다. 줄이 늘 때마다 쌓인 것 전체가 가운데에 오도록 한 번에 밀려 올라간다
    fs, base, small, top, gap, bar, h = (24, 29, 43, 48.6, 5.6, 2.7, 70) if s == 1 else (15, 21, 30.6, 34.6, 4.3, 2, 50)
    xs, total = glyph_x(fs)
    logo = "".join(text(c, x + ADV[c]*fs/2, 0, fs) for x, c in zip(xs, WORD))
    third = [(0, total/3), (total*2/3, total)]
    pair = "".join(f'<g transform="translate({a:.2f} {small}) scale({1/3:.5f})">{logo.replace(IV, BR)}</g>' for a, _ in third)
    rows, parts, foot = [pair], third, [base, small]
    for k in range(3):
        parts = [q for a, b in parts for q in ((a, a + (b - a)/3), (b - (b - a)/3, b))]
        d = "".join(f"M{a:.2f} {top + k*gap:.1f}h{b - a:.2f}v{bar}h{a - b:.2f}z" for a, b in parts)
        rows.append(f'<path d="{d}" fill="{BR}"/>')
        foot.append(top + k*gap + bar)
    out = f'<g transform="translate(0 {base})">{logo}</g>'
    out += "".join(f'<g {mv("in", .7 + .8*k, .2)}>{row}</g>' for k, row in enumerate(rows))
    low = ";".join(f"--p{k}:{(foot[-1] - y)/2:.1f}px" for k, y in enumerate(foot[:-1]))
    out = f'<g class="dd-mv" style="{low};animation:dd-push-up 2.9s .7s both">{out}</g>'
    return svg(total, (0, 0, round(total, 1), h), out, "display:block")


# ── 3월 28일 그로텐디크의 생일: 글자마다 Spec Z 의 점 하나 ───────────────
def grothendieck(s):
    fs, base, y, h, r = (24, 37, 50, 70, 2.3) if s == 1 else (15, 27, 36, 50, 1.6)
    xs, total = glyph_x(fs)
    gid = f"dd-gen{'' if s == 1 else '-s'}"
    out = (f'<defs><radialGradient id="{gid}"><stop offset="0" stop-color="{BR}" stop-opacity=".95"/><stop offset=".45" stop-color="{BR}" stop-opacity=".4"/><stop offset="1" stop-color="{BR}" stop-opacity="0"/></radialGradient></defs>'
           f'<path pathLength="100" stroke-dasharray="100" d="M0 {y}H{total:.1f}" stroke="{BR}" stroke-width="1" {mv("draw", .4, .9)}/>')
    for i, (x, c, p) in enumerate(zip(xs, WORD, (2, 3, 5, 7, 11, 13, 17, "(0)"))):
        cx = x + ADV[c]*fs/2
        dot = (f'<circle cx="{cx:.1f}" cy="{y}" r="{r}" fill="{BR}"/>' if i < 7 else
               f'<circle cx="{cx:.1f}" cy="{y}" r="{r*4.2:.1f}" fill="url(#{gid})"/>')
        if s == 1:
            dot += f'<text x="{cx:.1f}" y="{y + 14}" text-anchor="middle" font-family="KaTeX_Main,serif" font-size="9.5" letter-spacing="0" fill="#c3a673">{p}</text>'
        out += f'<g {mv("in", .7 + .14*i + (.3 if i == 7 else 0), .5)}>{dot}</g>'
    return word(s, base, h, out)


# ── 4월 15일 오일러의 생일: O 는 상자, 꼭짓점 - 모서리 + 면 = 2 ──────────
def euler(s):
    w = 21 if s == 1 else 13.5
    c, q = 10*math.cos(math.pi/6), 5
    hexa = [(0, -10), (c, -q), (c, q), (0, 10), (-c, q), (-c, -q)]
    sw = 1.7 if s == 1 else 1.9
    g = (f'<path d="M0 -10V0M0 0L{-c:.2f} {q}M0 0L{c:.2f} {q}" stroke="{BR}" stroke-opacity=".5" stroke-width="{sw*.6:.2f}" stroke-dasharray="1.6 2"/>'
         f'<path pathLength="100" stroke-dasharray="100" d="{line(hexa)}z" stroke="{BR}" stroke-width="{sw}" stroke-linejoin="round" {mv("draw", .4, .9)}/>'
         f'<path pathLength="100" stroke-dasharray="100" d="M0 10V0M0 0L{-c:.2f} {-q}M0 0L{c:.2f} {-q}" stroke="{BR}" stroke-width="{sw}" {mv("draw", 1.2, .6)}/>')
    if s == 1:
        g += "".join(f'<circle cx="{x:.2f}" cy="{y}" r="1.7" fill="{IV}" {mv("in", 1.7 + .07*i, .2)}/>' for i, (x, y) in enumerate(hexa + [(0, 0)]))
    fs, base, low, size, h = (24, 34, 58, 17, 70) if s == 1 else (15, 25, 42, 12, 50)
    xs, total = glyph_x(fs)
    k, room = w/21, 5.6*s   # 상자가 O 보다 넓어서 X 를 그만큼 민다
    total += room
    letters = "".join(text(c, x + ADV[c]*fs/2 + (room if i == 7 else 0), base, fs) for i, (x, c) in enumerate(zip(xs, WORD)) if i != 6)
    cube = f'<g transform="translate({xs[6] + (ADV["O"]*fs + room)/2:.2f} {base - .36*fs:.2f}) scale({k:.3f})">{g}</g>'
    rule = (f'<text x="{total/2:.2f}" y="{low}" text-anchor="middle" fill="#c3a673" font-size="{size}" letter-spacing=".02em" '
            f'class="dd-mv" style="font-family:KaTeX_Main,serif;animation:dd-in .7s 2.2s both">8 − 12 + 6 = 2</text>')
    return svg(total, (0, 0, round(total, 1), h), letters + cube + rule, "display:block")


# ── 4월 25일 클라인의 생일: O 는 클라인 병 ───────────────────────────────
def klein(s):
    w = 27 if s == 1 else 18
    sw = 1.9 if s == 1 else 2.1
    # 병의 왼쪽 윤곽에서 목을 넘어 몸통 안으로 들어가는 바깥 선, 그 안쪽 선, 몸통 오른쪽, 바닥
    outer = "M14 52C2 49 0 36 7 28C13 21 12.5 17 12.5 13C12.5 4 18 1 24.5 1C33 1 38 7 36.5 15C35.5 20.5 32.5 23.5 29.5 26.5"
    inner = "M20.5 22.5C19.5 19 19.5 16 19.5 13C19.5 9.5 21.5 7.8 24.5 7.8C28.5 7.8 30.3 10.5 29.3 14C28 18.5 23.5 20 20.5 24.5"
    right = "M33 23.5C41 31 40 48 26 52"
    tube = "M29.5 26.5C25 31 24.5 40 26 52M20.5 24.5C15.5 32 15.5 42 14 52"
    g = (f'<path d="{tube}" stroke="{BR}" stroke-width="{sw*.7:.2f}" stroke-opacity=".62" stroke-dasharray="2.4 2.6" {mv("in", 1.7, .7)}/>'
         f'<ellipse cx="20" cy="52" rx="6" ry="2" stroke="{BR}" stroke-width="{sw*.8:.2f}" {mv("in", 1.4, .5)}/>'
         + "".join(f'<path pathLength="100" stroke-dasharray="100" d="{d}" stroke="{BR}" stroke-width="{sw}" stroke-linejoin="round" {mv("draw", t, .9)}/>' for d, t in ((outer, .4), (inner, .6), (right, .9))))
    return f'BLACKB{svg(w, (0, 0, 40, 55), g, f"align-self:center;margin:0 {LS*.8:.1f}px 0 {-1*s:.1f}px")}X'


# ── 4월 30일 가우스의 생일: O 는 정십칠각형 ──────────────────────────────
def gauss(s):
    w = 21.5 if s == 1 else 13.5
    pts = [(10*math.sin(2*math.pi*k/17), -10*math.cos(2*math.pi*k/17)) for k in range(17)]
    r = 1.15 if s == 1 else 1.3
    g = f'<path pathLength="100" stroke-dasharray="100" d="{line(pts)}z" stroke="{BR}" stroke-width=".8" stroke-linejoin="round" {mv("draw", 1.8, 1.1, "linear")}/>'
    # 원분다항식의 근이 도는 순서: 3 이 17 을 법으로 하는 원시근이다
    order = [0] + [pow(3, k, 17) for k in range(16)]
    g += "".join(f'<circle cx="{pts[k][0]:.2f}" cy="{pts[k][1]:.2f}" r="{r}" fill="{IV}" {mv("in", .4 + .08*i, .25)}/>' for i, k in enumerate(order))
    return f'BLACKB{svg(w, (-11.2, -11.2, 22.4, 22.4), g, f"margin:0 {LS - .6:.1f}px {-1.9*s:.1f}px 0")}X'


# ── 5월 12일 미르자하니의 생일: A 는 pair of pants, 금색은 닫힌 측지선 셋 ───
def mirzakhani(s):
    w, sw = (27, 1.6) if s == 1 else (17.5, 1.7)
    g = f'<path d="M10.5 2.8C10.5 10 1.5 14 1.5 22M19.5 2.8C19.5 10 28.5 14 28.5 22M10.5 22C10.5 15.5 19.5 15.5 19.5 22" stroke="{IV}" stroke-width="{sw}"/>'
    for i, (x, y) in enumerate(((15, 2.8), (6, 22), (24, 22))):
        g += (f'<path d="M{x - 4.5} {y}a4.5 1.8 0 0 1 9 0" stroke="{BR}" stroke-width="{sw*(1 if i == 0 else .7):.2f}"{"" if i == 0 else ' stroke-dasharray="1.5 1.8"'} {mv("in", .9 + .4*i, .3)}/>'
              f'<path pathLength="100" stroke-dasharray="100" d="M{x - 4.5} {y}a4.5 1.8 0 0 0 9 0" stroke="{BR}" stroke-width="{sw}" {mv("draw", .5 + .4*i, .5)}/>')
    return f'BL{svg(w, (0, 0, 30, 24.5), g, f"margin:0 {LS*.6:.1f}px {-1.8*s:.1f}px {-1.5*s:.1f}px")}CKBOX'


# ── 6월 19일 파스칼의 생일: A 는 파스칼의 삼각형, 홀수만 칠한다 ───────────
def pascal(s):
    rows, w = 8, (24 if s == 1 else 15.5)
    g = ""
    for n in range(rows):
        dots = "".join(f'<circle cx="{12 + (k - n/2)*2.95:.2f}" cy="{1.4 + n*2.7:.2f}" r="1.25" fill="{BR if math.comb(n, k) % 2 else "#4a4f5c"}"/>' for k in range(n + 1))
        g += f'<g {mv("in", .4 + .2*n, .3)}>{dots}</g>'
    return f'BL{svg(w, (0, 0, 24, 21.6), g, f"margin:0 {LS*.6:.1f}px {-.6*s:.1f}px {-1*s:.1f}px")}CKBOX'


# ── 7월 1일 라이프니츠의 생일: X 로 적분한다 ─────────────────────────────
def leibniz(s):
    w = 15 if s == 1 else 9.8
    g = f'<path pathLength="100" stroke-dasharray="100" d="M17.5 5.5C16 1 11.8 1.5 10.8 8L7.2 32C6.2 38.5 2 39 .8 34.5" stroke="{BR}" stroke-width="{2.3 if s == 1 else 2.5}" {mv("draw", .4, 1)}/>'
    sign = svg(w, (0, 0, 18.5, 40), g, f"align-self:center;margin-right:{4*s:.1f}px")
    d = (f'<span class="dd-mv" style="margin-left:{3*s:.1f}px;margin-right:{1.5*s:.1f}px;letter-spacing:0;font-family:KaTeX_Math,serif;font-style:italic;font-size:1.14em;line-height:1;color:{BR};animation:dd-in .5s 1.2s both">d</span>')
    return f"{sign}BLACKBO{d}X"


# ── 8월 5일 아벨의 생일: BOX + BLACK = BLACK + BOX ───────────────────────
def abel(s):
    fs = 24 if s == 1 else 15
    w1, w2 = (sum(ADV[c]*fs + LS for c in t) for t in ("BLACK", "BOX"))
    plus = 24*s
    arm = 5.5*s
    sign = svg(plus, (0, -18*s, plus, 18*s), f'<path d="M{plus/2 - LS/2 - arm:.1f} {-9*s:.1f}h{2*arm:.1f}M{plus/2 - LS/2:.1f} {-9*s - arm:.1f}v{2*arm:.1f}" stroke="{BR}" stroke-width="{1.7 if s == 1 else 1.4}"/>')

    def part(t, x, y):
        return (f'<span class="dd-mv" style="display:inline-block;--x:{x:.1f}px;--h:{x/2:.1f}px;--y:{y*s:.0f}px;animation:dd-swap 1.3s .9s ease-in-out both">{t}</span>')
    # 더하기표는 두 낱말의 길이 차이만큼 함께 움직인다
    mid = f'<span class="dd-mv" style="display:inline-block;--x:{w2 - w1:.1f}px;--h:{(w2 - w1)/2:.1f}px;--y:0px;animation:dd-swap 1.3s .9s ease-in-out both">{sign}</span>'
    return part("BLACK", w2 + plus, -15) + mid + part("BOX", -w1 - plus, 15)


# ── 8월 7일 블로그의 생일: 글자 위에 촛불이 나이만큼 ─────────────────────
def birthday(s, age=5):
    """촛불은 글자마다 하나씩 여덟 개를 그려 두고, data-age 가 나이보다 큰 것은 Doodle.js 가 감춘다."""
    fs, base, h = (24, 52, 70) if s == 1 else (15, 37.5, 50)
    xs, _ = glyph_x(fs)
    out = ""
    for i, (x, c) in enumerate(zip(xs, WORD)):
        top = base - .745*fs - 1.5*s
        # A 는 꼭대기가 뾰족하고 L 은 왼쪽 기둥 위에 선다
        cx = x + ADV[c]*fs*(.3 if c == "L" else .5)
        hide = "" if i < age else ' style="display:none"'
        out += (f'<g data-age="{i + 1}"{hide}><g transform="translate({cx:.1f} {top:.1f}) scale({s})">'
                f'<path d="M0 0V-9.5" stroke="#f3e6c4" stroke-width="3" stroke-linecap="butt"/><path d="M0 -9.5V-12" stroke="#8a6a3a" stroke-width=".9"/>'
                f'<g {mv("in", .5 + .22*i, .3)}><path class="dd-mv" d="M0 -20c2 2.9 3 4.3 3 6a3 3 0 0 1-6 0c0-1.7 1-3.1 3-6z" fill="#f2bf63" style="transform-origin:0 -11px;animation:dd-sway {3 + .23*(i % 4):.2f}s {.17*i:.2f}s ease-in-out infinite"/></g></g></g>')
    return word(s, base, h, out)


# ── 11월 17일 뫼비우스의 생일: O 는 뫼비우스 띠 ──────────────────────────
def mobius(s, n=48):
    """조각을 뒤에서부터 그린다. 상아색 테두리는 두 바퀴를 돌아 닫히는 하나의 곡선이다."""
    w, half, tilt, phase = (33 if s == 1 else 21), .43, math.radians(50), math.pi/4

    def at(t, v):
        r = 1 + v*math.cos(t/2)
        x, y, z = r*math.cos(t + phase), r*math.sin(t + phase), v*math.sin(t/2)
        return x, y*math.cos(tilt) - z*math.sin(tilt), y*math.sin(tilt) + z*math.cos(tilt)  # 오른쪽, 아래, 앞
    quads = []
    for i in range(n):
        a, b = 2*math.pi*i/n, 2*math.pi*(i + 1.15)/n
        q = [at(a, -half), at(a, half), at(b, half), at(b, -half)]
        u, v = ([q[k][j] - q[0][j] for j in range(3)] for k in (1, 3))
        nz = u[0]*v[1] - u[1]*v[0]
        lit = abs(nz)/math.sqrt((u[1]*v[2] - u[2]*v[1])**2 + (u[2]*v[0] - u[0]*v[2])**2 + nz*nz)
        col = "#" + "".join(f"{round(m + (k - m)*lit):02x}" for m, k in zip((0x4a, 0x36, 0x16), (0xdf, 0xad, 0x57)))
        quads.append((sum(p[2] for p in q), i, [(10*p[0], 10*p[1]) for p in q], col))
    out = "".join(f'<g {mv("in", .4 + .03*i, .15)}><path d="{line(q)}z" fill="{col}"/><path d="{line(q[1:3])}{line((q[0], q[3]))}" stroke="{IV}" stroke-width="{.9 if s == 1 else 1.1}"/></g>'
                  for _, i, q, col in sorted(quads))
    return f'BLACKB{svg(w, (-13.6, -10.5, 27.2, 21), out, f"margin:0 {LS*.7:.1f}px {-3.4*s:.1f}px {-.5*s:.1f}px")}X'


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
             riemann=riemann, quaternion=quaternion, hausdorff=hausdorff, lie=lie,
             hilbert=hilbert, dirichlet=dirichlet, cantor=cantor, grothendieck=grothendieck, euler=euler, klein=klein,
             gauss=gauss, mirzakhani=mirzakhani, pascal=pascal, leibniz=leibniz, abel=abel, birthday=birthday, mobius=mobius)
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
