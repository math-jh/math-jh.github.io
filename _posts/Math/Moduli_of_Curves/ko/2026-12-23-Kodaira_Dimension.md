---
title: "모듈라이 공간의 Kodaira dimension"
description: "Moduli space의 canonical class를 stack과 coarse space에서 각각 계산하고, Brill–Noether divisor의 class와 비교하여 genus가 24 이상일 때 moduli space가 general type이라는 정리를 유도한다."
excerpt: "Canonical class의 계산과 genus가 큰 moduli space가 general type이라는 정리"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/kodaira_dimension
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 33

published: false
---

Genus가 작은 일반적인 곡선은 자유롭게 움직이는 계수를 갖는 방정식으로 적을 수 있고, 이는 $M_g$가 unirational이라는 것이다. ([§특수한 linear series를 갖는 곡선, ⁋정리 10](/ko/math/moduli_of_curves/hyperelliptic_and_trigonal_loci#thm10){: data-lid="e5xyv" }) Severi는 이것이 모든 $g$에서 성립할 것으로 추정하였으나, Harris, Mumford, Eisenbud는 $g\geq24$이면 $\overline{M}_g$가 general type임을 보였다. 이러한 variety는 unirational과 정반대의 성질을 갖는다. 이번 글에서는 $\overline{M}_g$의 canonical class를 계산하고, 이를 [§모듈라이 공간의 effective divisor](/ko/math/moduli_of_curves/brill_noether_divisors){: data-lid="865oa" }에서 구한 divisor의 class와 비교하여 이 정리를 유도한다. 

이번 글에서 base는 $\mathbb{C}$이고 $g\geq2$이다. $\varpi:\overline{\mathcal{M}}_g\rightarrow\overline{M}_g$는 coarse moduli space로의 morphism, $\pi$는 $\overline{\mathcal{M}}_g$의 universal curve이고, $\lambda$, $\delta_0,\ldots,\delta_{\lfloor g/2\rfloor}$과 이들의 합 $\delta$는 stack 위의 class이다. [§Test curve와 Picard group, ⁋보조정리 1](/ko/math/moduli_of_curves/test_curves#lem1){: data-lid="trpdn" }의 isomorphism $\varpi^\ast$에 의하여 $\overline{M}_g$ 위의 $\mathbb{Q}$-divisor class도 이들로 나타낸다. 

## Canonical class

$\overline{\mathcal{M}}_g$는 차원이 $3g-3$인 smooth stack이므로 cotangent bundle을 갖고, 그 first Chern class를 $K_{\overline{\mathcal{M}}_g}$로 적자. $\mathcal{M}_g$에서 $[C]$에서의 cotangent space는 $H^0(C,\omega_C^{\otimes2})$이므로 cotangent bundle은 $\pi_\ast\omega_\pi^{\otimes2}$이고, 그 first Chern class는 $13\lambda-\delta$의 restriction이다. Boundary에서는 이 둘 사이에 차이가 생긴다. 

::: 명제 1
$\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$에서 

$$K_{\overline{\mathcal{M}}_g}=13\lambda-2\delta$$

이다. 
:::
::: 증명
$T\rightarrow\overline{\mathcal{M}}_g$를 étale atlas, $\pi:\mathcal{C}\rightarrow T$를 그 위의 family라 하자. [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="bzhqm" }에 의하여 $\mathcal{C}$는 smooth이고, $\pi$의 singular locus $\mathcal{Z}$는 $\mathcal{C}$에서 codimension $2$인 smooth closed subscheme이다. $\pi$는 flat이고 fiber가 reduced이므로 exact sequence 

$$0\rightarrow\pi^\ast\Omega_T\rightarrow\Omega_\mathcal{C}\rightarrow\Omega_\pi\rightarrow0$$

이 성립하고 이는 각각의 fiber로 restrict해도 exact이다. Stable curve $C$에 대하여 $\Hom(\Omega_C,\mathcal{O}_C)=0$이고 $\Ext^2(\Omega_C,\mathcal{O}_C)=0$이므로 ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 7](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop7){: data-lid="eiu05" }), $\sExt^1_\pi(\Omega_\pi,\mathcal{O}_\mathcal{C})$는 $[C]$에서의 fiber가 $\Ext^1(\Omega_C,\mathcal{O}_C)=T^1(C)$인 vector bundle이다. 위의 exact sequence가 주는 connecting morphism $\mathcal{T}_T\rightarrow\sExt^1_\pi(\Omega_\pi,\mathcal{O}_\mathcal{C})$는 각 점에서 tangent vector에 그 방향의 first-order deformation을 대응시키고, $T$가 étale atlas이므로 isomorphism이다. 즉 

$$\mathcal{T}_{\overline{\mathcal{M}}_g}\cong\sExt^1_\pi(\Omega_\pi,\mathcal{O})$$

이다. 이제 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="s203n" }의 exact sequence 

$$0\rightarrow\Omega_\pi\rightarrow\omega_\pi\rightarrow\omega_\pi\vert_\mathcal{Z}\rightarrow0$$

