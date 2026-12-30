/* qed — 열린 증명 상자를 한꺼번에 닫고 증명 끝 표식을 쏟는다. Key_words.js 가 처음 칠 때 불러온다.
 *
 * 화면 안의 상자는 summary 를 눌러 Proof_animate.js 의 접힘을 그대로 쓰고, 화면 밖의 상자는 바로 닫는다.
 * 닫히는 동안 읽던 자리의 요소를 정해 두고 매 프레임 그 요소의 화면 위치를 맞춘다.
 * prefers-reduced-motion 이면 닫기만 한다.
 */
(function () {
  'use strict';

  var LIMIT = 1500;                                // 접힘(Proof_animate.js, 300ms)이 끝나지 않아도 자리 맞춤은 여기서 그친다
  var OPEN = 'details.proof[open], details.proof--alone[open]';
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // 읽던 자리: 화면 위쪽에 걸친 요소와, 다 닫힌 뒤 그 요소가 있을 높이.
  // 증명을 읽던 중이면 그 상자가 접힌 만큼(folded) 제목 줄을 화면 위로 데려온다.
  function place() {
    var masthead = document.querySelector('.masthead');
    var pinned = masthead && /fixed|sticky/.test(getComputedStyle(masthead).position);
    var line = (pinned ? Math.max(0, masthead.getBoundingClientRect().bottom) : 0) + 12;
    var enough = line + (window.innerHeight - line) * 0.4;
    var node = null;
    document.querySelectorAll(OPEN).forEach(function (d) {
      var r = d.getBoundingClientRect();
      if (!node && r.top < line && r.bottom > enough) node = d;
    });
    if (node) {
      var tall = node.offsetHeight, bar = node.querySelector('summary').offsetHeight;
      return {
        node: node, from: node.getBoundingClientRect().top, to: line,
        folded: function () { return node.open ? Math.min(1, (tall - node.offsetHeight) / Math.max(1, tall - bar)) : 1; }
      };
    }
    Array.prototype.some.call(document.querySelectorAll('.page__content > *'), function (el) {
      var r = el.getBoundingClientRect();
      if (!r.height || r.bottom <= line || (r.top < line && (el.matches(OPEN) || el.querySelector(OPEN)))) return false;
      node = el;
      return true;
    });
    if (!node) return null;
    var top = node.getBoundingClientRect().top;
    return { node: node, from: top, to: top, folded: function () { return 1; } };
  }

  function close() {
    var open = Array.prototype.slice.call(document.querySelectorAll(OPEN));
    if (!open.length) return;
    var keep = place(), root = document.documentElement, begin = performance.now();
    var fast = still.matches, mine = true;
    var visible = open.map(function (d) {
      var r = d.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    });
    root.style.overflowAnchor = 'none';            // 브라우저의 자리 맞춤과 겹치지 않게
    open.forEach(function (d, i) {
      if (!fast && visible[i]) { d.querySelector('summary').click(); return; }
      d.open = false;
      d.classList.remove('qed-open');
    });
    window.dispatchEvent(new Event('resize'));     // 바로 닫은 상자의 표식 자리를 Proof_animate.js 가 다시 잰다

    function hold() {
      if (!keep || !mine) return;
      var off = keep.node.getBoundingClientRect().top - (keep.from + (keep.to - keep.from) * keep.folded());
      if (Math.abs(off) > 0.5) window.scrollBy({ top: off, behavior: 'instant' });
    }
    function letGo() { mine = false; }
    function step() {
      var folding = document.querySelector('details[data-anim]') && performance.now() - begin < LIMIT;
      hold();
      if (folding) { requestAnimationFrame(step); return; }
      root.style.overflowAnchor = '';
      window.removeEventListener('wheel', letGo);
      window.removeEventListener('touchmove', letGo);
    }
    window.addEventListener('wheel', letGo, { passive: true });
    window.addEventListener('touchmove', letGo, { passive: true });
    step();
  }

  var canvas = null, marks = [], before = 0;

  function pour() {
    var w = window.innerWidth, h = window.innerHeight, ratio = Math.min(2, window.devicePixelRatio || 1);
    var mark = document.querySelector('.qed-mark');
    var plain = mark ? getComputedStyle(mark).backgroundColor : getComputedStyle(document.body).color;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.setAttribute('aria-hidden', 'true');
      canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:9999;pointer-events:none';
      document.body.appendChild(canvas);
      before = performance.now();
      requestAnimationFrame(draw);
    }
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    canvas.getContext('2d').scale(ratio, ratio);
    var count = Math.min(140, Math.round(w / 10));
    for (var i = 0; i < count; i++) {
      marks.push({
        x: Math.random() * w, y: -20 - Math.random() * h * 0.9, vx: (Math.random() - 0.5) * 60, vy: 120 + Math.random() * 160,
        size: 7 + Math.random() * 9, turn: Math.random() * 3, spin: (Math.random() - 0.5) * 7,
        color: i % 3 ? plain : '#c89441',          // 놋쇠색은 _data/brand.yml 의 brass
        bounced: 0, life: 1
      });
    }
  }

  function draw(now) {
    var dt = Math.min(0.04, (now - before) / 1000), g = canvas.getContext('2d');
    var w = window.innerWidth, h = window.innerHeight;
    before = now;
    g.clearRect(0, 0, w, h);
    marks = marks.filter(function (m) {
      m.vy += 1500 * dt;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.turn += m.spin * dt;
      if (m.y > h - m.size / 2 && m.vy > 0) {
        m.y = h - m.size / 2;
        m.vy *= -0.32;
        m.vx *= 0.6;
        m.spin *= 0.4;
        m.bounced++;
      }
      if (m.bounced > 1) m.life -= dt * 1.4;
      if (m.life <= 0) return false;
      g.save();
      g.globalAlpha = m.life;
      g.translate(m.x, m.y);
      g.rotate(m.turn);
      g.fillStyle = m.color;
      g.fillRect(-m.size / 2, -m.size / 2, m.size, m.size);
      g.restore();
      return true;
    });
    if (marks.length) { requestAnimationFrame(draw); return; }
    canvas.remove();
    canvas = null;
  }

  (window.HiddenFeatures = window.HiddenFeatures || {}).qed = function () {
    close();
    if (!still.matches) pour();
  };
})();
