// 인터랙티브 그림의 수식 언어 — 토크나이저·파서·평가기·잘린 멱급수(jet).
//
// DOM 을 쓰지 않는다. 브라우저(core.js)와 빌드 검사기(scripts/interactive/check.mjs)가
// 같은 코드를 읽어야 빌드에서 통과한 스펙이 브라우저에서도 같은 뜻이 된다.
//
// 문법 (스펙 v1):
//   식     := 비교
//   비교   := 덧셈 (('<'|'>'|'<='|'>='|'=='|'!=') 덧셈)?   참 1, 거짓 0 (사슬 a<b<c 는 없다)
//   덧셈   := 곱셈 (('+'|'-') 곱셈)*
//   곱셈   := 단항 (('*'|'/') 단항)*
//   단항   := ('-'|'+') 단항 | 거듭
//   거듭   := 후위 ('^' 단항)?          오른쪽 결합, -x^2 = -(x^2), 2^-1 허용
//   후위   := 기본 ('(' 인자 ')' | '!')*
//   기본   := 수 | 이름 | '(' 식 ')'
// 암묵적 곱셈(2x)은 없다 — 곱은 항상 *.
//
// 값은 셋 중 하나다: 수(number), Jet(도함수 계산용, 사용자에게는 보이지 않음), Fn(함수).
// 산술은 수와 Jet 을 가리지 않고 동작하므로, 함수 본문을 Jet 으로 한 번 평가하면
// 고계 도함수가 수치 미분 없이 정확히 나온다 (calculus 모듈의 D).

export class ExprError extends Error {
  constructor(msg, src = null, pos = null) {
    super(src != null && pos != null ? `${msg}\n    ${src}\n    ${' '.repeat(pos)}^` : msg);
    this.name = 'ExprError';
  }
}

// ── 토크나이저 ─────────────────────────────────────────────────────────

const TOKEN_RE = /\s*(?:((?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),!<>]))/y;
const CMP = new Set(['<', '>', '<=', '>=', '==', '!=']);

function tokenize(src) {
  const out = [];
  TOKEN_RE.lastIndex = 0;
  let i = 0;
  while (true) {
    const ws = /\s*/y; ws.lastIndex = i; ws.exec(src); i = ws.lastIndex;
    if (i >= src.length) break;
    TOKEN_RE.lastIndex = i;
    const m = TOKEN_RE.exec(src);
    if (!m) throw new ExprError(`알 수 없는 문자 '${src[i]}'`, src, i);
    const pos = m.index + m[0].length - (m[1] || m[2] || m[3]).length;
    if (m[1] != null) out.push({ t: 'num', v: Number(m[1]), pos });
    else if (m[2] != null) out.push({ t: 'id', v: m[2], pos });
    else out.push({ t: 'op', v: m[3], pos });
    i = TOKEN_RE.lastIndex;
  }
  out.push({ t: 'end', pos: src.length });
  return out;
}

// ── 파서 ───────────────────────────────────────────────────────────────

