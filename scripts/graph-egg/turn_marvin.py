#!/usr/bin/env python3
"""의존성 그래프 이스터에그의 나가기 버튼 그림(marvin-turn.webp)을 만든다.

    python3 scripts/graph-egg/turn_marvin.py

글쓴이 아바타 사진(assets/images/Pages/Profile/Marvin.png)을 오려 쓴다. 머리를 구로 보고 사진을 입혀
옆을 보는 원래 각도에서 정면 쪽으로 돌린 열 장을 세로로 잇는다. 몸은 사진 그대로이고, 목에 건
비상구등은 SVG 로 그려 Chromium 으로 찍는다. 끝에 전체를 좌우로 뒤집어 왼쪽을 보다가 돌아보게 한다.

빛과 무늬는 나눠서 다룬다. 빛(B)은 제자리에 두고 무늬(D: 눈, 눈꺼풀 선, 이음매)만 옮겨야 하이라이트가
머리를 따라 돌지 않는다. 오른쪽 눈은 사진에서 옆면의 검은 테두리가 넓게 보이므로, 돌아가면서
왼쪽 눈을 비춘 무늬로 바꾼다.

장면 수나 크기를 바꾸면 assets/js/custom/graph-egg/marvin.js 의 LAST 와 viewBox, _sass/graph-page.scss 의
.mv-pic 을 같이 고친다. 등의 자리를 바꾸면 marvin.js 의 글자 자리도 다시 맞춘다.
"""
import base64
import io
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PHOTO = ROOT / "assets/images/Pages/Profile/Marvin.png"
OUT = ROOT / "assets/js/custom/graph-egg/marvin-turn.webp"
SIZE = (250, 260)
TURNS = [0, .04, .13, .27, .43, .60, .76, .89, .97, 1]  # 고개를 돌린 정도
N, CX, CY, R = 742, 361.5, 263., 240.                   # 사진의 한 변, 머리의 중심과 반지름
EYES = (290, 352), (549, 378)                           # 두 눈의 가운데
YAW, ROLL = 9, -2                                       # 다 돌렸을 때의 각도
BODY = [(226, 486), (200, 481), (172, 484), (150, 510), (136, 550), (116, 640), (112, 690),
        (446, 690), (446, 640), (444, 560), (440, 528), (431, 506), (414, 497), (330, 440)]

photo = Image.open(PHOTO).convert("RGB")
A = np.asarray(photo).astype(float)
yy, xx = np.mgrid[0:N, 0:N]
nx, ny = (xx - CX) / R, -(yy - CY) / R
r2 = nx ** 2 + ny ** 2


def blur(a, s):
    return np.asarray(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(s))).astype(float)


# 눈과 검은 선을 뺀 자리만 흐려서 빛을 얻고, 사진을 빛으로 나눠 무늬를 얻는다.
dark = (A.mean(2) < 115) | (A[..., 1] - A[..., 0] > 12)
plain = (r2 < .985) & ~(blur(dark * 255., 5) > 20)
weight = blur(plain * 255., 16) / 255 + 1e-3
B = np.clip(np.stack([blur(A[..., c] * plain, 16) / weight for c in range(3)], 2), 30, 255)
D = A / B


def unit(v):
    return v / np.linalg.norm(v)


def on_ball(x, y):
    a, b = (x - CX) / R, -(y - CY) / R
    return np.array([a, b, np.sqrt(1 - a * a - b * b)])


def frame(right, front):
    front = unit(front)
    right = unit(right - np.dot(right, front) * front)
    return np.stack([right, np.cross(front, right), front], 1)


P1, P2 = (on_ball(*e) for e in EYES)
START = frame(P2 - P1, P1 + P2)                          # 사진 속 얼굴의 방향


def full_turn():
    e, a, b = np.arcsin(-START[1, 2]), np.radians(YAW), np.radians(ROLL)
    front = np.array([np.sin(a) * np.cos(e), -np.sin(e), np.cos(a) * np.cos(e)])
    return frame(np.array([np.cos(a) * np.cos(b), -np.sin(b), -np.sin(a)]), front) @ START.T


def part(m, t):                                          # 회전 m 의 t 만큼
    an = np.arccos(np.clip((np.trace(m) - 1) / 2, -1, 1))
    x = np.array([m[2, 1] - m[1, 2], m[0, 2] - m[2, 0], m[1, 0] - m[0, 1]]) / (2 * np.sin(an))
    k = np.array([[0, -x[2], x[1]], [x[2], 0, -x[0]], [-x[1], x[0], 0]])
    return np.eye(3) + np.sin(an * t) * k + (1 - np.cos(an * t)) * k @ k