에 $\sExt_\pi(-,\mathcal{O}_\mathcal{C})$를 적용하자. $\mathcal{Z}$는 smooth scheme $\mathcal{C}$에서 codimension $2$이고 smooth이므로 $\sExt^i_\mathcal{C}(\omega_\pi\vert_\mathcal{Z},\mathcal{O}_\mathcal{C})$는 $i\neq2$이면 $0$이고, $i=2$이면 $\mathcal{Z}$ 위의 line bundle $\mathcal{Q}$이다. $\mathcal{Z}$는 $T$ 위에서 finite이므로 $\sExt^1_\pi(\omega_\pi\vert_\mathcal{Z},\mathcal{O}_\mathcal{C})=0$이고 $\sExt^2_\pi(\omega_\pi\vert_\mathcal{Z},\mathcal{O}_\mathcal{C})=\pi_\ast\mathcal{Q}$이다. 또 $\sExt^i_\pi(\omega_\pi,\mathcal{O}_\mathcal{C})=R^i\pi_\ast\omega_\pi^\vee$이고 이는 $i=2$일 때 $0$이다. 따라서 exact sequence 

$$0\rightarrow R^1\pi_\ast\omega_\pi^\vee\rightarrow\mathcal{T}_{\overline{\mathcal{M}}_g}\rightarrow\pi_\ast\mathcal{Q}\rightarrow0\tag{1}$$

