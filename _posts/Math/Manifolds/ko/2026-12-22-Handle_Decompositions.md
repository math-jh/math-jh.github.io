---
title: "Handle 분해"
description: "Morse function의 sublevel set이 critical value를 지나지 않으면 변하지 않고, critical point 하나를 지날 때 handle 하나가 붙는다는 것을 증명한다. 이로부터 manifold가 critical point마다 그 index를 차원으로 하는 cell을 하나씩 갖는 CW complex와 homotopy equivalent함을 보이고, compact manifold의 handle decomposition을 얻는다."
excerpt: "Gradient flow, critical point를 지날 때의 handle attachment와 homotopy type, CW complex 구조와 handle decomposition"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/handle_decompositions
sidebar: 
    nav: "manifolds-ko"

date: 2026-12-22
weight: 22
published: false

---

$m$차원 manifold $M$ 위의 함수 $f\in C^\infty(M)$과 $a\in\mathbb{R}$에 대하여, *sublevel set*을

$$M^a=f^{-1}((-\infty,a])=\{p\in M\mid f(p)\leq a\}$$

로 정의하자. $a$를 키우면 $M^a$는 점점 커져 $M$ 전체를 채운다. 이번 글에서는 $f$가 Morse function일 때 ([\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정의 3](/ko/math/symplectic_geometry/morse_stationary_phase#def3){: data-lid="bz23u" }) 이 과정에서 $M^a$가 어떻게 변하는지를 살펴본다. $a$가 critical value를 지나지 않는 동안 $M^a$는 diffeomorphism에 대하여 변하지 않으며, critical point 하나를 지날 때에는 그 점의 index에 의해 결정되는 모양의 조각이 하나 붙는다.

이 글에서 $D^k$는 $\mathbb{R}^k$의 closed unit disk $\{x\mid\lvert x\rvert\leq 1\}$을, $S^{k-1}$은 그 boundary를 뜻한다. $D^0$은 한 점이고 $S^{-1}=\emptyset$이다.

## Gradient flow

$M^a$들을 비교하기 위해서는 $f$가 감소하는 방향으로 $M$의 점들을 움직이면 된다. 이러한 방향을 하나 정하기 위하여 $M$에 Riemannian metric $g$를 고정한다. ([\[리만기하학\] §리만 계량, ⁋정의 1](/ko/math/riemannian_geometry/Riemannian_metric#def1){: data-lid="secz4" }) 각각의 coordinate system 위에서 $\mathbb{R}^m$의 표준적인 metric을 가져온 뒤 이들을 smooth partition of unity로 더하면 ([§미분다양체, §§Smooth partition of unity](/ko/math/manifolds/smooth_manifolds#smooth-partition-of-unity){: data-lid="cluwa" }), positive definite symmetric bilinear form들을 $0$ 이상이고 합이 $1$인 계수로 더한 것은 다시 positive definite이므로 이러한 $g$는 항상 존재한다.

::: 정의 1
$f\in C^\infty(M)$의 *gradient vector field* $\nabla f$는 모든 $p\in M$과 $v\in T_pM$에 대하여

$$g_p(\nabla f(p),v)=\dd{f_p}(v)$$

를 만족하는 유일한 벡터장이다. $f$의 *gradient flow*는 벡터장 $-\nabla f$의 flow이다.
:::

$\nabla f$의 좌표에 대한 성분은 $g$의 행렬의 역행렬을 $\dd{f}$의 성분에 곱한 것이므로 $\nabla f$는 $C^\infty$이다. $\nabla f(p)=0$인 것은 $p$가 critical point인 것과 같다. 또 $-\nabla f$의 integral curve $\gamma$에 대하여

$$\frac{\dd{}}{\dd{t}}f(\gamma(t))=\dd{f}(-\nabla f(\gamma(t)))=-\lvert\nabla f(\gamma(t))\rvert^2\leq 0$$

이므로 $f$는 gradient flow를 따라 감소한다.

우리는 아래에서 $M^a$를 [§경계가 있는 다양체, ⁋정의 2](/ko/math/manifolds/manifolds_with_boundary#def2){: data-lid="6xbyu" }의 의미에서 manifold with boundary로 볼 것이다.

::: 보조정리 2
$a$가 $f\in C^\infty(M)$의 regular value이면 $M^a$는 $f^{-1}(a)$를 boundary로 갖는 $m$차원 manifold with boundary이다.
:::
::: 증명
$\{f<a\}$는 $M$의 열린집합이다. $f(p)=a$이면 $\dd{f_p}\neq 0$이므로, [§부분다양체와 역함수 정리, ⁋따름정리 9](/ko/math/manifolds/submanifolds#cor9){: data-lid="m5dtc" }에 의해 $p$ 근방의 coordinate system $(x^1,\ldots,x^m)$ 중 $x^m=a-f$인 것이 존재한다. 이 coordinate system에서 $M^a$는 $x^m\geq 0$으로 주어지고 $f^{-1}(a)$는 $x^m=0$으로 주어진다.
:::

::: 보조정리 3
$M$ 위의 벡터장 $X$의 support가 compact이면 $X$는 complete이다.
:::
::: 증명
[§벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="4qnww" }에 의해 각각의 $p\in M$은 적당한 열린근방 $U_p$와 $\varepsilon_p>0$을 가져, $U_p$의 모든 점에서 시작하는 integral curve가 $(-\varepsilon_p,\varepsilon_p)$에서 정의된다. $\supp X$를 이러한 $U_p$ 유한 개로 덮고 대응되는 $\varepsilon_p$들의 최솟값을 $\varepsilon$이라 하자. $\supp X$ 밖의 점에서 시작하는 integral curve는 상수함수이므로, 모든 점에서 시작하는 integral curve가 $(-\varepsilon,\varepsilon)$에서 정의된다. 만일 어떤 maximal integral curve의 정의역이 위로 bounded라면, 그 상한과의 차이가 $\varepsilon$보다 작은 시각의 점에서 다시 시작하는 integral curve를 이어 붙여 정의역을 늘릴 수 있으므로 모순이다. 아래로 bounded인 경우도 같다.
:::

::: 정리 4
$f\in C^\infty(M)$과 $a<b$에 대하여, $f^{-1}([a,b])$가 compact이고 critical point를 포함하지 않는다 하자. 그럼 diffeomorphism $\Psi:M\rightarrow M$이 존재하여 $\Psi(M^b)=M^a$이다. 특히 $M^a$와 $M^b$는 diffeomorphic하다. 또 $M^a$는 $M^b$의 strong deformation retract이다.
:::
::: 증명
$\Crit(f)$는 닫힌집합이고 $M$은 locally compact이므로, compact set $f^{-1}([a,b])$의 근방 중 compact이고 critical point를 포함하지 않는 것이 존재한다. [§Sard 정리와 횡단성, ⁋보조정리 11](/ko/math/manifolds/transversality#lem11){: data-lid="4u6x1" }의 함수 유한 개 $\chi_1,\ldots,\chi_l$을 그 support가 모두 이 근방의 interior에 포함되고 $\chi_i^{-1}(1)$들이 $f^{-1}([a,b])$를 덮도록 택한 후 $\chi=1-\prod_i(1-\chi_i)$라 하면, $\chi:M\rightarrow[0,1]$은 $f^{-1}([a,b])$에서 $1$이고 support가 compact이며 $\supp\chi$는 critical point를 포함하지 않는다. 따라서

$$X=-\chi\frac{\nabla f}{\lvert\nabla f\rvert^2}$$

은 support가 compact인 $C^\infty$ 벡터장이고, [보조정리 3](#lem3){: data-lid="q9b66" }에 의해 그 flow $\phi^t$는 모든 $t\in\mathbb{R}$에서 정의된 $M$의 diffeomorphism이다. $Xf=-\chi$이므로 임의의 $p\in M$에 대하여

$$-1\leq\frac{\dd{}}{\dd{t}}f(\phi^t(p))\leq 0$$

이고, $f(\phi^t(p))\in[a,b]$인 동안에는 이 값이 정확히 $-1$이다.

$\Psi=\phi^{b-a}$라 하자. $f(p)\leq a$이면 $f(\Psi(p))\leq a$이고, $a\leq f(p)\leq b$이면 $f(\phi^t(p))$는 $t=f(p)-a\leq b-a$일 때 $a$에 도달하므로 $f(\Psi(p))\leq a$이다. 거꾸로 $f(q)\leq a$이면 $f(\Psi^{-1}(q))\leq f(q)+(b-a)\leq b$이다. 따라서 $\Psi(M^b)=M^a$이다.

마지막으로 $0\leq t\leq 1$에 대하여 $r_t:M^b\rightarrow M^b$를

$$r_t(p)=\begin{cases}p&f(p)\leq a\\\phi^{t(f(p)-a)}(p)&a\leq f(p)\leq b\end{cases}$$

로 정의하면, 이는 $(p,t)$에 대하여 연속이고 $r_0$은 identity, $r_1(M^b)=M^a$이며 모든 $r_t$는 $M^a$의 점을 고정한다. 따라서 $M^a$는 $M^b$의 strong deformation retract이다. ([\[대수적 위상수학\] §호모토피, ⁋정의 9](/ko/math/algebraic_topology/homotopy#def9){: data-lid="3ef26" })
:::

::: 예시 5
[정리 4](#thm4){: data-lid="uelke" }에서 $f^{-1}([a,b])$가 compact라는 가정은 생략할 수 없다. $M=\mathbb{R}^2\setminus\{0\}$ 위에서 첫째 좌표 $f(x,y)=x$를 생각하면 $f$는 critical point를 갖지 않는다. 그러나 $M^{-1}=\{x\leq -1\}$은 contractible이고, $M^1=\{x\leq 1\}\setminus\{0\}$은 원점을 중심으로 하는 반지름 $1/2$인 원과 homotopically equivalent하므로 $M^{-1}$과 $M^1$은 homotopically equivalent하지 않다. 이 경우 벡터장 $-\partial/\partial x$를 따라 $x$축의 양의 부분에 있는 점들을 움직이면 유한한 시간 안에 $M$에 속하지 않는 원점에 도달하므로, 정리의 증명에서 사용한 flow가 정의되지 않는다.
:::

## Handle

이제 critical point를 지날 때 더해지는 조각을 정의한다.

::: 정의 6
$N$이 $m$차원 manifold with boundary이고 $0\leq\lambda\leq m$이라 하자. Embedding

$$\varphi:S^{\lambda-1}\times D^{m-\lambda}\rightarrow\partial N$$

에 대하여, 분리합집합 $N\sqcup(D^\lambda\times D^{m-\lambda})$에서 모든 $z\in S^{\lambda-1}\times D^{m-\lambda}$를 $\varphi(z)$와 동일시하여 얻은 quotient space를 $N\cup_\varphi(D^\lambda\times D^{m-\lambda})$로 적는다. 이를 $N$에 *attaching map* $\varphi$를 통해 *$\lambda$-handle*을 붙인 공간이라 부른다. $D^\lambda\times\{0\}$을 이 handle의 *core*, $\{0\}\times D^{m-\lambda}$를 *cocore*라 부른다.
:::

$\lambda=0$이면 $S^{-1}=\emptyset$이므로 $0$-handle을 붙이는 것은 $D^m$과의 분리합집합을 취하는 것이다. $\lambda=m\geq 2$이면 $\varphi$의 image는 $\partial N$의 component이고, $m$-handle을 붙이는 것은 $S^{m-1}$과 diffeomorphic한 이 component를 $D^m$으로 메우는 것이다.

Handle을 붙인 공간은 위상공간으로서 정의된 것이고, 여기에는 미분구조에 대한 문제가 남아 있다. $D^\lambda\times D^{m-\lambda}$는 $S^{\lambda-1}\times S^{m-\lambda-1}$의 점에서 두 boundary $S^{\lambda-1}\times D^{m-\lambda}$와 $D^\lambda\times S^{m-\lambda-1}$이 만나므로 manifold with boundary가 아니고, $N$에 handle을 붙인 공간도 $\varphi(S^{\lambda-1}\times S^{m-\lambda-1})$의 점들에서 꺾여 있다. 이 집합을 *corner*라 부르자. Corner 밖에서는 $N$과 handle의 미분구조가 있으나, corner에서는 이를 매끄럽게 만든 manifold with boundary를 따로 정해 주어야 한다.

{% diagram Math/Manifolds/Handle_Decompositions-1.svg width="37.24em" alt="2차원 manifold N에 1-handle을 붙인 공간: 왼쪽은 네 개의 corner가 있는 부착이고, 오른쪽은 corner를 매끄럽게 한 manifold N'이다" %}

우리는 다음의 의미로 이를 다룬다. 두 $m$차원 manifold with boundary $N,N'$에 대하여, 적당한 attaching map $\varphi$와 homeomorphism

$$\Theta:N\cup_\varphi(D^\lambda\times D^{m-\lambda})\rightarrow N'$$

이 존재하여, $\Theta$를 $N$과 $D^\lambda\times D^{m-\lambda}$로 각각 제한한 것이 corner 밖에서 $C^\infty$이고 모든 점에서의 미분이 isomorphism일 때, $N'$이 *$N$에 $\lambda$-handle을 붙여 얻어진다*고 말한다. $N$이나 $N'$을 diffeomorphic한 것으로 바꾸어도 이 성질은 변하지 않는다. 아래에서 $N'$은 항상 구체적으로 주어지므로, corner를 매끄럽게 만드는 방법이 유일한지는 사용하지 않는다.

## Critical point에서의 handle attachment

::: 정리 7
$f\in C^\infty(M)$의 critical point $p$가 nondegenerate이고 index가 $\lambda$라 하고, $c=f(p)$라 하자. 적당한 $\varepsilon_0>0$에 대하여 $f^{-1}([c-\varepsilon_0,c+\varepsilon_0])$이 compact이고 $p$ 외의 critical point를 포함하지 않는다면, 충분히 작은 모든 $\varepsilon>0$에 대하여 $M^{c+\varepsilon}$은 $M^{c-\varepsilon}$에 $\lambda$-handle을 붙여 얻어진다.
:::
::: 증명
[\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정리 6](/ko/math/symplectic_geometry/morse_stationary_phase#thm6){: data-lid="kq7jw" }에 의해 $p$의 열린근방 $U$와, $p$를 원점으로 보내는 coordinate system $(x,y):U\rightarrow\mathbb{R}^\lambda\times\mathbb{R}^{m-\lambda}$가 존재하여 $U$에서

$$f=c-\xi+\eta,\qquad\xi=\lvert x\rvert^2,\quad\eta=\lvert y\rvert^2$$

이다. $\varepsilon<\varepsilon_0$을 원점을 중심으로 하는 반지름 $\sqrt{2\varepsilon}$인 닫힌 공이 $U$의 image에 포함되도록 작게 택하고, $U$에서 $r=\xi+2\eta$라 하자. $\{r\leq 2\varepsilon\}$은 이 닫힌 공에 포함되므로 $M$의 compact set이다.

우리는 $f$를 $p$의 근방에서만 줄여, $\{F\leq c+\varepsilon\}=M^{c+\varepsilon}$이면서 $F(p)<c-\varepsilon$인 함수 $F$를 만든다. 그럼 $F$는 $c-\varepsilon$과 $c+\varepsilon$ 사이에서 critical value를 갖지 않으므로 [정리 4](#thm4){: data-lid="ho9by" }에 의해 $M^{c+\varepsilon}$은 $\{F\leq c-\varepsilon\}$과 diffeomorphic하고, 이 집합과 $M^{c-\varepsilon}$의 차이가 handle임을 보이면 된다.

**1단계: 함수의 수정.** $t>0$에서 $\theta(t)=e^{-1/t}$, $t\leq 0$에서 $\theta(t)=0$이라 하고

$$\beta(t)=\frac{3}{4}\frac{\theta(2\varepsilon-t)}{\theta(2\varepsilon-t)+\theta(t-5\varepsilon/3)},\qquad\mu(t)=\int_t^{2\varepsilon}\beta(t')\dd{t'}$$

라 하자. $\beta$는 $C^\infty$이고, $t\leq 5\varepsilon/3$에서 $3/4$, $t<2\varepsilon$에서 양수, $t\geq 2\varepsilon$에서 $0$이다. 따라서 $-3/4\leq\mu'\leq 0$이고, $\mu$는 $t<2\varepsilon$에서 양수, $t\geq 2\varepsilon$에서 $0$이며

$$\mu(t)\geq\frac{5}{4}\varepsilon-\frac{3}{4}t\qquad(t\leq 5\varepsilon/3)\tag{1}$$

이다. $U$에서 $F=f-\mu(r)$, $U$ 밖에서 $F=f$로 정의하면 $\{r\leq 2\varepsilon\}$이 compact이므로 $F\in C^\infty(M)$이고, $F\leq f$이다. $F$는 다음 세 성질을 갖는다.

첫째로 $F^{-1}((-\infty,c+\varepsilon])=M^{c+\varepsilon}$이다. $F\neq f$인 점에서는 $r<2\varepsilon$이므로 $f=c-\xi+\eta\leq c+r/2<c+\varepsilon$이고, 이 점은 양변 모두에 속하기 때문이다. 둘째로 $\Crit(F)=\Crit(f)$이다. $U$에서

$$\dd{F}=-(1+\mu'(r))\dd{\xi}+(1-2\mu'(r))\dd{\eta}$$

이고 두 계수의 부호는 각각 음과 양이므로, $\dd{F}=0$인 것은 $x=0$이고 $y=0$인 것과 같다. 셋째로 $F^{-1}([c-\varepsilon,c+\varepsilon])$은 compact이고 critical point를 포함하지 않는다. $F\leq f$와 첫째 성질로부터 이 집합은 $f^{-1}([c-\varepsilon,c+\varepsilon])$의 closed subset이므로 compact이고, 이 집합이 포함할 수 있는 critical point는 $p$뿐인데 (1)에 의해 $F(p)=c-\mu(0)\leq c-5\varepsilon/4<c-\varepsilon$이기 때문이다.

$N'=F^{-1}((-\infty,c-\varepsilon])$이라 하면, [정리 4](#thm4){: data-lid="x717p" }를 $F$에 적용하여 $M^{c+\varepsilon}$과 $N'$이 diffeomorphic함을 안다. 따라서 $N'$이 $M^{c-\varepsilon}$에 $\lambda$-handle을 붙여 얻어짐을 보이면 충분하다.

**2단계: 더해진 영역.** $F\leq f$이므로 $M^{c-\varepsilon}\subseteq N'$이다. $f>c-\varepsilon\geq F$인 점은 $\mu(r)>0$, 즉 $r<2\varepsilon$을 만족하므로

$$H=\{r\leq 2\varepsilon, F\leq c-\varepsilon\leq f\}$$

라 하면 $N'=M^{c-\varepsilon}\cup H$이다. 다음 그림은 $m=2$, $\lambda=1$인 경우이다.

{% diagram Math/Manifolds/Handle_Decompositions-2.svg width="26.14em" alt="critical point 근방의 좌표평면: 좌우의 영역이 f가 c-ε 이하인 부분이고, 가운데의 영역 H는 F가 c-ε 이하가 되면서 새로 더해지는 부분이다" %}

$U$에서

$$A=f-(c-\varepsilon)=\eta-\xi+\varepsilon,\qquad B=(c-\varepsilon)-F=\mu(r)-A$$

라 하면 $H$는 $r\leq 2\varepsilon$, $A\geq 0$, $B\geq 0$으로 주어진다. $A+B=\mu(r)$이므로 $H$의 점에서 $r=2\varepsilon$인 것은 $A=B=0$인 것과 같다. 이러한 점들의 집합을 $K$라 하자.

$H$를 handle과 동일시할 때 $B$를 그대로 사용하면, $A=0$에서 $B=\mu(r)$이고 $\mu$의 모든 계수의 도함수가 $r=2\varepsilon$에서 $0$이므로 attaching map이 corner에서 $C^\infty$가 되지 않는다. 이를 피하기 위해 $B$에 양의 함수를 곱하여 $A=0$에서 $2\varepsilon-r$이 되도록 한다. 즉 $H$에서 정의된 함수 $\tilde{B}$를 $K$ 밖에서

$$\tilde{B}=\frac{B}{\mu(r)}(2\varepsilon-r)=\left(1-\frac{A}{\mu(r)}\right)(2\varepsilon-r)$$

이고 $K$에서 $0$인 것으로 정의하자. $0\leq\tilde{B}\leq 2\varepsilon-r$이므로 $\tilde{B}$는 연속이다.

**3단계: Handle과의 동일시.** 다음의 함수

$$\Phi:H\rightarrow D^\lambda\times D^{m-\lambda},\qquad\Phi(x,y)=\left(\frac{x}{\sqrt{\varepsilon+\eta}},\frac{y}{\sqrt{\eta+\tilde{B}}}\right)$$

가 homeomorphism이고, $K$ 밖에서 $\Phi$와 $\Phi^{-1}$이 모두 $C^\infty$임을 보인다. $\Phi$의 두 성분의 길이의 제곱을

$$s=\frac{\xi}{\varepsilon+\eta},\qquad\tau=\frac{\eta}{\eta+\tilde{B}}$$

라 하자. $1-s=A/(\varepsilon+\eta)$이므로 $H$에서 $0\leq s\leq 1$이고, $s=1$인 것은 $A=0$인 것과 같다. $\tau$의 분모가 $0$이 아님은 곧 확인한다.

$s\in[0,1]$을 고정하고 $\xi=s(\varepsilon+\eta)$로 두면, $A=(1-s)(\varepsilon+\eta)$와 $r=s\varepsilon+(s+2)\eta$는 $\eta$의 함수이다. $s<1$이면 $B=\mu(r)-A$는 $\eta$에 대하여 순감소한다. $\eta=0$에서는 (1)에 의해

$$B\geq\frac{5}{4}\varepsilon-\frac{3}{4}s\varepsilon-(1-s)\varepsilon>0$$

이고, $r=2\varepsilon$일 때에는 $B=-A<0$이다. 따라서 $B(\eta_s)=0$인 $\eta_s>0$이 유일하게 존재하고, 이 $s$에 대응되는 $H$의 점들은 $0\leq\eta\leq\eta_s$로 주어진다. $s=1$이면 $A=0$이고 $\tilde{B}=2\varepsilon-r=\varepsilon-3\eta$이므로, $\eta_1=\varepsilon/3$이라 하면 마찬가지로 $H$의 점들은 $0\leq\eta\leq\eta_1$로 주어진다. 어느 경우에나 $A/\mu(r)$는 $\eta$에 대하여 감소하지 않으므로 $\tilde{B}$는 $[0,\eta_s]$에서 순감소하고, $\tilde{B}$는 $\eta<\eta_s$에서 양수, $\eta=\eta_s$에서 $0$이다. 따라서 $\eta+\tilde{B}>0$이고, $\tau$는 $\eta$에 대하여 $[0,\eta_s]$에서 $[0,1]$로의 전단사인 순증가함수이다.

이제 $(u,v)\in D^\lambda\times D^{m-\lambda}$가 주어지면 $s=\lvert u\rvert^2$, $\tau=\lvert v\rvert^2$으로부터 $\eta$와 $\xi$가 유일하게 정해지고, $\Phi(x,y)=(u,v)$의 해는

$$x=\sqrt{\varepsilon+\eta}u,\qquad y=\sqrt{\eta+\tilde{B}}v$$

뿐이다. 따라서 $\Phi$는 전단사함수이고, $H$가 compact이므로 [\[위상수학\] §옹골공간, ⁋명제 9](/ko/math/topology/compact_spaces#prop9){: data-lid="5pltl" }에 의해 homeomorphism이다. $K$ 밖에서는 $\mu(r)>0$이므로 $\tilde{B}$와 $\Phi$는 $C^\infty$이다. 또 $\eta$는 $(s,\tau)$로부터 방정식

$$\tau(\eta+\tilde{B}(s,\eta))-\eta=0$$

으로 정해지는데, $K$ 밖에서 $\partial\tilde{B}/\partial\eta<0$이므로 좌변의 $\eta$에 대한 편미분 $\tau(1+\partial\tilde{B}/\partial\eta)-1$은 음수이다. 실제로 $\partial\tilde{B}/\partial\eta$는 $0$ 이하인 두 항

$$-(s+2)\left(1-\frac{A}{\mu(r)}\right),\qquad-(2\varepsilon-r)\frac{\partial}{\partial\eta}\left(\frac{A}{\mu(r)}\right)$$

의 합이고, $B>0$이면 첫째 항이, $B=0$이면 $K$ 밖에서 $s<1$이므로 둘째 항이 음수이다. 따라서 음함수 정리에 의해 $\eta$는 $(s,\tau)$의 $C^\infty$ 함수이고, $\Phi^{-1}$은 $\Phi(K)$ 밖에서 $C^\infty$이다.

**4단계: Attaching map.** $M^{c-\varepsilon}\cap H$는 $H$에서 $A=0$, 즉 $s=1$인 부분이므로 $\Phi$에 의해 $S^{\lambda-1}\times D^{m-\lambda}$와 대응된다. $s=1$에서 $\tilde{B}=\varepsilon-3\eta$이므로 $\tau=\eta/(\varepsilon-2\eta)$이고, 이를 풀면 $\eta=\varepsilon\tau/(1+2\tau)$이다. 따라서 $\Phi^{-1}$을 $S^{\lambda-1}\times D^{m-\lambda}$로 제한한 함수는

$$\varphi(u,v)=\sqrt{\frac{\varepsilon}{1+2\lvert v\rvert^2}}\left(\sqrt{1+3\lvert v\rvert^2}u,v\right)$$

이다. 이는 $\lvert v\rvert=1$인 점들을 포함하여 $C^\infty$이고, 그 image는 $f^{-1}(c-\varepsilon)=\partial M^{c-\varepsilon}$에 속한다. $\varphi$의 image에서 $u=x/\lvert x\rvert$이고 $\eta=\lvert y\rvert^2\leq\varepsilon/3$일 때 $v=y/\sqrt{\varepsilon-2\lvert y\rvert^2}$이므로 $\varphi$는 $C^\infty$인 왼쪽 역함수를 갖고, 따라서 $\varphi:S^{\lambda-1}\times D^{m-\lambda}\rightarrow\partial M^{c-\varepsilon}$은 embedding이다.

$\Theta$를 $M^{c-\varepsilon}$에서 inclusion, $D^\lambda\times D^{m-\lambda}$에서 $\Phi^{-1}$로 정의하면, 이는 잘 정의된 연속인 전단사함수

$$\Theta:M^{c-\varepsilon}\cup_\varphi(D^\lambda\times D^{m-\lambda})\rightarrow N'$$

이다. $M^{c-\varepsilon}$과 $H$가 $N'$의 닫힌집합이므로 $\Theta$는 closed map이고, 따라서 homeomorphism이다. 또 $K=\varphi(S^{\lambda-1}\times S^{m-\lambda-1})$이므로 $\Theta$는 corner 밖에서 요구되는 조건을 만족한다.
:::

위의 증명에서 $\lambda=0$이거나 $\lambda=m$이면 $x$ 또는 $y$가 없으므로 $s$ 또는 $\tau$에 대한 부분을 생략하면 된다. 이 때 $K=\emptyset$이다.

$a<c<b$이고 $f^{-1}([a,b])$가 compact이며 $p$ 외의 critical point를 포함하지 않으면, [정리 4](#thm4){: data-lid="025wt" }에 의해 $M^a$와 $M^{c-\varepsilon}$, $M^{c+\varepsilon}$과 $M^b$가 각각 diffeomorphic하므로 $M^b$는 $M^a$에 $\lambda$-handle을 붙여 얻어진다.

Handle의 homotopy type은 core만으로 정해진다. 연속함수 $\varphi_0:S^{\lambda-1}\rightarrow X$에 대하여, $X$에 $\varphi_0$을 attaching map으로 하여 $\lambda$-cell을 하나 붙인 공간을 $X\cup_{\varphi_0}D^\lambda$로 적는다. ([\[대수적 위상수학\] §CW 복체, §§CW complex의 정의](/ko/math/algebraic_topology/cw_complexes#cw-complex의-정의){: data-lid="n2alu" })

::: 따름정리 8
[정리 7](#thm7){: data-lid="ydou1" }의 상황에서, $M^{c+\varepsilon}$은 $M^{c-\varepsilon}$에 $\lambda$-cell을 하나 붙인 공간과 homotopically equivalent하다. 이 때 cell의 attaching map은 $\varphi_0(u)=\varphi(u,0)$이다.
:::
::: 증명
$D^\lambda\times D^{m-\lambda}$에서 부분공간 $(D^\lambda\times\{0\})\cup(S^{\lambda-1}\times D^{m-\lambda})$로의 함수 $\rho$를

$$\rho(u,v)=\begin{cases}\left(\frac{2}{2-\lvert v\rvert}u,0\right)&\lvert u\rvert\leq 1-\lvert v\rvert/2\\\left(\frac{u}{\lvert u\rvert},\left(2-\frac{2-\lvert v\rvert}{\lvert u\rvert}\right)\frac{v}{\lvert v\rvert}\right)&\lvert u\rvert\geq 1-\lvert v\rvert/2\end{cases}$$

로 정의하자. $\lvert u\rvert=1-\lvert v\rvert/2$이면 두 식은 모두 $(u/\lvert u\rvert,0)$이고, $v\rightarrow 0$일 때 둘째 식의 둘째 성분의 길이는 $\lvert v\rvert$ 이하이므로 $\rho$는 연속이다. $\rho$는 위의 부분공간의 점을 고정하고, $D^\lambda\times D^{m-\lambda}$는 convex이므로 $(z,t)\mapsto(1-t)z+t\rho(z)$는 이 부분공간으로의 strong deformation retraction이다. 이는 $S^{\lambda-1}\times D^{m-\lambda}$의 점을 고정하므로, $M^{c-\varepsilon}$에서의 identity와 함께 $M^{c-\varepsilon}\cup_\varphi(D^\lambda\times D^{m-\lambda})$에서 $M^{c-\varepsilon}\cup_{\varphi_0}D^\lambda$로의 strong deformation retraction을 정의한다. 이제 [정리 7](#thm7){: data-lid="zu1d8" }을 적용하면 된다.
:::

## CW complex로서의 homotopy type

Cell이 유한 개인 CW complex를 *finite CW complex*라 부르자. ([\[대수적 위상수학\] §CW 복체, ⁋정의 1](/ko/math/algebraic_topology/cw_complexes#def1){: data-lid="zwih8" }) CW complex $X$의 $k$-skeleton은 $X^k$로 적는다. $f$의 critical point를 하나씩 지날 때마다 cell이 하나씩 붙으므로 $M$이 이러한 공간과 homotopically equivalent할 것으로 기대할 수 있다. 다만 [따름정리 8](#cor8){: data-lid="33nne" }은 $M^{c-\varepsilon}$ 자체에 cell을 붙이는 것이고, 그 attaching map의 image가 낮은 차원의 cell들에 포함된다는 보장도 없다. 다음 두 보조정리가 이를 해결한다.

::: 보조정리 9
$\lambda\geq 1$이라 하자.

1. 두 연속함수 $\varphi_0,\varphi_1:S^{\lambda-1}\rightarrow X$가 homotopic하면, $X\cup_{\varphi_0}D^\lambda$와 $X\cup_{\varphi_1}D^\lambda$는 homotopically equivalent하다.
2. $h:X\rightarrow Y$가 homotopy equivalence이면, 임의의 연속함수 $\varphi:S^{\lambda-1}\rightarrow X$에 대하여 $X\cup_\varphi D^\lambda$와 $Y\cup_{h\circ\varphi}D^\lambda$는 homotopically equivalent하다.
:::
::: 증명
$D^\lambda$의 점을 $tu$ ($0\leq t\leq 1$, $u\in S^{\lambda-1}$)로 적는다.

1. 이는 [\[대수적 위상수학\] §CW 복체, ⁋따름정리 8](/ko/math/algebraic_topology/cw_complexes#cor8){: data-lid="f1usi" }의 둘째 결과이지만, 아래에서 homotopy equivalence의 구체적인 식이 필요하므로 이를 직접 적는다. $(\varphi_t)$가 $\varphi_0$과 $\varphi_1$ 사이의 homotopy라 하자. $k:X\cup_{\varphi_0}D^\lambda\rightarrow X\cup_{\varphi_1}D^\lambda$를 $X$에서 identity이고

    $$k(tu)=\begin{cases}2tu&0\leq t\leq 1/2\\\varphi_{2-2t}(u)&1/2\leq t\leq 1\end{cases}$$

    인 함수로 정의하면, $t=1/2$과 $t=1$에서의 동일시에 의해 $k$는 잘 정의된 연속함수이다. $\varphi_t$ 대신 $\varphi_{1-t}$를 사용하여 반대방향의 함수 $l$을 같은 방식으로 정의하자. $0\leq\sigma\leq 1$에 대하여 $X$에서 identity이고 $D^\lambda$에서

    $$H_\sigma(tu)=\begin{cases}(4-3\sigma)tu&0\leq t\leq\frac{1}{4-3\sigma}\\\varphi_{(4-3\sigma)t-1}(u)&\frac{1}{4-3\sigma}\leq t\leq\frac{2-\sigma}{4-3\sigma}\\\varphi_{(4-3\sigma)(1-t)/2}(u)&\frac{2-\sigma}{4-3\sigma}\leq t\leq 1\end{cases}$$

    인 함수 $H_\sigma:X\cup_{\varphi_0}D^\lambda\rightarrow X\cup_{\varphi_0}D^\lambda$를 생각하자. $t=(2-\sigma)/(4-3\sigma)$에서 둘째 식과 셋째 식은 모두 $\varphi_{1-\sigma}(u)$이므로 이는 잘 정의되고, $H_0=l\circ k$, $H_1=\id$이다. 대칭성에 의해 $k\circ l$도 identity와 homotopic하다.
2. $H:X\cup_\varphi D^\lambda\rightarrow Y\cup_{h\circ\varphi}D^\lambda$를 $X$에서 $h$, $D^\lambda$에서 identity인 함수라 하자. $h$의 homotopy inverse $h':Y\rightarrow X$에 대하여, $H':Y\cup_{h\circ\varphi}D^\lambda\rightarrow X\cup_{h'\circ h\circ\varphi}D^\lambda$를 $Y$에서 $h'$, $D^\lambda$에서 identity인 함수라 하자. $h'\circ h$에서 $\id_X$로의 homotopy $(h_t)$를 택하면 $(h_t\circ\varphi)$는 $h'\circ h\circ\varphi$에서 $\varphi$로의 homotopy이고, 이로부터 첫째 결과의 증명에서와 같이 homotopy equivalence $k:X\cup_{h'\circ h\circ\varphi}D^\lambda\rightarrow X\cup_\varphi D^\lambda$를 얻는다. $0\leq\sigma\leq 1$에 대하여 $X$에서 $h_\sigma$이고 $D^\lambda$에서

    $$q_\sigma(tu)=\begin{cases}\frac{2}{1+\sigma}tu&0\leq t\leq\frac{1+\sigma}{2}\\h_{2-2t+\sigma}(\varphi(u))&\frac{1+\sigma}{2}\leq t\leq 1\end{cases}$$

    인 함수 $q_\sigma$는 잘 정의되고, $q_0=k\circ H'\circ H$와 $q_1=\id$ 사이의 homotopy이다. 따라서 $H$는 homotopy에 대하여 왼쪽 역 $k\circ H'$을 갖는다. 이 논증은 임의의 homotopy equivalence에 대하여 성립하므로, $h'$에 적용하면 $H'$도 homotopy에 대하여 왼쪽 역을 갖는다.

    $k$가 homotopy equivalence이고 $k\circ(H'\circ H)$가 identity와 homotopic하므로, $H'\circ H$는 $k$의 homotopy inverse이고 $(H'\circ H)\circ k$는 identity와 homotopic하다. 즉 $H'$은 homotopy에 대하여 오른쪽 역 $H\circ k$를 갖는다. $H'$은 왼쪽 역도 가지므로 homotopy equivalence이고, $H'\circ H$와 $H'$이 homotopy equivalence이므로 $H$도 homotopy equivalence이다.
:::

::: 보조정리 10
$\lambda\geq 1$이고 $Y$가 finite CW complex이면, 임의의 연속함수 $\psi:S^{\lambda-1}\rightarrow Y$는 image가 $Y^{\lambda-1}$에 포함되는 함수와 homotopic하다.
:::
::: 증명
$S^{\lambda-1}$은 차원이 $\lambda-1$인 CW complex이다. $\lambda\geq 2$이면 $0$-cell 하나에 $(\lambda-1)$-cell 하나를 붙인 것이고, $\lambda=1$이면 두 개의 $0$-cell이다. 따라서 [\[대수적 위상수학\] §CW 복체, ⁋정리 18](/ko/math/algebraic_topology/cw_complexes#thm18){: data-lid="gx1qt" }에 의해 $\psi$는 cellular map과 homotopic하고, cellular map은 $S^{\lambda-1}$을 $Y^{\lambda-1}$로 보낸다.
:::

::: 정리 11
Morse function $f:M\rightarrow\mathbb{R}$에 대하여, 모든 $M^a$가 compact라 하자.

1. $f$의 임의의 regular value $a$에 대하여, $M^a$는 $f$의 $M^a$에 속하는 index $\lambda$인 critical point 하나마다 $\lambda$-cell을 하나씩 갖는 finite CW complex와 homotopically equivalent하다.
2. $f$의 critical point가 유한 개이면, $M$은 index $\lambda$인 critical point 하나마다 $\lambda$-cell을 하나씩 갖는 finite CW complex와 homotopically equivalent하다.
:::
::: 증명
1. 우선 $M^a$의 서로 다른 critical point들이 서로 다른 critical value를 갖는다고 가정해도 됨을 보인다. $M^{a+1}$은 유한 개의 critical point만을 포함하므로, $[a-\varepsilon,a+\varepsilon]$이 critical value를 포함하지 않도록 하는 $0<\varepsilon<1$이 존재한다. [§Morse function, ⁋명제 8](/ko/math/manifolds/morse_functions#prop8){: data-lid="n6834" }을 열린집합 $O=\{\lvert f-a\rvert>\varepsilon\}$과 $\varepsilon$에 적용하여 Morse function $g$를 얻자. $f<a-\varepsilon$이면 $g<a$이고 $f>a+\varepsilon$이면 $g>a$이며, 그 밖의 점에서는 $g=f$이므로 $\{g\leq a\}=M^a$이다. 또 $g\geq f-\varepsilon$이므로 $\{g\leq b\}$는 항상 $M^{b+\varepsilon}$의 closed subset이고, 따라서 compact이다. $g$는 $f$와 critical point 및 그 index가 같으므로 $f$를 $g$로 바꾸어도 된다.

    이제 $M^a$에 속하는 critical value들을 $c_1<\cdots<c_k$라 하고 $a_0<c_1<a_1<c_2<\cdots<c_k<a_k=a$라 하자. $M\neq\emptyset$이면 $f$는 최솟값을 갖고 이는 critical value이므로 $M^{a_0}=\emptyset$이다. $M^{a_{i-1}}$에서 finite CW complex $Y$로의 homotopy equivalence $h$가 존재한다 하고, $c_i$에 대응되는 critical point의 index를 $\lambda$라 하자. [정리 4](#thm4){: data-lid="4m6f7" }와 [따름정리 8](#cor8){: data-lid="ilmo6" }에 의해 $M^{a_i}$는 어떤 연속함수 $\varphi_0:S^{\lambda-1}\rightarrow M^{a_{i-1}}$에 대하여 $M^{a_{i-1}}\cup_{\varphi_0}D^\lambda$와 homotopically equivalent하다. $\lambda=0$이면 이는 $Y$와 한 점의 분리합집합과 homotopically equivalent하다. $\lambda\geq 1$이면 [보조정리 10](#lem10){: data-lid="shm8v" }에 의해 $h\circ\varphi_0$과 homotopic하고 image가 $Y^{\lambda-1}$에 포함되는 $\psi$가 존재하고, [보조정리 9](#lem9){: data-lid="1cgsg" }에 의해

    $$M^{a_{i-1}}\cup_{\varphi_0}D^\lambda\simeq Y\cup_{h\circ\varphi_0}D^\lambda\simeq Y\cup_\psi D^\lambda$$

    이다. $\psi$의 image가 $Y^{\lambda-1}$에 포함되므로 $Y\cup_\psi D^\lambda$는 $Y$에 $\lambda$-cell을 하나 추가한 finite CW complex이다. 이를 $i=1,\ldots,k$에 대하여 반복하면 된다.
2. $a$를 모든 critical value보다 크게 택하자. $\{f>a'\}$이 critical point를 포함하지 않는 $a'<a$를 택하고, $\{f\geq a\}$에서 $1$이며 $\{f\leq a'\}$의 근방에서 $0$인 $C^\infty$ 함수 $\chi:M\rightarrow[0,1]$에 대하여 $X=-\chi\nabla f/\lvert\nabla f\rvert^2$이라 하자. $X$의 integral curve를 따라 $f$는 증가하지 않으므로, $p$에서 시작하는 integral curve는 $t\geq 0$에서 compact set $M^{f(p)}$에 머무르고 따라서 모든 $t\geq 0$에 대하여 정의된다. 이제 [정리 4](#thm4){: data-lid="3pf4g" }의 증명에서와 같이 $f(p)\geq a$인 점에서 $r_t(p)=\phi^{t(f(p)-a)}(p)$, $M^a$에서 $r_t(p)=p$로 정의하면 $M^a$는 $M$의 strong deformation retract이고, 첫째 결과에 의해 원하는 결과를 얻는다.
:::

$M$이 compact이면 가정은 항상 성립하므로, compact manifold 위의 Morse function은 $M$의 homotopy type에 대한 CW complex를 준다. 다만 critical point와 index만으로는 cell의 개수와 차원만이 정해지고, attaching map은 정해지지 않는다.

::: 예시 12
[§Morse function, ⁋예시 7](/ko/math/manifolds/morse_functions#ex7){: data-lid="wr2kt" }의 $\CP^n$ 위의 Morse function $f$는 index가 $0,2,\ldots,2n$인 critical point를 하나씩 갖는다. 따라서 $\CP^n$은 $0,2,\ldots,2n$차원의 cell을 하나씩 갖는 CW complex와 homotopically equivalent하다. 이 경우에는 sublevel set을 직접 볼 수 있다. $c_j<a<c_{j+1}$이라 하고, $z=(z',z'')$에서 $z'$을 처음 $j+1$개의 좌표라 하자. $f([z])\leq a$는

$$\sum_{k\leq j}(a-c_k)\lvert z_k\rvert^2\geq\sum_{k>j}(c_k-a)\lvert z_k\rvert^2$$

과 같고 양변의 계수는 모두 양수이다. 따라서 $M^a$의 점에서 $z'\neq 0$이고, $0\leq t\leq 1$에 대하여 $[z',(1-t)z'']$도 $M^a$에 속하므로, 이는 $M^a$에서 $\{z''=0\}=\CP^j$로의 strong deformation retraction을 준다. 즉 $a$가 $c_{j+1}$을 지날 때 $M^a$의 homotopy type은 $\CP^j$에서, 여기에 $(2j+2)$-cell을 하나 붙인 $\CP^{j+1}$로 바뀐다.

[§Morse function, ⁋예시 6](/ko/math/manifolds/morse_functions#ex6){: data-lid="tla1l" }의 torus의 height function은 index가 $0,1,1,2$인 네 개의 critical point를 가지므로, torus는 $0$-cell 하나, $1$-cell 두 개, $2$-cell 하나로 이루어진 CW complex와 homotopically equivalent하다. $M^a$는 최소점을 지난 뒤 나머지 세 critical point를 지날 때마다 다음과 같이 바뀐다.

{% diagram Math/Manifolds/Handle_Decompositions-3.svg width="41.74em" alt="세워 놓은 torus의 sublevel set M^a가 0-handle, 1-handle, 1-handle, 2-handle을 차례로 붙여 커지는 과정" %}
:::

## Handle decomposition

[정리 11](#thm11){: data-lid="wnuly" }은 homotopy type에 대한 결과이지만, compact manifold의 경우 [정리 7](#thm7){: data-lid="p8zrk" }은 $M$ 자체를 handle들로 나누어 준다.

::: 정의 13
Compact manifold $M$의 *handle decomposition*은 compact manifold with boundary들의 열

$$\emptyset=N_0,N_1,\ldots,N_k=M$$

으로서, 각각의 $N_i$가 $N_{i-1}$에 하나의 handle을 붙여 얻어지는 것이다.
:::

::: 정리 14
Compact manifold $M$ 위의 Morse function $f$에 대하여, $f$의 index $\lambda$인 critical point 하나마다 $\lambda$-handle을 하나씩 갖는 $M$의 handle decomposition이 존재한다. 특히 모든 compact manifold는 handle decomposition을 갖는다.
:::
::: 증명
[§Morse function, ⁋명제 8](/ko/math/manifolds/morse_functions#prop8){: data-lid="u73sp" }에 의해 critical point와 index를 바꾸지 않고 $f$의 critical value들이 모두 다르다고 가정할 수 있다. 이들을 $c_1<\cdots<c_k$라 하고 $a_0<c_1<a_1<\cdots<c_k<a_k$라 하자. $N_i=M^{a_i}$라 하면 $N_0=\emptyset$, $N_k=M$이고, [정리 7](#thm7){: data-lid="g24dm" }과 [정리 4](#thm4){: data-lid="lbd0p" }에 의해 $N_i$는 $N_{i-1}$에 handle을 하나 붙여 얻어지며 그 index는 $c_i$에 대응되는 critical point의 index이다. Morse function의 존재는 [§Morse function, ⁋따름정리 4](/ko/math/manifolds/morse_functions#cor4){: data-lid="xghey" }에서 보였다.
:::

$f$가 Morse function이면 $-f$도 Morse function이고, $\Hess_p(-f)=-\Hess_p(f)$이므로 $f$에 대한 index가 $\lambda$인 critical point의 $-f$에 대한 index는 $m-\lambda$이다. 따라서 $-f$가 주는 handle decomposition은 $f$가 주는 것의 $\lambda$-handle마다 $(m-\lambda)$-handle을 하나씩 갖는다. 이 때 core와 cocore의 역할이 서로 바뀐다.

Handle의 attaching map은 cell의 attaching map보다 많은 정보를 담고 있다. Cell을 붙인 공간의 homotopy type은 $\varphi$를 core의 boundary로 제한한 $\varphi_0$의 homotopy class에 의해 정해지지만, handle을 붙인 manifold를 정하기 위해서는 $S^{\lambda-1}\times D^{m-\lambda}$ 전체에서의 $\varphi$가 필요하다.

::: 예시 15
$D^2$에 $1$-handle $D^1\times D^1$을 붙이자. Attaching map은 두 구간의 분리합집합 $\{\pm 1\}\times D^1$에서 원 $S^1=\partial D^2$로의 embedding이다. $S^1$에 반시계방향의 방향을 주고, 각각의 구간에서 $D^1$의 양의 방향이 이 방향과 일치하는지를 보자. 두 구간 중 정확히 하나에서만 일치하면 handle은 꼬이지 않은 띠로 붙어 환형 영역을 얻고, 두 구간 모두에서 일치하거나 모두에서 일치하지 않으면 handle은 한 번 꼬인 띠로 붙어 Möbius band를 얻는다.

{% diagram Math/Manifolds/Handle_Decompositions-4.svg width="32.56em" alt="D^2에 1-handle을 붙이는 두 방법: 왼쪽은 환형 영역, 오른쪽은 Möbius band이다" %}

두 경우에서 $\varphi_0:\{\pm 1\}\rightarrow S^1$은 homotopic하므로 handle을 core로 줄인 뒤 [보조정리 9](#lem9){: data-lid="drhb6" }를 적용하면 두 공간은 homotopically equivalent하지만, 환형 영역은 orientable이고 Möbius band는 그렇지 않으므로 두 공간은 diffeomorphic하지 않다.

둘째 경우는 real projective plane $\RP^2$에서 나타난다. ([§미분다양체의 예시들, ⁋예시 8](/ko/math/manifolds/examples_of_manifolds#ex8){: data-lid="a1nbp" }) $\RP^2$ 위의 함수

$$f([x_0:x_1:x_2])=\frac{x_1^2+2x_2^2}{x_0^2+x_1^2+x_2^2}$$

에 [§Morse function, ⁋예시 7](/ko/math/manifolds/morse_functions#ex7){: data-lid="m1cit" }의 계산을 실수에 대하여 반복하면, $f$는 critical value가 $0,1,2$이고 index가 차례대로 $0,1,2$인 세 critical point를 갖는 Morse function이다. $0<a<1$이면 $M^a$는 $0$-handle, 즉 $D^2$이다. $1<a<2$이면 $M^a$는 $S^2$에서 두 점 $(0,0,\pm 1)$을 각각 포함하는 서로소인 두 열린 원판을 제외한 환형 영역을 antipodal map으로 나눈 것이므로 Möbius band이고, 마지막 $2$-handle은 그 boundary인 원을 $D^2$로 메운다.
:::

---

**참고문헌**

**[Mil]** J. Milnor, *Morse Theory*, Annals of Mathematics Studies **51**, Princeton University Press, 1963.  
**[AD]** M. Audin and M. Damian, *Morse Theory and Floer Homology*, Universitext, Springer, 2014.  
**[Hir]** M. W. Hirsch, *Differential Topology*, Graduate Texts in Mathematics **33**, Springer, 1976.

---
