---
title: "Mumford의 공식"
description: "Universal curve에 Grothendieck–Riemann–Roch 정리를 적용하여 Hodge bundle의 Chern character를 kappa, psi class와 boundary의 class로 나타내는 Mumford의 공식을 증명하고, 이로부터 Hodge bundle의 Chern class 사이의 관계와 genus 1과 2에서의 적분값을 얻는다."
excerpt: "Universal curve의 Grothendieck–Riemann–Roch와 Hodge bundle의 Chern character"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/mumford_formula
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 26

published: false
---

[§Hodge bundle과 tautological class, ⁋정의 1](/ko/math/moduli_of_curves/hodge_bundle#def1){: data-lid="zxlan" }의 Hodge bundle $\mathbb{E}=\pi_\ast\omega_\pi$와 [§Hodge bundle과 tautological class, ⁋정의 7](/ko/math/moduli_of_curves/hodge_bundle#def7){: data-lid="xxtxm" }의 kappa class는 모두 universal curve $\pi$의 relative dualizing sheaf $\omega_\pi$로부터 얻어진다. 앞의 것은 vector bundle을 pushforward한 뒤 Chern class를 취한 것이고, 뒤의 것은 Chern class를 취한 뒤 pushforward한 것이다. Grothendieck–Riemann–Roch 정리는 이 두 순서의 차이가 relative tangent bundle의 Todd class로 주어진다는 것이다. $\pi$는 smooth가 아니므로 이 Todd class에는 node들의 기여가 있고, 이로부터 boundary의 class가 나타난다. 

기호는 [§Hodge bundle과 tautological class](/ko/math/moduli_of_curves/hodge_bundle){: data-lid="izob5" }의 것을 그대로 사용한다. $2g-2+n>0$이고 $\pi:\overline{\mathcal{C}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$은 universal curve, $K=c_1(\omega_\pi(\Sigma))$, $\widetilde{K}=c_1(\omega_\pi)$이고 

$$\kappa_a=\pi_\ast(K^{a+1}),\qquad\widetilde{\kappa}_a=\pi_\ast(\widetilde{K}^{a+1})=\kappa_a-\sum_{i=1}^n\psi_i^a$$

이다. $\mathcal{Z}_{g,n}\subseteq\overline{\mathcal{C}}_{g,n}$은 $\pi$의 singular locus, $\widetilde{\mathcal{Z}}_{g,n}\rightarrow\mathcal{Z}_{g,n}$은 node의 두 branch의 순서를 고르는 étale double cover이다. [§Boundary의 stratification, ⁋정리 5](/ko/math/moduli_of_curves/boundary_strata#thm5){: data-lid="jdrm9" }에 의하여 $\widetilde{\mathcal{Z}}_{g,n}$은 모든 clutching morphism의 source의 disjoint union이고, 이 글에서 첨자가 없는 

$$\xi:\widetilde{\mathcal{Z}}_{g,n}=\overline{\mathcal{M}}_{g-1,\{1,\ldots,n\}\cup\{\bullet,\star\}}\sqcup\bigsqcup_{(h,S)}\overline{\mathcal{M}}_{h,S\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g-h,S^c\cup\{\star\}}\rightarrow\overline{\mathcal{M}}_{g,n}$$

은 이들을 모두 모은 morphism이다. 여기서 첫 항은 $g\geq1$일 때에만 나타나고, $(h,S)$는 두 factor가 모두 정의되는 순서쌍들이므로 $(h,S)$와 $(g-h,S^c)$는 따로 센다. $\psi_\bullet$과 $\psi_\star$는 두 branch의 cotangent line bundle $L_\bullet,L_\star$의 $c_1$이다. $\operatorname{ch}$는 [\[대수다양체\] §Todd Class, ⁋정의 1](/ko/math/algebraic_varieties/todd_class#def1){: data-lid="7od23" }의 식을 rational Chow ring에서 읽은 Chern character이고 $\operatorname{ch}_k$는 그 degree $k$ 성분이다. $\operatorname{td}$는 Chern root $x$마다 $x/(1-e^{-x})$를 곱한 multiplicative class이다. Bernoulli 수 $B_m$은 $x/(e^x-1)=\sum_{m\geq0}B_mx^m/m!$로 정한다. 즉 $B_1=-1/2$, $B_2=1/6$, $B_4=-1/30$, $B_6=1/42$이고 $k\geq1$이면 $B_{2k+1}=0$이다. 

모든 class는 rational Chow ring의 원소이고, 별도의 언급이 없으면 임의의 표수에서 성립한다. 

## Stack 위의 Grothendieck–Riemann–Roch

[\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="dqj7d" }은 smooth quasi-projective variety 사이의 proper morphism에 대한 것이다. 이를 $\pi$에 적용하기 위하여 $\overline{\mathcal{M}}_{g,n}$의 Chow group을 smooth quasi-projective scheme의 Chow group으로 옮긴다. Étale atlas로의 pullback은 rational Chow group에서 일반적으로 단사가 아니므로, 대신 원하는 degree까지 Chow group이 바뀌지 않는 smooth morphism을 사용한다. 이는 [\[교차이론\] §Equivariant Chow group, ⁋정의 4](/ko/math/intersection_theory/equivariant_chow_groups#def4){: data-lid="4m2cx" }에서 equivariant Chow group을 정의한 방법과 같다. 

::: 보조정리 1
임의의 정수 $k\geq0$에 대하여, 다음을 만족하는 smooth quasi-projective scheme $P$와 smooth morphism $h:P\rightarrow\overline{\mathcal{M}}_{g,n}$이 존재한다. $\pi_P:\mathcal{C}_P\rightarrow P$를 $\pi$의 base change, $h':\mathcal{C}_P\rightarrow\overline{\mathcal{C}}_{g,n}$을 projection이라 하자. 

1. $\mathcal{C}_P$는 smooth quasi-projective scheme이고 $\pi_P$는 projective이다. 
2. $j\leq k$이면 $h^\ast:A^j(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}\rightarrow A^j(P)_\mathbb{Q}$와 $h'^\ast:A^j(\overline{\mathcal{C}}_{g,n})_\mathbb{Q}\rightarrow A^j(\mathcal{C}_P)_\mathbb{Q}$는 isomorphism이다. 
:::
::: 증명
$\mathcal{F}=\pi_\ast\bigl(\omega_\pi(\Sigma)^{\otimes3}\bigr)$이라 하자. [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="8tkvm" }에 의하여 이는 vector bundle이고 base change와 교환된다. 그 rank를 $N+1$이라 하고 정수 $M>N+k$를 택하자. $\sHom(\mathcal{O}^{\oplus M},\mathcal{F})$의 total space를 $\mathcal{V}$라 하고 $P\subseteq\mathcal{V}$를 전사인 homomorphism들의 open substack이라 하면, $h:P\rightarrow\overline{\mathcal{M}}_{g,n}$은 smooth이다. 

우선 $P$가 quasi-projective scheme임을 보이자. $T$에 대하여, closed subscheme $Z\subseteq\mathbb{P}^{M-1}_T$와 $p:Z\rightarrow T$의 section $\sigma_1,\ldots,\sigma_n$의 짝으로서 다음을 만족하는 것들의 집합을 $Q(T)$라 하자. $(Z,\sigma_\bullet)$은 genus $g$의 stable curve의 family이고, $T$ 위의 어떤 line bundle $\mathcal{A}$에 대하여 $\mathcal{O}_Z(1)\cong\omega_p(\Sigma)^{\otimes3}\otimes p^\ast\mathcal{A}$이며, $\mathcal{O}_T^{\oplus M}\rightarrow p_\ast\mathcal{O}_Z(1)$은 전사이다. 마지막 조건은 open이고, 나머지 두 조건은 [§Stable curve의 stack, ⁋정리 5](/ko/math/moduli_of_curves/stack_of_stable_curves#thm5){: data-lid="obn2r" }의 조건과 같다. 따라서 해당 정리의 증명과 같이 [§Stable curve의 stack, ⁋보조정리 3](/ko/math/moduli_of_curves/stack_of_stable_curves#lem3){: data-lid="pvkth" }과 [§Stable curve의 stack, ⁋보조정리 4](/ko/math/moduli_of_curves/stack_of_stable_curves#lem4){: data-lid="didpy" }에 의하여 $Q$는 $\mathbb{P}^{M-1}$의 Hilbert scheme 위의 universal family의 $n$-fold fiber product의 locally closed subscheme이고, [§Hilbert scheme, ⁋명제 12](/ko/math/moduli_of_curves/hilbert_schemes#prop12){: data-lid="qrhhk" }에 의하여 quasi-projective이다. $P$의 $T$-point는 stable curve의 family $(\mathcal{C},\sigma_\bullet)$과 전사인 $\mathcal{O}_T^{\oplus M}\rightarrow\mathcal{F}_T$이다. [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="2mw0s" }에 의하여 이는 closed embedding $\mathcal{C}\rightarrow\mathbb{P}(\mathcal{F}_T^\vee)\subseteq\mathbb{P}^{M-1}_T$와 isomorphism $\mathcal{O}_\mathcal{C}(1)\cong\omega(\Sigma)^{\otimes3}$을 정의하고, 거꾸로 $Q(T)$의 원소와 이러한 isomorphism은 $P$의 $T$-point를 정의한다. $Q$ 위의 universal family가 주는 line bundle을 $\mathcal{A}$라 하면 isomorphism의 선택은 $\mathcal{A}$의 trivialization의 선택이므로, $P$는 $\mathcal{A}$의 total space에서 zero section을 제외한 것이다. 따라서 $P$는 quasi-projective scheme이다. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="dvtve" }에 의하여 $\overline{\mathcal{M}}_{g,n}$이 smooth이므로 $P$도 smooth이다. 

$\mathcal{C}_P$는 $\mathbb{P}^{M-1}\times P$의 closed subscheme이므로 $\pi_P$는 projective이고 $\mathcal{C}_P$는 quasi-projective이다. [§Universal curve와 stabilization, ⁋정리 6](/ko/math/moduli_of_curves/universal_curves#thm6){: data-lid="jmflb" }에 의하여 $\overline{\mathcal{C}}_{g,n}\cong\overline{\mathcal{M}}_{g,n+1}$은 smooth이고 $h'$은 $h$의 base change이므로 $\mathcal{C}_P$도 smooth이다. 

$\mathcal{V}\setminus P$는 fiber마다 rank가 $N$ 이하인 $(N+1)\times M$ matrix들로 이루어지므로 codimension이 $M-N>k$이다. 따라서 $j\leq k$이면 localization sequence에 의하여 $A^j(\mathcal{V})_\mathbb{Q}\cong A^j(P)_\mathbb{Q}$이고, $\mathcal{V}$가 vector bundle의 total space이므로 $A^j(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}\cong A^j(\mathcal{V})_\mathbb{Q}$이다. $\overline{\mathcal{C}}_{g,n}$으로 pullback하여도 같은 논증이 성립한다. 
:::

$\overline{\mathcal{M}}_{g,n}$과 $\overline{\mathcal{C}}_{g,n}$은 smooth이므로 tangent bundle을 갖는다. $T_\pi=[\mathcal{T}_{\overline{\mathcal{C}}_{g,n}}]-[\pi^\ast\mathcal{T}_{\overline{\mathcal{M}}_{g,n}}]$으로 적고 $\operatorname{td}(T_\pi)=\operatorname{td}(\mathcal{T}_{\overline{\mathcal{C}}_{g,n}})\pi^\ast\operatorname{td}(\mathcal{T}_{\overline{\mathcal{M}}_{g,n}})^{-1}$이라 하자. 

::: 명제 2
$\mathcal{F}$가 $\overline{\mathcal{C}}_{g,n}$ 위의 vector bundle이고 $\pi_\ast\mathcal{F}$와 $R^1\pi_\ast\mathcal{F}$가 base change와 교환되는 vector bundle이라 하자. 그럼 $A^\ast(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$에서 

$$\operatorname{ch}(\pi_\ast\mathcal{F})-\operatorname{ch}(R^1\pi_\ast\mathcal{F})=\pi_\ast\bigl(\operatorname{ch}(\mathcal{F})\operatorname{td}(T_\pi)\bigr)$$

이다. 
:::
::: 증명
Degree $j$에서 증명하면 충분하다. $k=j+1$에 대하여 [보조정리 1](#lem1){: data-lid="9tas4" }의 $P$를 택하자. $h$는 smooth이고 $h'$은 그 base change이므로 relative tangent bundle은 $\mathcal{T}_{h'}\cong\pi_P^\ast\mathcal{T}_h$를 만족한다. 따라서 $T_{\pi_P}=[\mathcal{T}_{\mathcal{C}_P}]-[\pi_P^\ast\mathcal{T}_P]$의 두 항에서 이들이 상쇄되어 $h'^\ast\operatorname{td}(T_\pi)=\operatorname{td}(T_{\pi_P})$이다. $P$의 각 connected component와 그 위의 $\mathcal{C}_P$는 smooth이고 connected이므로 variety이고, [\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="i58ql" }의 식을 virtual tangent bundle로 쓰면 

$$\operatorname{ch}(\pi_{P\ast}h'^\ast\mathcal{F})-\operatorname{ch}(R^1\pi_{P\ast}h'^\ast\mathcal{F})=\pi_{P\ast}\bigl(h'^\ast(\operatorname{ch}(\mathcal{F})\operatorname{td}(T_\pi))\bigr)$$

이다. 가정에 의하여 좌변은 $h^\ast\bigl(\operatorname{ch}(\pi_\ast\mathcal{F})-\operatorname{ch}(R^1\pi_\ast\mathcal{F})\bigr)$이고, $h$가 flat이므로 우변은 $h^\ast\pi_\ast\bigl(\operatorname{ch}(\mathcal{F})\operatorname{td}(T_\pi)\bigr)$이다. $h^\ast$는 degree $j$에서 단사이므로 원하는 식을 얻는다. 
:::

## Node에서의 Todd class

$\pi$가 smooth이면 $T_\pi$는 line bundle $\omega_\pi^\vee$이고 $\operatorname{td}(T_\pi)=\widetilde{K}/(e^{\widetilde{K}}-1)$이다. 일반적으로는 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="d0ujw" }의 $\Omega\rightarrow\omega_\pi$의 cokernel이 $\mathcal{Z}_{g,n}$ 위의 line bundle이므로 다음의 계산이 필요하다. 

::: 보조정리 3
$i:Z\rightarrow X$를 smooth quasi-projective scheme들 사이의 codimension $2$인 closed embedding, $N$을 그 normal bundle, $a,b$를 $N$의 Chern root라 하자. $Z$ 위의 line bundle $\mathcal{B}$가 $A^1(Z)_\mathbb{Q}$에서 $c_1(\mathcal{B})=0$을 만족하면 

$$\operatorname{td}\bigl([i_\ast\mathcal{B}]^\vee\bigr)^{-1}=1+i_\ast G(N),\qquad G(N)=\sum_{k\geq1}\frac{B_{2k}}{(2k)!}\frac{a^{2k-1}+b^{2k-1}}{a+b}$$

이다. 
:::
::: 증명
$a^{2k-1}+b^{2k-1}$은 $a+b$로 나누어지는 symmetric polynomial이므로 $G(N)$은 $c_1(N)$과 $c_2(N)$의 polynomial이다. [\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 4](/ko/math/intersection_theory/grothendieck_riemann_roch#thm4){: data-lid="pg68j" }와 $\operatorname{ch}(\mathcal{B})=1$에 의하여 $\operatorname{ch}(i_\ast\mathcal{B})=i_\ast\bigl(\operatorname{td}(N)^{-1}\bigr)$이다. Dual을 취하면 $\operatorname{ch}_j$에 $(-1)^j$이 곱해지고 $i_\ast$는 degree를 $2$만큼 올리므로 

$$\operatorname{ch}\bigl([i_\ast\mathcal{B}]^\vee\bigr)=i_\ast W_0,\qquad abW_0=(1-e^a)(1-e^b)=1-e^a-e^b+e^{a+b}$$

이다. $u(x)=\log\bigl(x/(1-e^{-x})\bigr)=\sum_{j\geq1}u_jx^j$이라 하면 임의의 $\alpha\in K_0(X)$에 대하여 $\log\operatorname{td}(\alpha)=\sum_jj!u_j\operatorname{ch}_j(\alpha)$이다. $e^x$의 degree $j$ 성분에 $j!u_j$를 곱하여 더하면 $u(x)$가 되므로 

$$\log\operatorname{td}\bigl([i_\ast\mathcal{B}]^\vee\bigr)=i_\ast W,\qquad abW=u(a+b)-u(a)-u(b)$$

이다. $i^\ast i_\ast\beta=c_2(N)\beta$이므로 projection formula에 의하여 $m\geq1$이면 $(i_\ast W)^m=i_\ast\bigl((ab)^{m-1}W^m\bigr)$이고, 따라서 

$$\operatorname{td}\bigl([i_\ast\mathcal{B}]^\vee\bigr)^{-1}=e^{-i_\ast W}=1+i_\ast\biggl(\frac{e^{-abW}-1}{ab}\biggr)$$

이다. $s=1/(1-e^{-a})$, $t=1/(1-e^{-b})$라 하면 $1-e^{-a-b}=1-(1-s^{-1})(1-t^{-1})=(s+t-1)/st$이므로 

$$e^{-abW}=\frac{a}{1-e^{-a}}\frac{b}{1-e^{-b}}\frac{1-e^{-a-b}}{a+b}=\frac{ab}{a+b}(s+t-1)$$

이다. $x/(1-e^{-x})=x+x/(e^x-1)$이므로 

$$\frac{1}{1-e^{-x}}=\frac{1}{x}+\frac{1}{2}+\sum_{k\geq1}\frac{B_{2k}}{(2k)!}x^{2k-1}$$

이고, 이를 대입하면 $s+t-1=(a+b)/ab+(a+b)G(N)$이다. 따라서 $e^{-abW}=1+abG(N)$이다. 
:::

이제 이를 $\pi$에 적용하자. $\iota:\widetilde{\mathcal{Z}}_{g,n}\rightarrow\overline{\mathcal{C}}_{g,n}$을 double cover와 embedding의 합성이라 하면 $\pi\circ\iota=\xi$이다. 

::: 명제 4
$A^\ast(\overline{\mathcal{C}}_{g,n})_\mathbb{Q}$에서 

$$\operatorname{td}(T_\pi)=\frac{\widetilde{K}}{e^{\widetilde{K}}-1}+\frac{1}{2}\iota_\ast\Biggl(\sum_{k\geq1}\frac{B_{2k}}{(2k)!}\sum_{j=0}^{2k-2}(-1)^j\psi_\bullet^j\psi_\star^{2k-2-j}\Biggr)$$

이다. 또 임의의 $\beta\in A^\ast(\widetilde{\mathcal{Z}}_{g,n})_\mathbb{Q}$에 대하여 $\widetilde{K}\cdot\iota_\ast\beta=0$이다. 
:::
::: 증명
[보조정리 1](#lem1){: data-lid="7pycb" }에 의하여 $P$로 pullback한 뒤 증명해도 된다. $\mathcal{Z}_P\subseteq\mathcal{C}_P$를 $\pi_P$의 singular locus라 하면 이는 $\mathcal{Z}_{g,n}$의 pullback이다. [§Boundary의 stratification, ⁋정리 5](/ko/math/moduli_of_curves/boundary_strata#thm5){: data-lid="mvjyl" }에 의하여 $\mathcal{Z}_{g,n}$은 smooth이고 $\overline{\mathcal{C}}_{g,n}$에서의 codimension이 $2$이므로 $\mathcal{Z}_P$와 $\mathcal{C}_P$도 그러하다. 

$P$는 smooth이고 [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="5293h" }에 의하여 $\pi_P$의 fiber는 dense open subset 위에서 smooth이다. 따라서 $\mathcal{C}_P$의 generic point에서 $\pi_P$는 smooth이고 $\pi_P^\ast\Omega_P\rightarrow\Omega_{\mathcal{C}_P}$는 단사이다. 또 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="e30mb" }의 셋째 결과의 가정이 만족되므로 다음의 두 exact sequence

$$0\rightarrow\pi_P^\ast\Omega_P\rightarrow\Omega_{\mathcal{C}_P}\rightarrow\Omega_{\mathcal{C}_P/P}\rightarrow0,\qquad0\rightarrow\Omega_{\mathcal{C}_P/P}\rightarrow\omega_{\pi_P}\rightarrow\omega_{\pi_P}\vert_{\mathcal{Z}_P}\rightarrow0$$

을 얻는다. $\mathcal{B}=\omega_{\pi_P}\vert_{\mathcal{Z}_P}$라 하고 $i:\mathcal{Z}_P\rightarrow\mathcal{C}_P$를 inclusion이라 하면 $K_0(\mathcal{C}_P)$에서 $T_{\pi_P}=[\omega_{\pi_P}^\vee]-[i_\ast\mathcal{B}]^\vee$이고 

$$\operatorname{td}(T_{\pi_P})=\frac{-\widetilde{K}}{1-e^{\widetilde{K}}}\operatorname{td}\bigl([i_\ast\mathcal{B}]^\vee\bigr)^{-1}$$

이다. [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="u3g20" } 다음의 논의에 의하여 $\mathcal{B}^{\otimes2}\cong\mathcal{O}$이므로 $c_1(\mathcal{B})=0$이고 [보조정리 3](#lem3){: data-lid="7u04y" }을 적용할 수 있다. 또 $i^\ast\widetilde{K}=c_1(\mathcal{B})=0$이므로 $\widetilde{K}\cdot i_\ast\beta=0$이다. 이는 둘째 주장이고, 이로부터 $\operatorname{td}(T_{\pi_P})=\widetilde{K}/(e^{\widetilde{K}}-1)+i_\ast G(N)$이다. 

이제 $\mathcal{Z}_{g,n}$의 normal bundle $N$의 Chern root를 구하자. $\mathcal{I}$를 $\mathcal{Z}_{g,n}$의 ideal sheaf라 하고 $\nu$를 $\widetilde{\mathcal{Z}}_{g,n}$ 위에서 node의 두 branch를 떼어 낸 family에서 $\overline{\mathcal{C}}_{g,n}$으로의 morphism이라 하자. $f\in\mathcal{I}$를 $\nu$로 pullback하면 $\sigma_\bullet$과 $\sigma_\star$에서 $0$이므로, 두 section의 conormal bundle에서의 class를 취하면 

$$\mathcal{I}/\mathcal{I}^2\vert_{\widetilde{\mathcal{Z}}_{g,n}}\rightarrow L_\bullet\oplus L_\star$$

를 얻는다. [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="ajgle" }의 local한 좌표에서 $\overline{\mathcal{C}}_{g,n}$은 $xy=t$로 주어지고 $\mathcal{I}=(x,y)$이다. $x$는 한 branch의 좌표이고 다른 branch에서 $0$이며 $y$는 그 반대이므로, 위의 morphism은 $x$와 $y$의 class를 각각 $L_\bullet$과 $L_\star$의 generator로 보내고 isomorphism이다. 따라서 $N$의 $\widetilde{\mathcal{Z}}_{g,n}$으로의 pullback의 Chern root는 $a=-\psi_\bullet$, $b=-\psi_\star$이고 

$$\frac{a^{2k-1}+b^{2k-1}}{a+b}=\sum_{j=0}^{2k-2}(-1)^ja^jb^{2k-2-j}=\sum_{j=0}^{2k-2}(-1)^j\psi_\bullet^j\psi_\star^{2k-2-j}$$

이다. $\widetilde{\mathcal{Z}}_{g,n}\rightarrow\mathcal{Z}_{g,n}$은 degree $2$이므로 pullback한 뒤 pushforward하여 $2$로 나누면 $i_\ast G(N)$은 원하는 식의 둘째 항이다. 
:::

Degree $2$ 성분은 $\frac{1}{12}\bigl(\widetilde{K}^2+[\mathcal{Z}_{g,n}]\bigr)$이다. 이는 surface에서 곡선으로의 morphism에 대한 Noether 공식의 $\frac{1}{12}(c_1^2+c_2)$에 해당하고, $[\mathcal{Z}_{g,n}]$은 $c_2(T_\pi)$이다. 

## Hodge bundle의 Chern character

::: 정리 5 (Mumford)
임의의 표수에서 $A^\ast(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$의 등식 

$$\operatorname{ch}(\mathbb{E})=g+\sum_{k\geq1}\frac{B_{2k}}{(2k)!}\Biggl(\kappa_{2k-1}-\sum_{i=1}^n\psi_i^{2k-1}+\frac{1}{2}\xi_\ast\sum_{j=0}^{2k-2}(-1)^j\psi_\bullet^j\psi_\star^{2k-2-j}\Biggr)$$

가 성립한다. 
:::
::: 증명
[§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="hswss" }에 의하여 $\pi_\ast\omega_\pi=\mathbb{E}$이고 $R^1\pi_\ast\omega_\pi\cong\mathcal{O}$이며 이들은 base change와 교환된다. 따라서 [명제 2](#prop2){: data-lid="a0ehn" }에 의하여 $\operatorname{ch}(\mathbb{E})-1=\pi_\ast\bigl(e^{\widetilde{K}}\operatorname{td}(T_\pi)\bigr)$이다. [명제 4](#prop4){: data-lid="jeebr" }를 대입하자. $\widetilde{K}\cdot\iota_\ast\beta=0$이므로 둘째 항에 $e^{\widetilde{K}}$을 곱하여도 바뀌지 않고, 그 pushforward는 $\pi\circ\iota=\xi$에 의하여 정리의 마지막 항이다. 첫째 항은 

$$\frac{\widetilde{K}e^{\widetilde{K}}}{e^{\widetilde{K}}-1}=\frac{\widetilde{K}}{1-e^{-\widetilde{K}}}=1+\frac{\widetilde{K}}{2}+\sum_{k\geq1}\frac{B_{2k}}{(2k)!}\widetilde{K}^{2k}$$

이다. $\pi_\ast1=0$이고 $\pi_\ast\widetilde{K}=2g-2$이므로 그 pushforward는 $g-1+\sum_k\frac{B_{2k}}{(2k)!}\widetilde{\kappa}_{2k-1}$이다. [§Hodge bundle과 tautological class, ⁋명제 8](/ko/math/moduli_of_curves/hodge_bundle#prop8){: data-lid="yvw43" }에 의하여 $\widetilde{\kappa}_{2k-1}=\kappa_{2k-1}-\sum_i\psi_i^{2k-1}$이다. 
:::

$k=1$인 항을 읽으면 $\lambda$를 얻는다. 

::: 따름정리 6
$\psi=\sum_{i=1}^n\psi_i$라 하면 $A^1(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$에서 

$$\kappa_1=12\lambda-\delta+\psi,\qquad\widetilde{\kappa}_1=12\lambda-\delta$$

이다. 특히 $\overline{\mathcal{M}}_g$에서 $\kappa_1=12\lambda-\delta$이다. 
:::
::: 증명
$B_2/2!=1/12$이므로 $\lambda=\operatorname{ch}_1(\mathbb{E})=\frac{1}{12}\bigl(\kappa_1-\psi+\frac{1}{2}\xi_\ast1\bigr)$이다. [§Boundary의 stratification, ⁋정리 5](/ko/math/moduli_of_curves/boundary_strata#thm5){: data-lid="d6qo7" } 다음의 논의에 의하여 $\mathcal{Z}_{g,n}\rightarrow\Delta$는 normalization이고 $\widetilde{\mathcal{Z}}_{g,n}\rightarrow\mathcal{Z}_{g,n}$은 degree $2$이므로 $\frac{1}{2}\xi_\ast1=\delta$이다. 
:::

$\delta$는 $\mathcal{M}_g$ 위에서 $0$이므로 $\mathcal{M}_g$에서는 $\kappa_1=12\lambda$이고, $\mathbb{K}=\mathbb{C}$일 때 이는 [§모듈라이 공간의 stable cohomology, ⁋정리 10](/ko/math/moduli_of_curves/stable_cohomology#thm10){: data-lid="4lzjq" } 다음에서 얻은 식이다. $g=0$이면 $\lambda=0$이므로 $\kappa_1=\psi-\delta$이다. 가령 $\overline{M}_{0,4}$에서 $\psi_i$의 degree는 $1$이고 boundary는 세 점이므로 $\kappa_1$의 degree는 $4-3=1$이다. 이는 $\int_{\overline{M}_{0,5}}\psi_5^2=1$과 일치한다. 

같은 계산을 $\omega_\pi(\Sigma)$의 거듭제곱에 적용하면 다음을 얻는다. 

::: 따름정리 7
$m\geq2$이거나, $m=1$이고 $n\geq1$이라 하자. 그럼 

$$c_1\bigl(\pi_\ast(\omega_\pi(\Sigma)^{\otimes m})\bigr)=\lambda+\frac{m(m-1)}{2}\kappa_1$$

이다. 특히 $n=0$이고 $m\geq2$이면 이는 $(6m^2-6m+1)\lambda-\frac{m(m-1)}{2}\delta$이다. 
:::
::: 증명
[§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="am1k5" }과 [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="19e97" }에 의하여 $R^1\pi_\ast(\omega_\pi(\Sigma)^{\otimes m})=0$이고 $\pi_\ast(\omega_\pi(\Sigma)^{\otimes m})$은 base change와 교환되는 vector bundle이므로 [명제 2](#prop2){: data-lid="q1myr" }를 적용할 수 있다. [명제 4](#prop4){: data-lid="iotqg" }에 의하여 $e^{mK}\operatorname{td}(T_\pi)$의 degree $2$ 성분은 

$$\frac{m^2}{2}K^2-\frac{m}{2}K\widetilde{K}+\frac{1}{12}\bigl(\widetilde{K}^2+[\mathcal{Z}_{g,n}]\bigr)$$

이다. $K=\psi_{n+1}$이고 [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="xmwex" }에 의하여 $\psi_{n+1}D_{i,n+1}=0$이므로 $K\widetilde{K}=K^2$이다. $\pi_\ast$를 취하면 앞의 두 항은 $\frac{m(m-1)}{2}\kappa_1$이고 마지막 항은 $\frac{1}{12}(\widetilde{\kappa}_1+\delta)=\lambda$이다. 
:::

## Chern class 사이의 관계

[정리 5](#thm5){: data-lid="pjvjj" }의 우변에는 홀수 degree의 항만이 나타난다. 이 사실은 $\lambda_i$들 사이의 관계가 된다. 

::: 정리 8 (Mumford)
$k\geq1$이면 $\operatorname{ch}_{2k}(\mathbb{E})=0$이고, 이는 $A^\ast(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$에서 

$$c(\mathbb{E})c(\mathbb{E}^\vee)=1$$

인 것과 동치이다. 
:::
::: 증명
[정리 5](#thm5){: data-lid="zkbb0" }의 $k$번째 항에서 $\kappa_{2k-1}$과 $\psi_i^{2k-1}$의 degree는 $2k-1$이다. $\xi_\ast$는 degree를 $1$만큼 올리므로 마지막 항의 degree도 $(2k-2)+1=2k-1$이다. 따라서 첫째 주장이 성립한다. 한편 임의의 vector bundle에 대하여 $\log c(\mathbb{E})=\sum_{j\geq1}(-1)^{j-1}(j-1)!\operatorname{ch}_j(\mathbb{E})$이고 $\operatorname{ch}_j(\mathbb{E}^\vee)=(-1)^j\operatorname{ch}_j(\mathbb{E})$이므로 

$$\log\bigl(c(\mathbb{E})c(\mathbb{E}^\vee)\bigr)=-2\sum_{k\geq1}(2k-1)!\operatorname{ch}_{2k}(\mathbb{E})$$

이다. 
:::

$\mathbb{K}=\mathbb{C}$일 때 $\mathcal{M}_g$ 위에서 이 관계는 cohomology에서 바로 확인된다. $R^1\pi_\ast\mathbb{C}\otimes\mathcal{O}$는 flat connection을 가지므로 그 Chern class는 rational cohomology에서 trivial하고, Hodge decomposition에 의하여 이는 $C^\infty$ vector bundle로서 $\mathbb{E}\oplus\overline{\mathbb{E}}$와 isomorphic하며, Hermitian metric을 택하면 $\overline{\mathbb{E}}\cong\mathbb{E}^\vee$이다. [정리 8](#thm8){: data-lid="s0ycv" }은 이것이 boundary를 포함한 전체에서, 또 Chow ring에서 성립한다는 것이다. 

::: 따름정리 9
$g\geq1$이라 하자. $A^\ast(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$에서 다음이 성립한다. 

1. $\lambda_g^2=0$이고, $g\geq2$이면 $\lambda_1^2=2\lambda_2$이다. 
2. $k\geq2g$이면 $\operatorname{ch}_k(\mathbb{E})=0$이다. 
3. $\lambda_0=1$이라 하면 $(2g-1)!\operatorname{ch}_{2g-1}(\mathbb{E})=(-1)^{g-1}\lambda_{g-1}\lambda_g$이다. 
:::
::: 증명
변수 $\t$에 대하여 $c_\t=\sum_{i=0}^g\lambda_i\t^i$라 하면 [정리 8](#thm8){: data-lid="hd3w2" }은 $c_\t c_{-\t}=1$이다. $\t^{2g}$과 $\t^2$의 계수를 비교하면 $(-1)^g\lambda_g^2=0$과 $2\lambda_2-\lambda_1^2=0$을 얻는다. $\log c_\t=\sum_{j\geq1}(-1)^{j-1}(j-1)!\operatorname{ch}_j(\mathbb{E})\t^j$을 $\t$로 미분하면 

$$\sum_{j\geq1}(-1)^{j-1}j!\operatorname{ch}_j(\mathbb{E})\t^{j-1}=\frac{c_\t'}{c_\t}=c_\t'c_{-\t}$$

이다. 우변은 $\t$에 대한 degree $2g-1$ 이하의 polynomial이고 $\t^{2g-1}$의 계수는 $(-1)^gg\lambda_g^2=0$이다. 따라서 $j-1\geq2g-1$이면 $\operatorname{ch}_j(\mathbb{E})=0$이다. $\t^{2g-2}$의 계수를 비교하면 

$$(2g-1)!\operatorname{ch}_{2g-1}(\mathbb{E})=(-1)^{g-1}g\lambda_{g-1}\lambda_g+(-1)^g(g-1)\lambda_{g-1}\lambda_g=(-1)^{g-1}\lambda_{g-1}\lambda_g$$

이다. 
:::

둘째 결과와 [정리 5](#thm5){: data-lid="k80if" }를 합치면 $2k-1\geq2g$일 때마다 $\kappa$, $\psi$와 boundary의 class 사이의 관계를 하나씩 얻는다. 

## Genus가 1과 2인 경우

낮은 genus에서 [따름정리 6](#cor6){: data-lid="4h1cs" }과 $\kappa_1$을 따로 계산한 결과를 비교하면 $\lambda$를 boundary만으로 나타낼 수 있다. 

::: 예시 10
[§Hodge bundle과 tautological class, ⁋예시 13](/ko/math/moduli_of_curves/hodge_bundle#ex13){: data-lid="n3f9i" }에 의하여 $\overline{\mathcal{M}}_{1,1}$에서 $\widetilde{\kappa}_1=0$이므로 [따름정리 6](#cor6){: data-lid="pytvp" }에 의하여 $12\lambda=\delta$이다. [§Boundary의 stratification, ⁋예시 7](/ko/math/moduli_of_curves/boundary_strata#ex7){: data-lid="mkk8d" }에서 $\deg\delta=1/2$이고, [§Hodge bundle과 tautological class, ⁋예시 4](/ko/math/moduli_of_curves/hodge_bundle#ex4){: data-lid="fg2fl" }에서 $\lambda=\psi_1$이므로 

$$\int_{\overline{\mathcal{M}}_{1,1}}\lambda=\int_{\overline{\mathcal{M}}_{1,1}}\psi_1=\int_{\overline{\mathcal{M}}_{1,1}}\kappa_1=\frac{1}{24}$$

이다. 

$\operatorname{char}\mathbb{K}\neq2,3$이면 $12\lambda=\delta$는 [§타원곡선의 moduli stack, ⁋정리 3](/ko/math/moduli_of_curves/elliptic_curves#thm3){: data-lid="u0bgd" }에서 discriminant로부터 얻은 것이고, $\mathbb{K}=\mathbb{C}$일 때 $1/24$은 [§타원곡선의 moduli stack, ⁋따름정리 4](/ko/math/moduli_of_curves/elliptic_curves#cor4){: data-lid="rcpwo" }의 값이다. [§타원곡선의 moduli stack, ⁋예시 5](/ko/math/moduli_of_curves/elliptic_curves#ex5){: data-lid="anky4" }의 cubic pencil은 $\lambda$의 degree가 $1$이고 $\delta$의 degree가 $12$인 family이다. 
:::

$\overline{\mathcal{M}}_2$에서는 $\operatorname{char}\mathbb{K}\neq2$일 때 [§Genus 2 곡선의 moduli, ⁋정리 6](/ko/math/moduli_of_curves/genus_two_curves#thm6){: data-lid="1r0nb" }에서 binary sextic의 discriminant로부터 $\lambda$와 boundary 사이의 관계식을 얻었다. $\kappa_1$을 계산하면 이를 임의의 표수에서 얻는다. 

::: 명제 11
$\overline{\mathcal{M}}_2$에서 $\kappa_1=2\lambda+\delta_1$이다. 따라서 

$$10\lambda=\delta_0+2\delta_1$$

이다. 
:::
::: 증명
$\pi:\overline{\mathcal{C}}_2\rightarrow\overline{\mathcal{M}}_2$ 위의 evaluation $\pi^\ast\mathbb{E}\rightarrow\omega_\pi$의 image를 구하자. $\mathcal{Z}_1\subseteq\mathcal{Z}_{2,0}$을 곡선을 disconnect하는 node들이 이루는 open and closed substack이라 하고, $C$를 genus $2$의 stable curve라 하자. 

$p\in C$가 smooth point이면 $\omega_C$는 $p$에서 global section으로 생성된다. 그렇지 않다면 Riemann–Roch와 duality에 의하여 $h^0(C,\mathcal{O}_C(p))=h^0(C,\omega_C(-p))=2$이므로 $\mathcal{O}_C(p)$는 constant가 아닌 section $f$를 갖는다. $p$를 포함하는 component를 $X$라 하면 $f$는 다른 component들 위에서 constant이고, $X$의 normalization에서 $\mathbb{P}^1$로의 degree $1$인 morphism을 정의한다. 따라서 $X$의 normalization은 $\mathbb{P}^1$이고 $f$는 그 위에서 단사이다. $f$는 node의 두 preimage에서 같은 값을 가지므로 $X$는 자기 자신과 만나는 node를 갖지 않고, stability에 의하여 $C$의 나머지 부분과 세 점 이상에서 만난다. $f$는 $\overline{C\setminus X}$의 각 connected component에서 constant이므로 각각은 $X$와 한 점에서만 만난다. 즉 connected component가 셋 이상이고, 한 점에서만 나머지와 만나는 이들의 genus는 stability에 의하여 $1$ 이상이다. 이는 $C$의 genus가 $2$인 것에 어긋난다. 

$q\in C$가 $C$를 disconnect하지 않는 node이면 $q$를 normalize한 곡선은 connected이고, [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="t96lc" }에 의하여 $q$의 두 preimage에서 residue가 $1$과 $-1$인 $\omega_C$의 section이 존재한다. 따라서 [§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="yf32q" }에 의하여 $\omega_C$는 $q$에서도 global section으로 생성된다. 

$q$가 $C$를 두 genus $1$ 곡선 $C_1,C_2$로 나누는 node라 하자. [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="oix9y" }에서와 같이 $H^0(C,\omega_C)=H^0(C_1,\omega_{C_1})\oplus H^0(C_2,\omega_{C_2})$이고, [§Hodge bundle과 tautological class, ⁋예시 4](/ko/math/moduli_of_curves/hodge_bundle#ex4){: data-lid="mvtdd" }에서 보았듯 $\omega_{C_j}$는 zero를 갖지 않는 section $\eta_j$로 생성된다. $q$의 근방에서 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="czbvp" }의 좌표를 택하여 $\overline{\mathcal{C}}_2$를 $xy=t$로, $\omega_\pi$의 generator를 $e$로 적자. $C$ 위에서 $e$는 두 branch에서 각각 $\dd{x}/x$와 $-\dd{y}/y$이므로, unit $u_1,u_2$에 대하여 $\eta_1=u_1xe$, $\eta_2=u_2ye$이다. $\eta_1,\eta_2$를 확장하는 $\mathbb{E}$의 local한 basis를 $\widetilde{\eta}_1,\widetilde{\eta}_2$라 하자. $\mathcal{Z}_1$의 각 점에서 그 점을 지나는 fiber의 $\omega_C$의 global section은 모두 $0$이고 $\mathcal{Z}_1$은 reduced이므로 $\widetilde{\eta}_j$는 $(x,y)e$에 속하고, $\widetilde{\eta}_j=(\alpha_jx+\beta_jy)e$로 쓸 수 있다. $C$로 제한하고 $\mathfrak{m}_q/\mathfrak{m}_q^2$에서 비교하면 $q$에서 $(\alpha_j,\beta_j)$들의 matrix는 diagonal이고 가역이다. 따라서 $q$의 근방에서 image는 $(x,y)e$ 전체이다. 

이상에서 image는 $\mathcal{I}_{\mathcal{Z}_1}\otimes\omega_\pi$이고, 다음의 exact sequence를 얻는다. 

$$0\rightarrow\mathcal{R}\rightarrow\pi^\ast\mathbb{E}\rightarrow\omega_\pi\rightarrow\omega_\pi\vert_{\mathcal{Z}_1}\rightarrow0$$

Kernel $\mathcal{R}$은 $\mathcal{Z}_1$ 바깥에서 line bundle이고, $\mathcal{Z}_1$의 근방에서는 $\mathcal{O}^{\oplus2}\rightarrow(x,y)$의 kernel이므로 $(-y,x)$로 생성되는 line bundle이다. [보조정리 1](#lem1){: data-lid="5zdu6" }의 $\mathcal{C}_P$ 위에서 [보조정리 3](#lem3){: data-lid="ijy1f" }의 증명과 같이 계산하면 $\omega_\pi\vert_{\mathcal{Z}_1}$의 $\operatorname{ch}_1$은 $0$이고 $\operatorname{ch}_2$는 $[\mathcal{Z}_1]$이므로, 그 $c_1$은 $0$이고 $c_2$는 $-[\mathcal{Z}_1]$이다. 따라서 degree $2$까지 

$$\pi^\ast c(\mathbb{E})=(1+c_1(\mathcal{R}))(1+\widetilde{K})(1+[\mathcal{Z}_1])$$

이고, degree $1$에서 $c_1(\mathcal{R})=\pi^\ast\lambda-\widetilde{K}$를 얻는다. 이를 대입하면 degree $2$에서 

$$\pi^\ast\lambda_2=(\pi^\ast\lambda-\widetilde{K})\widetilde{K}+[\mathcal{Z}_1]$$

이다. $\pi_\ast\widetilde{K}=2$이고 $\pi_\ast[\mathcal{Z}_1]=\delta_1$이므로 $\pi_\ast$를 취하면 $0=2\lambda-\kappa_1+\delta_1$이다. [따름정리 6](#cor6){: data-lid="h9ohb" }의 $\kappa_1=12\lambda-\delta_0-\delta_1$과 비교하면 둘째 식을 얻는다. 
:::

::: 예시 12
[§Genus 2 곡선의 moduli, ⁋예시 7](/ko/math/moduli_of_curves/genus_two_curves#ex7){: data-lid="pra1o" }에서 $\mathbb{K}=\mathbb{C}$일 때 $\int_{\overline{\mathcal{M}}_2}\lambda^3$을 계산하였다. 이 계산은 [명제 11](#prop11){: data-lid="prfhz" }의 관계식, [예시 10](#ex10){: data-lid="1uxp5" }의 값과 clutching morphism을 따른 $\lambda$의 pullback만을 사용하므로, 임의의 표수에서 

$$\int_{\overline{\mathcal{M}}_2}\lambda^3=\frac{1}{10}\int_{\overline{\mathcal{M}}_2}\lambda^2(\delta_0+2\delta_1)=\frac{1}{10}\cdot\frac{2}{576}=\frac{1}{2880}$$

이다. [따름정리 9](#cor9){: data-lid="o4q69" }의 $\lambda_1^2=2\lambda_2$로부터 $\int_{\overline{\mathcal{M}}_2}\lambda_1\lambda_2=1/5760$이다. 

이 값을 [정리 5](#thm5){: data-lid="2brlw" }의 $k=2$인 항에 대입하면 $\psi$ class의 적분을 얻는다. $\xi_0:\overline{\mathcal{M}}_{1,2}\rightarrow\overline{\mathcal{M}}_2$와 $\xi_1:\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}\rightarrow\overline{\mathcal{M}}_2$를 $\Delta_0$과 $\Delta_1$의 clutching morphism이라 하면 $\xi$는 이 둘을 모은 것이다. [따름정리 9](#cor9){: data-lid="6flju" }에 의하여 $3!\operatorname{ch}_3(\mathbb{E})=-\lambda_1\lambda_2$이므로 $\int\operatorname{ch}_3(\mathbb{E})=-1/34560$이고, $B_4/4!=-1/720$이므로 

$$\int_{\overline{\mathcal{M}}_2}\Bigl(\kappa_3+\frac{1}{2}\xi_\ast(\psi_\bullet^2-\psi_\bullet\psi_\star+\psi_\star^2)\Bigr)=\frac{720}{34560}=\frac{1}{48}$$

이다. [§Hodge bundle과 tautological class, ⁋명제 11](/ko/math/moduli_of_curves/hodge_bundle#prop11){: data-lid="p6gi6" }에 의하여 $\overline{\mathcal{M}}_{1,2}$에서 $\int\psi_\bullet^2=\int\psi_\star^2=\int\psi_\bullet\psi_\star=1/24$이므로 $\xi_0$의 항은 $\frac{1}{2}\cdot\frac{1}{24}=\frac{1}{48}$이다. $\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}$에서는 $\psi_\bullet^2=\psi_\star^2=0$이므로 $\xi_1$의 항은 $-\frac{1}{2}\cdot\frac{1}{576}=-\frac{1}{1152}$이다. 따라서 

$$\int_{\overline{\mathcal{M}}_{2,1}}\psi_1^4=\int_{\overline{\mathcal{M}}_2}\kappa_3=\frac{1}{1152}$$

이다. 
:::

같은 방법으로 $\lambda_i$들과 $\psi_i$들의 곱의 적분은 $\psi$ class만의 적분으로 계산된다. $\lambda_i$를 $\operatorname{ch}_{2k-1}(\mathbb{E})$들의 polynomial로 적고 [정리 5](#thm5){: data-lid="8onz3" }를 하나씩 대입하면, $\kappa_{2k-1}$은 점을 하나 더한 moduli stack에서의 $\psi$ class의 pushforward이고 $\xi_\ast$의 항은 차원이 $1$만큼 작은 moduli stack에서의 적분이다. 남은 $\operatorname{ch}(\mathbb{E})$의 이들 stack으로의 pullback은 [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="7n2tv" }에 의하여 다시 Hodge bundle의 Chern character이므로, $\lambda_i$들의 degree에 대한 귀납법으로 계산이 끝난다. 

---

**참고문헌**

**[Mum]** D. Mumford, *Towards an enumerative geometry of the moduli space of curves*, Arithmetic and Geometry, Vol. II, Birkhäuser, 1983.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Vis]** A. Vistoli, *Intersection theory on algebraic stacks and on their moduli spaces*, Inventiones Mathematicae, 1989.
