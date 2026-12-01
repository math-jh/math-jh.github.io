#!/usr/bin/env python3
"""Follow up dashboard-confirmed Korean fixes and synchronize the English post.

The dashboard checkbox is a request, not an acknowledgement.  Every request
present when a run starts is handled sequentially: Antigravity proposes the
narrowly scoped EN replacement from the scoped KO diff and the current KO, then
Codex sees the original finding, the KO/EN unified diffs, the current KO and the
final English text and judges two things separately.  Whether the Korean resolves
the finding is the author's part: if not, the request is rejected and unchecked.
Whether the English follows the corrected Korean is this worker's part: if every
proposal fails, the request stays checked and waits for the next run.
The author may attach a note to a request (dashboard, same request key); both
models receive it as the author's message, and it is removed with the request
once the follow-up passes.
Each queue item is removed only after its own passing check and successful
content commit; a waiting item does not block later requests in the same run.
"""

from __future__ import annotations

import difflib
import fcntl
import hashlib
import json
import os
import re
import subprocess
import tempfile
import time
from datetime import datetime, timezone
from pathlib import Path

import translate_worker as tw


REQUEST_STATE = Path.home() / ".local/state/blog_dashboard_kotypo.json"
# 대시보드가 쓰는 요청별 메모 {request_key: {"note", "at"}}. 쓰기는 대시보드
# server.py :: _kotypo_note 와 같은 flock 을 잡는다.
NOTE_STATE = Path.home() / ".local/state/blog_dashboard_kotypo_notes.json"
NOTE_LOCK = Path(f"{NOTE_STATE}.lock")
LOG_PREFIX = "KO-FOLLOWUP"
MAX_REPLACEMENTS = 12
MAX_PROPOSAL_ATTEMPTS = 2
FINDING_CHANGE_RADIUS = 2
# reviewed_candidate 의 결과
PASSED, KO_UNRESOLVED, EN_UNFAITHFUL = "passed", "ko-unresolved", "en-unfaithful"


def log(message: str) -> None:
    tw.log(f"{LOG_PREFIX}: {message}")


