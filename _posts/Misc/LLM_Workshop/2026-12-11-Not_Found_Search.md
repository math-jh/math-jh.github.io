---

title: "404 페이지와 과목 필터 검색"
excerpt: "한·영 두 언어를 한 장으로 받는 404 페이지에 주소 조각으로 미리 채운 Pagefind 검색을 넣고, 검색 결과에 과목 필터와 수식 렌더를 더한 작업"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/not_found_search

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-11
weight: 85
group: features

---

관련 파일: [`_pages/common/404.md`](https://github.com/math-jh/math-jh.github.io/blob/main/_pages/common/404.md), [`_sass/_not-found.scss`](https://github.com/math-jh/math-jh.github.io/blob/main/_sass/_not-found.scss), [`_includes/search/pagefind-search-scripts.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_includes/search/pagefind-search-scripts.html), [`_layouts/single.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_layouts/single.html), [b6094273](https://github.com/math-jh/math-jh.github.io/commit/b6094273), [d4572bea](https://github.com/math-jh/math-jh.github.io/commit/d4572bea)
{: .notice--info}

이 사이트의 404 페이지는 "This page is possibly under construction" 한 줄과 메일 링크가 전부였다. 발행하지 않은 글의 주소나 바뀐 주소로 들어온 방문자가 갈 곳이 없었다. 사용자는 이 페이지에 한국어·영어 안내와 홈·카테고리·찾아보기 링크, 그리고 그 주소와 비슷한 글을 찾아 주는 검색창을 두자고 했다. 이 검색창은 위쪽 메뉴의 검색 팝업과 같은 Pagefind UI이고, 결과를 과목별로 좁히는 필터와 결과의 수식 렌더는 두 곳에 함께 들어갔다.

## 두 언어를 한 장으로 받는 404

GitHub Pages는 어느 주소가 틀렸든 `/404.html` 한 장만 돌려준다. `/ko/`와 `/en/`이 서로 다른 글 묶음인 이 사이트에서는 그 한 장이 두 언어를 모두 맡아야 한다. 그래서 `404.md`에 한국어 블록과 영어 블록을 모두 쓰고, 스크립트가 주소의 `/en/` 여부를 보고 한쪽을 숨긴다.

```js
var lang = /^\/en(\/|$)/.test(location.pathname) ? "en" : "ko";
document.querySelectorAll("[data-not-found-lang]").forEach(function (el) {
  if (el.getAttribute("data-not-found-lang") !== lang) el.hidden = true;
});
```
{: data-filename="_pages/common/404.md · 일부 발췌"}

스크립트가 돌지 않으면 숨기는 코드도 돌지 않으므로 두 언어가 다 보인다. 한쪽만 잘못 보이는 일은 없고 중복만 남는다.

안내문의 이유는 두 가지다. 주소가 바뀌었거나, 아직 발행하지 않은 글이다. 처음 안내문에는 「수정 중인 글」도 있었지만, 수정 중인 글(`revising: true`)은 프로덕션에서 마지막 판본으로 발행되어 404가 나지 않으므로 뺐다. 사이트 안의 초안 링크는 누르면 404 대신 안내 창이 뜨기 때문에([3e921dc4](https://github.com/math-jh/math-jh.github.io/commit/3e921dc4)), 여기까지 오는 미발행 글 주소는 대개 사이트 밖에서 들어온 것이다.

## 주소 조각으로 미리 채운 검색

검색창은 Pagefind UI를 `#pagefind-search-404`에 띄운다. Pagefind는 색인을 `<html lang>`으로 고르는데 이 페이지는 한 장이라 `lang`이 고정되어 있으므로, 영어 주소이면 마운트하기 전에 `lang` 속성을 바꿔 영어 색인을 읽게 했다. 검색어는 주소의 마지막 조각에서 만든다.

```js
function guessQuery() {
  var parts = location.pathname.split("/").filter(Boolean);
  var last = parts.length ? parts[parts.length - 1] : "";
  try { last = decodeURIComponent(last); } catch (e) {}
  last = last.replace(/\.html?$/i, "").replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/[_\-+]+/g, " ").trim();
  if (last === "en" || last === "ko") return "";
  return last.length >= 3 ? last : "";
}
```
{: data-filename="_pages/common/404.md · 일부 발췌"}

글 주소의 끝은 `/ko/llm_workshop/differential_sweep`의 `differential_sweep`처럼 낱말을 밑줄로 이은 꼴이라, 밑줄·하이픈을 공백으로 바꾸면 제목에 가까운 낱말이 남는다. 그 전에 확장자와 날짜 접두어를 걷어 낸다. 검색 결과에서 연 주소는 `.html`로 끝나고, 글 주소에 날짜는 없지만 `2026-08-07-Differential_Sweep`처럼 파일 이름 꼴로 들어온 주소에서도 같은 낱말이 남는다. 세 글자 미만이거나 `/ko`, `/en`처럼 언어 접두어만 남으면 검색어를 비워서, 아무 근거 없는 검색을 돌리지 않는다.

이 검색어를 넣는 순서에서 문제가 하나 있었다. Pagefind UI는 필터 색인을 읽는 일과 검색을 동시에 시작해서, 검색이 먼저 끝나면 과목별 개수가 비어 있다가 나중에 전체 글 수로 채워진다. 생성 직후에 `triggerSearch`를 부르면 필터 칸이 아직 붙기 전에 목록을 넣으려다 `insertBefore of null`로 죽기도 했다. 그래서 같은 `pagefind.js` 모듈을 먼저 불러 `filters()`가 끝난 뒤에 검색을 건다.

{% raw %}
```js
if (query && ui.triggerSearch) {
  import("{{ '/pagefind/pagefind.js' | relative_url }}")
    .then(function (pf) { return pf.filters(); })
    .catch(function () {})
    .then(function () { ui.triggerSearch(query); });
}
```
{: data-filename="_pages/common/404.md · 일부 발췌"}
{% endraw %}

UI와 이 `import()`는 같은 모듈 인스턴스를 쓰므로, 여기서 읽어 둔 필터 색인을 UI의 검색이 그대로 받는다. `.catch`가 비어 있어서 필터 색인을 못 읽어도 검색은 간다. 그때는 과목별 개수만 틀린다.

## 한 화면에 맞춘 레이아웃

사용자가 처음 받은 404는 Pagefind UI가 결과를 그릴수록 페이지가 길어졌다. 사용자는 "페이지 높이를 그대로 유지한채로, 고정된 높이의 박스 안에서 스크롤되도록" 해 달라고 했고, 한 번 고친 뒤에도 같은 말을 되풀이했다.

> 404 같은 경우엔 여전히 내 맥북 화면에서 바깥쪽을 스크롤해야하게 나와. 그러지 않았으면 좋겠는건데...

`_not-found.scss`는 `body`부터 `.not-found`까지 세로 flex로 이어 화면 높이를 채우고, 남는 높이를 검색 상자(`flex: 1`)가 가져가게 했다.

```scss
body.not-found-page {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;

  .initial-content,
  #main,
  .splash,
  .page__content,
  .not-found {
    flex: 1 0 auto;
    display: flex;
    flex-direction: column;
    width: 100%;
  }
}

.not-found .not-found__search {
  flex: 1 1 0;
  min-height: 8rem;
  /* ... */
  .pagefind-ui__drawer { flex: 1; min-height: 0; overflow-y: auto; }
}
```
{: data-filename="_sass/_not-found.scss · 일부 생략"}

사슬 가운데 한 칸이라도 flex가 끊기면 그 아래 높이가 정해지지 않고 페이지가 늘어난다. 그래서 테마가 중간에 끼워 넣은 래퍼(`.initial-content`, `#main`, `.splash`, `.page__content`)를 모두 열거했다. `.pagefind-ui__drawer`에는 과목 필터와 결과 목록이 함께 들어 있다. 여기에만 `overflow-y: auto`를 주었으므로 둘은 상자 안에서 같이 스크롤되고, 입력창은 그 위에 남는다. 화면이 상자의 `min-height`조차 못 줄 만큼 낮을 때에만 페이지가 늘어난다.

없는 주소인 `/ko/math/algebraic_topology/homotopy_group`으로 들어가면 `homotopy group`의 결과 18개가 이 상자 안에 담기고, 바닥글까지 한 화면에 남는다.

![없는 주소로 들어갔을 때의 404 페이지. 안내문과 링크 아래의 검색 상자에 homotopy group이 미리 채워져 있고, 왼쪽에 과목 필터가 개수순으로, 오른쪽에 수식이 조판된 검색 결과가 보인다](/assets/images/Misc/LLM_Workshop/Not_Found_Search-page.png)

## 과목 필터와 개수순 정렬

검색 팝업과 404가 함께 쓰는 필터는 글의 과목이다. Pagefind는 `data-pagefind-filter` 속성이 붙은 요소에서 필터 값을 읽으므로, 글 레이아웃에 숨은 `<span>`을 두어 글마다 과목을 심는다.

{% raw %}
```liquid
{%- assign _pf_lang = lang | slice: 0,2 -%}
{%- for _pf_cat in page.categories -%}
  {%- assign _pf_info = site.data.categories.subjects[_pf_cat] -%}
  {%- if _pf_info -%}
    {%- if _pf_lang == "ko" and _pf_info.ko -%}{%- assign _pf_label = _pf_info.ko -%}{%- else -%}{%- assign _pf_label = _pf_cat | split: " / " | last -%}{%- endif %}
<span hidden data-pagefind-filter="{% if _pf_lang == 'ko' %}카테고리{% else %}Category{% endif %}:{{ _pf_label | remove: ',' | escape }}"></span>
  {%- endif -%}
{%- endfor %}
```
{: data-filename="_layouts/single.html · 일부 발췌"}
{% endraw %}

필터 이름과 값은 색인이 언어별로 갈리는 것에 맞춰 언어마다 다르다 (한국어 「카테고리」, 영어 「Category」). 값은 `_data/categories.yml`에 있는 과목만 쓰고, 값에서는 쉼표를 뺀다.

사용자는 이 필터가 접혀 있으면 자리를 못 쓰는 셈이라며 접는 기능이 필요 없다고 했고, 목록이 가나다순인 것도 결과가 많은 순으로 바꾸자고 했다. 펼친 채로 두는 것은 Pagefind UI의 `openFilters` 옵션과 접는 손잡이를 지우는 CSS가 맡는다. 정렬이 더 까다로웠다. Pagefind UI에는 정렬 옵션이 없고, Svelte가 관리하는 노드의 위치를 JS로 옮기면 다음 갱신이 깨진다. 그래서 DOM 순서는 그대로 두고 각 항목의 `order`만 바꾼다.

```js
function sortFiltersByCount(root) {
    var queued = false;
    function apply() {
        queued = false;
        root.querySelectorAll(".pagefind-ui__filter-value").forEach(function (el) {
            var m = /\((\d+)\)\s*$/.exec(el.textContent);
            el.style.order = m ? String(-Number(m[1])) : "";
        });
    }
    new MutationObserver(function () {
        if (!queued) { queued = true; requestAnimationFrame(apply); }
    }).observe(root, { childList: true, subtree: true, characterData: true });
}
```
{: data-filename="_includes/search/pagefind-search-scripts.html · 일부 발췌"}

항목 글자 끝의 `(12)` 같은 개수를 읽어 부호를 뒤집어 `order`로 준다. 개수가 많을수록 `order`가 작아져 flex 컨테이너에서 앞에 놓이고, 개수가 같으면 원래 순서가 유지된다. 검색어를 바꿀 때마다 개수가 다시 그려지므로 `MutationObserver`가 변경을 보고 다시 계산한다.

## 결과의 수식

색인은 KaTeX가 그리기 전의 HTML을 읽는다. 그래서 검색 결과의 제목과 발췌에는 `\( … \)`로 감싼 TeX 원문이 그대로 나왔다. 글 제목에는 수식을 쓰지 않지만, 결과에는 글의 소제목도 제목으로 나오고 수학 글의 소제목에는 수식이 있으므로 결과 쪽에서 그려야 했다.

발췌는 낱말 수로 잘리기 때문에 양 끝의 수식이 반쯤 걸려 들어올 수 있다. `scanMath`는 문자열에서 `\(`와 `\[`로 열고 `\)`·`\]`로 닫히는 구간을 찾는데, 앞쪽에서 닫는 기호부터 시작하면 그 앞은 잘려 들어온 조각(`lead`)으로, 뒤쪽에서 열기만 하고 닫히지 않으면 그 시작(`tail`)부터 끝까지를 잘린 조각으로 본다. `withMath`는 두 조각을 버리고 가운데의 온전한 수식만 본문과 같은 매크로(`window.KATEX_MACROS`)로 그린다. 검색어 강조(`<mark>`)는 수식 밖의 글자에만 남긴다. 블록 수식은 한 줄 발췌 안에서 inline으로 그리고, 식 번호(`\tag`)는 떼어 낸다. 그중 `aligned`처럼 줄 폭보다 넓은 것은 `overflow: hidden`으로 잘려 보이며, 따로 고치지 않았다.

발췌와 제목은 넣는 경로가 달라서 처리도 다르다. 발췌는 Pagefind UI가 `innerHTML`로 넣으므로 `processResult` 콜백에서 HTML 문자열째 바꾸면 된다. 제목은 Svelte가 글자 노드에 직접 쓰고 다음 검색에서도 그 노드를 고치기 때문에, 노드를 지우면 갱신이 끊긴다. `renderTitles`는 노드를 비워 두고 그린 결과를 그 앞에 삽입한다.

```js
var span = document.createElement("span");
span.className = "pagefind-math-title";
span.innerHTML = withMath(escapeHtml(node.data));
a.insertBefore(span, node);
node.data = "";
```
{: data-filename="_includes/search/pagefind-search-scripts.html · 일부 발췌"}

`apply`는 `data`가 비어 있는 노드를 이미 그린 제목으로 보고 건너뛴다. Svelte가 새 제목을 쓰면 `data`가 다시 채워지므로 그때 앞서 그린 `span`을 지우고 새로 그린다. `MutationObserver`는 화면이 그려지기 전에 호출되기 때문에 `requestAnimationFrame`으로 미루지 않았고, TeX 원문이 한 프레임이라도 비치지 않는다. 발췌 길이는 수식이 낱말 수를 차지하는 것을 감안해 30단어에서 45단어로 늘렸다.

수식을 그리자 한 화면에 맞춰 둔 404가 다시 길어졌다. KaTeX는 스크린리더용 MathML을 `position: absolute`로 화면 밖에 숨겨 두는데, 그 기준이 되는 가장 가까운 상위 상자가 스크롤 상자(`.pagefind-ui__drawer`) 밖의 `.pagefind-ui__form`이면 스크롤 상자가 그것을 자르지 못한다. 결과 제목과 발췌 단락을 `position: relative`로 만들어 기준 상자를 안으로 끌어들이는 것으로 막았다.
