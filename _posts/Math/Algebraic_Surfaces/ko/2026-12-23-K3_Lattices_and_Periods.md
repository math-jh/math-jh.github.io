---
title: "K3 surface의 lattice와 period"
description: "K3 surface의 H²가 signature (3,19)의 even unimodular lattice임을 보이고, period domain과 local Torelli 정리를 다룬다. Global Torelli 정리와 period map의 surjectivity로부터 Picard number가 0부터 20까지 모두 나타남을 보이고, 이를 quartic, Kummer surface, elliptic K3 surface와 Fermat quartic에 적용한다."
excerpt: "K3 lattice와 period domain, Torelli 정리, quartic과 Kummer surface와 elliptic K3 surface의 lattice"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/k3_lattices_and_periods
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 15

published: false
---

곡선의 Jacobian은 $H^1$의 intersection form과 holomorphic 1-form들의 주기로 정의되며, Torelli 정리에 의하면 이로부터 곡선을 복원할 수 있다. ([\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋정리 16](/ko/math/moduli_of_curves/torelli_theorem#thm16){: data-lid="hg8bv" }) K3 surface에서는 $H^1$이 $0$이므로 그 역할을 $H^2$가 맡는다. $H^2$의 intersection form은 모든 K3 surface에서 같고, 상수배를 제외하고 하나뿐인 holomorphic 2-form이 그 안에서 놓이는 방향만이 surface마다 다르다. 이번 글에서는 이 lattice를 결정하고, 이 방향으로부터 K3 surface 위의 curve와 line bundle들을 어떻게 읽어내는지 살펴본다. 

이 과목의 다른 글과 달리 여기에서는 projective가 아닌 surface도 함께 다루어야 한다. 주기들의 공간에서 projective K3 surface에 해당하는 점들은 interior가 없는 subset을 이루기 때문이다. 그러므로 이 글에서 *complex surface*는 $2$차원 compact connected complex manifold이고, projective라는 가정은 필요할 때마다 적는다. Complex surface에서도 Serre duality가 성립하며, line bundle에 대한 Riemann–Roch 정리와 Noether formula도 Atiyah–Singer index 정리의 결과로 성립한다. 우리는 이들을 받아들이고 사용한다. 

## K3 surface의 cohomology

::: 정의 1
Complex surface $X$가 $K_X\cong\mathcal{O}_X$이고 $H^1(X,\mathcal{O}_X)=0$을 만족하면 $X$를 *K3 surface*라 부른다. 
:::

[\[대수다양체\] §K3 Surfaces, ⁋정의 1](/ko/math/algebraic_varieties/k3_surfaces#def1){: data-lid="oulzp" }에서는 projective인 경우만을 다루면서 $H^1(X,\mathcal{O}_X)=0$ 대신 $X$가 simply connected라고 가정하였다. 그곳에서 본 것과 같이 simply connected이면 $H^1(X,\mathcal{O}_X)=0$이고, 역은 [정리 17](#thm17){: data-lid="2mhrm" }에서 증명한다. 

K3 surface가 Kähler라는 것은 정의에서 곧바로 나오지 않는다. 우리는 모든 K3 surface가 Kähler metric을 갖는다는 Siu의 정리를 증명 없이 받아들인다. 물론 projective K3 surface에서는 이것이 자명하다. $X$ 위의 $0$이 아닌 holomorphic 2-form을 $\eta$로 적자. $K_X$가 trivial이므로 $\eta$는 어디에서도 $0$이 되지 않고, 상수배를 제외하고 유일하다. 

::: 명제 2
K3 surface $X$에 대하여 다음이 성립한다. 

1. $e(X)=24$, $b_1(X)=0$, $b_2(X)=22$이고, $h^{2,0}=h^{0,2}=1$, $h^{1,1}=20$이다. 
2. $H_1(X,\mathbb{Z})=0$이고, $H^2(X,\mathbb{Z})$는 rank $22$의 free $\mathbb{Z}$-module이다. 
:::
::: 증명
1. Serre duality에 의하여 $h^2(\mathcal{O}_X)=h^0(K_X)=1$이므로 $\rchi(\mathcal{O}_X)=2$이고, $K_X^2=0$이므로 Noether formula는 $e(X)=24$를 준다. $X$는 Kähler이므로 [\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="pmbnb" }에 의하여 $b_1(X)=2h^1(\mathcal{O}_X)=0$이고, Poincaré duality에 의하여 $b_3(X)=0$이다. 따라서 $b_2(X)=22$이고, $h^{2,0}=h^{0,2}=1$이므로 $h^{1,1}=20$이다. 
2. $H_1(X,\mathbb{Z})$는 finitely generated이고 rank가 $0$이므로 유한하다. 이것이 $0$이 아니면 어떤 $n\geq2$에 대하여 전사 homomorphism $\pi_1(X)\rightarrow H_1(X,\mathbb{Z})\rightarrow\mathbb{Z}/n$이 존재하고, 그 kernel에 대응하는 degree $n$의 connected covering space $X'\rightarrow X$를 얻는다. ([\[대수적 위상수학\] §피복공간, ⁋따름정리 12](/ko/math/algebraic_topology/covering_spaces#cor12){: data-lid="f6c8b" }) $X'$은 $K_{X'}\cong\mathcal{O}_{X'}$인 complex surface이고 $e(X')=24n$이므로 $\rchi(\mathcal{O}_{X'})=2n$이다. 그런데 $h^0(\mathcal{O}_{X'})=h^2(\mathcal{O}_{X'})=1$이므로 $\rchi(\mathcal{O}_{X'})\leq2$이고, 이는 모순이다. 따라서 $H_1(X,\mathbb{Z})=0$이고, [\[대수적 위상수학\] §코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="93f1w" }에 의하여 $H^2(X,\mathbb{Z})$는 torsion을 갖지 않는다. 
:::

둘째 결과에는 유한한 covering space만이 쓰였으므로, 이 논증은 $\pi_1(X)$가 nontrivial finite quotient를 갖지 않는다는 것까지만 말해준다. $\pi_1(X)=0$이라는 것은 이보다 강한 주장이다. $X$가 projective이면 이는 [§Kodaira dimension 0인 곡면, ⁋정리 3](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm3){: data-lid="h9boc" }에서 보였고, 일반적인 경우는 [정리 17](#thm17){: data-lid="ynjqd" }에서 $X$를 변형하여 이미 아는 K3 surface와 비교하여 보인다. 

## K3 lattice

Finitely generated free $\mathbb{Z}$-module $N$과 그 위의 $\mathbb{Z}$-값 symmetric bilinear form을 함께 *lattice*라 부른다. $x\cdot x$를 $x^2$으로 적고, 모든 $x\in N$에 대하여 $x^2$이 짝수이면 $N$을 *even*이라 한다. Basis에 대한 Gram matrix의 determinant의 절댓값을 $N$의 *discriminant* $\operatorname{disc}(N)$이라 하고, 이것이 $1$이면 $N$을 *unimodular*라 한다. $N$의 bilinear form에 정수 $k$를 곱한 것을 $N(k)$로, 특히 $N(-1)$을 $-N$으로 적는다. Bilinear form을 보존하는 isomorphism이 *isometry*이다. Submodule $N\subseteq N'$은 $N'/N$이 torsion을 갖지 않을 때 *primitive*라 한다. 

$N$이 unimodular lattice $\Lambda$의 primitive sublattice이고 $\operatorname{disc}(N)\neq0$이면 $\operatorname{disc}(N)=\operatorname{disc}(N^\perp)$이다. 실제로 $\Lambda\cong\Lambda^\ast\rightarrow N^\ast$는 전사이고 그 kernel은 $N^\perp$이므로 $\Lambda/(N\oplus N^\perp)\cong N^\ast/N$이며, 이 group의 order는 $\operatorname{disc}(N)$이다. $N$과 $N^\perp$의 역할을 바꾸어도 같은 결과를 얻는다. 

$U$를 $u^2=v^2=0$, $u\cdot v=1$인 basis $u,v$를 갖는 lattice, $E_8$을 rank $8$의 positive definite even unimodular lattice라 하자. $E_8$의 Gram matrix는 type $E_8$의 Cartan matrix이다. $H^2(X,\mathbb{Z})$의 signature는 다음의 Hodge index 정리로부터 얻는다. 이는 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 10](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop10){: data-lid="vu11n" }을 divisor의 class뿐만 아니라 모든 $(1,1)$-class에 대하여 확장한 것이다. 

::: 명제 3
$X$를 Kähler인 complex surface, $\omega$를 그 위의 Kähler form이라 하자. $H^2(X,\mathbb{R})$은 orthogonal decomposition

$$H^2(X,\mathbb{R})=\bigl(H^{2,0}(X)\oplus H^{0,2}(X)\bigr)_\mathbb{R}\oplus\mathbb{R}[\omega]\oplus P,\qquad P=\{\alpha\in H^{1,1}(X)\cap H^2(X,\mathbb{R})\mid\alpha\cdot[\omega]=0\}$$

을 갖고, intersection form은 앞의 두 성분에서 positive definite, $P$에서 negative definite이다. 특히 signature는 $(2h^{2,0}+1,h^{1,1}-1)$이다. 
:::
::: 증명
$(2,0)$-form이나 $(0,2)$-form과 $(1,1)$-form의 wedge product는 $0$이므로 첫째 성분은 나머지와 orthogonal이다. $0\neq\zeta\in H^{2,0}(X)$이면 $\zeta^2=0$이고, $\zeta=g\dd{z_1}\wedge\dd{z_2}$로 적으면 $\zeta\wedge\bar{\zeta}$는 표준적인 volume form의 $4\lvert g\rvert^2$배이므로 $(\zeta+\bar{\zeta})^2=2\int_X\zeta\wedge\bar{\zeta}>0$이다. 또 $[\omega]^2>0$이다. 

$\alpha\in P$의 harmonic representative를 다시 $\alpha$로 적으면 이는 real $(1,1)$-form이다. $\omega$를 곱하는 것은 harmonic form을 harmonic form으로 보내므로 ([\[복소기하학\] §Hodge 이론, ⁋정리 13](/ko/math/complex_geometry/hodge_theory#thm13){: data-lid="u7n2i" } 앞의 논의), $\alpha\wedge\omega$는 volume form의 상수배이고 그 적분은 $0$이다. 따라서 $\alpha\wedge\omega=0$이다. 한 점에서 $\omega=\frac{i}{2}\sum_j\dd{z_j}\wedge\dd{\bar{z}_j}$이도록 좌표를 택하고 $\alpha=\frac{i}{2}\sum_{j,k}a_{jk}\dd{z_j}\wedge\dd{\bar{z}_k}$라 하자. $(a_{jk})$는 Hermitian이고, 그 점에서의 volume form을 $\dd{V}$라 하면

$$\alpha\wedge\omega=(a_{11}+a_{22})\dd{V}=0,\qquad\alpha\wedge\alpha=2(a_{11}a_{22}-\lvert a_{12}\rvert^2)\dd{V}=-2(a_{11}^2+\lvert a_{12}\rvert^2)\dd{V}$$

이다. 따라서 $\alpha^2\leq0$이고, 등호는 $\alpha=0$일 때에만 성립한다. 
:::

::: 정리 4
K3 surface $X$의 intersection form을 준 $H^2(X,\mathbb{Z})$는 signature가 $(3,19)$인 even unimodular lattice이고, 

$$\Lambda=U^{\oplus3}\oplus(-E_8)^{\oplus2}$$

와 isometric하다. 
:::
::: 증명
[명제 2](#prop2){: data-lid="l82fu" }와 [명제 3](#prop3){: data-lid="resoy" }에 의하여 signature는 $(2\cdot1+1,20-1)=(3,19)$이다. $H_1(X,\mathbb{Z})=0$이므로 $H^2(X,\mathbb{Z})\cong\Hom(H_2(X,\mathbb{Z}),\mathbb{Z})$이고, [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="ekeke" }의 isomorphism $H^2(X,\mathbb{Z})\cong H_2(X,\mathbb{Z})$를 통해 이 pairing은 intersection form이 된다. 즉 이는 unimodular이다. 

$x\in H^2(X,\mathbb{Z})$라 하고, $c_1(L)=x$인 smooth complex line bundle $L$을 택하자. Zero section과 transversal하게 만나는 $L$의 section의 zero locus $\Sigma$는 $x$의 Poincaré dual을 나타내는 compact oriented surface이고, 그 normal bundle은 $L\vert_\Sigma$이다. 따라서 $x^2$은 $L\vert_\Sigma$의 Euler class의 $\Sigma$ 위에서의 값이다. 한편 $\det T_X\cong\mathcal{O}_X$이고, 실수 차원이 $2$인 $\Sigma$ 위의 complex rank $2$ vector bundle은 어디에서도 $0$이 되지 않는 section을 가지므로 $T_X\vert_\Sigma\cong\underline{\mathbb{C}}\oplus\det T_X\vert_\Sigma$는 smooth vector bundle로서 trivial이다. $T_X\vert_\Sigma\cong T_\Sigma\oplus L\vert_\Sigma$이고 두 성분은 orientable이므로, [\[대수적 위상수학\] §슈티펠-휘트니 특성류, ⁋정의 5](/ko/math/algebraic_topology/stiefel_whitney_classes#def5){: data-lid="v0a37" }로부터 $w_2(T_\Sigma)+w_2(L\vert_\Sigma)=0$이다. $w_2$는 Euler class의 mod $2$ reduction이므로 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 4](/ko/math/algebraic_topology/characteristic_classes#prop4){: data-lid="9pgpr" }) $x^2\equiv e(\Sigma)\pmod2$이고, orientable surface의 Euler number는 짝수이므로 $x^2$은 짝수이다. 

$\Lambda$도 signature $(3,19)$의 even unimodular lattice이다. Positive definite도 negative definite도 아닌 even unimodular lattice는 그 signature에 의하여 isometry를 제외하고 결정되므로, 이 둘은 isometric하다. 
:::

마지막에 쓴 분류는 정수론의 결과로서 증명 없이 받아들인 것이다. 둘째 문단의 계산은 compact oriented $4$-manifold $M$에서 성립하는 Wu의 공식 $x^2\equiv w_2(M)\cdot x\pmod2$의 증명과 같고, K3 surface가 even이라는 것은 $w_2(X)$가 $c_1(X)=0$의 mod $2$ reduction이라는 것을 반영한다. 그러므로 complex surface의 $H^2$이 even인 것은 일반적인 현상이 아니며, 가령 $\mathbb{P}^2$에서는 직선의 class의 제곱이 $1$이다. 

## Néron–Severi lattice와 Kähler cone

$\operatorname{NS}(X)$를 $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$의 image라 하자. $H^1(X,\mathcal{O}_X)=0$이므로 $\Pic(X)\cong\operatorname{NS}(X)$이고, 우리는 line bundle과 그 class를 구별하지 않는다. [\[복소기하학\] §Kodaira 매장정리, ⁋따름정리 11](/ko/math/complex_geometry/kodaira_embedding_theorem#cor11){: data-lid="4if3f" }의 증명에서 본 Lefschetz의 $(1,1)$-류 정리에 의하여 $\operatorname{NS}(X)=H^2(X,\mathbb{Z})\cap H^{1,1}(X)$이다. $H^2(X,\mathbb{Z})$의 원소는 real class이므로, 이는

$$\operatorname{NS}(X)=\{x\in H^2(X,\mathbb{Z})\mid x\cdot\eta=0\}\tag{1}$$

과 같다. $\rho(X)=\rank\operatorname{NS}(X)$를 *Picard number*라 부른다. $\operatorname{NS}(X)\otimes\mathbb{R}\subseteq H^{1,1}(X,\mathbb{R})$이므로 $\rho(X)\leq20$이다. $X$가 projective이면 $\operatorname{NS}(X)=\Num(X)$이지만, 일반적으로는 intersection form이 $\operatorname{NS}(X)$에서 degenerate일 수 있다. 

$\mathcal{L}\in\Pic(X)$의 class를 $x$라 하면 $\rchi(\mathcal{L})=2+x^2/2$이고 $h^2(\mathcal{L})=h^0(\mathcal{L}^\vee)$이다. 따라서

$$x\in\operatorname{NS}(X),\quad x^2\geq-2\qquad\implies\qquad\text{$x$ 또는 $-x$는 effective}\tag{2}$$

이다. 또 irreducible curve $C\subset X$에 대하여 $-C^2/2=\rchi(\mathcal{O}_X)-\rchi(\mathcal{O}_X(-C))=\rchi(\mathcal{O}_C)=1-h^1(\mathcal{O}_C)$이므로, $C^2\geq0$이거나 $C$는 $C\cong\mathbb{P}^1$이고 $C^2=-2$인 $(-2)$-curve이다. Kähler class는 $0$이 아닌 effective divisor와 양수로 만난다. 

[명제 3](#prop3){: data-lid="8nxyj" }에 의하여 $H^{1,1}(X,\mathbb{R})=H^{1,1}(X)\cap H^2(X,\mathbb{R})$의 signature는 $(1,19)$이므로, $y^2>0$인 $y\in H^{1,1}(X,\mathbb{R})$들의 집합은 두 개의 component를 갖는다. 그 가운데 Kähler class를 포함하는 것을 $\mathcal{C}_X$라 하자. Kähler class들의 집합은 convex이므로 모두 $\mathcal{C}_X$에 속한다. 이 집합을 *Kähler cone*이라 부르고 $\mathcal{K}_X$로 적는다. 

::: 정리 5
K3 surface $X$의 Kähler cone은

$$\mathcal{K}_X=\{y\in\mathcal{C}_X\mid\text{모든 $(-2)$-curve $C\subset X$에 대하여 $y\cdot C>0$}\}$$

이다. 
:::

좌변이 우변에 포함되는 것은 위에서 보았다. 반대 방향은 Buchdahl과 Lamari가 증명한 Kähler surface의 Kähler cone에 대한 정리의 특수한 경우이고, 우리는 이를 증명 없이 받아들인다. $X$가 projective일 때 $\operatorname{NS}(X)\otimes\mathbb{R}$에서 같은 주장은 Nakai–Moishezon 판정법에서 나온다. ([\[대수다양체\] §K3 Surfaces, ⁋명제 8](/ko/math/algebraic_varieties/k3_surfaces#prop8){: data-lid="dgbvx" }) 

$\Delta_X=\{\delta\in\operatorname{NS}(X)\mid\delta^2=-2\}$라 하고, $\delta\in\Delta_X$에 대하여 $s_\delta(x)=x+(x\cdot\delta)\delta$를 $\delta$에 대한 reflection이라 하자. 이는 $H^2(X,\mathbb{Z})$의 isometry이고, $\delta\cdot\eta=0$이므로 $\eta$를 고정하며 $\operatorname{NS}(X)$를 보존한다. $\delta^2<0$이므로 $s_\delta$가 고정하는 hyperplane $\delta^\perp$는 $\mathcal{C}_X$와 만나고, 따라서 $s_\delta$는 $\mathcal{C}_X$도 보존한다. 이들이 생성하는 group을 $W_X$라 하자. $\mathcal{C}_X$에서 모든 $\delta^\perp$, $\delta\in\Delta_X$를 제외한 것의 connected component를 $\mathcal{C}_X$의 *chamber*라 부른다. 

::: 명제 6
$X$를 K3 surface라 하자. $\delta^\perp$들은 $\mathcal{C}_X$에서 locally finite이고, $\mathcal{K}_X$는 하나의 chamber이며, $W_X$는 chamber들 위에 transitive하게 작용한다. 
:::
::: 증명
$y\in\mathcal{C}_X$에 대하여 $q_y(z)=2(y\cdot z)^2/y^2-z^2$은 $H^{1,1}(X,\mathbb{R})$ 위의 positive definite quadratic form이고 $y$에 연속적으로 의존한다. $\delta\in y^\perp$이면 $q_y(\delta)=2$이므로, $\mathcal{C}_X$의 compact subset과 만나는 $\delta^\perp$는 유한개이다. 

식 (2)에 의하여 $\delta\in\Delta_X$ 또는 $-\delta$는 effective이므로 $\mathcal{K}_X$는 $\delta^\perp$와 만나지 않고, convex이므로 한 chamber에 포함된다. $y$가 이 chamber의 원소이면 $(-2)$-curve $C$에 대하여 $y\cdot C$의 부호는 Kähler class와 $C$의 intersection number의 부호와 같으므로 양수이고, [정리 5](#thm5){: data-lid="6j7xy" }에 의하여 $y\in\mathcal{K}_X$이다. 

두 chamber에서 각각 점 $y,y'$을 택하자. $y'$을 조금 움직이면, $y$와 $y'$을 잇는 선분은 유한개의 hyperplane과 만나고 한 번에 하나씩만 지난다고 할 수 있다. 이 선분이 $\delta^\perp$를 지날 때 그 전후의 두 chamber는 $s_\delta$에 의하여 서로 옮겨진다. 따라서 $y$의 chamber와 $y'$의 chamber는 $W_X$의 원소에 의하여 옮겨진다. 
:::

이로부터 K3 surface가 projective인지를 $\operatorname{NS}(X)$만으로 판정할 수 있다. 

::: 정리 7
K3 surface $X$에 대하여 다음이 동치이다. 

1. $X$는 projective이다. 
2. $x^2>0$인 $x\in\operatorname{NS}(X)$가 존재한다. 
3. $\operatorname{NS}(X)$의 signature는 $(1,\rho(X)-1)$이다. 

특히 $\rho(X)=20$이면 $X$는 projective이다. 
:::
::: 증명
$X$가 projective이면 ample class가 2의 조건을 만족한다. $H^{1,1}(X,\mathbb{R})$의 signature가 $(1,19)$이므로 2와 3은 동치이고, $\rho(X)=20$이면 $\operatorname{NS}(X)\otimes\mathbb{R}=H^{1,1}(X,\mathbb{R})$이므로 3이 성립한다. 

2를 가정하자. $x$를 $-x$로 바꾸어 $x\in\mathcal{C}_X$라 할 수 있다. $\delta\in\Delta_X$에 대하여 $\delta^\perp$는 $\delta\in\operatorname{NS}(X)$ 자신을 포함하지 않으므로 $\operatorname{NS}(X)\otimes\mathbb{R}$의 진부분공간이고, [명제 6](#prop6){: data-lid="ixs83" }에 의하여 $\delta^\perp$들은 locally finite이다. 따라서 $x$에 가까운 $\operatorname{NS}(X)\otimes\mathbb{Q}$의 원소 가운데 어느 $\delta^\perp$에도 속하지 않는 것이 있고, 그 양의 배수 $y\in\operatorname{NS}(X)\cap\mathcal{C}_X$를 택하자. 다시 [명제 6](#prop6){: data-lid="a9z0h" }에 의하여 $w(y)\in\mathcal{K}_X$인 $w\in W_X$가 존재한다. $W_X$는 $\operatorname{NS}(X)$를 보존하므로 $w(y)$는 integral Kähler class이고, [\[복소기하학\] §Kodaira 매장정리, ⁋따름정리 11](/ko/math/complex_geometry/kodaira_embedding_theorem#cor11){: data-lid="0ikkg" }에 의하여 $X$는 projective이다. 
:::

따라서 projective가 아닌 K3 surface의 $\operatorname{NS}(X)$는 negative definite이거나, negative semidefinite이고 rank $1$의 radical을 갖는다. 

## Period domain과 local Torelli 정리

[정리 4](#thm4){: data-lid="taorf" }의 $\Lambda$를 고정하자. 식 (1)에 의하여 $\operatorname{NS}(X)$는 $H^2(X,\mathbb{Z})$와 그 안에서의 $\eta$의 위치로 결정된다. $\eta\wedge\eta=0$이고 $\int_X\eta\wedge\bar{\eta}>0$이므로, 이 위치는 다음 공간의 점이다. 

::: 정의 8
K3 surface $X$와 isometry $\mu:H^2(X,\mathbb{Z})\rightarrow\Lambda$의 쌍 $(X,\mu)$를 *marked K3 surface*라 부르고, $\mu$를 *marking*이라 한다. Isomorphism $f:X\rightarrow X'$이 $\mu\circ f^\ast=\mu'$을 만족하면 $f$를 $(X,\mu)$에서 $(X',\mu')$으로의 isomorphism이라 한다. $\Lambda_\mathbb{C}=\Lambda\otimes\mathbb{C}$라 할 때

$$\Omega=\{[w]\in\mathbb{P}(\Lambda_\mathbb{C})\mid w\cdot w=0,\quad w\cdot\bar{w}>0\}$$

을 *period domain*이라 부르고, $[\mu(\eta)]\in\Omega$를 $(X,\mu)$의 *period point*라 한다. 
:::

$\mu$를 $\mathbb{C}$-linear하게 확장한 것도 $\mu$로 적었다. $\Omega$의 점은 다음과 같이 real vector space $\Lambda_\mathbb{R}=\Lambda\otimes\mathbb{R}$의 부분공간으로도 볼 수 있다. 

::: 명제 9
1. $[w]\mapsto\langle\operatorname{Re}w,\operatorname{Im}w\rangle$은 $\Omega$와 $\Lambda_\mathbb{R}$의 oriented positive definite $2$-plane들의 집합 사이의 일대일대응이다. 
2. $\Omega$는 connected이고 $20$차원의 complex manifold이며, $T_{[w]}\Omega=\Hom(\mathbb{C}w,w^\perp/\mathbb{C}w)$이다. 
3. $x\in\Lambda$, $x^2>0$에 대하여 $\Omega_x=\{[w]\in\Omega\mid w\cdot x=0\}$은 $19$차원이고 두 개의 connected component를 갖는다. 
:::
::: 증명
1. $w=a+ib$라 하면 $w\cdot w=0$은 $a^2=b^2$, $a\cdot b=0$과 같고, 이 때 $w\cdot\bar{w}=a^2+b^2=2a^2$이다. $w$에 $re^{i\theta}$를 곱하는 것은 $a,b$에 양수를 곱하고 회전하는 것이므로 plane과 그 orientation을 바꾸지 않는다. 거꾸로 oriented positive definite $2$-plane의 길이가 같고 서로 orthogonal인 oriented basis는 이러한 조작을 제외하고 유일하다. 
2. $\Omega$는 $\mathbb{P}(\Lambda_\mathbb{C})\cong\mathbb{P}^{21}$의 smooth quadric의 open subset이므로 $20$차원이고, tangent space는 $w\cdot w=0$을 미분하여 얻는다. $\Lambda_\mathbb{R}=V_+\oplus V_-$를 $3$차원 positive definite subspace $V_+$와 그 orthogonal complement로의 분해라 하자. Positive definite $2$-plane은 $V_-$와 $0$에서만 만나므로, 어떤 $2$-plane $P_0\subseteq V_+$에서 $V_-$로의 linear map $h$의 graph이다. $t\in[0,1]$에 대하여 $th$의 graph도 positive definite이므로, $\Omega$는 $V_+$의 oriented $2$-plane들의 공간 $S^2$으로 deformation retract한다. 
3. $x^\perp\otimes\mathbb{R}$의 signature는 $(2,19)$이다. 위의 논증을 여기에 적용하면 $V_+$는 $2$차원이고, $\Omega_x$는 $V_+$의 두 orientation으로 이루어진 두 점으로 deformation retract한다. 
:::

$X$의 복소구조를 조금 변형하면 period point도 움직인다. 이 대응이 local하게 일대일이라는 것이 local Torelli 정리이다. 변형들의 공간의 존재에 대해서는 Kodaira–Spencer 이론의 다음 결과를 받아들인다. Compact complex manifold $X$가 $H^0(X,T_X)=H^2(X,T_X)=0$을 만족하면, $0\in S\subset H^1(X,T_X)$인 ball $S$ 위의 proper holomorphic submersion $f:\mathcal{X}\rightarrow S$와 isomorphism $\mathcal{X}_0\cong X$가 존재하여, $0$에서의 Kodaira–Spencer map $T_0S\rightarrow H^1(X,T_X)$는 isomorphism이고 $0$에 충분히 가까운 각 $s\in S$에서 $\mathcal{X}_s$의 임의의 작은 변형은 $f$의 유일한 pullback이다. 이 $f$를 $X$의 *universal deformation*이라 하자. 

K3 surface에서는 $\eta$에 의한 contraction이 isomorphism $T_X\cong\Omega_X^1$을 주므로 $h^i(X,T_X)=h^{1,i}(X)$이고, [명제 2](#prop2){: data-lid="v8irz" }에 의하여 이 값은 $i=0,1,2$일 때 각각 $0,20,0$이다. 따라서 K3 surface는 $20$차원의 universal deformation을 갖는다. $K_X$가 trivial인 고차원의 compact Kähler manifold에서는 $H^2(X,T_X)$가 $0$이 아닐 수 있고, 그럼에도 변형들의 공간이 smooth라는 것이 Bogomolov–Tian–Todorov 정리이다. K3 surface에서는 이 정리가 필요하지 않다. 

$0$에 가까운 $s$에 대하여 $\mathcal{X}_s$는 K3 surface이다. 실제로 $f$는 proper submersion이므로 Ehresmann의 정리에 의하여 $\mathcal{X}_s$는 $X$와 diffeomorphic하고, 이 diffeomorphism은 $c_1$을 보존하므로 $c_1(K_{\mathcal{X}_s})=0$이다. Semicontinuity에 의하여 $h^1(\mathcal{O}_{\mathcal{X}_s})=0$이고 $\rchi(\mathcal{O}_{\mathcal{X}_s})=2$이므로 $h^0(K_{\mathcal{X}_s})=1$이다. $H^1(\mathcal{O}_{\mathcal{X}_s})=0$이므로 $c_1:\Pic(\mathcal{X}_s)\rightarrow H^2(\mathcal{X}_s,\mathbb{Z})$는 단사이고, $K_{\mathcal{X}_s}$는 trivial이다. $S$는 contractible이므로 $X$의 marking $\mu$는 모든 $\mathcal{X}_s$의 marking $\mu_s$로 연장된다. $\mathcal{X}_s$ 위의 holomorphic 2-form을 $\eta_s$라 할 때, map

$$\mathcal{P}:S\rightarrow\Omega;\qquad s\mapsto[\mu_s(\eta_s)]$$

을 이 family의 *period map*이라 부른다. 

::: 정리 10 (Local Torelli)
$X$를 K3 surface, $f:\mathcal{X}\rightarrow S$를 그 universal deformation이라 하자. 필요하면 $S$를 줄였을 때 $\mathcal{P}$는 $S$에서 $\Omega$의 open subset으로의 biholomorphism이다. $0$에서의 미분은 contraction이 주는 map

$$H^1(X,T_X)\rightarrow\Hom\bigl(H^{2,0}(X),H^{1,1}(X)\bigr);\qquad\xi\mapsto(\eta\mapsto\xi\mathbin{\lrcorner}\eta)$$

이다. 
:::
::: 증명
Ehresmann의 정리로부터 $F_0=\id$이고 $s$에 smooth하게 의존하는 diffeomorphism $F_s:X\rightarrow\mathcal{X}_s$를 택하고, $H^2(\mathcal{X}_s)$와 $H^2(X)$를 $F_s^\ast$로 동일시하자. $\mathcal{X}_s$의 복소구조를 $F_s$로 $X$에 옮기면, $X$의 local coordinate $z_1,z_2$에 대하여 그 $(1,0)$-form들은 $0$에 가까운 $s$에서

$$\dd{z_1}+\nu_s^1,\quad\dd{z_2}+\nu_s^2,\qquad\nu_s^i=\sum_j\nu_{s,j}^i\dd{\bar{z}_j}$$

로 생성된다. 이들은 $X$ 전체에서 정의된 $\nu_s=\sum_i\nu_s^i\otimes\partial/\partial z_i\in\Omega^{0,1}(X,T_X)$를 정의하고, $\nu_0=0$이다. $T_0S$의 벡터의 방향으로 미분한 것을 점으로 나타내면, 복소구조가 integrable하다는 것으로부터 $\bar{\partial}\dot{\nu}=0$이고, $[\dot{\nu}]\in H^1(X,T_X)$는 이 벡터의 Kodaira–Spencer class이다. 

$h^0(K_{\mathcal{X}_s})=1$로 일정하므로 $\eta_0=\eta$이고 $s$에 smooth하게 의존하도록 $\eta_s$를 택할 수 있다. $F_s^\ast\eta_s=g_s(\dd{z_1}+\nu_s^1)\wedge(\dd{z_2}+\nu_s^2)$이므로, $s=0$에서 미분하면

$$\beta=\dot{g}\dd{z_1}\wedge\dd{z_2}+g_0\bigl(\dot{\nu}^1\wedge\dd{z_2}+\dd{z_1}\wedge\dot{\nu}^2\bigr)\tag{3}$$

이다. $\beta$는 closed form들을 미분한 것이므로 closed이고, 그 $(1,1)$-성분은 $\eta$의 $\dd{z_i}$를 하나씩 $\dot{\nu}^i$로 바꾸어 더한 $\dot{\nu}\mathbin{\lrcorner}\eta$이며 $(0,2)$-성분은 $0$이다. $\beta$의 harmonic representative를 $\beta_h$라 하고 $\beta=\beta_h+\dd{\gamma}$로 적자. $(0,2)$-성분을 비교하면 $\beta_h^{0,2}=-\bar{\partial}\gamma^{0,1}$이고, harmonic이면서 $\bar{\partial}$-exact인 form은 $0$이므로 $\beta_h^{0,2}=0$, $\bar{\partial}\gamma^{0,1}=0$이다. $H^1(X,\mathcal{O}_X)=0$이므로 $\gamma^{0,1}=\bar{\partial}k$인 함수 $k$가 존재하고, $(1,1)$-성분을 비교하면

$$\dot{\nu}\mathbin{\lrcorner}\eta=\beta_h^{1,1}+\partial\bar{\partial}k+\bar{\partial}\gamma^{1,0}=\beta_h^{1,1}+\bar{\partial}(\gamma^{1,0}-\partial k)$$

이다. 즉 $[\beta]$의 $H^{2,0}(X)$을 법으로 한 class는 $[\dot{\nu}]\mathbin{\lrcorner}\eta\in H^1(X,\Omega_X^1)=H^{1,1}(X)$이다. $\eta^\perp=H^{2,0}(X)\oplus H^{1,1}(X)$이므로 [명제 9](#prop9){: data-lid="yvjie" }에 의하여 $T_{\mathcal{P}(0)}\Omega=\Hom(H^{2,0}(X),H^{1,1}(X))$이고, 이것이 $\mathcal{P}$의 미분에 대한 주장이다. 

같은 계산은 $0$에 가까운 모든 $s\in S$에서 성립한다. Kodaira–Spencer map과 contraction은 $\mathbb{C}$-linear이므로 $\mathcal{P}$의 미분도 모든 점에서 $\mathbb{C}$-linear이고, 따라서 $\mathcal{P}$는 holomorphic이다. $T_X\cong\Omega_X^1$이므로 contraction $H^1(X,T_X)\rightarrow H^1(X,\Omega_X^1)$은 isomorphism이고, $T_0S\rightarrow H^1(X,T_X)$도 그러하다. 그러므로 $\mathcal{P}$의 $0$에서의 미분은 isomorphism이다. 
:::

이는 곡선의 period map에 대한 [\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋정리 19](/ko/math/moduli_of_curves/torelli_theorem#thm19){: data-lid="xr994" }에 해당한다. 곡선에서는 target의 차원 $g(g+1)/2$이 일반적으로 $3g-3$보다 크지만, 여기에서는 양쪽의 차원이 같아 $\Omega$의 open subset이 그대로 변형들의 공간이 된다. 

Marked K3 surface들의 isomorphism class의 집합을 $\mathcal{M}_\Lambda$라 하자. $S$의 서로 다른 점은 period point가 다르므로 $S\rightarrow\mathcal{M}_\Lambda$는 단사이고, universal deformation의 성질에 의하여 이들은 $\mathcal{M}_\Lambda$의 holomorphic chart를 이룬다. 이렇게 하여 $\mathcal{M}_\Lambda$는 $20$차원의 complex manifold가 되고, period map $\mathcal{P}:\mathcal{M}_\Lambda\rightarrow\Omega$는 local isomorphism이다. 다만 뒤에서 볼 것과 같이 $\mathcal{M}_\Lambda$는 Hausdorff가 아니다. 

## Global Torelli 정리와 surjectivity

K3 surface $X,X'$에 대하여 isometry $\psi:H^2(X',\mathbb{Z})\rightarrow H^2(X,\mathbb{Z})$가 $\psi(H^{2,0}(X'))=H^{2,0}(X)$를 만족하면 이를 *Hodge isometry*라 한다. Isomorphism $f:X\rightarrow X'$에 대하여 $f^\ast$는 Hodge isometry이고 Kähler class를 Kähler class로 보낸다. 

::: 정리 11 (Global Torelli)
$X,X'$이 K3 surface이고 Hodge isometry $\psi:H^2(X',\mathbb{Z})\rightarrow H^2(X,\mathbb{Z})$가 어떤 Kähler class를 Kähler class로 보낸다고 하자. 그럼 $f^\ast=\psi$인 isomorphism $f:X\rightarrow X'$이 유일하게 존재한다. 
:::

이 정리는 projective인 경우에 Pjateckiĭ-Šapiro와 Šafarevič가, 일반적인 경우에 Burns와 Rapoport가 증명한 것이고, 우리는 이를 증명 없이 받아들인다. $X$와 $X'$이 projective이면 ample class가 Kähler class이므로, $\psi$가 어떤 ample class를 ample class로 보낸다는 것을 확인하면 충분하다. $X=X'$이고 $\psi=\id$인 경우의 유일성은 $H^2(X,\mathbb{Z})$에 자명하게 작용하는 automorphism이 $\id_X$뿐이라는 것이다. Kähler class에 대한 조건을 빼면 isomorphism $f$를 $\psi$로부터 직접 얻을 수는 없지만, isomorphism의 존재는 여전히 성립한다. 

::: 따름정리 12
두 K3 surface $X,X'$이 isomorphic한 것은 Hodge isometry $H^2(X',\mathbb{Z})\cong H^2(X,\mathbb{Z})$가 존재하는 것과 동치이다. 더 정확히, 임의의 Hodge isometry $\psi$에 대하여 $f^\ast=\pm w\circ\psi$인 $w\in W_X$와 부호, isomorphism $f:X\rightarrow X'$이 존재한다. 
:::
::: 증명
$\psi$는 $H^{1,1}(X',\mathbb{R})$을 $H^{1,1}(X,\mathbb{R})$로 보내므로, 필요하면 $\psi$를 $-\psi$로 바꾸어 $\psi(\mathcal{C}_{X'})=\mathcal{C}_X$라 할 수 있다. 식 (1)에 의하여 $\psi(\operatorname{NS}(X'))=\operatorname{NS}(X)$이고, 따라서 $\psi(\Delta_{X'})=\Delta_X$이며 $\psi$는 $\mathcal{C}_{X'}$의 chamber를 $\mathcal{C}_X$의 chamber로 보낸다. [명제 6](#prop6){: data-lid="qoyyx" }에 의하여 $w(\psi(\mathcal{K}_{X'}))=\mathcal{K}_X$인 $w\in W_X$가 존재한다. $w$는 $\eta$를 고정하므로 $w\circ\psi$는 Hodge isometry이고, 여기에 [정리 11](#thm11){: data-lid="dlrbr" }을 적용하면 된다. 
:::

::: 정리 13 (Period map의 surjectivity)
$\Omega$의 모든 점은 어떤 marked K3 surface의 period point이다. 
:::

이 정리도 증명 없이 받아들인다. Projective인 경우는 Kulikov와 Persson, Pinkham의 degeneration에 대한 결과에서 얻어졌고, 일반적인 경우는 여기에 Ricci-flat Kähler metric의 존재를 더하여 Todorov가 증명하였다. 이후 Looijenga와 Siu는 projective인 경우의 결과를 거치지 않는 더 간단한 증명을 주었다. [정리 11](#thm11){: data-lid="lrumv" }과 합하면 한 점의 $\mathcal{P}$에 의한 inverse image를 정확히 적을 수 있다. 

::: 따름정리 14
$[w]\in\Omega$라 하고, $y\in\Lambda_\mathbb{R}$이 $y\cdot w=0$, $y^2>0$을 만족하며 $\delta\cdot w=0$, $\delta^2=-2$인 모든 $\delta\in\Lambda$에 대하여 $y\cdot\delta\neq0$이라 하자. 그럼 period point가 $[w]$이고 $\mu^{-1}(y)$가 Kähler class인 marked K3 surface $(X,\mu)$가 isomorphism을 제외하고 유일하게 존재한다. 
:::
::: 증명
[정리 13](#thm13){: data-lid="z6m9p" }에 의하여 period point가 $[w]$인 $(X,\mu)$가 존재한다. $y'=\mu^{-1}(y)$는 $y'\cdot\eta=0$을 만족하는 real class이므로 $H^{1,1}(X,\mathbb{R})$에 속한다. 필요하면 $\mu$를 $-\mu$로 바꾸어 $y'\in\mathcal{C}_X$라 하자. 가정에 의하여 $y'$은 어떤 chamber에 속하므로 $w'(y')\in\mathcal{K}_X$인 $w'\in W_X$가 존재하고, $w'$이 $\eta$를 고정하므로 $\mu\circ w'^{-1}$은 원하는 marking이다. 유일성은 두 marked K3 surface $(X,\mu)$, $(X',\mu')$에 대하여 $\mu^{-1}\circ\mu'$에 [정리 11](#thm11){: data-lid="p5yvs" }을 적용하여 얻는다. 
:::

즉 $\mathcal{P}^{-1}([w])$의 점들은 $y\cdot w=0$, $y^2>0$인 $y\in\Lambda_\mathbb{R}$들의 집합의 두 component의 모든 chamber들과 일대일로 대응한다. 이 점들에 해당하는 K3 surface는 [따름정리 12](#cor12){: data-lid="98y7z" }에 의하여 모두 서로 isomorphic하고 marking만이 다르다. $[w]$에 orthogonal인 $\delta\in\Lambda$, $\delta^2=-2$가 있다고 하고, 같은 component에 속하며 $\delta^\perp$를 사이에 둔 두 chamber에 해당하는 $\mathcal{M}_\Lambda$의 서로 다른 두 점 $p_1,p_2$를 생각하자. $[w]$에 가까운 $[w']\in\Omega$가 이러한 $\delta$를 갖지 않으면 $\mathcal{P}^{-1}([w'])$은 두 component에 해당하는 두 점뿐이므로, $p_1$의 근방과 $p_2$의 근방은 모두 이 가운데 $p_1,p_2$와 같은 component에 해당하는 점을 포함한다. Baire category 정리에 의하여 이러한 $[w']$은 $[w]$에 얼마든지 가깝게 택할 수 있으므로 $\mathcal{M}_\Lambda$는 Hausdorff가 아니다. 

이제 Picard number가 취하는 값을 모두 알 수 있다. 

::: 정리 15
$N\subseteq\Lambda$가 primitive sublattice이고, 그 signature가 $(1,\rho-1)$이거나 $N$이 rank $\rho\leq19$의 negative definite lattice라 하자. 그럼 $\mu(\operatorname{NS}(X))=N$인 marked K3 surface $(X,\mu)$가 존재한다. 특히 Picard number가 $\rho$인 K3 surface는 $0\leq\rho\leq20$일 때에만, 그리고 이 모든 경우에 존재한다. 이 가운데 projective인 것은 $1\leq\rho\leq20$일 때, projective가 아닌 것은 $0\leq\rho\leq19$일 때 존재한다. 
:::
::: 증명
$N^\perp$를 $\Lambda$에서의 orthogonal complement, $M=N^\perp\otimes\mathbb{R}$이라 하면 $M$은 nondegenerate이고 그 signature는 $(2,20-\rho)$이거나 $(3,19-\rho)$이다. [정리 13](#thm13){: data-lid="7tvn1" }과 식 (1)에 의하여, $w^\perp\cap\Lambda=N$이고 $w\in M\otimes\mathbb{C}$인 $[w]\in\Omega$를 찾으면 충분하다. 

$\dim M=2$이면 $M$은 positive definite이다. $M$에 해당하는 $[w]$를 택하면 $w^\perp\cap\Lambda=M^\perp\cap\Lambda=N$이다. $\dim M\geq3$이면 $\Omega_M=\Omega\cap\mathbb{P}(M\otimes\mathbb{C})$은 $\mathbb{P}(M\otimes\mathbb{C})$의 smooth connected quadric의 nonempty open subset이고, 따라서 그 nonempty open subset은 어떤 hyperplane에도 포함되지 않는다. $x\in\Lambda\setminus N$이면 $x\notin M^\perp$이므로 $\{[w]\in\Omega_M\mid w\cdot x=0\}$은 interior가 없는 closed subset이다. 이러한 $x$는 countable개이므로 Baire category 정리에 의하여 이들을 모두 피하는 $[w]$가 존재한다. 

$\Lambda$의 세 $U$의 basis를 $u_i,v_i$라 하고, $(-E_8)^{\oplus2}\otimes\mathbb{Q}$의 orthogonal basis를 이루는 lattice의 원소 $16$개와 $u_i-v_i$, $i=1,2,3$을 모으자. 이들은 제곱이 음수이고 서로 orthogonal인 $19$개의 원소이며 모두 $u_1+v_1$과 orthogonal이다. 이들 가운데 $\rho$개, 또는 $u_1+v_1$과 이들 가운데 $\rho-1$개가 생성하는 $\Lambda\otimes\mathbb{Q}$의 부분공간과 $\Lambda$의 교집합을 $N$으로 택하면, [정리 7](#thm7){: data-lid="fqp2s" }에 의하여 각각 projective가 아닌 것과 projective인 것을 얻는다. $\rho=20$이면 언제나 projective이다. 
:::

[정리 7](#thm7){: data-lid="dhufl" }에 의하여 projective K3 surface의 period point들의 집합은 $x^2>0$인 $x\in\Lambda$들에 대한 $\Omega_x$의 합집합이다. 각각의 $\Omega_x$는 $\Omega$의 $19$차원 closed submanifold이고 이러한 $x$는 countable개이므로, projective K3 surface는 $20$차원의 family 안에서 countable개의 $19$차원 family들을 이루고 이들의 합집합은 interior를 갖지 않는다. 

## Quartic surface

Smooth quartic surface $X\subset\mathbb{P}^3$은 K3 surface이다. ([\[대수다양체\] §K3 Surfaces, ⁋예시 2](/ko/math/algebraic_varieties/k3_surfaces#ex2){: data-lid="teukl" }) Hyperplane class $h$는 $h^2=4$를 만족한다. $h=kx$이면 $x^2=4/k^2$이 짝수이므로 $k=\pm1$이고, 따라서 $h$는 primitive이다. 거꾸로 $\operatorname{NS}(X)$가 $h$만으로 생성되면 $X$는 quartic이다. 

::: 명제 16
$X$가 K3 surface이고 $\operatorname{NS}(X)=\mathbb{Z}h$, $h^2=4$라 하자. 그럼 $X$는 projective이고, 필요하면 $h$를 $-h$로 바꾸었을 때 $\lvert h\rvert$는 $X$에서 smooth quartic surface $Y\subset\mathbb{P}^3$으로의 isomorphism을 정의한다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="b9caz" }에 의하여 $X$는 projective이고, $h$와 $-h$ 가운데 하나는 ample이므로 이를 $h$라 하자. $0$이 아닌 effective divisor의 class는 $h$의 양의 정수배이므로 $\lvert h\rvert$의 원소는 모두 integral curve이다. [\[대수다양체\] §고다이라 소멸정리, ⁋명제 1](/ko/math/algebraic_varieties/kodaira_vanishing#prop1){: data-lid="to592" }에 의하여 $n\geq1$일 때

$$h^0(X,nh)=\rchi(\mathcal{O}_X(nh))=2+2n^2\tag{4}$$

이고, 특히 $h^0(X,h)=4$이다. 

$\lvert h\rvert$가 base point $p$를 갖는다고 하자. $C\in\lvert h\rvert$를 택하면 $p\in C$이고, $C$는 $p_a(C)=3$인 integral curve이다. $\omega_C=\mathcal{O}_X(h)\vert_C$이고 $H^1(X,\mathcal{O}_X)=0$이므로 restriction $H^0(X,h)\rightarrow H^0(C,\omega_C)$는 전사이며, $p$는 $\omega_C$의 base point이다. $p$의 ideal sheaf를 $\mathcal{I}\subset\mathcal{O}_C$라 하면, exact sequence $0\rightarrow\mathcal{I}\omega_C\rightarrow\omega_C\rightarrow\mathbb{C}_p\rightarrow0$에서 $h^1(\mathcal{I}\omega_C)=h^1(\omega_C)+1=2$이고, Serre duality에 의하여 $\dim\Hom(\mathcal{I},\mathcal{O}_C)=2$이다. 따라서 $\xi\mathcal{I}\subseteq\mathcal{O}_C$를 만족하고 상수가 아닌 유리함수 $\xi$가 존재한다. $\xi\mathcal{I}\subseteq\mathcal{I}$이면 $\xi$는 $\mathcal{O}_C$ 위에서 integral이므로 $C$의 normalization 위의 regular function이고, 상수가 되어 모순이다. 그렇지 않으면 $p$의 근방에서 $\xi\mathcal{I}=\mathcal{O}_C$이므로 $\mathcal{I}$는 $p$에서 principal이고 $p$는 $C$의 smooth point이다. 이 때 $\xi$는 $p$에서 simple pole을 갖고, $p$의 바깥에서는 $\mathcal{I}=\mathcal{O}_C$이므로 regular이다. 그럼 $\xi:C\rightarrow\mathbb{P}^1$은 degree $1$의 finite morphism이므로 isomorphism이고, 이는 $p_a(C)=3$에 모순이다. 

따라서 $\lvert h\rvert$는 morphism $\varphi:X\rightarrow\mathbb{P}^3$을 정의한다. $h=\varphi^\ast\mathcal{O}(1)$이 ample이므로 $\varphi$는 finite이고, $Y=\varphi(X)$는 어떤 plane에도 포함되지 않는 irreducible surface이며 $\deg\varphi\cdot\deg Y=h^2=4$이다. $Y$가 quadric이면 $Y$의 smooth point에서의 tangent plane과 $Y$의 교집합은 서로 다른 두 직선이거나, $Y$가 cone일 때 한 직선 $\ell$의 두 배이다. 첫째 경우 이 plane의 $\varphi$에 의한 pullback은 reducible이다. 둘째 경우 cone의 vertex의 바깥에서 $\ell$은 Cartier divisor이고 plane section은 $2\ell$이므로, 그 pullback은 reduced가 아니다. 어느 경우에나 $\lvert h\rvert$의 원소가 모두 integral이라는 것에 모순이다. 

그러므로 $\deg Y=4$이고 $\varphi$는 birational이다. $\varphi$는 finite이므로 exact sequence $0\rightarrow\mathcal{O}_Y\rightarrow\varphi_\ast\mathcal{O}_X\rightarrow\mathcal{F}\rightarrow0$을 $\mathcal{O}(n)$으로 twist하면, 식 (4)와 같은 Riemann–Roch의 계산에 의하여

$$\rchi(\mathcal{F}(n))=(2+2n^2)-\left(\binom{n+3}{3}-\binom{n-1}{3}\right)=0$$

이다. 이는 모든 $n$에 대하여 성립하므로 $\mathcal{F}=0$이고, $\varphi:X\rightarrow Y$는 isomorphism이다. 
:::

[정리 10](#thm10){: data-lid="ialrd" }은 임의의 K3 surface의 근방에 이러한 quartic이 있다는 것을 말해주고, 이로부터 모든 K3 surface의 위상을 알 수 있다. 

::: 정리 17
모든 K3 surface는 $\mathbb{P}^3$의 smooth quartic surface와 diffeomorphic하다. 특히 모든 K3 surface는 서로 diffeomorphic하고 simply connected이다. 
:::
::: 증명
$X$를 K3 surface라 하고 marking을 택하자. [정리 10](#thm10){: data-lid="t9spb" }에 의하여 $X$의 변형들의 period point는 $X$의 period point $[w_0]$의 open neighborhood $V\subseteq\Omega$를 채운다. 우선 $h^2=4$이고 $\Omega_h\cap V\neq\emptyset$인 primitive $h\in\Lambda$가 존재함을 보이자. 

$[w_0]$에 해당하는 positive definite $2$-plane을 $P_0$이라 하면 $P_0^\perp$의 signature는 $(1,19)$이므로 $y^2=0$인 $0\neq y\in P_0^\perp$가 존재한다. $P_0$의 basis를 조금 움직이면 $y$에 가까운 임의의 $y'$과 orthogonal이게 할 수 있으므로, $y$에 충분히 가까운 $y'$에 대하여 $y'\in P^\perp$이고 $P$에 해당하는 점이 $V$에 속하는 $P$가 존재한다. 이 조건은 $y'$을 $0$이 아닌 상수배로 바꾸어도 변하지 않는다. 한편 $\{x^2=0\}\subset\mathbb{P}(\Lambda_\mathbb{R})$은 rational point $u_1$을 갖는 smooth quadric이므로, 이 점에서의 projection에 의하여 rational point가 dense하다. 따라서 $y$의 방향에 얼마든지 가까운 방향을 갖는 primitive $e_1\in\Lambda$, $e_1^2=0$이 존재한다. $\Lambda$가 unimodular이므로 $e_1\cdot x=1$인 $x\in\Lambda$가 있고, $e_2=x-(x^2/2)e_1$이라 하면 $e_2^2=0$, $e_1\cdot e_2=1$이다. $\langle e_1,e_2\rangle\cong U$의 orthogonal complement는 signature $(2,18)$의 even unimodular lattice이므로 $U^{\oplus2}\oplus(-E_8)^{\oplus2}$와 isometric하고, 따라서 $u^2=v^2=0$, $u\cdot v=1$인 원소 $u,v$를 포함한다. 이제 $k\geq1$에 대하여

$$h_k=(2+k^2)e_1+e_2+k(u-v)$$

라 하면 $h_k\cdot e_1=1$이므로 $h_k$는 primitive이고 $h_k^2=2(2+k^2)-2k^2=4$이다. $h_k/k^2\rightarrow e_1$이므로, $e_1$의 방향이 $y$에 충분히 가까우면 큰 $k$에 대하여 $h=h_k$가 원하는 원소이다. 

$\Omega_h\cap V$는 $\mathbb{P}(h^\perp\otimes\mathbb{C})$의 smooth quadric의 nonempty open subset이므로, [정리 15](#thm15){: data-lid="modg8" }의 증명에서와 같이 $w^\perp\cap\Lambda=\mathbb{Z}h$인 $[w]\in\Omega_h\cap V$가 존재한다. 이에 해당하는 $X$의 변형 $X'$은 [명제 16](#prop16){: data-lid="oyotc" }에 의하여 smooth quartic이고, universal deformation의 total space가 $S$ 위의 fiber bundle이므로 $X$와 $X'$은 diffeomorphic하다. Smooth quartic들은 $\mathbb{P}(H^0(\mathbb{P}^3,\mathcal{O}(4)))$의 nonempty Zariski open subset으로 parametrize되고 이는 connected이므로, Ehresmann의 정리에 의하여 smooth quartic들은 서로 diffeomorphic하다. 이들이 simply connected라는 것은 [\[대수다양체\] §K3 Surfaces, ⁋예시 2](/ko/math/algebraic_varieties/k3_surfaces#ex2){: data-lid="ow6tv" }에서 Lefschetz hyperplane 정리로부터 얻었다. 
:::

[명제 2](#prop2){: data-lid="6j7gj" }에서 $H_1(X,\mathbb{Z})=0$은 Hodge 이론과 Noether formula만으로 얻어졌지만, 이 정리에는 local Torelli 정리와 projective인지에 대한 판정, 그리고 quartic에 대한 Lefschetz 정리가 모두 쓰였다. 이 증명은 [정리 11](#thm11){: data-lid="2bti5" }과 [정리 13](#thm13){: data-lid="51zso" }을 사용하지 않는다. 모든 K3 surface가 Kähler라는 정리의 Siu에 의한 증명은 이 둘을 쓰지만, Buchdahl과 Lamari는 첫째 Betti number가 짝수인 모든 complex surface가 Kähler라는 것과 [정리 5](#thm5){: data-lid="w9xl5" }를 이들 없이 증명하였다. 또 증명의 앞부분은 $\Omega$의 임의의 점의 근방에서 성립하므로, projective K3 surface의 period point들은 $\Omega$에서 dense하다. 

$\operatorname{NS}(X)=\mathbb{Z}h$인 quartic은 실제로 대부분의 quartic이다. Quartic들의 parameter space를 $\mathcal{U}\subset\mathbb{P}^{34}$라 하자. 

::: 명제 18
$\mathcal{U}$에 포함되는 countable개의 proper Zariski closed subset $Z_i\subsetneq\mathcal{U}$가 존재하여, $\bigcup_iZ_i$에 속하지 않는 모든 smooth quartic $X$는 $\operatorname{NS}(X)=\mathbb{Z}h$, $\rho(X)=1$을 만족한다. 
:::
::: 증명
$b^2\neq4a$인 정수 $a,b$에 대하여, $D^2=a$, $D\cdot h=b$인 effective divisor $D$를 포함하는 $X$들의 집합을 $Z_{a,b}\subseteq\mathcal{U}$라 하자. 이러한 $D\subset\mathbb{P}^3$의 Hilbert polynomial은 $bn-a/2$로 고정된다. Universal quartic $\mathcal{Y}\rightarrow\mathcal{U}$는 smooth projective morphism이므로, Hilbert polynomial이 고정된 relative effective divisor들의 공간은 $\mathcal{U}$ 위에서 proper이다. 실제로 이는 relative Hilbert scheme의 open subscheme이고, discrete valuation ring 위의 smooth family에서 generic fiber의 effective divisor의 closure는 regular scheme의 divisor이면서 special fiber를 포함하지 않으므로 다시 special fiber의 effective divisor로 specialize한다. 따라서 $Z_{a,b}$는 그 image로서 closed이다. $X$가 어떤 $Z_{a,b}$에도 속하지 않는다고 하자. $x\in\operatorname{NS}(X)$에 대하여 $n$이 충분히 크면 $x+nh$는 effective이므로 $4(x+nh)^2=((x+nh)\cdot h)^2$이고, Hodge index 정리에 의하여 $x+nh\in\mathbb{Q}h$이다. $h$가 primitive이므로 $x\in\mathbb{Z}h$이다. 

$Z_{a,b}\neq\mathcal{U}$임을 보이면 된다. $\operatorname{NS}(X)=\mathbb{Z}h$인 $X$는 $Z_{a,b}$에 속하지 않으므로, 이러한 $X\in\mathcal{U}$가 하나 존재한다는 것으로 충분하다. [정리 17](#thm17){: data-lid="97kld" }의 증명에서 얻은 $X'$이 그러한 quartic이다. 
:::

이와 같이 countable개의 proper Zariski closed subset의 합집합에 속하지 않는 것을 *very general*이라 한다. 즉 very general quartic의 Picard number는 $1$이고, 이는 local Torelli 정리와 [명제 16](#prop16){: data-lid="8tfav" }에서 나온 것이다. 다만 countable개의 $Z_i$의 합집합은 closed subset이 아닐 수 있고, 이 명제는 계수가 구체적으로 주어진 quartic의 Picard number에 대해서는 아무것도 말해주지 않는다. 실제로 뒤에서 볼 Fermat quartic은 $\rho=20$이다.

## Kummer surface

$A$를 $2$차원 복소토러스, $\iota(a)=-a$라 하자. $A$의 16개의 $2$-torsion point를 blowup한 것을 $\widetilde{A}$라 하면, 이를 $\iota$로 나눈 quotient $q:\widetilde{A}\rightarrow Y$는 16개의 $(-2)$-curve $E_1,\ldots,E_{16}$의 합집합에서 branch되는 double cover이고 $Y=\operatorname{Kum}(A)$는 $A$의 Kummer surface이다. [\[대수다양체\] §K3 Surfaces, ⁋예시 3](/ko/math/algebraic_varieties/k3_surfaces#ex3){: data-lid="oov0l" }에서 $A$가 abelian surface일 때 $Y$가 K3 surface라는 것을 보았고, $K_Y$가 trivial이라는 논증은 $A$가 임의의 복소토러스일 때에도 성립한다. $H^1(Y,\mathcal{O}_Y)$는 $H^1(\widetilde{A},\mathcal{O})=H^1(A,\mathcal{O}_A)$의 $\iota$에 대한 invariant subspace이므로 $0$이고, 따라서 $Y$는 언제나 [정의 1](#def1){: data-lid="3vb8u" }의 K3 surface이다. 

$H^2(Y,\mathbb{Z})$에서 $E_1,\ldots,E_{16}$을 포함하는 가장 작은 primitive sublattice를 $K$라 하자. $x\in K$를 $\sum_ia_iE_i$, $a_i\in\mathbb{Q}$로 적으면 $x\cdot E_i=-2a_i\in\mathbb{Z}$이므로 $a_i\in\frac{1}{2}\mathbb{Z}$이다. 따라서 $K$는 부분공간

$$\mathcal{D}=\left\{I\subseteq\{1,\ldots,16\}\mid\frac{1}{2}\sum_{i\in I}E_i\in H^2(Y,\mathbb{Z})\right\}\subseteq(\mathbb{Z}/2)^{16}$$

으로 결정된다. 여기에서 subset $I$를 그 indicator function과 동일시하였다. 

::: 정리 19
$A$를 $2$차원 복소토러스, $Y=\operatorname{Kum}(A)$라 하자. 

1. $\mathcal{D}$는 $\{1,\ldots,16\}$ 전체를 포함하는 $5$차원 부분공간이고, 그 밖의 $0$이 아닌 원소는 모두 $8$개의 원소를 갖는 subset이다. 따라서 $K$는 $\operatorname{disc}(K)=2^6$인 rank $16$의 negative definite lattice이다. 
2. $\widetilde{A}\rightarrow A$에 의한 pullback과 $q_\ast$의 합성 $H^2(A,\mathbb{Z})\rightarrow H^2(Y,\mathbb{Z})$는 isometry $H^2(A,\mathbb{Z})(2)\cong K^\perp$를 정의하고, 따라서 $K^\perp\cong U(2)^{\oplus3}$이다. 
3. $\rho(Y)=16+\rho(A)$이고, transcendental lattice $T(-)=\operatorname{NS}(-)^\perp\subseteq H^2(-,\mathbb{Z})$는 $T(Y)\cong T(A)(2)$를 만족한다. 
:::
::: 증명
$H^2(A,\mathbb{Z})=\bigwedge^2H^1(A,\mathbb{Z})$이므로 $H^2(A,\mathbb{Z})\cong U^{\oplus3}$이고, $\iota$는 그 위에 자명하게 작용한다. $\widetilde{A}\rightarrow A$에 의한 pullback으로 $H^2(A,\mathbb{Z})$를 $H^2(\widetilde{A},\mathbb{Z})$의 sublattice로 보면, $x\in H^2(A,\mathbb{Z})$에 대하여 $q^\ast q_\ast x=x+\iota^\ast x=2x$이다. $q$의 degree가 $2$이므로

$$2(q_\ast x\cdot q_\ast y)=q^\ast q_\ast x\cdot q^\ast q_\ast y=4(x\cdot y)$$

이고, $q_\ast x\cdot q_\ast y=2(x\cdot y)$이다. $q^\ast E_i$는 $\widetilde{A}$의 exceptional curve의 두 배이므로 $q_\ast x\cdot E_i=x\cdot q^\ast E_i=0$이다. 즉 $q_\ast$는 $H^2(A,\mathbb{Z})(2)$를 $K^\perp$의 sublattice로 보내고, 둘은 rank가 $6$으로 같으므로 그 index $m$은 유한하다. $U(2)^{\oplus3}$의 discriminant는 $2^6$이므로 $\operatorname{disc}(K)=\operatorname{disc}(K^\perp)=2^6/m^2$이다. 한편 $\bigoplus_i\mathbb{Z}E_i$의 discriminant는 $2^{16}$이고 이는 $K$의 index $\lvert\mathcal{D}\rvert$인 sublattice이므로

$$\lvert\mathcal{D}\rvert^2=\frac{2^{16}}{\operatorname{disc}(K)}=2^{10}m^2,\qquad\lvert\mathcal{D}\rvert=2^5m\tag{5}$$

이다. 

이제 $\mathcal{D}$의 원소를 보자. $q_\ast\mathcal{O}_{\widetilde{A}}=\mathcal{O}_Y\oplus\mathcal{L}^{-1}$이라 하면 $\mathcal{L}^{\otimes2}\cong\mathcal{O}_Y(\sum_iE_i)$이므로 전체집합은 $\mathcal{D}$에 속한다. $\emptyset\neq I\in\mathcal{D}$라 하고 $x=\frac{1}{2}\sum_{i\in I}E_i$라 하자. $x^2=-\lvert I\rvert/2$가 짝수이므로 $\lvert I\rvert$는 $4$의 배수이다. $\lvert I\rvert=4$라 가정하면 $x^2=-2$이고 $2x$가 effective이므로, 식 (2)에 의하여 $x$는 어떤 effective divisor $D$의 class이다. $i\in I$이면 $D\cdot E_i=-1$이므로 $E_i$는 $D$의 component이고, $D-\sum_{i\in I}E_i$는 class가 $-x$인 effective divisor이다. 그런데 $2x$가 effective이므로 Kähler class와 $-x$의 intersection number는 음수이고, 이는 모순이다. $\lvert I\rvert=12$이면 그 complement가 $\mathcal{D}$에 속하고 $4$개의 원소를 가지므로 역시 모순이다. 따라서 $\lvert I\rvert$는 $8$ 또는 $16$이다. 

$c\in\mathcal{D}$를 vector $(c_1,\ldots,c_{16})$으로 적자. $c$가 $0$이거나 전체집합이면 $\bigl(\sum_i(-1)^{c_i}\bigr)^2=16^2$이고 그 밖에는 $0$이므로

$$2\cdot16^2=\sum_{c\in\mathcal{D}}\left(\sum_i(-1)^{c_i}\right)^2=\sum_{i,j}\sum_{c\in\mathcal{D}}(-1)^{c_i+c_j}\geq16\lvert\mathcal{D}\rvert$$

이다. 마지막 부등식은 $i\neq j$인 항이 $0$ 또는 $\lvert\mathcal{D}\rvert$라는 것에서 나온다. 따라서 $\lvert\mathcal{D}\rvert\leq2^5$이고, 식 (5)에 의하여 $m=1$, $\lvert\mathcal{D}\rvert=2^5$이다. 이것이 첫째와 둘째 결과이다. 

$q^\ast\eta_Y$는 $A$의 holomorphic 2-form $\eta_A$의 pullback의 $0$이 아닌 상수배이므로 $q_\ast x\cdot\eta_Y=x\cdot q^\ast\eta_Y$는 $x\cdot\eta_A$의 상수배이다. 따라서 $\operatorname{NS}(Y)\cap K^\perp=q_\ast\operatorname{NS}(A)$이고, $\operatorname{NS}(Y)\otimes\mathbb{Q}=(K\otimes\mathbb{Q})\oplus(q_\ast\operatorname{NS}(A)\otimes\mathbb{Q})$이다. 이로부터 Picard number의 식을 얻고, $T(Y)$는 $K^\perp=q_\ast H^2(A,\mathbb{Z})$에서 $q_\ast\operatorname{NS}(A)$의 orthogonal complement이므로 셋째 결과가 성립한다. 
:::

$K$를 *Kummer lattice*라 부른다. 위의 부등식에서 등호가 성립하므로 $i\neq j$이면 $c_i\neq c_j$인 $c\in\mathcal{D}$가 있다. 따라서 $\mathcal{D}$의 dual space에서 전체집합을 $1$로 보내는 functional들의 $4$차원 affine space는 $16$개의 점 $c\mapsto c_i$와 같고, 이 affine space의 구조에 대하여 $\mathcal{D}$는 $\{1,\ldots,16\}$ 위의 affine function 전체의 공간이다. 특히 $\frac{1}{2}\sum_{i\in I}E_i$가 integral class인 $I$는 공집합과 전체집합, 그리고 $30$개의 affine hyperplane이다. 

셋째 결과에 의하여 Kummer surface의 Picard number는 $16$ 이상이다. $2$차원 복소토러스 위의 line bundle의 class의 제곱이 양수이면 이에 해당하는 Hermitian form이 definite이므로 그 line bundle이나 dual이 ample이다. 따라서 $A$가 projective가 아니면 $\operatorname{NS}(A)$에는 제곱이 양수인 class가 없고, $K$가 negative definite이므로 [정리 7](#thm7){: data-lid="7jr18" }에 의하여 $\operatorname{Kum}(A)$도 projective가 아니다. $\operatorname{NS}(A)=0$인 복소토러스에서는 $\rho(\operatorname{Kum}(A))=16$이다. 

## Elliptic K3 surface

이제 $X$를 projective K3 surface라 하자. $\varphi:X\rightarrow B$가 genus $1$의 fibration이면 ([§곡선 위의 fibration, ⁋정의 1](/ko/math/algebraic_surfaces/fibrations#def1){: data-lid="rbdsg" }) $B$ 위의 holomorphic 1-form의 pullback은 $H^0(X,\Omega_X^1)=0$에 속하므로 $B\cong\mathbb{P}^1$이다. Fiber의 class를 $F$라 하면 $F^2=0$이고, 거꾸로 이러한 fibration의 존재는 제곱이 $0$인 class의 존재로 결정된다. 

::: 명제 20
$X$를 projective K3 surface라 하자. 

1. $e\in\operatorname{NS}(X)$가 $0$이 아닌 primitive nef class이고 $e^2=0$이면, $\lvert e\rvert$는 fiber의 class가 $e$인 genus $1$의 fibration $X\rightarrow\mathbb{P}^1$을 정의한다. 
2. $X$가 genus $1$의 fibration을 갖는 것은 $x^2=0$인 $0\neq x\in\operatorname{NS}(X)$가 존재하는 것과 동치이다. 특히 $\rho(X)\geq5$이면 이러한 fibration이 존재한다. 
3. $X$가 section을 갖는 genus $1$의 fibration을 갖는 것은 $\operatorname{NS}(X)$가 $U$와 isometric한 sublattice를 포함하는 것과 동치이다. 
:::
::: 증명
1. $e$는 nef이고 $0$이 아니므로 $-e$는 effective가 아니고, $h^0(X,e)\geq\rchi=2$이다. $\lvert e\rvert$의 fixed part를 $Z$라 하면 [§곡선 위의 fibration, ⁋명제 8](/ko/math/algebraic_surfaces/fibrations#prop8){: data-lid="8rzw1" }에 의하여 $e-Z=\varphi^\ast D$인 fibration $\varphi:X\rightarrow B$와 $B$ 위의 divisor $D$가 존재하고, $Z$는 fiber들의 유리수배의 합이므로 $Z^2=0$이다. $Z\neq0$이면 $h^0(X,Z)\geq2$이므로 $Z$가 fixed part라는 것에 모순이다. 따라서 $Z=0$이다. 위에서 본 것과 같이 $B\cong\mathbb{P}^1$이므로 $e=(\deg D)F$이고, $e$가 primitive이므로 $e=F$이다. $K_X$가 trivial이므로 $2g-2=F^2=0$이고 genus는 $1$이다. 
2. 한 방향은 fiber의 class가 준다. $x^2=0$인 primitive $x\neq0$이 있다고 하자. Ample class $h$를 고정하고, $x$를 $-x$로 바꾸어 $x$가 $\mathcal{C}_X$의 closure에 속한다고 하자. $W_X$는 이 closure를 보존하므로 모든 $w\in W_X$에 대하여 $w(x)\cdot h$는 양의 정수이다. 이 값이 가장 작은 $w(x)$를 $e$라 하자. $(-2)$-curve $C$에 대하여 $e\cdot C<0$이면 $s_C(e)\cdot h=e\cdot h+(e\cdot C)(C\cdot h)<e\cdot h$가 되어 모순이므로 $e\cdot C\geq0$이다. 그 밖의 irreducible curve $C$는 $C^2\geq0$을 만족하여 $\mathcal{C}_X$의 closure에 속하므로 $e\cdot C\geq0$이다. 따라서 $e$는 nef이고 1을 적용할 수 있다. $\rho(X)\geq5$이면 $\operatorname{NS}(X)$는 rank가 $5$ 이상이고 definite가 아닌 lattice이므로, Meyer의 정리에 의하여 이러한 $x$를 갖는다. 
3. $C_0$을 fibration의 section의 image라 하자. $C_0\cong\mathbb{P}^1$이므로 $C_0^2=-2$이고, $C_0\cdot F=1$이다. $F$와 $F+C_0$은 $F^2=(F+C_0)^2=0$, $F\cdot(F+C_0)=1$을 만족하므로 $U$를 생성한다. 거꾸로 $u,v\in\operatorname{NS}(X)$가 $u^2=v^2=0$, $u\cdot v=1$을 만족한다고 하자. $u$는 primitive이므로, 2의 증명에서와 같이 $\pm w$, $w\in W_X$를 $u,v$에 함께 적용하여 $u$가 nef이고 어떤 fibration $\varphi:X\rightarrow\mathbb{P}^1$의 fiber의 class $F$라 할 수 있다. $\delta=v-u$는 $\delta^2=-2$, $\delta\cdot F=1$을 만족한다. $F$가 nef이므로 식 (2)에 의하여 $\delta$는 effective divisor $D$의 class이다. $D\cdot F=1$이므로 $D$의 component 가운데 fiber에 포함되지 않는 것은 $C\cdot F=1$인 curve $C$ 하나뿐이고, $C\rightarrow\mathbb{P}^1$은 degree $1$의 finite morphism이므로 isomorphism이다. 즉 $C$는 section의 image이다. 
:::

마지막 증명에서 $C$는 $\varphi$의 section의 image이지만 $\delta$ 자체는 $C$에 fiber의 component들을 더한 것일 수 있다. Section $C_0$을 고정하면 $\langle F,C_0\rangle\cong U$는 unimodular이므로 $\operatorname{NS}(X)$의 direct summand이고, $W=\langle F,C_0\rangle^\perp$에 대하여

$$\operatorname{NS}(X)=\langle F,C_0\rangle\oplus W\cong U\oplus W$$

이다. $\operatorname{NS}(X)$의 signature가 $(1,\rho(X)-1)$이므로 $W$는 rank $\rho(X)-2$의 negative definite even lattice이다. 

::: 명제 21
위의 상황에서, $W$의 $\delta^2=-2$인 원소들이 생성하는 sublattice는 $\varphi$의 fiber들의 component 가운데 $C_0$과 만나지 않는 것들로 생성된다. 이 component들은 linearly independent이고, 모두 $(-2)$-curve이다. 
:::
::: 증명
$C_0\cdot F=1$이므로 $C_0$은 각 fiber의 component 가운데 하나와만 만나고, 그 component의 multiplicity는 $1$이다. $C_0$과 만나지 않는 component $C$는 reducible fiber에 속하고 $C\cdot F=C\cdot C_0=0$이므로 $W$의 원소이며, [§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="xhqsc" }에 의하여 $C^2<0$이므로 $(-2)$-curve이다. 같은 결과에 의하여 이들은 linearly independent이다. 

$\delta\in W$, $\delta^2=-2$라 하고, 식 (2)에 의하여 $\delta$가 effective divisor $D$의 class라 하자. $D\cdot F=0$이므로 $D$의 모든 component는 fiber에 포함된다. $D\cdot C_0=0$이고 $C_0$은 $D$의 component가 아니므로 $D$의 모든 component는 $C_0$과 만나지 않는다. 
:::

증명에서 본 것과 같이 $W$의 $\delta^2=-2$인 원소는 모두 $C_0$과 만나지 않는 component들의 음이 아닌 정수 계수 일차결합이거나 그 부호를 바꾼 것이다. 따라서 이 component들은 $W(-1)$의 제곱이 $2$인 원소들이 이루는 root system의 simple root이고, 이들의 intersection matrix는 $W$만으로 결정된다. $W$는 $\operatorname{NS}(X)$ 안에서의 $F$와 $C_0$의 위치에 의존하므로, 한 K3 surface가 서로 isometric하지 않은 $W$를 주는 여러 fibration을 가질 수 있다. 다음 예시에서는 이를 이용하여 K3 surface 위의 모든 $(-2)$-curve와 ample cone을 lattice로부터 계산한다. 

::: 예시 22 ($\operatorname{NS}(X)\cong U\oplus\langle-2\rangle$인 K3 surface)
$\langle-2\rangle$를 $a^2=-2$인 원소 $a$가 생성하는 rank $1$의 lattice라 하자. $\Lambda$에서 $u_1,v_1,u_2-v_2$가 생성하는 sublattice는 primitive이고 $U\oplus\langle-2\rangle$와 isometric하므로, [정리 15](#thm15){: data-lid="ob3wu" }에 의하여 $\operatorname{NS}(X)\cong U\oplus\langle-2\rangle$인 projective K3 surface $X$가 존재한다. [명제 20](#prop20){: data-lid="2vhfi" }에 의하여 $X$는 section $C_0$을 갖는 fibration $\varphi:X\rightarrow\mathbb{P}^1$을 갖는다. $\langle F,C_0\rangle$의 orthogonal complement $W$는 rank가 $1$이고 discriminant가 $2$인 negative definite even lattice이므로 $W=\mathbb{Z}a$, $a^2=-2$이다. [명제 21](#prop21){: data-lid="u2du9" }에 의하여 $\varphi$의 reducible fiber는 정확히 하나이고, 이는 $C_0$과 만나지 않는 component $C_1$과 $C_0$과 만나는 component $C_2$로 이루어진다. $C_1$은 $W$를 생성하므로 $a=C_1$이라 하자. $F=mC_1+C_2$라 하면 $C_2^2=(F-mC_1)^2=-2m^2$이고, $C_2$는 $(-2)$-curve이므로 $m=1$이다. 세 curve의 intersection number는

$$C_0\cdot C_1=0,\qquad C_0\cdot C_2=1,\qquad C_1\cdot C_2=C_1\cdot(F-C_1)=2$$

이다. 

$\operatorname{NS}(X)\otimes\mathbb{R}$에서 $x\cdot C_i\geq0$, $i=0,1,2$인 $x$들의 cone은, 두 부등식에서 등호를 취하여 얻는 세 vector

$$F,\qquad 2F+C_0,\qquad 4F+2C_0-C_1$$

로 생성된다. 이들의 제곱은 각각 $0,2,6$이고 $C_0,C_1,C_2$와의 intersection number는 차례로 $(1,0,0)$, $(0,0,1)$, $(0,2,0)$이다. 세 vector가 모두 $\mathcal{C}_X$의 closure에 속하므로 이 cone 전체도 그러하다. $C_0,C_1,C_2$가 아닌 irreducible curve $C$는 $C\cdot C_i\geq0$을 만족하여 이 cone에 속하므로 $C^2\geq0$이다. 따라서 $X$ 위의 $(-2)$-curve는 $C_0,C_1,C_2$뿐이고, 위의 cone은 $X$의 nef cone이다. 

다음 그림은 $\operatorname{NS}(X)\otimes\mathbb{R}$의 cone $x^2\geq0$을 affine plane으로 자른 것이다. $(-2)$-class에 orthogonal인 hyperplane들은 원의 내부를 [명제 6](#prop6){: data-lid="tn8ji" }의 chamber에 해당하는 삼각형들로 나누며, 원에 가까운 hyperplane들은 그림에서 생략하였다. 색칠한 삼각형이 nef cone이며, 세 꼭짓점은 위의 세 vector이다. $C_0^\perp$와 $C_1^\perp$에 대한 reflection은 교환하고, $C_0^\perp$와 $C_2^\perp$에 대한 reflection의 합성은 order가 $3$이다. 

{% diagram Math/Algebraic_Surfaces/K3_Lattices_and_Periods-1.svg width="20.80em" alt="NS가 U와 -2의 direct sum인 K3 surface의 positive cone의 단면을 reflection hyperplane들이 chamber로 나누는 모양" %}

:::

## Fermat quartic

마지막으로 Picard number가 최댓값 $20$인 quartic을 살펴본다. 

::: 예시 23 (Fermat quartic)
$X\subset\mathbb{P}^3$을 $\x_0^4+\x_1^4+\x_2^4+\x_3^4=0$으로 정의된 smooth quartic이라 하자. $\{0,1,2,3\}$을 두 쌍 $\{a,b\},\{c,d\}$로 나누고 $\alpha^4=\beta^4=-1$인 $\alpha,\beta$를 택하면, 직선

$$L_{\alpha,\beta}:\qquad\x_a=\alpha\x_b,\quad\x_c=\beta\x_d$$

는 $X$에 포함된다. 나누는 방법이 세 가지이므로 이렇게 얻는 직선은 $3\cdot16=48$개이다. 이들과 $h$의 class가 $\operatorname{NS}(X)\otimes\mathbb{C}$의 $20$차원 부분공간을 생성한다는 것을 보이자. 

네 좌표에 $4$제곱근을 곱하는 group $G=\mu_4^4$는 $X$에 작용하고, 따라서 $\operatorname{NS}(X)\otimes\mathbb{C}$에도 작용한다. $t=(t_0,\ldots,t_3)\in G$는 $L_{\alpha,\beta}$를 같은 분할에 대한 직선 $L_{\alpha t_a/t_b,\beta t_c/t_d}$로 옮긴다. 분할 $\{a,b\},\{c,d\}$와 한 직선 $L_{\alpha,\beta}$를 고정하고, $j,k\in\{1,2,3\}$에 대하여

$$v_{jk}=\sum_{s,r\in\mu_4}s^{-j}r^{-k}L_{s\alpha,r\beta}$$

라 하자. 그럼 $t$는 $v_{jk}$에 $(t_a/t_b)^j(t_c/t_d)^k$을 곱한다. 즉 $v_{jk}$는 $G$의 character $t\mapsto\prod_it_i^{\epsilon_i}$, $(\epsilon_a,\epsilon_b,\epsilon_c,\epsilon_d)=(j,-j,k,-k)\in(\mathbb{Z}/4)^4$에 대한 eigenvector이다. 같은 분할에 속하는 서로 다른 두 직선 $L_{\alpha,\beta},L_{\alpha',\beta'}$은 $\alpha=\alpha'$이거나 $\beta=\beta'$일 때 한 점에서 만나고 그 밖에는 만나지 않으며, 직선의 self-intersection은 $-2$이다. 따라서

$$v_{jk}\cdot\overline{v_{jk}}=16\left(-2+\sum_{s\neq1}s^{-j}+\sum_{r\neq1}r^{-k}\right)=16(-2-1-1)=-64$$

이고, $v_{jk}\neq0$이다. 

서로 다른 character에 대한 eigenvector들은 linearly independent이므로, 이렇게 나타나는 character의 개수를 세면 된다. 각 분할에서 $9$개의 character가 나온다. $\{0,1\},\{2,3\}$과 $\{0,2\},\{1,3\}$에서 모두 나오는 것은 $(j,-j,-j,j)$ 꼴의 $3$개이고, 다른 두 분할을 택해도 마찬가지이다. 세 분할에서 모두 나오는 것은 $(2,2,2,2)$ 하나이다. 따라서 서로 다른 character는 $27-9+1=19$개이다. $h$는 $G$에 의하여 고정되고 $h^2=4\neq0$이므로 trivial character에 대한 eigenvector이고, 위의 $19$개의 character는 모두 trivial이 아니다. 그러므로 $\rho(X)\geq20$이고, 언제나 $\rho(X)\leq20$이므로 $\rho(X)=20$이다. 

서로 다른 분할에 속하는 직선들은 $\mathbb{Q}(\zeta_8)$에서 네 일차식의 determinant가 $0$일 때 만난다. 이로부터 $48\times48$ intersection matrix를 계산하면 각 직선은 다른 직선 $14$개와 만나고, matrix의 rank는 $20$이며, 직선들이 생성하는 lattice의 discriminant는 $64$이다. 
:::

이 직선들이 $\operatorname{NS}(X)$를 $\mathbb{Q}$ 위에서뿐만 아니라 $\mathbb{Z}$ 위에서도 생성한다는 것이 Mizukami와 Inose에 의하여 알려져 있고, 따라서 $\operatorname{NS}(X)$의 discriminant도 $64$이다. $\rho(X)=20$이면 $T(X)$는 rank $2$의 positive definite even lattice이고 그 discriminant는 $\operatorname{NS}(X)$의 discriminant와 같다. $T(X)\otimes\mathbb{R}$은 [명제 9](#prop9){: data-lid="zn1lz" }에서 period point에 대응하는 $2$-plane이므로, 이 경우 $X$의 period point는 $\Lambda$ 안에서의 $T(X)$의 위치와 orientation만으로 결정된다. $\Lambda$의 rank $2$ sublattice는 countable개뿐이므로 $\rho=20$인 K3 surface의 isomorphism class도 countable개이다. 

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[BR]** D. Burns and M. Rapoport, *On the Torelli problem for kählerian K-3 surfaces*, Annales scientifiques de l'École Normale Supérieure 8 (1975), 235–273.  
**[Huy]** D. Huybrechts, *Lectures on K3 surfaces*, Cambridge Studies in Advanced Mathematics 158, Cambridge University Press, 2016.  
**[SSvL]** M. Schütt, T. Shioda, and R. van Luijk, *Lines on Fermat surfaces*, Journal of Number Theory 130 (2010), 1939–1963.  
**[Siu]** Y.-T. Siu, *Every K3 surface is Kähler*, Inventiones mathematicae 73 (1983), 139–150.
