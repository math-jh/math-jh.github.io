---
title: "정리 찾아보기"
layout: archive_custom
regenerate: true
permalink: /ko/theorems
close_button: false
---

이름이 붙은 정리들을 과목별로 모아둔 페이지입니다. 링크에 마우스를 올리면 내용을 미리 볼 수 있습니다.

<div class="term-index term-index--notation term-index--theorem">
  <div class="term-index__bar">
    <nav class="term-index__letters" aria-label="과목 바로가기">
      {%- for g in site.data.theorem_index -%}
      <a href="#thms-{{ g.slug }}">{{ g.title }}</a>
      {%- endfor -%}
    </nav>
    <label class="term-index__search">
      <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="10.2" y1="10.2" x2="14" y2="14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>
      <input class="term-index__filter" type="search" name="search" placeholder="정리 검색 (이름/글 제목)" aria-label="정리 검색" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" data-1p-ignore data-lpignore="true" data-bwignore data-form-type="other">
    </label>
  </div>

  {%- comment -%} 데이터는 _plugins/theorem_index.rb 가 글의 상자 머리에서 뽑는다. {%- endcomment -%}
  {%- for g in site.data.theorem_index %}
  <section class="term-index__section" id="thms-{{ g.slug }}">
    <h2 class="term-index__heading">{{ g.title }}</h2>
    <ul class="term-index__list">
      {%- for t in g.items %}
      <li class="term-index__entry" data-search="{{ t.name | remove: '$' | remove: '\' | downcase | escape }} {{ t.post | downcase | escape }}">
        <span class="term-index__t">
          <b class="term-index__term">{{ t.name }}</b>
        </span><span class="term-index__lead"></span>
        <span class="term-index__defs"><a href="{{ t.url }}">§{{ t.post }}, {{ t.label }}</a></span>
      </li>
      {%- endfor %}
    </ul>
  </section>
  {%- endfor %}

  <p class="term-index__empty" hidden>일치하는 정리가 없습니다.</p>
</div>

<script>
(function () {
  var input = document.querySelector('.term-index__filter');
  if (!input) return;
  var entries  = [].slice.call(document.querySelectorAll('.term-index__entry'));
  var sections = [].slice.call(document.querySelectorAll('.term-index__section'));
  var empty    = document.querySelector('.term-index__empty');
  var bar      = document.querySelector('.term-index__bar');
  var letters  = {};
  [].slice.call(document.querySelectorAll('.term-index__letters a')).forEach(function (a) {
    letters[a.getAttribute('href').slice(1)] = a;
  });

  // 필터: 정리 이름·글 제목 부분일치. 절이 통째로 비면 카테고리도 흐려진다.
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var any = false;
    entries.forEach(function (li) {
      var hit = !q || li.getAttribute('data-search').indexOf(q) !== -1;
      li.hidden = !hit;
      if (hit) any = true;
    });
    sections.forEach(function (sec) {
      sec.hidden = !!q && !sec.querySelector('.term-index__entry:not([hidden])');
      var a = letters[sec.id];
      if (a) a.classList.toggle('is-dim', sec.hidden);
    });
    empty.hidden = any;
    spy();
  });

  // 앵커 착지점: sticky 바에 가리지 않도록 실측 높이를 --term-bar-h 로 넘긴다
  // (SCSS 의 scroll-margin-top 이 이 변수를 읽는다). 바는 폭에 따라 여러 줄로
  // 접히고 글꼴 로드 뒤에도 높이가 변하므로 ResizeObserver 로 따라간다.
  function syncBarHeight() {
    document.documentElement.style.setProperty('--term-bar-h', (bar.offsetHeight + 8) + 'px');
  }
  syncBarHeight();
  if (window.ResizeObserver) new ResizeObserver(syncBarHeight).observe(bar);
  else window.addEventListener('resize', syncBarHeight, { passive: true });

  // 스크롤 스파이: sticky 바 바로 아래에 걸린 절의 카테고리를 진하게
  var active = null;
  function spy() {
    var line = bar.getBoundingClientRect().bottom + 10;
    var cur = null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].hidden) continue;
      if (sections[i].getBoundingClientRect().top <= line) cur = sections[i];
      else break;
    }
    var id = cur ? cur.id : null;
    if (id === active) return;
    if (active && letters[active]) letters[active].classList.remove('is-active');
    if (id && letters[id]) letters[id].classList.add('is-active');
    active = id;
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; spy(); });
  }, { passive: true });
  spy();
})();
</script>
