---
title: "Ribbon graph와 cell 분해"
description: "Metric ribbon graph로부터 marked point와 quadratic differential을 갖는 곡선을 만들고, Strebel differential의 존재와 유일성을 받아들여 moduli space의 cell 분해를 증명한다. 이로부터 orbifold Euler characteristic을 ribbon graph들의 합으로 나타내고, 다각형의 변을 붙이는 방법의 수를 세어 Harer–Zagier 공식을 유도한다."
excerpt: "Strebel differential, moduli space의 cell 분해와 Harer–Zagier 공식"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/ribbon_graphs
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 22

published: false
---

Marked point를 적어도 하나 갖는 곡선은, 각각의 marked point에 양수를 하나씩 지정하면 표준적인 방법으로 다각형들의 변을 붙인 것이 된다. 변들이 이루는 graph와 각 변의 길이는 이 곡선을 결정하므로, 양수들까지 함께 생각한 moduli space는 graph의 모양마다 변의 길이를 좌표로 갖는 cell 하나씩으로 나누어진다. 이번 글에서는 이 분해를 증명하고, 이를 사용하여 moduli space의 orbifold Euler characteristic을 계산한다. 

[§Teichmüller 공간](/ko/math/moduli_of_curves/teichmuller_spaces){: data-lid="p3h81" }과 [§Mapping class group](/ko/math/moduli_of_curves/mapping_class_groups){: data-lid="j0fhw" }의 기호를 그대로 사용한다. 곡선은 모두 $\mathbb{C}$ 위의 것이고, $\overline{S}$는 genus $g$의 closed connected oriented surface, $P=\{s_1,\ldots,s_n\}$, $S=\overline{S}\setminus P$이다. 이 글에서는 항상 $n\geq1$이고 $2g-2+n>0$이라 가정하며, $n=0$인 경우를 다룰 때에는 이를 따로 밝힌다. 

## Ribbon graph와 곡면

Oriented surface 위에 놓인 graph의 각 vertex에서는, 그 vertex에서 나가는 half-edge들이 반시계방향의 cyclic order를 갖는다. 다음 정의는 이 자료만을 남긴 것이다. 

::: 정의 1
공집합이 아닌 finite set $H$, $H$의 permutation $\sigma_0$, 그리고 fixed point가 없는 $H$의 involution $\sigma_1$에 대하여, $\sigma_0$과 $\sigma_1$이 생성하는 group이 $H$ 위에 transitive하게 작용할 때 $G=(H,\sigma_0,\sigma_1)$을 *ribbon graph*라 부른다. $H$의 원소를 *half-edge*, $\sigma_0$의 orbit을 *vertex*, $\sigma_1$의 orbit을 *edge*라 하고, permutation

$$\sigma_\infty=\sigma_0^{-1}\circ\sigma_1$$

의 orbit을 *face*라 한다. Vertex들의 집합을 $V(G)$, edge들의 집합을 $E(G)$로 적고, vertex의 원소의 개수를 그 *valence*라 한다. Face의 개수가 $n$이면 이들에는 $1$부터 $n$까지의 번호가 주어져 있다고 한다. 두 ribbon graph 사이의 isomorphism은 $\sigma_0,\sigma_1$과 교환하고 face의 번호를 보존하는 half-edge들의 전단사이다. 
:::

$\sigma_0(h)$는 $h$와 같은 vertex에서 나가며 $h$의 바로 다음에 반시계방향으로 오는 half-edge이고, $\sigma_1(h)$는 같은 edge의 반대쪽 half-edge이다. $h$를 그 vertex에서 나가는 방향이 주어진 edge로 보면, 왼쪽에 놓인 영역의 boundary를 따라갈 때 $h$의 끝에 도착하여 $\sigma_1(h)$에서 시계방향으로 다음에 있는 half-edge로 나가게 되며, 이것이 $\sigma_\infty(h)$이다. 따라서 face는 그것을 왼쪽에 두는 방향이 주어진 edge들의 cyclic sequence이다. 

$G$의 automorphism이 half-edge 하나를 고정하면, 이는 $\sigma_0,\sigma_1$과 교환하고 이들이 생성하는 group이 transitive하므로 identity이다. 즉 $\Aut(G)$는 $H$ 위에 자유롭게 작용하고, $\lvert\Aut(G)\rvert$는 $2\lvert E(G)\rvert$를 나눈다. 

::: 명제 2
$G$를 $n$개의 face를 갖는 ribbon graph라 하자. 각 face에 대하여 그 원소들을 변으로 갖는 다각형을 하나씩 택하고, 모든 $h\in H$에 대하여 변 $h$와 변 $\sigma_1(h)$를 방향을 거꾸로 하여 붙인 공간을 $\overline{S}(G)$라 하자. 그럼 $\overline{S}(G)$는 closed connected oriented surface이고, 그 genus $g$는

$$\lvert V(G)\rvert-\lvert E(G)\rvert+n=2-2g\tag{1}$$

로 주어진다. 거꾸로 closed connected oriented surface에 edge를 적어도 하나 갖는 유한한 graph $\Gamma$가 놓여 있고 그 complement의 component가 $1$부터 $n$까지의 번호가 주어진 $n$개의 open disk이면, $\Gamma$는 ribbon graph $G$를 정의하고 이 surface에서 $\overline{S}(G)$로의 orientation-preserving homeomorphism으로서 $\Gamma$를 $G$의 edge들로 보내고 half-edge와 face를 보존하는 것이 존재한다. 
:::
::: 증명
각 다각형에 orientation을 주고 변 $h$가 다각형을 왼쪽에 두도록 하면, 변들은 $\sigma_\infty$의 순서로 놓인다. 두 변을 방향을 거꾸로 하여 붙이므로 다각형들의 orientation은 붙인 공간으로 연장된다. Face $h,\sigma_\infty(h),\ldots$에서 변 $h$의 시작점에 놓인 다각형의 꼭짓점은 $h$와, 바로 앞의 변 $h'=\sigma_\infty^{-1}(h)$의 끝 사이에 있다. $\sigma_1(h')=\sigma_0(h)$이므로 이 꼭짓점은 $h$에서 $\sigma_0(h)$까지의 각을 채운다. 따라서 붙인 공간에서 이 꼭짓점들은 $\sigma_0$의 각 orbit을 따라 cyclic하게 이어져 원판을 이루고, $\overline{S}(G)$는 $V(G)$를 vertex의 집합으로 갖는 surface이다. 이것이 connected인 것은 $H$ 위의 action이 transitive인 것에서 나온다. $\overline{S}(G)$는 $\lvert V(G)\rvert$개의 $0$-cell, $\lvert E(G)\rvert$개의 $1$-cell, $n$개의 $2$-cell을 갖는 CW complex이므로 식 (1)을 얻는다. 

거꾸로 $\Gamma$가 주어졌다 하자. 각 vertex에서의 반시계방향의 순서가 $\sigma_0$을, 두 half-edge를 바꾸는 것이 $\sigma_1$을 정의한다. Complement의 각 component는 open disk이므로 그 boundary는 connected이고, 따라서 $\Gamma$의 한 component에 포함된다. Surface가 connected이므로 $\Gamma$도 connected이고, $\Gamma$는 edge를 가지므로 $G$는 ribbon graph이다. Surface를 $\Gamma$를 따라 자르면 component의 boundary는 앞에서 본 것과 같이 $\sigma_\infty$의 orbit이고, 자른 조각은 interior가 open disk인 compact surface이므로 closed disk, 즉 이 변들을 갖는 다각형이다. 이들의 변을 다시 붙이면 $\overline{S}(G)$를 얻는다. 
:::

앞으로 $\overline{S}(G)$의 $i$번째 다각형의 중심을 $p_i$로 적고, $G$가 *type $(g,n)$*이라는 것은 $\overline{S}(G)$의 genus가 $g$이고 face의 개수가 $n$이라는 뜻으로 쓴다. $G$의 automorphism은 다각형들을 옮기므로 $p_1,\ldots,p_n$을 각각 고정하는 $\overline{S}(G)$의 homeomorphism을 정의한다. 

::: 보조정리 3
Type $(g,n)$의 ribbon graph $G$의 모든 vertex의 valence가 $3$ 이상이라 하자. 그럼

$$2g-1+n\leq\lvert E(G)\rvert\leq6g-6+3n$$

이고, 오른쪽의 등호는 모든 vertex의 valence가 $3$인 것과 동치이다. 특히 이러한 $G$의 isomorphism class는 유한 개이다. 
:::
::: 증명
식 (1)에서 $\lvert E(G)\rvert=\lvert V(G)\rvert+2g-2+n$이고 $\lvert V(G)\rvert\geq1$이므로 왼쪽 부등식을 얻는다. Valence의 합은 $2\lvert E(G)\rvert$이므로 $3\lvert V(G)\rvert\leq2\lvert E(G)\rvert$이고, 이를 식 (1)에 대입하면 $\lvert E(G)\rvert\leq3(2g-2+n)$이다. 등호는 valence가 모두 $3$일 때에만 성립한다. 
:::

모든 vertex의 valence가 $3$인 ribbon graph를 *trivalent*라 한다. 서로 다른 두 vertex를 잇는 edge $e$를 한 점으로 줄이면, surface는 그대로이고 두 vertex가 하나로 합쳐진 ribbon graph $G/e$를 얻는다. 더 일반적으로 $F\subseteq E(G)$의 edge들이 cycle을 이루지 않으면, 즉 $F$가 *forest*이면 같은 방법으로 $G/F$를 정의하며 이는 $G$와 같은 type을 갖는다. 

::: 예시 4
Type $(1,1)$이고 모든 vertex의 valence가 $3$ 이상인 ribbon graph의 edge는 $2$개 또는 $3$개이다. $H=\mathbb{Z}/4$, $\sigma_0(h)=h+1$, $\sigma_1(h)=h+2$라 하면 $\sigma_\infty(h)=h+1$이므로 face가 하나이고, vertex가 하나이며 edge가 둘이다. 이를 $G_8$이라 하자. 이는 정사각형의 마주보는 변을 붙인 것이다. $H=\mathbb{Z}/6$, $\sigma_0(h)=h+2$, $\sigma_1(h)=h+3$이라 하면 $\sigma_\infty(h)=h+1$이고, vertex는 $\{0,2,4\}$와 $\{1,3,5\}$이며 edge는 셋이다. 이는 정육각형의 마주보는 변을 붙인 것으로, 이를 $G_\theta$라 하자. 

{% diagram Math/Moduli_of_Curves/Ribbon_Graphs-1.svg width="31.25em" alt="마주보는 변을 붙인 정사각형과 정육각형. 변들이 각각 ribbon graph G_8과 G_θ를 이루고 가운데 점이 p_1이다" %}

$\lvert E\rvert=2$이면 face가 하나이므로 정사각형의 변을 붙인 것이고, genus가 $1$이 되는 방법은 마주보는 변을 붙이는 것뿐이다. $\lvert E\rvert=3$이면 정육각형의 변을 붙인 것이다. 이웃한 두 변을 붙이면 valence가 $1$인 vertex가 생긴다. 이웃한 변도 마주보는 변도 짝짓지 않으려면 짝수 번째 변 셋을 자기들끼리 짝지어야 하므로 이는 불가능하다. 따라서 남은 방법에는 마주보는 변의 쌍이 있고, 이것이 하나뿐이라면 회전을 제외하고 $\{0,3\},\{1,5\},\{2,4\}$를 짝지은 것인데 이 때에는 valence가 $2$인 vertex $\{2,5\}$가 생긴다. 따라서 이러한 ribbon graph는 $G_8$과 $G_\theta$ 둘뿐이다. 

