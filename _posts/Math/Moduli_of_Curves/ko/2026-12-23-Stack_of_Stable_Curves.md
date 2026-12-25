---
title: "Stable curve의 stack"
description: "Pluricanonical embedding을 갖는 stable curve들이 Hilbert scheme의 smooth locally closed subscheme을 이룸을 증명하고, stable curve의 moduli stack이 그 quotient stack임을 보인다. 이로부터 moduli stack이 smooth이고 proper인 Deligne–Mumford stack임을 얻고 coarse moduli space의 local ring을 계산한다."
excerpt: "Hilbert scheme의 quotient로 본 stable curve의 moduli stack과 그 properness"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/stack_of_stable_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 10

published: false
---

[§곡선의 family, ⁋정리 9](/ko/math/moduli_of_curves/families_of_curves#thm9){: data-lid="1ngki" }에 의하여 genus $g\geq2$인 곡선의 moduli functor는 fine moduli space를 갖지 않는다. 원인은 automorphism이므로, 곡선들의 isomorphism class 대신 곡선들과 그 사이의 isomorphism이 이루는 groupoid를 기록해야 한다. 이번 글에서는 stable curve의 groupoid가 이루는 stack을 Hilbert scheme의 subscheme의 quotient stack으로 적고, 앞선 글들의 결과를 모아 이 stack이 smooth이고 proper인 Deligne–Mumford stack임을 증명한다. 

$T$는 항상 $\mathbb{K}$ 위의 locally Noetherian scheme이고, $g,n\geq0$은 $2g-2+n>0$을 만족한다고 가정한다. Stable curve의 family $(\pi:\mathcal{C}\rightarrow T,\sigma_\bullet)$에 대하여 $\Sigma=\sum_i\sigma_i(T)$, $\mathcal{L}=\omega_\pi(\Sigma)$로 적는다. 표수에 대한 가정은 필요한 곳에서 따로 적는다. 

## Moduli stack

::: 정의 1
$T$ 위의 genus $g$, $n$개의 marked point를 갖는 stable curve의 family들과, 그 사이의 $T$-isomorphism 가운데 section들을 보존하는 것들이 이루는 groupoid를 $\overline{\mathcal{M}}_{g,n}(T)$로 적는다. 모든 geometric fiber가 smooth인 family들이 이루는 full subgroupoid를 $\mathcal{M}_{g,n}(T)$로 적고, $n=0$이면 첨자 $n$을 생략한다. 
:::

$T'\rightarrow T$를 따른 pullback에 의하여 $\overline{\mathcal{M}}_{g,n}$과 $\mathcal{M}_{g,n}$은 category fibered in groupoids이다. $\mathcal{C}\rightarrow T$의 fiber가 smooth인 점들은 $T$의 open subset을 이루므로 $\mathcal{M}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$은 open embedding이다. 또 [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="7hewm" }에 의하여 $\overline{\mathcal{M}}_{g,n}$은 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 9](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm9){: data-lid="7jp0m" }의 $\mathfrak{M}_{g,n}$의 open substack이다. $\mathfrak{M}_{g,n}$과 달리 $\overline{\mathcal{M}}_{g,n}$의 대상은 canonical한 ample line bundle $\mathcal{L}$을 가지며, 아래의 모든 구성은 이를 이용한다. 

::: 명제 2
$\overline{\mathcal{M}}_{g,n}$은 fppf topology에 대하여 stack이다. 
:::
::: 증명
$T$ 위의 두 family $(\mathcal{C},\sigma_\bullet)$, $(\mathcal{C}',\sigma'_\bullet)$ 사이의 isomorphism들의 presheaf는 [§Stable curve, ⁋명제 7](/ko/math/moduli_of_curves/stable_curves#prop7){: data-lid="rnlm6" }에 의하여 scheme으로 represent되므로, [\[스택\] §그로텐디크 위상, ⁋정리 14](/ko/math/stacks/grothendieck_topology#thm14){: data-lid="y1qtf" }에 의하여 sheaf이다. 

이제 fppf cover $q:T'\rightarrow T$와 $T'$ 위의 family $(\pi':\mathcal{C}'\rightarrow T',\sigma'_\bullet)$, 그리고 $T'\times_TT'$ 위의 cocycle 조건을 만족하는 isomorphism $\varphi:\pr_2^\ast\mathcal{C}'\cong\pr_1^\ast\mathcal{C}'$이 주어졌다 하자. $\mathcal{L}'=\omega_{\pi'}(\Sigma')$은 base change와 교환되고 section들을 보존하는 isomorphism과 호환되므로, $\varphi$는 $k\geq0$에 대하여 vector bundle $\pi'_\ast\mathcal{L}'^{\otimes3k}$들의 descent datum을 정의하고 이들은 곱과 호환된다. 따라서 [\[스킴\] §충실평탄하강, ⁋정리 11](/ko/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="3oh6e" }에 의하여 graded $\mathcal{O}_{T'}$-algebra $\bigoplus_k\pi'_\ast\mathcal{L}'^{\otimes3k}$는 $T$ 위의 graded $\mathcal{O}_T$-algebra $\mathcal{S}$로 내려온다. $\mathcal{C}=\Proj_T\mathcal{S}$라 하자. $\mathcal{L}'^{\otimes3}$은 $T'$ 위에서 relatively very ample이므로 $\mathcal{C}\times_TT'\cong\Proj_{T'}\bigl(\bigoplus_k\pi'_\ast\mathcal{L}'^{\otimes3k}\bigr)\cong\mathcal{C}'$이고, 이는 descent datum과 호환된다. 

