// 인터랙티브 그림 엔진 — 스펙 컴파일과 장면 렌더 (DOM 없음, 결과는 SVG 문자열).
//
// 스펙 형식의 정본 설명은 scripts/interactive/README.md. 요약:
//   v       스펙 형식 버전 (지금 1). 동결된 옛 판본의 글도 같은 엔진으로 그려지므로,
//           엔진은 한 번 받아 준 버전과 모듈 어휘를 계속 그릴 수 있어야 한다.
//   import  쓰는 모듈 이름 목록. 모듈 밖의 이름(graph·D·sum …)은 import 해야 보인다.
//   view    수학 좌표 범위와 축척비
//   params  독자가 조작하는 상태 (slider · drag)
//   let     이름 붙인 정의 (x 를 쓰면 x 의 함수)
//   draw    그릴 것 (모듈이 정의하는 종류). label 을 달면 그림 아래 범례에 오른다
//   readout 그림 아래에 KaTeX 로 쓰는 값 (\val{식})
//
// 모듈은 { functions, draw } 를 내보낸다. 형식은 modules/plot.js·calculus.js 를 볼 것.
// 조작 종류(params) · 장면 끝에 한 번 그리는 finish · 브라우저 조작을 붙이는 mount 도 더할 수 있다 (modules/space.js).

import { compile, ExprError, Fn, Complex, RESERVED } from './expr.js';

export { ExprError };
export const SPEC_VERSIONS = [1];

// 의미 이름 → 다이어그램 팔레트의 속성 색. 실제 색(라이트/다크)은 _diagram-colors.scss 가 정한다.
export const STYLE = {
  ink: '#000',
  muted: '#808080',
  accent: '#a56f14',
  accent2: '#6b3a00',
  accent3: '#3a1f0b',
};

export const W = 600; // viewBox 폭. 화면 크기와 무관하게 이 좌표로 그리고 svg 가 늘고 준다.
// 선 모양 (그리기 항목의 stroke 키) → stroke-dasharray 속성. 모듈은 api.dash 를 그대로 붙인다.
export const DASH = {
  solid: '',
  dashed: " stroke-dasharray='7 5'",
  dotted: " stroke-dasharray='0.1 4.5'", // 선 끝이 둥글어야(stroke-linecap='round') 점으로 보인다
  none: " stroke-opacity='0'", // 선을 그리지 않는다 — polygon 을 테 없이 칠만 할 때 (각의 음영 등)
};
const MAX_REPEAT = 5000; // for · over 가 한 번 그릴 때 도는 횟수 상한

// 실수여야 하는 자리. 허수부가 반올림 오차 정도인 복소수(z·conj(z) 등)는 실수로 받는다.
function numOf(v, where) {
  if (v instanceof Complex && Math.abs(v.im) <= 1e-12 * Math.max(1, Math.abs(v.re))) return v.re;
  if (typeof v !== 'number') throw new ExprError(`${where}: 값이 ${v instanceof Complex ? '복소수다 (실수여야 한다)' : '수가 아니다'}`);
  return v;
}

// 점 자리: 복소수 z → [re z, im z], 실수 x → [x, 0]
function planar(v, where) {
  if (v instanceof Complex) return [v.re, v.im];
  if (typeof v === 'number') return [v, 0];
  throw new ExprError(`${where}: 점 자리가 수가 아니다`);
}
const isScalarSrc = (v) => typeof v === 'string' || typeof v === 'number';
export const KNOBS = ['diamond', 'dot']; // 끄는 손잡이 모양 (core.js 가 그린다)

const TOP_KEYS = new Set(['v', 'import', 'view', 'params', 'let', 'draw', 'readout']);
const NAME_RE = /^[A-Za-z][A-Za-z0-9_]*$/;

class SpecError extends Error { constructor(m) { super(m); this.name = 'SpecError'; } }
const fail = (where, msg) => { throw new SpecError(`${where}: ${msg}`); };

function isPair(v) { return Array.isArray(v) && v.length === 2 && v.every((t) => typeof t === 'number' && Number.isFinite(t)); }

// 범위·초기값: 수 또는 상수식('2*pi', '-pi/2'). 조작 값이나 let 은 쓸 수 없다 — 범위는 그림마다 고정.
const CONST_SCOPE = { names: new Set(), funcs: {}, free: new Set() };
function constNum(v, where) {
  if (typeof v === 'number') { if (Number.isFinite(v)) return v; fail(where, '유한한 수여야 한다'); }
  if (typeof v !== 'string') fail(where, `수나 상수식이어야 한다 (받은 값 ${JSON.stringify(v)})`);
  let r;
  try { r = compile(v, CONST_SCOPE).run({}); }
  catch (e) { if (e instanceof ExprError) fail(where, `상수식만 쓸 수 있다 — ${e.message}`); throw e; }
  if (typeof r !== 'number' || !Number.isFinite(r)) fail(where, `'${v}' 가 유한한 수가 아니다`);
  return r;
}
function knobOf(k, where) {
  if (!KNOBS.includes(k)) fail(where, `knob 은 ${KNOBS.join(' · ')} 중 하나`);
  return k;
}
// 손잡이 크기 size: 반지름(viewBox 단위, 기본은 core.js 의 모양별 크기). 넓게 놓인 그림은 viewBox 가 함께 커지므로 줄여 맞춘다.
function knobSize(v, where) {
  if (v == null) return null;
  const r = constNum(v, `${where}.size`);
  if (r <= 0) fail(`${where}.size`, '양수여야 한다');
  return r;
}
function constPair(v, where) {
  if (!Array.isArray(v) || v.length !== 2) fail(where, '[최소, 최대]');
  const r = [constNum(v[0], `${where}[0]`), constNum(v[1], `${where}[1]`)];
  if (r[0] >= r[1]) fail(where, '최소 < 최대 여야 한다');
  return r;
}
function checkKeys(obj, allowed, where) {
  for (const k of Object.keys(obj)) if (!allowed.includes(k)) fail(where, `모르는 키 '${k}' (가능: ${allowed.join(', ')})`);
}

