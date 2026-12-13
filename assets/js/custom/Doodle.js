---
# Liquid 처리용 front matter — 날짜표를 _data/doodles.yml 에서 넣는다
---
/* 마스트헤드 기념일 로고와 그 이야기 페이지 /{ko,en}/days.
 *
 * 날은 ?date=MM-DD 로, 없으면 방문자의 현지 날짜로 정한다.
 *
 * 이야기 페이지 밖: 그날이 날짜표에 있을 때만 이야기 페이지를 받아, 그 안의 로고를
 *   워드마크 자리에 끼운다. 다른 날에는 아무것도 받지 않는다.
 * 이야기 페이지: ?date= 의 날 하나, 없으면 모든 날을 보인다(_layouts/doodle.html). 본문이
 *   그려지기 전에 정해야 깜빡이지 않으므로 이 파일은 head 에서 실행된다. 워드마크는 평소
 *   모양으로 두어 홈으로 돌아갈 길을 남긴다.
 */
(function () {
  var DAYS = { {% for d in site.data.doodles %}{% for day in d.days %}"{{ day }}": "{{ d.id }}"{% unless forloop.last %}, {% endunless %}{% endfor %}{% unless forloop.last %}, {% endunless %}{% endfor %} };

  var asked = (/[?&]date=(\d\d-\d\d)(?:&|$)/.exec(location.search) || [])[1];
  var now = new Date();
  var today = ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);

  var ready = new Promise(function (resolve) {
    if (document.readyState !== 'loading') resolve();
    else document.addEventListener('DOMContentLoaded', resolve);
  });

  if (/^\/(ko|en)\/days(\.html|\/)?$/.test(location.pathname)) {
    var root = document.documentElement, shown = DAYS[asked];
    if (shown) root.setAttribute('data-day', shown);
    function fit() { root.style.setProperty('--fit', Math.min(720, root.clientWidth - 50)); } // 본문 폭 (page.css)
    fit();
    window.addEventListener('resize', fit);
    ready.then(function () {
      if (shown) {
        var item = document.querySelector('[data-doodle="' + shown + '"]');
        var page = document.querySelector('.days__title').textContent;
        document.title = document.title.replace(page, item.getAttribute('data-title'));
      } else if (window.IntersectionObserver) {
        // 로고는 화면에 들어올 때 움직이기 시작한다
        var seen = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.remove('is-waiting');
            seen.unobserve(e.target);
          });
        }, { threshold: 0.6 });
        document.querySelectorAll('.day-band--logo').forEach(function (band) {
          band.classList.add('is-waiting');
          seen.observe(band);
        });
      }
    });
    return;
  }

  var date = asked || today, id = DAYS[date];
  if (!id || !window.fetch || !window.AbortController) return;
  var url = (location.pathname.indexOf('/en/') === 0 ? '/en' : '/ko') + '/days';

  // 로고가 올 때까지 워드마크를 잠깐 비워 둔다. 늦으면 포기하고 평소 워드마크를 보인다.
  var hide = document.createElement('style');
  hide.textContent = '.site-title{visibility:hidden}';
  document.head.appendChild(hide);
  var abort = new AbortController();
  var timer = setTimeout(function () { abort.abort(); }, 3000);
  function reveal() { clearTimeout(timer); hide.remove(); }

  fetch(url, { signal: abort.signal })
    .then(function (res) { if (!res.ok) throw new Error(res.status); return res.text(); })
    .then(function (html) {
      var page = new DOMParser().parseFromString(html, 'text/html');
      return ready.then(function () { place(page); });
    })
    .catch(function () { /* 평소 워드마크로 남는다 */ })
    .then(reveal);

  function place(page) {
    var css = page.getElementById('doodle-css');
    var item = page.querySelector('[data-doodle="' + id + '"]');
    var title = document.querySelector('.masthead .site-title');
    if (!css || !item || !title) return;
    var link = document.createElement('a');
    link.className = 'doodle doodle--' + id;
    link.href = url + '?date=' + date;
    link.setAttribute('aria-label', 'BLACKBOX, ' + item.getAttribute('data-label'));
    link.appendChild(document.importNode(css.content, true));
    item.querySelector('.doodle').childNodes.forEach(function (node) {
      link.appendChild(document.importNode(node, true));
    });
    link.addEventListener('click', function (e) { e.stopPropagation(); }); // 워드마크의 홈 이동(lang_home)을 막는다
    title.textContent = '';
    title.classList.add('site-title--doodle');
    title.appendChild(link);
    window.dispatchEvent(new Event('resize')); // greedy-nav 가 남은 폭을 다시 잰다
  }
})();
