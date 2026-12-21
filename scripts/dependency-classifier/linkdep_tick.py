#!/usr/bin/env python3
"""One cron tick of the link-dependency pipeline: one stage of one unit, nothing in parallel.

Order of business:
1. ``mint_lids`` — new links get their lid first.  The
   translation worker waits for lids (``awaiting_link_ids``), so this must keep
   running whatever else the tick does.  A tick that asked a model to pair EN
   lids ends there.
2. one digest job, if the dashboard queued any (a ruling with an explanation, or
   a pending issue to turn into a precedent).
3. one recheck, once the ledger is full (``fill_complete``).  Until then
   approved rechecks wait in the queue.
3½. at night, one tiebreak batch: Fable rules the human queue's disputes that
   the precedents settle and leaves the rest to the user (``linkdep_tiebreak``,
   2026-12-22 사용자 — 그 전엔 세션에서 손으로 했다).
4. one stage of one unit.  A unit whose round is under way comes first, oldest
   first, as soon as the provider of its next stage is open — rounds are
   finished before new ones start, so the calibration and the precedents see
   complete results early.  A new round starts only while fewer than ``WIP_CAP``
   rounds are open.  New links in a finished unit come before untouched units,
   and among untouched units those with links the ledger has no value for come
   first.  Drafts and posts under revision are judged like any other post; only
   the local-only posts are left alone (``out_of_scope``).

A round is the set of links one pass through S1→S2→S3 judges.  If a unit's text
changes while its round is open, the round restarts.  After S3 the round is
finalized: unanimous links go to the ledger, which is committed
(``[Cron] Link Dependencies [lastmod-skip]``); the rest go to the human
queue.

Log wording matters: the dashboard reads "error" and "failed" in this log as a
failed run, so those words appear only for real failures.
"""
from __future__ import annotations

import subprocess
import time
from pathlib import Path

import linkdep_core as core
import linkdep_models as models
import linkdep_pipeline as pipe
import linkdep_risk as risk
import linkdep_store as store
import linkdep_units as units
from blog_file_lock import try_acquire_file_locks
from cron_commit import commit_outputs, dirty_paths

log = core.log
WIP_CAP = 4
RETRY_SEC = 3600
# A prompt over the byte limit is deterministic: the same text builds the same
# prompt, so the hourly retry only re-spent the earlier stages' calls (S2 Step 1 is
# Opus) and logged the same failure.  Such a unit is parked until its text changes,
# with a weekly retry in case the limit itself was raised.
PARK_SEC = 7 * 24 * 3600
FIT_EVERY_SEC = 24 * 3600
NEXT = {"S1": "S2", "S2": "S3", "S3": None}
LEDGER_REL = store.LEDGER_REL


def _fingerprint(paths: list[Path]) -> str:
    return units.Unit(key="", paths=paths, texts={p: p.read_text(encoding="utf-8") for p in paths}).fingerprint


def tracked_posts() -> set[str]:
    """Repo-relative paths of the posts git tracks."""
    proc = subprocess.run(["git", "ls-files", "-z", "--", "_posts"], cwd=str(store.ROOT),
                          capture_output=True, text=True)
    if proc.returncode:
        raise RuntimeError(f"could not list tracked posts: {proc.stderr.strip()[:200]}")
    return set(filter(None, proc.stdout.split("\0")))


def out_of_scope(all_paths: list[list[Path]]) -> set[str]:
    """Keys of the units the cron leaves alone: the local-only posts, i.e. units with
    a file git does not track (the private research stream).  The ledger is committed
    to a public repo, and these posts never reach the site.  Drafts
    (``published: false``) and posts under revision are in scope: an edit that adds
    links starts a delta round, like in any finished post."""
    tracked = tracked_posts()
    return {core.unit_key(paths) for paths in all_paths
            if any(str(p.relative_to(store.ROOT)) not in tracked for p in paths)}


