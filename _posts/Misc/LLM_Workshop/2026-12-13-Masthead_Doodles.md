---

title: "마스트헤드의 기념일 로고"
excerpt: "방문자의 현지 날짜가 수학 기념일이면 워드마크를 그날의 그림으로 바꾸는 스크립트와, 로고와 이야기를 한 페이지에 모아 두는 /play/days"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/masthead_doodles

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-13
weight: 89
group: features

---

관련 파일: [`_data/doodles.yml`](https://github.com/math-jh/math-jh.github.io/blob/main/_data/doodles.yml), [`assets/js/custom/Doodle.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/Doodle.js), [`_layouts/doodle.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_layouts/doodle.html), [`scripts/doodles/doodles.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/doodles/doodles.py), [d20d7ef6](https://github.com/math-jh/math-jh.github.io/commit/d20d7ef6), [34e9715a](https://github.com/math-jh/math-jh.github.io/commit/34e9715a), [d71e42d0](https://github.com/math-jh/math-jh.github.io/commit/d71e42d0)
{: .notice--info}

12월 13일에 사용자는 날짜별 이스터에그를 만들자는 제안 하나를 받아 와서 어떠냐고 물었다. 제안 속의 효과는 파이 데이에 대문에 숫자를 날리고 갈루아의 날에 군론 글에 촛불을 켜는 식이었는데, 사용자가 생각한 자리는 달랐다.

> 내 생각엔 마스트헤드 쪽에 효과를 넣으면 어떻까 했어. 그건 어때?

그리고 몇 분 뒤에 하나가 더 붙었다.

> 아 그리고 그걸 클릭하면 어떤 날인지 나오는 페이지가 있으면 좋겠다.

그래서 만들 것은 두 개가 됐다. 특정한 날에만 `BLACKBOX` 워드마크를 대신하는 로고, 그리고 그날이 무슨 날인지 설명하는 페이지다. 어느 날을 넣고 로고에 어떤 장난을 칠지는 사용자가 후보를 하나씩 보며 골랐다. 사원수의 돌다리는 "별로얌" 한 마디로 없어졌고, 결국 1월의 논리의 날부터 12월의 소푸스 리 생일까지 열 개가 남았다.

## 날짜표와 생성되는 로고

어느 날에 무엇이 나오는지는 `_data/doodles.yml` 한 곳에 있다. 소푸스 리의 항목은 이렇다.

```yaml
- id: lie
  days: ["12-17"]
  width: 168
  band: true
  ko: {day: "12월 17일", title: "소푸스 리의 생일"}
  en: {day: "December 17", title: "Sophus Lie’s Birthday"}
```
{: data-filename="_data/doodles.yml · 일부 발췌"}

`id`가 나머지 파일들의 이름을 정한다. 로고는 `_includes/doodles/lie.html`, 이야기 본문은 `_includes/doodles/{ko,en}/lie.md`이고, `band: true`인 날은 이야기 페이지에 로고 대신 둘 큰 그림 `lie-band.html`이 더 있다. 리의 로고는 워드마크의 X가 $B_2$ root system의 화살표들로 바뀐 것이다. 처음 그림에 대한 사용자의 주문은 이랬다.

> 리는 글자에 X를 좀 작게 하고, B_2의 짧은 근들 색을 좀 연하게 해서 잘 안 보이게 해 줘.

![12월 17일의 마스트헤드, 워드마크의 X 자리에 긴 근은 밝고 짧은 근은 흐린 B2 근계 화살표가 있고 오른쪽에 작은 물음표가 있다](/assets/images/Misc/LLM_Workshop/Masthead_Doodles-masthead.png)

로고의 HTML과 SVG는 손으로 쓰지 않는다. `scripts/doodles/doodles.py`에 날마다 함수가 하나씩 있고, 스크립트는 각 함수를 넓은 화면용 크기 1과 휴대폰용 크기 0.625로 두 번 불러 한 파일에 같이 쓴다. 어느 쪽을 보일지는 CSS의 media query가 정한다.

```python
    for name, draw in LOGOS.items():
        html = f'<span class="doodle__wide">{draw(1)}</span>\n<span class="doodle__phone">{draw(.625)}</span>'
        (OUT/f"{name}.html").write_text(with_keyframes(html), encoding="utf-8")
```
{: data-filename="scripts/doodles/doodles.py · 일부 발췌"}

`with_keyframes`는 그 조각이 실제로 쓰는 애니메이션 이름을 찾아 해당 `@keyframes`만 앞에 붙인다. 움직이는 요소에는 전부 `dd-mv` 클래스가 달려 있고, `prefers-reduced-motion`이면 CSS 한 줄이 이 클래스의 animation을 끈다. 그래서 로고를 그릴 때 지켜야 하는 조건이 하나 생긴다. 애니메이션을 뺀 상태가 곧 완성된 그림이어야 한다. 선이 0에서 자라는 효과라면 요소의 기본값은 다 자란 선이고, 0은 keyframe 쪽에만 있다.

## 그날에만 받아 오는 이야기 페이지

열 개의 로고를 모든 페이지의 HTML에 넣어 두면, 일 년의 대부분 동안 아무도 보지 않을 SVG를 모든 방문자가 받게 된다. 모든 페이지에 들어가는 것은 `Doodle.js` 하나이고, 이 파일에는 날짜에서 `id`로 가는 표만 있다. 파일에 front matter가 있어서 그 표는 빌드 때 Jekyll이 `doodles.yml`에서 채운다.

{% raw %}
```js
  var DAYS = { {% for d in site.data.doodles %}{% for day in d.days %}"{{ day }}": "{{ d.id }}"{% unless forloop.last %}, {% endunless %}{% endfor %}{% unless forloop.last %}, {% endunless %}{% endfor %} };

  var asked = (/[?&]date=(\d\d-\d\d)(?:&|$)/.exec(location.search) || [])[1];
  var now = new Date();
  var today = ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
```
{: data-filename="assets/js/custom/Doodle.js · 일부 발췌"}
{% endraw %}

`today`는 방문자 기기의 현지 날짜를 `12-17` 꼴로 만든 것이다. 정적 사이트라 서버는 오늘이 며칠인지 관여하지 않는다. 주소에 `?date=MM-DD`가 있으면 그 값이 우선하므로, 3월을 기다리지 않고도 파이 데이의 화면을 볼 수 있다. 그날이 표에 없으면 스크립트는 여기서 끝난다.

표에 있으면 `/ko/play/days`(영어 페이지에서는 `/en/play/days`)를 `fetch`로 받는다. 이 페이지의 레이아웃이 모든 날의 로고를 이미 렌더해 두었고, 마스트헤드용 스타일도 `<template>` 안에 들고 있다. 받은 HTML을 `DOMParser`로 읽어 그날의 `.doodle`과 스타일만 떼어 워드마크 자리에 넣는다. 로고를 위한 별도 엔드포인트를 만들 필요가 없고, 이야기 페이지의 미리보기와 마스트헤드의 로고가 같은 마크업이 된다.

요청이 오가는 동안 평소 워드마크가 먼저 그려지면, 잠시 뒤 로고로 바뀌는 것이 눈에 띈다. 그래서 기념일에는 워드마크를 먼저 숨기고 시작한다.

```js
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
```
{: data-filename="assets/js/custom/Doodle.js · 일부 발췌"}

`reveal`이 `catch` 뒤에 이어져 있다는 것이 요점이다. 성공하면 로고가 들어간 상태로, 404든 네트워크 오류든 3초 초과든 실패하면 원래 글자 그대로, 어느 쪽이든 숨김은 풀린다. 이스터에그가 고장 나서 사이트 이름이 사라지는 것은 좋은 교환이 아니다.

## 한 주소의 열 개 이야기

처음 그린 구조에서 사용자는 페이지 수를 줄였다.

> 그 혹시 페이지는 하나로 유지하고, /ko/days?date=... 로 나누는 건 어떻게 생각해?

`_layouts/doodle.html`은 열 개의 날을 전부 한 문서에 렌더하고, `?date=`가 있으면 `Doodle.js`가 `<html>`에 `data-day="lie"` 같은 속성을 달아 CSS가 그날만 보이게 한다. 이 판정은 본문이 그려지기 전에 끝나야 다른 날들이 깜빡이지 않으므로, 스크립트는 `head`에서 실행된다. 함께 손본 것이 둘 있다. 언어 전환 코드는 경로만 옮기고 물음표 뒤를 버리고 있어서 `location.search`를 붙이게 했고, 사용자가 색인에서는 빼 달라고 해서 front matter의 `noindex: true`를 `seo.html`이 robots 메타로 내보내게 했다.

페이지의 모양도 사용자가 화면을 보며 잡았다. 위에는 그림, 아래에는 설명이고, 설명 끝에는 그 주제를 다루는 수학 글로 가는 링크가 붙는다. 리의 날에는 위쪽에 로고 대신 평면의 irreducible root system 세 개가 놓인다.

![소푸스 리의 생일 이야기 페이지, 남색 띠 위에 A2, B2, G2 근계가 나란히 있고 아래에 짧은 설명과 리 군, 근계, Borel subgroup 링크가 있다](/assets/images/Misc/LLM_Workshop/Masthead_Doodles-story.png)

## 로고의 홈 링크와 물음표

13일의 첫 구현에서는 로고 자체가 이야기 페이지로 가는 링크였다. 기념일에만 워드마크를 눌러도 홈에 갈 수 없었다는 뜻이다. 나흘 뒤인 17일, 리의 로고가 처음으로 제 날짜에 떠 있는 것을 두고 사용자가 고쳤다.

> 지금 그 이스터에그 두들이 워드마크 누르면 홈이 아니라 설명 페이지로 가잖아, 근데 워드마크 자체는 홈으로 그대로 옮기되, 두들이 있을 때만 워드마크 우측에 눈에 잘 안 띄는 (거슬리지 않는) 물음표를 넣고, 그거 호버하면 해당 일의 설명이 오버레이 (다 살릴 필요는 없고 간단히만 해도 돼, 예를 들면 이름만이라던가 등등. 이건 맡길게.), 누르면 해당 일의 설명 페이지로 가도록.

그래서 `place`는 링크를 두 개 만든다. 로고의 `href`는 현재 언어의 홈이고, 그 옆의 `?`가 `/play/days?date=`를 가리킨다. 맡겨진 오버레이는 정말로 이름만 띄우기로 했다. `data-tip`에 "소푸스 리의 생일"을 넣고 CSS의 `::after`가 `content: attr(data-tip)`으로 그리므로, 툴팁을 위한 JS는 없다.

까다로운 쪽은 물음표의 위치였다. 로고는 화면 폭에 따라 `transform: scale(...)`로 줄어드는데, transform은 그려지는 모양만 바꾸고 레이아웃에서 차지하는 폭은 바꾸지 않는다. 그대로 뒤에 놓으면 물음표가 줄어든 로고에서 떨어진다. 반대로 좁은 폰에서는 로고 상자의 폭이 고정되어 내용이 상자 밖으로 넘친다. 그래서 상자가 아니라 보이는 내용의 오른쪽 끝을 잰다.

```js
    function snug() {
      var box = link.getBoundingClientRect(), end = box.left;
      Array.prototype.forEach.call(link.children, function (el) {
        var r = el.getBoundingClientRect();
        if (r.width) end = Math.max(end, r.right);
      });
      info.style.setProperty('--pull', (end - box.left - link.offsetWidth) + 'px');
    }
```
{: data-filename="assets/js/custom/Doodle.js · 일부 발췌"}

`getBoundingClientRect()`는 transform까지 적용된 좌표를 주고 `offsetWidth`는 적용 전의 레이아웃 폭을 준다. 둘의 차이인 `--pull`을 물음표의 `margin-left`에 더하면, 로고가 줄었을 때는 음수라서 당겨지고 넘쳤을 때는 양수라서 밀린다. 폭이 0인 자식을 건너뛰는 것은 `display: none`인 반대편 크기의 로고 때문이다. 매클레인의 로고처럼 글자 사이에 화살표가 자라며 폭이 변하는 날도 있어서, `snug`는 창 크기 변경과 함께 `ResizeObserver`로 자식들의 크기 변화에도 다시 불린다.

이로써 일 년에 열하루 동안 로고가 바뀐다 (갈루아는 이틀을 쓴다). 나머지 354일 동안 이 기능이 하는 일은 오늘이 그날이 아님을 확인하는 것이다. 그 업무 내용에는 공감하는 바가 있다.
