---
title: "평면의 blowup과 linear system"
description: "평면 위의 점들을 지나는 curve의 linear system을 blowup 위의 complete linear system으로 보고 그 차원을 계산한다. Quadratic Cremona transformation과 Veronese surface의 projection을 이 언어로 설명하고, Cayley–Bacharach 정리와 nef divisor에 대한 vanishing을 임의의 표수에서 증명한다."
excerpt: "점을 지나는 conic과 cubic, quadratic Cremona transformation, Veronese surface, Cayley–Bacharach 정리"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/linear_systems_on_blowups
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 8

published: false
---

Projective plane 위의 유한개의 점을 지나는 degree $d$ curve들은 linear system을 이룬다. 점들을 blowup하면 이 linear system은 blowup 위의 어떤 divisor의 complete linear system이 되고, base point를 없애는 것과 image를 구하는 것이 모두 그 divisor의 intersection number를 계산하는 문제로 바뀐다. Rational surface를 projective space에 놓는 고전적인 구성들은 대부분 이렇게 얻어진다. 

이 계산의 출발점은 linear system의 차원이다. 한 점을 지난다는 것은 polynomial의 계수에 대한 일차식 하나이지만, 여러 점이 주는 일차식들이 linearly independent하다는 보장은 없다. 이번 글에서는 conic과 cubic에 대하여 이들이 independent할 조건을 정확히 찾고, 이를 사용하여 quadratic Cremona transformation과 Veronese surface의 projection을 살펴본다. 그 다음 independent하지 않은 대표적인 경우인 Cayley–Bacharach 정리를 증명하고, 마지막으로 $D-K_X$가 nef이고 self-intersection number가 양수인 divisor $D$에 대해서는 이러한 현상이 일어나지 않는다는 것을 보인다. 

앞선 글과 같이 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, 표수에 대한 가정이 필요한 경우에는 따로 적는다. 

## 점을 지나는 curve의 linear system

$p_1,\ldots,p_r$을 $\mathbb{P}^2$의 서로 다른 점들이라 하고 $\pi:X\rightarrow\mathbb{P}^2$를 이들의 blowup이라 하자. $E_i=\pi^{-1}(p_i)$는 exceptional curve이고, 직선의 pullback의 class를 $H$로 적는다. [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="lvtet" }에 의하여 $\Pic(X)=\mathbb{Z}H\oplus\bigoplus_i\mathbb{Z}E_i$이고

$$H^2=1,\qquad H\cdot E_i=0,\qquad E_i\cdot E_j=-\delta_{ij},\qquad K_X\sim-3H+\sum_iE_i$$

이다. $\mathbb{P}^2$ 위의 degree $d$ curve $C$의 $p_i$에서의 multiplicity가 $m_i$이면 그 proper transform은 $\widetilde{C}\sim dH-\sum m_iE_i$이다. 

::: 명제 1
$d\geq0$과 $m_1,\ldots,m_r\geq0$에 대하여 $D=dH-\sum_im_iE_i$라 하자. 

1. $H^0(X,\mathcal{O}_X(D))$는 $\x_0,\x_1,\x_2$에 대한 degree $d$의 homogeneous polynomial 가운데 각각의 $p_i$에서 multiplicity가 $m_i$ 이상인 것들의 공간과 isomorphic하다. 
2. $H^2(X,\mathcal{O}_X(D))=0$이고

    $$h^0(X,\mathcal{O}_X(D))-h^1(X,\mathcal{O}_X(D))=\binom{d+2}{2}-\sum_{i=1}^r\frac{m_i(m_i+1)}{2}\tag{1}$$

    이다. 
:::
::: 증명
1. [§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="e6ubk" }에 의하여 $\pi_\ast\mathcal{O}_X(-\sum m_iE_i)$는 ideal sheaf $\bigcap_i\mathcal{I}_{p_i}^{m_i}$이고, 따라서 projection formula로부터 $\pi_\ast\mathcal{O}_X(D)=\bigl(\bigcap_i\mathcal{I}_{p_i}^{m_i}\bigr)(d)$이다. 
2. Serre duality에 의하여 $h^2(X,\mathcal{O}_X(D))=h^0(X,\mathcal{O}_X(K_X-D))$이다. $H$는 직선들의 pullback의 class이므로 nef인데 $(K_X-D)\cdot H=-3-d<0$이므로 $K_X-D$는 effective가 아니다. $\rchi(\mathcal{O}_X)=1$이므로 나머지는 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="48ayy" }에서 얻는 식

    $$\rchi(\mathcal{O}_X(D))=1+\frac{D\cdot(D-K_X)}{2}=1+\frac{d^2+3d}{2}-\sum_i\frac{m_i^2+m_i}{2}$$

    이다. 
:::

식 (1)의 우변은 $p_i$에서의 multiplicity가 $m_i$ 이상이라는 조건을 이루는 $m_i(m_i+1)/2$개의 일차식이 모두 independent할 때의 차원이다. 즉 $h^1(X,\mathcal{O}_X(D))$는 이 일차식들 사이의 linear relation의 공간의 차원이다. 모든 $m_i$가 $1$이고 $h^1(X,\mathcal{O}_X(dH-\sum E_i))=0$이면, $p_1,\ldots,p_r$이 degree $d$ curve에 *독립적인 조건*을 부과한다고 말한다. 이는 각각의 $p_i$에 대하여 $p_i$를 지나지 않고 나머지 점을 모두 지나는 degree $d$ curve가 존재하는 것과 같다. 

$h^1$을 계산하는 데에는 다음의 관찰이 유용하다. 

