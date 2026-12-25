---
title: "Smooth variety의 Chow ring"
description: "Diagonal의 Gysin homomorphism으로 정의한 Chow ring의 곱을 두 closed subscheme의 교차 위의 class로 정교화하고, properly intersect하는 cycle의 곱이 Tor 공식으로 주어짐을 증명한다. 이로부터 moving lemma로 정의한 곱과의 일치, divisor와의 교차와의 일치를 얻고, morphism의 graph의 class를 계산한다."
excerpt: "Diagonal로 정의한 곱과 moving lemma로 정의한 곱의 일치, divisor와의 교차, graph의 class"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/chow_rings
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 17

published: false
---

$n$차원 smooth variety $X$에 대하여 $A^k(X)=A_{n-k}(X)$로 적자. [§Blowup의 Chow ring, ⁋정의 1](/ko/math/intersection_theory/chow_rings_of_blowups#def1){: data-lid="liniz" }의 곱 $\alpha\cdot\beta=\Delta_X^!(\alpha\times\beta)$는 $A^\ast(X)$에 $[X]$를 unit으로 갖는 commutative graded ring의 구조를 주고, 이는 $\varphi^!$과 $\varphi_\ast$에 대하여 projection formula를 만족한다. ([§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="hlzar" }) 이 ring을 $X$의 *Chow ring*이라 부른다. 한편 $X$가 quasi-projective일 때에는 두 cycle을 properly intersect하도록 움직인 뒤 교차의 각 component에 중복도를 주어 곱을 정의할 수도 있었다. ([\[대수다양체\] §교차곱](/ko/math/algebraic_varieties/intersection_product){: data-lid="vyt2s" }) 이번 글에서는 두 곱이 같다는 것을 보이고, 이로부터 실제 cycle로 곱을 계산하는 방법을 얻는다. 

## 교차 위의 class로서의 곱

Diagonal의 Gysin homomorphism은 refined Gysin homomorphism이므로, 두 cycle이 closed subscheme $V$와 $W$ 위에 놓여 있다면 그 곱도 $V\cap W$ 위의 class로 정해진다. 

::: 정의 1
$n$차원 smooth variety $X$의 closed subscheme $V,W$와 $\alpha\in A_k(V)$, $\beta\in A_m(W)$에 대하여 

$$\alpha\cdot\beta=\Delta_X^!(\alpha\times\beta)\in A_{k+m-n}(V\cap W)$$

로 정의한다. $V$와 $W$가 pure dimensional이면 $[V]\cdot[W]$를 간단히 $V\cdot W$로 적는다. 
:::

여기서 $\Delta_X^!$은 $V\times W\rightarrow X\times X$에 대한 refined Gysin homomorphism이고, $\Delta_X^{-1}(V\times W)=V\cap W$이다. Refined Gysin homomorphism은 proper pushforward와 교환하므로, 이 class의 $A_{k+m-n}(X)$에서의 image는 $\alpha$와 $\beta$의 image의 곱이다. 특히 $V\cap W=\emptyset$이면 곱은 $0$이다. $\alpha$와 $\beta$의 support가 어디에 놓여 있는지를 기억하는 것만으로도 얻는 결과가 있다. 가령 $\alpha_1,\ldots,\alpha_r\in A^\ast(X)$의 open subset $U_1,\ldots,U_r$로의 restriction이 각각 $0$이고 $X=\bigcup_tU_t$이면, localization sequence에 의하여 $\alpha_t$는 $X\setminus U_t$ 위의 class에서 오므로 $\alpha_1\cdots\alpha_r=0$이다. 

::: 명제 2
$n$차원 smooth variety $X$에 대하여 다음이 성립한다. 

1. Closed subscheme $V_1,V_2,V_3\subseteq X$와 $\alpha_t\in A_\ast(V_t)$에 대하여 $A_\ast(V_1\cap V_2)$에서 $\alpha_1\cdot\alpha_2=\alpha_2\cdot\alpha_1$이고, $A_\ast(V_1\cap V_2\cap V_3)$에서 $(\alpha_1\cdot\alpha_2)\cdot\alpha_3=\alpha_1\cdot(\alpha_2\cdot\alpha_3)$이다. 
2. $i:X_0\rightarrow X$가 regular embedding이면, closed subscheme $V\subseteq X$와 $\alpha\in A_\ast(V)$에 대하여 $A_\ast(X_0\cap V)$에서 $[X_0]\cdot\alpha=i^!\alpha$이다. 특히 $V$가 pure dimensional이면 [정의 1](#def1){: data-lid="6iluv" }의 $X_0\cdot V$는 $X_0\hookrightarrow X$와 $V\rightarrow X$의 intersection product와 같다. 
:::
::: 증명
1. [§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="tader" }의 첫째 결과의 증명은 refined Gysin homomorphism에 대해서도 그대로 성립한다. 즉 $(\alpha_1\cdot\alpha_2)\cdot\alpha_3$과 $\alpha_1\cdot(\alpha_2\cdot\alpha_3)$은 모두 $x\mapsto(x,x,x)$로 정의되는 regular embedding $X\rightarrow X\times X\times X$의 refined Gysin homomorphism을 $\alpha_1\times\alpha_2\times\alpha_3\in A_\ast(V_1\times V_2\times V_3)$에 적용한 것이다. 
2. $i\times\id_X:X_0\times X\rightarrow X\times X$는 regular embedding이고, [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="3xm6h" }의 둘째 결과에 의하여 $[X_0]\times\alpha=(i\times\id_X)^!([X]\times\alpha)$이다. 서로 다른 두 regular embedding의 refined Gysin homomorphism은 교환하므로 ([§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="04fkl" }) 

    $$[X_0]\cdot\alpha=\Delta_X^!(i\times\id_X)^!([X]\times\alpha)=(i\times\id_X)^!\Delta_X^!([X]\times\alpha)$$

    이다. $\Delta_X$는 $\pr_2$의 section이고 $[X]\times\alpha$는 $\alpha$의 $X\times V\rightarrow V$를 따른 pullback이므로, [§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="7mpff" }의 셋째 결과에 의하여 $A_\ast(V)$에서 $\Delta_X^!([X]\times\alpha)=\alpha$이다. 이 때 $V$는 $\Delta_X$를 통해 $X\times X$로 옮겨지고, $\Delta_X$를 따른 $i\times\id_X$의 base change는 $i$ 자신이다. 따라서 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="dp93y" }의 첫째 결과에 의하여 우변은 $i^!\alpha$이다. 
:::

둘째 결과에 $i_\ast$를 취하면 $\alpha\in A^\ast(X)$에 대하여 $i_\ast i^!\alpha=[X_0]\cdot\alpha$이다. 또 교차가 기대한 차원을 갖지 않는 경우의 곱도 normal cone으로 계산할 수 있다. 가령 $X_0$가 $X$의 smooth closed subvariety이면 $X_0\cdot X_0=c_d(N_{X_0/X})\cap[X_0]$이다. 여기서 $d$는 $X_0$의 codimension이다. 

## 두 정의의 일치

$X$의 두 pure dimensional closed subscheme $V,W$가 properly intersect한다는 것은 $V\cap W$의 모든 irreducible component $T$가 proper component인 것, 즉 $\dim T=\dim V+\dim W-n$인 것이다. ([§Intersection multiplicity, ⁋정의 6](/ko/math/intersection_theory/intersection_multiplicities#def6){: data-lid="svang" }) 이 경우에 $V\cdot W$는 cycle로 정해진다. 

::: 정리 3
Smooth variety $X$의 pure dimensional closed subscheme $V,W$가 properly intersect한다고 하자. 그럼 $V\cdot W$는 cycle 

$$V\cdot W=\sum_Ti_T(V,W)[T],\qquad i_T(V,W)=\sum_{l\geq0}(-1)^l\length\Tor_l^{\mathcal{O}_{X,T}}(\mathcal{O}_{V,T},\mathcal{O}_{W,T})$$

이다. 여기서 $T$는 $V\cap W$의 irreducible component들을 움직인다. 
:::
::: 증명
$k=\dim V$, $m=\dim W$라 하자. $V\cap W$가 공집합이면 양변은 $0$이다. 그렇지 않으면 $V\cap W$는 pure dimension $k+m-n$이므로 $A_{k+m-n}(V\cap W)$는 $[T]$들을 basis로 갖는 free abelian group이고, $V\cdot W$는 $\Delta_X$와 $V\times W$의 intersection product이다. 그 $[T]$의 계수는 [§Intersection multiplicity, ⁋정의 6](/ko/math/intersection_theory/intersection_multiplicities#def6){: data-lid="1gxpx" }의 $i_T(V,W)$이고, 이는 [§Intersection multiplicity, ⁋정리 7](/ko/math/intersection_theory/intersection_multiplicities#thm7){: data-lid="vrtq0" }에 의하여 위의 식으로 주어진다. 
:::

따라서 $i_T(V,W)$에 대한 [§Intersection multiplicity](/ko/math/intersection_theory/intersection_multiplicities){: data-lid="zcny5" }의 결과들을 그대로 사용할 수 있다. $T$의 generic point에서 $V$와 $W$가 Cohen–Macaulay이면 계수는 $\length\mathcal{O}_{V\cap W,T}$이고, $V,W$가 variety이며 $T$의 일반적인 점에서 transversal하게 만나면 계수는 $1$이다. 또 [명제 2](#prop2){: data-lid="qz9qf" }의 첫째 결과에서 cycle의 계수를 비교하면 다음을 얻는다. 

::: 따름정리 4
Smooth variety $X$의 subvariety $V_1,V_2,V_3$에 대하여 $V_1$과 $V_2$, $V_2$와 $V_3$이 각각 properly intersect하고, $V_1\cap V_2\cap V_3$의 모든 irreducible component의 차원이 $\dim V_1+\dim V_2+\dim V_3-2n$이라 하자. 그럼 $V_1\cap V_2\cap V_3$의 임의의 irreducible component $Z$에 대하여 

$$\sum_Ti_T(V_1,V_2)\cdot i_Z(T,V_3)=\sum_Si_S(V_2,V_3)\cdot i_Z(V_1,S)$$

이다. 여기서 $T$와 $S$는 각각 $Z$를 포함하는 $V_1\cap V_2$와 $V_2\cap V_3$의 irreducible component들을 움직인다. 
:::
::: 증명
$T\cap V_3$의 irreducible component의 차원은 $\dim T+\dim V_3-n=\sum_t\dim V_t-2n$ 이상이고, 이는 $V_1\cap V_2\cap V_3$의 차원과 같다. 따라서 $T$와 $V_3$, 마찬가지로 $V_1$과 $S$는 properly intersect한다. [정리 3](#thm3){: data-lid="3vsqe" }에 의하여 양변은 각각 $(V_1\cdot V_2)\cdot V_3$과 $V_1\cdot(V_2\cdot V_3)$에서의 $[Z]$의 계수이고, $V_1\cap V_2\cap V_3$이 pure dimensional이므로 [명제 2](#prop2){: data-lid="19i6d" }의 첫째 결과는 cycle의 등식이다. 
:::

이제 기존의 곱과 비교하자. [\[대수다양체\] §교차곱, §§Intersection Product의 정의](/ko/math/algebraic_varieties/intersection_product#intersection-product의-정의){: data-lid="1g7cb" }에서는 properly intersect하는 두 cycle $\alpha=\sum_sp_s[V_s]$, $\beta=\sum_tq_t[W_t]$에 대하여 

$$\alpha\odot\beta=\sum_{s,t}p_sq_t\sum_Ti_T(V_s,W_t)[T]\tag{1}$$

를 생각하고, 이것이 $\alpha$와 $\beta$의 rational equivalence class에만 의존한다는 것을 [\[대수다양체\] §교차곱, ⁋명제 6](/ko/math/algebraic_varieties/intersection_product#prop6){: data-lid="k9xn1" }에서 증명 없이 받아들였다. 그 글의 $i_T(V_s,W_t)$는 일반적으로 $\Tor$ 공식으로 주어지므로 [정리 3](#thm3){: data-lid="y1dgf" }의 계수와 같다. 여기서 $\alpha$와 $\beta$가 properly intersect한다는 것은 모든 $V_s$와 $W_t$가 그러하다는 뜻이고, $\odot$은 비교하는 동안에만 쓰는 기호이다. 

::: 정리 5
$X$를 smooth variety라 하자. 

1. $X$의 두 cycle $\alpha,\beta$가 properly intersect하면, 식 (1)의 cycle $\alpha\odot\beta$가 $A^\ast(X)$에서 정의하는 class는 $\alpha$와 $\beta$의 class의 곱 $\alpha\cdot\beta$이다. 특히 이는 $\alpha$와 $\beta$의 rational equivalence class에만 의존한다. 
2. $X$가 quasi-projective라 하자. 두 class를 properly intersect하는 cycle로 나타내고 식 (1)을 적용하여 정의한 $A^\ast(X)$의 곱은 [§Blowup의 Chow ring, ⁋정의 1](/ko/math/intersection_theory/chow_rings_of_blowups#def1){: data-lid="ludi7" }의 곱과 같다. 
:::
::: 증명
1. 양변은 $\alpha$와 $\beta$에 대하여 bilinear이므로 $\alpha=[V]$, $\beta=[W]$라 해도 되고, 이 때 주장은 [정리 3](#thm3){: data-lid="v3zce" }이다. $\alpha\cdot\beta$는 class들의 곱이므로 둘째 주장이 성립한다. 
2. [\[대수다양체\] §교차곱, ⁋보조정리 8](/ko/math/algebraic_varieties/intersection_product#lem8){: data-lid="9n1p8" }에 의하여 임의의 두 class는 properly intersect하는 cycle로 나타낼 수 있다. 첫째 결과에 의하여 그 곱은 cycle의 선택과 상관없이 $\alpha\cdot\beta$이다. 
:::

각 결과가 무엇에 의존하는지를 확인하자. 첫째 결과는 임의의 smooth variety에서 성립하고, 여기에는 moving lemma가 쓰이지 않는다. Refined Gysin homomorphism의 구성과 [정리 3](#thm3){: data-lid="aaufe" }의 증명에서 cycle을 움직인 적이 없기 때문이다. 따라서 [\[대수다양체\] §교차곱, ⁋명제 6](/ko/math/algebraic_varieties/intersection_product#prop6){: data-lid="wuzvt" }의 well-definedness는 위의 정리의 가정이 아니라 결론이고, symmetry와 associativity도 [§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="aukcp" }로부터 얻어진다. Moving lemma는 둘째 결과에서 properly intersect하는 cycle이 <em-ko>존재한다</em-ko>는 것에만 쓰이고, quasi-projective라는 가정도 여기에서만 필요하다. $X$가 quasi-projective가 아니면 식 (1)만으로는 모든 class의 곱을 정의할 수 있는지 알 수 없지만, $\alpha\cdot\beta$는 여전히 정의되고 properly intersect하는 cycle에 대해서는 식 (1)로 계산된다. 

한편 [\[대수다양체\] §교차곱, ⁋정의 1](/ko/math/algebraic_varieties/intersection_product#def1){: data-lid="98lc8" }은 length로 intersection multiplicity를 정의하였는데, 이는 $V$와 $W$가 그 점에서 Cohen–Macaulay이면 식 (1)의 계수와 일치하지만 일반적으로는 그렇지 않다. [§Intersection multiplicity, ⁋예시 5](/ko/math/intersection_theory/intersection_multiplicities#ex5){: data-lid="9cxyp" }의 두 평면의 합집합과 평면을 $\mathbb{P}^4$에서 closure를 취하여 생각하면, 이들의 class는 각각 $2[L_2]$와 $[L_2]$이므로 곱의 degree는 $2$이고, length $3$은 이 값을 주지 못한다. 

## Divisor와의 곱

$X$의 effective Cartier divisor $D$와의 교차는 이미 pseudo-divisor로 정의하였다. $D\hookrightarrow X$는 codimension $1$의 regular embedding이므로 [명제 2](#prop2){: data-lid="pe7lp" }로부터 이것이 Chow ring의 곱과 같다는 것을 바로 얻는다. 

::: 명제 6
$X$를 smooth variety라 하자. 

1. $X$의 effective Cartier divisor $D$와 $k$차원 subvariety $V$에 대하여, $A_{k-1}(D\cap V)$에서 [정의 1](#def1){: data-lid="okskm" }의 $D\cdot V$는 pseudo-divisor로서의 $D\cdot[V]$와 같다. 즉 $V\not\subseteq D$이면 이는 $V$의 effective Cartier divisor $D\cap V$의 fundamental cycle이고, $V\subseteq D$이면 $c_1(\mathcal{O}_X(D)\vert_V)\cap[V]$이다. 
2. $\mathcal{L}\mapsto c_1(\mathcal{L})\cap[X]$는 isomorphism $\Pic(X)\cong A^1(X)$를 정의하고, 임의의 divisor $D$와 $\alpha\in A^\ast(X)$에 대하여 $[D]\cdot\alpha=c_1(\mathcal{O}_X(D))\cap\alpha$이다. 
:::
::: 증명
1. [명제 2](#prop2){: data-lid="nkb4k" }의 둘째 결과에 의하여 $D\cdot V=i^![V]$이고, 이는 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="fuomf" }의 셋째 결과에 의하여 $D\cdot[V]$이다. 나머지는 이 class의 정의이다. 
2. $X$는 smooth이므로 그 local ring은 모두 UFD이고, $X$의 codimension $1$ subvariety는 모두 effective Cartier divisor이다. 따라서 $\Pic(X)$는 divisor들을 linear equivalence로 나눈 group과 isomorphic하다. ([\[스킴\] §인자와 선형계, ⁋명제 5](/ko/math/scheme_theory/divisors_and_linear_systems#prop5){: data-lid="0ofxh" }) $c_1(\mathcal{O}_X(D))\cap[X]=[D]$이므로 첫째 주장이 성립한다. 둘째 주장은 [§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="t92vw" }의 셋째 결과 $c_1(\mathcal{L})\cap\alpha=(c_1(\mathcal{L})\cap[X])\cdot\alpha$에 $\mathcal{L}=\mathcal{O}_X(D)$를 대입한 것이다. 
:::

$X$가 quasi-projective인 경우의 둘째 주장은 [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="qzedw" } 뒤에서 이미 보였다. 그 논증은 식 (1)의 곱을 사용하고, $\mathcal{L}$을 $V$를 포함하지 않는 divisor로 나타내기 위하여 ample line bundle을 필요로 하였다. 위의 증명에는 이러한 과정이 필요하지 않으므로, 그 곳에서 얻은 projective bundle의 Chow ring의 presentation도 임의의 smooth variety로 확장된다. 

::: 명제 7
Smooth variety $X$ 위의 rank $e\geq1$ vector bundle $\mathcal{E}$와 $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$, $\zeta=c_1(\mathcal{O}(1))$에 대하여, $t\mapsto\zeta$는 graded ring의 isomorphism 

$$A^\ast(X)[t]\Big/\Bigl(\sum_{l=0}^ec_l(\mathcal{E})t^{e-l}\Bigr)\cong A^\ast(\mathbb{P}(\mathcal{E}))$$

을 정의한다. 
:::
::: 증명
$\pi$는 flat이고 $\mathbb{P}(\mathcal{E})$는 smooth variety이므로 $\pi^\ast=\pi^!$이고 ([§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="mrq87" }), [§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="1f91a" }에 의하여 이는 ring homomorphism이며 $\zeta\cap-$와 $c_l(\pi^\ast\mathcal{E})\cap-$는 곱하기 $\zeta$와 $\pi^\ast c_l(\mathcal{E})$이므로, [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="4137x" }의 첫째 결과에 의하여 위의 homomorphism은 잘 정의된다. 관계식은 $t$에 대하여 monic이므로 좌변의 원소는 $\sum_{l=0}^{e-1}\alpha_lt^l$로 유일하게 쓰이고, 이는 $\sum_l\zeta^l\cdot\pi^\ast\alpha_l$로 옮겨진다. 따라서 [§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="ky50m" }에 의하여 위의 homomorphism은 isomorphism이다. 
:::

$X=\Spec\mathbb{K}$인 경우가 $A^\ast(\mathbb{P}^n)\cong\mathbb{Z}[h]/(h^{n+1})$이고, $h^{n-k}=[L_k]$이다. 따라서 $\mathbb{P}^n$의 $k$차원 subvariety $V$와 $m$차원 subvariety $W$가 $k+m\geq n$을 만족하면, 교차의 차원과 상관없이 $\deg(h^{k+m-n}\cdot V\cdot W)=\deg V\cdot\deg W$이다. 

곱을 정의하려면 $X$가 smooth라는 것이 필요하다. Smooth가 아니면 divisor와의 교차와 양립하는 곱이 정수 계수로 존재하지 않을 수 있다. 

::: 예시 8
Quadric cone $Q=\{\x_0\x_1=\x_2^2\}\subseteq\mathbb{P}^3$과 그 꼭짓점을 지나는 직선 $L=\{\x_0=\x_2=0\}$을 생각하자. $\x_0=0$으로 정의되는 $Q$의 effective Cartier divisor $H$는 $\x_0=\x_2^2=0$으로 정의되므로 $[H]=2[L]$이다. 이제 임의의 effective Cartier divisor $D$에 대하여 $[D]\cdot\alpha=c_1(\mathcal{O}_Q(D))\cap\alpha$를 만족하는 bilinear map $A_1(Q)\times A_1(Q)\rightarrow A_0(Q)$가 존재한다 하면, 

$$2\deg([L]\cdot[L])=\deg([H]\cdot[L])=\deg(c_1(\mathcal{O}(1))\cap[L])=1$$

이어야 하므로 모순이다. 즉 $[L]\cdot[L]$의 degree는 $1/2$이 될 수밖에 없다. $Q$의 diagonal은 꼭짓점에서 regular embedding이 아니므로 [정의 1](#def1){: data-lid="41kbh" }을 적용할 수 없다. 
:::

## Graph의 class

두 smooth variety의 곱의 Chow ring에서는 exterior product와 morphism의 graph가 기본적인 원소이다. 

::: 명제 9
Smooth variety $X,Y$에 대하여 다음이 성립한다. 

1. $\alpha,\alpha'\in A^\ast(X)$와 $\beta,\beta'\in A^\ast(Y)$에 대하여 $(\alpha\times\beta)\cdot(\alpha'\times\beta')=(\alpha\cdot\alpha')\times(\beta\cdot\beta')$이고, 특히 $\alpha\times\beta=\pr_1^\ast\alpha\cdot\pr_2^\ast\beta$이다. 따라서 exterior product는 graded ring homomorphism $A^\ast(X)\otimes A^\ast(Y)\rightarrow A^\ast(X\times Y)$를 정의하고, $Y=\mathbb{P}^m$이면 이는 isomorphism이다. 
2. Morphism $\varphi:X\rightarrow Y$의 graph $\Gamma_\varphi\subseteq X\times Y$에 대하여 $[\Gamma_\varphi]=(\varphi\times\id_Y)^![\Delta_Y]\in A^{\dim Y}(X\times Y)$이다. 여기서 $[\Delta_Y]$는 $Y\times Y$의 diagonal의 class이다. 
:::
::: 증명
1. $X\times X\times Y\times Y$의 둘째와 셋째 factor를 바꾸면 $\Delta_X\times\Delta_Y$는 $\Delta_{X\times Y}$가 되고, $\alpha\times\alpha'\times\beta\times\beta'$은 $\alpha\times\beta\times\alpha'\times\beta'$으로 옮겨진다. 따라서 첫째 식은 [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="31cgv" }의 둘째 결과이고, 둘째 식은 첫째 식을 $(\alpha\times[Y])\cdot([X]\times\beta)$에 적용한 것이다. $Y=\mathbb{P}^m$이면 $\pr_1:X\times\mathbb{P}^m\rightarrow X$는 trivial vector bundle의 projective bundle이고 $\zeta=\pr_2^\ast h$이므로, [명제 7](#prop7){: data-lid="g1fng" }에 의하여 $A^\ast(X\times\mathbb{P}^m)\cong A^\ast(X)[t]/(t^{m+1})\cong A^\ast(X)\otimes A^\ast(\mathbb{P}^m)$이다. 
2. $\Delta_Y$를 따른 $\varphi\times\id_Y$의 base change는 $\varphi$이고, 그 projection $X\rightarrow X\times Y$는 $\Gamma_\varphi$의 embedding $(\id_X,\varphi)$이다. $\varphi\times\id_Y$와 $\varphi$는 같은 codimension의 lci morphism이므로 [§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="8tot7" }의 첫째와 셋째 결과에 의하여 

    $$(\varphi\times\id_Y)^!\Delta_{Y\ast}[Y]=(\id_X,\varphi)_\ast(\varphi\times\id_Y)^![Y]=(\id_X,\varphi)_\ast[X]=[\Gamma_\varphi]$$

    이다. 
:::

::: 예시 10
$X=\mathbb{P}^n$이라 하고 $\mathbb{P}^n\times\mathbb{P}^n$의 class를 $h^s\times h^t$들로 나타내자. $[\Delta]=\sum_{s=0}^nc_s(h^s\times h^{n-s})$이라 하면 projection formula에 의하여 

$$c_s=\deg\bigl([\Delta]\cdot(h^{n-s}\times h^s)\bigr)=\deg\Delta_{\mathbb{P}^n}^!(h^{n-s}\times h^s)=\deg h^n=1$$

이므로 

$$[\Delta]=\sum_{s=0}^nh^s\times h^{n-s}$$

이다. 이제 같은 degree $a\geq1$의 공통된 zero가 없는 homogeneous polynomial $f_0,\ldots,f_n$으로 주어지는 $\varphi:\mathbb{P}^n\rightarrow\mathbb{P}^n$을 생각하자. $\varphi^!h=ah$이므로 [명제 9](#prop9){: data-lid="yghoo" }에 의하여 $[\Gamma_\varphi]=\sum_sa^s(h^s\times h^{n-s})$이고, $\varphi$의 fixed point의 수는 중복도까지 고려하여 

$$\deg([\Gamma_\varphi]\cdot[\Delta])=\sum_{s=0}^na^s=1+a+\cdots+a^n$$

이다. 좌변의 degree는 fixed point가 무한히 많을 때에도 정의되며, 가령 $\varphi=\id$이면 이 값은 $\deg([\Delta]\cdot[\Delta])=n+1$이다. 

$a\geq2$이고 $\operatorname{char}\mathbb{K}$가 $a-1$을 나누지 않을 때 $\varphi([x_0:\cdots:x_n])=[x_0^a:\cdots:x_n^a]$로 이를 확인하자. Fixed point의 homogeneous coordinate은 상수배를 통해 $x_t^a=x_t$를 만족하도록 잡을 수 있고, 이러한 선택은 $1$의 $a-1$제곱근을 곱하는 것을 제외하고 유일하다. $x_t^a=x_t$의 해는 $a$개이므로 fixed point는 모두 $(a^{n+1}-1)/(a-1)$개이고, 이는 $1+a+\cdots+a^n$과 같다. 실제로 각 fixed point에서의 중복도는 $1$이다. Homogeneous coordinate의 순서를 바꾸어 fixed point에서 $x_0\neq0$이라 하면, affine open subset $\{\x_0\neq0\}$에서 $\varphi$는 $y_t\mapsto y_t^a$이고 fixed point에서 $\dd{\varphi}$는 $ay_t^{a-1}\in\{0,a\}$를 성분으로 갖는 대각행렬이므로 $1-\dd{\varphi}$는 invertible이다. 따라서 $\Gamma_\varphi$와 $\Delta$는 transversal하게 만난다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
