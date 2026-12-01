#!/usr/bin/env python3
"""주기 점검 워커 — 하루 한 번, 모델 호출은 한 번만. 결과는 지적함(review_store)에 쌓인다.

세 가지 점검을 한 크론이 나눠 돈다 (매일 03:30, cron-gate id `blog-review`).

  retro  알림 회고      매달 1~3일 중 한 번. notify 발송 기록 30일치를 집계해 넘기고,
                        소음을 줄일 규칙 변경을 제안받는다.
  drift  문서 어긋남    일요일(밀리면 월·화)에 한 번, 지난 점검 뒤 `[dev]` 커밋이 있을 때만.
                        바뀐 코드의 diff 와 그 코드를 설명하는 문서(README·머리 주석·
                        service-map 의 해당 항목과 계약)를 넘겨, 낡은 문장과 계약에 없는
                        암묵적 결합을 찾는다.
  lint   글 사이 모순   나머지 날. 한 범주의 KO 글을 weight 순으로 이어 붙인 창 하나를 넘겨
                        서로 다른 두 글 사이의 정의·표기·주장 충돌을 찾는다. 창을 한 바퀴
                        다 돌면 글이 바뀐 창만 다시 본다 (할 창이 없으면 그날은 쉰다).

소음을 막는 장치 (2026-12-01 사용자와 정한 것 — 풀기 전에 이유를 볼 것)
  · 지적은 근거 인용을 갖춰야 하고, 인용문이 넘긴 자료에 글자 그대로 없으면 버린다.
  · 한 번에 최대 MAX_KEEP 건. 0건이면 아무것도 알리지 않는다.
  · 알림은 하루 요약에 건수 한 줄뿐이다. 내용은 대시보드 감사 페이지에서 본다.
  · 한 번 판정(수용·기각)한 지적은 지문으로 기억해 다시 올리지 않는다.
  · 구독 쿼터로만 돈다. Antigravity 쿼터가 닫히면 크론 줄의 게이트에서 쉰다 —
    Gemini API 로 넘기지 않는다 (급한 일이 아니다).

모델은 agy 기본 에이전트 + 도구 차단(scripts/lib/agy_headless.py, 계약 agy-headless-no-tools),
모델 ID 는 넘기지 않고 effort 만 준다. git 밖 글(비공개 연구 스트림)은 `git ls-tree HEAD` 로
대상을 잡으므로 애초에 들어오지 않는다.

    review_worker.py                 오늘 차례인 점검 하나
    review_worker.py --job lint      차례와 무관하게 그 점검 (retro·drift·lint)
    review_worker.py --dry-run       자료만 모아 크기를 찍는다 (모델·상태·알림 없음)
    review_worker.py --status        커서와 지적 집계
    review_worker.py --self-test     답 해석·근거 검증 점검 (모델·상태 없음)
"""
from __future__ import annotations

import argparse
import fcntl
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
from collections import Counter, defaultdict
from datetime import datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
BLOG_ROOT = HERE.parent.parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(BLOG_ROOT / "scripts/lib"))
import agy_headless          # noqa: E402
import review_store as store  # noqa: E402

AGY_BIN = os.environ.get("REVIEW_AGY_BIN", str(Path.home() / ".gemini/bin/agy"))
AGY_EFFORT = os.environ.get("REVIEW_AGY_EFFORT", "high")
AGY_TIMEOUT = int(os.environ.get("REVIEW_AGY_TIMEOUT", "1800"))
NOTIFY_BIN = os.environ.get("REVIEW_NOTIFY_BIN") or shutil.which("notify") \
    or str(Path.home() / ".local/bin/notify")
# agy 는 프롬프트를 argv 로 받는다 (16K 페이지 ×32 = 512KiB). linkdep_models 와 같은 한도.
MAX_PROMPT_BYTES = 400_000
WINDOW_BYTES = int(os.environ.get("REVIEW_WINDOW_BYTES", "300000"))
MAX_KEEP = 5
MAX_WINDOW_FAILS = 3
LOUD_AFTER_FAILS = 3                   # 이만큼 연속으로 실패해야 로그에 ERROR 를 적는다
_QUIET_RE = re.compile(r"error|exception|failed|traceback", re.I)
DRIFT_MAX_BATCHES = 3                  # 한 주치 변경이 창 하나를 넘으면 여기까지만 본다
LOCK_PATH = "/tmp/blog-review.lock"
SENT_LOG = Path.home() / ".local/state/notify/sent.log"
SERVICE_MAP = Path.home() / "Projects/infra/service-map.yml"
# service-map 에서 바깥으로 내보내지 않는 항목 — 보안 구성·접근 경로를 적은 것들.
MAP_DENY = {
    "ufw", "host-hardening", "cloudflared", "mac-askpass", "mac-pi-ssh", "github-access",
    "pi-mcp", "pi-mcp-relay", "ttyd", "dnscrypt-proxy", "infra-freeze", "infra-guard",
    "agent-hook-registry", "claude-rc", "pi-backup", "syncthing", "pi-vip", "bark-proxy",
    "bark-server", "quill-ipc-ssh-allowlist", "hud-mac-open-allowlist",
    "counsel-folder-settings", "reaper-human-only-dirs", "mac-pi-ssh-window-count",
}


