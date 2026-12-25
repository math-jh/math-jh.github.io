---
title: "Castelnuovo의 rationality 판정법"
description: "Irregularity와 둘째 plurigenus가 0인 surface가 rational이라는 Castelnuovo의 정리를 증명한다. 증명 가운데 임의의 표수에서 성립하는 부분을 구별하고, minimal rational surface를 임의의 표수에서 결정한다. 이어서 곡면의 Lüroth 문제를 풀고, 양의 표수에서 unirational이지만 rational이 아닌 surface를 계산한다."
excerpt: "Castelnuovo의 정리, minimal rational surface, 곡면의 Lüroth 문제"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/castelnuovo_rationality
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 10

published: false
---

Smooth projective curve가 $\mathbb{P}^1$인 것은 그 위의 regular $1$-form이 $0$뿐인 것과 같다. 곡면에서 이에 해당하는 질문은 surface $X$가 rational인지, 곧 $\mathbb{P}^2$와 birational한지를 $X$ 위의 form들의 공간의 차원으로 알 수 있는지이다. $q$와 plurigenera $P_n$은 birational 불변량이고 $\mathbb{P}^2$에서 모두 $0$이므로, rational surface에서 이들은 모두 $0$이다. 이번 글에서는 거꾸로 $q$와 $P_2$만 $0$이면 $X$가 rational이라는 Castelnuovo의 정리를 증명한다. 

이 정리의 조건은 유한개의 불변량이 $0$이라는 것이므로 확인하기 쉽고, birational map을 직접 만들지 않고도 surface가 rational이라는 것을 알려 준다. 그 응용으로 표수 $0$에서 $\mathbb{P}^2$로부터의 dominant rational map을 갖는 surface가 언제나 rational이라는 것을 얻는다. 

앞선 글들과 같이 $\mathbb{K}$는 algebraically closed field이고, surface는 $\mathbb{K}$ 위의 smooth projective connected surface이다. 이 글의 결과들은 성립하는 표수가 서로 다르므로, 표수에 대한 가정을 각각의 진술에 적는다. 

## 움직이는 smooth rational curve

$\mathbb{P}^2$나 $\mathbb{F}_n$은 self-intersection number가 $0$ 이상인 smooth rational curve를 갖는다. $q(X)=0$이면 이러한 curve가 하나만 있어도 $X$는 rational이다. 

::: 명제 1
$\mathbb{K}$의 표수가 임의라 하자. Surface $X$가 $q(X)=0$을 만족하고, curve $C\subset X$가 $C\cong\mathbb{P}^1$이고 $n=C^2\geq0$을 만족한다고 하자. 그럼 $h^0(X,C)=n+2$이고 $\lvert C\rvert$는 base point를 갖지 않으며, $X$는 rational이다. 또 $\lvert C\rvert$가 정의하는 morphism $\psi:X\rightarrow\mathbb{P}^{n+1}$에 대하여 다음이 성립한다. 

1. $n=0$이면 $C$는 $\psi:X\rightarrow\mathbb{P}^1$의 fiber이다. 
2. $n=1$이면 $\psi:X\rightarrow\mathbb{P}^2$는 birational morphism이다. 
:::
::: 증명
$\mathcal{O}_X(C)\vert_C$는 $C\cong\mathbb{P}^1$ 위의 degree $n$의 line bundle이므로, exact sequence

$$0\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_X(C)\rightarrow\mathcal{O}_{\mathbb{P}^1}(n)\rightarrow0$$

을 얻는다. $H^1(X,\mathcal{O}_X)=0$이므로 $H^0(X,\mathcal{O}_X(C))\rightarrow H^0(\mathbb{P}^1,\mathcal{O}(n))$은 전사이고 $h^0(X,C)=1+(n+1)$이다. $n\geq0$이므로 $\mathcal{O}(n)$은 globally generated이고, 따라서 $\lvert C\rvert$는 $C$ 위에 base point를 갖지 않는다. $C$를 정의하는 section은 $C$ 밖에서 소멸하지 않으므로 $\lvert C\rvert$는 base point를 갖지 않는다. 

$n=0$이면 $C$를 정의하는 section은 $\mathbb{P}^1$ 위의 어떤 일차식의 pullback이므로, $C$는 $\psi$의 scheme-theoretic fiber이다. $C\cong\mathbb{P}^1$이므로 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 3](/ko/math/algebraic_surfaces/ruled_surfaces#thm3){: data-lid="nsqz7" }에 의하여 $X$는 $\mathbb{P}^1\times\mathbb{P}^1$과 birational하고, 따라서 rational이다. 

$n=1$이면 $\psi^\ast\mathcal{O}(1)$의 self-intersection number가 $1$이다. $\psi$의 image가 curve이면 두 일반적인 hyperplane의 pullback이 만나지 않으므로 이 값은 $0$이어야 한다. 따라서 $\psi$는 전사이고, 이 값 $1$은 $\psi$의 degree이므로 $\psi$는 birational이다. 

$n\geq1$일 때 $X$가 rational이라는 것을 $n$에 대한 귀납법으로 보이자. $p\in C$의 blowup $\widetilde{X}\rightarrow X$에서 $\widetilde{C}\cong C\cong\mathbb{P}^1$이고 $\widetilde{C}^2=n-1$이다. ([§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="akx3r" }) $q(\widetilde{X})=q(X)=0$이므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="ri4m6" }) 귀납적 가정에 의하여 $\widetilde{X}$는 rational이고, $X$도 그러하다. 
:::

