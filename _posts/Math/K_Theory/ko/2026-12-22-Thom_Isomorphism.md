---
title: "Splitting principle과 Thom isomorphism"
description: "K-theory의 Leray–Hirsch 정리로 projective bundle의 K-theory를 계산하고, 이로부터 splitting principle과 complex vector bundle의 Thom class, Thom isomorphism, Gysin sequence를 얻는다."
excerpt: "Projective bundle의 K-theory, splitting principle, Thom class와 Thom isomorphism, Gysin sequence"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/thom_isomorphism
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 4

published: false

---

[§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="7ia8h" }에 의하여 product space $X\times\CP^n$의 $K$-theory는 $K^\ast(X)$로부터 결정된다. 이 글에서는 이를 곱이 아닌 경우로 확장하여, $X$ 위의 vector bundle $E$로부터 만들어지는 공간들, 즉 projective bundle과 sphere bundle의 $K$-theory를 $K^\ast(X)$와 $E$로 나타낸다. 그 과정에서 임의의 vector bundle을 line bundle들의 direct sum인 것처럼 다룰 수 있게 해 주는 splitting principle과, cohomology에서와 같은 역할을 하는 Thom isomorphism을 얻는다.

공간에 대한 가정과 $K^\ast(X)=K^0(X)\oplus K^1(X)$ 등의 표기는 앞 글을 따른다. 특히 base space는 compact Hausdorff space이고 vector bundle은 complex vector bundle이다.

## Leray–Hirsch 정리