def log(msg: str) -> None:
    print(f"[{datetime.now().strftime('%Y-%m-%dT%H:%M:%S')}] {msg}", flush=True)


def git(*args: str) -> str:
    r = subprocess.run(["git", *args], cwd=BLOG_ROOT, capture_output=True, text=True,
                       timeout=120)
    return r.stdout if r.returncode == 0 else ""


# ── 모델 호출과 답 해석 ──────────────────────────────────────────────────────
def call_model(prompt: str) -> str:
    size = len(prompt.encode("utf-8"))
    if size > MAX_PROMPT_BYTES:
        raise RuntimeError(f"prompt {size} bytes exceeds {MAX_PROMPT_BYTES}")
    args = [AGY_BIN, "--print", agy_headless.cron_prompt(prompt),
            *agy_headless.no_tools_args(),
            "--output-format", "json", "--disable-slash-commands",
            "--print-timeout", "25m", "--effort", AGY_EFFORT]
    proc = subprocess.run(args, stdin=subprocess.DEVNULL, capture_output=True, text=True,
                          timeout=AGY_TIMEOUT, cwd="/tmp")
    if proc.returncode != 0:
        raise RuntimeError(f"agy exited {proc.returncode}: {proc.stderr.strip()[:200]!r}")
    envelope = json.loads(proc.stdout)
    if envelope.get("status") != "SUCCESS":
        raise RuntimeError(f"agy status {envelope.get('status')}")
    return str(envelope.get("response", ""))


OUTPUT_RULES = """\
답 형식. 지적마다 아래 블록 하나를 쓴다. 블록 밖에는 아무것도 쓰지 않는다.

<<<FINDING
TITLE: 한 줄 요약
A_FILE: 첫 근거가 있는 자료의 이름 (아래 자료의 `=== FILE: … ===` 줄에 적힌 그대로)
A_QUOTE: 그 자료에서 한 줄 안의 연속된 부분을 글자 그대로 (300자 이하, 줄이거나 고쳐 쓰지 말 것)
B_FILE: 둘째 근거가 있는 자료의 이름
B_QUOTE: 둘째 근거 인용 (같은 규칙)
ISSUE: 무엇이 어긋나는지 두세 문장
FIX: 어느 쪽을 어떻게 고치면 되는지 한두 문장
>>>END

인용문은 기계가 자료에서 글자 그대로 찾는다. 못 찾으면 그 지적은 버려진다.
확신이 없는 지적은 내지 않는다. 지적은 중요한 순서로 최대 {cap}건. 하나도 없으면 NONE 한 단어만 쓴다.
"""

_BLOCK_RE = re.compile(r"<<<FINDING\s*\n(.*?)\n\s*>>>END", re.S)
_FIELD_RE = re.compile(r"^(TITLE|A_FILE|A_QUOTE|B_FILE|B_QUOTE|ISSUE|FIX):\s?(.*)$")


def parse_findings(text: str) -> list[dict]:
    out = []
    for block in _BLOCK_RE.findall(text):
        f, key = {}, None
        for line in block.splitlines():
            m = _FIELD_RE.match(line)
            if m:
                key = m.group(1)
                f[key] = m.group(2).strip()
            elif key and line.strip():
                f[key] += "\n" + line.strip()
        out.append(f)
    return out


def _resolve(label: str, sources: dict[str, str]) -> str | None:
    label = (label or "").strip().strip("`")
    if label in sources:
        return label
    hits = [k for k in sources if k.endswith(label) or label.endswith(k)]
    return hits[0] if len(hits) == 1 and label else None


def _unquote(q: str) -> str:
    q = (q or "").strip()
    for a, b in (("`", "`"), ('"', '"'), ("“", "”"), ("「", "」")):
        if len(q) > 2 and q.startswith(a) and q.endswith(b):
            q = q[1:-1].strip()
    return q


def verify(raw: list[dict], sources: dict[str, str], *, need_b: bool, distinct: bool,
           min_len: int = 12) -> tuple[list[dict], Counter]:
    """근거 인용이 넘긴 자료에 글자 그대로 있는 지적만 남긴다. 버린 이유를 센다."""
    normed = {k: store.norm(v) for k, v in sources.items()}
    kept, why = [], Counter()
    for f in raw:
        ev = []
        for side in ("A", "B"):
            label = _resolve(f.get(f"{side}_FILE", ""), sources)
            quote = _unquote(f.get(f"{side}_QUOTE", ""))
            if side == "B" and not need_b and (not label or quote in ("", "-")):
                continue
            if not label:
                why["자료 이름을 못 찾음"] += 1
                break
            if len(store.norm(quote)) < min_len:
                why["인용이 너무 짧음"] += 1
                break
            if store.norm(quote) not in normed[label]:
                why["인용이 자료에 없음"] += 1
                break
            ev.append({"file": label, "quote": quote})
        else:
            if distinct and len({e["file"] for e in ev}) < 2:
                why["두 근거가 같은 글"] += 1
                continue
            if not f.get("ISSUE"):
                why["설명 없음"] += 1
                continue
            kept.append({"title": f.get("TITLE", ""), "issue": f.get("ISSUE", ""),
                         "fix": f.get("FIX", ""), "evidence": ev})
    return kept[:MAX_KEEP], why


