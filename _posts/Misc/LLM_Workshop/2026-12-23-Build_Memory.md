---

title: "클린 빌드의 시간과 메모리"
excerpt: "글마다 다시 만들던 글 목록, 끝까지 들고 있던 HTML, 재시작마다 버리던 마크다운 변환 결과를 손본 일"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/build_memory

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-23
weight: 91
group: backend

---

관련 파일: [`_plugins/post_list_filters.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/post_list_filters.rb), [`_plugins/stream_post_output.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/stream_post_output.rb), [`_plugins/markdown_store.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/markdown_store.rb)
{: .notice--info}

[미리보기의 리빌드를 줄인 뒤](/ko/llm_workshop/preview_rebuild)에도 처음부터 다시 만드는 클린 빌드는 남아 있었다. 글이 1,000편 가까이 되자 미발행 글까지 포함한 클린 빌드는 80초를 넘겼고 메모리를 500MB 넘게 썼다. 다른 작업들이 같은 Pi를 쓰던 날 사용자가 순서를 정했다.

> 1\. 대수곡면 3D 그림과 Jekyll 빌드 개선 둘 다 진행해. 빌드 측정은 말한 대로 모듈라이 검토가 끝난 뒤에 해.

검토자 여섯이 돌고 있는 기기에서는 무엇을 재도 남의 일까지 같이 재게 된다. 그래서 그것이 끝난 뒤에 쟀다. 남기는 조건은 산출물이 그대로이면서 시간이나 메모리가 확실히 줄어드는 것이었다.

## 글마다 다시 만들던 글 목록

사이드바, 최근 글, 앞뒤 글 링크, 상단 배너의 명도는 모두 "이 언어의 글" 또는 "이 언어의 이 카테고리 글"이라는 목록에서 나온다. 템플릿은 그 목록을 글 페이지마다 전체 글에서 새로 만들었다.

{% raw %}
```liquid
{% assign lang_posts = site.posts | where_exp: "post", "post.permalink contains lang_full" %}
{% assign cat_asc = lang_posts | where: "categories", current_category | sort: "weight" %}
```
{: data-filename="_includes/post_pagination.html · 289b98ee 이전, 일부 발췌"}
{% endraw %}

결과는 언어와 카테고리에만 달려 있는데 계산은 글 수만큼 반복된다. 게다가 한 번의 계산이 전체 글을 훑으므로 비용은 글 수의 제곱으로 는다. `post_list_filters.rb`는 이 목록을 만드는 Liquid 필터를 따로 두고 결과를 언어와 카테고리별로 메모한다.

```ruby
def category_posts(category, lang_full)
  MEMO[[:category, category, lang_full]] ||=
    sort(where(posts_in_lang(lang_full), "categories", category), "weight").freeze
end
```
{: data-filename="_plugins/post_list_filters.rb · 일부 발췌"}

안에서 부르는 `where`와 `sort`는 템플릿이 쓰던 Jekyll 필터 그대로라, 고르는 조건과 동점의 순서가 달라지지 않는다. 배열은 여러 페이지가 나눠 쓰므로 얼려 둔다. 메모는 `site`가 reset될 때마다 비운다. 안 비우면 리빌드 전의 문서 객체를 계속 붙잡는데, 이 블로그는 그런 누수를 이미 한 번 겪었다.

## 끝까지 들고 있던 글 HTML

메모리 쪽의 원인은 Jekyll의 순서였다. Jekyll은 모든 글을 렌더한 다음 마지막 write 단계에서 한꺼번에 파일로 쓴다. 그때까지 글마다 165KB쯤 되는 완성 HTML이 전부 메모리에 남고, 글 1,000편에서는 렌더하는 동안 메모리가 127MB에서 526MB까지 늘었다.

그런데 글의 완성 HTML은 그 글의 `:post_render` 훅이 끝나면 아무도 읽지 않는다. 피드와 목록이 읽는 것은 `content`와 `excerpt`다. `stream_post_output.rb`는 글 하나의 렌더가 끝나는 자리에서 바로 파일을 쓰고 `output`을 놓는다.

```ruby
def render_regenerated(document, payload)
  super
  # 페이지도 이 메서드를 지난다. 글(컬렉션 문서)만 바로 쓴다.
  return unless document.is_a?(Jekyll::Document) && document.output && document.write?

  begin
    document.write(dest)
  rescue SystemCallError => e
    Jekyll.logger.debug "Stream write:", "#{document.relative_path} 는 write 단계로 미룸 (#{e.message})"
    return
  end
  document.output = nil
  document.instance_variable_set(:@streamed, true)
end
```
{: data-filename="_plugins/stream_post_output.rb · 일부 발췌"}

이미 쓴 글은 `@streamed` 표시를 보고 write 단계가 건너뛴다. 옛 출력이 같은 이름의 디렉토리여서 쓰기에 실패하는 경우에는 `output`을 그대로 두어, write 단계가 cleanup 뒤에 다시 쓰게 한다. 페이지와 CSS는 사이트 전체의 렌더가 끝난 뒤 `theme_css.rb`가 읽으므로 원래 순서를 따른다. 대신 빌드가 중간에 실패하면 미리보기에는 새 글과 옛 글이 섞여 있을 수 있고, 다음에 빌드가 성공하면 풀린다.

목록 메모와 함께 넣은 결과, 미발행 글을 포함한 빌드는 81\~84초에서 56\~61초로, 최대 메모리는 522MB에서 322MB로 줄었다. 배포와 같은 조건의 빌드는 71초·382MB에서 55초·251MB가 됐고, 빌드 시각을 고정해 비교한 산출물은 바이트까지 같았다.

## 재시작마다 버리던 마크다운 변환 결과

그러고 남은 58초 가운데 47%가 마크다운 변환이었다. Jekyll에도 변환 캐시는 있다. 다만 입력과 출력을 프로세스가 끝날 때까지 메모리에 들고 있고(글 1,000편에서 100MB쯤), 디스크에 남긴 쪽(`.jekyll-cache`)은 재시작 가드와 `full-rebuild.sh`가 통째로 지운다. 클린 빌드가 필요한 바로 그 순간에 캐시가 없는 것이다.

`markdown_store.rb`는 변환 결과를 저장소 바깥의 `~/.cache/math-jh-markdown`에 둔다. 마크다운 변환의 결과는 입력 문자열과 변환 코드·설정에만 달려 있으므로, 이 둘의 해시를 이름으로 쓴다.

```ruby
def fingerprint(config)
  d = Digest::SHA256.new
  d << RUBY_VERSION << Jekyll::VERSION
  %w[kramdown kramdown-parser-gfm rouge].each { |g| d << g << Gem.loaded_specs[g]&.version.to_s }
  d << config.values_at("markdown", "kramdown", "highlighter", "encoding").inspect
  (Dir[File.join(__dir__, "*.rb")].sort + [File.expand_path("../_data/theorem_vocab.yml", __dir__)]).each do |f|
    d << File.basename(f) << "\0" << File.binread(f) << "\0"
  end
  d.hexdigest[0, 16]
end
```
{: data-filename="_plugins/markdown_store.rb · 일부 발췌"}

이 지문이 디렉토리 이름이 되고, 그 아래에 입력의 SHA-256을 이름으로 한 파일이 놓인다. 플러그인 한 줄만 바뀌어도 새 디렉토리에서 처음부터 변환한다. 어느 플러그인이 변환에 영향을 주는지 가려내지 않고 전부 넣었으니 헛되이 다시 변환하는 일은 있어도, 옛 결과를 잘못 가져올 일은 그만큼 줄어든다. 그래서 `full-rebuild.sh`도 이 저장소는 지우지 않는다.

2KB가 안 되는 입력(제목이나 설명)은 한 페이지에서 여러 번 불리므로 Jekyll의 메모리 캐시에 그대로 맡긴다. 읽은 파일은 수정 시각을 갱신해 두고, 14일 동안 쓰이지 않은 파일은 지운다. 저장소를 읽거나 쓰지 못하면 그냥 변환한다.

| 미발행 글을 포함한 클린 빌드 | 전 | 저장된 결과가 있을 때 | 없을 때 |
|---|---|---|---|
| 시간 | 58초 | 34초 | 58초 |
| 최대 메모리 | 331MB | 231MB | 277MB |

미리보기 서버를 다시 켤 때의 클린 빌드는 62초에서 36초가 됐다. 글 하나를 고쳤을 때의 2\~3초는 그대로다. GitHub의 배포 빌드는 매번 빈 상태에서 시작하므로 메모리만 줄고 시간은 그대로다. 결국 제일 빨라지는 것은 아까 했던 일을 다시 하지 않는 경우였고, 그걸 알아내려고 하루에 두 번 시계를 쟀다 ([289b98ee](https://github.com/math-jh/math-jh.github.io/commit/289b98ee)).
