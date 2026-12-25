---
title: "Picard scheme과 Jacobian의 family"
description: "Relative Picard functor를 정의하고, smooth curve의 family에서 relative effective divisor의 Hilbert scheme을 linear equivalence로 나누어 이를 represent하는 scheme을 구성한다. Jacobian의 family의 tangent space를 계산하고, nodal curve의 Picard scheme이 torus에 의한 extension임을 보인다."
excerpt: "Relative effective divisor의 quotient로 구성하는 Picard scheme과 nodal curve의 경우"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/picard_schemes
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 6

published: false
---

Riemann surface $X$ 위의 degree $0$ line bundle들은 복소토러스 $\Jac(X)$의 점들과 대응한다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="ow5hu" }) 이 대응은 주기 적분으로 정의되므로 $\mathbb{C}$ 위에서만 의미가 있고, 곡선이 움직이거나 singular해질 때 무엇이 일어나는지 바로 알려 주지 않는다. 이번 글에서는 [§Hilbert scheme](/ko/math/moduli_of_curves/hilbert_schemes){: data-lid="hq94g" }의 결과를 써서 line bundle들의 moduli space를 임의의 base 위에서 구성하고, nodal curve에서는 이것이 어떻게 달라지는지 계산한다. 

이 글의 scheme은 모두 locally Noetherian이고, $\mathbb{K}$는 임의의 표수의 algebraically closed field이며, $T$는 $\mathbb{K}$-scheme이다. *fppf cover*란 flat, surjective이고 locally of finite type인 morphism을 뜻한다. 이러한 morphism은 open map이므로 ([\[스킴\] §평탄사상, ⁋명제 18](/ko/math/scheme_theory/flat_morphisms#prop18){: data-lid="hsfgg" }) fpqc cover이고, étale cover는 fppf cover이다. 

## Relative Picard functor

이 section에서 $\pi:\mathcal{C}\rightarrow T$는 flat proper morphism이고, 그 모든 geometric fiber는 connected, reduced이고 pure dimension $1$이라 하자. 그럼 [§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="mxtj5" }에 의하여 임의의 $T'\rightarrow T$에 대하여 $\pi_{T'\ast}\mathcal{O}_{\mathcal{C}_{T'}}=\mathcal{O}_{T'}$이다. $T'$ 위의 line bundle $\mathcal{M}$의 pullback $\pi_{T'}^\ast\mathcal{M}$은 모든 fiber에서 trivial하므로, fiber 위의 line bundle들의 family를 셀 때에는 이를 무시하는 것이 자연스럽다. 

::: 정의 1
$T$-scheme $T'$에 abelian group $\Pic(\mathcal{C}_{T'})/\pi_{T'}^\ast\Pic(T')$을 대응시키는 functor의 étale topology에 대한 sheafification을 $\pi$의 *relative Picard functor*라 부르고 $\Pic_{\mathcal{C}/T}$로 적는다. 
:::

Sheafification을 취하는 것은 étale-local하게만 존재하는 line bundle까지 포함하기 위해서이다. $\pi$가 section을 가지면 이는 필요하지 않다. Section $\sigma:T\rightarrow\mathcal{C}$에 대하여, $\mathcal{C}_{T'}$ 위의 line bundle $\mathcal{L}$과 isomorphism $\rho:\sigma^\ast\mathcal{L}\cong\mathcal{O}_{T'}$의 짝 $(\mathcal{L},\rho)$를 *rigidified line bundle*이라 부르고, 이들 사이의 isomorphism은 $\rho$를 보존하는 것으로 한다. 

::: 명제 2
$T'$을 $T$-scheme이라 하자. 