def sample(q):
    x, y = np.clip(CX + q[..., 0] * R, 0, N - 2), np.clip(CY - q[..., 1] * R, 0, N - 2)
    i, j = x.astype(int), y.astype(int)
    u, v = (x - i)[..., None], (y - j)[..., None]
    return D[j, i] * (1 - u) * (1 - v) + D[j, i + 1] * u * (1 - v) + D[j + 1, i] * (1 - u) * v + D[j + 1, i + 1] * u * v


def head(t):                                             # t 0: 사진 그대로, 1: 정면 쪽
    face = np.stack([nx, ny, np.sqrt(np.clip(1 - r2, 0, 1))], -1) @ (part(full_turn(), t) @ START)
    here, other = face @ START.T, (face * [-1, 1, 1]) @ START.T
    keep = np.clip((here[..., 2] - .20 * t) / .10, 0, 1) if t > 0 else np.ones_like(nx)   # 사진에 없는 쪽은 반대편을 비춘다
    away = np.arccos(np.clip(face @ ((P1 @ START) * [-1, 1, 1]), -1, 1))
    g = min(1, t / .55)
    g = g * g * (3 - 2 * g)
    keep = (keep * (1 - g * (1 - np.clip((away - .40) / .10, 0, 1))))[..., None]
    skin = np.clip(B * (sample(here) * keep + sample(other) * (1 - keep)), 0, 255)
    return Image.fromarray(np.dstack([skin, np.clip((1 - np.sqrt(r2)) * R, 0, 1) * 255]).astype(np.uint8), "RGBA")


def under():
    """머리 밑에 깔리는 것: 몸과 목에 건 등."""
    mask = Image.new("L", (N * 2, N * 2))
    ImageDraw.Draw(mask).polygon([(a * 2, b * 2) for a, b in BODY], fill=255)
    body = photo.convert("RGBA")
    body.putalpha(mask.filter(ImageFilter.GaussianBlur(2)).resize((N, N), Image.LANCZOS))
    raw = io.BytesIO()
    body.save(raw, "PNG")
    cords = "".join(
        f'<path d="{d}" stroke="#0009" stroke-width="14" transform="translate(2 5)"/>'
        f'<path d="{d}" stroke="#2b2c31" stroke-width="9"/><path d="{d}" stroke="#6d7078" stroke-width="2.7"/>'
        for d in ("M262 440C238 490 190 540 172 612", "M405 440C424 490 466 540 482 612"))
    page = f'''<meta charset="utf-8"><body style="margin:0"><svg width="750" height="780" viewBox="-14 0 750 780" style="display:block"><defs>
<linearGradient id="lamp" x2="0" y2="1"><stop stop-color="#155c3d"/><stop offset="1" stop-color="#0a3020"/></linearGradient>
<linearGradient id="case" x2="0" y2="1"><stop stop-color="#e9e6df"/><stop offset=".5" stop-color="#a5a29c"/><stop offset="1" stop-color="#77746f"/></linearGradient>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dy="6" stdDeviation="8" flood-opacity=".6"/></filter></defs>
<image href="data:image/png;base64,{base64.b64encode(raw.getvalue()).decode()}" width="742" height="742" clip-path="inset(0 0 60px 0)"/>
<g fill="none">{cords}</g><rect x="84" y="590" width="486" height="156" rx="20" fill="url(#case)" filter="url(#sh)"/>
<rect x="98" y="604" width="458" height="128" rx="10" fill="url(#lamp)" stroke="#06170f" stroke-width="4"/></svg>'''
    with tempfile.TemporaryDirectory() as tmp:
        html, png = Path(tmp, "u.html"), Path(tmp, "u.png")
        html.write_text(page)
        subprocess.run(["chromium", "--headless", "--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage", "--hide-scrollbars",
                        "--default-background-color=00000000", "--window-size=750,780", f"--screenshot={png}", html.as_uri()],
                       check=True, capture_output=True, timeout=60)
        return Image.open(png).convert("RGBA").crop((0, 0, 750, 780))


def main():
    base, (w, h) = under(), SIZE
    # 투명한 가장자리에 검은 테가 생기지 않도록 알파를 곱한 채로 줄인다.
    strip = Image.new("RGBa", (w, h * len(TURNS)))
    for i, t in enumerate(TURNS):
        scene = base.copy()
        scene.alpha_composite(head(t), (14, 0))
        strip.paste(ImageOps.mirror(scene).convert("RGBa").resize(SIZE, Image.LANCZOS), (0, h * i))
    strip.convert("RGBA").save(OUT, quality=88, alpha_quality=95, method=6)
    print(OUT, OUT.stat().st_size)


if __name__ == "__main__":
    main()
