#!/usr/bin/env python3
"""Nightly tiebreak: Fable rules the human queue's disputes that the precedents settle.

The human queue (``queue["human"]``) holds links on which the three models split.
Until 2026-12-22 a session ruled them by hand ("링크 타이브레이크 부탁해", about ten
times between 11-10 and 12-06).  The classifier tick now calls ``run_one`` after
the digest and recheck steps, during the night window only (``HOURS``, KST):

1. Pick up to ``BATCH`` waiting links, a unit at a time, skipping links Fable has
   already looked at (``tiebreak-auto.json``) unless their queue item changed.
2. Build each link's dossier in code — the source article, the target excerpt, the
   three models' Step 1/Step 4 answers, criteria.md, every live precedent plus the
   promoted ones the dossier cites, the open issues, past rulings under the same
   precedents and of the same article, and the "틀렸던 선" note of this folder's
   CLAUDE.md — and ask Fable once, without tools, for a JSON verdict per link.
3. A verdict is applied only when it is settled.  Code demotes it to ambiguous when
   Fable says so, when its basis cites neither a precedent nor a criteria clause,
   or when it goes against a two-vote majority (the cases the manual reports
   surfaced as "내 해석으로 가른 자리").
4. Settled verdicts are written the way the manual tiebreak wrote them (this
   folder's CLAUDE.md): settled ``how: "tiebreak"``, ledger value, unit record
   ``final.by = "fable-tiebreak"``, a ``tiebreak.jsonl`` row with source
   ``cron-YYYYMMDD``.  The tick commits the ledger.
5. Ambiguous ones stay in the human queue for the user; their recommendation and
   the contested point go to ``tiebreak-auto.json`` and to one review file in
   Exchange (``REVIEW_PATH``), answerable in chat as ``<lid> req|weak|fwd`` or on
   the dashboard.  A link the user sent back (dashboard 되돌리기) after an
   automatic ruling is never ruled again automatically.

``--dry-run`` and ``--backtest`` call Fable without writing anything.  Billing goes
the way of every cron Claude call: the plan's API credits when ``claude-credit
route`` says so, else the subscription (Fable's own limit is not in the quota
snapshots; a refusal is a soft skip until the next tick).  Log wording: "error" and
"failed" only for real failures — the dashboard reads them.
"""
from __future__ import annotations

import argparse
import collections
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

import linkdep_core as core
import linkdep_book as book
import linkdep_models as models
import linkdep_pipeline as pipe
import linkdep_prompts as sp
import linkdep_store as store
import linkdep_units as units

log = core.log
HERE = Path(__file__).resolve().parent
MODEL = os.environ.get("DEPENDENCY_TIEBREAK_MODEL", "fable")      # alias, not an ID
HOURS = os.environ.get("DEPENDENCY_TIEBREAK_HOURS", "1-6")        # [lo, hi) hours; "" turns the step off
BATCH = int(os.environ.get("DEPENDENCY_TIEBREAK_BATCH", "8"))
NIGHT_CAP = int(os.environ.get("DEPENDENCY_TIEBREAK_NIGHT_CAP", "24"))
NIGHT_ATTEMPTS = 3
TIMEOUT = int(os.environ.get("DEPENDENCY_TIEBREAK_TIMEOUT", "2700"))
STATE_PATH = store.STATE_DIR / "tiebreak-auto.json"
TIEBREAK_LOG = store.STATE_DIR / "tiebreak.jsonl"
REVIEW_PATH = Path(os.environ.get(
    "DEPENDENCY_TIEBREAK_REVIEW",
    str(Path.home() / "Documents" / "Exchange" / "linkdep-tiebreak-review.md")))
BACKUP_DIR = Path.home() / ".local" / "state" / "infra-backups" / "linkdep-tiebreak"
BACKUP_KEEP = 10
CREDIT_CALLER = "linkdep-tiebreak"
RELATIONS = ("required", "weak", "forward")
BASIS_RE = re.compile(r"P-\d{4}|criteria|기준")
SOFT_RE = re.compile(r"usage limit|rate limit|limit reached|overloaded|quota|try again|"
                     r"resets? at|529|429", re.I)
STEP1_KEYS = ("preview", "need", "need_kind", "provided", "relation", "reason",
              "other_side", "flip_condition")
STEP4_KEYS = ("precedent", "precedent_reason", "relation", "pending", "new_issue")
SYSTEM = ("You are the tiebreaker for the dependency relations of a mathematics blog's "
          "internal links. Do not use tools. Answer with the requested JSON only.")


class Soft(Exception):
    """Fable is not available right now (limit, overload); try at the next tick."""


# ── state ─────────────────────────────────────────────────────────────────

