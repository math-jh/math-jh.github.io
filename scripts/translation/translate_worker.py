#!/usr/bin/env python3
"""
translate_worker.py — single-shot ko→en translation worker.

Designed for a four-hour cron (00:15/04:15/.../20:15). Each tick handles ONE post: a missing
translation, explicit drift, contrastive KO↔EN polish, or read-only verification.
The default backend is Antigravity with the CLI's default model at high effort. Kimi remains an
explicit translation rollback; it does not consume the Antigravity polish queue.

Usage:
    python3 translate_worker.py            # run one translation, exit
    python3 translate_worker.py --status   # print stats only, no API call
    python3 translate_worker.py --dry-run  # show what would be translated

Files:
    state:  ~/math-jh.github.io/scripts/translation/translation_state.json
    log:    redirect cron stderr (e.g. translation.log)
    locks:  /tmp/translate-worker.lock (translation state serialization) and
            /tmp/blog-file-locks/* (selected KO/EN content)

Cron suggestion:
    15 */4 * * * cd /home/junhyeok/math-jh.github.io/scripts/translation \\
                 && /usr/bin/python3 translate_worker.py >>translation.log 2>&1
"""

from __future__ import annotations

import argparse
import collections
import difflib
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

import yaml
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional, Tuple

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------

BLOG_ROOT   = Path("/home/junhyeok/math-jh.github.io")
POSTS_ROOT  = BLOG_ROOT / "_posts" / "Math"
SCRIPT_DIR  = Path(__file__).resolve().parent
STATE_PATH  = SCRIPT_DIR / "translation_state.json"
LOCK_PATH   = Path("/tmp/translate-worker.lock")
# 검증 실패 시 엔진 출력과 조립본을 떨어뜨리는 곳. 한 줄짜리 에러 메시지만으로는
# 엔진 truncation 과 "마커가 줄 시작이 아닌 위치에 놓임" 을 구별할 수 없다.
# /tmp 는 tmpfs(RAM) 이므로 ext4 인 /var/tmp 를 쓴다.
FAIL_DUMP_DIR = Path("/var/tmp/translate-fail")

# ---------------------------------------------------------------------------
# Translation backend
# ---------------------------------------------------------------------------

# 번역 엔진 백엔드: "antigravity"(기본), "kimi"(롤백), "glm"(사장된 참고 경로).
TRANSLATOR_BACKEND    = os.environ.get("TRANSLATOR_BACKEND", "antigravity")
AGY_BIN               = os.environ.get("AGY_BIN") or str(
    Path.home() / ".gemini/bin/agy")
# 모델 ID 는 넘기지 않고 effort 만 넘긴다. CLI 가 서버 기본 모델(Gemini Flash)에
# effort 를 붙여 고르므로, 버전이 박힌 ID 처럼 세대가 바뀔 때 사라지지 않는다.
# AGY_MODEL 을 주면 그 ID 로 고정한다 (Gemini 계열만 — Claude·GPT 는 다른 쿼터 버킷).
AGY_MODEL             = os.environ.get("AGY_MODEL")
AGY_EFFORT            = os.environ.get("AGY_EFFORT") or "high"
# agent 파일 이름이다. agy 에 `--agent` 로 넘기지 않는다 — custom agent 대화는 agy 1.5.17
# 부터 쿼터를 4배로 깎는다(2026-11-29, scripts/lib/agy_headless.py). 기본 에이전트에 도구
# 차단 설정을 걸고, 이 파일의 본문을 프롬프트 앞에 붙인다.
AGY_AGENT             = os.environ.get("AGY_AGENT", "blog-translator")
# Antigravity 7d 예측이 runs out 이면 call_translator 는 같은 프롬프트를 Gemini API 선불
# 크레딧(TTS 와 같은 키·잔액)으로 부른다 — 판정·호출·원장은 ~/.local/bin/gemini-credit,
# 시스템 프롬프트는 아래 agent 파일(agy 경로와 같은 본문). 거절·실패하면 agy 로 넘어간다. 과금 경로만
# 바뀌고 TRANSLATOR_BACKEND 는 antigravity 그대로라 provenance·폴리싱 태그는 그대로다.
# 그래서 번역·후속 워커는 Antigravity quota governor 의 정지 대상이 아니다.
GEMINI_CREDIT_BIN     = os.environ.get("GEMINI_CREDIT_BIN") or str(
    Path.home() / ".local/bin/gemini-credit")
GEMINI_API_MODEL      = os.environ.get("GEMINI_API_MODEL") or "gemini-4-hydrogen"
AGY_AGENT_FILE        = Path.home() / ".gemini/config/agents" / AGY_AGENT / "agent.md"
GLM_BIN               = str(Path.home() / ".local/bin/claudeglm")
# kimi-headless 어댑터를 거친다. PATH 의 `kimi` 를 집으면 안 된다 — 그건
# kimi-code 본체라 이 워커가 쓰는 구 CLI 규약(stdin 프롬프트, 장식 없는 최종
# 메시지)을 안 지킨다. 특히 --output-format text 가 본문에 `• ` 를 붙여 번역
# 결과를 에러 없이 오염시킨다.
KIMI_BIN              = os.environ.get("KIMI_BIN") or str(
    Path.home() / ".local/bin/kimi-headless")
# Kimi rollback path의 no-tools agent/MCP 설정. 현재 Claude verify에는 쓰지 않는다.
VERIFY_AGENT_FILE     = str(SCRIPT_DIR / "verify-agent.yaml")
VERIFY_MCP_FILE       = str(SCRIPT_DIR / "verify-mcp.json")
TRANSLATOR_TIMEOUT_SEC = 3600                # 60min — 70KB+ 글은 25분으로 부족하다. cron 은
                                             # 30분 주기지만 acquire_lock 이 겹침을 막으므로
                                             # 한 번의 호출이 여러 tick 을 넘겨도 안전하다.
MAX_TRANSLATE_ATTEMPTS = 3                   # re-translate on LOSSY verify verdict, up to N tries

# 큰 글은 조각내어 번역·폴리싱한다. 이유는 두 가지다. KO 본문이 길어지면 모델이
# 형식을 잃고 "KO 인용 → EN" 대역 워크시트를 뱉다가 잘리고 (2026-08-02
# Sheaf_Cohomology_of_Schemes, KO 본문 53,978c → 출력 100,470c 중간 절단),
# 그와 별개로 출력 토큰 한도 자체에 걸린다 (2026-09-06 CA/Differentials,
# KO 22,793c 를 통짜로 보내 agy 가 output token limit 으로 잘림). EN 출력은
# 폴리싱 출력은 기존 EN 길이에 가까우므로 KO 와 EN 중 긴 쪽으로 분할 여부와
# 조각 크기를 정한다. 이 값은 Kimi 롤백 경로에도 공통이다. 조각 경계는 `:::`
# 박스 경계(_split_regions)라 정리 박스를 가르지 않고, 폴리싱은 KO/EN 을 같은
# 경계로 잘라 box id 로 짝지어 보낸다.
FULL_CHUNK_THRESHOLD  = 4_000                # 이 본문 길이(자)를 넘으면 분할
MAX_CHUNK_CHARS       = 4_000                # 조각 하나의 KO/EN 본문 목표치

# Claude verify. 2026-07-20부터 `claude -p --model haiku` 직접 호출 (구독
# 과금 확인됨). 옛 tmux 상주 세션 경로(verify_session.sh, .done 폴링)는
# 과금 정책 롤백 대비로 파일과 상수를 남겨 둔다 — call_claude_verify 참고.
CLAUDE_VERIFY_SCRIPT       = str(SCRIPT_DIR / "verify_session.sh")
CLAUDE_VERIFY_DIR          = Path("/tmp/translation-verify")
CLAUDE_VERIFY_SEND_TIMEOUT = 120             # cold launch (spawn + wait_ready) headroom
CLAUDE_VERIFY_DONE_TIMEOUT = 240             # max wait for the session to write `.done`

# KO 원문 검토 후보의 2차 판정기. Antigravity가 후보만 만들고 Codex가 실제 오류인지,
# 설명 보강이 정말 필요한지와 최소 수정안을 판단한다. 별도 codex-ask 래퍼는
# redteam 정확도 로그의 producer라 쓰지 않는다.
CODEX_BIN               = os.environ.get("CODEX_BIN") or str(
    Path.home() / ".npm-global/bin/codex-multi-auth-codex")
# 모델 ID는 기본으로 넘기지 않는다. 고정한 ID는 언젠가 낡는다 (2026-10-19 gpt-5.6-sol이
# Free 계정에서 거부되고 오후 내내 "at capacity"로 막혔다). 비우면 ~/.codex/config.toml의
# 모델을 쓴다. env는 긴급 고정용이다.
CODEX_REVIEW_MODEL      = os.environ.get("CODEX_REVIEW_MODEL", "")
CODEX_REVIEW_EFFORT     = os.environ.get("CODEX_REVIEW_EFFORT", "high")
CODEX_REVIEW_TIMEOUT_SEC = 900

# 잔여 지적 수리 게이트 (opus). 결정론 게이트(section_anchor_gate)가 못 고치고
# 남긴 md_lint·앵커 지적만 넘겨 고치게 한다. 지적이 없으면 호출하지 않는다 —
# 워커가 4시간마다 도는 이상 무조건 호출은 대부분의 틱에서 헛돈이다.
FIXUP_MODEL       = "opus"
FIXUP_TIMEOUT_SEC = 600                      # 도구 사용 세션이라 verify 보다 넉넉히
FIXUP_MAX_FINDINGS = 12                      # 이보다 많으면 번역 자체가 틀어진 것 — 사람 몫

# 이 워커의 `claude -p` 세 곳(verify·fixup·KO 오타 검토)은 `claude-credit run` 을 거친다:
# route 가 credit 이면 Max 플랜 API 크레딧으로, 아니면 원래 명령 그대로 구독으로 부른다
# (규칙은 claude-credit 머리 주석, service-map claude-credit). 크레딧 쪽이 거절·실패하면
# 실행기가 같은 명령을 구독으로 한 번 더 부른다 — fixup 도 그렇게 둔다: 지적만 고치는
# 패스라 반쯤 고친 EN 위에서 다시 돌아도 남은 지적만 고치고, 끝나면 게이트가 재검사한다.
CLAUDE_CREDIT_BIN = Path.home() / ".local/bin/claude-credit"


def _claude_argv(by: str, claude_args: List[str]) -> List[str]:
    """`claude <claude_args>` 를 과금 경로 실행기에 싸서 돌려준다(실행기가 없으면 그대로)."""
    claude_bin = shutil.which("claude") or str(Path.home() / ".local/bin/claude")
    if not os.access(CLAUDE_CREDIT_BIN, os.X_OK):
        return [claude_bin, *claude_args]
    return [str(CLAUDE_CREDIT_BIN), "run", "--by", by, "--", claude_bin, *claude_args]


# Set True once a verify session is used in a run; main() tears the session down
# at the end of the run (it is reused across calls *within* a run, then killed so
# it never lingers idle between cron ticks — re-created lazily on the next verify).
_verify_session_used = False


def kill_verify_session() -> None:
    """Kill the translation-verify tmux session (no-op if absent)."""
    try:
        subprocess.run(["bash", CLAUDE_VERIFY_SCRIPT, "--kill"],
                       capture_output=True, timeout=15)
    except Exception:
        pass
MIN_KO_BODY_CHARS     = 300                  # skip stubs below this
FAIL_RETRY_AFTER_SEC  = 24 * 3600
# 실패 알림 간격. 실패한 글은 백오프를 타고 다음 글로 넘어가므로 엔진 쿼터 소진
# 같은 전면 장애에서는 틱마다 실패한다 — 그대로 알리면 하루 48 통이다. 대신
# 쿨다운을 두고 연속 실패 횟수를 실어 보낸다.
FAIL_NOTIFY_COOLDOWN_SEC = 6 * 3600
# A post is polished once per translation_polish_source_tag. Changing that tag
# deliberately queues every machine-translated EN for a new contrastive pass.
GIT_DRIFT_MARGIN_SEC  = 60                   # (unused) drift is now opt-in via `drift_needed: true`
TRUNCATION_RATIO      = 0.60                 # min output/reference body length; below → fail
# EN 본문(수식·<sub> 제외)에 허용되는 최대 한글 문자수. 정상 코퍼스 최대는 19자
# (참고문헌의 한국어 서지 — 이인석 <선형대수와 군> 등)이고, 산문 한 문단만 미번역돼도
# 100자를 훌쩍 넘는다. 2026-07-30 Divisors_and_Linear_Systems 사고(엔진이 헤딩·라벨만
# 영어화하고 산문 전체를 원문 복사 — 7052자 잔존)가 구조 게이트를 전부 통과한 뒤 신설.
HANGUL_RESIDUE_MAX    = 80

# Local helper (label fix/audit)
sys.path.insert(0, str(SCRIPT_DIR))
from label_normalize import fix_text as label_fix, audit_text as label_audit  # noqa: E402
from math_delimiters import math_profile  # noqa: E402

# 수식 스팬 정규식의 단일 출처는 .agents/hooks/md_lint.py — mech_sweep·josa_check 와
# 같은 관례로 import 한다.
sys.path.insert(0, str(BLOG_ROOT / ".agents" / "hooks"))
import md_lint as _md_lint  # noqa: E402

# 초안(published:false) 판정의 단일 출처는 terms_common.
sys.path.insert(0, str(BLOG_ROOT / "scripts" / "term-extraction"))
from terms_common import published_false_in_fm as _published_false_in_fm  # noqa: E402

sys.path.insert(0, str(BLOG_ROOT / "scripts" / "lib"))
from blog_file_lock import try_acquire_file_locks  # noqa: E402
import agy_headless  # noqa: E402


# ---------------------------------------------------------------------------
# Lock
# ---------------------------------------------------------------------------

def acquire_lock() -> bool:
    if LOCK_PATH.exists():
        try:
            pid = int(LOCK_PATH.read_text().strip())
            os.kill(pid, 0)                   # check if alive
            return False                       # another instance is running
        except (ValueError, ProcessLookupError, PermissionError):
            pass                               # stale lock — overwrite
    LOCK_PATH.write_text(str(os.getpid()))
    return True


def release_lock() -> None:
    try:
        LOCK_PATH.unlink()
    except FileNotFoundError:
        pass


# ---------------------------------------------------------------------------
# State
# ---------------------------------------------------------------------------

# translation_state.json 스키마의 정본은 이 파일이다. 외부 소비자:
# scripts/term-extraction/term_extract_worker.py 의 load_translation_ts 가
# files/status=="done"/last_attempt_ts 를 읽는다.
# 키를 바꾸면 저쪽 tripwire 경고를 확인할 것.
# state 의 키는 KO 파일 경로다. 글을 개명·이동하면(날짜 접두사 수정, 카테고리
# rename, Title_Case 정규화) 워커는 새 키를 만들고 옛 키는 그대로 남아, 번역 이력이
# 옛 키에 갇힌 채 --status·대시보드 숫자만 부푼다 (2026-08-15 실측 618키 중 187).
# 아래 마이그레이션이 기동 때 그 키들을 따라간다.
_MIGRATE_HIST_FIELDS = (
    "translated_at", "en_path", "in_chars", "out_chars", "verify_verdict",
    "warnings", "lossy_retry_count", "reason", "ko_git_commit_ts",
    "verify_ko_typos", "verify_ko_typos_review", "needs_review",
    "polished_at", "polish_source", "ko_reviewed_at",
    "ko_review_base_content", "ko_review_base_sha256",
)
_migrated_keys = 0          # main() 이 이 값을 보고 즉시 저장한다


def _slug_key(name) -> str:
    """날짜 접두사·대소문자·구분자를 지운 파일명 — 개명 추적용 동일성 판정."""
    stem = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", Path(name).name)
    return re.sub(r"[^a-z0-9]", "", stem.lower().removesuffix(".md"))


def _date_prefix(name) -> Optional[str]:
    m = re.match(r"^(\d{4}-\d{2}-\d{2})-", Path(name).name)
    return m.group(1) if m else None


def migrate_state_keys(state: dict) -> int:
    """파일이 옮겨간 state 키를 현재 경로로 따라가게 한다. 옮긴 개수를 돌려준다.

    **유일하게 확정될 때만** 옮긴다 — slug 가 여러 파일에 걸리면 날짜 접두사,
    그래도 갈리면 카테고리로 좁히고, 그래도 남으면 손대지 않는다 (실측으로 slug
    충돌이 20건 있었고 그중 13건은 두 단계를 다 거쳐야 갈렸다). 대상 파일이 아예
    없는 키도 건드리지 않는다 — 병합으로 사라진 것인지 판단하려면 git 이력을
    봐야 하고, 그건 사람이 할 일이다.
    """
    files = state.get("files", {})
    missing = [k for k in files if not (BLOG_ROOT / k).exists()]
    if not missing:
        return 0                      # 정상 상태에서는 디스크를 훑지도 않는다
    disk: dict = {}
    for p in BLOG_ROOT.glob("_posts/**/ko/*.md"):
        disk.setdefault(_slug_key(p.name), []).append(str(p.relative_to(BLOG_ROOT)))

    moved = 0
    for old in missing:
        cands = disk.get(_slug_key(old), [])
        if len(cands) > 1:
            same = [c for c in cands if _date_prefix(c) == _date_prefix(old)]
            if len(same) != 1:
                same = [c for c in cands
                        if Path(c).parts[:-2] == Path(old).parts[:-2]]
            cands = same
        if len(cands) != 1:
            continue
        new = cands[0]
        dead, live = files[old], files.get(new, {})
        dead_newer = (dead.get("last_attempt_ts") or 0) > (live.get("last_attempt_ts") or 0)
        base, over = (dict(live), dead) if dead_newer else (dict(dead), live)
        base.update(over)             # 최신 관찰이 status·타임스탬프를 정한다
        for f in _MIGRATE_HIST_FIELDS:   # 한쪽에만 있는 이력은 잃지 않는다
            if f not in base:
                if f in dead:
                    base[f] = dead[f]
                elif f in live:
                    base[f] = live[f]
        ep = base.get("en_path")
        if ep and not (BLOG_ROOT / ep).exists():
            en_dir = BLOG_ROOT / Path(new).parent.parent / "en"
            hit = [str(p.relative_to(BLOG_ROOT)) for p in en_dir.glob("*.md")
                   if _slug_key(p.name) == _slug_key(ep)] if en_dir.is_dir() else []
            if len(hit) == 1:
                base["en_path"] = hit[0]
        files[new] = base
        del files[old]
        moved += 1
        # 대량 rename 뒤에는 이게 100줄을 넘는다 — 앞쪽만 남기고 나머지는 수로 센다.
        if moved <= 10:
            log(f"state 키 이관: {old} → {new}")
        elif moved == 11:
            log("state 키 이관: … (이하 생략, 아래 합계 참고)")
    if moved:
        log(f"state 키 {moved}건 이관 (남은 미해소 {len(missing) - moved}건은 그대로 둔다)")
    return moved


def load_state() -> dict:
    global _migrated_keys
    if STATE_PATH.exists():
        state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        _migrated_keys = migrate_state_keys(state)
        return state
    return {
        "files": {},
        "stats": {"total_done": 0, "total_in_chars": 0, "total_out_chars": 0},
    }


def save_state(state: dict) -> None:
    tmp = STATE_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, indent=2, ensure_ascii=False), encoding="utf-8")
    tmp.replace(STATE_PATH)


# ---------------------------------------------------------------------------
# Target selection
# ---------------------------------------------------------------------------

_DATE_PREFIX_RE = re.compile(r"^\d{4}-\d{2}-\d{2}-")
_FRONTMATTER_RE = re.compile(r"^---\s*\n(.*?)\n---\s*\n", re.DOTALL)
# 개정 중 표시. CI 의 freeze_revising_posts.py 가 이 키를 보고 프로덕션을 직전 발행
# 판본으로 되돌린다 (is_draft 참고).
_REVISING_RE = re.compile(r"^revising:\s*true\s*$", re.M)


def topic_slug(path: Path) -> str:
    """Filename with leading 'YYYY-MM-DD-' stripped. Pairing key for ko↔en."""
    return _DATE_PREFIX_RE.sub("", path.name, count=1)


def en_dir_for_ko(ko_path: Path) -> Path:
    parts = list(ko_path.parts[:-1])     # drop filename
    parts[parts.index("ko")] = "en"
    return Path(*parts)


def find_en_counterpart(ko_path: Path) -> Optional[Path]:
    """Return existing en/ file matching ko's topic slug, ignoring date prefix."""
    en_dir = en_dir_for_ko(ko_path)
    if not en_dir.exists():
        return None
    slug = topic_slug(ko_path)
    for en_file in en_dir.glob("*.md"):
        if topic_slug(en_file) == slug:
            return en_file
    return None


def en_path_for_new_translation(ko_path: Path) -> Path:
    """Where to write a fresh translation: en/ dir + ko's filename (mirrors ko date)."""
    return en_dir_for_ko(ko_path) / ko_path.name


def _read_frontmatter(path: Path) -> str:
    text = path.read_text(encoding="utf-8")
    m = _FRONTMATTER_RE.match(text)
    return m.group(1) if m else ""


def _ko_body_length(ko_path: Path) -> int:
    """Length of the body after frontmatter — used to skip stubs."""
    text = ko_path.read_text(encoding="utf-8")
    m = _FRONTMATTER_RE.match(text)
    body = text[m.end():] if m else text
    return len(body.strip())


def is_draft(ko_path: Path) -> bool:
    """번역을 걸지 않을 글. 초안(`published: false`)과 개정 중(`revising: true`)이다.

    `published: false` 판정은 단일 출처 terms_common.published_false_in_fm.

    개정 중을 여기서 막는 이유: 2026-08-17 이전에는 개정 중인 글에 `published: false`가
    함께 붙어 있어 이 검사가 자동으로 걸렀다. 그 키를 걷어낸 뒤로는 개정 중인 글이
    발행 글로 보이므로, 막지 않으면 워커가 **고치는 중인 원고**를 번역해 EN 을 덮어쓴다.
    개정이 끝나 revising 키가 빠지면 그때 drift_needed 가 재번역을 부른다.
    """
    fm = _read_frontmatter(ko_path)
    return _published_false_in_fm(fm) or bool(_REVISING_RE.search(fm))


def ko_wants_drift(ko_path: Path) -> bool:
    """True if KO frontmatter has `drift_needed: true`.

    This is the explicit, opt-in signal that the author edited the KO source
    and wants the EN re-translated. The author sets it by hand; the worker
    clears it after a successful drift translation (see clear_drift_flag).
    Replaces the old timestamp heuristic, which re-translated on *any* KO
    commit and so clobbered manual post-translation fixes (typo corrections,
    fidelity edits) with a fresh machine translation.
    """
    for line in _read_frontmatter(ko_path).splitlines():
        s = line.strip()
        if s.startswith("drift_needed"):
            value = s.split(":", 1)[1].strip().strip('"').strip("'").lower()
            return value == "true"
    return False


def clear_drift_flag(ko_path: Path) -> None:
    """Strip the `drift_needed:` line from KO frontmatter after a drift run.

    Consumes the opt-in flag so the post is not re-translated on every tick.
    Only the frontmatter block is rewritten; the body is left byte-for-byte
    intact. Because drift is now flag-driven (not timestamp-driven), the
    resulting KO commit does not re-trigger drift.
    """
    text = ko_path.read_text(encoding="utf-8")
    m = _FRONTMATTER_RE.match(text)
    if not m:
        return
    fm_block, body = text[:m.end()], text[m.end():]
    new_fm = re.sub(r"^drift_needed\s*:.*\n?", "", fm_block, flags=re.MULTILINE)
    if new_fm != fm_block:
        ko_path.write_text(new_fm + body, encoding="utf-8")


def _en_sync_note(e: BaseException) -> str:
    # 대시보드의 오류 스캔(_ERR_RE)이 로그의 error·exception 을 고장으로 읽는다 —
    # 예외 클래스 이름을 그대로 싣지 않는다 (계약 blog-worker-log-timestamp).
    return re.sub(r"(?i)error|exception", "", type(e).__name__) or "unknown"


def record_en_sync(ko_path: Path, by: str) -> None:
    """EN 이 방금 이 KO 본문과 맞춰졌다고 en_staleness 의 기준점을 잡는다.

    번역·재번역·폴리싱이 끝난 자리와 후속 워커의 승인 자리에서 부른다. 빠뜨리면 그 글은
    다음에 KO 가 바뀌지 않았는데도 'EN 뒤처짐'으로 뜬다 (계약 en-sync-baseline).
    기록에 실패해도 번역은 살린다.
    """
    try:
        import en_staleness
        en_staleness.record_sync(str(ko_path.relative_to(BLOG_ROOT)), by)
    except Exception as e:  # noqa: BLE001
        log(f"EN-STALE: 기준점 기록을 못 함 ({_en_sync_note(e)}) — 번역에는 영향 없음")


def en_stale_tick() -> None:
    """뒤처진 EN 을 훑어 새로 생긴 것만 하루 요약에 넣는다. 번역 틱마다 한 번."""
    try:
        import en_staleness
        en_staleness.tick(log)
    except Exception as e:  # noqa: BLE001
        log(f"EN-STALE: 점검을 못 함 ({_en_sync_note(e)}) — 번역에는 영향 없음")