def _sha(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _read_json(path: Path) -> dict:
    try:
        value = json.loads(path.read_text(encoding="utf-8"))
        return value if isinstance(value, dict) else {}
    except (OSError, json.JSONDecodeError):
        return {}


def _write_json(path: Path, value: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(value, indent=2, ensure_ascii=False), encoding="utf-8")
    tmp.replace(path)


def _author_note(request_key: str) -> str:
    entry = _read_json(NOTE_STATE).get(request_key)
    return str(entry.get("note") or "").strip() if isinstance(entry, dict) else ""


def _drop_note(request_key: str) -> None:
    with open(NOTE_LOCK, "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        notes = _read_json(NOTE_STATE)
        if notes.pop(request_key, None) is not None:
            _write_json(NOTE_STATE, notes)


def _prune_notes(files: dict) -> None:
    """지적이 해소됐거나 재감사로 키가 바뀐 메모를 지운다 (체크 여부와 무관)."""
    with open(NOTE_LOCK, "w") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        notes = _read_json(NOTE_STATE)
        live = {
            f"{path}@{entry.get('ko_reviewed_at')}"
            for path, entry in files.items()
            if entry.get("ko_reviewed_at") and entry.get("verify_ko_typos_review")
        }
        orphan = [key for key in notes if key not in live]
        if orphan:
            for key in orphan:
                notes.pop(key)
            _write_json(NOTE_STATE, notes)
            log(f"orphan note {len(orphan)}건 정리")


def _repair_latex_controls(value):
    """Repair legacy model JSON where `\\times` decoded as TAB + ``imes``."""
    if isinstance(value, str):
        return value.replace("\times", r"\times")
    if isinstance(value, list):
        return [_repair_latex_controls(v) for v in value]
    if isinstance(value, dict):
        return {k: _repair_latex_controls(v) for k, v in value.items()}
    return value


def _line_for_quote(text: str, quote: str) -> int | None:
    pos = text.find(quote)
    return text.count("\n", 0, pos) + 1 if pos >= 0 else None


def _diff(old: str, new: str, old_name: str, new_name: str) -> str:
    lines = difflib.unified_diff(
        old.splitlines(), new.splitlines(), fromfile=old_name, tofile=new_name,
        lineterm="", n=4,
    )
    return "\n".join(lines) or "(no changes)"


def _finding_line_spans(baseline: str, findings: list[dict]) -> list[tuple[int, int]]:
    """Return zero-based baseline line spans occupied by actionable findings."""
    spans = []
    for finding in findings:
        quote = str(finding.get("quote") or "")
        pos = baseline.find(quote) if quote else -1
        if pos >= 0:
            start = baseline.count("\n", 0, pos)
            spans.append((start, start + quote.count("\n") + 1))
            continue
        try:
            start = max(0, int(finding.get("line")) - 1)
        except (TypeError, ValueError):
            continue
        spans.append((start, start + 1))
    return spans


def _scoped_ko_diff(
    baseline: str, current: str, findings: list[dict], path: str,
) -> str:
    """Show only changes at the findings, not unrelated edits in the post.

    Follow-up review owns the correction identified by each finding. Link
    metadata or prose edited elsewhere belongs to its own workflow and must not
    make this request pass or fail. Such edits are folded into the old side, so
    they never show as changes and every context line is the current text; a
    definition rewritten just outside the radius must not reappear in its
    pre-edit wording beside the corrected statement.
    """
    before = baseline.splitlines(keepends=True)
    after = current.splitlines(keepends=True)
    spans = _finding_line_spans(baseline, findings)
    if not spans:
        return "(no changes)"

    matcher = difflib.SequenceMatcher(None, before, after, autojunk=False)
    scoped = []
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == "equal":
            scoped.extend(before[i1:i2])
            continue
        # Replacements/deletions occupy [i1, i2); insertions sit at i1.
        change_start = i1
        change_end = max(i1 + 1, i2)
        relevant = any(
            change_start < end + FINDING_CHANGE_RADIUS
            and change_end > start - FINDING_CHANGE_RADIUS
            for start, end in spans
        )
        scoped.extend(before[i1:i2] if relevant else after[j1:j2])

    return _diff("".join(scoped), current, f"a/{path}", f"b/{path}")


def _fallback_ko_base(path: str, reviewed_at: str) -> str | None:
    cmd = ["git", "rev-list", "-1"]
    if reviewed_at:
        cmd.append(f"--before={reviewed_at}")
    cmd.extend(["HEAD", "--", path])
    proc = subprocess.run(cmd, cwd=tw.BLOG_ROOT, capture_output=True, text=True)
    commit = proc.stdout.strip()
    if proc.returncode != 0 or not commit:
        return None
    shown = subprocess.run(
        ["git", "show", f"{commit}:{path}"], cwd=tw.BLOG_ROOT,
        capture_output=True, text=True,
    )
    return shown.stdout if shown.returncode == 0 else None


def _actionable_findings(entry: dict, baseline: str) -> list[dict]:
    out = []
    for raw in entry.get("verify_ko_typos_review") or []:
        finding = _repair_latex_controls(dict(raw))
        if str(finding.get("verdict") or "UNSURE").upper() == "FALSE":
            continue
        if not finding.get("line"):
            finding["line"] = _line_for_quote(baseline, str(finding.get("quote") or ""))
        out.append(finding)
    return out


ANTIGRAVITY_PROMPT = """You are applying a narrowly scoped follow-up to an English mathematics post.

The Korean author edited the KO file in response to the original reviewed findings.
Use the KO unified diff and those findings to update the current English file. Make
only English changes required by the accepted KO changes. Preserve every unrelated
byte, all LaTeX, Jekyll syntax, anchors, references, and translation provenance.
Do not correct or enrich anything outside the original findings.

CURRENT KO is the whole corrected Korean post. The KO DIFF shows only the changes
nearest each finding, so a correction placed a few lines away (after a display, in
the paragraph following a box) may be missing from it. Whenever you change the
English for a finding, take its content and wording from the corresponding passage
of CURRENT KO, never from your own reconstruction of the mathematics.

AUTHOR NOTE is a message from the Korean author about this follow-up (for
example, how a finding was resolved, why a finding was left unchanged, or how
the English should read). Follow it for the English where it stays within the
original findings and the corrected Korean.

If REVIEW FEEDBACK is present, the previous proposal failed final review. Make a
new replacement plan from CURRENT EN that directly resolves that feedback while
remaining within the original findings.

Output the replacements as plain-text blocks and nothing else, one block each:

<<<OLD
exact unique substring of CURRENT EN, copied character for character
===NEW
its replacement
>>>END

Copy text and LaTeX exactly as they appear, with every `$` and single
backslashes; escape nothing. Each OLD must occur exactly once in CURRENT EN. If
the English already expresses the corrected Korean, output only NO CHANGES.

ORIGINAL FINDINGS:
@@FINDINGS@@

KO DIFF (audit baseline -> current):
@@KO_DIFF@@

AUTHOR NOTE:
@@AUTHOR_NOTE@@

REVIEW FEEDBACK:
@@REVIEW_FEEDBACK@@

CURRENT KO:
--- BEGIN CURRENT KO ---
@@CURRENT_KO@@
--- END CURRENT KO ---

CURRENT EN:
--- BEGIN EN ---
@@CURRENT_EN@@
--- END EN ---
"""


# 치환안은 JSON 이 아니라 구분자 블록으로 받는다. LaTeX 를 JSON 문자열로 이스케이프해
# 내게 하면 모델이 `$` 를 흘려(`$\lambda$` → `\lambda`) OLD 가 EN 과 어긋난다.
# 같은 본문을 블록으로 옮기게 하면 바이트 단위로 보존된다.
_REPLACEMENT_BLOCK_RE = re.compile(r"<<<OLD\n(.*?)\n===NEW\n(.*?)\n?>>>END", re.DOTALL)


def _parse_replacements(out: str) -> list[tuple[str, str]]:
    blocks = _REPLACEMENT_BLOCK_RE.findall(out)
    if not blocks:
        if out.strip() == "NO CHANGES":
            return []
        raise RuntimeError(f"Antigravity returned no replacement blocks: {out[:200]!r}")
    return blocks


def antigravity_candidate(
    current_en: str, findings: list[dict], ko_diff: str,
    review_feedback: str = "", author_note: str = "", current_ko: str = "",
) -> str:
    prompt = (ANTIGRAVITY_PROMPT
              .replace("@@FINDINGS@@", json.dumps(findings, ensure_ascii=False, indent=2))
              .replace("@@KO_DIFF@@", ko_diff)
              .replace("@@AUTHOR_NOTE@@", author_note or "(none)")
              .replace("@@REVIEW_FEEDBACK@@", review_feedback or "(none; first proposal)")
              .replace("@@CURRENT_EN@@", current_en)
              .replace("@@CURRENT_KO@@", current_ko or "(not provided)"))
    replacements = _parse_replacements(tw.call_translator(prompt, thinking=False))
    if len(replacements) > MAX_REPLACEMENTS:
        raise RuntimeError("Antigravity returned an invalid replacement list")
    candidate = current_en
    for idx, (old, new) in enumerate(replacements, 1):
        if not old:
            raise RuntimeError(f"Antigravity replacement {idx}/{len(replacements)}: old 가 비었음")
        if candidate.count(old) != 1:
            raise RuntimeError(_replacement_miss(candidate, old, idx, len(replacements)))
        candidate = candidate.replace(old, new, 1)
    return candidate


def _replacement_miss(text: str, old: str, idx: int, total: int) -> str:
    """Say why `old` cannot be applied: duplicated, or where it stops matching.

    For a miss, the longest prefix of `old` present in `text` locates the first
    differing character; repr() keeps a literal backslash-n distinct from a
    newline, which is the usual way a JSON-decoded LaTeX string drifts.
    """
    head = f"Antigravity replacement {idx}/{total}:"
    hits = text.count(old)
    if hits:
        return f"{head} old 가 EN 에 {hits}곳 일치 {old[:100]!r}"
    lo, hi = 0, len(old)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if old[:mid] in text:
            lo = mid
        else:
            hi = mid - 1
    at = text.find(old[:lo]) + lo
    return (f"{head} old 가 EN 에 없음 — 앞 {lo}/{len(old)}자 일치, "
            f"이어서 old {old[lo:lo + 30]!r} · EN {text[at:at + 30]!r}")


CODEX_PROMPT = """Review one completed Korean-source correction and its English follow-up.

You receive the original reviewed findings, the two unified diffs, the current
Korean post, and the final English text after the proposed follow-up. Judge two
things separately: whether the corrected Korean resolves the original issue, and
whether the final English faithfully reflects that resolved Korean meaning without
invention, omission, or unrelated rewriting. The KO diff is deliberately scoped to the finding: edits
elsewhere in the post are folded into its context, so its context lines are the
current Korean text. CURRENT KO is the whole Korean post as it now stands; read
it for definitions and earlier statements the corrected passage relies on that
lie outside the diff. Do not judge other edits in the post; in particular,
another link's data-lid metadata belongs to a separate link-level workflow. When
the EN diff is empty, inspect FINAL EN rather than assuming the correction is
missing: it is acceptable only when FINAL EN already expresses the corrected
meaning. Do not use outside mathematical knowledge to broaden the requested
correction. Do not fail harmless spelling, punctuation, or synonymous terminology
cleanup within the same edited sentence; fail only an unrelated semantic change or
an English change unsupported by the corrected KO.

AUTHOR NOTE, when present, is the Korean author's message to you about this
follow-up. What the author decides is final for everything except mathematical
truth. When the note says a finding needs no Korean change, or will be resolved
only partially, accept that for any finding that is not a mathematical falsehood
in the Korean: terminology, the language or gloss form of a term, notation and
the blog's macros, style, and how much explanation or detail the post gives are
the author's editorial decisions, and such a finding passes on the author's word
alone. Only when the finding says the Korean states something mathematically
false may you weigh the note's reasoning, and fail it if the note gives no sound
reason the post supports. If the note explains how the KO diff resolves a
finding, check that the diff actually does so. The English must still follow
the Korean as it now stands: fail English that adds content the Korean does not
have. Address the note in "why", in Korean.

Return JSON only:
{"ko_resolved":true,"en_faithful":true,"why":"short concrete reason"}

`ko_resolved` answers the first question alone: does the Korean as it now stands
(CURRENT KO; the KO DIFF shows the changes nearest each finding and can omit a
correction placed a few lines away) resolve every original finding? That is the
author's part. `en_faithful` answers the second alone: does FINAL EN faithfully
reflect the resolved Korean for those findings? That is the follow-up's part, and
a defect in the English is never a reason to set `ko_resolved` to false. In "why",
write in Korean what the Korean still lacks when `ko_resolved` is false, and
otherwise what the English must change when `en_faithful` is false.

ORIGINAL FINDINGS:
@@FINDINGS@@

KO DIFF:
@@KO_DIFF@@

AUTHOR NOTE:
@@AUTHOR_NOTE@@

EN DIFF:
@@EN_DIFF@@

CURRENT KO:
--- BEGIN CURRENT KO ---
@@CURRENT_KO@@
--- END CURRENT KO ---

FINAL EN:
--- BEGIN FINAL EN ---
@@FINAL_EN@@
--- END FINAL EN ---
"""


def codex_pass(
    findings: list[dict], ko_diff: str, en_diff: str, final_en: str,
    author_note: str = "", current_ko: str = "",
) -> tuple[bool, bool, str]:
    """Codex 판정 `(ko_resolved, en_faithful, why)`.

    두 판정은 책임이 다르다. KO 가 지적을 해소했는지는 저자 몫이라 False 면 요청을
    거절하고, EN 이 그 KO 를 따르는지는 이 워커 몫이라 False 면 EN 을 다시 만든다."""
    prompt = (CODEX_PROMPT
              .replace("@@FINDINGS@@", json.dumps(findings, ensure_ascii=False, indent=2))
              .replace("@@KO_DIFF@@", ko_diff)
              .replace("@@AUTHOR_NOTE@@", author_note or "(none)")
              .replace("@@EN_DIFF@@", en_diff)
              .replace("@@FINAL_EN@@", final_en)
              .replace("@@CURRENT_KO@@", current_ko or "(not provided)"))
    with tempfile.TemporaryDirectory(prefix="codex-ko-followup-") as tmp:
        out_path = Path(tmp) / "last-message.json"
        proc = subprocess.run(
            [tw.CODEX_BIN, "exec",
             *(["--model", tw.CODEX_REVIEW_MODEL] if tw.CODEX_REVIEW_MODEL else []),
             "-c", f'model_reasoning_effort="{tw.CODEX_REVIEW_EFFORT}"',
             "--sandbox", "read-only", "--skip-git-repo-check", "--ephemeral",
             "--color", "never", "--output-last-message", str(out_path), "-"],
            input=prompt, capture_output=True, text=True,
            timeout=tw.CODEX_REVIEW_TIMEOUT_SEC, cwd=tmp,
        )
        if proc.returncode != 0 or not out_path.exists():
            raise RuntimeError(
                f"Codex follow-up exited {proc.returncode}: {tw._flat(proc.stderr)[:180]}"
            )
        payload = tw._parse_json_object(out_path.read_text(encoding="utf-8"))
    if not isinstance(payload, dict) \
            or not isinstance(payload.get("ko_resolved"), bool) \
            or not isinstance(payload.get("en_faithful"), bool):
        raise RuntimeError("Codex returned an invalid follow-up JSON shape")
    return (payload["ko_resolved"], payload["en_faithful"],
            str(payload.get("why") or "").strip()[:500])


def reviewed_candidate(
    current_en: str, current_ko: str, baseline: str, findings: list[dict],
    ko_diff: str, path: str, en_rel: str, author_note: str = "",
) -> tuple[str, str, str]:
    """Propose EN from the original text, feeding one rejection back for repair.

    Returns `(candidate, status, why)`. `status` is PASSED, KO_UNRESOLVED (the
    author's correction does not resolve a finding — no EN attempt can fix that)
    or EN_UNFAITHFUL (every EN proposal failed review — the follow-up's own part)."""
    old_lints = set(tw.lint_latex(current_en))
    old_struct = set(tw.lint_structure(baseline, current_en))
    feedback = ""
    candidate = current_en
    why = ""
    for attempt in range(1, MAX_PROPOSAL_ATTEMPTS + 1):
        candidate = antigravity_candidate(
            current_en, findings, ko_diff, review_feedback=feedback,
            author_note=author_note, current_ko=current_ko,
        )
        warnings: list[str] = []
        hard_error = tw.validate_translation(
            candidate, ko_content=current_ko, reason="polish",
            en_current=current_en, warnings=warnings,
        )
        new_lints = set(tw.lint_latex(candidate)) - old_lints
        new_struct = set(tw.lint_structure(current_ko, candidate)) - old_struct
        if hard_error or new_lints or new_struct:
            detail = hard_error or next(iter(new_lints or new_struct))
            raise RuntimeError(f"deterministic gate: {detail}")
        en_diff = _diff(current_en, candidate, f"a/{en_rel}", f"b/{en_rel}")
        ko_resolved, en_faithful, why = codex_pass(
            findings, ko_diff, en_diff, candidate, author_note, current_ko=current_ko,
        )
        if not ko_resolved:
            return candidate, KO_UNRESOLVED, why
        if en_faithful:
            return candidate, PASSED, why
        feedback = why
        if attempt < MAX_PROPOSAL_ATTEMPTS:
            log(f"RETRY {path}: Codex 피드백으로 EN 수정안 재생성 — {tw._flat(why)}")
    return candidate, EN_UNFAITHFUL, why


def _acquire_autopush_lock() -> int | None:
    deadline = time.time() + tw.COMMIT_LOCK_WAIT_SEC
    fd = os.open(str(tw.AUTOPUSH_LOCK), os.O_CREAT | os.O_RDWR)
    while True:
        try:
            fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
            return fd
        except OSError:
            if time.time() >= deadline:
                os.close(fd)
                return None
            time.sleep(5)


def _commit_pair(ko_path: Path, en_path: Path) -> tuple[bool, str]:
    rel_ko = str(ko_path.relative_to(tw.BLOG_ROOT))
    rel_en = str(en_path.relative_to(tw.BLOG_ROOT))
    changed = subprocess.run(
        ["git", "diff", "--quiet", "--", rel_ko, rel_en], cwd=tw.BLOG_ROOT,
    ).returncode != 0
    if not changed:
        return True, "already committed"
    name = subprocess.run(
        ["git", "config", "user.name"], cwd=tw.BLOG_ROOT,
        capture_output=True, text=True,
    ).stdout.strip() or "Junhyeok Kim"
    email = subprocess.run(
        ["git", "config", "user.email"], cwd=tw.BLOG_ROOT,
        capture_output=True, text=True,
    ).stdout.strip() or "math-jh@users.noreply.github.com"
    env = {
        **os.environ,
        "GIT_AUTHOR_NAME": name,
        "GIT_AUTHOR_EMAIL": email,
        "GIT_COMMITTER_NAME": "Claude",
        "GIT_COMMITTER_EMAIL": "noreply@anthropic.com",
    }
    title = tw._post_title(en_path)
    proc = subprocess.run(
        ["git", "commit", "--only", "-m",
         "[Cron] Audit\n\n"
         f"KO 수정 반영 및 EN 동기화: {title}\n",
         "--", rel_ko, rel_en],
        cwd=tw.BLOG_ROOT, capture_output=True, text=True, env=env,
    )
    return proc.returncode == 0, tw._flat(proc.stderr or proc.stdout)[:300]


def _clear_completed(entry: dict) -> None:
    for key in tw.KO_AUDIT_FIELDS:
        entry.pop(key, None)
    entry["ko_followup_completed_at"] = datetime.now(timezone.utc).isoformat(
        timespec="seconds"
    )


def _record_rejection(
    request_key: str, path: str, entry: dict, state: dict, why: str,
) -> None:
    """Keep the finding visible, uncheck its request, and expose the verdict."""
    reason = tw._flat(why)[:500]
    entry["ko_followup_rejected_at"] = datetime.now(timezone.utc).isoformat(
        timespec="seconds"
    )
    entry["ko_followup_rejection_reason"] = reason
    entry["ko_followup_rejected_request"] = request_key
    entry.pop("ko_followup_wait", None)
    tw.save_state(state)
    latest = _read_json(REQUEST_STATE)
    latest.pop(request_key, None)
    _write_json(REQUEST_STATE, latest)
    log(f"REJECT {path}: KO 가 지적을 해소하지 못함, 체크 해제·KO 수정 후 재요청 — {reason}")


def _record_wait(
    request_key: str, path: str, entry: dict, state: dict, reason: str,
) -> None:
    """Keep the request checked and count consecutive WAITs for the dashboard.

    `ko_followup_wait` = {request, count, at, reason}. The count continues only
    while the request key is the same; a pass or rejection removes the record,
    and run_all drops it once the request is unchecked.
    """
    reason = tw._flat(reason)[:240]
    prev = entry.get("ko_followup_wait")
    count = 1
    if isinstance(prev, dict) and prev.get("request") == request_key:
        count = int(prev.get("count") or 0) + 1
    entry["ko_followup_wait"] = dict(
        request=request_key, count=count, reason=reason,
        at=datetime.now(timezone.utc).isoformat(timespec="seconds"),
    )
    tw.save_state(state)
    log(f"WAIT {path}: {reason}")


def _process_target(target: tuple, state: dict) -> int:
    _request_key, path, _reviewed_at, entry = target
    ko_path = tw.BLOG_ROOT / path
    en_path = tw.BLOG_ROOT / (entry.get("en_path") or "")
    lease = tw.try_acquire_file_locks([ko_path, en_path])
    if lease is None:
        log(f"SKIP {path}: KO/EN content lock 사용 중")
        return 0
    try:
        return _process_target_locked(target, state)
    finally:
        lease.release()


def _process_target_locked(target: tuple, state: dict) -> int:
    request_key, path, reviewed_at, entry = target
    ko_path = tw.BLOG_ROOT / path
    en_rel = entry.get("en_path") or ""
    en_path = tw.BLOG_ROOT / en_rel
    if not ko_path.is_file() or not en_path.is_file():
        _record_wait(request_key, path, entry, state, "KO/EN 파일을 찾지 못함")
        return 1

    baseline = entry.get("ko_review_base_content") or _fallback_ko_base(path, reviewed_at)
    if baseline is None:
        _record_wait(request_key, path, entry, state, "KO 감사 기준 판본을 복원하지 못함")
        return 1
    findings = _actionable_findings(entry, baseline)
    if not findings:
        _record_wait(request_key, path, entry, state, "검증할 유효 지적이 없음")
        return 1

    current_ko = ko_path.read_text(encoding="utf-8")
    current_en = en_path.read_text(encoding="utf-8")
    # 메모가 있으면 KO 를 안 고친 요청도 판정으로 보낸다 — "이 지적은 의도된
    # 표현"처럼 고치지 않는 이유를 메모로 전하는 경우다. Codex 가 그 근거를 판정한다.
    author_note = _author_note(request_key)
    ko_diff = _scoped_ko_diff(baseline, current_ko, findings, path)
    if ko_diff == "(no changes)" and not author_note:
        full_ko_diff = _diff(baseline, current_ko, f"a/{path}", f"b/{path}")
        if full_ko_diff == "(no changes)":
            _record_wait(request_key, path, entry, state, "체크 후 KO 변경이 없음")
        else:
            _record_wait(request_key, path, entry, state, "다른 변경은 있으나 지적 위치의 KO 변경이 없음")
        return 0

    log(f"START {path}: 지적 {len(findings)}건, Antigravity EN 반영"
        + (f" · 메모 {len(author_note)}자" if author_note else ""))
    try:
        candidate, status, why = reviewed_candidate(
            current_en, current_ko, baseline, findings, ko_diff, path, en_rel,
            author_note=author_note,
        )
    except Exception as exc:
        _record_wait(request_key, path, entry, state, str(exc))
        return 1
    if status == KO_UNRESOLVED:
        _record_rejection(request_key, path, entry, state, why)
        return 0
    if status == EN_UNFAITHFUL:
        # KO 는 지적을 해소했다. 실패한 것은 이 워커의 EN 반영이므로 사용자 요청은
        # 그대로 두고 다음 실행에서 다시 만든다 (막힘 표시는 _record_wait 의 횟수).
        _record_wait(request_key, path, entry, state, f"EN 반영이 판정을 통과하지 못함 — {why}")
        return 0

    fd = _acquire_autopush_lock()
    if fd is None:
        _record_wait(request_key, path, entry, state, "autopush 락을 얻지 못함")
        return 1
    try:
        if _sha(ko_path.read_text(encoding="utf-8")) != _sha(current_ko) \
                or _sha(en_path.read_text(encoding="utf-8")) != _sha(current_en):
            _record_wait(request_key, path, entry, state, "검증 중 KO/EN 파일이 다시 바뀜")
            return 1
        en_path.write_text(candidate, encoding="utf-8")
        committed, detail = _commit_pair(ko_path, en_path)
        if not committed:
            en_path.write_text(current_en, encoding="utf-8")
            subprocess.run(
                ["git", "reset", "-q", "--", str(en_path.relative_to(tw.BLOG_ROOT))],
                cwd=tw.BLOG_ROOT,
            )
            _record_wait(request_key, path, entry, state, f"커밋 실패 — {detail}")
            return 1
    finally:
        os.close(fd)

    _clear_completed(entry)
    _drop_note(request_key)
    entry["reason"] = "ko-followup"
    entry["ko_git_commit_ts"] = tw.git_last_commit_ts(ko_path)
    tw.save_state(state)
    tw.record_en_sync(ko_path, "ko-followup")
    latest = _read_json(REQUEST_STATE)
    latest.pop(request_key, None)
    _write_json(REQUEST_STATE, latest)
    log(f"PASS {path}: KO·EN diff 승인, 큐 제거 — {tw._flat(why)}")
    return 0


def run_all() -> int:
    requests = _read_json(REQUEST_STATE)
    state = tw.load_state()
    # main() already holds the shared translation lock.  Persist path-key
    # migrations even when the follow-up queue is empty; otherwise every
    # follow-up tick rediscovers and logs the same rename until the primary
    # translation worker happens to run.
    if tw._migrated_keys:
        tw.save_state(state)
    files = state.get("files", {})
    _prune_notes(files)
    # 체크가 풀린 요청의 WAIT 기록은 대시보드 표시 근거가 사라졌으니 지운다.
    unchecked = [entry for entry in files.values()
                 if isinstance(entry.get("ko_followup_wait"), dict)
                 and entry["ko_followup_wait"].get("request") not in requests]
    for entry in unchecked:
        entry.pop("ko_followup_wait")
    if unchecked:
        tw.save_state(state)

    targets = []
    stale = []
    for request_key in requests:
        path, sep, reviewed_at = request_key.rpartition("@")
        entry = files.get(path)
        if not sep or not entry or entry.get("ko_reviewed_at", "") != reviewed_at:
            stale.append(request_key)
            continue
        targets.append((request_key, path, reviewed_at, entry))
    if stale:
        latest = _read_json(REQUEST_STATE)
        for key in stale:
            latest.pop(key, None)
        _write_json(REQUEST_STATE, latest)
        log(f"stale request {len(stale)}건 정리")
    if not targets:
        log("nothing requested")
        return 0

    rc = 0
    log(f"batch start: {len(targets)}건")
    for target in targets:
        try:
            rc = max(rc, _process_target(target, state))
        except Exception as exc:
            # An unexpected per-item problem must not strand unrelated checked
            # requests until the next four-hour tick.
            rc = 1
            request_key, path, _reviewed_at, entry = target
            _record_wait(request_key, path, entry, state, f"unexpected {exc}")
    remaining = _read_json(REQUEST_STATE)
    removed = [(key, entry) for key, _path, _reviewed, entry in targets
               if key not in remaining]
    rejected = sum(entry.get("ko_followup_rejected_request") == key
                   for key, entry in removed)
    approved = len(removed) - rejected
    waiting = len(targets) - len(removed)
    log(f"batch done: 승인 {approved}건, 거절 {rejected}건, 대기 {waiting}건")
    return rc


def main() -> int:
    if not Path(tw.AGY_BIN).exists() or not Path(tw.CODEX_BIN).exists():
        log("translator or Codex CLI missing")
        return 2
    if not tw.acquire_lock():
        log("another translation instance running, exit")
        return 0
    try:
        return run_all()
    finally:
        tw.release_lock()


if __name__ == "__main__":
    raise SystemExit(main())