$\Aut(G_8)=\mathbb{Z}/4$이고 $\Aut(G_\theta)=\mathbb{Z}/6$이며, 이들은 $H$ 위의 translation이다. $\Aut(G_8)$의 generator는 두 edge를 서로 바꾼다. $\Aut(G_\theta)$에서 order가 $2$인 원소는 세 edge를 각각 보존하고 두 vertex를 바꾸며, order가 $3$인 원소는 세 edge를 cyclic하게 옮긴다. 
:::

## Metric ribbon graph가 정의하는 곡선

::: 정의 5
모든 vertex의 valence가 $3$ 이상인 ribbon graph $G$와 함수 $\ell:E(G)\rightarrow\mathbb{R}_{>0}$의 쌍 $(G,\ell)$을 *metric ribbon graph*라 한다. $i$번째 face를 이루는 half-edge들에 대하여 그 edge의 길이를 모두 더한 것을

$$L_i=\sum_{e\in E(G)}m_{i,e}\ell(e),\qquad m_{i,e}\in\{0,1,2\},\qquad\sum_{i=1}^nm_{i,e}=2\tag{2}$$

로 적고, 이를 $i$번째 face의 *둘레*라 부른다. $m_{i,e}$는 $e$의 두 half-edge 가운데 $i$번째 face에 속하는 것의 개수이다. 
:::

식 (2)로부터 $\sum_iL_i=2\sum_e\ell(e)$이다. $(G,\ell)$의 automorphism은 $\ell$을 보존하는 $G$의 automorphism이고, 이들의 group을 $\Aut(G,\ell)$로 적는다. 

Metric ribbon graph는 surface $\overline{S}(G)$ 위의 복소구조를 정의한다. 각 $h\in H$에 대하여 half-strip

$$R_h=\{z\in\mathbb{C}:0\leq\operatorname{Re}z\leq\ell(h),\operatorname{Im}z\geq0\}$$

을 택하고, $R_h$의 오른쪽 변을 $R_{\sigma_\infty(h)}$의 왼쪽 변과 $z\mapsto z-\ell(h)$로 붙이고, $R_h$의 아랫변을 $R_{\sigma_1(h)}$의 아랫변과 $z\mapsto\ell(h)-z$로 붙인다. Vertex를 제외하면 좌표변환은 모두 $z\mapsto\pm z+c$ 꼴이므로 복소구조와 quadratic differential $q=\dd{z}^2$, 그리고 $\operatorname{Im}z$가 정의하는 함수 $\eta\geq0$이 잘 정의된다. 

::: 명제 6
위의 surface에 $n$개의 점 $p_1,\ldots,p_n$을 더하면 genus $g$의 곡선 $C(G,\ell)$이 되고, $D=\sum p_i$라 할 때 $q$는 다음을 만족하는 $H^0(C(G,\ell),\omega^{\otimes2}(2D))$의 원소로 연장된다. 

1. $i$번째 face의 half-strip들의 union은 $w_i(p_i)=0$이고 $q=-(L_i/2\pi)^2\dd{w_i}^2/w_i^2$인 좌표 $w_i$에 의하여 $\{\lvert w_i\rvert\leq1\}$에서 boundary의 점들을 붙인 것이고, $\eta=-(L_i/2\pi)\log\lvert w_i\rvert$이다. 
2. Valence가 $k$인 vertex에서 $q=(k/2)^2\zeta^{k-2}\dd{\zeta}^2$인 좌표 $\zeta$가 존재한다. 

또 $\Aut(G,\ell)$은 $C(G,\ell)$ 위에 $p_1,\ldots,p_n$을 고정하면서 작용한다. 
:::
::: 증명
$i$번째 face의 half-strip들을 옆으로 차례로 붙이면 $\{\operatorname{Im}z\geq0\}/L_i\mathbb{Z}$가 되고, $w_i=e^{2\pi iz/L_i}$는 이를 $\{0<\lvert w_i\rvert\leq1\}$과 동일시한다. 여기에 $w_i=0$에 해당하는 점 $p_i$를 더한다. $\dd{z}=(L_i/2\pi i)\dd{w_i}/w_i$이므로 첫째 결과를 얻는다. Valence가 $k$인 vertex의 둘레에는 $h$에 대한 $R_h$의 왼쪽 아래 모서리와 $R_{\sigma_\infty^{-1}(h)}$의 오른쪽 아래 모서리가 $k$쌍 놓이고, 이들은 각각 $\pi/2$의 각을 가지므로 전체 각은 $k\pi$이다. 따라서 $\zeta=z^{2/k}$은 vertex의 근방에서 단일한 값을 갖는 좌표이고, $z=\zeta^{k/2}$에서 $\dd{z}^2=(k/2)^2\zeta^{k-2}\dd{\zeta}^2$이다. 마지막 주장은 automorphism이 half-strip들을 identity로 옮기는 것에서 나온다. 
:::

$q$의 zero의 order의 합에서 pole의 order의 합을 뺀 것은 $2\lvert E(G)\rvert-2\lvert V(G)\rvert-2n=4g-4$로, $\deg\omega^{\otimes2}$와 일치한다. $\eta=0$인 점들은 $G$를 이루고, 그 위에서 $q>0$이 되는 방향을 따라 잰 길이가 $\ell$이다. 

## Strebel differential