$\mathcal{S}$의 각 degree의 성분은 $T'$ 위에서 vector bundle이므로 [\[스킴\] §충실평탄하강, ⁋명제 7](/ko/math/scheme_theory/faithfully_flat_descent#prop7){: data-lid="57xyy" }에 의하여 $T$ 위에서도 그러하다. 또 $T'$에서 local하게 $\mathcal{S}$의 pullback은 어떤 $m$에 대하여 degree $m$ 이하의 성분들로 생성되고, $\mathcal{S}$의 degree $m$ 이하의 성분들이 생성하는 subalgebra의 $\mathcal{S}$에서의 cokernel은 faithfully flat morphism으로 당기면 $0$이므로 $0$이다. 즉 $\mathcal{S}$는 $T$에서 local하게 finitely generated이고, 따라서 $\mathcal{C}\rightarrow T$는 flat이고 $T$에서 local하게 projective이다. $\sigma'_i$들은 $\varphi$와 호환되므로 morphism의 sheaf 조건에 의하여 section $\sigma_i:T\rightarrow\mathcal{C}$로 내려온다. $T$의 geometric point는 $T'$의 geometric point로 올라가므로 $(\mathcal{C},\sigma_\bullet)$의 geometric fiber들은 stable curve이다. 
:::

## Pluricanonical embedding을 갖는 곡선들

정수 $r\geq3$을 고정하고

$$d=r(2g-2+n),\qquad N+1=d+1-g,\qquad P(m)=dm+1-g$$

