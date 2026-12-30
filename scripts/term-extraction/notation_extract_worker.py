#!/usr/bin/env python3
"""notation_extract_worker.py — 기호 찾아보기(_data/notations.yml) 추출 cron 워커.

용어 워커(term_extract_worker.py, 아래 tw)와 같은 규칙으로 돈다. LLM 은 JSON 제안만
내고, 파일은 결정론 코드가 검증을 통과한 것만 쓴다. LLM 공급자, JSON 파싱, 글 선정,
잠금, 알림, 커밋은 tw 와 공용 부품을 그대로 쓴다.

틱마다 글 하나:
  0. 라벨 점검(결정론): defs 라벨이 글의 현재 제목과 다르면 고친다. 없는 주소와 없는 앵커는
     고치지 않고 리뷰 파일에 한 번만 적는다.
  1. 선정: tw.select_post 와 같다(처음 보는 글, 새 내용 커밋이 생긴 글, 1차 재시도. 세대마다
     2회). 후보 순서만 다르다: 색인에 한 번도 안 나오는 발행 글, 나머지 발행 글, 초안.
     초안의 기호는 _plugins/notation_index.rb 가 배포판에서 뺀다.
  2. 제안(LLM 1회): 증명을 뺀 본문, 이 과목의 기존 행, 다른 과목의 행 가운데 이 글에 나오는
     것, 관련 용어의 대표형을 주고 새 기호(add)와 정의 글 추가(add_def)를 받는다.
  3. 검증(결정론). 하나라도 걸리면 그 항목은 넣지 않고 리뷰 파일로 간다:
     KaTeX 조판(레포 매크로), 증명 밖 수식에 실제로 나오는가, 앵커 실재, 뜻의 형식, 자명한 행,
     같은 과목의 같은 기호(표기만 다른 것 포함, notation_katex.js 의 canon), 추가 상한.
     빼기로 정한 기호(notation_skip.yml)는 다시 넣지 않는다.
     변수 이름만 다른 비슷한 행이 있으면 LLM 에 한 번 더 묻고, 판정이 없으면 넣지 않는다.
     관례 문자(이 과목에서 늘 그 글자로 적는 대상)는 글 하나로 알 수 없어 후보만 리뷰 파일에 적는다.
  4. 쓰기 게이트: 기존 줄이 전부 순서대로 남는가(추가된 줄만 있는가), 기존 행의 내용, 행 수,
     과목 순서, 새 주소와 라벨. 통과하면 백업하고 원자적으로 쓴다.
  기존 행은 고치거나 지우지 않는다(0 의 라벨만 예외).
  5. 대조: 정규 틱의 끝에 index_verify.verify_step() 을 부른다. 두 색인에서 새로 생기거나 바뀐
     줄을 Claude Opus(effort low)로 정의 원문과 맞춰 본다. 실패해도 추출 결과는 그대로다.

notations.yml 에 남의 커밋 전 수정이 있으면 쓰기는 하되 커밋하지 않는다. 그 수정이 크론
커밋에 딸려 들어가기 때문이다. 그때는 autopush 가 가져간다.

사용: notation_extract_worker.py [--dry-run] [--status] [--no-commit] [--post <경로>]
  --dry-run    LLM 은 부르고 아무 파일도 쓰지 않는다.
  --no-commit  파일은 쓰고 커밋과 알림은 하지 않는다.
  --post       선정 대신 이 글을 처리한다.
  NOTATION_STATE_DIR  상태, 리뷰, 백업을 둘 폴더(시험용).
cron: 25 1-23/2 * * * (용어 워커 10분 뒤). 상태는 ~/.local/state/notation-extract-worker.json.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

import yaml

SCRIPT_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(SCRIPT_DIR))

import term_extract_worker as tw  # noqa: E402
from terms_common import (  # noqa: E402
    TERMS_PATH, category_ko_maps, dedup_key, fold, is_draft, ko_forms,
    ko_primary, permalink_map, url_slug,
)

sys.path.insert(0, str(tw.BLOG_ROOT / "scripts/postnav"))
from common import parse_labels  # noqa: E402

BLOG_ROOT = tw.BLOG_ROOT
NOTATIONS_PATH = BLOG_ROOT / "_data/notations.yml"
KATEX_JS = SCRIPT_DIR / "notation_katex.js"
SKIP_PATH = SCRIPT_DIR / "notation_skip.yml"   # 빼기로 정한 기호 (사용자 편집)
_TEST_DIR = os.environ.get("NOTATION_STATE_DIR")
STATE_PATH = (Path(_TEST_DIR) if _TEST_DIR else Path.home() / ".local/state") \
    / "notation-extract-worker.json"
REVIEW_PATH = (Path(_TEST_DIR) if _TEST_DIR else SCRIPT_DIR) \
    / "notation_extraction_review.md"
BACKUP_PATH = (Path(_TEST_DIR) if _TEST_DIR else SCRIPT_DIR) \
    / "notations.yml.bak-extract"

MAX_NEW = 6            # 글 하나, 한 번에 더하는 새 기호
MAX_DEFS = 3           # 글 하나, 한 번에 기존 행에 더하는 정의 글
MAX_DEFS_PER_ROW = 4   # 한 행의 정의 글
MAX_SYMBOL = 80
MAX_MEANING = 60
BODY_LIMIT = 60000

log = tw.log


# ---------------------------------------------------------------------------
# KaTeX (notation_katex.js)
# ---------------------------------------------------------------------------

def katex(texs: list[str | tuple[str, bool]]) -> list[dict]:
    if not texs:
        return []
    items = [{"tex": t, "display": False} if isinstance(t, str)
             else {"tex": t[0], "display": t[1]} for t in texs]
    node = shutil.which("node", path="/usr/bin:/usr/local/bin") or shutil.which("node")
    if not node:
        raise RuntimeError("node 가 없다")
    p = subprocess.run([node, str(KATEX_JS)], input=json.dumps({"items": items}),
                       capture_output=True, text=True, timeout=300)
    if p.returncode != 0:
        raise RuntimeError(f"notation_katex.js 실패: {p.stderr.strip()[-300:]}")
    out = json.loads(p.stdout)
    if len(out) != len(items):
        raise RuntimeError("notation_katex.js 결과 수가 다르다")
    return out


def contains(seqs: list[list[str]], pat: list[str]) -> bool:
    n = len(pat)
    return n > 0 and any(s[i:i + n] == pat for s in seqs
                         for i in range(len(s) - n + 1))


# ---------------------------------------------------------------------------
# notations.yml 텍스트 (기존 바이트를 그대로 두고 줄만 끼운다)
# ---------------------------------------------------------------------------

@dataclass
class Row:
    text: str
    symbol: str
    meaning: str
    defs: list[dict]


@dataclass
class Group:
    category: str
    title: str
    conventions: list[Row] = field(default_factory=list)
    items: list[Row] = field(default_factory=list)


def parse_file(text: str) -> tuple[str, list[Group]]:
    """(머리 주석, 과목들). render_file 로 되돌리면 같은 바이트여야 한다."""
    head, sep, body = ("\n" + text).partition("\n- category: ")
    groups: list[Group] = []
    for part in re.split(r"^- category: ", body, flags=re.M):
        if not part:
            continue
        lines = part.rstrip("\n").split("\n")
        g = Group(lines[0].strip(), "")
        cur: list[Row] | None = None
        buf: list[str] = []

        def flush() -> None:
            if buf:
                d = yaml.safe_load("\n".join(buf))[0]
                cur.append(Row("\n".join(buf), str(d["symbol"]),
                               str(d["meaning"]), d.get("defs") or []))
                buf.clear()

        for ln in lines[1:]:
            if ln.startswith("  title: "):
                g.title = str(yaml.safe_load(ln.strip())["title"])
            elif ln in ("  conventions:", "  items:"):
                flush()
                cur = g.conventions if ln == "  conventions:" else g.items
            else:
                if ln.startswith("  - "):
                    flush()
                buf.append(ln)
        flush()
        groups.append(g)
    head = (head + "\n")[1:] if sep else text
    if render_file(head, groups) != text:
        raise RuntimeError("notations.yml 을 같은 바이트로 되돌리지 못한다. 서식이 바뀌었다")
    return head, groups


def render_file(head: str, groups: list[Group]) -> str:
    out = []
    for g in groups:
        out += [f"- category: {g.category}", f"  title: {g.title}"]
        if g.conventions:
            out += ["  conventions:", *(r.text for r in g.conventions)]
        if g.items:
            out += ["  items:", *(r.text for r in g.items)]
    return head + "".join(x + "\n" for x in out)


def scalar(s: str) -> str:
    """PyYAML 이 고르는 따옴표. 기존 파일과 같은 규칙이다."""
    return yaml.safe_dump({"k": s}, allow_unicode=True, width=10 ** 6)[3:].rstrip("\n")


def def_lines(label: str, url: str) -> str:
    return f"    - label: {scalar(label)}\n      url: {url}"


def make_row(symbol: str, meaning: str, label: str, url: str) -> Row:
    return Row(f"  - symbol: {scalar(symbol)}\n    meaning: {scalar(meaning)}\n"
               f"    defs:\n{def_lines(label, url)}",
               symbol, meaning, [{"label": label, "url": url}])


def sort_key(symbol: str) -> str:
    return re.sub(r"[^a-z0-9]", "", fold(symbol).lower())


def insert_row(rows: list[Row], row: Row) -> None:
    k = sort_key(row.symbol)
    pos = next((i for i, r in enumerate(rows) if sort_key(r.symbol) > k), len(rows))
    rows.insert(pos, row)


def category_order() -> list[str]:
    return list(category_ko_maps()[0])


def get_group(groups: list[Group], cat: str) -> Group:
    """과목. 없으면 categories.yml 순서의 자리에 만든다."""
    for g in groups:
        if g.category == cat:
            return g
    by_slug, _ = category_ko_maps()
    if cat not in by_slug:
        raise RuntimeError(f"categories.yml 에 없는 과목: {cat}")
    order = list(by_slug)
    g = Group(cat, by_slug[cat])
    pos = next((i for i, x in enumerate(groups)
                if x.category in order and order.index(x.category) > order.index(cat)),
               len(groups))
    groups.insert(pos, g)
    return g


# ---------------------------------------------------------------------------
# 글
# ---------------------------------------------------------------------------

_MATH_RE = re.compile(r"\$\$(.+?)\$\$|(?<![\\$])\$(?!\$)((?:\\.|[^$\\\n])+)\$", re.S)
_CODE_RE = re.compile(r"^(```+|~~~+).*?^\1[^\n]*$|`[^`\n]+`", re.S | re.M)


@dataclass
class Doc:
    title: str
    permalink: str
    cat: str
    body: str                      # 증명을 뺀 본문 (LLM 에 준다)
    seqs: list[list[str]]          # 증명 밖 수식
    boxes: dict[str, list[list[str]]]  # 앵커 → 그 상자 안 수식
    box_labels: dict[str, str]


def _blank(m: re.Match) -> str:
    return re.sub(r"[^\n]", " ", m.group(0))


def math_spans(text: str) -> list[tuple[int, str, bool]]:
    """(줄 번호, tex, display). 코드 안의 $ 는 보지 않는다."""
    text = _CODE_RE.sub(_blank, text)
    return [(text.count("\n", 0, m.start()) + 1, m.group(1) or m.group(2), bool(m.group(1)))
            for m in _MATH_RE.finditer(text)]


def load_doc(rel: str) -> Doc:
    text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
    title, permalink, _ = tw.post_meta(rel)
    parsed = parse_labels(text)
    lines = text.split("\n")
    proof = {i for p in parsed.proofs for i in range(p.line_start, p.line_end + 1)}
    fm_end = text.count("\n", 0, len(text) - len(tw.strip_frontmatter(text)))
    outside = "\n".join("" if i <= fm_end or i in proof else ln
                        for i, ln in enumerate(lines, 1))
    spans = math_spans(outside)
    parsed_math = katex([(t, d) for _, t, d in spans])
    seqs: list[list[str]] = []
    boxes: dict[str, list[list[str]]] = {b.anchor: [] for b in parsed.boxes if b.anchor}
    for (ln, _, _), r in zip(spans, parsed_math):
        if not r["ok"]:
            continue
        seqs += r["seqs"]
        for b in parsed.boxes:
            if b.anchor and b.line_start <= ln <= b.line_end:
                boxes[b.anchor] += r["seqs"]
    body = re.sub(r"\{:[^}\n]*\}", "", re.sub(r"\n{3,}", "\n\n", outside)).strip()
    return Doc(title, permalink, url_slug(permalink), body, seqs, boxes,
               {b.anchor: b.label for b in parsed.boxes if b.anchor})


def ordered_posts(groups: list[Group]) -> list[str]:
    """색인에 안 나오는 발행 글, 나머지 발행 글, 초안. 각각 path 순."""
    indexed = {d["url"].split("#")[0].rstrip("/") for g in groups
               for r in g.conventions + g.items for d in r.defs}

    def rank(rel: str) -> int:
        text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
        if is_draft(text):
            return 2
        return int(tw.parse_frontmatter(text).get("permalink", "").rstrip("/") in indexed)
    return sorted(tw.all_ko_posts(), key=rank)  # 안정 정렬이라 path 순이 남는다


# ---------------------------------------------------------------------------
# 용어 대표형 (terms.yml)
# ---------------------------------------------------------------------------

def load_terms() -> list[dict]:
    data = yaml.safe_load(TERMS_PATH.read_text(encoding="utf-8"))
    return [t for rows in data.values() for t in rows or []]


def primary_form(t: dict) -> str:
    return ko_primary(t.get("ko")) if t.get("primary") == "ko" else str(t["en"])


def term_index(terms: list[dict]) -> dict[str, str]:
    """용어의 어떤 형 → 대표형. 두 용어가 같은 형을 쓰면(서로소 등) 정하지 않는다."""
    idx: dict[str, set[str]] = {}
    for t in terms:
        forms = [str(t["en"]), *ko_forms(t.get("ko")),
                 *(t.get("alias") or []), *(t.get("alias_en") or [])]
        for f in {str(x).strip().lower() for x in forms} - {""}:
            idx.setdefault(f, set()).add(primary_form(t))
    return {k: next(iter(v)) for k, v in idx.items() if len(v) == 1}


def related_terms(terms: list[dict], doc: Doc) -> list[str]:
    low = doc.body.lower()
    here, seen = [], []
    for t in terms:
        en, ko = str(t["en"]), ko_primary(t.get("ko"))
        row = f"{en} / {ko} → {primary_form(t)}"
        if any(d["url"].split("#")[0].rstrip("/") == doc.permalink for d in t.get("defs") or []):
            here.append(row)
        elif len(en) > 3 and re.search(rf"(?<![a-z]){re.escape(en.lower())}(?![a-z])", low) \
                or len(ko) > 1 and ko in doc.body:
            seen.append(row)
    return (here + seen)[:150]


# ---------------------------------------------------------------------------
# 프롬프트
# ---------------------------------------------------------------------------

PROMPT = r"""수학 블로그의 기호 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

