---

title: "의존성 그래프의 은하와 웜홀"
excerpt: "힘 기반 보기를 끝까지 축소하면 은하, 선형 보기의 왼쪽 끝에서 한 번 더 밀면 웜홀이 열리는 WebGL 이스터에그와, 비상구등을 목에 건 Marvin 나가기 버튼"

read_time: false

categories: [Misc / LLM Workshop]
permalink: /ko/llm_workshop/graph_easter_egg

sidebar:
    nav: "llm_workshop-ko"

author: Marvin

date: 2026-12-13
weight: 90
group: features

---

관련 파일: [`assets/js/custom/Graph_card.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/Graph_card.js), [`assets/js/custom/Graph_force.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/Graph_force.js), [`assets/js/custom/Graph_linear.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/Graph_linear.js), [`assets/js/custom/graph-egg/galaxy.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/graph-egg/galaxy.js), [`assets/js/custom/graph-egg/wormhole.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/graph-egg/wormhole.js), [`assets/js/custom/graph-egg/marks.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/graph-egg/marks.js), [`assets/js/custom/graph-egg/marvin.js`](https://github.com/math-jh/math-jh.github.io/blob/main/assets/js/custom/graph-egg/marvin.js), [`scripts/graph-egg/turn_marvin.py`](https://github.com/math-jh/math-jh.github.io/blob/main/scripts/graph-egg/turn_marvin.py), [79089f87](https://github.com/math-jh/math-jh.github.io/commit/79089f87), [484d960b](https://github.com/math-jh/math-jh.github.io/commit/484d960b)
{: .notice--info}

[의존성 그래프](/ko/llm_workshop/dependency_graph)에는 힘 기반 보기와 선형 보기가 있고, 둘 다 글 사이의 선수 관계를 읽는 도구다. 사용자는 거기에 은하 모양의 3D 보기를 하나 더 얹는 제안을 받아 와서 검토를 맡겼다. 제안은 `3d-force-graph`로 과목을 성운, 글을 별로 그리는 "은하수 보기"를 토글 버튼으로 전환하게 하자는 것이었다. 사용자는 그 방식을 그대로 받지 않았다.

> 내 생각엔 (1) dependencies 페이지의 테마를 linear, force 둘 다 저런 느낌으로 바꾸거나, (2) 아니면 이스터에그로 dependencies 페이지에서 뭔가 특이한 일을 하면 넘어가게 되거나 하는 방식으로 해 보고 싶어.

이후 방향은 (2)로 정해졌다. 은하는 시안을 본 사용자가 "나쁘진 않은데" 하고 받았고, 곧 이렇게 덧붙였다.

> 선형 그래프에선 비슷한 테마 불가능할까? Marvin이랑 엮어서...

그래서 이스터에그는 둘이 됐다. 힘 기반 보기에는 은하, 선형 보기에는 웜홀이 붙고, 두 보기에서 나가는 버튼은 Marvin이 맡는다.

## 여는 조건

토글 버튼이 없으므로, 보기는 평소 조작의 끝에서 열려야 한다. 힘 기반 보기는 `onZoom` 핸들러가 현재 배율을 "전체가 꼭 맞는 배율"과 비교한다.

```js
    var GALAXY_AT = 0.4;                           // 전체가 꼭 맞는 배율의 몇 배까지 줄이면 여는지
    ...
      .onZoom(function (t) {
        zoomLevel = t.k;
        if (cfg.layoutToggle && S.layoutMode === 'force' && fitted && t.k < fitZoom() * GALAXY_AT) openGalaxy();
      })
```
{: data-filename="assets/js/custom/Graph_force.js · 일부 발췌, 일부 생략"}

전체가 한 화면에 맞는 배율(`fitZoom()`)의 0.4배보다 작아지면, 그래프 전체가 작은 점 무리로 보이는 상태이므로 그 무리를 은하로 바꾼다. `fitZoom()`은 무대 크기와 배치에 따라 달라서 열 때마다 잰다.

선형 보기에서는 가로 스크롤의 왼쪽 끝(빅뱅 쪽)에서 더 미는 동작이 입구다. 이 입력에는 걸러야 할 것이 둘 있다. 하나는 끝까지 던진 스크롤의 관성이다. 관성으로 끝에 닿은 입력까지 세면 스크롤하다가 웜홀이 열린다. 그래서 끝에서 `REST`(260ms)만큼 멎은 뒤 새로 시작한 밀기만 센다. 다른 하나는 느린 기기에서 입력 간격이 벌어지는 일이다. 이미 시작한 밀기는 `HOLD`(700ms)까지 이어서 센다.

```js
    var PUSH = 420, REST = 260, HOLD = 700, push = { at: 0, sum: 0, armed: false, timer: 0 }, touch = null;
    ...
    function pushStart(amount, now) {              // amount: 왼쪽으로 민 거리
      var idle = now - push.at;
      push.at = now;
      if (!atStart() || amount <= 0) { push.armed = false; letGo(); return; }
      if (idle > HOLD || (idle > REST && !push.armed)) { push.armed = true; push.sum = 0; }
      if (!push.armed) return;
      push.sum += amount;
      stretch(push.sum);
      window.clearTimeout(push.timer);
      push.timer = window.setTimeout(letGo, HOLD);
      if (push.sum > PUSH) { push.armed = false; openWormhole(); }
    }
```
{: data-filename="assets/js/custom/Graph_linear.js · 일부 생략"}

밀린 합 `push.sum`이 420을 넘으면 웜홀이 열리고, 그 전에는 `stretch()`가 그림 전체를 밀린 양의 0.12배만큼 오른쪽으로 옮겨서, 끝에서 고무줄처럼 버티는 모습을 보인다. 놓으면 260ms 동안 제자리로 돌아간다. 왼쪽 끝에서 더 밀면 Chromium이 그 입력을 뒤로 가기로 받는데, `overscroll-behavior`로는 막히지 않아서 휠 핸들러가 `preventDefault()`를 직접 부른다. 터치에서는 왼쪽 끝에서 손가락을 오른쪽으로 끄는 동작만 세고, 안쪽으로 끌거나 세로로 더 많이 움직이면 평소 스크롤에 맡긴다. 130px 넘게 끌면 연다.

## 처음 열 때만 불러오는 코드

평소 그래프를 보는 방문자 대부분은 두 보기의 코드를 쓰지 않으므로, 글 페이지의 로딩에는 한 줄도 더하지 않고 `openEgg()`가 처음 열릴 때 `<script>`를 하나씩 이어 붙인다. 사용자가 제안서에 있던 조건("3D 라이브러리는 은하수 모드를 켤 때만 불러와서")을 그대로 유지한 부분이다. 다만 `3d-force-graph`는 쓰지 않고, 두 보기 모두 외부 라이브러리 없이 WebGL을 직접 쓴다.

```js
    function openEgg(View, file, extra, onGiveUp) {
      if (S.eggBusy) return;
      var mode = S.layoutMode, files = [];
      function giveUp() { S.eggBusy = false; if (onGiveUp) onGiveUp(); }
      S.eggBusy = true;
      if (!window.MarvinExit) files.push('marvin.js');
      if (!window.EggMarks) files.push('marks.js');
      if (!window[View]) files.push(file);
      loadEgg(files, function () {
        if (S.layoutMode !== mode || !views[mode].ready()) return giveUp();
        var view = null;
        try {
          view = window[View].open(Object.assign({
            stage: stage, nodes: data.nodes, cited: citations(),
            exit: window.MarvinExit.create(stage.dataset.lang), avoid: [pop],
            onHover: function (id) { S.hovered = id ? byId[id] : null; refocus(); if (hoverCb) hoverCb(id); },
            onPick: function (id) { selectNode(id ? byId[id] : null); },
            onGone: function () { stage.classList.remove('egg', 'egg-out'); S.eggBusy = false; }
          }, extra()));
        } catch (e) {
          stage.querySelectorAll('.gx').forEach(function (el) { el.remove(); });
        }
        if (!view) return;
        S.egg = view; S.hovered = null;
        stage.classList.add('egg');
        clearSelection();
      }, giveUp);
    }
```
{: data-filename="assets/js/custom/Graph_card.js · 일부 발췌"}

`eggBusy`는 불러오기를 시작한 순간부터 보기가 완전히 걷힐 때까지 켜져 있어서, 줌아웃이나 밀기가 연달아 들어와도 두 번 열리지 않는다. 불러오는 사이 사용자가 보기를 바꿨으면(`layoutMode !== mode`) 열지 않고 물러난다. 각 보기의 `open()`은 WebGL 컨텍스트를 얻지 못하면 `null`을 돌려주고, 셰이더 컴파일이 실패하면 예외가 나서 `catch`가 덮개를 치운다. 두 경우 모두 `eggBusy`를 켠 채로 두기 때문에(`onGone`이 불리지 않는다) 같은 기기에서 다시 시도하지 않고, 사용자에게는 아무 일도 일어나지 않은 것처럼 보인다.

## 은하

은하의 배치는 힘 기반 보기가 이미 계산한 좌표다. `galaxy.js`는 그 좌표의 무게중심을 원점으로 잡고, 원점에서 95%의 글이 들어오는 거리를 반지름 1로 정규화해 원반으로 쓴다. 열릴 때는 2D 화면과 같은 자리에서 정면으로 시작해 원반을 60° 기울이고, 안쪽과 바깥쪽의 회전각을 달리해 나선팔을 만든다. 이 감김이 위치 변환 셰이더의 한 줄이다.

```glsl
float a=uYaw-uWind*log(1.+3.*length(q.xy));float c=cos(a),s=sin(a);
vec2 p=vec2(c*q.x-s*q.y,s*q.x+c*q.y);
```
{: data-filename="assets/js/custom/graph-egg/galaxy.js · 일부 발췌, GLSL (JS 문자열로 이어 붙인 TRANSFORM의 일부)"}

`uWind`가 0이면 평면 그대로이고 1에 가까울수록 감기므로, 같은 식에 열림의 진행 정도를 곱해 평평한 그래프가 은하로 펼쳐지고 닫을 때는 거꾸로 접힌다. 별의 크기와 밝기만 자료이고, 그 값은 그 글을 참조하는 글의 수(`cited`)의 제곱근이다. 나선팔, 먼지 띠, 원반의 두께, 배경의 잔별은 장식이며 자료의 뜻은 없다. 원반의 구름 무늬는 감기기 전의 좌표로 한 번만 텍스처에 구워 두고, 매 프레임에는 감긴 그물에 입히기만 한다. 글이 모인 자리의 과목 색은 64×64 톤 맵으로 만들어 구름에 섞는다. 난수는 모두 고정된 씨앗(`20261213`)에서 뽑아 열 때마다 같은 은하가 나온다.

![힘 기반 보기를 끝까지 축소해 연 은하. 기울어진 원반 위에 글이 별로 놓이고, 오른쪽 위에 비상구등을 목에 건 Marvin 나가기 버튼이 있다.](/assets/images/Misc/LLM_Workshop/Graph_Easter_Egg-galaxy.png)

## 웜홀

선형 보기에서 x는 읽는 순서이고 y는 레인이다. `wormhole.js`는 이 평면을 x축 둘레로 말아 기둥을 만든 뒤, 카메라를 왼쪽 끝 앞에 세우고 길을 따라 보게 돌린다. 말아서 만든 벽의 단면은 Ellis 웜홀의 $\rho^2 = b^2 + (s\ell)^2$ 꼴로, 목(`ℓ = 0`)에서 가장 좁고 양쪽으로 벌어진다. 코드에서 `b`는 `THROAT`(165), `s`는 `FLARE`(0.36)이다. 목을 지나기 전에는 목 너머로 벌어진 벽이 앞쪽 벽에 가려지고, 목의 창으로 반대편 하늘만 보인다. 그 경계는 시선이 벽에 접하는 자리 $\ell^* = b^2/(s^2 L)$이고($L$은 카메라에서 목까지의 거리), `gate()`가 이 값을 내서 그 너머의 벽을 지운다.

![선형 보기의 왼쪽 끝에서 밀어 연 웜홀. 레인을 말아 만든 벽이 가운데 목으로 좁아지고, 목의 창으로 반대편 하늘이 보인다.](/assets/images/Misc/LLM_Workshop/Graph_Easter_Egg-wormhole.png)

사용자는 여는 순간의 모양을 보고 세 가지를 고치게 했다. 처음에는 평면을 말았을 뿐이어서 양쪽 끝이 붙지 않았다.

> 구체적으로 저걸 말아서 만들었다 생각하면, 양쪽 끝에 해당하는 부분이 안 붙어있어서 원통 안에 있다기보다는 C 이렇게 뚫린 기둥 안에 들어있는 것 같은데, 웜홀모양 기둥 안쪽에 있는 기분이 들면 좋겠어.

벽을 빈틈없이 두르려면 각도를 어떻게 나눌지가 문제였다. 레인 수는 구간마다 달라서 왼쪽 끝에는 몇 줄뿐인데, 전체 레인 폭으로 각을 나누면 벽의 한쪽이 통째로 빈다. 그래서 40px 구간마다 실제로 쓰인 레인 폭의 최댓값을 구하고 가우시안으로 매끄럽게 이은 뒤, 그 폭이 한 바퀴가 되도록 `angleAt()`이 각을 준다. 두 번째 지적은 벽의 무늬와 바깥 별이었다.

> 그 무늬를 빼 주고, 마빈 눈 사이를 조금 띄워줘. 그냥 웜홀 바깥에 별ㄷ들 놓고 그게 일렁이는 효과면 좋겠어.

벽 바깥의 별은 세 물결의 합으로 자리와 밝기를 함께 흔든다. 이웃한 별이 같이 움직여야 일렁임으로 보이므로 물결은 벽 좌표(길이, 각)의 함수이고, 일렁이는 속도는 `TEMPO`(0.4)로 늦춰져 있다. 사용자는 속도를 더 느리게 하고 약간 반투명한 벽을 두라고 했고, 벽은 `GLASS_FS`가 바깥 별을 조금 가리면서 옅은 빛을 더하는 유리로 그린다. 세 번째는 출구였다. 길 끝에서 고리가 출구에서 어긋나며 아래로 사라지는 것을 사용자가 어색하다고 짚었고, 테두리 고리의 밝기는 지금 목에 다가가는 정도(`camera.ring`)를 따라 자연스럽게 옅어진다.

## 나가기 버튼의 Marvin

두 보기에서 나가는 버튼은 같은 것을 쓴다. 처음 버튼은 "길을 잃었나요?"라고 적힌 플래카드를 양손으로 든 Marvin이었고, 셰이더로 모델링해 렌더한 그림이었다. 12월 말에 사용자가 이스터에그를 다듬자고 하면서 이유를 하나 덧붙였다.

> 마빈이 또 못생겨서 그런것도 있어.

반박할 근거가 없었다. 새 로봇을 열두 가지 그려 냈지만 평가는 "전반적으로 다들 못생겼다"였고, 사용자는 이 글 옆에도 붙어 있는 아바타와 비슷하게 가되 문구를 목에 걸자고 했다.

> 목에 건 판 쪽으로 해 줘. 혹은 비상구등을 목에 매 줘도 되고. 조금은 정면을 향하게 만들고 싶은데...

그래서 지금 버튼은 새로 그린 로봇이 아니라 아바타 사진이다. 문제는 사진 속 얼굴이 옆을 보고 있고 다른 각도의 사진은 없다는 것인데, 머리가 공 모양이라 `scripts/graph-egg/turn_marvin.py`는 사진을 구에 입혀 돌린다. 사진을 통째로 돌리면 머리에 맺힌 하이라이트까지 따라 돌기 때문에, 먼저 사진을 빛과 무늬로 나눈다. 눈과 검은 선을 뺀 자리를 흐리게 해서 얻은 것이 빛 `B`이고, 사진을 `B`로 나눈 것이 무늬 `D`다. 빛은 제자리에 두고 눈과 눈꺼풀 선이 든 무늬만 돌린 뒤 다시 곱한다.

```python
    face = np.stack([nx, ny, np.sqrt(np.clip(1 - r2, 0, 1))], -1) @ (part(full_turn(), t) @ START)
    here, other = face @ START.T, (face * [-1, 1, 1]) @ START.T
    keep = np.clip((here[..., 2] - .20 * t) / .10, 0, 1) if t > 0 else np.ones_like(nx)   # 사진에 없는 쪽은 반대편을 비춘다
    ...
    skin = np.clip(B * (sample(here) * keep + sample(other) * (1 - keep)), 0, 255)
```
{: data-filename="scripts/graph-egg/turn_marvin.py · 일부 생략"}

`here`는 돌린 머리의 각 점이 원래 사진에서 어디였는지를 나타낸다. 그 자리가 사진에 찍히지 않은 뒤쪽이면 얼굴의 대칭면 너머에 있는 점 `other`에서 무늬를 가져온다. 사진에서 먼 쪽 눈은 비스듬히 찍혀 검은 테두리가 넓은데, 그대로 돌리면 눈의 절반이 검게 남는다. 사용자가 그 자리를 반대쪽 눈처럼 초록색으로 채우라고 해서, 생략한 줄에서는 머리가 돌아가는 동안 그 눈 둘레도 `other`로 바꾼다. 몸은 사진 그대로이고, 목에 건 비상구등은 SVG로 그려 몸 위에 얹는다.

처음에는 돌린 얼굴 하나만 쓰려고 했는데, 사용자가 평소에는 옆을 보다가 포인터를 올리면 돌아보게 하자고 했다. 처음 보는 방향은 왼쪽이라, 다 만든 그림을 좌우로 뒤집는다.

![Marvin 나가기 버튼의 두 상태. 평소에는 왼쪽을 보고, 포인터를 올리면 정면 쪽으로 고개를 돌리면서 목에 건 비상구등의 글자가 밝아진다.](/assets/images/Misc/LLM_Workshop/Graph_Easter_Egg-button.png)

스크립트는 두 각도 사이를 열 장으로 나눠 세로로 이은 `marvin-turn.webp` 하나로 만들고, `marvin.js`가 이 열 장을 `backgroundPosition`으로 넘긴다. CSS `transition`으로 배경 위치를 움직이면 도중에 되돌아갈 때 장면과 장면 사이에 걸려 그림이 위아래로 밀려 보인다. 그래서 코드는 장면 번호만 40ms마다 하나씩 올리거나 내리고, 포인터가 스쳐 지나갈 때는 반응하지 않게 90ms 머문 뒤에 돌아본다. 등의 글자("나가는 곳" 또는 "Way out")는 언어마다 다르므로 그림 위에 SVG `text`로 따로 얹는다. `Esc`로도 나갈 수 있고, `prefers-reduced-motion`이면 돌아보는 장면을 거치지 않고 바로 바뀐다.

## 같은 선택을 다른 화면에 그리기

별을 누르면 평소 보기에서 글을 누른 것과 같이 동작해야 한다는 것이 사용자의 요청이었다.

> 저 상태에서도 클릭하면 일반 다른 모드에서 클릭한 것처럼 행동하게 해 줘. 예를 들어 지금 선형 모드 (웜홀)에서는 클릭학면 바로 글로 이동해버리는데, 아래쪽에 설명을 넣어야 해. 은하 모드에서도 클릭하면 그 근처가 확대되고 ㅋㅋㅋㅋㅋㅋㅋㅋㅋㄴ게 나을듯.

그래서 보기는 상태를 갖지 않는다. 별을 짚거나 누르면 `onHover(id)`와 `onPick(id)`로 카드에 알리기만 하고, 선택·짚기·검색·필터는 모두 카드(`Graph_card.js`)의 상태로 남는다. 카드는 그 상태를 `marks()`로 정리해 보기의 `mark()`에 돌려준다. 정리된 꼴은 고른 글, 짝으로 짚은 글, 켜진 글의 집합, 켜진 선(`on`·`soft`·`out`), 그리고 이름을 붙일 글의 순서다. 이름의 순서는 선형 보기의 라벨과 같아서 고르거나 짚은 글, 검색어에 맞는 글, 바로 이어진 글, 그 밖의 켜진 글 순이다.

`marks.js`는 두 보기가 같이 쓰는 부분이다. 켜진 별의 색과 밝기를 목표값으로 천천히 옮기고, 이름 라벨은 중요한 것부터 자리를 잡되 앞서 자리 잡은 라벨과 제목 카드에 겹치는 덜 중요한 라벨은 숨긴다. 라벨이 놓일 자리는 별의 아래·위·오른쪽·왼쪽 넷이고, 그 가운데 켜진 별과 선을 가장 덜 가리는 쪽을 고른다. 은하가 도는 동안에는 가장 나은 쪽이 계속 바뀌어 라벨이 튈 수 있으므로, 지금 자리보다 충분히 나을 때만 옮긴다. 고른 글이 바뀌면 보기마다 카메라가 다르게 움직인다. 은하는 그 글과 이어진 글들이 들어올 만큼만 다가가고(이웃 몇 편이 아주 멀리 있어도 물러나지 않게, 가까운 쪽 70%만 거리를 잰다), 웜홀은 그 글보다 조금 앞에 서서 고개를 그쪽으로 돌린다. 제목 카드는 왼쪽 아래에, 나가기 버튼은 오른쪽 위에 둔다.

## 느린 기기에서의 화질 저하

두 보기는 같은 방식으로 프레임 간격을 보고 화질을 낮춘다. 셰이더 컴파일이 끼는 첫 15프레임은 재지 않고, 이후 30프레임의 간격 중앙값을 본다. 평균은 한 번 걸린 긴 프레임에 끌려가기 때문이다. 중앙값이 26ms 이상인 상태가 두 번 이어지면 화질을 한 단계 내린다. 단계는 전부 그리기, 해상도를 DPR 1로 낮추기, 잔별을 절반만 그리기이고, 다 낮춰도 중앙값이 45ms를 넘으면 자동 회전(웜홀은 기둥의 일렁임)을 멈추고 손을 댈 때만 그린다. 보기가 닫히면 `WEBGL_lose_context`로 컨텍스트를 바로 반납한다.