export function parse(src) {
  if (typeof src === 'number') return { k: 'num', v: src, pos: 0 };
  if (typeof src !== 'string') throw new ExprError(`식이어야 하는데 ${JSON.stringify(src)}`);
  const toks = tokenize(src);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v) => toks[p].t === 'op' && toks[p].v === v;
  const fail = (msg, tok = toks[p]) => { throw new ExprError(msg, src, tok.pos); };
  const expect = (v) => { if (!isOp(v)) fail(`'${v}' 가 와야 한다`); p++; };

  function cmp() {
    const a = add();
    if (toks[p].t === 'op' && CMP.has(toks[p].v)) {
      const t = toks[p++];
      const b = add();
      if (toks[p].t === 'op' && CMP.has(toks[p].v)) fail('비교는 한 번에 하나만 (a < b < c 는 안 된다)');
      return { k: 'cmp', op: t.v, a, b, pos: t.pos };
    }
    return a;
  }
  function add() {
    let a = mul();
    while (isOp('+') || isOp('-')) { const t = toks[p++]; a = { k: 'bin', op: t.v, a, b: mul(), pos: t.pos }; }
    return a;
  }
  function mul() {
    let a = unary();
    while (isOp('*') || isOp('/')) { const t = toks[p++]; a = { k: 'bin', op: t.v, a, b: unary(), pos: t.pos }; }
    return a;
  }
  function unary() {
    if (isOp('-')) { const t = toks[p++]; return { k: 'neg', a: unary(), pos: t.pos }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power() {
    const a = postfix();
    if (isOp('^')) { const t = toks[p++]; return { k: 'bin', op: '^', a, b: unary(), pos: t.pos }; }
    return a;
  }
  function postfix() {
    let a = primary();
    while (true) {
      if (isOp('(')) {
        // 부를 수 있는 건 이름과 부른 결과(D(f, k)(a))뿐 — 2(x+1)·(x+1)(x-1) 은 암묵적 곱셈이다.
        if (a.k !== 'id' && a.k !== 'call') fail('곱셈은 * 로 써야 한다 (암묵적 곱셈 없음)');
        const t = toks[p++];
        const args = [];
        if (!isOp(')')) { args.push(cmp()); while (isOp(',')) { p++; args.push(cmp()); } }
        expect(')');
        a = { k: 'call', f: a, args, pos: t.pos };
      } else if (isOp('!')) {
        const t = toks[p++];
        a = { k: 'fact', a, pos: t.pos };
      } else return a;
    }
  }
  function primary() {
    const t = peek();
    if (t.t === 'num') { p++; return { k: 'num', v: t.v, pos: t.pos }; }
    if (t.t === 'id') { p++; return { k: 'id', name: t.v, pos: t.pos }; }
    if (isOp('(')) { p++; const a = cmp(); expect(')'); return a; }
    if (t.t === 'end') fail('식이 덜 끝났다');
    fail(`'${t.v}' 가 올 자리가 아니다`);
  }

  const ast = cmp();
  const rest = peek();
  if (rest.t !== 'end') {
    if (rest.t === 'id' || rest.t === 'num' || (rest.t === 'op' && rest.v === '('))
      fail('곱셈은 * 로 써야 한다 (암묵적 곱셈 없음)', rest);
    fail(`'${rest.v}' 가 올 자리가 아니다`, rest);
  }
  return ast;
}

// ── Jet: 잘린 멱급수 c[0] + c[1] h + … + c[N] h^N ───────────────────────────

export class Jet {
  constructor(c) { this.c = c; }
  get order() { return this.c.length - 1; }
  static lift(a, N) { const c = new Array(N + 1).fill(0); c[0] = a; return new Jet(c); }
  static variable(t, N) { const c = new Array(N + 1).fill(0); c[0] = t; if (N >= 1) c[1] = 1; return new Jet(c); }
}

function pair(a, b) {
  const N = Math.min(a instanceof Jet ? a.order : Infinity, b instanceof Jet ? b.order : Infinity);
  const A = a instanceof Jet ? (a.order === N ? a.c : a.c.slice(0, N + 1)) : Jet.lift(a, N).c;
  const B = b instanceof Jet ? (b.order === N ? b.c : b.c.slice(0, N + 1)) : Jet.lift(b, N).c;
  return [A, B, N];
}

const J = {
  add(a, b) { const [A, B, N] = pair(a, b); const c = new Array(N + 1); for (let k = 0; k <= N; k++) c[k] = A[k] + B[k]; return new Jet(c); },
  sub(a, b) { const [A, B, N] = pair(a, b); const c = new Array(N + 1); for (let k = 0; k <= N; k++) c[k] = A[k] - B[k]; return new Jet(c); },
  neg(a) { return new Jet(a.c.map((v) => -v)); },
  mul(a, b) {
    if (!(a instanceof Jet)) return new Jet(b.c.map((v) => a * v));
    if (!(b instanceof Jet)) return new Jet(a.c.map((v) => v * b));
    const [A, B, N] = pair(a, b);
    const c = new Array(N + 1).fill(0);
    for (let k = 0; k <= N; k++) { let s = 0; for (let i = 0; i <= k; i++) s += A[i] * B[k - i]; c[k] = s; }
    return new Jet(c);
  },
  div(a, b) {
    if (!(b instanceof Jet)) return new Jet(a.c.map((v) => v / b));
    const [A, B, N] = pair(a, b);
    const q = new Array(N + 1);
    for (let k = 0; k <= N; k++) { let s = A[k]; for (let i = 1; i <= k; i++) s -= B[i] * q[k - i]; q[k] = s / B[0]; }
    return new Jet(q);
  },
  // 정수 지수는 반복 곱셈 — exp∘log 를 거치면 밑이 0 이하일 때 깨진다.
  powInt(a, n) {
    if (n < 0) return J.div(Jet.lift(1, a.order), J.powInt(a, -n));
    let r = Jet.lift(1, a.order), base = a;
    while (n > 0) { if (n & 1) r = J.mul(r, base); n >>= 1; if (n) base = J.mul(base, base); }
    return r;
  },
  // u^p (p 실수): w' u = p u' w 에서 나오는 점화식. u0 ≠ 0 이어야 한다.
  powReal(a, p) {
    const A = a.c, N = a.order, w = new Array(N + 1);
    w[0] = Math.pow(A[0], p);
    for (let k = 1; k <= N; k++) {
      let s = 0;
      for (let i = 1; i <= k; i++) s += ((p + 1) * i - k) * A[i] * w[k - i];
      w[k] = s / (k * A[0]);
    }
    return new Jet(w);
  },
  exp(a) {
    const A = a.c, N = a.order, e = new Array(N + 1);
    e[0] = Math.exp(A[0]);
    for (let k = 1; k <= N; k++) { let s = 0; for (let i = 1; i <= k; i++) s += i * A[i] * e[k - i]; e[k] = s / k; }
    return new Jet(e);
  },
  log(a) {
    const A = a.c, N = a.order, l = new Array(N + 1);
    l[0] = Math.log(A[0]);
    for (let k = 1; k <= N; k++) { let s = 0; for (let i = 1; i < k; i++) s += i * l[i] * A[k - i]; l[k] = (A[k] - s / k) / A[0]; }
    return new Jet(l);
  },
  sincos(a) {
    const A = a.c, N = a.order, s = new Array(N + 1), c = new Array(N + 1);
    s[0] = Math.sin(A[0]); c[0] = Math.cos(A[0]);
    for (let k = 1; k <= N; k++) {
      let ss = 0, cc = 0;
      for (let i = 1; i <= k; i++) { ss += i * A[i] * c[k - i]; cc += i * A[i] * s[k - i]; }
      s[k] = ss / k; c[k] = -cc / k;
    }
    return [new Jet(s), new Jet(c)];
  },
  sqrt(a) {
    const A = a.c, N = a.order, r = new Array(N + 1);
    r[0] = Math.sqrt(A[0]);
    for (let k = 1; k <= N; k++) { let s = A[k]; for (let i = 1; i < k; i++) s -= r[i] * r[k - i]; r[k] = s / (2 * r[0]); }
    return new Jet(r);
  },
  // f(u) 를 f'(u) u' 의 적분으로: 역삼각함수처럼 도함수가 대수적인 경우.
  integrate(a, f0, dfOfU) {
    const N = a.order;
    if (N === 0) return new Jet([f0]);
    const du = new Jet(a.c.slice(1).map((v, i) => (i + 1) * v));        // 차수 N-1
    const lower = new Jet(a.c.slice(0, N));                              // 차수 N-1
    const q = J.mul(du, dfOfU(lower));
    const r = new Array(N + 1); r[0] = f0;
    for (let k = 1; k <= N; k++) r[k] = q.c[k - 1] / k;
    return new Jet(r);
  },
  abs(a) {
    const s = Math.sign(a.c[0]);
    if (s === 0) return new Jet(a.c.map((v, k) => (k === 0 ? 0 : NaN)));
    return s > 0 ? a : J.neg(a);
  },
};

// ── 함수 값 ─────────────────────────────────────────────────────────────

export class Fn {
  constructor(arity, impl, name = '') { this.arity = arity; this.impl = impl; this.name = name; }
  call(args) {
    if (args.length !== this.arity)
      throw new ExprError(`${this.name || '함수'}: 인자 ${this.arity}개가 필요한데 ${args.length}개`);
    return this.impl(args);
  }
}

// ── 복소수 ──────────────────────────────────────────────────────────────
// complex 모듈을 import 하면 상수 i 가 생기고, 산술·exp·log·sqrt·sin·cos·abs 가 복소수를 받는다.
// 복소수와 jet(미분)은 섞지 않는다. 분지는 주치(Arg ∈ (−π, π]).

export class Complex {
  constructor(re, im) { this.re = re; this.im = im; }
}
const cx = (v, what) => {
  if (v instanceof Complex) return v;
  if (typeof v === 'number') return new Complex(v, 0);
  throw new ExprError(`${what}: 복소수와 미분(jet)은 섞을 수 없다`);
};
export const C = {
  add: (a, b) => new Complex(a.re + b.re, a.im + b.im),
  sub: (a, b) => new Complex(a.re - b.re, a.im - b.im),
  mul: (a, b) => new Complex(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re),
  div(a, b) {
    const d = b.re * b.re + b.im * b.im;
    return new Complex((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
  },
  abs: (a) => Math.hypot(a.re, a.im),
  arg: (a) => Math.atan2(a.im, a.re),
  exp(a) { const r = Math.exp(a.re); return new Complex(r * Math.cos(a.im), r * Math.sin(a.im)); },
  log: (a) => new Complex(Math.log(Math.hypot(a.re, a.im)), Math.atan2(a.im, a.re)),
  sqrt(a) {
    const r = Math.hypot(a.re, a.im);
    const re = Math.sqrt((r + a.re) / 2), im = Math.sqrt(Math.max(0, (r - a.re) / 2));
    return new Complex(re, a.im < 0 ? -im : im);
  },
  sin: (a) => new Complex(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im)),
  cos: (a) => new Complex(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im)),
  pow(a, b) {
    // 정수 지수는 거듭 곱(z^n 이 정확히 n 번 감도록), 아니면 exp(b log a)
    if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 1e6) {
      let n = Math.abs(b.re), base = a, r = new Complex(1, 0);
      while (n) { if (n & 1) r = C.mul(r, base); base = C.mul(base, base); n = Math.floor(n / 2); }
      return b.re < 0 ? C.div(new Complex(1, 0), r) : r;
    }
    if (a.re === 0 && a.im === 0) return b.re === 0 && b.im === 0 ? new Complex(1, 0) : new Complex(0, 0);
    return C.exp(C.mul(b, C.log(a)));
  },
};
const isC = (a, b) => a instanceof Complex || b instanceof Complex;

