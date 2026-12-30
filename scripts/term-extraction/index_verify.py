#!/usr/bin/env python3
"""index_verify.py — 용어 색인(terms.yml)과 기호 색인(notations.yml)을 정의 원문과 대조하는 단계.

두 추출 워커는 agy 로 돌고, 여기서는 Claude Opus(effort low)가 다시 본다. 크론 줄은 따로 없다.
notation_extract_worker.py 가 틱 끝에 verify_step() 을 부른다. 그 시각이면 용어 워커도 끝나
있어 두 파일의 새 항목이 함께 걸린다.

  1. 대상: 색인의 줄과 그 줄이 가리키는 글의 쌍. 줄의 내용(이름, 뜻, 주소)의 지문이 상태 파일에
     없는 것만 본다. 새 항목과 바뀐 항목이 그렇고, 이미 본 것은 다시 부르지 않는다. 글 본문만
     바뀐 것은 대상이 아니다.
  2. 판정: 글 몇 편을 묶어 한 번 묻는다. 판정이 돌아온 줄만 지문을 적는다.
  3. 고치기: 기호의 뜻이 틀린 것(정의 글이 하나인 행만)과 앵커가 틀린 것만. 증명까지 실은 본문으로 한 번 더 물어 같은
     결론이고 값이 결정론 검사를 통과할 때만 쓴다. 용어의 이름과 역어, 행을 빼는 일은 사용자가
     정할 일이라 고치지 않는다.
  4. 나머지는 index_verify_review.md 에 적는다.

호출 실패, 한도 초과는 로그만 남기고 끝난다. 지문을 안 적었으니 다음 틱이 다시 한다. 글 하나가
FAIL_LIMIT 번 실패하면 하루 쉰다. 어떤 예외도 부르는 쪽으로 나가지 않는다.

사용: index_verify.py [--status] [--dry-run] [--url <글 주소>] [--no-commit]
  --dry-run  LLM 은 부르고 아무것도 쓰지 않는다.   --url  이 글의 줄만 본다(본 것도 다시).
  INDEX_VERIFY=0  끈다.   INDEX_VERIFY_STATE  상태 파일(시험용).
"""
from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
import re
import subprocess
import sys
import time
from dataclasses import dataclass
from pathlib import Path

import yaml

SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

import notation_extract_worker as nw  # noqa: E402
import term_extract_worker as tw  # noqa: E402
from terms_common import TERMS_PATH, permalink_map  # noqa: E402

BLOG_ROOT = tw.BLOG_ROOT
NOTATIONS_PATH = nw.NOTATIONS_PATH
STATE_PATH = Path(os.environ.get("INDEX_VERIFY_STATE")
                  or Path.home() / ".local/state/index-verify.json")
REVIEW_PATH = SCRIPT_DIR / "index_verify_review.md"
CLAUDE = Path.home() / ".local/bin/claude"
CREDIT = Path.home() / ".local/bin/claude-credit"      # 과금 경로 (크론의 Claude 호출은 모두 이 길)
GATE = Path.home() / ".local/bin/claude-quota-gate"

MODEL, EFFORT, TIMEOUT = "opus", "low", 600
MAX_CHARS, MAX_ROWS = 40000, 45     # 한 틱에 묻는 양. 글 하나가 넘으면 그 글만 보낸다
FAIL_LIMIT, REST = 3, 86400

log = tw.log

PROMPT = """한국어 수학 블로그의 용어 색인과 기호 색인을 검토한다. 색인의 각 줄이 가리키는 글의 정의와 맞는지만 본다. 글 본문에서 증명은 뺐다.
줄마다 확인할 것:
 1. wrong_def: 그 글이 이 용어(기호)를 정의하거나 도입하지 않는다. 이름을 쓰기만 하거나 아예 나오지 않는다. 증명 안에 있을 것 같으면 note 에 적는다.
 2. wrong_anchor: 위치(#...)가 적혀 있는데 정의가 그 상자에 없다.
 3. wrong_name: en 과 ko 가 서로 다른 개념이거나 글이 정의하는 대상과 다르다. 오타도 여기에 적는다.
 4. wrong_meaning: 기호의 뜻풀이가 글의 정의와 다르다 (조건이 틀림, 다른 대상, 첨자나 방향이 틀림).
 5. local_symbol: 기호가 그 글 안에서만 잠깐 쓰는 임시 기호라 색인에 어울리지 않는다.
문제가 없는 줄은 적지 않는다. 말투, 더 나은 번역, 한영 가운데 무엇이 주인지, 뜻풀이가 짧은 것은 문제가 아니다. 확실하지 않으면 sure 를 false 로 한다.
JSON 배열 하나만 출력한다. 문제가 없으면 []. 꼴: [{"id":"R12","kind":"wrong_def","sure":true,"note":"까닭과 근거가 되는 글의 문장","fix":"고칠 값(알 수 있으면)"}]
"""

