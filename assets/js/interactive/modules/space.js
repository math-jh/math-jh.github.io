// space 모듈: 손으로 돌려 보는 3차원 그림.
//
//   조작    '(az, el)': { orbit: [az, el] }     그림의 빈 곳을 끌어 돌린다. 값은 처음 각도(도)
//   그리기  surface  매개곡면 [x(u,v), y(u,v), z(u,v)] + over: [[u, 처음, 끝], [v, 처음, 끝]]
//           implicit3  곡면 F(x, y, z) = 0. 그물은 scripts/interactive/mesh.mjs 가 미리 계산해 data 에 채운다
//           curve3 · segment3 · arrow3 · point3 · text3
//
// 좌표는 조작 값이 바뀔 때만 다시 계산하고(아래 cached) 돌리는 동안에는 행렬만 곱한다.
// 항목은 저마다 그리지 않고 장면에 모였다가 finish 에서 함께 그려진다. 서로 가리는 관계는 모두 모아야 정해지기 때문이다.
//   면   깊이 칸(BINS)으로 나누어 먼 칸부터 칠한다. 같은 칸 같은 색은 path 하나로 합쳐 요소 수를 줄인다
//   선   면을 성긴 깊이 버퍼에 그려 두고 표본마다 견주어, 가려진 부분은 옅은 실선으로 그린다
// 정사영이라 화면 단위는 view 의 좌표 단위와 같다 (view.aspect 는 1 이어야 한다).

import { STYLE, DASH } from '../engine.js';

const LINE = "fill='none' stroke-linejoin='round' stroke-linecap='round' vector-effect='non-scaling-stroke'";
const WIDTH = 1.4;
const BINS = 16; // 깊이 칸 수
const TOLERANCE = 0.004; // 가림을 따질 때 봐주는 깊이 차 (그림 폭에 대한 비). 스펙의 tolerance 로 바꾼다
const cellOf = (tol) => Math.min(3, Math.max(0.75, 375 * tol)); // 깊이 버퍼 한 칸 (viewBox 단위). 덜 봐줄수록 촘촘하게
// 면의 색: 옆으로 누운 자리일수록 진하다. 팔레트(_diagram-colors.scss)에 있는 배경 섞은 색만 쓴다
const SHADE = {
  accent: ['#f6f1e7', '#f2e9dc', '#ede2d0', '#e4d4b9', '#dbc5a1'],
  accent2: ['#e4dcd1', '#ded4c7', '#dacebf', '#d3c4b3'],
};
const r1 = (v) => Math.round(v * 10) / 10;

// 꺾은선의 path 자료. 상대좌표로 적어 길이를 줄인다 (반올림한 자리에서 재므로 오차가 쌓이지 않는다)
function polyline(ps) {
  let x = Math.round(ps[0][0] * 10), y = Math.round(ps[0][1] * 10), d = `M${x / 10} ${y / 10}l`;
  for (let i = 1; i < ps.length; i++) {
    const p = Math.round(ps[i][0] * 10), q = Math.round(ps[i][1] * 10), dy = (q - y) / 10;
    d += `${i > 1 && p >= x ? ' ' : ''}${(p - x) / 10}${dy < 0 ? '' : ' '}${dy}`;
    x = p; y = q;
  }
  return d;
}

// ── 곡면 자료: 꼭짓점 V, 삼각형 T, 꼭짓점의 법선 N, 법선의 부호 맞춤 S, 경계 변 B ──

function surfaceData(V, T) {
  const N = new Float64Array(V.length), edges = new Map();
  for (let t = 0; t < T.length; t += 3) {
    const [a, b, c] = [3 * T[t], 3 * T[t + 1], 3 * T[t + 2]];
    const ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2];
    const vx = V[c] - V[a], vy = V[c + 1] - V[a + 1], vz = V[c + 2] - V[a + 2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (const p of [a, b, c]) {
      // 방향을 줄 수 없는 곡면에서도 상쇄되지 않게 지금까지의 합과 같은 쪽으로 더한다
      const s = N[p] * n[0] + N[p + 1] * n[1] + N[p + 2] * n[2] < 0 ? -1 : 1;
      for (let i = 0; i < 3; i++) N[p + i] += s * n[i];
    }
    for (const [p, q] of [[T[t], T[t + 1]], [T[t + 1], T[t + 2]], [T[t + 2], T[t]]]) {
      const k = p < q ? p * 65536 + q : q * 65536 + p;
      edges.set(k, (edges.get(k) ?? 0) + 1);
    }
  }
  for (let p = 0; p < N.length; p += 3) {
    const l = Math.hypot(N[p], N[p + 1], N[p + 2]) || 1;
    for (let i = 0; i < 3; i++) N[p + i] /= l;
  }
  // 꼭짓점의 법선은 부호까지는 정해지지 않는다. 삼각형마다 첫 꼭짓점의 법선에 나머지를 맞추는 부호를 적어 둔다
  const S = new Int8Array(T.length).fill(1);
  for (let t = 0; t < T.length; t++) {
    const p = 3 * T[t - (t % 3)], q = 3 * T[t];
    if (N[p] * N[q] + N[p + 1] * N[q + 1] + N[p + 2] * N[q + 2] < 0) S[t] = -1;
  }
  const B = [];
  for (const [k, n] of edges) if (n === 1) B.push(Math.floor(k / 65536), k % 65536);
  return { V, T, N, S, B, L: chains(B) };
}

