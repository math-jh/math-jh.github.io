/* marvin.js — 이스터에그(은하·웜홀)에서 나가는 버튼. 플래카드를 양손으로 든 Marvin.
 * MarvinExit.create(lang) 이 버튼 요소를 돌려준다. 그림은 scripts/graph-egg/render_marvin.py 로 렌더한 marvin.webp 이고,
 * 고개를 숙인 장면부터 든 장면까지 열 장이 세로로 이어져 있다.
 * 플래카드의 글자는 언어마다 다르므로 그림 위에 따로 얹는다.
 */
(function () {
  'use strict';

  var picture = new URL('marvin.webp', document.currentScript.src).href;
  var LAST = 9, STEP = 40;                         // 마지막 장면의 번호, 한 장면의 길이(ms)
  new Image().src = picture;                       // 버튼이 나타나기 전에 받아 둔다

  function create(lang) {
    var ko = lang === 'ko';
    var sign = ko ? '길을 잃었나요?' : 'Are you lost?';
    var still = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'mv-exit';
    button.title = ko ? '그래프로 돌아가기 (Esc)' : 'Back to the graph (Esc)';
    button.setAttribute('aria-label', sign + ' ' + button.title);
    button.innerHTML = '<span class="mv-pic"></span>' +
      '<svg viewBox="0 0 250 260" aria-hidden="true"><path id="mv-line" d="M20.4 219.7Q127.1 226.2 230.6 215.2" fill="none"/>' +
      '<text text-anchor="middle"><textPath href="#mv-line" startOffset="50%">' + sign + '</textPath></text></svg>';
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
    // 스쳐 지나가는 포인터에는 반응하지 않게 잠깐 머문 뒤에 고개를 든다.
    button.addEventListener('pointerenter', function () { face(LAST, 90); });
    button.addEventListener('pointerleave', function () { face(0, 0); });
    button.addEventListener('focus', function () { face(LAST, 0); });
    button.addEventListener('blur', function () { face(0, 0); });
    return button;
  }

  window.MarvinExit = { create: create };
}());