# ── git: 봇 산출물은 봇이 커밋한다 ─────────────────────────────────────────
#
# EN 은 사실상 봇 산출물이라 사람이 손댈 일이 거의 없다. 워커가 자기 산출물을 직접
# 커밋하면 autopush 의 haiku 분류기가 거대한 EN diff 를 볼 일이 없어진다. 그 분류기는
# staged .md diff 가 8만 자를 넘으면 오분류를 피하려고 HALT 하는데, EN 재번역 몇 편이면
# 쉽게 넘어서 실제로 autopush 가 계속 멈춰 있었다 (2026-07-14).
#
# push 는 하지 않는다 — autopush 가 밀린 커밋까지 함께 밀어준다.
AUTOPUSH_LOCK = Path("/tmp/blog-autopush.lock")
COMMIT_LOCK_WAIT_SEC = 120

# 번역은 LLM 산출물이므로 author=Marvin, 커밋 행위자는 Claude (2026-07-22 정체성
# 체계, 히스토리 리라이트와 동일 구도). marvin@math-jh.com 은 의도적으로 GitHub
# 미등록 주소 — 나중에 machine account 를 만들어 인증하면 소급 연결된다.
_GIT_IDENTITY = {
    "GIT_AUTHOR_NAME": "Marvin", "GIT_AUTHOR_EMAIL": "marvin@math-jh.com",
    "GIT_COMMITTER_NAME": "Claude", "GIT_COMMITTER_EMAIL": "noreply@anthropic.com",
}


def _git(*args: str) -> Tuple[int, str, str]:
    p = subprocess.run(["git", *args], cwd=str(BLOG_ROOT),
                       capture_output=True, text=True,
                       env={**os.environ, **_GIT_IDENTITY})
    return p.returncode, p.stdout, p.stderr


def _post_title(path: Path) -> str:
    try:
        m = re.search(r'^title:\s*"?(.+?)"?\s*$',
                      path.read_text(encoding="utf-8")[:2000], re.MULTILINE)
        return m.group(1) if m else path.stem
    except OSError:
        return path.stem


# 제목은 `[Cron] Translation (…)`, 글 제목은 본문 — cron 산출물 커밋의 공통 규약이다
# (scripts/lib/cron_commit.py 의 message() 와 같은 형식을 여기서 직접 만든다. 이
# 워커는 KO·EN 을 서로 다른 마커로 따로 커밋해야 해서 그 헬퍼를 쓰지 않는다).
_COMMIT_TITLE = {
    "pending": "Translation (new)",        # Phase 1: EN 이 아예 없던 글
    "drift":   "Translation (drift)",      # Phase 2: KO 가 바뀌어 `drift_needed` 가 걸린 글
    "polish":  "Translation (polishing)",  # Phase 3: polish-source tag마다 1회
}
_COMMIT_DETAIL = {
    "pending": "EN 신규 번역",
    "drift":   "EN 재번역",
    "polish":  "EN 원문대조 폴리싱",
}


def commit_translation(ko_path: Path, en_path: Path, reason: str) -> None:
    """방금 쓴 EN(과 drift 면 KO 플래그)을 커밋한다. 실패해도 번역은 살린다.

    drift 일 때 KO 는 `drift_needed` 한 줄만 지워진 상태이므로 mechanical
    (`[lastmod-skip]`), EN 본문은 content 로 **따로** 커밋한다. 한 커밋에 묶으면
    KO 의 last_modified_at 까지 바뀐다.

    autopush 와 같은 락을 쓴다 (둘 다 같은 레포에 git 을 건다). 못 잡으면 커밋을
    건너뛴다 — 파일은 워킹트리에 남으므로 다음 autopush 가 가져간다.
    """
    import fcntl

    deadline = time.time() + COMMIT_LOCK_WAIT_SEC
    fd = os.open(str(AUTOPUSH_LOCK), os.O_CREAT | os.O_RDWR)
    try:
        while True:
            try:
                fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
                break
            except OSError:
                if time.time() >= deadline:
                    log("commit: autopush 가 락을 쥐고 있다 — 커밋 건너뜀 "
                        "(다음 autopush 가 가져간다)")
                    return
                time.sleep(5)

        rel_en = str(en_path.relative_to(BLOG_ROOT))
        rel_ko = str(ko_path.relative_to(BLOG_ROOT))
        title = _post_title(en_path)

        # 1) KO: drift 플래그 소거 (mechanical). 실제로 바뀐 게 있을 때만.
        rc, out, _ = _git("status", "--porcelain", "--", rel_ko)
        if reason == "drift" and out.strip():
            _git("add", "--", rel_ko)
            rc, _, err = _git("commit", "-m",
                              "[Cron] Translation (flag) [lastmod-skip]\n\n"
                              f"drift 플래그 소거: {title}\n")
            if rc != 0:
                log(f"commit(ko) 실패: {err.strip()[:200]}")
                _git("reset", "-q", "--", rel_ko)

        # 2) EN: 번역 결과 (content)
        subject = f"[Cron] {_COMMIT_TITLE.get(reason, 'Translation')}"
        detail = f"{_COMMIT_DETAIL.get(reason, f'EN 재번역({reason})')}: {title}"
        _git("add", "--", rel_en)
        rc, _, err = _git("commit", "-m", f"{subject}\n\n{detail}\n")
        if rc != 0:
            log(f"commit(en) 실패: {err.strip()[:200]}")
            _git("reset", "-q", "--", rel_en)
            return
        log(f"committed: {subject} — {detail}")
    finally:
        os.close(fd)


# EN frontmatter 의 translation_source 태그. 새 산출물은 translation_source_tag를
# 쓰고, 과거 엔진의 산출물은 translation_source_legacy_tags로 계속 관리한다.
# translation_polish_source_tag는 원 번역 provenance와 별개로, 현재 대조
# 폴리싱을 거쳤는지를 나타낸다.
def _load_translation_source_tags() -> Tuple[str, frozenset[str], str]:
    current = ""
    polish = ""
    legacy: list[str] = []
    for line in (BLOG_ROOT / "_config.yml").read_text(encoding="utf-8").splitlines():
        s = line.strip()
        key, sep, raw = s.partition(":")
        key = key.strip()
        if not sep:
            continue
        value = raw.split("#", 1)[0].strip()
        if key == "translation_source_tag":
            current = value.strip('"').strip("'")
        elif key == "translation_source_legacy_tags":
            parsed = yaml.safe_load(value) if value else []
            if isinstance(parsed, list):
                legacy = [str(v) for v in parsed]
        elif key == "translation_polish_source_tag":
            polish = value.strip('"').strip("'")
    if not current:
        sys.exit("_config.yml 에 translation_source_tag 가 없음 — 노티스 include 와 "
                 "짝이 되는 정본 키다. 지우지 말 것.")
    if not polish:
        sys.exit("_config.yml 에 translation_polish_source_tag 가 없음 — 대조 "
                 "폴리싱 큐의 정본 키다. 지우지 말 것.")
    return current, frozenset([current, *legacy]), polish


(_CONFIG_TRANSLATION_SOURCE_TAG,
 _CONFIG_TRANSLATION_SOURCE_TAGS,
 TRANSLATION_POLISH_SOURCE_TAG) = _load_translation_source_tags()

# 롤백 backend로 실제 번역한 글을 Antigravity 산출물로 잘못 표기하지 않는다.
# 운영 기본값은 _config.yml의 current tag이고, 명시적 환경변수로 새 backend의
# provenance를 추가할 수 있다.
_BACKEND_SOURCE_TAGS = {
    "antigravity": _CONFIG_TRANSLATION_SOURCE_TAG,
    "kimi": "kimi-cli",
    "glm": "glm-cli",
}
TRANSLATION_SOURCE_TAG = os.environ.get(
    "TRANSLATION_SOURCE_TAG",
    _BACKEND_SOURCE_TAGS.get(TRANSLATOR_BACKEND, TRANSLATOR_BACKEND),
)
TRANSLATION_SOURCE_TAGS = frozenset([
    *_CONFIG_TRANSLATION_SOURCE_TAGS,
    TRANSLATION_SOURCE_TAG,
])


_META_KEYS = (
    "translated_at", "translation_source", "last_polished_at",
    "translation_polish_source",
)

_IAL_BLOCK_RE = re.compile(r'\{:[^}\n]*\}')
_LID_ATTR_RE = re.compile(r'\s+data-lid\s*=\s*"([^"]*)"')


def enforce_lid_integrity(en_text: str, ko_text: str) -> tuple[str, list[str]]:
    """EN 의 `data-lid` 중 KO 에 없는 것과 중복을 떼고, 뗀 이유를 함께 돌려준다.

    lid 는 KO 링크 출현에서 태어나 번역을 타고 EN 으로 건너오는 불투명 토큰이다.
    모델이 내용에서 복원할 수 없으므로, 흘리거나 복제하거나 지어냈을 때 알아채는
    것은 여기뿐이다. 틀린 것은 떼기만 한다 — 번역을 통째로
    실패시키는 것보다 낫다. 빈 자리는 KO 링크가 짝을 잃은 상태로 남으므로
    사람이 EN 을 손보거나 재번역이 돌 때 채워진다.
    """
    known = {lid for ial in _IAL_BLOCK_RE.findall(ko_text)
             for lid in _LID_ATTR_RE.findall(ial)}
    seen: set[str] = set()
    notes: list[str] = []

    def keep(match: re.Match) -> str:
        lid = match.group(1)
        if lid not in known:
            notes.append(f"KO 에 없는 lid {lid}")
        elif lid in seen:
            notes.append(f"중복된 lid {lid}")
        else:
            seen.add(lid)
            return match.group(0)
        return ""

    def fix(match: re.Match) -> str:
        ial = _LID_ATTR_RE.sub(keep, match.group(0))
        # lid 하나만 있던 IAL 은 비게 된다 — 빈 `{: }` 를 남기지 않는다.
        return "" if ial[2:-1].strip() == "" else ial

    # 산문에 같은 글자가 있어도 건드리지 않도록 IAL 블록 안에서만 고친다.
    return _IAL_BLOCK_RE.sub(fix, en_text), notes


# KO-side pipeline switches. They steer the worker and mean nothing on the EN
# side, so they must not ride along when EN frontmatter is composed from KO's —
# `drift_needed` leaking into an EN file is exactly what happened on 2026-07-12.
_KO_ONLY_KEYS = ("drift_needed",)

# Frontmatter fields that are LLM-translated (rest are deterministic).
_LLM_FRONTMATTER_FIELDS = ("title", "excerpt", "description")


def _split_fm_block(text: str) -> Tuple[str, str]:
    """Return (frontmatter_inside_dashes, body_after_closing_dashes).

    Tolerant of `---title:` (missing newline after opening ---).
    """
    m = _FRONTMATTER_RE.match(text)
    if m:
        return m.group(1), text[m.end():]
    if text.startswith("---") and len(text) > 3:
        close = text.find("\n---", 3)
        if close != -1:
            fm = text[3:close].lstrip("\n")
            body_start = close + 4
            if body_start < len(text) and text[body_start] == "\n":
                body_start += 1
            return fm, text[body_start:]
    return "", text


def _extract_fm_scalar(fm: str, key: str) -> Optional[str]:
    """Extract a top-level scalar value (title/excerpt/description style)."""
    m = re.search(rf'^{re.escape(key)}\s*:\s*"((?:[^"\\]|\\.)*)"\s*$', fm, re.M)
    if m:
        return m.group(1).replace('\\"', '"').replace("\\\\", "\\")
    m = re.search(rf"^{re.escape(key)}\s*:\s*([^\n]+)$", fm, re.M)
    if m:
        return m.group(1).strip().strip('"').strip("'")
    return None


_FM_FIELDS_PROMPT = """Translate these Korean Jekyll frontmatter values to natural, idiomatic English. Output ONLY a single JSON object with the same keys; no preamble, no code fences, no commentary.

Style:
- title: a concise English noun phrase (e.g. "Abelian Groups and Fields"). Match the canonical English math terminology.
- excerpt: a short phrase (≤ 12 words) describing the post's topic. Keep nouns parallel.
- description: 1–2 sentences in natural English. No math notation, no escape characters.

Constraints:
- No Korean characters in any output value.
- No surrounding quotes inside the JSON values.
- Output must be valid JSON parseable by Python json.loads.

KO input (JSON):
{ko_json}

Required output keys: {keys}"""


def _translate_fm_fields(ko_fields: dict) -> dict:
    """Translate title/excerpt/description with the configured backend.

    `ko_fields` only includes keys whose values exist in KO frontmatter.
    Returns a dict with the same keys mapped to English strings.
    """
    # (프롬프트에 "no code fences" 라고 써도 모델은 종종 ```json 으로 감싸 내놓는다.
    #  _parse_json_object 가 벗겨낸다 — 2026-07-14 실제로 이 때문에 실패했다.)
    if not ko_fields:
        return {}
    prompt = _FM_FIELDS_PROMPT.format(
        ko_json=json.dumps(ko_fields, ensure_ascii=False, indent=2),
        keys=list(ko_fields.keys()),
    )
    out = call_translator(prompt, thinking=False)
    try:
        data = _parse_json_object(out)
    except (json.JSONDecodeError, ValueError) as e:
        raise RuntimeError(f"frontmatter-fields translation: invalid JSON output ({e}): {out[:200]!r}")
    return {k: str(data.get(k, "")).strip() for k in ko_fields.keys()}


_POLISH_FM_FIELDS_PROMPT = """Contrast the current English Jekyll frontmatter values with the Korean source values, then return a faithful polished English version. Output ONLY one valid JSON object with exactly the Korean input keys; no preamble, code fences, or commentary.

The Korean values are the sole authority for meaning. Repair any mistranslation, omission, or unsupported detail in the current English. Do not add mathematical facts, qualifications, examples, or interpretations that are absent from the Korean. If the Korean appears mathematically wrong, inconsistent, or awkward, preserve what it says in faithful English; a separate read-only checker handles Korean-source errors.

Title: if a current English title is given, return it VERBATIM unless it misstates what the Korean title names (a different concept, or a missing or extra qualifier that changes the subject). Other posts cite the title verbatim, so a cosmetic change breaks those citations. Do not restyle it: keep its articles, singular/plural, word order, phrasing ("Computing X" stays "Computing X", not "Computation of X"), prepositions, capitalization, and dashes, even where a more literal rendering of the Korean would differ.

Style:
- title: a concise English noun phrase using canonical mathematical terminology (only when there is no current title, or it must be corrected as above).
- excerpt: a short phrase (at most 12 words) describing only the Korean topic.
- description: 1–2 natural English sentences containing only claims supported by the Korean.
- No Korean characters, math notation, escape characters, or surrounding quotes inside values.

Korean source values (JSON):
{ko_json}

Current English values (JSON):
{en_json}

Required output keys: {keys}"""


def _title_key(title: str) -> str:
    """제목 비교 키: 대소문자·선행 관사 The·대시 종류·단어 끝 복수 s 를 지운다."""
    t = re.sub(r"[‐-―]", "-", title.casefold()).strip()
    t = re.sub(r"^the\s+", "", t)
    def singular(w: str) -> str:
        if len(w) > 4 and w.endswith("ies"):
            return w[:-3] + "y"
        if len(w) > 3 and w.endswith("s") and not w.endswith("ss"):
            return w[:-1]
        return w
    return " ".join(singular(w) for w in re.findall(r"\w+", t))


def _polish_fm_fields(ko_fields: dict, en_fields: dict) -> dict:
    """Contrastively polish frontmatter, with KO as the sole semantic source."""
    if not ko_fields:
        return {}
    prompt = _POLISH_FM_FIELDS_PROMPT.format(
        ko_json=json.dumps(ko_fields, ensure_ascii=False, indent=2),
        en_json=json.dumps(en_fields, ensure_ascii=False, indent=2),
        keys=list(ko_fields.keys()),
    )
    out = call_translator(prompt, thinking=False)
    try:
        data = _parse_json_object(out)
    except (json.JSONDecodeError, ValueError) as e:
        raise RuntimeError(
            f"frontmatter-fields polish: invalid JSON output ({e}): {out[:200]!r}"
        )
    polished = {k: str(data.get(k, "")).strip() for k in ko_fields}
    # 제목은 다른 글이 그대로 인용하므로, 관사·단복수·대소문자·대시만 다른 변경은
    # 프롬프트 준수와 무관하게 기존 제목으로 되돌린다.
    current_title = en_fields.get("title")
    if current_title and polished.get("title") \
            and _title_key(polished["title"]) == _title_key(current_title):
        polished["title"] = current_title
    return polished


def _compose_en_frontmatter(
    ko_fm: str,
    en_fields: dict,
    *,
    translated_at_iso: str,
    polished_at_iso: Optional[str] = None,
    translation_source_tag: Optional[str] = None,
    polish_source_tag: Optional[str] = None,
) -> str:
    """Build EN frontmatter deterministically from KO frontmatter.

    - LLM-translated fields (title/excerpt/description): replaced with en_fields
    - permalink: `/ko/` → `/en/` (whole-token swap)
    - sidebar.nav: trailing `-ko` → `-en`
    - existing translation metadata: stripped, then deterministically re-added
    - KO-only pipeline switches (drift_needed): dropped
    - a polish preserves original translation provenance and records its own source
    """
    fm = ko_fm
    # Strip any existing translation meta to keep frontmatter idempotent, and any
    # KO-only switch that must not cross over to the EN side.
    for k in _META_KEYS + _KO_ONLY_KEYS:
        fm = re.sub(rf"^{k}\s*:.*\n?", "", fm, flags=re.M)

    out_lines: list[str] = []
    for line in fm.splitlines():
        stripped = line.strip()
        if stripped and not stripped.startswith("#") and ":" in stripped and line[:1] not in (" ", "\t"):
            key = stripped.split(":", 1)[0].strip()
            if key in _LLM_FRONTMATTER_FIELDS and key in en_fields and en_fields[key]:
                v = en_fields[key].replace("\\", "\\\\").replace('"', '\\"')
                out_lines.append(f'{key}: "{v}"')
                continue
            if key == "permalink":
                out_lines.append(line.replace("/ko/", "/en/", 1))
                continue
        # nested keys (sidebar nav, header) — pattern: `    nav: "xxx-ko"`
        if re.search(r'^\s+nav\s*:\s*"[^"]*-ko"\s*$', line):
            out_lines.append(re.sub(r'-ko"\s*$', '-en"', line))
            continue
        out_lines.append(line)

    source_tag = translation_source_tag or TRANSLATION_SOURCE_TAG
    composed = "\n".join(out_lines).rstrip() + (
        f"\ntranslated_at: {translated_at_iso}\n"
        f"translation_source: {source_tag}\n"
    )
    if polished_at_iso:
        composed += (
            f"last_polished_at: {polished_at_iso}\n"
            f"translation_polish_source: "
            f"{polish_source_tag or TRANSLATION_POLISH_SOURCE_TAG}\n"
        )
    return composed


def en_translation_meta(en_path: Path) -> dict:
    """Read machine-translation provenance from EN frontmatter."""
    meta = {}
    for line in _read_frontmatter(en_path).splitlines():
        s = line.strip()
        for key in _META_KEYS:
            if s.startswith(key + ":"):
                meta[key] = s.split(":", 1)[1].strip().strip('"').strip("'")
                break
    return meta


def is_our_translation(en_path: Path) -> bool:
    """True iff EN frontmatter has a current or legacy worker source tag."""
    return en_translation_meta(en_path).get("translation_source") in TRANSLATION_SOURCE_TAGS


def inject_translation_metadata(
    translated_md: str,
    translated_at_iso: str,
    *,
    polished_at_iso: Optional[str] = None,
    translation_source_tag: Optional[str] = None,
    polish_source_tag: Optional[str] = None,
) -> str:
    """Insert translation and optional contrastive-polish provenance.

    Idempotent: strips pre-existing markers before re-injecting. Polish runs add
    last_polished_at and translation_polish_source; pending/drift runs drop both
    so the next contrastive pass becomes due.
    """
    m = _FRONTMATTER_RE.match(translated_md)
    if not m:
        return translated_md
    fm = m.group(1)
    for k in _META_KEYS:
        fm = re.sub(rf"^{k}\s*:.*\n?", "", fm, flags=re.MULTILINE)
    source_tag = translation_source_tag or TRANSLATION_SOURCE_TAG
    fm = fm.rstrip() + (
        f"\ntranslated_at: {translated_at_iso}\n"
        f"translation_source: {source_tag}\n"
    )
    if polished_at_iso:
        fm += (
            f"last_polished_at: {polished_at_iso}\n"
            f"translation_polish_source: "
            f"{polish_source_tag or TRANSLATION_POLISH_SOURCE_TAG}\n"
        )
    return f"---\n{fm}---\n{translated_md[m.end():]}"


def git_last_commit_ts(path: Path) -> Optional[float]:
    """Unix timestamp of the last git commit touching `path`, or None if not tracked."""
    try:
        out = subprocess.check_output(
            ["git", "log", "-1", "--format=%ct", "--", str(path)],
            cwd=str(BLOG_ROOT),
            text=True,
            stderr=subprocess.DEVNULL,
        ).strip()
        return float(out) if out else None
    except (subprocess.CalledProcessError, FileNotFoundError):
        return None


def _iso_to_ts(iso: str) -> float:
    try:
        return datetime.fromisoformat(iso).timestamp()
    except Exception:
        return 0.0


_LID_IAL_RE = re.compile(r'\A\{:[^}\n]*\bdata-lid\s*=\s*"[^"]*"[^}\n]*\}')
_POST_PERMALINKS: Optional[set[str]] = None


def _post_permalinks() -> set[str]:
    """글의 permalink 집합. 의존성 분류기가 링크를 세는 범위와 맞추기 위한 것으로,
    카테고리 페이지처럼 글이 아닌 대상은 애초에 식별자를 받지 않는다."""
    global _POST_PERMALINKS
    if _POST_PERMALINKS is None:
        found = set()
        for path in POSTS_ROOT.glob("*/*/*.md"):
            try:
                link = _md_lint.get_permalink(_md_lint.frontmatter(
                    path.read_text(encoding="utf-8")))
            except (OSError, UnicodeDecodeError):
                continue
            if link:
                found.add(link.rstrip("/"))
        _POST_PERMALINKS = found
    return _POST_PERMALINKS


def awaiting_link_ids(ko_path: Path) -> bool:
    """이 KO 글에 아직 식별자를 못 받은 내부 링크가 있는가.

    `data-lid` 는 KO 링크와 그 번역을 잇는 유일한 끈이고, 발급은 의존성 분류기가
    한다. 발급 전에 번역해 버리면 그 EN 링크는 이어붙일 대상이 없어 KO 와 끊긴
    채로 남는다 — 재번역이 일어나기 전까지 되돌릴 방법이 없다. 그래서 식별자가
    다 붙을 때까지 이 글의 번역을 미룬다. 분류기가 다음 틱에 채운다.
    """
    text = _md_lint.strip_code(ko_path.read_text(encoding="utf-8"))
    # 수식은 마스킹한다. `$[0, 1)$ … $…$` 같은 본문이 링크 정규식에 링크처럼 잡힌다.
    math = [(m.start(), m.end()) for m in _MATH_SPAN_RE.finditer(text)]
    for match in _md_lint._LINK_ALL_RE.finditer(text):
        if any(a <= match.start() < b for a, b in math):
            continue
        if match.start() and text[match.start() - 1] == "!":
            continue
        markup = match.group(0)
        pivot = markup.rfind("](")
        if pivot < 0:
            continue
        target = markup[pivot + 2:-1].strip()
        if target.startswith("/"):
            base = target.split("#", 1)[0].split("?", 1)[0].rstrip("/")
            if base not in _post_permalinks():
                continue
        elif not target.startswith("#"):
            continue
        if not _LID_IAL_RE.match(text[match.end():]):
            return True
    return False


