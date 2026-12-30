#!/usr/bin/env node
// 음함수 곡면 F(x, y, z) = 0 의 삼각형 그물을 미리 계산해 스펙의 implicit3 항목에 채운다.
//
//   - implicit3: 'x^2 + y^2 - z^2 - 1'     손으로 적는 것은 이 세 줄
//     ball: 2
//     grid: 26
//
//   node scripts/interactive/mesh.mjs <이름>      assets/images/<이름>.yml 에 data: '…' 줄을 넣거나 갈아 끼운다
//
// 식의 문법은 스펙과 같다(assets/js/interactive/expr.js). let 의 이름은 쓸 수 없다. 곡면을 원점 중심 반지름 ball 의
// 공으로 자른다. grid 는 공의 지름을 나누는 칸 수이고 꼭짓점 수가 대략 그 제곱에 비례한다(4095 개까지).
//
// 방법: 부호가 바뀌는 칸마다 꼭짓점 하나를 두고(surface nets) 뉴턴법으로 F = 0 위로 옮긴 뒤 공 밖을 잘라 낸다.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { load as loadYAML } from 'js-yaml';
import { compile } from '../../assets/js/interactive/expr.js';
import { packMesh } from '../../assets/js/interactive/modules/space.js';

export function implicitMesh(F, R, n) {
  const h = (2 * R) / n, m = n + 3, lo = -R - 1.5 * h; // 공보다 한 칸 반 넓게 잡고 나중에 자른다
  const grad = (p) => [0, 1, 2].map((i) => { const e = 1e-5 * R, a = [...p], b = [...p]; a[i] += e; b[i] -= e; return (F(...a) - F(...b)) / (2 * e); });
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const project = (p) => {
    for (let k = 0; k < 20; k++) {
      const v = F(...p), g = grad(p), s = v / (dot(g, g) || 1);
      p = p.map((c, i) => c - s * g[i]);
      if (Math.abs(s) * Math.sqrt(dot(g, g)) < 1e-12 * R) break;
    }
    return p;
  };
  // F = 0 이고 |p| = R 인 점으로 (두 식의 뉴턴법, 두 gradient 가 만드는 평면 안에서 움직인다)
  const toRim = (p) => {
    for (let k = 0; k < 30; k++) {
      const g = grad(p), q = p.map((c) => 2 * c), a = dot(g, g), b = dot(g, q), c = dot(q, q);
      const u = F(...p), v = dot(p, p) - R * R, det = a * c - b * b;
      const s = (u * c - v * b) / det, t = (a * v - b * u) / det;
      p = p.map((x, i) => x - s * g[i] - t * q[i]);
      if (Math.hypot(...[0, 1, 2].map((i) => s * g[i] + t * q[i])) < 1e-12 * R) break;
    }
    return p;
  };

  const at = (i, j, k) => (k * (m + 1) + j) * (m + 1) + i, val = new Float64Array((m + 1) ** 3);
  for (let k = 0; k <= m; k++) for (let j = 0; j <= m; j++) for (let i = 0; i <= m; i++) val[at(i, j, k)] = F(lo + i * h, lo + j * h, lo + k * h);
  const cell = new Map(), V = [];
  for (let k = 0; k < m; k++) for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) {
    const hits = [];
    for (let ax = 0; ax < 3; ax++) for (let s = 0; s < 4; s++) {
      const a = [i, j, k]; a[(ax + 1) % 3] += s & 1; a[(ax + 2) % 3] += s >> 1;
      const b = [...a]; b[ax]++;
      const va = val[at(...a)], vb = val[at(...b)];
      if (va > 0 !== vb > 0) { const t = va / (va - vb); hits.push(a.map((c, q) => lo + h * (c + t * (b[q] - c)))); }
    }
    if (!hits.length) continue;
    const c = [0, 1, 2].map((q) => hits.reduce((s, p) => s + p[q], 0) / hits.length);
    const p = project(c);
    cell.set(at(i, j, k), V.length);
    V.push(Math.hypot(...p.map((x, q) => x - c[q])) < h ? p : c); // 멀리 튀면 옮기지 않는다
  }
  let T = [];
  for (let k = 1; k < m; k++) for (let j = 1; j < m; j++) for (let i = 1; i < m; i++) for (let ax = 0; ax < 3; ax++) {
    const a = [i, j, k], b = [...a]; b[ax]++;
    const va = val[at(...a)] > 0;
    if (va === val[at(...b)] > 0) continue;
    const u = (ax + 1) % 3, w = (ax + 2) % 3;
    const q = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => { const c = [...a]; c[u] -= s; c[w] -= t; return cell.get(at(...c)); });
    if (va) q.reverse();
    const d = (s, t) => Math.hypot(...V[q[s]].map((x, r) => x - V[q[t]][r]));
    if (d(0, 2) <= d(1, 3)) T.push([q[0], q[1], q[2]], [q[0], q[2], q[3]]); else T.push([q[1], q[2], q[3]], [q[1], q[3], q[0]]);
  }

  // 공으로 자르기: 경계 가까운 꼭짓점은 경계로 옮기고(가는 조각을 줄인다) 나머지 걸친 삼각형을 나눈다
  const side = V.map((p, i) => {
    const r = Math.hypot(...p) - R;
    if (Math.abs(r) < 0.35 * h) { const q = toRim(p); if (Math.hypot(...q.map((x, c) => x - p[c])) < 0.7 * h) { V[i] = q; return 0; } }
    return Math.sign(r);
  });
  const cut = new Map();
  const mid = (a, b) => {
    const key = a < b ? `${a},${b}` : `${b},${a}`;
    if (!cut.has(key)) {
      const ra = Math.hypot(...V[a]) - R, rb = Math.hypot(...V[b]) - R, t = ra / (ra - rb);
      cut.set(key, V.length); V.push(toRim(V[a].map((c, i) => c + t * (V[b][i] - c)))); side.push(0);
    }
    return cut.get(key);
  };
  const kept = [];
  for (const t of T) {
    if (t.every((i) => side[i] <= 0)) { if (t.some((i) => side[i] < 0) || Math.hypot(...project([0, 1, 2].map((c) => (V[t[0]][c] + V[t[1]][c] + V[t[2]][c]) / 3))) < R) kept.push(t); continue; }
    const poly = [];
    for (let e = 0; e < 3; e++) {
      const a = t[e], b = t[(e + 1) % 3];
      if (side[a] <= 0) poly.push(a);
      if (side[a] * side[b] < 0) poly.push(mid(a, b));
    }
    if (poly.some((i) => side[i] < 0)) for (let e = 2; e < poly.length; e++) kept.push([poly[0], poly[e - 1], poly[e]]);
  }
  // 쓰인 꼭짓점만, 처음 나오는 차례로 다시 번호를 매긴다
  const id = new Map(), out = [];
  T = kept.flat().map((i) => { if (!id.has(i)) { id.set(i, out.length); out.push(V[i]); } return id.get(i); });
  return { V: out.flat(), T };
}