독자가 다른 글에서 낯선 기호를 만났을 때 뜻과 정의한 글을 찾는 색인이다. 아래 글이 **도입하거나
정의하는** 기호 가운데 색인에 실을 것을 골라라.

싣는 것:
- 이 글이 뜻을 정하는 표기법. 정의 상자 안이나 "…로 적는다", "…라 쓴다"로 정하는 연산자, 구성, 불변량.
- 그 기호를 만난 독자가 찾아볼 만한 것. 다른 글에서도 같은 뜻으로 쓰일 표기.

싣지 않는 것:
- 이 글이 정의하지 않고 쓰기만 하는 기호. 다른 글의 정의를 복습하는 기호.
- 한 논증이나 예시 안에서만 쓰는 임시 이름 (예: 증명에서 잡은 $U_i$, 예시의 곡선 $C$).
- 자명한 것: 정자체 변수 $\x$, 굵은 벡터 $\mathbf{v}$, generic point $\eta$, 보통의 $+$, $=$, $\in$.
- 등식이나 문장 전체. 기호 하나만 적는다.
- 기존 행에 이미 있는 것. 변수 이름만 다른 것도 같은 기호다.
- 다른 항목의 부정(`a\nmid b`)이나 특수한 경우처럼, 그 항목을 알면 읽히는 것.
없으면 빈 배열이 정상이다. 보통 글 하나에 0개에서 4개, 많아도 @max_new@개. 중요한 것부터 적어라.