// ── 다형 산술 (수 ↔ Jet ↔ 복소수) ─────────────────────────────────────────

function num(v, what) {
  if (v instanceof Fn) throw new ExprError(`${what}: 함수를 수처럼 썼다 (${v.name || '이름 없는 함수'}) — 값을 넣어 부를 것`);
  return v;
}

// 실수만 받는 함수의 인자 검사
function real(v, what) {
  num(v, what);
  if (v instanceof Complex) throw new ExprError(`${what}: 복소수에는 쓸 수 없다`);
  return v;
}

export const ops = {
  add(a, b) {
    num(a, '+'); num(b, '+');
    if (isC(a, b)) return C.add(cx(a, '+'), cx(b, '+'));
    return typeof a === 'number' && typeof b === 'number' ? a + b : J.add(a, b);
  },
  sub(a, b) {
    num(a, '-'); num(b, '-');
    if (isC(a, b)) return C.sub(cx(a, '-'), cx(b, '-'));
    return typeof a === 'number' && typeof b === 'number' ? a - b : J.sub(a, b);
  },
  mul(a, b) {
    num(a, '*'); num(b, '*');
    if (isC(a, b)) return C.mul(cx(a, '*'), cx(b, '*'));
    return typeof a === 'number' && typeof b === 'number' ? a * b : J.mul(a, b);
  },
  div(a, b) {
    num(a, '/'); num(b, '/');
    if (isC(a, b)) return C.div(cx(a, '/'), cx(b, '/'));
    if (typeof a === 'number' && typeof b === 'number') return a / b;
    return J.div(a instanceof Jet ? a : Jet.lift(a, b.order), b);
  },
  neg(a) {
    num(a, '-');
    if (a instanceof Complex) return new Complex(-a.re, -a.im);
    return typeof a === 'number' ? -a : J.neg(a);
  },
  pow(a, b) {
    num(a, '^'); num(b, '^');
    if (isC(a, b)) return C.pow(cx(a, '^'), cx(b, '^'));
    if (typeof a === 'number' && typeof b === 'number') return Math.pow(a, b);
    if (typeof b === 'number') {
      if (Number.isInteger(b) && Math.abs(b) <= 1e6) return J.powInt(a, b);
      return J.powReal(a, b);
    }
    // 지수가 변수: a^b = exp(b log a), a > 0 일 때만 실수
    const A = a instanceof Jet ? a : Jet.lift(a, b.order);
    return J.exp(J.mul(b, J.log(A)));
  },
  // 비교: 참 1, 거짓 0. jet 은 값(0 차 계수)으로 비교한다 — 계단이므로 도함수는 0.
  cmp(op, a, b) {
    num(a, op); num(b, op);
    if (isC(a, b)) {
      if (op !== '==' && op !== '!=') throw new ExprError(`${op}: 복소수는 크기를 비교할 수 없다 (abs · re · im 을 쓸 것)`);
      const p = cx(a, op), q = cx(b, op), eq = p.re === q.re && p.im === q.im;
      return (op === '==') === eq ? 1 : 0;
    }
    const x = a instanceof Jet ? a.c[0] : a, y = b instanceof Jet ? b.c[0] : b;
    switch (op) {
      case '<': return x < y ? 1 : 0;
      case '>': return x > y ? 1 : 0;
      case '<=': return x <= y ? 1 : 0;
      case '>=': return x >= y ? 1 : 0;
      case '==': return x === y ? 1 : 0;
      default: return x !== y ? 1 : 0;
    }
  },
  fact(a) {
    num(a, '!');
    if (a instanceof Jet || a instanceof Complex) throw new ExprError('! 는 실수에만 쓸 수 있다');
    return factorial(a);
  },
};

