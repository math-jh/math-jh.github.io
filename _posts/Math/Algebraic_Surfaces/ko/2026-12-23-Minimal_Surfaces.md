---
title: "Minimal surface"
description: "모든 surface가 minimal surface로의 birational morphism을 갖는다는 것을 보인다. Canonical divisor가 nef이면 그러한 minimal model이 유일하고 임의의 birational map이 isomorphism이라는 것을 분류 정리 없이 증명하고, canonical divisor가 nef가 아닐 때 유일성이 깨지는 예를 계산한다."
excerpt: "Minimal model의 존재, canonical divisor가 nef일 때의 유일성, 유일하지 않은 예"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/minimal_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 4

published: false
---

Smooth projective curve는 birational equivalence class마다 정확히 하나씩 존재한다. 곡면에서는 점을 blowup할 때마다 새로운 surface를 얻으므로 하나의 birational equivalence class 안에 무한히 많은 surface가 있고, 이들을 분류하려면 먼저 각각의 class에서 대표를 골라야 한다. 자연스러운 후보는 다른 surface의 blowup이 아닌 surface, 곧 더 이상 contract할 $(-1)$-curve가 없는 surface이다. 

이러한 대표가 존재한다는 것은 Castelnuovo의 정리에서 바로 나온다. 문제는 유일성으로, contract할 $(-1)$-curve를 고르는 순서에 따라 서로 다른 surface에 이를 수 있다. 이번 글에서는 canonical divisor가 모든 curve와 음이 아닌 수로 만나는 surface가 하나라도 있으면 그 class의 minimal surface는 유일하고, 그러한 surface로의 모든 birational map은 morphism이라는 것을 증명한다. 

이 글에서도 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, surface는 $\mathbb{K}$ 위의 smooth projective connected surface이다. 

## Minimal surface와 minimal model

::: 정의 1
Surface $X$에서 다른 surface로의 모든 birational morphism이 isomorphism이면 $X$를 *minimal surface<sub>최소곡면</sub>*라 부른다. Surface $Y$에 대하여, minimal surface $X$와 birational morphism $f:Y\rightarrow X$의 짝을 $Y$의 *minimal model*이라 부른다. 
:::

혼동의 여지가 없으면 $X$만을 $Y$의 minimal model이라 부르기도 한다. 정의의 조건은 $X$에서 나가는 모든 morphism에 대한 것이지만, 이는 $X$ 위의 curve에 대한 조건으로 바뀐다. 

::: 명제 2
Surface $X$가 minimal인 것은 $X$가 $(-1)$-curve를 포함하지 않는 것과 동치이다. 
:::
::: 증명
$X$가 $(-1)$-curve를 포함하면 [§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="xxw5u" }에 의하여 그 contraction은 isomorphism이 아닌 birational morphism이다. 거꾸로 $f:X\rightarrow X'$이 isomorphism이 아닌 birational morphism이라 하자. 그럼 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="u5g10" }에 의하여 $f$는 한 번 이상의 점의 blowup과 isomorphism의 합성이고, 마지막 blowup의 exceptional curve는 $X$ 위의 $(-1)$-curve이다. 
:::