kind:
- "item": 표기법. 대부분 이쪽이다.
- "convention": 이 과목 전체에서 어떤 대상을 늘 그 글자로 적는 관례 문자. 글자 하나 또는 쉼표로 나눈
  둘 (예: `X, Y` = scheme, `\mathfrak{p}, \mathfrak{q}` = prime ideal). 이 글에서만 쓰는 글자는 관례가 아니다.
- "add_def": 기존 행의 기호를 이 글이 **같은 뜻으로 정식으로 정의**할 때, 그 행에 이 글을 정의 글로
  더한다. ref 에 행 번호를 적는다. 복습이나 사용이면 적지 않는다. 드문 경우다.

각 항목:
- symbol: 글의 수식에서 **그대로 복사한** KaTeX. $ 없이. 글에 없는 꼴로 일반화하거나 변수를 바꾸지 마라.
  인자가 있어야 뜻이 통하면 인자까지 적는다 (`H_n(X)`).
- meaning: 그 기호가 무엇인지 적는 짧은 명사구. 마침표 없이 @max_meaning@자 이내. 문장 금지, 괄호로 부연 금지.
  수식은 $...$ 로 감싼다. 뜻이 용어 하나면 아래 용어표의 대표형(→ 뒤)을 그대로 쓴다. 용어표에 없는
  용어를 임의로 번역하지 말고 글에 적힌 형을 쓴다. symbol 에 나온 변수의 역할이 필요하면 밝힌다.
  빠지면 틀린 말이 되는 조건(general, 유한 등)은 남긴다. 관계 기호는 "…라는 관계"로 적는다.
