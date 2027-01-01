#!/usr/bin/env python3
"""마빈의 방(/{ko,en}/play/room)의 물건들이 보여 줄 기록을 센다. 나오는 것은 assets/data/room.json 하나다.

    python3 scripts/room/records.py [--site _site] [--out assets/data/room.json]

글의 날짜는 front matter 의 date, 고친 날은 git 기록이다. 발행된 한국어 수학 글만 이름이 나오고,
영어판도 이 기록을 쓰고 제목과 정리 이름만 짝이 되는 영어 글에서 가져온다.
초안은 "쓴 날들"의 글자 수에만 들어간다. 배포 빌드(build-deploy.yml)가 매번 새로 세어 _site 에 넣고,
저장소에 있는 파일은 dev 서버와 그 단계가 실패했을 때를 위한 것이다.

고친 글자를 셀 때 뺀 것: 크론과 일괄 정리 커밋(SKIP), 한 번에 BULK 편이 넘게 바뀐 커밋, 링크와 표식,
빈칸만 바뀐 줄, 자리만 옮긴 줄.
"""
import argparse
import collections
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parents[2]
SKIP = re.compile(r"\[lastmod-skip\]|\[dev\]|\[cron\]|^cron|^EN |mechanical|재번역|^chore|^Merge|\[Dash\]", re.I)
BULK = 25                # 이보다 많은 글이 한 커밋에 바뀌면 일괄 치환으로 본다
TOUCH, REWRITE = 80, 800  # 글을 만진 날, 크게 고친 날로 칠 글자 수
THEOREMS = ("정리", "명제", "보조정리", "따름정리")

FONTS = r"\\(?:mathcal|mathfrak|mathbb|mathscr|mathsf)\s*\{?\s*[A-Za-z]\b\s*\}?"
SKIP_TEX = set("""left right middle bigl bigr Bigl Bigr biggl biggr big Big bigg text textrm textbf mathrm mathbf mathit
operatorname begin end frac dfrac tfrac quad qquad label tag rm bf it hskip kern hspace vspace nonumber notag
limits nolimits displaystyle textstyle scriptstyle mathbin mathrel mathop mathord mathopen mathclose phantom
hphantom vphantom substack color underbrace overbrace overline underline widehat widetilde bar hat tilde dot
lvert rvert lVert rVert langle rangle lbrace rbrace lbrack rbrack lfloor rfloor sqrt cdots ldots dots vdots
ddots mid colon bigm boxed cdot mathcal mathfrak mathbb mathscr mathsf boldsymbol pmb limits stackrel overset
underset xrightarrow xleftarrow mathstrut smash hline prime ast star id tiny small vert Vert scriptsize footnotesize x dd""".split())
# 어느 해에나 많은 것은 유행이 아니다
ALWAYS = {r"\in", r"\rightarrow", r"\to", r"\subseteq", r"\subset", r"\times", r"\leq", r"\geq", r"\neq", r"\circ", r"\mapsto", r"\cong"}
SAME = {r"\le": r"\leq", r"\ge": r"\geq", r"\ne": r"\neq", r"\longrightarrow": r"\rightarrow", r"\R": r"\mathbb{R}",
        r"\C": r"\mathbb{C}", r"\Z": r"\mathbb{Z}", r"\Q": r"\mathbb{Q}", r"\N": r"\mathbb{N}", r"\varnothing": r"\emptyset"}


# 글이 아닌 이정표. 날짜는 git 기록에서 그 파일이 처음 생긴 날이다
# [날짜, "text", 한국어, 주소, 영어, 주소]
EXTRA = [["2026-03-06", "text", "첫 영어 글", "/en/", "First post in English", "/en/"],
         ["2026-06-07", "text", "마빈이 들어옴", "/ko/about-Marvin", "Marvin moves in", "/en/about-Marvin"],
         ["2026-07-18", "text", "찾아보기", "/ko/terms", "Index of terms (in Korean)", "/ko/terms"],
         ["2026-09-09", "text", "의존성 그래프", "/ko/dependencies", "Dependency graph", "/en/dependencies"],
         ["2026-12-10", "text", "첫 움직이는 그림", "", "First interactive figure", ""],
         ["2026-12-31", "text", "과목별 PDF 책", "", "PDF books by subject", ""]]
