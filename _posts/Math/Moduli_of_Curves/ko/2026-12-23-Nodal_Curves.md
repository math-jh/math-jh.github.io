---
title: "Nodal curve와 dualizing sheaf"
description: "Nodal curve의 family에 대하여 relative dualizing sheaf를 구성하고, 이것이 base change와 교환되는 line bundle임을 증명한다. Residue를 이용한 기술과 Riemann–Roch 정리, Serre duality를 얻고, node 근방에서 relative differential과 비교한다."
excerpt: "Residue로 기술되는 dualizing sheaf와 family에서의 Serre duality"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/nodal_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 3

published: false
---

Smooth curve의 family는 일반적으로 degenerate하므로, compact한 moduli space를 얻으려면 singular curve를 허용해야 한다. 이 때 필요한 singularity는 node뿐이다. Nodal curve의 정의와 normalization, genus 공식은 [\[그로모프-위튼 이론\] §마디 곡선의 변형](/ko/math/gromov-witten_theory/deformations_of_nodal_curves){: data-lid="5oku2" }에서 이미 살펴보았고, 같은 글에서 nodal curve $C$의 dualizing sheaf $\omega_C$를 residue의 합이 $0$이라는 조건으로 기술하였다. 다만 그 때에는 이 기술과 $\omega_C$의 존재를 증명하지 않았다. 

이 카테고리에서 $\omega_C$는 smooth curve의 canonical bundle의 역할을 이어받아, projective embedding과 tautological class를 모두 정의하게 된다. 이를 위해서는 곡선 하나의 $\omega_C$가 아니라 family $\pi:\mathcal{C}\rightarrow T$ 위의 sheaf $\omega_\pi$가 필요하고, 이것이 임의의 base change와 교환되어야 한다. 이번 글에서는 처음부터 family에 대하여 $\omega_\pi$를 구성하고, 곡선 하나에 대한 결과들을 그로부터 얻는다. 모든 결과는 임의의 표수에서 성립한다. 

