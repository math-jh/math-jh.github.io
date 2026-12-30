# 인터랙티브 그림 (`{% interactive %}`)

글 하나마다 스크립트를 짜지 않는다. 글에는 **무엇을 그릴지**를 적은 스펙(YAML)만 두고,
공용 엔진이 그 스펙을 그린다. 스펙은 `import` 로 필요한 모듈만 불러 쓴다.

```
_plugins/interactive_tag.rb             태그: 스펙을 읽어 HTML 에 싣고, 정적 그림을 함께 낸다
assets/js/interactive/
  expr.js                               수식 언어 (파서·평가기·jet) — DOM 없음
  engine.js                             스펙 컴파일·장면 렌더(SVG 문자열) — DOM 없음
  core.js                               브라우저: 모듈 로드·조작부·끌기·KaTeX readout
  modules/<이름>.js                     어휘 모듈 (plot, calculus …)
assets/images/<카테고리>/<글>-N.yml       스펙
assets/images/<카테고리>/<글>-N.svg       같은 이름의 정적 대체 그림 (스펙 옆에 둔다)
_sass/_interactive.scss                 조작부 꾸밈
scripts/interactive/test.mjs            엔진 단위 시험
scripts/interactive/mesh.mjs            음함수 곡면의 그물을 미리 계산해 space 의 mesh 글자열로 낸다
scripts/interactive/clebsch.mjs         견본 삼차곡면과 직선 27개의 스펙을 만든다
scripts/interactive/check.mjs           빌드된 _site 의 모든 스펙을 실제 엔진으로 검사 (CI)
scripts/interactive/fallback.mjs        스펙의 처음 상태로 정적 대체 그림 svg 를 뜬다
```

## 글에 넣기

```liquid
{% interactive Math/Calculus/Taylor_Theorem-1 width="23.68em" alt="sin 함수와 그 테일러 다항식 근사" %}
```

- 이름은 `<카테고리>/<글제목>-N`. 한 글의 그림은 정적·동적을 가리지 않고 한 번호열을 쓰고 N 은 한국어 글에
  나오는 순서다. 그림을 더하거나 빼거나 옮기면 `python3 scripts/diagrams/renumber.py <ko 글>`(dry-run, `--apply`)로
  다시 맞춘다 — 스펙·대체 그림·TikZ `%%FIG` 표시·ko/en 태그가 함께 바뀐다.
- 이름은 확장자 없이. 스펙 `assets/images/<이름>.yml` 과 정적 그림 `assets/images/<이름>.svg`
  **둘 다** 있어야 빌드된다. 정적 그림은 TikZ 로 따로 그리거나(`scripts/diagrams/build.sh`),
  `node scripts/interactive/fallback.mjs <이름>` 으로 스펙의 처음 상태를 그대로 뜬다(있는 그림은
  덮지 않는다 — `--force`). 뜬 그림의 글자(`text`)는 svg `<text>` 근사라 글자가 많으면 TikZ 가 낫다.
  뜬 그림에는 폭 정보가 없으니 태그에 `width` 를 준다(viewBox 폭 600 이 그 폭).
- `width`·`alt` 는 `{% diagram %}` 과 같다. 번역할 글자는 `alt` 뿐이고 스펙은 한국어·영어 글이 같이 쓴다.
- 정적 그림은 `{% diagram %}` 과 같은 길로 인라인된다(팔레트·다크 모드 동일). JS 가 없거나
  실패하면, 인쇄·RSS·미리보기에서는 이 그림이 그대로 보인다. 브라우저에서는 살아 있는 그림으로
  바뀌고, 이때는 `width` 를 상한으로 화면 폭에 맞춰 줄어든다.
- 출력은 한 줄이고 스펙은 base64 로 실려서, 목록·인용(`>`)·`:::` 상자 안에서도 깨지지 않는다.

## 인쇄본의 QR 과 `/fig`

인쇄하면 그림마다 오른쪽 아래에 QR 이 찍히고, 찍으면 그 그림만 있는 페이지가 열린다.

