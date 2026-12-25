---
title: "Tautological ring"
description: "Forgetful morphism과 clutching morphism의 pushforward로 닫힌 가장 작은 subalgebra의 system으로 tautological ring을 정의하고, 두 stratum의 곱의 공식을 증명하여 decorated stratum들이 이를 span함을 보인다. Genus 0, 1, 2에서 이를 직접 계산하고, smooth curve의 moduli stack의 tautological ring에 대한 Looijenga의 정리와 Faber의 추정을 소개한다."
excerpt: "Decorated stratum의 곱, 낮은 genus에서의 계산과 Faber의 추정"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/tautological_rings
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 27

published: false
---

앞선 글들에서 얻은 $\overline{\mathcal{M}}_{g,n}$ 위의 class는 psi class, kappa class, Hodge bundle의 Chern class와 boundary의 strata이다. 이들은 모두 universal curve와 clutching morphism만으로 만들어지고, 서로의 곱, pushforward, pullback도 다시 이들로 나타난다. 반면 $A^\ast(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$ 전체는 무한차원일 수 있고, 이를 계산하는 일반적인 방법은 알려져 있지 않다. 이번 글에서는 위의 class들이 이루는 subring을 정의하고, 이것이 유한 개의 구체적인 class로 span됨을 보인다. 

기호는 [§Hodge bundle과 tautological class](/ko/math/moduli_of_curves/hodge_bundle){: data-lid="mh167" }와 [§Boundary의 stratification](/ko/math/moduli_of_curves/boundary_strata){: data-lid="br2yv" }의 것을 그대로 사용한다. 모든 class는 stack 위의 rational Chow group의 원소이고, $[\Delta]$와 같은 class와 적분은 coarse moduli space가 아니라 stack에서 생각한다. 별도의 언급이 없으면 $\mathbb{K}$의 표수는 임의이다. Marked point를 유한집합 $S$의 원소로 번호 붙인 $\overline{\mathcal{M}}_{g,\#S}$를 $\overline{\mathcal{M}}_{g,S}$로 적는다. 

## Tautological ring의 정의

::: 정의 1
$2g-2+\#S>0$인 모든 $g$와 $S$에 대하여 $\mathbb{Q}$-subalgebra $R^\ast(\overline{\mathcal{M}}_{g,S})\subseteq A^\ast(\overline{\mathcal{M}}_{g,S})_\mathbb{Q}$를 정하는 system으로서 다음을 만족하는 것 가운데 가장 작은 것을 생각하자. 

1. Bijection $S\cong S'$이 정의하는 isomorphism $\overline{\mathcal{M}}_{g,S}\cong\overline{\mathcal{M}}_{g,S'}$은 $R^\ast(\overline{\mathcal{M}}_{g,S})$를 $R^\ast(\overline{\mathcal{M}}_{g,S'})$으로 옮긴다. 
2. Forgetful morphism $\pi_{n+1}:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{M}}_{g,n}$에 대하여 $\pi_{n+1\ast}R^\ast(\overline{\mathcal{M}}_{g,n+1})\subseteq R^\ast(\overline{\mathcal{M}}_{g,n})$이다. 
3. Clutching morphism $\xi:\overline{\mathcal{M}}_{g-1,S\cup\{\bullet,\star\}}\rightarrow\overline{\mathcal{M}}_{g,S}$에 대하여 $\xi_\ast R^\ast(\overline{\mathcal{M}}_{g-1,S\cup\{\bullet,\star\}})\subseteq R^\ast(\overline{\mathcal{M}}_{g,S})$이다. 
4. Clutching morphism $\xi:\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}\times\overline{\mathcal{M}}_{g_2,S_2\cup\{\star\}}\rightarrow\overline{\mathcal{M}}_{g,S}$와 두 factor의 $R^\ast$의 원소 $\alpha_1,\alpha_2$에 대하여 $\xi_\ast(\pr_1^\ast\alpha_1\cdot\pr_2^\ast\alpha_2)\in R^\ast(\overline{\mathcal{M}}_{g,S})$이다. 

$R^\ast(\overline{\mathcal{M}}_{g,n})$을 $\overline{\mathcal{M}}_{g,n}$의 *tautological ring*이라 부르고, 그 원소를 *tautological class*라 부른다. 
:::

$A^\ast(\overline{\mathcal{M}}_{g,S})_\mathbb{Q}$ 전체는 위의 조건을 만족하고, 조건을 만족하는 system들의 교집합도 그러하므로 가장 작은 것은 존재한다. Subalgebra는 $1$을 포함하는 것으로 한다. 정의에는 $1$ 이외의 어떤 class도 주어져 있지 않지만, 우리가 아는 class들은 여기에서 저절로 나온다. 

::: 명제 2
$\overline{\mathcal{M}}_{g,n}$의 $\psi_i$, $\kappa_a$, $\lambda_i$와 임의의 stable graph $\Gamma$에 대한 $\xi_{\Gamma\ast}1$은 모두 $R^\ast(\overline{\mathcal{M}}_{g,n})$에 속한다. 
:::
::: 증명
$\Gamma$의 edge $e$를 하나 택하여 끊으면, 남는 graph는 connected이거나 두 connected graph의 disjoint union이다. 앞의 경우 이를 $\Gamma^\circ$이라 하면 $\xi_\Gamma=\xi\circ\xi_{\Gamma^\circ}$이고, 뒤의 경우 $\Gamma_1$, $\Gamma_2$라 하면 $\xi_\Gamma=\xi\circ(\xi_{\Gamma_1}\times\xi_{\Gamma_2})$이다. 따라서 edge의 개수에 대한 귀납법에 의하여 $\xi_{\Gamma\ast}1$은 tautological이다. 

[§Universal curve와 stabilization, ⁋따름정리 10](/ko/math/moduli_of_curves/universal_curves#cor10){: data-lid="e5fpl" } 다음에서 보았듯이 $D_{i,n+1}\subseteq\overline{\mathcal{M}}_{g,n+1}$은 $\overline{\mathcal{M}}_{0,3}$을 factor로 갖는 clutching morphism의 image이고, 이 morphism은 section $\sigma_i$와 같다. 따라서 $D_{i,n+1}=\sigma_{i\ast}1$은 tautological이다. [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="71gnu" }의 $\sigma_i^\ast D_{i,n+1}=-\psi_i$로부터 $D_{i,n+1}^2=\sigma_{i\ast}\sigma_i^\ast D_{i,n+1}=-\sigma_{i\ast}\psi_i$이고, 여기에 $\pi_{n+1\ast}$를 취하면 

$$\psi_i=-\pi_{n+1\ast}\bigl(D_{i,n+1}^2\bigr)\tag{1}$$

이다. 즉 모든 $\psi_i$는 tautological이고, $\kappa_a=\pi_{n+1\ast}(\psi_{n+1}^{a+1})$도 그러하다. 마지막으로 [§Mumford의 공식, ⁋정리 5](/ko/math/moduli_of_curves/mumford_formula#thm5){: data-lid="rekv8" }에 의하여 $\operatorname{ch}_k(\mathbb{E})$는 $\kappa_k$, $\psi_i^k$와 $\psi_\bullet,\psi_\star$의 polynomial의 $\xi_\ast$의 일차결합이므로 tautological이고, $\lambda_i$는 이들의 polynomial이다. 
:::

## Decorated stratum

곱과 pushforward를 되풀이하여 얻는 class는 strata 위에 $\psi$와 $\kappa$를 놓은 것의 pushforward이다. 이를 다음과 같이 적는다. 

::: 정의 3
$\Gamma$를 $n$개의 leg를 갖는 genus $g$의 stable graph라 하자. $\overline{\mathcal{M}}_\Gamma=\prod_{v\in V(\Gamma)}\overline{\mathcal{M}}_{g_v,n_v}$ 위의 class 

$$\gamma=\prod_{v\in V(\Gamma)}\pr_v^\ast\gamma_v$$

에서 각 $\gamma_v$가 $\overline{\mathcal{M}}_{g_v,n_v}$의 $\kappa_a$ ($a\geq1$)와 $\psi_h$들의 monomial일 때, $\gamma$를 $\Gamma$의 *decoration*이라 부른다. 여기서 $h$는 $v$에 붙은 half-edge와 leg이다. 이 때 

$$[\Gamma,\gamma]=\frac{1}{\#\Aut(\Gamma)}\xi_{\Gamma\ast}\gamma\in A^{\#E(\Gamma)+\deg\gamma}(\overline{\mathcal{M}}_{g,n})_\mathbb{Q}$$

를 *decorated stratum class*라 부른다. 
:::

Decoration의 일차결합에 대해서도 $[\Gamma,\gamma]$를 선형으로 확장하여 적는다. $\#\Aut(\Gamma)$로 나누는 것은 [§Boundary의 stratification, ⁋정리 6](/ko/math/moduli_of_curves/boundary_strata#thm6){: data-lid="caylv" }에 의하여 $[\Gamma,1]$이 $\mathcal{M}_\Gamma$의 closure의 fundamental class가 되도록 하기 위한 것이다. 가령 edge가 하나인 graph에 대한 $[\Gamma,1]$은 $\delta_0$이나 $\delta_{i,S}$이다. 문헌에 따라서는 나누지 않은 $\xi_{\Gamma\ast}\gamma$를 $[\Gamma,\gamma]$로 적기도 한다. $\Aut(\Gamma)$의 원소로 $\gamma$를 옮겨도 $[\Gamma,\gamma]$는 바뀌지 않는다. $\deg\gamma_v>\dim\overline{\mathcal{M}}_{g_v,n_v}$이면 $\gamma_v=0$이고 stable graph는 유한 개이므로, $(g,n)$을 고정하면 $0$이 아닌 decorated stratum class는 유한 개이다. 

::: 명제 4
다음이 성립한다. 

1. Decorated stratum class들의 clutching morphism을 따른 pushforward는 decorated stratum class의 배수이다. 즉 $\xi_\ast[\Gamma,\gamma]$와 $\xi_\ast(\pr_1^\ast[\Gamma_1,\gamma_1]\cdot\pr_2^\ast[\Gamma_2,\gamma_2])$는 이러한 꼴이다. 
2. $\pi_{n+1\ast}[\Gamma,\gamma]$는 $\overline{\mathcal{M}}_{g,n}$의 decorated stratum class들의 일차결합이다. 
3. 모든 decorated stratum class는 tautological이다. 
:::
::: 증명
1. $\Gamma$의 leg $\bullet$과 $\star$를 이어 얻는 graph, 또는 $\Gamma_1$의 leg $\bullet$과 $\Gamma_2$의 leg $\star$를 이어 얻는 graph를 $\widehat{\Gamma}$라 하면 $\xi\circ\xi_\Gamma=\xi_{\widehat{\Gamma}}$ 또는 $\xi\circ(\xi_{\Gamma_1}\times\xi_{\Gamma_2})=\xi_{\widehat{\Gamma}}$이다. 따라서 주어진 class는 $\xi_{\widehat{\Gamma}\ast}$의 배수이고, decoration은 그대로 $\widehat{\Gamma}$의 decoration이다. 
2. Leg $n+1$이 붙은 vertex를 $v_0$이라 하고 $m=n_{v_0}$이라 하자. 우선 $2g_{v_0}-2+(m-1)>0$이라 하자. $\Gamma$에서 leg $n+1$을 제외한 graph $\Gamma'$은 stable이고, $v_0$에서 leg $n+1$을 잊는 forgetful morphism을 $\pi_{v_0}$이라 하면 $\pi_{n+1}\circ\xi_\Gamma=\xi_{\Gamma'}\circ(\pi_{v_0}\times\id)$이다. $v_0$ 이외의 factor의 decoration은 pushforward의 바깥으로 나오므로 $\pi_{v_0\ast}\gamma_{v_0}$을 구하면 된다. [§Hodge bundle과 tautological class, ⁋명제 9](/ko/math/moduli_of_curves/hodge_bundle#prop9){: data-lid="sawd3" }에 의하여 $\kappa_a=\pi_{v_0}^\ast\kappa_a+\psi_{n+1}^a$이므로, 이를 대입하여 전개하면 $\gamma_{v_0}$은 $\kappa$들의 monomial의 pullback과 $\psi$들의 monomial의 곱의 합이다. Projection formula와 [§Hodge bundle과 tautological class, ⁋명제 11](/ko/math/moduli_of_curves/hodge_bundle#prop11){: data-lid="01kpj" }에 의하여 그 pushforward는 다시 $\kappa$와 $\psi$의 polynomial이다. 

    이제 $2g_{v_0}-2+(m-1)\leq0$이라 하자. $2g_{v_0}-2+m>0$이므로 $(g_{v_0},m)$은 $(0,3)$이거나 $(1,1)$이다. 뒤의 경우 $v_0$에는 leg $n+1$만이 붙어 있고 $\Gamma$는 connected이므로 $(g,n)=(1,0)$이 되어 가정에 어긋난다. 따라서 $g_{v_0}=0$, $m=3$이고, $\overline{\mathcal{M}}_{0,3}$은 한 점이므로 $\gamma_{v_0}\neq1$이면 $\gamma=0$이다. $\gamma_{v_0}=1$이라 하자. $v_0$에는 leg $n+1$ 외에 두 개의 half-edge 또는 leg가 붙어 있다. 둘 다 leg이면 $\Gamma$는 vertex가 하나인 graph이고 $(g,n)=(0,2)$가 되어, 둘이 한 loop를 이루면 $(g,n)=(1,0)$이 되어 가정에 어긋난다. 따라서 하나가 leg $i$이고 다른 하나가 edge $e$에 속하거나, 둘이 서로 다른 edge $e_1,e_2$에 속한다. $v_0$과 leg $n+1$을 제외하고, 앞의 경우 $e$의 다른 half-edge를 leg $i$로, 뒤의 경우 $e_1$과 $e_2$의 다른 두 half-edge를 이은 것을 새로운 edge로 삼아 얻는 graph를 $\Gamma'$이라 하자. $\overline{\mathcal{M}}_\Gamma=\overline{\mathcal{M}}_{\Gamma'}\times\overline{\mathcal{M}}_{0,3}\cong\overline{\mathcal{M}}_{\Gamma'}$이고, $\pi_{n+1}$은 $v_0$에 해당하는 $\mathbb{P}^1$을 contract하므로 이 isomorphism에 의하여 $\pi_{n+1}\circ\xi_\Gamma=\xi_{\Gamma'}$이다. 따라서 $\pi_{n+1\ast}[\Gamma,\gamma]$는 $[\Gamma',\gamma]$의 배수이다. 
3. [명제 2](#prop2){: data-lid="xalb6" }에 의하여 각 $\gamma_v$는 tautological이다. [명제 2](#prop2){: data-lid="2dfth" }의 증명에서와 같이 edge를 하나씩 끊으면 edge의 개수에 대한 귀납법에 의하여 $\xi_{\Gamma\ast}\gamma$도 tautological이다. 
:::

따라서 decorated stratum class들이 span하는 $\mathbb{Q}$-vector space는 [정의 1](#def1){: data-lid="ouwbj" }에서 곱에 대하여 닫혀 있다는 것을 제외한 모든 조건을 만족한다. 

## 두 stratum의 곱

$A$와 $B$를 $n$개의 leg를 갖는 genus $g$의 stable graph라 하자. $[A,\alpha]\cdot[B,\beta]$를 계산하려면 fiber product $\overline{\mathcal{M}}_A\times_{\overline{\mathcal{M}}_{g,n}}\overline{\mathcal{M}}_B$를 알아야 한다. 이는 곡선을 $A$의 모양으로 분해하는 방법과 $B$의 모양으로 분해하는 방법을 동시에 준 것들의 moduli이다. 두 분해에 쓰인 node들의 합집합으로 곡선을 끊으면 두 분해를 모두 세분하는 graph를 얻는다. 

::: 정의 5
Stable graph $\Gamma$의 *$A$-structure*는 $E_A\subseteq E(\Gamma)$와 isomorphism $\phi_A:\Gamma/(E(\Gamma)\setminus E_A)\cong A$의 짝이다. $A$-structure $(E_A,\phi_A)$와 $B$-structure $(E_B,\phi_B)$의 짝이 $E_A\cup E_B=E(\Gamma)$를 만족하면 이를 *generic $(A,B)$-structure*라 하고, generic $(A,B)$-structure를 갖춘 stable graph를 *generic $(A,B)$-graph*라 부른다. Generic $(A,B)$-graph 사이의 isomorphism은 두 structure를 보존하는 graph의 isomorphism이다. 
:::

여기서 graph의 isomorphism은 half-edge와 vertex의 bijection이고 leg를 고정한다. $A$-structure는 $E_A$의 half-edge와 $A$의 half-edge 사이의 bijection을 정하고, $w\in V(\Gamma)$마다 $w$가 contract되어 들어가는 $A$의 vertex를 정한다. $v\in V(A)$로 contract되는 $\Gamma$의 부분을 $\Gamma_v$라 하자. $\Gamma_v$의 leg는 $v$에 붙은 half-edge와 leg들이고, 

$$\xi_{\Gamma\rightarrow A}=\prod_{v\in V(A)}\xi_{\Gamma_v}:\overline{\mathcal{M}}_\Gamma\rightarrow\overline{\mathcal{M}}_A$$

는 $E(\Gamma)\setminus E_A$의 edge에 해당하는 점들만을 붙이는 morphism이다. 정의에 의하여 $\xi_A\circ\xi_{\Gamma\rightarrow A}=\xi_\Gamma$이다. 

Generic $(A,B)$-graph의 automorphism은 $E_A\cup E_B$의 half-edge를 모두 고정하므로 모든 half-edge와 leg를 고정한다. $\Gamma$는 connected이므로 edge가 없으면 vertex가 하나이고, edge가 있으면 각 vertex에 half-edge가 붙어 있다. 어느 경우에나 vertex도 고정되므로 generic $(A,B)$-graph의 automorphism은 trivial이다. 

::: 명제 6
$\xi_{\Gamma\rightarrow A}$와 $\xi_{\Gamma\rightarrow B}$들은 isomorphism

$$\bigsqcup_\Gamma\overline{\mathcal{M}}_\Gamma\cong\overline{\mathcal{M}}_A\times_{\overline{\mathcal{M}}_{g,n}}\overline{\mathcal{M}}_B$$

를 정의한다. 여기서 $\Gamma$는 generic $(A,B)$-graph의 isomorphism class들을 움직인다. 
:::
::: 증명
$E(A)=\emptyset$이면 $\overline{\mathcal{M}}_A=\overline{\mathcal{M}}_{g,n}$이고 generic $(A,B)$-graph는 $B$뿐이므로 주장이 성립한다. $E(B)=\emptyset$인 경우도 같으므로 두 집합이 모두 공집합이 아니라 하자. 

$T$를 connected locally Noetherian scheme이라 하고, $\overline{\mathcal{M}}_A$의 $T$-point를 $A$의 edge마다 붙여 얻은 stable curve의 family를 $\mathcal{C}\rightarrow T$, 그 singular locus를 $\mathcal{Z}$라 하자. [§Boundary의 stratification, ⁋보조정리 2](/ko/math/moduli_of_curves/boundary_strata#lem2){: data-lid="qif0j" }를 $E(A)$의 원소마다 적용하면, $\overline{\mathcal{M}}_A$의 $T$-point는 $\mathcal{C}$와 함께 다음의 자료를 주는 것과 같다. 

- $e\in E(A)$마다 서로 만나지 않는 section $\tau_e:T\rightarrow\mathcal{Z}$와 그 두 branch의 순서. 즉 $\mathcal{C}$를 이들 section을 따라 normalize한 곡선 $\widetilde{\mathcal{C}}_A$ 위에 half-edge마다 section이 정해진다. 
- $\widetilde{\mathcal{C}}_A$를 $V(A)$로 번호 붙인 open and closed subscheme $\widetilde{\mathcal{C}}_v$들의 disjoint union으로 나타내는 것. 이 때 $\widetilde{\mathcal{C}}_v$의 geometric fiber는 connected이고 genus가 $g_v$이며, $\widetilde{\mathcal{C}}_v$에 놓이는 section들은 $v$에 붙은 half-edge와 leg에 해당하는 것들이다. 

$A$는 connected이고 edge를 가지므로 각 vertex에 half-edge가 붙어 있고, 따라서 둘째 자료는 존재한다면 첫째 자료로 유일하게 정해진다. 

이제 fiber product의 $T$-point는 하나의 $\mathcal{C}$ 위에 이러한 자료를 $A$와 $B$에 대하여 하나씩 준 것이다. $\mathcal{Z}\rightarrow T$는 finite unramified이므로 두 section이 일치하는 locus는 $T$에서 open and closed이다. $T$가 connected이므로 $e\in E(A)$, $e'\in E(B)$에 대하여 $\tau_e$와 $\tau_{e'}$은 일치하거나 어느 점에서도 만나지 않고, 일치하는 경우 두 branch의 순서도 $T$ 전체에서 같거나 반대이다. 따라서 $\{\tau_e\}_{e\in E(A)}\cup\{\tau_{e'}\}_{e'\in E(B)}$는 서로 만나지 않는 section들의 집합 $E$이고, $E(A)$와 $E(B)$는 $E$의 subset $E_A$, $E_B$와 대응되며 $E_A\cup E_B=E$이다. 

$\mathcal{C}$를 $E$의 모든 section을 따라 normalize한 것을 $\widetilde{\mathcal{C}}$라 하자. [§Boundary의 stratification, ⁋정리 5](/ko/math/moduli_of_curves/boundary_strata#thm5){: data-lid="4mgtz" }의 증명에서와 같이, 하나의 section을 포함하는 geometric fiber의 connected component들의 합집합은 $\widetilde{\mathcal{C}}$에서 open and closed이다. $\mathcal{C}$의 geometric fiber가 connected이고 $E\neq\emptyset$이므로 $\widetilde{\mathcal{C}}$의 fiber의 모든 connected component는 branch의 section을 포함한다. 따라서 $\widetilde{\mathcal{C}}$는 connected geometric fiber를 갖는 family들의 disjoint union이고, 이들을 vertex로, $E$를 edge의 집합으로 갖는 stable graph $\Gamma$가 정해진다. 자료의 둘째 부분에 의하여 $\widetilde{\mathcal{C}}_v$는 $\widetilde{\mathcal{C}}$를 $E\setminus E_A$의 section들에서 다시 붙인 것의 connected component들이고, 붙인 곡선의 genus는 component들의 genus의 합에 graph의 $b_1$을 더한 것이다. 이는 정확히 $\Gamma/(E\setminus E_A)\cong A$라는 것이고, $B$도 같다. 즉 $\Gamma$는 generic $(A,B)$-structure를 가지며 $\widetilde{\mathcal{C}}$는 $\overline{\mathcal{M}}_\Gamma$의 $T$-point를 정의한다. 

$\Gamma$를 주어진 isomorphism class의 대표로 바꾸는 isomorphism은 generic $(A,B)$-graph의 automorphism이 trivial이므로 유일하고, 따라서 이 대응은 잘 정의된다. 거꾸로 $\overline{\mathcal{M}}_\Gamma$의 $T$-point로부터 $\xi_{\Gamma\rightarrow A}$와 $\xi_{\Gamma\rightarrow B}$는 $\xi_A\circ\xi_{\Gamma\rightarrow A}=\xi_\Gamma=\xi_B\circ\xi_{\Gamma\rightarrow B}$에 의하여 fiber product의 $T$-point를 준다. [§Boundary의 stratification, ⁋보조정리 2](/ko/math/moduli_of_curves/boundary_strata#lem2){: data-lid="gt303" }에 의하여 normalize하는 것과 붙이는 것은 서로 역이므로 두 대응도 서로 역이다. 
:::

$\overline{\mathcal{M}}_\Gamma$의 codimension은 $\#E(\Gamma)$이고 $\#E(A)+\#E(B)=\#E(\Gamma)+\#(E_A\cap E_B)$이므로, $E_A\cap E_B\neq\emptyset$인 $\Gamma$에서는 두 stratum이 기대한 차원으로 만나지 않는다. 이 차이는 excess bundle이 보정한다. 

::: 정리 7
$\alpha$와 $\beta$를 $\overline{\mathcal{M}}_A$와 $\overline{\mathcal{M}}_B$ 위의 class라 하고, $\bullet_e,\star_e$를 edge $e$의 두 half-edge라 하자. 

1. $A^\ast(\overline{\mathcal{M}}_A)_\mathbb{Q}$에서 

    $$\xi_A^\ast\xi_{B\ast}\beta=\sum_\Gamma\xi_{\Gamma\rightarrow A\ast}\biggl(\xi_{\Gamma\rightarrow B}^\ast\beta\cdot\prod_{e\in E_A\cap E_B}(-\psi_{\bullet_e}-\psi_{\star_e})\biggr)$$

    이다. 여기서 $\Gamma$는 generic $(A,B)$-graph의 isomorphism class들을 움직인다. 
2. $\alpha$와 $\beta$가 decoration이면 

    $$[A,\alpha]\cdot[B,\beta]=\frac{1}{\#\Aut(A)\#\Aut(B)}\sum_\Gamma\sum_{(\phi_A,\phi_B)}\biggl[\Gamma,\xi_{\Gamma\rightarrow A}^\ast\alpha\cdot\xi_{\Gamma\rightarrow B}^\ast\beta\cdot\prod_{e\in E_A\cap E_B}(-\psi_{\bullet_e}-\psi_{\star_e})\biggr]$$

    이다. 여기서 $\Gamma$는 stable graph의 isomorphism class들을, $(\phi_A,\phi_B)$는 $\Gamma$ 위의 generic $(A,B)$-structure들을 움직인다. 
:::
::: 증명
1. $k\geq\dim\overline{\mathcal{M}}_{g,n}$이라 하고 $h:P\rightarrow\overline{\mathcal{M}}_{g,n}$을 [§Mumford의 공식, ⁋보조정리 1](/ko/math/moduli_of_curves/mumford_formula#lem1){: data-lid="uz321" }의 smooth morphism이라 하자. $\xi_A,\xi_B,\xi_\Gamma$를 따른 $P$의 base change를 각각 $P_A,P_B,P_\Gamma$라 하자. 이들은 $P$ 위에서 finite이고 $\overline{\mathcal{M}}_A,\overline{\mathcal{M}}_B,\overline{\mathcal{M}}_\Gamma$ 위에서 smooth이므로 smooth quasi-projective scheme이다. $P$는 $\overline{\mathcal{M}}_{g,n}$ 위의 vector bundle에서 fiber마다 codimension이 $k$보다 큰 closed subset을 제외한 것이므로, $P_A$는 $\overline{\mathcal{M}}_A$ 위의 vector bundle에서 같은 방식으로 얻어지고, $j\leq k$이면 $A^j(\overline{\mathcal{M}}_A)_\mathbb{Q}\cong A^j(P_A)_\mathbb{Q}$이다. Flat pullback은 proper pushforward와 교환하고 smooth stack 사이의 pullback은 합성과 호환되므로, 주어진 식을 $P_A$ 위에서 보이면 충분하다. 

    [명제 6](#prop6){: data-lid="ygzd5" }에 의하여 다음의 diagram 

    {% diagram Math/Moduli_of_Curves/Tautological_Rings-1.svg width="9.67em" alt="두 clutching morphism의 fiber product의 cartesian diagram" %}

    은 cartesian이다. Smooth quasi-projective scheme 사이의 morphism은 lci morphism이므로, 각 component에서 [\[교차이론\] §Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="d2bhp" }의 pushforward와의 교환과 [\[교차이론\] §Local complete intersection morphism, ⁋정리 10](/ko/math/intersection_theory/local_complete_intersection_morphisms#thm10){: data-lid="2cywv" }에 의하여 

    $$\xi_A^\ast\xi_{B\ast}\beta=\sum_\Gamma\xi_{\Gamma\rightarrow A\ast}\bigl(c_{r_\Gamma}(\mathcal{E}_\Gamma)\cdot\xi_{\Gamma\rightarrow B}^\ast\beta\bigr)$$

    이다. 여기서 $\mathcal{E}_\Gamma$는 rank $r_\Gamma=\#E(A)-(\#E(\Gamma)-\#E(B))=\#(E_A\cap E_B)$의 excess bundle이고, $K_0(P_\Gamma)$에서 $[\mathcal{E}_\Gamma]=T_{\xi_{\Gamma\rightarrow B}}-\xi_{\Gamma\rightarrow A}^\ast T_{\xi_A}=[\xi_{\Gamma\rightarrow A}^\ast\mathcal{N}_{\xi_A}]-[\mathcal{N}_{\xi_{\Gamma\rightarrow B}}]$이다. 

    이제 $\mathcal{E}_\Gamma$의 Chern class를 구하자. [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="jg40b" }에 의하여 $\mathcal{N}_{\xi_A}$는 $e\in E(A)$에 대한 $L_{\bullet_e}^\vee\otimes L_{\star_e}^\vee$들의 direct sum이다. $\Gamma$의 다른 node들을 붙여도 marked point의 근방에서 곡선은 바뀌지 않으므로 $\xi_{\Gamma\rightarrow A}^\ast L_h\cong L_h$이고, $\xi_{\Gamma\rightarrow A}^\ast\mathcal{N}_{\xi_A}$는 $e\in E_A$에 대한 같은 꼴의 direct sum이다. $\xi_{\Gamma\rightarrow B}$는 $B$의 vertex마다의 clutching morphism의 곱이므로, 그 normal bundle은 같은 명제에 의하여 $e\in E(\Gamma)\setminus E_B$에 대한 direct sum이다. $E(\Gamma)\setminus E_B\subseteq E_A$이고 $E_A\setminus(E(\Gamma)\setminus E_B)=E_A\cap E_B$이므로 

    $$c(\mathcal{E}_\Gamma)=\prod_{e\in E_A\cap E_B}(1-\psi_{\bullet_e}-\psi_{\star_e})$$

    이고, 그 degree $r_\Gamma$ 성분은 주어진 식의 곱이다. 
2. Projection formula에 의하여 $\xi_{A\ast}\alpha\cdot\xi_{B\ast}\beta=\xi_{A\ast}(\alpha\cdot\xi_A^\ast\xi_{B\ast}\beta)$이고, 첫째 결과와 $\xi_A\circ\xi_{\Gamma\rightarrow A}=\xi_\Gamma$로부터 이는 generic $(A,B)$-graph의 isomorphism class들에 대한 

    $$\sum_\Gamma\xi_{\Gamma\ast}\biggl(\xi_{\Gamma\rightarrow A}^\ast\alpha\cdot\xi_{\Gamma\rightarrow B}^\ast\beta\cdot\prod_{e\in E_A\cap E_B}(-\psi_{\bullet_e}-\psi_{\star_e})\biggr)$$

    이다. Stable graph $\Gamma$를 고정하면 $\Aut(\Gamma)$는 $\Gamma$ 위의 generic $(A,B)$-structure들의 집합에 act하고, 그 orbit들이 isomorphism class이다. Generic $(A,B)$-graph의 automorphism이 trivial이므로 이 action은 free이다. 따라서 structure 전체에 대하여 더하면 각 isomorphism class가 $\#\Aut(\Gamma)$번 나타나고, 이는 $[\Gamma,-]$의 정의의 분모와 상쇄된다. 
:::

$\xi_{\Gamma\rightarrow A}^\ast\alpha$는 다시 decoration들의 일차결합이다. 실제로 [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="vfn4o" }과 [§Hodge bundle과 tautological class, ⁋명제 10](/ko/math/moduli_of_curves/hodge_bundle#prop10){: data-lid="4vrvk" }을 edge마다 적용하면 

$$\xi_{\Gamma\rightarrow A}^\ast\psi_h=\psi_h,\qquad\xi_{\Gamma\rightarrow A}^\ast\pr_v^\ast\kappa_a=\sum_{w\in V(\Gamma_v)}\pr_w^\ast\kappa_a\tag{2}$$

이다. 이로부터 다음의 결과를 얻는다. 

::: 정리 8 (Graber–Pandharipande)
$R^\ast(\overline{\mathcal{M}}_{g,n})$은 $\mathbb{Q}$-vector space로서 decorated stratum class $[\Gamma,\gamma]$들로 span된다. 특히 $R^\ast(\overline{\mathcal{M}}_{g,n})$은 유한차원이다. 
:::
::: 증명
$\mathcal{S}^\ast(\overline{\mathcal{M}}_{g,n})$을 decorated stratum class들이 span하는 vector space라 하자. [명제 4](#prop4){: data-lid="ukd6u" }에 의하여 $\mathcal{S}^\ast(\overline{\mathcal{M}}_{g,n})\subseteq R^\ast(\overline{\mathcal{M}}_{g,n})$이다. 거꾸로 $\mathcal{S}^\ast$는 $1$을 포함하고, [정리 7](#thm7){: data-lid="gx9l3" }과 식 (2)에 의하여 곱에 대하여 닫혀 있으며, 번호를 바꾸는 것으로 보존되고, [명제 4](#prop4){: data-lid="uz4vp" }에 의하여 forgetful morphism과 clutching morphism의 pushforward로 닫혀 있다. 즉 $\mathcal{S}^\ast$는 [정의 1](#def1){: data-lid="kjp5j" }의 조건을 만족하는 system이므로 $R^\ast(\overline{\mathcal{M}}_{g,n})\subseteq\mathcal{S}^\ast(\overline{\mathcal{M}}_{g,n})$이다. 
:::

[정의 1](#def1){: data-lid="4te9e" }은 pushforward만을 요구하지만, 이 system은 pullback에 대해서도 닫혀 있다. 

::: 따름정리 9
다음이 성립한다. 

1. $\pi_{n+1}^\ast R^\ast(\overline{\mathcal{M}}_{g,n})\subseteq R^\ast(\overline{\mathcal{M}}_{g,n+1})$이다. 
2. Stable graph $A$와 $\rho\in R^\ast(\overline{\mathcal{M}}_{g,n})$에 대하여, $\xi_A^\ast\rho$는 $\rho_v\in R^\ast(\overline{\mathcal{M}}_{g_v,n_v})$들의 곱 $\prod_{v\in V(A)}\pr_v^\ast\rho_v$들의 일차결합이다. 
:::
::: 증명
[정리 8](#thm8){: data-lid="g8wir" }에 의하여 $\rho=\xi_{\Gamma\ast}\gamma$라 해도 된다. 

1. $\overline{\mathcal{M}}_\Gamma\times_{\overline{\mathcal{M}}_{g,n}}\overline{\mathcal{M}}_{g,n+1}$은 $\overline{\mathcal{M}}_\Gamma$ 위의 universal curve들을 $\Gamma$의 edge마다 붙인 곡선 $p:\mathcal{C}_\Gamma\rightarrow\overline{\mathcal{M}}_\Gamma$이다. $v\in V(\Gamma)$에 leg $n+1$을 더한 graph를 $\Gamma(v)$라 하고 $v$에서 이를 잊는 morphism을 $\pi_v:\overline{\mathcal{M}}_{\Gamma(v)}\rightarrow\overline{\mathcal{M}}_\Gamma$라 하면, 붙이기 전의 곡선은 [§Universal curve와 stabilization, ⁋정리 6](/ko/math/moduli_of_curves/universal_curves#thm6){: data-lid="s4ofp" }에 의하여 $\bigsqcup_v\overline{\mathcal{M}}_{\Gamma(v)}$이다. $\nu:\bigsqcup_v\overline{\mathcal{M}}_{\Gamma(v)}\rightarrow\mathcal{C}_\Gamma$는 finite이고 붙인 node들의 locus 바깥에서 isomorphism이다. $\overline{\mathcal{M}}_\Gamma$의 integral closed substack $W$에 대하여 $p^{-1}(W)$의 어떤 component도 이 locus에 포함되지 않으므로, cycle로서 $p^\ast[W]=\sum_v\nu_\ast\pi_v^\ast[W]$이다. Fiber product에서 flat pullback과 proper pushforward가 교환하고 $\overline{\mathcal{M}}_{\Gamma(v)}\rightarrow\mathcal{C}_\Gamma\rightarrow\overline{\mathcal{M}}_{g,n+1}$은 $\xi_{\Gamma(v)}$이므로 

    $$\pi_{n+1}^\ast\xi_{\Gamma\ast}\gamma=\sum_{v\in V(\Gamma)}\xi_{\Gamma(v)\ast}\pi_v^\ast\gamma\tag{3}$$

    이다. $\pi_v^\ast\psi_h=\psi_h-D_{h,n+1}$이고 $\pi_v^\ast\kappa_a=\kappa_a-\psi_{n+1}^a$이므로 $\pi_v^\ast\gamma$는 각 factor의 tautological class들의 곱의 일차결합이고, 식 (3)은 tautological이다. 
2. [정리 7](#thm7){: data-lid="5h1kc" }의 첫째 결과에 의하여 $\xi_A^\ast\xi_{\Gamma\ast}\gamma$는 $\xi_{\Gamma'\rightarrow A\ast}$를 $\Gamma'$의 decoration에 취한 것들의 일차결합이다. $\xi_{\Gamma'\rightarrow A}=\prod_v\xi_{\Gamma'_v}$이고 decoration은 vertex마다의 class의 곱이므로 각각은 원하는 꼴이다. 
:::

두 결과로부터 tautological class의 적분은 모두 계산할 수 있는 수로 환원된다. [정리 7](#thm7){: data-lid="p0m2c" }로 곱을 전개하면 남는 것은 $\int[\Gamma,\gamma]=\frac{1}{\#\Aut(\Gamma)}\prod_v\int_{\overline{\mathcal{M}}_{g_v,n_v}}\gamma_v$이고, [§Hodge bundle과 tautological class, ⁋명제 9](/ko/math/moduli_of_curves/hodge_bundle#prop9){: data-lid="8ljf5" }와 [§Hodge bundle과 tautological class, ⁋명제 11](/ko/math/moduli_of_curves/hodge_bundle#prop11){: data-lid="chc4c" }을 반복하여 적용하면 $\kappa$를 포함하는 적분은 점을 더한 $\overline{\mathcal{M}}_{g,n+m}$에서의 $\psi$ class만의 적분으로 바뀐다. 

[정리 8](#thm8){: data-lid="k83pl" }은 generator를 줄 뿐이고, $[\Gamma,\gamma]$들은 일반적으로 일차독립이 아니다. 이들 사이의 관계식을 *tautological relation*이라 부른다. 가령 [§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="piq2n" }의 $\kappa_1$에 대한 두 식을 비교하면 $\overline{\mathcal{M}}_2$에서 $5\kappa_1=\delta_0+7\delta_1$이다. 

## Genus가 0과 1인 경우

Genus $0$에서 $\overline{\mathcal{M}}_{0,n}$은 smooth projective variety $\overline{M}_{0,n}$이다. 

::: 명제 10
$n\geq3$이면 $R^\ast(\overline{M}_{0,n})=A^\ast(\overline{M}_{0,n})_\mathbb{Q}$이다. 
:::
::: 증명
[\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋정리 7](/ko/math/intersection_theory/pointed_rational_curves#thm7){: data-lid="4y2j0" }에 의하여 $A^\ast(\overline{M}_{0,n})$은 boundary divisor의 class $[D_S]$들로 생성되는 ring이다. $[D_S]$는 clutching morphism의 $\xi_\ast1$이므로 tautological이다. 
:::

이 경우 tautological relation은 해당 정리의 관계식들로 모두 주어진다. Genus $1$에서도 decoration은 필요하지 않다. 

::: 명제 11
다음이 성립한다. 

1. $n\geq1$이고 $1\leq i\leq n$이면 $A^1(\overline{\mathcal{M}}_{1,n})_\mathbb{Q}$에서 

    $$\lambda=\frac{1}{12}\delta_0,\qquad\psi_i=\frac{1}{12}\delta_0+\sum_{\substack{S\ni i\\\#S\geq2}}\delta_{0,S}$$

    이다. 
2. $g\leq1$이면 $R^\ast(\overline{\mathcal{M}}_{g,n})$은 decoration이 없는 $[\Gamma,1]$들로 span된다. 
:::
::: 증명
1. $n=1$이면 [§Mumford의 공식, ⁋예시 10](/ko/math/moduli_of_curves/mumford_formula#ex10){: data-lid="v3v7i" }에 의하여 $\psi_1=\lambda=\frac{1}{12}\delta_0$이고, $\#S\geq2$인 $S$는 없다. $n$에서 식이 성립한다 하자. 식 (3)에 의하여 $\pi_{n+1}^\ast\delta_0=\delta_0$이고 $\pi_{n+1}^\ast\delta_{0,S}=\delta_{0,S}+\delta_{0,S\cup\{n+1\}}$이다. [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="ype22" }에 의하여 $i\leq n$이면 $\psi_i=\pi_{n+1}^\ast\psi_i+\delta_{0,\{i,n+1\}}$이므로 

    $$\psi_i=\frac{1}{12}\delta_0+\sum_{\substack{i\in S\subseteq\{1,\ldots,n\}\\\#S\geq2}}\bigl(\delta_{0,S}+\delta_{0,S\cup\{n+1\}}\bigr)+\delta_{0,\{i,n+1\}}$$

    이고, 이는 $\{1,\ldots,n+1\}$의 subset에 대한 원하는 식이다. 번호를 바꾸면 $\psi_{n+1}$에 대한 식도 얻는다. $\lambda=\pi_{n+1}^\ast\lambda$이므로 첫째 식도 성립한다. 
2. $g\leq1$에 대하여 $[\Gamma,1]$들이 span하는 $R^\ast(\overline{\mathcal{M}}_{g,n})$의 subspace를 $U_{g,n}$이라 하자. 우선 $\gamma$가 $\psi$들만의 monomial이면 $[\Gamma,\gamma]\in U_{g,n}$임을 모든 $g\leq1$, $n$, $\Gamma$에 대하여 동시에 $\deg\gamma$에 대한 귀납법으로 보이자. $\gamma=\psi_h\gamma'$이라 하고 $h$가 붙은 vertex를 $v$라 하자. $g_v\leq1$이므로 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋명제 8](/ko/math/intersection_theory/pointed_rational_curves#prop8){: data-lid="yoajd" }과 첫째 결과에 의하여 $\overline{\mathcal{M}}_{g_v,n_v}$의 $\psi_h$는 edge가 하나인 graph $B$에 대한 $\xi_{B\ast}1$들의 일차결합이다. Projection formula에 의하여 $\gamma'_v\cdot\xi_{B\ast}1=\xi_{B\ast}\xi_B^\ast\gamma'_v$이고 $\xi_B^\ast\gamma'_v$는 다시 $\psi$들의 monomial이다. $\Gamma$의 $v$를 $B$로 바꾼 graph를 $\Gamma_B$라 하면 $[\Gamma,\gamma]$는 $\deg\gamma'$의 $\psi$-monomial을 decoration으로 갖는 $\Gamma_B$들의 class의 일차결합이므로 귀납법이 끝난다. 

    이제 $g\leq1$이면 $U_{g,n}$, $g\geq2$이면 $R^\ast(\overline{\mathcal{M}}_{g,n})$이 이루는 system이 [정의 1](#def1){: data-lid="ecb9k" }의 조건을 만족함을 보이자. $U_{g,n}$은 $1$을 포함하고, $[A,1]\cdot[B,1]$은 [정리 7](#thm7){: data-lid="2o53v" }에 의하여 $\psi$들의 polynomial을 decoration으로 갖는 class들의 합이므로 위의 결과에 의하여 $U_{g,n}$에 속한다. Genus가 $1$ 이하인 곡선으로의 clutching morphism의 source는 genus가 $1$ 이하인 factor로만 이루어지고, $\xi_\ast$는 $[\Gamma,1]$들을 그 배수로 옮긴다. $\pi_{n+1\ast}[\Gamma,1]$은 [명제 4](#prop4){: data-lid="22rr1" }의 증명의 첫째 경우에 $\pi_{v_0\ast}1=0$이고 둘째 경우에 $[\Gamma',1]$의 배수이다. 따라서 이 system은 조건을 만족하고, $R^\ast$의 최소성에 의하여 $g\leq1$일 때 $R^\ast(\overline{\mathcal{M}}_{g,n})=U_{g,n}$이다. 
:::

이제 $\overline{\mathcal{M}}_{1,1}$과 $\overline{\mathcal{M}}_{1,2}$에서 Chow ring 전체를 구하자. 두 stack은 weighted projective stack으로 나타나므로 다음의 계산을 사용한다. 

::: 보조정리 12
$w_1,\ldots,w_m$을 $\mathbb{K}$에서 가역인 양의 정수라 하고, $\mathbb{G}_m$이 $\mathbb{A}^m$에 $t\cdot(x_i)=(t^{w_i}x_i)$로 act할 때 $\mathcal{P}(w)=[(\mathbb{A}^m\setminus\{0\})/\mathbb{G}_m]$이라 하자. Weight $1$의 character에 대응하는 line bundle의 first Chern class를 $\mu$라 하면, $A^\ast(\mathcal{P}(w))_\mathbb{Q}$는 $1,\mu,\ldots,\mu^{m-1}$로 span된다. 두 weighted projective stack의 곱의 rational Chow group은 $\pr_1^\ast\mu_1^j\cdot\pr_2^\ast\mu_2^k$들로 span된다. 
:::
::: 증명
$(u_i)\mapsto(u_i^{w_i})$는 source의 $\mathbb{G}_m$이 weight $1$로 act할 때 equivariant이므로 finite surjective morphism $q:\mathbb{P}^{m-1}\rightarrow\mathcal{P}(w)$를 정의한다. 임의의 integral closed substack은 $\mathbb{P}^{m-1}$의 integral closed subscheme의 image이므로 rational Chow group에서 $q_\ast$는 전사이다. $q^\ast\mu$는 $\pm c_1(\mathcal{O}(1))$이므로 $A^\ast(\mathbb{P}^{m-1})_\mathbb{Q}$는 $q^\ast\mu^j$들로 span되고, projection formula에 의하여 $q_\ast q^\ast\mu^j=(\deg q)\mu^j$이다. 둘째 주장은 $q_1\times q_2$에 같은 논증을 적용하여 얻는다. 
:::

::: 명제 13
$\operatorname{char}\mathbb{K}\neq2,3$이라 하고, $\overline{\mathcal{M}}_{1,2}$에서 $D=D_{1,2}$라 하자. 

$$A^\ast(\overline{\mathcal{M}}_{1,1})_\mathbb{Q}=\mathbb{Q}[\lambda]/(\lambda^2),\qquad A^\ast(\overline{\mathcal{M}}_{1,2})_\mathbb{Q}=\mathbb{Q}[\lambda,D]/(\lambda^2,D^2+\lambda D)$$

이다. 특히 $n\leq2$이면 $R^\ast(\overline{\mathcal{M}}_{1,n})=A^\ast(\overline{\mathcal{M}}_{1,n})_\mathbb{Q}$이다. 
:::
::: 증명
[§타원곡선의 moduli stack, ⁋정리 2](/ko/math/moduli_of_curves/elliptic_curves#thm2){: data-lid="lnxk2" }에 의하여 $\overline{\mathcal{M}}_{1,1}\cong\mathcal{P}(4,6)$이고 $\mathbb{E}$는 weight $1$ 또는 $-1$의 character에 대응한다. 따라서 $\mu=\pm\lambda$이고 [보조정리 12](#lem12){: data-lid="v92rw" }에 의하여 $A^\ast(\overline{\mathcal{M}}_{1,1})_\mathbb{Q}$는 $1$과 $\lambda$로 span된다. $\int\lambda=1/24$이므로 $\lambda\neq0$이다. 

$\overline{\mathcal{M}}_{1,2}\cong\overline{\mathcal{C}}_{1,1}$이고 $D$는 section $\sigma_1$의 image이다. ([§Universal curve와 stabilization, ⁋정리 6](/ko/math/moduli_of_curves/universal_curves#thm6){: data-lid="uopq7" }) [§타원곡선의 moduli stack, ⁋명제 1](/ko/math/moduli_of_curves/elliptic_curves#prop1){: data-lid="corw1" }에 의하여 $\sigma_1$의 complement는 $(a,b)\neq(0,0)$이고 $y^2=x^3+ax+b$인 $(a,b,x,y)$들의 공간을 weight $(4,6,2,3)$의 $\mathbb{G}_m$으로 나눈 것이다. $b=y^2-x^3-ax$로 $b$를 소거하면 

$$\overline{\mathcal{M}}_{1,2}\setminus D\cong\bigl[\bigl(\mathbb{A}^3\setminus\{a=0,y^2=x^3\}\bigr)/\mathbb{G}_m\bigr]$$

이고, 여기서 $(a,x,y)$의 weight는 $(4,2,3)$이다. 이는 $\mathcal{P}(4,2,3)$의 open substack이고 $\mu$의 restriction은 $\pm\lambda$이다. [보조정리 12](#lem12){: data-lid="mg738" }와 localization sequence, 그리고 [§Hodge bundle과 tautological class, ⁋예시 4](/ko/math/moduli_of_curves/hodge_bundle#ex4){: data-lid="ktfxv" }의 $\lambda^2=0$에 의하여 $A^\ast(\overline{\mathcal{M}}_{1,2}\setminus D)_\mathbb{Q}$는 $1$과 $\lambda$로 span된다. $D\cong\overline{\mathcal{M}}_{1,1}$의 Chow group은 $1$과 $\lambda$로 span되고, 이들의 $\overline{\mathcal{M}}_{1,2}$로의 pushforward는 $D$와 $\lambda D$이다. 따라서 $A^\ast(\overline{\mathcal{M}}_{1,2})_\mathbb{Q}$는 $1,\lambda,D,\lambda D$로 span된다. 

$D\cong\overline{\mathcal{M}}_{1,1}$에서 $\sigma_1^\ast D=-\psi_1=-\lambda$이므로 $D^2=-\lambda D$이고, 적분은 

$$\int\lambda^2=0,\qquad\int\lambda D=\frac{1}{24},\qquad\int D^2=-\frac{1}{24}\tag{4}$$

이다. 따라서 $\lambda D\neq0$이고, $\lambda$와 $D$ 사이의 pairing의 determinant가 $0$이 아니므로 $\lambda$와 $D$는 일차독립이다. $\mathbb{Q}[\lambda,D]/(\lambda^2,D^2+\lambda D)$는 $1,\lambda,D,\lambda D$로 span되므로 $A^\ast(\overline{\mathcal{M}}_{1,2})_\mathbb{Q}$로의 homomorphism은 isomorphism이다. 
:::

::: 예시 14
$\overline{\mathcal{M}}_{1,2}$의 stable graph는 다음의 다섯 개이고, 왼쪽부터 codimension이 $0$, $1$, $1$, $2$, $2$이다. 원 안의 수는 vertex의 genus이고, 번호가 붙은 선은 leg이다. 

{% diagram Math/Moduli_of_Curves/Tautological_Rings-2.svg width="37.39em" alt="genus 1이고 leg가 둘인 다섯 stable graph" %}

$[\Theta_2,1]=\delta_0$, $[\Theta_3,1]=D$이고, $\Theta_2$, $\Theta_4$, $\Theta_5$의 automorphism group은 모두 order $2$이다. [명제 11](#prop11){: data-lid="xcjqj" }과 $\kappa_1=\pi_2^\ast\kappa_1+\psi_2$, $\kappa_2=\pi_2^\ast\kappa_2+\psi_2^2$에 의하여 

$$\delta_0=12\lambda,\qquad\psi_1=\psi_2=\lambda+D,\qquad\kappa_1=2\lambda+D,\qquad\kappa_2=(\lambda+D)^2=\lambda D$$

이다. 식 (4)를 사용하면 $\int\psi_1^2=\int\psi_1\psi_2=\int\kappa_2=1/24$과 $\int\kappa_1^2=3/24=1/8$을 얻는다. $\Theta_4$와 $\Theta_5$에 대응하는 $0$차원 stratum의 degree는 모두 $1/2$이고 $A^2(\overline{\mathcal{M}}_{1,2})_\mathbb{Q}$는 $1$차원이므로 $[\Theta_4,1]=[\Theta_5,1]=12\lambda D$이다. 

$\delta_0^2$을 [정리 7](#thm7){: data-lid="c311x" }로 계산하여 보자. $\Theta_2$ 위의 generic $(\Theta_2,\Theta_2)$-structure에서는 $E_A=E_B$이고, $\phi_A$와 $\phi_B$에 각각 loop의 두 half-edge를 바꾸는 선택이 있으므로 모두 $4$개이다. $\Theta_5$에서는 한 edge를 contract하면 $\Theta_2$를 얻으므로 $E_A$와 $E_B$는 서로 다른 한 edge이고, 이를 고르는 방법과 half-edge의 대응을 세면 $8$개이다. $\Theta_4$에서 loop를 contract하면 $\Theta_3$이므로 $E_A=E_B=\{\text{loop}\}$일 수밖에 없고, generic $(\Theta_2,\Theta_2)$-structure는 없다. 따라서 

$$\delta_0^2=\frac{4}{4}[\Theta_2,-\psi_\bullet-\psi_\star]+\frac{8}{4}[\Theta_5,1]$$

이다. $\int_{\overline{M}_{0,4}}\psi_\bullet=1$이므로 첫 항의 degree는 $\frac{1}{2}(-2)=-1$이고 둘째 항의 degree는 $2\cdot\frac{1}{2}=1$이다. 그 합 $0$은 $\delta_0^2=144\lambda^2=0$과 일치한다. 
:::

$\mathbb{K}=\mathbb{C}$일 때 Belorousski는 $n\leq10$이면 $A^\ast(\overline{\mathcal{M}}_{1,n})_\mathbb{Q}=R^\ast(\overline{\mathcal{M}}_{1,n})$임을 보였다. $n\geq11$이면 이는 성립하지 않는다. Weight $12$의 cusp form으로부터 $\overline{\mathcal{M}}_{1,11}$ 위의 $0$이 아닌 holomorphic $11$-form을 얻고, 이를 pullback하면 $n\geq11$일 때 $H^{11,0}(\overline{\mathcal{M}}_{1,n})\neq0$이기 때문이다. 양의 degree의 holomorphic form이 존재하면 $0$차원 cycle의 rational Chow group은 무한차원이므로, 유한차원인 $R^\ast(\overline{\mathcal{M}}_{1,n})$은 $A^\ast(\overline{\mathcal{M}}_{1,n})_\mathbb{Q}$ 전체일 수 없다. 특히 이 때 $\overline{\mathcal{M}}_{1,n}$의 한 점의 class는 점의 선택에 의존한다. 한편 tautological class는 짝수 degree의 cohomology에 놓이므로 홀수 degree의 cohomology는 tautological class로 나타낼 수 없다. Petersen은 모든 $n$에 대하여 $R^\ast(\overline{\mathcal{M}}_{1,n})$이 짝수 degree의 cohomology 전체와 isomorphic함을 보였다. 우리는 이 결과들을 진술만 한다. 

## Genus가 2인 경우

$\overline{\mathcal{M}}_2$의 Chow ring은 Mumford가 계산하였다. 앞 절과 같이 generator를 구한 뒤 적분으로 관계식을 확인한다. Stable graph $\Gamma_1,\ldots,\Gamma_7$은 [§Stable curve, ⁋예시 12](/ko/math/moduli_of_curves/stable_curves#ex12){: data-lid="rfdzz" }의 것이다. 

::: 명제 15 (Mumford)
$\operatorname{char}\mathbb{K}\neq2,3$이면 

$$R^\ast(\overline{\mathcal{M}}_2)=A^\ast(\overline{\mathcal{M}}_2)_\mathbb{Q}=\mathbb{Q}[\lambda,\delta_1]/(\delta_1^2+\lambda\delta_1,5\lambda^3-\lambda^2\delta_1)$$

이다. Degree $0,1,2,3$ 성분의 차원은 $1,2,2,1$이고, $0\leq j\leq3$에 대하여 degree $j$와 $3-j$ 성분 사이의 곱의 적분은 perfect pairing이다. 
:::
::: 증명
$\mathcal{U}=\overline{\mathcal{M}}_2\setminus\Delta_1$이라 하자. 우선 $A^\ast(\mathcal{U})_\mathbb{Q}$가 $\lambda$의 거듭제곱들로 span됨을 보이자. [§Genus 2 곡선의 moduli, ⁋정리 2](/ko/math/moduli_of_curves/genus_two_curves#thm2){: data-lid="a5bj0" }에 의하여 $\mathcal{U}$ 위의 $\mathbb{E}$의 basis들의 torsor는 affine space의 open subscheme $V_6^{\leq2}$이다. $h:P\rightarrow\overline{\mathcal{M}}_2$를 $k=4$에 대한 [§Mumford의 공식, ⁋보조정리 1](/ko/math/moduli_of_curves/mumford_formula#lem1){: data-lid="8cimh" }의 morphism이라 하고 $X=h^{-1}(\mathcal{U})$라 하자. $X$는 $\mathcal{U}$ 위의 vector bundle에서 codimension이 $4$보다 큰 closed subset을 제외한 것이므로 $j\leq4$이면 $A^j(\mathcal{U})_\mathbb{Q}\cong A^j(X)_\mathbb{Q}$이다. $X$ 위의 $\mathbb{E}$의 basis들의 torsor $F$는 같은 방식으로 $V_6^{\leq2}$ 위의 vector bundle로부터 얻어지므로 $1\leq j\leq4$이면 $A^j(F)_\mathbb{Q}\cong A^j(V_6^{\leq2})_\mathbb{Q}=0$이다. 

$p:Y\rightarrow X$를 $\mathbb{E}$의 rank $1$ subbundle들의 projective bundle, $\mathcal{L}\subseteq p^\ast\mathbb{E}$를 universal subbundle, $\mathcal{Q}=p^\ast\mathbb{E}/\mathcal{L}$이라 하고 $x_1=c_1(\mathcal{L})$, $x_2=c_1(\mathcal{Q})$라 하자. $\mathcal{L}$과 $\mathcal{Q}$의 generator의 짝들의 공간을 $Y'\rightarrow Y$라 하면, 이는 두 line bundle에서 차례로 zero section을 제외한 것이므로 localization sequence에 의하여 $A^\ast(Y')_\mathbb{Q}\cong A^\ast(Y)_\mathbb{Q}/(x_1,x_2)$이다. $\mathbb{E}$의 basis $(e_1,e_2)$에 $e_1$로 생성되는 subbundle과 $e_1$, $e_2$의 class를 대응시키는 $F\rightarrow Y'$은 $\mathcal{L}$의 torsor이고, extension $0\rightarrow\mathcal{L}\rightarrow p^\ast\mathbb{E}\rightarrow\mathcal{Q}\cong\mathcal{O}\rightarrow0$이 정의하는 affine bundle이다. [\[교차이론\] §사영다발과 벡터다발의 Chow group, ⁋정리 6](/ko/math/intersection_theory/projective_bundles#thm6){: data-lid="wwrgc" } 다음에서 보았듯이 그 pullback은 Chow group의 isomorphism이므로, $1\leq j\leq4$이면 $A^j(Y')_\mathbb{Q}=0$이다. 따라서 이러한 $j$에 대하여 $A^j(Y)_\mathbb{Q}=x_1A^{j-1}(Y)_\mathbb{Q}+x_2A^{j-1}(Y)_\mathbb{Q}$이고, $V_6^{\leq2}$가 irreducible이므로 $Y$도 그러하여 $A^0(Y)_\mathbb{Q}=\mathbb{Q}$이다. 즉 $A^j(Y)_\mathbb{Q}$는 $x_1,x_2$의 polynomial들로 span된다. $j\leq3$이고 $\alpha\in A^j(X)_\mathbb{Q}$이면 $p_\ast x_1=-1$이므로 $\alpha=-p_\ast(x_1p^\ast\alpha)$이다. $x_1+x_2=p^\ast\lambda_1$, $x_1x_2=p^\ast\lambda_2$이므로 $x_1,x_2$의 polynomial은 $p^\ast f_0+x_1p^\ast f_1$의 꼴이고, 여기서 $f_0,f_1$은 $\lambda_1,\lambda_2$의 polynomial이다. 그 pushforward는 $-f_1$이므로 $\alpha$는 $\lambda_1,\lambda_2$의 polynomial이다. [§Mumford의 공식, ⁋따름정리 9](/ko/math/moduli_of_curves/mumford_formula#cor9){: data-lid="ahno1" }에 의하여 $\lambda_2=\lambda^2/2$이므로 원하는 결과를 얻는다. 

$\xi_1:\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}\rightarrow\Delta_1$은 finite surjective이므로 $\Delta_1$의 rational Chow group은 source의 Chow group의 image이다. $\ell_j=\pr_j^\ast\lambda$라 하면 [보조정리 12](#lem12){: data-lid="oqc7k" }에 의하여 source의 Chow group은 $1,\ell_1,\ell_2,\ell_1\ell_2$로 span된다. [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="29w5r" }에 의하여 $\xi_1^\ast\lambda=\ell_1+\ell_2$이고 $\ell_j^2=0$이므로 $\xi_1^\ast\lambda^2=2\ell_1\ell_2$이다. 두 factor를 바꾸는 것은 $\xi_1$을 바꾸지 않고 $\xi_{1\ast}1=2\delta_1$이므로 

$$\xi_{1\ast}\ell_1=\xi_{1\ast}\ell_2=\lambda\delta_1,\qquad\xi_{1\ast}(\ell_1\ell_2)=\lambda^2\delta_1$$

이다. 이상에서 $A^\ast(\overline{\mathcal{M}}_2)_\mathbb{Q}$는 $\lambda^j$ ($0\leq j\leq3$)와 $\delta_1,\lambda\delta_1,\lambda^2\delta_1$로 span된다. 이들은 모두 tautological이므로 첫째 등식을 얻는다. 

관계식을 구하자. [§Boundary의 stratification, ⁋예시 11](/ko/math/moduli_of_curves/boundary_strata#ex11){: data-lid="thfe7" }에 의하여 $\xi_1^\ast\delta_1=-\ell_1-\ell_2=-\xi_1^\ast\lambda$이므로 $\delta_1^2=\frac{1}{2}\xi_{1\ast}\xi_1^\ast\delta_1=-\lambda\delta_1$이다. $\xi_0:\overline{\mathcal{M}}_{1,2}\rightarrow\overline{\mathcal{M}}_2$에 대하여 $\xi_0^\ast\lambda=\lambda$이고 $\overline{\mathcal{M}}_{1,2}$에서 $\lambda^2=0$이므로 $\lambda^2\delta_0=0$이다. [§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="u9tlv" }의 $\delta_0=10\lambda-2\delta_1$을 대입하면 $5\lambda^3=\lambda^2\delta_1$이다. 

우변의 ring을 $Q^\ast$라 하면 $Q^2$는 $\lambda^2,\lambda\delta_1$로, $Q^3$은 $\lambda^3$으로 span되고, $\lambda^4=\frac{1}{5}\lambda^3\delta_1$, $5\lambda^3\delta_1=\lambda^2\delta_1^2=-\lambda^3\delta_1$이므로 $Q^4=0$이다. 한편 [§Mumford의 공식, ⁋예시 12](/ko/math/moduli_of_curves/mumford_formula#ex12){: data-lid="3iz2u" }의 $\int\lambda^3=1/2880$과 위의 관계식으로부터 

$$\int\lambda^3=\frac{1}{2880},\qquad\int\lambda^2\delta_1=\frac{1}{576},\qquad\int\lambda\delta_1^2=-\frac{1}{576},\qquad\int\delta_1^3=\frac{1}{576}\tag{5}$$

이다. $(\lambda,\delta_1)$과 $(\lambda^2,\lambda\delta_1)$ 사이의 pairing의 determinant는 $-\frac{1}{2880\cdot576}-\frac{1}{576^2}\neq0$이므로, 전사인 $Q^\ast\rightarrow A^\ast(\overline{\mathcal{M}}_2)_\mathbb{Q}$는 단사이고 pairing은 perfect이다. 
:::

따라서 $\overline{\mathcal{M}}_2$의 모든 decorated stratum class는 다른 class들과의 곱의 적분으로 정해지고, $\lambda$와 $\delta_1$의 polynomial로 나타난다. 

::: 예시 16
$\operatorname{char}\mathbb{K}\neq2,3$이라 하자. $\kappa_1=2\lambda+\delta_1$이다. $\kappa_2=a\lambda^2+b\lambda\delta_1$이라 하자. [§Hodge bundle과 tautological class, ⁋명제 10](/ko/math/moduli_of_curves/hodge_bundle#prop10){: data-lid="vfjl5" }에 의하여 $\xi_1^\ast\kappa_2=\pr_1^\ast\kappa_2+\pr_2^\ast\kappa_2=0$이므로 $\int\kappa_2\delta_1=0$이고, 식 (5)로부터 $a=b$이다. [예시 14](#ex14){: data-lid="4a3m1" }에 의하여 $\int\kappa_2\delta_0=\frac{1}{2}\int_{\overline{\mathcal{M}}_{1,2}}\kappa_2=1/48$이고 $\lambda^2\delta_0=0$, $\int\lambda\delta_1\delta_0=\int\lambda\delta_1(10\lambda-2\delta_1)=12/576=1/48$이므로 $b=1$이다. 즉 

$$\kappa_1=2\lambda+\delta_1,\qquad\kappa_2=\lambda^2+\lambda\delta_1$$

이다. 

Codimension $2$의 strata를 구하자. $\Gamma_5$는 genus $1$의 vertex와 loop를 갖는 genus $0$의 vertex를 이은 graph이고, $\Gamma_4$는 genus $0$의 vertex에 loop가 둘 붙은 graph이다. $\Gamma_5$에서 loop를 contract하면 $\Gamma_3$, 두 vertex를 잇는 edge를 contract하면 $\Gamma_2$이므로 $\Gamma_5$ 위의 generic $(\Gamma_2,\Gamma_3)$-structure는 $2\cdot2$개이고, 다른 graph에는 generic $(\Gamma_2,\Gamma_3)$-structure가 없다. 따라서 [정리 7](#thm7){: data-lid="iqqgq" }에 의하여 

$$[\Gamma_5,1]=\delta_0\delta_1=(10\lambda-2\delta_1)\delta_1=12\lambda\delta_1$$

이다. $\delta_0^2$에는 $\Gamma_2$ 위의 $4$개와 $\Gamma_4$ 위의 $8$개의 structure가 기여하므로 $\delta_0^2=-[\Gamma_2,\psi_\bullet+\psi_\star]+2[\Gamma_4,1]$이다. $\overline{\mathcal{M}}_{1,2}$에서 $\psi_\bullet+\psi_\star=\frac{1}{6}\delta_0+2D$이고, $\xi_0$을 따라 $\overline{\mathcal{M}}_{1,2}$의 $\delta_0$과 $D$를 pushforward한 것은 각각 $\frac{8}{2}[\Gamma_4,1]$과 $2[\Gamma_5,1]$이다. 따라서 $[\Gamma_2,\psi_\bullet+\psi_\star]=\frac{1}{3}[\Gamma_4,1]+2[\Gamma_5,1]$이고 

$$\delta_0^2=\frac{5}{3}[\Gamma_4,1]-2[\Gamma_5,1],\qquad[\Gamma_4,1]=60\lambda^2-12\lambda\delta_1$$

이다. 이를 더하면 $\lambda^2=\frac{1}{60}\bigl([\Gamma_4,1]+[\Gamma_5,1]\bigr)$이다. 

$\lambda,\delta_0,\delta_1$의 나머지 적분은 식 (5)와 $\delta_0=10\lambda-2\delta_1$로부터 

$$\begin{aligned}\int\lambda^2\delta_0&=0,&\int\lambda\delta_0\delta_1&=\frac{1}{48},&\int\lambda\delta_0^2&=-\frac{1}{24},\\\int\delta_0^3&=-\frac{11}{12},&\int\delta_0^2\delta_1&=\frac{1}{4},&\int\delta_0\delta_1^2&=-\frac{1}{48}\end{aligned}$$

이다. $0$차원 stratum의 degree는 $\int[\Gamma_6,1]=1/12$과 $\int[\Gamma_7,1]=1/8$이고, $\int[\Gamma_4,1]\cdot\delta_1=1/8$은 뒤의 것과 일치한다. 
:::

## Smooth curve의 moduli

Boundary를 제외하면 tautological ring은 더 단순해진다. 

::: 정의 17
$g\geq2$에 대하여, $R^\ast(\overline{\mathcal{M}}_g)$의 $A^\ast(\mathcal{M}_g)_\mathbb{Q}$로의 image를 $R^\ast(\mathcal{M}_g)$로 적고 $\mathcal{M}_g$의 *tautological ring*이라 부른다. 
:::

::: 명제 18
$g\geq2$라 하자. 

1. $R^\ast(\mathcal{M}_g)$는 $\mathbb{Q}$-algebra로서 $\kappa_1,\kappa_2,\ldots$의 restriction으로 생성된다. 
2. $\alpha\in A^{g-2}(\mathcal{M}_g)_\mathbb{Q}$에 대하여 그 extension $\overline{\alpha}\in A^{g-2}(\overline{\mathcal{M}}_g)_\mathbb{Q}$를 택하면 

    $$\epsilon(\alpha)=\int_{\overline{\mathcal{M}}_g}\overline{\alpha}\lambda_g\lambda_{g-1}$$

    은 $\overline{\alpha}$의 선택에 의존하지 않는다. 
:::
::: 증명
1. $E(\Gamma)\neq\emptyset$이면 $\xi_\Gamma$의 image는 boundary에 포함되므로 $[\Gamma,\gamma]$의 $\mathcal{M}_g$로의 restriction은 $0$이다. $n=0$이므로 edge가 없는 graph의 decoration은 $\kappa_a$들의 monomial이다. 따라서 [정리 8](#thm8){: data-lid="manxl" }로부터 원하는 결과를 얻는다. 
2. $\overline{\alpha}$의 존재와, 두 extension의 차가 $\Delta$에 support를 갖는 cycle이라는 것은 localization sequence에서 나온다. Edge가 하나인 graph들의 clutching morphism은 finite이고 함께 $\Delta$ 위로 전사이므로, 이러한 차는 $\xi_\ast\beta$들의 합이다. 따라서 각 clutching morphism에 대하여 $\xi^\ast(\lambda_g\lambda_{g-1})=0$임을 보이면 된다. $\Delta_0$에 대해서는 [§Hodge bundle과 tautological class, ⁋따름정리 3](/ko/math/moduli_of_curves/hodge_bundle#cor3){: data-lid="osuwv" }에 의하여 $\xi^\ast\lambda_g=0$이다. $\Delta_i$에 대해서는 두 factor의 Hodge bundle의 Chern class를 $\lambda'_j$, $\lambda''_j$로 적으면 같은 따름정리에 의하여 

    $$\xi^\ast(\lambda_g\lambda_{g-1})=\lambda'_i\lambda''_{g-i}\bigl(\lambda'_{i-1}\lambda''_{g-i}+\lambda'_i\lambda''_{g-i-1}\bigr)$$

    이다. [§Mumford의 공식, ⁋따름정리 9](/ko/math/moduli_of_curves/mumford_formula#cor9){: data-lid="z4swv" }에 의하여 $(\lambda'_i)^2=0$이고 $(\lambda''_{g-i})^2=0$이므로 이는 $0$이다. 
:::

$\operatorname{char}\mathbb{K}\neq2,3$이고 $g=2$이면 [명제 15](#prop15){: data-lid="xww6q" }와 $10\lambda=\delta_0+2\delta_1$에 의하여 $\lambda$와 $\delta_1$은 모두 $\mathcal{M}_2$에서 $0$이므로 $R^\ast(\mathcal{M}_2)=A^\ast(\mathcal{M}_2)_\mathbb{Q}=\mathbb{Q}$이다. $\dim\mathcal{M}_g=3g-3$이지만 $R^\ast(\mathcal{M}_g)$는 이보다 훨씬 낮은 degree에서 끝난다. 이 절의 나머지에서 $\mathbb{K}=\mathbb{C}$라 하고, 다음의 결과를 증명 없이 받아들인다. 

::: 정리 19 (Looijenga)
$g\geq2$라 하자. $j>g-2$이면 $R^j(\mathcal{M}_g)=0$이고, $R^{g-2}(\mathcal{M}_g)$의 차원은 $1$ 이하이다. 
:::

$R^{g-2}(\mathcal{M}_g)$가 $0$이 아니라는 것은 [명제 18](#prop18){: data-lid="qg514" }의 $\epsilon$으로 확인된다. Faber와 Pandharipande는 Hodge bundle에 대한 적분으로부터 

$$\epsilon(\kappa_{g-2})=\int_{\overline{\mathcal{M}}_g}\kappa_{g-2}\lambda_g\lambda_{g-1}=\frac{1}{2^{2g-1}(2g-1)!!}\frac{\lvert B_{2g}\rvert}{2g}\neq0\tag{6}$$

을 얻었다. 따라서 $R^{g-2}(\mathcal{M}_g)\cong\mathbb{Q}$이고 $\kappa_{g-2}$가 이를 생성한다. $g=2$이면 $\kappa_0=2$이고, 식 (6)의 우변은 $\frac{1}{8\cdot3}\cdot\frac{1}{30}\cdot\frac{1}{4}=\frac{1}{2880}$으로 [§Mumford의 공식, ⁋예시 12](/ko/math/moduli_of_curves/mumford_formula#ex12){: data-lid="v9aes" }의 $\int\lambda_1\lambda_2=1/5760$의 두 배이다. 

한편 $3j\leq g-1$이면 [§모듈라이 공간의 stable cohomology, ⁋정리 13](/ko/math/moduli_of_curves/stable_cohomology#thm13){: data-lid="2b4fu" }에 의하여 $\kappa$들의 degree $j$인 monomial들은 $R^j(\mathcal{M}_g)$에서 일차독립이고, [§모듈라이 공간의 stable cohomology, ⁋따름정리 20](/ko/math/moduli_of_curves/stable_cohomology#cor20){: data-lid="rojf3" }에 의하여 cycle class map은 isomorphism $R^j(\mathcal{M}_g)\cong H^{2j}(M_g;\mathbb{Q})$를 준다. 

Faber는 낮은 genus에서의 계산을 바탕으로 $R^\ast(\mathcal{M}_g)$의 구조를 추정하였다. 첫째 부분은 $\kappa_1,\ldots,\kappa_{\lfloor g/3\rfloor}$이 $R^\ast(\mathcal{M}_g)$를 생성하고 이들 사이에 degree $\lfloor g/3\rfloor$ 이하의 관계식이 없다는 것이다. 둘째 부분은 degree $g-2$에서 $\kappa$들의 monomial이 $\kappa_{g-2}$의 어떤 배수인지를 주는 명시적인 식이다. 셋째 부분은 임의의 $0\leq j\leq g-2$에 대하여 

$$R^j(\mathcal{M}_g)\times R^{g-2-j}(\mathcal{M}_g)\rightarrow R^{g-2}(\mathcal{M}_g)\cong\mathbb{Q}$$

가 perfect pairing이라는 것이다. 이는 $R^\ast(\mathcal{M}_g)$가 $g-2$차원 smooth projective variety의 cohomology ring과 같은 모양을 가진다는 뜻이다. 

앞의 두 부분은 증명되어 있다. Generator에 대한 주장은 Morita가 cohomology에서, Ionel이 Chow ring에서 증명하였고, 낮은 degree에 관계식이 없다는 것은 $\mathcal{M}_g$의 cohomology의 stability에 대한 Boldsen의 결과로부터 나온다. 둘째 부분은 Getzler와 Pandharipande가 $\mathbb{P}^2$의 Virasoro constraint로부터 유도하였고, 필요한 Virasoro constraint는 Givental이 증명하였다. 셋째 부분은 이들과 다르다. Faber는 $g\leq23$에서 이를 확인하였으나, Pixton은 2026년 9월의 preprint [Pix]에서 $g=25$일 때 셋째 부분이 성립하지 않음을 보였다. 같은 preprint에 의하면 이로부터 $g=25$일 때 $\kappa$들 사이의 관계식은 모두 Faber–Zagier 관계식으로부터 나온다는 것도 얻어진다. Faber–Zagier 관계식들이 임의의 $g$에 대하여 Chow ring에서 성립한다는 것은 Pandharipande와 Pixton이 증명하였다. 

$R^\ast(\overline{\mathcal{M}}_{g,n})$에 대해서도 degree $3g-3+n$으로의 곱이 perfect pairing인지를 물을 수 있다. $g=0$이면 [명제 10](#prop10){: data-lid="phqbx" }과 $\overline{M}_{0,n}$의 Poincaré duality로부터, $g=1$이면 Petersen의 결과로부터 그러하고, $\overline{\mathcal{M}}_2$에서는 [명제 15](#prop15){: data-lid="rcn7v" }에서 확인하였다. 그러나 Petersen과 Tommasi는 $g=2$일 때 이것이 성립하지 않는 $n\leq20$이 존재함을 보였고, Canning은 $g\geq2$이고 $2g+n\geq24$이면 언제나 성립하지 않음을 보였다. 즉 [명제 15](#prop15){: data-lid="big92" } 다음에서와 같이 적분만으로 tautological class 사이의 관계식을 모두 찾는 방법은 일반적인 $(g,n)$에서는 충분하지 않다. 

---

**참고문헌**

**[Mum]** D. Mumford, *Towards an enumerative geometry of the moduli space of curves*, Arithmetic and Geometry, Vol. II, Birkhäuser, 1983.  
**[GP]** T. Graber, R. Pandharipande, *Constructions of nontautological classes on moduli spaces of curves*, Michigan Mathematical Journal, 2003.  
**[Kee]** S. Keel, *Intersection theory of moduli space of stable n-pointed curves of genus zero*, Transactions of the American Mathematical Society, 1992.  
**[Loo]** E. Looijenga, *On the tautological ring of $\mathcal{M}_g$*, Inventiones Mathematicae, 1995.  
**[Fab]** C. Faber, *A conjectural description of the tautological ring of the moduli space of curves*, Moduli of Curves and Abelian Varieties, Vieweg, 1999.  
**[FP]** C. Faber, R. Pandharipande, *Logarithmic series and Hodge integrals in the tautological ring*, Michigan Mathematical Journal, 2000.  
**[Pet]** D. Petersen, *The structure of the tautological ring in genus one*, Duke Mathematical Journal, 2014.  
**[Pix]** A. Pixton, *The tautological ring of $\mathcal{M}_{25}$ is not Gorenstein*, arXiv:2609.15949, 2026.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