// ── 스펙 → 모델 ─────────────────────────────────────────────────────────

export function compileSpec(spec, modules) {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) fail('spec', '맵이어야 한다');
  for (const k of Object.keys(spec)) if (!TOP_KEYS.has(k)) fail('spec', `모르는 키 '${k}'`);
  if (!SPEC_VERSIONS.includes(spec.v)) fail('v', `지원하는 버전은 ${SPEC_VERSIONS.join(', ')} (받은 값 ${JSON.stringify(spec.v)})`);

  // import — 모듈이 내보내는 함수·그리기 종류를 모은다
  const imports = spec.import ?? [];
  if (!Array.isArray(imports)) fail('import', '목록이어야 한다');
  const funcs = {}, draws = {}, origin = {}, paramKinds = {}, finish = [];
  const shared = {}; // 모듈이 이 그림에 관해 적어 두는 자리 (params: 조작 값 목록)
  for (const name of imports) {
    const mod = modules[name];
    if (!mod) fail('import', `모듈 '${name}' 이 없다`);
    for (const [k, f] of Object.entries(mod.functions ?? {})) {
      if (origin[k]) fail('import', `'${k}' 가 ${origin[k]} 와 ${name} 에 둘 다 있다`);
      funcs[k] = f; origin[k] = name;
    }
    for (const [k, d] of Object.entries(mod.draw ?? {})) {
      if (origin['draw:' + k]) fail('import', `그리기 '${k}' 가 ${origin['draw:' + k]} 와 ${name} 에 둘 다 있다`);
      draws[k] = d; origin['draw:' + k] = name;
    }
    Object.assign(paramKinds, mod.params);
    if (mod.finish) finish.push(mod.finish);
  }
  const hint = (n) => {
    for (const [mname, mod] of Object.entries(modules))
      if (mod.functions && n in mod.functions && !imports.includes(mname)) return `import 에 ${mname} 를 넣을 것`;
    return null;
  };

  // view
  const view = spec.view;
  if (!view || typeof view !== 'object') fail('view', '필요하다');
  checkKeys(view, ['x', 'y', 'aspect', 'axes'], 'view');
  // axes: 축을 그릴지 — xy (기본) · x · y · none. 두 판을 한 그림에 나란히 둘 때는 none 으로 끄고
  // 판마다 arrow 로 축을 그린 뒤, 항목마다 clip 으로 제 판 안에 가둔다.
  const AXES = ['xy', 'x', 'y', 'none'];
  if (view.axes != null && !AXES.includes(view.axes)) fail('view.axes', `${AXES.join(' · ')} 중 하나`);
  if (!isPair(view.x) || view.x[0] >= view.x[1]) fail('view.x', '[최소, 최대] 수 두 개');
  if (!isPair(view.y) || view.y[0] >= view.y[1]) fail('view.y', '[최소, 최대] 수 두 개');
  const aspect = view.aspect ?? 1;
  if (typeof aspect !== 'number' || !(aspect > 0)) fail('view.aspect', '양수 (y 한 칸 길이 / x 한 칸 길이)');

  const names = new Set();
  const claim = (n, where) => {
    if (!NAME_RE.test(n)) fail(where, `'${n}' 는 이름으로 쓸 수 없다`);
    if (RESERVED.has(n) || funcs[n]) fail(where, `'${n}' 는 이미 있는 이름이다`);
    if (names.has(n)) fail(where, `'${n}' 가 두 번 정의됐다`);
    names.add(n);
  };

  // params — 상태(조작 값)는 모두 스칼라다. 평면 위 점 하나는 스칼라 둘((u, v))로 들어간다.
  // 화면 조작은 handles 가 따로 갖는다: 슬라이더는 조작부, 손잡이(axis·curve·plane)는 그림 위.
  const params = [], handles = [];
  shared.params = params;
  const scalar = (name, where, kind, range, stepExpr, value) => {
    const step = typeof stepExpr === 'string' ? constNum(stepExpr, `${where}.step`) : stepExpr;
    if (typeof step !== 'number' || step < 0) fail(where, 'step 은 0 이상의 수');
    const v = constNum(value, `${where}.value`);
    if (v < range[0] || v > range[1]) fail(where, `value 는 [${range[0]}, ${range[1]}] 안의 수`);
    params.push({ name, kind, min: range[0], max: range[1], step, value: v });
  };
  // row: new — 조작부에서 이 항목부터 새 줄 (스펙에는 불리언을 쓰지 않는다 — interactive_tag.rb 의 check_scalars)
  const startsRow = (p, where) => {
    if (p.row != null && p.row !== 'new') fail(where, 'row 는 new');
    return p.row === 'new';
  };
  for (const [key, p] of Object.entries(spec.params ?? {})) {
    const where = `params.${key}`;
    if (!p || typeof p !== 'object' || Array.isArray(p)) fail(where, '맵이어야 한다');
    const pairKey = /^\(\s*([A-Za-z][A-Za-z0-9_]*)\s*,\s*([A-Za-z][A-Za-z0-9_]*)\s*\)$/.exec(key);
    if ('slider' in p) {
      checkKeys(p, ['slider', 'step', 'value', 'label', 'play', 'unit', 'row'], where);
      claim(key, where);
      scalar(key, where, 'slider', constPair(p.slider, `${where}.slider`), p.step ?? 0, p.value);
      // 재생: 1 초에 값이 느는 양. 있으면 슬라이더 앞에 재생 단추가 붙는다.
      if (p.play != null) {
        if (typeof p.play !== 'number' || !(p.play > 0)) fail(where, 'play 는 양수 (1 초에 값이 느는 양)');
        params[params.length - 1].play = p.play;
      }
      // 숫자 바로 뒤에 붙는 글자 (° 등). π 는 값을 π 의 배수로 보인다 (showParam)
      if (p.unit != null) {
        if (typeof p.unit !== 'string' || !p.unit) fail(where, 'unit 은 글자');
        params[params.length - 1].unit = p.unit;
      }
      if (startsRow(p, where)) params[params.length - 1].newRow = true;
      // 조작부에 보일 이름 (KaTeX). 없으면 이름 그대로 — 그리스 문자 이름(theta, epsilon …)은 그 글자로.
      if (p.label != null) {
        if (typeof p.label !== 'string' || !p.label.trim()) fail(where, 'label 은 KaTeX 문자열');
        params[params.length - 1].label = p.label;
      }
    } else if (p.drag === 'x-axis') {
      // x 축(또는 y: 식 의 높이) 위 손잡이를 좌우로 끈다
      checkKeys(p, ['drag', 'range', 'step', 'value', 'y', 'knob', 'size'], where);
      claim(key, where);
      scalar(key, where, 'drag', p.range != null ? constPair(p.range, `${where}.range`) : view.x, p.step ?? 0, p.value);
      if (p.y != null && typeof p.y !== 'string' && typeof p.y !== 'number') fail(where, 'y 는 식');
      handles.push({ kind: 'axis', param: key, knob: knobOf(p.knob ?? 'diamond', where), size: knobSize(p.size, where), ySrc: p.y, where });
    } else if (p.drag === 'curve') {
      // 곡선 at: [x(s), y(s)] 위 점을 끈다. 값 s 는 곡선의 매개변수 (끈 자리에서 가장 가까운 점)
      checkKeys(p, ['drag', 'at', 'range', 'step', 'value', 'knob', 'size'], where);
      claim(key, where);
      if (!isScalarSrc(p.at) && (!Array.isArray(p.at) || p.at.length !== 2)) fail(where, 'at: [x 식, y 식] 또는 복소수 식 하나');
      scalar(key, where, 'drag', constPair(p.range, `${where}.range`), p.step ?? 0, p.value);
      handles.push({ kind: 'curve', param: key, knob: knobOf(p.knob ?? 'dot', where), size: knobSize(p.size, where), atSrc: p.at, where });
    } else if (p.drag === 'plane') {
      // '(u, v)': 평면 위 점 하나. 범위 range: [[u 최소, 최대], [v 최소, 최대]] (기본 = 보이는 영역).
      // pick: click 이면 범위 안의 아무 데나 눌러도 점이 그리로 간다
      checkKeys(p, ['drag', 'range', 'step', 'value', 'knob', 'size', 'pick'], where);
      if (p.pick != null && p.pick !== 'click') fail(where, 'pick 은 click');
      if (!pairKey) fail(where, `평면 끌기는 이름 둘을 '(u, v)' 꼴의 키로 쓴다`);
      const [, u, v] = pairKey;
      claim(u, where); claim(v, where);
      if (!Array.isArray(p.value) || p.value.length !== 2) fail(where, 'value: [u, v]');
      const range = p.range ?? [view.x, view.y];
      if (!Array.isArray(range) || range.length !== 2) fail(where, 'range: [[u 최소, 최대], [v 최소, 최대]]');
      scalar(u, `${where}(${u})`, 'drag', constPair(range[0], `${where}.range[0]`), p.step ?? 0, p.value[0]);
      scalar(v, `${where}(${v})`, 'drag', constPair(range[1], `${where}.range[1]`), p.step ?? 0, p.value[1]);
      handles.push({ kind: 'plane', params: [u, v], knob: knobOf(p.knob ?? 'dot', where), size: knobSize(p.size, where), pick: p.pick, where });
    } else if ('choice' in p) {
      // 고르기: choice: [이름, …] — 조작부의 단추 묶음. 식에서는 고른 것의 번호(0 부터)다.
      // 이름은 그대로 글자로 보이고, $…$ 안은 수식으로 그린다.
      checkKeys(p, ['choice', 'value', 'label', 'row'], where);
      if (p.label != null && (typeof p.label !== 'string' || !p.label.trim())) fail(where, 'label 은 KaTeX 문자열');
      claim(key, where);
      if (!Array.isArray(p.choice) || p.choice.length < 2 || !p.choice.every((c) => typeof c === 'string' || typeof c === 'number'))
        fail(where, 'choice: [이름, …] 둘 이상');
      const choices = p.choice.map(String);
      if (new Set(choices).size !== choices.length) fail(where, 'choice 의 이름이 겹친다');
      const v = p.value == null ? 0 : choices.indexOf(String(p.value));
      if (v < 0) fail(where, `value 는 choice 의 이름 중 하나 (${choices.join(', ')})`);
      params.push({ name: key, kind: 'choice', min: 0, max: choices.length - 1, step: 1, value: v, choices, ...(p.label != null ? { label: p.label } : {}), ...(startsRow(p, where) ? { newRow: true } : {}) });
    } else if ('drag' in p) {
      fail(where, `drag 는 x-axis · curve · plane 중 하나 (받은 값 ${JSON.stringify(p.drag)})`);
    } else {
      const kind = Object.keys(p).find((k) => paramKinds[k]); // 모듈이 더한 조작
      if (!kind) fail(where, '종류(slider · drag · choice)가 없다');
      paramKinds[kind].compile(p, { pairKey, where, fail, checkKeys, claim, scalar, shared });
    }
  }

  // bound: 이 식 안에서만 보이는 이름 (묶음 변수 — for 의 변수, let 함수의 인자 등).
  // 바깥 이름과 겹치면 거절한다: 같은 글자가 두 뜻이면 읽는 사람이 헷갈린다.
  const scope = (free, bound) => ({ names: new Set([...names, ...bound]), funcs, free: new Set(free), hint });
  const expr = (src, where, free = [], bound = []) => {
    for (const b of bound) {
      if (!NAME_RE.test(b)) fail(where, `'${b}' 는 이름으로 쓸 수 없다`);
      if (RESERVED.has(b) || funcs[b] || names.has(b)) fail(where, `'${b}' 는 이미 쓰는 이름이라 묶을 수 없다`);
    }
    try { return compile(src, scope(free, bound)); }
    catch (e) { if (e instanceof ExprError) fail(where, e.message); throw e; }
  };

  // let — 위에서부터 차례로. 앞에서 정의한 이름만 쓸 수 있다.
  //   이름: 식          x 를 쓰면 x 의 함수, 아니면 값
  //   이름(a, b): 식    인자를 밝힌 함수 (매개곡선 r(t), 두 변수 함수 F(u, v) 등)
  const lets = [];
  for (const [key, src] of Object.entries(spec.let ?? {})) {
    const where = `let.${key}`;
    const m = /^([A-Za-z][A-Za-z0-9_]*)\(\s*([A-Za-z][A-Za-z0-9_]*(?:\s*,\s*[A-Za-z][A-Za-z0-9_]*)*)\s*\)$/.exec(key);
    if (m) {
      const args = m[2].split(',').map((t) => t.trim());
      if (new Set(args).size !== args.length) fail(where, '인자 이름이 겹친다');
      const c = expr(src, where, args.includes('x') ? ['x'] : [], args.filter((a) => a !== 'x'));
      claim(m[1], where);
      lets.push({ name: m[1], run: c.run, args });
    } else {
      const c = expr(src, where, ['x']);
      claim(key, where);
      lets.push({ name: key, run: c.run, usesX: c.usesFree.has('x') });
    }
  }

  // 손잡이의 자리 식 (let 의 이름까지 쓸 수 있다)
  for (const h of handles) {
    if (h.kind === 'axis' && h.ySrc != null) h.y = expr(String(h.ySrc), `${h.where}.y`);
    if (h.kind === 'curve') {
      if (isScalarSrc(h.atSrc)) {
        const c = expr(String(h.atSrc), `${h.where}.at`), w = `${h.where}.at`;
        h.at = (env) => planar(c.run(env), w);
      } else {
        const [cx, cy] = h.atSrc.map((t, i) => expr(String(t), `${h.where}.at[${i}]`));
        h.at = (env) => [cx.run(env), cy.run(env)];
      }
    }
    delete h.ySrc; delete h.atSrc; delete h.where;
  }

  // draw
  const items = [], legend = [], clips = [];
  (spec.draw ?? []).forEach((item, i) => {
    const where = `draw[${i}]`;
    if (!item || typeof item !== 'object') fail(where, '맵이어야 한다');
    const kinds = Object.keys(item).filter((k) => draws[k]);
    if (kinds.length !== 1) {
      const known = Object.keys(draws);
      fail(where, kinds.length ? `종류가 여럿이다 (${kinds.join(', ')})` : `그리기 종류가 없다 (import 한 모듈의 종류: ${known.join(', ') || '없음'})`);
    }
    const kind = kinds[0], d = draws[kind];
    checkKeys(item, [kind, 'style', 'label', 'stroke', 'for', 'if', 'clip', ...(d.options ?? [])], where);
    // clip: [[x 최소, 최대], [y 최소, 최대]] — 이 항목을 그 직사각형 안에서만 그린다 (상수식)
    let clip = null;
    if (item.clip != null) {
      if (!Array.isArray(item.clip) || item.clip.length !== 2) fail(where, 'clip: [[x 최소, 최대], [y 최소, 최대]]');
      clip = { x: constPair(item.clip[0], `${where}.clip[0]`), y: constPair(item.clip[1], `${where}.clip[1]`), id: clips.length };
      clips.push(clip);
    }
    if (item.style != null && !(item.style in STYLE) && !(d.styles ?? []).includes(item.style))
      fail(where, `style '${item.style}' 가 없다 (가능: ${[...Object.keys(STYLE), ...(d.styles ?? [])].join(', ')})`);
    if (item.stroke != null && !(item.stroke in DASH)) fail(where, `stroke 는 ${Object.keys(DASH).join(' · ')} 중 하나`);
    const src = (v) => (typeof v === 'number' ? String(v) : v);

    // for: [k, 처음, 끝] 또는 [[i, …], [j, …]] — 항목을 정수 k 마다 되풀이한다 (안쪽 범위는 바깥 변수를 써도 된다).
    // if: 식 — 0 이면 그리지 않는다 (for 와 함께면 k 마다 따진다).
    const loops = [], forNames = [];
    if (item.for != null) {
      const list = Array.isArray(item.for) && Array.isArray(item.for[0]) ? item.for : [item.for];
      list.forEach((r, j) => {
        const sub = list.length > 1 ? `for[${j}]` : 'for';
        if (!Array.isArray(r) || r.length !== 3 || typeof r[0] !== 'string') fail(where, `${sub}: [변수, 처음, 끝]`);
        const from = expr(src(r[1]), `${where}.${sub}[1]`, [], forNames);
        const to = expr(src(r[2]), `${where}.${sub}[2]`, [], forNames);
        expr('0', `${where}.${sub}`, [], [...forNames, r[0]]); // 이름 검사
        loops.push({ name: r[0], from, to });
        forNames.push(r[0]);
      });
    }
    const cond = item.if != null ? expr(src(item.if), `${where}.if`, [], forNames) : null;

    const api = {
      shared,
      expr: (s, sub = kind, free = [], bound = []) => expr(src(s), `${where}.${sub}`, free, [...forNames, ...bound]),
      fail: (msg) => fail(where, msg),
      dash: DASH[item.stroke ?? 'solid'],
      // [변수, 처음, 끝] — 매개곡선이 도는 범위(over). 처음·끝은 식(조작 값을 따라 움직여도 된다).
      range(spec, sub = 'over') {
        if (!Array.isArray(spec) || spec.length !== 3 || typeof spec[0] !== 'string')
          fail(where, `${sub}: [변수, 처음, 끝]`);
        const name = spec[0];
        expr('0', `${where}.${sub}`, [], [...forNames, name]);
        return { name, from: expr(src(spec[1]), `${where}.${sub}[1]`, [], forNames), to: expr(src(spec[2]), `${where}.${sub}[2]`, [], forNames) };
      },
      // KaTeX 원문 (\val{식} 가능) → (env) => TeX 문자열
      template(t, sub = kind) {
        const parts = compileTemplate(t, `${where}.${sub}`, (s2, w2) => expr(s2, w2, [], forNames));
        return (env) => fillTemplate(parts, env);
      },
      // 점 하나: [x, y] 또는 복소수 식 하나(complex 모듈) → (env) => [x, y]
      point(spec, sub = kind, bound = []) {
        if (isScalarSrc(spec)) {
          const c = api.expr(spec, sub, [], bound);
          return (env) => planar(c.run(env), sub);
        }
        if (!Array.isArray(spec) || spec.length !== 2 || spec.some(Array.isArray)) fail(where, `${sub}: [x 식, y 식] 또는 복소수 식 하나`);
        const [cx, cy] = spec.map((t, i) => api.expr(t, `${sub}[${i}]`, [], bound));
        return (env) => [numOf(cx.run(env), sub), numOf(cy.run(env), sub)];
      },
      // 점 목록: [[x, y], …], 또는 over: [k, 처음, 끝] 와 함께 [x(k), y(k)] (k 는 정수) → (env) => [[x, y], …]
      points(spec, over, sub = kind) {
        if (over != null) {
          const r = api.range(over, 'over');
          const pt = api.point(spec, sub, [r.name]);
          return (env) => {
            const a = Math.round(numOf(r.from.run(env), 'over')), b = Math.round(numOf(r.to.run(env), 'over'));
            if (!Number.isFinite(a) || !Number.isFinite(b)) return [];
            if (b - a > MAX_REPEAT) throw new ExprError(`${sub}: 점이 너무 많다 (${b - a + 1})`);
            const e = Object.create(env), out = [];
            for (let k = a; k <= b; k++) { e[r.name] = k; out.push(pt(e)); }
            return out;
          };
        }
        if (!Array.isArray(spec) || spec.length < 2 || !spec.every((q) => Array.isArray(q) || isScalarSrc(q)))
          fail(where, `${sub}: 점 목록 [[x, y], …] (또는 over 와 함께 [x(k), y(k)])`);
        const pts = spec.map((q, i) => api.point(q, `${sub}[${i}]`));
        return (env) => pts.map((f) => f(env));
      },
    };
    const base = d.compile(item, api);
    let renderItem = base;
    if (loops.length || cond) {
      renderItem = (ctx) => {
        let out = '', count = 0;
        const e = Object.create(ctx.env), sub = { ...ctx, env: e };
        const walk = (j) => {
          if (j === loops.length) {
            if (cond) { const c = cond.run(e); if (typeof c !== 'number' || c === 0 || Number.isNaN(c)) return; }
            out += base(sub);
            return;
          }
          const L = loops[j];
          const a = Math.round(numOf(L.from.run(e), 'for')), b = Math.round(numOf(L.to.run(e), 'for'));
          if (!Number.isFinite(a) || !Number.isFinite(b)) return;
          count += Math.max(0, b - a + 1);
          if (count > MAX_REPEAT) throw new ExprError(`${where}: for 가 너무 많이 돈다 (${MAX_REPEAT} 번 넘게)`);
          for (let k = a; k <= b; k++) { e[L.name] = k; walk(j + 1); }
        };
        walk(0);
        return out;
      };
    }
    if (clip) {
      const inner = renderItem, n = clip.id;
      renderItem = (ctx) => { const out = inner(ctx); return out ? `<g clip-path='url(#${ctx.clipId}${n})'>${out}</g>` : ''; };
    }
    items.push({ kind, render: renderItem });
    // 범례: label(KaTeX, \val 가능) + 견본. 견본은 모듈이 정하고(swatch), 없으면 그 style 의 선.
    if (item.label != null) {
      const label = compileTemplate(item.label, `${where}.label`, expr);
      const swatch = d.swatch ? d.swatch(item, SWATCH) : swatchLine(item.style);
      legend.push({ label, swatch });
    }
  });

  // readout
  let ro = spec.readout ?? [];
  if (typeof ro === 'string') ro = [ro];
  if (!Array.isArray(ro)) fail('readout', '문자열이나 문자열 목록');
  const readouts = ro.map((t, i) => compileTemplate(t, `readout[${i}]`, expr));

  const H = W * ((view.y[1] - view.y[0]) * aspect) / (view.x[1] - view.x[0]);
  return { view: { x: view.x, y: view.y, axes: view.axes ?? 'xy' }, W, H, params, handles, lets, items, legend, readouts, clips, finish, shared };
}