KIND = {"정리": "Theorem", "명제": "Proposition", "보조정리": "Lemma", "따름정리": "Corollary"}


def git(*args):
    return subprocess.Popen(["git", "-C", str(ROOT), "-c", "core.quotepath=off", *args], stdout=subprocess.PIPE,
                            text=True, encoding="utf-8", errors="replace")


def field(front, key):
    m = re.search(rf"^{key}: *(.+?) *$", front, re.M)
    return m[1].strip("\"'") if m else None


def posts():
    out = {}
    for path in sorted((ROOT / "_posts/Math").glob("*/ko/*.md")):
        text = path.read_text(encoding="utf-8")
        _, front, body = text.split("---", 2)
        if re.search(r"^published: *false", front, re.M):
            continue
        labels = re.findall(r"^:::+ *([가-힣]+)|<ins[^>]*>\**([가-힣]+)", body, re.M)
        labels = collections.Counter(a or b for a, b in labels)
        out[str(path.relative_to(ROOT))] = dict(
            url=field(front, "permalink"), title=field(front, "title"), date=field(front, "date")[:10], body=body,
            labels=labels, theorems=sum(labels[k] for k in THEOREMS))
    return out


def english():
    """영어 글의 주소마다 제목과 본문."""
    out = {}
    for path in (ROOT / "_posts/Math").glob("*/en/*.md"):
        _, front, body = path.read_text(encoding="utf-8").split("---", 2)
        if not re.search(r"^published: *false", front, re.M):
            out[field(front, "permalink")] = (field(front, "title"), body)
    return out


def clean(line):
    line = re.sub(r"\]\([^)]*\)|\{:[^}]*\}|<[^>]+>", "", line)
    return re.sub(r"[\s*_\\]+", "", line)


def history(paths):
    """git 기록을 새것부터 읽어 날마다, 글마다 새로 쓴 글자 수를 센다. 이름이 바뀐 글은 지금 이름으로 잇는다."""
    days, touched = collections.Counter(), collections.defaultdict(collections.Counter)
    alias, commit, path = {}, None, None
    files = {}

    def flush():
        if not commit:
            return
        day, subject = commit
        real = {}
        for p, (minus, plus) in files.items():
            real[p] = sum(len(s) * n for s, n in (plus - minus).items())
        if not SKIP.search(subject) and sum(n > 0 for n in real.values()) <= BULK:
            for p, n in real.items():
                days[day] += n
                touched[p][day] += n

    log = git("log", "--no-merges", "--no-color", "-M", "-p", "-U0", "--format=%x01%ad|%s", "--date=short", "--", "_posts")
    for line in log.stdout:
        if line[0] == "\x01":
            flush()
            day, subject = line[1:].rstrip("\n").split("|", 1)
            commit, files, path = (day, subject), {}, None
        elif line.startswith("diff --git "):
            path = None
        elif line.startswith("rename from "):
            old = line[12:].rstrip("\n")
        elif line.startswith("rename to "):
            new = line[10:].rstrip("\n")
            alias[old] = alias.get(new, new)
        elif line.startswith("+++ ") or line.startswith("--- "):
            name = line[4:].rstrip("\n").strip('"')
            if line[0] == "+" and name.startswith("b/") and "/en/" not in name:
                path = alias.get(name[2:], name[2:])
                files.setdefault(path, (collections.Counter(), collections.Counter()))
        elif path and line[0] in "+-":
            files[path][line[0] == "+"][clean(line[1:])] += 1
    flush()
    if log.wait():
        raise SystemExit("git log 이 실패했다")
    return days, {p: touched[p] for p in paths}


