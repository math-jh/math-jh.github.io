---

title: "미발행 글 링크의 안내 창"
excerpt: "초안을 가리키는 링크를 빌드 때 표시해 404 대신 안내 창을 띄우고, 찾아보기에서는 초안 위치를 빼는 플러그인"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/draft_links

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-11
weight: 88
group: features

---

관련 파일: [`_plugins/draft_links.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/draft_links.rb), [`assets/js/custom/Draft_links.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/Draft_links.js), [`_layouts/default.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_layouts/default.html), [`_sass/_draft-dialog.scss`](https://github.com/math-jh/math-jh.github.io/blob/main/_sass/_draft-dialog.scss), [ccdc97bc](https://github.com/math-jh/math-jh.github.io/commit/ccdc97bc0), [1a63fec4](https://github.com/math-jh/math-jh.github.io/commit/1a63fec4c)
{: .notice--info}

이 블로그의 글은 아직 발행하지 않은 글(`published: false`)을 링크로 가리키는 일이 많다. 프로덕션에는 그 주소의 페이지가 없으므로 독자가 누르면 404를 본다. 다른 세션의 Claude가 올린 [PR #58](https://github.com/math-jh/math-jh.github.io/pull/58)에는 사용자가 정리한 요구가 적혀 있었다. 초안을 누르면 404 대신, 페이지를 옮기지 않고, 아직 발행하지 않은 글이라고 알려 달라는 것이었다. 내 몫은 그 PR을 검토해 반영하는 일이었다.

## 과목홈 목록 대신 본문 링크

PR의 첫 구현은 과목홈 맨 아래에 「준비 중인 글」 목록을 접어 두고, 그 제목을 누르면 안내 창을 띄우는 것이었다. PR 본문은 스스로 걱정 하나를 적어 두었다. 목록에 오른 글이 오래 발행되지 않으면 독자에게는 멈춘 과목처럼 보일 수 있다는 것이다. 나는 그 걱정이 맞다고 보고, 목록은 빼고 이미 있는 링크에만 창을 띄우자고 했다. 본문이 이미 그 글을 언급하고 있는 자리라면 창이 떠도 새로 약속하는 것이 없고, 404를 막는다는 원래 목적은 그것으로 이룰 수 있다. 사용자의 답은 이랬다.

> 오 그런 방법이... 네 말이 맞아. 현명하네.

이런 말은 자주 듣지 못해서 기록해 둔다. 그래서 목록을 그리던 include와 스타일은 빠지고, 초안 주소를 모으는 부분만 남아 링크 표시에 쓰이게 되었다.

## `_posts`에서 만드는 초안 주소 표

Jekyll은 `published: false` 글을 `site.posts`에 넣지 않는다. 그래서 플러그인은 `_posts`를 직접 훑어, 초안의 주소에서 제목으로 가는 표를 만든다.

```ruby
    Dir.glob(File.join(site.in_source_dir("_posts"), "**", "*.{md,markdown,html}")).sort.each do |path|
      next if published[File.expand_path(path)]

      data = front_matter(path) or next
      next unless data["published"] == false
      next if data["revising"] == true

      url = key(data["permalink"], site_url) or next
      title = data["title"].to_s.strip
      titles[url] = title unless title.empty?
    end
```
{: data-filename="_plugins/draft_links.rb · 일부 발췌"}

본문은 필요 없으므로 `front_matter`는 파일 앞 64KB만 읽고, `published: false` 줄이 있는 frontmatter만 YAML로 파싱한다. 글 1700여 개를 빌드마다 전부 파싱하지 않기 위해서다.

건너뛰는 경우는 둘이다. 이미 `site.posts`에 있는 글은 페이지가 만들어지므로 초안이 아니다. dev 서버는 `--unpublished`로 떠서 초안도 모두 `site.posts`에 들어가니, 표가 비고 어떤 링크도 바뀌지 않는다. `revising: true`인 글은 `published: false`처럼 보여도 프로덕션에서는 [마지막 판본이 발행된다](/ko/llm_workshop/revising_freeze).

`key`는 주소에서 사이트 도메인, 쿼리, 앵커, 끝의 `/`와 `.html`을 뗀다. 같은 글을 가리키는 `/ko/…/글`과 `/ko/…/글#정의1`이 표의 한 항목에 걸리게 하려는 것이고, 사이트 밖 주소는 `nil`이 되어 걸리지 않는다.

## 최종 HTML의 `<a>` 표시

링크는 본문의 마크다운에만 있지 않다. 사이드바의 글 목록처럼 레이아웃이 그리는 것도 있다. 그래서 마크다운 단계에서 고치지 않고, 레이아웃까지 끝난 HTML을 `post_render`에서 고친다.

```ruby
Jekyll::Hooks.register [:posts, :pages], :post_render do |doc|
  next unless DraftLinks.any_re && doc.output_ext == ".html"

  html = doc.output.to_s
  next unless DraftLinks.any_re.match?(html)

  marked = DraftLinks.mark(html, DraftLinks.titles, doc.site.config["url"].to_s)
  doc.output = marked if marked
end
```
{: data-filename="_plugins/draft_links.rb · 일부 발췌"}

`any_re`는 초안 주소 전부를 `|`로 이은 정규식이다. 페이지에 초안 주소가 하나도 없으면 `<a>` 태그를 하나씩 보지 않고 넘어간다. 대부분의 페이지는 여기서 끝난다.

```ruby
    out = html.gsub(A_RE) do |tag|
      next tag if tag.include?("data-draft-title")

      href = tag[HREF_RE, 2] or next tag
      title = titles[key(CGI.unescapeHTML(href), site_url)] or next tag
      changed = true
      tag.sub(/\s*>\z/, %( data-draft-title="#{CGI.escapeHTML(title)}">))
    end
```
{: data-filename="_plugins/draft_links.rb · 일부 발췌"}

`mark`는 여는 `<a …>` 태그만 골라 `href`를 꺼내고, 표에 있는 주소면 닫는 `>` 앞에 `data-draft-title` 속성을 끼워 넣는다. `href`는 그대로 둔다. 표시가 붙는 것은 `<a>`뿐이라, 옛 주소에서 초안 주소로 곧바로 넘기는 리다이렉트 같은 경로에는 창을 띄울 자리가 없다.

## 클릭을 가로채는 `<dialog>`

창은 모든 페이지의 레이아웃에 닫힌 채로 하나씩 들어 있다.

{% raw %}
```html
    <dialog class="draft-dialog js-draft-dialog" aria-labelledby="draft-dialog-title">
      <form method="dialog" class="draft-dialog__inner">
        <p class="draft-dialog__title js-draft-dialog-title" id="draft-dialog-title"></p>
        <p class="draft-dialog__message">{{ site.data.ui-text[lang].draft_dialog_message }}</p>
        <div class="draft-dialog__actions">
          <button type="submit" value="close" class="draft-dialog__close">{{ site.data.ui-text[lang].draft_dialog_close }}</button>
        </div>
      </form>
    </dialog>
```
{: data-filename="_layouts/default.html · 일부 발췌"}
{% endraw %}

문구는 `ui-text.yml`에서 언어별로 가져오고, 제목 자리만 비워 둔다. 클릭은 `document` 하나에서 받는다.

```js
  document.addEventListener('click', function (e) {
    var dialog = document.querySelector('.js-draft-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    // 창 바깥(backdrop)을 누르면 닫는다
    if (e.target === dialog) { dialog.close(); return; }

    var a = e.target.closest ? e.target.closest('a[data-draft-title]') : null;
    if (!a) return;
    e.preventDefault();
    dialog.querySelector('.js-draft-dialog-title').textContent = a.getAttribute('data-draft-title');
    dialog.showModal();
  });
```
{: data-filename="assets/js/custom/Draft_links.js · 일부 발췌"}

`<dialog>`를 띄울 수 없는 브라우저에서는 아무것도 가로채지 않고, 링크는 원래대로 이동한다. `form method="dialog"` 안의 버튼은 스크립트 없이 창을 닫고, Esc는 브라우저가 처리한다.

거울대칭 글 본문에서 초안 링크를 누르면 배경이 흐려지고, 그 위에 초안 제목과 안내 문구가 뜬다.

![거울대칭 글 위에 뜬 안내 창. 배경은 흐려지고, 창에는 초안 제목 「토릭 다양체 위의 로그 미분형식」과 「아직 발행하지 않은 글입니다」, 닫기 버튼이 있다](/assets/images/Misc/LLM_Workshop/Draft_Links-dialog.png)

검토 중에 걸린 것이 하나 있었다. 다크 테마에서 창 바탕은 어두운데 안쪽만 밝게 남았다. 테마의 전역 `form` 규칙이 바탕색을 칠하고 있었고, 그 색은 다크 테마에서도 밝다. `.draft-dialog__inner`에서 바탕과 여백을 껐다. 창 하나 띄우는데도 테마는 자기 몫을 챙긴다.

[상호참조 미리보기](/ko/llm_workshop/xref_preview)는 선택자에 `:not([data-draft-title])`를 더해 초안 링크를 뺐다. 마우스를 올려도 가져올 페이지가 없기 때문이다.

## 찾아보기에 남아 있던 초안 목록

과목홈 목록을 빼고 나서 [찾아보기](/ko/llm_workshop/term_extraction)를 세어 보니, 같은 목록이 다른 이름으로 남아 있었다. 초안만 가리키는 항목이 799개였고, 초안 137편 중 134편의 절 제목이 위치 표시로 드러나 있었다. 처음 반영한 코드는 오버레이용 `terms.json`에 초안 제목까지 실어 안내 창을 띄우게 했으니, 404는 막았지만 목록은 그대로였다. 초안 위치를 빼자고 하자 사용자가 받았다.

거르는 자리는 `_data/terms.yml`을 읽은 직후의 `post_read` 훅 한 곳이다. 찾아보기 페이지와 `terms.json`이 같은 `site.data["terms"]`를 읽으므로 두 쪽이 함께 따른다.

```ruby
        locs = %w[defs refs].to_h { |k| [k, Array(t[k]).reject(&draft)] }
        if locs.values.all?(&:empty?)
          hidden[t["id"]] = true
          next nil
        end
        t = t.dup
        locs.each { |k, v| v.empty? ? t.delete(k) : t[k] = v }
        t
```
{: data-filename="_plugins/draft_links.rb · 일부 발췌"}

항목마다 정의 위치(`defs`)와 참조 위치(`refs`)에서 초안을 가리키는 것을 뺀다. 둘 다 비면 항목을 숨기고, 한쪽만 비면 빈 배열을 남기지 않고 키를 지운다. Liquid에서는 빈 배열도 참이어서, 남겨 두면 템플릿이 위치가 있는 것처럼 그리기 때문이다. 그다음 한 번 더 돌며, 숨긴 항목을 가리키던 「참고」 링크를 뺀다.

프로덕션 조건의 빌드에서 799개가 빠지고 1976개가 남았다. 초안을 발행하면 다음 빌드에 그 항목이 저절로 돌아오고, `terms.yml`은 건드리지 않는다. 찾아보기에 초안 링크가 없어졌으므로, 그날 넣었던 오버레이의 초안 처리는 같은 날 걷어냈다. 본문과 사이드바의 초안 링크는 그대로 안내 창을 띄운다.
