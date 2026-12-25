---
title: "General type 곡면과 pluricanonical map"
description: "Kodaira dimension이 2인 minimal surface를 canonical divisor가 nef이고 self-intersection number가 양수인 것으로 특징짓고, (-2)-curve의 유한성과 Ramanujam의 vanishing theorem을 증명하여 plurigenera를 계산한다. Bogomolov의 instability 정리로부터 Reider의 정리를 유도하고, 이를 이용하여 pluricanonical map이 embedding이 되는 범위를 구한다."
excerpt: "(-2)-curve의 유한성, Ramanujam의 vanishing theorem, Reider의 정리와 pluricanonical map"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/surfaces_of_general_type
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 20

published: false
---

Genus가 $2$ 이상인 smooth projective curve $C$에서는 $K_C$가 ample이고, $m\geq3$이면 $\lvert mK_C\rvert$는 항상 $C$를 projective space 안에 넣는다. Kodaira dimension이 $2$인 surface에서도 plurigenera는 $m$의 이차함수로 증가하므로 비슷한 결과를 기대할 수 있다. 그러나 이 때 $K_X$는 nef일 뿐 일반적으로 ample이 아니고, $K_X$와의 intersection number가 $0$인 rational curve가 있으면 모든 pluricanonical map이 이를 한 점으로 보낸다. 

이번 글에서는 이러한 curve가 유한개라는 것을 보인 후, $K_X$가 ample이 아니어도 Kodaira vanishing과 같은 결론이 성립한다는 것을 증명하여 plurigenera를 계산한다. 그 다음 $\lvert mK_X\rvert$의 base point와, 이 linear system이 분리하지 못하는 점들을 조사한다. $\lvert mK_X\rvert$가 어떤 점을 base point로 갖거나 두 점을 분리하지 못하면, 그 점들을 지나면서 $K_X$와의 intersection number가 작은 curve가 존재해야 한다는 것이 이 때의 원리이다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이고, curve는 $0$이 아닌 effective divisor이다. 

## General type의 정의와 판정