def symbols(text):
    count = collections.Counter()
    for tex in re.findall(r"\$\$(.+?)\$\$|\$(.+?)\$", text, re.S):
        tex = tex[0] or tex[1]
        for m in re.finditer(FONTS + r"|\\[A-Za-z]+", tex):
            s = m[0]
            if re.match(FONTS, s):
                s = re.sub(r"\\(\w+?)\s*\{?\s*([A-Za-z])\s*\}?$", r"\\\1{\2}", s)
            elif s[1:] in SKIP_TEX:
                continue
            s = SAME.get(s, s)
            if s not in ALWAYS:
                count[s] += 1
    return count


def plant(items, site):
    """그래프를 화분에 심는다: 높이는 먼저 읽을 글이 몇 겹인가, 가로는 이웃한 글들의 가운데."""
    data = json.loads((site / "assets/data/dependencies-ko.json").read_text(encoding="utf-8"))
    node = {n["id"]: n for n in data["nodes"]}
    index = {p["url"]: i for i, p in enumerate(items)}
    up = [[] for _ in items]
    links = []
    for l in data["links"]:
        a, b = index.get(l["source"]), index.get(l["target"])
        if a is None or b is None or a == b or l["relation"] == "forward":
            continue
        links.append((a, b, l["relation"] == "required"))
        if l["relation"] == "required":
            up[b].append(a)
    depth = {}

    def level(i, seen=()):
        if i in depth:
            return depth[i]
        best = 0
        for j in up[i]:
            if j not in seen:
                best = max(best, level(j, seen + (i,)) + 1)
        depth[i] = best
        return best

    for i in range(len(items)):
        level(i)
    near = collections.defaultdict(list)
    for a, b, need in links:
        near[a].append((b, 1 if need else .3))
        near[b].append((a, 2 if need else .3))
    order = {c["key"]: i for i, c in enumerate(data["categories"])}
    x = [order.get(node.get(p["url"], {}).get("category"), 0) / max(1, len(order)) - .5 + (i % 7) * .002 for i, p in enumerate(items)]
    rows = collections.defaultdict(list)
    for i in range(len(items)):
        rows[depth[i]].append(i)
    for _ in range(80):
        for d in sorted(rows):
            for i in rows[d]:
                w = sum(k for _, k in near[i])
                if w:
                    x[i] = .5 * x[i] + .5 * sum(x[j] * k for j, k in near[i]) / w
            row = sorted(rows[d], key=lambda i: x[i])
            # 한 줄이 너무 빽빽하거나 너무 벌어지지 않게 고른 간격으로 반쯤 편다
            width = min(1, .16 + len(row) * .045)
            for k, i in enumerate(row):
                even = ((k + .5) / len(row) - .5) * width
                x[i] = .35 * x[i] + .65 * even
    # 위아래로도 조금 흔들어 층이 줄로 보이지 않게
    out = []
    for i in range(len(items)):
        n = node.get(items[i]["url"], {})
        out.append([round(x[i], 4), round(depth[i] + ((i * 7919) % 13 / 13 - .5) * .7, 2), n.get("hue", 0)])
    return out, links


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--site", default=str(ROOT / "_site"))
    ap.add_argument("--out", default=str(ROOT / "assets/data/room.json"))
    a = ap.parse_args()
    table = posts()
    items = sorted(table.values(), key=lambda p: (p["date"], p["url"]))
    paths = {v["url"]: k for k, v in table.items()}
    index = {p["url"]: i for i, p in enumerate(items)}
    days, touched = history(table)
    for p in items:
        days[p["date"]] += 0

    # 쓴 날들: 글자 수를 네 단계로
    calendar = {}
    dates = {p["date"] for p in items}
    for day, n in sorted(days.items()):
        level = 4 if n >= 6000 else 3 if n >= 2000 else 2 if n >= 500 else 1 if n >= TOUCH else 0
        if day in dates:
            level = max(level, 2)
        if level:
            calendar[day] = level

    rewrites = []
    for path, by in touched.items():
        i = index[table[path]["url"]]
        for day, n in by.items():
            if n >= REWRITE and day > table[path]["date"]:
                rewrites.append([day, i])
    polished = sorted(((sum(n >= TOUCH for n in by.values()), index[table[p]["url"]]) for p, by in touched.items()), reverse=True)[:12]

    cited = collections.Counter()
    data = json.loads((pathlib.Path(a.site) / "assets/data/dependencies-ko.json").read_text(encoding="utf-8"))
    for l in data["links"]:
        if l["source"] in index and l["target"] in index:
            cited[l["source"]] += l["weight"]
    labels = sum((p["labels"] for p in items), collections.Counter())
    proofs = []
    for p in items:
        for m in re.finditer(r"^::: *증명[^\n]*\n(.*?)^:::", p["body"], re.M | re.S):
            before = re.findall(r"^:::+ *((?:정리|명제|보조정리|따름정리) *\d+[^\n{]*)", p["body"][:m.start()], re.M)
            proofs.append((len(clean(m[1])), index[p["url"]], before[-1].strip() if before else ""))
    longest = max(proofs)
    size = [len(re.sub(r"\s", "", p["body"])) for p in items]

    en = english()
    other = [en.get(p["url"].replace("/ko/", "/en/", 1), (p["title"], "")) for p in items]  # 영어 글이 없으면 한국어 제목
    label = ""
    if m := re.match(r"(\S+) *(\d+)", longest[2]):
        label = f"{KIND[m[1]]} {m[2]}"
        if found := re.search(rf"^:::+ *({label}(?!\d)[^\n{{]*)", other[longest[1]][1], re.M):
            label = found[1].strip()

    years = {}
    for y in sorted({p["date"][:4] for p in items}):
        own = [p for p in items if p["date"][:4] == y]
        signs = symbols("\n".join(p["body"] for p in own))
        cats = collections.Counter(p["url"].split("/")[3] for p in own)
        years[y] = dict(posts=len(own), theorems=sum(p["theorems"] for p in own), days=sum(d[:4] == y for d in calendar),
                        subjects=cats.most_common(3), signs=signs.most_common(10),
                        longest=max((size[index[p["url"]]], index[p["url"]]) for p in own))

    total, marks = 0, []
    for i, p in enumerate(items):
        if i + 1 in (1, 50, 100, 150, 200, 250) or (i + 1) % 100 == 0:
            marks.append([p["date"], "post", i + 1, i])
        for n in (100, 500, 1000, 1500, 2000, 2500, 3000):
            if total < n <= total + p["theorems"]:
                marks.append([p["date"], "theorem", n, i])
        total += p["theorems"]

    marks = sorted(marks + EXTRA)

    place, links = plant(items, pathlib.Path(a.site))
    out = dict(
        posts=[[p["date"], p["url"], p["title"], p["theorems"], o[0]] for p, o in zip(items, other)], place=place, links=[[x, y, int(n)] for x, y, n in links],
        calendar=calendar, rewrites=sorted(rewrites), polished=[[n, i] for n, i in polished], years=years, marks=marks,
        cited=[[n, index[u]] for u, n in cited.most_common(5)], proof=[*longest, label],
        long=sorted(((n, i) for i, n in enumerate(size)), reverse=True)[:3],
        totals=dict(chars=sum(size), labels=dict(labels.most_common(12)), proofs=len(proofs),
                    formulas=sum(len(re.findall(r"\$\$.+?\$\$|\$[^$]+\$", p["body"], re.S)) for p in items)))
    path = pathlib.Path(a.out)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    tmp.replace(path)
    print(f"{path}: 글 {len(items)}편, 쓴 날 {len(calendar)}일, {path.stat().st_size // 1024}KB")


if __name__ == "__main__":
    main()
