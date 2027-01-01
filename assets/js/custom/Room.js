/* 마빈의 방 (/{ko,en}/play/room). 방 그림 위에 마빈의 움직임, 벽시계의 바늘, 오늘 날짜의 달력을 얹고,
 * 물건을 누르면 그쪽으로 다가가면서 옆에 그 물건의 기록을 편다. 물건마다 주소(#clock 등)가 있어 뒤로 가기로 닫힌다.
 *
 * 그림은 1600×1000 좌표로 적는다. 마빈의 고개는 얼굴을 점마다 계산해 그리고 다리는 그림을 넘긴다(아래 '마빈의 움직임').
 * 낮과 밤은 사이트의 테마(data-theme)이고 스탠드를 누르면 바뀐다. 그림체는 localStorage 에 남긴다.
 * ?day=YYYY-MM-DD 로 다른 날의 달력을, ?hour=3 으로 다른 시각의 마빈을 볼 수 있다.
 * 영어판도 이 파일이다. 화면의 글은 say(한국어, 영어)로 적고, 기록은 한국어 글의 것을 쓰되 제목과 주소만 영어 글로 바꾼다.
 */
(function () {
  'use strict';

  var root = document.getElementById('room');
  if (!root) return;
  var en = location.pathname.indexOf('/en/') === 0, HOME = en ? '/en/' : '/ko/';
  function say(korean, english) { return en ? english : korean; }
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
  function comma(n) { return n.toLocaleString(say('ko-KR', 'en-US')); }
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
  function dots(day) { return en ? day : day.replace(/-/g, '. ') + '.'; }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function monthDay(m, d) { return say(m + '월 ' + d + '일', ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1] + ' ' + d); }
  function some(n, one) { return comma(n) + ' ' + one + (n === 1 ? '' : 's'); } // 3 posts

  // ── 방 ──

  var STYLES = [
    { k: 'r', n: say('기본', 'Default'), hand: ['#15161a', '#15161a'], wall: ['#23262b', '#0f1116'] },
    { k: 'c', n: say('클레이', 'Clay'), hand: ['#22201c', '#22201c'], wall: ['#2b2e34', '#12141a'] },
    { k: 'pixel', n: say('픽셀', 'Pixel'), cell: 5, hand: ['#20232c', '#1b1d2a'], wall: ['#2b2e3a', '#12131d'] },
    { k: 'blue', n: say('청사진', 'Blueprint'), hand: ['#e8f1ff', '#e8f1ff'], wall: ['#113a78', '#08090b'] },
    { k: 'term', n: say('터미널', 'Terminal'), cell: 4, hand: ['#16241c', '#050806'], wall: ['#f4f3ee', '#050806'] },
    { k: 'chalk', n: say('분필/마커', 'Chalk/Marker'), hand: ['#22252a', '#f4f2e8'], wall: ['#fbfbfa', '#17191a'] }
  ];
  // [이름, 보이는 이름, 자리(왼쪽 위와 오른쪽 아래, 1600×1000), 다가갈 배율]
  var THINGS = [
    ['shelf', say('책장', 'Bookcase'), [196, 224, 610, 790], 1.5],
    ['clock', say('시계', 'Clock'), [668, 176, 823, 330], 3],
    ['calendar', say('달력', 'Calendar'), [863, 250, 937, 348], 3.4],
    ['year', say('액자', 'Frame'), [1010, 210, 1127, 300], 3.4],
    ['marks', say('포스터', 'Poster'), [1146, 200, 1237, 329], 3.2],
    ['board', say('칠판', 'Board'), [0, 172, 128, 556], 2.2],
    ['plant', say('화분', 'Plant'), [1099, 519, 1252, 803], 1.8],
    ['paper', say('종이 뭉치', 'Crumpled paper'), [262, 790, 480, 974], 2],
    ['marvin', say('마빈', 'Marvin'), [660, 331, 926, 845], 0],
    ['laptop', say('노트북', 'Laptop'), [701, 592, 850, 692], 3],
    ['lamp', say('스탠드', 'Lamp'), [892, 378, 1139, 706], 0],
    ['tank', say('커피탱크', 'Coffee tank'), [1227, 345, 1476, 747], 0],
    ['door', say('문', 'Door'), [1474, 136, 1600, 903], 0]
  ];
  var FACE = [680, 188, 811, 319], CAL = [863, 250, 937, 348];

  var stage = $('.room__stage'), view = $('.room__view'), bg = $('.room__bg'), marvin = $('.room__marvin');
  var hands = $('.room__hands'), panel = $('.room__panel'), body = $('.room__body'), looks = $('.room__styles'), light = $('.room__light');
  var kept = null;
  try { kept = localStorage.getItem('room-style'); } catch (e) { /* 저장이 막힌 브라우저 */ }
  var wanted = (/[?&]s=(\w+)/.exec(location.search) || [])[1] || kept;
  var style = STYLES.filter(function (s) { return s.k === wanted; })[0] || STYLES[0];
  var night = 0, current = null, width = 0, height = 0;

  function pick(box, now) { [].forEach.call(box.children, function (b) { b.setAttribute('aria-pressed', b.value === now); }); }
  function choice(box, value, text, act) {
    var b = el('button', '', text);
    b.type = 'button';
    b.value = value;
    b.addEventListener('click', act);
    box.append(b);
  }
  STYLES.forEach(function (x) {
    choice(looks, x.k, x.n, function () {
      style = x;
      try { localStorage.setItem('room-style', x.k); } catch (e) { /* 그대로 둔다 */ }
      draw();
    });
  });
  [['light', say('낮', 'Day')], ['dark', say('밤', 'Night')]].forEach(function (x) { choice(light, x[0], x[1], function () { window.setTheme(x[0]); }); });
  function flip() { window.setTheme(night ? 'light' : 'dark'); }
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  function notes() { return en && style.k === 'blue' ? '-en' : ''; } // 청사진에는 손으로 쓴 메모가 있다. 영어판은 배경, 머리, 영상이 따로 있다
  function draw() {
    night = +(document.documentElement.getAttribute('data-theme') === 'dark');
    var name = '/assets/images/room/' + style.k + night + notes(); // 그림을 바꾸면 ?v= 도 올린다
    root.classList.toggle('room--px', style.k === 'pixel');
    root.classList.toggle('room--soft', style.k === 'r' || style.k === 'c');
    root.style.setProperty('--wall', style.wall[night]);
    pick(looks, style.k);
    pick(light, night ? 'dark' : 'light');
    hands.style.visibility = 'hidden';
    bg.onload = function () { overlay(); hands.style.visibility = ''; };
    bg.src = name + '.webp?v=2';
    cast();
    walk.look();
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
    if (!t || !t[3] || panel.hidden) { stage.style.transform = ''; return; }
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
    var head = walk.head();
    if (head) { g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(head[0], head[1], head[2], 0, 7); g.fill(); g.restore(); }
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
    g.fillText(MONTHS[d.getMonth()], x + w / 2, y + 9);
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

  /* 머리는 공이라 돌아가도 윤곽과 빛은 그대로이고 얼굴의 선과 눈만 미끄러진다. 그래서 고개는 그림을 넘기지 않고,
   * 얼굴 없는 머리, 온통 선의 칠, 온통 눈의 칠 세 장(-h)을 두고 점마다 그 자리가 얼굴의 어디인지 계산해 섞는다.
   * 다리는 스물네 장(-l)을 넘긴다. 자리와 카메라는 moves.json, 얼굴의 무늬는 face.png(빨강 테두리, 초록 눈, 파랑 선). */
  var MOVES = '/assets/images/room/', plan = null, cels = null, pen = marvin.getContext('2d', { willReadFrequently: true }), drawn = '', faceMap = null;
  var REST = [0, 0], pose = [0, 0], speed = [0, 0], target = REST, seen = -1e9, act = null, kick = null, last = 0, next = performance.now() + 2500;
  // 화면의 점 하나가 그림의 몇 점인가. 얼굴의 선은 그림보다 두 배 촘촘히 그려야 계단이 지지 않는다
  function grain() { return style.k === 'pixel' ? 5 : style.k === 'term' ? 1 : .5; }
  var CELL = { pixel: 5, term: 4 }; // 칸으로 된 그림체는 얼굴도 칸마다 하나로 정한다

  function clip(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ease(t) { t = clip(t, 0, 1); return t * t * (3 - 2 * t); }
  function picture(url) {
    var im = new Image();
    im.src = url;
    return (im.decode ? im.decode() : new Promise(function (ok, no) { im.onload = ok; im.onerror = no; })).then(function () { return im; });
  }
  function sheet(im, i, w, h) { // 가로로 늘어놓은 것 가운데 i 번째 칸을 w×h 로
    var c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), one = i === null ? im.naturalWidth : im.naturalWidth / 3;
    c.width = w; c.height = h;
    g.imageSmoothingQuality = 'high';
    g.drawImage(im, (i || 0) * one, 0, one, im.naturalHeight, 0, 0, w, h);
    return g.getImageData(0, 0, w, h);
  }
  // 머리 자리의 점(그림 좌표)에서 쏜 빛이 머리에 닿는 곳. 머리가 붙은 몸의 좌표(x 옆, y 위, z 앞)로, 반지름으로 나누지 않은 것
  function globe(z) {
    var h = plan.head, w = h[2] / z, n = h[3] / z, out = new Float32Array(w * n * 4), R = plan.radius, C = plan.center, E = plan.eye, f = plan.focal * 1600, S = plan.shift; // S 는 렌즈를 민 만큼
    var a = plan.yaw * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a);
    function into(v) { return [ca * v[0] + sa * v[1], v[2], sa * v[0] - ca * v[1]]; }
    var o = into([E[0] - C[0], E[1] - C[1], E[2] - C[2]]);
    for (var y = 0, i = 0; y < n; y++) for (var x = 0; x < w; x++, i += 4) {
      var u = (plan.box[0] + h[0] + (x + .5) * z - 800 + S[0] * 1600) / f, v = -(plan.box[1] + h[1] + (y + .5) * z - 500 - S[1] * 1600) / f;
      var d = into([0, 1, 2].map(function (k) { return plan.right[k] * u + plan.up[k] * v - plan.back[k]; }));
      var A = 0, B = 0, G = -1;
      for (var k = 0; k < 3; k++) { A += d[k] * d[k] / R[k] / R[k]; B += d[k] * o[k] / R[k] / R[k]; G += o[k] * o[k] / R[k] / R[k]; }
      var q = B * B - A * G;
      if (q <= 0) continue;
      var t = (-B - Math.sqrt(q)) / A;
      out[i] = o[0] + d[0] * t; out[i + 1] = o[1] + d[1] * t; out[i + 2] = o[2] + d[2] * t; out[i + 3] = Math.max(.12, Math.sqrt(q / A)); // 넷째는 면이 우리를 향한 정도
    }
    return out;
  }
  function cast() { // 지금 그림체의 자료를 받는다
    var mine = cels = { leg: null, hand: null, head: null }, name = MOVES + style.k + night, z = grain();
    drawn = '';
    marvin.style.visibility = 'hidden';
    if (!plan) return;
    var b = plan.box, h = plan.head;
    marvin.width = b[2] / z; marvin.height = b[3] / z;
    marvin.style.left = b[0] / 16 + '%'; marvin.style.top = b[1] / 10 + '%';
    marvin.style.width = b[2] / 16 + '%'; marvin.style.height = b[3] / 10 + '%';
    picture(name + notes() + '-h.webp?v=2').then(function (im) {
      if (cels !== mine) return;
      var w = h[2] / z, n = h[3] / z;
      mine.head = [0, 1, 2].map(function (i) { return sheet(im, i, w, n); });
      mine.out = new ImageData(w, n);
      mine.at = globe(z);
      mine.line = new Float32Array(w * n); mine.shine = new Float32Array(w * n);
      for (var i = 0; i < mine.at.length; i += 4) if (!mine.at[i + 3]) mine.head[0].data[i + 3] = 0; // 머리 밖은 뒤의 방 그림이 비친다
      paintMarvin();
      marvin.style.visibility = '';
      if (!still) { picture(name + '-l.webp?v=2').then(function (im) { mine.leg = im; }); picture(name + '-a.webp?v=2').then(function (im) { mine.hand = im; }); }
    }).catch(function () { /* 못 받으면 얼굴 없이 둔다 */ });
  }
  // 고개를 옆으로 hy, 아래위로 hp 도 돌리고 눈을 eye 만큼 뜬 얼굴
  function face(hy, hp, eye) {
    var z = grain(), w = plan.head[2] / z, n = plan.head[3] / z, r = Math.PI / 180, R = plan.radius, at = cels.at, D = cels.out.data;
    var P = cels.head[0].data, K = cels.head[1].data, G = cels.head[2].data;
    var a = hy * r, b = (plan.tilt[0] + hp) * r, c = plan.tilt[1] * (1 - Math.abs(hy) / 90) * r;
    var ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    // 거꾸로 돌리는 행렬 (옆, 아래위, 갸웃의 차례로 돌린 것의 전치)
    var m = [ca * cc + sa * sb * sc, cb * sc, -sa * cc + ca * sb * sc, -ca * sc + sa * sb * cc, cb * cc, sa * sc + ca * sb * cc, sa * cb, -sb, ca * cb];
    var cell = CELL[style.k] ? CELL[style.k] / z : 0, wave = style.k === 'chalk' ? .006 : 0, foot = .0087 * z, line = cels.line, shine = cels.shine;
    var A0 = m[0] / R[0], A1 = m[1] / R[0], A2 = m[2] / R[0], B0 = m[3] / R[1], B1 = m[4] / R[1], B2 = m[5] / R[1], C0 = m[6], C1 = m[7], C2 = m[8], N = w * n;
    var hot = red; // 커피를 마신 눈
    D.set(P); // 선도 눈도 없는 데는 얼굴 없는 머리 그대로
    if (cell) { line.fill(0); shine.fill(0); }
    for (var i = 0, p = 0; p < N; i += 4, p++) {
      var near = at[i + 3];
      if (!near) continue;
      var X = at[i], Y = at[i + 1], Z = at[i + 2], x = A0 * X + A1 * Y + A2 * Z, y = B0 * X + B1 * Y + B2 * Z;
      if (wave) { y += wave * Math.sin(x * 19 + 1); x += wave * Math.sin(y * 17); }
      var side = x < 0 ? -x : x, off = Math.abs(side - .835), ink = 0, green = 0;
      if (off < .16) { // 옆판의 선
        var g = foot * Math.sqrt(Math.max(.02, 1 - x * x)) / near;
        if (off < 1.25 * g) ink = Math.min(1, .013 / g) * Math.min(1, 1.25 - off / g) * .65;
      }
      if (y > -.62 && y < -.24 && C0 * X + C1 * Y + C2 * Z > .015) { // 눈과 그 위의 선. 무늬는 이웃 넷을 섞어 읽고, 비스듬한 데서는 흐린 것을 읽는다
        var M = faceMap[near < .5 || z > 1 ? 1 : 0], F = M.data, S = M.width, v = y / 2 + .5, u = (x / 2 + .5) * S - .5, e = (.6484 - (v - .3516) / eye) * S - .5, I = u | 0, J = e | 0, q, a0, a1, b0, b1;
        if (I >= 0 && I < S - 1 && J >= 0 && J < S - 1) {
          a1 = u - I; a0 = 1 - a1; b1 = e - J; b0 = 1 - b1; q = (J * S + I) * 4;
          ink = Math.max(ink, ((F[q] * a0 + F[q + 4] * a1) * b0 + (F[q + 4 * S] * a0 + F[q + 4 * S + 4] * a1) * b1) / 255);
          green = ((F[q + 1] * a0 + F[q + 5] * a1) * b0 + (F[q + 4 * S + 1] * a0 + F[q + 4 * S + 5] * a1) * b1) / 255;
          if (side < .835) { // 선은 눈을 감아도 그대로이고, 옆판의 선에서 멈춘다
            e = (1 - v) * S - .5; J = e | 0; b1 = e - J; b0 = 1 - b1; q = (J * S + I) * 4 + 2;
            ink = Math.max(ink, ((F[q] * a0 + F[q + 4] * a1) * b0 + (F[q + 4 * S] * a0 + F[q + 4 * S + 4] * a1) * b1) / 255);
          }
        }
      }
      if (cell) { line[p] = ink; shine[p] = green; } else if (ink + green > .004) mix(i, ink * (1 - green), green);
    }
    function mix(i, dark, green) {
      var rest = 1 - dark - green, top = hot && Math.max(G[i], G[i + 1], G[i + 2]);
      for (var k = i; k < i + 3; k++) D[k] = P[k] * rest + K[k] * dark + (hot ? G[k] + (top * (k === i ? 1.12 : .15) - G[k]) * hot : G[k]) * green;
    }
    if (cell) for (var by = 0; by < n; by += cell) for (var bx = 0; bx < w; bx += cell) { // 칸마다 하나로
      var l = 0, h = 0, k, o;
      for (k = 0; k < cell; k++) for (o = 0; o < cell; o++) { l += line[(by + k) * w + bx + o]; h += shine[(by + k) * w + bx + o]; }
      l = l / cell / cell > .2 ? 1 : 0; h = h / cell / cell > .3 ? 1 : 0;
      if (l || h) for (k = 0; k < cell; k++) for (o = 0; o < cell; o++) mix(((by + k) * w + bx + o) * 4, h ? 0 : 1, h);
    }
    pen.putImageData(cels.out, plan.head[0] / z, plan.head[1] / z);
  }
  var swing = null, tap = null, breath = 0, lid = 0, red = 0, sip = 0;
  /* 시각마다 다르다. 새벽에는 꾸벅꾸벅 졸고, 밤에는 한숨이 잦고, 아침에는 커피부터 찾는다.
   * [이 시각부터, 졸 확률, 한숨 쉴 확률, 혼자 할 일 가운데 커피의 몫]. 나머지 확률은 눈 깜박임이다 */
  var MOODS = [[0, .12, .5, .3], [1, .4, .2, .2], [6, .1, .3, .8], [10, 0, .28, .35], [13, .1, .28, .5], [15, 0, .28, .35], [22, .04, .5, .3]];
  var clock = +(/[?&]hour=(\d\d?)(?:&|$)/.exec(location.search) || [])[1], sleepy = 0, nap = 0; // sleepy: 얼마나 잠들었나(0–1), nap: 깰 시각
  function mood() { var h = clock >= 0 ? clock : new Date().getHours(); return MOODS.filter(function (m) { return m[0] <= h; }).pop(); }
  function paintMarvin() {
    if (!cels.head) return;
    var z = grain(), leg = swing !== null && cels.leg ? Math.round(swing) : -1, down = Math.max(breath * 1.1, 12.5 * sleepy), eye = Math.min(breath ? Math.max(.35, 1 - .065 * breath) : 1 - .94 * lid / 4, 1 - .94 * ease(sleepy * 1.5));
    var key = [pose[0].toFixed(2), (pose[1] + down).toFixed(2), eye.toFixed(2), leg, tap, red.toFixed(2)].join();
    if (key === drawn) return;
    drawn = key;
    pen.clearRect(0, 0, marvin.width, marvin.height);
    if (tap !== null && cels.hand) cel(cels.hand, plan.hand, tap);
    if (leg >= 0) cel(cels.leg, plan.leg, leg);
    function cel(im, q, i) { // 모아 둔 그림의 i 번째 칸
      var u = style.k === 'pixel' ? 5 : 1, w = q[2] / u, h = q[3] / u, e = style.k === 'pixel' ? 0 : 4; // 가장자리에는 옆 칸의 색이 압축 때 번져 있다
      pen.drawImage(im, i % plan.cols * w + e, Math.floor(i / plan.cols) * h + e, w - 2 * e, h - 2 * e, (q[0] + e) / z, (q[1] + e) / z, (w - 2 * e) * u / z, (h - 2 * e) * u / z);
    }
    face(pose[0], pose[1] + down, eye);
  }
  root.addEventListener('pointermove', function (e) {
    var b = stage.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 1600 - plan.box[0] - plan.head[0] - plan.head[2] / 2, y = (e.clientY - b.top) / b.height * 1000 - plan.box[1] - plan.head[1] - plan.head[3] / 2;
    target = [clip(x / 14 - plan.yaw, -52, 52), clip(y / 24, -16, 9)];
    seen = performance.now();
  });
  function sighs() { target = REST; seen = -1e9; act = { kind: 'sigh', from: 0 }; }
  function step(t) {
    requestAnimationFrame(step);
    var dt = Math.min(.05, (t - last) / 1000);
    last = t;
    if (document.hidden || !plan || !cels || !cels.head) return;
    var looking = t - seen < 2600 && !walk.busy(), goal = looking ? target : REST;
    for (var i = 0; i < 2; i++) { // 용수철을 넘치지 않게 눌러 따라간다. 마빈은 서두르지 않는다
      speed[i] += ((goal[i] - pose[i]) * 34 - speed[i] * 11.6) * dt;
      pose[i] += speed[i] * dt;
    }
    var calm = Math.abs(pose[0]) + Math.abs(pose[1]) < .4;
    if (!looking && calm && Math.abs(speed[0]) + Math.abs(speed[1]) < .6) pose = [0, 0];
    if (looking) next = Math.max(next, t + 1200);
    if (!act && !nap && !looking && calm && t > next && !walk.busy()) doze(t);
    breath = lid = 0;
    if (nap && (t > nap || looking || walk.busy())) { nap = 0; next = t + 900 + Math.random() * 3000; } // 누가 오면 고개를 번쩍 든다
    sleepy = nap ? sleepy + (1 - sleepy) * .55 * dt : sleepy < .01 ? 0 : sleepy * Math.exp(-9 * dt);
    hush = walk.busy() ? Math.max(0, hush - dt / .5) : 1;
    if (!hush) { act = kick = typing = null; legsAt = Math.max(legsAt, t + 3000); handsAt = Math.max(handsAt, t + 1500); }
    if (act && (calm || act.from)) {
      act.from = act.from || t;
      var s = (t - act.from) / 1000;
      if (act.kind === 'blink') lid = 4 * (s < .09 ? s / .09 : s < .14 ? 1 : 1 - (s - .14) / .13);
      else breath = 12 * ease(hush) * (s < 1 ? ease(s) : s < 1.7 ? 1 : 1 - ease((s - 1.7) / 1.1));
      if (s > (act.kind === 'blink' ? .27 : 2.8)) { act = null; lid = breath = 0; next = t + 1800 + Math.random() * 2800; }
    }
    red = 0;
    if (sip) { var c = (t - sip) / 1000; red = Math.max(0, ease(c / .3) * ease((12 - c) / 2)); if (c > 12) sip = 0; }
    // 다리는 고개와 따로 흔든다
    if (!kick && cels.leg && t > legsAt && !walk.busy() && !nap) kick = t;
    swing = null;
    if (kick) {
      var k = (t - kick) / 1000, size = ease(k / .8) * ease((5.4 - k) / 1.2);
      swing = 11.5 + 11.5 * size * ease(hush) * Math.sin(k * 2 * Math.PI / 1.35);
      if (k > 5.4) { kick = null; swing = null; legsAt = t + 6000 + Math.random() * 9000; }
    }
    // 손은 두 손을 번갈아 아주 조금 든다. 몇 자 치고 쉰다
    tap = null;
    if (!typing && cels.hand && t > handsAt && !walk.busy() && !nap) typing = [t, 1400 + Math.random() * 2600];
    if (typing) {
      var p = (t - typing[0]) / 1000, all = typing[1] / 1000;
      if (p > all) { typing = null; handsAt = t + 1500 + Math.random() * 5000; }
      else tap = Math.round(5.5 + 5.5 * ease(hush) * ease(p / .3) * ease((all - p) / .4) * Math.sin(p * 9.5) * (.55 + .45 * Math.sin(p * 3.1 + 1)));
    }
    paintMarvin();
    if (!act && !kick && !typing && !pose[0] && !pose[1] && !sleepy) walk.ready();
    alone(t);
  }
  function doze(t) {
    var m = mood(), r = Math.random();
    if (r < m[1]) nap = t + 7000 + Math.random() * 9000;
    else act = { kind: r < m[1] + m[2] ? 'sigh' : 'blink', from: 0 };
  }
  // 아무도 손대지 않으면 스스로 일어난다. 처음은 1분쯤 뒤, 그다음부터는 몇 분에 한 번
  var quiet = performance.now(), wait = 50000 + Math.random() * 30000, stroll = 0;
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function (k) { document.addEventListener(k, function () { quiet = performance.now(); }, { passive: true, capture: true }); });
  function alone(t) {
    if (walk.busy() || current || nap || document.querySelector('dialog[open]')) { quiet = Math.max(quiet, t - wait * .5); return; }
    if (t - quiet < wait || navigator.connection && navigator.connection.saveData) return;
    quiet = t; wait = 120000 + Math.random() * 150000;
    var coffee = mood()[3], r = Math.random();
    if (r < coffee) { walk.chore('coffee'); return; }
    var place = ['paper', 'plant', 'board', 'shelf'][Math.floor((r - coffee) / (1 - coffee) * 4)];
    walk.to(place, place === 'paper' ? null : function () { // 잠시 서 있다가 돌아온다. 그사이 물건을 누르면 그 말을 따른다
      clearTimeout(stroll);
      stroll = setTimeout(function () { if (!current) walk.to(''); }, 2500 + Math.random() * 3000);
    });
  }
  var hush = 1; // 일어나기 전에 하던 움직임을 반 초 동안 잦아들게 한다
  var typing = null, handsAt = performance.now() + 3000;
  var legsAt = performance.now() + 5000;
  Promise.all([fetch(MOVES + 'moves.json').then(function (r) { return r.json(); }), picture(MOVES + 'face.png')]).then(function (got) {
    plan = got[0];
    faceMap = [sheet(got[1], null, 512, 512), sheet(got[1], null, 256, 256)];
    cast();
    if (!still) requestAnimationFrame(step);
  });

  // ── 영상의 색을 방 그림에 맞춘다 ──

  /* 브라우저는 영상과 그림의 색을 서로 다른 길로 내보내서, 크기를 줄이는 법도 달라서, 그대로 겹치면 배경의 색과 가는 선이 달라 보인다. 그래서 영상은 방 그림 뒤에서 틀고,
   * 그 장면을 캔버스에 그리면서 (1) 같은 자리의 방 그림과 견주어 색을 맞추고 (2) 달라지지 않은 곳은 비워서 밑의 방 그림이 그대로 비치게 한다.
   * WebGL 이 없으면 영상을 그대로 보인다. */
  function matcher(film, out) {
    var g = null, W = 800, H = 500, fits = {}, still = '', fit = '', look = {};
    try { g = out.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false }); } catch (e) { /* 아래에서 그만둔다 */ }
    if (!g) return null;
    function shader(kind, text) { var x = g.createShader(kind); g.shaderSource(x, text); g.compileShader(x); g.attachShader(prog, x); }
    var prog = g.createProgram();
    shader(g.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}');
    shader(g.FRAGMENT_SHADER, 'precision highp float;varying vec2 u;uniform sampler2D film,bg,fit;uniform float mode,cell;uniform vec2 key;' +
      'vec2 n;float f(float v,float y){return texture2D(fit,vec2((v*255.+.5)/256.,y)).r;}' +
      'vec3 at(vec2 q){vec3 v=texture2D(film,q).rgb;return vec3(f(v.r,1./6.),f(v.g,.5),f(v.b,5./6.));}' +
      'float far(vec2 q){vec3 d=abs(at(q)-texture2D(bg,q).rgb);return max(d.r,max(d.g,d.b));}' + // 그림과 얼마나 다른가
      'void main(){n=vec2(1600.,1000.)/cell;vec2 q=cell>1.?(floor(u*n)+.5)/n:u;vec3 v=texture2D(film,q).rgb,s=texture2D(bg,q).rgb;' +
      'if(mode<.5){gl_FragColor=vec4(v,1.);return;}if(mode<1.5){gl_FragColor=vec4(s,1.);return;}' +
'vec2 e=(cell>1.?1.:1.5)/n;float d=far(q);d=max(d,max(max(far(q+e),far(q-e)),max(far(q+vec2(e.x,-e.y)),far(q+vec2(-e.x,e.y)))));' + // 둘레까지 보아 옅은 테두리가 남지 않게
      'float m=smoothstep(key.x,key.y,d);gl_FragColor=vec4(at(q)*m,m);}');
    g.bindAttribLocation(prog, 0, 'p');
    g.linkProgram(prog);
    if (!g.getProgramParameter(prog, g.LINK_STATUS)) return null;
    g.useProgram(prog);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW);
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
    ['film', 'bg', 'fit'].forEach(function (n, i) {
      g.activeTexture(g.TEXTURE0 + i);
      g.bindTexture(g.TEXTURE_2D, g.createTexture());
      [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, i < 1 ? g.LINEAR : g.NEAREST], [g.TEXTURE_MAG_FILTER, i < 1 ? g.LINEAR : g.NEAREST]].forEach(function (x) { g.texParameteri(g.TEXTURE_2D, x[0], x[1]); });
      g.uniform1i(g.getUniformLocation(prog, n), i);
    });
    ['mode', 'cell', 'key'].forEach(function (n) { look[n] = g.getUniformLocation(prog, n); });
    function show(mode, w, h) { g.viewport(0, 0, w, h); g.uniform1f(look.mode, mode); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
    function read(mode) { var a = new Uint8Array(W * H * 4); show(mode, W, H); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, a); return a; }
    // 가로세로 여덟 점씩 묶은 평균끼리 견주어, 영상의 값마다 얼마를 더하면 그림이 되는지 구한다. 걷는 도중에 불러도 방의 대부분은 그대로라 맞는다
    function measure() {
      var a = read(0), b = read(1), t = new Uint8Array(256 * 3 * 4), B = 8, cols = W / B, rows = Math.floor(H / B);
      for (var c = 0; c < 3; c++) {
        var at = [], off = [];
        for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
          for (var p = 0, q = 0, n = 0; n < B * B; n++) { var i = (((y * B + (n >> 3)) * W) + x * B + (n & 7)) * 4 + c; p += a[i]; q += b[i]; }
          at.push(p / 64); off.push((q - p) / 64);
        }
        var mid = off.slice().sort(function (u, v) { return u - v; })[off.length >> 1];
        for (var v = 0; v < 256; v++) {
          var top = 0, low = 1e-9;
          for (n = 0; n < at.length; n++) if (Math.abs(off[n] - mid) < 8) { var d = (at[n] - v) * (at[n] - v), w = Math.exp(-d / 100) + 1e-4 * Math.exp(-d / 5000); top += w * off[n]; low += w; }
          t[(c * 256 + v) * 4] = Math.max(0, Math.min(255, Math.round(v + top / low)));
        }
      }
      return t;
    }
    out.addEventListener('webglcontextlost', function () { root.classList.add('room--plain'); });
    return function (name, cell, soft) { // 지금 장면을 그린다. 아직 그릴 수 없으면 거짓
      if (film.readyState < 2 || film.seeking || !bg.complete || !bg.naturalWidth) return false;
      try {
        if (still !== bg.src) { g.activeTexture(g.TEXTURE1); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, bg); still = bg.src; }
        g.activeTexture(g.TEXTURE0);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, film);
        g.uniform1f(look.cell, cell);
        g.uniform2f(look.key, (soft ? 3 : cell > 1 ? 6 : 12) / 255, (soft ? 7 : cell > 1 ? 12 : 20) / 255);
        if (fit !== name) {
          fits[name] = fits[name] || measure();
          g.activeTexture(g.TEXTURE2);
          g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 256, 3, 0, g.RGBA, g.UNSIGNED_BYTE, fits[name]);
          fit = name;
        }
        show(2, 1600, 1000);
      } catch (e) { root.classList.add('room--plain'); }
      return true;
    };
  }

  // ── 자리에서 일어나는 마빈 ──

  /* 책장, 칠판, 화분은 걸어갔다가 창을 닫으면 돌아온다. 종이 뭉치는 앉은 채 한 장 찢어 던지고, 커피탱크는 받아 와서 마신다.
   * 동작마다 방 전체를 담은 영상이 하나씩 있고(그림체와 낮밤마다), 멈춰 있는 방 그림 위에 겹쳐 튼다. 첫 장과 끝 장이 앉아 있는
   * 모습과 같아서 이어진다. 물건의 창은 다 걸어간 다음에(종이는 던진 다음에) 뜬다. 걸어간 뒤에는 끝 장에 멈춰 둔다. walk.json 에 장수와, 시계와 달력을 가리는 장의 머리 자리가 있다.
   * 영상을 못 받았거나 움직임을 줄인 설정에서는 전처럼 앉아 있는다. */
  var walk = (function () {
    var film = $('.room__film'), sheet = $('.room__walk'), info = null, FILMS = MOVES + 'walk/';
    var PLACES = { shelf: 1, board: 1, plant: 1 }, at = '', want = '', jobs = [], now = null, armed = false, late = 0, then = null; // then: 할 일을 마치면 부를 것
    if (!still) fetch(FILMS + 'walk.json').then(function (r) { return r.json(); }).then(function (j) { info = j; });
    var match = still ? null : matcher(film, sheet), fresh = true, drawn = 0;
    if (!match) root.classList.add('room--plain');
    function plain() { if (root.classList.contains('room--plain') && film.nextElementSibling !== sheet) sheet.before(film); } // 영상을 그대로 보일 때는 방 그림 앞으로
    plain();
    function paint() { var ok = !match || match(style.k + night, style.k === 'pixel' ? 5 : 1, style.k === 'r' || style.k === 'c'); if (ok) { fresh = false; drawn = performance.now(); plain(); } return ok; }
    function frame() { fresh = true; film.requestVideoFrameCallback(frame); }
    if (film.requestVideoFrameCallback) film.requestVideoFrameCallback(frame);
    film.addEventListener('seeked', function () { if (busy()) paint(); });
    bg.addEventListener('load', function () { if (busy() && film.src) paint(); });
    function able() { return info && !still; }
    function busy() { return !!(now || at || want || jobs.length); }
    function url(name) { return FILMS + style.k + night + notes() + '/' + name + '.mp4'; }
    function pump() { // 다음에 할 동작을 정한다
      if (now) return;
      var name = at && (at !== want || jobs.length) ? at + '-back' : !at && jobs.length ? jobs[0] : !at && want ? want + '-go' : '';
      if (!name) { done(); return; }
      now = name; armed = false;
      sip = 0;
      film.src = url(name);
      film.load();
      clearTimeout(late);
      late = setTimeout(fail, 12000); // 아주 느리면 그만두고 제자리에 둔다
      if (at) start(); // 서 있을 때는 바로, 앉아 있을 때는 고개와 다리가 멎은 다음에
    }
    function done() { var f = then; then = null; if (f) f(); }
    function start() {
      if (!now || armed) return;
      armed = true;
      var mine = now;
      film.play().catch(function () { if (now === mine) fail(); });
    }
    film.addEventListener('playing', function () { if (now) { clearTimeout(late); if (paint()) sheet.classList.add('is-on'); requestAnimationFrame(watch); } });
    film.addEventListener('error', function () { if (now) fail(); });
    film.addEventListener('ended', function () {
      if (!now) return;
      var name = now, end = name.split('-');
      now = null;
      if (end[1] === 'go') at = end[0];
      else {
        at = '';
        if (jobs[0] === name) jobs.shift();
        if (name === 'coffee') sip = performance.now() - (info.coffee.n - info.coffee.red) / 24 * 1000; // 영상에서 빨개진 때부터 센다
        paintMarvin();
        requestAnimationFrame(function () { requestAnimationFrame(function () { if (!now && !at) sheet.classList.remove('is-on'); }); });
      }
      watch();
      pump();
    });
    function fail() {
      clearTimeout(late);
      if (jobs[0] === 'coffee') sip = performance.now();
      now = null; at = ''; jobs = []; want = '';
      sheet.classList.remove('is-on');
      film.pause();
      film.removeAttribute('src');
      overlay();
      done();
    }
    var hid = '';
    function head() {
      if (!sheet.classList.contains('is-on') || !info || !film.src) return null;
      var name = now || at && at + '-go', c = name && info[name];
      return c ? c.head[Math.min(c.n - 1, Math.floor(film.currentTime * 24 + .01))] || null : null;
    }
    function watch() {
      if (now && film.readyState > 1 && armed) { // 새 장면이 나왔을 때만 그린다
        if (fresh || !film.requestVideoFrameCallback || performance.now() - drawn > 120) { if (paint()) sheet.classList.add('is-on'); }
      } else if (!now) paint();
      mask();
      if (now) requestAnimationFrame(watch);
    }
    function mask() { // 머리가 시계나 달력을 지나는 동안만 다시 그린다
      var h = String(head());
      if (h !== hid) { hid = h; overlay(); }
    }
    return {
      busy: busy, head: head,
      ready: function () { if (now && !at) start(); },
      chore: function (name) { if (!able()) return false; if (jobs.indexOf(name) < 0) jobs.push(name); pump(); return true; },
      to: function (name, f) {
        then = null;
        if (!able()) { if (f) f(); return; }
        want = PLACES[name] ? name : '';
        if (name === 'paper' && !/paper/.test(jobs)) jobs.push('paper' + Math.floor(Math.random() * 3));
        if (want || name === 'paper') then = f;
        else if (f) f();
        pump();
      },
      look: function () { // 그림체나 낮밤이 바뀌었다
        if (!busy()) return;
        if (!able()) { var w = want; fail(); want = w && able() ? w : ''; return; }
        var t = film.currentTime, go = now;
        film.src = url(now || at + '-go');
        film.addEventListener('loadedmetadata', function () { film.currentTime = go ? t : film.duration - .02; if (go && armed) film.play(); }, { once: true });
      }
    };
  })();

  // ── 물건을 누르면 ──

  var data = null, redraw = null, stop = null, opener = null;
  function press(name, from) {
    if (name === 'lamp') return flip();
    if (name === 'door') { location.href = HOME; return; }
    if (name === 'laptop') { window.runHidden('terminal', from, true); return; }
    if (name === 'tank') { // 커피를 받으면 눈이 잠시 빨개진다
      if (current) back();
      if (walk.chore('coffee')) return;
      if (!still) sip = performance.now();
      else { red = 1; paintMarvin(); clearTimeout(sip); sip = setTimeout(function () { red = sip = 0; paintMarvin(); }, 12000); }
      return;
    }
    if (name === 'marvin') { if (walk.busy()) return; if (!still) sighs(); note(); return; }
    if (name === current) return;
    opener = from;
    history.pushState({ room: 1 }, '', '#' + name);
    open(name);
  }
  function note() {
    var old = $('.room__note');
    if (old) old.remove();
    var n = el('div', 'room__note'), a = el('a', '', say('마빈에 대하여', 'About Marvin'));
    a.href = HOME + 'about-Marvin';
    n.style.left = 788 / 16 + '%';
    n.style.top = '89%';
    stage.append(add(n, a));
    setTimeout(function () { n.remove(); }, 6000);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') root.classList.add('room--tab'); }, true);
  document.addEventListener('pointerdown', function () { root.classList.remove('room--tab'); }, true);
  THINGS.forEach(function (t) {
    var b = t[2], spot = el('button', 'room__thing room__thing--' + t[0]);
    spot.type = 'button';
    spot.setAttribute('aria-label', t[0] === 'door' ? say('문, 블로그로 나가기', 'Door, back to the blog') : t[1]);
    spot.append(el('span', '', t[1]));
    spot.style.cssText = 'left:' + b[0] / 16 + '%;top:' + b[1] / 10 + '%;width:' + (b[2] - b[0]) / 16 + '%;height:' + (b[3] - b[1]) / 10 + '%';
    spot.addEventListener('click', function () { press(t[0], spot); });
    $('.room__things').append(spot);
  });

  var HEAD = {};
  THINGS.forEach(function (t) { if (t[0] !== 'marvin' && t[0] !== 'laptop' && t[3]) HEAD[t[0]] = t[1]; });
  function open(name) {
    if (stop) { stop(); stop = null; }
    redraw = null;
    current = name;
    root.classList.remove('room--open');
    panel.hidden = true;
    zoom();
    load().catch(function () {}); // 걸어가는 동안 받아 둔다
    walk.to(name, function () { if (current === name) show(name); });
  }
  function show(name) {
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
    }, function () { if (current === name) body.append(el('p', '', say('기록을 불러오지 못했습니다.', 'The records could not be loaded.'))); });
  }
  function close() {
    if (!current) return;
    if (stop) { stop(); stop = null; }
    current = redraw = null;
    root.classList.remove('room--open');
    panel.hidden = true;
    zoom();
    walk.to('');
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

  function name(i) { return room.posts[i][en ? 4 : 2]; }
  function there(url) { return en ? url.replace('/ko/', '/en/') : url; }
  function link(i) {
    var a = el('a', '', name(i));
    a.href = there(room.posts[i][1]);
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

  var PRINTED = 2027; // 달력 PDF 가 있는 해. 해마다 scripts/math-calendar 로 두 벌을 새로 만들고 올린다
  var HOURS = [ // 열두 시부터
    ['|A_4|', '/ko/math/group_theory/symmetric_groups'], ['\\chi(\\mathbb{CP}^0)', '/ko/math/algebraic_varieties/cohomology_of_projective_spaces'],
    ['\\chi(S^2)', '/ko/math/algebraic_topology/characteristic_classes'], ['\\dim\\mathfrak{sl}_2', '/ko/math/lie_theory/Lie_groups'],
    ['\\dim\\mathbb{H}', '/ko/math/ring_theory/division_rings'], ['|\\mathbb{Z}/5|', '/ko/math/algebraic_structures/quotient_groups'],
    ['|S_3|', '/ko/math/representation_theory/character_theory'], ['|\\mathbb{F}_7|', '/ko/math/field_theory/fields'], ['|Q_8|', '/ko/math/ring_theory/division_rings'],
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
        if (known) { a.href = there(h[1]); a.title = name(by[h[1]]); }
        a.setAttribute('aria-label', (n || 12) + say('시', " o'clock"));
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
        add(under, say('지금은 ', 'It is '), tex(HOURS[h][0]), say('시입니다.', " o'clock."), el('br'));
        if (by[HOURS[h][1]] != null) under.append(link(by[HOURS[h][1]]));
      }
      tick();
      var timer = setInterval(tick, 1000);
      stop = function () { clearInterval(timer); };
    },

    calendar: function () {
      var d = today(), day = iso(d), md = day.slice(5), sorted = DAYS.slice().sort();
      body.append(el('p', 'room__today', say('', ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()] + ', ') + monthDay(d.getMonth() + 1, d.getDate()) + say(' ' + '일월화수목금토'[d.getDay()] + '요일', '')));
      var now = sorted.filter(function (x) { return x[0] === md; })[0], next = sorted.filter(function (x) { return x[0] > md; })[0] || sorted[0], p = el('p');
      function party(x, linked) {
        var a = el(linked ? 'a' : 'span', '', x[1]);
        if (linked) a.href = HOME + 'play/days?date=' + x[0];
        return a;
      }
      if (now) p.append(say('오늘은 ', 'Today is '), party(now, true), '. ');
      // 새해 이야기는 그해가 되어야 나온다
      add(p, say('다음 기념일은 ', 'The next day to remember is ') + monthDay(+next[0].slice(0, 2), +next[0].slice(3)) + ', ', party(next, next[2] !== 'newyear'), say('', '.'));
      body.append(p);
      if (d.getFullYear() === PRINTED) {
        var sheets = el('a', '', say(PRINTED + '년 수학 달력', 'A Calendar of Mathematics ' + PRINTED));
        sheets.href = '/assets/calendar/' + PRINTED + say('-ko', '-en') + '.pdf';
        sheets.target = '_blank';
        sheets.rel = 'noopener';
        body.append(add(el('p'), sheets, soft(say(' PDF, 달마다 그림 한 장과 기념일', ' PDF, with a picture and the days to remember for each month'))));
      }

      var past = {};
      function mark(date, i, what) { if (date < day) (past[date.slice(5)] = past[date.slice(5)] || []).push([date.slice(0, 4), i, what]); }
      room.posts.forEach(function (x, i) { mark(x[0], i, say('씀', 'written')); });
      room.rewrites.forEach(function (x) { mark(x[0], x[1], say('크게 고침', 'rewritten')); });
      var found = null, back = new Date(d), away = 0;
      for (; away < 366 && !found; away++) { found = past[iso(back).slice(5)]; if (!found) back.setDate(back.getDate() - 1); }
      if (found) {
        found = found.filter(function (x) { return !(x[0] === String(d.getFullYear()) && away === 1); }).sort().reverse();
        body.append(el('h3', '', say('몇 해 전 오늘', 'On this day')));
        if (away > 1) body.append(add(el('p'), soft(say('오늘 날짜에 쓴 글은 없습니다. 가장 가까운 ' + monthDay(back.getMonth() + 1, back.getDate()) + '의 기록입니다.', 'Nothing was written on this date. This is the nearest one, ' + monthDay(back.getMonth() + 1, back.getDate()) + '.'))));
        body.append(rows(found.map(function (x) { return [x[0] + say('년', ''), link(x[1]), ' ', soft(x[2])]; })));
      }

      body.append(el('h3', '', say('쓴 날들', 'Days of writing')));
      var count = {}, total = 0;
      Object.keys(room.calendar).forEach(function (k) { count[k.slice(0, 4)] = (count[k.slice(0, 4)] || 0) + 1; total++; });
      Object.keys(count).sort().reverse().forEach(function (y) {
        var s = svg('svg', { viewBox: '0 0 370 49', role: 'img', 'aria-label': say(y + '년에 쓴 날 ' + count[y] + '일', some(count[y], 'day') + ' of writing in ' + y) }), at = new Date(+y, 0, 1), shift = at.getDay();
        for (var n = 0; at.getFullYear() === +y; n++, at.setDate(at.getDate() + 1)) {
          var key = iso(at), v = room.calendar[key] || 0, r = svg('rect', { x: Math.floor((n + shift) / 7) * 7, y: (n + shift) % 7 * 7, width: 5.8, height: 5.8, fill: v ? 'var(--cell)' : 'var(--line)', opacity: v ? .25 + v * .1875 : .45 });
          if (key === day) { r.setAttribute('stroke', 'var(--brass)'); r.setAttribute('stroke-width', 1.4); }
          if (v) { var t = svg('title', {}); t.textContent = dots(key); r.append(t); }
          s.append(r);
        }
        body.append(add(el('div', 'room__year'), el('span', '', y), s, el('span', '', count[y] + say('일', ' d'))));
      });
      body.append(add(el('p'), soft(say('글을 새로 쓰거나 고친 날이 모두 ' + total + '일입니다. 많이 쓴 날일수록 짙고, 자동으로 고친 것은 세지 않았습니다. 2022년 7월 이전은 글의 날짜만 남아 있습니다.',
        some(total, 'day') + ' on which a post was written or revised. The more was written, the darker the day; automatic edits are not counted. Before July 2022 only the dates of the posts remain. The dates here are those of the Korean originals.'))));
    },

    shelf: function () {
      var lang = say('ko', 'en'), seg = el('p', 'room__seg'), ul = el('ul', 'room__shelf'), under = el('p', 'room__soft');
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
          var a = el('a', 'room__spine' + ['', ' room__spine--label', ' room__spine--cord'][(k.length * 5 + n) % 3]), name = SUBJECTS[k][lang === 'ko' ? 0 : 2];
          a.href = base + file;
          a.target = '_blank';
          a.rel = 'noopener';
          a.title = name + ', ' + book.pages + say('쪽', ' pages');
          a.style.setProperty('--h', SUBJECTS[k][1]);
          a.style.width = Math.max(27, 12 + book.pages / 4.6) + 'px';
          a.style.height = 176 + (k.length * 37 % 5) * 9 + 'px';
          var label = el('span', '', name);
          ul.append(add(el('li'), add(a, label, el('small', '', book.pages))));
          // 긴 제목은 책의 키를 키우고, 그래도 넘치면 글씨를 줄인다 (위아래 줄과 쪽수의 몫이 58px)
          var tall = parseFloat(a.style.height), size = 13.5;
          a.style.height = Math.min(214, Math.max(tall, label.offsetHeight + 58)) + 'px';
          while (label.offsetHeight + 58 > 214 && size > 9) { size -= .5; label.style.fontSize = size + 'px'; }
        });
        under.textContent = say(n + '권, ' + comma(pages) + '쪽. 두께는 쪽수를 따르고, 누르면 PDF가 열립니다.', some(n, 'book') + ', ' + comma(pages) + ' pages. The more pages, the thicker the spine. Each one opens as a PDF.');
      }
      list().catch(function () { base = 'https://math-jh.com/assets/books/'; return list(); }).then(function (b) { if (current === 'shelf') fill(b); })
        .catch(function () { if (current === 'shelf') under.textContent = say('책 목록을 불러오지 못했습니다.', 'The list of books could not be loaded.'); });
    },

    plant: function () {
      var P = room.posts, box = el('div', 'room__plant'), c = el('canvas'), line = el('p'), grow = el('div', 'room__grow'), play = el('button'), bar = el('input'), ticks = el('div', 'room__ticks');
      var icon = svg('svg', { viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor' }), shape = svg('path', { d: 'M7 5v14l12-7z' }), start = Date.parse('2021-08-01'), end = Math.max(Date.parse(P[P.length - 1][0]), Date.parse(iso(new Date())));
      var at = P.map(function (p) { return Date.parse(p[0]); }), now = end, g = c.getContext('2d'), spot = [], hot = -1, raf = 0;
      bar.type = 'range'; bar.min = 0; bar.max = 1000; bar.value = 1000;
      bar.setAttribute('aria-label', say('날짜', 'Date'));
      play.type = 'button';
      play.style.height = '44px';
      play.setAttribute('aria-label', say('처음부터 자라게 하기', 'Grow from the beginning'));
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
      add(body, line, add(box, c), add(grow, play, bar, ticks));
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
          var label = name(hot).replace(/\$/g, ''), wide = g.measureText(label).width + 18, x = clip(spot[hot][0] - wide / 2, 0, w - wide), y = Math.max(0, spot[hot][1] - 40);
          g.fillStyle = '#111e'; g.fillRect(x, y, wide, 26);
          g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(label, x + 9, y + 13.5);
        }
        var d = new Date(now);
        line.textContent = say(d.getUTCFullYear() + '년 ' + (d.getUTCMonth() + 1) + '월, 글 ' + n + '편과 정리와 명제 ' + comma(sum) + '개', MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear() + ', ' + some(n, 'post') + ' and ' + some(sum, 'theorem'));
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
        if (i >= 0 && (i === hot)) location.href = there(P[i][1]);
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
        [[r.posts, say('새 글', 'new posts')], [r.theorems, say('정리와 명제', 'theorems')], [r.days, say('쓴 날', 'days of writing')]].forEach(function (f) { add(facts, add(el('div'), el('b', '', comma(f[0])), f[1])); });
        var names = r.subjects.map(function (s) { return (SUBJECTS[s[0]] || [s[0], 0, s[0]])[en ? 2 : 0] + say(' ' + s[1] + '편', ' (' + s[1] + ')'); }).join(', ');
        add(body, el('h3', '', y + say('년', '')), facts, add(el('p'), say('많이 쓴 과목은 ', 'Mostly ') + names + say('. 가장 긴 글은 ', '. The longest post is '), link(r.longest[1]), '.'));
      });
    },

    marks: function () {
      body.append(rows(room.marks.slice().reverse().map(function (m) {
        if (m[1] !== 'text') return [dots(m[0]), milestone(m) + ', ', link(m[3])];
        var url = m[en ? 5 : 3], a = el(url ? 'a' : 'span', '', m[en ? 4 : 2]);
        if (url) a.href = url;
        return [dots(m[0]), a];
      })));
      body.append(add(el('p'), soft(say('정리의 수에는 명제, 보조정리, 따름정리도 넣었습니다. 글은 적힌 날짜 순서로 셉니다.', 'Propositions, lemmas and corollaries count as theorems. Posts are counted in the order of their dates, which are those of the Korean originals.'))));
    },

    paper: function () {
      var t = room.totals, L = t.labels, facts = el('div', 'room__facts');
      [[room.posts.length, say('글', 'posts')], [L['정의'], say('정의', 'definitions')], [(L['정리'] || 0) + (L['명제'] || 0) + (L['보조정리'] || 0) + (L['따름정리'] || 0), say('정리와 명제', 'theorems')],
        [t.proofs, say('증명', 'proofs')], [L['예시'], say('예시', 'examples')], [t.formulas, say('수식', 'formulas')]].forEach(function (f) { add(facts, add(el('div'), el('b', '', comma(f[0] || 0)), f[1])); });
      add(body, facts, el('h3', '', say('가장', 'The most')), rows([
        [say('긴 글', 'Longest post'), link(room.long[0][1]), ' ', soft(comma(room.long[0][0]) + say('자', ' characters'))],
        [say('긴 증명', 'Longest proof'), link(room.proof[1]), ' ', soft(room.proof[en ? 3 : 2].replace(/\$/g, ''))],
        [say('많이 인용된 글', 'Most cited'), link(room.cited[0][1]), ' ', soft(room.cited[0][0] + say('번', ' times'))]
      ]), el('h3', '', say('오래 다듬은 글', 'Longest in the making')), rows(room.polished.map(function (p) { return [p[0] + say('일', ' days'), link(p[1])]; })),
        add(el('p'), soft(say('글자 수에는 수식을 적은 글자도 들어 있습니다. 오래 다듬은 글은 내용을 고친 날이 많은 순서입니다.', 'Lengths include the characters of the formulas. The last list is ordered by the number of days on which a post was revised. Everything is counted on the Korean originals.'))));
    },

    board: function () {
      var seen = {};
      body.append(add(el('p'), say('해마다 새 글에 많이 쓴 기호 열 개입니다. ', 'The ten symbols used most in the new posts of each year. '), soft(say('처음 열 안에 든 기호는 색이 다릅니다.', 'A symbol new to the ten is in another color.'))));
      Object.keys(room.years).sort().forEach(function (y, n) {
        var line = el('div', 'room__signs');
        line.append(el('span', '', y));
        room.years[y].signs.forEach(function (s) {
          var cell = add(el('span', n && !seen[s[0]] ? 'is-new' : ''), tex(s[0]));
          cell.title = comma(s[1]) + say('번', ' times');
          line.append(cell);
          seen[s[0]] = 1;
        });
        body.append(line);
      });
      body.append(add(el('p'), soft(say('어느 해에나 많은 ∈, →, ⊆ 같은 기호는 뺐습니다.', 'Symbols common in every year, such as ∈, → and ⊆, are left out.'))));
    }
  };
  function nth(n) { return comma(n) + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); }
  function milestone(m) {
    if (m[1] === 'post') return m[2] === 1 ? say('첫 글', 'First post') : say(m[2] + '번째 글', nth(m[2]) + ' post');
    return say(comma(m[2]) + '번째 정리', nth(m[2]) + ' theorem');
  }

  // ── 시작 ──

  size();
  draw();
  window.addEventListener('resize', size);
  setInterval(function () { if (!document.hidden && !hands.style.visibility) overlay(); }, 5000);
  if (document.fonts) document.fonts.load('700 15px KaTeX_Main').then(function () { if (bg.complete && bg.naturalWidth) overlay(); });
  if (HEAD[location.hash.slice(1)]) route();
})();
