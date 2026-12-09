#!/usr/bin/env python3
"""글 하나의 그림 번호를 나오는 순서대로 1, 2, 3, … 으로 다시 매긴다.

규약: 한 글의 그림은 정적 그림({% diagram %})과 동적 그림({% interactive %})을 가리지 않고
`<글제목>-N` 하나의 번호열을 쓰며, N 은 한국어 글에 나오는 순서다. 그림을 더하거나 빼거나
옮긴 뒤 이 스크립트로 번호를 다시 맞춘다. 본문 글자는 바뀌지 않는다(그림 이름만).

    python3 scripts/diagrams/renumber.py <ko 글 경로>...           # dry-run: 바뀔 것만 보인다
    python3 scripts/diagrams/renumber.py <ko 글 경로>... --apply   # 실제로 바꾼다

한 번에 따라오는 것:
  - 파일 이름: assets/images/<이름>.svg · .png · .yml (동적 그림의 스펙과 대체 그림)
  - TikZ 원본의 `%%FIG … (<이름>.svg)` 표시 (assets/diagrams/ 아래 같은 폴더의 .tex 전부)
  - 그 이름을 쓰는 모든 글의 태그 (_posts·_pages 의 .md — 보통은 ko·en 짝 둘)

이 글의 그림만 다룬다: 이름의 `-N` 앞부분이 글 파일 이름의 제목과 같은(대소문자 무시) 그림.
다른 글의 그림을 빌려 쓴 태그는 건드리지 않는다. 글에서 쓰지 않는 같은 이름 계열의 파일이
새 번호와 겹치면 아무것도 바꾸지 않고 멈춘다 (먼저 그 파일을 정리할 것).
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
IMAGES = ROOT / "assets" / "images"
DIAGRAMS = ROOT / "assets" / "diagrams"
TAG_RE = re.compile(r"\{%-?\s*(diagram|interactive)\s+(\S+?)(?=\s|-?%\})")
NUM_RE = re.compile(r"^(?P<base>.+)-(?P<n>\d+)$")
FIG_RE = re.compile(r"^(\s*%%FIG\b.*\()([^()/]+?)(\.[A-Za-z0-9]+)(\)\s*)$")
EXTS = (".svg", ".png", ".yml")


class Stop(Exception):
    """이 글은 손으로 먼저 정리해야 한다 (--apply 는 아무것도 바꾸지 않고 멈춘다)."""


def tag_name(kind: str, ref: str) -> tuple[str, str]:
    """태그의 참조에서 (확장자 없는 이름, 확장자) — interactive 는 확장자가 없다."""
    if kind == "diagram":
        p = Path(ref)
        return str(p.with_suffix("")), p.suffix
    return ref, ""


def figures_in(text: str) -> list[str]:
    seen, out = set(), []
    for m in TAG_RE.finditer(text):
        name, _ = tag_name(m.group(1), m.group(2))
        if name not in seen:
            seen.add(name)
            out.append(name)
    return out


def post_title(post: Path) -> str:
    return re.sub(r"^\d{4}-\d{2}-\d{2}-", "", post.stem)


def plan_post(ko: Path) -> tuple[dict[str, str], list[str]]:
    """(옛 이름 → 새 이름, 알림) — 바뀌는 것만 담는다."""
    notes = []
    title = post_title(ko).lower()
    # frozen/<sha8>/… 는 CI 가 개정 중인 글에 뜨는 과거 사본이라 이 글의 번호열이 아니다.
    own = [n for n in figures_in(ko.read_text())
           if (m := NUM_RE.match(n)) and Path(m["base"]).name.lower() == title and not n.startswith("frozen/")]
    foreign = [n for n in figures_in(ko.read_text()) if n not in own]
    if foreign:
        notes.append(f"다른 글의 그림이라 두는 것: {', '.join(foreign)}")
    if not own:
        return {}, notes
    bases = {NUM_RE.match(n)["base"] for n in own}
    if len(bases) > 1:
        raise Stop(f"한 글에 이름 계열이 둘 이상이다 {sorted(bases)} — 손으로 맞출 것")
    base = bases.pop()
    mapping = {old: f"{base}-{i}" for i, old in enumerate(own, 1)}
    # 글에서 쓰지 않는 같은 계열의 파일·TikZ 표시가 새 이름과 겹치면 멈춘다.
    on_disk = {p.with_suffix("").relative_to(IMAGES).as_posix()
               for ext in EXTS for p in IMAGES.glob(f"{base}-*{ext}") if NUM_RE.match(p.stem)}
    stem = Path(base).name
    for tex in (DIAGRAMS / Path(base).parent).glob("*.tex") if (DIAGRAMS / Path(base).parent).is_dir() else []:
        for ln in tex.read_text().splitlines():
            if (fm := FIG_RE.match(ln)) and NUM_RE.match(fm.group(2)) and NUM_RE.match(fm.group(2))["base"] == stem:
                on_disk.add(f"{Path(base).parent.as_posix()}/{fm.group(2)}")
    orphans = on_disk - set(own)
    clash = orphans & set(mapping.values())
    if clash:
        raise Stop(f"글에서 쓰지 않는 그림이 새 이름과 겹친다 {sorted(clash)} — 먼저 정리할 것")
    if orphans:
        notes.append(f"글에서 쓰지 않는 같은 계열 파일(그대로 둔다): {', '.join(sorted(orphans))}")
    en = ko.parent.parent / "en" / ko.name
    if en.is_file():
        en_own = [n for n in figures_in(en.read_text()) if n in mapping]
        if en_own != own:
            notes.append(f"en 글의 그림 순서가 ko 와 다르다: {en_own}")
    return {o: n for o, n in mapping.items() if o != n}, notes


def rewrite_tags(text: str, mapping: dict[str, str]) -> str:
    def sub(m: re.Match) -> str:
        kind, ref = m.group(1), m.group(2)
        name, ext = tag_name(kind, ref)
        if name not in mapping:
            return m.group(0)
        return m.group(0).replace(ref, mapping[name] + ext, 1)
    return TAG_RE.sub(sub, text)


def rewrite_tex(text: str, stem_map: dict[str, str]) -> str:
    out = []
    for ln in text.split("\n"):
        fm = FIG_RE.match(ln)
        if fm and fm.group(2) in stem_map:
            ln = f"{fm.group(1)}{stem_map[fm.group(2)]}{fm.group(3)}{fm.group(4)}"
        out.append(ln)
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("posts", nargs="+", type=Path, help="ko 글 경로")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()

    mapping: dict[str, str] = {}
    stops = []
    for ko in args.posts:
        ko = ko.resolve()
        rel = ko.relative_to(ROOT)
        try:
            m, notes = plan_post(ko)
        except Stop as e:
            stops.append(f"{rel}: {e}")
            print(f"{rel}: 멈춤 — {e}")
            continue
        print(f"{rel}: " + (", ".join(f"{Path(o).name} → {Path(n).name}" for o, n in m.items()) or "그대로"))
        for n in notes:
            print(f"    ~ {n}")
        mapping.update(m)
    if stops and args.apply:
        print(f"\n멈춘 글이 {len(stops)}편 있어 아무것도 바꾸지 않았다.")
        return 1
    if not mapping:
        return 0

    renames = [(IMAGES / f"{o}{ext}", IMAGES / f"{n}{ext}") for o, n in mapping.items() for ext in EXTS
               if (IMAGES / f"{o}{ext}").is_file()]
    tex_edits = {}
    for d in {(DIAGRAMS / Path(o).parent) for o in mapping}:
        stem_map = {Path(o).name: Path(n).name for o, n in mapping.items() if DIAGRAMS / Path(o).parent == d}
        for tex in sorted(d.glob("*.tex")) if d.is_dir() else []:
            t = tex.read_text()
            nt = rewrite_tex(t, stem_map)
            if nt != t:
                tex_edits[tex] = nt
    md_edits = {}
    for md in sorted(list((ROOT / "_posts").rglob("*.md")) + list((ROOT / "_pages").rglob("*.md"))):
        t = md.read_text()
        nt = rewrite_tags(t, mapping)
        if nt != t:
            md_edits[md] = (t, nt)

    print(f"\n파일 이름 {len(renames)}개, TikZ 원본 {len(tex_edits)}개, 글 {len(md_edits)}개")
    for md, (t, nt) in md_edits.items():
        changed = [(a, b) for a, b in zip(t.split("\n"), nt.split("\n")) if a != b]
        print(f"  {md.relative_to(ROOT)}: 태그 {len(changed)}줄")
    if not args.apply:
        print("(dry-run — 바꾸려면 --apply)")
        return 0

    tmp = [(src, src.with_name(src.name + ".renumber-tmp"), dst) for src, dst in renames]
    for src, mid, _ in tmp:
        src.rename(mid)
    for _, mid, dst in tmp:
        if dst.exists():
            raise SystemExit(f"이미 있는 파일: {dst} (중간 파일 *.renumber-tmp 를 확인할 것)")
        mid.rename(dst)
    for tex, nt in tex_edits.items():
        tex.write_text(nt)
    for md, (_, nt) in md_edits.items():
        md.write_text(nt)
    print("적용했다. 그림 원본(.tex)을 다시 빌드할 필요는 없다 — 파일 이름만 바뀌었다.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