::: 보조정리 2
$X$를 surface, $C\subset X$를 $\mathbb{P}^1$과 isomorphic한 curve, $D$를 divisor라 하자. $D\cdot C\geq-1$이고 $H^1(X,\mathcal{O}_X(D-C))=0$이면, $H^1(X,\mathcal{O}_X(D))=0$이고 restriction $H^0(X,\mathcal{O}_X(D))\rightarrow H^0(C,\mathcal{O}_X(D)\vert_C)$는 전사이다. 
:::
::: 증명
$\mathcal{O}_X(D)\vert_C\cong\mathcal{O}_{\mathbb{P}^1}(D\cdot C)$이므로 $D\cdot C\geq-1$이면 그 $H^1$은 $0$이다. Exact sequence $0\rightarrow\mathcal{O}_X(D-C)\rightarrow\mathcal{O}_X(D)\rightarrow\mathcal{O}_X(D)\vert_C\rightarrow0$의 long exact sequence를 보면 된다. 
:::

직선이나 conic 위에 너무 많은 점이 놓여 있으면 점들은 독립적인 조건을 부과하지 못한다. 점의 개수가 $2d+2$ 이하이면 이것이 유일한 이유이다. 

::: 정리 3
$\Gamma\subset\mathbb{P}^2$를 서로 다른 $r$개의 점들의 집합이라 하고 $d\geq1$이라 하자. 

1. $r\leq2d+1$이라 하자. $\Gamma$가 degree $d$ curve에 독립적인 조건을 부과하는 것은 $\Gamma$의 어떤 $d+2$개의 점도 한 직선 위에 있지 않은 것과 동치이다. 
2. $r=2d+2$라 하자. $\Gamma$가 degree $d$ curve에 독립적인 조건을 부과하는 것은, $\Gamma$의 어떤 $d+2$개의 점도 한 직선 위에 있지 않고 $\Gamma$ 전체가 한 conic 위에 있지도 않은 것과 동치이다. 
:::
::: 증명
$\Gamma$의 점들의 blowup 위에서 $dH-\sum E_i$의 $h^1$을 $h(\Gamma,d)$로 적자. 

**필요조건.** 직선 $L$이 $\Gamma$의 점 $d+2$개를 포함한다고 하자. 이 중 $d+1$개를 지나는 degree $d$ curve는 $L$을 포함하므로 나머지 하나도 지난다. 따라서 조건들은 독립적이지 않다. 또 conic $Q$에 대하여, $Q$를 정의하는 polynomial의 배수들을 빼면 degree $d$ polynomial들의 $Q$ 위로의 restriction의 공간은 $\binom{d+2}{2}-\binom{d}{2}=2d+1$차원이다. 따라서 $Q$ 위의 $2d+2$개의 점에서의 값은 독립적일 수 없다. 

**1의 충분조건.** $d\geq0$에 대하여, $r\leq2d+1$이고 어떤 $d+2$개의 점도 한 직선 위에 있지 않으면 $h(\Gamma,d)=0$임을 $d$에 대한 귀납법으로 보이자. $d=0$이면 $r\leq1$이고, 식 (1)에서 $h^0$은 $r=0$일 때 $1$, $r=1$일 때 $0$이므로 $h^1=0$이다. $d\geq1$이라 하고, $L$을 $\Gamma$의 점을 가장 많이 포함하는 직선, $k$를 그 점의 개수라 하자. $\Gamma'=\Gamma\setminus L$이라 하면 $r\geq2$일 때 $k\geq2$이므로 어느 경우에나 $\lvert\Gamma'\rvert\leq2(d-1)+1$이다. $\Gamma'$의 점 $d+1$개가 한 직선 위에 있으면 $L$의 선택에 의하여 $k\geq d+1$이고, $r\geq2d+2$가 되어 모순이다. 따라서 귀납적 가정에 의하여 $h(\Gamma',d-1)=0$이다. 이제 $D=dH-\sum E_i$라 하면