export function meshFromExpr(src, R, n) {
  const c = compile(src, { names: new Set(['x', 'y', 'z']), funcs: {}, free: new Set() });
  const F = (x, y, z) => c.run({ x, y, z });
  return { F, ...implicitMesh(F, R, n) };
}

// 스펙 글에서 implicit3 항목마다 data 줄을 (다시) 채운 글을 낸다. 나머지 줄은 한 글자도 바꾸지 않는다.
export function fillSpec(text, note = () => {}) {
  const items = loadYAML(text).draw.filter((d) => d.implicit3 != null), lines = text.split('\n');
  const heads = lines.flatMap((l, i) => (/^\s*- implicit3:/.test(l) ? [i] : []));
  if (heads.length !== items.length) throw new Error('implicit3 는 항목의 첫 줄에 `- implicit3: …` 꼴로 쓴다');
  for (let k = items.length - 1; k >= 0; k--) {
    const { implicit3: src, ball: R, grid: n = 26 } = items[k];
    if (!(R > 0) || !(Number.isInteger(n) && n >= 4)) throw new Error('implicit3 에는 ball(양수)과 grid(4 이상의 정수)를 준다');
    const { V, T } = meshFromExpr(String(src), R, n);
    if (!T.length) throw new Error('공 안에 곡면이 없다');
    if (V.length / 3 > 4095) throw new Error(`꼭짓점이 ${V.length / 3} 개다. 4095 이하가 되게 grid 를 줄일 것`);
    note(`꼭짓점 ${V.length / 3}, 삼각형 ${T.length / 3}`);
    const pad = `${/^\s*/.exec(lines[heads[k]])[0]}  `, row = `${pad}data: '${packMesh(V, T, R)}'`;
    let end = heads[k] + 1;
    while (end < lines.length && lines[end].startsWith(pad)) end++;
    const at = lines.slice(heads[k] + 1, end).findIndex((l) => l.startsWith(`${pad}data:`));
    if (at >= 0) lines[heads[k] + 1 + at] = row; else lines.splice(end, 0, row);
  }
  return lines.join('\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const name = process.argv[2];
  if (!name) { console.error('쓰는 법: node scripts/interactive/mesh.mjs <이름>   (예: Math/Algebraic_Surfaces/Del_Pezzo_Surfaces-2)'); process.exit(2); }
  const file = fileURLToPath(new URL(`../../assets/images/${name}.yml`, import.meta.url)), text = readFileSync(file, 'utf8');
  const out = fillSpec(text, (m) => console.error(m));
  if (out === text) console.error('이미 식과 맞는다'); else writeFileSync(file, out);
}