// 경계 변들을 이어 꼭짓점 번호의 열로 만든다. 옅은 선이 변마다 끊겨 이음매가 짙어지지 않게
function chains(B) {
  const next = new Map(), out = [];
  const add = (p, q) => { if (next.has(p)) next.get(p).push(q); else next.set(p, [q]); };
  for (let e = 0; e < B.length; e += 2) { add(B[e], B[e + 1]); add(B[e + 1], B[e]); }
  for (const [start, to] of next) while (to.length) {
    const line = [start];
    for (let p = start; next.get(p).length;) {
      const q = next.get(p).pop(), back = next.get(q);
      back.splice(back.indexOf(p), 1);
      line.push(q);
      p = q;
    }
    out.push(line);
  }
  return out;
}

// 격자 표본 → 삼각형. 겹치는 꼭짓점(원기둥의 이음매, 구의 극)은 하나로 모은다.
function gridSurface(f, nu, nv) {
  const id = new Map(), V = [], at = [], T = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const p = f(i / nu, j / nv);
    if (!p.every(Number.isFinite)) { at.push(-1); continue; }
    // 반올림의 경계에 걸린 점도 짝을 찾게 양쪽 칸을 다 본다
    let keys = [''];
    for (const c of p) {
      const lo = Math.round(c * 1e6 - 0.1), hi = Math.round(c * 1e6 + 0.1);
      keys = keys.flatMap((k) => (lo === hi ? [`${k},${lo}`] : [`${k},${lo}`, `${k},${hi}`]));
    }
    let n = keys.map((k) => id.get(k)).find((k) => k !== undefined);
    if (n === undefined) { n = V.length / 3; V.push(...p); }
    for (const k of keys) if (!id.has(k)) id.set(k, n);
    at.push(n);
  }
  const tri = (a, b, c) => { if (a >= 0 && b >= 0 && c >= 0 && a !== b && b !== c && c !== a) T.push(a, b, c); };
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = at[j * (nu + 1) + i], b = at[j * (nu + 1) + i + 1], c = at[(j + 1) * (nu + 1) + i], d = at[(j + 1) * (nu + 1) + i + 1];
    tri(a, b, d); tri(a, d, c);
  }
  return surfaceData(V, T);
}

// 압축 글자열: '꼭짓점 수 반지름 글자들'. 수 하나가 base64 글자 둘(0–4095)이다.
// 좌표는 [-R, R] 을 4095 칸으로 나눈 것, 삼각형의 꼭짓점 번호는 지금까지 나온 가장 큰 번호 + 1 에서 뺀 값.
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
export function packMesh(V, T, R) {
  const two = (n) => DIGITS[n >> 6] + DIGITS[n & 63];
  let s = '', top = 0;
  for (const c of V) s += two(Math.min(4095, Math.max(0, Math.round(((c / R + 1) / 2) * 4095))));
  for (const i of T) { s += two(top - i); if (i === top) top++; }
  return `${V.length / 3} ${R} ${s}`;
}
export function unpackMesh(text) {
  const m = /^(\d+) ([\d.]+) ([A-Za-z0-9+/]+)$/.exec(text.trim());
  if (!m || m[3].length % 6) return null;
  const n = Number(m[1]), R = Number(m[2]), code = new Map([...DIGITS].map((c, i) => [c, i]));
  const num = (k) => code.get(m[3][2 * k]) * 64 + code.get(m[3][2 * k + 1]);
  const V = new Float64Array(3 * n), T = [];
  for (let k = 0; k < 3 * n; k++) V[k] = ((2 * num(k)) / 4095 - 1) * R;
  let top = 0;
  for (let k = 3 * n; k < m[3].length / 2; k++) { const i = top - num(k); if (i < 0 || i >= n) return null; if (i === top) top++; T.push(i); }
  return { V, T };
}

// ── 장면 ───────────────────────────────────────────────────────────────

// 한 번 그리는 동안의 장면. ctx.labels 는 그릴 때마다 새로 생기고 모든 항목이 함께 쓰는 목록이라 열쇠로 삼는다.
const scenes = new WeakMap();
function sceneOf(ctx) {
  let s = scenes.get(ctx.labels);
  if (!s) scenes.set(ctx.labels, (s = { surfaces: [], sheets: [], curves: [], points: [], texts: [] }));
  return s;
}

function camera(ctx, shared) {
  const [az, el] = shared.orbit ? shared.orbit.map((n) => (ctx.env[n] * Math.PI) / 180) : [0.5, 0.35];
  const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
  const k = ctx.sx(1) - ctx.sx(0), X0 = ctx.sx(0), Y0 = ctx.sy(0);
  // 화면의 오른쪽, 위, 보는 이 쪽. 셋 다 view 의 단위
  const M = [ca, -sa, 0, sa * se, ca * se, ce, -sa * ce, -ca * ce, se];
  return {
    M, k, X0, Y0,
    screen: ([x, y, z], s) => [X0 + k * (M[0] * x + M[1] * y + s[0]), Y0 - k * (M[3] * x + M[4] * y + M[5] * z + s[1]), k * (M[6] * x + M[7] * y + M[8] * z)],
  };
}

const LIFT = 0.05; // gap 이 있는 그림에서 화살표를 앞으로 당기는 깊이 (그림 폭의 비). 제가 나온 곡선의 gap 이 뿌리를 끊지 않게
const TIP = 16; // 화살촉의 길이 (viewBox 단위)
const HIDDEN = "stroke-opacity='0.3'"; // 가려진 부분: 같은 색의 옅은 실선