def load_state() -> dict:
    state = store.read_json(STATE_PATH, {})
    for key in ("deferred", "ruled", "nights"):
        state.setdefault(key, {})
    return state


def save_state(state: dict) -> None:
    keep = sorted(state["nights"])[-30:]
    state["nights"] = {k: state["nights"][k] for k in keep}
    store.write_json(STATE_PATH, state)


def item_fp(item: dict) -> str:
    """What makes a queue item the same dispute: who voted what, on which issues."""
    core_fields = {k: item.get(k) for k in ("unit", "kind", "votes", "precedents", "issues", "created")}
    return hashlib.sha256(json.dumps(core_fields, sort_keys=True, ensure_ascii=False)
                          .encode()).hexdigest()[:16]


def tonight() -> str:
    return datetime.now().strftime("%Y-%m-%d")


def in_window(hour: int | None = None) -> bool:
    if not HOURS.strip():
        return False
    try:
        lo, hi = (int(x) for x in HOURS.split("-", 1))
    except ValueError:
        return False
    hour = datetime.now().hour if hour is None else hour
    return lo <= hour < hi if lo <= hi else (hour >= lo or hour < hi)


def waiting(queue: dict, state: dict) -> tuple[list[str], list[str]]:
    """(links to ask Fable about, links the user sent back after an automatic ruling)."""
    ask, returned = [], []
    for lid, item in queue["human"].items():
        ruled = state["ruled"].get(lid)
        if ruled and ruled.get("fp") == item_fp(item):
            # The dashboard's 되돌리기 puts back the very item that was ruled; a
            # recheck under a new precedent brings a different one and is asked anew.
            returned.append(lid)
            continue
        seen = state["deferred"].get(lid)
        if seen and seen.get("fp") == item_fp(item):
            continue
        ask.append(lid)
    return ask, returned


# ── dossier ───────────────────────────────────────────────────────────────

def unit_paths(key: str) -> list[Path]:
    return [store.ROOT / p for p in key.split("+")]


def _compact(row: dict | None, keys: tuple[str, ...]) -> dict | None:
    if not row:
        return None
    return {k: row.get(k) for k in keys if row.get(k) not in (None, "", [])}


def model_views(link_rec: dict) -> dict:
    views = {}
    for stage in ("S1", "S2", "S3"):
        srec = (link_rec.get("stages") or {}).get(stage)
        if not srec:
            continue
        views[stage] = {"vote": pipe.vote(link_rec, stage),
                        "step1": _compact(srec.get("step1"), STEP1_KEYS),
                        "step4": _compact(srec.get("step4"), STEP4_KEYS)}
    rechecks = link_rec.get("rechecks") or []
    if rechecks:
        last = rechecks[-1]
        raw = json.dumps(last.get("results"), ensure_ascii=False)
        views["recheck"] = {"precedent": last.get("precedent"),
                            "results": last.get("results") if len(raw) <= 6000 else raw[:6000] + "…"}
    return views


def evidence(link_rec: dict) -> str:
    """The sentence that decides the link, as the models copied it (for the review file)."""
    for stage in ("S2", "S1", "S3"):
        row = ((link_rec.get("stages") or {}).get(stage) or {}).get("step1") or {}
        if row.get("evidence"):
            return str(row["evidence"])
    return ""


def cited(text: str) -> set[str]:
    # Not \b: a Korean particle right after the id ("P-0043은") is a word character.
    return set(re.findall(r"(?<![A-Za-z0-9])([PQ]-\d{4})(?!\d)", text))


def title_of(text: str) -> str:
    m = re.search(r'(?m)^title:\s*"?(.*?)"?\s*$', text[:3000])
    return m.group(1) if m else ""


def dossier(lid: str, item: dict, unit: units.Unit, rec: dict) -> dict | None:
    link = unit.link(lid)
    link_rec = (rec.get("links") or {}).get(lid)
    if link is None or link_rec is None:
        return None
    text = unit.texts[link.source]
    _, target_excerpt = core.target_context(link, True)
    return {
        "id": lid,
        "source": str(link.source.relative_to(store.ROOT)),
        "title": title_of(text),
        "line": link.line,
        "link": text[link.start:link.ial_end or link.end],
        "target": link.target,
        "kind": item.get("kind"),
        "votes": item.get("votes"),
        "issues": item.get("issues") or [],
        "source_context": core.source_context(text, link.start, 2),
        "target_excerpt": target_excerpt,
        "models": model_views(link_rec),
        "evidence": evidence(link_rec),
    }


