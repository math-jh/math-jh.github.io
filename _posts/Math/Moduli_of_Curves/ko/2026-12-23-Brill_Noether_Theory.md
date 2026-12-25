---
title: "Brill–Noether 이론"
description: "곡선 위에서 주어진 degree와 차원을 갖는 linear series들의 모듈라이를 degeneracy locus로 구성하고, 그 차원의 하한인 Brill–Noether number를 얻는다. 이 공간의 tangent space를 Petri map으로 나타내고, Thom–Porteous formula로 그 class를 계산하여 존재 정리를 증명한다."
excerpt: "Linear series의 모듈라이의 구성과 차원, Petri map, 존재 정리"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/brill_noether_theory
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 30

published: false
---

곡선 $C$에서 $\mathbb{P}^r$로의 nondegenerate morphism, 즉 image가 어떤 hyperplane에도 포함되지 않는 morphism은 line bundle $\mathcal{L}$과 그 section들의 $(r+1)$차원 공간으로 주어지므로, 곡선이 $\mathbb{P}^r$로의 degree $d$의 nondegenerate morphism을 갖는지를 알려면 먼저 $h^0(\mathcal{L})\geq r+1$인 degree $d$ line bundle이 존재하는지를 알아야 한다. $d\geq2g-1$이면 $h^0(\mathcal{L})=d+1-g$이므로 답은 Riemann–Roch 정리로 끝나지만, $d$가 작으면 $h^0(\mathcal{L})$은 $\mathcal{L}$에 따라 달라진다. 이번 글에서는 $h^0(\mathcal{L})\geq r+1$인 $\mathcal{L}$들의 공간을 $\Pic^d(C)$의 closed subscheme으로 구성하고, 그 차원과 tangent space를 살펴본 뒤 이것이 언제 공집합이 아닌지 알아본다. 

