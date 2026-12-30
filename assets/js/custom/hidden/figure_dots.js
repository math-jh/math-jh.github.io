/* 그림을 점자 글자(U+2800–28FF, 한 칸에 가로 2 세로 4 점)로 찍는다. terminal.js 가 그림이 든 글을 처음
 * open 할 때 불러온다.
 *
 * plan(그림, 설정) 은 크기와 글자 자리를 바로 정해 주고, 점은 draw(plan) 이 나중에(화면에 들어올 때) 찍는다.
 * 크기를 먼저 알아야 본문이 밀리지 않는다. 글자끼리 겹쳐 읽지 못할 그림이면 plan 이 null 을 주고, 쓰는 쪽은
 * 설명 상자를 대신 보인다.
 *
 * 그림 속 글자는 점으로 찍으면 못 읽으므로 점에서는 빼고 그 자리에 문자로 놓는다.
 *   인터랙티브 그림   엔진이 labels 로 TeX 와 자리를 준다. 처음 상태의 장면을 그린다
 *   dvisvgm 그림     글자가 외곽선(<use href='#g2-102'>)뿐이라 figure_glyphs.js 의 표로 어느 글자인지 찾는다
 * 화살촉도 점으로는 방향이 보이지 않아 → ↘ 같은 글자로 놓는다.
 *
 * 색은 넷뿐이다: text(잉크) dim(회색) brass(강조) 와 옅은 채움. 그림을 빨강 초록 파랑 채널에 나누어 칠한 뒤
 * 채널을 읽어 색을 정한다. 옅은 채움은 다 찍으면 선이 묻히므로 성긴 무늬로만 남기고, 흰색은 지우개로 쓴다.
 */