def pick(state: dict) -> tuple | None:
    """The next (paths, stage, unit, reason) to run, or None."""
    now = time.time()
    all_paths = units.all_units()
    rels = [str(p.relative_to(store.ROOT)) for paths in all_paths for p in paths]
    dirty = set(dirty_paths(rels, store.ROOT))
    skip = out_of_scope(all_paths)
    entries = state["units"]
    open_rounds = sum(1 for key, e in entries.items()
                      if e.get("next") and key not in skip and not e.get("parked_fp"))

    def usable(paths: list[Path], key: str) -> bool:
        if key in skip:
            return False
        if any(str(p.relative_to(store.ROOT)) in dirty for p in paths):
            return False
        entry = entries.get(key, {})
        if entry.get("parked_fp") and _fingerprint(paths) != entry["parked_fp"]:
            return True                                 # the text changed: try again
        return entry.get("retry_after", 0) <= now

    # 1. rounds under way, oldest first
    under_way = sorted(((e.get("updated", 0), key) for key, e in entries.items() if e.get("next")))
    by_key = {core.unit_key(paths): paths for paths in all_paths}
    for _, key in under_way:
        paths = by_key.get(key)
        if paths is None:
            entries.pop(key, None)                      # the post is gone
            continue
        if not usable(paths, key):
            continue
        entry = entries[key]
        if _fingerprint(paths) != entry["fp"]:
            unit = units.load_unit(paths)
            if unit.waiting or not models.available("S1"):
                continue
            return paths, "S1", unit, "restart"
        if models.available(entry["next"]):
            return paths, entry["next"], units.load_unit(paths), "continue"
    if open_rounds >= WIP_CAP or not models.available("S1"):
        return None
    # 2. finished units whose text changed (new links), then 3. untouched units
    records = store.load_ledger()
    fresh_blank, fresh_other = [], []
    for paths in all_paths:
        key = core.unit_key(paths)
        if not usable(paths, key):
            continue
        entry = entries.get(key)
        if entry is not None:
            if entry.get("next") or entry.get("fp") == _fingerprint(paths):
                continue
            unit = units.load_unit(paths)
            record = store.load_unit_record(units.unit_hash(key))
            done = {lid for lid, r in record.get("links", {}).items() if r.get("final")}
            if not unit.waiting and set(unit.lids) - done:
                return paths, "S1", unit, "delta"
            entry["fp"] = unit.fingerprint              # edits without new links
            continue
        blank = any(l not in records for l in _cheap_lids(paths))
        (fresh_blank if blank else fresh_other).append(paths)
    for paths in fresh_blank + fresh_other:
        unit = units.load_unit(paths)
        if unit.waiting or not unit.lids:
            if not unit.lids and not unit.waiting:
                entries[unit.key] = {"fp": unit.fingerprint, "next": None, "updated": int(now),
                                     "links": 0}
            continue
        return paths, "S1", unit, "new"
    return None


def _cheap_lids(paths: list[Path]) -> list[str]:
    import re
    found = []
    for p in paths:
        found += re.findall(r'data-lid="([0-9a-z]{5})"', p.read_text(encoding="utf-8"))
    return found


def start_round(unit: units.Unit, record: dict, reason: str) -> list[str]:
    links = record.setdefault("links", {})
    if reason == "delta":
        lids = [lid for lid in unit.lids if not (links.get(lid) or {}).get("final")]
    else:
        lids = [lid for lid in unit.lids if not (links.get(lid) or {}).get("final")] \
            if reason == "restart" else list(unit.lids)
    for lid in lids:
        links[lid] = {}
    record["round"] = lids
    record["round_no"] = record.get("round_no", 0) + 1
    record["unit"] = unit.key
    return lids


def commit_ledger(detail: str, commit: bool) -> None:
    """Commit whatever the ledger holds now (the dashboard's rulings ride along).

    ``commit_outputs`` also returns False when there is nothing to commit: a round
    that sent every link to the human queue leaves the ledger as it was, and
    autopush may have taken the change while we waited for its lock.  Only a ledger
    still dirty afterwards is a failure.
    """
    if not commit:
        log(f"ledger saved without commit: {detail}")
        return
    if commit_outputs("Link Dependencies", [LEDGER_REL], detail, log=log, repo=store.ROOT):
        return
    if dirty_paths([LEDGER_REL], store.ROOT):
        raise RuntimeError("could not commit the ledger")