CONFIRM = """수학 블로그 색인의 한 줄이 틀렸다는 지적이 있다. 글 전문(증명 포함)을 읽고 지적이 맞는지 처음부터 다시 판단하라.
지적이 분명히 맞고 고칠 값이 하나로 정해질 때만 ok 를 true 로 한다. 뜻풀이가 짧거나 덜 자세할 뿐이면 false 다.
@how@
JSON 객체 하나만 출력한다: {"ok": true, "value": "고칠 값", "why": "근거가 되는 글의 문장"}
"""
HOW = {
    "wrong_meaning": "value 는 고친 뜻풀이다. 원래 뜻풀이의 꼴을 따라 짧은 명사구로 적고, 틀린 데만 고친다. 괄호 부연과 마침표를 쓰지 않는다. 수식은 $...$ 로 적는다.",
    "wrong_anchor": "value 는 정의가 실제로 있는 상자의 앵커 이름이다 (본문의 [앵커 #...] 에 있는 것). 상자 밖에서 정의하면 빈 문자열.",
}


# ---------------------------------------------------------------------------
# 색인의 줄
# ---------------------------------------------------------------------------

@dataclass
class Row:
    file: str      # terms | notations
    key: str       # 용어 id, 또는 과목::절::기호::뜻
    url: str       # 앵커 포함
    line: str      # LLM 에 보이는 꼴

    @property
    def page(self) -> str:
        return self.url.split("#")[0].rstrip("/")

    @property
    def fp(self) -> str:
        return hashlib.sha1(f"{self.file}|{self.line}|{self.url}".encode()).hexdigest()[:16]


def index_rows(terms: dict, notations: list) -> list[Row]:
    out = []
    for es in terms.values():
        for e in es or []:
            alias = [*(e.get("alias") or []), *(e.get("alias_en") or [])]
            for d in e.get("defs") or []:
                line = f"용어 | en: {e['en']} | ko: {e['ko']}"
                line += f" | 이형: {', '.join(alias)}" if alias else ""
                line += f" | 메모: {e['note']}" if e.get("note") else ""
                out.append(Row("terms", e["id"], d["url"], line))
    for g in notations:
        for sec, name in (("conventions", "관례 문자"), ("items", "기호")):
            for r in g.get(sec) or []:
                for d in r.get("defs") or []:
                    out.append(Row("notations", "::".join((g["category"], sec, str(r["symbol"]), str(r["meaning"]))),
                                   d["url"], f"{name} | ${r['symbol']}$ | 뜻: {r['meaning']}"))
    return out


def load_rows() -> list[Row]:
    return index_rows(yaml.safe_load(TERMS_PATH.read_text(encoding="utf-8")),
                      yaml.safe_load(NOTATIONS_PATH.read_text(encoding="utf-8")))


def body(path: str, proofs: bool = False) -> str:
    text = (BLOG_ROOT / path).read_text(encoding="utf-8")
    p = nw.parse_labels(text)
    drop = set() if proofs else {i for q in p.proofs for i in range(q.line_start, q.line_end + 1)}
    mark = {b.line_start: b.anchor for b in p.boxes if b.anchor}
    skip = text.count("\n", 0, len(text) - len(tw.strip_frontmatter(text)))
    lines = ["" if i <= skip or i in drop else ln + (f"  [앵커 #{mark[i]}]" if i in mark else "")
             for i, ln in enumerate(text.split("\n"), 1)]
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"\{:[^}\n]*\}", "", "\n".join(lines))).strip()


# ---------------------------------------------------------------------------
# LLM
# ---------------------------------------------------------------------------

