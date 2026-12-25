---
title: "Morse homology"
description: "Negative gradient flow의 stable manifold와 unstable manifold로부터 Morse–Smale 조건과 trajectory들의 공간을 정의하고, critical point들을 연결하는 trajectory의 개수를 세어 chain complex를 만든다. 이 complex의 homology가 singular homology와 isomorphic함을 증명하고, 함수와 metric을 바꿀 때의 continuation map을 다룬다."
excerpt: "Stable, unstable manifold와 Morse–Smale 조건, broken trajectory와 gluing, Morse complex와 singular homology의 비교"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/morse_homology
sidebar: 
    nav: "manifolds-ko"

date: 2026-12-22
weight: 24
published: false

---

[§Handle 분해, ⁋정리 11](/ko/math/manifolds/handle_decompositions#thm11){: data-lid="ojn1d" }은 Morse function으로부터 critical point마다 cell을 하나씩 갖는 CW complex를 주지만, 그 attaching map을 함수로부터 읽어내는 방법은 주지 않는다. 따라서 cellular chain complex의 differential도 critical point와 index만으로는 알 수 없다. 이번 글에서는 index의 차이가 $1$인 두 critical point를 연결하는 gradient flow의 trajectory를 세어 critical point들이 생성하는 chain complex를 직접 만들고, 그 homology가 $M$의 singular homology와 같음을 보인다.

이 글에서 $M$은 $m$차원 compact manifold이고 $f:M\rightarrow\mathbb{R}$은 Morse function이다. $p\in\Crit(f)$의 index를 $\lambda_p$로 적는다. $M$ 위의 Riemannian metric $g$를 고정하고, $-\nabla f$의 flow를 $\phi^t$로 적는다. ([§Handle 분해, ⁋정의 1](/ko/math/manifolds/handle_decompositions#def1){: data-lid="jo6kg" }) $M$이 compact이므로 [§Handle 분해, ⁋보조정리 3](/ko/math/manifolds/handle_decompositions#lem3){: data-lid="uxzlk" }에 의해 $\phi^t$는 모든 $t\in\mathbb{R}$에서 정의된다. $-\nabla f$의 integral curve의 image를 *trajectory*라 부르고, 이를 $t$가 증가하는 방향으로 읽는다.

## Stable manifold와 unstable manifold

::: 명제 1
임의의 $x\in M$에 대하여 극한 $\lim_{t\rightarrow\infty}\phi^t(x)$와 $\lim_{t\rightarrow-\infty}\phi^t(x)$가 존재하고, 이들은 $f$의 critical point이다.
:::
::: 증명
$-f$의 gradient flow는 $\phi^{-t}$이므로 $t\rightarrow\infty$인 경우만 보이면 된다. $t_j\rightarrow\infty$인 어떤 수열에 대하여 $\phi^{t_j}(x)$의 극한이 되는 점들의 집합을 $\omega$라 하자. $M$이 compact이므로 $\omega\neq\emptyset$이고, $f(\phi^t(x))$는 감소하고 아래로 bounded이므로 어떤 $c$로 수렴하여 $\omega$ 위에서 $f=c$이다. $y\in\omega$이면 $\phi^s(y)\in\omega$이므로 $f(\phi^s(y))$는 $s$에 대하여 상수이고, 이를 미분하면 $\lvert\nabla f(y)\rvert^2=0$이다. 즉 $\omega\subseteq\Crit(f)$이다.

$\Crit(f)$는 유한집합이므로 각각의 critical point $p$의 열린근방 $U_p$를 서로소이도록 임의로 작게 택할 수 있다. 만일 $\phi^{t_j}(x)\not\in\bigcup_pU_p$이고 $t_j\rightarrow\infty$인 수열이 존재한다면, 부분수열을 택하여 얻은 극한은 $\Crit(f)$에 속하지 않는 $\omega$의 점이므로 모순이다. 따라서 충분히 큰 모든 $t$에 대하여 $\phi^t(x)$는 $\bigcup_pU_p$에 속하고, connectedness에 의해 하나의 $U_p$에 속한다. $U_p$를 줄여도 $\omega$의 점은 $p$뿐이므로 $\phi^t(x)\rightarrow p$이다.
:::

::: 정의 2
$p\in\Crit(f)$에 대하여

$$W^u(p)=\{x\in M\mid\lim_{t\rightarrow-\infty}\phi^t(x)=p\},\qquad W^s(p)=\{x\in M\mid\lim_{t\rightarrow\infty}\phi^t(x)=p\}$$

를 각각 $p$의 *unstable manifold*, *stable manifold*라 부른다.
:::

[명제 1](#prop1){: data-lid="26c4d" }에 의해 $M$은 $W^u(p)$들의 분리합집합이고, $W^s(p)$들의 분리합집합이기도 하다. $f$는 trajectory를 따라 감소하므로 $W^u(p)\setminus\{p\}$에서 $f<f(p)$이고 $W^s(p)\setminus\{p\}$에서 $f>f(p)$이며, 특히 $W^u(p)\cap W^s(p)=\{p\}$이다.

이들이 실제로 manifold임을 보이기 위하여 critical point의 근방에서 $-\nabla f$를 간단한 꼴로 둔다.

::: 정의 3
$M$ 위의 metric $g$가 $f$에 *adapted*라는 것은, 각각의 $p\in\Crit(f)$에 대하여 $p$의 근방에서 $p$를 원점으로 보내는 coordinate system $(x,y)=(x^1,\ldots,x^k,y^1,\ldots,y^{m-k})$와 양수 $a_i,b_j$가 존재하여

$$-\nabla f=\sum_ia_ix^i\frac{\partial}{\partial x^i}-\sum_jb_jy^j\frac{\partial}{\partial y^j}\tag{1}$$

인 것이다.
:::

이 때 $k=\lambda_p$이다. 실제로 $p$에서 $-\nabla f$의 성분들의 야코비 행렬은 $g$의 행렬 $G$와 Hessian의 행렬 $H$에 대하여 $-G^{-1}H$이고, 이는 $-G^{-1/2}HG^{-1/2}$와 similar이므로 양의 고윳값의 개수는 $H$의 음의 고윳값의 개수 $\lambda_p$와 같다.

Adapted metric은 항상 존재한다. [\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정리 6](/ko/math/symplectic_geometry/morse_stationary_phase#thm6){: data-lid="t1ti4" }의 좌표에서 $f=f(p)-\lvert x\rvert^2+\lvert y\rvert^2$이므로, 이 좌표에서의 표준적인 metric에 대해서는 (1)이 $a_i=b_j=2$로 성립한다. 임의의 metric과 이 metric을 partition of unity로 이어 붙여 $p$의 근방에서 후자와 같게 하면 된다. 아래에서 $g$는 항상 adapted라 가정한다.

(1)의 좌표에서 $\phi^t$는 $x^i\mapsto e^{a_it}x^i$, $y^j\mapsto e^{-b_jt}y^j$이다. 이를 $e^{At}x$, $e^{-Bt}y$로 적자. 특히 $\lvert x\rvert$는 flow를 따라 증가하고 $\lvert y\rvert$는 감소한다.

::: 명제 4
각각의 $p\in\Crit(f)$에 대하여, 충분히 작은 모든 $\delta>0$에 대해 (1)의 좌표의 상자 $B=\{\lvert x\rvert\leq\delta,\lvert y\rvert\leq\delta\}$에서

$$W^u(p)\cap B=\{y=0\},\qquad W^s(p)\cap B=\{x=0\}$$

이다. 또 $W^u(p)$와 $W^s(p)$는 $M$의 embedded submanifold이고, 각각 $\mathbb{R}^{\lambda_p}$, $\mathbb{R}^{m-\lambda_p}$와 diffeomorphic하다.
:::
::: 증명
$f$를 $-f$로 바꾸면 $W^u$와 $W^s$가 바뀌므로 $W^u(p)$에 대해서만 보인다. $\{y=0\}\subseteq W^u(p)$는 분명하다. 좌표가 $\{\lvert x\rvert\leq\delta_0,\lvert y\rvert\leq\delta_0\}$에서 정의된다 하자. $\{x=0,\lvert y\rvert=\delta_0\}$은 $W^s(p)\setminus\{p\}$에 포함되는 compact set이므로 여기에서 $f>f(p)$이고, 따라서 $\delta_1\leq\delta_0$이 존재하여 $\{\lvert x\rvert\leq\delta_1,\lvert y\rvert=\delta_0\}$에서도 $f>f(p)$이다. $\delta\leq\delta_1$이고 $z=(x,y)\in W^u(p)\cap B$에서 $y\neq 0$이라 하자. $z$를 거꾸로 흘리면 $\lvert x\rvert$는 감소하고 $\lvert y\rvert$는 증가하여 $\lvert y\rvert=\delta_0$에 도달하므로, 이 점에서 $f>f(p)$이다. 그런데 이 점은 $W^u(p)$에 속하므로 모순이다.

$z\in W^u(p)$이면 $\phi^{-T}(z)$가 $B$의 interior에 속하는 $T$가 존재한다. $\phi^T$는 $M$의 diffeomorphism이고 $W^u(p)$를 보존하므로, $z$의 열린근방 $\phi^T(\interior B)$에서 $W^u(p)$는 $\{y=0\}$의 $\phi^T$에 의한 image이다. 따라서 $W^u(p)$는 embedded submanifold이다. 이제 $x\in\mathbb{R}^{\lambda_p}$에 대하여 $\lvert e^{-AT}x\rvert<\delta$인 $T$를 택하고 $\psi(x)=\phi^T(e^{-AT}x,0)$으로 정의하자. 이는 $T$의 선택과 무관하고, 국소적으로 같은 $T$를 사용할 수 있으므로 $\psi$는 local diffeomorphism이다. $\psi$는 단사이고 위의 논의에 의해 image는 $W^u(p)$이므로, $\psi:\mathbb{R}^{\lambda_p}\rightarrow W^u(p)$는 diffeomorphism이다.
:::

특히 $T_pW^u(p)=\{y=0\}$은 $p$의 근방에서 $f$가 감소하는 방향들이고, [§Handle 분해, ⁋정리 7](/ko/math/manifolds/handle_decompositions#thm7){: data-lid="6adgu" }의 handle의 core에 해당한다. 이하 $p$ 근방의 상자라 하면 항상 [명제 4](#prop4){: data-lid="ai846" }의 $B$를 뜻한다. Adapted가 아닌 metric에 대해서도 $W^u(p)$와 $W^s(p)$는 같은 차원의 유클리드 공간과 diffeomorphic한 embedded submanifold이다. 이는 hyperbolic fixed point에 대한 stable manifold theorem의 결과이고, 우리는 이를 증명하지 않으며 사용하지도 않는다.

## Morse–Smale 조건

$p$에서 $q$로 가는 trajectory들은 $W^u(p)$와 $W^s(q)$의 교집합을 이룬다. 이 교집합이 manifold이기 위한 조건은 [§Sard 정리와 횡단성, ⁋정의 6](/ko/math/manifolds/transversality#def6){: data-lid="v2fml" }의 transversality이다.

::: 정의 5
Morse function $f$와 이에 adapted인 metric $g$의 쌍 $(f,g)$가 *Morse–Smale*이라는 것은 모든 $p,q\in\Crit(f)$에 대하여 $W^u(p)\pitchfork W^s(q)$인 것이다. $p,q\in\Crit(f)$에 대하여

$$\mathcal{M}(p,q)=W^u(p)\cap W^s(q)$$

라 하고, $p\neq q$일 때 $p$에서 $q$로 가는 trajectory들의 집합 $\mathcal{M}(p,q)/\mathbb{R}$을 $\mathcal{L}(p,q)$로 적는다. 여기서 $\mathbb{R}$은 $\phi^t$로 작용한다.
:::

::: 명제 6
$(f,g)$가 Morse–Smale이고 $p\neq q$라 하자. $\mathcal{M}(p,q)$가 공집합이 아니면 이는 $M$의 $\lambda_p-\lambda_q$차원 embedded submanifold이고, $\mathcal{L}(p,q)$는 $\lambda_p-\lambda_q-1$차원 manifold이다. 특히 $\lambda_p>\lambda_q$이다.
:::
::: 증명
[§Sard 정리와 횡단성, ⁋정리 7](/ko/math/manifolds/transversality#thm7){: data-lid="t9wfu" }을 inclusion $W^u(p)\hookrightarrow M$과 $W^s(q)$에 적용하면 $\mathcal{M}(p,q)$는 $W^u(p)$의 embedded submanifold이고, 그 codimension은 $W^s(q)$의 codimension $\lambda_q$이다. 이로부터 첫째 주장을 얻는다.

$f(q)<a<f(p)$라 하자. $\mathcal{M}(p,q)$의 점은 critical point가 아니고 $-\nabla f$는 $\mathcal{M}(p,q)$에 접하므로, $a$는 $f$를 $\mathcal{M}(p,q)$로 제한한 함수의 regular value이다. 따라서 $\mathcal{M}(p,q)\cap f^{-1}(a)$는 $\lambda_p-\lambda_q-1$차원 manifold이다. $p$에서 $q$로 가는 trajectory는 $f^{-1}(a)$와 정확히 한 점에서 만나므로 이를 $\mathcal{L}(p,q)$와 동일시할 수 있다. 다른 $a'$을 택했을 때 두 manifold 사이의 전단사함수는 flow를 따라 움직이는 것이므로 diffeomorphism이고, 따라서 $\mathcal{L}(p,q)$의 manifold 구조는 $a$와 무관하다.
:::

Morse–Smale 조건은 adapted metric을 조금 바꾸어 항상 얻을 수 있다. 다음은 진술만 한다.

::: 정리 7 (Smale)
$g_0$이 $f$에 adapted인 metric이라 하자. 그럼 $\Crit(f)$의 어떤 근방에서 $g_0$과 같고 $C^\infty$ 위상에서 $g_0$에 임의로 가까운 metric $g$가 존재하여, $(f,g)$는 Morse–Smale이다.
:::

::: 예시 8
[§Morse function, ⁋예시 6](/ko/math/manifolds/morse_functions#ex6){: data-lid="qm00g" }의 torus에서, $s>0$, $c\geq 0$에 대한 height function

$$h_a(\phi,\theta)=s(R+r\cos\phi)\cos\theta+cr\sin\phi$$

를 생각하자. $\mathbb{R}^3$에서 제한한 metric은 $r^2\dd{\phi}^2+(R+r\cos\phi)^2\dd{\theta}^2$이므로 $-\nabla h_a$의 integral curve는 다음의 식

$$\phi'=\frac{s\sin\phi\cos\theta-c\cos\phi}{r},\qquad\theta'=\frac{s\sin\theta}{R+r\cos\phi}\tag{2}$$

을 만족한다. $\tan\beta=c/s$인 $0\leq\beta<\pi/2$를 택하면, critical point는 최대점 $(\beta,0)$, 최소점 $(2\pi-\beta,\pi)$와 index가 $1$인 두 점 $p=(\pi+\beta,0)$, $q=(\pi-\beta,\pi)$이다. 여기서 순서쌍은 $(\phi,\theta)$를 뜻한다. 이 때 $\rho=\sqrt{s^2+c^2}$에 대하여 $h_a(p)=sR-r\rho$이고 $h_a(q)=-sR+r\rho$이다.

{% diagram Math/Manifolds/Morse_Homology-1.svg width="29.70em" alt="torus를 펼친 정사각형 위의 trajectory: 왼쪽은 세워 놓은 torus로 두 saddle p와 q가 trajectory로 연결되고, 오른쪽은 기울인 torus로 p에서 나온 trajectory가 모두 최소점으로 간다" %}

그림의 가로축은 $\theta$, 세로축은 $\phi$이고 마주보는 변들은 동일시한다. $c=0$이면 torus를 똑바로 세워 놓은 것이고 $p,q$는 모두 원 $\phi=\pi$ 위에 있다. (2)에 의해 이 원은 flow에 대하여 불변이므로 $p$에서 $q$로 가는 trajectory가 두 개 있다. 그런데 $\lambda_p-\lambda_q=0$이므로 [명제 6](#prop6){: data-lid="lt9c1" }에 의해 이는 Morse–Smale 조건과 양립할 수 없다. 함수 $h_a$는 reflection $\phi\mapsto 2\pi-\phi$에 대하여 불변이고 $\phi=\pi$는 이 reflection이 고정하는 원이므로, reflection에 대하여 불변인 다른 metric을 택해도 같은 일이 일어난다.

이제 $c>0$이고 $sR>r\rho$라 하자. 즉 torus를 조금 기울인다. Critical point들의 작은 근방에서만 metric을 바꾸어 adapted이도록 하고, 이 근방들이 두 원 $\phi=\pi$, $\phi=2\pi$와 만나지 않도록 하자. (2)에 의해 $\phi=\pi$에서 $\phi'=c/r>0$이고 $\phi=2\pi$에서 $\phi'=-c/r<0$이므로, 영역 $\pi\leq\phi\leq 2\pi$에 들어온 trajectory는 이를 벗어나지 않는다. $p$는 이 영역에 속하고 $q$는 속하지 않으므로 $\mathcal{M}(p,q)=\emptyset$이다. 또 $h_a(p)>h_a(q)$이므로 $\mathcal{M}(q,p)=\emptyset$이다. 최대점의 unstable manifold와 최소점의 stable manifold는 열린집합이고 $W^u(p)$와 $W^s(p)$는 $p$에서만 transverse하게 만나므로, 나머지 transversality는 자동으로 성립한다. 따라서 $h_a$와 이 metric은 Morse–Smale이다.

$W^u(p)\setminus\{p\}$의 두 trajectory는 $q$로 갈 수 없으므로 모두 최소점으로 가고, $W^s(p)\setminus\{p\}$의 두 trajectory는 모두 최대점에서 온다. $q$에 대해서도 같다. 즉 index의 차이가 $1$인 네 쌍의 critical point에 대하여 $\mathcal{L}$은 모두 두 점이다.
:::

## Broken trajectory와 compactness

이하 $(f,g)$는 Morse–Smale이라 하자. $\mathcal{L}(p,q)$는 일반적으로 compact가 아니다. $\mathcal{L}(p,q)$의 trajectory들이 다른 critical point $r$의 점점 더 가까운 곳을 지나면, 그 극한은 $p$에서 $r$로 가는 trajectory와 $r$에서 $q$로 가는 trajectory로 끊어진다.

::: 정의 9
서로 다른 $p,q\in\Crit(f)$에 대하여, $p$에서 $q$로 가는 *broken trajectory*는 critical point들 $p=r_0,r_1,\ldots,r_l=q$ ($l\geq 1$)와 trajectory들 $\gamma_i\in\mathcal{L}(r_{i-1},r_i)$로 이루어진 순서쌍 $(\gamma_1,\ldots,\gamma_l)$이다. 이들의 집합을 $\overline{\mathcal{L}}(p,q)$로 적는다.
:::

[명제 6](#prop6){: data-lid="za9q0" }에 의해 $\lambda_{r_0}>\lambda_{r_1}>\cdots>\lambda_{r_l}$이므로 $l\leq\lambda_p-\lambda_q$이다. $l=1$인 경우를 통해 $\mathcal{L}(p,q)\subseteq\overline{\mathcal{L}}(p,q)$로 본다.

$\overline{\mathcal{L}}(p,q)$의 위상은 다음과 같이 정의한다. $f(q)$와 $f(p)$ 사이의 critical value들을 $f(p)=c_0>c_1>\cdots>c_k=f(q)$라 하고, $c_i<a_i<c_{i-1}$인 $a_1,\ldots,a_k$를 택하자. Broken trajectory는 각각의 $f^{-1}(a_i)$와 정확히 한 점에서 만나고 이 점들에 의해 결정되므로, 단사함수

$$\overline{\mathcal{L}}(p,q)\rightarrow f^{-1}(a_1)\times\cdots\times f^{-1}(a_k)$$

를 얻는다. $\overline{\mathcal{L}}(p,q)$에 이 함수가 주는 subspace topology를 준다. $a_i$를 $(c_i,c_{i-1})$의 다른 값으로 바꾸는 것은 flow를 따라 움직이는 homeomorphism이므로 이 위상은 $a_i$들의 선택과 무관하다. 또 $\mathcal{L}(p,q)$의 원소가 $f^{-1}(a_i)$와 만나는 점은 $f^{-1}(a_1)$과 만나는 점의 연속함수이므로, $\mathcal{L}(p,q)$ 위에서 이는 원래의 위상과 같다.

::: 보조정리 10
$q\in\Crit(f)$이고 $W^s(q)$의 점들의 수열 $(z_n)$이 $z\in M$으로 수렴한다 하자. $r=\lim_{t\rightarrow\infty}\phi^t(z)$라 하면, $r=q$이거나 $r$에서 $q$로 가는 broken trajectory $(\gamma_1,\ldots,\gamma_l)$이 존재한다. 후자의 경우 $(z_n)$을 부분수열로 바꾸면, 임의의 $\gamma_i$ 위의 임의의 점 $w$에 대하여 $t_n\rightarrow\infty$인 $t_n$들이 존재하여 $\phi^{t_n}(z_n)\rightarrow w$이다.
:::
::: 증명
$r\neq q$라 하고, $r$ 근방의 상자 $B$를 택하자. $\phi^T(z)$가 $B$의 interior에 속하는 $T$를 택하면 [명제 4](#prop4){: data-lid="0k3qn" }에 의해 이 점은 $\{x=0\}$에 속한다. 따라서 충분히 큰 $n$에 대하여 $\phi^T(z_n)=(x_n,y_n)$도 $B$에 속하고 $x_n\rightarrow 0$이다. $z_n\not\in W^s(r)$이므로 $x_n\neq 0$이다. 이 점을 flow를 따라 움직이면 $\lvert x\rvert$는 증가하고 $\lvert y\rvert$는 감소하므로, 어떤 $\tau_n>0$에 대하여 $B$의 점 $w_n=(e^{A\tau_n}x_n,e^{-B\tau_n}y_n)$에서 $\lvert x\rvert=\delta$에 도달한다. $x_n\rightarrow 0$이므로 $\tau_n\rightarrow\infty$이고, 따라서 $w_n$의 $y$ 성분은 $0$으로 수렴한다. 부분수열을 택하면 $w_n\rightarrow w_\infty=(x_\infty,0)$, $\lvert x_\infty\rvert=\delta$이다. $w_\infty\in W^u(r)\setminus\{r\}$이므로 $w_\infty$를 지나는 trajectory $\gamma_1$은 $r$에서 $r_1=\lim_{t\rightarrow\infty}\phi^t(w_\infty)$로 가고, $f(r_1)<f(r)$이다. $\gamma_1$의 점 $\phi^s(w_\infty)$는 $\phi^{T+\tau_n+s}(z_n)$의 극한이다.

$w_n$은 $z_n$을 flow를 따라 움직인 점이므로 $W^s(q)$에 속한다. $r_1\neq q$이면 $(w_n)$과 $w_\infty$에 같은 논증을 반복한다. 이 때마다 $f(r_i)$가 순감소하고 $\Crit(f)$는 유한집합이므로 이 과정은 유한 번 안에 $r_l=q$에서 끝난다.
:::

::: 정리 11 (Compactness)
$\overline{\mathcal{L}}(p,q)$는 compact이다. 특히 $\lambda_p-\lambda_q=1$이면 $\mathcal{L}(p,q)$는 유한집합이다.
:::
::: 증명
$\overline{\mathcal{L}}(p,q)$는 metrizable이므로 임의의 수열이 수렴하는 부분수열을 가짐을 보이면 된다. 거쳐 가는 critical point들의 열은 유한 가지이므로, 부분수열을 택하여 수열의 모든 원소가 같은 critical point들 $r_0,\ldots,r_l$을 거친다고 가정할 수 있다. 각각의 $i$에 대하여 $\mathcal{L}(r_{i-1},r_i)$의 수열이 $\overline{\mathcal{L}}(r_{i-1},r_i)$에서 수렴하는 부분수열을 가지면 충분하다.

따라서 처음부터 $\gamma_n\in\mathcal{L}(p,q)$라 하자. $p$ 근방의 상자에서 $\gamma_n$은 $\{\lvert x\rvert=\delta,y=0\}$과 한 점 $z_n$에서 만난다. 이 집합은 compact이므로 부분수열을 택하여 $z_n\rightarrow z$라 하자. $z\in W^u(p)$이고 $z_n\in W^s(q)$이므로, $z$를 지나는 trajectory와 [보조정리 10](#lem10){: data-lid="abbsv" }의 trajectory들을 이으면 $p$에서 $q$로 가는 broken trajectory $\gamma$를 얻는다. $\gamma$가 $f^{-1}(a_i)$와 만나는 점을 $w$라 하면, 부분수열에 대하여 $w$로 수렴하는 $\gamma_n$ 위의 점들 $w_n$이 존재한다. $f(w_n)\rightarrow a_i$이고 $w$는 critical point가 아니므로, $w_n$을 flow를 따라 $0$으로 수렴하는 시간만큼 움직여 $f^{-1}(a_i)$의 점을 얻는다. 즉 $\gamma_n$이 $f^{-1}(a_i)$와 만나는 점은 $w$로 수렴하고, $\gamma_n\rightarrow\gamma$이다.

$\lambda_p-\lambda_q=1$이면 $l=1$일 수밖에 없으므로 $\overline{\mathcal{L}}(p,q)=\mathcal{L}(p,q)$이고, 이는 [명제 6](#prop6){: data-lid="x6i5b" }에 의해 $0$차원인 compact manifold이다.
:::

[보조정리 10](#lem10){: data-lid="p53j4" }은 $W^s(q)$의 closure에 대한 정보도 준다. $z$가 $W^s(q)$의 closure에 속하고 $z\in W^s(r)$, $r\neq q$이면 $r$에서 $q$로 가는 broken trajectory가 존재하므로

$$\cl W^s(q)\subseteq W^s(q)\cup\bigcup_{\lambda_r>\lambda_q}W^s(r)\tag{3}$$

이다.

## Gluing

이제 거꾸로 broken trajectory가 실제로 trajectory들의 극한임을 보인다. $\lambda_p-\lambda_q=2$이면 $\overline{\mathcal{L}}(p,q)$의 원소는 $\mathcal{L}(p,q)$의 원소이거나, $\lambda_r=\lambda_p-1$인 $r$를 한 번 거치는 $(\gamma_1,\gamma_2)$이다. [정리 11](#thm11){: data-lid="p6i5c" }에 의해 후자는 유한 개이다.

::: 정리 12 (Gluing)
$\lambda_p-\lambda_q=2$라 하자. 그럼 $\overline{\mathcal{L}}(p,q)$는 compact 1차원 manifold with boundary이고, 그 boundary는

$$\bigsqcup_{\lambda_r=\lambda_p-1}\mathcal{L}(p,r)\times\mathcal{L}(r,q)$$

이다.
:::
::: 증명
$\mathcal{L}(p,q)$는 $1$차원 manifold이고, 그 여집합은 유한집합이므로 $\mathcal{L}(p,q)$는 $\overline{\mathcal{L}}(p,q)$의 열린집합이다. 따라서 $(\gamma_1,\gamma_2)\in\mathcal{L}(p,r)\times\mathcal{L}(r,q)$의 근방이 $[0,1)$과 homeomorphic하고 $(\gamma_1,\gamma_2)$가 $0$에 대응됨을 보이면 충분하다.

**1단계: 두 단면.** $r$ 근방의 상자 $B$에서 $\gamma_1\subseteq W^s(r)$은 $\{x=0\}$에 속하고 $\{\lvert y\rvert=\delta\}$와 한 점 $(0,y_0)$에서 만나며, $\gamma_2\subseteq W^u(r)$은 $\{y=0\}$에 속하고 $\{\lvert x\rvert=\delta\}$와 한 점 $(x_0,0)$에서 만난다.

{% diagram Math/Manifolds/Morse_Homology-2.svg width="22.05em" alt="critical point r의 근방: 위쪽 면의 S와 오른쪽 면의 S'을 잇는 trajectory c(t)들이 t가 커지면 broken trajectory로 수렴한다" %}

$-\nabla f$는 $\{\lvert y\rvert=\delta\}$에 transverse하고 $W^u(p)$에 접하므로, $(0,y_0)$의 근방에서 $S=W^u(p)\cap\{\lvert y\rvert=\delta\}$는 $\lambda_p-1=\lambda_r$차원 manifold이다. $W^u(p)\pitchfork W^s(r)$이고 $T_{(0,y_0)}W^s(r)=\{x=0\}$이므로, $x$ 성분으로의 projection은 $T_{(0,y_0)}W^u(p)$에서 $\mathbb{R}^{\lambda_r}$로의 전사인 선형사상이다. 그 kernel은 $1$차원이고 $-\nabla f$를 포함하므로, 이를 $S$의 tangent space로 제한하면 isomorphism이다. 따라서 $(0,y_0)$의 근방에서 $S$는 $C^\infty$ 함수 $\alpha$의 그래프

$$\{(x,\alpha(x))\mid\lvert x\rvert<\varepsilon\},\qquad\alpha(0)=y_0,\quad\lvert\alpha(x)\rvert=\delta$$

이다. 같은 논증에 의해 $(x_0,0)$의 근방에서 $S'=W^s(q)\cap\{\lvert x\rvert=\delta\}$는 $C^\infty$ 함수 $\beta$의 그래프

$$\{(\beta(y),y)\mid\lvert y\rvert<\varepsilon\},\qquad\beta(0)=x_0,\quad\lvert\beta(y)\rvert=\delta$$

이다. $\varepsilon$을 줄여 $\alpha,\beta$의 일계 편미분들은 bounded라 하자.

**2단계: Trajectory의 구성.** $S$의 점 $(x,\alpha(x))$를 $\phi^t$로 움직여 $S'$의 점을 얻는다는 조건은 $e^{At}x=\beta(e^{-Bt}\alpha(x))$, 즉

$$x=e^{-At}\beta(e^{-Bt}\alpha(x))\tag{4}$$

이다. $t$가 충분히 크면 우변은 $\{\lvert x\rvert\leq\varepsilon/2\}$를 자신으로 보내는 contraction이므로 (4)의 해 $x(t)$가 이 안에 유일하게 존재하고, 음함수 정리에 의해 $x(t)$는 $t$의 $C^\infty$ 함수이다. $(x(t),\alpha(x(t)))$를 지나는 trajectory를 $c(t)$라 하면, 이는 $W^u(p)$와 $W^s(q)$ 모두에 속하므로 $c:(t_0,\infty)\rightarrow\mathcal{L}(p,q)$를 얻는다.

$t\rightarrow\infty$일 때 (4)에 의해 $x(t)\rightarrow 0$이고 $y(t)=e^{-Bt}\alpha(x(t))\rightarrow 0$이다. 따라서 $c(t)$는 $(0,y_0)$과 $(x_0,0)$으로 수렴하는 점들을 지나고, 이들을 flow를 따라 유한한 시간 동안 움직여 $f^{-1}(a_i)$들과 만나는 점을 비교하면 $c(t)\rightarrow(\gamma_1,\gamma_2)$이다. 또 (4)를 미분하면

$$e^{At}x'(t)=-A\beta(y(t))+\dd{\beta_{y(t)}}(y'(t)),\qquad y'(t)=-By(t)+e^{-Bt}\dd{\alpha_{x(t)}}(x'(t))$$

이고 이로부터 $x'(t)\rightarrow 0$, $y'(t)\rightarrow 0$이므로

$$e^{At}x'(t)\rightarrow-Ax_0\neq 0\tag{5}$$

이다. 따라서 $t_0$을 크게 택하면 $c$는 immersion이다.

**3단계: 근방.** $\{x=0,\lvert y\rvert=\delta\}$에서 $f>f(r)$이고 $\{\lvert x\rvert=\delta,y=0\}$에서 $f<f(r)$이므로, $\varepsilon$을 줄여 $S$에서 $f>f(r)$, $S'$에서 $f<f(r)$이라 하자. $\mathcal{L}(p,q)$의 원소들의 수열 $(\eta_n)$이 $(\gamma_1,\gamma_2)$로 수렴한다 하자. $f(r)$보다 큰 값과 작은 값에서 만나는 점들이 각각 $\gamma_1,\gamma_2$의 점들로 수렴하므로, 큰 $n$에 대하여 $\eta_n$은 $(0,y_0)$으로 수렴하는 $S$의 점 $P_n$과 $(x_0,0)$으로 수렴하는 $S'$의 점 $Q_n$을 지난다. $\eta_n$에서 $P_n$으로부터 $\lvert x\rvert=\delta$에 도달할 때까지의 부분은 $B$에 포함되고, 그 끝점은 [보조정리 10](#lem10){: data-lid="etqeo" }의 증명에서와 같이 $\{\lvert x\rvert=\delta,y=0\}$에 가까워지므로 거기에서 $f<f(r)$이다. 마찬가지로 $\lvert y\rvert=\delta$인 점으로부터 $Q_n$까지의 부분도 $B$에 포함되고 그 시작점에서 $f>f(r)$이다. $B$ 안에서 $\lvert x\rvert$는 증가하고 $\lvert y\rvert$는 감소하므로, $\{\lvert y\rvert=\delta\}$에서 시작하여 $\{\lvert x\rvert=\delta\}$에서 끝나는 이 두 부분은 각각 $\eta_n$이 $B$에 머무르는 maximal interval이다. 그런데 $\eta_n$에서 $f=f(r)$인 점은 하나이고 두 부분은 모두 이 점을 포함하므로 서로 같다. 즉 $Q_n$은 $P_n$을 $B$ 안에서 어떤 시간 $t_n$ 동안 움직인 점이고 $t_n\rightarrow\infty$이다. (4)의 해의 유일성에 의해 $\eta_n=c(t_n)$이다.

$\varepsilon$을 충분히 줄이면 $x\neq 0$인 $S$의 모든 점에서 시작하여 $\lvert x\rvert=\delta$에 도달한 점에서 $f<f(r)$이다. $f=f(r)$인 점을 지난 trajectory는 $S$로 돌아올 수 없으므로 $c(t)$는 $S$와 한 점에서만 만나고, $t$는 이 점에서 $\lvert x\rvert=\delta$에 도달할 때까지의 시간이다. 즉 $c$는 단사이다. 따라서 $c$는 $1$차원 manifold 사이의 단사인 immersion이고, $\mathcal{L}(p,q)$의 열린집합으로의 homeomorphism이다. 이제 $\kappa(0)=(\gamma_1,\gamma_2)$, $\kappa(u)=c(1/u)$로 정의한 $\kappa:[0,1/t_0)\rightarrow\overline{\mathcal{L}}(p,q)$는 연속인 단사함수이고, 위에서 보인 것에 의해 그 image는 $(\gamma_1,\gamma_2)$의 근방이며 역함수도 연속이다.
:::

일반적인 차이에 대해서도 비슷한 결과가 성립한다. $\lambda_p-\lambda_q=k+1$이면 $\overline{\mathcal{L}}(p,q)$는 $k$차원 compact manifold with corners의 구조를 가지며, critical point를 $j$번 거치는 broken trajectory들은 codimension이 $j$인 corner를 이룬다. 이 결과는 진술만 하고, 아래에서는 사용하지 않는다.

## 계수가 mod 2인 Morse complex

::: 정의 13
Morse–Smale인 $(f,g)$에 대하여, $C_k(f;\mathbb{Z}/2)$를 index가 $k$인 critical point들을 basis로 갖는 $\mathbb{Z}/2$-벡터공간이라 하고 $d:C_k(f;\mathbb{Z}/2)\rightarrow C_{k-1}(f;\mathbb{Z}/2)$를

$$dp=\sum_{\lambda_q=k-1}\#\mathcal{L}(p,q)q$$

로 정의하자. 여기서 $\#\mathcal{L}(p,q)$는 [정리 11](#thm11){: data-lid="yi35w" }에 의해 유한한 개수를 $2$로 나눈 나머지이다.
:::

::: 명제 14
$d^2=0$이다.
:::
::: 증명
$\lambda_q=\lambda_p-2$일 때 $d^2p$에서 $q$의 계수는 $\sum_r\#\mathcal{L}(p,r)\#\mathcal{L}(r,q)$이고, 이는 [정리 12](#thm12){: data-lid="1c1sz" }에 의해 compact 1차원 manifold with boundary $\overline{\mathcal{L}}(p,q)$의 경계점의 개수를 $2$로 나눈 나머지이다. Compact 1차원 manifold with boundary의 component는 원이거나 닫힌구간이므로 이 개수는 짝수이다.
:::

이 complex $C_\bullet(f;\mathbb{Z}/2)$를 $(f,g)$의 *Morse complex*라 부르고, 그 homology를 *Morse homology*라 부른다. [예시 8](#ex8){: data-lid="nfizc" }의 기울인 torus에서는 $\#\mathcal{L}$이 모두 $0$이므로 $d=0$이고, Morse homology의 차원은 차례대로 $1,2,1$이다. 이는 torus의 homology와 같다.

## Orientation과 정수 계수

정수 계수의 complex를 얻기 위해서는 trajectory에 부호를 주어야 한다. 각각의 $p\in\Crit(f)$에 대하여 벡터공간 $T_pW^u(p)$의 orientation $\mathfrak{o}_p$를 하나씩 임의로 택하자. $\lambda_p=0$이면 $\mathfrak{o}_p=+1$로 둔다. $M$은 orientable일 필요가 없다.

$W^u(p)\cong\mathbb{R}^{\lambda_p}$이므로 $\mathfrak{o}_p$는 $W^u(p)$의 orientation을 정한다. 또 $W^s(q)$ 위의 vector bundle $TM/TW^s(q)$는 contractible space 위에 있고, $q$에서의 fiber는 $T_qM/T_qW^s(q)\cong T_qW^u(q)$이므로 $\mathfrak{o}_q$에 의해 orientation이 정해진다. 이 두 orientation은 모두 flow에 의해 보존된다. $z\in\mathcal{M}(p,q)$에서 transversality는 다음의 exact sequence

$$0\rightarrow T_z\mathcal{M}(p,q)\rightarrow T_zW^u(p)\rightarrow T_zM/T_zW^s(q)\rightarrow 0$$

를 준다. $v_1,\ldots,v_{\lambda_q}\in T_zW^u(p)$의 $T_zM/T_zW^s(q)$에서의 image들이 positively oriented basis를 이룰 때, $v_1,\ldots,v_{\lambda_q}$를 간단히 *$\mathfrak{o}_q$-positive*하다고 하자.

::: 정의 15
$\lambda_p-\lambda_q=1$이고 $\gamma\in\mathcal{L}(p,q)$라 하자. $z\in\gamma$와 $\mathfrak{o}_q$-positive한 $v_1,\ldots,v_{\lambda_q}\in T_zW^u(p)$를 택하고, $T_zW^u(p)$의 basis

$$(-\nabla f(z),v_1,\ldots,v_{\lambda_q})$$

가 $\mathfrak{o}_p$에 대하여 positively oriented이면 $\varepsilon(\gamma)=+1$, 그렇지 않으면 $\varepsilon(\gamma)=-1$로 정의한다. $C_k(f)$를 index가 $k$인 critical point들을 basis로 갖는 free abelian group이라 하고, $d:C_k(f)\rightarrow C_{k-1}(f)$를

$$dp=\sum_{\lambda_q=k-1}\sum_{\gamma\in\mathcal{L}(p,q)}\varepsilon(\gamma)q$$

로 정의한다.
:::

$\varepsilon(\gamma)$는 $z$와 $v_i$의 선택과 무관하다. $\mathfrak{o}_p$를 반대로 바꾸면 $p$에서 나가는 trajectory와 $p$로 들어오는 trajectory의 부호가 모두 바뀌므로, 새 complex는 $p$를 $-p$로 보내는 것을 통해 원래의 complex와 isomorphic하다. 또 $C_\bullet(f)\otimes\mathbb{Z}/2=C_\bullet(f;\mathbb{Z}/2)$이다. 문헌에 따라 $-\nabla f$를 마지막에 놓거나 stable manifold에 orientation을 주는 규약도 쓰이지만, 이 글에서는 위의 규약만 사용한다.

::: 정리 16
$C_\bullet(f)$에서 $d^2=0$이다.
:::
::: 증명
$\lambda_q=\lambda_p-2$라 하자. $z\in\mathcal{M}(p,q)$에서 $w\in T_z\mathcal{M}(p,q)$가 정의하는 $\mathcal{L}(p,q)$의 tangent vector를, $\mathfrak{o}_q$-positive한 $v_1,\ldots,v_{\lambda_q}$에 대하여 $(-\nabla f,w,v_1,\ldots,v_{\lambda_q})$가 $\mathfrak{o}_p$-positive일 때 positive라 하여 $\mathcal{L}(p,q)$에 orientation을 주자. $(\gamma_1,\gamma_2)\in\mathcal{L}(p,r)\times\mathcal{L}(r,q)$라 하고 [정리 12](#thm12){: data-lid="pbfwq" }의 증명의 기호를 사용하여, $t$가 충분히 클 때 $c'(t)$의 부호가 $-\varepsilon(\gamma_1)\varepsilon(\gamma_2)$임을 보인다.

$S$는 $x$ 성분을 통해 $\mathbb{R}^{\lambda_r}=T_rW^u(r)$의 열린집합과 동일시되므로 $\mathfrak{o}_r$가 $S$의 orientation을 정한다. $x$ 성분은 $W^s(r)=\{x=0\}$의 normal direction이므로, $\varepsilon(\gamma_1)$의 정의에 의해 $(0,y_0)$에서, 따라서 $S$의 모든 점에서 $-\nabla f$ 뒤에 $S$의 $\mathfrak{o}_r$-positive basis를 붙인 것의 $\mathfrak{o}_p$에 대한 부호는 $\varepsilon(\gamma_1)$이다. $c'(t)$는 $S$의 곡선 $(x(t),\alpha(x(t)))$의 tangent vector $w$로 나타내어지고, $v_i$들도 $-\nabla f\in TW^s(q)$의 배수를 더하여 $S$에 접하도록 택할 수 있다. 그러므로 $c'(t)$의 부호는 $S$에서 $(w,v_1,\ldots,v_{\lambda_q})$의 $\mathfrak{o}_r$에 대한 부호와 $\varepsilon(\gamma_1)$의 곱이다.

이제 이 $t$를 고정하고 $S$를 $\phi^t$로 움직이자. $\phi^t(S)$는 $(\beta(y(t)),y(t))$의 근방에서

$$\{(x,e^{-Bt}\alpha(e^{-At}x))\}$$

이므로, $t\rightarrow\infty$일 때 이 점에서의 tangent space는 $T_{(x_0,0)}W^u(r)$로 수렴한다. $\phi^t$는 $x$ 성분에 $e^{At}$로 작용하므로 $\mathfrak{o}_r$를 보존하고, $TM/TW^s(q)$의 orientation도 보존한다. (5)에 의해 $w$의 image의 $x$ 성분 $e^{At}x'(t)$는 $-Ax_0$으로 수렴하고 $y$ 성분은 $0$으로 수렴한다. 그런데 $(x_0,0)$에서 $-\nabla f=(Ax_0,0)$이다. 또 $W^u(r)\pitchfork W^s(q)$이므로 $v_i$들의 image가 $T_{(x_0,0)}W^u(r)$의 $\mathfrak{o}_q$-positive한 벡터들로 수렴하도록 택할 수 있다. 따라서 충분히 큰 $t$에 대하여 $(w,v_1,\ldots,v_{\lambda_q})$의 $\mathfrak{o}_r$에 대한 부호는 $T_{(x_0,0)}W^u(r)$에서 $(\nabla f,v_1,\ldots,v_{\lambda_q})$의 부호, 즉 $-\varepsilon(\gamma_2)$이다.

$c'(t)$는 끝점 $(\gamma_1,\gamma_2)$를 향하는 방향이므로, $\overline{\mathcal{L}}(p,q)$의 끝점 $(\gamma_1,\gamma_2)$에서 안쪽을 향하는 방향의 부호는 $\varepsilon(\gamma_1)\varepsilon(\gamma_2)$이다. $\overline{\mathcal{L}}(p,q)$의 component 중 닫힌구간인 것의 orientation은 한쪽 끝에서는 안쪽을, 다른 쪽 끝에서는 바깥쪽을 향하므로 두 끝점에서의 $\varepsilon(\gamma_1)\varepsilon(\gamma_2)$의 합은 $0$이다. $d^2p$에서 $q$의 계수는 이들을 모든 끝점에 대하여 더한 것이므로 $0$이다.
:::

::: 예시 17
[§Morse 부등식, ⁋예시 7](/ko/math/manifolds/morse_inequalities#ex7){: data-lid="xnij7" }의 $\RP^n$ 위의 함수 $f=\sum_jjx_j^2/\sum_jx_j^2$을 생각하자. $\RP^n$에 단위구면 $S^n$의 metric이 유도하는 metric을 주자. $S^n$에서 $\sum_kkx_k^2$의 gradient vector field의 $k$번째 성분은 $2(k-f)x_k$이고 공통의 배수는 $\RP^n$에서 보이지 않으므로, gradient flow는

$$\phi^t([x_0:\cdots:x_n])=[x_0:e^{-2t}x_1:\cdots:e^{-2nt}x_n]$$

이다. $p_j$ 근방의 좌표 $u_k=x_k/x_j$ ($k\neq j$)에서 $-\nabla f=-\sum_{k\neq j}2(k-j)u_k\partial/\partial u_k$이므로 이 metric은 adapted이고,

$$W^u(p_j)=\{x_j\neq 0, x_k=0\text{ for }k>j\},\qquad W^s(p_j)=\{x_j\neq 0, x_k=0\text{ for }k<j\}$$

이다. $W^u(p_i)$는 처음 $i+1$개의 좌표 방향을, $W^s(p_j)$는 $j$번째 이후의 좌표 방향을 모두 포함하므로, 이들이 만나면 $j\leq i$이고 교집합은 transverse하다. 즉 $(f,g)$는 Morse–Smale이다.

$\mathcal{M}(p_k,p_{k-1})$은 $x_{k-1}$과 $x_k$만 $0$이 아닌 점들로 이루어지므로, $\mathcal{L}(p_k,p_{k-1})$은 $x_{k-1}/x_k$의 부호 $\tau=\pm 1$에 따라 두 원소 $\gamma_\tau$를 갖는다. $T_{p_k}W^u(p_k)$의 orientation $\mathfrak{o}_{p_k}$를 좌표 $(u_0,\ldots,u_{k-1})$이 positively oriented이도록 택하자. $\gamma_\tau$ 위의 점 $u=(0,\ldots,0,\tau)$에서 $-\nabla f=2\tau\partial/\partial u_{k-1}$이다. 한편 $p_{k-1}$ 근방의 좌표 $x_i/x_{k-1}=u_i/u_{k-1}$ ($i<k-1$)은 $W^s(p_{k-1})$의 normal direction의 좌표이므로, $v_i=\tau\partial/\partial u_i$ ($0\leq i\leq k-2$)가 $\mathfrak{o}_{p_{k-1}}$-positive하다. 따라서

$$\left(2\tau\frac{\partial}{\partial u_{k-1}},\tau\frac{\partial}{\partial u_0},\ldots,\tau\frac{\partial}{\partial u_{k-2}}\right)$$

의 부호를 계산하면 $\varepsilon(\gamma_\tau)=(-1)^{k-1}\tau^k$이고,

$$dp_k=(-1)^{k-1}(1+(-1)^k)p_{k-1}=\begin{cases}-2p_{k-1}&\text{if $k$ is even}\\0&\text{if $k$ is odd}\end{cases}$$

이다. 즉 $C_\bullet(f)$는 [\[대수적 위상수학\] §CW 복체, ⁋예시 5](/ko/math/algebraic_topology/cw_complexes#ex5){: data-lid="lzi5m" }의 cellular chain complex와 부호를 제외하고 같다. $n\geq 2$이면 $H_1(C_\bullet(f))\cong\mathbb{Z}/2$이다. 반면 $\mathbb{Z}/2$ 계수에서는 두 trajectory가 상쇄되어 항상 $d=0$이고, Morse homology는 $0\leq k\leq n$에서 모두 $1$차원이다.

$n=2$일 때 $\overline{\mathcal{L}}(p_2,p_0)$을 직접 볼 수 있다. $W^u(p_2)$의 좌표 $(u_0,u_1)$에서 $\phi^t$는 $(e^{4t}u_0,e^{2t}u_1)$이므로, $\mathcal{L}(p_2,p_0)$의 원소는 $u_0$의 부호와 $\sigma=u_1/\sqrt{\lvert u_0\rvert}\in\mathbb{R}$로 정해진다.

{% diagram Math/Manifolds/Morse_Homology-3.svg width="18.18em" alt="RP^2를 원판의 경계점을 antipodal하게 동일시한 것으로 나타내었을 때의 trajectory: 가운데의 p_2에서 p_0으로 가는 trajectory들이 두 개의 족을 이룬다" %}

$\sigma\rightarrow\pm\infty$일 때 첫 trajectory는 $\gamma_\pm\in\mathcal{L}(p_2,p_1)$이고, 둘째 trajectory는 $x_0/x_1=u_0/u_1$의 부호로 정해진다. 따라서 $\overline{\mathcal{L}}(p_2,p_0)$은 두 닫힌구간이며, $u_0>0$인 것은 $(\gamma_+,\gamma_+)$와 $(\gamma_-,\gamma_-)$를, $u_0<0$인 것은 $(\gamma_+,\gamma_-)$와 $(\gamma_-,\gamma_+)$를 끝점으로 갖는다. $\varepsilon(\gamma_1)\varepsilon(\gamma_2)$는 차례대로 $-1,+1$과 $+1,-1$이므로 각각의 구간에서 합은 $0$이다.
:::

## Singular homology와의 비교

이제 $H_\bullet(C_\bullet(f))$가 $M$의 singular homology임을 보인다. CW complex의 skeleton의 역할은 다음 집합들이 한다.

$$U_k=\bigcup_{\lambda_q\leq k}W^s(q)$$

그럼 $U_{-1}=\emptyset$, $U_m=M$이다. (3)에 의해 $M\setminus U_k=\bigcup_{\lambda_q>k}W^s(q)$는 닫힌집합이므로 $U_k$는 열린집합이고, 모든 $t$에 대하여 $\phi^t(U_k)=U_k$이다.

뒤에서 continuation map을 다룰 때 $M$의 일부에서도 같은 결과가 필요하므로, 다음의 열린집합 $Z\subseteq M$에 대하여 논의한다.

$$\text{모든 $t$에 대하여 $\phi^t(Z)=Z$이고, 모든 $z\in Z$에 대하여 }\lim_{t\rightarrow\infty}\phi^t(z)\in Z\tag{6}$$

$Z=M$은 이를 만족한다. $p\in Z$가 critical point이면 $p$의 근방이 $Z$에 포함되므로 $W^u(p)\subseteq Z$이고, 따라서 (6)에 의해 $p$에서 나가는 trajectory는 모두 $Z$의 critical point로 간다. 즉 $Z$에 속하는 critical point들은 $C_\bullet(f)$의 subcomplex를 생성하고, 이를 $C_\bullet(Z)$로 적는다. $Z_k=Z\cap U_k$라 하자. $q\in Z$이고 $\lambda_q=k$일 때, $q$ 근방의 상자에 포함되는 원판 $\{y=0,\lvert x\rvert\leq\delta'\}\subseteq W^u(q)$를 $D_q$로 적고 여기에 $\mathfrak{o}_q$가 정하는 orientation을 준다. [명제 6](#prop6){: data-lid="tvipu" }에 의해 $W^u(q)\setminus\{q\}\subseteq U_{k-1}$이므로 $\partial D_q\subseteq Z_{k-1}$이다.

일반적으로 oriented compact $k$차원 manifold with boundary $E$에 대하여, $\partial E$를 제외한 모든 점 $z$에서 $H_k(E,E\setminus\{z\})\cong\mathbb{Z}$의 generator 중 $E$의 orientation에 대응되는 것으로 옮겨지는 원소 $[E]\in H_k(E,\partial E)$가 유일하게 존재한다. 실제로 $E$의 boundary에 바깥쪽으로 $\partial E\times[0,1)$을 붙인 manifold를 $N$이라 하면, $\partial E\times[0,1)$과 $N\setminus E=\partial E\times(0,1)$이 모두 $\partial E$와 homotopically equivalent하므로

$$H_k(N,N\setminus E)\cong H_k(N,\partial E\times[0,1))\cong H_k(E,\partial E)$$

이고, 원하는 결과는 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋보조정리 8](/ko/math/algebraic_topology/Poincare_duality#lem8){: data-lid="ihnca" }을 $N$과 그 compact subset $E$에 적용한 것이다.

$\partial E$에는 바깥쪽을 향하는 벡터를 처음에 놓는 규약으로 orientation을 준다. ([§경계가 있는 다양체, ⁋정의 9](/ko/math/manifolds/manifolds_with_boundary#def9){: data-lid="jrlza" }) $[E]$의 connecting homomorphism에 의한 image는 $\partial E$의 각 점에서 generator로 옮겨지고, 이 generator가 $\partial E$의 orientation에 대응되는 것인지는 그 점의 근방, 즉 $\mathbb{R}^k$의 반공간에서의 계산이므로 $k$에 의해서만 정해진다. 따라서 orientation과 generator의 대응을 $k$에 대하여 귀납적으로 정하여, 항상 이 image가 $[\partial E]$이도록 할 수 있다.

$E\subseteq Z_k$이고 $\partial E\subseteq Z_{k-1}$이면 $[E]$의 $H_k(Z_k,Z_{k-1})$에서의 image도 $[E]$로 적는다. 특히 $[D_q]\in H_k(Z_k,Z_{k-1})$이 정의되고, 반지름이 다른 두 원판의 차이는 $Z_{k-1}$에 속하므로 이는 $\delta'$의 선택과 무관하다.

::: 보조정리 18
(6)의 $Z$에 대하여, $j\neq k$이면 $H_j(Z_k,Z_{k-1})=0$이고, $H_k(Z_k,Z_{k-1})$은 $q\in\Crit(f)\cap Z$, $\lambda_q=k$인 $[D_q]$들을 basis로 갖는 free abelian group이다.
:::
::: 증명
이러한 $q$마다 상자의 interior $B_q=\{\lvert x\rvert<\delta,\lvert y\rvert<\delta\}$를 택하자. (3)에 의해 index가 $k$인 다른 critical point $q'$에 대하여 $q\not\in\cl W^s(q')$이므로, $\delta$를 줄여 $B_q\subseteq Z_k$이고 $B_q$들이 서로소이며 $B_q\cap W^s(q')=\emptyset$이라 할 수 있다. 그럼 $B_q\setminus\{x=0\}\subseteq Z_{k-1}$이다. $V=Z_{k-1}\cup\bigcup_qB_q$라 하자. $\{x=0\}$에 속하는 $B_q$의 점은 $t\geq 0$에서 $\phi^t$에 의해 $B_q$를 벗어나지 않고 $Z_{k-1}$은 불변이므로, $t\geq 0$이면 $\phi^t(V)\subseteq V$이다. 따라서 열린집합 $\phi^{-t}(V)$들은 $t$에 대하여 증가하고, $Z_k$의 임의의 점은 충분히 큰 $t$에서 $V$로 들어가므로 이들의 합집합은 $Z_k$이다. 특히 $Z_k$의 임의의 compact subset $K$에 대하여 $\phi^T(K)\subseteq V$인 $T\geq 0$이 존재한다.

Singular chain의 image는 compact이고 $\phi^T$는 $Z_{k-1}$을 보존하면서 identity와 homotopic하다. 따라서 $H_j(Z_k,Z_{k-1})$의 임의의 원소는 $(V,Z_{k-1})$의 cycle로 나타낼 수 있고, $(V,Z_{k-1})$의 cycle이 $(Z_k,Z_{k-1})$에서 boundary이면 이를 주는 chain을 $\phi^T$로 움직여 $(V,Z_{k-1})$에서도 boundary임을 안다. 즉 $H_j(V,Z_{k-1})\cong H_j(Z_k,Z_{k-1})$이다. $V$는 열린집합 $Z_{k-1}$과 $\bigcup_qB_q$의 합집합이므로 [\[대수적 위상수학\] §호몰로지의 계산, ⁋정리 2](/ko/math/algebraic_topology/computation_of_homology#thm2){: data-lid="qrueq" }에 의해

$$H_j(V,Z_{k-1})\cong\bigoplus_qH_j(B_q,B_q\setminus\{x=0\})$$

이다. $(B_q,B_q\setminus\{x=0\})$은 $y$ 방향으로 줄여 $k$차원 원판과 거기에서 원점을 제외한 것의 쌍과 homotopically equivalent하므로, 우변의 각 항은 $j=k$일 때 $[D_q]$로 생성되는 $\mathbb{Z}$이고 그 밖의 $j$에 대하여 $0$이다.
:::

::: 보조정리 19
$E\subseteq Z_k$가 oriented compact $k$차원 embedded submanifold with boundary이고 $\partial E\subseteq Z_{k-1}$이며, index가 $k$인 모든 $q\in\Crit(f)\cap Z$에 대하여 $E\pitchfork W^s(q)$라 하자. $z\in E\cap W^s(q)$에 대하여, $\mathfrak{o}_q$-positive한 $v_1,\ldots,v_k\in T_zE$가 $E$의 orientation에 대하여 positively oriented이면 $\varepsilon(z)=+1$, 그렇지 않으면 $\varepsilon(z)=-1$이라 하자. 그럼 $E\cap W^s(q)$들은 유한집합이고, $H_k(Z_k,Z_{k-1})$에서

$$[E]=\sum_{\lambda_q=k}\sum_{z\in E\cap W^s(q)}\varepsilon(z)[D_q]$$

이다.
:::
::: 증명
(3)에 의해 $W^s(q)$는 $U_k$의 닫힌집합이므로 $E\cap W^s(q)$는 compact이고, transversality에 의해 $0$차원이므로 유한집합이다. 이들 각각의 점 $z$에 대하여 $E$의 interior에 포함되고 서로소인 작은 닫힌 원판 $E_z\ni z$를 택하고, $E$에서 $E_z$들의 interior를 제외한 것을 $E'$이라 하자. Excision에 의한 isomorphism $H_k(E,E')\cong\bigoplus_zH_k(E_z,\partial E_z)$에서 $[E]$의 image는 각각의 $E_z$의 interior의 점에서 $E$의 orientation에 대응되는 generator로 옮겨지므로 $([E_z])_z$이다. $E'\subseteq Z_{k-1}$이므로 $H_k(Z_k,Z_{k-1})$에서 $[E]=\sum_z[E_z]$이다.

$z\in W^s(q)$라 하고, $\phi^T(z)$가 $q$ 근방의 상자의 interior에 속하는 $T$를 택하자. $E_z$를 충분히 작게 택하면 $\phi^T(E_z)$도 이 interior에 포함되고, transversality에 의해 $x$ 성분은 $\phi^T(E_z)$에서 $\mathbb{R}^k$의 원점의 닫힌근방으로의 diffeomorphism이다. $\phi^T$가 $W^s(q)$의 normal direction의 orientation을 보존하므로, 이 diffeomorphism은 $\varepsilon(z)=+1$이면 orientation을 보존하고 $\varepsilon(z)=-1$이면 뒤집는다. 따라서 $[E_z]=[\phi^T(E_z)]=\varepsilon(z)[D_q]$이다.
:::

::: 정리 20
(6)의 $Z$에 대하여, $q\mapsto[D_q]$는 isomorphism $H_k(C_\bullet(Z))\cong H_k(Z)$를 유도한다. 특히

$$H_k(C_\bullet(f))\cong H_k(M),\qquad H_k(C_\bullet(f;\mathbb{Z}/2))\cong H_k(M;\mathbb{Z}/2)$$

이다.
:::
::: 증명
[보조정리 18](#lem18){: data-lid="intbs" }에 의해 $q\mapsto[D_q]$는 isomorphism $C_k(Z)\cong H_k(Z_k,Z_{k-1})$을 준다. 우선 connecting homomorphism $\partial:H_k(Z_k,Z_{k-1})\rightarrow H_{k-1}(Z_{k-1})$과 $H_{k-1}(Z_{k-1})\rightarrow H_{k-1}(Z_{k-1},Z_{k-2})$의 합성이 $d$에 대응됨을 보이자. 이 합성은 $[D_p]$를 $[\partial D_p]$로 보낸다. $D_p$에서 $-\nabla f=(Ax,0)$은 $\partial D_p$에서 바깥쪽을 향한다. $W^u(p)\setminus\{p\}$의 trajectory는 모두 $\partial D_p$와 정확히 한 점에서 만나므로, $\lambda_r=k-1$인 $r$에 대하여 $\partial D_p\cap W^s(r)$는 $\mathcal{L}(p,r)$와 일대일로 대응된다. $W^u(p)\pitchfork W^s(r)$이고 $-\nabla f$는 $W^s(r)$에 접하므로 이 교집합은 transverse하다. 또 $\gamma\in\mathcal{L}(p,r)$에 대응되는 점 $z$에서 $\mathfrak{o}_r$-positive한 $v_1,\ldots,v_{k-1}\in T_z\partial D_p$가 $\partial D_p$에서 positively oriented인 것은 $(-\nabla f,v_1,\ldots,v_{k-1})$이 $\mathfrak{o}_p$-positive인 것과 같으므로 $\varepsilon(z)=\varepsilon(\gamma)$이다. 따라서 [보조정리 19](#lem19){: data-lid="euia8" }를 $E=\partial D_p$에 적용하면 $[\partial D_p]=\sum_r\sum_\gamma\varepsilon(\gamma)[D_r]$를 얻는다.

나머지는 cellular homology의 경우와 같다. [보조정리 18](#lem18){: data-lid="s64cv" }과 $(Z_k,Z_{k-1})$의 long exact sequence에 의해 $j>k$이면 $H_j(Z_k)=0$이고, $H_k(Z_{k+1})\cong H_k(Z_{k+2})\cong\cdots\cong H_k(Z)$이다. $H_k(Z_{k-1})=0$이므로 $H_k(Z_k)\rightarrow H_k(Z_k,Z_{k-1})$은 단사이고, 그 image는 $\ker\partial$이다. $H_{k-1}(Z_{k-1})\rightarrow H_{k-1}(Z_{k-1},Z_{k-2})$도 단사이므로 $\ker\partial=\ker d$이다. 한편 $H_k(Z_{k+1},Z_k)=0$이므로 $H_k(Z_{k+1})$은 $H_k(Z_k)$를 $H_{k+1}(Z_{k+1},Z_k)$의 image로 나눈 것이고, 이 image는 $\ker d$에서 $\im d$에 대응된다. 따라서 $H_k(Z)\cong\ker d/\im d$이다.

$Z=M$이면 첫째 isomorphism을 얻고, 모든 논증을 $\mathbb{Z}/2$ 계수로 반복하면 둘째 isomorphism을 얻는다.
:::

증명에서 얻은 isomorphism을

$$\Psi_{(f,g)}:H_k(C_\bullet(f))\rightarrow H_k(M)$$

으로 적자. 이는 다음과 같이 주어진다. $a=\sum_pn_pp\in C_k(f)$가 $da=0$을 만족하면, $H_k(U_k,U_{k-1})$에서 $\sum_pn_p[D_p]$를 나타내는 $U_k$의 singular cycle $\tilde{a}$가 존재하고, $\Psi_{(f,g)}([a])=[\tilde{a}]$이다.

[예시 8](#ex8){: data-lid="8i56o" }의 기울인 torus에서는 $H_0$과 $H_2$가 $\mathbb{Z}$이고 index가 $0$과 $2$인 critical point가 하나씩이므로, [정리 20](#thm20){: data-lid="22plk" }에 의해 정수 계수에서도 $d=0$이어야 한다. 즉 index의 차이가 $1$인 각각의 쌍에 대하여 두 trajectory의 부호는 서로 반대이다.

## Continuation map

[정리 20](#thm20){: data-lid="jp01z" }에 의해 $H_\bullet(C_\bullet(f))$는 $f$, $g$와 orientation을 어떻게 택하더라도 서로 isomorphic하다. 서로 다른 선택에서 얻은 complex들 사이에는 trajectory를 세어 얻는 chain map이 있고, 이 chain map이 위의 isomorphism과 compatible하다.

Morse–Smale인 두 쌍 $(f_0,g_0)$, $(f_1,g_1)$과 각각의 orientation들을 고정하자. 이 chain map은 $f_0$의 critical point를 $s=0$에, $f_1$의 critical point를 $s=1$에 갖고 앞의 것들의 index만 $1$만큼 커지는 $M\times[0,1]$ 위의 함수를 만들어, 그 사이의 trajectory를 센 것이다. 앞에서 얻은 [정리 11](#thm11){: data-lid="8zgg3" }, [정리 12](#thm12){: data-lid="clclc" }, [정리 16](#thm16){: data-lid="b60e5" }은 boundary가 없는 compact manifold에 대한 것이므로, $M\times[0,1]$ 두 개를 양 끝에서 붙인 $M\times S^1$ 위에서 대칭인 함수를 만들고 그 중 한쪽만을 본다. $S^1=\mathbb{R}/2\mathbb{Z}$의 좌표를 $s\in[-1,1]$이라 하고, $M\times S^1$ 위의 함수

$$F(x,s)=f_s(x)+h(s)$$

를 다음과 같이 택한다. $f_s$는 $s$에 대하여 $C^\infty$로 변하는 함수들의 족으로 $f_{-s}=f_s$이고, $\lvert s\rvert\leq 1/4$에서 $f_s=f_0$, $\lvert s\rvert\geq 3/4$에서 $f_s=f_1$이다. $h$는 $h(-s)=h(s)$인 함수이고, 상수 $b>0$에 대하여 $\lvert s\rvert\leq 1/4$에서 $h'(s)=-2bs$, $3/4\leq s\leq 1$에서 $h'(s)=-2b(1-s)$이며, $1/4\leq s\leq 3/4$에서 $h'(s)<-\max_M\lvert\partial f_s/\partial s\rvert$이다. $b$를 충분히 크게 하면 이러한 $h$가 존재한다. $0<s<1$에서 $\partial F/\partial s<0$이므로

$$\Crit(F)=(\Crit(f_0)\times\{0\})\cup(\Crit(f_1)\times\{1\})$$

이고, $h$는 $s=0$에서 최대, $s=1$에서 최소이므로 $F$는 Morse function이며 $(p,0)$의 index는 $\lambda_p+1$, $(q,1)$의 index는 $\lambda_q$이다.

$M\times S^1$의 metric $G$는 $\lvert s\rvert\leq 1/4$에서 $g_0+\dd{s}^2$, $\lvert s\rvert\geq 3/4$에서 $g_1+\dd{s}^2$이고 $s\mapsto-s$에 대하여 불변이도록 택한다. 이는 $F$에 adapted이다. $\lvert s\rvert\leq 1/4$에서 $s$는 $s'=2bs$를 만족하므로, $M\times\{0\}$은 flow에 대하여 불변이고 $W^s((p,0))=W^s(p)\times\{0\}$이다. 마찬가지로 $M\times\{1\}$도 불변이고 $W^u((q,1))=W^u(q)\times\{1\}$이다. 따라서 $(f_0,g_0)$과 $(f_1,g_1)$이 Morse–Smale이라는 것으로부터, $W^u((p,0))$과 $W^s((q,1))$의 transversality를 제외한 Morse–Smale 조건은 모두 성립한다. $1/4\leq\lvert s\rvert\leq 3/4$에서 $G$를 조금 바꾸어 나머지 조건도 성립하게 할 수 있다. 이는 [정리 7](#thm7){: data-lid="rlph4" }과 같은 종류의 결과이고, 역시 진술만 한다. 이하 $(F,G)$는 Morse–Smale이라 하자.

$M\times(0,1)$은 flow에 대하여 불변이다. $T_{(p,0)}W^u((p,0))=\mathbb{R}\partial_s\oplus T_pW^u(p)$에는 $\partial_s$를 처음에 놓고 $\mathfrak{o}_p$를 붙인 orientation을, $T_{(q,1)}W^u((q,1))=T_qW^u(q)$에는 $\mathfrak{o}_q$를 준다.

::: 정의 21
$p\in\Crit(f_0)$과 $q\in\Crit(f_1)$에 대하여 $\mathcal{L}((p,0),(q,1))$의 원소 중 $M\times(0,1)$에 포함되는 것들의 집합을 $\mathcal{L}^+(p,q)$라 하자. $(F,G)$가 정의하는 *continuation map* $\Phi:C_k(f_0)\rightarrow C_k(f_1)$은

$$\Phi(p)=\sum_{\lambda_q=k}\sum_{\gamma\in\mathcal{L}^+(p,q)}\varepsilon(\gamma)q$$

이다.
:::

$\lambda_p=\lambda_q$이면 $(p,0)$과 $(q,1)$의 index의 차이는 $1$이므로 [정리 11](#thm11){: data-lid="017og" }에 의해 이 합은 유한하다.

::: 정리 22
$\Phi$는 chain map이고, $\Phi$가 homology에 유도하는 homomorphism $\Phi_\ast$는

$$\Psi_{(f_1,g_1)}\circ\Phi_\ast=\Psi_{(f_0,g_0)}$$

을 만족한다. 특히 $\Phi_\ast$는 isomorphism이고 $(F,G)$의 선택과 무관하다.
:::
::: 증명
**1단계: Chain map.** $\lambda_q=\lambda_p-1$이라 하고 $\overline{\mathcal{L}}((p,0),(q,1))$의 원소 중 $M\times[0,1]$에 포함되는 것들을 보자. [정리 12](#thm12){: data-lid="8p22f" }에 의해 $\overline{\mathcal{L}}((p,0),(q,1))$은 compact 1차원 manifold with boundary이고, broken trajectory의 근처에 있는 trajectory는 그 broken trajectory가 $0<\lvert s\rvert<1$에서 지나는 쪽과 같은 쪽을 지난다. 따라서 $M\times[0,1]$에 포함되는 것들은 이 manifold의 열린집합이면서 닫힌집합이고, [정리 16](#thm16){: data-lid="8crpd" }의 증명에 의해 그 경계점에서의 $\varepsilon(\gamma_1)\varepsilon(\gamma_2)$의 합은 $0$이다.

이 경계점들은 두 종류이다. 첫째는 $\gamma\in\mathcal{L}(p,r)$에 대한 $\gamma\times\{0\}$과 $\mathcal{L}^+(r,q)$의 원소로 이루어진 것이다. $W^s((r,0))$의 normal direction의 orientation은 $\partial_s$ 뒤에 $W^s(r)$의 normal direction의 positively oriented basis를 붙인 것으로 주어지므로, $\gamma\times\{0\}$의 부호는 $(-\nabla f_0,\partial_s,v_1,\ldots,v_{\lambda_r})$를 $(\partial_s,\mathfrak{o}_p)$와 비교한 것, 즉 $-\varepsilon(\gamma)$이다. 둘째는 $\mathcal{L}^+(p,r)$의 원소와 $\gamma\in\mathcal{L}(r,q)$에 대한 $\gamma\times\{1\}$로 이루어진 것이고, $\gamma\times\{1\}$의 부호는 $\varepsilon(\gamma)$이다. 따라서 합이 $0$이라는 것은 $-\Phi(dp)+d\Phi(p)$에서 $q$의 계수가 $0$이라는 것이다. $M=S^1$이고 $f_0$, $f_1$이 각각 최대점과 최소점을 하나씩 가질 때, 둘째 종류의 $r$을 $r'$으로 적으면 $M\times[0,1]$을 펼친 그림은 다음과 같다.

{% diagram Math/Manifolds/Morse_Homology-4.svg width="26.68em" alt="M×[0,1] 위의 두 종류의 broken trajectory: (r,0)을 지나는 것과 (r',1)을 지나는 것이 (p,0)에서 (q,1)로 가는 trajectory들의 극한이다" %}

**2단계: $s\neq 0$인 영역.** $Z=\{(x,s)\in M\times S^1\mid s\neq 0\}$은 flow에 대하여 불변인 열린집합이다. $Z$의 점은 $W^s((p,0))\subseteq M\times\{0\}$에 속하지 않으므로 $t\rightarrow\infty$일 때 $(q,1)$ 꼴의 critical point로 수렴한다. 즉 $Z$는 (6)을 만족하고, $C_\bullet(Z)=C_\bullet(f_1)$이다. $i:M\rightarrow Z$, $i(x)=(x,1)$은 homotopy equivalence이고 $f_1$에 대한 $U_k$와 $D_q$를 각각 $Z_k$와 $D_{(q,1)}$로 보내므로, [정리 20](#thm20){: data-lid="p32nt" }의 isomorphism $H_k(C_\bullet(Z))\cong H_k(Z)$는 $i_\ast\circ\Psi_{(f_1,g_1)}$이다.

**3단계: 비교.** $a=\sum_pn_pp\in C_k(f_0)$이 $da=0$을 만족한다 하고, 이로부터 얻은 $U_k$의 singular cycle을 $\tilde{a}$라 하자. 여기서 $U_k$와 $U_{k-1}$은 $f_0$에 대한 것이다. $0<s_0<1/4$에 대하여 $i_{s_0}:M\rightarrow Z$를 $i_{s_0}(x)=(x,s_0)$으로 정의하자. $K\subseteq U_k$가 compact이면 충분히 작은 모든 $s_0$에 대하여 $i_{s_0}(K)\subseteq Z_k$이다. 그렇지 않다면 $\lambda_q>k$인 어떤 $q$와 $K$의 점들 $x_n\rightarrow x\in K$, $s_n\rightarrow 0$이 존재하여 $(x_n,s_n)\in W^s((q,1))$이다. $x\in W^s(r)$이라 하면 $(x,0)\in W^s((r,0))$이므로, [보조정리 10](#lem10){: data-lid="0fd2j" }에 의해 $(r,0)$에서 $(q,1)$로 가는 broken trajectory가 존재한다. 두 critical point의 index를 비교하면 $\lambda_r+1>\lambda_q$, 즉 $\lambda_r\geq\lambda_q>k$이고, 이는 $x\in U_k$에 모순이다. $U_{k-1}$과 $Z_{k-1}$에 대해서도 같다.

$\tilde{a}$와 $\sum_pn_pD_p$의 차이는 $U_k$의 chain의 boundary와 $U_{k-1}$의 chain의 합이고, 이들의 image는 compact이다. 따라서 충분히 작은 $s_0$에 대하여 $H_k(Z_k,Z_{k-1})$에서

$$[i_{s_0}(\tilde{a})]=\sum_pn_p[D_p\times\{s_0\}]$$

이다. 이제 $[D_p\times\{s_0\}]$을 계산하자. $D_p\subseteq U_k$이고 $\partial D_p\subseteq U_{k-1}$이므로, 위에서 보인 것에 의해 충분히 작은 $s_0$에 대하여 $D_p\times\{s_0\}\subseteq Z_k$이고 $\partial D_p\times\{s_0\}\subseteq Z_{k-1}$이다. $D_p\times\{s_0\}$은 $W^u((p,0))$에 포함되고, $\lvert s\rvert\leq 1/4$에서 $s'=2bs$이므로 $-\nabla F$에 transverse하다. 따라서 $W^u((p,0))\pitchfork W^s((q,1))$로부터 $D_p\times\{s_0\}\pitchfork W^s((q,1))$을 얻는다. $\lambda_q=k$일 때 $\mathcal{L}^+(p,q)$의 원소는 $s=s_0$인 점을 정확히 하나 지난다. $0<s\leq 1/4$에서 $s$는 flow를 따라 증가하므로 한 번 $1/4$을 넘은 trajectory는 이 영역으로 돌아오지 않기 때문이다. $\mathcal{L}^+(p,q)$는 유한집합이고 $s_0\rightarrow 0$일 때 이 점은 $(p,0)$으로 수렴하므로, 충분히 작은 $s_0$에 대하여 이 점들은 $D_p\times\{s_0\}$에 속한다. 거꾸로 $D_p\times\{s_0\}$과 $W^s((q,1))$이 만나는 점은 $\mathcal{L}^+(p,q)$의 원소를 하나씩 정한다. 이 점에서 $-\nabla F$의 $\partial_s$ 성분은 양수이고 $D_p\times\{s_0\}$의 orientation은 $\mathfrak{o}_p$가 정하는 것이므로, [보조정리 19](#lem19){: data-lid="um979" }의 부호는 $\varepsilon(\gamma)$와 같다. 따라서 [보조정리 19](#lem19){: data-lid="f8fuw" }에 의해

$$[D_p\times\{s_0\}]=\sum_{\lambda_q=k}\sum_{\gamma\in\mathcal{L}^+(p,q)}\varepsilon(\gamma)[D_{(q,1)}]$$

이고, 우변은 $\Phi(p)$에 대응된다. 즉 $Z_k$의 cycle $i_{s_0}(\tilde{a})$는 $H_k(Z_k,Z_{k-1})\cong C_k(f_1)$에서 $\Phi(a)$에 대응되고, 2단계에 의해 $H_k(Z)$에서 $[i_{s_0}(\tilde{a})]=i_\ast\Psi_{(f_1,g_1)}([\Phi(a)])$이다. $i_{s_0}$과 $i$는 $Z$에서 homotopic하므로 좌변은 $i_\ast[\tilde{a}]=i_\ast\Psi_{(f_0,g_0)}([a])$이다. $i_\ast$가 isomorphism이므로 원하는 등식을 얻는다.
:::

Chain map $\Phi$ 자체는 $(F,G)$에 의존하지만, [정리 22](#thm22){: data-lid="kic7k" }에 의해 $\Phi_\ast$는 두 쌍 $(f_0,g_0)$, $(f_1,g_1)$과 orientation들만으로 정해진다. 세 쌍 $(f_i,g_i)$ 사이의 continuation map을 $\Phi_{ij}:C_\bullet(f_i)\rightarrow C_\bullet(f_j)$로 적으면, $\Psi$와 compatible하다는 것으로부터

$$(\Phi_{12})_\ast\circ(\Phi_{01})_\ast=(\Phi_{02})_\ast,\qquad(\Phi_{00})_\ast=\id$$

이다. 따라서 모든 선택에 대한 $H_\bullet(C_\bullet(f))$들은 정해진 isomorphism들로 서로 동일시되고, 이 동일시는 $H_\bullet(M)$과의 비교와 일치한다.

---

**참고문헌**

**[Sch]** M. Schwarz, *Morse Homology*, Progress in Mathematics **111**, Birkhäuser, 1993.  
**[AD]** M. Audin and M. Damian, *Morse Theory and Floer Homology*, Universitext, Springer, 2014.  
**[Hut]** M. Hutchings, *Lecture notes on Morse homology (with an eye towards Floer theory and pseudoholomorphic curves)*, 2002.  
**[Mil]** J. Milnor, *Morse Theory*, Annals of Mathematics Studies **51**, Princeton University Press, 1963.

---