def _locked():
    held = store.lock(120)
    if held is None:
        raise RuntimeError("pipeline state stayed locked for two minutes")
    return held


def maybe_fit(state: dict) -> None:
    if time.time() - state.get("fitted_at", 0) < FIT_EVERY_SEC:
        return
    outcomes: dict[str, list] = {s: [] for s in models.STAGES}
    for path in store.UNITS_DIR.glob("*.json"):
        record = store.read_json(path, {})
        for rec in record.get("links", {}).values():
            final = (rec.get("final") or {}).get("relation")
            weight = 1.0
            if not final and (rec.get("final") or {}).get("by") == "human":
                final = risk.provisional_outcome({s: pipe.vote(rec, s) for s in models.STAGES})
                weight = risk.PROVISIONAL_WEIGHT
            if not final:
                continue
            for stage, srec in rec.get("stages", {}).items():
                row = srec.get("step1")
                if row:
                    outcomes[stage].append((risk.vector(row, rec.get("features", {})),
                                            int(row["relation"] != final), weight))
    fitted = risk.fit(outcomes)
    state["fitted_at"] = int(time.time())
    if fitted:
        log("calibration refitted: " + ", ".join(
            f"{s} n={m['n']} overturned={m['overturned']} provisional={m['provisional']}"
            for s, m in fitted.items()))


def run_digest() -> bool:
    import linkdep_digest
    return linkdep_digest.run_one()


def run_tiebreak(commit: bool) -> bool:
    """The night's tiebreak step.  True when it spent this tick on a Fable call."""
    import linkdep_tiebreak
    try:
        applied = linkdep_tiebreak.run_one()
    except Exception as exc:  # noqa: BLE001 — a broken tiebreak must not stop the tick
        log(f"ERROR tiebreak: {exc}")
        return False
    if applied is None:
        return False
    if applied:
        commit_ledger(f"타이브레이크 {applied}건", commit)
    return True


def fill_complete(state: dict) -> bool:
    """Whether every post in scope has finished a round, i.e. the ledger is full.

    Rechecks wait for this.  A post that has not had its round yet meets every
    precedent in that round, so rechecking finished links one precedent at a time
    only adds model calls before then.  New links in a finished post do not hold
    rechecks back, and neither does a parked post (its prompt overflows until its
    text changes).
    """
    all_paths = units.all_units()
    skip = out_of_scope(all_paths)
    entries = state["units"]
    for paths in all_paths:
        key = core.unit_key(paths)
        if key in skip:
            continue
        entry = entries.get(key)
        if entry is None:
            if _cheap_lids(paths):
                return False
        elif entry.get("next") and not entry.get("parked_fp"):
            return False
    return True