const FACT = [1];
for (let i = 1; i <= 170; i++) FACT[i] = FACT[i - 1] * i;
export function factorial(n) { return Number.isInteger(n) && n >= 0 && n <= 170 ? FACT[n] : (Number.isInteger(n) && n > 170 ? Infinity : NaN); }

// ── 기본 함수·상수 ──────────────────────────────────────────────────────

function unary(name, f, jet, cf) {
  return new Fn(1, ([a]) => {
    num(a, name);
    if (typeof a === 'number') return f(a);
    if (a instanceof Complex) {
      if (!cf) throw new ExprError(`${name}: 복소수에는 쓸 수 없다`);
      return cf(a);
    }
    return jet(a);
  }, name);
}

export const BUILTINS = {
  sin: unary('sin', Math.sin, (a) => J.sincos(a)[0], C.sin),
  cos: unary('cos', Math.cos, (a) => J.sincos(a)[1], C.cos),
  tan: unary('tan', Math.tan, (a) => { const [s, c] = J.sincos(a); return J.div(s, c); }, (a) => C.div(C.sin(a), C.cos(a))),
  exp: unary('exp', Math.exp, J.exp, C.exp),
  log: unary('log', Math.log, J.log, C.log),
  sqrt: unary('sqrt', Math.sqrt, J.sqrt, C.sqrt),
  abs: unary('abs', Math.abs, J.abs, C.abs),
  atan: unary('atan', Math.atan, (a) => J.integrate(a, Math.atan(a.c[0]), (u) => J.div(Jet.lift(1, u.order), J.add(1, J.mul(u, u))))),
  asin: unary('asin', Math.asin, (a) => J.integrate(a, Math.asin(a.c[0]), (u) => J.powReal(J.sub(1, J.mul(u, u)), -0.5))),
  acos: unary('acos', Math.acos, (a) => J.integrate(a, Math.acos(a.c[0]), (u) => J.neg(J.powReal(J.sub(1, J.mul(u, u)), -0.5)))),
  sinh: unary('sinh', Math.sinh, (a) => J.mul(0.5, J.sub(J.exp(a), J.exp(J.neg(a))))),
  cosh: unary('cosh', Math.cosh, (a) => J.mul(0.5, J.add(J.exp(a), J.exp(J.neg(a))))),
  tanh: unary('tanh', Math.tanh, (a) => { const p = J.exp(a), m = J.exp(J.neg(a)); return J.div(J.sub(p, m), J.add(p, m)); }),
  min: new Fn(2, ([a, b]) => { if (a instanceof Jet || b instanceof Jet) throw new ExprError('min 은 미분할 수 없다'); return Math.min(real(a, 'min'), real(b, 'min')); }, 'min'),
  max: new Fn(2, ([a, b]) => { if (a instanceof Jet || b instanceof Jet) throw new ExprError('max 는 미분할 수 없다'); return Math.max(real(a, 'max'), real(b, 'max')); }, 'max'),
  // 계단 함수: 거의 모든 점에서 도함수 0 이므로 jet 에는 상수 jet 을 준다.
  floor: step('floor', Math.floor),
  ceil: step('ceil', Math.ceil),
  round: step('round', Math.round),
  sign: step('sign', Math.sign),
  // mod(a, b) = a − b·floor(a/b) — b > 0 이면 [0, b) 안의 값 (수학의 나머지, JS 의 % 와 다르다)
  mod: new Fn(2, ([a, b]) => ops.sub(a, ops.mul(b, BUILTINS.floor.call([ops.div(a, b)]))), 'mod'),
  atan2: new Fn(2, ([y, x]) => {
    if (y instanceof Jet || x instanceof Jet) throw new ExprError('atan2 는 미분할 수 없다 — atan(y/x) 를 쓸 것');
    return Math.atan2(real(y, 'atan2'), real(x, 'atan2'));
  }, 'atan2'),
  gcd: new Fn(2, ([a, b]) => {
    if (a instanceof Jet || b instanceof Jet) throw new ExprError('gcd 는 미분할 수 없다');
    real(a, 'gcd'); real(b, 'gcd');
    if (!Number.isInteger(a) || !Number.isInteger(b)) return NaN;
    a = Math.abs(a); b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a;
  }, 'gcd'),
  // 이항계수 C(n, k). 정수 k 에 대해 n 은 실수여도 된다 (n(n−1)…(n−k+1)/k!).
  choose: new Fn(2, ([n, k]) => {
    if (n instanceof Jet || k instanceof Jet) throw new ExprError('choose 는 미분할 수 없다');
    real(n, 'choose'); real(k, 'choose');
    if (!Number.isInteger(k)) return NaN;
    if (k < 0 || (Number.isInteger(n) && n >= 0 && k > n)) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
    return Number.isInteger(n) ? Math.round(r) : r;
  }, 'choose'),
};