- anchor: symbol 이 처음 정의되는 상자의 앵커. 아래 앵커 목록에서만 고른다. 상자 밖이면 "".

출력: [{"kind": "item"|"convention", "symbol": "...", "meaning": "...", "anchor": "..."},
       {"kind": "add_def", "ref": "E3", "anchor": "..."}] 만. JSON 문자열이므로 백슬래시는 \\ 로 적는다.

--- 과목: @subject@ / 글: @title@ ---

[이 과목의 기존 행] 번호 | 기호 | 뜻
@own@

[다른 과목의 행 가운데 이 글에 나오는 기호]
@other@

[용어표] 영어 / 한국어 → 대표형
@terms@

[앵커]
@anchors@

[글] 증명은 뺐다.
@body@
"""

SAME_PROMPT = r"""수학 블로그의 기호 찾아보기 색인 관리 작업이다. 도구를 쓰지 말고 JSON 만 출력하라.

새 행과, 변수 이름만 다르게 적힌 기존 행을 짝지었다. 새 행이 기존 행과 같은 표기법이면 "same",
기호의 꼴이 같아도 뜻하는 대상이 다르면 "different".
예: `\Hom(M,N)` 과 `\Hom(A,B)` 가 둘 다 가군의 준동형 모임이면 same.
    `\lvert G\rvert`(군의 order)와 `\lvert\alpha\rvert`(원소의 degree)는 different.

출력: [{"i": <번호>, "verdict": "same"|"different"}] 만.