```
https://math-jh.com/fig?Math/Calculus/Taylor_Theorem-1@048643786b     이름 @ 인쇄한 판본의 커밋
```

- 만드는 쪽은 `_plugins/figure_page.rb`(QR 과 `assets/data/fig/<이름>.json`)와 `_plugins/qr_png.rb`, 여는 쪽은
  `_pages/common/fig.html`·`assets/js/custom/Fig_page.js`, 꾸밈은 `_sass/_figure-qr.scss`.
- 페이지는 지금 사이트의 그림을 보이고, 그 커밋의 스펙과 달라졌으면 알리고 인쇄한 때의 것으로 가는 링크를 단다.
  지금은 없는 이름이면 그 커밋의 스펙을 GitHub 에서 받아 그린다.
- 스펙이 HEAD 와 다르면(dev 에서 고치는 중) SHA 없이 이름만 찍힌다. 개정 중인 글은 동결된 판본의 SHA 가 찍힌다.
- **종이는 고칠 수 없다.** `/fig` 주소의 꼴, 스펙의 자리(`assets/images/<이름>.yml`), 저장소 이름을 바꾸거나
  히스토리를 다시 쓰면 이미 인쇄된 QR 의 옛 판본 찾기가 끊긴다. 엔진이 옛 스펙을 계속 읽어야 하는 까닭에도
  이것이 더해진다(아래 호환 규칙).

## 스펙 v1

```yaml
v: 1
import: [plot, calculus]
view:
  x: [-7, 7]          # 수학 좌표 범위
  y: [-2.5, 2.5]
  aspect: 1           # (선택) y 한 칸 / x 한 칸 길이 비. 기본 1 = 같은 축척
params:               # 독자가 바꾸는 상태. 이름이 곧 식에서 쓰는 변수
  n: { slider: [0, 15], step: 1, value: 3 }
  a: { drag: x-axis, range: [-6, 6], step: 0.01, value: 0, y: f(a), knob: dot }   # 곡선 위 점을 좌우로 끈다
let:                  # 이름 붙인 정의. 위에서부터, 앞의 이름만 쓸 수 있다
  f: sin(x)                                      # x 를 쓰면 x 의 함수 → f(pi) 로 부른다
  P: sum(k, 0, n, D(f, k)(a) / k! * (x - a)^k)
draw:                 # 위에서부터 그리는 층
  - graph: f
    style: accent
    label: '\sin x'   # (선택) 그림 아래 범례에 견본과 함께
  - graph: P
    style: accent2
    label: 'P_{\val{n}}(x)'   # \val 이 든 이름은 가장 긴 값의 폭을 미리 잡아 범례가 흔들리지 않는다
# readout: '\lvert f(\pi) - P_{\val{n}}(\pi)\rvert = \val{abs(f(pi) - P(pi))}'   # (선택) 값 표시 줄
```

| 키 | 뜻 |
|---|---|
| `v` | 스펙 형식 버전. 지금 1 |
| `import` | 쓰는 모듈. 모듈의 함수·그리기 종류는 import 해야 보인다 |
| `view` | `x`, `y`: `[최소, 최대]`. `aspect`: 양수. `axes`: `xy`(기본) · `x` · `y` · `none` — 그릴 축 |
| `params` | 아래 표. 상태는 모두 수 하나씩이다(평면 위 점은 이름 둘) |
| `let` | `이름: 식` — 자유변수 `x` 를 쓰면 x 의 함수. `이름(a, b): 식` — 인자를 밝힌 함수(매개곡선 `r(t)`, 두 변수 함수 `F(u, v)`) |
| `draw` | 항목마다 그리기 종류 하나 + 공통 키(아래) + 종류별 옵션 |
| `readout` | 문자열 또는 목록. KaTeX 원문 안의 `\val{식}`·`\val[자릿수]{식}` 이 값으로 바뀐다 (기본 유효숫자 4). `\val[π]{식}` 은 π 의 배수로 쓴다 (0.31π) |

조작(params):

