// complex 모듈 — 복소수. import 하면 상수 i 가 생기고 산술·exp·log·sqrt·sin·cos·tan·abs·^ 가
// 복소수를 받는다 (분지는 주치, Arg ∈ (−π, π]).
//   함수: re, im, arg, conj, cis(t) = cos t + i sin t
//   그리기 쪽: 점 자리를 [x, y] 대신 복소수 식 하나로 써도 된다 — point: 'z^2', curve: 'exp(i*t)',
//             segment: [0, z] 처럼 (engine 의 api.point 가 받는다). readout 의 \val 은 a + bi 로 쓴다.
// 복소수와 미분(D)은 섞지 않는다. i 를 import 하면 i 를 다른 이름(for 변수 등)으로 쓸 수 없다.

import { Complex, C, ExprError } from '../expr.js';

const asC = (v, name) => {
  if (v instanceof Complex) return v;
  if (typeof v === 'number') return new Complex(v, 0);
  throw new ExprError(`${name}: 복소수나 실수여야 한다`);
};

export default {
  functions: {
    i: { value: new Complex(0, 1) },
    re: { arity: 1, call: ([z]) => asC(z, 're').re },
    im: { arity: 1, call: ([z]) => asC(z, 'im').im },
    arg: { arity: 1, call: ([z]) => C.arg(asC(z, 'arg')) },
    conj: { arity: 1, call: ([z]) => { const w = asC(z, 'conj'); return new Complex(w.re, -w.im); } },
    cis: {
      arity: 1,
      call: ([t]) => {
        if (typeof t !== 'number') throw new ExprError('cis: 실수여야 한다');
        return new Complex(Math.cos(t), Math.sin(t));
      },
    },
  },
};