"""


def build_prompt(doc: Doc, groups: list[Group], refs: dict[str, tuple[str, str, int]],
                 terms: list[dict]) -> str:
    """refs 에 행 번호 → (과목, 기호, 과목 안 표기법 위치) 를 채운다."""
    own, other = [], []
    n = 0
    foreign = [(g, i, r) for g in groups if g.category != doc.cat
               for i, r in enumerate(g.items)]
    canon = katex([r.symbol for _, _, r in foreign])
    for g in groups:
        if g.category == doc.cat:
            own += [f"관례 | {r.symbol} | {r.meaning}" for r in g.conventions]
            for i, r in enumerate(g.items):
                n += 1
                refs[f"E{n}"] = (g.category, r.symbol, i)
                own.append(f"E{n} | {r.symbol} | {r.meaning}")
    for (g, i, r), k in zip(foreign, canon):
        if k["ok"] and not k["bare"] and contains(doc.seqs, k["canon"]):
            n += 1
            refs[f"E{n}"] = (g.category, r.symbol, i)
            other.append(f"E{n} | {r.symbol} | {r.meaning} ({g.title})")
    fill = {
        "max_new": str(MAX_NEW), "max_meaning": str(MAX_MEANING), "title": doc.title,
        "subject": category_ko_maps()[0].get(doc.cat, doc.cat),
        "own": "\n".join(own) or "(없음)", "other": "\n".join(other) or "(없음)",
        "terms": "\n".join(related_terms(terms, doc)) or "(없음)",
        "anchors": "\n".join(f"{a} = {lb}" for a, lb in doc.box_labels.items()) or "(없음)",
        "body": doc.body[:BODY_LIMIT]}
    # 본문과 수식에 중괄호가 많아 format 대신 @이름@ 을 한 번에 바꾼다
    return re.sub(r"@(\w+)@", lambda m: fill.get(m.group(1), m.group(0)), PROMPT)


# ---------------------------------------------------------------------------
# 검증
# ---------------------------------------------------------------------------

_TRIVIAL_RE = re.compile(
    r"^(?:\\[a-zA-Z]|\\eta|\\(?:mathbf|boldsymbol|bm|vec)\s*\{?\s*[A-Za-z]\s*\}?"
    r"|\\mathrm\s*\{?\s*[a-z]\s*\}?)(?:_\{?\w+\}?)?$")
_BARE_LATIN_RE = re.compile(r"^[A-Za-z]$")


def check_symbol(sym: str, k: dict, doc: Doc) -> str | None:
    """걸린 까닭. 통과하면 None."""
    if not sym or len(sym) > MAX_SYMBOL or "\n" in sym or "$" in sym:
        return "기호 형식"
    if re.search(r"[가-힣]|\\ |\\(?:tag|begin|text|label|href|quad)\b", sym):
        return "기호에 쓸 수 없는 명령이나 한글"
    if not k["ok"]:
        return f"KaTeX 조판 실패 ({k['err'][:80]})"
    if '"="' in k["canon"] or '":="' in k["canon"]:
        return "기호가 아니라 등식"
    if _TRIVIAL_RE.match(sym):
        return "자명한 행"
    if not contains(doc.seqs, k["canon"]):
        return "증명 밖 수식에 없는 기호"
    return None


def unescape_fix(s: str) -> str:
    """JSON 에서 백슬래시를 하나만 쓰면 `\\tau` 가 탭과 `au` 로 읽힌다. 제어 문자를 되돌린다."""
    for ch, esc in (("\t", "\\t"), ("\n", "\\n"), ("\r", "\\r"), ("\f", "\\f"), ("\b", "\\b")):
        s = s.replace(ch, esc)
    return s.strip()


def clean_meaning(raw: str, idx: dict[str, str]) -> str:
    m = re.sub(r"\s+", " ", raw).strip()
    return idx.get(m.lower(), m)


def check_meaning(m: str) -> str | None:
    if not m or len(m) > MAX_MEANING:
        return f"뜻의 길이 {len(m)}자"
    if m.count("$") % 2:
        return "뜻의 $ 짝"
    math = re.findall(r"\$([^$]*)\$", m)
    prose = re.sub(r"\$[^$]*\$", "", m)
    if re.search(r"[(（<>{}\\|#]|[\u0370-\u03ff]|[\U0001d400-\U0001d7ff]|\.$|[가-힣]다$",
                 prose):
        return "뜻의 형식 (괄호 부연, 문장, 수식 밖 기호)"
    if not all(k["ok"] for k in katex(math)):
        return "뜻의 수식이 조판되지 않음"
    return None


@dataclass
class Plan:
    new: list[tuple[str, str, str]] = field(default_factory=list)  # symbol, meaning, url
    defs: list[tuple[str, str, str, str]] = field(default_factory=list)  # 과목, symbol, meaning, url
    review: list[str] = field(default_factory=list)


def load_skip(cat: str) -> list[list[str]]:
    """notation_skip.yml 에서 이 과목의 기호들 (canon). 표기만 다른 것도 같은 기호로 본다."""
    if not SKIP_PATH.exists():
        return []
    rows = (yaml.safe_load(SKIP_PATH.read_text(encoding="utf-8")) or {}).get("skip") or []
    return [k["canon"] for k in katex([r["symbol"] for r in rows if r["category"] == cat])
            if k["ok"]]


def norm_meaning(m: str) -> str:
    return re.sub(r"\s+", "", m).lower()


def make_plan(props: list, doc: Doc, groups: list[Group],
              refs: dict[str, tuple[str, str, int]], idx: dict[str, str]) -> Plan:
    plan = Plan()
    rows = [(g.category, kind, r) for g in groups
            for kind, rs in (("convention", g.conventions), ("item", g.items)) for r in rs]

    def reject(what: str, why: str) -> None:
        plan.review.append(f"{doc.permalink}: {what} : {why}")

    def url_for(anchor: str, canon: list[str]) -> str | None:
        """None 이면 없는 앵커다. 상자 안에 그 기호가 없으면 글 주소만 쓴다."""
        if not anchor:
            return doc.permalink
        if anchor not in doc.boxes:
            return None
        return doc.permalink + (f"#{anchor}" if contains(doc.boxes[anchor], canon) else "")

    def add_def(cat: str, r: Row, canon: list[str], anchor: str, what: str) -> None:
        url = url_for(anchor, canon)
        if any(d["url"].split("#")[0] == doc.permalink for d in r.defs):
            return  # 이미 이 글이 정의 글이다
        if url is None:
            return reject(what, f"없는 앵커 #{anchor}")
        if not r.defs or len(r.defs) >= MAX_DEFS_PER_ROW:
            return reject(what, "정의 글을 더할 수 없는 행 (defs 가 비었거나 상한)")
        if len(plan.defs) >= MAX_DEFS:
            return reject(what, "정의 글 추가 상한")
        if (cat, r.symbol, r.meaning, url) not in plan.defs:
            plan.defs.append((cat, r.symbol, r.meaning, url))

    props = [p for p in props if isinstance(p, dict)]
    symbols = [unescape_fix(str(p.get("symbol") or "")).replace("<", r"\lt ").replace(">", r"\gt ")
               for p in props]
    sym_k = katex(symbols)
    row_k = katex([r.symbol for _, _, r in rows])
    skip = load_skip(doc.cat)
    seen: list[list[str]] = []
    near: list[tuple[int, Row]] = []

    for p, sym, k in zip(props, symbols, sym_k):
        kind, anchor = p.get("kind"), str(p.get("anchor") or "").strip().lstrip("#")
        if kind == "add_def":
            ref = refs.get(str(p.get("ref")))
            what = f"add_def {p.get('ref')!r}"
            if not ref:
                reject(what, "없는 행 번호")
                continue
            # 제안을 받는 동안 파일이 바뀌었을 수 있으니 위치가 아니라 기호로 다시 찾는다
            hit = [(r, rk) for (c, kd, r), rk in zip(rows, row_k)
                   if c == ref[0] and kd == "item" and r.symbol == ref[1] and rk["ok"]]
            pos = [r.symbol for r in next(g for g in groups if g.category == ref[0]).items]
            if len(hit) > 1 and ref[2] < len(pos) and pos[ref[2]] == ref[1]:
                nth = pos[:ref[2]].count(ref[1])
                hit = hit[nth:nth + 1]
            if len(hit) != 1:
                reject(what, "행이 바뀌었거나 하나로 정해지지 않음")
                continue
            r, rk = hit[0]
            if not contains(doc.seqs, rk["canon"]):
                reject(f"add_def `{r.symbol}`", "증명 밖 수식에 없는 기호")
                continue
            add_def(ref[0], r, rk["canon"], anchor, f"add_def `{r.symbol}`")
            continue

        meaning = clean_meaning(unescape_fix(str(p.get("meaning") or "")), idx)
        what = f"`{sym}` = {meaning}"
        if kind not in ("item", "convention"):
            reject(what, f"모르는 kind {kind!r}")
            continue
        if kind == "convention":
            parts = [x.strip() for x in sym.split(",")]
            pk = katex(parts)
            if len(parts) > 2 or not all(x["ok"] and x["bare"] for x in pk):
                reject(what, "관례 문자는 글자 하나나 둘")
                continue
            if any(_TRIVIAL_RE.match(x) for x in parts):
                reject(what, "자명한 행")
                continue
            why = check_meaning(meaning)
            if why:
                reject(what, why)
                continue
            taken = [x["canon"] for (c, kd, r) in rows if c == doc.cat and kd == "convention"
                     for x in katex([y.strip() for y in r.symbol.split(",")]) if x["ok"]]
            if not any(x["canon"] in taken for x in pk):
                reject(what, "관례 문자 후보 (글 하나로는 관례인지 알 수 없어 손으로 정한다)")
            continue
        why = check_symbol(sym, k, doc) or check_meaning(meaning)
        if not why and _BARE_LATIN_RE.match(sym):
            why = "로마자 한 글자는 표기법이 아니다"
        if why:
            reject(what, why)
            continue
        same = [(c, r) for (c, kd, r), rk in zip(rows, row_k)
                if kd == "item" and rk["ok"] and rk["canon"] == k["canon"]]
        exact = [x for x in same if norm_meaning(x[1].meaning) == norm_meaning(meaning)]
        if exact:
            # 기호와 뜻이 다 같으면 새 행이 아니라 정의 글 추가다
            add_def(exact[0][0], exact[0][1], k["canon"], anchor, what)
            continue
        mine = [r for c, r in same if c == doc.cat]
        if mine:
            reject(what, f"이 과목에 같은 기호가 있음 (`{mine[0].symbol}` = {mine[0].meaning})")
            continue
        if k["canon"] in skip:
            reject(what, "빼기로 정한 기호 (notation_skip.yml)")
            continue
        if k["canon"] in seen:
            reject(what, "제안 안의 중복")
            continue
        url = url_for(anchor, k["canon"])
        if url is None:
            reject(what, f"없는 앵커 #{anchor}")
            continue
        seen.append(k["canon"])
        near += [(len(plan.new), r) for (c, kd, r), rk in zip(rows, row_k)
                 if c == doc.cat and kd == "item" and rk["ok"] and rk["loose"] == k["loose"]]
        near += [(len(plan.new), Row("", s, m, [])) for i, (s, m, _) in enumerate(plan.new)
                 if katex([s])[0]["loose"] == k["loose"]]
        plan.new.append((sym, meaning, url))

    if near:
        listing = "\n".join(
            f"[{i}] 새 행: {plan.new[j][0]} = {plan.new[j][1]}\n    기존 행: {r.symbol} = {r.meaning}"
            for i, (j, r) in enumerate(near))
        try:
            v = {x.get("i"): x.get("verdict") for x in tw.llm_json(SAME_PROMPT + listing)
                 if isinstance(x, dict)}
        except Exception as e:  # noqa: BLE001 — 판정이 없으면 넣지 않는다
            log(f"비슷한 행 판정 실패: {e}")
            v = {}
        drop = {}
        for i, (j, r) in enumerate(near):
            if v.get(i) != "different":
                drop[j] = f"비슷한 행 `{r.symbol}` = {r.meaning} (판정 {v.get(i)})"
        for j, why in drop.items():
            reject(f"`{plan.new[j][0]}` = {plan.new[j][1]}", why)
        plan.new = [x for j, x in enumerate(plan.new) if j not in drop]
    for sym, meaning, _ in plan.new[MAX_NEW:]:
        reject(f"`{sym}` = {meaning}", "새 기호 상한")
    plan.new = plan.new[:MAX_NEW]
    return plan


# ---------------------------------------------------------------------------
# 적용과 쓰기 게이트
# ---------------------------------------------------------------------------

def apply_plan(text: str, plan: Plan, doc: Doc) -> str:
    head, groups = parse_file(text)
    label = f"§{doc.title}"
    for cat, sym, meaning, url in plan.defs:
        r = next(r for r in get_group(groups, cat).items
                 if r.symbol == sym and r.meaning == meaning)
        r.text += "\n" + def_lines(label, url)
    if plan.new:
        g = get_group(groups, doc.cat)
        for sym, meaning, url in plan.new:
            insert_row(g.items, make_row(sym, meaning, label, url))
    return render_file(head, groups)


def write_gate(old: str, new: str, plan: Plan) -> list[str]:
    """걸린 까닭들. 빈 목록이면 통과."""
    try:
        a, b = yaml.safe_load(old), yaml.safe_load(new)
    except yaml.YAMLError as e:
        return [f"YAML 파싱 실패 {e}"]
    errs = []
    it = iter(new.split("\n"))
    if not all(ln in it for ln in old.split("\n")):
        errs.append("기존 줄이 바뀌거나 빠졌다")

    def rows(d):
        return [(g["category"], kind, r) for g in d for kind in ("conventions", "items")
                for r in g.get(kind) or []]
    ra, rb = rows(a), rows(b)
    for _, _, r in rb:
        if set(r) != {"symbol", "meaning", "defs"} or not isinstance(r["symbol"], str) \
                or not isinstance(r["meaning"], str):
            return errs + [f"행 스키마 {r}"]
    if len(rb) != len(ra) + len(plan.new):
        errs.append(f"행 수 {len(ra)}+{len(plan.new)} != {len(rb)}")

    def defs(rs):
        return [(c, k, r["symbol"], r["meaning"], d["label"], d["url"])
                for c, k, r in rs for d in r.get("defs") or []]
    da, db = defs(ra), defs(rb)
    left = list(db)
    for x in da:
        if x not in left:
            errs.append(f"기존 정의 글이 사라졌다: {x[2]} {x[5]}")
        else:
            left.remove(x)
    if len(left) != len(plan.new) + len(plan.defs):
        errs.append(f"늘어난 정의 글 {len(left)} != {len(plan.new) + len(plan.defs)}")
    order = category_order()
    cats = [g["category"] for g in b]
    if any(c not in order for c in cats) or cats != sorted(set(cats), key=order.index):
        errs.append("과목 순서가 categories.yml 과 다르다")
    for g in b:
        if set(g) - {"category", "title", "conventions", "items"} or not g.get("items"):
            errs.append(f"과목 스키마 {g['category']}")
    pmap = permalink_map()
    for x in left:
        page = pmap.get(x[5].split("#")[0])
        if not page:
            errs.append(f"없는 주소 {x[5]}")
        elif x[4] != "§" + page["title"]:
            errs.append(f"라벨 {x[4]} 이 글 제목과 다르다")
        elif "#" in x[5] and x[5].split("#")[1] not in anchors_of(page["path"]):
            errs.append(f"없는 앵커 {x[5]}")
    return errs


def anchors_of(rel: str) -> set[str]:
    text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
    return {b.anchor for b in parse_labels(text).boxes if b.anchor}


def write_file(old: str, new: str) -> None:
    if NOTATIONS_PATH.read_text(encoding="utf-8") != old:
        raise RuntimeError("쓰는 사이에 notations.yml 이 바뀌었다")
    BACKUP_PATH.write_text(old, encoding="utf-8")
    tmp = NOTATIONS_PATH.with_suffix(".tmp")
    tmp.write_text(new, encoding="utf-8")
    shutil.copymode(NOTATIONS_PATH, tmp)
    tmp.replace(NOTATIONS_PATH)


def review_note(lines: list[str]) -> None:
    """이미 적힌 줄은 다시 적지 않는다 (재시도가 같은 것을 또 제안한다)."""
    old = REVIEW_PATH.read_text(encoding="utf-8") if REVIEW_PATH.exists() else \
        "# 기호 추출 리뷰\n\nnotation_extract_worker.py 가 넣지 않은 것. 살릴 것은 notations.yml 에 손으로 넣는다.\n"
    lines = [f"- {ln}" for ln in dict.fromkeys(lines) if f"- {ln}\n" not in old]
    if lines:
        REVIEW_PATH.write_text(
            old + f"\n## {time.strftime('%Y-%m-%d %H:%M')}\n\n" + "\n".join(lines) + "\n",
            encoding="utf-8")


def process_post(rel: str, dry: bool) -> list[str]:
    """변경 요약. 빈 목록이면 변경이 없다."""
    text = (BLOG_ROOT / rel).read_text(encoding="utf-8")
    if len(tw.strip_frontmatter(text)) < tw.MIN_BODY_CHARS:
        log(f"stub 건너뜀: {rel}")
        return []
    doc = load_doc(rel)
    terms = load_terms()
    _, groups = parse_file(NOTATIONS_PATH.read_text(encoding="utf-8"))
    refs: dict[str, tuple[str, str, int]] = {}
    props = tw.llm_json(build_prompt(doc, groups, refs, terms))
    if not isinstance(props, list):
        raise RuntimeError(f"배열이 아닌 제안: {str(props)[:200]}")
    # LLM 이 도는 몇 분 동안 손으로 고쳤을 수 있으니 다시 읽은 내용에 적용한다
    old = NOTATIONS_PATH.read_text(encoding="utf-8")
    _, groups = parse_file(old)
    plan = make_plan(props, doc, groups, refs, term_index(terms))
    for ln in plan.review:
        log(f"리뷰: {ln}")
    changes = [f"신규 `{s}` = {m} ← {u}" for s, m, u in plan.new]
    changes += [f"정의 글 추가 `{s}` = {m} ({c}) ← {u}" for c, s, m, u in plan.defs]
    if changes:
        # 비슷한 행 판정도 LLM 이라 그 사이의 수정까지 본다
        if NOTATIONS_PATH.read_text(encoding="utf-8") != old:
            raise RuntimeError("처리하는 사이에 notations.yml 이 바뀌었다. 다음 틱에 다시 한다")
        new = apply_plan(old, plan, doc)
        errs = write_gate(old, new, plan)
        if errs:
            raise RuntimeError("쓰기 게이트: " + " / ".join(errs[:5]))
        if not dry:
            write_file(old, new)
    if dry:
        log("[dry-run] 통과한 변경:\n  " + ("\n  ".join(changes) or "(없음)"))
        return []
    review_note(plan.review)
    return changes


# ---------------------------------------------------------------------------
# 라벨 점검 (LLM 없음)
# ---------------------------------------------------------------------------

def fix_labels(text: str, pmap: dict[str, dict]) -> tuple[str, int, list[str]]:
    """(고친 글, 고친 라벨 수, 없는 주소와 앵커)."""
    lines = text.split("\n")
    n, dead = 0, []
    cache: dict[str, set[str]] = {}
    for i, ln in enumerate(lines):
        m = re.match(r"^      url: (\S+)$", ln)
        if not m or not lines[i - 1].startswith("    - label: "):
            continue
        base, _, anchor = m.group(1).partition("#")
        page = pmap.get(base.rstrip("/"))
        if not page:
            dead.append(f"없는 주소 {m.group(1)}")
            continue
        want = f"    - label: {scalar('§' + page['title'])}"
        if yaml.safe_load(lines[i - 1])[0]["label"] != "§" + page["title"]:
            lines[i - 1] = want
            n += 1
        if anchor and anchor not in cache.setdefault(page["path"], anchors_of(page["path"])):
            dead.append(f"없는 앵커 {m.group(1)}")
    return "\n".join(lines), n, dead


def lint_step(state: dict, dry: bool) -> int:
    """고친 라벨 수."""
    old = NOTATIONS_PATH.read_text(encoding="utf-8")
    parse_file(old)
    new, n, dead = fix_labels(old, permalink_map())
    if n:
        a, b = yaml.safe_load(old), yaml.safe_load(new)
        for d in (a, b):
            for g in d:
                for r in (g.get("conventions") or []) + g["items"]:
                    for x in r["defs"]:
                        x.pop("label")
        if a != b:
            raise RuntimeError("라벨 점검이 라벨 밖을 바꿨다")
        log(f"라벨 {n}건을 현재 제목으로 고침" + (" [dry-run]" if dry else ""))
        if not dry:
            write_file(old, new)
    fresh = [x for x in dict.fromkeys(dead) if x not in state.get("dead", [])]
    for x in fresh:
        log(f"점검: {x}")
    if not dry:
        state["dead"] = list(dict.fromkeys(dead))
        review_note([f"점검: {x}" for x in fresh])
    return n


# ---------------------------------------------------------------------------
# main
# ---------------------------------------------------------------------------

def load_state() -> dict:
    if not STATE_PATH.exists():
        return {"posts": {}}
    return json.loads(STATE_PATH.read_text(encoding="utf-8"))


def save_state(state: dict) -> None:
    STATE_PATH.parent.mkdir(parents=True, exist_ok=True)
    tmp = STATE_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(state, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(STATE_PATH)


def commit(title: str, detail: str, yml_was_dirty: bool, enabled: bool) -> None:
    if not enabled:
        return
    paths = [str(p.relative_to(BLOG_ROOT)) for p in (NOTATIONS_PATH, REVIEW_PATH)
             if p.is_relative_to(BLOG_ROOT)]
    if yml_was_dirty:
        log("notations.yml 에 커밋 전 수정이 있어 커밋에서 뺀다 (autopush 가 가져간다)")
        paths = paths[1:]
    tw.commit_outputs(title, paths, detail, log=log)


def main() -> int:
    global _ticked
    _ticked = False
    rc = tick()
    if _ticked:
        # 추출이 실패했거나 할 일이 없었어도 돈다. 용어 워커(10분 앞)의 새 항목까지 본다.
        import index_verify  # 이 모듈을 import 하므로 여기서 부른다
        index_verify.verify_step()
    return rc


_ticked = False  # 잠금을 쥔 정규 틱인가


def tick() -> int:
    global _ticked
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--status", action="store_true")
    ap.add_argument("--no-commit", action="store_true")
    ap.add_argument("--post", help="이 글을 처리한다 (레포 기준 경로)")
    args = ap.parse_args()
    dry, quiet = args.dry_run, args.dry_run or args.no_commit

    state = load_state()
    st = state["posts"]
    if args.status:
        posts = ordered_posts(parse_file(NOTATIONS_PATH.read_text(encoding="utf-8"))[1])
        done = [sum(1 for p in posts if min(2, st.get(p, {}).get("revision_attempts", 0)) >= n)
                for n in (1, 2)]
        print(f"ko 글 {len(posts)} · 1회 {done[0]} · 2회 {done[1]} · 격리 "
              f"{sum(1 for v in st.values() if v.get('quarantined_until', 0) > time.time())}")
        return 0

    # 용어 워커와 같은 잠금을 쓴다. relabel.py 가 _data/*.yml 의 앵커를 옮길 때 잡는 잠금이고,
    # LLM 워커 둘이 겹치지 않게도 한다.
    if not tw.acquire_lock():
        log("용어 워커나 앞 틱이 도는 중 — 이번 틱 쉼")
        return 0
    _ticked = not quiet and not args.post
    if not os.access(tw.LLM_BIN, os.X_OK):
        log(f"LLM 바이너리 없음: {tw.LLM_BIN}")
        return 1

    rel_yml = str(NOTATIONS_PATH.relative_to(BLOG_ROOT))
    was_dirty = bool(tw.dirty_paths([rel_yml]))
    if lint_step(state, dry):
        commit("Notations (labels)", "글 제목에 맞춰 라벨 갱신", was_dirty, not quiet)
    if not dry:
        save_state(state)

    excluded: set[str] = set()
    lease = None
    posts = ordered_posts(parse_file(NOTATIONS_PATH.read_text(encoding="utf-8"))[1])
    if args.post:
        if args.post not in posts:
            log(f"대상 글이 아님: {args.post}")
            return 1
        posts = [args.post]
        kind = "retry" if st.get(args.post, {}).get("revision_attempts") else "first"
        rel, lease = args.post, tw.try_acquire_file_locks([BLOG_ROOT / args.post])
        if lease is None:
            log(f"content lock 사용 중: {rel}")
            return 1
    else:
        rel, kind = tw.select_post(state, excluded, posts)
        while rel is not None:
            lease = tw.try_acquire_file_locks([BLOG_ROOT / rel])
            if lease is not None:
                break
            log(f"content lock 사용 중이라 건너뜀: {rel}")
            excluded.add(rel)
            rel, kind = tw.select_post(state, excluded, posts)
        if rel is None:
            # 할 일이 없어도 한 줄은 남긴다. 대시보드가 로그의 mtime 으로 생존을 본다.
            log("대상 없음 (본문 세대별 2회 완료)" if not excluded
                else "대기 대상이 모두 content-locked — 이번 틱 건너뜀")
            return 0

    try:
        log(f"선정({kind}): {rel}")
        ps = st.setdefault(rel, {})
        was_dirty = bool(tw.dirty_paths([rel_yml]))
        try:
            changes = process_post(rel, dry)
        except Exception as e:  # noqa: BLE001
            log(f"실패: {rel}: {e}")
            ps["fails"] = ps.get("fails", 0) + 1
            if ps["fails"] >= tw.QUARANTINE_FAILS:
                ps["quarantined_until"] = time.time() + tw.QUARANTINE_SEC
                ps["fails"] = 0
                if not quiet:
                    tw.send_notify(f"{rel} {tw.QUARANTINE_FAILS}회 실패 → 7일 격리: {str(e)[:200]}",
                                   subject="[기호 추출]", ttl=None)
            if not dry:
                save_state(state)
            return 1
        ps["last_checked"] = time.time()
        current = tw.ko_content_commits().get(rel)
        if current:
            ps["content_commit"] = current[0]
        ps["revision_attempts"] = (min(2, int(ps.get("revision_attempts", 1)) + 1)
                                   if kind == "retry" else 1)
        ps["fails"] = 0
        if not dry:
            save_state(state)
        log("변경: " + " · ".join(changes) if changes else f"변경 없음: {rel}")
        commit("Notations (extract)" if changes else "Notations (review)",
               f"{Path(rel).stem} " + (f"기호 {len(changes)}건" if changes else "리뷰 메모"),
               was_dirty, not quiet)
        return 0
    finally:
        lease.release()


if __name__ == "__main__":
    sys.exit(main())