이 글에서 $C$는 algebraically closed field $\mathbb{K}$ 위의 genus $g\geq1$인 smooth connected projective curve이고, 표수에 대한 가정은 필요할 때 적는다. Base scheme $T$는 locally Noetherian $\mathbb{K}$-scheme이다. 점 $p_0\in C$를 고정하면 [§Picard scheme과 Jacobian의 family, ⁋정리 6](/ko/math/moduli_of_curves/picard_schemes#thm6){: data-lid="toduf" }에 의하여 $\Pic^d(C)$는 $g$차원의 smooth projective variety이고, $C\times\Pic^d(C)$ 위에는 $p_0\times\Pic^d(C)$에서 trivial한 Poincaré line bundle $\mathcal{P}$가 있다. Morphism $u:T\rightarrow\Pic^d(C)$에 대하여 $C\times T$로의 $\mathcal{P}$의 pullback을 $\mathcal{P}_T$로 적고, line bundle의 class와 그에 해당하는 $\Pic^d(C)$의 점을 같은 기호로 적는다. 정수 $r\geq0$과 $d$에 대하여

$$s=g-d+r,\qquad\rho=\rho(g,r,d)=g-(r+1)(g-d+r)$$

이라 하자. $\rho$를 *Brill–Noether number*라 부른다. Riemann–Roch 정리에 의하여 $h^0(\mathcal{L})\geq r+1$인 것은 $h^1(\mathcal{L})\geq s$인 것과 같다. 따라서 $s\leq0$이면 모든 $\mathcal{L}\in\Pic^d(C)$가 이 조건을 만족하고, 앞으로는 $s\geq0$이라 한다. 

## 특수한 line bundle의 locus

$h^0(\mathcal{L})$은 $\mathcal{L}$에 대하여 upper semicontinuous이므로 ([§Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="lc02k" }) $h^0(\mathcal{L})\geq r+1$인 점들은 closed subset을 이룬다. 여기에 scheme 구조를 주기 위하여 $R^1\pr_{2\ast}\mathcal{P}$를 사용하자. $C$는 $1$차원이므로 $R^1\pr_{2\ast}\mathcal{P}$는 base change와 교환되고 ([§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="12kc3" }), 점 $\mathcal{L}$에서의 fiber는 $H^1(C,\mathcal{L})$이다. 

::: 정의 1
$s\geq1$이라 하자. Coherent sheaf $R^1\pr_{2\ast}\mathcal{P}$의 $s-1$번째 Fitting ideal이 정의하는 $\Pic^d(C)$의 closed subscheme을 $W^r_d(C)$로 적는다. $s=0$이면 $W^r_d(C)=\Pic^d(C)$로 둔다. 
:::

Module $M$이 $n$개의 원소로 생성되고 $\varphi$가 그 relation들의 행렬이면, $M$의 $i$번째 Fitting ideal은 $\varphi$의 $(n-i)\times(n-i)$ minor들이 생성하는 ideal이다. ([\[가환대수학\] §Fitting 아이디얼, ⁋정의 2](/ko/math/commutative_algebra/fitting_ideals#def2){: data-lid="fy18n" }) 우리의 경우 이러한 표현을 $\Pic^d(C)$ 전체에서 한 번에 얻을 수 있다. $C$ 위의 degree $m$ effective divisor $E$를 $d+m\geq2g-1$이고 $e=d+m+1-g\geq r+1$이 되도록 택하고, $\mathcal{P}(E)=\mathcal{P}\otimes\pr_1^\ast\mathcal{O}_C(E)$라 하자. 그럼

$$\mathcal{E}=\pr_{2\ast}\mathcal{P}(E),\qquad\mathcal{F}=\pr_{2\ast}\bigl(\mathcal{P}(E)\vert_{E\times\Pic^d(C)}\bigr)$$

는 각각 rank $e$와 $m$의 vector bundle이고 모두 base change와 교환된다. $\mathcal{E}$에 대해서는 [§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="93x1r" }이고, $\mathcal{F}$에 대해서는 $E\times\Pic^d(C)\rightarrow\Pic^d(C)$가 degree $m$의 finite flat morphism이기 때문이다. $R^1\pr_{2\ast}\mathcal{P}(E)=0$이므로, $0\rightarrow\mathcal{P}\rightarrow\mathcal{P}(E)\rightarrow\mathcal{P}(E)\vert_{E\times\Pic^d(C)}\rightarrow0$의 pushforward는 exact sequence

$$0\rightarrow\pr_{2\ast}\mathcal{P}\rightarrow\mathcal{E}\overset{\gamma}{\rightarrow}\mathcal{F}\rightarrow R^1\pr_{2\ast}\mathcal{P}\rightarrow0\tag{1}$$

을 준다. 점 $\mathcal{L}$에서 $\gamma$의 fiber는 $H^0(C,\mathcal{L}(E))\rightarrow H^0(E,\mathcal{L}(E)\vert_E)$이고, 그 kernel은 $H^0(C,\mathcal{L})$이다. 

::: 명제 2
위의 상황에서 다음이 성립한다. 

1. $W^r_d(C)$는 $\gamma$의 rank가 $e-r-1$ 이하인 degeneracy locus $D_{e-r-1}(\gamma)$이다. 특히 후자는 $E$의 선택에 의존하지 않는다. 
2. $W^r_d(C)$의 closed point는 $h^0(\mathcal{L})\geq r+1$인 $\mathcal{L}\in\Pic^d(C)$들이다. 
3. $s\geq1$이라 하자. $\mathcal{M}$이 $C\times T$ 위의 fiber의 degree가 $d$인 line bundle이면, $\mathcal{M}$이 정의하는 $T\rightarrow\Pic^d(C)$가 $W^r_d(C)$를 지나는 것은 $R^1\pr_{2\ast}\mathcal{M}$의 $s-1$번째 Fitting ideal이 $0$인 것과 동치이다. 특히 $W^r_d(C)$는 $\mathcal{P}$의 선택에 의존하지 않는다. 
:::
::: 증명
1. 식 (1)은 $R^1\pr_{2\ast}\mathcal{P}$의 local presentation이므로, $s\geq1$이면 $s-1$번째 Fitting ideal은 $\gamma$의 $(m-s+1)\times(m-s+1)$ minor들로 생성된다. $m-s+1=e-r$이므로 이는 $D_{e-r-1}(\gamma)$의 정의이다. ([\[교차이론\] §Degeneracy locus, ⁋정의 1](/ko/math/intersection_theory/degeneracy_loci#def1){: data-lid="qkh0q" }) $s=0$이면 $e-r-1=m$이고 $\gamma$의 rank는 항상 $m$ 이하이므로 양변은 모두 $\Pic^d(C)$이다. 마지막 주장은 Fitting ideal이 presentation의 선택에 의존하지 않는다는 것이다. ([\[가환대수학\] §Fitting 아이디얼, ⁋정리 3](/ko/math/commutative_algebra/fitting_ideals#thm3){: data-lid="g5c70" })
2. $\mathcal{L}$에서 $\gamma$의 rank는 $e-h^0(\mathcal{L})$이다. 
3. $T$에서 local하게 $\mathcal{M}\cong\mathcal{P}_T$이고, line bundle을 tensor하는 것은 Fitting ideal을 바꾸지 않는다. $R^1\pr_{2\ast}\mathcal{P}_T$는 $R^1\pr_{2\ast}\mathcal{P}$의 pullback이고 Fitting ideal은 base change와 교환되므로 ([\[가환대수학\] §Fitting 아이디얼, ⁋명제 5](/ko/math/commutative_algebra/fitting_ideals#prop5){: data-lid="41vah" }) 주장이 성립한다. 
:::

$s\geq1$이면 Serre duality에 의하여 $\mathcal{L}\mapsto\omega_C\otimes\mathcal{L}^\vee$은 $W^r_d(C)$의 점들과 $W^{s-1}_{2g-2-d}(C)$의 점들 사이의 bijection이고, $\rho=g-(r+1)s$는 이 대칭에서 보존된다. 

::: 정리 3
$W^r_d(C)$가 공집합이 아니면 그 모든 irreducible component의 차원은 $\rho$ 이상이다. 
:::
::: 증명
$\Pic^d(C)$는 $g$차원이고 $D_{e-r-1}(\gamma)$의 기대되는 codimension은

$$\bigl(e-(e-r-1)\bigr)\bigl(m-(e-r-1)\bigr)=(r+1)(g-d+r)$$

이다. 따라서 [\[교차이론\] §Degeneracy locus, ⁋정리 5](/ko/math/intersection_theory/degeneracy_loci#thm5){: data-lid="1yuzv" }의 첫째 결과를 적용하면 된다. 
:::

$W^{r+1}_d(C)$는 $W^r_d(C)$의 closed subscheme이다. Section의 개수를 더 요구하면 실제로 더 작은 locus를 얻는다. 

::: 명제 4
$W^r_d(C)$의 어떤 irreducible component도 $W^{r+1}_d(C)$에 포함되지 않는다. 
:::
::: 증명
Component $X$가 $W^{r+1}_d(C)$에 포함된다 하고, $h^0(\mathcal{L})$이 최소인 $\mathcal{L}\in X$를 택하여 $a=h^0(\mathcal{L})\geq r+2$라 하자. $\lvert\mathcal{L}\rvert$의 base point가 아닌 $p$를 택하면 $h^0(\mathcal{L}(-p))=a-1$이고, Riemann–Roch 정리에 의하여

$$h^1(\mathcal{L}(-p))=h^1(\mathcal{L})=a-(d+1-g)\geq s+1\geq1$$

이다. 따라서 $H^0(C,\omega_C\otimes\mathcal{L}^\vee(p))$의 $0$이 아닌 원소가 존재하고, 그 base point가 아닌 $q$에 대하여 $h^1(\mathcal{L}(q-p))=h^1(\mathcal{L}(-p))-1$이므로 $h^0(\mathcal{L}(q-p))=a-1$이다. 

한편 $(\mathcal{L}',p,q)\mapsto\mathcal{L}'(q-p)$가 정의하는 $X\times C\times C\rightarrow\Pic^d(C)$의 image $X'$은 irreducible closed subset이다. 임의의 $\mathcal{L}'\in X$에 대하여 $h^0(\mathcal{L}'(q-p))\geq h^0(\mathcal{L}')-1\geq r+1$이므로 $X'\subseteq W^r_d(C)$이고, $p=q$인 점들을 생각하면 $X\subseteq X'$이다. $X$가 component이므로 $X'=X$인데, 위의 $\mathcal{L}(q-p)$는 $X'$의 점이면서 $h^0=a-1$이므로 $a$의 최소성에 모순이다. 
:::

## Linear series의 모듈라이

$C$에서 projective space로의 morphism을 정하는 것은 $\mathcal{L}$만이 아니라 $H^0(C,\mathcal{L})$의 부분공간이다. Degree $d$ line bundle $\mathcal{L}$과 $(r+1)$차원 부분공간 $V\subseteq H^0(C,\mathcal{L})$의 쌍 $(\mathcal{L},V)$를 $C$ 위의 degree $d$, 차원 $r$의 *linear series* 혹은 $g^r_d$라 부른다. $\mathcal{L}$에서 $\ker\gamma$가 $H^0(C,\mathcal{L})$이므로, 이들은 모두 $\mathcal{E}$의 $(r+1)$차원 부분공간으로 볼 수 있다. 

::: 정의 5
Grassmann bundle $q:\Gr(r+1,\mathcal{E})\rightarrow\Pic^d(C)$의 universal subbundle을 $\mathcal{S}$라 하자. 합성 $\mathcal{S}\rightarrow q^\ast\mathcal{E}\rightarrow q^\ast\mathcal{F}$가 정의하는 $\mathcal{S}^\vee\otimes q^\ast\mathcal{F}$의 section의 zero scheme을 $G^r_d(C)$로 적는다. 
:::

::: 명제 6
다음이 성립한다. 

1. $T$에 대하여 $G^r_d(C)(T)$는 morphism $u:T\rightarrow\Pic^d(C)$와, rank $r+1$의 locally free sheaf $\mathcal{V}\subseteq\pr_{2\ast}\mathcal{P}_T$로서 모든 $t\in T$에 대하여 $\mathcal{V}\otimes\kappa(t)\rightarrow H^0(C_t,\mathcal{P}_t)$가 단사인 것의 쌍 $(u,\mathcal{V})$들의 집합이다. 여기서 $\mathcal{P}_t$는 $\mathcal{P}_T$의 $C_t=C\times\Spec\kappa(t)$로의 restriction이다. 특히 $G^r_d(C)$는 $E$의 선택에 의존하지 않고, 그 closed point는 $C$ 위의 $g^r_d$들이다. 
2. $G^r_d(C)$가 공집합이 아니면 그 모든 irreducible component의 차원은 $\rho$ 이상이다. 
3. $q$는 전사인 projective morphism $\psi:G^r_d(C)\rightarrow W^r_d(C)$를 유도한다. $\mathcal{L}$ 위의 $\psi$의 fiber는 $\Gr(r+1,H^0(C,\mathcal{L}))$이고, $\psi$는 $W^r_d(C)\setminus W^{r+1}_d(C)$ 위에서 isomorphism이다. 
:::
::: 증명
1. $\Gr(r+1,\mathcal{E})$의 $T$-point는 $u$와 $u^\ast\mathcal{E}=\pr_{2\ast}\mathcal{P}_T(E)$의 rank $r+1$ subbundle $\mathcal{V}$의 쌍이다. 이것이 $G^r_d(C)$에 속하는 것은 $\mathcal{V}\rightarrow u^\ast\mathcal{F}$가 $0$인 것, 즉 $\mathcal{V}\subseteq\ker(u^\ast\gamma)=\pr_{2\ast}\mathcal{P}_T$인 것이다. 한편 $u^\ast\mathcal{E}$의 locally free subsheaf가 subbundle인 것은 모든 $t$에서 $\mathcal{V}\otimes\kappa(t)\rightarrow H^0(C_t,\mathcal{P}_t(E))$가 단사인 것과 같고, $\mathcal{V}\subseteq\pr_{2\ast}\mathcal{P}_T$이면 이 map은 $H^0(C_t,\mathcal{P}_t)$를 지난다. 
2. $\Gr(r+1,\mathcal{E})$는 $g+(r+1)(e-r-1)$차원의 variety이고 $G^r_d(C)$는 국소적으로 $(r+1)m$개의 식으로 정의된다. $e-r-1-m=-s$이므로 모든 component의 차원은 $g-(r+1)s=\rho$ 이상이다. 
3. $G^r_d(C)$ 위에서 $q^\ast\gamma$는 rank $e-r-1$ bundle $q^\ast\mathcal{E}/\mathcal{S}$를 지나므로 $(e-r)\times(e-r)$ minor가 모두 $0$이고, $\psi$가 정의된다. Fiber에 대한 주장은 첫째 결과이고, 이로부터 $\psi$는 전사이다. $\mathcal{E}$와 $\mathcal{F}$가 trivial인 open subset 위에서 $\gamma$는 $m\times e$ 행렬들의 공간으로의 morphism을 주고, $\psi$는 [\[교차이론\] §Degeneracy locus, ⁋보조정리 2](/ko/math/intersection_theory/degeneracy_loci#lem2){: data-lid="kxret" }의 $\eta$를 이 morphism으로 base change한 것이다. $\eta$는 rank가 정확히 $e-r-1$인 행렬들 위에서 isomorphism이므로 마지막 주장을 얻는다. 
:::

따라서 다음의 commutative diagram

{% diagram Math/Moduli_of_Curves/Brill_Noether_Theory-1.svg width="12.79em" alt="linear series의 모듈라이와 Grassmann bundle" %}

을 얻는다. $m>g$이도록 $E$를 택하면 $e=d+m+1-g>d+1\geq h^0(\mathcal{L})$이므로, $h^0(\mathcal{L})$이 $r+1$보다 클 때 $\psi$의 fiber는 한 점이 아니지만 $\Gr(r+1,\mathcal{E})$의 fiber 전체도 아니다. 따라서 이는 일반적으로 cartesian이 아니다. 다음 section에서 보듯이 $s\geq1$이면 $W^r_d(C)$는 이러한 $\mathcal{L}$에서 singular이지만, $G^r_d(C)$는 그 위에서도 smooth일 수 있다. 

## Petri map

$\Pic^d(C)$의 $\mathcal{L}$에서의 tangent space는 translation과 [§Picard scheme과 Jacobian의 family, ⁋명제 8](/ko/math/moduli_of_curves/picard_schemes#prop8){: data-lid="p8muw" }에 의하여 $H^1(C,\mathcal{O}_C)$이고, 이는 $H^0(C,\omega_C)$의 dual이다. 따라서 그 부분공간은 $H^0(C,\omega_C)$의 어떤 원소들과의 pairing이 $0$이라는 조건으로 적을 수 있다. $\mathcal{L}$을 $\xi\in H^1(C,\mathcal{O}_C)$의 방향으로 변형하면서 section $\sigma$를 함께 변형하는 것에 대한 obstruction은 $\xi\sigma\in H^1(C,\mathcal{L})$이고, 이 공간은 $H^0(C,\omega_C\otimes\mathcal{L}^\vee)$의 dual이므로 이 조건에 나타나는 $H^0(C,\omega_C)$의 원소는 $\mathcal{L}$과 $\omega_C\otimes\mathcal{L}^\vee$의 section의 곱이다. 

::: 정의 7
$(\mathcal{L},V)$가 $C$ 위의 linear series일 때, section들의 곱이 정의하는 선형사상

$$\mu_V:V\otimes H^0(C,\omega_C\otimes\mathcal{L}^\vee)\rightarrow H^0(C,\omega_C)$$

을 $(\mathcal{L},V)$의 *Petri map*이라 부른다. $V=H^0(C,\mathcal{L})$인 경우 이를 $\mu_\mathcal{L}$로 적는다. 
:::

부분공간 $A\subseteq H^0(C,\omega_C)$에 대하여 $A^\perp\subseteq H^1(C,\mathcal{O}_C)$를 Serre duality에 대한 annihilator라 하자. 

::: 정리 8
$(\mathcal{L},V)\in G^r_d(C)$에 대하여 exact sequence

$$0\rightarrow\Hom\bigl(V,H^0(C,\mathcal{L})/V\bigr)\rightarrow T_{(\mathcal{L},V)}G^r_d(C)\rightarrow(\im\mu_V)^\perp\rightarrow0$$

이 존재하고, $\dim T_{(\mathcal{L},V)}G^r_d(C)=\rho+\dim\ker\mu_V$이다. 따라서 $G^r_d(C)$가 $(\mathcal{L},V)$에서 차원 $\rho$로 smooth인 것은 $\mu_V$가 단사인 것과 동치이다. 
:::
::: 증명
[명제 6](#prop6){: data-lid="lhvh4" }에 의하여 tangent vector는 $\mathcal{L}$의 $C[\epsilon]=C\times\Spec\mathbb{K}[\epsilon]$으로의 확장 $\mathcal{L}'$과, $\epsilon=0$에서 $V$가 되는 rank $r+1$의 free $\mathbb{K}[\epsilon]$-submodule $V'\subseteq H^0(C[\epsilon],\mathcal{L}')$의 쌍이다. $\mathcal{L}'$의 $\mathcal{L}$ 위의 identity를 확장하는 automorphism은 $1+b\epsilon$, $b\in\mathbb{K}$의 곱셈이고 이는 $V'$을 보존하므로, $V'$은 $\mathcal{L}'$의 isomorphism class에 대하여 잘 정의된다. 

$C$의 affine open cover $\{U_i\}$에 대한 $\mathcal{L}$의 transition function을 $g_{ij}$라 하고, $\mathcal{L}'$의 transition function을 $g_{ij}(1+\epsilon f_{ij})$라 하자. $(f_{ij})$는 $\mathcal{L}'$에 해당하는 $\xi\in H^1(C,\mathcal{O}_C)$를 나타낸다. $\sigma\in H^0(C,\mathcal{L})$이 $\sigma_i$들로 주어질 때, $\sigma_i+\epsilon\tau_i$들이 $\mathcal{L}'$의 section을 이루는 것은

$$\tau_i-g_{ij}\tau_j=g_{ij}f_{ij}\sigma_j$$

인 것이다. 우변은 $\xi\sigma\in H^1(C,\mathcal{L})$을 나타내는 cocycle이므로, $\sigma$가 $\mathcal{L}'$의 section으로 확장되는 것은 $\xi\sigma=0$인 것과 동치이다. Serre duality의 pairing은 곱 $H^1(C,\mathcal{L})\otimes H^0(C,\omega_C\otimes\mathcal{L}^\vee)\rightarrow H^1(C,\omega_C)$으로 주어지므로, 모든 $\sigma\in V$에 대하여 $\xi\sigma=0$인 것은 모든 $\sigma\in V$와 $\tau\in H^0(C,\omega_C\otimes\mathcal{L}^\vee)$에 대하여 $\xi$와 $\sigma\tau$의 pairing이 $0$인 것, 즉 $\xi\in(\im\mu_V)^\perp$인 것과 같다. 

이러한 $\xi$에 대하여 선형인 lift $l:V\rightarrow H^0(C[\epsilon],\mathcal{L}')$을 택하면 $V'=l(V)+\epsilon V$는 원하는 submodule이고, 모든 $V'$은 이러한 꼴이다. 다른 lift는 선형사상 $\tau:V\rightarrow H^0(C,\mathcal{L})$에 대하여 $l+\epsilon\tau$이고, 이것이 같은 $V'$을 주는 것은 $\tau(V)\subseteq V$인 것과 같다. $\xi=0$이면 $l$을 inclusion으로 택할 수 있으므로 exact sequence를 얻는다. 이제 $h^0(\mathcal{L})-h^1(\mathcal{L})=d+1-g$이므로

$$\begin{aligned}\dim T_{(\mathcal{L},V)}G^r_d(C)&=(r+1)\bigl(h^0(\mathcal{L})-r-1\bigr)+g-\dim\im\mu_V\\&=(r+1)\bigl(h^0(\mathcal{L})-r-1\bigr)+g-(r+1)h^1(\mathcal{L})+\dim\ker\mu_V\\&=g-(r+1)(g-d+r)+\dim\ker\mu_V\end{aligned}$$

이다. [명제 6](#prop6){: data-lid="sygm3" }에 의하여 $(\mathcal{L},V)$에서 $G^r_d(C)$의 local ring의 차원은 $\rho$ 이상이고 $\dim T_{(\mathcal{L},V)}G^r_d(C)$ 이하이다. 따라서 $\mu_V$가 단사이면 이 local ring은 $\rho$차원의 regular local ring이고, 거꾸로 이것이 $\rho$차원의 regular local ring이면 $\dim\ker\mu_V=0$이다. 
:::

::: 정리 9
$\mathcal{L}\in W^r_d(C)$라 하자. 

1. $h^0(\mathcal{L})=r+1$이면 $T_\mathcal{L}W^r_d(C)=(\im\mu_\mathcal{L})^\perp$이고 그 차원은 $\rho+\dim\ker\mu_\mathcal{L}$이다. 
2. $h^0(\mathcal{L})\geq r+2$이면 $T_\mathcal{L}W^r_d(C)=T_\mathcal{L}\Pic^d(C)$이다. 특히 $s\geq1$이면 $W^r_d(C)$는 $W^{r+1}_d(C)$의 모든 점에서 singular이다. 
:::
::: 증명
첫째 결과는 [정리 8](#thm8){: data-lid="u5kzm" }과 $\psi$가 $\mathcal{L}$의 근방에서 isomorphism이라는 것에서 나온다. 

둘째 결과를 보이자. $\mathcal{L}$에서의 $\Pic^d(C)$의 tangent vector를 따라 $\gamma$를 pullback하여 행렬 $M+\epsilon N$으로 적으면 $M$의 rank는 $e-h^0(\mathcal{L})\leq e-r-2$이다. $M+\epsilon N$의 $(e-r)\times(e-r)$ minor의 상수항은 $M$의 $(e-r)\times(e-r)$ minor이고, $\epsilon$의 계수는 $M$의 $(e-r-1)\times(e-r-1)$ minor들과 $N$의 성분들의 곱의 합이다. 이들은 모두 $0$이므로 이 tangent vector는 $W^r_d(C)$에 속한다. 이제 $s\geq1$이라 하고 $W^r_d(C)\neq\Pic^d(C)$임을 보이자. 이를 보이면 $\mathcal{L}$에서 $W^r_d(C)$의 차원은 $g$보다 작고 tangent space의 차원은 $g$이므로 $\mathcal{L}$은 singular point이다. $d\leq g-1$이면 $h^0(\mathcal{L})\geq1$인 $\mathcal{L}$들은 $d$차원인 $\Sym^d(C)$의 image에 속하므로 일반적인 $\mathcal{L}$에 대하여 $h^0(\mathcal{L})=0$이다. $d\geq g$이면 $\deg(\omega_C\otimes\mathcal{L}^\vee)\leq g-2$이므로 같은 이유로 일반적인 $\mathcal{L}$에 대하여 $h^1(\mathcal{L})=0$이다. 두 경우 모두 $\mathcal{L}\notin W^r_d(C)$이다. 
:::

$r=0$인 경우는 이미 알고 있는 대상이다. 

::: 예시 10
$V$가 $\sigma\in H^0(C,\mathcal{L})$로 생성되는 $1$차원 공간이면 $\mu_V$는 $\sigma$의 곱셈이므로 단사이다. 따라서 $0\leq d\leq g$일 때 $G^0_d(C)$는 $\rho(g,0,d)=d$차원의 smooth projective scheme이다. 실제로 [명제 6](#prop6){: data-lid="jz2vq" }과 [§Picard scheme과 Jacobian의 family, ⁋명제 4](/ko/math/moduli_of_curves/picard_schemes#prop4){: data-lid="7kq60" }의 증명에서와 같이 $\pr_{2\ast}\mathcal{P}_T$의 line subbundle은 relative effective divisor와 같으므로, $G^0_d(C)$는 $\Sym^d(C)$이고 $\psi$는 Abel map이다. 

$d=g-1$이면 $e=m$이고 $W^0_{g-1}(C)$는 $\det\gamma$가 정의하는 effective divisor이다. 이는 $\Sym^{g-1}(C)$의 image이므로 irreducible이고, [명제 4](#prop4){: data-lid="r1s7j" }에 의하여 $h^0(\mathcal{L})=1$인 점을 가지며, [정리 9](#thm9){: data-lid="k1bb0" }에 의하여 이러한 점들에서 smooth이다. 따라서 $W^0_{g-1}(C)$는 reduced이고 그 singular locus는 정확히 $W^1_{g-1}(C)$이다. $\mathbb{K}=\mathbb{C}$이면 $W^0_{g-1}(C)$는 theta divisor $\Theta$의 translate이므로 ([§Period map과 Torelli 정리, ⁋정리 8](/ko/math/moduli_of_curves/torelli_theorem#thm8){: data-lid="xikil" }), [정리 3](#thm3){: data-lid="7h7x0" }에 의하여 $\Sing\Theta$의 모든 component의 차원은 $\rho(g,1,g-1)=g-4$ 이상이다. 
:::

$r=1$일 때에는 $\mu_V$의 kernel을 다음과 같이 계산할 수 있다. 

::: 명제 11 (Base-point-free pencil trick)
$(\mathcal{L},V)$가 $g^1_d$이고 $B$가 $V$의 base point들의 divisor라 하자. 그럼 $\ker\mu_V\cong H^0(C,\omega_C\otimes\mathcal{L}^{-2}(B))$이다. 
:::
::: 증명
$V\otimes\mathcal{O}_C\rightarrow\mathcal{L}(-B)$는 전사이고 그 kernel은 determinant를 비교하면 $\mathcal{L}^\vee(B)$이다. 여기에 $\omega_C\otimes\mathcal{L}^\vee$을 tensor한 exact sequence

$$0\rightarrow\omega_C\otimes\mathcal{L}^{-2}(B)\rightarrow V\otimes\omega_C\otimes\mathcal{L}^\vee\rightarrow\omega_C(-B)\rightarrow0$$

에서 global section을 취하면 된다. 
:::

특정한 곡선에서는 $\ker\mu_\mathcal{L}$이 $0$이 아니고 $W^r_d(C)$의 차원이 $\rho$보다 클 수 있다. 

::: 예시 12
$\mathbb{K}=\mathbb{C}$이고 $C$가 genus $g\geq2$의 hyperelliptic curve라 하자. $\mathcal{M}$을 유일한 $g^1_2$의 line bundle, $x:C\rightarrow\mathbb{P}^1$을 이것이 정의하는 degree $2$ morphism, $\iota$를 hyperelliptic involution이라 하면 $\omega_C\cong\mathcal{M}^{g-1}$이다. ([\[리만 곡면\] §Canonical map, ⁋정리 2](/ko/math/riemann_surfaces/canonical_maps#thm2){: data-lid="h789l" }) 또 $0\leq j\leq g-1$이면 $h^0(\mathcal{M}^j)=j+1$이므로 ([\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="1blf7" }), $H^0(C,\mathcal{M}^j)$는 $x$에 대한 degree $j$ 이하의 polynomial들로 이루어진다. 

$r\geq1$, $s\geq1$, $d\geq2r$이라 하고 $\mathcal{L}\in W^r_d(C)$의 effective divisor에서 $p+\iota(p)$ 꼴의 부분을 모두 떼어 내어 $\mathcal{L}\cong\mathcal{M}^a(E)$로 적자. 여기서 $E$는 $p+\iota(p)$ 꼴의 divisor를 포함하지 않는 effective divisor이고, $k=\deg E$라 하면 $d=2a+k$이다. $h^0(\mathcal{L})\geq r+1>d+1-g$이므로 $h^1(\mathcal{L})>0$이다. 필요하면 $\mathbb{P}^1$의 좌표를 바꾸어 $E$가 $x$의 pole을 포함하지 않는다고 하자. $H^0(C,\omega_C\otimes\mathcal{L}^\vee)$는 $\mathcal{M}^{g-1-a}$의 section으로서 $E$에서 $0$인 것들, 즉 degree $k$의 polynomial $f_E$로 나누어떨어지는 degree $g-1-a$ 이하의 polynomial들의 공간이므로 $h^1(\mathcal{L})=g-a-k$이고, Riemann–Roch 정리에 의하여 $h^0(\mathcal{L})=a+1$이다. 따라서 $a\geq r$이고, $W^r_d(C)$는 $\Sym^{d-2r}(C)\rightarrow\Pic^d(C)$, $E\mapsto\mathcal{M}^r(E)$의 image이다. $d-2r=g-r-s<g$이고 일반적인 $E$에 대하여 $h^0(E)=1$이므로 이 image의 차원은 $d-2r$이고

$$\dim W^r_d(C)=d-2r=\rho+r(s-1)$$

이다. 즉 $s\geq2$이면 차원은 $\rho$보다 크다. 이를 Petri map으로 확인하자. $a=r$인 $\mathcal{L}=\mathcal{M}^r(E)$에 대하여 $H^0(C,\mathcal{L})$과 $H^0(C,\omega_C\otimes\mathcal{L}^\vee)$는 각각 degree $r$ 이하와 $s-1$ 이하의 polynomial들의 공간이고, $\mu_\mathcal{L}$의 image는 $f_E$에 degree $r+s-1$ 이하의 polynomial들을 곱한 것들이다. 따라서

$$\dim\ker\mu_\mathcal{L}=(r+1)s-(r+s)=r(s-1)$$

이고, [정리 9](#thm9){: data-lid="yfy8j" }에 의하여 $W^r_d(C)$는 이러한 점들에서 $d-2r$차원으로 smooth이다. 
:::

## 존재 정리

[정리 3](#thm3){: data-lid="ytzzc" }의 하한은 $W^r_d(C)$가 공집합이 아닐 때에만 의미가 있다. 이제 $\mathbb{K}=\mathbb{C}$라 하고, $\rho\geq0$이면 모든 $C$에 대하여 $W^r_d(C)\neq\emptyset$임을 보이자. Thom–Porteous formula에 의하면 $D_{e-r-1}(\gamma)$의 class는 $\mathcal{E}$와 $\mathcal{F}$의 Chern class로 주어지고, 이것이 $0$이 아니면 $D_{e-r-1}(\gamma)$는 공집합일 수 없다. 따라서 $H^\ast(\Pic^d(C);\mathbb{Q})$에서 이 Chern class들을 계산하면 충분하다. 

$J=J(C)$라 하자. $\mathcal{O}_C(dp_0)$를 tensor하는 것에 의하여 $\Pic^d(C)\cong J$이고, $J$의 translation은 identity와 homotopic하므로 앞으로 모든 $H^\ast(\Pic^d(C);\mathbb{Q})$를 $H^\ast(J;\mathbb{Q})$로 본다. $J$는 lattice $H_1(C;\mathbb{Z})$로 나눈 복소토러스이고 Abel–Jacobi map $C\rightarrow J$는 $H_1$에서 isomorphism을 유도한다. $H^1(C;\mathbb{Z})$의 basis $\alpha_1,\beta_1,\ldots,\alpha_g,\beta_g$를 $\int_C\alpha_i\beta_j=\delta_{ij}$, $\alpha_i\alpha_j=\beta_i\beta_j=0$이 되도록 택하고, 이들에 해당하는 $H^1(J;\mathbb{Z})$의 원소를 $a_i,b_i$라 하자. $H^\ast(J;\mathbb{Z})$는 $a_i,b_i$들이 생성하는 exterior algebra이다. 이제

$$\theta=\sum_{i=1}^ga_ib_i\in H^2(J;\mathbb{Z})$$

라 하고, $0\leq j\leq g$에 대하여 Abel map $\Sym^j(C)\rightarrow\Pic^j(C)\cong J$를 $u_j$라 하자. 

::: 보조정리 13 (Poincaré formula)
$\int_J\theta^g=g!$이다. 또 $0\leq j\leq g$이면 $u_{j\ast}[\Sym^j(C)]$의 Poincaré dual은 $\theta^{g-j}/(g-j)!$이다. 
:::
::: 증명
$C^j\rightarrow\Sym^j(C)$의 degree는 $j!$이므로, $\eta\in H^{2j}(J)$에 대하여 $\int_{\Sym^j(C)}u_j^\ast\eta$는 $C^j$로 pullback한 $\eta$의 적분을 $j!$로 나눈 것이다. $a_i$와 $b_i$의 $C^j$로의 pullback은 $\sum_k\pr_k^\ast\alpha_i$와 $\sum_k\pr_k^\ast\beta_i$이다. $\eta$가 $a_i,b_i$들의 monomial이면 이를 전개한 것에서 적분이 $0$이 아닌 항은 $j$개의 factor마다 두 개의 $1$차 class가 놓이고 그 곱이 $0$이 아닌 것인데, 이는 $\alpha_i$와 $\beta_i$가 짝을 이룰 때뿐이다. 따라서 $\eta$가 $\lvert I\rvert=j$인 $I\subseteq\{1,\ldots,g\}$에 대한 $\eta_I=\prod_{i\in I}a_ib_i$이면 $C^j$ 위의 적분은 $I$의 원소들을 $j$개의 factor에 배열하는 방법의 수 $j!$이고, 부호를 제외하고 $\eta_I$ 꼴이 아닌 monomial의 적분은 $0$이다. 즉

$$\int_{\Sym^j(C)}u_j^\ast\eta_I=1$$

이다. 일반적인 $D\in\Sym^g(C)$에 대하여 $h^0(D)=1$이므로 $u_g$는 birational이고, 따라서 $j=g$일 때 $I=\{1,\ldots,g\}$에 대하여 $\int_J\eta_I=1$이다. $a_ib_i$들은 서로 교환하고 제곱이 $0$이므로

$$\frac{\theta^{g-j}}{(g-j)!}=\sum_{\lvert K\rvert=g-j}\eta_K$$

이고, 특히 $j=0$에서 첫째 주장을 얻는다. 또 $\lvert I\rvert=j$이면 $\int_J\eta_I\cdot\theta^{g-j}/(g-j)!=1$이고, $\eta_I$ 꼴이 아닌 degree $2j$의 monomial과의 곱의 적분은 $0$이다. 이는 위에서 계산한 값과 같으므로 Poincaré duality에 의하여 주장을 얻는다. 
:::

$j=g-1$이면 $\theta$는 $\Sym^{g-1}(C)$의 image의 class이고, 따라서 theta divisor $\Theta$의 class이다. 

::: 보조정리 14
$H^\ast(\Pic^d(C);\mathbb{Q})$에서 $c(\mathcal{E})=e^{-\theta}$이고 $c(\mathcal{F})=1$이다. 
:::
::: 증명
$\mathcal{F}$는 $E$의 점 $p$들에 대한 $\mathcal{P}\vert_{p\times\Pic^d(C)}$들을 successive quotient로 갖는 filtration을 갖는다. $C$가 connected이므로 이들의 $c_1$은 $\mathcal{P}\vert_{p_0\times\Pic^d(C)}$의 것과 같은 $0$이고, $c(\mathcal{F})=1$이다. 

$n=d+m\geq2g-1$이라 하자. $\mathcal{O}_C(E)$를 tensor하는 isomorphism $\Pic^d(C)\cong\Pic^n(C)$에서 $\mathcal{P}(E)$는 $C\times\Pic^n(C)$ 위의 Poincaré line bundle $\mathcal{P}_n$에 해당한다. 따라서 $\mathcal{E}$는 rank $n+1-g$의 bundle $\mathcal{E}_n=\pr_{2\ast}\mathcal{P}_n$으로 바꾸어도 된다. [§Picard scheme과 Jacobian의 family, ⁋명제 4](/ko/math/moduli_of_curves/picard_schemes#prop4){: data-lid="yee44" }에 의하여 Abel map $u_n:\Sym^n(C)\rightarrow\Pic^n(C)$는 projective bundle $\mathbb{P}(\mathcal{E}_n)$이다. $C\times\Sym^n(C)$의 universal divisor를 $\Delta$라 하면, tautological line subbundle $\mathcal{O}(-1)\rightarrow u_n^\ast\mathcal{E}_n$은 $\mathcal{O}(\Delta)\cong(\id\times u_n)^\ast\mathcal{P}_n\otimes\pr_2^\ast\mathcal{O}(1)$을 준다. 이를 $p_0\times\Sym^n(C)$로 제한하면 $\mathcal{P}_n$은 trivial하고 $\Delta$는 $X_{p_0}=\{D\in\Sym^n(C)\mid D\geq p_0\}$이 되므로 $\mathcal{O}(1)\cong\mathcal{O}(X_{p_0})$이다. 

$C$가 connected이므로 $c_1(\mathcal{O}(X_p))\in H^2(\Sym^n(C))$는 $p$에 의존하지 않는다. 이를 $x$라 하자. 서로 다른 점 $p_1,\ldots,p_k$, $k\leq n$에 대하여 $X_{p_1}\cap\cdots\cap X_{p_k}$는 $D\geq p_1+\cdots+p_k$인 $D$들로 이루어지고, 이는 $\Sym^{n-k}(C)\rightarrow\Sym^n(C)$, $D'\mapsto D'+p_1+\cdots+p_k$의 image이다. $D'$이 $p_i$들과 다른 서로 다른 점들로 이루어지면 $D$의 근방에서 $\Sym^n(C)$는 $D$의 점들의 근방의 곱이고 $X_{p_i}$는 $p_i$의 근방의 좌표가 $0$인 곳이므로, 이 교집합은 일반적인 점에서 transverse이다. 따라서

$$x^k\cap[\Sym^n(C)]=[p_1+\cdots+p_k+\Sym^{n-k}(C)]$$

이다. 이제 [\[교차이론\] §Segre class와 Chern class, ⁋정의 1](/ko/math/intersection_theory/chern_classes#def1){: data-lid="xdxv4" }에 의하여, $0\leq i\leq g$일 때

$$s_i(\mathcal{E}_n)\cap[\Pic^n(C)]=u_{n\ast}\bigl(x^{n-g+i}\cap[\Sym^n(C)]\bigr)=u_{n\ast}[p_1+\cdots+p_{n-g+i}+\Sym^{g-i}(C)]$$

이다. 우변은 $u_{g-i}$에 의한 $[\Sym^{g-i}(C)]$의 pushforward의 translate이므로 [보조정리 13](#lem13){: data-lid="72b08" }에 의하여 $s_i(\mathcal{E}_n)=\theta^i/i!$이다. 따라서 $c(\mathcal{E}_n)=s(\mathcal{E}_n)^{-1}=e^{-\theta}$이다. 
:::

::: 정리 15 (Kempf, Kleiman–Laksov)
$\mathbb{K}=\mathbb{C}$이고 $r\geq0$, $s=g-d+r\geq0$이라 하자. 

1. $\rho\geq0$이면 $W^r_d(C)$와 $G^r_d(C)$는 공집합이 아니다. 
2. $W^r_d(C)$의 차원이 $\rho$이면, $H^{2(g-\rho)}(\Pic^d(C);\mathbb{Q})$에서 다음의 식

    $$[W^r_d(C)]=\left(\prod_{i=0}^r\frac{i!}{(g-d+r+i)!}\right)\theta^{g-\rho}$$

    이 성립한다. 
3. $\rho=0$이고 $W^r_d(C)$가 유한하면 그 length는 $g!\prod_{i=0}^ri!/(g-d+r+i)!$이다. 
:::
::: 증명
[보조정리 14](#lem14){: data-lid="vpztj" }에 의하여 $c(\mathcal{F}-\mathcal{E})=c(\mathcal{F})/c(\mathcal{E})=e^\theta$이다. $e-(e-r-1)=r+1$이고 $m-(e-r-1)=s$이므로, [\[교차이론\] §Degeneracy locus, ⁋정리 8](/ko/math/intersection_theory/degeneracy_loci#thm8){: data-lid="5y56n" }이 주는 class의 cohomology에서의 image는 ([\[교차이론\] §Cycle class map, ⁋명제 6](/ko/math/intersection_theory/cycle_class_map#prop6){: data-lid="nb6u8" })

$$\det\left(\frac{\theta^{s+j-i}}{(s+j-i)!}\right)_{1\leq i,j\leq r+1}=\det\left(\frac{1}{(s+j-i)!}\right)_{1\leq i,j\leq r+1}\theta^{(r+1)s}$$

이다. 여기서 음의 정수 $a$에 대하여 $1/a!=0$으로 둔다. $l_i=s+r+1-i$라 하면 $s+j-i=l_i-(r+1-j)$이므로

$$\frac{1}{(s+j-i)!}=\frac{1}{l_i!}\cdot l_i(l_i-1)\cdots(l_i-(r+1-j)+1)$$

이다. 우변의 둘째 factor는 $l_i$에 대한 degree $r+1-j$의 monic polynomial이므로 행렬식은 Vandermonde 행렬식으로 계산되고

$$\det\left(\frac{1}{(s+j-i)!}\right)=\frac{\prod_{i<j}(l_i-l_j)}{\prod_il_i!}=\frac{\prod_{i<j}(j-i)}{\prod_il_i!}=\prod_{i=0}^r\frac{i!}{(s+i)!}$$

이다. 이는 양수이다. $\rho\geq0$이면 $(r+1)s=g-\rho\leq g$이고 $\int_J\theta^g=g!\neq0$이므로 $\theta^{(r+1)s}\neq0$이다. 따라서 이 class는 $0$이 아니고, $D_{e-r-1}(\gamma)=W^r_d(C)$는 공집합이 아니다. $\psi$는 전사이므로 $G^r_d(C)$도 그러하다. $\Pic^d(C)$는 smooth이므로 Cohen–Macaulay이고, 따라서 $W^r_d(C)$의 차원이 $\rho$이면 [정리 3](#thm3){: data-lid="rq9f6" }에 의하여 이는 pure dimension $\rho$이고, [\[교차이론\] §Degeneracy locus, ⁋정리 5](/ko/math/intersection_theory/degeneracy_loci#thm5){: data-lid="hllb2" }의 셋째 결과에 의하여 위의 class는 $[W^r_d(C)]$이다. 셋째 결과는 둘째 결과를 $J$ 위에서 적분한 것이다. 
:::

이 증명에 쓰인 $c(\mathcal{E})$와 $c(\mathcal{F})$는 곡선의 genus에만 의존하고, 따라서 존재 정리는 특별한 곡선에서도 성립한다. $\rho=0$일 때의 수는 조합론적인 의미를 갖는다. 이 때 $g=(r+1)s$이고, 각각의 행이 $s$개의 칸으로 이루어진 $(r+1)$행의 직사각형 $\lambda=(s^{r+1})$에서 아래에서 $i+1$번째 행의 hook length는 $i+1,\ldots,i+s$이므로 그 곱은 $(s+i)!/i!$이다. 따라서 [\[대수적 조합론\] §대칭군의 표현, ⁋정리 16](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm16){: data-lid="a792y" }에 의하여

$$g!\prod_{i=0}^r\frac{i!}{(s+i)!}=f^{(s^{r+1})}$$

이고, 이는 모양이 $(s^{r+1})$인 standard tableau의 개수이다. $r=1$이면 $g=2s$이고 이는 Catalan number $\frac{1}{s+1}\binom{2s}{s}$이다. 

::: 따름정리 16
$\mathbb{C}$ 위의 genus $g\geq1$인 임의의 곡선 $C$에 대하여 degree가 $\lfloor(g+3)/2\rfloor$ 이하인 전사 morphism $C\rightarrow\mathbb{P}^1$이 존재한다. 
:::
::: 증명
$d=\lfloor(g+3)/2\rfloor$이면 $s=g-d+1\geq0$이고 $\rho(g,1,d)=2d-g-2\geq0$이다. 따라서 [정리 15](#thm15){: data-lid="ltgcs" }에 의하여 $C$ 위의 $g^1_d$가 존재하고, 그 base point들을 제거하면 원하는 morphism을 얻는다. 
:::

이제 낮은 genus에서 [정리 15](#thm15){: data-lid="pshjb" }의 수를 직접 확인하자. 

::: 예시 17
$g=4$이고 $r=1$, $d=3$이면 $s=2$, $\rho=0$이고 [정리 15](#thm15){: data-lid="p3tzn" }의 수는 $4!\cdot\frac{0!}{2!}\cdot\frac{1!}{3!}=2$이다. $C$를 $\mathbb{C}$ 위의 hyperelliptic이 아닌 genus $4$의 곡선이라 하자. $\mathcal{L}\in W^1_3(C)$이면 [\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="bcki9" }에 의하여 $h^0(\mathcal{L})=2$이고, base point $p$가 있다면 $\mathcal{L}(-p)$가 $g^1_2$를 주므로 $\mathcal{L}$은 basepoint-free이다. [명제 11](#prop11){: data-lid="19z9k" }에 의하여 $\ker\mu_\mathcal{L}\cong H^0(C,\omega_C\otimes\mathcal{L}^{-2})$이고 이 line bundle의 degree는 $0$이므로, $T_\mathcal{L}W^1_3(C)$는 $\mathcal{L}^2\cong\omega_C$일 때 $1$차원이고 그렇지 않으면 $0$이다. $\mathcal{L}^2\cong\omega_C$인 $\mathcal{L}$은 $2^8$개뿐이므로 $W^1_3(C)$는 유한하고, 그 length는 $2$이다. $\mathcal{L}\in W^1_3(C)$이면 Riemann–Roch 정리에 의하여 $\omega_C\otimes\mathcal{L}^\vee\in W^1_3(C)$이므로, $W^1_3(C)$는 서로 다른 두 reduced point $\mathcal{L}$, $\omega_C\otimes\mathcal{L}^\vee$이거나, $\mathcal{L}^2\cong\omega_C$인 한 점에 놓인 length $2$의 scheme이다. 

Canonical curve로 보면 두 경우는 다음과 같다. $C\subseteq\mathbb{P}^3$는 irreducible quadric $Q$와 cubic surface의 교집합이다. ([\[리만 곡면\] §Canonical map, ⁋정리 14](/ko/math/riemann_surfaces/canonical_maps#thm14){: data-lid="dfcd0" }) $\mathcal{L}\in W^1_3(C)$의 일반적인 divisor $D$는 서로 다른 세 점으로 이루어지고, $h^0(D)=2$이므로 이들은 한 직선 위에 있다. ([\[리만 곡면\] §Canonical map, ⁋명제 4](/ko/math/riemann_surfaces/canonical_maps#prop4){: data-lid="wwi8q" }) 이 직선은 $Q$와 세 점 이상에서 만나므로 $Q$에 포함된다. 즉 $g^1_3$은 $Q$의 ruling이 $C$에 자르는 것이다. $Q$가 smooth이면 ruling이 두 개이고, 두 ruling의 직선을 하나씩 포함하는 평면이 $\mathcal{L}\otimes\mathcal{L}'\cong\omega_C$임을 준다. $Q$가 cone이면 ruling은 하나이고, vertex를 지나는 평면이 $\mathcal{L}^2\cong\omega_C$임을 준다. [예시 10](#ex10){: data-lid="d36wr" }에 의하면 이는 $3$차원 variety $\Theta$가 두 개나 한 개의 singular point를 갖는다는 것이기도 하다. 
:::

$C$가 hyperelliptic이면 [예시 12](#ex12){: data-lid="2tpan" }에 의하여 $W^1_3(C)$는 $1$차원이고 length를 말할 수 없다. 이와 같이 [정리 15](#thm15){: data-lid="lcgh5" }의 셋째 결과에서 유한하다는 가정은 필요하다. 

::: 예시 18
$g=6$이고 $r=1$, $d=4$이면 $s=3$, $\rho=0$이고 [정리 15](#thm15){: data-lid="923rr" }의 수는 $6!\cdot\frac{0!}{3!}\cdot\frac{1!}{4!}=5$이다. $\mathbb{P}^2$의 어느 셋도 한 직선 위에 있지 않은 네 점 $P_1,\ldots,P_4$를 blowup한 surface를 $S$, exceptional divisor를 $E_i$, 직선의 pullback을 $H$라 하자. $-K_S=3H-\sum E_i$는 $S$를 $\mathbb{P}^5$에 embed하므로, [\[대수다양체\] §선형계, ⁋따름정리 12](/ko/math/algebraic_varieties/linear_systems#cor12){: data-lid="mkkx5" }에 의하여 $\lvert-2K_S\rvert$의 일반적인 원소 $C$는 smooth irreducible curve이다. $C$의 $\mathbb{P}^2$에서의 image $C_0$은 네 점 $P_i$를 중복도 $2$로 지나는 degree $6$의 곡선이다. Adjunction formula에 의하여 $2g-2=C\cdot(C+K_S)=2K_S^2=10$이므로 $g=6$이다. 또 $\omega_C\cong\mathcal{O}_S(-K_S)\vert_C$이고 $H^0(S,K_S)=0$이므로, $6$차원인 $H^0(S,-K_S)$는 $H^0(C,\omega_C)$와 같다. 즉 $\omega_C$의 section은 $P_1,\ldots,P_4$를 지나는 cubic이다. 

$P_i$를 지나는 직선들은 $C$에 degree $6-2=4$의 line bundle $\mathcal{L}_i=\mathcal{O}_S(H-E_i)\vert_C$의 pencil을, 네 점을 모두 지나는 conic들은 degree $12-8=4$의 $\mathcal{L}_5=\mathcal{O}_S(2H-\sum E_i)\vert_C$의 pencil을 자른다. 이들이 $W^1_4(C)$의 전부임을 보이자. $\mathcal{L}$이 $h^0(\mathcal{L})\geq2$인 degree $k\leq4$의 line bundle이고 $\lvert\mathcal{L}\rvert$가 basepoint-free라 하자. 일반적인 $D=p_1+\cdots+p_k\in\lvert\mathcal{L}\rvert$는 $E_i$들을 만나지 않는 서로 다른 점들로 이루어진다. $h^0(\mathcal{L}(-p_i))=h^0(\mathcal{L})-1$이므로 Riemann–Roch 정리에 의하여 $h^0(\omega_C(-D+p_i))=h^0(\omega_C(-D))$이다. 즉 $P_1,\ldots,P_4$와 $D$의 점들 중 $k-1$개를 지나는 cubic은 나머지 한 점도 지난다. 이 성질을 conic과 직선의 합집합인 cubic에 적용하자. 

$C\not\cong\mathbb{P}^1$이므로 $k\geq2$이다. $k=2$이면 네 점 $P_i$를 지나는 일반적인 conic과 $p_1$을 지나는 일반적인 직선의 합집합이 $p_2$를 지나지 않아 모순이다. $k=3$이라 하고 $P_1,\ldots,P_4,p_1$을 지나는 conic을 $Q_1$이라 하자. $Q_1$과, $p_2$를 지나고 $p_3$을 지나지 않는 직선의 합집합은 $p_3$을 지나야 하므로 $p_3\in Q_1$이고, 같은 이유로 $p_2\in Q_1$이다. 또 네 점 $P_i$를 지나는 일반적인 conic과 직선 $\ell=\overline{p_1p_2}$의 합집합에서 $p_3\in\ell$이다. 그럼 $Q_1$은 $\ell$과 세 점에서 만나므로 $\ell$을 포함하고, $Q_1$은 각각 두 개의 $P_i$를 지나는 두 직선의 합집합이다. 따라서 $\ell$과 $C_0$의 intersection number는 $2\cdot2+3=7$ 이상이 되어 $6$이라는 것에 모순이다. Base point를 제거할 수 있으므로 $C$ 위에는 $h^0\geq2$이고 degree가 $3$ 이하인 line bundle이 없다. 따라서 모든 $\mathcal{L}\in W^1_4(C)$는 $h^0(\mathcal{L})=2$이고 basepoint-free이다. 

$k=4$이고 $D$의 어떤 세 점, 가령 $p_1,p_2,p_3$이 직선 $\ell$ 위에 있다 하자. $\ell$과 네 점 $P_i$를 지나는 일반적인 conic의 합집합에서 $p_4\in\ell$이다. $\ell$이 어떤 $P_i$도 지나지 않는다면, $P_1,P_2,P_3,p_1,p_2$를 지나는 conic $Q'$과 직선 $\overline{P_4p_3}$의 합집합은 $p_4$를 지난다. $\overline{P_4p_3}\neq\ell$이므로 $p_4\in Q'$이고, $Q'$은 $\ell$의 세 점을 지나므로 $\ell$을 포함한다. 그럼 나머지 직선이 $P_1,P_2,P_3$을 모두 지나게 되어 모순이다. 따라서 $\ell$은 어떤 $P_i$를 지나고, $\ell$이 $C$에 자르는 degree $6$의 divisor는 $D$와 $C\cap E_i$의 합이므로 $\mathcal{L}\cong\mathcal{L}_i$이다. $D$의 어떤 세 점도 한 직선 위에 있지 않다면, $P_1,\ldots,P_4,p_1$을 지나는 conic $Q_1$과 직선 $\overline{p_2p_3}$의 합집합에서 $p_4\in Q_1$이고, 같은 이유로 $Q_1$은 $p_2,p_3$도 지난다. 따라서 $Q_1$이 $C$에 자르는 degree $12$의 divisor는 $D$와 $C\cap E_i$들의 합이고 $\mathcal{L}\cong\mathcal{L}_5$이다. 

$h^0(\mathcal{L}_i)=2$이므로 각각의 $\lvert\mathcal{L}_i\rvert$는 위의 pencil이고, 그 일반적인 원소를 비교하면 $\mathcal{L}_1,\ldots,\mathcal{L}_5$는 서로 다르다. 즉 $W^1_4(C)$는 다섯 개의 점이고, [정리 15](#thm15){: data-lid="9ud6h" }에 의하여 그 length도 $5$이므로 이들은 모두 reduced이다. 
:::

같은 genus $6$에서도 smooth plane quintic $C\subseteq\mathbb{P}^2$에 대해서는 결과가 다르다. $\mathcal{O}_C(1)$을 $\mathcal{O}_C(H)$로 적으면 모든 $p\in C$에 대하여 $h^0(\mathcal{O}_C(H-p))=2$이므로 $W^1_4(C)$는 $C$와 bijective인 $1$차원의 closed subset을 포함한다. 이 경우 $\omega_C\cong\mathcal{O}_C(2H)$는 very ample이므로 $C$는 hyperelliptic이 아니고, $\mathcal{L}=\mathcal{O}_C(H-p)$에 대한 [명제 11](#prop11){: data-lid="ru7wu" }의 $\ker\mu_\mathcal{L}\cong H^0(C,\mathcal{O}_C(2p))$는 $1$차원이다. 즉 $\dim T_\mathcal{L}W^1_4(C)=1$이다. 

## 일반적인 곡선

[정리 15](#thm15){: data-lid="1np6t" }와 마찬가지로 다음 결과는 임의의 곡선에 대하여 성립한다. Fulton과 Lazarsfeld는 $\mathcal{E}^\vee\otimes\mathcal{F}$가 ample이면 $\mathcal{E}\rightarrow\mathcal{F}$의 degeneracy locus가 기대되는 차원이 양수일 때 connected라는 것을 보이고 이를 $\gamma$에 적용하였다. 우리는 이를 증명 없이 받아들인다. 

::: 정리 19 (Fulton–Lazarsfeld)
$\mathbb{K}=\mathbb{C}$이고 $\rho\geq1$이라 하자. 그럼 $W^r_d(C)$는 connected이다. 
:::

반면 $\rho<0$이면 $W^r_d(C)$가 공집합이라는 것이나 $\rho\geq0$이면 그 차원이 $\rho$라는 것은, [예시 12](#ex12){: data-lid="k1e52" }에서 본 것과 같이 모든 곡선에 대하여 성립하는 것은 아니다. $g\geq2$일 때 *일반적인 곡선*에 대하여 어떤 성질이 성립한다는 것은, [§Stable curve의 stack, ⁋따름정리 9](/ko/math/moduli_of_curves/stack_of_stable_curves#cor9){: data-lid="lhiq7" }의 coarse space $M_g$의 dense open subset이 존재하여 거기에 속하는 모든 곡선이 그 성질을 만족한다는 뜻이다. 

::: 정리 20 (Griffiths–Harris)
$\mathbb{C}$ 위의 genus $g\geq2$인 일반적인 곡선 $C$에 대하여 다음이 성립한다. $\rho(g,r,d)<0$이면 $W^r_d(C)=\emptyset$이고, $\rho(g,r,d)\geq0$이고 $g-d+r\geq0$이면 $\dim W^r_d(C)=\rho(g,r,d)$이다. 
:::

이보다 강한 다음의 결과는 Petri가 추측하고 Gieseker가 증명하였다. 

::: 정리 21 (Gieseker–Petri)
$\mathbb{C}$ 위의 genus $g\geq2$인 일반적인 곡선 $C$ 위의 모든 line bundle $\mathcal{L}$에 대하여 $\mu_\mathcal{L}$은 단사이다. 
:::

두 정리의 증명은 이 글에서 다루지 않는다. [정리 21](#thm21){: data-lid="lox9k" }의 결론을 만족하는 곡선에서는 앞에서 살펴본 구조가 모두 가장 단순한 형태가 된다. 

::: 따름정리 22
$\mathbb{K}=\mathbb{C}$이고, $C$ 위의 모든 line bundle $\mathcal{L}$에 대하여 $\mu_\mathcal{L}$이 단사라 하자. 또 $s\geq1$이라 하자. 

1. $\rho<0$이면 $W^r_d(C)=\emptyset$이다. 
2. $\rho\geq0$이면 $G^r_d(C)$는 pure dimension $\rho$인 smooth projective scheme이다. $W^r_d(C)$는 pure dimension $\rho$이고 reduced이며 Cohen–Macaulay이고, 그 singular locus는 정확히 $W^{r+1}_d(C)$이다. 
3. $\rho\geq1$이면 $G^r_d(C)$와 $W^r_d(C)$는 irreducible이다. 
4. $\rho=0$이면 $W^r_d(C)$는 $g!\prod_{i=0}^ri!/(g-d+r+i)!$개의 reduced point들로 이루어진다. 
:::
::: 증명
1. $\mathcal{L}\in W^r_d(C)$이면 $h^0(\mathcal{L})\geq r+1$, $h^1(\mathcal{L})\geq s$이다. $\mu_\mathcal{L}$이 단사이므로 $(r+1)s\leq h^0(\mathcal{L})h^1(\mathcal{L})\leq g$이고 $\rho\geq0$이다. 
2. $\mu_V$는 $\mu_\mathcal{L}$의 restriction이므로 모두 단사이고, [정리 8](#thm8){: data-lid="9bkn4" }에 의하여 $G^r_d(C)$는 pure dimension $\rho$이고 smooth이다. $\psi$가 전사이므로 $\dim W^r_d(C)\leq\rho$이고, [정리 3](#thm3){: data-lid="anh3z" }과 [\[교차이론\] §Degeneracy locus, ⁋정리 5](/ko/math/intersection_theory/degeneracy_loci#thm5){: data-lid="t6cn1" }에 의하여 $W^r_d(C)$는 pure dimension $\rho$이고 Cohen–Macaulay이다. Singular locus에 대한 주장은 [정리 9](#thm9){: data-lid="4h519" }이다. [명제 4](#prop4){: data-lid="3i0zz" }에 의하여 $W^r_d(C)$는 모든 component의 일반적인 점에서 smooth이고, Cohen–Macaulay scheme은 embedded component를 갖지 않으므로 reduced이다. 
3. $W^r_d(C)$는 [정리 19](#thm19){: data-lid="wbnat" }에 의하여 connected이고, $\psi$는 fiber가 connected인 전사 proper morphism이므로 $G^r_d(C)$도 connected이다. $G^r_d(C)$는 smooth이므로 irreducible이고, 그 image인 $W^r_d(C)$도 그러하다. 
4. 둘째 결과에 의하여 $W^r_d(C)$는 유한하고 reduced이다. 따라서 [정리 15](#thm15){: data-lid="ykewa" }의 셋째 결과를 적용하면 된다. 
:::

$\rho=0$이면 넷째 결과의 수가 $1$보다 클 수 있으므로 셋째 결과는 일반적으로 성립하지 않는다. 가령 [예시 18](#ex18){: data-lid="5a8wv" }의 $C$에서 $W^1_4(C)$는 reduced point 다섯 개이고, [정리 9](#thm9){: data-lid="chzmq" }에 의하여 각각의 $\mu_{\mathcal{L}_i}$는 단사이다. 

[정리 20](#thm20){: data-lid="ka3pn" }의 어려움은 존재 정리와 달리 곡선이 일반적이라는 가정을 써야 한다는 데에 있다. 구체적인 방정식으로 쓰이는 곡선은 [예시 12](#ex12){: data-lid="i85r8" }의 hyperelliptic curve나 smooth plane quintic처럼 특별한 linear series를 갖는 경우가 많다. 다음 글에서는 smooth curve를 reducible curve로 degenerate하여 이 정리를 증명한다. 

---

**참고문헌**

**[ACGH]** E. Arbarello, M. Cornalba, P. A. Griffiths and J. Harris, *Geometry of algebraic curves*, Vol. I, Grundlehren der mathematischen Wissenschaften 267, Springer, 1985.  
**[FL]** W. Fulton and R. Lazarsfeld, *On the connectedness of degeneracy loci and special divisors*, Acta Mathematica 146 (1981), 271–283.  
**[Gie]** D. Gieseker, *Stable curves and special divisors: Petri's conjecture*, Inventiones Mathematicae 66 (1982), 251–275.  
**[GH]** P. Griffiths and J. Harris, *On the variety of special linear systems on a general algebraic curve*, Duke Mathematical Journal 47 (1980), 233–272.  
**[HM]** J. Harris and I. Morrison, *Moduli of curves*, Graduate Texts in Mathematics 187, Springer, 1998.