| 종류 | 형식 | 식에서의 값 |
|---|---|---|
| 슬라이더 | `n: { slider: [최소, 최대], step, value, label, play, unit }` — `label` 은 조작부에 보일 이름(KaTeX). 없으면 이름 그대로, 그리스 문자 이름(`epsilon`, `theta` …)은 그 글자로. `play: 수` 를 주면 슬라이더 앞에 재생 단추가 붙고, 누르면 값이 1 초에 그만큼씩 늘다가 범위 끝에서 멈춘다. `unit: '°'` 는 숫자 뒤에 붙는 글자. `unit: 'π'` 는 값을 π 의 배수로 보인다(0.31π, 정수배는 0 · π · 2π) — 값 자체는 라디안이고, `step: 'pi / 100'` 처럼 칸도 π 로 나눈다 | 수 |
| x 축 끌기 | `a: { drag: x-axis, range, step, value, y: 식, knob }` — `y` 는 손잡이 높이(기본 0, `f(a)` 면 곡선 위 점), `knob: diamond \| dot` (기본 diamond), `size` (손잡이 반지름, viewBox 단위 — 기본 diamond 8 · dot 5. 넓게 놓인 그림에서 줄인다. 아래 두 끌기도 같다) | 수 |
| 곡선 끌기 | `s: { drag: curve, at: [x(s), y(s)], range: [처음, 끝], step, value, knob }` — 곡선 위 점을 끌면 가장 가까운 매개변수 값 (원 위 점, 세로선 `[c, s]` 위 점 등). knob 기본 dot | 매개변수 |
| 평면 끌기 | `'(u, v)': { drag: plane, value: [u, v], range: [[u 범위], [v 범위]], step, knob, pick }` — 범위 기본은 보이는 영역. `pick: click` 이면 범위 안의 빈 곳을 눌러도 점이 그리로 간다 | 이름 둘 |
| 돌리기 (`space`) | `'(az, el)': { orbit: [az, el] }` — 그림의 빈 곳을 끌어 돌린다(손가락은 그림을 한 번 톡 눌러 켠 뒤에. 켜기 전과 바깥을 누른 뒤에는 스크롤). 값은 처음 각도(도). 아래 「3차원」 | 이름 둘 (도) |
| 고르기 | `r: { choice: [이름, …], value: 이름, label }` — 조작부의 단추 묶음. 이름은 글자 그대로, `$…$` 안은 수식. `label`(KaTeX)은 묶음 앞에 붙는 이름 | 고른 번호 (0 부터) |

재생은 처음 상태이거나 고르기를 바꾼 뒤이면 범위의 처음부터, 멈췄다 다시 누르거나 슬라이더를 옮긴 뒤이면 그 자리부터다.
`step` 이 촘촘하면(`play` 가 `step` 의 10 배 이상) 재생 중에는 값을 반올림하지 않아 이어서 움직이고, 아니면 `step` 칸대로 넘어간다.

`range`·`slider`·`step`·`value` 에는 상수식을 써도 된다(`'2*pi'`). `step: 0` 은 연속.
조작부 배치: 슬라이더와 고르기는 그림 아래 한 줄(넘치면 줄바꿈, `row: new` 를 준 것부터는 새 줄), 끌기 손잡이는 그림 위에.
손잡이는 키보드로도 움직인다(화살표 한 칸 = step, Shift 는 10 칸, 평면 점은 ←→ 가 u · ↑↓ 가 v).

draw 항목의 공통 키:

| 키 | 뜻 |
|---|---|
| `style` | `ink` `muted` `accent` `accent2` `accent3` (+ 종류별 추가 — `point` 의 `hole`) |
| `stroke` | 선 모양 `solid` · `dashed` · `dotted` · `none` (선 없음 — `polygon` 을 테 없이 칠만 할 때. 각의 음영은 꼭짓점과 호의 점들로 된 부채꼴 `polygon` 에 이것을 준다) |
| `label` | (선택) KaTeX. 달린 항목만 그림 아래 범례에 견본과 함께 오른다. `\val{식}` 가능 |
| `for` | `[k, 처음, 끝]` — 항목을 정수 k 마다 되풀이한다. 겹으로는 `[[i, 0, n], [j, 0, i]]` (안쪽 범위는 바깥 변수를 써도 된다). 한 번 그릴 때 5000 번까지 |
| `if` | 식 — 0 이면 그리지 않는다. `for` 와 함께면 k 마다 따진다 (`if: 'gcd(k, n) == 1'`) |
| `clip` | `[[x 최소, 최대], [y 최소, 최대]]` (상수식) — 이 항목을 그 직사각형 안에서만 그린다 |

