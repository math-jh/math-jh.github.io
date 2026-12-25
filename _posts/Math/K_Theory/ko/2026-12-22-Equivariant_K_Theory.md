---
title: "Equivariant K-이론"
description: "Compact Lie group의 작용이 주어진 공간의 equivariant K-theory를 정의하고, representation ring과의 관계 및 기본적인 계산을 다룬다. 이어 torus가 작용하는 projective space의 equivariant K-theory를 계산하고, localization theorem을 증명한 후 Atiyah–Segal completion theorem을 살펴본다."
excerpt: "Equivariant K-theory, representation ring, projective space의 계산, localization theorem, completion theorem"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/equivariant_k_theory
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 7

published: false

---

공간 $X$에 group $G$가 작용할 때, 이 작용과 호환되는 vector bundle만으로 $K$-group을 만들면 $X$의 $K$-theory와 $G$의 representation theory를 함께 담는 invariant를 얻는다. 같은 목적으로 정의된 equivariant cohomology는 homotopy quotient $X_G$의 cohomology였지만 ([\[토릭 기하학\] §동변 코호몰로지, ⁋정의 1](/ko/math/toric_geometry/equivariant_cohomology#def1){: data-lid="ll9ra" }), $K$-theory에서는 vector bundle을 직접 다룰 수 있으므로 $X_G$를 거칠 필요가 없다. 이 글의 마지막 절에서 살펴볼 completion theorem은 이 두 접근 사이의 차이를 정확히 말해 준다.

이 글에서 $G$는 compact Lie group이다. 특히 finite group은 discrete topology를 주어 여기에 포함된다. $X$는 $G$가 연속적으로 작용하는 compact Hausdorff space이며, 이를 *compact $G$-space*라 부른다. $G$의 representation은 유한차원 complex representation을 뜻한다. $G$ 위에는 왼쪽과 오른쪽 translation에 대하여 모두 invariant이고 전체 부피가 $1$인 regular Borel measure가 유일하게 존재한다. 이를 *Haar measure*라 부르며, $G$ 위의 적분은 모두 이 measure에 대한 것이다.

## Equivariant vector bundle

::: 정의 1
Compact $G$-space $X$ 위의 *$G$-vector bundle*은 vector bundle $\pi:E\rightarrow X$와 $E$ 위의 $G$의 연속적인 작용이 주어져, $\pi$가 $G$-equivariant이고 각각의 $g\in G$와 $x\in X$에 대하여 $g:E_x\rightarrow E_{gx}$가 linear map인 것이다. $G$-vector bundle들의 isomorphism class가 direct sum에 대하여 이루는 commutative monoid의 Grothendieck group을 $K_G^0(X)$로 적는다.
:::

$G$-vector bundle의 morphism은 $G$-equivariant bundle morphism이다. $K_G^0(X)$는 tensor product에 대하여 commutative ring이고, $G$-equivariant 연속함수 $f:X\rightarrow Y$는 ring homomorphism $f^\ast:K_G^0(Y)\rightarrow K_G^0(X)$를 정의한다. $X$가 한 점이면 $G$-vector bundle은 $G$의 representation이다. 이 경우의

$$R(G)=K_G^0(\ast)$$

를 $G$의 *representation ring*이라 부른다. $X\rightarrow\ast$에 의하여 $K_G^0(X)$는 $R(G)$-algebra이다. Representation $V$에 대응하는 $X$ 위의 $G$-vector bundle은 $X\times V$이며, 이러한 꼴의 bundle이 equivariant한 경우의 trivial bundle의 역할을 한다. $R(G)$의 원소와 그 $K_G^0(X)$에서의 image는 같은 기호로 적는다.

앞 글들의 논증을 $G$-vector bundle로 옮기는 데 필요한 도구는 다음과 같다.

::: 보조정리 2
Compact $G$-space $X$와 $G$-invariant closed subset $A$, 그리고 $X$ 위의 $G$-vector bundle $E,F$가 주어졌다 하자.

1. $E\vert_A$의 임의의 $G$-equivariant continuous section은 $E$의 $G$-equivariant continuous section으로 확장된다.
2. $G$-vector bundle의 임의의 isomorphism $E\vert_A\rightarrow F\vert_A$는 $A$의 적당한 $G$-invariant open neighborhood 위의 isomorphism으로 확장된다.
3. 적당한 representation $V$와 $G$-vector bundle $E'$에 대하여 $E\oplus E'\cong X\times V$이다.
:::
::: 증명
1. [§Bott 주기성, ⁋보조정리 1](/ko/math/k-theory/bott_periodicity#lem1){: data-lid="ao6mq" }에 의하여 주어진 section은 continuous section $s:X\rightarrow E$로 확장된다. 이제

    $$\overline{s}(x)=\int_Gg\cdot s(g^{-1}x)\dd{g}$$

    로 두면 $\overline{s}$는 $G$-equivariant continuous section이고, $A$ 위에서는 $g\cdot s(g^{-1}x)=s(x)$이므로 원래의 section과 같다.
2. Isomorphism $E\vert_A\rightarrow F\vert_A$는 $G$-vector bundle $\Hom(E,F)$의 $A$ 위의 equivariant section이므로, 첫째 결과에 의하여 $X$ 위의 equivariant section으로 확장된다. 그 값이 가역인 점들의 집합은 $A$를 포함하는 $G$-invariant open subset이다.
3. $G$는 continuous section들의 Banach space $\Gamma(X,E)$에 $(gs)(x)=g\cdot s(g^{-1}x)$로 연속적으로 작용한다. 우선 유한차원 $G$-invariant subspace에 속하는 section들이 $\Gamma(X,E)$에서 dense임을 보이자. $G$ 위의 연속함수 $\phi$에 대하여 $s_\phi=\int_G\phi(g)gs\dd{g}$로 두면 $h\in G$에 대하여 $hs_\phi=\int_G\phi(h^{-1}g)gs\dd{g}$이다. $\phi$가 유한차원 representation의 matrix coefficient이면 함수 $g\mapsto\phi(h^{-1}g)$들은 유한차원 공간을 생성하므로, $s_\phi$는 유한차원 $G$-invariant subspace에 속한다. 한편 $\phi\geq 0$이 항등원의 충분히 작은 근방 밖에서 $0$이고 적분이 $1$이면 $s_\phi$는 $s$에 가깝다. Matrix coefficient들이 $G$ 위의 연속함수들의 공간에서 uniform norm에 대하여 dense라는 Peter–Weyl 정리에 의하여 이러한 $\phi$를 matrix coefficient로 근사할 수 있으므로 원하는 주장을 얻는다. 이제 각각의 점 $x$에 대하여 $E_x$에서의 값이 basis를 이루는 유한 개의 section을 잡으면, 이들을 충분히 가까운 section으로 바꾸어도 $x$에서의 값은 basis이므로 이들이 모두 유한차원 $G$-invariant subspace $V_x\subseteq\Gamma(X,E)$에 속하도록 할 수 있다. 그럼 $V_x$의 section들은 $x$의 적당한 근방의 모든 점에서 fiber를 생성한다. $X$가 compact이므로 유한 개의 $V_x$의 합 $V$를 잡아 equivariant morphism

    $$X\times V\rightarrow E;\qquad(x,s)\mapsto s(x)$$

    가 모든 fiber에서 전사이도록 할 수 있다. [§위상적 K-이론, ⁋명제 2](/ko/math/k-theory/topological_k_theory#prop2){: data-lid="1glvb" }의 오른쪽 역원을 첫째 결과의 증명과 같이 $G$ 위에서 평균 내면 equivariant한 오른쪽 역원을 얻으므로, 이 morphism의 kernel $E'$은 $G$-vector bundle이고 $X\times V\cong E\oplus E'$이다.
:::

[보조정리 2](#lem2){: data-lid="08zhj" }로부터 homotopy invariance를 얻는다. $G$가 $[0,1]$에 자명하게 작용한다 하고, $X\times[0,1]$ 위의 $G$-vector bundle $E$를 $X\times\{t\}$로 제한한 것을 $X$ 위의 $G$-vector bundle로 보아 $E_t$라 하자. $E$와 $\pr_1^\ast E_t$는 $X\times\{t\}$ 위에서 isomorphic하므로, [보조정리 2](#lem2){: data-lid="yywxs" }의 둘째 결과와 $X$의 compactness에 의하여 적당한 $\epsilon>0$에 대하여 $X\times(t-\epsilon,t+\epsilon)$ 위에서도 isomorphic하다. 즉 $E_t$의 isomorphism class는 $t$에 대하여 locally constant이고, 따라서 $E_0\cong E_1$이다. 특히 equivariant하게 homotopic한 두 함수에 의한 pullback은 서로 isomorphic하다.

이제 [§위상적 K-이론](/ko/math/k-theory/topological_k_theory){: data-lid="zmnwm" }과 [§K-이론의 코호몰로지적 구조](/ko/math/k-theory/k_theory_as_cohomology){: data-lid="p9geu" }에서 section의 extension, bundle의 complement, homotopy invariance를 사용한 논증들은 모두 $G$-equivariant한 대상들에 대해 그대로 성립한다. 가령 $K_G^0(X)$의 원소는 적당한 representation $V$에 대하여 $[E]-[V]$의 꼴이고, $[E]=[F]$인 것은 적당한 representation $W$에 대하여 $E\oplus(X\times W)\cong F\oplus(X\times W)$인 것과 동치이다. $G$가 고정하는 base point를 갖는 $X$에 대하여 $\widetilde{K}_G^0(X)=\ker(K_G^0(X)\rightarrow R(G))$로 두고, $G$가 자명하게 작용하는 $S^n$을 사용하여

$$\widetilde{K}_G^{-n}(X)=\widetilde{K}_G^0(X\wedge S^n),\qquad K_G^{-n}(X,A)=\widetilde{K}_G^{-n}(X/A)$$

로 정의하면 이들은 pair의 long exact sequence를 이룬다.

## 기본적인 계산

$K_G^0(X)$는 $G$의 작용이 극단적으로 단순한 경우에 이미 알고 있는 것들로 환원된다. 우선 $X$가 한 점인 경우, 즉 $R(G)$를 살펴보자. Representation $V$의 character를 $\rchi_V(g)=\tr(g\vert_V)$로 적는다. ([\[표현론\] §표현의 지표, ⁋정의 1](/ko/math/representation_theory/character_theory#def1){: data-lid="bin0p" })

::: 명제 3
$R(G)$는 irreducible representation들의 class를 basis로 갖는 free abelian group이고, $[V]\mapsto\rchi_V$는 $R(G)$에서 $G$ 위의 continuous class function들의 ring으로의 단사 ring homomorphism이다.
:::
::: 증명
임의의 Hermitian inner product를 $G$ 위에서 평균 내면 $G$-invariant inner product를 얻으므로, [\[표현론\] §유한군의 표현론, ⁋따름정리 7](/ko/math/representation_theory/representations_of_finite_groups#cor7){: data-lid="gzwx6" }의 증명에 의하여 모든 representation은 irreducible representation들의 direct sum이다. 또 representation $W$에 대하여 $P=\int_Gg\vert_W\dd{g}$는 $W$에서 invariant들의 subspace $W^G$로의 projection이므로 $\int_G\rchi_W(g)\dd{g}=\tr P=\dim W^G$이다. 이를 $W=\Hom(V,V')$에 적용하면

$$\int_G\overline{\rchi_V(g)}\rchi_{V'}(g)\dd{g}=\dim\Hom_G(V,V')$$

이고, 둘이 irreducible이면 Schur의 보조정리에 의하여 우변은 $V\cong V'$일 때 $1$, 아닐 때 $0$이다. 따라서 서로 isomorphic하지 않은 irreducible representation들의 character는 linearly independent이다. Irreducible representation들의 class는 $R(G)$를 생성하므로 이로부터 두 주장을 모두 얻는다. $\rchi_{V\oplus V'}=\rchi_V+\rchi_{V'}$과 $\rchi_{V\otimes V'}=\rchi_V\rchi_{V'}$은 정의에서 분명하다.
:::

$G$가 abelian이면 irreducible representation은 $1$차원이다. 따라서 torus $T$의 character lattice를 $M=\Hom(T,S^1)$이라 하면 $R(T)$는 group ring $\mathbb{Z}[M]$이고, $M$의 basis $t_1,\ldots,t_r$을 고르면

$$R(T)=\mathbb{Z}[t_1^{\pm 1},\ldots,t_r^{\pm 1}]$$

이다. 특히 이는 integral domain이다. 비슷하게 $k$-th root of unity들의 group $\mu_k$에 대해서는 $R(\mu_k)=\mathbb{Z}[t]/(t^k-1)$이다.

$G$의 closed subgroup $H$와 compact $H$-space $Y$에 대하여, $G\times Y$를 $H$의 작용 $h\cdot(g,y)=(gh^{-1},hy)$로 나눈 quotient space를 $G\times_HY$로 적는다. $G$는 첫째 성분에 왼쪽에서 곱하여 $G\times_HY$에 작용하고, $y\mapsto[1,y]$에 의하여 $Y$는 $G\times_HY$의 $H$-invariant closed subset이 된다.

::: 명제 4
$G$를 compact Lie group이라 하자.

1. $G$가 compact Hausdorff space $X$에 자명하게 작용하면, $[V]\otimes[E]\mapsto[V\otimes E]$는 isomorphism $R(G)\otimes_\mathbb{Z}K^\ast(X)\cong K_G^\ast(X)$를 정의한다. 여기서 $K_G^\ast=K_G^0\oplus K_G^{-1}$이다.
2. $G$가 compact $G$-space $X$에 free로 작용하면, quotient map $q:X\rightarrow X/G$에 의한 pullback은 isomorphism $K^\ast(X/G)\cong K_G^\ast(X)$를 정의한다.
3. $G$의 closed subgroup $H$와 compact $H$-space $Y$에 대하여, $Y\hookrightarrow G\times_HY$로의 restriction은 isomorphism $K_G^\ast(G\times_HY)\cong K_H^\ast(Y)$를 정의한다. 특히 $K_G^0(G/H)\cong R(H)$이다.
:::
::: 증명
세 구성이 모두 $G$가 자명하게 작용하는 $S^n$과의 곱과 호환되므로 $K^0$에 대해서만 보이면 된다.

1. $G$-vector bundle $E\rightarrow X$에 대하여 $G$는 각각의 fiber $E_x$에 작용한다. Irreducible representation $V$에 대하여, vector bundle $\Hom(V,E)$ 위에서 $G$의 작용을 평균 내는 것은 $\Hom_G(V,E_x)$들로의 idempotent endomorphism이므로 [§위상적 K-이론, ⁋보조정리 1](/ko/math/k-theory/topological_k_theory#lem1){: data-lid="pjayc" }에 의하여 $\Hom_G(V,E)=\bigcup_x\Hom_G(V,E_x)$는 vector bundle이다. 그 rank는 locally constant이고 $X$가 compact이므로 유한 개의 $V$를 제외하면 이는 $0$이며, evaluation은 isomorphism

    $$\bigoplus_VV\otimes\Hom_G(V,E)\cong E$$

    를 준다. 따라서 $[E]\mapsto\sum_V[V]\otimes[\Hom_G(V,E)]$가 주어진 homomorphism의 역이다.
2. $X/G$는 compact Hausdorff이다. $E$를 $X$ 위의 $G$-vector bundle이라 하고, $E/G$가 $X/G$ 위의 vector bundle임을 보이자. $x\in X$와 $E_x$의 basis $v_1,\ldots,v_n$을 고정하면, 작용이 free이므로 $gx\mapsto gv_i$는 orbit $Gx$ 위의 equivariant continuous section이다. [보조정리 2](#lem2){: data-lid="foaiv" }에 의하여 이는 $X$ 위의 equivariant section $s_i$로 확장되고, $s_1,\ldots,s_n$은 $Gx$의 적당한 $G$-invariant open neighborhood $U$의 모든 점에서 basis이다. 이들은 isomorphism $U\times\mathbb{C}^n\cong E\vert_U$를 정의하고 $G$는 $\mathbb{C}^n$에 자명하게 작용하므로, 양변을 $G$로 나누면 $(E/G)\vert_{U/G}\cong(U/G)\times\mathbb{C}^n$이다. $q^\ast(E/G)\cong E$이고 $X/G$ 위의 vector bundle $F$에 대하여 $q^\ast F/G\cong F$이므로 $E\mapsto E/G$가 $q^\ast$의 역을 준다.
3. $H$-vector bundle $F\rightarrow Y$에 대하여 $G\times_HF\rightarrow G\times_HY$는 $G$-vector bundle이다. 실제로 이는 $G\times F\rightarrow G\times Y$를 $H$의 free action으로 나눈 것이므로 local triviality는 둘째 결과의 증명에서 얻어진다. $E$가 $G\times_HY$ 위의 $G$-vector bundle이면 $[g,v]\mapsto gv$는 isomorphism $G\times_H(E\vert_Y)\cong E$이므로, 이 구성이 restriction의 역이다. $Y$가 한 점이면 마지막 주장을 얻는다.
:::

특히 $K_G^{-1}(\ast)=0$이다. 또 [명제 4](#prop4){: data-lid="sklfj" }의 셋째 결과에서 $R(G)$는 $R(H)$에 restriction $R(G)\rightarrow R(H)$를 통해 작용한다. 가령 $S^1$이 $S^1$에 $g\cdot z=g^kz$로 작용하면 이 공간은 $S^1/\mu_k$이고,

$$K_{S^1}^0(S^1/\mu_k)\cong R(\mu_k)=\mathbb{Z}[t]/(t^k-1)$$

은 $R(S^1)=\mathbb{Z}[t^{\pm 1}]$-module로서 $1-t^k$에 의해 소멸하는 torsion module이다. 아래에서 볼 localization theorem은 이 관찰에서 출발한다.

## 사영공간의 계산

$W$가 $G$의 $n$차원 representation이면 그 one-point compactification $S^W=W\cup\{\infty\}$은 $\infty$를 base point로 갖는 compact $G$-space이다. $W$ 위의 $G$-invariant Hermitian metric을 사용하면 [§Splitting principle과 Thom isomorphism, ⁋보조정리 5](/ko/math/k-theory/thom_isomorphism#lem5){: data-lid="rfxeg" }의 homeomorphism은 equivariant이므로

$$S^W\cong\mathbb{P}(W\oplus\mathbb{C})/\mathbb{P}(W)$$

이다. $G$-vector bundle의 exterior power 또한 $G$-vector bundle이므로 $p_W(\y)=\sum_i(-1)^i[\bigwedge^iW]\y^{n-i}\in R(G)[\y]$로 둘 수 있다. Equivariant $K$-theory에서의 Bott periodicity는 다음의 정리이며, 여기서는 진술만 한다. Atiyah의 증명은 $\mathbb{P}(W\oplus\mathbb{C})$ 위의 elliptic operator의 index를 사용한다.

::: 정리 5 (Atiyah)
$G$의 $n$차원 representation $W$에 대하여, $K_G^0(\mathbb{P}(W\oplus\mathbb{C}))$에서의 image가 $p_W([L])$인 원소 $u_W\in\widetilde{K}_G^0(S^W)$가 존재하여, 모든 compact $G$-space $X$에 대하여

$$K_G^\ast(X)\rightarrow\widetilde{K}_G^\ast(X_+\wedge S^W);\qquad\beta\mapsto\beta\ast u_W$$

는 isomorphism이다. 여기서 $L$은 $\mathbb{P}(W\oplus\mathbb{C})$의 tautological line bundle이다.
:::

$W=\mathbb{C}$가 trivial representation이면 $u_W=b$이고, 이로부터 $K_G^{-n}\cong K_G^{-n-2}$와 $K_G^\ast$의 six-term exact sequence를 얻는다. Nontrivial representation $W$에 대한 [정리 5](#thm5){: data-lid="xbhv5" }는 representation이 만드는 sphere들을 cell처럼 사용할 수 있게 해 준다. 이제 torus $T$의 character $\rchi_0,\ldots,\rchi_n$에 대하여

$$V=\mathbb{C}_{\rchi_0}\oplus\cdots\oplus\mathbb{C}_{\rchi_n}$$

이라 하자. $t_i=[\mathbb{C}_{\rchi_i}]\in R(T)$로 적는다. $T$는 $\mathbb{P}(V)\cong\CP^n$에 작용하고 그 tautological line bundle $L\subseteq\mathbb{P}(V)\times V$는 $T$-vector bundle이다.

::: 정리 6
$K_T^{-1}(\mathbb{P}(V))=0$이고, $\y\mapsto[L]$은 $R(T)$-algebra의 isomorphism

$$R(T)[\y]\Big/\prod_{i=0}^n(\y-t_i)\cong K_T^0(\mathbb{P}(V))$$

를 정의한다.
:::
::: 증명
$y=[L]$이라 하자. $T$-invariant Hermitian metric에 대한 $L$의 orthogonal complement를 $Q$라 하면 $\mathbb{P}(V)\times V\cong L\oplus Q$는 $T$-vector bundle의 isomorphism이다. [§Splitting principle과 Thom isomorphism, ⁋정리 2](/ko/math/k-theory/thom_isomorphism#thm2){: data-lid="98xz0" }의 증명에서와 같이 $\prod_i(1+t_i\s)=(1+y\s)\lambda_\s(Q)$에 $\s=-y^{-1}$을 대입하면 $\prod_i(y-t_i)=0$이므로, 주어진 homomorphism은 잘 정의된다. 좌변은 $1,\y,\ldots,\y^n$을 basis로 갖는 free $R(T)$-module이므로, $1,y,\ldots,y^n$이 $K_T^0(\mathbb{P}(V))$의 $R(T)$-basis이고 $K_T^{-1}(\mathbb{P}(V))=0$임을 보이면 충분하다.

$n$에 대한 귀납법을 사용하자. $n=0$이면 $\mathbb{P}(V)$는 한 점이다. $n\geq 1$이라 하고 $V'=\mathbb{C}_{\rchi_0}\oplus\cdots\oplus\mathbb{C}_{\rchi_{n-1}}$, $W=V'\otimes\mathbb{C}_{\rchi_n}^\vee$으로 두면, $1$차원 representation을 tensor하는 것은 직선들의 집합을 바꾸지 않으므로 $\mathbb{P}(V)=\mathbb{P}(W\oplus\mathbb{C})$이고 $\mathbb{P}(V)/\mathbb{P}(V')\cong S^W$이다. $\mathbb{P}(W\oplus\mathbb{C})$의 tautological line bundle의 class는 $yt_n^{-1}$이므로 $u_W$의 $K_T^0(\mathbb{P}(V))$에서의 image는

$$p_W(yt_n^{-1})=\prod_{i=0}^{n-1}(yt_n^{-1}-t_it_n^{-1})=t_n^{-n}\prod_{i=0}^{n-1}(y-t_i)$$

이다. [정리 5](#thm5){: data-lid="gvs0w" }에 의하여 $\widetilde{K}_T^0(S^W)$는 $u_W$로 생성되는 free $R(T)$-module이고 $\widetilde{K}_T^{-1}(S^W)\cong K_T^{-1}(\ast)=0$이다. 귀납적 가정에 의하여 $K_T^{-1}(\mathbb{P}(V'))=0$이므로 $K_T^{-1}(\mathbb{P}(V))=0$이고

$$0\rightarrow\widetilde{K}_T^0(S^W)\rightarrow K_T^0(\mathbb{P}(V))\rightarrow K_T^0(\mathbb{P}(V'))\rightarrow 0$$

은 exact이다. $K_T^0(\mathbb{P}(V'))$은 $1,y,\ldots,y^{n-1}$의 restriction을 basis로 가지므로, $K_T^0(\mathbb{P}(V))$는 $1,y,\ldots,y^{n-1}$과 $\prod_{i<n}(y-t_i)$를 basis로 갖는 free $R(T)$-module이다. 마지막 원소는 $y$에 대한 최고차항의 계수가 $1$인 degree $n$의 polynomial이므로 이를 $y^n$으로 바꿀 수 있다.
:::

이는 [\[토릭 기하학\] §동변 코호몰로지, ⁋정리 7](/ko/math/toric_geometry/equivariant_cohomology#thm7){: data-lid="jauik" }의 식 $H_T^\bullet(\mathbb{P}^n)=\mathbb{Z}[t_0,\ldots,t_n][h]/\prod_i(h-t_i)$와 같은 꼴이다. 그 식의 $h$와 $t_i$는 각각 $L$과 $\mathbb{C}_{\rchi_i}$의 equivariant first Chern class이고, 여기서의 $y$와 $t_i$는 이 line bundle들 자체의 class이다. $\rchi_i$들이 모두 trivial이면 [정리 6](#thm6){: data-lid="tp5vf" }은 $R(T)\otimes K^0(\CP^n)$이 된다.

$\rchi_0,\ldots,\rchi_n$이 서로 다르다면 $\mathbb{P}(V)$의 fixed point는 $p_i=\mathbb{P}(\mathbb{C}_{\rchi_i})$들뿐이고, $L$의 $p_i$에서의 fiber는 $\mathbb{C}_{\rchi_i}$이다. 따라서 fixed point로의 restriction은

$$K_T^0(\mathbb{P}(V))\rightarrow\bigoplus_{i=0}^nR(T);\qquad f(y)\mapsto\bigl(f(t_0),\ldots,f(t_n)\bigr)\tag{1}$$

이다. $R(T)$는 integral domain이고 $t_i$들이 서로 다르므로 이는 단사이지만, $n\geq 1$이면 전사는 아니다. 가령 $n=1$이면 그 image는 $f_0-f_1$이 $t_0-t_1$의 배수인 $(f_0,f_1)$들로 이루어진다. Basis $1,y,\ldots,y^n$에 대한 (1)의 행렬식은 Vandermonde 행렬식 $\prod_{i<j}(t_j-t_i)$이므로, $1-t_it_j^{-1}$들을 가역으로 만들면 (1)은 isomorphism이 된다.

## Localization 정리

방금 본 현상은 $\mathbb{P}(V)$에 국한되지 않는다. Torus $T$에 대하여, $R(T)$의 multiplicative subset

$$S=\bigl\{(1-\rchi_1)\cdots(1-\rchi_m)\mid\text{$m\geq 0$, $\rchi_i\in M\setminus\{1\}$}\bigr\}$$

을 생각하자. 여기서 $M$은 $T$의 character들의 group이고, 그 연산은 곱으로 적었다. $R(T)$는 integral domain이므로 $0\not\in S$이고 $S^{-1}R(T)\neq 0$이다.

::: 보조정리 7
Compact $T$-space $X$가 fixed point를 갖지 않는다면, 적당한 $s\in S$가 존재하여 $K_T^0(X)$에서 $s=0$이다. 특히 임의의 $T$-invariant closed subset $A$에 대하여 $S^{-1}K_T^\ast(X,A)=0$이다.
:::
::: 증명
$x\in X$의 stabilizer $T_x$는 $T$의 proper closed subgroup이고 $T/T_x$는 nontrivial torus이므로, $T_x$ 위에서 trivial인 character $\rchi\neq 1$이 존재한다. $T/T_x\rightarrow Tx$는 compact Hausdorff space들 사이의 연속인 전단사이므로 homeomorphism이고, 따라서 $gx\mapsto\rchi(g)$는 $T$-vector bundle $X\times\mathbb{C}_\rchi$의 orbit $Tx$ 위에서의 equivariant continuous section이다. [보조정리 2](#lem2){: data-lid="rfkzj" }에 의하여 이를 equivariant section $f:X\rightarrow\mathbb{C}_\rchi$로 확장하고

$$N_x=\bigl\{x'\in X\mid\lvert f(x')\rvert\geq 1/2\bigr\}$$

로 두면, 이는 $x$의 $T$-invariant closed neighborhood이다. $f$는 $N_x$ 위에서 $0$이 되지 않으므로 $N_x\times\mathbb{C}_\rchi$는 trivial representation이 정의하는 $N_x\times\mathbb{C}$와 isomorphic하고, 즉 $K_T^0(N_x)$에서 $1-\rchi=0$이다.

$X$가 compact이므로 유한 개의 $N_{x_1},\ldots,N_{x_m}$으로 $X$를 덮을 수 있다. 대응하는 character를 $\rchi_1,\ldots,\rchi_m$이라 하면 $1-\rchi_i$는 $K_T^0(N_{x_i})$에서 $0$이므로, relative product를 사용한 [§K-이론의 코호몰로지적 구조, ⁋명제 12](/ko/math/k-theory/k_theory_as_cohomology#prop12){: data-lid="o1chb" }의 논증에 의하여 $s=\prod_i(1-\rchi_i)$는 $K_T^0(X)$에서 $0$이다. $K_T^\ast(X,A)$는 $K_T^0(X)$-module이므로 $s$를 곱하는 것은 그 위에서 $0$이고, 둘째 주장이 따라 나온다.
:::

일반적인 $X$에서는 fixed point set의 근방을 제외한 부분에 [보조정리 7](#lem7){: data-lid="zp52p" }을 적용한다. 이를 위해 근방의 $K$-theory와 fixed point set의 $K$-theory를 비교해야 한다.

::: 보조정리 8
Compact $G$-space $X$의 $G$-invariant closed subset $A$에 대하여, $N$이 $A$의 $G$-invariant closed neighborhood들을 움직일 때 restriction들은 isomorphism $\varinjlim_NK_G^\ast(N)\cong K_G^\ast(A)$를 정의한다.
:::
::: 증명
$K_G^{-n}(N)$은 $K_G^0(N\times S^n)\rightarrow K_G^0(N)$의 kernel이고, $S^n$이 compact이므로 $A\times S^n$의 임의의 invariant neighborhood는 $N\times S^n$의 꼴의 neighborhood를 포함한다. 따라서 $K_G^0$에 대해서만 보이면 된다.

전사임을 보이자. $E$를 $A$ 위의 $G$-vector bundle이라 하면 [보조정리 2](#lem2){: data-lid="dffkt" }에 의하여 $E$는 적당한 $A\times V$의 equivariant idempotent endomorphism $p$의 image이다. $p$는 $G$-vector bundle $X\times\End(V)$의 $A$ 위에서의 equivariant section이므로 equivariant section $P:X\rightarrow\End(V)$로 확장된다. $A$ 위에서 $P$의 eigenvalue는 $0$과 $1$뿐이므로, $A$의 적당한 invariant closed neighborhood $N$ 위에서는 $P$가 $\lvert z-1\rvert=1/2$인 eigenvalue $z$를 갖지 않는다. 그럼 $N$ 위에서

$$\widetilde{p}=\frac{1}{2\pi i}\int_{\lvert z-1\rvert=1/2}(z-P)^{-1}\dd{z}$$

를 생각하자. [§Bott 주기성, ⁋보조정리 10](/ko/math/k-theory/bott_periodicity#lem10){: data-lid="raq5v" }의 증명과 같은 계산에 의하여 $\widetilde{p}$는 각 점에서 $\lvert z-1\rvert<1/2$인 eigenvalue $z$에 대한 $P$의 generalized eigenspace들의 합으로의 projection이고, $P$가 equivariant이므로 $\widetilde{p}$도 equivariant이다. 이는 $A$ 위에서 $p$와 같으므로, $\im\widetilde{p}$는 $E$를 확장하는 $N$ 위의 $G$-vector bundle이다.

단사임을 보이자. $N$ 위의 $G$-vector bundle $E,F$에 대하여 $K_G^0(A)$에서 $[E\vert_A]=[F\vert_A]$라 하면 적당한 representation $W$에 대하여 $E\oplus(N\times W)$와 $F\oplus(N\times W)$는 $A$ 위에서 isomorphic하고, [보조정리 2](#lem2){: data-lid="ybj4v" }에 의하여 이 isomorphism은 $A$의 더 작은 neighborhood $N'$으로 확장된다. 즉 $K_G^0(N')$에서 $[E]=[F]$이다.
:::

::: 정리 9 (Localization theorem)
Torus $T$가 작용하는 compact Hausdorff space $X$와 fixed point set $X^T$에 대하여, restriction은 isomorphism

$$S^{-1}K_T^\ast(X)\cong S^{-1}K_T^\ast(X^T)=S^{-1}R(T)\otimes_\mathbb{Z}K^\ast(X^T)$$

를 유도한다.
:::
::: 증명
둘째 등식은 [명제 4](#prop4){: data-lid="9ljtm" }의 첫째 결과이다. Localization은 exact functor이므로 six-term exact sequence에 의하여 $S^{-1}K_T^\ast(X,X^T)=0$임을 보이면 된다. $N$이 $X^T$의 $T$-invariant closed neighborhood들을 움직일 때, [보조정리 8](#lem8){: data-lid="2qor1" }과 filtered colimit의 exactness, 그리고 [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="v9ot6" }에 의하여

$$\varinjlim_NK_T^\ast(X,N)\cong K_T^\ast(X,X^T)$$

이다. 따라서 각각의 $N$에 대하여 $S^{-1}K_T^\ast(X,N)=0$임을 보이면 충분하다. $X\setminus N$의 closure를 $X'$이라 하면 $X/N\cong X'/(X'\cap N)$이므로 $K_T^\ast(X,N)\cong K_T^\ast(X',X'\cap N)$이다. $N$이 $X^T$의 neighborhood이므로 $X'$은 fixed point를 갖지 않고, [보조정리 7](#lem7){: data-lid="43se2" }에 의하여 원하는 결과를 얻는다.
:::

[정리 9](#thm9){: data-lid="p2553" }는 [\[토릭 기하학\] §Atiyah–Bott localization 정리, ⁋정리 7](/ko/math/toric_geometry/atiyah_bott_localization#thm7){: data-lid="vibek" }의 $K$-theory 판본이다. Cohomology에서 nontrivial character의 first Chern class를 가역으로 만드는 대신, 여기서는 $1-\rchi$를 가역으로 만든다. 일반적인 compact Lie group $G$에 대해서는 Segal이 $R(G)$의 prime ideal $\mathfrak{p}$마다 $G$의 closed subgroup $C$를 대응시키고, $\mathfrak{p}$에서의 localization에 대하여 $X$를 $C$의 fixed point들이 속하는 orbit들의 합집합으로 바꿀 수 있음을 보였다.

Localization theorem은 $K_T^\ast(X)$ 위의 $R(T)$-linear map을 fixed point에서의 값으로 계산할 수 있게 해 준다. 가령 $\mathbb{P}(V)$ 위의 holomorphic $T$-vector bundle에 그 cohomology들의 alternating sum을 $T$의 representation으로 본 것을 대응시키는 map을 생각하자. 이는 $\mathbb{P}(V)$에서 한 점으로의 pushforward에 해당한다. 점 $p_i$에서 $\mathbb{P}(V)$로의 pushforward는 [§Chern character, ⁋명제 9](/ko/math/k-theory/chern_character#prop9){: data-lid="dfpdt" }의 Thom class $u_E'$을 $E=T_{p_i}\mathbb{P}(V)$에 대하여 곱하는 것이고, $u_E'$을 zero section으로 제한하면 $\lambda_{-1}(E^\vee)$이다. 따라서 $p_i$에서 pushforward한 class를 다시 $p_i$로 제한하는 것은 $\lambda_{-1}(T_{p_i}^\ast\mathbb{P}(V))$를 곱하는 것이고, 이를 가역으로 만들면 $\alpha$는 $\alpha\vert_{p_i}/\lambda_{-1}(T_{p_i}^\ast\mathbb{P}(V))$들을 각각의 $p_i$에서 pushforward하여 더한 것이 된다. 그러므로 $\alpha$를 한 점으로 pushforward한 것은 이 값들의 합이어야 한다. 이 합을 직접 계산해 보자.

::: 명제 10
$\rchi_0,\ldots,\rchi_n$이 서로 다르다 하고, $\alpha\in K_T^0(\mathbb{P}(V))$에 대하여

$$\Phi(\alpha)=\sum_{i=0}^n\frac{\alpha\vert_{p_i}}{\lambda_{-1}(T_{p_i}^\ast\mathbb{P}(V))}\in S^{-1}R(T)$$

로 두자. 여기서 $T_{p_i}^\ast\mathbb{P}(V)$는 $p_i$에서의 complex cotangent space이다. 그럼 $\Phi(\alpha)\in R(T)$이고, $d>-n-1$에 대하여

$$\Phi([L^\vee]^d)=\begin{cases}[\Sym^d(V^\vee)]&\text{if $d\geq 0$}\\0&\text{if $-n\leq d<0$}\end{cases}$$

이다.
:::
::: 증명
$T_{p_i}\mathbb{P}(V)\cong\Hom(\mathbb{C}_{\rchi_i},V/\mathbb{C}_{\rchi_i})$이므로 $T_{p_i}^\ast\mathbb{P}(V)$는 $j\neq i$에 대한 $1$차원 representation $t_it_j^{-1}$들의 direct sum이고

$$\lambda_{-1}(T_{p_i}^\ast\mathbb{P}(V))=\prod_{j\neq i}(1-t_it_j^{-1})\in S$$

이다. $z_i=t_i^{-1}$로 두면 $[L^\vee]\vert_{p_i}=z_i$이고

$$\Phi([L^\vee]^d)=\sum_{i=0}^n\frac{z_i^d}{\prod_{j\neq i}(1-z_jz_i^{-1})}=\sum_{i=0}^n\frac{z_i^{d+n}}{\prod_{j\neq i}(z_i-z_j)}$$

이다. $d\geq 0$인 경우에는 partial fraction decomposition

$$\prod_{i=0}^n\frac{1}{1-z_i\s}=\sum_{i=0}^n\frac{z_i^n}{\prod_{j\neq i}(z_i-z_j)}\cdot\frac{1}{1-z_i\s}$$

를 $\s$의 멱급수로 전개하여 양변의 $\s^d$의 계수를 비교하면, $\Phi([L^\vee]^d)$는 $z_0,\ldots,z_n$의 degree $d$인 monomial 전체의 합이고, 이것이 $\Sym^d(V^\vee)$의 class이다. $-n\leq d<0$인 경우에는 $m=d+n$이 $0\leq m<n$을 만족하므로, Lagrange interpolation에 의하여 $\x^m=\sum_iz_i^m\prod_{j\neq i}(\x-z_j)/(z_i-z_j)$이다. 이 식의 양변의 $\x^n$의 계수를 비교하면 $\Phi([L^\vee]^d)=0$이다. 마지막으로 $y=[L]$은 unit이고 $1,y,\ldots,y^n$은 $K_T^0(\mathbb{P}(V))$의 basis이므로, 이들에 $y^{-n}$을 곱한 $1,[L^\vee],\ldots,[L^\vee]^n$도 basis이다. $\Phi$는 $R(T)$-linear이고 이 basis를 $R(T)$로 보내므로 $\Phi(\alpha)\in R(T)$이다.
:::

$\Sym^d(V^\vee)$는 $V$ 위의 degree $d$ homogeneous polynomial들의 space이고, 이는 $\mathbb{P}(V)$ 위의 line bundle $\mathcal{O}(d)=(L^\vee)^{\otimes d}$의 holomorphic section들의 space이다. $\mathcal{O}(d)$의 higher cohomology는 $d>-n-1$일 때 모두 $0$이므로 ([\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 1](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="m3qo5" }), $\Phi$는 이 line bundle들에 그 cohomology들의 alternating sum을 $T$의 representation으로 본 것을 대응시킨다. $n=1$이고 $V=\mathbb{C}_t\oplus\mathbb{C}_{t^{-1}}$이면

$$\Phi([L^\vee]^d)=\frac{t^{-d}}{1-t^2}+\frac{t^d}{1-t^{-2}}=t^d+t^{d-2}+\cdots+t^{-d}$$

으로, 이는 $\SU(2)$의 $(d+1)$차원 irreducible representation의 character를 maximal torus로 제한한 것이다.

## Completion 정리

이제 $K_G^\ast(X)$를 homotopy quotient $X_G=\E G\times_GX$의 $K$-theory와 비교하자. $G$-vector bundle $E\rightarrow X$는 $X_G$ 위의 vector bundle $\E G\times_GE$를 정의한다. $X_G$는 compact가 아니므로, $\E G$의 compact 근사를 사용하여 이를 다루는 것이 편리하다. $G$의 $n$개의 copy의 join $\E_nG=G\ast\cdots\ast G$는 $t_i\geq 0$, $\sum_it_i=1$이고 $g_i\in G$인 $(t_1g_1,\ldots,t_ng_n)$들의 공간이다. 여기서 $t_i=0$이면 $g_i$의 값은 구별하지 않는다. 이는 $G$가 $g\cdot(t_1g_1,\ldots,t_ng_n)=(t_1gg_1,\ldots,t_ngg_n)$에 의하여 free로 작용하는 compact space이고, 이들의 합집합이 [\[대수적 위상수학\] §분류공간, ⁋정리 7](/ko/math/algebraic_topology/classifying_spaces#thm7){: data-lid="sjqsb" }의 $\E G$이다. [명제 4](#prop4){: data-lid="b0143" }에 의하여

$$K_G^\ast(X\times\E_nG)\cong K^\ast\bigl((X\times\E_nG)/G\bigr)$$

이므로, projection $X\times\E_nG\rightarrow X$를 따른 pullback은 homomorphism $K_G^\ast(X)\rightarrow K^\ast((X\times\E_nG)/G)$를 준다. 한편 $I_G=\ker(\dim:R(G)\rightarrow\mathbb{Z})$를 *augmentation ideal*이라 부른다. $\sum_it_i=1$이므로 $\E_nG$는 $t_i\geq 1/n$으로 정의되는 $n$개의 invariant closed subset들로 덮인다. $i$번째 subset에서 $g_i=1$인 점들의 집합을 $C_i$라 하면, 이 subset의 점을 $g_i$와 그 점에 $g_i^{-1}$을 작용한 점의 순서쌍으로 보내는 것은 $G\times C_i$로의 homeomorphism이고, $G$는 $G\times C_i$의 첫째 factor에만 작용한다. $C_i$는 $t_i$를 $1$까지 늘리면서 나머지 $t_j$들을 같은 비율로 줄이는 homotopy에 의하여 contractible이다. [명제 4](#prop4){: data-lid="14igv" }에 의하여 $K_G^0(G\times C_i)\cong K^0(C_i)=\mathbb{Z}$이므로 $I_G$는 이들 각각에서 $0$이고, [§K-이론의 코호몰로지적 구조, ⁋명제 12](/ko/math/k-theory/k_theory_as_cohomology#prop12){: data-lid="pe3ia" }의 논증에 의하여 $I_G^n$은 $K_G^0(X\times\E_nG)$에서 $0$이다. 따라서 위의 homomorphism은

$$K_G^\ast(X)/I_G^nK_G^\ast(X)\rightarrow K^\ast\bigl((X\times\E_nG)/G\bigr)\tag{2}$$

를 지난다. 개별적인 $n$에 대하여 (2)는 isomorphism이 아닐 수 있지만, limit에서는 다음이 성립한다. 이 정리도 진술만 한다.

::: 정리 11 (Atiyah–Segal completion theorem)
Compact Lie group $G$와 compact $G$-space $X$에 대하여 $K_G^\ast(X)$가 finitely generated $R(G)$-module이라 하자. 그럼 (2)는 isomorphism

$$\varprojlim_nK_G^\ast(X)/I_G^nK_G^\ast(X)\cong\varprojlim_nK^\ast\bigl((X\times\E_nG)/G\bigr)$$

를 유도한다.
:::

Finiteness 가정은 가령 $X$가 $G$가 smooth하게 작용하는 compact manifold이면 만족된다. 좌변은 $K_G^\ast(X)$의 $I_G$-adic completion이다. ([\[가환대수학\] §완비화, ⁋정의 1](/ko/math/commutative_algebra/completion#def1){: data-lid="xpvw4" }) 우변은 $X_G$의 compact 근사들의 $K$-theory의 limit이고, 이 글에서 $X_G$의 $K$-theory라 하는 것은 이 limit이다. $X$가 한 점이면 이 정리는 $\B G$의 $K$-theory가 $R(G)$의 completion이고 홀수 degree의 부분은 $0$이라는 것이다.

::: 예시 12
$X$가 한 점이고 $G$가 $S^1$이나 $\mu_k$인 경우에는 [정리 11](#thm11){: data-lid="rvqfs" }을 직접 확인할 수 있다.

1. $G=S^1$이면 $\E_{n+1}G=S^{2n+1}\subseteq\mathbb{C}^{n+1}$이고 그 quotient는 $\CP^n$이다. $\mathbb{C}_{t^{-1}}$이 정의하는 $\CP^n$ 위의 line bundle은 $S^{2n+1}\times_{S^1}\mathbb{C}_{t^{-1}}\rightarrow H$, $[e,v]\mapsto ve$에 의하여 $H$이다. $x=t^{-1}-1$로 두면 $I_G=(x)$이고 $R(S^1)=\mathbb{Z}[x,(1+x)^{-1}]$이므로, [§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="mur07" }에 의하여

    $$R(S^1)/I_G^{n+1}=\mathbb{Z}[x]/(x^{n+1})\cong K^0(\CP^n)$$

    이다. 즉 이 경우 (2)는 모든 $n$에 대하여 이미 isomorphism이고, completion은 $\mathbb{Z}[[x]]$이다.
2. $G=\mu_k$에 대해서는 $\E_nG$ 대신 $\mu_k$가 free로 작용하는 $S^{2n+1}$들을 사용하자. $\E_n\mu_k$와 $S^{2m+1}$은 모두 $\mu_k$가 cell들을 free로 옮기는 finite CW complex이고 각각 $(n-2)$-connected, $2m$-connected이다. 따라서 index를 충분히 크게 하면 양쪽 방향의 equivariant map이 존재하고, 그 합성은 더 큰 index의 공간 안에서 inclusion과 equivariant하게 homotopic하다. 즉 어느 쪽을 사용해도 [정리 11](#thm11){: data-lid="9ckt9" }의 우변은 같다. $x=t^{-1}-1$에 대하여

    $$R(\mu_k)/I_G^{n+1}=\mathbb{Z}[x]/\bigl(x^{n+1},(1+x)^k-1\bigr)$$

    이고, 이는 [§Splitting principle과 Thom isomorphism, ⁋예시 8](/ko/math/k-theory/thom_isomorphism#ex8){: data-lid="ki9zl" }에서 계산한 lens space $S^{2n+1}/\mu_k$의 $K^0$이다. $k=2$이면 $x^2=-2x$이므로 이는 $\mathbb{Z}\oplus\mathbb{Z}/2^n$이고, 그 limit은 $2$-adic integer들의 group $\mathbb{Z}_2$에 대하여 $\mathbb{Z}\oplus\mathbb{Z}_2$이다. 따라서 $R(\mu_2)\cong\mathbb{Z}^2$에서 completion으로의 homomorphism은 단사이지만 전사가 아니다.
3. $k=6$이면 이 homomorphism은 단사도 아니다. $R(\mu_6)$에서 $s=t^3$, $u=t^2$으로 두면 $s^2=1$, $u^3=1$이므로

    $$(1-s)^2=2(1-s),\qquad(1-u)^3=-3u(1-u)$$

    이다. $w=(1-s)(1-u)$라 하면 모든 $m\geq 1$에 대하여 $2^mw=(1-s)^{m+1}(1-u)$와 $(-3u)^mw=(1-s)(1-u)^{2m+1}$은 모두 $I_G^m$에 속한다. $u$는 unit이고 $2^m$과 $3^m$은 서로소이므로 $w\in I_G^m$이다. 그런데 $w$의 character의 $e^{2\pi i/6}$에서의 값은 $2(1-e^{2\pi i/3})\neq 0$이므로 $w\neq 0$이다. 즉 $w$는 $\B\mu_6$의 $K$-theory에서 보이지 않는 $R(\mu_6)$의 원소이다.
:::

이와 같이 $K_G^\ast(X)$는 일반적으로 $X_G$의 $K$-theory보다 많은 정보를 갖고 있다. 또 [정리 9](#thm9){: data-lid="w9ekg" }에서 가역으로 만든 $1-\rchi$들은 모두 $I_T$에 속하므로, 이들을 가역으로 만드는 것과 $I_T$에서 completion을 취하는 것은 $K_T^\ast(X)$의 서로 다른 부분을 본다.

---

**참고문헌**

**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[Ati2]** M. F. Atiyah, *Bott periodicity and the index of elliptic operators*, The Quarterly Journal of Mathematics 19 (1968), 113–140.  
**[AS]** M. F. Atiyah and G. B. Segal, *Equivariant K-theory and completion*, Journal of Differential Geometry 3 (1969), 1–18.  
**[Seg]** G. Segal, *Equivariant K-theory*, Publications Mathématiques de l'IHÉS 34 (1968), 129–151.  