def notes_from_claude_md() -> str:
    """The "내가 틀렸던 선" bullet of this folder's CLAUDE.md (one source for both)."""
    try:
        lines = (HERE / "CLAUDE.md").read_text(encoding="utf-8").splitlines()
    except OSError:
        return ""
    out: list[str] = []
    for line in lines:
        if out and (line.startswith("- ") or line.startswith("#") or not line.strip()):
            break
        if out or line.startswith("- 내가 틀렸던 선"):
            out.append(line)
    return "\n".join(out)


def past_rulings(dossiers: list[dict], exclude: set[str], limit: int = 30) -> list[dict]:
    """Past tiebreak rows under the precedents the dossiers cite, and every ruling
    (tiebreak or user) on links of the same articles."""
    want = set()
    for d in dossiers:
        want |= {x for x in cited(json.dumps(d["models"], ensure_ascii=False)) if x.startswith("P-")}
    sources = {d["source"] for d in dossiers}
    queue = store.load_queue()
    same_unit: list[dict] = []
    for lid, s in queue["settled"].items():
        if lid in exclude:
            continue
        if any(src in s.get("unit", "").split("+") for src in sources) and s.get("relation"):
            same_unit.append({"lid": lid, "relation": s["relation"], "how": s.get("how"),
                              "votes": s.get("votes")})
    by_basis: list[dict] = []
    try:
        rows = [json.loads(line) for line in TIEBREAK_LOG.read_text(encoding="utf-8").splitlines()
                if line.strip()]
    except OSError:
        rows = []
    reasons = {r["lid"]: r for r in rows}
    for r in reversed(rows):
        if r["lid"] in exclude:
            continue
        if cited(str(r.get("basis", ""))) & want:
            by_basis.append({k: r.get(k) for k in ("lid", "relation", "basis", "reason")})
        if len(by_basis) >= limit:
            break
    for s in same_unit:
        if s["lid"] in reasons:
            s["basis"] = reasons[s["lid"]].get("basis")
            s["reason"] = reasons[s["lid"]].get("reason")
    return by_basis + same_unit[:20]


def precedent_block(dossiers: list[dict], notes: str) -> tuple[str, str]:
    live = book.live("P")
    live_ids = {e.id for e in live}
    want = set(cited(notes))
    for d in dossiers:
        want |= cited(json.dumps(d["models"], ensure_ascii=False)) | set(d["issues"])
    extra = [book.get(x) for x in sorted(want) if x.startswith("P-") and x not in live_ids]
    parts = [f"### {e.id} ({e.status}) — {e.description}\n{e.body.strip()}" for e in live]
    parts += [f"### {e.id} ({e.status}) — {e.description}\n{e.body.strip()}" for e in extra if e]
    issues = [book.get(x) for x in sorted(want) if x.startswith("Q-")]
    q_parts = [f"### {e.id} ({e.status}) — {e.description}\n{e.body.strip()[:4000]}"
               for e in issues if e]
    return "\n\n".join(parts), "\n\n".join(q_parts)


def build_prompt(dossiers: list[dict], exclude: set[str]) -> str:
    notes = notes_from_claude_md()
    precedents, issues = precedent_block(dossiers, notes)
    articles: dict[str, str] = {}
    for d in dossiers:
        if d["source"] not in articles:
            articles[d["source"]] = units.model_text(
                (store.ROOT / d["source"]).read_text(encoding="utf-8"))
    items = [{k: v for k, v in d.items() if k not in ("title", "evidence")} for d in dossiers]
    ruled = past_rulings(dossiers, exclude)
    return "\n\n".join([
        HEAD,
        "CRITERIA (criteria.md, 정본):\n" + sp.criteria_text(),
        "PRECEDENTS (판례 — active 전부, 그리고 자료가 인용한 promoted·superseded 판례):\n" + precedents,
        "OPEN ISSUES (항목에 걸린 판례 대기 쟁점):\n" + (issues or "(없음)"),
        "NOTES (지난 타이브레이크에서 틀렸던 선):\n" + (notes or "(없음)"),
        "PAST RULINGS (같은 판례를 쓴 지난 타이브레이크와, 같은 글 링크의 판정. how=ruling 은 사용자 판정):\n"
        + json.dumps(ruled, ensure_ascii=False, indent=0),
        *[f"SOURCE ARTICLE {path} (전문):\n{text}" for path, text in articles.items()],
        "ITEMS:\n" + json.dumps(items, ensure_ascii=False, indent=1),
    ])


