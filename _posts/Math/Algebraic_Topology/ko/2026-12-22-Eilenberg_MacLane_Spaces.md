---
title: "Eilenberg–MacLane 공간"
description: "Homotopy group이 하나의 degree에만 있는 Eilenberg–MacLane space를 구성하고 그 유일성을 증명한다. 이 공간이 CW complex의 cohomology를 represent하는 것을 보이고, 이로부터 cohomology operation과 Steenrod square를 살펴본다."
excerpt: "K(G,n)의 구성과 유일성, cohomology의 representability, cohomology operation과 Steenrod square"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/eilenberg_maclane_spaces
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-12-22
weight: 19

published: false

---

Sphere $S^n$은 homology가 가장 단순한 공간이지만 그 homotopy group은 매우 복잡하다. 반대로 homotopy group이 가장 단순한, 즉 단 하나의 degree에서만 $0$이 아닌 공간을 생각할 수 있다. [§분류공간, ⁋예시 10](/ko/math/algebraic_topology/classifying_spaces#ex10){: data-lid="8s71n" }에서 본 것과 같이 discrete group $G$의 classifying space $\B G$가 그러한 공간의 예시이다. 이번 글에서는 이를 임의의 degree로 일반화하고, 이렇게 얻은 공간으로의 homotopy class들이 정확히 cohomology class들임을 증명한다.

이 글에서 CW complex의 base point는 $0$-cell이고, $[X,Y]$와 $[X,Y]_\ast$는 [§CW 복체, ⁋명제 9](/ko/math/algebraic_topology/cw_complexes#prop9){: data-lid="pj0dv" }에서와 같이 각각 base point를 고려하지 않은 homotopy class와 base point를 보존하는 homotopy class의 집합이다.

## Eilenberg–MacLane space의 구성

::: 정의 1
정수 $n\geq 1$과 group $G$가 주어졌다 하고, $n\geq 2$이면 $G$가 abelian이라 하자. Path-connected CW complex $K$와 isomorphism $\pi_n(K)\cong G$가 주어지고 모든 $i\neq n$, $i\geq 1$에 대하여 $\pi_i(K)=0$일 때, $K$를 *Eilenberg–MacLane space*라 부르고 $K(G,n)$으로 적는다.
:::

$n\geq 2$일 때 $G$가 abelian이어야 하는 것은 $\pi_n$이 abelian이기 때문이다. $K(G,n)$의 구성과 유일성은 모두 다음의 관찰에 기초한다.

::: 보조정리 2
$(X,A)$가 relative CW complex이고 $Y$가 path-connected space라 하자. $X\setminus A$가 $k$-cell을 갖는 모든 $k\geq 2$에 대하여 $\pi_{k-1}(Y)=0$이라면, 임의의 연속함수 $A\rightarrow Y$는 $X$로 확장된다.
:::
::: 증명
Cell의 차원을 따라 차례로 확장하면 된다. $X^{k-1}$에서 정의된 함수와 attaching map의 합성 $\partial D^k\rightarrow Y$는, $k\geq 2$이면 가정에 의하여 null-homotopic이고 $k=1$이면 $Y$가 path-connected이므로 $D^k$로 확장된다. $k=0$이면 확장할 값을 임의로 정하면 된다.
:::

::: 명제 3
[정의 1](#def1){: data-lid="abr8x" }의 $n$과 $G$에 대하여, $(n-1)$-skeleton이 한 점인 $K(G,n)$이 존재한다.
:::
::: 증명
먼저 $X^{n-1}$이 한 점이고 $\dim X\leq n+1$이며 $\pi_n(X)\cong G$인 CW complex $X$를 만들자. $G$의 generator들 $g_\alpha$와 이들 사이의 관계들 $r_\beta$를 택한다. $n=1$이면 $r_\beta$는 $g_\alpha$들이 생성하는 free group의 원소이고 $G$는 이들이 생성하는 normal subgroup으로 나눈 quotient이며, $n\geq 2$이면 $r_\beta$는 $g_\alpha$들이 생성하는 free abelian group의 원소이고 $G$는 이들이 생성하는 subgroup으로 나눈 quotient이다. 어느 경우이든 이 free group 또는 free abelian group은 $\pi_n(\bigvee_\alpha S^n_\alpha)$이므로, 각각의 $r_\beta$를 나타내는 함수를 attaching map으로 하여 $\bigvee_\alpha S^n_\alpha$에 $(n+1)$-cell들을 붙인 공간을 $X$라 하자. $n=1$이면 [§Homotopy excision과 suspension, ⁋명제 11](/ko/math/algebraic_topology/homotopy_excision#prop11){: data-lid="rorle" }의 첫째 결과의 증명에 의하여, $n\geq 2$이면 [§Homotopy excision과 suspension, ⁋명제 10](/ko/math/algebraic_topology/homotopy_excision#prop10){: data-lid="bs4s9" }에 의하여 $\pi_n(X)\cong G$이다.

이제 $X_n=X$로 두고, $m\geq n+1$에 대하여 $X_{m-1}$에 $\pi_m(X_{m-1})$의 generator들을 attaching map으로 하여 $(m+1)$-cell들을 붙인 공간을 $X_m$이라 하자. [§CW 복체, ⁋정리 18](/ko/math/algebraic_topology/cw_complexes#thm18){: data-lid="qpyji" }에 의하여 attaching map은 $m$-skeleton으로의 함수로 잡을 수 있으므로 $X_m$은 CW complex이다. [§CW 복체, ⁋보조정리 17](/ko/math/algebraic_topology/cw_complexes#lem17){: data-lid="4a2id" }에 의하여 $\pi_i(X_{m-1})\rightarrow\pi_i(X_m)$은 $i<m$이면 isomorphism이고 $i=m$이면 전사인데, $\pi_m(X_{m-1})$의 generator들은 $X_m$에서 $0$이 되므로 $\pi_m(X_m)=0$이다. 따라서 $K=\bigcup_mX_m$으로 두면 $\pi_n(K)\cong G$이고 $i>n$이면 $\pi_i(K)=0$이다. $K$의 $(n-1)$-skeleton은 한 점이므로 $i<n$이면 $\pi_i(K)=0$이다.
:::

::: 명제 4
$n\geq 1$이고 $K$가 $(n-1)$-skeleton이 한 점인 CW complex, $Y$가 모든 $i>n$에 대하여 $\pi_i(Y)=0$인 path-connected space라 하자. 그럼 $f\mapsto f_\ast$가 정의하는 함수

$$[K,Y]_\ast\rightarrow\Hom(\pi_n(K),\pi_n(Y))$$

는 전단사이다.
:::
::: 증명
$K^n=\bigvee_\alpha S^n_\alpha$이고, $\pi_n(K^n)\rightarrow\pi_n(K)$는 전사이며, $\pi_n(K^n)$은 inclusion $j_\alpha:S^n_\alpha\hookrightarrow K^n$들이 생성한다.

$\phi:\pi_n(K)\rightarrow\pi_n(Y)$가 주어졌다 하자. 각각의 $\alpha$에 대하여 $\phi([j_\alpha])$를 나타내는 함수 $S^n_\alpha\rightarrow Y$를 택하면 이들은 $f:K^n\rightarrow Y$를 정의하고, $f_\ast:\pi_n(K^n)\rightarrow\pi_n(Y)$는 $\pi_n(K^n)\rightarrow\pi_n(K)$와 $\phi$의 합성이다. $K$의 $(n+1)$-cell의 attaching map $\psi:S^n\rightarrow K^n$은 base point를 보존하는 함수와 homotopic하고, 이 함수는 $\pi_n(K)$에서 $0$이므로 $f$와의 합성은 null-homotopic이다. 따라서 $f$는 $K^{n+1}$로 확장되고, [보조정리 2](#lem2){: data-lid="fwhvz" }에 의하여 $K$로 확장된다. 구성에 의하여 $f_\ast=\phi$이다.

두 함수 $f,g:K\rightarrow Y$가 $f_\ast=g_\ast$를 만족한다 하자. 각각의 $S^n_\alpha$에서 $f$와 $g$는 $\pi_n(Y)$의 같은 원소를 나타내므로, base point를 고정하는 homotopy가 존재하여 $f$와 $g$를 $K^n\times I$ 위에서 잇는다. $K\times I$에서 $(K\times\partial I)\cup(K^n\times I)$에 속하지 않는 cell의 차원은 $n+2$ 이상이므로, [보조정리 2](#lem2){: data-lid="sa8hl" }에 의하여 이 homotopy는 $K\times I$로 확장된다.
:::

::: 따름정리 5
두 $K(G,n)$은 homotopy equivalent하다. 더 정확히, $K$와 $K'$이 $K(G,n)$이라면 주어진 isomorphism $\pi_n(K)\cong G\cong\pi_n(K')$을 유도하는 homotopy equivalence $K\rightarrow K'$이 base point를 고정하는 homotopy를 제외하고 유일하게 존재한다.
:::
::: 증명
$K_0$을 [명제 3](#prop3){: data-lid="hypgk" }에서 얻은 $K(G,n)$이라 하자. [명제 4](#prop4){: data-lid="uh3ov" }에 의하여 isomorphism $\pi_n(K_0)\cong\pi_n(K)$를 유도하는 $K_0\rightarrow K$가 존재하고, 이는 weak homotopy equivalence이므로 [§CW 복체, ⁋정리 14](/ko/math/algebraic_topology/cw_complexes#thm14){: data-lid="uvi61" }에 의하여 homotopy equivalence이다. [§CW 복체, ⁋정리 13](/ko/math/algebraic_topology/cw_complexes#thm13){: data-lid="0b4z6" }의 base point가 있는 경우를 사용하면 그 homotopy inverse도 base point를 고정하는 homotopy에 대한 것으로 잡을 수 있다. 따라서 $[K,K']_\ast\cong[K_0,K']_\ast$이고, 이는 [명제 4](#prop4){: data-lid="8voro" }에 의하여 $\Hom(\pi_n(K),\pi_n(K'))$과 같다.
:::

따라서 앞으로 $K(G,n)$을 하나의 공간처럼 다루며, 필요하면 그 $(n-1)$-skeleton이 한 점이라 가정한다.

::: 예시 6
[§호모토피의 계산, ⁋예시 12](/ko/math/algebraic_topology/fibrations#ex12){: data-lid="a1w8u" }에 의하여 $S^1$은 $K(\mathbb{Z},1)$이고, [§분류공간, ⁋예시 10](/ko/math/algebraic_topology/classifying_spaces#ex10){: data-lid="lmdi6" }에 의하여 $\RP^\infty$는 $K(\mathbb{Z}/2,1)$이다. $S^\infty$를 $\mathbb{C}^\infty$의 단위구로 보고 fiber bundle $S^1\rightarrow S^\infty\rightarrow\CP^\infty$에 [§호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="nao0l" }을 적용하면, $S^\infty$가 contractible이므로

$$\pi_i(\CP^\infty)\cong\pi_{i-1}(S^1)$$

이고, 따라서 $\CP^\infty$는 $K(\mathbb{Z},2)$이다. 한편 [§호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="8xubk" }에 의하여 $\pi_3(S^2)\neq 0$이므로 $S^2$는 $K(\mathbb{Z},2)$가 아니다. $S^2$에 $4$-cell과 그보다 차원이 높은 cell들을 붙여 $\pi_i$들을 차례로 없앤 것이 [명제 3](#prop3){: data-lid="lp0xx" }의 구성이며, $\CP^\infty$의 cell structure $S^2\subseteq\CP^2\subseteq\CP^3\subseteq\cdots$는 $4$ 이상의 짝수 차원마다 cell을 하나씩만 붙여 이를 실현한다. $\CP^m$이 $\CP^{m-1}$에 $2m$-cell 하나를 붙인 공간이라는 것은, $D^{2m}\subseteq\mathbb{C}^m$의 점 $z$를 $[z:\sqrt{1-\lvert z\rvert^2}]$으로 보내는 함수가 $D^{2m}$의 interior를 $\CP^m\setminus\CP^{m-1}$로 homeomorphic하게 옮기고, boundary에서는 quotient map $S^{2m-1}\rightarrow\CP^{m-1}$이라는 것에서 알 수 있다. 특히 $\CP^2$의 $4$-cell의 attaching map은 Hopf fibration $S^3\rightarrow S^2$이다.
:::

## Cohomology의 representability

이제 $n\geq 1$이고 $G$가 abelian group이라 하자. $K=K(G,n)$은 $(n-1)$-connected이므로 [§Homotopy excision과 suspension, ⁋명제 11](/ko/math/algebraic_topology/homotopy_excision#prop11){: data-lid="r3r4q" }에 의하여 Hurewicz homomorphism $h:\pi_n(K)\rightarrow H_n(K)$는 isomorphism이다. 또 $H_{n-1}(K)$는 $n\geq 2$이면 $0$이고 $n=1$이면 $\mathbb{Z}$이므로, [§코호몰로지, ⁋명제 3](/ko/math/algebraic_topology/cohomology#prop3){: data-lid="wg180" }에 의하여

$$H^n(K;G)\cong\Hom(H_n(K),G)$$

이다. 이 isomorphism에 의하여 $h^{-1}:H_n(K)\rightarrow\pi_n(K)\cong G$에 대응되는 원소를 $\iota_n\in H^n(K(G,n);G)$로 적고 *fundamental class*라 부른다. 정의에 의하여, $f:S^n\rightarrow K$에 대하여 $f^\ast\iota_n\in H^n(S^n;G)\cong G$는 $[f]\in\pi_n(K)\cong G$이다.

연속함수 $f:X\rightarrow K(G,n)$은 cohomology class $f^\ast\iota_n\in H^n(X;G)$를 정하고, 이는 $f$의 homotopy class에만 의존한다. 우리의 목표는 CW complex $X$에 대하여 모든 cohomology class가 이렇게 유일하게 얻어진다는 것이다. 다음 명제가 그 핵심이다.

::: 명제 7
CW pair $(X,A)$와 연속함수 $f:A\rightarrow K(G,n)$, 그리고 $a\in H^n(X;G)$가 $a\vert_A=f^\ast\iota_n$을 만족한다 하자. 그럼 $f$의 extension $F:X\rightarrow K(G,n)$이 존재하여 $F^\ast\iota_n=a$이다.

{% diagram Math/Algebraic_Topology/Eilenberg_MacLane_Spaces-1.svg width="9.86em" alt="K(G,n)으로의 함수의 확장" %}

:::
::: 증명
$K=K(G,n)$의 $(n-1)$-skeleton이 한 점 $\ast$라 하자. $f$와 homotopic한 $f'$에 대하여 extension $F'$이 존재하면, homotopy extension property에 의하여 $F'$은 $f$의 extension과 homotopic하다. 따라서 $f$가 cellular라 해도 된다.

일반적으로 cellular map $g:X\rightarrow K$에 대하여, $g\circ\Phi_\alpha$는 $n$-cell의 boundary를 $\ast$로 보내므로 $\pi_n(K)\cong G$의 원소를 정의한다. 이를 $\varphi_g(e_\alpha)$로 두어 cellular cochain $\varphi_g\in C^n_{\mathrm{cell}}(X;G)$를 정의하자. 그럼 $\varphi_g$는 cocycle이고 $g^\ast\iota_n$을 나타낸다. 우선 $g=\id_K$일 때, $K$의 cellular boundary $d_n$은 $0$이고 $C_n^{\mathrm{cell}}(K)\rightarrow H_n(K)$는 $e_\alpha$를 $h([\Phi_\alpha])$로 보내므로, $\varphi_{\id_K}$는 이 homomorphism과 $h^{-1}$의 합성이다. [§CW 복체, ⁋정리 4](/ko/math/algebraic_topology/cw_complexes#thm4){: data-lid="a5jkw" }의 isomorphism은 cohomology class를 $H_n(K)$에서 evaluate하는 것과 호환되므로, $\varphi_{\id_K}$는 $\Hom(H_n(K),G)$의 $h^{-1}$에 대응되는 class, 즉 $\iota_n$을 나타내는 cocycle이다. 또 $g$가 유도하는 $g_\sharp:C_n^{\mathrm{cell}}(X)\rightarrow C_n^{\mathrm{cell}}(K)=H_n(K^n)$은 $e_\alpha$를 $g\circ\Phi_\alpha$가 정의하는 $\pi_n(K^n)$의 원소의 Hurewicz image로 보내므로 $\varphi_g=\varphi_{\id_K}\circ g_\sharp$이고, 일반적인 경우의 주장을 얻는다.

이제 $a$를 나타내는 cellular cocycle $\varphi\in C^n_{\mathrm{cell}}(X;G)$를 택하자. 가정에 의하여 적당한 $\eta\in C^{n-1}_{\mathrm{cell}}(A;G)$에 대하여 $\varphi\vert_A-\varphi_f=\delta\eta$이다. $A$에 속하지 않는 cell에서 $0$으로 두어 $\eta$를 $X$로 확장하고 $\varphi$를 $\varphi-\delta\eta$로 바꾸면, $\varphi\vert_A=\varphi_f$라 해도 된다. $F$를 다음과 같이 정의한다. 먼저 $F$는 $X^{n-1}$을 $\ast$로 보낸다. $A$에 속하지 않는 $n$-cell $e_\alpha$에 대해서는, $\pi_n(K^n)\rightarrow\pi_n(K)$가 전사이므로 $F\circ\Phi_\alpha$가 $\varphi(e_\alpha)$를 나타내는 $(D^n,\partial D^n)\rightarrow(K^n,\ast)$이도록 한다. 이렇게 하면 $A\cup X^n$에서 cellular인 $F$를 얻는다.

$A$에 속하지 않는 $(n+1)$-cell $e_\gamma$의 attaching map을 $\psi:S^n\rightarrow X^n$이라 하자. $F\vert_{X^n}$은 $X^{n-1}$을 한 점으로 보내므로 quotient map $q:X^n\rightarrow X^n/X^{n-1}$과 $\overline{F}:X^n/X^{n-1}\rightarrow K$의 합성이다. 여기서 $X^n/X^{n-1}=\bigvee_\alpha S^n_\alpha$이고, $H_n(X^n/X^{n-1})\cong C_n^{\mathrm{cell}}(X)$에서 $(q\circ\psi)_\ast[S^n]$은 $d_{n+1}(e_\gamma)$이다. $h^{-1}\circ\overline{F}_\ast:H_n(X^n/X^{n-1})\rightarrow G$는 $e_\alpha$를 $\varphi(e_\alpha)$로 보내므로

$$h^{-1}\bigl((F\circ\psi)_\ast[S^n]\bigr)=\varphi(d_{n+1}e_\gamma)=(\delta\varphi)(e_\gamma)=0$$

이다. $F\circ\psi$를 base point를 보존하는 함수로 변형하면 그 homotopy class는 $h$에 의해 $0$으로 옮겨지고 $h$가 단사이므로, $F\circ\psi$는 null-homotopic이다. 따라서 $F$는 $A\cup X^{n+1}$로 확장된다. $i>n$이면 $\pi_i(K)=0$이므로 [보조정리 2](#lem2){: data-lid="uts52" }에 의하여 $F$는 $X$로 확장되고, [§CW 복체, ⁋정리 18](/ko/math/algebraic_topology/cw_complexes#thm18){: data-lid="ewe92" }에 의하여 $A\cup X^n$을 고정한 채 cellular map으로 바꿀 수 있다. $\varphi_F=\varphi$이므로 $F^\ast\iota_n=a$이다.
:::

::: 정리 8
$G$가 abelian group이고 $n\geq 1$이라 하자. 임의의 CW complex $X$에 대하여 $[f]\mapsto f^\ast\iota_n$이 정의하는 두 함수

$$[X,K(G,n)]\rightarrow H^n(X;G),\qquad [X,K(G,n)]_\ast\rightarrow H^n(X,x_0;G)$$

는 전단사이고 $X$에 대하여 자연스럽다.
:::
::: 증명
자연스러움은 $(f\circ g)^\ast=g^\ast\circ f^\ast$에서 분명하다. $n\geq 1$이므로 $H^n(X,x_0;G)\cong H^n(X;G)$이고, 따라서 base point가 있는 경우에도 $H^n(X;G)$로의 함수를 생각하면 된다. $n=1$일 때 이는 $H^0(X;G)\rightarrow H^0(\{x_0\};G)$가 전사이기 때문이다.

전사임은 [명제 7](#prop7){: data-lid="i3w64" }을 각각 $(X,\emptyset)$과 $(X,\{x_0\})$에 적용하면 얻어진다. 이제 $f,g:X\rightarrow K(G,n)$이 $f^\ast\iota_n=g^\ast\iota_n$을 만족한다 하고, $a\in H^n(X\times I;G)$를 projection $X\times I\rightarrow X$에 의한 이 class의 pullback이라 하자. $f$와 $g$는 $X\times\partial I$에서의 함수를 정의하고, $a$의 $X\times\partial I$로의 restriction은 이 함수에 의한 $\iota_n$의 pullback이다. 따라서 [명제 7](#prop7){: data-lid="zg142" }을 $(X\times I,X\times\partial I)$에 적용하면 $f$와 $g$ 사이의 homotopy를 얻는다.

$f$와 $g$가 base point를 보존하는 경우에는 $A'=(X\times\partial I)\cup(\{x_0\}\times I)$로 두고, $\{x_0\}\times I$를 base point로 보내어 $f$와 $g$를 $A'$으로 확장한 함수를 $f'$이라 하자. $a\vert_{A'}$과 $f'^\ast\iota_n$은 $X\times\partial I$에서 같은 restriction을 갖는다. $A'$에서 $\{x_0\}\times I$를 한 점으로 줄인 공간은 $X\vee X$이고 $n\geq 1$이므로, restriction $H^n(A';G)\rightarrow H^n(X\times\partial I;G)\cong H^n(X;G)^2$은 isomorphism이다. 따라서 $a\vert_{A'}=f'^\ast\iota_n$이고, [명제 7](#prop7){: data-lid="bep14" }을 $(X\times I,A')$에 적용하면 base point를 고정하는 homotopy를 얻는다.
:::

특히 $n\geq 1$이고 $G$가 abelian이면 $[X,K(G,n)]_\ast\rightarrow[X,K(G,n)]$은 전단사이다. $n=1$일 때 $K(G,1)$은 단순연결이 아니므로 이는 [§CW 복체, ⁋명제 9](/ko/math/algebraic_topology/cw_complexes#prop9){: data-lid="hqvo6" }로부터 바로 얻어지지 않는다. $n=0$일 때 $K(G,0)$을 discrete space $G$로 정의하면, $X$에서 $G$로의 연속함수는 각 path-component에서 상수이므로 $[X,G]=H^0(X;G)$이고 $[X,G]_\ast=H^0(X,x_0;G)$이다. 이 경우에는 base point의 유무에 따라 결과가 달라진다.

$G$가 abelian이 아닌 경우에도 $K(G,1)$은 정의되지만 두 집합은 일반적으로 다르다. $X$가 connected CW complex라면 [§Homotopy excision과 suspension, ⁋명제 14](/ko/math/algebraic_topology/homotopy_excision#prop14){: data-lid="v5ze5" }의 증명에서와 같이 base point를 보존하는 homotopy equivalence로 $X^0$이 한 점이라 할 수 있으므로, [명제 4](#prop4){: data-lid="5f64z" }에 의하여

$$[X,K(G,1)]_\ast\cong\Hom(\pi_1(X),G)$$

이다. Base point가 $G$의 원소 $g$에 해당하는 loop를 따라 움직이는 homotopy는 homomorphism을 $g$에 의한 conjugation만큼 바꾸므로, $[X,K(G,1)]$은 이를 $G$의 conjugation action으로 나눈 집합이다. $K(G,1)=\B G$이고 CW complex는 paracompact Hausdorff이므로 이는 [§분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="4jh0x" }에 의하여 $X$ 위의 principal $G$-bundle들의 isomorphism class의 집합이기도 하다.

$n=2$이고 $G=\mathbb{Z}$이면 $K(\mathbb{Z},2)=\CP^\infty$이고, $H^2(\CP^\infty;\mathbb{Z})$의 generator인 $\iota_2$는 부호를 제외하면 tautological line bundle의 first Chern class이다. 따라서 [정리 8](#thm8){: data-lid="hhmb4" }은 CW complex $X$ 위의 complex line bundle이 first Chern class로 분류된다는 [§벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="0mi2y" }의 결과를 다시 준다.

## Loop space와 suspension

[§호모토피의 계산, ⁋예시 11](/ko/math/algebraic_topology/fibrations#ex11){: data-lid="y7ktb" }에 의하여 모든 $i\geq 1$에 대하여 $\pi_i(\Omega K(G,n+1))\cong\pi_{i+1}(K(G,n+1))$이므로, loop space $\Omega K(G,n+1)$의 homotopy group은 $\pi_n$에서만 $G$이고 나머지는 $0$이다. 또 $n+1\geq 2$이므로 $\pi_1(K(G,n+1))=0$이고, 이는 $\Omega K(G,n+1)$이 path-connected라는 뜻이다. 따라서 [명제 4](#prop4){: data-lid="ilmr6" }에 의하여 이 isomorphism을 유도하는 weak homotopy equivalence

$$K(G,n)\rightarrow\Omega K(G,n+1)$$

이 존재한다. $I$가 compact Hausdorff이므로, 함수 $X\times I\rightarrow Y$가 연속인 것은 이에 대응되는 함수 $X\rightarrow Y^I$가 compact-open topology에 대하여 연속인 것과 동치이다. 따라서 base point를 보존하는 연속함수 $\Sigma X\rightarrow Y$는 $X\rightarrow\Omega Y$와 같은 것이고, 이들 사이의 homotopy도 서로 대응되므로 [§CW 복체, ⁋정리 13](/ko/math/algebraic_topology/cw_complexes#thm13){: data-lid="n43yq" }과 함께

$$[X,K(G,n)]_\ast\cong[X,\Omega K(G,n+1)]_\ast\cong[\Sigma X,K(G,n+1)]_\ast$$

을 얻는다. Reduced cohomology를 $\widetilde{H}^n(X;G)=H^n(X,x_0;G)$로 적으면, 이는 $\widetilde{H}^n(X;G)$와 $\widetilde{H}^{n+1}(\Sigma X;G)$ 사이의 전단사이다. 셋째 집합은 suspension coordinate를 따라 두 함수를 이어 붙이는 연산으로 group이 된다.

::: 명제 9
Abelian group $G$와 $n\geq 1$에 대하여, [정리 8](#thm8){: data-lid="fe3pd" }의 전단사 $[\Sigma X,K(G,n)]_\ast\rightarrow\widetilde{H}^n(\Sigma X;G)$는 group isomorphism이다.
:::
::: 증명
$f,g:\Sigma X\rightarrow K$의 합은 다음의 합성

$$\Sigma X\overset{c}{\rightarrow}\Sigma X\vee\Sigma X\overset{(f,g)}{\rightarrow}K$$

이고, 여기서 $c$는 suspension coordinate가 $1/2$인 부분을 한 점으로 줄이는 함수이다. $\widetilde{H}^n(\Sigma X\vee\Sigma X;G)\cong\widetilde{H}^n(\Sigma X;G)^2$에서 $(f,g)^\ast\iota_n=(f^\ast\iota_n,g^\ast\iota_n)$이다. $c$를 두 성분으로의 projection과 합성한 함수는 각각 $\id_{\Sigma X}$와 homotopic하므로 $c^\ast(u,v)=u+v$이고, $(f+g)^\ast\iota_n=f^\ast\iota_n+g^\ast\iota_n$이다.
:::

## Cohomology operation

::: 정의 10
정수 $n,m\geq 1$과 abelian group $G,H$에 대하여, CW complex들의 category에서 정의된 functor 사이의 natural transformation

$$\theta:H^n(-;G)\rightarrow H^m(-;H)$$

를 $(G,n)$에서 $(H,m)$으로의 *cohomology operation*이라 부른다.
:::

이 때 $\theta$는 집합 사이의 함수들의 모임이며, homomorphism일 것을 요구하지 않는다. 가령 ring $R$에 대하여 $x\mapsto x\smile x$는 $H^n(-;R)$에서 $H^{2n}(-;R)$로의 cohomology operation이지만 일반적으로 homomorphism이 아니다. [정리 8](#thm8){: data-lid="z4r8s" }은 이러한 $\theta$를 하나의 공간의 cohomology로 환원한다.

::: 명제 11
$\theta\mapsto\theta(\iota_n)$은 $(G,n)$에서 $(H,m)$으로의 cohomology operation들과 $H^m(K(G,n);H)$의 원소들 사이의 일대일 대응을 정의한다. 따라서 이는 $[K(G,n),K(H,m)]$과도 일대일로 대응된다.
:::
::: 증명
$x\in H^n(X;G)$에 대하여 $x=f^\ast\iota_n$인 $f:X\rightarrow K(G,n)$이 homotopy를 제외하고 유일하게 존재한다. 따라서 $\theta(x)=f^\ast\theta(\iota_n)$이고 $\theta$는 $\theta(\iota_n)$으로 결정된다. 거꾸로 $u\in H^m(K(G,n);H)$가 주어지면 $\theta(x)=f^\ast u$는 잘 정의된 cohomology operation이고 $\theta(\iota_n)=u$이다. 마지막 주장은 [정리 8](#thm8){: data-lid="478in" }을 $K(H,m)$에 적용한 것이다.
:::

$1\leq m<n$이면 $H^m(K(G,n);H)=0$이므로 degree를 낮추는 cohomology operation은 $0$뿐이다. $m=n$이면 $H^n(K(G,n);H)\cong\Hom(G,H)$이므로 이러한 operation은 계수의 homomorphism이 유도하는 것뿐이다. 따라서 흥미로운 것은 $m>n$인 경우이다. 각각의 $C_k(X)$가 free이므로 $\Hom(C_\bullet(X),-)$은 abelian group들의 short exact sequence를 cochain complex들의 short exact sequence로 보내고, 이로부터 cohomology의 long exact sequence를 얻는다. 다음의 short exact sequence

$$0\rightarrow\mathbb{Z}/2\rightarrow\mathbb{Z}/4\rightarrow\mathbb{Z}/2\rightarrow 0$$

이 유도하는 long exact sequence의 connecting homomorphism

$$\beta:H^n(-;\mathbb{Z}/2)\rightarrow H^{n+1}(-;\mathbb{Z}/2)$$

이 그 예시이며, 이를 *Bockstein homomorphism*이라 부른다.

## Steenrod square

$\mathbb{Z}/2$ 계수에서 cup product의 제곱 $x\mapsto x\smile x$는 homomorphism이다. 그러나 이는 suspension과 호환되지 않는다. $\Sigma X$에서는 positive degree의 두 class의 cup product가 항상 $0$이기 때문이다. 이를 보이기 위해 공간 $Y$의 두 열린집합 $A,B$를 생각하자. $A$에서 $0$인 cochain과 $B$에서 $0$인 cochain의 cup product는 $A$ 또는 $B$에 포함되는 모든 simplex에서 $0$이다. 임의의 chain은 subdivision을 통해 이러한 simplex들로 나눌 수 있으므로, cup product는 *relative cup product*

$${\smile}:H^p(Y,A)\otimes H^q(Y,B)\rightarrow H^{p+q}(Y,A\cup B)$$

를 준다. 이제 CW complex $X$에 대하여 $\Sigma X$는 contractible인 두 cone $C_+,C_-$의 합집합이고, [§CW 복체, ⁋명제 3](/ko/math/algebraic_topology/cw_complexes#prop3){: data-lid="vqtp1" }에 의하여 $C_\pm$는 자신으로 strong deformation retract하는 열린근방 $N_\pm$를 갖는다. $N_\pm$가 contractible이므로 positive degree의 두 class는 각각 $H^p(\Sigma X,N_+)$와 $H^q(\Sigma X,N_-)$에서 오고, 따라서 그 cup product는 $H^{p+q}(\Sigma X,N_+\cup N_-)=0$에서 온다. Steenrod square는 이 제곱을 suspension과 호환되는 operation들의 족으로 확장한 것이다.

::: 정리 12 (Steenrod)
각각의 $i\geq 0$에 대하여 다음의 조건들을 만족하는 homomorphism들

$$\operatorname{Sq}^i:H^n(X;\mathbb{Z}/2)\rightarrow H^{n+i}(X;\mathbb{Z}/2),\qquad n\geq 0$$

이 존재하며, 이들은 다음의 조건들로 유일하게 결정된다.

1. $\operatorname{Sq}^i$는 $X$에 대하여 자연스럽다.
2. $\operatorname{Sq}^0=\id$이다.
3. $x\in H^n(X;\mathbb{Z}/2)$이면 $\operatorname{Sq}^nx=x\smile x$이다.
4. $x\in H^n(X;\mathbb{Z}/2)$이고 $i>n$이면 $\operatorname{Sq}^ix=0$이다.
5. (Cartan formula) 다음의 식

    $$\operatorname{Sq}^i(x\smile y)=\sum_{j+k=i}\operatorname{Sq}^jx\smile\operatorname{Sq}^ky$$

    이 성립한다.
:::

$\operatorname{Sq}^i$를 *Steenrod square*라 부른다. 이들의 합을 $\operatorname{Sq}=\sum_i\operatorname{Sq}^i$로 적으면, 조건 4에 의하여 이는 $H^\bullet(X;\mathbb{Z}/2)$의 각 원소에서 유한합이고, Cartan formula는 $\operatorname{Sq}(x\smile y)=\operatorname{Sq}x\smile\operatorname{Sq}y$, 즉 $\operatorname{Sq}$가 ring homomorphism이라는 것이다. 우리는 이 정리를 증명하지 않고, 위의 조건들로부터 얻어지는 결과들을 살펴본다.

Steenrod square가 suspension과 호환된다는 것을 적기 위해 *suspension isomorphism* $\sigma:\widetilde{H}^n(X;\mathbb{Z}/2)\rightarrow\widetilde{H}^{n+1}(\Sigma X;\mathbb{Z}/2)$을 정의하자. $s\in H^1(S^1;\mathbb{Z}/2)$를 generator, $q:X\times S^1\rightarrow X\wedge S^1=\Sigma X$를 quotient map이라 하자. $\mathbb{Z}/2$ 계수의 restriction $H^\bullet(X\times S^1)\rightarrow H^\bullet(X\vee S^1)$은 전사이므로, pair $(X\times S^1,X\vee S^1)$의 long exact sequence에 의하여 $q^\ast$는 단사이고 그 image는 이 restriction의 kernel이다. 한편 Künneth formula에 의하여 $H^{n+1}(X\times S^1)$의 원소는 $\pr_1^\ast a+\pr_1^\ast b\smile\pr_2^\ast s$로 유일하게 나타나고, 이를 $X$와 $S^1$로 제한한 것이 모두 $0$인 것은 $a=0$이고 $b$의 $x_0$으로의 restriction이 $0$인 것, 즉 $a=0$이고 $b\in\widetilde{H}^n(X)$인 것과 같다. 따라서 다음의 식

$$q^\ast\sigma(x)=\pr_1^\ast x\smile\pr_2^\ast s$$

를 만족하는 $\sigma(x)$가 유일하게 존재하고, 이렇게 정의된 $\sigma$는 isomorphism이다.

::: 명제 13
모든 $i\geq 0$에 대하여 다음의 diagram

{% diagram Math/Algebraic_Topology/Eilenberg_MacLane_Spaces-2.svg width="20.38em" alt="Steenrod square와 suspension isomorphism" %}

이 commute한다.
:::
::: 증명
$\operatorname{Sq}^0s=s$이고 $\operatorname{Sq}^1s=s\smile s\in H^2(S^1;\mathbb{Z}/2)=0$이다. 따라서 $x\in\widetilde{H}^n(X;\mathbb{Z}/2)$에 대하여 자연스러움과 Cartan formula를 사용하면

$$\begin{aligned}q^\ast\operatorname{Sq}^i\sigma(x)&=\operatorname{Sq}^i(\pr_1^\ast x\smile\pr_2^\ast s)\\&=\pr_1^\ast\operatorname{Sq}^ix\smile\pr_2^\ast s\\&=q^\ast\sigma(\operatorname{Sq}^ix)\end{aligned}$$

이고, $q^\ast$가 단사이므로 원하는 결과를 얻는다.
:::

Steenrod square들의 합성은 다음의 *Adem relation*을 만족한다. $0<a<2b$일 때

$$\operatorname{Sq}^a\operatorname{Sq}^b=\sum_{c=0}^{\lfloor a/2\rfloor}\binom{b-1-c}{a-2c}\operatorname{Sq}^{a+b-c}\operatorname{Sq}^c$$

이며 binomial coefficient는 modulo $2$로 생각한다. 가령 $\operatorname{Sq}^1\operatorname{Sq}^1=0$이고 $\operatorname{Sq}^1\operatorname{Sq}^2=\operatorname{Sq}^3$이다. 또 $\operatorname{Sq}^1$은 Bockstein homomorphism $\beta$와 같다. 이 두 사실도 [정리 12](#thm12){: data-lid="5mvnk" }의 조건들로부터 따라 나오지만 여기에서는 증명하지 않는다.

::: 예시 14
$\mathbb{Z}/2$ 계수에서는 각 fiber의 generator가 하나뿐이므로, [§벡터다발의 특성류, ⁋정리 5](/ko/math/algebraic_topology/characteristic_classes#thm5){: data-lid="krpnn" }의 Gysin sequence는 orientation이 없는 bundle에 대해서도 성립한다. 따라서 [§벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="21ka6" }의 논증을 $\RP^\infty$ 위의 tautological real line bundle에 적용하면 $H^\bullet(\RP^\infty;\mathbb{Z}/2)=\mathbb{Z}/2[x]$, $\deg x=1$을 얻는다. $\operatorname{Sq}x=x+x^2$이므로 Cartan formula에 의하여

$$\operatorname{Sq}(x^k)=(x+x^2)^k=x^k(1+x)^k,\qquad\operatorname{Sq}^i(x^k)=\binom{k}{i}x^{k+i}$$

이다. 예를 들어 $\operatorname{Sq}^1(x^2)=2x^3=0$이고 $\operatorname{Sq}^2(x^3)=3x^5=x^5$이다. 이를 이용하면 $S^3=\RP^3/\RP^2$가 $\RP^5/\RP^2$의 retract가 아님을 알 수 있다. $H^k(\RP^\infty;\mathbb{Z}/2)\rightarrow H^k(\RP^5;\mathbb{Z}/2)$는 $k\leq 5$에서, 그리고 quotient map이 유도하는 $H^k(\RP^5/\RP^2;\mathbb{Z}/2)\rightarrow H^k(\RP^5;\mathbb{Z}/2)$는 $k\geq 3$에서 isomorphism이므로, $H^3(\RP^5/\RP^2;\mathbb{Z}/2)$의 generator $z$는 $x^3$에 대응되고 $\operatorname{Sq}^2z\neq 0$이다. 만일 retraction $r:\RP^5/\RP^2\rightarrow S^3$이 존재한다면 $z$는 $H^3(S^3;\mathbb{Z}/2)$의 generator의 $r^\ast$에 의한 image이고, $H^5(S^3;\mathbb{Z}/2)=0$이므로 $\operatorname{Sq}^2z=0$이어야 하기 때문이다.
:::

::: 예시 15
[§Homotopy excision과 suspension, ⁋예시 15](/ko/math/algebraic_topology/homotopy_excision#ex15){: data-lid="iduix" }에서 $\pi_1^s$가 Hopf map $\eta:S^3\rightarrow S^2$의 suspension이 생성하는 cyclic group임을 보았다. Steenrod square를 이용하면 이 group이 $0$이 아님을 알 수 있다.

$\CP^2$는 $\CP^1=S^2$에 $4$-cell을 $\eta$를 따라 붙인 공간이므로, $k\geq 0$에 대하여 $\Sigma^k\CP^2$는 $S^{k+2}$에 $(k+4)$-cell을 $\Sigma^k\eta$를 따라 붙인 공간이다. $y$를 $H^2(\CP^2;\mathbb{Z}/2)$의 generator라 하면 $\operatorname{Sq}^2y=y^2\neq 0$이므로, [명제 13](#prop13){: data-lid="n96ze" }에 의하여

$$\operatorname{Sq}^2:H^{k+2}(\Sigma^k\CP^2;\mathbb{Z}/2)\rightarrow H^{k+4}(\Sigma^k\CP^2;\mathbb{Z}/2)$$

은 $0$이 아니다. 만일 $\Sigma^k\eta$가 null-homotopic이라면 [§CW 복체, ⁋따름정리 8](/ko/math/algebraic_topology/cw_complexes#cor8){: data-lid="7dds2" }에 의하여 $\Sigma^k\CP^2$는 $S^{k+2}\vee S^{k+4}$와 homotopy equivalent하다. 이 공간의 $H^{k+2}$는 projection $S^{k+2}\vee S^{k+4}\rightarrow S^{k+2}$에 의하여 $H^{k+2}(S^{k+2};\mathbb{Z}/2)$에서 오고 $H^{k+4}(S^{k+2};\mathbb{Z}/2)=0$이므로 $\operatorname{Sq}^2$는 $0$이 되어 모순이다. 따라서 모든 $k$에 대하여 $\Sigma^k\eta$는 null-homotopic하지 않고, $n\geq 2$이면 $\pi_{n+1}(S^n)\neq 0$이며 $\pi_1^s\neq 0$이다. $k\geq 1$이면 $\Sigma^k\CP^2$에서 positive degree의 cup product는 모두 $0$이므로 이는 cup product만으로는 얻을 수 없는 결과이다.
:::

Adem relation은 cohomology ring의 가능한 형태도 제한한다.

::: 명제 16
$n\geq 1$이 $2$의 거듭제곱이 아니라면 $\operatorname{Sq}^n$은 $0<j<n$인 $\operatorname{Sq}^j$들의 합성의 합으로 나타난다. 따라서 어떤 공간 $X$와 $m\geq 3$에 대하여 $H^\bullet(X;\mathbb{Z}/2)\cong\mathbb{Z}/2[x]/(x^m)$이거나 $H^\bullet(X;\mathbb{Z}/2)\cong\mathbb{Z}/2[x]$이면 $\deg x$는 $2$의 거듭제곱이다.
:::
::: 증명
$b=2^r$과 $0<a<b$에 대하여 $n=a+b$로 적자. Adem relation에서 $c=0$인 항은 $\binom{b-1}{a}\operatorname{Sq}^n$이다. Polynomial $(1+t)^{b-1}$은 modulo $2$로 $(1+t^b)/(1+t)=1+t+\cdots+t^{b-1}$이므로 $\binom{b-1}{a}$는 홀수이고

$$\operatorname{Sq}^n=\operatorname{Sq}^a\operatorname{Sq}^b+\sum_{c=1}^{\lfloor a/2\rfloor}\binom{b-1-c}{a-2c}\operatorname{Sq}^{n-c}\operatorname{Sq}^c$$

이다. $n=\deg x$가 $2$의 거듭제곱이 아니라면 $\operatorname{Sq}^nx=x^2\neq 0$은 $0<j<n$인 $H^{n+j}(X;\mathbb{Z}/2)$를 지나는 homomorphism들의 합의 image이다. 그런데 이들 cohomology는 모두 $0$이므로 모순이다.
:::

가령 $m\geq 2$일 때 $\RP^m$, $\CP^m$, 그리고 $\mathbb{H}^{m+1}$의 quaternionic line들의 공간인 quaternionic projective space $\mathbb{HP}^m$은 모두 cohomology ring이 $\mathbb{Z}/2[x]/(x^{m+1})$이고, $\deg x$는 각각 $1,2,4$이다. $\mathbb{HP}^\infty$의 tautological bundle은 real rank가 $4$이고 그 sphere bundle은 contractible인 $S^\infty$이므로, 앞의 두 경우와 같이 Gysin sequence로부터 이를 얻는다.

---

**참고문헌**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[May]** J. P. May, *A Concise Course in Algebraic Topology*. University of Chicago Press, 1999.  
**[MT]** R. E. Mosher and M. C. Tangora, *Cohomology Operations and Applications in Homotopy Theory*. Harper & Row, 1968.  
**[SE]** N. E. Steenrod and D. B. A. Epstein, *Cohomology Operations*. Princeton University Press, 1962.
