---
title: "Borel subgroup"
description: "근계의 구조를 통해 semisimple Lie algebra를 Dynkin diagram으로 분류하고, 이 분류에서 자연스럽게 등장하는 flag variety의 기하학적 성질을 다룬다."
excerpt: "Dynkin diagram, ADE 분류, 그리고 flag variety"

categories: [Math / Lie Theory]
permalink: /ko/math/lie_theory/borel_subgroup
sidebar: 
    nav: "Lie_theory-ko"

date: 2026-02-28
weight: 6

---

[§근계](/ko/math/lie_theory/root_systems){: data-lid="xb591" }에서 우리는 semisimple Lie algebra $\mathfrak{g}$의 root system $\Phi$를 정의하고, 그 대칭성을 Weyl group이 포착한다는 것을 확인하였다. 또한 [§원환면의 작용](/ko/math/lie_theory/torus_action){: data-lid="c6stl" }에서 compact Lie group $G$의 maximal torus $T$와 Weyl group $W=N(T)/T$의 관계를 살펴보았다. 이 글에서는 root system의 구조를 통해 Lie algebra를 분류하고, 이로부터 자연스럽게 등장하는 기하적 대상인 flag variety를 소개한다.

## Dynkin diagram

Root system $\Phi$의 구조는 simple root들 사이의 관계로 완전히 결정된다. [§근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="kpxp1" }에서 정의한 Cartan matrix는 이 관계를 행렬로 표현한 것이지만, 시각화를 통해 root system의 구조를 더 직관적으로 파악할 수 있다.

::: 정의 1
Root system $\Phi$와 simple root들의 모임 $\Delta=\{\alpha_1,\ldots,\alpha_l\}$에 대하여, $\Phi$의 *Dynkin diagram<sub>딘킨 도표</sub>*은 다음과 같이 정의되는 그래프이다.

1. 각 simple root $\alpha_i$에 대해 하나의 vertex를 둔다.
2. 두 vertex $\alpha_i$, $\alpha_j$ ($i\neq j$) 사이에 $\langle\alpha_i,\alpha_j\rangle\langle\alpha_j,\alpha_i\rangle$개의 edge를 둔다.
3. 만일 $\lvert\alpha_i\rvert\neq\lvert\alpha_j\rvert$라면, 더 짧은 root를 향하는 arrow를 edge에 추가한다.
:::

Cartan matrix $A=(a_{ij})$에서 $a_{ij}=\langle\alpha_i,\alpha_j\rangle$이므로, Dynkin diagram은 Cartan matrix의 정보를 그래프로 표현한 것이라 생각할 수 있다. [§근계](/ko/math/lie_theory/root_systems){: data-lid="afsuo" }에서 살펴본 것과 같이 $a_{ij}\leq 0$이고 $a_{ij}=0$인 것은 $a_{ji}=0$인 것과 동치이므로, edge의 개수는 대칭적으로 결정된다. 또한 $a_{ij}\in\{0,-1,-2,-3\}$이므로 두 vertex 사이의 edge는 최대 3개이다.