HEAD = """너는 수학 블로그 내부 링크의 의존성 판정에서 세 모델(S1 Antigravity · S2 Claude Opus · S3 Codex)의 표가 갈린 링크를 가르는 타이브레이커다. 도구를 쓰지 말고, 아래 자료만 보고 JSON으로 답한다.

판정 기준의 정본은 CRITERIA와 PRECEDENTS다. 지난 판정이나 모델 의견이 이 둘과 어긋나면 이 둘을 따른다. 판정 단위는 링크 출현 하나(항목의 id = 그 출현의 data-lid)다.

항목마다 답할 것:
- relation: "required" | "weak" | "forward". CRITERIA의 순서(preview → need → provided)대로 직접 가른다. 세 모델의 step1·step4는 읽을거리일 뿐이고 다수결로 정하지 않는다. 같은 글의 원문 전체가 SOURCE ARTICLE에 있으니 "소스에 적혀 있는가"는 거기서 확인한다.
- basis: 판정을 정한 근거. 판례 ID("P-0043") 또는 criteria 조항("criteria (b)", "criteria 제공 조항(적용 결과)"처럼), 여럿이면 "; "로 잇는다. 판례 대기(Q-…)는 근거가 아니다.
- reason: 한국어 2~4문장. 링크 문장이 무엇을 하는지, 뒤 논증이 대상의 무엇에 기대는지, 그것이 소스의 어디에 적혀 있는지(또는 없는지)를 짚는다. 수학 용어는 영어로, 라벨(정리 7, 명제 6 …)은 원문 그대로. 절댓값은 \\lvert \\rvert 로 쓴다.
- confidence: "settled" | "ambiguous".
  · settled — criteria 조항이나 판례가 이 링크에 그대로 들어맞아, 그 판례를 정한 사람이 봐도 같은 값을 고를 것이 분명하다.
  · ambiguous — 하나라도 해당하면: 맞는 판례가 없어 네 해석으로 갈라야 한다 / 판례 둘이 다른 값을 가리키고 어느 쪽이 맞는지가 해석 문제다 / 걸린 판례 대기 쟁점이 바로 이 링크의 쟁점인데 아직 판례로 풀리지 않았다 / 문장을 달리 읽을 여지가 커서 값이 뒤집힐 수 있다.
  ambiguous는 사용자가 직접 가른다. settled로 잘못 두는 쪽이 ambiguous로 잘못 두는 쪽보다 나쁘다. 그래도 판례로 분명히 풀리는 것까지 ambiguous로 미루지는 않는다.
- question: ambiguous일 때만, 사용자가 이것만 읽고 가를 수 있게 갈리는 지점을 한두 문장으로("…로 읽으면 required, …로 읽으면 weak"). settled면 null.
- needs_explanation: 이 판정을 판례로 남길 설명이 필요한가(기존 기준·판례로 이미 풀리면 false).

PAST RULINGS의 같은 꼴은 같은 값으로 맞춘다. 단 판례와 어긋나면 판례를 따른다. NOTES는 지난 타이브레이크에서 실제로 틀렸던 선이니 해당하는 꼴이면 먼저 대조한다.

모든 항목에 정확히 하나씩 답한다. 모양: {"items":[{"id":"…","relation":"weak","basis":"P-0028","reason":"…","confidence":"settled","question":null,"needs_explanation":false}]}"""


def schema(ids: list[str]) -> dict:
    return {"type": "object", "additionalProperties": False, "required": ["items"],
            "properties": {"items": {"type": "array", "items": {
                "type": "object", "additionalProperties": False,
                "required": ["id", "relation", "basis", "reason", "confidence", "question",
                             "needs_explanation"],
                "properties": {
                    "id": {"type": "string", "enum": ids},
                    "relation": {"type": "string", "enum": list(RELATIONS)},
                    "basis": {"type": "string"},
                    "reason": {"type": "string", "minLength": 1},
                    "confidence": {"type": "string", "enum": ["settled", "ambiguous"]},
                    "question": {"type": ["string", "null"]},
                    "needs_explanation": {"type": "boolean"}}}}}}


# ── the call ──────────────────────────────────────────────────────────────

def _run(prompt: str, ids: list[str], api_key: str = "") -> subprocess.CompletedProcess:
    env = {**os.environ, "CLAUDE_CODE_DISABLE_ADVISOR_TOOL": "1"}
    env.pop("ANTHROPIC_API_KEY", None)
    env.pop("ANTHROPIC_AUTH_TOKEN", None)
    mode: list[str] = []
    if api_key:
        mode = ["--bare", "--no-session-persistence"]
        env["ANTHROPIC_API_KEY"] = api_key
    return subprocess.run(
        [models.CLAUDE_BIN, *mode, "-p", "--model", MODEL, "--tools", "",
         "--strict-mcp-config", "--system-prompt", SYSTEM, "--output-format", "json",
         "--json-schema", json.dumps(schema(ids), ensure_ascii=False)],
        input="[cron]\n\n" + prompt, cwd="/tmp", env=env,
        capture_output=True, text=True, timeout=TIMEOUT)


