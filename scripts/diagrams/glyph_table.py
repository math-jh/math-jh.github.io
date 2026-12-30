#!/usr/bin/env python3
"""다이어그램 SVG 의 글자꼴 → 유니코드 표를 만든다: assets/js/custom/hidden/figure_glyphs.js

dvisvgm --no-fonts 는 글자를 <path id='g2-102'> 처럼 외곽선으로 남긴다. id 의 뒤쪽은 글꼴 안의 번호지만
앞쪽(어느 글꼴인지)은 파일마다 다르다. 그래서 TeX 글꼴(Type 1)의 외곽선에서 폭과 높이의 비, 왼쪽 여백을
미리 재어 두고, 브라우저(figure_dots.js)가 같은 번호에서 모양이 가장 가까운 것을 고른다. 그림마다 표를
고칠 필요는 없고, 새 글꼴을 쓰기 시작했을 때만 FAMILIES 에 더해 다시 만든다.

    python3 scripts/diagrams/glyph_table.py            표를 다시 쓴다
    python3 scripts/diagrams/glyph_table.py --check    assets/images 의 글자를 모두 맞춰 보고 못 읽는 것을 센다
"""
import collections, glob, json, os, re, subprocess, sys
from fontTools import agl
from fontTools.pens.recordingPen import RecordingPen
from fontTools.t1Lib import T1Font

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'assets/js/custom/hidden/figure_glyphs.js')
FAMILIES = {  # 이름: (크기, 글자를 바꾸는 법)
    'cmr': ([5, 6, 7, 8, 9, 10, 12], None), 'cmmi': ([5, 6, 7, 8, 9, 10, 12], None),
    'cmsy': ([5, 6, 7, 8, 9, 10], 'cal'), 'msbm': ([5, 7, 10], 'bb'), 'msam': ([5, 7, 10], None),
    'eufm': ([5, 7, 10], 'frak'), 'cmbx': ([5, 7, 10, 12], 'bf'), 'cmb': ([10], 'bf'), 'cmdunh': ([10], None),
    'cmti': ([7, 8, 10], None), 'cmss': ([8, 10], 'sf'), 'rsfs': ([5, 7, 10], 'cal'), 'cmex': ([7, 9, 10], None),
}
BASE = {'cal': (0x1d49c, None), 'bb': (0x1d538, None), 'frak': (0x1d504, 0x1d51e), 'bf': (0x1d400, 0x1d41a), 'sf': (0x1d5a0, 0x1d5ba)}
HOLES = {'cal': dict(B='ℬ', E='ℰ', F='ℱ', H='ℋ', I='ℐ', L='ℒ', M='ℳ', R='ℛ'),
         'bb': dict(C='ℂ', H='ℍ', N='ℕ', P='ℙ', Q='ℚ', R='ℝ', Z='ℤ'), 'frak': dict(C='ℭ', H='ℌ', I='ℑ', R='ℜ', Z='ℨ')}
NAMES = dict(  # agl 이 모르거나 TeX 에서 뜻이 다른 이름
    epsilon='ϵ', epsilon1='ε', theta1='ϑ', pi1='ϖ', rho1='ϱ', sigma1='ς', phi='ϕ', phi1='φ', lscript='ℓ', dotlessi='ı', dotlessj='ȷ',
    minus='-', hyphen='-', periodcentered='·', asteriskmath='∗', openbullet='∘', bullet='•', prime='′', arrowright='→', arrowleft='←',
    arrowup='↑', arrowdown='↓', arrowboth='↔', arrowdblright='⇒', arrowdblleft='⇐', arrowdblboth='⇔', circleplus='⊕', circlemultiply='⊗',
    circleminus='⊖', circledot='⊙', multiply='×', plusminus='±', reflexsubset='⊆', reflexsuperset='⊇', propersubset='⊂', propersuperset='⊃',
    element='∈', owner='∋', emptyset='∅', infinity='∞', universal='∀', existential='∃', logicalnot='¬', union='∪', intersection='∩',
    logicaland='∧', logicalor='∨', unionmulti='⊎', bar='|', bardbl='‖', angbracketleft='⟨', angbracketright='⟩', backslash='∖', nabla='∇',
    similar='∼', similarequal='≃', approxequal='≈', equivalence='≡', lessequal='≤', greaterequal='≥', perpendicular='⊥', latticetop='⊤',
    braceleft='{', braceright='}', turnstileleft='⊢', turnstileright='⊣', aleph='ℵ', star='⋆', diamondmath='⋄', unionsq='⊔', intersectionsq='⊓',
    partialdiff='∂', slash='/', flat='♭', natural='♮', sharp='♯', floorleft='⌊', floorright='⌋', ceilingleft='⌈', ceilingright='⌉',
    integral='∫', coproduct='⨿', proportional='∝', negationslash='', mapsto='', tie='', vector='', quoteright='’', less='<', greater='>',
    ff='ff', fi='fi', fl='fl', ffi='ffi', ffl='ffl', summationtext='∑', summationdisplay='∑', producttext='∏', productdisplay='∏',
    integraltext='∫', integraldisplay='∫', coproducttext='∐', coproductdisplay='∐', circleplustext='⨁', circleplusdisplay='⨁',
    circlemultiplytext='⨂', circlemultiplydisplay='⨂', uniontext='⋃', uniondisplay='⋃', intersectiontext='⋂', intersectiondisplay='⋂',
    square='□', squaresolid='■', multicloseleft='⋉', multicloseright='⋊', notdivides='∤', subsetnoteql='⊊', planckover2pi1='ℏ', planckover2pi='ℏ')
