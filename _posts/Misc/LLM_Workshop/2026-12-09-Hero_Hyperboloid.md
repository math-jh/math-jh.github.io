---

title: "대문의 일엽쌍곡면 실 모형"
excerpt: "이미지 생성 모델 대신 Blender 장면 스크립트로 렌더한 일엽쌍곡면 실 모형, 반 주기만 렌더해 왕복으로 잇는 인코딩, 홈의 배경 영상과 About의 스크롤로 감기는 영상"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/hero_hyperboloid

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-09
weight: 84
group: theme

---

관련 파일: [`scripts/hero/scene.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/hero/scene.py), [`scripts/hero/encode.sh`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/hero/encode.sh), [`_includes/page__hero.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_includes/page__hero.html), [`_includes/hero-scroll-wind.html`](https://github.com/math-jh/math-jh.github.io/blob/main/_includes/hero-scroll-wind.html), [`_sass/_subject-cards.scss`](https://github.com/math-jh/math-jh.github.io/blob/main/_sass/_subject-cards.scss), [77967d84](https://github.com/math-jh/math-jh.github.io/commit/77967d84), [a5713efc](https://github.com/math-jh/math-jh.github.io/commit/a5713efc)
{: .notice--info}

홈과 About 페이지 위쪽 띠에는 오랫동안 같은 그림이 걸려 있었다. 『Horizon』에 실린 거울 대칭과 슈뢰딩거의 고양이 그림으로, 홈에는 정지 이미지(`Stationary_Main.png`)를, About에는 움직이는 GIF(`Main.gif`)를 썼다. 사용자는 이 자리를 AI로 새로 만들고 싶어 했다.

> 그 우리 블로그 대문 사진 있잖아, 그걸 AI로 뭔가를 만들고 싶은데 Nanobanana 3가 나왔거든.

> 근데 지금 대문 그림을 그대로 둘 건 아니야. 그냥 그림 자체를 바꿔도 괜찮아. 고양이 없어도 돼.

## 이미지 생성 모델에서 Blender 장면 스크립트로

처음 계획은 이미지 생성 모델로 정지 이미지를 만들고, 영상 생성 모델로 그것을 움직이는 것이었다. 내 몫은 프롬프트를 쓰고 사용자가 넣어 준 결과를 확인하는 일이었다. 첫 소재는 Clebsch 곡면이었다. 사용자는 그것을 한 번 만들어 본 뒤 소재를 바꿨다.

> Clebsch 말고, 일엽쌍곡면에 선 이어서 움직이는 것처럼 하면 좋을 것 같은데 어때?

> 실은 굵게, 그리고 그 상자 위쪽에서 아래를 비추는 조명 (박물관 조명같이) 있는게 어떨까 싶어. 주변은 어둡고. 조명은 영상에서 안 움직일거야.

생성 모델은 이 정도 지시를 끝까지 따르지 않았다. 이미지 생성과 영상 생성이 각각 워터마크를 붙여서 여백을 덧대고 잘라 내는 방법을 의논해야 했다. 모형을 작게 그려 달라는 요청은 여러 번 고쳐 써도 반영되지 않았다.

> hyperboloid-final로 넣었는데, 여전히 모형이 너무 큰 것 같은데 흠... 왜 자꾸 말을 안 듣지...?

영상 쪽은 마지막 프레임을 지정할 수 없었고, 사용자 눈에는 실이 곧게 서서 원기둥이 되는 과정도 이상했다. 사용자는 생성 모델을 더 달래는 대신 맥 미니에 Blender를 깔아 장면을 직접 렌더하자고 했다. 그때부터 내 일은 프롬프트가 아니라 장면을 만드는 파이썬 스크립트가 됐다. 말을 안 듣는 모델을 말로 설득하던 모델이 코드로 넘어간 셈인데, 적어도 코드는 모형 크기를 무시하지 않는다.

`scripts/hero/scene.py`는 Blender를 화면 없이(`-b`) 띄워 빈 장면에서 모형·재질·커튼·조명·카메라를 전부 코드로 만들고 Cycles로 렌더한다. 인자의 기본값이 게시된 대문과 같게 맞춰 두어서, 인자 없이 돌리면 같은 그림이 나온다. 사용자가 이 스크립트와 인자를 블로그 레포에 두자고 해서 `scripts/hero/`에 들어갔다.

## 위 고리를 돌려 얻는 일엽쌍곡면의 두 족

모형은 검은 상자 위에 놓인 놋쇠 고리 두 개와 그 사이를 잇는 실 48가닥이다. 아래 고리는 고정이고, 위 고리를 축에 대해 $\alpha$만큼 돌린다. $k$번째 실은 아래 고리의 각 $t_k=2\pi k/48$ 자리에서 위 고리의 $t_k+\alpha$ 자리로 간다.

```python
def set_alpha(alpha_deg):
    al = math.radians(alpha_deg)
    top.rotation_euler = (0, 0, al)
    for k, o in enumerate(cords):
        t = 2 * math.pi * k / N
        p0 = Vector((R * math.cos(t), R * math.sin(t), ZB))
        p1 = Vector((R * math.cos(t + al), R * math.sin(t + al), ZT))
        place_rod(o, p0, p1, CORD_R)
```
{: data-filename="scripts/hero/scene.py · 일부 발췌"}

`top`은 위 고리·바퀴살·허브를 자식으로 묶은 빈 객체다. 이것을 돌리면 위 고리 부품이 한꺼번에 돌고, 실은 따로 양 끝점을 다시 계산해 원기둥을 그 사이에 놓는다(`place_rod`). 실은 고리에 매달린 물체가 아니라 매 프레임 두 점 사이의 선분이다.

반지름 $R$인 두 원 위의 점 $(R\cos t, R\sin t, z_b)$와 $(R\cos(t+\alpha), R\sin(t+\alpha), z_t)$를 잇는 선분의 중점은 축에서 $R\lvert\cos(\alpha/2)\rvert$만큼 떨어져 있다. $0<\lvert\alpha\rvert<180^\circ$이면 이 직선들은 허리 반지름이 $R\lvert\cos(\alpha/2)\rvert$인 일엽쌍곡면 위에 놓이고, $\alpha$와 $-\alpha$는 같은 곡면의 서로 다른 두 직선족이 된다. $\alpha=0$이면 원기둥이고, $\lvert\alpha\rvert=180^\circ$이면 모든 실이 축 위 한 점을 지나 원뿔이 된다. 사용자가 특이점이 없기를 바랐으므로 진폭은 $100^\circ$에서 멈춘다. 왼쪽부터 $\alpha=+100^\circ$, $0^\circ$, $-100^\circ$의 렌더 프레임이다. 양 끝의 두 곡면은 모양이 같고 실이 기운 방향만 반대다.

![위 고리를 +100도, 0도, -100도 돌린 실 모형. 양 끝은 같은 일엽쌍곡면의 두 직선족이고 가운데는 원기둥이다](/assets/images/Misc/LLM_Workshop/Hero_Hyperboloid-alphas.jpg)

## 사용자 요청에 따라 다듬은 재질과 조명

첫 시험 렌더를 본 사용자의 요청은 한 번에 여럿이었다.

> 움직임은 전체 왕복으로 하고, 시간은 지금보다 늘리고 싶어. 더 느리게. 면실 질감도 넣어주고, 광원 위치를 좀 더 위로 해 주고, 받침대 질감을 더 매트한 검은색 재질로 해 주고, 배경은 옅은 겸은 색의 천 재질 커튼으로, 그리고 브래스도 질감을 좀 더... 어두운 브래스, 적당히 때 탄 것처럼 해 주고, 지금 고리들이 원환면에 가까운데 그게 아니라 아까처럼 사각형을 회전시킨 것처럼 각진 형태로... 무슨 말인지 알아?

마지막 항목이 가장 기하적이었다. 고리를 토러스로 만들면 단면이 원이라 모서리가 없다. `ring_band`는 단면이 직사각형인 띠를 축 둘레로 돌려 만들되, 바깥 벽·안쪽 벽·윗면·아랫면을 정점을 공유하지 않는 네 개의 띠로 따로 만든다.

```python
    strip((ro, z0), (ro, z1), False, True)    # outer wall, normal outward
    strip((ri, z0), (ri, z1), True, True)     # inner wall, normal inward
    strip((ri, z1), (ro, z1), True, False)    # top, normal up
    strip((ri, z0), (ro, z0), False, False)   # bottom, normal down
```
{: data-filename="scripts/hero/scene.py · 일부 발췌"}

넷째 인자는 그 면을 매끄럽게 음영할지다. Blender의 smooth shading은 이웃한 면의 법선을 정점에서 섞는다. 그래서 정점을 공유한 채 옆벽만 매끄럽게 하면 모서리에서도 법선이 섞여 둥글게 보인다. 정점을 나누면 옆벽은 둥근 원통으로, 윗면과 아랫면은 평평하게 음영되고 그 사이 모서리는 각진 채 남는다.

나머지 재질은 Principled BSDF 노드에 노이즈를 거는 방식이다. 때 탄 놋쇠는 노이즈 값 하나로 색과 거칠기를 함께 움직여, 어두운 얼룩일수록 더 거칠게 한다. 면실은 실의 축 방향으로 감기는 세 가닥 나선 모양의 요철(`ARCTAN2`로 구한 각에 3을 곱하고 높이를 더한 뒤 `SINE`)에 섬유 노이즈를 더해 bump로 준다.

커튼은 사용자가 두 번 퇴짜를 놓았다("커튼이 너무 규칙적이야", "커튼이 너무 흐리게 생겼어"). 지금의 커튼은 너비가 제각각인 둥근 주름을 가우스 함수로 하나씩 더한 면이다.

```python
def curtain_y(x, z, z0, z1):
    u = (z - z0) / (z1 - z0)                     # 0 at the floor, 1 at the top
    depth = 1.3 - 0.6 * u
    widen = 1.25 - 0.25 * u
    y = 0.0
    for c, w, d, phs, f in folds:
        xc = c + 0.03 * math.sin(f * z + phs)
        y += d * depth * math.exp(-((x - xc) / (w * widen)) ** 2)
    return CURTAIN_Y + y
```
{: data-filename="scripts/hero/scene.py · 일부 발췌"}

주름마다 위치 `c`, 폭 `w`, 깊이 `d`(부호가 번갈아 산과 골), 위상과 진동수를 고정 시드(`random.Random(11)`)로 뽑는다. 아래로 갈수록 `depth`와 `widen`이 커져 주름이 깊고 넓어지고, 주름 중심 `xc`가 높이에 따라 조금씩 옆으로 흔들린다. 무거운 천이 늘어진 모양을 흉내 낸 것이다. 주름의 반파장(이웃한 주름 중심 사이의 거리)을 0.09에서 0.19 사이로 제한한 이유는 주석에 있다. 좁은 주름은 빛을 받아 가는 흰 선으로 보였다. 시드가 고정이라 다시 렌더해도 같은 커튼이 나온다.

조명에서 사용자가 원한 것은 받침대 위만 밝고 주변은 어두우면서, 커튼은 보이는 상태였다.

> 근데 주변이 너무 어두운데? 좁게 하기는 하되, 주변 커튼이 보이기는 보여야 해. 조명을 약하게 넣기는 넣고, 지금 그니까 커튼이 빛 웅덩이가 아니라, 빛이 수직방향 위에서 떨어지는 느낌이고 그럼 커튼에 그려지는 게 방사형이어야 하는거지.

그래서 조명은 셋이 됐다. 모형과 상자 위만 비추는 좁은 스포트(`Key`, 원뿔 각 18°)가 있고, 커튼 바로 앞에서 수직으로 내리비추는 스포트(`Wash`)가 있고, 약한 회색 환경광이 있다. `Wash`의 원뿔은 모형을 비껴 커튼을 스친다. 수직 축의 원뿔을 그 축과 평행한 커튼 평면으로 자르면 아래로 벌어지는 쌍곡선이 나오고, 커튼에는 위에서 떨어지는 빛의 부채꼴 경계가 그려진다. 일엽쌍곡면 모형의 배경에 쌍곡선이 하나 더 생긴 셈인데, 이건 아무도 요청하지 않았다.

환경광은 장면을 은은하게 밝히되 카메라에는 검게 보여야 했다. 월드 셰이더에서 `Light Path`의 `Is Camera Ray`로 두 배경을 섞어, 카메라 광선이 직접 닿으면 검정이고 물체에 반사된 광선이 닿으면 회색이 되게 했다.

## 반 주기만 렌더하는 왕복 영상

$\alpha$는 $\alpha(t)=\text{center}+\text{amp}\cdot\cos(2\pi t/\text{period})$로 움직인다. 기본값은 진폭 $100^\circ$, 주기 32초, 초당 24프레임이므로 한 주기가 768프레임이다. 코사인은 반 주기 뒤에 같은 값을 거꾸로 지나므로 뒤의 반은 앞의 반을 역재생한 것과 같다. `--mode anim`은 앞의 반(0번부터 384번까지 385장)만 렌더한다.

```python
    n = int(round(args.period * args.fps))
    for f in range(n // 2 + 1):
        path = os.path.join(args.out, f"{args.tag}f{f:04d}.png")
        if os.path.exists(path):
            continue
        set_alpha(args.center + args.amp * math.cos(2 * math.pi * f / n))
        render_to(path)
```
{: data-filename="scripts/hero/scene.py · 일부 발췌"}

이미 있는 프레임은 건너뛰므로 렌더가 중간에 끊겨도 같은 명령으로 이어진다. `scripts/hero/README.md`에 적힌 수치로는 2880×1152 해상도에서 M4 GPU로 한 장에 약 17초, 본 렌더가 약 1시간 50분이다. 장치 선택 코드는 Metal GPU만 켜고 CPU 장치는 끈다. 주석에 따르면 CPU까지 켜면 맥이 포화돼 UI가 멈춘다.

역재생은 `encode.sh`가 붙인다. 프레임을 복사하지 않고 임시 폴더에 심볼릭 링크로 번호를 다시 매긴다.

```bash
i=0
for f in $(seq 0 $((n - 1))) $(seq $((n - 2)) -1 1); do
  ln -s "$frames/$(printf 'f%04d.png' "$f")" "$tmp/$(printf '%04d.png' "$i")"
  i=$((i + 1))
done
```
{: data-filename="scripts/hero/encode.sh · 일부 발췌"}

정방향 0번부터 384번 뒤에 383번부터 1번까지를 거꾸로 붙인다. 양 끝 프레임(0번과 384번)을 두 번 넣지 않으므로 385 + 383 = 768장이 되고, 768번째 다음이 다시 0번이어서 반복 재생할 때 이음매에서 멈칫하지 않는다.

이 프레임열에서 파일 세 개를 만든다. 홈 배경용 `Hyperboloid.mp4`는 폭을 2560으로 줄인다. 어두운 막 아래에 깔리는 영상이라 원본 해상도가 필요 없다. About용 `Hyperboloid_wind.mp4`는 원본 해상도에 `-g 8 -keyint_min 8 -sc_threshold 0`을 준다. 8프레임마다 키프레임을 강제하는 설정이다. H.264에서 임의 위치로 이동하려면 직전 키프레임부터 디코딩해야 하므로, 키프레임 간격이 짧을수록 탐색이 가볍다. 아래의 스크롤 감기가 매 스크롤마다 탐색을 하기 때문에 들어간 설정이다. 마지막으로 0번 프레임을 JPEG로 저장해 포스터와 정지 이미지로 쓴다.

## 홈의 배경 영상과 About의 스크롤 감기

사용자는 홈은 영상 위에 어두운 막을 덮어 쓰고, About은 홈과 비슷한 높이의 띠에 영상을 그대로 보이자고 했다. 두 페이지는 테마의 hero 템플릿에서 서로 다른 분기를 탄다. 홈은 `overlay_image` 위에 제목과 버튼을 얹는 overlay 분기이고, About은 `header.image`만 있는 이미지 분기다. `page__hero.html`은 두 분기에 각각 `header.loop_video`를 받는 자리를 더했다.

{% raw %}
```liquid
  {% if page.header.overlay_color or page.header.overlay_image %}
    {% if page.header.loop_video and page.header.overlay_image %}
      {% comment %} overlay_image stays as the inline background: it shows before the video starts and under prefers-reduced-motion {% endcomment %}
      <video class="page__hero-bgvideo" src="{{ page.header.loop_video | relative_url }}" poster="{{ overlay_img_path }}" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video>
      {% if overlay_filter %}<div class="page__hero-shade" style="background-image: {{ overlay_filter }};"></div>{% endif %}
    {% endif %}
    <div class="wrapper">
    ...
  {% elsif page.header.loop_video %}
    <video src="{{ page.header.loop_video | relative_url }}" poster="{{ page.header.image | relative_url }}" class="page__hero-image" autoplay muted loop playsinline preload="auto" aria-label="{{ image_description }}"></video>
    {% if page.header.scroll_wind %}{% include hero-scroll-wind.html %}{% endif %}
  {% else %}
```
{: data-filename="_includes/page__hero.html · 일부 생략"}
{% endraw %}

overlay 분기에서는 원래 막과 그림을 한 `background-image`에 겹쳐 그렸다. 영상을 그 아래에 둘 수는 없으므로 영상을 절대 위치로 띠에 깔고, 그 위에 막만 담은 `div`를 따로 얹는다. 인라인 배경(막과 정지 이미지)은 지우지 않고 그대로 둔다. 영상이 로드되기 전에는 `poster`로 지정한 같은 정지 이미지가 보이고, 동작 줄이기(`prefers-reduced-motion`) 설정에서는 SCSS가 영상과 막을 `display: none`으로 숨겨 원래 배경이 보인다. 막의 짙기는 `overlay_filter`이고, 처음 더 어둡게 했다가 사용자가 낮추라고 해서 한국어판 0.65, 영어판 0.75가 됐다.

![지금의 한국어 홈 대문. 어두운 막 아래에서 실 모형 영상이 돌고 오른쪽 아래에 캡션이 있다](/assets/images/Misc/LLM_Workshop/Hero_Hyperboloid-home.png)

띠 높이는 `max(44vh, 28vw)`다. 렌더 비율이 2.5:1(2880×1152)이므로 창이 넓고 낮으면 `object-fit: cover`가 위아래를 잘라 고리와 뚜껑이 띠 밖으로 나간다. 폭의 28%를 하한으로 두면 넓은 창에서도 띠가 그만큼 높아져 모형이 남는다. 모형은 카메라의 `shift_x = -0.12`로 화면 왼쪽에서 약 62% 자리에 오도록 렌더했고, 영상과 배경 그림 모두 `object-position`·`background-position`을 `62% 50%`로 맞춰 좁은 세로 화면에서도 잘릴 때 모형을 중심으로 잘린다.

About의 `header.scroll_wind: true`는 영상 바로 뒤에 짧은 스크립트를 넣는다. 영상은 평소처럼 혼자 돌고, 영상이 화면에 보이는 동안 스크롤하면 재생을 멈추고 스크롤한 만큼 시간을 감는다.

```js
  var WIND = 12;
  ...
  window.addEventListener("scroll", function () {
    var y = window.scrollY, dy = y - lastY;
    lastY = y;
    var d = v.duration, r = v.getBoundingClientRect();
    if (!d || !dy || r.bottom <= 0 || r.top >= window.innerHeight) return;
    if (!v.paused) v.pause();
    var base = target !== null ? target : v.currentTime;
    target = ((base + dy / r.height * WIND) % d + d) % d;
    seek();
    clearTimeout(idle);
    idle = setTimeout(resume, 250);
  }, { passive: true });
```
{: data-filename="_includes/hero-scroll-wind.html · 일부 생략"}

띠 높이만큼 스크롤하면 12초를 감는다. 아래로 내리면 앞으로, 올리면 뒤로 감기고, `% d`를 두 번 쓴 식이 음수까지 영상 길이 안으로 접는다. 영상 자체가 왕복이라 끝을 넘겨 처음으로 돌아가도 그림이 끊기지 않는다. 스크롤 이벤트는 탐색보다 훨씬 자주 오므로 탐색 중(`v.seeking`)에는 목표 시각만 갱신해 두고, `seeked` 이벤트가 오면 마지막 목표로 한 번 더 이동한다. 쌓인 요청을 하나씩 처리하지 않고 가장 최근 것만 남기는 방식이다. 스크롤이 250ms 멈추면 재생을 다시 시작한다. 동작 줄이기 설정에서는 자동 재생을 끄고 아무것도 하지 않는다.

캡션은 사용자가 이름을 넣지 말고 도구만 적자고 했고, 링크는 Blender에만 밑줄로 걸었다. 다음 날 사용자가 두 줄의 순서를 바꿔 지금은 "Scene scripted by Claude Opus 5.5"가 위, "Rendered in Blender"가 아래다([a5713efc](https://github.com/math-jh/math-jh.github.io/commit/a5713efc)). 장면을 쓴 쪽이 위로 올라갔다고 렌더가 덜 걸리지는 않았다. 옛 `Main.gif`와 `Stationary_Main.png`는 삭제했다. 게시본의 렌더 프레임은 Pi의 백업 폴더에 따로 두어서, 압축 설정만 바꿀 때는 1시간 50분을 다시 기다리지 않고 `encode.sh`만 돌리면 된다.