function finish(ctx, shared) {
  const S = scenes.get(ctx.labels);
  if (!S) return '';
  scenes.delete(ctx.labels);
  const cam = camera(ctx, shared), out = [];

  // 면: 돌린 꼭짓점과 법선
  let near = -Infinity, far = Infinity;
  const surfaces = S.surfaces.map(({ data, shift, style }) => {
    const { V, N } = data, n = V.length / 3;
    const X = new Float32Array(n), Y = new Float32Array(n), Z = new Float32Array(n), G = new Float32Array(n);
    const { M, k } = cam, x0 = cam.X0 + k * shift[0], y0 = cam.Y0 - k * shift[1];
    for (let i = 0, q = 0; i < n; i++, q += 3) {
      const x = V[q], y = V[q + 1], z = V[q + 2];
      X[i] = x0 + k * (M[0] * x + M[1] * y);
      Y[i] = y0 - k * (M[3] * x + M[4] * y + M[5] * z);
      Z[i] = k * (M[6] * x + M[7] * y + M[8] * z);
      G[i] = M[6] * N[q] + M[7] * N[q + 1] + M[8] * N[q + 2];
      if (Z[i] > near) near = Z[i];
      if (Z[i] < far) far = Z[i];
    }
    return { data, style, X, Y, Z, G };
  });

  let hides = () => false;
  if (surfaces.length) {
    const tol = shared.tolerance ?? TOLERANCE, cell = cellOf(tol);
    const bw = Math.ceil(ctx.W / cell) + 1, bh = Math.ceil(ctx.H / cell) + 1;
    const buf = new Float32Array(bw * bh).fill(-Infinity);
    for (const { data: { T }, X, Y, Z } of surfaces) for (let t = 0; t < T.length; t += 3) fillDepth(buf, bw, bh, X, Y, Z, T[t], T[t + 1], T[t + 2], cell);
    // 면 위의 선은 면과 깊이가 같다. 둘레 칸이 모두 더 앞에 있을 때만 가려진 것으로 본다
    const bias = tol * ctx.W;
    hides = (x, y, z) => {
      const i = Math.round(x / cell), j = Math.round(y / cell);
      if (i < 1 || j < 1 || i >= bw - 1 || j >= bh - 1) return false;
      for (let q = j - 1; q <= j + 1; q++) for (let p = i - 1; p <= i + 1; p++) if (!(buf[q * bw + p] > z + bias)) return false;
      return true;
    };

    const layers = new Map(); // 깊이 칸 × 색 → path 자료
    const rim = [];
    surfaces.forEach(({ data: { T }, style, X, Y, Z, G }) => {
      const tones = SHADE[style], hid = X.map((x, i) => (hides(x, Y[i], Z[i]) ? 1 : 0));
      const half = (p, q) => hides((X[p] + X[q]) / 2, (Y[p] + Y[q]) / 2, (Z[p] + Z[q]) / 2);
      for (let t = 0; t < T.length; t += 3) {
        let a = T[t], b = T[t + 1];
        const c = T[t + 2];
        // 통째로 가려진 삼각형은 내지 않는다 (꼭짓점과 변의 가운데를 본다)
        if (hid[a] && hid[b] && hid[c] && half(a, b) && half(b, c) && half(c, a)) continue;
        const area = (X[b] - X[a]) * (Y[c] - Y[a]) - (X[c] - X[a]) * (Y[b] - Y[a]);
        if (area < 0) { const s = a; a = b; b = s; } // 한 path 안에서 감는 방향을 맞춘다 (겹친 곳이 비지 않게)
        const bin = Math.min(BINS - 1, Math.floor((((Z[a] + Z[b] + Z[c]) / 3 - far) / (near - far || 1)) * BINS));
        // 명암의 단계가 바뀌는 자리에서 삼각형을 나눈다. 단계의 경계가 그물의 모양을 드러내지 않게
        const g = [a, b, c].map((i) => (1 - Math.abs(G[i])) * tones.length);
        const lo = Math.min(tones.length - 1, Math.floor(Math.min(...g))), hi = Math.min(tones.length - 1, Math.floor(Math.max(...g)));
        for (let tone = lo; tone <= hi; tone++) {
          let poly = [[X[a], Y[a], g[0]], [X[b], Y[b], g[1]], [X[c], Y[c], g[2]]];
          if (tone > lo) poly = cutPoly(poly, tone, 1);
          if (tone < hi) poly = cutPoly(poly, tone + 1, -1);
          if (poly.length < 3) continue;
          const key = bin * 8 + tone + (style === 'accent2' ? 4096 : 0);
          let L = layers.get(key);
          if (!L) layers.set(key, (L = { bin, fill: tones[tone], next: new Map() }));
          addPoly(L.next, poly);
        }
      }
    });
    for (const L of [...layers.values()].sort((p, q) => p.bin - q.bin))
      out.push(`<path d='${outline(L.next)}' fill='${L.fill}' stroke='${L.fill}' stroke-width='0.8' stroke-linejoin='round'/>`);

    // 곡면의 테두리: 경계 변과, 법선이 보는 방향에 수직인 자리(윤곽)
    // 뒤로 간 경계는 가려진 선처럼 옅은 실선으로 남기고, 뒤로 간 윤곽은 그리지 않는다
    surfaces.forEach(({ data: { T, S: sign, B, L }, style, X, Y, Z, G }) => {
      let d = '', veil = '';
      for (const line of L) {
        let run = [];
        const flush = () => { if (run.length > 1) veil += polyline(run); run = []; };
        for (let i = 1; i < line.length; i++) {
          const p = line[i - 1], q = line[i];
          if (!hides((X[p] + X[q]) / 2, (Y[p] + Y[q]) / 2, (Z[p] + Z[q]) / 2)) { flush(); continue; }
          if (!run.length) run.push([X[p], Y[p]]);
          run.push([X[q], Y[q]]);
        }
        flush();
      }
      if (veil) rim.push(`<path d='${veil}' stroke='${STYLE[style]}' stroke-width='1' ${LINE} ${HIDDEN}/>`);
      const seg = (x1, y1, z1, x2, y2, z2) => {
        if (!hides((x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2)) d += `M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`;
      };
      for (let e = 0; e < B.length; e += 2) seg(X[B[e]], Y[B[e]], Z[B[e]], X[B[e + 1]], Y[B[e + 1]], Z[B[e + 1]]);
      for (let t = 0; t < T.length; t += 3) {
        const hit = [];
        for (let e = 0; e < 3; e++) {
          const f = (e + 1) % 3, p = T[t + e], q = T[t + f], gp = sign[t + e] * G[p], gq = sign[t + f] * G[q];
          if (gp > 0 !== gq > 0) {
            const s = gp / (gp - gq);
            hit.push(X[p] + s * (X[q] - X[p]), Y[p] + s * (Y[q] - Y[p]), Z[p] + s * (Z[q] - Z[p]));
          }
        }
        if (hit.length === 6) seg(...hit);
      }
      if (d) rim.push(`<path d='${d}' stroke='${STYLE[style]}' stroke-width='1' ${LINE}/>`);
    });
    out.push(...rim);
  }

  // 반투명한 면: 다른 것을 가리지 않는다. 불투명한 면에 가려진 쪽은 더 옅게 칠한다
  for (const { data: { P, nu, nv }, shift, style, opacity } of S.sheets) {
    const Q = P.map((p) => (p ? cam.screen(p, shift) : null)), seen = Q.map((q) => q && !hides(...q));
    const parts = [new Map(), new Map()]; // 가려진 쪽, 보이는 쪽
    // 앞뒤가 바뀌는 자리는 변마다 한 번만 찾는다 (이웃한 칸의 조각이 꼭 맞물리게)
    const cuts = new Map(), cut = (a, b) => {
      if (a > b) [a, b] = [b, a];
      const key = a * Q.length + b;
      if (!cuts.has(key)) {
        let s = Q[a], t = Q[b];
        for (let i = 0; i < 6; i++) { const m = s.map((c, j) => (c + t[j]) / 2); if (!hides(...m) === seen[a]) s = m; else t = m; }
        cuts.set(key, s);
      }
      return cuts.get(key);
    };
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const c = [j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i];
      if (c.some((k) => !Q[k])) continue;
      const area = c.reduce((s, k, e) => { const l = c[(e + 1) % 4]; return s + Q[k][0] * Q[l][1] - Q[l][0] * Q[k][1]; }, 0);
      if (area < 0) c.reverse();
      for (const side of [0, 1]) {
        const poly = [];
        c.forEach((k, e) => {
          const l = c[(e + 1) % 4];
          if (seen[k] === !!side) poly.push(Q[k]);
          if (seen[k] !== seen[l]) poly.push(cut(k, l));
        });
        if (poly.length > 2) addPoly(parts[side], poly);
      }
    }
    parts.forEach((next, side) => { const d = outline(next); if (d) out.push(`<path d='${d}' fill='${ctx.fill(style)}' fill-opacity='${side ? opacity : opacity * 0.3}'/>`); });
  }

  // 선: 보이는 구간과 가려진 구간으로 나눈다
  const back = [], front = [], gapped = new Map(), woven = S.curves.some((c) => c.gap);
  const layer = (z) => { const i = Math.round(z / (ctx.W / 80)); if (!gapped.has(i)) gapped.set(i, new Map()); return gapped.get(i); };
  for (const c of S.curves) {
    const P = c.data.map((p) => (p ? cam.screen(p, c.shift) : null));
    const color = `stroke='${ctx.color(c.style)}' stroke-width='${c.width}'`;
    if (c.tip && P.length) {
      // 화살촉: 화면에서 뒤가 파인 꼴(stealth). 보는 쪽으로 누워 짧아지면 촉도 함께 줄고, 자루는 파인 자리에서 끝난다
      const A = P[0], B = P[P.length - 1], dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy);
      if (len < 0.5) continue;
      const s = Math.min(TIP, len), ux = (dx / len) * s, uy = (dy / len) * s, hid = hides(...B);
      const at = (back, side) => `${r1(B[0] - back * ux - side * uy)} ${r1(B[1] - back * uy + side * ux)}`;
      if (!hid || c.hidden) {
        const head = `<path d='M${at(0, 0)}L${at(1, 0.4)}L${at(0.72, 0)}L${at(1, -0.4)}Z' fill='${ctx.fill(c.style)}'${hid ? " fill-opacity='0.3'" : ''}/>`;
        if (woven && !hid) layer(B[2] + LIFT * ctx.W).set(head, { head }); else (hid ? back : front).push(head);
      }
      const k = 1 - (0.75 * s) / len;
      P.forEach((p, i) => { P[i] = p.map((v, j) => A[j] + k * (v - A[j])); });
    }
    const runs = [];
    for (let i = 1; i < P.length; i++) {
      const p = P[i - 1], q = P[i];
      if (!p || !q) continue;
      const hid = hides((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2);
      const last = runs[runs.length - 1];
      if (last && last.hid === hid && last.to === i - 1) last.to = i; else runs.push({ hid, from: i - 1, to: i });
    }
    const path = (from, to) => polyline(P.slice(from, to + 1));
    for (const r of runs) {
      if (r.hid) { if (c.hidden) back.push(`<path d='${path(r.from, r.to)}' ${color} ${LINE} ${HIDDEN}/>`); continue; }
      if (!c.gap && !(c.tip && woven)) { front.push(`<path d='${path(r.from, r.to)}' ${color} ${LINE}${c.dash}/>`); continue; }
      // gap: 토막을 깊이 칸에 넣고, 칸마다 배경색 굵은 선을 먼저 깔아 뒤의 선을 끊는다
      for (let i = r.from; i < r.to; i += 3) {
        const j = Math.min(r.to, i + 3), at = layer(P[(i + j) >> 1][2] + (c.tip ? LIFT * ctx.W : 0));
        const key = `${color}|${c.gap}`;
        const g = at.get(key) ?? { color, w: c.gap && c.width + 2 * c.gap, d: '' };
        g.d += path(i, j);
        at.set(key, g);
      }
    }
  }
  out.push(...back, ...front);
  for (const z of [...gapped.keys()].sort((p, q) => p - q)) {
    const gs = [...gapped.get(z).values()];
    for (const g of gs) if (g.w) out.push(`<path d='${g.d}' fill='none' stroke='#fff' stroke-width='${g.w}' vector-effect='non-scaling-stroke'/>`);
    for (const g of gs) out.push(g.head ?? `<path d='${g.d}' ${g.color} ${LINE}/>`);
  }

  for (const p of S.points) {
    const [x, y, z] = cam.screen(p.at, p.shift);
    out.push(`<circle cx='${r1(x)}' cy='${r1(y)}' r='${p.size}' fill='${ctx.fill(p.style)}'${hides(x, y, z) ? " fill-opacity='0.35'" : ''}/>`);
  }
  for (const t of S.texts) {
    const [x, y] = cam.screen(t.at, t.shift);
    if (x >= -1 && x <= ctx.W + 1 && y >= -1 && y <= ctx.H + 1) ctx.labels.push({ x: r1(x), y: r1(y), tex: t.tex, pos: t.pos, style: t.style ?? 'ink' });
  }
  return out.join('');
}