$q(X)=0$이라는 가정은 필요하다. Genus가 $1$ 이상인 curve $B$에 대하여 $B\times\mathbb{P}^1$은 $C^2=0$이고 $C\cong\mathbb{P}^1$인 curve로 덮이지만, $q(B\times\mathbb{P}^1)=g(B)$이므로 rational이 아니다. 

## Castelnuovo의 정리

$P_2(X)=0$이면 $p_g(X)=P_1(X)=0$이다. $K_X$의 $0$이 아닌 section의 제곱은 $2K_X$의 $0$이 아닌 section이기 때문이다. 따라서 $q(X)=P_2(X)=0$이면 $\rchi(\mathcal{O}_X)=1$이다. 이 가정에서 Riemann–Roch 정리는 $-K_X$의 section의 존재를 알려 주고, 이로부터 $K_X$가 nef인 경우가 없다는 것이 나온다. 

::: 보조정리 2
$\mathbb{K}$의 표수가 임의라 하고, surface $X$가 $q(X)=P_2(X)=0$을 만족한다고 하자. 그럼 다음이 성립한다. 

1. $h^0(X,-K_X)\geq K_X^2+1$이다. 
2. $K_X$는 nef가 아니다. 
:::
::: 증명
1. Serre duality에 의하여 $h^2(X,-K_X)=h^0(X,2K_X)=0$이고 $\rchi(\mathcal{O}_X)=1$이므로, [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="ihr8w" }로부터

    $$h^0(X,-K_X)\geq\rchi(\mathcal{O}_X(-K_X))=\frac{(-K_X)\cdot(-2K_X)}{2}+1=K_X^2+1$$

    이다. 

2. $K_X$가 nef라 하자. [§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="3lac1" }에 의하여 $K_X^2\geq0$이므로, 1에 의하여 $-K_X$와 linearly equivalent한 effective divisor $D$가 존재한다. $A$를 ample divisor라 하면 $D\cdot A\geq0$이다. 한편 $A$의 적당한 양의 배수는 curve와 linearly equivalent하므로 $K_X\cdot A\geq0$이다. $D\cdot A=-K_X\cdot A$이므로 두 값은 모두 $0$이고, $A$가 ample이므로 $D=0$이다. 그럼 $K_X\sim0$이고 $P_2(X)=1$이므로 가정에 모순이다. 
:::

$K_X$가 nef가 아닌 minimal surface는 [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="2vhcu" }에서 모두 찾았으므로, 이제 정리를 증명할 수 있다. 

::: 정리 3 (Castelnuovo)
$\mathbb{K}$의 표수가 $0$이라 하자. Surface $X$에 대하여 다음은 서로 동치이다. 

1. $X$는 rational이다. 
2. $q(X)=0$이고 모든 $n\geq1$에 대하여 $P_n(X)=0$이다. 
3. $q(X)=P_2(X)=0$이다. 
:::
::: 증명
$q$와 $P_n$은 birational 불변량이고 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="1ggoq" }, [§Rational map의 해소, ⁋따름정리 10](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor10){: data-lid="y5t5k" }), $\mathbb{P}^2$에서 $H^1(\mathbb{P}^2,\mathcal{O})=0$이고 $nK\sim-3nH$는 section을 갖지 않으므로 1에서 2가 나온다. 2에서 3이 나오는 것은 분명하므로 3을 가정하고 1을 보이자. 

