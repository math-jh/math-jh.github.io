---
title: "Albanese variety와 irregular surface"
description: "Holomorphic 1-form의 적분으로 정의한 Albanese variety가 abelian variety임을 보이고, 그 universal property와 birational 불변성을 증명한다. Albanese map의 image가 curve인 surface의 구조와 Castelnuovo–de Franchis 정리를 다루고, 이를 geometric genus가 0인 irregular surface와 irrational ruled surface에 적용한다."
excerpt: "Albanese map의 universal property와 fiber, Castelnuovo–de Franchis 정리"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/albanese_varieties
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 11

published: false
---

Surface $X$의 irregularity $q(X)$는 birational 불변량이고 ([§Rational map의 해소, ⁋따름정리 10](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#cor10){: data-lid="i4utb" }), $\mathbb{C}$ 위에서 이는 $X$ 위의 holomorphic 1-form들의 공간의 차원과 같다. 곡선의 Abel–Jacobi map과 같이 이들을 path를 따라 적분하면 $X$에서 $q(X)$차원의 abelian variety로의 morphism을 얻는다. $q(X)>0$인 surface를 *irregular surface*라 부르며, 이 morphism은 irregular surface를 연구하는 기본적인 도구이다. 특히 그 image가 curve이면 $X$는 genus가 $q(X)$인 곡선 위의 fibration이 되고, $p_g(X)=0$인 irregular surface는 모두 이 경우에 속한다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이다. Smooth projective variety들 사이의 holomorphic map은 morphism이다. 그 graph가 [\[복소기하학\] §Kodaira 매장정리, ⁋정리 12](/ko/math/complex_geometry/kodaira_embedding_theorem#thm12){: data-lid="n297w" }에 의하여 algebraic이고, graph에서 정의역으로의 projection은 bijective이며 모든 점에서 미분이 isomorphism이므로 variety들의 isomorphism이기 때문이다. 

## Albanese variety의 구성

$X$를 $\mathbb{C}$ 위의 $n$차원 smooth projective variety라 하고 $n\geq1$이라 하자. $V=H^0(X,\Omega_X^1)$이라 하면, [\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="a14ux" }에 의하여 $\dim V=h^1(X,\mathcal{O}_X)$이고 이를 $q(X)$로 적는다. $V$의 원소는 closed form이고, $\eta\mapsto[\operatorname{Re}\eta]$는 real vector space의 isomorphism $V\cong H^1(X,\mathbb{R})$이다. 따라서 loop를 따른 적분 $c\mapsto\int_c$가 정의하는 homomorphism $H_1(X,\mathbb{Z})\rightarrow V^\ast$의 image $\Lambda$는 lattice이고, 그 kernel은 $H_1(X,\mathbb{Z})$의 torsion subgroup이다. [\[교차이론\] §0-cycle과 Mumford 정리, ⁋정의 1](/ko/math/intersection_theory/zero_cycles#def1){: data-lid="v4ww4" }에서는 이로부터 얻는 복소토러스

$$\operatorname{Alb}(X)=V^\ast/\Lambda$$

를 $X$의 Albanese variety로 정의하였다. 점 $x_0\in X$를 고정하면, $x_0$에서 $x$까지의 path를 따른 적분은 path의 선택에 의존하지 않는 $\operatorname{Alb}(X)$의 원소를 정의한다. 이렇게 얻는 map

$$\alpha:X\rightarrow\operatorname{Alb}(X);\qquad x\mapsto\left(\eta\mapsto\int_{x_0}^x\eta\right)$$

을 *Albanese map*이라 부른다. $\alpha$는 국소적으로 holomorphic 1-form들의 원시함수로 주어지므로 holomorphic이고, $x_0$을 바꾸면 $\alpha$는 translation만큼 바뀐다. $X$가 genus $g\geq1$인 curve이면 $\operatorname{Alb}(X)$는 Jacobian $\Jac(X)$이고 $\alpha$는 Abel–Jacobi map이다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정의 2](/ko/math/riemann_surfaces/abel_theorem#def2){: data-lid="ew92n" })

2차원 이상의 복소토러스는 일반적으로 projective가 아니다. $\operatorname{Alb}(X)$가 projective라는 것은 $X$의 ample class가 $H^1(X,\mathbb{Z})$ 위에 정의하는 alternating form으로부터 나온다. 

::: 정리 1
$\operatorname{Alb}(X)$는 abelian variety이다. 
:::
::: 증명
[\[복소기하학\] §Kodaira 매장정리, ⁋예시 14](/ko/math/complex_geometry/kodaira_embedding_theorem#ex14){: data-lid="ofj9p" }에 의하여, $V^\ast$ 위의 positive definite Hermitian form으로서 그 허수부가 $\Lambda\times\Lambda$에서 정수값을 갖는 것을 찾으면 된다. Hermitian form은 첫째 변수에 대하여 linear인 것으로 한다. 

$X\subseteq\mathbb{P}^N$이라 하고, Fubini–Study form을 적당히 scale하여 $X$로 제한한 Kähler form $\omega$를 $[\omega]=c_1(\mathcal{O}_X(1))$이도록 택하자. $\eta,\zeta\in V$에 대하여

$$h(\eta,\zeta)=i\int_X\eta\wedge\bar{\zeta}\wedge\omega^{n-1}$$

이라 하면 $h$는 Hermitian form이다. $h$가 positive definite임을 보이자. 한 점에서 $\omega=\frac{i}{2}\sum_j\dd{z_j}\wedge\dd{\bar{z}_j}$이고 $\eta=c\dd{z_1}$이도록 좌표를 택하면, 그 점에서

$$i\eta\wedge\bar{\eta}\wedge\omega^{n-1}=\lvert c\rvert^2(n-1)!\cdot i\dd{z_1}\wedge\dd{\bar{z}_1}\wedge\prod_{j\geq2}\frac{i}{2}\dd{z_j}\wedge\dd{\bar{z}_j}=\frac{2\lvert c\rvert^2}{n}\omega^n$$

이므로 $\eta\neq0$이면 $h(\eta,\eta)>0$이다. 

$a,b\in H^1(X,\mathbb{R})$에 대하여 $Q(a,b)=\int_Xa\cup b\cup[\omega]^{n-1}$이라 하자. $[\omega]$는 정수계수의 class이므로 $Q$는 $H^1(X,\mathbb{Z})$ 위에서 정수값을 갖는다. $\eta\wedge\zeta\wedge\omega^{n-1}=0$이므로

$$Q([\operatorname{Re}\eta],[\operatorname{Re}\zeta])=\frac{1}{4}\int_X(\eta\wedge\bar{\zeta}+\bar{\eta}\wedge\zeta)\wedge\omega^{n-1}=\frac{1}{2}\operatorname{Re}\bigl(-ih(\eta,\zeta)\bigr)=\frac{1}{2}\operatorname{Im}h(\eta,\zeta)\tag{1}$$

이다. 

이제 $J:V\rightarrow V^\ast$를 $J(\zeta)(\eta)=\frac{i}{2}h(\eta,\zeta)$로 정의하자. $h$가 nondegenerate이므로 $J$는 bijective이고 $J(c\zeta)=\bar{c}J(\zeta)$이다. 따라서

$$H(J(\zeta),J(\eta))=\frac{1}{2}h(\eta,\zeta)$$

는 $V^\ast$ 위의 positive definite Hermitian form을 정의한다. 식 (1)에 의하여

$$\operatorname{Re}J(\zeta)(\eta)=-\frac{1}{2}\operatorname{Im}h(\eta,\zeta)=Q([\operatorname{Re}\zeta],[\operatorname{Re}\eta]),\qquad\operatorname{Im}H(J(\zeta),J(\eta))=Q([\operatorname{Re}\eta],[\operatorname{Re}\zeta])\tag{2}$$

이다. $u\in V^\ast$는 $\eta\mapsto\operatorname{Re}u(\eta)$에 의하여 결정되므로 $V\cong H^1(X,\mathbb{R})$을 통해 $V^\ast\cong\Hom_\mathbb{R}(H^1(X,\mathbb{R}),\mathbb{R})$로 볼 수 있다. $\operatorname{Re}\int_c\eta=\int_c\operatorname{Re}\eta$이고 $H^1(X,\mathbb{Z})\cong\Hom(H_1(X,\mathbb{Z}),\mathbb{Z})$이므로, 이 때 $\Lambda$는 $H^1(X,\mathbb{Z})$에서 정수값을 갖는 functional들 전체이다. 

$V$에서 $[\operatorname{Re}\zeta]\in H^1(X,\mathbb{Z})$인 $\zeta$들의 lattice를 $L$이라 하자. 식 (2)의 첫째 식에 의하여 $J(L)\subseteq\Lambda$이고, $J$는 real vector space의 isomorphism이므로 $J(L)$은 $\Lambda$의 finite index subgroup이다. 그 index를 $N$이라 하면 $\lambda,\mu\in\Lambda$에 대하여 $N\lambda,N\mu\in J(L)$이고, 식 (2)의 둘째 식에 의하여

$$N^2\operatorname{Im}H(\lambda,\mu)=\operatorname{Im}H(N\lambda,N\mu)\in\mathbb{Z}$$

이다. 따라서 $N^2H$가 원하는 Hermitian form이다. 
:::

$n=1$이면 $Q$는 curve의 intersection form이고 이는 unimodular이므로 $N=1$이다. 이 때 $H$는 [\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋명제 4](/ko/math/moduli_of_curves/torelli_theorem#prop4){: data-lid="k988v" }의 principal polarization이다. $n\geq2$이면 $H$는 ample class의 선택에 의존하고, $\operatorname{Alb}(X)$에 정해진 principal polarization은 없다. 

## Universal property

복소토러스 $T=U/\Lambda_T$ 위의 holomorphic 1-form은 $U$ 위의 linear functional의 미분이므로 $H^0(T,\Omega_T^1)=U^\ast$이고, $H_1(T,\mathbb{Z})=\Lambda_T$이다. 따라서 $X$에서 $T$로의 holomorphic map은 다음과 같이 1-form의 pullback에 의하여 translation을 제외하고 결정된다. 

::: 정리 2 (Albanese map의 universal property)
$X$를 smooth projective variety, $\alpha:X\rightarrow\operatorname{Alb}(X)$를 점 $x_0\in X$에 대한 Albanese map이라 하자. 

1. $\alpha^\ast:H^0(\operatorname{Alb}(X),\Omega^1)\rightarrow H^0(X,\Omega_X^1)$은 isomorphism이다. 또 $\alpha_\ast:H_1(X,\mathbb{Z})\rightarrow H_1(\operatorname{Alb}(X),\mathbb{Z})$는 전사이고 그 kernel은 torsion subgroup이다. 
2. 임의의 복소토러스 $T$와 holomorphic map $f:X\rightarrow T$에 대하여, 모든 $x\in X$에서 $f(x)=\chi(\alpha(x))+f(x_0)$을 만족하는 복소토러스의 homomorphism $\chi:\operatorname{Alb}(X)\rightarrow T$가 유일하게 존재한다. 
:::
::: 증명
1. $\eta\in V$가 정의하는 $V^\ast$ 위의 linear functional $u\mapsto u(\eta)$의 미분을 $\theta_\eta$라 하자. $\alpha$와 이 functional의 합성은 국소적으로 $x\mapsto\int_{x_0}^x\eta$이므로 $\alpha^\ast\theta_\eta=\eta$이고, 첫째 주장이 성립한다. $x_0$에서 시작하는 loop $c$에 대하여 $\alpha\circ c$를 $V^\ast$로 lift하면 $0$에서 $\int_c$까지의 path가 되므로, $\alpha_\ast$는 $c\mapsto\int_c\in\Lambda$이다. 

2. $T=U/\Lambda_T$라 하고, $f^\ast:U^\ast=H^0(T,\Omega_T^1)\rightarrow V$의 dual을 $\widetilde{\chi}:V^\ast\rightarrow U$라 하자. Loop $c$와 $\theta\in U^\ast$에 대하여 $\int_cf^\ast\theta=\int_{f\circ c}\theta$이므로 $\widetilde{\chi}(\int_c)$는 $f\circ c$의 homology class에 해당하는 $\Lambda_T$의 원소이다. 따라서 $\widetilde{\chi}$는 homomorphism $\chi:\operatorname{Alb}(X)\rightarrow T$를 유도한다. $x_0$에서 $x$까지의 path $\gamma$에 대하여 $f(x)-f(x_0)$은 $\theta\mapsto\int_{f\circ\gamma}\theta=\int_\gamma f^\ast\theta$의 class이고, 이는 $\chi(\alpha(x))$이다. 

    $\chi$가 주어진 식을 만족하면 1-form들 위에서 $\alpha^\ast\circ\chi^\ast=f^\ast$이고, $\alpha^\ast$가 isomorphism이므로 $\chi^\ast$는 $f$에 의하여 결정된다. 복소토러스의 homomorphism은 $\chi^\ast$에 의하여 결정되므로 유일성을 얻는다. 
:::

Morphism $f:X'\rightarrow X$에 대하여, $X$와 $X'$의 Albanese map을 각각 $\alpha_X$, $\alpha_{X'}$이라 하고 그 base point를 $f(x_0')=x_0$이도록 택하자. [정리 2](#thm2){: data-lid="g2e5t" }를 $\alpha_X\circ f$에 적용하면 $f_\ast\circ\alpha_{X'}=\alpha_X\circ f$를 만족하는 homomorphism

$$f_\ast:\operatorname{Alb}(X')\rightarrow\operatorname{Alb}(X)$$

를 얻고, 유일성에 의하여 $(f\circ f')_\ast=f_\ast\circ f'_\ast$이다. $X$가 abelian variety이고 $x_0=0$이면 $\id_X$가 universal property를 만족하므로 $\operatorname{Alb}(X)=X$이다. 

[정리 2](#thm2){: data-lid="nhyhx" }의 첫째 결과로부터 $X$의 étale cover도 얻는다. 유한한 kernel을 갖는 전사 homomorphism $T\rightarrow\operatorname{Alb}(X)$가 주어졌다 하자. $\pi_1(X)\rightarrow H_1(X,\mathbb{Z})\rightarrow\Lambda$가 전사이므로 $X\times_{\operatorname{Alb}(X)}T$는 connected이고, 이는 $X$의 connected étale cover이다. 특히 $q(X)>0$이면 $X$는 임의로 큰 degree의 connected étale cover를 갖는다. 

::: 명제 3
$X$를 smooth projective variety라 하자. 충분히 큰 $m$에 대하여 $\operatorname{Alb}(X)$의 모든 원소는

$$\sum_{i=1}^m\bigl(\alpha(x_i)-\alpha(y_i)\bigr),\qquad x_i,y_i\in X$$

의 꼴이다. 특히 $\alpha(X)$는 $\operatorname{Alb}(X)$보다 차원이 작은 abelian subvariety의 translate에 포함되지 않는다. 
:::
::: 증명
$Z_m$을 위의 꼴의 원소들의 집합이라 하면, 이는 $X^m\times X^m$의 image이므로 irreducible closed subset이고 $Z_m\subseteq Z_{m+1}$이다. 차원은 $q(X)$ 이하이므로 어떤 $m$부터 $Z_m$은 일정하다. 이를 $Z$라 하면 $Z+Z\subseteq Z_{2m}=Z$이고 $-Z=Z$이므로 $Z$는 closed subgroup이다. $Z$는 translation에 대하여 homogeneous하므로 smooth이고, compact이고 connected이므로 복소토러스이다. Quotient $r:\operatorname{Alb}(X)\rightarrow\operatorname{Alb}(X)/Z$를 생각하면 $\alpha(x)=\alpha(x)-\alpha(x_0)\in Z$이므로 $r\circ\alpha=0$이고, [정리 2](#thm2){: data-lid="zv17q" }의 유일성에 의하여 $r=0$이다. 즉 $Z=\operatorname{Alb}(X)$이다. $\alpha(X)$가 abelian subvariety $T'$의 translate에 포함되면 모든 $\alpha(x)-\alpha(y)$가 $T'$에 속하므로 $T'=\operatorname{Alb}(X)$이다. 
:::

이제 $X$를 surface라 하자. Abelian variety로 가는 rational map은 indeterminacy를 갖지 않으며, 이로부터 $\operatorname{Alb}(X)$와 Albanese map이 $X$의 birational class에 의하여 결정된다는 것을 안다. 

::: 명제 4
$X$를 surface, $A$를 abelian variety라 하자. 

1. $X$ 위의 irreducible curve $C$의 normalization이 $\mathbb{P}^1$이면, 임의의 morphism $X\rightarrow A$는 $C$를 한 점으로 보낸다. 
2. 임의의 rational map $X\dashrightarrow A$는 morphism이다. 
3. Birational map $\varphi:X\dashrightarrow X'$은 isomorphism $\varphi_\ast:\operatorname{Alb}(X)\rightarrow\operatorname{Alb}(X')$을 유도한다. $\varphi$가 $x_0$의 근방에서 $\varphi(x_0)=x_0'$인 isomorphism이도록 base point들을 택하면, $\varphi$가 정의되는 곳에서 $\varphi_\ast\circ\alpha_X=\alpha_{X'}\circ\varphi$이다. 
:::
::: 증명
1. $H^0(\mathbb{P}^1,\Omega^1)=0$이므로 합성 $\mathbb{P}^1\rightarrow C\rightarrow A$에 의한 $A$ 위의 모든 holomorphic 1-form의 pullback은 $0$이다. $A$의 cotangent space는 이러한 1-form들로 생성되므로 이 합성의 미분은 $0$이고, 따라서 이는 상수이다. 

2. [§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="0k0dx" }에 의하여 점의 blowup들의 합성

    $$X_m\xrightarrow{\pi_m}X_{m-1}\rightarrow\cdots\xrightarrow{\pi_1}X_0=X$$

    이 존재하여 $X_m\dashrightarrow A$가 morphism $g$이다. 이러한 것들 중 $m$이 가장 작은 것을 택하자. $m\geq1$이라 하면, 1에 의하여 $g$는 $\pi_m$의 exceptional curve를 한 점으로 보낸다. $\pi_m$은 이 curve의 contraction이므로, [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="t736s" }에 의하여 $g$는 $X_{m-1}\rightarrow A$를 지난다. 이는 $m$의 선택에 모순이므로 $m=0$이다. 

3. 2에 의하여 $\alpha_{X'}\circ\varphi$는 morphism $X\rightarrow\operatorname{Alb}(X')$으로 확장되고 $x_0$을 $0$으로 보낸다. [정리 2](#thm2){: data-lid="11cy6" }에 의하여 이는 homomorphism $\varphi_\ast$를 정의한다. $\varphi^{-1}$에 대해서도 같은 방법으로 $(\varphi^{-1})_\ast$를 얻는다. $(\varphi^{-1})_\ast\circ\varphi_\ast\circ\alpha_X$와 $\alpha_X$는 $X$의 nonempty open subset에서, 따라서 $X$ 전체에서 일치하므로 [정리 2](#thm2){: data-lid="9bo2c" }의 유일성에 의하여 $(\varphi^{-1})_\ast\circ\varphi_\ast=\id$이다. 반대 방향의 합성도 마찬가지이다. 
:::

특히 $X$가 rational surface이면 $\operatorname{Alb}(X)=\operatorname{Alb}(\mathbb{P}^2)=0$이다. 

::: 예시 5
$C$를 genus $2$인 smooth projective curve라 하고, $X=C^{(2)}$를 $C\times C$를 두 성분을 바꾸는 involution으로 나눈 것이라 하자. $X$의 점은 $C$ 위의 degree $2$인 effective divisor이고, $X$는 surface이다. Abel–Jacobi map $A:C\rightarrow\Jac(C)$는 morphism

$$u:X\rightarrow\Jac(C);\qquad p+p'\mapsto A(p)+A(p')$$

을 정의한다. [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 6](/ko/math/riemann_surfaces/abel_theorem#thm6){: data-lid="14z7m" }에 의하여 $D\in X$를 지나는 $u$의 fiber는 linear system $\lvert D\rvert$이다. Riemann–Roch 정리에 의하여 $h^0(C,D)=1+h^0(C,K_C-D)$이므로, $D\sim K_C$이면 fiber는 $\lvert K_C\rvert\cong\mathbb{P}^1$이고 그렇지 않으면 한 점이다. $u$는 전사이므로 ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="bj791" }) birational morphism이고, 정확히 하나의 curve $\lvert K_C\rvert$를 contract한다. 따라서 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="h038c" }에 의하여 $u$는 $\Jac(C)$의 한 점의 blowup이다. [명제 4](#prop4){: data-lid="89otu" }에 의하여 $\operatorname{Alb}(X)\cong\Jac(C)$이고, $u$는 translation을 제외하고 $X$의 Albanese map이다. 
:::

## Image가 curve인 경우

$q(X)\geq1$이면 $\alpha$는 상수가 아니므로 $\alpha(X)$는 curve이거나 surface이다. Image가 curve인 경우를 살펴보기 위해, 곡선으로 가는 morphism을 connected fiber를 갖는 것과 finite morphism의 합성으로 나누자. 

::: 보조정리 6 (Stein factorization)
$X$를 surface, $C$를 smooth projective curve, $\psi:X\rightarrow C$를 전사인 morphism이라 하자. 그럼 smooth projective curve $B$와 finite morphism $\nu:B\rightarrow C$, 전사인 morphism $\varphi:X\rightarrow B$가 존재하여 $\psi=\nu\circ\varphi$이고 다음이 성립한다. 

1. $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$이다. 
2. $\varphi^\ast$에 의하여 $\mathbb{C}(B)$를 $\mathbb{C}(X)$의 subfield로 볼 때, $\mathbb{C}(X)$의 원소로서 $\mathbb{C}(B)$ 위에서 algebraic인 것은 모두 $\mathbb{C}(B)$에 속한다. 
3. $\varphi$의 모든 fiber는 connected이다. 
:::
::: 증명
$\psi$는 proper이므로 $\psi_\ast\mathcal{O}_X$는 coherent이다. ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 1](/ko/math/moduli_of_curves/cohomology_and_base_change#thm1){: data-lid="h78ko" }) $B=\rSpec_C(\psi_\ast\mathcal{O}_X)$라 하고 ([\[스킴\] §준연접층, ⁋정의 21](/ko/math/scheme_theory/quasicoherent_sheaves#def21){: data-lid="81ucq" }) $\nu$와 $\varphi$를 이에 해당하는 morphism이라 하자. $C$의 affine open subset $W$에 대하여 $\nu^{-1}(W)$의 coordinate ring은 $\mathcal{O}_X(\psi^{-1}(W))$이고, 이는 $\mathcal{O}_C(W)$를 포함하고 그 위에서 finite인 domain이다. 또 $X$가 normal이므로 이 ring도 normal이다. 따라서 $B$는 normal curve, 곧 smooth curve이고, $\nu$가 finite이므로 projective이다. 1은 $B$의 정의에서 나오고, $\varphi$는 image가 closed이고 dominant이므로 전사이다. 

$g\in\mathbb{C}(X)$가 $\mathbb{C}(B)$ 위에서 algebraic이라 하자. $B$의 적당한 affine open subset $W$에 대하여 $g$의 monic minimal polynomial의 계수는 모두 $\mathcal{O}_B(W)$에 속한다. 그럼 $g$는 $\varphi^{-1}(W)$에서 regular인 함수들 위에서 integral이고, $X$가 normal이므로 $g\in\mathcal{O}_X(\varphi^{-1}(W))=\mathcal{O}_B(W)$이다. 이것이 2이다. 

$X$는 integral이고 $B$는 smooth curve이므로 $\varphi$는 flat이다. $b\in B$ 위의 fiber를 $F_b$라 하면 $h^0(\mathcal{O}_{F_b})$는 upper semicontinuous이므로 ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="ctlra" }) nonempty open subset $W\subseteq B$에서 일정하다. $W$ 위에서 [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="v6av6" }를 적용하면 $h^0(\mathcal{O}_{F_b})$는 $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$의 rank인 $1$이고, 따라서 $b\in W$이면 $F_b$는 connected이다. 

어떤 $b_0\in B$에 대하여 $F_{b_0}$이 connected가 아니라 하고, 서로 만나지 않는 nonempty closed subset의 합집합 $F'\sqcup F''$으로 적자. Classical topology에서 $F'$과 $F''$을 각각 포함하고 서로 만나지 않는 open subset $U'$, $U''$을 택하면, $\varphi$가 closed map이므로 $b_0$의 근방 $\Delta$가 존재하여 $\varphi^{-1}(\Delta)\subseteq U'\cup U''$이다. $\varphi$는 국소적으로 상수가 아닌 holomorphic function이므로 open map이다. 따라서 $\varphi(U'\cap\varphi^{-1}(\Delta))$와 $\varphi(U''\cap\varphi^{-1}(\Delta))$는 모두 $b_0$의 근방이고, $b_0$에 충분히 가까운 $b\in W$에 대하여 $F_b$는 $U'$과 $U''$ 모두와 만난다. Irreducible curve는 classical topology에서 connected이므로, connected scheme $F_b$는 classical topology에서도 connected이다. 이는 $F_b\subseteq U'\cup U''$에 모순이다. 
:::

Albanese map에 이를 적용하면, universal property에 의하여 finite인 부분이 없어진다. 

::: 정리 7
$X$를 $q(X)\geq1$인 surface라 하고 $\alpha(X)$가 curve라 하자. 그럼 $\alpha(X)$는 genus가 $q(X)$인 smooth curve이고, $\alpha:X\rightarrow\alpha(X)$의 모든 fiber는 connected이다. 또 inclusion $\alpha(X)\hookrightarrow\operatorname{Alb}(X)$는 isomorphism $\Jac(\alpha(X))\cong\operatorname{Alb}(X)$를 유도한다. 
:::
::: 증명
$X$가 normal이므로 $\alpha$는 $\alpha(X)$의 normalization $C$를 지난다. $X\rightarrow C$에 [보조정리 6](#lem6){: data-lid="3h76s" }을 적용하면, connected fiber를 갖는 전사 morphism $\varphi:X\rightarrow B$와 morphism $\mu:B\rightarrow\operatorname{Alb}(X)$가 존재하여 $\alpha=\mu\circ\varphi$이다. 

$\varphi^\ast:H^0(B,\Omega_B^1)\rightarrow H^0(X,\Omega_X^1)$을 생각하자. $\varphi$의 미분은 $X$의 nonempty open subset에서 $0$이 아니므로 $\varphi^\ast$는 단사이다. 한편 [정리 2](#thm2){: data-lid="dvuzr" }에 의하여 $\alpha^\ast=\varphi^\ast\circ\mu^\ast$는 isomorphism이므로 $\varphi^\ast$는 전사이다. 따라서 $g(B)=q(X)\geq1$이다. 

$B$의 base point를 $\varphi(x_0)$으로 택하고 $\alpha_B:B\rightarrow\operatorname{Alb}(B)=\Jac(B)$를 그 Albanese map이라 하자. $\varphi_\ast\circ\alpha=\alpha_B\circ\varphi$이다. $\varphi_\ast\circ\mu\circ\varphi=\varphi_\ast\circ\alpha=\alpha_B\circ\varphi$이고 $\varphi$가 전사이므로 $\varphi_\ast\circ\mu=\alpha_B$이고, 다음의 diagram

{% diagram Math/Algebraic_Surfaces/Albanese_Varieties-1.svg width="11.24em" alt="Albanese map의 image가 curve일 때 Stein factorization과 두 Albanese map 사이의 commutative diagram" %}

이 commute한다. [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋따름정리 7](/ko/math/riemann_surfaces/abel_theorem#cor7){: data-lid="59acl" }에 의하여 $\alpha_B$는 단사이고 그 미분은 모든 점에서 $0$이 아니므로 $\mu$도 그러하다. 따라서 $\mu$는 $B$에서 smooth curve $\mu(B)=\alpha(X)$로의 isomorphism이고, $\alpha$의 fiber는 $\varphi$의 fiber와 같다. 

마지막으로 $\mu(\varphi(x_0))=0$이므로 [정리 2](#thm2){: data-lid="7m4x1" }에 의하여 $\mu=\chi\circ\alpha_B$인 homomorphism $\chi:\operatorname{Alb}(B)\rightarrow\operatorname{Alb}(X)$가 존재한다. $\chi\circ\varphi_\ast\circ\alpha=\chi\circ\alpha_B\circ\varphi=\alpha$이고 $\varphi_\ast\circ\chi\circ\alpha_B=\varphi_\ast\circ\mu=\alpha_B$이므로, 유일성에 의하여 $\chi$와 $\varphi_\ast$는 서로의 inverse이다. 
:::

이 경우 $\alpha:X\rightarrow\alpha(X)$를 $X$의 *Albanese fibration*이라 부르자. 주어진 fibration이 Albanese fibration인지는 base의 genus로 판정된다. 

::: 따름정리 8
$X$를 surface, $B$를 smooth projective curve, $f:X\rightarrow B$를 모든 fiber가 connected인 전사 morphism이라 하자. $g(B)=q(X)\geq1$이면 $\alpha(X)$는 curve이고, isomorphism $h:\alpha(X)\rightarrow B$가 존재하여 $f=h\circ\alpha$이다. 
:::
::: 증명
$f^\ast:H^0(B,\Omega_B^1)\rightarrow H^0(X,\Omega_X^1)$은 단사이고 양변의 차원이 같으므로 isomorphism이다. 따라서 $f$의 fiber의 component $F'$에 대하여, 모든 $\eta\in H^0(X,\Omega_X^1)$의 $F'$의 normalization으로의 pullback은 $0$이고 $\alpha$는 $F'$을 한 점으로 보낸다. $f$의 fiber는 connected이므로 $\alpha$는 $f$의 각 fiber를 한 점으로 보낸다. 그럼 $(\alpha,f):X\rightarrow\operatorname{Alb}(X)\times B$의 image에서 $B$로의 projection은 bijective이므로 이 image는 $1$차원이고, $\alpha(X)$는 curve이다. 

$f_\ast\circ\alpha=\alpha_B\circ f$이고 $\alpha_B$는 smooth curve $\alpha_B(B)$로의 isomorphism이다. $f_\ast$는 smooth curve $\alpha(X)$를 $\alpha_B(B)$로 보내므로 $h=\alpha_B^{-1}\circ f_\ast\vert_{\alpha(X)}$는 $f=h\circ\alpha$를 만족하는 morphism이다. $h(\alpha(x))=h(\alpha(y))$이면 $f(x)=f(y)$이고, $\alpha$는 $f$의 fiber에서 상수이므로 $\alpha(x)=\alpha(y)$이다. 즉 $h$는 smooth projective curve들 사이의 bijective morphism이므로 isomorphism이다. 
:::

Fiber가 connected라는 가정은 뺄 수 없다. 가령 타원곡선 $B$에 대하여 $X=B\times\mathbb{P}^1$이라 하면 $q(X)=1$이고 $\alpha$는 $\pr_1$이지만, $\pr_1$과 $B$에서 $2$를 곱하는 morphism의 합성 $X\rightarrow B$의 fiber는 네 개의 $\mathbb{P}^1$로 이루어진다. 

$\alpha(X)$의 차원은 holomorphic 1-form들의 wedge product로 읽을 수 있다. 

::: 명제 9
$X$를 $q(X)\geq1$인 surface라 하자. $\alpha(X)$가 curve인 것은 모든 $\eta,\zeta\in H^0(X,\Omega_X^1)$에 대하여 $\eta\wedge\zeta=0$인 것과 동치이다. 특히 $p_g(X)=0$이면 $\alpha(X)$는 genus가 $q(X)$인 smooth curve이다. 
:::
::: 증명
$\alpha(X)$의 smooth locus로의 morphism에 [\[미분다양체\] §Sard 정리와 횡단성, ⁋정리 4](/ko/math/manifolds/transversality#thm4){: data-lid="czie6" }를 적용하면, $X$의 일반적인 점에서 $\alpha$의 미분의 rank는 $\dim\alpha(X)$이다. [정리 2](#thm2){: data-lid="wbd2s" }에 의하여 $\eta$와 $\zeta$는 $\operatorname{Alb}(X)$ 위의 1-form의 pullback이므로, $\alpha(X)$가 curve이면 $\eta\wedge\zeta$는 $X$의 dense open subset에서 $0$이고 따라서 $\eta\wedge\zeta=0$이다. $\alpha(X)$가 surface이면 $\alpha$의 미분의 rank가 $2$인 점 $x$가 존재한다. $\operatorname{Alb}(X)$ 위의 1-form들은 각 점에서 cotangent space를 생성하므로, 이들의 pullback은 $x$에서의 cotangent space를 생성하고 그 중 어떤 둘의 wedge product는 $x$에서 $0$이 아니다. 

$\eta\wedge\zeta\in H^0(X,K_X)$이므로 $p_g(X)=0$이면 이는 항상 $0$이고, 마지막 주장은 [정리 7](#thm7){: data-lid="je76q" }이다. 
:::

## Castelnuovo–de Franchis 정리

[명제 9](#prop9){: data-lid="5n0d6" }는 모든 1-form들의 wedge product가 $0$인 경우이다. Wedge product가 $0$인 두 1-form만 있어도 이들은 한 curve에서 온다. 

::: 정리 10 (Castelnuovo–de Franchis)
$X$를 surface라 하고, linearly independent인 $\eta_1,\eta_2\in H^0(X,\Omega_X^1)$이 $\eta_1\wedge\eta_2=0$을 만족한다 하자. 그럼 genus가 $2$ 이상인 smooth projective curve $B$와 모든 fiber가 connected인 전사 morphism $\varphi:X\rightarrow B$, 그리고 $\theta_1,\theta_2\in H^0(B,\Omega_B^1)$이 존재하여 $\eta_i=\varphi^\ast\theta_i$이다. 
:::
::: 증명
$X$의 function field 위에서 $\eta_1$과 $\eta_2$는 비례하므로 $\eta_2=f\eta_1$인 $f\in\mathbb{C}(X)$가 존재하고, $\eta_1$과 $\eta_2$가 linearly independent이므로 $f$는 상수가 아니다. $\eta_1$과 $\eta_2$는 closed form이므로

$$0=\dd{\eta_2}=\dd{f}\wedge\eta_1+f\dd{\eta_1}=\dd{f}\wedge\eta_1$$

이고, $\dd{f}\neq0$이므로 $\eta_1=g\dd{f}$인 $g\in\mathbb{C}(X)$가 존재한다. 다시 $0=\dd{\eta_1}=\dd{g}\wedge\dd{f}$이다. $f$와 $g$가 $\mathbb{C}$ 위에서 algebraically independent라면 $\dd{f}$와 $\dd{g}$는 $\mathbb{C}(X)$ 위에서 linearly independent이므로, $g$는 $\mathbb{C}(f)$ 위에서 algebraic이다. 

[§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="kheia" }에 의하여 점의 blowup들의 합성 $\varepsilon:Y\rightarrow X$가 존재하여 $f$는 morphism $Y\rightarrow\mathbb{P}^1$을 정의한다. 여기에 [보조정리 6](#lem6){: data-lid="leiq8" }을 적용하여 connected fiber를 갖는 $\varphi_Y:Y\rightarrow B$를 얻자. $f\in\mathbb{C}(B)$이고, $\mathbb{C}(B)$는 $\mathbb{C}(X)$ 안에서 algebraically closed이므로 $g\in\mathbb{C}(B)$이다. 따라서 $\theta_1=g\dd{f}$, $\theta_2=fg\dd{f}$는 $B$ 위의 meromorphic 1-form이고 $\varphi_Y^\ast\theta_i=\varepsilon^\ast\eta_i$이다. 

$\theta_i$가 holomorphic임을 보이자. $b\in B$를 중심으로 하는 local coordinate $t$에 대하여 $\theta_i=t^{-k}u(t)\dd{t}$, $u(0)\neq0$이라 하자. $b$ 위의 fiber의 한 component의 multiplicity를 $m$이라 하면, 그 일반적인 점에서 $\varphi_Y^\ast t=s^m$이도록 local coordinate의 일부 $s$를 택할 수 있다. 이 때

$$\varphi_Y^\ast\theta_i=ms^{-km+m-1}u(s^m)\dd{s}$$

가 holomorphic이므로 $km\leq m-1$이고, 따라서 $k\leq0$이다. $\theta_1$과 $\theta_2$는 linearly independent이므로 $g(B)\geq2$이다. 

이제 $\varphi_Y\circ\varepsilon^{-1}:X\dashrightarrow B$를 $\alpha_B:B\hookrightarrow\Jac(B)$와 합성하면 [명제 4](#prop4){: data-lid="o10jr" }에 의하여 이는 morphism이고, 그 image는 $\alpha_B(B)$에 포함된다. $\alpha_B$는 $\alpha_B(B)$로의 isomorphism이므로 $\varphi_Y=\varphi\circ\varepsilon$을 만족하는 morphism $\varphi:X\rightarrow B$를 얻는다. $\varphi^{-1}(b)=\varepsilon(\varphi_Y^{-1}(b))$이므로 $\varphi$의 fiber는 connected이고, $\varphi^\ast\theta_i$와 $\eta_i$는 $X$의 dense open subset에서 일치하므로 서로 같다. 
:::

증명에서 1-form이 closed라는 것은 $X$가 compact Kähler manifold라는 것에서 나온다. $q(X)$가 $p_g(X)$에 비하여 크면 [정리 10](#thm10){: data-lid="osne1" }의 가정은 차원만으로 성립한다. 

::: 따름정리 11
$X$를 $q(X)\geq2$인 surface라 하자. $p_g(X)\leq2q(X)-4$이면, genus가 $2$ 이상인 smooth projective curve $B$와 모든 fiber가 connected인 전사 morphism $X\rightarrow B$가 존재한다. 
:::
::: 증명
$V=H^0(X,\Omega_X^1)$, $q=q(X)$라 하고, wedge product가 정의하는 선형사상 $w:\bigwedge^2V\rightarrow H^0(X,K_X)$를 생각하자. $\ker w$의 codimension은 $p_g(X)$ 이하이다. 한편 $\bigwedge^2V$의 $0$이 아닌 원소 중 $\eta_1\wedge\eta_2$의 꼴인 것들은 $\mathbb{P}(\bigwedge^2V)$에서 Plücker embedding에 의한 $\Gr(2,V)$의 image를 이루고 ([\[대수다양체\] §그라스만 다양체, ⁋정의 6](/ko/math/algebraic_varieties/grassmannians#def6){: data-lid="k2cqu" }), 그 차원은 $2(q-2)$이다. ([\[대수다양체\] §그라스만 다양체, ⁋명제 5](/ko/math/algebraic_varieties/grassmannians#prop5){: data-lid="3xsds" }) Projective space에서 차원이 $d$인 closed subvariety는 codimension이 $d$ 이하인 linear subspace와 만나므로, $p_g(X)\leq2q-4$이면 $w(\eta_1\wedge\eta_2)=0$이고 $\eta_1\wedge\eta_2\neq0$인 $\eta_1,\eta_2\in V$가 존재한다. 여기에 [정리 10](#thm10){: data-lid="y9uw3" }을 적용하면 된다. 
:::

::: 예시 12
$q(X)$가 $2$나 $3$일 때 [따름정리 11](#cor11){: data-lid="20p98" }의 우변은 $2q(X)-3$으로 바꿀 수 없다. $C$를 genus $g\geq2$인 smooth projective curve라 하고 $X=C^{(2)}$라 하자. $X$ 위의 holomorphic form은 $C\times C$ 위의 holomorphic form 가운데 두 성분을 바꾸는 involution $\iota$에 의하여 보존되는 것과 같다. 실제로 $C\times C$의 diagonal의 근방에서 두 성분의 좌표를 $x,y$라 하면 $X$의 좌표는 $s=x+y$, $p=xy$이다. $C\times C$ 위의 holomorphic 1-form은 $C$ 위의 1-form $\theta,\theta'$에 대하여 $\pr_1^\ast\theta+\pr_2^\ast\theta'$의 꼴이고, 이것이 $\iota$-invariant인 것은 $\theta=\theta'$인 것이다. 이 1-form은 $\theta=k(x)\dd{x}$일 때 $k(x)\dd{x}+k(y)\dd{y}$이고, 이는 $k$의 원시함수 $K$에 대하여 symmetric function $K(x)+K(y)$의 미분이므로 $X$ 위의 form이다. 또

$$\dd{s}\wedge\dd{p}=(x-y)\dd{x}\wedge\dd{y}$$

이고, $k\dd{x}\wedge\dd{y}$가 $\iota$-invariant이면 $k(y,x)=-k(x,y)$이므로 $k$는 $x-y$로 나누어지고 그 몫은 symmetric function이다. 

$C$ 위의 1-form $\theta$에 대하여 $\theta^+=\pr_1^\ast\theta+\pr_2^\ast\theta$라 하면 $H^0(X,\Omega_X^1)=\{\theta^+\mid\theta\in H^0(C,\Omega_C^1)\}$이므로 $q(X)=g$이다. 또

$$\theta^+\wedge\theta'^+=\pr_1^\ast\theta\wedge\pr_2^\ast\theta'-\pr_1^\ast\theta'\wedge\pr_2^\ast\theta$$

이고, $\iota$-invariant 2-form들은 정확히 이러한 것들의 합이다. 따라서 wedge product는 isomorphism $\bigwedge^2H^0(X,\Omega_X^1)\cong H^0(X,K_X)$를 정의하고 $p_g(X)=g(g-1)/2$이다. 특히 linearly independent인 두 1-form의 wedge product는 $0$이 아니므로, $X$에서 genus가 $2$ 이상인 curve로의 전사 morphism은 존재하지 않는다. 존재한다면 두 1-form의 pullback의 wedge product가 $0$이기 때문이다. $g=2$와 $g=3$일 때 $p_g(X)$는 각각 $1$과 $3$이고, 이는 $2q(X)-3$과 같다. 
:::

## $p_g=0$인 irregular surface

$p_g(X)=0$이고 $q(X)\geq1$이면 [명제 9](#prop9){: data-lid="kj51e" }에 의하여 Albanese fibration $X\rightarrow B$, $g(B)=q(X)$가 존재한다. 이 경우 $X$의 나머지 불변량은 $q(X)$와 $\rho(X)$로 결정되고, fiber들이 $\rho(X)$의 하한을 준다. 

::: 명제 13
$X$를 $p_g(X)=0$이고 $q=q(X)\geq1$인 surface라 하고, $\alpha:X\rightarrow B$를 그 Albanese fibration이라 하자. $b\in B$ 위의 fiber $F_b$의 irreducible component의 개수를 $r_b$라 하면 다음이 성립한다. 

1. $b_2(X)=\rho(X)$이고 $K_X^2=10-8q-\rho(X)$이다. 
2. $\rho(X)\geq2+\sum_{b\in B}(r_b-1)$이다. 따라서 $K_X^2\leq8(1-q)-\sum_{b\in B}(r_b-1)$이다. 
3. $K_X$가 nef이면 ([§Minimal surface, ⁋정의 4](/ko/math/algebraic_surfaces/minimal_surfaces#def4){: data-lid="jxbga" }) $q=1$, $K_X^2=e(X)=0$, $\rho(X)=2$이고, 모든 $F_b$는 어떤 irreducible curve의 양의 정수배이다. 
:::
::: 증명
1. $H^2(X,\mathcal{O}_X)=0$이므로 exponential sequence에 의하여 $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$는 전사이다. Intersection number는 $c_1$의 cup product이므로, $D\equiv0$인 것은 $c_1(D)$와 $H^2(X,\mathbb{Z})$의 모든 원소의 cup product가 $0$인 것이고, Poincaré duality에 의하여 이는 $c_1(D)$가 torsion인 것과 같다. 따라서 $\Num(X)$는 $H^2(X,\mathbb{Z})$를 torsion subgroup으로 나눈 것이고 $\rho(X)=b_2(X)$이다. $b_1(X)=b_3(X)=2q$이므로 $e(X)=2-4q+\rho(X)$이고 $\rchi(\mathcal{O}_X)=1-q$이다. 이를 [\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="n1bsy" }에 대입하면

    $$K_X^2=12(1-q)-(2-4q+\rho(X))=10-8q-\rho(X)$$

    이다. 

2. 유한개를 제외한 모든 $F_b$는 smooth이고 connected이므로 $r_b=1$이다. $r_b\geq2$인 각각의 $b$에 대하여 $F_b$의 component 가운데 하나를 제외하고 나머지를 택하자. 이렇게 택한 curve들과 fiber의 class $F$, ample divisor $H$의 class가 $\Num(X)\otimes\mathbb{Q}$에서 linearly independent임을 보이면 된다. $F_b$에서 택한 component들의 $\mathbb{Q}$-계수 일차결합 $D_b$와 $a,c\in\mathbb{Q}$에 대하여

    $$\sum_bD_b+aF+cH\equiv0$$

    이라 하자. $F$와의 intersection number를 취하면 $D_b\cdot F=F^2=0$이고 $H\cdot F>0$이므로 $c=0$이다. $D_b$와의 intersection number를 취하면 서로 다른 fiber는 만나지 않으므로 $D_b^2=0$이다. 

    $X_b=X\times_B\Spec\mathcal{O}_{B,b}$라 하자. $\mathcal{O}_{B,b}$는 residue field가 $\mathbb{C}$인 discrete valuation ring이고, $X_b$는 그 위에서 flat이고 projective인 regular integral scheme이다. $\alpha$의 일반적인 fiber가 smooth이고 connected이므로 $X_b$의 generic fiber는 smooth이고 geometrically connected이다. $X_b$의 special fiber는 $F_b$이고, 그 component들의 intersection number는 line bundle을 component로 제한한 것의 degree이므로 $X$에서의 것과 같다. 따라서 [\[곡선의 모듈라이\] §Stable reduction 정리, ⁋명제 2](/ko/math/moduli_of_curves/stable_reduction#prop2){: data-lid="o3221" }를 $X_b$에 적용하면 $D_b$는 $F_b$의 유리수배인데, $D_b$에는 $F_b$의 한 component가 나타나지 않으므로 $D_b=0$이다. 남은 식 $aF\equiv0$과 $H\cdot F>0$에서 $a=0$이다. 둘째 부등식은 이를 1에 대입한 것이다. 

3. $K_X$가 nef이므로 [§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="dz87l" }에 의하여 $K_X^2\geq0$이다. 따라서 2에 의하여 $0\leq K_X^2\leq8(1-q)-\sum_b(r_b-1)$이고, $q\geq1$이므로 $q=1$, $K_X^2=0$이며 모든 $b$에 대하여 $r_b=1$이다. 그럼 1에서 $\rho(X)=2$이고, $e(X)=12\rchi(\mathcal{O}_X)-K_X^2=0$이다. 
:::

특히 $p_g(X)=0$이고 $q(X)\geq2$이면 $K_X^2<0$이고 $K_X$는 nef가 아니다. $q(X)=1$이면 $K_X$가 nef인 surface가 실제로 있다. 

::: 예시 14
$B$를 genus $b\geq1$인 smooth projective curve, $C_1\rightarrow B$를 connected étale double cover라 하고 그 deck transformation을 $\iota_1$이라 하자. Riemann–Hurwitz 공식에 의하여 $g(C_1)=2b-1$이다. $C_2$를 genus $g\geq1$인 curve로서 $C_2/\iota_2\cong\mathbb{P}^1$인 involution $\iota_2$를 갖는 것이라 하자. $\iota_1\times\iota_2$는 $C_1\times C_2$에서 fixed point를 갖지 않으므로

$$X=(C_1\times C_2)/(\iota_1\times\iota_2)$$

는 surface이고 $C_1\times C_2\rightarrow X$는 étale double cover이다. 

$V_i=H^0(C_i,\Omega_{C_i}^1)$라 하고 $\iota_i^\ast$의 eigenvalue가 $\pm1$인 eigenspace를 $V_i^\pm$로 적자. $V_1^+=H^0(B,\Omega_B^1)$이므로 $\dim V_1^+=b$, $\dim V_1^-=b-1$이고, $V_2^+=H^0(\mathbb{P}^1,\Omega^1)=0$이므로 $\dim V_2^-=g$이다. $X$ 위의 holomorphic form은 $C_1\times C_2$ 위의 invariant form과 같으므로

$$H^0(X,\Omega_X^1)=V_1^+\oplus V_2^+,\qquad H^0(X,K_X)=(V_1^+\otimes V_2^+)\oplus(V_1^-\otimes V_2^-)$$

이고, $q(X)=b$, $p_g(X)=(b-1)g$이다. 또 $C_1\times C_2$의 불변량을 $2$로 나누면

$$K_X^2=\frac{8(2b-2)(g-1)}{2}=8(b-1)(g-1),\qquad e(X)=\frac{4(2b-2)(g-1)}{2}=4(b-1)(g-1)$$

이다. $\rchi(\mathcal{O}_X)=1-b+(b-1)g=(b-1)(g-1)$이므로 이는 Noether formula와 맞는다. 

첫째 projection이 유도하는 $X\rightarrow C_1/\iota_1=B$의 모든 fiber는 $C_2$와 isomorphic하고 $g(B)=q(X)$이므로, [따름정리 8](#cor8){: data-lid="09o2i" }에 의하여 이것이 Albanese fibration이다. $b\geq2$이면 $p_g(X)>0$이면서 $\alpha(X)$가 curve이므로 [명제 9](#prop9){: data-lid="maim5" }의 마지막 주장의 역은 성립하지 않는다. 

$b=1$이면 $p_g(X)=0$, $q(X)=1$, $K_X^2=e(X)=0$이다. $K_{C_1\times C_2}=\pr_1^\ast K_{C_1}+\pr_2^\ast K_{C_2}$이고 $C_1$과 $C_2$의 genus가 $1$ 이상이므로 $C_1\times C_2$의 모든 curve와 이 divisor의 intersection number는 $0$ 이상이다. $X$ 위의 curve와 $K_X$의 intersection number는 이들을 $C_1\times C_2$로 pullback하여 얻는 intersection number의 절반이므로 $K_X$도 nef이다. 즉 $X$는 [명제 13](#prop13){: data-lid="isxiw" }의 셋째 결과의 예이다. 또 $0$이 아닌 $\theta\in V_1$과 $\theta'\in V_2$에 대하여 $(\pr_1^\ast\theta\wedge\pr_2^\ast\theta')^{\otimes2}$은 invariant이므로 $P_2(X)\geq1$이다. 
:::

## Irrational ruled surface

Genus가 $1$ 이상인 curve $B$ 위의 ruled surface를 *irrational ruled surface*라 부른다. ([§Ruled surface와 Noether–Enriques 정리, ⁋정의 1](/ko/math/algebraic_surfaces/ruled_surfaces#def1){: data-lid="t6yb9" }) 이는 $X$와 $B\times\mathbb{P}^1$이 birational이라는 조건이므로 $X$에서 $B$로의 morphism은 정의에 들어 있지 않다. 다음 정리는 이 morphism이 항상 존재하고, 이것이 $X$의 Albanese fibration임을 보여준다. 

::: 정리 15
$X$를 genus $b\geq1$인 smooth projective curve $B$ 위의 ruled surface라 하자. 

1. Rational map $X\dashrightarrow B\times\mathbb{P}^1\rightarrow B$는 morphism $f:X\rightarrow B$이고, isomorphism $h:\alpha(X)\rightarrow B$가 존재하여 $f=h\circ\alpha$이다. 
2. $X'$이 genus가 $1$ 이상인 curve $B'$ 위의 ruled surface이고 $f':X'\rightarrow B'$을 1의 morphism이라 하자. 임의의 birational map $\varphi:X\dashrightarrow X'$에 대하여, isomorphism $\bar{\varphi}:B\rightarrow B'$이 존재하여 $f'\circ\varphi=\bar{\varphi}\circ f$이다. 
:::
::: 증명
1. [명제 4](#prop4){: data-lid="hotk1" }에 의하여 $X\dashrightarrow B\xrightarrow{\alpha_B}\Jac(B)$는 morphism이고, $\alpha_B$는 smooth curve $\alpha_B(B)$로의 isomorphism이므로 morphism $f:X\rightarrow B$를 얻는다. 주어진 birational map이 $B\times\mathbb{P}^1$의 open subset으로의 isomorphism이 되는 open subset $U\subseteq X$를 택하자. $X\setminus U$에 포함되는 curve는 유한개이므로, 일반적인 $p\in B$에 대하여 $f^{-1}(p)$의 모든 component는 $U$와 만난다. $f^{-1}(p)\cap U$는 $\{p\}\times\mathbb{P}^1$의 open subset과 isomorphic하므로, $f^{-1}(p)$는 irreducible이고 그 normalization은 $\mathbb{P}^1$이다. 

    [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="3qflv" }에 의하여 $q(X)=b$이고 $p_g(X)=0$이므로, [명제 9](#prop9){: data-lid="4fdgc" }에 의하여 $\alpha(X)$는 genus가 $b$인 smooth curve이다. $f_\ast\circ\alpha=\alpha_B\circ f$이므로 $h=\alpha_B^{-1}\circ f_\ast\vert_{\alpha(X)}$는 $f=h\circ\alpha$를 만족하는 전사 morphism이다. 일반적인 $p$에 대하여 $f^{-1}(p)=\alpha^{-1}(h^{-1}(p))$이고, [명제 4](#prop4){: data-lid="p8hdn" }에 의하여 $\alpha$는 이를 한 점으로 보낸다. $\alpha:X\rightarrow\alpha(X)$는 전사이므로 $h^{-1}(p)$는 한 점이다. 따라서 $h$의 degree는 $1$이고 $h$는 isomorphism이다. 

2. [명제 4](#prop4){: data-lid="8acq5" }의 셋째 결과의 isomorphism $\varphi_\ast:\operatorname{Alb}(X)\rightarrow\operatorname{Alb}(X')$은 $\varphi_\ast\circ\alpha_X=\alpha_{X'}\circ\varphi$를 만족하므로 $\alpha_X(X)$를 $\alpha_{X'}(X')$으로 보낸다. 1의 isomorphism들을 $h$, $h'$이라 하면 $\bar{\varphi}=h'\circ\varphi_\ast\circ h^{-1}$이 원하는 isomorphism이다. 
:::

Morphism $f:X\rightarrow B$의 어떤 fiber가 $\mathbb{P}^1$과 isomorphic하면, [§Ruled surface와 Noether–Enriques 정리, ⁋정리 3](/ko/math/algebraic_surfaces/ruled_surfaces#thm3){: data-lid="wbbsm" }에 의하여 $f$는 $B$의 open subset 위에서 $U\times\mathbb{P}^1$의 projection이다. 따라서 $g(B)\geq1$이면 $f$는 [정리 15](#thm15){: data-lid="lmsmu" }의 morphism이고, $X$의 Albanese fibration이다. 한편 $B=\mathbb{P}^1$이면 [정리 15](#thm15){: data-lid="0hen3" }의 두 결과에 해당하는 것이 모두 성립하지 않는다. $\operatorname{Alb}(\mathbb{P}^1\times\mathbb{P}^1)=0$이고, $\mathbb{P}^1\times\mathbb{P}^1$의 두 성분을 맞바꾸는 automorphism은 $\pr_1$의 fiber를 $\pr_2$의 fiber로 보낸다. 

[예시 14](#ex14){: data-lid="0gfoy" }에서 $b=1$인 $X$는 $P_2(X)\geq1$이므로 [§Ruled surface와 Noether–Enriques 정리, ⁋따름정리 8](/ko/math/algebraic_surfaces/ruled_surfaces#cor8){: data-lid="zhmsk" }에 의하여 어떤 curve 위의 ruled surface도 아니다. 즉 $p_g(X)=0$이고 $q(X)=1$이라는 것만으로는 $X$가 irrational ruled surface인지 결정되지 않는다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[GH]** P. Griffiths and J. Harris, *Principles of algebraic geometry*, Wiley, 1978.  
**[Voi]** C. Voisin, *Hodge theory and complex algebraic geometry I*, Cambridge University Press, 2002.  
