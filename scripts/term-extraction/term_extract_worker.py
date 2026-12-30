#!/usr/bin/env python3
"""term_extract_worker.py — 찾아보기(terms.yml) 용어 추출 cron 워커 (v2).

2026-07-20 재작성 (구 extract_terms.py 는 terms.yml 개편 전 설계라 폐기,
정의 마커 파서·upsert 부품만 import 해 재사용). 설계 원칙 = 안전 우선:
terms.yml 은 오염되면 바로잡기 어려우므로 **LLM 은 terms.yml 을 절대 직접
쓰지 않는다**. LLM 은 JSON 제안만 내고, 결정론적 applier 가 전 항목을
검증(스키마·중복·url 실재·primary 실측)한 뒤 쓰기 게이트(파싱·항목수·
semantic_checks 비악화)를 통과해야만 원자적으로 쓴다. 실패는 글 단위
격리(3회 → 7일 quarantine + notify 알림).

틱마다 (cron 홀수 시각 :15) 글 하나:
  선정 (스크립트만, LLM 무관 — 매칭 없어도 로그 한 줄은 남긴다):
    0. 한 번도 안 돌린 글 (path 순)          — published:false 포함,
       gitignore 된 글은 대상에서 뺀다
    1. 같은 본문 세대의 1차 재시도 (path 순)
    2. 마지막 검사 후 그 글을 건드린 무태그 내용 커밋
       (`[lastmod-skip]`·`[dev]` 모두 없음)이 생기면 새 세대로 보고
       추출 → 1차 재시도를 다시 한다.
    3. 한 세대에서 2회를 마치면 멈춘다. 기간 기반 재실행과 자동
       terms.yml 감사는 없다 (`--audit-letter` 수동 경로만 유지).
  처리:
    - 정의 마커(*en<sub>ko</sub>* 등)는 결정론 파싱 (extract_terms 재사용).
      · 색인에 없는 마커 → 신규 항목 (defs = 이 글[#앵커])
      · 색인에 있는데 이 글이 defs 에 없는 마커 → LLM 이 동음이의/뉘앙스
        판정 → add_def 또는 skip
    - (2)로 들어온 글은 추가로 LLM 이 '주요 사용 용어'를 추출, 색인에 없는
      것만 후보 목록(그 용어가 실제 등장하는 글들)을 주고 논리적으로 가장
      앞선 글을 defs 로 고르게 한다.
    - primary 는 LLM 을 믿지 않는다: usage_dominance 실측 → 유의하면 실측,
      아니면 정의 마커의 주표기(그마저 없으면 en — 블로그 확정 정책).
    - 필수 필드: id(slugify_id 로 생성, LLM id 불신)·en·ko·primary·defs 1+.
      ko 를 모르는 후보는 추가하지 않고 리뷰 파일로.
    - sees: 제안된 관련어 중 실존 항목만 (label 은 대상 항목에서 파생).
  변경은 자기 이름으로 커밋한다 (scripts/lib/cron_commit.py — `[Cron] Terms (…)`,
  push 는 autopush 몫). 텔레그램은 문제일 때만 — 3회 연속 실패 → 격리.

사용: term_extract_worker.py [--dry-run] [--status] [--audit-letter X]
cron: 15 1-23/2 * * * cd .../scripts/term-extraction && python3 term_extract_worker.py >>term_extract_worker.log 2>&1
"""
from __future__ import annotations

import argparse
import fcntl
import json
import os
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
BLOG_ROOT = SCRIPT_DIR.parents[1]
sys.path.insert(0, str(SCRIPT_DIR))

from difflib import SequenceMatcher  # noqa: E402

from terms_common import (  # noqa: E402
    GEN_ED_CATS, TERMS_PATH, category_ko_maps, chunk_field, chunk_id,
    ko_forms, ko_primary,
    dedup_key, insert_sorted, join_file, letter_of, normalize_proper_case,
    permalink_map, semantic_checks, slugify_id, split_file, url_slug,
    yaml_quote,
)
from extract_terms import (  # noqa: E402
    classify_definitions, add_def_to_chunk, parse_frontmatter,
    strip_frontmatter,
)
from terms_lint import send_notify, _defs_block  # noqa: E402
from usage_dominance import count_term, dominance  # noqa: E402
import gloss_stage  # noqa: E402
import yaml  # noqa: E402

sys.path.insert(0, str(BLOG_ROOT / "scripts/lib"))
from blog_file_lock import try_acquire_file_locks  # noqa: E402
from cron_commit import commit_outputs, dirty_paths  # noqa: E402
import agy_headless  # noqa: E402

STATE_PATH = SCRIPT_DIR / "term_extract_worker_state.json"
LOCK_PATH = Path("/tmp/term-extract-worker.lock")
REVIEW_PATH = SCRIPT_DIR / "term_extraction_review.md"
BACKUP_PATH = SCRIPT_DIR / "terms.yml.bak-extract"
# 자기 산출물을 자기가 커밋한다 (cron_commit). 레포 상대 경로가 pathspec 이다.
REL_TERMS = str(TERMS_PATH.relative_to(BLOG_ROOT))
REL_REVIEW = str(REVIEW_PATH.relative_to(BLOG_ROOT))

# 이 워커의 LLM 호출은 Antigravity 로 간다 — 추출도, 근접중복 게이트도.
# provider 를 바꾸려면 TERM_EXTRACT_PROVIDER 와 짝이 되는 BIN·MODEL 을 함께 준다.
# Claude 롤백: TERM_EXTRACT_PROVIDER=claude TERM_EXTRACT_LLM=~/.local/bin/claude
#              TERM_EXTRACT_MODEL=haiku
LLM_PROVIDER = os.environ.get("TERM_EXTRACT_PROVIDER", "antigravity")
_DEFAULT_BIN = {"antigravity": str(Path.home() / ".gemini/bin/agy"),
                "claude": str(Path.home() / ".local/bin/claude")}
# Antigravity 는 모델 ID 없이 effort 만 넘긴다 — 모델은 agy 기본값을 따른다
# (고정한 ID 는 언젠가 낡는다. 2026-12-30 사용자 확정). 기호 추출(notation_extract_worker)도 이 값을 쓴다.
_DEFAULT_MODEL = {"antigravity": "", "claude": "haiku"}
LLM_BIN = os.environ.get("TERM_EXTRACT_LLM",
                         _DEFAULT_BIN.get(LLM_PROVIDER, _DEFAULT_BIN["claude"]))
LLM_MODEL = os.environ.get("TERM_EXTRACT_MODEL",
                           _DEFAULT_MODEL.get(LLM_PROVIDER, ""))
LLM_EFFORT = os.environ.get("TERM_EXTRACT_EFFORT") or "high"
LLM_TIMEOUT = 600
QUARANTINE_FAILS = 3
QUARANTINE_SEC = 7 * 24 * 3600
MIN_BODY_CHARS = 300
MAX_SEE_PER_AUDIT = 10
MAX_NEW_TERMS_PER_POST = 12   # 폭주 상한 — 넘으면 초과분은 리뷰로

_lock_fh = None


