// notation_katex.js — 기호 추출 워커(notation_extract_worker.py)가 부르는 KaTeX 부품.
// stdin: {"items": [{"tex": "...", "display": false}, ...]}
// stdout: 같은 순서의 [{"ok": true, "canon": [...], "loose": "...", "seqs": [[...], ...], "bare": false}]
//         조판이 안 되면 {"ok": false, "err": "..."}
//
// canon 은 파스 트리에서 뜻과 무관한 차이(중괄호, 공백, 위첨자와 아래첨자의 순서, \left \right,
// 매크로 이름, * 와 \ast)를 없앤 열이다. 표기만 다른 같은 기호는 canon 이 같다.
// seqs 는 트리 안의 모든 열이다. 기호가 어떤 수식에 나오는지는 기호의 canon 이 그 수식의 seqs
// 가운데 하나에 이어진 구간으로 들어 있는지로 본다.
// loose 는 canon 에서 머리 글자를 뺀 나머지 변수 이름을 나온 순서로 바꾼 것이다. H_n(X) 와 H_k(Y) 가 같아진다.
// bare 는 글자 하나뿐인 기호인지다.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const REPO = path.resolve(__dirname, '..', '..');
const katex = require(path.join(REPO, 'assets/katex/katex.min.js'));
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(REPO, 'assets/js/katex-macros.js'), 'utf8'), sandbox);
const MACROS = sandbox.window.KATEX_MACROS || {};
if (!Object.keys(MACROS).length) throw new Error('KATEX_MACROS 를 못 읽었다');

const SAME = {
  '*': '\\ast', '∗': '\\ast', '\\lt': '<', '\\gt': '>', '\\le': '\\leq', '\\ge': '\\geq',
  '\\to': '\\rightarrow', '\\gets': '\\leftarrow', '\\colon': ':',
  '\\lvert': '|', '\\rvert': '|', '\\vert': '|', '\\mid': '|', '∣': '|',
  '\\lVert': '\\|', '\\rVert': '\\|', '\\Vert': '\\|', '∥': '\\|', '\\parallel': '\\|',
  '\\cdots': '\\ldots', '\\dots': '\\ldots', '…': '\\ldots', '\\@cdots': '\\ldots',
  '\\lbrace': '\\{', '\\rbrace': '\\}', '\\lbrack': '[', '\\rbrack': ']', '−': '-',
};
const sym = (t) => SAME[t] || t;
const DROP = new Set(['spacing', 'kern', 'internal', 'cr']);
const FLAT = new Set(['ordgroup', 'mclass', 'styling', 'sizing', 'color', 'pmb', 'hphantom', 'htmlmathml']);

function seq(x) {
  if (x == null) return [];
  if (Array.isArray(x)) return x.flatMap(seq);
  if (DROP.has(x.type)) return [];
  if (x.type === 'htmlmathml') return seq(x.html);
  if (FLAT.has(x.type)) return seq(x.body);
  if (x.type === 'leftright') return [sym(x.left), ...seq(x.body), sym(x.right)].filter((t) => t !== '.');
  if (x.type === 'delimsizing') return x.delim === '.' ? [] : [sym(x.delim)];
  if (x.type === 'supsub') return [{ t: 'supsub', base: seq(x.base), sup: seq(x.sup), sub: seq(x.sub) }];
  if (x.type === 'op' && !x.body) return [sym(x.name)];
  if (typeof x.text === 'string' && !x.body) return [sym(x.text)];
  const o = { t: x.type };
  for (const k of Object.keys(x).sort()) {
    if (['type', 'loc', 'mode', 'limits', 'alwaysHandleSupSub', 'parentIsSupSub', 'symbol',
      'suppressBaseShift', 'isCharacterBox', 'colSeparationType', 'rowGaps', 'tags', 'leqno',
      'hskipBeforeAndAfter', 'addJot', 'arraystretch', 'hLinesBeforeRow', 'cols'].includes(k)) continue;
    const v = x[k];
    if (v == null) continue;
    o[k] = typeof v === 'object' ? seq(v) : v;
  }
  return [o];
}

function allSeqs(s, acc) {
  if (!s.length) return acc;
  acc.push(s.map((e) => JSON.stringify(e)));
  for (const e of s) {
    if (typeof e === 'object') for (const v of Object.values(e)) if (Array.isArray(v)) allSeqs(v, acc);
  }
  return acc;
}

const GREEK = /^\\(?:var)?(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)$/;
const isLetter = (e) => (typeof e === 'string' ? /^[A-Za-z]$/.test(e) || GREEK.test(e)
  : e.t === 'font' && Array.isArray(e.body) && e.body.length === 1 && isLetter(e.body[0]));
const OPEN = new Set(['(', '[', '\\{', '\\langle', '|', '\\|', '\\lfloor', '\\lceil']);

function loose(s) {
  const names = new Map();
  let head = !OPEN.has(s[0]); // 괄호로 여는 기호에는 머리 글자가 없다
  const walk = (e) => {
    if (Array.isArray(e)) return e.map(walk);
    if (typeof e === 'object' && e !== null && !isLetter(e)) {
      if (e.t === 'supsub') return { t: 'supsub', base: walk(e.base), sup: walk(e.sup), sub: walk(e.sub) };
      if (e.t === 'operatorname' || e.t === 'font') { head = false; return e; }
      const o = {};
      for (const [k, v] of Object.entries(e)) o[k] = Array.isArray(v) ? walk(v) : v;
      return o;
    }
    if (!isLetter(e)) { if (typeof e === 'string' && e.startsWith('\\')) head = false; return e; }
    if (head) { head = false; return e; }
    const key = JSON.stringify(e);
    if (!names.has(key)) names.set(key, '#' + (names.size + 1));
    return names.get(key);
  };
  return JSON.stringify(walk(s));
}

const { items } = JSON.parse(fs.readFileSync(0, 'utf8'));
const warn = console.warn;
console.warn = () => {};
const out = items.map(({ tex, display }) => {
  const opt = () => ({ throwOnError: true, strict: false, displayMode: !!display, macros: { ...MACROS } });
  try {
    katex.renderToString(tex, opt());
    const s = seq(katex.__parse(tex, opt()));
    return { ok: true, canon: s.map((e) => JSON.stringify(e)), loose: loose(s), seqs: allSeqs(s, []),
      bare: s.length === 1 && isLetter(s[0]) };
  } catch (e) {
    return { ok: false, err: String(e.message).slice(0, 160) };
  }
});
console.warn = warn;
process.stdout.write(JSON.stringify(out));