def run_recheck(commit: bool) -> bool:
    """One approved "다시 볼 후보": Step 4 again on all three stages with the current precedents.

    The link keeps its value if every stage still lands on it, whichever precedents
    they cite; otherwise it goes to the human queue as a recheck.  Step 4 reads the
    whole book, so one run answers every queued recheck of the link.  Links the human
    decided, or is about to decide, are dropped without a model call.
    """
    queue = store.load_queue()
    if not queue["recheck"]:
        return False
    if not fill_complete(store.load_state()):
        return False
    if not all(models.available(s) for s in models.STAGES):
        return False
    item = queue["recheck"][0]
    lid = item["lid"]
    all_paths = units.all_units()
    found = None
    for paths in all_paths:
        h = units.unit_hash(core.unit_key(paths))
        record = store.load_unit_record(h)
        if lid in record.get("links", {}):
            found = (paths, h, record)
            break
    gone = found is None or units.load_unit(found[0]).link(lid) is None
    # A post that went local-only is no longer judged.
    paused = not gone and core.unit_key(found[0]) in out_of_scope(all_paths)
    human = not gone and (lid in queue["human"]
                          or store.human_decided(lid, found[2]["links"][lid], queue))
    if gone or paused or human:
        with _locked():
            queue = store.load_queue()
            queue["recheck"] = [x for x in queue["recheck"] if x["lid"] != lid]
            store.save_queue(queue)
        why = ("the link is gone" if gone else "its post is local-only" if paused
               else "the human decides this link")
        log(f"recheck {lid}: {why}; dropped")
        return True
    paths, h, record = found
    unit = units.load_unit(paths)
    rec = record["links"][lid]
    results = {}
    try:
        for stage in models.STAGES:
            rows, usages = pipe.run_step4(stage, pipe.step4_items(unit, record, stage, [lid]))
            pipe._record_issue(stage, lid, rows[lid])
            results[stage] = rows[lid]
    except Exception as exc:  # noqa: BLE001
        log(f"ERROR recheck {lid}: {exc}")
        return True
    relations = {r["relation"] for r in results.values()}
    held = _locked()
    # The model calls take minutes and the dashboard may have ruled on the link in
    # the meantime: the recheck goes into the latest record, and a human decision
    # made meanwhile stands.
    queue = store.load_queue()
    queue["recheck"] = [x for x in queue["recheck"] if x["lid"] != lid]
    fresh = store.load_unit_record(h)
    rec = fresh.setdefault("links", {}).setdefault(lid, rec)
    rec.setdefault("rechecks", []).append({"precedent": item["precedent"], "results": results,
                                           "at": int(time.time())})
    final = (rec.get("final") or {}).get("relation")
    if lid in queue["human"] or store.human_decided(lid, rec, queue):
        log(f"recheck {lid}: the human took this link meanwhile; left to the human")
    elif relations == {final}:
        log(f"recheck {lid}: still {final} under {item['precedent']}")
    else:
        queue["human"][lid] = {"unit": record["unit"], "kind": "recheck",
                               "votes": {s: r["relation"] for s, r in results.items()},
                               "precedents": {s: r["precedent"] for s, r in results.items()},
                               "issues": sorted({r.get("pending_id") for r in results.values()
                                                 if r.get("pending_id")}),
                               "was": final, "precedent": item["precedent"],
                               "decisive": pipe.decisive(lid, rec, fresh["links"]),
                               "created": int(time.time())}
        log(f"recheck {lid}: sent to the human queue ({sorted(relations)})")
    with held:
        store.save_unit_record(h, fresh)
        store.save_queue(queue)
    return True


def tick(*, commit: bool = True) -> int:
    tick_lock = store.try_tick_lock()
    if tick_lock is None:
        log("another tick (or the pilot) is still running; skip this tick")
        return 0
    try:
        if core.mint_lids(commit=commit):
            return 0
        if run_digest():
            return 0
        if run_recheck(commit):
            return 0
        if run_tiebreak(commit):
            return 0
        state = store.load_state()
        state.setdefault("started_at", int(time.time()))
        maybe_fit(state)
        picked = pick(state)
        if picked is None:
            store.save_state(state)
            log("nothing runnable this tick (rounds waiting on quota, or all done)")
            return 0
        paths, stage, unit, reason = picked
        return run(state, paths, stage, unit, reason, commit=commit)
    finally:
        try:
            # Dashboard rulings write the ledger too; commit them even on a
            # tick that finalized nothing, so they never sit in the tree for autopush.
            if commit and dirty_paths([LEDGER_REL], store.ROOT):
                commit_ledger("대시보드 판정 반영", commit)
        except Exception as exc:  # noqa: BLE001
            log(f"ERROR ledger commit: {exc}")
        tick_lock.release()


