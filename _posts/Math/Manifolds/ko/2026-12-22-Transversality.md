---
title: "Sard 정리와 횡단성"
description: "Smooth map의 critical value들의 집합이 measure 0임을 말하는 Sard 정리를 증명한다. 이어서 transversality를 정의하여 preimage가 부분다양체가 될 조건을 얻고, parametric transversality theorem과 약한 Whitney embedding theorem을 증명한다."
excerpt: "Sard 정리, transversality와 preimage, parametric transversality, 약한 Whitney embedding theorem"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/transversality
sidebar: 
    nav: "manifolds-ko"

date: 2026-12-22
weight: 20
published: false

---

[§음함수 정리, ⁋따름정리 4](/ko/math/manifolds/implicit_function_theorem#cor4){: data-lid="0bnfx" }는 $C^\infty$ 함수 $F:M\rightarrow N$과 $q\in N$에 대하여, $F^{-1}(q)$의 모든 점에서 $\dd{F}$가 전사이면 $F^{-1}(q)$가 embedded submanifold라는 것이었다. 이 가정은 $q$를 하나 고정하면 성립하지 않을 수 있다. 그러나 $q$를 움직일 수 있다면 사정이 다른데, 가정이 성립하지 않는 $q$는 measure가 $0$인 집합을 이루기 때문이다. 이번 글에서는 이 결과를 증명하고, 이를 이용하여 일반적인 위치에 있는 부분다양체들의 교집합과 유클리드 공간으로의 embedding을 다룬다.

## Measure가 0인 집합

Manifold 위에는 정해진 measure가 없지만, measure가 $0$인 집합의 개념은 미분구조만으로 정의할 수 있다. 다음 보조정리에서 measure는 [\[실해석학\] §Lebesgue 측도, ⁋정리 3](/ko/math/real_analysis/lebesgue_measure#thm3){: data-lid="jxx0z" }의 Lebesgue measure이다. 여기서 $\mathbb{R}^0$은 한 점이고 그 measure는 $1$이다.

::: 보조정리 1
1. 열린집합 $U\subseteq\mathbb{R}^m$과 $C^\infty$ 함수 $F:U\rightarrow\mathbb{R}^m$에 대하여, $A\subseteq U$의 measure가 $0$이면 $F(A)$의 measure도 $0$이다.
2. $k<m$이고 $U\subseteq\mathbb{R}^k$가 열린집합이면, 임의의 $C^\infty$ 함수 $F:U\rightarrow\mathbb{R}^m$에 대하여 $F(U)$의 measure는 $0$이다.
:::
::: 증명
1. $m=0$이면 $A=\emptyset$이므로 $m\geq 1$이라 하자. $U$는 꼭짓점의 좌표가 유리수인 countable개의 closed cube들의 합집합이므로, $A$가 하나의 closed cube $Q\subseteq U$에 포함된다고 가정해도 된다. $Q$는 compact convex set이므로, $F$의 일계 편미분들이 $Q$에서 bounded라는 것으로부터 모든 $x,y\in Q$에 대하여 $\lvert F(x)-F(y)\rvert\leq L\lvert x-y\rvert$인 상수 $L>0$이 존재한다.

    $\varepsilon>0$이라 하자. $A$를 포함하고 measure가 $\varepsilon$ 미만인 열린집합을 [\[실해석학\] §Lebesgue 측도, ⁋보조정리 1](/ko/math/real_analysis/lebesgue_measure#lem1){: data-lid="32t13" }에 의해 서로소인 dyadic cube $W_1,W_2,\ldots$로 나누고, $W_j$의 한 변의 길이를 $s_j$라 하자. $F(A\cap W_j)$의 두 점 사이의 거리는 $L\sqrt{m}s_j$ 이하이므로 이 집합은 한 변의 길이가 $2L\sqrt{m}s_j$인 cube에 포함된다. 따라서 $F(A)$는 measure의 합이

    $$\sum_j(2L\sqrt{m})^ms_j^m<(2L\sqrt{m})^m\varepsilon$$

    인 cube들로 덮이고, $\varepsilon$이 임의이므로 원하는 결과를 얻는다.
2. $G:U\times\mathbb{R}^{m-k}\rightarrow\mathbb{R}^m$을 $G(x,y)=F(x)$로 정의하면 $F(U)=G(U\times\{0\})$이다. $U\times\{0\}$은 $\mathbb{R}^k\times\{0\}$의 subset이므로 $\mathbb{R}^m$에서 measure가 $0$이고, 첫째 결과를 $G$에 적용하면 된다.
:::

::: 정의 2
$m$차원 manifold $M$의 subset $A$의 *measure가 $0$*이라는 것은, $M$의 임의의 coordinate system $(U,\varphi)$에 대하여 $\varphi(A\cap U)$의 $\mathbb{R}^m$에서의 measure가 $0$인 것이다.
:::

이 조건은 $A$를 덮는 coordinate system들에 대해서만 확인하면 충분하다. 실제로 coordinate system들 $(U_\alpha,\varphi_\alpha)$가 $A$를 덮고 모든 $\varphi_\alpha(A\cap U_\alpha)$의 measure가 $0$이라 하자. $M$의 부분공간도 second countable이므로 [\[위상수학\] §옹골성과 필터의 수렴, ⁋명제 12](/ko/math/topology/filter_convergence#prop12){: data-lid="i7io5" }에 의해 이들 중 countable개가 $A$를 덮는다. 임의의 $(U,\varphi)$에 대하여 $\varphi(A\cap U\cap U_\alpha)$는 $\varphi_\alpha(A\cap U\cap U_\alpha)$의 transition map에 의한 image이므로 [보조정리 1](#lem1){: data-lid="nx8y4" }에 의해 measure가 $0$이고, $\varphi(A\cap U)$는 이러한 집합 countable개의 합집합이다.

Measure가 $0$인 집합들의 countable union은 measure가 $0$이다. 또 $\mathbb{R}^m$의 공집합이 아닌 열린집합의 measure는 $0$이 아니므로, measure가 $0$인 집합의 여집합은 $M$에서 dense이다. 어떤 성질이 measure가 $0$인 집합의 점들을 제외한 모든 $p\in M$에서 성립할 때, 이 성질이 a.e. $p\in M$에 대하여 성립한다고 말한다.

## Sard 정리

::: 정의 3
$C^\infty$ 함수 $F:M\rightarrow N$이 주어졌다 하자. $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$이 전사가 아닌 점 $p\in M$을 $F$의 *critical point<sub>임계점</sub>*라 하고, critical point의 $F$에 의한 image를 *critical value*라 부른다. Critical value가 아닌 $N$의 점을 $F$의 *regular value*라 부른다.
:::

$N=\mathbb{R}$이면 $\dd{F_p}$가 전사가 아닌 것과 $\dd{F_p}=0$인 것이 같다. $F(M)$에 속하지 않는 $q\in N$은 항상 regular value이다. $q\in F(M)$이 regular value이면 $P=F^{-1}(q)$는 codimension이 $\dim N$인 embedded submanifold이고, $F\vert_P$가 상수함수이므로 $T_pP\subseteq\ker\dd{F_p}$이며, 차원을 비교하면

$$T_pP=\ker\dd{F_p}\qquad(p\in P)\tag{1}$$

이다.

::: 정리 4 (Sard)
$C^\infty$ 함수 $F:M\rightarrow N$의 critical value들의 집합은 $N$에서 measure가 $0$이다.
:::
::: 증명
$\dim M=m$, $\dim N=n$이라 하자. $n=0$이면 critical point가 없으므로 $n\geq 1$이라 하자. $N$의 coordinate system $(V,\psi)$에 대하여, $F^{-1}(V)$는 countable개의 coordinate system으로 덮인다. 따라서 $U\subseteq\mathbb{R}^m$이 열린집합이고 $F:U\rightarrow\mathbb{R}^n$일 때, $F$의 critical point들의 집합 $C$에 대하여 $F(C)$의 measure가 $0$임을 보이면 충분하다.

$m$에 대한 귀납법을 사용한다. $m=0$이면 $U$는 많아야 한 점이므로 성립한다. $m\geq 1$이고 $m-1$차원에서 정리가 성립한다 하자. $k\geq 1$에 대하여, $F$의 모든 성분의 $1$계부터 $k$계까지의 편미분이 모두 $0$이 되는 점들의 집합을 $C_k$라 하자. $n\geq 1$이므로 $C\supseteq C_1\supseteq C_2\supseteq\cdots$이다. $F(C)$를 세 종류의 집합으로 나누어 각각의 measure가 $0$임을 보인다.

**1단계.** $F(C\setminus C_1)$의 measure는 $0$이다. $p\in C\setminus C_1$이라 하고, 좌표의 순서를 바꾸어 $\partial F^1/\partial r^1(p)\neq 0$이라 하자. [§부분다양체와 역함수 정리, ⁋정리 4](/ko/math/manifolds/submanifolds#thm4){: data-lid="ndp5k" }에 의해

$$h(x)=(F^1(x),x^2,\ldots,x^m)$$

은 $p$의 적당한 열린근방 $V$에서 열린집합 $h(V)\subseteq\mathbb{R}^m$으로의 diffeomorphism이다. $G=F\circ h^{-1}$는 첫째 성분을 보존하므로

$$G(t,y)=(t,G_t(y))\qquad(t\in\mathbb{R}, y\in\mathbb{R}^{m-1})$$

의 꼴이다. $p\in C$에서 $\dd{F_p}\neq 0$이므로 $n\geq 2$이다. $G$의 야코비 행렬의 첫째 행은 $(1,0,\ldots,0)$이므로, $(t,y)$가 $G$의 critical point인 것은 $y$가 $G_t$의 critical point인 것과 동치이다. $G$의 critical point들의 집합 $h(V\cap C)$를 $D$라 하면, $D$는 $h(V)$의 닫힌집합이므로 countable개의 compact set의 합집합이고 $G(D)$도 그러하다. 특히 $G(D)$는 Borel set이다. 각각의 $t$에 대하여 $\{z\in\mathbb{R}^{n-1}\mid(t,z)\in G(D)\}$는 $G_t$의 critical value들의 집합이므로 귀납가정에 의해 measure가 $0$이고, [\[실해석학\] §곱측도와 Fubini 정리, ⁋명제 10](/ko/math/real_analysis/product_measures#prop10){: data-lid="dj5mb" }에 의해 $\mathbb{R}^n$의 Lebesgue measure는 Borel set 위에서 $\mathbb{R}$과 $\mathbb{R}^{n-1}$의 Lebesgue measure의 product measure이므로 $G(D)=F(V\cap C)$의 measure는 $0$이다. $C\setminus C_1$은 이러한 $V$ countable개로 덮인다.

**2단계.** 모든 $k\geq 1$에 대하여 $F(C_k\setminus C_{k+1})$의 measure는 $0$이다. $p\in C_k\setminus C_{k+1}$이면 $F$의 어떤 성분의 $k$계 편미분 $w$가 존재하여, $w$는 $C_k$에서 $0$이고 $w$의 일계 편미분 중 하나는 $p$에서 $0$이 아니다. 좌표의 순서를 바꾸어 $\partial w/\partial r^1(p)\neq 0$이라 하면

$$h(x)=(w(x),x^2,\ldots,x^m)$$

은 $p$의 적당한 열린근방 $V$에서 열린집합 $h(V)$로의 diffeomorphism이고, $h(V\cap C_k)\subseteq\{0\}\times\mathbb{R}^{m-1}$이다. $F\circ h^{-1}$을 $(\{0\}\times\mathbb{R}^{m-1})\cap h(V)$로 제한한 함수를 $\bar{G}$라 하자. $k\geq 1$이므로 $C_k$의 점에서 $\dd{F}=0$이고, 따라서 $h(V\cap C_k)$의 점은 모두 $\bar{G}$의 critical point이다. $\bar{G}$의 정의역은 $\mathbb{R}^{m-1}$의 열린집합이므로 귀납가정에 의해 $F(V\cap C_k)$의 measure는 $0$이고, $C_k\setminus C_{k+1}$은 이러한 $V$ countable개로 덮인다.

**3단계.** $(k+1)n>m$이면 $F(C_k)$의 measure는 $0$이다. $U$는 countable개의 closed cube의 합집합이므로, 한 변의 길이가 $\delta$인 closed cube $Q\subseteq U$에 대하여 $F(C_k\cap Q)$의 measure가 $0$임을 보이면 된다. $C_k$의 점에서 $k$계 이하의 편미분이 모두 $0$이고 $Q$가 compact convex set이므로, Taylor 정리에 의해

$$\lvert F(y)-F(x)\rvert\leq c\lvert y-x\rvert^{k+1}\qquad(x\in C_k\cap Q, y\in Q)$$

인 상수 $c$가 존재한다. 자연수 $l$에 대하여 $Q$를 한 변의 길이가 $\delta/l$인 $l^m$개의 cube로 나누자. $C_k$와 만나는 cube의 image는 한 변의 길이가 $2c(\sqrt{m}\delta/l)^{k+1}$인 cube에 포함되므로, $F(C_k\cap Q)$는 measure의 합이

$$l^m\left(2c(\sqrt{m}\delta)^{k+1}\right)^nl^{-(k+1)n}=\left(2c(\sqrt{m}\delta)^{k+1}\right)^nl^{m-(k+1)n}$$

이하인 cube들로 덮인다. $l\rightarrow\infty$이면 이 값은 $0$으로 수렴한다.

$(k+1)n>m$인 $k$를 하나 고정하면 $C$는 $C\setminus C_1$, $C_1\setminus C_2,\ldots,C_{k-1}\setminus C_k$, $C_k$의 합집합이므로 $F(C)$의 measure는 $0$이다.
:::

따라서 regular value들의 집합은 $N$에서 dense이다. 또 countable개의 $C^\infty$ 함수 $F_i:M_i\rightarrow N$이 주어져도, 이들 모두의 regular value인 점들의 집합은 여전히 dense이다. $\dim M<\dim N$인 경우에는 모든 점이 critical point이므로 $F(M)$의 measure가 $0$이다.

[정리 4](#thm4){: data-lid="y1dc3" }가 말하는 것은 critical point가 아니라 critical value가 적다는 것이다. 상수함수의 경우 정의역의 모든 점이 critical point이다. 또 critical value들의 집합은 measure가 $0$이지만 countable일 필요는 없다.

::: 예시 5
Cantor set $K\subseteq[0,1]$은 measure가 $0$인 uncountable compact set이다. ([\[실해석학\] §Lebesgue 측도, ⁋예시 9](/ko/math/real_analysis/lebesgue_measure#ex9){: data-lid="4rnd2" }) $\mathbb{R}\setminus K$를 이루는 서로소인 열린구간들을 $I_1,I_2,\ldots$라 하자. $t>0$에서 $e^{-1/t}$이고 $t\leq 0$에서 $0$인 $C^\infty$ 함수를 $\theta$라 하면, $I_j=(a,b)$일 때 $g_j(x)=\theta(x-a)\theta(b-x)$, $I_j=(-\infty,0)$일 때 $g_j(x)=\theta(-x)$, $I_j=(1,\infty)$일 때 $g_j(x)=\theta(x-1)$은 정확히 $I_j$에서 양수이고 그 밖에서 $0$인 $C^\infty$ 함수이며, 모든 계수의 도함수가 bounded이다. 따라서 $c_jg_j$의 $j$계 이하의 도함수들의 절댓값이 $2^{-j}$ 이하가 되도록 하는 $c_j>0$을 택할 수 있고, 이 때

$$g=\sum_{j=1}^\infty c_jg_j$$

는 항별로 미분할 수 있으므로 $C^\infty$이다. 즉 $g\geq 0$이고 $g^{-1}(0)=K$이다.

이제 $f(x)=\int_0^xg(t)\dd{t}$라 하자. $f'=g$이므로 $f$의 critical point들의 집합은 $K$이다. $K$는 구간을 포함하지 않으므로 $f$는 순증가함수이고, 따라서 critical value들의 집합 $f(K)$는 uncountable이다. [정리 4](#thm4){: data-lid="m9uum" }에 의해 그 measure는 $0$이다.
:::

## Transversality

한 점 $q$의 preimage 대신 부분다양체의 preimage를 생각하자. 이 때 필요한 조건은 $\dd{F_p}$가 전사라는 것보다 약하다. 부분다양체에 접하는 방향은 이미 채워져 있으므로, $\dd{F_p}$의 image는 나머지 방향만 채우면 된다.

::: 정의 6
$C^\infty$ 함수 $F:M\rightarrow N$과 embedded submanifold $Z\subseteq N$이 주어졌다 하자. $F$가 $Z$에 *transverse*하다는 것은 모든 $p\in F^{-1}(Z)$에 대하여

$$\dd{F_p}(T_pM)+T_{F(p)}Z=T_{F(p)}N$$

인 것이고, 이를 $F\pitchfork Z$로 적는다. $N$의 두 embedded submanifold $P,Z$가 *transverse*하다는 것은 inclusion $P\hookrightarrow N$이 $Z$에 transverse한 것이다.
:::

$Z=\{q\}$이면 $F\pitchfork Z$인 것은 $q$가 $F$의 regular value인 것과 같다. $F$가 submersion이면 $F$는 모든 $Z$에 transverse하다. 두 부분다양체 $P,Z$의 경우 조건은 모든 $p\in P\cap Z$에 대하여 $T_pP+T_pZ=T_pN$인 것이므로 $P$와 $Z$에 대해 대칭이다. 또 $\dim M+\dim Z<\dim N$이면 정의의 등식은 차원 때문에 성립할 수 없으므로, $F\pitchfork Z$인 것은 $F(M)\cap Z=\emptyset$인 것과 같다.

::: 정리 7
$C^\infty$ 함수 $F:M\rightarrow N$이 embedded submanifold $Z\subseteq N$에 transverse하고 $F^{-1}(Z)\neq\emptyset$이라 하자. 그럼 $F^{-1}(Z)$는 $M$의 embedded submanifold이고, 그 codimension은 $N$에서의 $Z$의 codimension과 같다. 또 모든 $p\in F^{-1}(Z)$에 대하여

$$T_pF^{-1}(Z)=(\dd{F_p})^{-1}(T_{F(p)}Z)$$

이다.
:::
::: 증명
$Z$의 codimension을 $k$라 하고 $z\in Z$라 하자. Inclusion $Z\hookrightarrow N$에 [§음함수 정리, ⁋보조정리 2](/ko/math/manifolds/implicit_function_theorem#lem2){: data-lid="y19xf" }를 적용하면, $z$를 포함하는 $N$의 coordinate system $(V,\varphi)$와 $z$의 $Z$에서의 열린근방 $Z_0$이 존재하여 $Z_0$은 $V$에서 마지막 $k$개의 좌표가 상수라는 조건으로 주어진다. $Z$의 위상은 subspace topology이므로 $Z_0=Z\cap V'$인 열린집합 $V'\subseteq N$이 존재하고, $V$를 $V\cap V'$으로 줄이면 $Z\cap V=Z_0\cap V$이다. 마지막 $k$개의 좌표에서 각각 그 상수를 뺀 함수들을 모아 $g:V\rightarrow\mathbb{R}^k$라 하면, $g$는 submersion이고 $Z\cap V=g^{-1}(0)$이며, (1)에 의해 $z'\in Z\cap V$에서 $\ker\dd{g_{z'}}=T_{z'}Z$이다.

$M$의 열린집합 $W=F^{-1}(V)$에서 $F^{-1}(Z)\cap W=(g\circ F)^{-1}(0)$이다. 이 집합의 점 $p$에 대하여, $\dd{g_{F(p)}}$가 전사이고 그 kernel이 $T_{F(p)}Z$이므로 $\dd{(g\circ F)_p}=\dd{g_{F(p)}}\circ\dd{F_p}$가 전사인 것은

$$\dd{F_p}(T_pM)+T_{F(p)}Z=T_{F(p)}N$$

인 것과 동치이다. 따라서 가정에 의해 $0$은 $g\circ F:W\rightarrow\mathbb{R}^k$의 regular value이고, [§음함수 정리, ⁋따름정리 4](/ko/math/manifolds/implicit_function_theorem#cor4){: data-lid="9hyet" }에 의해 $F^{-1}(Z)\cap W$는 공집합이 아니면 codimension이 $k$인 $W$의 embedded submanifold이다. 또 (1)에 의해 그 tangent space는

$$\ker(\dd{g_{F(p)}}\circ\dd{F_p})=(\dd{F_p})^{-1}(T_{F(p)}Z)$$

이다.

$z$를 움직이면 이러한 $W$들이 $F^{-1}(Z)$를 덮는다. 두 열린집합 $W,W'$에서 얻은 미분구조를 $F^{-1}(Z)\cap W\cap W'$으로 제한하면 모두 이 집합을 subspace topology에 대하여 $W\cap W'$의 부분다양체로 만들므로, [§부분다양체의 유일성, ⁋명제 5](/ko/math/manifolds/uniqueness_of_submanifold#prop5){: data-lid="ef46y" }에 의해 일치한다. 따라서 이들은 subspace topology를 준 $F^{-1}(Z)$ 위의 하나의 미분구조를 이루고, 이에 대하여 inclusion은 embedding이다.
:::

특히 $N$의 두 embedded submanifold $P,Z$가 transverse하고 $P\cap Z\neq\emptyset$이면, $P\cap Z$는 embedded submanifold이고

$$\codim(P\cap Z)=\codim P+\codim Z,\qquad T_p(P\cap Z)=T_pP\cap T_pZ$$

이다. Transversality 없이는 교집합이 부분다양체가 된다는 보장이 없다.

::: 예시 8
[예시 5](#ex5){: data-lid="exr5v" }의 Cantor set $K$와, $g^{-1}(0)=K$인 $C^\infty$ 함수 $g\geq 0$을 생각하자. $g$의 그래프 $P\subseteq\mathbb{R}^2$와 $Z=\mathbb{R}\times\{0\}$은 모두 $\mathbb{R}^2$의 닫힌집합이면서 embedded submanifold이지만, $P\cap Z=K\times\{0\}$은 어떤 점의 근방에서도 manifold가 아니다. $K$의 점에서 $g$는 최솟값을 가지므로 $g'=0$이고, 모든 교점에서 $T_pP=T_pZ$이다.

$P$를 위아래로 $s$만큼 옮긴 것을 $P_s$라 하면, $P_s$와 $Z$가 transverse한 것은 $g(x)=-s$인 모든 $x$에서 $g'(x)\neq 0$인 것, 즉 $-s$가 $g$의 regular value인 것과 같다. [정리 4](#thm4){: data-lid="zwwjk" }에 의해 이는 a.e. $s$에 대하여 성립하고, 이러한 $s$에 대하여 $P_s\cap Z$는 discrete set이다.
:::

[예시 8](#ex8){: data-lid="ctsag" }에서는 $P$를 조금 옮기는 것으로 transversality를 얻었다. 다음 정리는 함수들의 족이 충분히 많은 방향으로 움직이면 언제나 이것이 가능하다는 것이다. $C^\infty$ 함수 $F:M\times S\rightarrow N$과 $s\in S$에 대하여 $F_s:M\rightarrow N$을 $F_s(p)=F(p,s)$로 정의한다.

::: 정리 9 (Parametric transversality theorem)
Manifold $M,S,N$과 $C^\infty$ 함수 $F:M\times S\rightarrow N$, embedded submanifold $Z\subseteq N$에 대하여 $F\pitchfork Z$라 하자. 그럼 a.e. $s\in S$에 대하여 $F_s\pitchfork Z$이다.
:::
::: 증명
$W=F^{-1}(Z)$가 공집합이면 자명하므로 $W\neq\emptyset$이라 하자. [정리 7](#thm7){: data-lid="ewsjx" }에 의해 $W$는 $M\times S$의 embedded submanifold이다. $\pr_2:M\times S\rightarrow S$를 $W$로 제한한 함수를 $\pi:W\rightarrow S$라 하자. [정리 4](#thm4){: data-lid="qfxhb" }에 의해, $s$가 $\pi$의 regular value이면 $F_s\pitchfork Z$임을 보이면 충분하다.

$p\in F_s^{-1}(Z)$라 하면 $(p,s)\in W$이다. $q=F(p,s)$라 하고 $w\in T_qN$을 임의로 택하자. $T_{(p,s)}(M\times S)=T_pM\oplus T_sS$이고 $F\pitchfork Z$이므로

$$w-\dd{F_{(p,s)}}(u,e)\in T_qZ$$

인 $u\in T_pM$, $e\in T_sS$가 존재한다. $s$가 $\pi$의 regular value이므로 $\dd{\pi_{(p,s)}}(u',e)=e$인 $(u',e)\in T_{(p,s)}W$가 존재하고, $F(W)\subseteq Z$이므로 $\dd{F_{(p,s)}}(u',e)\in T_qZ$이다. $T_qZ$의 이 두 원소를 더하면

$$w-\dd{(F_s)_p}(u-u')=w-\dd{F_{(p,s)}}(u-u',0)\in T_qZ$$

이므로 $w\in\dd{(F_s)_p}(T_pM)+T_qZ$이다.
:::

::: 따름정리 10
$C^\infty$ 함수 $F:M\rightarrow\mathbb{R}^n$과 embedded submanifold $Z\subseteq\mathbb{R}^n$에 대하여, a.e. $s\in\mathbb{R}^n$에 대하여 함수 $p\mapsto F(p)+s$는 $Z$에 transverse하다.
:::
::: 증명
$(p,s)\mapsto F(p)+s$는 $s$에 대한 미분이 identity이므로 $M\times\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 submersion이고, 따라서 $Z$에 transverse하다. 이제 [정리 9](#thm9){: data-lid="tz5vo" }를 적용하면 된다.
:::

가령 $F(t)=(t,t^2)$이고 $Z=\mathbb{R}\times\{0\}$이라 하면, $F+(0,s)$는 $s=0$일 때에만 $Z$에 transverse하지 않다. $s<0$이면 $F+(0,s)$와 $Z$는 두 점에서 만나고, $s>0$이면 만나지 않는다.

{% diagram Math/Manifolds/Transversality-1.svg width="35.64em" alt="포물선 F+(0,s)와 직선 Z: s<0이면 두 점에서 transverse하게 만나고, s=0이면 한 점에서 접하며, s>0이면 만나지 않는다" %}

## 약한 Whitney embedding theorem

$C^\infty$ 함수 $M\rightarrow\mathbb{R}^K$를 hyperplane으로 projection할 때, projection의 방향을 잘 고르면 injective immersion이라는 성질을 보존할 수 있다. 피해야 할 방향은 image의 두 점을 잇는 직선의 방향과 image에 접하는 방향이고, $K$가 $M$의 차원에 비해 충분히 크면 [정리 4](#thm4){: data-lid="4usmg" }에 의해 이러한 방향들은 measure가 $0$인 집합을 이룬다. 이로부터 임의의 manifold를 차원이 정해진 유클리드 공간에 넣을 수 있다. 가령 $F(t)=(t,t^2,t^3)$에 대하여 $(1,0,1)$은 $F(1)-F(-1)$과 평행하고 $(1,0,0)$은 $F'(0)$이므로, $a$가 이들일 때 $a$ 방향으로의 projection은 각각 단사와 immersion이라는 성질을 보존하지 않는다.

{% diagram Math/Manifolds/Transversality-2.svg width="35.04em" alt="곡선 (t,t^2,t^3)의 세 방향으로의 projection: a=(0,0,1)이면 embedding이고, 두 점을 잇는 방향이면 자기 자신과 만나며, 접하는 방향이면 cusp를 갖는다" %}

::: 보조정리 11
Manifold $M$과 열린집합 $U\subseteq M$, 점 $p\in U$에 대하여, $C^\infty$ 함수 $\chi:M\rightarrow[0,1]$이 존재하여 $\supp\chi$는 $U$에 포함되는 compact set이고 $p$의 적당한 근방에서 $\chi=1$이다.
:::
::: 증명
$U$에 포함되는 $p$ 근방의 coordinate system $(V,\varphi)$를 $\varphi(p)=0$이도록 택하고, 원점을 중심으로 하는 반지름 $2r$인 닫힌 공이 $\varphi(V)$에 포함되도록 $r>0$을 택하자. [§미분다양체, ⁋보조정리 5](/ko/math/manifolds/smooth_manifolds#lem5){: data-lid="icux5" }에 의해 $[-r^2,r^2]$에서 $1$이고 $(-4r^2,4r^2)$ 밖에서 $0$인 $C^\infty$ 함수 $\psi:\mathbb{R}\rightarrow[0,1]$이 존재한다. $V$에서 $\chi=\psi(\lvert\varphi\rvert^2)$, $V$ 밖에서 $\chi=0$이라 하자. $\supp\chi$는 $\varphi^{-1}$에 의한 닫힌 공의 image에 포함되고, 이 image는 Hausdorff space $M$의 compact set이므로 닫힌집합이다. 따라서 $\chi$는 $M$에서 $C^\infty$이다.
:::

::: 보조정리 12
$m$차원 manifold $M$과 $C^\infty$ 함수 $F:M\rightarrow\mathbb{R}^K$가 주어졌다 하고, $0$이 아닌 $a\in\mathbb{R}^K$에 대하여 $\pi_a:\mathbb{R}^K\rightarrow a^\perp$를 orthogonal complement $a^\perp$로의 정사영이라 하자.

1. $F$가 injective immersion이고 $K>2m+1$이면, a.e. $a\in\mathbb{R}^K$에 대하여 $\pi_a\circ F$도 injective immersion이다.
2. $F$가 immersion이고 $K>2m$이면, a.e. $a\in\mathbb{R}^K$에 대하여 $\pi_a\circ F$도 immersion이다.
:::
::: 증명
$\ker\pi_a=\mathbb{R}a$이다. 둘째 결과를 먼저 보이자. $C^\infty$ 함수

$$h:TM\rightarrow\mathbb{R}^K,\qquad h(v)=\dd{F_p}(v)\quad(v\in T_pM)$$

를 생각하자. $\dim TM=2m<K$이므로 $h(TM)$의 measure는 $0$이다. ([정리 4](#thm4){: data-lid="qkgn1" }) $a\notin h(TM)$이라 하면 $a\neq 0$이다. $\dd{(\pi_a\circ F)_p}(v)=\pi_a(\dd{F_p}(v))=0$이면 $\dd{F_p}(v)=ta$인 $t\in\mathbb{R}$이 존재하는데, $t\neq 0$이면 $a=h(t^{-1}v)$가 되어 모순이다. 따라서 $\dd{F_p}(v)=0$이고 $v=0$이다.

이제 첫째 결과를 보이자. $M\times M$의 열린집합 $\{(p,q)\mid p\neq q\}$를 $M^{(2)}$라 하고

$$g:M^{(2)}\times\mathbb{R}\rightarrow\mathbb{R}^K,\qquad g(p,q,t)=t(F(p)-F(q))$$

를 생각하자. $\dim(M^{(2)}\times\mathbb{R})=2m+1<K$이므로 $g$의 image의 measure도 $0$이다. $a$가 $g$와 $h$의 image에 속하지 않으면 $\pi_a\circ F$는 immersion이다. 만일 $p\neq q$이고 $\pi_a(F(p))=\pi_a(F(q))$이면 $F(p)-F(q)=ta$이고, $F$가 단사이므로 $t\neq 0$이며 $a=g(p,q,t^{-1})$이 되어 모순이다. 따라서 $\pi_a\circ F$는 단사이다.
:::

$a^\perp$는 $\mathbb{R}^{K-1}$과 isomorphic하므로, 이 보조정리를 반복하면 공역의 차원을 injective immersion의 경우 $2m+1$까지, immersion의 경우 $2m$까지 줄일 수 있다.

::: 정리 13 (약한 Whitney embedding theorem)
$m$차원 manifold $M$에 대하여 다음이 성립한다.

1. Embedding $F:M\rightarrow\mathbb{R}^{2m+1}$이 존재하여 $F(M)$이 $\mathbb{R}^{2m+1}$의 닫힌집합이다.
2. Immersion $M\rightarrow\mathbb{R}^{2m}$이 존재한다.
:::
::: 증명
첫째 결과로부터 embedding $M\rightarrow\mathbb{R}^{2m+1}$을 얻으면 [보조정리 12](#lem12){: data-lid="01n9b" }의 둘째 결과에 의해 immersion $M\rightarrow\mathbb{R}^{2m}$을 얻으므로, 첫째 결과를 보이면 된다.

먼저 다음을 보인다. 임의의 compact set $A\subseteq M$과 $A$를 포함하는 열린집합 $O\subseteq M$에 대하여, support가 $O$에 포함되는 $C^\infty$ 함수 $G:M\rightarrow\mathbb{R}^{2m+1}$과 $A$를 포함하는 열린집합 $O'\subseteq O$가 존재하여 $G\vert_{O'}$은 injective immersion이다. 각각의 $p\in A$에 대하여 $p$를 포함하는 coordinate system $(U_p,\varphi_p)$를 $U_p\subseteq O$이도록 택하고, [보조정리 11](#lem11){: data-lid="7bgfq" }을 $p\in U_p$에 적용하여 얻은 함수를 $\chi_p$라 하자. $\chi_p^{-1}(1)$의 interior들은 $A$를 덮으므로 그 중 유한 개 $V_1,\ldots,V_l$이 $A$를 덮고, 이에 대응하는 함수와 coordinate system을 $\chi_i$, $(U_i,\varphi_i)$라 하자. $\chi_i\varphi_i$를 $U_i$ 밖에서 $0$으로 정의하면 $M$에서 $C^\infty$이고,

$$G_0=(\chi_1\varphi_1,\ldots,\chi_l\varphi_l,\chi_1,\ldots,\chi_l):M\rightarrow\mathbb{R}^{l(m+1)}$$

의 support는 $O$에 포함된다. $O'=V_1\cup\cdots\cup V_l$이라 하자. $V_i$에서 $\chi_i\varphi_i=\varphi_i$이므로 $G_0$은 $O'$에서 immersion이다. $p,q\in O'$이고 $G_0(p)=G_0(q)$라 하면, $p\in V_i$인 $i$에 대하여 $\chi_i(q)=\chi_i(p)=1$이므로 $q\in U_i$이고 $\varphi_i(q)=\varphi_i(p)$이다. 따라서 $p=q$이다. $l(m+1)>2m+1$이면 $m$차원 manifold $O'$에 [보조정리 12](#lem12){: data-lid="bqe3h" }를 반복하여 적용하고, $l(m+1)\leq 2m+1$이면 $\mathbb{R}^{l(m+1)}\subseteq\mathbb{R}^{2m+1}$로 본다. 어느 경우에나 $G_0$에 선형사상을 합성한 것이므로 support는 여전히 $O$에 포함된다.

$M$이 compact인 경우, $A=O=M$으로 두면 injective immersion $G:M\rightarrow\mathbb{R}^{2m+1}$을 얻는다. $M$은 compact이고 $\mathbb{R}^{2m+1}$은 Hausdorff이므로 [\[위상수학\] §옹골공간, ⁋명제 9](/ko/math/topology/compact_spaces#prop9){: data-lid="7skvx" }에 의해 $G$는 $M$에서 $G(M)$으로의 homeomorphism이고, $G(M)$은 compact set이므로 닫힌집합이다.

이제 $M$이 일반적인 manifold라 하자. 네 단계로 나누어 $F$를 만든다.

**1단계.** 모든 $c\in\mathbb{R}$에 대하여 $\{\rho\leq c\}$가 compact인 $C^\infty$ 함수 $\rho:M\rightarrow(0,\infty)$를 만든다. $M$은 second countable이고 각각의 점은 closure가 compact인 열린근방을 가지므로, closure가 compact인 열린집합 countable개 $U_1,U_2,\ldots$로 덮인다. $(U_j)$에 종속된 smooth partition of unity $(\theta_j)$에 대하여 ([§미분다양체, §§Smooth partition of unity](/ko/math/manifolds/smooth_manifolds#smooth-partition-of-unity){: data-lid="ot56y" }) $\rho=\sum_jj\theta_j$라 하자. $\rho(p)\leq c$이면 $j\leq c$이고 $\theta_j(p)\neq 0$인 $j$가 존재한다. 그렇지 않으면 $\theta_j(p)\neq 0$인 $j$가 모두 $c$보다 크므로 $\rho(p)>c\sum_j\theta_j(p)=c$가 되기 때문이다. 따라서 $\{\rho\leq c\}$는 compact set $\bigcup_{j\leq c}\cl U_j$의 closed subset이다.

**2단계.** Injective immersion $M\rightarrow\mathbb{R}^{2m+1}$을 만든다. 정수 $i\geq 0$에 대하여

$$A_i=\rho^{-1}([i,i+1]),\qquad O_i=\rho^{-1}\left(\left(i-\frac{1}{4},i+\frac{5}{4}\right)\right)$$

라 하고, 처음에 보인 결과를 $A_i\subseteq O_i$에 적용하여 $G_i:M\rightarrow\mathbb{R}^{2m+1}$을 얻자. $i$와 $i'$이 서로 다르고 홀짝이 같으면 $O_i\cap O_{i'}=\emptyset$이다. 또 $\{\rho<c\}$는 유한 개의 $O_i$와만 만나므로

$$\left(\sum_{\text{$i$ even}}G_i,\sum_{\text{$i$ odd}}G_i,\rho\right):M\rightarrow\mathbb{R}^{2(2m+1)+1}$$

은 잘 정의된 $C^\infty$ 함수이다. 두 점 $p,q$가 이 함수에 의해 같은 점으로 옮겨진다 하자. $\rho(p)=\rho(q)\in[i,i+1]$인 $i$를 택하면 $p,q\in A_i\subseteq O_i$이고, $O_i$에서는 $i$와 홀짝이 같은 항 중 $G_i$만 $0$이 아닐 수 있으므로 $G_i(p)=G_i(q)$이고 $p=q$이다. 같은 이유로 $A_i$의 점의 근방에서 두 성분 중 하나가 $G_i$와 같으므로 이 함수는 immersion이다. $2(2m+1)+1>2m+1$이므로 [보조정리 12](#lem12){: data-lid="m94la" }를 반복하면 injective immersion $G:M\rightarrow\mathbb{R}^{2m+1}$을 얻는다.

**3단계.** $y\mapsto y/\sqrt{1+\lvert y\rvert^2}$은 $\mathbb{R}^{2m+1}$에서 열린 단위공으로의 diffeomorphism이므로, 이를 합성하여 $\lvert G\rvert<1$이라 가정해도 된다. $H=(G,\rho):M\rightarrow\mathbb{R}^{2m+2}$는 injective immersion이다. 한 직선의 measure는 $0$이므로, [보조정리 12](#lem12){: data-lid="wcvh3" }에 의해 $\pi_a\circ H$가 injective immersion이고 처음 $2m+1$개의 좌표로 이루어진 $a'$이 $0$이 아닌 $a=(a',a'')$이 존재한다. $\pi_a$는 $a$를 상수배하여도 변하지 않으므로 $\lvert a\rvert=1$이라 하자. $F=\pi_a\circ H$라 하고, 임의의 $c>0$에 대하여 $\{\lvert F\rvert\leq c\}$가 compact임을 보인다. $F=H-\langle H,a\rangle a$의 처음 $2m+1$개의 좌표를 보면, $\lvert F(p)\rvert\leq c$일 때

$$\lvert\langle H(p),a\rangle\rvert\lvert a'\rvert\leq\lvert F(p)\rvert+\lvert G(p)\rvert\leq c+1$$

이다. 따라서 $\rho(p)\leq\lvert H(p)\rvert\leq c+(c+1)/\lvert a'\rvert$이고, $\{\lvert F\rvert\leq c\}$는 compact set $\{\rho\leq c+(c+1)/\lvert a'\rvert\}$의 closed subset이다.

**4단계.** $F:M\rightarrow a^\perp\cong\mathbb{R}^{2m+1}$이 closed map임을 보인다. $B\subseteq M$이 닫힌집합이고 $F(p_j)\rightarrow y$, $p_j\in B$라 하자. 수열 $(F(p_j))$는 bounded이므로 3단계에 의해 $(p_j)$는 하나의 compact set에 포함된다. $M$은 second countable이므로 이 수열은 $p\in B$로 수렴하는 부분수열을 갖고, $y=F(p)\in F(B)$이다. 즉 $F(B)$는 닫힌집합이다. 따라서 [\[위상수학\] §고유사상, ⁋명제 2](/ko/math/topology/proper_maps#prop2){: data-lid="olyfa" }에 의해 $F$는 $M$에서 닫힌집합 $F(M)$으로의 homeomorphism이고, $F$는 embedding이다.
:::

[정리 13](#thm13){: data-lid="d72o7" }에 의해 모든 manifold는 유클리드 공간의 embedded submanifold로 생각할 수 있다. Whitney는 다른 방법으로 $m\geq 1$일 때 $\mathbb{R}^{2m}$으로의 embedding도 항상 존재함을 보였으며, 이 때문에 위의 정리를 약한 Whitney embedding theorem이라 부른다.

---

**참고문헌**

**[GP]** V. Guillemin and A. Pollack, *Differential Topology*, Prentice-Hall, 1974.  
**[Hir]** M. W. Hirsch, *Differential Topology*, Graduate Texts in Mathematics **33**, Springer, 1976.  
**[Mil]** J. Milnor, *Topology from the Differentiable Viewpoint*, University Press of Virginia, 1965.  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
