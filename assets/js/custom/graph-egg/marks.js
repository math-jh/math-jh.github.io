/* marks.js — 두 이스터에그 보기(은하·웜홀)가 같이 쓰는 강조 표시.
 * 무엇을 켤지는 카드(../Graph_page.js 의 marks())가 정해 넘기고, 여기서는 별의 밝기·색과 글 이름만 다룬다.
 *
 * marks = { focus, selected, pair: 글 id 또는 null, lit: Set(켜진 글), state(node): 'on'|'idle'|'off',
 *           links: [{ id, a, b, kind: 'on'|'soft'|'out' }], names: [{ id, title, main }] (중요한 것부터) }
 */
(function () {
  'use strict';

  var BRASS = [1, 0.80, 0.42], LIGHT = [1, 0.93, 0.76];

  /* 별 버퍼의 색·불투명도·크기를 목표값으로 천천히 옮긴다. rows 는 버퍼에 올린 배열,
     color 는 한 점 안에서 [r, g, b, a, 크기] 가 시작하는 자리다. */
  function stars(gl, buffer, rows, stride, color) {
    var base = new Float32Array(rows), now = new Float32Array(rows), goal = new Float32Array(rows), busy = false;
    return {
      set: function (nodes, marks) {
        nodes.forEach(function (node, i) {
          var o = i * stride + color, state = marks.state(node);
          var main = node.id === marks.focus || node.id === marks.selected || node.id === marks.pair;
          var ink = state === 'off' ? null : main ? LIGHT : marks.lit.has(node.id) ? BRASS : null;
          for (var k = 0; k < 3; k++) goal[o + k] = ink ? ink[k] : base[o + k];
          // 고른 글이 있을 때는 나머지를 더 낮추고, 짚기만 했을 때는 덜 낮춘다.
          var gain = state === 'off' ? (marks.selected ? 0.22 : 0.45) : state === 'idle' ? 0.6 : 1;
          goal[o + 3] = ink ? Math.max(base[o + 3], main ? 1 : 0.8) : base[o + 3] * gain;
          goal[o + 4] = base[o + 4] * (state !== 'off' && main ? 1.25 : 1);
        });
        busy = true;
      },
      step: function (share) {                     // 아직 움직이는 중이면 true
        if (!busy) return false;
        var far = 0;
        for (var i = 0; i < now.length; i++) {
          var gap = goal[i] - now[i];
          far = Math.max(far, Math.abs(gap)); now[i] += gap * share;
        }
        if (far < 0.003) { now.set(goal); busy = false; }
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, now);
        return busy;
      }
    };
  }

  /* 글 이름. 중요한 것부터 자리를 잡고, 겹치는 덜 중요한 이름은 숨긴다. avoid 는 이름이 피해야 할 요소들이다. */
  function names(layer, avoid) {
    var items = [], blocked = [], stale = true;
    function clear(box, placed) {
      return !placed.some(function (b) { return box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3]; });
    }
    return {
      set: function (list, most) {
        var kept = {};
        items.forEach(function (it) { kept[it.id] = it; });
        var small = 0;
        items = list.filter(function (n) { return n.main || ++small <= most; }).map(function (n) {
          var it = kept[n.id]; delete kept[n.id];
          if (!it) {
            it = { id: n.id, el: document.createElement('div') };
            it.el.textContent = n.title; layer.appendChild(it.el);
          }
          it.el.className = 'gx-label' + (n.main ? ' main' : '');
          it.main = n.main; it.on = false; it.w = it.el.offsetWidth; it.h = it.el.offsetHeight;
          return it;
        });
        Object.keys(kept).forEach(function (id) { kept[id].el.remove(); });
        stale = true;
      },
      // project(id) 는 { x, y, d, hidden } 을 준다. 카메라 뒤이거나 화면 밖이면 이름도 없다.
      place: function (project, W, H) {
        if (!items.length) return;
        if (stale) {                               // 제목 카드는 표시가 바뀐 뒤에 나타나므로 그릴 때 잰다
          var home = layer.getBoundingClientRect(); stale = false;
          blocked = avoid.map(function (el) {
            var b = el.getBoundingClientRect();
            return [b.left - home.left - 4, b.top - home.top - 4, b.right - home.left + 4, b.bottom - home.top + 4];
          });
        }
        var placed = blocked.slice();
        items.forEach(function (it) {
          var p = project(it.id), on = p.d > 0 && !p.hidden && p.x > 0 && p.x < W && p.y > 0 && p.y < H;
          if (on) {
            var x = Math.max(8, Math.min(W - it.w - 8, p.x - it.w / 2)), y = Math.max(8, Math.min(H - it.h - 8, p.y + (it.main ? 14 : 9)));
            var box = [x - 3, y - 1, x + it.w + 3, y + it.h + 1];
            on = it.main || clear(box, placed);
            if (on) { placed.push(box); it.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; }
          }
          if (on !== it.on) { it.on = on; it.el.classList.toggle('show', on); }
        });
      }
    };
  }

  // 켜진 선의 색과 진하기.
  function ink(kind) {
    return kind === 'soft' ? [BRASS, 0.2] : kind === 'out' ? [[0.80, 0.45, 0.16], 0.6] : [[1, 0.86, 0.6], 0.55];
  }

  window.EggMarks = { stars: stars, names: names, ink: ink };
}());
