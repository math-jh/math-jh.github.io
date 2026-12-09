// plot 모듈 — 평면 그래프의 기본 그리기:
//   graph (y = f(x)), curve (매개곡선), path (꺾은선), point, implicit (F(x, y) = c), fill (두 그래프 사이)
//
// 그리기 항목 형식: { options: [추가 키], styles: [추가 style 이름], compile(item, api) → (ctx) => SVG 문자열,
//                    swatch(item, {W, h}) → 범례 견본 SVG 조각 (선택, 없으면 style 색의 선) }
//   api.expr(식, 하위이름, 자유변수목록) 은 스펙 컴파일 시점에 식을 검사·컴파일한다.
//   ctx 는 { env, sx, sy, W, H, view, color(style), fill(style), r2 } — engine.js makeFrame 참조.
//   api.point · api.points · api.range 는 점 하나·점 목록·매개변수 범위를 읽고, api.dash 는 선 모양(stroke) 속성.
//   선 색은 color, 칠하기 색은 fill (잉크 칠은 currentColor 여야 다크 모드에서 뒤집힌다).

import { Fn, ExprError } from '../expr.js';
import { STYLE } from '../engine.js';

// 칠하기 색 (ctx.fill 과 같은 규칙: 잉크는 currentColor — fill='#000' 은 팔레트가 바꾸지 않는다)
const dotFill = (style) => { const c = STYLE[style]; return c && c !== STYLE.ink ? c : 'currentColor'; };

function asFunction(c, env, kind = 'graph') {
  if (c.usesFree.has('x')) return (x) => { const e = Object.create(env); e.x = x; return c.run(e); };
  const v = c.run(env);
  if (v instanceof Fn) {
    if (v.arity !== 1) throw new ExprError(`${kind}: 인자 하나짜리 함수여야 한다 (${v.name})`);
    return (x) => v.call([x]);
  }
  if (typeof v === 'number') return () => v;
  throw new ExprError(`${kind}: 함수나 x 의 식이어야 한다`);
}

const LINE = "fill='none' stroke-width='1.6' stroke-linejoin='round' stroke-linecap='round' vector-effect='non-scaling-stroke'";
const FILL_OPACITY = 0.16;

// 화면 좌표 점열 → 꺾은선. null 에서 끊는다. 화면에서 아주 멀리 나간 점은 끊고(클립에 맡길 수 없는 크기),
// 이웃한 두 점이 화면 반 이상 떨어지면(가지가 바뀜 — 분지절단, 점근선) 잇지 않는다.
function polyline(pts, ctx, jump = true) {
  const far = 8 * Math.max(ctx.W, ctx.H), gap = 0.5 * Math.max(ctx.W, ctx.H);
  let d = '', prev = null;
  for (const q of pts) {
    if (!q || !Number.isFinite(q[0]) || !Number.isFinite(q[1])) { prev = null; continue; }
    const X = ctx.sx(q[0]), Y = ctx.sy(q[1]);
    if (Math.abs(X) > far || Math.abs(Y) > far) { prev = null; continue; }
    const pen = prev && (!jump || Math.hypot(X - prev[0], Y - prev[1]) < gap);
    d += `${pen ? 'L' : 'M'}${ctx.r2(X)} ${ctx.r2(Y)}`;
    prev = [X, Y];
  }
  return d;
}

