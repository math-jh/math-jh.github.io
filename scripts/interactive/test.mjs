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
import space, { packMesh, unpackMesh } from '../../assets/js/interactive/modules/space.js';
import { readFileSync, readdirSync } from 'node:fs';
import { load as loadYAML } from 'js-yaml';
import * as clebsch from './clebsch.mjs';
import { meshFromExpr, fillSpec } from './mesh.mjs';

const modules = { calculus, plot, geom, complex, space };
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

// ── space (3차원) ──
const box = { v: 1, import: ['space'], view: { x: [-2, 2], y: [-2, 2], axes: 'none' } };
const orbit = { '(az, el)': { orbit: [30, 20] } };
const draw3 = (spec, state = {}) => { const m = compileSpec({ ...box, params: orbit, ...spec }, modules); return render(m, { ...initialState(m), ...state }, makeFrame(m, 't-')).scene; };
const demoSpec = (name) => loadYAML(readFileSync(new URL(`../../assets/images/_demo/${name}.yml`, import.meta.url), 'utf8'));
// 스펙의 좌표 식을 그 스펙의 let 과 조작 값으로 계산한다. vars 는 묶음 변수
const evalIn = (spec, state = {}) => {
  const m = compileSpec(spec, modules), env = evaluate(m, { ...initialState(m), ...state });
  return (srcs, vars = {}) => srcs.map((s) => { const e = Object.assign(Object.create(env), vars), names = new Set([...m.params.map((p) => p.name), ...m.lets.map((l) => l.name), ...Object.keys(vars)]);
    return compile(String(s), { names, funcs: {}, free: new Set() }).run(e); });
};
const sub3 = (a, b) => a.map((c, i) => c - b[i]), dot3 = (a, b) => a.reduce((s, c, i) => s + c * b[i], 0);
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

