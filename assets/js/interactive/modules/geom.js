// geom 모듈 — 도형: segment (선분), line (두 점을 지나는 직선), ray (반직선), arrow (화살표),
//                  polygon (다각형), circle (원), angle (각 표시 호), text (그림 속 글자, KaTeX).
//
// 점은 [x 식, y 식]. 여러 개를 되풀이하려면 항목에 for: [k, 처음, 끝] (engine 이 돌린다).
// 선 모양은 stroke: solid · dashed · dotted, 칠하기 진하기는 opacity (0–1).
// 항목 형식과 ctx 는 plot.js 머리말 참조.

import { ExprError } from '../expr.js';
import { STYLE } from '../engine.js';

const LINE = "fill='none' stroke-linejoin='round' stroke-linecap='round' vector-effect='non-scaling-stroke'";
const WIDTH = 1.4;
const ok = (p) => Number.isFinite(p[0]) && Number.isFinite(p[1]);
const fillOf = (style) => { const c = STYLE[style]; return c && c !== STYLE.ink ? c : 'currentColor'; };

function two(item, kind, api) {
  const v = item[kind];
  if (!Array.isArray(v) || v.length !== 2) api.fail(`${kind}: [[x1, y1], [x2, y2]] 두 점 (복소수면 [z, w])`);
  return v.map((q, i) => api.point(q, `${kind}[${i}]`));
}

function opacityOf(item, api, dflt) {
  const o = item.opacity ?? dflt;
  if (typeof o !== 'number' || o < 0 || o > 1) api.fail('opacity 는 0–1 의 수');
  return o;
}

// 화면 좌표 선분 P→Q 를 s ∈ [s0, s1] 로 늘인 선분 (직선·반직선)
function extended(ctx, P, Q, s0, s1) {
  const A = [ctx.sx(P[0]), ctx.sy(P[1])], B = [ctx.sx(Q[0]), ctx.sy(Q[1])];
  const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  if (!(len > 1e-9)) return '';
  const L = (3 * (ctx.W + ctx.H)) / len;
  const at = (s) => `${ctx.r2(A[0] + (B[0] - A[0]) * s)} ${ctx.r2(A[1] + (B[1] - A[1]) * s)}`;
  return `M${at(s0 === null ? -L : s0)}L${at(s1 === null ? L : s1)}`;
}

function arrowHead(ctx, A, B, size) {
  const dx = B[0] - A[0], dy = B[1] - A[1], len = Math.hypot(dx, dy);
  if (!(len > 1e-9)) return null;
  const ux = dx / len, uy = dy / len, s = Math.min(size, len);
  const bx = B[0] - ux * s, by = B[1] - uy * s, w = s * 0.42;
  return { d: `M${ctx.r2(B[0])} ${ctx.r2(B[1])}L${ctx.r2(bx - uy * w)} ${ctx.r2(by + ux * w)}L${ctx.r2(bx + uy * w)} ${ctx.r2(by - ux * w)}Z`, base: [bx + ux * 0.5, by + uy * 0.5] };
}

// text 의 자리: TikZ 처럼 점의 어느 쪽에 붙일지
export const TEXT_POS = ['center', 'above', 'below', 'left', 'right', 'above left', 'above right', 'below left', 'below right'];

const strokeSwatch = (item, { W, h }) => {
  const c = STYLE[item.style ?? 'ink'] ?? STYLE.ink;
  return `<path d='M2 ${h / 2}H${W - 2}' stroke='${c}' stroke-width='${item.width ?? WIDTH}' ${LINE}/>`;
};

// 선 굵기 (화면 픽셀, 기본 1.4). 축 위 구간처럼 굵게 강조할 때
function widthOf(item, api) {
  const w = item.width ?? WIDTH;
  if (typeof w !== 'number' || !(w > 0) || w > 12) api.fail('width 는 0 보다 크고 12 이하인 수 (화면 픽셀)');
  return w;
}

