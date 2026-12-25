---
title: "Grothendieck–Riemann–Roch 정리의 증명"
description: "Normal cone으로의 deformation을 사용하여 closed embedding의 pushforward와 Chern character를 비교하고, projective space로의 projection의 경우와 합쳐 Grothendieck–Riemann–Roch 정리를 증명한다. 응용으로 smooth variety의 K-group과 Chow group이 유리수계수에서 같음을 보인다."
excerpt: "Closed embedding의 Riemann–Roch, projective space의 경우, topological filtration과 Chern character"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/grothendieck_riemann_roch
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 28

published: false
---

[\[K-이론\] §대수적 K-이론, ⁋정리 10](/ko/math/k-theory/algebraic_k_theory#thm10){: data-lid="at156" }은 $K$-group의 pushforward와 Chow group의 pushforward를 Chern character로 비교한다. 그 글에서는 이 정리를 projective bundle의 zero section과 projection의 두 경우에만 확인하였다. 이번 글에서는 일반적인 경우를 증명한다. 남은 것은 closed embedding의 경우이고, 우리는 이를 normal cone으로의 deformation을 통해 zero section의 경우로 옮긴다. 

이 글에서 모든 scheme은 quasi-projective이고, vector bundle과 coherent sheaf의 Grothendieck group을 각각 $K_0(X)$와 $G_0(X)$로 적는다. ([\[K-이론\] §대수적 K-이론, ⁋정의 1](/ko/math/k-theory/algebraic_k_theory#def1){: data-lid="m9r8u" }) 

## Chow group에 작용하는 Chern character

Chern character와 Todd class는 smooth variety의 Chow ring의 원소로 정의되었다. ([\[대수다양체\] §Todd Class, ⁋정의 1](/ko/math/algebraic_varieties/todd_class#def1){: data-lid="e24zr" }, [\[대수다양체\] §Todd Class, ⁋정의 3](/ko/math/algebraic_varieties/todd_class#def3){: data-lid="h8uii" }) 증명에는 deformation space처럼 smooth가 아닐 수 있는 scheme이 나타나므로, 이들을 임의의 scheme $X$에 대하여 $A_\ast(X)_\mathbb{Q}=A_\ast(X)\otimes\mathbb{Q}$에 작용하는 operator로 다시 읽자. $X$ 위의 vector bundle $\mathcal{E}$의 Chern root를 $x_1,\ldots,x_e$라 하면 다음의 두 식 

$$\operatorname{ch}(\mathcal{E})=\sum_{l=1}^ee^{x_l},\qquad\operatorname{td}(\mathcal{E})=\prod_{l=1}^e\frac{x_l}{1-e^{-x_l}}$$

의 각 degree 성분은 유리수계수 symmetric polynomial이므로 $\mathcal{E}$의 Chern class들의 polynomial로서 $A_\ast(X)_\mathbb{Q}$에 작용한다. ([§Segre class와 Chern class, ⁋명제 8](/ko/math/intersection_theory/chern_classes#prop8){: data-lid="bi2j5" }) $A_k(X)$는 $0\leq k\leq\dim X$에서만 $0$이 아니므로 유한 개의 성분을 제외하면 모두 $0$으로 작용한다. [§Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="80dro" }와 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="ap4ky" }에 의하여 $\operatorname{ch}$는 $K_0(X)$에서 operator들로의 ring homomorphism으로, $\operatorname{td}$와 total Chern class $c$는 $K_0(X)$의 덧셈을 operator의 합성으로 옮기는 homomorphism으로 확장된다. 이들은 Chern class들의 polynomial이므로 proper pushforward와의 projection formula를 만족하고, flat pullback, regular embedding의 Gysin homomorphism과 교환한다. ([§Segre class와 Chern class, ⁋명제 5](/ko/math/intersection_theory/chern_classes#prop5){: data-lid="7nfzn" }, [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="dt7yh" }) 

$\lambda_{-1}(\mathcal{E}^\vee)=\sum_p(-1)^p[\bigwedge^p\mathcal{E}^\vee]$이라 하면 $\bigwedge^p\mathcal{E}^\vee$의 Chern root는 $-(x_{l_1}+\cdots+x_{l_p})$들이므로 

$$\operatorname{ch}\bigl(\lambda_{-1}(\mathcal{E}^\vee)\bigr)=\prod_{l=1}^e(1-e^{-x_l})=c_e(\mathcal{E})\operatorname{td}(\mathcal{E})^{-1}\tag{1}$$

이다. Closed embedding의 Riemann–Roch에서 Todd class가 나타나는 것은 이 식 때문이다. 

## Closed embedding의 deformation

Closed embedding의 pushforward를 vector bundle의 $K$-group 위에 정의하려면 유한 길이의 resolution이 필요하다. 

::: 보조정리 1
$i:X\rightarrow Y$를 codimension $d$의 regular embedding, $\mathcal{E}$를 $X$ 위의 vector bundle이라 하자. 

1. $i_\ast\mathcal{E}$는 $Y$ 위의 vector bundle들로 이루어진 유한 길이의 resolution $\mathcal{G}_\bullet\rightarrow i_\ast\mathcal{E}$를 갖는다. 
2. $i_!\mathcal{E}=\sum_l(-1)^l[\mathcal{G}_l]\in K_0(Y)$는 resolution의 선택에 의존하지 않고, homomorphism $i_!:K_0(X)\rightarrow K_0(Y)$를 정의한다. 
:::
::: 증명
1. [\[K-이론\] §대수적 K-이론, ⁋보조정리 3](/ko/math/k-theory/algebraic_k_theory#lem3){: data-lid="2xbj0" }을 반복하여 vector bundle들로 이루어진 resolution $\cdots\rightarrow\mathcal{G}_1\rightarrow\mathcal{G}_0\rightarrow i_\ast\mathcal{E}$를 잡고 $\mathcal{Z}$를 그 $d$번째 syzygy라 하자. 점 $x\in X$에서 $\mathcal{O}_{X,x}$는 $\mathcal{O}_{Y,x}$를 길이 $d$의 regular sequence로 나눈 것이므로, 이 regular sequence의 Koszul complex가 $\mathcal{O}_{X,x}$의 길이 $d$인 free resolution이다. ([\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="5qwo5" }) $\mathcal{E}_x$는 $\mathcal{O}_{X,x}$ 위에서 free이므로 $(i_\ast\mathcal{E})_x$의 projective dimension은 $d$ 이하이고, [\[가환대수학\] §호몰로지 차원, ⁋명제 2](/ko/math/commutative_algebra/homological_dimension#prop2){: data-lid="9sdwx" }에 의하여 $\mathcal{Z}_x$는 free이다. $x\notin X$이면 $(i_\ast\mathcal{E})_x=0$이므로 $\mathcal{Z}_x$는 다시 free이다. $\mathcal{Z}$는 coherent이므로 locally free이고, $0\rightarrow\mathcal{Z}\rightarrow\mathcal{G}_{d-1}\rightarrow\cdots\rightarrow\mathcal{G}_0\rightarrow i_\ast\mathcal{E}\rightarrow0$이 원하는 resolution이다. 
2. 두 resolution이 주어지면 이들로의 모든 항에서 전사인 chain map을 갖는 셋째 resolution이 존재하고, 각 chain map의 kernel은 vector bundle들의 유한 길이의 exact complex이므로 세 resolution의 alternating sum은 모두 같다. 또 short exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow0$에 대하여 $i_\ast\mathcal{E}$의 resolution에서 $i_\ast\mathcal{E}''$의 resolution으로의 모든 항에서 전사인 chain map을 잡으면 그 kernel은 $i_\ast\mathcal{E}'$의 resolution이다. 이들을 구성하는 과정은 [\[K-이론\] §대수적 K-이론, ⁋정리 4](/ko/math/k-theory/algebraic_k_theory#thm4){: data-lid="sy8dx" }의 증명과 같다. 그 증명에서 $Y$가 regular라는 가정은 충분히 높은 syzygy가 locally free라는 것에만 사용되었고, 지금은 첫째 결과가 이를 대신한다. 
:::

$Y$가 smooth이면 $K_0(Y)\cong G_0(Y)$ 아래에서 $i_!\mathcal{E}$는 $i_\ast\mathcal{E}$의 class이므로, 위의 $i_!$는 [\[K-이론\] §대수적 K-이론, ⁋정리 10](/ko/math/k-theory/algebraic_k_theory#thm10){: data-lid="17m54" }의 $\varphi_!$와 같다. 

이제 $i:X\rightarrow Y$를 codimension $d$의 regular embedding이라 하고 $N=N_{X/Y}$라 하자. $\overline{N}=\mathbb{P}(N\oplus1)$의 projection을 $q:\overline{N}\rightarrow X$, zero section을 $i_0:X\rightarrow N\subseteq\overline{N}$이라 하면 $i_0$ 또한 codimension $d$의 regular embedding이다. $\operatorname{ch}(i_!\mathcal{E})$를 $\operatorname{ch}(i_{0!}\mathcal{E})$로 나타내는 것이 목표이다. 이 과정에서 $\operatorname{ch}$에 대하여 사용하는 것은 이것이 Chern class들로 주어지고 $0\in K_0$에서 $0$이라는 것뿐이므로, 같은 증명이 $c-1$에도 적용된다. 

::: 명제 2
$\Phi$를 $\operatorname{ch}$ 또는 $c-1$이라 하고, $\alpha\in A_k(Y)$라 하자. $\beta\in A_k(\overline{N})$의 $N$으로의 restriction이 specialization $\sigma\alpha\in A_k(N)$이면 다음의 식 

$$\Phi(i_!\mathcal{E})\cap\alpha=i_\ast q_\ast\bigl(\Phi(i_{0!}\mathcal{E})\cap\beta\bigr)$$

이 성립한다. $\Phi=\operatorname{ch}$이면 이는 $A_\ast(Y)_\mathbb{Q}$에서의 식이고, $\Phi=c-1$이면 $A_\ast(Y)$에서의 식이다. 
:::
::: 증명
$\widetilde{M}=\Bl_{X\times0}(Y\times\mathbb{A}^1)$, $\pi:\widetilde{M}\rightarrow Y\times\mathbb{A}^1$, $\rho:\widetilde{M}\rightarrow\mathbb{A}^1$이라 하고 $M=\widetilde{M}\setminus\Bl_XY$를 deformation space라 하자. $\widetilde{M}$은 quasi-projective scheme의 blowup이므로 quasi-projective이다. [§Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="rxogq" }에 의하여 $\rho$는 flat이고, effective Cartier divisor로서 $\rho^{-1}(0)=\overline{N}+\Bl_XY$이며, closed embedding $F:X\times\mathbb{A}^1\rightarrow\widetilde{M}$의 image는 $M$에 포함된다. 이제 $\iota_t:\{t\}\rightarrow\mathbb{A}^1$의 base change도 $\iota_t$로 적으면 다음의 diagram 

{% diagram Math/Intersection_Theory/Grothendieck_Riemann_Roch-1.svg width="18.13em" alt="deformation space의 0과 1 위의 fiber에서의 zero section과 closed embedding" %}

이 commute하고, 여기서 가운데 열의 morphism들은 $\overline{N}$과 $\rho^{-1}(1)=Y$의 embedding이다. 

**첫째 단계.** [§Refined Gysin homomorphism의 성질, ⁋보조정리 4](/ko/math/intersection_theory/refined_gysin_homomorphisms#lem4){: data-lid="7sv4b" }에 의하여 $F$는 codimension $d$의 regular embedding이다. $\pr:X\times\mathbb{A}^1\rightarrow X$라 하고, [보조정리 1](#lem1){: data-lid="66oiz" }에 의하여 $F_\ast\pr^\ast\mathcal{E}$의 유한 길이의 resolution $\mathcal{G}_\bullet$을 잡아 $\xi=\sum_l(-1)^l[\mathcal{G}_l]\in K_0(\widetilde{M})$이라 하자. 우리는 

$$\xi\vert_{\rho^{-1}(1)}=i_!\mathcal{E},\qquad\xi\vert_{\overline{N}}=i_{0!}\mathcal{E},\qquad\xi\vert_{\Bl_XY}=0\tag{2}$$

임을 보인다. $t-1$은 $\rho$가 flat이므로 $\mathcal{O}_{\widetilde{M}}$의 non-zerodivisor이고, $\pr^\ast\mathcal{E}$가 $\mathbb{A}^1$ 위에서 flat이므로 $F_\ast\pr^\ast\mathcal{E}$에도 단사로 작용한다. 따라서 $\mathcal{G}_\bullet$을 $\rho^{-1}(1)$로 restrict한 것은 $F_\ast\pr^\ast\mathcal{E}/(t-1)=i_\ast\mathcal{E}$의 resolution이고, 이것이 첫째 식이다. 다음으로 $F$의 image의 여집합에서 $\mathcal{G}_\bullet$은 vector bundle들의 유한 길이의 exact complex이므로 국소적으로 split하고, 따라서 임의의 closed subscheme으로 restrict하여도 exact이다. $\Bl_XY$는 $F$의 image와 만나지 않으므로 셋째 식을 얻는다. 한편 $M$에서 $\overline{N}\cap M=N$은 $t$로 정의되므로, 위와 같은 이유로 $\mathcal{G}_\bullet\vert_N$은 $F_\ast\pr^\ast\mathcal{E}/(t)$, 즉 $\mathcal{E}$의 zero section을 따른 pushforward의 resolution이다. $\overline{N}\setminus N$의 근방에서는 $\mathcal{G}_\bullet$의 restriction이 exact이므로, $\mathcal{G}_\bullet\vert_{\overline{N}}$은 $i_{0\ast}\mathcal{E}$의 resolution이다. 

**둘째 단계.** $\alpha=[V]$, $V$가 $k$차원 subvariety라 하고, $V\times(\mathbb{A}^1\setminus0)$의 $\widetilde{M}$에서의 closure를 $\widetilde{V}$라 하자. $\delta=\Phi(\xi)\cap[\widetilde{V}]$와 $\gamma=\pi_\ast\delta\in A_\ast(Y\times\mathbb{A}^1)$을 생각하자. Projection $\pr_Y:Y\times\mathbb{A}^1\rightarrow Y$의 pullback은 전사이고 ([§Flat pullback과 localization, ⁋정리 11](/ko/math/intersection_theory/flat_pullback#thm11){: data-lid="rs86h" }), subvariety $V'\subseteq Y$에 대하여 $\iota_t^!\pr_Y^\ast[V']=\iota_t^![V'\times\mathbb{A}^1]=[V']$이므로 ([§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="yxsta" }) 모든 $t$에 대하여 $\iota_t^!=(\pr_Y^\ast)^{-1}$이다. 특히 $\iota_0^!\gamma=\iota_1^!\gamma$이다. 우리는 [§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="bjxr9" }의 projection formula를 $\pi$와 divisor $Y\times t$에 적용하여 양변을 계산한다. 이 때 $\Phi(\xi)$는 Cartier divisor의 Gysin homomorphism과 교환한다. 

$t=1$에서는 $\pi$가 $\rho^{-1}(1)$을 $Y$로 보내는 isomorphism이고 $\rho^{-1}(1)\cdot[\widetilde{V}]=[V]$이므로, (2)에 의하여 

$$\iota_1^!\gamma=\rho^{-1}(1)\cdot\delta=\Phi(\xi\vert_{\rho^{-1}(1)})\cap[V]=\Phi(i_!\mathcal{E})\cap[V]$$

이다. $t=0$에서는 같은 명제의 둘째 결과에 의하여 $\rho^{-1}(0)\cdot\delta$는 $\overline{N}\cdot\delta$와 $\Bl_XY\cdot\delta$의 합이고, (2)와 $\Phi(0)=0$에 의하여 뒤의 것은 $0$이다. $\pi$의 $\overline{N}$으로의 restriction은 $i\circ q$이므로, $\beta_V=\overline{N}\cdot[\widetilde{V}]\in A_k(\overline{N})$이라 하면 

$$\iota_0^!\gamma=i_\ast q_\ast(\overline{N}\cdot\delta)=i_\ast q_\ast\bigl(\Phi(i_{0!}\mathcal{E})\cap\beta_V\bigr)$$

이다. 또 $[\widetilde{V}\cap M]$의 $Y\times(\mathbb{A}^1\setminus0)$으로의 restriction은 $[V]$의 pullback이므로, [§Normal cone으로의 deformation, ⁋명제 5](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop5){: data-lid="m5qb1" }에 의하여 $\beta_V$의 $N$으로의 restriction $N\cdot[\widetilde{V}\cap M]$은 $\sigma[V]$이다. 따라서 $\beta=\beta_V$에 대하여 주장이 성립한다. 

**셋째 단계.** $\alpha=\sum n_V[V]$이면 $\sum n_V\beta_V$에 대하여 주장이 성립하므로, 우변이 $\beta$의 선택에 의존하지 않음을 보이면 된다. $\beta$와 $\beta'$의 $N$으로의 restriction이 같으면 [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="ituxn" }에 의하여 $\beta-\beta'$은 $j:\mathbb{P}(N)\rightarrow\overline{N}$을 따른 $\eta\in A_k(\mathbb{P}(N))$의 pushforward이다. $\mathbb{P}(N)$은 $i_0(X)$와 만나지 않으므로 $j^\ast i_{0!}\mathcal{E}=0$이고, 따라서 

$$\Phi(i_{0!}\mathcal{E})\cap j_\ast\eta=j_\ast\bigl(\Phi(j^\ast i_{0!}\mathcal{E})\cap\eta\bigr)=0$$

이다. 
:::

이 명제에 의하여 $i$에 대한 식은 zero section $i_0$에 대한 식을 $\overline{N}$ 위에서 계산하면 얻어진다. $i_0$는 vector bundle의 regular section의 zero scheme이고, 따라서 $i_{0!}\mathcal{E}$는 Koszul complex로 적을 수 있다. $\overline{N}=\mathbb{P}(N\oplus1)$의 universal quotient bundle을 $\mathcal{Q}$라 하자. 이는 $q^\ast(N\oplus\mathcal{O}_X)$를 tautological line bundle로 나눈 rank $d$ vector bundle이고, trivial factor $\mathcal{O}_X$의 $1$은 $\mathcal{Q}$의 section $s$를 정의한다. 

::: 명제 3
위의 상황에서 다음이 성립한다. 

1. $s$는 regular section이고 그 zero scheme은 $i_0:X\rightarrow\overline{N}$이다. 또 $i_0^\ast\mathcal{Q}\cong N$이고 $K_0(\overline{N})$에서 $i_{0!}\mathcal{E}=\lambda_{-1}(\mathcal{Q}^\vee)\cdot[q^\ast\mathcal{E}]$이다. 
2. $\Phi$를 [명제 2](#prop2){: data-lid="hz0xj" }에서와 같다 하고, $\Phi(i_{0!}\mathcal{E})=c_d(\mathcal{Q})\Psi(\mathcal{Q},q^\ast\mathcal{E})$라 하자. 여기서 $\Psi$는 두 vector bundle의 Chern class들의 power series이다. 그럼 임의의 $\alpha\in A_\ast(Y)$에 대하여 

    $$\Phi(i_!\mathcal{E})\cap\alpha=i_\ast\bigl(\Psi(N,\mathcal{E})\cap i^!\alpha\bigr)$$

    이다. 
:::
::: 증명
1. $N$이 trivial인 affine open subset 위에서 $N$의 점 $v$는 $\overline{N}$에서 $(v,1)$로 생성되는 직선이다. $N$ 위에서는 $(w,a)\mapsto w-av$가 isomorphism $\mathcal{Q}\cong q^\ast N$을 정의하고, 이 때 $s=(0,1)$은 $-v$로 옮겨진다. 즉 $s$의 성분들은 부호를 제외하면 $N$의 fiber의 coordinate들이고, 이는 regular sequence이며 zero section을 정의한다. $\overline{N}\setminus N$의 점은 $N$에 속하는 직선이므로 $(0,1)$을 포함하지 않고, 따라서 $s$는 이 점들에서 $0$이 아니다. Zero section 위에서 tautological line bundle은 trivial factor $\mathcal{O}_X$이므로 $i_0^\ast\mathcal{Q}=(N\oplus\mathcal{O}_X)/\mathcal{O}_X\cong N$이다. 이제 [\[K-이론\] §대수적 K-이론, ⁋명제 9](/ko/math/k-theory/algebraic_k_theory#prop9){: data-lid="4nuhn" }의 증명에서와 같이 $s$가 정의하는 Koszul complex $\bigwedge^\bullet\mathcal{Q}^\vee$은 $i_{0\ast}\mathcal{O}_X$의 resolution이고, $q\circ i_0=\id_X$이므로 $\bigwedge^\bullet\mathcal{Q}^\vee\otimes q^\ast\mathcal{E}$는 $i_{0\ast}\mathcal{O}_X\otimes q^\ast\mathcal{E}=i_{0\ast}\mathcal{E}$의 resolution이다. 
2. $\beta$를 [명제 2](#prop2){: data-lid="wptx0" }에서와 같이 잡고, $\mathcal{Q}$의 total space $Q$의 zero section $0_Q$와 section $s$가 정의하는 homomorphism을 $0_Q^!:A_\ast(\overline{N})\rightarrow A_\ast(X)$라 하자. [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="boeg2" }에 의하여 $c_d(\mathcal{Q})\cap-=i_{0\ast}0_Q^!$이고, $0_Q^!$은 Chern class와 교환하므로 첫째 결과에 의하여 

    $$q_\ast\bigl(c_d(\mathcal{Q})\Psi(\mathcal{Q},q^\ast\mathcal{E})\cap\beta\bigr)=q_\ast i_{0\ast}\bigl(\Psi(i_0^\ast\mathcal{Q},i_0^\ast q^\ast\mathcal{E})\cap0_Q^!\beta\bigr)=\Psi(N,\mathcal{E})\cap0_Q^!\beta$$

    이다. 이 식에서 $\Psi=1$로 두면 $0_Q^!\beta=q_\ast(c_d(\mathcal{Q})\cap\beta)$이고, [§사영다발과 벡터다발의 Chow group, §§Zero section의 Gysin map](/ko/math/intersection_theory/projective_bundles#zero-section의-gysin-map){: data-lid="pjahp" }의 식 (1)에 의하여 이는 $0_N^!(\beta\vert_N)=0_N^!\sigma\alpha=i^!\alpha$이다. 이제 [명제 2](#prop2){: data-lid="42gdv" }로부터 주장을 얻는다. 
:::

::: 정리 4
Codimension $d$의 regular embedding $i:X\rightarrow Y$와 $N=N_{X/Y}$, $X$ 위의 vector bundle $\mathcal{E}$와 $\alpha\in A_\ast(Y)_\mathbb{Q}$에 대하여 $A_\ast(Y)_\mathbb{Q}$에서 

$$\operatorname{ch}(i_!\mathcal{E})\cap\alpha=i_\ast\bigl(\operatorname{td}(N)^{-1}\operatorname{ch}(\mathcal{E})\cap i^!\alpha\bigr)$$

이다. 
:::
::: 증명
[명제 3](#prop3){: data-lid="d66xw" }의 첫째 결과와 (1)에 의하여 

$$\operatorname{ch}(i_{0!}\mathcal{E})=\operatorname{ch}\bigl(\lambda_{-1}(\mathcal{Q}^\vee)\bigr)\operatorname{ch}(q^\ast\mathcal{E})=c_d(\mathcal{Q})\operatorname{td}(\mathcal{Q})^{-1}\operatorname{ch}(q^\ast\mathcal{E})$$

이다. 따라서 [명제 3](#prop3){: data-lid="74akl" }의 둘째 결과를 $\Psi(\mathcal{Q},q^\ast\mathcal{E})=\operatorname{td}(\mathcal{Q})^{-1}\operatorname{ch}(q^\ast\mathcal{E})$에 적용하면 된다. 
:::

[정리 4](#thm4){: data-lid="ex2a1" }에서 $Y$는 smooth일 필요가 없다. $Y$가 smooth이면 이 식은 tangent bundle로 다시 쓸 수 있다. 

::: 따름정리 5
$i:X\rightarrow Y$를 smooth variety들 사이의 closed embedding이라 하자. 그럼 임의의 $\alpha\in K_0(X)$에 대하여 

$$\operatorname{ch}(i_!\alpha)\operatorname{td}(T_Y)\cap[Y]=i_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\cap[X]\bigr)$$

이다. 
:::
::: 증명
$i$는 graph $X\rightarrow X\times Y$와 $\pr_2$의 합성이고, graph는 $\pr_1$의 section이므로 [§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="oz04d" }에 의하여 $i$는 regular embedding이다. 또 [§Local complete intersection morphism, ⁋명제 9](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop9){: data-lid="b0q2u" }에 의하여 $K_0(X)$에서 $[N]=[i^\ast T_Y]-[T_X]$이므로 $\operatorname{td}(N)^{-1}\operatorname{td}(i^\ast T_Y)=\operatorname{td}(T_X)$이다. $\alpha=[\mathcal{E}]$라 해도 되므로, [정리 4](#thm4){: data-lid="7dn8p" }를 $\operatorname{td}(T_Y)\cap[Y]$에 적용하고 $i^!(\operatorname{td}(T_Y)\cap[Y])=\operatorname{td}(i^\ast T_Y)\cap[X]$를 대입하면 주장을 얻는다. 
:::

[정리 4](#thm4){: data-lid="hgyqj" }를 구체적으로 계산할 수 있는 resolution과 비교해 보자. 

::: 예시 6
$C\subseteq\mathbb{P}^3$을 twisted cubic이라 하자. $C$의 ideal sheaf는 linear form들의 $2\times3$ matrix의 $2\times2$ minor들로 생성되고 

$$0\rightarrow\mathcal{O}(-3)^{\oplus2}\rightarrow\mathcal{O}(-2)^{\oplus3}\rightarrow\mathcal{O}\rightarrow\mathcal{O}_C\rightarrow0$$

은 exact이다. $h=c_1(\mathcal{O}(1))$이라 하면 $A_\ast(\mathbb{P}^3)_\mathbb{Q}$에서 $h^4=0$이므로 

$$\operatorname{ch}(i_!\mathcal{O}_C)=1-3e^{-2h}+2e^{-3h}=3h^2-5h^3$$

이다. 한편 $\operatorname{td}(N)^{-1}=1-\frac{1}{2}c_1(N)$이므로 [정리 4](#thm4){: data-lid="ons9a" }의 우변은 $[C]-\frac{1}{2}i_\ast(c_1(N)\cap[C])$이다. $1$차원 성분으로부터 $C$의 degree가 $3$인 것을, $0$차원 성분으로부터 $\deg N=10$을 얻는다. 실제로 $C\cong\mathbb{P}^1$에서 $c_1(N)=c_1(T_{\mathbb{P}^3}\vert_C)-c_1(T_C)$의 degree는 $4\cdot3-2=10$이다. 
:::

이 계산에서 $\operatorname{ch}(i_!\mathcal{O}_C)$는 $[C]$와 같지 않다. 그 차이인 $-5h^3$은 정확히 normal bundle의 Todd class가 주는 항이다. 

## Projective space로의 projection

다음으로 projection의 경우를 생각하자. Projective bundle의 projection에 대해서는 [\[K-이론\] §대수적 K-이론, ⁋명제 11](/ko/math/k-theory/algebraic_k_theory#prop11){: data-lid="da9wf" }이 같은 식을 interpolation으로 증명하였다. Trivial bundle의 경우에는 residue를 사용하는 다음의 짧은 계산으로 충분하다. 

::: 명제 7
Smooth variety $Y$에 대하여 $p:Y\times\mathbb{P}^m\rightarrow Y$를 projection이라 하자. 그럼 임의의 $\beta\in K_0(Y\times\mathbb{P}^m)$에 대하여 

$$\operatorname{ch}(p_!\beta)\operatorname{td}(T_Y)\cap[Y]=p_\ast\bigl(\operatorname{ch}(\beta)\operatorname{td}(T_{Y\times\mathbb{P}^m})\cap[Y\times\mathbb{P}^m]\bigr)$$

이다. 
:::
::: 증명
[\[K-이론\] §대수적 K-이론, ⁋정리 7](/ko/math/k-theory/algebraic_k_theory#thm7){: data-lid="bhzir" }을 rank $m+1$ trivial bundle에 적용하면 $K_0(Y\times\mathbb{P}^m)$은 $\beta=p^\ast\alpha\cdot[\mathcal{O}(-l)]$, $\alpha\in K_0(Y)$, $0\leq l\leq m$의 꼴의 원소들로 생성된다. 양변은 $\beta$에 대하여 additive이므로 이러한 $\beta$에 대하여 보이면 된다. 

[\[K-이론\] §대수적 K-이론, ⁋명제 5](/ko/math/k-theory/algebraic_k_theory#prop5){: data-lid="hqtq1" }의 projection formula와 flat base change에 의하여 $p_!\beta=\rchi(\mathbb{P}^m,\mathcal{O}(-l))\cdot\alpha$이고, [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 7](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm7){: data-lid="0en9u" }에 의하여 이는 $l=0$이면 $\alpha$, $1\leq l\leq m$이면 $0$이다. 한편 $T_{Y\times\mathbb{P}^m}$은 $p^\ast T_Y$와 $T_{\mathbb{P}^m}$의 pullback의 direct sum이고 [§Segre class와 Chern class, ⁋예시 12](/ko/math/intersection_theory/chern_classes#ex12){: data-lid="gnqom" }에 의하여 $\operatorname{td}(T_{\mathbb{P}^m})=\bigl(h/(1-e^{-h})\bigr)^{m+1}$이므로, 우변은 

$$\operatorname{ch}(\alpha)\operatorname{td}(T_Y)\cap p_\ast\Bigl(e^{-lh}\Bigl(\frac{h}{1-e^{-h}}\Bigr)^{m+1}\cap[Y\times\mathbb{P}^m]\Bigr)$$

이다. $h^j\cap[Y\times\mathbb{P}^m]$은 codimension $j$의 linear subspace $L\subseteq\mathbb{P}^m$에 대한 $[Y\times L]$이므로 그 $p_\ast$는 $j=m$이면 $[Y]$, $j\neq m$이면 $0$이다. 따라서 보여야 할 것은 $e^{-lh}(h/(1-e^{-h}))^{m+1}$에서 $h^m$의 계수가 $l=0$이면 $1$, $1\leq l\leq m$이면 $0$이라는 것이다. 

이 계수는 formal differential $e^{-lh}(1-e^{-h})^{-m-1}\dd{h}$의 residue이다. Residue는 $y=1-e^{-h}=h-\frac{1}{2}h^2+\cdots$로 변수를 바꾸어도 변하지 않고, $\dd{h}=(1-y)^{-1}\dd{y}$이므로 이는 

$$\frac{(1-y)^{l-1}}{y^{m+1}}\dd{y}$$

의 residue, 즉 $(1-y)^{l-1}$에서 $y^m$의 계수이다. $l=0$이면 $(1-y)^{-1}=\sum_jy^j$이므로 계수는 $1$이다. $1\leq l\leq m$이면 $(1-y)^{l-1}$은 degree가 $l-1<m$인 polynomial이므로 계수는 $0$이다. 
:::

## Grothendieck–Riemann–Roch 정리

두 경우를 합치면 원하는 정리를 얻는다. 

::: 정리 8 (Grothendieck–Riemann–Roch)
Smooth quasi-projective variety들 사이의 proper morphism $\varphi:X\rightarrow Y$와 $\alpha\in K_0(X)$에 대하여 $A_\ast(Y)_\mathbb{Q}$에서 

$$\operatorname{ch}(\varphi_!\alpha)\operatorname{td}(T_Y)\cap[Y]=\varphi_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\cap[X]\bigr)$$

이다. 
:::
::: 증명
$X$는 quasi-projective이므로 locally closed embedding $\kappa:X\rightarrow\mathbb{P}^m$이 존재한다. $i=(\varphi,\kappa):X\rightarrow Y\times\mathbb{P}^m$은 graph의 closed embedding $X\rightarrow Y\times X$와 locally closed embedding $Y\times X\rightarrow Y\times\mathbb{P}^m$의 합성이므로 locally closed embedding이다. 또 $p:Y\times\mathbb{P}^m\rightarrow Y$가 separated이고 $p\circ i=\varphi$가 proper이므로 $i$는 proper이다. 따라서 $i$는 closed embedding이다. [\[K-이론\] §대수적 K-이론, ⁋명제 5](/ko/math/k-theory/algebraic_k_theory#prop5){: data-lid="f6f3c" }에 의하여 $\varphi_!\alpha=p_!(i_!\alpha)$이므로, [명제 7](#prop7){: data-lid="tklpr" }을 $\beta=i_!\alpha$에 적용한 뒤 [따름정리 5](#cor5){: data-lid="7tler" }를 적용하면 

$$\begin{aligned}\operatorname{ch}(\varphi_!\alpha)\operatorname{td}(T_Y)\cap[Y]&=p_\ast\bigl(\operatorname{ch}(i_!\alpha)\operatorname{td}(T_{Y\times\mathbb{P}^m})\cap[Y\times\mathbb{P}^m]\bigr)\\&=p_\ast i_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\cap[X]\bigr)=\varphi_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_X)\cap[X]\bigr)\end{aligned}$$

이다. 
:::

Smooth quasi-projective variety $X$ 위의 vector bundle $\mathcal{E}$에 대하여 $c_t(\mathcal{E})\cap-$는 Chow ring에서 $c_t(\mathcal{E})\cap[X]$를 곱하는 것이므로 ([§사영다발과 벡터다발의 Chow group, §§Projective bundle formula](/ko/math/intersection_theory/projective_bundles#projective-bundle-formula){: data-lid="vef48" }), 위의 식은 [\[K-이론\] §대수적 K-이론, ⁋정리 10](/ko/math/k-theory/algebraic_k_theory#thm10){: data-lid="ncl68" }의 식과 같다. 양변에 $\operatorname{td}(T_Y)^{-1}$을 적용하고 projection formula를 쓰면, virtual tangent bundle $T_\varphi=[T_X]-[\varphi^\ast T_Y]$에 대하여 

$$\operatorname{ch}(\varphi_!\alpha)\cap[Y]=\varphi_\ast\bigl(\operatorname{ch}(\alpha)\operatorname{td}(T_\varphi)\cap[X]\bigr)$$

이다. 이 식은 $\varphi_!\alpha$의 Chern class를 $X$ 위에서 계산하게 해 준다. 

::: 예시 9
$f,g$를 $9$개의 점에서 transversal하게 만나는 $\mathbb{P}^2$의 두 cubic의 방정식이라 하고, $\mathbb{P}^2\times\mathbb{P}^1$에서 $uf+vg=0$으로 정의되는 surface를 $S$라 하자. $f=g=0$인 점에서는 $\dd{f}$와 $\dd{g}$가 일차독립이고, $S$의 다른 점에서는 $uf+vg$의 $\mathbb{P}^1$ 방향의 미분이 $0$이 아니므로 $S$는 smooth이다. $\varphi:S\rightarrow\mathbb{P}^1$을 projection이라 하면 그 fiber들은 $f,g$가 생성하는 pencil에 속하는 cubic들이다. $\varphi_!\mathcal{O}_S$를 계산하자. 

$\mathbb{P}^2$와 $\mathbb{P}^1$의 hyperplane class의 pullback을 각각 $h_1,h_2$라 하면 $S$의 normal bundle의 $c_1$은 $3h_1+h_2$이므로 

$$c(T_S)=\frac{(1+h_1)^3(1+h_2)^2}{1+3h_1+h_2}$$

이고, 이로부터 $c_1(T_S)=h_2$, $c_2(T_S)=3h_1^2+3h_1h_2$이다. $[S]$는 $3h_1+h_2$에 대응되므로 $c_1(T_S)^2\cap[S]$의 degree는 $0$, $c_2(T_S)\cap[S]$의 degree는 $9+3=12$이다. 따라서 $\operatorname{td}(T_S)\cap[S]$의 $\varphi_\ast$에서 $1$차원 성분은 $\frac{1}{2}\varphi_\ast(h_2\cap[S])=0$이고, $0$차원 성분의 degree는 $\frac{1}{12}(0+12)=1$이다. [정리 8](#thm8){: data-lid="f9499" }에 의하여 $\varphi_!\mathcal{O}_S$의 rank는 $0$이고, $\operatorname{td}(T_{\mathbb{P}^1})=1+h_2$이므로 그 $c_1$의 degree는 $1$이다. 

이를 직접 확인하자. $S$의 ideal sheaf는 $\mathcal{O}(-3,-1)$이다. $\pr_2:\mathbb{P}^2\times\mathbb{P}^1\rightarrow\mathbb{P}^1$에 대하여 $0\rightarrow\mathcal{O}(-3,-1)\rightarrow\mathcal{O}\rightarrow\mathcal{O}_S\rightarrow0$의 long exact sequence를 쓰면, $\mathcal{O}(-3)$의 cohomology는 $H^2(\mathbb{P}^2,\mathcal{O}(-3))\cong\mathbb{K}$뿐이므로 

$$\varphi_\ast\mathcal{O}_S\cong\mathcal{O}_{\mathbb{P}^1},\qquad R^1\varphi_\ast\mathcal{O}_S\cong H^2(\mathbb{P}^2,\mathcal{O}(-3))\otimes\mathcal{O}_{\mathbb{P}^1}(-1)\cong\mathcal{O}_{\mathbb{P}^1}(-1)$$

이다. 따라서 $\varphi_!\mathcal{O}_S=[\mathcal{O}]-[\mathcal{O}(-1)]$의 rank는 $0$이고 $c_1$의 degree는 $1$이다. 
:::

이 pencil의 fiber들은 모두 plane cubic이어서 $H^1$의 차원이 $1$이지만, 이들이 이루는 line bundle $R^1\varphi_\ast\mathcal{O}_S$는 trivial이 아니다. Fiber마다 Riemann–Roch를 적용하는 것으로는 rank만을 알 수 있고, degree는 [정리 8](#thm8){: data-lid="t6cpt" }이 $S$ 전체의 Chern class로부터 준다. 

## Chern character와 Chow group

[정리 8](#thm8){: data-lid="vaqbx" }의 응용으로 $\operatorname{ch}$가 유리수계수에서 $K$-group과 Chow group의 isomorphism임을 보이자. 우선 임의의 scheme에 대하여 두 group을 연결하는 homomorphism을 정의한다. Scheme $X$에 대하여, support의 차원이 $k$ 이하인 coherent sheaf들의 class로 생성되는 $G_0(X)$의 subgroup을 $F_kG_0(X)$로 적자. 이들은 $G_0(X)$의 *topological filtration*을 정의한다. 

::: 명제 10
Scheme $X$에 대하여 다음이 성립한다. 

1. $F_kG_0(X)$는 차원이 $k$ 이하인 subvariety $V\subseteq X$의 structure sheaf의 class $[\mathcal{O}_V]$들로 생성된다. 또 pure dimension $k$인 closed subscheme $Z\subseteq X$에 대하여 $[\mathcal{O}_Z]\equiv\sum_Vm_V[\mathcal{O}_V]\pmod{F_{k-1}G_0(X)}$이다. 여기서 합은 $Z$의 irreducible component들에 대한 것이고 $m_V$는 그 중복도이다. 
2. $[V]\mapsto[\mathcal{O}_V]$는 다음의 전사인 homomorphism 

    $$\psi_k:A_k(X)\rightarrow F_kG_0(X)/F_{k-1}G_0(X)$$

    을 정의한다. 
:::
::: 증명
1. $\mathcal{F}$를 support의 차원이 $k$ 이하인 coherent sheaf라 하고, $Z$를 그 support에 reduced 구조를 준 closed subscheme이라 하자. $Z$의 ideal sheaf $\mathcal{I}$의 적당한 거듭제곱은 $\mathcal{F}$를 $0$으로 보내므로 $[\mathcal{F}]=\sum_l[\mathcal{I}^l\mathcal{F}/\mathcal{I}^{l+1}\mathcal{F}]$이고, 각 항은 $Z$ 위의 coherent sheaf이다. $Z$ 위의 coherent sheaf $\mathcal{F}'$에 대하여, $Z$의 irreducible component $V_1,\ldots,V_r$의 generic point에서의 $\mathcal{F}'$의 rank를 $m_1,\ldots,m_r$이라 하자. 그럼 $\mathcal{F}'$과 $\bigoplus_i\mathcal{O}_{V_i}^{\oplus m_i}$은 $Z$의 어떤 dense open subset $U$ 위에서 isomorphic하다. [\[K-이론\] §대수적 K-이론, ⁋정리 6](/ko/math/k-theory/algebraic_k_theory#thm6){: data-lid="5jetr" }에 의하여 $[\mathcal{F}']-\sum_im_i[\mathcal{O}_{V_i}]$는 $G_0(Z\setminus U)$의 image에 속하고 $\dim(Z\setminus U)<\dim Z$이므로, 차원에 대한 귀납법으로 첫째 주장을 얻는다. 이제 $Z$를 pure dimension $k$인 임의의 closed subscheme이라 하고, $\mathcal{I}$를 $Z_{\mathrm{red}}$의 ideal sheaf라 하여 이 논증을 $\mathcal{F}=\mathcal{O}_Z$에 적용하자. $F_{k-1}G_0(X)$의 원소를 무시하면 $[\mathcal{O}_V]$의 계수는 $\mathcal{I}^l\mathcal{O}_Z/\mathcal{I}^{l+1}\mathcal{O}_Z$들의 $V$의 generic point에서의 rank의 합이다. 이는 그 점에서의 $Z$의 local ring의 length, 즉 $V$의 중복도이다. 
2. 전사인 것은 첫째 결과이다. $\alpha\in Z_k(X)$가 rationally equivalent to $0$이면 $0$으로 옮겨지는 것을 보이자. [§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="9gq38" }에 의하여, $\mathbb{P}^1$로의 projection이 dominant인 $(k+1)$차원 subvariety $W\subseteq X\times\mathbb{P}^1$에 대하여 $\alpha=[W(0)]-[W(\infty)]$라 해도 된다. $W$는 $\mathbb{P}^1$ 위에서 flat이므로 $t=0,\infty$에 대하여 

    $$0\rightarrow\mathcal{O}_W\otimes\pr_2^\ast\mathcal{O}(-1)\rightarrow\mathcal{O}_W\rightarrow\mathcal{O}_{W(t)}\rightarrow0$$

    은 exact이고, 따라서 $G_0(X\times\mathbb{P}^1)$에서 $[\mathcal{O}_{W(0)}]=[\mathcal{O}_{W(\infty)}]$이다. 이를 $\pr_1$을 따라 pushforward하면 $W(t)\rightarrow X$가 closed embedding이므로 $G_0(X)$에서 같은 식을 얻는다. $W(0)$과 $W(\infty)$는 공집합이거나 pure dimension $k$이므로 첫째 결과에 의하여 $\alpha$의 image는 $0$이다. 
:::

$X$가 smooth variety일 때 $c_X:K_0(X)\cong G_0(X)$를 통해 $\operatorname{ch}$를 $G_0(X)$ 위에서 생각하면, 이는 $\psi_k$의 역을 준다. 

::: 정리 11
Smooth quasi-projective variety $X$에 대하여 다음이 성립한다. 

1. $k$차원 subvariety $V\subseteq X$에 대하여 $\operatorname{ch}(\mathcal{O}_V)\cap[X]$는 $[V]$와 $\bigoplus_{j<k}A_j(X)_\mathbb{Q}$의 원소의 합이다. 
2. 다음의 homomorphism 

    $$K_0(X)\otimes\mathbb{Q}\rightarrow A_\ast(X)_\mathbb{Q};\qquad\alpha\mapsto\operatorname{ch}(\alpha)\cap[X]$$

    는 isomorphism이고, $\psi_k\otimes\mathbb{Q}$는 모든 $k$에 대하여 isomorphism이다. 
:::
::: 증명
1. $V$의 singular locus를 $S$라 하고 $U=X\setminus S$라 하자. $V\cap U$는 $U$의 smooth closed subvariety이므로 [정리 4](#thm4){: data-lid="wroug" }를 $\mathcal{E}=\mathcal{O}_{V\cap U}$와 $[U]$에 적용할 수 있고, $\operatorname{td}(N)^{-1}$의 degree $0$ 성분은 $1$이므로 $\operatorname{ch}(\mathcal{O}_{V\cap U})\cap[U]$는 $[V\cap U]$와 차원이 $k$보다 작은 class들의 합이다. 즉 $j\geq k$이면 $\operatorname{ch}(\mathcal{O}_V)\cap[X]-[V]$의 $A_j(X)_\mathbb{Q}$-성분의 $U$로의 restriction은 $0$이다. $\dim S<k$이므로 $A_j(S)=0$이고, [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="qs0p6" }에 의하여 restriction $A_j(X)_\mathbb{Q}\rightarrow A_j(U)_\mathbb{Q}$는 단사이다. 따라서 이 성분은 $0$이다. 
2. 주어진 homomorphism을 $\tau$라 하고 $F_k=F_kG_0(X)\otimes\mathbb{Q}$를 $K_0(X)\otimes\mathbb{Q}$의 subspace로 보자. 첫째 결과와 [명제 10](#prop10){: data-lid="dmvnl" }의 첫째 결과에 의하여 $\tau(F_k)\subseteq\bigoplus_{j\leq k}A_j(X)_\mathbb{Q}$이고, $\tau$는 $F_k/F_{k-1}\rightarrow A_k(X)_\mathbb{Q}$를 유도한다. 이 homomorphism과 $\psi_k\otimes\mathbb{Q}$의 합성은 $[V]$를 $[V]$로 옮기므로 identity이다. $\psi_k$는 전사이므로 둘은 서로의 역이고, 모두 isomorphism이다. $F_{-1}=0$이고 $F_{\dim X}=K_0(X)\otimes\mathbb{Q}$이므로 유한한 filtration에 대한 귀납법으로 $\tau$도 isomorphism이다. 
:::

$X$가 singular이면 $c_X$는 isomorphism이 아닐 수 있고, $G_0(X)$의 원소에 $\operatorname{ch}$를 적용할 수 없다. 이 경우에도 $\psi_k$는 정의되므로, $\operatorname{ch}(-)\cap[X]$를 대신하는 $G_0(X)\rightarrow A_\ast(X)_\mathbb{Q}$를 찾는 문제가 남는다. 또 $\operatorname{ch}$ 대신 정수계수로 정의되는 Chern class를 사용하면 $\psi_k$의 torsion에 대해서도 알 수 있다. 다음 글에서 우리는 [명제 2](#prop2){: data-lid="kjlcq" }를 $\Phi=c-1$에 적용하여 이를 살펴본다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[BS]** A. Borel and J.-P. Serre, *Le théorème de Riemann–Roch*, Bulletin de la Société Mathématique de France 86 (1958), 97–136.  
**[SGA6]** P. Berthelot, A. Grothendieck and L. Illusie, *Théorie des intersections et théorème de Riemann–Roch (SGA 6)*, Lecture Notes in Mathematics 225, Springer, 1971.