(function (root) {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var INK = 0, DIM = 1, BRASS = 2, NAMES = ['text', 'dim', 'brass'];
  var FINE = 3;                                    // 점 하나를 가로세로 몇 칸으로 나누어 그릴지

  // ── 색 ──

  // 색 이름 → { tone, pale } 이나 null(칠하지 않음), 'erase'(흰색)
  function tone(color, opacity) {
    if (!color || color === 'none' || color === 'transparent' || opacity < 0.03) return null;
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color), r = 0, g = 0, b = 0;
    if (m) {
      var hex = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
      r = parseInt(hex.slice(0, 2), 16);
      g = parseInt(hex.slice(2, 4), 16);
      b = parseInt(hex.slice(4, 6), 16);
    } else if (color === 'white') r = g = b = 255;
    var light = (0.3 * r + 0.59 * g + 0.11 * b) / 255, vivid = Math.max(r, g, b) - Math.min(r, g, b);
    if (light > 0.985) return opacity > 0.6 ? 'erase' : null;
    var seen = 1 - (1 - light) * opacity;          // 흰 바탕에 놓였을 때의 밝기
    return { tone: vivid > 24 ? BRASS : light < 0.38 && opacity > 0.75 ? INK : DIM, pale: seen > 0.66, deep: seen < 0.8 };
  }
  // 선명한 것은 채널을 가득, 옅은 채움은 덜. 그중 짙은 것(3D 면의 그늘)은 조금 더
  function paint(t) { return t === 'erase' ? '#000' : ['#f00', '#00f', '#0f0'][t.tone]; }
  function faint(t) { return t === 'erase' ? '#000' : (t.deep ? ['#600', '#006', '#060'] : ['#400', '#004', '#040'])[t.tone]; }

  // ── SVG 읽기 ──

  function times(a, b) {
    return [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
  }
  function matrix(text) {
    var out = [1, 0, 0, 1, 0, 0], re = /(\w+)\(([^)]*)\)/g, m;
    while ((m = re.exec(text || ''))) {
      var v = m[2].trim().split(/[\s,]+/).map(Number), k = m[1], a;
      if (k === 'matrix') out = times(out, v);
      else if (k === 'translate') out = times(out, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (k === 'scale') out = times(out, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (k === 'rotate') {
        a = v[0] * Math.PI / 180;
        out = times(times(times(out, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      }
    }
    return out;
  }
  // 경로가 지나는 점들. 화살촉과 글자꼴의 크기를 재는 데만 쓰므로 곡선의 끝점만 본다
  function pointsOf(d) {
    var out = [], x = 0, y = 0, sx = 0, sy = 0, re = /([a-zA-Z])([^a-zA-Z]*)/g, m;
    while ((m = re.exec(d || ''))) {
      var c = m[1], up = c.toUpperCase(), rel = c !== up, v = (m[2].match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || []).map(Number);
      var n = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7 }[up];
      if (up === 'Z') { x = sx; y = sy; continue; }
      if (!n) return out;
      for (var i = 0; i + n <= v.length; i += n) {
        if (up === 'H') x = (rel ? x : 0) + v[i];
        else if (up === 'V') y = (rel ? y : 0) + v[i];
        else { x = (rel ? x : 0) + v[i + n - 2]; y = (rel ? y : 0) + v[i + n - 1]; }
        if (up === 'M' && !i) { sx = x; sy = y; }
        out.push([x, y]);
      }
    }
    return out;
  }
  function boxOf(points) {
    var b = [Infinity, Infinity, -Infinity, -Infinity];
    points.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; });
    return b;
  }

  var SIZES = [5, 6, 7, 8, 9, 10, 12, 14.4, 17.28, 20.74];
  // 글자꼴이 어느 글자인지: { ch, size: 글자 크기, box }. 표에 없는 꼴이면 null, 글자로 옮기지 않을 꼴이면 ch 가 빈 글자
  function glyphOf(path, table) {
    var code = /-(\d+)$/.exec(path.id), rows = code && table[code[1]], points = pointsOf(path.getAttribute('d'));
    if (!rows || points.length < 2) return null;
    var b = boxOf(points), w = b[2] - b[0], h = b[3] - b[1], side = Math.max(w, h) || 1, best = null, least = 13;
    rows.forEach(function (r) {
      var off = Math.max(Math.abs(w / side * 200 - r[1]), Math.abs(h / side * 200 - r[2]), Math.abs(b[0] / side * 200 - r[3]));
      if (off > 8) return;
      // 모양이 비슷한 { 와 𝔣 같은 것은 글자 크기로 가린다. 맞는 글꼴이면 5pt 나 10pt 처럼 떨어진다
      var pt = side / r[4] * 1000 / 0.99626;
      off += Math.min(6, 80 * Math.min.apply(null, SIZES.map(function (s) { return Math.abs(pt / s - 1); })));
      if (off < least) { least = off; best = r; }
    });
    return best ? { ch: best[0], size: side / best[4] * 1000, box: b } : null;
  }

  // SVG 를 채널 색으로 다시 칠한 사본으로 바꾸면서 글자와 화살촉을 떼어 낸다
  function dissect(svg, table) {
    var view = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
    if (view.length !== 4 || !(view[2] > 0) || !(view[3] > 0)) return null;
    var copy = svg.cloneNode(true), known = {}, tips = [], texts = [], lost = 0, read = 0;
    copy.querySelectorAll('defs path[id]').forEach(function (p) { known[p.id] = table ? glyphOf(p, table) : null; });
    (function walk(node, up) {
      var gathered = [];
      Array.prototype.slice.call(node.children).forEach(function (n) {
        var tag = n.tagName.toLowerCase();
        if (/^(defs|clippath|mask|style|title|desc)$/.test(tag)) return;
        var get = function (name, now) { var v = n.getAttribute(name); return v == null || v === 'inherit' ? now : v; };
        var own = {
          fill: get('fill', up.fill), stroke: get('stroke', up.stroke), width: +get('stroke-width', up.width),
          fo: n.hasAttribute('fill-opacity') ? +n.getAttribute('fill-opacity') : up.fo, so: n.hasAttribute('stroke-opacity') ? +n.getAttribute('stroke-opacity') : up.so,
          all: up.all * +(n.getAttribute('opacity') || 1), at: times(up.at, matrix(n.getAttribute('transform')))
        };
        if (tag === 'g' || tag === 'svg' || tag === 'a') { n.removeAttribute('opacity'); walk(n, own); return; }
        var fill = tone(own.fill, own.fo * own.all), stroke = tone(own.stroke, own.so * own.all);
        if (tag === 'use') {
          var id = (n.getAttribute('href') || n.getAttribute('xlink:href') || '').slice(1), glyph = known[id];
          if (glyph && glyph.ch) {
            read++;
            var x = +(n.getAttribute('x') || 0), y = +(n.getAttribute('y') || 0), k = Math.sqrt(Math.abs(own.at[0] * own.at[3] - own.at[1] * own.at[2])), a = own.at;
            var px = function (u, v) { return a[0] * u + a[2] * v + a[4]; }, py = function (u, v) { return a[1] * u + a[3] * v + a[5]; };
            gathered.push({ ch: glyph.ch, size: glyph.size * k, base: py(x, y), left: px(x + glyph.box[0], y), right: px(x + glyph.box[2], y), top: py(x, y + glyph.box[1]), bottom: py(x, y + glyph.box[3]), c: fill && fill !== 'erase' ? NAMES[fill.tone] : 'text' });
            n.remove();
            return;
          }
          if (id in known && !glyph) lost++;
          stroke = null;                           // 글자를 굵게 하려고 두른 가는 테두리
          n.removeAttribute('stroke');
        }
        if (tag === 'text') { texts.push(plainText(n, own)); n.remove(); return; }
        var pts = null;
        if (tag === 'path') {
          pts = pointsOf(n.getAttribute('d')).map(function (p) { return [own.at[0] * p[0] + own.at[2] * p[1] + own.at[4], own.at[1] * p[0] + own.at[3] * p[1] + own.at[5]]; });
          var tip = /z\s*$/i.test(n.getAttribute('d') || '') && pts.length >= 3 && pts.length <= 6 && tipOf(pts, view);
          if (tip && (fill || stroke) && fill !== 'erase' && stroke !== 'erase') {
            var t = fill || stroke;
            if (!tips.some(function (o) { return Math.abs(o.x - tip.x) + Math.abs(o.y - tip.y) < 0.5; })) tips.push({ x: tip.x, y: tip.y, turn: tip.turn, c: NAMES[t.tone] });
            n.remove();
            return;
          }
        }
        if (fill && own.fill === own.stroke) stroke = null;  // 조각 사이의 틈을 메우려고 두른 같은 색의 선
        n.setAttribute('fill', fill ? (fill.pale || large(n, view, own.at) ? faint(fill) : paint(fill)) : 'none');
        n.removeAttribute('fill-opacity');
        n.removeAttribute('stroke-opacity');
        n.removeAttribute('opacity');
        if (stroke) {
          n.setAttribute('stroke', paint(stroke));
          n.setAttribute('data-w', own.width);
          if (pts && pts.length === 2 && !own.at[1] && !own.at[2]) { // 가로선과 세로선은 점의 가운데로 옮겨 한 줄로 찍는다
            if (Math.abs(pts[0][0] - pts[1][0]) < 0.01) n.setAttribute('data-snap', 'x ' + pts[0][0] + ' ' + own.at[0]);
            else if (Math.abs(pts[0][1] - pts[1][1]) < 0.01) n.setAttribute('data-snap', 'y ' + pts[0][1] + ' ' + own.at[3]);
          }
          if (stroke.pale || (n.hasAttribute('vector-effect') && own.width < 0.7)) n.setAttribute('data-thin', ''); // 격자선과 가려진 선
        } else n.setAttribute('stroke', 'none');
      });
      if (gathered.length) texts = texts.concat(clusters(gathered));
    })(copy, { fill: svg.getAttribute('fill') || '#000', stroke: svg.getAttribute('stroke') || 'none', width: 1, fo: 1, so: 1, all: 1, at: [1, 0, 0, 1, 0, 0] });
    copy.querySelectorAll('defs path, defs path[id]').forEach(function (p) { p.removeAttribute('fill'); });
    return { svg: copy, view: view, texts: texts.filter(Boolean), tips: tips, lost: lost, read: read };
  }
  function large(n, view, at) {                    // 색이 진해도 넓은 칠은 무늬로 (막대, 영역)
    var tag = n.tagName.toLowerCase(), k = Math.sqrt(Math.abs(at[0] * at[3] - at[1] * at[2])), w, h;
    if (tag === 'rect') { w = +n.getAttribute('width'); h = +n.getAttribute('height'); }
    else if (tag === 'circle') w = h = 2 * n.getAttribute('r');
    else if (tag === 'ellipse') { w = 2 * n.getAttribute('rx'); h = 2 * n.getAttribute('ry'); }
    else { var b = boxOf(pointsOf(n.getAttribute('d'))); w = b[2] - b[0]; h = b[3] - b[1]; }
    return Math.min(w, h) * k > view[2] * 0.04;
  }
  function tipOf(pts, view) {                      // 화살촉이면 { x, y, turn: 가리키는 방향 }. 첫 점이 끝이다
    var b = boxOf(pts), size = Math.max(b[2] - b[0], b[3] - b[1]), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2;
    if (size > Math.max(7, view[2] * 0.03) || size < 0.5) return null;
    var cx = 0, cy = 0;
    pts.forEach(function (p) { cx += p[0] / pts.length; cy += p[1] / pts.length; });
    var dx = pts[0][0] - cx, dy = pts[0][1] - cy, far = Math.sqrt(dx * dx + dy * dy);
    if (pts.every(function (p) { return pts.some(function (q) { return Math.abs(2 * x - p[0] - q[0]) + Math.abs(2 * y - p[1] - q[1]) < size * 0.05; }); })) return null; // 동그란 점
    if (far < size * 0.25) return null;            // 끝이 뾰족하지 않으면 마름모나 네모 점이다
    return { x: x, y: y, turn: Math.atan2(-dy, dx) };
  }
  function plainText(n, own) {                     // 정적 그림의 <text>. 첨자는 baseline-shift 로 되어 있다
    var bits = [], anchor = n.getAttribute('text-anchor') || 'start', t = tone(own.fill, 1);
    n.childNodes.forEach(function (s) {
      var shift = s.nodeType === 1 && s.getAttribute('baseline-shift');
      bits.push(shift ? { up: shift === 'super', t: s.textContent } : { t: s.textContent });
    });
    var x = +(n.getAttribute('x') || 0), y = +(n.getAttribute('y') || 0) - 7, a = own.at;
    return { bits: bits, x: a[0] * x + a[2] * y + a[4], y: a[1] * x + a[3] * y + a[5], side: anchor === 'end' ? 'left' : anchor === 'middle' ? '' : 'right', row: 0, c: t && t !== 'erase' ? NAMES[t.tone] : 'text' };
  }

  // 한 마디(tikz 의 node)에 든 글자들을 가까운 것끼리 묶어 { items, x, y } 로
  function clusters(list) {
    var out = [], big = Math.max.apply(null, list.map(function (g) { return g.size; }));
    list.forEach(function (g) {                    // 큰 연산자와 큰 괄호는 기준선 아래로 매달려 있다
      if (g.top > g.base - big * 0.2 && g.bottom > g.base + big * 0.5) g.base = (g.top + g.bottom) / 2 + big * 0.25;
    });
    list.sort(function (a, b) { return a.left - b.left; });
    list.forEach(function (g) {
      var near = out.filter(function (o) {
        var last = o.items[o.items.length - 1], size = Math.max(g.size, o.size);
        return g.left - o.right < size * 0.75 && (Math.abs(g.base - o.base) < size * 0.62 || Math.abs(g.base - last.base) < size * 0.2);
      })[0];
      if (!near) { out.push({ items: [g], right: g.right, base: g.base, size: g.size }); return; }
      near.items.push(g);
      near.right = Math.max(near.right, g.right);
      if (g.size > near.size * 1.15) { near.size = g.size; near.base = g.base; }
    });
    return out.map(function (o) {
      var b = [Infinity, Infinity, -Infinity, -Infinity];
      o.items.forEach(function (g) { b = [Math.min(b[0], g.left), Math.min(b[1], g.top), Math.max(b[2], g.right), Math.max(b[3], g.bottom)]; });
      return { items: o.items, x: (b[0] + b[2]) / 2, y: o.base - o.size * 0.25, wide: b[2] - b[0], side: '', row: 0, c: o.items[0].c };
    });
  }
  // 글자들 → 한 줄. 작은 글자는 기준선보다 위면 위첨자, 아래면 아래첨자
  function spell(items, math) {
    var size = Math.max.apply(null, items.map(function (g) { return g.size; })), main = items.filter(function (g) { return g.size > size * 0.85; });
    var base = main.map(function (g) { return g.base; }).sort(function (a, b) { return a - b; })[main.length >> 1], out = '', last = null, i = 0;
    while (i < items.length) {
      var g = items[i], level = where(g);
      if (!level) {
        if (last && g.left - last.right > size * 0.19 && !/[,(]$/.test(out)) out += ' ';
        else if (/,$/.test(out)) out += ' ';
        out += g.ch;
        last = g;
        i++;
        continue;
      }
      var up = [], down = [];                      // 위아래 첨자가 가로로 겹쳐 있으면 섞여 들어온다
      for (; i < items.length && where(items[i]); i++) { (where(items[i]) > 0 ? up : down).push(items[i]); last = items[i]; }
      if (up.length && up.every(function (u) { return u.ch === '′'; })) { out += up.map(function (u) { return u.ch; }).join(''); up = []; }
      if (down.length) out += math.mark(spell(down, math).replace(/ /g, ''), false);
      if (up.length) out += math.mark(spell(up, math).replace(/ /g, ''), true);
    }
    return out;
    function where(g) { return g.size > size * 0.85 && Math.abs(g.base - base) < size * 0.2 ? 0 : g.base < base - size * 0.15 ? 1 : g.base > base + size * 0.08 ? -1 : 0; }
  }

  // ── 자리 정하기 ──

  var CROWDED = 1.35;                              // 글자에 필요한 폭이 이만큼 넘치면 글자와 선이 엉킨다
  // figure: { svg } 나 { image, width, height }, 그리고 ratio(본문 폭에 대한 비율), labels(엔진이 준 글자)
  // set: { cols, rows: 최대 크기, tall: 한 칸의 높이 ÷ 폭, math, size, table }
  function plan(figure, set) {
    var got = figure.svg ? dissect(figure.svg, set.table) : null, view = got ? got.view : [0, 0, figure.width, figure.height];
    if ((figure.svg && !got) || !(view[2] > 0)) return no('크기를 모름');
    if (got && got.lost > got.read * 0.15) return no('모르는 글자 ' + got.lost); // 한글처럼 표에 없는 글자가 많은 그림
    var labels = (got ? got.texts : []).concat(figure.labels || []), natural = 0;
    labels.forEach(function (l) {
      l.text = l.items ? spell(l.items, set.math) : l.bits ? l.bits.map(function (b) { return b.up == null ? b.t : set.math.mark(b.t, b.up); }).join('') : l.text;
      l.text = l.text.trim();
      l.w = set.size(l.text);
    });
    labels = labels.filter(function (l) { return l.w; });
    var glyphs = labels.filter(function (l) { return l.items && l.w > 2; }).map(function (l) { return l.w / l.wide; }).sort(function (a, b) { return a - b; });
    // 글자가 많은 그림은 가장 빽빽한 글자들이 제 폭에 들어갈 만큼 키운다
    if (glyphs.length) natural = view[2] * glyphs[Math.floor(glyphs.length * 0.7)];
    else if (labels.some(function (l) { return l.items; })) natural = view[2] / 5; // 10pt 글자 하나의 폭
    var least = natural;
    natural = Math.max(natural, Math.min(natural * 1.5, set.cols * 0.7)); // 작은 그림은 화살표와 그 위의 글자가 다른 줄에 놓이게
    var w = Math.max(figure.ratio * set.cols, natural, got && !got.texts.length ? 40 : 0);
    w = Math.min(w, set.cols - 1, set.rows * set.tall * view[2] / view[3]);
    w = Math.max(4, Math.round(w));
    var h = Math.max(1, Math.round(w * view[3] / view[2] / set.tall));
    var p = { w: w, h: h, view: view, svg: got && got.svg, image: figure.image, legend: figure.legend || [], crowd: least / w };
    p.tips = (got ? got.tips : []).map(function (t) {
      return { x: clamp(Math.floor((t.x - view[0]) / view[2] * w), 0, w - 1), y: clamp(Math.floor((t.y - view[1]) / view[3] * h), 0, h - 1), t: '→↗↑↖←↙↓↘'[(Math.round(t.turn / (Math.PI / 4)) + 8) % 8], c: t.c };
    });
    p.labels = labels.map(function (l) {
      var x = (l.x - view[0]) / view[2] * w, y = (l.y - view[1]) / view[3] * h;
      x = l.side === 'left' ? x - l.w - 0.4 : l.side === 'right' ? x + 0.6 : x - l.w / 2;
      return { t: l.text, w: l.w, x: clamp(Math.round(x), 0, Math.max(0, w - l.w)), y: clamp(Math.floor(y) + (l.row || 0), 0, h - 1), fine: y, c: l.c || 'text', fixed: !!l.items };
    });
    // 맨 윗줄에 화살표와 그 위의 글자가 같이 걸리면 한 줄을 더 준다
    var top = p.labels.filter(function (l) { return l.fixed && l.fine < 1; }).map(function (l) { return l.fine; });
    if (Math.max.apply(null, top) - Math.min.apply(null, top) > 0.2 && h < set.rows) {
      p.h++;
      p.view = [view[0], view[1] - view[3] / h, view[2], view[3] * (h + 1) / h];
      p.labels.concat(p.tips).forEach(function (l) { l.y++; l.fine++; });
    }
    if (!settle(p)) return no('글자가 겹침');
    // 글자 사이에 화살표가 놓일 자리가 없으면 이어 붙은 글자들로만 보인다
    if (p.crowd > CROWDED && (p.crowd > 2.5 || tight(p.labels) > p.labels.length * 0.25)) return no('폭이 ' + Math.round(least) + '칸은 되어야 함');
    return p;
  }
  function tight(labels) {
    return labels.filter(function (l) { return labels.some(function (o) { return o !== l && o.y === l.y && o.x >= l.x && o.x - l.x - l.w < 4; }); }).length;
  }
  function no(why) { api.why = why; return null; }
  function clamp(v, low, high) { return Math.max(low, Math.min(high, v)); }
  // 같은 줄에서 겹치는 글자를 옆이나 위아래로 조금 민다. 그래도 겹치면 이 그림은 글자로 읽을 수 없다
  function settle(p) {
    var done = [], bad = 0;
    p.labels.sort(function (a, b) { return b.w - a.w; });
    p.labels.forEach(function (l) {
      if (l.w > p.w) { bad += 2; return; }
      var tries = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [2, 0], [-2, 0], [3, 0], [-3, 0], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 1], [-2, 1], [2, -1], [-2, -1]];
      if (!l.fixed) tries.push([4, 0], [-4, 0], [0, 2], [0, -2]); // 곡선의 이름은 조금 떨어져 있어도 된다
      var spot = tries.filter(function (t) {
        var x = l.x + t[0], y = l.y + t[1];
        return x >= 0 && x + l.w <= p.w && y >= 0 && y < p.h && !done.some(function (o) { return o.y === y && x < o.x + o.w + (l.w > 1 && o.w > 1 ? 1 : 0) && o.x < x + l.w + (l.w > 1 && o.w > 1 ? 1 : 0); });
      })[0];
      if (!spot) { bad++; return; }
      l.x += spot[0];
      l.y += spot[1];
      done.push(l);
    });
    p.labels = done;
    return bad <= done.length * 0.08;
  }

  // ── 점 찍기 ──

  function picture(p) {                            // 그림을 칠한 canvas 의 화소
    var w = p.w * 2 * FINE, h = p.h * 4 * FINE, image = new Image(), url = p.image;
    if (p.svg) {
      var dot = p.view[2] / (p.w * 2);             // 점 하나의 폭(그림 좌표). 이보다 가는 선은 끊겨 보인다
      p.svg.querySelectorAll('[data-w]').forEach(function (n) {
        var k = scaleOf(n, p.svg);
        n.setAttribute('stroke-width', Math.max(+n.getAttribute('data-w') * (n.getAttribute('vector-effect') ? dot / 2.2 : 1), dot * 1.05) / k);
        n.removeAttribute('vector-effect');
        n.removeAttribute('data-w');
        var thin = n.hasAttribute('data-thin'), dash = thin ? [1.2, 2.8] : n.getAttribute('stroke-dasharray') && [2.5, 2.5];
        if (dash) {                                // 촘촘한 점선은 점으로 찍으면 이어지고, 옅은 선은 다 찍으면 진한 선과 같아진다
          n.setAttribute('stroke-dasharray', dash[0] * dot / k + ' ' + dash[1] * dot / k);
          n.setAttribute('stroke-linecap', 'butt');
        }
        n.removeAttribute('data-thin');
        var snap = (n.getAttribute('data-snap') || '').split(' '), side = snap[0] === 'x' ? 0 : 1;
        if (snap[1]) {
          var step = side ? p.view[3] / (p.h * 4) : dot, u = (snap[1] - p.view[side]) / step, move = (Math.floor(u) + 0.5 - u) * step / snap[2];
          n.setAttribute('transform', (n.getAttribute('transform') || '') + ' translate(' + (side ? '0 ' + move : move + ' 0') + ')');
        }
        n.removeAttribute('data-snap');
      });
      p.svg.removeAttribute('style');
      p.svg.setAttribute('viewBox', p.view.join(' '));
      p.svg.setAttribute('xmlns', NS);
      p.svg.setAttribute('width', w);
      p.svg.setAttribute('height', h);
      p.svg.setAttribute('preserveAspectRatio', 'none');
      url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(p.svg));
      p.svg = null;
    }
    return new Promise(function (resolve, reject) {
      image.onload = resolve;
      image.onerror = function () { reject(new Error('그림을 그리지 못함')); };
      image.src = url;
    }).then(function () {
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      var pen = canvas.getContext('2d', { willReadFrequently: true });
      pen.fillStyle = p.image ? '#fff' : '#000';
      pen.fillRect(0, 0, w, h);
      pen.drawImage(image, 0, 0, w, h);
      return pen.getImageData(0, 0, w, h).data;
    });
  }
  function scaleOf(n, top) {
    var k = 1;
    for (; n && n !== top; n = n.parentNode) { var m = matrix(n.getAttribute('transform')); k *= Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 1; }
    return k;
  }

  // 점마다 0(없음) 이나 1 + 색
  function dots(p, data) {
    var W = p.w * 2, H = p.h * 4, out = new Uint8Array(W * H), n = FINE * FINE, x, y, i, j, at;
    if (p.image) return shade(p, data, out);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var full = [0, 0, 0], thin = [0, 0, 0], sum = 0;
      for (j = 0; j < FINE; j++) for (i = 0; i < FINE; i++) {
        at = ((y * FINE + j) * W * FINE + x * FINE + i) * 4;
        for (var c = 0; c < 3; c++) {
          var v = data[at + c];
          if (v > 110) full[c] += v / 255;             // 점의 경계에 걸친 선도 어느 한쪽에는 남게
          else if (v > 40) { thin[c]++; sum += v; }
        }
      }
      var most = Math.max(full[0], full[1], full[2]);
      if (full[0] + full[1] + full[2] >= n * 0.4) out[y * W + x] = 1 + tones(full.indexOf(most));
      else if (thin[0] + thin[1] + thin[2] > n * 0.6 && (sum / (thin[0] + thin[1] + thin[2]) > 84 ? !(y % 2) && !((x + (y % 4 ? 2 : 0)) % 4) : !(y % 4) && !((x + (y % 8 ? 2 : 0)) % 4))) out[y * W + x] = 8 + tones(thin.indexOf(Math.max(thin[0], thin[1], thin[2])));
    }
    return out;
    function tones(channel) { return [INK, BRASS, DIM][channel]; }
  }
  // 색을 뒤집어 보이는 그림(png, 명암이 든 svg)은 어두운 만큼 점을 찍는다
  function shade(p, data, out) {
    var W = p.w * 2, H = p.h * 4, dark = new Float32Array(W * H), x, y, i, j;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var sum = 0;
      for (j = 0; j < FINE; j++) for (i = 0; i < FINE; i++) {
        var at = ((y * FINE + j) * W * FINE + x * FINE + i) * 4;
        sum += 1 - (0.3 * data[at] + 0.59 * data[at + 1] + 0.11 * data[at + 2]) / 255;
      }
      dark[y * W + x] = sum / (FINE * FINE);
    }
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) { // 남은 밝기를 옆 점에 넘긴다
      var k = y * W + x, on = dark[k] > 0.5, rest = dark[k] - (on ? 1 : 0);
      if (on) out[k] = 1;
      if (x + 1 < W) dark[k + 1] += rest * 7 / 16;
      if (y + 1 < H) {
        if (x) dark[k + W - 1] += rest * 3 / 16;
        dark[k + W] += rest * 5 / 16;
        if (x + 1 < W) dark[k + W + 1] += rest / 16;
      }
    }
    return out;
  }

  var BITS = [[1, 8], [2, 16], [4, 32], [64, 128]];
  // 줄의 배열: [{ t, c }]. 줄마다 폭이 꼭 w 칸이다
  function draw(p) {
    return picture(p).then(function (data) {
      var on = dots(p, data), W = p.w * 2, cells = [], y, x;
      for (y = 0; y < p.h; y++) {
        cells.push([]);
        for (x = 0; x < p.w; x++) {
          var bits = 0, votes = [0, 0, 0];
          for (var j = 0; j < 4; j++) for (var i = 0; i < 2; i++) {
            var v = on[(y * 4 + j) * W + x * 2 + i];
            if (!v) continue;
            bits |= BITS[j][i];
            votes[(v - 1) % 7] += v > 7 ? 0.1 : 1;   // 옅은 채움은 선의 색을 바꾸지 못한다
          }
          cells[y].push(bits ? { t: String.fromCharCode(0x2800 + bits), c: votes[0] + votes[1] + votes[2] < 1 ? 'dim' : NAMES[votes.indexOf(Math.max.apply(null, votes))], n: bits } : { t: ' ', c: 'text', n: 0 });
        }
      }
      p.tips.forEach(function (t) { cells[t.y][t.x] = { t: t.t, c: t.c, n: 0 }; });
      p.labels.forEach(function (l) { l.y = clear(cells, p, l); });
      p.labels.forEach(function (l) {
        for (var k = 0; k < l.w; k++) cells[l.y][l.x + k] = { t: k ? '' : l.t, c: l.c, n: 0 };
      });
      return cells.map(function (row) {
        return row.reduce(function (out, cell) {
          var last = out[out.length - 1];
          if (last && (last.c === cell.c || cell.t === ' ' || !cell.t)) last.t += cell.t;
          else out.push({ t: cell.t, c: cell.c });
          return out;
        }, []);
      });
    });
  }
  // 화살표에 붙은 글자가 선과 같은 줄에 걸리면 선에서 먼 쪽 줄로 옮긴다
  function clear(cells, p, l) {
    if (!l.fixed || !busy(l.y)) return l.y;
    var up = l.fine - l.y < 0.5 ? -1 : 1, order = [l.y + up, l.y - up];
    for (var i = 0; i < 2; i++) if (order[i] >= 0 && order[i] < p.h && !busy(order[i]) && !taken(order[i])) return order[i];
    return l.y;
    function busy(y) { for (var k = 0, n = 0; k < l.w; k++) if (cells[y][l.x + k].t !== ' ') n++; return n > l.w * 0.4; }
    function taken(y) { return p.labels.some(function (o) { return o !== l && o.y === y && l.x <= o.x + o.w && o.x <= l.x + l.w; }); }
  }

  var api = { plan: plan, draw: draw, tone: tone, names: NAMES, why: '' }; // why: plan 이 null 을 준 까닭
  root.FigureDots = api;
})(this);