// 범례 견본: viewBox 0 0 W h 안의 SVG 조각. 색은 그림과 같은 팔레트 속성 색이라 견본을 그림
// 상자(figure.diagram) 안에 두면 라이트/다크 사상을 그대로 받는다.
export const SWATCH = { W: 24, h: 12 };
function swatchLine(style) {
  const c = STYLE[style] ?? STYLE.ink;
  return `<line x1='2' y1='6' x2='22' y2='6' stroke='${c}' stroke-width='1.6' stroke-linecap='round' vector-effect='non-scaling-stroke'/>`;
}

// readout·label 문자열: KaTeX 원문 안의 \val{식} · \val[자릿수]{식} 을 값으로 바꾼다. \val[π]{식} 은 π 의 배수로 쓴다.
function compileTemplate(tex, where, expr) {
  if (typeof tex !== 'string') fail(where, '문자열이어야 한다');
  const parts = [];
  let i = 0;
  while (true) {
    const j = tex.indexOf('\\val', i);
    if (j < 0) { parts.push(tex.slice(i)); break; }
    parts.push(tex.slice(i, j));
    let k = j + 4, digits = 4;
    const m = /^\[(\d+)\]/.exec(tex.slice(k));
    if (tex.startsWith('[π]', k)) { digits = 'π'; k += 3; }
    else if (m) { digits = Number(m[1]); k += m[0].length; if (digits < 1 || digits > 15) fail(where, '자릿수는 1–15'); }
    if (tex[k] !== '{') fail(where, `\\val 다음에 {식} 이 와야 한다 (${j}번째 글자)`);
    let depth = 0, e = k;
    for (; e < tex.length; e++) { if (tex[e] === '{') depth++; else if (tex[e] === '}' && --depth === 0) break; }
    if (depth !== 0) fail(where, '\\val{ 의 괄호가 닫히지 않았다');
    parts.push({ c: expr(tex.slice(k + 1, e), `${where} \\val{${tex.slice(k + 1, e)}}`), digits });
    i = e + 1;
  }
  return parts;
}