def quota_ok() -> bool:
    """워커의 크론 줄은 agy 쿼터만 본다. Claude 쪽은 여기서 본다."""
    if not os.access(GATE, os.X_OK):
        return True
    env = {**os.environ, "QUOTA_GATE_PROVIDER": "claude"}
    return subprocess.run([str(GATE)], env=env, stdout=subprocess.DEVNULL,
                          stderr=subprocess.DEVNULL, timeout=60).returncode == 0


def ask(prompt: str):
    """JSON 값 하나. 실패는 예외."""
    argv = [str(CLAUDE), "-p", "--model", MODEL, "--effort", EFFORT, "--tools", "",
            "--output-format", "text"]
    if os.access(CREDIT, os.X_OK):
        argv = [str(CREDIT), "run", "--by", "index-verify", "--", *argv]
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    # 첫 줄 [cron] 은 세션 리퍼가 봇 턴을 알아보는 표시다
    p = subprocess.run(argv, input="[cron]\n\n" + prompt, capture_output=True, text=True,
                       timeout=TIMEOUT, cwd="/tmp", env=env)
    if p.returncode != 0:
        raise RuntimeError(f"claude 종료 코드 {p.returncode}: {(p.stderr or p.stdout).strip()[-200:]}")
    vals = tw._json_values(re.sub(r"```(?:json)?", "", p.stdout))
    if len(vals) != 1:
        raise RuntimeError(f"JSON 값이 {len(vals)}개: {p.stdout.strip()[:200]!r}")
    return vals[0]


# ---------------------------------------------------------------------------
# 고치기
# ---------------------------------------------------------------------------

def patched(row: Row, kind: str, value: str, terms_text: str, not_text: str) -> str:
    """row.file 의 새 글. 바뀐 데가 그 칸 하나가 아니면 예외."""
    new_url = row.page + (f"#{value}" if value else "")
    if row.file == "terms":
        if kind != "wrong_anchor":
            raise RuntimeError("용어는 앵커만 고친다")
        old = terms_text
        m = re.search(rf"^- id: {re.escape(row.key)}\n(?:(?!- id: )[ \-].*\n)*", old, re.M)
        if not m or m.group(0).count(f"    url: {row.url}\n") != 1:
            raise RuntimeError("항목을 하나로 찾지 못함")
        new = old[:m.start()] + m.group(0).replace(
            f"    url: {row.url}\n", f"    url: {new_url}\n") + old[m.end():]
        want = copy.deepcopy(yaml.safe_load(old))
        hit = [d for es in want.values() for e in es or [] if e["id"] == row.key
               for d in e.get("defs") or [] if d["url"] == row.url]
    else:
        old = not_text
        cat, sec, sym, meaning = row.key.split("::", 3)
        head, groups = nw.parse_file(old)
        rs = [r for g in groups if g.category == cat for r in getattr(g, sec)
              if r.symbol == sym and r.meaning == meaning]
        if len(rs) != 1:
            raise RuntimeError("행을 하나로 찾지 못함")
        if kind == "wrong_anchor":
            a, b = f"      url: {row.url}", f"      url: {new_url}"
        else:
            a = next(ln for ln in rs[0].text.split("\n") if ln.startswith("    meaning: "))
            b = f"    meaning: {nw.scalar(value)}"
        lines = rs[0].text.split("\n")
        if lines.count(a) != 1:
            raise RuntimeError("고칠 줄을 하나로 찾지 못함")
        lines[lines.index(a)] = b
        rs[0].text = "\n".join(lines)
        new = nw.render_file(head, groups)
        want = copy.deepcopy(yaml.safe_load(old))
        rows = [r for g in want if g["category"] == cat for r in g.get(sec) or []
                if str(r["symbol"]) == sym and str(r["meaning"]) == meaning]
        hit = rows if kind == "wrong_meaning" else [d for r in rows for d in r["defs"] if d["url"] == row.url]
    if len(hit) != 1:
        raise RuntimeError("고칠 칸을 하나로 찾지 못함")
    hit[0]["url" if kind == "wrong_anchor" else "meaning"] = new_url if kind == "wrong_anchor" else value
    if yaml.safe_load(new) != want:
        raise RuntimeError("고칠 칸 밖이 바뀐다")
    return new