Quadratic differential $q$에 대하여, zero와 pole을 지나지 않으며 $q>0$인 방향으로 나아가는 maximal인 곡선을 *horizontal trajectory*라 한다. $q=\dd{z}^2$인 좌표에서 이는 수평선이다. [명제 6](#prop6){: data-lid="y21ff" }의 $q$의 horizontal trajectory는 $G$의 edge들과 닫힌 곡선 $\lvert w_i\rvert=\text{상수}$들이다. 임의의 곡선이 이러한 $q$를 갖는다는 것이 다음 정리의 내용이고, 우리는 이를 증명하지 않고 사용한다. 

::: 정리 7 (Strebel)
$2g-2+n>0$, $n\geq1$이라 하고, genus $g$의 곡선 $C$, 그 위의 서로 다른 점 $p_1,\ldots,p_n$, 그리고 $L=(L_1,\ldots,L_n)\in\mathbb{R}_{>0}^n$이 주어졌다 하자. 그럼 다음을 만족하는 $q\in H^0(C,\omega_C^{\otimes2}(2D))$가 유일하게 존재한다: 서로소인 open subset $D_i\ni p_i$들과 $w_i(p_i)=0$인 biholomorphism $w_i:D_i\rightarrow\{\lvert w\rvert<1\}$들이 존재하여

$$q\vert_{D_i}=-\left(\frac{L_i}{2\pi}\right)^2\frac{\dd{w_i}^2}{w_i^2}$$

이고, $C\setminus\bigcup_iD_i$의 measure는 $0$이다. 또 $q$는 $([C,f],L)\in\operatorname{Teich}_{g,n}\times\mathbb{R}_{>0}^n$에 연속적으로 의존한다. 즉 $q$는 $([C,f],L)$ 위의 fiber가 $H^0(C,\omega_C^{\otimes2}(2D))$인 vector bundle의 continuous section이다. 
:::

이러한 $q$를 $(C,p_1,\ldots,p_n;L)$의 *Strebel differential*이라 부른다. $2g-2+n>0$이므로 $\omega_C^{\otimes2}(2D)$의 degree $4g-4+2n$은 $2g-2$보다 크고, 따라서 $H^0(C,\omega_C^{\otimes2}(2D))$의 차원은 $3g-3+2n$으로 일정하여 vector bundle을 이룬다. 

::: 명제 8
$(G,\ell)\mapsto(C(G,\ell),p_1,\ldots,p_n;L)$은 type $(g,n)$의 metric ribbon graph의 isomorphism class들의 집합에서 $M_{g,n}\times\mathbb{R}_{>0}^n$으로의 전단사이고, $\Aut(G,\ell)\cong\Aut(C(G,\ell),p_1,\ldots,p_n)$이다. 
:::
::: 증명
$q$를 $(C,p_1,\ldots,p_n;L)$의 Strebel differential이라 하고 $K=C\setminus\bigcup_iD_i$라 하자. $D_i$ 위에서 $\eta=-(L_i/2\pi)\log\lvert w_i\rvert>0$으로 두고 $K$ 위에서 $\eta=0$으로 둔다. $D_i$의 점들이 $C$에서 $K$의 점으로 수렴하면 이들은 $D_i$의 임의의 compact subset을 벗어나므로 $\lvert w_i\rvert\rightarrow1$이고, 따라서 $\eta$는 $C\setminus\{p_1,\ldots,p_n\}$에서 연속이다. $q=\dd{z}^2$인 좌표 $z$에 대하여 $D_i$ 위에서는 $\eta=\pm\operatorname{Im}z+c$ 꼴이고, $D_i$ 안의 horizontal trajectory는 모두 닫힌 곡선 $\lvert w_i\rvert=\text{상수}$이다. 

우선 $x\in K$가 $q$의 zero가 아니라 하고, $q=\dd{z}^2$, $z(x)=0$인 좌표의 정사각형 $U=\{\lvert\operatorname{Re}z\rvert,\lvert\operatorname{Im}z\rvert<\varepsilon\}$을 택하자. $U$의 수평 선분이 $D_i$와 만나면 이는 $D_i$ 안의 닫힌 trajectory에 포함되므로, $K\cap U$는 어떤 closed subset $A\subseteq(-\varepsilon,\varepsilon)$에 대하여 $\{\operatorname{Im}z\in A\}$이다. $A$의 measure는 $0$이고 $0\in A$이다. $A$의 complement의 component $(a,b)$가 $a,b\in A$를 만족한다면, $\eta$는 $\{a<\operatorname{Im}z<b\}$에서 $\pm\operatorname{Im}z+c$ 꼴이면서 양쪽 끝에서 $0$으로 수렴해야 하므로 모순이다. 따라서 $A$의 complement의 component는 많아야 둘이고, $A$의 measure가 $0$이므로 $A=\{0\}$이다. 즉 $x$의 근방에서 $K$는 하나의 수평 선분이다. 

$x\in K$가 order $k-2\geq1$인 zero라 하자. $q=(k/2)^2\zeta^{k-2}\dd{\zeta}^2$인 좌표에서 $x$의 근방은 $z=\zeta^{k/2}$에 의하여 반원판 $\{\operatorname{Im}z>0\}$으로 옮겨지는 $k$개의 sector로 나누어진다. 한 sector에 같은 논증을 적용하면 $K$는 그 안의 수평 선분 많아야 하나와 만나고, 근방을 줄이면 sector의 interior와 만나지 않는다. 그 위에서 $\eta=\pm\operatorname{Im}z+c$이고 $x$에서 $\eta=0$이므로 $\eta=\operatorname{Im}z$이다. 따라서 sector들의 boundary인 $k$개의 ray에서 $\eta=0$이고, $x$의 근방에서 $K$는 이 ray들의 union이다. 

$K$는 compact이므로 $K$에 속하는 zero들의 집합 $V$는 유한하고, $K\setminus V$는 $1$차원 manifold이다. 그 component가 원이라면 양쪽의 근방은 어떤 $D_i,D_j$에 포함되고, $D_i,D_j$와 이 원의 union은 $C$에서 open이고 closed이므로 $C$는 $n\leq2$인 sphere가 되어 $2g-2+n>0$에 모순이다. 따라서 component는 모두 open arc이다. 각 arc의 끝이 $K\setminus V$의 점에 쌓인다면 그 점의 근방에서 $K$가 하나의 선분이라는 것에 모순이므로, arc의 양 끝은 $V$의 점으로 수렴한다. 그럼 $V$의 각 점의 근방에서 $K$가 유한 개의 ray이므로 arc는 유한 개이다. 즉 $K$는 모든 vertex의 valence가 $3$ 이상인 유한한 graph이고 그 complement는 disk $D_i$들이므로, [명제 2](#prop2){: data-lid="kw8jt" }에 의하여 type $(g,n)$의 ribbon graph $G$를 정의한다. $q$로 잰 edge의 길이를 $\ell$이라 하면 $D_i$의 boundary의 길이는 $L_i$이고, $D_i$를 $w_i=e^{2\pi iz/L_i}$에 의하여 half-strip들로 자르면 $C=C(G,\ell)$이다. 

거꾸로 [명제 6](#prop6){: data-lid="lq54l" }의 $q$는 [정리 7](#thm7){: data-lid="ohggc" }의 조건을 만족하므로 유일성에 의하여 $C(G,\ell)$의 Strebel differential이고, 여기에서 다시 얻는 graph는 $\{\eta=0\}$, 즉 $(G,\ell)$이다. 또 isomorphism $\psi:(C,p_1,\ldots,p_n)\rightarrow(C',p_1',\ldots,p_n')$과 같은 $L$에 대하여, 유일성에 의하여 $\psi^\ast q'=q$이므로 $\psi$는 metric ribbon graph의 isomorphism을 유도한다. 이것이 half-edge를 모두 고정한다면 $\psi$는 각 half-strip에서 $\dd{z}^2$을 보존하며 왼쪽 아래 모서리를 고정하므로 identity이다. 이로부터 두 주장을 모두 얻는다. 
:::

## Cell 분해

[명제 8](#prop8){: data-lid="htvin" }은 집합 사이의 전단사이므로, 이제 위상을 비교해야 한다. 이를 위해 marking을 함께 생각하자. $N=6g-6+3n$으로 두고

$$\mathcal{X}_{g,n}=\operatorname{Teich}_{g,n}\times\mathbb{R}_{>0}^n$$

이라 하자. 이는 [§Teichmüller 공간, ⁋정리 15](/ko/math/moduli_of_curves/teichmuller_spaces#thm15){: data-lid="dehbb" }에 의하여 $N$차원 manifold이다. Type $(g,n)$의 ribbon graph $G$와 orientation-preserving homeomorphism $m:\overline{S}\rightarrow\overline{S}(G)$, $m(s_i)=p_i$의 쌍들을, $\alpha\circ m$과 $m'$이 $P$를 고정하면서 isotopic한 isomorphism $\alpha:G\rightarrow G'$이 존재할 때 $(G,m)$과 $(G',m')$을 동일시하여 *marked ribbon graph*라 부르자. Surface의 homeomorphism은 $P$를 고정하는 isotopy로 diffeomorphism으로 바꿀 수 있고 그 isotopy class는 유일하므로, $m$은 $C(G,\ell)$의 marking을 정의한다. 만일 $\alpha\in\Aut(G)$가 $\alpha\circ m\simeq m$을 만족하면, 모든 edge의 길이가 $1$인 $\ell$에 대하여 $\alpha$는 identity와 isotopic한 $C(G,\ell)$의 automorphism이므로 [§Mapping class group, ⁋명제 10](/ko/math/moduli_of_curves/mapping_class_groups#prop10){: data-lid="ooi2u" }에 의하여 $\alpha=\id$이다. 따라서 위의 $\alpha$는 존재한다면 유일하고, marked ribbon graph의 edge의 집합 $E(G)$는 representative의 선택과 무관하다. 또 [명제 8](#prop8){: data-lid="ku65c" }에 의하여

$$\Phi:\bigsqcup_{[G,m]}\mathbb{R}_{>0}^{E(G)}\rightarrow\mathcal{X}_{g,n};\qquad\ell\mapsto\bigl([C(G,\ell),m],L\bigr)\tag{3}$$

은 전단사이다. 합은 모든 vertex의 valence가 $3$ 이상인 type $(g,n)$의 marked ribbon graph 전체에 대한 것이다. 

이제 식 (3)의 좌변의 조각들이 어떻게 이어져 있는지 살펴보자. $k\geq3$에 대하여, 원판 안에 놓인 유한한 tree로서 원판의 boundary에 있는 $k$개의 leaf에 반시계방향으로 $1$부터 $k$까지의 번호가 주어지고, interior의 vertex의 valence가 모두 $3$ 이상이며, leaf에 붙어있지 않은 edge마다 양의 길이가 주어진 것들의 isomorphism class의 집합을 $\mathbb{T}_k$라 하자. Leaf에 붙어있지 않은 edge를 *interior edge*라 부른다. Tree의 모양은 유한 개이고, 모양 $t$에 해당하는 부분은 $\mathbb{R}_{>0}^{E(t)}$이다. 길이가 $0$인 edge는 줄인 것으로 보아 closed cone $\mathbb{R}_{\geq0}^{E(t)}$들을 붙인 위상을 $\mathbb{T}_k$에 준다. Interior edge가 없는 tree에 해당하는 점을 $\mathbb{T}_k$의 *원점*이라 하자. 

::: 보조정리 9
$\mathbb{T}_k$는 $\mathbb{R}^{k-3}$과 homeomorphic하다. 
:::
::: 증명
$\mathbb{T}_3$은 한 점이므로 homeomorphism $\mathbb{T}_{k+1}\cong\mathbb{T}_k\times\mathbb{R}$을 만들면 충분하다. $\tau'\in\mathbb{T}_{k+1}$에서 leaf $k+1$과 이에 붙은 edge를 지우고, 이로부터 valence가 $2$인 vertex가 생기면 두 edge를 하나로 합친 것을 $\tau\in\mathbb{T}_k$라 하자. Leaf에 붙은 edge를 무한히 긴 ray로 보면, 거꾸로 $\tau$에서 $\tau'$을 얻는 것은 원판에서 leaf $k$와 leaf $1$ 사이에 있는 영역의 boundary, 즉 $\tau$에서 leaf $k$와 leaf $1$을 잇는 path의 한 점에 leaf $k+1$을 붙이는 것과 같다. Leaf $1$이 붙은 vertex $o$를 원점으로 하고 leaf $1$로 향하는 방향을 양의 방향으로 하면 이 path는 $\mathbb{R}$과 동일시되고, $\tau'$에 해당하는 좌표 $s$를 얻는다. 

$\tau'$에서 leaf $1$과 leaf $k+1$이 붙은 vertex를 각각 $x,y$라 하자. $x=y$이고 그 valence가 $3$이면 $s$는 이 vertex의 셋째 edge의 길이이다. 이 edge가 interior edge인 것은 $k+1\geq4$이기 때문이다. 그 밖의 경우에는 $s$는 $x$와 $y$의 거리의 $-1$배이다. 따라서 $s$는 각각의 closed cone에서 linear function이고, $\tau$의 edge의 길이들도 그러하므로 전단사 $\mathbb{T}_{k+1}\rightarrow\mathbb{T}_k\times\mathbb{R}$은 연속이다. $\tau'$의 interior edge의 길이의 합은 $\tau$의 interior edge의 길이의 합과 $\lvert s\rvert$의 합 이하이고, $\mathbb{T}_{k+1}$은 유한 개의 closed cone의 union이므로 이 map은 proper이다. Locally compact Hausdorff space 사이의 proper인 연속 전단사는 homeomorphism이다. 
:::

$k=4$이면 $\mathbb{T}_4=\mathbb{R}$이고, 원점은 valence가 $4$인 vertex 하나, 양쪽의 half-line은 이를 두 개의 valence $3$인 vertex로 벌리는 두 방법에 해당한다. 

{% diagram Math/Moduli_of_Curves/Ribbon_Graphs-2.svg width="37.28em" alt="Valence가 4인 vertex를 두 vertex로 벌리는 두 방법과 이들이 이루는 직선" %}

Marked ribbon graph $[G,m]$에 대하여, vertex $v$의 valence를 $k_v$라 하고

$$U(G)=\Bigl\{(\ell,(\tau_v)_v)\in\mathbb{R}_{>0}^{E(G)}\times\prod_{v\in V(G)}\mathbb{T}_{k_v}:\text{모든 $\tau_v$의 interior edge의 길이가 }\min_{e\in E(G)}\ell(e)\text{보다 작다}\Bigr\}$$

라 하자. 식 (1)에 의하여 $\lvert E(G)\rvert+\sum_v(k_v-3)=3\lvert E(G)\rvert-3\lvert V(G)\rvert=N$이므로, [보조정리 9](#lem9){: data-lid="txzk0" }에 의하여 $U(G)$는 $N$차원 manifold이다. $(\ell,\tau)\in U(G)$에 대하여 $G$의 각 vertex $v$를 $\tau_v$로 바꾸면 metric ribbon graph $(G',\ell')$과 interior edge들로 이루어진 forest $F$를 얻고, $G'/F=G$이다. $\overline{S}(G')\rightarrow\overline{S}(G)$는 $F$의 component를 한 점으로 줄이는 map이므로 $m$은 $G'$의 marking $m'$을 정하고, 이로부터 map

$$j_G:U(G)\rightarrow\mathcal{X}^\mathrm{comb}_{g,n}:=\bigsqcup_{[G,m]}\mathbb{R}_{>0}^{E(G)}$$

를 얻는다. $j_G$는 단사이다. $U(G)$의 조건에 의하여 $F$는 $G'$의 edge 가운데 가장 짧은 $\lvert E(G')\rvert-\lvert E(G)\rvert$개이므로 $(G',\ell')$에 의하여 결정되고, marked ribbon graph 사이의 isomorphism $G'/F\cong G$는 유일하기 때문이다. $\mathbb{T}_k$의 한 점 $\tau$의 근방은 $\tau$의 interior edge의 길이를 조금 바꾸고 각 vertex $w$를 $\mathbb{T}_{k_w}$의 원점에 가까운 tree로 바꾼 것들로 이루어지므로, $j_G(U(G))$의 점이 $[G',m']$의 cell에 있으면 그 점의 근방에서 $j_G^{-1}\circ j_{G'}$은 $U(G')$의 open subset에서 $U(G)$의 open subset으로의 homeomorphism이다. 따라서 $\mathcal{X}^\mathrm{comb}_{g,n}$에는 모든 $j_G$가 open embedding이 되는 위상이 유일하게 존재한다. 이 위상에서 $[G,m]$의 cell의 점 $\ell_0$으로 점열이 수렴하는 것은, 충분히 뒤의 항들이 $G$의 vertex들을 tree로 바꾼 것이고, 이들의 interior edge의 길이가 $0$으로, 나머지 edge의 길이가 $\ell_0$으로 수렴하는 것과 같다. 

::: 정리 10 (Harer, Mumford, Thurston)
$n\geq1$이고 $2g-2+n>0$이라 하자. 식 (3)의 전단사 $\Phi:\mathcal{X}_{g,n}^\mathrm{comb}\rightarrow\operatorname{Teich}_{g,n}\times\mathbb{R}_{>0}^n$은 homeomorphism이다. $\operatorname{Mod}_{g,n}$은 cell들을 서로 바꾸고 cell $[G,m]$의 stabilizer는 $\Aut(G)$와 isomorphic하며, $\mathbb{R}_{>0}^{E(G)}$ 위에 edge들의 permutation으로 작용한다. 따라서

$$M_{g,n}\times\mathbb{R}_{>0}^n=\bigsqcup_G\mathbb{R}_{>0}^{E(G)}/\Aut(G)$$

이다. 합은 모든 vertex의 valence가 $3$ 이상인 type $(g,n)$의 ribbon graph의 isomorphism class 전체에 대한 것이다. 
:::
::: 증명
$\Phi^{-1}$이 연속임을 보이면 충분하다. 그럼 $\Phi^{-1}$은 locally $\mathbb{R}^N$과 homeomorphic한 두 공간 사이의 연속인 전단사이고, invariance of domain에 의하여 open map이기 때문이다. $\mathcal{X}_{g,n}$의 점 $x_k$들이 $x_0$으로 수렴한다 하고, $x_0=\Phi(\ell_0)$이 $[G,m]$의 cell에 속한다 하자. Universal family는 section들과 함께 local하게 smooth하게 자명하므로, $x_k$에 해당하는 곡선은 $\overline{S}$ 위의 복소구조 $J_k$이고 $J_k\rightarrow J_0$이라 할 수 있다. $x_k$의 둘째 성분을 $L^k$, Strebel differential을 $q_k$라 하자. [정리 7](#thm7){: data-lid="b6ukb" }에 의하여 $q_k\rightarrow q_0$이고, 이 수렴은 $S$의 compact subset 위에서 균등하며 $s_i$의 근방에서는 $J_k$에 대한 좌표 $t_k$를 $t_0$으로 수렴하도록 택했을 때 $t_k^2q_k/\dd{t_k}^2$이 균등하게 수렴한다. $q_k$에 대하여 [명제 8](#prop8){: data-lid="r1tze" }의 증명에서 정의한 $D_i,\eta,K$를 $D_i^k,\eta_k,K_k$로 적자. 

첫째로, 임의의 $\delta>0$에 대하여 $k$가 충분히 크면 $K_k\subseteq\{\eta_0<\delta\}$이고 $\{\eta_0\geq\delta\}\setminus P$의 임의의 compact subset에서 $\eta_k\rightarrow\eta_0$이 균등함을 보이자. $D_i^0$에서 $\eta_0\geq\delta/2$인 점들과 $s_i$로 이루어진 closed disk $A$ 위에서 $q_0$은 $s_i$의 double pole 외에는 zero나 pole을 갖지 않으므로, $k$가 크면 $q_k$도 그러하다. 따라서 $A\setminus\{s_i\}$ 위에서 $\sqrt{q_k}$를 하나 고를 수 있고, 이는 $s_i$에서 residue가 $\pm L_i^k/2\pi i$인 simple pole을 갖는다. 부호를 맞추면 $z_k=\int\sqrt{q_k}$의 주기는 $L_i^k\in\mathbb{R}$이므로 $\operatorname{Im}z_k$는 단일한 값을 갖고, $w_k=e^{2\pi iz_k/L_i^k}$은 $s_i$에서 simple zero를 갖는 $A$ 위의 holomorphic function이며 적분상수를 맞추면 $w_0$으로 균등하게 수렴한다. 그럼 argument principle에 의하여, $w_k$는 $D_i^0$에서 $\eta_0\geq\delta$인 점들과 $s_i$를 포함하는 $A$의 어떤 열린집합 $B_i$를 $0$을 중심으로 하는 원판으로 biholomorphic하게 보내고, $B_i\setminus\{s_i\}$는 $q_k$의 닫힌 horizontal trajectory들로 채워져 있다. $K_k$는 zero들과 그 사이를 잇는 trajectory들의 union이므로 $B_i\cap K_k=\emptyset$이고, $B_i$는 connected이므로 $B_i\subseteq D_i^k$이다. 이것이 $K_k\subseteq\{\eta_0<\delta\}$를 보인다. 

$B_i$ 위에서 $\eta_k$와 $\operatorname{Im}z_k$의 차이는 상수이므로, 상수 $a_i^k$이 존재하여 $\{\eta_0\geq\delta\}\cap D_i^0\setminus\{s_i\}$의 임의의 compact subset 위에서 균등하게 $\eta_k=\eta_0+a_i^k+o(1)$이고 이 상수는 $o(1)$을 제외하면 $\delta$에 의존하지 않는다. $\eta_k\geq0$이므로 $a_i^k\geq-\delta-o(1)$이고, $\delta$가 임의이므로 $\liminf_ka_i^k\geq0$이다. 한편 $R>0$을 고정하면 $\{\eta_0\leq R\}$의 $\lvert q_k\rvert$에 대한 넓이는 $\lvert q_0\rvert$에 대한 넓이 $\sum_iL_i^0R$로 수렴하고, $D_i^k$를 $\eta_k$를 높이로 하고 둘레가 $L_i^k$인 반무한 원기둥으로 보면 곡선 $\{\eta_0=R\}\cap D_i^0$ 위에서 $\eta_k=R+a_i^k+o(1)$이므로 이는 $\sum_iL_i^k(R+a_i^k+o(1))$과 같다. 따라서 $\sum_iL_i^ka_i^k\rightarrow0$이고, 모든 $i$에 대하여 $a_i^k\rightarrow0$이다. 

둘째로, $\varepsilon,\delta>0$을 작게 고정하고 $G$의 edge $e$에 대하여 $q_0$의 좌표 $z_0=x+iy$에서의 직사각형

$$R_e=\{\varepsilon\leq x\leq\ell_0(e)-\varepsilon,\lvert y\rvert\leq2\delta\}$$

을 생각하자. 여기에서 $e$는 $y=0$이다. $k$가 크면 $R_e$ 위에서 $z_k=\int\sqrt{q_k}$를 $z_0$에 $C^1$으로 가깝게 택할 수 있으므로 $y_k=\operatorname{Im}z_k$는 $y$에 대하여 증가한다. $R_e\setminus K_k$에서 윗변을 포함하는 component를 $T$라 하자. $T$는 $\{y\geq\delta\}$를 포함하고, 첫째 결과에 의하여 그 위에서 $\eta_k\rightarrow\eta_0=y$이고 $y_k\rightarrow y$이다. $\eta_k$는 $\pm y_k+\text{상수}$ 꼴이므로 $T$ 위에서 $\eta_k=y_k-c$인 상수 $c$가 존재하고, $k\rightarrow\infty$일 때 $c\rightarrow0$이다. $T$에서 $\eta_k>0$이고 $T$의 boundary의 점 가운데 $R_e$의 interior나 옆변에 있는 것에서는 $\eta_k=0$이므로, $T$는 $R_e\cap\{y_k>c\}$에서 open이고 closed이다. $R_e\cap\{y_k>c\}$는 윗변과 만나는 수직 선분들의 union이므로 connected이고, 따라서 $T=R_e\cap\{y_k>c\}$이며 $\{y_k=c\}\subseteq K_k$이다. 같은 논증으로 아랫변을 포함하는 component는 $0$으로 수렴하는 $c'$에 대하여 $R_e\cap\{y_k<c'\}$이고 $\{y_k=c'\}\subseteq K_k$이다. 두 component는 서로소이므로 $c'\leq c$이다. $c'<c$라면, $K_k$의 measure가 $0$이므로 $\{c'<y_k<c\}$ 안에 $R_e\setminus K_k$의 component가 존재하고, 이를 수직선으로 자른 선분에서 $\eta_k=\pm y_k+\text{상수}$는 양쪽 끝에서 $0$이어야 하므로 모순이다. 즉 $R_e\cap K_k$는 $\{y_k=c\}$이고, 이는 $R_e$의 왼쪽 변과 오른쪽 변을 잇는 arc 하나이며, 그 $q_k$에 대한 길이는 $\ell_0(e)-2\varepsilon$으로 수렴한다. 

셋째로, $\{\eta_0\leq2\delta\}$에서 $R_e$들을 제거한 것의 closure는 $G$의 vertex $v$를 하나씩 포함하는 closed disk $N_v$들의 union이고, $K_k$는 $\partial N_v$와 $v$에서 나가는 half-edge마다 정확히 한 점에서 만난다. $N_v\cap K_k$가 cycle을 포함한다면 이 cycle은 $N_v$ 안의 disk를 둘러싸는데, 이 disk는 $K_k$의 complement의 component를 포함하면서 $P$의 점을 포함하지 않으므로 모순이다. 따라서 $N_v\cap K_k$는 forest이다. 그 component의 개수를 $m_v$라 하면 $m_v\geq1$이고, $K_k$의 Euler characteristic은 $\sum_vm_v-\lvert E(G)\rvert$이다. 식 (1)에 의하여 이는 $2-2g-n=\lvert V(G)\rvert-\lvert E(G)\rvert$와 같으므로 모든 $m_v$는 $1$이다. 즉 $N_v\cap K_k$는 $\partial N_v$ 위의 $k_v$개의 점을 leaf로 갖는 tree이다. 각각의 $N_v$ 안에서 이 tree를 한 점으로 줄이고 $R_e$ 안에서 $\{y_k=c\}$를 $\{y=0\}$으로 옮기면 $G$를 얻으며 이 과정은 $P$의 근방을 움직이지 않으므로, $K_k$는 $G$의 각 vertex를 tree로 바꾼 marked ribbon graph이다. 

$K_k$의 edge 가운데 $R_e$를 지나는 것의 길이를 $\ell_k(e)$라 하면 $\liminf_k\ell_k(e)\geq\ell_0(e)-2\varepsilon$이고, 모든 edge의 길이의 합은 $\frac{1}{2}\sum_iL_i^k\rightarrow\frac{1}{2}\sum_iL_i^0=\sum_e\ell_0(e)$이다. $\varepsilon$이 임의이므로 $\ell_k(e)\rightarrow\ell_0(e)$이고 나머지 edge의 길이는 $0$으로 수렴한다. 이는 $\Phi^{-1}(x_k)\rightarrow\Phi^{-1}(x_0)$이라는 뜻이다. 

$\varphi\in\operatorname{Mod}_{g,n}$은 $[C(G,\ell),m]$을 $[C(G,\ell),m\circ\varphi^{-1}]$로 보내므로 cell $[G,m]$을 cell $[G,m\circ\varphi^{-1}]$로 보낸다. $\varphi$가 $[G,m]$을 보존하는 것은 $\alpha\circ m\simeq m\circ\varphi^{-1}$인 $\alpha\in\Aut(G)$가 존재하는 것이고, 앞에서 본 것과 같이 $\alpha$는 유일하며 임의의 $\alpha$는 이러한 $\varphi$를 정한다. 두 marking은 $\operatorname{Mod}_{g,n}$의 원소만큼 다르므로 cell들의 orbit은 $G$의 isomorphism class와 같고, 마지막 식을 얻는다. 
:::

[정리 10](#thm10){: data-lid="iitu7" }의 분해는 hyperbolic metric을 사용하여 얻을 수도 있으며, 이는 Penner와 Bowditch–Epstein에 의한 것이다. $\mathcal{X}_{g,n}$을 $\operatorname{Mod}_{g,n}$으로 나눈 orbifold로서의 cell 분해라는 것은, cell마다 $\mathbb{R}_{>0}^{E(G)}$와 그 위의 $\Aut(G)$의 action을 함께 기억한다는 뜻이다. 이를 잊고 quotient의 조각들만을 세면 두 가지가 달라진다. 우선 $\Aut(G)$는 $\mathbb{R}_{>0}^{E(G)}$ 위에 effective하게 작용하지 않을 수 있다. 또 $\Aut(G)$의 원소가 cell의 orientation을 뒤집을 수도 있다. 가령 [예시 4](#ex4){: data-lid="b6shw" }의 $G_8$의 automorphism은 두 edge를 바꾸므로 $\mathbb{R}_{>0}^2/\Aut(G_8)$은 $\{\ell_1\leq\ell_2\}$이고, 이는 open cell이 아니다. $N$차원의 cell에서는 orientation이 뒤집히지 않는다. $\mathcal{X}_{g,n}$은 $\operatorname{Teich}_{g,n}$의 복소구조가 정하는 orientation을 갖고 $\operatorname{Mod}_{g,n}$은 이를 보존하므로, trivalent인 $G$의 automorphism은 edge들의 짝수 permutation이다. 

각 cell 위에서 곡선의 좌표는 edge의 길이 $\ell(e)$이고, $M_{g,n}\times\mathbb{R}_{>0}^n\rightarrow\mathbb{R}_{>0}^n$은 식 (2)의 linear map $\ell\mapsto(L_1,\ldots,L_n)$이다. 따라서 $L$을 고정하면 $M_{g,n}$ 자체가

$$P_G(L)=\Bigl\{\ell\in\mathbb{R}_{>0}^{E(G)}:\sum_em_{i,e}\ell(e)=L_i,1\leq i\leq n\Bigr\}$$

들을 $\Aut(G)$로 나눈 것들의 서로소인 union이 된다. 

::: 명제 11
$G$가 valence가 홀수인 vertex를 가지면 식 (2)의 linear map $\mathbb{R}^{E(G)}\rightarrow\mathbb{R}^n$은 전사이다. 특히 $G$가 trivalent이면 $P_G(L)$은 공집합이거나 $6g-6+2n$차원의 bounded convex polytope의 interior이다. 
:::
::: 증명
$\sum_ic_iL_i=0$이라는 관계가 $\ell$에 대하여 항등적으로 성립한다 하자. 양쪽에 $i$번째와 $j$번째 face가 있는 edge의 계수를 비교하면 $c_i+c_j=0$이고, 이는 $i=j$인 경우에도 옳다. Valence가 홀수 $k$인 vertex를 둘러싼 face들을 차례로 $i_1,\ldots,i_k$라 하면 이웃한 것들 사이에 edge가 있으므로 $c_{i_1}=-c_{i_2}=\cdots=c_{i_k}=-c_{i_1}$이고, 따라서 $c_{i_1}=0$이다. $\overline{S}(G)$가 connected이므로 임의의 face는 edge들을 건너 $i_1$과 이어지고, 모든 $c_i$는 $0$이다. $P_G(L)$이 bounded인 것은 $\sum_e\ell(e)=\frac{1}{2}\sum_iL_i$이기 때문이다. 
:::

$i$번째 face를 따라 놓인 edge들을 반시계방향의 순서로 $e_1,\ldots,e_k$라 하면 $D_i$의 boundary는 길이가 $\ell(e_1),\ldots,\ell(e_k)$인 변들로 이루어진 둘레 $L_i$의 원이다. Boundary의 점 $x$에서 출발하여 $q<0$인 방향을 따라가면 $p_i$에 도착하고, 이 때의 $p_i$에서 $x$를 향하는 tangent direction을 생각하면 $\partial D_i$는 $p_i$에서의 tangent direction들의 원과 orientation까지 동일시된다. 즉 $T_{p_i}C$의 $0$이 아닌 벡터들을 양수배로 나눈 circle bundle은 각 cell 위에서 이 다각형들의 family이다. 이는 $M_{g,n}$ 위의 cotangent line bundle을 $\ell(e)$들로 나타낼 수 있게 한다. 

::: 예시 12
$(g,n)=(1,1)$이라 하고 $L_1=L$을 고정하자. [§Teichmüller 공간, ⁋예시 18](/ko/math/moduli_of_curves/teichmuller_spaces#ex18){: data-lid="asvnk" }에 의하여 $\operatorname{Teich}_{1,1}=\mathbb{H}$이고, [예시 4](#ex4){: data-lid="v2v9o" }에 의하여 이는 $G_8$에 해당하는 open interval $\{\ell_1+\ell_2=L/2\}$들과 $G_\theta$에 해당하는 open triangle $\{\ell_1+\ell_2+\ell_3=L/2\}$들로 나누어진다. $G_8$의 두 edge를 homology class $1,\tau\in\mathbb{Z}+\mathbb{Z}\tau$를 나타내는 두 loop로 보내는 marking의 cell $I$를 생각하자. $z\mapsto\bar{z}$는 $\mathbb{C}/(\mathbb{Z}+\mathbb{Z}\tau)$에서 $\mathbb{C}/(\mathbb{Z}+\mathbb{Z}(-\bar{\tau}))$로의 antiholomorphic map이고 Strebel differential의 유일성에 의하여 metric graph를 보존하므로, $\mathbb{H}$의 reflection $\tau\mapsto-\bar{\tau}$는 cell들을 cell들로 옮긴다. $\{\pm1,\pm\tau\}$는 이 reflection에 의하여 보존되므로 $I$는 자기 자신으로 옮겨지고, 두 edge는 바뀌지 않으므로 $I$의 각 점은 고정된다. 따라서 $I\subseteq i\mathbb{R}_{>0}$이다. $I$보다 차원이 낮은 cell은 없으므로 $I$는 $\mathbb{H}$에서 closed이고, 이는 $1$차원 manifold이므로 $I=i\mathbb{R}_{>0}$이다. 

[정리 10](#thm10){: data-lid="wrsqw" }에 의하여 $G_8$에 해당하는 cell은 모두 $I$를 $\SL_2(\mathbb{Z})$의 원소로 옮긴 것, 즉 $ad-bc=1$인 정수들에 대하여 $b/d$와 $a/c$를 잇는 측지선들이다. 이들은 $\mathbb{H}$를 ideal triangle들로 나누고, 이 triangle들이 $G_\theta$에 해당하는 cell이다. 

{% diagram Math/Moduli_of_Curves/Ribbon_Graphs-3.svg width="28.53em" alt="Teich_{1,1}=H의 cell 분해. 측지선들이 G_8의 cell이고 이들이 나누는 ideal triangle들이 G_θ의 cell이다" %}

$I$의 가운데 점 $\ell_1=\ell_2$는 $\Aut(G_8)=\mathbb{Z}/4$가 모두 작용하는 점이므로 $\tau=i$이고, 꼭짓점이 $0,1,\infty$인 triangle에서 $\ell_1=\ell_2=\ell_3$인 점은 $\Aut(G_\theta)=\mathbb{Z}/6$이 작용하는 점이므로 $\tau=e^{\pi i/3}$이다. 
:::

## Orbifold Euler characteristic

$\Gamma'\subseteq\operatorname{Mod}_{g,n}$을 $\operatorname{Teich}_{g,n}$ 위에 자유롭게 작용하는 finite index subgroup이라 하자. 이러한 $\Gamma'$은 존재하며, 가령 $H_1(\overline{S};\mathbb{Z}/3)$ 위에 자명하게 작용하는 원소들의 subgroup을 택할 수 있다. ([§Mapping class group, ⁋정리 16](/ko/math/moduli_of_curves/mapping_class_groups#thm16){: data-lid="i222g" }의 증명) 이 때 $\operatorname{Teich}_{g,n}/\Gamma'$은 complex manifold이다. 

::: 정의 13
유리수

$$\rchi_\mathrm{orb}(\mathcal{M}_{g,n})=\frac{\rchi(\operatorname{Teich}_{g,n}/\Gamma')}{[\operatorname{Mod}_{g,n}:\Gamma']}$$

을 $\mathcal{M}_{g,n}$의 *orbifold Euler characteristic*이라 부른다. 
:::

이 값이 유한하고 $\Gamma'$의 선택과 무관하다는 것은 아래에서 함께 보인다. 이는 orbit space $M_{g,n}$의 Euler characteristic과 다르다. 가령 $M_{1,1}\cong\mathbb{C}$이므로 $\rchi(M_{1,1})=1$이지만, $\operatorname{Mod}_{1,1}=\SL_2(\mathbb{Z})$와 $\Gamma'=\Gamma(3)$에 대하여 $\mathbb{H}/\Gamma(3)$은 sphere에서 네 점을 제외한 것이고 index는 $24$이므로

$$\rchi_\mathrm{orb}(\mathcal{M}_{1,1})=\frac{2-4}{24}=-\frac{1}{12}\tag{4}$$

이다. 

Cell들로부터 이 값을 계산할 때에는 compactly supported cohomology를 쓰는 것이 편리하다. Locally compact Hausdorff space $Y$에 대하여 $\rchi_c(Y)=\sum_p(-1)^p\dim H_c^p(Y;\mathbb{Q})$로 적자. Closed subset $Z\subseteq Y$에 대한 long exact sequence

$$\cdots\rightarrow H_c^p(Y\setminus Z)\rightarrow H_c^p(Y)\rightarrow H_c^p(Z)\rightarrow H_c^{p+1}(Y\setminus Z)\rightarrow\cdots$$

에 의하여 ([\[층론\] §고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="k4213" }) $\rchi_c(Y)=\rchi_c(Z)+\rchi_c(Y\setminus Z)$이고, $\rchi_c(\mathbb{R}^p)=(-1)^p$이다. $Y$가 oriented $p$-manifold이면 Poincaré duality에 의하여 $\rchi_c(Y)=(-1)^p\rchi(Y)$이다. ([\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋보조정리 13](/ko/math/algebraic_topology/Poincare_duality#lem13){: data-lid="ppvsu" })

::: 정리 14
$n\geq1$이고 $2g-2+n>0$이면

$$\rchi_\mathrm{orb}(\mathcal{M}_{g,n})=\sum_G\frac{(-1)^{\lvert V(G)\rvert}}{\lvert\Aut(G)\rvert}$$

이다. 합은 모든 vertex의 valence가 $3$ 이상인 type $(g,n)$의 ribbon graph의 isomorphism class 전체에 대한 것이다. 
:::
::: 증명
$Y=(\operatorname{Teich}_{g,n}/\Gamma')\times\mathbb{R}_{>0}^n$은 oriented $N$-manifold이다. $\Gamma'$의 원소가 cell $[G,m]$을 보존하면 모든 edge의 길이가 $1$인 점을 고정하므로 identity이다. 따라서 $Y$는 $\mathcal{X}_{g,n}$의 cell들의 $\Gamma'$-orbit으로 나누어지고, 각각은 $\mathbb{R}^{\lvert E(G)\rvert}$과 homeomorphic하다. [정리 10](#thm10){: data-lid="77v2f" }에 의하여 $G$에 해당하는 것은 $[\operatorname{Mod}_{g,n}:\Gamma']/\lvert\Aut(G)\rvert$개이다. $U(G)$의 정의에 의하여 한 cell의 근방에 있는 다른 cell들은 차원이 더 크므로, 차원이 $p$ 이하인 cell들의 union $Y_p$는 $Y$에서 closed이고 $Y_p\setminus Y_{p-1}$은 $p$차원 cell들의 disjoint union이다. 이제 $\rchi_c$의 additivity에 의하여

$$\frac{\rchi_c(Y)}{[\operatorname{Mod}_{g,n}:\Gamma']}=\sum_G\frac{(-1)^{\lvert E(G)\rvert}}{\lvert\Aut(G)\rvert}$$

이고, 특히 $H_c^\ast(Y;\mathbb{Q})$는 유한차원이다. $N\equiv n\pmod2$이고 $Y$는 $\operatorname{Teich}_{g,n}/\Gamma'$과 homotopy equivalent하므로 $\rchi_c(Y)=(-1)^n\rchi(\operatorname{Teich}_{g,n}/\Gamma')$이다. 식 (1)에 의하여 $(-1)^{n+\lvert E(G)\rvert}=(-1)^{\lvert V(G)\rvert}$이므로 원하는 식을 얻는다. 우변은 $\Gamma'$과 무관하다. 
:::

[예시 4](#ex4){: data-lid="22hg3" }의 두 graph는 vertex의 개수가 각각 $1$과 $2$이므로 $\rchi_\mathrm{orb}(\mathcal{M}_{1,1})=-\frac{1}{4}+\frac{1}{6}=-\frac{1}{12}$이고, 이는 식 (4)와 일치한다. Automorphism을 무시하고 두 cell을 부호를 붙여 세면 $0$이 되는데, 이는 식 (4)도 아니고 $\rchi(M_{1,1})=1$도 아니다. Cell 분해는 cohomology의 차원에 대한 제한도 준다. 

::: 따름정리 15
$g\geq1$이면 $k>4g-3$에 대하여 $H^k(M_{g,1};\mathbb{Q})=0$이고, $g\geq2$이면 $k>4g-5$에 대하여 $H^k(M_g;\mathbb{Q})=0$이다. 
:::
::: 증명
$n=1$이라 하고, $\Gamma'$을 $H_1(\overline{S};\mathbb{Z}/3)$ 위에 자명하게 작용하는 원소들의 normal subgroup으로 택하여 위의 $Y$를 생각하자. [보조정리 3](#lem3){: data-lid="0xk8q" }에 의하여 모든 cell의 차원은 $2g$ 이상이므로 $p<2g$이면 $H_c^p(Y;\mathbb{Q})=0$이고, Poincaré duality에 의하여 $H_k(Y;\mathbb{Q})=0$이 $k>6g-3-2g=4g-3$에 대하여 성립한다. $H^k(M_{g,1};\mathbb{Q})$는 $H^k(\operatorname{Teich}_{g,1}/\Gamma';\mathbb{Q})$의 invariant subspace이므로 첫째 주장을 얻는다. ([§Mapping class group, ⁋보조정리 14](/ko/math/moduli_of_curves/mapping_class_groups#lem14){: data-lid="b97dh" }) 

$g\geq2$라 하고, $\Gamma'\subseteq\operatorname{Mod}_g$를 $H_1(\overline{S};\mathbb{Z}/3)$ 위에 자명하게 작용하는 원소들의 subgroup, $B=\operatorname{Teich}_g/\Gamma'$, $\pi:\mathcal{C}\rightarrow B$를 universal family를 $\Gamma'$으로 나눈 것이라 하자. $\pi$의 fiber를 따르는 tangent bundle의 first Chern class를 $u\in H^2(\mathcal{C};\mathbb{Q})$라 하면, fiber를 따르는 적분 $\pi_\ast$에 대하여 $\pi_\ast(u\cup\pi^\ast x)=(2-2g)x$이다. 따라서 $x\mapsto u\cup\pi^\ast x$는 단사 $H^k(B;\mathbb{Q})\rightarrow H^{k+2}(\mathcal{C};\mathbb{Q})$이다. $H^\ast(\mathcal{C};\mathbb{Q})$의 $\operatorname{Mod}_g/\Gamma'$-invariant subspace는 $M_{g,1}$의 cohomology이고 $u$는 invariant이므로, 이는 단사 $H^k(M_g;\mathbb{Q})\rightarrow H^{k+2}(M_{g,1};\mathbb{Q})$를 유도한다. $k+2>4g-3$이면 우변은 $0$이다. 
:::

증명의 뒷부분에서 $\mathcal{C}$를 $\operatorname{Mod}_g/\Gamma'$으로 나눈 것이 $M_{g,1}$이라는 것을 사용하였다. 이는 $\mathcal{C}$의 점이 곡선과 그 위의 점, 그리고 marking의 $\Gamma'$-orbit으로 이루어져 있기 때문이다. 같은 관찰을 사용하면 marked point의 개수를 바꿀 때 orbifold Euler characteristic이 어떻게 바뀌는지 알 수 있다. $n=0$인 경우에는 [정리 10](#thm10){: data-lid="c5y44" }을 쓸 수 없으므로, $\operatorname{Mod}_g$의 finite index subgroup $\Gamma'$이 $\operatorname{Teich}_g$ 위에 자유롭게 작용하면 $\operatorname{Teich}_g/\Gamma'$은 어떤 compact smooth manifold with boundary의 interior와 diffeomorphic하다는 Harvey의 정리를 증명 없이 받아들인다. 

::: 명제 16
$2g-2+n>0$이라 하고, $n=0$인 경우도 허용하자. 그럼

$$\rchi_\mathrm{orb}(\mathcal{M}_{g,n+1})=(2-2g-n)\rchi_\mathrm{orb}(\mathcal{M}_{g,n})$$

이다. 
:::
::: 증명
$\Gamma'\subseteq\operatorname{Mod}_{g,n}$을 위와 같이 택하고, 마지막 점을 잊는 homomorphism $\operatorname{Mod}_{g,n+1}\rightarrow\operatorname{Mod}_{g,n}$에 의한 $\Gamma'$의 preimage를 $\Gamma''$이라 하자. 이 homomorphism은 전사이므로 ([§Mapping class group, ⁋보조정리 7](/ko/math/moduli_of_curves/mapping_class_groups#lem7){: data-lid="8g51c" }) 두 index는 같다. $\Gamma''$의 원소가 $\operatorname{Teich}_{g,n+1}$의 점을 고정하면 이는 $(C,p_1,\ldots,p_{n+1})$의 automorphism $\psi$에 해당하고, $\psi$는 $(C,p_1,\ldots,p_n)$의 automorphism으로서 $\Gamma'$의 원소에 해당하므로 identity이다. 즉 $\Gamma''$도 자유롭게 작용한다. 

$B=\operatorname{Teich}_{g,n}/\Gamma'$이라 하고, universal family에서 section들을 제외한 것을 $\Gamma'$으로 나눈 것을 $\mathcal{C}^\circ\rightarrow B$라 하자. 이는 fiber가 $S$인 fiber bundle이다. $\operatorname{Teich}_{g,n+1}$ 위의 universal family에서 마지막 section을 잊으면 $\operatorname{Teich}_{g,n}$ 위의 universal family를 당긴 것이 되고, 마지막 section은 holomorphic map $\operatorname{Teich}_{g,n+1}/\Gamma''\rightarrow\mathcal{C}^\circ$를 정의한다. 임의의 $[C,f]$와 $p\in C\setminus\{p_1,\ldots,p_n\}$에 대하여 $f$를 $P$를 고정하는 isotopy로 움직여 $s_{n+1}$을 $p$로 보내도록 할 수 있으므로 이는 전사이다. $[C,f]$와 $[C',f']$이 같은 점으로 옮겨지면 isomorphism $\psi:(C,p_1,\ldots,p_{n+1})\rightarrow(C',p_1',\ldots,p_{n+1}')$이 존재하여 $f'^{-1}\circ\psi\circ f$의 $\operatorname{Mod}_{g,n}$에서의 class가 $\Gamma'$에 속하고, 따라서 그 $\operatorname{Mod}_{g,n+1}$에서의 class는 $\Gamma''$에 속하므로 이는 단사이다. 같은 차원의 complex manifold 사이의 holomorphic 전단사이므로 이는 biholomorphism이다. 이제 $\rchi(\mathcal{C}^\circ)=\rchi(S)\rchi(B)$를 보이면 된다. 

$n\geq1$이면 $B\times\mathbb{R}_{>0}^n$은 [정리 14](#thm14){: data-lid="lo2ca" }의 증명에서와 같이 유한 개의 cell로 나누어지고, 각 cell은 contractible이므로 그 위에서 $\mathcal{C}^\circ\times\mathbb{R}_{>0}^n$은 cell과 $S$의 곱이다. $\rchi_c$의 additivity에 의하여 $\rchi_c(\mathcal{C}^\circ\times\mathbb{R}_{>0}^n)=\rchi_c(B\times\mathbb{R}_{>0}^n)\rchi_c(S)$이고, 양변의 $(-1)^n$을 약분하면 짝수차원 manifold들에 대한 Poincaré duality에서 원하는 식을 얻는다. $n=0$이면 위에서 받아들인 정리에 의하여 $B$는 compact manifold with boundary와 homotopy equivalent하고, 이는 finite simplicial complex이므로 그 simplex들에 대하여 같은 논증을 적용한다. 
:::

$\rchi_\mathrm{orb}(\mathcal{M}_{0,3})=1$과 식 (4)에서 시작하면

$$\rchi_\mathrm{orb}(\mathcal{M}_{0,n})=(-1)^{n-3}(n-3)!,\qquad\rchi_\mathrm{orb}(\mathcal{M}_{1,n})=\frac{(-1)^n(n-1)!}{12}\tag{5}$$

을 얻는다. 

::: 예시 17
[정리 14](#thm14){: data-lid="hzvd3" }의 합을 $(H,\sigma_0,\sigma_1)$을 모두 나열하여 직접 계산할 수 있다. Edge가 $k$개인 graph들에 대한 $\sum1/\lvert\Aut(G)\rvert$를 $\nu_k$로 적자. Type $(0,3)$에서 $\nu_2=3$, $\nu_3=4$이고 각각 $\lvert V\rvert=1,2$이므로 합은 $1$이다. Type $(0,4)$에서는 $\nu_3,\nu_4,\nu_5,\nu_6$이 $20,99,144,64$이고

$$-20+99-144+64=-1$$

이다. Type $(1,2)$에서는 $\nu_3,\ldots,\nu_6$이 $\frac{10}{3},\frac{47}{4},13,\frac{14}{3}$이고

$$-\frac{10}{3}+\frac{47}{4}-13+\frac{14}{3}=\frac{1}{12}$$

이다. 이들은 모두 식 (5)와 일치한다. Type $(2,1)$에서는 graph의 개수가 edge가 $4$개인 것부터 차례로 $4,21,45,52,29,9$개이고

$$-\frac{21}{8}+\frac{84}{5}-\frac{161}{4}+\frac{93}{2}-\frac{105}{4}+\frac{35}{6}=\frac{1}{120}\tag{6}$$

이다. 
:::

## 다각형의 변을 붙이는 방법의 수

$n=1$인 경우의 합은 다음과 같은 수들로 나타낼 수 있다. $m\geq1$에 대하여 $2m$각형의 변들을 둘씩 짝지어 방향을 거꾸로 하여 붙이는 방법은 $(2m-1)!!$가지이고, 이 가운데 genus $g$의 surface를 주는 것의 개수를 $\varepsilon_g(m)$이라 하자. Vertex의 valence에 제한을 두지 않으면, type $(g,1)$이고 edge가 $m$개인 ribbon graph $G$에서 $\sigma_\infty$를 $h\mapsto h+1$로 만드는 $H\cong\mathbb{Z}/2m$은 $2m$개이고 이들은 $2m/\lvert\Aut(G)\rvert$개의 서로 다른 짝짓기를 준다. 따라서

$$\sum_{\lvert E(G)\rvert=m}\frac{1}{\lvert\Aut(G)\rvert}=\frac{\varepsilon_g(m)}{2m}\tag{7}$$

이다. 식 (1)에 의하여 이 때 vertex의 개수는 $m+1-2g$이다. $\varepsilon_0(0)=1$로 두고 $g\geq1$이면 $\varepsilon_g(0)=0$으로 둔다. 

::: 정리 18 (Harer–Zagier)
$C(m,k)=\sum_{g\geq0}\varepsilon_g(m)k^{m+1-2g}$이라 하자. 그럼 임의의 자연수 $k\geq1$에 대하여

$$1+2\sum_{m\geq0}\frac{C(m,k)}{(2m-1)!!}X^{m+1}=\left(\frac{1+X}{1-X}\right)^k$$

이다. 여기에서 $(-1)!!=1$이다. 
:::
::: 증명
$m\geq1$이라 하고 $c=\sigma_\infty^{-1}\in S_{2m}$을 $2m$-cycle, $\mathcal{I}\subseteq S_{2m}$을 fixed point가 없는 involution들의 conjugacy class라 하자. $\sigma_0=\sigma_1\circ c$이므로 $C(m,k)=\sum_{\sigma\in\mathcal{I}}k^{\kappa(\sigma c)}$이고, $\kappa$는 cycle의 개수이다. $S_{2m}$의 irreducible representation $S^\lambda$의 character를 $\rchi^\lambda$, 차원을 $f^\lambda$라 하면, 변수 $k$개에 $1$을 대입한 $p_\mu=\sum_\lambda\rchi^\lambda(\mu)s_\lambda$에서 $k^{\kappa(\sigma)}=\sum_\lambda\rchi^\lambda(\sigma)s_\lambda(1^k)$이다. ([\[대수적 조합론\] §대칭군의 표현, ⁋정리 10](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm10){: data-lid="9tn4g" }) $\sum_{\sigma\in\mathcal{I}}\sigma$는 group algebra의 center에 속하므로 $S^\lambda$ 위에서 scalar $\lvert\mathcal{I}\rvert\rchi^\lambda(\mathcal{I})/f^\lambda$로 작용하고, $\lvert\mathcal{I}\rvert=(2m-1)!!$이므로

$$\frac{C(m,k)}{(2m-1)!!}=\sum_{\lambda\vdash2m}\frac{\rchi^\lambda(\mathcal{I})\rchi^\lambda(c)}{f^\lambda}s_\lambda(1^k)$$

이다. 

이제 hook $\lambda_j=(2m-j,1^j)$, $0\leq j\leq2m-1$에 대하여 필요한 값들을 구하자. Pieri 공식에 의하여 $0\leq r\leq2m$에 대하여 $h_{2m-r}e_r=s_{\lambda_r}+s_{\lambda_{r-1}}$이고, 여기에서 $s_{\lambda_{-1}}=s_{\lambda_{2m}}=0$이다. ([\[대수적 조합론\] §Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="868lp" }) 따라서

$$(1+y)\sum_{j=0}^{2m-1}y^js_{\lambda_j}=\sum_{r=0}^{2m}y^rh_{2m-r}e_r$$

이고, 우변은 $\exp\bigl(\sum_{i\geq1}(1-(-y)^i)p_it^i/i\bigr)$에서 $t^{2m}$의 계수이다. $s_\lambda$에서 $p_\mu$의 계수는 $\rchi^\lambda(\mu)$를 $\mu$의 centralizer의 order로 나눈 것이므로 다음을 얻는다. 

$$(1+y)\sum_jy^j\rchi^{\lambda_j}(\mu)=\prod_i\bigl(1-(-y)^{\mu_i}\bigr)$$

$\mu=(2m)$이면 이로부터 $\rchi^{\lambda_j}(c)=(-1)^j$이다. $\sum_\lambda\rchi^\lambda(c)^2=2m$이고 hook들이 이미 $2m$을 기여하므로, hook이 아닌 $\lambda$에 대해서는 $\rchi^\lambda(c)=0$이다. $\mu=(2^m)$이면 $y$를 $-y$로 바꾸어

$$\sum_j(-1)^j\rchi^{\lambda_j}(\mathcal{I})y^j=(1+y)^m(1-y)^{m-1}\tag{8}$$

을 얻는다. $\mu=(1^{2m})$이면 $f^{\lambda_j}=\binom{2m-1}{j}$이다. 마지막으로

$$s_{\lambda_j}(1^k)=\binom{k+2m-1-j}{2m}\binom{2m-1}{j}$$

이다. $j=0$이면 이는 $h_{2m}(1^k)$이고, 일반적인 $j$에 대해서는 우변이 점화식 $s_{\lambda_j}(1^k)+s_{\lambda_{j-1}}(1^k)=\binom{k+2m-j-1}{2m-j}\binom{k}{j}$를 만족하는 것을 확인하면 된다. $j\leq k$이면 양변을 $\frac{(k+2m-1-j)!}{2m(k-j)!j!(2m-j)!}$로 나누었을 때 이는

$$(k-j)(2m-j)+(k+2m-j)j=2mk$$

가 되고, $j>k$이면 양변은 $0$이다. 

이들을 대입하면 $f^{\lambda_j}$가 약분되어 $C(m,k)/(2m-1)!!=\sum_j(-1)^j\rchi^{\lambda_j}(\mathcal{I})\binom{k+2m-1-j}{2m}$이다. $\sum_{k\geq1}\binom{k+2m-1-j}{2m}y^{k-1}=y^j/(1-y)^{2m+1}$이므로 식 (8)에 의하여

$$\sum_{k\geq1}\frac{C(m,k)}{(2m-1)!!}y^{k-1}=\frac{(1+y)^m(1-y)^{m-1}}{(1-y)^{2m+1}}=\frac{(1+y)^m}{(1-y)^{m+2}}$$

이고, 이는 $C(0,k)=k$이므로 $m=0$일 때에도 옳다. 따라서 정리의 좌변에 $y^{k-1}$을 곱하여 더하면

$$\begin{aligned}
\frac{1}{1-y}+\frac{2X}{(1-y)^2}\sum_{m\geq0}\left(\frac{X(1+y)}{1-y}\right)^m&=\frac{1}{1-y}+\frac{2X}{(1-y)\bigl(1-y-X(1+y)\bigr)}\\
&=\frac{1+X}{1-X-y(1+X)}=\sum_{k\geq1}\left(\frac{1+X}{1-X}\right)^ky^{k-1}
\end{aligned}$$

이 되어 원하는 식을 얻는다. 
:::

가령 $m=2$이면 $C(2,k)=2k^3+k$, $m=3$이면 $C(3,k)=5k^4+10k^2$이다. 

::: 따름정리 19
$g\geq1$에 대하여 $H_g(x)=\sum_{m\geq0}\frac{\varepsilon_g(m)}{(2m-1)!!}x^m$이라 하고, $u$를 변수로 하는 formal power series

$$\mathcal{A}(x,u)=x+\sum_{j\geq1}\frac{x^{2j+1}}{2j+1}u^j$$

를 생각하자. 그럼 $H_g(x)$는 $\frac{1}{2x}e^{2\mathcal{A}(x,u)}$에서 $u^g$의 계수이다. 특히 $H_g(x)=e^{2x}\sum_{i=2g}^{3g-1}c_ix^i$인 유리수 $c_i$들이 존재한다. 
:::
::: 증명
[정리 18](#thm18){: data-lid="e2x5x" }에 $X=x/k$를 대입하면, $H_0$도 같은 식으로 정의할 때 좌변은 $1+2x\sum_{g\geq0}k^{-2g}H_g(x)$이고, 우변은 $\log\frac{1+X}{1-X}=2\sum_{j\geq0}\frac{X^{2j+1}}{2j+1}$에 의하여 $u=k^{-2}$을 대입한 $e^{2\mathcal{A}(x,u)}$이다. $x$의 각 거듭제곱의 계수는 양변에서 $k^{-2}$의 polynomial이고 이들이 모든 자연수 $k$에 대하여 같으므로, 이는 $u$에 대한 formal power series의 등식이다. $e^{2\mathcal{A}}$에서 $u^g$의 계수는 $e^{2x}$에 $x^{2j_1+1}\cdots x^{2j_l+1}$, $j_1+\cdots+j_l=g$ 꼴의 항들의 일차결합을 곱한 것이고, 이 항의 degree는 $2g+l$이며 $1\leq l\leq g$이다. 
:::

$g=1$이면 $H_1(x)=\frac{1}{3}x^2e^{2x}$이고, 여기에서 $\varepsilon_1(m)$은 $m=2,3,4$일 때 $1,10,70$이다. 

## Harer–Zagier 공식

[정리 14](#thm14){: data-lid="4vq72" }의 합은 valence가 $3$ 이상인 graph에 대한 것이고 식 (7)은 모든 graph에 대한 것이므로, 둘을 비교해야 한다. $g\geq1$에 대하여

$$F_g(t)=\sum_{m\geq1}\frac{\varepsilon_g(m)}{2m}t^m,\qquad Q_g(u)=\sum_G\frac{u^{\lvert E(G)\rvert}}{\lvert\Aut(G)\rvert}$$

라 하자. 둘째 합은 모든 vertex의 valence가 $3$ 이상인 type $(g,1)$의 ribbon graph의 isomorphism class에 대한 것이므로 $Q_g$는 polynomial이다. $(-1)^{\lvert V(G)\rvert}=-(-1)^{\lvert E(G)\rvert}$이므로 [정리 14](#thm14){: data-lid="tdjfe" }는 $\rchi_\mathrm{orb}(\mathcal{M}_{g,1})=-Q_g(-1)$이라는 것이다. 

::: 보조정리 20
$s=(1-4t)^{-1/2}$이라 하면 $F_g(t)=Q_g\bigl(\frac{s-1}{2}\bigr)$이다. 
:::
::: 증명
Type $(g,1)$의 ribbon graph $G$에서 valence가 $1$인 vertex와 이에 붙은 edge를 지우는 것을 반복하고, 남은 graph에서 valence가 $2$인 vertex를 없애고 그 양쪽의 edge를 하나로 합치자. $g\geq1$이므로 남는 graph는 한 점이 아니고, face가 하나이므로 cycle도 아니다. 따라서 이는 모든 vertex의 valence가 $3$ 이상인 type $(g,1)$의 ribbon graph $G_0$이다. 거꾸로 $G$는 $G_0$에서 각 edge를 $r\geq1$개의 edge로 나누고, 이웃한 half-edge 사이의 각 모서리에 vertex가 하나인 것도 허용하여 root를 갖는 plane tree를 하나씩 붙인 것이다. $G$의 automorphism은 $G_0$의 automorphism을 유도하고, $\Aut(G_0)$이 $G_0$의 half-edge들 위에 자유롭게 작용하므로 이는 $\Aut(G_0)$에서 위의 자료를 보존하는 원소들의 subgroup과 같다. 따라서 $\Aut(G_0)$의 orbit마다 stabilizer의 order의 역수를 더하면, $G_0$에 해당하는 $G$들에 대한 $\sum t^{\lvert E(G)\rvert}/\lvert\Aut(G)\rvert$는 위의 자료 전체의 generating function을 $\lvert\Aut(G_0)\rvert$로 나눈 것이다. 

Edge의 개수에 대한 plane tree의 generating function을 $T(t)$라 하자. Root에서 첫 번째 edge를 떼어내면 $T=1+tT^2$이다. $G_0$의 edge들을 나누어 얻은 graph의 모서리의 개수는 half-edge의 개수, 즉 edge의 개수의 두 배이므로, $G_0$의 edge 하나는

$$\sum_{r\geq1}(tT^2)^r=\frac{tT^2}{1-tT^2}=\frac{T-1}{2-T}$$

를 기여한다. $T=\frac{1-\sqrt{1-4t}}{2t}=\frac{2}{1+\sqrt{1-4t}}$를 대입하면 $\frac{T}{2-T}=s$이므로 이는 $\frac{s-1}{2}$이고, 식 (7)에 의하여 원하는 식을 얻는다. 
:::

::: 정리 21 (Harer–Zagier)
Bernoulli number $B_j$를 $\frac{x}{e^x-1}=\sum_{j\geq0}B_j\frac{x^j}{j!}$으로 정의하자. 그럼 $g\geq1$에 대하여

$$\rchi_\mathrm{orb}(\mathcal{M}_{g,1})=-\frac{B_{2g}}{2g}=\zeta(1-2g)$$

이고, $g\geq2$에 대하여

$$\rchi_\mathrm{orb}(\mathcal{M}_g)=\frac{\zeta(1-2g)}{2-2g}=\frac{B_{2g}}{2g(2g-2)}$$

이다. 
:::
::: 증명
[따름정리 19](#cor19){: data-lid="qsmzd" }의 $c_i$에 대하여 $\varepsilon_g(m)$은 $e^{2x}\sum_ic_ix^i$에서 $x^m$의 계수의 $(2m-1)!!$배이다. $x^ie^{2x}$에서 $x^m$을 $(2m-1)!!t^m$으로 바꾸면

$$\sum_{r\geq0}\frac{2^r}{r!}(2i+2r-1)!!t^{i+r}=(2i-1)!!t^i(1-4t)^{-i-1/2}$$

이다. $s$를 [보조정리 20](#lem20){: data-lid="rtmri" }과 같이 두면 $t=\frac{s^2-1}{4s^2}$, $\dd{t}=\frac{\dd{s}}{2s^3}$이므로

$$F_g'(t)\dd{t}=\frac{1}{2t}\sum_i c_i(2i-1)!!t^i(1-4t)^{-i-1/2}\dd{t}=\sum_ic_i\frac{(2i-1)!!}{4^i}(s^2-1)^{i-1}\dd{s}$$

이다. $t=0$은 $s=1$에 해당하고 $Q_g(0)=0$이므로, polynomial의 등식

$$Q_g\Bigl(\frac{s-1}{2}\Bigr)=\sum_ic_i\frac{(2i-1)!!}{4^i}\int_1^s(a^2-1)^{i-1}\dd{a}$$

를 얻는다. $\frac{s-1}{2}=-1$은 $s=-1$이고 $\int_{-1}^1(1-a^2)^{i-1}\dd{a}=\frac{2^{2i-1}((i-1)!)^2}{(2i-1)!}$, $(2i-1)!=2^{i-1}(i-1)!(2i-1)!!$이므로

$$\begin{aligned}
\rchi_\mathrm{orb}(\mathcal{M}_{g,1})=-Q_g(-1)&=-\sum_i(-1)^ic_i\frac{(i-1)!}{2^i}\\
&=-\sum_i(-1)^ic_i\int_0^\infty x^{i-1}e^{-2x}\dd{x}=-\int_0^\infty H_g(-x)\frac{\dd{x}}{x}
\end{aligned}$$

이다. Formal power series $f$에서 $u^g$의 계수를 $[u^g]f$로 적으면, $\mathcal{A}(-x,u)=-\mathcal{A}(x,u)$이므로 [따름정리 19](#cor19){: data-lid="xlzne" }에 의하여 이 값은

$$\frac{1}{2}\int_0^\infty[u^g]e^{-2\mathcal{A}(x,u)}\frac{\dd{x}}{x^2}\tag{9}$$

이다. 

이 적분을 계산하자. $[u^g]e^{-2\mathcal{A}}$은 $e^{-2x}$과 $x^{2g+1}$으로 나누어떨어지는 polynomial의 곱이다. $\partial_x(e^{-2\mathcal{A}}/x)=-e^{-2\mathcal{A}}/x^2-2e^{-2\mathcal{A}}(\partial_x\mathcal{A})/x$이고 $[u^g](e^{-2\mathcal{A}}/x)$은 $x=0$과 $x\rightarrow\infty$에서 $0$이므로, 식 (9)는

$$-\int_0^\infty[u^g]\left(e^{-2\mathcal{A}}\frac{\partial_x\mathcal{A}}{x}\right)\dd{x}\tag{10}$$

과 같다. 한편 $\sqrt{u}\mathcal{A}(x,u)$는 $\sqrt{u}x$의 inverse hyperbolic tangent이므로 $\frac{1}{x}=\sqrt{u}\coth(\sqrt{u}\mathcal{A})$이고, $y\coth y=\sum_{j\geq0}\frac{2^{2j}B_{2j}}{(2j)!}y^{2j}$에 의하여

$$\frac{1}{x}=\frac{1}{\mathcal{A}}+\sum_{j\geq1}\frac{2^{2j}B_{2j}}{(2j)!}u^j\mathcal{A}^{2j-1}$$

이다. 이를 식 (10)에 대입한다. $j\geq1$에 대한 항은 $\Psi_j'(y)=e^{-2y}y^{2j-1}$, $\Psi_j(0)=0$인 함수 $\Psi_j$에 대하여 $u^j\partial_x\Psi_j(\mathcal{A}(x,u))$의 상수배이다. $r\geq1$이면 $[u^r]\Psi_j(\mathcal{A})$는 $e^{-2x}$과 상수항이 $0$인 polynomial의 곱이므로 그 미분의 적분은 $0$이고, 따라서 $j=g$인 항에서 $[u^0]$만이 남는다. $\frac{1}{\mathcal{A}}$에 대한 항은 $\Psi_0'(y)=e^{-2y}/y$인 $\Psi_0$에 대하여 $\partial_x\Psi_0(\mathcal{A})$이다. $[u^g]\Psi_0(\mathcal{A})$는 $\Psi_0^{(l)}(x)$와 degree가 $2g+l$인 monomial의 곱들의 일차결합이고 $x^l\Psi_0^{(l)}(x)$는 $e^{-2x}$과 polynomial의 곱이므로, 이 항의 기여도 $0$이다. 즉 식 (10)은

$$-\frac{2^{2g}B_{2g}}{(2g)!}\int_0^\infty e^{-2x}x^{2g-1}\dd{x}=-\frac{2^{2g}B_{2g}}{(2g)!}\cdot\frac{(2g-1)!}{2^{2g}}=-\frac{B_{2g}}{2g}$$

이다. 이것이 $\zeta(1-2g)$라는 것은 잘 알려진 zeta function의 값이고, $\mathcal{M}_g$에 대한 식은 [명제 16](#prop16){: data-lid="kkc38" }에서 $n=0$으로 두어 얻는다. 
:::

$B_2=\frac{1}{6}$, $B_4=-\frac{1}{30}$, $B_6=\frac{1}{42}$이고 $B_{2g}$의 부호는 $(-1)^{g+1}$이므로, $\rchi_\mathrm{orb}(\mathcal{M}_g)$의 부호는 $(-1)^{g+1}$이다. $g=2,3,4$에서 그 값은 $-\frac{1}{240}$, $\frac{1}{1008}$, $-\frac{1}{1440}$이고, $\lvert B_{2g}\rvert=\frac{2(2g)!}{(2\pi)^{2g}}\zeta(2g)$이므로 그 절댓값은 $g\geq4$에서 증가하며 $g\rightarrow\infty$일 때 지수함수보다 빠르게 커진다. $g=2$에서 $\rchi_\mathrm{orb}(\mathcal{M}_{2,1})=\frac{1}{120}$은 식 (6)의 값과 같다. [명제 16](#prop16){: data-lid="mzjf3" }을 반복하면 $g\geq2$와 $n\geq0$에 대하여

$$\rchi_\mathrm{orb}(\mathcal{M}_{g,n})=(-1)^n\frac{(2g-3+n)!}{2g(2g-2)!}B_{2g}$$

이다. 

::: 예시 22
$\rchi_\mathrm{orb}(\mathcal{M}_2)=-\frac{1}{240}$을 ribbon graph를 거치지 않고 확인하자. Genus $2$의 곡선은 모두 hyperelliptic이고, 이는 $\mathbb{P}^1$ 위의 서로 다른 $6$개의 점의 집합 $B$를 $\PGL(2;\mathbb{C})$의 작용을 제외하고 정하는 것과 같다. ([\[리만 곡면\] §Canonical map, ⁋따름정리 3](/ko/math/riemann_surfaces/canonical_maps#cor3){: data-lid="4q4cr" }) 따라서 $M_2=M_{0,6}/S_6$이고, $B$를 보존하는 $\mathbb{P}^1$의 automorphism들의 group의 order가 $a$이면 $\lvert\Aut(C)\rvert=2a$이다. $M_2$에서 이 order가 $a$인 점들의 집합을 $Z_a$라 하면, $M_{0,6}\rightarrow M_2$의 $Z_a$ 위의 fiber는 $6!/a$개의 점이고 $\operatorname{Teich}_2/\Gamma'\rightarrow M_2$의 $Z_a$ 위의 fiber는 $[\operatorname{Mod}_2:\Gamma']/2a$개의 점이다. $\rchi_c$의 additivity에 의하여

$$\rchi_\mathrm{orb}(\mathcal{M}_2)=\sum_a\frac{\rchi_c(Z_a)}{2a}=\frac{1}{2}\cdot\frac{\rchi(M_{0,6})}{6!}=\frac{1}{2}\cdot\frac{-3!}{720}=-\frac{1}{240}$$

이고, 이는 $\frac{B_4}{4\cdot2}=-\frac{1}{240}$과 일치한다. 
:::

---

**참고문헌**

**[Str]** K. Strebel, *Quadratic differentials*, Ergebnisse der Mathematik und ihrer Grenzgebiete (3) 5, Springer, 1984.  
**[Har]** J. L. Harer, *The virtual cohomological dimension of the mapping class group of an orientable surface*, Inventiones Mathematicae 84 (1986), 157–176.  
**[HZ]** J. Harer and D. Zagier, *The Euler characteristic of the moduli space of curves*, Inventiones Mathematicae 85 (1986), 457–485.  
**[Pen]** R. C. Penner, *The decorated Teichmüller space of punctured surfaces*, Communications in Mathematical Physics 113 (1987), 299–339.  
**[ACG]** E. Arbarello, M. Cornalba and P. A. Griffiths, *Geometry of algebraic curves*, Vol. II, Grundlehren der mathematischen Wissenschaften 268, Springer, 2011.  
