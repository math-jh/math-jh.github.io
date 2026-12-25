---
title: "Rational map의 해소"
description: "곡면에서 정의된 rational map의 indeterminacy를 유한 번의 blowup으로 없앤다. Blowup의 universal property를 증명하고, 이를 이용하여 곡면 사이의 birational morphism이 점의 blowup들의 합성이며 임의의 birational map이 blowup들로 분해된다는 것을 보인다."
excerpt: "Indeterminacy의 해소와 birational map의 분해"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/rational_maps_of_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 2

published: false
---

앞선 글에서 우리는 점의 blowup이 곡면의 불변량을 어떻게 바꾸는지 계산하였다. 이번 글에서는 이것이 곡면 사이의 birational map을 이해하는 데에 충분하다는 것을 보인다. 구체적으로, 곡면 사이의 모든 birational map은 유한 번의 점의 blowup과 그 역으로 분해된다. 차원이 $3$ 이상이면 birational morphism조차 smooth subvariety들의 blowup의 합성이 아닐 수 있으므로, 이는 차원이 $2$라는 것에 크게 의존하는 결과이다. 

증명은 두 단계로 이루어진다. 우선 rational map이 정의되지 않는 점들을 blowup하여 이를 morphism으로 바꾸고, 그 다음 birational morphism이 blowup들의 합성임을 보인다. 둘째 단계에서는 주어진 morphism이 점의 blowup을 지나는지를 판정해야 하며, 이는 blowup의 universal property가 답해 준다. 

앞선 글과 같이 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, surface는 $\mathbb{K}$ 위의 smooth projective connected surface이다. 

## Indeterminacy의 해소

$\varphi:X\dashrightarrow\mathbb{P}^N$을 surface $X$에서 정의된 rational map이라 하자. $\mathbb{P}^N$을 image를 포함하는 가장 작은 linear subspace로 바꾸어 $\varphi$의 image가 어떤 hyperplane에도 포함되지 않는다고 가정하자. $\varphi$를 유리함수들로 $[f_0:\cdots:f_N]$과 같이 적고, 각각의 irreducible curve $\Gamma$에 대하여 $a_\Gamma=-\min_i\ord_\Gamma(f_i)$라 하자. $f_i\neq0$이므로 유한개의 $\Gamma$를 제외하면 $a_\Gamma=0$이고, $D=\sum a_\Gamma\Gamma$에 대하여 $f_i$들은 $\mathcal{O}_X(D)$의 global section이다. 이들이 생성하는 linear system $\mathfrak{d}\subseteq\lvert D\rvert$는 $D$의 정의에 의하여 *fixed component*, 곧 $\mathfrak{d}$의 모든 원소에 공통으로 들어가는 curve를 갖지 않는다. 

::: 명제 1
위의 상황에서 다음이 성립한다. 

1. $\operatorname{Bs}(\mathfrak{d})$는 유한집합이고, $\varphi$가 정의되는 가장 큰 open subset은 $X\setminus\operatorname{Bs}(\mathfrak{d})$이다. 
2. $\mathfrak{d}$의 두 원소로서 공통의 component를 갖지 않는 것이 존재한다. 특히 $D^2\geq0$이다. 
:::
::: 증명
1. $\operatorname{Bs}(\mathfrak{d})$는 curve를 포함하지 않는 closed subset이므로 유한집합이고, 그 바깥에서는 $f_i$들이 $\mathcal{O}_X(D)$를 생성하므로 $\varphi$가 정의된다. 거꾸로 $\varphi$가 $p$의 열린근방 $V$에서 정의된다고 하자. $V$를 줄여 $V\setminus\{p\}$가 base point를 갖지 않는다고 할 수 있다. 그럼 $V\setminus\{p\}$에서 $\varphi^\ast\mathcal{O}(1)\cong\mathcal{O}_X(D)$이고, 이 isomorphism은 좌표 section $\x_i$의 pullback을 $f_i$로 보낸다. $V$의 두 line bundle 사이의 isomorphism은 한 점 위로 유일하게 확장되므로 $V$에서도 같은 것이 성립하고, $\varphi^\ast\x_i$들이 $p$에서 동시에 소멸하지 않으므로 $p$는 base point가 아니다. 