def _envelope(proc: subprocess.CompletedProcess) -> dict:
    try:
        env = json.loads(proc.stdout)
        return env if isinstance(env, dict) else {}
    except ValueError:
        return {}


def _payload(proc: subprocess.CompletedProcess) -> tuple[dict, dict]:
    env = _envelope(proc)
    if proc.returncode or env.get("is_error") or not env:
        detail = f"{env.get('result', '')} {proc.stderr}".strip()
        if SOFT_RE.search(detail):
            raise Soft(detail[:200])
        raise models.ModelError(f"Fable tiebreak exited {proc.returncode}: {detail[:300]}")
    usage = dict(env.get("usage") or {})
    usage["cost_usd"] = env.get("total_cost_usd")
    usage["model"] = ",".join(sorted((env.get("modelUsage") or {}).keys())) or MODEL
    so = env.get("structured_output")
    if isinstance(so, dict):
        return so, usage
    return models.parse_model_json(str(env.get("result", ""))), usage


def ask(prompt: str, ids: list[str]) -> tuple[dict, dict]:
    api_key, reason = models._credit_key()
    if api_key:
        proc = _run(prompt, ids, api_key)
        refusal = models._credit_refusal(proc)
        cost = float(_envelope(proc).get("total_cost_usd") or 0)
        if cost:
            models._credit_cli("record", "--cost", str(cost), "--by", CREDIT_CALLER)
        if not refusal:
            try:
                payload, usage = _payload(proc)
                usage["billing"] = "credit"
                log(f"tiebreak billed to API credits ({reason})")
                return payload, usage
            except (models.ModelError, Soft, ValueError) as exc:
                log(f"tiebreak: the credit call did not answer ({str(exc)[:120]}); "
                    "asking on the subscription")
        else:
            models._credit_cli("exhausted", "--kind", refusal, "--by", CREDIT_CALLER)
            log(f"tiebreak API credits refused ({refusal}); asking on the subscription")
    payload, usage = _payload(_run(prompt, ids))
    usage["billing"] = "subscription"
    return payload, usage


def validate(payload: dict, ids: list[str]) -> dict[str, dict]:
    rows: dict[str, dict] = {}
    for row in payload.get("items") or []:
        lid = str((row or {}).get("id", ""))
        if lid not in ids or lid in rows:
            continue
        rel = str(row.get("relation", ""))
        reason = str(row.get("reason") or "").strip()
        if rel not in RELATIONS or not reason:
            continue
        rows[lid] = {"relation": rel, "basis": str(row.get("basis") or "").strip(),
                     "reason": reason, "confidence": row.get("confidence"),
                     "question": (row.get("question") or None),
                     "needs_explanation": bool(row.get("needs_explanation"))}
    return rows


def flags(row: dict, votes: dict) -> list[str]:
    out = []
    if row["confidence"] != "settled":
        out.append("Fable이 애매하다고 봄")
    if not BASIS_RE.search(row["basis"]):
        out.append("근거에 판례·기준 조항이 없음")
    tally = collections.Counter(v for v in (votes or {}).values() if v)
    if tally:
        top, n = tally.most_common(1)[0]
        if n >= 2 and row["relation"] != top:
            out.append(f"다수결({top} {n}표)과 반대")
    return out


# ── batches ───────────────────────────────────────────────────────────────

def plan(lids: list[str], queue_items: dict) -> list[list[str]]:
    """Batches of at most BATCH links, a unit's links together where they fit."""
    by_unit: dict[str, list[str]] = {}
    for lid in lids:
        by_unit.setdefault(queue_items[lid]["unit"], []).append(lid)
    batches: list[list[str]] = []
    cur: list[str] = []
    for group in by_unit.values():
        for i in range(0, len(group), BATCH):
            part = group[i:i + BATCH]
            if cur and len(cur) + len(part) > BATCH:
                batches.append(cur)
                cur = []
            cur += part
    if cur:
        batches.append(cur)
    return batches


def judge(lids: list[str], items: dict, exclude: set[str] | None = None
          ) -> tuple[dict[str, dict], dict[str, dict], dict]:
    """Ask Fable about one batch.  Returns (rows, dossiers, usage)."""
    loaded: dict[str, tuple] = {}
    dossiers: dict[str, dict] = {}
    for lid in lids:
        key = items[lid]["unit"]
        if key not in loaded:
            paths = unit_paths(key)
            if not all(p.exists() for p in paths):
                continue
            loaded[key] = (units.load_unit(paths), store.load_unit_record(units.unit_hash(key)))
        unit, rec = loaded[key]
        d = dossier(lid, items[lid], unit, rec)
        if d:
            dossiers[lid] = d
    if not dossiers:
        return {}, {}, {}
    ids = list(dossiers)
    prompt = build_prompt(list(dossiers.values()), set(exclude or ()) | set(ids))
    started = time.time()
    payload, usage = ask(prompt, ids)
    usage["seconds"] = round(time.time() - started)
    usage["prompt_bytes"] = len(prompt.encode("utf-8"))
    rows = validate(payload, ids)
    for lid, row in rows.items():
        row["flags"] = flags(row, items[lid].get("votes") or {})
    return rows, dossiers, usage


