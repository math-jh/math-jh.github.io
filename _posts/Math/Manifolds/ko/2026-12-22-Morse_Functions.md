---
title: "Morse function"
description: "Morse function의 조건을 transversality로 옮기고, 이를 이용하여 모든 manifold 위에 Morse function이 충분히 많이 존재함을 증명한다. 평면곡선의 distance function, torus의 height function, complex projective space의 표준적인 Morse function의 critical point와 index를 계산한다."
excerpt: "Morse function의 존재와 조밀성, complex projective space와 torus 위의 Morse function"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/morse_functions
sidebar: 
    nav: "manifolds-ko"

date: 2026-12-22
weight: 21
published: false

---

Morse function은 모든 critical point가 nondegenerate인 함수이고 ([\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정의 3](/ko/math/symplectic_geometry/morse_stationary_phase#def3){: data-lid="6pv6f" }), 각각의 critical point의 근방에서는 [\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋정리 6](/ko/math/symplectic_geometry/morse_stationary_phase#thm6){: data-lid="uzv4s" }에 의해 좌표를 잘 택하여 부호가 붙은 제곱들의 합으로 나타낼 수 있다. 따라서 주어진 manifold $M$을 Morse function을 통해 분석하기 위해서는 우선 $M$ 위에 이러한 함수가 존재하는지를 알아야 한다. 이번 글에서는 [§Sard 정리와 횡단성](/ko/math/manifolds/transversality){: data-lid="b7sjt" }의 결과들을 이용하여 이러한 함수가 충분히 많이 있음을 보이고, 몇몇 manifold 위의 Morse function을 구체적으로 계산한다.

이 글에서 $M$은 $m$차원 manifold이고, $f\in C^\infty(M)$의 critical point들의 집합을 $\Crit(f)$로 적는다.

## Morse 조건과 transversality

$C^\infty$ 함수 $f:M\rightarrow\mathbb{R}$의 미분 $\dd{f}$는 $T^\ast M$의 section이고, 특히 $C^\infty$ 함수 $M\rightarrow T^\ast M$이다. ([§접다발과 여접다발, ⁋정의 7](/ko/math/manifolds/tangent_and_cotangent_bundles#def7){: data-lid="kplao" }) $T^\ast M$의 zero section의 image를 $Z_M$이라 하자. 이는 $M$과 diffeomorphic한 $T^\ast M$의 embedded submanifold이고 $\Crit(f)=(\dd{f})^{-1}(Z_M)$이다.

::: 명제 1
$f\in C^\infty(M)$에 대하여 다음이 모두 동치이다.

1. $f$는 Morse function이다.
2. $M$을 덮는 coordinate system들 $(U,(x^i))$ 각각에 대하여, $0$이 다음의 함수

    $$\partial f:U\rightarrow\mathbb{R}^m,\qquad \partial f(p)=\left(\frac{\partial f}{\partial x^1}(p),\ldots,\frac{\partial f}{\partial x^m}(p)\right)$$

    의 regular value이다.
3. $\dd{f}\pitchfork Z_M$이다.
:::
::: 증명
$p\in U$에 대하여 $\partial f(p)=0$인 것은 $p\in\Crit(f)$인 것과 같다. 또 이러한 $p$에서 $\partial f$의 야코비 행렬은 $\left(\partial^2f/\partial x^i\partial x^j(p)\right)$, 즉 좌표 $(x^i)$에 대한 $\Hess_p(f)$의 행렬이다. 따라서 첫째 조건과 둘째 조건은 동치이다. 한편 $T^\ast M$의 $U$ 위로의 제한은 좌표 $(x^i)$를 통해 $U\times\mathbb{R}^m$과 diffeomorphic하고, 이를 통해 $\dd{f}$는 $p\mapsto(p,\partial f(p))$이며 $Z_M$은 $U\times\{0\}$이다. 따라서 $p\in\Crit(f)$에서 $\dd{f}$가 $Z_M$에 transverse하다는 조건은 $\dd{(\partial f)_p}$가 전사라는 것이다.
:::

특히 Morse function $f$에 대하여 $\Crit(f)$는 [§Sard 정리와 횡단성, ⁋정리 7](/ko/math/manifolds/transversality#thm7){: data-lid="za6lc" }에 의해 공집합이거나 $0$차원 embedded submanifold이다. 즉 Morse function의 critical point들은 isolated이고, 이는 [\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋따름정리 7](/ko/math/symplectic_geometry/morse_stationary_phase#cor7){: data-lid="ldlim" }에서 Morse lemma로부터 얻은 것과 같은 결과이다. $\Crit(f)$는 닫힌집합이므로, $M$의 임의의 compact subset은 유한 개의 critical point만을 포함한다.

## Morse function의 존재

[명제 1](#prop1){: data-lid="s0dev" }에 의해 Morse function을 찾는 것은 transverse한 함수를 찾는 것과 같으므로, parametric transversality를 이용할 수 있다. 이를 위해서는 $f$를 충분히 많은 방향으로 움직이는 함수들의 족이 필요한데, 유클리드 공간으로의 immersion의 성분들이 이를 준다.

::: 정리 2
Immersion $F=(F^1,\ldots,F^N):M\rightarrow\mathbb{R}^N$과 $f\in C^\infty(M)$이 주어졌다 하자. 그럼 a.e. $a=(a_1,\ldots,a_N)\in\mathbb{R}^N$에 대하여 함수

$$f_a=f+\sum_{i=1}^Na_iF^i$$

는 Morse function이다.
:::
::: 증명
$p\in M$이라 하자. $F$가 immersion이므로 [§부분다양체와 역함수 정리, ⁋따름정리 10](/ko/math/manifolds/submanifolds#cor10){: data-lid="nzjyo" }에 의해 적당한 $i_1<\cdots<i_m$에 대하여 $x^k=F^{i_k}$들이 $p$의 어떤 열린근방 $U$에서 coordinate system을 이룬다. $C^\infty$ 함수 $\Phi:U\times\mathbb{R}^N\rightarrow\mathbb{R}^m$을

$$\Phi(p,a)=\partial f_a(p)=\partial f(p)+\sum_{i=1}^Na_i\partial F^i(p)$$

로 정의하자. $\partial F^{i_k}=\partial x^k$는 $\mathbb{R}^m$의 $k$번째 standard basis vector이므로, $\Phi$를 $a_{i_1},\ldots,a_{i_m}$에 대하여 미분한 것들은 $\mathbb{R}^m$을 span한다. 따라서 $\Phi$는 submersion이고, [§Sard 정리와 횡단성, ⁋정리 9](/ko/math/manifolds/transversality#thm9){: data-lid="i9brb" }를 $Z=\{0\}$에 적용하면 a.e. $a$에 대하여 $0$은 $\partial f_a:U\rightarrow\mathbb{R}^m$의 regular value이다. $M$은 이러한 $U$ countable개로 덮이므로, a.e. $a$에 대하여 이 조건이 이들 모두에서 동시에 성립한다. 이제 [명제 1](#prop1){: data-lid="tg708" }에 의해 원하는 결과를 얻는다.
:::

::: 따름정리 3
$M$이 $\mathbb{R}^N$의 부분다양체라 하고, $a,q\in\mathbb{R}^N$에 대하여 $M$ 위의 함수

$$h_a(p)=\langle a,p\rangle,\qquad L_q(p)=\lvert p-q\rvert^2$$

을 생각하자. 그럼 a.e. $a$에 대하여 $h_a$는 Morse function이고, a.e. $q$에 대하여 $L_q$는 Morse function이다.
:::
::: 증명
Inclusion $F:M\hookrightarrow\mathbb{R}^N$에 [정리 2](#thm2){: data-lid="rfj2x" }를 적용한다. $f=0$이면 $f_a=h_a$이다. $f(p)=\lvert p\rvert^2$이면

$$L_q(p)=\lvert p\rvert^2-2\langle q,p\rangle+\lvert q\rvert^2=f_{-2q}(p)+\lvert q\rvert^2$$

이고, 상수 $\lvert q\rvert^2$은 critical point와 Hessian에 영향을 주지 않는다. $q\mapsto-2q$는 measure가 $0$인 집합을 measure가 $0$인 집합으로 보내는 diffeomorphism이므로 원하는 결과를 얻는다.
:::

$h_a$를 $a$ 방향의 *height function*, $L_q$를 $q$로부터의 *distance function*이라 부른다. 유클리드 공간으로의 embedding은 항상 존재하므로 다음을 얻는다.

::: 따름정리 4
임의의 manifold $M$에 대하여 다음이 성립한다.

1. 모든 $c\in\mathbb{R}$에 대하여 $\{p\in M\mid f(p)\leq c\}$가 compact이고 아래로 bounded인 Morse function $f$가 존재한다.
2. 임의의 $f\in C^\infty(M)$과 $\varepsilon>0$에 대하여, 모든 점에서 $\lvert g-f\rvert<\varepsilon$인 Morse function $g$가 존재한다.
3. 임의의 $f\in C^\infty(M)$에 대하여 Morse function들의 수열 $(g_j)$가 존재하여, 임의의 $k$와 임의의 coordinate system의 임의의 compact subset에서 $g_j$의 $k$계 이하의 모든 편미분이 $f$의 해당하는 편미분으로 균등수렴한다.
:::
::: 증명
[§Sard 정리와 횡단성, ⁋정리 13](/ko/math/manifolds/transversality#thm13){: data-lid="kt3c5" }에 의해 image가 닫힌집합인 embedding $F:M\rightarrow\mathbb{R}^{2m+1}$이 존재한다.

1. $M$을 $F(M)$과 동일시하고, [따름정리 3](#cor3){: data-lid="h9vbg" }에 의해 $L_q$가 Morse function이도록 하는 $q$를 택하자. $\{L_q\leq c\}$는 닫힌집합 $M$과 $q$를 중심으로 하는 닫힌 공의 교집합이거나 공집합이므로 compact이다.
2. $y\mapsto y/\sqrt{1+\lvert y\rvert^2}$을 $F$에 합성하여 $\lvert F\rvert<1$인 immersion을 얻는다. [정리 2](#thm2){: data-lid="2qeig" }에 의해 $\lvert a\rvert<\varepsilon$이고 $f_a$가 Morse function인 $a$가 존재하고, $\lvert f_a-f\rvert=\lvert\langle a,F\rangle\rvert\leq\lvert a\rvert<\varepsilon$이다.
3. $f_{a^{(j)}}$가 Morse function이고 $a^{(j)}\rightarrow 0$인 수열을 택하여 $g_j=f_{a^{(j)}}$라 하면, $g_j-f=\sum_ia^{(j)}_iF^i$의 편미분들은 compact set에서 $0$으로 균등수렴한다.
:::

셋째 결과는 coordinate system의 compact subset마다 모든 계수의 편미분이 균등수렴하는 것을 수렴으로 하는 $C^\infty(M)$의 위상에서 Morse function들의 집합이 dense라는 것이다. $M$이 compact이면 이 집합은 열린집합이기도 하다. 실제로 $f$가 Morse function이라는 조건은 각각의 coordinate system에서

$$\lvert\partial f\rvert+\left\lvert\det\left(\frac{\partial^2f}{\partial x^i\partial x^j}\right)\right\rvert>0$$

이라는 것과 같다. $M$을 coordinate system에 포함되는 유한 개의 compact set으로 덮으면 이들 위에서 좌변은 양의 최솟값을 가지므로, 이들 위에서 $g$의 $2$계 이하의 편미분이 $f$의 편미분과 충분히 가까우면 $g$에 대해서도 같은 부등식이 성립한다.

다음 예시는 [따름정리 3](#cor3){: data-lid="oux9u" }에서 제외해야 하는 $q$들의 집합을 구체적으로 보여준다.

::: 예시 5
평면 위의 embedded curve $M\subseteq\mathbb{R}^2$를 단위속력으로 parametrize한 것을 $\gamma$라 하고, $T=\gamma'$과 이를 반시계방향으로 $90$도 회전한 $\nu$에 대하여 $T'=\kappa\nu$라 하자. $L_q(\gamma(s))=\lvert\gamma(s)-q\rvert^2$을 미분하면

$$\frac{\dd{}}{\dd{s}}L_q=2\langle\gamma-q,T\rangle,\qquad\frac{\dd{}^2}{\dd{s}^2}L_q=2(1+\kappa\langle\gamma-q,\nu\rangle)$$

이다. 따라서 $\gamma(s)$가 $L_q$의 critical point인 것은 $q$가 $\gamma(s)$에서의 normal line 위에 있는 것, 즉 $q=\gamma(s)+u\nu(s)$인 $u\in\mathbb{R}$이 존재하는 것이다. 이 때 이계도함수는 $2(1-u\kappa(s))$이므로, $\gamma(s)$가 degenerate critical point인 것은 $\kappa(s)\neq 0$이고 $u=1/\kappa(s)$인 것과 같다. 즉 $L_q$가 Morse function이 아닌 $q$들은 정확히 곡률중심들의 자취

$$\gamma(s)+\frac{1}{\kappa(s)}\nu(s)\qquad(\kappa(s)\neq 0)$$

이다. 이 자취를 $M$의 *evolute*라 부른다.

$a>b>0$일 때 타원 $(a\cos t,b\sin t)$의 evolute는

$$\left(\frac{a^2-b^2}{a}\cos^3t,-\frac{a^2-b^2}{b}\sin^3t\right)$$

이다. 다음 그림은 $a=2$, $b=3/2$인 경우이다.

{% diagram Math/Manifolds/Morse_Functions-1.svg width="17.13em" alt="타원과 그 evolute: evolute 안쪽의 점 q에서는 타원에 내린 normal line의 발이 네 개이고, 바깥쪽의 점 q'에서는 두 개이다" %}

$L_q$의 critical point는 $q$를 지나는 normal line들의 발이다. $q$가 evolute를 지나지 않고 움직이는 동안 모든 critical point는 nondegenerate이므로, 음함수 정리에 의해 critical point들은 $q$를 따라 연속적으로 움직이고 그 개수와 index는 변하지 않는다. 따라서 evolute의 안쪽과 바깥쪽에서 각각 하나의 $q$에 대해서만 이를 세면 된다. $q=0$이면 $L_q$는 $(0,\pm b)$에서 최소, $(\pm a,0)$에서 최대이고 다른 critical point를 갖지 않는다. 즉 $q$가 evolute의 안쪽에 있으면 critical point는 네 개이고, 그 중 둘은 index가 $0$, 둘은 index가 $1$이다. $q$가 매우 멀리 있으면 $(L_q-\lvert q\rvert^2)/\lvert q\rvert$와 그 이계 이하의 도함수들은 $q/\lvert q\rvert$ 방향의 height function에 $-2$를 곱한 것의 도함수들에 가깝다. 타원의 height function은 최댓점과 최솟점 하나씩만을 critical point로 갖고 이들이 nondegenerate이므로, $q$가 evolute의 바깥쪽에 있으면 critical point는 index가 $0$인 것과 $1$인 것 하나씩이다. $q$가 안쪽에서 바깥쪽으로 evolute를 네 개의 cusp가 아닌 점에서 가로지르면 index가 $0$과 $1$인 critical point 한 쌍이 만나 사라진다.
:::

## Torus와 complex projective space

이제 두 compact manifold에서 critical point와 index를 계산한다.

::: 예시 6
$R>r>0$이라 하고, $\mathbb{R}^3$에 embed된 torus

$$F(\phi,\theta)=((R+r\cos\phi)\cos\theta,r\sin\phi,(R+r\cos\phi)\sin\theta)$$

를 생각하자. 이는 둘째 좌표축을 회전축으로 하는 torus이고, 이를 세워 놓았을 때의 높이가 셋째 좌표

$$h(\phi,\theta)=(R+r\cos\phi)\sin\theta$$

이다. ([\[사교기하학\] §Morse 이론과 stationary phase 근사, ⁋예시 9](/ko/math/symplectic_geometry/morse_stationary_phase#ex9){: data-lid="6ztry" }) $\partial h/\partial\theta=(R+r\cos\phi)\cos\theta$이고 $\partial h/\partial\phi=-r\sin\phi\sin\theta$이므로, $h$의 critical point는 $\theta=\pm\pi/2$이고 $\phi\in\{0,\pi\}$인 네 점이다. 이 점들에서 $\partial^2h/\partial\phi\partial\theta=-r\sin\phi\cos\theta=0$이므로 Hessian은 대각행렬이고, 그 성분은

$$\frac{\partial^2h}{\partial\phi^2}=-r\cos\phi\sin\theta,\qquad\frac{\partial^2h}{\partial\theta^2}=-(R+r\cos\phi)\sin\theta$$

이다. 따라서 $h$는 Morse function이고, critical value는 $(\phi,\theta)=(0,\pi/2)$, $(\pi,\pi/2)$, $(\pi,-\pi/2)$, $(0,-\pi/2)$에서 차례대로 $R+r$, $R-r$, $-(R-r)$, $-(R+r)$이며, index는 차례대로 $2,1,1,0$이다.

일반적인 방향의 height function $h_a$는 $a$가 회전축과 평행하지 않을 때 정확히 Morse function이다. 회전에 대한 대칭성에 의해 $a=(s,c,0)$, $s\geq 0$인 경우를 보면 충분하고, 이 때

$$h_a(\phi,\theta)=s(R+r\cos\phi)\cos\theta+cr\sin\phi$$

이다. $s>0$이면 critical point에서 $\sin\theta=0$이므로 $\cos\theta=\epsilon$이라 할 때 $\epsilon=\pm 1$이고, $-\epsilon s\sin\phi+c\cos\phi=0$으로부터 $(\cos\phi,\sin\phi)=\pm(\epsilon s,c)/\sqrt{s^2+c^2}$이다. 이 점에서 Hessian은 대각행렬이고 그 성분은

$$\frac{\partial^2h_a}{\partial\phi^2}=\mp r\sqrt{s^2+c^2},\qquad\frac{\partial^2h_a}{\partial\theta^2}=-\epsilon s(R+r\cos\phi)$$

이므로 모두 $0$이 아니다. 반면 $s=0$이면 $h_a=cr\sin\phi$이고, $c\neq 0$일 때 critical point들은 두 개의 원 $\phi=\pm\pi/2$를 이루며 $c=0$일 때 $h_a$는 상수함수이므로 $h_a$는 Morse function이 아니다. 즉 [따름정리 3](#cor3){: data-lid="6c5ey" }에서 제외해야 하는 $a$들의 집합은 $\mathbb{R}^3$의 한 직선이다.
:::

::: 예시 7
실수 $c_0<c_1<\cdots<c_n$에 대하여, complex projective space $\CP^n$ 위의 함수

$$f([z_0:\cdots:z_n])=\frac{c_0\lvert z_0\rvert^2+\cdots+c_n\lvert z_n\rvert^2}{\lvert z_0\rvert^2+\cdots+\lvert z_n\rvert^2}$$

를 생각하자. ([\[복소기하학\] §복소다양체, ⁋예시 6](/ko/math/complex_geometry/complex_manifolds#ex6){: data-lid="l37v9" }) 분자와 분모는 $z$에 영이 아닌 복소수를 곱할 때 같은 비율로 변하므로 $f$는 잘 정의된 $C^\infty$ 함수이다.

우선 critical point를 구한다. $[z]\in\CP^n$과 $k$를 고정하고, $z_k$만 $e^tz_k$로 바꾼 점들이 이루는 곡선을 생각하자. $\lvert z\rvert^2=\sum_j\lvert z_j\rvert^2$이라 하면 이 곡선을 따라 $f$를 $t=0$에서 미분한 값은

$$\frac{2c_k\lvert z_k\rvert^2}{\lvert z\rvert^2}-\frac{2\lvert z_k\rvert^2\sum_jc_j\lvert z_j\rvert^2}{\lvert z\rvert^4}=\frac{2\lvert z_k\rvert^2}{\lvert z\rvert^2}(c_k-f([z]))$$

이다. $[z]$가 critical point이면 이 값이 모든 $k$에 대하여 $0$이므로, $z_k\neq 0$인 모든 $k$에 대하여 $c_k=f([z])$이다. $c_k$들은 서로 다르므로 $z_k\neq 0$인 $k$는 하나뿐이다. 따라서 critical point는 $j$번째 좌표만 $0$이 아닌 점

$$p_j=[0:\cdots:0:1:0:\cdots:0]\qquad(j=0,\ldots,n)$$

들 중에 있다.

이제 $p_j$의 근방 $\{z_j\neq 0\}$에서 좌표 $w_k=z_k/z_j$ ($k\neq j$)를 사용하면

$$f=\frac{c_j+\sum_{k\neq j}c_k\lvert w_k\rvert^2}{1+\sum_{k\neq j}\lvert w_k\rvert^2}=c_j+\frac{\sum_{k\neq j}(c_k-c_j)\lvert w_k\rvert^2}{1+\sum_{k\neq j}\lvert w_k\rvert^2}$$

이다. 이를 $w=0$에서 전개하면 이차항까지는 $c_j+\sum_{k\neq j}(c_k-c_j)\lvert w_k\rvert^2$과 같으므로, $p_j$는 실제로 critical point이다. $w_k=u_k+iv_k$라 하면 $\lvert w_k\rvert^2=u_k^2+v_k^2$이므로, 실좌표 $(u_k,v_k)_{k\neq j}$에 대한 Hessian은 대각행렬이고 그 성분은 $2(c_k-c_j)$가 두 번씩 나온다. 따라서 $p_j$는 nondegenerate이고, 그 index는 $c_k<c_j$인 $k$의 개수의 두 배인 $2j$이다.

즉 $f$는 critical point가 정확히 $n+1$개인 Morse function이고, critical value는 $c_0,\ldots,c_n$, index는 차례대로 $0,2,\ldots,2n$이다. 특히 홀수 index는 나타나지 않는다.
:::

$n=1$이면 $\CP^1$은 구면 $S^2$와 diffeomorphic하고, $f$의 critical point는 최솟점과 최댓점 둘뿐이다. 이는 $S^2$의 height function의 경우와 같다.

## Critical value의 분리

[예시 6](#ex6){: data-lid="lop6p" }의 $h$와 [예시 7](#ex7){: data-lid="mptk7" }의 $f$에서는 서로 다른 critical point에서의 함숫값이 모두 다르다. 일반적인 Morse function에서는 여러 critical point가 하나의 critical value를 공유할 수 있다. 가령 [예시 5](#ex5){: data-lid="lfo1h" }의 타원에서 $q$가 중심이면 critical point는 네 개이지만 critical value는 $b^2$과 $a^2$ 둘뿐이다. 모든 $\{f\leq c\}$가 compact이면, 다음 명제에 의해 critical point의 위치와 index를 바꾸지 않고 이들의 함숫값을 서로 다르게 할 수 있다.

::: 명제 8
Morse function $f:M\rightarrow\mathbb{R}$에 대하여, 모든 $c\in\mathbb{R}$에 대해 $\{f\leq c\}$가 compact라 하자. 그럼 $\Crit(f)$를 포함하는 임의의 열린집합 $O\subseteq M$과 임의의 $\varepsilon>0$에 대하여, 다음을 만족하는 Morse function $g:M\rightarrow\mathbb{R}$이 존재한다.

1. $O$ 밖에서 $g=f$이고, 모든 점에서 $\lvert g-f\rvert<\varepsilon$이다.
2. $\Crit(g)=\Crit(f)$이고, 각각의 critical point의 적당한 근방에서 $g-f$는 상수함수이다. 특히 critical point들의 index는 $f$와 $g$에 대하여 같다.
3. 서로 다른 critical point에서 $g$의 값은 서로 다르다.
:::
::: 증명
각각의 $\{f\leq c\}$는 유한 개의 critical point만을 포함하므로, $\Crit(f)=\{p_1,p_2,\ldots\}$는 countable이다. 임의의 $i$에 대하여, $p_i$를 포함하는 열린집합 $U_i\subseteq O$와 support가 $U_i$에 포함되는 compact set이고 $p_i$의 근방에서 $1$인 $C^\infty$ 함수 $\chi_i:M\rightarrow[0,1]$을 귀납적으로 택한다. $U_i$는

$$\{p\mid f(p)>f(p_i)-1\}$$

에 포함되고, 닫힌집합 $\Crit(f)\setminus\{p_i\}$와 만나지 않으며, 이미 택한 $\supp\chi_1,\ldots,\supp\chi_{i-1}$과도 만나지 않도록 한다. 이들 support는 $p_i$를 포함하지 않으므로 이러한 $U_i$가 존재하고, $\chi_i$는 [§Sard 정리와 횡단성, ⁋보조정리 11](/ko/math/manifolds/transversality#lem11){: data-lid="iuudr" }에 의해 존재한다. $\supp\chi_i$들은 서로소이다. 또 $\{f<c\}$와 만나는 $\supp\chi_i$에 대해서는 $f(p_i)<c+1$이므로 이러한 $i$는 유한 개이다. 따라서 임의의 실수들 $\epsilon_i$에 대하여

$$g=f+\sum_i\epsilon_i\chi_i$$

는 $C^\infty$이고, $\lvert\epsilon_i\rvert<\varepsilon$이면 첫째 조건을 만족한다.

$K_i=\supp\dd{\chi_i}$는 $\supp\chi_i$에 포함되는 compact set이고, $\chi_i$는 $p_i$의 근방에서 상수함수이므로 $K_i\cap\Crit(f)=\emptyset$이다. $\dd{f_p}+t\dd{(\chi_i)_p}=0$인 $(p,t)\in K_i\times[-1,1]$들의 집합은 compact이고 $t=0$인 점을 포함하지 않으므로, 적당한 $\delta_i>0$이 존재하여 $\lvert t\rvert<\delta_i$이면 $K_i$에서 $\dd{f}+t\dd{\chi_i}\neq 0$이다. $\lvert\epsilon_i\rvert<\delta_i$라 하자. $K_i$들 밖에서는 $\dd{g}=\dd{f}$이고 $K_i$에서는 $\dd{f}$와 $\dd{g}$ 모두 $0$이 아니므로 $\Crit(g)=\Crit(f)$이다. 또 $p_i$의 근방에서 $g=f+\epsilon_i$이므로 $\Hess_{p_i}(g)=\Hess_{p_i}(f)$이고, $g$는 둘째 조건을 만족하는 Morse function이다.

마지막으로 $g(p_i)=f(p_i)+\epsilon_i$이므로, $\lvert\epsilon_i\rvert<\min(\varepsilon,\delta_i)$이고 $g(p_i)$가 $g(p_1),\ldots,g(p_{i-1})$과 다르도록 $\epsilon_i$를 귀납적으로 택하면 셋째 조건이 성립한다.
:::

$M$이 compact이면 [명제 8](#prop8){: data-lid="ro6jl" }의 가정은 항상 성립한다. 일반적인 $M$의 경우에도 [따름정리 4](#cor4){: data-lid="tig14" }의 첫째 결과의 Morse function은 이 가정을 만족한다.

---

**참고문헌**

**[Mil]** J. Milnor, *Morse Theory*, Annals of Mathematics Studies **51**, Princeton University Press, 1963.  
**[AD]** M. Audin and M. Damian, *Morse Theory and Floer Homology*, Universitext, Springer, 2014.  
**[GP]** V. Guillemin and A. Pollack, *Differential Topology*, Prentice-Hall, 1974.  
**[Hir]** M. W. Hirsch, *Differential Topology*, Graduate Texts in Mathematics **33**, Springer, 1976.

---
