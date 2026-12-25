---
title: "Bivariant class"
description: "Proper pushforward, flat pullback, Gysin homomorphism과 교환하는 연산들의 모임으로서 bivariant class를 정의하고, 그 곱과 pushforward, pullback을 구성한다. 이로부터 singular scheme의 operational Chow group을 정의하고, smooth variety에서 이것이 Chow ring과 일치함을 증명한다."
excerpt: "Bivariant class의 정의와 orientation, operational Chow group, Poincaré duality"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/bivariant_intersection_theory
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 31

published: false
---

Lci morphism $\varphi:X\rightarrow Y$의 Gysin homomorphism $\varphi^!$은 $A_\ast(Y)\rightarrow A_\ast(X)$ 하나가 아니라 모든 base change $Y'\rightarrow Y$에 대한 $A_\ast(Y')\rightarrow A_\ast(X\times_YY')$들의 모임이었다. 이들이 서로 다른 $Y'$에 대하여 호환되기 때문에 $\varphi^!$의 성질을 증명할 수 있었다. Flat pullback과 Chern class, 앞 글의 localized Chern character도 같은 꼴의 모임을 정의한다. 이번 글에서는 이러한 모임을 하나의 대상으로 정의하고, 이를 통해 singular scheme에도 graded ring $A^\ast(X)$를 정의한다. $X$가 smooth이면 이는 이미 정의한 Chow ring과 같다. 

## 정의와 판정법

Morphism $\varphi:X\rightarrow Y$를 고정하자. 임의의 $Y'\rightarrow Y$에 대하여 $X'=X\times_YY'$이라 하고 projection을 $\varphi':X'\rightarrow Y'$으로 적는다. 또 $\psi:Y''\rightarrow Y'$에 대하여 다음과 같이 두 square가 모두 cartesian인 diagram 

{% diagram Math/Intersection_Theory/Bivariant_Intersection_Theory-1.svg width="8.56em" alt="bivariant class의 정의에 쓰이는 cartesian diagram" %}

을 생각한다. 

::: 정의 1
Morphism $\varphi:X\rightarrow Y$와 정수 $p$에 대하여, degree $p$의 *bivariant class*는 모든 $Y'\rightarrow Y$와 모든 $k$에 대하여 주어진 homomorphism 

$$c:A_k(Y')\rightarrow A_{k-p}(X')$$

들의 모임으로, 다음을 만족하는 것이다. 

1. $\psi:Y''\rightarrow Y'$이 proper이면 임의의 $\alpha\in A_k(Y'')$에 대하여 $c(\psi_\ast\alpha)=\psi'_\ast c(\alpha)$이다. 
2. $\psi:Y''\rightarrow Y'$이 relative dimension $n$의 flat morphism이면 임의의 $\alpha\in A_k(Y')$에 대하여 $c(\psi^\ast\alpha)=\psi'^\ast c(\alpha)$이다. 
3. Morphism $Y'\rightarrow Z$와 codimension $e$의 regular embedding $i:Z_0\rightarrow Z$에 대하여 $Y'_0=Y'\times_ZZ_0$, $X'_0=X'\times_ZZ_0$이라 하면, 임의의 $\alpha\in A_k(Y')$에 대하여 $A_{k-e-p}(X_0')$에서 $c(i^!\alpha)=i^!c(\alpha)$이다. 

이들이 이루는 abelian group을 $A^p(X\rightarrow Y)$ 혹은 $A^p(\varphi)$로 적는다. 
:::

셋째 조건은 다음의 diagram 

{% diagram Math/Intersection_Theory/Bivariant_Intersection_Theory-2.svg width="13.68em" alt="regular embedding과의 교환" %}

에서 $Z$가 $Y$ 위의 scheme일 것을 요구하지 않는다. $c$가 $A_k(Y')$에 작용한 결과를 $c(\alpha)$ 혹은 $c\cap\alpha$로 적는다. 

모든 regular embedding에 대하여 셋째 조건을 확인하는 것은 번거롭지만, 실제로는 가장 간단한 하나의 regular embedding에 대해서만 확인하면 된다. $\iota:\{0\}\rightarrow\mathbb{A}^1$을 원점의 embedding이라 하자. Morphism $Y'\rightarrow\mathbb{A}^1$의 $0$ 위의 fiber를 $Y'_0$이라 하면, $\iota^!$은 cycle 위에서 정의된다. 즉 $k$차원 subvariety $V\subseteq Y'$에 대하여 $V\not\subseteq Y'_0$이면 $\iota^![V]=[V\cap Y_0']\in Z_{k-1}(Y'_0)$이고, $V\subseteq Y'_0$이면 $\iota^![V]=0$이다. 뒤의 경우는 $\{0\}$의 normal bundle이 trivial이기 때문이다. 

::: 정리 2
Morphism $\varphi:X\rightarrow Y$에 대하여, 모든 $Y'\rightarrow Y$와 모든 $k$에 대하여 homomorphism $c:Z_k(Y')\rightarrow A_{k-p}(X')$이 주어지고, 이들이 cycle에 대하여 [정의 1](#def1){: data-lid="s5iia" }의 첫째와 둘째 조건, 그리고 $i=\iota$인 경우의 셋째 조건을 만족한다 하자. 그럼 $c$는 rational equivalence를 보존하고, 이것이 유도하는 homomorphism들은 $A^p(X\rightarrow Y)$의 원소이다. 
:::
::: 증명
우선 $\alpha\in Z_k(Y')$가 rationally equivalent to $0$이면 $c(\alpha)=0$임을 보이자. [§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="lznv9" }에 의하여 $\mathbb{P}^1$로 dominant한 $(k+1)$차원 subvariety $V\subseteq Y'\times\mathbb{P}^1$에 대하여 $\alpha=[V(0)]-[V(\infty)]$라 해도 된다. $\gamma=c([V])\in A_{k+1-p}(X'\times\mathbb{P}^1)$이라 하고 $a\in\{0,\infty\}$에 대하여 $\iota_a:\{a\}\rightarrow\mathbb{P}^1$이라 하자. $\iota_a$는 $\iota$와 open embedding $\mathbb{A}^1\rightarrow\mathbb{P}^1$의 합성이고 open embedding으로의 restriction은 flat pullback이므로, 둘째와 셋째 조건에 의하여 $c([V(a)])=\iota_a^!\gamma$이다. 이 때 $X'\times\{a\}$를 $X'$과 identify하였다. [§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="cnkuu" }의 첫째 결과에 의하여 

$$\iota_a^!\gamma=\pr_{1\ast}\bigl(c_1(\pr_2^\ast\mathcal{O}(1))\cap\gamma\bigr)$$

이고 이는 $a$에 의존하지 않는다. 따라서 $c(\alpha)=0$이다. 

이제 $c$가 임의의 regular embedding $i:Z_0\rightarrow Z$에 대하여 셋째 조건을 만족함을 보이자. $N=N_{Z_0/Z}$라 하고, $i$의 deformation space를 $M\rightarrow Z\times\mathbb{A}^1$이라 하자. $P=M\times_ZY'$이라 하면 $P\rightarrow\mathbb{A}^1$의 $0$ 위의 fiber $P_0$은 $N$의 $Y'_0$으로의 pullback $N'$이고, $0$ 밖에서 $P$는 $Y'\times(\mathbb{A}^1\setminus0)$이다. $\pr:Y'\times(\mathbb{A}^1\setminus0)\rightarrow Y'$과 $q:N'\rightarrow Y'_0$을 projection이라 하자. $\alpha\in A_k(Y')$와 $\beta\in A_{k+1}(P)$에 대하여, $\beta$의 $Y'\times(\mathbb{A}^1\setminus0)$으로의 restriction이 $\pr^\ast\alpha$이면 

$$q^\ast(i^!\alpha)=\iota^!\beta\tag{1}$$

임을 보이자. $Y'_0\hookrightarrow Y'$의 deformation space $M'$은 $P$의 closed subscheme이고, $M'$의 $0$ 위의 fiber $C_{Y'_0/Y'}$의 $P_0=N'$으로의 embedding은 $i^!$의 정의에 쓰이는 closed embedding $\kappa$이다. $M'$과 $P$는 $0$ 밖에서 같으므로 $\pr^\ast\alpha$를 restriction으로 갖는 $\beta'\in A_{k+1}(M')$을 택하면 [§Normal cone으로의 deformation, ⁋명제 5](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop5){: data-lid="ilkyh" }의 첫째 결과에 의하여 $\iota^!\beta'=\sigma\alpha$이다. $\beta'$의 $P$로의 pushforward를 $\beta''$이라 하면 $\iota^!\beta''=\kappa_\ast\sigma\alpha=q^\ast(i^!\alpha)$이다. Localization sequence에 의하여 $\beta-\beta''$은 $P_0$ 위의 class의 pushforward이고, $P_0$은 하나의 함수로 정의되므로 $\iota^!$은 이러한 class를 $0$으로 보낸다. 따라서 식 (1)이 성립한다. 

식 (1)을 $\alpha$와 $\beta$에 적용하고, 다시 $Y'$ 대신 $X'$에 대하여 $c(\alpha)$와 $c(\beta)\in A_{k+1-p}(P\times_{Y'}X')$에 적용하자. 둘째 조건에 의하여 $c(\beta)$의 restriction은 $\pr^\ast c(\alpha)$이므로 뒤의 적용이 가능하다. $N'$의 $X'_0$으로의 pullback의 projection을 $q'$이라 하면 

$$q'^\ast(i^!c(\alpha))=\iota^!c(\beta)=c(\iota^!\beta)=c(q^\ast(i^!\alpha))=q'^\ast c(i^!\alpha)$$

이고, $q'^\ast$는 isomorphism이므로 ([§사영다발과 벡터다발의 Chow group, ⁋정리 6](/ko/math/intersection_theory/projective_bundles#thm6){: data-lid="zemsk" }) $i^!c(\alpha)=c(i^!\alpha)$이다. 
:::

지금까지 정의한 연산들은 모두 bivariant class를 준다. 

::: 명제 3
다음이 성립한다. 

1. Relative dimension $n$의 flat morphism $\varphi:X\rightarrow Y$에 대하여 $\alpha\mapsto\varphi'^\ast\alpha$는 $A^{-n}(X\rightarrow Y)$의 원소이다. 
2. Codimension $d$의 lci morphism $\varphi:X\rightarrow Y$에 대하여 $\alpha\mapsto\varphi^!\alpha$는 $A^d(X\rightarrow Y)$의 원소이다. $\varphi$가 flat이기도 하면 이는 첫째 결과의 원소와 같다. 
3. $X$ 위의 vector bundle $\mathcal{E}$와 $X'\rightarrow X$에 대하여 $\alpha\in A_k(X')$를 $c_m(\mathcal{E}\vert_{X'})\cap\alpha$로 보내는 것은 $A^m(\id_X)$의 원소이다. 
:::
::: 증명
1. [정의 1](#def1){: data-lid="r6pzj" }의 세 조건은 차례로 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="qawc8" }, [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="eiv39" }, [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="vcsh3" }의 둘째 결과이다. 
2. 세 조건은 [§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="z0muk" }의 첫째와 둘째 결과이고, 나머지 주장은 같은 명제의 넷째 결과이다. 
3. 세 조건은 [§Segre class와 Chern class, ⁋명제 5](/ko/math/intersection_theory/chern_classes#prop5){: data-lid="3psg2" }와 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="prajx" }의 셋째 결과이다. 
:::

첫째와 둘째 결과의 원소를 $\varphi$의 *orientation*이라 부르고 $[\varphi]$로 적는다. 앞 글의 localized Chern character는 [정리 2](#thm2){: data-lid="9tb6t" }를 사용하여 다룰 수 있다. $Y$ 위의 vector bundle들의 complex $\mathcal{E}_\bullet$이 closed subscheme $X$ 밖에서 exact이면, [§Singular variety의 Riemann–Roch, ⁋정리 4](/ko/math/intersection_theory/riemann_roch_for_singular_varieties#thm4){: data-lid="eu0df" }에 의하여 $\alpha\mapsto\operatorname{ch}^{Y'}_{X'}(\mathcal{E}_\bullet\vert_{Y'})\cap\alpha$는 proper pushforward, flat pullback과 교환한다. $\iota^!$과의 교환은 $k$차원 subvariety $V\subseteq Y'$에 대하여 확인하면 되고, $V\not\subseteq Y'_0$이면 [§Singular variety의 Riemann–Roch, ⁋보조정리 3](/ko/math/intersection_theory/riemann_roch_for_singular_varieties#lem3){: data-lid="xva6d" }을 $V$와 그 effective Cartier divisor $V\cap Y'_0$에 적용한 것이며 $V\subseteq Y'_0$이면 양변이 모두 $0$이다. 앞 글에서는 모든 scheme이 quasi-projective라고 가정하였으나, 이 두 결과의 증명에는 이 가정이 쓰이지 않는다. [정리 2](#thm2){: data-lid="zrpng" }의 증명은 $c$의 값이 $\mathbb{Q}$계수일 때에도 그대로 성립하므로, 이를 각각의 차원 성분에 적용하면 localized Chern character는 임의의 regular embedding의 Gysin homomorphism과 교환한다. 

## 연산

Bivariant class들 사이에는 세 가지 연산이 있다. 

::: 정의 4
Morphism $\varphi:X\rightarrow Y$, $\psi:Y\rightarrow Z$에 대하여 다음과 같이 정의한다. 

1. $c\in A^p(X\rightarrow Y)$와 $d\in A^q(Y\rightarrow Z)$의 *product* $c\cdot d\in A^{p+q}(X\rightarrow Z)$는 $Z'\rightarrow Z$와 $\alpha\in A_k(Z')$에 대하여 $(c\cdot d)(\alpha)=c(d(\alpha))$로 주어진다. 
2. $\varphi$가 proper일 때, $c\in A^p(X\rightarrow Z)$의 *pushforward* $\varphi_\ast c\in A^p(Y\rightarrow Z)$는 $(\varphi_\ast c)(\alpha)=\varphi'_\ast(c(\alpha))$로 주어진다. 여기서 $\varphi':X\times_ZZ'\rightarrow Y\times_ZZ'$은 $\varphi$의 base change이다. 
3. Morphism $h:Y_1\rightarrow Y$에 대하여 $X_1=X\times_YY_1$이라 할 때, $c\in A^p(X\rightarrow Y)$의 *pullback* $h^\ast c\in A^p(X_1\rightarrow Y_1)$은 $c$를 $Y_1$을 지나는 $Y'\rightarrow Y_1\rightarrow Y$에 대해서만 생각한 것이다. 
:::

이들이 [정의 1](#def1){: data-lid="kgt6o" }의 조건을 만족한다는 것은 자명하거나, proper pushforward가 proper pushforward, flat pullback, Gysin homomorphism과 교환한다는 것으로부터 얻어진다. $\id_X$의 orientation을 $1$로 적으면 $1\cdot c=c=c\cdot1$이다. 가령 vector bundle $\mathcal{E}$의 section $s:X\rightarrow E$에 대하여 zero section의 orientation $[0_E]$를 $s$를 따라 pullback한 $s^\ast[0_E]\in A^e(Z(s)\rightarrow X)$는 $\alpha\mapsto0_E^!\alpha$이고, [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="94hhg" }은 이것의 $X$로의 pushforward가 $c_e(\mathcal{E})$라는 것이다. 

::: 명제 5
위의 연산들은 다음을 만족한다. 둘째, 넷째, 다섯째 결과에서 $X\rightarrow Z$와 $Y_1\rightarrow Z$는 $Y\rightarrow Z$와의 합성이다. 

1. Product는 결합적이고, pushforward와 pullback은 합성에 대하여 functorial하다. 
2. Proper morphism $\varphi:X\rightarrow Y$와 $c\in A^p(X\rightarrow Z)$, $d\in A^q(Z\rightarrow W)$에 대하여 $\varphi_\ast(c\cdot d)=\varphi_\ast c\cdot d$이다. 
3. $c\in A^p(X\rightarrow Y)$, $d\in A^q(Y\rightarrow Z)$와 $h:Z_1\rightarrow Z$에 대하여, $h$의 base change $Y\times_ZZ_1\rightarrow Y$를 $h'$이라 하면 $h^\ast(c\cdot d)=h'^\ast c\cdot h^\ast d$이다. 
4. Proper morphism $\varphi:X\rightarrow Y$와 $c\in A^p(X\rightarrow Z)$, $h:Z_1\rightarrow Z$에 대하여, $\varphi$의 base change를 $\varphi_1$이라 하면 $h^\ast\varphi_\ast c=\varphi_{1\ast}h^\ast c$이다. 
5. (Projection formula) $c\in A^p(X\rightarrow Y)$, proper morphism $h:Y_1\rightarrow Y$와 $d\in A^q(Y_1\rightarrow Z)$에 대하여, $h$의 base change $X\times_YY_1\rightarrow X$를 $h'$이라 하면 $c\cdot h_\ast d=h'_\ast(h^\ast c\cdot d)$이다. 
:::
::: 증명
처음 네 결과는 정의로부터 바로 얻어진다. 다섯째 결과에서 $Z'\rightarrow Z$와 $\alpha\in A_k(Z')$를 택하고 $h$, $h'$의 base change를 같은 기호로 적으면, $c$가 proper pushforward와 교환하므로 $c(h_\ast(d(\alpha)))=h'_\ast(c(d(\alpha)))$이다. 
:::

[정의 1](#def1){: data-lid="f8zhl" }은 bivariant class가 proper pushforward, flat pullback, regular embedding의 Gysin homomorphism과 교환할 것을 요구하지만, Chern class와의 교환은 요구하지 않는다. 이는 정의로부터 따라 나온다. 

::: 명제 6
$c\in A^p(X\rightarrow Y)$와 $Y'\rightarrow Y$, $Y'$ 위의 vector bundle $\mathcal{F}$, $\alpha\in A_k(Y')$에 대하여 $c(c_m(\mathcal{F})\cap\alpha)=c_m(\varphi'^\ast\mathcal{F})\cap c(\alpha)$이다. 
:::
::: 증명
먼저 $\mathcal{F}=\mathcal{L}$이 line bundle이고 $m=1$이라 하자. $\mathcal{L}$의 total space를 $L$이라 하면 [§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="zj312" }의 셋째 결과에 의하여 $c_1(\mathcal{L})\cap\alpha=0_L^!0_{L\ast}\alpha$이다. $c$는 closed embedding $0_L$을 따른 pushforward, 그리고 regular embedding $0_L:Y'\rightarrow L$의 Gysin homomorphism과 교환한다. $0_L$의 base change는 $\varphi'^\ast\mathcal{L}$의 zero section이고, 이는 $0_L$과 같은 codimension의 regular embedding이므로 두 Gysin homomorphism은 같다. ([§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="36zwu" }) 따라서 $c(c_1(\mathcal{L})\cap\alpha)=c_1(\varphi'^\ast\mathcal{L})\cap c(\alpha)$이다. 

일반적인 경우, $c_m(\mathcal{F})$는 Segre class들의 정수계수 polynomial이고, Segre class는 $\pi:\mathbb{P}(\mathcal{F})\rightarrow Y'$에 대하여 $s_i(\mathcal{F})\cap\alpha=\pi_\ast(c_1(\mathcal{O}(1))^{\rank\mathcal{F}-1+i}\cap\pi^\ast\alpha)$로 정의된다. $c$는 $\pi^\ast$, $c_1(\mathcal{O}(1))$, $\pi_\ast$와 모두 교환하므로 주장이 성립한다. 
:::

[§Local complete intersection morphism, ⁋정리 10](/ko/math/intersection_theory/local_complete_intersection_morphisms#thm10){: data-lid="faw5y" }의 excess intersection formula도 하나의 등식이 된다. Lci morphism $\varphi:X\rightarrow Y$와 그 base change $\varphi':X'\rightarrow Y'$이 각각 codimension $d$, $d'$의 lci morphism이면 $h:Y'\rightarrow Y$와 excess bundle $\mathcal{E}'$에 대하여 

$$h^\ast[\varphi]=c_{d-d'}(\mathcal{E}')\cdot[\varphi']\in A^d(X'\rightarrow Y')$$

이다. 이는 $Y'$ 위의 class뿐 아니라 임의의 $Y''\rightarrow Y'$과 $\alpha\in A_k(Y'')$에 대하여 $\varphi^!\alpha=c_{d-d'}(\mathcal{E}'\vert_{X''})\cap\varphi'^!\alpha$라는 것이고, 정리의 증명에서 쓰인 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 5](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop5){: data-lid="s6slt" }가 $Y''$ 위의 class에 대해서도 성립하므로 이를 얻는다. 

## Operational Chow group

두 극단적인 경우를 보자. 하나는 $Y$가 한 점인 경우이고, 다른 하나는 $\varphi=\id_X$인 경우이다. $S=\Spec\mathbb{K}$로 적자. 

::: 명제 7
임의의 scheme $X$와 정수 $k$에 대하여 $c\mapsto c([S])$는 isomorphism $A^{-k}(X\rightarrow S)\cong A_k(X)$이다. 
:::
::: 증명
$\beta\in A_k(X)$에 대하여 $\alpha\in A_l(Y')$를 $\beta\times\alpha\in A_{k+l}(X\times Y')$로 보내는 것을 $c_\beta$라 하자. Exterior product는 [§Flat pullback과 localization, ⁋명제 7](/ko/math/intersection_theory/flat_pullback#prop7){: data-lid="rmf9v" }에 의하여 proper pushforward, flat pullback과 교환하고, [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="tpxn8" }의 둘째 결과를 $i_1=\id_S$에 적용하면 $i^!(\beta\times\alpha)=\beta\times i^!\alpha$이다. 따라서 $c_\beta\in A^{-k}(X\rightarrow S)$이고 $c_\beta([S])=\beta$이다. 

거꾸로 $c\in A^{-k}(X\rightarrow S)$가 주어졌다 하고 $c(\alpha)=c([S])\times\alpha$임을 보이자. 양변이 proper pushforward와 교환하므로 $Y'=V$가 $l$차원 variety이고 $\alpha=[V]$라 해도 된다. $q:V\rightarrow S$는 relative dimension $l$의 flat morphism이고 $[V]=q^\ast[S]$이므로, $c$가 $q^\ast$와 교환한다는 것으로부터 $c([V])=c([S])\times[V]$를 얻는다. 
:::

즉 bivariant class들의 group은 Chow group을 특수한 경우로 포함한다. 다른 극단은 cohomology의 역할을 한다. 

::: 정의 8
Scheme $X$에 대하여 $A^p(X)=A^p(\id_X)$를 $X$의 *operational Chow group*이라 부르고, $A^\ast(X)=\bigoplus_{p\in\mathbb{Z}}A^p(X)$로 적는다. 
:::

즉 $A^p(X)$의 원소는 모든 $X'\rightarrow X$에 대하여 주어진 homomorphism $A_k(X')\rightarrow A_{k-p}(X')$들의 모임이다. [정의 4](#def4){: data-lid="hbx1c" }의 product에 의하여 $A^\ast(X)$는 $1$을 갖는 associative graded ring이고, 임의의 morphism $\varphi:X\rightarrow Y$에 대하여 $\varphi^\ast:A^\ast(Y)\rightarrow A^\ast(X)$는 graded ring homomorphism이다. $A_\ast(X)$는 cap product $c\cap\alpha$에 의하여 left $A^\ast(X)$-module이고, $\varphi$가 proper이면 첫째 조건은 projection formula 

$$\varphi_\ast(\varphi^\ast c\cap\alpha)=c\cap\varphi_\ast\alpha$$

이다. $X$ 위의 vector bundle $\mathcal{E}$는 $c_m(\mathcal{E})\in A^m(X)$를 정의하고, [명제 6](#prop6){: data-lid="dqktf" }에 의하여 이들은 $A^\ast(X)$의 center에 속한다. 정의 자체는 $A^\ast(X)$가 commutative인 것을 보장하지 않는다. 

이 정의에서 $X$가 smooth라는 가정은 없었으므로, smooth variety에 대하여 이미 정의한 $A^p(X)=A_{\dim X-p}(X)$와 같은 기호를 쓰는 것은 정당화되어야 한다. 이는 smooth morphism을 따른 다음의 결과로부터 얻어진다. 

::: 정리 9
$g:Y\rightarrow Z$를 relative dimension $n$의 smooth morphism이라 하자. 그럼 임의의 morphism $\varphi:X\rightarrow Y$와 정수 $p$에 대하여 $c\mapsto c\cdot[g]$는 isomorphism $A^p(X\rightarrow Y)\cong A^{p-n}(X\rightarrow Z)$이다. 
:::
::: 증명
다음의 diagram 

{% diagram Math/Intersection_Theory/Bivariant_Intersection_Theory-3.svg width="18.78em" alt="graph와 diagonal의 cartesian diagram" %}

을 생각하자. 여기서 $\pr_X:X\times_ZY\rightarrow X$와 $\pr_1,\pr_2:Y\times_ZY\rightarrow Y$는 projection이고, $\delta$는 diagonal, $\gamma=(\id_X,\varphi)$는 $\varphi$의 graph이다. 세 square는 모두 cartesian이다. $\gamma$와 $\delta$는 relative dimension $n$의 smooth morphism의 section이므로 codimension $n$의 regular embedding이고 ([§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="4tqr0" }), 따라서 $[\gamma]$는 $[\delta]$의 pullback이다. 또 같은 보조정리의 셋째 결과를 identity에 적용하면 

$$[\gamma]\cdot[\pr_X]=1,\qquad[\delta]\cdot[\pr_2]=1\tag{2}$$

이다. 

$c\in A^{p-n}(X\rightarrow Z)$에 대하여 $g^\ast c\in A^{p-n}(X\times_ZY\rightarrow Y)$이므로 $L(c)=[\gamma]\cdot g^\ast c\in A^p(X\rightarrow Y)$를 정의할 수 있다. $L$이 주어진 homomorphism의 inverse임을 보이자. 

우선 $c\in A^{p-n}(X\rightarrow Z)$라 하자. $c$가 $g$의 base change를 따른 flat pullback과 교환한다는 것은 $g^\ast c\cdot[g]=[\pr_X]\cdot c$라는 것이므로, 식 (2)에 의하여 

$$L(c)\cdot[g]=[\gamma]\cdot g^\ast c\cdot[g]=[\gamma]\cdot[\pr_X]\cdot c=c$$

이다. 

이제 $c\in A^p(X\rightarrow Y)$라 하자. [명제 5](#prop5){: data-lid="0zdxd" }의 셋째 결과에 의하여 $g^\ast(c\cdot[g])=\pr_1^\ast c\cdot[\pr_2]$이다. $c$가 $\delta$의 Gysin homomorphism과 교환하므로 $[\gamma]\cdot\pr_1^\ast c=(\pr_1\circ\delta)^\ast c\cdot[\delta]=c\cdot[\delta]$이다. 따라서 식 (2)에 의하여 

$$L(c\cdot[g])=[\gamma]\cdot\pr_1^\ast c\cdot[\pr_2]=c\cdot[\delta]\cdot[\pr_2]=c$$

이다. 
:::

첫째 등식에서는 bivariant class와 flat pullback의 교환이, 둘째 등식에서는 Gysin homomorphism과의 교환이 쓰였다. $g$가 smooth라는 가정은 $\delta$가 regular embedding이라는 것에 쓰였고, flat이라는 것만으로는 부족하다. [예시 13](#ex13){: data-lid="hpwzk" }의 $Q\rightarrow S$가 그러한 경우이다. 

::: 따름정리 10 (Poincaré duality)
$X$를 $n$차원 smooth variety라 하자. 

1. $c\mapsto c\cap[X]$는 isomorphism $A^p(X)\cong A_{n-p}(X)$이고, 그 inverse는 $\beta\in A_{n-p}(X)$에 다음의 class 

    $$\alpha\mapsto\Delta_X^!(\beta\times\alpha),\qquad\alpha\in A_k(X')$$

    를 대응시킨다. 여기서 $\Delta_X^!$은 $X\times X'\rightarrow X\times X$에 대한 refined Gysin homomorphism이다. 
2. $c,d\in A^\ast(X)$에 대하여 $(c\cdot d)\cap[X]=(c\cap[X])\cdot(d\cap[X])$이다. 여기서 우변의 곱은 [§Blowup의 Chow ring, ⁋정의 1](/ko/math/intersection_theory/chow_rings_of_blowups#def1){: data-lid="kjhgj" }의 intersection product이다. 특히 $A^\ast(X)$는 commutative이고, $p<0$이거나 $p>n$이면 $A^p(X)=0$이다. 
3. Smooth variety 사이의 morphism $\varphi:X\rightarrow Y$와 $c\in A^\ast(Y)$에 대하여 $\varphi^\ast c\cap[X]=\varphi^!(c\cap[Y])$이다. 
:::
::: 증명
1. $g:X\rightarrow S$에 [정리 9](#thm9){: data-lid="gbf0r" }와 [명제 7](#prop7){: data-lid="jktfz" }을 적용하면 $A^p(X)\cong A^{p-n}(X\rightarrow S)\cong A_{n-p}(X)$이고, 이는 $c\mapsto(c\cdot[g])([S])=c\cap[X]$이다. $\beta$에 대응하는 $A^{p-n}(X\rightarrow S)$의 원소는 $\alpha\mapsto\beta\times\alpha$이고, 이 경우 $\gamma=\Delta_X$이므로 [정리 9](#thm9){: data-lid="3dj0f" }의 $L$은 주어진 식이다. 
2. 첫째 결과에 의하여 $X'=X$일 때 $c\cap\alpha=(c\cap[X])\cdot\alpha$이다. $\alpha=d\cap[X]$로 두면 된다. 
3. $\varphi$는 lci morphism이고 $\varphi^![Y]=[X]$이다. ([§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="fq16r" }) $c$는 flat pullback, regular embedding의 Gysin homomorphism과 교환하므로 $\varphi^!$과도 교환하고, 따라서 $\varphi^!(c\cap[Y])=\varphi^\ast c\cap[X]$이다. 
:::

둘째와 셋째 결과에 의하여, smooth variety에서는 $A^\ast(X)$를 어느 쪽으로 정의해도 ring 구조와 pullback까지 같다. 

## Singular scheme의 경우

$X$가 smooth가 아니면 $A^p(X)$의 원소를 하나의 cycle로 나타낼 수 없다. 이를 계산하는 데에는 다음이 유용하다. 

::: 보조정리 11
Proper morphism $\pi:\widetilde{X}\rightarrow X$에 대하여, $X$의 모든 subvariety가 $\widetilde{X}$의 어떤 subvariety의 birational image라 하자. 그럼 $\pi^\ast:A^\ast(X)\rightarrow A^\ast(\widetilde{X})$는 injective이다. 
:::
::: 증명
$c\in A^p(X)$가 $\pi^\ast c=0$을 만족한다 하자. $c$가 proper pushforward와 교환하므로, variety $V$와 $h:V\rightarrow X$에 대하여 $c([V])=0$임을 보이면 된다. $h(V)$의 closure를 $W$라 하고, $W$로 birational하게 옮겨지는 subvariety $\widetilde{W}\subseteq\widetilde{X}$를 택하자. $W^\circ\subseteq W$를 $\widetilde{W}\rightarrow W$가 isomorphism이 되는 공집합이 아닌 open subset이라 하면, $V\rightarrow W$가 dominant이므로 $h^{-1}(W^\circ)$는 공집합이 아니고, $V\times_W\widetilde{W}\rightarrow V$는 이 위에서 isomorphism이다. $h^{-1}(W^\circ)$의 $V\times_W\widetilde{W}$에서의 closure를 $\widetilde{V}$라 하면 $r:\widetilde{V}\rightarrow V$는 proper이고 birational이며, $h\circ r$은 $\pi$를 지난다. 따라서 $\pi^\ast c=0$으로부터 $\widetilde{V}\rightarrow X$에 대하여 $c([\widetilde{V}])=0$이고, $c([V])=c(r_\ast[\widetilde{V}])=r_\ast c([\widetilde{V}])=0$이다. 
:::

$\mathbb{K}$의 표수가 $0$이면 임의의 variety $V$에 대하여 Hironaka의 resolution, 즉 smooth variety로부터의 proper birational morphism $\widetilde{V}\rightarrow V$가 존재한다. 따라서 위의 증명과 같은 방법으로, $A^\ast(X)$의 두 원소의 commutator가 $0$인지는 smooth variety $\widetilde{V}\rightarrow X$에 대하여 $[\widetilde{V}]$ 위에서 확인하면 된다. $A^\ast(\widetilde{V})$는 [따름정리 10](#cor10){: data-lid="e4swi" }에 의하여 commutative이므로 표수가 $0$이면 임의의 scheme $X$에 대하여 $A^\ast(X)$는 commutative이다. 

Smooth variety $X$에서는 $c_1:\Pic(X)\rightarrow A^1(X)$와 cap product $A^1(X)\rightarrow A_{\dim X-1}(X)$가 모두 isomorphism이다. 다음의 두 예시에서는 이들이 각각 실패한다. 

::: 예시 12
$C$를 node를 하나 갖는 rational projective curve라 하고, normalization을 $\nu:\mathbb{P}^1\rightarrow C$, node 위의 두 점을 $0,\infty$라 하자. $C$의 subvariety는 $C$ 자신과 closed point들이므로 $\nu$는 [보조정리 11](#lem11){: data-lid="xwk86" }의 가정을 만족하고, $\nu^\ast:A^1(C)\rightarrow A^1(\mathbb{P}^1)=\mathbb{Z}$는 injective이다. Smooth point $x\in C$에 대하여 $\nu^\ast c_1(\mathcal{O}_C(x))$는 degree $1$이므로 $A^1(C)=\mathbb{Z}$이다. 

한편 $\lambda\in\mathbb{K}^\times$에 대하여 $\mathcal{O}_{\mathbb{P}^1}$의 $0$과 $\infty$에서의 fiber를 $\lambda$를 곱하는 isomorphism으로 붙인 line bundle을 $\mathcal{L}_\lambda$라 하자. $\mathcal{L}_\lambda$의 global section은 $a=\lambda a$를 만족하는 상수 $a$이므로, $\lambda\neq1$이면 $\mathcal{L}_\lambda$는 $0$이 아닌 section을 갖지 않고 따라서 trivial이 아니다. 그러나 $\nu^\ast\mathcal{L}_\lambda$는 trivial이므로 $A^1(C)$에서 $c_1(\mathcal{L}_\lambda)=0$이다. 즉 smooth variety에서와 달리 $c_1:\Pic(C)\rightarrow A^1(C)$는 injective가 아니다. 
:::

::: 예시 13
[§Smooth variety의 Chow ring, ⁋예시 8](/ko/math/intersection_theory/chow_rings#ex8){: data-lid="plcng" }의 quadric cone $Q=\{\x_0\x_1=\x_2^2\}\subseteq\mathbb{P}^3$과 꼭짓점을 지나는 직선 $L$을 생각하자. $\mathbb{P}^3$의 꼭짓점에서의 blowup에서 $Q$의 strict transform을 $\widetilde{Q}$라 하면 $\pi:\widetilde{Q}\rightarrow Q$는 꼭짓점 위의 fiber가 smooth conic $E$인 birational morphism이고, $\widetilde{Q}$는 conic 위의 $\mathbb{P}^1$-bundle이며 $E$는 그 section이다. $L$의 strict transform은 이 bundle의 fiber이고, 그 class를 $\mathfrak{f}$라 하면 $A^1(\widetilde{Q})=\mathbb{Z}\mathfrak{f}\oplus\mathbb{Z}[E]$이다. $\mathbb{P}^3$의 blowup의 exceptional divisor의 normal bundle은 $\mathcal{O}_{\mathbb{P}^2}(-1)$이고 $E$는 그 안의 conic이므로 

$$\deg(\mathfrak{f}\cdot\mathfrak{f})=0,\qquad\deg(\mathfrak{f}\cdot[E])=1,\qquad\deg([E]\cdot[E])=-2$$

이다. 

$\pi$는 [보조정리 11](#lem11){: data-lid="yvjcs" }의 가정을 만족하므로 $\pi^\ast:A^1(Q)\rightarrow A^1(\widetilde{Q})$는 injective이다. $c\in A^1(Q)$에 대하여 $\pi^\ast c\cap[\widetilde{Q}]=a\mathfrak{f}+b[E]$라 하자. $E$의 image는 한 점이므로 $\pi_\ast[E]=0$이고, projection formula에 의하여 

$$a-2b=\deg(\pi^\ast c\cap[E])=\deg(c\cap\pi_\ast[E])=0$$

이다. 즉 $\pi^\ast c\cap[\widetilde{Q}]=b(2\mathfrak{f}+[E])$이다. Hyperplane class $h=c_1(\mathcal{O}_Q(1))$은 $\deg(h\cap[L])=1$을 만족하므로 $b=1$에 해당하고, 따라서 $A^1(Q)=\mathbb{Z}h$이다. 한편 $A_1(Q)$는 $\pi_\ast\mathfrak{f}=[L]$로 생성되고 $\deg(h\cap[L])=1$이므로 $A_1(Q)=\mathbb{Z}[L]$이다. $h\cap[Q]=2[L]$이므로 $A^1(Q)\rightarrow A_1(Q)$는 injective이지만 surjective가 아니고, 그 cokernel은 $\mathbb{Z}/2$이다. 
:::

둘째 예시에서 $[L]$은 $A^1(Q)$에서 오지 않으므로, [§Smooth variety의 Chow ring, ⁋예시 8](/ko/math/intersection_theory/chow_rings#ex8){: data-lid="p63f5" }에서 $[L]\cdot[L]$을 정수계수로 정의할 수 없었던 것은 [따름정리 10](#cor10){: data-lid="ulyiq" }과 모순이 아니다. $A^\ast(Q)$ 안에서는 곱이 정의되고, $h\cdot h$를 $[Q]$에 cap한 것은 degree $2$이다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[FM]** W. Fulton and R. MacPherson, *Categorical framework for the study of singular spaces*, Memoirs of the American Mathematical Society 243 (1981).
