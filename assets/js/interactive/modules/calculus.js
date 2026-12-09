// calculus 모듈 — 미적분 어휘.
//   함수: D (고계 도함수), sum · prod · maxof · minof (유한 모음), iterate (반복 합성),
//         root (근), integrate (정적분, 수치)
//   그리기: riemann (리만합 직사각형)
//
// 함수 항목 형식:
//   { arity, call(args) }                               인자를 평가해서 받는다
//   { special: true, compile(argNodes, scope, api) }    식 그대로 받는다 (변수를 묶을 때)
//
// D(f, k) 는 f 를 잘린 멱급수(jet)로 평가해 k 계 도함수를 정확히 얻는다 — 수치 미분이 아니라서
// 15 계에서도 계수가 맞다. 같은 장면 안에서 같은 f 의 같은 점은 한 번만 전개한다.

import { Fn, Jet, ExprError, ops, factorial } from '../expr.js';
import { STYLE } from '../engine.js';

const MIN_ORDER = 16;
const cache = new WeakMap(); // Fn → Map(점 → Jet). let 의 Fn 은 장면마다 새로 생기므로 저절로 비워진다.

function jetAt(f, t, order) {
  let m = cache.get(f);
  if (!m) cache.set(f, (m = new Map()));
  const have = m.get(t);
  if (have && have.order >= order) return have;
  const N = Math.max(order, MIN_ORDER, have ? 2 * have.order : 0);
  let r = f.call([Jet.variable(t, N)]);
  if (typeof r === 'number') r = Jet.lift(r, N);
  if (!(r instanceof Jet)) throw new ExprError(`D: ${f.name || '함수'} 의 값이 수가 아니다`);
  m.set(t, r);
  return r;
}

// f^(k) 를 점 t 에서. t 가 jet 이면(D 를 겹쳐 쓰거나 D 로 만든 함수를 다시 미분할 때)
// f^(k)(u0 + h) = Σ_j f^(k+j)(u0)/j! h^j 를 h = t − u0 에 합성한다.
function derivAt(f, k, t) {
  if (typeof t === 'number') {
    const J = jetAt(f, t, k);
    return J.c[k] * factorial(k);
  }
  const m = t.order, u0 = t.c[0];
  const J = jetAt(f, u0, k + m);
  const h = new Jet(t.c.map((v, i) => (i === 0 ? 0 : v)));
  let acc = Jet.lift(0, m);
  for (let j = m; j >= 0; j--) {
    const b = (J.c[k + j] * factorial(k + j)) / factorial(j);
    acc = ops.add(ops.mul(acc, h), b);
  }
  return acc;
}

const MAX_TERMS = 10000;

// 변수를 묶어 정수 범위를 도는 모음: 이름(k, 처음, 끝, 식).  처음·끝은 정수로 반올림한다.
function reducer(name, start, step) {
  return {
    special: true,
    compile(args, scope, api) {
      if (args.length !== 4) throw api.error(`${name}(변수, 처음, 끝, 식) — 인자 네 개`);
      const [v, a, b, body] = args;
      if (v.k !== 'id') throw api.error(`${name} 의 첫 인자는 묶을 변수 이름이어야 한다`, v);
      const lo = api.compile(a), hi = api.compile(b);
      const run = api.compile(body, api.bind(v.name, v));
      const vn = v.name;
      return (env) => {
        const from = lo(env), to = hi(env);
        if (typeof from !== 'number' || typeof to !== 'number') throw new ExprError(`${name}: 범위는 수여야 한다`);
        const i0 = Math.round(from), i1 = Math.round(to);
        if (!Number.isFinite(i0) || !Number.isFinite(i1)) return NaN;
        if (i1 - i0 >= MAX_TERMS) throw new ExprError(`${name}: 항이 너무 많다 (${i1 - i0 + 1})`);
        let acc = start;
        const e = Object.create(env);
        for (let i = i0; i <= i1; i++) { e[vn] = i; acc = step(acc, run(e)); }
        return acc;
      };
    },
  };
}