2. $D_0\in\mathfrak{d}$를 고르고 그 component를 $\Gamma_1,\ldots,\Gamma_r$이라 하자. $\mathfrak{d}$를 정의하는 vector space를 $V\subseteq H^0(X,\mathcal{O}_X(D))$라 하면, $\Gamma_j$에서 항등적으로 소멸하는 section들은 $V$의 proper subspace를 이룬다. $\mathbb{K}$가 무한하므로 $V$는 유한개의 proper subspace의 합집합이 아니고, 따라서 어떤 $\Gamma_j$도 포함하지 않는 $D_1\in\mathfrak{d}$가 존재한다. $D^2=D_0\cdot D_1\geq0$이다. 
:::

이제 base point $p$에서 blowup한다. $\mathfrak{d}$의 원소들의 $p$에서의 multiplicity의 최솟값을 $k$라 하면 $k\geq1$이고, 모든 $f_i$의 pullback은 exceptional curve를 따라 order $k$ 이상으로 소멸하므로 이를 fixed component로 덜어낼 수 있다. 

::: 정리 2 (Indeterminacy의 해소)
$\varphi:X\dashrightarrow Y$를 surface $X$에서 projective variety $Y$로의 rational map이라 하자. 그럼 유한 번의 점의 blowup의 합성 $\varepsilon:X'\rightarrow X$가 존재하여 $\varphi\circ\varepsilon:X'\rightarrow Y$가 morphism이다. 필요한 blowup의 횟수는 [명제 1](#prop1){: data-lid="6vnt8" }의 $D$에 대하여 $D^2$을 넘지 않는다. 
:::
::: 증명
$Y\subseteq\mathbb{P}^N$이라 하면 $X'\rightarrow\mathbb{P}^N$이 morphism일 때 그 image는 $Y$에 포함되므로 $Y=\mathbb{P}^N$이라 해도 좋다. $\varphi$가 $p$에서 정의되지 않는다고 하고, $\pi_1:X_1\rightarrow X$를 $p$의 blowup, $E_1$을 그 exceptional curve라 하자. 위에서와 같이 $k_1\geq1$을 택하면 $\varphi\circ\pi_1$을 정의하는 fixed component가 없는 linear system은 $\pi_1^\ast\mathfrak{d}-k_1E_1$이고, 이는 $D_1=\pi_1^\ast D-k_1E_1$의 linear system에 속한다. [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="lhz1j" }에 의하여

$$D_1^2=D^2-k_1^2<D^2$$

이고, [명제 1](#prop1){: data-lid="psmoa" }에 의하여 $D_1^2\geq0$이다. 따라서 이 과정은 많아야 $D^2$번 반복될 수 있고, 끝났을 때 linear system은 base point를 갖지 않는다. 
:::

::: 예시 3
$\mathbb{A}^2$의 automorphism $(\x,\y)\mapsto(\x,\y+\x^2)$은 birational map $\varphi:\mathbb{P}^2\dashrightarrow\mathbb{P}^2$를 정의한다. Homogeneous coordinate $[\z:\x:\y]$에서 이는

$$[\z:\x:\y]\mapsto[\z^2:\x\z:\y\z+\x^2]$$

이다. 직선의 class를 $H$라 하면 $D=2H$이고 $D^2=4$이다. Base point는 $\z=\x=0$인 점 $p=[0:0:1]$ 하나이다. $p$의 근방에서 $\y=1$로 두면 세 section은 $\z^2,\x\z,\z+\x^2$이고, 마지막 것의 multiplicity가 $1$이므로 $k_1=1$이다. 

$p$에서 blowup하고 $\z=\x s$로 적으면 $\x$로 나눈 section들은 $\x s^2,\x s,s+\x$이고 base point는 $\x=s=0$이다. 다시 blowup하고 $s=\x r$로 적으면 $\x^2r^2,\x r,r+1$이 되어 base point는 $\x=0,r=-1$이다. 마지막으로 이 점을 blowup하고 $r=\x w-1$로 적으면

$$\x(\x w-1)^2,\quad\x w-1,\quad w$$

를 얻고, 이들은 동시에 $0$이 되지 않는다. 따라서 세 번의 blowup $\varepsilon:X_3\rightarrow\mathbb{P}^2$ 후에 morphism $\psi=\varphi\circ\varepsilon$을 얻으며, 이 때 $D_3^2=4-1-1-1=1$이다. 

$E_i$를 $i$번째 exceptional curve의 $X_3$에서의 proper transform, $L$을 직선 $\z=0$의 proper transform이라 하자. 두 번째 점은 $E_1$과 $L$이 만나는 점이고, 세 번째 점은 $E_2$ 위의 점이지만 $E_1$과 $L$에는 속하지 않는다. 따라서

$$L^2=1-1-1=-1,\qquad E_1^2=E_2^2=-2,\qquad E_3^2=-1$$

이고, $E_2$는 나머지 세 curve와 한 점씩에서 만나며 그 밖의 교점은 없다. 

{% diagram Math/Algebraic_Surfaces/Rational_Maps_of_Surfaces-1.svg width="19.39em" alt="예시 3의 blowup에 나타나는 네 curve의 배치와 self-intersection number" %}

$e_i$를 $i$번째 exceptional curve의 $X_3$에서의 total transform이라 하면 $D_3=2\varepsilon^\ast H-e_1-e_2-e_3$이고, $D_3$과 $L,E_1,E_2$의 intersection number는 모두 $0$, $E_3$과의 intersection number는 $1$이다. 즉 $\psi$는 $L,E_1,E_2$를 점으로 보내고 $E_3$을 직선으로 보낸다. 
:::

## Blowup의 universal property

Surface $X$의 점 $p$의 blowup $\pi:\widetilde{X}\rightarrow X$에서 ideal sheaf $\mathcal{I}_p\cdot\mathcal{O}_{\widetilde{X}}$는 invertible이었다. ([§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="n8ksd" }) 이 성질은 $\widetilde{X}$를 특징짓는다. 

::: 정리 4 (Blowup의 universal property)
$Y$를 $\mathbb{K}$ 위의 integral scheme, $f:Y\rightarrow X$를 morphism이라 하고, $f(Y)\neq\{p\}$라 하자. 그럼 $f=\pi\circ g$를 만족하는 morphism $g:Y\rightarrow\widetilde{X}$가 존재하는 것은 $\mathcal{I}_p\cdot\mathcal{O}_Y$가 invertible인 것과 동치이다. 또 이러한 $g$는 존재한다면 유일하다. 
:::
::: 증명
유일성을 먼저 보이자. $f=\pi\circ g$이면 $V=f^{-1}(X\setminus\{p\})$에서 $g$는 $\pi^{-1}\circ f$로 결정된다. $V$는 nonempty open subset이고 $Y$는 integral, $\widetilde{X}$는 separated이므로 $g$는 $V$에서의 값으로 결정된다. 

$g$가 존재한다고 하자. $\mathcal{I}_p\cdot\mathcal{O}_{\widetilde{X}}$의 local generator $u$에 대하여 $\mathcal{I}_p\cdot\mathcal{O}_Y$는 $g^\ast u$로 생성된다. $f(Y)\neq\{p\}$이므로 이 ideal은 $0$이 아니고, $Y$가 integral이므로 $g^\ast u$는 nonzerodivisor이다. 따라서 $\mathcal{I}_p\cdot\mathcal{O}_Y$는 invertible이다. 

거꾸로 $\mathcal{I}_p\cdot\mathcal{O}_Y$가 invertible이라 하자. 유일성에 의하여 $g$를 $Y$의 각 점 $q$의 근방에서 정의하면 충분하고, $f(q)\neq p$이면 $\pi$가 $f(q)$의 근방에서 isomorphism이므로 할 일이 없다. $f(q)=p$라 하고, 앞선 글과 같이 $p$의 affine open neighborhood $U=\Spec A$와 $\mathfrak{m}=(x,y)$를 택하자. $R=\mathcal{O}_{Y,q}$에서 $x,y$의 image를 같은 문자로 적으면, 가정에 의하여 적당한 nonzerodivisor $u\in R$에 대하여 $(x,y)R=uR$이다. $x=u\alpha$, $y=u\beta$, $u=ax+by$라 적으면 $u=u(a\alpha+b\beta)$이므로 $a\alpha+b\beta=1$이고, $R$이 local ring이므로 $\alpha$와 $\beta$ 가운데 하나는 가역이다. $\alpha$가 가역이라 하자. 그럼 $x$는 $q$의 근방에서 이 ideal을 생성하고, $\tau=\beta/\alpha$는 $y=x\tau$를 만족하는 함수이다. 따라서

$$A[t]/(y-xt)\rightarrow\mathcal{O}_Y;\qquad t\mapsto\tau$$

는 $q$의 근방에서 $U_x\subset\widetilde{X}$로의 morphism을 정의하고, 이것이 $f$의 lift이다. $\beta$가 가역인 경우에는 $U_y$로의 morphism을 얻는다. 
:::

## Birational morphism의 구조

$f:Y\rightarrow X$를 surface 사이의 birational morphism이라 하자. $f$는 proper이고 dominant이므로 전사이다. 우리는 $f$가 isomorphism이 아닌 점에서 반드시 curve가 한 점으로 모인다는 것을 보일 것이다. 이는 Zariski의 main theorem에서 target이 smooth surface인 특수한 경우이다. 이 경우에는 [\[가환대수학\] §정칙성의 호몰로지 판정, ⁋정리 13](/ko/math/commutative_algebra/homological_criterion_for_regularity#thm13){: data-lid="ttn5c" }에 의하여 regular local ring이 UFD라는 것만으로 직접 증명할 수 있고, 따라서 아래의 논증에서 일반적인 main theorem은 쓰이지 않는다. 

::: 보조정리 5
$f:Y\rightarrow X$를 surface 사이의 birational morphism, $q\in Y$, $p=f(q)$라 하자. 그럼 다음 중 정확히 하나가 성립한다. 

1. $p$의 열린근방 $W$가 존재하여 $f^{-1}(W)\rightarrow W$가 isomorphism이다. 
2. $q$를 지나는 irreducible curve $\Gamma\subset Y$가 존재하여 $f(\Gamma)=\{p\}$이다. 
:::
::: 증명
두 조건이 동시에 성립할 수 없는 것은 분명하다. $f$를 이용하여 $X$와 $Y$의 function field를 같은 것으로 보면 $\mathcal{O}_{X,p}\subseteq\mathcal{O}_{Y,q}$이다. $q$의 affine open neighborhood $V\subseteq Y$를 잡고, $V$의 coordinate ring을 생성하는 유한개의 함수를 $t_1,\ldots,t_n$이라 하자. 

모든 $t_i$가 $\mathcal{O}_{X,p}$에 속하면 이들은 $p$의 적당한 열린근방 $W$에서 regular이고 morphism $s:W\rightarrow V\subseteq Y$를 정의한다. $f\circ s$와 $\id_W$는 nonempty open subset에서 일치하므로 서로 같고, 같은 이유로 $f^{-1}(W)$에서 $s\circ f$는 inclusion과 같다. 따라서 $f^{-1}(W)\rightarrow W$는 $s$를 inverse로 갖는 isomorphism이다. 

이제 어떤 $t=t_i$가 $\mathcal{O}_{X,p}$에 속하지 않는다고 하자. $\mathcal{O}_{X,p}$는 UFD이므로 $t=a/b$이고 $a,b\in\mathcal{O}_{X,p}$는 공통인자를 갖지 않으며 $b$는 가역이 아니라고 할 수 있다. $b\in\mathfrak{m}_p\subseteq\mathfrak{m}_q$이고 $b\neq0$이므로, $q$의 근방에서 $b=0$은 $q$를 지나는 curve를 정의한다. $\Gamma$를 $q$를 지나는 그 component라 하자. $\Gamma$ 위에서 $a=bt$ 또한 $0$이므로 $f(\Gamma)$는 $p$의 근방에서 $\{a=b=0\}$에 포함된다. $a$와 $b$가 공통인자를 갖지 않으므로 이 집합은 $p$의 근방에서 $\{p\}$이고, $f(\Gamma)$는 $p$를 포함하는 irreducible closed subset이므로 $f(\Gamma)=\{p\}$이다. 
:::

$f$가 isomorphism이 되는 nonempty open subset의 여집합은 유한개의 curve와 점으로 이루어지므로, $f$가 점으로 보내는 irreducible curve는 유한개이다. 이를 $f$가 *contract*하는 curve라 부르자. [보조정리 5](#lem5){: data-lid="sjv89" }에 의하여 $f$는 이 curve들의 image인 유한개의 점을 제외한 곳에서 isomorphism이고, contract하는 curve가 없으면 $f$는 isomorphism이다. 

::: 정리 6
$f:Y\rightarrow X$를 surface 사이의 birational morphism이라 하고, $p\in X$에서 $f^{-1}(p)$가 한 점이 아니라 하자. 그럼 $f$는 $p$의 blowup $\pi:\widetilde{X}\rightarrow X$를 지난다. 곧 birational morphism $g:Y\rightarrow\widetilde{X}$가 유일하게 존재하여 $f=\pi\circ g$이다. 
:::
::: 증명
[정리 4](#thm4){: data-lid="ai5rg" }에 의하여, 임의의 $q\in f^{-1}(p)$에 대하여 $\mathfrak{m}_p=(x,y)$가 $S=\mathcal{O}_{Y,q}$에서 principal ideal을 생성하는 것을 보이면 된다. $S$는 UFD이므로 $x$와 $y$의 greatest common divisor $z$를 택하여 $x=zx'$, $y=zy'$으로 적자. $x'$이나 $y'$이 가역이면 $(x,y)S=zS$이다. 그러므로 $x',y'\in\mathfrak{m}_S$라 가정하고 모순을 보인다. 

$f^{-1}(p)$가 한 점이 아니므로 [보조정리 5](#lem5){: data-lid="vwwdn" }에 의하여 $q$를 지나는 curve $\Gamma$가 존재하여 $f(\Gamma)=\{p\}$이다. $x$와 $y$는 $\Gamma$에서 소멸하므로 $\Gamma$의 local equation은 $z$를 나누고, 따라서 $z\in\mathfrak{m}_S$이다. 그럼

$$x,y\in\mathfrak{m}_S^2\tag{1}$$

이다. 이제 rational map $\pi^{-1}\circ f:Y\dashrightarrow\widetilde{X}$에 [정리 2](#thm2){: data-lid="my8wr" }를 적용하여, 점의 blowup들의 합성 $\varepsilon:Y'\rightarrow Y$와 $\pi\circ h=f\circ\varepsilon$을 만족하는 birational morphism $h:Y'\rightarrow\widetilde{X}$를 얻자. 

{% diagram Math/Algebraic_Surfaces/Rational_Maps_of_Surfaces-2.svg width="8.91em" alt="blowup으로의 rational map을 해소하는 commutative diagram" %}

$F=\varepsilon^{-1}(q)$라 하자. 점의 blowup은 fiber가 connected인 closed map이므로 connected closed subset의 preimage는 connected이고, 따라서 $F$는 connected이다. 또 $h(F)\subseteq\pi^{-1}(p)=E$이다. 

먼저 $h$가 $F$의 모든 component에서 constant라 하자. $F$가 connected이므로 $h(F)$는 한 점 $r\in E$이다. $r$이 chart $U_x$에 속한다고 하면 $\tau=y/x$는 $r$의 근방에서 regular이고, 따라서 $h^\ast\tau$는 $F$의 어떤 열린근방에서 regular이다. $\varepsilon$은 closed map이므로 이 근방은 $q$의 어떤 열린근방 $V$에 대한 $\varepsilon^{-1}(V)$를 포함한다. $\varepsilon_\ast\mathcal{O}_{Y'}=\mathcal{O}_Y$이므로 ([§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="93sba" }) $y'/x'=y/x\in S$이다. 그런데 $x'$과 $y'$은 공통인자를 갖지 않고 $x'$은 가역이 아니므로 이는 모순이다. $r\in U_y$인 경우도 같다. 

따라서 $h(F_1)=E$인 $F$의 component $F_1$이 존재하고, $F_1$은 irreducible curve이다. $h$가 contract하는 curve는 유한개이고 $F_1$은 이에 속하지 않으므로, 이들에 속하지 않는 점 $q'\in F_1$을 택할 수 있다. [보조정리 5](#lem5){: data-lid="iv409" }에 의하여 $h$는 $q'$의 근방에서 isomorphism이고, $F_1$을 $E$로 보낸다. $E$의 local equation은 $x$ 또는 $y$이므로 $x$와 $y$ 중 하나는 $F_1$을 따른 order가 $1$이다. 그러나 $\varepsilon(F_1)=\{q\}$이므로 $\mathfrak{m}_S$의 원소의 pullback은 $F_1$에서 소멸하고, 식 (1)에 의하여 $x$와 $y$의 $F_1$을 따른 order는 모두 $2$ 이상이다. 이는 모순이다. 

$g$가 birational인 것은 $f$와 $\pi$가 birational이기 때문이다. 
:::

::: 정리 7
Surface 사이의 birational morphism $f:Y\rightarrow X$는 유한 번의 점의 blowup과 isomorphism의 합성이다. Blowup의 횟수 $n$은 $f$가 contract하는 irreducible curve의 개수와 같고,

$$n=\rho(Y)-\rho(X)=K_X^2-K_Y^2$$

이다. 
:::
::: 증명
$f$가 contract하는 irreducible curve의 개수 $n(f)$에 대한 귀납법을 사용한다. $n(f)=0$이면 [보조정리 5](#lem5){: data-lid="pctw8" }에 의하여 $f$는 isomorphism이다. $n(f)>0$이면 어떤 $p\in X$에 대하여 $f^{-1}(p)$가 curve를 포함하므로, [정리 6](#thm6){: data-lid="8h0bj" }에 의하여 $p$의 blowup $\pi$와 birational morphism $g:Y\rightarrow\widetilde{X}$에 대하여 $f=\pi\circ g$이다. $g$가 contract하는 curve는 $f$도 contract한다. 한편 $f$가 contract하지만 $g$는 contract하지 않는 curve $\Gamma$는 $g(\Gamma)=E$를 만족한다. $g$는 유한개의 점을 제외하면 isomorphism이므로 이러한 $\Gamma$는 정확히 하나 존재한다. 따라서 $n(g)=n(f)-1$이고 귀납법에 의하여 첫째 주장이 성립한다. 점의 blowup마다 $\rho$는 $1$만큼 커지고 $K^2$은 $1$만큼 작아지므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="e0ncv" }) 마지막 식을 얻는다. 
:::

이로부터 birational morphism이 contract하는 curve들의 모양을 알 수 있다. 

::: 따름정리 8
$f:Y\rightarrow X$를 surface 사이의 birational morphism이라 하고, $f$가 contract하는 irreducible curve들을 $C_1,\ldots,C_n$이라 하자. 

1. $\Pic(Y)=f^\ast\Pic(X)\oplus\bigoplus_{i=1}^n\mathbb{Z}C_i$이고, 두 summand는 intersection number에 대하여 서로 orthogonal하며 $f^\ast D\cdot f^\ast D'=D\cdot D'$이다. 
2. Matrix $(C_i\cdot C_j)$는 $\mathbb{Z}$ 위에서 $-I_n$과 congruent하다. 특히 negative definite이고 행렬식은 $(-1)^n$이다. 
3. 모든 $C_i$는 $\mathbb{P}^1$이고, $C_1\cup\cdots\cup C_n$은 simple normal crossing을 갖는다. $f^{-1}(p)$가 한 점이 아니면 그 dual graph는 tree이고, 그 component 중 적어도 하나는 $C_i^2=-1$을 만족한다. 
4. 모든 $i$에 대하여 $H^i(Y,\mathcal{O}_Y)\cong H^i(X,\mathcal{O}_X)$이다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="j4zst" }과 같이 $f$를 점의 blowup들의 합성으로 적고, $i$번째 exceptional curve의 $Y$에서의 proper transform을 $C_i$, total transform을 $e_i$라 하자. [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="f2y8g" }을 반복하여 적용하면 $\Pic(Y)=f^\ast\Pic(X)\oplus\bigoplus\mathbb{Z}e_i$이고 $e_i\cdot e_j=-\delta_{ij}$, $e_i\cdot f^\ast D=0$이다. 한편 음이 아닌 정수 $a_{ij}$에 대하여 $e_i=C_i+\sum_{j>i}a_{ij}C_j$이므로 $\{e_i\}$와 $\{C_i\}$ 사이의 변환은 대각성분이 $1$인 triangular matrix로 주어진다. 이로부터 1과 2가 나온다. 

3은 blowup의 횟수에 대한 귀납법으로 보인다. $X$의 점 $p$를 처음 blowup하면 $p$ 위의 dual graph는 하나의 vertex이다. Simple normal crossing을 갖는 curve의 점 $q$를 blowup하면 그 total transform의 support 또한 simple normal crossing을 갖는다. Dual graph의 변화는 $q$가 한 component에만 속하면 그 vertex에 새로운 vertex를 하나 잇는 것이고, $q$가 두 component의 교점이면 이들을 잇는 edge의 중간에 새로운 vertex를 넣는 것이다. 두 경우 모두 tree는 tree가 된다. $p$ 위에서 일어나는 마지막 blowup의 exceptional curve는 그 뒤의 blowup들에 영향을 받지 않으므로 self-intersection이 $-1$이다. 

4는 [§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="ivfxd" }의 다섯째 결과를 반복하여 적용한 것이다. 
:::

[예시 3](#ex3){: data-lid="hui0t" }의 $\varepsilon$이 contract하는 $E_1,E_2,E_3$의 matrix는

$$\begin{pmatrix}-2&1&0\\1&-2&1\\0&1&-1\end{pmatrix}$$

이고 행렬식은 $-1$이다. $\psi$가 contract하는 $E_1,E_2,L$에 대해서도 같은 matrix를 얻는다. 

## Birational map의 분해

::: 정리 9
$\varphi:X\dashrightarrow X'$을 surface 사이의 birational map이라 하자. 그럼 surface $Y$와, 각각이 점의 blowup들과 isomorphism의 합성인 두 morphism $f:Y\rightarrow X$, $f':Y\rightarrow X'$이 존재하여 $\varphi\circ f=f'$이다. 
:::
::: 증명
[정리 2](#thm2){: data-lid="9ymhi" }에 의하여 점의 blowup들의 합성 $f:Y\rightarrow X$가 존재하여 $f'=\varphi\circ f$가 morphism이다. $f'$은 birational morphism이므로 [정리 7](#thm7){: data-lid="sr2ji" }을 적용하면 된다. 
:::

따라서 점의 blowup에 의해 변하지 않는 양은 모두 birational 불변량이다. 앞선 글에서 plurigenera $P_n$과 $p_g$가 birational 불변량이라는 것은 form의 pullback으로 직접 얻었지만, $q$에 대해서는 위의 분해가 필요하다. 

::: 따름정리 10
$X$와 $X'$이 birational인 surface이면 $q(X)=q(X')$, $\rchi(\mathcal{O}_X)=\rchi(\mathcal{O}_{X'})$이고 $K_X^2+\rho(X)=K_{X'}^2+\rho(X')$이다. $\mathbb{K}=\mathbb{C}$이면 $b_1(X)=b_1(X')$, $K_X^2+e(X)=K_{X'}^2+e(X')$, $\pi_1(X)\cong\pi_1(X')$이다. 
:::
::: 증명
[정리 9](#thm9){: data-lid="l5hsu" }에 의하여 $X'$이 $X$의 한 점 $p$의 blowup $\widetilde{X}$인 경우만 보이면 되고, fundamental group을 제외한 것은 [§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="uuh32" }이다. $B$를 $p$를 중심으로 하는 작은 열린 공이라 하면 $X=(X\setminus\{p\})\cup B$이고 $\widetilde{X}=(\widetilde{X}\setminus E)\cup\pi^{-1}(B)$이다. 두 경우 모두 교집합은 $B\setminus\{p\}$로서 $S^3$과 homotopy equivalent하므로 simply connected이다. $B$는 contractible이고 $\pi^{-1}(B)$는 $E\cong S^2$로 deformation retract하므로 이들도 simply connected이다. 따라서 [\[대수적 위상수학\] §피복공간, ⁋따름정리 14](/ko/math/algebraic_topology/covering_spaces#cor14){: data-lid="1f1no" }에 의하여 두 fundamental group은 모두 $\pi_1(X\setminus\{p\})$와 isomorphic하다. 
:::

::: 예시 11
$\mathbb{P}^1\times\mathbb{P}^1$은 $\mathbb{P}^2$와 birational하지만 $K^2$이 각각 $8$과 $9$이므로 isomorphic하지 않다. 둘 사이의 birational map을 [정리 9](#thm9){: data-lid="7jd5a" }와 같이 분해하자. $\pi:Y\rightarrow\mathbb{P}^2$를 서로 다른 두 점 $p_1,p_2$의 blowup, $E_1,E_2$를 그 exceptional curve라 하고 직선의 pullback의 class를 $H$라 하자. $p_i$를 지나는 직선들의 linear system $\lvert H-E_i\rvert$는 $Y$에서 base point를 갖지 않고 $(H-E_i)^2=0$이므로 morphism $Y\rightarrow\mathbb{P}^1$을 정의한다. 이 둘을 묶은

$$f:Y\rightarrow\mathbb{P}^1\times\mathbb{P}^1$$

은 일반적인 점 $r$을 두 직선 $\overline{p_1r}$과 $\overline{p_2r}$의 짝으로 보내므로 birational이다. $K_Y^2=9-2=7$이므로 [정리 7](#thm7){: data-lid="69uho" }에 의하여 $f$는 정확히 하나의 curve를 contract하고 한 점의 blowup이다. $p_1$과 $p_2$를 지나는 직선의 proper transform $L=H-E_1-E_2$에 대하여 $L\cdot(H-E_1)=L\cdot(H-E_2)=0$이므로 contract되는 curve는 $L$이고, $L^2=1-1-1=-1$이다. 즉 $\mathbb{P}^2$의 두 점의 blowup은 $\mathbb{P}^1\times\mathbb{P}^1$의 한 점의 blowup과 isomorphic하다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