// ── 상태 → 값 ───────────────────────────────────────────────────────────

export function initialState(model) {
  const s = {};
  for (const p of model.params) s[p.name] = p.value;
  return s;
}

export function snap(p, v) {
  v = Math.min(p.max, Math.max(p.min, v));
  // π 단위: 칸 번호의 비율로 나누어 0, π 같은 값이 정확히 나오게 한다 (반올림 오차만큼 넘으면 arg 나 t > pi 가 뒤집힌다)
  if (p.unit === 'π' && p.step > 0) {
    const span = p.max - p.min, n = Math.round(span / p.step), k = Math.round((v - p.min) / p.step);
    return Math.abs(span / p.step - n) < 1e-6 ? p.min + span * (k / n) : Math.min(p.max, p.min + k * p.step);
  }
  if (p.step > 0) v = Math.min(p.max, p.min + Math.round((v - p.min) / p.step) * p.step);
  return Number(v.toPrecision(12));
}

// params 와 let 을 평가한 환경. x 를 쓰는 let 은 x 의 함수(Fn)가 된다.
export function evaluate(model, state) {
  const env = Object.create(null);
  for (const p of model.params) env[p.name] = state[p.name];
  for (const L of model.lets) {
    if (L.args) {
      const args = L.args;
      env[L.name] = new Fn(args.length, (vals) => {
        const e = Object.create(env);
        for (let i = 0; i < args.length; i++) e[args[i]] = vals[i];
        return L.run(e);
      }, L.name);
    } else if (L.usesX) env[L.name] = new Fn(1, ([x]) => { const e = Object.create(env); e.x = x; return L.run(e); }, L.name);
    else env[L.name] = L.run(env);
  }
  return env;
}

