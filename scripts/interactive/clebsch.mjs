// Clebsch 삼차곡면 Σx_i = Σx_i³ = 0 (P^4) 의 실수점과 그 위의 직선 27개. 
// 그림(Del Pezzo surface 글)의 스펙에 적힌 식과 직선이 맞는지 시험(test.mjs)이 이 파일로 대조한다.
//
// 표기는 [대수곡면] Del Pezzo surface 글의 예시 13 과 같다.
//   R_{ab,cd}  x_m = x_a + x_b = x_c + x_d = 0                       15개
//   M_σ        x_i = cos(θ + 2πσ(i)/5), σ 는 ±σ + c 를 빼고 정해진다   12개. σ 의 부호로 나눈 여섯씩이 double six
// 아핀 차트는 2x_3 - x_4 = 2 이다. (X, Y) 는 x_0, x_1, x_2 의 차, Z 는 x_3 + x_4 를 잰 것이라 S_3 의 대칭이 그대로 보인다.

const S2 = Math.SQRT2, S3 = Math.sqrt(3), S6 = Math.sqrt(6);
export const C = 0.75, Z0 = -0.5, BALL = 3.2;

export function toAffine(x) {
  const L = x[3] - x[4] / 2, t = (x[3] + x[4]) / L;
  return [(x[0] - x[1]) / S2 / L, (x[0] + x[1] - 2 * x[2]) / S6 / L, C * (t / S3 - Z0)];
}
export function toProjective([X, Y, Z]) {
  const t = S3 * (Z / C + Z0), m = -t / 3;
  return [m + X / S2 + Y / S6, m - X / S2 + Y / S6, m - (2 * Y) / S6, (t + 2) / 3, (2 * t - 2) / 3];
}
export const F = (X, Y, Z) => toProjective([X, Y, Z]).reduce((s, c) => s + c ** 3, 0);

// 직선마다 P^4 의 두 점
export function lines() {
  const out = [];
  for (let m = 0; m < 5; m++) {
    const [a, ...r] = [0, 1, 2, 3, 4].filter((i) => i !== m);
    for (const b of r) {
      const [c, d] = r.filter((i) => i !== b), u = [0, 0, 0, 0, 0], v = [0, 0, 0, 0, 0];
      u[a] = 1; u[b] = -1; v[c] = 1; v[d] = -1;
      out.push({ name: `R${a}${b},${c}${d}`, kind: 'R', u, v });
    }
  }
  const seen = new Set();
  const perm = (s, rest) => {
    if (rest.length) { rest.forEach((q) => perm([...s, q], rest.filter((w) => w !== q))); return; }
    const key = [0, 1, 2, 3, 4].flatMap((c) => [1, -1].map((e) => s.map((q) => (((e * q + c) % 5) + 5) % 5).join(''))).sort()[0];
    if (seen.has(key)) return;
    seen.add(key);
    let inv = 0;
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (s[i] > s[j]) inv++;
    out.push({ name: `M${s.join('')}`, kind: inv % 2 ? 'odd' : 'even', u: s.map((q) => Math.cos((2 * Math.PI * q) / 5)), v: s.map((q) => Math.sin((2 * Math.PI * q) / 5)) });
  };
  perm([], [0, 1, 2, 3, 4]);
  return out;
}

// 한 좌표가 1, 다른 하나가 -1 이고 나머지가 0 인 점. 셋은 이 차트의 무한원에 있다
export function eckardt() {
  const out = [];
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) {
    const x = [0, 0, 0, 0, 0]; x[a] = 1; x[b] = -1;
    const p = toAffine(x);
    if (p.every(Number.isFinite)) out.push(p);
  }
  return out;
}

// 공 안에 든 선분의 두 끝. 공을 만나지 않으면 null
export function chord({ u, v }, R = BALL) {
  const at = (s) => toAffine(u.map((c, i) => c * Math.cos(s) + v[i] * Math.sin(s)));
  const [p, q] = [0.3, 1.1].map(at), d = q.map((c, i) => c - p[i]), n = Math.hypot(...d), e = d.map((c) => c / n);
  const b = p.reduce((s, c, i) => s + c * e[i], 0), c = p.reduce((s, w) => s + w * w, 0) - R * R, D = b * b - c;
  return D > 0 ? [-1, 1].map((sg) => p.map((w, i) => w + (-b + sg * Math.sqrt(D)) * e[i])) : null;
}
