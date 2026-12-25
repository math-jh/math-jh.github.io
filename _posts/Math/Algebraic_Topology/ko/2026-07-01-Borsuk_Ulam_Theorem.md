---
title: "Borsuk–Ulam 정리"
description: "기함수형 사상의 차수가 홀수임을 이용해 Borsuk–Ulam 정리의 여러 동치형을 증명하고, ham sandwich 정리와 Lusternik–Schnirelmann 덮개 정리 등의 귀결을 얻는다."
excerpt: "Borsuk–Ulam 정리, 기함수형 사상, ham sandwich 정리"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/borsuk_ulam_theorem
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 8

published: false

---

## Antipode를 보존하는 사상

구 $S^n\subseteq\mathbb{R}^{n+1}$ 위에는 각 점 $x$를 그 대척점 $-x$로 보내는 대합 $x\mapsto-x$이 놓여 있다. 이 대합과 잘 맞물리는 연속함수, 곧 $-x$를 언제나 image의 대척점으로 보내는 함수는 대합의 대칭성을 그대로 물려받아 대단히 강하게 제약된다. Borsuk–Ulam 정리는 이러한 제약의 원형으로서, 겉보기에 순전히 위상적인 진술이면서도 측도를 동시에 이등분하는 hyperplane의 존재나 구의 covering 구조와 같은 구체적인 귀결을 낳는다. 앞선 글에서 우리는 구면 자기사상에 정수 하나를 붙이는 degree 이론을 마련하였으므로 ([§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋정의 2](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#def2){: data-lid="g4t4f" }), 이제 antipode를 보존하는 morphism의 degree가 강한 산술적 제약을 받는다는 사실을 지렛대로 삼아 이 정리와 그 여러 동치형을 증명한다.

::: 정의 1
연속함수 $f:S^n\rightarrow\mathbb{R}^m$ 또는 $f:S^n\rightarrow S^m$이 모든 $x\in S^n$에 대하여

$$f(-x)=-f(x)$$

를 만족할 때, $f$를 *antipodal map<sub>대척사상</sub>* 또는 *odd map<sub>기함수형 사상</sub>*이라 부른다.
:::

정의의 조건은 실함수의 경우 기함수 조건 $f(-x)=-f(x)$과 형태가 같으므로 odd map이라는 이름이 붙었다. 대표적인 antipodal map은 antipodal morphism $a(x)=-x$ 자신이며, 좌표를 뒤집는 어떤 선형사상의 restriction도 antipodal map이다. 반대로 상수함수는 $0$이 아닌 값을 가지는 한 antipodal map이 될 수 없는데, $f(x)=f(-x)=-f(x)$가 강제되어 $f(x)=0$이어야 하기 때문이다. 이처럼 antipodal 조건은 상수사상을 곧바로 배제하며, 우리는 이 조건이 훨씬 더 강한 제약을 낳음을 보게 된다.

## 정리와 그 동치형

Borsuk–Ulam 정리는 여러 모습으로 나타난다. 가장 널리 인용되는 것은 구면에서 유클리드 공간으로 가는 임의의 연속함수가 어떤 대척쌍을 한 점으로 붙인다는 진술이지만, 이는 antipodal map의 비존재나 antipodal 자기사상의 degree에 대한 진술과 긴밀히 얽혀 있다.

::: 정리 2 (Borsuk–Ulam)
$n\geq 1$에 대하여 다음 세 명제가 성립하며, 서로 밀접히 관련되어 있다.

1. 임의의 연속함수 $f:S^n\rightarrow\mathbb{R}^n$에 대하여 $f(x)=f(-x)$인 점 $x\in S^n$이 존재한다.
2. Antipodal map $g:S^n\rightarrow S^{n-1}$은 존재하지 않는다.
3. 임의의 antipodal 자기사상 $f:S^n\rightarrow S^n$의 degree $\deg f$는 홀수이며, 특히 $0$이 아니다.
:::

우리는 이 절의 나머지에서 이 정리를 증명한다. 논증의 뼈대는 다음과 같다. 먼저 [명제 3](#prop3){: data-lid="jemiv" }에서 (1)과 (2)가 서로 동치임을 순수하게 기초적인 방법으로 보인다. 이로써 정리는 antipodal map $S^n\rightarrow S^{n-1}$이 없다는 진술 (2)로 환원된다. 이어서 세 진술 가운데 가장 강한 (3), 곧 antipodal 자기사상의 degree가 홀수라는 사실을 확립하고 ([정리 5](#thm5){: data-lid="6ujb9" }), 이로부터 (2)가 곧바로 따라 나옴을 [따름정리 6](#cor6){: data-lid="6zwtf" }에서 확인한다. 결국 (3)이 (2)를, 따라서 (1)을 함의하며 정리 전체가 성립한다.

::: 명제 3
$n\geq 1$에 대하여, [정리 2](#thm2){: data-lid="5uepj" }의 진술 (1)과 (2)는 서로 동치이다.
:::
::: 증명
먼저 (1)이 성립한다고 가정하고 (2)를 보인다. Antipodal map $g:S^n\rightarrow S^{n-1}$이 존재한다고 하자. $S^{n-1}\subseteq\mathbb{R}^n$이므로 $g$를 연속함수 $g:S^n\rightarrow\mathbb{R}^n$으로 볼 수 있고, (1)에 의하여 $g(x)=g(-x)$인 점 $x$가 존재한다. 그런데 $g$가 antipodal이므로 $g(-x)=-g(x)$이고, 따라서 $g(x)=-g(x)$, 곧 $g(x)=0$이다. 이는 $g(x)\in S^{n-1}$, 곧 $\lvert g(x)\rvert=1$이라는 사실에 모순이다. 그러므로 그러한 $g$는 존재하지 않으며 (2)가 성립한다.

역으로 (2)가 성립한다고 가정하고 (1)을 보인다. 만일 (1)이 거짓이라면 모든 $x\in S^n$에 대하여 $f(x)\neq f(-x)$인 연속함수 $f:S^n\rightarrow\mathbb{R}^n$이 존재한다. 그럼 $f(x)-f(-x)$는 어디서도 $0$이 아니므로

$$g(x)=\frac{f(x)-f(-x)}{\lvert f(x)-f(-x)\rvert}$$

가 잘 정의된 연속함수 $g:S^n\rightarrow S^{n-1}$을 준다. 나아가

$$g(-x)=\frac{f(-x)-f(x)}{\lvert f(-x)-f(x)\rvert}=-g(x)$$

이므로 $g$는 antipodal map이고, 이는 (2)에 모순이다. 따라서 (1)이 성립한다.
:::

명제 3은 정리의 해석적 형태 (1)과 위상적 형태 (2)를 자유로이 오갈 수 있게 해준다. 특히 (2)의 비존재 진술은 degree라는 정수 불변량으로 공략하기에 알맞다. Antipodal 자기사상의 degree를 통제하는 것이 관건이므로, 우리는 차원 $1$에서 시작하여 antipodal 자기사상의 degree가 반드시 홀수임을 확립한다.

## Antipodal 자기사상의 차수

차원 $1$의 경우는 원의 피복 $\mathbb{R}\rightarrow S^1$과 그 위의 lifting 이론만으로 완결적으로 다룰 수 있다. 이 경우에는 antipodal 조건이 degree에 어떻게 반영되는지가 lifting의 식에서 바로 보인다.

::: 보조정리 4
임의의 antipodal continuous self-map $f:S^1\rightarrow S^1$의 degree $\deg f$는 홀수이다.
:::
::: 증명
$S^1=\{e^{2\pi i\theta}\mid\theta\in\mathbb{R}\}$으로 보고, covering map $p:\mathbb{R}\rightarrow S^1$, $p(\theta)=e^{2\pi i\theta}$을 생각하자. 이때 대척점 $-e^{2\pi i\theta}=e^{2\pi i(\theta+1/2)}$은 $\theta\mapsto\theta+1/2$에 대응한다.

주어진 연속함수 $f:S^1\rightarrow S^1$에 대하여 합성 $\theta\mapsto f(e^{2\pi i\theta})$은 $\mathbb{R}$에서 $S^1$로 가는 연속함수이다. 정의역 $\mathbb{R}$의 각 구간 위에서 이 morphism을 경로로 보고 [§피복공간, ⁋보조정리 6](/ko/math/algebraic_topology/covering_spaces#lem6){: data-lid="8104f" }의 유일한 경로 들어올림을 이어붙이면, $F(0)$의 값을 한 번 고정할 때

$$p(F(\theta))=f(e^{2\pi i\theta})\qquad(\theta\in\mathbb{R})$$

를 만족하는 연속함수 $F:\mathbb{R}\rightarrow\mathbb{R}$이 유일하게 결정된다. $f(e^{2\pi i(\theta+1)})=f(e^{2\pi i\theta})$이므로 $p(F(\theta+1))=p(F(\theta))$, 곧 $F(\theta+1)-F(\theta)$는 정수이고 연속함수이므로 상수이다. 이 정수를 $d=F(1)-F(0)$이라 하면, 이는 [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋정의 2](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#def2){: data-lid="0qpr7" }에서 정의한 $\deg f$와 같다. 실제로 $0\leq s\leq 1$에 대하여

$$F_s(\theta)=(1-s)F(\theta)+s\bigl(F(0)+d\theta\bigr)$$

는 $F_s(\theta+1)=F_s(\theta)+d$를 만족하므로 $p\circ F_s$는 $f$에서 $z\mapsto p(F(0))z^d$으로의 homotopy를 정의한다. 다시 상수 $p(F(0))$을 $S^1$ 안에서 $1$로 옮기면 $f$는 $z\mapsto z^d$과 homotopic하고, 이 함수의 degree는 $d$이다. ([§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋예시 12](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#ex12){: data-lid="shv03" })

이제 $f$가 antipodal이라 하자. 그럼 $f(e^{2\pi i(\theta+1/2)})=-f(e^{2\pi i\theta})=e^{\pi i}f(e^{2\pi i\theta})$이므로

$$p\bigl(F(\theta+1/2)\bigr)=p\bigl(F(\theta)+\frac{1}{2}\bigr)$$

를 얻는다. 따라서 $F(\theta+1/2)-F(\theta)-1/2$은 정수값 연속함수이므로 상수이며, 그 값을 $q\in\mathbb{Z}$라 하면

$$F(\theta+1/2)=F(\theta)+\frac{1}{2}+q$$

이다. 이 식을 두 번 적용하면

$$\begin{aligned}
F(\theta+1)&=F\bigl((\theta+\frac{1}{2})+\frac{1}{2}\bigr)=F(\theta+\frac{1}{2})+\frac{1}{2}+q\\
&=\Bigl(F(\theta)+\frac{1}{2}+q\Bigr)+\frac{1}{2}+q=F(\theta)+1+2q
\end{aligned}$$

가 되어 $\deg f=F(1)-F(0)=1+2q$이다. 이는 홀수이다.
:::

보조정리 4의 증명에서 antipodal 조건은 반주기 $1/2$만큼의 이동이 lifting을 정확히 $1/2+q$만큼 밀어낸다는 사실로 번역되었고, 한 바퀴는 반주기의 두 배이므로 회전수가 $1+2q$라는 홀수 형태로 강제되었다. 같은 현상이 임의의 차원에서 성립하며, 이것이 다음 정리의 내용이다.

::: 정리 5 (Borsuk)
$n\geq 1$에 대하여, 임의의 antipodal continuous self-map $f:S^n\rightarrow S^n$의 degree $\deg f$는 홀수이다.
:::
::: 증명
증명은 antipode에 의한 quotient space, 곧 real projective space $\RP^n=S^n/(x\sim-x)$을 매개로 한다. $p:S^n\rightarrow\RP^n$을 quotient map, $a:S^n\rightarrow S^n$을 $a(x)=-x$라 하자. $f$가 antipodal이면 $f(-x)=-f(x)$이므로 $p\circ f=\bar{f}\circ p$를 만족하는 연속함수 $\bar{f}:\RP^n\rightarrow\RP^n$이 잘 정의된다. 이 증명에서 homology의 계수는 모두 $\mathbb{Z}/2$이며 표기에서 생략한다.

우선 $S^n$과 $\RP^n$의 singular chain을 비교하자. $p$는 covering map이고 $\Delta^k$는 contractible이므로, singular simplex $\sigma:\Delta^k\rightarrow\RP^n$은 정확히 두 개의 lifting $\widetilde{\sigma}$, $a\circ\widetilde{\sigma}$를 갖는다. ([§호모토피의 계산, ⁋명제 6](/ko/math/algebraic_topology/fibrations#prop6){: data-lid="wj5lq" }) 이제 $\tau(\sigma)=\widetilde{\sigma}+a\circ\widetilde{\sigma}$로 정의하면, $\widetilde{\sigma}$의 face들은 $\sigma$의 face들의 lifting이므로 $\tau$는 chain map이고, 다음의 수열

$$0\rightarrow C_\bullet(\RP^n)\overset{\tau}{\rightarrow}C_\bullet(S^n)\overset{p_\ast}{\rightarrow}C_\bullet(\RP^n)\rightarrow 0$$

은 exact이다. 서로 다른 $\sigma$의 lifting들은 서로 다르므로 $\tau$는 단사이고, lifting이 존재하므로 $p_\ast$는 전사이다. 또 $S^n$의 chain이 $p_\ast$의 kernel에 속하는 것은 각 $\sigma$에 대하여 $\widetilde{\sigma}$와 $a\circ\widetilde{\sigma}$의 계수의 합이 $\mathbb{Z}/2$에서 $0$인 것, 곧 두 계수가 같은 것이고, 이는 그 chain이 $\tau$의 image에 속한다는 뜻이다. 따라서 long exact sequence

$$\cdots\rightarrow H_i(\RP^n)\overset{\tau_\ast}{\rightarrow}H_i(S^n)\overset{p_\ast}{\rightarrow}H_i(\RP^n)\overset{\partial}{\rightarrow}H_{i-1}(\RP^n)\overset{\tau_\ast}{\rightarrow}H_{i-1}(S^n)\rightarrow\cdots$$

를 얻는다. $f$가 antipodal이므로 $\sigma$의 두 lifting $\widetilde{\sigma}$, $a\circ\widetilde{\sigma}$는 $f$에 의해 $\bar{f}\circ\sigma$의 두 lifting $f\circ\widetilde{\sigma}$, $a\circ f\circ\widetilde{\sigma}$로 옮겨진다. 즉 $f$와 $\bar{f}$가 유도하는 chain map들은 위의 short exact sequence와 가환하고, 따라서 long exact sequence와도 가환한다.

이제 $0\leq i\leq n$인 모든 $i$에 대하여 $H_i(\RP^n)\cong\mathbb{Z}/2$이고 $\bar{f}_\ast$가 그 위의 항등임을 $i$에 대한 귀납법으로 보이자. $\RP^n$이 path-connected이므로 $i=0$일 때는 성립한다. $1\leq i\leq n$이라 하자. [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋명제 1](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#prop1){: data-lid="vg90o" }의 증명은 계수를 $\mathbb{Z}/2$로 바꾸어도 그대로 성립하므로, $H_i(S^n)$은 $i=0,n$일 때 $\mathbb{Z}/2$이고 그 밖에서는 $0$이다. 우선 $\partial:H_i(\RP^n)\rightarrow H_{i-1}(\RP^n)$은 전사이다. $i\geq 2$이면 $H_{i-1}(S^n)=0$이기 때문이고, $i=1$이면 $\tau_\ast:H_0(\RP^n)\rightarrow H_0(S^n)$이 한 점의 class를 두 점의 합, 곧 $0$으로 보내기 때문이다. $i<n$이면 $H_i(S^n)=0$이므로 $\partial$은 단사이기도 하다. $i=n$인 경우, $\RP^n$은 $0$부터 $n$까지의 각 차원의 cell을 하나씩 갖는 CW complex이므로 $H_{n+1}(\RP^n)=0$이고 ([§CW 복체, ⁋예시 5](/ko/math/algebraic_topology/cw_complexes#ex5){: data-lid="uobpp" }, [§코호몰로지, ⁋명제 1](/ko/math/algebraic_topology/cohomology#prop1){: data-lid="4xj7x" }), 따라서 $\tau_\ast:H_n(\RP^n)\rightarrow H_n(S^n)\cong\mathbb{Z}/2$는 단사이다. 한편 $\partial$이 전사이고 귀납적 가정에 의하여 $H_{n-1}(\RP^n)\cong\mathbb{Z}/2$이므로 $H_n(\RP^n)\neq 0$이다. 그러므로 $\tau_\ast$는 isomorphism이고, $H_n(\RP^n)\cong\mathbb{Z}/2$이며, 둘의 원소의 개수가 같으므로 $\partial$도 isomorphism이다. 어느 경우에나 $\partial$은 $\bar{f}_\ast$와 가환하는 isomorphism이므로, $H_{i-1}(\RP^n)$ 위에서 $\bar{f}_\ast$가 항등이면 $H_i(\RP^n)$ 위에서도 그러하다.

끝으로 $H_n(\RP^n)$ 위에서 $\bar{f}_\ast$가 항등이고 isomorphism $\tau_\ast:H_n(\RP^n)\rightarrow H_n(S^n)$이 $\bar{f}_\ast$, $f_\ast$와 가환하므로, $f_\ast$는 $H_n(S^n)$ 위의 항등이다. 그런데 계수를 $\mathbb{Z}$에서 $\mathbb{Z}/2$로 줄이는 함수 $H_n(S^n;\mathbb{Z})\rightarrow H_n(S^n;\mathbb{Z}/2)$는 위의 명제 1의 증명에 나오는 isomorphism들과 가환하므로 전사이고, 또 $f_\ast$와도 가환한다. 따라서 $f_\ast$는 $H_n(S^n;\mathbb{Z}/2)$ 위에서 $\deg f$를 곱하는 함수이고, 이것이 항등이므로 $\deg f$는 홀수이다.
:::

정리 5는 antipodal 자기사상이 degree $0$을 가질 수 없음을 함축하므로, 그러한 morphism은 결코 상수사상과 homotopic하지 않다. 이 결론은 앞선 글에서 얻은 antipodal morphism $a(x)=-x$의 degree 계산과도 정확히 부합한다. [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋따름정리 5](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#cor5){: data-lid="qwcw5" }에 의하여 $\deg a=(-1)^{n+1}$이므로 $n$의 홀짝과 무관하게 $\deg a=\pm 1$은 늘 홀수이며, 이는 antipodal morphism이 antipodal map의 원형이라는 사실과 잘 어울린다. 이제 이 degree의 홀짝성으로부터 antipodal map $S^n\rightarrow S^{n-1}$의 비존재를 이끌어낸다.

::: 따름정리 6
$n\geq 1$에 대하여, antipodal map $g:S^n\rightarrow S^{n-1}$은 존재하지 않는다. 따라서 [정리 2](#thm2){: data-lid="luvf7" }의 세 진술이 모두 성립한다.
:::
::: 증명
Antipodal map $g:S^n\rightarrow S^{n-1}$이 존재한다고 가정하자. $S^{n-1}$을 $S^n$의 적도, 곧 마지막 좌표가 $0$인 점들의 집합으로 보는 포함사상 $\iota:S^{n-1}\hookrightarrow S^n$을 생각하면, $\iota(-y)=-\iota(y)$이므로 합성 $\iota\circ g:S^n\rightarrow S^n$은 다시 antipodal 자기사상이다. 그런데 이 합성의 image는 적도에 놓여 있어 북극과 남극을 포함하지 않으므로, $\iota\circ g$는 전사가 아니다.

전사가 아닌 자기사상은 어떤 점 $q$를 image에서 빠뜨리므로 그 image가 $S^n\setminus\{q\}$에 담긴다. $S^n\setminus\{q\}$은 stereographic projection에 의해 $\mathbb{R}^n$과 homeomorphic한 contractible 공간이므로, $\iota\circ g$는 이 contractible 공간을 거쳐 인수분해되어 상수사상과 homotopic하다. 따라서 그 degree는 [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋명제 3](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#prop3){: data-lid="cuhxf" }의 homotopy invariance와 상수사상의 degree가 $0$이라는 사실에 의하여 $\deg(\iota\circ g)=0$이다. 그러나 $\iota\circ g$는 antipodal이므로 [정리 5](#thm5){: data-lid="zx4hm" }에 의하여 그 degree가 홀수여야 하고, 이는 $0$과 모순이다. 그러므로 그러한 $g$는 존재하지 않는다.

이로써 [정리 2](#thm2){: data-lid="2iat1" }의 (2)가 성립하고, [명제 3](#prop3){: data-lid="u1smk" }에 의하여 (1)도 성립하며, (3)은 [정리 5](#thm5){: data-lid="8sah0" } 그 자체이다.
:::

::: 참고 7
[정리 2](#thm2){: data-lid="03tj5" }의 세 진술은 모두 참이지만, 우리가 실제로 세운 함의의 방향은 (3) $\Rightarrow$ (2) $\Leftrightarrow$ (1)이다. 곧 degree의 홀짝성을 다루는 (3)이 가장 강한 형태이며, 나머지 둘을 함의한다. (1)과 (2)의 동치는 [명제 3](#prop3){: data-lid="171vn" }에서 보듯 초등적이지만, 이들로부터 degree가 정확히 홀수라는 (3)을 되돌려 얻는 것은 그만큼 직접적이지 않다. 문헌에 따라 Borsuk–Ulam 정리는 (1)이나 (2)를 가리키기도 하고, Borsuk의 원래 정리인 (3)을 가리키기도 한다.
:::

## Ham sandwich 정리

Borsuk–Ulam 정리의 첫 귀결은 측도들을 동시에 이등분하는 hyperplane의 존재이다. 이름은 빵과 햄과 치즈로 이루어진 샌드위치를 한 번의 칼질로 세 재료 모두 정확히 반씩 나눌 수 있다는 삼차원의 그림에서 왔다. 이를 엄밀히 진술하려면 이등분의 대상이 될 측도의 조건을 정해야 한다. 우리는 각 hyperplane에 측도 $0$을 주는 유한 Borel measure를 다루는데, 이 조건은 가령 Lebesgue measure에 대해 절대연속인 유한측도가 모두 만족하며, hyperplane 위에 질량이 뭉쳐 있지 않아 이등분이 연속적으로 변한다는 것을 보장한다.

::: 정리 8 (Ham sandwich)
$\mathbb{R}^n$ 위의 유한 Borel measure $\mu_1,\ldots,\mu_n$이 각각 모든 hyperplane에 측도 $0$을 준다고 하자. 그럼 하나의 affine hyperplane이 존재하여 이들 $n$개의 측도를 동시에 이등분한다. 곧 그 hyperplane이 결정하는 두 closed half-space $H,H'$에 대하여 모든 $i$에서

$$\mu_i(H)=\mu_i(H')=\frac{1}{2}\mu_i(\mathbb{R}^n)$$

이 성립한다.
:::
::: 증명
Hyperplane 전체를 구 $S^n$으로 매개변수화한다. $u=(u_0,u_1,\ldots,u_n)\in S^n\subseteq\mathbb{R}^{n+1}$에 대하여 closed half-space

$$H_u=\{x\in\mathbb{R}^n\mid u_1x_1+\cdots+u_nx_n\leq u_0\}$$

을 대응시키자. 대척점 $-u$에 대응하는 반공간은

$$H_{-u}=\{x\in\mathbb{R}^n\mid u_1x_1+\cdots+u_nx_n\geq u_0\}$$

이므로, $H_u\cup H_{-u}=\mathbb{R}^n$이고 $H_u\cap H_{-u}$은 hyperplane $\{u_1x_1+\cdots+u_nx_n=u_0\}$이다. 가정에 의하여 각 $\mu_i$은 이 hyperplane에 측도 $0$을 주므로

$$\mu_i(H_u)+\mu_i(H_{-u})=\mu_i(\mathbb{R}^n)\tag{$\ast$}$$

이 성립한다.

이제 함수

$$f:S^n\rightarrow\mathbb{R}^n;\qquad f(u)=\bigl(\mu_1(H_u),\ldots,\mu_n(H_u)\bigr)$$

을 생각하자. 각 $\mu_i$이 유한하고 hyperplane에 측도 $0$을 준다는 조건에서, $u$를 조금 흔들 때 대칭차 $H_u\triangle H_{u'}$의 측도가 $0$으로 수렴하므로 $u\mapsto\mu_i(H_u)$은 연속이다. ([Mat]의 dominated convergence 논증을 따른다.) 따라서 $f$는 연속함수이며, [정리 2](#thm2){: data-lid="gr3gy" }의 (1)에 의하여 $f(u)=f(-u)$인 점 $u\in S^n$이 존재한다. 곧 모든 $i$에서 $\mu_i(H_u)=\mu_i(H_{-u})$이고, $(\ast)$과 결합하면

$$\mu_i(H_u)=\mu_i(H_{-u})=\frac{1}{2}\mu_i(\mathbb{R}^n)$$

이다.

남은 것은 이 $u$가 실제로 hyperplane을 결정함, 곧 $(u_1,\ldots,u_n)\neq 0$임을 확인하는 일이다. 만일 $(u_1,\ldots,u_n)=0$이라면 $u=(\pm 1,0,\ldots,0)$이고, 이때 $H_u$은 조건 $0\leq u_0$의 성립 여부에 따라 $\mathbb{R}^n$ 전체이거나 공집합이므로 $\mu_i(H_u)\in\{0,\mu_i(\mathbb{R}^n)\}$이다. 모든 $\mu_i$의 전체질량이 $0$인 자명한 경우에는 임의의 affine hyperplane이 결정하는 두 반공간 $H,H'$에서 $\mu_i(H)=\mu_i(H')=0$이 자동으로 성립하여 이등분 조건이 자명하게 충족되므로 결론이 이미 성립한다. 그렇지 않아 어떤 $\mu_i$이 양의 전체질량을 가진다면, 위의 두 극점 $u=(\pm 1,0,\ldots,0)$에서는 $\mu_i(H_u)\in\{0,\mu_i(\mathbb{R}^n)\}$이 서로 달라 $f(u)\neq f(-u)$이 되므로 앞에서 찾은 점 $u$는 이 극점일 수 없다. 따라서 $(u_1,\ldots,u_n)\neq 0$이고 $\{u_1x_1+\cdots+u_nx_n=u_0\}$은 $n$개의 측도 $\mu_1,\ldots,\mu_n$을 동시에 이등분하는 hyperplane이다.
:::

증명에서 antipodal 대칭은 두 반공간을 맞바꾸는 것으로 나타났으며, Borsuk–Ulam 정리가 제공하는 대척쌍 $u,-u$의 일치가 곧 두 반공간이 각 측도를 정확히 반씩 담는다는 이등분 조건이 되었다. 차원의 대응도 자연스럽다. $\mathbb{R}^n$의 affine hyperplane은 방향과 위치를 합쳐 $n$개의 자유도를 가지며, 이는 $S^n$을 매개변수 공간으로 삼아 $n$개의 이등분 조건을 동시에 맞추기에 꼭 맞는 크기이다.

## Lusternik–Schnirelmann covering 정리

두 번째 귀결은 구를 닫힌집합들로 덮을 때 나타나는 조합적 제약이다. Antipode를 피하는 closed covering이 얼마나 많은 조각을 필요로 하는가라는 물음에 Borsuk–Ulam 정리가 정확한 하한을 준다.

::: 정리 9 (Lusternik–Schnirelmann–Borsuk)
$S^n$이 $n+1$개의 닫힌집합 $A_1,\ldots,A_{n+1}$의 합집합으로 덮인다고 하자. 그럼 어떤 $A_j$은 대척쌍을 포함한다. 곧 $x,-x\in A_j$인 점 $x\in S^n$이 존재하는 $j$가 있다.
:::
::: 증명
비어 있는 $A_i$를 한 점으로 이루어진 집합으로 바꾸어도 이들은 여전히 $S^n$을 덮는 닫힌집합들이고, 한 점으로 이루어진 집합은 대척쌍을 포함하지 않으므로 결론도 달라지지 않는다. 따라서 모든 $A_i$가 비어 있지 않다고 가정해도 된다. 이제 처음 $n$개의 집합까지의 거리를 모아 연속함수

$$f:S^n\rightarrow\mathbb{R}^n;\qquad f(x)=\bigl(\operatorname{dist}(x,A_1),\ldots,\operatorname{dist}(x,A_n)\bigr)$$

을 정의하자. 각 $\operatorname{dist}(\cdot,A_i)$은 연속이므로 $f$도 연속이며, [정리 2](#thm2){: data-lid="uui4k" }의 (1)에 의하여 $f(x)=f(-x)$인 점 $x\in S^n$이 존재한다. 곧 모든 $1\leq i\leq n$에서 $\operatorname{dist}(x,A_i)=\operatorname{dist}(-x,A_i)$이다.

두 경우로 나눈다. 만일 어떤 $1\leq i\leq n$에서 $\operatorname{dist}(x,A_i)=0$이라면, $A_i$이 닫힌집합이므로 $x\in A_i$이고, 위의 등식에서 $\operatorname{dist}(-x,A_i)=0$이므로 $-x\in A_i$이다. 따라서 $A_i$이 대척쌍 $x,-x$을 포함한다.

반대로 모든 $1\leq i\leq n$에서 $\operatorname{dist}(x,A_i)>0$이라면, $x$와 $-x$ 둘 다 $A_1,\ldots,A_n$ 가운데 어느 것에도 속하지 않는다. 그런데 $A_1,\ldots,A_{n+1}$이 $S^n$을 덮으므로 $x\in A_{n+1}$이고 $-x\in A_{n+1}$이어야 한다. 따라서 이 경우에는 $A_{n+1}$이 대척쌍을 포함한다.
:::

정리 9의 조각 개수 $n+1$은 더 늘릴 수 없다는 의미에서 최적이다. 조각을 하나 더 허용하면 antipode를 완전히 피하는 closed covering이 실제로 존재하기 때문이다.

::: 예시 10
$S^n$은 대척쌍을 하나도 포함하지 않는 $n+2$개의 닫힌집합으로 덮인다. 원점을 interior에 품는 $(n+1)$-simplex $\Delta\subseteq\mathbb{R}^{n+1}$을 택하자. 가령 원점 중심의 정규 simplex를 잡으면 된다. 그 boundary $\partial\Delta$은 $n+2$개의 facet $F_0,\ldots,F_{n+1}$로 이루어지고, 원점이 interior에 있으므로 방사 projection

$$\pi:\partial\Delta\rightarrow S^n;\qquad\pi(y)=\frac{y}{\lvert y\rvert}$$

은 homeomorphism이다. 각 $C_j=\pi(F_j)$은 닫힌집합이고 $S^n$을 덮는다.

{% diagram Math/Algebraic_Topology/Borsuk_Ulam_Theorem-1.svg width="13.21em" alt="삼각형의 변을 원으로 방사 projection한 세 호" %}

이제 각 $C_j$이 대척쌍을 포함하지 않음을 보인다. 원점이 $\Delta$의 interior에 있으므로 각 facet $F_j$은 원점을 지나지 않는 affine hyperplane $\{y\mid\langle a_j,y\rangle=1\}$에 놓이며, $\Delta$의 interior는 $\langle a_j,\cdot\rangle<1$ 쪽에 있다. 만일 $v$와 $-v$이 둘 다 $C_j$에 속한다면, 어떤 양수 $s,t>0$에 대하여 $sv,-tv\in F_j$이므로 $\langle a_j,sv\rangle=1$과 $\langle a_j,-tv\rangle=1$이 성립한다. 앞의 식은 $\langle a_j,v\rangle=1/s>0$을, 뒤의 식은 $\langle a_j,v\rangle=-1/t<0$을 주어 서로 모순이다. 그러므로 어떤 $C_j$도 대척쌍을 담지 않으며, $n+2$개의 조각으로는 antipode를 완전히 피할 수 있다. 이로써 [정리 9](#thm9){: data-lid="5gxlc" }의 $n+1$이 최적임이 확인된다.
:::

## 구의 embedding 불가능성

마지막으로, Borsuk–Ulam 정리는 구가 한 차원 낮아 보이는 유클리드 공간에 들어갈 수 없다는 사실을 즉시 준다. Embedding이 있다면 그것은 특히 단사인 연속함수를 낳는데, Borsuk–Ulam 정리는 그러한 단사성을 대척쌍에서 곧바로 무너뜨린다.

::: 따름정리 11
$n\geq 1$에 대하여, $S^n$은 $\mathbb{R}^n$에 위상적으로 embedding되지 않는다. 곧 image 위로의 homeomorphism이 되는 연속 단사함수 $e:S^n\rightarrow\mathbb{R}^n$은 존재하지 않는다.
:::
::: 증명
그러한 embedding $e:S^n\rightarrow\mathbb{R}^n$이 존재한다고 하자. 특히 $e$은 연속함수이므로 [정리 2](#thm2){: data-lid="9twyb" }의 (1)에 의하여 $e(x)=e(-x)$인 점 $x\in S^n$이 존재한다. $n\geq 1$에서 $x\neq-x$이므로 이는 $e$의 단사성에 모순이다. 따라서 그러한 embedding은 존재하지 않는다.
:::

같은 논증은 embedding뿐 아니라 임의의 단사 연속함수 $S^n\rightarrow\mathbb{R}^n$의 비존재를 말해준다. 콤팩트 공간 $S^n$에서 Hausdorff space로 가는 단사 연속함수는 자동으로 image 위로의 homeomorphism이 되므로 embedding과 단사 연속함수는 이 맥락에서 사실상 같은 것이다. 결국 $S^n$의 대척 대합이 강제하는 $f(x)=f(-x)$이라는 한 점의 일치가, 구를 낮은 차원에 평탄하게 눕히려는 어떠한 시도도 좌절시키는 셈이다.

---

**참고문헌**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[Mat]** J. Matoušek, *Using the Borsuk–Ulam Theorem*. Springer, 2003.  
**[Mun]** J. R. Munkres, *Elements of Algebraic Topology*. Addison-Wesley, 1984.

---