def find_next_target(
    state: dict, excluded: Optional[set[Path]] = None,
) -> Optional[Tuple[Path, Path, str]]:
    """Four-phase priority: pending → drift → polish → verify.

    Returns (ko_path, en_path_to_write, reason) or None.
    """
    ko_files = [p for p in sorted(POSTS_ROOT.glob("*/ko/*.md"))
                if not awaiting_link_ids(p)]
    now = time.time()
    excluded = excluded or set()

    # --- Phase 1: untranslated (no en counterpart, not a draft) ----------
    for ko in ko_files:
        if ko in excluded:
            continue
        key = str(ko.relative_to(BLOG_ROOT))
        entry = state["files"].get(key, {})

        if entry.get("status") == "failed":
            if now - entry.get("last_attempt_ts", 0) < FAIL_RETRY_AFTER_SEC:
                continue

        if is_draft(ko):
            if entry.get("status") != "draft_skip":
                state["files"][key] = {"status": "draft_skip", "last_attempt_ts": now}
            continue

        if _ko_body_length(ko) < MIN_KO_BODY_CHARS:
            if entry.get("status") != "stub":
                state["files"][key] = {"status": "stub", "last_attempt_ts": now}
            continue

        if find_en_counterpart(ko) is None:
            return ko, en_path_for_new_translation(ko), "pending"

    # --- Phase 2: drift (explicit opt-in via `drift_needed: true` in KO) ------
    for ko in ko_files:
        if ko in excluded:
            continue
        if is_draft(ko):
            continue
        # Honour the failure backoff, as Phase 1 does. Without it a post that
        # fails validation every time is picked again on the very next tick, and
        # since drift is scanned in a fixed order it stays at the head of the
        # queue forever — starving every other flagged post while burning a full
        # re-translation each pass. That is what a bad `drift_needed` exemption
        # did on 2026-07-12: 48 wasted re-translations of one post over 26h.
        entry = state["files"].get(str(ko.relative_to(BLOG_ROOT)), {})
        if entry.get("status") == "failed" and \
           now - entry.get("last_attempt_ts", 0) < FAIL_RETRY_AFTER_SEC:
            continue
        existing_en = find_en_counterpart(ko)
        if existing_en is None:
            continue
        if not is_our_translation(existing_en):    # manual translation — leave alone
            continue
        if ko_wants_drift(ko):
            return ko, existing_en, "drift"

    # The migration polish is specifically an Antigravity fidelity pass.
    # A Kimi/GLM rollback may translate pending or explicit-drift posts, but it
    # must not consume this queue or stamp Antigravity polish provenance.
    if TRANSLATOR_BACKEND != "antigravity":
        return None

    # --- Phase 3: contrastive polish (once per polish-source tag) --------
    # KO is the sole semantic authority. A post retires from this phase only
    # when its translation_polish_source matches the configured current tag.
    # Thus changing engines/tags deliberately requeues old Kimi-polished posts
    # without erasing their original translation_source provenance.
    for ko in ko_files:
        if ko in excluded:
            continue
        if is_draft(ko):
            continue
        # Phase 1·2 와 같은 실패 백오프. polish source tag가 박혀야
        # 큐에서 빠지는데, 검증에 걸려 실패하면 그 키는 안 박힌다 — 백오프가
        # 없으면 고정된 스캔 순서의 맨 앞에 그대로 남아 다음 틱에 또 뽑히고,
        # 아직 polish 안 된 나머지 글이 전부 굶는다.
        entry = state["files"].get(str(ko.relative_to(BLOG_ROOT)), {})
        if entry.get("status") == "failed" and \
           now - entry.get("last_attempt_ts", 0) < FAIL_RETRY_AFTER_SEC:
            continue
        existing_en = find_en_counterpart(ko)
        if existing_en is None:
            continue
        if not is_our_translation(existing_en):
            continue
        meta = en_translation_meta(existing_en)
        if meta.get("translation_polish_source") == TRANSLATION_POLISH_SOURCE_TAG:
            continue                       # already polished by the current pass
        return ko, existing_en, "polish"

    # --- Phase 4: verify (read-only, one-time; current-polished only) -----
    # The polish pass runs the same check (check_en) on its final EN and records
    # `verified_at` itself, so this phase only catches posts whose inline check
    # did not complete. It lints and semantically checks the polished EN against
    # KO. KO-source errors stay on the separate KO-TYPOS notification path; the
    # worker never edits KO. The EN file is never modified. One-time: a recorded
    # `verified_at` retires the post.
    for ko in ko_files:
        if ko in excluded:
            continue
        if is_draft(ko):
            continue
        existing_en = find_en_counterpart(ko)
        if existing_en is None:
            continue
        if not is_our_translation(existing_en):
            continue
        meta = en_translation_meta(existing_en)
        if meta.get("translation_polish_source") != TRANSLATION_POLISH_SOURCE_TAG:
            continue                       # current contrastive pass comes first
        if state["files"].get(str(ko.relative_to(BLOG_ROOT)), {}).get("verified_at"):
            continue                       # already verified → done
        return ko, existing_en, "verify"

    return None


# 지금 각 글이 큐의 어디에 있는가. state 의 status 는 마지막으로 기록된 사건이라
# (초안일 때 박힌 draft_skip 은 발행된 뒤에도 그대로 남는다) 이 질문에 답하지 못한다.
# 판정은 find_next_target 의 단계 조건을 글 하나에 그대로 적용한 것이다 — 단계 조건을
# 바꾸면 둘을 같이 고칠 것. 대시보드(scripts/dashboard/server.py :: sec_translation)가
# `--queue` 출력으로 읽는다.
QUEUE_BUCKETS = ("pending", "drift", "polish", "verify", "done",
                 "draft", "revising", "stub", "await_lid", "backoff", "manual")


def queue_bucket(ko: Path, state: dict, now: float) -> str:
    """find_next_target 이 이 글을 어느 단계에서 집을지 (또는 왜 안 집는지)."""
    if awaiting_link_ids(ko):
        return "await_lid"
    entry = state["files"].get(str(ko.relative_to(BLOG_ROOT)), {})
    fm = _read_frontmatter(ko)
    if _published_false_in_fm(fm):
        return "draft"
    if _REVISING_RE.search(fm):
        return "revising"
    en = find_en_counterpart(ko)
    if en is None:
        phase = "stub" if _ko_body_length(ko) < MIN_KO_BODY_CHARS else "pending"
    elif not is_our_translation(en):
        return "manual"
    elif ko_wants_drift(ko):
        phase = "drift"
    elif en_translation_meta(en).get("translation_polish_source") \
            != TRANSLATION_POLISH_SOURCE_TAG:
        phase = "polish"
    elif not entry.get("verified_at"):
        phase = "verify"
    else:
        return "done"
    # 실패 백오프는 Phase 1–3 만 지킨다 (Phase 4 는 백오프를 보지 않는다).
    if phase in ("pending", "drift", "polish") and entry.get("status") == "failed" \
            and now - entry.get("last_attempt_ts", 0) < FAIL_RETRY_AFTER_SEC:
        return "backoff"
    return phase


def queue_snapshot(state: dict) -> dict:
    """단계별 KO 경로 목록. 목록 순서는 find_next_target 의 스캔 순서와 같다.

    `held_drift` 는 drift_needed 표시가 있지만 지금 drift 단계에 있지 않은 글이다
    (초안·개정 중이라 막혀 있거나, EN 이 아직 없어 신규 번역을 기다리는 글).
    """
    now = time.time()
    buckets: dict[str, list[str]] = {b: [] for b in QUEUE_BUCKETS}
    held_drift = []
    for ko in sorted(POSTS_ROOT.glob("*/ko/*.md")):
        key = str(ko.relative_to(BLOG_ROOT))
        bucket = queue_bucket(ko, state, now)
        buckets[bucket].append(key)
        if bucket != "drift" and ko_wants_drift(ko):
            held_drift.append(key)
    return {"buckets": buckets, "held_drift": held_drift,
            "polish_tag": TRANSLATION_POLISH_SOURCE_TAG}


# ---------------------------------------------------------------------------
# Prompt
# ---------------------------------------------------------------------------
# 아래 프롬프트가 지켜야 하는 규칙의 source of truth 는
# `.claude/guidelines/GUIDELINE-Translation.md` 다 (구분자 verbatim 보존, `:::`
# 라벨→앵커 유도, 한영 병기 처리, validate_translation 불변식). 문서를 런타임에
# 읽어 붙이지 않고 여기에 영어로 풀어 둔 것은 엔진에 주는 지시가 예시·반례까지
# 포함한 튜닝된 형태여야 하기 때문이다. 규칙을 바꿀 때는 양쪽을 같이 고칠 것.

INSTRUCTIONS = """You translate the BODY of a Korean math blog post (Jekyll markdown) into natural, idiomatic English. The input is the body content only — frontmatter has already been stripped and is handled separately by a script. Output ONLY the translated body. No frontmatter, no `---` lines, no explanation, no code fences, no preamble.

Conversion rules for the body:

1. Math content: preserve every math span VERBATIM — same LaTeX, same count, same order, AND the SAME DELIMITER. Do not translate variable names or LaTeX commands. The blog uses standard delimiters: inline math is `$...$`, display (centered, standalone) math is `$$...$$`. Copy whichever the KO used; never swap one for the other.
   - WRONG: KO `... 다음 식이 성립한다.\\n\\n$$\\int_0^1 f = 1$$\\n\\n` → EN `... the identity $\\int_0^1 f = 1$ holds.` (a display block collapsed into inline — FORBIDDEN).
   - WRONG: KO `... 사상 $f\\colon X \\to Y$ 가 주어지면 ...` → EN `... given a map $$f\\colon X \\to Y$$, ...` (inline promoted to display — also FORBIDDEN).
   - RIGHT: the EN has exactly as many `$$...$$` spans, and exactly as many `$...$` spans, as the KO.
   - Inside a `$$...$$` (or `$...$`) span, a single `$` may legitimately appear within `\\text{...}`/`\\tag{...}` — that is LaTeX re-entering math mode from text mode. Leave it alone.

2. Cross-reference links:
   - Path: `/ko/...` → `/en/...` (slug stays the same).
   - Visible label: translate Korean section title (e.g. `§아핀다양체` → `§Affine Varieties`).
   - Category bracket: `[\\[대수다양체\\] §..., ⁋정의 7]` → `[\\[Algebraic Varieties\\] §..., ⁋Definition 7]`.
   - Labels: 정의→Definition, 명제→Proposition, 정리→Theorem, 보조정리→Lemma, 따름정리→Corollary, 예시→Example, 참고→Remark.
   - Within-doc refs: `[정의 3](#def3)` → `[Definition 3](#def3)` (id unchanged).
   - A Kramdown IAL immediately after an internal link is part of that link, as in `[label](path){: data-lid="k7m2x" }`. `data-lid` is a permanent identifier naming which Korean link occurrence this is; copy it verbatim onto the English link that renders that occurrence, keep the IAL attached to the translated link, and keep it before any following punctuation or outer parenthesis. When you merge two Korean links into one English link, keep the identifier of the occurrence you actually rendered and drop the other — never put two of them on one link, and never invent one.
   - **One Korean link, one English link.** Render each Korean link as exactly one English link, and add no link where the Korean has none. Never split one citation into several links: `[§갈루아 확장, ⁋정리 8](/ko/math/field_theory/galois_extension#thm8)` becomes `[§Galois Extension, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8)`, never `[Theorem 8](/en/math/field_theory/galois_extension#thm8) in [\\[Galois Extension\\] §Galois Extension](/en/math/field_theory/galois_extension)`. A Korean plain-text mention such as `따름정리 12의` stays plain text in English (`of Corollary 12`).
   - **Verification rule**: only emit a link `[display](url)` or an in-doc anchor `#labelN` if you are confident the target exists in the source body or in the linked post's English form. If uncertain about the precise English wording of a cross-reference label, keep the KO source form verbatim — a post-processing pass will normalise it. Do NOT invent English titles, definition numbers, or anchor ids that you have not seen.

3. Bilingual italic terms:
   - `*english<sub>한국어</sub>*` → `*english*` (drop Korean gloss).
   - `*한국어<sub>english</sub>*` → `*English*` (use English gloss as primary).
   - `<em-ko>...</em-ko>` (Korean-emphasis tag) → plain `*...*` emphasis around the translated text. The tag must not appear in EN output.

4. Theorem-box fenced blocks (`:::`): keep every `:::` fence line exactly where it is, with the same count and order — both the labeled opener and the bare `:::` closer. On the opener, translate ONLY the label text:
   - Derived box `::: 정리 2 (Thom isomorphism)` → `::: Theorem 2 (Thom isomorphism)`: translate the kind word (정의→Definition, 명제→Proposition, 정리→Theorem, 보조정리→Lemma, 따름정리→Corollary, 예시→Example, 참고→Remark), keep the number N unchanged, translate the parenthesized name.
   - Attached proof `::: 증명` → `::: Proof`. Standalone proof `::: 증명 (정리 4)` → `::: Proof (Theorem 4)` (translate the label inside the parentheses too).
   - misc box `::: misc 주장 4 (Mirror theorem, $$D$$-module form) {#conj4}` → `::: misc Conjecture 4 (Mirror theorem, $$D$$-module form) {#conj4}`: translate the label text but keep the trailing `{#conj4}` anchor EXACTLY (same id, same braces).
   - The bare closing `:::` line is copied verbatim. Never add, drop, split, merge, or reorder `:::` lines.
   - Proof presence is source structure. Never add a proof, proof sketch, omission notice, or external-proof pointer because a theorem/proposition has no proof in KO; never drop an existing proof. This blog does not require a proof for every result.
   - Some blocks are still written as legacy HTML rather than `:::` — preserve `<div class="...">`, `</div>`, `<details class="proof">`, `</details>` exactly, and translate only their labels: `<ins id="def1">**정의 1**</ins>` → `<ins id="def1">**Definition 1**</ins>` (id and number N unchanged), `<summary>증명</summary>` → `<summary>Proof</summary>`.

5. Style: first-person plural ("we"); idiomatic, not literal grammar. "우리는 ~를 정의한다" → "we define ~".

6. Section headers: `## 정의` → `## Definition`. Use noun phrases.

7. Footnotes: `[^1]` markers preserved; footnote bodies translated.

8. References: the bibliography is handled OUTSIDE this translation. If the body contains the literal line `@@REFERENCES@@`, copy that line verbatim, exactly once, in the same position. NEVER write a References section or bibliography entries yourself, and never invent citations.

# Self-check before responding (must all pass)

- Same math delimiters as the KO body: EN must have exactly as many `$$...$$` display spans AND exactly as many `$...$` inline spans as KO. None downgraded, none promoted, none added/dropped/split/merged.
- Every `:::` opener from KO appears in EN with the label translated but the SAME derived anchor: the kind→prefix mapping (정의→def, 명제→prop, 정리→thm, 보조정리→lem, 따름정리→cor, 예시→ex, 참고→rmk) plus the unchanged number, and every `::: misc … {#id}` keeps its `{#id}` intact. The `:::` fence lines have the same count and order as KO; no Korean kind word survives on any opener.
- Each `data-lid` IAL from KO is carried over verbatim onto the link that renders that Korean occurrence, at most once.
- No Korean labels remain (정의, 명제, 정리, 보조정리, 따름정리, 예시, 참고, 증명, 참고문헌).
- **No Korean prose remains anywhere.** Every Korean sentence and paragraph is translated into English. Translating only headings, labels, and links while copying Korean paragraphs verbatim is a FAILED translation and will be rejected.
- If the input contained the line `@@REFERENCES@@`, the output contains it verbatim, exactly once.
- The body ends at the final content line — do not truncate mid-sentence.
- Output begins with the first body character (no leading `---` or blank lines).

Now translate the body below."""


def build_prompt(ko_body: str) -> str:
    return INSTRUCTIONS + "\n\n" + ko_body


_CHUNK_NOTE = """# Fragment mode

The text below is fragment {idx} of {total} of a single post body, cut at
theorem-box boundaries. Translate the whole fragment.

- The fragment may begin or end mid-section. That is expected. Do not add an
  introduction, a recap, a transition, or a closing sentence, and do not
  mention the split.
- Keep every label number exactly as it appears; numbering continues across
  fragments and you cannot see the others.
- Do not restate these rules, do not quote the Korean back, do not narrate your
  work. The response must be the translated fragment and nothing else.

Now translate the fragment below."""


def build_chunk_prompt(ko_chunk: str, idx: int, total: int) -> str:
    return (INSTRUCTIONS + "\n\n"
            + _CHUNK_NOTE.format(idx=idx, total=total) + "\n\n" + ko_chunk)


# ---------------------------------------------------------------------------
# References isolation
# ---------------------------------------------------------------------------
# 참고문헌 섹션은 frontmatter처럼 엔진에 보내지 않는다. 엔진이 서지를 지어내
# 붙이거나(2026-07-30 en Singular_Value_Decomposition에 [TB]·[Str] 발명 사례)
# 항목을 고치는 것을 원천 차단하기 위해, 본문에서 블록을 잘라내 sentinel 한
# 줄로 바꿔 보내고 번역 후 KO 원문 그대로(마커만 **References**로) 재부착한다.
# footnote 정의는 참고문헌 뒤에 올 수 있으나 번역이 필요하므로 블록에 포함하지
# 않는다 — 블록은 마커 줄부터 마지막 연속 엔트리 줄까지다.

REFS_SENTINEL = "@@REFERENCES@@"
_REFS_MARK_RE  = re.compile(r"^\*\*(참고문헌|References)\*\*[ \t]*$", re.M)
_REFS_SENTINEL_LINE_RE = re.compile(
    r"^[ \t]*" + re.escape(REFS_SENTINEL) + r"[ \t]*$", re.M)
_REFS_ENTRY_RE = re.compile(r"^\s*(\*\*\[[^\]]+\]\*\*|\[[^\]^]+\][ (])")


def dump_failure(ko_path: Path, err: str, *, engine_out: str, assembled: str) -> None:
    """검증 실패의 증거를 FAIL_DUMP_DIR 에 남긴다 (엔진 출력 / 조립본 / 에러)."""
    try:
        FAIL_DUMP_DIR.mkdir(parents=True, exist_ok=True)
        stem = ko_path.stem
        (FAIL_DUMP_DIR / f"{stem}.engine.md").write_text(engine_out, encoding="utf-8")
        (FAIL_DUMP_DIR / f"{stem}.assembled.md").write_text(assembled, encoding="utf-8")
        (FAIL_DUMP_DIR / f"{stem}.error.txt").write_text(err + "\n", encoding="utf-8")
        log(f"failure dump: {FAIL_DUMP_DIR}/{stem}.*")
    except Exception as e:                       # 덤프 실패가 번역 실패를 가리면 안 된다
        log(f"failure dump skipped: {e!r}")


def extract_refs_block(body: str) -> Tuple[str, Optional[str]]:
    """(refs 블록을 sentinel로 치환한 body, 블록 원문) 반환. 블록 없으면 (body, None)."""
    m = _REFS_MARK_RE.search(body)
    if not m:
        return body, None
    head = body[: m.start()]
    lines = body[m.start() :].split("\n")   # lines[0] = marker line
    last = 0
    for i, line in enumerate(lines[1:], start=1):
        if _REFS_ENTRY_RE.match(line):
            last = i
        elif line.strip():
            break                            # 엔트리·빈 줄 외의 내용 → 블록 종료
    if last == 0:
        return body, None                    # 마커만 있고 엔트리 없음
    block = "\n".join(lines[: last + 1])
    rest = "\n".join(lines[last + 1 :])
    return head + REFS_SENTINEL + ("\n" + rest if rest else ""), block


def reattach_refs_block(body: str, ko_refs: Optional[str]) -> str:
    """sentinel 자리에 KO refs 블록을 마커만 영어화해 재부착한다.

    sentinel 은 <em>줄을 독차지한</em> 것만 인정한다. 문장 안에 박힌 것을 그대로
    치환하면 `**References**` 가 줄 시작에 오지 않아 마커 정규식에 걸리지 않고,
    검증은 "참고문헌 없음"이라는 엉뚱한 이름으로 실패한다 (2026-08-02: 엔진이
    지시사항을 복창하며 만든 ``- `@@REFERENCES@@` preserved verbatim`` 줄이
    유일한 출현이었던 사례). 여기서 먼저 죽는 편이 진단에 낫다.
    """
    n_raw = body.count(REFS_SENTINEL)
    matches = list(_REFS_SENTINEL_LINE_RE.finditer(body))
    if ko_refs is None:
        if n_raw:
            raise RuntimeError("refs sentinel appeared but KO has no references block")
        return body
    if len(matches) != 1:
        raise RuntimeError(
            f"refs sentinel: {len(matches)} standalone line(s) / {n_raw} raw "
            f"occurrence(s), expected exactly 1 of each — engine dropped, "
            f"duplicated, or inlined it"
        )
    en_refs = _REFS_MARK_RE.sub("**References**", ko_refs, count=1)
    m = matches[0]
    return body[: m.start()] + en_refs + body[m.end() :]


POLISH_INSTRUCTIONS = """You perform a contrastive fidelity polish of an existing English translation of a Korean mathematics post. Frontmatter is handled separately. Output ONLY the complete repaired English body: no frontmatter, explanation, audit report, code fence, or preamble.

# Sole authority

The Korean body is the sole authority for meaning. The current English is an editable draft, never a source of facts. Compare the two throughout the entire post before responding.

- Every English statement, hypothesis, conclusion, definition, example, qualification, explanation, and logical connection must be supported by the Korean.
- Delete or rewrite anything the English invented, strengthened, weakened, reversed, or inferred beyond the Korean.
- Restore anything present in the Korean but omitted or mistranslated in the English.
- Do not use your own mathematical knowledge to correct, improve, complete, or reinterpret the Korean. If the Korean appears false, inconsistent, or typographically wrong, translate what it actually says. A separate read-only checker reports possible Korean-source errors.
- Do not add pedagogical commentary, examples, caveats, transitions, summaries, or claims merely because they seem helpful or mathematically true.

After semantic fidelity is restored, make the English idiomatic and precise. Improve awkward grammar, word choice, flow, and terminology without changing meaning or paragraph structure.

# Structural invariants

1. **Math spans** — copy from the Korean byte-for-byte: LaTeX commands, variables, spacing, order, and delimiter. Inline `$...$` and display `$$...$$` counts and order must match the Korean exactly. Never silently correct a suspicious Korean formula.
2. **Fenced theorem boxes** — preserve every `:::` opener and closer in the same order. Keep kind, number, derived anchor, and every explicit `{#id}` unchanged. Translate Korean labels to the established English kind only where required.
3. **Cross-references** — preserve paths and anchors. Keep `/en/` paths already produced by the translation pipeline; never invent or retarget an anchor. Visible labels may be translated faithfully. Preserve every existing English internal-link Kramdown IAL and its `data-lid` identifier exactly; never duplicate or invent one.
4. **HTML and Markdown structure** — preserve legacy theorem HTML, element ids, inline HTML, heading levels, list structure, footnote identifiers, and fenced blocks.
5. **References sentinel** — if `@@REFERENCES@@` appears, copy it verbatim exactly once in the same position. Never generate bibliography entries.
6. **Proof presence** — preserve whether each result has a proof. Never add a proof, proof sketch, omission notice, or external-proof pointer merely because a result has no proof; never drop an existing proof.

# Required self-audit

Before output, compare the proposed English against the Korean again and repair every unsupported addition, omission, reversal, changed quantifier, changed condition, and changed conclusion you can find. This audit is only a KO↔EN fidelity check; it is not a mathematical correctness review of the Korean.

Confirm that:
- math spans and delimiters match the Korean in count and order;
- theorem fences, ids, footnotes, links, anchors, and each internal-link `data-lid` identifier (no duplicates, none invented) are intact;
- all Korean prose and labels have been translated into English;
- every English claim is traceable to the Korean;
- the output contains only the complete English body.

# Style

- Use precise, technical, declarative mathematical English and first-person plural where the Korean calls for it.
- Preserve the author's level of detail and certainty.
- Do not write translator notes, apologies, or meta-commentary.

# Input

Korean source: `--- KO BODY ---` through `--- END KO BODY ---`.
Current English draft: `--- EN BODY ---` through `--- END EN BODY ---`.

Output ONLY the complete repaired English body."""


def build_polish_prompt(ko_body: str, en_body: str) -> str:
    return (
        POLISH_INSTRUCTIONS
        + "\n\n--- KO BODY ---\n"   + ko_body + "\n--- END KO BODY ---\n"
        + "\n--- EN BODY ---\n"     + en_body + "\n--- END EN BODY ---\n"
    )


# KO 원문 지적의 범위. Antigravity 1차 후보·Codex 2차 판정·Claude verify 의
# KO-TYPOS 가 같은 문장을 쓴다. 용어·병기·표기는 저자의 편집 결정이고 md_lint 와
# terms.yml 이 따로 관할하므로, 이 경로는 수학적 오류만 올린다.
KO_FINDING_SCOPE = (
    "Scope: a finding must be about the MATHEMATICS, i.e. whether a statement, "
    "formula, proof step, or hypothesis is true and adequately supported. "
    "Out of scope and never a finding: terminology choice, which language a term "
    "is written in, the order or form of a bilingual gloss (`*term<sub>gloss</sub>*` "
    "in either direction), inconsistency of such presentation between terms, "
    "notation conventions and use of the blog's macros, typography, wording, and "
    "style. Those are the author's editorial decisions."
)

# 블로그 하우스 규약: 편집 지침의 수식 표기·용어 절과 KaTeX 커스텀 매크로 목록.
# 매 호출 때 정본 파일을 읽어 붙이므로 지침·매크로가 바뀌면 다음 틱에 반영된다.
HOUSE_GUIDELINE = BLOG_ROOT / ".claude/guidelines/GUIDELINE-Edit.md"
HOUSE_GUIDELINE_SECTIONS = ("수식 표기", "용어 사용")
KATEX_MACROS_JS = BLOG_ROOT / "assets/js/katex-macros.js"
_MACRO_KEY_RE = re.compile(r'^\s*"(\\\\[A-Za-z]+)"\s*:', re.MULTILINE)


