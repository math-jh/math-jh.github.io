/* 마빈의 방 (/ko/room). 방 그림 위에 마빈의 움직임, 벽시계의 바늘, 오늘 날짜의 달력을 얹고,
 * 물건을 누르면 그쪽으로 다가가면서 옆에 그 물건의 기록을 편다. 물건마다 주소(#clock 등)가 있어 뒤로 가기로 닫힌다.
 *
 * 그림은 1600×1000 좌표로 적는다. 마빈의 움직임은 미리 그린 그림을 이어 붙인 것이다(moves.json 이 자리와 각도):
 * -b 몸 전체 17장(가만히, 눈 감기 4, 한숨 12), -l 다리 24장, -h0… 고개(위아래 한 줄에 한 장, 좌우로 늘어놓음).
 * 자세가 두 그림 사이에 있으면 둘을 섞어 그리므로 화면의 주사율대로 움직인다. 픽셀과 터미널은 섞지 않고 가까운 것을 쓴다.
 * 낮과 밤은 사이트의 테마(data-theme)이고 스탠드를 누르면 바뀐다. 그림체는 localStorage 에 남긴다.
 * ?day=YYYY-MM-DD 로 다른 날의 달력을 볼 수 있다.
 */
(function () {
  'use strict';

  var root = document.getElementById('room');
  if (!root) return;
  function $(s) { return root.querySelector(s); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function add(to) {
    for (var i = 1; i < arguments.length; i++) if (arguments[i] != null) to.append(arguments[i]);
    return to;
  }
  function svg(tag, at) {
    var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (var k in at) e.setAttribute(k, at[k]);
    return e;
  }
  function json(id) { return JSON.parse(document.getElementById(id).textContent); }
  function two(n) { return ('0' + n).slice(-2); }
  function comma(n) { return n.toLocaleString('ko-KR'); }
  function tex(s) {
    var e = el('span');
    if (window.katex) window.katex.render(s, e, { macros: Object.assign({}, window.KATEX_MACROS), throwOnError: false });
    else e.textContent = s;
    return e;
  }
  function title(node) { // 제목 속의 $…$
    if (window.renderMathInElement) window.renderMathInElement(node, { delimiters: window.KATEX_DELIMITERS, macros: window.KATEX_MACROS, throwOnError: false });
    return node;
  }

  var DAYS = json('room-days'), SUBJECTS = json('room-subjects');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var asked = (/[?&]day=(\d{4})-(\d\d)-(\d\d)(?:&|$)/.exec(location.search) || []).slice(1).map(Number);
  function today() { return asked.length ? new Date(asked[0], asked[1] - 1, asked[2]) : new Date(); }
  function iso(d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); }
  function dots(day) { return day.replace(/-/g, '. ') + '.'; }

  // ── 방 ──

  var STYLES = [
    { k: 'r', n: '3D', hand: ['#15161a', '#15161a'], wall: ['#23262b', '#0f1116'] },
    { k: 'c', n: '점토', hand: ['#22201c', '#22201c'], wall: ['#2b2e34', '#12141a'] },
    { k: 'pixel', n: '픽셀', cell: 5, hand: ['#20232c', '#1b1d2a'], wall: ['#2b2e3a', '#12131d'] },
    { k: 'blue', n: '청사진', hand: ['#e8f1ff', '#e8f1ff'], wall: ['#113a78', '#08090b'] },
    { k: 'term', n: '터미널', cell: 4, hand: ['#16241c', '#050806'], wall: ['#f4f3ee', '#050806'] },
    { k: 'chalk', n: '분필', hand: ['#22252a', '#f4f2e8'], wall: ['#fbfbfa', '#17191a'] }
  ];
  // [이름, 보이는 이름, 자리(왼쪽 위와 오른쪽 아래, 1600×1000), 다가갈 배율]
  var THINGS = [
    ['shelf', '책장', [222, 228, 612, 778], 1.5],
    ['clock', '시계', [672, 176, 822, 330], 3],
    ['calendar', '달력', [860, 246, 942, 350], 3.4],
    ['year', '결산', [1012, 204, 1134, 298], 3.4],
    ['marks', '이정표', [1152, 192, 1252, 327], 3.2],
    ['board', '칠판', [0, 200, 166, 545], 2.2],
    ['laptop', '컴퓨터', [990, 450, 1140, 574], 3],
    ['lamp', '스탠드', [1142, 368, 1298, 560], 0],
    ['plant', '화분', [1216, 476, 1512, 806], 1.8],
    ['paper', '종이 뭉치', [540, 764, 1058, 858], 2],
    ['marvin', '마빈', [668, 356, 906, 860], 0],
    ['box', '상자', [1452, 760, 1600, 938], 0]
  ];
  var FACE = [682, 187, 811, 320], CAL = [863, 249, 939, 348];

  var stage = $('.room__stage'), view = $('.room__view'), bg = $('.room__bg'), marvin = $('.room__marvin');
  var hands = $('.room__hands'), panel = $('.room__panel'), body = $('.room__body'), light = $('.room__light');
  var kept = null;
  try { kept = localStorage.getItem('room-style'); } catch (e) { /* 저장이 막힌 브라우저 */ }
  var wanted = (/[?&]s=(\w+)/.exec(location.search) || [])[1] || kept;
  var style = STYLES.filter(function (s) { return s.k === wanted; })[0] || STYLES[0];
  var night = 0, current = null, width = 0, height = 0;

  STYLES.forEach(function (s) {
    var o = el('option', '', s.n);
    o.value = s.k;
    o.selected = s === style;
    $('.room__style').append(o);
  });
  $('.room__style').addEventListener('change', function () {
    var k = this.value;
    style = STYLES.filter(function (s) { return s.k === k; })[0];
    try { localStorage.setItem('room-style', k); } catch (e) { /* 그대로 둔다 */ }
    draw();
  });
  function flip() { window.setTheme(night ? 'light' : 'dark'); }
  light.addEventListener('click', flip);
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  function draw() {
    night = +(document.documentElement.getAttribute('data-theme') === 'dark');
    var name = '/assets/images/room/' + style.k + night;
    root.classList.toggle('room--px', style.k === 'pixel');
    root.classList.toggle('room--soft', style.k === 'r' || style.k === 'c');
    root.style.setProperty('--wall', style.wall[night]);
    light.textContent = night ? '낮으로' : '밤으로';
    hands.style.visibility = 'hidden';
    bg.onload = function () { overlay(); hands.style.visibility = ''; };
    bg.src = name + '.webp';
    cast();
    if (current === 'plant' && redraw) redraw();
  }

  // 화면을 다 채우되 물건이 잘려 나가지 않을 만큼만 넘친다. 세로로 긴 화면은 옆으로 민다
  function size() {
    var w = root.clientWidth, h = root.clientHeight - 44, middle = width ? (view.scrollLeft + view.clientWidth / 2) / width : .5;
    height = w / h > 1.6 ? Math.min(w / 1.6, h * 1.14) : Math.min(h, w * 2.2);
    width = height * 1.6;
    stage.style.width = width + 'px';
    stage.style.height = height + 'px';
    stage.style.marginLeft = Math.max(0, (w - width) / 2) + 'px';
    stage.style.marginTop = (h - height) * (height > h ? .35 : .5) + 'px';
    view.scrollLeft = middle * width - w / 2;
    zoom();
  }
  function zoom() {
    var t = THINGS.filter(function (x) { return x[0] === current; })[0];
    if (!t || !t[3]) { stage.style.transform = ''; return; }
    var w = root.clientWidth, h = root.clientHeight - 44, phone = w <= 800, s = t[3], b = t[2];
    var left = parseFloat(stage.style.marginLeft), top = parseFloat(stage.style.marginTop), k = height / 1000;
    var roomW = phone ? w : w - Math.min(720, w * .62), roomH = phone ? root.clientHeight * .26 : h;
    s = Math.max(phone ? .4 : 1, Math.min(s, roomW * .8 / ((b[2] - b[0]) * k), roomH * (phone ? 1.15 : .8) / ((b[3] - b[1]) * k)));
    var x = roomW / 2 - (b[0] + b[2]) / 2 * k * s, y = roomH / 2 - (b[1] + b[3]) / 2 * k * s;
    // 그림의 가장자리 밖이 드러나지 않게
    x = Math.min(0, Math.max(roomW - width * s, x));
    y = Math.min(0, Math.max(roomH - height * s, y));
    stage.style.transform = 'translate(' + (x - left + view.scrollLeft) + 'px,' + (y - top) + 'px) scale(' + s + ')';
  }

  // ── 벽시계와 달력: 그림 위에 지금 시각과 오늘 날짜를 그린다 ──

  var BITS = {
    0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '110001010001110', 4: '101101111001001',
    5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111'
  };
  function overlay() {
    var g = hands.getContext('2d'), z = style.cell || 1, ink = style.hand[night], d = new Date();
    g.clearRect(0, 0, 1600, 1000);
    if (z > 1) pixels(g, z, ink); else paper(g);
    var cx = (FACE[0] + FACE[2]) / 2, cy = (FACE[1] + FACE[3]) / 2, rx = (FACE[2] - FACE[0]) / 2, ry = (FACE[3] - FACE[1]) / 2;
    var m = d.getMinutes() + d.getSeconds() / 60, h = d.getHours() % 12 + m / 60;
    g.strokeStyle = g.fillStyle = ink;
    g.lineCap = 'round';
    [[h / 12, .5, 7], [m / 60, .74, 4.5]].forEach(function (a) {
      var x = cx + Math.sin(a[0] * 2 * Math.PI) * rx * a[1], y = cy - Math.cos(a[0] * 2 * Math.PI) * ry * a[1];
      if (z === 1) {
        g.lineWidth = a[2];
        g.beginPath(); g.moveTo(cx - (x - cx) * .12, cy - (y - cy) * .12); g.lineTo(x, y); g.stroke();
        return;
      }
      var n = Math.ceil(Math.hypot(x - cx, y - cy) / z) * 2;
      for (var i = 0; i <= n; i++) {
        var px = Math.floor((cx + (x - cx) * i / n) / z), py = Math.floor((cy + (y - cy) * i / n) / z);
        dot(g, z, px, py);
        if (a[2] > 5) { dot(g, z, px + 1, py); dot(g, z, px, py + 1); }
      }
    });
    if (z === 1) { g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.fill(); }
  }
  function dot(g, z, x, y) {
    if (style.k === 'term' && !night) { g.beginPath(); g.arc(x * z + 2, y * z + 2, 1.7, 0, 7); g.fill(); } else g.fillRect(x * z, y * z, z, z);
  }
  function pixels(g, z, ink) { // 칸으로 된 그림에는 날짜만 크게
    var date = String(today().getDate()), term = style.k === 'term', k = term ? 2 : 1;
    var x0 = Math.round(CAL[0] / z), x1 = Math.round(CAL[2] / z), y0 = Math.round((CAL[1] + 29) / z), y1 = Math.round(CAL[3] / z);
    if (term) {
      g.fillStyle = night ? '#5fe3a1' : style.wall[0];
      if (night) for (var a = x0 + 1; a < x1 - 1; a++) for (var b = y0 + 1; b < y1 - 1; b++) g.fillRect(a * z + .5, b * z + .5, 3, 3);
      else g.fillRect((x0 + 2) * z, CAL[1] + 9, (x1 - x0 - 4) * z, CAL[3] - CAL[1] - 17);
    } else {
      g.fillStyle = night ? '#efe6d9' : '#eceae5';
      g.fillRect((x0 + 1) * z, y0 * z, (x1 - x0 - 2) * z, (y1 - y0 - 1) * z);
    }
    g.fillStyle = term ? ink : night ? '#8c2f22' : '#a63a34';
    var wide = (date.length * 4 - 1) * k, left = Math.round((x0 + x1 - wide) / 2), top = Math.round((y0 + y1 - 5 * k) / 2);
    date.split('').forEach(function (c, n) {
      BITS[c].split('').forEach(function (bit, i) {
        if (bit === '1') for (var u = 0; u < k; u++) for (var v = 0; v < k; v++) dot(g, z, left + (n * 4 + i % 3) * k + u, top + Math.floor(i / 3) * k + v);
      });
    });
  }
  function paper(g) { // 한 장을 새로 그린다: 붉은 머리에 달과 날, 아래에 그달의 날짜
    var d = today(), k = style.k, line = k === 'blue' || k === 'chalk', x = CAL[0], y = CAL[1], w = CAL[2] - x, h = CAL[3] - y, head = 29;
    var ink = { r: ['#55524c', '#4c4743'], c: ['#55524c', '#4c4743'], blue: ['#e8f1ff', '#e8f1ff'], chalk: ['#22252a', '#e9e6da'] }[k][night];
    var red = k === 'chalk' ? (night ? '#ee8d8d' : '#b8322e') : line ? ink : null, top = line ? ink : '#f3ece4';
    if (line) {
      g.fillStyle = { blue: ['#123a77', '#08090b'], chalk: ['#fdfdfc', '#151716'] }[k][night];
      g.fillRect(x + 3, y + 3, w - 6, head - 5);
      g.fillRect(x + 3, y + head + 3, w - 6, h - head - 7);
    } else {
      var c = document.createElement('canvas');
      c.width = 2; c.height = 2;
      var p = c.getContext('2d');
      [[4, 4, w - 8, 0, head - 1], [4, head + 3, w - 8, head + 1, h - head - 3]].forEach(function (r) { // 종이의 빛깔은 그림의 가장자리에서 집는다
        p.drawImage(bg, x + 3, y + r[1] + 2, 1, 1, 0, 0, 1, 1); p.drawImage(bg, x + w - 5, y + r[1] + 2, 1, 1, 1, 0, 1, 1);
        p.drawImage(bg, x + 3, y + r[3] + r[4] - 5, 1, 1, 0, 1, 1, 1); p.drawImage(bg, x + w - 5, y + r[3] + r[4] - 5, 1, 1, 1, 1, 1, 1);
        g.save();
        g.beginPath(); g.rect(x + 2, y + Math.max(2, r[3]), w - 4, r[4] - (r[3] ? 1 : 2)); g.clip();
        g.imageSmoothingEnabled = true;
        g.drawImage(c, .5, .5, 1, 1, x + 2, y + r[3], w - 4, r[4]);
        g.restore();
      });
    }
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = k === 'chalk' ? red : top;
    g.font = '600 10px KaTeX_Main, serif';
    g.fillText(['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()], x + w / 2, y + 9);
    g.font = '700 15px KaTeX_Main, serif';
    g.fillText(d.getDate(), x + w / 2, y + 21);
    var first = new Date(d.getFullYear(), d.getMonth(), 1).getDay(), last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    g.font = '6.5px KaTeX_Main, serif';
    for (var i = 1; i <= last; i++) {
      var at = first + i - 1, px = x + 8 + at % 7 * (w - 16) / 6, py = y + head + 10 + Math.floor(at / 7) * 11;
      g.fillStyle = at % 7 || line ? ink : '#b4473f';
      g.fillText(i, px, py);
      if (i === d.getDate()) {
        g.strokeStyle = red || '#b4473f';
        g.lineWidth = .9;
        g.beginPath(); g.arc(px, py - .3, 5, 0, 7); g.stroke();
      }
    }
  }

  // ── 마빈의 움직임 ──

  var MOVES = '/assets/dev-preview/room-moves/', plan = null, cels = null, pen = marvin.getContext('2d'), drawn = '';
  var small = matchMedia('(pointer: coarse)').matches; // 휴대폰에서는 고개의 줄을 하나 걸러 받는다
  var REST = [0, 0], pose = [0, 0], speed = [0, 0], target = REST, seen = -1e9, act = null, kick = null, last = 0, next = performance.now() + 2500;

  function clip(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { t = clip(t, 0, 1); return t * t * (3 - 2 * t); }
  function cast() { // 지금 그림체의 움직임을 받는다. 몸이 오면 바로 서 있고, 고개는 오는 줄부터 쓴다
    var mine = cels = { body: null, leg: null, head: {} }, name = style.k + night;
    drawn = '';
    marvin.style.visibility = 'hidden';
    if (!plan) return;
    var z = style.k === 'pixel' ? 5 : 1, b = plan.box;
    marvin.width = b[2] / z; marvin.height = b[3] / z;
    marvin.style.left = b[0] / 16 + '%'; marvin.style.top = b[1] / 10 + '%';
    marvin.style.width = b[2] / 16 + '%'; marvin.style.height = b[3] / 10 + '%';
    function get(file, done) {
      var im = new Image();
      im.src = MOVES + name + '-' + file + '.webp';
      (im.decode ? im.decode() : new Promise(function (ok) { im.onload = ok; })).then(function () { if (cels === mine) { done(im); drawn = ''; } }, function () { /* 못 받은 동작은 하지 않는다 */ });
    }
    get('b', function (im) {
      mine.body = im;
      paintMarvin();
      marvin.style.visibility = '';
      if (still) return;
      get('l', function (im) { mine.leg = im; });
      plan.pitch.forEach(function (p, i) { if (!small || p === 0 || i % 2 === 0) get('h' + i, function (im) { mine.head[i] = im; }); });
    });
  }
  // 그림 im 의 i 번째 칸을 자리 at 에. 앞의 것 위에 alpha 만큼 섞는다
  function cel(im, i, at, alpha) {
    var z = style.k === 'pixel' ? 5 : 1, w = at[2] / z, h = at[3] / z;
    pen.globalAlpha = alpha;
    pen.drawImage(im, i % plan.cols * w, Math.floor(i / plan.cols) * h, w, h, at[0] / z, at[1] / z, w, h);
  }
  function blend(im, v, at) {
    var i = Math.floor(v), t = v - i;
    if (style.cell) { cel(im, Math.round(v), at, 1); return; }
    cel(im, i, at, 1);
    if (t > .01) cel(im, i + 1, at, t);
  }
  var swing = null, breath = 0, lid = 0;
  function paintMarvin() {
    if (!cels.body) return;
    var turned = Math.abs(pose[0]) > .15 || Math.abs(pose[1]) > .15, key = [turned ? pose[0].toFixed(2) + ',' + pose[1].toFixed(2) : 0, breath.toFixed(2), lid.toFixed(2), swing === null ? '' : swing.toFixed(2)].join();
    if (key === drawn) return;
    drawn = key;
    var whole = [0, 0, plan.box[2], plan.box[3]];
    if (breath > 0) { // 몸 그림은 0 가만히, 1–4 눈 감기, 5–16 한숨
      if (style.cell) cel(cels.body, breath < .5 ? 0 : 4 + Math.round(breath), whole, 1);
      else if (breath < 1) { cel(cels.body, 0, whole, 1); cel(cels.body, 5, whole, breath); } else blend(cels.body, 4 + breath, whole);
    } else blend(cels.body, lid, whole);
    if (turned) {
      var rows = Object.keys(cels.head).map(Number).sort(function (a, b) { return a - b; }), y = plan.yaw, at = clip((pose[0] - y[0]) / y[1], 0, y[2] - 1), i = Math.floor(at), t = at - i, a = rows[0], b = a;
      rows.forEach(function (r) { if (plan.pitch[r] <= pose[1]) a = r; });
      b = rows.filter(function (r) { return r > a; })[0];
      var u = b == null ? 0 : clip((pose[1] - plan.pitch[a]) / (plan.pitch[b] - plan.pitch[a]), 0, 1);
      if (style.cell) { t = Math.round(t); u = Math.round(u); }
      var sum = 0;
      [[a, i, (1 - t) * (1 - u)], [a, i + 1, t * (1 - u)], [b, i, (1 - t) * u], [b, i + 1, t * u]].forEach(function (c) {
        if (c[2] < .004) return;
        sum += c[2];
        cel(cels.head[c[0]], c[1], plan.head, c[2] / sum);
      });
    }
    if (swing !== null && cels.leg) blend(cels.leg, swing, plan.leg);
    pen.globalAlpha = 1;
  }
  root.addEventListener('pointermove', function (e) {
    var b = stage.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 1600 - 788, y = (e.clientY - b.top) / b.height * 1000 - 470;
    target = [clip(x / 9 + 14, -60, 60), clip(y / 22, -14, 8)];
    seen = performance.now();
  });
  // 멈출 자리는 그림이 있는 자세로 맞춘다. 두 그림이 섞인 채로 서 있으면 눈이 겹쳐 보인다
  function snap(p) {
    var y = plan.yaw, rows = Object.keys(cels.head), best = rows[0];
    rows.forEach(function (r) { if (Math.abs(plan.pitch[r] - p[1]) < Math.abs(plan.pitch[best] - p[1])) best = r; });
    return [y[0] + clip(Math.round((p[0] - y[0]) / y[1]), 0, y[2] - 1) * y[1], plan.pitch[best]];
  }
  function sighs() { target = REST; seen = -1e9; act = { kind: 'sigh', from: 0 }; }
  function step(t) {
    requestAnimationFrame(step);
    var dt = Math.min(.05, (t - last) / 1000);
    last = t;
    if (document.hidden || !plan || !cels || !cels.body) return;
    var looking = t - seen < 2600 && !(act && act.kind === 'sigh') && Object.keys(cels.head).length, goal = looking ? snap(target) : REST;
    for (var i = 0; i < 2; i++) { // 용수철을 넘치지 않게 눌러 따라간다. 마빈은 서두르지 않는다
      speed[i] += ((goal[i] - pose[i]) * 34 - speed[i] * 11.6) * dt;
      pose[i] += speed[i] * dt;
    }
    var calm = Math.abs(pose[0]) + Math.abs(pose[1]) < .4;
    if (!looking && calm && Math.abs(speed[0]) + Math.abs(speed[1]) < .6) pose = [0, 0];
    if (looking) next = Math.max(next, t + 1200);
    if (!act && !looking && calm && t > next) { var r = Math.random(); act = { kind: r < .72 ? 'blink' : 'sigh', from: 0 }; }
    breath = lid = 0;
    if (act && calm) {
      act.from = act.from || t;
      var s = (t - act.from) / 1000;
      if (act.kind === 'blink') lid = 4 * (s < .09 ? s / .09 : s < .14 ? 1 : 1 - (s - .14) / .13);
      else breath = 12 * (s < 1 ? ease(s) : s < 1.7 ? 1 : 1 - ease((s - 1.7) / 1.1));
      if (s > (act.kind === 'blink' ? .27 : 2.8)) { act = null; lid = breath = 0; next = t + 1800 + Math.random() * 2800; }
    }
    // 다리는 고개와 따로 흔든다. 한숨 그림은 몸 전체라 그동안은 쉰다
    if (!kick && !act && cels.leg && t > legsAt) kick = t;
    swing = null;
    if (kick) {
      var k = (t - kick) / 1000, size = ease(k / .8) * ease((5.4 - k) / 1.2);
      swing = 11.5 + 11.5 * size * Math.sin(k * 2 * Math.PI / 1.35);
      if (k > 5.4 || breath > 0) { kick = null; swing = null; legsAt = t + 6000 + Math.random() * 9000; }
    }
    paintMarvin();
  }
  var legsAt = performance.now() + 5000;
  fetch(MOVES + 'moves.json').then(function (r) { return r.json(); }).then(function (m) {
    plan = m;
    cast();
    if (!still) requestAnimationFrame(step);
  });

  // ── 물건을 누르면 ──

  var data = null, redraw = null, stop = null, opener = null;
  function press(name, from) {
    if (name === 'lamp') return flip();
    if (name === 'box') { location.href = '/ko/'; return; }
    if (name === 'laptop') { window.runHidden('terminal', from, true); return; }
    if (name === 'marvin') { if (!still) sighs(); note(); return; }
    opener = from;
    history.pushState({ room: 1 }, '', '#' + name);
    open(name);
  }
  function note() {
    var old = $('.room__note');
    if (old) old.remove();
    var n = el('div', 'room__note'), a = el('a', '', '마빈에 대하여');
    a.href = '/ko/about-Marvin';
    n.style.left = 788 / 16 + '%';
    n.style.top = '89%';
    stage.append(add(n, a));
    setTimeout(function () { n.remove(); }, 6000);
  }
  THINGS.forEach(function (t) {
    var b = t[2], spot = el('button', 'room__thing room__thing--' + t[0]), name = el('button', '', t[1]);
    var label = { lamp: '스탠드', box: '블로그로 나가기' }[t[0]] || t[1];
    spot.type = name.type = 'button';
    spot.tabIndex = -1; // 자판으로는 아래의 이름 줄을 쓴다
    spot.setAttribute('aria-label', label);
    spot.append(el('span', '', label));
    spot.style.cssText = 'left:' + b[0] / 16 + '%;top:' + b[1] / 10 + '%;width:' + (b[2] - b[0]) / 16 + '%;height:' + (b[3] - b[1]) / 10 + '%';
    spot.addEventListener('click', function () { press(t[0], name); });
    name.addEventListener('click', function () { press(t[0], name); });
    ['pointerenter', 'focus'].forEach(function (e) { name.addEventListener(e, function () { spot.classList.add('is-named'); }); });
    ['pointerleave', 'blur'].forEach(function (e) { name.addEventListener(e, function () { spot.classList.remove('is-named'); }); });
    if (t[0] === 'box') name.textContent = '나가기';
    $('.room__things').append(spot);
    if (t[0] !== 'lamp') $('.room__names').append(name);
  });

  var HEAD = { clock: '시계', calendar: '달력', shelf: '책장', plant: '화분', year: '결산', marks: '이정표', paper: '종이 뭉치', board: '칠판' };
  function open(name) {
    if (stop) { stop(); stop = null; }
    redraw = null;
    current = name;
    root.classList.add('room--open');
    panel.hidden = false;
    $('#room-head').textContent = HEAD[name];
    body.className = 'room__body room__body--' + name;
    body.textContent = '';
    body.scrollTop = 0;
    zoom();
    $('#room-head').focus({ preventScroll: true });
    load().then(function () {
      if (current === name) FILL[name]();
    }, function () { if (current === name) body.append(el('p', '', '기록을 불러오지 못했습니다.')); });
  }
  function close() {
    if (!current) return;
    if (stop) { stop(); stop = null; }
    current = redraw = null;
    root.classList.remove('room--open');
    panel.hidden = true;
    zoom();
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
  }
  function back() { if (history.state && history.state.room) history.back(); else { history.replaceState(null, '', location.pathname + location.search); close(); } }
  function route() { var name = location.hash.slice(1); if (HEAD[name]) open(name); else close(); }
  $('.room__close').addEventListener('click', back);
  stage.addEventListener('click', function (e) { if (current && !e.target.closest('.room__thing')) back(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && current && !document.querySelector('dialog[open]')) back(); });
  window.addEventListener('popstate', route);
  function load() {
    var math = window.katex ? Promise.resolve() : new Promise(function (ok) { window.addEventListener('load', ok); });
    if (!data) data = fetch('/assets/data/room.json').then(function (r) { if (!r.ok) throw r.status; return r.json(); });
    data.catch(function () { data = null; });
    return Promise.all([data, math]).then(function (r) { room = r[0]; });
  }
  var room = null;

  function link(i) {
    var a = el('a', '', room.posts[i][2]);
    a.href = room.posts[i][1];
    return title(a);
  }
  function rows(list) {
    var ul = el('ul', 'room__list');
    list.forEach(function (r) {
      var what = el('span');
      add(ul, add(el('li'), el('span', '', r[0]), what));
      r.slice(1).forEach(function (x) { if (x != null) what.append(x); });
    });
    return ul;
  }
  function soft(text) { return el('span', 'room__soft', text); }

  var HOURS = [ // 열두 시부터
    ['|A_4|', '/ko/math/group_theory/symmetric_groups'], ['\\chi(\\mathbb{CP}^0)', '/ko/math/algebraic_varieties/cohomology_of_projective_spaces'],
    ['\\chi(S^2)', '/ko/math/algebraic_topology/characteristic_classes'], ['\\dim\\mathfrak{sl}_2', '/ko/math/lie_theory/Lie_groups'],
    ['\\dim\\mathbb{H}', '/ko/math/ring_theory/division_rings'], ['|\\mathbb{Z}/5|', '/ko/math/algebraic_structures/quotient_groups'],
    ['|S_3|', '/ko/math/representation_theory/character_theory'], ['\\dim\\mathbb{O}-1', ''], ['|Q_8|', '/ko/math/ring_theory/division_rings'],
    ['3^2', '/ko/math/number_theory/primes'], ['\\dim\\mathfrak{so}_5', '/ko/math/lie_theory/root_systems'], ['\\binom{11}{1}', '/ko/math/field_theory/fields']
  ];

  var FILL = {
    clock: function () {
      var face = el('div', 'room__clock'), s = svg('svg', { viewBox: '-100 -100 200 200', 'aria-hidden': 'true' }), under = el('p'), by = {}, lit = -1;
      room.posts.forEach(function (p, i) { by[p[1]] = i; });
      s.append(svg('circle', { r: 98, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.4 }));
      for (var i = 0; i < 60; i++) s.append(svg('line', { y1: -94, y2: i % 5 ? -91.5 : -88, stroke: 'currentColor', 'stroke-width': i % 5 ? .5 : 1.2, transform: 'rotate(' + i * 6 + ')' }));
      var hand = [[44, 3.2], [68, 1.8], [74, .7]].map(function (h) {
        var l = svg('line', { y1: 10, y2: -h[0], stroke: h[1] < 1 ? 'var(--brass)' : 'currentColor', 'stroke-width': h[1], 'stroke-linecap': 'round' });
        s.append(l);
        return l;
      });
      s.append(svg('circle', { r: 2.6, fill: 'currentColor' }));
      face.append(s);
      var label = HOURS.map(function (h, n) {
        var known = by[h[1]] != null, a = el(known ? 'a' : 'span');
        if (known) { a.href = h[1]; a.title = room.posts[by[h[1]]][2]; }
        a.setAttribute('aria-label', (n || 12) + '시');
        a.style.left = 50 + 38 * Math.sin(n * Math.PI / 6) + '%';
        a.style.top = 50 - 38 * Math.cos(n * Math.PI / 6) + '%';
        face.append(add(a, tex(h[0])));
        return a;
      });
      under.style.textAlign = 'center';
      add(body, face, under);
      function tick() {
        var d = new Date(), sec = d.getSeconds(), min = d.getMinutes() + sec / 60, h = d.getHours() % 12;
        [(h + min / 60) * 30, min * 6, sec * 6].forEach(function (a, n) { hand[n].setAttribute('transform', 'rotate(' + a + ')'); });
        if (h === lit) return;
        lit = h;
        label.forEach(function (a, n) { a.classList.toggle('is-now', n === h); });
        under.textContent = '';
        add(under, '지금은 ', tex(HOURS[h][0]), '시입니다.', el('br'));
        if (by[HOURS[h][1]] != null) under.append(link(by[HOURS[h][1]]));
        else under.append(soft('팔원수를 다룬 글은 아직 없습니다.'));
      }
      tick();
      var timer = setInterval(tick, 1000);
      stop = function () { clearInterval(timer); };
    },

    calendar: function () {
      var d = today(), day = iso(d), md = day.slice(5), sorted = DAYS.slice().sort();
      body.append(el('p', 'room__today', d.getMonth() + 1 + '월 ' + d.getDate() + '일 ' + '일월화수목금토'[d.getDay()] + '요일'));
      var now = sorted.filter(function (x) { return x[0] === md; })[0], next = sorted.filter(function (x) { return x[0] > md; })[0] || sorted[0], p = el('p');
      function party(x, linked) {
        var a = el(linked ? 'a' : 'span', '', x[1]);
        if (linked) a.href = '/ko/days?date=' + x[0];
        return a;
      }
      if (now) p.append('오늘은 ', party(now, true), '. ');
      // 새해 이야기는 그해가 되어야 나온다
      add(p, '다음 기념일은 ' + +next[0].slice(0, 2) + '월 ' + +next[0].slice(3) + '일, ', party(next, next[2] !== 'newyear'));
      body.append(p);

      var past = {};
      function mark(date, i, what) { if (date < day) (past[date.slice(5)] = past[date.slice(5)] || []).push([date.slice(0, 4), i, what]); }
      room.posts.forEach(function (x, i) { mark(x[0], i, '씀'); });
      room.rewrites.forEach(function (x) { mark(x[0], x[1], '크게 고침'); });
      var found = null, back = new Date(d), away = 0;
      for (; away < 366 && !found; away++) { found = past[iso(back).slice(5)]; if (!found) back.setDate(back.getDate() - 1); }
      if (found) {
        found = found.filter(function (x) { return !(x[0] === String(d.getFullYear()) && away === 1); }).sort().reverse();
        body.append(el('h3', '', '몇 해 전 오늘'));
        if (away > 1) body.append(add(el('p'), soft('오늘 날짜에 쓴 글은 없습니다. 가장 가까운 ' + (back.getMonth() + 1) + '월 ' + back.getDate() + '일의 기록입니다.')));
        body.append(rows(found.map(function (x) { return [x[0] + '년', link(x[1]), ' ', soft(x[2])]; })));
      }

      body.append(el('h3', '', '쓴 날들'));
      var count = {}, total = 0;
      Object.keys(room.calendar).forEach(function (k) { count[k.slice(0, 4)] = (count[k.slice(0, 4)] || 0) + 1; total++; });
      Object.keys(count).sort().reverse().forEach(function (y) {
        var s = svg('svg', { viewBox: '0 0 370 49', role: 'img', 'aria-label': y + '년에 쓴 날 ' + count[y] + '일' }), at = new Date(+y, 0, 1), shift = at.getDay();
        for (var n = 0; at.getFullYear() === +y; n++, at.setDate(at.getDate() + 1)) {
          var key = iso(at), v = room.calendar[key] || 0, r = svg('rect', { x: Math.floor((n + shift) / 7) * 7, y: (n + shift) % 7 * 7, width: 5.8, height: 5.8, fill: v ? 'var(--cell)' : 'var(--line)', opacity: v ? .25 + v * .1875 : .45 });
          if (key === day) { r.setAttribute('stroke', 'var(--brass)'); r.setAttribute('stroke-width', 1.4); }
          if (v) { var t = svg('title', {}); t.textContent = dots(key); r.append(t); }
          s.append(r);
        }
        body.append(add(el('div', 'room__year'), el('span', '', y), s, el('span', '', count[y] + '일')));
      });
      body.append(add(el('p'), soft('글을 새로 쓰거나 고친 날이 모두 ' + total + '일입니다. 많이 쓴 날일수록 짙고, 자동으로 고친 것은 세지 않았습니다. 2022년 7월 이전은 글의 날짜만 남아 있습니다.')));
    },

    shelf: function () {
      var lang = 'ko', seg = el('p', 'room__seg'), ul = el('ul', 'room__shelf'), under = el('p', 'room__soft');
      add(body, seg, ul, under);
      var base = '/assets/books/'; // 로컬 책을 아직 만들지 않은 dev 서버에서는 배포된 것을 쓴다
      function list() { return fetch(base + 'manifest.json').then(function (r) { if (!r.ok) throw r.status; return r.json(); }); }
      function fill(books) {
        seg.textContent = ul.textContent = '';
        [['ko', '한국어'], ['en', 'English']].forEach(function (l) {
          var b = el('button', '', l[1]);
          b.type = 'button';
          b.setAttribute('aria-pressed', l[0] === lang);
          b.addEventListener('click', function () { lang = l[0]; fill(books); });
          seg.append(b);
        });
        var pages = 0, n = 0;
        Object.keys(SUBJECTS).forEach(function (k) {
          var file = k + '-' + lang + '.pdf', book = books[file];
          if (!book) return;
          pages += book.pages; n++;
          var a = el('a', 'room__spine'), name = lang === 'ko' ? SUBJECTS[k][0] : k.replace(/_/g, ' ').replace(/\b(?!of\b)[a-z]/g, function (c) { return c.toUpperCase(); });
          a.href = base + file;
          a.target = '_blank';
          a.rel = 'noopener';
          a.title = name + ', ' + book.pages + '쪽';
          a.style.setProperty('--h', SUBJECTS[k][1]);
          a.style.width = Math.max(27, book.pages / 3.4) + 'px';
          a.style.height = 176 + (k.length * 37 % 5) * 9 + 'px';
          ul.append(add(el('li'), add(a, el('span', '', name), el('small', '', book.pages))));
        });
        under.textContent = n + '권, ' + comma(pages) + '쪽. 두께는 쪽수를 따르고, 누르면 PDF가 열립니다.';
      }
      list().catch(function () { base = 'https://math-jh.com/assets/books/'; return list(); }).then(function (b) { if (current === 'shelf') fill(b); })
        .catch(function () { if (current === 'shelf') under.textContent = '책 목록을 불러오지 못했습니다.'; });
    },

    plant: function () {
      var P = room.posts, box = el('div', 'room__plant'), c = el('canvas'), say = el('p'), grow = el('div', 'room__grow'), play = el('button'), bar = el('input'), ticks = el('div', 'room__ticks');
      var icon = svg('svg', { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor' }), shape = svg('path', { d: 'M7 5v14l12-7z' }), start = Date.parse('2021-08-01'), end = Math.max(Date.parse(P[P.length - 1][0]), Date.parse(iso(new Date())));
      var at = P.map(function (p) { return Date.parse(p[0]); }), now = end, g = c.getContext('2d'), spot = [], hot = -1, raf = 0;
      bar.type = 'range'; bar.min = 0; bar.max = 1000; bar.value = 1000;
      bar.setAttribute('aria-label', '날짜');
      play.type = 'button';
      play.style.height = '44px';
      play.setAttribute('aria-label', '처음부터 자라게 하기');
      icon.setAttribute('aria-hidden', 'true');
      icon.append(shape);
      play.append(icon);
      room.marks.forEach(function (m) {
        if (m[1] === 'text') return;
        var b = el('button');
        b.type = 'button';
        b.title = b.ariaLabel = dots(m[0]) + ' ' + milestone(m);
        b.style.left = (Date.parse(m[0]) - start) / (end - start) * 100 + '%';
        b.addEventListener('click', function () { halt(); go(Date.parse(m[0])); });
        ticks.append(b);
      });
      add(body, say, add(box, c), add(grow, play, bar, ticks));
      function go(t) {
        now = t;
        bar.value = (t - start) / (end - start) * 1000;
        paint();
      }
      function paint() {
        var w = box.clientWidth, h = box.clientHeight, r = window.devicePixelRatio || 1, n = 0, sum = 0, deep = 1;
        if (!w) return;
        if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); }
        g.setTransform(r, 0, 0, r, 0, 0);
        g.clearRect(0, 0, w, h);
        room.place.forEach(function (p) { deep = Math.max(deep, p[1]); });
        var pot = Math.min(74, h * .15), foot = h - 4, soil = foot - pot, step = (soil - 26) / (deep + 1), half = Math.min(w * .94, h * 1.05);
        spot = room.place.map(function (p, i) { // 아래쪽 줄기는 화분 안에서 모인다
          var spread = Math.min(1, .3 + p[1] / 5);
          return at[i] <= now ? [w / 2 + p[0] * half * spread, soil - 14 - p[1] * step, clip((now - at[i]) / 6e9 + .25, 0, 1)] : null;
        });
        var dark = night, stem = dark ? '120, 160, 100' : '82, 116, 62';
        g.lineCap = 'round';
        spot.forEach(function (s, i) {
          if (!s) return;
          n++; sum += P[i][3];
          if (room.place[i][1] < .5) curve(w / 2 + (s[0] - w / 2) * .5, soil + 4, s[0], s[1], .5, 1.3);
        });
        function curve(x0, y0, x1, y1, alpha, wide) {
          g.strokeStyle = 'rgba(' + stem + ',' + alpha + ')';
          g.lineWidth = wide;
          g.beginPath(); g.moveTo(x0, y0); g.bezierCurveTo(x0, y0 + (y1 - y0) * .55, x1, y1 + (y0 - y1) * .35, x1, y1); g.stroke();
        }
        room.links.forEach(function (l) {
          var a = spot[l[0]], b = spot[l[1]];
          if (!a || !b || !l[2]) return;
          var on = hot === l[0] || hot === l[1];
          curve(a[0], a[1], b[0], b[1], on ? .95 : hot >= 0 ? .1 : .24, on ? 1.6 : .9);
        });
        spot.forEach(function (s, i) {
          if (!s) return;
          var size = (3 + Math.min(4, P[i][3] / 5)) * s[2] * (hot === i ? 1.5 : 1), lean = room.place[i][0] < 0 ? -1 : 1;
          g.save();
          g.translate(s[0], s[1]);
          g.rotate(lean * (.7 + (i % 5) * .12));
          g.fillStyle = 'hsl(' + (88 + (room.place[i][2] % 60) - 20) + ',' + (dark ? 34 : 38) + '%,' + ((dark ? 46 : 36) + i % 4 * 4) + '%)';
          g.beginPath(); g.moveTo(0, size); g.quadraticCurveTo(size * 1.1, 0, 0, -size * 1.7); g.quadraticCurveTo(-size * 1.1, 0, 0, size); g.fill();
          g.restore();
        });
        g.fillStyle = dark ? '#8c5237' : '#b1694a';
        g.beginPath(); g.moveTo(w / 2 - pot * .82, soil + 12); g.lineTo(w / 2 + pot * .82, soil + 12); g.lineTo(w / 2 + pot * .56, foot); g.lineTo(w / 2 - pot * .56, foot); g.fill();
        g.fillStyle = dark ? '#9c5e41' : '#c07856';
        g.fillRect(w / 2 - pot * .92, soil, pot * 1.84, 13);
        if (hot >= 0 && spot[hot]) {
          g.font = '600 14px ' + getComputedStyle(root).fontFamily;
          var name = P[hot][2].replace(/\$/g, ''), wide = g.measureText(name).width + 18, x = clip(spot[hot][0] - wide / 2, 0, w - wide), y = Math.max(0, spot[hot][1] - 40);
          g.fillStyle = '#111e'; g.fillRect(x, y, wide, 26);
          g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(name, x + 9, y + 13.5);
        }
        var d = new Date(now);
        say.textContent = d.getUTCFullYear() + '년 ' + (d.getUTCMonth() + 1) + '월, 글 ' + n + '편과 정리·명제 ' + comma(sum) + '개';
      }
      function find(e) {
        var b = c.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = -1, far = e.pointerType === 'mouse' ? 14 : 24;
        spot.forEach(function (s, i) { if (s) { var t = Math.hypot(s[0] - x, s[1] - y); if (t < far) { far = t; best = i; } } });
        return best;
      }
      c.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var i = find(e); if (i !== hot) { hot = i; c.style.cursor = i < 0 ? '' : 'pointer'; if (!raf) paint(); } });
      c.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && hot >= 0) { hot = -1; paint(); } });
      c.addEventListener('click', function (e) { // 손가락은 한 번에 이름, 두 번째에 글
        var i = find(e);
        if (i >= 0 && (i === hot)) location.href = P[i][1];
        else { hot = i; paint(); }
      });
      function halt() { cancelAnimationFrame(raf); raf = 0; shape.setAttribute('d', 'M7 5v14l12-7z'); }
      function run() {
        var from = now >= end ? start : now, t0 = performance.now(), span = 14000 * (end - from) / (end - start);
        shape.setAttribute('d', 'M6 5h4v14H6zM14 5h4v14h-4z');
        (function turn(t) {
          var k = clip((t - t0) / span, 0, 1);
          go(from + (end - from) * k);
          if (k < 1) raf = requestAnimationFrame(turn); else halt();
        })(t0);
      }
      play.addEventListener('click', function () { if (raf) halt(); else run(); });
      bar.addEventListener('input', function () { halt(); now = start + (end - start) * bar.value / 1000; paint(); });
      var watch = new ResizeObserver(paint);
      watch.observe(box);
      redraw = paint;
      stop = function () { halt(); watch.disconnect(); };
      if (still) paint(); else run();
    },

    year: function () {
      Object.keys(room.years).sort().reverse().forEach(function (y) {
        var r = room.years[y], facts = el('div', 'room__facts');
        [[r.posts, '새 글'], [r.theorems, '정리와 명제'], [r.days, '쓴 날']].forEach(function (f) { add(facts, add(el('div'), el('b', '', comma(f[0])), f[1])); });
        var names = r.subjects.map(function (s) { return (SUBJECTS[s[0]] || [s[0]])[0] + ' ' + s[1] + '편'; }).join(', ');
        add(body, el('h3', '', y + '년'), facts, add(el('p'), '많이 쓴 과목은 ' + names + '. 가장 긴 글은 ', link(r.longest[1]), '.'));
      });
    },

    marks: function () {
      body.append(rows(room.marks.slice().reverse().map(function (m) {
        if (m[1] !== 'text') return [dots(m[0]), milestone(m) + ', ', link(m[3])];
        var a = el(m[3] ? 'a' : 'span', '', m[2]);
        if (m[3]) a.href = m[3];
        return [dots(m[0]), a];
      })));
      body.append(add(el('p'), soft('정리의 수에는 명제, 보조정리, 따름정리도 넣었습니다. 글은 적힌 날짜 순서로 셉니다.')));
    },

    paper: function () {
      var t = room.totals, L = t.labels, facts = el('div', 'room__facts');
      [[room.posts.length, '글'], [L['정의'], '정의'], [(L['정리'] || 0) + (L['명제'] || 0) + (L['보조정리'] || 0) + (L['따름정리'] || 0), '정리와 명제'],
        [t.proofs, '증명'], [L['예시'], '예시'], [t.formulas, '수식']].forEach(function (f) { add(facts, add(el('div'), el('b', '', comma(f[0] || 0)), f[1])); });
      add(body, facts, el('h3', '', '가장'), rows([
        ['긴 글', link(room.long[0][1]), ' ', soft(comma(room.long[0][0]) + '자')],
        ['긴 증명', link(room.proof[1]), ' ', soft(room.proof[2].replace(/\$/g, ''))],
        ['많이 인용된 글', link(room.cited[0][1]), ' ', soft(room.cited[0][0] + '번')]
      ]), el('h3', '', '오래 다듬은 글'), rows(room.polished.map(function (p) { return [p[0] + '일', link(p[1])]; })),
        add(el('p'), soft('글자 수에는 수식을 적은 글자도 들어 있습니다. 오래 다듬은 글은 내용을 고친 날이 많은 순서입니다.')));
    },

    board: function () {
      var seen = {};
      body.append(add(el('p'), '해마다 새 글에 많이 쓴 기호 열 개입니다. ', soft('처음 열 안에 든 기호는 색이 다릅니다.')));
      Object.keys(room.years).sort().forEach(function (y, n) {
        var line = el('div', 'room__signs');
        line.append(el('span', '', y));
        room.years[y].signs.forEach(function (s) {
          var cell = add(el('span', n && !seen[s[0]] ? 'is-new' : ''), tex(s[0]));
          cell.title = comma(s[1]) + '번';
          line.append(cell);
          seen[s[0]] = 1;
        });
        body.append(line);
      });
      body.append(add(el('p'), soft('어느 해에나 많은 ∈, →, ⊆ 같은 기호는 뺐습니다.')));
    }
  };
  function milestone(m) { return m[1] === 'post' ? (m[2] === 1 ? '첫 글' : m[2] + '번째 글') : comma(m[2]) + '번째 정리'; }

  // ── 시작 ──

  size();
  draw();
  window.addEventListener('resize', size);
  setInterval(function () { if (!document.hidden && !hands.style.visibility) overlay(); }, 5000);
  if (document.fonts) document.fonts.load('700 15px KaTeX_Main').then(function () { if (bg.complete && bg.naturalWidth) overlay(); });
  if (HEAD[location.hash.slice(1)]) route();
})();
