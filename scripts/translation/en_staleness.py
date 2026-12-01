#!/usr/bin/env python3
"""EN 뒤처짐 검출 — KO 본문이 바뀌었는데 EN 이 따라오지 않은 글을 찾는다.

재번역은 `drift_needed: true` 를 손으로 넣어야만 걸린다(translate_worker.ko_wants_drift).
그 표시를 잊으면 EN 은 옛 판본으로 남고 아무 에러도 나지 않는다 — 구조 비교는 정리 박스
단위라 문단·수식만 바뀐 개정을 통과시키고, 의미 검증의 lossy 판정은 오탐 이력 때문에
수식 개수 차이가 작으면 알리지 않는다(2026-12-01 실측: 멱급수 글이 그렇게 4일 묵었다).

이 모듈은 재번역을 걸지 않는다. 잊은 것을 보여 줄 뿐이고, 표시는 계속 사람이 정한다
(자동 재번역은 손으로 고친 EN 을 덮어써서 2026 여름에 opt-in 으로 바꿨다).

기준점(base)
    글마다 "EN 이 마지막으로 맞춰졌을 때의 KO 본문 해시". 번역 워커가 번역·재번역·폴리싱을
    끝낼 때, 후속 워커가 KO·EN diff 를 승인했을 때, 대시보드에서 '이미 맞춤'을 눌렀을 때
    `record_sync` 가 지금 KO 본문으로 다시 잡는다. 해시는 워커가 실제로 읽은 워킹트리
    본문에서 낸다 — 커밋 시각으로 기준을 잡으면, 워커가 커밋 전 원고를 번역한 글이 나중에
    커밋될 때 뒤처진 것으로 잘못 잡힌다(2026-12-01 거듭제곱근 풀이 가능성 글).

판정 (`scan`)
    EN 짝이 있고 초안·개정 중·drift 표시가 아닌 KO 글마다 지금 본문 해시를 기준점과 비교한다.
    다르면 기준 시각 뒤에 그 글을 건드린 커밋을 보고 셋 중 하나로 정한다.
      · 워킹트리에 커밋 안 된 수정이 있다            → 보류 (커밋된 뒤에 판정)
      · 커밋이 전부 `[lastmod-skip]` 이다             → 기계적 변경, 기준점만 조용히 갱신
      · 본문 커밋이 전부 EN 짝도 함께 고쳤다          → 손으로 맞춘 것, 기준점만 조용히 갱신
      · 그 밖                                          → 뒤처짐
    해시는 frontmatter 와 링크 식별자(`{: data-lid }`)를 뺀 본문에서 낸다. description·excerpt
    만 바뀐 글, lid 만 붙은 글은 잡히지 않는다.

상태 파일 ~/.local/state/blog-en-sync.json (flock: 같은 경로 + .lock)
    {"base": {KO 경로: {"sha", "at", "by"}}, "notified": {KO 경로: 알릴 때의 KO 해시}}
    sha 가 null 인 기준점은 "맞춰진 적을 모른다"는 뜻이다 — 처음 심을 때 개정 중·초안이던
    글이 그렇고, 표시가 풀리면 곧바로 뒤처짐으로 뜬다.

표준 라이브러리만 쓴다 — 대시보드가 venv 없이 /usr/bin/python3 로 이 모듈을 import 한다.

    en_staleness.py --scan          뒤처진 글을 JSON 으로 (읽기 전용이 아니다: 기준점을 심고 갱신한다)
    en_staleness.py --tick          scan + 새로 뒤처진 글을 하루 요약에 한 번 알림
    en_staleness.py --synced PATH   '이미 맞춤' — 기준점을 지금 KO 로
    en_staleness.py --drift PATH    KO frontmatter 에 drift_needed: true
    en_staleness.py --self-test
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
from pathlib import Path

HERE = Path(__file__).resolve().parent
BLOG_ROOT = HERE.parent.parent
STATE_PATH = Path(os.environ.get(
    "EN_SYNC_STATE", str(Path.home() / ".local/state/blog-en-sync.json")))
NOTIFY_BIN = os.environ.get("EN_SYNC_NOTIFY_BIN") or shutil.which("notify") \
    or str(Path.home() / ".local/bin/notify")

MECH_MARK = "[lastmod-skip]"          # 계약 lastmod-skip-marker
MAX_COMMITS = 6                        # 한 글에 보여 줄 본문 커밋 수

_FM_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.S)
_LID_RE = re.compile(r'\{:\s*data-lid="[^"]*"\s*\}')
_FLAG_RES = {
    "draft": re.compile(r"^published:\s*false\s*$", re.M),
    "revising": re.compile(r"^revising:\s*true\s*$", re.M),
    "drift": re.compile(r"^drift_needed:\s*[\"']?true[\"']?\s*$", re.M),
}


# ── 본문 해시 ────────────────────────────────────────────────────────────────
def split_fm(text: str) -> tuple[str, str]:
    m = _FM_RE.match(text)
    return (m.group(1), text[m.end():]) if m else ("", text)


def body_sha(text: str) -> str:
    """frontmatter·data-lid 를 뺀 본문의 sha256. 줄 끝 공백과 앞뒤 빈 줄은 무시한다."""
    body = _LID_RE.sub("", split_fm(text)[1])
    norm = "\n".join(ln.rstrip() for ln in body.strip().splitlines())
    return hashlib.sha256(norm.encode("utf-8")).hexdigest()


def flags(text: str) -> list[str]:
    fm = split_fm(text)[0]
    return [k for k, rx in _FLAG_RES.items() if rx.search(fm)]


_DATE_PREFIX_RE = re.compile(r"^\d{4}-\d{2}-\d{2}-")
_en_dirs: dict[Path, dict[str, str]] = {}


def en_of(ko_rel: str) -> str | None:
    """KO 경로의 EN 짝. 없으면 None.

    짝은 날짜 접두사를 뗀 파일명으로 맞춘다 — translate_worker.find_en_counterpart 와 같은
    규칙이다(옛 번역 65편은 EN 파일의 날짜가 KO 와 다르다). 어긋나면 그 글들이 목록에서
    조용히 빠진다.
    """
    ko = Path(ko_rel)
    parts = list(ko.parts[:-1])
    if "ko" not in parts:
        return None
    parts[parts.index("ko")] = "en"
    en_dir = BLOG_ROOT.joinpath(*parts)
    slugs = _en_dirs.get(en_dir)
    if slugs is None:
        slugs = {_DATE_PREFIX_RE.sub("", p.name, count=1): str(p.relative_to(BLOG_ROOT))
                 for p in sorted(en_dir.glob("*.md"))} if en_dir.is_dir() else {}
        _en_dirs[en_dir] = slugs
    return slugs.get(_DATE_PREFIX_RE.sub("", ko.name, count=1))


def ko_posts() -> list[str]:
    return sorted(str(p.relative_to(BLOG_ROOT))
                  for p in (BLOG_ROOT / "_posts").glob("**/ko/*.md"))


# ── 상태 ─────────────────────────────────────────────────────────────────────
class _Locked:
    """상태 파일을 flock 으로 잡고 읽어, 블록을 나갈 때 바뀐 경우에만 원자적으로 쓴다."""

    def __enter__(self):
        STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
        self.fd = os.open(f"{STATE_PATH}.lock", os.O_CREAT | os.O_RDWR, 0o600)
        fcntl.flock(self.fd, fcntl.LOCK_EX)
        try:
            self.state = json.loads(STATE_PATH.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            self.state = {}
        self.state.setdefault("base", {})
        self.state.setdefault("notified", {})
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


def record_sync(ko_rel: str, by: str) -> None:
    """EN 이 지금의 KO 본문과 맞춰졌다고 기준점을 잡는다 (워커·후속 워커·'이미 맞춤')."""
    text = (BLOG_ROOT / ko_rel).read_text(encoding="utf-8")
    with _Locked() as st:
        st["base"][ko_rel] = {"sha": body_sha(text), "at": int(time.time()), "by": by}
        st["notified"].pop(ko_rel, None)


# ── git ──────────────────────────────────────────────────────────────────────
def _git(*args: str) -> str:
    r = subprocess.run(["git", *args], cwd=BLOG_ROOT, capture_output=True, text=True,
                       timeout=60)
    return r.stdout if r.returncode == 0 else ""


def _dirty() -> set[str]:
    out = _git("status", "--porcelain", "--", "_posts")
    return {ln[3:].strip().strip('"') for ln in out.splitlines() if len(ln) > 3}


def _commits_since(ko_rel: str, since: int) -> list[dict]:
    """기준 시각 뒤에 KO 를 건드린 커밋 (최신순). 커밋 시각 기준.

    git 의 --since 는 같은 초의 커밋을 포함하므로 여기서 한 번 더 거른다 — 기준점을 잡은
    바로 그 초의 커밋까지 세면 기준점 이전의 변경이 뒤처짐으로 잡힌다.
    """
    out = _git("log", f"--since=@{since}", "--format=%H%x09%ct%x09%s", "--", ko_rel)
    rows = []
    for ln in out.splitlines():
        h, _, rest = ln.partition("\t")
        ct, _, subj = rest.partition("\t")
        if int(ct or 0) > since:
            rows.append({"h": h, "ts": int(ct or 0), "s": subj})
    return rows


def _touches(commit: str, path: str) -> bool:
    return bool(_git("show", "--format=", "--name-only", commit, "--", path).strip())


def _numstat(commit: str, path: str) -> tuple[int, int]:
    parts = _git("show", "--format=", "--numstat", commit, "--", path).split()
    if len(parts) >= 2 and parts[0].isdigit() and parts[1].isdigit():
        return int(parts[0]), int(parts[1])
    return 0, 0


def _en_last_commit_ts(en_rel: str) -> int:
    out = _git("log", "-1", "--format=%ct", "--", en_rel).strip()
    return int(out) if out.isdigit() else 0


# ── 판정 ─────────────────────────────────────────────────────────────────────
def scan() -> list[dict]:
    """뒤처진 글 목록. 기준점이 없는 글은 심고, 기계적 변경·손으로 맞춘 글은 기준점을 옮긴다."""
    stale: list[dict] = []
    dirty = None
    now = int(time.time())
    _en_dirs.clear()                        # 대시보드는 오래 떠 있다 — 새 EN 파일을 놓치지 않게
    with _Locked() as st:
        base = st["base"]
        live = set()
        for ko in ko_posts():
            en = en_of(ko)
            if en is None:
                continue
            live.add(ko)
            text = (BLOG_ROOT / ko).read_text(encoding="utf-8")
            fl = flags(text)
            cur = body_sha(text)
            b = base.get(ko)
            if b is None:
                # 처음 보는 쌍. 표시가 걸린 글은 KO 가 이미 EN 을 앞질렀을 수 있으니
                # "모른다"로 심고(표시가 풀릴 때 뜬다), 나머지는 맞춰진 것으로 본다.
                base[ko] = ({"sha": None, "at": _en_last_commit_ts(en) or now, "by": "seed-flagged"}
                            if fl else {"sha": cur, "at": now, "by": "seed"})
                continue
            if fl:
                continue                    # 초안·개정 중·drift 표시 — 이미 아는 상태
            if b.get("sha") == cur:
                continue
            if dirty is None:
                dirty = _dirty()
            if ko in dirty:
                continue                    # 고치는 중 — 커밋된 뒤에 본다
            commits = _commits_since(ko, int(b.get("at") or 0))
            content = [c for c in commits if MECH_MARK not in c["s"]]
            if b.get("sha") is not None and commits and (
                    not content or all(_touches(c["h"], en) for c in content)):
                base[ko] = {"sha": cur, "at": now,
                            "by": "auto-mechanical" if not content else "auto-paired"}
                st["notified"].pop(ko, None)
                continue
            added = removed = 0
            for c in content:
                a, r = _numstat(c["h"], ko)
                added += a
                removed += r
            stale.append({
                "path": ko, "en": en, "ko_sha": cur,
                "since": int(b.get("at") or 0), "by": b.get("by") or "",
                "added": added, "removed": removed, "n_commits": len(content),
                "commits": [{"h": c["h"][:9], "ts": c["ts"], "s": c["s"][:120]}
                            for c in content[:MAX_COMMITS]],
            })
        for gone in [k for k in base if k not in live]:
            del base[gone]                  # 지워졌거나 이름이 바뀐 글, EN 이 사라진 글
        for gone in [k for k in st["notified"] if k not in live]:
            del st["notified"][gone]
    stale.sort(key=lambda x: -(x["commits"][0]["ts"] if x["commits"] else x["since"]))
    return stale


def tick(log=None) -> int:
    """scan 뒤, 처음 뒤처진(또는 그 뒤 KO 가 또 바뀐) 글만 하루 요약에 한 번 넣는다."""
    items = scan()
    with _Locked() as st:
        fresh = [x for x in items if st["notified"].get(x["path"]) != x["ko_sha"]]
        if not fresh:
            return 0
        names = [Path(x["path"]).stem.split("-", 3)[-1].replace("_", " ") for x in fresh]
        body = ("KO 본문이 바뀌었는데 EN 이 그대로다 (drift_needed 표시 없음). "
                "대시보드 번역 큐에서 재번역을 걸거나 '이미 맞춤'으로 닫는다.\n"
                + "\n".join(f"· {n}" for n in names[:12])
                + (f"\n· 그 밖 {len(names) - 12}편" if len(names) > 12 else ""))
        try:
            r = subprocess.run(
                [NOTIFY_BIN, "-s", f"[translate] EN 뒤처짐 {len(fresh)}편", "-b", body,
                 "-g", "blog/worker", "-l", "passive", "--digest"],
                check=False, timeout=20, capture_output=True, text=True)
            sent = r.returncode == 0
        except Exception:                   # noqa: BLE001
            sent = False
        if sent:
            for x in fresh:
                st["notified"][x["path"]] = x["ko_sha"]
    if log:
        log(f"EN-STALE: 뒤처진 글 {len(items)}편, 새로 {len(fresh)}편"
            + (" — 하루 요약에 넣음" if sent else " — 알림을 못 보냄, 다음 틱에 다시"))
    return len(fresh)


# ── 대시보드 버튼 ────────────────────────────────────────────────────────────
def _require_stale(ko_rel: str) -> dict:
    for x in scan():
        if x["path"] == ko_rel:
            return x
    raise ValueError("뒤처짐 목록에 없는 글이다 (이미 처리됐거나 표시가 걸렸다)")


def mark_synced(ko_rel: str) -> None:
    """'이미 맞춤' — 번역할 것이 없다고 사람이 판정했다."""
    _require_stale(ko_rel)
    record_sync(ko_rel, "ack")


def flag_drift(ko_rel: str) -> None:
    """KO frontmatter 에 `drift_needed: true` 를 넣는다. 재번역은 다음 번역 틱이 한다."""
    _require_stale(ko_rel)
    sys.path.insert(0, str(BLOG_ROOT / "scripts/lib"))
    from blog_file_lock import try_acquire_file_locks

    path = BLOG_ROOT / ko_rel
    lease = try_acquire_file_locks([path])
    if lease is None:
        raise RuntimeError("다른 워커가 이 글을 잡고 있다 — 잠시 뒤 다시")
    with lease:
        text = path.read_text(encoding="utf-8")
        new = _with_drift_flag(text)
        if new == text:
            return
        tmp = path.with_name(path.name + ".drift-tmp")
        tmp.write_text(new, encoding="utf-8")
        os.replace(tmp, path)


def _with_drift_flag(text: str) -> str:
    """frontmatter 의 마지막 키 바로 뒤에 `drift_needed: true` 한 줄을 넣은 본문.

    그 한 줄 말고는 바이트 하나 건드리지 않는다 — 워커의 clear_drift_flag 가 그 줄을 지우면
    파일이 원래대로 돌아와야 한다(닫는 `---` 앞뒤의 빈 줄 포함).
    """
    opening = re.match(r"\A---[ \t]*\n", text)
    closing = opening and re.search(r"^---[ \t]*$", text[opening.end():], re.M)
    if not closing:
        raise ValueError("frontmatter 를 찾지 못했다")
    start, end = opening.end(), opening.end() + closing.start()
    fm = text[start:end]
    if _FLAG_RES["drift"].search(fm):
        return text
    fm = re.sub(r"^drift_needed\s*:.*\n?", "", fm, flags=re.M)
    core = fm.rstrip("\n") + "\n"
    return text[:start] + core + "drift_needed: true\n" + fm[len(core):] + text[end:]


# ── 자체 검사 ────────────────────────────────────────────────────────────────
def self_test() -> int:
    a = "---\ntitle: x\nweight: 1\n---\n\n본문 [정리 1](#thm1){: data-lid=\"abc12\" }이다.  \n\n$$x$$\n"
    b = "---\ntitle: y\ndescription: z\nweight: 2\n---\n본문 [정리 1](#thm1)이다.\n\n$$x$$\n\n\n"
    c = a.replace("$$x$$", "$$y$$")
    assert body_sha(a) == body_sha(b), "frontmatter·lid·공백 차이는 같은 본문이어야 한다"
    assert body_sha(a) != body_sha(c), "본문이 바뀌면 해시가 달라야 한다"
    assert flags("---\nrevising: true\ndrift_needed: true\n---\nx") == ["revising", "drift"]
    assert flags("---\npublished: false\n---\nrevising: true") == ["draft"]
    assert flags("---\ntitle: a\n---\nx") == []
    print("ok")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--scan", action="store_true")
    g.add_argument("--tick", action="store_true")
    g.add_argument("--synced", metavar="PATH")
    g.add_argument("--drift", metavar="PATH")
    g.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if a.scan:
        json.dump(scan(), sys.stdout, ensure_ascii=False, indent=1)
        print()
        return 0
    if a.tick:
        print(f"새로 알린 글 {tick(print)}편")
        return 0
    try:
        (mark_synced if a.synced else flag_drift)(a.synced or a.drift)
    except (ValueError, RuntimeError, OSError) as e:
        print(f"거절: {e}", file=sys.stderr)
        return 1
    print("ok")
    return 0


if __name__ == "__main__":
    sys.exit(main())