def write_terms(old: str, new: str) -> None:
    if TERMS_PATH.read_text(encoding="utf-8") != old:
        raise RuntimeError("쓰는 사이에 terms.yml 이 바뀌었다")
    tmp = TERMS_PATH.with_suffix(".tmp")
    tmp.write_text(new, encoding="utf-8")
    tmp.replace(TERMS_PATH)


def try_fix(row: Row, f: dict, path: str, dry: bool, shared: bool = False) -> str | None:
    """고쳤으면 요약, 아니면 None (검토 목록으로 간다)."""
    kind = f.get("kind")
    if not f.get("sure") or kind not in HOW or (row.file == "terms" and kind != "wrong_anchor"):
        return None
    if kind == "wrong_meaning" and shared:
        return None  # 다른 글도 같은 뜻풀이를 쓴다. 이 글만 보고 고치면 그쪽이 틀어진다
    v = ask(CONFIRM.replace("@how@", HOW[kind])
            + f"\n### 색인의 줄\n{row.line} | 위치: {row.url}\n### 지적\n{kind}: {f.get('note')}\n"
            + f"### 글 전문\n{body(path, proofs=True)}")
    if not isinstance(v, dict) or v.get("ok") is not True or not isinstance(v.get("value"), str):
        return None
    value = v["value"].strip()
    if kind == "wrong_anchor":
        value = value.lstrip("#")
        old = row.url.partition("#")[2]
        if value == old or (value and value not in nw.anchors_of(path)):
            return None
    elif value == row.key.split("::", 3)[3] or nw.check_meaning(value):
        return None
    tt, nt = TERMS_PATH.read_text(encoding="utf-8"), NOTATIONS_PATH.read_text(encoding="utf-8")
    try:
        new = patched(row, kind, value, tt, nt)
    except RuntimeError as e:
        log(f"대조: 고치지 않음 ({e}): {row.line}")
        return None
    if not dry:
        write_terms(tt, new) if row.file == "terms" else nw.write_file(nt, new)
    return f"{row.line} ({row.url}) → {value or '(앵커 없음)'}"


# ---------------------------------------------------------------------------
# 한 번 돌기
# ---------------------------------------------------------------------------

def load_state() -> dict:
    s = json.loads(STATE_PATH.read_text(encoding="utf-8")) if STATE_PATH.exists() else {}
    return {"done": s.get("done", {}), "fails": s.get("fails", {})}


def save_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    tmp = STATE_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False), encoding="utf-8")
    tmp.replace(STATE_PATH)


def review_note(lines: list[str]) -> None:
    old = REVIEW_PATH.read_text(encoding="utf-8") if REVIEW_PATH.exists() else \
        ("# 색인 대조 리뷰\n\nindex_verify.py 가 틀렸다고 보았지만 스스로 고치지 않은 것. "
         "고칠 것은 terms.yml 이나 notations.yml 을 손으로 고치고, 끝난 줄은 지운다.\n")
    lines = [f"- {ln}" for ln in dict.fromkeys(lines) if f"- {ln}\n" not in old]
    if lines:
        REVIEW_PATH.write_text(old + f"\n## {time.strftime('%Y-%m-%d %H:%M')}\n\n"
                               + "\n".join(lines) + "\n", encoding="utf-8")


def review_line(row: Row, f: dict) -> str:
    one = lambda s: re.sub(r"\s+", " ", str(s or "")).strip()  # noqa: E731
    fix = f" → {one(f.get('fix'))}" if f.get("fix") else ""
    return f"{f.get('kind')}{'' if f.get('sure') else '?'} | {row.url} | {row.line} | {one(f.get('note'))}{fix}"


def choose(pending: list[Row], pmap: dict, state: dict) -> tuple[list[Row], str]:
    """이번에 볼 줄과 본문. 실패한 글은 뒤로 민다."""
    pages: dict[str, list[Row]] = {}
    for r in pending:
        if r.page in pmap:
            pages.setdefault(r.page, []).append(r)
    now, fails = time.time(), state["fails"]
    order = sorted((u for u in pages if fails.get(u, {}).get("until", 0) < now),
                   key=lambda u: fails.get(u, {}).get("n", 0))
    rows, parts, size = [], [], 0
    for u in order:
        b = body(pmap[u]["path"])
        if rows and (size + len(b) > MAX_CHARS or len(rows) + len(pages[u]) > MAX_ROWS):
            break
        parts.append(f"\n\n######## 글 {u}\n### 색인의 줄\n" + "\n".join(
            f"R{len(rows) + i} {r.line}" + (f" | 위치: #{r.url.split('#')[1]}" if "#" in r.url else "")
            for i, r in enumerate(pages[u])) + f"\n### 본문\n{b}")
        rows += pages[u]
        size += len(b)
        if fails.get(u):          # 실패했던 글은 혼자 보낸다
            break
    return rows, "".join(parts)


