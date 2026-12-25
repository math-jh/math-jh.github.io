---
title: "Refined Gysin homomorphism의 성질"
description: "Regular embedding의 refined Gysin homomorphism이 proper pushforward, flat pullback, Chern class와 교환함을 증명하고, 이로부터 서로 다른 두 Gysin homomorphism의 교환성을 얻는다. Deformation to the normal cone을 이용하여 regular embedding의 합성에 대한 functoriality를 증명하고, exterior product와 여러 divisor의 교차에 적용한다."
excerpt: "Proper pushforward, flat pullback, Chern class와의 교환, 교환성과 functoriality"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/refined_gysin_homomorphisms
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 11

published: false
---

Codimension $d$의 regular embedding $i:X\rightarrow Y$와 morphism $Y'\rightarrow Y$에 대하여, 앞 글의 intersection product $X\cdot V$는 subvariety $V\subseteq Y'$마다 정의되었다. 이를 선형으로 확장한 refined Gysin homomorphism $i^!$이 다른 연산들과 교환한다면, $X\cdot V$를 계산할 때 $V$를 blowup으로 바꾸거나 여러 조건을 하나씩 차례로 부과할 수 있다. 이번 글에서는 이러한 성질들을 증명한다. 

## Proper pushforward와 flat pullback

Codimension $d$의 regular embedding $i:X\rightarrow Y$를 고정하고 $N=N_{X/Y}$라 하자. 다음의 두 square 

{% diagram Math/Intersection_Theory/Refined_Gysin_Homomorphisms-1.svg width="8.56em" alt="refined Gysin homomorphism의 base change" %}