// 같은 색 조각들의 합집합: 마주 보는 두 변은 상쇄하고 남은 변을 이어 테두리만 낸다.
// next 는 점 → 그 점에서 나가는 변의 끝점들. 점은 0.1 단위로 반올림한 좌표를 수 하나로 묶은 것이다
const SHIFT = 32768;
function addPoly(next, poly) {
  const ids = poly.map((p) => (Math.round(p[0] * 10) + SHIFT) * 65536 + Math.round(p[1] * 10) + SHIFT);
  ids.forEach((a, i) => {
    const b = ids[(i + 1) % ids.length];
    if (a === b) return;
    const back = next.get(b), k = back ? back.indexOf(a) : -1;
    if (k >= 0) { back.splice(k, 1); return; }
    const to = next.get(a);
    if (to) to.push(b); else next.set(a, [b]);
  });
}
function outline(next) {
  let d = '';
  for (const [start, to] of next) while (to.length) {
    const loop = [];
    let p = start;
    do { loop.push([(Math.floor(p / 65536) - SHIFT) / 10, ((p % 65536) - SHIFT) / 10]); p = next.get(p).pop(); } while (p !== start);
    d += `${polyline(loop)}z`;
  }
  return d;
}

// 볼록다각형에서 셋째 값이 v 보다 큰(sgn = 1) 또는 작은(-1) 쪽만 남긴다
function cutPoly(poly, v, sgn) {
  const out = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], a = sgn * (p[2] - v), b = sgn * (q[2] - v);
    if (a >= 0) out.push(p);
    if (a * b < 0) { const s = a / (a - b); out.push(p.map((c, k) => c + s * (q[k] - c))); }
  });
  return out;
}