// ── 렌더 ────────────────────────────────────────────────────────────────

const r2 = (v) => Math.round(v * 100) / 100;

export function makeFrame(model, idPrefix) {
  const { view, W: w, H: h } = model;
  const [x0, x1] = view.x, [y0, y1] = view.y;
  const sx = (x) => ((x - x0) / (x1 - x0)) * w;
  const sy = (y) => h - ((y - y0) / (y1 - y0)) * h;
  return {
    view, W: w, H: h, sx, sy,
    ix: (px) => x0 + (px / w) * (x1 - x0),
    iy: (py) => y0 + ((h - py) / h) * (y1 - y0),
    clipId: `${idPrefix}clip`,
    clips: model.clips.map((c) => ({ id: c.id, x: sx(c.x[0]), y: sy(c.y[1]), w: sx(c.x[1]) - sx(c.x[0]), h: sy(c.y[0]) - sy(c.y[1]) })),
    color: (style, fallback = 'ink') => STYLE[style ?? fallback] ?? STYLE[fallback],
    // 칠하기 색. 팔레트 CSS 는 stroke='#000' 만 글자색으로 바꾸고 fill='#000' 은 그대로 두므로
    // (dvisvgm 글리프는 fill 속성이 없다) 잉크 칠은 currentColor 로 낸다.
    fill: (style, fallback = 'ink') => {
      const c = STYLE[style ?? fallback] ?? STYLE[fallback];
      return c === STYLE.ink ? 'currentColor' : c;
    },
    r2,
  };
}