두 판을 한 그림에 나란히(z 평면과 w 평면, 다각형과 fan 등): 보이는 영역을 넓게 잡고 `view.axes: none`,
판마다 `arrow` 로 축을 그리고, `let` 에 판 옮기기(`L(q): 'q - 2.2'`)를 두어 각 항목을 `clip` 으로 제 판에 가둔다.
`assets/images/_demo/complex.yml` 이 예다. 그림 속 글자(`text`)는 clip 을 받지 않는다(그림 밖 글자는 숨는다).

`style` 은 색이 아니라 의미다. 실제 색은 다이어그램 팔레트(`_sass/_diagram-colors.scss`)가 정한다.
readout·label 에는 수식만 쓴다(한국어 문장 금지 — 두 언어가 스펙을 공유한다). 절댓값은 `\lvert\rvert`.
범례는 색을 말로 적지 않기 위해 있다: 라이트/다크에서 accent 들의 명암 순서가 뒤집히므로(다크 램프),
"진한 선은 …" 같은 캡션은 한 테마에서만 맞는다.

화면 배치: 그림(오른쪽 위에 초기화 버튼, 바로 아래 범례) → readout 줄(한 줄에 하나) → 슬라이더 줄.
값에 따라 길이가 바뀌는 것(readout·숫자)이 다른 요소를 밀지 않게 줄을 나눈 것이다.

### 수식 문법

- `+ - * / ^`, 괄호, 함수 호출 `f(x)`, 부른 결과 다시 부르기 `D(f, k)(a)`, 계승 `k!`.
- `-x^2 = -(x^2)`, `^` 는 오른쪽 결합, `0^0 = 1`.
- **암묵적 곱셈 없음**: `2x`, `2(x+1)`, `sin x` 는 오류. `2*x`, `sin(x)`.
- 비교 `< > <= >= == !=` 는 참 1, 거짓 0 (한 식에 하나 — `a < b < c` 는 오류). 산술보다 나중에 묶인다.
- `if(조건, 참일 때, 거짓일 때)` — 고르지 않은 쪽은 계산하지 않는다(`if(x > 0, log(x), 0)`).
- 기본 함수: `sin cos tan asin acos atan sinh cosh tanh exp log sqrt abs min max`,
  `floor ceil round sign mod(a, b) atan2(y, x) choose(n, k) gcd(a, b)`, 상수 `pi e inf`.
  계단 함수(`floor`, 비교 등)의 도함수는 0 으로 친다.
- YAML 흐름 목록(`[…]`) 안에서 쉼표가 든 식은 따옴표로 감쌀 것: `point: [a, 'D(f, 1)(a)']`.
  `yes`·`no`·`on`·`off` 처럼 YAML 1.1 이 불리언으로 읽는 값은 태그가 빌드 오류로 막는다.

## 모듈

