---
# Liquid 처리용 front matter — 날짜표를 _data/doodles.yml 에서 넣는다
---
/* 마스트헤드 기념일 로고와 그 이야기 페이지 /{ko,en}/play/days.
 *
 * 날은 ?date=MM-DD 로, 없으면 방문자의 현지 날짜로 정한다.
 *
 * 이야기 페이지 밖: 그날이 날짜표에 있을 때만 이야기 페이지를 받아, 그 안의 로고를
 *   워드마크 자리에 끼우고 오른쪽에 그날 이야기로 가는 ? 를 단다. 다른 날에는 아무것도
 *   받지 않는다.
 * 이야기 페이지: ?date= 의 날 하나, 없으면 모든 날을 보인다(_layouts/doodle.html). 본문이
 *   그려지기 전에 정해야 깜빡이지 않으므로 이 파일은 head 에서 실행된다. 워드마크는 평소
 *   모양으로 둔다.
 */
(function () {
  var DAYS = { {% for d in site.data.doodles %}{% for day in d.days %}"{{ day }}": "{{ d.id }}"{% unless forloop.last %}, {% endunless %}{% endfor %}{% unless forloop.last %}, {% endunless %}{% endfor %} };

  var asked = (/[?&]date=(\d\d-\d\d)(?:&|$)/.exec(location.search) || [])[1];
  var now = new Date();
  var today = ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);

  // 새해 로고의 숫자판과 이야기는 방문자의 올해를 따른다. ?year=YYYY 로 다른 해를 볼 수 있다.
  var year = +(/[?&]year=(\d{4})(?:&|$)/.exec(location.search) || [])[1] || now.getFullYear();
  function setYear(scope) {
    var digits = String(year), before = String(year - 1);
    scope.querySelectorAll('[data-wheel]').forEach(function (wheel) {
      var i = +wheel.getAttribute('data-wheel');
      wheel.style.setProperty('--n', +digits[i] + 1);
      wheel.style.setProperty('--r', digits[i] === before[i] ? 0 : 1);
    });
    scope.querySelectorAll('[data-year]').forEach(function (part) {
      part.hidden = +part.getAttribute('data-year') > year; // 아직 오지 않은 해
    });
    // 블로그의 생일(2021년 8월 7일): 촛불을 나이만큼만 켠다. 글자가 여덟이라 여덟까지다
    scope.querySelectorAll('[data-age]').forEach(function (candle) {
      candle.style.display = +candle.getAttribute('data-age') > Math.max(1, year - 2021) ? 'none' : '';
    });
  }

  var ready = new Promise(function (resolve) {
    if (document.readyState !== 'loading') resolve();
    else document.addEventListener('DOMContentLoaded', resolve);
  });

  if (/^\/(ko|en)\/play\/days(\.html|\/)?$/.test(location.pathname)) {
    var root = document.documentElement, shown = DAYS[asked];
    if (shown) root.setAttribute('data-day', shown);
    function fit() { root.style.setProperty('--fit', Math.min(720, root.clientWidth - 50)); } // 본문 폭 (page.css)
    fit();
    window.addEventListener('resize', fit);
    ready.then(function () {
      setYear(document);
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
  var url = (location.pathname.indexOf('/en/') === 0 ? '/en' : '/ko') + '/play/days';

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

  // 로고는 평소 워드마크처럼 홈으로 가고, 그 오른쪽의 작은 ? 가 그날 이야기로 간다.
  // ? 에 마우스를 올리면 그날 이름이 뜬다(masthead.css).
  function place(page) {
    var css = page.getElementById('doodle-css');
    var item = page.querySelector('[data-doodle="' + id + '"]');
    var title = document.querySelector('.masthead .site-title');
    if (!css || !item || !title) return;
    var lang = location.pathname.split('/')[1];
    var link = document.createElement('a');
    link.className = 'doodle doodle--' + id;
    link.href = lang === 'ko' || lang === 'en' ? '/' + lang + '/' : '/'; // lang_home 과 같은 곳
    link.setAttribute('aria-label', 'BLACKBOX');
    link.appendChild(document.importNode(css.content, true));
    item.querySelector('.doodle').childNodes.forEach(function (node) {
      link.appendChild(document.importNode(node, true));
    });
    setYear(link);
    var info = document.createElement('a');
    info.className = 'doodle-info';
    info.href = url + '?date=' + date;
    info.textContent = '?';
    info.setAttribute('data-tip', item.getAttribute('data-title'));
    info.setAttribute('aria-label', item.getAttribute('data-label'));
    // 워드마크 자리의 onclick(lang_home)이 링크 이동과 겹치지 않게 한다
    [link, info].forEach(function (a) { a.addEventListener('click', function (e) { e.stopPropagation(); }); });
    title.textContent = '';
    title.classList.add('site-title--doodle');
    title.appendChild(link);
    title.appendChild(info);
    // 로고는 transform(왼쪽 끝 기준)으로 줄고, 좁은 폰에서는 폭이 고정되어 내용이 넘친다.
    // 로고 자리의 끝과 보이는 내용의 끝의 차이만큼 ? 를 옮긴다(masthead.css 의 --pull).
    function snug() {
      var box = link.getBoundingClientRect(), end = box.left;
      Array.prototype.forEach.call(link.children, function (el) {
        var r = el.getBoundingClientRect();
        if (r.width) end = Math.max(end, r.right);
      });
      info.style.setProperty('--pull', (end - box.left - link.offsetWidth) + 'px');
    }
    window.addEventListener('resize', snug);
    // 내용의 폭이 바뀌면(늦게 온 글꼴, 매클레인의 자라는 화살표) 따라간다
    if (window.ResizeObserver) {
      var grow = new ResizeObserver(snug);
      Array.prototype.forEach.call(link.children, function (el) { grow.observe(el); });
    }
    window.dispatchEvent(new Event('resize')); // snug, 그리고 greedy-nav 가 남은 폭을 다시 잰다
  }
})();