function axes(f) {
  const { view, sx, sy, W: w, H: h } = f;
  const c = STYLE.muted, a = 7, out = [];
  if (view.axes !== 'none' && view.axes !== 'y' && view.y[0] <= 0 && 0 <= view.y[1]) {
    const y = r2(sy(0));
    out.push(`<path d='M0 ${y}H${w - 1}' stroke='${c}' fill='none' stroke-width='0.8' vector-effect='non-scaling-stroke'/>`);
    out.push(`<path d='M${w} ${y}l${-a} ${-a / 2.4}v${(2 * a) / 2.4}z' fill='${c}'/>`);
  }
  if (view.axes !== 'none' && view.axes !== 'x' && view.x[0] <= 0 && 0 <= view.x[1]) {
    const x = r2(sx(0));
    out.push(`<path d='M${x} ${h}V1' stroke='${c}' fill='none' stroke-width='0.8' vector-effect='non-scaling-stroke'/>`);
    out.push(`<path d='M${x} 0l${-a / 2.4} ${a}h${(2 * a) / 2.4}z' fill='${c}'/>`);
  }
  return out.join('');
}

export function fillTemplate(parts, env) {
  return parts.map((p) => (typeof p === 'string' ? p : p.digits === 'π' ? formatPi(p.c.run(env), '\\pi') : formatNumber(p.c.run(env), p.digits))).join('');
}

// 장면 하나: 축 + draw 층(클립) + 그림 속 글자 + 손잡이 위치 + 범례·readout TeX.
// 그림 속 글자(labels)는 svg 가 아니라 core 가 KaTeX 로 겹쳐 그린다: { x, y (viewBox 좌표), tex, pos }.
export function render(model, state, frame) {
  const env = evaluate(model, state);
  const labels = [];
  const ctx = { ...frame, env, labels };
  const layers = model.items.map((it) => it.render(ctx)).join('') + model.finish.map((f) => f(ctx, model.shared)).join('');
  const scene = axes(frame) + `<g clip-path='url(#${frame.clipId})'>${layers}</g>`;
  const handles = model.handles.map((h) => handlePos(h, env, state, frame));
  const fill = (parts) => fillTemplate(parts, env);
  return { scene, labels, handles, legend: model.legend.map((e) => fill(e.label)), readouts: model.readouts.map(fill) };
}