function step(name, f) {
  return unary(name, f, (a) => Jet.lift(f(a.c[0]), a.order));
}

// inf 는 칠하기·띠의 끝을 화면 밖까지 보낼 때 쓴다 (그리기가 화면 안으로 자른다).
export const CONSTANTS = { pi: Math.PI, e: Math.E, inf: Infinity };

// 그래프의 자유변수. 스펙 v1 은 x 하나.
export const FREE_VARS = ['x'];

// 식 그대로 받는 기본 형식: if(조건, 참일 때, 거짓일 때) — 조건이 0 이 아니면(참) 둘째, 아니면 셋째.
// 고르지 않은 쪽은 평가하지 않는다 (if(x > 0, log(x), 0) 처럼 정의역을 가를 때).
export const SPECIAL_FORMS = ['if'];

export const RESERVED = new Set([...Object.keys(BUILTINS), ...Object.keys(CONSTANTS), ...FREE_VARS, ...SPECIAL_FORMS]);

// ── 컴파일러 ────────────────────────────────────────────────────────────
//
// scope = { names: Set(환경 이름), funcs: {이름: 모듈 함수}, free: Set(허용 자유변수), used: Set }
// 모듈 함수 항목:
//   { arity, call(args) }                     인자를 평가해서 넘긴다
//   { special: true, compile(argNodes, scope, api) }   인자를 식 그대로 받는다 (sum 처럼 변수를 묶을 때)
// 결과는 env => 값 클로저. env 는 이름 → 값 객체이고, 묶인 변수는 Object.create(env) 로 얹는다.

