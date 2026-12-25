---
title: "Boundary의 stratification"
description: "Stable curve의 moduli stack을 dual graph에 따라 smooth strata로 나누고, stratum의 codimension이 node의 개수와 같으며 boundary가 normal crossing divisor임을 증명한다. Clutching morphism이 finite unramified임을 보여 strata와 그 closure를 곡선의 moduli의 곱으로 기술하고, normal bundle과 boundary divisor의 class를 계산한다."
excerpt: "Dual graph에 따른 strata와 normal crossing, clutching morphism과 normal bundle"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/boundary_strata
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 12

published: false
---

$\overline{\mathcal{M}}_{g,n}\setminus\mathcal{M}_{g,n}$은 node를 갖는 stable curve들로 이루어지고, 그러한 곡선은 genus가 더 작거나 marked point의 배치가 더 단순한 smooth curve들을 [§Universal curve와 stabilization, ⁋따름정리 10](/ko/math/moduli_of_curves/universal_curves#cor10){: data-lid="9x4co" }의 clutching morphism으로 붙인 것이다. 이번 글에서는 이 분해를 stack의 stratification으로 적고, 각 stratum과 그 closure, 그리고 normal bundle을 더 작은 moduli stack들로부터 계산한다. 

$T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고 $2g-2+n>0$이라 가정한다. 표수에 대한 가정은 필요한 곳에서 따로 적는다. $\overline{\mathcal{M}}_{g,n}$이나 $\mathcal{M}_{g,n}$이 connected라는 것은 사용하지 않는다. 

## Node의 국소적인 모양

$V\rightarrow\overline{\mathcal{M}}_{g,n}$을 étale atlas, $(\pi:\mathcal{C}_V\rightarrow V,\sigma_\bullet)$을 그 위의 family라 하자. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="i67xi" }에 의하여 $V$는 차원 $3g-3+n$의 smooth scheme이고, closed point $v$에서의 complete local ring은 $\mathcal{C}_v$의 versal base이다. $\pi$의 singular locus $\mathcal{Z}_V\subseteq\mathcal{C}_V$는 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="rmrrg" } 앞에서 $\Omega_{\mathcal{C}_V/V}$의 첫째 Fitting ideal로 정의한 closed subscheme이다. 

::: 보조정리 1
$v\in V$를 closed point라 하고 $q_1,\ldots,q_k$를 $\mathcal{C}_v$의 node들이라 하자. $V$를 $v$의 étale neighborhood로 바꾸면 $v$에서의 regular system of parameters의 일부인 $t_1,\ldots,t_k\in\mathcal{O}_V(V)$가 존재하여 다음이 성립한다. 

1. $\mathcal{Z}_V=Z_1\sqcup\cdots\sqcup Z_k$이고, $Z_j$는 $q_j$를 포함하며 $\pi$는 isomorphism $Z_j\cong\{t_j=0\}\subseteq V$를 유도한다. 
2. $q_j$는 $\mathcal{C}_V$가 $xy=t_j$로 주어지는 étale neighborhood를 갖는다. 