// 손잡이 자리 (viewBox 좌표, 화면 안으로 붙인다). 자리가 정의되지 않으면 null — 손잡이를 숨긴다.
function handlePos(h, env, state, frame) {
  const clamp = (x, y) => ({ x: r2(Math.min(frame.W, Math.max(0, frame.sx(x)))), y: r2(Math.min(frame.H, Math.max(0, frame.sy(y)))) });
  if (h.kind === 'axis') {
    let y = h.y ? h.y.run(env) : 0;
    if (typeof y !== 'number' || !Number.isFinite(y)) y = 0; // 높이가 정의되지 않으면 축 위로
    return clamp(state[h.param], y);
  }
  if (h.kind === 'plane') return clamp(state[h.params[0]], state[h.params[1]]);
  const [x, y] = h.at(env);
  if (typeof x !== 'number' || typeof y !== 'number' || !Number.isFinite(x) || !Number.isFinite(y)) return null;
  return clamp(x, y);
}

// 곡선 손잡이: 화면 점 (px, py) 에 가장 가까운 매개변수 값. 곡선을 고르게 표본한 뒤 가장 가까운 칸
// 안을 다시 잘게 본다. 비슷하게 가까운 점이 여럿이면(곡선이 자기 자신에 가까이 지나갈 때)
// 지금 값에 가까운 쪽을 고른다 — 끄는 동안 다른 가지로 튀지 않게.
export function nearestOnCurve(model, state, frame, index, px, py) {
  const h = model.handles[index], p = model.params.find((q) => q.name === h.param);
  const at = (s) => {
    try {
      const e = evaluate(model, { ...state, [p.name]: s }); // let 이 s 에 기댈 수 있으므로 통째로 다시
      const [x, y] = h.at(e);
      return Number.isFinite(x) && Number.isFinite(y) ? Math.hypot(frame.sx(x) - px, frame.sy(y) - py) : Infinity;
    } catch { return Infinity; }
  };
  const N = 240, span = p.max - p.min, cur = state[p.name];
  const ds = [];
  for (let i = 0; i <= N; i++) { const t = p.min + (span * i) / N; ds.push([t, at(t)]); }
  const dmin = Math.min(...ds.map((q) => q[1]));
  if (!Number.isFinite(dmin)) return cur;
  let best = cur, bestGap = Infinity;
  for (const [t, d] of ds) if (d <= dmin + 3 && Math.abs(t - cur) < bestGap) { best = t; bestGap = Math.abs(t - cur); }
  let lo = Math.max(p.min, best - span / N), hi = Math.min(p.max, best + span / N);
  for (let it = 0; it < 30; it++) {
    const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
    if (at(m1) < at(m2)) hi = m2; else lo = m1;
  }
  return (lo + hi) / 2;
}

// 범례 TeX 만 (장면 없이). core.js 가 \val 이 든 이름의 가장 긴 폭을 미리 잴 때 쓴다.
export function legendTex(model, state) {
  const env = evaluate(model, state);
  return model.legend.map((e) => fillTemplate(e.label, env));
}

// 완결된 SVG 문서 (정적 대체 그림·스크린샷 비교용). 그림 속 글자는 <text> 로 근사한다 (TeX 를 글자로 대충 푼다).
export function renderSVG(model, state, idPrefix = 'ix-') {
  const frame = makeFrame(model, idPrefix);
  const { scene, labels } = render(model, state, frame);
  const text = labels.map((l) => labelSVG(l)).join('');
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${r2(frame.H)}'>${clipDefs(frame)}${scene}${text}</svg>`;
}

