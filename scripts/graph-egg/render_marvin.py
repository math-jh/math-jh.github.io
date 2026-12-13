#!/usr/bin/env python3
"""의존성 그래프 이스터에그의 나가기 버튼 그림(marvin.webp)을 렌더한다.

    ~/Projects/hud-display/.venv/bin/python scripts/graph-egg/render_marvin.py

모양은 marvin.html 의 셰이더에 있다. 고개를 숙인 장면부터 든 장면까지 열 장을 네 배 크기로 렌더해
줄인 뒤 세로로 잇는다. 장면 수와 크기를 바꾸면 assets/js/custom/graph-egg/marvin.js 의 LAST 와
viewBox, _sass/graph-page.scss 의 .mv-pic 을 같이 고친다. 플래카드의 모양을 바꾸면 marvin.js 의
글자 길(#mv-line)도 다시 맞춘다.

렌더에는 Playwright 가, 합치기에는 Pillow 가 필요한데 둘이 한 파이썬에 없어서 합치기만 시스템
파이썬으로 넘긴다.
"""
import base64
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "assets/js/custom/graph-egg/marvin.webp"
SIZE = (250, 260)
SCALE = 4
VIEW = [-1.52, 1.276, -0.133, 2.775]  # 화면에 담는 범위: 왼쪽, 오른쪽, 아래, 위
LIFTS = [0, 0.03, 0.1, 0.22, 0.38, 0.56, 0.73, 0.87, 0.96, 1]  # 고개를 든 정도


def render(folder):
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/chromium",
            args=["--no-sandbox", "--disable-dev-shm-usage", "--use-angle=vulkan",
                  "--ignore-gpu-blocklist", "--enable-gpu"])
        page = browser.new_page()
        page.set_default_timeout(100_000)  # 첫 장은 셰이더 컴파일에 수십 초가 걸린다
        page.set_content((HERE / "marvin.html").read_text())
        for i, lift in enumerate(LIFTS):
            url = page.evaluate("([w, h, view, lift]) => render(w, h, view, lift)",
                                [SIZE[0] * SCALE, SIZE[1] * SCALE, VIEW, lift])
            (folder / f"{i}.png").write_bytes(base64.b64decode(url.split(",")[1]))
        browser.close()


def join(folder):
    from PIL import Image

    w, h = SIZE
    # 투명한 가장자리에 검은 테가 생기지 않도록 알파를 곱한 채로 줄인다.
    strip = Image.new("RGBa", (w, h * len(LIFTS)))
    for i in range(len(LIFTS)):
        frame = Image.open(folder / f"{i}.png").convert("RGBa").resize(SIZE, Image.BOX)
        strip.paste(frame, (0, h * i))
    strip.convert("RGBA").save(OUT, quality=86, alpha_quality=95, method=6)
    print(OUT, OUT.stat().st_size)


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "--join":
        join(Path(sys.argv[2]))
    else:
        with tempfile.TemporaryDirectory() as tmp:
            render(Path(tmp))
            subprocess.run(["/usr/bin/python3", __file__, "--join", tmp], check=True)