def material(sources: dict[str, str]) -> str:
    return "\n\n".join(f"=== FILE: {k} ===\n{v}" for k, v in sources.items())


# ── lint: 글 사이 모순 ───────────────────────────────────────────────────────
_FM_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.S)
_LID_RE = re.compile(r'\{:\s*data-lid="[^"]*"\s*\}')

LINT_PROMPT = """\
아래는 수학 블로그의 한 범주에 속한 글 여러 편이다(한국어, 수식은 LaTeX). 글들은 읽는 순서대로 놓여 있다.

**서로 다른 두 글 사이의** 수학적 충돌만 찾아라.
1. 같은 용어·기호가 두 글에서 양립할 수 없는 뜻으로 정의되거나 쓰인다 (글이 그 차이를 알리지 않은 채).
2. 한 글이 다른 글의 정의·정리를 인용하거나 다시 말하면서 가정이나 결론을 다르게 적는다.
3. 한 글의 주장이 다른 글의 주장과 모순된다.

다음은 지적하지 않는다: 한 글 안에서만 생기는 문제, 오타·문체·서술 순서, 글이 스스로 밝힌 관례 차이,
한 글이 다른 글의 특수한 경우나 일반화를 다루는 것, 표기만 다르고 뜻이 같은 것, 증명이 생략된 것.
두 인용은 반드시 서로 다른 글에서 온다.

"""


def _weight(fm: str) -> float:
    m = re.search(r"^weight:\s*([-\d.]+)", fm, re.M)
    try:
        return float(m.group(1)) if m else 1e9
    except ValueError:
        return 1e9