# ── writing ───────────────────────────────────────────────────────────────

def backup() -> None:
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    dest = BACKUP_DIR / stamp
    dest.mkdir(parents=True, exist_ok=True)
    for path in (store.STATE_DIR / "queue.json", TIEBREAK_LOG, STATE_PATH):
        if path.exists():
            shutil.copy2(path, dest / path.name)
    for old in sorted(BACKUP_DIR.iterdir())[:-BACKUP_KEEP]:
        shutil.rmtree(old, ignore_errors=True)


def apply(rows: dict[str, dict], fps: dict[str, str], state: dict, source: str) -> list[str]:
    """Write the settled verdicts; a link the dashboard took meanwhile is left alone."""
    now = int(time.time())
    held = store.lock(120)
    if held is None:
        raise RuntimeError("pipeline state stayed locked for two minutes")
    applied, lines = [], []
    with held:
        queue = store.load_queue()
        records = store.load_ledger()
        for lid, row in rows.items():
            item = queue["human"].get(lid)
            if item is None or item_fp(item) != fps.get(lid):
                log(f"tiebreak {lid}: the queue item changed meanwhile; left as it is")
                continue
            rel = row["relation"]
            queue["human"].pop(lid)
            queue["settled"][lid] = {**item, "relation": rel, "at": now, "how": "tiebreak"}
            records[lid] = core.ledger.Record(rel, True)
            h = units.unit_hash(item["unit"])
            rec = store.load_unit_record(h)
            if lid in rec.get("links", {}):
                rec["links"][lid]["final"] = {"relation": rel, "by": "fable-tiebreak", "at": now,
                                              "basis": row["basis"], "reason": row["reason"]}
                store.save_unit_record(h, rec)
            lines.append(json.dumps({"lid": lid, "relation": rel, "basis": row["basis"],
                                     "reason": row["reason"], "source": source, "at": now},
                                    ensure_ascii=False))
            state["ruled"][lid] = {"relation": rel, "basis": row["basis"], "at": now,
                                   "unit": item["unit"], "fp": fps[lid]}
            state["deferred"].pop(lid, None)
            applied.append(lid)
        if applied:
            store.save_ledger(records)
            store.save_queue(queue)
            with open(TIEBREAK_LOG, "a", encoding="utf-8") as f:
                f.write("\n".join(lines) + "\n")
    return applied


def defer(rows: dict[str, dict], dossiers: dict[str, dict], fps: dict[str, str],
          state: dict) -> None:
    now = int(time.time())
    for lid, row in rows.items():
        d = dossiers[lid]
        state["deferred"][lid] = {
            "fp": fps[lid], "at": now, "relation": row["relation"], "basis": row["basis"],
            "reason": row["reason"], "question": row["question"], "flags": row["flags"],
            "needs_explanation": row["needs_explanation"], "source": d["source"],
            "title": d["title"], "line": d["line"], "target": d["target"],
            "votes": d["votes"], "issues": d["issues"],
            "sentence": (d["evidence"] or d["link"])[:900],
        }


SHORT = {"required": "req", "weak": "weak", "forward": "fwd"}


