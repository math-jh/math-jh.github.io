#!/usr/bin/env node
// 수식 언어·jet·엔진 단위 시험.  node scripts/interactive/test.mjs
import assert from 'node:assert/strict';
import { parse, compile, ExprError, Fn, BUILTINS } from '../../assets/js/interactive/expr.js';
import { compileSpec, initialState, render, makeFrame, formatNumber, showParam, snap, evaluate, legendTex, nearestOnCurve } from '../../assets/js/interactive/engine.js';
import * as engineMod from '../../assets/js/interactive/engine.js';
import calculus from '../../assets/js/interactive/modules/calculus.js';
import plot from '../../assets/js/interactive/modules/plot.js';
import geom from '../../assets/js/interactive/modules/geom.js';
import complex from '../../assets/js/interactive/modules/complex.js';

const modules = { calculus, plot, geom, complex };
let n = 0;
const t = (name, f) => { try { f(); n++; } catch (e) { console.error(`✗ ${name}\n${e.stack}`); process.exitCode = 1; } };
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} ≉ ${b}`);
const ev = (src, env = {}, funcs = {}) => compile(src, { names: new Set(Object.keys(env)), funcs, free: new Set(['x']) }).run(env);

t('우선순위', () => {
  near(ev('-2^2'), -4); near(ev('2^3^2'), 512); near(ev('2^-1'), 0.5);
  near(ev('1 - 2 - 3'), -4); near(ev('8 / 2 / 2'), 2); near(ev('3!'), 6); near(ev('2*3!'), 12);
  near(ev('(1+2)*3'), 9); near(ev('0^0'), 1); near(ev('(-2)^3'), -8);
});
t('암묵적 곱셈 거부', () => {
  assert.throws(() => parse('2x'), /곱셈은 \*/);
  assert.throws(() => parse('2 (x+1)'), /곱셈은 \*/);
  assert.throws(() => parse('sin x'), /곱셈은 \*/);
  assert.throws(() => parse('(x+1)(x-1)'), /곱셈은 \*/);
  assert.doesNotThrow(() => parse('D(f, k)(a)'));
});
t('구문 오류 위치', () => {
  assert.throws(() => parse('1 + '), /덜 끝났다/);
  assert.throws(() => parse('1 $ 2'), /알 수 없는 문자/);
  assert.throws(() => parse('(1+2'), /'\)' 가 와야/);
});
t('정의되지 않은 이름', () => {
  assert.throws(() => ev('foo + 1'), /정의되지 않은 이름 'foo'/);
  assert.throws(() => compile('x', { names: new Set(), funcs: {}, free: new Set() }), /'x' 를 쓸 수 없다/);
});
t('함수를 수처럼', () => { assert.throws(() => ev('sin + 1'), /함수를 수처럼/); });
t('인자 개수', () => { assert.throws(() => ev('sin(1, 2)'), /인자 1개/); });

const D = (src, k, at) => {
  const fv = new Fn(1, ([x]) => ev(src, { x }), src);
  return calculus.functions.D.call([fv, k]).call([at]);
};
t('jet: sin 의 고계 도함수', () => {
  for (const a of [0, 1.3, -2.1]) for (let k = 0; k <= 15; k++)
    near(D('sin(x)', k, a), [Math.sin, Math.cos, (u) => -Math.sin(u), (u) => -Math.cos(u)][k % 4](a), 1e-9);
});
t('jet: 다항식·음수 밑·정수 지수', () => {
  near(D('x^3', 1, -2), 12); near(D('x^3', 2, -2), -12); near(D('x^3', 3, -2), 6); near(D('x^3', 4, -2), 0);
  near(D('(x-1)^0', 1, 1), 0); near(D('x^-1', 2, -2), -0.25);
});
t('jet: exp·log·sqrt·tan·atan·asin·sinh', () => {
  near(D('exp(2*x)', 5, 0.3), 32 * Math.exp(0.6));
  near(D('log(x)', 3, 2), 2 / 8);
  near(D('sqrt(x)', 2, 4), -0.25 * Math.pow(4, -1.5));
  near(D('tan(x)', 1, 0.4), 1 / Math.cos(0.4) ** 2);
  near(D('atan(x)', 3, 0.5), (6 * 0.25 - 2) / (1 + 0.25) ** 3);
  near(D('asin(x)', 2, 0.3), 0.3 / (1 - 0.09) ** 1.5);
  near(D('acos(x)', 1, 0.3), -1 / Math.sqrt(1 - 0.09));
  near(D('sinh(x)', 4, 0.7), Math.sinh(0.7)); near(D('tanh(x)', 1, 0.2), 1 - Math.tanh(0.2) ** 2);
  near(D('x^x', 1, 2), 4 * (Math.log(2) + 1)); near(D('2^x', 2, 1), 2 * Math.log(2) ** 2);
  near(D('x^0.5', 1, 4), 0.25);
});
t('jet: 겹친 D', () => {
  const fv = new Fn(1, ([x]) => ev('sin(x)*x', { x }), 'g');
  const d1 = calculus.functions.D.call([fv, 1]);
  const d2 = calculus.functions.D.call([d1, 2]);
  // (x sin x)''' = -3 sin x - x cos x
  near(d2.call([0.7]), -3 * Math.sin(0.7) - 0.7 * Math.cos(0.7), 1e-8);
});

const taylor = {
  v: 1, import: ['plot', 'calculus'],
  view: { x: [-7, 7], y: [-2.5, 2.5] },
  params: { n: { slider: [1, 15], step: 1, value: 3 }, a: { drag: 'x-axis', range: [-6, 6], value: 0 } },
  let: { f: 'sin(x)', T: 'sum(k, 0, n, D(f, k)(a) / k! * (x - a)^k)' },
  draw: [{ graph: 'f' }, { graph: 'T', style: 'accent' }, { point: ['a', 'f(a)'] }],
  readout: '\\lvert f(\\pi) - T_{\\val{n}}(\\pi)\\rvert = \\val{abs(f(pi) - T(pi))}',
};
t('테일러 스펙', () => {
  const m = compileSpec(taylor, modules);
  const s = initialState(m);
  const env = evaluate(m, s);
  near(env.T.call([0.5]), 0.5 - 0.5 ** 3 / 6);
  const env2 = evaluate(m, { n: 5, a: 1 });
  let want = 0; for (let k = 0; k <= 5; k++) want += [Math.sin, Math.cos, (u) => -Math.sin(u), (u) => -Math.cos(u)][k % 4](1) / [1, 1, 2, 6, 24, 120][k] * (2 - 1) ** k;
  near(env2.T.call([2]), want);
  const out = render(m, s, makeFrame(m, 't-'));
  assert.equal(out.readouts[0], '\\lvert f(\\pi) - T_{3}(\\pi)\\rvert = 2.026');
  assert.equal(out.handles.length, 1); assert.equal(out.handles[0].x, 300);
  assert.match(out.scene, /clip-path='url\(#t-clip\)'/);
});
t('범례 (label)', () => {
  const spec = { ...taylor, draw: [
    { graph: 'f', label: '\\sin x' },
    { graph: 'T', style: 'accent2', label: 'T_{\\val{n}}(x)' },
    { point: ['a', 'f(a)'], style: 'hole', label: '(a, f(a))' },
    { point: ['a', '0'] },
  ] };
  const m = compileSpec(spec, modules);
  assert.equal(m.legend.length, 3);
  assert.match(m.legend[0].swatch, /<line [^>]*stroke='#000'/);
  assert.match(m.legend[1].swatch, /stroke='#6b3a00'/);
  assert.match(m.legend[2].swatch, /<circle [^>]*fill='#fff'/);
  const out = render(m, { n: 7, a: 0 }, makeFrame(m, 't-'));
  assert.deepEqual(out.legend, ['\\sin x', 'T_{7}(x)', '(a, f(a))']);
  assert.throws(() => compileSpec({ ...taylor, draw: [{ graph: 'f', label: 3 }] }, modules), /label: 문자열/);
});
t('곡선 위 손잡이 (drag y · knob)', () => {
  const spec = { ...taylor, params: { n: { slider: [0, 15], step: 1, value: 3 }, a: { drag: 'x-axis', range: [-6, 6], step: 0.01, value: 0, y: 'f(a)', knob: 'dot' } } };
  const m = compileSpec(spec, modules);
  const f = makeFrame(m, 't-');
  const h = render(m, { n: 3, a: Math.PI / 2 }, f).handles[0];
  assert.equal(h.y, Math.round(f.sy(1) * 100) / 100);
  assert.equal(m.handles[0].knob, 'dot'); assert.equal(m.handles[0].kind, 'axis');
  assert.equal(render(m, { n: 3, a: 0 }, makeFrame(compileSpec(taylor, modules), 't-')).handles[0].y, Math.round(f.sy(0) * 100) / 100);
  assert.deepEqual(legendTex(compileSpec({ ...spec, draw: [{ graph: 'T', label: 'T_{\\val{n}}' }] }, modules), { n: 12, a: 0 }), ['T_{12}']);
  assert.throws(() => compileSpec({ ...spec, params: { ...spec.params, a: { ...spec.params.a, knob: 'star' } } }, modules), /knob 은/);
  assert.throws(() => compileSpec({ ...spec, params: { ...spec.params, a: { ...spec.params.a, y: 'g(a)' } } }, modules), /params\.a\.y/);
});
t('스펙 오류: import 빠짐', () => {
  assert.throws(() => compileSpec({ ...taylor, import: ['plot'] }, modules), /import 에 calculus/);
  assert.throws(() => compileSpec({ ...taylor, import: ['calculus'] }, modules), /그리기 종류가 없다/);
  assert.throws(() => compileSpec({ ...taylor, import: ['nope'] }, modules), /모듈 'nope'/);
});
t('스펙 오류: 키·이름·값', () => {
  assert.throws(() => compileSpec({ ...taylor, colour: 1 }, modules), /모르는 키 'colour'/);
  assert.throws(() => compileSpec({ ...taylor, v: 2 }, modules), /버전/);
  assert.throws(() => compileSpec({ ...taylor, let: { sin: 'x' } }, modules), /이미 있는 이름/);
  assert.throws(() => compileSpec({ ...taylor, let: { g: 'h(x)', h: 'x' } }, modules), /정의되지 않은 이름 'h'/);
  assert.throws(() => compileSpec({ ...taylor, params: { n: { slider: [1, 15], value: 20 } } }, modules), /value/);
  assert.throws(() => compileSpec({ ...taylor, readout: '\\val{x}' }, modules), /'x' 를 쓸 수 없다/);
  assert.throws(() => compileSpec({ ...taylor, draw: [{ graph: 'f', style: 'red' }] }, modules), /style 'red'/);
  assert.throws(() => compileSpec({ ...taylor, let: { f: 'sin(x)', T: 'sum(n, 0, 3, x)' } }, modules), /묶을 수 없다/);
});
t('수 표기', () => {
  assert.equal(formatNumber(6.283185307), '6.283'); assert.equal(formatNumber(3), '3'); assert.equal(formatNumber(-0), '0');
  assert.equal(formatNumber(1.2246e-16), '1.225\\times 10^{-16}'); assert.equal(formatNumber(0.5, 2), '0.5');
  assert.equal(formatNumber(NaN), '\\text{—}'); assert.equal(formatNumber(-Infinity), '-\\infty');
  assert.equal(formatNumber(0.000123), '0.000123');
});

t('비교·if·gcd·정수 함수', () => {
  assert.equal(ev('1 < 2'), 1); assert.equal(ev('2 <= 1'), 0); assert.equal(ev('3 == 3'), 1); assert.equal(ev('1 + 2 > 2'), 1);
  assert.throws(() => parse('1 < 2 < 3'), /한 번에 하나만/);
  near(ev('if(x > 0, log(x), -1)', { x: -2 }), -1); near(ev('if(x > 0, log(x), -1)', { x: Math.E }), 1);
  assert.equal(ev('gcd(12, 18)'), 6); assert.equal(ev('gcd(-4, 6)'), 2); assert.ok(Number.isNaN(ev('gcd(1.5, 3)')));
  assert.equal(ev('mod(-1, 5)'), 4); assert.equal(ev('floor(-0.5)'), -1); assert.equal(ev('choose(5, 2)'), 10);
  // 계단 함수의 도함수는 0, 비교는 값으로
  const fv = new Fn(1, ([x]) => ev('x^2 * (x > 1)', { x }), 'g');
  near(calculus.functions.D.call([fv, 1]).call([2]), 4); near(calculus.functions.D.call([fv, 1]).call([0.5]), 0);
});
const cv = (src, env = {}) => compile(src, { names: new Set(Object.keys(env)), funcs: calculus.functions, free: new Set(['x']) }).run(env);
t('calculus: prod·maxof·minof·iterate·root·integrate', () => {
  assert.equal(cv('prod(k, 1, 5, k)'), 120); assert.equal(cv('sum(k, 1, 0, k)'), 0);
  assert.equal(cv('maxof(k, 1, 6, mod(3*k, 7))'), 6); assert.equal(cv('minof(k, 1, 6, mod(3*k, 7))'), 1);
  near(cv('iterate(cos, 200, 1)'), 0.7390851332151607, 1e-12);
  near(cv('root(cos, 0, 3)'), Math.PI / 2, 1e-12); assert.ok(Number.isNaN(cv('root(exp, 0, 1)')));
  near(cv('integrate(sin, 0, pi)'), 2, 1e-9); near(cv('integrate(sin, pi, 0)'), -2, 1e-9);
  near(cv('integrate(sqrt, 0, 1)'), 2 / 3, 1e-4); // 끝점 특이성이 약하면 대충 맞는다
  assert.throws(() => cv('sum(k, 0, 1e6, k)'), /너무 많다/);
});
const base = { v: 1, import: ['plot', 'calculus', 'geom'], view: { x: [-1, 3], y: [-1, 3] } };
// 축을 뺀 그리기 층만
const scene = (spec, state) => {
  const m = compileSpec({ ...base, ...spec }, modules);
  return render(m, state ?? initialState(m), makeFrame(m, 't-')).scene.replace(/^.*?<g clip-path='[^']*'>/, '');
};
const count = (str, re) => (str.match(re) || []).length;
t('for · if 되풀이', () => {
  const sc = scene({ params: { n: { slider: [1, 20], step: 1, value: 6 } }, draw: [{ point: ['cos(2*pi*k/n)', 'sin(2*pi*k/n)'], for: ['k', 0, 'n-1'], if: 'gcd(k, n) == 1' }] });
  assert.equal(count(sc, /<circle /g), 2); // 6 과 서로소인 1, 5
  const sc2 = scene({ draw: [{ point: ['i', 'j'], size: 2, for: [['i', 0, 2], ['j', 0, 'i']] }] });
  assert.equal(count(sc2, /<circle /g), 6);
  assert.throws(() => scene({ draw: [{ point: ['k', 0], for: ['x', 0, 2] }] }), /이미 쓰는 이름/);
  assert.throws(() => scene({ draw: [{ point: ['k', 0], for: ['k', 0, 1e5] }] }), /너무 많이/);
  assert.throws(() => scene({ draw: [{ point: ['k', 0] }] }), /정의되지 않은 이름 'k'/);
});
t('curve · path · fill · implicit', () => {
  const c = scene({ draw: [{ curve: ['cos(t)', 'sin(t)'], over: ['t', 0, '2*pi'], stroke: 'dashed' }] });
  assert.match(c, /<path d='M[^']+' stroke='#000'[^>]*stroke-dasharray='7 5'/);
  assert.throws(() => scene({ draw: [{ curve: ['t', 't'] }] }), /over/);
  assert.throws(() => scene({ draw: [{ graph: 'x', stroke: 'wavy' }] }), /stroke 는/);
  const g = scene({ draw: [{ polygon: [[0, 0], [1, 0], [0, 1]], stroke: 'none' }] });
  assert.match(g, /<path d='M[^']+Z' [^>]*fill-opacity='0.16'[^>]*stroke-opacity='0'/);
  const p = scene({ draw: [{ path: ['k', 'k^2'], over: ['k', 0, 2] }, { path: [[0, 0], [1, 1], [2, 0]] }] });
  assert.equal(count(p, /L/g), 4);
  const f = scene({ draw: [{ fill: [0, 'x^2'], from: 0, to: 1 }, { fill: ['-inf', 'inf'], from: 2, to: 9 }] });
  assert.equal(count(f, /fill-opacity/g), 2);
  assert.equal(scene({ draw: [{ fill: [0, 1], from: 5, to: 9 }] }).includes('fill-opacity'), false); // 화면 밖
  const im = scene({ draw: [{ implicit: 'x^2 + y^2 - 1', grid: 40 }] });
  const pts = [...im.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  assert.ok(pts.length > 40);
  const fr = makeFrame(compileSpec({ ...base, draw: [] }, modules), 't-');
  for (const [X, Y] of pts) near(Math.hypot(fr.ix(X), fr.iy(Y)), 1, 0.02);
  const lv = scene({ draw: [{ implicit: 'x*y', levels: [-1, 1], grid: 40 }] });
  assert.ok(lv.length > 100);
});
t('riemann', () => {
  const sc = scene({ params: { n: { slider: [1, 50], step: 1, value: 4 } }, draw: [{ riemann: 'x^2', n: 'n', from: 0, to: 2, rule: 'left' }] });
  assert.equal(count(sc, /Z/g), 4);
  assert.throws(() => scene({ draw: [{ riemann: 'x', n: 3, from: 0 }] }), /to 가 필요/);
});
t('geom', () => {
  const sc = scene({ params: { '(u, v)': { drag: 'plane', value: [1, 2] } }, draw: [
    { segment: [[0, 0], ['u', 'v']] }, { line: [[0, 0], [1, 1]], stroke: 'dotted' }, { ray: [[0, 0], [1, 0]] },
    { arrow: [[0, 0], ['u', 'v']], style: 'accent' }, { polygon: [[0, 0], [1, 0], ['u', 'v']] },
    { circle: ['u', 'v'], r: 0.5 }, { angle: [[1, 0], [0, 0], ['u', 'v']] },
  ] });
  assert.equal(count(sc, /<ellipse /g), 1);
  assert.match(sc, /fill='#a56f14'/); // 화살촉
  assert.equal(scene({ draw: [{ arrow: [[1, 1], [1, 1]] }] }).includes('<path'), false); // 길이 0
  assert.throws(() => scene({ draw: [{ segment: [[0, 0]] }] }), /두 점/);
  assert.throws(() => scene({ draw: [{ circle: [0, 0] }] }), /r 이 필요/);
  assert.throws(() => scene({ draw: [{ polygon: [[0, 0], [1, 0]], opacity: 2 }] }), /opacity/);
});

t('complex: 산술·함수·분지', () => {
  const z = (src, env = {}) => compile(src, { names: new Set(Object.keys(env)), funcs: complex.functions, free: new Set(['x']) }).run(env);
  const eqC = (v, re, im, tol = 1e-12) => { near(v.re, re, tol); near(v.im, im, tol); };
  eqC(z('(1 + 2*i) * (3 - i)'), 5, 5); eqC(z('(1 + i) / (1 - i)'), 0, 1); eqC(z('i^2'), -1, 0);
  eqC(z('exp(i*pi)'), -1, 0); eqC(z('log(-1 + 0*i)'), 0, Math.PI); eqC(z('sqrt(-4 + 0*i)'), 0, 2);
  eqC(z('sqrt(-4 - 0.0001*i)'), 0.000025, -2, 1e-6); // 주치: 아래쪽에서는 −2i 쪽
  eqC(z('(1 + i)^8'), 16, 0); eqC(z('i^0.5'), Math.SQRT1_2, Math.SQRT1_2); eqC(z('cis(pi/2)'), 0, 1);
  near(z('abs(3 + 4*i)'), 5); near(z('arg(-1 - 0.000001*i)'), -Math.PI, 1e-5); near(z('re(conj(2 + 3*i))'), 2);
  eqC(z('sin(i)'), 0, Math.sinh(1));
  assert.throws(() => z('i < 1'), /크기를 비교/);
  assert.throws(() => z('floor(i)'), /복소수에는/);
  assert.throws(() => z('i(2)'), /값이다/);
  assert.equal(formatNumber(z('exp(i*pi)')), '-1'); assert.equal(formatNumber(z('2 - 3*i')), '2 - 3i'); assert.equal(formatNumber(z('-i')), '-i');
});
t('complex: 그리기 자리', () => {
  const sc = scene({ import: ['plot', 'geom', 'complex'], params: { '(u, v)': { drag: 'plane', value: [1, 1] } },
    let: { z: 'u + i*v' },
    draw: [{ point: 'z^2' }, { curve: 'exp(i*t)', over: ['t', 0, '2*pi'] }, { segment: [0, 'z'] }, { path: 'z^k', over: ['k', 0, 4] },
      { text: '\\val{z^2}', at: 'z^2' }] });
  const m = compileSpec({ ...base, import: ['plot', 'complex'], params: { '(u, v)': { drag: 'plane', value: [1, 1] } }, let: { z: 'u + i*v' }, draw: [{ point: 'z^2' }] }, modules);
  const plane = (extra) => compileSpec({ ...base, params: { '(u, v)': { drag: 'plane', value: [1, 1], ...extra } } }, modules).handles[0];
  assert.equal(plane({}).pick, undefined); assert.equal(plane({ pick: 'click' }).pick, 'click');
  assert.throws(() => plane({ pick: 'drag' }), /pick/);
  const f = makeFrame(m, 't-');
  assert.match(render(m, { u: 1, v: 1 }, f).scene, new RegExp(`cx='${Math.round(f.sx(0) * 100) / 100}' cy='${Math.round(f.sy(2) * 100) / 100}'`)); // (1+i)^2 = 2i
  assert.ok(sc.includes('<path'));
  const cm = compileSpec({ ...base, import: ['plot', 'complex'], params: { s: { drag: 'curve', at: 'cis(s)', range: [0, '2*pi'], value: 1 } }, draw: [] }, modules);
  const h = render(cm, { s: Math.PI / 2 }, makeFrame(cm, 't-')).handles[0];
  near(makeFrame(cm, 't-').iy(h.y), 1, 1e-3);
  const fr = makeFrame(cm, 't-');
  near(nearestOnCurve(cm, { s: 1 }, fr, 0, fr.sx(-1), fr.sy(0)), Math.PI, 1e-3);
  assert.throws(() => scene({ import: ['plot', 'complex'], draw: [{ graph: 'x + i' }] }), /수가 아니다/);
  assert.throws(() => scene({ import: ['plot', 'calculus', 'complex'], draw: [{ point: ['k', 0], for: ['i', 0, 2] }] }), /이미 쓰는 이름/);
});

t('판 나누기: view.axes · clip', () => {
  const m = compileSpec({ ...base, view: { x: [-1, 3], y: [-1, 3], axes: 'none' }, draw: [{ graph: 'x', clip: [[-1, 1], [-1, 3]] }] }, modules);
  const f = makeFrame(m, 't-'), out = render(m, initialState(m), f);
  assert.ok(!out.scene.startsWith('<path')); // 축 없음
  assert.match(out.scene, /<g clip-path='url\(#t-clip0\)'>/);
  const { clipDefs } = engineMod;
  assert.match(clipDefs(f), /<clipPath id='t-clip0'><rect x='0' y='0' width='300' height='600'\/>/);
  assert.throws(() => compileSpec({ ...base, view: { x: [0, 1], y: [0, 1], axes: 'off' }, draw: [] }, modules), /view\.axes/);
  assert.throws(() => compileSpec({ ...base, draw: [{ graph: 'x', clip: [[0, 1]] }] }, modules), /clip/);
});
t('조작 이름(label) · 선 굵기(width) · 연산자 이름 글자', () => {
  const m = compileSpec({ ...base, import: ['plot', 'geom'], params: {
    epsilon: { slider: [0, 1], value: 0.5, label: '\\varepsilon' },
    r: { choice: ['a', 'b'], label: 'c_i' } }, draw: [{ segment: [[0, 0], [1, 0]], width: 5 }] }, modules);
  assert.equal(m.params[0].label, '\\varepsilon');
  assert.equal(m.params[1].label, 'c_i');
  assert.match(render(m, initialState(m), makeFrame(m, 't-')).scene, /stroke-width='5'/);
  assert.throws(() => compileSpec({ ...base, import: ['geom'], draw: [{ segment: [[0, 0], [1, 0]], width: 0 }] }, modules), /width/);
  assert.throws(() => compileSpec({ ...base, params: { e1: { slider: [0, 1], value: 0, label: 3 } }, draw: [] }, modules), /label/);
  assert.equal(engineMod.texToText('\\ln 2'), 'ln 2'); assert.equal(engineMod.texToText('\\dot{z}'), 'z\u0307');
  assert.equal(engineMod.texToText('\\Spec\\mathbb{K}[\\x,\\y]/\\mathfrak{q}'), 'Spec 𝕂[x,y]/𝔮');
});
t('재생(play)', () => {
  const of = (play) => compileSpec({ ...base, params: { t: { slider: [0, 1], value: 0, play } }, draw: [] }, modules).params[0];
  assert.equal(of(0.5).play, 0.5);
  assert.equal(of(undefined).play, undefined);
  for (const bad of [0, -1, '1']) assert.throws(() => of(bad), /play/);
});
t('단위(unit) · 줄바꿈(row)', () => {
  const of = (extra) => compileSpec({ ...base, params: { a: { slider: [0, 90], value: 0, ...extra }, r: { choice: ['p', 'q'], row: 'new' } }, draw: [] }, modules).params;
  assert.equal(of({ unit: '°' })[0].unit, '°');
  assert.equal(of({})[0].newRow, undefined);
  assert.equal(of({})[1].newRow, true);
  assert.throws(() => of({ unit: 3 }), /unit/);
  const [p] = of({ slider: ['-pi', 'pi'], step: 'pi / 100', unit: 'π' });
  assert.deepEqual([0, 0.31, 0.5, 1, -1, -0.25, 0.999, 2].map((k) => showParam(p, k * Math.PI)), ['0', '0.31π', '0.50π', 'π', '-π', '-0.25π', 'π', '2π']);
  assert.deepEqual([snap(p, 0.001), snap(p, 3.14), snap(p, -3.14)], [0, Math.PI, -Math.PI]);
  assert.equal(snap(of({ slider: [0, '2 * pi'], step: 'pi / 100', unit: 'π' })[0], 3.14), Math.PI);
  assert.equal(showParam(of({ step: 1, unit: '°' })[0], 45), '45°');
  assert.throws(() => of({ row: 'yes' }), /row/);
});
console.log(process.exitCode ? `실패 있음 (통과 ${n})` : `통과 ${n}`);