def lint_windows() -> list[dict]:
    """범주별 창 목록. 창 = weight 순으로 이어진 글들(WINDOW_BYTES 이하), 절반씩 겹친다.

    대상은 HEAD 가 추적하는 KO 글이다 — 워킹트리에서 고치는 중인 내용과 git 밖 글은 안 본다.
    개정 중(revising: true)인 글은 뺀다. 창 id 는 구성원 blob 해시에서 낸다: 글이 바뀌면 그
    글이 든 창의 id 가 달라져 다시 차례가 온다.
    """
    cats: dict[str, list] = defaultdict(list)
    for line in git("ls-tree", "-r", "-l", "HEAD", "--", "_posts/Math").splitlines():
        meta, _, path = line.partition("\t")
        parts = meta.split()
        if len(parts) < 4 or "/ko/" not in path or not path.endswith(".md"):
            continue
        if "Research_Note" in path:
            continue
        try:
            fm = _FM_RE.match((BLOG_ROOT / path).read_text(encoding="utf-8"))
        except OSError:
            continue
        fm_text = fm.group(1) if fm else ""
        w = _weight(fm_text)
        if re.search(r"^revising:\s*true\s*$", fm_text, re.M) or w >= 100:
            continue
        cats[path.split("/")[2]].append((w, path, parts[2], int(parts[3])))
    wins = []
    for cat in sorted(cats):
        posts = sorted(cats[cat])
        i, n, cat_wins, prev_j = 0, len(posts), [], 0
        while i < n:
            j, tot = i, 0
            while j < n and (j == i or tot + posts[j][3] <= WINDOW_BYTES):
                tot += posts[j][3]
                j += 1
            if j - i >= 2 and j > prev_j:      # 앞 창에 통째로 든 창은 새로 볼 것이 없다
                cat_wins.append(posts[i:j])
            prev_j = max(prev_j, j)
            if j >= n:
                break
            i += max(1, (j - i) // 2)
        for k, members in enumerate(cat_wins):
            wid = hashlib.sha1("\n".join(p[2] for p in members).encode()).hexdigest()[:16]
            wins.append({"id": wid, "cat": cat, "unit": f"{cat} {k + 1}/{len(cat_wins)}",
                         "members": members})
    return wins


def lint_sources(win: dict) -> dict[str, str]:
    sources = {}
    for _w, path, blob, _size in win["members"]:
        text = git("cat-file", "-p", blob)
        m = _FM_RE.match(text)
        title = re.search(r'^title:\s*"?(.*?)"?\s*$', m.group(1), re.M) if m else None
        body = _LID_RE.sub("", text[m.end():] if m else text).strip()
        sources[path] = (f"TITLE: {title.group(1)}\n\n" if title else "") + body
    return sources


def job_lint(dry: bool) -> str:
    wins = lint_windows()
    with store.Locked() as st:
        cur = st["cursor"]
        live = {w["id"] for w in wins}
        done = [x for x in cur.get("lint_done", []) if x in live]
        fails = {k: v for k, v in cur.get("lint_fails", {}).items() if k in live}
        if not dry:
            cur["lint_done"], cur["lint_fails"] = done, fails
    todo = [w for w in wins if w["id"] not in set(done)]
    if not todo:
        log(f"lint: 할 창이 없다 (창 {len(wins)}개 전부 봤다)")
        return "idle"
    win = todo[0]
    sources = lint_sources(win)
    prompt = LINT_PROMPT + OUTPUT_RULES.format(cap=MAX_KEEP) + "\n자료.\n\n" + material(sources)
    size = len(prompt.encode("utf-8"))
    log(f"lint: {win['unit']} — 글 {len(sources)}편, {size // 1000}KB (남은 창 {len(todo)}/{len(wins)})")
    if dry:
        return "dry"
    try:
        raw = parse_findings(call_model(prompt))
    except Exception as e:
        with store.Locked() as st:
            n = st["cursor"].setdefault("lint_fails", {}).get(win["id"], 0) + 1
            st["cursor"]["lint_fails"][win["id"]] = n
            if n >= MAX_WINDOW_FAILS:      # 같은 창이 계속 막히면 뒤 창이 굶는다
                st["cursor"].setdefault("lint_done", []).append(win["id"])
        raise RuntimeError(f"lint {win['unit']} ({n}/{MAX_WINDOW_FAILS}): {e}") from e
    kept, why = verify(raw, sources, need_b=True, distinct=True)
    finish("lint", win["unit"], raw, kept, why)
    with store.Locked() as st:
        st["cursor"].setdefault("lint_done", []).append(win["id"])
    return "ran"


# ── drift: 문서 어긋남 ───────────────────────────────────────────────────────
DRIFT_PROMPT = """\
아래는 한 저장소에서 최근에 바뀐 코드의 diff 와, 그 코드를 설명하는 문서들이다.
문서는 README, 파일 머리 주석, 그리고 운영 지도(service-map)의 해당 항목과 계약이다.

두 종류만 찾아라.
1. 낡은 문서 — diff 로 코드가 바뀌어서 이제 틀렸거나 빠진 문서 문장. A 는 문서의 그 문장, B 는 그것과
   어긋나는 코드(diff 의 추가된 줄 또는 현재 코드)다.
2. 적히지 않은 결합 — 한 파일이 내는 출력·로그 문구·파일 형식·필드 이름을 다른 파일이 읽고 있어서
   한쪽만 고치면 에러 없이 깨지는데, 문서 어디에도 그 결합이 적혀 있지 않은 것. A 는 내는 쪽 코드,
   B 는 읽는 쪽 코드다. 두 쪽이 모두 아래 자료에 보일 때만 낸다.

다음은 지적하지 않는다: diff 와 무관하게 원래부터 있던 문제, 문체, 주석이 덜 자세하다는 것,
코드 품질·버그 의견, 문서가 이미 올바르게 적고 있는 것.

"""
_CODE_EXT = (".py", ".sh", ".js", ".rb", ".yml", ".yaml", ".html", ".css", ".scss", ".json", ".toml")
_DIFF_CAP, _DOC_CAP, _HEAD_LINES = 16_000, 24_000, 80
# 여러 디렉토리에 같은 이름으로 있는 파일. (.sh 이름을 통째로 적지 않는 것은 infra 인벤토리의
# 스크립트 색인이 소스 속 파일명을 "부르는 곳"으로 읽어서다.)
_COMMON_NAMES = {"server.py", "app.js", "README.md", "common.py", "index.html", "main.py",
                 "config.yml"} | {n + ".sh" for n in ("lib", "build", "run", "restart", "install")}


# 이름이 이 낱말을 담은 항목도 내보내지 않는다 — 자격 증명이 어디 있고 어떻게 고르는지를 적은 것들.
_MAP_DENY_RE = re.compile(r"credit|auth|secret|token|ssh|askpass|backup")


def _map_blocks(needles: list[str]) -> dict[str, str]:
    """service-map 의 services·contracts 항목 중 needles 를 언급하는 것 (원문 그대로)."""
    try:
        lines = SERVICE_MAP.read_text(encoding="utf-8").splitlines()
    except OSError:
        return {}
    out, section, key, buf = {}, None, None, []

    def flush():
        if section in ("services", "contracts") and key and key not in MAP_DENY \
                and not _MAP_DENY_RE.search(key):
            text = "\n".join(buf)
            if any(n in text for n in needles):
                out[f"service-map {section}.{key}"] = text[:_DOC_CAP]

    for ln in lines:
        top = re.match(r"^([a-z_]+):\s*$", ln)
        ent = re.match(r"^  ([A-Za-z0-9_.@-]+):\s*$", ln)
        if top:
            flush()
            section, key, buf = top.group(1), None, []
        elif ent:
            flush()
            key, buf = ent.group(1), [ln]
        elif key:
            buf.append(ln)
    flush()
    return out


def _excerpt(text: str, needle: str) -> str:
    if len(text) <= _DOC_CAP:
        return text
    lines, keep = text.splitlines(), set()
    for i, ln in enumerate(lines):
        if needle in ln:
            keep.update(range(max(0, i - 6), min(len(lines), i + 7)))
    return "\n".join(lines[i] if i in keep else "…" for i in sorted(keep))[:_DOC_CAP]


def _is_ancestor(commit: str) -> bool:
    return subprocess.run(["git", "merge-base", "--is-ancestor", commit, "HEAD"],
                          cwd=BLOG_ROOT, capture_output=True).returncode == 0


def _needles(path: str) -> list[str]:
    """문서에서 이 파일을 가리키는 표기. 흔한 파일명은 디렉토리를 붙여야 엉뚱한 문서가 안 딸려 온다."""
    base = os.path.basename(path)
    short = f"{Path(path).parent.name}/{base}" if base in _COMMON_NAMES else base
    return [path, short]


def job_drift(dry: bool) -> str:
    head = git("rev-parse", "HEAD").strip()
    with store.Locked() as st:
        base = st["cursor"].get("drift_head")
    if not base or not _is_ancestor(base):
        base = git("rev-list", "-1", "--before=7 days ago", "HEAD").strip()
    dev = [ln.split("\t", 1) for ln in git("log", f"{base}..HEAD", "--format=%H%x09%s").splitlines()
           if "[dev]" in ln]
    changed: dict[str, str] = {}
    for h, _s in dev:
        for path in git("show", "--format=", "--name-only", h).split("\n"):
            if (path.endswith(_CODE_EXT) and not path.startswith(("_posts/", "notes/", "_data/",
                                                                  "assets/images/", "vendor/"))
                    and (BLOG_ROOT / path).is_file()):
                changed[path] = ""
    for path in changed:
        changed[path] = git("diff", f"{base}..HEAD", "--", path)[:_DIFF_CAP]
    changed = {p: d for p, d in changed.items() if d}

    def mark():
        with store.Locked() as st:
            st["cursor"]["drift_head"] = head

    if not changed:
        log(f"drift: 지난 점검 뒤 [dev] 코드 변경이 없다 ({base[:9]}..{head[:9]})")
        if not dry:
            mark()
        return "idle"
    # 파일마다 자료 묶음(diff + 그 파일을 말하는 문서)을 만들고, 창 크기에 맞춰 여러 번에 나눈다.
    blocks = []
    for path, diff in sorted(changed.items(), key=lambda kv: -len(kv[1])):
        cur_text = (BLOG_ROOT / path).read_text(encoding="utf-8", errors="replace")
        block = {f"CODE {path}": "변경(diff):\n" + diff + "\n\n현재 파일 앞부분:\n"
                 + "\n".join(cur_text.splitlines()[:_HEAD_LINES])}
        needles = _needles(path)
        docs = [str(Path(path).parent / "README.md")]
        docs += [d for d in git("grep", "-l", "-F", needles[1], "--", "*.md", ":(exclude)_posts",
                                ":(exclude)notes").splitlines() if d not in docs][:4]
        for d in docs:
            if (BLOG_ROOT / d).is_file():
                block[f"DOC {d}"] = _excerpt((BLOG_ROOT / d).read_text(
                    encoding="utf-8", errors="replace"), needles[1])
        block.update(_map_blocks(needles))
        blocks.append(block)
    batches: list[dict[str, str]] = [{}]
    for block in blocks:
        extra = sum(len(v.encode("utf-8")) for k, v in block.items() if k not in batches[-1])
        used = sum(len(v.encode("utf-8")) for v in batches[-1].values())
        if batches[-1] and used + extra > WINDOW_BYTES:
            batches.append({})
        batches[-1].update(block)
    unit = f"{base[:9]}..{head[:9]}"
    log(f"drift: {unit} — [dev] 커밋 {len(dev)}건, 코드 {len(changed)}개, "
        f"묶음 {len(batches)}개 중 {min(len(batches), DRIFT_MAX_BATCHES)}개를 본다")
    if dry:
        for i, sources in enumerate(batches):
            log(f"  묶음 {i + 1}: 자료 {len(sources)}개, "
                f"{sum(len(v.encode('utf-8')) for v in sources.values()) // 1000}KB")
        return "dry"
    raw_all, kept_all, why_all, seen_first = [], [], Counter(), set()
    for sources in batches[:DRIFT_MAX_BATCHES]:
        prompt = DRIFT_PROMPT + OUTPUT_RULES.format(cap=MAX_KEEP) + "\n자료.\n\n" + material(sources)
        raw = parse_findings(call_model(prompt))
        # diff 의 줄 머리 +/- 는 인용에 안 들어온다 — 대조용 본문에서는 뗀다.
        check = {k: (re.sub(r"(?m)^[+\- ]", "", v) + "\n" + v if k.startswith("CODE ") else v)
                 for k, v in sources.items()}
        kept, why = verify(raw, check, need_b=True, distinct=True)
        raw_all += raw
        for f in kept:                       # 묶음이 달라도 같은 문장을 두 번 지적하지 않는다
            first = (f["evidence"][0]["file"], store.norm(f["evidence"][0]["quote"]))
            if first in seen_first:
                why["같은 문장을 이미 지적"] += 1
                continue
            seen_first.add(first)
            kept_all.append(f)
        why_all += why
        if len(kept_all) >= MAX_KEEP:       # 한 주에 올리는 지적의 상한은 묶음 수와 무관하다
            break
    finish("drift", unit, raw_all, kept_all[:MAX_KEEP], why_all)
    mark()
    return "ran"


# ── retro: 알림 회고 ─────────────────────────────────────────────────────────
RETRO_PROMPT = """\
아래 표는 한 사람이 쓰는 홈서버가 지난 30일 동안 보낸 알림을 제목별로 집계한 것이다.
채널 send 는 폰으로 바로 간 알림, digest 는 아침 하루 요약에 묶인 것, hud 는 책상 화면에만 쌓인 것이다.
등급 timeSensitive 는 집중 모드를 뚫고 울리는 것, active 는 보통 알림, passive 는 소리 없이 쌓이는 것이다.

이 집의 알림 원칙: 폰으로 바로 울리는 것은 "지금 손을 써야 하는 일"뿐이다. 정상 상태·정보성 알림은
하루 요약으로 보낸다. 성공 알림은 보내지 않는다. 상태 전이는 유예(연속 확인)와 히스테리시스를 둔다.

이 원칙에 비추어 고칠 만한 것을 찾아라. 예: 매번 금방 저절로 복구되는데 폰을 울리는 알림(유예를
늘리거나 하루 요약으로 내릴 것), 같은 일을 두 제목이 겹쳐 알리는 것, 하루에 여러 번 반복되는 것,
건수가 지난달보다 크게 늘어 원인을 봐야 하는 것.

다음은 지적하지 않는다.
- 채널이 hud·digest 인 알림을 "성공 알림이다·정보성이다"라는 이유로. 그것들은 이미 폰에서 내린 것이다.
  건수가 비정상적으로 많아 원인을 볼 만할 때만 지적한다.
- '마지막 발생' 이 14일 넘게 전인 알림. 끝난 일이다.
- 하루 최대가 크다는 것만으로 "중복 억제가 없다"고 단정하는 것. 서로 다른 대상·서로 다른 쿼터 주기의
  알림이 같은 제목으로 묶여 있을 수 있다 — 그럴 수 있으면 ISSUE 에 그 가능성을 적는다.

A_FILE 은 `알림 통계`, A_QUOTE 는 표의 제목 칸을 글자 그대로 적는다. 두 제목을 함께 말하는 지적이면
B 에 둘째 제목을 적고, 아니면 B_FILE·B_QUOTE 는 `-` 로 둔다. ISSUE 에는 표의 숫자를 근거로 든다.
건수가 한두 번뿐인 알림은 지적하지 않는다.

"""


def _retro_table() -> tuple[str, int]:
    """sent.log 30일치를 제목별로 집계한 표. 칸: 시각·채널·그룹·등급·notify 종료 코드·제목.

    2026-12-01 첫 실행에서 배운 것 둘 — 둘 다 모델이 그럴듯한 틀린 지적을 내게 했다.
    · 종료 코드가 0 이 아닌 행은 **보내려다 실패한 시도**다(폰에 안 갔다). 망이 끊긴 10분 동안 감시기가
      매분 다시 시도한 50행이 "하루 최대 11회 폭주"로 읽혔다. 성공한 발송만 세고 실패는 칸을 따로 둔다.
    · 날짜가 없으면 3주 전에 끝난 하드웨어 작업 사흘치가 "지금의 플래핑"으로 읽힌다 → '마지막 발생' 칸.
    · hud·digest 로 이미 내린 알림을 "원칙 위반"으로 지적한다 → 프롬프트에서 막는다.
    · 기록이 30일 남짓뿐이면 '그 앞 30일' 은 전부 0 이라 모든 알림이 "급증"으로 읽힌다. 기록이 그 구간을
      덮지 못하면 칸을 비운다.
    그룹 이름은 중간에 바뀐 적이 있어(blog → blog/worker 등) 제목·채널·등급으로 묶고 그룹은 최근 것을 보인다.
    """
    now = datetime.now().astimezone()
    cut, prev = now - timedelta(days=30), now - timedelta(days=60)
    rows, failed, first = [], Counter(), None
    for ln in SENT_LOG.read_text(encoding="utf-8", errors="replace").splitlines():
        p = ln.split("\t")
        if len(p) < 6:
            continue
        try:
            ts = datetime.fromisoformat(p[0])
        except ValueError:
            continue
        first = first or ts
        if ts < prev or p[1] == "flush" or p[2].startswith("infra/security"):
            continue
        subj = re.sub(r"\d+(\.\d+)?", "N", p[5]).strip()[:90]
        if p[4] != "0":
            if ts >= cut:
                failed[(p[1], p[3], subj)] += 1
            continue
        rows.append((ts, p[1], p[3], subj, p[2]))
    has_prev = first is not None and first <= prev + timedelta(days=5)
    cur = [r for r in rows if r[0] >= cut]
    n30 = Counter(r[1:4] for r in cur)
    nprev = Counter(r[1:4] for r in rows if r[0] < cut)
    days, perday, group = defaultdict(set), defaultdict(Counter), {}
    for ts, ch, lvl, subj, grp in cur:
        days[(ch, lvl, subj)].add(ts.date())
        perday[(ch, lvl, subj)][ts.date()] += 1
        group[(ch, lvl, subj)] = grp
    # 복구까지 걸린 시간: "X" 뒤에 오는 "복구: X"
    rec, opened = defaultdict(list), {}
    for ts, _ch, _lvl, subj, _grp in sorted(cur):
        if subj.startswith("복구: "):
            t0 = opened.pop(subj[4:], None)
            if t0:
                rec[subj[4:]].append((ts - t0).total_seconds() / 60)
        else:
            opened.setdefault(subj, ts)
    lines = ["그룹 | 채널 | 등급 | 제목 | 30일 건수 | 그 앞 30일 | 울린 날 수 | 마지막 발생 | 하루 최대 | "
             "복구까지(분, 중앙값) | 30분 안 복구 | 발송 실패(안 셈)"]
    top = [k for k, _ in n30.most_common() if k[0] == "send"][:40] + \
          [k for k, _ in n30.most_common() if k[0] != "send"][:15]
    for k in top:
        ch, lvl, subj = k
        r = sorted(rec.get(subj, []))
        med = f"{r[len(r) // 2]:.0f}" if r else "-"
        quick = f"{sum(x <= 30 for x in r)}/{len(r)}" if r else "-"
        lines.append(f"{group[k]} | {ch} | {lvl} | {subj} | {n30[k]} | "
                     f"{nprev.get(k, 0) if has_prev else '-'} | {len(days[k])} | "
                     f"{(now.date() - max(days[k])).days}일 전 | "
                     f"{max(perday[k].values())} | {med} | {quick} | {failed.get(k, 0)}")
    notes = ["", "표 읽는 법. 건수는 실제로 발송된 것만 센다. '발송 실패' 는 망이 끊겨 못 보낸 시도라 "
             "사람에게 닿지 않았다 — 소음 근거로 쓰지 않는다."]
    if not has_prev:
        notes.append(f"발송 기록이 {first:%Y-%m-%d} 부터라 '그 앞 30일' 은 비교할 수 없다(-). "
                     "건수가 늘었다·급증했다는 판단은 하지 않는다.")
    return "\n".join(lines + notes), len(cur)


def job_retro(dry: bool) -> str:
    table, n = _retro_table()
    month = datetime.now().strftime("%Y-%m")
    sources = {"알림 통계": table}
    prompt = RETRO_PROMPT + OUTPUT_RULES.format(cap=MAX_KEEP) + "\n자료.\n\n" + material(sources)
    log(f"retro: {month} — 30일 알림 {n}건, 표 {table.count(chr(10))}행")
    if dry:
        return "dry"
    raw = parse_findings(call_model(prompt))
    # 표의 한 행에서 제목 칸만 인용하므로 짧은 제목도 받는다.
    kept, why = verify(raw, sources, need_b=False, distinct=False, min_len=4)
    finish("retro", month, raw, kept, why)
    with store.Locked() as st:
        st["cursor"]["retro_month"] = month
    return "ran"


# ── 마무리·차례 ──────────────────────────────────────────────────────────────
def finish(kind: str, unit: str, raw: list, kept: list, why: Counter) -> None:
    fresh = store.add_findings(kind, unit, kept)
    store.record_run(kind, unit, raw=len(raw), kept=len(kept), new=len(fresh),
                     dropped=dict(why))
    drop = ", ".join(f"{k} {v}" for k, v in why.items())
    log(f"{kind}: {unit} — 모델 {len(raw)}건 → 근거 확인 {len(kept)}건 → 새 지적 {len(fresh)}건"
        + (f" (버림: {drop})" if drop else ""))
    if not fresh:
        return
    body = "\n".join(f"· {f['title']}" for f in fresh) + "\n대시보드 감사 페이지에서 수용·기각한다."
    try:
        subprocess.run([NOTIFY_BIN, "-s", f"[review] {store.KINDS[kind]} 지적 {len(fresh)}건",
                        "-b", body, "-g", "blog/worker", "-l", "passive", "--digest"],
                       check=False, timeout=20, capture_output=True, text=True)
    except Exception:  # noqa: BLE001
        log("notify 를 부르지 못했다 — 지적은 대시보드에 있다")


def due() -> str:
    now = datetime.now()
    with store.Locked() as st:
        cur = dict(st["cursor"])
    if now.day <= 3 and cur.get("retro_month") != now.strftime("%Y-%m"):
        return "retro"
    if now.weekday() in (6, 0, 1) and cur.get("drift_week") != \
            (now - timedelta(days=(now.weekday() + 1) % 7)).strftime("%G-W%V"):
        return "drift"
    return "lint"


def job_drift_weekly(dry: bool) -> str:
    """drift 를 돌리고, 그 주(일요일 기준)를 마친 것으로 적는다."""
    res = job_drift(dry)
    if not dry:
        now = datetime.now()
        sunday = now - timedelta(days=(now.weekday() + 1) % 7)
        with store.Locked() as st:
            st["cursor"]["drift_week"] = sunday.strftime("%G-W%V")
    return res


def self_test() -> int:
    """답 해석과 근거 검증 — 모델·상태 파일을 건드리지 않는다."""
    src = {"a.md": "첫 줄\n$R$을 commutative ring이라   하자.\n끝", "b.md": "여기서 $R$은 ring with unity이다."}
    ans = """머리말
<<<FINDING
TITLE: 가환성 가정이 다르다
A_FILE: a.md
A_QUOTE: `$R$을 commutative ring이라 하자.`
B_FILE: b.md
B_QUOTE: $R$은 ring with unity이다.
ISSUE: 한쪽만 가환을 가정한다.
둘째 줄.
FIX: b.md 에 가정을 적는다.
>>>END
<<<FINDING
TITLE: 지어낸 인용
A_FILE: a.md
A_QUOTE: $R$을 field라 하자. 이 문장은 없다.
B_FILE: b.md
B_QUOTE: $R$은 ring with unity이다.
ISSUE: x
FIX: y
>>>END
<<<FINDING
TITLE: 같은 글 안
A_FILE: a.md
A_QUOTE: $R$을 commutative ring이라
B_FILE: a.md
B_QUOTE: commutative ring이라 하자.
ISSUE: x
FIX: y
>>>END
"""
    raw = parse_findings(ans)
    kept, why = verify(raw, src, need_b=True, distinct=True)
    assert len(raw) == 3 and len(kept) == 1, (len(raw), kept)
    assert kept[0]["issue"].endswith("둘째 줄.") and kept[0]["evidence"][0]["file"] == "a.md"
    assert why == Counter({"인용이 자료에 없음": 1, "두 근거가 같은 글": 1}), why
    assert parse_findings("NONE") == []
    one, _ = verify([{"TITLE": "t", "A_FILE": "a.md", "A_QUOTE": "첫 줄", "B_FILE": "-",
                      "B_QUOTE": "-", "ISSUE": "i"}], src, need_b=False, distinct=False, min_len=2)
    assert len(one) == 1 and len(one[0]["evidence"]) == 1
    f1 = store.fingerprint("lint", kept[0]["evidence"])
    assert f1 == store.fingerprint("lint", kept[0]["evidence"][::-1]) != store.fingerprint("drift", kept[0]["evidence"])
    assert not _QUIET_RE.search(_QUIET_RE.sub("…", "RuntimeError: agy status ERROR / Failed"))
    assert not _map_blocks(["gemini-credit"]).keys() & {"service-map contracts.gemini-credit-route"}
    print("self-test ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--self-test", action="store_true")
    ap.add_argument("--job", choices=["retro", "drift", "lint"])
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--status", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if a.status:
        with store.Locked() as st:
            cur = dict(st["cursor"])
        wins = lint_windows()
        done = set(cur.get("lint_done", []))
        print(json.dumps({
            "next": due(), "retro_month": cur.get("retro_month"),
            "drift_week": cur.get("drift_week"), "drift_head": (cur.get("drift_head") or "")[:9],
            "lint": f"{sum(w['id'] in done for w in wins)}/{len(wins)} 창",
            "counts": store.summary()["counts"]}, ensure_ascii=False, indent=1))
        return 0
    fd = os.open(LOCK_PATH, os.O_CREAT | os.O_RDWR, 0o600)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except OSError:
        log("다른 점검이 돌고 있다 — 이번 틱은 넘긴다")
        return 0
    job = a.job or due()
    try:
        {"retro": job_retro, "drift": job_drift_weekly, "lint": job_lint}[job](a.dry_run)
    except Exception as e:  # noqa: BLE001
        with store.Locked() as st:
            streak = st["cursor"].get("fail_streak", 0) + 1
            st["cursor"]["fail_streak"] = streak
        note = f"{job}: {type(e).__name__}: {str(e)[:300]}"
        if streak >= LOUD_AFTER_FAILS:
            log(f"ERROR {streak}회 연속 실패 — {note}")
        else:
            # 하루 한 번 도는 급하지 않은 일이라 한두 번 실패로 폰을 울리지 않는다. 대시보드의
            # 오류 스캔과 워커 감시는 로그의 error·exception·failed·traceback 낱말을 본다
            # (계약 blog-worker-log-timestamp) — 그 낱말을 빼고 적는다.
            log(f"이번 실행은 못 했다 ({streak}회 연속) — {_QUIET_RE.sub('…', note)}")
        return 1
    if not a.dry_run:
        with store.Locked() as st:
            st["cursor"].pop("fail_streak", None)
    return 0


if __name__ == "__main__":
    sys.exit(main())