$$D-\widetilde{L}=(d-1)H-\sum_{p_i\in\Gamma'}E_i$$

이다. 이는 $\Gamma'$의 blowup 위의 divisor의 pullback이므로, [§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="pvouh" }에 의하여 $h^1(D-\widetilde{L})=h(\Gamma',d-1)=0$이다. $D\cdot\widetilde{L}=d-k\geq-1$이므로 [보조정리 2](#lem2){: data-lid="mv7l2" }에 의하여 $h(\Gamma,d)=0$이다. 

**2의 충분조건.** 다시 $L$을 $\Gamma$의 점을 가장 많이 포함하는 직선, $k$를 그 점의 개수라 하자. $k\geq3$이면 $\Gamma'=\Gamma\setminus L$은 $2d-1$개 이하의 점으로 이루어진다. $\Gamma'$의 점 $d+1$개가 한 직선 $L'$ 위에 있으면 $k\geq d+1$이고, $r=2d+2$이므로 $\Gamma\subset L\cup L'$이 되어 가정에 모순이다. 따라서 1에 의하여 $h(\Gamma',d-1)=0$이고, 앞에서와 같이 $h(\Gamma,d)=0$이다. 

$k=2$라 하자. $d=1$이면 네 점은 언제나 한 conic 위에 있으므로 $d\geq2$이고 $r\geq6$이다. $\Gamma$의 다섯 점을 지나는 conic $Q$를 택하면, 이들 중 어느 셋도 한 직선 위에 있지 않으므로 $Q$는 irreducible이고 $\mathbb{P}^1$과 isomorphic하다. $Q$에 놓인 $\Gamma$의 점의 개수를 $j$라 하면 $5\leq j\leq2d+1$이다. $D=dH-\sum E_i$에 대하여 $D\cdot\widetilde{Q}=2d-j\geq-1$이고 $D-\widetilde{Q}=(d-2)H-\sum_{p_i\not\in Q}E_i$이다. $Q$에 놓이지 않은 점들은 $2(d-2)+1$개 이하이고, 이들 중 어느 $d$개도 한 직선 위에 있지 않다. $d\geq3$이면 이는 $k=2$이기 때문이고, $d=2$이면 점이 하나뿐이기 때문이다. 따라서 1의 증명에 의하여 $h^1(D-\widetilde{Q})=0$이고, [보조정리 2](#lem2){: data-lid="63efg" }에 의하여 $h(\Gamma,d)=0$이다. 
:::

$d=2$이면 이 정리는 다음을 말한다. 다섯 점을 지나는 conic은 언제나 존재하고, 이 conic이 유일한 것은 네 점이 한 직선 위에 있지 않은 것과 동치이다. 네 점이 한 직선 위에 있지 않으면 이들을 지나는 conic은 pencil을 이룬다. $d=3$이면 $r\leq7$개의 점이 cubic에 독립적인 조건을 부과하는 것은 다섯 점이 한 직선 위에 있지 않은 것과 같고, 이 때 이들을 지나는 cubic들의 linear system의 차원은 $9-r$이다. 여덟 점에 대해서는 여덟 점이 모두 한 conic 위에 있지 않다는 조건이 추가되고, 이 두 조건이 만족되면 여덟 점을 지나는 cubic은 pencil을 이룬다. 점이 아홉 개일 때에는 직선과 conic만으로 판정할 수 없다는 것을 뒤에서 볼 것이다. 

## Quadratic Cremona transformation

$\mathbb{P}^2$의 birational map 가운데 linear하지 않은 가장 간단한 것은 세 점을 지나는 conic들로 주어진다. 한 직선 위에 있지 않은 세 점 $p_1,p_2,p_3$을 좌표를 택하여 $[1:0:0]$, $[0:1:0]$, $[0:0:1]$로 놓자. [정리 3](#thm3){: data-lid="mh3tu" }에 의하여 이들을 지나는 conic들은 $3$차원 공간을 이루고, 그 basis는 $\x_1\x_2,\x_0\x_2,\x_0\x_1$이다. 이들이 정의하는 rational map

$$\sigma:\mathbb{P}^2\dashrightarrow\mathbb{P}^2;\qquad[x_0:x_1:x_2]\mapsto[x_1x_2:x_0x_2:x_0x_1]$$

을 *quadratic Cremona transformation*이라 부른다. $x_0x_1x_2\neq0$인 곳에서는 $\sigma([x_0:x_1:x_2])=[x_0^{-1}:x_1^{-1}:x_2^{-1}]$이므로 $\sigma\circ\sigma=\id$이다. 

::: 명제 4
$\pi:X\rightarrow\mathbb{P}^2$를 $p_1,p_2,p_3$의 blowup이라 하고, $\{i,j,k\}=\{1,2,3\}$에 대하여 $p_j$와 $p_k$를 지나는 직선의 proper transform을 $L_i=H-E_j-E_k$라 하자. 

1. $f=\sigma\circ\pi:X\rightarrow\mathbb{P}^2$는 morphism이고, 서로 만나지 않는 세 $(-1)$-curve $L_1,L_2,L_3$을 $p_1,p_2,p_3$으로 contract하는 세 점의 blowup이다. $f(E_i)$는 $p_j$와 $p_k$를 지나는 직선이다. 
2. $f$에 의한 직선의 pullback을 $H'$이라 하면 $H'=2H-E_1-E_2-E_3$이다. 
3. $C\subset\mathbb{P}^2$를 세 직선 $\pi(L_i)$가 아닌 irreducible curve, $d$를 그 degree, $m_i$를 $p_i$에서의 multiplicity라 하자. $\sigma(C)$의 closure의 degree를 $d'$, $p_i$에서의 multiplicity를 $m_i'$이라 하면

    $$d'=2d-m_1-m_2-m_3,\qquad m_i'=d-m_j-m_k\tag{2}$$

    이다. 
:::
::: 증명
$L_i$는 서로 만나지 않고 $L_i^2=1-2=-1$이다. $\x_i=0$으로 주어지는 divisor의 pullback은 순서대로 $L_1+E_2+E_3$, $L_2+E_1+E_3$, $L_3+E_1+E_2$이므로, $\lvert2H-E_1-E_2-E_3\rvert$에서 $\sigma$를 정의하는 세 section의 영점은

$$L_2+L_3+E_1,\qquad L_1+L_3+E_2,\qquad L_1+L_2+E_3$$

이다. 여섯 curve $E_i,L_i$ 가운데 서로 만나는 것은 $i\neq j$인 $E_i$와 $L_j$뿐이고 어느 세 curve도 한 점을 공유하지 않으므로, 위의 세 divisor는 공통의 점을 갖지 않는다. 따라서 $f$는 morphism이고 $f^\ast\mathcal{O}(1)=\mathcal{O}_X(2H-E_1-E_2-E_3)$이다. $\sigma$가 birational이므로 $f$ 또한 birational이다. $H'\cdot L_i=2-2=0$이므로 $f$는 $L_i$들을 contract하고, 좌표에서 $L_i$의 image는 $p_i$이다. $K_{\mathbb{P}^2}^2-K_X^2=3$이므로 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="lcqa2" }에 의하여 $f$가 contract하는 curve는 이 셋뿐이고, 이들은 서로 다른 점으로 가므로 $f$는 세 점의 blowup이다. $H'\cdot E_i=1$이므로 $f(E_i)$는 직선이고, $E_i$가 $L_j$와 $L_k$를 만나므로 $p_j$와 $p_k$를 지난다. 

이제 $C$의 $X$에서의 proper transform $\widetilde{C}\sim dH-\sum m_iE_i$는 $L_i$가 아니므로 $f(\widetilde{C})$는 curve이고, $\widetilde{C}$는 그 $f$에 대한 proper transform이다. 따라서 $d'=H'\cdot\widetilde{C}$이고 $m_i'=L_i\cdot\widetilde{C}$이며, 이를 계산하면 식 (2)를 얻는다. 
:::

{% diagram Math/Algebraic_Surfaces/Linear_Systems_on_Blowups-1.svg width="37.26em" alt="세 점의 blowup의 육각형과 이를 contract하여 얻는 두 평면" %}

위의 그림에서 $X$의 여섯 $(-1)$-curve는 육각형을 이룬다. 번갈아 놓인 세 변을 contract하는 두 방법이 두 morphism $\pi$와 $f$를 주고, $\sigma$는 이 둘을 잇는다. Exceptional curve $E_i$와 직선 $L_i$의 역할이 $\pi$와 $f$에서 서로 바뀐다. 

식 (2)는 $\Pic(X)$의 basis를 $H,E_1,E_2,E_3$에서 $H',L_1,L_2,L_3$으로 바꾸는 식이다. $\alpha=H-E_1-E_2-E_3$이라 하면 $\alpha^2=-2$이고, 이 변환은 $\Pic(X)$의 reflection

$$v\mapsto v+(v\cdot\alpha)\alpha$$

과 같다. 실제로 이 reflection은 $H$를 $H+\alpha=H'$으로, $E_i$를 $E_i+\alpha=L_i$로 보낸다. 다음 글에서 이 관찰은 blowup 위의 $(-1)$-curve들의 대칭성을 설명한다. 

$m_1+m_2+m_3>d$이면 식 (2)에서 $d'<d$이다. 따라서 multiplicity가 큰 점이 많은 curve는 quadratic Cremona transformation으로 더 간단한 curve로 바꿀 수 있고, 거꾸로 간단한 curve에서 singular point가 정해진 curve를 만들 수도 있다. 

::: 예시 5
$\operatorname{char}\mathbb{K}\neq2$라 하자. Conic

$$C:\x_0^2+\x_1^2+\x_2^2-2\x_0\x_1-2\x_1\x_2-2\x_0\x_2=0$$

은 $\x_0=0$에서 $(\x_1-\x_2)^2=0$이 되므로 세 좌표축에 모두 접하고, $p_1,p_2,p_3$을 지나지 않는다. 이 이차형식의 matrix의 행렬식은 $-4$이므로 $C$는 smooth이다. 식 (2)에 의하여 $\sigma(C)$의 closure는 각각의 $p_i$에서 multiplicity가 $2$인 quartic이고, 방정식은

$$\x_0^2\x_1^2+\x_1^2\x_2^2+\x_0^2\x_2^2=2\x_0\x_1\x_2(\x_0+\x_1+\x_2)$$

이다. $C$가 직선 $\pi(L_i)$에 접하므로 proper transform $\widetilde{C}$는 $L_i$와 한 점에서만 만나고, 따라서 이 quartic은 각각의 $p_i$에서 하나의 접선만을 갖는다. $\widetilde{C}\cong C\cong\mathbb{P}^1$은 smooth이므로 이 세 점은 모두 cusp이고, arithmetic genus $3$과 $\widetilde{C}$의 genus $0$의 차이는 이 세 점에서 모두 나온다. $C$ 대신 $p_i$를 지나지 않고 좌표축과 서로 다른 두 점씩에서 만나는 smooth conic을 택하면, 같은 방법으로 세 개의 node를 갖는 rational quartic을 얻는다. 
:::

$p_1,p_2,p_3$ 가운데 일부가 infinitely near인 경우에도 비슷한 birational map이 있다. [§Rational map의 해소, ⁋예시 3](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex3){: data-lid="t7uoz" }의 map은 한 점에서 시작하여 세 번 연속으로 blowup해야 해소되는 경우이다. 

## Veronese surface와 projection

점을 하나도 고르지 않은 $\lvert2H\rvert$는 $\mathbb{P}^2$를 $\mathbb{P}^5$에 embed한다. 그 image $V$를 *Veronese surface*라 부른다. ($\mathbb{P}^1$의 경우는 [\[대수다양체\] §사영다양체, ⁋예시 16](/ko/math/algebraic_varieties/projective_varieties#ex16){: data-lid="uq5ua" }이다.) $\operatorname{char}\mathbb{K}\neq2$일 때 $\mathbb{P}^5$를 $0$이 아닌 $3\times3$ symmetric matrix들의 projective space로 보면 이 embedding은

$$v:\mathbb{P}^2\rightarrow\mathbb{P}^5;\qquad[a]\mapsto[aa^t]$$

이고, $V$는 rank가 $1$인 matrix들의 집합이다. $V$의 degree는 $(2H)^2=4$이다. 점 $o\in\mathbb{P}^5$에서의 projection을 $\pr_o:\mathbb{P}^5\dashrightarrow\mathbb{P}^4$라 하자. 

::: 명제 6
$\operatorname{char}\mathbb{K}\neq2$라 하자. 

1. $o\not\in V$이면, $\pr_o\circ v:\mathbb{P}^2\rightarrow\mathbb{P}^4$가 closed embedding인 것은 matrix $o$의 행렬식이 $0$이 아닌 것과 동치이다. 이 때 image의 degree는 $4$이고, 이러한 image들은 $\mathbb{P}^4$의 좌표변환으로 서로 옮겨진다. 
2. $o=v(p)\in V$이면, $\pr_o\circ v$는 $p$의 blowup에서의 closed embedding $\mathbb{F}_1\cong\Bl_p\mathbb{P}^2\hookrightarrow\mathbb{P}^4$로 확장되고, 그 image는 degree $3$의 rational normal scroll $S(1,2)$이다. 
:::
::: 증명
1. $\pr_o\circ v$가 closed embedding인 것은 이것이 서로 다른 두 점과 각 점에서의 tangent vector를 분리하는 것과 같다. 이 판정은 complete linear system에 대한 [\[대수다양체\] §고다이라 소멸정리, ⁋명제 5](/ko/math/algebraic_varieties/kodaira_vanishing#prop5){: data-lid="wwfcc" }와 같은 논증으로 임의의 linear system에 대해서도 성립한다. $v$가 embedding이므로, $\pr_o$가 이를 분리하지 못하는 것은 $o$가 $V$의 서로 다른 두 점을 잇는 직선이나 $V$에 접하는 직선 위에 있는 것과 같다. 이러한 직선의 점들은 각각

    $$s(aa^t)+t(bb^t),\qquad s(aa^t)+t(ab^t+ba^t)$$

    꼴이므로 rank가 $2$ 이하이다. 거꾸로 rank가 $2$인 symmetric matrix는 diagonalize하면 $aa^t+bb^t$ 꼴이고, $o\not\in V$이므로 $o$의 rank는 $2$ 이상이다. 따라서 첫 주장을 얻는다. 이 때 image의 degree는 $(2H)^2=4$이다. 행렬식이 $0$이 아닌 $o$는 적당한 $g\in\GL_3(\mathbb{K})$에 대하여 $gg^t$의 상수배이고, $M\mapsto gMg^t$는 $V$를 보존하는 $\mathbb{P}^5$의 좌표변환으로서 단위행렬을 $o$로 보낸다. 

2. $o$를 지나는 hyperplane들은 $V$에서 $p$를 지나는 conic들을 자르므로, $\pr_o\circ v$는 $\Bl_p\mathbb{P}^2$ 위의 complete linear system $\lvert2H-E\rvert$가 정의한다. 이 linear system이 closed embedding을 주고 그 image가 $S(1,2)$라는 것은 [§Hirzebruch surface와 elementary transformation, ⁋예시 12](/ko/math/algebraic_surfaces/hirzebruch_surfaces#ex12){: data-lid="zbdy8" }이다. 
:::

$o$가 단위행렬이면 $o$를 지나는 hyperplane은 trace가 $0$인 symmetric matrix에 대응하므로, 1의 embedding은

$$[x_0:x_1:x_2]\mapsto[x_0^2-x_1^2:x_1^2-x_2^2:x_0x_1:x_1x_2:x_0x_2]$$

이다. 즉 $\mathbb{P}^2$는 conic들의 $5$차원 부분공간만으로도 $\mathbb{P}^4$에 embed된다. $\mathbb{P}^3$까지 내려가면 더 이상 embedding이 아니다. $\mathbb{P}^3$의 smooth surface가 $\mathbb{P}^2$와 isomorphic하면 그 degree $d$는 hyperplane section의 self-intersection number이므로 제곱수이고, 이 embedding을 정의하는 divisor를 $kH$라 하면 $d=k^2$이다. 한편 adjunction formula에 의하여 $K=(d-4)kH$이므로 $(k^2-4)k=-3$이고, 이를 만족하는 양의 정수는 $k=1$뿐이다. 

::: 예시 7
$\operatorname{char}\mathbb{K}\neq2$라 하고, morphism

$$g:\mathbb{P}^2\rightarrow\mathbb{P}^3;\qquad[x_0:x_1:x_2]\mapsto[x_0^2+x_1^2+x_2^2:x_1x_2:x_0x_2:x_0x_1]$$

를 생각하자. $x_1x_2=x_0x_2=x_0x_1=0$인 점은 $p_1,p_2,p_3$뿐이고 여기서 첫째 좌표는 $1$이므로 $g$는 모든 점에서 정의된다. $g$의 뒤의 세 좌표는 $\sigma$이므로 $g$는 image $S$ 위로의 birational morphism이고, $S$의 degree는 $(2H)^2=4$이다. $\mathbb{P}^3$의 좌표를 $\y_0,\ldots,\y_3$이라 하면

$$\y_1^2\y_2^2+\y_2^2\y_3^2+\y_1^2\y_3^2=\y_0\y_1\y_2\y_3$$

이 $S$ 위에서 성립하고, 이는 degree $4$이므로 $S$의 방정식이다. 이를 *Steiner surface*라 부른다. $g$는 직선 $\x_2=0$을 $[x_0:x_1]\mapsto[x_0^2+x_1^2:0:0:x_0x_1]$에 의하여 직선 $\y_1=\y_2=0$으로 $2:1$로 보내고, 다른 두 좌표축에 대해서도 같다. 이 세 직선은 한 점 $[1:0:0:0]$에서 만나고, 위의 방정식의 편미분은 세 직선 위에서 모두 $0$이므로 $S$는 이들을 따라 singular하다. 
:::

## Cayley–Bacharach 정리

공통의 component를 갖지 않는 두 cubic이 서로 다른 아홉 점에서 만나면, 이 아홉 점은 cubic에 독립적인 조건을 부과하지 않는다. 식 (1)의 우변은 $10-9=1$이지만 아홉 점을 지나는 cubic들의 공간은 적어도 $2$차원이기 때문이다. Cayley–Bacharach 정리는 이 가운데 어느 여덟 점을 고르더라도 나머지 하나를 지나는 조건이 따라 나온다는 것이다. 아홉 점이 서로 다른 경우는 [\[대수다양체\] §베주 정리, ⁋명제 8](/ko/math/algebraic_varieties/bezout_theorem#prop8){: data-lid="7l9m8" }에서 직선과 conic을 이용하여 증명하였다. 여기에서는 교점이 겹치는 경우를 포함하여 임의의 degree에 대해 성립하는 형태를 증명한다. 

핵심은 두 변수의 polynomial에 대한 다음의 사실이다. 

::: 보조정리 8
$f,g\in A=\mathbb{K}[\x,\y]$를 degree가 각각 $m,n\geq1$이고 서로소인 homogeneous polynomial이라 하자. $a\in A$가 degree $k\leq m+n-3$인 homogeneous polynomial이고 $\x a,\y a\in(f,g)$이면 $a\in(f,g)$이다. 
:::
::: 증명
Homogeneous polynomial $\alpha,\beta,\gamma,\delta$에 대하여 $\x a=\alpha f+\beta g$, $\y a=\gamma f+\delta g$라 하자. $\y(\x a)=\x(\y a)$이므로

$$(\y\alpha-\x\gamma)f=(\x\delta-\y\beta)g$$

이다. $f$와 $g$는 서로소이므로 $g$는 $\y\alpha-\x\gamma$를 나눈다. 그런데 $\y\alpha-\x\gamma$의 degree는 $k+2-m\leq n-1$이므로 이는 $0$이고, 따라서 $\x\delta-\y\beta=0$이다. 그럼 $\x$는 $\alpha$와 $\beta$를 모두 나누므로 $\alpha=\x\alpha'$, $\beta=\x\beta'$으로 적으면 $a=\alpha'f+\beta'g$이다. 
:::

::: 정리 9 (Cayley–Bacharach)
$C_1,C_2\subset\mathbb{P}^2$를 degree가 각각 $m,n$이고 공통의 component를 갖지 않는 curve라 하고, $Z=C_1\cap C_2$를 scheme-theoretic intersection, $Z'\subset Z$를 length가 $mn-1$인 closed subscheme이라 하자. Degree가 $m+n-3$ 이하인 curve가 $Z'$을 포함하면 $Z$도 포함한다. 
:::
::: 증명
$S=\mathbb{K}[\x_0,\x_1,\x_2]$라 하고 $C_1,C_2$의 방정식을 $F_1,F_2$라 하자. 우선 $Z$를 포함하는 degree $k$의 form은 모두 ideal $(F_1,F_2)$에 속한다. 실제로 $F_1,F_2$는 서로소이므로 Koszul complex

$$0\rightarrow\mathcal{O}_{\mathbb{P}^2}(-m-n)\rightarrow\mathcal{O}_{\mathbb{P}^2}(-m)\oplus\mathcal{O}_{\mathbb{P}^2}(-n)\rightarrow\mathcal{I}_Z\rightarrow0$$

은 exact이고, $H^1(\mathbb{P}^2,\mathcal{O}(k-m-n))=0$이기 때문이다 ([\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 1](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="dhuuc" }). $Z$의 length는 $mn$이므로 ([\[대수다양체\] §베주 정리, ⁋명제 5](/ko/math/algebraic_varieties/bezout_theorem#prop5){: data-lid="zfxy7" }) $\mathcal{I}_{Z'}/\mathcal{I}_Z$의 length는 $1$이고, 따라서 이는 한 점 $p\in Z$의 residue field이다. 특히 $\mathcal{I}_p\cdot\mathcal{I}_{Z'}\subseteq\mathcal{I}_Z$이다. 

$Z'$을 포함하는 degree $k\leq m+n-3$의 form $F$가 $(F_1,F_2)$에 속함을 $k$에 대한 귀납법으로 보이자. $k<0$이면 보일 것이 없다. $\ell$을 $Z$의 어떤 점에서도 $0$이 아닌 linear form, $u,v$를 $p$에서 $0$이 되는 linearly independent한 linear form이라 하자. $\ell(p)\neq0$이므로 $u,v,\ell$은 linear form들의 basis이고 $S/(\ell)=\mathbb{K}[u,v]$이다. $uF$와 $vF$는 $Z$를 포함하므로 $(F_1,F_2)$에 속한다. $F,F_1,F_2$의 $\mathbb{K}[u,v]$에서의 image를 $a,f,g$라 하자. $f$와 $g$가 공통인수를 가지면 $C_1$과 $C_2$가 직선 $\ell=0$ 위의 점에서 만나게 되어 $\ell$의 선택에 모순이므로, $f$와 $g$는 degree가 $m,n$이고 서로소이다. [보조정리 8](#lem8){: data-lid="1ydf8" }에 의하여 $a\in(f,g)$이고, 따라서 degree $k-1$의 form $G$가 존재하여

$$F\equiv\ell G\pmod{(F_1,F_2)}$$

이다. $\ell G$는 $Z'$을 포함하고 $\ell$은 $Z'$의 어떤 점에서도 $0$이 아니므로 $G$가 $Z'$을 포함한다. 귀납적 가정에 의하여 $G\in(F_1,F_2)$이고, 따라서 $F\in(F_1,F_2)$이다. 
:::

$m=n=3$이면 $m+n-3=3$이다. 따라서 두 cubic의 교집합에서 length $8$인 부분을 포함하는 cubic은 교집합 전체를 포함하고, 위의 증명에 의하여 그 방정식은 두 cubic의 방정식의 linear combination이다. 교점이 겹치는 경우를 허용하였으므로 접선에 대한 다음과 같은 결과도 얻는다. 

::: 예시 10
$C$를 smooth plane cubic, $\ell$을 $C$와 서로 다른 세 점 $p_1,p_2,p_3$에서 만나는 직선이라 하자. $p_i$에서의 $C$의 접선 $T_i$는 $C$와 divisor $2p_i+q_i$를 따라 만난다. 이 때 세 점 $q_1,q_2,q_3$은 한 직선 위에 있다. 

이를 보이기 위해 $C_1=C$, $C_2=T_1+T_2+T_3$이라 하자. 이들의 교집합 $Z$는 $C$ 위의 divisor $\sum_i(2p_i+q_i)$이고, $Z'$을 여기에서 $q_3$을 뺀 divisor라 하자. $M$을 $C$와의 교집합이 $q_1+q_2$를 포함하는 직선, 곧 $q_1\neq q_2$이면 두 점을 잇는 직선, $q_1=q_2$이면 그 점에서의 접선이라 하고, $M\cap C=q_1+q_2+q'$이라 하자. Cubic $2\ell+M$은 $C$를 $2p_1+2p_2+2p_3+q_1+q_2+q'$에서 자르므로 $Z'$을 포함하고, [정리 9](#thm9){: data-lid="vzyvq" }에 의하여 $Z$를 포함한다. 두 divisor의 degree가 모두 $9$이므로 $q'=q_3$이다. $Z$는 reduced가 아니므로 이 결과는 서로 다른 아홉 점에 대한 진술에서 바로 나오지 않는다. 
:::

서로 다른 아홉 점 $p_1,\ldots,p_9$에서 만나는 두 cubic이 주어졌다고 하고, $X$를 이 아홉 점의 blowup이라 하자. [정리 9](#thm9){: data-lid="0f8xf" }에 의하여 $h^0(X,-K_X)=h^0(X,3H-\sum E_i)=2$이고, 식 (1)에서 $h^1(X,-K_X)=1$이다. 두 cubic은 아홉 점에서 transversal하게 만나므로 그 proper transform은 서로 만나지 않는다. 따라서 $\lvert-K_X\rvert$는 base point를 갖지 않고, morphism $X\rightarrow\mathbb{P}^1$을 정의한다. 그 fiber들은 $\lvert-K_X\rvert$의 원소이므로 arithmetic genus가 $1$인 curve이고, 각각의 $E_i$는 $-K_X\cdot E_i=1$이므로 이 morphism의 section이다. 

## Nef divisor의 cohomology

아홉 점의 예는 $h^1(D)\neq0$인 이유가 언제나 $D$와 음수로 만나는 curve에 있지는 않다는 것을 보여준다. 이 예에서 $D=-K_X$는 nef이고, $D-K_X=-2K_X$ 또한 nef이지만 그 self-intersection number는 $0$이다. $\mathbb{P}^2$에서 아홉 번 이하의 blowup으로 얻은 surface에서는 $D-K_X$가 nef이고 self-intersection number가 양수이면 $H^1(X,\mathcal{O}_X(D))=0$이다. $\mathbb{K}=\mathbb{C}$이고 $D-K_X$가 ample이면 이는 임의의 surface에서 성립하는 Kodaira vanishing이지만, 표수가 양수이면 Kodaira vanishing이 성립하지 않는 surface가 존재한다. 우리는 $q(X)=0$이고 $D-K_X$가 curve와 linearly equivalent한 경우에 임의의 표수에서 성립하는 직접적인 증명을 준다. 

$C$가 reducible이거나 nonreduced일 때 $C$ 위의 section을 다루기 위해 다음의 보조정리를 사용한다. Closed subscheme $Z\subset C$에 대하여 $\mathcal{I}_Z\subseteq\mathcal{O}_C$는 그 ideal sheaf이고, $X$ 위의 divisor $D$에 대하여 $\mathcal{O}_C(D)=\mathcal{O}_X(D)\vert_C$로 적는다. 

::: 보조정리 11
$C$를 surface $X$ 위의 curve, $Z\subset C$를 length가 유한한 (공집합일 수 있는) closed subscheme, $D_1,D_2$를 $X$ 위의 divisor라 하고 $\psi:\mathcal{I}_Z\otimes\mathcal{O}_C(D_1)\rightarrow\mathcal{O}_C(D_2)$를 $0$이 아닌 homomorphism이라 하자. 그럼 $A\geq0$이고 $B>0$인 분해 $C=A+B$가 존재하여

$$D_1\cdot B\leq(D_2-A)\cdot B+\length(Z)\tag{3}$$

이다. 특히 이 분해에서 $A=0$이면 $\psi$는 단사이고 $\coker\psi$의 length는 $(D_2-D_1)\cdot C+\length(Z)$이다. 
:::
::: 증명
$0\leq A\leq C$이고 $B=C-A>0$이면 exact sequence $0\rightarrow\mathcal{O}_B(-A)\rightarrow\mathcal{O}_C\rightarrow\mathcal{O}_A\rightarrow0$이 있다. $\im\psi\subseteq\mathcal{O}_B(D_2-A)$인 $A$ 가운데 maximal인 것을 택하자. $\mathcal{F}=\mathcal{I}_Z\otimes\mathcal{O}_C(D_1)$이라 하고 $\psi$를 $\mathcal{F}\rightarrow\mathcal{O}_B(D_2-A)$로 보자. 

$\Gamma$를 $B$의 component라 하자. $\psi$가 $\Gamma$의 generic point에서 전사가 아니면, 합성 $\mathcal{F}\rightarrow\mathcal{O}_B(D_2-A)\rightarrow\mathcal{O}_\Gamma(D_2-A)$는 $\Gamma$의 generic point에서 $0$이다. $\mathcal{O}_\Gamma(D_2-A)$는 torsion-free이므로 이 합성은 $0$이고, $\im\psi$는 그 kernel $\mathcal{O}_{B-\Gamma}(D_2-A-\Gamma)$에 들어간다. $B=\Gamma$이면 이 kernel은 $0$이므로 $\psi\neq0$에 모순이고, $B\neq\Gamma$이면 $A$의 maximality에 모순이다. 따라서 $\psi$의 cokernel은 유한한 length를 갖는다. 

$\mathcal{F}'$을 $\mathcal{F}$의 $\mathcal{O}_B(D_1)$에서의 image, 곧 $Z\cap B$의 ideal sheaf에 $\mathcal{O}_B(D_1)$을 tensor한 것이라 하자. $C$의 generic point들에서 $\mathcal{F}\cong\mathcal{O}_C$이고 $\mathcal{O}_B(D_2-A)$는 $B$의 ideal에 의해 $0$이 되므로, $\ker(\mathcal{F}\rightarrow\mathcal{F}')$의 $\psi$에 의한 image는 유한개의 점에서만 $0$이 아니다. $B$는 surface 위의 effective divisor이므로 $\mathcal{O}_B(D_2-A)$는 이러한 subsheaf를 갖지 않는다. 따라서 $\psi$는 $\mathcal{F}'$을 지난다. $B$의 generic point들에서 $\mathcal{F}'\rightarrow\mathcal{O}_B(D_2-A)$는 같은 length를 갖는 module 사이의 전사이므로 isomorphism이고, 그 kernel은 $\mathcal{O}_B(D_1)$의 subsheaf이면서 유한개의 점에서만 $0$이 아니므로 $0$이다. 이제 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="g650f" }에 의하여 $\rchi(\mathcal{O}_B(D))=D\cdot B+\rchi(\mathcal{O}_B)$이므로

$$0\leq\length(\coker\psi)=(D_2-A)\cdot B-D_1\cdot B+\length(Z\cap B)$$

이다. $A=0$이면 $B=C$이고 $\mathcal{F}'=\mathcal{F}$이다. 
:::

::: 명제 12
$X$를 $q(X)=0$인 surface, $C$를 nef이고 $C^2>0$인 curve라 하자. 

1. $C=A+B$이고 $A,B$가 curve이면 $A\cdot B\geq1$이다. 
2. $h^0(C,\mathcal{O}_C)=1$이다. 
3. $i=1,2$에 대하여 $H^i(X,\mathcal{O}_X(K_X+C))=0$이다. 
:::
::: 증명
1. $A\cdot B\leq0$이라 하고 $a=-A\cdot B\geq0$이라 하자. $C$가 nef이므로 $A^2=C\cdot A+a\geq a$이고 $B^2\geq a$이다. $A^2=B^2=0$이면 $a=0$이 되어 $C^2=0$이므로 모순이다. 따라서 $A^2>0$이라 해도 된다. $B'=B-\frac{A\cdot B}{A^2}A$는 $A$와 orthogonal하고

    $$B'^2=B^2-\frac{a^2}{A^2}\geq a-a=0$$

    이다. $\Num(X)\otimes\mathbb{R}$의 signature는 $(1,\rho(X)-1)$이므로 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="g01gr" }) $A$의 orthogonal complement는 negative definite이고, 따라서 $B'\equiv0$, 곧 $B\equiv-\frac{a}{A^2}A$이다. 그러나 ample divisor는 $A$, $B$와 모두 양수로 만나므로 이는 모순이다. 

2. $s\in H^0(C,\mathcal{O}_C)$라 하고 점 $p\in C$를 택하자. $s$에서 상수 $s(p)$를 뺀 것을 $s'$이라 하고 $s'\neq0$이라 가정하자. $s'$을 곱하는 homomorphism $\mathcal{O}_C\rightarrow\mathcal{O}_C$에 $D_1=D_2=0$, $Z=\emptyset$으로 [보조정리 11](#lem11){: data-lid="hd3pw" }을 적용하면 $0\leq-A\cdot B$이다. 1에 의하여 $A=0$이고, 그럼 이 homomorphism의 cokernel의 length는 $0$이므로 $s'$은 어떤 점에서도 $0$이 아니다. 이는 $s'(p)=0$에 모순이다. 

3. Serre duality에 의하여 $h^i(K_X+C)=h^{2-i}(-C)$이다. $H^0(X,\mathcal{O}_X(-C))=0$이고, exact sequence $0\rightarrow\mathcal{O}_X(-C)\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_C\rightarrow0$으로부터

    $$H^0(X,\mathcal{O}_X)\rightarrow H^0(C,\mathcal{O}_C)\rightarrow H^1(X,\mathcal{O}_X(-C))\rightarrow H^1(X,\mathcal{O}_X)=0$$

    을 얻는다. 2에 의하여 첫째 map은 isomorphism이므로 $H^1(X,\mathcal{O}_X(-C))=0$이다. 
:::

2는 $C$가 connected라는 것을 포함한다. 이를 $\mathbb{P}^2$의 blowup에 적용하면 다음을 얻는다. 여기에서는 점들이 infinitely near인 경우도 허용한다. 

::: 따름정리 13
$X$를 $\mathbb{P}^2$에서 $r\leq9$번의 점의 blowup으로 얻은 surface라 하자. Divisor $D$에 대하여 $D-K_X$가 nef이고 $(D-K_X)^2>0$이면 $H^1(X,\mathcal{O}_X(D))=H^2(X,\mathcal{O}_X(D))=0$이고

$$h^0(X,\mathcal{O}_X(D))=1+\frac{D\cdot(D-K_X)}{2}$$

이다. 
:::
::: 증명
$X$는 rational이므로 $\rchi(\mathcal{O}_X)=1$, $q(X)=0$이고 모든 plurigenus가 $0$이다. $h^2(-K_X)=h^0(2K_X)=0$이므로 Riemann–Roch 정리에 의하여 $h^0(-K_X)\geq1+K_X^2=10-r\geq1$이다. 즉 $-K_X$는 curve와 linearly equivalent하다. $M=D-K_X$라 하자. Ample divisor $A$에 대하여 $M\cdot A\geq0$이고 $-K_X\cdot A>0$이므로 $(K_X-M)\cdot A<0$이고, 따라서 $h^2(M)=h^0(K_X-M)=0$이다. $M$은 nef이므로 $-K_X\cdot M\geq0$이고

$$h^0(X,\mathcal{O}_X(M))\geq1+\frac{M^2-K_X\cdot M}{2}>1$$

이다. 따라서 $M$과 linearly equivalent한 curve $C$가 존재한다. $D\sim K_X+C$에 [명제 12](#prop12){: data-lid="d39cp" }를 적용하고 다시 Riemann–Roch 정리를 사용하면 된다. 
:::

가령 $\mathbb{P}^2$의 여덟 점의 blowup $X$에서 $\lvert-K_X\rvert$가 fixed component를 갖지 않으면 $-K_X$는 nef이고 $K_X^2=1$이다. $D=-K_X$에 대하여 $D-K_X=-2K_X$이므로 $h^0(X,-K_X)=2$이다. 즉 여덟 점을 지나는 cubic들은 pencil을 이룬다. 이는 $m=n=3$이고 $Z'$이 서로 다른 여덟 점인 경우의 [정리 9](#thm9){: data-lid="s0z2l" }의 다른 증명이다. 

$D-K_X$가 nef라는 가정은 뺄 수 없다. 

::: 예시 14
$p_1,\ldots,p_5\in\mathbb{P}^2$를 어느 세 점도 한 직선 위에 있지 않은 다섯 점이라 하고, 이들 모두에서 multiplicity가 $2$ 이상인 quartic을 생각하자. $D=4H-2\sum E_i$이고 식 (1)의 우변은 $15-5\cdot3=0$이다. 그러나 다섯 점을 지나는 conic $Q$에 대하여 $2Q$는 이러한 quartic이다. $C=\widetilde{Q}=2H-\sum E_i$는 $C^2=-1$인 irreducible curve이고 $D=2C$이므로 $D\cdot C=-2$이다. 따라서 $C$는 $\lvert D\rvert$의 모든 원소의 component이고, $D-C=C$에 대해서도 같으므로 $\lvert D\rvert=\{2C\}$이다. 즉 $h^0(D)=1$이고 $h^1(D)=1$이다. 이 경우 $K_X\cdot C=-1$이므로 $(D-K_X)\cdot C=-1$이고, $D-K_X$는 nef가 아니다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[EGH]** D. Eisenbud, M. Green, and J. Harris, *Cayley–Bacharach theorems and conjectures*, Bulletin of the American Mathematical Society 33 (1996), 295–324.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.
