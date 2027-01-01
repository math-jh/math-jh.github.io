---
title: "Playground"
layout: archive_custom
regenerate: true
permalink: /en/play/ # 끝의 빗금이 없으면 안쪽 페이지(/en/play/…)의 폴더와 겹친다
close_button: false
noindex: true
sitemap: false
---
{%- comment -%} 한국어 놀이터(_pages/ko/Play.md)와 같다. 낱말 게임은 한국어판에만 있다. {%- endcomment %}

<ul class="play">
  <li class="play__row js-play-post"><a class="play__name" href="/en/">Post of the day</a><span class="play__what"></span></li>
  <li class="play__row"><a class="play__name" href="/en/play/days">Days</a><span class="play__what">The days when the logo changes</span></li>
  <li class="play__row play__row--sub js-play-day"><a class="play__name" href="/en/play/days">Next day</a><span class="play__what"></span></li>
  <li class="play__row"><button type="button" class="play__name" data-open-terminal="full">Terminal</button><span class="play__what">The blog in plain text</span></li>
  <li class="play__row"><a class="play__name" href="/en/play/room">Marvin's room</a><span class="play__what">A room with the records of this blog</span></li>
</ul>

<script type="application/json" id="play-posts">[
{%- assign sep = "" -%}
{%- for p in site.posts -%}
{%- if p.url contains "/en/math/" and p.published != false -%}
{{ sep }}[{{ p.url | jsonify }},{{ p.title | jsonify }},{{ p.categories[0] | split: " / " | last | jsonify }},{{ p.excerpt | strip_html | strip | jsonify }}]
{%- assign sep = "," -%}
{%- endif -%}
{%- endfor -%}
]</script>
<script type="application/json" id="play-days">[
{%- assign sep = "" -%}
{%- for d in site.data.doodles -%}{{ sep }}[{{ d.days[0] | jsonify }},{{ d.en.day | jsonify }},{{ d.en.title | jsonify }},{{ d.id | jsonify }}]{%- assign sep = "," -%}{%- endfor -%}
]</script>
<script src="{{ '/assets/js/custom/Play.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