def house_conventions() -> str:
    """KO 감사·판정 프롬프트에 싣는 하우스 규약 블록.

    GUIDELINE-Edit.md 에서 `## N. <제목>` 절을 제목으로 골라 싣고, 하나라도 못
    찾으면 지침 전문을 싣는다 (절 번호·순서가 바뀌어도 규약이 빠지지 않게).
    """
    guide = HOUSE_GUIDELINE.read_text(encoding="utf-8")
    sections = re.split(r"(?m)^(?=## )", guide)
    picked = [re.sub(r"\n-{3,}\Z", "", s.strip()) for s in sections
              if s.startswith("## ")
              and any(t in s.split("\n", 1)[0] for t in HOUSE_GUIDELINE_SECTIONS)]
    if len(picked) != len(HOUSE_GUIDELINE_SECTIONS):
        log(f"HOUSE-CONVENTIONS: {HOUSE_GUIDELINE.name} 에서 절 "
            f"{HOUSE_GUIDELINE_SECTIONS} 을 다 찾지 못해 전문을 싣는다")
        picked = [guide.strip()]
    macros = [m.replace("\\\\", "\\") for m in
              _MACRO_KEY_RE.findall(KATEX_MACROS_JS.read_text(encoding="utf-8"))]
    return (
        "HOUSE CONVENTIONS. The blog's own editing guideline and KaTeX macros. "
        "Korean written according to these is correct by definition; never "
        "report it.\n\n"
        "Custom KaTeX macros defined site-wide (a macro in this list is neither "
        "undefined nor malformed; e.g. `\\x`, `\\y`, `\\z` are the blog's "
        "polynomial variables):\n"
        + " ".join(macros) + "\n\n"
        f"--- BEGIN {HOUSE_GUIDELINE.name} (excerpt) ---\n"
        + "\n\n".join(picked) + "\n"
        f"--- END {HOUSE_GUIDELINE.name} ---"
    )


KO_SOURCE_AUDIT_INSTRUCTIONS = """Read the complete Korean mathematics post below during this polishing run. This is a read-only triage task: never rewrite the post and never discuss the English translation.

Return only high-confidence candidates in either category:
- ERROR: a likely factual or mathematical error, wrong index/operator/direction, missing prime or hypothesis, broken LaTeX that cannot render, a typo that garbles the mathematical meaning, or contradiction between a formula and its surrounding prose.
- EXPLANATION: a specific place where a necessary definition, hypothesis, logical step, or clarification is missing enough to make the argument genuinely unclear or unsupported.

@@SCOPE@@

Do not report style preferences, optional enrichment, mere brevity, alternative conventions, or speculative concerns. Quote the exact Korean locus. Suggest the smallest concrete Korean fix, but do not apply it.

@@HOUSE@@

Output plain-text blocks and nothing else, one block per candidate:

<<<FINDING
KIND: ERROR or EXPLANATION
QUOTE:
exact Korean quote, copied character for character from the post
ISSUE:
short reason
FIX:
minimal Korean correction or addition
>>>END

Copy quotes and LaTeX exactly as they appear in the post, with every `$` and single backslashes; escape nothing. If there is no candidate, output only NO FINDINGS.

Korean post:
--- KO POST ---
@@KO_POST@@
--- END KO POST ---"""


# ---------------------------------------------------------------------------
# Translator invocation
# ---------------------------------------------------------------------------

_FENCE_RE     = re.compile(r"^\s*```(?:markdown|md)?\s*\n|\n```\s*$", re.MULTILINE)


def _parse_json_object(out: str) -> dict:
    """모델이 낸 JSON 을 관대하게 파싱한다.

    `_FENCE_RE` 는 ```markdown / ```md / bare ``` 만 벗기므로 ```json 은 그대로 남아
    파싱이 터졌다. 여기서는 **어떤 언어 태그든** 벗겨내고, 그래도 안 되면 첫 `{` 부터
    마지막 `}` 까지를 떼어 다시 시도한다 (모델이 앞뒤로 군말을 붙인 경우).

    본문 경로에는 쓰지 않는다 — 본문은 코드블럭으로 시작·끝날 수 있어서 펜스를 넓게
    벗기면 진짜 코드블럭을 먹는다.
    """
    t = out.strip()
    t = re.sub(r"\A```[A-Za-z0-9_+-]*[ \t]*\n", "", t)
    t = re.sub(r"\n```[ \t]*\Z", "", t).strip()
    # A model may put a single LaTeX backslash in otherwise valid JSON.  For
    # example, raw `\times` silently decodes as a tab plus "imes".  Protect
    # single backslashes only inside math spans before json.loads; ordinary JSON
    # escapes outside math keep their usual meaning.
    def protect_math(m: re.Match) -> str:
        return re.sub(r'(?<!\\)\\(?![\\"])', r'\\\\', m.group(0))

    t = re.sub(r"\$\$.*?\$\$|\$[^$\n]*\$", protect_math, t, flags=re.DOTALL)
    try:
        return json.loads(t)
    except json.JSONDecodeError:
        i, j = t.find("{"), t.rfind("}")
        if i == -1 or j <= i:
            raise
        return json.loads(t[i:j + 1])

_MATH_BLOCK_RE = re.compile(r"\$\$.*?\$\$", re.DOTALL)
_KO_PATH_RE    = re.compile(r"/ko/[A-Za-z0-9_\-/]+")


# ---------------------------------------------------------------------------
# Theorem-box syntax (fenced `:::` + residual Style-A HTML)
# ---------------------------------------------------------------------------
# The source markdown now carries pandoc-style `::: <label>` theorem boxes,
# which a Jekyll :pre_render plugin (_plugins/fenced_theorem_blocks.rb) expands
# to the old Style-A HTML (<div class>/<ins id>/<details class="proof">) at
# build time. The migration converted only the byte-exact-invertible blocks;
# ~167 non-canonical blocks across the Math corpus were intentionally LEFT as
# raw Style-A HTML. So the source is a MIX of both forms and the worker must
# handle their UNION.
#
# Anchor id derivation:
#   ::: 정리 2 (name)  / ::: Theorem 2 (name)   -> derived id thm2  (kind+number)
#   ::: misc <label> {#conj4}                   -> explicit id conj4
#   ::: 증명 | ::: Proof | ::: 증명 (정리 4)      -> proof: NO id
#   <ins id="def9">**정의 9**</ins> …            -> residual raw HTML: id def9
# Fence-/raw-aware: a `:::` or `<ins>` inside ``` code fences or {% raw %} blocks
# is ignored, exactly as the plugin ignores it.

# 박스 어휘의 단일 출처 = _data/theorem_vocab.yml.
# 플러그인 KIND_MAP 과 같은 파일에서 파생하므로 새 종류를 더해도 여기는 무변경.
_VOCAB = yaml.safe_load(
    (BLOG_ROOT / "_data" / "theorem_vocab.yml").read_text(encoding="utf-8"))

_KIND_PREFIX = {k["ko"]: k["prefix"] for k in _VOCAB["kinds"]} \
             | {k["en"]: k["prefix"] for k in _VOCAB["kinds"]}
_KIND_ALT = "|".join(re.escape(k) for k in sorted(_KIND_PREFIX, key=lambda s: -len(s)))
_DERIVED_LABEL_RE = re.compile(r"^(" + _KIND_ALT + r")[ \t]+(\d+)")
_MISC_LABEL_RE    = re.compile(r"^misc[ \t]+(.+?)[ \t]*\{#([^}]+)\}[ \t]*$")

# Opener carrying a label (bare closing `:::` has no label and won't match).
_FENCE_LABEL_RE     = re.compile(r"^:::[ \t]+(.+?)[ \t]*$")
_INS_LINE_RE        = re.compile(r'<ins\s+id="([^"]+)"')      # residual Style-A HTML
_CODEFENCE_OPEN_RE  = re.compile(r"^ {0,3}(`{3,}|~{3,})")
_CODEFENCE_CLOSE_RE = re.compile(r"^ {0,3}(`{3,}|~{3,})[ \t]*$")
_RAW_OPEN_RE        = re.compile(r"^\s*\{%\s*raw\s*%\}\s*$")
_RAW_CLOSE_RE       = re.compile(r"^\s*\{%\s*endraw\s*%\}\s*$")
_HANGUL_RE          = re.compile(r"[가-힣]")


def _fenced_block_id(label: str) -> Optional[str]:
    """Anchor id for a `::: ` opener label, mirroring the plugin's derivation.

    Returns the id for box blocks (a misc block's explicit `{#id}`, or a derived
    box's kind→prefix + number), or None for proof blocks and anything the
    plugin would not recognize (those carry no anchor id)."""
    m = _MISC_LABEL_RE.match(label)
    if m:
        return m.group(2)
    m = _DERIVED_LABEL_RE.match(label)
    if m:
        return _KIND_PREFIX[m.group(1)] + m.group(2)
    return None


def _iter_source_lines(text: str):
    """Yield (line_index, line) for every line OUTSIDE ``` code fences and
    {% raw %} blocks — the plugin's exact fence-/raw-aware scan. Fence/raw
    delimiter lines and everything between them are skipped."""
    in_fence = in_raw = False
    fchar = ""
    flen = 0
    for idx, line in enumerate(text.split("\n")):
        if in_raw:
            if _RAW_CLOSE_RE.match(line):
                in_raw = False
            continue
        if not in_fence and _RAW_OPEN_RE.match(line):
            in_raw = True
            continue
        if in_fence:
            mc = _CODEFENCE_CLOSE_RE.match(line)
            if mc and mc.group(1)[0] == fchar and len(mc.group(1)) >= flen:
                in_fence = False
            continue
        mo = _CODEFENCE_OPEN_RE.match(line)
        if mo:
            in_fence = True
            fchar = mo.group(1)[0]
            flen = len(mo.group(1))
            continue
        yield idx, line


def _iter_fence_openers(text: str):
    """Yield (line_index, label) for each `::: <label>` opener OUTSIDE fences/raw.
    The bare closing `:::` has no label and is not yielded."""
    for idx, line in _iter_source_lines(text):
        m = _FENCE_LABEL_RE.match(line)
        if m:
            yield idx, m.group(1)


def _box_anchors(text: str) -> list:
    """[(id, line_index), ...] for every theorem-box anchor in document order:
    a `:::` box opener (derived/misc) OR a residual raw `<ins id>` line. Both
    forms coexist in the source (see module note). Proof openers carry no id and
    are skipped, so a proof folds into the preceding box's region — the same
    alignment the old <ins>-only split had (a proof <details> held no <ins id>).
    """
    out = []
    for idx, line in _iter_source_lines(text):
        m = _FENCE_LABEL_RE.match(line)
        if m:
            bid = _fenced_block_id(m.group(1))
            if bid is not None:
                out.append((bid, idx))
            continue
        mi = _INS_LINE_RE.search(line)
        if mi:
            out.append((mi.group(1), idx))
    return out


def _box_ids(text: str) -> set:
    """Set of theorem-box anchor ids in text (fenced-derived ∪ residual <ins id>).
    Equals the <ins id> set the plugin ultimately emits."""
    return {bid for bid, _ln in _box_anchors(text)}


def _fenced_residual_ko_labels(text: str) -> list:
    """`:::` openers whose label still contains Korean text — an untranslated
    label the id-set check cannot catch (a KO opener and its EN form derive the
    SAME id) and label_audit misses (it only scans **bold**/§/⁋/headers/
    <summary>, not `:::` openers). A correctly translated EN opener never
    contains Hangul, so a Hangul scan of the opener label is precise. (Residual
    KO in raw `<ins>**정의 N**</ins>` HTML is already caught by label_audit's
    **bold** rule.) Fence-/raw-aware."""
    return [
        f"line {idx + 1}: untranslated KO text in fenced opener {label!r}"
        for idx, label in _iter_fence_openers(text)
        if _HANGUL_RE.search(label)
    ]


def _body_after_frontmatter(text: str) -> str:
    m = _FRONTMATTER_RE.match(text)
    return text[m.end():] if m else text


def _fm_top_keys(text: str) -> set[str]:
    m = _FRONTMATTER_RE.match(text)
    if not m:
        return set()
    keys: set[str] = set()
    for line in m.group(1).splitlines():
        if not line or line[0] in (" ", "\t", "#", "-"):
            continue
        if ":" in line:
            keys.add(line.split(":", 1)[0].strip())
    return keys


def _strip_math_and_glosses(body: str) -> str:
    """한글 잔류를 세기 전에 수식 span 과 `<sub>` 병기를 걷어낸다.

    수식 안의 `\\text{한글}` 과 병기용 gloss 는 정상적인 한글이므로 세면 안 된다.
    참고문헌 블록(한국어 서지를 인용할 수 있다)은 호출자가 이미 제외한다.
    """
    prose = re.sub(r"<sub>.*?</sub>", "", body, flags=re.DOTALL)
    prose = re.sub(r"\$\$.*?\$\$", "", prose, flags=re.DOTALL)
    return re.sub(r"\$[^$\n]*\$", "", prose)


def validate_translation(
    translated: str,
    *,
    ko_content: str,
    reason: str,
    en_current: Optional[str],
    warnings: Optional[list] = None,
) -> Optional[str]:
    """Return None on success, error string on hard failure.

    `warnings`, if provided, is appended with non-blocking issues (logged + notified
    by caller, but the translation is still accepted).
    """
    if warnings is None:
        warnings = []

    if not _FRONTMATTER_RE.match(translated):
        return "frontmatter missing or malformed (no enclosing --- block)"

    # Truncation: output body must be >= 60% of both KO and the pre-polish EN.
    # The old 85%-of-EN floor rejected valid repairs whenever the EN had invented
    # substantial prose. Structural/math gates below still catch mid-document
    # truncation, while this conservative floor permits unsupported additions to
    # be removed.
    out_body = _body_after_frontmatter(translated).strip()
    ko_body  = _body_after_frontmatter(ko_content).strip()
    if ko_body and len(out_body) < TRUNCATION_RATIO * len(ko_body):
        return (
            f"output body {len(out_body)}c < {TRUNCATION_RATIO:.0%} of ko "
            f"{len(ko_body)}c — truncation suspected"
        )
    if reason == "polish" and en_current:
        en_body = _body_after_frontmatter(en_current).strip()
        if en_body and len(out_body) < TRUNCATION_RATIO * len(en_body):
            return (
                f"polish output body {len(out_body)}c < "
                f"{TRUNCATION_RATIO:.0%} of en_current "
                f"{len(en_body)}c — polish truncation suspected"
            )

    # References: the engine never sees the block (extract/reattach in
    # translate()), so EN entries must be byte-identical to KO's. A mismatch
    # means another path (incremental drift, manual EN edit) altered or
    # invented entries.
    _, ko_refs_blk = extract_refs_block(_body_after_frontmatter(ko_content).strip())
    en_wo_refs, en_refs_blk = extract_refs_block(out_body)

    # 한글 잔류 검사가 참고문헌 대조보다 먼저다. 엔진이 번역 대신 KO 를 인용한
    # 대역 워크시트를 내놓으면 참고문헌 마커도 함께 망가지는데, 참고문헌 검사가
    # 먼저 return 하면 "참고문헌 없음"이라는 지엽적인 이름으로 보고되어 진짜
    # 실패(번역이 아예 안 됨)를 가린다.
    prose = _strip_math_and_glosses(en_wo_refs)
    hangul = re.findall(r"[가-힣]", prose)
    if len(hangul) > HANGUL_RESIDUE_MAX:
        sample = "".join(hangul[:20])
        return (
            f"{len(hangul)} Hangul chars in body (max {HANGUL_RESIDUE_MAX}) — "
            f"untranslated prose suspected, e.g. {sample!r}"
        )

    if en_refs_blk is not None and ko_refs_blk is None:
        return "references section present in EN but absent in KO — invented references"
    if ko_refs_blk is not None and en_refs_blk is None:
        return "references section missing in EN (present in KO)"
    if ko_refs_blk and en_refs_blk:
        ko_entries = ko_refs_blk.split("\n", 1)[1]
        en_entries = en_refs_blk.split("\n", 1)[1]
        if ko_entries != en_entries:
            return "references entries differ from KO source"

    # Residual Korean prose: a lazy engine can pass every structural gate below
    # by returning the KO body near-verbatim (headings/labels translated, prose
    # copied — the copy has identical math profile, box ids, and length, and the
    # worker's own post-processing anglicizes labels and /ko/ paths, so nothing
    # structural is left to fail). The hard-fail threshold is checked above,
    # before the references comparison; what remains here is the sub-threshold
    # warning.
    if hangul:
        # Sub-threshold residue is accepted (may be a legitimate bibliography
        # entry or Korean-terminology mention) but always surfaced for human
        # review — warnings containing "Hangul" bypass the verdict-safe
        # telegram suppression and set needs_review on the state entry.
        sample = "".join(hangul[:20])
        warnings.append(
            f"{len(hangul)} Hangul chars in body (≤{HANGUL_RESIDUE_MAX}, "
            f"needs review) — e.g. {sample!r}"
        )

    # Korean anchors on /en/ links: the KO source's section anchors are Hangul
    # slugs; the mechanical /ko/→/en/ rewrite keeps them, but EN pages have
    # English heading slugs, so the anchor 404s. The correct EN slug needs the
    # target page, which the engine cannot see — warn (telegram) instead of
    # failing, and fix by hand.
    ko_anchors = re.findall(r"\]\(/en/[^)\s#]*#[^)\s]*[가-힣][^)\s]*\)", out_body)
    if ko_anchors:
        warnings.append(
            f"{len(ko_anchors)} Hangul anchor(s) on /en/ links, "
            f"e.g. {ko_anchors[0]!r}"
        )

    # Math block count: WARN ONLY. Strip <sub>...</sub> first (bilingual glosses
    # are dropped per translation rules, which legitimately reduces the count).
    # False positives (rephrasings that merge/split blocks) are common enough that
    # a hard fail wastes a whole day per file; we log + notify instead.
    _SUB_RE = re.compile(r"<sub>.*?</sub>", re.DOTALL)
    # 수식 구분자 프로필: (디스플레이 `$$...$$` 수, 인라인 `$...$` 수). 수식 내용은
    # verbatim 보존이 원칙이므로 KO 와 EN 이 정확히 같아야 한다. 어긋나면 모델이 구분자를
    # 바꾼 것이다 — 특히 디스플레이를 인라인으로 낮추면 가운데 정렬 수식이 문장 속으로
    # 들어가 버린다. (`<sub>` 한영병기는 ko/en 이 서로 다르므로 빼고 센다.)
    ko_math = math_profile(_SUB_RE.sub("", ko_content))
    en_math = math_profile(_SUB_RE.sub("", translated))
    if ko_math != en_math:
        warnings.append(
            f"math block count mismatch: ko=display {ko_math[0]}/inline {ko_math[1]}, "
            f"en=display {en_math[0]}/inline {en_math[1]}"
        )

    # Theorem-box anchor ids must match the KO source exactly. Ids come from the
    # `:::` openers (kind→prefix + number for derived boxes, the explicit `{#id}`
    # for misc boxes — the same derivation the pre_render plugin uses to emit
    # <ins id>) UNIONed with any residual raw `<ins id>` HTML the migration left
    # un-converted. Proof openers carry no id.
    ko_ids = _box_ids(ko_content)
    en_ids = _box_ids(translated)
    if ko_ids != en_ids:
        missing = sorted(ko_ids - en_ids)
        extra   = sorted(en_ids - ko_ids)
        return f"fenced box id mismatch: missing={missing} extra={extra}"

    # An untranslated KO label left on a `:::` opener slips past BOTH the id
    # check (a KO opener and its EN form derive the same id) and label_audit
    # (which never looks at `:::` openers), so check it directly.
    residual_fenced = _fenced_residual_ko_labels(translated)
    if residual_fenced:
        more = f" (+{len(residual_fenced)-1} more)" if len(residual_fenced) > 1 else ""
        return f"untranslated fenced label — {residual_fenced[0]}{more}"

    # No /ko/ paths in body (must all be /en/)
    body = _body_after_frontmatter(translated)
    ko_paths = _KO_PATH_RE.findall(body)
    if ko_paths:
        return f"{len(ko_paths)} /ko/ path(s) in body, e.g. {ko_paths[0]!r}"

    # Residual KO labels (delegated to label_normalize.audit_text)
    label_issues = label_audit(translated)
    if label_issues:
        more = f" (+{len(label_issues)-1} more)" if len(label_issues) > 1 else ""
        return f"residual KO label — {label_issues[0]}{more}"

    # Frontmatter keys: ko ⊆ en (EN may add translation provenance fields).
    # _KO_ONLY_KEYS are deliberately stripped by
    # _compose_en_frontmatter, so they must be exempt here — otherwise every
    # translation of a drift-flagged post fails validation and the worker
    # re-translates it forever (this is exactly what happened on 2026-07-12).
    ko_keys = _fm_top_keys(ko_content) - set(_KO_ONLY_KEYS)
    en_keys = _fm_top_keys(translated)
    missing_keys = ko_keys - en_keys
    if missing_keys:
        return f"frontmatter keys dropped: {sorted(missing_keys)}"

    return None


def call_translator(prompt: str, *, thinking: bool = False,
                    agent_file: Optional[str] = None,
                    mcp_config_file: Optional[str] = None) -> str:
    """Run the configured headless translator and return only its response.

    Antigravity runs the default agent with every tool denied for the session
    and the blog-translator agent file's instructions in front of the prompt
    (no ``--agent``: custom agents draw 4x quota since agy 1.5.17; see
    scripts/lib/agy_headless.py). Its JSON
    envelope gives us an explicit terminal status while keeping diagnostics off
    the Markdown response. Kimi's old stdin protocol remains available for a
    deliberate rollback; its optional no-tools files are retained for that path.
    """
    if TRANSLATOR_BACKEND == "glm":
        # claudeglm -p: 헤드리스 단발. 도구는 안 준다 (allowedTools 미지정 =
        # 전부 거부) — 위의 Kimi agentic-loop 폭주와 같은 사고를 원천 차단.
        # thinking/agent_file/mcp_config_file 은 kimi 전용이라 무시된다.
        args = [GLM_BIN, "-p", "--output-format", "text"]
        stdin_text = prompt
    elif TRANSLATOR_BACKEND == "kimi":
        args = [KIMI_BIN, "--quiet", "--print", "--final-message-only",
                "--thinking" if thinking else "--no-thinking"]
        if agent_file is not None:
            args += ["--agent-file", agent_file]
        if mcp_config_file is not None:
            args += ["--mcp-config-file", mcp_config_file]
        stdin_text = prompt
    elif TRANSLATOR_BACKEND == "antigravity":
        api_out = call_gemini_api(prompt)
        if api_out is not None:
            return _clean_translator_output(api_out)
        # 첫 user 메시지의 리터럴 `[cron]` 은 세션 리퍼(reap-claude-sessions.py)가
        # agy 대화 db 를 봇 대화로 알아보는 표지다 — cron_prompt 가 맨 앞에 붙인다.
        args = [AGY_BIN, "--print", agy_headless.cron_prompt(prompt, AGY_AGENT_FILE),
                *(["--model", AGY_MODEL] if AGY_MODEL else ["--effort", AGY_EFFORT]),
                *agy_headless.no_tools_args(),
                "--output-format", "json",
                "--disable-slash-commands",
                "--print-timeout", "60m"]
        stdin_text = None
    else:
        raise RuntimeError(f"unknown TRANSLATOR_BACKEND={TRANSLATOR_BACKEND!r}")

    run_kwargs = dict(capture_output=True, text=True,
                      timeout=TRANSLATOR_TIMEOUT_SEC, cwd="/tmp")
    if stdin_text is None:
        run_kwargs["stdin"] = subprocess.DEVNULL
    else:
        run_kwargs["input"] = stdin_text
    proc = subprocess.run(args, **run_kwargs)
    if proc.returncode != 0:
        raise RuntimeError(
            f"{Path(args[0]).name} CLI exited {proc.returncode}: "
            f"stderr={proc.stderr.strip()[:500]!r}"
        )
    out = proc.stdout
    if TRANSLATOR_BACKEND == "antigravity":
        try:
            envelope = json.loads(out)
        except json.JSONDecodeError as e:
            raise RuntimeError(f"agy returned invalid JSON: {e}: {out[:300]!r}") from e
        if envelope.get("status") != "SUCCESS":
            raise RuntimeError(
                f"agy status={envelope.get('status')!r}: "
                f"{str(envelope.get('error', ''))[:500]}"
            )
        out = str(envelope.get("response", ""))
    if not out.strip():
        raise RuntimeError(f"{Path(args[0]).name} returned empty output; "
                           f"stderr={proc.stderr.strip()[:500]!r}")
    return _clean_translator_output(out)


_gemini_api_announced = False


def call_gemini_api(prompt: str) -> Optional[str]:
    """gemini-credit 가 api 경로를 고르면 Gemini API 로 부른다. 아니면·실패하면 None.

    로그는 실행당 첫 API 호출 한 줄과 agy 로 넘어간 줄만 남긴다 — 큰 글은 조각마다
    부르므로 호출마다 찍으면 로그가 덮인다. gemini-credit 의 stderr 는 한 줄 분류라
    그대로 실어도 대시보드 오류 스캔에 안 걸린다.
    """
    global _gemini_api_announced
    if not Path(GEMINI_CREDIT_BIN).exists():
        return None
    try:
        p = subprocess.run([GEMINI_CREDIT_BIN, "route", "--json"],
                           capture_output=True, text=True, timeout=60)
        route = json.loads(p.stdout or "{}")
    except (OSError, subprocess.SubprocessError, ValueError):
        return None
    if route.get("route") != "api":
        return None
    try:
        p = subprocess.run(
            [GEMINI_CREDIT_BIN, "generate", "--model", GEMINI_API_MODEL,
             "--thinking", AGY_EFFORT, "--system-file", str(AGY_AGENT_FILE),
             "--by", Path(sys.argv[0]).stem or "translate_worker",
             "--timeout", str(TRANSLATOR_TIMEOUT_SEC)],
            input=prompt, capture_output=True, text=True,
            timeout=TRANSLATOR_TIMEOUT_SEC + 60)
    except (OSError, subprocess.SubprocessError) as e:
        log(f"GEMINI-API: 호출이 끝나지 않음 ({type(e).__name__}) — agy 로 넘어감")
        return None
    if p.returncode == 0 and p.stdout.strip():
        if not _gemini_api_announced:
            _gemini_api_announced = True
            log(f"GEMINI-API: {GEMINI_API_MODEL} 로 부름 ({route.get('reason')})")
        return p.stdout
    first = (p.stderr.strip().splitlines() or [""])[0][:120]
    log(f"GEMINI-API: rc={p.returncode} ({first}) — agy 로 넘어감")
    return None


