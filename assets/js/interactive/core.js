// 인터랙티브 그림 — 브라우저 쪽. {% interactive %} 태그가 페이지마다 한 번 이 파일을 부른다.
//
// 태그 출력:  <div class="ix" data-ix="<스펙 JSON 의 base64>"><figure class="diagram">정적 그림</figure></div>
// 여기서 하는 일: 스펙이 import 한 모듈만 불러 컴파일하고, 정적 그림의 svg 를 살아 있는
// svg 로 바꾼 뒤 조작부(슬라이더)와 readout 을 붙인다. 어디서든 실패하면 정적 그림을
// 그대로 두고 콘솔에만 남긴다 — 글은 그림 없이도 읽혀야 한다.

import { compileSpec, initialState, render, makeFrame, clipDefs, snap, formatParam, showParam, SWATCH, legendTex, nearestOnCurve } from './engine.js';

const MODULE_RE = /^[a-z][a-z0-9_]*$/;
const SVG_NS = 'http://www.w3.org/2000/svg';
// iOS 의 range 는 손잡이를 정확히 잡아야만 움직인다. 줄의 어디를 잡고 가로로 밀어도 민 만큼 움직이게 한다
// (세로로 밀면 touch-action: pan-y 라 스크롤이 되고 pointercancel 이 온다). 손잡이를 잡았을 때 브라우저가 내는 값과 같다.
const IOS = typeof CSS !== 'undefined' && CSS.supports?.('-webkit-touch-callout', 'none');
function dragTrack(input) {
  let from = null;
  input.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') from = { id: e.pointerId, x: e.clientX, y: e.clientY, v: Number(input.value), on: false };
  });
  input.addEventListener('pointermove', (e) => {
    if (from?.id !== e.pointerId) return;
    const dx = e.clientX - from.x;
    if (!from.on) {
      if (Math.abs(dx) < 4 || Math.abs(dx) < Math.abs(e.clientY - from.y)) return;
      from.on = true;
    }
    const thumb = 1.2 * parseFloat(getComputedStyle(input).fontSize); // _interactive.scss 의 $ix-thumb-touch
    input.value = from.v + dx * (input.max - input.min) / Math.max(1, input.clientWidth - thumb);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  });
  for (const t of ['pointerup', 'pointercancel']) input.addEventListener(t, (e) => { if (from?.id === e.pointerId) from = null; });
}

const modCache = new Map();

function loadModule(name) {
  if (!MODULE_RE.test(name)) return Promise.reject(new Error(`모듈 이름이 아니다: ${name}`));
  if (!modCache.has(name)) modCache.set(name, import(new URL(`./modules/${name}.js`, import.meta.url).href).then((m) => m.default));
  return modCache.get(name);
}