[\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 1](/ko/math/algebraic_topology/projective_bundles#thm1){: data-lid="xx3yn" }은 fiber의 cohomology가 total space의 class들의 restriction으로 얻어지는 fiber bundle에 대하여 total space의 cohomology를 계산해 주었다. $K$-theory에서도 같은 주장이 성립하며, 여기서는 fiber가 [§K-이론의 코호몰로지적 구조, ⁋명제 13](/ko/math/k-theory/k_theory_as_cohomology#prop13){: data-lid="if8l2" }의 가정을 만족하는 경우만을 다룬다.

::: 정리 1 (Leray–Hirsch)
Compact Hausdorff space $X$ 위의 fiber bundle $\pi:P\rightarrow X$의 fiber $F$가 closed subset들의 열 $\emptyset=F_0\subseteq F_1\subseteq\cdots\subseteq F_r=F$를 갖고, 각각의 $F_k/F_{k-1}$이 짝수 차원의 sphere와 homeomorphic하다 하자. 만일 $c_1,\ldots,c_r\in K^0(P)$가 존재하여 모든 $x\in X$에 대해 이들의 restriction이 $K^0(\pi^{-1}(x))$의 $\mathbb{Z}$-basis를 이룬다면, $K^\ast(P)$는 $\pi^\ast$를 통해 $K^\ast(X)$-module로 보았을 때 $c_1,\ldots,c_r$을 basis로 갖는 free module이다.
:::
::: 증명
$X$의 closed subset $B$에 대하여 $P_B=\pi^{-1}(B)$라 하고, $B$의 closed subset $A$에 대하여

$$\Phi_{B,A}:K^\ast(B,A)^{\oplus r}\rightarrow K^\ast(P_B,P_A);\qquad(\beta_i)\mapsto\sum_{i=1}^r\pi^\ast(\beta_i)\cdot c_i\vert_{P_B}$$

로 정의하자. $A=\emptyset$이면 이를 $\Phi_B$로 적는다. 보일 것은 $\Phi_X$가 isomorphism이라는 것이다. $\Phi_{B,A}$는 restriction과 호환되고, $c_i\vert_{P_B}\in K^0(P_B)$이므로 [§K-이론의 코호몰로지적 구조, ⁋명제 11](/ko/math/k-theory/k_theory_as_cohomology#prop11){: data-lid="z13jz" }에 의하여 connecting homomorphism과도 호환된다. 즉 $(B,A)$의 six-term exact sequence를 $r$번 더한 것과 $(P_B,P_A)$의 six-term exact sequence 사이의 commutative diagram을 준다. 따라서 [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="uu84h" }에 의하여 $\Phi_B,\Phi_A,\Phi_{B,A}$ 중 둘이 isomorphism이면 나머지 하나도 isomorphism이다.

우선 각각의 점 $x\in X$가, $N$에 포함되는 모든 closed subset $B$에 대하여 $\Phi_B$가 isomorphism이도록 하는 closed neighborhood $N$을 가짐을 보이자. $x$의 closed neighborhood $N$을 $P_N\cong N\times F$이도록 잡고, $K^0(F)$의 $\mathbb{Z}$-basis $f_1,\ldots,f_r$을 고정하자. [§K-이론의 코호몰로지적 구조, ⁋명제 13](/ko/math/k-theory/k_theory_as_cohomology#prop13){: data-lid="8sfr0" }에 의하여

$$c_i\vert_{P_N}=\sum_{j=1}^ra_{ij}\boxtimes f_j\qquad(a_{ij}\in K^0(N))$$

으로 쓸 수 있다. 각각의 $a_{ij}$는 두 vector bundle의 차이므로, $N$을 더 작은 closed neighborhood로 바꾸어 이들 유한 개의 bundle이 모두 trivial이라 하면 $a_{ij}$는 모두 정수이다. $x$ 위의 fiber로 제한하면 가정에 의하여 $(a_{ij})\in\GL(r;\mathbb{Z})$이다. 이제 $B$가 $N$의 closed subset이면 같은 명제에 의하여 $1\boxtimes f_1,\ldots,1\boxtimes f_r$이 $K^\ast(P_B)=K^\ast(B\times F)$의 $K^\ast(B)$-basis이고, $c_i\vert_{P_B}$들은 이들을 가역인 정수 행렬로 바꾼 것이므로 다시 basis이다.

$X$가 compact이므로 위와 같은 유한 개의 closed neighborhood $N_1,\ldots,N_m$으로 $X$를 덮을 수 있다. $B_k=N_1\cup\cdots\cup N_k$로 두고 $\Phi_{B_k}$가 isomorphism임을 귀납법으로 보이자. $k=0$이면 자명하다. $B_k/B_{k-1}=N_k/(N_k\cap B_{k-1})$이고 $P$에서도 마찬가지이므로 $\Phi_{B_k,B_{k-1}}$은 $\Phi_{N_k,N_k\cap B_{k-1}}$과 같다. $\Phi_{N_k}$와 $\Phi_{N_k\cap B_{k-1}}$이 isomorphism이므로 이는 isomorphism이고, 귀납적 가정에 의하여 $\Phi_{B_{k-1}}$이 isomorphism이므로 $\Phi_{B_k}$도 isomorphism이다.
:::

## 사영다발의 K-이론

[정리 1](#thm1){: data-lid="ojkdu" }을 $X$ 위의 rank $n\geq 1$ vector bundle $E$의 projective bundle $\pi:\mathbb{P}(E)\rightarrow X$에 적용하자. ([\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정의 2](/ko/math/algebraic_topology/projective_bundles#def2){: data-lid="qtxic" }) 그 위의 tautological line bundle을 $L\subseteq\pi^\ast E$라 하면, $L$의 각 fiber $\mathbb{P}(E_x)\cong\CP^{n-1}$로의 restriction은 $H$이다. 따라서 [§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="taigq" }에 의하여 $1,[L],\ldots,[L]^{n-1}$의 restriction은 $K^0(\CP^{n-1})$의 basis $1,x,\ldots,x^{n-1}$과 대각성분이 $1$인 삼각행렬로 연결되고, [정리 1](#thm1){: data-lid="v7uft" }의 가정을 만족한다. 남은 것은 $[L]^n$을 이들로 나타내는 것이며, 그 계수는 $E$의 exterior power로 주어진다.

Vector bundle $E$에 대하여, fiber가 $\bigwedge^iE_x$인 vector bundle을 $\lambda^i(E)$로 적고

$$\lambda_t(E)=\sum_{i\geq 0}[\lambda^i(E)]t^i\in K^0(X)[t]$$

로 두자. $\lambda^0(E)=\varepsilon^1$이고 $i>n$이면 $\lambda^i(E)=0$이다. [\[다중선형대수학\] §텐서대수, ⁋명제 13](/ko/math/multilinear_algebra/tensor_algebras#prop13){: data-lid="ptfzp" }의 basis를 두 vector bundle의 local trivialization에 적용하면 $\lambda^k(E\oplus E')\cong\bigoplus_{i+j=k}\lambda^i(E)\otimes\lambda^j(E')$이므로

$$\lambda_t(E\oplus E')=\lambda_t(E)\lambda_t(E')\tag{1}$$

이다. 가령 line bundle $M$에 대하여 $\lambda_t(M)=1+[M]t$이다.

::: 정리 2
Compact Hausdorff space $X$ 위의 rank $n\geq 1$ vector bundle $E$에 대하여

$$p_E(\y)=\sum_{i=0}^n(-1)^i[\lambda^i(E)]\y^{n-i}\in K^0(X)[\y]$$

로 두면, $\y\mapsto[L]$은 $K^\ast(X)$-algebra의 isomorphism

$$K^\ast(X)[\y]/(p_E(\y))\cong K^\ast(\mathbb{P}(E))$$

를 정의한다. 특히 $\pi^\ast:K^\ast(X)\rightarrow K^\ast(\mathbb{P}(E))$는 단사이고, 그 image는 $K^\ast(X)$-module로서 direct summand이다.
:::
::: 증명
Quotient map $\pi^\ast E\rightarrow\pi^\ast E/L$에 [§위상적 K-이론, ⁋명제 2](/ko/math/k-theory/topological_k_theory#prop2){: data-lid="bfta5" }를 적용하면 rank $n-1$인 vector bundle $Q$에 대하여 $\pi^\ast E\cong L\oplus Q$이다. 식 (1)에 의하여

$$\pi^\ast\lambda_t(E)=(1+[L]t)\lambda_t(Q)$$

이고, $\lambda_t(Q)$는 $t$에 대한 polynomial이므로 양변에 $t=-[L]^{-1}$을 대입할 수 있다. 그럼 우변은 $0$이고, 좌변에 $[L]^n$을 곱하면 $p_E([L])=0$을 얻는다. 따라서 $\y\mapsto[L]$은 주어진 homomorphism을 잘 정의한다. $p_E(\y)$는 최고차항의 계수가 $1$인 degree $n$의 polynomial이므로 좌변은 $1,\y,\ldots,\y^{n-1}$을 basis로 갖는 free $K^\ast(X)$-module이고, 우변은 [정리 1](#thm1){: data-lid="lrhyd" }에 의하여 $1,[L],\ldots,[L]^{n-1}$을 basis로 갖는 free $K^\ast(X)$-module이므로 이는 isomorphism이다.
:::

$E=\varepsilon^n$이면 $p_E(\y)=(\y-1)^n$이므로 [정리 2](#thm2){: data-lid="lp9i5" }는 [§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="pv70i" }로 돌아간다.

::: 예시 3
정수 $k$에 대하여 $\CP^1$ 위의 vector bundle $E=H^{\otimes k}\oplus\varepsilon^1$의 projective bundle을 $Y_k$라 하자. 가령 $Y_0=S^2\times S^2$이다. $[H^{\otimes k}]=1+kb$이므로

$$p_E(\y)=(\y-1-kb)(\y-1)$$

이고, $u=[L]-1$로 두면 [정리 2](#thm2){: data-lid="hlumf" }에 의하여

$$K^0(Y_k)=\mathbb{Z}[b,u]/(b^2,u^2-kbu)$$

이다. 이는 $1,b,u,bu$를 $\mathbb{Z}$-basis로 갖는다. 이 ring의 구조로 $Y_k$들을 구별할 수 있다. Rank가 $0$인 원소들의 ideal $I$는 $b,u,bu$로 생성되는 subgroup이고, $m_1,m_2,m_3\in\mathbb{Z}$에 대하여

$$(m_1b+m_2u+m_3bu)^2=(2m_1m_2+km_2^2)bu$$

이다. 따라서 $k$가 짝수이면 $I$의 모든 원소의 제곱은 $2K^0(Y_k)$에 속하지만, $k$가 홀수이면 $u^2=kbu$는 그렇지 않다. 즉 $k$가 홀수이면 $Y_k$는 $S^2\times S^2$와 homotopy equivalent하지 않다.
:::

## Splitting principle

[정리 2](#thm2){: data-lid="m01h5" }의 증명에서 본 것과 같이, $E$를 $\mathbb{P}(E)$로 pullback하면 line bundle $L$이 direct summand로 떨어져 나오고 이 pullback은 $K$-theory에서 단사이다. 이를 반복하면 다음을 얻는다.

::: 정리 4 (Splitting principle)
Compact Hausdorff space $X$ 위의 rank $n\geq 1$ vector bundle $E$에 대하여, compact Hausdorff space $F(E)$와 연속함수 $\rho:F(E)\rightarrow X$가 존재하여 다음을 만족한다.

1. $\rho^\ast:K^\ast(X)\rightarrow K^\ast(F(E))$는 단사이고, 그 image는 $K^\ast(X)$-module로서 direct summand이다.
2. $\rho^\ast E$는 line bundle들의 direct sum $L_1\oplus\cdots\oplus L_n$과 isomorphic하다.
:::
::: 증명
$n$에 대한 귀납법을 사용한다. $n=1$이면 $\rho=\id_X$로 두면 된다. $n\geq 2$라 하고 [정리 2](#thm2){: data-lid="tstsh" }의 증명에서와 같이 $\pi:\mathbb{P}(E)\rightarrow X$ 위에서 $\pi^\ast E\cong L\oplus Q$로 쓰자. $\mathbb{P}(E)$는 compact Hausdorff이고 $Q$의 rank는 $n-1$이므로 귀납적 가정에 의하여 $\rho':F(Q)\rightarrow\mathbb{P}(E)$가 존재한다. $F(E)=F(Q)$, $\rho=\pi\circ\rho'$으로 두면 둘째 조건은 분명하다. 첫째 조건은 $\pi^\ast$와 $\rho'^\ast$가 각각 왼쪽 역원인 $K^\ast(X)$-linear map과 $K^\ast(\mathbb{P}(E))$-linear map을 가지므로 이들의 합성이 $\rho^\ast$의 왼쪽 역원인 $K^\ast(X)$-linear map이라는 것에서 얻어진다.
:::

여기서 구성한 $F(E)$는 [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 5](/ko/math/algebraic_topology/projective_bundles#thm5){: data-lid="mgvgk" }의 것과 같으므로, $\rho^\ast$는 $K$-theory와 cohomology 모두에서 단사이다. 또 여러 개의 vector bundle이 주어지면 이 구성을 차례로 반복하여 이들을 동시에 line bundle들의 direct sum으로 만들 수 있다. 따라서 vector bundle들에 대한 $K$-theory의 등식이 pullback과 호환된다면, 이를 line bundle들의 direct sum에 대해서만 보이면 충분하다. $\rho^\ast E\cong L_1\oplus\cdots\oplus L_n$이면 식 (1)로부터

$$\rho^\ast\lambda_t(E)=\prod_{i=1}^n(1+[L_i]t)$$

이므로, $\rho^\ast[\lambda^i(E)]$는 $[L_1],\ldots,[L_n]$의 $i$번째 elementary symmetric polynomial이다.

## Thom class

Rank $n$ vector bundle $E\rightarrow X$에 Hermitian metric을 하나 고정하고, 길이가 $1$ 이하인 벡터들과 길이가 $1$인 벡터들로 이루어진 disk bundle과 sphere bundle을 각각 $D(E)$와 $S(E)$로 적자. 이들은 compact Hausdorff이고, quotient space

$$\operatorname{Th}(E)=D(E)/S(E)$$

를 $E$의 *Thom space*라 부른다. $E=\varepsilon^n$이면 $\operatorname{Th}(E)=X_+\wedge S^{2n}$이므로, [§Bott 주기성, ⁋정리 17](/ko/math/k-theory/bott_periodicity#thm17){: data-lid="xkajm" }을 반복하면 $K^\ast(X)\cong\widetilde{K}^\ast(\operatorname{Th}(\varepsilon^n))$이다. 우리의 목표는 이를 임의의 $E$로 일반화하는 것이다. [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="znkxy" }가 cohomology에서 하는 일이 바로 이것이다. 이를 위해 Thom space를 projective bundle로 나타낸다.

$X$ 위의 vector bundle $E\oplus\varepsilon^1$의 projective bundle을 생각하자. $E\subseteq E\oplus\varepsilon^1$은 closed subset $\mathbb{P}(E)\subseteq\mathbb{P}(E\oplus\varepsilon^1)$을 정의한다. $v\in E_x$와 $a\in\mathbb{C}$가 정의하는 $\mathbb{P}(E_x\oplus\mathbb{C})$의 점을 $[v:a]$로 적자.

::: 보조정리 5
$\varphi:D(E)\rightarrow\mathbb{P}(E\oplus\varepsilon^1)$, $\varphi(v)=[v:\sqrt{1-\lvert v\rvert^2}]$은 homeomorphism

$$\operatorname{Th}(E)\cong\mathbb{P}(E\oplus\varepsilon^1)/\mathbb{P}(E)$$

를 유도한다.
:::
::: 증명
$\varphi$는 연속이고 $S(E)$를 $\mathbb{P}(E)$로 보낸다. $\mathbb{P}(E\oplus\varepsilon^1)\setminus\mathbb{P}(E)$의 점은 유일한 $w\in E$에 대하여 $[w:1]$의 꼴이고, $v\mapsto v/\sqrt{1-\lvert v\rvert^2}$은 $D(E)\setminus S(E)$에서 $E$로의 일대일 대응이므로 $\varphi$는 $D(E)\setminus S(E)$와 $\mathbb{P}(E\oplus\varepsilon^1)\setminus\mathbb{P}(E)$ 사이의 일대일 대응이다. 따라서 $\varphi$가 유도하는 $\operatorname{Th}(E)\rightarrow\mathbb{P}(E\oplus\varepsilon^1)/\mathbb{P}(E)$는 compact Hausdorff space들 사이의 연속인 전단사이고, homeomorphism이다.
:::

$\varphi(v)$는 $v$ 위에 있는 unit hemisphere의 점 $\bigl(v,\sqrt{1-\lvert v\rvert^2}\bigr)$를 지나는 직선이고, $\lvert v\rvert=1$이면 이 직선은 $E$에 포함된다.

{% diagram Math/K_Theory/Thom_Isomorphism-1.svg width="23.45em" alt="한 fiber에서 v에 대응되는 E⊕ε^1의 직선 φ(v)" %}

$\mathbb{P}(E\oplus\varepsilon^1)$ 위의 tautological line bundle도 $L$로 적자. 이를 $\mathbb{P}(E)$로 제한하면 $\mathbb{P}(E)$의 tautological line bundle이다. 또 $K^0(X)$의 원소

$$\lambda_{-1}(E)=\sum_{i=0}^n(-1)^i[\lambda^i(E)]$$

를 생각하자. 이는 $\lambda_t(E)$에 $t=-1$을 대입한 것이고 $p_E(1)$과 같다.

::: 정리 6 (Thom isomorphism)
Compact Hausdorff space $X$ 위의 rank $n\geq 1$ vector bundle $E$에 대하여, $K^0(\mathbb{P}(E\oplus\varepsilon^1))$에서의 image가

$$p_E([L])=\sum_{i=0}^n(-1)^i[\lambda^i(E)][L]^{n-i}$$

인 유일한 원소 $u_E\in\widetilde{K}^0(\operatorname{Th}(E))=K^0(\mathbb{P}(E\oplus\varepsilon^1),\mathbb{P}(E))$가 존재하고, 다음이 성립한다.

1. $\alpha\mapsto\pi^\ast\alpha\cdot u_E$는 isomorphism $K^\ast(X)\rightarrow\widetilde{K}^\ast(\operatorname{Th}(E))$이다.
2. 연속함수 $f:X'\rightarrow X$에 대하여, $f$가 유도하는 $\operatorname{Th}(f^\ast E)\rightarrow\operatorname{Th}(E)$를 따른 $u_E$의 pullback은 $u_{f^\ast E}$이다. 특히 $u_E$를 각 점 $x$ 위의 fiber로 제한한 것은 $\widetilde{K}^0(D(E_x)/S(E_x))\cong\widetilde{K}^0(S^{2n})\cong\mathbb{Z}$의 generator이다.
3. Zero section $X\rightarrow D(E)$와 quotient map $D(E)\rightarrow\operatorname{Th}(E)$의 합성을 따른 $u_E$의 pullback은 $\lambda_{-1}(E)$이다.
:::
::: 증명
$\lambda_t(E\oplus\varepsilon^1)=(1+t)\lambda_t(E)$이고 $p_E(\y)=\y^n\lambda_{-1/\y}(E)$이므로

$$p_{E\oplus\varepsilon^1}(\y)=(\y-1)p_E(\y)$$

이다. 따라서 [정리 2](#thm2){: data-lid="e2bk0" }에 의하여 restriction $K^\ast(\mathbb{P}(E\oplus\varepsilon^1))\rightarrow K^\ast(\mathbb{P}(E))$는 quotient map

$$K^\ast(X)[\y]/\bigl((\y-1)p_E(\y)\bigr)\rightarrow K^\ast(X)[\y]/\bigl(p_E(\y)\bigr)$$

이다. 이는 전사이고 그 kernel은 $p_E(\y)$로 생성된다. $(\y-1)p_E(\y)=0$이므로 임의의 $g(\y)$에 대하여 $g(\y)p_E(\y)=g(1)p_E(\y)$이고, 즉 kernel의 원소는 모두 $\alpha p_E(\y)$ ($\alpha\in K^\ast(X)$)의 꼴이다. 또 $p_E(\y)$는 최고차항의 계수가 $1$인 degree $n$의 polynomial이고 정의역은 $1,\y,\ldots,\y^n$을 basis로 갖는 free $K^\ast(X)$-module이므로, $\alpha p_E(\y)=0$이면 $\alpha=0$이다. 그러므로 $\alpha\mapsto\alpha p_E(\y)$는 $K^\ast(X)$에서 kernel로의 isomorphism이다.

한편 restriction이 전사이므로 pair $(\mathbb{P}(E\oplus\varepsilon^1),\mathbb{P}(E))$의 connecting homomorphism은 $0$이고, [§K-이론의 코호몰로지적 구조, ⁋정리 6](/ko/math/k-theory/k_theory_as_cohomology#thm6){: data-lid="00ade" }에 의하여 $\widetilde{K}^\ast(\operatorname{Th}(E))$는 이 kernel로 단사적으로 옮겨져 그 전체와 같다. 이로부터 $u_E$의 존재와 유일성, 그리고 첫째 결과를 얻는다.

둘째 결과의 naturality는 $\lambda^i$와 $L$이 pullback과 호환되는 것과 $u_E$의 유일성에서 얻어진다. $X$가 한 점이면 첫째 결과에 의하여 $u_E$는 $\widetilde{K}^0(\operatorname{Th}(E))$를 생성한다. 셋째 결과를 보이자. $\varphi$와 zero section의 합성은 $x\mapsto[0:1]$이고, 이 점에서 $L$의 fiber는 $\{0\}\oplus\mathbb{C}\subseteq E_x\oplus\mathbb{C}$이므로 이 함수를 따른 $L$의 pullback은 trivial line bundle이다. 따라서 $p_E([L])$의 pullback은 $p_E(1)=\lambda_{-1}(E)$이다.
:::

[정리 6](#thm6){: data-lid="f1g9r" }의 $u_E$를 $E$의 *Thom class*라 부른다. $X$가 한 점이고 $E=\mathbb{C}$이면 $u_E=[L]-1$이 바로 Bott class $b$이며, 일반적으로 $E$가 line bundle이면 $u_E$의 image는 $[L]-[E]$이다. Cohomology의 Thom class를 zero section으로 제한하면 Euler class를 얻으므로 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 3](/ko/math/algebraic_topology/characteristic_classes#def3){: data-lid="pi9qe" }), 셋째 결과는 $\lambda_{-1}(E)$가 $K$-theory에서 Euler class의 역할을 한다는 것을 뜻한다. 실제로 $E$가 어디서도 $0$이 아닌 continuous section을 가지면 $E\cong E'\oplus\varepsilon^1$이고 $\lambda_{-1}(E)=\lambda_{-1}(E')\lambda_{-1}(\varepsilon^1)=0$이다. 문헌에 따라서는 $u_E$에 $K^0(X)$의 unit $(-1)^n[\lambda^n(E)]^{-1}$을 곱한 것을 Thom class로 정하기도 한다. $\lambda^{n-i}(E)\cong\lambda^i(E^\vee)\otimes\lambda^n(E)$로부터

$$\lambda_{-1}(E^\vee)=(-1)^n[\lambda^n(E)]^{-1}\lambda_{-1}(E)$$

이므로, 이 class의 zero section으로의 restriction은 $\lambda_{-1}(E^\vee)$이다.

## Gysin sequence

Thom isomorphism을 pair $(D(E),S(E))$의 six-term exact sequence에 대입하면 sphere bundle의 $K$-theory를 계산할 수 있다.

::: 정리 7 (Gysin sequence)
Compact Hausdorff space $X$ 위의 rank $n\geq 1$ vector bundle $E$와 그 sphere bundle $\pi:S(E)\rightarrow X$에 대하여, 다음의 순환하는 sequence

{% diagram Math/K_Theory/Thom_Isomorphism-2.svg width="25.49em" alt="K-theory의 Gysin sequence" %}

는 exact이다.
:::
::: 증명
$K^\ast(D(E),S(E))=\widetilde{K}^\ast(\operatorname{Th}(E))$를 [정리 6](#thm6){: data-lid="7r280" }의 isomorphism을 통해 $K^\ast(X)$로 바꾸고, $D(E)\rightarrow X$가 homotopy equivalence이므로 $K^\ast(D(E))$를 $K^\ast(X)$로 바꾸자. 뒤의 isomorphism의 역은 zero section을 따른 pullback이므로, [정리 6](#thm6){: data-lid="ohnjt" }의 셋째 결과에 의하여 $K^\ast(D(E),S(E))\rightarrow K^\ast(D(E))$는 $\alpha\mapsto\alpha\cdot\lambda_{-1}(E)$가 된다. $K^\ast(D(E))\rightarrow K^\ast(S(E))$는 $\pi^\ast$가 된다.
:::

특히 $K^1(X)=0$이면

$$K^0(S(E))\cong K^0(X)/(\lambda_{-1}(E)),\qquad K^1(S(E))\cong\{\alpha\in K^0(X)\mid\alpha\cdot\lambda_{-1}(E)=0\}$$

이고, 첫째는 ring isomorphism이다. 가령 $\CP^n$ 위의 $H$의 sphere bundle은 $S^{2n+1}$이고 $\lambda_{-1}(H)=1-[H]=-x$이므로, 이 식은 $\mathbb{Z}[\x]/(\x^{n+1})$에서 $\x$를 곱하는 homomorphism의 cokernel과 kernel로서 $K^0(S^{2n+1})\cong\mathbb{Z}$, $K^1(S^{2n+1})\cong\mathbb{Z}$를 준다. $H$ 대신 $H^{\otimes k}$를 사용하면 더 흥미로운 공간을 얻는다.

::: 예시 8
정수 $k\geq 2$와 $n\geq 1$에 대하여, $k$-th root of unity들의 group $\mu_k$가 스칼라곱으로 $S^{2n+1}\subseteq\mathbb{C}^{n+1}$에 작용하는 것의 quotient $\Lambda_k^n=S^{2n+1}/\mu_k$를 *lens space*라 부른다. $k=2$이면 이는 real projective space $\RP^{2n+1}$이다. $S^{2n+1}=S(H)$에서 $S(H^{\otimes k})$로의 함수 $v\mapsto v^{\otimes k}$는 전사이고 두 점이 같은 image를 갖는 것은 $\mu_k$의 같은 orbit에 속하는 것과 동치이므로, $\Lambda_k^n\cong S(H^{\otimes k})$이다. $\lambda_{-1}(H^{\otimes k})=1-(1+x)^k$이므로

$$K^0(\Lambda_k^n)\cong\mathbb{Z}[\x]/\bigl(\x^{n+1},(1+\x)^k-1\bigr)$$

이다. $(1+\x)^k-1=\x g(\x)$로 쓰면 $g(\x)=k+\frac{k(k-1)}{2}\x+\cdots$이다. $g(\x)$를 곱하는 것은 $\mathbb{Z}[\x]/(\x^{n+1})$ 위에서 대각성분이 모두 $k$인 삼각행렬로 주어지므로 단사이고, 따라서 $K^1(\Lambda_k^n)$은 $\x$를 곱하는 homomorphism의 kernel $\mathbb{Z}\x^n\cong\mathbb{Z}$이다. 한편 $\widetilde{K}^0(\Lambda_k^n)$은 $\x$로 생성되는 ideal이므로

$$\widetilde{K}^0(\Lambda_k^n)\cong\x\mathbb{Z}[\x]/\bigl(\x^{n+1},\x g(\x)\bigr)\cong\mathbb{Z}[\x]/\bigl(\x^n,g(\x)\bigr)$$

이고, 같은 이유로 이는 order가 $k^n$인 finite abelian group이다.

$k=2$이면 $g(\x)=\x+2$이므로 $\widetilde{K}^0(\RP^{2n+1})\cong\mathbb{Z}/2^n$이다. $k=4$, $n=2$이면 $g(\x)\equiv 4+6\x\pmod{\x^2}$이므로 $\widetilde{K}^0(\Lambda_4^2)$는 $\mathbb{Z}^2$를 $(4,6)$과 $(0,4)$로 생성되는 subgroup으로 나눈 것이다. 성분들의 최대공약수가 $2$이고 행렬식이 $16$이므로

$$\widetilde{K}^0(\Lambda_4^2)\cong\mathbb{Z}/2\oplus\mathbb{Z}/8$$

이다. 이를 $\Lambda_k^n\cong S(H^{\otimes k})$의 cohomology와 비교하자. $c_1(H^{\otimes k})=kc_1(H)$이므로 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 5](/ko/math/algebraic_topology/characteristic_classes#thm5){: data-lid="sra5i" }에 의하여, $1\leq i\leq n$일 때 $H^{2i}(\Lambda_k^n;\mathbb{Z})$는 $kc_1(H)$를 곱하는 $H^{2i-2}(\CP^n;\mathbb{Z})\rightarrow H^{2i}(\CP^n;\mathbb{Z})$의 cokernel $\mathbb{Z}/k$이다. 이들의 direct sum은 $\widetilde{K}^0(\Lambda_k^n)$과 order가 같지만 $k=4$, $n=2$일 때 $(\mathbb{Z}/4)^2$으로 서로 isomorphic하지 않다.
:::

---

**참고문헌**

**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.
