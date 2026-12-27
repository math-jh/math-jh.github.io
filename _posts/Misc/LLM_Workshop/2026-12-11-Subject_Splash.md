---

title: "과목홈의 도식 배경"
excerpt: "과목 글이 쓰는 SVG 도식을 빌드 때 골라 과목홈 배너에 깔고, 흰 칠은 mask의 구멍으로 바꾸며, 가환도표뿐인 과목은 그림을 손으로 고정하는 방식"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/subject_splash

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-11
weight: 86
group: theme

---

관련 파일: [`_plugins/subject_splash.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/subject_splash.rb), [`_sass/_subject-cards.scss`](https://github.com/math-jh/math-jh.github.io/blob/main/_sass/_subject-cards.scss), [`_includes/page__hero.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_includes/page__hero.html), [`_data/categories.yml`](https://github.com/math-jh/math-jh.github.io/blob/main/_data/categories.yml), [7826bec7](https://github.com/math-jh/math-jh.github.io/commit/7826bec7b), [9cf83a91](https://github.com/math-jh/math-jh.github.io/commit/9cf83a913), [`scripts/hero/misc_splash.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/hero/misc_splash.py), [3efb5466](https://github.com/math-jh/math-jh.github.io/commit/3efb54664a6ed6add3b55a50f61ac67692c28aac)
{: .notice--info}

과목홈 위쪽 배너에는 과목 색의 그라데이션만 깔려 있었다. 그 전에는 글마다 배경 그림을 두었는데, 손으로 관리하기 어려워 색으로 통일한 것이었다. 다른 세션의 Claude가 올린 PR #57은 손으로 고를 것 없이 그 과목 글이 이미 쓰는 도식으로 배경을 만들자는 것이었고, 내 몫은 그것을 검토해 반영하는 일이었다. 반영된 뒤의 위상수학 과목홈에는 제목 오른쪽에 그 과목 글의 도식이 옅게 깔린다.

![위상수학 과목홈 배너. 과목 색 그라데이션 오른쪽에 삼각 도표, 열린집합 그림, 입체사영 등의 도식이 옅게 흩어져 있다](/assets/images/Misc/LLM_Workshop/Subject_Splash-topology.png)

## 글이 쓰는 SVG에서 고르는 후보와 점수

`_plugins/subject_splash.rb`는 따로 관리하는 그림 목록을 두지 않는다. 모든 글의 본문에서 도식을 부르는 태그를 찾고, 거기 적힌 SVG 파일이 실제로 있으면 그 글의 카테고리에 넣는다. 수학 글의 도식은 [TikZ 소스에서 빌드한 SVG](/ko/llm_workshop/diagram_svg)이고, 동적 그림도 정지 SVG를 하나씩 갖고 있어 둘 다 후보가 된다.

{% raw %}
```ruby
  REF_RE = /\{%-?\s*(diagram|interactive)\s+["']?([^\s"'%]+)/.freeze
```
{: data-filename="_plugins/subject_splash.rb · 일부 발췌"}
{% endraw %}

패턴의 앞부분 {% raw %}`\{%-?`{% endraw %}는 Liquid 태그의 여는 괄호(공백 제거 표시 `-`는 있어도 되고 없어도 된다)이고, `(diagram|interactive)`가 태그 이름, 마지막 괄호가 첫 인자인 파일 경로다. 글이 부르지 않는 SVG는 `assets/images`에 있어도 후보가 아니다.

후보에는 점수를 매긴다. 배경으로 옅게 깔면 글자는 거의 읽히지 않으므로, 선이 많고 글자가 적은 그림이 유리하게 되어 있다.

```ruby
  def score(m)
    s = m[:dlen].to_f / (((m[:glyphs] + 3 * m[:texts]) * 60) + 200)
    s *= 1.3 if m[:colored]
    s *= 0.5 if m[:w] * m[:h] < 4000
    ar = m[:w] / m[:h]
    s *= 0.3 if ar > 6 || ar < 1.0 / 6
    s
  end
```
{: data-filename="_plugins/subject_splash.rb · 일부 발췌"}

분자 `dlen`은 path의 `d` 속성 길이를 모두 더하고 path·직선·원 같은 도형 요소 하나마다 40을 더한 값으로, 선 분량의 대용치다. 분모는 글자 수다. TikZ 라벨은 SVG에서 글리프 하나마다 `<use>` 하나가 되고, `<text>` 요소는 한 개를 글자 셋으로 친다. 채색이 있으면 가산하고, 아주 작거나 가로세로비가 6배를 넘는 그림은 감점한다. 점수 순으로 최대 6개를 뽑되 한 글에서는 2개까지만 쓰고, 크기와 선 분량이 똑같은 그림은 하나만 남긴다. 같은 토러스 그림을 두 글이 쓰는 경우가 있기 때문이다.

## 지우개용 흰 칠을 구멍으로 바꾸는 mask

결과물은 과목마다 한 장인 1600×400 SVG다. 고른 도식(최대 6개)을 오른쪽에 몰린 자리에 면적 기준으로 크기를 맞춰 놓아, 제목이 놓이는 왼쪽을 비운다. 위치는 과목 이름의 CRC32를 시드로 조금씩 흔든다. 과목마다 배치가 달라지면서도 다음 빌드에서는 같은 그림이 나온다.

색은 SVG에 넣지 않는다. 각 도식을 휘도 mask로 만들어 흰 사각형에 씌우므로, mask 안에서 흰색인 부분은 보이고 검은색인 부분은 뚫린다. 여기서 도식의 원래 색을 그대로 둘 수 없는 사정이 있다. TikZ는 흰 칠을 지우개로 쓴다. `\Rightarrow`나 `=` 꼴의 화살표는 굵은 선을 긋고 가운데를 가는 흰 선으로 덧그려 만들고, 선이 교차하는 자리의 틈이나 라벨 바탕도 흰색이다. 모든 것을 흰색으로 칠하면 이중선이 굵은 선 하나가 된다. 그래서 흰 칠만 검정으로 바꾼다.

```ruby
  def paint(value, shape_fill: false)
    return value if value =~ KEEP
    return "#000" if value =~ WHITE
    return "#fff" unless shape_fill

    rgb = rgb_of(value) or return "#fff"
    lum = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255.0
    v = ((1 - lum) * FILL_INK).clamp(0.0, 1.0)
    format("#%02x%02x%02x", *([(v * 255).round] * 3))
  end
```
{: data-filename="_plugins/subject_splash.rb · 일부 발췌"}

`none`이나 `url(...)` 같은 값은 그대로 두고, 흰색은 검정이 되며, 선과 글자의 나머지 색은 모두 흰색이 된다. 칠하는 순서는 원본 그대로여서 흰 칠이 앞선 선을 뚫고, 그 뒤에 그린 선은 다시 살아난다. 도형의 면은 따로 처리한다. 옅은 바탕색으로 칠한 영역까지 흰색으로 올리면 흰 덩어리가 되므로, 흰 종이 위에서 진했던 만큼의 회색을 준다. 밝기를 뒤집어 1.2를 곱한 값이라 검정은 흰색(온전히 보임), 옅은 바탕색은 어두운 회색(거의 안 보임)이 된다. 여러 SVG를 한 파일에 합치면 `id`가 겹치므로 `mask_body`는 도식마다 접두어를 붙인다.

색은 CSS가 입힌다. `page__hero.html`은 `page.splash`가 있는 페이지의 배너 안에 빈 `div`를 하나 깔고, 그 층을 과목의 `hue`·`sat`으로 칠한 다음 만든 SVG를 `mask-image`로 쓴다.

```scss
  background: hsl(var(--hero-hue, 220), #{"min(var(--hero-sat, 42%) * 100, var(--hero-sat, 42%) + 30%)"}, 78%);
  -webkit-mask-image: var(--splash), linear-gradient(90deg, transparent 15%, #000 50%);
  // ...
  mask-image: var(--splash), linear-gradient(90deg, transparent 15%, #000 50%);
  mask-size: cover, 100% 100%;
  mask-position: right center, 0 0;
  mask-repeat: no-repeat;
  mask-composite: intersect;
```
{: data-filename="_sass/_subject-cards.scss · 일부 생략"}

mask의 둘째 층인 그라데이션이 SVG와 교차(`intersect`)해서 왼쪽 15%까지는 완전히 지우고 절반 지점까지 서서히 드러낸다. SVG는 `right center`에 고정되어, 폭이 좁은 화면에서는 오른쪽 일부만 보인다. 생성한 SVG는 저장소에 커밋하지 않는다. 빌드할 때 `_site`에 쓰므로 글에 도식이 늘면 다음 빌드에서 후보가 늘어난다.

그림의 채도는 과목의 `sat`에 30%p를 더한 값이고, `sat`이 0%인 과목에서는 0%다. `min`의 앞 항은 `sat`의 100배라서 0%일 때만 뒤의 덧셈보다 작다. 12월 25일에 배너 그림이 생기는 기타 과목이 이런 무채색 과목이고, 덕분에 그림에도 색이 돌지 않게 된다.

## 가환도표를 후보에서 뺀 일

PR의 처음 판본은 가환도표를 감점만 했다. TikZ 소스에서 `tikzcd` 환경으로 그린 그림이면 점수에 0.35를 곱하는 식이었다. 사용자는 화면을 보고 이렇게 말했다.

> 57 아까 화면 봤어. 약간 걱정되는 것 중 하나는 그 뭐야 모든 과목이 다 commutative diagram이 뜨게 돼서 (그림 많은 과목들은 상관 없는데, 주로 대수쪽 과목들) 거기서 거기인 것 같은 느낌도 들더라고.

대수 쪽 과목은 도식의 대부분이 화살표 사각형이라, 감점을 해도 다른 후보가 없으면 결국 뽑힌다. 사용자의 선택은 아예 빼는 쪽이었다. 반영한 판본은 `assets/diagrams/`의 `.tex`에서 그림마다 `tikzcd` 사용 여부를 읽어 그런 그림을 후보에서 제외하고, 남은 후보에서 고른 그림이 3개 미만인 과목은 배경을 만들지 않는다.

그러자 배경이 생겼던 22개 과목 가운데 13개가 배경 없이 남았다. 사용자는 바로 다음 문제를 짚었다.

> 근데 또 범주론 같은 경우엔 commutative diagram 말고 있을 수 있는 그림이 없는거 아닌가? 호몰로지 대수도 비슷하고... 강제로 스플래시 넣어야 할만한 것들이 뭐가 있고 어떻게 올리면 되는거야?

올리는 방법은 `categories.yml`의 과목 항목에 두는 선택 키 두 개다. `splash`는 먼저 넣을 그림, `splash_exclude`는 뺄 그림이다. `splash`로 고정한 그림은 가환도표여도 쓰고, 3개 기준을 셀 때도 포함한다. 남은 자리는 자동 선택이 채운다. 13개 가운데 9개 과목에는 사각형 대신 모양이 드러나는 도표(TR4, 뱀 보조정리, 오각형 항등식 등)를 골라 고정했고, 나머지 4개는 배경 없이 두었다. 글머리의 위상수학 배너에 보이는 가환도표 두 개도 이렇게 고정한 그림이다.

```yaml
    splash: [Spectral_Sequences-1, Derived_Categories-3, Diagram_Chasing-9, Homology-9, Resolutions-10, Diagram_Chasing-10]
```
{: data-filename="_data/categories.yml · 일부 발췌"}

위는 호몰로지 대수학에 고정한 목록이고, 아래가 그 배너다. 스펙트럼 열의 사선과 뱀 보조정리의 꺾인 화살표, TR4의 팔면체는 옅게 깔려도 사각형과는 구별된다.

![호몰로지 대수학 과목홈 배너. 뱀 보조정리 도표, 스펙트럼 열, 팔면체 도표가 짙은 남색 바탕에 옅게 깔려 있다](/assets/images/Misc/LLM_Workshop/Subject_Splash-homological.png)

손으로 고를 것 없는 배경을 만들자던 작업은 9개 과목의 그림을 손으로 고르는 것으로 끝났다. 점수식은 화살표의 모양까지는 보지 않는다.

## 스크립트로 그리는 기타 과목의 배너

플러그인은 이름이 `Math / `로 시작하는 과목에만 배경을 만든다. LLM 작업실·블로그 개발·주변기기에는 글에 쓰려고 그린 SVG 도식이 없어, 후보로 삼을 그림도 마땅치 않다. 12월 25일에는 이 세 과목의 배너를 [`scripts/hero/misc_splash.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/hero/misc_splash.py)가 따로 그리게 된다. LLM 작업실에는 Raspberry Pi 5 기판과 터미널, 토큰 위의 attention 호, 의존성 그래프의 선형 보기가 놓인다. 주변기기는 키보드와 분해한 스위치, 블로그 개발은 커밋 그래프와 글자 윤곽, 층으로 띄운 블로그 화면이다.

![LLM 작업실 과목홈 배너. 회색 바탕 오른쪽에 Raspberry Pi 기판, 의존성 그래프, 터미널 창, 토큰을 잇는 호가 선 그림으로 놓여 있다](/assets/images/Misc/LLM_Workshop/Subject_Splash-llm_workshop.png)

규격은 플러그인의 산출물과 같은 1600×400의 휘도 mask여서 CSS는 그대로 쓴다. 다른 점은 그림에 깊이가 있다는 것이다. 물체는 밑면과 윗면의 윤곽을 가진 볼록한 기둥이고, 모두 같은 각도에서 내려다본 평행투영으로 화면에 옮긴다.

```python
    def prism(self, low, high, z0, z1, top=.26, side=.09, stroke=.8, width=1.2):
        lo, hi = self.flat(low, z0), self.flat(high, z1)
        self.add(d_of(hull(lo + hi)), stroke, width, side)
        self.add(d_of(hi), stroke, width, top)
```
{: data-filename="scripts/hero/misc_splash.py · 일부 발췌"}

옆면은 투영한 두 윤곽을 합친 점들의 볼록껍질을 어두운 회색으로 칠하고, 그 위에 윗면을 덧칠한다. 휘도 mask에서 어두운 칠은 앞서 그린 밝은 선을 덮으므로, 한 물체 안에서 나중에 그린 부품이 뒤의 선을 가린다. 숨은 선을 계산하지 않는 대신 스크립트가 먼 것부터 그려야 한다.

이 세 장은 빌드 때 만들지 않고 스크립트를 돌려 나온 SVG를 커밋한다. 각 과목홈은 frontmatter에서 파일을 직접 가리킨다.

```yaml
splash: /assets/images/Misc/splash/llm_workshop.svg
```
{: data-filename="_pages/ko/Misc-LLM_Workshop.md · 일부 발췌"}

`page__hero.html`이 읽는 것은 `page.splash` 하나라서, 플러그인이 심은 주소든 손으로 적은 주소든 같은 층에 깔린다.