def _clean_translator_output(out: str) -> str:
    # Defensive: strip code fences if the translator wrapped output
    out = _FENCE_RE.sub("", out).strip() + "\n"
    # Defensive: a model may output `---title: ...` with no newline
    # after the opening triple-dash. _FRONTMATTER_RE (and the rest of the
    # pipeline) then silently no-ops, leaving the EN file with corrupt
    # frontmatter. Normalize here.
    if out.startswith("---") and len(out) > 3 and out[3] != "\n":
        out = "---\n" + out[3:]
    return out


def _group_regions(regions, max_chars: int) -> list:
    """연속한 region 들을 max_chars 이하의 조각으로 묶는다.

    region 은 본문의 연속된 slice 이므로 한 묶음 안의 텍스트를 이어 붙이면 원문이
    그대로 나온다. 혼자서 max_chars 를 넘는 region 은 쪼개지 않고 그대로 한 조각이
    된다 — 정리 박스 하나를 두 호출에 걸쳐 자르면 `:::` 짝이 깨진다.
    """
    batches: list = []
    cur: list = []
    cur_len = 0
    for _rid, text in regions:
        if cur and cur_len + len(text) > max_chars:
            batches.append("".join(cur))
            cur, cur_len = [], 0
        cur.append(text)
        cur_len += len(text)
    if cur:
        batches.append("".join(cur))
    return [b for b in batches if b.strip()]


def translate_body_chunked(ko_body: str) -> Tuple[str, int]:
    """큰 본문을 조각내어 번역하고 이어 붙인다. 반환은 (EN 본문, 프롬프트 총 길이)."""
    batches = _group_regions(_split_regions(ko_body), MAX_CHUNK_CHARS)
    outs: list = []
    prompt_chars = 0
    log(f"chunked translation: ko body {len(ko_body)}c → {len(batches)} chunk(s)")
    for i, chunk in enumerate(batches, start=1):
        prompt = build_chunk_prompt(chunk, i, len(batches))
        prompt_chars += len(prompt)
        log(f"  chunk {i}/{len(batches)}: ko {len(chunk)}c")
        outs.append(call_translator(prompt).strip())
    return "\n\n".join(o for o in outs if o) + "\n", prompt_chars


def _group_region_pairs(ko_regions, en_regions, max_chars: int):
    """KO/EN region 을 box id 로 짝지어 max_chars 이하의 (ko, en) 쌍으로 묶는다.

    id 열이 어긋나면 None 을 돌려 통짜 폴리싱으로 넘긴다 — 짝이 안 맞는 조각을
    보내면 엔진이 대응 없는 쪽을 지어내거나 지운다. lint_structure 를 통과한
    글은 박스 수가 같으므로 정상 경로에서는 어긋나지 않는다.
    """
    ko_ids = [rid for rid, _ in ko_regions]
    if ko_ids != [rid for rid, _ in en_regions]:
        return None
    en_map = dict(en_regions)
    batches: list = []
    cur_ko: list = []
    cur_en: list = []
    cur_len = 0
    for rid, ko_text in ko_regions:
        en_text = en_map[rid]
        # 폴리싱의 출력은 EN 이므로 둘 중 긴 쪽으로 묶는다. KO 만 보면 영어가
        # 더 긴 조각에서 출력 한도에 걸린다.
        span = max(len(ko_text), len(en_text))
        if cur_ko and cur_len + span > max_chars:
            batches.append(("".join(cur_ko), "".join(cur_en)))
            cur_ko, cur_en, cur_len = [], [], 0
        cur_ko.append(ko_text)
        cur_en.append(en_text)
        cur_len += span
    if cur_ko:
        batches.append(("".join(cur_ko), "".join(cur_en)))
    return [(k, e) for k, e in batches if k.strip()]


_POLISH_CHUNK_NOTE = """# Fragment mode

The KO and EN texts below are fragment {idx} of {total} of one post, cut at the
same theorem-box boundaries so the two sides correspond to each other.

- The fragment may begin or end mid-section. That is expected. Do not add an
  introduction, a recap, a transition, or a closing sentence, and do not
  mention the split.
- Keep every label number exactly as it appears; numbering continues across
  fragments and you cannot see the others.
- Repair only this fragment. Do not pull in material that belongs to another
  fragment, and do not drop a paragraph because its context is not visible."""


def build_polish_chunk_prompt(ko_chunk: str, en_chunk: str,
                              idx: int, total: int) -> str:
    return (POLISH_INSTRUCTIONS + "\n\n"
            + _POLISH_CHUNK_NOTE.format(idx=idx, total=total)
            + "\n\n--- KO BODY ---\n" + ko_chunk + "\n--- END KO BODY ---\n"
            + "\n--- EN BODY ---\n"   + en_chunk + "\n--- END EN BODY ---\n")


def polish_body_chunked(ko_body: str, en_body: str) -> Optional[Tuple[str, int]]:
    """대조 폴리싱을 조각 단위로 돌린다. 반환은 (EN 본문, 프롬프트 총 길이).

    KO/EN 의 box anchor 열이 어긋나면 None 을 돌려 호출부가 통짜로 되돌아가게
    한다.
    """
    pairs = _group_region_pairs(_split_regions(ko_body), _split_regions(en_body),
                                MAX_CHUNK_CHARS)
    if pairs is None:
        log("chunked polish: KO/EN box anchor 열 불일치 — 통짜 폴리싱으로")
        return None
    outs: list = []
    prompt_chars = 0
    log(f"chunked polish: ko body {len(ko_body)}c → {len(pairs)} chunk(s)")
    for i, (ko_chunk, en_chunk) in enumerate(pairs, start=1):
        prompt = build_polish_chunk_prompt(ko_chunk, en_chunk, i, len(pairs))
        prompt_chars += len(prompt)
        log(f"  chunk {i}/{len(pairs)}: ko {len(ko_chunk)}c en {len(en_chunk)}c")
        outs.append(call_translator(prompt).strip())
    return "\n\n".join(o for o in outs if o) + "\n", prompt_chars


def translate(
    ko_path: Path,
    translated_at_iso: str,
    *,
    reason: str,
    en_path: Optional[Path] = None,
    warnings: Optional[list] = None,
) -> Tuple[str, int, int]:
    """Translate or polish a KO post into EN.

    Pipeline:
      1. Split KO into frontmatter + body.
      2. Determine EN title/excerpt/description:
         - translate: a small translator call on KO frontmatter values.
         - polish: contrast every current EN value with KO and repair unsupported
           or missing content, using KO as the sole semantic authority.
      3. Body translation/polish: main translator call. Output is body only — no
         frontmatter handling on the LLM side.
      4. Body post-processing: label_fix, strip residual <sub>, mechanical
         /ko/ → /en/ (the validator no longer hard-fails on /ko/ residue;
         we just normalise it).
      5. Compose EN frontmatter deterministically from KO frontmatter
         (permalink /ko/→/en/, sidebar.nav -ko→-en, translated fields, meta).
      6. Validate the assembled output (math count, fenced box ids, label residue).
    """
    ko_content = ko_path.read_text(encoding="utf-8")
    ko_fm_text, ko_body = _split_fm_block(ko_content)

    en_current: Optional[str] = None
    en_current_fm_text, en_current_body = "", ""
    if reason == "polish" and en_path is not None and en_path.exists():
        en_current = en_path.read_text(encoding="utf-8")
        en_current_fm_text, en_current_body = _split_fm_block(en_current)

    # ---- Step 1: title / excerpt / description ----
    en_fields: dict = {}
    ko_fields: dict = {}
    current_en_fields: dict = {}
    for key in _LLM_FRONTMATTER_FIELDS:
        ko_val = _extract_fm_scalar(ko_fm_text, key)
        if not ko_val:  # missing or empty in KO → skip the field entirely
            continue
        ko_fields[key] = ko_val
        if reason == "polish" and en_current_fm_text:
            existing = _extract_fm_scalar(en_current_fm_text, key)
            if existing:
                current_en_fields[key] = existing
    if reason == "polish":
        en_fields.update(_polish_fm_fields(ko_fields, current_en_fields))
    elif ko_fields:
        en_fields.update(_translate_fm_fields(ko_fields))

    # ---- Step 2: body translation / polish ----
    # 참고문헌 격리: 엔진에는 sentinel만 보내고 KO 블록을 verbatim 재부착한다.
    ko_body, ko_refs = extract_refs_block(ko_body)
    if reason == "polish" and en_current_body.strip():
        en_current_body, _ = extract_refs_block(en_current_body)
        chunked = (polish_body_chunked(ko_body, en_current_body)
                   if max(len(ko_body), len(en_current_body)) > FULL_CHUNK_THRESHOLD
                   else None)
        if chunked is not None:
            en_body, prompt_chars = chunked
        else:
            prompt = build_polish_prompt(ko_body, en_current_body)
            en_body = call_translator(prompt)
            prompt_chars = len(prompt)
    elif len(ko_body) > FULL_CHUNK_THRESHOLD:
        en_body, prompt_chars = translate_body_chunked(ko_body)
    else:
        prompt = build_prompt(ko_body)
        en_body = call_translator(prompt)
        prompt_chars = len(prompt)
    engine_out = en_body                         # 검증 실패 시 덤프용 원본

    # ---- Step 3: body post-processing ----
    en_body, _n_fixed = label_fix(en_body)
    en_body = re.sub(r"<sub>[^<]*?</sub>", "", en_body)
    # <em-ko>(및 오타 <em_ko>)는 KO 전용 한국어 강조 태그 — EN에는 plain 강조로
    # 치환한다 (2026-07-21 룰링; md_lint가 en/ 신설을 경고).
    en_body = re.sub(r"<em[-_]ko>(.*?)</em[-_]ko>", r"*\1*", en_body, flags=re.DOTALL)
    # Mechanical /ko/ → /en/ for any cross-refs the LLM forgot to convert.
    # Blanket substring replacement; the math blog body never has legitimate
    # `/ko/` in prose or code, so we don't need a guarded regex.
    en_body = en_body.replace("/ko/", "/en/")
    en_body, lid_notes = enforce_lid_integrity(en_body, ko_body)
    for note in lid_notes:
        log(f"lid: {note} — 떼어냄")
    # 수식 구분자는 더 이상 정규화하지 않는다. 2026-07-13 부터 인라인은 표준 `$...$`,
    # 디스플레이는 `$$...$$` 이므로, 모델이 원래 내던 출력이 곧 정답이다. 남은 위험
    # (KO 의 디스플레이를 인라인으로 낮추는 것) 은 validate_translation 의 KO/EN
    # 수식 프로필 대조가 잡는다. 자세한 배경은 math_delimiters.py 참고.
    en_body = reattach_refs_block(en_body, ko_refs)

    # ---- Step 4: compose final EN file ----
    polished_at_iso = translated_at_iso if reason == "polish" else None
    source_translated_at = translated_at_iso
    source_tag = TRANSLATION_SOURCE_TAG
    if reason == "polish" and en_path is not None:
        old_meta = en_translation_meta(en_path)
        source_translated_at = old_meta.get("translated_at") or translated_at_iso
        old_source = old_meta.get("translation_source")
        if old_source in TRANSLATION_SOURCE_TAGS:
            source_tag = old_source
    en_fm = _compose_en_frontmatter(
        ko_fm_text, en_fields,
        translated_at_iso=source_translated_at,
        polished_at_iso=polished_at_iso,
        translation_source_tag=source_tag,
        polish_source_tag=(TRANSLATION_POLISH_SOURCE_TAG
                           if reason == "polish" else None),
    )
    translated = f"---\n{en_fm}---\n{en_body.lstrip(chr(10))}"

    # ---- Step 5: validate assembled output ----
    err = validate_translation(
        translated, ko_content=ko_content, reason=reason,
        en_current=en_current, warnings=warnings,
    )
    if err:
        dump_failure(ko_path, err, engine_out=engine_out, assembled=translated)
        raise RuntimeError(f"validation failed: {err}")
    return translated, prompt_chars, len(translated)


NOTIFY_BIN = shutil.which("notify") or str(Path.home() / ".local/bin/notify")


def _notify(subject: str, body: str, level: str = "active", digest: bool = False) -> None:
    """Best-effort 알림. 실패해도 로그만 남기고 번역은 계속한다.

    벤더는 shim(~/.local/bin/notify) 안에만 있다. 여기서 아는 것은 서명뿐이다.
    digest=True 는 shim 의 하루 요약(매일 08:30)으로 미룬다 — 검토 지적처럼 사람이
    보긴 해야 하지만 급하지 않은 것. 번역 실패(EN 발행 정지)와 검토 단계의 원문 수정
    (계약 위반)은 즉시 보낸다. (2026-10-31 사용자 결정)
    """
    try:
        r = subprocess.run(
            [NOTIFY_BIN, "-s", subject, "-b", body, "-g", "blog/worker", "-l", level,
             *(["--digest"] if digest else [])],
            check=False, timeout=20, capture_output=True, text=True,
        )
        if r.returncode != 0:
            log(f"notify failed rc={r.returncode}: {r.stderr.strip()[:300]!r}")
    except Exception as e:
        log(f"notify exception: {e!r}")


def record_failure(state: dict, key: str, error: str) -> None:
    """번역 실패를 state 에 남기고, 쿨다운을 지켜 텔레그램으로 알린다.

    엔트리를 통째로 갈아끼우지 않고 **덮어쓴다**. translated_at·en_path·
    verified_at·verify_* 는 그 글의 번역 이력이고 실패는 그 위에 얹히는 상태다.
    갈아끼우면 EN 파일은 그대로인데 이력만 사라져서, Phase 4 가 verified_at 이
    없어진 글을 다시 검증하고(haiku 헛돈) 대시보드·term-extract 가 이미 번역된
    글을 미번역으로 센다.

    실패 자체는 로그에만 남던 것을 알림까지 잇는다. 24 시간 백오프가 다음 글로
    넘겨 주기 때문에 큐는 안 막히지만, 엔진 쿼터가 소진되면 아무 EN 도 안 나가는
    상태가 알림 없이 며칠 이어진다 (2026-08-30 ~ 08-31 실측: 실패 10 회, 알림 0 통).
    """
    now = time.time()
    entry = dict(state["files"].get(key) or {})
    entry.update({"status": "failed", "last_attempt_ts": now, "error": error[:500]})
    state["files"][key] = entry

    notice = state.setdefault("failure_notice", {})
    notice["count"] = int(notice.get("count", 0)) + 1
    notice.setdefault("since", now)
    if now - notice.get("last_notified", 0) < FAIL_NOTIFY_COOLDOWN_SEC:
        return
    notice["last_notified"] = now
    since = datetime.fromtimestamp(notice["since"]).strftime("%m-%d %H:%M")
    _notify(
        "[translate-worker] 번역 실패",
        f"{key}\n연속 {notice['count']}회 (최초 {since})\n"
        f"{error[:300]}\n"
        f"실패한 글은 {FAIL_RETRY_AFTER_SEC // 3600}시간 뒤 자동 재시도한다.",
        level="timeSensitive",     # EN 발행이 멈춘 상태다 — 집중 모드를 뚫는다
    )


# ---------------------------------------------------------------------------
# Math-mismatch verification (Claude second opinion)
# ---------------------------------------------------------------------------

_SUB_STRIP_RE = re.compile(r"<sub>.*?</sub>", re.DOTALL)

# A KO/EN `$$`-count mismatch is almost always a `$$display$$`→`$inline$`
# downgrade (the LaTeX survives, only the delimiter changed) or a harmless
# merge/split — not lost content. We localize the real divergences mechanically
# and only ask Claude about the few regions where math genuinely went missing.
#
# Key fact: the LaTeX inside `$$...$$` is identical in KO and EN (math isn't
# translated). So a KO block "survives" iff its whitespace-normalized LaTeX
# appears anywhere in EN's math — display OR inline. Blocks that pass that check
# are benign by construction (no model needed); only blocks whose content is
# absent from EN entirely are suspect, and Claude sees just those `:::` box regions
# — and is never told about `$$`/counts, so it can't loop on counting.

_DISPLAY_RE = re.compile(r"\$\$(.*?)\$\$", re.DOTALL)
_INLINE_RE  = re.compile(r"\$([^$\n]+?)\$")
# 수식 스팬 하나 — 단일 출처 md_lint._MATH_SPAN_RE (파일 머리 import 참고).
# `$$...$$` 를 먼저 시도하므로 `$$` 를 single-$ 두 개로 쪼개지 않는다
# (kramdown 의 inline_math 파서와 같은 교대 순서). 그룹 구조도 동일:
# group(1)=display 본문, group(2)=inline 본문 — _span_tex 가 이에 의존한다.
_MATH_SPAN_RE = _md_lint._MATH_SPAN_RE


def _span_tex(m: "re.Match") -> str:
    """_MATH_SPAN_RE 매치에서 LaTeX 본문만 꺼낸다 (display 든 inline 이든)."""
    return m.group(1) if m.group(1) is not None else m.group(2)
_PREAMBLE   = "__preamble__"
_VERIFY_MAX_REGIONS = 12


def _norm_math(s: str) -> str:
    """Whitespace-insensitive key for matching LaTeX across KO/EN."""
    return re.sub(r"\s+", "", s)


def _en_math_inventory(en: str) -> set:
    """Every math fragment in EN — `$$display$$` AND `$inline$` (the downgrade
    target) — normalized, so we can ask 'does this KO block survive anywhere?'."""
    body = _SUB_STRIP_RE.sub("", en)
    disp = _DISPLAY_RE.findall(body)
    inline = _INLINE_RE.findall(_DISPLAY_RE.sub("", body))
    return {_norm_math(x) for x in (*disp, *inline)}


def _box_regions(text: str) -> dict:
    """id -> region text (its box-anchor line up to the next box anchor). Text
    before the first anchor is filed under _PREAMBLE."""
    lines = text.split("\n")
    anchors = _box_anchors(text)
    out = {}
    first = anchors[0][1] if anchors else len(lines)
    out[_PREAMBLE] = "\n".join(lines[:first])
    for i, (aid, ln) in enumerate(anchors):
        end = anchors[i + 1][1] if i + 1 < len(anchors) else len(lines)
        out[aid] = "\n".join(lines[ln:end])
    return out


def _locate_divergences(ko: str, en: str):
    """(benign_count, suspect_region_ids).

    benign_count — KO blocks missing from EN's `$$` sequence whose LaTeX still
                   survives somewhere in EN (pure `$$`→`$` downgrade / rephrase).
    suspect_ids  — ordered `:::` box ids (or _PREAMBLE) whose region holds a KO
                   block whose LaTeX is absent from EN entirely.

    `:::` box anchors are the alignment unit because their derived id is identical
    across KO/EN and survives the `$$`→`$` downgrade 1:1, whereas matched `$$`
    blocks go sparse exactly in the downgrade-heavy posts we care about (EN keeps
    ~20% of KO's `$$`), which misaligns any block-bracketed window."""
    ko_body, en_body = _SUB_STRIP_RE.sub("", ko), _SUB_STRIP_RE.sub("", en)
    # 디스플레이와 인라인을 **둘 다** 센다. 2026-07-13 부터 본문 수식의 90% 이상이
    # 인라인 `$...$` 이므로, 예전처럼 `$$` 블록만 훑으면 인라인 수식이 통째로
    # 사라져도 "0 differing block" 이라며 통과해 버린다.
    ko_iter = list(_MATH_SPAN_RE.finditer(ko_body))
    ko_blocks = [_norm_math(_span_tex(m)) for m in ko_iter]
    ko_lines = [ko_body.count("\n", 0, m.start()) for m in ko_iter]
    en_blocks = [_norm_math(_span_tex(m)) for m in _MATH_SPAN_RE.finditer(en_body)]
    inventory = _en_math_inventory(en)

    sm = difflib.SequenceMatcher(None, ko_blocks, en_blocks, autojunk=False)
    missing = []
    for tag, i1, i2, _j1, _j2 in sm.get_opcodes():
        if tag in ("delete", "replace"):
            missing.extend(range(i1, i2))

    anchors = _box_anchors(ko_body)

    def enclosing(line: int) -> str:
        cur = _PREAMBLE
        for aid, ln in anchors:
            if ln <= line:
                cur = aid
            else:
                break
        return cur

    benign = 0
    suspect_ids: list = []
    for idx in missing:
        if idx >= len(ko_blocks):
            continue
        if ko_blocks[idx] in inventory:
            benign += 1
            continue
        rid = enclosing(ko_lines[idx])
        if rid not in suspect_ids:
            suspect_ids.append(rid)
    return benign, suspect_ids