을 얻는다. [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="61c6i" }에 의하여 첫 항은 $\pi_\ast\omega_\pi^{\otimes2}$의 dual이고, 그 first Chern class는 [§Mumford의 공식, ⁋따름정리 7](/ko/math/moduli_of_curves/mumford_formula#cor7){: data-lid="018wv" }에 의하여 $-(13\lambda-\delta)$이다. $T$ 위에서 $\mathcal{Z}$의 각 component는 boundary의 local한 component $\{t_j=0\}$으로의 isomorphism이므로 $c_1(\pi_\ast\mathcal{Q})=\delta$이다. 두 값을 더하면 $c_1(\mathcal{T}_{\overline{\mathcal{M}}_g})=-13\lambda+2\delta$이다. 
:::

(1)의 첫 항은 $\mathcal{T}_{\overline{\mathcal{M}}_g}$와 rank가 같은 subsheaf이다. $\mathcal{T}_{\overline{\mathcal{M}}_g}\rightarrow\pi_\ast\mathcal{Q}$는 vector field의 $\partial/\partial t_j$ 성분을 $\{t_j=0\}$으로 restrict한 것이므로, 이 subsheaf는 boundary에 tangent인 vector field들의 sheaf $\mathcal{T}_{\overline{\mathcal{M}}_g}(-\log\delta)$이다. 즉 (1)은 $\pi_\ast\omega_\pi^{\otimes2}$가 $t_j$마다 $\dd{t_j}/t_j$를 허용한 log cotangent bundle $\Omega_{\overline{\mathcal{M}}_g}(\log\delta)$라는 것과 같고, 이는 $K_{\overline{\mathcal{M}}_g}+\delta=13\lambda-\delta$로도 나타난다. 

$\overline{M}_g$는 normal projective variety이고 local하게 smooth variety의 finite group에 의한 quotient이므로, regular locus의 canonical divisor의 closure $K_{\overline{M}_g}$는 $\mathbb{Q}$-Cartier이다. $\varpi^\ast K_{\overline{M}_g}$는 $\varpi$가 codimension $1$에서 ramify하는 만큼 $K_{\overline{\mathcal{M}}_g}$와 다르다. 

::: 명제 2
$g\geq4$이면 

$$\varpi^\ast K_{\overline{M}_g}=13\lambda-2\delta-\delta_1=13\lambda-2\delta_0-3\delta_1-2\delta_2-\cdots-2\delta_{\lfloor g/2\rfloor}$$

이다. 
:::
::: 증명
우선 nontrivial automorphism을 갖는 smooth curve들의 locus의 차원이 $2g-1$ 이하임을 보이자. 이러한 곡선 $C$는 order가 prime $p$인 automorphism을 갖는다. 이것이 생성하는 group에 의한 quotient $C'$의 genus를 $h$, branch point의 개수를 $b$라 하면 Riemann–Hurwitz 공식에 의하여 $2g-2=p(2h-2)+b(p-1)$이고, $C'$과 branch point들이 정해지면 $C$는 유한 개이다. $h=0$이면 $b=2+\frac{2g}{p-1}\leq2g+2$이므로 이러한 $C$들의 차원은 $b-3\leq2g-1$이다. $h=1$이면 $b\geq1$이고 차원은 $b\leq2g-2$이다. $h\geq2$이면 $b\leq2g-2-2(2h-2)$이므로 차원은 $3h-3+b\leq2g-1-h$이다. 

$g\geq4$이면 $2g-1\leq(3g-3)-2$이므로 $\varpi$는 $\mathcal{M}_g$에서 codimension $1$의 ramification을 갖지 않는다. $\overline{\mathcal{M}}_g$는 local하게 smooth variety $V$의 finite group $G$에 의한 quotient $[V/G]$이고, 일반적인 곡선의 automorphism group이 trivial이므로 $G$는 $V$에 generically free하게 act한다. 따라서 $V\rightarrow V/G$에 대한 ramification formula로부터 $K_{\overline{\mathcal{M}}_g}-\varpi^\ast K_{\overline{M}_g}$는 $\sum_i(e_i-1)\delta_i$이고, 여기서 $e_i$는 $\Delta_i$를 따른 ramification index이다. [§Boundary의 stratification, ⁋명제 12](/ko/math/moduli_of_curves/boundary_strata#prop12){: data-lid="7355w" }에 의하여 $e_1=2$이고 나머지는 $1$이므로, 주장은 [명제 1](#prop1){: data-lid="zl5j7" }에서 나온다. 
:::

$\delta_1$의 계수가 다른 것은 $\Delta_1$의 일반적인 곡선이 elliptic tail의 $-1$을 automorphism으로 갖고, $\overline{M}_g$의 좌표가 smoothing parameter $t$가 아니라 $t^2$이기 때문이다. $\dd{(t^2)}=2t\dd{t}$이므로 $\overline{M}_g$의 canonical form은 stack의 것보다 $\Delta_1$에서 zero를 하나 더 갖는다. $g=3$이면 hyperelliptic curve들의 차원 $2g-1=5$가 divisor의 차원과 같고, $\varpi$는 $\overline{\mathcal{H}}_3$을 따라서도 ramify하므로 위의 식은 성립하지 않는다. 

## Singularity와 pluricanonical form

Smooth projective variety $X$의 Kodaira dimension $\kappa(X)$는 $P_n(X)=h^0(X,nK_X)$의 증가 속도로 정의되고 ([\[대수다양체\] §고다이라 소멸정리, ⁋정의 4](/ko/math/algebraic_varieties/kodaira_vanishing#def4){: data-lid="7309v" }), birational invariant이다. $\kappa(X)=\dim X$이면 $X$를 *general type*이라 한다. Singular한 projective variety에 대해서는 그 resolution의 값으로 정의한다. $\widetilde{M}_g\rightarrow\overline{M}_g$를 resolution of singularities라 하면 $\kappa(\overline{M}_g)=\kappa(\widetilde{M}_g)$이다. 반면 [명제 2](#prop2){: data-lid="geaj4" }는 $\overline{M}_g$의 regular locus $\overline{M}_g^{\mathrm{reg}}$의 pluricanonical form에 대한 정보이고, 이들이 $\widetilde{M}_g$로 확장되는지는 $\overline{M}_g$의 singularity에 달려 있다. 

Finite group $G\subseteq\GL(V)$가 identity가 아니면서 어떤 hyperplane의 모든 점을 고정하는 원소, 즉 *quasi-reflection*을 포함하지 않는다 하자. Order가 $n$인 $\gamma\in G$와 primitive $n$th root of unity $\zeta$에 대하여, $\gamma$의 eigenvalue를 $\zeta^{a_1},\ldots,\zeta^{a_N}$, $0\leq a_i<n$으로 적고 $\frac{1}{n}\sum_ia_i$를 $\gamma$의 $\zeta$에 대한 *age*라 하자. *Reid–Tai criterion*은 $V/G$의 regular locus의 모든 pluricanonical form이 resolution의 regular한 form으로 local하게 확장되는 것이, $\gamma\neq1$과 $\zeta$에 대한 모든 age가 $1$ 이상인 것과 동치라는 것이다. Quasi-reflection을 포함하는 경우에는 이들이 생성하는 normal subgroup $H$에 대하여 $V/H$가 smooth이므로, $V/G=(V/H)/(G/H)$에 이를 적용한다. $\overline{M}_g$에는 이 조건을 만족하지 않는 점이 있다. 

::: 예시 3
$g\geq4$이고 $(C,p)$를 automorphism이 trivial인 genus $g-1$의 smooth pointed curve, $(E,p)$를 $j$-invariant가 $0$인 타원곡선이라 하고 $X=C\cup_pE$라 하자. $\Aut(X)=\Aut(E,p)\cong\mathbb{Z}/6$이고, 그 generator $\gamma$는 $T_pE$에 primitive sixth root of unity $\zeta$로 act한다. 

$$T^1(X)=T^1(C,p)\oplus T^1(E,p)\oplus(T_pC\otimes T_pE)$$

에서 $\gamma$는 첫 항에 trivial하게, 마지막 항에 $\zeta$로 act한다. $\mathcal{T}_E\cong T_pE\otimes\mathcal{O}_E$이므로 $T^1(E,p)=H^1(E,\mathcal{T}_E(-p))\cong T_pE\otimes H^1(E,\mathcal{O}_E)$이고, $H^1(E,\mathcal{O}_E)$는 $H^0(E,\omega_E)$의 dual이므로 역시 $\zeta$로 act한다. 따라서 $T^1(E,p)$에는 $\zeta^2$으로 act한다. 두 좌표를 $u,v$라 하면 $\overline{M}_g$는 $[X]$의 근방에서 $\mathbb{C}^{3g-5}$와, $\mathbb{C}^2$를 $\gamma:(u,v)\mapsto(\zeta^2u,\zeta v)$로 나눈 것의 곱이다. 

$\gamma^3$은 $(u,v)\mapsto(u,-v)$이므로 quasi-reflection이고, 이것이 [명제 2](#prop2){: data-lid="uplge" }에서 $\Delta_1$을 따른 ramification을 주는 원소이다. $\gamma^3$으로 나눈 뒤의 좌표를 $u$와 $w=v^2$이라 하고 $\eta=\zeta^2$이라 하면, 남은 $\mathbb{Z}/3$의 generator는 $(u,w)\mapsto(\eta u,\eta w)$이다. 이는 quasi-reflection을 포함하지 않고 $\eta$에 대한 age는 $\frac{1}{3}+\frac{1}{3}=\frac{2}{3}<1$이다. 

확장되지 않는 form을 직접 볼 수 있다. $(\dd{u}\wedge\dd{w})^{\otimes3}$은 $\mathbb{Z}/3$에 의하여 보존되므로 quotient의 regular locus 위의 form을 정의한다. 원점을 blowup하고 $\mathbb{Z}/3$으로 나눈 resolution의 좌표는 $a=u^3$과 $b=w/u$이고 exceptional divisor는 $a=0$이다. $\dd{u}\wedge\dd{w}=u\dd{u}\wedge\dd{b}=\frac{1}{3u}\dd{a}\wedge\dd{b}$이므로 

$$(\dd{u}\wedge\dd{w})^{\otimes3}=\frac{1}{27a}(\dd{a}\wedge\dd{b})^{\otimes3}$$

이고, 이는 exceptional divisor를 따라 pole을 갖는다. 

$j(E)=1728$이면 $\Aut(E,p)\cong\mathbb{Z}/4$이고 generator는 $(u,v)\mapsto(-u,\sqrt{-1}v)$로 act한다. Quasi-reflection으로 나누면 $(u,w)\mapsto(-u,-w)$이고 그 age는 $1$이므로, 이 점에서는 모든 form이 확장된다. 
:::

이와 같은 점이 있음에도, $\overline{M}_g$ 전체에서 정의된 form에 대해서는 문제가 생기지 않는다. 다음은 Harris와 Mumford가 Reid–Tai criterion과 위와 같은 elliptic tail들의 근방에 대한 별도의 논증을 사용하여 얻은 것으로, 우리는 이를 증명하지 않고 사용한다. 

::: 정리 4 (Harris–Mumford)
$g\geq4$이고 $\widetilde{M}_g\rightarrow\overline{M}_g$를 resolution of singularities라 하자. 모든 $n\geq0$에 대하여 $\overline{M}_g^{\mathrm{reg}}$ 위의 $n$-canonical form은 $\widetilde{M}_g$ 위의 regular한 $n$-canonical form으로 확장된다. 즉 restriction은 isomorphism 

$$H^0(\widetilde{M}_g,nK_{\widetilde{M}_g})\cong H^0(\overline{M}_g^{\mathrm{reg}},nK_{\overline{M}_g})$$

을 정의한다. 
:::

$\overline{M}_g$는 normal이고 singular locus의 codimension은 $2$ 이상이다. 따라서 $nK_{\overline{M}_g}$가 Cartier이면 우변은 $\overline{M}_g$ 위의 line bundle $\mathcal{O}(nK_{\overline{M}_g})$의 section들의 공간이고, $\kappa(\overline{M}_g)$는 [명제 2](#prop2){: data-lid="4yby6" }의 class의 문제가 된다. 

## General type이 되는 조건

::: 명제 5
$g\geq4$이고 $D$를 boundary divisor를 component로 포함하지 않는 $\overline{\mathcal{M}}_g$의 effective divisor라 하자. $[D]=a\lambda-\sum_ib_i\delta_i$이고 모든 $b_i$가 양수라 하고 

$$m=\max\left(\frac{2}{b_0},\frac{3}{b_1},\frac{2}{b_2},\ldots,\frac{2}{b_{\lfloor g/2\rfloor}}\right)$$

이라 하자. $ma<13$이면 $\overline{M}_g$는 general type이고, $ma=13$이면 $\kappa(\overline{M}_g)\geq0$이다. 
:::
::: 증명
[명제 2](#prop2){: data-lid="844u9" }에 의하여 

$$\varpi^\ast K_{\overline{M}_g}=m[D]+(13-ma)\lambda+(mb_0-2)\delta_0+(mb_1-3)\delta_1+\sum_{i\geq2}(mb_i-2)\delta_i$$

이고 $\delta_i$들의 계수는 모두 $0$ 이상이다. $ma=13$이면 이는 effective $\mathbb{Q}$-divisor의 class이므로 어떤 $n\geq1$에 대하여 $H^0(\overline{M}_g,nK_{\overline{M}_g})\neq0$이고, [정리 4](#thm4){: data-lid="g4gux" }에 의하여 $P_n(\widetilde{M}_g)\neq0$이다. 

$ma<13$이라 하자. [§Mumford의 공식, ⁋따름정리 6](/ko/math/moduli_of_curves/mumford_formula#cor6){: data-lid="n8uxq" }에 의하여 $12\lambda=\kappa_1+\delta$이고, $\kappa_1$은 [§모듈라이 공간의 ample divisor, ⁋따름정리 9](/ko/math/moduli_of_curves/ample_divisors#cor9){: data-lid="l38hr" }에 의하여 $\overline{M}_g$ 위의 ample $\mathbb{Q}$-divisor class이다. 따라서 $\varpi^\ast K_{\overline{M}_g}$는 $\frac{13-ma}{12}\kappa_1$과 effective $\mathbb{Q}$-divisor의 합이고, 어떤 $N\geq1$에 대하여 $NK_{\overline{M}_g}$는 ample Cartier divisor $A$와 effective divisor의 합과 linearly equivalent하다. 그럼 $h^0(\overline{M}_g,nNK_{\overline{M}_g})\geq h^0(\overline{M}_g,nA)$이고, 우변은 $n$이 클 때 $n^{3g-3}$의 양의 상수배 이상이다. [정리 4](#thm4){: data-lid="xh9xs" }에 의하여 $P_{nN}(\widetilde{M}_g)$도 그러하므로 $\kappa(\overline{M}_g)=3g-3$이다. 
:::

$b_0$이 다른 $b_i$보다 충분히 작으면 $m=2/b_0$이고, 조건 $ma<13$은 $a/b_0<13/2$라는 것이다. 즉 slope가 canonical class의 slope $13/2$보다 작은 divisor를 찾으면 된다. 

::: 정리 6
$g+1$이 composite이라 하자. $g\geq24$이면 $\overline{M}_g$는 general type이고, $g=23$이면 $\kappa(\overline{M}_{23})\geq0$이다. 
:::
::: 증명
$g+1=(r+1)s$인 $r\geq1$, $s\geq2$를 택하고 $D=\overline{\mathcal{D}}^r_{g,g+r-s}$라 하자. [§모듈라이 공간의 effective divisor, ⁋정리 1](/ko/math/moduli_of_curves/brill_noether_divisors#thm1){: data-lid="pitxa" }과 [§모듈라이 공간의 effective divisor, ⁋정리 6](/ko/math/moduli_of_curves/brill_noether_divisors#thm6){: data-lid="08vvj" }에 의하여 이는 $0$이 아닌 effective divisor이고, 양의 상수배를 제외하면 $a=g+3$, $b_0=(g+1)/6$, $i\geq1$일 때 $b_i=i(g-i)$이다. $g\geq4$이면 $\frac{2}{b_0}=\frac{12}{g+1}\geq\frac{3}{g-1}=\frac{3}{b_1}$이고, $i\geq2$일 때 $\frac{2}{b_i}\leq\frac{1}{g-2}$이므로 $m=\frac{12}{g+1}$이다. 따라서

$$ma=\frac{12(g+3)}{g+1}=12+\frac{24}{g+1}$$

이고, 이는 $g\geq24$이면 $13$보다 작고 $g=23$이면 $13$이다. 이제 [명제 5](#prop5){: data-lid="4w7ez" }를 적용하면 된다. 
:::

이 정리의 증명에서 [정리 4](#thm4){: data-lid="017tp" }는 진술만 한 것이다. $h^0(\overline{M}_g^{\mathrm{reg}},nK_{\overline{M}_g})$가 $n^{3g-3}$의 속도로 증가한다는 것은 [정리 4](#thm4){: data-lid="uwh74" }와 관계없이 성립하고, [정리 4](#thm4){: data-lid="41my3" }는 이로부터 resolution에 대한 결론을 얻는 데에 필요하다. 

$g=23$에서는 $24=2\cdot12=3\cdot8=4\cdot6$이므로 $g^1_{12}$, $g^2_{17}$, $g^3_{20}$을 갖는 곡선들의 세 divisor가 있다. [명제 5](#prop5){: data-lid="p1rch" }의 증명에 의하면 어떤 $n\geq1$에 대하여, 이들 각각의 양의 상수배에 공통의 boundary divisor를 더한 것은 모두 $nK_{\overline{M}_{23}}$과 linearly equivalent하다. 따라서 이 가운데 둘이 서로 다르면 $nK_{\overline{M}_{23}}$이 일차독립인 두 section을 갖고 $\kappa(\overline{M}_{23})\geq1$이다. Eisenbud와 Harris는 $g^1_{12}$를 갖지만 $g^2_{17}$을 갖지 않는 genus $23$의 곡선이 존재함을 보여 이를 얻었고, 이후 Farkas는 세 divisor의 상대적인 위치로부터 $\kappa(\overline{M}_{23})\geq2$를 보였다. 

$g+1$이 prime이면 $\rho(g,r,d)=-1$인 divisor가 없으므로 다른 divisor가 필요하다. $g\geq24$이고 $g+1$이 prime이면 $g$는 짝수이고 $g\geq28$이다. $g=2k-2$라 하면 $\rho(g,1,k)=0$이므로 일반적인 곡선은 유한 개의 $g^1_k$를 갖고, 그 line bundle $\mathcal{L}$의 Petri map 

$$\mu_\mathcal{L}:H^0(C,\mathcal{L})\otimes H^0(C,\omega_C\otimes\mathcal{L}^\vee)\rightarrow H^0(C,\omega_C)$$

은 단사이다. $\mu_\mathcal{L}$이 단사가 아닌 degree $k$, $h^0(\mathcal{L})\geq2$인 $\mathcal{L}$을 갖는 smooth curve들의 locus의 codimension $1$인 component들의 closure를 $\overline{\mathcal{E}}_k$로 적고 *Petri divisor*라 부르자. 다음은 증명하지 않고 사용한다. 

::: 정리 7 (Eisenbud–Harris)
$k\geq3$이고 $g=2k-2$라 하자. $\overline{\mathcal{E}}_k$의 class는 양의 상수배를 제외하면 

$$(6k^2+k-6)\lambda-k(k-1)\delta_0-(2k-3)(3k-2)\delta_1-\sum_{i=2}^{k-1}b_i\delta_i$$

이고, 모든 $i\geq2$에 대하여 $b_i\geq(2k-3)(3k-2)$이다. 
:::

처음 두 계수의 비를 $k=3$, 즉 $g=4$에서 계산하면 $51:6=34:4$이다. 이는 [§Test curve와 Picard group, ⁋예시 10](/ko/math/moduli_of_curves/test_curves#ex10){: data-lid="ia6fj" }에서 두 $g^1_3$이 일치하는 곡선들의 divisor에 대하여 얻은 값과 같다. 

::: 정리 8 (Harris–Mumford, Eisenbud–Harris)
$g\geq24$이면 $\overline{M}_g$는 general type이다. 
:::
::: 증명
$g+1$이 composite이면 [정리 6](#thm6){: data-lid="br7xw" }이다. $g+1$이 prime이면 $g=2k-2$이고 $k\geq15$이다. [정리 7](#thm7){: data-lid="dke34" }의 divisor에 대하여 $(2k-3)(3k-2)\geq\frac{3}{2}k(k-1)$이므로 $m=\frac{2}{k(k-1)}$이고 

$$ma=\frac{2(6k^2+k-6)}{k(k-1)}=12+\frac{14k-12}{k(k-1)}$$

이다. 이것이 $13$보다 작다는 것은 $k^2-15k+12>0$이라는 것이고, 이는 $k\geq15$에서 성립한다. 따라서 [명제 5](#prop5){: data-lid="wmula" }를 적용할 수 있다. 
:::

역사적으로는 Harris와 Mumford가 홀수인 $g\geq25$에서, Harris가 짝수인 $g\geq40$에서 이를 증명하였고, Eisenbud와 Harris가 나머지 경우를 얻었다. $k=14$이면 $k^2-15k+12=-2$이므로, $g=26$에서 Petri divisor는 general type이라는 결론을 주지 않는다. 그러나 $27$은 composite이므로 이 경우는 [정리 6](#thm6){: data-lid="jnf1d" }에 포함된다. 

## 작은 genus와의 대비

$\overline{M}_g$의 일반적인 점을 지나는 rational curve가 존재하면 $\overline{M}_g$를 *uniruled*라 한다. Uniruled variety의 Kodaira dimension은 $-\infty$이다. $Y\times\mathbb{P}^1$로부터의 dominant이고 generically finite인 rational map이 존재하고, pluricanonical form의 pullback은 단사인데 $Y\times\mathbb{P}^1$은 $0$이 아닌 pluricanonical form을 갖지 않기 때문이다. Unirational이거나 rationally connected인 양의 차원의 variety는 uniruled이다. Rational curve를 찾지 않더라도 test curve의 degree로 같은 결론을 얻을 수 있다. 

::: 명제 9
$g\geq4$라 하자. Generic fiber가 smooth이고 $\frac{\delta\cdot B}{\lambda\cdot B}>\frac{13}{2}$인 test curve $B$들의 image가 $\mathcal{M}_g$의 dense subset을 덮으면 $\kappa(\overline{M}_g)=-\infty$이다. 
:::
::: 증명
$P_n(\widetilde{M}_g)\neq0$인 $n\geq1$이 존재한다 하자. $n$을 배수로 바꾸고 $\overline{M}_g^{\mathrm{reg}}$로 restrict하면 $nK_{\overline{M}_g}$는 effective Cartier divisor $F$와 linearly equivalent하다. 가정에 의하여 $F$에 포함되지 않는 $B$를 택할 수 있고, $\delta_1\cdot B\geq0$이므로 

$$0\leq F\cdot B=n\bigl(13\lambda\cdot B-2\delta\cdot B-\delta_1\cdot B\bigr)<0$$

이 되어 모순이다. 
:::

[§모듈라이 공간의 ample divisor, ⁋예시 16](/ko/math/moduli_of_curves/ample_divisors#ex16){: data-lid="lqdar" }과 [§모듈라이 공간의 effective divisor, ⁋예시 8](/ko/math/moduli_of_curves/brill_noether_divisors#ex8){: data-lid="wy399" }의 pencil들은 $g=4$와 $g=5$에서 slope가 $17/2$와 $8$이므로 이 가정을 만족한다. K3 surface 위의 곡선들은 더 높은 genus에서 이러한 family를 준다. 

::: 예시 10
$g\geq3$이라 하고, $S$를 $\Pic(S)=\mathbb{Z}H$이고 $H$가 very ample이며 $H^2=2g-2$인 K3 surface라 하자. $\lvert H\rvert$의 원소의 genus는 adjunction formula에 의하여 $g$이다. $\Pic(S)$가 $H$로 생성되므로 $\lvert H\rvert$의 원소는 모두 irreducible이다. $H$가 정의하는 embedding $S\subseteq\mathbb{P}^g$에 대하여 $K_S=0$이고 $c_2(S)=24$이므로 [\[교차이론\] §Dual variety와 class formula, ⁋정리 6](/ko/math/intersection_theory/dual_varieties#thm6){: data-lid="6vakx" }의 수는 $24+3(2g-2)>0$이다. 따라서 $S^\vee$는 hypersurface이고, 일반적인 접하는 hyperplane은 한 점에서만 $S$에 접한다. ([\[교차이론\] §Dual variety와 class formula, ⁋따름정리 3](/ko/math/intersection_theory/dual_varieties#cor3){: data-lid="q3ge1" }) 이 때 conormal variety에서 $S^\vee$로의 morphism은 birational이므로 표수 $0$에서 일반적인 점에서 unramified이고, 이는 접점에서 hyperplane section의 이차항이 nondegenerate라는 것이다. 즉 그 점은 node이고, 일반적인 pencil의 singular member는 node를 하나만 갖는다. $\rchi(\mathcal{O}_S)=2$, $c_2(S)=24$이므로 ([\[대수다양체\] §K3 Surfaces, ⁋정리 4](/ko/math/algebraic_varieties/k3_surfaces#thm4){: data-lid="kkjj9" }) [§Test curve와 Picard group, ⁋따름정리 3](/ko/math/moduli_of_curves/test_curves#cor3){: data-lid="pkmkv" }의 증명과 같이 이 pencil $B$에서 

$$\lambda\cdot B=g+1,\qquad\delta\cdot B=\delta_0\cdot B=24+(2g-2)+4(g-1)=6g+18$$

이고 그 slope는 

$$\frac{6g+18}{g+1}=6+\frac{12}{g+1}$$

이다. 이는 [§모듈라이 공간의 effective divisor, ⁋따름정리 7](/ko/math/moduli_of_curves/brill_noether_divisors#cor7){: data-lid="wluil" }의 slope와 같은 수이다. 즉 $g+1$이 composite일 때 Brill–Noether divisor $D$는 $D\cdot B=0$을 만족한다. 또 $K_{\overline{M}_g}\cdot B=13(g+1)-2(6g+18)=g-23$이므로, $B$의 slope가 $13/2$보다 큰 것은 $g<23$인 것과 같다. 

$g\geq3$인 polarized K3 surface들은 $19$차원의 family를 이루고 $\lvert H\rvert$의 차원은 $g$이므로, 이러한 곡선들이 $\mathcal{M}_g$의 dense subset을 이루려면 $19+g\geq3g-3$, 즉 $g\leq11$이어야 한다. Mukai는 일반적인 genus $g$의 곡선이 K3 surface에 놓이는 것이 $g\leq9$ 또는 $g=11$인 것과 동치임을 보였다. 따라서 $4\leq g\leq9$와 $g=11$에서 [명제 9](#prop9){: data-lid="iwq50" }로 $\kappa(\overline{M}_g)=-\infty$를 얻는다. $g=10$에서는 K3 surface에 놓이는 곡선들의 closure $\overline{\mathcal{K}}_{10}$이 divisor이다. 
:::

$K_{\overline{M}_g}\cdot B$의 부호가 $g=23$에서 바뀌는 것은 [정리 6](#thm6){: data-lid="eb6e4" }에서 $ma=13$이 되는 genus와 같다. Harris와 Morrison은 $\overline{\mathcal{M}}_g$의 모든 effective divisor의 slope가 $6+\frac{12}{g+1}$ 이상이라고 추정하였다. 이를 *slope conjecture*라 부른다. 만일 $4\leq g\leq22$에서 이것이 성립하면 $s_g>13/2$이다. 그런데 $n\geq1$에 대하여 $nK_{\overline{M}_g}$와 linearly equivalent한 effective divisor에서 boundary divisor를 빼면 slope가 $13/2$ 이하인 divisor를 얻으므로, 이 경우 $\kappa(\overline{M}_g)=-\infty$이다. 그러나 Farkas와 Popa는 $g=10$에서 

$$[\overline{\mathcal{K}}_{10}]=7\lambda-\delta_0-5\delta_1-9\delta_2-12\delta_3-14\delta_4-b_5\delta_5,\qquad b_5\geq6$$

임을 보였다. Slope는 $7$이고, 이는 추정된 하한 $6+\frac{12}{11}=\frac{78}{11}$보다 작다. [예시 10](#ex10){: data-lid="rb0jb" }의 pencil에 대하여 $\overline{\mathcal{K}}_{10}\cdot B=7\cdot11-78=-1<0$이고, 실제로 $B$는 $\overline{\mathcal{K}}_{10}$에 포함된다. 일반적으로 slope가 $6+\frac{12}{g+1}$보다 작은 divisor는 [§모듈라이 공간의 ample divisor, ⁋명제 15](/ko/math/moduli_of_curves/ample_divisors#prop15){: data-lid="8lw61" }에 의하여 이러한 pencil들을 모두 포함해야 한다. Farkas, Jensen, Payne은 $\mathbb{P}^6$으로의 degree $g+3$의 morphism의 image가 quadric에 포함되는 곡선들로부터 $g=22$와 $23$에서 $a/b_0$이 각각 

$$\frac{17121}{2636}=6.495\ldots,\qquad\frac{470749}{72725}=6.473\ldots$$

인 effective divisor를 구성하여, $\overline{M}_{22}$와 $\overline{M}_{23}$이 general type임을 증명하였다. 두 값은 모두 $13/2$보다 작고, $6+\frac{12}{23}$과 $6+\frac{12}{24}$보다도 작다. 

지금까지 알려진 것은 다음과 같다. $2\leq g\leq10$에서 $\overline{M}_g$는 Severi의 방법에 의하여 unirational이다. $g=12$는 Sernesi가, $g=11,13$은 Chang과 Ran이, $g=14$는 Verra가 unirational임을 보였고, Bruno와 Verra는 $\overline{M}_{15}$가 rationally connected임을 보였다. $g=16$에서는 Farkas와 Verra가 2026년의 preprint에서 $\overline{M}_{16}$이 uniruled임을 보였다. 이 결과들에 의하여 $2\leq g\leq16$에서 $\kappa(\overline{M}_g)=-\infty$이다. 한편 $g\geq24$이면 [정리 8](#thm8){: data-lid="brrsl" }에 의하여, $g=22,23$이면 위의 결과에 의하여 $\overline{M}_g$는 general type이다. $17\leq g\leq21$에서 $\overline{M}_g$의 Kodaira dimension은 알려져 있지 않다. 

$g\geq22$이면 $\overline{M}_g$는 uniruled가 아니므로, rational curve를 base로 갖는 nonconstant family의 원소들은 $M_g$의 어떤 dense open subset도 덮지 못한다. 특히 [예시 10](#ex10){: data-lid="8kj1g" }에서와 같이 surface 위의 linear system에서 nonconstant pencil을 택하는 방법으로는 일반적인 곡선을 얻을 수 없다. 

---

**참고문헌**

**[HMu]** J. Harris, D. Mumford, *On the Kodaira dimension of the moduli space of curves*, Inventiones Mathematicae 67, 1982.  
**[Har]** J. Harris, *On the Kodaira dimension of the moduli space of curves II: the even-genus case*, Inventiones Mathematicae 75, 1984.  
**[EH]** D. Eisenbud, J. Harris, *The Kodaira dimension of the moduli space of curves of genus ≥ 23*, Inventiones Mathematicae 90, 1987.  
**[Tai]** Y.-S. Tai, *On the Kodaira dimension of the moduli space of abelian varieties*, Inventiones Mathematicae 68, 1982.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[HMo]** J. Harris, I. Morrison, *Slopes of effective divisors on the moduli space of stable curves*, Inventiones Mathematicae 99, 1990.  
**[Muk]** S. Mukai, *Curves and K3 surfaces of genus eleven*, in *Moduli of vector bundles*, Marcel Dekker, 1996.  
**[Far1]** G. Farkas, *The geometry of the moduli space of curves of genus 23*, Mathematische Annalen 318, 2000.  
**[FP]** G. Farkas, M. Popa, *Effective divisors on $\overline{\mathcal{M}}_g$, curves on K3 surfaces, and the slope conjecture*, Journal of Algebraic Geometry 14, 2005.  
**[Far2]** G. Farkas, *Koszul divisors on moduli spaces of curves*, American Journal of Mathematics 131, 2009.  
**[Ver]** A. Verra, *Rational parametrizations of moduli spaces of curves*, in *Handbook of moduli, Vol. III*, International Press, 2013.  
**[FJP]** G. Farkas, D. Jensen, S. Payne, *The Kodaira dimension of $\overline{\mathcal{M}}_{22}$ and $\overline{\mathcal{M}}_{23}$*, Cambridge Journal of Mathematics 13, 2025.  
**[FV]** G. Farkas, A. Verra, *The moduli space of curves of genus 16 is uniruled*, arXiv:2610.12364, 2026.  