def log(msg: str) -> None:
    print(f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {msg}")


def acquire_lock() -> bool:
    global _lock_fh
    _lock_fh = open(LOCK_PATH, "w")
    try:
        fcntl.flock(_lock_fh, fcntl.LOCK_EX | fcntl.LOCK_NB)
        return True
    except OSError:
        return False


# ---------------------------------------------------------------------------
# state
# ---------------------------------------------------------------------------

def load_state() -> dict:
    if STATE_PATH.exists():
        try:
            return json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            pass
    return {"posts": {}, "audit": {"letter": "A"}}


def save_state(state: dict) -> None:
    tmp = STATE_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=1),
                   encoding="utf-8")
    tmp.replace(STATE_PATH)


# ---------------------------------------------------------------------------
# 글 선정 (LLM 무관)
# ---------------------------------------------------------------------------

def gitignored_posts() -> set[str] | None:
    """_posts/Math 아래 .gitignore 로 무시되는 파일 (rel). git 실패 시 None."""
    p = subprocess.run(
        ["git", "ls-files", "-z", "--others", "--ignored", "--exclude-standard",
         "--", "_posts/Math"],
        cwd=str(BLOG_ROOT), capture_output=True, text=True)
    if p.returncode != 0:
        return None
    return {rel for rel in p.stdout.split("\x00") if rel}


def all_ko_posts() -> list[str]:
    """추출 대상 KO 글. published:false 는 포함, gitignore 된 글은 뺀다.

    무시 목록을 못 얻으면 빈 목록을 돌려 틱을 쉰다 — 무시된 글이
    terms.yml 의 defs 로 새어 나가는 것보다 한 틱 쉬는 편이 낫다.
    """
    ignored = gitignored_posts()
    if ignored is None:
        log("경고: git ls-files 실패 — gitignore 판정 불가, 이번 틱 쉼")
        return []
    out = []
    for p in sorted(BLOG_ROOT.glob("_posts/Math/**/ko/*.md")):
        rel = str(p.relative_to(BLOG_ROOT))
        if rel not in ignored:
            out.append(rel)
    return out


def ko_content_commits() -> dict[str, tuple[str, float]]:
    """rel → 최신 무태그 내용 커밋의 (hash, timestamp).

    `[lastmod-skip]`는 기계적 정비, `[dev]`는 개발 변경이므로 본문 수정
    신호에서 뺀다. 전체 히스토리를 한 번에 훑어 글마다 `git log`를
    부르는 비용을 피한다.
    """
    p = subprocess.run(
        ["git", "log", "-z", "--name-only",
         "--pretty=format:%x1e%H%x1f%ct%x1f%B%x00", "--", "_posts/Math"],
        cwd=str(BLOG_ROOT), capture_output=True, text=True)
    out: dict[str, tuple[str, float]] = {}
    if p.returncode != 0:
        log("경고: git log 실패 — 본문 수정 재큐 비활성")
        return out
    for record in p.stdout.split("\x1e"):
        if not record:
            continue
        header, sep, path_blob = record.partition("\x00\n")
        if not sep:
            continue
        try:
            commit, stamp, message = header.split("\x1f", 2)
            ts = float(stamp)
        except ValueError:
            continue
        lowered = message.lower()
        if "[lastmod-skip]" in lowered or "[dev]" in lowered:
            continue
        for rel in path_blob.strip("\x00\n").split("\x00"):
            if "/ko/" in rel and rel.endswith(".md"):
                out.setdefault(rel, (commit, ts))
    return out


def select_post(
    state: dict, excluded: set[str] | None = None,
    posts: list[str] | None = None,
) -> tuple[str | None, str]:
    """(rel, kind) — kind ∈ first|modified|retry. 없으면 (None, '').

    posts 는 후보와 그 순서다. 안 주면 all_ko_posts() 의 path 순
    (notation_extract_worker 가 발행 글을 앞세운 순서를 넘긴다)."""
    now = time.time()
    posts = all_ko_posts() if posts is None else posts
    st = state["posts"]
    excluded = excluded or set()

    def ok(rel: str) -> bool:
        q = st.get(rel, {}).get("quarantined_until", 0)
        return rel not in excluded and q <= now

    never = [r for r in posts if "last_checked" not in st.get(r, {}) and ok(r)]
    if never:
        return never[0], "first"

    commits = ko_content_commits()
    modified = []
    for rel in posts:
        ps = st.get(rel, {})
        current = commits.get(rel)
        if not current or not ok(rel):
            continue
        baseline = ps.get("content_commit")
        changed = current[0] != baseline if baseline else current[1] > ps.get("last_checked", now)
        if changed:
            modified.append((current[1], rel))
    if modified:
        return sorted(modified)[0][1], "modified"

    retry = [r for r in posts if ok(r) and r in st
             and st[r].get("revision_attempts", 1) < 2]
    if retry:
        return retry[0], "retry"
    return None, ""


# ---------------------------------------------------------------------------
# LLM 호출 (JSON 제안만 — terms.yml 접근 없음)
# ---------------------------------------------------------------------------

def _call_antigravity(prompt: str) -> str:
    """agy 는 프롬프트를 인자로 받고 JSON 봉투로 답한다 (`claude -p` 와 다르다).

    봉투의 status 를 보지 않으면 실패한 호출의 빈 response 가 "모델이 아무것도
    못 찾았다" 와 구별되지 않는다.

    기본 에이전트에 이 세션만 도구를 전부 막는다(scripts/lib/agy_headless.py) —
    전역 설정이 always-proceed 라 막지 않으면 셸·파일 도구를 승인 없이 쓴다.
    """
    args = [LLM_BIN, "--print", agy_headless.cron_prompt(prompt),
            *agy_headless.no_tools_args(),
            "--output-format", "json", "--disable-slash-commands",
            "--print-timeout", "15m"]
    args += ["--model", LLM_MODEL] if LLM_MODEL else ["--effort", LLM_EFFORT]
    proc = subprocess.run(args, stdin=subprocess.DEVNULL, capture_output=True,
                          text=True, timeout=LLM_TIMEOUT, cwd="/tmp")
    if proc.returncode != 0:
        raise RuntimeError(f"agy exited {proc.returncode}: "
                           f"{proc.stderr.strip()[:300]!r}")
    envelope = json.loads(proc.stdout)
    if envelope.get("status") != "SUCCESS":
        raise RuntimeError(f"agy status {envelope.get('status')}: "
                           f"{str(envelope.get('error', ''))[:300]}")
    return str(envelope.get("response", ""))


