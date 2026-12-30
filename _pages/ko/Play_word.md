---
title: "오늘의 용어"
layout: archive_custom
# /ko/play/word 로 두면 /ko/play 와 폴더가 겹쳐 서버가 /ko/play/ 로 돌려보낸다
permalink: /ko/play_word
close_button: false
noindex: true
sitemap: false
---
{%- comment -%}
  날마다 하나씩 나오는 낱말 맞히기. 그날의 답은 누구에게나 같다 (assets/js/custom/Play.js).
  낱말은 찾아보기의 경량 색인 /assets/data/terms.json 에서 온다.
{%- endcomment %}

<div class="play-word-page">
<div class="play-word__tabs" role="group" aria-label="낱말의 언어">
  <button type="button" class="play-word__tab js-word-tab" data-mode="en" aria-pressed="true">영어</button>
  <button type="button" class="play-word__tab js-word-tab" data-mode="ko" aria-pressed="false">한글</button>
</div>
<p class="play__rule"><span class="js-word-rule"></span> <a href="/ko/terms">찾아보기</a>의 용어에 나오는 낱말만 넣을 수 있습니다.</p>
<div class="play-word js-word" data-terms="{{ '/assets/data/terms.json' | relative_url }}"></div>
<p class="play-word__message js-word-message" role="status" aria-live="polite"></p>
<div class="play-word__keys js-word-keys"></div>
</div>

<script src="{{ '/assets/js/custom/Play.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>