| 모듈 | 내보내는 것 |
|---|---|
| `plot` | 그리기 `graph` · `curve` · `path` · `point` · `implicit` · `fill` (아래) |
| `geom` | 그리기 `segment` · `line` · `ray` · `arrow` · `polygon` · `circle` · `angle` · `text` (아래) |
| `complex` | 상수 `i`, 함수 `re` `im` `arg` `conj` `cis(t)`. import 하면 산술·`^`·`exp` `log` `sqrt` `sin` `cos` `tan` `abs` 가 복소수를 받는다(분지는 주치, $\operatorname{Arg} \in (-\pi, \pi]$, 정수 지수는 거듭 곱). 점 자리를 `[x, y]` 대신 복소수 식 하나로 쓸 수 있다(`point: 'z^2'`, `curve: 'exp(i*t)'`, `segment: [0, z]`, 곡선 끌기 `at: 'cis(s)'`). `\val` 은 `a + bi` 로 쓴다. 미분(`D`)과는 섞지 않는다. import 하면 `i` 를 다른 이름으로 쓸 수 없다 |
| `calculus` | 함수 `D(f, k)` — k 계 도함수(잘린 멱급수로 정확히), `sum` · `prod` · `maxof` · `minof` `(k, 처음, 끝, 식)` — 유한 모음, `iterate(f, n, x0)` — n 번 합성, `root(f, a, b)` — [a, b] 의 근(부호가 바뀌는 첫 자리), `integrate(f, a, b)` — 정적분(Simpson 400 칸). 그리기 `riemann` |
| `space` | 조작 `orbit`, 그리기 `surface` · `implicit3` · `curve3` · `segment3` · `arrow3` · `point3` · `text3` (아래 「3차원」) |

그리기 종류. 점은 `[x 식, y 식]`, 점 목록은 `[[x, y], …]` 이다.

| 종류 | 형식 |
|---|---|
| `graph` | `graph: 식 또는 함수` — y = f(x) |
| `curve` | `curve: [x(t), y(t)]`, `over: [t, 처음, 끝]` — 매개곡선 (`samples` 기본 400). 이웃 표본이 화면 반 넘게 뛰면 끊는다(분지 절단·점근선) |
| `path` | `path: [[x, y], …]` 또는 `path: [x(k), y(k)]` + `over: [k, 처음, 끝]` (k 정수) — 꺾은선 (점열 잇기·cobweb) |
| `point` | `point: [x, y]`, `size` (반지름, viewBox 단위, 기본 4.5), style `hole` 은 속 빈 점. 점열은 `for` 와 함께 |
| `implicit` | `implicit: F(x, y)` — 곡선 F = 0. `levels: [c, …]` 면 등위선 F = c 들, `grid` (가로 칸 수, 기본 160) |
| `fill` | `fill: [아래, 위]` — x 의 두 식 사이를 옅게. `from` · `to` 로 x 범위. ε 띠는 `[L - eps, L + eps]`, 세로 δ 띠는 `['-inf', 'inf']` + `from` · `to` |
| `riemann` | `riemann: f`, `n`, `from`, `to`, `rule` — 직사각형. rule 은 `left` `right` `mid`(기본) `lower` `upper` 또는 0–4 의 수가 되는 식(고르기 번호를 그대로 넣을 때 — 고르기 순서를 이 순서에 맞춘다) |
| `segment` · `line` · `ray` · `arrow` | `[[x1, y1], [x2, y2]]` — 선분, 두 점을 지나는 직선, P 에서 Q 쪽 반직선, 끝에 화살촉. `segment` 는 `width` (화면 픽셀, 기본 1.4 — 축 위 구간을 굵게) |
| `polygon` | 점 목록 또는 `[x(k), y(k)]` + `over` — 옅게 칠하고 테. `opacity` (기본 0.16, 0 이면 테만) |
| `circle` | `circle: [중심 x, 중심 y]`, `r: 식` (좌표 단위), `opacity` (기본 0) |
| `angle` | `angle: [[A], [O], [B]]` — O 에서 OA 부터 OB 까지 반시계 호. `size` (화면 반지름, 기본 16) |
| `text` | `text: 'TeX'` (`\val` 가능), `at: [x, y]`, `pos: above · below · left · right · above left …` (기본 center). 그림 위에 KaTeX 로 겹친다. 색은 style |

그림 속 글자(`text`)도 readout 처럼 수식만 쓴다 — 스펙은 두 언어가 같이 쓴다.

### 3차원 (`space`)

```yaml
import: [space]
view: { x: [-1.7, 1.7], y: [-1.45, 1.45], axes: none }   # 화면의 범위. 좌표의 단위와 같다
params:
  '(az, el)': { orbit: [20, 18] }
draw:
  - surface: ['cos(u)', 'sin(u)', w]
    over: [[u, 0, 2 * pi], [w, -1, 1]]
  - segment3: [[1, 0, -1], [1, 0, 1]]
```