function decode(b64) {
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

// KaTeX 는 꼬리말의 defer 스크립트다. 이 모듈은 본문에 있어 그보다 먼저 돌 수 있으므로
// window.katex 가 생기거나 DOMContentLoaded(defer 스크립트가 다 돈 뒤)·load 중 먼저 오는 것을 기다린다.
// readyState 만으로는 DOMContentLoaded 전후를 가릴 수 없다 (둘 다 'interactive').
const domReady = new Promise((res) => {
  if (window.katex || document.readyState === 'complete') return res();
  document.addEventListener('DOMContentLoaded', () => res(), { once: true });
  window.addEventListener('load', () => res(), { once: true });
});

// 글자와 $…$ 수식이 섞인 문자열 (고르기 단추의 이름)
// 그리스 문자 이름의 조작 값은 그 글자로 보인다 (theta → θ). 식에서는 이름 그대로 쓴다.
const GREEK = new Set(['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'varepsilon', 'zeta', 'eta', 'theta', 'vartheta',
  'iota', 'kappa', 'lambda', 'mu', 'nu', 'xi', 'rho', 'sigma', 'tau', 'phi', 'varphi', 'chi', 'psi', 'omega']);

function rich(el, text) {
  el.replaceChildren();
  text.split(/(\$[^$]+\$)/).forEach((part) => {
    if (!part) return;
    if (part.length > 2 && part.startsWith('$') && part.endsWith('$')) {
      const span = document.createElement('span');
      tex(span, part.slice(1, -1));
      el.appendChild(span);
    } else el.appendChild(document.createTextNode(part));
  });
}

function tex(el, src) {
  if (window.katex) {
    window.katex.render(src, el, { macros: { ...(window.KATEX_MACROS || {}) }, throwOnError: false, strict: false });
  } else el.textContent = src;
}

const isKo = () => (document.documentElement.lang || '').startsWith('ko');

// 끄는 손잡이 모양 (engine.js KNOBS). 마름모 = x 축 위 기본, 점 = 곡선 위 점 자체가 손잡이일 때
// (잉크 점 — 다크에서는 흰 점). 초점 고리는 _interactive.scss 가 stroke 폭으로 켠다.
const KNOB_SVG = {
  diamond: `<path class='ix-knob' d='M0 -8L8 0L0 8L-8 0Z' fill='#a56f14' stroke='#fff' stroke-width='1.5' vector-effect='non-scaling-stroke'/>`,
  dot: `<circle class='ix-knob' r='5' fill='currentColor' stroke='#a56f14' stroke-width='0' vector-effect='non-scaling-stroke'/>`,
};
const KNOB_R = { diamond: 8, dot: 5 }; // 위 모양의 반지름. 스펙의 size 는 이것에 대한 비율로 줄이고 늘린다
const knobSvg = (h) => (h.size == null ? KNOB_SVG[h.knob]
  : `<g transform='scale(${h.size / KNOB_R[h.knob]})'>${KNOB_SVG[h.knob]}</g>`);

// \val 이 든 범례 이름(P_{\val{n}} 등)은 값마다 폭이 달라 가운데 정렬된 범례 줄을 흔든다.
// 각 조작 값을 양 끝으로 보낸 상태들에서 가장 긴 폭을 재 두고 그만큼 자리를 잡는다 (em 이라 확대에도 맞다).
function reserveLegendWidth(model, initial, els) {
  const live = model.legend.map((e) => e.label.some((p) => typeof p !== 'string'));
  if (!live.some(Boolean)) return;
  const states = [initial];
  for (const p of model.params) states.push({ ...initial, [p.name]: p.min }, { ...initial, [p.name]: p.max });
  const texs = states.map((s) => { try { return legendTex(model, s); } catch { return null; } }).filter(Boolean);
  els.forEach(({ label }, i) => {
    if (!live[i]) return;
    const fs = parseFloat(getComputedStyle(label).fontSize);
    let w = 0;
    for (const t of texs) { tex(label, t[i]); w = Math.max(w, label.getBoundingClientRect().width); }
    if (w > 0 && fs > 0) label.style.minWidth = `${(w / fs).toFixed(3)}em`;
  });
}
let seq = 0;

async function mount(root) {
  const spec = decode(root.dataset.ix);
  const names = Array.isArray(spec.import) ? spec.import : [];
  const loaded = await Promise.all(names.map(loadModule));
  const modules = Object.fromEntries(names.map((n, i) => [n, loaded[i]]));
  const model = compileSpec(spec, modules);
  await domReady;

  const figure = root.querySelector('figure');
  if (!figure) throw new Error('정적 그림(figure)이 없다');
  const prefix = `ix${++seq}-`;
  const frame = makeFrame(model, prefix);
  const initial = initialState(model);
  const state = { ...initial };

  // svg 교체. 정적 그림의 폭을 상한으로 두고 좁은 화면에서는 줄어든다 (가로 스크롤 대신).
  const width = figure.style.width;
  if (width) { root.style.maxWidth = width; figure.style.width = '100%'; }
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${frame.W} ${frame.r2(frame.H)}`);
  svg.setAttribute('class', 'ix-svg');
  svg.style.width = '100%';
  svg.style.height = 'auto';
  svg.innerHTML = `${clipDefs(frame)}<g class='ix-scene'></g><g class='ix-handles'></g>`;
  const sceneG = svg.querySelector('.ix-scene');
  const handleG = svg.querySelector('.ix-handles');
  // 그림 속 글자(text)는 svg 위에 겹친 층에 KaTeX 로 그린다. 자리는 viewBox 비율(%)이라 그림과 함께 줄어든다.
  const stage = document.createElement('div');
  stage.className = 'ix-stage';
  const labelLayer = document.createElement('div');
  labelLayer.className = 'ix-labels';
  labelLayer.setAttribute('aria-hidden', 'true');
  stage.append(svg, labelLayer);
  figure.replaceChildren(stage);
  // 정적 그림의 role=img 는 자식을 보조기술에서 숨긴다 — 살아 있는 그림에는 손잡이(slider)가 있다
  if (figure.getAttribute('role') === 'img') figure.setAttribute('role', 'group');
  root.classList.add('ix-live');

  // 조작부는 두 줄이다: 윗줄 = readout (한 줄에 하나), 아랫줄 = 슬라이더. 초기화 버튼은 그림 오른쪽 위에 겹친다.
  // readout 은 값에 따라 길이가 바뀌므로 조작부와 같은 줄에 두면 가운데 정렬이 통째로 흔들린다.
  const panel = document.createElement('div');
  panel.className = 'ix-panel';
  const controls = document.createElement('div');
  controls.className = 'ix-controls';
  const readoutBox = document.createElement('div');
  readoutBox.className = 'ix-readouts';
  if (model.readouts.length) panel.appendChild(readoutBox);
  panel.appendChild(controls);
  root.appendChild(panel);

  // 재생 (slider 의 play): 값을 1 초에 play 만큼 늘리다가 범위 끝에서 멈춘다. 한 번에 하나만 돈다.
  // fresh — 다음 재생을 범위의 처음부터 시작한다: 처음 상태, 고르기를 바꾼 뒤, 끝까지 간 뒤.
  // 멈췄다 다시 누르거나 슬라이더로 값을 고른 뒤에는 그 자리에서 이어 간다.
  const player = {
    fresh: true,
    now: null, // { p, v, last } — v 는 step 으로 반올림하기 전의 값
    buttons: new Map(),
    button(p) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ix-play';
      b.addEventListener('click', () => { if (this.now?.p === p) this.stop(); else this.start(p); });
      this.buttons.set(p, b);
      this.mark(p);
      return b;
    },
    mark(p) {
      const b = this.buttons.get(p), on = this.now?.p === p;
      // 글자(▶)는 기기에 따라 이모지로 바뀌므로 svg 로 그린다
      b.innerHTML = `<svg viewBox='0 0 10 10' aria-hidden='true'><path fill='currentColor' d='${on ? 'M1.5 1h2.5v8h-2.5zM6 1h2.5v8h-2.5z' : 'M2 0.8L9 5L2 9.2z'}'/></svg>`;
      b.title = isKo() ? (on ? '멈춤' : '재생') : (on ? 'Pause' : 'Play');
      b.setAttribute('aria-label', `${b.title} (${p.name})`);
    },
    start(p) {
      this.stop();
      const now = { p, v: this.fresh || state[p.name] >= p.max ? p.min : state[p.name], last: null };
      this.now = now;
      this.fresh = false;
      this.mark(p);
      // step 이 촘촘하면(1 초에 10 칸 이상) 반올림하지 않는다 — 칸마다 멈칫거리지 않게. 정수 n 같은 것은 칸대로 간다.
      const smooth = p.play >= 10 * p.step;
      const tick = (time) => {
        if (this.now !== now) return;
        // 탭을 떠났다 오면 간격이 길어진다 — 한 번에 건너뛰지 않게 자른다
        if (now.last != null) now.v += p.play * Math.min(0.1, (time - now.last) / 1000);
        now.last = time;
        set(p, now.v, smooth);
        if (now.v >= p.max) { this.stop(); this.fresh = true; } else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    stop() {
      const p = this.now?.p;
      this.now = null;
      if (p) this.mark(p);
    },
    rewind() {
      this.fresh = true;
      if (this.now) this.start(this.now.p);
    },
  };

  const outputs = {};
  const sliders = {};
  const radios = {};
  for (const p of model.params) {
    if (p.newRow && controls.childElementCount) {
      const br = document.createElement('span');
      br.className = 'ix-break';
      controls.appendChild(br);
    }
    if (p.kind === 'choice') {
      // 고르기: 단추 묶음 (라디오 — 화살표 키로 옮겨 다닌다)
      const group = document.createElement('div');
      group.className = 'ix-choice';
      group.setAttribute('role', 'radiogroup');
      group.setAttribute('aria-label', p.name);
      radios[p.name] = p.choices.map((c, i) => {
        const opt = document.createElement('label');
        opt.className = 'ix-choice-opt';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = `${prefix}${p.name}`;
        input.value = String(i);
        input.addEventListener('change', () => { if (input.checked) { set(p, i); player.rewind(); } });
        const text = document.createElement('span');
        rich(text, c);
        opt.append(input, text);
        group.appendChild(opt);
        return input;
      });
      if (p.label != null) {
        // 이름(KaTeX)을 단추 묶음 앞에: c_i [x_{i-1} | x_i | …]
        const field = document.createElement('span');
        field.className = 'ix-choice-field';
        const nameEl = document.createElement('span');
        nameEl.className = 'ix-name';
        tex(nameEl, p.label);
        field.append(nameEl, group);
        controls.appendChild(field);
      } else controls.appendChild(group);
      continue;
    }
    if (p.kind !== 'slider') continue;
    const label = document.createElement('label');
    label.className = 'ix-slider';
    const nameEl = document.createElement('span');
    nameEl.className = 'ix-name';
    tex(nameEl, p.label ?? (GREEK.has(p.name) ? `\\${p.name}` : p.name.length > 1 ? `\\mathit{${p.name}}` : p.name));
    const input = document.createElement('input');
    input.type = 'range';
    // step 이 정수가 아니면 최댓값에 조금 여유를 둔다 — 브라우저가 칸의 합을 최댓값보다 크다고 보아 마지막 칸을 버리지 않게 (값은 snap 이 자른다)
    input.min = p.min; input.max = p.max + (Number.isInteger(p.step) ? 0 : p.step * 1e-6); input.step = p.step > 0 ? p.step : 'any';
    input.value = state[p.name];
    input.setAttribute('aria-label', p.name);
    input.addEventListener('input', () => { player.stop(); player.fresh = false; set(p, Number(input.value)); });
    if (IOS) dragTrack(input);
    const out = document.createElement('output');
    out.className = 'ix-value';
    // 숫자 칸은 가장 긴 값의 폭으로 고정한다 (3 → 12 처럼 자릿수가 바뀌어도 줄이 흔들리지 않게)
    const samples = [p.min, p.max, (p.min + p.max) / 2, p.min + (p.max - p.min) / 3];
    out.style.width = `${Math.max(...samples.map((v) => showParam(p, snap(p, v)).length)) + (p.step > 0 ? 0 : 1)}ch`;
    label.append(nameEl, input, out);
    if (p.play) {
      const field = document.createElement('span');
      field.className = 'ix-play-field';
      field.append(player.button(p), label);
      controls.appendChild(field);
    } else controls.appendChild(label);
    outputs[p.name] = out; sliders[p.name] = input;
  }

  // 그림 위 손잡이 (engine 의 model.handles): 보이는 점 + 손가락 크기의 투명한 히트 영역.
  //   axis  — 값 하나, 좌우로 (x 축 위 또는 y: 식 의 높이)
  //   curve — 값 하나 = 곡선의 매개변수, 끈 자리에서 가장 가까운 곡선 위 점
  //   plane — 값 둘 (u, v), 평면 어디로나
  const byName = Object.fromEntries(model.params.map((p) => [p.name, p]));
  const handleEls = model.handles.map((h, index) => {
    const ps = (h.kind === 'plane' ? h.params : [h.param]).map((n) => byName[n]);
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'ix-handle');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'slider');
    g.setAttribute('aria-label', h.kind === 'plane' ? `(${ps[0].name}, ${ps[1].name})` : ps[0].name);
    if (h.kind !== 'plane') { g.setAttribute('aria-valuemin', ps[0].min); g.setAttribute('aria-valuemax', ps[0].max); }
    g.innerHTML = `<circle class='ix-hit' r='30' fill='#fff' fill-opacity='0'/>${knobSvg(h)}`;
    if (h.pick) {
      // 범위 안의 빈 곳을 누르면 점이 그리로 간다. click 이라 손가락으로 미는 것은 그대로 스크롤이다
      const area = document.createElementNS(SVG_NS, 'rect');
      area.setAttribute('class', 'ix-pick');
      const [x0, x1, y1, y0] = [frame.sx(ps[0].min), frame.sx(ps[0].max), frame.sy(ps[1].min), frame.sy(ps[1].max)];
      const pad = 12; // 범위 끝을 겨눈 것도 받는다 (값은 set 이 범위로 자른다)
      for (const [k, v] of Object.entries({ x: x0 - pad, y: y0 - pad, width: x1 - x0 + 2 * pad, height: y1 - y0 + 2 * pad, fill: '#fff', 'fill-opacity': 0 })) area.setAttribute(k, v);
      area.addEventListener('click', (e) => moveTo(e));
      handleG.prepend(area);
    }
    handleG.appendChild(g);
    let dragging = false;
    const toView = (e) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      return new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    };
    const moveTo = (e) => {
      const pt = toView(e);
      if (!pt) return;
      if (h.kind === 'axis') set(ps[0], frame.ix(pt.x));
      else if (h.kind === 'plane') { set(ps[0], frame.ix(pt.x)); set(ps[1], frame.iy(pt.y)); }
      else set(ps[0], nearestOnCurve(model, state, frame, index, pt.x, pt.y));
    };
    g.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      g.setPointerCapture(e.pointerId);
      g.classList.add('ix-dragging');
      e.preventDefault();
    });
    // iOS Safari 는 svg 요소의 touch-action 을 믿기 어렵다 — 손잡이 위 터치는 스크롤로 넘기지 않는다
    g.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    g.addEventListener('pointermove', (e) => { if (dragging) moveTo(e); });
    const end = () => { dragging = false; g.classList.remove('ix-dragging'); };
    g.addEventListener('pointerup', (e) => { if (dragging && h.pick) moveTo(e); end(); }); // 손잡이 바로 옆을 누른 것도 옮긴다
    g.addEventListener('pointercancel', end);
    // 키보드: 화살표 한 칸 = step (없으면 범위의 1%), Shift 는 10 칸. 평면 점은 ←→ 가 u, ↑↓ 가 v.
    g.addEventListener('keydown', (e) => {
      const big = e.shiftKey ? 10 : 1;
      const stepOf = (p) => (p.step > 0 ? p.step : (p.max - p.min) / 100) * big;
      const [pu, pv] = ps;
      const moves = h.kind === 'plane'
        ? { ArrowRight: [pu, 1], ArrowLeft: [pu, -1], ArrowUp: [pv, 1], ArrowDown: [pv, -1] }
        : { ArrowRight: [pu, 1], ArrowUp: [pu, 1], ArrowLeft: [pu, -1], ArrowDown: [pu, -1] };
      if (e.key in moves) { const [p, sgn] = moves[e.key]; set(p, state[p.name] + sgn * stepOf(p)); }
      else if (h.kind !== 'plane' && e.key === 'Home') set(pu, pu.min);
      else if (h.kind !== 'plane' && e.key === 'End') set(pu, pu.max);
      else return;
      e.preventDefault();
    });
    return { g, ps };
  });

  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'ix-reset';
  reset.textContent = '↺';
  reset.title = isKo() ? '처음 상태로' : 'Reset';
  reset.setAttribute('aria-label', reset.title);
  reset.addEventListener('click', () => { player.stop(); player.fresh = true; Object.assign(state, initial); draw(); });
  figure.appendChild(reset); // 그림 오른쪽 위에 겹친다 (처음 상태에서는 숨김 — 줄을 밀지 않으므로 나타나도 된다)

  // 모듈이 더하는 조작 (space 의 돌리기)
  for (const m of loaded) m.mount?.({ model, state, svg, stage, figure, handleG, frame, set, ko: isKo() });

  // 범례: 그림 상자 안, svg 바로 아래. 견본이 팔레트 속성 색이라 figure.diagram 안에 있어야 테마 색을 받는다.
  const legendEls = model.legend.map((e) => {
    const item = document.createElement('span');
    item.className = 'ix-legend-item';
    const sw = document.createElementNS(SVG_NS, 'svg');
    sw.setAttribute('class', 'ix-swatch');
    sw.setAttribute('viewBox', `0 0 ${SWATCH.W} ${SWATCH.h}`);
    sw.setAttribute('aria-hidden', 'true');
    sw.innerHTML = e.swatch;
    const label = document.createElement('span');
    label.className = 'ix-legend-label';
    item.append(sw, label);
    return { item, label };
  });
  if (legendEls.length) {
    const legend = document.createElement('div');
    legend.className = 'ix-legend';
    legend.append(...legendEls.map((l) => l.item));
    figure.insertBefore(legend, reset);
    reserveLegendWidth(model, initial, legendEls);
  }

  const readoutEls = model.readouts.map(() => {
    const el = document.createElement('div');
    el.className = 'ix-readout';
    el.setAttribute('aria-live', 'polite');
    return el;
  });
  readoutBox.append(...readoutEls);

  let pending = false;
  function set(p, v, exact = false) {
    const next = exact ? Math.min(p.max, Math.max(p.min, v)) : snap(p, v);
    if (next === state[p.name]) return;
    state[p.name] = next;
    if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; draw(); }); }
  }

  // 그림 속 글자: 같은 자리 번호의 글자가 그대로면 KaTeX 를 다시 돌리지 않고 자리만 옮긴다
  const labelEls = [];
  function drawLabels(labels) {
    labels.forEach((l, i) => {
      let el = labelEls[i];
      if (!el) {
        el = labelEls[i] = document.createElement('span');
        el.className = 'ix-label';
        labelLayer.appendChild(el);
      }
      el.hidden = false;
      if (el.dataset.tex !== l.tex) { el.dataset.tex = l.tex; tex(el, l.tex); }
      el.dataset.pos = l.pos;
      el.dataset.style = l.style;
      el.style.left = `${(100 * l.x) / frame.W}%`;
      el.style.top = `${(100 * l.y) / frame.H}%`;
    });
    for (let i = labels.length; i < labelEls.length; i++) labelEls[i].hidden = true;
  }

  const lastTex = [], lastLegend = [];
  function draw() {
    let out;
    try { out = render(model, state, frame); }
    catch (e) { console.error('[interactive]', e); return; }
    sceneG.innerHTML = out.scene;
    drawLabels(out.labels);
    out.handles.forEach((pos, i) => {
      const { g, ps } = handleEls[i];
      g.style.display = pos ? '' : 'none'; // 자리가 정의되지 않는 값에서는 숨긴다
      if (!pos) return;
      g.setAttribute('transform', `translate(${pos.x} ${pos.y})`);
      if (ps.length === 1) g.setAttribute('aria-valuenow', state[ps[0].name]);
      else g.setAttribute('aria-valuetext', `(${formatParam(ps[0], state[ps[0].name])}, ${formatParam(ps[1], state[ps[1].name])})`);
    });
    for (const p of model.params) {
      if (radios[p.name]) radios[p.name].forEach((r, i) => { r.checked = i === state[p.name]; });
      const input = sliders[p.name];
      if (!input) continue;
      input.value = state[p.name];
      input.style.setProperty('--ix-fill', `${(100 * (state[p.name] - p.min)) / (p.max - p.min)}%`);
      outputs[p.name].textContent = showParam(p, state[p.name]);
    }
    out.readouts.forEach((t, i) => { if (lastTex[i] !== t) { lastTex[i] = t; tex(readoutEls[i], t); } });
    out.legend.forEach((t, i) => { if (lastLegend[i] !== t) { lastLegend[i] = t; tex(legendEls[i].label, t); } });
    reset.hidden = model.params.every((p) => state[p.name] === initial[p.name]);
  }
  draw();
}

async function boot() {
  for (const root of document.querySelectorAll('.ix[data-ix]')) {
    // 태그 출력만: 댓글 영역은 건너뛴다
    if (root.closest('.page__comments') || root.classList.contains('ix-live')) continue;
    mount(root).catch((e) => {
      root.classList.add('ix-failed');
      console.error('[interactive] 정적 그림으로 남긴다:', e);
    });
  }
}

boot();
