---
title: "대칭군의 표현"
description: "Specht module을 구성하여 characteristic 0에서 symmetric group의 irreducible representation이 partition들로 분류됨을 증명한다. Frobenius characteristic으로 이들을 Schur function과 대응시키고, Murnaghan–Nakayama 규칙과 hook length formula를 증명한다."
excerpt: "Specht module, Frobenius characteristic, Murnaghan–Nakayama 규칙과 hook length formula"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/representations_of_symmetric_groups
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 5

published: false

---

Finite group $G$의 $\mathbb{C}$ 위의 irreducible representation의 개수는 $G$의 conjugacy class의 개수와 같지만, 일반적으로 둘 사이에 자연스러운 대응은 없다. ([\[표현론\] §표현의 지표, §§Projection formula](/ko/math/representation_theory/character_theory#projection-formula){: data-lid="gut7l" }) Symmetric group $S_m$은 이 점에서 특별하다. $S_m$의 conjugacy class는 $m$의 partition으로 매겨지는데, irreducible representation 또한 partition마다 하나씩 직접 구성할 수 있기 때문이다. 이 글에서는 이 구성을 살펴본 후, 모든 $m$에 대한 $S_m$의 representation들을 모으면 symmetric function의 ring $\Lambda$를 얻는다는 것을 증명한다. 이 대응에서 irreducible representation은 Schur function이 되고, 앞선 글들의 결과는 $S_m$의 표현론에 대한 정리로 번역된다. 이 글에서 representation은 모두 유한차원이다.

## Conjugacy class

$\sigma\in S_m$을 disjoint cycle들의 곱으로 나타내었을 때 ([\[군론\] §대칭군, ⁋명제 4](/ko/math/group_theory/symmetric_groups#prop4){: data-lid="md6ow" }) cycle들의 길이를 큰 것부터 나열한 partition을 $\sigma$의 *cycle type*이라 부른다. 고정되는 숫자는 길이가 $1$인 cycle로 보아 cycle type이 $m$의 partition이 되도록 한다. [§대칭함수, ⁋정리 8](/ko/math/algebraic_combinatorics/symmetric_functions#thm8){: data-lid="lg3za" }에서 정의한 $z_\mu$와 $\varepsilon_\mu$의 의미는 다음과 같다.

::: 명제 1
$S_m$의 두 원소가 conjugate인 것은 이들의 cycle type이 같은 것과 동치이다. 또 cycle type이 $\mu$인 $\sigma\in S_m$에 대하여 $\sigma$의 centralizer의 크기는 $z_\mu$이고, 따라서 cycle type이 $\mu$인 원소의 개수는 $m!/z_\mu$이며, $\sgn(\sigma)=\varepsilon_\mu$이다.
:::
::: 증명
임의의 $\tau\in S_m$에 대하여 $\tau(a_1\cdots a_k)\tau^{-1}=(\tau(a_1)\cdots\tau(a_k))$이므로, conjugate인 두 원소의 cycle type은 같다. 거꾸로 $\sigma$와 $\sigma'$의 cycle type이 같다면, 이들의 cycle들을 길이가 같은 것끼리 짝지어 위아래로 적고 위의 숫자를 아래의 숫자로 보내는 permutation을 $\tau$라 하면 $\tau\sigma\tau^{-1}=\sigma'$이다.

특히 $\sigma'=\sigma$인 경우, $\tau\sigma\tau^{-1}=\sigma$를 만족하는 $\tau$들은 고정된 $\sigma$의 cycle 표기 아래에 $\sigma$의 cycle 표기를 다시, 길이가 같은 것끼리 위아래로 놓이도록 적는 방법들과 일대일로 대응된다. 각각의 $i$에 대하여 길이가 $i$인 cycle들의 순서를 정하는 방법이 $m_i(\mu)!$가지이고, 각각의 cycle에서 처음에 적을 숫자를 정하는 방법이 $i$가지이므로 이는 모두 $\prod_ii^{m_i(\mu)}m_i(\mu)!=z_\mu$가지이다. $\sigma$의 conjugacy class의 크기는 $m!$을 centralizer의 크기로 나눈 것이다. ([\[대수적 구조\] §군의 작용, ⁋정리 14](/ko/math/algebraic_structures/group_actions#thm14){: data-lid="uyb7x" }) 마지막으로 길이가 $k$인 cycle은 $k-1$개의 transposition의 곱이므로 ([\[군론\] §대칭군, ⁋따름정리 5](/ko/math/group_theory/symmetric_groups#cor5){: data-lid="u5r0s" }) $\sgn(\sigma)=\prod_{i=1}^{\ell(\mu)}(-1)^{\mu_i-1}=\varepsilon_\mu$이다.
:::

## Specht module

$\mathbb{K}$를 임의의 field라 하자. Partition $\lambda\vdash m$의 칸들에 $1,\ldots,m$을 한 번씩 적은 것을 $\lambda$의 *numbering*이라 부르기로 한다. 행과 열에 대한 조건은 없으므로 numbering은 모두 $m!$개이고, 이 가운데 행과 열이 모두 증가하는 것이 standard tableau이다. $\sigma\in S_m$은 각 칸의 숫자 $i$를 $\sigma(i)$로 바꾸는 것으로 numbering $t$에 작용하며, 그 결과를 $\sigma t$로 적는다.

Numbering $t$에 대하여, $t$의 각 행의 숫자들의 집합을 보존하는 $\sigma\in S_m$들의 subgroup을 $R_t$, 각 열의 숫자들의 집합을 보존하는 것들의 subgroup을 $C_t$라 하자. 정의에 의하여 $R_t\cap C_t=\{\id\}$이고 $R_{\sigma t}=\sigma R_t\sigma^{-1}$, $C_{\sigma t}=\sigma C_t\sigma^{-1}$이다. 두 numbering이 각 행에 같은 숫자들을 가질 때, 즉 어떤 $\sigma\in R_t$에 대하여 $t'=\sigma t$일 때 이들을 같은 것으로 보고, 이렇게 얻어지는 equivalence class를 *tabloid*라 부르고 $\{t\}$로 적는다. $S_m$은 $\sigma\{t\}=\{\sigma t\}$로 tabloid들에 작용한다.

::: 정의 2
Partition $\lambda\vdash m$에 대하여, $\lambda$의 tabloid들을 basis로 갖는 $\mathbb{K}$-벡터공간에 위의 $S_m$-action을 준 것을 $M^\lambda$로 적는다. $\lambda$의 numbering $t$에 대하여

$$b_t=\sum_{\sigma\in C_t}\sgn(\sigma)\sigma\in\mathbb{K}[S_m],\qquad v_t=b_t\{t\}=\sum_{\sigma\in C_t}\sgn(\sigma)\{\sigma t\}\in M^\lambda$$

이라 하고, $v_t$를 *polytabloid*라 부른다. $\lambda$의 모든 numbering $t$에 대한 $v_t$들이 span하는 부분공간 $S^\lambda\subseteq M^\lambda$를 *Specht module*이라 부른다.
:::

$\sigma b_t\sigma^{-1}=b_{\sigma t}$이므로 $\sigma v_t=v_{\sigma t}$이고, 따라서 $S^\lambda$는 $M^\lambda$의 $S_m$-invariant subspace이며 임의의 $v_t$ 하나로 생성된다. 또 $R_t\cap C_t=\{\id\}$이므로 $v_t$에 나타나는 $\lvert C_t\rvert$개의 tabloid $\{\sigma t\}$들은 서로 다르고, 특히 $v_t\neq 0$이다.

::: 예시 3
$\lambda=(m)$이면 tabloid는 하나뿐이고 $S^{(m)}=M^{(m)}$은 trivial representation이다. $\lambda=(1^m)$이면 $C_t=S_m$이므로 $\sigma v_t=\sigma b_t\{t\}=\sgn(\sigma)v_t$이고, $S^{(1^m)}$은 $\sgn$이 정의하는 $1$차원 representation이다.

$m\geq 2$이고 $\lambda=(m-1,1)$이면 tabloid는 둘째 행의 숫자 $i$로 결정되므로, 이를 $u_i$로 적으면 $M^{(m-1,1)}=\bigoplus_{i=1}^m\mathbb{K}u_i$이고 $\sigma u_i=u_{\sigma(i)}$이다. $t$의 첫째 열의 숫자가 위에서부터 $i,j$라면 $v_t=u_j-u_i$이다. 따라서 $S^{(m-1,1)}$은 계수의 합이 $0$인 벡터들의 부분공간이고, $m=3$이고 $\mathbb{K}=\mathbb{C}$인 경우 이는 [\[표현론\] §표현의 지표](/ko/math/representation_theory/character_theory){: data-lid="cgcpk" }에서 살펴본 $S_3$의 standard representation이다.
:::

이제 $b_t$들의 작용을 살펴보자. 핵심은 다음의 조합적인 결과이다.

::: 보조정리 4
$\lambda,\mu\vdash m$이고 $t$와 $t'$이 각각 $\lambda$와 $\mu$의 numbering이라 하자. $t'$의 같은 행에 있으면서 $t$의 같은 열에 있는 서로 다른 두 숫자가 없다고 하자. 그럼 $\mu\trianglelefteq\lambda$이다. 또 $\lambda=\mu$이면 $\{t'\}=\{\sigma t\}$를 만족하는 $\sigma\in C_t$가 존재한다.
:::
::: 증명
$t$의 한 열에 있는 숫자들은 가정에 의하여 $t'$의 서로 다른 행에 있다. $t$의 각 열의 숫자들을, $t'$에서 위쪽 행에 있는 것부터 차례로 놓이도록 재배열한 것은 어떤 $\sigma\in C_t$에 대하여 $\sigma t$이다. $t'$의 $i$번째 행에 있는 숫자가 $\sigma t$의 $r$번째 행에 있다면, $\sigma t$에서 이 숫자와 그 위에 있는 $r-1$개의 숫자가 $t'$에서 놓인 행의 번호는 위에서부터 strictly increasing이므로 $r\leq i$이다. 따라서 모든 $k$에 대하여 $t'$의 처음 $k$개의 행의 숫자들은 $\sigma t$의 처음 $k$개의 행에 있고, 개수를 비교하면 $\mu_1+\cdots+\mu_k\leq\lambda_1+\cdots+\lambda_k$이다. $\lambda=\mu$이면 모든 $k$에 대하여 두 집합의 크기가 같으므로 $t'$과 $\sigma t$의 각 행의 숫자들의 집합이 같다.
:::

::: 보조정리 5
$\lambda,\mu\vdash m$이고 $t$가 $\lambda$의 numbering이라 하자. $b_tM^\mu\neq 0$이면 $\mu\trianglelefteq\lambda$이다. 또 $b_tM^\lambda=\mathbb{K}v_t$이다.
:::
::: 증명
$t'$을 $\mu$의 numbering이라 하자. $t'$의 같은 행에 있으면서 $t$의 같은 열에 있는 두 숫자 $i\neq j$가 있다면, transposition $\tau=(ij)$는 $C_t$에 속하고 $\tau\{t'\}=\{t'\}$이다. $C_t$에서 $\{\id,\tau\}$의 left coset마다 원소를 하나씩 고른 것을 $\sigma_1,\ldots,\sigma_r$이라 하면 $b_t=\sum_k\sgn(\sigma_k)\sigma_k(\id-\tau)$이므로 $b_t\{t'\}=0$이다. 따라서 $b_t\{t'\}\neq 0$이면 [보조정리 4](#lem4){: data-lid="ws7yi" }의 가정이 성립하고 $\mu\trianglelefteq\lambda$이다. $\mu=\lambda$인 경우 이 때 어떤 $\sigma\in C_t$에 대하여 $\{t'\}=\sigma\{t\}$이고, $b_t\sigma=\sgn(\sigma)b_t$이므로 $b_t\{t'\}=\sgn(\sigma)v_t$이다. $b_t\{t\}=v_t$이므로 둘째 주장을 얻는다.
:::

$M^\lambda$ 위에 tabloid들을 orthonormal basis로 갖는 symmetric bilinear form $\langle -,-\rangle$를 주자. $S_m$은 tabloid들을 permute하므로 이 bilinear form은 $S_m$-invariant이고, $\sgn(\sigma)=\sgn(\sigma^{-1})$이므로 $\langle b_tx,y\rangle=\langle x,b_ty\rangle$이다. $M^\lambda$의 부분공간 $U$에 대하여 $U^\perp$은 이 bilinear form에 대한 orthogonal complement를 뜻한다.

::: 정리 6 (James)
$U$가 $M^\lambda$의 $S_m$-invariant subspace이면 $S^\lambda\subseteq U$이거나 $U\subseteq(S^\lambda)^\perp$이다.
:::
::: 증명
어떤 $u\in U$와 $\lambda$의 numbering $t$에 대하여 $b_tu\neq 0$이라 하자. [보조정리 5](#lem5){: data-lid="9o0ns" }에 의하여 $b_tu$는 $v_t$의 $0$이 아닌 상수배이고 $U$에 속하므로 $v_t\in U$이다. $S^\lambda$는 $v_t$로 생성되므로 $S^\lambda\subseteq U$이다. 그렇지 않다면 모든 $u\in U$와 $t$에 대하여 $\langle u,v_t\rangle=\langle u,b_t\{t\}\rangle=\langle b_tu,\{t\}\rangle=0$이므로 $U\subseteq(S^\lambda)^\perp$이다.
:::

여기까지는 $\mathbb{K}$에 대한 가정이 필요하지 않다. Characteristic이 $0$이면 $S^\lambda\cap(S^\lambda)^\perp=0$이고, 이로부터 irreducible representation의 분류를 얻는다.

::: 정리 7
$\mathbb{K}$의 characteristic이 $0$이라 하자. 그럼 $\lambda\vdash m$인 $S^\lambda$들은 $S_m$의 irreducible representation이고, 서로 isomorphic하지 않으며, $\mathbb{K}$ 위의 임의의 irreducible representation은 이들 중 하나와 isomorphic하다. 또 $S_m$의 작용은 $\mathbb{K}$-algebra isomorphism

$$\mathbb{K}[S_m]\cong\prod_{\lambda\vdash m}\End_\mathbb{K}(S^\lambda)$$

을 유도하고, 특히 $\End_{\mathbb{K}[S_m]}(S^\lambda)=\mathbb{K}$이다.
:::
::: 증명
Polytabloid는 tabloid들의 정수계수 일차결합이므로, $\mathbb{Q}$ 위에서 $S^\lambda$의 basis를 이루는 polytabloid들을 고르면 이들은 $\mathbb{K}$ 위에서도 $S^\lambda$의 basis이다. $\mathbb{Q}$ 위에서 $\langle -,-\rangle$는 positive definite이므로 이 basis에 대한 Gram matrix의 행렬식은 $0$이 아닌 유리수이고, 따라서 $\mathbb{K}$ 위에서도 $S^\lambda\cap(S^\lambda)^\perp=0$이다. $U$가 $S^\lambda$의 $0$이 아닌 $S_m$-invariant subspace라면 $U\not\subseteq(S^\lambda)^\perp$이므로 [정리 6](#thm6){: data-lid="y5e2d" }에 의하여 $U=S^\lambda$이다.

$S^\lambda\cong S^\mu$라 하고 $t$를 $\lambda$의 numbering이라 하자. $\sigma\in C_t$에 대하여 $b_t\sigma=\sgn(\sigma)b_t$이므로 $b_tv_t=\lvert C_t\rvert v_t\neq 0$이고, $b_t$는 $S^\lambda$에, 따라서 $S^\mu\subseteq M^\mu$에 $0$이 아니게 작용한다. [보조정리 5](#lem5){: data-lid="v2ljf" }에 의하여 $\mu\trianglelefteq\lambda$이고, 같은 이유로 $\lambda\trianglelefteq\mu$이므로 $\lambda=\mu$이다.

$\mathbb{K}=\mathbb{C}$인 경우, irreducible representation의 isomorphism class의 개수는 conjugacy class의 개수, 즉 [명제 1](#prop1){: data-lid="81t8w" }에 의하여 $m$의 partition의 개수와 같으므로 $S^\lambda$들이 전부이다. 이 때 $\mathbb{C}[S_m]\rightarrow\prod_\lambda\End_\mathbb{C}(S^\lambda)$은 isomorphism이다. ([\[표현론\] §표현의 지표, §§Regular representation](/ko/math/representation_theory/character_theory#regular-representation){: data-lid="nk2ro" }) 위에서 고른 basis들을 사용하면 이 map은 유리수 성분을 갖는 정사각행렬로 주어지며 그 행렬식은 $0$이 아니다. 따라서 characteristic이 $0$인 임의의 $\mathbb{K}$에 대해서도 이는 isomorphism이다. 이제 우변은 $\mathbb{K}$ 위의 행렬환들의 곱이므로 나머지 주장은 [\[환론\] §아틴-웨더번 정리, ⁋따름정리 12](/ko/math/ring_theory/artin_wedderburn#cor12){: data-lid="uiufu" }와 [\[환론\] §아틴-웨더번 정리, ⁋명제 6](/ko/math/ring_theory/artin_wedderburn#prop6){: data-lid="069j1" }에서 얻어진다.
:::

::: 예시 8
$\mathbb{K}=\mathbb{F}_3$이고 $\lambda=(2,1)$이라 하자. [예시 3](#ex3){: data-lid="zk84k" }에 의하여 $S^{(2,1)}$은 $\mathbb{K}^3$에서 계수의 합이 $0$인 벡터들의 $2$차원 부분공간인데, $1+1+1=0$이므로 $u_1+u_2+u_3$이 여기에 속한다. 이 벡터가 span하는 직선은 $S_3$-invariant이므로 $S^{(2,1)}$은 irreducible이 아니다. 이 직선은 $S^{(2,1)}\cap(S^{(2,1)})^\perp$과 같다.
:::

## Frobenius characteristic

이제 $\mathbb{K}=\mathbb{C}$로 두자. [정리 7](#thm7){: data-lid="mglvx" }에서 $S^\lambda$들이 irreducible representation 전체라는 것은 보였지만 그 차원과 character는 아직 알지 못한다. 이를 계산하기 위해 모든 $m$에 대한 $S_m$의 representation들을 함께 생각한다.

Finite group $G$의 subgroup $H$와 $H$의 representation $V$에 대하여, $\mathbb{C}[H]\rightarrow\mathbb{C}[G]$에 대한 $V$의 extension of scalar $\mathbb{C}[G]\otimes_{\mathbb{C}[H]}V$를 *induced representation*이라 부르고 $\operatorname{Ind}_H^GV$로 적는다. ([\[대수적 구조\] §스칼라의 변환, ⁋정의 3](/ko/math/algebraic_structures/change_of_base_ring#def3){: data-lid="gu99b" }) $G$의 representation $W$를 $H$로 제한한 것을 $\operatorname{Res}^G_HW$라 하면 [\[대수적 구조\] §스칼라의 변환, ⁋명제 6](/ko/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="17th3" }에 의하여

$$\Hom_G(\operatorname{Ind}_H^GV,W)\cong\Hom_H(V,\operatorname{Res}^G_HW)$$

이고, 양변의 차원을 character로 나타내면 *Frobenius reciprocity*

$$\langle\rchi_{\operatorname{Ind}V},\rchi_W\rangle_G=\langle\rchi_V,\rchi_{\operatorname{Res}W}\rangle_H$$

를 얻는다. $G$의 class function들은 irreducible character들의 일차결합이므로, $G$ 위의 임의의 class function $\phi$에 대하여

$$\langle\rchi_{\operatorname{Ind}V},\phi\rangle_G=\langle\rchi_V,\phi\vert_H\rangle_H\tag{1}$$

이다.

$S_m$의 representation $V$의 isomorphism class $[V]$들로 생성되고 $[V\oplus W]=[V]+[W]$를 관계식으로 갖는 abelian group을 $R(S_m)$이라 하자. [정리 7](#thm7){: data-lid="8gcut" }에 의하여 이는 $\lambda\vdash m$인 $[S^\lambda]$들을 basis로 갖는 free abelian group이다. $S_0$은 trivial group으로 두고 $R=\bigoplus_{m\geq 0}R(S_m)$이라 하자. $S_k\times S_l$을 $\{1,\ldots,k\}$와 $\{k+1,\ldots,k+l\}$을 각각 보존하는 $S_{k+l}$의 subgroup으로 보자. $S_k$의 representation $V$와 $S_l$의 representation $W$에 대하여, $V\otimes W$에 $(\sigma,\tau)(v\otimes w)=\sigma v\otimes\tau w$로 $S_k\times S_l$-action을 준 것을 $V\boxtimes W$로 적으면

$$[V]\cdot[W]=\bigl[\operatorname{Ind}_{S_k\times S_l}^{S_{k+l}}(V\boxtimes W)\bigr]$$

는 $R$ 위의 bilinear한 곱을 정의한다.

::: 정의 9
$\sigma\in S_m$의 cycle type이 $\mu$일 때 $p(\sigma)=p_\mu\in\Lambda$라 하자. $S_m$의 representation $V$의 *Frobenius characteristic*을

$$\operatorname{ch}(V)=\frac{1}{m!}\sum_{\sigma\in S_m}\rchi_V(\sigma)p(\sigma)=\sum_{\mu\vdash m}z_\mu^{-1}\rchi_V(\mu)p_\mu\in\Lambda_\mathbb{C}^m$$

으로 정의한다. 여기에서 $\rchi_V(\mu)$는 cycle type이 $\mu$인 원소에서의 $\rchi_V$의 값이다.
:::

둘째 등호는 [명제 1](#prop1){: data-lid="gp0fj" }에서 얻어진다. $\operatorname{ch}$는 direct sum을 합으로 옮기므로 homomorphism $\operatorname{ch}:R\rightarrow\Lambda_\mathbb{C}$를 정의한다. $S^\lambda$는 $\mathbb{Q}$ 위에서 정의되므로 그 character는 유리수값을 갖고, 따라서 $\operatorname{ch}$의 image는 $\Lambda_\mathbb{Q}$에 속한다.

::: 정리 10 (Frobenius)
$\operatorname{ch}$는 graded ring의 isomorphism $R\rightarrow\Lambda$이고, 다음이 성립한다.

1. $\langle\operatorname{ch}(V),\operatorname{ch}(W)\rangle=\langle\rchi_V,\rchi_W\rangle$이다. 여기에서 $V,W$는 $S_m$의 representation이고 좌변은 Hall inner product이다.
2. $\operatorname{ch}(M^\lambda)=h_\lambda$이다.
3. $\operatorname{ch}(S^\lambda)=s_\lambda$이다.
:::
::: 증명
1. $\langle p_\lambda,p_\mu\rangle=z_\lambda\delta_{\lambda\mu}$이고 ([§Schur function, ⁋정리 13](/ko/math/algebraic_combinatorics/schur_functions#thm13){: data-lid="kgh7n" }) character들이 유리수값을 가지므로

    $$\langle\operatorname{ch}(V),\operatorname{ch}(W)\rangle=\sum_{\mu\vdash m}z_\mu^{-1}\rchi_V(\mu)\rchi_W(\mu)=\frac{1}{m!}\sum_{\sigma\in S_m}\rchi_V(\sigma)\rchi_W(\sigma)=\langle\rchi_V,\rchi_W\rangle$$

    이다.

2. $S_m$은 tabloid들을 permute하므로 $\rchi_{M^\lambda}(\sigma)$는 $\sigma$가 고정하는 tabloid의 개수이다. Tabloid가 $\sigma$에 의해 고정되는 것은 $\sigma$의 각 cycle의 숫자들이 모두 같은 행에 있는 것과 같다. 따라서 $\sigma$의 cycle type이 $\mu$일 때 이는 길이가 $\mu_j$인 cycle마다 행 $i_j$를 하나씩 골라 모든 $i$에 대하여 $i$번째 행에 $\lambda_i$개의 숫자가 놓이도록 하는 방법의 수이고, 이는 $p_\mu=\prod_j\sum_i\x_i^{\mu_j}$에서 $\x^\lambda$의 계수, 즉 $\langle h_\lambda,p_\mu\rangle$이다. 그러므로

    $$\operatorname{ch}(M^\lambda)=\sum_{\mu\vdash m}z_\mu^{-1}\langle h_\lambda,p_\mu\rangle p_\mu=h_\lambda$$

    이다. 마지막 등호는 $p_\mu$들이 $\Lambda_\mathbb{Q}^m$의 orthogonal basis이고 $\langle p_\mu,p_\mu\rangle=z_\mu$이기 때문이다.

3. $M^\lambda$에서 $S^\mu$의 중복도를 $k_{\mu\lambda}$라 하자. $t$가 $\mu$의 numbering이면 $b_tS^\mu\neq 0$이므로, $k_{\mu\lambda}\neq 0$이면 $b_tM^\lambda\neq 0$이고 [보조정리 5](#lem5){: data-lid="274pu" }에 의하여 $\lambda\trianglelefteq\mu$이다. $\mu=\lambda$인 경우 $b_tM^\lambda$가 $1$차원이므로 $k_{\lambda\lambda}\leq 1$이고, $S^\lambda\subseteq M^\lambda$이므로 $k_{\lambda\lambda}=1$이다. 이제 $\lambda\triangleleft\mu$인 모든 $\mu$에 대하여 $\operatorname{ch}(S^\mu)=s_\mu$라 가정하자. 둘째 결과와 [§Schur function, ⁋정리 13](/ko/math/algebraic_combinatorics/schur_functions#thm13){: data-lid="8mkzc" }에 의하여

    $$\operatorname{ch}(S^\lambda)+\sum_{\lambda\triangleleft\mu}k_{\mu\lambda}s_\mu=h_\lambda=s_\lambda+\sum_{\lambda\triangleleft\mu}K_{\mu\lambda}s_\mu$$

    이므로 $\operatorname{ch}(S^\lambda)-s_\lambda$는 $\lambda\triangleleft\mu$인 $s_\mu$들의 일차결합이다. 그런데 이러한 $\mu$에 대하여 첫째 결과로부터 $\langle\operatorname{ch}(S^\lambda),s_\mu\rangle=\langle\rchi_{S^\lambda},\rchi_{S^\mu}\rangle=0$이고 $\langle s_\lambda,s_\mu\rangle=0$이므로 이 일차결합은 $0$이다. 따라서 dominance order에 대한 귀납법으로 원하는 결과를 얻는다.

$\operatorname{ch}$는 $R$의 basis $[S^\lambda]$들을 $\Lambda$의 basis $s_\lambda$들로 옮기므로 graded abelian group의 isomorphism $R\rightarrow\Lambda$이다. 남은 것은 $\operatorname{ch}$가 곱을 보존한다는 것이다. $m=k+l$이라 하고, $p(\sigma)$의 $\x^\alpha$의 계수를 $\phi_\alpha(\sigma)$라 하면 $\phi_\alpha$는 $S_m$ 위의 정수값 class function이다. $S_m$의 representation $U$에 대하여 $\operatorname{ch}(U)$의 $\x^\alpha$의 계수는 $\langle\rchi_U,\phi_\alpha\rangle$이므로, 식 (1)을 모든 $\phi_\alpha$에 적용하면

$$\operatorname{ch}\bigl(\operatorname{Ind}_{S_k\times S_l}^{S_m}(V\boxtimes W)\bigr)=\frac{1}{k!l!}\sum_{\sigma\in S_k,\tau\in S_l}\rchi_V(\sigma)\rchi_W(\tau)p(\sigma\tau)$$

이다. $\sigma\tau$의 cycle들은 $\sigma$의 cycle들과 $\tau$의 cycle들을 모은 것이므로 $p(\sigma\tau)=p(\sigma)p(\tau)$이고, 우변은 $\operatorname{ch}(V)\operatorname{ch}(W)$이다.
:::

특히 $R$의 곱이 associative이고 commutative라는 것도 이 정리에서 얻어진다. $S^\lambda$의 character를 $\rchi^\lambda$로 적으면 셋째 결과는

$$\rchi^\lambda(\mu)=\langle s_\lambda,p_\mu\rangle,\qquad p_\mu=\sum_{\lambda\vdash m}\rchi^\lambda(\mu)s_\lambda\tag{2}$$

라는 것과 같다. 즉 $S_m$의 character table은 $p_\mu$들을 $s_\lambda$들로 나타내는 행렬이고, 특히 그 성분은 모두 정수이다. $\Lambda$에서 알고 있는 사실들을 옮기면 다음을 얻는다.

::: 따름정리 11
다음이 성립한다.

1. $\dim S^\lambda=f^\lambda$이다. 즉 $S^\lambda$의 차원은 shape이 $\lambda$인 standard tableau의 개수이다.
2. $S^\lambda\otimes\sgn\cong S^{\lambda'}$이다.
3. $M^\mu\cong\bigoplus_\lambda(S^\lambda)^{\oplus K_{\lambda\mu}}$이다.
4. $\lambda\vdash k$, $\mu\vdash l$에 대하여 $\operatorname{Ind}_{S_k\times S_l}^{S_{k+l}}(S^\lambda\boxtimes S^\mu)\cong\bigoplus_\nu(S^\nu)^{\oplus c_{\lambda\mu}^\nu}$이다.
5. $m\geq 1$이고 $\lambda\vdash m$이면 $\operatorname{Res}^{S_m}_{S_{m-1}}S^\lambda\cong\bigoplus_\kappa S^\kappa$이다. 합은 $\lambda$에서 칸 하나를 제거하여 얻는 partition $\kappa$ 전체에 대한 것이다.
:::
::: 증명
1. 식 (2)에 의하여 $\dim S^\lambda=\rchi^\lambda(1^m)=\langle s_\lambda,p_1^m\rangle=\langle s_\lambda,h_{(1^m)}\rangle=K_{\lambda,(1^m)}=f^\lambda$이다.

2. $\omega(p_\mu)=\varepsilon_\mu p_\mu$이고 [명제 1](#prop1){: data-lid="n4pl5" }에 의하여 $\varepsilon_\mu$는 cycle type이 $\mu$인 원소의 부호이므로 $\operatorname{ch}(V\otimes\sgn)=\omega(\operatorname{ch}(V))$이다. 이제 $\omega(s_\lambda)=s_{\lambda'}$으로부터 원하는 결과를 얻는다.

3. $h_\mu=\sum_\lambda K_{\lambda\mu}s_\lambda$를 옮긴 것이다.

4. $s_\lambda s_\mu=\sum_\nu c_{\lambda\mu}^\nu s_\nu$를 옮긴 것이다.

5. $\kappa\vdash m-1$에 대하여 $\operatorname{Res}S^\lambda$에서 $S^\kappa$의 중복도는 Frobenius reciprocity에 의하여 $\operatorname{Ind}_{S_{m-1}\times S_1}^{S_m}(S^\kappa\boxtimes S^{(1)})$에서 $S^\lambda$의 중복도, 즉 $\langle s_\kappa h_1,s_\lambda\rangle$과 같다. [§Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="qpga8" }에 의하여 이는 $\lambda/\kappa$가 한 칸일 때 $1$이고 그렇지 않으면 $0$이다.
:::

$\lambda=(m)$과 $\lambda=(1^m)$이 각각 trivial representation과 $\sgn$이라는 [예시 3](#ex3){: data-lid="i5o4x" }의 관례에서, 둘째 결과는 $\sgn$을 곱하는 것이 partition을 conjugate로 바꾸는 것임을 말한다. 또 $\mathbb{C}[S_m]$의 차원을 비교하여 얻는 등식 $\sum_{\lambda\vdash m}(\dim S^\lambda)^2=m!$은 [§RSK 대응, ⁋따름정리 6](/ko/math/algebraic_combinatorics/rsk_correspondence#cor6){: data-lid="v9dyt" }과 같은 식이다. 첫째 결과는 다음과 같이 $S^\lambda$의 basis를 준다.

::: 명제 12
$\mathbb{K}$의 characteristic이 $0$이면, shape이 $\lambda$인 standard tableau $t$들에 대한 $v_t$들은 $S^\lambda$의 basis이다.
:::
::: 증명
[정리 7](#thm7){: data-lid="ofijk" }의 증명에서 보았듯 $S^\lambda$의 차원은 characteristic이 $0$인 $\mathbb{K}$의 선택과 무관하므로, [따름정리 11](#cor11){: data-lid="jbk3r" }에 의하여 이들이 일차독립임을 보이면 충분하다. 서로 다른 두 tabloid $\{s\},\{t\}$에 대하여, 이들에서 서로 다른 행에 있는 가장 큰 숫자 $i$가 $\{s\}$에서 더 위쪽의 행에 있을 때 $\{s\}<\{t\}$로 정의하자. 이는 $m,m-1,\ldots,1$이 놓인 행의 번호를 차례로 적은 수열의 lexicographic order이므로 total order이다.

$t$를 각 열이 위에서 아래로 증가하는 numbering, $\sigma\in C_t$를 $\id$가 아닌 원소라 하고, $\{t\}$와 $\{\sigma t\}$에서 서로 다른 행에 있는 가장 큰 숫자를 $i$라 하자. $t$에서 $i$와 같은 열에 있는 $i$보다 큰 숫자들은 모두 $i$의 아래에 있고 $\sigma t$에서도 같은 칸에 있다. $\sigma t$에서 $i$는 같은 열의 다른 칸에 있으므로 원래보다 위에 있고, $\{\sigma t\}<\{t\}$이다. 따라서 $v_t$는 $\{t\}$에 이보다 작은 tabloid들의 일차결합을 더한 것이다. 서로 다른 standard tableau의 tabloid들은 서로 다르므로 이들에 대한 $v_t$들은 일차독립이다.
:::

## Murnaghan–Nakayama 규칙

식 (2)에 의하여 $\rchi^\lambda(\mu)$를 계산하기 위해서는 Schur function에 $p_k$를 곱하는 규칙을 알면 된다. 이 규칙에는 다음의 skew shape이 나타난다. Skew shape $\nu/\lambda$의 칸들이 놓인 행이 $j$번째부터 $i$번째까지의 연속한 행이고, 이 가운데 이웃한 두 행이 항상 정확히 하나의 열을 공유할 때 이를 *border strip*이라 부른다. $r$번째 행과 $r+1$번째 행이 공유하는 열의 개수는 $\max(\nu_{r+1}-\lambda_r,0)$이므로 이 조건은 $\nu_{r+1}=\lambda_r+1$ ($j\leq r<i$)인 것과 같다. 그림으로는 끊어지지 않고 이어져 있으며 $2\times 2$ 정사각형을 포함하지 않는 skew shape이다. 이 때 $\operatorname{ht}(\nu/\lambda)=i-j$를 $\nu/\lambda$의 *height*라 부른다.

::: 정리 13
$k\geq 1$과 partition $\lambda$에 대하여

$$p_ks_\lambda=\sum_\nu(-1)^{\operatorname{ht}(\nu/\lambda)}s_\nu$$

이다. 합은 $\nu/\lambda$가 $k$개의 칸을 갖는 border strip인 $\nu$ 전체에 대한 것이다.
:::
::: 증명
$n\geq\lvert\lambda\rvert+k$인 $n$개의 변수에서 보이면 충분하다. ([§대칭함수, ⁋명제 3](/ko/math/algebraic_combinatorics/symmetric_functions#prop3){: data-lid="snxhv" }) $l_i=\lambda_i+n-i$라 하면

$$p_ka_{\lambda+\delta}=\sum_{\sigma\in S_n}\sgn(\sigma)\Bigl(\sum_{i=1}^n\x_{\sigma(i)}^k\Bigr)\prod_{j=1}^n\x_{\sigma(j)}^{l_j}=\sum_{i=1}^na_{(l_1,\ldots,l_i+k,\ldots,l_n)}$$

이다. $l_i+k$가 어떤 $l_j$와 같으면 해당하는 항은 $0$이다. 그렇지 않으면 $l_{j-1}>l_i+k>l_j$인 $j\leq i$가 유일하게 존재한다. (단, $j=1$이면 첫째 부등식은 없다.) $l_i+k$를 $j$번째로 옮기면 $i-j$개의 성분을 지나므로 해당하는 항은 $(-1)^{i-j}a_{\nu+\delta}$이고, 여기에서

$$\nu_j=\lambda_i+k-i+j,\qquad\nu_{r+1}=\lambda_r+1\quad(j\leq r<i)$$

이고 나머지 $r$에 대해서는 $\nu_r=\lambda_r$이다. $l_i+k>l_j$이므로 $\nu_j>\lambda_j$이고, $j\leq r<i$이면 $\nu_{r+1}=\lambda_r+1>\lambda_{r+1}$이다. 따라서 $\nu/\lambda$는 $j$번째부터 $i$번째 행까지 놓인 height $i-j$의 border strip이고, 그 크기는 $k$이다.

거꾸로 $\nu/\lambda$가 $j$번째부터 $i$번째 행까지 놓인 크기 $k$의 border strip이라 하자. $\nu_{r+1}=\lambda_r+1$ ($j\leq r<i$)이므로

$$k=\sum_{r=j}^i(\nu_r-\lambda_r)=\nu_j+\sum_{r=j}^{i-1}(\lambda_r+1)-\sum_{r=j}^i\lambda_r=\nu_j+(i-j)-\lambda_i$$

이고 $\nu_j=\lambda_i+k-i+j$이다. $\lambda_j<\nu_j\leq\nu_{j-1}=\lambda_{j-1}$로부터 $l_{j-1}>l_i+k>l_j$를 얻으므로, 이는 위의 합에서 $i$에 해당하는 항으로 정확히 한 번 나타난다. 이제 양변을 $a_\delta$로 나누면 [§Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="uh7om" }에 의하여 원하는 식을 얻는다.
:::

::: 따름정리 14 (Murnaghan–Nakayama)
$\lambda,\mu\vdash m$이라 하고, $k$를 $\mu$의 $0$이 아닌 성분, $\bar\mu$를 $\mu$에서 $k$를 하나 제거한 partition이라 하자. 그럼

$$\rchi^\lambda(\mu)=\sum_\kappa(-1)^{\operatorname{ht}(\lambda/\kappa)}\rchi^\kappa(\bar\mu)$$

이다. 합은 $\lambda/\kappa$가 $k$개의 칸을 갖는 border strip인 $\kappa$ 전체에 대한 것이다.
:::
::: 증명
식 (2)에 의하여 $p_\mu=p_kp_{\bar\mu}=\sum_{\kappa\vdash m-k}\rchi^\kappa(\bar\mu)p_ks_\kappa$이다. 우변에 [정리 13](#thm13){: data-lid="5cdoc" }을 적용하고 $s_\lambda$의 계수를 비교하면 된다.
:::

$\mu$의 성분을 제거하는 순서는 자유롭게 고를 수 있다. 특히 $\lambda$에서 크기 $k$의 border strip을 제거할 수 없으면, 길이가 $k$인 cycle을 갖는 모든 $\sigma$에 대하여 $\rchi^\lambda(\sigma)=0$이다.

::: 예시 15
$\rchi^{(4,4,2)}(5,3,2)$를 계산하자. $(4,4,2)$에서 크기가 $5$인 border strip을 제거하는 방법은 다음의 두 가지로, 왼쪽은 height가 $2$이고 $(3,1,1)$이 남으며 오른쪽은 height가 $1$이고 $(4,1)$이 남는다.

{% diagram Math/Algebraic_Combinatorics/Representations_of_Symmetric_Groups-1.svg width="17.30em" alt="(4,4,2)에서 크기가 5인 border strip을 제거하는 두 방법" %}

$(3,1,1)$에서는 크기가 $3$인 border strip을 제거할 수 없으므로 $\rchi^{(3,1,1)}(3,2)=0$이다. $(4,1)$에서는 첫째 행의 오른쪽 세 칸을 제거하여 $(1,1)$을 얻고, $\rchi^{(1,1)}(2)=\sgn((12))=-1$이므로 $\rchi^{(4,1)}(3,2)=-1$이다. 따라서

$$\rchi^{(4,4,2)}(5,3,2)=0-(-1)=1$$

이다.

같은 방법으로 $S_4$의 character table을 구하면 다음과 같다. 첫째 행은 $\mu$, 둘째 행은 cycle type이 $\mu$인 원소의 개수 $4!/z_\mu$이다.

$$\begin{array}{lrrrrr}
&(1^4)&(2,1,1)&(2,2)&(3,1)&(4)\\
&1&6&3&8&6\\[.5em]
\rchi^{(4)}&1&1&1&1&1\\
\rchi^{(3,1)}&3&1&-1&0&-1\\
\rchi^{(2,2)}&2&0&2&-1&0\\
\rchi^{(2,1,1)}&3&-1&-1&0&1\\
\rchi^{(1^4)}&1&-1&1&1&-1
\end{array}$$

가령 $(3,1)$에서 제거할 수 있는 크기 $2$의 border strip은 첫째 행의 오른쪽 두 칸뿐이므로 $\rchi^{(3,1)}(2,2)=\rchi^{(1,1)}(2)=-1$이다.
:::

## Hook length formula

[따름정리 14](#cor14){: data-lid="c5fcj" }를 $\mu=(1^m)$에 반복하여 적용하면 $\dim S^\lambda$가 칸을 하나씩 제거하는 방법의 수, 즉 standard tableau의 개수라는 것을 다시 얻는다. 다음 그림은 크기가 $4$ 이하인 partition들을 칸 하나를 추가하는 관계로 이은 것으로, 각각의 $\lambda$ 아래에 적힌 수는 $\varnothing$에서 칸을 하나씩 추가하여 $\lambda$에 이르는 방법의 수 $f^\lambda$이다.

{% diagram Math/Algebraic_Combinatorics/Representations_of_Symmetric_Groups-2.svg width="27.01em" alt="크기가 4 이하인 partition들과 각각의 standard tableau의 개수" %}

이 개수를 주는 간단한 공식이 있다. $\lambda$의 칸 $(i,j)$에 대하여, $(i,j)$와 그 오른쪽에 있는 같은 행의 칸들, 그리고 그 아래에 있는 같은 열의 칸들의 모임을 $(i,j)$의 *hook*이라 부르고 그 크기를

$$\operatorname{hook}_\lambda(i,j)=(\lambda_i-j)+(\lambda'_j-i)+1$$

로 적어 *hook length*라 부른다.

::: 정리 16 (Frame–Robinson–Thrall)
$\lambda\vdash m$에 대하여

$$f^\lambda=\dim S^\lambda=\frac{m!}{\prod_{(i,j)\in\lambda}\operatorname{hook}_\lambda(i,j)}$$

이다.
:::
::: 증명
$n\geq\ell(\lambda)$에 대하여 $l_i=\lambda_i+n-i$라 하자. 우선 이러한 임의의 $n$에 대하여

$$f^\lambda=\frac{m!}{l_1!\cdots l_n!}\prod_{1\leq i<j\leq n}(l_i-l_j)\tag{3}$$

임을 보이자. $p_1^m=\sum_{\kappa\vdash m}f^\kappa s_\kappa$이므로, $n$개의 변수에서 양변에 $a_\delta$를 곱하면 [§Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="hm6p9" }에 의하여 $a_\delta p_1^m=\sum_{\ell(\kappa)\leq n}f^\kappa a_{\kappa+\delta}$이다. 우변에서 monomial $\x_1^{l_1}\cdots\x_n^{l_n}$은 $\kappa=\lambda$인 항에만 계수 $1$로 나타나므로 $f^\lambda$는 좌변에서 이 monomial의 계수이다. $a_\delta=\sum_{\sigma\in S_n}\sgn(\sigma)\prod_i\x_i^{n-\sigma(i)}$이므로, 음의 정수 $a$에 대하여 $1/a!=0$으로 약속하면

$$f^\lambda=\sum_{\sigma\in S_n}\sgn(\sigma)\frac{m!}{\prod_i(l_i-n+\sigma(i))!}=\frac{m!}{l_1!\cdots l_n!}\det\bigl(l_i(l_i-1)\cdots(l_i-n+j+1)\bigr)_{1\leq i,j\leq n}$$

이다. 행렬의 $(i,j)$ 성분은 $n-j$개의 인자의 곱이고, $l_i$에 대한 $n-j$차 monic polynomial이다. 따라서 열들 사이의 연산으로 이 행렬식은 $\det(l_i^{n-j})=\prod_{i<j}(l_i-l_j)$와 같다.

이제 $n=\ell(\lambda)$로 두자. 각각의 $i$에 대하여

$$\prod_{j=1}^{\lambda_i}\operatorname{hook}_\lambda(i,j)\prod_{r=i+1}^n(l_i-l_r)=l_i!\tag{4}$$

임을 보이면 이들을 모두 곱한 것과 식 (3)으로부터 원하는 식을 얻는다. $i$번째 행의 hook length들은 왼쪽에서 오른쪽으로 strictly decreasing인 양의 정수이고, 그 가운데 가장 큰 것은 $\lambda'_1=n$이므로 $\operatorname{hook}_\lambda(i,1)=(\lambda_i-1)+(n-i)+1=l_i$이다. 또 $1\leq l_i-l_{i+1}<\cdots<l_i-l_n\leq l_i$이다. 이들은 모두 $\lambda_i+(n-i)=l_i$개이므로, 어떤 $\operatorname{hook}_\lambda(i,j)$도 $l_i-l_r$과 같지 않음을 보이면 이들은 $1,\ldots,l_i$를 한 번씩 나열한 것이다. $r\leq\lambda'_j$이면 $\lambda_r\geq j$이므로

$$l_i-l_r=\lambda_i-\lambda_r+r-i\leq\lambda_i-j+\lambda'_j-i<\operatorname{hook}_\lambda(i,j)$$

이다. $r>\lambda'_j$이면 $\lambda_r\leq j-1$이므로 $l_i-l_r\geq\lambda_i-j+1+\lambda'_j+1-i>\operatorname{hook}_\lambda(i,j)$이다.
:::

::: 예시 17
다음 그림은 $\lambda=(5,4,1)$의 각 칸에 hook length를 적은 것이다. 색칠된 칸들은 칸 $(1,2)$의 hook이고, 그 크기는 $5$이다.

{% diagram Math/Algebraic_Combinatorics/Representations_of_Symmetric_Groups-3.svg width="8.73em" alt="(5,4,1)의 각 칸의 hook length" %}

따라서 $S_{10}$의 irreducible representation $S^{(5,4,1)}$의 차원은

$$\frac{10!}{7\cdot 5\cdot 4\cdot 3\cdot 1\cdot 5\cdot 3\cdot 2\cdot 1\cdot 1}=\frac{3628800}{12600}=288$$

이다. 또 $i=1$에서 식 (4)를 확인하면 $l=(7,5,1)$이고, 첫째 행의 hook length $7,5,4,3,1$과 $l_1-l_2=2$, $l_1-l_3=6$이 $1,\ldots,7$을 한 번씩 나열한다.
:::

---

**참고문헌**

**[Jam]** G. D. James, *The representation theory of the symmetric groups*, Lecture Notes in Mathematics 682, Springer, 1978.  
**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[Sag]** B. E. Sagan, *The symmetric group*, 2nd ed., Springer, 2001.  
**[FRT]** J. S. Frame, G. de B. Robinson and R. M. Thrall, *The hook graphs of the symmetric group*, Canadian Journal of Mathematics 6 (1954), 316–324.