1. $\Pic(\mathcal{C}_{T'})/\pi_{T'}^\ast\Pic(T')\rightarrow\Pic_{\mathcal{C}/T}(T')$은 단사이다. 
2. $\pi$가 section $\sigma$를 가지면 rigidified line bundle은 identity가 아닌 automorphism을 갖지 않는다. 또 1의 map은 isomorphism이고, $\Pic_{\mathcal{C}/T}(T')$은 $\mathcal{C}_{T'}$ 위의 rigidified line bundle들의 isomorphism class들의 집합과 같다. 
3. $\Pic_{\mathcal{C}/T}$는, $T$에서 étale-local하게 $\pi$가 section을 가지면, fppf topology에 대한 sheaf이다. 
:::
::: 증명
$T'=T$라 해도 된다. 1을 보이자. Line bundle $\mathcal{L}$이 étale cover $u:U\rightarrow T$ 위에서 $U$의 line bundle의 pullback이 된다 하자. $\pi_{U\ast}\mathcal{O}_{\mathcal{C}_U}=\mathcal{O}_U$이므로 $\pi_{U\ast}\mathcal{L}_U$는 line bundle이고 $\pi_U^\ast\pi_{U\ast}\mathcal{L}_U\rightarrow\mathcal{L}_U$는 isomorphism이다. $\pi_\ast$는 flat base change와 교환되므로 $u^\ast\pi_\ast\mathcal{L}=\pi_{U\ast}\mathcal{L}_U$이고, [\[스킴\] §충실평탄하강, ⁋명제 7](/ko/math/scheme_theory/faithfully_flat_descent#prop7){: data-lid="almsr" }에 의하여 $\mathcal{M}=\pi_\ast\mathcal{L}$은 line bundle이며 $\pi^\ast\mathcal{M}\rightarrow\mathcal{L}$은 isomorphism이다. 

2를 보이자. $\mathcal{L}$의 automorphism은 $H^0(\mathcal{C},\mathcal{O}_\mathcal{C})^\times=\mathcal{O}_T(T)^\times$의 원소의 곱셈이고, $\rho$를 보존하는 것은 $1$뿐이다. $\mathcal{L}\mapsto\mathcal{L}\otimes\pi^\ast\sigma^\ast\mathcal{L}^\vee$은 $\Pic(\mathcal{C})/\pi^\ast\Pic(T)$에서 rigidified line bundle의 isomorphism class들로의 bijection이다. 이제 rigidified line bundle의 isomorphism class들이 fppf sheaf를 이룬다는 것을 보이면 나머지 주장을 얻는다. $U\rightarrow T$가 fppf cover이고 $\mathcal{C}_U$ 위의 $(\mathcal{L},\rho)$의 $U\times_TU$로의 두 pullback이 isomorphic하다 하자. Automorphism이 없으므로 이 isomorphism은 유일하고, 따라서 $U\times_TU\times_TU$ 위에서 cocycle condition을 만족한다. [\[스킴\] §충실평탄하강, ⁋정리 11](/ko/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="qd6uv" }에 의하여 $\mathcal{L}$은 $\mathcal{C}$ 위의 line bundle로 내려가고, $\rho$는 morphism이므로 함께 내려간다. 같은 이유로 $\mathcal{C}$ 위의 두 rigidified line bundle이 $\mathcal{C}_U$ 위에서 isomorphic하면 원래부터 isomorphic하다. 

3은 2에서 나온다. $F$가 étale sheaf이고 어떤 étale cover $V\rightarrow T$로의 restriction이 fppf sheaf이면, fppf cover $U\rightarrow T$ 위에서 주어진 compatible한 section은 $U\times_TV\rightarrow V$를 통하여 $V$로 내려가고, $F$가 étale sheaf이므로 다시 $T$로 내려가기 때문이다. 
:::

$T$가 reduced이면 fiber마다 trivial한 line bundle은 $T$의 line bundle의 pullback이다. ([§Cohomology와 base change, ⁋따름정리 15](/ko/math/moduli_of_curves/cohomology_and_base_change#cor15){: data-lid="plxr6" }) $T$가 reduced가 아니면 이는 일반적으로 성립하지 않는다. 가령 [§Cohomology와 base change, ⁋예시 10](/ko/math/moduli_of_curves/cohomology_and_base_change#ex10){: data-lid="5mg7i" }의 line bundle은 $\Pic_{E/\mathbb{K}}(\mathbb{K}[\epsilon])$의 $0$이 아닌 원소로서, 이 functor의 $0$에서의 tangent vector이다. 

## Relative effective divisor

이제 $\pi:\mathcal{C}\rightarrow T$가 genus $g$의 smooth curve의 family라 하자. Fiber의 degree가 $d$인 line bundle들이 이루는 $\Pic_{\mathcal{C}/T}$의 open and closed subfunctor를 $\Pic^d(\mathcal{C}/T)$로 적는다. Line bundle을 직접 parametrize하는 대신, 우선 effective divisor들을 parametrize하자. $\mathcal{C}_{T'}$의 closed subscheme $E$가 $T'$ 위에서 flat이고 그 ideal sheaf가 line bundle이며 모든 fiber $E_{t'}$이 $\mathcal{C}_{t'}$의 degree $d$ divisor이면, 이를 degree $d$의 *relative effective divisor*라 부른다. 

::: 명제 3
$\mathcal{C}$가 $\mathbb{P}^N_T$의 closed subscheme이고 $T$가 Noetherian이라 하자. $d\geq0$에 대하여 $D_d=\operatorname{Hilb}^d(\mathcal{C}/T)$는 degree $d$의 relative effective divisor들의 functor를 represent하고, $T$ 위에서 projective이고 smooth이며 relative dimension은 $d$이다. $D_d$의 geometric point $\bar{t}$ 위의 fiber는 $\mathcal{C}_{\bar{t}}$의 symmetric product $\Sym^d(\mathcal{C}_{\bar{t}})=\mathcal{C}_{\bar{t}}^d/S_d$와 isomorphic하다. 
:::
::: 증명
[§Hilbert scheme, ⁋정리 11](/ko/math/moduli_of_curves/hilbert_schemes#thm11){: data-lid="hfgwf" }에 의하여 $D_d$는 $T$ 위에서 projective이다. $E\subseteq\mathcal{C}_{T'}$이 Hilbert polynomial이 상수 $d$인 flat closed subscheme이면 그 ideal sheaf는 $T'$ 위에서 flat이고, fiber마다 smooth curve의 $0$이 아닌 ideal sheaf이므로 line bundle이다. 따라서 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="940d1" }에 의하여 이는 line bundle이고 $E$는 relative effective divisor이다. 

Smooth임을 보이기 위하여 [\[스킴\] §매끄러운 사상과 에탈 사상, ⁋정리 15](/ko/math/scheme_theory/smooth_and_etale_morphisms#thm15){: data-lid="w6y3h" }를 쓴다. $D_d\rightarrow T$가 finite type이므로 lifting 문제는 유한개의 원소로 생성되는 subalgebra 위의 문제로 줄어들고, 따라서 Noetherian ring만 생각해도 된다. $A'\rightarrow A$가 Noetherian ring의 전사이고 그 kernel $\mathfrak{a}$가 $\mathfrak{a}^2=0$을 만족한다 하자. Relative effective divisor $E\subseteq\mathcal{C}_A$를 $\mathcal{C}_{A'}$의 relative effective divisor로 확장해야 한다. $\mathcal{C}_{A'}$의 충분히 작은 affine open subset $U_i$ 위에서 $E$는 식 $f_i$ 하나로 정의된다. $f_i$의 임의의 lift $f_i'$은 모든 fiber에서 non-zerodivisor이므로 $U_i$ 안의 relative effective divisor $E_i'$을 정의한다. ([\[스킴\] §평탄사상, ⁋명제 19](/ko/math/scheme_theory/flat_morphisms#prop19){: data-lid="u0azf" }) [§Hilbert scheme의 국소적 성질, ⁋보조정리 2](/ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes#lem2){: data-lid="d9syc" }의 증명과 같이 두 lift의 차이는 $\mathcal{N}_E\otimes_A\mathfrak{a}$의 section이고, $E_i'$들이 붙는 것에 대한 obstruction은 $H^1(E,\mathcal{N}_E\otimes_A\mathfrak{a})$에 속한다. 여기서 $\mathcal{N}_E=\mathcal{O}_{\mathcal{C}_A}(E)\vert_E$이다. $E$는 $\Spec A$ 위에서 finite이므로 affine이고, 이 $H^1$은 $0$이다. 따라서 $E$의 확장이 존재하고 $D_d\rightarrow T$는 smooth이다. Relative dimension은 [§Hilbert scheme의 국소적 성질, ⁋명제 1](/ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes#prop1){: data-lid="k6y33" }에 의하여 $h^0(\mathcal{O}_E(E))=d$이다. 

마지막 주장을 위하여 $T=\Spec\mathbb{K}$이고 $C=\mathcal{C}$라 하자. 일반적인 geometric point에서도 논증은 같다. $(p_1,\ldots,p_d)\mapsto p_1+\cdots+p_d$는 proper이고 fiber가 유한한 전사 morphism $C^d\rightarrow D_d$를 정의하고, 이는 finite morphism $\Sym^d(C)\rightarrow D_d$를 유도한다. 이는 점들 사이의 bijection이다. 서로 다른 점들로 이루어진 $E=\sum p_i$에서 $C^d\rightarrow D_d$의 derivative는 isomorphism $\bigoplus_iT_{p_i}C\rightarrow H^0(\mathcal{O}_E(E))$이므로, $C^d\rightarrow D_d$는 이러한 점들 위에서 étale이고 그 fiber는 $S_d$의 free orbit이다. 따라서 $\Sym^d(C)\rightarrow D_d$는 birational이고, $D_d$가 smooth이므로 normal이다. Normal variety로의 finite birational morphism은 isomorphism이다. 
:::

이제 divisor $E$를 line bundle $\mathcal{O}(E)$로 보내는 *Abel map*

$$\alpha_d:D_d\rightarrow\Pic^d(\mathcal{C}/T);\qquad E\mapsto\mathcal{O}(E)$$

을 생각하자. $\alpha_d$의 fiber는 complete linear system이고, $d$가 크면 이들의 차원은 일정하다. 

::: 명제 4
[명제 3](#prop3){: data-lid="0s4mz" }의 가정에서 $d\geq2g-1$이고 $d\geq0$이라 하자. $T$-scheme $T'$과 $\mathcal{C}_{T'}$ 위의 degree $d$ line bundle $\mathcal{L}$이 정의하는 $T'\rightarrow\Pic^d(\mathcal{C}/T)$에 대하여

$$T'\times_{\Pic^d(\mathcal{C}/T)}D_d\cong\mathbb{P}(\pi_{T'\ast}\mathcal{L})$$

이다. 이는 $T'$ 위의 projective bundle이고, 그 geometric fiber는 $\mathbb{P}^{d-g}$이다. 
:::
::: 증명
[§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="yqmy8" }에 의하여 $\pi_{T'\ast}\mathcal{L}$은 rank $d+1-g\geq1$의 vector bundle이고 base change와 교환된다. $T''\rightarrow T'$에 대하여 좌변의 $T''$-point는 $\mathcal{O}(E)$와 $\mathcal{L}_{T''}$이 $\Pic^d(\mathcal{C}/T)(T'')$에서 같은 relative effective divisor $E\subseteq\mathcal{C}_{T''}$이다. [명제 2](#prop2){: data-lid="8qypt" }의 첫째 결과에 의하여 이는 $\mathcal{O}(E)\cong\mathcal{L}_{T''}\otimes\pi_{T''}^\ast\mathcal{M}$인 $T''$ 위의 line bundle $\mathcal{M}$이 존재한다는 것이다. $E$를 정의하는 $\mathcal{O}(E)$의 section은 $\pi_{T''\ast}\mathcal{L}_{T''}\otimes\mathcal{M}$의 section, 즉 $\mathcal{M}^\vee\rightarrow\pi_{T''\ast}\mathcal{L}_{T''}$을 준다. $E$는 어떤 fiber도 포함하지 않으므로 이는 모든 점에서 $0$이 아니고, 그 image는 line subbundle이다. Isomorphism의 선택은 $\mathcal{O}_{T''}(T'')^\times$의 원소만큼의 차이가 있으므로 이 line subbundle은 $E$로 결정된다. 역으로 line subbundle $\mathcal{M}^\vee\subseteq\pi_{T''\ast}\mathcal{L}_{T''}$은 모든 fiber에서 $0$이 아닌 $\mathcal{L}_{T''}\otimes\pi_{T''}^\ast\mathcal{M}$의 section을 주고, 그 zero locus는 relative effective divisor이다. 
:::

## Pic의 구성

[명제 4](#prop4){: data-lid="ksc4m" }에 의하면 $\Pic^d(\mathcal{C}/T)$는 $D_d$를 linear equivalence로 나눈 것이어야 한다. Scheme을 equivalence relation으로 나눈 것이 다시 scheme이 되는 일은 드물지만, equivalence class들이 flat family를 이루면 Hilbert scheme이 quotient를 준다. 

::: 보조정리 5 (Grothendieck)
$T$가 Noetherian이고 $D$가 projective $T$-scheme, $R\subseteq D\times_TD$가 closed subscheme이라 하자. 모든 $T$-scheme $T'$에 대하여 $R(T')$이 $D(T')$의 equivalence relation이고 $\pr_2:R\rightarrow D$가 flat이라 하자. 그럼 projective $T$-scheme $Q$와 flat, surjective, projective morphism $q:D\rightarrow Q$가 존재하여 $R=D\times_QD$이다. 
:::
::: 증명
$R\subseteq D\times_TD$를 둘째 성분에 대한 family로 보면, 이는 $D$ 위에서 flat이고 proper인 $D$의 closed subscheme들의 family이다. $D$가 Noetherian이므로 그 fiber들의 Hilbert polynomial은 유한개이고, $R$이 diagonal을 포함하므로 어느 것도 $0$이 아니다. 해당하는 $\operatorname{Hilb}^P(D/T)$들의 disjoint union을 $H$라 하면 $H$는 $T$ 위에서 projective이고, family $R$은 morphism $h:D\rightarrow H$를 정의한다. $x\in D(T')$에 대하여 $h(x)$는 closed subscheme $R_x\subseteq D_{T'}$이고, $R_x$의 점은 $x$와 equivalent한 점이다. 

$x,x'\in D(T')$에 대하여 $h(x)=h(x')$인 것은 $(x,x')\in R(T')$인 것과 동치이다. 실제로 $(x,x')\in R(T')$이면 transitivity에 의하여 $R_x=R_{x'}$이고, 역으로 $R_x=R_{x'}$이면 $x\in R_x(T')=R_{x'}(T')$이다. 즉 $D\times_HD=R$이다. 

이제 $h$의 image를 scheme으로 만들자. $\mathcal{W}\subseteq D\times_TH$를 universal family, $p:\mathcal{W}\rightarrow H$를 projection이라 하자. $p$는 flat이고 projective이며, Hilbert polynomial이 $0$이 아니므로 surjective이다. $x\in R_x$이므로 $h$의 graph는 $\mathcal{W}$의 closed subscheme $\Gamma$이고, $\Gamma\cong D$이다. $\mathcal{W}\times_H\mathcal{W}$의 $T'$-point는 $w\in H(T')$와 $\mathcal{W}_w$의 두 점 $y,y'$으로 이루어진 $(y,y',w)$이다. $(y,w)\in\Gamma$이면 $\mathcal{W}_w=R_y$이고, $y'\in R_y$이므로 $h(y')=h(y)=w$, 즉 $(y',w)\in\Gamma$이다. 반대 방향도 같으므로 $\Gamma$의 $\mathcal{W}\times_H\mathcal{W}$로의 두 pullback은 같은 closed subscheme이다. [\[스킴\] §충실평탄하강, ⁋정리 12](/ko/math/scheme_theory/faithfully_flat_descent#thm12){: data-lid="l37wj" }에 의하여 $\Gamma=p^{-1}(Q)$인 affine morphism $Q\rightarrow H$가 존재하고, ring homomorphism이 전사라는 것은 faithfully flat base change 뒤에 확인할 수 있으므로 $Q$는 $H$의 closed subscheme이다. 즉 다음은 cartesian diagram이다. 

{% diagram Math/Moduli_of_Curves/Picard_Schemes-1.svg width="6.17em" alt="descent of the graph along the universal family" %}

따라서 $q:D\rightarrow Q$는 $p$의 base change로서 flat, surjective, projective이고, $Q$는 $H$의 closed subscheme이므로 $T$ 위에서 projective이다. $D\rightarrow Q\rightarrow H$는 $h$이므로 $D\times_QD=D\times_HD=R$이다. 
:::

::: 정리 6
$\pi:\mathcal{C}\rightarrow T$가 genus $g$의 smooth curve의 family이고, $g\geq2$이거나 $\pi$가 section을 갖는다 하자. 

1. 모든 정수 $d$에 대하여 $\Pic^d(\mathcal{C}/T)$는 $T$-scheme으로 represent된다. 이는 $T$ 위에서 smooth하고 proper이며 $T$에서 local하게 projective이고, relative dimension은 $g$, geometric fiber는 connected이다. 
2. $J(\mathcal{C}/T)=\Pic^0(\mathcal{C}/T)$는 smooth proper commutative group scheme이고, $\Pic^d(\mathcal{C}/T)$는 étale topology에 대한 $J(\mathcal{C}/T)$-torsor이다. 
3. $d\geq2g-1$이고 $d\geq0$이면, $\mathcal{C}$가 projective space에 embed되는 $T$의 open subset 위에서 $\alpha_d:D_d\rightarrow\Pic^d(\mathcal{C}/T)$는 geometric fiber가 $\mathbb{P}^{d-g}$인 smooth projective morphism이다. 
:::
::: 증명
$\Pic^d(\mathcal{C}/T)$는 étale sheaf이므로 1은 $T$에 대하여 Zariski-local하다. $g\geq2$이면 $\omega_\pi^{\otimes3}$이, section $\sigma$가 있으면 $\mathcal{O}((2g+1)\sigma(T))$가 $T$에서 local하게 $\mathcal{C}$를 projective space에 embed한다. ([§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="nj9jc" }) 따라서 $T$가 Noetherian이고 $\mathcal{C}\subseteq\mathbb{P}^N_T$라 하자. 또 이 line bundle들을 tensor하는 것에 의하여 $\Pic^d\cong\Pic^{d+2g-2}$이거나 $\Pic^d\cong\Pic^{d+1}$이므로, 1은 $d\geq2g-1$, $d\geq0$인 경우에 보이면 된다. 

$D=D_d$라 하고 $E\subseteq\mathcal{C}\times_TD$를 universal divisor라 하자. $R=D\times_{\Pic^d(\mathcal{C}/T)}D$는 [명제 4](#prop4){: data-lid="vov2v" }를 $T'=D$와 $\mathcal{L}=\mathcal{O}(E)$에 적용하면 $\pr_2$에 의하여 $D$ 위의 projective bundle이다. $R\rightarrow D\times_TD$는 proper이고, $R(T')\subseteq D(T')\times D(T')$이므로 monomorphism이다. Monomorphism의 fiber는 공집합이거나 $\Spec\kappa(y)$이므로 이는 finite이고, Nakayama 보조정리에 의하여 closed embedding이다. $R(T')$은 $\alpha_d$의 값이 같다는 equivalence relation이므로 [보조정리 5](#lem5){: data-lid="hqxe5" }의 $q:D\rightarrow Q$를 얻는다. 

$\Pic^d(\mathcal{C}/T)\cong Q$임을 보이자. $\pi$는 étale-local하게 section을 가지므로 [명제 2](#prop2){: data-lid="cvqqc" }에 의하여 $\Pic^d(\mathcal{C}/T)$는 fppf sheaf이다. $\alpha_d$의 $D\times_QD=R$로의 두 pullback은 같고 $q$는 fppf cover이므로, $\alpha_d$는 $\bar{\alpha}:Q\rightarrow\Pic^d(\mathcal{C}/T)$를 유도한다. $Q(T')$의 두 원소의 $\bar{\alpha}$에 의한 image가 같다 하자. 이들은 어떤 fppf cover $T''\rightarrow T'$ 위에서 $D(T'')$의 원소 $x,x'$으로 올라가고 $\alpha_d(x)=\alpha_d(x')$이므로 $(x,x')\in R(T'')$이며, 따라서 둘은 $Q(T'')$에서 같고 $Q(T')$에서도 같다. 또 $\Pic^d(\mathcal{C}/T)(T')$의 원소는 étale-local하게 line bundle $\mathcal{L}$로 주어지고, [명제 4](#prop4){: data-lid="i4b5m" }에 의하여 fppf cover $\mathbb{P}(\pi_{T'\ast}\mathcal{L})\rightarrow T'$ 위에서 $\alpha_d$의 image에 속한다. 따라서 $\bar{\alpha}$는 isomorphism이고 $\Pic^d(\mathcal{C}/T)$는 projective $T$-scheme $Q$로 represent된다. $q=\alpha_d$의 geometric fiber는 [명제 4](#prop4){: data-lid="wfyg1" }에 의하여 $\mathbb{P}^{d-g}$이고 $q$는 flat이므로 3을 얻는다. 

$Q\rightarrow T$가 smooth임을 보이자. 이는 $T$에서 étale-local한 성질이므로 $\pi$가 section을 갖는다 하자. [명제 3](#prop3){: data-lid="en8vz" }의 증명과 같이 Noetherian ring의 전사 $A'\rightarrow A$와 그 square-zero kernel $\mathfrak{a}$에 대하여, $\mathcal{C}_A$ 위의 line bundle이 $\mathcal{C}_{A'}$으로 확장됨을 보이면 된다. $\mathcal{C}_{A'}$은 $A'$ 위에서 flat이므로 $\mathfrak{a}\mathcal{O}_{\mathcal{C}_{A'}}\cong \mathfrak{a}\otimes_A\mathcal{O}_{\mathcal{C}_A}$이고, exact sequence

$$1\rightarrow \mathfrak{a}\otimes_A\mathcal{O}_{\mathcal{C}_A}\overset{j\mapsto1+j}{\rightarrow}\mathcal{O}_{\mathcal{C}_{A'}}^\times\rightarrow\mathcal{O}_{\mathcal{C}_A}^\times\rightarrow1\tag{$1$}$$

에 의하여 obstruction은 $H^2(\mathcal{C}_A,\mathfrak{a}\otimes_A\mathcal{O}_{\mathcal{C}_A})$에 속한다. $\mathcal{O}_{\mathcal{C}_A}$의 Grothendieck complex를 $K^\bullet$이라 하면 모든 fiber에서 $i\geq2$인 $H^i$가 $0$이므로 $K^\bullet$은 degree $0$과 $1$에 놓인 projective module들의 complex로 택할 수 있고, 따라서 $H^2(\mathcal{C}_A,\mathfrak{a}\otimes_A\mathcal{O}_{\mathcal{C}_A})=H^2(K^\bullet\otimes_A\mathfrak{a})=0$이다. $D\rightarrow T$의 relative dimension은 $d$이고 $q$의 fiber의 차원은 $d-g$이므로 $Q\rightarrow T$의 relative dimension은 $g$이다. $Q$의 geometric fiber는 connected인 $\Sym^d(\mathcal{C}_{\bar{t}})$의 image이므로 connected이다. 

2를 보이자. Tensor product는 $\Pic^0(\mathcal{C}/T)$에 commutative group scheme의 구조와 $\Pic^d(\mathcal{C}/T)$ 위의 action을 준다. $\Pic^d(\mathcal{C}/T)\rightarrow T$는 smooth이고 surjective이므로 étale-local하게 section을 갖고, 그 section을 tensor하는 것이 isomorphism $\Pic^0(\mathcal{C}/T)\cong\Pic^d(\mathcal{C}/T)$를 준다. 
:::

$g\leq1$이고 section이 없는 경우에도 $\pi$는 étale-local하게 section을 가지므로, étale cover 위에서는 [정리 6](#thm6){: data-lid="66sww" }을 쓸 수 있다. $J(\mathcal{C}/T)$를 $\mathcal{C}$의 *Jacobian*이라 부르고, smooth curve $C$ 하나에 대해서는 이를 $J(C)$로 적는다. Smooth하고 proper이며 geometric fiber가 connected인 group scheme을 *abelian scheme*이라 부르므로, [정리 6](#thm6){: data-lid="370y0" }은 $J(\mathcal{C}/T)$가 relative dimension $g$의 abelian scheme이라는 것이다. $\pi$가 section을 가지면 [명제 2](#prop2){: data-lid="ib64f" }에 의하여 $\Pic^d(\mathcal{C}/T)$의 identity morphism은 $\mathcal{C}\times_T\Pic^d(\mathcal{C}/T)$ 위의 rigidified line bundle을 정하고, 모든 rigidified line bundle은 이것의 pullback이다. 이를 *Poincaré line bundle*이라 부른다. 

::: 예시 7
$\pi:\mathcal{C}\rightarrow T$가 section $\sigma$를 갖는 genus $1$의 smooth curve의 family라 하자. $d=1$은 $d\geq2g-1$을 만족하고 $D_1=\mathcal{C}$이다. $\alpha_1$의 geometric fiber는 $\mathbb{P}^0$이므로, [명제 4](#prop4){: data-lid="5ep1l" }에 의하여 임의의 $\mathcal{L}$에 대하여 $T'\times_{\Pic^1(\mathcal{C}/T)}D_1\cong T'$이고 $\alpha_1$은 isomorphism이다. 따라서

$$\mathcal{C}\rightarrow J(\mathcal{C}/T);\qquad x\mapsto\mathcal{O}(x-\sigma)$$

는 isomorphism이다. 즉 $\mathcal{C}$는 $\sigma$를 identity로 하는 commutative group scheme이고, 그 group law는 $x+y=z$가 $\mathcal{O}(x+y)\cong\mathcal{O}(z+\sigma)\otimes\pi^\ast\mathcal{M}$이라는 것이다. 이는 $T$가 reduced가 아니거나 표수가 $2$, $3$인 경우에도 성립한다. 
:::

$J(\mathcal{C}/T)$의 identity section을 $e:T\rightarrow J(\mathcal{C}/T)$라 하자. 

::: 명제 8
[정리 6](#thm6){: data-lid="j2ub5" }의 가정에서 $e^\ast\mathcal{T}_{J(\mathcal{C}/T)/T}\cong R^1\pi_\ast\mathcal{O}_\mathcal{C}$이고 $e^\ast\Omega_{J(\mathcal{C}/T)/T}\cong\pi_\ast\omega_\pi$이다. 특히 $T_0J(C)\cong H^1(C,\mathcal{O}_C)$이다. 
:::
::: 증명
$\Spec A\rightarrow T$가 étale이고 $\mathcal{C}_A$가 section을 갖는다 하자. $A[\epsilon]$-point들 가운데 $\epsilon=0$에서 identity인 것들의 group은 $e^\ast\mathcal{T}_{J(\mathcal{C}/T)/T}$의 $A$ 위의 section들의 module이다. $A'=A[\epsilon]$에 대한 식 ($1$)은 split하므로

$$\ker\bigl(\Pic(\mathcal{C}_{A[\epsilon]})\rightarrow\Pic(\mathcal{C}_A)\bigr)=H^1(\mathcal{C}_A,\mathcal{O}_{\mathcal{C}_A})$$

이고, 같은 이유로 $\Pic(A[\epsilon])\rightarrow\Pic(A)$의 kernel은 $H^1(\Spec A,\mathcal{O})=0$이다. $\deg$는 $\epsilon=0$에서 결정되므로 이는 $\Pic^0$의 kernel이기도 하다. 양변에서 $a\in A$의 곱셈은 $\epsilon\mapsto a\epsilon$이 유도하는 map이므로 이는 $A$-module의 isomorphism이고, $A$에 대하여 functorial하므로 이들을 붙여 첫째 isomorphism을 얻는다. $R^1\pi_\ast\mathcal{O}_\mathcal{C}$는 locally free이고 그 dual은 $\pi_\ast\omega_\pi$이므로 ([§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="9034f" }) 둘째 isomorphism을 얻는다. 
:::

$\mathbb{K}=\mathbb{C}$이면 이 구성은 주기 적분으로 정의한 Jacobian과 일치한다. 

::: 명제 9
$C$가 $\mathbb{C}$ 위의 genus $g$의 smooth projective curve이고 $X$가 이에 대응되는 compact Riemann surface라 하자. $\mathcal{O}(D)\mapsto A(D)$는 complex Lie group들의 isomorphism $J(C)^\mathrm{an}\cong\Jac(X)$이다. 
:::
::: 증명
점 $p_0\in X$를 고정하고 $A(p)=\int_{p_0}^p$라 하자. $d\geq2g$를 택하면 $(p_1,\ldots,p_d)\mapsto\sum_iA(p_i)$는 $S_d$-invariant인 holomorphic map $X^d\rightarrow\Jac(X)$이고, 따라서 [명제 3](#prop3){: data-lid="u750i" }에 의하여 holomorphic map $A_d:D_d^\mathrm{an}\rightarrow\Jac(X)$를 정의한다. [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 6](/ko/math/riemann_surfaces/abel_theorem#thm6){: data-lid="nj0ke" }에 의하여 $A_d(E)=A_d(E')$인 것은 $E$와 $E'$이 linearly equivalent한 것, 즉 $\alpha_d(E)=\alpha_d(E')$인 것과 동치이다. $\alpha_d$는 smooth이고 surjective이므로 그 holomorphic map은 local section을 갖고, $A_d$는 단사인 holomorphic map $\Pic^d(C)^\mathrm{an}\rightarrow\Jac(X)$를 유도한다. $d\geq g$이고 $A(p_0)=0$이므로 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="42j3i" }에 의하여 이는 전사이다. 차원이 같은 complex manifold 사이의 bijective holomorphic map은 biholomorphism이다. 이를 $\Pic^0(C)\cong\Pic^d(C)$, $\mathcal{L}\mapsto\mathcal{L}(dp_0)$과 합성하면 $\mathcal{O}(D)\mapsto A(D)$이고, 이는 group homomorphism이다. 
:::

특히 이 isomorphism의 $0$에서의 derivative는 [명제 8](#prop8){: data-lid="vk6ar" }의 $H^1(C,\mathcal{O}_C)$와 $\Jac(X)=\Omega^1(X)^\ast/\Lambda$의 tangent space $\Omega^1(X)^\ast$ 사이의 isomorphism이다. 

## Nodal curve의 Picard scheme

$C$를 $\mathbb{K}$ 위의 genus $g$의 connected projective nodal curve라 하자. $\nu:\widetilde{C}\rightarrow C$를 normalization, $C_v$들을 $C$의 irreducible component, $\widetilde{C}_v$를 $C_v$의 normalization이라 하고 그 genus를 $g_v$라 하자. $C$의 component들을 vertex로 하고 node들을 edge로 하는 graph를 $C$의 *dual graph*라 부르고 $\Gamma$로 적는다. Node $p$의 두 preimage $p_1,p_2$가 놓인 component들이 edge $p$의 양 끝이다. 특히 한 component의 self-intersection은 loop이다. $\Gamma$의 vertex와 edge의 집합을 $V(\Gamma)$와 $E(\Gamma)$라 하면 $\Gamma$는 connected이므로

$$b_1(\Gamma)=\lvert E(\Gamma)\rvert-\lvert V(\Gamma)\rvert+1$$

이고, $g=\sum_vg_v+b_1(\Gamma)$이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="tkpdy" })

$C$ 위의 line bundle의 degree는 component마다 정해진다. 모든 component에서 degree가 $0$인 line bundle들이 이루는 $\Pic_{C/\mathbb{K}}$의 subfunctor를 $\Pic^0(C)$로 적자. 

::: 정리 10
Étale sheaf들의 exact sequence

$$1\rightarrow H^1(\Gamma;\mathbb{Z})\otimes_\mathbb{Z}\mathbb{G}_m\rightarrow\Pic^0(C)\overset{\nu^\ast}{\rightarrow}\prod_{v\in V(\Gamma)}J(\widetilde{C}_v)\rightarrow1$$

이 성립한다. 따라서 $\Pic^0(C)$는 $g$차원의 connected smooth commutative group scheme으로 represent되고, 이는 $\sum_vg_v$차원의 abelian variety의 $b_1(\Gamma)$차원의 torus $\mathbb{G}_m^{b_1(\Gamma)}$에 의한 extension이다. $\Pic^0(C)$가 proper인 것은 $\Gamma$가 tree인 것과 동치이다. 
:::
::: 증명
$T'$을 $\mathbb{K}$-scheme이라 하고 $C_{T'}=C\times T'$, $\widetilde{C}_{T'}=\widetilde{C}\times T'$, $\nu$의 base change도 $\nu$로 적자. $0\rightarrow\mathcal{O}_C\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}}\rightarrow\bigoplus_p\mathbb{K}\rightarrow0$에서 셋째 항으로의 map은 $f\mapsto f(p_1)-f(p_2)$이고, 이를 $T'$으로 base change한 것도 exact이다. 따라서 unit들에 대해서는 exact sequence

$$1\rightarrow\mathcal{O}_{C_{T'}}^\times\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}_{T'}}^\times\rightarrow\bigoplus_{p\in E(\Gamma)}(\iota_p)_\ast\mathcal{O}_{T'}^\times\rightarrow1$$

을 얻는다. 여기서 $\iota_p:T'\rightarrow C_{T'}$은 node $p$가 정의하는 section이고, 셋째 항으로의 map은 $f\mapsto f(p_1)/f(p_2)$이다. $\nu$는 finite이고 semi-local ring 위의 line bundle은 trivial하므로 $R^1\nu_\ast\mathcal{O}_{\widetilde{C}_{T'}}^\times=0$이고, $H^1(C_{T'},\nu_\ast\mathcal{O}_{\widetilde{C}_{T'}}^\times)=\Pic(\widetilde{C}_{T'})$이다. $C$와 $\widetilde{C}_v$가 connected이고 reduced이므로 long exact sequence는

$$1\rightarrow\mathcal{O}(T')^\times\rightarrow\prod_{v}\mathcal{O}(T')^\times\overset{\partial}{\rightarrow}\prod_{p}\mathcal{O}(T')^\times\rightarrow\Pic(C_{T'})\rightarrow\Pic(\widetilde{C}_{T'})\rightarrow\prod_p\Pic(T')$$

이다. $T'$ 위의 line bundle은 local하게 trivial하므로, sheafification을 취하면 étale sheaf들의 exact sequence

$$1\rightarrow\mathbb{G}_m\rightarrow\mathbb{G}_m^{V(\Gamma)}\overset{\partial}{\rightarrow}\mathbb{G}_m^{E(\Gamma)}\rightarrow\Pic_{C/\mathbb{K}}\rightarrow\prod_v\Pic_{\widetilde{C}_v/\mathbb{K}}\rightarrow1$$

을 얻는다. $\partial$은 $(a_v)_v$를, 각각의 $p$에 대하여 $p_1$과 $p_2$가 놓인 component에서의 값의 비를 성분으로 하는 원소로 보낸다. 이는 $\Gamma$의 cellular cochain complex의 coboundary map $\mathbb{Z}^{V(\Gamma)}\rightarrow\mathbb{Z}^{E(\Gamma)}$에 $\mathbb{G}_m$을 tensor한 것이므로 $\coker\partial=H^1(\Gamma;\mathbb{Z})\otimes\mathbb{G}_m$이다. $H^1(\Gamma;\mathbb{Z})$는 rank $b_1(\Gamma)$의 free abelian group이므로 이는 $\mathbb{G}_m^{b_1(\Gamma)}$과 isomorphic하다. 모든 component에서 degree가 $0$인 line bundle로 제한하면 원하는 exact sequence를 얻는다. 

$B=\prod_vJ(\widetilde{C}_v)$라 하자. $\Pic^0(C)\rightarrow B$는 étale topology에 대한 $\mathbb{G}_m^{b_1(\Gamma)}$-torsor이므로, 어떤 étale cover $U\rightarrow B$ 위에서 affine morphism $U\times\mathbb{G}_m^{b_1(\Gamma)}\rightarrow U$와 isomorphic하다. [\[스킴\] §충실평탄하강, ⁋정리 12](/ko/math/scheme_theory/faithfully_flat_descent#thm12){: data-lid="j32v6" }에 의하여 이는 $B$ 위에서 affine인 scheme으로 represent된다. $B$와 fiber들이 smooth하고 connected이므로 $\Pic^0(C)$도 그러하고, 차원은 $\sum_vg_v+b_1(\Gamma)=g$이다. $b_1(\Gamma)=0$이면 $\Pic^0(C)\cong B$는 proper이다. $b_1(\Gamma)>0$이면 $\Pic^0(C)$는 proper가 아닌 $\mathbb{G}_m^{b_1(\Gamma)}$을 closed subscheme으로 포함하므로 proper가 아니다. 
:::

$C$ 위의 line bundle은 $\widetilde{C}$ 위의 line bundle $\widetilde{\mathcal{L}}$과, 각각의 node에서 fiber를 붙이는 isomorphism $\widetilde{\mathcal{L}}\vert_{p_1}\cong\widetilde{\mathcal{L}}\vert_{p_2}$들로 주어진다. 이 isomorphism들의 선택이 $\mathbb{G}_m^{E(\Gamma)}$이고, 그 가운데 $\widetilde{C}_v$마다의 scalar 곱으로 흡수되지 않는 것이 $\Gamma$의 cycle들에 해당한다. 

::: 예시 11
다음 그림의 $C$는 self-intersection 하나를 갖는 component $C_1$과 smooth component $C_2$가 두 점에서 만나는 nodal curve이고, 오른쪽은 그 dual graph $\Gamma$이다. 

{% diagram Math/Moduli_of_Curves/Picard_Schemes-2.svg width="35.34em" alt="a nodal curve and its dual graph" %}

$\lvert V(\Gamma)\rvert=2$, $\lvert E(\Gamma)\rvert=3$이므로 $b_1(\Gamma)=2$이다. $\widetilde{C}_1$이 타원곡선 $E$이고 $C_2\cong\mathbb{P}^1$이라 하면 $C$의 genus는 $1+0+2=3$이고, $\Pic^0(C)$는 $E$의 $\mathbb{G}_m^2$에 의한 extension이다. 한편 두 타원곡선 $E_1,E_2$를 한 점에서 붙인 genus $2$ 곡선에서는 $\Gamma$가 tree이므로 $\Pic^0(C)\cong E_1\times E_2$이고, singular curve임에도 $\Pic^0(C)$는 proper이다. 반대쪽 극단으로, [§Nodal curve와 dualizing sheaf, ⁋예시 7](/ko/math/moduli_of_curves/nodal_curves#ex7){: data-lid="4f3t0" }과 같이 두 $\mathbb{P}^1$을 $g+1$개의 점에서 붙이면 $b_1(\Gamma)=(g+1)-2+1=g$이고 $\Pic^0(C)\cong\mathbb{G}_m^g$이다. 
:::

::: 예시 12
$C$가 $\mathbb{P}^1$의 $0$과 $\infty$를 붙인 nodal curve라 하자. $\Gamma$는 vertex 하나와 loop 하나로 이루어져 있으므로 $\Pic^0(C)\cong\mathbb{G}_m$이다. 이 isomorphism을 divisor로 적어 보자. $C$의 smooth point들은 $q\in\mathbb{K}^\times$이다. $\nu^\ast\mathcal{O}_C(q-1)$은 rational function $s_q=(z-1)/(z-q)$로 생성되는 trivial line bundle이고, node에서 $\mathcal{O}_C(q-1)$의 generator인 상수함수 $1$은 $\nu^\ast\mathcal{O}_C(q-1)$에서 $s_q^{-1}\cdot s_q$이다. 따라서 $s_q$에 의한 trivialization에서 $0$과 $\infty$의 fiber를 붙이는 scalar는, 붙이는 방향의 선택에 따라

$$\frac{s_q(0)}{s_q(\infty)}=\frac{1}{q}$$

이거나 그 역수이다. 즉 $q\mapsto\mathcal{O}_C(q-1)$은 bijection $\mathbb{K}^\times\rightarrow\Pic^0(C)(\mathbb{K})$이고, $\mathcal{O}_C(q+q')\cong\mathcal{O}_C(q''+1)$인 것은 $qq'=q''$인 것과 동치이다. 이는 [예시 7](#ex7){: data-lid="4cv1z" }의 group law가 nodal cubic의 smooth locus에서 $\mathbb{K}^\times$의 곱셈이 된다는 것이다. 

$\operatorname{char}\mathbb{K}\neq2,3$이라 하고 [§Nodal curve와 dualizing sheaf, ⁋예시 13](/ko/math/moduli_of_curves/nodal_curves#ex13){: data-lid="0a9li" }의 family $\y^2\z=\x^3+\x^2\z+t\z^3$을 $t=0$의 근방에서 보면, $t\neq0$에서 Jacobian은 proper인 타원곡선이고 $t=0$에서 $\Pic^0$은 proper가 아닌 $\mathbb{G}_m$이다. 이 때 degree $0$ line bundle의 family는 $t\rightarrow0$에서 limit을 갖지 않을 수 있다. 가령 $t=s^2$으로 base change하면 이 family는 $\sigma=[0:1:0]$과 $x=[0:s:1]$의 두 section을 갖고, $x$는 $s=0$에서 node를 지난다. $s\neq0$에서 정의된 $\mathcal{O}(x-\sigma)$가 $s=0$의 근방의 line bundle $\mathcal{L}$로 확장된다 하자. $\mathcal{L}(\sigma)$는 모든 fiber에서 degree가 $1$이고 $h^0=1$이므로, 그 pushforward는 $s=0$의 근방에서 section 하나로 생성되고 이 section은 어떤 fiber에서도 $0$이 아니다. 모든 fiber가 integral이므로 그 zero locus는 degree $1$의 relative effective divisor이다. 이는 $s\neq0$에서 $x$와 같으므로 전체에서 $x$의 image와 같고, 따라서 node는 $s=0$의 fiber의 Cartier divisor가 된다. 그러나 node에서의 local ring의 maximal ideal은 원소 하나로 생성되지 않으므로 이는 모순이다. 
:::

---

**참고문헌**

**[BLR]** S. Bosch, W. Lütkebohmert, M. Raynaud, *Néron models*, Springer, 1990.  
**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*, American Mathematical Society, 2005.  
**[Mil]** J. S. Milne, *Jacobian varieties*, in *Arithmetic geometry*, Springer, 1986.