def call_llm(prompt: str) -> str:
    if LLM_PROVIDER == "antigravity":
        return _call_antigravity(prompt)
    args = [LLM_BIN, "-p", "--output-format", "text"]
    if LLM_MODEL:
        args += ["--model", LLM_MODEL]
    # 2026-08-08: ~/.claude/settings.json 에 advisorModel(fable)이 전역 기본값으로
    # 들어갔다. advisor 부착 조건이 base_rank <= advisor_rank 라서 haiku(rank 1)로
    # 도는 이 워커도 조건을 만족해 Fable 상담이 붙는다 — 30분마다, 하루 48회.
    # 이 워커는 기계적 용어 추출이라 상위 모델 상담이 필요 없으므로 끈다.
    # 끄는 방법은 이 env 뿐이다: `--advisor <더 약한 모델>`은 base rank 에 따라
    # 켜지기도 하고, rank 1 인 haiku 는 advisor 값으로 아예 거부당한다(실측).
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    # 첫 user 메시지를 리터럴 `[cron]` 으로 시작시킨다 — 세션 트랜스크립트
    # 리퍼가 봇 턴을 식별하는 단일 규약. 프롬프트 문구가 바뀌어도 이 접두사만
    # 지키면 리퍼는 그대로다. JSON 만 출력하라는 지시와 섞이지 않도록 단독 줄로.
    proc = subprocess.run(
        args,
        input="[cron]\n\n" + prompt, capture_output=True, text=True,
        timeout=LLM_TIMEOUT, cwd="/tmp", env=env,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"LLM exited {proc.returncode}: "
                           f"{proc.stderr.strip()[:300]!r}")
    return proc.stdout


def _json_values(text: str) -> list:
    """text 에 담긴 top-level JSON 값을 앞에서부터 전부 뽑는다.

    haiku 는 N 개 항목을 한 배열로 달라는 프롬프트(NUANCE·GLOSS_GATE·PICKDEF)에
    항목마다 배열을 하나씩 내놓는 일이 잦다. `\\[.*\\]|\\{.*\\}` 를 greedy·DOTALL
    로 잡으면 첫 `[` 부터 마지막 `]` 까지 통째로 삼켜 json.loads 가 "Extra data"
    로 죽는다 — 로그의 파싱 실패 44 건 중 39 건이 `line 4 (char 32|35)`, 즉 3 줄
    짜리 첫 배열 직후 두 번째 배열이 시작하는 지점이었다. 그래서 정규식으로
    한 덩어리를 집는 대신 raw_decode 로 값을 하나씩 훑는다.
    """
    dec = json.JSONDecoder()
    vals: list = []
    i, n = 0, len(text)
    while i < n:
        if text[i] not in "[{":
            i += 1
            continue
        try:
            val, end = dec.raw_decode(text, i)
        except ValueError:
            i += 1
            continue
        vals.append(val)
        i = end
    return vals


_RETRY_NOTE = ("\n\n(직전 응답이 JSON 으로 파싱되지 않았다. 설명도 코드펜스도 없이 "
               "요청한 배열 **하나만** 출력하라.)")


def llm_json(prompt: str):
    """LLM 을 불러 JSON 을 받는다. 파싱이 깨지면 한 번만 다시 묻는다.

    재시도는 파싱 실패에만 건다 — 쿼터 게이트나 CLI 비정상 종료는 다시 물어도
    같은 결과이고, 이 워커는 주간 쿼터를 이미 자주 태운다(로그의 blocked 194 틱).
    """
    last: Exception | None = None
    for attempt in (0, 1):
        if attempt:
            # 재시도가 실제로 얼마나 구제하는지 로그에 남긴다 — 조용히 다시
            # 물으면 파싱 실패가 줄었는지 늘었는지 알 방법이 없다.
            log(f"JSON 파싱 실패 → 재질의: {last}")
        out = call_llm(prompt if attempt == 0 else prompt + _RETRY_NOTE)
        out = re.sub(r"```(?:json)?", "", out)
        vals = _json_values(out)
        if not vals:
            last = RuntimeError(f"LLM 출력에서 JSON 을 못 찾음: {out[:200]!r}")
            continue
        if len(vals) == 1:
            return vals[0]
        # 값이 여럿이면 항목당 배열 하나씩 낸 경우다 — 배열만 골라 이어붙인다.
        lists = [v for v in vals if isinstance(v, list)]
        if lists:
            merged: list = []
            for v in lists:
                merged.extend(v)
            return merged
        last = RuntimeError(f"top-level JSON 값이 {len(vals)}개인데 배열이 없다")
    raise last


# ---------------------------------------------------------------------------
# 글 처리
# ---------------------------------------------------------------------------

_HANGUL_RE = re.compile(r"[가-힣]")


def post_meta(rel: str) -> tuple[str, str, str]:
    """(title, permalink, label). label 은 '[카테고리 ko] §제목'."""
    text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
    fm = parse_frontmatter(text)
    title = fm.get("title", "").strip("'\"")
    permalink = fm.get("permalink", "").rstrip("/")
    ko_by_slug, _ = category_ko_maps()
    cat = ko_by_slug.get(url_slug(permalink) or "", "")
    if not (title and permalink and cat):
        raise RuntimeError(f"frontmatter 불완전: {rel} "
                           f"(title={title!r} permalink={permalink!r} cat={cat!r})")
    return title, permalink, f"[{cat}] §{title}"


def entry_index(groups: dict[str, list[str]]) -> dict[str, tuple[str, int]]:
    """dedup_key(en|ko) → (letter, chunk 위치)."""
    idx = {}
    for letter, chunks in groups.items():
        for i, c in enumerate(chunks):
            # ko 는 쉼표로 구분된 복수 한국어형을 담을 수 있으므로 이형마다 건다
            forms = [chunk_field(c, "en") or ""]
            forms += ko_forms(chunk_field(c, "ko"))
            for f in forms:
                k = dedup_key(f)
                if k:
                    idx.setdefault(k, (letter, i))
    return idx


def id_index(groups: dict[str, list[str]]) -> dict[str, tuple[str, int]]:
    """항목 id → (letter, chunk 위치). 절을 가로질러 건다 — 항목은 en 의 첫
    라틴 글자 절에 놓이므로 같은 id 라도 표기에 따라 다른 절에 있다."""
    idx = {}
    for letter, chunks in groups.items():
        for i, c in enumerate(chunks):
            cid = chunk_id(c)
            if cid:
                idx.setdefault(cid, (letter, i))
    return idx


def new_entry_id(en: str) -> str:
    """build_entry 가 이 en 으로 만들 항목 id."""
    return slugify_id(normalize_proper_case(en))


def find_entry(idx: dict[str, tuple[str, int]], ids: dict[str, tuple[str, int]],
               key: str, en: str) -> tuple[str, int] | None:
    """이미 색인에 있는 항목의 위치. dedup 키가 같거나, 이 en 으로 새 항목을
    만들면 생길 id 가 이미 있으면 같은 용어다. 후자는 표기만 다른 기존 항목
    (`del operator` ↔ `$\\partial$-operator`)이라 dedup 키로는 안 잡힌다."""
    if key and key in idx:
        return idx[key]
    eid = new_entry_id(en) if en else ""
    return ids.get(eid) if eid else None


def _defs_cats(chunk: str) -> set[str]:
    """entry 청크의 defs 대상 카테고리 슬러그 집합 (refs/see는 제외)."""
    blk = _defs_block(chunk)
    if not blk:
        return set()
    cats = set()
    for it in blk[2]:
        m = re.search(r"^\s*url: /ko/math/([^/#\s]+)", it, re.M)
        if m:
            cats.add(m.group(1))
    return cats


def _gen_ed_promotion(chunk: str, my_cat: str | None) -> bool:
    """교양수학 예외 (2026-07-21 룰링): 기존 defs가 전부 교양(calculus/
    linear_algebra)이고 현재 글이 전공 글이면, 이 글의 정의는 '정식 거처'로서
    뉘앙스 판정 없이 defs에 추가한다."""
    dcats = _defs_cats(chunk)
    return bool(dcats) and dcats <= GEN_ED_CATS \
        and my_cat is not None and my_cat not in GEN_ED_CATS