const num1 = (name, v) => {
  if (v instanceof Jet) throw new ExprError(`${name} 은 미분할 수 없다`);
  if (typeof v !== 'number') throw new ExprError(`${name}: 수가 아니다`);
  return v;
};
const fn1 = (name, f) => {
  if (!(f instanceof Fn) || f.arity !== 1) throw new ExprError(`${name}: 첫 인자는 인자 하나짜리 함수여야 한다`);
  return (t) => f.call([t]);
};

// [a, b] 를 고르게 나눠 부호가 바뀌는 첫 칸을 찾고 이분법으로 좁힌다. 없으면 NaN.
function findRoot(f, a, b) {
  const N = 400;
  let x0 = a, f0 = f(a);
  if (f0 === 0) return a;
  for (let i = 1; i <= N; i++) {
    const x1 = a + ((b - a) * i) / N, f1 = f(x1);
    if (f1 === 0) return x1;
    if (Number.isFinite(f0) && Number.isFinite(f1) && (f0 < 0) !== (f1 < 0)) {
      let lo = x0, hi = x1, flo = f0;
      for (let it = 0; it < 60; it++) {
        const m = (lo + hi) / 2, fm = f(m);
        if (fm === 0) return m;
        if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m;
      }
      return (lo + hi) / 2;
    }
    x0 = x1; f0 = f1;
  }
  return NaN;
}

// 합성 Simpson (구간 400 칸). 끝점에서 값이 정의되지 않으면(이상적분) 그 끝을 조금 안으로 당긴다.
function simpson(f, a, b) {
  if (a === b) return 0;
  const N = 400, h = (b - a) / N;
  const val = (x, i) => {
    let y = f(x);
    if (!Number.isFinite(y) && (i === 0 || i === N)) y = f(x + (i === 0 ? h : -h) * 1e-6);
    return y;
  };
  let s = val(a, 0) + val(b, N);
  for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * val(a + i * h, i);
  return (s * h) / 3;
}

