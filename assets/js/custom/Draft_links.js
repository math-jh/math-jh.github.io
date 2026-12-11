/* Draft_links.js — 아직 발행하지 않은 글로 가는 링크를 누르면 404 대신 안내 창을 띄운다.
 *
 * 링크 표시(<a data-draft-title="제목">)는 빌드 때 _plugins/draft_links.rb 가 단다 (글 본문과
 * 사이드바; 찾아보기에서는 초안 위치를 아예 뺀다). 창은 _layouts/default.html 의
 * <dialog class="js-draft-dialog"> 이고, 문구는 ui-text.yml 의 draft_dialog_message /
 * draft_dialog_close 다.
 *
 * <dialog> 를 못 띄우는 브라우저에서는 가로채지 않는다 (그대로 이동해 404 를 본다).
 */
(function () {
  'use strict';

  document.addEventListener('click', function (e) {
    var dialog = document.querySelector('.js-draft-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    // 창 바깥(backdrop)을 누르면 닫는다
    if (e.target === dialog) { dialog.close(); return; }

    var a = e.target.closest ? e.target.closest('a[data-draft-title]') : null;
    if (!a) return;
    e.preventDefault();
    dialog.querySelector('.js-draft-dialog-title').textContent = a.getAttribute('data-draft-title');
    dialog.showModal();
  });
})();