def render_review(state: dict, queue: dict) -> int:
    """Rewrite the Exchange review file; remove it when nothing waits and nothing
    was ruled in the last week.  Returns the number of links waiting for the user."""
    for lid in [x for x in state["deferred"] if x not in queue["human"]]:
        state["deferred"].pop(lid)
    week = time.time() - 7 * 86400
    recent = sorted(((lid, r) for lid, r in state["ruled"].items() if r.get("at", 0) >= week),
                    key=lambda x: -x[1]["at"])
    returned = [lid for lid in queue["human"] if lid in state["ruled"]]
    waiting_rows = sorted(state["deferred"].items(), key=lambda x: (x[1]["source"], x[1]["line"]))
    n = len(waiting_rows) + len(returned)
    if not n and not recent:
        if REVIEW_PATH.exists():
            REVIEW_PATH.unlink()
        return 0
    out = [f"# 링크 타이브레이크 — 확인할 것 {n}건",
           "",
           f"갱신 {datetime.now():%Y-%m-%d %H:%M}. 밤마다 분류기 틱이 판정 대기 링크를 Fable 로 가르고, "
           "판례로 분명한 것만 반영한다. 아래는 Fable 이 갈라 두기만 한 것이다(아직 원장에 없다).",
           "",
           "답하는 법: 채팅에 `lid req`·`lid weak`·`lid fwd`(추천대로면 `lid ok`)라고 쓰거나 대시보드 "
           "#audit 의 판정 대기에서 고른다. 판정하면 다음 갱신 때 이 목록에서 빠진다.",
           ""]
    for lid, r in waiting_rows:
        votes = " / ".join(f"{s} {SHORT.get(v, v)}" for s, v in (r.get("votes") or {}).items())
        out += [f"## `{lid}` — {r['title'] or r['source']} (줄 {r['line']})",
                "",
                f"- 문장: {r['sentence']}",
                f"- 대상: `{r['target']}`",
                f"- 세 모델: {votes}" + (f" · 쟁점 {', '.join(r['issues'])}" if r.get("issues") else ""),
                f"- Fable 추천: **{SHORT[r['relation']]}** ({r['basis'] or '근거 없음'}) — {r['reason']}",
                f"- 갈리는 지점: {r.get('question') or '(Fable 이 적지 않음)'}",
                f"- 미룬 이유: {', '.join(r['flags'])}"
                + (" · 판례 설명이 필요해 보임" if r.get("needs_explanation") else ""),
                ""]
    if returned:
        out += ["## 되돌린 자동 판정", "",
                "대시보드에서 되돌린 링크는 다시 자동으로 가르지 않는다:", ""]
        out += [f"- `{lid}` (전에 {SHORT.get(state['ruled'][lid]['relation'])}, "
                f"{state['ruled'][lid].get('basis', '')})" for lid in returned]
        out.append("")
    if recent:
        out += ["## 최근 7일 자동 반영", "",
                "틀린 것이 보이면 대시보드에서 되돌리거나 채팅에 `lid req|weak|fwd`.", "",
                "| lid | 값 | 근거 | 글 |", "|---|---|---|---|"]
        out += [f"| `{lid}` | {SHORT.get(r['relation'])} | {r.get('basis', '')} | "
                f"{Path(r.get('unit', '').split('+')[0]).stem} |" for lid, r in recent]
        out.append("")
    text = "\n".join(out)
    try:
        old = REVIEW_PATH.read_text(encoding="utf-8")
    except OSError:
        old = ""
    stamp = re.compile(r"(?m)^갱신 \S+ \S+\. ")
    if stamp.sub("", old) == stamp.sub("", text):
        return n          # same content: leave the file (and Syncthing) alone
    REVIEW_PATH.parent.mkdir(parents=True, exist_ok=True)
    tmp = REVIEW_PATH.with_name("." + REVIEW_PATH.name + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    os.replace(tmp, REVIEW_PATH)
    return n


def refresh_review() -> None:
    """Keep the review file in step with the dashboard's rulings at any hour (cheap)."""
    state = load_state()
    if not state["deferred"] and not state["ruled"]:
        return
    render_review(state, store.load_queue())
    save_state(state)


# ── the tick step ─────────────────────────────────────────────────────────

def run_one() -> int | None:
    """One batch, if it is night and links wait.  None: nothing was done (the tick
    goes on with its other work); otherwise the number of links applied."""
    if not in_window():
        refresh_review()
        return None
    state = load_state()
    queue = store.load_queue()
    ask_lids, _returned = waiting(queue, state)
    night = state["nights"].get(tonight()) or {"applied": 0, "deferred": 0, "attempts": 0}
    done = night["applied"] + night["deferred"]
    if not ask_lids or done >= NIGHT_CAP or night["attempts"] >= NIGHT_ATTEMPTS:
        refresh_review()
        return None
    state["nights"][tonight()] = night
    if not core.provider_available("Claude Opus"):
        log("tiebreak: Claude quota gate closed; next tick")
        return None
    batch = plan(ask_lids, queue["human"])[0][:max(1, NIGHT_CAP - done)]
    fps = {lid: item_fp(queue["human"][lid]) for lid in batch}
    night["attempts"] += 1
    save_state(state)
    try:
        rows, dossiers, usage = judge(batch, queue["human"])
    except Soft as exc:
        log(f"tiebreak: Fable is not available now ({exc}); next tick")
        return None
    night["attempts"] = 0
    missing = [lid for lid in batch if lid not in rows]
    settled = {lid: r for lid, r in rows.items() if not r["flags"]}
    unsure = {lid: r for lid, r in rows.items() if r["flags"]}
    source = "cron-" + datetime.now().strftime("%Y%m%d")
    applied: list[str] = []
    if settled:
        backup()
        applied = apply(settled, fps, state, source)
    defer(unsure, dossiers, fps, state)
    night["applied"] += len(applied)
    night["deferred"] += len(unsure)
    queue = store.load_queue()
    n_wait = render_review(state, queue)
    save_state(state)
    log(f"tiebreak ({usage.get('billing')}, {usage.get('seconds')}s, "
        f"{usage.get('prompt_bytes', 0) // 1000}KB): applied {len(applied)} "
        f"[{', '.join(f'{l}={settled[l]['relation']}' for l in applied)}], "
        f"left to the user {len(unsure)} [{', '.join(unsure)}]"
        + (f", unanswered {len(missing)} [{', '.join(missing)}]" if missing else ""))
    more, _ = waiting(queue, state)
    if not more or night["applied"] + night["deferred"] >= NIGHT_CAP:
        if night["applied"] or night["deferred"]:
            body = f"자동 반영 {night['applied']}건 · 확인할 것 {n_wait}건"
            if n_wait:
                body += f" — Exchange/{REVIEW_PATH.name}"
            core.notify("링크 타이브레이크", body, level="passive", digest=True)
    return len(applied)


# ── CLI ───────────────────────────────────────────────────────────────────

def _print_rows(rows: dict, items: dict, expect: dict | None = None) -> None:
    for lid, r in rows.items():
        votes = "/".join(SHORT.get(v, "-") for v in (items[lid].get("votes") or {}).values())
        mark = ""
        if expect is not None:
            mark = " ✓" if expect.get(lid) == r["relation"] else f" ✗(was {SHORT.get(expect.get(lid))})"
        print(f"{lid} [{votes}] → {SHORT[r['relation']]}{mark} "
              f"{'AUTO' if not r['flags'] else 'ASK: ' + '; '.join(r['flags'])} | {r['basis']}")
        if r.get("question"):
            print(f"    ? {r['question']}")


def cli(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--dry-run", action="store_true", help="judge waiting links, write nothing")
    ap.add_argument("--lids", default="", help="comma list for --dry-run")
    ap.add_argument("--backtest", default="", help="tiebreak.jsonl source to re-judge, e.g. session-20261204")
    ap.add_argument("--limit", type=int, default=16)
    ap.add_argument("--out", default="")
    ap.add_argument("--render", action="store_true", help="rewrite the review file only")
    args = ap.parse_args(argv)
    if args.status:
        state, queue = load_state(), store.load_queue()
        ask_lids, returned = waiting(queue, state)
        print(json.dumps({"window": HOURS, "in_window": in_window(), "human": len(queue["human"]),
                          "to_ask": ask_lids, "deferred": sorted(state["deferred"]),
                          "returned": returned, "nights": state["nights"]}, ensure_ascii=False, indent=1))
        return 0
    if args.render:
        state = load_state()
        print(render_review(state, store.load_queue()))
        save_state(state)
        return 0
    results: dict = {"batches": []}
    if args.backtest:
        queue = store.load_queue()
        rows = [json.loads(line) for line in TIEBREAK_LOG.read_text(encoding="utf-8").splitlines()
                if line.strip()]
        picked = [r for r in rows if r.get("source") == args.backtest
                  and r["lid"] in queue["settled"] and "votes" in queue["settled"][r["lid"]]]
        step = max(1, len(picked) // max(1, args.limit))
        picked = picked[::step][:args.limit]
        items = {r["lid"]: queue["settled"][r["lid"]] for r in picked}
        expect = {r["lid"]: r["relation"] for r in picked}
    else:
        queue = store.load_queue()
        want = [x for x in args.lids.split(",") if x] or list(queue["human"])
        items = {lid: queue["human"][lid] for lid in want if lid in queue["human"]}
        expect = None
    agree = total = auto_agree = auto_total = 0
    for batch in plan(list(items), items):
        rows, _d, usage = judge(batch, items, exclude=set(batch))
        _print_rows(rows, items, expect)
        print(f"  usage: {json.dumps(usage, ensure_ascii=False)}", flush=True)
        results["batches"].append({"lids": batch, "rows": rows, "usage": usage})
        if expect:
            for lid, r in rows.items():
                total += 1
                agree += expect[lid] == r["relation"]
                if not r["flags"]:
                    auto_total += 1
                    auto_agree += expect[lid] == r["relation"]
    if expect:
        print(f"agreement {agree}/{total}; among AUTO {auto_agree}/{auto_total}")
    if args.out:
        Path(args.out).write_text(json.dumps(results, ensure_ascii=False, indent=1), encoding="utf-8")
    return 0


if __name__ == "__main__":
    sys.exit(cli(sys.argv[1:]))