def run(dry: bool = False, commit: bool = True, url: str | None = None) -> int:
    """고친 수. 잠금은 부르는 쪽이 쥐고 있다."""
    state, pmap = load_state(), permalink_map()
    all_rows = load_rows()
    pending = [r for r in all_rows if (r.page == url if url else r.fp not in state["done"])]
    if not pending:
        return 0
    if not quota_ok():
        log(f"대조: Claude 쿼터 여유가 없어 쉰다 (남은 줄 {len(pending)})")
        return 0
    rows, text = choose(pending, pmap, state)
    if not rows:
        return 0
    rel = [str(p.relative_to(BLOG_ROOT)) for p in (TERMS_PATH, NOTATIONS_PATH)]
    dirty = set(tw.dirty_paths(rel))
    fixed, review = [], []
    try:
        found = ask(PROMPT + text)
        if not isinstance(found, list):
            raise RuntimeError(f"배열이 아닌 답: {str(found)[:200]}")
        for f in found:
            m = re.fullmatch(r"R(\d+)", str(f.get("id"))) if isinstance(f, dict) else None
            if not m or int(m.group(1)) >= len(rows):
                continue
            row = rows[int(m.group(1))]
            done = try_fix(row, f, pmap[row.page]["path"], dry,
                           sum(r.file == row.file and r.key == row.key for r in all_rows) > 1)
            fixed.append(done) if done else review.append(review_line(row, f))
    except Exception as e:  # noqa: BLE001 — 추출과 배포를 막지 않는다. 다음 틱이 다시 한다
        log(f"대조 실패, 다음 틱에 다시: {e}")
        for u in {r.page for r in rows}:
            n = state["fails"].get(u, {}).get("n", 0) + 1
            state["fails"][u] = {"n": n, "until": time.time() + REST if n % FAIL_LIMIT == 0 else 0}
        rows = []
    for ln in fixed:
        log(f"대조: 고침 {ln}")
    for ln in review:
        log(f"대조: 검토 {ln}")
    log(f"대조: {len(rows)}줄, 고침 {len(fixed)}, 검토 {len(review)}, 남음 {len(pending) - len(rows)}"
        + (" [dry-run]" if dry else ""))
    if dry:
        return len(fixed)
    review_note(review)
    day = time.strftime("%Y-%m-%d")
    live = {r.fp for r in all_rows}
    state["done"] = {k: v for k, v in state["done"].items() if k in live} | {r.fp: day for r in rows}
    for u in {r.page for r in rows}:
        state["fails"].pop(u, None)
    save_state(state)
    if commit and (fixed or review):
        # 남의 커밋 전 수정이 있던 파일은 autopush 에 맡긴다
        paths = [p for p in rel if p not in dirty] + [str(REVIEW_PATH.relative_to(BLOG_ROOT))]
        tw.commit_outputs("Index (verify)", paths, f"고침 {len(fixed)}건, 검토 {len(review)}건", log=log)
    return len(fixed)


def verify_step() -> None:
    """추출 워커가 틱 끝에 부른다. 예외를 내보내지 않는다."""
    if os.environ.get("INDEX_VERIFY") == "0":
        return
    try:
        run()
    except Exception as e:  # noqa: BLE001
        log(f"대조 단계를 건너뜀: {e}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--no-commit", action="store_true")
    ap.add_argument("--url")
    a = ap.parse_args()
    if a.status:
        st, rows = load_state(), load_rows()
        left = [r for r in rows if r.fp not in st["done"]]
        print(f"줄 {len(rows)} · 대조함 {len(rows) - len(left)} · 남음 {len(left)} · 실패한 글 {len(st['fails'])}")
        return 0
    if not tw.acquire_lock():
        log("추출 워커가 도는 중 — 쉼")
        return 0
    run(a.dry_run, not a.no_commit, a.url)
    return 0


if __name__ == "__main__":
    sys.exit(main())