::: 정의 1
Kodaira dimension이 $2$인 surface를 *surface of general type*이라 부른다. ([\[대수다양체\] §고다이라 소멸정리, ⁋정의 4](/ko/math/algebraic_varieties/kodaira_vanishing#def4){: data-lid="hp3rp" })
:::

$\kappa(X)$는 birational 불변량이므로 general type인지의 여부도 그러하다. 앞선 글들의 결과를 모으면, 이는 intersection number만으로 판정할 수 있다. 

::: 명제 2
$X$를 surface라 하자. 

1. $X$가 minimal이라 하자. $X$가 surface of general type인 것은 $K_X$가 nef이고 $K_X^2>0$인 것과 동치이다. 
2. $X$가 surface of general type이면 그 minimal model $X_0$은 isomorphism을 무시하면 유일하고, $K_X^2\leq K_{X_0}^2$이며 등호는 $X$가 minimal일 때에만 성립한다. 
3. $K_X^2>0$이고 $X$가 rational이 아니면 $X$는 surface of general type이다. 
:::
::: 증명
1. $\kappa(X)=2$이면 $X$는 ruled surface가 아니므로 [§Kodaira dimension과 Enriques의 정리, ⁋명제 4](/ko/math/algebraic_surfaces/enriques_theorem#prop4){: data-lid="06w67" }에 의하여 $K_X$는 nef이다. $K_X$가 nef일 때 $\kappa(X)=2$인 것과 $K_X^2>0$인 것은 동치이다. ([§Kodaira dimension과 Enriques의 정리, ⁋명제 5](/ko/math/algebraic_surfaces/enriques_theorem#prop5){: data-lid="boear" })

2. 유일성은 [§Kodaira dimension과 Enriques의 정리, ⁋따름정리 13](/ko/math/algebraic_surfaces/enriques_theorem#cor13){: data-lid="0i8o3" }이고, $K_{X_0}^2-K_X^2$은 $X\rightarrow X_0$에 필요한 점의 blowup의 횟수이다. ([§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="jvrmp" })

3. $X_0$을 $X$의 minimal model이라 하면 $K_{X_0}^2\geq K_X^2>0$이다. $K_{X_0}$이 nef가 아니라 하면 $\kappa(X)=-\infty$이고, $X$가 rational이 아니므로 $X_0$은 genus $b\geq1$인 curve 위의 geometrically ruled surface이다. ([§Kodaira dimension과 Enriques의 정리, ⁋따름정리 13](/ko/math/algebraic_surfaces/enriques_theorem#cor13){: data-lid="7y643" }) 그럼 $K_{X_0}^2=8(1-b)\leq0$이므로 ([§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="azjzk" }) 모순이다. 따라서 $K_{X_0}$은 nef이고, 1에 의하여 $X_0$은 surface of general type이다. 
:::

셋째 결과의 역은 성립하지 않는다. Surface of general type을 여러 번 blowup하면 $K_X^2$은 얼마든지 작아지기 때문이다. 

::: 예시 3
1. $C_1,C_2$를 genus가 $g_1,g_2\geq2$인 smooth projective curve라 하고 $X=C_1\times C_2$라 하자. $K_X=\pr_1^\ast K_{C_1}+\pr_2^\ast K_{C_2}$는 ample이고

    $$K_X^2=8(g_1-1)(g_2-1),\qquad\rchi(\mathcal{O}_X)=(g_1-1)(g_2-1)$$

    이므로 $X$는 minimal surface of general type이다. [§Kodaira dimension과 Enriques의 정리, ⁋예시 2](/ko/math/algebraic_surfaces/enriques_theorem#ex2){: data-lid="5dmyt" }에 의하여 $m\geq2$이면 $P_m(X)=(2m-1)^2(g_1-1)(g_2-1)$이다. 

2. $X\subset\mathbb{P}^{r+2}$를 degree가 $d_1,\ldots,d_r\geq2$인 hypersurface들의 smooth complete intersection이라 하고, $H$를 hyperplane section이라 하자. $X$의 conormal bundle은 $\bigoplus_i\mathcal{O}_X(-d_i)$이므로

    $$K_X\sim\Bigl(\sum_{i=1}^rd_i-r-3\Bigr)H=\Bigl(\sum_{i=1}^r(d_i-1)-3\Bigr)H$$

    이다. 따라서 $\sum_i(d_i-1)\geq4$이면 $K_X$는 ample이고 $X$는 minimal surface of general type이다. 나머지는 유한개로, $(d_1,\ldots,d_r)$이 $(2),(3),(2,2)$이면 $-K_X$가 ample이고, $(4),(2,3),(2,2,2)$이면 $K_X\sim0$이다. 
:::

## $(-2)$-curve

$K_X$가 nef이고 $K_X^2>0$이면, Hodge index theorem에 의하여 $K_X$의 orthogonal complement는 negative definite이다. $K_X$와의 intersection number가 $0$인 curve들은 모두 여기에 놓이므로 많을 수 없다. 

::: 명제 4
$X$를 minimal surface of general type이라 하자. 

1. $X$ 위의 irreducible curve $C$에 대하여, $K_X\cdot C=0$인 것은 $C$가 $(-2)$-curve인 것과 동치이다. ([§Castelnuovo의 contraction 정리, ⁋정의 1](/ko/math/algebraic_surfaces/castelnuovo_contraction#def1){: data-lid="f1qoo" })
2. 서로 다른 $(-2)$-curve들의 class는 $\Num(X)\otimes\mathbb{R}$에서 linearly independent이고, 그 intersection matrix는 negative definite이다. 특히 $X$의 $(-2)$-curve는 $\rho(X)-1$개 이하이다. 
3. $K_X$가 ample인 것은 $X$가 $(-2)$-curve를 갖지 않는 것과 동치이다. 
:::
::: 증명
$K_X^2>0$이고 $\Num(X)\otimes\mathbb{R}$의 intersection form의 signature는 $(1,\rho(X)-1)$이므로 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="ssixo" }), $K_X$의 orthogonal complement $K_X^\perp$은 차원이 $\rho(X)-1$이고 그 위에서 intersection form은 negative definite이다. 

1. $K_X\cdot C=0$이라 하자. $C$는 ample divisor와의 intersection number가 양수이므로 numerically trivial이 아니고, 따라서 $C^2<0$이다. [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="r2scd" }에 의하여 $2p_a(C)-2=C^2<0$이므로 $p_a(C)=0$이고, $C\cong\mathbb{P}^1$이며 $C^2=-2$이다. 역은 같은 식에서 바로 나온다. 

2. $C_1,\ldots,C_r$을 서로 다른 $(-2)$-curve라 하고 $\sum_ia_iC_i\equiv0$이라 하자. $a_i>0$인 항들의 합을 $P$, $a_i<0$인 항들의 합의 부호를 바꾼 것을 $Q$라 하면 $P\equiv Q$이다. $P$와 $Q$는 공통의 component를 갖지 않으므로 $P^2=P\cdot Q\geq0$이고, $P\in K_X^\perp$이므로 $P\equiv0$이다. $P$의 계수들은 음이 아니고 ample divisor와 각 $C_i$의 intersection number는 양수이므로 $P=0$이다. 같은 이유로 $Q=0$이다. 따라서 $C_i$들은 $K_X^\perp$의 linearly independent인 원소들이고, $r\leq\rho(X)-1$이며 $(C_i\cdot C_j)$는 negative definite이다. 

3. $K_X^2>0$이므로 [§Curve의 cone과 ample cone, ⁋정리 3](/ko/math/algebraic_surfaces/cone_of_curves#thm3){: data-lid="oghdt" }에 의하여 $K_X$가 ample인 것은 $K_X\cdot C=0$인 irreducible curve가 없는 것과 같다. 
:::

$(-2)$-curve를 많이 갖는 surface는 double cover로 만들 수 있다. 다음 명제는 다음 글에서도 계속 사용한다. 

::: 명제 5
$Y$를 surface, $L$을 $Y$ 위의 divisor, $B\in\lvert2L\rvert$를 $0$이 아닌 reduced smooth divisor라 하자. $B$는 connected가 아니어도 된다. 그럼 surface $X$와, $B$ 위에서만 ramified된 degree $2$의 finite morphism $\theta:X\rightarrow Y$가 존재하여 $\theta_\ast\mathcal{O}_X\cong\mathcal{O}_Y\oplus\mathcal{O}_Y(-L)$이고 다음이 성립한다. 

1. $K_X\sim\theta^\ast(K_Y+L)$이고 $K_X^2=2(K_Y+L)^2$이다. 
2. $Y$ 위의 divisor $D$에 대하여 $H^i(X,\theta^\ast D)\cong H^i(Y,D)\oplus H^i(Y,D-L)$이다. 따라서

    $$P_m(X)=h^0\bigl(Y,m(K_Y+L)\bigr)+h^0\bigl(Y,mK_Y+(m-1)L\bigr)\tag{1}$$

    이다. 
3. $q(X)=q(Y)+h^1(Y,-L)$이고 $\rchi(\mathcal{O}_X)=2\rchi(\mathcal{O}_Y)+\frac{1}{2}L\cdot(L+K_Y)$이다. 
:::
::: 증명
$s\in H^0(Y,\mathcal{O}_Y(2L))$을 $B$를 정의하는 section이라 하고, $X$를 line bundle $\mathcal{O}_Y(L)$의 total space 안에서 $z^2=s$로 정의되는 closed subscheme이라 하자. $z$는 fiber의 좌표, 곧 $\mathcal{O}_Y(L)$의 pullback의 tautological section이다. $\mathcal{O}_Y(L)$이 trivial인 affine open subset 위에서 $X$는 $z^2=f$로 주어지고, 그 coordinate ring은 $1,z$를 basis로 갖는 free module이므로 $\theta_\ast\mathcal{O}_X\cong\mathcal{O}_Y\oplus\mathcal{O}_Y(-L)$이다. $f\neq0$인 점에서 $\theta$는 étale이다. $f=0$인 점에서는 $B$가 smooth이므로 $f$를 포함하는 $Y$의 local parameter $(f,y)$를 택할 수 있고, $(z,y)$가 $X$의 local parameter가 된다. 따라서 $X$는 smooth이다. 어떤 effective divisor $G$에 대하여 $-L\sim G$라면 $0\sim B+2G$가 되어 $B\neq0$에 모순이므로 $h^0(Y,-L)=0$이다. 따라서 $h^0(\mathcal{O}_X)=1+h^0(Y,-L)=1$이고 $X$는 connected이다. 

1. $R=\{z=0\}$이라 하면 $z$는 $\theta^\ast\mathcal{O}_Y(L)$의 section이므로 $R\sim\theta^\ast L$이다. 위의 좌표에서 $\theta^\ast(\dd{f}\wedge\dd{y})=2z\dd{z}\wedge\dd{y}$이므로 $K_X\sim\theta^\ast K_Y+R\sim\theta^\ast(K_Y+L)$이다. $\theta$의 degree가 $2$이므로 둘째 식을 얻는다. 
2. $\theta$는 finite이므로 $H^i(X,\theta^\ast D)\cong H^i(Y,\theta_\ast\theta^\ast\mathcal{O}_Y(D))$이고, projection formula에 의하여 $\theta_\ast\theta^\ast\mathcal{O}_Y(D)\cong\mathcal{O}_Y(D)\oplus\mathcal{O}_Y(D-L)$이다. $D=m(K_Y+L)$이면 식 (1)을 얻는다. 
3. 2에서 $D=0$으로 두면 $q(X)$에 대한 식과 $\rchi(\mathcal{O}_X)=\rchi(\mathcal{O}_Y)+\rchi(\mathcal{O}_Y(-L))$을 얻는다. Riemann–Roch 정리에 의하여 $\rchi(\mathcal{O}_Y(-L))=\rchi(\mathcal{O}_Y)+\frac{1}{2}L\cdot(L+K_Y)$이다. 
:::

$C\subset Y$가 $B$에 포함되지 않는 smooth rational curve이고 $B$와 서로 다른 두 점에서 transversal하게 만나면, $\theta^{-1}(C)\rightarrow C$는 두 점 위에서만 ramified된 double cover이므로 $\theta^{-1}(C)\cong\mathbb{P}^1$이고, 그 self-intersection number는 $2C^2$이다. $C$가 $B$의 component이면 $\theta^\ast C=2C'$이고 $C'\cong C$, $C'^2=C^2/2$이다. 

::: 예시 6
$\mathbb{P}^2$의 직선 여덟 개를 어느 셋도 한 점에서 만나지 않도록 택하고, $Y$를 이들의 교점 $\binom{8}{2}=28$개의 blowup이라 하자. $H$를 직선의 pullback, $E_1,\ldots,E_{28}$을 exceptional curve라 하고 $L=4H-\sum_iE_i$라 하자. 여덟 직선의 proper transform의 합 $B$는 $8H-2\sum_iE_i=2L$과 linearly equivalent하고, 서로 만나지 않는 smooth curve들로 이루어지므로 [명제 5](#prop5){: data-lid="h5wph" }의 $\theta:X\rightarrow Y$를 얻는다. $K_Y=-3H+\sum_iE_i$이므로 $K_Y+L=H$이고

$$K_X\sim\theta^\ast H,\qquad K_X^2=2,\qquad\rchi(\mathcal{O}_X)=2+\frac{1}{2}L\cdot H=4$$

이다. 식 (1)에 의하여 $p_g(X)=h^0(Y,H)+h^0(Y,K_Y)=3$이고, 따라서 $q(X)=0$이다. $K_X$는 nef이므로 $X$는 minimal surface of general type이다. 

$K_X\cdot C=0$인 irreducible curve $C$는 $H\cdot\theta_\ast C=0$을 만족하는 것이므로 어떤 $E_i$ 위에 놓인다. $E_i\cdot B=2$이고 $E_i$는 $B$와 서로 다른 두 점에서 만나므로, $\theta^{-1}(E_i)$는 self-intersection number가 $-2$인 smooth rational curve이다. 즉 $X$는 정확히 $28$개의 $(-2)$-curve를 갖고, 이들은 서로 만나지 않으며, [명제 4](#prop4){: data-lid="t3nsy" }에 의하여 $\rho(X)\geq29$이다. 

한편 $\mathbb{P}^2$의 smooth octic curve를 branch curve로 갖는 double cover $X'\rightarrow\mathbb{P}^2$도 $K_{X'}^2=2$, $\rchi(\mathcal{O}_{X'})=4$, $p_g(X')=3$을 만족하지만, 이 때 $K_{X'}$은 직선의 pullback이고 $X'\rightarrow\mathbb{P}^2$는 finite이므로 $K_{X'}$은 ample이다. 따라서 $(-2)$-curve의 개수는 이 불변량들로 정해지지 않는다. 
:::

## 1-connected divisor와 vanishing

$X$가 minimal surface of general type이면 $m\geq2$일 때 $h^2(mK_X)=h^0((1-m)K_X)=0$이다. 실제로 ample divisor $A$에 대하여 $K_X\cdot A>0$이기 때문이다. 따라서 $P_m(X)$를 계산하는 데에 남은 것은 $h^1(mK_X)$이고, Serre duality에 의하여 이는 $h^1(-(m-1)K_X)$와 같다. $X$가 $(-2)$-curve를 갖지 않으면 [명제 4](#prop4){: data-lid="lms4n" }에 의하여 $K_X$가 ample이므로 이 값은 Kodaira vanishing theorem에 의하여 $0$이다. $(-2)$-curve가 있을 때에는 이 정리를 적용할 수 없고, nef이고 self-intersection number가 양수인 divisor에 대한 vanishing이 필요하다. 

$D$를 effective divisor라 하면 exact sequence

$$0\rightarrow\mathcal{O}_X(-D)\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_D\rightarrow0$$

에 의하여, $H^1(X,\mathcal{O}_X(-D))$는 $H^0(\mathcal{O}_X)\rightarrow H^0(\mathcal{O}_D)$의 cokernel과 $H^1(\mathcal{O}_X)\rightarrow H^1(\mathcal{O}_D)$의 kernel로 나뉜다. $D$가 reduced가 아니면 $D$가 connected라는 것만으로는 $h^0(\mathcal{O}_D)=1$이라 할 수 없고, 더 강한 조건이 필요하다. Curve $D$에 대하여, $D=D_1+D_2$를 만족하는 임의의 curve $D_1,D_2$가 $D_1\cdot D_2\geq1$을 만족하면 $D$를 *1-connected*라 부른다. 

::: 보조정리 7
$D$를 surface $X$ 위의 curve라 하자. 

1. $D$가 nef이고 $D^2>0$이면 $D$는 1-connected이다. 
2. $D$가 1-connected이면 $h^0(D,\mathcal{O}_D)=1$이고, $D$의 support는 connected이다. 
:::
::: 증명
1. $D=D_1+D_2$이고 $x=-D_1\cdot D_2\geq0$이라 가정하자. $a_i=D\cdot D_i$라 하면 $a_1,a_2\geq0$이고 $a_1+a_2=D^2>0$이며, $D_i^2=a_i+x$이다. $a_1>0$이라 해도 일반성을 잃지 않는다. 그럼 $D_1^2>0$이므로 Hodge index theorem에 의하여 $D_1^2D_2^2\leq(D_1\cdot D_2)^2$, 곧

    $$(a_1+x)(a_2+x)\leq x^2$$

    이고, 이를 전개하면 $a_1a_2+x(a_1+a_2)\leq0$이다. 따라서 $x=0$이고 $a_2=0$이며, $D_2^2=0$이고 $D\cdot D_2=0$이다. $D^2>0$이므로 다시 Hodge index theorem에 의하여 $D_2\equiv0$이고, 이는 $D_2$가 curve라는 것에 모순이다. 

2. $D$의 support가 서로 만나지 않는 두 부분으로 나누어지면 $D=D_1+D_2$, $D_1\cdot D_2=0$이므로 support는 connected이다. 상수가 아닌 $s\in H^0(D,\mathcal{O}_D)$가 존재한다고 가정하자. $D$의 support 위의 reduced curve는 connected이고 projective이므로 그 위에서 $s$는 상수이고, 이 상수를 빼면 $s\neq0$이 $D$의 모든 component 위에서 $0$이라 할 수 있다. $0<D_1\leq D$이고 $s\vert_{D_1}=0$인 divisor 가운데 maximal인 것을 $D_1$이라 하자. $s\neq0$이므로 $D_2=D-D_1$은 curve이다. $s$는 $\mathcal{O}_D\rightarrow\mathcal{O}_{D_1}$의 kernel $\mathcal{O}_X(-D_1)\vert_{D_2}$의 section이다. $C$를 $D_2$의 component라 하면, $D_1$이 maximal이므로 $s$의 $\mathcal{O}_X(-D_1)\vert_C$에서의 image는 $0$이 아니고, 따라서 $-D_1\cdot C\geq0$이다. 이를 $D_2$의 모든 component에 대하여 더하면 $D_1\cdot D_2\leq0$이고, 이는 $D$가 1-connected라는 것에 모순이다. 
:::

우리는 effective가 아닌 divisor에도 vanishing을 적용해야 한다. 가령 $p_g(X)=0$이면 $K_X$는 effective divisor와 linearly equivalent하지 않다. 이 경우는 적당한 cover로 옮겨 effective인 경우로 바꿀 수 있다. 이 때 normal projective surface의 resolution이 존재한다는 것을 증명 없이 사용한다. 

::: 보조정리 8
$\mathcal{L}$을 surface $X$ 위의 line bundle이라 하고, $n\geq1$과 $0$이 아닌 section $s_1,\ldots,s_r\in H^0(X,\mathcal{L}^n)$이 주어졌다 하자. 그럼 surface $X'$과 전사이고 generically finite인 morphism $p:X'\rightarrow X$, 그리고 $t_1,\ldots,t_r\in H^0(X',p^\ast\mathcal{L})$이 존재하여 $t_i^n=p^\ast s_i$이다. 또 $X$ 위의 임의의 line bundle $\mathcal{N}$과 $i=0,1$에 대하여 $p^\ast:H^i(X,\mathcal{N})\rightarrow H^i(X',p^\ast\mathcal{N})$은 단사이다. 
:::
::: 증명
$\mathcal{L}^{\oplus r}$의 total space 안에서 $t_i^n=s_i$, $1\leq i\leq r$로 정의되는 closed subscheme은 $X$ 위에서 finite이고 전사이다. 이는 finite flat이므로 모든 irreducible component가 $X$로 전사이다. 그 가운데 하나를 $W$라 하면 $W$는 projective이고, $W$의 normalization의 resolution을 $X'$이라 하면 $t_i$들의 pullback이 원하는 section이다. 

$X$의 open subset $U$에 대하여 $h\in H^0(p^{-1}(U),\mathcal{O}_{X'})$의 trace를 field extension $\mathbb{C}(X)\subset\mathbb{C}(X')$에서 정의하자. $p_\ast\mathcal{O}_{X'}$은 coherent이므로 $h$는 $\mathcal{O}_X$ 위에서 integral이고, $X$는 normal이므로 $h$의 trace는 $H^0(U,\mathcal{O}_X)$의 원소이다. 이를 degree로 나누면 $\mathcal{O}_X\rightarrow p_\ast\mathcal{O}_{X'}$의 left inverse를 얻으므로 $\mathcal{O}_X$는 $p_\ast\mathcal{O}_{X'}$의 direct summand이다. 따라서 $H^i(X,\mathcal{N})$은 $H^i(X,\mathcal{N}\otimes p_\ast\mathcal{O}_{X'})=H^i(X,p_\ast p^\ast\mathcal{N})$으로 단사로 들어가고, Leray spectral sequence에 의하여 $i=0,1$일 때 후자는 $H^i(X',p^\ast\mathcal{N})$으로 단사로 들어간다. 
:::

::: 정리 9 (Ramanujam)
Surface $X$ 위의 nef divisor $D$가 $D^2>0$을 만족하면

$$H^0(X,\mathcal{O}_X(-D))=H^1(X,\mathcal{O}_X(-D))=0$$

이다. 따라서 $H^1(X,\mathcal{O}_X(K_X+D))=H^2(X,\mathcal{O}_X(K_X+D))=0$이다. 
:::
::: 증명
둘째 주장은 Serre duality에 의하여 첫째 주장과 같다. 먼저 $D$가 effective라 하자. [보조정리 7](#lem7){: data-lid="f6glv" }에 의하여 $H^0(\mathcal{O}_X)\rightarrow H^0(\mathcal{O}_D)$는 isomorphism이므로, $H^0(\mathcal{O}_X(-D))=0$이고 $H^1(\mathcal{O}_X)\rightarrow H^1(\mathcal{O}_D)$가 단사임을 보이면 된다. 

$D=\sum_ia_iC_i$, $a_i\geq1$이라 하고 $\nu_i:C_i^\nu\rightarrow X$를 $C_i$의 normalization이 정의하는 morphism이라 하자. Kernel의 원소는 모든 $H^1(C_i^\nu,\mathcal{O})$에서 $0$이 된다. Hodge symmetry에 의하여 이 원소는 holomorphic 1-form $\eta\in H^0(X,\Omega_X^1)$에 대한 $\bar{\eta}$의 Dolbeault cohomology class이고, 그 pullback은 $\overline{\nu_i^\ast\eta}$의 class이다. ([\[복소기하\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="7sh1z" }) 따라서 모든 $i$에 대하여 $\nu_i^\ast\eta=0$이다. $\eta\neq0$이라 가정하자. $D$의 support $\lvert D\rvert=\bigcup_iC_i$는 connected이고 $X$의 적당한 triangulation의 subcomplex이므로, $\lvert D\rvert$로 deformation retract하는 connected open neighborhood $U$가 존재한다. $\lvert D\rvert$ 안의 loop는 각 $C_i$에 포함되는 piecewise smooth path들을 이은 것으로 바꿀 수 있고 $\eta$는 closed이며 $\nu_i^\ast\eta=0$이므로, $U$ 안의 모든 loop에서 $\eta$의 적분은 $0$이다. 즉 $U$ 위의 holomorphic function $f$가 존재하여 $\eta\vert_U=\dd{f}$이고, $f$는 $\lvert D\rvert$ 위에서 상수이므로 이 상수를 $0$이라 할 수 있다. $\eta\neq0$이므로 $f$는 $U$ 위에서 상수가 아니다. 이제 $f$의 divisor를 $D'+R$, $D'=\sum_ic_iC_i$로 적자. $c_i\geq1$이고 $R$은 어떤 $C_i$도 포함하지 않는 $U$의 effective divisor이다. $\mathcal{O}_U(D'+R)$은 trivial이므로 모든 $i$에 대하여

$$D'\cdot C_i=-R\cdot C_i\leq0$$

이고, 따라서 $D'\cdot D\leq0$이다. 한편 $D$는 nef이므로 $D'\cdot D=\sum_ic_i(C_i\cdot D)\geq0$이다. 그러므로 모든 $i$에 대하여 $C_i\cdot D=0$이고 $D^2=0$이다. 이는 모순이므로 $\eta=0$이다. 

일반적인 경우에는 [§Curve의 cone과 ample cone, ⁋보조정리 1](/ko/math/algebraic_surfaces/cone_of_curves#lem1){: data-lid="zewbs" }에 의하여 어떤 $n\geq1$에 대하여 $nD$가 effective divisor와 linearly equivalent하다. 실제로 ample divisor $A$에 대하여 $D\cdot A\geq0$이고, $D^2>0$이므로 Hodge index theorem에 의하여 $D\cdot A\neq0$이다. [보조정리 8](#lem8){: data-lid="8k870" }을 $\mathcal{L}=\mathcal{O}_X(D)$에 적용하면 $p^\ast D$가 effective divisor $D''$과 linearly equivalent한 $p:X'\rightarrow X$를 얻는다. $D''$은 nef이고 $D''^2=(\deg p)D^2>0$이므로 앞의 경우에 의하여 $H^i(X',\mathcal{O}_{X'}(-D''))=0$ ($i=0,1$)이고, [보조정리 8](#lem8){: data-lid="3tjkj" }에 의하여 $H^i(X,\mathcal{O}_X(-D))=0$이다. 
:::

이 정리는 $D$가 ample인 경우의 Kodaira vanishing theorem을 포함한다. $D^2>0$이라는 가정은 뺄 수 없다. 가령 $F$를 $C_1\times C_2$의 첫째 projection의 fiber라 하면 $D=2F$는 nef이지만 $h^0(\mathcal{O}_D)\geq2$이고 $H^1(\mathcal{O}_X(-D))\neq0$이다. 

::: 따름정리 10
$X$를 minimal surface of general type이라 하자. $m\neq0,1$이면 $H^1(X,mK_X)=0$이고, $m\geq2$이면

$$P_m(X)=\rchi(\mathcal{O}_X)+\frac{m(m-1)}{2}K_X^2$$

이다. 
:::
::: 증명
$m\leq-1$이면 [정리 9](#thm9){: data-lid="vx1ez" }를 $D=-mK_X$에, $m\geq2$이면 $D=(m-1)K_X$에 적용한다. 후자의 경우 $h^2(mK_X)=0$이기도 하므로 $P_m(X)=\rchi(\mathcal{O}_X(mK_X))$이고, 나머지는 Riemann–Roch 정리이다. 
:::

$C_1\times C_2$에서는 $K_X^2=8\rchi(\mathcal{O}_X)$이므로 우변은 $(1+4m(m-1))\rchi(\mathcal{O}_X)=(2m-1)^2\rchi(\mathcal{O}_X)$이고, 이는 [예시 3](#ex3){: data-lid="i8u0f" }에서 Künneth formula로 구한 값과 같다. $X$가 minimal이 아니면 $P_m(X)$는 이 식의 $K_X^2$을 minimal model의 것으로 바꾼 값이다. 

## Reider의 정리

$mK_X=K_X+(m-1)K_X$이므로, $\lvert mK_X\rvert$의 base point는 nef divisor $L$에 대한 $\lvert K_X+L\rvert$의 base point의 문제이다. 점 $p$가 base point이면 $\mathcal{I}_p\otimes\mathcal{O}_X(K_X+L)$의 $H^1$이 $0$이 아니고, Serre duality에 의하여 $\mathcal{I}_p\otimes\mathcal{O}_X(L)$의 $\mathcal{O}_X$에 의한 nontrivial extension이 존재한다. Reider의 방법은 이 extension이 주는 rank $2$ vector bundle을 이용하는 것이다. $L^2$이 크면 이 vector bundle은 다음의 정리에 의하여 unstable이 된다. 우리는 이 정리를 증명 없이 받아들인다. 

::: 정리 11 (Bogomolov)
$\mathcal{E}$를 surface $X$ 위의 rank $2$ vector bundle이라 하고 $c_1(\mathcal{E})^2>4c_2(\mathcal{E})$라 하자. 그럼 divisor $M,N$과 $0$차원이거나 empty인 closed subscheme $W$, 그리고 exact sequence

$$0\rightarrow\mathcal{O}_X(M)\rightarrow\mathcal{E}\rightarrow\mathcal{I}_W\otimes\mathcal{O}_X(N)\rightarrow0$$

이 존재하여 $(M-N)^2>0$이고, 모든 ample divisor $H$에 대하여 $(M-N)\cdot H>0$이다. 
:::

::: 정리 12 (Reider)
$L$을 surface $X$ 위의 nef divisor라 하자. 

1. $L^2\geq5$이고 $p$가 $\lvert K_X+L\rvert$의 base point이면, $p$를 지나는 curve $D$가 존재하여 다음 중 하나가 성립한다. 

    $$L\cdot D=0,\quad D^2=-1;\qquad\qquad L\cdot D=1,\quad D^2=0$$

2. $L^2\geq10$이라 하자. $Z\subset X$를 length가 $2$인 closed subscheme이라 하고, $Z$의 점은 $\lvert K_X+L\rvert$의 base point가 아니며 $H^0(X,K_X+L)\rightarrow H^0(Z,(K_X+L)\vert_Z)$가 전사가 아니라 하자. 그럼 $Z\subset D$인 curve $D$가 존재하여 다음 중 하나가 성립한다. 

    $$L\cdot D=0,\quad D^2\in\{-1,-2\};\qquad L\cdot D=1,\quad D^2\in\{-1,0\};\qquad L\cdot D=2,\quad D^2=0$$
:::
::: 증명
1에서는 $Z=\{p\}$라 하고, 두 경우에 $k$를 $Z$의 length라 하자. 가정에 의하여 $H^0(K_X+L)\rightarrow H^0((K_X+L)\vert_Z)$는 전사가 아니지만, $Z$보다 진정으로 작은 closed subscheme $Z'$에 대해서는 전사이다. $L^2>4k$이므로 [정리 9](#thm9){: data-lid="v6x9z" }에 의하여 $H^1(X,K_X+L)=0$이고, 따라서

$$H^1(X,\mathcal{I}_Z\otimes\mathcal{O}_X(K_X+L))\neq0,\qquad H^1(X,\mathcal{I}_{Z'}\otimes\mathcal{O}_X(K_X+L))=0\quad(Z'\subsetneq Z)\tag{2}$$

이다. 

**Vector bundle의 구성.** Serre duality에 의하여 $\Ext^1(\mathcal{I}_Z\otimes\mathcal{O}_X(L),\mathcal{O}_X)$는 식 (2)의 첫째 공간의 dual이므로, nontrivial extension

$$0\rightarrow\mathcal{O}_X\rightarrow\mathcal{E}\rightarrow\mathcal{I}_Z\otimes\mathcal{O}_X(L)\rightarrow0\tag{3}$$

이 존재한다. $\mathcal{E}$는 torsion-free이다. $\mathcal{E}$가 locally free임을 보이자. $\mathcal{E}'=\mathcal{E}^{\vee\vee}$은 reflexive이므로 surface $X$에서 locally free이고, $\mathcal{E}'/\mathcal{E}$는 finite length이다. $\mathcal{E}'/\mathcal{O}_X$의 torsion subsheaf는 $\mathcal{I}_Z\otimes\mathcal{O}_X(L)$과의 교집합이 $0$이므로 finite length이고, 그 $\mathcal{E}'$에서의 preimage는 $\mathcal{O}_X$를 finite colength로 포함하는 rank $1$의 torsion-free sheaf이므로 $\mathcal{O}_X$와 같다. 따라서 $\mathcal{E}'/\mathcal{O}_X$는 torsion-free이고 $\mathcal{I}_Z\otimes\mathcal{O}_X(L)$을 finite colength로 포함하므로, 어떤 $Z'\subseteq Z$에 대하여 $\mathcal{I}_{Z'}\otimes\mathcal{O}_X(L)$과 isomorphic하다. $\mathcal{E}\neq\mathcal{E}'$이면 $Z'\subsetneq Z$이고, extension (3)은 $\Ext^1(\mathcal{I}_{Z'}\otimes\mathcal{O}_X(L),\mathcal{O}_X)$의 원소의 pullback이다. 그런데 이 공간은 식 (2)의 둘째 식에 의하여 $0$이므로 (3)이 nontrivial이라는 것에 모순이다. 

**Bogomolov의 정리의 적용.** (3)에 의하여 $c_1(\mathcal{E})=L$이고, $\rchi(\mathcal{E})=\rchi(\mathcal{O}_X)+\rchi(\mathcal{O}_X(L))-k$를 Hirzebruch–Riemann–Roch 정리와 비교하면 $c_2(\mathcal{E})=k$이다. $c_1(\mathcal{E})^2-4c_2(\mathcal{E})=L^2-4k>0$이므로 [정리 11](#thm11){: data-lid="0ocpo" }의 $M,N,W$를 택하면 $M+N\sim L$이고, 같은 계산에 의하여 $M\cdot N\leq k$이다. 

합성 $\mathcal{O}_X(M)\rightarrow\mathcal{E}\rightarrow\mathcal{I}_Z\otimes\mathcal{O}_X(L)$이 $0$이면 $\mathcal{O}_X(M)\subseteq\mathcal{O}_X$이므로 $-M$은 effective divisor와 linearly equivalent하다. 그러나 ample divisor $H$에 대하여 $2M\cdot H=(M-N)\cdot H+L\cdot H>0$이므로 이는 불가능하다. 따라서 이 합성은 $\mathcal{O}_X(L-M)=\mathcal{O}_X(N)$의 $0$이 아닌 section으로서 $Z$에서 소멸하는 것을 주고, $Z\subset D$인 curve $D\sim N$을 얻는다. 

**수치적 조건.** $a=L\cdot D\geq0$이라 하자. $M-N\sim L-2D$는 $(L-2D)^2>0$을 만족하고 모든 ample divisor와의 intersection number가 양수이다. $L$은 nef이므로 $(L-2D)\cdot L\geq0$이고, Hodge index theorem에 의하여 등호는 성립하지 않는다. 또 $M\cdot N\leq k$는 $(L-D)\cdot D\leq k$이다. 즉

$$2a<L^2,\qquad D^2\geq a-k,\qquad D^2L^2\leq a^2\tag{4}$$

이고, 마지막 식은 $L^2>0$이므로 Hodge index theorem에서 나온다. $D\not\equiv0$이므로 $a=0$이면 $D^2<0$이다. 

$D^2>0$이라 하자. 그럼 $a>0$이고 $2aD^2<D^2L^2\leq a^2$이므로 $2D^2<a$이다. 이를 식 (4)의 둘째 식과 합하면 $a-k<a/2$, 곧 $2\leq2D^2<a<2k$이다. $k=1$이면 이는 불가능하고, $k=2$이면 $a=3$, $D^2=1$이다. 그런데 $k=2$이면 $L^2\geq10$이므로 $D^2L^2\leq a^2=9$에 모순이다. 

따라서 $a-k\leq D^2\leq0$이다. $k=1$이면 $(a,D^2)$은 $(0,-1)$이거나 $(1,0)$이고, $k=2$이면 $(0,-1),(0,-2),(1,-1),(1,0),(2,0)$ 중 하나이다. 
:::

$L$이 $K_X$의 배수이면 genus formula에 의하여 $D^2+K_X\cdot D$가 짝수라는 조건이 더해지고, 위의 경우들은 대부분 사라진다. 

::: 정리 13
$X$를 minimal surface of general type이라 하고, $R$을 $X$의 모든 $(-2)$-curve의 합집합이라 하자. 

1. 다음 중 하나가 성립하면 $\lvert mK_X\rvert$는 base point를 갖지 않는다. 

    $$m\geq4;\qquad m=3,\quad K_X^2\geq2;\qquad m=2,\quad K_X^2\geq5$$

2. 다음 중 하나가 성립한다고 하자. 

    $$m\geq5;\qquad m=4,\quad K_X^2\geq2;\qquad m=3,\quad K_X^2\geq3$$

    그럼 $\varphi_{mK}:X\rightarrow\mathbb{P}^{P_m(X)-1}$은 morphism이고, 서로 다른 두 점 $p,q$에 대하여 $\varphi_{mK}(p)=\varphi_{mK}(q)$인 것은 $p,q$가 $R$의 같은 connected component에 속하는 것과 동치이다. 또 $\varphi_{mK}$의 $X\setminus R$로의 restriction은 $\mathbb{P}^{P_m(X)-1}\setminus\varphi_{mK}(R)$로의 closed embedding이다. 특히 $\varphi_{mK}$는 image로의 birational morphism이다. 
:::
::: 증명
$L=(m-1)K_X$라 하면 $L$은 nef이고 $L^2=(m-1)^2K_X^2$이다. 

1. 세 경우 모두 $L^2\geq5$이다. $p$가 base point라면 [정리 12](#thm12){: data-lid="qnvap" }의 $D$가 존재한다. $L\cdot D=0$이면 $K_X\cdot D=0$이고 $D^2=-1$이므로 $D^2+K_X\cdot D$가 홀수이다. $L\cdot D=1$이면 $m=2$이고 $K_X\cdot D=1$, $D^2=0$이므로 역시 $D^2+K_X\cdot D$가 홀수이다. 이는 $D^2+K_X\cdot D=2p_a(D)-2$에 모순이다. 

2. 세 경우 모두 $L^2\geq10$이고 1에 의하여 $\varphi_{mK}$는 morphism이다. Length $2$인 $Z\subset X$에 대하여 $H^0(mK_X)\rightarrow H^0(mK_X\vert_Z)$가 전사가 아니라 하고, [정리 12](#thm12){: data-lid="78yed" }의 $D$를 택하자. $m-1\geq2$이므로 $L\cdot D\in\{1,2\}$인 것은 $m=3$이고 $K_X\cdot D=1$, $D^2=0$일 때뿐이고, 이는 $D^2+K_X\cdot D$가 짝수라는 것에 모순이다. 따라서 $K_X\cdot D=0$이고, 같은 이유로 $D^2=-2$이다. $K_X$는 nef이므로 $D$의 모든 component는 $(-2)$-curve이다. $D$의 support가 connected가 아니라면 $D=D_1+D_2$, $D_1\cdot D_2=0$인 curve $D_1,D_2$가 있고, [명제 4](#prop4){: data-lid="cyj97" }에 의하여 $D_i^2$은 음의 짝수이므로 $D^2\leq-4$가 되어 모순이다. 즉 $Z$의 support는 $R$의 한 connected component에 포함된다. 

    그러므로 $p,q$가 $R$의 같은 connected component에 속하지 않으면 $\varphi_{mK}(p)\neq\varphi_{mK}(q)$이고, $p\not\in R$이면 $\varphi_{mK}$의 $p$에서의 differential은 단사이다. 거꾸로 $R$의 각 component $C$에서 $mK_X\cdot C=0$이므로 $\varphi_{mK}$는 $R$의 각 connected component를 한 점으로 보낸다. 이로부터 $X\setminus R$은 $\mathbb{P}^{P_m(X)-1}\setminus\varphi_{mK}(R)$의 preimage이므로 $\varphi_{mK}\vert_{X\setminus R}$은 proper이고, 단사이고 unramified이므로 closed embedding이다. 
:::

$m\geq5$일 때의 결론은 $K_X^2$에 대한 가정 없이 성립한다. 나머지 경우의 가정은 다음의 예가 보여 주듯 뺄 수 없다. 

::: 예시 14
1. Branch curve가 smooth octic인 double cover $\theta:X\rightarrow\mathbb{P}^2$에서는 $K_X\sim\theta^\ast H$이고 $K_X^2=2$이다. 식 (1)에 의하여 $P_3(X)=h^0(\mathbb{P}^2,3H)+h^0(\mathbb{P}^2,-H)=10$이므로 $\lvert3K_X\rvert$의 원소는 모두 $\lvert3H\rvert$의 원소의 pullback이고, $\varphi_{3K}$는 $\theta$를 지난다. 즉 $m=3$, $K_X^2=2$이면 $\varphi_{3K}$는 birational이 아닐 수 있다. 

2. $\mathbb{F}_2$에서 $C_\infty\sim C_0+2F$라 하자. ([§Hirzebruch surface와 elementary transformation, ⁋명제 3](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop3){: data-lid="g9ym9" }) $\lvert5C_\infty\rvert$는 base point를 갖지 않고 $C_0\cdot C_\infty=0$이므로, 그 일반적인 원소 $B$는 smooth이고 $C_0$과 만나지 않는다. $L=3C_0+5F$라 하면 $C_0+B\sim2L$이므로, 이를 branch curve로 갖는 double cover $\theta:\widetilde{X}\rightarrow\mathbb{F}_2$를 얻는다. $\theta^\ast C_0=2E$이고 $E\cong\mathbb{P}^1$, $E^2=C_0^2/2=-1$이다. $f:\widetilde{X}\rightarrow X$를 $E$의 contraction이라 하자. $K_{\mathbb{F}_2}\sim-2C_0-4F$이므로 $K_{\widetilde{X}}\sim\theta^\ast(C_0+F)=2E+\theta^\ast F$이고

    $$f^\ast K_X\sim K_{\widetilde{X}}-E\sim E+\theta^\ast F,\qquad2f^\ast K_X\sim\theta^\ast C_\infty$$

    이다. 따라서 $K_X$는 nef이고 $K_X^2=\frac{1}{4}\cdot2C_\infty^2=1$이므로 $X$는 minimal surface of general type이다. $a\geq0$일 때 $h^0(\mathbb{F}_2,aC_0+cF)=\sum_{i=0}^ah^0(\mathbb{P}^1,\mathcal{O}(c-2i))$이므로, 식 (1)과 [명제 5](#prop5){: data-lid="v3ncu" }의 셋째 결과에 의하여

    $$p_g(X)=h^0(C_0+F)=2,\qquad\rchi(\mathcal{O}_X)=2+\frac{1}{2}(3C_0+5F)\cdot(C_0+F)=3$$

    이고 $q(X)=0$이다. [따름정리 10](#cor10){: data-lid="vugl2" }에 의하여 $P_2,P_3,P_4,P_5$는 차례로 $4,6,9,13$이다. 

    우선 $3f^\ast K_X\sim\theta^\ast(C_\infty+F)+E$이고 $h^0(\mathbb{F}_2,C_0+3F)=4+2=6=P_3(X)$이므로 $f^\ast\lvert3K_X\rvert$의 모든 원소는 $E$를 포함한다. 즉 점 $f(E)$는 $\lvert3K_X\rvert$의 base point이고, [정리 13](#thm13){: data-lid="i3n2i" }의 1에서 $m=3$일 때의 가정 $K_X^2\geq2$는 필요하다. 또 $4f^\ast K_X\sim\theta^\ast(2C_\infty)$이고 $h^0(\mathbb{F}_2,2C_0+4F)=5+3+1=9=P_4(X)$이므로 $\varphi_{4K}\circ f$는 $\theta$를 지난다. 따라서 $\varphi_{4K}$는 image로의 degree가 $2$인 morphism이고, $m=4$일 때의 가정 $K_X^2\geq2$도 필요하다. $m=5$이면 $h^0(\mathbb{F}_2,2C_0+5F)=6+4+2=12$이고 $P_5(X)=13$이므로, $\mathbb{F}_2$에서 오지 않는 section이 하나 나타난다. 

3. $C_1$을 genus $2$인 curve라 하고 $X=C_1\times C_2$라 하자. $\lvert2K_{C_1}\rvert$은 $C_1$에서 plane conic으로의 degree $2$의 morphism을 정의하므로 $\varphi_{2K}$는 birational이 아니다. $K_X^2=8(g_2-1)$은 얼마든지 크므로 $m=2$일 때에는 $K_X^2$이 크다는 가정만으로 [정리 13](#thm13){: data-lid="uqdk4" }의 2와 같은 결론을 얻을 수 없다. 이는 둘째 projection의 fiber $D$가 $K_X\cdot D=2$와 $D^2=0$을 만족하기 때문이고, 이것이 [정리 12](#thm12){: data-lid="auwcz" }의 마지막 경우이다. 
:::

## Bombieri의 정리와 automorphism

[정리 13](#thm13){: data-lid="qbz52" }에 의하여 $m\geq5$이면 $\varphi_{mK}(X)$의 점들은 $X$에서 $R$의 각 connected component를 한 점으로 모은 것의 점들과 일대일로 대응한다. $\varphi_{5K}(X)$의 normalization을 $X_{\mathrm{can}}$이라 하면, $\varphi_{5K}$는 birational morphism $X\rightarrow X_{\mathrm{can}}$을 유도한다. 이 morphism은 $R$의 각 connected component를 한 점으로 보내고 그 밖에서는 isomorphism이며, 이 성질을 갖는 normal projective surface는 $X_{\mathrm{can}}$의 isomorphism을 무시하면 유일하다. $X_{\mathrm{can}}$을 $X$의 *canonical model*이라 부른다. $\varphi_{mK}(X)$가 $R$의 image에서 normal이라는 것은 위의 논증에서 나오지 않고, 다음 정리의 내용이다. 이 정리도 증명 없이 받아들인다. 

::: 정리 15 (Bombieri)
$X$를 minimal surface of general type이라 하고 $m\geq5$라 하자. 그럼 $\varphi_{mK}$는 $X\rightarrow X_{\mathrm{can}}$과 closed embedding $X_{\mathrm{can}}\hookrightarrow\mathbb{P}^{P_m(X)-1}$의 합성이다. 
:::

특히 $\varphi_{5K}$의 target의 차원 $P_5(X)-1=\rchi(\mathcal{O}_X)+10K_X^2-1$과, 이 embedding에 대한 $X_{\mathrm{can}}$의 Hilbert polynomial $n\mapsto\rchi(\mathcal{O}_X)+\frac{5n(5n-1)}{2}K_X^2$은 $K_X^2$과 $\rchi(\mathcal{O}_X)$만으로 정해진다. 그러므로 이 두 수를 고정하면 canonical model들은 모두 하나의 projective space의 하나의 Hilbert scheme 안에 나타난다. 

Genus가 $2$ 이상인 curve의 automorphism group은 유한하다. ([\[리만 곡면\] §Canonical map, ⁋따름정리 11](/ko/math/riemann_surfaces/canonical_maps#cor11){: data-lid="otbmi" }) 곡면에서도 [정리 13](#thm13){: data-lid="qx4j6" }으로부터 같은 결론을 얻는다. 

::: 정리 16
$X$가 minimal surface of general type이면 $\operatorname{Bir}(X)=\Aut(X)$는 finite group이다. 
:::
::: 증명
$K_X$가 nef이므로 $\operatorname{Bir}(X)=\Aut(X)$이다. ([§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="d7176" }) $\Sigma=\varphi_{5K}(X)\subset\mathbb{P}^N$이라 하고 $G=\{g\in\PGL_{N+1}(\mathbb{C})\mid g(\Sigma)=\Sigma\}$라 하자. $\Aut(X)$는 $H^0(X,5K_X)$에 작용하므로 homomorphism $\Aut(X)\rightarrow G$를 얻고, $\varphi_{5K}$는 $\Sigma$로의 birational morphism이므로 이는 단사이다. $G$는 $\PGL_{N+1}(\mathbb{C})$의 closed subgroup이므로 linear algebraic group이다. 

$G$가 infinite이라 가정하자. 그럼 $\dim G\geq1$이고, 차원이 양수인 linear algebraic group은 additive group이나 multiplicative group과 isomorphic한 closed subgroup $T$를 포함한다. $\Sigma$는 $\mathbb{P}^N$을 span하므로 $T$는 $\Sigma$에 nontrivial하게 작용한다. $T$-invariant가 아닌 irreducible curve $\Gamma\subset\Sigma$를 택하면 $T\times\Gamma\rightarrow\Sigma$, $(t,x)\mapsto t\cdot x$의 image는 $\Gamma$를 진정으로 포함하는 irreducible set이므로 이는 dominant이다. $T$는 $\mathbb{P}^1$과 birational하므로, $\Gamma$의 normalization을 $\Gamma^\nu$라 하면 dominant rational map $\Gamma^\nu\times\mathbb{P}^1\dashrightarrow X$를 얻는다. [§Kodaira dimension과 Enriques의 정리, ⁋따름정리 13](/ko/math/algebraic_surfaces/enriques_theorem#cor13){: data-lid="0znd7" }에 의하여 $X$는 ruled surface이고 $\kappa(X)=-\infty$이므로 모순이다. 
:::

이 결론은 $K_X$가 nef라는 것만으로는 성립하지 않는다. Abelian surface의 automorphism group은 translation들을 포함하므로 infinite이다. 

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Bom]** E. Bombieri, Canonical models of surfaces of general type, *Publications Mathématiques de l'IHÉS* 42 (1973), 171–219.  
**[Ram]** C. P. Ramanujam, Remarks on the Kodaira vanishing theorem, *Journal of the Indian Mathematical Society* 36 (1972), 41–51.  
**[Rei]** I. Reider, Vector bundles of rank 2 and linear systems on algebraic surfaces, *Annals of Mathematics* 127 (1988), 309–316.
