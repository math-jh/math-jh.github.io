---
title: "Cycle의 동치관계"
description: "Algebraic equivalence, homological equivalence, numerical equivalence를 정의하고 rational equivalence와 비교한다. Curve에서는 이들의 차이가 Jacobian으로 주어지고, divisor에 대해서는 Picard group의 구조로부터 이들이 결정된다. 더 높은 codimension에서의 차이를 재는 Griffiths group을 소개한다."
excerpt: "Algebraic, homological, numerical equivalence와 Griffiths group"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/equivalence_relations_on_cycles
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 23

published: false
---

Genus가 $1$ 이상인 smooth projective curve $C$의 서로 다른 두 점은 rationally equivalent하지 않지만, $C$를 따라 한 점을 다른 점으로 움직일 수 있고 두 점의 homology class도 같다. 이처럼 rational equivalence는 cycle들을 세밀하게 구별하므로, intersection number만을 계산할 때에는 더 약한 관계를 사용해도 된다. 이번 글에서는 이러한 관계들을 정의하고 이들이 서로 얼마나 다른지 살펴본다. 

이 글에서 모든 scheme은 $\mathbb{C}$ 위에서 정의된다. 

## Algebraic equivalence

Rational equivalence는 $\mathbb{P}^1$로 parametrize된 family의 두 fiber를 같은 것으로 보는 관계였다. ([§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="d9oyz" }) 여기서 $\mathbb{P}^1$을 임의의 curve로 바꾸어 다음을 정의한다. 앞선 글에서와 같이, scheme $X$와 smooth curve $T$, $T$로의 projection이 dominant인 subvariety $V\subseteq X\times T$에 대하여 $t\in T$ 위의 fiber를 $X$의 closed subscheme으로 본 것을 $V(t)$로 적는다. 이 글에서 curve는 $1$차원 variety를 뜻하므로 connected이다. 

::: 정의 1
Scheme $X$에 대하여, smooth curve $T$와 두 점 $t_0,t_1\in T$, 그리고 $T$로의 projection이 dominant인 $(k+1)$차원 subvariety $V\subseteq X\times T$가 정의하는 cycle

$$[V(t_1)]-[V(t_0)]$$

들로 생성되는 $Z_k(X)$의 subgroup을 $Z_k(X)_{\mathrm{alg}}$라 하자. $Z_k(X)_{\mathrm{alg}}$의 원소를 *algebraically equivalent to $0$*이라 하고, 차가 $Z_k(X)_{\mathrm{alg}}$에 속하는 두 $k$-cycle을 *algebraically equivalent<sub>대수적 동치인</sub>*하다고 한다. 
:::

$V$를 $T$의 smooth projective completion 위에서의 closure로 바꾸어도 $V(t_0)$과 $V(t_1)$은 변하지 않으므로, 위의 정의에서 $T$는 projective라 해도 된다. $T=\mathbb{P}^1$인 경우를 생각하면 rationally equivalent to $0$인 cycle은 algebraically equivalent to $0$이다. 따라서 $Z_k(X)_{\mathrm{alg}}$는 $A_k(X)$의 subgroup $A_k(X)_{\mathrm{alg}}$로부터 결정된다. 

Family $V$에서 $t$를 움직여 얻는 class들은 $T$의 Chow group을 통해 다룰 수 있다. 

::: 명제 2
$T$가 smooth projective curve이고 $V\subseteq X\times T$가 위와 같은 $(k+1)$차원 subvariety라 하자. 그럼 $[t]$를 $[V(t)]$로 옮기는 homomorphism $\Psi_V:A_0(T)\rightarrow A_k(X)$가 존재한다. 따라서 $A_k(X)_{\mathrm{alg}}$는 divisible group이다. 
:::
::: 증명
$V$에서 $T$와 $X$로의 projection을 각각 $f$와 $p$라 하자. $T$의 $0$-cycle $D$는 Cartier divisor이고, $f$가 dominant이므로 $f^\ast D$가 정의된다. $\Psi_V(D)=p_\ast(f^\ast D\cdot[V])$라 하면 이는 $D$에 대하여 linear이고, $D$가 principal이면 $f^\ast D$도 principal이므로 $0$이다. ([§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="otdmj" }) $T$는 projective이므로 $p$는 proper이고, $p_\ast[f^{-1}(t)]=[V(t)]$이다. 

