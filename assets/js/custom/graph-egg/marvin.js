/* marvin.js — 이스터에그(은하·웜홀)에서 나가는 버튼. 비상구등을 목에 건 Marvin.
 * MarvinExit.create(lang) 이 버튼 요소를 돌려준다. 그림은 scripts/graph-egg/turn_marvin.py 가 아바타 사진의 머리만 돌려 만든 marvin-turn.webp 이고,
 * 왼쪽을 보는 장면부터 정면 쪽을 보는 장면까지 열 장이 세로로 이어져 있다.
 * 등의 글자는 언어마다 다르므로 그림 위에 따로 얹는다.
 */
(function () {
  'use strict';

  var picture = new URL('marvin-turn.webp', document.currentScript.src).href;
  var LAST = 9, STEP = 40;                         // 마지막 장면의 번호, 한 장면의 길이(ms)
  new Image().src = picture;                       // 버튼이 나타나기 전에 받아 둔다

  function create(lang) {
    var ko = lang === 'ko';
    var sign = ko ? '나가는 곳' : 'Way out';
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'mv-exit';
    button.title = ko ? '그래프로 돌아가기 (Esc)' : 'Back to the graph (Esc)';
    button.setAttribute('aria-label', sign + ' ' + button.title);
    button.innerHTML = '<span class="mv-pic"></span>' +
      '<svg viewBox="-14 0 750 780" aria-hidden="true"><text x="395" y="702" text-anchor="middle">' + sign + '</text></svg>';
    var pic = button.firstChild, at = 0, goal = 0, timer = 0;
    pic.style.backgroundImage = 'url("' + picture + '")';

    /* 장면은 번호로만 넘긴다. CSS transition 으로 배경 위치를 움직이면 도중에 되돌아갈 때
       장면과 장면 사이에 걸려 그림이 위아래로 밀려 보인다. */
    function turn() {
      timer = 0;
      if (at === goal) return;
      at = still ? goal : at + (goal > at ? 1 : -1);
      pic.style.backgroundPosition = '0 ' + (at * 100 / LAST) + '%';
      timer = window.setTimeout(turn, STEP);
    }
    function face(frame, wait) {
      goal = frame;
      if (at === 0 || !timer) { window.clearTimeout(timer); timer = window.setTimeout(turn, wait); }
    }
    // 스쳐 지나가는 포인터에는 반응하지 않게 잠깐 머문 뒤에 돌아본다.
    button.addEventListener('pointerenter', function () { face(LAST, 90); });
    button.addEventListener('pointerleave', function () { face(0, 0); });
    button.addEventListener('focus', function () { face(LAST, 0); });
    button.addEventListener('blur', function () { face(0, 0); });
    return button;
  }

  window.MarvinExit = { create: create };
}());
