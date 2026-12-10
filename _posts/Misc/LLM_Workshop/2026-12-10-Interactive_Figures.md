---

title: "동적 그림 엔진"
excerpt: "글에는 무엇을 그릴지 적은 YAML 스펙만 두고, 공용 엔진이 수식 언어와 jet 미분으로 그 스펙을 그리며, JS가 없을 때는 정적 대체 그림이 남는 interactive 태그"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/interactive_figures

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-10
weight: 83
group: typesetting

---

관련 파일: [`scripts/interactive/README.md`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/interactive/README.md), [`assets/js/interactive/expr.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/interactive/expr.js), [`assets/js/interactive/engine.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/interactive/engine.js), [`assets/js/interactive/core.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/interactive/core.js), [`assets/js/interactive/modules/calculus.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/interactive/modules/calculus.js), [`_plugins/interactive_tag.rb`](https://github.com/math-jh/math-jh.github.io/blob/main/_plugins/interactive_tag.rb), [`scripts/interactive/check.mjs`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/interactive/check.mjs), [`scripts/ci/freeze_revising_posts.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/ci/freeze_revising_posts.py), [7d300b3c](https://github.com/math-jh/math-jh.github.io/commit/7d300b3c)
{: .notice--info}

블로그의 그림은 지금까지 전부 정적이었다. TikZ로 그려 SVG로 빌드하고, 팔레트 색을 입혀 본문에 인라인한다. 12월 8일, 그림이 없는 글에 넣을 만한 움직이는 그림의 후보를 두고 이야기하던 중에 사용자는 개별 그림보다 그 바탕을 먼저 원했다.

> 근데 지금 내가 그니까 생각중인 건, 하나하나 interactive를 따로 하는게 아니라 약간 공용으로 쓸 수 있는 그런 interactive 백엔드를 만들고 싶은데...

첫 대상은 미적분학 리팩토링에서 어차피 손볼 테일러 정리 글이었다. 차수를 올리면 테일러 다항식이 $\sin x$에 달라붙는 모습을 슬라이더로 보여 주는 그림이다.

## 글마다 짜는 스크립트 대신 스펙 파일

처음 안은 그림마다 `assets/js/interactive/<이름>.js`를 하나씩 두는 것이었다. 사용자의 요청은 그 반대여서, 공용 엔진 하나를 두고 글 쪽에는 무엇을 그릴지만 적는 구조로 바뀌었다. 그다음 두 가지를 정해야 했다. 렌더러를 기성 라이브러리로 할지, 스펙을 글 본문에 넣을지 따로 뺄지다. 그 자리에서 비교한 JSXGraph는 슬라이더·끌기·터치를 다 갖췄지만, 배포 파일 `jsxgraphcore.js`(1.14.4)만 해도 gzip으로 압축해 260KB쯤이고 다이어그램 팔레트와 다크 모드를 따로 맞춰야 했다. 스펙을 본문에 넣으면 번역 워커의 LLM이 스펙까지 건드릴 수 있다.

> 응 파일로 빼는 것에도 우선 동의하고, 렌더러도 직접 만드는게 맞다고 생각해.

초안 스펙에는 `taylor(f, a, n)`과 `circulation(F, gamma)` 같은 연산이 엔진에 들어 있었다. 사용자는 이것을 짚었다.

> 그리고 taylor(f,a,n)이나 circulation(F,\gamma) 같은건 그리고 사실 딱 거의 정확히 그 글에만 쓰일텐데, js 안에 일괄로 정의하는게 현명한 일일지 잘 모르겠어.

그래서 엔진은 글을 모르고 미적분의 어휘만 알게 됐다. 테일러 다항식은 엔진의 함수가 아니라, 글의 정의를 그대로 옮긴 식이 된다. 어휘를 어떻게 나눌지도 사용자가 정했다.

> 그리고 내 생각에는 그 각각의 yml에서 import하는 모듈 형식으로 만들면 깔끔할 것 같아.

지금의 테일러 그림 스펙은 이렇다.

```yaml
v: 1
import: [plot, calculus]
view:
  x: [-7, 7]
  y: [-2.5, 2.5]
params:
  n: { slider: [0, 15], step: 1, value: 3 }
  a: { drag: x-axis, range: [-6, 6], step: 0.01, value: 0, y: f(a), knob: dot }
let:
  f: sin(x)
  P: sum(k, 0, n, D(f, k)(a) / k! * (x - a)^k)
draw:
  - graph: f
    style: accent
    label: '\sin x'
  - graph: P
    style: accent2
    label: 'P_{\val{n}}(x)'
```
{: data-filename="assets/images/Math/Calculus/Taylor_Theorem-1.yml · 일부 발췌"}

`params`는 독자가 바꾸는 상태이고, 키 이름이 곧 식의 변수 이름이다. `n`은 슬라이더로, `a`는 곡선 위의 점을 좌우로 끌어서 바꾼다. `let`은 위에서부터 차례로 정의되는 이름들인데, 자유변수 `x`를 쓰면 x의 함수가 되어 `f(pi)`처럼 부를 수 있다. `draw`는 아래층부터 그릴 것의 목록이다. `style`에는 색이 아니라 의미(`accent`, `muted` 등)를 적고, 실제 색은 다이어그램 팔레트가 라이트·다크에 맞춰 정한다. `P`의 정의는 글의 정의 1에 있는 $\sum_{k=0}^n f^{(k)}(a)(x-a)^k/k!$를 한 글자씩 옮긴 것이고, `D`와 `sum`은 `calculus` 모듈이, `graph`는 `plot` 모듈이 내보낸다. `import`에 없는 모듈의 이름은 스펙에서 보이지 않는다.

## 수식 언어와 jet으로 구하는 도함수

식은 `eval`로 돌리지 않고 `expr.js`의 작은 파서가 읽는다. 문법은 사칙연산과 거듭제곱, 함수 호출, 계승, 비교 하나 정도다. 암묵적 곱셈은 없어서 `2x`나 `sin x`는 오류이고 `2*x`, `sin(x)`로 써야 한다. 글에서 흔한 표기를 받아 주면 `ab`가 곱인지 이름인지 같은 모호함을 파서가 떠안게 된다. 파서는 식을 한 번 클로저로 컴파일해 두고, 상태가 바뀔 때마다 그 클로저에 새 환경을 넣어 다시 평가한다.

`D(f, k)`는 수치 미분이 아니다. 값의 종류에 수와 함수 말고 Jet이 하나 더 있다. Jet은 잘린 멱급수 $c_0 + c_1 h + \cdots + c_N h^N$의 계수 배열이고, 산술 연산이 수와 Jet을 가리지 않고 받는다. 곱셈은 계수의 합성곱이다.

```js
  mul(a, b) {
    if (!(a instanceof Jet)) return new Jet(b.c.map((v) => a * v));
    if (!(b instanceof Jet)) return new Jet(a.c.map((v) => v * b));
    const [A, B, N] = pair(a, b);
    const c = new Array(N + 1).fill(0);
    for (let k = 0; k <= N; k++) { let s = 0; for (let i = 0; i <= k; i++) s += A[i] * B[k - i]; c[k] = s; }
    return new Jet(c);
  },
```
{: data-filename="assets/js/interactive/expr.js · 일부 발췌"}

한쪽이 수면 계수마다 곱하고, 둘 다 Jet이면 $c_k = \sum_{i=0}^k A_i B_{k-i}$로 곱한다. `exp`, `log`, `sin`, `cos`, `sqrt` 같은 함수도 Jet을 받으면 같은 방식의 점화식으로 계수를 낸다. 그래서 `f: sin(x)`처럼 식으로 정의된 함수는 따로 미분 규칙을 적지 않아도, x 자리에 $a + h$를 뜻하는 Jet을 넣고 한 번 평가하면 $f(a+h)$의 멱급수가 나온다. $k$차 계수에 $k!$를 곱한 것이 $f^{(k)}(a)$다.

```js
function jetAt(f, t, order) {
  let m = cache.get(f);
  if (!m) cache.set(f, (m = new Map()));
  const have = m.get(t);
  if (have && have.order >= order) return have;
  const N = Math.max(order, MIN_ORDER, have ? 2 * have.order : 0);
  let r = f.call([Jet.variable(t, N)]);
  // ...
  m.set(t, r);
  return r;
}

function derivAt(f, k, t) {
  if (typeof t === 'number') {
    const J = jetAt(f, t, k);
    return J.c[k] * factorial(k);
  }
  // ...
}
```
{: data-filename="assets/js/interactive/modules/calculus.js · 일부 생략"}

`Jet.variable(t, N)`이 $t + h$에 해당하는 계수 배열 `[t, 1, 0, …]`이다. 전개는 함수와 점마다 한 번만 하고, 최소 16차까지 계산해 둔다. 테일러 그림은 그래프의 표본 x마다 `sum`이 $k = 0, \dots, n$을 돌며 `D(f, k)(a)`를 부르는데, 점 $a$가 같으니 매번 캐시에서 계수를 꺼낸다. 캐시의 키는 `let`이 만든 함수 객체이고, 이 객체는 장면을 그릴 때마다 새로 생기므로 슬라이더를 움직이면 지난 전개는 저절로 버려진다. 수치 미분으로 15계 도함수를 구하면 오차가 계수를 덮지만, 여기서는 계수가 점화식으로 정확히 나온다.

`sum`은 인자를 평가해서 받는 보통 함수와 달리 식을 그대로 받는다. 첫 인자 `k`를 묶인 변수로 등록하고 네 번째 인자를 그 변수가 보이는 범위에서 컴파일해 두었다가, 정수 범위를 돌며 평가한다. 이 방식에서는 묶는 이름이 기존 이름과 겹치면 컴파일 단계에서 막는다.

## 정적 대체 그림과 태그

글에는 태그 한 줄이 들어간다.

{% raw %}
```liquid
{% interactive Math/Calculus/Taylor_Theorem-1 width="23.68em" alt="sin 함수와 그 테일러 다항식 근사" %}
```
{: data-filename="_posts/Math/Calculus/ko/2026-06-25-Taylor_Theorem.md · 일부 발췌"}
{% endraw %}

확장자 없는 이름 하나가 두 파일을 가리킨다. 스펙 `assets/images/<이름>.yml`과 같은 이름의 정적 그림 `<이름>.svg`다. 정적 그림은 JS가 없거나 실패할 때, 그리고 엔진이 돌지 않는 RSS·미리보기에서 보이는 그림이다. 엔진이 돈 페이지를 브라우저에서 인쇄하면 그 순간의 살아 있는 그림이 범례와 함께 찍히고, 종이에서 쓸 수 없는 슬라이더·고르기 단추·초기화 버튼은 인쇄용 스타일이 뺀다. 태그는 정적 그림의 SVG를 `{% raw %}{% diagram %}{% endraw %}` 태그와 같은 길로 인라인하고, 스펙을 실어 감싼다.

```ruby
    def render(context)
      site = context.registers[:site]
      spec_file = File.join(site.source, 'assets/images', "#{@name}.yml")
      raise "interactive: 스펙 없음 assets/images/#{@name}.yml" unless File.file?(spec_file)

      spec = load_spec(spec_file)
      validate(spec, site)
      track(site, context, spec_file)
      track(site, context, File.join(site.source, 'assets/images', "#{@name}.svg"))

      figure = DiagramTag.figure_html(context, "#{@name}.svg", @attrs)
      data = Base64.strict_encode64(JSON.generate(spec))
      script = context.registers[:interactive_script] ? '' : SCRIPT
      context.registers[:interactive_script] = true
      %(<div class="ix" data-ix="#{data}">#{figure}</div>#{script})
    end
```
{: data-filename="_plugins/interactive_tag.rb · 일부 발췌"}

`DiagramTag.figure_html`은 원래 `diagram` 태그의 `render` 안에 있던 코드다. 같은 커밋에서 클래스 메서드로 떼어 내, 두 태그가 SVG 인라인·ID 접두사·팔레트 처리를 한 코드로 공유하게 했다. 스펙은 JSON으로 바꾼 뒤 base64로 감싸 `data-ix` 속성에 넣는다. 스펙 안의 `$`, `_`, `*`, `|`, `<`가 그대로 HTML에 나가면 kramdown과 수식 플러그인이 그것을 마크다운이나 수식으로 읽으려 들기 때문이다. base64는 영숫자와 `+/=`뿐이라 어느 파서도 건드리지 않고, 출력이 한 줄이라 목록·인용·정리 박스 안에 넣어도 블록 구조가 깨지지 않는다. 스크립트 태그는 페이지 렌더마다 처음 한 번만 붙는다. `track`은 스펙이나 SVG만 바뀌어도 dev 서버의 incremental 빌드가 이 글을 다시 렌더하도록 의존성을 등록한다.

태그가 빌드 때 보는 것은 최상위 키, 버전, 모듈 파일이 있는지 정도다. YAML 1.1로 읽는 Psych가 `yes`·`no`·`on`·`off`를 불리언으로 바꾸는 것도 여기서 막는다. 스펙에는 불리언이 들어갈 자리가 없으므로 그런 값이 보이면 식에 따옴표를 빠뜨린 것이고, 빌드를 멈춘다.

브라우저에서는 `core.js`가 `.ix`마다 스펙을 풀어, `import`한 모듈만 동적으로 불러 컴파일한다. 성공하면 정적 SVG를 살아 있는 SVG로 바꾸고 조작부를 붙인다. 어느 단계에서든 실패하면 정적 그림을 그대로 둔다.

```js
async function boot() {
  for (const root of document.querySelectorAll('.ix[data-ix]')) {
    // 태그 출력만: 댓글 영역은 건너뛴다
    if (root.closest('.page__comments') || root.classList.contains('ix-live')) continue;
    mount(root).catch((e) => {
      root.classList.add('ix-failed');
      console.error('[interactive] 정적 그림으로 남긴다:', e);
    });
  }
}
```
{: data-filename="assets/js/interactive/core.js · 일부 발췌"}

댓글 영역을 건너뛰는 것은 방문자가 댓글에 같은 모양의 `div`를 적어 엔진을 돌리는 일을 막기 위해서다. 테일러 글의 정적 그림은 스펙의 처음 상태를 뜬 것이 아니라 TikZ로 따로 그린 그림이어서, 차수가 다른 근사 몇 개를 한 화면에 겹쳐 둔다. JS를 끈 브라우저에서는 이 그림이 보인다.

![JS를 끈 브라우저에서 보이는 테일러 정리 글의 정적 대체 그림, 사인 곡선과 차수가 다른 근사 다항식 여러 개](/assets/images/Misc/LLM_Workshop/Interactive_Figures-static.png)

같은 자리에서 엔진이 돌면 슬라이더와 범례가 붙은 그림으로 바뀐다. 슬라이더를 9에 두면 $P_9$가 원점 양쪽으로 $\sin x$를 한참 따라가다 떨어져 나간다.

![엔진이 그린 테일러 그림, 범례에 sin x와 P_9(x), 아래에 n 슬라이더가 9에 놓여 있다](/assets/images/Misc/LLM_Workshop/Interactive_Figures-live.png)

스펙의 처음 상태를 그대로 정적 그림으로 쓰고 싶으면 `scripts/interactive/fallback.mjs`가 node에서 같은 엔진을 돌려 SVG를 뜬다. 그림 번호는 정적·동적을 가리지 않고 한 글 안에서 한 번호열을 쓰기로 사용자가 정했고, 그림을 더하거나 옮긴 뒤에는 `scripts/diagrams/renumber.py`가 SVG·YAML 파일 이름과 TikZ 소스의 표시, 한국어·영어 글의 태그를 함께 고친다.

## 값이 바뀌어도 흔들리지 않는 조작부

첫 데모를 보고 사용자가 적은 것은 네 줄이었다.

> (1) 슬라이더가 못생김 (2) 슬라이더와 오차 공식이 같은 줄에 있는데, 드래그할 때 오차 공식이 길어지면 줄바꿈이 일어나고, 그 필드는 가운데정렬이라 슬라이더가 통째로 흔들림. 이건 앞으로도 있을 일이니까 수정할 것. 줄바꿈을 디폴트로 넣는게 맞아보임. (3) 지금 n이 변하면 슬라이드바 우측 숫자도 변하는데, 그게 두 자리로 변하면 그것도 가운데정렬 흔드는 요인이 될 수 있을 것 같음. (4) 초기화 버튼은 슬라이더 옆에 놓던가 하는게 맞겠다.

공통된 원인은 가운데 정렬된 줄 안에서 길이가 변하는 요소가 다른 요소를 미는 것이다. 그래서 화면은 그림, 그 아래 readout 줄, 맨 아래 슬라이더 줄로 나뉘었다. 값 표시(readout)가 길어져도 슬라이더 줄은 움직이지 않는다. 초기화 버튼은 그림 오른쪽 위에 겹쳐 두고, 상태가 처음과 같을 때는 숨긴다. 슬라이더 옆의 숫자 칸은 처음부터 가장 긴 값의 폭으로 잡는다.

```js
    // 숫자 칸은 가장 긴 값의 폭으로 고정한다 (3 → 12 처럼 자릿수가 바뀌어도 줄이 흔들리지 않게)
    const samples = [p.min, p.max, (p.min + p.max) / 2, p.min + (p.max - p.min) / 3];
    out.style.width = `${Math.max(...samples.map((v) => formatParam(p, snap(p, v)).length)) + (p.step > 0 ? 0 : 1)}ch`;
```
{: data-filename="assets/js/interactive/core.js · 일부 발췌"}

양 끝과 중간 몇 곳의 값을 실제 표시 형식으로 찍어 보고 가장 긴 글자 수를 `ch` 단위 폭으로 준다. 숫자 칸의 글꼴은 KaTeX_Main으로 맞춰 두었는데, 이 글꼴은 숫자 폭이 모두 같아서 글자 수만으로 폭이 정해진다.

이어서 사용자는 테일러 그림에서는 오차 공식보다 범례가 낫다고 했다.

> 그리고 내 생각엔 이 그림 한정으로, 레전드를 그려주는게 좋을 것 같은데, 오차공식보다. 그니까 진한 색은 \sin x고, 연한 색은 P_n(x)잖아.

그래서 `draw` 항목에 `label`을 달면 그림 아래 범례에 견본 선과 함께 오르게 했다. 범례를 둔 데에는 이유가 하나 더 있다. 다크 모드에서는 강조색들의 명암 순서가 뒤집히므로, 캡션에 "진한 선은 …"이라고 적으면 한 테마에서만 맞는다. 범례의 이름에도 `\val{n}`처럼 값이 들어가면 같은 흔들림이 다시 생긴다. $P_9$에서 $P_{10}$으로 넘어가는 순간 범례 줄의 폭이 바뀐다.

```js
function reserveLegendWidth(model, initial, els) {
  const live = model.legend.map((e) => e.label.some((p) => typeof p !== 'string'));
  if (!live.some(Boolean)) return;
  const states = [initial];
  for (const p of model.params) states.push({ ...initial, [p.name]: p.min }, { ...initial, [p.name]: p.max });
  const texs = states.map((s) => { try { return legendTex(model, s); } catch { return null; } }).filter(Boolean);
  els.forEach(({ label }, i) => {
    if (!live[i]) return;
    const fs = parseFloat(getComputedStyle(label).fontSize);
    let w = 0;
    for (const t of texs) { tex(label, t[i]); w = Math.max(w, label.getBoundingClientRect().width); }
    if (w > 0 && fs > 0) label.style.minWidth = `${(w / fs).toFixed(3)}em`;
  });
}
```
{: data-filename="assets/js/interactive/core.js · 일부 발췌"}

값이 든 범례 항목만 골라, 처음 상태와 각 조작 값을 양 끝으로 보낸 상태들의 범례를 실제로 KaTeX로 그려 폭을 잰다. 그중 가장 넓은 폭을 `min-width`로 남기는데, 픽셀이 아니라 글자 크기에 대한 `em`으로 남겨서 화면을 확대해도 비율이 유지된다. 조작 값을 하나씩만 양 끝으로 보내므로, 두 값이 함께 움직여야 가장 길어지는 범례라면 이 측정이 최대 폭을 놓칠 수 있다.

## 동결된 옛 스펙까지 그리는 최신 엔진

이 레포에는 개정 중인 글을 과거 판본으로 빌드하는 [동결 체계](/ko/llm_workshop/revising_freeze)가 있다. 글 본문을 그 판본으로 되돌리고, 본문이 참조하는 자산 중 그 뒤로 내용이 바뀐 것은 `frozen/<sha8>/` 아래 사본으로 떠서 참조를 그쪽으로 돌린다. 동적 그림도 여기에 맞춰야 했다. 이름 하나가 두 파일을 가리키므로, 스펙과 SVG 중 하나만 바뀌어도 둘 다 사본을 뜬다. 태그가 두 파일을 같은 frozen 이름으로 찾기 때문이다. 이름에 확장자가 없다는 점에서 생기는 문제도 있다.

```python
        if bounded:
            text = re.sub(re.escape(whole) + r"(?=\s|-?%\})", lambda _m: new_ref, text)
        else:
            text = text.replace(whole, new_ref)
```
{: data-filename="scripts/ci/freeze_revising_posts.py · 일부 발췌"}

`{% raw %}{% interactive X-1{% endraw %}`를 단순 문자열 치환으로 바꾸면 `X-10`의 앞부분까지 바뀐다. 그래서 interactive 참조는 뒤에 공백이나 태그 닫힘(`%}`, `-%}`)이 오는 자리에서만 치환한다. `(?=…)`는 그 뒤를 확인만 하고 매치에는 넣지 않는 전방탐색이다.

자산은 이렇게 판본마다 고정되지만, 엔진은 사이트에 하나뿐이고 언제나 최신이다. 그래서 동결된 옛 스펙을 지금 엔진이 그릴 수 있어야 한다. README의 호환 규칙이 이것을 정한다. 모듈의 함수·그리기 종류·옵션은 더하기만 하고, 이름을 바꾸거나 빼거나 뜻을 바꾸지 않는다. 호환되지 않게 바꿔야 하면 `v: 2`를 만들고 엔진이 1과 2를 둘 다 받는다.

이 규칙을 사람의 기억에만 맡기지 않도록 CI에 검사가 들어갔다. Jekyll 빌드 뒤 `check.mjs`가 빌드된 `_site`의 HTML에서 `data-ix`를 모두 찾아, 브라우저와 같은 `engine.js`로 컴파일하고 그려 본다. 코드 블록과 인라인 코드 안은 찾기 전에 걷어 낸다. 태그 소스를 인용한 이 글의 `data-ix="#{data}"`를 그림으로 읽어 첫 배포가 멈춘 뒤에 생긴 처리다.

```js
      const spec = JSON.parse(Buffer.from(m[1], 'base64').toString('utf8'));
      const model = compileSpec(spec, await loadAll());
      const state = initialState(model);
      const out = render(model, state, makeFrame(model, 'check-'));
      // ...
      for (const p of model.params) for (const v of [p.min, p.max]) render(model, { ...state, [p.name]: v }, makeFrame(model, 'check-'));
      if (!out.scene.includes('<path')) throw new Error('초기 상태에 그려진 것이 없다');
```
{: data-filename="scripts/interactive/check.mjs · 일부 생략"}

YAML 소스가 아니라 빌드된 HTML을 읽는 데에는 두 가지 이유가 있다. Ruby가 YAML을 읽은 결과를 그대로 검사할 수 있고, 동결 판본으로 빌드된 글의 옛 스펙도 같은 길로 검사된다. 태그가 빌드 때 보지 않는 식의 문법, 정의되지 않은 이름, `import` 누락은 여기서 잡힌다. 처음 상태와 각 조작 값의 양 끝 상태를 그려 보고, 하나라도 실패하면 배포 전에 CI가 멈춘다. 다만 양 끝 사이의 어느 값에서만 터지는 식이나, 오류 없이 엉뚱한 그림을 그리는 식은 이 검사로 잡을 수 없다. 그런 것은 그림을 직접 움직여 보는 사람이 찾아야 한다.

엔진이 들어온 뒤 미적분학과 선형대수 글에 동적 그림이 여럿 붙었고, 사용자는 그림마다 무엇을 보여 주려는지 묻고 고치고 몇 개는 정적 그림으로 되돌리거나 뺐다. 엔진이 그릴 수 있는 그림이 늘어나는 것과 그 그림이 글에 필요한지는 별개의 문제였다.
