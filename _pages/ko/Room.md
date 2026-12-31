---
title: "마빈의 방"
layout: default
classes: room-page
regenerate: true
permalink: /ko/play/room
noindex: true
sitemap: false
---
{%- comment -%}
  기록 페이지. 화면 전체가 방 그림이고 물건을 누르면 그 물건의 기록이 옆에 펼쳐진다.
  동작은 assets/js/custom/Room.js, 모양은 assets/css/room.css, 숫자는 assets/data/room.json
  (scripts/room/records.py), 방 그림은 assets/images/room/ (만드는 곳은 저장소 밖 ~/Projects/marvin-room).
  기념일은 여기서 넘긴다. 책 목록(/assets/books/manifest.json)은 책장을 열 때 읽는다.
{%- endcomment %}
<link rel="stylesheet" href="{{ '/assets/css/room.css' | relative_url }}?v={{ site.time | date: '%s' }}">
<main class="room" id="room" role="main">
  <h1 class="room__title">마빈의 방</h1>
  <div class="room__view" tabindex="-1"><div class="room__stage">
    <video class="room__film" muted playsinline preload="auto" width="1600" height="1000" aria-hidden="true" tabindex="-1"></video>
    <img class="room__bg" alt="검은 벽지의 방. 마빈이 의자에 앉아 있고 책장, 시계, 달력, 액자, 컴퓨터, 화분이 있다." width="1600" height="1000">
    <canvas class="room__marvin" width="480" height="720" aria-hidden="true"></canvas>
    <canvas class="room__walk" width="1600" height="1000" aria-hidden="true"></canvas>
    <canvas class="room__hands" width="1600" height="1000" aria-hidden="true"></canvas>
    <div class="room__things"></div>
  </div></div>
  <div class="room__bar">
    <div class="room__look room__styles" role="group" aria-label="그림체"></div>
    <div class="room__look room__light" role="group" aria-label="낮과 밤"></div>
  </div>
  <section class="room__panel" role="dialog" aria-labelledby="room-head" hidden>
    <header><h2 id="room-head" tabindex="-1"></h2><button type="button" class="room__close" aria-label="닫기"><i class="material-icons" aria-hidden="true">close</i></button></header>
    <div class="room__body"></div>
  </section>
</main>
<script type="application/json" id="room-days">[
{%- assign sep = "" -%}
{%- for d in site.data.doodles -%}{%- for m in d.days -%}{{ sep }}[{{ m | jsonify }},{{ d.ko.title | jsonify }},{{ d.id | jsonify }}]{%- assign sep = "," -%}{%- endfor -%}{%- endfor -%}
]</script>
<script type="application/json" id="room-subjects">{
{%- assign sep = "" -%}
{%- for s in site.data.categories.subjects -%}{%- assign slug = s[0] | split: " / " | last | downcase | replace: " ", "_" -%}{{ sep }}{{ slug | jsonify }}:[{{ s[1].ko | default: s[0] | jsonify }},{{ s[1].hue | default: 0 }}]{%- assign sep = "," -%}{%- endfor -%}
}</script>
<script src="{{ '/assets/js/custom/Room.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