// 정적 대체 그림의 글자. viewBox 폭 600 이 본문 약 24em 이므로 1em ≈ 25.
const LABEL_FS = 22;
const TEX_SYMBOLS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ',
  vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ',
  tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ',
  Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  infty: '∞', cdot: '·', times: '×', pm: '±', mp: '∓', to: '→', mapsto: '↦', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ne: '≠', neq: '≠', approx: '≈', ldots: '…', dots: '…', cdots: '⋯', prime: '′', partial: '∂', nabla: '∇',
  in: '∈', subset: '⊂', cup: '∪', cap: '∩', circ: '∘', ell: 'ℓ', sqrt: '√', lvert: '|', rvert: '|', langle: '⟨', rangle: '⟩',
  lVert: '‖', rVert: '‖', perp: '⊥', parallel: '∥', int: '∫', sum: 'Σ', prod: 'Π', mid: '|', setminus: '∖', cong: '≅',
  // 블로그 매크로: 다항식의 변수와 Spec (assets/js/katex-macros.js)
  x: 'x', y: 'y', z: 'z', t: 't', Spec: 'Spec ',
  // 연산자 이름은 글자 그대로 (뒤에 한 칸)
  ...Object.fromEntries(['ln', 'log', 'exp', 'sin', 'cos', 'tan', 'sinh', 'cosh', 'tanh', 'min', 'max', 'lim', 'det', 'arg',
    'Re', 'Im', 'sup', 'inf'].map((w) => [w, `${w} `])),
};
const BB = { R: 'ℝ', C: 'ℂ', Z: 'ℤ', Q: 'ℚ', N: 'ℕ', P: 'ℙ', A: '𝔸', F: '𝔽', K: '𝕂' };
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function texToText(t) {
  return t
    .replace(/\\mathbb\{(\w)\}/g, (_, c) => BB[c] ?? c)
    .replace(/\\mathfrak\{([a-z])\}/g, (_, c) => String.fromCodePoint(0x1d51e + c.charCodeAt(0) - 97))
    .replace(/\\Spe(?![a-zA-Z])/g, 'Spé')
    .replace(/\\(?:operatorname|mathrm|text|mathit|mathbf)\{([^{}]*)\}/g, '$1')
    .replace(/\\dot\{(\w)\}/g, '$1\u0307')
    .replace(/\\(?:,|;|:|!|quad|qquad)/g, ' ')
    .replace(/\\([A-Za-z]+) ?/g, (m, w) => TEX_SYMBOLS[w] ?? '')
    .replace(/\\(.)/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
function labelSVG(l) {
  // ^·_ 뒤 한 덩어리는 위·아래 첨자로. 첨자 속 첨자는 한 단으로 편다
  const parts = [];
  const re = /([\^_])(\{[^{}]*\}|\\[A-Za-z]+|.)/g;
  let i = 0, m;
  while ((m = re.exec(l.tex))) {
    if (m.index > i) parts.push({ t: l.tex.slice(i, m.index) });
    parts.push({ t: m[2].replace(/^\{|\}$/g, ''), sh: m[1] === '^' ? 'super' : 'sub' });
    i = re.lastIndex;
  }
  if (i < l.tex.length) parts.push({ t: l.tex.slice(i) });
  const body = parts.map((q) => {
    const txt = esc(q.sh ? texToText(q.t).replace(/[\^_]/g, '') : texToText(q.t));
    if (!txt) return '';
    return q.sh ? `<tspan baseline-shift='${q.sh}' font-size='${LABEL_FS * 0.7}'>${txt}</tspan>` : `<tspan>${txt}</tspan>`;
  }).join('');
  const g = 0.3 * LABEL_FS, pos = l.pos;
  const anchor = pos.includes('left') ? 'end' : pos.includes('right') ? 'start' : 'middle';
  const dx = pos.includes('left') ? -g : pos.includes('right') ? g : 0;
  const dy = pos.startsWith('above') ? -g : pos.startsWith('below') ? g + 0.72 * LABEL_FS : 0.35 * LABEL_FS;
  const fill = STYLE[l.style] && l.style !== 'ink' ? STYLE[l.style] : 'currentColor';
  return `<text x='${r2(l.x + dx)}' y='${r2(l.y + dy)}' text-anchor='${anchor}' font-family='KaTeX_Main, Times New Roman, serif' font-style='italic' font-size='${LABEL_FS}' fill='${fill}'>${body}</text>`;
}

export function clipDefs(frame) {
  const own = (frame.clips ?? []).map((c) => `<clipPath id='${frame.clipId}${c.id}'><rect x='${r2(c.x)}' y='${r2(c.y)}' width='${r2(c.w)}' height='${r2(c.h)}'/></clipPath>`).join('');
  return `<defs><clipPath id='${frame.clipId}'><rect x='0' y='0' width='${frame.W}' height='${r2(frame.H)}'/></clipPath>${own}</defs>`;
}

// 수 → TeX. 기본 유효숫자 4자리, 아주 크거나 작으면 a\times10^{b}.
export function formatNumber(v, digits = 4) {
  if (v instanceof Complex) {
    // a + bi. 한쪽이 다른 쪽에 비해 반올림 오차 정도면 0 으로 보고 쓰지 않는다 (e^{iπ} = −1)
    if (Number.isNaN(v.re) || Number.isNaN(v.im)) return '\\text{—}';
    const tiny = 1e-12 * Math.max(Math.abs(v.re), Math.abs(v.im));
    const a = Math.abs(v.re) <= tiny ? 0 : v.re, b = Math.abs(v.im) <= tiny ? 0 : v.im;
    const re = formatNumber(a, digits), im = formatNumber(Math.abs(b), digits);
    if (b === 0) return re;
    const unit = im === '1' ? 'i' : `${im}i`;
    if (a === 0) return b < 0 ? `-${unit}` : unit;
    return `${re} ${b < 0 ? '-' : '+'} ${unit}`;
  }
  if (v instanceof Fn) throw new ExprError('\\val 에 함수가 들어왔다 — 값을 넣어 부를 것');
  if (typeof v !== 'number') throw new ExprError('\\val 은 수여야 한다');
  if (Number.isNaN(v)) return '\\text{—}';
  if (!Number.isFinite(v)) return v > 0 ? '\\infty' : '-\\infty';
  if (Object.is(v, -0) || v === 0) return '0';
  if (Number.isInteger(v) && Math.abs(v) < 1e7) return String(v);
  const s = v.toPrecision(digits);
  const trim = (t) => (t.includes('.') ? t.replace(/0+$/, '').replace(/\.$/, '') : t);
  if (s.includes('e')) {
    const [m, e] = s.split('e');
    return `${trim(m)}\\times 10^{${Number(e)}}`;
  }
  return trim(s);
}

// 슬라이더 옆에 쓰는 값 (step 이 정하는 자릿수)
export function formatParam(p, v) {
  if (p.step > 0) {
    const d = Math.max(0, -Math.floor(Math.log10(p.step) + 1e-9));
    return v.toFixed(Math.min(d, 6));
  }
  return formatNumber(v, 3);
}

// v 를 π 의 배수로: 0.31π. 정수배는 소수점 없이 0, π, -π, 2π.
export function formatPi(v, sym = 'π', digits = 2) {
  if (typeof v !== 'number') throw new ExprError('\\val[π] 는 수여야 한다');
  if (!Number.isFinite(v)) return formatNumber(v);
  const s = (v / Math.PI).toFixed(digits), k = Number(s);
  if (!Number.isInteger(k)) return s + sym;
  return k === 0 ? '0' : k === 1 ? sym : k === -1 ? `-${sym}` : k + sym;
}

// 슬라이더 옆의 값 + 단위 (unit: 'π' 면 π 의 배수)
export function showParam(p, v) {
  return p.unit === 'π' ? formatPi(v) : formatParam(p, v) + (p.unit ?? '');
}