::: 정리 3 (Minimal model의 존재)
모든 surface $Y$는 minimal model을 갖는다. 
:::
::: 증명
$Y$가 minimal이 아니면 [명제 2](#prop2){: data-lid="q2jbh" }에 의하여 $(-1)$-curve가 존재하고, 이를 contract하여 birational morphism $Y\rightarrow Y_1$을 얻는다. [§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="r3d79" }에 의하여 $\rho(Y_1)=\rho(Y)-1$이다. Picard number는 양의 정수이므로 이 과정을 반복하면 유한 번 만에 minimal surface에 이른다. 
:::

증명의 각 단계에서 어떤 $(-1)$-curve를 contract할지는 정해지지 않았다. $\mathbb{P}^2$를 서로 다른 두 점에서 blowup한 surface $Y$에는 $(-1)$-curve가 셋 있다. 두 exceptional curve를 contract하면 $\mathbb{P}^2$를 얻지만, 두 점을 지나는 직선의 proper transform을 contract하면 $\mathbb{P}^1\times\mathbb{P}^1$을 얻는다. ([§Rational map의 해소, ⁋예시 11](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex11){: data-lid="niprm" }) 아래의 [예시 10](#ex10){: data-lid="ah4ql" }에서 확인하듯 이 둘은 모두 minimal이므로, 하나의 surface가 서로 isomorphic하지 않은 minimal model을 가질 수 있다. 이 예에서 선택이 필요했던 이유는 $(-1)$-curve들이 서로 만나서 하나를 contract하면 다른 하나가 더 이상 $(-1)$-curve가 아니게 되기 때문이다. 

## Nef인 canonical divisor

$(-1)$-curve $E$는 $K_X\cdot E=-1$을 만족하므로, canonical divisor가 어떤 curve와도 음수로 만나지 않으면 $(-1)$-curve가 있을 수 없다. 

::: 정의 4
Surface $X$ 위의 divisor $D$가 모든 irreducible curve $C$에 대하여 $D\cdot C\geq0$을 만족하면 $D$를 *nef divisor*라 부른다. 
:::

Nef는 numerically effective를 줄인 말이다. Ample divisor는 nef이고, 두 nef divisor의 합은 nef이며, nef인 것은 numerical equivalence class에만 의존한다. 이 글에서 필요한 것은 $D=K_X$인 경우뿐이다. 

::: 명제 5
$X$를 surface라 하자. 

1. $K_X$가 nef이면 $X$는 minimal이다. 
2. 어떤 $m\geq1$에 대하여 $P_m(X)\geq1$이라 하자. 그럼 $X$가 minimal인 것과 $K_X$가 nef인 것은 동치이다. 
:::
::: 증명
$(-1)$-curve는 $K_X$와의 intersection number가 $-1$이므로 1은 [명제 2](#prop2){: data-lid="grkwf" }에서 나온다. 2의 가정 아래에서 $K_X$가 nef가 아니면 $K_X\cdot C<0$인 irreducible curve $C$가 존재하고, [§Castelnuovo의 contraction 정리, ⁋명제 7](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop7){: data-lid="ebhr9" }에 의하여 $C$는 $(-1)$-curve이므로 $X$는 minimal이 아니다. 
:::

$P_m(X)\geq1$이라는 가정 없이는 1의 역이 성립하지 않는다. $\mathbb{P}^2$는 minimal이지만 직선 $H$에 대하여 $K_{\mathbb{P}^2}\cdot H=-3$이다. 

## Minimal model의 유일성

$K_X$가 nef인 surface $X$로의 birational morphism이 있으면, $K$와 음수로 만나는 curve는 모두 이 morphism이 contract하는 것이어야 한다. 

::: 보조정리 6
$X$를 $K_X$가 nef인 surface, $f:Y\rightarrow X$를 surface 사이의 birational morphism이라 하자. 

1. $Y$ 위의 irreducible curve $C$가 $K_Y\cdot C<0$을 만족하면, $C$는 $(-1)$-curve이고 $f$는 $C$를 contract한다. 
2. $Y$의 $(-1)$-curve는 유한개이고, 서로 다른 두 $(-1)$-curve는 만나지 않는다. 
:::
::: 증명
1. [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="ojqol" }에 의하여 $f$는 점의 blowup들과 isomorphism의 합성이고, $i$번째 exceptional curve의 $Y$에서의 total transform을 $e_i$라 하면 [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="du4ow" }을 반복하여

    $$K_Y\sim f^\ast K_X+\sum_{i=1}^ne_i\tag{1}$$

    을 얻는다. $e_i$는 effective divisor이고 그 component는 모두 $f$에 의해 contract된다. $f$가 $C$를 contract하지 않는다고 가정하자. 그럼 $C$는 어떤 $e_i$의 component도 아니므로 $e_i\cdot C\geq0$이다. 한편 $C\rightarrow f(C)$의 degree를 $d\geq1$이라 하면, 두 curve의 normalization에서 line bundle의 degree를 비교하여 $f^\ast K_X\cdot C=d(K_X\cdot f(C))\geq0$을 얻는다. ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="4nkat" }) 따라서 $K_Y\cdot C\geq0$이고 이는 가정에 모순이다. 

    즉 $f$는 $C$를 contract하고, [§Rational map의 해소, ⁋따름정리 8](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor8){: data-lid="gua9g" }에 의하여 $C^2<0$이다. $K_Y\cdot C<0$이므로 [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="eroa9" }에 의하여 $C$는 $(-1)$-curve이다. 

2. $f$가 contract하는 curve는 유한개이므로 첫째 주장은 1에서 나온다. $E,E'$을 서로 다른 두 $(-1)$-curve라 하면 둘 모두 $f$에 의해 contract되므로, 다시 [§Rational map의 해소, ⁋따름정리 8](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor8){: data-lid="yi75e" }에 의하여 $0>(E+E')^2=-2+2E\cdot E'$이다. 따라서 $E\cdot E'=0$이다. 
:::