// 삼각형을 깊이 버퍼에 그린다 (칸의 중심이 안에 든 자리만, 보는 이에게 가까운 값을 남긴다)
function fillDepth(buf, bw, bh, X, Y, Z, a, b, c, cell) {
  const ax = X[a] / cell, ay = Y[a] / cell, bx = X[b] / cell, by = Y[b] / cell, cx = X[c] / cell, cy = Y[c] / cell;
  const det = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
  if (Math.abs(det) < 1e-9) return;
  const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))), x1 = Math.min(bw - 1, Math.floor(Math.max(ax, bx, cx)));
  const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy))), y1 = Math.min(bh - 1, Math.floor(Math.max(ay, by, cy)));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const s = ((x - ax) * (cy - ay) - (cx - ax) * (y - ay)) / det, t = ((bx - ax) * (y - ay) - (x - ax) * (by - ay)) / det;
    if (s < 0 || t < 0 || s + t > 1) continue;
    const z = Z[a] + s * (Z[b] - Z[a]) + t * (Z[c] - Z[a]), k = y * bw + x;
    if (z > buf[k]) buf[k] = z;
  }
}

// ── 항목 ───────────────────────────────────────────────────────────────

const swatch = (item, { W, h }) => `<path d='M2 ${h / 2}H${W - 2}' stroke='${STYLE[item.style ?? 'ink']}' stroke-width='${item.width ?? WIDTH}' ${LINE}${DASH[item.stroke ?? 'solid']}/>`;
const surfaceSwatch = (item, { W, h }) => `<rect x='3' y='1.5' width='${W - 6}' height='${h - 3}' fill='${SHADE[item.style ?? 'accent'][2]}' stroke='${STYLE[item.style ?? 'accent']}' stroke-width='1' vector-effect='non-scaling-stroke'/>`;

function number(item, key, dflt, api, max) {
  const v = item[key] ?? dflt;
  if (typeof v !== 'number' || v < 0 || v > max) api.fail(`${key} 는 0–${max} 의 수`);
  return v;
}

