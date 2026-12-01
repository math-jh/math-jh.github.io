#!/usr/bin/env python3
"""주기 점검(review_worker)의 지적함 — 모델이 낸 지적과 사람의 판정을 담는다.

상태 파일 ~/.local/state/blog-review.json (flock: 같은 경로 + .lock)
    items   지적 목록. id 는 종류와 근거 인용에서 낸 지문이라, 같은 지적은 몇 번을 다시
            내도 한 건이다. status 는 open · accepted · dismissed.
            **기각·수용한 지적은 지우지 않는다** — 지문이 남아 있어야 같은 지적이 다시
            올라오지 않는다 (소음 방지의 핵심).
    runs    실행 기록(최근 200건) — 종류·대상·모델이 낸 건수·검증을 통과한 건수.
    cursor  워커가 어디까지 했는지 (review_worker 가 쓰고 읽는다).

쓰는 쪽: review_worker.py (지적 추가·실행 기록·cursor), 대시보드 서버(수용·기각 버튼).
표준 라이브러리만 쓴다 — 대시보드가 venv 없이 /usr/bin/python3 로 import 한다.
"""
from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
import time
from pathlib import Path

STATE_PATH = Path(os.environ.get(
    "BLOG_REVIEW_STATE", str(Path.home() / ".local/state/blog-review.json")))
KINDS = {"drift": "문서 어긋남", "retro": "알림 회고", "lint": "글 사이 모순"}
MAX_RUNS = 200


class Locked:
    """상태를 flock 으로 잡고 읽어, 블록을 나갈 때 바뀐 경우에만 원자적으로 쓴다."""

    def __enter__(self) -> dict:
        STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
        self.fd = os.open(f"{STATE_PATH}.lock", os.O_CREAT | os.O_RDWR, 0o600)
        fcntl.flock(self.fd, fcntl.LOCK_EX)
        try:
            self.state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            self.state = {}
        self.state.setdefault("items", [])
        self.state.setdefault("runs", [])
        self.state.setdefault("cursor", {})
        self._before = json.dumps(self.state, sort_keys=True)
        return self.state

    def __exit__(self, exc_type, *_):
        try:
            if exc_type is None and json.dumps(self.state, sort_keys=True) != self._before:
                tmp = STATE_PATH.with_name(STATE_PATH.name + ".tmp")
                tmp.write_text(json.dumps(self.state, ensure_ascii=False, indent=1),
                               encoding="utf-8")
                os.replace(tmp, STATE_PATH)
        finally:
            os.close(self.fd)


def norm(s: str) -> str:
    """인용 대조용 — 공백을 하나로."""
    return re.sub(r"\s+", " ", s or "").strip()


def fingerprint(kind: str, evidence: list[dict]) -> str:
    """종류 + 근거 인용(파일·문장)의 지문. 인용 순서와 공백 차이는 무시한다."""
    parts = sorted(f"{e.get('file', '')}\x1f{norm(e.get('quote', ''))}" for e in evidence)
    return hashlib.sha1((kind + "\x1e" + "\x1e".join(parts)).encode("utf-8")).hexdigest()[:16]


def add_findings(kind: str, unit: str, findings: list[dict]) -> list[dict]:
    """새 지적만 넣고 그 목록을 돌려준다. 이미 본 지문(어떤 status 든)은 건너뛴다."""
    fresh = []
    now = int(time.time())
    with Locked() as st:
        seen = {it["id"] for it in st["items"]}
        for f in findings:
            fid = fingerprint(kind, f.get("evidence") or [])
            if fid in seen:
                continue
            seen.add(fid)
            item = {"id": fid, "kind": kind, "unit": unit, "at": now, "status": "open",
                    "title": f.get("title", "")[:200], "issue": f.get("issue", "")[:2000],
                    "fix": f.get("fix", "")[:1000], "evidence": f.get("evidence") or []}
            st["items"].append(item)
            fresh.append(item)
    return fresh


def record_run(kind: str, unit: str, **info) -> None:
    with Locked() as st:
        st["runs"].append({"at": int(time.time()), "kind": kind, "unit": unit, **info})
        del st["runs"][:-MAX_RUNS]


def set_status(fid: str, status: str) -> None:
    """대시보드의 수용·기각. open 인 지적만 바꾼다."""
    if status not in ("accepted", "dismissed"):
        raise ValueError("모르는 판정")
    with Locked() as st:
        for it in st["items"]:
            if it["id"] == fid:
                if it["status"] != "open":
                    raise ValueError("이미 판정한 지적이다")
                it["status"] = status
                it["decided_at"] = int(time.time())
                return
    raise ValueError("없는 지적이다")


def summary() -> dict:
    """대시보드용 — 열린 지적 전부, 종류별 판정 집계(적중률 판단용), 최근 실행."""
    with Locked() as st:
        items, runs = list(st["items"]), list(st["runs"])
    counts = {k: {"open": 0, "accepted": 0, "dismissed": 0} for k in KINDS}
    for it in items:
        counts.setdefault(it["kind"], {"open": 0, "accepted": 0, "dismissed": 0})
        counts[it["kind"]][it["status"]] = counts[it["kind"]].get(it["status"], 0) + 1
    open_items = sorted((it for it in items if it["status"] == "open"),
                        key=lambda it: -it["at"])
    return {"open": open_items, "counts": counts, "labels": KINDS,
            "runs": runs[-12:][::-1]}