$A_0(T)$의 degree $0$ class들의 group은 $T$의 genus가 $0$이면 $0$이고, 그렇지 않으면 $\Jac(T)$와 isomorphic하다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="6u869" }) 복소토러스는 divisible이고, $A_k(X)_{\mathrm{alg}}$는 이러한 group들의 image로 생성되므로 divisible이다. 
:::

Chow group의 연산들이 algebraic equivalence를 보존한다는 것을 보이기 위해, 정의를 Gysin homomorphism으로 다시 적자. $\iota_t:\{t\}\rightarrow T$는 codimension $1$의 regular embedding이므로 $\beta\in A_{k+1}(X\times T)$에 대하여 $\beta_t=\iota_t^!\beta\in A_k(X)$가 정의된다. $\beta=[V]$이고 $V$가 $T$를 dominate하면 $\beta_t=[V(t)]$이다. ([§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="4wzig" }) $V$가 $T$를 dominate하지 않으면 어떤 $s\in T$에 대하여 $V\subseteq X\times\{s\}$이고, $t\neq s$이면 $V$는 $X\times\{t\}$와 만나지 않으며 $t=s$이면 $\mathcal{O}_T(t)$의 $\{t\}$로의 restriction이 trivial이므로, 모든 $t$에 대하여 $\beta_t=0$이다. 따라서 $A_k(X)_{\mathrm{alg}}$는 smooth curve $T$와 $\beta\in A_{k+1}(X\times T)$, $t_0,t_1\in T$에 대한 $\beta_{t_1}-\beta_{t_0}$들로 생성되는 group이다. 

::: 명제 3
Algebraically equivalent to $0$인 class들은 proper pushforward, flat pullback, refined Gysin homomorphism, vector bundle의 Chern class와의 cap product, 그리고 임의의 class와의 exterior product에 의해 algebraically equivalent to $0$인 class로 옮겨진다. 특히 smooth variety $X$에 대하여 $A^\ast(X)_{\mathrm{alg}}$는 $A^\ast(X)$의 ideal이다. 
:::
::: 증명
$\Phi$가 이 연산들 가운데 하나라 하자. $X$를 $X\times T$로 바꾸어 같은 연산을 적용한 것을 $\Phi_T$라 하면 $\Phi(\beta_t)=(\Phi_T(\beta))_t$이다. 이는 pushforward, pullback, Chern class에 대해서는 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="c3h0d" }이고, refined Gysin homomorphism과 exterior product에 대해서는 [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="cmq3t" }이다. 따라서 $\Phi(\beta_{t_1}-\beta_{t_0})$은 다시 같은 꼴이다. 마지막 주장은 $\alpha\cdot\beta=\Delta_X^!(\alpha\times\beta)$로부터 얻는다. 
:::

## Homological equivalence와 numerical equivalence

나머지 두 관계는 cycle이 갖는 불변량을 비교하여 정의한다. 하나는 앞선 글의 cycle class map이고, 다른 하나는 intersection number이다. 

::: 정의 4
Scheme $X$의 $k$-cycle $\alpha$가 $\cl(\alpha)=0\in H_{2k}^{BM}(X)$을 만족하면 $\alpha$가 *homologically equivalent to $0$*이라 한다. $X$가 $n$차원 smooth projective variety일 때, 모든 $\beta\in A_{n-k}(X)$에 대하여 $\deg(\alpha\cdot\beta)=0$이면 $\alpha$가 *numerically equivalent to $0$*이라 한다. 
:::