이 보조정리의 요점은 $f$를 고르기 전에 이미 정해져 있는 $Y$의 $(-1)$-curve들이 어떤 $f$에 의해서든 contract된다는 것이다. 이로부터 다음을 얻는다. 

::: 정리 7
$X$를 $K_X$가 nef인 surface라 하자. 그럼 임의의 surface $Y$에서 $X$로의 birational map $\varphi:Y\dashrightarrow X$는 morphism이다. 
:::
::: 증명
[§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="d29yv" }에 의하여, 점의 blowup들의 합성

$$Y_n\xrightarrow{\pi_n}Y_{n-1}\rightarrow\cdots\xrightarrow{\pi_1}Y_0=Y$$

가 존재하여 $h=\varphi\circ\pi_1\circ\cdots\circ\pi_n:Y_n\rightarrow X$가 morphism이다. 이러한 것들 가운데 $n$이 가장 작은 것을 택하고, $n\geq1$이라 가정하자. $\pi_n$의 exceptional curve $E_n$은 $Y_n$ 위의 $(-1)$-curve이고 $h$는 surface 사이의 birational morphism이므로, [보조정리 6](#lem6){: data-lid="qzv8y" }에 의하여 $h$는 $E_n$을 한 점으로 보낸다. $\pi_n$은 $E_n$의 contraction이므로 [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="3xjlc" }에 의하여 $h=\bar{h}\circ\pi_n$인 morphism $\bar{h}:Y_{n-1}\rightarrow X$가 존재한다. 이는 birational map으로서 $\varphi\circ\pi_1\circ\cdots\circ\pi_{n-1}$과 같으므로 $n$의 선택에 모순이다. 따라서 $n=0$이고 $\varphi$는 morphism이다. 
:::

::: 따름정리 8
$X$를 $K_X$가 nef인 surface라 하자. 

1. $X'$이 $X$와 birational인 minimal surface이면, 모든 birational map $X'\dashrightarrow X$는 isomorphism이다. 특히 $K_{X'}$도 nef이다. 
2. $X$의 birational automorphism은 모두 automorphism이다. 즉 $\operatorname{Bir}(X)=\Aut(X)$이다. 
3. $Y$가 $X$와 birational인 surface이면 $K_Y^2\leq K_X^2$이고 $\rho(Y)\geq\rho(X)$이며, 둘 중 하나에서 등호가 성립하면 $Y\cong X$이다. 
4. 어떤 $m\geq1$에 대하여 $P_m(Y)\geq1$인 surface $Y$의 minimal model은 isomorphism을 무시하면 유일하다. 
:::
::: 증명
1. [정리 7](#thm7){: data-lid="sl6by" }에 의하여 이러한 map은 birational morphism이고, $X'$이 minimal이므로 isomorphism이다. 
2. 1에서 $X'=X$인 경우이다. 
3. [정리 7](#thm7){: data-lid="pp4bi" }에 의하여 birational morphism $Y\rightarrow X$가 존재하고, [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="w6m46" }에 의하여 $K_X^2-K_Y^2=\rho(Y)-\rho(X)$는 이 morphism이 contract하는 curve의 개수이다. 
4. $Y$의 minimal model $X$는 $P_m(X)=P_m(Y)\geq1$을 만족하므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="dijvq" }) [명제 5](#prop5){: data-lid="qhufk" }에 의하여 $K_X$는 nef이다. 이제 1을 적용하면 된다. 
:::

$\mathbb{P}^2$의 birational automorphism 가운데에는 automorphism이 아닌 것이 많으므로 ([§Rational map의 해소, ⁋예시 3](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex3){: data-lid="90e69" }) 둘째 결과는 $K_X$가 nef인 surface의 특별한 성질이다. 또 [보조정리 6](#lem6){: data-lid="2o93u" }에 의하면 이 경우에는 $(-1)$-curve를 고르는 순서도 중요하지 않다. $Y$의 $(-1)$-curve들은 서로 만나지 않으므로 이들을 동시에 contract할 수 있고, 새로 얻은 surface의 $(-1)$-curve들을 다시 동시에 contract하는 것을 반복하면 $X$에 이른다. 

식 (1)은 canonical divisor의 배수들의 linear system에 대한 정보도 준다. $f:Y\rightarrow X$를 $K_X$가 nef인 minimal model로의 birational morphism이라 하면 $n\geq1$에 대하여 $nK_Y\sim f^\ast(nK_X)+n\sum e_i$이고 $h^0(Y,nK_Y)=P_n(Y)=P_n(X)=h^0(X,nK_X)$이다. $f^\ast$는 section에 대하여 단사이므로, $P_n(Y)\geq1$이면

$$\lvert nK_Y\rvert=f^\ast\lvert nK_X\rvert+n\sum_{i=1}^ne_i$$

이다. 즉 $f$가 contract하는 모든 curve는 모든 pluricanonical linear system의 fixed component이다. 

[정리 7](#thm7){: data-lid="43tok" }은 방정식으로 적은 birational map이 morphism이라는 것을 식을 다루지 않고 알려 준다. 

::: 예시 9
$P=\mathbb{P}^1\times\mathbb{P}^1\times\mathbb{P}^1$의 좌표를 affine chart에서 $(\x,\y,\z)$로 적고, $S\subset P$를 세 변수 각각에 대하여 $2$차인 식

$$A(\x,\y)\z^2+B(\x,\y)\z+C(\x,\y)=0\tag{2}$$

으로 정의되는 smooth surface라 하자. $\pr_i$에 의한 $\mathbb{P}^1$의 점의 pullback을 $H_i$라 하면 $K_P=-2(H_1+H_2+H_3)$이고 $S\sim2(H_1+H_2+H_3)$이므로 adjunction formula에 의하여 $K_S\sim0$이다. ([\[대수다양체\] §표준선다발, ⁋명제 9](/ko/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="7mg4q" }) 또 Künneth formula에 의하여 $H^1(P,\mathcal{O}_P(-S))=0$이므로 $h^0(\mathcal{O}_S)=1$이고 $S$는 connected이다. $S$는 connected이고 smooth이므로 irreducible이고, 평면 $\z=\infty$를 포함하지 않으므로 $A\neq0$이다. Projection $(\pr_1,\pr_2):S\rightarrow\mathbb{P}^1\times\mathbb{P}^1$의 일반적인 fiber는 식 (2)를 $\z$에 대하여 푼 두 근으로 이루어지고, 이 두 근을 바꾸는

$$\varphi(\x,\y,\z)=\Bigl(\x,\y,-\z-\frac{B(\x,\y)}{A(\x,\y)}\Bigr)$$

는 $S$의 birational automorphism이다. 어떤 점 $(a,b)$에서 $A,B,C$가 모두 $0$이면 $S$는 $\ell=\{(a,b)\}\times\mathbb{P}^1$을 포함하고, 이 식은 $\ell$ 위에서 의미를 잃는다. 그러나 $K_S\sim0$은 nef이므로 [따름정리 8](#cor8){: data-lid="k7tu4" }에 의하여 $\varphi$는 $S$ 전체에서 정의된 automorphism이다. 

$\ell$ 위에서의 값도 계산할 수 있다. $(a,b)=(0,0)$이라 하고 $A,B,C$의 일차항을 $a_1,b_1,c_1$이라 하자. $S$가 점 $(0,0,z)$에서 smooth라는 것은 일차식 $a_1z^2+b_1z+c_1$이 $0$이 아니라는 것이고, 이 때 이 식의 영공간을 생성하는 벡터 $v(z)\in\mathbb{K}^2$는 이 점에서의 $S$의 접평면을 $\ell$의 방향으로 나눈 $1$차원 공간을 생성한다. $S$ 위의 점이 $\ell$ 밖에서 $(0,0,z)$로 다가가면 $B/A$는 $b_1(v)/a_1(v)$로 수렴하므로, $\varphi\vert_\ell$은 $z$를 이차방정식

$$a_1(v(z))\z^2+b_1(v(z))\z+c_1(v(z))=0$$

의 나머지 한 근으로 보낸다. 가령 $a_1=\y$, $b_1=c_1=\x$이면 $a_1z^2+b_1z+c_1=(1+z)\x+z^2\y$이므로 $v(z)=(z^2,-1-z)$이고, 나머지 한 근은

$$z'=-z-\frac{b_1(v)}{a_1(v)}=-z+\frac{z^2}{1+z}=-\frac{z}{1+z}$$

이다. 이는 $\ell\cong\mathbb{P}^1$의 order $2$인 automorphism이다. 

이 일차항을 갖는 smooth surface $S$는 실제로 존재한다. $A,B,C$의 일차항이 각각 $\y,\x,\x$이고 상수항이 $0$인 $(2,2,2)$차 식들은 affine space $W$를 이루고, 그 두 원소의 차는 $\x^2$, $\x\y$, $\y^2$에 각각 $(0,2,2)$차, $(1,1,2)$차, $(2,0,2)$차 식을 곱한 것들의 합이다. 이러한 차들의 공간을 $V$라 하자. $\ell$ 밖의 점 $q$에서 $\x$와 $\y$가 모두 $0$이 아니면, $\x\y$에 $(1,1,2)$차 식을 곱한 것만으로 $V\rightarrow\mathcal{O}_{P,q}/\mathfrak{m}_q^2$는 전사이다. 따라서 $q$에서 singular인 식은 $W$에서 codimension $4$이고, 이러한 $q$는 $3$차원 안에서 움직인다. $q$에서 $\x$와 $\y$ 가운데 하나만 $0$이면, $\y^2$이나 $\x^2$의 배수들의 image가 $3$차원이므로 $q$에서 singular인 식은 없거나 codimension이 $3$ 이상이고, 이러한 $q$는 $2$차원 안에서 움직인다. 그러므로 $W$의 일반적인 원소는 $\ell$ 밖에서 smooth이다. $\ell$ 위에서는 $z=\infty$를 포함한 모든 점에서 $(1+z)\x+z^2\y$가 $0$이 아니므로 $W$의 모든 원소가 smooth이다. 
:::

## 유일하지 않은 경우

[정리 7](#thm7){: data-lid="f4vnd" }의 가정은 필요하다. 가장 간단한 예는 앞에서 본 두 surface이다. 

::: 예시 10
$\mathbb{P}^2$와 $\mathbb{P}^1\times\mathbb{P}^1$은 서로 birational이지만 isomorphic하지 않은 minimal surface이다. $\mathbb{P}^2$ 위의 degree $d$ curve의 self-intersection number는 $d^2>0$이다. $\mathbb{P}^1\times\mathbb{P}^1$의 curve는 음이 아닌 정수 $a,b$에 대하여 $aH_1+bH_2$와 linearly equivalent하고 그 self-intersection number는 $2ab\geq0$이다. ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋예시 8](/ko/math/algebraic_varieties/riemann_roch_surfaces#ex8){: data-lid="4vmnx" }) 즉 두 surface는 self-intersection number가 음수인 curve를 갖지 않고, [명제 2](#prop2){: data-lid="31ye1" }에 의하여 minimal이다. 한편 $K^2$은 각각 $9$와 $8$이다. 
:::

다음 예에서는 $\mathbb{P}^2$나 $\mathbb{P}^1\times\mathbb{P}^1$과 같은 rational surface가 아니어도 같은 일이 일어난다는 것을 본다. 이 예의 두 minimal surface는 $K^2$과 $\rho$가 모두 같다. 

::: 예시 11
$B$를 genus가 $1$ 이상인 smooth projective curve라 하고 $X=B\times\mathbb{P}^1$이라 하자. $\pr_1$의 fiber를 $F$, $\pr_2$의 fiber를 $H$라 하면 $F^2=H^2=0$, $F\cdot H=1$이다. $X$의 점 $p$를 지나는 $F$와 $H$를 각각 $F_p$, $H_p$라 하고, $\pi:\widetilde{X}\rightarrow X$를 $p$의 blowup, $E$를 그 exceptional curve라 하자. $F_p\cong\mathbb{P}^1$이고 $\widetilde{F}_p^2=0-1=-1$이므로 $\widetilde{F}_p$는 $(-1)$-curve이다. 이를 contract하여 얻는 morphism을 $f:\widetilde{X}\rightarrow X'$이라 하자. 

{% diagram Math/Algebraic_Surfaces/Minimal_Surfaces-1.svg width="32.63em" alt="한 fiber 위의 점을 blowup하고 원래의 fiber를 contract하는 과정" %}

$\pr_1\circ\pi:\widetilde{X}\rightarrow B$는 $\widetilde{F}_p$를 한 점으로 보내므로 $f$를 지나고, 이로부터 morphism $X'\rightarrow B$를 얻는다. $\pi^\ast F_p=\widetilde{F}_p+E$이고 $f$가 $\widetilde{F}_p$를 contract하므로, $\pr_1(p)$ 위의 $X'\rightarrow B$의 fiber는 $f(E)$ 하나를 component로 갖는다. 다른 fiber는 $X$의 fiber와 같으므로, $X$와 $X'$의 모든 fiber는 irreducible이고 그 self-intersection number는 $0$이다. $B$의 genus가 $1$ 이상이므로 $\mathbb{P}^1$에서 $B$로의 morphism은 constant이고, 따라서 $X$나 $X'$에 포함된 $(-1)$-curve는 fiber에 포함되어야 한다. 그러나 fiber의 self-intersection number는 $0$이므로 $X$와 $X'$은 $(-1)$-curve를 갖지 않는 minimal surface이다. 

$X$와 $X'$은 isomorphic하지 않다. $\widetilde{H}_p^2=0-1=-1$이고 $\widetilde{H}_p\cdot\widetilde{F}_p=1-1=0$이므로, $X'$은 self-intersection number가 $-1$인 irreducible curve $f(\widetilde{H}_p)\cong B$를 포함한다. 반면 $X$ 위의 모든 irreducible curve $C$는 $C^2\geq0$을 만족한다. 이를 보이기 위해 $b=C\cdot F$라 하고 $\mathcal{L}=\mathcal{O}_X(C-bH)$라 하자. $\pr_1$의 각 fiber는 $\mathbb{P}^1$이고 $\mathcal{L}$은 그 위에서 degree가 $0$이므로 trivial이다. [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="gend3" }에 의하여 $(\pr_1)_\ast\mathcal{L}$은 $B$ 위의 line bundle이고 base change와 교환되므로, $\pr_1^\ast(\pr_1)_\ast\mathcal{L}\rightarrow\mathcal{L}$은 각 fiber에서 isomorphism이고 따라서 isomorphism이다. 즉 $a=\deg(\pr_1)_\ast\mathcal{L}$에 대하여 $C\equiv aF+bH$이다. $F$와 $H$는 self-intersection number가 $0$인 irreducible curve이므로 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="fi462" }에 의하여 $b=C\cdot F\geq0$, $a=C\cdot H\geq0$이고, $C^2=2ab\geq0$이다. 
:::

두 예에서는 모두 $K_X$가 nef가 아니다. [예시 11](#ex11){: data-lid="h0hl4" }에서 $F^2=0$이고 $F\cong\mathbb{P}^1$이므로 $K_X\cdot F=-2$이다. $K_X$가 nef가 아닌 minimal surface를 모두 찾고 이들 사이의 birational map을 이해하는 것은 곡면의 분류의 일부이다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.
