---
title: "정칙사상과 Riemann–Hurwitz 공식"
description: "Riemann surface 사이의 holomorphic map의 local normal form을 구하고 중복도와 degree를 정의한다. Triangulation을 들어올려 Riemann–Hurwitz 공식을 증명하고, 이를 이용하여 hyperelliptic curve와 Fermat curve의 genus를 계산한다."
excerpt: "Holomorphic map의 local normal form, 중복도와 degree, Riemann–Hurwitz 공식"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/holomorphic_maps
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 3

published: false

---

[§유리형함수](/ko/math/riemann_surfaces/meromorphic_functions){: data-lid="nfqfg" }에서 우리는 Riemann surface 위의 함수들을 살펴보았다. 이제 두 Riemann surface 사이의 holomorphic map을 살펴본다. ([\[복소기하학\] §복소다양체, ⁋정의 4](/ko/math/complex_geometry/complex_manifolds#def4){: data-lid="wjzye" }) Compact Riemann surface 사이의 상수가 아닌 holomorphic map은 유한 개의 점을 제외하면 covering map이고, 이 유한 개의 점에서의 행동도 하나의 정수로 완전히 기술된다. 이 글의 목표는 이로부터 두 Riemann surface의 genus 사이의 관계식인 Riemann–Hurwitz 공식을 얻는 것이다.

## 정칙사상의 기본 성질

::: 명제 1
Riemann surface $X,Y$와 holomorphic map $F,G:X\rightarrow Y$에 대하여 다음이 성립한다.

1. $F$와 $G$가 일치하는 점들의 집합이 $X$ 안에 limit point를 갖는다면 $F=G$이다.
2. $F$가 상수가 아니라면, 임의의 $q\in Y$에 대하여 $F^{-1}(q)$는 $X$ 안에 limit point를 갖지 않는다.
3. $F$가 상수가 아니라면 $F$는 open map이다.
4. $F$가 상수가 아니고 $X$가 compact라면, $F$는 전사이고 $Y$도 compact이며 각각의 $F^{-1}(q)$는 유한집합이다.
:::
::: 증명
1. $F$와 $G$가 일치하는 점들의 집합의 limit point들의 집합을 $A$라 하자. $A$는 닫힌집합이고 가정에 의하여 공집합이 아니다. $p\in A$라 하면 연속성에 의하여 $F(p)=G(p)$이므로, 이 점을 포함하는 $Y$의 chart $\psi$와 $p$를 포함하는 connected chart $(U,\varphi)$를 $F(U)$와 $G(U)$가 모두 $\psi$의 정의역에 포함되도록 잡을 수 있다. 그럼 $\varphi(U)$ 위의 두 holomorphic function $\psi\circ F\circ\varphi^{-1}$과 $\psi\circ G\circ\varphi^{-1}$은 $\varphi(p)$를 limit point로 갖는 집합에서 일치하므로, [\[복소해석학\] §영점과 일치정리, ⁋정리 3](/ko/math/complex_analysis/zeros_and_identity_theorem#thm3){: data-lid="8ldpq" }에 의하여 $U$에서 $F=G$이다. 즉 $U\subseteq A$이고 $A$는 열린집합이다. $X$가 connected이므로 $A=X$이다.

2. 첫째 결과를 $F$와 값이 $q$인 상수함수에 적용하면 된다.

3. 첫째 결과에 의하여 $F$는 공집합이 아닌 어떤 열린집합에서도 상수가 아니다. 따라서 $F$를 chart로 나타낸 함수들도 connected open set에서 상수가 아니고, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 8](/ko/math/complex_analysis/argument_principle#thm8){: data-lid="rw8ff" }에 의하여 이들은 open map이다.

4. $F(X)$는 셋째 결과에 의하여 $Y$의 열린집합이고, compact space의 image이므로 compact이고 따라서 Hausdorff space $Y$의 닫힌집합이다. ([\[위상수학\] §옹골공간, ⁋명제 8](/ko/math/topology/compact_spaces#prop8){: data-lid="jitlm" }, [\[위상수학\] §옹골공간, ⁋따름정리 5](/ko/math/topology/compact_spaces#cor5){: data-lid="4hvjy" }) $Y$가 connected이므로 $F(X)=Y$이다. 또, compact space의 무한집합은 limit point를 가지므로 둘째 결과에 의하여 $F^{-1}(q)$는 유한집합이다.
:::

유리형함수는 $\mathbb{P}^1$로의 holomorphic map과 같은 것이다. $X$ 위의 유리형함수 $f$에 대하여, $f$의 극 $p$마다 $F_f(p)=\infty$로 두고 다른 점에서는 $F_f(p)=f(p)$로 두어 함수 $F_f:X\rightarrow\mathbb{P}^1$을 정의하자.

::: 명제 2
$f\mapsto F_f$는 $\mathcal{M}(X)$와, 값이 $\infty$인 상수함수를 제외한 holomorphic map $X\rightarrow \mathbb{P}^1$들의 집합 사이의 전단사를 정의한다.
:::
::: 증명
극이 아닌 점에서 $F_f$가 holomorphic인 것은 자명하다. $p$가 $f$의 극이라면 $p$의 근방에서 $f\neq 0$이고, $\infty$를 중심으로 하는 $\mathbb{P}^1$의 local coordinate $1/z$로 $F_f$를 나타낸 것은 $1/f$이다. 이는 $p$에서 zero를 갖는 holomorphic function이므로 $F_f$는 $p$에서도 holomorphic이다. 거꾸로 $F:X\rightarrow\mathbb{P}^1$이 값이 $\infty$인 상수함수가 아니라면, [명제 1](#prop1){: data-lid="kgi34" }에 의하여 $P=F^{-1}(\infty)$는 limit point를 갖지 않고, $F$는 $X\setminus P$에서 $\mathbb{C}$로의 holomorphic function $f$를 정의한다. $p\in P$에서 $1/f$는 $F$를 local coordinate $1/z$로 나타낸 것이므로 $p$에서 zero를 갖는 holomorphic function이고, $p$ 근방에서 항등적으로 $0$이 아니다. 따라서 $f$는 $p$에서 극을 가지며, 두 대응은 서로의 inverse이다.
:::

## 국소 표준형과 중복도

다음 정리는 상수가 아닌 holomorphic map은 적절한 local coordinate를 택하면 국소적으로 모두 거듭제곱과 같다는 것을 보여준다.

::: 정리 3 (Local normal form)
상수가 아닌 holomorphic map $F:X\rightarrow Y$와 $p\in X$에 대하여, 다음의 성질을 만족하는 정수 $m\geq 1$이 유일하게 존재한다. $F(p)$를 중심으로 하는 $Y$의 임의의 local coordinate $w$에 대하여, $p$를 중심으로 하는 $X$의 적당한 local coordinate $z$가 존재하여 $F$가 $w=z^m$으로 나타난다.
:::
::: 증명
$F(p)$를 중심으로 하는 local coordinate $w$를 고정하고, $p$를 중심으로 하는 임의의 local coordinate $\zeta$를 택하여 $F$를 $w=T(\zeta)$로 나타내자. $T(0)=0$이고 [명제 1](#prop1){: data-lid="8a8uf" }에 의하여 $T$는 항등적으로 $0$이 아니므로, $T$의 $0$에서의 order를 $m\geq 1$이라 하면 $S(0)\neq 0$을 만족하는 holomorphic function $S$에 대하여 $T(\zeta)=\zeta^mS(\zeta)$이다. $S(0)\neq 0$이므로 $0$의 근방에서 $R^m=S$를 만족하는 holomorphic function $R$이 존재하고, $z=\zeta R(\zeta)$로 두면 $w=z^m$이다. $z$의 $\zeta$에 대한 derivative는 $0$에서 $R(0)\neq 0$이므로, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 7](/ko/math/complex_analysis/argument_principle#thm7){: data-lid="3z62k" }과 [\[복소해석학\] §편각원리와 Rouché 정리, ⁋따름정리 9](/ko/math/complex_analysis/argument_principle#cor9){: data-lid="aqt70" }에 의하여 $z$는 $p$의 충분히 작은 근방에서 local coordinate이다.

유일성을 위해서는, $F$가 $w=z^m$으로 나타난다면 $F(p)$에 충분히 가까운 점 $q\neq F(p)$에 대하여 $p$의 충분히 작은 근방 안에 있는 $q$의 preimage가 정확히 $m$개라는 것을 관찰하면 된다. 이 개수는 local coordinate의 선택과 무관하다.
:::

::: 정의 4
[정리 3](#thm3){: data-lid="gdtzy" }의 정수 $m$을 $F$의 $p$에서의 *중복도<sub>multiplicity</sub>*라 부르고 $\mult_p(F)$로 적는다. $\mult_p(F)\geq 2$인 점 $p\in X$를 $F$의 *ramification point*라 부르고, ramification point의 image인 $Y$의 점을 $F$의 *branch point<sub>분지점</sub>*라 부른다.
:::

증명에서 본 것과 같이 $\mult_p(F)$는 $F$를 임의의 local coordinate로 나타낸 함수 $T$의 $0$에서의 order이며, $T(\zeta)=\zeta^mS(\zeta)$를 미분하면 $T'$의 $0$에서의 order가 $m-1$이라는 것을 안다. 즉

$$\mult_p(F)=1+\ord_0(T')\tag{1}$$

이고, $p$가 ramification point인 것은 $T'(0)=0$인 것과 동치이다. 이제 $T'$의 zero들은 isolated이므로 ramification point들의 집합은 $X$ 안에 limit point를 갖지 않는다. 특히 $X$가 compact라면 ramification point와 branch point는 유한 개뿐이다.

유리형함수의 경우 중복도는 order로 계산된다.

::: 명제 5
$X$ 위의 상수가 아닌 유리형함수 $f$와 이에 대응하는 $F_f:X\rightarrow\mathbb{P}^1$을 생각하자. $p$가 $f$의 극이라면 $\mult_p(F_f)=-\ord_p(f)$이고, 그렇지 않다면 $\mult_p(F_f)=\ord_p(f-f(p))$이다.
:::
::: 증명
$p$가 극이 아니라면 $z-f(p)$가 $f(p)$를 중심으로 하는 $\mathbb{P}^1$의 local coordinate이고 이를 이용하여 $F_f$를 나타낸 것이 $f-f(p)$이다. $p$가 극이라면 $1/z$를 사용하여 $1/f$를 얻고, $\ord_p(1/f)=-\ord_p(f)$이다.
:::

::: 예시 6
Nonsingular인 irreducible polynomial $f$가 정의하는 Riemann surface $X=\{f(x,y)=0\}$에서 $x:X\rightarrow\mathbb{C}$를 생각하고, 이것이 상수가 아니라 하자. $p=(x_0,y_0)$에서 $\frac{\partial f}{\partial \y}(p)\neq 0$이라면 $x$가 chart이므로 $\mult_p(x)=1$이다. $\frac{\partial f}{\partial \y}(p)=0$이라면 $\frac{\partial f}{\partial \x}(p)\neq 0$이고, $p$ 근방에서 $y$가 chart이며 $X$는 $x=\psi(y)$로 주어진다. 이 때 $f(\psi(y),y)=0$을 미분하면

$$\frac{\partial f}{\partial \x}(\psi(y),y)\psi'(y)+\frac{\partial f}{\partial \y}(\psi(y),y)=0$$

이므로 $\psi'(y_0)=0$이고, 따라서 $p$는 $x$의 ramification point이다. 즉 $x$의 ramification point는 정확히 $f=\frac{\partial f}{\partial \y}=0$인 점들이며, 식 (1)에 의하여 $\mult_p(x)-1$은 $X$ 위의 함수 $\frac{\partial f}{\partial \y}$의 $p$에서의 order와 같다.
:::

## 정칙사상의 degree

Holomorphic map $w=z^m$에 대하여, $w=0$의 preimage는 한 점이지만 $0$이 아닌 $w$의 preimage는 $m$개이다. 따라서 preimage의 개수를 셀 때 중복도를 함께 세면 그 값은 변하지 않는다. $X$가 compact인 경우 이는 전체 $F$에 대해서도 성립한다.

::: 정리 7
Compact Riemann surface 사이의 상수가 아닌 holomorphic map $F:X\rightarrow Y$에 대하여, 정수

$$d_q(F)=\sum_{p\in F^{-1}(q)}\mult_p(F)$$

는 $q\in Y$에 의존하지 않는다. 또, $B\subseteq Y$를 $F$의 branch point들을 모두 포함하는 유한집합이라 하면, $F$의 restriction $X\setminus F^{-1}(B)\rightarrow Y\setminus B$는 모든 fiber가 $d_q(F)$개의 점으로 이루어진 covering map이다.
:::
::: 증명
$q\in Y$를 고정하고 $F^{-1}(q)=\{p_1,\ldots,p_k\}$, $m_i=\mult_{p_i}(F)$라 하자. $q$를 중심으로 하는 local coordinate $w$를 하나 고정하면, [정리 3](#thm3){: data-lid="jqb5f" }에 의하여 각각의 $i$마다 $p_i$의 열린근방 $U_i$와 이 위에서 정의된 local coordinate $z_i$가 존재하여 $U_i$에서 $F$가 $w=z_i^{m_i}$으로 나타난다. $U_i$들을 줄여 이들이 서로소라 가정할 수 있다. $X\setminus\bigcup U_i$는 compact이고 그 image는 $q$를 포함하지 않는 $Y$의 닫힌집합이므로, 충분히 작은 $\rho>0$에 대하여 $W=\{\lvert w\rvert<\rho\}$로 두면 $F^{-1}(W)\subseteq\bigcup U_i$이다. $\rho$를 더 줄여 각각의 $z_i(U_i)$가 반지름 $\rho^{1/m_i}$인 disk를 포함하도록 하면, $F^{-1}(W)$는 서로소인 열린집합들

$$U_i'=\{\lvert z_i\rvert<\rho^{1/m_i}\}\subseteq U_i$$

의 합집합이고 $F:U_i'\rightarrow W$는 $z_i\mapsto z_i^{m_i}$이다.

이제 $q'\in W$이고 $q'\neq q$라면, 각각의 $U_i'$에는 $q'$의 preimage가 정확히 $m_i$개 존재하고 이들에서의 중복도는 $1$이다.

{% diagram Math/Riemann_Surfaces/Holomorphic_Maps-1.svg width="27.64em" alt="중복도가 3, 1, 2인 세 점의 근방 U_1', U_2', U_3'이 W로 가는 모습: q'의 preimage는 각각 세 개, 한 개, 두 개이다" %}

따라서 $d_{q'}(F)=\sum m_i=d_q(F)$이고, $q\mapsto d_q(F)$는 locally constant이다. $Y$가 connected이므로 이는 상수이다.

만일 $q\not\in B$라면 $m_i$들은 모두 $1$이다. $\rho$를 줄여 $W\cap B=\emptyset$이라 하면 $F^{-1}(W)$는 $U_i'$들의 분리합집합이고 각각의 $F:U_i'\rightarrow W$는 homeomorphism이므로, $W$는 evenly covered이고 fiber의 점의 개수는 $k=d_q(F)$이다.
:::

::: 정의 8
[정리 7](#thm7){: data-lid="uat5g" }의 정수 $d_q(F)$를 $F$의 *degree*라 부르고 $\deg F$로 적는다.
:::

[정리 7](#thm7){: data-lid="i2umd" }에서 $X$가 compact라는 가정은 $F^{-1}(W)\subseteq\bigcup U_i$를 만족하는 $W$를 찾는 데에 사용되었다. 이 가정이 없다면 $q$의 근방에 있는 점들의 preimage가 $F^{-1}(q)$의 근처에 있지 않을 수 있다.

::: 예시 9
$X=\mathbb{C}\setminus\{1\}$에서 $\mathbb{C}$로의 holomorphic map $F(z)=z^2$을 생각하자. $q\neq 0,1$에 대하여 $F^{-1}(q)$는 중복도가 $1$인 두 점으로 이루어지고, $F^{-1}(0)$은 중복도가 $2$인 한 점이지만, $F^{-1}(1)$은 중복도가 $1$인 한 점 $-1$로 이루어진다. 따라서 $d_1(F)=1$이고 다른 $q$에 대해서는 $d_q(F)=2$이다.
:::

Degree가 상수라는 것으로부터 다음의 결과를 바로 얻는다.

::: 따름정리 10
Compact Riemann surface $X,Y$에 대하여 다음이 성립한다.

1. 상수가 아닌 holomorphic map $F:X\rightarrow Y$가 biholomorphism인 것과 $\deg F=1$인 것이 동치이다.
2. $0$이 아닌 $f\in\mathcal{M}(X)$에 대하여 $\sum_{p\in X}\ord_p(f)=0$이다.
3. $X$ 위에 단순극 하나만을 극으로 갖는 유리형함수가 존재한다면 $X\cong\mathbb{P}^1$이다.
:::
::: 증명
1. $\deg F=1$이라면 각각의 $q$에 대하여 $F^{-1}(q)$는 중복도가 $1$인 한 점이므로 $F$는 전단사이고, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋따름정리 9](/ko/math/complex_analysis/argument_principle#cor9){: data-lid="rtx63" }를 chart마다 적용하면 $F^{-1}$도 holomorphic이다. 거꾸로 $F$가 biholomorphism이라면 $F$는 단사이므로 모든 점에서의 중복도가 $1$이고, $\deg F=1$이다.

2. $f$가 상수라면 자명하다. 그렇지 않다면 [명제 5](#prop5){: data-lid="4foip" }에 의하여 $f$의 zero들에서의 order의 합은 $d_0(F_f)$이고 극들에서의 order의 합은 $-d_\infty(F_f)$이므로, [정리 7](#thm7){: data-lid="15sbe" }에 의하여 이들의 합은 $0$이다.

3. 이러한 함수 $f$에 대하여 $\deg F_f=d_\infty(F_f)=1$이므로 첫째 결과에 의하여 $F_f:X\rightarrow\mathbb{P}^1$은 biholomorphism이다.
:::

가령 $\y^2=h(\x)$가 정의하는 compact Riemann surface에서 $x$에 대응하는 map $\pi:X\rightarrow\mathbb{P}^1$의 degree는 $2$이다. $h(e)\neq 0$인 $e\in\mathbb{C}$ 위에는 중복도가 $1$인 두 점이 있기 때문이다. 또, degree $d$의 nonsingular projective plane curve $X=\{F=0\}$에 대하여 $[0:0:1]\not\in X$라 하면, $[x_0:x_1:x_2]\mapsto[x_0:x_1]$은 holomorphic map $X\rightarrow\mathbb{P}^1$을 정의하고 그 degree는 $d$이다. 실제로 $F(0,0,1)\neq 0$이므로 $F(1,x,\y)$는 $\y$에 대한 degree가 $d$인 polynomial이고, [§리만 곡면, ⁋정리 7](/ko/math/riemann_surfaces/riemann_surfaces#thm7){: data-lid="vmgby" }의 증명에서와 같이 유한 개를 제외한 모든 $x$에 대하여 $F(1,x,\y)$는 서로 다른 $d$개의 해를 갖는다. 이러한 $x$ 위의 점에서는 $\frac{\partial F}{\partial \x_2}\neq 0$이므로 [예시 6](#ex6){: data-lid="tn9gn" }에 의하여 각각의 중복도는 $1$이다.

## Riemann–Hurwitz 공식

이제 [정리 7](#thm7){: data-lid="twpkw" }에서 얻은 covering map을 이용하여 $X$와 $Y$의 Euler characteristic을 비교하자. $F$가 branch point를 갖지 않는다면 $F$의 모든 fiber는 $d=\deg F$개의 점으로 이루어지므로 $Y$의 triangulation의 simplex 하나마다 $X$에 $d$개의 simplex가 놓이고, $\rchi(X)=d\cdot\rchi(Y)$이다. 일반적인 경우에는 branch point 위에 놓인 점의 개수가 $d$보다 작으므로, 그 차이만큼을 보정해야 한다.

::: 정리 11 (Riemann–Hurwitz)
Compact Riemann surface 사이의 상수가 아닌 holomorphic map $F:X\rightarrow Y$에 대하여 다음의 식

$$2g(X)-2=\deg F\cdot(2g(Y)-2)+\sum_{p\in X}(\mult_p(F)-1)$$

이 성립한다.
:::
::: 증명
$d=\deg F$라 하고 $F$의 branch point들의 유한집합을 $B$라 하자. [§리만 곡면, ⁋정리 1](/ko/math/riemann_surfaces/riemann_surfaces#thm1){: data-lid="y0hly" }과 그 이후의 논의에 의하여 $Y$의 triangulation을 $B$의 점들이 모두 vertex가 되도록 택할 수 있다. 그 vertex들의 집합을 $S\supseteq B$라 하고, vertex, edge, $2$-simplex의 개수를 각각 $V,E,F_2$라 하자. 우리는 이 triangulation을 $X$로 들어올린다.

$n=1,2$에 대하여 $n$-simplex $\sigma:\Delta^n\rightarrow Y$를 생각하고, $\Delta^n$에서 vertex들을 제외한 것을 $\Delta^n_\circ$라 하자. $\sigma$는 단사이고 $\Delta^n$은 compact이므로 $\sigma$는 image로의 homeomorphism이고 ([\[위상수학\] §옹골공간, ⁋명제 9](/ko/math/topology/compact_spaces#prop9){: data-lid="pi3wy" }), $\sigma(\Delta^n_\circ)\subseteq Y\setminus S$이다. [정리 7](#thm7){: data-lid="o6duc" }과 [\[대수적 위상수학\] §피복공간, ⁋명제 4](/ko/math/algebraic_topology/covering_spaces#prop4){: data-lid="egwd9" }에 의하여 $F$는 $\sigma(\Delta^n_\circ)$ 위에서 모든 fiber가 $d$개의 점으로 이루어진 covering map을 정의한다. 그런데 $\Delta^n_\circ$는 convex set이므로 그 fundamental group은 trivial하고, 따라서 [\[대수적 위상수학\] §피복공간, ⁋따름정리 12](/ko/math/algebraic_topology/covering_spaces#cor12){: data-lid="cosq2" }에 의하여 이 covering space의 각각의 connected component는 $F$에 의해 $\sigma(\Delta^n_\circ)$와 homeomorphic하다. 즉 $F\circ\widetilde{\sigma}=\sigma$를 만족하는 연속함수 $\widetilde{\sigma}:\Delta^n_\circ\rightarrow X$가 정확히 $d$개 존재하고, 이들의 image는 서로소이며 그 합집합은 $F^{-1}(\sigma(\Delta^n_\circ))$이다.

각각의 $\widetilde{\sigma}$는 $\Delta^n$ 전체로 연속적으로 확장된다. $\Delta^n$의 vertex $v$에 대하여 $q=\sigma(v)$라 하고, [정리 7](#thm7){: data-lid="355pq" }의 증명에서와 같이 $q$의 근방 $W$와 $F^{-1}(W)=\coprod U_i'$를 택하자. $\Delta^n$에서 $v$의 충분히 작은 convex 근방 $N$은 다른 vertex를 포함하지 않고 $\sigma(N)\subseteq W$를 만족하며, $N\setminus\{v\}$는 connected이므로 $\widetilde{\sigma}(N\setminus\{v\})$는 하나의 $U_i'$에 포함된다. $W$를 줄일 때 $U_i'$들은 $p_i$로 줄어들고, 이 때의 $i$는 $W$를 줄여도 변하지 않으므로 $\widetilde{\sigma}(v)=p_i$로 정의하면 $\widetilde{\sigma}$는 $v$에서 연속이다.

이렇게 얻은 모든 $\widetilde{\sigma}:\Delta^n\rightarrow X$들과, $F^{-1}(S)$의 점들을 image로 갖는 $0$-simplex들은 $X$의 triangulation을 이룬다. 우선 $F\circ\widetilde{\sigma}=\sigma$가 단사이므로 $\widetilde{\sigma}$는 단사이다. $X$의 점 $p$에 대하여 $F(p)$는 정확히 하나의 simplex $\sigma$의 interior에 속하고, $F(p)\not\in S$라면 $p$를 지나는 $\sigma$의 lift가 유일하므로 $p$는 정확히 하나의 simplex의 interior에 속한다. $2$-simplex의 lift를 한 face로 제한한 것은 그 face의 lift이고, 거꾸로 $1$-simplex $\tau$의 lift $\widetilde{\tau}$와 $\tau$를 face로 갖는 $2$-simplex $\sigma$가 주어지면 $\widetilde{\tau}$를 face로 갖는 $\sigma$의 lift가 유일하게 존재하므로 각각의 $\widetilde{\tau}$는 정확히 두 $2$-simplex의 face이다. 마지막으로 $A\subseteq X$에 대하여 모든 $\widetilde{\sigma}^{-1}(A)$가 닫힌집합이라면, $A$는 유한 개의 compact set $\widetilde{\sigma}(\widetilde{\sigma}^{-1}(A))$들의 합집합이므로 닫힌집합이다. 이 triangulation의 edge와 $2$-simplex의 개수는 각각 $dE$, $dF_2$이고, vertex의 개수는

$$\sum_{q\in S}\lvert F^{-1}(q)\rvert=\sum_{q\in S}\left(d-\sum_{p\in F^{-1}(q)}(\mult_p(F)-1)\right)=dV-\sum_{p\in X}(\mult_p(F)-1)$$

이다. 첫째 등식은 [정리 7](#thm7){: data-lid="apuy2" }에서, 둘째 등식은 ramification point가 모두 $F^{-1}(S)$에 속한다는 것에서 나온다. 가령 중복도가 $2$인 점 $p$의 근방에서는 다음과 같이 각각의 edge와 $2$-simplex가 두 개씩으로 들어올려지지만, $q=F(p)$ 위의 vertex는 $p$ 하나뿐이다.

{% diagram Math/Riemann_Surfaces/Holomorphic_Maps-2.svg width="28.33em" alt="branch point q를 vertex로 갖는 세 2-simplex와, 중복도가 2인 점 p의 근방에서 이들을 들어올린 여섯 개의 2-simplex" %}

이제 [§리만 곡면, ⁋명제 2](/ko/math/riemann_surfaces/riemann_surfaces#prop2){: data-lid="zjvzy" }를 $X$와 $Y$의 두 triangulation에 적용하면

$$2-2g(X)=dV-\sum_{p\in X}(\mult_p(F)-1)-dE+dF_2=d(2-2g(Y))-\sum_{p\in X}(\mult_p(F)-1)$$

이다.
:::

우변의 합은 ramification point에서만 $0$이 아니므로 유한합이다. 좌변과 우변의 첫째 항은 짝수이므로 $\sum(\mult_p(F)-1)$은 항상 짝수이다. 뿐만 아니라 이 합은 음이 아니므로, 이 식은 존재할 수 있는 holomorphic map들을 크게 제한한다.

::: 따름정리 12
Compact Riemann surface 사이의 상수가 아닌 holomorphic map $F:X\rightarrow Y$에 대하여 다음이 성립한다.

1. $g(X)\geq g(Y)$이다.
2. $g(Y)=0$이고 $\deg F\geq 2$라면 $F$는 ramification point를 갖는다.
3. $g(Y)=1$이라면, $F$가 ramification point를 갖지 않는 것과 $g(X)=1$인 것이 동치이다.
4. $g(X)=g(Y)\geq 2$라면 $F$는 biholomorphism이다.
:::
::: 증명
$d=\deg F$, $b=\sum(\mult_p(F)-1)\geq 0$이라 하자.

1. $g(Y)=0$이라면 자명하다. $g(Y)\geq 1$이라면 $2g(Y)-2\geq 0$이므로 $2g(X)-2\geq d(2g(Y)-2)\geq 2g(Y)-2$이다.

2. $b=0$이라면 $2g(X)-2=-2d\leq -4$가 되어 $g(X)\geq 0$에 모순이다.

3. 이 경우 $2g(X)-2=b$이다.

4. $2g(X)-2=d(2g(X)-2)+b$이고 $2g(X)-2>0$이므로 $d=1$이고 $b=0$이다. 따라서 [따름정리 10](#cor10){: data-lid="45gpg" }에 의하여 $F$는 biholomorphism이다.
:::

이제 [§리만 곡면](/ko/math/riemann_surfaces/riemann_surfaces){: data-lid="naf78" }에서 만든 예시들의 genus를 계산할 수 있다.

::: 예시 13 (Hyperelliptic curve)
Degree가 $2g+1$ 혹은 $2g+2$이고 multiple root를 갖지 않는 polynomial $h(\x)$에 대하여, $\y^2=h(\x)$가 정의하는 compact Riemann surface $X$를 생각하자. $\pi:X\rightarrow\mathbb{P}^1$은 degree가 $2$이고, [§유리형함수, ⁋예시 8](/ko/math/riemann_surfaces/meromorphic_functions#ex8){: data-lid="ut3kw" }의 계산과 [명제 5](#prop5){: data-lid="d4y6s" }에 의하여 $\mult_p(\pi)=2$인 점은 $h$의 해 $e$에 대응되는 점 $(e,0)$들과, $\deg h=2g+1$인 경우의 $\infty$이다. 즉 어떤 경우든 ramification point는 정확히 $2g+2$개이므로

$$2g(X)-2=2\cdot(-2)+(2g+2)=2g-2$$

이고 $g(X)=g$이다. 따라서 임의의 $g\geq 0$에 대하여 genus가 $g$인 compact Riemann surface가 존재한다.
:::

::: 예시 14 (Fermat curve)
$d\geq 1$에 대하여 $F=\x_0^d+\x_1^d+\x_2^d$을 생각하자. 세 편미분 $d\cdot\x_i^{d-1}$은 $\mathbb{P}^2$에서 공통의 zero를 갖지 않으므로 $F$는 nonsingular이고, [§리만 곡면, ⁋정리 8](/ko/math/riemann_surfaces/riemann_surfaces#thm8){: data-lid="o6ib1" }에 의하여 $X=\{F=0\}$은 compact Riemann surface이다. $[0:0:1]\not\in X$이므로 $[x_0:x_1:x_2]\mapsto[x_0:x_1]$은 degree가 $d$인 holomorphic map $\pi:X\rightarrow\mathbb{P}^1$을 정의한다.

$[x_0:x_1]$의 preimage는 $x_2^d=-(x_0^d+x_1^d)$의 해들에 대응된다. $x_0^d+x_1^d\neq 0$이라면 이는 $d$개의 점이므로 이들에서의 중복도는 모두 $1$이다. $x_0^d+x_1^d=0$을 만족하는 $[x_0:x_1]$은 $(x_1/x_0)^d=-1$로부터 정확히 $d$개이고, 이들 각각의 preimage는 $x_2=0$인 한 점뿐이므로 그 중복도는 $d$이다. 따라서 [정리 11](#thm11){: data-lid="f13lb" }에 의하여

$$2g(X)-2=-2d+d(d-1),\qquad g(X)=\frac{(d-1)(d-2)}{2}$$

이고, 이는 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 7](/ko/math/algebraic_varieties/riemann_roch_theorem#prop7){: data-lid="v3pwb" }과 일치한다. 가령 $d=4$인 경우 $\pi$는 네 개의 branch point를 갖고, $2g(X)-2=-8+12=4$에서 $g(X)=3$이다.
:::

::: 예시 15
[§유리형함수, ⁋예시 14](/ko/math/riemann_surfaces/meromorphic_functions#ex14){: data-lid="bwdqf" }의 유리형함수 $f_a$를 생각하자. $f_a$는 복소토러스 $\mathbb{C}/\Lambda$의 점 $0$에서만 극을 갖고 그 order는 $2$이므로, 이에 대응하는 $\pi:\mathbb{C}/\Lambda\rightarrow\mathbb{P}^1$의 degree는 $2$이다. 이 경우 각각의 점에서의 중복도는 $1$ 아니면 $2$이므로, [정리 11](#thm11){: data-lid="7i9bo" }이 주는 식 $0=2\cdot(-2)+\sum(\mult_p(\pi)-1)$에서 ramification point는 정확히 $4$개이다.

이들은 $\mathbb{C}/\Lambda$에서 $2p=0$을 만족하는 네 점

$$0,\qquad \frac{1}{2},\qquad \frac{\tau}{2},\qquad \frac{1+\tau}{2}$$

이다. $0$에서의 중복도는 $2$이다. $p$가 나머지 세 점 중 하나라면 $f_a(-z)=f_a(z)$와 $f_a$가 $\Lambda$-periodic이라는 것으로부터 $f_a(p-z)=f_a(z-p)=f_a(p+z)$이므로 $f_a$의 $p$에서의 derivative는 $0$이고, 따라서 $p$는 ramification point이다. 이들이 네 개이므로 다른 ramification point는 존재하지 않는다.
:::

## 복소토러스 사이의 정칙사상

[따름정리 12](#cor12){: data-lid="slwye" }에 의하면 genus가 $1$인 두 compact Riemann surface 사이의 상수가 아닌 holomorphic map은 항상 covering map이다. 복소토러스의 경우 이들 map을 직접 구할 수 있다.

::: 명제 16
두 lattice $\Lambda,\Lambda'\subseteq\mathbb{C}$와 holomorphic map $F:\mathbb{C}/\Lambda\rightarrow\mathbb{C}/\Lambda'$에 대하여, $\alpha\Lambda\subseteq\Lambda'$을 만족하는 $\alpha\in\mathbb{C}$와 $\beta\in\mathbb{C}$가 존재하여 $F$는 $z\mapsto\alpha z+\beta$에 의해 유도된다. $\alpha\neq 0$이라면 $\deg F=[\Lambda':\alpha\Lambda]$이다. 특히 $\mathbb{C}/\Lambda$와 $\mathbb{C}/\Lambda'$이 biholomorphic한 것은 $\alpha\Lambda=\Lambda'$을 만족하는 $\alpha$가 존재하는 것과 동치이다.
:::
::: 증명
Quotient map을 $\rho:\mathbb{C}\rightarrow\mathbb{C}/\Lambda$, $\rho':\mathbb{C}\rightarrow\mathbb{C}/\Lambda'$이라 하자. $\rho'$은 covering map이므로, $\rho'(\beta)=F(\rho(0))$을 만족하는 $\beta$를 택하면 [\[대수적 위상수학\] §피복공간, ⁋보조정리 7](/ko/math/algebraic_topology/covering_spaces#lem7){: data-lid="eadn7" }을 $0$을 vertex로 갖는 임의의 정사각형 위에서 $F\circ\rho$에 적용하여 $\rho'\circ\widetilde{F}=F\circ\rho$와 $\widetilde{F}(0)=\beta$를 만족하는 연속함수 $\widetilde{F}$를 얻는다. Lifting의 유일성에 의하여 이들은 서로 다른 정사각형이 겹치는 부분에서 일치하므로 $\widetilde{F}:\mathbb{C}\rightarrow\mathbb{C}$를 정의한다. $\rho$와 $\rho'$은 국소적으로 biholomorphism이므로 $\widetilde{F}$는 holomorphic이다.

$\lambda\in\Lambda$에 대하여 $z\mapsto\widetilde{F}(z+\lambda)-\widetilde{F}(z)$는 $\mathbb{C}$에서 discrete set $\Lambda'$으로의 연속함수이므로 상수이다. 따라서 $\widetilde{F}'$은 $\Lambda$-periodic인 holomorphic function이고, 이는 compact Riemann surface $\mathbb{C}/\Lambda$ 위의 holomorphic function을 정의하므로 상수 $\alpha$이다. 즉 $\widetilde{F}(z)=\alpha z+\beta$이고, $\alpha\lambda=\widetilde{F}(\lambda)-\widetilde{F}(0)\in\Lambda'$이다.

$\alpha\neq 0$이라 하자. $\widetilde{F}'\neq 0$이므로 $F$의 모든 점에서의 중복도는 $1$이고, $\deg F$는 $F(\rho(z))=\rho'(\beta)$를 만족하는 $\rho(z)$의 개수이다. 이 조건은 $\alpha z\in\Lambda'$과 같으므로 그 개수는 $[\alpha^{-1}\Lambda':\Lambda]=[\Lambda':\alpha\Lambda]$이다. 마지막 주장은 [따름정리 10](#cor10){: data-lid="nenk8" }에서 나온다.
:::

따라서 genus가 $1$인 compact Riemann surface들 중에는 서로 biholomorphic하지 않은 것들이 존재한다. $\Lambda_\tau=\mathbb{Z}+\mathbb{Z}\tau$에 대하여 $\alpha\Lambda_\tau=\Lambda_{\tau'}$이라면 $\alpha$와 $\alpha\tau$가 모두 $\Lambda_{\tau'}$에 속하고, 따라서 $\tau$는 $\Lambda_{\tau'}$의 두 원소의 비이다. 고정된 $\tau'$에 대하여 이러한 $\tau$는 countable하게만 존재한다.

::: 예시 17
$\Lambda=\mathbb{Z}+\mathbb{Z}i$라 하자. $\alpha=1+i$에 대하여 $\alpha\Lambda=\{m+ni\mid m\equiv n\pmod 2\}\subseteq\Lambda$이고 그 index는 $2$이므로, $z\mapsto(1+i)z$는 $\mathbb{C}/\Lambda$에서 자기 자신으로의 degree $2$인 holomorphic map을 정의한다. 이는 biholomorphism이 아니므로, [따름정리 12](#cor12){: data-lid="wg27g" }의 넷째 결과에서 genus가 $2$ 이상이라는 가정은 생략할 수 없다.

반면 $\tau$가 $\mathbb{Q}$-coefficient quadratic polynomial의 해가 아니라면, $\alpha\Lambda_\tau\subseteq\Lambda_\tau$를 만족하는 $\alpha$는 정수뿐이다. 실제로 $\alpha\in\Lambda_\tau$이므로 $\alpha=m+n\tau$로 적으면 $\alpha\tau=m\tau+n\tau^2\in\Lambda_\tau$인데, $n\neq 0$이라면 이는 $\tau$를 해로 갖는 quadratic polynomial을 준다. 정수 $n\neq 0$을 곱하는 map의 degree는 $[\Lambda_\tau:n\Lambda_\tau]=n^2$이므로, 이러한 $\mathbb{C}/\Lambda_\tau$에서 자기 자신으로의 상수가 아닌 holomorphic map의 degree는 항상 어떤 정수의 제곱이고 degree가 $2$인 것은 존재하지 않는다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[Don]** S. Donaldson, *Riemann Surfaces*, Oxford Graduate Texts in Mathematics 22, Oxford University Press, 2011.