// shift: [오른쪽, 위] — 항목을 화면에서 옮긴다. 두 물체를 나란히 두고 함께 돌릴 때
function shiftOf(item, api) {
  const s = item.shift ?? [0, 0];
  if (!Array.isArray(s) || s.length !== 2 || !s.every(Number.isFinite)) api.fail('shift: [오른쪽, 위] 수 두 개');
  return s;
}

function point3(spec, sub, api, bound = []) {
  if (!Array.isArray(spec) || spec.length !== 3 || spec.some(Array.isArray)) api.fail(`${sub}: [x 식, y 식, z 식]`);
  const c = spec.map((t, i) => api.expr(t, `${sub}[${i}]`, [], bound));
  return (env) => c.map((e) => { const v = e.run(env); if (typeof v !== 'number') api.fail(`${sub}: 값이 수가 아니다`); return v; });
}

// 항목 공통: 좌표는 돌리는 각도를 뺀 조작 값이 그대로면 다시 계산하지 않는다 (for 의 변수마다 하나씩 갖는다)
function cached(item, api, make) {
  if (item.clip != null) api.fail('3차원 항목에는 clip 을 쓸 수 없다');
  const vars = item.for == null ? [] : (Array.isArray(item.for[0]) ? item.for : [item.for]).map((r) => r[0]);
  const { params } = api.shared;
  let state = null, store = new Map();
  return (env) => {
    const now = params.map((p) => (p.kind === 'orbit' ? '' : env[p.name])).join();
    if (now !== state) { state = now; store = new Map(); }
    const key = vars.map((v) => env[v]).join();
    if (!store.has(key)) store.set(key, make(env));
    return store.get(key);
  };
}

function surfaceItem(item, api, make) {
  const style = item.style ?? 'accent';
  if (!SHADE[style]) api.fail(`곡면의 style 은 ${Object.keys(SHADE).join(' · ')}`);
  const data = cached(item, api, make), shift = shiftOf(item, api);
  return (ctx) => { sceneOf(ctx).surfaces.push({ data: data(ctx.env), shift, style }); return ''; };
}

const CURVE_OPTIONS = ['width', 'gap', 'hidden', 'shift'];
function curveItem(item, api, make) {
  const width = number(item, 'width', WIDTH, api, 12), gap = number(item, 'gap', 0, api, 12), shift = shiftOf(item, api);
  if (item.hidden != null && item.hidden !== 'none') api.fail('hidden 은 none (가려진 부분을 그리지 않는다)');
  const data = cached(item, api, make), rest = { style: item.style, width, gap, shift, dash: api.dash, hidden: item.hidden == null, tip: item.arrow3 != null };
  return (ctx) => { for (const d of data(ctx.env)) sceneOf(ctx).curves.push({ data: d, ...rest }); return ''; };
}

// 선분의 목록. 가려지는 자리를 찾느라 잘게 나눈다
function segments(item, api, kind) {
  const v = item[kind], n = 48;
  if (!Array.isArray(v) || !Array.isArray(v[0])) api.fail(`${kind}: [[x, y, z], [x, y, z]] 또는 그런 쌍의 목록`);
  const list = (Array.isArray(v[0][0]) ? v : [v]).map((s, i) => {
    if (!Array.isArray(s) || s.length !== 2) api.fail(`${kind}[${i}]: 점 두 개`);
    return s.map((q, j) => point3(q, `${kind}[${i}][${j}]`, api));
  });
  return curveItem(item, api, (env) => list.map(([P, Q]) => {
    const p = P(env), q = Q(env);
    if (![...p, ...q].every(Number.isFinite)) return [];
    return Array.from({ length: n + 1 }, (_, i) => p.map((c, j) => c + ((q[j] - c) * i) / n));
  }));
}