t('space: 조작과 항목의 오류', () => {
  assert.throws(() => draw3({ params: { az: { orbit: [0, 0] } }, draw: [] }), /이름 둘/);
  assert.throws(() => draw3({ params: { '(az, el)': { orbit: [0, 100] } }, draw: [] }), /-90, 90/);
  assert.throws(() => draw3({ params: { ...orbit, '(p, q)': { orbit: [0, 0] } }, draw: [] }), /하나만/);
  assert.throws(() => draw3({ draw: [{ point3: [0, 0] }] }), /point3/);
  assert.throws(() => draw3({ draw: [{ point3: [0, 0, 0], clip: [[0, 1], [0, 1]] }] }), /clip/);
  assert.throws(() => draw3({ draw: [{ implicit3: 'x', data: '3 1 AAAA' }] }), /mesh\.mjs/);
  assert.throws(() => draw3({ draw: [{ surface: ['u', 'v', '0'], over: [['u', 0, 1], ['v', 0, 1]], style: 'muted' }] }), /style/);
  assert.throws(() => compileSpec({ ...box, import: ['plot'], params: orbit, draw: [] }, modules), /종류/); // import 하지 않으면 보이지 않는다
});
t('space: 보는 방향', () => {
  const at = (p, s) => /<circle cx='([-\d.]+)' cy='([-\d.]+)'/.exec(draw3({ draw: [{ point3: p }] }, s)).slice(1).map(Number); // 한 칸 = 150, 가운데 = 300
  assert.deepEqual(at([1, 0, 0], { az: 0, el: 0 }), [450, 300]);
  assert.deepEqual(at([0, 0, 1], { az: 70, el: 0 }), [300, 150]);
  assert.deepEqual(at([0, 1, 0], { az: 0, el: 90 }), [300, 150]); // 위에서 내려다보면 xy 평면 그대로
  assert.deepEqual(at([1, 0, 0], { az: 90, el: 90 }), [300, 150]); // az 는 z 축 둘레의 반시계 회전
});
t('space: 구가 뒤의 선을 가리고, 돌리는 동안 좌표를 다시 계산하지 않는다', () => {
  let calls = 0;
  const probe = { functions: { probe: { arity: 1, call: ([v]) => { calls++; return v; } } } };
  const spec = { ...box, import: ['space', 'probe'], params: { ...orbit, r: { slider: [0.5, 1], value: 1 } }, draw: [
    { surface: ['probe(r) * sin(u) * cos(w)', 'r * sin(u) * sin(w)', 'r * cos(u)'], over: [['u', 0, 'pi'], ['w', 0, '2*pi']], grid: [16, 32] },
    { segment3: [[-1.5, 1.2, 0], [1.5, 1.2, 0]] }, { point3: [0, -1, 0] }] };
  const m = compileSpec(spec, { ...modules, probe }), f = makeFrame(m, 't-'), s = { ...initialState(m), az: 0, el: 0 };
  const out = render(m, s, f).scene;
  assert.match(out, /stroke-opacity='0\.3'/); assert.doesNotMatch(out, /fill-opacity='0\.35'/);
  const once = calls;
  assert.ok(once > 0);
  const behind = render(m, { ...s, az: 180 }, f).scene; // 반 바퀴 돌리면 선은 앞, 점은 뒤
  assert.doesNotMatch(behind, /stroke-opacity/); assert.match(behind, /fill-opacity='0\.35'/);
  assert.equal(calls, once);
  render(m, { ...s, r: 0.7 }, f); assert.equal(calls, 2 * once);
});
t('space: 반투명한 면은 가리지 않고, 구에 가려진 쪽만 더 옅다', () => {
  const sheet = (y) => ({ surface: ['u', y, 'v'], over: [['u', -1.4, 1.4], ['v', -1.4, 1.4]], grid: [40, 40], opacity: 0.2 });
  const ball = { surface: ['sin(u) * cos(w)', 'sin(u) * sin(w)', 'cos(u)'], over: [['u', 0, 'pi'], ['w', 0, '2*pi']], grid: [24, 48] };
  const area = (out, o) => { // path 의 넓이. 한 칸 = 150
    const m = new RegExp(`<path d='([^']+)' fill='[^']+' fill-opacity='${o}'`).exec(out);
    if (!m) return 0;
    return Math.abs(m[1].split('M').slice(1).reduce((sum, loop) => {
      const n = loop.match(/-?[\d.]+/g).map(Number); let [x, y] = n, s = 0;
      for (let i = 2; i < n.length; i += 2) { s += x * (y + n[i + 1]) - (x + n[i]) * y; x += n[i]; y += n[i + 1]; }
      return sum + s / 2;
    }, 0)) / 150 ** 2;
  };
  const at = (y) => draw3({ draw: [ball, sheet(y)] }, { az: 0, el: 0 });
  near(area(at(-1.2), '0.2'), 2.8 ** 2, 0.01); assert.equal(area(at(-1.2), '0.06'), 0); // 구 앞: 전부 보인다
  near(area(at(1.2), '0.06'), Math.PI, 0.25); near(area(at(1.2), '0.2') + area(at(1.2), '0.06'), 2.8 ** 2, 0.03); // 구 뒤: 원만큼 옅다
  assert.doesNotMatch(draw3({ draw: [sheet(-1.2), { segment3: [[-1, 1, 0], [1, 1, 0]] }] }, { az: 0, el: 0 }), /stroke-opacity/);
});
t('space: gap 이 있으면 화살표도 앞뒤를 따진다', () => {
  const axis = { segment3: [[0, 0, -1], [0, 0, 1]], gap: 2.5, style: 'muted' };
  const arrow = (y) => draw3({ draw: [axis, { arrow3: [[-1, y, 0], [1, y, 0]] }] }, { az: 0, el: 0 });
  const over = (out) => out.lastIndexOf("stroke='#fff'"); // 축이 뒤의 화살표를 끊는 흰 선
  const shaft = (out) => out.indexOf('M150 300');
  assert.ok(shaft(arrow(1)) < over(arrow(1))); assert.ok(shaft(arrow(-1)) > over(arrow(-1)));
});
t('space: 구의 현은 양 끝 가까이까지 안쪽으로 그린다', () => {
  const ball = { surface: ['sin(u) * cos(w)', 'sin(u) * sin(w)', 'cos(u)'], over: [['u', 0, 'pi'], ['w', 0, '2*pi']], grid: [32, 64] };
  const c = Math.SQRT1_2, chord = (more) => { const out = draw3({ draw: [ball, { segment3: [[0, -c, c], [c, -c, 0]] }], params: { '(az, el)': { orbit: [30, 20], ...more } } }, { az: 0, el: 0 }); // 앞면의 두 점을 잇는 현
  let seen = 0, hidden = 0;
  for (const [, d, rest] of out.matchAll(/<path d='M[-\d.]+ [-\d.]+l([^'MZz]+)'([^>]*fill='none'[^>]*)>/g)) {
    const v = d.match(/-?[\d.]+/g).map(Number); let l = 0;
    for (let i = 0; i < v.length; i += 2) l += Math.hypot(v[i], v[i + 1]);
    if (/stroke-opacity/.test(rest)) hidden += l; else seen += l;
  }
  assert.ok(hidden > 0); return seen / (seen + hidden); };
  const loose = chord({}), tight = chord({ tolerance: 0.001 });
  assert.ok(loose < 0.12 && tight < 0.7 * loose, `보이는 몫 ${loose}, ${tight}`);
  assert.throws(() => chord({ tolerance: 1 }), /tolerance/);
});
t('space: 이음매가 반올림의 경계에 걸려도 테두리가 생기지 않는다', () => {
  // 마지막 줄이 첫 줄과 1e-8 만큼 어긋난 원기둥. 꼭짓점의 x 가 반올림 경계(0.5e-6 의 홀수 배)에 놓인다
  const out = draw3({ draw: [{ surface: ['sin(u)', 'if(u > 6.28, 1e-8, 0) + cos(u) + 5e-7 - 5e-9', 'w'], over: [['u', 0, '2*pi'], ['w', -1, 1]], grid: [32, 4] }] }, { az: 180, el: 0 });
  const rim = out.slice(out.lastIndexOf("<path d='")), xs = [...rim.matchAll(/M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)/g)].map((m) => m.slice(1).map(Number));
  assert.ok(xs.length); assert.ok(!xs.some(([x, , p]) => Math.abs(x - 300) < 5 && Math.abs(p - 300) < 5), '이음매가 그려졌다');
});
t('space: 그물 압축', () => {
  const { F, V, T } = meshFromExpr('x^2 + y^2 - z^2 - 1', 2, 14), u = unpackMesh(packMesh(V, T, 2));
  assert.deepEqual(u.T, T);
  V.forEach((c, i) => assert.ok(Math.abs(c - u.V[i]) <= 2 / 4095 + 1e-12));
  const edges = new Map();
  for (let i = 0; i < V.length; i += 3) assert.ok(Math.abs(F(V[i], V[i + 1], V[i + 2])) < 1e-9);
  for (let i = 0; i < T.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
    const [p, q] = [T[i + a], T[i + b]], k = p < q ? `${p},${q}` : `${q},${p}`;
    edges.set(k, (edges.get(k) ?? 0) + 1);
  }
  for (const [k, n] of edges) { // 구멍이 없다: 삼각형 하나에만 속하는 변은 모두 자른 공 위에 있다
    assert.ok(n <= 2);
    if (n === 1) for (const p of k.split(',')) near(Math.hypot(...V.slice(3 * p, 3 * p + 3)), 2, 1e-9);
  }
});
t('일엽쌍곡면 견본: 두 ruling 이 곡면 위에 있고, 다른 쪽 직선과만 만난다', () => {
  const spec = demoSpec('space_ruled'), h = 1.1;
  for (const tw of [0, 0.7, 0.6 * Math.PI, 3]) {
    const ev3 = evalIn(spec, { t: tw }), c = Math.cos(tw / 2), d = Math.sin(tw / 2);
    const line = (item, k) => spec.draw[item].segment3.map((p) => ev3(p, { k }));
    for (let k = 0; k < 18; k++) for (const item of [1, 2]) {
      const [P, Q] = line(item, k);
      for (const s of [0, 0.2, 0.5, 0.9, 1]) { const [x, y, z] = P.map((v, i) => v + s * (Q[i] - v)); near(x * x + y * y, c * c + (d * z / h) ** 2, 1e-12); }
    }
    if (tw === 0) continue;
    const det = ([p, q], [r, s]) => dot3(cross(sub3(q, p), sub3(s, r)), sub3(r, p)); // 0 이면 한 평면 위 (만나거나 평행)
    for (let j = 0; j < 18; j++) for (let k = 0; k < 18; k++) {
      near(det(line(1, j), line(2, k)), 0, 1e-12);
      if (j !== k) assert.ok(Math.abs(det(line(1, j), line(1, k))) > 1e-3);
    }
  }
});
t('Clebsch 견본: 직선 27개', () => {
  const L = clebsch.lines(), R = clebsch.BALL;
  assert.deepEqual(['R', 'even', 'odd'].map((k) => L.filter((l) => l.kind === k).length), [15, 6, 6]);
  // P^4 에서: 직선 위의 모든 점이 두 식을 만족한다 (세제곱의 합은 삼차식이라 네 점이면 충분하다)
  for (const { u, v } of L) for (const s of [0.1, 0.8, 1.7, 2.6]) {
    const x = u.map((c, i) => c * Math.cos(s) + v[i] * Math.sin(s));
    near(x.reduce((a, c) => a + c, 0), 0, 1e-12); near(x.reduce((a, c) => a + c ** 3, 0), 0, 1e-12);
  }
  // 두 직선이 만난다 ⇔ 네 벡터의 Gram 행렬식이 0. 서로 다른 직선이고 하나마다 정확히 열과 만난다
  const unit = (v) => { const n = Math.hypot(...v); return v.map((c) => c / n); };
  const basis = L.map(({ u, v }) => { const a = unit(u), s = dot3(v, a); return [a, unit(v.map((c, i) => c - s * a[i]))]; });
  const angles = (i, j) => { const m = basis[i].map((a) => basis[j].map((b) => dot3(a, b))), tr = m.flat().reduce((s, c) => s + c * c, 0), dt = m[0][0] * m[1][1] - m[0][1] * m[1][0]; return { same: tr > 2 - 1e-9, meet: Math.abs(1 - tr + dt * dt) < 1e-9 }; };
  L.forEach((l, i) => {
    const met = L.filter((_, j) => { if (i === j) return false; const a = angles(i, j); assert.ok(!a.same, `${l.name} = ${L[j].name}`); return a.meet; });
    assert.equal(met.length, 10);
    if (l.kind !== 'R') { assert.equal(met.filter((q) => q.kind === l.kind).length, 0); assert.equal(met.filter((q) => q.kind !== 'R').length, 5); } // double six
  });
  // 곡면까지의 거리 (일차 근사 |F| / |∇F|)
  const dist = (p) => { const g = [0, 1, 2].map((a) => { const q = [...p], r = [...p]; q[a] += 1e-5; r[a] -= 1e-5; return (clebsch.F(...q) - clebsch.F(...r)) / 2e-5; }); return Math.abs(clebsch.F(...p)) / Math.hypot(...g); };
  // 견본 파일의 선분 27개가 이 직선들이고 곡면 위에 있다 (좌표는 소수 넷째 자리까지)
  const spec = loadYAML(readFileSync(new URL('../../assets/images/Math/Algebraic_Surfaces/Del_Pezzo_Surfaces-2.yml', import.meta.url), 'utf8')), at = evalIn(spec, {});
  const kinds = spec.draw.filter((d) => d.segment3).map((d) => [0, 1, 2].flatMap((k) => d.segment3.map((s) => s.map((p) => at(p, { k }))))), segs = kinds.flat();
  assert.deepEqual(kinds.map((s) => s.length), [15, 6, 6]);
  assert.equal(segs.length, 27);
  assert.equal(new Set(segs.map((s) => s.flat().join())).size, 27);
  const want = ['R', 'even', 'odd'].flatMap((k) => L.filter((l) => l.kind === k)).map((l) => clebsch.chord(l));
  const gap = (s, w) => Math.min(...[[0, 1], [1, 0]].map((o) => Math.max(...o.map((e, i) => Math.hypot(...sub3(s[i], w[e]))))));
  segs.forEach(([P, Q], i) => {
    const from = i < 15 ? [0, 15] : i < 21 ? [15, 21] : [21, 27]; // 같은 무리 안의 한 직선과만 맞는다
    assert.equal(want.slice(...from).filter((w) => gap([P, Q], w) < 2e-4).length, 1);
    for (const s of [0, 0.25, 0.5, 0.75, 1]) assert.ok(dist(P.map((c, j) => c + s * (Q[j] - c))) < 1e-4);
  });
  // 점 일곱은 직선 셋이 만나는 자리
  const pts = spec.draw.filter((d) => d.point3).flatMap((d) => (d.for ? [0, 1, 2] : [0]).map((k) => at(d.point3, { k })));
  assert.equal(pts.length, 7);
  for (const p of pts) assert.equal(want.filter(([P, Q]) => { const d = sub3(Q, P); return Math.hypot(...cross(sub3(p, P), d)) / Math.hypot(...d) < 1e-3; }).length, 3);
  // 그물의 꼭짓점도 곡면 위에 있다. 압축의 반올림(R/4095)만큼만 벗어난다
  const { V } = unpackMesh(spec.draw[0].data);
  for (let i = 0; i < V.length; i += 3) assert.ok(dist([...V.slice(i, i + 3)]) < (2 * R) / 4095);
});
t('implicit3: data 가 식과 맞는다', () => {
  const root = new URL('../../assets/images/', import.meta.url);
  const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.yml')).map((f) => [f, readFileSync(new URL(f, root), 'utf8')]).filter(([, s]) => /^\s*- implicit3:/m.test(s));
  assert.ok(files.length);
  for (const [f, s] of files) assert.ok(fillSpec(s) === s, `${f}: node scripts/interactive/mesh.mjs ${f.slice(0, -4)}`);
});
t('Hopf 견본: fiber 는 원이고, base 의 점으로 돌아가며, 둘씩 한 번 얽힌다', () => {
  const spec = demoSpec('space_hopf'), fiber = spec.draw.find((d) => d.curve3 && d.for).curve3, base = spec.draw.find((d) => d.point3 && d.for).point3;
  const thick = spec.draw[spec.draw.length - 1].curve3;
  for (const theta of [0.5, 0.45 * Math.PI, 0.6 * Math.PI]) {
    const ev3 = evalIn(spec, { theta }), N = 160;
    const curves = Array.from({ length: 12 }, (_, k) => Array.from({ length: N }, (_, i) => { const q = (2 * Math.PI * i) / N; return k ? ev3(fiber, { q, k }) : ev3(thick, { q }); }));
    curves.forEach((c, k) => {
      // 세 점으로 정한 평면과 중심에서 모든 점이 같은 거리
      const [A, B, C] = [c[0], c[50], c[110]], ab = sub3(B, A), ac = sub3(C, A), n = cross(ab, ac), nn = dot3(n, n);
      const o = A.map((v, i) => v + (dot3(ac, ac) * cross(n, ab)[i] + dot3(ab, ab) * cross(ac, n)[i]) / (2 * nn)), r = Math.hypot(...sub3(A, o));
      for (const p of c) { near(dot3(sub3(p, A), n) / Math.sqrt(nn), 0, 1e-9); near(Math.hypot(...sub3(p, o)), r, 1e-9); }
      // stereographic projection 을 되돌려 z0/z1 을 구하고 다시 S^2 로
      const want = ev3(base, { k });
      for (const [x, y, z] of c.filter((_, i) => i % 20 === 0)) {
        const s = x * x + y * y + z * z, w = 2 / (s + 1), a = [x * w, y * w], b = [z * w, (s - 1) / (s + 1)];
        const h = [2 * (a[0] * b[0] + a[1] * b[1]), 2 * (a[1] * b[0] - a[0] * b[1]), a[0] ** 2 + a[1] ** 2 - b[0] ** 2 - b[1] ** 2]; // z0 · conj(z1) 과 |z0|² − |z1|²
        h.forEach((v, i) => near(v, want[i], 1e-9));
      }
    });
    // Gauss 적분으로 linking number
    const link = (P, Q) => { let s = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const p = sub3(P[(i + 1) % N], P[i]), q = sub3(Q[(j + 1) % N], Q[j]), r = P[i].map((v, a) => v + p[a] / 2 - Q[j][a] - q[a] / 2);
      s += dot3(cross(p, q), r) / Math.hypot(...r) ** 3; } return s / (4 * Math.PI); };
    const ls = [1, 3, 6].map((k) => link(curves[0], curves[k]));
    ls.forEach((l) => assert.ok(Math.abs(l - Math.sign(ls[0])) < 0.03, `linking ${l}`));
  }
});
console.log(process.exitCode ? `실패 있음 (통과 ${n})` : `통과 ${n}`);