export default {
  draw: {
    segment: {
      options: ['width'],
      swatch: strokeSwatch,
      compile(item, api) {
        const [P, Q] = two(item, 'segment', api);
        const w = widthOf(item, api);
        return (ctx) => {
          const p = P(ctx.env), q = Q(ctx.env);
          if (!ok(p) || !ok(q)) return '';
          return `<path d='M${ctx.r2(ctx.sx(p[0]))} ${ctx.r2(ctx.sy(p[1]))}L${ctx.r2(ctx.sx(q[0]))} ${ctx.r2(ctx.sy(q[1]))}' stroke='${ctx.color(item.style)}' stroke-width='${w}' ${LINE}${api.dash}/>`;
        };
      },
    },
    line: {
      swatch: strokeSwatch,
      compile(item, api) {
        const [P, Q] = two(item, 'line', api);
        return (ctx) => {
          const p = P(ctx.env), q = Q(ctx.env);
          if (!ok(p) || !ok(q)) return '';
          const d = extended(ctx, p, q, null, null);
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' stroke-width='${WIDTH}' ${LINE}${api.dash}/>` : '';
        };
      },
    },
    ray: {
      swatch: strokeSwatch,
      compile(item, api) {
        const [P, Q] = two(item, 'ray', api);
        return (ctx) => {
          const p = P(ctx.env), q = Q(ctx.env);
          if (!ok(p) || !ok(q)) return '';
          const d = extended(ctx, p, q, 0, null);
          return d ? `<path d='${d}' stroke='${ctx.color(item.style)}' stroke-width='${WIDTH}' ${LINE}${api.dash}/>` : '';
        };
      },
    },
    // arrow: [[x1, y1], [x2, y2]] — 끝에 화살촉. 길이가 0 이면 그리지 않는다.
    arrow: {
      swatch: (item, { W, h }) => {
        const c = STYLE[item.style ?? 'ink'] ?? STYLE.ink;
        return `<path d='M2 ${h / 2}H${W - 7}' stroke='${c}' stroke-width='${WIDTH}' ${LINE}/><path d='M${W - 1} ${h / 2}l-7 -3v6z' fill='${fillOf(item.style ?? 'ink')}'/>`;
      },
      compile(item, api) {
        const [P, Q] = two(item, 'arrow', api);
        return (ctx) => {
          const p = P(ctx.env), q = Q(ctx.env);
          if (!ok(p) || !ok(q)) return '';
          const A = [ctx.sx(p[0]), ctx.sy(p[1])], B = [ctx.sx(q[0]), ctx.sy(q[1])];
          const head = arrowHead(ctx, A, B, 9);
          if (!head) return '';
          return `<path d='M${ctx.r2(A[0])} ${ctx.r2(A[1])}L${ctx.r2(head.base[0])} ${ctx.r2(head.base[1])}' stroke='${ctx.color(item.style)}' stroke-width='${WIDTH}' ${LINE}${api.dash}/>`
            + `<path d='${head.d}' fill='${ctx.fill(item.style)}'/>`;
        };
      },
    },
    // polygon: [[x, y], …] 또는 [x(k), y(k)] + over: [k, 처음, 끝]. 옅게 칠하고 테를 두른다.
    //   opacity: 칠 진하기 (기본 0.16, 0 이면 테만)
    polygon: {
      options: ['over', 'opacity'],
      swatch: (item, { W, h }) => {
        const c = STYLE[item.style ?? 'accent'] ?? STYLE.accent;
        return `<rect x='3' y='1.5' width='${W - 6}' height='${h - 3}' fill='${fillOf(item.style ?? 'accent')}' fill-opacity='${item.opacity ?? 0.16}' stroke='${c}' stroke-width='1' vector-effect='non-scaling-stroke'/>`;
      },
      compile(item, api) {
        const pts = api.points(item.polygon, item.over, 'polygon');
        const op = opacityOf(item, api, 0.16);
        return (ctx) => {
          const ps = pts(ctx.env);
          if (ps.length < 2 || !ps.every(ok)) return '';
          const d = ps.map((q, i) => `${i ? 'L' : 'M'}${ctx.r2(ctx.sx(q[0]))} ${ctx.r2(ctx.sy(q[1]))}`).join('') + 'Z';
          return `<path d='${d}' fill='${ctx.fill(item.style, 'accent')}' fill-opacity='${op}' stroke='${ctx.color(item.style, 'accent')}' stroke-width='1.1' stroke-linejoin='round' stroke-linecap='round' vector-effect='non-scaling-stroke'${api.dash}/>`;
        };
      },
    },
    // circle: [중심 x, 중심 y], r: 반지름 식 (좌표 단위 — aspect 가 1 이 아니면 화면에서는 타원).
    //   opacity: 칠 진하기 (기본 0, 테만)
    circle: {
      options: ['r', 'opacity'],
      swatch: strokeSwatch,
      compile(item, api) {
        const C = api.point(item.circle, 'circle');
        if (item.r == null) api.fail('circle: r 이 필요하다');
        const R = api.expr(item.r, 'r');
        const op = opacityOf(item, api, 0);
        return (ctx) => {
          const c = C(ctx.env), r = R.run(ctx.env);
          if (typeof r !== 'number') throw new ExprError('circle: 반지름이 수가 아니다');
          if (!ok(c) || !Number.isFinite(r) || r <= 0) return '';
          const rx = Math.abs(ctx.sx(r) - ctx.sx(0)), ry = Math.abs(ctx.sy(r) - ctx.sy(0));
          if (rx > 50 * ctx.W) return '';
          const fill = op > 0 ? `fill='${ctx.fill(item.style, 'accent')}' fill-opacity='${op}'` : "fill='none'";
          return `<ellipse cx='${ctx.r2(ctx.sx(c[0]))}' cy='${ctx.r2(ctx.sy(c[1]))}' rx='${ctx.r2(rx)}' ry='${ctx.r2(ry)}' ${fill} stroke='${ctx.color(item.style)}' stroke-width='${WIDTH}' stroke-linecap='round' vector-effect='non-scaling-stroke'${api.dash}/>`;
        };
      },
    },
    // text: 'TeX' (\val{식} 가능), at: [x, y], pos: above · below · left · right · above left … (기본 center).
    //   글자는 svg 위에 KaTeX 로 겹친다 (core.js). 정적 대체 그림에서는 svg <text> 로 근사한다.
    text: {
      options: ['at', 'pos'],
      compile(item, api) {
        const tex = api.template(item.text, 'text');
        if (item.at == null) api.fail('text: at: [x, y] 가 필요하다');
        const P = api.point(item.at, 'at');
        const pos = item.pos ?? 'center';
        if (!TEXT_POS.includes(pos)) api.fail(`pos 는 ${TEXT_POS.join(' · ')} 중 하나`);
        return (ctx) => {
          const p = P(ctx.env);
          if (!ok(p)) return '';
          const x = ctx.sx(p[0]), y = ctx.sy(p[1]);
          if (x < -1 || x > ctx.W + 1 || y < -1 || y > ctx.H + 1) return '';
          ctx.labels.push({ x: ctx.r2(x), y: ctx.r2(y), tex: tex(ctx.env), pos, style: item.style ?? 'ink' });
          return '';
        };
      },
    },
    // angle: [[A], [O], [B]] — 꼭짓점 O 에서 OA 에서 OB 로 (반시계) 가는 각의 호. size: 화면 반지름 (기본 16)
    angle: {
      options: ['size'],
      swatch: strokeSwatch,
      compile(item, api) {
        const v = item.angle;
        if (!Array.isArray(v) || v.length !== 3) api.fail('angle: [[A], [O], [B]] 세 점');
        const [A, O, B] = v.map((q, i) => api.point(q, `angle[${i}]`));
        const size = item.size ?? 16;
        if (typeof size !== 'number' || !(size > 0)) api.fail('size 는 양수');
        return (ctx) => {
          const a = A(ctx.env), o = O(ctx.env), b = B(ctx.env);
          if (!ok(a) || !ok(o) || !ok(b)) return '';
          const Ox = ctx.sx(o[0]), Oy = ctx.sy(o[1]);
          const t1 = Math.atan2(-(ctx.sy(a[1]) - Oy), ctx.sx(a[0]) - Ox);
          let t2 = Math.atan2(-(ctx.sy(b[1]) - Oy), ctx.sx(b[0]) - Ox);
          if (t2 < t1) t2 += 2 * Math.PI;
          if (!Number.isFinite(t1) || t2 - t1 < 1e-6) return '';
          const pt = (t) => `${ctx.r2(Ox + size * Math.cos(t))} ${ctx.r2(Oy - size * Math.sin(t))}`;
          const large = t2 - t1 > Math.PI ? 1 : 0;
          return `<path d='M${pt(t1)}A${size} ${size} 0 ${large} 0 ${pt(t2)}' stroke='${ctx.color(item.style)}' stroke-width='1.1' ${LINE}${api.dash}/>`;
        };
      },
    },
  },
};