이 글에서 $T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고, *nodal curve의 family*란 flat proper morphism $\pi:\mathcal{C}\rightarrow T$로서 모든 geometric fiber가 connected projective nodal curve인 것이다. 이는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정의 8](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#def8){: data-lid="7zce2" }의 prestable curve에서 marked point가 없는 경우이다. 

## Relative dualizing sheaf의 구성

Serre duality는 $H^1(C,\mathcal{F})$의 dual이 $\Hom(\mathcal{F},\omega_C)$라는 것이므로, $\omega_C$는 functor $\mathcal{F}\mapsto H^1(C,\mathcal{F})^\ast$를 represent하는 대상이다. 이를 family에서 그대로 적는다. 

::: 정의 1
$\pi:\mathcal{C}\rightarrow T$가 flat proper morphism이고 그 모든 geometric fiber가 reduced이고 pure dimension $1$이라 하자. $\pi$의 *relative dualizing sheaf*란, $\mathcal{C}$ 위의 coherent sheaf $\omega_\pi$와 morphism $\operatorname{tr}_\pi:R^1\pi_\ast\omega_\pi\rightarrow\mathcal{O}_T$의 짝으로서, 임의의 open subset $V\subseteq T$와 $\pi^{-1}(V)$ 위의 임의의 coherent sheaf $\mathcal{F}$에 대하여 

$$\pi_\ast\sHom(\mathcal{F},\omega_\pi)\rightarrow\sHom(R^1\pi_\ast\mathcal{F},\mathcal{O}_V);\qquad\phi\mapsto\operatorname{tr}_\pi\circ R^1\pi_\ast(\phi)$$

가 isomorphism인 것이다. $T=\Spec\mathbb{K}$인 경우 이를 $(\omega_C,\operatorname{tr}_C)$로 적는다. 
:::

$V$가 affine이면 이 조건은 $\Hom(\mathcal{F},\omega_\pi)\cong\Hom(H^1(\pi^{-1}(V),\mathcal{F}),\mathcal{O}_T(V))$이다. 따라서 짝 $(\omega_\pi,\operatorname{tr}_\pi)$는 존재한다면 유일한 isomorphism을 제외하고 유일하며, 특히 $T$ 위에서 local하게 구성하여 붙일 수 있다. Fiber들이 connected라고 가정하지 않은 것은 nodal curve의 normalization에도 이 정의를 쓰기 위함이다. 

존재성은 $\mathbb{P}^1$의 경우로 환원하여 얻는다. $\mathbb{P}^1$에서는 [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 7](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm7){: data-lid="nl2rp" }의 명시적인 계산이 임의의 base 위에서 성립하기 때문이다. 

::: 보조정리 2
임의의 $T$에 대하여, projection $p:\mathbb{P}^1_T\rightarrow T$는 $\omega_p=\mathcal{O}(-2)$를 relative dualizing sheaf로 갖는다. 이 때 trace는 $R^1p_\ast\mathcal{O}(-2)$의 generator $\x_0^{-1}\x_1^{-1}$을 $1$로 보낸다. 
:::
::: 증명
$T=\Spec A$라 해도 된다. $H^2$가 소멸하므로 $\mathcal{G}\mapsto H^1(\mathbb{P}^1_A,\mathcal{G})$는 right exact이고, 따라서 $\Hom(\mathcal{G},\mathcal{O}(-2))$와 $\Hom_A(H^1(\mathbb{P}^1_A,\mathcal{G}),A)$는 모두 $\mathcal{G}$에 대한 left exact contravariant functor이다. 임의의 coherent sheaf $\mathcal{G}$는 $b,b'\geq2$에 대한 exact sequence

$$\mathcal{O}(-b')^{\oplus r'}\rightarrow\mathcal{O}(-b)^{\oplus r}\rightarrow\mathcal{G}\rightarrow0$$

을 가지므로, $\mathcal{G}=\mathcal{O}(-b)$인 경우만 확인하면 충분하다. 이 때 $\Hom(\mathcal{O}(-b),\mathcal{O}(-2))=A[\x_0,\x_1]_{b-2}$이고, $H^1(\mathbb{P}^1_A,\mathcal{O}(-b))$는 $i,j\geq1$, $i+j=b$인 $\x_0^{-i}\x_1^{-j}$들을 basis로 갖는 free module이다. $\x_0^{i'-1}\x_1^{j'-1}$과 $\x_0^{-i}\x_1^{-j}$의 곱의 trace는 $(i,j)=(i',j')$일 때 $1$이고 그 외에는 $0$이므로, 둘은 서로 dual basis이다. 
:::

::: 정리 3
$\pi:\mathcal{C}\rightarrow T$가 [정의 1](#def1){: data-lid="tvmxz" }의 가정을 만족한다 하자. 

1. $\pi$의 relative dualizing sheaf $(\omega_\pi,\operatorname{tr}_\pi)$가 존재한다. 
2. $\omega_\pi$는 $T$ 위에서 flat이고, 임의의 geometric fiber에서 $\omega_\pi\vert_{\mathcal{C}_{\bar{t}}}$는 torsion-free이다. 
3. Locally Noetherian scheme $T'$과 임의의 morphism $u:T'\rightarrow T$에 대하여, $\pi':\mathcal{C}\times_TT'\rightarrow T'$의 relative dualizing sheaf는 $(\omega_\pi,\operatorname{tr}_\pi)$의 pullback이다. 
:::
::: 증명
우선 $T=\Spec A$이고 finite locally free morphism $f:\mathcal{C}\rightarrow\mathbb{P}^1_T$가 존재한다고 가정하자. $\sHom(f_\ast\mathcal{O}_\mathcal{C},\mathcal{O}(-2))$는 $f_\ast\mathcal{O}_\mathcal{C}$-module이므로, $f_\ast\omega_\pi$가 이 module인 $\mathcal{C}$ 위의 coherent sheaf $\omega_\pi$가 유일하게 존재한다. $\mathcal{C}$ 위의 coherent sheaf $\mathcal{F}$에 대하여 [보조정리 2](#lem2){: data-lid="wr5zt" }로부터

$$\begin{aligned}
\Hom_\mathcal{C}(\mathcal{F},\omega_\pi)&\cong\Hom_{f_\ast\mathcal{O}_\mathcal{C}}\bigl(f_\ast\mathcal{F},\sHom(f_\ast\mathcal{O}_\mathcal{C},\mathcal{O}(-2))\bigr)\cong\Hom_{\mathbb{P}^1_T}(f_\ast\mathcal{F},\mathcal{O}(-2))\\
&\cong\Hom_A\bigl(H^1(\mathbb{P}^1_T,f_\ast\mathcal{F}),A\bigr)\cong\Hom_A\bigl(H^1(\mathcal{C},\mathcal{F}),A\bigr)
\end{aligned}$$

을 얻는다. 이는 $\mathcal{F}$에 대하여 functorial하므로 $\mathcal{F}=\omega_\pi$일 때의 $\id$의 image $\operatorname{tr}_\pi$로 주어지며, $T$의 affine open subset들로의 restriction과 호환된다. 구체적으로 $\operatorname{tr}_\pi$는 $1$에서의 값을 취하는 $f_\ast\omega_\pi\rightarrow\mathcal{O}(-2)$와 $\mathbb{P}^1_T$의 trace의 합성이다. $f_\ast\mathcal{O}_\mathcal{C}$가 locally free이므로 $f_\ast\omega_\pi$ 또한 locally free이고 그 구성은 base change와 교환된다. 따라서 $\omega_\pi$는 $T$ 위에서 flat이고, geometric fiber에서는 $\mathbb{P}^1$ 위의 locally free sheaf를 pushforward로 가지므로 torsion-free이다. Fiber가 $1$차원이므로 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="ocwhy" }에 의하여 $R^1\pi_\ast\omega_\pi$는 base change와 교환되고, $1$에서의 값을 취하는 morphism과 $\mathbb{P}^1_T$의 trace가 모두 base change와 호환되므로 $\operatorname{tr}_\pi$의 pullback은 pullback된 family의 trace이다. 따라서 이 경우의 세 주장이 모두 성립한다. 

이제 $T$에서 étale-local하게 이러한 $f$가 존재함을 보이자. $t\in T$를 고정한다. $\mathcal{C}_{\bar{t}}$의 irreducible component들은 $\kappa(t)$의 어떤 finite separable extension 위에서 정의된다. $\mathcal{C}_{\bar{t}}$가 reduced이므로 $\mathcal{C}_t$의 smooth locus가 dense이고, smooth scheme의 connected component들은 separable closure 위에서 이미 분리되기 때문이다. 따라서 $T$를 $t$의 étale neighborhood로 바꾸어 $\mathcal{C}_t$의 irreducible component $Z_1,\ldots,Z_c$들이 모두 geometrically irreducible이라 해도 된다. [§Cohomology와 base change, ⁋명제 14](/ko/math/moduli_of_curves/cohomology_and_base_change#prop14){: data-lid="zdtv8" }의 증명에서와 같이, 다시 étale neighborhood로 바꾸면 $\pi$의 section $\sigma_1,\ldots,\sigma_c$로서 $\pi$의 smooth locus에 들어있고 $\sigma_j(t)\in Z_j$인 것이 존재하며, $\sigma_j$의 image들은 effective Cartier divisor이다. $\mathcal{L}=\mathcal{O}_\mathcal{C}(\sum_j\sigma_j(T))$라 하면 $\mathcal{L}_t$는 $\mathcal{C}_t$의 모든 component에서 양의 degree를 가지므로 ample이다. 충분히 큰 $n$에 대하여 $\mathcal{L}_t^{\otimes n}$은 globally generated이고 $H^1(\mathcal{C}_t,\mathcal{L}_t^{\otimes n})=0$이며, $\kappa(t)$가 무한하므로 공통된 zero를 갖지 않는 $s_0,s_1\in H^0(\mathcal{C}_t,\mathcal{L}_t^{\otimes n})$이 존재한다. [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="zt6hu" }에 의하여 이들은 $t$의 neighborhood 위에서 $\mathcal{L}^{\otimes n}$의 section으로 lift되고, 공통된 zero들의 집합의 $T$에서의 image는 $t$를 포함하지 않는 closed subset이므로, $T$를 줄이면 $f^\ast\mathcal{O}(1)\cong\mathcal{L}^{\otimes n}$인 $T$-morphism $f:\mathcal{C}\rightarrow\mathbb{P}^1_T$를 얻는다. 

$\mathcal{L}_t^{\otimes n}$이 모든 $Z_j$에서 양의 degree를 가지므로 $f_t$는 어떠한 component도 한 점으로 보내지 않고, 따라서 quasi-finite이다. $\mathcal{C}$의 점 가운데 $f$의 fiber의 local dimension이 $1$ 이상인 것들은 closed subset을 이루므로, $T$를 다시 줄이면 $f$는 quasi-finite이다. $f$는 proper이므로 finite이다. 각 $t'\in T$에 대하여 $\mathcal{C}_{t'}$은 reduced이고 그 모든 component가 $\mathbb{P}^1_{\kappa(t')}$을 dominate하므로 $\mathcal{O}_{\mathcal{C}_{t'}}$은 torsion-free이고, $\mathbb{P}^1_{\kappa(t')}$의 local ring들이 field이거나 discrete valuation ring이므로 flat이다. 따라서 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="sn1r0" }에 의하여 $f$는 flat이고, finite이므로 locally free이다. 

일반적인 $T$에서는 étale cover $T'\rightarrow T$ 위에서 위와 같이 얻은 짝을 생각한다. 이 짝은 base change와 교환되므로, 이를 $T'\times_TT'$의 두 projection으로 당긴 것들은 모두 $\mathcal{C}\times_T(T'\times_TT')$의 relative dualizing sheaf이고, 유일성에 의하여 canonical하게 isomorphic하다. 다시 유일성에 의하여 이 isomorphism은 cocycle condition을 만족하므로, [\[스킴\] §충실평탄하강, ⁋정리 11](/ko/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="3gj52" }에 의하여 짝은 $\mathcal{C}$와 $T$ 위로 내려온다. $\sHom$과 $\pi_\ast$, $R^1\pi_\ast$는 flat base change와 교환되므로 [정의 1](#def1){: data-lid="dphsi" }의 조건은 $T'$ 위에서 확인할 수 있고, 둘째와 셋째 주장도 $T$에서 étale-local한 주장이다. 
:::

셋째 주장에서 $T'$이 geometric point $\bar{t}$인 경우 $\omega_\pi\vert_{\mathcal{C}_{\bar{t}}}\cong\omega_{\mathcal{C}_{\bar{t}}}$이다. 따라서 $\omega_\pi$의 local한 구조를 알기 위해서는 곡선 하나를 보면 되지만, 그에 앞서 smooth locus에서의 구조를 family에서 바로 결정할 수 있다. 

## Smooth locus와 residue

$\pi$가 smooth인 점들이 이루는 $\mathcal{C}$의 open subset을 $\mathcal{C}^{\mathrm{sm}}$이라 하고, $\sigma:T\rightarrow\mathcal{C}^{\mathrm{sm}}$을 $\pi$의 section이라 하자. $\sigma(T)$는 effective Cartier divisor이고, 그 ideal sheaf $\mathcal{I}$에 대하여 $\sigma^\ast\mathcal{I}\cong\sigma^\ast\Omega_{\mathcal{C}/T}$이다. 따라서

$$\operatorname{Res}_\sigma:\sigma^\ast\bigl(\Omega_{\mathcal{C}/T}(\sigma(T))\bigr)\cong\sigma^\ast\Omega_{\mathcal{C}/T}\otimes(\sigma^\ast\mathcal{I})^\vee\cong\mathcal{O}_T$$

를 얻는다. $\sigma(T)$의 local equation $h$에 대하여 $\operatorname{Res}_\sigma$는 $a\dd{h}/h$를 $\sigma^\ast a$로 보내며, 이는 $h$의 선택에 의존하지 않는다. $T=\Spec\mathbb{K}$이면 이는 많아야 simple pole을 갖는 1-form의 residue이다. 

Dualizing sheaf가 smooth locus에서 $\Omega_{\mathcal{C}/T}$와 같다는 것과, 이 때 trace가 residue로 주어진다는 것은 universal한 section 하나를 생각하면 한 번에 얻어진다. $V=\mathcal{C}^{\mathrm{sm}}$이라 하면 diagonal은 cartesian diagram

{% diagram Math/Moduli_of_Curves/Nodal_Curves-1.svg width="8.45em" alt="diagonal section over the smooth locus" %}

에서 $\pr_2$의 section $\Delta$를 정의하고, $\pi$의 smooth locus에 들어있는 임의의 section은 $\Delta$의 pullback이다. 

::: 명제 4
$\pi:\mathcal{C}\rightarrow T$가 [정의 1](#def1){: data-lid="drmjv" }의 가정을 만족한다 하자. Canonical isomorphism $\omega_\pi\vert_{\mathcal{C}^{\mathrm{sm}}}\cong\Omega_{\mathcal{C}^{\mathrm{sm}}/T}$가 존재하여 base change와 호환되고, 임의의 section $\sigma:T\rightarrow\mathcal{C}^{\mathrm{sm}}$에 대하여 exact sequence

$$0\rightarrow\omega_\pi\rightarrow\omega_\pi(\sigma(T))\rightarrow\sigma_\ast\sigma^\ast\bigl(\omega_\pi(\sigma(T))\bigr)\rightarrow0$$

의 connecting homomorphism $\partial_\sigma$에 대하여 $\operatorname{tr}_\pi\circ\partial_\sigma=\operatorname{Res}_\sigma$이다. 
:::
::: 증명
$V=\mathcal{C}^{\mathrm{sm}}$이라 하자. 우선 $\omega_\pi\vert_V$는 line bundle이다. $\omega_\pi$는 $T$ 위에서 flat이므로 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="2vpup" }에 의하여 이를 geometric fiber $C=\mathcal{C}_{\bar{t}}$에서 확인하면 된다. $\omega_C$는 torsion-free이고 smooth point에서 $C$의 local ring은 discrete valuation ring이므로 $\omega_C$는 smooth locus에서 locally free이다. [정리 3](#thm3){: data-lid="jvcjw" }의 증명의 $f:C\rightarrow\mathbb{P}^1$에 대하여 $\omega_C$의 generic stalk는 $\Hom_{K(\mathbb{P}^1)}(K(C),K(\mathbb{P}^1))$이고, 이는 field들의 곱인 total quotient ring $K(C)$ 위에서 각 성분마다 $1$차원이므로 rank는 $1$이다. 

$\pr_2:\mathcal{C}\times_TV\rightarrow V$는 $\pi$의 base change이므로 그 relative dualizing sheaf는 $\pr_1^\ast\omega_\pi$이다. $\Delta$의 image를 다시 $\Delta$로 적으면 $\Delta^\ast\mathcal{O}(\Delta)\cong\Omega_{V/T}^\vee$이므로 exact sequence

$$0\rightarrow\pr_1^\ast\omega_\pi\rightarrow\pr_1^\ast\omega_\pi(\Delta)\rightarrow\Delta_\ast\bigl(\omega_\pi\vert_V\otimes\Omega_{V/T}^\vee\bigr)\rightarrow0$$

이 존재한다. 이로부터 connecting homomorphism과 trace의 합성

$$\Theta:\omega_\pi\vert_V\otimes\Omega_{V/T}^\vee\rightarrow R^1\pr_{2\ast}\pr_1^\ast\omega_\pi\rightarrow\mathcal{O}_V$$

를 얻는다. $\Theta$가 isomorphism임을 보이자. 이는 line bundle들 사이의 morphism이므로 geometric point $v$에서 $0$이 아님을 보이면 되고, 모든 구성은 base change와 호환되므로 algebraically closed field $k$ 위의 곡선 $C$와 그 smooth point $v$에 대하여 합성

$$\omega_C(v)\otimes\kappa(v)\overset{\partial_v}{\rightarrow}H^1(C,\omega_C)\overset{\operatorname{tr}_C}{\rightarrow}k$$

가 $0$이 아님을 보이면 된다. 만일 이것이 $0$이라면, exact sequence 

$$\omega_C(v)\otimes\kappa(v)\overset{\partial_v}{\rightarrow}H^1(C,\omega_C)\rightarrow H^1(C,\omega_C(v))\rightarrow0$$

에 의하여 $\operatorname{tr}_C$는 $H^1(C,\omega_C(v))\rightarrow k$로 확장된다. 그럼 [정의 1](#def1){: data-lid="71dok" }에 의하여 이에 해당하는 $\phi:\omega_C(v)\rightarrow\omega_C$가 존재하고, 유일성에 의하여 $\phi\vert_{\omega_C}$는 $\id$이다. 그러나 $v$에서의 uniformizer $h$와 $\omega_C$의 local generator $e$에 대하여 $h\phi(h^{-1}e)=e$인데, $e$는 $h\omega_C$에 속하지 않으므로 이는 불가능하다. 

따라서 $\Theta$는 isomorphism $\omega_\pi\vert_V\cong\Omega_{V/T}$를 정의한다. 이 isomorphism으로 두 sheaf를 identify하면 $\Theta$는 자연스러운 pairing $\Omega_{V/T}\otimes\Omega_{V/T}^\vee\rightarrow\mathcal{O}_V$이고, 이를 $\sigma:T\rightarrow V$를 따라 당긴 것은 $\operatorname{Res}_\sigma$이다. 한편 $\Theta$를 $\sigma$를 따라 당긴 것은 $\operatorname{tr}_\pi\circ\partial_\sigma$이므로 마지막 주장을 얻는다. 
:::

앞으로 이 isomorphism을 통해 $\omega_\pi\vert_{\mathcal{C}^{\mathrm{sm}}}$과 $\Omega_{\mathcal{C}^{\mathrm{sm}}/T}$를 identify한다. 특히 smooth curve의 family에서는 $\omega_\pi=\Omega_{\mathcal{C}/T}$이고, $T=\Spec\mathbb{K}$인 경우 이는 smooth projective curve의 Serre duality를 임의의 coherent sheaf에 대하여 다시 준다. 또 임의의 표수에서 residue 정리가 함께 얻어진다. 

::: 따름정리 5 (Residue theorem)
$C$를 $\mathbb{K}$ 위의 reduced projective scheme으로서 pure dimension $1$인 것이라 하고, $q_1,\ldots,q_n$을 $C$의 서로 다른 smooth point들이라 하자. $\eta\in H^0(C,\omega_C(q_1+\cdots+q_n))$이면 $\sum_i\operatorname{Res}_{q_i}(\eta)=0$이다. 
:::
::: 증명
Exact sequence

$$H^0\bigl(C,\omega_C(q_1+\cdots+q_n)\bigr)\overset{\operatorname{Res}}{\rightarrow}\mathbb{K}^n\overset{\partial}{\rightarrow}H^1(C,\omega_C)$$

에서 [명제 4](#prop4){: data-lid="vljcc" }에 의하여 $\operatorname{tr}_C\circ\partial$은 $(r_i)\mapsto\sum_ir_i$이다. $\partial\circ\operatorname{Res}=0$이므로 주장을 얻는다. 
:::

## Node에서의 dualizing sheaf

이제 nodal curve $C$의 dualizing sheaf를 계산한다. $\nu:\widetilde{C}\rightarrow C$를 normalization이라 하고, node $p$의 두 preimage를 $p_1,p_2$, 모든 node들의 preimage의 합을 $D$라 하자. $\widetilde{C}$는 smooth curve들의 disjoint union이므로 $\omega_{\widetilde{C}}=\Omega_{\widetilde{C}}$이고, 그 trace $\operatorname{tr}_{\widetilde{C}}$는 [명제 4](#prop4){: data-lid="ghhsj" }와 같이 residue로 주어진다. Node에서 $\omega_C$의 section이 만족해야 하는 조건은 [따름정리 5](#cor5){: data-lid="kgiz2" }로부터 정해진다. 

::: 정리 6
$C$를 projective nodal curve라 하면, $\omega_C$는 $\nu_\ast\bigl(\omega_{\widetilde{C}}(D)\bigr)$의 section $\eta$ 가운데 모든 node $p$에서 

$$\operatorname{Res}_{p_1}(\eta)+\operatorname{Res}_{p_2}(\eta)=0$$

을 만족하는 것들의 subsheaf이다. 이는 line bundle이고 $\nu^\ast\omega_C\cong\omega_{\widetilde{C}}(D)$이며, node $p$에서의 두 branch의 좌표를 $x,y$라 하면 $p$에서 $\omega_C$의 generator는 두 branch 위에서 각각 $\dd{x}/x$와 $-\dd{y}/y$인 section이다. 
:::
::: 증명
$\mathcal{N}_0=\nu_\ast\omega_{\widetilde{C}}$, $\mathcal{N}=\nu_\ast(\omega_{\widetilde{C}}(D))$라 하고, 주장의 조건을 만족하는 $\mathcal{N}$의 section들의 subsheaf를 $\omega'$이라 하자. 조건이 $\mathcal{O}_C$의 원소를 곱하는 것에 대하여 유지되므로 $\omega'$은 $\mathcal{O}_C$-submodule이고, $\mathcal{N}_0\subseteq\omega'\subseteq\mathcal{N}$이다. 

먼저 $\mathcal{N}_0\subseteq\omega_C\subseteq\mathcal{N}$으로 볼 수 있음을 보이자. $\sHom(\nu_\ast\mathcal{O}_{\widetilde{C}},\omega_C)$는 $\nu_\ast\mathcal{O}_{\widetilde{C}}$-module이므로 $\widetilde{C}$ 위의 어떤 coherent sheaf $\mathcal{M}$의 pushforward이고, $\widetilde{C}$ 위의 coherent sheaf $\mathcal{G}$에 대하여

$$\Hom_{\widetilde{C}}(\mathcal{G},\mathcal{M})\cong\Hom_C(\nu_\ast\mathcal{G},\omega_C)\cong H^1(C,\nu_\ast\mathcal{G})^\ast\cong H^1(\widetilde{C},\mathcal{G})^\ast$$

이다. 따라서 유일성에 의하여 $\mathcal{M}\cong\omega_{\widetilde{C}}$이고, $1$에서의 값을 취하는 morphism $\theta:\mathcal{N}_0\rightarrow\omega_C$는 $\operatorname{tr}_C\circ H^1(\theta)=\operatorname{tr}_{\widetilde{C}}$를 만족한다. $\theta$는 node 바깥에서 isomorphism이고, 양쪽의 trace가 모두 residue로 주어지므로 [명제 4](#prop4){: data-lid="svrw0" }의 identification과 일치한다. 또 $\mathcal{N}_0$은 torsion-free이므로 $\theta$는 단사이며, 그 image는 $\omega_C$의 subsheaf 가운데 $\nu_\ast\mathcal{O}_{\widetilde{C}}$-module 구조를 갖는 것들을 모두 포함한다. 이제 node $p$에서 두 branch 모두에서 uniformizer인 $h\in\mathcal{O}_{C,p}$를 택하자. $h\nu_\ast\mathcal{O}_{\widetilde{C}}=\nu_\ast\mathcal{O}_{\widetilde{C}}(-D)\subseteq\mathcal{O}_C$이므로, $w\in\omega_{C,p}$에 대하여 $(\nu_\ast\mathcal{O}_{\widetilde{C}})hw$는 $\omega_C$의 subsheaf이고 $\nu_\ast\mathcal{O}_{\widetilde{C}}$-module이다. 따라서 $hw\in\mathcal{N}_0$이고, $\omega_C$가 torsion-free이므로 $w\in h^{-1}\mathcal{N}_0=\mathcal{N}$이다. 

다음으로 $\omega_C\subseteq\omega'$이다. $\operatorname{tr}_{\widetilde{C}}:H^1(C,\mathcal{N}_0)\rightarrow\mathbb{K}$는 $H^1(C,\omega_C)$ 위의 $\operatorname{tr}_C$로 확장되므로, 합성

$$H^0(C,\omega_C/\mathcal{N}_0)\rightarrow H^1(C,\mathcal{N}_0)\overset{\operatorname{tr}_{\widetilde{C}}}{\rightarrow}\mathbb{K}$$

는 $0$이다. $\omega_C/\mathcal{N}_0$은 $\mathcal{N}/\mathcal{N}_0=\nu_\ast(\omega_{\widetilde{C}}(D)\vert_D)$의 subsheaf이고, $\widetilde{C}$에 적용한 [명제 4](#prop4){: data-lid="5rdpw" }에 의하여 이 합성은 모든 $\operatorname{Res}_{p_i}$의 합이다. $\omega_C/\mathcal{N}_0$은 node들에 놓인 skyscraper sheaf이므로 $w\in\omega_{C,p}$의 class는 $p$ 바깥에서 $0$인 global section을 정의하고, 따라서 $\operatorname{Res}_{p_1}(w)+\operatorname{Res}_{p_2}(w)=0$이다. 

마지막으로 $\omega'\subseteq\omega_C$이다. 같은 계산에 의하여 합성 $H^0(C,\omega'/\mathcal{N}_0)\rightarrow H^1(C,\mathcal{N}_0)\rightarrow\mathbb{K}$는 $0$이므로, $\operatorname{tr}_{\widetilde{C}}$는 $H^1(C,\omega')$으로 확장된다. [정의 1](#def1){: data-lid="ix8x2" }에 의하여 이 확장은 어떤 $\theta':\omega'\rightarrow\omega_C$에 해당하고, 유일성에 의하여 $\theta'\vert_{\mathcal{N}_0}=\theta$이다. $\omega'$과 $\omega_C$를 모두 torsion-free sheaf $\mathcal{N}$의 subsheaf로 보면 $\theta'$은 $\mathcal{N}_0$ 위에서 inclusion이므로 전체에서도 inclusion이다. 따라서 $\omega'=\omega_C$이다. 

나머지 주장은 local하다. $p$의 completed local ring은 $\{(a,b)\in\mathbb{K}[[x]]\times\mathbb{K}[[y]]\mid a(0)=b(0)\}$이고, $\omega'$의 원소는 $a(0)+b(0)=0$인 짝 $(a\dd{x}/x,b\dd{y}/y)$이다. 이는 $(\dd{x}/x,-\dd{y}/y)$에 $(a,-b)$를 곱한 것으로 유일하게 쓰이므로 $\omega_C$는 $p$에서 free이고, 그 generator의 $\nu$에 의한 pullback은 $\omega_{\widetilde{C}}(D)$를 생성한다. 
:::

이로써 [\[그로모프-위튼 이론\] §마디 곡선의 변형](/ko/math/gromov-witten_theory/deformations_of_nodal_curves){: data-lid="26hdu" }에서의 기술이 증명되었다. 정리의 조건은 local하지만 이를 강제한 것은 $\operatorname{tr}_{\widetilde{C}}$의 확장이라는 global한 조건이라는 점에 주목하자. 

이 기술로부터 $H^0(C,\omega_C)$를 직접 계산할 수 있다. 가령 $p$가 $C$를 두 connected curve $C_1,C_2$로 나누는 node라 하자. $\eta\in H^0(C,\omega_C)$의 $C_1$로의 restriction을 $C_1$의 dualizing sheaf에 $p$에서의 simple pole을 허용한 것의 section으로 보면, [따름정리 5](#cor5){: data-lid="30gxj" }에 의하여 $p$에서의 residue는 $0$이다. 따라서 $\omega_C$의 모든 global section은 $p$에서 소멸하고, $p$는 $\omega_C$의 base point이다. 

::: 예시 7
$g\geq2$라 하고, 두 개의 $\mathbb{P}^1$에서 각각 서로 다른 점 $a_1,\ldots,a_{g+1}\in\mathbb{K}$와 $b_1,\ldots,b_{g+1}\in\mathbb{K}$를 택해 $a_i$와 $b_i$를 붙여 얻은 nodal curve $C=C_1\cup C_2$를 생각하자. Node가 $g+1$개이고 component가 두 개이므로 $C$의 genus는 $(g+1)-2+1=g$이다. $\eta\in H^0(C,\omega_C)$는 residue $r_1,\ldots,r_{g+1}$에 대하여

$$\eta\vert_{C_1}=\sum_{i=1}^{g+1}\frac{r_i\dd{z}}{z-a_i},\qquad\eta\vert_{C_2}=-\sum_{i=1}^{g+1}\frac{r_i\dd{w}}{w-b_i}$$

로 정해지고, $\infty$에서 pole이 없다는 조건은 $\sum_ir_i=0$이다. 따라서 $h^0(C,\omega_C)=g$이다. $\eta\vert_{C_1}$을 통분하면 분자는 degree가 $g$ 이하인 polynomial이고 $z^g$의 계수가 $\sum_ir_i=0$이므로, 분자로는 degree가 $g-1$ 이하인 모든 polynomial이 정확히 한 번씩 나타난다. 즉 $\omega_C$의 section들을 $C_1$로 제한하면 $\mathcal{O}_{\mathbb{P}^1}(g-1)$의 모든 section을 얻고, $\omega_C$가 정의하는 morphism $C\rightarrow\mathbb{P}^{g-1}$은 $C_1$을 degree $g-1$의 rational normal curve로 보낸다. $C_2$에 대하여도 같다. 

$i$번째 node의 image는 functional $\eta\mapsto r_i$에 해당하는 점이다. $g$차원 벡터공간 $\{\sum_ir_i=0\}$ 위에서 이 $g+1$개의 functional들 사이의 관계식은 $\sum_ir_i=0$의 스칼라배뿐이므로, node들의 image는 $\mathbb{P}^{g-1}$에서 어떤 $g$개도 hyperplane에 포함되지 않는 $g+1$개의 점이다. $g=3$이면 $C_1$과 $C_2$의 image는 이 네 점을 지나는 $\mathbb{P}^2$의 두 smooth conic이다. 네 점을 지나는 smooth conic은 그 위에서의 네 점의 cross-ratio로 결정되므로, $(a_i)$와 $(b_i)$의 cross-ratio가 다르면 두 conic은 정확히 네 node에서 transverse하게 만나고 $C$는 reducible plane quartic이다. Cross-ratio가 같으면 두 conic은 일치하고 $C$의 image는 conic 하나이며, 이 morphism은 $C_1$과 $C_2$를 바꾸는 involution에 의한 quotient이다. Genus $3$의 smooth curve가 plane quartic이거나 hyperelliptic인 것과 같은 상황이다. 
:::

## Riemann–Roch 정리와 Serre duality

[정리 6](#thm6){: data-lid="jlgzm" }에 의하여 nodal curve에서는 $\omega_C$가 line bundle이므로, duality는 smooth curve에서와 같은 모양을 갖는다. Nodal curve $C$ 위의 line bundle $\mathcal{L}$의 *degree*를 $\deg\mathcal{L}=\deg\nu^\ast\mathcal{L}$, 곧 각 component의 normalization 위에서의 degree들의 합으로 정의하자. 

::: 명제 8
$C$를 genus $g$의 connected projective nodal curve라 하자. 

1. $C$ 위의 임의의 vector bundle $\mathcal{E}$에 대하여 $H^1(C,\mathcal{E})\cong H^0(C,\mathcal{E}^\vee\otimes\omega_C)^\ast$이고 $H^0(C,\mathcal{E})\cong H^1(C,\mathcal{E}^\vee\otimes\omega_C)^\ast$이다. 
2. $C$ 위의 임의의 line bundle $\mathcal{L}$에 대하여 $h^0(C,\mathcal{L})-h^0(C,\omega_C\otimes\mathcal{L}^\vee)=\deg\mathcal{L}+1-g$이다. 
3. $h^0(C,\omega_C)=g$이고, $\operatorname{tr}_C:H^1(C,\omega_C)\rightarrow\mathbb{K}$는 isomorphism이며, $\deg\omega_C=2g-2$이다. 더 자세히, genus $g_j$의 component $\widetilde{C}_j$가 node의 preimage를 $m_j$개 가지면 $\omega_C$의 $\widetilde{C}_j$로의 pullback의 degree는 $2g_j-2+m_j$이다. 
4. 서로 다른 smooth point $q_1,\ldots,q_n\in C$와 $\sum_ir_i=0$인 $r_1,\ldots,r_n\in\mathbb{K}$에 대하여, $\operatorname{Res}_{q_i}(\eta)=r_i$인 $\eta\in H^0(C,\omega_C(q_1+\cdots+q_n))$이 존재한다. 
:::
::: 증명
$\Hom(\mathcal{E},\omega_C)=H^0(C,\mathcal{E}^\vee\otimes\omega_C)$이므로 첫째 주장의 첫째 식은 [정의 1](#def1){: data-lid="ik4lk" }이고, 둘째 식은 첫째 식을 $\mathcal{E}^\vee\otimes\omega_C$에 적용한 것이다. 

$C$의 node의 개수를 $\delta$, component의 개수를 $c$라 하고 $d_j=\deg\nu^\ast\mathcal{L}\vert_{\widetilde{C}_j}$라 하자. Exact sequence

$$0\rightarrow\mathcal{L}\rightarrow\nu_\ast\nu^\ast\mathcal{L}\rightarrow\bigoplus_{p\in\Sing C}\kappa(p)\rightarrow0$$

과 smooth curve의 Riemann–Roch 정리에 의하여 

$$\rchi(\mathcal{L})=\sum_{j=1}^c(d_j+1-g_j)-\delta=\deg\mathcal{L}+1-\Bigl(\sum_{j=1}^cg_j+\delta-c+1\Bigr)$$

이고, 마지막 괄호는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="r88ll" }에 의하여 $g$이다. 여기에 $h^1(\mathcal{L})=h^0(\omega_C\otimes\mathcal{L}^\vee)$를 대입하면 둘째 주장이다. 

셋째 주장의 경우, $h^0(\omega_C)=h^1(\mathcal{O}_C)=g$이고 $h^1(\omega_C)=h^0(\mathcal{O}_C)=1$이다. $\operatorname{tr}_C$는 $\id_{\omega_C}\neq0$에 해당하므로 $0$이 아니고, 따라서 isomorphism이다. Component마다의 degree는 $\nu^\ast\omega_C\cong\omega_{\widetilde{C}}(D)$에서, 전체 degree는 둘째 주장에 $\mathcal{L}=\omega_C$를 대입하여 얻는다. 넷째 주장은 [따름정리 5](#cor5){: data-lid="ixp37" }의 증명의 exact sequence에서 $\operatorname{tr}_C$가 isomorphism이므로 $\operatorname{Res}$의 image가 $\ker(\operatorname{tr}_C\circ\partial)$이라는 것이다. 
:::

여기서 smooth curve의 경우와 다른 점은 $\deg\mathcal{L}<0$이어도 $H^0(C,\mathcal{L})$이 $0$이 아닐 수 있다는 것이다. 한 component에서 degree가 음수이더라도 다른 component에서 section이 존재할 수 있기 때문이다. Component마다의 degree를 모두 보아야 하는 이유가 여기에 있으며, $2g_j-2+m_j$가 양수인지의 여부가 $\omega_C$의 positivity를 결정하게 된다. 

## Family에서의 duality

위의 결과들을 family로 올리자. 우선 $\omega_\pi$는 line bundle이고, base change와 교환되는 duality를 정의한다. 

::: 정리 9
$\pi:\mathcal{C}\rightarrow T$가 genus $g$의 nodal curve의 family라 하자. 

1. $\omega_\pi$는 line bundle이고, 임의의 $u:T'\rightarrow T$에 대하여 $\mathcal{C}\times_TT'\rightarrow T'$의 relative dualizing sheaf는 $\omega_\pi$의 pullback이다. 특히 $\omega_\pi\vert_{\mathcal{C}_{\bar{t}}}\cong\omega_{\mathcal{C}_{\bar{t}}}$이다. 
2. $\mathcal{C}$ 위의 vector bundle $\mathcal{E}$에 대하여 $\pi_\ast(\mathcal{E}^\vee\otimes\omega_\pi)\cong(R^1\pi_\ast\mathcal{E})^\vee$이다. 만일 $R^1\pi_\ast\mathcal{E}$가 locally free이면 $\pi_\ast\mathcal{E}$, $\pi_\ast(\mathcal{E}^\vee\otimes\omega_\pi)$, $R^1\pi_\ast(\mathcal{E}^\vee\otimes\omega_\pi)$도 모두 locally free이고 base change와 교환되며, $R^1\pi_\ast(\mathcal{E}^\vee\otimes\omega_\pi)\cong(\pi_\ast\mathcal{E})^\vee$이다. 
3. $\operatorname{tr}_\pi:R^1\pi_\ast\omega_\pi\rightarrow\mathcal{O}_T$는 isomorphism이고, $\pi_\ast\omega_\pi\cong(R^1\pi_\ast\mathcal{O}_\mathcal{C})^\vee$는 rank $g$의 vector bundle이며 base change와 교환된다. 
:::
::: 증명
$\omega_\pi$는 $T$ 위에서 flat이고 [정리 6](#thm6){: data-lid="mevn8" }에 의하여 모든 geometric fiber에서 line bundle이므로, [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="609qa" }에 의하여 line bundle이다. 첫째 주장의 나머지는 [정리 3](#thm3){: data-lid="7lf50" }이다. 

둘째 주장의 첫째 식은 [정의 1](#def1){: data-lid="lvetf" }을 $\mathcal{F}=\mathcal{E}$에 적용한 것이다. $R^1\pi_\ast\mathcal{E}$가 locally free라 하자. [§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="horpx" }에 의하여 $R^1\pi_\ast\mathcal{E}$는 항상 base change와 교환되므로, [§Cohomology와 base change, ⁋정리 7](/ko/math/moduli_of_curves/cohomology_and_base_change#thm7){: data-lid="3jj1n" }에 의하여 모든 $\beta^0_t$가 전사이고 $\pi_\ast\mathcal{E}$는 locally free이며 base change와 교환된다. $\mathcal{E}'=\mathcal{E}^\vee\otimes\omega_\pi$라 하면 $\pi_\ast\mathcal{E}'\cong(R^1\pi_\ast\mathcal{E})^\vee$ 또한 locally free이고, trace가 base change와 호환되므로 isomorphism들

$$\pi_\ast\mathcal{E}'\otimes\kappa(t)\cong(R^1\pi_\ast\mathcal{E}\otimes\kappa(t))^\ast\cong H^1(\mathcal{C}_t,\mathcal{E}_t)^\ast\cong H^0(\mathcal{C}_t,\mathcal{E}'_t)$$

의 합성은 $\mathcal{E}'$의 base change map $\beta^0_t$이다. 즉 $\mathcal{E}'$에 대하여도 모든 $\beta^0_t$가 전사이므로, 다시 [§Cohomology와 base change, ⁋정리 7](/ko/math/moduli_of_curves/cohomology_and_base_change#thm7){: data-lid="lihte" }에 의하여 $\pi_\ast\mathcal{E}'$은 base change와 교환되고 $R^1\pi_\ast\mathcal{E}'$은 locally free이다. 첫째 식을 $\mathcal{E}'$에 적용하면 $\pi_\ast\mathcal{E}\cong(R^1\pi_\ast\mathcal{E}')^\vee$이고, dual을 취하면 마지막 식이다. 

셋째 주장은 $\mathcal{E}=\mathcal{O}_\mathcal{C}$인 경우이다. [§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="6wplx" }에 의하여 $R^1\pi_\ast\mathcal{O}_\mathcal{C}$는 rank $g$의 vector bundle이고 $\pi_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_T$이므로, $\pi_\ast\omega_\pi$에 대한 주장을 얻고 $R^1\pi_\ast\omega_\pi$는 line bundle이다. $\operatorname{tr}_\pi$는 [명제 8](#prop8){: data-lid="uya5i" }에 의하여 모든 geometric fiber에서 isomorphism이므로 isomorphism이다. 
:::

셋째 주장은 $T$가 reduced가 아니어도 성립한다. 이는 [§Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="u7ayn" }로는 얻을 수 없었던 것이다. Section들이 주어진 경우에는 다음이 성립한다. 

::: 명제 10
$\pi:\mathcal{C}\rightarrow T$가 genus $g$의 nodal curve의 family이고, $\sigma_1,\ldots,\sigma_n:T\rightarrow\mathcal{C}^{\mathrm{sm}}$이 서로 만나지 않는 section이라 하자. $\Sigma=\sum_i\sigma_i(T)$라 하고 $n\geq1$이라 하자. 

1. Residue는 isomorphism $\sigma_i^\ast\bigl(\omega_\pi(\Sigma)\bigr)\cong\mathcal{O}_T$를 정의한다. 특히 $\sigma_i^\ast\mathcal{O}_\mathcal{C}(\sigma_i(T))\cong(\sigma_i^\ast\omega_\pi)^\vee$이다. 
2. $R^1\pi_\ast\bigl(\omega_\pi(\Sigma)\bigr)=0$이고, $\pi_\ast\bigl(\omega_\pi(\Sigma)\bigr)$는 rank $g+n-1$의 vector bundle이며 base change와 교환된다. 또 exact sequence

    $$0\rightarrow\pi_\ast\omega_\pi\rightarrow\pi_\ast\bigl(\omega_\pi(\Sigma)\bigr)\overset{(\operatorname{Res}_{\sigma_i})}{\rightarrow}\mathcal{O}_T^{\oplus n}\overset{\operatorname{sum}}{\rightarrow}\mathcal{O}_T\rightarrow0$$

    이 성립한다. 
:::
::: 증명
$\sigma_i$들이 서로 만나지 않으므로 $\sigma_i^\ast(\omega_\pi(\Sigma))=\sigma_i^\ast(\omega_\pi(\sigma_i(T)))$이고, 첫째 주장은 $\operatorname{Res}_{\sigma_i}$의 정의이다. 둘째 주장을 보이자. [명제 8](#prop8){: data-lid="zvk09" }에 의하여 $H^1(\mathcal{C}_{\bar{t}},\omega_\pi(\Sigma)_{\bar{t}})$는 $H^0(\mathcal{C}_{\bar{t}},\mathcal{O}(-\Sigma_{\bar{t}}))$의 dual인데, connected reduced projective scheme $\mathcal{C}_{\bar{t}}$ 위의 함수는 상수이고 $n\geq1$이므로 이는 $0$이다. 따라서 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="h5z5q" }에 의하여 $R^1\pi_\ast(\omega_\pi(\Sigma))=0$이고, $\pi_\ast(\omega_\pi(\Sigma))$는 rank $(2g-2+n)+1-g=g+n-1$의 vector bundle이며 base change와 교환된다. $0\rightarrow\omega_\pi\rightarrow\omega_\pi(\Sigma)\rightarrow\bigoplus_i\sigma_{i\ast}\mathcal{O}_T\rightarrow0$의 pushforward에 [명제 4](#prop4){: data-lid="ksmvk" }와 [정리 9](#thm9){: data-lid="g0bg3" }의 $\operatorname{tr}_\pi:R^1\pi_\ast\omega_\pi\cong\mathcal{O}_T$를 적용하면 위의 exact sequence를 얻는다. 
:::

## Relative differential과의 비교

Smooth locus에서 $\omega_\pi$는 $\Omega_{\mathcal{C}/T}$와 같다. Node에서의 차이를 계산하기 위해서는 family를 node 근방에서 식으로 적어야 하며, 다음 보조정리가 이를 제공한다. 이는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="jwdnq" }에서 complete local ring에 대하여 얻은 식을 étale neighborhood에서 얻는 것이다. 

::: 보조정리 11
$\pi:\mathcal{C}\rightarrow T$가 nodal curve의 family이고 $q\in\mathcal{C}$가 $t=\pi(q)$ 위의 fiber의 singular point라 하자. $T$를 $t$의 étale neighborhood로 바꾸면, $s(t)=0$인 $s\in\mathcal{O}_T(T)$와 $q$의 étale neighborhood $U\rightarrow\mathcal{C}$, 그리고 $q$를 $x=y=0$으로 보내는 étale $T$-morphism

$$U\rightarrow\Spec\mathcal{O}_T[x,y]/(xy-s)$$

이 존재한다. 
:::
::: 증명
$q$의 근방에서 $\mathcal{C}$를 $\mathbb{A}^N_T$의 closed subscheme으로 적고 그 ideal을 $J$라 하자. $\Omega_{\mathcal{C}/T}\otimes\kappa(q)$는 $2$차원이므로, $\Omega_{\mathbb{A}^N_T/T}\otimes\kappa(q)$에서 linearly independent한 differential을 갖는 $N-2$개의 원소를 $J$에서 택할 수 있고, 이들이 정의하는 closed subscheme $P$는 $q$의 근방에서 $T$ 위에서 smooth이고 relative dimension이 $2$이며 $\mathcal{C}$를 포함한다. $P_t$의 $q$에서의 local ring은 $2$차원 regular local ring이고 $\mathcal{C}_t$는 reduced이고 pure dimension $1$이므로 $P_t$에서 $\mathcal{C}_t$의 ideal은 principal이다. $\mathcal{C}$가 $T$ 위에서 flat이므로 $P$에서 $\mathcal{C}$의 ideal의 $P_t$로의 restriction은 $\mathcal{C}_t$의 ideal이고, 따라서 Nakayama lemma에 의하여 $\mathcal{C}$는 $q$의 근방에서 식 하나 $F=0$으로 정의된다. 

$q$의 근방에서 $\dd{u},\dd{v}$가 $\Omega_{P/T}$의 basis가 되는 함수 $u,v$를 택하고 $\dd{F}=F_u\dd{u}+F_v\dd{v}$라 하자. Geometric fiber에서 $q$가 node이므로 $F$는 $q$에서 leading term이 nondegenerate quadratic form $au^2+buv+cv^2$이고, 이는 $b^2-4ac\neq0$임을 뜻한다. 이 값은 부호를 제외하면 $F$의 Hessian의 행렬식이므로, $W=\{F_u=F_v=0\}\subseteq P$는 $q$에서 $T$ 위에서 étale이다. $T$를 $W$로 바꾸면 $q$를 지나는 section $w:T\rightarrow P$로서 $w^\ast F_u=w^\ast F_v=0$인 것이 존재한다. $u,v$에서 $w^\ast u,w^\ast v$를 빼면 $q$의 근방에서 $w$의 image의 ideal은 $(u,v)$이다. $s=-w^\ast F$라 하면 $F+s$는 $w$를 따라 $0$이고 그 일차항도 $0$이므로 $(u,v)^2$에 속한다. 즉 $q$의 근방의 함수 $a,b,c$에 대하여

$$F+s=au^2+buv+cv^2$$

이고 $b^2-4ac$는 $q$에서 $0$이 아니다. 

필요하다면 $u$와 $v$를 바꾸거나 $v$를 $v+u$로 바꾸어 $a(q)\neq0$이라 해도 된다. 방정식 $a\lambda^2+b\lambda+c=0$은 discriminant가 가역이므로 $q$의 étale neighborhood 위에서 서로 다른 두 해 $\lambda,\mu$를 가지며 $\lambda-\mu$는 가역이다. 이제 $x=a(u-\lambda v)$, $y=u-\mu v$라 하면 $F=xy-s$이고, $q$에서 $\dd{x}=a(\dd{u}-\lambda\dd{v})$와 $\dd{y}=\dd{u}-\mu\dd{v}$는 $\Omega_{P/T}$의 basis이다. 따라서 $(x,y)$는 $P$의 étale neighborhood에서 $\mathbb{A}^2_T$로의 étale morphism을 정의하고, 이를 $xy=s$로 제한한 것이 원하는 morphism이다. $F(q)=0$이므로 $s(t)=0$이다. 
:::

이 식에서 $\Omega_{\mathcal{C}/T}$는 $\dd{x}$와 $\dd{y}$로 생성되고 관계식 $x\dd{y}+y\dd{x}=0$을 갖는다. 따라서 $\Omega_{\mathcal{C}/T}$의 첫째 Fitting ideal, 곧 관계식의 계수들이 생성하는 ideal은 $(x,y)$이다. 이 ideal이 정의하는 closed subscheme $\mathcal{Z}\subseteq\mathcal{C}$를 $\pi$의 *singular locus*라 부르자. 그 underlying set은 fiber들의 node들의 집합이고, local하게 $\mathcal{O}_\mathcal{Z}=\mathcal{O}_T/(s)$이다. 한편 $x$와 $y$가 모두 가역인 곳에서 $\dd{x}/x=-\dd{y}/y$이므로, [정리 6](#thm6){: data-lid="8mfbz" }의 generator는 node가 사라진 fiber에서도 의미를 갖는다. 

::: 명제 12
$\pi:\mathcal{C}\rightarrow T$가 genus $g$의 nodal curve의 family라 하고 $\mathcal{Z}\subseteq\mathcal{C}$를 그 singular locus, $\mathcal{I}_\mathcal{Z}$를 그 ideal sheaf라 하자. 

1. $\mathcal{C}^{\mathrm{sm}}$ 위에서의 identification $\Omega_{\mathcal{C}/T}=\omega_\pi$를 확장하고 base change와 호환되는 morphism $c:\Omega_{\mathcal{C}/T}\rightarrow\omega_\pi$가 존재한다. $\mathcal{C}$의 임의의 node는 $\mathcal{C}$가 $xy=s$로 주어지고 $\omega_\pi$가 $c(\dd{x})=xe$, $c(\dd{y})=-ye$인 section $e$로 생성되는 étale neighborhood를 갖는다. 즉 $e$는 $x\neq0$에서 $\dd{x}/x$이고 $y\neq0$에서 $-\dd{y}/y$이다. 
2. $c$의 image는 $\mathcal{I}_\mathcal{Z}\otimes\omega_\pi$이고, 따라서 $\coker c\cong\omega_\pi\vert_\mathcal{Z}$이다. 
3. Local equation $xy=s$의 $s$가 모두 $\mathcal{O}_T$의 non-zerodivisor이면 $c$는 단사이고, exact sequence
    
    $$0\rightarrow\Omega_{\mathcal{C}/T}\rightarrow\omega_\pi\rightarrow\omega_\pi\vert_\mathcal{Z}\rightarrow0$$

    이 성립한다. 가령 $T$가 integral이고 $\pi$의 generic fiber가 smooth이면 이 가정이 만족된다. 
:::
::: 증명
[\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 9](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm9){: data-lid="w3q8g" }에 의하여 marked point가 없는 genus $g$의 prestable curve들의 stack은 smooth algebraic stack이므로, $\mathbb{K}$ 위에서 smooth인 scheme $B$로부터의 smooth atlas를 갖는다. 이에 해당하는 family를 $\pi_B:\mathcal{C}_B\rightarrow B$라 하면, 임의의 family $\pi:\mathcal{C}\rightarrow T$는 $T$에서 étale-local하게 $\pi_B$의 pullback이다. 

먼저 $\pi_B$에 대하여 첫째 주장을 보이자. $b\in B$를 closed point라 하고 $q$를 $\mathcal{C}_b$의 node라 하자. $B$는 atlas이므로 $\widehat{\mathcal{O}}_{B,b}$는 $\mathcal{C}_b$의 versal base $R$ 위의 power series ring이고, [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="wuoi1" }에 의하여 $\widehat{\mathcal{O}}_{B,b}$의 regular system of parameters의 일부인 원소 $\t_q$가 존재하여 $\mathcal{C}_B$의 $q$에서의 complete local ring은 $\widehat{\mathcal{O}}_{B,b}[[\u,\v]]/(\u\v-\t_q)$이다. 이는 regular이므로 $\mathcal{C}_B$는 $\mathbb{K}$ 위에서 smooth이다. 또 singular locus $\mathcal{Z}_B$의 ideal은 이 ring에서 $(\u,\v)$이므로 $\mathcal{Z}_B$는 codimension $2$의 smooth closed subscheme이다. $\omega_{\pi_B}$는 line bundle이고 $\mathcal{C}_B$는 normal이므로, $\mathcal{C}_B\setminus\mathcal{Z}_B=\mathcal{C}_B^{\mathrm{sm}}$ 위에서 정의된 $\omega_{\pi_B}$의 section은 유일하게 $\mathcal{C}_B$로 확장된다. 이를 local section들의 image에 적용하면 $\Omega_{\mathcal{C}_B/B}\rightarrow\omega_{\pi_B}$를 얻는다. 또 [보조정리 11](#lem11){: data-lid="9kkid" }의 étale neighborhood에서, $x\neq0$에서 $\dd{x}/x$이고 $y\neq0$에서 $-\dd{y}/y$인 section은 $\mathcal{Z}_B$ 바깥에서 $\omega_{\pi_B}$를 생성한다. 그 확장 $e$의 zero locus는 $\mathcal{Z}_B$에 포함되는데, line bundle의 section의 zero locus는 비어 있지 않다면 codimension이 $1$ 이하이므로 $e$는 전체에서 $\omega_{\pi_B}$를 생성하고, $c(\dd{x})=xe$, $c(\dd{y})=-ye$이다. 

일반적인 $\pi$의 경우 étale cover $T'\rightarrow T$ 위에서 $\pi_B$의 $c$와 $x,y,e$를 pullback한다. 이렇게 얻은 $c$는 $\mathcal{C}^{\mathrm{sm}}$에서의 identification의 확장이고, 이러한 확장은 유일하다. 이를 위해서는 $\mathcal{C}^{\mathrm{sm}}$에서 $0$인 $\omega_\pi$의 local section $\eta$가 $0$임을 보이면 된다. $t\in T$의 근방에서 $\mathfrak{m}\subseteq\mathcal{O}_{T,t}$를 maximal ideal이라 하자. $\eta\in\mathfrak{m}^n\omega_\pi$이면, $\omega_\pi$가 $T$ 위에서 flat이므로 $\eta$의 class는 $\mathfrak{m}^n\omega_\pi/\mathfrak{m}^{n+1}\omega_\pi\cong(\mathfrak{m}^n/\mathfrak{m}^{n+1})\otimes_{\kappa(t)}\omega_\pi\vert_{\mathcal{C}_t}$에 속하고 $\mathcal{C}_t$의 dense open subset에서 $0$이다. $\mathcal{C}_t$가 reduced이고 $\omega_\pi\vert_{\mathcal{C}_t}$가 line bundle이므로 이 class는 $0$이다. 따라서 $\mathcal{C}_t$의 점에서 $\eta$는 모든 $\mathfrak{m}^n\omega_\pi$에 속하고, [\[가환대수학\] §부풀림 대수, ⁋따름정리 8](/ko/math/commutative_algebra/blowup_algebra#cor8){: data-lid="sdzjr" }에 의하여 $0$이다. 그러므로 $c$는 $T$ 위로 내려오고 base change와 호환된다. 

둘째 주장은 $c$의 image가 local하게 $(x,y)e$라는 것에서 바로 나온다. 셋째 주장을 보이자. $\mathcal{O}_\mathcal{C}$를 $\mathcal{O}_T[x,y]/(xy-s)$로 계산하면 충분하다. $a\dd{x}+b\dd{y}$가 $c$의 kernel에 속하면 $ax=by$이다. $\mathcal{O}_\mathcal{C}/(x)\cong(\mathcal{O}_T/(s))[y]$에서 $y$는 non-zerodivisor이므로 $b=b'x$인 $b'$이 존재한다. $\mathcal{O}_\mathcal{C}$는 $\mathcal{O}_T$ 위에서 flat이고 $s=xy$는 non-zerodivisor이므로 $x$도 그러하고, $ax=b'xy$에서 $a=b'y$이다. 따라서 $a\dd{x}+b\dd{y}=b'(y\dd{x}+x\dd{y})=0$이다. 마지막으로 $T$가 integral이고 generic fiber가 smooth라 하자. $T$의 étale neighborhood는 reduced이고 그 generic point들은 $T$의 generic point 위에 놓이므로, $s$는 이 점들에서 $0$이 아니고 따라서 non-zerodivisor이다. 
:::

$T=\Spec\mathbb{K}$이면 $s=0$이므로 셋째 주장의 가정이 성립하지 않는다. 이 때 $x\dd{y}=-y\dd{x}$는 $\Omega_C$의 $0$이 아닌 원소이지만 $x$와 $y$를 곱하면 $0$이고, $c$의 kernel은 각 node에서 이 원소로 생성되는 $1$차원 torsion subsheaf이다. 

$\omega_\pi\vert_\mathcal{Z}$는 거의 trivial하다. $\mathcal{Z}_B$는 reduced이므로 $e\vert_{\mathcal{Z}_B}$는 각 점에서의 값으로 정해지고, 그 값은 [정리 6](#thm6){: data-lid="prs1v" }에 의하여 branch $y=0$에서의 residue가 $1$인 generator이다. 즉 $e\vert_\mathcal{Z}$는 두 branch의 순서만으로 정해지고, 순서를 바꾸면 $-e\vert_\mathcal{Z}$가 된다. 따라서 $\omega_\pi^{\otimes2}\vert_\mathcal{Z}\cong\mathcal{O}_\mathcal{Z}$이고, $\omega_\pi\vert_\mathcal{Z}$는 node마다 두 branch의 순서를 고르는 $\mathcal{Z}$의 étale double cover 위에서 trivial하다. 

::: 예시 13
$\operatorname{char}\mathbb{K}\neq2,3$이라 하고, $T=\mathbb{A}^1=\Spec\mathbb{K}[t]$ 위의 plane cubic의 family

$$\mathcal{C}=\{\y^2\z=\x^3+\x^2\z+t\z^3\}\subseteq\mathbb{P}^2\times T$$

를 생각하자. $\z=1$로 두고 $F=\y^2-\x^3-\x^2-t$라 하면 $F$와 $\partial F/\partial\x=-\x(3\x+2)$, $\partial F/\partial\y=2\y$가 모두 $0$인 점은 $(\x,\y,t)=(0,0,0)$과 $(-2/3,0,-4/27)$이고, 나머지 fiber는 smooth이다. $\partial F/\partial t=-1$이므로 $\mathcal{C}$는 smooth surface이다. $(0,0,0)$의 근방에서 $u=\x\sqrt{1+\x}$라 하면 방정식은 $(\y-u)(\y+u)=t$이므로, $x=\y-u$와 $y=\y+u$에 대하여 $s=t$이다. 

Smooth fiber 위의 holomorphic 1-form $\eta=\dd{\x}/\y$를 생각하자. $F=0$에서 $2\y\dd{\y}=\x(3\x+2)\dd{\x}$이므로 $\eta=2\dd{\y}/(3\x^2+2\x)$이다. 따라서 $\eta$는 $\z\neq0$에서 두 singular point를 제외하면 $\omega_\pi$를 생성한다. 이 두 점은 codimension $2$이므로 $\omega_\pi$의 rational section $\eta$의 divisor는 $\z=0$ 위의 section $[0:1:0]$의 배수이고, 각 fiber에서 $\omega_\pi$의 degree가 $0$이므로 이 divisor는 $0$이다. 즉 $\eta$는 $\omega_\pi$를 $\mathcal{C}$ 전체에서 생성하고, 따라서 $\omega_\pi\cong\mathcal{O}_\mathcal{C}$이고 $\pi_\ast\omega_\pi=\mathcal{O}_T\eta$이다. $t=0$인 fiber는 $\y=m\x$로 parametrize되는 rational curve로 $\x=m^2-1$, $\y=m(m^2-1)$이고, 그 normalization 위에서 

$$\eta=\frac{\dd{\x}}{\y}=\frac{2m\dd{m}}{m(m^2-1)}=\frac{\dd{m}}{m-1}-\frac{\dd{m}}{m+1}$$

이다. Node의 두 preimage $m=\pm1$에서의 residue는 $1$과 $-1$이며, 이는 [정리 6](#thm6){: data-lid="m6bk4" }의 조건을 확인해 준다. 
:::

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.