def run(state: dict, paths: list[Path], stage: str, unit: units.Unit, reason: str,
        *, commit: bool) -> int:
    key = unit.key
    h = units.unit_hash(key)
    lease = try_acquire_file_locks(paths)
    if lease is None:
        log(f"{key} is locked by another worker; next tick")
        return 0
    entry = state["units"].setdefault(key, {})
    try:
        record = store.load_unit_record(h)
        started = False
        if stage == "S1" and reason in ("new", "delta", "restart"):
            start_round(unit, record, reason)
            entry.update({"fp": unit.fingerprint, "next": "S1", "started": int(time.time())})
            started = True
        elif stage == "S1" and not record.get("round"):
            # A unit record without a round: start one rather than close the unit as finished.
            start_round(unit, record, "restart")
            started = True
        round_lids = [lid for lid in record.get("round", []) if unit.link(lid) is not None]
        record["round"] = round_lids

        def checkpoint() -> None:
            # The stage's answers so far, saved as they come: a stage stopped midway
            # resumes from here on its next run instead of asking again (run_stage).
            with _locked():
                store.merge_unit_record(h, record, round_lids)
        if not round_lids:
            entry.update({"next": None, "updated": int(time.time())})
            entry.pop("error", None)
            entry.pop("retry_after", None)
            with _locked():
                store.merge_unit_record(h, record, [])
            store.save_state(state)
            return 0
        if started:
            checkpoint()                                # the new round, before any call
        log(f"{stage} {key}: {len(round_lids)} link(s) ({reason})")
        summary = pipe.run_stage(stage, unit, record, set(round_lids), checkpoint)
        if _fingerprint(paths) != unit.fingerprint:
            log(f"{stage} {key}: text changed during the stage; the round restarts")
            entry["updated"] = int(time.time())
            store.save_state(state)
            return 0
        if stage == "S3":
            # S1 lone dissent without Step 4: give S1 its Step 4 before the tally.
            # If S1 is closed or the call breaks, the round finalizes as it stands.
            if models.available("S1"):
                try:
                    summary.update(pipe.run_late_s1(unit, record, round_lids))
                except Exception as exc:  # noqa: BLE001
                    log(f"late S1 {key}: skipped ({type(exc).__name__}); "
                        "the round finalizes without it")
            else:
                log(f"late S1 {key}: S1 closed; the round finalizes without it")
        result = None
        with _locked():
            fresh = store.merge_unit_record(h, record, round_lids)
            if stage == "S3":
                queue = store.load_queue()
                records = store.load_ledger()
                result = pipe.finalize(fresh, round_lids, records, queue, state["started_at"])
                store.save_unit_record(h, fresh)
                store.save_queue(queue)
                store.save_ledger(records)
        entry.update({"next": NEXT[stage], "updated": int(time.time()), "fp": unit.fingerprint})
        entry.pop("error", None)
        entry.pop("fails", None)
        entry.pop("retry_after", None)
        entry.pop("parked_fp", None)
        log(f"{stage} {key}: {summary}")
        if result is not None:
            entry["links"] = len(unit.lids)
            log(f"finalized {key}: {result}")
            if result["to_human"]:
                core.notify("[dependency] 링크 판정 대기",
                            f"{paths[0].stem}: 판정 대기 {result['to_human']}건 추가", level="passive",
                            url=core.DASHBOARD_URL, digest=True)
            store.save_state(state)
            commit_ledger(f"{paths[0].stem}: 확정 {result['finalized']}건, "
                          f"사람 판정 대기 {result['to_human']}건", commit)
        store.save_state(state)
        return 0
    except Exception as exc:  # noqa: BLE001
        if isinstance(exc, models.ModelError) and "prompt exceeds" in str(exc):
            first = entry.get("parked_fp") != unit.fingerprint
            entry.update({"updated": int(time.time()), "retry_after": int(time.time() + PARK_SEC),
                          "error": str(exc)[:1000], "parked_fp": unit.fingerprint})
            store.save_state(state)
            # No "error"/"failed" here: the dashboard would read this handled state
            # as a broken worker (see the module docstring).
            log(f"{stage} {key}: parked — {exc}; waits until the text changes")
            if first:
                core.notify("[dependency] 링크 판정 보류",
                            f"{paths[0].stem} {stage}: 프롬프트가 한도({models.MAX_PROMPT_BYTES} bytes)를 "
                            f"넘어 글이 바뀔 때까지 이 글은 건너뜁니다.\n{exc}",
                            level="passive", url=core.DASHBOARD_URL, digest=True)
            return 0
        # "fails" counts consecutive failures of this unit's current stage; a success clears it.
        # worker_health.py :: dependency_handled reads it: the first failures are retried here
        # after RETRY_SEC without paging anyone, and only a unit that keeps failing is alerted.
        entry.update({"updated": int(time.time()), "retry_after": int(time.time() + RETRY_SEC),
                      "error": str(exc)[:1000], "fails": int(entry.get("fails", 0)) + 1})
        store.save_state(state)
        log(f"ERROR {stage} {key}: {exc}")
        return 1
    finally:
        lease.release()