이러한 class들의 subgroup을 각각 $A_k(X)_{\mathrm{hom}}$과 $A_k(X)_{\mathrm{num}}$으로, cycle들의 subgroup을 $Z_k(X)_{\mathrm{hom}}$과 $Z_k(X)_{\mathrm{num}}$으로 적자. $X$가 surface이고 $k=1$이면 numerical equivalence는 우리가 이미 정의한 것이다. ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋정의 9](/ko/math/algebraic_varieties/riemann_roch_surfaces#def9){: data-lid="qfau8" })

::: 명제 5
$n$차원 smooth projective variety $X$에 대하여 다음이 성립한다. 

1. $A_k(X)_{\mathrm{alg}}\subseteq A_k(X)_{\mathrm{hom}}\subseteq A_k(X)_{\mathrm{num}}$이다. 
2. $A^\ast(X)_{\mathrm{hom}}$과 $A^\ast(X)_{\mathrm{num}}$은 $A^\ast(X)$의 ideal이고, smooth projective variety들 사이의 morphism $\varphi$에 대하여 $\varphi_\ast$와 $\varphi^!$은 이들을 보존한다. 
3. $Z_k(X)/Z_k(X)_{\mathrm{num}}$은 finitely generated free abelian group이다. 
:::
::: 증명
1. 첫째 inclusion은 [§Cycle class map, ⁋정리 5](/ko/math/intersection_theory/cycle_class_map#thm5){: data-lid="f5dbn" }이다. 둘째 inclusion은 $\deg(\alpha\cdot\beta)=\int_X\cl(\alpha)\cup\cl(\beta)$로부터 얻는다. ([§Cycle class map, ⁋따름정리 9](/ko/math/intersection_theory/cycle_class_map#cor9){: data-lid="e05lw" })
2. Homological equivalence에 대해서는 $\cl$이 곱, pullback, pushforward와 교환하는 것으로부터 분명하다. 또 위의 식에 의하여 numerical equivalence는 cohomology class만으로 결정되므로, $\alpha,\gamma\in A^\ast(X)$와 $\varphi:X\rightarrow Y$, $\beta\in A^\ast(Y)$에 대하여 cup product의 결합법칙과 projection formula로부터 

    $$\deg((\alpha\cdot\gamma)\cdot\beta')=\deg(\alpha\cdot(\gamma\cdot\beta')),\qquad\deg(\varphi_\ast\alpha\cdot\beta)=\deg(\alpha\cdot\varphi^!\beta)$$

    를 얻는다. 여기서 $\beta'\in A^\ast(X)$이다. 첫째 식은 $A^\ast(X)_{\mathrm{num}}$이 ideal임을, 둘째 식은 $\varphi_\ast$와 $\varphi^!$이 numerical equivalence를 보존함을 보인다. 
3. $Z_k(X)/Z_k(X)_{\mathrm{hom}}$은 finitely generated group $H_{2k}(X)$의 subgroup이므로 그 quotient인 $Z_k(X)/Z_k(X)_{\mathrm{num}}$도 finitely generated이다. 만일 $m\neq0$에 대하여 $m\alpha$가 numerically equivalent to $0$이면 $m\deg(\alpha\cdot\beta)=0$이므로 $\alpha$도 그러하다. 즉 이 quotient는 torsion을 갖지 않는다. 
:::

즉 rational equivalence를 포함하여 네 관계는 뒤로 갈수록 약해진다. Cellular variety에서는 이들이 모두 같다. 실제로 이 경우 $\cl:A_k(X)\rightarrow H_{2k}(X)$는 isomorphism이고 $H_{2k}(X)$는 torsion을 갖지 않으므로, Poincaré duality에 의하여 numerically equivalent to $0$인 class는 $0$이다. ([§Cycle class map, ⁋정리 12](/ko/math/intersection_theory/cycle_class_map#thm12){: data-lid="ukoqk" }) 일반적으로는 각각의 inclusion에서 등호가 성립하지 않을 수 있다. 

## 0-cycle과 curve

$0$-cycle의 경우 rational equivalence를 제외한 관계들은 degree만으로 결정된다. 이를 위해 다음의 보조정리가 필요하다. 

::: 보조정리 6
Projective variety $X$의 dimension이 $1$ 이상이면, 임의의 유한집합 $S\subseteq X$를 포함하는 closed irreducible curve가 존재한다. 
:::
::: 증명
$S$가 적어도 두 점을 갖는다고 해도 된다. $n=\dim X$라 하자. $n=1$이면 $X$ 자신을 택하면 된다. $n\geq2$라 하고 $\pi:X'\rightarrow X$를 $S$를 따른 blowup, $X'\subseteq\mathbb{P}^N$이라 하자. $s\in S$에 대하여 $\pi^{-1}(s)$는 $X'$의 effective Cartier divisor의 공집합이 아닌 open이고 closed인 subset이므로 pure dimension $n-1$이다. 일반적인 hyperplane $H_1,\ldots,H_{n-1}$을 택하면 [\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="03lj4" }에 의하여 $C'=X'\cap H_1\cap\cdots\cap H_{n-1}$은 irreducible curve이다. $\pi^{-1}(s)$는 $n-1$차원이므로 $n-1$개의 hyperplane의 교집합과 만난다. 따라서 $\pi(C')$은 $S$를 포함하는 irreducible closed subset이고, $S$가 두 점 이상을 가지므로 curve이다. 
:::

::: 명제 7
Projective variety $X$에 대하여 $A_0(X)_{\mathrm{alg}}=A_0(X)_{\mathrm{hom}}$이고, 이는 degree가 $0$인 class들의 group이다. $X$가 smooth이면 이는 $A_0(X)_{\mathrm{num}}$과도 같다. 
:::
::: 증명
$X$는 connected이므로 $H_0(X)=\mathbb{Z}$이고 $\cl:A_0(X)\rightarrow H_0(X)$는 degree이다. 따라서 두 점 $x,y\in X$에 대하여 $[x]-[y]$가 algebraically equivalent to $0$임을 보이면 첫째 주장을 얻는다. $\dim X\geq1$이라 해도 된다. [보조정리 6](#lem6){: data-lid="ct9al" }의 curve의 normalization을 $T$라 하면 morphism $\nu:T\rightarrow X$와 $\nu(t_1)=x$, $\nu(t_0)=y$인 $t_0,t_1\in T$가 존재한다. $V\subseteq X\times T$를 $\nu$의 graph라 하면 $V(t)$는 reduced point $\nu(t)$이므로 $[x]-[y]=[V(t_1)]-[V(t_0)]$이다. $X$가 smooth일 때, numerically equivalent to $0$인 $0$-cycle은 $\beta=[X]$와의 곱을 생각하면 degree가 $0$이다. 
:::

특히 genus가 $g\geq1$인 smooth projective curve $C$에서 algebraic, homological, numerical equivalence는 모두 degree가 같다는 관계이고, 이들과 rational equivalence의 차이는 

$$A_0(C)_{\mathrm{alg}}=A_0(C)_{\mathrm{hom}}\cong\Jac(C)$$

이다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="d5iul" }) 즉 $A_0(C)/A_0(C)_{\mathrm{alg}}=\mathbb{Z}$는 discrete한 불변량이고, $A_0(C)_{\mathrm{alg}}$는 $g$차원 복소토러스로 parametrize되는 연속적인 부분이다. 다음 절에서 볼 것과 같이 divisor의 경우에도 같은 일이 일어난다. 

## Divisor

$X$를 $n$차원 smooth projective variety라 하자. $A^1(X)\cong\Pic(X)$이고 ([\[대수다양체\] §저우 군, ⁋명제 11](/ko/math/algebraic_varieties/chow_groups#prop11){: data-lid="fwtjn" }) [§Cycle class map, ⁋명제 6](/ko/math/intersection_theory/cycle_class_map#prop6){: data-lid="ccnu8" }에 의하여 $\cl:A^1(X)\rightarrow H^2(X,\mathbb{Z})$는 이 isomorphism에 의해 $c_1$에 대응된다. Projective variety 위의 holomorphic line bundle은 GAGA에 의하여 algebraic이므로, exponential sequence $0\rightarrow\mathbb{Z}\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_X^\ast\rightarrow0$은 다음의 exact sequence 

$$0\rightarrow H^1(X,\mathbb{Z})\rightarrow H^1(X,\mathcal{O}_X)\rightarrow\Pic(X)\xrightarrow{c_1}H^2(X,\mathbb{Z})\rightarrow H^2(X,\mathcal{O}_X)\tag{1}$$

을 준다. (마지막에서 둘째 map은 부호를 무시하면 $c_1$이다.) $c_1$의 kernel을 $\Pic^0(X)$로 적자. Hodge decomposition에 의하여 합성 $H^1(X,\mathbb{R})\rightarrow H^1(X,\mathbb{C})\rightarrow H^1(X,\mathcal{O}_X)$는 real vector space의 isomorphism이므로 ([\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="bv8ha" })

$$\Pic^0(X)=H^1(X,\mathcal{O}_X)/H^1(X,\mathbb{Z})\cong H^1(X,\mathbb{R})/H^1(X,\mathbb{Z})$$

는 차원이 $h^1(X,\mathcal{O}_X)$인 복소토러스이다. $a\in H^1(X,\mathbb{R})$에 대응되는 line bundle은 loop $\sigma$를 따른 holonomy가 $\exp(\pm2\pi i\int_\sigma a)$인 flat unitary line bundle이고, 부호는 $a$와 $\sigma$에 의존하지 않는다. 

Homologically equivalent to $0$인 divisor가 algebraically equivalent to $0$임을 보이려면 $\Pic^0(X)$의 모든 원소를 curve로 parametrize된 family로 얻어야 한다. $X$ 안의 curve $C$를 잡고 $X\times C$ 위의 적당한 line bundle을 $X\times\{t\}$로 제한하여 이러한 family를 만들 것이다. 

::: 정리 8
Smooth projective variety $X$에 대하여 다음이 성립한다. 

1. $A^1(X)_{\mathrm{alg}}=A^1(X)_{\mathrm{hom}}\cong\Pic^0(X)$이다. 
2. $A^1(X)/A^1(X)_{\mathrm{alg}}\cong H^2(X,\mathbb{Z})\cap H^{1,1}(X)$이다. 특히 이는 finitely generated이다. 여기서 우변은 $H^2(X,\mathbb{C})$에서의 image가 $H^{1,1}(X)$에 속하는 원소들의 group이다. 
3. $A^1(X)_{\mathrm{num}}/A^1(X)_{\mathrm{hom}}$은 $H^2(X,\mathbb{Z})$의 torsion subgroup과 isomorphic하다. 
:::
::: 증명
$X$의 projective embedding을 하나 고정하고 $h=c_1(\mathcal{O}_X(1))\in H^2(X,\mathbb{Z})$라 하자. 

1. $n=1$이면 [명제 7](#prop7){: data-lid="g8jm6" }이므로 $n\geq2$라 하자. $A^1(X)_{\mathrm{hom}}=\Pic^0(X)$이고 $A^1(X)_{\mathrm{alg}}\subseteq A^1(X)_{\mathrm{hom}}$이므로 $\Pic^0(X)\subseteq A^1(X)_{\mathrm{alg}}$임을 보이면 된다. $H^1(X,\mathbb{Z})\neq0$이라 해도 된다. 

    *Line bundle의 구성.* $j:C\rightarrow X$를 $n-1$개의 일반적인 hyperplane section의 교집합인 smooth irreducible curve라 하자. ([\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="m0et9" }) $\cl[C]=h^{n-1}$이므로 $a\in H^1(X,\mathbb{Q})$에 대하여 $j_\ast j^\ast a=h^{n-1}\cup a$이다. Hard Lefschetz 정리에 의하여 $L^{n-1}=h^{n-1}\cup-:H^1(X,\mathbb{Q})\rightarrow H^{2n-1}(X,\mathbb{Q})$는 isomorphism이므로 ([\[복소기하학\] §Hodge 이론, ⁋정리 13](/ko/math/complex_geometry/hodge_theory#thm13){: data-lid="krmou" }), 적당한 양의 정수 $N$에 대하여 

    $$\psi=N(L^{n-1})^{-1}\circ j_\ast:H^1(C,\mathbb{Z})\rightarrow H^1(X,\mathbb{Z})$$

    가 정의되고 $\psi\circ j^\ast=N\cdot\id$이다. 따라서 $\psi$를 $\mathbb{R}$로 확장한 것은 전사이다. 또 특히 $j^\ast$는 단사이므로 $C$의 genus는 $1$ 이상이다. $j_\ast$는 $H^{1,0}(C)$와 $H^{0,1}(C)$를 각각 $H^{n,n-1}(X)$와 $H^{n-1,n}(X)$로 옮기고 $L^{n-1}$은 type을 $(n-1,n-1)$만큼 옮기므로, $\psi$는 type을 보존한다. 

    $C$의 Poincaré duality에 의하여, 임의의 $c\in H^1(C,\mathbb{Z})$에 대하여 $\sum_ia_i\int_Cb_i\cup c=\psi(c)$를 만족하는 원소 $e=\sum_ia_i\otimes b_i\in H^1(X,\mathbb{Z})\otimes H^1(C,\mathbb{Z})$가 유일하게 존재한다. $H^{1,0}(C)$의 두 원소의 cup product는 $0$이고 $H^{0,1}(C)$에서도 그러하므로, $e$의 $H^{1,0}(X)\otimes H^{1,0}(C)$ 성분은 $H^{0,1}(C)$를 $H^{1,0}(X)$로 옮기고 $H^{0,1}(X)\otimes H^{0,1}(C)$ 성분은 $H^{1,0}(C)$를 $H^{0,1}(X)$로 옮긴다. $\psi$는 type을 보존하므로 이 두 성분은 $0$이고, $e$를 $H^2(X\times C,\mathbb{Z})$의 원소로 보면 이는 type $(1,1)$이다. 따라서 $e$의 $H^2(X\times C,\mathcal{O})$에서의 image는 $0$이고, 식 (1)을 $X\times C$에 적용하면 $c_1(\mathcal{P})=e$인 line bundle $\mathcal{P}$를 얻는다. 

    *Holonomy의 계산.* $t_0\in C$를 고정하고 $f(t)=\mathcal{P}\vert_{X\times\{t\}}\otimes\mathcal{P}\vert_{X\times\{t_0\}}^{-1}\in\Pic(X)$라 하자. $\mathcal{P}=\mathcal{O}(D)$라 하면 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="ux21e" }에 의하여 $f(t)$에 대응되는 class는 $[D]_t-[D]_{t_0}$이므로 $f(t)\in A^1(X)_{\mathrm{alg}}$이다. 따라서 $f(t)$들이 $\Pic^0(X)$를 생성함을 보이면 된다. 

    $e$를 holomorphic 1-form들과 그 complex conjugate들의 곱으로 적으면, 위의 type에 대한 관찰로부터 $e$는 $X\times C$ 위의 real $(1,1)$-form $\varepsilon=\sum_ia_i\wedge b_i$로 represent된다. 여기서 $a_i$와 $b_i$는 $X$와 $C$ 위의 닫힌 real 1-form이고, 각각 holomorphic 1-form의 실수부들의 일차결합이다. $\partial\bar\partial$-lemma에 의하여 $\mathcal{P}$에는 Chern connection의 curvature가 $-2\pi i\varepsilon$인 Hermitian metric이 존재한다. ([\[복소기하학\] §Kodaira 매장정리, ⁋정의 3](/ko/math/complex_geometry/kodaira_embedding_theorem#def3){: data-lid="wwj9r" }) $\varepsilon$의 $X\times\{t\}$로의 restriction은 $0$이므로 $\mathcal{P}\vert_{X\times\{t\}}$는 flat unitary line bundle이다. $X$의 loop $\sigma$와 $t_0$에서 $t$까지의 path $\delta$에 대하여, $\sigma\times\{t\}$와 $\sigma\times\{t_0\}$을 따른 holonomy의 비는 $\sigma\times\delta$ 위에서의 curvature의 적분에 의해 결정되고, 이는 

    $$\exp\Bigl(\pm2\pi i\sum_i\int_\sigma a_i\int_\delta b_i\Bigr)$$

    이다. 따라서 $H^1(X,\mathbb{R})/H^1(X,\mathbb{Z})$에서 $f(t)=\pm\sum_i\bigl(\int_\delta b_i\bigr)a_i$이고, 부호는 $t$와 $\delta$에 의존하지 않는다. 

    *생성.* $\delta\in H_1(C,\mathbb{R})$에 대하여 $G(\delta)=\sum_i\bigl(\int_\delta b_i\bigr)a_i\in H^1(X,\mathbb{R})$라 하자. Poincaré duality로 $H_1(C,\mathbb{R})\cong H^1(C,\mathbb{R})$라 보면 $G$는 부호를 무시하면 $\psi$를 $\mathbb{R}$로 확장한 것이므로 전사이고, $H_1(C,\mathbb{Z})$를 $H^1(X,\mathbb{Z})$로 옮긴다. 한편 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋명제 1](/ko/math/riemann_surfaces/abel_theorem#prop1){: data-lid="mg578" }에 의하여 $\Jac(C)\cong H_1(C,\mathbb{R})/H_1(C,\mathbb{Z})$이다. $t_0$에서 $t$까지의 path $\delta$를 따른 적분은 $\Omega^1(C)$ 위의 linear functional이므로 한 원소 $\overline{\delta}\in H_1(C,\mathbb{R})$에 대응되고, 그 $\Jac(C)$에서의 class는 $A(t)=\int_{t_0}^t$이다. $b_i$는 holomorphic 1-form의 실수부이므로 $\int_\delta b_i=\int_{\overline{\delta}}b_i$이고, 따라서 $f(t)=\pm G(\overline{\delta})$이다. [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="7583n" }에 의하여 $A(t)$들은 $\Jac(C)$를 생성하므로, $f(t)$들은 $G$가 유도하는 전사인 homomorphism $\Jac(C)\rightarrow H^1(X,\mathbb{R})/H^1(X,\mathbb{Z})\cong\Pic^0(X)$의 image를 생성한다. 

2. 첫째 결과에 의하여 좌변은 $c_1$의 image이다. 식 (1)에 의하여 이는 $H^2(X,\mathcal{O}_X)=H^{0,2}(X)$에서의 image가 $0$인 원소들의 group이다. 정수 계수 class의 $(2,0)$ 성분은 $(0,2)$ 성분의 complex conjugate이므로 이는 $(1,1)$ 성분만을 갖는다는 것과 같다. 

3. $H^2(X,\mathbb{Z})$의 torsion 원소의 $H^2(X,\mathbb{C})$에서의 image는 $0$이므로 둘째 결과에 의하여 이는 어떤 divisor class $D$의 $c_1$이고, $m\cl(D)=0$이면 $m\deg(D\cdot\beta)=0$이므로 $D$는 numerically equivalent to $0$이다. 거꾸로 $D$가 numerically equivalent to $0$이라 하고 $x=c_1(D)\in H^2(X,\mathbb{R})$라 하자. $n=1$이면 $x=0$이다. $n\geq2$이면 $X$의 hyperplane section들과의 intersection number로부터 

    $$\int_Xx\cup h^{n-1}=0,\qquad\int_Xx\cup x\cup h^{n-2}=0$$

    을 얻는다. 첫째 식은 $x$가 primitive라는 것이고, $0$이 아닌 primitive인 real $(1,1)$-class $x$는 Hodge–Riemann bilinear relation에 의하여 $\int_Xx\cup x\cup h^{n-2}<0$을 만족하므로 $x=0$이다. 즉 $c_1(D)$는 torsion이다. 따라서 $c_1$은 원하는 isomorphism을 유도한다. 
:::

$A^1(X)/A^1(X)_{\mathrm{alg}}$를 $X$의 *Néron–Severi group*이라 부르고 $\operatorname{NS}(X)$로 적는다. 이 정리에 의하여 divisor의 세 관계 가운데 algebraic equivalence와 homological equivalence는 같고, numerical equivalence와 이들의 차이는 finite group이다. 이 group은 실제로 $0$이 아닐 수 있다. 

::: 예시 9 (Enriques surface)
$\mathbb{P}^5$의 homogeneous coordinate을 $\x_0,\x_1,\x_2,\y_0,\y_1,\y_2$라 하고, 일반적인 quadratic form $Q_i,Q_i'$에 대하여 $Q_i(\x)+Q_i'(\y)=0$ $(i=1,2,3)$으로 정의되는 $X\subseteq\mathbb{P}^5$를 생각하자. 이러한 quadratic form들 $Q(\x)+Q'(\y)$가 이루는 linear system은 base point를 갖지 않고, 표수 $0$에서 base point가 없는 linear system의 일반적인 원소는 smooth이므로 $X$는 smooth surface이다. 또 양의 차원의 complete intersection이므로 $X$는 connected이다. $\omega_X=\mathcal{O}_X(-6+2+2+2)=\mathcal{O}_X$이고 $H^1(X,\mathcal{O}_X)=0$이므로 $\rchi(X,\mathcal{O}_X)=2$이다. 

$\iota(\x,\y)=(\x,-\y)$는 $X$의 involution이다. $\mathbb{P}^5$에서 그 fixed point는 $\x=0$이거나 $\y=0$인 점이고, $\mathbb{P}^2$의 일반적인 세 conic은 공통된 점을 갖지 않으므로 $X$에는 $\iota$의 fixed point가 없다. 따라서 $S=X/\iota$는 smooth projective surface이고 $\pi:X\rightarrow S$는 degree $2$의 étale morphism이다. $\rchi(S,\mathcal{O}_S)=\rchi(X,\mathcal{O}_X)/2=1$이고, $\pi^\ast:H^1(S,\mathcal{O}_S)\rightarrow H^1(X,\mathcal{O}_X)=0$은 단사이므로 $h^1(S,\mathcal{O}_S)=0$이다. 그러므로 $h^0(S,\omega_S)=h^2(S,\mathcal{O}_S)=0$이고, 특히 canonical divisor의 class $K_S$는 $A^1(S)$에서 $0$이 아니다. 

한편 $\pi^\ast K_S=K_X=0$이므로 $2K_S=\pi_\ast\pi^\ast K_S=0$이다. 따라서 $K_S$는 numerically equivalent to $0$이다. 그러나 $\Pic^0(S)=0$이므로 $c_1(K_S)$는 $H^2(S,\mathbb{Z})$의 $0$이 아닌 torsion 원소이고, $K_S$는 homologically equivalent to $0$이 아니다. 
:::

## Griffiths group

[명제 7](#prop7){: data-lid="yln1c" }과 [정리 8](#thm8){: data-lid="j3cpp" }에 의하여 $k=0$과 $k=n-1$일 때 algebraic equivalence와 homological equivalence는 같다. 나머지 차원에서 이들의 차이를 재기 위해 다음을 정의한다. 

::: 정의 10
Smooth projective variety $X$에 대하여 

$$\operatorname{Griff}_k(X)=A_k(X)_{\mathrm{hom}}/A_k(X)_{\mathrm{alg}}$$

를 $X$의 *Griffiths group*이라 부른다. 
:::

따라서 $\operatorname{Griff}_k(X)$가 $0$이 아닐 수 있는 가장 작은 경우는 threefold의 curve들이다. 다음은 Griffiths와 Clemens의 결과로, 이 경우에 실제로 homological equivalence가 algebraic equivalence보다 약하다는 것을 보여준다. 아래에서 일반적인 quintic threefold라는 것은 $\mathbb{P}^4$의 smooth quintic hypersurface들의 parameter space에서 셀 수 있는 개수의 proper closed subvariety들의 합집합 밖의 원소를 뜻한다. 

::: 정리 11 (Griffiths, Clemens)
일반적인 quintic threefold $X\subseteq\mathbb{P}^4$에 대하여 다음이 성립한다. 

1. $X$에 포함되는 서로 다른 두 직선 $\ell_1,\ell_2$에 대하여, $[\ell_1]-[\ell_2]$는 homologically equivalent to $0$이지만 이의 $0$이 아닌 어떠한 배수도 algebraically equivalent to $0$이 아니다. 
2. $\operatorname{Griff}_1(X)\otimes\mathbb{Q}$는 무한차원 $\mathbb{Q}$-벡터공간이다. 
:::

두 직선의 homology class가 같다는 것은 $H_2(X,\mathbb{Z})\cong H_2(\mathbb{P}^4,\mathbb{Z})=\mathbb{Z}$이고 이 isomorphism이 curve를 그 degree로 옮긴다는 것으로부터 알 수 있다. 정리의 핵심은 이들을 구별하는 불변량을 찾는 것이고, Griffiths는 이를 위해 Abel–Jacobi map을 homologically equivalent to $0$인 cycle들로 일반화하였다. Algebraically equivalent to $0$인 cycle들의 image는 복소토러스에 포함되는 abelian variety이지만, 일반적인 quintic threefold에서는 이러한 abelian variety가 $0$뿐이다. 

Jacobian에서도 이러한 예가 나타난다. Genus가 $g\geq1$인 smooth projective curve $C$를 Abel–Jacobi map에 의해 $J=\Jac(C)$의 subvariety로 보고, $x\mapsto-x$에 의한 $C$의 image를 $C^-$라 하자. $H_2(J,\mathbb{Z})=\bigwedge^2H_1(J,\mathbb{Z})$이고 $x\mapsto-x$는 $H_1(J,\mathbb{Z})$에 $-1$로 작용하므로, $H_2(J,\mathbb{Z})$에는 자명하게 작용한다. 따라서 $[C]-[C^-]$는 항상 homologically equivalent to $0$이다. $g\leq2$이면 이는 algebraically equivalent to $0$이지만, Ceresa는 $g\geq3$인 일반적인 $C$에 대하여 그렇지 않다는 것을 증명하였다. 

반면 homological equivalence와 numerical equivalence는 torsion을 무시하면 항상 같을 것으로 예상된다. 즉 numerically equivalent to $0$인 cycle의 적당한 배수가 homologically equivalent to $0$이라는 것이 추정이며, 이는 Grothendieck의 standard conjecture들 가운데 하나이다. $k=0$과 $k=n-1$인 경우는 [명제 7](#prop7){: data-lid="4p1in" }과 [정리 8](#thm8){: data-lid="6fwzy" }이고, Lieberman은 $X$의 차원이 $4$ 이하이거나 $X$가 abelian variety인 경우에 이를 증명하였으나 일반적인 경우는 알려져 있지 않다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Voi]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry I, II*, Cambridge University Press, 2002–2003.  
**[Gri]** P. A. Griffiths, On the periods of certain rational integrals I, II, *Annals of Mathematics* 90 (1969), 460–541.  
**[Cle]** H. Clemens, Homological equivalence, modulo algebraic equivalence, is not finitely generated, *Publications Mathématiques de l'IHÉS* 58 (1983), 19–38.  
**[Cer]** G. Ceresa, $C$ is not algebraically equivalent to $C^-$ in its Jacobian, *Annals of Mathematics* 117 (1983), 285–291.  
**[Lie]** D. I. Lieberman, Numerical and homological equivalence of algebraic cycles on Hodge manifolds, *American Journal of Mathematics* 90 (1968), 366–374.