| 종류 | 형식 |
|---|---|
| `surface` | `[x(u, v), y(u, v), z(u, v)]` + `over: [[u, 처음, 끝], [v, 처음, 끝]]`, `grid: [u 칸, v 칸]` (기본 `[48, 16]`). 이음매와 극의 겹치는 점은 하나로 모은다. `opacity: 0.2` 를 주면 반투명한 면이 된다: 다른 것을 가리지 않고, 불투명한 면 뒤로 간 쪽은 더 옅으며, 명암과 테두리가 없고 `style` 은 선과 같다. 다른 면을 뚫고 지나가는 평면에 쓴다(만나는 자리가 매끈하다. 테두리는 `segment3` 으로) |
| `implicit3` | `implicit3: 'F(x, y, z)'`, `ball: R`, `grid: n` (공의 지름을 나누는 칸 수) — 곡면 F = 0 을 원점 중심의 공으로 자른 것. 손으로는 이 세 줄만 적고 `node scripts/interactive/mesh.mjs <이름>` 으로 좌표(`data` 줄)를 채운다. 식을 고치면 다시 돌린다(`test.mjs` 가 어긋난 것을 잡는다). F 에는 `let` 의 이름을 쓸 수 없다 |
| `curve3` | `[x(t), y(t), z(t)]` + `over`, `samples` (기본 96) |
| `segment3` | `[[x, y, z], [x, y, z]]` 또는 그런 쌍의 목록 |
| `arrow3` | `segment3` 과 같고 끝점에 화살촉(뒤가 파인 꼴)이 붙는다. `gap` 은 받지 않지만, 다른 선에 `gap` 이 있으면 그 선들과 앞뒤를 따진다 |
| `point3` | `[x, y, z]`, `size` |
| `text3` | KaTeX, `at: [x, y, z]`, `pos`. 가려지지 않는다 |

- 공통 옵션 `shift: [오른쪽, 위]` 는 항목을 화면에서 옮긴다(두 물체를 나란히 두고 함께 돌릴 때). 곡선과 선분은
  `width`, `hidden: none`(곡면에 가려진 부분을 그리지 않는다. 기본은 옅은 실선), `gap: 2.5`(뒤로 지나는 선을 이 선 둘레에서
  끊는다. 매듭이나 얽힌 원처럼 곡면이 없는 그림에 쓴다. 서로 지나는 선 모두에 주어야 앞뒤가 맞는다)를 받는다. `clip` 은 쓸 수 없다.
- 곡면의 `style` 은 `accent` · `accent2` 이고, 옆으로 누운 자리일수록 진하다. 빛의 방향은 없다.
  뒤로 간 경계는 옅은 실선으로 남고, 뒤로 간 윤곽(접히는 자리)은 그리지 않는다.
- 정사영이다. az 는 z 축 둘레의 회전(-180–180), el 은 내려다보는 각(-90–90)이고 `view.aspect` 는 1 이어야 한다.
  어떤 각도에서도 잘리지 않게 view 는 원점에서 가장 먼 점의 거리만큼 잡는다.
- 가려졌는지 따질 때 봐주는 깊이 차는 그림마다 정할 수 있다: `'(az, el)': { orbit: [az, el], tolerance: 0.001 }`(그림 폭에 대한 비, 0.0005 ~ 0.02, 기본 0.004. 작을수록 판정 칸도 촘촘하다). 면 바로 안쪽을 지나는 선이 밖에 있는 것처럼 진하게 나오면 줄이고, 면 위의 선이 군데군데 옅게 끊기면 키운다.
- 좌표는 다른 조작 값이 바뀔 때만 다시 계산한다. 그래서 좌표 식에는 orbit 의 두 값을 쓰지 않는다(`text3` 의 `\val` 에는 된다).
- 3차원 항목은 2차원 항목 위에 함께 그려진다. 곡면끼리 뚫고 지나가는 자리는 삼각형 크기만큼 거칠다.
- `implicit3` 의 `data` 는 별도 파일로 빼지 않는다. `/fig` 와 동결본이 스펙 yml 하나만 보고 그리기 때문이다.
- 글자열은 `꼭짓점 수 반지름 글자들` 이고 수 하나가 base64 글자 둘(12 비트)이다. 꼭짓점은 4095 개까지. 이 형식도 아래 호환 규칙을 따른다.

