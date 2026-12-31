---
title: "놀이터"
layout: archive_custom
regenerate: true
permalink: /ko/play/ # 끝의 빗금이 없으면 안쪽 페이지(/ko/play/…)의 폴더와 겹친다
close_button: false
noindex: true
sitemap: false
---
{%- comment -%}
  놀이터의 차례. 오늘의 글과 다음 기념일은 날짜로 정해 그 줄이 바로 그 글로 가고
  (assets/js/custom/Play.js), 낱말 게임은 /ko/play/word, 터미널은 화면 전체로 열린다
  (assets/js/custom/Key_words.js 가 data-open-terminal 을 듣는다).
  dev 서버는 초안도 읽으므로 published: false 인 글은 오늘의 글 후보에서 뺀다.
{%- endcomment %}

<ul class="play">
  <li class="play__row js-play-post"><a class="play__name" href="/ko/">오늘의 글</a><span class="play__what"></span></li>
  <li class="play__row"><a class="play__name" href="/ko/play/word">오늘의 용어</a><span class="play__what">여섯 번 안에 맞히는 수학 용어</span></li>
  <li class="play__row"><a class="play__name" href="/ko/play/days">기념일</a><span class="play__what">로고가 바뀌는 날들</span></li>
  <li class="play__row play__row--sub js-play-day"><a class="play__name" href="/ko/play/days">다음 기념일</a><span class="play__what"></span></li>
  <li class="play__row"><button type="button" class="play__name" data-open-terminal="full">터미널</button><span class="play__what">글자로 둘러보는 블로그</span></li>
  {%- assign room = site.pages | where: "url", "/ko/play/room" | first -%}
  {%- if room %}
  <li class="play__row"><a class="play__name" href="/ko/play/room">마빈의 방</a><span class="play__what">블로그의 기록이 있는 방</span></li>
  {%- endif %}
</ul>

<script type="application/json" id="play-posts">[
{%- assign sep = "" -%}
{%- for p in site.posts -%}
{%- if p.url contains "/ko/math/" and p.published != false -%}
{%- assign cat = p.categories[0] -%}
{{ sep }}[{{ p.url | jsonify }},{{ p.title | jsonify }},{{ site.data.categories.subjects[cat].ko | jsonify }},{{ p.excerpt | strip_html | strip | jsonify }}]
{%- assign sep = "," -%}
{%- endif -%}
{%- endfor -%}
]</script>
<script type="application/json" id="play-days">[
{%- assign sep = "" -%}
{%- for d in site.data.doodles -%}{{ sep }}[{{ d.days[0] | jsonify }},{{ d.ko.day | jsonify }},{{ d.ko.title | jsonify }},{{ d.id | jsonify }}]{%- assign sep = "," -%}{%- endfor -%}
]</script>
<script src="{{ '/assets/js/custom/Play.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
