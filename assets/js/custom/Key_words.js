/* 입력창 밖에서 친 낱말을 듣는다. qed 는 hidden/qed.js, marvin 은 hidden/terminal.js 를 그때 불러와 연다.
 * 한글 자판에서도 같은 글쇠면 통하게 e.key 가 로마자가 아니면 e.code 를 쓴다. akqls 는 한글로 친 "마빈".
 * 놀이터의 낱말 게임(/ko/play/word)은 글쇠를 직접 받으므로 그 페이지에서는 듣지 않는다.
 * [data-open-terminal] 요소를 누르면 낱말 없이도 터미널이 열리고, 닫으면 초점이 그 요소로 돌아온다.
 * 값이 full 이면 겹쳐 뜨는 창이 아니라 화면 전체로 연다. */
(function () {
  var WORDS = { qed: 'qed', marvin: 'terminal', akqls: 'terminal' };
  var BUSY = 'dialog[open],.search-content.is--visible,.recent-content.is--visible,.terms-content.is--visible,.lg-overlay.open,.mfp-wrap,.egg';
  var dir = document.currentScript.src.replace(/[^/]*$/, 'hidden/');
  var typed = '', last = 0, loading = {};

  function run(name, from, full) {
    var ready = window.HiddenFeatures && window.HiddenFeatures[name];
    if (ready) return ready(from, full);
    if (loading[name]) return;
    loading[name] = true;
    var s = document.createElement('script');
    s.src = dir + name + '.js';
    s.onload = function () { loading[name] = false; window.HiddenFeatures[name](from, full); };
    s.onerror = function () { loading[name] = false; s.remove(); };
    document.head.appendChild(s);
  }
  window.runHidden = run;
  document.addEventListener('click', function (e) {
    var opener = e.target.closest && e.target.closest('[data-open-terminal]');
    if (!opener) return;
    e.preventDefault();
    run('terminal', opener, opener.getAttribute('data-open-terminal') === 'full');
  });
  if (/^\/(ko|en)\/play\/word\b/.test(location.pathname)) return;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Shift' || e.repeat) return;
    var key = /^[a-z]$/i.test(e.key) ? e.key : (/^Key([A-Z])$/.exec(e.code) || [])[1];
    var at = e.composedPath()[0];
    if (!key || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented ||
        at.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(at.tagName)) { typed = ''; return; }
    if (e.timeStamp - last > 1500) typed = '';
    last = e.timeStamp;
    typed = (typed + key.toLowerCase()).slice(-6);
    for (var word in WORDS) {
      if (typed.slice(-word.length) !== word) continue;
      typed = '';
      if (document.querySelector(BUSY)) return;
      e.preventDefault(); // 마지막 글자가 곧 열릴 입력창에 들어가지 않게
      run(WORDS[word]);
      return;
    }
  });
})();