export function compile(src, scope) {
  const ast = parse(src);
  const text = typeof src === 'string' ? src : String(src);
  const used = new Set();
  const sc = { ...scope, used };
  const run = compileNode(ast, sc, text);
  return { run, usesFree: used, src: text };
}

function compileNode(node, sc, src) {
  const err = (msg) => new ExprError(msg, src, node.pos);
  const api = {
    compile: (n, s = sc) => compileNode(n, s, src),
    error: (msg, n = node) => new ExprError(msg, src, n.pos),
    bind(name, n) {
      if (RESERVED.has(name) || sc.names.has(name) || sc.funcs[name])
        throw new ExprError(`'${name}' 는 이미 쓰는 이름이라 묶을 수 없다`, src, n.pos);
      return { ...sc, names: new Set([...sc.names, name]) };
    },
  };
  switch (node.k) {
    case 'num': { const v = node.v; return () => v; }
    case 'id': {
      const n = node.name;
      if (sc.names.has(n)) return (env) => env[n];
      if (FREE_VARS.includes(n)) {
        if (!sc.free.has(n)) throw err(`여기서는 '${n}' 를 쓸 수 없다 (그래프·함수 정의에서만)`);
        sc.used.add(n);
        return (env) => env[n];
      }
      if (SPECIAL_FORMS.includes(n)) throw err(`'${n}' 는 바로 불러야 한다: ${n}(…)`);
      if (n in CONSTANTS) { const v = CONSTANTS[n]; return () => v; }
      if (n in BUILTINS) { const f = BUILTINS[n]; return () => f; }
      const mf = sc.funcs[n];
      if (mf) {
        if ('value' in mf) { const v = mf.value; return () => v; } // 모듈 상수 (complex 의 i)
        if (mf.special) throw err(`'${n}' 는 바로 불러야 한다: ${n}(…)`);
        const f = new Fn(mf.arity, (args) => mf.call(args), n);
        return () => f;
      }
      const h = sc.hint ? sc.hint(n) : null;
      throw err(`정의되지 않은 이름 '${n}'` + (h ? ` — ${h}` : ''));
    }
    case 'neg': { const a = compileNode(node.a, sc, src); return (env) => ops.neg(a(env)); }
    case 'fact': { const a = compileNode(node.a, sc, src); return (env) => ops.fact(a(env)); }
    case 'cmp': {
      const a = compileNode(node.a, sc, src), b = compileNode(node.b, sc, src), op = node.op;
      return (env) => ops.cmp(op, a(env), b(env));
    }
    case 'bin': {
      const a = compileNode(node.a, sc, src), b = compileNode(node.b, sc, src);
      const f = { '+': ops.add, '-': ops.sub, '*': ops.mul, '/': ops.div, '^': ops.pow }[node.op];
      return (env) => f(a(env), b(env));
    }
    case 'call': {
      if (node.f.k === 'id' && node.f.name === 'if') {
        if (node.args.length !== 3) throw err('if(조건, 참일 때, 거짓일 때) — 인자 세 개');
        const [c, a, b] = node.args.map((n) => compileNode(n, sc, src));
        return (env) => {
          let v = c(env);
          num(v, 'if');
          if (v instanceof Complex) throw new ExprError('if: 조건이 복소수다');
          if (v instanceof Jet) v = v.c[0];
          return v !== 0 && !Number.isNaN(v) ? a(env) : b(env);
        };
      }
      if (node.f.k === 'id' && !sc.names.has(node.f.name)) {
        const mf = sc.funcs[node.f.name];
        if (mf && 'value' in mf) throw err(`'${node.f.name}' 는 함수가 아니라 값이다`);
        if (mf && mf.special) return mf.compile(node.args, sc, api);
        if (mf && mf.arity !== node.args.length)
          throw err(`${node.f.name}: 인자 ${mf.arity}개가 필요한데 ${node.args.length}개`);
        const bf = BUILTINS[node.f.name];
        if (bf && bf.arity !== node.args.length)
          throw err(`${node.f.name}: 인자 ${bf.arity}개가 필요한데 ${node.args.length}개`);
      }
      const f = compileNode(node.f, sc, src);
      const args = node.args.map((a) => compileNode(a, sc, src));
      return (env) => {
        const fv = f(env);
        if (!(fv instanceof Fn)) throw new ExprError('함수가 아닌 값을 불렀다', src, node.pos);
        return fv.call(args.map((a) => a(env)));
      };
    }
  }
  throw err(`알 수 없는 노드 ${node.k}`);
}