::: 예시 2
[§근계, ⁋예시 13](/ko/math/lie_theory/root_systems#ex13){: data-lid="pq5pt" }의 $\Phi(A_n)$을 생각하자. Simple root는 $\alpha_i=e_i-e_{i+1}$ ($1\leq i\leq n$)로 선택할 수 있다. 이들 사이의 내적을 계산하면

$$(\alpha_i,\alpha_j)=\begin{cases}2 & i=j\\ -1 & \lvert i-j\rvert=1\\ 0 & \text{otherwise}\end{cases}$$

이므로 $\langle\alpha_i,\alpha_j\rangle$은 $i=j$일 때 $2$, $\lvert i-j\rvert=1$일 때 $-1$, 그 외에는 $0$이다. 따라서 Dynkin diagram은 $n$개의 vertex가 chain으로 연결된 형태이며, 모든 root의 길이가 같으므로 arrow는 없다.
:::

Dynkin diagram의 핵심 성질은 다음과 같다.

::: 명제 3
Dynkin diagram은 연결되어 있거나, connected component들의 disjoint union으로 나타난다. 각 connected component는 irreducible root system에 대응한다.
:::
::: 증명
Dynkin diagram의 connected component들은 simple root들의 partition $\Delta=\Delta_1\sqcup\cdots\sqcup\Delta_k$를 정의한다. 각 $\Delta_i$로 생성되는 root subsystem $\Phi_i$를 생각하면, [정의 1](#def1){: data-lid="e4jzo" }에 의하여 서로 다른 $\Delta_i$에 속한 root들은 orthogonal이다. 따라서 $\Phi=\Phi_1\sqcup\cdots\sqcup\Phi_k$이고, 각 $\Phi_i$는 irreducible이다.

역으로 irreducible root system의 Dynkin diagram이 연결되어 있지 않다면 위의 논증에 의해 reducible이 되어 모순이다.
:::

::: 명제 4
Dynkin diagram에 cycle이 존재하지 않는다. 즉, Dynkin diagram은 항상 tree 혹은 forest이다.
:::
::: 증명
귀류법으로 cycle $\alpha_{i_1},\ldots,\alpha_{i_k}=\alpha_{i_1}$이 존재한다 하자. Cycle 내의 edge 개수는 $k-1$이며, 각 edge에 대해 $\langle\alpha_{i_j},\alpha_{i_{j+1}}\rangle\neq 0$이고 따라서 $\langle\alpha_{i_j},\alpha_{i_{j+1}}\rangle\leq -1$이다.

이제 각 $j$에 대하여 $e_j=\alpha_{i_j}/\lvert\alpha_{i_j}\rvert$라 하고 $e=\sum_{j=1}^{k-1}e_j$를 생각하자. 그럼

$$(e,e)=\sum_{j=1}^{k-1}(e_j,e_j)+2\sum_{j<\ell}(e_j,e_\ell)$$

이다. 여기서 $(e_j,e_j)=1$이고, edge로 연결된 $e_j,e_\ell$에 대해서는 $(e_j,e_\ell)<0$이고 $4(e_j,e_\ell)^2=\langle\alpha_{i_j},\alpha_{i_\ell}\rangle\langle\alpha_{i_\ell},\alpha_{i_j}\rangle\geq 1$이므로 $2(e_j,e_\ell)\leq -1$이다. Cycle이므로 각 $\alpha_{i_j}$는 정확히 두 개의 이웃과 연결되어 있고, 따라서

$$(e,e)\leq (k-1)-(k-1)=0$$

이다. 이는 inner product의 positive-definiteness에 모순이다.
:::

::: 명제 5
Dynkin diagram에서 한 vertex에서 나가는 edge의 총 개수는 $4$보다 작다. 즉, 임의의 simple root $\alpha$에 대하여

$$\sum_{\beta\in\Delta,\beta\neq\alpha}\langle\alpha,\beta\rangle\langle\beta,\alpha\rangle<4$$

이다.
:::
::: 증명
$\alpha$와 이웃한 simple root들 $\beta_1,\ldots,\beta_m$을 생각하자. 만일 서로 다른 $\beta_i$, $\beta_j$가 edge로 연결되어 있다면 $\alpha,\beta_i,\beta_j$가 cycle을 이루므로, [명제 4](#prop4){: data-lid="yziho" }에 의하여 $\beta_i$들은 서로 orthogonal이다. 

이제 $e_0=\alpha/\lvert\alpha\rvert$, $e_i=\beta_i/\lvert\beta_i\rvert$라 하면 $e_1,\ldots,e_m$은 orthonormal이고, simple root들의 linear independence에 의해 $e_0$는 이들의 span에 속하지 않으므로 Bessel inequality에 의해 $\sum_{i=1}^m(e_0,e_i)^2<(e_0,e_0)=1$이다. 그런데 $\langle\alpha,\beta_i\rangle\langle\beta_i,\alpha\rangle=4(e_0,e_i)^2$이므로 총합은 $4$보다 작다.
:::

## ADE 분류

이제 irreducible root system의 분류를 살펴보자. 앞선 명제들로부터 Dynkin diagram의 가능한 형태가 크게 제한된다.

::: 정리 6
Irreducible root system의 Dynkin diagram은 다음 type들 중 하나이다.

1. **Classical types:**
   - $A_n$ ($n\geq 1$): $n$개의 vertex가 chain으로 연결
   - $B_n$ ($n\geq 2$): $A_{n-1}$의 한쪽 끝에 vertex 하나를 double edge로 붙이고 arrow 추가
   - $C_n$ ($n\geq 3$): $A_{n-1}$의 한쪽 끝에 vertex 하나를 double edge로 붙이고 반대 방향 arrow 추가
   - $D_n$ ($n\geq 4$): $A_{n-1}$의 한쪽 끝에서 분기

2. **Exceptional types:**
   - $E_6, E_7, E_8$: 각각 6, 7, 8개의 vertex를 갖는 특별한 형태
   - $F_4$: 4개의 vertex, 중간에 double edge
   - $G_2$: 2개의 vertex, triple edge
:::

이들 중 길이가 다른 root를 갖는 $B_n,C_n,F_4,G_2$의 Dynkin diagram은 다음과 같다. Arrow는 더 짧은 root를 향하므로, $A_{n-1}$의 한쪽 끝에 붙인 vertex는 $B_n$에서는 짧은 root이고 $C_n$에서는 긴 root이다.

{% diagram Math/Lie_Theory/Borel_Subgroup-1.svg width="32.30em" alt="B_n, C_n, F_4, G_2의 Dynkin diagram" %}

이 분류의 증명은 Dynkin diagram이 만족해야 할 조건들을 체계적으로 분석하는 것으로 이루어진다. 핵심 아이디어는 다음과 같다.

1. **Cycle이 없으므로** tree 형태여야 한다.
2. **Branching이 제한적이므로** 가능한 형태가 한정된다.
3. **Edge 개수의 제약으로부터** double edge와 triple edge의 위치가 결정된다.

자세한 증명은 생략하지만, 정리의 내용을 이해하는 데 있어 중요한 것은 각 type이 어떤 특징을 갖는지 아는 것이다.

::: 예시 7
각 type에 대응하는 classical Lie algebra는 다음과 같다.

| Type | Lie algebra | Dimension |
|------|-------------|-----------|
| $A_n$ | $\mathfrak{sl}(n+1,\mathbb{C})$ | $n(n+2)$ |
| $B_n$ | $\mathfrak{so}(2n+1,\mathbb{C})$ | $n(2n+1)$ |
| $C_n$ | $\mathfrak{sp}(2n,\mathbb{C})$ | $n(2n+1)$ |
| $D_n$ | $\mathfrak{so}(2n,\mathbb{C})$ | $n(2n-1)$ |

Exceptional type들 $E_6, E_7, E_8, F_4, G_2$에 대응하는 Lie algebra들은 classical matrix algebra로 실현되지 않는다. 이들의 dimension은 각각 $78, 133, 248, 52, 14$이다.
:::

### Simply-laced root system

모든 root의 길이가 같은 root system을 *simply-laced*라 부른다. 이들은 특별한 성질을 갖는다.

::: 정의 8
Root system $\Phi$가 *simply-laced*라는 것은 모든 $\alpha,\beta\in\Phi$에 대해 $\lvert\alpha\rvert=\lvert\beta\rvert$인 것이다. $\Phi$가 irreducible인 경우, 이는 Dynkin diagram에 double edge나 triple edge가 없는 것과 동치이다.
:::

Simply-laced root system은 정확히 $A_n$, $D_n$, $E_6$, $E_7$, $E_8$ type이며, 이들을 통칭하여 *ADE type*이라 부른다. ADE type은 다양한 수학적 상황에서 등장한다. 가령 du Val singularity의 분류, Platonic solid의 symmetry group, 그리고 2차원 conformal field theory 등에서 ADE pattern이 나타난다.

이들의 Dynkin diagram은 다음과 같다. 모두 single edge만으로 이루어지며, $A_n$은 chain, $D_n$은 한쪽 끝에서 갈라지는 fork, 그리고 $E_6,E_7,E_8$은 세 갈래가 한 vertex에서 만나는 형태를 갖는다.

{% diagram Math/Lie_Theory/Borel_Subgroup-2.svg width="25.17em" alt="ADE type Dynkin diagram" %}

## Borel subalgebra

이제 root system으로부터 자연스럽게 정의되는 Lie algebra의 subalgebra를 살펴보자. [§근계, ⁋정의 15](/ko/math/lie_theory/root_systems#def15){: data-lid="eokne" }에서 positive root들의 모임 $\Phi^+$를 정의하였다. 이는 Weyl chamber를 하나 선택하는 것과 같으며, 이로부터 Lie algebra의 특별한 subalgebra를 정의할 수 있다.

::: 정의 9
Semisimple Lie algebra $\mathfrak{g}$, Cartan subalgebra $\mathfrak{h}$, 그리고 positive root들의 모임 $\Phi^+$에 대하여, *Borel subalgebra*는 다음의 subalgebra이다.

$$\mathfrak{b}=\mathfrak{h}\oplus\bigoplus_{\alpha\in\Phi^+}\mathfrak{g}_\alpha$$

이 때 $\mathfrak{n}=\bigoplus_{\alpha>0}\mathfrak{g}_\alpha$를 $\mathfrak{b}$의 *nilradical*이라 한다.
:::

Borel subalgebra는 positive root들에 해당하는 root space들을 모두 포함하며, Cartan subalgebra를 포함하는 가장 큰 *upper triangular* 형태의 subalgebra로 생각할 수 있다.

::: 명제 10
Borel subalgebra $\mathfrak{b}$에 대하여 다음이 성립한다.

1. $\mathfrak{b}$는 solvable이다.
2. $\mathfrak{b}$는 $\mathfrak{g}$의 maximal solvable subalgebra이다.
3. $\mathfrak{b}$의 모든 conjugate은 어떤 Borel subalgebra이다. 즉, 임의의 $g\in G$에 대하여 $\Ad(g)\mathfrak{b}$는 어떤 positive system $\Phi'^+$에 대한 Borel subalgebra이다.
:::
::: 증명
(1) $\mathfrak{b}$의 derived series를 생각하자. $\mathfrak{b}^{(1)}=[\mathfrak{b},\mathfrak{b}]=\mathfrak{n}$이고, $\mathfrak{n}$은 nilpotent이므로 $\mathfrak{b}$는 solvable이다. 구체적으로 $\mathfrak{n}$은 strictly upper triangular matrix들의 algebra와 유사한 구조를 갖는다.

(2) $\mathfrak{b}$를 포함하는 solvable subalgebra $\mathfrak{s}$가 있다 하자. Root decomposition에 의하여 $\mathfrak{s}=\mathfrak{h}\oplus\bigoplus_{\alpha\in S}\mathfrak{g}_\alpha$의 꼴이어야 한다. 만일 $S$가 negative root를 포함하지 않는다면 $\mathfrak{s}\subseteq\mathfrak{b}$이고, 만일 $S$가 negative root $-\alpha$를 포함한다면 $\mathfrak{g}_\alpha,\mathfrak{g}_{-\alpha},[\mathfrak{g}_\alpha,\mathfrak{g}_{-\alpha}]$가 $\mathfrak{s}$ 안에서 $\mathfrak{sl}_2$의 사본을 이루고, $\mathfrak{sl}_2$는 simple이므로 $\mathfrak{s}$는 더 이상 solvable이 아니다. 따라서 $\mathfrak{s}=\mathfrak{b}$이다.

(3) $\Ad(g)\mathfrak{b}$는 다시 maximal solvable subalgebra이므로, 위의 (2)에 의하여 어떤 positive system에 대한 Borel subalgebra이다.
:::

## Borel subgroup과 flag variety

이제 Lie group 관점으로 넘어가자. Complex semisimple Lie group $G_\mathbb{C}$에 대하여, Borel subalgebra $\mathfrak{b}$에 대응하는 Lie subgroup을 생각할 수 있다.

::: 정의 11
Complex semisimple Lie group $G_\mathbb{C}$의 *Borel subgroup<sub>보렐 부분군</sub>* $B$는 Borel subalgebra $\mathfrak{b}$에 대응하는 connected Lie subgroup이다.

$$\mathfrak{b}=\Lie(B)$$
:::

Borel subgroup $B$는 $G_\mathbb{C}$의 maximal connected solvable subgroup이다. 이제 quotient 공간을 정의하자.

::: 정의 12
Complex semisimple Lie group $G_\mathbb{C}$와 그 Borel subgroup $B$에 대하여, *flag variety<sub>깃발 다양체</sub>*는 다음의 homogeneous space이다.

$$\mathcal{F}=G_\mathbb{C}/B$$
:::

Flag variety라는 이름은 $\GL(n;\mathbb{C})$의 경우 $\mathcal{F}$가 $\mathbb{C}^n$의 complete flag들의 공간과 일치하기 때문에 붙여졌다. 일반적으로 flag variety는 projective variety이며, 이는 $G_\mathbb{C}$의 representation theory와 깊은 관계를 갖는다.

::: 예시 13
$G_\mathbb{C}=\GL(n;\mathbb{C})$인 경우를 생각하자. Borel subgroup $B$는 upper triangular matrix들의 모임이고, flag variety $\GL(n;\mathbb{C})/B$는 $\mathbb{C}^n$의 complete flag

$$0=V_0\subseteq V_1\subseteq V_2\subseteq\cdots\subseteq V_n=\mathbb{C}^n,\qquad \dim V_i=i$$

들의 공간과 일대일대응된다. 구체적으로 $gB\in\GL(n;\mathbb{C})/B$는 flag $V_i=\span\{ge_1,\ldots,ge_i\}$에 대응한다. 이 공간은 다음의 embedding

$$\GL(n;\mathbb{C})/B\hookrightarrow\mathbb{P}(\wedge^1\mathbb{C}^n)\times\mathbb{P}(\wedge^2\mathbb{C}^n)\times\cdots\times\mathbb{P}(\wedge^{n-1}\mathbb{C}^n)$$

을 통해 projective variety로 실현된다.
:::

## Compact form과의 연결

이제 compact Lie group $G$와 그 complexification $G_\mathbb{C}$ 사이의 관계를 살펴보자. 이 연결은 두 관점(compact group의 $G/T$와 complex group의 $G_\mathbb{C}/B$) 사이의 bridge를 제공한다.

::: 정의 14
Complex Lie group $G_\mathbb{C}$의 *compact form<sub>콤팩트 형식</sub>*은 다음 조건을 만족하는 compact Lie group $G$이다.

1. $G$는 $G_\mathbb{C}$의 Lie subgroup이다.
2. $G$의 Lie algebra $\mathfrak{g}_0$는 $\mathfrak{g}$의 real form이다. 즉 $\mathfrak{g}=\mathfrak{g}_0\otimes_\mathbb{R}\mathbb{C}$이다.
3. $\mathfrak{g}_0$ 위에서 Killing form은 negative definite이다.
:::

모든 complex semisimple Lie group은 compact form을 갖는다. 예를 들어 $\SL(n;\mathbb{C})$의 compact form은 $\SU(n)$이고, $\SO(n;\mathbb{C})$의 compact form은 $\SO(n)$이며, $\Sp(2n;\mathbb{C})$의 compact form은 $\Sp(n)=\Sp(2n;\mathbb{C})\cap\Umat(2n)$이다.

이제 핵심적인 결과를 서술한다.

::: 명제 15
Compact connected semisimple Lie group $G$와 그 complexification $G_\mathbb{C}$, maximal torus $T\subseteq G$, 그리고 대응하는 Borel subgroup $B\subseteq G_\mathbb{C}$에 대하여, 다음의 inclusion

$$G/T\hookrightarrow G_\mathbb{C}/B$$

은 homotopy equivalence이다. 특히 $G/T$와 $G_\mathbb{C}/B$는 같은 cohomology를 갖는다.
:::
::: 증명
$G_\mathbb{C}$의 Iwasawa decomposition $G_\mathbb{C}=G\cdot A\cdot N$을 생각하자. 여기서

- $A=\exp(i\mathfrak{t})$는 $T$의 split real form에 해당하는 abelian subgroup이다.
- $N=\exp(\mathfrak{n})$은 $\mathfrak{n}=\bigoplus_{\alpha>0}\mathfrak{g}_\alpha$에 대응하는 unipotent subgroup이다.

Iwasawa decomposition은 $G\cap (A\cdot N)=\{e\}$ (각 원소의 분해가 유일)을 함의한다. Borel subgroup $B$는 complex maximal torus $T_\mathbb{C}=T\cdot A$를 포함하며 $B=T\cdot A\cdot N$으로 분해되므로, $G\cap B = T\cdot(G\cap A\cdot N)=T$이다. 이제 다음의 chain을 생각하자.

$$G/T\hookrightarrow G_\mathbb{C}/B=(G\cdot A\cdot N)/(T\cdot A\cdot N)\cong G/(G\cap T\cdot A\cdot N)=G/T$$

첫 번째 inclusion은 $G\hookrightarrow G_\mathbb{C}$로부터 유도되며, composition이 $G/T$의 identity map이므로 이 inclusion은 homotopy equivalence이다.

더 정확히는 $A\cdot N\cong\mathbb{R}^n$ (Euclidean space로 contractible)이므로 $G_\mathbb{C}/B\rightarrow G/T$는 deformation retraction을 유도한다.
:::

이 결과는 compact Lie group 관점에서의 $G/T$와 complex Lie group 관점에서의 flag variety $G_\mathbb{C}/B$가 본질적으로 같은 대상임을 의미한다. 특히 $G/T$의 위상적 성질(cohomology, homotopy group 등)을 연구하기 위해 flag variety의 대수기하적 성질을 활용할 수 있다.

## Bruhat decomposition

마지막으로 $G_\mathbb{C}$의 중요한 분해를 소개한다. 이 분해는 flag variety의 cell structure를 이해하는 데 핵심적이다.

::: 명제 16
Complex semisimple Lie group $G_\mathbb{C}$, Borel subgroup $B$, 그리고 Weyl group $W$에 대하여, 다음의 분해가 성립한다.

$$G_\mathbb{C}=\bigsqcup_{w\in W}BwB$$

이를 *Bruhat decomposition*이라 한다. 이에 대한 더 자세한 논의와 parabolic subgroup으로의 일반화는 [§Bruhat decomposition, ⁋정리 5](/ko/math/lie_theory/bruhat_decomposition#thm5){: data-lid="osavw" }에서 다룬다. 각 double coset $BwB$는 $G_\mathbb{C}$에서 locally closed subset이며, 그 closure는 다음과 같이 주어진다.

$$\overline{BwB}=\bigcup_{v\leq w}BvB$$

여기서 $\leq$는 Weyl group 위의 Bruhat order이다.
:::
::: 증명
우선 $G_\mathbb{C}=\bigcup_{w\in W}BwB$임을 보이자. 임의의 $g\in G_\mathbb{C}$에 대하여, 두 Borel subgroup $B$와 $gBg^{-1}$은 공통의 maximal torus를 포함하고, 이를 $B$ 안에서 conjugate하여 $T$로 옮기면 적당한 $b\in B$에 대해 $bgBg^{-1}b^{-1}$이 $T$를 포함한다. $T$를 포함하는 Borel subgroup은 $wBw^{-1}$ ($w\in W$)의 꼴이므로 $bgBg^{-1}b^{-1}=wBw^{-1}$이고, $B$의 normalizer는 $B$ 자신이므로 $w^{-1}bg\in B$, 즉 $g\in BwB$이다.

Disjointness를 보기 위해, $BwB=BvB$라 하자. 그럼 $v=b_1wb_2$ ($b_1,b_2\in B$)로 쓸 수 있으므로 $vBv^{-1}=b_1(wBw^{-1})b_1^{-1}$이다. 이제 $T$와 $b_1^{-1}Tb_1$은 모두 solvable group $B\cap wBw^{-1}$에 포함된 maximal torus이므로 적당한 $c\in B\cap wBw^{-1}$에 대해 $cb_1^{-1}Tb_1c^{-1}=T$이고, 그럼 $b_1c^{-1}\in B\cap N(T)=T$이므로 $b_1\in wBw^{-1}$이다. 따라서 $wBw^{-1}=vBv^{-1}$이고, 이로부터 $w^{-1}v\in N(T)$이며 $w^{-1}v$는 $B$를 normalize한다. 그런데 $B\cap N(T)=T$이므로 $w^{-1}v\in T$이고, 따라서 $w=v$ in $W$이다.

Closure에 대한 진술은 Bruhat order의 정의로부터 따라나온다.
:::

Bruhat decomposition은 flag variety $G_\mathbb{C}/B$의 cell decomposition을 제공한다. 각 $w\in W$에 대하여 $X_w^\circ=BwB/B$는 dimension $\ell(w)$의 affine space와 동형이고, 이들을 모으면 $G_\mathbb{C}/B$의 전체를 덮는다. 여기서 $\ell(w)$는 $w$의 *length*, 즉 $w$를 simple reflection들의 곱으로 표현할 때 필요한 최소 개수이다.

::: 예시 17
$G_\mathbb{C}=\GL(n;\mathbb{C})$인 경우, Weyl group $W\cong S_n$이고 각 permutation $\sigma\in S_n$에 대하여 $\ell(\sigma)$는 inversion의 개수이다. 이 분해의 구체적 모습과 Gauss elimination과의 관련은 [§Bruhat decomposition, ⁋예시 7](/ko/math/lie_theory/bruhat_decomposition#ex7){: data-lid="0qvvl" }에서 다룬다.

구체적으로 $\sigma$의 inversion은 $i<j$이면서 $\sigma(i)>\sigma(j)$인 쌍 $(i,j)$의 개수이다. Bruhat decomposition에 의해 $\GL(n;\mathbb{C})/B$는 $0$차원 cell (identity permutation, inversion $0$개)부터 $n(n-1)/2$차원 cell (reverse permutation, inversion 최대)까지의 cell decomposition을 갖는다.

이 cell decomposition으로부터 $\GL(n;\mathbb{C})/B$의 cohomology를 계산할 수 있으며, 그 Betti number는 Weyl group의 Bruhat order에 의해 결정된다.
:::

---

**참고문헌**

**[BtD]** Theodor Bröcker, Tammo tom Dieck, *Representations of Compact Lie Groups*, Graduate texts in mathematics, Springer, 1985.  
**[Hum]** James E. Humphreys, *Linear Algebraic Groups*, Graduate texts in mathematics, Springer, 1975.  
**[Spr]** T. A. Springer, *Linear Algebraic Groups*, Progress in mathematics, Birkhäuser, 1998.
