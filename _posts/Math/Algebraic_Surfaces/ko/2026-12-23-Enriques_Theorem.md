---
title: "Kodaira dimension과 Enriques의 정리"
description: "Plurigenera의 증가로 정의한 Kodaira dimension을 pluricanonical map의 image의 차원으로 해석하고, canonical divisor가 nef인 surface에서 넷째나 여섯째 plurigenus가 0이 아니라는 것을 증명한다. 이로부터 ruled surface를 열두째 plurigenus로 판정하는 Enriques의 정리를 얻는다."
excerpt: "Canonical divisor가 nef인 surface의 plurigenera와 ruled surface의 판정법"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/enriques_theorem
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 12

published: false
---

Ruled surface $X$ 위에는 holomorphic 2-form뿐만 아니라 그 거듭제곱의 꼴인 pluricanonical form도 $0$뿐이다. 즉 모든 $n\geq1$에 대하여 $P_n(X)=0$이다. ([§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="20iwl" }) 그 역이 Enriques의 정리이고, 이 때 실제로 확인해야 할 것은 $P_{12}(X)$ 하나이다. $q(X)=0$인 경우는 [§Castelnuovo의 rationality 판정법, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_rationality#thm3){: data-lid="81x1j" }이고, 이 때에는 $P_2(X)$만 확인하면 충분하였다. 

Minimal surface $X$에서 $K_X$가 nef가 아니면 $X$는 이미 본 것과 같이 ruled surface이다. 따라서 증명해야 할 것은 $K_X$가 nef이면 $0$이 아닌 pluricanonical form이 존재한다는 것이다. $K_X$가 nef라는 것은 curve와의 intersection number에 대한 조건이므로 이로부터 section을 만들어야 하고, 대부분의 경우에는 Riemann–Roch 정리로 충분하다. Riemann–Roch 정리가 아무 정보도 주지 않는 것은 $p_g(X)=0$이고 $q(X)=1$인 경우이며, 이 글의 대부분은 이러한 surface의 구조를 결정하는 데에 쓰인다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이다. 

## Plurigenera의 증가

Surface $X$의 Kodaira dimension $\kappa(X)$는 모든 $n\geq1$에 대하여 $P_n(X)=0$이면 $-\infty$이고, 그렇지 않으면 $P_n(X)=O(n^k)$을 만족하는 가장 작은 정수 $k\geq0$이다. ([\[대수다양체\] §고다이라 소멸정리, ⁋정의 4](/ko/math/algebraic_varieties/kodaira_vanishing#def4){: data-lid="r6wzr" }) $P_n$은 birational 불변량이므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="35mrx" }) $\kappa(X)$도 그러하다. $P_n(X)\geq1$일 때 $\lvert nK_X\rvert$가 정의하는 rational map을

$$\varphi_{nK}:X\dashrightarrow\mathbb{P}^{P_n(X)-1}$$

이라 하자. $\kappa(X)$는 이 map들의 image의 차원으로도 읽을 수 있다. 

::: 명제 1
$X$를 어떤 $n\geq1$에 대하여 $P_n(X)\geq1$인 surface라 하자. 그럼 $\kappa(X)$는 $P_n(X)\geq1$인 $n$들에 대한 $\dim\varphi_{nK}(X)$의 최댓값이고, 따라서 $0,1,2$ 중 하나이다. 구체적으로 다음이 성립한다. 

1. $\kappa(X)=0$인 것은 모든 $n\geq1$에 대하여 $P_n(X)\leq1$인 것과 동치이다. 
2. $\kappa(X)=1$인 것은 $P_n(X)$들이 bounded가 아니고, 상수 $c$가 존재하여 모든 $n\geq1$에 대하여 $P_n(X)\leq cn$인 것과 동치이다. 
3. $\kappa(X)=2$인 것은 적당한 $n\geq1$과 $c>0$이 존재하여 모든 $k\geq1$에 대하여 $P_{kn}(X)\geq ck^2$인 것과 동치이다. 
:::
::: 증명
$\dim\varphi_{nK}(X)$의 최댓값을 $d$라 하자. $d=0,1,2$일 때 $P_n(X)$들이 각각 1, 2, 3의 조건을 만족하고, $d=2$일 때 $P_n(X)=O(n^2)$임을 보이면 된다. 세 조건은 서로 배타적이고, 각각의 경우에 $P_n(X)=O(n^k)$인 가장 작은 $k$는 $d$이기 때문이다. 

**아래에서의 부등식.** $\dim\varphi_{nK}(X)=d$인 $n$을 택하자. $H^0(X,nK_X)$의 원소들의 비가 생성하는 $\mathbb{C}(X)$의 subfield는 $\varphi_{nK}(X)$의 function field이므로, $s_0,\ldots,s_d\in H^0(X,nK_X)$가 존재하여 $s_1/s_0,\ldots,s_d/s_0$이 algebraically independent이다. 그럼 $s_0,\ldots,s_d$의 $k$차 monomial들은 $H^0(X,knK_X)$에서 linearly independent이므로

$$P_{kn}(X)\geq\binom{k+d}{d}$$

이다. 

**위에서의 부등식.** $d=0$이면 $\lvert nK_X\rvert$는 비어 있거나 한 원소로 이루어지므로 $P_n(X)\leq1$이다. $d=2$라 하자. Ample divisor $A$를 $h^0(X,A-K_X)\geq1$이도록 택하면 $P_n(X)\leq h^0(X,nA)$이고, 충분히 큰 $n$에 대하여 우변은 $\rchi(\mathcal{O}_X(nA))$와 같으므로 Riemann–Roch 정리에 의하여 $n$에 대한 이차식이다. 따라서 $P_n(X)=O(n^2)$이다. 

$d=1$이라 하고, $h=s_1/s_0$이 상수가 아니도록 $n_0$과 $s_0,s_1\in H^0(X,n_0K_X)$를 택하자. $X$를 blowup하여도 $P_n(X)$들과 $H^0(X,nK_X)$의 원소들의 비는 바뀌지 않으므로, [§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="r497e" }에 의하여 $h$가 morphism $X\rightarrow\mathbb{P}^1$을 정의한다고 할 수 있다. 여기에 [§Albanese variety와 irregular surface, ⁋보조정리 6](/ko/math/algebraic_surfaces/albanese_varieties#lem6){: data-lid="66i6f" }을 적용하면 smooth projective curve $B$와 전사인 morphism $\varphi:X\rightarrow B$가 존재하여 $h\in\mathbb{C}(B)$이고, $\mathbb{C}(X)$의 원소로서 $\mathbb{C}(B)$ 위에서 algebraic인 것은 모두 $\mathbb{C}(B)$에 속한다. 

$P_n(X)\geq1$인 $n$과 $0\neq s\in H^0(X,nK_X)$를 고정하자. $t\in H^0(X,nK_X)$에 대하여 $s_0s,s_1s,s_0t\in H^0(X,(n+n_0)K_X)$이므로 $h$와 $f=t/s$는 모두 $H^0(X,(n+n_0)K_X)$의 원소들의 비이다. $d=1$이므로 $h$와 $f$는 algebraically dependent이고, $h$는 상수가 아니므로 $f$는 $\mathbb{C}(h)$ 위에서 algebraic이다. 따라서 $f\in\mathbb{C}(B)$이다. $D$를 $s$의 divisor라 하면 $t$가 regular이므로 $\varphi^\ast\operatorname{div}(f)+D\geq0$이고, $f$의 pole들의 divisor의 $\varphi$에 의한 pullback은 $D$ 이하이다. $N$을 $\varphi^\ast N\leq D$를 만족하는 $B$ 위의 가장 큰 effective divisor라 하면 $t\mapsto t/s$는 단사인 선형사상 $H^0(X,nK_X)\rightarrow H^0(B,\mathcal{O}_B(N))$을 준다. $F$를 $\varphi$의 fiber의 class, $H$를 ample divisor라 하면

$$(\deg N)(F\cdot H)=\varphi^\ast N\cdot H\leq D\cdot H=n(K_X\cdot H)$$

이므로 $P_n(X)\leq1+\deg N\leq1+n(K_X\cdot H)/(F\cdot H)$이다. 
:::

같은 정의를 genus $g$인 curve $C$에 적용하면 $P_n(C)=h^0(C,nK_C)$는 $g=0$일 때 모두 $0$이고, $g=1$일 때 모두 $1$이며, $g\geq2$이면 $P_1(C)=g$이고 $n\geq2$일 때 $(2n-1)(g-1)$이다. 따라서 $\kappa(C)$는 각각 $-\infty$, $0$, $1$이고, $\kappa$는 curve를 universal cover가 $\mathbb{P}^1$, $\mathbb{C}$, unit disk인 세 부류로 나눈다. 

::: 예시 2
$C_1$과 $C_2$를 smooth projective curve라 하면 Künneth formula에 의하여 $H^0(C_1\times C_2,nK)=H^0(C_1,nK_{C_1})\otimes H^0(C_2,nK_{C_2})$이므로

$$P_n(C_1\times C_2)=P_n(C_1)P_n(C_2),\qquad\kappa(C_1\times C_2)=\kappa(C_1)+\kappa(C_2)$$

이다. 가령 $g(C_1)=2$이면 $n\geq2$일 때 $P_n(C_1\times C_2)$는 $C_2$의 genus가 $0,1,2$인 것에 따라 각각 $0$, $2n-1$, $(2n-1)^2$이고, $\kappa(C_1\times C_2)$는 $-\infty$, $1$, $2$이다. 
:::

Curve에서는 $P_1(C)=0$이면 이미 $\kappa(C)=-\infty$이다. 곡면에서는 그렇지 않다. [§Albanese variety와 irregular surface, ⁋예시 14](/ko/math/algebraic_surfaces/albanese_varieties#ex14){: data-lid="hzbbx" }에서 $b=1$인 surface는 $P_1(X)=0$이지만 $P_2(X)\geq1$을 만족한다. 

Pluricanonical form은 dominant rational map을 따라 pullback할 수 있으므로 plurigenera는 다음과 같이 비교된다. 

::: 명제 3
Surface 사이의 dominant rational map $\varphi:Y\dashrightarrow X$가 존재하면, 모든 $n\geq1$에 대하여 $P_n(X)\leq P_n(Y)$이고 $\kappa(X)\leq\kappa(Y)$이다. 
:::
::: 증명
[§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="a36kw" }에 의하여 $Y$를 blowup하여 $\varphi$가 전사인 morphism이라 할 수 있다. $\mathbb{C}(Y)$는 $\mathbb{C}(X)$의 finite separable extension이므로 $\varphi$는 $Y$의 어떤 nonempty open subset에서 étale이다. 따라서 $\varphi^\ast:H^0(X,nK_X)\rightarrow H^0(Y,nK_Y)$는 단사이다. 
:::

## Canonical divisor의 부호

앞선 글들의 결과를 Kodaira dimension으로 적으면 다음과 같다. 

::: 명제 4
다음이 성립한다. 

1. $X$가 ruled surface이면 $\kappa(X)=-\infty$이다. 
2. $X$가 minimal surface이고 $K_X$가 nef가 아니면 $X$는 ruled surface이다. 
:::
::: 증명
1은 [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="y7frc" }이다. 2의 가정 아래에서 [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="llywc" }에 의하여 $X\cong\mathbb{P}^2$이거나, 모든 closed point 위의 fiber가 $\mathbb{P}^1$과 isomorphic한 morphism $X\rightarrow B$가 존재한다. $\mathbb{P}^2$는 $\mathbb{P}^1\times\mathbb{P}^1$과 birational하고, 둘째 경우에는 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 3](/ko/math/algebraic_surfaces/ruled_surfaces#thm3){: data-lid="focf9" }에 의하여 $X$가 $B\times\mathbb{P}^1$과 birational하다. 
:::

이제 $K_X$가 nef라 하자. 그럼 $K_X^2\geq0$이다. ([§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="xrf1p" }) Riemann–Roch 정리에 의하여

$$\rchi(\mathcal{O}_X(nK_X))=\frac{n(n-1)}{2}K_X^2+\rchi(\mathcal{O}_X)\tag{1}$$

이므로, $K_X^2$이나 $\rchi(\mathcal{O}_X)$가 양수이면 이로부터 section을 얻을 수 있다. 

::: 명제 5
$X$를 $K_X$가 nef인 surface라 하자. 

1. $\kappa(X)=2$인 것은 $K_X^2>0$인 것과 동치이다. 
2. $K_X^2+\rchi(\mathcal{O}_X)\geq1$이면 $P_2(X)\geq1$이다. 
:::
::: 증명
$H$를 ample divisor라 하자. $K_X$가 nef이므로 $K_X\cdot H\geq0$이다. 

1. $K_X^2>0$이라 하자. $K_X\cdot H=0$이면 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 10](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop10){: data-lid="uff9e" }에 의하여 $K_X^2\leq0$이므로 $K_X\cdot H>0$이다. 따라서 $n\geq2$이면 $h^2(nK_X)=h^0((1-n)K_X)=0$이고, 식 (1)에 의하여

    $$P_n(X)\geq\frac{n(n-1)}{2}K_X^2+\rchi(\mathcal{O}_X)$$

    이다. [명제 1](#prop1){: data-lid="eknrq" }에 의하여 $\kappa(X)=2$이다. 

    거꾸로 $\kappa(X)=2$라 하고 $\varphi_{nK}(X)$가 $2$차원인 $n$을 택하자. $\lvert nK_X\rvert$의 모든 원소에 포함되는 가장 큰 effective divisor를 $Z$라 하고 $M=nK_X-Z$라 하면, $\lvert M\rvert$도 같은 rational map을 정의하고 fixed component를 갖지 않는다. [§Rational map의 해소, ⁋명제 1](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#prop1){: data-lid="12opx" }에 의하여 $\lvert M\rvert$에는 공통의 component를 갖지 않는 두 원소가 존재하고 $M^2\geq0$이다. $M^2=0$이면 이 두 원소는 만나지 않으므로 $\lvert M\rvert$는 base point를 갖지 않고, $M$은 morphism $\varphi_{nK}$에 의한 $\mathcal{O}(1)$의 pullback이다. 그러나 이 때 $M^2$은 $\varphi_{nK}(X)$의 degree와 $X\rightarrow\varphi_{nK}(X)$의 degree의 곱이므로 양수가 되어 모순이다. 따라서 $M^2>0$이다. 임의의 curve $C$에 대하여 $C$를 포함하지 않는 $\lvert M\rvert$의 원소가 있으므로 $M\cdot C\geq0$이고, $K_X$는 nef이므로

    $$n^2K_X^2=nK_X\cdot M+nK_X\cdot Z\geq nK_X\cdot M=M^2+Z\cdot M\geq M^2>0$$

    이다. 

2. $P_2(X)=0$이라 가정하자. 식 (1)에 $n=2$를 대입하면 $h^0(-K_X)=h^2(2K_X)\geq K_X^2+\rchi(\mathcal{O}_X)\geq1$이므로 effective divisor $D\sim-K_X$가 존재한다. $D\cdot H=-K_X\cdot H\leq0$이므로 $D=0$이고 $K_X\sim0$이다. 그럼 $P_2(X)=1$이므로 모순이다. 
:::

$q(X)=p_g(X)=0$이면 $\rchi(\mathcal{O}_X)=1$이므로, 이 경우의 둘째 결과는 [§Castelnuovo의 rationality 판정법, ⁋보조정리 2](/ko/math/algebraic_surfaces/castelnuovo_rationality#lem2){: data-lid="9jxp7" }에서 본 것이다. 

$p_g(X)\geq1$이면 $0$이 아닌 holomorphic 2-form의 거듭제곱에 의하여 모든 $n$에 대하여 $P_n(X)\geq1$이다. 그러므로 [명제 5](#prop5){: data-lid="ly7ah" }를 적용할 수 없고 $P_n(X)\geq1$이 분명하지도 않은 것은 $p_g(X)=0$이고 $K_X^2+\rchi(\mathcal{O}_X)\leq0$인 경우뿐이다. $K_X^2\geq0$이고 $\rchi(\mathcal{O}_X)=1-q(X)$이므로 이 때 $q(X)\geq1$이고, [§Albanese variety와 irregular surface, ⁋명제 13](/ko/math/algebraic_surfaces/albanese_varieties#prop13){: data-lid="kv2aa" }에 의하여

$$q(X)=1,\qquad K_X^2=\rchi(\mathcal{O}_X)=e(X)=0\tag{2}$$

이다. 그럼 식 (1)에 의하여 모든 $n$에 대하여 $\rchi(\mathcal{O}_X(nK_X))=0$이므로 Riemann–Roch 정리는 아무것도 알려 주지 않는다. 이제부터 $K_X$가 nef이고 $p_g(X)=0$, $q(X)=1$이라 하고, $\alpha:X\rightarrow B$를 $X$의 Albanese fibration이라 하자. $B$는 타원곡선이고, 같은 명제에 의하여 $\alpha$의 모든 fiber는 어떤 irreducible curve의 양의 정수배이다. 

## Albanese fibration의 fiber

$\alpha$의 fiber들에 대한 더 자세한 정보는 $e(X)=0$이라는 것에서 나온다. 이를 위해 fiber들로부터 $X$의 Euler number를 계산하자. $b\in B$ 위의 fiber를 $F_b=\alpha^\ast b$라 하고, $e(F_b)$는 그 underlying space의 Euler number를 뜻한다. 

::: 보조정리 6
$\varphi:X\rightarrow B$를 surface에서 smooth projective curve로의 전사인 morphism이라 하고, 유한개의 점을 제외한 $B$의 점 위의 fiber가 smooth이고 connected라 하자. 그 가운데 하나를 $F$라 하면

$$e(X)=e(B)e(F)+\sum_{b\in B}\bigl(e(F_b)-e(F)\bigr)$$

이다. 
:::
::: 증명
$S\subset B$를 $F_b$가 smooth가 아닌 점들의 유한집합이라 하고, $U=\varphi^{-1}(B\setminus S)$, $Z=\bigcup_{b\in S}F_b$라 하자. $Z$는 compact space $X$의 closed subset이고 $U$는 그 complement이므로 exact sequence

$$\cdots\rightarrow H^i_c(U;\mathbb{Q})\rightarrow H^i(X;\mathbb{Q})\rightarrow H^i(Z;\mathbb{Q})\rightarrow H^{i+1}_c(U;\mathbb{Q})\rightarrow\cdots$$

가 존재한다. $U$는 oriented $4$-manifold이므로 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋보조정리 13](/ko/math/algebraic_topology/Poincare_duality#lem13){: data-lid="fw8mr" }에 의하여 $H^i_c(U;\mathbb{Q})\cong H_{4-i}(U;\mathbb{Q})$이고, 따라서 $e(X)=e(U)+e(Z)$이다. 같은 논증을 $B$에 적용하면 $e(B\setminus S)=e(B)-\lvert S\rvert$이다. $\varphi$는 $U$에서 proper submersion이므로 Ehresmann의 정리에 의하여 $U\rightarrow B\setminus S$는 $F$를 fiber로 갖는 fiber bundle이고, $e(U)=e(B\setminus S)e(F)$이다. 이들을 합하면 원하는 식을 얻는다. 
:::

$B$가 타원곡선이면 우변의 첫 항은 $0$이다. 우리의 $\alpha$에 대해서는 나머지 항들이 모두 $0$ 이상이므로, $e(X)=0$에 의하여 이들은 하나하나 $0$이어야 한다. 

::: 명제 7
$X$를 $K_X$가 nef이고 $p_g(X)=0$, $q(X)=1$인 surface, $\alpha:X\rightarrow B$를 그 Albanese fibration이라 하고, $g$를 smooth fiber $F$의 genus라 하자. 그럼 $g\geq1$이고 다음이 성립한다. 

1. $g\geq2$이면 $\alpha$의 모든 fiber는 genus $g$인 smooth curve이다. 
2. $g=1$이면 $\alpha$의 모든 fiber는 genus $1$인 smooth curve의 양의 정수배이다. 
:::
::: 증명
$F^2=0$이므로 $2g-2=K_X\cdot F\geq0$이고 $g\geq1$이다. $F_b=mC$라 하고 $C$를 irreducible curve라 하자. $C^2=0$이므로 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="qg7ze" }에 의하여

$$2p_a(C)-2=K_X\cdot C=\frac{2g-2}{m}\tag{3}$$

이다. $\nu:C^\nu\rightarrow C$를 normalization, $r_x$를 $\nu^{-1}(x)$의 점의 개수, $\delta_x$를 $\nu_\ast\mathcal{O}_{C^\nu}/\mathcal{O}_C$의 $x$에서의 length라 하자. $C$는 유한개의 $x$마다 $C^\nu$의 $r_x$개의 점을 하나로 붙인 것이고 $p_a(C)=g(C^\nu)+\sum_x\delta_x$이므로

$$e(C)=2-2g(C^\nu)-\sum_x(r_x-1)=2-2p_a(C)+\sum_x(2\delta_x-r_x+1)$$

이다. $\nu^{-1}(x)$의 점들에서의 함숫값은 $\nu_\ast\mathcal{O}_{C^\nu}$의 $x$에서의 stalk에서 $\mathbb{C}^{r_x}$로의 전사를 주고 이 때 $\mathcal{O}_{C,x}$의 image는 diagonal이므로, $\delta_x\geq r_x-1$이다. 따라서 $e(C)\geq2-2p_a(C)+\sum_x\delta_x$이고, 식 (3)에 의하여

$$e(F_b)=e(C)\geq2-2p_a(C)=\frac{2-2g}{m}\geq2-2g=e(F)$$

이다. [보조정리 6](#lem6){: data-lid="wtkmj" }에서 $e(X)=e(B)=0$이므로 모든 $b$에 대하여 등호가 성립한다. 첫째 부등식의 등호로부터 모든 $\delta_x$는 $0$이고 $C$는 smooth이며, 둘째 부등식의 등호로부터 $g=1$이거나 $m=1$이다. $g=1$이면 식 (3)에 의하여 $g(C)=1$이다. 
:::

## Fiber의 genus가 1인 경우

$g=1$이면 $K_X\cdot F=0$이므로 pluricanonical form의 divisor는 fiber들의 component로 이루어진다. 따라서 $nK_X$의 section은 $B$ 위의 line bundle의 section으로 바뀌고, 문제는 이 line bundle을 찾는 것이다. 

::: 명제 8
[명제 7](#prop7){: data-lid="7jy0l" }에서 $g=1$이라 하고, multiplicity가 $2$ 이상인 fiber들을 $F_{b_i}=m_iC_i$, $m_i\geq2$, $1\leq i\leq s$라 하자. 

1. $B$ 위의 degree $0$인 divisor $M\not\sim0$이 존재하여 $K_X\sim\alpha^\ast M+\sum_i(m_i-1)C_i$이다. 따라서 $n\geq1$에 대하여

    $$P_n(X)=h^0\Bigl(B,nM+\sum_{i=1}^s\Bigl\lfloor\frac{n(m_i-1)}{m_i}\Bigr\rfloor b_i\Bigr)$$

    이다. 
2. $s\geq1$이면 $P_2(X)=s$이고 $\kappa(X)=1$이다. 
3. $s=0$이면 $4M\sim0$이거나 $6M\sim0$이다. 따라서 $P_4(X)=1$이거나 $P_6(X)=1$이고, $\kappa(X)=0$이다. 
:::
::: 증명
1. 먼저 $B$ 위의 divisor $A$와 정수 $l_i\geq0$에 대하여

    $$h^0\Bigl(X,\alpha^\ast A+\sum_il_iC_i\Bigr)=h^0\Bigl(B,A+\sum_i\Bigl\lfloor\frac{l_i}{m_i}\Bigr\rfloor b_i\Bigr)\tag{4}$$

    임을 보이자. 좌변의 $0$이 아닌 section은 $\operatorname{div}(f)+\alpha^\ast A+\sum_il_iC_i\geq0$인 $f\in\mathbb{C}(X)$이다. $f$는 유한개를 제외한 모든 fiber 위에서 pole을 갖지 않으므로 그 위에서 상수이고, $\alpha_\ast\mathcal{O}_X=\mathcal{O}_B$이므로 $f\in\mathbb{C}(B)$이다. $f$가 $b_i$에서 order $k$를 갖고 $A$의 $b_i$에서의 계수가 $a$이면 $C_i$에서의 조건은 $m_i(k+a)+l_i\geq0$, 곧 $k+a+\lfloor l_i/m_i\rfloor\geq0$이고, 다른 점에서의 조건은 양변에서 같다. 

    $b\in B$에 대하여 $F_b=mC$라 하자. $\rchi(\mathcal{O}_X)=0$이고 $C^2=K_X\cdot C=0$이므로 $\rchi(\mathcal{O}_X(-C))=0$이고, $h^0(-C)=0$이므로 $h^0(K_X+C)=h^2(-C)=h^1(-C)$이다. $H^0(X,\mathcal{O}_X)\rightarrow H^0(C,\mathcal{O}_C)$는 isomorphism이므로 $H^1(X,\mathcal{O}_X(-C))$는 restriction $H^1(X,\mathcal{O}_X)\rightarrow H^1(C,\mathcal{O}_C)$의 kernel이다. $\alpha_\ast\mathcal{O}_X=\mathcal{O}_B$에 의하여 $\alpha^\ast:H^1(B,\mathcal{O}_B)\rightarrow H^1(X,\mathcal{O}_X)$는 단사이고, 두 공간의 차원은 모두 $1$이므로 이는 isomorphism이다. $C$는 $\alpha$에 의하여 한 점으로 보내지므로 이 restriction은 $0$이다. 따라서

    $$h^0(X,K_X+C)=1\tag{5}$$

    이다. 

    $(K_X+C)\cdot F=0$이므로 $\lvert K_X+C\rvert$의 원소의 component들은 모두 fiber에 포함되고, 모든 fiber는 하나의 irreducible curve의 배수이다. $m=1$인 $b$ 하나를 택하여 이를 적용하면, $B$ 위의 어떤 divisor $M$과 정수 $0\leq k_i<m_i$에 대하여 $K_X\sim\alpha^\ast M+\sum_ik_iC_i$이다. 식 (4)에 의하여 $h^0(B,M)=p_g(X)=0$이므로 $M\not\sim0$이다. 만일 $k_i\leq m_i-2$이면 다시 식 (4)에 의하여 $h^0(X,K_X+C_i)=h^0(B,M)=0$이므로 식 (5)에 모순이다. 따라서 모든 $i$에 대하여 $k_i=m_i-1$이다. 

    $b\neq b_1,\ldots,b_s$이면 식 (4)와 (5)에 의하여 $h^0(B,M+b)=1$이다. $\deg(M+b)\leq0$이면 이는 $M+b\sim0$이라는 것인데, $B$의 genus가 $1$이므로 서로 다른 두 점은 linearly equivalent하지 않고 따라서 이러한 $b$는 많아야 하나이다. 그러므로 $\deg(M+b)\geq1$이고, 이 때 $h^0(B,M+b)=\deg(M+b)$이므로 $\deg M=0$이다. $P_n(X)$의 식은 식 (4)에 $A=nM$, $l_i=n(m_i-1)$을 대입한 것이다. 

2. $m_i\geq2$이므로 $\lfloor2(m_i-1)/m_i\rfloor=1$이다. 따라서 $P_2(X)$는 타원곡선 $B$ 위의 degree $s\geq1$인 divisor의 $h^0$이고, 이는 $s$이다. 일반적으로

    $$d_n=\sum_{i=1}^s\Bigl\lfloor\frac{n(m_i-1)}{m_i}\Bigr\rfloor$$

    이라 하면 $n\geq2$일 때 $d_n\geq1$이므로 $P_n(X)=d_n$이고, $d_n$과 $n\sum_i(1-1/m_i)$의 차이는 $s$보다 작다. [명제 1](#prop1){: data-lid="qr6nq" }에 의하여 $\kappa(X)=1$이다. 

3. $s=0$이면 $\alpha$는 genus $1$인 smooth curve의 family이고 $K_X\sim\alpha^\ast M$이다. $\omega_B\cong\mathcal{O}_B$이므로 $\mathbb{E}=\alpha_\ast\omega_{X/B}\cong\alpha_\ast\omega_X\cong\mathcal{O}_B(M)$이다. $\mathbb{E}^{\otimes4}$이나 $\mathbb{E}^{\otimes6}$이 $0$이 아닌 section을 가짐을 보이면 충분하다. $\deg M=0$이므로 이러한 section은 zero를 갖지 않고, 따라서 $4M\sim0$이거나 $6M\sim0$이기 때문이다. 

    $\alpha$가 smooth이므로 étale이고 전사인 morphism $T\rightarrow B$가 존재하여 $X_T=X\times_BT\rightarrow T$는 section $\sigma$를 갖는다. [\[곡선의 모듈라이\] §타원곡선의 moduli stack, ⁋정리 2](/ko/math/moduli_of_curves/elliptic_curves#thm2){: data-lid="lsi9c" }에 의하여 $(X_T,\sigma)$는 $\mathbb{E}\vert_T$의 $4$제곱과 $6$제곱의 section $a_4$와 $a_6$을 정의하고, 모든 fiber가 smooth이므로 $4a_4^3+27a_6^2$은 $T$의 어떤 점에서도 $0$이 되지 않는다. 구체적으로, $\mathbb{E}$의 local generator $\eta$에 대하여 $a_4=a\eta^4$, $a_6=b\eta^6$이고, $a$와 $b$는 각각의 fiber를 $\eta=\dd{x}/2y$이도록 $\y^2=\x^3+a\x+b$로 적었을 때의 계수이다. 이들은 fiber $C$와 marked point $p\in C$, 그리고 $\eta\vert_C$에 의하여 결정된다. ([\[곡선의 모듈라이\] §타원곡선의 moduli stack, ⁋명제 1](/ko/math/moduli_of_curves/elliptic_curves#prop1){: data-lid="z2yiw" }) 

    그런데 $C$의 다른 점 $p'$에 대하여 $p$를 $p'$으로 옮기는 $C$의 translation은 $\eta\vert_C$를 보존하므로, 이 계수들은 $p$에 의존하지 않는다. 따라서 $a_4$와 $a_6$의 $T\times_BT$로의 두 pullback은 모든 점에서 같고, $T\times_BT$는 reduced이므로 서로 같다. 그러므로 $a_4$와 $a_6$은 $B$ 위의 $\mathbb{E}^{\otimes4}$와 $\mathbb{E}^{\otimes6}$의 section으로 내려가고, 둘 중 적어도 하나는 $0$이 아니다. 

    $nM\sim0$이면 $P_n(X)=1$이고 그렇지 않으면 $P_n(X)=0$이므로, $\kappa(X)=0$은 [명제 1](#prop1){: data-lid="cxghj" }에서 나온다. 
:::

셋째 결과에서 $M\not\sim0$이므로 $M$의 $\Pic(B)$에서의 order는 $2,3,4,6$ 중 하나이다. 이 수들은 타원곡선의 원점을 보존하는 automorphism의 $1$이 아닌 order들과 같고, 여기에서는 $a_4$와 $a_6$의 weight로부터 나왔다. 

## Fiber의 genus가 2 이상인 경우

$g\geq2$이면 [명제 7](#prop7){: data-lid="8v6i1" }에 의하여 $\alpha$는 smooth curve의 family이고, 그 base의 universal cover는 $\mathbb{C}$이다. $\mathbb{C}$ 위에서는 fiber들의 period matrix가 변할 수 없으므로 모든 fiber가 서로 isomorphic하고, 따라서 $X$는 $B$의 적당한 étale cover로 pullback하면 product가 된다. 

::: 명제 9
[명제 7](#prop7){: data-lid="oxq8u" }에서 $g\geq2$라 하자. 그럼 타원곡선 $B'$과 $B'$의 translation들로 이루어진 finite group $G$, 그리고 $F$ 위의 $G$의 faithful action이 존재하여 $B'/G\cong B$, $F/G\cong\mathbb{P}^1$이고

$$X\cong(B'\times F)/G,\qquad\lambda\cdot(b',x)=(b'+\lambda,\lambda x)$$

이다. 이 때 $\alpha$는 첫째 성분으로의 projection이 유도하는 morphism이다. 
:::
::: 증명
**모든 fiber는 서로 isomorphic하다.** $u:\mathbb{C}\rightarrow B$를 universal cover라 하고 $z\in\mathbb{C}$에 대하여 $F_z=F_{u(z)}$로 적자. $\mathbb{C}$는 simply connected이므로, $H_1(F_z;\mathbb{Z})$의 symplectic basis $a_j(z),b_j(z)$를 $z$에 대하여 locally constant하게 택할 수 있다. $\tau(z)$를 이에 대한 period matrix라 하자. ([\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋정리 2](/ko/math/moduli_of_curves/torelli_theorem#thm2){: data-lid="3rpvm" }) 

$\tau$가 holomorphic임을 보이자. $\alpha_\ast\omega_X$는 rank $g$의 vector bundle이고 그 fiber는 $H^0(F_b,\omega_{F_b})$이므로 ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="gxseu" }), $\mathbb{C}$의 작은 disk $\Delta$에 대하여 $X\times_B\Delta$ 위의 holomorphic 2-form $\Omega_1,\ldots,\Omega_g$가 존재하여 모든 $z\in\Delta$에서 그 image가 $H^0(F_z,\omega_{F_z})$의 basis이다. 각각의 점의 근방에서 $\Omega_i=\dd{z}\wedge\theta_i$로 적으면 holomorphic 1-form $\theta_i$는 $\dd{z}$의 배수를 더하는 것을 무시하고 유일하므로, $\theta_i\vert_{F_z}$는 $F_z$ 전체에서 잘 정의되고 이것이 $\Omega_i$의 image이다. $\gamma_z$를 $a_j(z)$나 $b_j(z)$ 가운데 하나를 나타내고 $z$에 smooth하게 의존하는 cycle이라 하고 $f(z)=\int_{\gamma_z}\theta_i$라 하면, $f$는 연속이다. $\Gamma$를 $\Delta$ 안의 삼각형의 boundary라 하면 $\Gamma$ 위의 $\gamma_z$들의 합집합은 삼각형 위의 $\gamma_z$들의 합집합의 boundary이다. $\Omega_i$는 complex surface 위의 holomorphic 2-form이므로 $\dd{\Omega_i}=0$이고, Stokes 정리에 의하여

$$\int_\Gamma f(z)\dd{z}=\int_{\bigcup_{z\in\Gamma}\gamma_z}\Omega_i=0$$

이다. 따라서 [\[복소해석학\] §Cauchy 적분공식, ⁋정리 8](/ko/math/complex_analysis/cauchy_integral_formula#thm8){: data-lid="bi712" }에 의하여 $f$는 holomorphic이다. $\tau$는 $\theta_i$들의 $a_j$ 위의 적분들의 행렬의 inverse와 $b_j$ 위의 적분들의 행렬로부터 얻어지므로 holomorphic이다. 

$v\in\mathbb{R}^g\setminus\{0\}$에 대하여 $h_v(z)=v\cdot\tau(z)v$는 entire function이고, $\tau(z)$의 허수부는 positive definite이므로 $h_v$의 허수부는 양수이다. 그럼 $\lvert e^{ih_v}\rvert<1$이므로 [\[복소해석학\] §Cauchy 적분공식, ⁋따름정리 5](/ko/math/complex_analysis/cauchy_integral_formula#cor5){: data-lid="qgvvc" }에 의하여 $e^{ih_v}$은 상수이고, 따라서 $h_v$도 상수이다. Symmetric matrix $\tau(z)$의 성분들은 이러한 $h_v$들의 일차결합이므로 $\tau$는 상수이고, 모든 fiber의 Jacobian은 principally polarized abelian variety로서 서로 isomorphic하다. [\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋정리 16](/ko/math/moduli_of_curves/torelli_theorem#thm16){: data-lid="p034n" }에 의하여 모든 $F_b$는 $F$와 isomorphic하다. 

**Étale cover 위에서 $X$는 product이다.** $B$ 위의 두 family $B\times F$와 $X$에 대하여 $I=\operatorname{Isom}_B(B\times F,X)$라 하자. $g\geq2$이므로 이는 $B$ 위에서 finite이고 unramified이다. ([\[곡선의 모듈라이\] §Stable reduction 정리, ⁋따름정리 9](/ko/math/moduli_of_curves/stable_reduction#cor9){: data-lid="6nots" }) $b\in B$ 위의 $I$의 fiber는 $F$에서 $F_b$로의 isomorphism들로 이루어지고, 그 개수는 $b$에 의존하지 않는 $\lvert\Aut(F)\rvert$이다. $B$는 reduced이므로 $I\rightarrow B$는 flat이고 따라서 étale이다. $B'$을 $I$의 connected component라 하면, $\nu:B'\rightarrow B$는 connected finite étale cover이다. $B=\mathbb{C}/\Lambda$라 하면 $\nu$는 finite index subgroup $\Lambda'\subseteq\Lambda$에 대한 $\mathbb{C}/\Lambda'\rightarrow\mathbb{C}/\Lambda$이고, $B'$은 타원곡선이며 $B=B'/G$, $G=\Lambda/\Lambda'$이다. $b'\in B'\subseteq I$가 나타내는 isomorphism을 $\psi_{b'}:F\rightarrow F_{\nu(b')}$이라 하면

$$B'\times F\rightarrow X\times_BB';\qquad(b',x)\mapsto(\psi_{b'}(x),b')$$

은 isomorphism이다. 

**$G$의 action.** $\lambda\in G$는 $X\times_BB'$에 $(y,b')\mapsto(y,b'+\lambda)$로 작용하고 그 quotient는 $X$이다. 위의 isomorphism으로 이를 $B'\times F$ 위의 action으로 옮기면

$$\lambda\cdot(b',x)=\bigl(b'+\lambda,\psi_{b'+\lambda}^{-1}\psi_{b'}(x)\bigr)$$

이다. $\sigma\in\Aut(F)$에 대하여 $\psi_{b'+\lambda}^{-1}\psi_{b'}=\sigma$인 $b'$들은 $B'$의 closed subset을 이루고, $\Aut(F)$는 유한집합이며 $B'$은 connected이므로 $\psi_{b'+\lambda}^{-1}\psi_{b'}$은 $b'$에 의존하지 않는다. 이를 $\phi(\lambda)$라 하면 $\phi:G\rightarrow\Aut(F)$는 homomorphism이고 $X\cong(B'\times F)/G$이다. $B'$을 $B'/\ker\phi$로, $G$를 $G/\ker\phi$로 바꾸면 $\phi$는 단사이다. 

**$F/G$의 genus.** $B'\times F\rightarrow X$는 étale이므로 $H^0(X,K_X)$는 $H^0(B'\times F,K)=\mathbb{C}\dd{z}\otimes H^0(F,\omega_F)$의 $G$-invariant subspace이다. $\dd{z}$는 translation에 의하여 보존되므로 이는 $H^0(F,\omega_F)^G\cong H^0(F/G,\omega_{F/G})$이고, $p_g(X)=0$이므로 $F/G$의 genus는 $0$이다. 
:::

이 상황을 하나의 diagram으로 나타내면 다음과 같다. 

{% diagram Math/Algebraic_Surfaces/Enriques_Theorem-1.svg width="16.03em" alt="Surface X를 product B'×F의 quotient로 나타내는 commutative diagram" %}

세로 방향의 morphism은 모두 $G$에 의한 quotient이고, 왼쪽과 가운데의 것은 étale이다. 오른쪽의 $\pi$는 $\mathbb{P}^1$로의 morphism이고 $F$의 genus가 $0$이 아니므로 branch point를 갖는다. $X$의 pluricanonical form은 이 branch point들로부터 계산된다. 

::: 명제 10
$F$를 genus가 $1$ 이상인 smooth projective curve라 하고, finite group $G$가 $F$에 faithful하게 작용하여 $F/G\cong\mathbb{P}^1$이라 하자. $\pi:F\rightarrow F/G$의 branch point들을 $p_1,\ldots,p_s$, $p_i$ 위의 점의 stabilizer의 order를 $r_i\geq2$라 하고

$$d_n=-2n+\sum_{i=1}^s\Bigl\lfloor n\Bigl(1-\frac{1}{r_i}\Bigr)\Bigr\rfloor$$

이라 하자. 그럼 $\dim H^0(F,nK_F)^G=\max\{0,d_n+1\}$이고, $d_2,d_3,d_4,d_6$ 중 적어도 하나는 $0$ 이상이다. 
:::
::: 증명
$t$를 $\mathbb{P}^1$의 좌표라 하자. $(\pi^\ast\dd{t})^{\otimes n}$은 $G$-invariant이고 $F$ 위의 $G$-invariant 유리함수는 $\mathbb{P}^1$ 위의 유리함수의 pullback이므로, $nK_F$의 $G$-invariant rational section은 $nK_{\mathbb{P}^1}$의 rational section $\bar{\eta}$의 pullback $\pi^\ast\bar{\eta}$이다. $p_i$를 중심으로 하는 좌표 $t_i$에 대하여, $p_i$ 위의 점에서 $\pi^\ast t_i=w^{r_i}$인 좌표 $w$를 택하자. ([\[리만 곡면\] §군의 작용과 몫, ⁋정리 3](/ko/math/riemann_surfaces/group_actions#thm3){: data-lid="sxv9i" }) 그럼

$$\pi^\ast\bigl(t_i^k\dd{t_i}^{\otimes n}\bigr)=r_i^nw^{r_ik+n(r_i-1)}\dd{w}^{\otimes n}$$

이므로, $\bar{\eta}$가 $p_i$에서 order $k$를 가질 때 $\pi^\ast\bar{\eta}$가 $p_i$ 위의 점에서 regular인 것은 $k\geq-n(1-1/r_i)$, 곧 $k\geq-\lfloor n(1-1/r_i)\rfloor$인 것과 같다. Branch point가 아닌 점에서의 조건은 $k\geq0$이다. 따라서 $H^0(F,nK_F)^G$는 $\mathbb{P}^1$ 위의 degree $d_n$인 line bundle의 section들의 공간이고, 첫째 주장을 얻는다. 

[\[리만 곡면\] §군의 작용과 몫, ⁋따름정리 4](/ko/math/riemann_surfaces/group_actions#cor4){: data-lid="d9s49" }에 의하여

$$0\leq2g(F)-2=\lvert G\rvert\Bigl(-2+\sum_{i=1}^s\Bigl(1-\frac{1}{r_i}\Bigr)\Bigr)\tag{6}$$

이므로 $\sum_i(1-1/r_i)\geq2$이고, 각 항은 $1$보다 작으므로 $s\geq3$이다. $s\geq4$이면 $d_2=-4+s\geq0$이다. $s=3$이라 하고 $r_1\leq r_2\leq r_3$이라 하면 $1/r_1+1/r_2+1/r_3\leq1$이다. $r\geq n$일 때 $\lfloor n(1-1/r)\rfloor=n-1$이라는 것을 사용하여 다음의 세 경우를 확인하면 된다. 

- $r_1\geq3$이면 $d_3=-6+2+2+2=0$이다. 
- $r_1=2$이고 $r_2\geq4$이면 $d_4=-8+2+3+3=0$이다. 
- $r_1=2$이고 $r_2\leq3$이면 $1/r_2+1/r_3\leq1/2$에서 $r_2=3$, $r_3\geq6$이고, $d_6=-12+3+4+5=0$이다. 
:::

[명제 9](#prop9){: data-lid="mzby9" }의 $X$에서 $H^0(X,nK_X)$는 $\mathbb{C}\dd{z}^{\otimes n}\otimes H^0(F,nK_F)$의 $G$-invariant subspace이므로, $P_n(X)=\max\{0,d_n+1\}$이다. $g\geq2$이면 식 (6)의 값은 양수이고, $d_n$과 $n(2g-2)/\lvert G\rvert$의 차이는 $s$보다 작다. 따라서 [명제 1](#prop1){: data-lid="hp9bh" }에 의하여 $\kappa(X)=1$이다. 

## Enriques의 정리

이제 모든 경우를 모을 수 있다. 

::: 정리 11
$X$를 $K_X$가 nef인 surface라 하자. 그럼 $P_1(X),P_2(X),P_3(X),P_4(X),P_6(X)$ 중 적어도 하나는 $1$ 이상이다. 따라서 $P_4(X)\geq1$이거나 $P_6(X)\geq1$이고, $P_{12}(X)\geq1$이며 $\kappa(X)\geq0$이다. 
:::
::: 증명
$0\neq s\in H^0(X,nK_X)$이면 $0\neq s^k\in H^0(X,knK_X)$이므로, $P_n(X)\geq1$이면 $P_{kn}(X)\geq1$이다. $1,2,4$는 $4$를, $3,6$은 $6$을 나누고 $4$와 $6$은 $12$를 나누므로 첫째 주장만 보이면 된다. 

$p_g(X)=P_1(X)=0$이라 하자. $q(X)=0$이면 $\rchi(\mathcal{O}_X)=1$이므로 [명제 5](#prop5){: data-lid="1ycub" }에 의하여 $P_2(X)\geq1$이다. $q(X)\geq1$이면 [§Albanese variety와 irregular surface, ⁋명제 13](/ko/math/algebraic_surfaces/albanese_varieties#prop13){: data-lid="te2w5" }에 의하여 $q(X)=1$이고 [명제 7](#prop7){: data-lid="pa0x2" }을 적용할 수 있다. Albanese fibration의 smooth fiber의 genus가 $1$이면 [명제 8](#prop8){: data-lid="yga32" }에 의하여 $P_2(X)$, $P_4(X)$, $P_6(X)$ 중 하나가 $1$ 이상이고, $2$ 이상이면 [명제 9](#prop9){: data-lid="6jwu0" }와 [명제 10](#prop10){: data-lid="0ovrp" }에 의하여 $P_2(X)$, $P_3(X)$, $P_4(X)$, $P_6(X)$ 중 하나가 $1$ 이상이다. 
:::

::: 정리 12 (Enriques)
Surface $X$에 대하여 다음은 모두 동치이다. 

1. $X$는 ruled surface이다. 
2. $\kappa(X)=-\infty$이다. 
3. $P_{12}(X)=0$이다. 
4. $P_4(X)=P_6(X)=0$이다. 
5. $X$는 canonical divisor가 nef인 minimal model을 갖지 않는다. 
:::
::: 증명
1에서 2가 나오는 것은 [명제 4](#prop4){: data-lid="4aty3" }이고, 2에서 3이 나오는 것은 정의이다. $P_4(X)\geq1$이거나 $P_6(X)\geq1$이면 $P_{12}(X)\geq1$이므로 3에서 4를 얻는다. 4를 가정하고 $X_0$을 $X$의 임의의 minimal model이라 하면 $P_4(X_0)=P_6(X_0)=0$이므로 [정리 11](#thm11){: data-lid="0a6k3" }에 의하여 $K_{X_0}$은 nef가 아니다. 이것이 5이다. 마지막으로 5를 가정하자. [§Minimal surface, ⁋정리 3](/ko/math/algebraic_surfaces/minimal_surfaces#thm3){: data-lid="5qjsa" }에 의하여 $X$의 minimal model $X_0$이 존재하고 $K_{X_0}$은 nef가 아니므로, [명제 4](#prop4){: data-lid="wu8im" }에 의하여 $X_0$은 ruled surface이다. $X$는 $X_0$과 birational하므로 $X$도 ruled surface이다. 
:::

$K_X$가 nef인 surface에서는 minimal model이 유일하므로, 이를 [정리 12](#thm12){: data-lid="whfmb" }와 합하면 다음을 얻는다. 

::: 따름정리 13
$X$를 surface라 하자. 

1. $\kappa(X)\geq0$이면 $X$의 minimal model $X_0$은 isomorphism을 무시하면 유일하고, $K_{X_0}$은 nef이며 $\operatorname{Bir}(X)\cong\Aut(X_0)$이다. 
2. $\kappa(X)=-\infty$이면 $X$의 임의의 minimal model은 $q(X)=0$일 때 $\mathbb{P}^2$이거나 $n\neq1$인 $\mathbb{F}_n$이고, $q(X)\geq1$일 때 genus가 $q(X)$인 curve 위의 geometrically ruled surface이다. 
3. $p_g(X)=0$이고 $q(X)\geq2$이면 $X$는 ruled surface이다. 
4. 어떤 smooth projective curve $C$에 대하여 dominant rational map $C\times\mathbb{P}^1\dashrightarrow X$가 존재하면 $X$는 ruled surface이다. 
:::
::: 증명
1. [정리 12](#thm12){: data-lid="e4r91" }에 의하여 $X$는 $K_{X_0}$이 nef인 minimal model $X_0$을 갖는다. 나머지는 [§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="53a2q" }을 $X_0$에 적용한 것이다. $X$와 $X_0$은 birational하므로 $\operatorname{Bir}(X)\cong\operatorname{Bir}(X_0)=\Aut(X_0)$이다. 

2. $X_0$을 $X$의 minimal model이라 하자. [정리 12](#thm12){: data-lid="9uks6" }에 의하여 $X_0$은 어떤 smooth projective curve $B$ 위의 ruled surface이고, [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="3pd7i" }에 의하여 $g(B)=q(X_0)=q(X)$이다. $q(X)=0$이면 $X_0$은 minimal rational surface이므로 [§Hirzebruch surface와 elementary transformation, ⁋따름정리 10](/ko/math/algebraic_surfaces/hirzebruch_surfaces#cor10){: data-lid="hpr4t" }을, $q(X)\geq1$이면 [§Hirzebruch surface와 elementary transformation, ⁋정리 9](/ko/math/algebraic_surfaces/hirzebruch_surfaces#thm9){: data-lid="orcns" }를 적용하면 된다. 

3. $X_0$을 $X$의 minimal model이라 하자. $K_{X_0}$이 nef이면 [§Albanese variety와 irregular surface, ⁋명제 13](/ko/math/algebraic_surfaces/albanese_varieties#prop13){: data-lid="a2dvi" }에 의하여 $q(X)=q(X_0)=1$이므로 모순이다. 따라서 [정리 12](#thm12){: data-lid="r8kk8" }에 의하여 $X$는 ruled surface이다. 

4. [명제 3](#prop3){: data-lid="77o8h" }에 의하여 $P_{12}(X)\leq P_{12}(C\times\mathbb{P}^1)=0$이다. 
:::

[정리 12](#thm12){: data-lid="nxzdu" }의 $12$는 더 작은 수로 바꿀 수 없고, 4의 두 조건 가운데 어느 하나도 뺄 수 없다. 

::: 예시 14
$F=\mathbb{C}/\mathbb{Z}[i]$라 하고, 타원곡선 $B'$의 order $4$인 점 $a$를 택하자. $G=\mathbb{Z}/4$의 generator가 $B'\times F$에

$$(z_1,z_2)\mapsto(z_1+a,iz_2)$$

로 작용한다고 하면 $G$의 identity가 아닌 원소는 fixed point를 갖지 않으므로 $X=(B'\times F)/G$는 surface이다. $B'\times F$의 canonical divisor는 $0$과 linearly equivalent하고 $B'\times F\rightarrow X$는 étale이므로 모든 curve $C\subset X$에 대하여 $K_X\cdot C=0$이고, 특히 $K_X$는 nef이다. $H^0(B'\times F,nK)$는 $(\dd{z_1}\wedge\dd{z_2})^{\otimes n}$으로 생성되고 $G$의 generator는 여기에 $i^n$으로 작용하므로

$$P_n(X)=\begin{cases}1&4\mid n\\0&4\nmid n\end{cases}$$

이다. 따라서 $P_6(X)=0$이지만 $X$는 ruled surface가 아니다. $F\rightarrow F/G$의 branch point는 셋이고 stabilizer의 order는 $2,4,4$이므로 ([\[리만 곡면\] §군의 작용과 몫, ⁋예시 5](/ko/math/riemann_surfaces/group_actions#ex5){: data-lid="pu3en" }), 이는 [명제 10](#prop10){: data-lid="cuwfh" }의 증명의 둘째 경우이고 $d_4=0$이다. 

$\zeta=e^{\pi i/3}$에 대하여 $F$를 $\mathbb{C}/\mathbb{Z}[\zeta]$로, $a$를 order $6$인 점으로, $z_2\mapsto iz_2$를 $z_2\mapsto\zeta z_2$로 바꾸면 같은 계산으로 $P_n(X)=1$인 것은 $6\mid n$인 것과 동치이고, 특히 $P_4(X)=0$이다. 따라서 어떤 $n$에 대하여 $P_n(X)=0$인 surface $X$가 모두 ruled surface라면 $n$은 $4$와 $6$의 공배수이고, 그 가운데 가장 작은 것이 $12$이다. 
:::

이 두 surface에서는 $\kappa(X)=0$이고, Albanese fibration은 첫째 성분으로의 projection이 유도하는 $X\rightarrow B'/G$이다. 이 fibration의 fiber의 genus가 $2$ 이상인 경우에는 $\kappa(X)=1$이고 plurigenera가 증가하지만, 처음 몇 개는 여전히 $0$일 수 있다. 

::: 예시 15
$F$를 affine 방정식 $\y^2=\x^5-1$로 주어지는 genus $2$인 curve라 하고 $\zeta=e^{2\pi i/5}$이라 하자. $T(x,y)=(\zeta x,-y)$는 $F$의 order $10$인 automorphism이다. $T$가 생성하는 group $G\cong\mathbb{Z}/10$에 대하여 $x^5$이 $F/G\cong\mathbb{P}^1$의 좌표를 주고, branch point는 $x^5=1$, $x^5=0$, $x^5=\infty$의 셋이다. 그 위의 점은 각각 $5$개, $2$개, $1$개이므로 $(r_1,r_2,r_3)=(2,5,10)$이고, 식 (6)은

$$2=10\Bigl(-2+\frac{1}{2}+\frac{4}{5}+\frac{9}{10}\Bigr)$$

이다. $B'$을 타원곡선, $a$를 그 위의 order $10$인 점이라 하고, $(b',p)\mapsto(b'+a,T(p))$가 생성하는 group으로 $B'\times F$를 나눈 surface를 $X$라 하자. $B'\times F$의 canonical divisor는 $\pr_2^\ast K_F$이므로 $K_X$는 nef이고 $K_X^2=0$이며, [명제 10](#prop10){: data-lid="3hpug" }에 의하여 $P_n(X)=\max\{0,d_n+1\}$, 

$$d_n=-2n+\Bigl\lfloor\frac{n}{2}\Bigr\rfloor+\Bigl\lfloor\frac{4n}{5}\Bigr\rfloor+\Bigl\lfloor\frac{9n}{10}\Bigr\rfloor$$

이다. $n=1,2,\ldots,12$에서 $P_n(X)$의 값은 차례로

$$0,0,0,1,1,1,1,2,2,3,1,2$$

이다. 처음 네 값은 직접 확인할 수도 있다. $\eta=\dd{x}/y$라 하면 $H^0(F,nK_F)$는 $0\leq i\leq n$인 $x^i\eta^n$들과 $0\leq2j\leq2n-5$인 $x^jy\eta^n$들을 basis로 갖고, $T$는 이들에 각각 $(-1)^n\zeta^{n+i}$과 $(-1)^{n+1}\zeta^{n+j}$으로 작용한다. $n=1,2,3$일 때에는 이 가운데 $1$인 것이 없고, $n=4$일 때에는 $x\eta^4$에서만 $1$이다. 

$d_n$과 $n/5$의 차이는 $3$보다 작으므로 $\kappa(X)=1$이다. 그러나 $P_{10}(X)=3$이고 $P_{11}(X)=1$이므로 $P_n(X)$는 $n$에 대하여 단조증가하지 않는다. 
:::

[정리 11](#thm11){: data-lid="y6g8d" }은 $K_X$가 nef인 surface의 Kodaira dimension이 $0$ 이상이라는 것까지를 말한다. [명제 5](#prop5){: data-lid="kskoh" }에 의하여 $\kappa(X)=2$인 것은 $K_X^2>0$인 것과 같으므로, $K_X^2=0$이면 $\kappa(X)$는 $0$이거나 $1$이다. 이러한 $X$가 $p_g(X)=0$, $q(X)=1$을 만족할 때에는 위의 계산에 의하여, $\kappa(X)=0$인 것은 Albanese fibration의 모든 fiber가 genus $1$인 smooth curve인 것과 동치이다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.