def decide_primary(en: str, ko: str, marker_primary: str | None) -> str:
    n_en, n_ko, verdict = dominance(en, ko)
    if verdict in ("en", "ko"):
        return verdict
    return marker_primary if marker_primary in ("en", "ko") else "en"


def build_entry(en: str, ko: str, primary: str, label: str, url: str,
                see_ids: list[tuple[str, str, str]]) -> str:
    """see_ids: (id, label, primary) — 대상 항목에서 파생."""
    en = normalize_proper_case(en)  # 인명 파생 고유명사 대문자 교정 (id 는 소문자 유지)
    lines = [f"- id: {slugify_id(en)}",
             f"  en: {yaml_quote(en)}",
             f"  ko: {yaml_quote(ko)}",
             f"  primary: {primary}",
             "  defs:",
             f"  - label: {yaml_quote(label)}",
             f"    url: {url}"]
    if see_ids:
        lines.append("  see:")
        for sid, slabel, sprim in see_ids:
            lines.append(f"  - label: {yaml_quote(slabel)}")
            if sprim == "ko":
                lines.append("    lang: ko")
            lines.append(f"    id: {sid}")
    return "\n".join(lines)


def see_tuple(chunk: str) -> tuple[str, str, str]:
    en = chunk_field(chunk, "en") or ""
    ko = chunk_field(chunk, "ko") or ""
    prim = chunk_field(chunk, "primary") or "en"
    label = ko_primary(ko) if prim == "ko" else (en[:1].upper() + en[1:])
    return chunk_id(chunk), label, prim


def add_see_to_chunk(chunk: str, target: tuple[str, str, str]) -> str | None:
    """see 에 대상 추가. 이미 있으면 None. 대상 (id, label, primary)."""
    sid, slabel, sprim = target
    if re.search(rf"^    id: {re.escape(sid)}$", chunk, re.M):
        return None
    block = [f"  - label: {yaml_quote(slabel)}"]
    if sprim == "ko":
        block.append("    lang: ko")
    block.append(f"    id: {sid}")
    lines = chunk.split("\n")
    if not any(ln.startswith("  see:") for ln in lines):
        return "\n".join(lines + ["  see:"] + block)
    return "\n".join(lines + block)  # see: 는 항목 마지막 필드


def review_note(lines: list[str]) -> None:
    if not lines:
        return
    with open(REVIEW_PATH, "a", encoding="utf-8") as f:
        f.write(f"\n## term_extract_worker {datetime.now():%Y-%m-%d %H:%M}\n\n")
        f.writelines(f"- {ln}\n" for ln in lines)


NUANCE_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

아래 각 항목은 (기존 색인 항목, 이번 글의 정의 문맥) 쌍이다. 이번 글이 같은
개념을 다시 정의/복습하는 것이면 "skip", 동음이의어이거나 뉘앙스·문맥이 달라
색인에서 두 정의처를 모두 보여줄 가치가 있으면 "add_def" 로 판정하라.

출력: [{"i": <번호>, "verdict": "add_def"|"skip"}] 만.

"""

# 근접 중복 판정에 모델을 부르는 임계. 낮추면 호출이 늘고, 높이면 표기 변형이
# 그대로 새 항목이 된다. 0.9 는 기존 색인에서 재 본 값이다.
NEAR_DUP_THRESHOLD = 0.9

MAJOR_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

아래 글에서 **주요하게 사용되는 수학 용어**를 최대 10개 추출하라. 이 글에서
정의했는지는 무관하다. 찾아보기 색인에 실릴 가치가 있는 개념어만 — 일반어·
조사·인명 단독은 제외. 각 용어의 영어형과 한국어형을 함께 적되, 한국어형을
모르면 ko 를 "" 로 두라. 인명 파생 형용사·고유명사(Hermitian, Noetherian,
Gaussian, Euler, Cauchy, Möbius 등)는 반드시 대문자로 표기하라 — 단
abelian 처럼 관용적으로 소문자인 형용사는 소문자 그대로 둔다.

출력: [{"en": "...", "ko": "..."}] 만.

--- 글 ---
"""

GLOSS_PICK_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

정의 문맥과 KMS 수학용어집의 한글 후보 목록이 주어진다. 이 문맥에 맞는 후보의
번호(0부터)를 고르라. KMS 는 전 분야 용어집이라 다른 분야의 동음이의어 번역이
섞여 있을 수 있다. 어느 후보도 이 문맥의 수학적 의미와 맞지 않으면 "NONE".
**후보에 없는 번역을 만들지 말 것** — 출력은 번호 선택 또는 "NONE" 만 유효하다.

출력: [{"pick": <번호>|"NONE"}] 만.

"""

GLOSS_GATE_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

정의 문맥, 영어 용어, KMS 수학용어집에서 exact match 로 얻은 한국어 병기 후보가
주어진다. 이 병기가 **이 문맥의 수학적 의미**와 일치하는지 판정하라. KMS 는 전
분야 용어집이라 교차 분야 동음이의어가 섞인다 — 예: reducible 의 KMS 표제
'약분가능'은 분수(fraction) 문맥의 뜻이고, 환론·표현론 문맥의 reducible 은
'가약'이다. 이런 분야 불일치가 보이면 "no", 확신이 서지 않으면 "unsure",
문맥과 일치할 때만 "yes".

출력: [{"verdict": "yes"|"no"|"unsure"}] 만.

"""

PICKDEF_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

아래 각 용어에 대해, 그 용어가 실제 등장하는 글 후보 목록이 주어진다.
색인의 defs(정의처)로 삼을, **논리적으로 가장 앞선**(그 개념이 처음 정의·
도입되는) 글의 번호를 고르라. 어떤 후보도 정의처로 적절치 않거나 색인에
실을 가치가 없으면 "skip".

출력: [{"term": "<en>", "pick": <후보 번호>|"skip"}] 만.