export default {
  functions: {
    D: {
      arity: 2,
      call([f, k]) {
        if (!(f instanceof Fn) || f.arity !== 1) throw new ExprError('D(f, k): f 는 인자 하나짜리 함수여야 한다');
        if (typeof k !== 'number' || !Number.isInteger(k) || k < 0 || k > 60)
          throw new ExprError(`D(f, k): k 는 0–60 의 정수여야 한다 (받은 값 ${k})`);
        if (k === 0) return f;
        return new Fn(1, ([t]) => derivAt(f, k, t), `D(${f.name}, ${k})`);
      },
    },
    // sum(k, 처음, 끝, 식) = Σ, prod = Π, maxof · minof = 최댓값·최솟값 (빈 범위면 각각 0, 1, -inf, inf)
    sum: reducer('sum', 0, (acc, v) => ops.add(acc, v)),
    prod: reducer('prod', 1, (acc, v) => ops.mul(acc, v)),
    maxof: reducer('maxof', -Infinity, (acc, v) => Math.max(acc, num1('maxof', v))),
    minof: reducer('minof', Infinity, (acc, v) => Math.min(acc, num1('minof', v))),
    // iterate(f, n, x0) = f 를 n 번 합성한 값 f(f(…f(x0)))
    iterate: {
      arity: 3,
      call([f, n, x0]) {
        const g = fn1('iterate', f);
        num1('iterate', n);
        if (!Number.isInteger(n) || n < 0 || n > MAX_TERMS) throw new ExprError(`iterate: 횟수는 0–${MAX_TERMS} 의 정수 (받은 값 ${n})`);
        let x = x0;
        for (let i = 0; i < n; i++) x = g(x);
        return x;
      },
    },
    // root(f, a, b) = [a, b] 에서 f 의 근 (부호가 바뀌는 첫 자리). 없으면 정의되지 않음.
    root: {
      arity: 3,
      call([f, a, b]) {
        const g = fn1('root', f);
        a = num1('root', a); b = num1('root', b);
        if (!(a < b)) return NaN;
        return findRoot((t) => num1('root', g(t)), a, b);
      },
    },
    // integrate(f, a, b) = ∫_a^b f (합성 Simpson). 위끝이 조작 값이면 넓이가 쌓이는 함수가 된다.
    integrate: {
      arity: 3,
      call([f, a, b]) {
        const g = fn1('integrate', f);
        a = num1('integrate', a); b = num1('integrate', b);
        if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
        return b >= a ? simpson((t) => num1('integrate', g(t)), a, b) : -simpson((t) => num1('integrate', g(t)), b, a);
      },
    },
  },
  draw: {
    // riemann: f, n: 칸 수, from, to, rule: left · right · mid · lower · upper (기본 mid).
    // rule 은 이름이나, 선택 매개변수처럼 0–4 의 수가 되는 식 (left 0, right 1, mid 2, lower 3, upper 4).
    riemann: {
      options: ['n', 'from', 'to', 'rule'],
      compile(item, api) {
        const f = api.expr(item.riemann, 'riemann', ['x']);
        for (const k of ['n', 'from', 'to']) if (item[k] == null) api.fail(`riemann: ${k} 가 필요하다`);
        const n = api.expr(item.n, 'n'), a = api.expr(item.from, 'from'), b = api.expr(item.to, 'to');
        const RULES = ['left', 'right', 'mid', 'lower', 'upper'];
        const rule = item.rule == null ? null : RULES.includes(item.rule) ? RULES.indexOf(item.rule) : api.expr(item.rule, 'rule');
        return (ctx) => {
          const F = asFn(f, ctx.env);
          const N = Math.round(n.run(ctx.env)), x0 = a.run(ctx.env), x1 = b.run(ctx.env);
          if (!(N >= 1) || N > 2000 || !Number.isFinite(x0) || !Number.isFinite(x1)) return '';
          const r = rule == null ? 2 : typeof rule === 'number' ? rule : Math.round(rule.run(ctx.env));
          const h = (x1 - x0) / N, out = [];
          const y0 = ctx.sy(0);
          for (let i = 0; i < N; i++) {
            const l = x0 + i * h, rr = l + h;
            let y;
            if (r === 0) y = F(l);
            else if (r === 1) y = F(rr);
            else if (r === 2) y = F(l + h / 2);
            else {
              // 칸 안의 inf·sup: 32 점 표본 (끝점 포함)
              let lo = Infinity, hi = -Infinity;
              for (let j = 0; j <= 32; j++) { const v = F(l + (h * j) / 32); if (Number.isFinite(v)) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }
              y = r === 3 ? lo : hi;
            }
            if (!Number.isFinite(y)) continue;
            const X0 = ctx.sx(Math.min(l, rr)), X1 = ctx.sx(Math.max(l, rr)), Y = ctx.sy(y);
            out.push(`M${ctx.r2(X0)} ${ctx.r2(y0)}V${ctx.r2(Y)}H${ctx.r2(X1)}V${ctx.r2(y0)}Z`);
          }
          const c = ctx.color(item.style, 'accent');
          return out.length ? `<path d='${out.join('')}' fill='${c}' fill-opacity='0.18' stroke='${c}' stroke-width='1' vector-effect='non-scaling-stroke'/>` : '';
        };
      },
      swatch: (item, { W, h }) => {
        const c = STYLE[item.style ?? 'accent'] ?? STYLE.accent;
        return `<rect x='5' y='1' width='${W - 10}' height='${h - 2}' fill='${c}' fill-opacity='0.18' stroke='${c}' stroke-width='1' vector-effect='non-scaling-stroke'/>`;
      },
    },
  },
};

// 그리기에서 x 의 식 또는 함수 값을 t → 수 로
function asFn(c, env) {
  if (c.usesFree.has('x')) return (x) => { const e = Object.create(env); e.x = x; const v = c.run(e); return typeof v === 'number' ? v : NaN; };
  const v = c.run(env);
  if (v instanceof Fn) return (x) => { const r = v.call([x]); return typeof r === 'number' ? r : NaN; };
  if (typeof v === 'number') return () => v;
  throw new ExprError('함수나 x 의 식이어야 한다');
}