특히 $v'\in V$에 대하여 $\mathcal{C}_{v'}$의 node들은 $t_j(v')=0$인 $j$들과 일대일로 대응한다. 
:::
::: 증명
[§Nodal curve와 dualizing sheaf, ⁋보조정리 11](/ko/math/moduli_of_curves/nodal_curves#lem11){: data-lid="lhxdc" }을 각 $q_j$에 적용하고 $V$를 étale neighborhood로 바꾸면, $t_j(v)=0$인 함수 $t_j$와 $\mathcal{C}_V$가 $xy=t_j$로 주어지는 $q_j$의 étale neighborhood를 얻는다. $\mathcal{Z}_V\rightarrow V$는 proper이고 fiber가 유한집합이므로 finite이다. $V$를 $v$의 étale neighborhood로 다시 바꾸면 $\mathcal{Z}_V$는 $v$ 위의 점을 하나씩만 포함하는 open and closed subscheme $Z_1,\ldots,Z_k$의 disjoint union이고, $q_j$의 근방에서 $\mathcal{O}_{\mathcal{Z}_V}=\mathcal{O}_V/(t_j)$이다. 따라서 finite morphism $Z_j\rightarrow\{t_j=0\}$은 $q_j$의 근방에서 isomorphism이고 $V$를 줄이면 전체에서 isomorphism이다. 

$\widehat{\mathcal{O}}_{V,v}$는 $\mathcal{C}_v$의 versal base이므로, [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="v4b5q" }에 의하여 smoothing parameter $\t_{q_1},\ldots,\t_{q_k}$는 regular system of parameters의 일부이고 $q_j$에서의 singular locus는 $\widehat{\mathcal{O}}_{V,v}/(\t_{q_j})$이다. 따라서 $t_j$와 $\t_{q_j}$는 같은 ideal을 생성하고, $t_1,\ldots,t_k$도 regular system of parameters의 일부이다. 
:::

즉 $V$에서 $\mathcal{M}_{g,n}$의 complement는 방정식 $t_1\cdots t_k=0$으로 주어진다. $\overline{\mathcal{M}}_{g,n}$의 closed substack

$$\Delta=\overline{\mathcal{M}}_{g,n}\setminus\mathcal{M}_{g,n}$$

에 이 방정식이 정의하는 구조를 주고 이를 $\overline{\mathcal{M}}_{g,n}$의 *boundary*라 부르자. $t_j$들은 서로 다른 좌표이므로 $\Delta$는 reduced이고, étale local하게 coordinate hyperplane들의 합집합인 effective Cartier divisor이다. 이러한 divisor를 *normal crossing divisor*라 한다. $\Delta$의 local한 component는 곡선의 node마다 하나씩 있으므로, $\Delta$의 irreducible component가 스스로와 만나는 것은 허용된다. 

곡선을 주어진 node에서 normalize하는 것도 node가 section을 이루는 family에서는 한꺼번에 할 수 있고, 이는 clutching의 역과정이다. $\pi:\mathcal{C}\rightarrow T$가 [§Universal curve와 stabilization, ⁋명제 9](/ko/math/moduli_of_curves/universal_curves#prop9){: data-lid="a0xh1" }에서와 같이 flat proper이고 $T$에서 local하게 projective이며 geometric fiber들이 nodal curve라 하고, $\mathcal{Z}$를 그 singular locus라 하자. Fiber가 connected라고는 가정하지 않는다. Section $\tau:T\rightarrow\mathcal{C}$가 $\mathcal{Z}$를 지난다는 것은 $\tau$의 각 점의 étale neighborhood에서 $\mathcal{C}$가 $xy=0$이고 $\tau$가 $x=y=0$이라는 것이다. 실제로 $\mathcal{C}$를 $xy=s$로 적으면 $\mathcal{O}_\mathcal{Z}=\mathcal{O}_T/(s)$이므로 section이 존재하는 것은 $s=0$임을 뜻한다. 

::: 보조정리 2
$\pi:\mathcal{C}\rightarrow T$와 $\tau:T\rightarrow\mathcal{Z}$가 위와 같다 하고, $\mathcal{I}_\tau$를 $\tau(T)$의 ideal sheaf라 하자. 

1. $\nu:\widetilde{\mathcal{C}}=\Spec_\mathcal{C}\sHom(\mathcal{I}_\tau,\mathcal{I}_\tau)\rightarrow\mathcal{C}$는 finite이고 $\mathcal{C}\setminus\tau(T)$ 위에서 isomorphism이다. $\widetilde{\mathcal{C}}\rightarrow T$도 $\pi$에 대한 위의 가정을 모두 만족하고, 각 geometric fiber는 $\mathcal{C}$의 fiber를 $\tau$의 점에서 normalize한 것이다. $\sHom(\mathcal{I}_\tau,\mathcal{I}_\tau)$의 ideal $\mathcal{I}_\tau$가 정의하는 closed subscheme $T_\tau\subseteq\widetilde{\mathcal{C}}$는 $\widetilde{\mathcal{C}}$의 smooth locus에 놓이고 $T$의 étale double cover이다. 이 모든 구성은 base change와 교환된다. 
2. $T_\tau\rightarrow T$의 isomorphism $T_\tau\cong T\sqcup T$를 택하는 것은 서로 만나지 않는 section $\sigma_\bullet,\sigma_\star:T\rightarrow\widetilde{\mathcal{C}}$를 택하는 것과 같고, [§Universal curve와 stabilization, ⁋명제 9](/ko/math/moduli_of_curves/universal_curves#prop9){: data-lid="jxe6f" }에 의하여 $\sigma_\bullet$과 $\sigma_\star$를 붙이면 $\mathcal{C}$와 $\tau$를 다시 얻는다. 거꾸로 $(\widetilde{\mathcal{C}},\sigma_\bullet,\sigma_\star)$를 붙여 얻은 곡선에 첫째 결과의 구성을 적용하면 $(\widetilde{\mathcal{C}},\sigma_\bullet,\sigma_\star)$를 얻는다. 
:::
::: 증명
첫째 결과에서 $\widetilde{\mathcal{C}}$가 $T$ 위에서 proper이고 $T$에서 local하게 projective라는 것은 $\nu$가 finite라는 것에서 나온다. 나머지는 étale local하므로 $\mathcal{O}=\mathcal{O}_T[x,y]/(xy)$와 $I=(x,y)$에 대하여 계산하면 된다. $I=x\mathcal{O}_T[x]\oplus y\mathcal{O}_T[y]$이다. $\mathcal{O}$-linear map $\phi:x\mathcal{O}_T[x]\rightarrow y\mathcal{O}_T[y]$는 $y\phi(xf)=\phi(yxf)=0$을 만족하고 $y$는 $\mathcal{O}_T[y]$의 non-zerodivisor이므로 $\phi=0$이다. 따라서 

$$\End_\mathcal{O}(I)=\mathcal{O}_T[x]\times\mathcal{O}_T[y]\tag{1}$$

이고, $\End_\mathcal{O}(I)/I=\mathcal{O}_T\times\mathcal{O}_T$이다. 이로부터 모든 주장이 나온다. 

둘째 결과를 보이자. 식 (1)에서 $\mathcal{O}$는 $(f_1,f_2)\in\mathcal{O}_T[x]\times\mathcal{O}_T[y]$ 가운데 $f_1(0)=f_2(0)$인 것들이고, 이는 [§Universal curve와 stabilization, ⁋명제 9](/ko/math/moduli_of_curves/universal_curves#prop9){: data-lid="chiet" }의 조건이다. 거꾸로 $\mathcal{C}$가 $\widetilde{\mathcal{C}}$를 붙인 것이라 하고, 같은 명제의 증명의 기호로 $\mathcal{B}'\subseteq\mathcal{B}$와 $I=I_\bullet\cap I_\star$를 생각하자. 두 section은 smooth locus에 놓인 Cartier divisor이므로 이들의 근방에서 $I$는 non-zerodivisor $w\in I$에 대하여 $I=w\mathcal{B}$이다. $\phi\in\End_{\mathcal{B}'}(I)$이면 $f\in I$에 대하여 $w\phi(f)=\phi(wf)=f\phi(w)$이므로 $\phi$는 $\phi(w)/w$를 곱하는 것이고, $\phi(w)\in I=w\mathcal{B}$이므로 $\phi(w)/w\in\mathcal{B}$이다. 따라서 $\End_{\mathcal{B}'}(I)=\mathcal{B}$이고 $\mathcal{B}/I$는 두 section의 disjoint union이다. 
:::

## Dual graph에 따른 strata

::: 정의 3
$\Gamma$를 $n$개의 leg를 갖는 genus $g$의 stable graph라 하자. Dual graph가 $\Gamma$와 isomorphic한 stable curve들에 대응하는 점들의 locus에 reduced structure를 준 $\overline{\mathcal{M}}_{g,n}$의 substack을 $\mathcal{M}_\Gamma$로 적고 이를 $\Gamma$에 대응하는 *stratum*이라 부른다. 
:::

[§Stable curve, ⁋명제 11](/ko/math/moduli_of_curves/stable_curves#prop11){: data-lid="4qv40" }에 의하여 stable graph는 유한 개이고 각각에 대하여 $\mathcal{M}_\Gamma$는 비어 있지 않다. Edge들의 집합 $S\subseteq E(\Gamma)$에 대하여 $\Gamma/S$를 $S$의 edge들을 contract하여 얻는 graph라 하자. $\Gamma/S$의 vertex는 $S$의 edge들만을 남긴 graph의 connected component $\Gamma_w$들이고, 그 genus는 $\sum_{v\in V(\Gamma_w)}g_v+b_1(\Gamma_w)$이다. 

::: 정리 4
$\overline{\mathcal{M}}_{g,n}$은 locally closed substack $\mathcal{M}_\Gamma$들의 disjoint union이고 다음이 성립한다. 

1. $\mathcal{M}_\Gamma$는 smooth이고 모든 점에서 codimension이 $\#E(\Gamma)$이다. 
2. $\mathcal{M}_\Gamma$의 closure는 어떤 $S\subseteq E(\Gamma')$에 대하여 $\Gamma'/S\cong\Gamma$인 $\Gamma'$들의 $\mathcal{M}_{\Gamma'}$의 합집합이다. 
3. 정수 $k\geq0$에 대하여 node를 $k$개 이상 갖는 곡선들의 locus는 closed이고, 비어 있지 않으면 codimension이 $k$이다. 
:::
::: 증명
$v\in V$에서 dual graph가 $\Gamma$라 하고 $V$를 [보조정리 1](#lem1){: data-lid="nnjy2" }에서와 같이 택하자. 그럼 $E(\Gamma)=\{1,\ldots,k\}$로 볼 수 있다. $J\subseteq\{1,\ldots,k\}$에 대하여 $V_J=\{t_j=0\mid j\in J\}$라 하자. $V$를 줄이면 $V_J$들은 모두 smooth connected이고 codimension이 $\#J$이다. $V_J$에서 $j\notin J$인 모든 $t_j$가 $0$이 아닌 점들의 집합을 $V_J^\circ$이라 하고, $v'\in V_J^\circ$에서 dual graph가 $\Gamma/(E(\Gamma)\setminus J)$임을 보이자. $J$의 node들은 $V_J$ 위에서 서로 만나지 않는 section $Z_j\vert_{V_J}$를 이루고, 그 étale neighborhood에서 $\mathcal{C}_{V_J}$는 $xy=0$이다. $V_J$를 $v$의 étale neighborhood로 바꾸어 각 $j\in J$에서 두 branch의 순서를 정하고, [보조정리 2](#lem2){: data-lid="o34f9" }에 의하여 $J$의 node들을 normalize하면 smooth locus에 $2\#J+n$개의 서로 만나지 않는 section을 갖는 nodal curve의 family $\widetilde{\mathcal{C}}\rightarrow V_J$를 얻는다. $h^0(\mathcal{O})$는 reduced fiber를 갖는 flat proper family에서 geometric fiber의 connected component의 개수이고 locally constant이므로, $V_J$를 étale neighborhood로 바꾸면 $\widetilde{\mathcal{C}}$는 connected fiber를 갖는 family $\widetilde{\mathcal{C}}_w$들의 disjoint union이다. $v$에서 $\widetilde{\mathcal{C}}_w$는 $\Gamma$에서 $J$의 edge들을 끊은 graph의 connected component $\Gamma_w$에 대응하고, 그 genus는 $\sum_{u\in V(\Gamma_w)}g_u+b_1(\Gamma_w)$이다. $v'$에서 $\widetilde{\mathcal{C}}_w$의 fiber는 node를 갖지 않는 connected curve이므로 genus가 같은 smooth curve이다. Section들은 $V_J$ 전체에서 정의되어 있으므로 half-edge와 leg가 어느 $w$에 붙어 있는지도 바뀌지 않는다. 따라서 $v'$에서의 dual graph는 $\Gamma/(E(\Gamma)\setminus J)$이다. 

$\Gamma/S\cong\Gamma$이면 edge의 개수를 비교하여 $S=\emptyset$이므로 $V$에서 $\mathcal{M}_\Gamma$는 closed subscheme $V_{\{1,\ldots,k\}}$이다. 이로부터 $\mathcal{M}_\Gamma$가 locally closed substack이고 첫째 결과가 성립함을 얻는다. $\Gamma'$을 $v$에서의 dual graph라 하고 같은 논증을 적용하면 $v$가 $\mathcal{M}_\Gamma$의 closure에 속하는 것은 어떤 $J$에 대하여 $V_J^\circ\subseteq\mathcal{M}_\Gamma$인 것, 즉 $\Gamma'/S\cong\Gamma$인 $S$가 존재하는 것과 동치이다. 실제로 $v$는 모든 $V_J^\circ$의 closure에 속한다. 셋째 결과의 locus는 $V$에서 $\#J=k$인 $V_J$들의 합집합이다. 
:::

[§Stable curve, ⁋명제 11](/ko/math/moduli_of_curves/stable_curves#prop11){: data-lid="n8i6a" }에 의하여 $\#E(\Gamma)\leq3g-3+n$이고 등호는 모든 vertex가 $g_v=0$, $n_v=3$일 때에만 성립한다. 따라서 $0$차원 stratum들은 이러한 graph에 대응하고 각각 한 점만을 갖는다. $g=2$이면 일곱 개의 stratum이 있고, [§Stable curve, ⁋예시 12](/ko/math/moduli_of_curves/stable_curves#ex12){: data-lid="yhzp2" }의 그림에서 $\Gamma_1$의 codimension은 $0$, $\Gamma_2,\Gamma_3$은 $1$, $\Gamma_4,\Gamma_5$는 $2$, $\Gamma_6,\Gamma_7$은 $3$이며, arrow를 거꾸로 따라가면 각 stratum의 closure에 속하는 strata를 얻는다. 

## Clutching morphism의 image

$\mathcal{M}_\Gamma$의 곡선은 $\Gamma$의 vertex마다 smooth curve를 하나씩 놓아 붙인 것이다. 이를 family에서 말하기 위하여 우선 node 하나를 universal하게 normalize하자. $\mathcal{Z}_{g,n}\subseteq\overline{\mathcal{C}}_{g,n}$을 universal curve의 singular locus라 하고, $\widetilde{\mathcal{Z}}_{g,n}\rightarrow\mathcal{Z}_{g,n}$을 $\mathcal{Z}_{g,n}$ 위의 tautological section에 [보조정리 2](#lem2){: data-lid="evy3k" }를 적용하여 얻는 étale double cover라 하자. $\mathcal{Z}_{g,n}$의 점은 stable curve와 그 node 하나이고, $\widetilde{\mathcal{Z}}_{g,n}$의 점은 여기에 두 branch의 순서를 더한 것이다. 

::: 정리 5
임의의 표수에서 다음이 성립한다. 

1. $\mathcal{Z}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$은 representable이고 finite unramified이며, $\mathcal{Z}_{g,n}$은 차원 $3g-4+n$의 smooth stack이다. 
2. Clutching morphism들은 $\overline{\mathcal{M}}_{g,n}$ 위의 isomorphism 
    
    $$\overline{\mathcal{M}}_{g-1,\{1,\ldots,n\}\cup\{\bullet,\star\}}\sqcup\bigsqcup_{(h,S)}\overline{\mathcal{M}}_{h,S\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g-h,S^c\cup\{\star\}}\cong\widetilde{\mathcal{Z}}_{g,n}$$
    
    을 정의한다. 여기서 $(h,S)$는 $0\leq h\leq g$, $S\subseteq\{1,\ldots,n\}$이고 두 factor가 모두 정의되는 순서쌍들이고, 첫 항은 $g\geq1$일 때에만 나타난다. 

특히 모든 clutching morphism은 representable이고 finite unramified이다. 
:::
::: 증명
$\overline{\mathcal{C}}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$이 representable이고 proper이므로 $\mathcal{Z}_{g,n}\rightarrow\overline{\mathcal{M}}_{g,n}$도 그러하고, fiber는 node들의 유한집합이므로 finite이다. [보조정리 1](#lem1){: data-lid="ssxgk" }에 의하여 이는 étale local하게 closed embedding $\{t_j=0\}\rightarrow V$들의 disjoint union이므로 unramified이고, $\mathcal{Z}_{g,n}$은 smooth이고 차원이 $\overline{\mathcal{M}}_{g,n}$보다 $1$ 작다. 

둘째 결과를 보이자. $\widetilde{\mathcal{Z}}_{g,n}$의 $T$-point는 stable curve의 family $(\mathcal{C},\sigma_1,\ldots,\sigma_n)$과 section $\tau:T\rightarrow\mathcal{Z}$, 그리고 $T_\tau\cong T\sqcup T$의 선택이다. [보조정리 2](#lem2){: data-lid="jj2rg" }에 의하여 이는 section $\sigma_1,\ldots,\sigma_n,\sigma_\bullet,\sigma_\star$를 갖는 family $\widetilde{\mathcal{C}}\rightarrow T$로서 $\sigma_\bullet$과 $\sigma_\star$를 붙인 곡선이 stable인 것과 같다. 각 component의 special point의 개수는 붙이는 것으로 바뀌지 않으므로 이는 $\widetilde{\mathcal{C}}$의 모든 component가 $\ell_v>0$을 만족한다는 조건이다. Geometric fiber의 connected component의 개수는 $T$에서 locally constant이다. 이것이 $1$인 곳에서 $\widetilde{\mathcal{C}}$는 genus $g-1$의 stable curve의 family이다. 그렇지 않은 곳에서는, 붙인 곡선이 connected이므로 각 geometric fiber는 $\sigma_\bullet$을 포함하는 connected component와 $\sigma_\star$를 포함하는 connected component로 이루어진다. $\sigma_\bullet$의 fiber를 포함하는 connected component들의 합집합은 $\widetilde{\mathcal{C}}$의 open and closed subscheme이므로, $\widetilde{\mathcal{C}}$는 두 stable curve의 family의 disjoint union이고 그 genus와 marked point의 집합은 locally constant이다. 이로부터 isomorphism을 얻고, [보조정리 2](#lem2){: data-lid="ia3qa" }에 의하여 $\overline{\mathcal{M}}_{g,n}$으로의 morphism은 clutching morphism이다. $\widetilde{\mathcal{Z}}_{g,n}\rightarrow\mathcal{Z}_{g,n}$은 finite étale이므로 마지막 주장은 첫째 결과에서 나온다. 
:::

Stable graph $\Gamma$에 대하여 

$$\overline{\mathcal{M}}_\Gamma=\prod_{v\in V(\Gamma)}\overline{\mathcal{M}}_{g_v,n_v}$$

라 하자. $v$ 위의 marked point들은 $v$에 붙은 half-edge와 leg로 번호를 붙인다. $E(\Gamma)$의 edge마다 두 half-edge에 해당하는 점들을 붙이는 것은 morphism $\xi_\Gamma:\overline{\mathcal{M}}_\Gamma\rightarrow\overline{\mathcal{M}}_{g,n}$을 정의하고, $\Aut(\Gamma)$는 half-edge와 vertex를 permute하여 $\overline{\mathcal{M}}_\Gamma$에 act하며 $\xi_\Gamma$는 이 action에 대하여 invariant이다. 

::: 정리 6
$\Gamma$를 $n$개의 leg를 갖는 genus $g$의 stable graph라 하자. 임의의 표수에서 다음이 성립한다. 

1. $\xi_\Gamma$는 representable이고 finite unramified이며, 그 image는 $\mathcal{M}_\Gamma$의 closure이다. 
2. $\xi_\Gamma$의 $\prod_v\mathcal{M}_{g_v,n_v}$로의 restriction은 $\mathcal{M}_\Gamma$ 위의 $\Aut(\Gamma)$-torsor이다. 즉 $\mathcal{M}_\Gamma\cong\bigl[\prod_v\mathcal{M}_{g_v,n_v}/\Aut(\Gamma)\bigr]$이다. 

특히 $\xi_\Gamma:\overline{\mathcal{M}}_\Gamma\rightarrow\overline{\mathcal{M}_\Gamma}$의 degree는 $\#\Aut(\Gamma)$이다. 
:::
::: 증명
$\Gamma$의 edge $e$에 대하여, $e$에 해당하는 두 점만을 붙이는 것은 morphism $\overline{\mathcal{M}}_\Gamma\rightarrow\overline{\mathcal{M}}_{\Gamma/\{e\}}$를 정의한다. 이는 clutching morphism과 나머지 factor의 identity의 곱이므로 [정리 5](#thm5){: data-lid="3us0o" }에 의하여 representable이고 finite unramified이다. $\xi_\Gamma$는 이 morphism과 $\xi_{\Gamma/\{e\}}$의 합성이므로, edge의 개수에 대한 귀납법에 의하여 $\xi_\Gamma$도 그러하다. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="z29nh" }에 의하여 $\prod_v\mathcal{M}_{g_v,n_v}$는 $\overline{\mathcal{M}}_\Gamma$에서 dense이고 그 image는 $\mathcal{M}_\Gamma$이다. $\xi_\Gamma$의 image는 closed이므로 $\mathcal{M}_\Gamma$의 closure이다. 

둘째 결과를 보이자. $T\rightarrow\mathcal{M}_\Gamma$에 대응하는 family를 $\mathcal{C}$라 하자. [정리 4](#thm4){: data-lid="mjypu" }의 증명에 의하여 $\mathcal{M}_\Gamma$는 $V$에서 모든 $t_j$가 $0$인 subscheme이므로 $\mathcal{C}$의 singular locus는 $T$ 위에서 finite étale이다. 따라서 $T$의 étale cover 위에서 node들은 section을 이루고 두 branch의 순서를 정할 수 있으며, 이들을 모두 normalize한 곡선은 connected smooth curve의 family들의 disjoint union이다. 이 때 dual graph는 constant이므로, 그것과 $\Gamma$ 사이의 isomorphism들은 $T$ 위의 $\Aut(\Gamma)$-torsor $Q$를 이룬다. $T$ 위에서 $Q$의 section을 고르는 것은 node들을 normalize하여 얻는 smooth curve의 family들을 $V(\Gamma)$로, 그 위의 section들을 half-edge와 leg로 번호 붙이는 것이므로, [보조정리 2](#lem2){: data-lid="umx0s" }에 의하여 이는 $T\rightarrow\mathcal{M}_\Gamma$의 $\prod_v\mathcal{M}_{g_v,n_v}$로의 lift를 고르는 것과 같다. 거꾸로 $\prod_v\mathcal{M}_{g_v,n_v}$의 $T$-point를 붙인 곡선은 $\#E(\Gamma)$개의 section을 singular locus에 가지므로 모든 $t_j$는 $T$에서 $0$이고, $T\rightarrow\overline{\mathcal{M}}_{g,n}$은 $\mathcal{M}_\Gamma$를 지난다. 
:::

$[\overline{\mathcal{M}}_\Gamma/\Aut(\Gamma)]\rightarrow\overline{\mathcal{M}_\Gamma}$는 finite이고 dense open substack 위에서 isomorphism이며 source가 smooth이므로 이는 $\mathcal{M}_\Gamma$의 closure의 normalization이다. $\#E(\Gamma)=1$이면 이는 $\mathcal{Z}_{g,n}$의 open and closed substack이고, [정리 5](#thm5){: data-lid="bcgca" }를 모두 모으면 $\mathcal{Z}_{g,n}\rightarrow\Delta$는 $\Delta$의 normalization이다. 

::: 예시 7
$g=n=1$이면 $\overline{\mathcal{M}}_{1,1}$의 boundary는 genus $0$의 vertex에 loop와 leg가 하나씩 붙은 graph $\Gamma$에 대응하는 stratum뿐이다. $\overline{\mathcal{M}}_\Gamma=\overline{\mathcal{M}}_{0,3}$은 한 점이고 $\Aut(\Gamma)\cong\mathbb{Z}/2$는 loop의 두 half-edge를 바꾸므로 

$$\Delta\cong[\Spec\mathbb{K}/(\mathbb{Z}/2)]$$

이다. 따라서 $\deg[\Delta]=1/2$이다. 이 점의 곡선은 $\mathbb{P}^1$의 $0$과 $\infty$를 붙이고 $1$을 marked point로 갖는 것이고, nontrivial automorphism은 $z\mapsto1/z$이다. 

$g=2$이고 $n=0$일 때 $\Gamma_6$과 $\Gamma_7$에 대응하는 두 $0$차원 stratum은 각각 $[\Spec\mathbb{K}/\Aut(\Gamma_6)]$와 $[\Spec\mathbb{K}/\Aut(\Gamma_7)]$이므로 그 degree는 $1/12$와 $1/8$이다. 
:::

## Boundary divisor

Edge를 하나만 갖는 stable graph는 두 종류이다. Genus $g-1$의 vertex에 loop가 하나 붙은 것과, 두 vertex를 잇는 edge 하나로 이루어진 것이다. 뒤의 것은 한 vertex의 genus $i$와 그 vertex에 붙은 leg들의 집합 $S$로 정해지고, $(i,S)$와 $(g-i,S^c)$는 같은 graph를 준다. 

::: 정의 8
$\Delta_0\subseteq\overline{\mathcal{M}}_{g,n}$을 loop를 갖는 graph에 대응하는 stratum의 closure, $\Delta_{i,S}$를 $(i,S)$에 대응하는 stratum의 closure라 하고 reduced structure를 준다. $n=0$이면 $\Delta_{i,\emptyset}$을 $\Delta_i$로 적고 $1\leq i\leq\lfloor g/2\rfloor$로 제한한다. 이들의 class를 $\delta_0=[\Delta_0]$, $\delta_{i,S}=[\Delta_{i,S}]$, $\delta_i=[\Delta_i]$로 적고 $\delta=[\Delta]$라 한다. 
:::

$\Delta_0$의 일반적인 곡선은 irreducible이므로 이를 $\Delta_\mathrm{irr}$로도 적는다. [정리 4](#thm4){: data-lid="fizcp" }에 의하여 $\Delta$는 이들의 합이고, 서로 다른 graph에 대응하는 divisor들은 공통의 component를 갖지 않으므로 

$$\delta=\delta_0+\sum_{\{(i,S),(g-i,S^c)\}}\delta_{i,S}\tag{2}$$

이다. $n=0$이면 $\delta=\delta_0+\delta_1+\cdots+\delta_{\lfloor g/2\rfloor}$이다. $\overline{\mathcal{M}}_{g,n}$은 smooth이므로 각 divisor는 Cartier이고, 이 class들은 line bundle의 class로 볼 수 있다. [정리 6](#thm6){: data-lid="zxsaj" }에 의하여 clutching morphism의 pushforward는 

$$\xi_\ast[\overline{\mathcal{M}}_{g-1,n+2}]=2\delta_0,\qquad\xi_\ast[\overline{\mathcal{M}}_{i,S\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g-i,S^c\cup\{\star\}}]=\begin{cases}2\delta_{i,S}&(g=2i\text{ and }n=0)\\\delta_{i,S}&\text{otherwise}\end{cases}\tag{3}$$

이다. 실제로 loop의 두 half-edge를 바꾸는 automorphism이 항상 있고, 두 vertex를 바꾸는 automorphism은 두 vertex의 genus가 같고 leg가 없을 때에만 존재한다. 

곡선 $C$에 대응하는 점의 근방에서 $\Delta_0$은 $C$를 disconnect하지 않는 node들의 $t_j$의 곱으로, $\Delta_{i,S}$는 $C$를 type $(i,S)$로 나누는 node들의 $t_j$의 곱으로 정의된다. 따라서 같은 type의 node가 둘 이상이면 divisor는 그 점에서 스스로와 만난다. 

::: 명제 9
$\Delta_{i,S}$가 smooth가 아닌 것은, 필요하면 $(i,S)$와 $(g-i,S^c)$를 바꾸어 

$$S=\emptyset,\qquad i\geq1,\qquad g\geq2i,\qquad(g-2i,n)\neq(0,0)$$

이도록 할 수 있는 것과 동치이다. 특히 $g=0$이면 모든 boundary divisor가 smooth이다. $g\geq1$일 때 $\Delta_0$이 smooth인 것은 $(g,n)=(1,1)$인 것과 동치이다. 
:::
::: 증명
$\Delta_{i,S}$가 smooth가 아닌 것은 type이 같은 두 node $q,q'$을 갖는 곡선이 존재하는 것과 동치이다. 이들은 $C$를 disconnect하므로 두 node를 끊으면 $C$는 차례로 $X$, $M$, $X'$의 세 부분으로 나누어지고, $M$은 $q$와 $q'$에서 각각 $X$, $X'$과 만난다. $q$는 $C$를 $X$와 $M\cup X'$으로, $q'$은 $X\cup M$과 $X'$으로 나눈다. 만일 $X$와 $X\cup M$의 genus와 leg의 집합이 같다면 $M$의 genus는 $0$이고 $M$은 leg를 갖지 않는다. 그럼 $q,q'$을 marked point로 보았을 때 $M$의 component들에 대한 $\ell_v$의 합은 $2\cdot0-2+2=0$이 되어 stability에 어긋난다. 따라서 type이 같으면 $X$와 $X'$의 genus와 leg의 집합이 같고, 이들의 leg의 집합은 disjoint이므로 $\emptyset$이다. $X$의 genus를 $i$라 하면 stability에 의하여 $i\geq1$이고, $M$의 genus는 $g-2i\geq0$이며 $M$은 $n$개의 leg와 $q,q'$을 가지므로 $2(g-2i)-2+n+2>0$이다. 즉 $(g-2i,n)\neq(0,0)$이다. 거꾸로 이 조건이 성립하면 세 vertex의 genus가 $i,g-2i,i$이고 가운데 vertex에 모든 leg가 붙은 graph는 stable이고, 이에 대응하는 곡선은 type이 $(i,\emptyset)$인 node를 둘 갖는다. 

마지막 주장을 보이자. $g\geq2$이면 genus $g-2$의 vertex에 loop가 둘 붙은 graph, $g=1$이고 $n\geq2$이면 genus $0$의 두 vertex를 두 edge로 잇고 각 vertex에 leg를 하나 이상 붙인 graph가 stable이다. 어느 경우에나 두 node는 모두 곡선을 disconnect하지 않으므로 $\Delta_0$은 smooth가 아니다. $(g,n)=(1,1)$이면 stable graph의 edge는 많아야 하나이므로 $\Delta_0$은 smooth이다. 
:::

가령 $g=3$, $n=0$이면 $\Delta_1$은 양 끝에 genus $1$의 component를 갖는 곡선에서 스스로와 만난다. 다음 그림은 이 점의 근방을 $t_1,t_2$의 좌표로 나타낸 것이고, 각 부분에 그 곡선의 dual graph를 적었다. 두 축은 모두 $\Delta_1$에 속한다. 

{% diagram Math/Moduli_of_Curves/Boundary_Strata-1.svg width="21.54em" alt="genus 3인 곡선의 moduli에서 스스로와 만나는 boundary divisor의 국소적인 모양" %}

## Normal bundle

$\xi_\Gamma$는 smooth stack 사이의 unramified morphism이므로 $\mathcal{T}_{\overline{\mathcal{M}}_\Gamma}\rightarrow\xi_\Gamma^\ast\mathcal{T}_{\overline{\mathcal{M}}_{g,n}}$은 각 점에서 단사이고, 그 cokernel을 $\xi_\Gamma$의 normal bundle $\mathcal{N}_{\xi_\Gamma}$라 하자. Half-edge $h$에 대하여 $L_h=\sigma_h^\ast\omega$를 $\overline{\mathcal{M}}_\Gamma$ 위의 $h$에 해당하는 점에서의 cotangent line bundle이라 하고, edge $e$의 두 half-edge를 $\bullet_e,\star_e$로 적자. 

::: 명제 10
임의의 표수에서 다음이 성립한다. 

1. Canonical isomorphism 
    
    $$\mathcal{N}_{\xi_\Gamma}\cong\bigoplus_{e\in E(\Gamma)}L_{\bullet_e}^\vee\otimes L_{\star_e}^\vee$$
    
    이 존재한다. 즉 edge $e$에 해당하는 normal direction은 두 branch의 tangent line의 tensor product이다. 
2. $\xi:\overline{\mathcal{M}}_\Gamma\rightarrow\overline{\mathcal{M}}_{g,n}$을 edge가 하나인 graph의 clutching morphism이라 하고, $\partial\overline{\mathcal{M}}_\Gamma$를 $\overline{\mathcal{M}}_\Gamma$에서 어떤 factor의 곡선이 node를 갖는 점들의 divisor라 하면
    
    $$\xi^\ast\mathcal{O}(\Delta)\cong L_\bullet^\vee\otimes L_\star^\vee\otimes\mathcal{O}(\partial\overline{\mathcal{M}}_\Gamma)$$
    
    이다. 
:::
::: 증명
$\#E(\Gamma)=1$이라 하자. [정리 5](#thm5){: data-lid="2gzn6" }에 의하여 $\overline{\mathcal{M}}_\Gamma$는 $\widetilde{\mathcal{Z}}_{g,n}$의 open and closed substack이므로, [보조정리 1](#lem1){: data-lid="v3ea0" }에 의하여 $\xi$는 étale local하게 closed embedding $\{t=0\}\rightarrow V$이고 conormal bundle은 $(t)/(t^2)$이다. $\{t=0\}$ 위에서 node를 $xy=0$으로 적고 $\bullet$을 $y=0$인 branch, $\star$를 $x=0$인 branch라 하면 $L_\bullet$과 $L_\star$는 각각 $x$와 $y$의 class로 생성된다. 이제 

$$L_\bullet\otimes L_\star\rightarrow(t)/(t^2);\qquad[x]\otimes[y]\mapsto[t]\tag{4}$$

가 좌표의 선택과 무관함을 보이면 된다. $x',y',t'$을 $x'y'=t'$이고 같은 branch의 순서를 주는 또 다른 선택이라 하자. Node에서의 complete local ring $\widehat{\mathcal{O}}_{V,v}[[x,y]]/(xy-t)$에서 생각하면 $t'$은 $t$와 같은 ideal을 생성하므로 unit $u\in\widehat{\mathcal{O}}_{V,v}$에 대하여 $t'=ut$이다. $x'$은 $t=0$ 위에서 $x=0$인 branch에서 $0$이므로 $x'\in(x,t)=(x)$이고, 마찬가지로 $y'\in(y)$이다. $x'=\alpha x$, $y'=\beta y$라 하면 $ut=t'=\alpha\beta t$이다. $t$는 non-zerodivisor이므로 $u=\alpha\beta$이고, $x=y=0$으로 restrict하면 $\{t=0\}$ 위에서 $u=\alpha_0\beta_0$이다. 여기서 $\alpha_0,\beta_0$은 $\alpha,\beta$의 restriction이고 $[x']=\alpha_0[x]$, $[y']=\beta_0[y]$이므로 식 (4)는 두 선택에 대하여 같은 morphism이다. 따라서 식 (4)는 $\overline{\mathcal{M}}_\Gamma$ 전체에서 정의되는 isomorphism이고, dual을 취하면 원하는 식을 얻는다. 

일반적인 $\Gamma$에 대하여 $\xi_\Gamma$는 étale local하게 $\{t_e=0\mid e\in E(\Gamma)\}\rightarrow V$이고 conormal bundle은 $t_e$들의 class로 생성되는 line bundle들의 direct sum이다. 각각에 위의 논증을 적용하면 첫째 결과를 얻는다. 둘째 결과의 경우, étale local하게 $\Delta$의 방정식은 $t_1\cdots t_k$이고 $\xi$는 $\{t_1=0\}$의 embedding이다. $\mathcal{O}(-\Delta)$의 generator $t_1\cdots t_k$의 $\{t_1=0\}$으로의 restriction은 $(t_1)/(t_1^2)$의 generator $[t_1]$과 $\partial\overline{\mathcal{M}}_\Gamma$의 방정식 $t_2\cdots t_k$의 곱이다. 
:::

$\bullet$과 $\star$를 바꾸어도 식 (4)는 바뀌지 않으므로 이 isomorphism은 $\mathcal{Z}_{g,n}$ 위에서 정의된다. 각 점에서 이는 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="l99z0" } 다음에서 얻은 $T_p^1\cong T_{p'}\widetilde{C}\otimes T_{p''}\widetilde{C}$이다. 둘째 결과에서 $c_1(L_\bullet)=\psi_\bullet$, $c_1(L_\star)=\psi_\star$로 적으면 $\xi^\ast\delta=-\psi_\bullet-\psi_\star+[\partial\overline{\mathcal{M}}_\Gamma]$이다. $\Delta$의 component 각각의 pullback을 구하려면 $\partial\overline{\mathcal{M}}_\Gamma$의 각 component에서 $t_2,\ldots,t_k$에 해당하는 node가 붙인 뒤의 곡선에서 갖는 type을 구별하면 된다. 

::: 예시 11
Genus $2$에서 $\Delta_0$과 $\Delta_1$의 clutching morphism은 $\xi_0:\overline{\mathcal{M}}_{1,2}\rightarrow\overline{\mathcal{M}}_2$와 $\xi_1:\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}\rightarrow\overline{\mathcal{M}}_2$이다. $\overline{\mathcal{M}}_{1,1}$의 boundary를 $\Delta^{(1)}$이라 하면, $\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}$의 boundary의 점에서 새로 생기는 node는 한 factor의 loop이므로 $\Delta_0$에 속한다. 따라서 

$$\xi_1^\ast\delta_1=-\pr_1^\ast\psi_1-\pr_2^\ast\psi_1,\qquad\xi_1^\ast\delta_0=\pr_1^\ast[\Delta^{(1)}]+\pr_2^\ast[\Delta^{(1)}]$$

이다. $\overline{\mathcal{M}}_{1,2}$의 boundary는 loop에 대응하는 $\Delta_0^{(2)}$와, 두 marked point가 genus $0$의 component에 놓인 곡선들의 divisor $D_{1,2}$로 이루어진다. $D_{1,2}$의 일반적인 곡선에서 두 marked point를 붙이면 genus $0$의 component는 loop를 얻고 나머지 genus $1$의 component와는 곡선을 disconnect하는 node에서 만난다. 따라서 

$$\xi_0^\ast\delta_1=[D_{1,2}],\qquad\xi_0^\ast\delta_0=-\psi_1-\psi_2+[\Delta_0^{(2)}]$$

이다. 
:::

## Coarse moduli space의 boundary

$\overline{\Delta}_i\subseteq\overline{M}_g$를 $\Delta_i$의 image에 reduced structure를 준 것이라 하고 $\pi:\overline{\mathcal{M}}_g\rightarrow\overline{M}_g$를 coarse moduli space라 하자. 표수가 $0$이면 [\[스택\] §고유스택, ⁋명제 4](/ko/math/stacks/proper_stacks#prop4){: data-lid="d24vg" }에 의하여 $\overline{M}_g$는 étale local하게 smooth scheme $V$의 finite group $G$에 의한 quotient이므로 normal이고, divisor의 적당한 배수는 Cartier이다. 따라서 $\overline{\Delta}_i$의 pullback이 rational coefficient를 갖는 class로 정의되고, 그 multiplicity는 $V\rightarrow V/G$의 generic point에서의 ramification index이다. 

::: 명제 12
$\operatorname{char}\mathbb{K}=0$이고 $g\geq2$라 하자. 그럼 

$$\pi^\ast[\overline{\Delta}_1]=2\delta_1,\qquad\pi^\ast[\overline{\Delta}_i]=\delta_i\quad(i\neq1)$$

이다. 여기서 $i\neq1$은 $i=0$과 $2\leq i\leq\lfloor g/2\rfloor$를 뜻한다. 
:::
::: 증명
$\Delta_i$의 일반적인 점에 대응하는 곡선 $C$는 node $q$를 하나만 갖는다. $G=\Aut(C)$라 하고 $C$의 versal base $R$을 [§Stable curve의 stack, ⁋명제 11](/ko/math/moduli_of_curves/stack_of_stable_curves#prop11){: data-lid="pnm7e" }에서와 같이 $T^1(C)$의 좌표들의 power series ring으로 적자. $\Delta_i$의 tangent space는 $q$를 유지하는 first-order deformation들의 공간 $D\subseteq T^1(C)$이고 $T^1(C)/D=T_q^1$이다. $G_D$를 $D$에 trivial하게 act하는 $G$의 원소들의 subgroup이라 하면, 구하는 ramification index는 $G_D$가 $1$차원 공간 $T_q^1\cong T_\bullet\otimes T_\star$에 act하는 image의 order이다. $D$는 $C$를 $q$에서 normalize한 pointed curve의 $T^1$이다. 

다음의 사실을 사용한다. $(C',p)$가 smooth pointed curve이고 $\alpha$가 $p$를 고정하는 유한한 order의 automorphism으로서 $T_pC'$에 trivial하게 act하면 $\alpha=\id$이다. 실제로 표수가 $0$이므로 $p$에서의 complete local ring은 $\alpha$가 cotangent space에 act하는 방식으로 정해지는 좌표를 갖고, 따라서 $\alpha$는 $p$의 근방에서 identity이다. 또 $H^0(C',\mathcal{T}_{C'})=0$이면 $T^1(C',p)\rightarrow T^1(C')$의 kernel은 $p$를 움직이는 방향들의 공간 $T_pC'$이다. 

$i\geq1$이라 하고 $C$를 genus $i$의 $(C_1,p_1)$과 genus $g-i$의 $(C_2,p_2)$를 붙인 것이라 하면 $D=T^1(C_1,p_1)\oplus T^1(C_2,p_2)$이고 두 항은 모두 $0$이 아니다. $\alpha\in G_D$는 두 항을 바꾸지 않으므로 $C_1$과 $C_2$를 각각 보존한다. $C_j$의 genus가 $2$ 이상이면 $\alpha\vert_{C_j}$는 $T_{p_j}C_j\subseteq T^1(C_j,p_j)$에 trivial하게 act하므로 위의 사실에 의하여 identity이다. 따라서 $i\geq2$이면 $G_D$는 trivial이고 ramification index는 $1$이다. $i=1$이면 일반적인 $(C_1,p_1)$에 대하여 $\Aut(C_1,p_1)=\{\pm1\}$이고, $-1$은 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋예시 11](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#ex11){: data-lid="5wr1z" }에서와 같이 $T^1(C_1,p_1)$에 trivial하게, $T_{p_1}C_1$에 $-1$로 act한다. $g\geq3$이면 $G_D=\{\pm1\}\times\{1\}$이고 $g=2$이면 $G_D=\{\pm1\}\times\{\pm1\}$이며, 어느 경우에나 $T_q^1$에 act하는 image는 $\{\pm1\}$이다. 따라서 ramification index는 $2$이다. 

$i=0$이라 하고 $C$를 genus $g-1$의 smooth curve $C'$의 두 점 $p_\bullet,p_\star$를 붙인 것이라 하면 $D=T^1(C',p_\bullet,p_\star)$이다. $\alpha\in G_D$가 두 점을 각각 고정한다고 하자. $g-1\geq2$이면 $T_{p_\bullet}C'\subseteq D$이고, $g-1=1$이면 $D\rightarrow T^1(C',p_\bullet)$의 kernel이 $T_{p_\star}C'$이므로 $\alpha=\id$이다. $\alpha$가 두 점을 바꾼다고 하자. $g-1\geq2$이면 $T_{p_\bullet}C'\oplus T_{p_\star}C'\subseteq D$의 두 항을 바꾸므로 $\alpha\in G_D$에 어긋난다. $g-1=1$이면 $\alpha^2$은 두 점을 고정하고 $D$에 trivial하게 act하므로 $\alpha^2=\id$이다. 이 때 $0\neq v\in T_{p_\bullet}C'$과 $w=\dd{\alpha}(v)$에 대하여 $\dd{\alpha}(w)=v$이므로 $\alpha$는 $T_q^1=T_{p_\bullet}C'\otimes T_{p_\star}C'$의 generator $v\otimes w$를 고정한다. 따라서 모든 경우에 $G_D$는 $T_q^1$에 trivial하게 act하고 ramification index는 $1$이다. 
:::

$g\geq3$일 때 $\Delta_1$의 일반적인 곡선은 order $2$의 automorphism group을 갖고 $\overline{M}_g$의 좌표는 smoothing parameter의 제곱이다. $\overline{M}_g$ 위의 divisor로 계산한 식을 $\overline{\mathcal{M}}_g$로 옮길 때 $\overline{\Delta}_1$에 붙는 계수 $2$가 여기에서 온다. $g=2$이면 모든 곡선이 $T^1(C)$에 trivial하게 act하는 hyperelliptic involution을 가지며, 이는 ramification에는 기여하지 않는다. 

::: 예시 13
$\operatorname{char}\mathbb{K}=0$이라 하고 $\overline{\mathcal{M}}_2$의 두 $0$차원 stratum의 근방을 보자. 

$\Gamma_6$에 대응하는 곡선에서는 node 셋이 모두 곡선을 disconnect하지 않으므로 $\Delta_0$은 $\t_0\t_1\t_\infty=0$이고 세 개의 local한 component를 갖는다. [§Stable curve의 stack, ⁋예시 12](/ko/math/moduli_of_curves/stack_of_stable_curves#ex12){: data-lid="ocy9d" }에 의하여 $\Aut(C)$는 이들을 permute하고 $\overline{M}_2$의 complete local ring은 $\mathbb{K}[[e_1,e_2,e_3]]$이다. $e_3=\t_0\t_1\t_\infty$이므로 $\overline{\Delta}_0$은 $e_3=0$으로 주어지고 이 점에서 smooth이다. 즉 stack에서 스스로와 만나는 divisor의 coarse space에서의 image는 smooth일 수 있다. 

$\Gamma_7$에 대응하는 곡선 $C$는 두 $\mathbb{P}^1$ 각각에서 $0$과 $\infty$를 붙이고, 두 곡선을 $1$에서 서로 붙인 것이다. $\t_1,\t_2$를 두 loop의 smoothing parameter, $\t_b$를 두 vertex를 잇는 edge의 smoothing parameter라 하면 $\Delta_0$은 $\t_1\t_2=0$, $\Delta_1$은 $\t_b=0$이다. $\Aut(C)\cong\Aut(\Gamma_7)$은 order $8$이다. 한 $\mathbb{P}^1$에서 $z\mapsto1/z$이고 다른 $\mathbb{P}^1$에서 identity인 automorphism은 $T_1\mathbb{P}^1$에 $-1$로 act하므로 $\t_b$의 부호를 바꾸고, [명제 12](#prop12){: data-lid="0zux4" }의 증명에서와 같이 두 점을 바꾸는 involution이므로 $\t_1$과 $\t_2$를 고정한다. 두 $\mathbb{P}^1$을 바꾸는 automorphism은 $\t_1$과 $\t_2$를 바꾸고 $\t_b$를 고정한다. 따라서 $\overline{M}_2$의 complete local ring은 

$$\mathbb{K}[[\t_1,\t_2,\t_b]]^{\Aut(C)}=\mathbb{K}[[\t_1+\t_2,\t_1\t_2,\t_b^2]]$$

이다. $\overline{\Delta}_0$은 $\t_1\t_2=0$, $\overline{\Delta}_1$은 $\t_b^2=0$으로 주어지므로 pullback은 각각 $\Delta_0$과 $2\Delta_1$이고, 이는 [명제 12](#prop12){: data-lid="6yg1h" }와 일치한다. 
:::

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[Knu]** F. F. Knudsen, *The projectivity of the moduli space of stable curves, II: The stacks $M_{g,n}$*, Mathematica Scandinavica, 1983.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.

