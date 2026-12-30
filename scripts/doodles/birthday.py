#!/usr/bin/env python3
"""블로그의 생일(8월 7일) 이야기에 적을 숫자를 git 기록에서 센다.

    python3 scripts/doodles/birthday.py 2026     # 그해 8월 7일 끝의 발행 글 수와 정리 수
    python3 scripts/doodles/birthday.py          # 2022년부터 올해까지

한국어 수학 글 가운데 published: false 가 아닌 것만 센다. 정리는 라벨이 '정리' 인 상자이고
명제, 보조정리, 따름정리는 넣지 않는다. 옛 글의 <ins> 라벨도 센다.
"""
import datetime
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]


def git(*args, stdin=None):
    return subprocess.run(["git", "-C", str(ROOT), *args], input=stdin, capture_output=True, check=True).stdout


def count(year):
    commit = git("log", "--format=%H", f"--before={year}-08-08 00:00 +0900", "-1").decode().strip()
    files = [f for f in git("ls-tree", "-r", "-z", "--name-only", commit, "_posts/Math").decode().split("\0")
             if f.endswith(".md") and "/en/" not in f]
    blob = git("cat-file", "--batch", stdin="\n".join(f"{commit}:{f}" for f in files).encode())
    pos = posts = theorems = 0
    for _ in files:
        end = blob.index(b"\n", pos)
        size = int(blob[pos:end].split()[-1])
        text = blob[end + 1:end + 1 + size].decode("utf-8", "replace")
        pos = end + size + 2
        if re.search(r"^published: *false", text[:2500], re.M):
            continue
        posts += 1
        theorems += len(re.findall(r"^::: *정리\b|<ins[^>]*>\**정리\b", text, re.M))
    return commit[:9], posts, theorems


if __name__ == "__main__":
    for y in [int(a) for a in sys.argv[1:]] or range(2022, datetime.date.today().year + 1):
        print(y, "커밋 %s  글 %d편  정리 %d개" % count(y))