def _cap_region(text: str, limit: int = 4500) -> str:
    """Trim a region to ~limit chars, ending on a line boundary when possible.

    A truncation marker is appended so the semantic check never mistakes an
    end-truncated passage for dropped content (regions rarely exceed the cap;
    the marker only matters for the occasional very long proof)."""
    if len(text) <= limit:
        return text
    cut = text.rfind("\n", 0, limit)
    return text[: cut if cut > limit // 2 else limit] + "\n…[passage truncated here — ignore any apparent missing content past this point]"


def _finalize_verdict(out: str) -> str:
    """Keep only from the LAST `VERDICT:` line. Even in thinking mode the model
    can occasionally restate a first-impression verdict before its final one;
    main() parses the verdict with a MULTILINE `^VERDICT:` search that would
    otherwise latch onto the premature one. The last verdict is the decision."""
    starts = [m.start() for m in re.finditer(r"(?m)^VERDICT:", out)]
    return out[starts[-1]:] if starts else out


VERIFY_SEM_INSTRUCTIONS = """You compare passages from a Korean math blog post against their English translation, to catch any loss of meaning.

For each numbered pair below, decide whether the English conveys the SAME mathematical content as the Korean: is any statement, hypothesis, conclusion, definition, formula, or symbol dropped, added, or changed in meaning? Pure rewording, reordering, or different notation/formatting is NOT a problem — only a change in mathematical meaning is.

Mark a pair SAFE (NOT lossy) in these common cases:
- The English renders a Korean math-mode symbol as English prose, or omits a repeated variable that English grammar does not need (e.g. Korean "임의의 $$W$$에 대하여 $$W$$를 포함하는" → English "every $$W$$ lies in"). The meaning is unchanged.
- The English corrects an evident typo or error in the Korean source (a missing "=0", a duplicated/garbled symbol, a wrong index, a non-existent anchor). A more-correct English rendering is NOT a loss.
- The same equation appears with different surrounding text, or two adjacent blocks are merged or split.

Only mark a pair LOSSY when you are CONFIDENT that a mathematical statement, hypothesis, conclusion, or symbol is genuinely ABSENT from the English or is mathematically WRONG in the English. When uncertain, choose SAFE. First confirm the two passages describe the same spot — never judge a mismatched pair as lossy.

Set the overall VERDICT to lossy if ANY pair is LOSSY, otherwise safe.

Separately: whenever the English differs from the Korean BECAUSE THE KOREAN IS WRONG
— a wrong index or subscript, a swapped operator, a missing prime, a garbled symbol,
an equation that says something the surrounding prose contradicts —
report it under KO-TYPOS, quoting the Korean as written and the correct form. Do this
even though the pair is SAFE: the English needs no fix, but the Korean does. Report
ONLY things you are confident are mathematical errors in the Korean; omit the section
if there are none. Never invent one to fill the section. Never report what the house
conventions at the end of this prompt make correct (the blog's custom macros, its
terminology and gloss choices).

Output (terse, no preamble, no closing remarks):

VERDICT: <safe | lossy>
FINDINGS:
- [pair N] <SAFE | LOSSY>: <one short sentence; for LOSSY, name exactly what meaning differs>
KO-TYPOS:
- <the Korean as written> -> <the correct form>: <a few words on why>
"""


def call_claude_verify(prompt: str) -> str:
    """Run one verify task via `claude -p --model haiku` and return the verdict.

    2026-07-20: `claude -p` 가 구독 과금으로 바뀌어 (사용자 확인) tmux 상주
    세션 우회가 불필요해졌다. 구 경로(verify_session.sh + .done 폴링)는
    파일로 보존 — 과금 정책이 되돌아오면 그대로 복원할 것.
    Raises RuntimeError on nonzero exit or empty verdict.
    """
    full = prompt + (
        "\n\n---\n"
        "Output ONLY the verdict block (the lines beginning `VERDICT:` and "
        "`FINDINGS:` — no preamble, no explanation, no code fence). "
        "Do not use any tools.\n"
    )
    # 2026-08-08: ~/.claude/settings.json 의 advisorModel(fable)이 전역 기본값이라,
    # 막지 않으면 haiku(advisor_rank 1) 세션인 이 verify 에도 Fable 상담이 붙는다
    # (부착 조건은 base_rank <= advisor_rank). 정해진 정책은 "cron 은 research
    # researcher 하나만 advisor 사용" 이므로 끈다. 이 env 가 유일하게 확실한 off:
    # advisor 게이트의 첫 검사라 settings 의 advisorModel 보다 먼저 short-circuit
    # 하고, `--advisor <더 약한 모델>` 방식은 rank 1 인 haiku 를 값으로 못 쓴다.
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    proc = subprocess.run(
        _claude_argv("translate-verify",
                     ["-p", "--model", "haiku", "--output-format", "text"]),
        # 첫 user 메시지를 리터럴 `[cron]` 으로 시작시킨다 — 세션 트랜스크립트
        # 리퍼가 봇 턴을 식별하는 단일 규약 (프롬프트 문구 변경에 영향받지 않음).
        # verdict 블록만 출력하라는 지시와 섞이지 않도록 단독 줄로 둔다.
        input="[cron]\n\n" + full, capture_output=True, text=True,
        timeout=CLAUDE_VERIFY_DONE_TIMEOUT,
        cwd=str(BLOG_ROOT), env=env,
    )
    if proc.returncode != 0:
        raise RuntimeError(
            f"claude -p verify exited {proc.returncode}: "
            f"{proc.stderr.strip()[:300]!r}"
        )
    out = _FENCE_RE.sub("", proc.stdout).strip()
    if not out:
        raise RuntimeError("claude -p verify produced empty verdict")
    return out


_FIXUP_PROMPT = """You are fixing lint findings on one English post of a bilingual math blog.

File to edit:    @@PATH@@
Korean original: @@KO_PATH@@

Findings (from the repo's own linters — each is a real violation of the house
guidelines in GUIDELINE.md):

@@FINDINGS@@

Rules:
- Fix ONLY the findings listed above. Make the smallest edit that resolves each.
- Do NOT rewrite, restructure, retitle, or renumber anything else.
- Do NOT touch the References/참고문헌 section under any circumstance.
- Do NOT alter math spans (`$...$`, `$$...$$`), display blocks, or `\\tag{}`.
- Do NOT remove or change an internal link's `data-lid` IAL. If a listed link-label fix is required, keep that IAL attached to the link and before following punctuation or an outer parenthesis.
- A `§Section Name` citation must match the target post's `title:` exactly —
  read the target file to get it rather than guessing.
- Residual Korean: translate leftover Korean prose, and replace a Korean anchor
  on an `/en/` link with the target page's actual English heading slug (read the
  target file). But some Korean is intentional — a Korean bibliography entry, or
  a Korean term deliberately glossed. Leave those alone and count them as left.
- The Korean original is listed above for one purpose only: when a finding is
  about residual Korean, open it to see what that passage actually says, so your
  replacement matches the source rather than paraphrasing. Do not diff the two
  files, do not import anything else from it, and do not re-translate any passage
  that no finding names.
- Use the Edit tool on the file in place. Do not create files.

When done, output exactly one final line and nothing else:
FIXUP: <n> fixed / <m> left  — <short reason if any left>
"""


def call_claude_fixup(en_path: Path, ko_path: Path, findings: List[str]) -> str:
    """Run one lint-repair pass over `en_path` with `claude -p --model opus`.

    Returns the model's terse summary line. Raises RuntimeError on nonzero exit.
    Editing needs tools, so unlike call_claude_verify this session runs with
    bypassPermissions and a working directory — the title-mismatch class can
    only be fixed by reading the cited post's frontmatter.
    """
    # str.format 을 쓰지 않는다 — 프롬프트 본문에 리터럴 중괄호(`\\tag{}`, `$...$`)가
    # 있어 포맷 자리표시자로 해석된다 (2026-08-15 실측: "Replacement index 0 out of
    # range" 로 게이트가 통째로 죽었다).
    prompt = (_FIXUP_PROMPT
              .replace("@@PATH@@", str(en_path.relative_to(BLOG_ROOT)))
              .replace("@@KO_PATH@@", str(ko_path.relative_to(BLOG_ROOT)))
              .replace("@@FINDINGS@@",
                       "\n".join(f"- {f}" for f in findings)))
    # advisorModel(fable) 이 전역 기본값이라, 막지 않으면 opus 세션에도 상담이
    # 붙는다 (부착 조건 base_rank <= advisor_rank). cron 은 advisor 를 쓰지 않는다
    # — call_claude_verify 의 같은 주석 참고.
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    proc = subprocess.run(
        _claude_argv("translate-fixup",
                     ["-p", "--model", FIXUP_MODEL,
                      "--permission-mode", "bypassPermissions", "--output-format", "text"]),
        # 첫 user 메시지의 리터럴 `[cron]` 은 세션 트랜스크립트 리퍼의 봇 턴
        # 식별 규약이다 (call_claude_verify 와 동일).
        input="[cron]\n\n" + prompt, capture_output=True, text=True,
        timeout=FIXUP_TIMEOUT_SEC, cwd=str(BLOG_ROOT), env=env,
    )
    if proc.returncode != 0:
        raise RuntimeError(
            f"claude -p fixup exited {proc.returncode}: "
            f"{proc.stderr.strip()[:200]!r}"
        )
    out = _FENCE_RE.sub("", proc.stdout).strip()
    tail = [l.strip() for l in out.splitlines() if l.strip()]
    return tail[-1][:200] if tail else "(no summary)"


def _flat(s) -> str:
    """로그 한 줄로 접는다 — 여러 줄 출력은 대시보드의 마지막-실행 오류 판정을
    통째로 오염시킨다 (blog-worker-log-timestamp 계약)."""
    return " ".join(str(s).split())


_KO_TYPO_REVIEW_PROMPT = """A weaker model compared a Korean math post with its English translation and
claimed the *Korean* source contains errors. Judge each claim against the Korean
text below. You are reviewing only — do not propose rewrites of anything else.

Korean source (@@KO_PATH@@):
--- BEGIN ---
@@KO_BODY@@
--- END ---

Claims:

@@CLAIMS@@

For each claim, decide:
  VALID  — the Korean really is wrong and the proposed correction is right.
  FALSE  — the Korean is correct as written, or the claim misreads it (a
           convention it dislikes, a deliberate notation, a hallucinated quote).
  UNSURE — you cannot locate the quoted Korean, or judging needs context outside
           this file.

Output exactly one line per claim, in order, and nothing else:
<n>. VALID|FALSE|UNSURE — <one clause of reasoning>
"""

_KO_TYPO_VERDICT_RE = re.compile(
    r"^\s*(?P<n>\d+)\s*[.)]\s*(?P<verdict>VALID|FALSE|UNSURE)\b[\s—:-]*(?P<why>.*)$",
    re.I)
KO_TYPO_BODY_MAX = 40_000        # 프롬프트에 싣는 KO 본문 상한
KO_TYPO_MAX_CLAIMS = 10


def call_claude_ko_typo_review(ko_path: Path, claims: List[str]) -> List[str]:
    """KO 오타 주장들을 opus 한 번에 넘겨 타당성만 판정받는다.

    **도구 없이** 돈다 — KO 본문을 프롬프트에 붙여 넣고 판정문만 받는다.
    사용자가 쓴 원문이라 봇이 고칠 대상이 아니고, 도구를 안 주면 고칠 수단
    자체가 없다. 반환값은 `<n>. VERDICT — 사유` 줄들.
    """
    body = _body_after_frontmatter(ko_path.read_text(encoding="utf-8")).strip()
    prompt = (_KO_TYPO_REVIEW_PROMPT
              .replace("@@KO_PATH@@", str(ko_path.relative_to(BLOG_ROOT)))
              .replace("@@KO_BODY@@", body[:KO_TYPO_BODY_MAX])
              .replace("@@CLAIMS@@",
                       "\n".join(f"{i}. {c}" for i, c in enumerate(claims, 1))))
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    proc = subprocess.run(
        _claude_argv("translate-ko-typo",
                     ["-p", "--model", FIXUP_MODEL, "--output-format", "text"]),
        input="[cron]\n\n" + prompt + "\n\nDo not use any tools.\n",
        capture_output=True, text=True, timeout=FIXUP_TIMEOUT_SEC,
        cwd=str(BLOG_ROOT), env=env,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"claude -p ko-typo review exited {proc.returncode}: "
                           f"{proc.stderr.strip()[:200]!r}")
    return [l.strip() for l in _FENCE_RE.sub("", proc.stdout).splitlines() if l.strip()]


def review_ko_typos(ko_path: Path, key: str, claims: List[str]) -> List[dict]:
    """각 주장에 opus 판정을 붙여 돌려준다. 실패하면 판정 없이 원 주장만.

    KO 파일이 바뀌지 않았는지 해시로 확인한다 — 검토 전용 계약이 프롬프트로만
    걸려 있으면 지켜졌는지 알 수 없다. 사용자가 쓴 본문이므로 봇이 고치는 것은
    별도 절차(revising:true + drift_needed:true) 없이는 금지다.
    """
    out = [{"claim": c} for c in claims]
    if len(claims) > KO_TYPO_MAX_CLAIMS:
        log(f"GATE-KO-TYPO ({key}): 주장 {len(claims)}건 — 상한 "
            f"{KO_TYPO_MAX_CLAIMS} 초과라 검토 생략")
        return out
    before = hashlib.sha256(ko_path.read_bytes()).hexdigest()
    try:
        lines = call_claude_ko_typo_review(ko_path, claims)
    except Exception as e:
        log(f"GATE-KO-TYPO ({key}): 호출 실패 — {_flat(e)[:160]}")
        return out
    if hashlib.sha256(ko_path.read_bytes()).hexdigest() != before:
        log(f"GATE-KO-TYPO ({key}): KO 파일이 변경됨 — 검토 전용 계약 위반")
        _notify("[translate-worker] KO 검토가 원문을 수정함",
                f"{key}\n검토 전용이어야 하는 단계가 KO 원문을 바꿨다. 확인 필요.",
                level="timeSensitive")
    for ln in lines:
        m = _KO_TYPO_VERDICT_RE.match(ln)
        if not m:
            continue
        i = int(m.group("n")) - 1
        if 0 <= i < len(out):
            out[i]["verdict"] = m.group("verdict").upper()
            out[i]["why"] = m.group("why").strip()[:200]
    tally = collections.Counter(o.get("verdict", "?") for o in out)
    log(f"GATE-KO-TYPO ({key}): 주장 {len(claims)}건 판정 — "
        + " ".join(f"{k}={v}" for k, v in sorted(tally.items())))
    return out


_KO_REVIEW_PROMPT = """You are the second-stage reviewer for Korean mathematics posts.
Antigravity only triaged the candidates below. Independently compare each one
with the complete Korean source. Do not edit any file.

For ERROR, verify that the Korean is actually wrong, not merely using another
valid convention. For EXPLANATION, verify that a definition, hypothesis,
logical step, or clarification is genuinely needed; optional enrichment and
style improvements are FALSE. Use UNSURE when the supplied post is insufficient.

@@SCOPE@@ A candidate outside this scope is FALSE, and so is any candidate
whose quoted Korean follows the house conventions below, even if the
triage model called it an error or an inconsistency.

@@HOUSE@@

Return Korean reasoning and the smallest concrete Korean correction/addition.
Do not silently expand the author's scope. Write every mathematical expression
in "why" and "recommended_fix" inside $...$ exactly as the post does (e.g.
$\\alpha\\smile\\beta$, never bare \\alpha\\smile\\beta or `\\alpha`); these
fields are rendered with KaTeX. Output JSON only:
{"reviews":[{"index":1,"verdict":"VALID or FALSE or UNSURE","why":"short reason","recommended_fix":"minimal Korean fix; empty unless VALID"}]}

Korean source (@@KO_PATH@@):
--- BEGIN KOREAN ---
@@KO_BODY@@
--- END KOREAN ---

Candidates JSON:
@@FINDINGS@@
"""

KO_REVIEW_BODY_MAX = 80_000
KO_REVIEW_MAX_FINDINGS = 12


def _finding_claim(finding: dict) -> str:
    kind = str(finding.get("kind") or "ERROR").upper()
    quote = str(finding.get("quote") or "").strip()
    issue = str(finding.get("issue") or finding.get("claim") or "").strip()
    suggestion = str(finding.get("suggested_fix") or "").strip()
    line = finding.get("line")
    line_prefix = f"한글 md line {line}: " if isinstance(line, int) and line > 0 else ""
    locus = f'{line_prefix}"{quote}" — ' if quote else line_prefix
    tail = f" (제안: {suggestion})" if suggestion else ""
    return f"[{kind}] {locus}{issue}{tail}".strip()


def _clip_quote(quote: str, limit: int = 160) -> str:
    """긴 인용은 가운데를 줄인다 — 틀린 부분이 문장 끝에 있는 경우가 많다."""
    quote = " ".join(quote.split())
    if len(quote) <= limit:
        return quote
    head = limit // 3
    return f"{quote[:head]} … {quote[-(limit - head):]}"


def _format_ko_review_notice(ko_review: List[dict],
                             actionable: List[dict]) -> List[str]:
    """KO 원문 지적을 알림 본문 줄로 만든다.

    항목마다 위치·판정 한 줄, 인용 한 줄, 문제 한 줄, 수정 한 줄. VALID 는
    Codex 가 확정한 이유(why)를, 그 밖(UNSURE·미검토)은 원 지적과 Codex 의견을
    나란히 보인다. 수정안은 Codex 안이 있으면 그것만 쓴다.
    """
    n_false = len(ko_review) - len(actionable)
    head = f"KO 원문 지적 {len(actionable)}건"
    if n_false:
        head += f" (Codex 기각 {n_false}건 제외)"
    lines = [head]
    order = {"VALID": 0, "UNSURE": 1}
    items = sorted(actionable, key=lambda o: (
        order.get(o.get("verdict", ""), 2),
        o.get("line") if isinstance(o.get("line"), int) else 1 << 30))
    for n, o in enumerate(items, 1):
        verdict = o.get("verdict") or "미검토"
        line = o.get("line")
        loc = f"L{line}" if isinstance(line, int) and line > 0 else "위치 미상"
        kind = str(o.get("kind") or "ERROR").upper()
        tag = verdict if kind == "ERROR" else f"{verdict} · {kind}"
        lines += ["", f"{n}. {loc} · {tag}"]
        quote = str(o.get("quote") or "").strip()
        issue = str(o.get("issue") or "").strip()
        why = str(o.get("why") or "").strip()
        if quote:
            lines.append(f"  「{_clip_quote(quote)}」")
        if verdict == "VALID" and why:
            lines.append(f"  문제: {why}")
        else:
            if issue:
                lines.append(f"  지적: {issue}")
            if why:
                lines.append(f"  Codex: {why}")
        fix = str(o.get("recommended_fix") or o.get("suggested_fix") or "").strip()
        if fix:
            lines.append(f"  수정: {fix}")
    return lines


def call_codex_ko_review(ko_path: Path, findings: List[dict]) -> dict:
    """Codex exec를 read-only·ephemeral로 돌려 KO 후보만 2차 판정한다."""
    body = _body_after_frontmatter(ko_path.read_text(encoding="utf-8")).strip()
    prompt = (_KO_REVIEW_PROMPT
              .replace("@@SCOPE@@", KO_FINDING_SCOPE)
              .replace("@@HOUSE@@", house_conventions())
              .replace("@@KO_PATH@@", str(ko_path.relative_to(BLOG_ROOT)))
              .replace("@@KO_BODY@@", body[:KO_REVIEW_BODY_MAX])
              .replace("@@FINDINGS@@", json.dumps(
                  findings, ensure_ascii=False, separators=(",", ":"))))
    with tempfile.TemporaryDirectory(prefix="codex-ko-review-") as tmp:
        out_path = Path(tmp) / "last-message.json"
        proc = subprocess.run(
            [CODEX_BIN, "exec",
             *(["--model", CODEX_REVIEW_MODEL] if CODEX_REVIEW_MODEL else []),
             "-c", f'model_reasoning_effort="{CODEX_REVIEW_EFFORT}"',
             "--sandbox", "read-only", "--skip-git-repo-check", "--ephemeral",
             "--color", "never", "--output-last-message", str(out_path), "-"],
            input=prompt,
            capture_output=True, text=True, timeout=CODEX_REVIEW_TIMEOUT_SEC,
            cwd=tmp,
        )
        if proc.returncode != 0:
            raise RuntimeError(f"codex exec ko-review exited {proc.returncode}: "
                               f"{_flat(proc.stderr)[:240]!r}")
        if not out_path.exists():
            raise RuntimeError("codex exec produced no last-message file")
        payload = _parse_json_object(out_path.read_text(encoding="utf-8"))
        if not isinstance(payload, dict) or not isinstance(payload.get("reviews"), list):
            raise RuntimeError("codex exec returned an invalid KO-review JSON shape")
        return payload


def review_ko_findings(ko_path: Path, key: str,
                       findings: List[dict]) -> List[dict]:
    """Antigravity/Claude KO 후보에 Codex 판정과 수정안을 붙인다.

    KO는 전후 SHA-256으로 불변을 검증한다. Codex 호출이 실패하거나
    파싱되지 않은 후보는 미검토로 남겨 사용자 알림에서 숨기지 않는다.
    """
    out = [{**f, "claim": _finding_claim(f)} for f in findings]
    if len(findings) > KO_REVIEW_MAX_FINDINGS:
        log(f"GATE-KO-REVIEW ({key}): 후보 {len(findings)}건 — 상한 "
            f"{KO_REVIEW_MAX_FINDINGS} 초과라 Codex 검토 생략")
        return out
    before = hashlib.sha256(ko_path.read_bytes()).hexdigest()
    try:
        payload = call_codex_ko_review(ko_path, findings)
    except Exception as e:
        log(f"GATE-KO-REVIEW ({key}): Codex 호출 실패 — {_flat(e)[:180]}")
        return out
    if hashlib.sha256(ko_path.read_bytes()).hexdigest() != before:
        log(f"GATE-KO-REVIEW ({key}): KO 파일이 변경됨 — read-only 계약 위반")
        _notify("[translate-worker] Codex KO 검토가 원문을 수정함",
                f"{key}\nCodex 검토 전용 단계 전후의 KO 해시가 다릅니다.",
                level="timeSensitive")
        return out
    for review in payload["reviews"]:
        if not isinstance(review, dict):
            continue
        try:
            i = int(review.get("index")) - 1
        except (TypeError, ValueError):
            continue
        verdict = str(review.get("verdict") or "").upper()
        if 0 <= i < len(out) and verdict in {"VALID", "FALSE", "UNSURE"}:
            out[i]["verdict"] = verdict
            out[i]["why"] = str(review.get("why") or "").strip()[:500]
            out[i]["recommended_fix"] = str(
                review.get("recommended_fix") or "").strip()[:1000]
    tally = collections.Counter(o.get("verdict", "?") for o in out)
    log(f"GATE-KO-REVIEW ({key}): 후보 {len(findings)}건 Codex 판정 — "
        + " ".join(f"{k}={v}" for k, v in sorted(tally.items())))
    return out


def _hangul_findings(en_path: Path) -> List[str]:
    """EN 파일 하나에서 한글 잔존·한글 앵커 지적을 다시 뽑는다.

    번역 직후(out_body 기준) 계산한 것과 같은 규칙 — 수식·병기 <sub>·참고문헌
    블록은 제외한다. 게이트가 고친 뒤 **최종 파일 내용으로** 재판정하는 데 쓴다.
    """
    out = []
    try:
        body = _body_after_frontmatter(en_path.read_text(encoding="utf-8")).strip()
    except OSError:
        return out
    body_wo_refs, _ = extract_refs_block(body)
    hangul = re.findall(r"[가-힣]", _strip_math_and_glosses(body_wo_refs))
    if hangul:
        out.append(f"{len(hangul)} Hangul chars in body (≤{HANGUL_RESIDUE_MAX}, "
                   f"needs review) — e.g. {''.join(hangul[:20])!r}")
    anchors = re.findall(r"\]\(/en/[^)\s#]*#[^)\s]*[가-힣][^)\s]*\)", body)
    if anchors:
        out.append(f"{len(anchors)} Hangul anchor(s) on /en/ links, "
                   f"e.g. {anchors[0]!r}")
    return out


def _fixup_pass(en_path: Path, ko_path: Path, key: str,
                findings: List[str]) -> List[str]:
    """opus 한 패스로 지적을 고치고, **게이트를 다시 돌려** 남은 지적을 반환한다.

    판정은 모델의 자기 보고가 아니라 재검사 결과다. 호출 실패·타임아웃은 원래
    지적을 그대로 돌려주므로, 이 게이트가 죽어도 파이프라인은 게이트 도입 전과
    똑같이 동작한다 (커밋은 진행, 지적은 텔레그램).
    """
    if len(findings) > FIXUP_MAX_FINDINGS:
        log(f"GATE-OPUS ({key}): 지적 {len(findings)}건 — 상한 "
            f"{FIXUP_MAX_FINDINGS} 초과라 넘기지 않는다 (번역 자체 재검토 대상)")
        return findings
    try:
        summary = call_claude_fixup(en_path, ko_path, findings)
    except Exception as e:
        log(f"GATE-OPUS ({key}): 호출 실패 — {_flat(e)[:160]}")
        return findings
    log(f"GATE-OPUS ({key}): {_flat(summary)[:160]}")

    from section_anchor_gate import run_gate
    res = run_gate(en_path, ko_path, apply=True, mdlint=True)
    remain = res.fails + res.mdlint_lines + _hangul_findings(en_path)
    log(f"GATE-OPUS ({key}): 재검사 — 지적 {len(findings)}건 중 "
        f"{len(findings) - len(remain)}건 해소, 잔여 {len(remain)}건")
    return remain


def _run_output_gate(
    en_path: Path, ko_path: Path, key: str, warnings: List[str],
) -> Tuple[List[str], List[str]]:
    """Run the shared deterministic/fixup gate and refresh Hangul warnings."""
    gate_residual: List[str] = [w for w in warnings if "Hangul" in w]
    try:
        from section_anchor_gate import run_gate
        gres = run_gate(en_path, ko_path, apply=True, mdlint=True)
        for line in gres.log_lines:
            log(f"GATE ({key}): {line}")
        # Recompute Hangul findings after deterministic repairs.  Passing the
        # stale translation warning would ask Opus to repair an anchor that is
        # already fixed.
        residual = gres.fails + gres.mdlint_lines + _hangul_findings(en_path)
        gate_residual = _fixup_pass(en_path, ko_path, key, residual) \
            if residual else []
    except Exception as e:
        log(f"GATE exception (non-fatal): {_flat(e)[:160]}")

    final_warnings = [w for w in warnings if "Hangul" not in w] \
        + _hangul_findings(en_path)
    return final_warnings, gate_residual


def verify_math_mismatch(
    ko_content: str, en_new: str, ko_count: int, en_count: int,
    *, en_old: Optional[str] = None,   # unused; kept for call-site compatibility
) -> str:
    """Decide whether a KO/EN `$$`-count mismatch lost any mathematical meaning.

    Two stages:
      1. Mechanical — a KO block is benign iff its whitespace-normalized LaTeX
         appears anywhere in EN (display or inline), since math is identical
         across languages. Most mismatches are pure `$$display$$`→`$inline$`
         downgrades and resolve here with NO model call.
      2. Semantic — only the `:::` box regions holding a genuinely-absent KO
         block go to Claude Haiku (no tools), which judges meaning preservation
         WITHOUT being told anything about `$$`/counts. The `:::` box is the
         alignment unit because its derived id is identical across KO/EN and
         survives the downgrade 1:1 (matched `$$` blocks go sparse in
         downgrade-heavy posts and misalign). Returns a terse VERDICT string;
         'verify-failed: …' on error.
    """
    benign, suspect_ids = _locate_divergences(ko_content, en_new)
    if not suspect_ids:
        return (f"VERDICT: safe\nCOUNTS: ko={ko_count} en={en_count}\n"
                f"- mechanical: all {benign} differing block(s) survive in EN as "
                f"inline/text (`$$`→`$` downgrade or rephrase); no content missing.")

    omitted = max(0, len(suspect_ids) - _VERIFY_MAX_REGIONS)
    ko_reg, en_reg = _box_regions(ko_content), _box_regions(en_new)
    pairs = []
    for rid in suspect_ids[:_VERIFY_MAX_REGIONS]:
        kr, er = _cap_region(ko_reg.get(rid, "")), _cap_region(en_reg.get(rid, ""))
        if kr.strip() and er.strip():
            pairs.append((rid, kr, er))
    if not pairs:
        return (f"VERDICT: lossy\nCOUNTS: ko={ko_count} en={en_count}\n"
                f"- {len(suspect_ids)} KO block(s) absent from EN with no comparable "
                f"region found — needs manual check.")

    prompt = VERIFY_SEM_INSTRUCTIONS + "\n"
    for i, (rid, kr, er) in enumerate(pairs, 1):
        prompt += f"\n=== PAIR {i} [{rid}] ===\n[KOREAN]\n{kr}\n[ENGLISH]\n{er}\n"
    if omitted:
        prompt += f"\n(Note: {omitted} further suspect region(s) omitted for length.)\n"
    prompt += "\n" + house_conventions() + "\n"

    MAX_ATTEMPTS = 2
    for attempt in range(1, MAX_ATTEMPTS + 1):
        try:
            # Verdict comes back via a file the claude session writes (see
            # call_claude_verify). _finalize_verdict keeps only the LAST verdict
            # line, so any premature first-impression verdict is ignored.
            out = call_claude_verify(prompt)
            note = (f"\n(benign downgrades: {benign}; semantic-checked regions: "
                    f"{len(pairs)}" + (f"; {omitted} omitted" if omitted else "") + ")")
            return _finalize_verdict(out) + note
        except subprocess.TimeoutExpired:
            log(f"verify: claude session timeout {attempt}/{MAX_ATTEMPTS}"
                + (", retrying" if attempt < MAX_ATTEMPTS else ", giving up"))
            continue
        except Exception as e:
            return f"verify-failed: {e!r}"
    return f"verify-failed: claude session timeout after {MAX_ATTEMPTS} attempts"


# ---------------------------------------------------------------------------
# Region-incremental drift (re-translate only the changed <ins> regions)
# ---------------------------------------------------------------------------

def git_show_at(ko_path: Path, sha: str) -> Optional[str]:
    """`git show <sha>:<relpath>` content, or None if unavailable. Read-only."""
    try:
        rel = str(ko_path.relative_to(BLOG_ROOT))
        return subprocess.check_output(
            ["git", "show", f"{sha}:{rel}"],
            cwd=str(BLOG_ROOT), text=True, stderr=subprocess.DEVNULL,
        )
    except (subprocess.CalledProcessError, FileNotFoundError):
        return None


def git_commit_before(ko_path: Path, iso_ts: str) -> Optional[str]:
    """SHA of the last commit touching ko_path at or before iso_ts, or None."""
    try:
        rel = str(ko_path.relative_to(BLOG_ROOT))
        out = subprocess.check_output(
            ["git", "rev-list", "-1", f"--until={iso_ts}", "HEAD", "--", rel],
            cwd=str(BLOG_ROOT), text=True, stderr=subprocess.DEVNULL,
        ).strip()
        return out or None
    except (subprocess.CalledProcessError, FileNotFoundError):
        return None


def _split_regions(body: str):
    """Lossless split of a post body at theorem-box-anchor boundaries (`:::` box
    openers and residual raw `<ins id>` lines).

    Returns [(region_id, region_text), ...]; the first chunk is keyed _PREAMBLE
    (text before the first anchor). ''.join(text for _, text) == body exactly,
    so regions reassemble by concatenation. The box id (def1/prop2/conj4/…),
    identical across the KO and EN anchors, is the alignment key; proof openers
    carry no id and fold into the preceding box's region — the same behavior the
    old <ins>-based split had.
    """
    anchors = _box_anchors(body)
    if not anchors:
        return [(_PREAMBLE, body)]
    lines = body.split("\n")
    offsets = []
    off = 0
    for ln in lines:
        offsets.append(off)
        off += len(ln) + 1                       # +1 for the '\n' split removed
    starts = [offsets[idx] for _bid, idx in anchors]
    out = [(_PREAMBLE, body[:starts[0]])]
    for i, (bid, _idx) in enumerate(anchors):
        end = starts[i + 1] if i + 1 < len(anchors) else len(body)
        out.append((bid, body[starts[i]:end]))
    return out


def _region_norm(text: str) -> str:
    """Whitespace-collapsed key for change detection (ignores pure reflow)."""
    return re.sub(r"\s+", " ", text).strip()


def translate_drift_incremental(
    ko_path: Path, en_path: Path, translated_at_iso: str,
) -> Optional[Tuple[str, int, int, int, int]]:
    """Region-level incremental drift re-translation.

    Baseline = the KO as it was at the EN's `translated_at` commit (via git). Only
    the `:::`-box-keyed regions whose KO content changed since then are re-sent to
    the configured translator; unchanged regions keep their existing EN text
    verbatim, so manual EN
    fixes survive and unchanged math is never re-translated.

    Returns (assembled_en, in_chars, out_chars, n_retranslated, n_total) on a
    provably-clean result, or None to tell the caller to fall back to a full
    re-translation (no git baseline / structure desync / validation not clean).
    """
    if not is_our_translation(en_path):
        return None
    en_text = en_path.read_text(encoding="utf-8")
    en_fm_text, en_body = _split_fm_block(en_text)

    ta = en_translation_meta(en_path).get("translated_at")
    if not ta:
        return None
    sha = git_commit_before(ko_path, ta)
    if not sha:
        return None
    old_ko = git_show_at(ko_path, sha)
    if old_ko is None:
        return None
    _, old_body = _split_fm_block(old_ko)

    ko_content = ko_path.read_text(encoding="utf-8")
    ko_fm_text, ko_body = _split_fm_block(ko_content)

    # Incremental drift asks "what changed in the KO since we translated it?" — it
    # never compares the KO against the EN. So an EN that was *born* damaged (the
    # model silently dropped a box at translation time, with the KO untouched
    # since) is invisible to it: every region matches its baseline, nothing is
    # re-sent, and the damage survives the drift run. Seen for real on 2026-07-12
    # (Divisors: "re-translated 0/17 region(s)" while the EN was missing an
    # Example the KO has). So: if the two sides are structurally out of step,
    # incremental cannot be the repair — fall back to a full re-translation.
    struct = lint_structure(ko_content, en_text)
    if struct:
        log(f"drift: EN structurally diverges from KO ({'; '.join(struct[:3])}"
            f"{' …' if len(struct) > 3 else ''}); full re-translation")
        return None

    old_regions = dict(_split_regions(old_body))
    en_regions  = dict(_split_regions(en_body))
    cur_regions = _split_regions(ko_body)

    out_chunks: list[str] = []
    in_chars = out_chars = n_retrans = 0
    for rid, ko_chunk in cur_regions:
        unchanged = (
            rid in old_regions and rid in en_regions
            and _region_norm(old_regions[rid]) == _region_norm(ko_chunk)
        )
        if unchanged:
            out_chunks.append(en_regions[rid].rstrip())
        else:
            prompt = build_prompt(ko_chunk)
            en_chunk = call_translator(prompt)
            en_chunk, _ = label_fix(en_chunk)
            en_chunk = re.sub(r"<sub>[^<]*?</sub>", "", en_chunk)
            en_chunk = re.sub(r"<em[-_]ko>(.*?)</em[-_]ko>", r"*\1*",
                              en_chunk, flags=re.DOTALL)
            en_chunk = en_chunk.replace("/ko/", "/en/")
            out_chunks.append(en_chunk.rstrip())
            in_chars  += len(prompt)
            out_chars += len(en_chunk)
            n_retrans += 1

    if n_retrans == 0:
        new_body = en_body                       # only fm/whitespace changed
    else:
        new_body = "\n\n".join(c for c in out_chunks if c) + "\n"

    # Frontmatter: keep the existing EN translated fields (drift rarely edits
    # title/excerpt/description); only translate a field absent from EN.
    en_fields: dict = {}
    to_translate: dict = {}
    for fkey in _LLM_FRONTMATTER_FIELDS:
        ko_val = _extract_fm_scalar(ko_fm_text, fkey)
        if not ko_val:
            continue
        existing = _extract_fm_scalar(en_fm_text, fkey)
        if existing:
            en_fields[fkey] = existing
        else:
            to_translate[fkey] = ko_val
    if to_translate:
        en_fields.update(_translate_fm_fields(to_translate))

    en_fm = _compose_en_frontmatter(
        ko_fm_text, en_fields, translated_at_iso=translated_at_iso)
    assembled = f"---\n{en_fm}---\n{new_body.lstrip(chr(10))}"

    # The normal path runs this deterministic gate after writing the candidate,
    # but incremental drift validates in memory before any write.  Normalize
    # repairable section anchors here as well, so one KO anchor copied into an
    # otherwise clean changed region does not discard the incremental result
    # and trigger a full-post retranslation.
    try:
        from section_anchor_gate import gate_text
        assembled, gres = gate_text(assembled, en_path)
        for line in gres.log_lines:
            log(f"GATE-INCREMENTAL ({ko_path.relative_to(BLOG_ROOT)}): {line}")
    except Exception as e:
        # Validation below remains authoritative.  A residual Hangul anchor or
        # other warning will still take the conservative full-fallback path.
        log(f"GATE-INCREMENTAL ({ko_path.relative_to(BLOG_ROOT)}): "
            f"exception (non-fatal): {e!r}")

    warns: list = []
    err = validate_translation(
        assembled, ko_content=ko_content, reason="drift",
        en_current=en_text, warnings=warns)
    if err or warns:
        log(f"incremental drift not clean (err={err}, warns={warns}); full fallback")
        return None
    return assembled, in_chars, out_chars, n_retrans, len(cur_regions)


# ---------------------------------------------------------------------------
# Commands
# ---------------------------------------------------------------------------

def log(msg: str) -> None:
    print(f"[{datetime.now().isoformat(timespec='seconds')}] {msg}", file=sys.stderr)


def cmd_status(state: dict) -> int:
    files = state.get("files", {})
    by_status: dict[str, int] = {}
    for entry in files.values():
        s = entry.get("status", "?")
        by_status[s] = by_status.get(s, 0) + 1
    stats = state.get("stats", {})
    print("Translation worker status")
    print(f"  total ko/ posts tracked: {len(files)}")
    for k, v in sorted(by_status.items()):
        print(f"    {k:>10}: {v}")
    print(f"  cumulative chars: input={stats.get('total_in_chars', 0):,}, "
          f"output={stats.get('total_out_chars', 0):,}")
    print(f"  total translated:  {stats.get('total_done', 0)}")
    polish_due = 0
    for ko in sorted(POSTS_ROOT.glob("*/ko/*.md")):
        if is_draft(ko):
            continue
        en = find_en_counterpart(ko)
        if en is None or not is_our_translation(en):
            continue
        if en_translation_meta(en).get("translation_polish_source") != \
                TRANSLATION_POLISH_SOURCE_TAG:
            polish_due += 1
    print(f"  contrastive polish due: {polish_due}")
    review = sorted(k for k, e in files.items() if e.get("needs_review"))
    if review:
        print(f"  needs review (Hangul residue/anchor): {len(review)}")
        for k in review:
            print(f"    - {k}")
    return 0


def cmd_dry_run(state: dict) -> int:
    target = find_next_target(state)
    if target is None:
        print("No pending translation.")
        return 0
    ko_path, en_path, reason = target
    print(f"Would translate ({reason}):")
    print(f"  ko: {ko_path.relative_to(BLOG_ROOT)}")
    print(f"  en: {en_path.relative_to(BLOG_ROOT)}")
    print(f"  ko body length: {_ko_body_length(ko_path)} chars")
    print(f"  translator backend: {TRANSLATOR_BACKEND}")
    if TRANSLATOR_BACKEND == "antigravity":
        print(f"  agy binary: {AGY_BIN}")
        print(f"  agy model: {AGY_MODEL or f'(CLI 기본) effort {AGY_EFFORT}'}")
        print(f"  agy agent: default, tools denied; instructions {AGY_AGENT_FILE}")
    elif TRANSLATOR_BACKEND == "kimi":
        print(f"  kimi binary: {KIMI_BIN}")
    return 0


_LINT_RULES = [
    (re.compile(r"\^\{\^"), "doubled superscript `^{^` (e.g. `^{^{-1}}`)"),
    (re.compile(
        r"(?<!\\)\\\\(?!\\)(math[a-z]*|frac|operatorname|begin|end|left|right|cdot|cdots|"
        r"ldots|circ|in|subseteq|subset|cap|cup|wedge|otimes|oplus|nabla|partial|"
        r"sum|prod|int|varphi|psi|phi|alpha|beta|gamma|lambda|sigma|tau|mu|nu|"
        r"rho|theta|Gamma|Delta|Omega|langle|rangle|lvert|rvert|mid)\b"),
     "double backslash before a macro (e.g. `\\\\mathfrak`) \u2014 LaTeX corruption"),
]


def lint_latex(text: str) -> list:
    """Cheap, high-precision regex lints for the LaTeX-corruption classes the
    old polish pass used to introduce. Read-only; returns human-readable findings
    with surrounding context for manual fixing."""
    out = []
    for rx, desc in _LINT_RULES:
        for m in rx.finditer(text):
            ctx = text[max(0, m.start() - 24): m.start() + 24].replace("\n", " ")
            out.append(f"{desc}: \u2026{ctx}\u2026")
    return out


# --- Structural KO/EN comparison (deterministic; no model in the loop) -------
# The semantic verifier hallucinates (see the telegram policy note in run_verify),
# so it cannot be trusted alone. But whole boxes going missing and proof bodies
# coming out empty are *countable*: parse both sides' `:::` fences and compare.
# This finds nothing that isn't there and costs no tokens. On 2026-07-12 it caught
# 21 posts whose EN had silently gone stale after the KO was edited (Compactness:
# KO 49 boxes vs EN 13; a 2669-char proof in Resolutions absent from EN).

# 단일 출처 _data/theorem_vocab.yml 파생 (감사 [4]). extra_canon 이 명시형
# 전용 어휘(주장→Conjecture 등)를 담는다 — 정준화가 빠지면 멀쩡한 번역의
# 박스 대조가 어긋난다.
_KIND_CANON = {k["ko"]: k["en"] for k in _VOCAB["kinds"]} | _VOCAB["extra_canon"]
_EXPLICIT_CLASSES = set(_VOCAB["explicit_classes"])


def _canon_kind(label: str) -> str:
    """Fence label -> a KO/EN-neutral kind name, so the two sides are comparable.
    `::: 정리 2 (Tychonoff)` and `::: Theorem 2 (Tychonoff)` both give "Theorem".

    For the explicit form (`::: misc 주장 4 {#conj4}`) the class word is skipped;
    the token after it carries the kind. Compound kinds (`명제--정의` /
    `Proposition--Definition`) canonicalize part by part. An unknown label is
    returned as-is, which is harmless while both sides spell it the same way
    (`Peano`, `The`, ...) and is a genuine finding when they do not."""
    toks = label.split()
    if not toks:
        return "?"
    head = toks[0]
    if head in _EXPLICIT_CLASSES and len(toks) > 1:
        head = toks[1]
    return "--".join(_KIND_CANON.get(p, p) for p in head.split("--"))


def _fence_blocks(text: str) -> list:
    """[(kind, body, line_no), ...] for every `:::` box, in document order.
    Code fences and {% raw %} blocks are skipped (_iter_source_lines)."""
    lines = text.split("\n")
    stack, out = [], []
    for idx, line in _iter_source_lines(text):
        s = line.strip()
        if not s.startswith(":::"):
            continue
        m = _FENCE_LABEL_RE.match(line)
        if m:
            stack.append((m.group(1).strip(), idx))
        elif s == ":::" and stack:
            label, start = stack.pop()
            body = "\n".join(lines[start + 1:idx]).strip()
            out.append((_canon_kind(label), body, start + 1))
    return out


def lint_structure(ko_text: str, en_text: str) -> list:
    """Deterministic KO/EN structural findings: boxes that vanished in EN, and
    EN blocks whose body is empty while the KO counterpart's is not."""
    ko_b, en_b = _fence_blocks(ko_text), _fence_blocks(en_text)
    out = []

    kc = collections.Counter(k for k, _, _ in ko_b)
    ec = collections.Counter(k for k, _, _ in en_b)
    for kind in sorted(set(kc) | set(ec)):
        a, b = kc.get(kind, 0), ec.get(kind, 0)
        if a != b:
            out.append(f"box count mismatch: {kind} ko={a} en={b}")

    # Positional pairing only means something while the two sides line up: once a
    # box is missing, everything after it shifts. The count mismatch above already
    # reports that case, so here we just pair up to the shorter side.
    for i, (kind, body, ln) in enumerate(en_b):
        if body or i >= len(ko_b):
            continue
        if ko_b[i][1]:
            out.append(f"empty EN block: #{i + 1} {kind} (en line {ln}) "
                       f"- KO has {len(ko_b[i][1])} chars")
    return out


# KO-TYPOS 파싱 규칙은 ko_typos 모듈이 단일 출처다 — 대시보드
# (server.py :: sec_translation)가 같은 모듈을 import 한다. 여기 복제하면
# 두 목록이 조용히 갈라진다.
from ko_typos import extract_ko_typos  # noqa: E402


# KO 감사 후보는 JSON 이 아니라 구분자 블록으로 받는다. 인용문은 KO 에서 글자 그대로
# 찾아야 하는데, LaTeX 를 JSON 문자열로 이스케이프해 내게 하면 모델이 `$` 를 흘려
# 수식을 인용한 후보가 위치를 못 찾고 버려진다.
_KO_AUDIT_BLOCK_RE = re.compile(r"<<<FINDING\n(.*?)\n?>>>END", re.DOTALL)
_KO_AUDIT_FIELDS_RE = re.compile(
    r"\A\s*KIND:[ \t]*(?P<kind>[A-Za-z]+)[ \t]*\n"
    r"QUOTE:[ \t]*\n(?P<quote>.*?)\n"
    r"ISSUE:[ \t]*\n(?P<issue>.*?)\n"
    r"FIX:[ \t]*\n?(?P<suggested_fix>.*)\Z", re.DOTALL)


def parse_ko_audit_output(out: str) -> List[dict]:
    """KO 감사 응답에서 후보 목록을 꺼낸다 (kind · quote · issue · suggested_fix)."""
    blocks = _KO_AUDIT_BLOCK_RE.findall(out)
    if not blocks:
        if out.strip() == "NO FINDINGS":
            return []
        raise RuntimeError(f"Antigravity returned no KO-audit blocks: {out[:200]!r}")
    findings = []
    for block in blocks:
        m = _KO_AUDIT_FIELDS_RE.match(block)
        if m is None:
            log(f"KO-AUDIT: 형식이 맞지 않는 후보 블록을 건너뜀 — {_flat(block)[:120]}")
            continue
        findings.append({k: v.strip() for k, v in m.groupdict().items()})
    return findings


def audit_ko_source(ko_path: Path, key: str) -> List[dict]:
    """Return high-confidence KO-source candidates found during a polish run.

    The Antigravity agent has no tools, and a before/after hash is still checked
    so the read-only boundary remains mechanically observable. Candidates are
    only triage here; Codex independently decides validity and proposes a fix.
    """
    ko_text = ko_path.read_text(encoding="utf-8")
    before = hashlib.sha256(ko_text.encode("utf-8")).hexdigest()
    prompt = (KO_SOURCE_AUDIT_INSTRUCTIONS
              .replace("@@SCOPE@@", KO_FINDING_SCOPE)
              .replace("@@HOUSE@@", house_conventions())
              .replace("@@KO_POST@@", ko_text))
    out = call_translator(prompt, thinking=False)
    after = hashlib.sha256(ko_path.read_bytes()).hexdigest()
    if before != after:
        _notify(
            "[translate-worker] KO 감사가 원문을 수정함",
            f"{key}\nAntigravity KO-source audit 전후 해시가 다릅니다.",
            level="timeSensitive",
        )
        raise RuntimeError("KO source changed during read-only Antigravity audit")
    findings = []
    unlocated = []
    for raw in parse_ko_audit_output(out):
        if not isinstance(raw, dict):
            continue
        kind = str(raw.get("kind") or "").upper()
        quote = str(raw.get("quote") or "").strip()
        issue = str(raw.get("issue") or "").strip()
        suggested_fix = str(raw.get("suggested_fix") or "").strip()
        if kind not in {"ERROR", "EXPLANATION"} or not quote or not issue:
            continue
        pos = ko_text.find(quote)
        # A finding without an exact source locus cannot provide a trustworthy
        # line number or later diff target.  Treat a paraphrased/hallucinated
        # quote as invalid triage rather than showing an unlocatable warning.
        # 모델이 인용문을 다듬어 옮기면 진짜 지적도 여기서 빠지므로, 몇 건이
        # 버려지는지는 로그에 남긴다.
        if pos < 0:
            unlocated.append(quote)
            continue
        findings.append({
            "kind": kind,
            "quote": quote[:1000],
            "issue": issue[:1000],
            "suggested_fix": suggested_fix[:1500],
            "source": "antigravity",
            "line": ko_text.count("\n", 0, pos) + 1,
        })
    log(f"KO-AUDIT ({key}): {len(findings)} candidate(s)")
    if unlocated:
        log(f"KO-AUDIT ({key}): 인용문이 KO 와 일치하지 않아 버린 후보 {len(unlocated)}건 — "
            + " | ".join(_flat(q)[:80] for q in unlocated[:3]))
    return findings[:KO_REVIEW_MAX_FINDINGS]


# KO 원문 감사 한 벌을 이루는 state 필드. 감사는 폴리싱이나 Phase 4 에서 생기고,
# 지우는 곳은 대시보드 체크 뒤 ko_followup_worker 의 판정 통과(_clear_completed)
# 하나뿐이다. 그쪽도 이 튜플을 쓴다. 대시보드는 `verify_ko_typos` 가 빈 값이면
# 해소된 것으로 보므로(ko_typos.py 계약), 다른 경로가 이 필드를 비우거나 항목을
# 갈아끼우며 떨어뜨리면 판정과 기준 판본만 남은 지적이 큐에서 조용히 사라진다.
KO_AUDIT_FIELDS = (
    "verify_ko_typos", "verify_ko_typos_review", "ko_reviewed_at",
    "ko_review_base_content", "ko_review_base_sha256",
    "ko_followup_rejected_at", "ko_followup_rejection_reason",
    "ko_followup_rejected_request", "ko_followup_wait",
)


def has_outstanding_ko_audit(entry: dict) -> bool:
    """Codex 가 FALSE 로 기각하지 않은 KO 지적이 남은 감사가 있는가."""
    return any(str(r.get("verdict") or "UNSURE").upper() != "FALSE"
               for r in entry.get("verify_ko_typos_review") or [])


def ko_typo_findings(claims: List[str]) -> List[dict]:
    """Claude 의미 검증의 KO-TYPOS 문자열을 review_ko_findings 입력 꼴로 바꾼다."""
    return [{
        "kind": "ERROR", "quote": "", "issue": claim,
        "suggested_fix": "", "source": "claude-verify",
    } for claim in claims]


def record_ko_review(entry: dict, ko_path: Path, ko_review: List[dict]) -> None:
    """새 KO 감사를 state 항목에 기록한다 (지적 · 판정 · 감사 시각 · 기준 판본)."""
    # FALSE 판정도 지운 채로 저장하지 않는다 — 대시보드의 '수정' 체크
    # 흐름과 사용자의 최종 판단이 전체 목록을 본다. 주석을 다는 것이지
    # 거르는 것이 아니다.
    entry["verify_ko_typos"] = [o["claim"] for o in ko_review[:20]]
    entry["verify_ko_typos_review"] = ko_review[:20]
    entry["ko_reviewed_at"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
    # A later follow-up must compare exactly what the user changed after
    # this audit.  Git cannot reconstruct an audited uncommitted KO, so
    # retain the precise baseline only while this finding is outstanding.
    ko_review_base = ko_path.read_text(encoding="utf-8")
    entry["ko_review_base_content"] = ko_review_base
    entry["ko_review_base_sha256"] = hashlib.sha256(
        ko_review_base.encode("utf-8")).hexdigest()


def merge_ko_audit(prev: dict, entry: dict, ko_path: Path,
                   new_review: List[dict], key: str) -> None:
    """`prev` 의 미해결 KO 감사와 새 판정 `new_review` 로 `entry` 의 감사 한 벌을 정한다.

    새 판정이 없으면 미해결 감사를 그대로 옮긴다 (요청 키 `<ko-path>@<ko_reviewed_at>`
    가 유지된다). 둘 다 있으면 현재 KO 를 새 기준 판본으로 다시 묶는다. 이때 옛
    지적은 FALSE 가 아니고, 인용문이 현재 KO 에 그대로 남았거나 인용문이 없는 것만
    옮긴다 — 인용문이 사라진 지적은 사용자가 그 문장을 고친 것이다. 감사 시각이
    바뀌므로 옛 요청 키로 걸린 체크·거절·대기 기록은 후속 워커가 stale 로 정리한다."""
    if not has_outstanding_ko_audit(prev):
        if new_review:
            record_ko_review(entry, ko_path, new_review)
        return
    for field in KO_AUDIT_FIELDS:
        if field in prev:
            entry[field] = prev[field]
    if not new_review:
        return
    ko_text = ko_path.read_text(encoding="utf-8")
    known = {o.get("claim") for o in new_review}
    kept = []
    for old in prev.get("verify_ko_typos_review") or []:
        if str(old.get("verdict") or "UNSURE").upper() == "FALSE" \
                or old.get("claim") in known:
            continue
        quote = str(old.get("quote") or "")
        if quote and quote not in ko_text:
            continue
        old = dict(old)
        old["line"] = ko_text.count("\n", 0, ko_text.find(quote)) + 1 if quote else None
        kept.append(old)
    for field in KO_AUDIT_FIELDS:
        entry.pop(field, None)
    record_ko_review(entry, ko_path, kept + list(new_review))
    log(f"KO-AUDIT ({key}): 미해결 감사와 합침 — 옛 지적 {len(kept)}건 유지, "
        f"새 지적 {len(new_review)}건, 기준 판본을 현재 KO 로 갱신")


def check_en(ko_text: str, en_text: str, verdict_text: str = "") -> dict:
    """EN 검증 한 벌. run_verify(Phase 4)와 폴리싱 패스가 같이 쓴다.

    결정론 검사 둘(lint_latex·lint_structure)을 돌리고, 수식 프로필이 어긋나는데
    `verdict_text` 가 비어 있을 때만 verify_math_mismatch 를 부른다. 폴리싱 패스는
    그 패스의 재시도 루프가 이미 받은 판정을 넘기므로 같은 질문을 두 번 하지 않는다.
    돌려주는 `fields` 는 state 항목에 그대로 얹는 검증 기록이고, `verified_at` 이
    찍히면 그 글은 Phase 4 를 떠난다.
    """
    # (디스플레이, 인라인) 프로필로 비교한다 — 총 개수만 보면 디스플레이가 인라인으로
    # 바뀐 것(합계 불변)을 놓친다. gap 계산·로그는 총합을 쓴다.
    ko_p = math_profile(_SUB_STRIP_RE.sub("", ko_text))
    en_p = math_profile(_SUB_STRIP_RE.sub("", en_text))
    lints = lint_latex(en_text)
    struct = lint_structure(ko_text, en_text)
    if ko_p != en_p and not verdict_text:
        verdict_text = verify_math_mismatch(ko_text, en_text, sum(ko_p), sum(en_p))
    return {
        "ko_p": ko_p, "en_p": en_p, "lints": lints, "struct": struct,
        "verdict": verdict_text,
        "fields": {
            "verified_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "verify_math_counts": [list(ko_p), list(en_p)],
            "verify_lints": lints[:20] or None,
            "verify_structure": struct[:20] or None,
        },
    }


def run_verify(state: dict, ko_path: Path, en_path: Path, key: str) -> int:
    """Read-only verification of an existing EN translation against KO.

    Deterministic LaTeX-corruption lints + the math-block semantic check (Claude
    only when block counts genuinely diverge). Records the outcome in state and
    notifies on problems. NEVER modifies the EN file. Marks `verified_at` so the
    post is checked at most once. 폴리싱 패스가 같은 검사(check_en)로 verified_at 을
    찍으므로, 여기 오는 것은 그 패스에서 검증을 못 마친 글뿐이다.
    """
    ko_text = ko_path.read_text(encoding="utf-8")
    en_text = en_path.read_text(encoding="utf-8")
    check = check_en(ko_text, en_text)
    ko_p, en_p = check["ko_p"], check["en_p"]
    ko_n, en_n = sum(ko_p), sum(en_p)
    lints, struct, verdict_text = check["lints"], check["struct"], check["verdict"]
    verdict_safe = bool(re.search(r"^VERDICT:\s*safe\b", verdict_text, re.M | re.I))
    ko_typos = extract_ko_typos(verdict_text)
    # `clean` is about the EN: a KO typo means the KO needs fixing, not the EN, so
    # it must not make the translation look defective. But it still has to be
    # surfaced, so it is checked separately at the early return below.
    clean = (not lints) and (not struct) and (ko_p == en_p or verdict_safe)

    entry = state["files"].get(key, {})
    entry.update(check["fields"])
    # 재검증이 같은 지적을 다시 짚지 못한 것은 해소가 아니다. 미해결 감사는 그대로
    # 두고(지우는 것은 후속 판정뿐), 새로 나온 KO-TYPOS 는 폴리싱과 같은 Codex 판정을
    # 거쳐 감사 한 벌에 넣어야 대시보드 체크가 후속 워커에 닿는다.
    prev = dict(entry)
    reviewed = {o.get("claim") for o in entry.get("verify_ko_typos_review") or []}
    findings = [f for f in {
        _finding_claim(f): f for f in ko_typo_findings(ko_typos)
    }.values() if _finding_claim(f) not in reviewed]
    new_review = review_ko_findings(ko_path, key, findings) if findings else []
    if has_outstanding_ko_audit(prev) or new_review:
        merge_ko_audit(prev, entry, ko_path, new_review, key)
    else:
        entry["verify_ko_typos"] = None
    if verdict_text:
        entry["verify_verdict"] = verdict_text[:4000]
    state["files"][key] = entry
    save_state(state)

    if clean and not ko_typos:
        log(f"VERIFY ({key}): clean (math ko={ko_n} en={en_n})")
        return 0

    head = []
    if struct:
        head.append(f"{len(struct)} structure")
    if lints:
        head.append(f"{len(lints)} latex-lint")
    if ko_typos:
        head.append(f"{len(ko_typos)} ko-typo")
    if verdict_text and not verdict_safe:
        head.append(verdict_text.splitlines()[0])
    log(f"VERIFY ({key}): FLAGGED — {'; '.join(head)}")
    for ln in struct:
        log(f"  STRUCT ({key}): {ln}")
    for ln in lints:
        log(f"  LINT ({key}): {ln}")
    for ln in ko_typos:
        log(f"  KO-TYPO ({key}): {ln}")
    for ln in verdict_text.splitlines():
        log(f"  VERIFY ({key}): {ln}")

    # Telegram policy. Three of the four signals always alert.
    #
    # Deterministic and therefore trustworthy: the latex-lints, and the structural
    # KO/EN comparison (a box that exists in KO and not in EN is a fact, not an
    # opinion).
    #
    # KO-typos also always alert. They are model-reported, but they point at the
    # *Korean*, and they were being dropped precisely because they ride along with
    # a SAFE verdict. A 2026-07-13 sweep of stored verdicts found 19 posts with
    # such reports (16 never surfaced); source-checking them confirmed 13 real KO
    # errors. False positives here cost one grep; the misses cost a wrong theorem
    # standing on the site for a year.
    #
    # The semantic "lossy" verdict is the unreliable one — false-positive-prone
    # (2026-06-04 audit: 0 real losses across 30 manually source-checked flags;
    # the model hallucinates diffs, misaligns pairs, and mistakes typo-correction
    # or math-mode→prose rephrasing for loss). So it alerts ONLY when the
    # math-block gap is large; a small gap is virtually always benign rephrasing
    # and is logged + recorded (above) for optional review, not pushed.
    #
    # Note the division of labour: the real losses found on 2026-07-12 (EN gone
    # stale after a KO edit) were all caught by `struct`, which needs no model.
    gap = abs(ko_n - en_n)
    semantic_flag = bool(verdict_text) and not verdict_safe
    big_gap = ko_n > 0 and gap / ko_n >= 0.15
    if not (lints or struct or ko_typos or (semantic_flag and big_gap)):
        return 0

    body = ""
    if struct:
        body += "STRUCTURE (deterministic):\n" + "\n".join(struct) + "\n"
    if ko_typos:
        body += "KO-TYPOS (fix the Korean, not the English):\n" + "\n".join(ko_typos) + "\n"
    if semantic_flag:
        body += verdict_text + "\n"
    if lints:
        body += "LINTS:\n" + "\n".join(lints)
    _notify(f"translation verify flagged: {key}", body[:1500], digest=True)
    return 0



# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def cmd_lint_structure() -> int:
    """Sweep every ko/en pair through the deterministic structural lint.

    Needs neither the model nor the state file, so it is safe to run any time —
    including before a translation, to see what the verify phase would flag."""
    n_bad = 0
    for ko in sorted(POSTS_ROOT.glob("*/ko/*.md")):
        en = find_en_counterpart(ko)
        if en is None or not en.exists():
            continue
        findings = lint_structure(ko.read_text(encoding="utf-8"),
                                  en.read_text(encoding="utf-8"))
        if not findings:
            continue
        n_bad += 1
        print(f"\n{ko.relative_to(BLOG_ROOT)}")
        for f in findings:
            print(f"   {f}")
    print(f"\n{n_bad} post(s) with structural KO/EN divergence")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--status",  action="store_true", help="print stats and exit")
    ap.add_argument("--dry-run", action="store_true", help="show next target without translating")
    ap.add_argument("--lint-structure", action="store_true",
                    help="compare ko/en theorem-box structure for every pair and exit "
                         "(deterministic, no model, no state)")
    ap.add_argument("--queue", action="store_true",
                    help="print the current per-phase queue as JSON and exit (read-only)")
    args = ap.parse_args()

    if args.lint_structure:
        return cmd_lint_structure()
    if args.queue:
        json.dump(queue_snapshot(load_state()), sys.stdout, ensure_ascii=False)
        return 0

    translator_bin = {
        "antigravity": AGY_BIN,
        "kimi": KIMI_BIN,
        "glm": GLM_BIN,
    }.get(TRANSLATOR_BACKEND)
    if translator_bin is None:
        log(f"unknown translator backend: {TRANSLATOR_BACKEND}")
        return 2
    if not Path(translator_bin).exists():
        log(f"{TRANSLATOR_BACKEND} CLI not found at {translator_bin}")
        return 2

    state = load_state()

    if args.status:
        return cmd_status(state)
    if args.dry_run:
        return cmd_dry_run(state)

    if not acquire_lock():
        log("another instance running, exit")
        return 0

    # 키 이관은 락을 잡은 직후 바로 굳힌다 — 이후 단계가 실패해도 이관은 남는다.
    # (--status·--dry-run 은 여기까지 오지 않으므로 읽기 전용이 유지된다.)
    if _migrated_keys:
        save_state(state)

    en_stale_tick()

    file_lease = None
    try:
        excluded: set[Path] = set()
        target = find_next_target(state, excluded)
        while target is not None:
            ko_path, en_path, _reason = target
            file_lease = try_acquire_file_locks([ko_path, en_path])
            if file_lease is not None:
                break
            log(f"content lock busy, skip target: {ko_path.relative_to(BLOG_ROOT)}")
            excluded.add(ko_path)
            target = find_next_target(state, excluded)
        if target is None:
            log("nothing pending (or every pending post is content-locked)")
            save_state(state)                # may have updated stub markers
            return 0
        ko_path, en_path, reason = target
        en_path.parent.mkdir(parents=True, exist_ok=True)
        key = str(ko_path.relative_to(BLOG_ROOT))

        if reason == "verify":
            return run_verify(state, ko_path, en_path, key)

        # Drift: try region-incremental re-translation first — only the <ins>
        # regions whose KO changed (vs the git baseline) go to the translator; unchanged
        # EN is kept verbatim so manual fixes survive. Falls back to a full
        # re-translation when there is no baseline or the result is not clean.
        if reason == "drift":
            inc_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
            try:
                inc = translate_drift_incremental(ko_path, en_path, inc_at)
            except subprocess.TimeoutExpired:
                inc = None
            except Exception as e:
                log(f"incremental drift error ({e!r}); full fallback")
                inc = None
            if inc is not None:
                assembled, in_chars, out_chars, n_re, n_tot = inc
                en_path.write_text(assembled, encoding="utf-8")
                clear_drift_flag(ko_path)
                warnings, gate_residual = _run_output_gate(
                    en_path, ko_path, key, [],
                )
                prev_entry = dict(state["files"].get(key) or {})
                state["files"][key] = {
                    "status": "done",
                    "last_attempt_ts": time.time(),
                    "en_path": str(en_path.relative_to(BLOG_ROOT)),
                    "ko_git_commit_ts": git_last_commit_ts(ko_path),
                    "translated_at": inc_at,
                    "in_chars": in_chars, "out_chars": out_chars,
                    "reason": "drift-incremental",
                    "regions_retranslated": n_re, "regions_total": n_tot,
                    "warnings": warnings or None,
                }
                merge_ko_audit(prev_entry, state["files"][key], ko_path, [], key)
                hangul_warns = [w for w in warnings if "Hangul" in w]
                if hangul_warns:
                    state["files"][key]["needs_review"] = hangul_warns
                state.pop("failure_notice", None)   # 엔진이 살아났다 — 다음 장애는 첫 통부터
                stats = state.setdefault("stats", {})
                stats["total_done"]      = stats.get("total_done", 0) + 1
                stats["total_in_chars"]  = stats.get("total_in_chars", 0) + in_chars
                stats["total_out_chars"] = stats.get("total_out_chars", 0) + out_chars
                save_state(state)
                record_en_sync(ko_path, "drift-incremental")
                log(f"DONE (incremental drift): {en_path.relative_to(BLOG_ROOT)} — "
                    f"re-translated {n_re}/{n_tot} region(s), kept {n_tot - n_re} "
                    f"(in={in_chars}c, out={out_chars}c)")
                gate_only = [item for item in gate_residual if item not in warnings]
                if warnings or gate_only:
                    body = [key, f"→ {en_path.relative_to(BLOG_ROOT)}", ""]
                    body += [f"• {warning}" for warning in warnings]
                    body += [f"• (게이트 잔여) {item}" for item in gate_only]
                    _notify(
                        "[translate-worker] drift-incremental warnings",
                        "\n".join(body),
                        digest=True,
                    )
                return 0
            log(f"drift: incremental unavailable for {key}, full re-translation")

        log(f"translating ({reason}): {key} → {en_path.relative_to(BLOG_ROOT)} (ko {ko_path.stat().st_size}B)")

        # Snapshot pre-polish EN once — needed across retries (verify diff target,
        # and translate() reads en_path for the polish prompt on every attempt).
        en_old_snapshot: Optional[str] = None
        if reason == "polish" and en_path.exists():
            en_old_snapshot = en_path.read_text(encoding="utf-8")

        translated_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
        translated = ""
        in_chars = out_chars = 0
        warnings: list = []
        verdict_text = ""
        lossy_history: list[tuple[int, str]] = []

        for attempt in range(1, MAX_TRANSLATE_ATTEMPTS + 1):
            warnings = []
            try:
                translated, in_chars, out_chars = translate(
                    ko_path, translated_at, reason=reason, en_path=en_path,
                    warnings=warnings,
                )
            except subprocess.TimeoutExpired:
                record_failure(state, key, f"timeout after {TRANSLATOR_TIMEOUT_SEC}s")
                save_state(state)
                log(f"FAILED: timeout (attempt {attempt})")
                return 1
            except Exception as e:
                record_failure(state, key, str(e))
                save_state(state)
                log(f"FAILED: {e!r} (attempt {attempt})")
                return 1

            for w in warnings:
                log(f"WARN ({key}) attempt {attempt}: {w}")

            math_warn = next(
                (w for w in warnings if w.startswith("math block count mismatch")),
                None,
            )
            if not math_warn:
                verdict_text = ""
                break

            ko_text = ko_path.read_text(encoding="utf-8")
            ko_n = sum(math_profile(_SUB_STRIP_RE.sub("", ko_text)))
            en_n = sum(math_profile(_SUB_STRIP_RE.sub("", translated)))
            log(f"VERIFY ({key}) attempt {attempt}/{MAX_TRANSLATE_ATTEMPTS}: "
                f"math mismatch ko={ko_n}/en={en_n}"
                + (" (with en_old)" if en_old_snapshot else ""))
            verdict_text = verify_math_mismatch(
                ko_text, translated, ko_n, en_n, en_old=en_old_snapshot,
            )
            for line in verdict_text.splitlines():
                log(f"VERIFY ({key}) attempt {attempt}: {line}")

            is_lossy = bool(re.search(
                r"^VERDICT:\s*lossy\b", verdict_text, re.MULTILINE | re.IGNORECASE
            ))
            if not is_lossy:
                break

            lossy_history.append((attempt, verdict_text))
            if attempt < MAX_TRANSLATE_ATTEMPTS:
                log(f"LOSSY verdict on attempt {attempt}, re-translating")
            else:
                log(f"LOSSY verdict persisted after {MAX_TRANSLATE_ATTEMPTS} attempts — accepting last")

        en_path.write_text(translated, encoding="utf-8")
        if reason in ("pending", "drift"):
            # consume the opt-in flag; don't re-drift. pending 도 지운다 — 방금
            # 현재 KO 로부터 EN 을 만들었으므로 drift 는 이미 해소된 상태이고,
            # 남겨 두면 다음 tick 이 같은 글을 통째로 재번역한다.
            clear_drift_flag(ko_path)
        # ── 게이트: 결정론 수리 → opus 잔여 수리 → 재검사 ─────────────────
        # 상태 기록·알림보다 **먼저** 돈다. 게이트가 고칠 수 있는 것까지 경고로
        # 올리면 이미 해소된 일로 알림이 나가고 needs_review 마커가 남는다.
        # 게이트 실패는 번역을 죽이지 않는다 — 커밋은 진행하고 잔여만 넘긴다.
        warnings, gate_residual = _run_output_gate(
            en_path, ko_path, key, warnings,
        )
        hangul_warns = [w for w in warnings if "Hangul" in w]

        # 폴리싱 패스가 곧 검증이다. Phase 4(run_verify)의 검사를 최종 EN 에 돌려
        # verified_at 을 함께 찍는다. 수식 판정은 위 재시도 루프의 것을 넘기므로,
        # 게이트가 수식을 바꿔 새로 어긋난 경우에만 다시 묻는다. 결정론 검사에 걸린
        # 것은 경고로 올려 아래 알림에 싣는다 (run_verify 와 같은 정책). 검사 자체가
        # 실패하면 기록을 남기지 않는다 — 그 글은 Phase 4 가 다시 본다.
        check = None
        if reason == "polish":
            try:
                check = check_en(ko_path.read_text(encoding="utf-8"),
                                 en_path.read_text(encoding="utf-8"), verdict_text)
            except Exception as e:
                log(f"VERIFY ({key}): inline check failed, left to Phase 4 — {_flat(e)[:180]}")
            else:
                verdict_text = check["verdict"]
                warnings += [f"latex-lint: {x}" for x in check["lints"]]
                warnings += [f"structure: {x}" for x in check["struct"]]
                log(f"VERIFY ({key}): checked with polish — "
                    f"{len(check['lints'])} latex-lint, {len(check['struct'])} structure, "
                    f"math ko={sum(check['ko_p'])} en={sum(check['en_p'])}")

        # 폴리싱 때마다 Antigravity가 KO 자체의 오류/설명 누락 후보를 별도로
        # 읽기 전용 생성한다. 기존 Claude 의미 검증이 낸 KO-TYPOS도 ERROR
        # 후보로 합친 뒤 Codex가 진위와 최소 수정안을 독립 판정한다.
        ko_review: List[dict] = []
        ko_findings = ko_typo_findings(extract_ko_typos(verdict_text))
        if reason == "polish":
            try:
                ko_findings.extend(audit_ko_source(ko_path, key))
            except Exception as e:
                audit_warning = f"KO source audit failed: {_flat(e)[:180]}"
                warnings.append(audit_warning)
                log(f"KO-AUDIT ({key}): {audit_warning}")
        ko_findings = list({
            _finding_claim(f): f for f in ko_findings
        }.values())
        if ko_findings:
            ko_review = review_ko_findings(ko_path, key, ko_findings)

        final_meta = en_translation_meta(en_path)
        prev_entry = dict(state["files"].get(key) or {})
        state["files"][key] = {
            "status": "done",
            "last_attempt_ts": time.time(),
            "en_path": str(en_path.relative_to(BLOG_ROOT)),
            "ko_git_commit_ts": git_last_commit_ts(ko_path),
            "translated_at": final_meta.get("translated_at", translated_at),
            "in_chars": in_chars,
            "out_chars": out_chars,
            "reason": reason,
            "warnings": warnings or None,
        }
        if reason == "polish":
            state["files"][key]["polished_at"] = final_meta.get(
                "last_polished_at", translated_at
            )
            if check is not None:
                state["files"][key].update(check["fields"])
            state["files"][key]["polish_source"] = final_meta.get(
                "translation_polish_source", TRANSLATION_POLISH_SOURCE_TAG
            )
        state.pop("failure_notice", None)   # 엔진이 살아났다 — 다음 장애는 첫 통부터
        record_en_sync(ko_path, reason)
        if lossy_history:
            state["files"][key]["lossy_retry_count"] = len(lossy_history)
        if verdict_text:
            state["files"][key]["verify_verdict"] = verdict_text[:4000]
        if hangul_warns:
            # 게이트를 거치고도 남은 한글만 여기 온다 — 임계 미만 한글 잔존·한글
            # 앵커는 정오 판단에 사람이 필요하다. 확인 후 손으로 지운다.
            state["files"][key]["needs_review"] = hangul_warns
        merge_ko_audit(prev_entry, state["files"][key], ko_path, ko_review, key)

        # 게이트가 못 고치고 남긴 것도 같은 알림에 싣는다 (한글 경고와 중복되지
        # 않게 warnings 에 없는 것만).
        gate_only = [x for x in gate_residual if x not in warnings]
        # Codex가 FALSE로 기각하지 못한 KO 지적은 모두 알린다. VALID는 확정
        # 오류/설명 누락이고, UNSURE·미검토는 사람이 확인할 대상으로 숨기지 않는다.
        ko_actionable = [o for o in ko_review
                         if o.get("verdict", "UNSURE") != "FALSE"]

        if warnings or gate_only or ko_actionable:
            # Suppress telegram only when the verdict is safe AND every warning
            # is a math-count mismatch ("safe" means the divergence is
            # rephrasing). Hangul warnings (residual prose, Korean anchors)
            # always notify — they need human review regardless of the math
            # verdict. minor / lossy / verify-failed still notify.
            verdict_safe = bool(
                verdict_text
                and re.search(r"^VERDICT:\s*safe\b",
                              verdict_text, re.MULTILINE | re.IGNORECASE)
            )
            only_math = not gate_only and not ko_actionable and all(
                w.startswith("math block count mismatch") for w in warnings
            )
            if verdict_safe and only_math:
                log(f"VERIFY ({key}): safe verdict — telegram suppressed")
            else:
                # KO 지적을 맨 앞에 둔다 — notify 가 3000자에서 뒤를 자르므로
                # 잘려도 되는 것(경고·verdict 전문)이 뒤로 간다.
                body_lines = [str(ko_path.relative_to(BLOG_ROOT / "_posts"))]
                if ko_review:
                    body_lines += [""] + _format_ko_review_notice(
                        ko_review, ko_actionable)
                # safe verdict 의 수식 개수 차이는 단독으로는 알림을 안 보내는
                # 잡음이다 — KO 지적에 얹혀 갈 때도 싣지 않는다.
                shown_warnings = [
                    w for w in warnings
                    if not (verdict_safe
                            and w.startswith("math block count mismatch"))
                ]
                if shown_warnings or gate_only:
                    body_lines += ["", "경고"]
                    body_lines += [f"• {w}" for w in shown_warnings]
                    body_lines += [f"• (게이트 잔여) {x}" for x in gate_only]
                if lossy_history:
                    final_lossy = bool(re.search(
                        r"^VERDICT:\s*lossy\b", verdict_text,
                        re.MULTILINE | re.IGNORECASE,
                    ))
                    body_lines += ["", (
                        f"LOSSY persisted on all {len(lossy_history)}/{MAX_TRANSLATE_ATTEMPTS} attempts"
                        if final_lossy else
                        f"recovered after {len(lossy_history)} lossy attempt(s)"
                    )]
                if verdict_text and not verdict_safe:
                    body_lines += ["", "--- claude verify (final) ---", verdict_text]
                title = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", ko_path.stem)
                title = title.replace("_", " ")
                _notify(
                    f"[translate-worker] {reason}: {title}",
                    "\n".join(body_lines),
                    digest=True,
                )
        stats = state.setdefault("stats", {})
        stats["total_done"]      = stats.get("total_done", 0) + 1
        stats["total_in_chars"]  = stats.get("total_in_chars",  0) + in_chars
        stats["total_out_chars"] = stats.get("total_out_chars", 0) + out_chars
        save_state(state)

        log(f"DONE: {en_path.relative_to(BLOG_ROOT)} (in={in_chars}c, out={out_chars}c)")
        commit_translation(ko_path, en_path, reason)

        # 이 글을 가리키던 유보(EN 미번역 대상) 섹션 앵커의 자가 치유. 수리된
        # 형제 파일은 커밋하지 않는다 — 워킹트리에 남아 다음 autopush 가 가져간다.
        try:
            from section_anchor_gate import sweep_target
            sres = sweep_target(en_path, apply=True)
            for ln in sres.log_lines:
                log(f"SWEEP ({key}): {ln}")
        except Exception as e:
            log(f"SWEEP exception (non-fatal): {_flat(e)[:160]}")

        # 폴리싱이 EN 제목을 바꿨으면 이 글을 인용하는 다른 EN 글의 `§옛 제목`을
        # 새 제목으로 맞춘다. 형제 파일은 위 sweep 과 같이 워킹트리에 남긴다.
        if reason == "polish" and en_old_snapshot:
            old_title = _extract_fm_scalar(_split_fm_block(en_old_snapshot)[0], "title")
            new_title = _extract_fm_scalar(
                _split_fm_block(en_path.read_text(encoding="utf-8"))[0], "title")
            if old_title and new_title and old_title != new_title:
                try:
                    from section_anchor_gate import sweep_title
                    tres = sweep_title(en_path, old_title, new_title, apply=True)
                    log(f"RETITLE ({key}): {old_title} → {new_title}, "
                        f"인용 {len(tres.repairs)}편 갱신")
                    for ln in tres.log_lines:
                        log(f"RETITLE ({key}): {ln}")
                except Exception as e:
                    log(f"RETITLE exception (non-fatal): {_flat(e)[:160]}")
        return 0
    finally:
        if file_lease is not None:
            file_lease.release()
        release_lock()
        if _verify_session_used:
            kill_verify_session()


if __name__ == "__main__":
    sys.exit(main())