// 표 (nx+1)×(ny+1) 위의 값에서 F = c 인 선분들 (marching squares, 변 위 선형 보간).
// 꼭짓점 하나라도 정의되지 않은 칸은 건너뛴다. 안장 칸은 가운데 값으로 가른다.
function contour(vals, nx, ny, c, X, Y) {
  let d = '';
  const seg = (a, b) => { d += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`; };
  for (let j = 0; j < ny; j++) {
    for (let i = 0; i < nx; i++) {
      const v0 = vals[j * (nx + 1) + i] - c, v1 = vals[j * (nx + 1) + i + 1] - c;
      const v2 = vals[(j + 1) * (nx + 1) + i + 1] - c, v3 = vals[(j + 1) * (nx + 1) + i] - c;
      if (!(Number.isFinite(v0) && Number.isFinite(v1) && Number.isFinite(v2) && Number.isFinite(v3))) continue;
      const code = (v0 > 0 ? 1 : 0) | (v1 > 0 ? 2 : 0) | (v2 > 0 ? 4 : 0) | (v3 > 0 ? 8 : 0);
      if (code === 0 || code === 15) continue;
      const lerp = (pa, pb, va, vb) => { const t = va / (va - vb); return [pa[0] + (pb[0] - pa[0]) * t, pa[1] + (pb[1] - pa[1]) * t]; };
      const p0 = [X(i), Y(j)], p1 = [X(i + 1), Y(j)], p2 = [X(i + 1), Y(j + 1)], p3 = [X(i), Y(j + 1)];
      const e0 = () => lerp(p0, p1, v0, v1), e1 = () => lerp(p1, p2, v1, v2);
      const e2 = () => lerp(p2, p3, v2, v3), e3 = () => lerp(p3, p0, v3, v0);
      switch (code) {
        case 1: case 14: seg(e3(), e0()); break;
        case 2: case 13: seg(e0(), e1()); break;
        case 3: case 12: seg(e3(), e1()); break;
        case 4: case 11: seg(e1(), e2()); break;
        case 6: case 9: seg(e0(), e2()); break;
        case 7: case 8: seg(e2(), e3()); break;
        case 5: case 10: {
          const mid = (v0 + v1 + v2 + v3) / 4 > 0;
          if ((code === 5) === mid) { seg(e0(), e1()); seg(e2(), e3()); } else { seg(e3(), e0()); seg(e1(), e2()); }
          break;
        }
      }
    }
  }
  return d;
}

// y = f(x) 를 폭 한 칸마다 표본. 정의되지 않는 점에서 끊고, 화면 밖은 한 화면 높이까지만
// 따라간 뒤 클립에 맡긴다. 위아래로 화면을 가로질러 뛰면(점근선) 잇지 않는다.
function graphPath(f, ctx) {
  const [x0, x1] = ctx.view.x, [y0, y1] = ctx.view.y, span = y1 - y0;
  const lo = y0 - span, hi = y1 + span, N = ctx.W;
  let d = '', pen = false, prev = null;
  for (let i = 0; i <= N; i++) {
    const x = x0 + ((x1 - x0) * i) / N;
    const y = f(x);
    if (typeof y !== 'number') throw new ExprError('graph: 값이 수가 아니다');
    if (!Number.isFinite(y)) { pen = false; prev = null; continue; }
    const yc = Math.min(hi, Math.max(lo, y));
    if (prev !== null && ((prev >= y1 && yc <= y0) || (prev <= y0 && yc >= y1))) pen = false;
    d += `${pen ? 'L' : 'M'}${ctx.r2(ctx.sx(x))} ${ctx.r2(ctx.sy(yc))}`;
    pen = true; prev = yc;
  }
  return d;
}

export default {
  draw: {
    graph: {
      compile(item, api) {
        const c = api.expr(item.graph, 'graph', ['x']);
        return (ctx) => {
          const d = graphPath(asFunction(c, ctx.env), ctx);
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' ${LINE}${api.dash}/>` : '';
        };
      },
    },
    // curve: [x(t), y(t)], over: [t, 처음, 끝] — 매개곡선. samples: 표본 수 (기본 400)
    curve: {
      options: ['over', 'samples'],
      compile(item, api) {
        if (item.over == null) api.fail('curve: over: [t, 처음, 끝] 이 필요하다');
        const r = api.range(item.over);
        const pt = api.point(item.curve, 'curve', [r.name]);
        const N = item.samples ?? 400;
        if (!Number.isInteger(N) || N < 10 || N > 5000) api.fail('samples 는 10–5000 의 정수');
        return (ctx) => {
          const a = r.from.run(ctx.env), b = r.to.run(ctx.env);
          if (typeof a !== 'number' || typeof b !== 'number' || !Number.isFinite(a) || !Number.isFinite(b)) return '';
          const e = Object.create(ctx.env), pts = [];
          for (let i = 0; i <= N; i++) { e[r.name] = a + ((b - a) * i) / N; pts.push(pt(e)); }
          const d = polyline(pts, ctx);
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' ${LINE}${api.dash}/>` : '';
        };
      },
    },
    // path: [[x, y], …] 꼭짓점을 차례로 잇는 꺾은선. 또는 [x(k), y(k)] + over: [k, 처음, 끝] (k 는 정수).
    path: {
      options: ['over'],
      compile(item, api) {
        const pts = api.points(item.path, item.over, 'path');
        return (ctx) => {
          const d = polyline(pts(ctx.env), ctx, false);
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' ${LINE.replace("'1.6'", "'1.2'")}${api.dash}/>` : '';
        };
      },
    },
    // implicit: F(x, y) — 곡선 F = 0. levels: [c1, c2, …] 이면 F = c 들 (등위선). grid: 가로 칸 수 (기본 160)
    implicit: {
      options: ['levels', 'grid'],
      compile(item, api) {
        const F = api.expr(item.implicit, 'implicit', ['x'], ['y']);
        let levels = item.levels ?? [0];
        if (!Array.isArray(levels)) levels = [levels];
        const cs = levels.map((t, i) => api.expr(t, `levels[${i}]`));
        const nx = item.grid ?? 160;
        if (!Number.isInteger(nx) || nx < 10 || nx > 400) api.fail('grid 는 10–400 의 정수');
        return (ctx) => {
          const ny = Math.max(4, Math.round((nx * ctx.H) / ctx.W));
          const [x0, x1] = ctx.view.x, [y0, y1] = ctx.view.y;
          const vals = new Float64Array((nx + 1) * (ny + 1));
          const e = Object.create(ctx.env);
          for (let j = 0; j <= ny; j++) {
            e.y = y1 - ((y1 - y0) * j) / ny; // 화면 위쪽부터
            for (let i = 0; i <= nx; i++) {
              e.x = x0 + ((x1 - x0) * i) / nx;
              const v = F.run(e);
              if (typeof v !== 'number') throw new ExprError('implicit: 값이 수가 아니다');
              vals[j * (nx + 1) + i] = v;
            }
          }
          const X = (i) => (ctx.W * i) / nx, Y = (j) => (ctx.H * j) / ny;
          let d = '';
          for (const c of cs) {
            const lv = c.run(ctx.env);
            if (typeof lv === 'number' && Number.isFinite(lv)) d += contour(vals, nx, ny, lv, X, Y);
          }
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' ${LINE}${api.dash}/>` : '';
        };
      },
    },
    // fill: [아래, 위] — x 의 두 식(또는 함수·수) 사이를 옅게 칠한다. from · to 로 x 범위를 자른다.
    //   띠 L-ε < y < L+ε 는 [L - eps, L + eps], 세로 띠 a-δ < x < a+δ 는 [-inf, inf] 와 from · to.
    fill: {
      options: ['from', 'to'],
      swatch: (item, { W, h }) => `<rect x='2' y='1' width='${W - 4}' height='${h - 2}' fill='${dotFill(item.style ?? 'accent')}' fill-opacity='${FILL_OPACITY * 1.5}'/>`,
      compile(item, api) {
        if (!Array.isArray(item.fill) || item.fill.length !== 2) api.fail('fill: [아래 식, 위 식]');
        const [lo, hi] = item.fill.map((t, i) => api.expr(t, `fill[${i}]`, ['x']));
        const from = item.from != null ? api.expr(item.from, 'from') : null;
        const to = item.to != null ? api.expr(item.to, 'to') : null;
        return (ctx) => {
          const [x0, x1] = ctx.view.x, [y0, y1] = ctx.view.y, span = y1 - y0;
          let a = from ? from.run(ctx.env) : x0, b = to ? to.run(ctx.env) : x1;
          if (typeof a !== 'number' || typeof b !== 'number' || Number.isNaN(a) || Number.isNaN(b)) return '';
          a = Math.max(a, x0); b = Math.min(b, x1);
          if (!(a < b)) return '';
          const f = asFunction(lo, ctx.env, 'fill'), g = asFunction(hi, ctx.env, 'fill');
          const clampY = (y) => Math.min(y1 + span, Math.max(y0 - span, y));
          const N = Math.max(2, Math.ceil(((b - a) / (x1 - x0)) * ctx.W));
          // 정의된 구간마다 다각형 하나: 위 경계를 따라가고 아래 경계로 돌아온다
          const runs = [];
          let cur = null;
          for (let i = 0; i <= N; i++) {
            const x = a + ((b - a) * i) / N, u = f(x), v = g(x);
            if (typeof u !== 'number' || typeof v !== 'number') throw new ExprError('fill: 값이 수가 아니다');
            if (Number.isNaN(u) || Number.isNaN(v)) { cur = null; continue; }
            if (!cur) runs.push((cur = []));
            cur.push([ctx.sx(x), ctx.sy(clampY(u)), ctx.sy(clampY(v))]);
          }
          let d = '';
          for (const run of runs) {
            if (run.length < 2) continue;
            d += run.map((q, i) => `${i ? 'L' : 'M'}${ctx.r2(q[0])} ${ctx.r2(q[2])}`).join('');
            d += run.slice().reverse().map((q) => `L${ctx.r2(q[0])} ${ctx.r2(q[1])}`).join('') + 'Z';
          }
          return d ? `<path d='${d}' fill='${ctx.fill(item.style, 'accent')}' fill-opacity='${FILL_OPACITY}' stroke='none'/>` : '';
        };
      },
    },
    // point: [x, y]. size: 반지름 (화면 단위, 기본 4.5). 점열은 for: [k, 처음, 끝] 와 함께.
    point: {
      styles: ['hole'],
      options: ['size'],
      swatch: (item, { W, h }) => (item.style === 'hole'
        ? `<circle cx='${W / 2}' cy='${h / 2}' r='3.5' fill='#fff' stroke='#000' stroke-width='1.3' vector-effect='non-scaling-stroke'/>`
        : `<circle cx='${W / 2}' cy='${h / 2}' r='3.5' fill='${dotFill(item.style)}'/>`),
      compile(item, api) {
        const pt = api.point(item.point, 'point');
        const r = item.size ?? 4.5;
        if (typeof r !== 'number' || !(r > 0) || r > 20) api.fail('size 는 0 보다 크고 20 이하인 수');
        return (ctx) => {
          const [x, y] = pt(ctx.env);
          if (!Number.isFinite(x) || !Number.isFinite(y)) return '';
          const at = `cx='${ctx.r2(ctx.sx(x))}' cy='${ctx.r2(ctx.sy(y))}' r='${r}'`;
          return item.style === 'hole'
            ? `<circle ${at} fill='#fff' stroke='${'#000'}' stroke-width='1.3' vector-effect='non-scaling-stroke'/>`
            : `<circle ${at} fill='${ctx.fill(item.style)}'/>`;
        };
      },
    },
  },
};