라 하자. [§Stable curve, ⁋정리 4](/ko/math/moduli_of_curves/stable_curves#thm4){: data-lid="nolhw" }에 의하여 stable curve $(C,p_\bullet)$ 위의 $\omega_C(\Sigma)^{\otimes r}$은 $C$를 $\mathbb{P}^N$에 degree $d$의 곡선으로 embedding하고, 이 embedding은 $H^0(C,\omega_C(\Sigma)^{\otimes r})$의 basis의 선택에 의존한다. $n=0$이면 $d=2r(g-1)$이고 $N+1=(2r-1)(g-1)$이다. $W=H^0(\mathbb{P}^N,\mathcal{O}(1))$이라 하고, $H=\operatorname{Hilb}^P(\mathbb{P}^N)$을 [§Hilbert scheme, ⁋정리 10](/ko/math/moduli_of_curves/hilbert_schemes#thm10){: data-lid="cq6oa" }의 Hilbert scheme, $\mathcal{Z}\subseteq\mathbb{P}^N\times H$를 universal family라 하자. $\mathcal{Z}$의 $H$ 위에서의 $n$-fold fiber product를 $\mathcal{Z}^n_H$라 하면, 그 $T$-point는 $T$ 위에서 flat이고 Hilbert polynomial이 $P$인 closed subscheme $Z\subseteq\mathbb{P}^N_T$와 그 section $\sigma_1,\ldots,\sigma_n$의 짝이다. $n=0$이면 $\mathcal{Z}^0_H=H$이다. 

우리는 이 가운데 embedding이 $\omega(\Sigma)^{\otimes r}$의 complete linear system에서 오는 stable curve만을 모으려 한다. 우선 nodal curve라는 조건이 open임을 확인한다. 

::: 보조정리 3
$p:Z\rightarrow T$가 flat proper morphism이라 하자. $Z_{\bar{t}}$가 connected nodal curve인 점 $t$들은 $T$의 open subset을 이룬다. 
:::
::: 증명
$Z_{\bar{t}}$가 connected nodal curve라 하고 $x\in Z_t$라 하자. $x$가 $Z_t$의 smooth point이면 $p$가 flat이므로 $x$의 open neighborhood에서 $p$는 relative dimension $1$의 smooth morphism이다. $x$ 위에 $Z_{\bar{t}}$의 node가 놓인다고 하자. [§Nodal curve와 dualizing sheaf, ⁋보조정리 11](/ko/math/moduli_of_curves/nodal_curves#lem11){: data-lid="nyhkv" }의 증명은 $p$가 flat이라는 것과 $x$를 지나는 fiber가 $x$에서 node를 갖는다는 것만을 사용하므로, $x$를 image에 포함하는 étale morphism $U\rightarrow Z$로서 $U$가 $T$의 étale neighborhood $T'$ 위에서 $\Spec\mathcal{O}_{T'}[x,y]/(xy-s)$로의 étale morphism을 갖는 것이 존재한다. 이 scheme의 geometric fiber는 smooth이거나 node만을 가지며, $U$의 image는 $Z$에서 open이다. 

따라서 geometric fiber가 smooth curve이거나 node인 $Z$의 점들은 $Z_t$를 포함하는 open subset을 이룬다. $p$는 proper이므로 그 complement의 image는 $T$에서 closed이고 $t$를 포함하지 않는다. 즉 $T$를 $t$의 neighborhood로 줄이면 모든 geometric fiber는 nodal curve이다. $h^0(Z_t,\mathcal{O}_{Z_t})=1$이므로 [§Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="axvjy" }에 의하여 $T$를 다시 줄이면 모든 $t'\in T$에서 $h^0(Z_{t'},\mathcal{O}_{Z_{t'}})=1$이고, 모든 geometric fiber는 connected이다. 
:::

Fiber마다 $\mathcal{O}(1)$이 $\mathcal{L}^{\otimes r}$과 isomorphic하다는 조건은 $T$가 reduced가 아니면 충분하지 않다. 일반적인 $T$ 위에서는 두 line bundle의 차이가 $T$에서 온 line bundle이라는 조건을 사용해야 하고, 이 조건은 다음과 같이 locally closed subscheme을 정의한다. 

::: 보조정리 4
$\pi:\mathcal{C}\rightarrow B$가 nodal curve의 family이고 모든 geometric fiber가 connected라 하자. $\mathcal{N}$이 $\mathcal{C}$ 위의 line bundle이면 다음을 만족하는 locally closed subscheme $B_\mathcal{N}\subseteq B$가 존재한다. Morphism $T\rightarrow B$가 $B_\mathcal{N}$을 지나는 것은, $T$ 위의 line bundle $\mathcal{A}$가 존재하여 $\mathcal{N}$의 $\mathcal{C}_T$로의 pullback $\mathcal{N}_T$가 $\pi_T^\ast\mathcal{A}$와 isomorphic한 것과 동치이다. 
:::
::: 증명
$\mathcal{E}=R^1\pi_\ast(\mathcal{N}^\vee\otimes\omega_\pi)$라 하자. [§Cohomology와 base change, ⁋명제 11](/ko/math/moduli_of_curves/cohomology_and_base_change#prop11){: data-lid="8muf8" }에 의하여 $\mathcal{E}$는 coherent이고 임의의 base change와 교환된다. $\mathcal{N}_T\cong\pi_T^\ast\mathcal{A}$이면 projection formula와 [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="o4dxl" }에 의하여 

$$\mathcal{E}_T\cong\mathcal{A}^\vee\otimes R^1\pi_{T\ast}\omega_{\pi_T}\cong\mathcal{A}^\vee$$

이므로 $\mathcal{E}_T$는 line bundle이다. [§Hilbert scheme, ⁋보조정리 6](/ko/math/moduli_of_curves/hilbert_schemes#lem6){: data-lid="k8cgf" }에 의하여 이 필요조건은 locally closed subscheme $B_1=T_1(\mathcal{E})\subseteq B$로 represent된다. 

$B_1$ 위에서 $\mathcal{E}$는 line bundle이므로, [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="wnb5y" }의 둘째 결과를 $\mathcal{N}^\vee\otimes\omega_\pi$에 적용하면 $\pi_\ast\mathcal{N}\cong\mathcal{E}^\vee$도 line bundle이고 base change와 교환된다. $\pi^\ast\pi_\ast\mathcal{N}\rightarrow\mathcal{N}$의 cokernel의 support는 $\mathcal{C}_{B_1}$의 closed subset이고 $\pi$가 proper이므로 그 image의 complement $B_\mathcal{N}\subseteq B_1$은 open이다. $T\rightarrow B$가 $B_\mathcal{N}$을 지나면 $\pi_T^\ast\pi_{T\ast}\mathcal{N}_T\rightarrow\mathcal{N}_T$는 line bundle 사이의 전사이므로 isomorphism이다. 거꾸로 $\mathcal{N}_T\cong\pi_T^\ast\mathcal{A}$이면 $T\rightarrow B$는 $B_1$을 지나고, $\pi_{T\ast}\mathcal{O}_{\mathcal{C}_T}=\mathcal{O}_T$이므로 $\pi_T^\ast\pi_{T\ast}\mathcal{N}_T\rightarrow\mathcal{N}_T$는 isomorphism이다. 따라서 $T\rightarrow B$는 $B_\mathcal{N}$을 지난다. 
:::

이제 $T$에 대하여, 다음 세 조건을 만족하는 $(Z,\sigma_\bullet)\in\mathcal{Z}^n_H(T)$들의 집합을 $\mathcal{K}(T)$라 하자. 

1. $(p:Z\rightarrow T,\sigma_\bullet)$은 genus $g$의 stable curve의 family이다. 
2. $T$ 위의 line bundle $\mathcal{A}$가 존재하여 $\mathcal{O}_Z(1)\cong\omega_p(\Sigma)^{\otimes r}\otimes p^\ast\mathcal{A}$이다. 
3. $W\otimes\mathcal{O}_T\rightarrow p_\ast\mathcal{O}_Z(1)$은 isomorphism이다. 

이 조건들은 base change에 대하여 보존되므로 $\mathcal{K}$는 $\mathcal{Z}^n_H$의 subfunctor이고, $\PGL_{N+1}=\Aut(\mathbb{P}^N)$은 $\alpha\cdot(Z,\sigma_\bullet)=(\alpha(Z),\alpha\circ\sigma_\bullet)$으로 $\mathcal{K}$에 act한다. $Z$가 smooth인 부분을 $\mathcal{K}^\circ\subseteq\mathcal{K}$로 적는다. 

::: 정리 5
$2g-2+n>0$이고 $r\geq3$이라 하자. 임의의 표수에서 다음이 성립한다. 

1. $\mathcal{K}$는 $\mathcal{Z}^n_H$의 locally closed subscheme으로 represent된다. 특히 $n=0$이면 $\mathcal{K}$는 $H$의 locally closed subscheme이다. 
2. $\mathcal{K}$는 $\mathbb{K}$ 위에서 smooth이고 모든 점에서 차원이 $(N+1)^2-1+3g-3+n$이다. 
3. $\mathcal{K}^\circ$은 $\mathcal{K}$의 open dense subscheme이다. 
:::
::: 증명
첫째 결과를 보이자. [보조정리 3](#lem3){: data-lid="jvni0" }에 의하여 $\mathcal{Z}^n_H$에서 $Z$가 connected nodal curve인 부분은 open이고, 그 genus는 $P$에 의하여 $g$이다. Section들이 $p$의 smooth locus에 놓이고 서로 만나지 않는다는 것은 open condition이고, [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="rvwqb" }에 의하여 stable이라는 것도 open condition이다. 따라서 첫째 조건은 $\mathcal{Z}^n_H$의 open subscheme $B$를 정의한다. $B$ 위의 universal한 곡선에 $\mathcal{N}=\mathcal{O}(1)\otimes\omega(\Sigma)^{\otimes-r}$로 [보조정리 4](#lem4){: data-lid="7y8f8" }를 적용하면 둘째 조건은 $B$의 locally closed subscheme $B_\mathcal{N}$을 정의한다. $B_\mathcal{N}$ 위에서 $p_\ast\mathcal{O}_Z(1)\cong p_\ast(\omega_p(\Sigma)^{\otimes r})\otimes\mathcal{A}$는 [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="kf0r5" }에 의하여 rank $N+1$의 vector bundle이고 base change와 교환된다. 따라서 셋째 조건은 rank가 같은 두 vector bundle 사이의 morphism이 isomorphism이라는 것이고, 이는 open condition이다. 

둘째 결과를 보이자. $x\in\mathcal{K}$를 closed point, $(C,p_\bullet)$을 이에 대응하는 stable curve라 하고, $\widehat{\mathcal{O}}$를 $\mathcal{K}$의 $x$에서의 complete local ring이라 하자. $A'\rightarrow A$가 small extension이고 $x$로 restrict되는 $(Z_A,\sigma_\bullet)\in\mathcal{K}(A)$가 주어졌다 하자. [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 7](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop7){: data-lid="ee8pt" }에 의하여 $(Z_A,\sigma_\bullet)$은 $A'$ 위의 prestable curve $(\mathcal{C}',\sigma'_\bullet)$으로 연장되고, 이는 closed fiber가 stable이므로 stable curve의 family이다. $\mathcal{L}'=\omega_{\mathcal{C}'/A'}(\Sigma')$이라 하자. $\mathcal{O}_{Z_A}(1)\cong\mathcal{L}'^{\otimes r}\vert_{Z_A}$를 택하면 셋째 조건은 $W\otimes A\cong H^0(Z_A,\mathcal{L}'^{\otimes r}\vert_{Z_A})$를 주고, $H^0(\mathcal{C}',\mathcal{L}'^{\otimes r})$은 free $A'$-module이고 base change와 교환되므로 이는 isomorphism $W\otimes A'\cong H^0(\mathcal{C}',\mathcal{L}'^{\otimes r})$으로 lift된다. [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="agluo" }에 의하여 이는 $Z_A\subseteq\mathbb{P}^N_A$를 확장하는 closed embedding $\mathcal{C}'\rightarrow\mathbb{P}^N_{A'}$을 정의하고, 그 image는 $\mathcal{K}(A')$에 속한다. 

즉 $x$로 restrict되는 $\Spec A\rightarrow\mathcal{K}$는 모든 small extension $A'\rightarrow A$에 대하여 $\Spec A'$으로 확장된다. [§Hilbert scheme의 국소적 성질, ⁋정리 4](/ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes#thm4){: data-lid="6gsrp" }의 증명에서 obstruction이 $0$인 경우의 논증은 이 확장만을 사용하므로, $\widehat{\mathcal{O}}$는 power series ring이고 $\mathcal{K}$는 $x$에서 smooth이다. 

차원을 계산하기 위하여 $A=\mathbb{K}[\epsilon]$이라 하자. $(Z_A,\sigma_\bullet)$에 그것이 나타내는 deformation을 대응시키는 linear map $T_x\mathcal{K}\rightarrow T^1(C,p_\bullet)$은 앞의 lift에 의하여 전사이다. Kernel의 원소는 trivial deformation $C\times\Spec A$와 $x$를 확장하는 embedding의 짝으로 나타나고, embedding은 isomorphism $W\otimes A\cong H^0(C,\mathcal{L}^{\otimes r})\otimes A$를 $A^\times$의 곱을 제외하고 택한 것이다. [§Stable curve, ⁋정리 8](/ko/math/moduli_of_curves/stable_curves#thm8){: data-lid="slpj5" }에 의하여 $T^0(C,p_\bullet)=H^0(C,\mathcal{T}_C(-\Sigma))=0$이므로 trivial deformation의 automorphism 가운데 $\epsilon=0$에서 identity인 것은 identity뿐이고, 따라서 서로 다른 embedding은 kernel의 서로 다른 원소를 준다. 그러므로 kernel의 차원은 $(N+1)^2-1$이고, $\dim T^1(C,p_\bullet)=3g-3+n$이므로 원하는 차원을 얻는다. 

셋째 결과를 보이자. Fiber가 smooth인 점들은 open subset을 이루므로 $\mathcal{K}^\circ$은 open이다. $R$을 $(C,p_\bullet)$의 versal base라 하자. $\widehat{\mathcal{O}}$ 위의 family는 local homomorphism $R\rightarrow\widehat{\mathcal{O}}$을 따른 versal family의 pullback이고, 이는 tangent space에서 $T_x\mathcal{K}\rightarrow T^1(C,p_\bullet)$을 유도한다. 이것이 전사이므로 $R$의 regular system of parameters는 $\widehat{\mathcal{O}}$의 regular system of parameters의 일부로 보내진다. 특히 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="bc3s6" }의 smoothing parameter $\t_q$들의 image는 $\widehat{\mathcal{O}}$에서 $0$이 아니다. $\widehat{\mathcal{O}}$ 위의 곡선의 singular locus는 $\widehat{\mathcal{O}}$ 위에서 proper이고 quasi-finite이므로 finite이고, 각 node에서의 local equation $\u\v=\t_q$에 의하여 이는 $\Spec\widehat{\mathcal{O}}/(\t_q)$들의 disjoint union이다. $\widehat{\mathcal{O}}$는 domain이므로 이는 generic point 위에서 비어 있다. $\mathcal{O}_{\mathcal{K},x}\rightarrow\widehat{\mathcal{O}}$는 faithfully flat이므로 $\Spec\widehat{\mathcal{O}}$의 generic point는 $x$를 지나는 $\mathcal{K}$의 irreducible component의 generic point로 가고, 이 점은 $\mathcal{K}^\circ$에 속한다. 따라서 $x$는 $\mathcal{K}^\circ$의 closure에 속한다. 
:::

$n=0$일 때 $\mathcal{K}$는 $H$보다 작은 차원을 갖는다. $x\in\mathcal{K}$에서 $H^1(C,\mathcal{O}_C(1))=0$이므로 [§Hilbert scheme의 국소적 성질, ⁋정리 6](/ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes#thm6){: data-lid="0s1of" }에 의하여 $H$는 $x$에서 smooth이고, $d=N+g$를 대입하면 그 차원은

$$(N+1)d-(N-3)(g-1)=(N+1)^2-1+g+(3g-3)$$

이다. 따라서 $\mathcal{K}$의 codimension은 $g$이고, 이는 degree $d$의 line bundle 가운데 $\omega_C^{\otimes r}$을 고정하는 데 필요한 조건의 개수 $\dim\Pic^0(C)=g$와 같다. 

## Quotient stack으로의 기술

$\mathcal{K}$의 점은 stable curve와 $H^0(C,\omega_C(\Sigma)^{\otimes r})$의 basis를 scalar를 제외하고 고른 것이다. Basis의 선택을 잊으면 moduli stack을 얻는다. 

::: 정리 6
$2g-2+n>0$이고 $r\geq3$이라 하자. $\mathcal{K}$ 위의 universal한 stable curve가 정의하는 morphism $\mathcal{K}\rightarrow\overline{\mathcal{M}}_{g,n}$은 isomorphism

$$[\mathcal{K}/\PGL_{N+1}]\cong\overline{\mathcal{M}}_{g,n}$$

을 유도하고, 이는 $[\mathcal{K}^\circ/\PGL_{N+1}]\cong\mathcal{M}_{g,n}$으로 restrict된다. 특히 $n=0$이면 $\overline{\mathcal{M}}_g\cong[\mathcal{K}/\PGL_{N+1}]$이고 $\mathcal{K}\subseteq H$이다. 
:::
::: 증명
$(\pi:\mathcal{C}\rightarrow T,\sigma_\bullet)\in\overline{\mathcal{M}}_{g,n}(T)$에 대하여 $\mathcal{E}_\mathcal{C}=\pi_\ast\mathcal{L}^{\otimes r}$이라 하고, $T$-isomorphism $\mathbb{P}(\mathcal{E}_\mathcal{C}^\vee)\rightarrow\mathbb{P}^N_T$들의 scheme을 $P_\mathcal{C}$라 하자. $\mathcal{E}_\mathcal{C}$는 rank $N+1$의 vector bundle이므로 $P_\mathcal{C}$는 $\alpha\cdot\iota=\alpha\circ\iota$에 의하여 Zariski-locally trivial한 $\PGL_{N+1}$-torsor이다. [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="lacy5" }의 closed embedding $\mathcal{C}\rightarrow\mathbb{P}(\mathcal{E}_\mathcal{C}^\vee)$에 $\iota$를 합성하면 $\iota(\mathcal{C})\subseteq\mathbb{P}^N_{T'}$과 section $\iota\circ\sigma_i$를 얻는다. $\iota^\ast\mathcal{O}(1)$은 $\mathbb{P}(\mathcal{E}_\mathcal{C}^\vee)$의 $\mathcal{O}(1)$과 $T'$에서 온 line bundle $\mathcal{A}$의 tensor product이고 $W\otimes\mathcal{O}_{T'}\cong\mathcal{E}_\mathcal{C}\otimes\mathcal{A}$이므로 이는 $\mathcal{K}(T')$의 원소이다. 이로부터 $\PGL_{N+1}$-equivariant morphism $\varphi_\mathcal{C}:P_\mathcal{C}\rightarrow\mathcal{K}$를 얻고, $(\mathcal{C},\sigma_\bullet)\mapsto(P_\mathcal{C},\varphi_\mathcal{C})$는 [\[스택\] §대수적 스택, ⁋정의 7](/ko/math/stacks/algebraic_stacks#def7){: data-lid="jevny" }의 quotient stack으로의 morphism $\Phi:\overline{\mathcal{M}}_{g,n}\rightarrow[\mathcal{K}/\PGL_{N+1}]$을 정의한다. 

{% diagram Math/Moduli_of_Curves/Stack_of_Stable_Curves-1.svg width="7.53em" alt="stable curve의 family가 정의하는 torsor와 equivariant morphism" %}

$\Phi$가 fully faithful임을 보이자. $\PGL_{N+1}$-torsor morphism $P_\mathcal{C}\rightarrow P_{\mathcal{C}'}$은 어떤 $T$-isomorphism $\beta:\mathbb{P}(\mathcal{E}_\mathcal{C}^\vee)\rightarrow\mathbb{P}(\mathcal{E}_{\mathcal{C}'}^\vee)$에 대하여 $\iota\mapsto\iota\circ\beta^{-1}$로 유일하게 적힌다. 실제로 $\iota$가 존재하는 cover 위에서 $\beta$는 $\iota$와 그 image로 정해지고, equivariance에 의하여 $\iota$의 선택과 무관하므로 $T$로 내려온다. 이것이 $\varphi_\mathcal{C}$, $\varphi_{\mathcal{C}'}$과 호환된다는 것은 $\beta(\mathcal{C})=\mathcal{C}'$이고 $\beta\circ\sigma_i=\sigma'_i$라는 것이다. $r$과 $3$의 차이를 제외하면 [§Stable curve, ⁋명제 7](/ko/math/moduli_of_curves/stable_curves#prop7){: data-lid="imgof" }의 증명과 같은 논증에 의하여, $\beta\mapsto\beta\vert_\mathcal{C}$는 이러한 $\beta$들과 $(\mathcal{C},\sigma_\bullet)$에서 $(\mathcal{C}',\sigma'_\bullet)$으로의 isomorphism들 사이의 전단사이다. 

$\Phi$는 stack 사이의 fully faithful morphism이므로, essentially surjective임은 local하게 확인하면 충분하다. $[\mathcal{K}/\PGL_{N+1}]$의 대상은 local하게 $u=(Z,\sigma_\bullet)\in\mathcal{K}(T)$에 대하여 trivial torsor $\PGL_{N+1}\times T$와 $\varphi_u(\alpha,t)=\alpha\cdot u(t)$의 짝이다. $\mathcal{K}$의 정의에 의하여 $W\otimes\mathcal{O}_T\cong\mathcal{E}_Z\otimes\mathcal{A}$이고, 이것이 정의하는 $\iota_0:\mathbb{P}(\mathcal{E}_Z^\vee)\cong\mathbb{P}^N_T$는 $\varphi_Z(\iota_0)=u$를 만족한다. 따라서 $\alpha\mapsto\alpha\circ\iota_0$은 isomorphism $(\PGL_{N+1}\times T,\varphi_u)\cong(P_Z,\varphi_Z)$를 준다. 

$\Phi$와 $\mathcal{K}\rightarrow\overline{\mathcal{M}}_{g,n}$의 합성은 같은 isomorphism에 의하여 [\[스택\] §대수적 스택, ⁋명제 8](/ko/math/stacks/algebraic_stacks#prop8){: data-lid="y3jgu" }의 morphism이므로 $\Phi^{-1}$이 주어진 morphism이 유도하는 것이다. $Z$가 smooth인 부분으로 restrict하면 나머지 주장을 얻는다. 
:::

이 presentation은 앞선 글들에서 증명한 isomorphism의 성질을 stack의 성질로 옮겨 준다. 

::: 정리 7
$2g-2+n>0$이면 임의의 표수에서 $\overline{\mathcal{M}}_{g,n}$은 $\mathbb{K}$ 위의 비어 있지 않은 smooth separated finite type Deligne–Mumford stack이고, 모든 점에서 차원이 $3g-3+n$이다. $\mathcal{M}_{g,n}$은 그 open dense substack이다. 
:::
::: 증명
[정리 6](#thm6){: data-lid="65t4u" }과 [\[스택\] §대수적 스택, ⁋정리 10](/ko/math/stacks/algebraic_stacks#thm10){: data-lid="qkia2" }에 의하여 $\overline{\mathcal{M}}_{g,n}$은 algebraic stack이고 $\mathcal{K}\rightarrow\overline{\mathcal{M}}_{g,n}$은 relative dimension이 $(N+1)^2-1$인 smooth atlas이다. $\mathcal{K}$는 finite type이므로 $\overline{\mathcal{M}}_{g,n}$도 finite type이고, [정리 5](#thm5){: data-lid="8poge" }에 의하여 $\overline{\mathcal{M}}_{g,n}$은 차원 $3g-3+n$의 smooth stack이며 $\mathcal{M}_{g,n}$은 open dense이다. [§Stable curve, ⁋명제 11](/ko/math/moduli_of_curves/stable_curves#prop11){: data-lid="giaes" }에 의하여 $2g-2+n>0$이면 stable curve가 존재하므로 이는 비어 있지 않다. 

두 family $(\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)$이 정의하는 $T\rightarrow\overline{\mathcal{M}}_{g,n}\times\overline{\mathcal{M}}_{g,n}$을 따른 diagonal의 base change는 $\operatorname{Isom}_T\bigl((\mathcal{C},\sigma_\bullet),(\mathcal{C}',\sigma'_\bullet)\bigr)$이다. [§Stable reduction 정리, ⁋따름정리 9](/ko/math/moduli_of_curves/stable_reduction#cor9){: data-lid="jbzxw" }에 의하여 이는 $T$ 위에서 finite이고 unramified이므로 diagonal은 proper이고 $\overline{\mathcal{M}}_{g,n}$은 separated이다. 또 모든 geometric point의 stabilizer가 unramified이므로 [\[스택\] §대수적 스택, ⁋정리 10](/ko/math/stacks/algebraic_stacks#thm10){: data-lid="ylshf" }에 의하여 Deligne–Mumford stack이다. 
:::

표수 $p$에서도 stabilizer는 tangent space가 $0$인 group scheme이므로 étale이고, $\overline{\mathcal{M}}_{g,n}$은 $\mathcal{K}$보다 작은 étale atlas를 갖는다. $V\rightarrow\overline{\mathcal{M}}_{g,n}$을 étale atlas라 하고 $v\in V$를 closed point라 하면, $V$ 위의 family는 $v$에서의 곡선 $(C,p_\bullet)$의 임의의 Artin local $\mathbb{K}$-algebra 위의 deformation을 유일하게 pullback으로 준다. 따라서 $\widehat{\mathcal{O}}_{V,v}$는 $(C,p_\bullet)$의 versal base $R$이다. 

## Properness

::: 정리 8
$2g-2+n>0$이면 $\overline{\mathcal{M}}_{g,n}$은 $\mathbb{K}$ 위에서 proper이다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="rf6b6" }에 의하여 $\overline{\mathcal{M}}_{g,n}$은 finite type이고 diagonal이 finite이므로 quasi-separated이다. 따라서 [\[스택\] §고유스택, ⁋정리 2](/ko/math/stacks/proper_stacks#thm2){: data-lid="uk9pg" }를 적용할 수 있다. $A$를 $\mathbb{K}$ 위의 complete discrete valuation ring이라 하고 $K=\Frac(A)$라 하자. $\overline{\mathcal{M}}_{g,n}(K)$의 대상은 $K$ 위의 stable curve이다. $\mathbb{K}$의 표수가 $0$이면 [§Stable reduction 정리, ⁋정리 10](/ko/math/moduli_of_curves/stable_reduction#thm10){: data-lid="3qsdu" }에 의하여, 표수가 양수이면 [§Stable reduction 정리, ⁋정리 11](/ko/math/moduli_of_curves/stable_reduction#thm11){: data-lid="xfynh" }에 의하여 existence가 성립한다. Uniqueness는 [§Stable reduction 정리, ⁋정리 8](/ko/math/moduli_of_curves/stable_reduction#thm8){: data-lid="rzr51" }이다. 
:::

Existence에서 $K$ 위의 곡선은 smooth라는 보장이 없다. 가령 $\overline{\mathcal{M}}_{g,n}\setminus\mathcal{M}_{g,n}$으로 가는 $\Spec K$에서는 generic fiber가 node를 가지며, 이 경우는 [§Stable reduction 정리, ⁋정리 10](/ko/math/moduli_of_curves/stable_reduction#thm10){: data-lid="c6tde" }의 증명에서 generic fiber의 normalization의 component들을 각각 연장한 뒤 붙이는 것으로 처리되었다. 표수가 양수일 때의 properness는 [§Stable reduction 정리, ⁋정리 11](/ko/math/moduli_of_curves/stable_reduction#thm11){: data-lid="7xc5f" }에 의존하고, 이 정리를 우리는 증명 없이 받아들였다. [정리 5](#thm5){: data-lid="ib277" }, [정리 6](#thm6){: data-lid="n4jyj" }과 [정리 7](#thm7){: data-lid="fbrzj" }은 이에 의존하지 않는다. 

## Coarse moduli space

::: 따름정리 9
$\overline{\mathcal{M}}_{g,n}$은 coarse moduli space $\pi:\overline{\mathcal{M}}_{g,n}\rightarrow\overline{M}_{g,n}$을 갖는다. $\overline{M}_{g,n}$은 proper algebraic space이고, $\overline{M}_{g,n}(\mathbb{K})$는 $\mathbb{K}$ 위의 stable curve들의 isomorphism class의 집합이다. $\mathcal{M}_{g,n}$ 또한 separated finite type인 coarse moduli space $M_{g,n}$을 갖는다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="olbau" }에 의하여 두 stack은 separated finite type Deligne–Mumford stack이므로 [\[스택\] §모듈라이 공간, ⁋정리 8](/ko/math/stacks/moduli_spaces#thm8){: data-lid="sgs64" }에 의하여 coarse moduli space를 갖고, $\mathbb{K}$-point에 대한 주장은 그 정의이다. $\overline{M}_{g,n}$이 proper라는 것은 [정리 8](#thm8){: data-lid="dw0op" }과 [\[스택\] §고유스택, ⁋정리 5](/ko/math/stacks/proper_stacks#thm5){: data-lid="lwr9h" }에서 나온다. $\pi$는 underlying space 사이의 homeomorphism이고 coarse moduli space의 구성은 $\overline{M}_{g,n}$의 open subspace로의 restriction과 교환되므로, $M_{g,n}$은 open substack $\mathcal{M}_{g,n}$의 image인 $\overline{M}_{g,n}$의 open subspace이다. 따라서 $M_{g,n}$은 separated finite type이다. 
:::

여기서 얻은 $\overline{M}_{g,n}$은 algebraic space이고, 이것이 scheme이거나 projective라는 것은 위의 논증에서 나오지 않는다. $g=0$이면 stack과 coarse moduli space의 구별이 사라진다. 

::: 따름정리 10
$n\geq3$이면 genus $0$의 stable curve $(C,p_1,\ldots,p_n)$의 automorphism은 identity뿐이다. 따라서 $\overline{\mathcal{M}}_{0,n}$은 차원 $n-3$의 smooth proper algebraic space이고 $\overline{\mathcal{M}}_{0,n}=\overline{M}_{0,n}$이다. 특히 $\overline{M}_{0,n}$은 fine moduli space이다. 
:::
::: 증명
$(C,p_\bullet)$의 dual graph를 $\Gamma$라 하자. $\sum_vg_v+b_1(\Gamma)=0$이므로 $\Gamma$는 모든 $g_v$가 $0$인 tree이다. $\Gamma$에서 edge 하나를 제거하면 두 tree가 되고 leg들의 집합은 둘로 나누어진다. 각 tree에서 vertex가 하나뿐이면 그 vertex에, 둘 이상이면 제거한 edge와 만나지 않는 끝의 vertex에 leg가 둘 이상 붙어 있으므로 두 부분은 모두 비어 있지 않다. 서로 다른 두 edge $e$, $e'$을 제거하면 $\Gamma$는 세 tree로 나누어지고, 가운데 tree도 leg를 포함한다. 실제로 가운데 tree에서 $e$와 $e'$을 잇는 path가 전부라면 그 vertex는 $n_v\geq3$에 의하여 leg를 갖고, path에서 갈라져 나가는 edge가 있으면 그 너머의 tree가 leg를 갖는다. 따라서 서로 다른 edge는 leg들의 서로 다른 분할을 준다. 

$\psi\in\Aut(C,p_\bullet)$은 leg를 모두 고정하므로 $\Gamma$의 모든 edge를 고정하고, 제거한 뒤의 두 부분을 바꾸지 않으므로 edge의 방향도 고정한다. 즉 $\psi$는 각 component를 보존하고 그 위의 special point를 모두 고정한다. 각 component는 $\mathbb{P}^1$이고 special point를 셋 이상 가지므로 $\psi=\id$이다. 이제 나머지 주장은 [정리 7](#thm7){: data-lid="96u43" }, [정리 8](#thm8){: data-lid="xag46" }과 [\[스택\] §고유스택, ⁋따름정리 6](/ko/math/stacks/proper_stacks#cor6){: data-lid="m4ofl" }에서 나온다. 
:::

$g\geq1$에서는 nontrivial automorphism을 갖는 곡선이 있으므로 둘은 서로 다르다. $\overline{\mathcal{M}}_{g,n}$은 smooth이지만 $\overline{M}_{g,n}$은 일반적으로 smooth가 아니며, 그 local ring은 다음과 같다. 

::: 명제 11
$\mathbb{K}$의 표수가 $0$이라 하고, $(C,p_\bullet)$을 stable curve, $G=\Aut(C,p_\bullet)$, $R$을 그 versal base라 하자. $\overline{M}_{g,n}$의 $[C]$에서의 complete local ring은 $R^G$이다. 또 $G$-equivariant isomorphism 

$$R\cong\widehat{\Sym}\bigl(T^1(C,p_\bullet)^\vee\bigr)$$

이 존재한다. 우변은 $T^1(C,p_\bullet)$ 위의 함수들의 power series ring이다. 
:::
::: 증명
[\[스택\] §고유스택, ⁋명제 4](/ko/math/stacks/proper_stacks#prop4){: data-lid="2z9hw" }에 의하여 $[C]$의 étale neighborhood $U\rightarrow\overline{M}_{g,n}$과 smooth affine scheme $V$ 위의 $G$-action이 존재하여 $\overline{\mathcal{M}}_{g,n}\times_{\overline{M}_{g,n}}U\cong[V/G]$이고 $U\cong V/G$이다. $[C]$ 위의 점 $v\in V$의 stabilizer는 $\Aut(C,p_\bullet)$과 isomorphic하므로 $G$ 전체이고, 즉 $v$는 $G$에 의하여 고정된다. $V\rightarrow[V/G]\rightarrow\overline{\mathcal{M}}_{g,n}$은 étale이므로 $\widehat{\mathcal{O}}_{V,v}\cong R$이고, $V/G$의 complete local ring은 $\widehat{\mathcal{O}}_{V,v}^G$이다. 

$\mathfrak{m}\subseteq R$을 maximal ideal이라 하면 $\mathfrak{m}/\mathfrak{m}^2\cong T^1(C,p_\bullet)^\vee$이다. $\#G$가 $\mathbb{K}$에서 가역이므로 각 $R/\mathfrak{m}^k$에서 $\mathfrak{m}/\mathfrak{m}^k\rightarrow\mathfrak{m}/\mathfrak{m}^2$은 $G$-equivariant section을 갖고, $R$이 complete이므로 이들을 compatible하게 택하면 $G$-equivariant linear map $T^1(C,p_\bullet)^\vee\rightarrow\mathfrak{m}$을 얻는다. 이것이 정의하는 $\widehat{\Sym}\bigl(T^1(C,p_\bullet)^\vee\bigr)\rightarrow R$은 cotangent space의 isomorphism을 유도하는 두 regular complete local ring 사이의 homomorphism이므로 isomorphism이다. 
:::

::: 예시 12
$\operatorname{char}\mathbb{K}=0$이라 하고 $\overline{M}_2$의 두 점을 비교하자. 

$C$를 두 $\mathbb{P}^1$의 $0,1,\infty$를 각각 붙인 곡선이라 하자. [§Stable curve, ⁋예시 12](/ko/math/moduli_of_curves/stable_curves#ex12){: data-lid="tii0b" }에 의하여 $\Aut(C)\cong S_3\times\mathbb{Z}/2$이고, $S_3$은 두 $\mathbb{P}^1$에 $\{0,1,\infty\}$를 보존하는 Möbius transformation으로 동시에, $\mathbb{Z}/2$의 generator는 두 $\mathbb{P}^1$을 바꾸는 것으로 act한다. 각 component에서 $H^1(\mathbb{P}^1,\mathcal{O}(2-3))=0$이므로 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 5](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm5){: data-lid="f432w" }에 의하여 $T^1(C)$는 node마다 하나씩 있는 $1$차원 공간 $T_q^1$의 direct sum이다. [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="3w9vd" } 다음에서 보았듯이 $T_q^1$은 두 branch의 tangent line의 tensor product이므로 

$$T^1(C)=\bigoplus_{q\in\{0,1,\infty\}}T_q\mathbb{P}^1\otimes T_q\mathbb{P}^1$$

이다. $q$를 고정하는 $S_3$의 nontrivial element는 나머지 두 점을 바꾸는 involution이고 $T_q\mathbb{P}^1$에 $-1$로 act하므로 $T_q\mathbb{P}^1\otimes T_q\mathbb{P}^1$에는 trivial하게 act한다. 따라서 $0$이 아닌 $v\in T_0\mathbb{P}^1$에 대하여 $v\otimes v$의 $S_3$-orbit은 정확히 세 개의 원소로 이루어지고 $T^1(C)$의 basis이다. $S_3$은 이 basis를 permute하고, 두 $\mathbb{P}^1$의 교환은 tensor factor를 바꾸므로 trivial하게 act한다. $\t_0,\t_1,\t_\infty$를 dual basis라 하고 $e_1,e_2,e_3$을 그 elementary symmetric polynomial들이라 하면 $[C]$에서의 complete local ring은 

$$\mathbb{K}[[\t_0,\t_1,\t_\infty]]^{S_3}=\mathbb{K}[[e_1,e_2,e_3]]$$

이다. 즉 $\#\Aut(C)=12$이지만 $\overline{M}_2$는 $[C]$에서 smooth이다. 

이제 $C'$을 $\y^2=\x(\x^5-1)$이 정의하는 genus $2$의 곡선이라 하자. $\zeta$를 primitive fifth root of unity라 하면 $\gamma:(x,y)\mapsto(\zeta x,\zeta^3y)$는 $C'$의 automorphism이다. [§곡선의 family, ⁋예시 8](/ko/math/moduli_of_curves/families_of_curves#ex8){: data-lid="sasc1" }에 의하여 $T^1(C')^\vee\cong H^0(C',\omega_{C'}^{\otimes2})$은 $x^i(\dd{x}/y)^2$ ($0\leq i\leq2$)을 basis로 갖고, hyperelliptic involution은 여기에 trivial하게 act하며 $\gamma$는 $\zeta^{i+2-6}=\zeta^{i+1}$을 곱하는 것으로 act한다. $C'$의 automorphism은 $\omega_{C'}$이 정의하는 degree $2$의 morphism $C'\rightarrow\mathbb{P}^1$과 호환되므로 branch point들의 집합 $\{0,1,\zeta,\ldots,\zeta^4\}$을 보존하는 Möbius transformation을 유도한다. 이러한 transformation은 $0,1,\zeta$의 image로 정해지고, 이 집합 안에서 가능한 $120$가지의 image를 확인하면 $x\mapsto\zeta^kx$뿐이다. 따라서 $\Aut(C')$은 $\gamma$와 hyperelliptic involution으로 생성되고, $[C']$에서의 complete local ring은 weight가 각각 $1,2,3$인 세 변수에 대한 invariant ring

$$\mathbb{K}[[\s_1,\s_2,\s_3]]^{\mathbb{Z}/5}$$

이다. $\s_1^{k_1}\s_2^{k_2}\s_3^{k_3}$이 invariant인 것은 $k_1+2k_2+3k_3\equiv0\pmod5$인 것과 동치이고, 이러한 monomial 가운데 더 작은 것들의 곱으로 적히지 않는 것은 

$$\s_2\s_3,\quad\s_1^2\s_3,\quad\s_1\s_2^2,\quad\s_1^3\s_2,\quad\s_1\s_3^3,\quad\s_1^5,\quad\s_2^5,\quad\s_3^5$$

의 여덟 개이다. 따라서 이 $3$차원 local ring의 cotangent space는 $8$차원이고, $\overline{M}_2$는 $[C']$에서 singular이다. 
:::

두 점 모두에서 $\overline{\mathcal{M}}_2$는 smooth이다. $\overline{\mathcal{M}}_{g,n}$의 smoothness와 universal family의 존재는 stack에서만 성립하므로, 앞으로 intersection과 divisor의 class는 $\overline{\mathcal{M}}_{g,n}$ 위에서 계산한다. 

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.