모듈 파일은 `export default { functions, draw }` 이다. 필요하면 `params`(조작 종류) · `finish(ctx, shared)`(항목을 다 그린 뒤 한 번,
SVG 문자열) · `mount({ model, state, set, … })`(브라우저에서 조작을 붙인다)를 더한다. `space.js` 가 예다.

```js
functions: {
  이름: { arity, call(args) },                          // 인자를 평가해서 받는다
  이름: { special: true, compile(argNodes, scope, api) } // 식 그대로 받는다 (sum 처럼 변수를 묶을 때)
},
draw: {
  종류: { options: [추가 키], styles: [추가 style], compile(item, api) → (ctx) => SVG 문자열,
          swatch(item, {W, h}) → 범례 견본 SVG 조각 (선택. 없으면 style 색의 짧은 선) }
}
```

`compile` 이 받는 `api`: `expr(식, 하위이름, 자유변수, 묶음변수)`, `point([x, y])`, `points(목록, over)`,
`range([t, 처음, 끝])`, `template(TeX)`, `shared`(그림마다 하나, `shared.params` 는 조작 값 목록), `dash`(stroke 속성 조각), `fail(메시지)`. `for` 의 변수는
engine 이 알아서 묶어 주므로 모듈은 신경 쓰지 않는다. `ctx` 는 `{ env, sx, sy, W, H, view, color, fill, r2, labels }`
— 그림 속 글자는 `ctx.labels` 에 `{ x, y, tex, pos, style }` 를 넣는다.

- 산술(`ops`)은 수와 jet 을 가리지 않으므로, 수식으로 정의된 함수는 저절로 `D` 로 미분된다.
- 그리기는 SVG 문자열을 돌려준다(DOM 금지 — node 검사기가 같은 코드를 돌린다). 색은 `ctx.color(style)`
  처럼 팔레트의 속성 색만 쓴다. 선 굵기는 `vector-effect='non-scaling-stroke'` 로 화면 픽셀 기준.
- 새 모듈은 `modules/<이름>.js` 를 만들고 이 표에 한 줄 더한다. 태그가 파일 존재를 확인한다.

## 호환 규칙 (중요)

개정 중인 글은 CI 가 과거 판본으로 빌드하고(`scripts/ci/freeze_revising_posts.py`), 그때 내용이
달라진 스펙·정적 그림은 `frozen/<sha8>/` 사본으로 고정된다. 하지만 **엔진은 언제나 최신 하나**다.
그래서:

- 모듈의 함수·그리기 종류·옵션은 **더하기만** 한다. 이름을 바꾸거나 빼거나 뜻을 바꾸면 동결된 옛
  스펙이 조용히 깨진다 — CI 의 `check.mjs` 가 빌드된 HTML(동결본 포함)을 다시 컴파일하므로 배포 전에
  걸린다.
- 문법이나 의미를 호환되지 않게 바꿔야 하면 `v: 2` 를 만들고 엔진이 1 과 2 를 둘 다 받는다.

## 시험

```bash
node scripts/interactive/test.mjs           # 엔진 단위 시험
node scripts/interactive/check.mjs          # dev 서버 _site 의 모든 그림
```

dev 서버 전용 시험장: `/ko/interactive-demo/` (`_pages/ko/interactive-demo.md`, `published: false`) —
문단·목록·인용 안의 그림, 그리고 어휘별 기능 시험 그림(`assets/images/_demo/`, 정적 그림은
`assets/images/_demo/`, 밑줄 폴더라 사이트에 복사되지 않는다). `:::` 상자는 글(`_posts`)에서만
처리되므로 거기서는 안 보인다. 3차원 견본은 `/ko/interactive-space/` (`_pages/ko/interactive-space.md`).