"""


def process_post(rel: str, kind: str, dry: bool) -> list[str]:
    """변경 요약 리스트 반환 (빈 리스트 = 변경 없음)."""
    text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
    body = strip_frontmatter(text)
    if len(body) < MIN_BODY_CHARS:
        log(f"stub 건너뜀: {rel}")
        return []
    title, permalink, label = post_meta(rel)

    terms_text = TERMS_PATH.read_text(encoding="utf-8")
    header, groups = split_file(terms_text)
    idx = entry_index(groups)
    ids = id_index(groups)

    changes: list[str] = []
    review: list[str] = []
    adds: list[tuple[str, str]] = []      # (letter, entry_chunk)
    def_adds: list[tuple[str, int, str]] = []  # (letter, pos, url)

    # --- 1. 정의 마커 (결정론) ---
    definite, _ambig = classify_definitions(body)
    new_markers, known_markers = [], []
    for d in definite:
        k = dedup_key(d["english"]) or dedup_key(d["korean"])
        at = find_entry(idx, ids, k, d["english"])
        if at:
            known_markers.append((d, at))
        else:
            new_markers.append(d)

    for d in new_markers[:MAX_NEW_TERMS_PER_POST]:
        en, ko = d["english"], d["korean"]
        if not en or not _HANGUL_RE.search(ko):
            review.append(f"{rel}: 마커 쌍 불완전 en={en!r} ko={ko!r} — 보류")
            continue
        lt = letter_of(en)
        if not lt:
            review.append(f"{rel}: 라틴 글자 없는 en={en!r} — 보류")
            continue
        url = permalink + (f"#{d['anchor']}" if d.get("anchor") else "")
        prim = decide_primary(en, ko, d.get("primary"))
        adds.append((lt, build_entry(en, ko, prim, label, url, [])))
        changes.append(f"신규 {en!r}({prim}) ← {url}")
    for d in new_markers[MAX_NEW_TERMS_PER_POST:]:
        review.append(f"{rel}: 상한 초과 신규 후보 {d['english']!r} — 보류")

    # --- 1.5 병기 상시 단계 (2026-07-21 배선; 일회성 소급은 gloss_backfill) ---
    # 정의 박스의 무병기 영어 이탤릭 중 **색인에 없는 신규 용어만** 병기한다.
    # 색인에 있는 용어의 무병기 이탤릭은 의도적 재사용(사용자 룰링 확정) —
    # 절대 건드리지 않는다. 병기는 KMS exact 후보 안에서만 (임의 번역 금지).
    if os.environ.get("GLOSS_STAGE", "1") != "0":
        _skips = gloss_stage.skip_terms()
        _pend = gloss_stage.pending()
        _my_cat = url_slug(permalink)
        # (occ, gloss, 기존 entry (lt,pos)|None) — None이면 신규 등록
        gloss_todo: list[tuple[dict, str, tuple | None]] = []
        for occ in gloss_stage.detect_unglossed(text):
            gterm = occ["term"]
            gk = dedup_key(gterm)
            if not gk or gterm.lower() in _skips or gterm.lower() in _pend:
                continue
            gat = find_entry(idx, ids, gk, gterm)
            if gat:
                # 색인 기존 용어의 무병기 이탤릭 = 의도적 재사용 → 불간섭.
                # 예외(교양 룰링): defs가 전부 교양수학이고 이 글이 전공 글이면
                # 정식 거처 — entry의 확립된 ko로 병기하고 defs에 추가한다.
                _lt, _pos = gat
                _chunk = groups[_lt][_pos]
                _eko = ko_primary(chunk_field(_chunk, "ko"))
                if _gen_ed_promotion(_chunk, _my_cat) and _eko:
                    gloss_todo.append((occ, _eko, (_lt, _pos)))
                continue
            verdict, val = gloss_stage.decide(gterm)
            if verdict == "auto":
                # KMS exact 단일 매치도 교차 분야 동음이의어일 수 있다
                # (2026-07-21 룰링: backfill 8/45 오병기, 예: 환론 문맥의
                # reducible 에 분수 뜻 '약분가능'). haiku 게이트가 yes 일
                # 때만 자동 적용, no/unsure/호출 실패는 전부 리뷰로 회부
                # (fail-to-review).
                ctx = text[occ["box_start"]:occ["box_end"]][:400]
                try:
                    g = llm_json(
                        GLOSS_GATE_PROMPT
                        + f"용어: {gterm}\n병기 후보: {val}"
                        + f"\n\n--- 정의 문맥 ---\n{ctx}")
                    gv = g[0].get("verdict") \
                        if g and isinstance(g[0], dict) else None
                except Exception as e:  # noqa: BLE001 — fail-to-review
                    gv = f"호출 실패 {str(e)[:100]}"
                if gv != "yes":
                    verdict, val = "review", \
                        f"게이트 {gv}: KMS 단일 후보 {val!r} 자동 적용 보류"
            elif verdict == "pick":
                ctx = text[occ["box_start"]:occ["box_end"]][:400]
                try:
                    picks = llm_json(
                        GLOSS_PICK_PROMPT
                        + f"용어: {gterm}\n후보: {val}\n\n--- 정의 문맥 ---\n{ctx}")
                    sel = picks[0].get("pick") \
                        if picks and isinstance(picks[0], dict) else None
                except Exception as e:  # noqa: BLE001 — fail-to-review
                    sel = f"호출 실패 {str(e)[:100]}"
                if isinstance(sel, int) and 0 <= sel < len(val):
                    verdict, val = "auto", val[sel]
                elif isinstance(sel, str) and sel.strip().upper() == "NONE":
                    verdict, val = "review", \
                        f"KMS 복수 후보 {val} — 어느 것도 문맥 불일치(NONE)"
                else:
                    verdict, val = "review", \
                        f"KMS 복수 후보 {val} — 선택 보류 ({sel!r})"
            if verdict == "auto":
                gloss_todo.append((occ, val, None))
            else:
                review.append(f"{rel}: 병기 필요 {gterm!r} — {val}")
                gloss_stage.mark_pending(gterm, str(val))
        if gloss_todo:
            cur = text
            for occ, gloss, entry_at in gloss_todo:
                # 앞선 적용으로 span이 밀리므로 용어별 재탐지 후 적용
                fresh = {o["term"].lower(): o
                         for o in gloss_stage.detect_unglossed(cur)}
                o = fresh.get(occ["term"].lower())
                nt = gloss_stage.apply_gloss(cur, o, gloss) if o else None
                if nt is None:
                    review.append(f"{rel}: 병기 적용 실패 {occ['term']!r} — 보류")
                    continue
                cur = nt
                gurl = permalink + (f"#{occ['anchor']}" if occ.get("anchor") else "")
                if entry_at is not None:
                    # 교양 예외 경로: 기존 entry에 정식 거처 def 추가
                    def_adds.append((entry_at[0], entry_at[1], gurl))
                    changes.append(
                        f"병기+defs(정식 거처) {occ['term']!r}<{gloss}> ← {gurl}")
                    continue
                glt = letter_of(occ["term"])
                if glt:
                    prim = decide_primary(occ["term"], gloss, "en")
                    adds.append((glt, build_entry(
                        occ["term"], gloss, prim, label, gurl, [])))
                changes.append(f"병기+신규 {occ['term']!r}<{gloss}> ← {gurl}")
            if cur != text and not dry:
                _p = BLOG_ROOT / rel
                _tmp = _p.with_suffix(".md.tmp")
                _tmp.write_text(cur, encoding="utf-8")
                _tmp.replace(_p)
                text, body = cur, strip_frontmatter(cur)

    # --- 2. 아는 용어의 재정의 → 뉘앙스 판정 (LLM) ---
    pend = []
    my_cat = url_slug(permalink)
    for d, (lt, pos) in known_markers:
        chunk = groups[lt][pos]
        if re.search(rf"^    url: {re.escape(permalink)}(?:#|$)", chunk, re.M):
            continue  # 이 글이 이미 defs 에 있음
        if _gen_ed_promotion(chunk, my_cat):
            url = permalink + (f"#{d['anchor']}" if d.get("anchor") else "")
            def_adds.append((lt, pos, url))
            changes.append(f"defs 추가(정식 거처) {d['english']!r} ← {url}")
            continue
        pend.append((d, lt, pos))
    if pend:
        items = []
        for i, (d, lt, pos) in enumerate(pend):
            c = groups[lt][pos]
            marker = f"*{d['english']}<sub>{d['korean']}</sub>*"
            pos_in_body = body.find(d["english"])
            ctx = body[max(0, pos_in_body - 200):pos_in_body + 200]
            items.append(f"[{i}] 기존 항목: en={chunk_field(c, 'en')} "
                         f"ko={chunk_field(c, 'ko')} "
                         f"defs={re.findall(r'- label: (.*)', c)}\n"
                         f"    이번 글({title})의 마커: {marker}\n"
                         f"    문맥: …{ctx}…")
        verdicts = llm_json(NUANCE_PROMPT + "\n\n".join(items))
        vmap = {v.get("i"): v.get("verdict") for v in verdicts
                if isinstance(v, dict)}
        for i, (d, lt, pos) in enumerate(pend):
            if vmap.get(i) == "add_def":
                url = permalink + (f"#{d['anchor']}" if d.get("anchor") else "")
                def_adds.append((lt, pos, url))
                changes.append(f"defs 추가 {d['english']!r} ← {url}")

    # --- 3. (재시도·수정 세대) 주요 사용 용어 → 색인 부재분 추가 ---
    if kind in {"retry", "modified"}:
        majors = llm_json(MAJOR_PROMPT + body[:60000])
        missing = []
        for t in majors:
            if not isinstance(t, dict):
                continue
            en, ko = (t.get("en") or "").strip(), (t.get("ko") or "").strip()
            if not en or find_entry(idx, ids, dedup_key(en), en) \
                    or (ko and dedup_key(ko) in idx):
                continue
            if count_term(en) + count_term(ko) < 2:
                continue  # 코퍼스에 사실상 없음 — 환각 가능성
            missing.append((en, ko))
        if missing:
            pmap = permalink_map()
            cand_lists = {}
            items = []
            for en, ko in missing:
                cands = []
                for p in all_ko_posts():
                    try:
                        t2 = (BLOG_ROOT / p).read_text(encoding="utf-8")
                    except OSError:
                        continue
                    if re.search(rf"(?i)(?<![A-Za-z]){re.escape(en)}(?![A-Za-z])",
                                 t2) or (ko and ko in t2):
                        fm = parse_frontmatter(t2)
                        pl = fm.get("permalink", "").rstrip("/")
                        if pl in pmap:
                            cands.append((p, fm.get("title", ""), pl,
                                          fm.get("weight", "?")))
                if cands:
                    cand_lists[en] = cands
                    lst = "\n".join(
                        f"  ({j}) {c[0].split('/')[2]}/w{c[3]} {c[1]}"
                        for j, c in enumerate(cands[:15]))
                    items.append(f"용어 {en!r} ({ko!r}):\n{lst}")
            if items:
                picks = llm_json(PICKDEF_PROMPT + "\n\n".join(items))
                pkmap = {p.get("term"): p.get("pick") for p in picks
                         if isinstance(p, dict)}
                for en, ko in missing:
                    pick = pkmap.get(en)
                    cands = cand_lists.get(en, [])
                    if pick == "skip" or not isinstance(pick, int) \
                            or not (0 <= pick < len(cands[:15])):
                        continue
                    if not _HANGUL_RE.search(ko):
                        review.append(f"{rel}: 주요 용어 {en!r} ko 미상 — 보류")
                        continue
                    lt = letter_of(en)
                    if not lt:
                        continue
                    dp, dtitle, dpl, _w = cands[pick]
                    ko_by_slug, _ = category_ko_maps()
                    dcat = ko_by_slug.get(url_slug(dpl) or "", "")
                    if not dcat:
                        continue
                    prim = decide_primary(en, ko, None)
                    adds.append((lt, build_entry(
                        en, ko, prim, f"[{dcat}] §{dtitle}", dpl, [])))
                    changes.append(f"신규(주요어) {en!r}({prim}) ← {dpl}")

    review_note(review)
    if not changes:
        return []

    # --- 4. 결정론 적용 + 쓰기 게이트 ---
    for lt, pos, url in def_adds:
        c2 = add_def_to_chunk(groups[lt][pos], label, url)
        if c2:
            groups[lt][pos] = c2
    seen_new = set()
    n_added = 0
    for lt, entry in adds:
        eid = chunk_id(entry)
        if eid in seen_new or eid in ids:
            continue
        near = near_duplicates(entry, groups, permalink)
        if near and not llm_allows_new_term(entry, near):
            review.append(f"{rel}: 근접중복 게이트에서 폐기 "
                          f"{chunk_field(entry, 'en')!r} ↔ "
                          + ", ".join(repr(chunk_field(c, "en")) for c in near[:3]))
            # 로그의 "통과한 변경" 에서도 뺀다 — 안 넣은 것이 넣은 것처럼 남으면
            # 다음 사람이 색인에 있다고 믿는다.
            gone = repr(chunk_field(entry, "en") or "")
            changes = [c for c in changes if gone not in c]
            continue
        seen_new.add(eid)
        insert_sorted(groups.setdefault(lt, []), entry)
        n_added += 1

    new_text = join_file(header, groups)
    if not write_gate(terms_text, new_text, n_added):
        raise RuntimeError("쓰기 게이트 불통과 — 변경 폐기")
    if dry:
        log("[dry-run] 통과한 변경:\n  " + "\n  ".join(changes))
        return []
    BACKUP_PATH.write_text(terms_text, encoding="utf-8")
    tmp = TERMS_PATH.with_suffix(".tmp")
    tmp.write_text(new_text, encoding="utf-8")
    tmp.replace(TERMS_PATH)
    return changes


def write_gate(old_text: str, new_text: str, expect_added: int) -> bool:
    try:
        old_d, new_d = yaml.safe_load(old_text), yaml.safe_load(new_text)
    except yaml.YAMLError as e:
        log(f"게이트: YAML 파싱 실패 {e}")
        return False
    old_n = sum(len(v or []) for v in old_d.values())
    new_n = sum(len(v or []) for v in new_d.values())
    if new_n != old_n + expect_added:
        log(f"게이트: 항목 수 {old_n}+{expect_added} != {new_n}")
        return False
    pmap = permalink_map()
    ko_by_slug, _ = category_ko_maps()
    old_errs = [i for i in semantic_checks(old_d, pmap, ko_by_slug)
                if i.level == "E"]
    new_errs = [i for i in semantic_checks(new_d, pmap, ko_by_slug)
                if i.level == "E"]
    if len(new_errs) > len(old_errs):
        # 늘어난 에러가 무엇인지 남긴다. 개수만 찍으면 어느 항목의 어떤 코드가
        # 걸렸는지 알 길이 없어 재현하려면 LLM 호출을 다시 태워야 한다 —
        # 게이트 불통과 12 건이 전부 그 상태로 묻혀 있었다.
        before = {i.key() for i in old_errs}
        added = [i for i in new_errs if i.key() not in before]
        detail = " · ".join(f"{i.code}: {i.msg}" for i in added[:5])
        log(f"게이트: 에러 증가 {len(old_errs)}→{len(new_errs)}"
            + (f" — {detail}" if detail else ""))
        return False
    return True


# ---------------------------------------------------------------------------
# terms.yml 감사 (짝수 시각, 글자 하나씩 — sees 보강)
# ---------------------------------------------------------------------------

def _near_norm(v: str) -> str:
    """유사도용 정규화. 수식 장식을 떼고 글자만 남긴다."""
    return re.sub(r"[^a-z0-9가-힣]+", "", re.sub(r"\$[^$]*\$", "", v or "").lower())


def _flow_items(value: str) -> list[str]:
    """`[a, 'b c']` 또는 블록 목록의 항목들을 성기게 뜯는다 (비교용이라 충분하다)."""
    if not value:
        return []
    v = value.strip()
    if v.startswith("["):
        v = v[1:-1] if v.endswith("]") else v[1:]
    out = []
    for piece in re.split(r",(?=(?:[^']*'[^']*')*[^']*$)", v):
        piece = piece.strip().strip("-").strip()
        if piece.startswith("'") and piece.endswith("'"):
            piece = piece[1:-1].replace("''", "'")
        if piece:
            out.append(piece)
    return out


def _entry_forms(chunk: str) -> tuple[list[str], list[str]]:
    """비교에 쓸 영어형·한국어형 전부. **alias 를 반드시 포함한다.**

    합쳐진 표제어의 옛 이름은 alias 로 내려가 있다. 거기를 안 보면 추출기가 그
    이름을 새 항목으로 다시 만들고, 방금 합친 것이 다음 틱에 되살아난다
    (실측: `coordinate representation in basis $\\mathcal{B}$`).
    """
    en = [chunk_field(chunk, "en") or ""] + _flow_items(chunk_field(chunk, "alias_en"))
    ko = ko_forms(chunk_field(chunk, "ko")) + _flow_items(chunk_field(chunk, "alias"))
    return [x for x in en if x], [x for x in ko if x]


def near_duplicates(entry: str, groups: dict, permalink: str) -> list[str]:
    """새 표제어와 헷갈릴 만한 기존 항목들.

    두 곳을 본다. **같은 글이 정의하는 항목** — 한 글에서 같은 용어를 두 표기로
    뽑는 것이 중복의 주된 경로다. 그리고 **한국어 라벨이 같은 항목** — 라벨이
    겹치면 색인에서 두 줄이 같은 이름으로 보이므로 다른 글에 있어도 봐야 한다.

    영어끼리·한국어끼리 따로 재는 것이 중요하다. `GCD` 와
    `greatest common divisor` 는 영어 유사도가 0.27 이고 한국어가 1.00 이다.
    비교 대상에는 표제어뿐 아니라 alias 도 들어간다 — 합쳐서 내려 둔 옛 이름이
    바로 추출기가 다시 집어 올 이름이다.
    """
    my_en, my_ko = _entry_forms(entry)
    hits = []
    for chunks in groups.values():
        for c in chunks:
            cen, cko = _entry_forms(c)
            same_post = permalink and permalink in c
            same_label = any(_near_norm(a) == _near_norm(b)
                             for a in my_ko for b in cko if _near_norm(a))
            if not (same_post or same_label):
                continue
            scores = [SequenceMatcher(None, _near_norm(a), _near_norm(b)).ratio()
                      for mine, theirs in ((my_en, cen), (my_ko, cko))
                      for a in mine for b in theirs
                      if _near_norm(a) and _near_norm(b)]
            if scores and max(scores) >= NEAR_DUP_THRESHOLD:
                hits.append(c)
    return hits


def llm_allows_new_term(entry: str, near: list[str]) -> bool:
    """비슷한 게 이미 있을 때 새 항목을 만들어도 되는지 모델에게 묻는다.

    판정을 못 받으면 **넣지 않는다.** 잘못 들어간 항목은 색인에 남아 나중에 사람이
    훑어 병합해야 하지만, 안 들어간 항목은 그 글이 다시 stale 로 돌아올 때 같은
    자리에서 다시 후보가 된다. 어느 쪽이든 폐기한 사실은 review 노트와 로그에
    남으므로 조용히 사라지지는 않는다.
    """
    lines = [f"  en: {chunk_field(entry, 'en')} / ko: {chunk_field(entry, 'ko')}",
             "", "이미 있는 비슷한 표제어:"]
    for c in near[:6]:
        lines.append(f"  en: {chunk_field(c, 'en')} / ko: {chunk_field(c, 'ko')}")
    try:
        out = llm_json(NEAR_DUP_PROMPT + "\n".join(lines))
    except Exception as exc:  # noqa: BLE001
        log(f"근접중복 판정 실패 — 폐기: {exc}")
        return False
    if isinstance(out, list):
        out = out[0] if out and isinstance(out[0], dict) else {}
    if not isinstance(out, dict) or "add" not in out:
        log(f"근접중복 판정 형식 불명 — 폐기: {out!r:.200}")
        return False
    allow = bool(out.get("add"))
    log(f"근접중복 판정: {chunk_field(entry, 'en')!r} → "
        + ("추가" if allow else "폐기") + f" ({out.get('why', '')})")
    return allow


NEAR_DUP_PROMPT = """수학 블로그 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