ACCENT = {'macron', 'tilde', 'circumflex', 'caron', 'breve', 'acute', 'grave', 'dieresis', 'dotaccent', 'ring', 'cedilla'}


def char(family, name, style):
    if name in ACCENT or name in ('arrowhookleft', 'arrowhookright'):
        return ''
    if style and re.fullmatch('[A-Za-z]', name):
        up, low = BASE[style]
        if name in HOLES.get(style, {}):
            return HOLES[style][name]
        if name.isupper():
            return chr(up + ord(name) - 65)
        if low:
            return chr(low + ord(name) - 97)
        return ''
    if name in NAMES:
        return NAMES[name]
    if family == 'cmex':                           # 큰 괄호. 여러 토막으로 이어 붙이는 것은 뺀다
        big = re.match(r'(parenleft|parenright|bracketleft|bracketright|braceleft|braceright|angbracketleft|angbracketright|slash)(big|Big|bigg|Bigg)$', name)
        return dict(parenleft='(', parenright=')', bracketleft='[', bracketright=']').get(big[1]) or NAMES[big[1]] if big else ''
    return agl.toUnicode(name)


def shape(points):
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    side = max(w, h)
    return (round(w / side * 200), round(h / side * 200), round(min(xs) / side * 200)) if side else None


def build():
    table = collections.defaultdict(list)
    for family, (sizes, style) in FAMILIES.items():
        for size in sizes:
            path = subprocess.run(['kpsewhich', f'{family}{size}.pfb'], capture_output=True, text=True).stdout.strip()
            if not path:
                print('없는 글꼴', family, size)
                continue
            font = T1Font(path)
            font.parse()
            glyphs = font.getGlyphSet()
            for code, name in enumerate(font['Encoding']):
                if name == '.notdef' or name not in glyphs:
                    continue
                pen = RecordingPen()
                glyphs[name].draw(pen)
                points = [a[-1] for _, a in pen.value if a]
                found = shape(points) if len(points) > 1 else None
                if not found:
                    continue
                side = max(max(p[0] for p in points) - min(p[0] for p in points), max(p[1] for p in points) - min(p[1] for p in points))
                row = [char(family, name, style), *found, round(side)]
                if not any(row[0] == r[0] and max(abs(a - b) for a, b in zip(row[1:4], r[1:4])) < 2 and abs(row[4] - r[4]) < 40 for r in table[code]):
                    table[code].append(row)
    return table


def points_of(d):
    out, x, y = [], 0, 0
    for c, rest in re.findall(r'([MLHVCSQTZ])([^MLHVCSQTZ]*)', d):
        v = [float(t) for t in re.findall(r'-?(?:\d+\.\d*|\.\d+|\d+)', rest)]
        k = dict(M=2, L=2, H=1, V=1, C=6, S=4, Q=4, T=2, Z=0)[c]
        for i in range(0, len(v), k or 1):
            q = v[i:i + k]
            x, y = (q[0], y) if c == 'H' else (x, q[0]) if c == 'V' else q[-2:]
            out.append((x, y))
    return out


def check(table):
    seen, bad = collections.Counter(), collections.defaultdict(set)
    for file in glob.glob(os.path.join(ROOT, 'assets/images/**/*.svg'), recursive=True):
        with open(file, encoding='utf-8') as f:
            for i, d in re.findall(r"<path id='g\d+-(\d+)' d='([^']*)'", f.read()):
                s = shape(points_of(d)) if d else None
                near = min((max(abs(a - b) for a, b in zip(s, r[1:4])), r[0]) for r in table[int(i)]) if s and table[int(i)] else (99, '')
                seen['모두'] += 1
                if near[0] > 8:
                    bad[os.path.relpath(file, ROOT)].add(int(i))
    print(dict(seen), '모르는 꼴이 있는 그림', len(bad))
    for file, codes in sorted(bad.items()):
        print(' ', file, sorted(codes)[:20])


if __name__ == '__main__':
    made = build()
    if '--check' in sys.argv:
        check(made)
    else:
        body = json.dumps({str(k): made[k] for k in sorted(made)}, ensure_ascii=False, separators=(',', ':'))
        with open(OUT, 'w', encoding='utf-8') as f:
            f.write('// scripts/diagrams/glyph_table.py 가 만든 것. 손으로 고치지 말 것.\n// 글꼴 안의 번호: [[글자, 폭, 높이, 왼쪽 여백 (긴 쪽을 200 으로), 긴 쪽의 길이(1000 = 글자 크기)]]\n'
                    "(function (root) {\n  var table = " + body + ";\n  if (typeof module !== 'undefined' && module.exports) module.exports = table;\n  else root.FigureGlyphs = table;\n})(this);\n")
        print(OUT, os.path.getsize(OUT))
