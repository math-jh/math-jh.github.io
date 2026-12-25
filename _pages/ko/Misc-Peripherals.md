---
title: "주변기기"
layout: archive_custom
regenerate: true
permalink: /ko/peripherals/
header:
  overlay_color: "transparent"
splash: /assets/images/Misc/splash/peripherals.svg
cards: false
---
{% assign lang = site.locale %}
{% assign lang_prefix = page.url | truncate: 3, "" %}
{% if lang_prefix contains "en" or lang_prefix contains "ko" %}
  {% assign lang = lang_prefix | append: "/" %}
{% endif %}

## 키보드
{% assign kb = site.categories['Misc / Peripherals'] | where_exp: "post", "post.permalink contains lang" | where_exp: "post", "post.permalink contains '/keyboards/'" | sort: 'weight' %}
{% include subject-cards.html posts=kb minimal=true %}

## 도구
{% assign tl = site.categories['Misc / Peripherals'] | where_exp: "post", "post.permalink contains lang" | where_exp: "post", "post.permalink contains '/tools/'" | sort: 'weight' %}
{% include subject-cards.html posts=tl minimal=true %}