색인에 새 표제어를 넣으려는데, 이미 비슷한 표제어가 있다. 새로 넣는 것이 맞는지 판정하라.

같은 용어의 다른 표기(복수형·소유격·굴절·약어·수식 장식 유무)이면 새로 넣지 않는다.
**다른 개념이면 문자열이 아무리 비슷해도 새로 넣는다.** 실제로 갈렸던 예:

- `disjoint`(집합이 서로소)와 `relatively prime`(정수가 서로소) — 한국어 라벨이 둘 다
  '서로소'지만 다른 관계다. 둘 다 있어야 한다.
- `coequalizer`와 `cokernel` — 라벨이 겹쳐 보여도 다른 보편 대상이다.
- `Grothendieck topology`와 `Grothendieck pretopology`, `perfect field`와
  `imperfect field`, `cap product`와 `cup product` — 접두사 하나로 뜻이 갈린다.

출력: {"add": true|false, "why": "한 문장"}
add=false 는 "이미 있는 항목의 다른 표기라 새 항목이 필요 없다"는 뜻이다.

새로 넣으려는 표제어:
"""

AUDIT_PROMPT = """수학 블로그 찾아보기 색인의 sees(관련 항목) 보강 작업이다. 도구를 쓰지
말고 JSON 만 출력하라.

