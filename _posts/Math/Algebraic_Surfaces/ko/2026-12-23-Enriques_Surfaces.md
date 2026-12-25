---
title: "Enriques surface"
description: "Enriques surface의 Num이 U⊕(-E_8)임을 보이고, K3 double cover의 H² 안에서의 pullback lattice를 결정한다. 이로부터 모든 Enriques surface가 정확히 두 개의 double fiber를 갖는 genus 1의 fibration을 갖는다는 것을 증명하고, quadric의 double cover와 sextic surface로 주어지는 예를 계산한 뒤, K3 surface의 Torelli 정리로부터 Enriques surface의 period를 기술한다."
excerpt: "K3 double cover의 lattice, 두 double fiber를 갖는 genus 1의 fibration, projective model과 period"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/enriques_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 16

published: false
---

Enriques surface는 $q(X)=p_g(X)=0$이지만 rational이 아닌 surface의 첫 예로서 발견되었다. [§Kodaira dimension 0인 곡면, ⁋명제 6](/ko/math/algebraic_surfaces/kodaira_dimension_zero#prop6){: data-lid="xmoo6" }에 의하면 이들은 K3 surface를 fixed point가 없는 involution으로 나눈 것이다. 그러므로 Enriques surface에 대한 질문은 K3 surface와 그 위의 involution에 대한 질문으로 바뀌고, [§K3 surface의 lattice와 period](/ko/math/algebraic_surfaces/k3_lattices_and_periods){: data-lid="5t3tx" }의 결과들을 사용할 수 있다. 한편 Enriques surface에는 K3 surface에 없는 성질도 있다. K3 surface는 genus $1$의 fibration을 갖지 않을 수 있지만, 모든 Enriques surface는 이러한 fibration을 가지며 그 fiber 가운데 정확히 둘이 multiple fiber이다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이다. $X$를 Enriques surface, $\theta:\widetilde{X}\rightarrow X$를 K3 surface $\widetilde{X}$에 의한 universal cover, $\iota$를 그 deck transformation이라 하자. $\widetilde{X}$를 $X$의 *K3 cover*라 부른다. $0$이 아닌 $\eta\in H^0(\widetilde{X},K_{\widetilde{X}})$에 대하여 $\iota^\ast\eta=-\eta$이고, $\theta_\ast\mathcal{O}_{\widetilde{X}}=\mathcal{O}_X\oplus\mathcal{O}_X(K_X)$이다. ([§Kodaira dimension 0인 곡면, ⁋보조정리 4](/ko/math/algebraic_surfaces/kodaira_dimension_zero#lem4){: data-lid="0d7iy" }) 

## Picard group과 cohomology

::: 명제 1
$X$를 Enriques surface라 하자. 

1. $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$는 isomorphism이고, $H^2(X,\mathbb{Z})\cong\mathbb{Z}^{10}\oplus\mathbb{Z}/2$이다. Torsion subgroup은 $K_X$의 class로 생성된다. 
2. $\Num(X)$는 $H^2(X,\mathbb{Z})$를 torsion subgroup으로 나눈 것이고, $E_{10}=U\oplus(-E_8)$과 isometric하다. 특히 $\rho(X)=10$이다. 
:::
::: 증명
1. $q(X)=p_g(X)=0$이므로 exponential sequence에 의하여 $c_1$은 isomorphism이다. $b_1(X)=0$, $b_2(X)=10$이고 $H_1(X,\mathbb{Z})\cong\pi_1(X)\cong\mathbb{Z}/2$이므로, [\[대수적 위상수학\] §코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="rqhdj" }에 의하여 $H^2(X,\mathbb{Z})\cong\mathbb{Z}^{10}\oplus\mathbb{Z}/2$이다. $K_X\not\sim0$이고 $2K_X\sim0$이므로 $K_X$의 class는 torsion subgroup의 $0$이 아닌 원소이다. 
2. Poincaré duality에 의하여 intersection form은 $H^2(X,\mathbb{Z})$를 torsion으로 나눈 것 위의 unimodular form이다. 모든 class가 divisor의 class이므로, divisor가 $0$과 numerically equivalent한 것은 그 class가 torsion인 것과 같다. [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="zssq4" }에 의하여 signature는 $(1,9)$이다. 또 $K_X\equiv0$이므로 Riemann–Roch 정리는

    $$\rchi(\mathcal{O}_X(D))=1+\frac{1}{2}D^2\tag{1}$$

    이고, $D^2$은 언제나 짝수이다. 즉 $\Num(X)$는 signature $(1,9)$의 even unimodular lattice이고, $U\oplus(-E_8)$도 그러하다. [§K3 surface의 lattice와 period, ⁋정리 4](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm4){: data-lid="iwrlo" }에서 받아들인 분류에 의하여 둘은 isometric하다. 
:::

$\Num(X)$가 even이라는 것의 이유는 K3 surface의 경우와 다르다. $H^2(X,\mathbb{Z})/2H^2(X,\mathbb{Z})\rightarrow H^2(X,\mathbb{Z}/2)$는 단사이고 $K_X$의 class는 $2$로 나누어지지 않으므로, 그 reduction $w_2(X)$는 $0$이 아니다. 그럼에도 $D^2$이 짝수인 것은 $K_X$의 class가 torsion이어서 $K_X\cdot D=0$이기 때문이다. 

이제 $\theta^\ast$에 의하여 $\Num(X)$를 $\widetilde{X}$의 K3 lattice와 비교하자. Lattice $N$에 대하여 $N(2)$는 bilinear form에 $2$를 곱한 것이다. 

::: 명제 2
$X$를 Enriques surface, $\widetilde{X}$를 그 K3 cover라 하고, $H^2(\widetilde{X},\mathbb{Z})$에서 $\iota^\ast$의 eigenvalue가 $1$과 $-1$인 부분을 각각 $L_+$와 $L_-$라 하자. 

1. $\theta^\ast$는 isometry $\Num(X)(2)\cong L_+$를 정의한다. 따라서 $L_+\cong U(2)\oplus(-E_8)(2)$이고, $L_+\subseteq\operatorname{NS}(\widetilde{X})$이므로 $\rho(\widetilde{X})\geq10$이다. 
2. $L_-=L_+^\perp$의 signature는 $(2,10)$이고 $\operatorname{disc}(L_-)=\operatorname{disc}(L_+)=2^{10}$이다. 또 $T(\widetilde{X})\subseteq L_-$이다. 
3. $\delta^2=-2$인 $\delta\in L_-\cap\operatorname{NS}(\widetilde{X})$는 존재하지 않는다. 
:::
::: 증명
1. $\theta$의 degree가 $2$이므로 $\theta^\ast x\cdot\theta^\ast y=2(x\cdot y)$이고, $\theta^\ast K_X\sim0$이므로 $\theta^\ast$는 $\Num(X)$에서 정의되며 단사이다. $\theta\circ\iota=\theta$이므로 그 image는 $L_+$에 포함된다. 거꾸로 $x\in L_+$라 하자. $x\cdot\eta=\iota^\ast x\cdot\iota^\ast\eta=-x\cdot\eta$이므로 $x\cdot\eta=0$이고, $x\in\operatorname{NS}(\widetilde{X})$이다. $x$를 class로 갖는 line bundle을 $\mathcal{M}$이라 하면 $\Pic(\widetilde{X})\cong\operatorname{NS}(\widetilde{X})$이므로 isomorphism $u:\iota^\ast\mathcal{M}\rightarrow\mathcal{M}$이 존재한다. $u\circ\iota^\ast u:\mathcal{M}\rightarrow\mathcal{M}$은 상수를 곱하는 것이므로, $u$를 상수배로 바꾸어 이를 $\id$라 할 수 있다. 그럼 $u$는 $\iota$의 $\widetilde{X}$ 위의 작용을 $\mathcal{M}$으로 lift하고, $\iota$는 fixed point를 갖지 않으므로 $\mathcal{M}$은 $X$ 위의 line bundle의 pullback이다. 즉 $x\in\theta^\ast\Num(X)$이다. 
2. $L_-=L_+^\perp$인 것은 $\iota^\ast$가 order $2$인 isometry라는 것에서 나온다. $H^2(\widetilde{X},\mathbb{Z})$의 signature는 $(3,19)$이고 $L_+$의 signature는 $(1,9)$이므로 $L_-$의 signature는 $(2,10)$이다. $L_+$는 $\iota^\ast-\id$의 kernel이므로 primitive이고, unimodular lattice의 primitive sublattice와 그 orthogonal complement의 discriminant는 같다. $L_+\subseteq\operatorname{NS}(\widetilde{X})$이므로 $T(\widetilde{X})\subseteq L_+^\perp=L_-$이다. 
3. 이러한 $\delta$가 있다고 하자. $\widetilde{X}$ 위의 Riemann–Roch 정리에 의하여 $\delta$와 $-\delta$ 가운데 하나는 effective이다. $\iota^\ast\delta=-\delta$이고 $\iota^\ast$는 effective class를 effective class로 보내므로 $\delta$와 $-\delta$가 모두 effective이다. 그 합은 $0$과 linearly equivalent한 effective divisor이므로 $0$이고, $\delta=0$이 되어 모순이다. 
:::

첫째 결과에서 $L_+$의 두 원소의 intersection number는 언제나 짝수이고, $L_+$의 원소의 제곱은 $4$의 배수이다. 

$X$를 다른 표수에서 정의할 때에는 cover에 대한 이 설명이 달라진다. 표수가 $2$인 algebraically closed field 위에서 Enriques surface는 $K_X\equiv0$, $b_2(X)=10$인 surface로 정의하며, $\Pic(X)$에서 numerically trivial한 부분에 해당하는 group scheme은 order가 $2$이지만 $\mathbb{Z}/2$, $\mu_2$, $\alpha_2$의 세 경우가 모두 나타난다. 이에 따라 $K_X\sim0$일 수 있고, 뒤의 두 경우에는 $h^1(X,\mathcal{O}_X)=1$이다. Canonical double cover는 $\mu_2$의 경우에만 étale이고 나머지 두 경우에는 purely inseparable이다. 우리는 $\mathbb{C}$ 위의 surface만을 다룬다. 

::: 명제 3
$X$를 Enriques surface, $H$를 $X$ 위의 ample divisor라 하자. 

1. $X$ 위의 irreducible curve $C$는 $C^2\geq0$을 만족하거나 $(-2)$-curve이다. 
2. $C$가 $(-2)$-curve이면 $\theta^{-1}(C)$는 서로 만나지 않는 두 $(-2)$-curve의 합집합이고, $\iota$는 이 둘을 바꾼다. 
3. $D$가 $D^2\geq0$, $D\not\equiv0$인 divisor라 하자. $D\cdot H\neq0$이고, $D\cdot H>0$이면 $D$와 $D+K_X$는 모두 effective divisor와 linearly equivalent하다. 
:::
::: 증명
1. $K_X\equiv0$이므로 $2p_a(C)-2=C^2$이고 $p_a(C)\geq0$이다. $C^2<0$이면 $p_a(C)=0$, $C^2=-2$이고 $C\cong\mathbb{P}^1$이다. ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="lrg8v" }) 
2. $\mathbb{P}^1$은 simply connected이므로 étale double cover $\theta^{-1}(C)\rightarrow C$는 trivial이다. 두 component는 $\mathbb{P}^1$과 isomorphic하고 $\widetilde{X}$는 K3 surface이므로 이들은 $(-2)$-curve이다. 
3. $D\cdot H=0$이면 Hodge index 정리에 의하여 $D^2<0$이므로 $D\cdot H\neq0$이다. $D\cdot H>0$이라 하자. 식 (1)과 Serre duality에 의하여 $h^0(D)+h^0(K_X-D)\geq1$이다. $(K_X-D)\cdot H<0$이므로 $h^0(K_X-D)=0$이고 $h^0(D)\geq1$이다. $D+K_X$는 $D$와 numerically equivalent하므로 같은 논증이 적용된다. 
:::