가 모두 cartesian이라 하자. [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋정의 3](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#def3){: data-lid="jv9xq" }에서 우리는 다음의 homomorphism 

$$i^!:A_k(Y')\overset{\sigma}{\rightarrow}A_k(C_{X'/Y'})\overset{\kappa_\ast}{\rightarrow}A_k(g^\ast N)\overset{0_{g^\ast N}^!}{\rightarrow}A_{k-d}(X')$$

을 정의하였다. 여기서 $\sigma$는 $X'\hookrightarrow Y'$의 specialization이고 ([§Normal cone으로의 deformation, ⁋정의 4](/ko/math/intersection_theory/deformation_to_the_normal_cone#def4){: data-lid="bsydv" }) $\kappa:C_{X'/Y'}\rightarrow g^\ast N$은 closed embedding이다. 이를 *refined Gysin homomorphism*이라 부르자. $Y'$이 pure dimension $k$이면 $i^![Y']$은 [§Regular embedding의 intersection product, ⁋정의 1](/ko/math/intersection_theory/intersection_products#def1){: data-lid="wywvy" }의 $X\cdot Y'$이다. 위의 diagram에서 $i^!$은 $\varphi\circ\psi:Y''\rightarrow Y$에 대해서도 정의되므로 $A_k(Y'')$에도 작용한다. 이 때의 homomorphism $A_k(Y'')\rightarrow A_{k-d}(X'')$도 같은 기호 $i^!$로 적는다. 위에서 인용한 글은 $\mathbb{C}$ 위에서 서술되어 있으나, 이 글에서 인용하는 정의와 증명은 임의의 $\mathbb{K}$ 위에서 그대로 성립한다. 

::: 정리 1
위의 상황에서 다음이 성립한다. 

1. $\psi$가 proper이면 임의의 $\alpha\in A_k(Y'')$에 대하여 $A_{k-d}(X')$에서 $i^!\psi_\ast\alpha=\psi'_\ast i^!\alpha$이다. 
2. $\psi$가 relative dimension $n$의 flat morphism이면 임의의 $\alpha\in A_k(Y')$에 대하여 $A_{k+n-d}(X'')$에서 $i^!\psi^\ast\alpha=\psi'^\ast i^!\alpha$이다. 
3. $Y'$ 위의 vector bundle $\mathcal{F}$와 $\alpha\in A_k(Y')$에 대하여 $A_{k-d-m}(X')$에서 $i^!(c_m(\mathcal{F})\cap\alpha)=c_m(\mathcal{F}\vert_{X'})\cap i^!\alpha$이다. 
:::
::: 증명
$X''\hookrightarrow Y''$의 specialization을 $\sigma''$이라 하고, $\kappa'':C_{X''/Y''}\rightarrow\psi'^\ast g^\ast N$을 closed embedding이라 하자. $\psi$가 유도하는 morphism을 $\psi_C:C_{X''/Y''}\rightarrow C_{X'/Y'}$이라 하고, projection $\psi'^\ast g^\ast N\rightarrow g^\ast N$을 $\psi_N$이라 하면 $\kappa\circ\psi_C=\psi_N\circ\kappa''$이다. 

1. [§Normal cone으로의 deformation, ⁋명제 6](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop6){: data-lid="fizsa" }과 [§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="ea1i9" }의 첫째 결과에 의하여 

    $$i^!\psi_\ast\alpha=0_{g^\ast N}^!\kappa_\ast\psi_{C\ast}\sigma''\alpha=0_{g^\ast N}^!\psi_{N\ast}\kappa''_\ast\sigma''\alpha=\psi'_\ast0_{\psi'^\ast g^\ast N}^!\kappa''_\ast\sigma''\alpha=\psi'_\ast i^!\alpha$$

    이다. 
2. $\psi$가 flat이므로 $C_{X''/Y''}=C_{X'/Y'}\times_{X'}X''$이고 ([§Normal cone으로의 deformation, ⁋명제 3](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop3){: data-lid="haavb" }), 따라서 $\kappa''$은 $\psi_N$을 따른 $\kappa$의 base change이다. [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="9n7s0" }에 의하여 $\psi_N^\ast\kappa_\ast=\kappa''_\ast\psi_C^\ast$이므로, 첫째 결과에서 인용한 두 명제의 flat pullback에 대한 부분으로부터 

    $$i^!\psi^\ast\alpha=0_{\psi'^\ast g^\ast N}^!\kappa''_\ast\psi_C^\ast\sigma\alpha=0_{\psi'^\ast g^\ast N}^!\psi_N^\ast\kappa_\ast\sigma\alpha=\psi'^\ast i^!\alpha$$

    를 얻는다. 
3. $p:g^\ast N\rightarrow X'$을 projection이라 하면 [§Normal cone으로의 deformation, ⁋명제 6](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop6){: data-lid="qu5s6" }의 셋째 결과에 의하여 $\sigma(c_m(\mathcal{F})\cap\alpha)=c_m(\kappa^\ast p^\ast\mathcal{F}\vert_{X'})\cap\sigma\alpha$이다. 여기에 projection formula를 적용하면 $\kappa_\ast\sigma(c_m(\mathcal{F})\cap\alpha)=c_m(p^\ast\mathcal{F}\vert_{X'})\cap\kappa_\ast\sigma\alpha$이고, 주장은 [§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="24qu9" }의 둘째 결과로부터 얻어진다. 
:::

첫째 결과에 의하여 $i^![V]$를 계산할 때 $V$를 $V$ 위로 proper이고 birational인 variety $\widetilde{V}$로 바꿀 수 있다. 특히 $V\not\subseteq X'$이면 $\widetilde{V}=\Bl_{V\cap X'}V$를 택하여 $X$의 preimage가 effective Cartier divisor인 경우로 옮길 수 있다. 둘째 결과를 open embedding에 적용하면 $i^!$은 open subset으로의 restriction과 교환한다. 

다음으로 특수한 $i$에 대하여 $i^!$이 앞서 정의한 연산들과 일치함을 확인하자. 

::: 명제 2
위의 상황에서 다음이 성립한다. 

1. $i':X'\rightarrow Y'$이 codimension $d$의 regular embedding이면 임의의 $\psi:Y''\rightarrow Y'$과 $\alpha\in A_k(Y'')$에 대하여 $i^!\alpha=i'^!\alpha$이다. 특히 $Y'$이 pure dimensional이면 $i^![Y']=[X']$이다. 
2. $X'=Y'$이면 임의의 $\alpha\in A_k(Y')$에 대하여 $i^!\alpha=c_d(g^\ast N)\cap\alpha$이다. 특히 $\beta\in A_k(X)$에 대하여 $i^!i_\ast\beta=c_d(N)\cap\beta$이다. 
3. $d=1$이면 $i^!\alpha$는 effective Cartier divisor $X$가 정의하는 pseudo-divisor에 대하여 $\varphi^\ast X\cdot\alpha$와 같다. 
4. Rank $e$ vector bundle $E\rightarrow X$의 zero section $0_E:X\rightarrow E$는 codimension $e$의 regular embedding이고, $0_E^!:A_k(E)\rightarrow A_{k-e}(X)$는 [§사영다발과 벡터다발의 Chow group, ⁋정의 7](/ko/math/intersection_theory/projective_bundles#def7){: data-lid="qa4nl" }의 Gysin map과 같다. 
:::
::: 증명
1. $X$와 $X'$의 ideal sheaf를 $\mathcal{I}$, $\mathcal{I}'$이라 하면 $g^\ast(\mathcal{I}/\mathcal{I}^2)\rightarrow\mathcal{I}'/\mathcal{I}'^2$은 rank가 모두 $d$인 locally free sheaf 사이의 surjection이므로 isomorphism이다. 즉 $N_{X'/Y'}=g^\ast N$이고, 두 bundle이 정의하는 $C_{X''/Y''}$의 closed embedding도 같으므로 $i^!\alpha=i'^!\alpha$이다. $Y'$이 pure dimensional이면 [§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="i18g2" }에 의하여 $i'^![Y']=[X']$이다. 
2. $X'=Y'$이면 $C_{X'/Y'}=X'$이고 $\sigma$는 identity이며 $\kappa$는 $g^\ast N$의 zero section이다. 따라서 $i^!\alpha=0_{g^\ast N}^!0_{g^\ast N\ast}\alpha=c_d(g^\ast N)\cap\alpha$이다. ([§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="knuy2" }) $\beta\in A_k(X)$에 대해서는 [정리 1](#thm1){: data-lid="edeib" }을 $\psi=i:X\rightarrow Y$에 적용하면 된다. 이 때 $X\times_YX=X$이다. 
3. 양변이 선형이므로 $\alpha=[V]$라 해도 되고, 이 경우는 [§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="7vjd4" }의 넷째 결과이다. 
4. $E$의 fiber의 coordinate들은 regular sequence이고 zero section의 ideal을 생성한다. $p:E\rightarrow X$를 projection이라 하면 $p^\ast$는 isomorphism이므로 $\alpha=p^\ast[B]=[p^{-1}(B)]$에 대하여 $0_E^!\alpha=[B]$임을 보이면 된다. $B\hookrightarrow p^{-1}(B)$는 codimension $e$의 regular embedding이므로 이는 첫째 결과이다. 
:::

첫째와 둘째 결과는 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 4](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop4){: data-lid="4rbsq" }의 두 결과를 일반화한 것이다. 첫째 결과에서 codimension이 같다는 가정은 필요하다. $i'$이 codimension $d'<d$의 regular embedding이면 excess bundle $g^\ast N/N_{X'/Y'}$이 $0$이 아니고, [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 5](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop5){: data-lid="2egvg" }에 의하여 

$$i^!\alpha=c_{d-d'}(g^\ast N/N_{X'/Y'})\cap i'^!\alpha\tag{1}$$

이다. 그 증명에 사용되는 두 사실은 vector bundle의 projection을 따른 flat pullback이 isomorphism이라는 것과 regular section의 zero scheme이 top Chern class를 준다는 것으로, 이들은 각각 [§사영다발과 벡터다발의 Chow group, ⁋정리 6](/ko/math/intersection_theory/projective_bundles#thm6){: data-lid="llk8o" }과 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="atuv5" }의 둘째 결과이다. 식 (1)에 의하여 $i^!$은 $i'$만으로 정해지지 않는다. 

[정리 1](#thm1){: data-lid="vxcsf" }을 vector bundle의 section에 적용하면 top Chern class를 zero scheme 위의 class로 나타낼 수 있다. 

::: 명제 3
Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$와 그 total space $E$, $\mathcal{E}$의 section $s:X\rightarrow E$를 생각하고 zero scheme의 embedding을 $j:Z(s)\rightarrow X$라 하자. $Z(s)$는 $0_E:X\rightarrow E$의 $s$를 따른 preimage이므로 $0_E^!:A_k(X)\rightarrow A_{k-e}(Z(s))$가 정의된다. 그럼 임의의 $\alpha\in A_k(X)$에 대하여 

$$j_\ast0_E^!\alpha=c_e(\mathcal{E})\cap\alpha$$

이고, $X$가 pure dimensional이고 $s$가 regular section이면 $0_E^![X]=[Z(s)]$이다. 
:::
::: 증명
Zero section $0_E(X)$를 $X$와 identify하면, closed embedding $s:X\rightarrow E$가 $s^{-1}(0_E(X))=Z(s)\rightarrow0_E(X)=X$에 유도하는 morphism은 $j$이다. 따라서 [정리 1](#thm1){: data-lid="iiv8j" }의 첫째 결과를 $\psi=s$에 적용하면 $0_E^!s_\ast\alpha=j_\ast0_E^!\alpha$이다. 여기서 좌변은 [명제 2](#prop2){: data-lid="tabj4" }에 의하여 zero section의 Gysin map이므로 $c_e(\mathcal{E})\cap\alpha$이다. ([§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="hrwtq" }) $s$가 regular section이면 $j$는 codimension $e$의 regular embedding이므로 나머지 주장은 [명제 2](#prop2){: data-lid="bumdj" }의 첫째 결과이다. 
:::

$0_E^!\alpha$를 [\[그로모프-위튼 이론\] §Refined Gysin morphism](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes){: data-lid="zryey" }에서는 $0_{V,s}^!\alpha$로 적었다. 이는 $c_e(\mathcal{E})\cap\alpha$가 $Z(s)$ 위의 class에서 온다는 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="e44xt" }에서 그 class를 선택 없이 지정한 것이다. 

## 교환성과 functoriality

Regular embedding $i:X\rightarrow Y$와 $j:S\rightarrow T$, 그리고 두 morphism $Y'\rightarrow Y$, $Y'\rightarrow T$에 대하여 $X'=X\times_YY'$, $S'=S\times_TY'$이라 하자. [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 7](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop7){: data-lid="8y117" }의 둘째 결과에 의하여, 임의의 $\alpha\in A_k(Y')$에 대하여 

$$j^!i^!\alpha=i^!j^!\alpha\tag{2}$$

가 $X'\cap S'$ 위에서 성립한다. 그 증명은 blowup을 통해 $X'$과 $S'$이 모두 $Y'$의 effective Cartier divisor이거나 $Y'$ 전체인 경우로 옮긴 뒤 식 (1)을 적용하는 것이다. 여기에 사용되는 proper pushforward 및 Chern class와의 교환은 [정리 1](#thm1){: data-lid="5dfzc" }이고, 두 Cartier divisor와의 교차의 교환은 [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="049kn" }이다. 

이제 regular embedding의 합성을 생각하자. 다음의 두 square 

{% diagram Math/Intersection_Theory/Refined_Gysin_Homomorphisms-2.svg width="13.46em" alt="두 regular embedding의 합성" %}

가 cartesian이고 $i$, $j$가 각각 codimension $d$, $e$의 regular embedding이라 하자. $\alpha\in A_k(Z')$에 대하여 $j\circ i$로 한 번에 교차한 $(ji)^!\alpha$와, 먼저 $j$로 교차하고 그 결과를 $i$로 교차한 $i^!j^!\alpha$는 모두 $X'$ 위의 $k-d-e$차원 class이다. 이들을 비교하기 위하여 $j$의 deformation space를 사용한다. 

Noetherian scheme의 closed subscheme의 ideal이 한 점의 local ring에서 regular sequence로 생성되면, 같은 원소들이 그 점의 어떤 affine open neighborhood에서 regular sequence이고 ideal을 생성한다. 이는 유한히 많은 finitely generated module의 stalk이 $0$이라는 조건이기 때문이다. 따라서 regular embedding인지는 각 점의 local ring에서 확인하면 된다. 

::: 보조정리 4
$i:X\rightarrow Y$와 $j:Y\rightarrow Z$를 각각 codimension $d$, $e$의 regular embedding이라 하자. 

1. $j\circ i$는 codimension $d+e$의 regular embedding이다. 
2. $j$의 deformation space를 $M$이라 하면 $Y\times\mathbb{A}^1\rightarrow M$은 codimension $e$의 regular embedding이다. 
3. Morphism $Z'\rightarrow Z$에 대하여 $Y'=Y\times_ZZ'$이라 하고, $Y'\hookrightarrow Z'$의 deformation space를 $M'$, 유도된 morphism을 $F:M'\rightarrow M$이라 하면 $F^{-1}(Y\times\mathbb{A}^1)=Y'\times\mathbb{A}^1$이다. 
:::
::: 증명
1. $X$의 점에서의 $Z$의 local ring $A$에서 $Y$의 ideal이 regular sequence $a_1,\ldots,a_e$로 생성되고, $A/(a_1,\ldots,a_e)$에서 $X$의 ideal이 regular sequence $\overline{b}_1,\ldots,\overline{b}_d$로 생성된다 하자. $\overline{b}_l$의 lift를 $b_l$이라 하면 $a_1,\ldots,a_e,b_1,\ldots,b_d$는 regular sequence이고 $X$의 ideal을 생성한다. 
2. $Z=\Spec A$이고 $Y$의 ideal $I$가 regular sequence $a_1,\ldots,a_e$로 생성된다 하자. [§Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="o0zgn" }에 의하여 $M$의 coordinate ring은 $R=\bigoplus_nI^nt^{-n}$이고, $Y\times\mathbb{A}^1$의 ideal은 $n>0$인 성분 $I^nt^{-n}$과 $n\leq0$인 성분의 부분 $It^{-n}$의 합이다. $n>0$이면 $I^nt^{-n}=(It^{-1})^n$이고 $n\leq0$이면 $It^{-n}=(It^{-1})t^{1-n}$이므로, 이 ideal은 $It^{-1}$로 생성된다. 따라서 $u_l=a_lt^{-1}$이라 하면 이는 $u_1,\ldots,u_e$로 생성된다. 

    $Y\times\mathbb{A}^1$의 점 $x$에서 $u_1,\ldots,u_e$가 regular sequence임을 보이자. $x$에서 $t\neq0$이면 $R[t^{-1}]=A[t,t^{-1}]$은 flat $A$-algebra이고 $u_l$은 $a_l$에 unit을 곱한 것이므로 주장이 성립한다. $x$에서 $t=0$이라 하자. $t$는 $R\subseteq A[t,t^{-1}]$의 non-zerodivisor이고, $R/tR=\bigoplus_nI^n/I^{n+1}$은 [§Cone과 Segre class, ⁋보조정리 6](/ko/math/intersection_theory/cones_and_segre_classes#lem6){: data-lid="v7vfu" }에 의하여 $u_1,\ldots,u_e$의 image를 변수로 갖는 $A/I$ 위의 polynomial ring이다. 따라서 $x$에서의 local ring에서 $t,u_1,\ldots,u_e$는 maximal ideal에 속하는 원소들의 regular sequence이고, [\[가환대수학\] §코쥴 복합체, ⁋따름정리 10](/ko/math/commutative_algebra/koszul_complex#cor10){: data-lid="yx3h3" }에 의하여 $u_1,\ldots,u_e,t$ 또한 그러하다. 
3. $Z=\Spec A$, $Z'=\Spec A'$이라 하면 둘째 결과의 계산에 의하여 $Y\times\mathbb{A}^1$의 ideal은 $It^{-1}$로, $Y'\times\mathbb{A}^1$의 ideal은 $(IA')t^{-1}$로 생성되고, 뒤의 것은 앞의 것이 $M'$의 coordinate ring에서 생성하는 ideal이다. 이 계산은 $I$가 regular sequence로 생성되지 않아도 성립한다. 
:::

::: 정리 5 (Functoriality)
위의 상황에서 임의의 $\alpha\in A_k(Z')$에 대하여 $A_{k-d-e}(X')$에서 $(j\circ i)^!\alpha=i^!(j^!\alpha)$이다. 
:::
::: 증명
먼저 $j$가 rank $e$ vector bundle $E\rightarrow Y$의 zero section $0_E:Y\rightarrow E$이고, 주어진 morphism $h:Y'\rightarrow Y$에 대하여 $Z'=E'=E\times_YY'$인 경우를 보이자. $p':E'\rightarrow Y'$을 projection이라 하면 $p'^\ast$는 isomorphism이므로 $\alpha=p'^\ast\gamma$라 할 수 있고, [명제 2](#prop2){: data-lid="3jzl9" }의 첫째와 넷째 결과에 의하여 $0_E^!\alpha=0_{E'}^!\alpha=\gamma$이다. 따라서 $(0_E\circ i)^!p'^\ast\gamma=i^!\gamma$임을 보이면 된다. 양변은 모두 closed embedding을 따른 pushforward와 교환하므로 $Y'$이 variety이고 $\gamma=[Y']$이라 해도 된다. 이 때 $p'^\ast\gamma=[E']$이다. 

$Y'$에서의 $X'$의 ideal sheaf를 $\mathcal{J}$, $E'$의 sheaf of sections의 dual을 $\mathcal{G}$라 하면 $E'=\rSpec\Sym(\mathcal{G})$이고, $E'$에서의 $X'$의 ideal은 $\mathcal{J}$와 $\mathcal{G}$로 생성된다. 그 $n$제곱은 $\bigoplus_m\mathcal{J}^{n-m}\Sym^m(\mathcal{G})$이고, 여기서 $m\geq n$이면 $\mathcal{J}^{n-m}$은 structure sheaf이다. 따라서 이들의 연속한 quotient를 모두 더하면 

$$C_{X'/E'}=\rSpec\Bigl(\bigoplus_{n\geq0}\bigoplus_{m\leq n}(\mathcal{J}^{n-m}/\mathcal{J}^{n-m+1})\otimes\Sym^m(\mathcal{G}\vert_{X'})\Bigr)=C_{X'/Y'}\times_{X'}E'\vert_{X'}$$

이다. 같은 계산을 $X\subseteq Y\subseteq E$에 적용하면 $N_{X/E}=N_{X/Y}\oplus E\vert_X$이고, $C_{X'/E'}$의 $g^\ast N_{X/Y}\oplus E'\vert_{X'}$으로의 embedding은 $C_{X'/Y'}\hookrightarrow g^\ast N_{X/Y}$와 $E'\vert_{X'}$의 identity의 곱이다. 여기서 $g:X'\rightarrow X$는 $h$의 restriction이다. $r:g^\ast N_{X/Y}\oplus E'\vert_{X'}\rightarrow g^\ast N_{X/Y}$와 $p:g^\ast N_{X/Y}\rightarrow X'$을 projection이라 하면 $[C_{X'/E'}]=r^\ast[C_{X'/Y'}]$이므로, 정의에 의하여 

$$(p\circ r)^\ast(0_E\circ i)^![E']=[C_{X'/E'}]=r^\ast[C_{X'/Y'}]=r^\ast p^\ast i^![Y']$$

이다. $(p\circ r)^\ast$는 isomorphism이므로 $(0_E\circ i)^![E']=i^![Y']$이다. 

이제 일반적인 경우를 보이자. [정리 1](#thm1){: data-lid="ccnwt" }에 의하여 양변은 모두 proper pushforward와 교환하므로 $Z'$이 $k$차원 variety이고 $\alpha=[Z']$이라 해도 된다. $j$의 deformation space를 $M$, $Y'\hookrightarrow Z'$의 deformation space를 $M'$이라 하고, $X\times\mathbb{A}^1\rightarrow Y\times\mathbb{A}^1\rightarrow M$의 합성을 $l$이라 하자. [보조정리 4](#lem4){: data-lid="oac7p" }에 의하여 $l$은 codimension $d+e$의 regular embedding이고 $l$의 $F:M'\rightarrow M$을 따른 base change는 $X'\times\mathbb{A}^1\rightarrow M'$이다. Closed point $t\in\mathbb{A}^1$에 대하여 $\iota_t:\{t\}\rightarrow\mathbb{A}^1$을 embedding이라 하면, 다음의 square들은 모두 cartesian이다. 

{% diagram Math/Intersection_Theory/Refined_Gysin_Homomorphisms-3.svg width="17.16em" alt="deformation space와 그 fiber의 cartesian diagram" %}

$M'$은 $k+1$차원 variety이고 $M'_t$는 그 effective Cartier divisor이므로 [명제 2](#prop2){: data-lid="q5sly" }에 의하여 $\iota_t^![M']=[M'_t]$이다. 따라서 식 (2)로부터 

$$\iota_t^!l^![M']=l^!\iota_t^![M']=l^![M'_t]\in A_{k-d-e}(X')\tag{3}$$

을 얻는다. 

식 (3)의 좌변은 $t$에 의존하지 않는다. 실제로 projection $\pr_1:X'\times\mathbb{A}^1\rightarrow X'$에 대하여 $\pr_1^\ast$는 isomorphism이므로 $l^![M']=\pr_1^\ast\gamma$인 $\gamma\in A_{k-d-e}(X')$이 존재한다. $\iota_t^!$은 $X'\times\mathbb{A}^1$의 effective Cartier divisor $X'\times\{t\}$와의 교차이고, subvariety $B\subseteq X'$에 대하여 $\iota_t^![B\times\mathbb{A}^1]=[B]$이므로 $\iota_t^!\pr_1^\ast\gamma=\gamma$이다. 

식 (3)의 우변을 $t=1$과 $t=0$에서 계산하자. $l$을 $M_t\hookrightarrow M$을 따라 base change한 것을 $l_t:X\rightarrow M_t$라 하자. $l_1$은 $j\circ i:X\rightarrow Z$이고, $l_0$은 $E=N_{Y/Z}$의 zero section에 대하여 $0_E\circ i:X\rightarrow E$이다. ([§Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="l9a4y" }) 이들은 모두 codimension $d+e$의 regular embedding이므로 [명제 2](#prop2){: data-lid="1uem1" }에 의하여 $M'_t$ 위의 class에 대하여 $l^!=l_t^!$이다. $M'_1=Z'$이므로 $t=1$에서 식 (3)의 우변은 $(j\circ i)^![Z']$이다. 한편 $M'_0=C_{Y'/Z'}$이고 $M'_0\rightarrow M_0=E$는 closed embedding $\kappa:C_{Y'/Z'}\rightarrow E'=h^\ast N_{Y/Z}$를 거친다. $X$의 $C_{Y'/Z'}$과 $E'$에서의 preimage는 모두 $X'$이므로 [정리 1](#thm1){: data-lid="hi92a" }과 앞에서 보인 경우에 의하여 

$$(0_E\circ i)^![C_{Y'/Z'}]=(0_E\circ i)^!\kappa_\ast[C_{Y'/Z'}]=i^!0_{E'}^!\kappa_\ast[C_{Y'/Z'}]=i^!j^![Z']$$

이다. 마지막 등식은 $j^!$의 정의이다. 두 값이 같으므로 주장을 얻는다. 
:::

이 증명에서 $Z'$이 $Y'$의 근방에서 갖는 복잡한 모양은 $t=0$에서 bundle $E'$ 안의 cone으로 바뀌고, 식 (2)는 이 과정에서 $X$와의 교차가 변하지 않는다는 것을 보장한다. 

## 곱과 여러 divisor의 교차

Functoriality를 사용하면 두 regular embedding의 곱을 따른 교차를 한 factor씩의 교차로 나눌 수 있다. 

::: 명제 6
Regular embedding $i_1:X_1\rightarrow Y_1$, $i_2:X_2\rightarrow Y_2$에 대하여 $i_1\times i_2:X_1\times X_2\rightarrow Y_1\times Y_2$는 regular embedding이고 다음이 성립한다. 

1. Morphism $\varphi_1:Y'\rightarrow Y_1$, $\varphi_2:Y'\rightarrow Y_2$에 대하여 $i_1\times i_2$의 refined Gysin homomorphism을 $(\varphi_1,\varphi_2):Y'\rightarrow Y_1\times Y_2$를 통해 정의하면, 임의의 $\alpha\in A_k(Y')$에 대하여 $(i_1\times i_2)^!\alpha=i_1^!i_2^!\alpha=i_2^!i_1^!\alpha$이다. 
2. Morphism $Y_1'\rightarrow Y_1$, $Y_2'\rightarrow Y_2$와 $\alpha_1\in A_k(Y_1')$, $\alpha_2\in A_l(Y_2')$에 대하여 $(i_1\times i_2)^!(\alpha_1\times\alpha_2)=i_1^!\alpha_1\times i_2^!\alpha_2$이다. 
:::
::: 증명
1. $i_1\times i_2$는 $\id_{X_1}\times i_2$와 $i_1\times\id_{Y_2}$의 합성이다. $i_1\times\id_{Y_2}$는 flat morphism $\pr_1:Y_1\times Y_2\rightarrow Y_1$을 따른 $i_1$의 base change이고, flat base change는 regular sequence를 보존하므로 이는 $i_1$과 같은 codimension의 regular embedding이다. $\id_{X_1}\times i_2$도 마찬가지로 $i_2$의 base change이다. 따라서 [정리 5](#thm5){: data-lid="927de" }와 [명제 2](#prop2){: data-lid="s51tg" }의 첫째 결과에 의하여 

    $$(i_1\times i_2)^!\alpha=(\id_{X_1}\times i_2)^!(i_1\times\id_{Y_2})^!\alpha=i_2^!i_1^!\alpha$$

    이고, 나머지 등식은 식 (2)이다. 
2. 첫째 결과를 $Y'=Y_1'\times Y_2'$에 적용하면 $i_1^!(\alpha_1\times\beta)=i_1^!\alpha_1\times\beta$와 $i_2^!(\beta'\times\alpha_2)=\beta'\times i_2^!\alpha_2$를 임의의 $\beta$, $\beta'$에 대하여 보이면 충분하고, 두 등식의 증명은 같다. Exterior product와 $i_1^!$은 모두 proper pushforward와 교환하므로 첫째 등식에서 $\beta=[V]$이고 $\beta$가 놓인 scheme이 variety $V$라 해도 된다. 그럼 $\alpha_1\times[V]$는 flat morphism $\pr_1:Y_1'\times V\rightarrow Y_1'$을 따른 $\alpha_1$의 pullback이므로, 주장은 [정리 1](#thm1){: data-lid="j93xv" }의 둘째 결과이다. 
:::

첫째 결과를 effective Cartier divisor $D_1,\ldots,D_d\subseteq Y$에 반복하여 적용하자. $D_1\times\cdots\times D_d\hookrightarrow Y\times\cdots\times Y$는 codimension $d$의 regular embedding이고, diagonal $Y\rightarrow Y\times\cdots\times Y$를 따른 그 preimage는 $D_1\cap\cdots\cap D_d$이다. 따라서 [명제 2](#prop2){: data-lid="t0crw" }의 셋째 결과에 의하여 pure dimensional scheme $Y$에 대하여 $A_\ast(D_1\cap\cdots\cap D_d)$에서 

$$(D_1\times\cdots\times D_d)\cdot Y=D_1\cdot(D_2\cdot(\cdots(D_d\cdot[Y])))\tag{4}$$

이다. 좌변에는 normal cone이 정의하는 canonical decomposition이 있으므로 ([§Regular embedding의 intersection product, ⁋정의 4](/ko/math/intersection_theory/intersection_products#def4){: data-lid="nymvf" }) 이는 divisor들을 차례로 자른 결과를 $D_1\cap\cdots\cap D_d$의 각 부분의 기여로 나누는 방법을 준다. 

::: 예시 7
$\mathbb{P}^3$의 degree가 각각 $a_1,a_2,a_3$인 surface $D_1,D_2,D_3$에 대하여 $W=D_1\cap D_2\cap D_3$라 하고, degree $\delta$와 genus $g$의 smooth curve $C$가 $W$의 connected component라 하자. 즉 $C$의 근방에서 $W$와 $C$는 scheme으로서 같다. 식 (4)의 양변의 degree는 $a_1a_2a_3$이고, $C\hookrightarrow\mathbb{P}^3$는 codimension $2$의 regular embedding이므로 $C$의 기여는 $c_1(\bigoplus_l\mathcal{O}(a_l)\vert_C/N_{C/\mathbb{P}^3})\cap[C]$이다. ([§Regular embedding의 intersection product, ⁋명제 5](/ko/math/intersection_theory/intersection_products#prop5){: data-lid="4j6vb" }) Exact sequence $0\rightarrow T_C\rightarrow T_{\mathbb{P}^3}\vert_C\rightarrow N_{C/\mathbb{P}^3}\rightarrow0$으로부터 $\deg(c_1(N_{C/\mathbb{P}^3})\cap[C])=4\delta+2g-2$이므로 그 degree는 

$$(a_1+a_2+a_3-4)\delta+2-2g$$

이다. 따라서 $C$ 밖에서의 교점의 수는, 이들이 유한개일 때 중복도까지 고려하여 $a_1a_2a_3$에서 이 값을 뺀 것이다. 

1. 한 직선을 포함하는 일반적인 두 quadric과 한 cubic은 그 직선 밖의 $12-5=7$개의 점에서 만난다. 
2. $D_1$이 smooth quadric $Q\cong\mathbb{P}^1\times\mathbb{P}^1$이고 $C\subseteq Q$의 class가 $(a,b)$인 경우를 생각하자. 즉 $C$는 두 ruling의 직선과 각각 $a$번, $b$번 만난다. 그럼 $\delta=a+b$이고 $g=(a-1)(b-1)$이다. $m\geq a,b$일 때 $D_2$와 $D_3$를 $C$를 포함하는 일반적인 degree $m$ surface라 하면 위의 식에 의하여 $C$ 밖의 교점의 수는 

    $$2m^2-\bigl((2m-2)(a+b)+2-2(a-1)(b-1)\bigr)=2(m-a)(m-b)$$

    이다. 이는 $Q$ 위에서 직접 확인할 수 있다. $D_l\cap Q$ $(l=2,3)$는 $C$와 class가 $(m-a,m-b)$인 residual curve $R_l$의 합이다. $\mathcal{O}(m-a,m-b)$는 globally generated이므로 일반적인 $R_2$와 $R_3$는 $C$ 위에서 만나지 않고, 따라서 $C$는 $W$의 connected component이며 $C$ 밖의 교점은 $R_2\cap R_3$이다. $(m-a,m-b)$의 self-intersection number는 $2(m-a)(m-b)$이므로 그 수는 위의 값과 같다. 가령 $(a,b)=(2,3)$이고 $m=3$이면 $C$는 degree $5$, genus $2$의 curve이고 이 값은 $0$이다. 이 때 $R_2$와 $R_3$는 같은 ruling의 서로 다른 두 직선이므로 실제로 만나지 않고, $C$의 기여는 $18=2\cdot3\cdot3$ 전체이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