아래는 한 글자 그룹의 항목들과, 색인 전체의 id 목록이다. 각 항목에 대해
sees 에 추가할 가치가 있는 **밀접하게 관련된** 기존 항목이 있으면 제안하라.
이미 see 에 있는 것·자기 자신·느슨한 연관은 제외. 확신 없으면 제안하지
말 것 (빈 배열이 정상 결과다).

출력: [{"id": "<항목 id>", "add": ["<대상 id>", ...]}] 만.

"""


def audit_letter(state: dict, dry: bool) -> list[str]:
    letter = state["audit"].get("letter", "A")
    terms_text = TERMS_PATH.read_text(encoding="utf-8")
    header, groups = split_file(terms_text)
    nxt = chr(ord(letter) + 1) if letter < "Z" else "A"
    while letter not in groups:
        letter = nxt
        nxt = chr(ord(letter) + 1) if letter < "Z" else "A"
    state["audit"]["letter"] = nxt

    all_ids = {chunk_id(c): (lt, i)
               for lt, cs in groups.items() for i, c in enumerate(cs)}
    entries_txt = "\n".join(
        f"- {chunk_id(c)}: en={chunk_field(c, 'en')} ko={chunk_field(c, 'ko')} "
        f"see={re.findall(r'^    id: (.*)$', c, re.M)}"
        for c in groups[letter])
    prompt = (AUDIT_PROMPT + f"[{letter} 그룹]\n{entries_txt}\n\n"
              f"[전체 id 목록]\n{' '.join(sorted(all_ids))}")
    props = llm_json(prompt)

    changes: list[str] = []
    n_add = 0
    for p in props:
        if not isinstance(p, dict) or n_add >= MAX_SEE_PER_AUDIT:
            break
        pid = p.get("id")
        if pid not in all_ids or all_ids[pid][0] != letter:
            continue
        lt, pos = all_ids[pid]
        for tid in p.get("add", []):
            if n_add >= MAX_SEE_PER_AUDIT or tid == pid or tid not in all_ids:
                continue
            t_lt, t_pos = all_ids[tid]
            c2 = add_see_to_chunk(groups[lt][pos],
                                  see_tuple(groups[t_lt][t_pos]))
            if c2 is None:
                continue
            groups[lt][pos] = c2
            n_add += 1
            changes.append(f"see: {pid} → {tid}")

    if not changes:
        log(f"감사 {letter}: 추가 없음 (다음 {nxt})")
        return []
    new_text = join_file(header, groups)
    if not write_gate(terms_text, new_text, 0):
        raise RuntimeError("감사 쓰기 게이트 불통과")
    if dry:
        log(f"[dry-run] 감사 {letter}:\n  " + "\n  ".join(changes))
        return []
    BACKUP_PATH.write_text(terms_text, encoding="utf-8")
    tmp = TERMS_PATH.with_suffix(".tmp")
    tmp.write_text(new_text, encoding="utf-8")
    tmp.replace(TERMS_PATH)
    log(f"감사 {letter}: " + " · ".join(changes) + f" (다음 {nxt})")
    return [f"감사({letter}) " + c for c in changes]


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--audit-letter", help="감사만 즉시 실행 (테스트)")
    args = ap.parse_args()

    state = load_state()
    if args.status:
        st = state["posts"]
        n_posts = len(all_ko_posts())
        checked = sum(1 for v in st.values() if "last_checked" in v)
        print(f"ko 글 {n_posts} · 검사됨 {checked} · "
              f"quarantine {sum(1 for v in st.values() if v.get('quarantined_until', 0) > time.time())} · "
              f"다음 감사 글자 {state['audit'].get('letter')}")
        return 0

    if not acquire_lock():
        return 0  # 이전 틱이 아직 도는 중 — 조용히
    if not shutil.which(LLM_BIN) and not os.access(LLM_BIN, os.X_OK):
        log(f"LLM 바이너리 없음: {LLM_BIN}")
        return 1

    if args.audit_letter:
        letter = state["audit"]["letter"] = args.audit_letter.upper()
        ch = audit_letter(state, args.dry_run)
        if not args.dry_run:
            save_state(state)
            if ch:
                commit_outputs("Terms (audit)", [REL_TERMS],
                               f"see 링크 {len(ch)}건 (감사 {letter})", log=log)
        return 0

    excluded: set[str] = set()
    file_lease = None
    rel, kind = select_post(state, excluded)
    while rel is not None:
        file_lease = try_acquire_file_locks([BLOG_ROOT / rel])
        if file_lease is not None:
            break
        log(f"content lock 사용 중이라 건너뜀: {rel}")
        excluded.add(rel)
        rel, kind = select_post(state, excluded)
    if rel is None:
        if excluded:
            log("대기 대상이 모두 content-locked — 이번 틱 건너뜀")
            return 0
        # 할 일이 없어도 한 줄은 남긴다 — 대시보드가 이 로그의 mtime으로
        # 워커 생존을 판정한다. 자동 감사는 상한 2회 규칙에 맞춰 없앤다.
        log("대상 없음 (본문 세대별 2회 완료)")
        return 0

    try:
        log(f"선정({kind}): {rel}")
        ps = state["posts"].setdefault(rel, {})
        # 처리 전에 글이 이미 더러웠으면(사용자가 편집 중) 그 글은 cron 커밋에 넣지
        # 않는다 — 넣으면 작업 중인 원고가 [lastmod-skip] 붙은 봇 커밋에 딸려 들어간다.
        # 병기만 워킹트리에 남고, autopush 가 분류해서 가져간다.
        post_was_dirty = bool(dirty_paths([rel]))
        try:
            changes = process_post(rel, kind, args.dry_run)
        except Exception as e:
            log(f"실패: {rel}: {e}")
            ps["fails"] = ps.get("fails", 0) + 1
            if ps["fails"] >= QUARANTINE_FAILS:
                ps["quarantined_until"] = time.time() + QUARANTINE_SEC
                ps["fails"] = 0
                send_notify(f"{rel} {QUARANTINE_FAILS}회 실패 → "
                            f"7일 격리: {str(e)[:200]}",
                            subject="[용어 추출]", ttl=None)
            if not args.dry_run:
                save_state(state)
            return 1

        ps["last_checked"] = time.time()
        current_commit = ko_content_commits().get(rel)
        if current_commit:
            ps["content_commit"] = current_commit[0]
        ps["revision_attempts"] = (
            min(2, int(ps.get("revision_attempts", 1)) + 1)
            if kind == "retry" else 1
        )
        ps["fails"] = 0
        if not args.dry_run:
            save_state(state)
        if changes:
            log("변경: " + " · ".join(changes))
            # 정상 변경은 텔레그램으로 알리지 않는다 (하루 30 회씩 왔다) — 히스토리와
            # 로그에 남고 대시보드가 보여 준다. 알림은 문제일 때만: 3 회 연속 실패 →
            # 격리 (위 except 절).
            if not args.dry_run:
                # 병기는 글 본문도 고치므로 깨끗했던 글은 같은 커밋에 넣는다. 표기·병기
                # 정비라 [lastmod-skip] — 독자가 다시 읽을 것은 없다.
                paths = [REL_TERMS, REL_REVIEW] + ([] if post_was_dirty else [rel])
                if post_was_dirty:
                    log(f"편집 중인 글이라 커밋에서 제외: {rel} (autopush 가 가져간다)")
                commit_outputs("Terms (extract)", paths,
                               f"{Path(rel).stem} 병기 {len(changes)}건", log=log)
        else:
            log(f"변경 없음: {rel}")
            # 리뷰 메모만 남긴 틱도 직접 커밋한다. 워킹트리에 남기면 autopush 가
            # 7일 defer 를 건너뛰고 짝수 시마다 push·배포한다.
            if not args.dry_run:
                commit_outputs("Terms (review)", [REL_REVIEW],
                               f"{Path(rel).stem} 리뷰 메모", log=log)
        return 0
    finally:
        if file_lease is not None:
            file_lease.release()


if __name__ == "__main__":
    sys.exit(main())