셋째 결과에 의하여 $\Num(X)$의 이러한 class는 $X$ 위의 linear equivalence class로 정확히 두 개의 effective lift를 갖는다. 이 둘이 다음 절에서 두 multiple fiber가 된다. 

## Genus 1의 fibration

$\varphi:X\rightarrow B$가 fibration이면 $g(B)\leq q(X)=0$이므로 $B\cong\mathbb{P}^1$이다. ([§곡선 위의 fibration, ⁋명제 24](/ko/math/algebraic_surfaces/fibrations#prop24){: data-lid="axguw" }) 우선 genus $1$의 fibration이 주어졌을 때 그 multiple fiber를 결정하자. [§곡선 위의 fibration, ⁋정의 9](/ko/math/algebraic_surfaces/fibrations#def9){: data-lid="up8cp" }와 같이 multiplicity가 $m$인 fiber를 $mD$로 적는다. 

::: 정리 4
$X$를 Enriques surface, $\varphi:X\rightarrow\mathbb{P}^1$을 genus $1$의 fibration이라 하자. 그럼 $\varphi$는 정확히 두 개의 multiple fiber를 갖고, 그 multiplicity는 모두 $2$이다. 이들을 $2D_1$과 $2D_2$라 하면

$$K_X\sim D_1-D_2$$

이다. 
:::
::: 증명
$F$를 fiber라 하자. $X$ 위의 모든 curve $C$에 대하여 $K_X\cdot C=0$이므로 $\varphi$는 relatively minimal이다. ([§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="kqt7b" }) $F^2=0$이므로 식 (1)에 의하여 $\rchi(\mathcal{O}_X(-F))=1$이고 $h^0(-F)=0$이므로 $h^0(K_X+F)=h^2(-F)\geq1$이다. Effective divisor $N\sim K_X+F$를 택하자. $N\cdot F=0$이므로 $N$의 component들은 모두 fiber에 포함되고, fiber의 모든 component $C$에 대하여 $N\cdot C=0$이다. 따라서 [§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="r6p3b" }에 의하여 $N$에서 한 fiber $F_p$에 포함되는 부분은 $F_p$의 유리수배이다. $F_p=mD$라 하면 $D$의 계수들의 최대공약수가 $1$이므로 이 부분은 $D$의 정수배이다. 

$\varphi$의 multiple fiber들을 $m_iD_i$, $1\leq i\leq s$라 하자. $\mathbb{P}^1$의 두 점은 서로 linearly equivalent하므로, 정수 $a\geq0$과 $0\leq k_i<m_i$에 대하여

$$K_X+F\sim aF+\sum_{i=1}^sk_iD_i$$

이다. 이를 $D_i$로 제한하자. $\mathcal{O}_X(F)$와 $j\neq i$에 대한 $\mathcal{O}_X(D_j)$는 $D_i$에서 trivial이고, [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="bnfzl" }에 의하여 $\mathcal{O}_X(K_X)\vert_{D_i}\cong\mathcal{O}_X((m_i-1)D_i)\vert_{D_i}$이다. [§곡선 위의 fibration, ⁋정리 11](/ko/math/algebraic_surfaces/fibrations#thm11){: data-lid="3h9qd" }에 의하여 $\mathcal{O}_X(D_i)\vert_{D_i}$의 order는 $m_i$이므로 $k_i=m_i-1$이다. 한편 $2K_X\sim0$이므로 $m_i$는 $2(m_i-1)$을 나누고, 따라서 $2$를 나눈다. 즉 모든 $m_i$는 $2$이고 $k_i=1$이다. 

$D_i\equiv\frac{1}{2}F$이고 $K_X\equiv0$이므로 $a-1+\frac{s}{2}=0$, 곧 $s=2(1-a)$이다. $a\geq0$이므로 $(a,s)$는 $(1,0)$이거나 $(0,2)$인데, 첫째 경우에는 $K_X\sim0$이 되어 모순이다. 따라서 $s=2$이고 $K_X\sim D_1+D_2-F\sim D_1+D_2-2D_2=D_1-D_2$이다. 
:::

이러한 $D_1$과 $D_2$를 $\varphi$의 *half-fiber*라 부른다. [정리 4](#thm4){: data-lid="0w2x8" }에 의하여 둘은 numerically equivalent하지만 linearly equivalent하지 않다. 

거꾸로 half-fiber가 될 수 있는 class로부터 fibration을 만들어 보자. $D^2=0$인 divisor $D$에서 식 (1)은 $h^0(nD)\geq1$만을 주므로, $\lvert2D\rvert$이 pencil이라는 것은 $X$ 위의 Riemann–Roch 정리만으로는 알 수 없다. 이는 K3 cover에서 볼 수 있다. 

::: 정리 5
$X$를 Enriques surface, $D$를 $X$ 위의 nef divisor라 하고, $D^2=0$이며 $D$의 class가 $\Num(X)$에서 primitive라 하자. 그럼 다음이 성립한다. 

1. $h^0(X,D)=h^0(X,D+K_X)=1$이고 $h^0(X,2D)=2$이다. 
2. $\lvert2D\rvert$은 base point를 갖지 않고 genus $1$의 fibration $\varphi:X\rightarrow\mathbb{P}^1$을 정의한다. 그 half-fiber는 $\lvert D\rvert$의 유일한 원소 $D_1$과 $\lvert D+K_X\rvert$의 유일한 원소 $D_2$이다. 
3. $\lvert\theta^\ast D\rvert$는 genus $1$의 fibration $\widetilde{\varphi}:\widetilde{X}\rightarrow\mathbb{P}^1$을 정의하고, 적당한 좌표에서 다음의 diagram이 commute한다. 

{% diagram Math/Algebraic_Surfaces/Enriques_Surfaces-1.svg width="19.99em" alt="Enriques surface X와 K3 cover의 genus 1의 fibration 사이의 commutative diagram" %}

:::
::: 증명
$\widetilde{D}=\theta^\ast D$는 nef이고 $\widetilde{D}^2=0$이다. $D$의 class가 primitive이므로 [명제 2](#prop2){: data-lid="wziq7" }에 의하여 $\widetilde{D}$의 class는 $L_+$에서 primitive이고, $L_+$는 $H^2(\widetilde{X},\mathbb{Z})$의 primitive sublattice이므로 $\widetilde{D}$의 class는 $H^2(\widetilde{X},\mathbb{Z})$에서도 primitive이다. 따라서 [§K3 surface의 lattice와 period, ⁋명제 20](/ko/math/algebraic_surfaces/k3_lattices_and_periods#prop20){: data-lid="xcww4" }에 의하여 $\lvert\widetilde{D}\rvert$는 fiber의 class가 $\widetilde{D}$인 genus $1$의 fibration $\widetilde{\varphi}:\widetilde{X}\rightarrow\mathbb{P}^1$을 정의하고, $h^0(\widetilde{X},\widetilde{D})=2$이다. 

$\theta_\ast\mathcal{O}_{\widetilde{X}}=\mathcal{O}_X\oplus\mathcal{O}_X(K_X)$이므로

$$H^0(\widetilde{X},\widetilde{D})=H^0(X,D)\oplus H^0(X,D+K_X)$$

이고, 이는 $\iota$의 작용의 eigenvalue가 $1$과 $-1$인 부분으로의 분해이다. $X$ 위의 ample divisor $H$를 택하자. $D$는 nef이고 $D\not\equiv0$이므로 [명제 3](#prop3){: data-lid="3pnvb" }에 의하여 $D\cdot H>0$이고, 우변의 두 항은 모두 $0$이 아니다. 따라서 두 항은 모두 $1$차원이다. 이들의 generator를 각각 $s$와 $s'$이라 하고, $s$와 $s'$이 정의하는 $X$ 위의 divisor를 각각 $D_1\sim D$와 $D_2\sim D+K_X$라 하자. 

$\widetilde{\varphi}=[s:s']$이다. $H^0(\widetilde{X},2\widetilde{D})=H^0(\mathbb{P}^1,\mathcal{O}(2))$는 $s^2,ss',s'^2$으로 생성되고, 그 $\iota$-invariant part가 $H^0(X,2D)$이므로 $H^0(X,2D)=\langle s^2,s'^2\rangle$이다. $\lvert\widetilde{D}\rvert$가 base point를 갖지 않으므로 $s$와 $s'$은 common zero를 갖지 않고, $\lvert2D\rvert$도 base point를 갖지 않는다. 이는 morphism $\varphi=[s^2:s'^2]$을 정의하고, 주어진 diagram은 commute한다. 

$\varphi$가 fibration임을 보이자. $\widetilde{\varphi}\circ\iota=[s:-s']$이다. $c\neq0,\infty$에 대하여 $\theta^{-1}(\varphi^{-1}(c))$는 $c$의 두 제곱근 위의 $\widetilde{\varphi}$의 fiber들의 합집합이고 $\iota$는 이 둘을 바꾸므로, $\varphi^{-1}(c)$는 $\widetilde{\varphi}$의 한 fiber와 isomorphic하다. 따라서 이는 connected이고, [§곡선 위의 fibration, ⁋명제 4](/ko/math/algebraic_surfaces/fibrations#prop4){: data-lid="o6cqd" }에 의하여 $\varphi$는 genus $1$의 fibration이다. $s^2=0$과 $s'^2=0$이 정의하는 fiber는 각각 $2D_1$과 $2D_2$이고, $D_1$과 $D_2$의 class가 primitive이므로 그 multiplicity는 $2$이다. [정리 4](#thm4){: data-lid="ugqv9" }에 의하여 이들이 multiple fiber의 전부이다. 
:::

따라서 fibration의 존재는 $\Num(X)$에서 primitive nef class를 찾는 문제가 되고, 이는 $\Num(X)\cong U\oplus(-E_8)$이라는 것으로부터 언제나 가능하다. 

::: 따름정리 6
$X$를 Enriques surface라 하자. 

1. $X$는 genus $1$의 fibration을 갖는다. 
2. $X$의 모든 genus $1$의 fibration은 그 half-fiber $D$에 대하여 [정리 5](#thm5){: data-lid="h07la" }에서와 같이 $\lvert2D\rvert$이 정의하는 것이고, $D$의 class는 $\Num(X)$에서 primitive이다. 
3. $X$의 어떤 genus $1$의 fibration도 section을 갖지 않는다. 
:::
::: 증명
1. $H$를 ample divisor라 하고, $\mathcal{C}$를 $y^2>0$, $y\cdot H>0$인 $y\in\Num(X)\otimes\mathbb{R}$들의 집합이라 하자. $(-2)$-curve $C$에 대하여 $s_C(y)=y+(y\cdot C)C$는 $\Num(X)$의 isometry이고, $C^2<0$이므로 $s_C$가 고정하는 hyperplane $C^\perp$는 $\mathcal{C}$와 만난다. 따라서 $s_C$는 $\mathcal{C}$와 그 closure $\overline{\mathcal{C}}$를 보존한다. 이들이 생성하는 group을 $W$라 하자. 

    $U\oplus(-E_8)$은 제곱이 $0$인 primitive 원소를 가지므로, 이에 해당하는 $\Num(X)$의 원소를 $x$라 하고 필요하면 부호를 바꾸어 $x\in\overline{\mathcal{C}}$라 하자. 모든 $w\in W$에 대하여 $w(x)$는 $\overline{\mathcal{C}}$의 $0$이 아닌 원소이므로 $w(x)\cdot H$는 양의 정수이다. 이 값을 가장 작게 하는 $w(x)$를 $e$라 하자. $(-2)$-curve $C$에 대하여 $e\cdot C<0$이면 $s_C(e)\cdot H=e\cdot H+(e\cdot C)(C\cdot H)<e\cdot H$이므로 모순이다. 그 밖의 irreducible curve $C$는 [명제 3](#prop3){: data-lid="xez98" }에 의하여 $C^2\geq0$이므로 그 class가 $\overline{\mathcal{C}}$에 속하고, $e\cdot C\geq0$이다. 따라서 $e$는 primitive nef class이고, [정리 5](#thm5){: data-lid="81o08" }를 적용할 수 있다. 
2. $\varphi$의 half-fiber를 $D_1$이라 하면 $D_1$은 nef이고 $D_1^2=0$이다. 그 class를 $ke$로 적자. 여기에서 $k\geq1$이고 $e$는 primitive이다. $e$는 nef이므로 [정리 5](#thm5){: data-lid="uy4g2" }에 의하여 fiber의 class가 $2e$인 fibration $\psi$를 얻는다. $\varphi$의 fiber $F$에 대하여 $F\cdot2e=0$이고 $2e$는 nef이므로 $F$의 모든 component는 $\psi$에 의하여 한 점으로 보내지고, $F$는 connected이므로 $\psi$의 한 fiber에 포함된다. 같은 이유로 $\psi$의 fiber는 $\varphi$의 한 fiber에 포함된다. 따라서 $\varphi$와 $\psi$의 general fiber들은 같고, $2ke=F=2e$에서 $k=1$이다. $\lvert2D_1\rvert$이 정의하는 fibration은 $\varphi$와 같은 fiber들을 가지므로 $\varphi$ 자신이다. 
3. Fiber $F$와 half-fiber $D$에 대하여 $F\equiv2D$이므로 모든 curve $C$에 대하여 $F\cdot C=2(D\cdot C)$는 짝수이다. Section의 image $C$는 $F\cdot C=1$을 만족하므로 존재하지 않는다. 
:::

K3 surface에서 genus $1$의 fibration의 존재는 $\operatorname{NS}$에 달려 있고, 가령 $\rho=1$이면 이러한 fibration은 존재하지 않는다. Enriques surface에서는 $\Num(X)$가 언제나 $U\oplus(-E_8)$이므로 그러한 예외가 없다. 

## Projective model

[정리 5](#thm5){: data-lid="2yzf6" }의 fibration 두 개를 함께 사용하면 $\widetilde{X}$를 $\mathbb{P}^1\times\mathbb{P}^1$의 double cover로 나타낼 수 있다. $D_1\cdot D_2=1$인 half-fiber를 사용하자. 여기에서 $D_1$과 $D_2$는 서로 다른 두 fibration의 half-fiber이고, 위에서와 같이 한 fibration의 두 half-fiber가 아니다. 

::: 명제 7
$X$를 Enriques surface라 하고, $D_1$과 $D_2$가 $D_1^2=D_2^2=0$, $D_1\cdot D_2=1$인 nef divisor라 하자. $D_1\cdot C=D_2\cdot C=0$인 $(-2)$-curve $C$가 존재하지 않는다고 가정하자. $\lvert\theta^\ast D_i\rvert$가 정의하는 fibration을 $\widetilde{\varphi}_i$라 하면

$$q=(\widetilde{\varphi}_1,\widetilde{\varphi}_2):\widetilde{X}\rightarrow\mathbb{P}^1\times\mathbb{P}^1$$

은 bidegree $(4,4)$인 smooth curve를 branch curve로 갖는 finite double cover이다. $\mathbb{P}^1\times\mathbb{P}^1$의 적당한 affine coordinate $(s,t)$에 대하여 $\widetilde{X}$는 $w^2=f(s,t)$로 주어지고, $f(-s,-t)=f(s,t)$이며

$$\iota(s,t,w)=(-s,-t,-w)$$

이다. 또 $f$가 정의하는 branch curve는 네 점 $\{0,\infty\}\times\{0,\infty\}$를 지나지 않는다. 
:::
::: 증명
$D_1\cdot D_2=1$이므로 두 class는 모두 primitive이다. $\mathbb{P}^1\times\mathbb{P}^1$의 두 fiber의 class를 $h_1,h_2$라 하면 $q^\ast h_i=\theta^\ast D_i$이고, $(\theta^\ast D_1+\theta^\ast D_2)^2=2(D_1+D_2)^2=4$, $(h_1+h_2)^2=2$이므로 $q$는 degree $2$이다. $q$가 irreducible curve $\widetilde{C}$를 한 점으로 보낸다고 하고 $C=\theta(\widetilde{C})$라 하자. $\theta^\ast D_i\cdot\widetilde{C}=0$이므로 $D_i\cdot C=0$이다. $(D_1+D_2)^2=2>0$이므로 Hodge index 정리에 의하여 $C^2<0$이고, [명제 3](#prop3){: data-lid="wl8og" }에 의하여 $C$는 $(-2)$-curve가 되어 가정에 모순이다. 따라서 $q$는 finite이다. 

$\widetilde{X}$와 $\mathbb{P}^1\times\mathbb{P}^1$이 smooth이므로 $q$는 flat이고, 어떤 line bundle $\mathcal{L}$과 $f\in H^0(\mathcal{L}^{\otimes2})$에 대하여 $\widetilde{X}$는 $w^2=f$로 주어진다. $\widetilde{X}$가 smooth이므로 branch curve $\{f=0\}$도 smooth이다. $\dd{s}\wedge\dd{t}/w$ 꼴의 local generator를 비교하면 $\mathcal{O}(K_{\widetilde{X}})\cong q^\ast(\mathcal{O}(-2,-2)\otimes\mathcal{L})$이고, $K_{\widetilde{X}}\sim0$이며 $q^\ast$는 $\Num$에서 단사이므로 $\mathcal{L}\cong\mathcal{O}(2,2)$이다. 

[정리 5](#thm5){: data-lid="zpeyk" }의 증명에서 $\widetilde{\varphi}_i$를 $\iota$의 eigenvector $s_i,s_i'$으로 나타내었으므로, 좌표 $s=s_1/s_1'$, $t=s_2/s_2'$에 대하여 $q\circ\iota=\tau\circ q$, $\tau(s,t)=(-s,-t)$이다. $\tau$의 네 fixed point 가운데 하나가 branch curve에 속하면 그 위의 유일한 점이 $\iota$에 의하여 고정되므로 모순이다. $\tau$가 branch curve를 보존하므로 $f(-s,-t)=\pm f(s,t)$이고, $f(0,0)\neq0$이므로 부호는 $+$이다. 그럼 $\tau$의 lift는 $(s,t,w)\mapsto(-s,-t,\pm w)$의 둘뿐이고, 부호가 $+$인 것은 $(0,0)$ 위의 점을 고정하므로 $\iota$는 다른 하나이다. 
:::

거꾸로 이러한 $f$로부터 Enriques surface를 얻는다. $f$의 bidegree가 $(4,4)$이고 $f(-s,-t)=f(s,t)$이면 $f$는 $0\leq i,j\leq4$이고 $i+j$가 짝수인 $13$개의 monomial $s^it^j$의 일차결합이다. 이들의 linear system은 $1,s^4,t^4,s^4t^4$을 포함하므로 base point를 갖지 않고, 일반적인 $f$는 smooth curve를 정의하며 네 점 $\{0,\infty\}\times\{0,\infty\}$를 지나지 않는다. 이 때 $\widetilde{X}=\{w^2=f\}$는 $\dd{s}\wedge\dd{t}/w$가 어디에서도 $0$이 되지 않으므로 $K_{\widetilde{X}}\sim0$이고, $H^1(\mathcal{O}_{\widetilde{X}})=H^1(\mathcal{O})\oplus H^1(\mathcal{O}(-2,-2))=0$이므로 K3 surface이다. ([§Kodaira dimension 0인 곡면, ⁋정리 3](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm3){: data-lid="cnkfm" }) $\iota(s,t,w)=(-s,-t,-w)$의 fixed point는 네 점 위에서 $w=0$인 점이어야 하므로 존재하지 않고, $X=\widetilde{X}/\iota$는 Enriques surface이다. $s$와 $t$를 각각 상수배로 바꾸고 $f$를 상수배로 바꾸는 것은 $X$를 바꾸지 않으므로, 이 family는 $13-3=10$개의 parameter를 갖는다. 

$\tau$-invariant인 $\mathcal{O}(2,2)$의 section은 $1,st,s^2,t^2,s^2t^2$이고, 이들은 $\mathbb{P}^1\times\mathbb{P}^1$을 $\mathbb{P}^4$의 quartic surface

$$\x_0\x_4=\x_1^2=\x_2\x_3$$

으로 보낸다. 이는 $(\mathbb{P}^1\times\mathbb{P}^1)/\tau$와 isomorphic하고, $X$는 이 surface의 double cover이다. 

::: 예시 8
$c\in\mathbb{C}$에 대하여 $f(s,t)=(1+s^4)(1+t^4)+cs^2t^2$이라 하자. $f$는 $s$를 $1/s$로, 또는 $t$를 $1/t$로 바꾸어도 보존되므로 ($\mathcal{O}(4,4)$의 section으로서), $\{f=0\}$이 smooth인지는 affine coordinate $(s,t)$에서 확인하면 충분하다. 

$$\frac{\partial f}{\partial s}=4s^3(1+t^4)+2cst^2,\qquad\frac{\partial f}{\partial t}=4t^3(1+s^4)+2cs^2t$$

이다. $s=0$이면 둘째 식에서 $t=0$이고 $f=1$이므로 singular point가 아니며, $t=0$일 때도 같다. $st\neq0$이면 $2s^2(1+t^4)=-ct^2$, $2t^2(1+s^4)=-cs^2$이고, 두 식을 곱하면 $(1+s^4)(1+t^4)=c^2/4$이다. $f=0$에 대입하면 $c=0$이거나 $s^2t^2=-c/4$이다. 둘째 경우에 첫 식으로부터 $2s^2=-ct^2/2$이고, 이를 $s^2t^2=-c/4$와 비교하면 $t^4=1$이며 같은 방법으로 $s^4=1$이므로 $c^2=16$이다. 따라서 $c\neq0,\pm4$이면 $\{f=0\}$은 smooth이고, $f$는 Enriques surface $X$를 정의한다. 

$\widetilde{\varphi}_1(s,t,w)=s$의 fiber는 $w^2=(1+s^4)t^4+cs^2t^2+(1+s^4)$이다. 우변의 $t$에 대한 discriminant는

$$16(1+s^4)^2\bigl(4(1+s^4)^2-c^2s^4\bigr)^2$$

이므로 singular fiber는 $1+s^4=0$인 네 점과 $2(1+s^4)=\pm cs^2$인 여덟 점 위에 있다. 첫째 경우의 fiber는 $w^2=cs^2t^2$이고, 둘째 경우의 fiber는 $w^2=(1+s^4)(t^2\pm1)^2$이다. 즉 $12$개의 singular fiber는 모두 $w=\pm g(t)$의 꼴의 두 rational curve가 두 점에서 만나는 것이고, 그 Euler number는 $2$이므로 합은 $24=e(\widetilde{X})$이다. 

$\varphi_1:X\rightarrow\mathbb{P}^1$은 $s^2$으로 주어지고, $\iota$는 $s$ 위의 fiber와 $-s$ 위의 fiber를 바꾼다. 따라서 $\varphi_1$은 $s^2$에 대한 여섯 점 위에서 두 $(-2)$-curve가 두 점에서 만나는 fiber를 갖고, 그 Euler number의 합은 $12=e(X)$이다. 두 half-fiber는 $s=0$과 $s=\infty$에서 $w^2=1+t^4$을 $(t,w)\mapsto(-t,-w)$로 나눈 smooth curve이다. $t$에 대해서도 마찬가지이고, $\varphi_1$의 fiber의 component인 $(-2)$-curve $C$는 $D_1\cdot C=0$, $D_2\cdot C=1$을 만족하므로 두 fibration에서 얻는 $(-2)$-curve들은 서로 다르다. 그러므로 $X$는 적어도 $24$개의 $(-2)$-curve를 포함한다. 
:::

서로 다른 세 fibration의 half-fiber를 사용하면 Enriques가 발견한 $\mathbb{P}^3$의 sextic surface를 얻는다. 

::: 예시 9
$(\mathbb{P}^1)^3$의 affine coordinate를 $(s,t,u)$라 하고, tridegree $(2,2,2)$인 polynomial $f$가 $f(-s,-t,-u)=f(s,t,u)$를 만족한다고 하자. 즉 $f$는 $0\leq i,j,k\leq2$이고 $i+j+k$가 짝수인 $14$개의 monomial $s^it^ju^k$의 일차결합이다. 이들은 지수가 모두 $0$이거나 $2$인 $8$개의 monomial을 포함하므로 base point를 갖지 않고, 일반적인 $f$에 대하여 $\widetilde{X}=\{f=0\}$은 smooth surface이며 $\{0,\infty\}^3$의 여덟 점을 지나지 않는다. Adjunction formula에 의하여 $K_{\widetilde{X}}\sim0$이고, exact sequence

$$0\rightarrow\mathcal{O}(-2,-2,-2)\rightarrow\mathcal{O}\rightarrow\mathcal{O}_{\widetilde{X}}\rightarrow0$$

에서 $H^1(\mathcal{O}_{\widetilde{X}})=0$이다. 따라서 $\widetilde{X}$는 K3 surface이고, $\iota(s,t,u)=(-s,-t,-u)$는 fixed point를 갖지 않으므로 $X=\widetilde{X}/\iota$는 Enriques surface이다. 

$\y_0=1$, $\y_1=tu$, $\y_2=su$, $\y_3=st$는 $\iota$-invariant인 $\mathcal{O}(1,1,1)$의 section이다. 이들의 common zero는 모두 $\{0,\infty\}^3$에 속하므로 이는 morphism $X\rightarrow\mathbb{P}^3$을 정의한다. $s^2=\y_2\y_3/\y_0\y_1$이고 $t^2,u^2$도 이와 같은 식을 가지므로, 일반적인 점에서 $(\y_0:\y_1:\y_2:\y_3)$은 $(s,t,u)$를 부호 $\pm$를 제외하고 결정하고, 이 morphism은 $X$에서 그 image로의 birational morphism이다. $f$에서 $s^2,t^2,u^2,s^2t^2u^2$의 계수를 $e_1,e_2,e_3,e_0$이라 하고 나머지 $10$개의 monomial을 $\y_i\y_j/\y_0^2$으로 적으면, $f=0$은 다음의 식

$$\y_0\y_1\y_2\y_3Q(\y)+e_1\y_0^2\y_2^2\y_3^2+e_2\y_0^2\y_1^2\y_3^2+e_3\y_0^2\y_1^2\y_2^2+e_0\y_1^2\y_2^2\y_3^2=0$$

이 된다. 여기에서 $Q$는 임의의 quadratic form이다. $\mathcal{O}(1,1,1)$을 $\widetilde{X}$로 제한한 것의 self-intersection은 $(h_1+h_2+h_3)^2(2h_1+2h_2+2h_3)=12$이므로 image의 degree는 $12/2=6$이고, 따라서 이 sextic이 $X$의 image이다. $\mathcal{O}(1,1,1)$은 ample이므로 $X\rightarrow\mathbb{P}^3$은 image 위로의 finite morphism이고, $X$는 이 sextic surface의 normalization이다. 

각 항은 임의의 $i\neq j$에 대하여 ideal $(\y_i,\y_j)^2$에 속하므로, sextic은 tetrahedron $\y_0\y_1\y_2\y_3=0$의 여섯 모서리를 따라 singular하다. $s=0$이면 $\y_2=\y_3=0$이고 $s=\infty$이면 $\y_0=\y_1=0$이므로, 이 모서리들은 세 fibration $s^2,t^2,u^2$의 여섯 half-fiber의 image이다. 가령 $\{s=0\}\subset\widetilde{X}$는 $\mathbb{P}^1\times\mathbb{P}^1$의 bidegree $(2,2)$인 curve이고 그 위에서 $tu$의 degree는 $4$이므로, 이에 해당하는 half-fiber는 모서리 $\y_2=\y_3=0$ 위로의 degree $2$인 morphism을 갖는다. 
:::

이 예시의 parameter의 개수도 $14-1-3=10$이다. $10$이라는 수가 family의 선택과 무관하다는 것은 period에서 볼 수 있다. 

## Enriques surface의 period

$\eta$는 $L_-\otimes\mathbb{C}$에 속하므로, Enriques surface의 period는 $L_-$에 놓인다. 우선 $L_\pm$의 K3 lattice 안에서의 위치를 고정하자. $\Lambda=U^{\oplus3}\oplus(-E_8)^{\oplus2}$ 위의 involution

$$\varrho(z_1,z_2,z_3,x_1,x_2)=(-z_1,z_3,z_2,x_2,x_1),\qquad z_i\in U,\quad x_i\in-E_8$$

를 생각하고, $\varrho$의 eigenvalue가 $1$과 $-1$인 부분을 $\Lambda_+$와 $\Lambda_-$라 하자. $\Lambda_+$는 $(0,z,z,x,x)$들, $\Lambda_-$는 $(z',z,-z,x,-x)$들로 이루어지므로

$$\Lambda_+\cong U(2)\oplus(-E_8)(2),\qquad\Lambda_-\cong U\oplus U(2)\oplus(-E_8)(2)$$

이다. Nikulin의 정리에 의하면 $U(2)\oplus(-E_8)(2)$의 $\Lambda$로의 primitive embedding은 $\Lambda$의 isometry를 제외하고 유일하다. 우리는 이를 증명 없이 받아들인다. 그럼 [명제 2](#prop2){: data-lid="vxsni" }에 의하여 임의의 Enriques surface $X$에 대하여 $\mu(L_+)=\Lambda_+$인 marking $\mu:H^2(\widetilde{X},\mathbb{Z})\rightarrow\Lambda$가 존재하고, $\mu(L_-)=\Lambda_-$이므로 $\mu\circ\iota^\ast=\varrho\circ\mu$이다. 이러한 $\mu$에 대하여 period point $[\mu(\eta)]$는

$$\Omega_-=\{[w]\in\mathbb{P}(\Lambda_-\otimes\mathbb{C})\mid w\cdot w=0,\quad w\cdot\bar{w}>0\}$$

에 속한다. $\Lambda_-$의 rank가 $12$이므로 $\Omega_-$는 $10$차원의 complex manifold이다. 

::: 정리 10 (Enriques surface의 Torelli 정리)
$X$와 $X'$을 Enriques surface, $\widetilde{X}$와 $\widetilde{X}'$을 그 K3 cover, $\iota$와 $\iota'$을 그 deck transformation이라 하자. $X\cong X'$인 것은 $\psi\circ\iota'^\ast=\iota^\ast\circ\psi$를 만족하는 Hodge isometry $\psi:H^2(\widetilde{X}',\mathbb{Z})\rightarrow H^2(\widetilde{X},\mathbb{Z})$가 존재하는 것과 동치이다. 
:::
::: 증명
Isomorphism $X\rightarrow X'$은 universal cover 사이의 isomorphism $f$로 lift되고, $f\circ\iota=\iota'\circ f$이므로 $\psi=f^\ast$로 두면 된다. 

거꾸로 $\psi$가 주어졌다 하자. $X'$ 위의 ample divisor $H'$을 택하면 $\theta'^\ast H'$은 $\widetilde{X}'$ 위의 ample divisor이다. $\psi$가 $\iota'^\ast$와 $\iota^\ast$를 옮기므로 $\psi(\theta'^\ast H')$은 $\iota^\ast$-invariant이고, [명제 2](#prop2){: data-lid="i5oj1" }에 의하여 $\psi(\theta'^\ast H')=\theta^\ast x$인 $x\in\Num(X)$가 존재한다. $x^2>0$이고, 필요하면 $\psi$를 $-\psi$로 바꾸어 $X$ 위의 ample divisor $H$에 대하여 $x\cdot H>0$이라 하자. 

$X$ 위의 $(-2)$-curve $C$에 대하여 $\theta^{-1}(C)=C_1\sqcup C_2$라 하고, $\widetilde{X}$에서 $C_1$과 $C_2$에 대한 reflection의 합성을 $\widetilde{s}_C$라 하자. $\iota$가 $C_1$과 $C_2$를 바꾸므로 $\widetilde{s}_C$는 $\iota^\ast$와 commute하고, $\eta$를 고정한다. 또 $y\in\Num(X)$에 대하여 $\theta^\ast y\cdot C_j=y\cdot C$이므로

$$\widetilde{s}_C(\theta^\ast y)=\theta^\ast y+(y\cdot C)(C_1+C_2)=\theta^\ast(y+(y\cdot C)C)=\theta^\ast s_C(y)$$

이다. [따름정리 6](#cor6){: data-lid="zyaq6" }의 증명에서와 같이 이러한 $s_C$들을 $x$에 유한번 적용하여 $x\cdot H$가 가장 작은 원소로 옮기면 이는 nef이다. 해당하는 $\widetilde{s}_C$들을 $\psi$에 합성하여 $x$가 nef라 가정할 수 있다. 

그럼 $\theta^\ast x=\psi(\theta'^\ast H')$은 nef이다. 이것이 ample임을 보이자. 그렇지 않으면 $(\theta^\ast x)^2>0$이므로 Nakai–Moishezon 판정법에 의하여 $\theta^\ast x\cdot C=0$인 irreducible curve $C\subset\widetilde{X}$가 존재하고, Hodge index 정리에 의하여 $C^2<0$이므로 $C^2=-2$이다. $\delta=\psi^{-1}(C)\in\operatorname{NS}(\widetilde{X}')$은 $\delta^2=-2$를 만족하므로 $\delta$나 $-\delta$는 effective이고, 따라서 $\theta'^\ast H'\cdot\delta\neq0$이다. 이는 $\theta^\ast x\cdot C=0$에 모순이다. 

즉 $\psi$는 어떤 ample class를 ample class로 보내므로 [§K3 surface의 lattice와 period, ⁋정리 11](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm11){: data-lid="ag427" }에 의하여 $f^\ast=\psi$인 isomorphism $f:\widetilde{X}\rightarrow\widetilde{X}'$이 존재한다. $(\iota'\circ f)^\ast=\psi\circ\iota'^\ast=\iota^\ast\circ\psi=(f\circ\iota)^\ast$이므로 같은 정리의 유일성에 의하여 $\iota'\circ f=f\circ\iota$이고, $f$는 isomorphism $X\cong X'$을 유도한다. 
:::

$\Omega_-$의 모든 점이 Enriques surface의 period인 것은 아니다. [명제 2](#prop2){: data-lid="hc0w1" }의 셋째 결과는 $\delta^2=-2$인 $\delta\in\Lambda_-$에 대하여 $w\cdot\delta\neq0$이라는 것이고, 이것이 유일한 제약이다. 

::: 정리 11
$[w]\in\Omega_-$라 하자. $\mu\circ\iota^\ast=\varrho\circ\mu$를 만족하는 marking $\mu$에 대한 어떤 Enriques surface의 period point가 $[w]$인 것은, $\delta^2=-2$인 모든 $\delta\in\Lambda_-$에 대하여 $w\cdot\delta\neq0$인 것과 동치이다. 
:::
::: 증명
필요조건이라는 것은 [명제 2](#prop2){: data-lid="5snv9" }이다. $[w]$가 이 조건을 만족한다고 하자. $\delta\in\Lambda$가 $\delta^2=-2$, $\delta\cdot w=0$을 만족하면 $\delta\notin\Lambda_-=\Lambda_+^\perp$이므로 $\delta^\perp$는 $\Lambda_+\otimes\mathbb{R}$을 포함하지 않는다. 이러한 $\delta$는 countable개이고 $\Lambda_+$의 signature는 $(1,9)$이므로, Baire category 정리에 의하여 $y^2>0$이고 어떤 $\delta^\perp$에도 속하지 않는 $y\in\Lambda_+\otimes\mathbb{R}$이 존재한다. $y\cdot w=0$이므로 [§K3 surface의 lattice와 period, ⁋따름정리 14](/ko/math/algebraic_surfaces/k3_lattices_and_periods#cor14){: data-lid="ovzjy" }에 의하여 period point가 $[w]$이고 $\mu^{-1}(y)$가 Kähler class인 marked K3 surface $(\widetilde{X},\mu)$가 존재한다. $\varrho(w)=-w$이고 $\varrho(y)=y$이므로 $\mu^{-1}\circ\varrho\circ\mu$는 Kähler class $\mu^{-1}(y)$를 보존하는 Hodge isometry이다. [§K3 surface의 lattice와 period, ⁋정리 11](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm11){: data-lid="q8f0h" }에 의하여 이는 유일한 automorphism $\iota$의 pullback $\iota^\ast$이고, $(\iota^2)^\ast=\id$이므로 $\iota^2=\id$이다. $\mu^{-1}(\Lambda_+)\subseteq\operatorname{NS}(\widetilde{X})$에는 제곱이 양수인 원소가 있으므로 $\widetilde{X}$는 projective이다. ([§K3 surface의 lattice와 period, ⁋정리 7](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm7){: data-lid="b5hi8" }) 

[§Kodaira dimension 0인 곡면, ⁋명제 6](/ko/math/algebraic_surfaces/kodaira_dimension_zero#prop6){: data-lid="kusrq" }에 의하여 $\iota$가 fixed point를 갖지 않는다는 것을 보이면 된다. $\iota$가 fixed point를 갖는다고 하자. $\iota^\ast\eta=-\eta$이므로 fixed point에서 $\iota$의 미분은 determinant가 $-1$이고 order가 $2$이며, 그 eigenvalue는 $1$과 $-1$이다. 따라서 $\iota$의 fixed point들의 집합 $R$은 smooth curve이고, $Y=\widetilde{X}/\iota$는 surface이며, quotient map $q:\widetilde{X}\rightarrow Y$는 $B=q(R)$에서 branch되는 double cover이다. $q^\ast B=2R$이고 $K_{\widetilde{X}}\sim q^\ast K_Y+R$이므로 $q^\ast(2K_Y+B)\sim2K_{\widetilde{X}}\sim0$이고, $2K_Y\equiv-B$이다. $Y$ 위의 ample divisor와 $K_Y$의 intersection number가 음수이므로 모든 $n\geq1$에 대하여 $P_n(Y)=0$이고, $H^0(Y,\Omega_Y^1)\subseteq H^0(\widetilde{X},\Omega_{\widetilde{X}}^1)=0$이므로 $q(Y)=0$이다. [§Castelnuovo의 rationality 판정법, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_rationality#thm3){: data-lid="xe1z2" }에 의하여 $Y$는 rational이다. 

$Y$는 simply connected이므로 $H^2(Y,\mathbb{Z})$는 torsion을 갖지 않는 unimodular lattice이고, $c_1:\Pic(Y)\rightarrow H^2(Y,\mathbb{Z})$는 isomorphism이다. $H^2(Y,\mathbb{Q})$는 $H^2(\widetilde{X},\mathbb{Q})$의 $\iota^\ast$-invariant subspace이므로 그 rank는 $10$이다. 따라서 $q^\ast$는 $H^2(Y,\mathbb{Z})(2)$를 $L_+=\mu^{-1}(\Lambda_+)$의 finite index sublattice로 보내고, 두 lattice의 discriminant가 모두 $2^{10}$이므로 $q^\ast H^2(Y,\mathbb{Z})=L_+$이다. $\Lambda_+$의 원소의 제곱은 모두 $4$의 배수이므로 모든 $z\in H^2(Y,\mathbb{Z})$에 대하여 $z^2$은 짝수이다. Riemann–Roch 정리에 의하여 $z^2-z\cdot K_Y$는 짝수이므로 $z\cdot K_Y$도 언제나 짝수이고, $H^2(Y,\mathbb{Z})$가 unimodular이므로 $K_Y\sim2M$인 divisor $M$이 존재한다. $Y$가 rational이므로 $K_Y^2=10-\rho(Y)=0$이고 $M^2=0$이다. 그럼

$$h^0(M)+h^0(K_Y-M)\geq\rchi(\mathcal{O}_Y(M))=1+\frac{1}{2}M\cdot(M-K_Y)=1-\frac{1}{2}M^2=1$$

인데 $K_Y-M\sim M$이므로 $h^0(M)\geq1$이고, $p_g(Y)=h^0(2M)\geq1$이 되어 모순이다. 
:::

Fixed point를 갖는 경우를 배제한 것은 $\Lambda_+$가 $H^2(Y,\mathbb{Z})(2)$의 꼴이면서 $H^2(Y,\mathbb{Z})$가 even이 될 수 없다는 사실이었다. $\delta\in\Lambda_-$, $\delta^2=-2$에 orthogonal인 period에서는 $y$를 택하는 단계가 실패한다. 이러한 $\delta$는 $\Lambda_+$ 전체와 orthogonal이므로, $\varrho$가 Kähler class를 보존할 수 없기 때문이다. 

[정리 10](#thm10){: data-lid="k7d4r" }과 [정리 11](#thm11){: data-lid="xttx2" }을 합하면 Enriques surface의 isomorphism class들은, $\Omega_-$에서 $\delta^2=-2$인 $\delta\in\Lambda_-$에 대한 hyperplane들을 모두 뺀 것을 $\varrho$와 commute하는 $\Lambda$의 isometry들의 group으로 나눈 것과 일대일로 대응한다. 이 집합은 $10$차원이고, 앞의 두 예시에서 센 parameter의 개수와 같다. $(-2)$-curve가 없는 Enriques surface도 이로부터 얻는다. 

::: 따름정리 12
$\Omega_-$에서 countable개의 hyperplane section을 제외한 점에 해당하는 Enriques surface $X$는 $\rho(\widetilde{X})=10$을 만족한다. 이러한 $X$에 대하여 다음이 성립한다. 

1. $X$는 $(-2)$-curve를 포함하지 않는다. 따라서 $X$의 모든 genus $1$의 fibration의 fiber는 irreducible curve이거나 irreducible curve의 두 배이다. 
2. $X$는 무한히 많은 genus $1$의 fibration을 갖는다. 
3. $X$는 [명제 7](#prop7){: data-lid="mrxuv" }과 같이 $w^2=f(s,t)$로 주어지는 K3 surface의 quotient이다. 
:::
::: 증명
$\Lambda_+$에 속하지 않는 $x\in\Lambda$에 대하여 $\{[w]\in\Omega_-\mid w\cdot x=0\}$은 $\Omega_-$의 어떤 open subset도 포함하지 않는다. $x\notin\Lambda_-^\perp=\Lambda_+$이고, smooth quadric의 nonempty open subset은 hyperplane에 포함되지 않기 때문이다. 이들을 모두 제외한 $[w]$에 대하여 $w^\perp\cap\Lambda=\Lambda_+$이고, $\Lambda_+\cap\Lambda_-=0$이므로 $[w]$는 [정리 11](#thm11){: data-lid="nupli" }의 조건을 만족한다. 이 때 $\operatorname{NS}(\widetilde{X})=L_+$이고 $\rho(\widetilde{X})=10$이다. 

1. $C$가 $(-2)$-curve이고 $\theta^{-1}(C)=C_1\sqcup C_2$이면 $C_1-C_2$는 $L_-\cap\operatorname{NS}(\widetilde{X})=0$의 원소이지만 $(C_1-C_2)^2=-4$이므로 모순이다. Reducible fiber의 component는 self-intersection이 음수이므로 ([§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="x9g8p" }) [명제 3](#prop3){: data-lid="fo2x2" }에 의하여 $(-2)$-curve이다. 따라서 모든 fiber는 irreducible curve의 배수이고, 나머지는 [정리 4](#thm4){: data-lid="xhdb3" }이다. 
2. $\overline{\mathcal{C}}$를 [따름정리 6](#cor6){: data-lid="yzpx9" }의 증명에서와 같이 두자. [명제 3](#prop3){: data-lid="weibx" }에 의하여 모든 irreducible curve의 class는 $\overline{\mathcal{C}}$에 속하므로, $\overline{\mathcal{C}}$의 모든 원소는 nef이다. $U\oplus(-E_8)$에서 $U$의 표준적인 basis를 $u,v$라 하면 임의의 $x\in-E_8$에 대하여 $-\frac{x^2}{2}u+v+x$는 제곱이 $0$인 primitive 원소이다. 이들은 무한히 많고, 부호를 제외하고 $\overline{\mathcal{C}}$에 속하므로 [정리 5](#thm5){: data-lid="xmoq9" }에 의하여 서로 다른 fibration을 정의한다. 
3. $\Num(X)\cong U\oplus(-E_8)$에서 $u,v$에 해당하는 class는, 함께 부호를 바꾸면 $\overline{\mathcal{C}}$에 속하고 따라서 nef이다. 이들에 [명제 7](#prop7){: data-lid="02djm" }을 적용한다. 
:::

[예시 8](#ex8){: data-lid="1mu3g" }의 surface는 $(-2)$-curve를 포함하므로 여기에 해당하지 않는다. 이 때 $C_1-C_2\in L_-$는 $\operatorname{NS}(\widetilde{X})$에 속하는 제곱이 $-4$인 원소이고, $(-2)$-curve를 포함하는 Enriques surface의 period는 언제나 이러한 원소에 orthogonal이다. 

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[CD]** F. R. Cossec and I. V. Dolgachev, *Enriques surfaces I*, Progress in Mathematics 76, Birkhäuser, 1989.  
**[Hor]** E. Horikawa, *On the periods of Enriques surfaces I, II*, Mathematische Annalen 234 (1978), 73–88 and 235 (1978), 217–246.  
**[Nam]** Y. Namikawa, *Periods of Enriques surfaces*, Mathematische Annalen 270 (1985), 201–222.