**$\mathbb{K}=\mathbb{C}$인 경우.** 3의 조건과 결론은 모두 birational 불변이므로, $X$를 그 minimal model로 바꾸어 $X$가 minimal이라 가정하자. ([§Minimal surface, ⁋정리 3](/ko/math/algebraic_surfaces/minimal_surfaces#thm3){: data-lid="z2x9q" }) [보조정리 2](#lem2){: data-lid="q0586" }에 의하여 $K_X$는 nef가 아니므로, [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="53nt1" }에 의하여 $X\cong\mathbb{P}^2$이거나, smooth projective curve $B$ 위로의 morphism $\varphi:X\rightarrow B$가 존재하여 모든 closed point 위의 fiber가 $\mathbb{P}^1$과 isomorphic하다. 둘째 경우에 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 3](/ko/math/algebraic_surfaces/ruled_surfaces#thm3){: data-lid="xm3sw" }에 의하여 $X$는 $B\times\mathbb{P}^1$과 birational하고, [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="pd5h6" }에 의하여 $g(B)=q(X)=0$이다. 따라서 $B\cong\mathbb{P}^1$이고 $X$는 rational이다. 

**일반적인 $\mathbb{K}$.** $X$를 정의하는 방정식의 계수는 유한개이므로, $\mathbb{Q}$ 위에서 transcendence degree가 유한한 algebraically closed subfield $\mathbb{K}_0\subseteq\mathbb{K}$와 $\mathbb{K}_0$ 위의 surface $X_0$이 존재하여 $X=X_0\times_{\mathbb{K}_0}\mathbb{K}$이다. $\mathbb{K}_0$은 $\mathbb{C}$의 subfield로 볼 수 있다. Cohomology는 field의 확장에 대하여 tensor product로만 바뀌므로 $X_0$과 $X_\mathbb{C}=X_0\times_{\mathbb{K}_0}\mathbb{C}$도 3을 만족하고, 앞의 경우에 의하여 birational map $\mathbb{P}^2_\mathbb{C}\dashrightarrow X_\mathbb{C}$가 존재한다. 이 map과 그 inverse를 정의하는 식들의 계수는 finitely generated $\mathbb{K}_0$-algebra $R\subset\mathbb{C}$에 속한다. $R$을 적당한 원소에서 localize하면, $V=\Spec R$에 대하여 $\mathbb{P}^2\times V$와 $X_0\times V$의 open subset들 사이의 $V$ 위의 isomorphism으로서, 이들이 $V$의 모든 closed point 위의 fiber와 만나는 것을 얻는다. $V$의 closed point 하나 위의 fiber를 취하면 $\mathbb{K}_0$이 algebraically closed이므로 $\mathbb{K}_0$ 위의 birational map $\mathbb{P}^2\dashrightarrow X_0$을 얻고, 따라서 $X$는 rational이다. 
:::

증명에서 표수가 $0$이라는 가정은 $\mathbb{C}$에서만 증명한 [§Curve의 cone과 ample cone, ⁋명제 15](/ko/math/algebraic_surfaces/cone_of_curves#prop15){: data-lid="8xibn" }, 곧 $\rho(X)=1$이고 $-K_X$가 ample이면 $X\cong\mathbb{P}^2$라는 것에만 쓰였다. 

조건 $q=0$을 빼면 정리가 성립하지 않는다는 것은 $B\times\mathbb{P}^1$에서 보았다. 이 surface에서는 모든 $P_n$이 $0$이다. 더 미묘한 것은 $P_2=0$을 $P_1=p_g=0$으로 바꿀 수 있는지인데, 다음 예시는 그럴 수 없다는 것을 보여 준다. 

::: 예시 4 (Godeaux surface)
$\mathbb{K}=\mathbb{C}$라 하고 $Y=\{\x_0^5+\x_1^5+\x_2^5+\x_3^5=0\}\subset\mathbb{P}^3$이라 하자. $1$의 primitive 5th root $\zeta$에 대하여 $\x_i\mapsto\zeta^i\x_i$는 $G=\mathbb{Z}/5\mathbb{Z}$의 $Y$ 위의 자유로운 작용을 생성하고, $X=Y/G$는 surface이며 $q(X)=p_g(X)=0$이다. ([\[교차이론\] §0-cycle과 Mumford 정리, ⁋예시 13](/ko/math/intersection_theory/zero_cycles#ex13){: data-lid="2ye2c" }) 

$X$의 $P_2$를 계산하자. $\pi:Y\rightarrow X$는 étale이므로 $\pi^\ast K_X\sim K_Y$이고, $H^0(X,2K_X)$는 $H^0(Y,2K_Y)$의 $G$-invariant들의 공간이다. $K_Y$는 hyperplane section이고 $H^0(Y,K_Y)$의 basis를 이루는 네 개의 $2$-form $\omega_i$는 $\x_i$에 대응하며, $G$의 generator는 $\omega_i$에 $\zeta^{i+1}$로 작용한다. $H^1(\mathbb{P}^3,\mathcal{O}(-3))=0$이고 $\mathbb{P}^3$의 quadric의 식은 $Y$에서 항등적으로 $0$이 아니므로, $H^0(Y,2K_Y)=H^0(Y,\mathcal{O}_Y(2))$는 열 개의 $\omega_i\omega_j$를 basis로 갖는다. $\omega_i\omega_j$에 대한 작용은 $\zeta^{i+j+2}$이므로 invariant인 것은 $i+j=3$인 $\omega_0\omega_3$과 $\omega_1\omega_2$이고, 

$$P_2(X)=2$$

이다. 따라서 $X$는 $q=p_g=0$이지만 rational이 아니다. 이 값은 Riemann–Roch 정리와 맞는다. $K_X^2=K_Y^2/5=1$이고 $\rchi(\mathcal{O}_X)=1$이므로 $\rchi(\mathcal{O}_X(2K_X))=K_X^2+1=2$이다. 
:::

## 임의의 표수

이제 표수에 대한 가정을 없애 보자. [보조정리 2](#lem2){: data-lid="j8af7" }와 $K_X$가 nef가 아닌 minimal surface의 두 유형은 임의의 표수에서 성립하므로, 남는 것은 $\rho(X)=1$이고 $-K_X$가 ample인 경우이다. 이 경우에 [명제 1](#prop1){: data-lid="cc7ez" }을 적용할 curve를 직접 찾는다. 요점은 effective divisor $D$에 $K_X$를 더하면 더 이상 effective가 아니게 되는 순간에 멈추는 것으로, 그럼 $D$의 component는 arithmetic genus가 $0$이어야 한다. 

::: 명제 5
$\mathbb{K}$의 표수가 임의라 하고, surface $X$가 $q(X)=P_2(X)=0$을 만족한다고 하자. $X$의 minimal model $X'$이 다음 중 하나를 만족하면 $X$는 rational이다. 

1. $\rho(X')\geq2$이다. 
2. $\Pic(X')$이 $K_{X'}$으로 생성되지 않는다. 
3. $K_{X'}^2\geq4$이다. 

특히 $K_X^2\geq4$이면 $X$는 rational이다. 
:::
::: 증명
$K_{X'}^2\geq K_X^2$이므로 마지막 주장은 3에서 나온다. $X=X'$이 minimal이라 하고 $K=K_X$로 적자. [보조정리 2](#lem2){: data-lid="44afm" }에 의하여 $K$는 nef가 아니므로 [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="198mj" }을 적용할 수 있다. $\rho(X)\geq2$이면 모든 closed point 위의 fiber가 $\mathbb{P}^1$과 isomorphic한 morphism $X\rightarrow B$가 존재하고, [정리 3](#thm3){: data-lid="sk0ob" }의 증명에서와 같이 $X$는 rational이다. 이 부분의 증명은 표수에 의존하지 않는다. 따라서 $\rho(X)=1$이고 $-K$가 ample이라 가정하자. 

**$\Pic(X)$가 $K$로 생성되지 않는 경우.** 임의의 divisor는 두 very ample divisor의 차와 linearly equivalent하므로, $K$의 배수와 linearly equivalent하지 않은 very ample divisor $H$가 존재한다. $n$이 충분히 크면 $(H+nK)\cdot(-K)=-H\cdot K-nK^2<0$이므로 $\lvert H+nK\rvert=\emptyset$이다. $\lvert H+nK\rvert\neq\emptyset$인 가장 큰 $n\geq0$을 택하고 $D\in\lvert H+nK\rvert$라 하자. $H$의 선택에 의하여 $D\neq0$이다. $C$를 $D$의 irreducible component라 하면 $\lvert K+C\rvert=\emptyset$이다. $K+C$와 linearly equivalent한 effective divisor가 있으면 여기에 $D-C$를 더하여 $\lvert H+(n+1)K\rvert$의 원소를 얻기 때문이다. $h^2(X,K+C)=h^0(X,-C)=0$이므로 Riemann–Roch 정리와 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="ufq8r" }로부터

$$0=h^0(X,K+C)\geq\rchi(\mathcal{O}_X(K+C))=\frac{(K+C)\cdot C}{2}+1=p_a(C)$$

이다. $C$는 irreducible이므로 다시 같은 명제에 의하여 $C\cong\mathbb{P}^1$이다. $\rho(X)=1$이므로 $C$는 ample divisor의 양의 배수와 numerically equivalent하고 $C^2>0$이다. 이제 [명제 1](#prop1){: data-lid="a4av3" }에 의하여 $X$는 rational이다. 

**$\Pic(X)=\mathbb{Z}K$이고 $K^2\geq4$인 경우.** [보조정리 2](#lem2){: data-lid="0xp2g" }에 의하여 $h^0(X,-K)\geq5$이다. 점 $x\in X$를 고정하면, $\mathcal{O}_X(-K)$의 section이 $x$에서 order $2$ 이상으로 소멸하는 것은 많아야 세 개의 일차조건이므로 $\mult_x(D)\geq2$인 $D\in\lvert-K\rvert$가 존재한다. 임의의 curve와 $-K$의 intersection number는 양수이므로 모든 curve는 어떤 $m\geq1$에 대하여 $-mK$와 linearly equivalent하고, 따라서 $D$는 irreducible curve이다. $D^2+K\cdot D=0$이므로 $p_a(D)=1$이다. $\pi:\widetilde{X}\rightarrow X$를 $x$의 blowup이라 하고 $m=\mult_x(D)\geq2$라 하면, [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="6wv8q" }에 의하여

$$0\leq p_a(\widetilde{D})=1-\frac{m(m-1)}{2}$$

이므로 $m=2$이고 $p_a(\widetilde{D})=0$이다. 즉 $\widetilde{D}\cong\mathbb{P}^1$이고 $\widetilde{D}^2=K^2-4\geq0$이다. $q(\widetilde{X})=0$이므로 [명제 1](#prop1){: data-lid="nt27c" }에 의하여 $\widetilde{X}$는 rational이고, $X$도 그러하다. 
:::

남는 것은 $\Pic(X)=\mathbb{Z}K$이고 $-K$가 ample이며 $1\leq K^2\leq3$인 경우이다. $\mathbb{K}=\mathbb{C}$이면 이러한 surface는 [§Curve의 cone과 ample cone, ⁋명제 15](/ko/math/algebraic_surfaces/cone_of_curves#prop15){: data-lid="29xbt" }에 의하여 $\mathbb{P}^2$이고, $\mathbb{P}^2$의 Picard group은 $K$로 생성되지 않으므로 이 경우는 일어나지 않는다. 양의 표수에서도 이 경우는 일어나지 않지만, $H^2(X;\mathbb{Z})$의 unimodularity를 사용한 논증이 그대로 옮겨지지 않으므로 그 증명은 더 어렵다. 우리는 다음의 정리를 증명 없이 받아들인다. 

::: 정리 6 (Castelnuovo–Zariski)
$\mathbb{K}$의 표수가 임의라 하자. Surface $X$가 rational인 것은 $q(X)=P_2(X)=0$인 것과 동치이다. 
:::

아래에서 이 정리를 쓰는 곳에는 그 사실을 적는다. 다음의 예시들에는 [명제 5](#prop5){: data-lid="sifgj" }로 충분하다. 

::: 예시 7
$X\subset\mathbb{P}^4$를 두 quadric의 smooth complete intersection이라 하고 $H$를 hyperplane section이라 하자. $\mathbb{K}$의 표수는 임의이다. 두 quadric의 식의 미분은 $X$의 각 점에서 일차독립이므로, 두 quadric은 모두 $X$의 근방에서 smooth이다. 이 근방에서 adjunction formula를 두 번 적용하면 $K_X\sim(-5+2+2)H=-H$이므로 ([\[대수다양체\] §표준선다발, ⁋명제 9](/ko/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="6ab7v" }) $P_2(X)=0$이고 $K_X^2=H^2=4$이다. Exact sequence

$$0\rightarrow\mathcal{O}_{\mathbb{P}^4}(-4)\rightarrow\mathcal{O}_{\mathbb{P}^4}(-2)^{\oplus2}\rightarrow\mathcal{O}_{\mathbb{P}^4}\rightarrow\mathcal{O}_X\rightarrow0$$

을 생각하자. $0<i<4$이면 $\mathbb{P}^4$ 위의 line bundle의 $H^i$는 $0$이고 $H^0(\mathcal{O}_{\mathbb{P}^4}(-2))=H^0(\mathcal{O}_{\mathbb{P}^4}(-4))=0$이므로 $h^0(\mathcal{O}_X)=1$이고 $q(X)=0$이다. 따라서 [명제 5](#prop5){: data-lid="7u9be" }에 의하여 $X$는 rational이다. 

Smooth cubic surface $S\subset\mathbb{P}^3$에서도 $K_S\sim-H$이고 $q(S)=P_2(S)=0$이지만, $K_S^2=3$이므로 [명제 5](#prop5){: data-lid="5sng4" }의 마지막 주장을 바로 쓸 수 없다. 그러나 $S$는 직선 $L$을 포함하고 ([\[교차이론\] §Hypersurface 위의 직선, ⁋정리 6](/ko/math/intersection_theory/lines_on_hypersurfaces#thm6){: data-lid="jyt28" }), $K_S\cdot L=-1$이므로 $L^2=-1$이다. $L$을 contract한 surface는 $K^2=4$이고 $q=P_2=0$이므로 rational이고, 따라서 $S$도 임의의 표수에서 rational이다. $S$가 서로 만나지 않는 두 직선을 포함한다는 것을 알면 [§Castelnuovo의 contraction 정리, ⁋예시 8](/ko/math/algebraic_surfaces/castelnuovo_contraction#ex8){: data-lid="j0774" }과 같이 $S$에서 $\mathbb{P}^1\times\mathbb{P}^1$로의 birational map을 직접 적을 수 있지만, 위의 논증에는 직선 하나만이 필요하다. 
:::

## Minimal rational surface

$\mathbb{K}=\mathbb{C}$일 때 minimal rational surface는 $\mathbb{P}^2$와 $n\neq1$인 $\mathbb{F}_n$뿐이다. ([§Hirzebruch surface와 elementary transformation, ⁋따름정리 10](/ko/math/algebraic_surfaces/hirzebruch_surfaces#cor10){: data-lid="latxn" }) 이 결과에서도 표수에 대한 가정은 $\rho(X)=1$인 경우에만 쓰였는데, $X$가 rational이라는 것을 이미 알고 있으면 $H^2(X;\mathbb{Z})$ 대신 $\Pic(X)$만으로 unimodularity를 얻을 수 있다. 

::: 정리 8
$\mathbb{K}$의 표수가 임의라 하자. Minimal rational surface는 $\mathbb{P}^2$이거나 $n\neq1$인 어떤 $\mathbb{F}_n$이다. 또 $\mathbb{P}^2$와 $n\neq1$인 $\mathbb{F}_n$들은 모두 minimal이고 서로 isomorphic하지 않다. 
:::
::: 증명
$\mathbb{P}^2$와 $n\neq1$인 $\mathbb{F}_n$이 minimal이라는 것은 [§Hirzebruch surface와 elementary transformation, ⁋따름정리 10](/ko/math/algebraic_surfaces/hirzebruch_surfaces#cor10){: data-lid="ovx5f" }이다. $K_{\mathbb{P}^2}^2=9$이고 $K_{\mathbb{F}_n}^2=8$이므로 $\mathbb{P}^2$는 어떤 $\mathbb{F}_n$과도 isomorphic하지 않고, 서로 다른 $n$에 대한 $\mathbb{F}_n$들은 [§Hirzebruch surface와 elementary transformation, ⁋정리 1](/ko/math/algebraic_surfaces/hirzebruch_surfaces#thm1){: data-lid="w62au" }에 의하여 isomorphic하지 않다. 

$X$를 minimal rational surface라 하자. $q(X)=P_2(X)=0$이므로 [보조정리 2](#lem2){: data-lid="8wd03" }에 의하여 $K_X$는 nef가 아니고, [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="e3n2x" }의 두 경우 가운데 하나가 성립한다. 첫째 경우에 $X$는 어떤 curve $B$ 위의 geometrically ruled surface이고, [§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="hs898" }에 의하여 $g(B)=q(X)=0$이다. 따라서 [§Hirzebruch surface와 elementary transformation, ⁋따름정리 10](/ko/math/algebraic_surfaces/hirzebruch_surfaces#cor10){: data-lid="e7qh6" }에 의하여 $X$는 $n\neq1$인 어떤 $\mathbb{F}_n$이다. 

이제 $\rho(X)=1$이고 $-K_X$가 ample이라 하자. [§Rational map의 해소, ⁋정리 9](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm9){: data-lid="4k67m" }에 의하여 surface $Y$와 birational morphism $f:Y\rightarrow X$, $g:Y\rightarrow\mathbb{P}^2$가 존재한다. $g$에 [§Rational map의 해소, ⁋따름정리 8](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor8){: data-lid="r30zo" }을 적용하면 $\Pic(Y)$는 finitely generated free abelian group이고 그 위의 intersection form은 unimodular이다. 같은 결과를 $f$에 적용하면 $\Pic(Y)$는 $f^\ast\Pic(X)$와 $f$가 contract하는 curve들이 생성하는 subgroup의 orthogonal direct sum이므로, $\Pic(X)$ 위의 intersection form도 unimodular이다. 특히 $0$과 numerically equivalent한 divisor는 $0$과 linearly equivalent하고, $\rho(X)=1$이므로 $\Pic(X)$는 $H^2=1$인 ample divisor $H$로 생성된다. 

[§Rational map의 해소, ⁋따름정리 10](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor10){: data-lid="0rvfn" }에 의하여 $K_X^2+\rho(X)=K_{\mathbb{P}^2}^2+\rho(\mathbb{P}^2)=10$이므로 $K_X^2=9$이고, $-K_X$가 ample이므로 $K_X\sim-3H$이다. $h^2(X,H)=h^0(X,-4H)=0$이므로

$$h^0(X,H)\geq\rchi(\mathcal{O}_X(H))=\frac{H\cdot(H-K_X)}{2}+1=\frac{1+3}{2}+1=3$$

이고, 특히 $C\in\lvert H\rvert$가 존재한다. $H$가 ample이고 $H\cdot C=1$이므로 $C$는 irreducible curve이다. $2p_a(C)-2=H^2+K_X\cdot H=1-3=-2$이므로 $C\cong\mathbb{P}^1$이고 $C^2=1$이다. [명제 1](#prop1){: data-lid="osla3" }에 의하여 $\lvert C\rvert$는 birational morphism $\psi:X\rightarrow\mathbb{P}^2$를 정의한다. $\psi^\ast\mathcal{O}(1)\cong\mathcal{O}_X(H)$가 ample이므로 $\psi$가 contract하는 curve는 없고, [§Rational map의 해소, ⁋보조정리 5](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#lem5){: data-lid="5upw3" }에 의하여 $\psi$는 isomorphism이다. 
:::

$\mathbb{F}_1$은 $\mathbb{P}^2$의 한 점의 blowup이므로, 이로부터 임의의 rational surface를 $\mathbb{F}_n$에서 출발하여 얻을 수 있다는 것을 알 수 있다. 

::: 따름정리 9
$\mathbb{K}$의 표수가 임의라 하자. $\mathbb{P}^2$와 isomorphic하지 않은 모든 rational surface $X$는 어떤 $n\geq0$에 대하여 $\mathbb{F}_n$으로의 birational morphism을 갖는다. 곧 $X$는 $\mathbb{F}_n$에서 유한 번의 점의 blowup으로 얻어진다. 
:::
::: 증명
$X$의 minimal model이 $\mathbb{F}_n$이면 할 일이 없다. $\mathbb{P}^2$이면, 주어진 birational morphism $f:X\rightarrow\mathbb{P}^2$는 isomorphism이 아니므로 $f^{-1}(p)$가 한 점이 아닌 $p\in\mathbb{P}^2$가 존재하고, [§Rational map의 해소, ⁋정리 6](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm6){: data-lid="550iv" }에 의하여 $f$는 $p$의 blowup을 지난다. 이 blowup은 $\mathbb{F}_1$이다. ([§Hirzebruch surface와 elementary transformation, ⁋명제 2](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop2){: data-lid="y3wb5" }) 마지막 주장은 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="qlilb" }에서 나온다. 
:::

## 곡면의 Lüroth 문제

Surface $X$에 대하여 dominant rational map $\mathbb{P}^2\dashrightarrow X$가 존재하면 $X$를 *unirational*이라 부른다. 이는 $X$의 일반적인 점이 두 parameter의 유리함수로 적힌다는 것이다. 다만 같은 점이 여러 parameter의 값에 대응할 수 있으므로 rational이라는 것보다 약한 조건이다. *Lüroth 문제*는 unirational variety가 rational인지를 묻는 문제이다. 

Curve의 경우에는 답이 언제나 긍정적이다. 상수가 아닌 morphism $\mathbb{P}^1\rightarrow B$가 있으면 $B\cong\mathbb{P}^1$이다. ([§Ruled surface와 Noether–Enriques 정리, ⁋보조정리 7](/ko/math/algebraic_surfaces/ruled_surfaces#lem7){: data-lid="aacjr" }) 곡면에서는 $q$와 $P_2$가 dominant rational map에 대하여 어떻게 변하는지를 알면 Castelnuovo의 정리를 적용할 수 있다. 

::: 정리 10
$\varphi:\mathbb{P}^2\dashrightarrow X$를 surface $X$로의 dominant rational map이라 하고, 그 degree $d=[\mathbb{K}(\mathbb{P}^2):\mathbb{K}(X)]$가 $\mathbb{K}$의 표수로 나누어지지 않는다고 하자. 그럼 $q(X)=0$이고 모든 $n\geq1$에 대하여 $P_n(X)=0$이다. 특히 $\mathbb{K}$의 표수가 $0$이면 모든 unirational surface는 rational이다. 
:::
::: 증명
[§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="nre2s" }에 의하여 점의 blowup들의 합성 $Y\rightarrow\mathbb{P}^2$가 존재하여, $\varphi$가 morphism $f:Y\rightarrow X$를 유도한다. $Y$는 rational surface이므로 $q(Y)=0$이고 $P_n(Y)=0$이다. $f$는 proper이고 dominant이므로 전사이다. 

$d$가 표수로 나누어지지 않으므로 $\mathbb{K}(Y)$는 $\mathbb{K}(X)$의 separable extension이고, $f$는 $Y$의 어떤 nonempty open subset에서 étale이다. 따라서 $H^0(X,nK_X)$의 $0$이 아닌 원소의 pullback은 $H^0(Y,nK_Y)$의 $0$이 아닌 원소이고, $P_n(X)\leq P_n(Y)=0$이다. 

$f_\ast\mathcal{O}_Y$는 coherent $\mathcal{O}_X$-module이므로, affine open subset $U\subseteq X$에 대하여 $\mathcal{O}_Y(f^{-1}(U))$의 원소는 $\mathcal{O}_X(U)$ 위에서 integral이다. $\mathcal{O}_X(U)$는 integrally closed이므로 trace $\Tr:\mathbb{K}(Y)\rightarrow\mathbb{K}(X)$는 이 원소를 $\mathcal{O}_X(U)$로 보낸다. $d$가 $\mathbb{K}$에서 가역이므로

$$\frac{1}{d}\Tr:f_\ast\mathcal{O}_Y\rightarrow\mathcal{O}_X$$

는 $\mathcal{O}_X\rightarrow f_\ast\mathcal{O}_Y$의 left inverse이고, $H^1(X,\mathcal{O}_X)\rightarrow H^1(X,f_\ast\mathcal{O}_Y)$는 단사이다. Leray spectral sequence에 의하여 $H^1(X,f_\ast\mathcal{O}_Y)\rightarrow H^1(Y,\mathcal{O}_Y)$도 단사이므로 $q(X)\leq q(Y)=0$이다. 마지막 주장은 [정리 3](#thm3){: data-lid="j7j4y" }이다. 
:::

양의 표수에서도 $d$가 표수로 나누어지지 않으면, 증명 없이 받아들인 [정리 6](#thm6){: data-lid="qd6my" }에 의하여 $X$는 rational이다. 더 일반적으로 $\varphi$가 separable이기만 하면 같은 결론이 성립한다. 이 때 위의 증명에서 $P_n(X)=0$이라는 부분은 그대로이고, $q(X)=0$이라는 부분만 바꾸면 된다. $p_g(X)=0$이면 $X$의 Picard scheme은 smooth이고 그 identity component $\Pic^0(X)$는 $q(X)$차원의 abelian variety이다. $q(Y)=0$이므로 $\Pic^0(Y)=0$이고, $\Pic^0(X)$에 속하는 divisor class $D$에 대하여 $f^\ast D\sim0$이다. $f^\ast D$가 유리함수 $g$의 divisor이면 $dD=f_\ast f^\ast D$는 $g$의 norm의 divisor이므로 $dD\sim0$이다. 양의 차원의 abelian variety에서 $d$배하여 $0$이 되는 점은 유한개이므로 $q(X)=0$이다. 

Function field의 말로 적으면, 표수 $0$에서 $\mathbb{K}\subset L\subseteq\mathbb{K}(\x,\y)$이고 $L$의 transcendence degree가 $2$이면 $L$은 $\mathbb{K}$ 위에서 두 원소로 생성되는 purely transcendental extension이다. $L$은 finitely generated field extension의 subfield이므로 $\mathbb{K}$ 위에서 finitely generated이고, 이를 function field로 갖는 normal projective surface의 singularity를 해소하여 [정리 10](#thm10){: data-lid="87afq" }을 적용하면 되기 때문이다. 가령 finite group $G$가 $\mathbb{K}(\x,\y)$에 $\mathbb{K}$-automorphism으로 작용하면, 그 작용이 어떠하든 invariant들의 field $\mathbb{K}(\x,\y)^G$는 다시 두 변수의 rational function field와 isomorphic하다. 차원이 $3$이면 이러한 결과는 $\mathbb{C}$ 위에서도 거짓이다. $\mathbb{P}^4$의 smooth cubic threefold가 unirational이라는 것은 고전적인 사실이지만, Clemens와 Griffiths는 $\mathbb{C}$ 위의 smooth cubic threefold가 모두 rational이 아니라는 것을 증명하였다. 

곡선의 경우에는 표수에 대한 가정이 필요하지 않았다. 표수가 $\ell>0$일 때 $\mathbb{K}(t)$가 그 위의 purely inseparable extension이 되는 subfield는 $\mathbb{K}(t^{\ell^m})$뿐이어서 다시 $\mathbb{P}^1$의 function field이기 때문이다. 두 변수의 경우에는 이러한 subfield가 더 많고, 그 가운데에는 rational이 아닌 surface의 function field가 있다. 

::: 예시 11
$\mathbb{K}$의 표수를 $\ell>0$이라 하고, $\ell$의 거듭제곱 $r\geq3$에 대하여 $X\subset\mathbb{P}^3$을

$$\x_0\x_1^r+\x_0^r\x_1=\x_2\x_3^r+\x_2^r\x_3\tag{1}$$

으로 정의되는 surface라 하자. 네 변수에 대한 편미분은 차례로 $\x_1^r$, $\x_0^r$, $-\x_3^r$, $-\x_2^r$이므로 $X$는 smooth이다. $K_X\sim(r-3)H$이고 $r\geq3$이므로

$$q(X)=0,\qquad p_g(X)=h^0(\mathbb{P}^3,\mathcal{O}(r-3))=\binom{r}{3}\geq1$$

이고, 따라서 $X$는 rational이 아니다. 

그러나 $X$는 unirational이다. $\x_0=1$로 두고 $y=\x_1$, $z=\x_2$, $w=\x_3/\x_2$라 하면 식 (1)은

$$y^r+y=z^{r+1}(w^r+w)$$

이고 $\mathbb{K}(X)=\mathbb{K}(y,z,w)$이다. 여기에 $t^r=z$인 원소 $t$를 더하고 $v=y-t^{r+1}w$라 하자. $r$제곱은 덧셈을 보존하므로

$$\begin{aligned}
v^r+v&=(y^r+y)-t^{r^2+r}w^r-t^{r+1}w\\
&=t^{r^2+r}(w^r+w)-t^{r^2+r}w^r-t^{r+1}w\\
&=(t^{r^2+r}-t^{r+1})w
\end{aligned}$$

이다. 즉 $w$와 $y=v+t^{r+1}w$는 $t$와 $v$의 유리함수이고, $\mathbb{K}(X)(t)=\mathbb{K}(t,v)$이다. 이 field의 transcendence degree는 $2$이므로 $t,v$는 algebraically independent하고, inclusion $\mathbb{K}(X)\subset\mathbb{K}(t,v)$는 dominant rational map $\mathbb{P}^2\dashrightarrow X$를 정의한다. 

이 map이 [정리 10](#thm10){: data-lid="jeu1c" }의 증명을 벗어나는 것은 $2$-form의 pullback 때문이다. $z$의 pullback은 $t^r$이므로 $\dd{z}$의 pullback은 $0$이고, $X$ 위의 모든 $2$-form은 $\mathbb{P}^2$에서 $0$이 된다. 

$\ell\neq2$이면 이 surface는 Fermat surface와 isomorphic하다. $(\x_0,\x_1)$과 $(\x_2,\x_3)$에 각각 $(a+b,a-b)$ 꼴의 좌표변환을 하면

$$(a+b)(a-b)^r+(a+b)^r(a-b)=2a^{r+1}-2b^{r+1}$$

이므로, 새로운 좌표에 $-1$의 $(r+1)$제곱근을 적당히 곱하면 식 (1)은 네 변수의 $r+1$제곱의 합이 $0$이라는 식이 된다. 가령 표수 $3$에서 Fermat quartic은 unirational이지만 $K_X\sim0$이고 $p_g(X)=1$이므로 rational이 아니다. 
:::

이러한 예를 처음 찾은 것은 Zariski이다. $\mathbb{P}^2$에서 $X$로의 degree가 $\ell$인 purely inseparable dominant rational map이 존재하는 surface $X$를 *Zariski surface*라 부른다. [예시 11](#ex11){: data-lid="jx1xi" }에서 $\mathbb{K}(X)$는 $\mathbb{K}(z,w)$의 separable extension이므로 $z$는 $\mathbb{K}(X)$에서 $\ell$제곱이 아니고, $\mathbb{K}(t,v)$는 $\mathbb{K}(X)$의 degree $r$의 purely inseparable extension이다. 따라서 $r=\ell\geq3$이면 이 예시의 $X$는 rational이 아닌 Zariski surface이다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
**[Shi]** T. Shioda, *An example of unirational surfaces in characteristic p*, Mathematische Annalen 211 (1974), 233–236.  
**[Zar]** O. Zariski, *On Castelnuovo's criterion of rationality $p_a=P_2=0$ of an algebraic surface*, Illinois Journal of Mathematics 2 (1958), 303–315.