export default {
  finish,
  params: {
    // '(az, el)': { orbit: [az, el] } — 도 단위. az 는 z 축 둘레로 돌린 각, el 은 내려다보는 각
    orbit: {
      compile(p, { pairKey, where, fail, checkKeys, claim, scalar, shared }) {
        checkKeys(p, ['orbit', 'tolerance'], where);
        if (p.tolerance != null && !(typeof p.tolerance === 'number' && p.tolerance >= 0.0005 && p.tolerance <= 0.02)) fail(where, 'tolerance: 0.0005 ~ 0.02 의 수');
        if (p.tolerance != null) shared.tolerance = p.tolerance;
        if (!pairKey) fail(where, `orbit 은 이름 둘을 '(az, el)' 꼴의 키로 쓴다`);
        if (shared.orbit) fail(where, 'orbit 은 그림에 하나만 둔다');
        if (!Array.isArray(p.orbit) || p.orbit.length !== 2) fail(where, 'orbit: [az, el] (도)');
        const names = [pairKey[1], pairKey[2]];
        names.forEach((n, i) => { claim(n, where); scalar(n, `${where}(${n})`, 'orbit', i ? [-90, 90] : [-180, 180], 0, p.orbit[i]); });
        shared.orbit = names;
      },
    },
  },
  draw: {
    // surface: [x(u,v), y(u,v), z(u,v)], over: [[u, 처음, 끝], [v, 처음, 끝]], grid: [u 칸 수, v 칸 수] (기본 [48, 16])
    surface: {
      options: ['over', 'grid', 'opacity', 'shift'],
      swatch: surfaceSwatch,
      compile(item, api) {
        if (!Array.isArray(item.over) || item.over.length !== 2) api.fail('over: [[u, 처음, 끝], [v, 처음, 끝]]');
        const [U, V] = item.over.map((r, i) => api.range(r, `over[${i}]`));
        const grid = item.grid ?? [48, 16];
        if (!Array.isArray(grid) || grid.length !== 2 || !grid.every((g) => Number.isInteger(g) && g > 0) || grid[0] * grid[1] > 6000) api.fail('grid: [u 칸 수, v 칸 수] (곱이 6000 이하)');
        const P = point3(item.surface, 'surface', api, [U.name, V.name]);
        if (item.opacity != null) {
          // opacity: 반투명한 면. 격자의 점만 두고 가려진 자리는 그릴 때 나눈다
          const opacity = number(item, 'opacity', 0.16, api, 1), shift = shiftOf(item, api), [nu, nv] = grid;
          const data = cached(item, api, (env) => {
            const [u0, u1, v0, v1] = [U.from, U.to, V.from, V.to].map((c) => c.run(env)), e = Object.create(env), at = [];
            for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
              e[U.name] = u0 + (i / nu) * (u1 - u0); e[V.name] = v0 + (j / nv) * (v1 - v0);
              const p = P(e); at.push(p.every(Number.isFinite) ? p : null);
            }
            return { P: at, nu, nv };
          });
          return (ctx) => { sceneOf(ctx).sheets.push({ data: data(ctx.env), shift, style: item.style, opacity }); return ''; };
        }
        return surfaceItem(item, api, (env) => {
          const [u0, u1, v0, v1] = [U.from, U.to, V.from, V.to].map((c) => c.run(env)), e = Object.create(env);
          return gridSurface((s, t) => { e[U.name] = u0 + s * (u1 - u0); e[V.name] = v0 + t * (v1 - v0); return P(e); }, ...grid);
        });
      },
    },
    // implicit3: 'F(x, y, z)', ball: R, grid: n, data: '…' — 곡면 F = 0 을 반지름 R 의 공으로 자른 것.
    // 브라우저는 data(packMesh 형식)만 그린다. 식과 맞는지는 test.mjs 가 본다
    implicit3: {
      options: ['ball', 'grid', 'data', 'shift'],
      swatch: surfaceSwatch,
      compile(item, api) {
        const m = typeof item.data === 'string' ? unpackMesh(item.data) : null;
        if (!m) api.fail('implicit3: data 가 없거나 깨졌다. node scripts/interactive/mesh.mjs <이름> 으로 채운다');
        const data = surfaceData(m.V, m.T);
        return surfaceItem(item, api, () => data);
      },
    },
    // curve3: [x(t), y(t), z(t)], over: [t, 처음, 끝], samples (기본 96)
    curve3: {
      options: ['over', 'samples', ...CURVE_OPTIONS],
      swatch,
      compile(item, api) {
        const r = api.range(item.over), n = item.samples ?? 96;
        if (!Number.isInteger(n) || n < 1 || n > 2000) api.fail('samples 는 1–2000 의 정수');
        const P = point3(item.curve3, 'curve3', api, [r.name]);
        return curveItem(item, api, (env) => {
          const a = r.from.run(env), b = r.to.run(env), e = Object.create(env), pts = [];
          for (let i = 0; i <= n; i++) { e[r.name] = a + ((b - a) * i) / n; const p = P(e); pts.push(p.every(Number.isFinite) ? p : null); }
          return [pts];
        });
      },
    },
    // segment3: [[x, y, z], [x, y, z]] 또는 그런 쌍의 목록. arrow3 은 같은 꼴에 끝점 화살촉
    segment3: { options: CURVE_OPTIONS, swatch, compile: (item, api) => segments(item, api, 'segment3') },
    arrow3: {
      options: CURVE_OPTIONS.filter((k) => k !== 'gap'),
      swatch: (item, { W, h }) => `<path d='M2 ${h / 2}H${W - 7}' stroke='${STYLE[item.style ?? 'ink']}' stroke-width='${item.width ?? WIDTH}' ${LINE}/><path d='M${W - 1} ${h / 2}l-9 -3.6l2.5 3.6l-2.5 3.6z' fill='${item.style && item.style !== 'ink' ? STYLE[item.style] : 'currentColor'}'/>`,
      compile: (item, api) => segments(item, api, 'arrow3'),
    },
    // point3: [x, y, z], size (반지름, viewBox 단위)
    point3: {
      options: ['size', 'shift'],
      swatch: (item, { W, h }) => `<circle cx='${W / 2}' cy='${h / 2}' r='3.5' fill='${item.style && item.style !== 'ink' ? STYLE[item.style] : 'currentColor'}'/>`,
      compile(item, api) {
        const P = point3(item.point3, 'point3', api), size = number(item, 'size', 4.5, api, 40), shift = shiftOf(item, api);
        const at = cached(item, api, P);
        return (ctx) => {
          const p = at(ctx.env);
          if (p.every(Number.isFinite)) sceneOf(ctx).points.push({ at: p, size, shift, style: item.style });
          return '';
        };
      },
    },
    // text3: 'TeX', at: [x, y, z], pos — 글자는 가려지지 않는다
    text3: {
      options: ['at', 'pos', 'shift'],
      compile(item, api) {
        const tex = api.template(item.text3, 'text3'), P = point3(item.at, 'at', api), shift = shiftOf(item, api);
        const pos = item.pos ?? 'center';
        if (!/^(center|left|right|(above|below)( left| right)?)$/.test(pos)) api.fail(`pos '${pos}' 가 없다`);
        const at = cached(item, api, P);
        return (ctx) => {
          const p = at(ctx.env);
          if (p.every(Number.isFinite)) sceneOf(ctx).texts.push({ at: p, tex: tex(ctx.env), pos, shift, style: item.style });
          return '';
        };
      },
    },
  },

  // 브라우저 (core.js 가 부른다): 그림의 빈 곳을 끌어 돌린다. 마우스는 바로 돌리고, 손가락은 한 번 톡 눌러 켠 뒤에만 돌린다 —
  // 켜기 전에는 어느 쪽으로 밀어도 페이지 스크롤이고, 켠 뒤에는 어느 쪽으로 밀어도 회전이다. 다시 톡 누르거나 그림 바깥에 손을 대면 꺼진다.
  mount({ model, state, svg, stage, figure, handleG, frame, set, ko }) {
    const names = model.shared.orbit;
    if (!names) return;
    const [pa, pe] = names.map((n) => model.params.find((p) => p.name === n));
    const say = () => area.setAttribute('aria-valuetext', `${Math.round(state[pa.name])}°, ${Math.round(state[pe.name])}°`);
    const turn = (da, de) => {
      set(pa, ((((state[pa.name] + da + 180) % 360) + 360) % 360) - 180);
      set(pe, state[pe.name] + de);
      say();
    };
    const area = document.createElementNS(svg.namespaceURI, 'rect');
    for (const [k, v] of Object.entries({
      class: 'ix-orbit', width: frame.W, height: frame.H, fill: '#fff', 'fill-opacity': 0, tabindex: 0, role: 'slider',
      'aria-label': ko ? '돌리기' : 'Rotate', 'aria-valuemin': -180, 'aria-valuemax': 180, 'aria-valuenow': 0,
    })) area.setAttribute(k, v);
    stage.classList.add('ix-turn');
    handleG.prepend(area); // 다른 손잡이가 있으면 그 아래에
    say();
    figure.querySelector('.ix-reset')?.addEventListener('click', say);
    let last = null, held = false, byTouch = false;
    // 켠 동안 한 손가락은 스크롤로 넘기지 않는다. touch-action 만으로는 iOS 의 svg 에서 믿기 어렵다. 두 손가락(확대)은 둔다
    const block = (e) => { if (e.touches.length === 1 && e.cancelable) e.preventDefault(); };
    const outside = (e) => { if (!figure.contains(e.target)) hold(false); };
    const hold = (on) => {
      if (on === held) return;
      held = on;
      stage.classList.toggle('ix-held', on);
      stage[on ? 'addEventListener' : 'removeEventListener']('touchmove', block, { passive: false });
      document[on ? 'addEventListener' : 'removeEventListener']('pointerdown', outside, true);
    };
    // click 은 손가락이 거의 움직이지 않았을 때만 온다 (스크롤이나 회전 뒤에는 오지 않거나 moved 가 막는다)
    let moved = false;
    area.addEventListener('click', () => { if (byTouch && !moved) hold(!held); });
    area.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || last) return;
      byTouch = e.pointerType === 'touch';
      moved = false;
      if (byTouch && !held) return;
      last = { id: e.pointerId, x: e.clientX, y: e.clientY, on: !byTouch };
      area.setPointerCapture(e.pointerId);
      stage.classList.add('ix-turning');
      if (e.pointerType === 'mouse') e.preventDefault(); // 글자 선택을 막는다
    });
    area.addEventListener('pointermove', (e) => {
      if (last?.id !== e.pointerId) return;
      // 톡 누르는 손가락의 떨림으로 그림이 돌지 않게, 6px 넘게 움직인 뒤부터 돌린다
      if (!last.on) {
        if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 6) return;
        moved = true;
        last = { id: e.pointerId, x: e.clientX, y: e.clientY, on: true };
        return;
      }
      const k = 220 / Math.max(240, svg.clientWidth || 0); // 그림 폭만큼 끌면 220°
      turn((e.clientX - last.x) * k, (e.clientY - last.y) * k);
      last.x = e.clientX; last.y = e.clientY;
    });
    const end = (e) => { if (last?.id === e.pointerId) { last = null; stage.classList.remove('ix-turning'); } };
    area.addEventListener('pointerup', end);
    area.addEventListener('pointercancel', end);
    area.addEventListener('keydown', (e) => {
      const s = e.shiftKey ? 30 : 3;
      const d = { ArrowRight: [s, 0], ArrowLeft: [-s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
      if (!d) return;
      turn(...d);
      e.preventDefault();
    });
    // 돌릴 수 있다는 표시. 처음 상태에서만 초기화 단추의 자리에 보인다 (_interactive.scss)
    const hint = document.createElement('span');
    hint.className = 'ix-turn-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = "<svg viewBox='0 0 20 20'><path d='M10 2V18' stroke='currentColor' stroke-width='1' stroke-dasharray='2 2' fill='none'/><path d='M14.5 7.2C17 7.9 18.4 9 18.4 10.2C18.4 12.4 14.6 14 10 14S1.6 12.4 1.6 10.2C1.6 8.6 3.4 7.4 6.2 6.8' stroke='currentColor' stroke-width='1.2' fill='none'/><path d='M9.4 6.3L4.6 4.9L6.2 6.8L5.3 9.2Z' fill='currentColor'/></svg>";
    figure.appendChild(hint);
    // 손가락으로 쓰는 기기에서만 (_interactive.scss): 눌러서 켠다는 표시. 처음 상태이고 꺼져 있을 때 그림 가운데에 옅게 얹는다.
    // 모양은 Material Symbols 의 touch_app (Apache 2.0)
    const tap = document.createElement('span');
    tap.className = 'ix-tap-hint';
    tap.setAttribute('aria-hidden', 'true');
    tap.innerHTML = "<svg viewBox='0 0 24 24'><path fill='currentColor' d='M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63l-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z'/></svg>";
    stage.appendChild(tap);
  },
};
