---
title: "Cycle class map"
description: "Complex scheme의 cycle에 Borel–Moore homology class를 대응시켜 cycle class map을 구성하고, 이것이 proper pushforward, Chern class, Gysin homomorphism, intersection product와 호환된다는 것을 증명한다. Cellular variety에서는 이 map이 isomorphism이다."
excerpt: "Borel–Moore homology로의 cycle class map과 그 호환성"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/cycle_class_map
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 22

published: false
---

$\mathbb{K}=\mathbb{C}$일 때 scheme $X$의 closed point들의 집합은 $\mathbb{C}^N$에서 온 topology를 가지고, $X$의 $k$차원 subvariety는 실수 차원 $2k$의 닫힌집합이다. 따라서 이는 $X$의 $2k$차원 homology class를 정의할 것으로 기대된다. 앞서 우리는 이렇게 얻어지는 cycle class map의 존재를 증명 없이 소개하였다. ([\[대수다양체\] §저우 군, ⁋명제 12](/ko/math/algebraic_varieties/chow_groups#prop12){: data-lid="o6ueo" }) 이번 글에서는 이를 구성하고, Chow group 위에서 정의했던 연산들이 topology의 대응되는 연산으로 옮겨진다는 것을 증명한다. 

이 글에서 모든 scheme은 $\mathbb{C}$ 위에서 정의되고, 위상적 개념은 모두 complex topology에 대한 것이다. Homology와 cohomology의 계수는 따로 적지 않으면 $\mathbb{Z}$이다. 

## Borel–Moore homology

$X=\mathbb{A}^1$의 fundamental class는 $H_2(\mathbb{C})=0$에 존재할 수 없다. 이처럼 singular homology는 compact가 아닌 공간의 닫힌집합의 class를 담지 못하므로, 다음의 homology를 사용한다. Scheme $X$는 어떤 $\mathbb{R}^m$의 닫힌집합과 homeomorphic하다. 이러한 closed embedding을 하나 고정하고 

$$H_i^{BM}(X)=H^{m-i}(\mathbb{R}^m,\mathbb{R}^m\setminus X)$$

로 정의한 것을 $X$의 *Borel–Moore homology*라 부른다. 이는 embedding의 선택에 의존하지 않는다. $X$가 compact이면 이는 singular homology $H_i(X)$와 같고, $X=\mathbb{R}^n$이면 $H_n^{BM}(\mathbb{R}^n)=\mathbb{Z}$이고 나머지 degree에서는 $0$이다. 

우리는 다음의 성질들을 위상수학의 결과로서 받아들인다. 아래에서 공간들은 scheme과 그 open subset이고, open subset은 complex topology에 대한 것이어도 된다. 

1. Proper map $\varphi:X\rightarrow Y$는 $\varphi_\ast:H_i^{BM}(X)\rightarrow H_i^{BM}(Y)$를, open embedding $j:U\rightarrow X$는 restriction $j^\ast:H_i^{BM}(X)\rightarrow H_i^{BM}(U)$를 정의한다. 이들은 functorial이고, $\varphi$를 $U\subseteq Y$와 $\varphi^{-1}(U)$로 제한하는 것과 교환한다. 
2. 닫힌집합 $Z\subseteq X$와 $U=X\setminus Z$에 대하여 다음의 long exact sequence 

    $$\cdots\rightarrow H_{i+1}^{BM}(U)\rightarrow H_i^{BM}(Z)\rightarrow H_i^{BM}(X)\rightarrow H_i^{BM}(U)\rightarrow H_{i-1}^{BM}(Z)\rightarrow\cdots$$

    가 존재한다. 
3. 닫힌집합 $Z\subseteq X$에 대하여 cap product 

    $$H^j(X,X\setminus Z)\otimes H_i^{BM}(X)\rightarrow H_{i-j}^{BM}(Z);\qquad u\otimes a\mapsto u\cap a$$

    가 존재한다. 이는 open subset으로의 restriction과 교환하고, proper map $\varphi:X'\rightarrow X$에 대하여 $\varphi_\ast(\varphi^\ast u\cap a')=u\cap\varphi_\ast a'$이다. 또 닫힌집합 $Z,Z'\subseteq X$와 $u\in H^i(X,X\setminus Z')$, $v\in H^j(X,X\setminus Z)$, $a\in H_\ast^{BM}(X)$에 대하여 $H_\ast^{BM}(Z\cap Z')$에서 $(u\cup v)\cap a=u\vert_Z\cap(v\cap a)$이다. 
4. Oriented $n$-manifold $M$은 *fundamental class* $[M]\in H_n^{BM}(M)$을 갖고, 이는 open subset으로의 restriction과 호환된다. $M$이 connected이면 $H_n^{BM}(M)=\mathbb{Z}[M]$이고, $i>n$이면 $H_i^{BM}(M)=0$이다. 또 닫힌집합 $Z\subseteq M$에 대하여 $u\mapsto u\cap[M]$은 isomorphism $H^j(M,M\setminus Z)\cong H_{n-j}^{BM}(Z)$이다. 
5. Exterior product $H_i^{BM}(X)\otimes H_j^{BM}(Y)\rightarrow H_{i+j}^{BM}(X\times Y)$가 존재하여 pushforward, restriction과 교환하고, $[M]\times[N]=[M\times N]$이다. 짝수 degree의 $u,v$에 대해서는 $(u\times v)\cap(a\times b)=(u\cap a)\times(v\cap b)$이다. 또 $a\mapsto a\times[\mathbb{C}]$는 isomorphism $H_i^{BM}(X)\cong H_{i+2}^{BM}(X\times\mathbb{C})$이다. 

넷째 성질에서 $Z=M$이고 $M$이 compact인 경우가 Poincaré duality이다. ([\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="c3po6" }) Complex manifold에는 항상 complex structure가 정하는 orientation을 준다. 

## Subvariety의 class

$n$차원 variety $V$의 singular locus $S$는 실수 차원이 $2n-2$ 이하이므로 $2n$차원 homology에는 영향을 주지 않는다. 다음은 이를 정확히 적은 것이다. 

::: 보조정리 1
$n$차원 scheme $X$에 대하여, $i>2n$이면 $H_i^{BM}(X)=0$이다. 또 $X$의 $n$차원 irreducible component를 $V_1,\ldots,V_m$이라 하면 $H_{2n}^{BM}(X)$는 rank $m$의 free abelian group이고, 다음을 만족하는 basis $e_1,\ldots,e_m$을 갖는다. $V_l$의 smooth point들 중 $X$의 다른 component에 속하지 않는 것들의 집합을 $V_l^\circ$라 하면, $e_l$의 $V_l^\circ$로의 restriction은 $[V_l^\circ]$이고 $l'\neq l$일 때 $V_{l'}^\circ$로의 restriction은 $0$이다. 
:::
::: 증명
$n$에 대한 귀납법을 사용한다. $X$를 reduced라 해도 된다. $U=\coprod_lV_l^\circ$는 $X$의 open subset이고 $Z=X\setminus U$는 차원이 $n-1$ 이하인 closed subset이므로, 귀납적 가정에 의하여 $i>2n-2$이면 $H_i^{BM}(Z)=0$이다. ($n=0$이면 $Z=\emptyset$이다.) 따라서 long exact sequence로부터 $i\geq2n$일 때 $H_i^{BM}(X)\cong H_i^{BM}(U)$를 얻는다. Irreducible smooth variety는 connected이므로 $V_l^\circ$는 connected이고 실수 차원이 $2n$인 oriented manifold이다. 그러므로 $i>2n$이면 우변은 $0$이고, $i=2n$이면 우변은 $[V_l^\circ]$들을 basis로 갖는다. 
:::

특히 $H_{2n}^{BM}(X)$의 원소는 각각의 $n$차원 component의 한 smooth point의 작은 근방으로의 restriction에 의해 결정된다. 앞으로 두 class를 비교할 때 이 사실을 반복하여 사용한다. 

::: 정의 2
$k$차원 variety $V$에 대하여, $V$의 smooth locus로의 restriction이 fundamental class인 유일한 원소를 $[V]\in H_{2k}^{BM}(V)$로 적는다. Scheme $X$의 $k$-cycle $\alpha=\sum_Vn_V[V]$에 대하여, $V\hookrightarrow X$를 따른 $[V]\in H_{2k}^{BM}(V)$의 pushforward를 $\cl[V]$라 하고 

$$\cl(\alpha)=\sum_Vn_V\cl[V]\in H_{2k}^{BM}(X)$$

를 $\alpha$의 *cycle class*라 부른다. 
:::

만일 닫힌집합 $Z\subseteq X$가 $\alpha$의 support를 포함하면 $\cl(\alpha)$는 $H_{2k}^{BM}(Z)$의 원소로도 정의되고, $X$로의 pushforward는 위의 class이다. 이를 구별해야 할 때에는 class가 속하는 group을 적기로 한다. 

::: 명제 3
$\cl:Z_k(X)\rightarrow H_{2k}^{BM}(X)$는 proper pushforward, open subset으로의 restriction, exterior product와 교환한다. 
:::
::: 증명
Open subset으로의 restriction과의 교환은 정의로부터 분명하다. Exterior product에 대해서는, $V\times W$의 open subset인 두 smooth locus의 곱에서 $[V]\times[W]$와 $[V\times W]$를 비교하면 된다. 

Proper morphism을 따른 pushforward에 대해서는 $k$차원 variety $V$와 전사 proper morphism $\varphi:V\rightarrow W$에 대하여 $H_{2k}^{BM}(W)$에서 $\varphi_\ast[V]=\cl(\varphi_\ast[V])$임을 보이면 충분하다. $\dim W<k$이면 [보조정리 1](#lem1){: data-lid="t601d" }에 의하여 양변이 모두 $0$이다. $\dim W=k$라 하고 $d=[K(V):K(W)]$라 하자. 표수가 $0$이므로 $W$의 smooth locus의 공집합이 아닌 open subset $W^\circ$가 존재하여, $V^\circ=\varphi^{-1}(W^\circ)$는 smooth이고 $V^\circ\rightarrow W^\circ$는 degree $d$의 finite étale morphism이다. 따라서 $W^\circ$의 작은 공 $B$의 preimage는 $B$로 biholomorphic하게 옮겨지는 $d$개의 open subset들의 분리합집합이고, $\varphi_\ast[V]$의 $B$로의 restriction은 $d[B]$이다. $\varphi_\ast[V]$는 $[W]$의 정수배이므로 $\varphi_\ast[V]=d[W]$이다. 
:::

## Family의 class

$\cl$이 Chow group 위에서 정의된다는 것을 보이려면 rationally equivalent한 cycle들의 class가 같아야 한다. Rational equivalence는 $\mathbb{P}^1$로 parametrize된 family의 두 fiber를 비교하는 것이므로 ([§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="t9qy2" }), curve로 parametrize된 family의 fiber의 class를 family 전체의 class로부터 얻으면 된다. 

Smooth curve $T$와 점 $t\in T$에 대하여, $u_t\cap[T]=[t]$를 만족하는 유일한 원소를 $u_t\in H^2(T,T\setminus t)$라 하자. $z$가 $t$를 중심으로 하는 local coordinate이면, $u_t$는 $t$의 작은 근방에서 $z$를 따른 $u_0\in H^2(\mathbb{C},\mathbb{C}\setminus0)$의 pullback이다. 

::: 보조정리 4
$(k+1)$차원 variety $V$와 smooth curve $T$로의 dominant morphism $f:V\rightarrow T$를 생각하고, $t\in T$ 위의 scheme-theoretic fiber를 $V_t$라 하자. 그럼 $H_{2k}^{BM}(V_t)$에서 

$$f^\ast u_t\cap[V]=\cl([V_t])$$

이다. 
:::
::: 증명
$V_t$는 공집합이거나 $V$의 effective Cartier divisor이므로 pure dimension $k$이다. $\nu:\widetilde{V}\rightarrow V$를 normalization이라 하고 $\widetilde{V}_t=\nu^{-1}(V_t)$라 하자. $\nu_\ast[\widetilde{V}]=[V]$이므로 [명제 3](#prop3){: data-lid="ys9cf" }과 cap product의 projection formula에 의하여 $\nu_\ast((f\circ\nu)^\ast u_t\cap[\widetilde{V}])=f^\ast u_t\cap[V]$이다. 한편 [§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="qzrd7" }에 의하여 $\nu_\ast[\widetilde{V}_t]=[V_t]$이다. 따라서 $V$가 normal이라 해도 된다. 

[보조정리 1](#lem1){: data-lid="ae6du" }에 의하여 $V_t$의 irreducible component $W$마다 $W$의 일반적인 점 $x$의 근방에서 양변을 비교하면 된다. $V$는 normal이므로 codimension $1$에서 smooth이고, 따라서 $V$와 $W$가 $x$에서 smooth이고 $x$는 $V_t$의 다른 component에 속하지 않는다고 하자. $W$의 $x$에서의 local equation을 $g$라 하면 $g$는 $x$를 중심으로 하는 $V$의 local coordinate의 일부이다. $t$에서의 $T$의 local coordinate $z$에 대하여 $f^\ast z=eg^m$이고, 여기서 $e$는 unit이며 $m$은 $[V_t]$에서의 $[W]$의 계수이다. 

$x$의 작은 polydisc 근방 $B$에서 $e=\exp(\ell)$로 적으면, $s\mapsto\exp(s\ell)g^m$은 pair의 map $(B,B\setminus W)\rightarrow(\mathbb{C},\mathbb{C}\setminus0)$들 사이의 homotopy이다. 또 $z\mapsto z^m$을 따른 $u_0$의 pullback은 $mu_0$이므로 

$$f^\ast u_t\vert_B=(g^m)^\ast u_0=mg^\ast u_0$$

이다. $B=\{(g,y)\}$에서 $g^\ast u_0\cap[B]=[W\cap B]$이므로 좌변의 $B$로의 restriction은 $m[W\cap B]$이고, 이는 우변의 restriction과 같다. 
:::

Scheme $X$와 smooth curve $T$, 그리고 $T$로의 projection이 dominant인 subvariety $V\subseteq X\times T$에 대하여, $t\in T$ 위의 fiber를 $X$의 closed subscheme으로 본 것을 $V(t)$로 적자. 

::: 정리 5
Scheme $X$와 connected smooth curve $T$, $T$로의 projection이 dominant인 $(k+1)$차원 subvariety $V\subseteq X\times T$에 대하여, $\cl([V(t)])\in H_{2k}^{BM}(X)$는 $t\in T$의 선택에 의존하지 않는다. 따라서 $\cl$은 homomorphism

$$\cl:A_k(X)\rightarrow H_{2k}^{BM}(X)$$

를 정의하고, 이는 proper pushforward, open subset으로의 restriction, exterior product와 교환한다. 
:::
::: 증명
$T$를 smooth projective curve $\overline{T}$의 open subset으로 보고 $V$를 $X\times\overline{T}$에서의 closure로 바꾸어도 $t\in T$ 위의 fiber는 변하지 않으므로, $T$가 projective라 해도 된다. 그럼 $V$에서 $X$로의 projection $p$는 proper이고, 이를 $V_t$로 제한한 것은 $V_t\cong V(t)\hookrightarrow X$이다. $T$로의 projection을 $f$라 하고 $u_t$의 $H^2(T)$에서의 image를 $\overline{u}_t$라 하면 [보조정리 4](#lem4){: data-lid="8wlgm" }에 의하여 

$$\cl([V(t)])=p_\ast(f^\ast\overline{u}_t\cap[V])$$

이다. $\overline{u}_t\cap[T]=[t]\in H_0(T)$는 $T$가 connected이므로 $t$에 의존하지 않고, $H^2(T)\cong H_0(T)$이므로 $\overline{u}_t$도 그러하다. 

$T=\mathbb{P}^1$인 경우와 [§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="b2hmy" }에 의하여, rationally equivalent to $0$인 cycle의 class는 $0$이다. 나머지 주장은 [명제 3](#prop3){: data-lid="ac2ei" }이다. 
:::

첫째 주장은 $T$가 $\mathbb{P}^1$이 아니어도 성립한다. 즉 $\cl$은 rational equivalence보다 약한 관계에 의해서도 변하지 않는다. 가령 connected smooth projective curve $C$에서는 두 점의 class가 항상 같으므로 $\cl:A_0(C)\rightarrow H_0(C)=\mathbb{Z}$는 degree이고, 그 kernel은 degree $0$인 divisor class들의 group이다. 

## Chern class와의 호환성

Complex vector bundle $\mathcal{E}$의 위상적 Chern class를 $c_i^{\mathrm{top}}(\mathcal{E})\in H^{2i}(X)$로 적자. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="wwep8" }) Line bundle $\mathcal{L}$의 total space를 $L$이라 하고 Thom class를 $u_L\in H^2(L,L\setminus0)$이라 하면, $c_1^{\mathrm{top}}(\mathcal{L})$은 Euler class이므로 임의의 continuous section $s:X\rightarrow L$에 대하여 $s^\ast u_L$의 $H^2(X)$에서의 image이다. 

::: 명제 6
Scheme $X$ 위의 vector bundle $\mathcal{E}$와 $\alpha\in A_k(X)$에 대하여 

$$\cl(c_i(\mathcal{E})\cap\alpha)=c_i^{\mathrm{top}}(\mathcal{E})\cap\cl(\alpha)$$

이다. 
:::
::: 증명
먼저 $\mathcal{E}=\mathcal{L}$이 line bundle이고 $i=1$이라 하자. 양변은 모두 projection formula를 만족하고 $\cl$은 pushforward와 교환하므로 $X=V$가 $k$차원 variety이고 $\alpha=[V]$라 해도 된다. $\mathcal{L}=\mathcal{O}_V(D)$인 Cartier divisor $D$를 잡자. [§Divisor와의 교차, ⁋정리 5](/ko/math/intersection_theory/intersecting_with_divisors#thm5){: data-lid="0bryx" }의 증명에서 우리는 birational인 전사 proper morphism $\pi:\widetilde{V}\rightarrow V$가 존재하여 $\pi^\ast D$가 두 effective Cartier divisor의 차가 된다는 것을 보였다. $\pi_\ast[\widetilde{V}]=[V]$이고 양변은 $\mathcal{L}$에 대하여 additive이므로 다시 projection formula에 의하여 $D$가 effective라 해도 된다. 

$D$가 정의하는 $\mathcal{L}$의 section을 $s$라 하면 $s^\ast u_L\in H^2(V,V\setminus D)$이고, $H_{2k-2}^{BM}(D)$에서 $s^\ast u_L\cap[V]=\cl([D])$임을 보이면 된다. $D$의 component의 일반적인 점의 근방인 affine open subset $U$에서 $\mathcal{L}$을 trivialize하면 $s$는 $D$의 local equation $g:U\rightarrow\mathbb{A}^1$로 주어지고 $s^\ast u_L\vert_U=g^\ast u_0$이다. $g$는 $0$이 아니고 unit도 아니므로 dominant이고, $U$ 위에서의 등식은 $g$에 [보조정리 4](#lem4){: data-lid="z4fyv" }를 적용한 것이다. [보조정리 1](#lem1){: data-lid="yzgdx" }에 의하여 이로부터 원하는 등식을 얻는다. 

일반적인 경우 [§Segre class와 Chern class, ⁋명제 8](/ko/math/intersection_theory/chern_classes#prop8){: data-lid="az2dz" }의 $\psi:X'\rightarrow X$와 $\rho$를 생각하자. $\psi$는 projective bundle $\pi$들의 합성이고, $\rho$는 $\beta\mapsto\pi_\ast(c_1(\mathcal{O}(1))^{e-1}\cap\beta)$ 꼴의 homomorphism들의 합성이다. 같은 식에서 $c_1$을 $c_1^{\mathrm{top}}$으로 바꾼 것을 $\rho^{\mathrm{top}}$이라 하면, line bundle의 경우에 의하여 $\cl\circ\rho=\rho^{\mathrm{top}}\circ\cl$이고, projection formula에 의하여 $u\in H^{2i}(X)$에 대하여 $\rho^{\mathrm{top}}(\psi^\ast u\cap b)=u\cap\rho^{\mathrm{top}}(b)$이다. $\psi^\ast\mathcal{E}$의 filtration의 quotient인 line bundle들을 $\mathcal{L}_1,\ldots,\mathcal{L}_e$라 하면 $c_i(\psi^\ast\mathcal{E})$와 $c_i^{\mathrm{top}}(\psi^\ast\mathcal{E})$는 각각 이들의 $c_1$과 $c_1^{\mathrm{top}}$의 $i$번째 elementary symmetric polynomial이므로, 다시 line bundle의 경우에 의하여 

$$\begin{aligned}\cl(c_i(\mathcal{E})\cap\alpha)&=\cl\bigl(\rho(c_i(\psi^\ast\mathcal{E})\cap\psi^\ast\alpha)\bigr)=\rho^{\mathrm{top}}\bigl(c_i^{\mathrm{top}}(\psi^\ast\mathcal{E})\cap\cl(\psi^\ast\alpha)\bigr)\\&=c_i^{\mathrm{top}}(\mathcal{E})\cap\cl(\rho(\psi^\ast\alpha))=c_i^{\mathrm{top}}(\mathcal{E})\cap\cl(\alpha)\end{aligned}$$

이다. 
:::

## Gysin homomorphism과의 호환성

$M$이 complex manifold이고 $N\subseteq M$이 codimension $d$의 closed complex submanifold일 때, $u_{N,M}\cap[M]=[N]$을 만족하는 유일한 원소를 $u_{N,M}\in H^{2d}(M,M\setminus N)$이라 하자. 앞의 $u_t$는 $u_{t,T}$이다. Local coordinate를 잡아 $M=\mathbb{C}^d\times\mathbb{C}^{n-d}$, $N=0\times\mathbb{C}^{n-d}$로 적으면 $u_{N,M}$은 $u_{0,\mathbb{C}^d}$의 pullback이다. $H^{2d}(M,M\setminus N)\cong H_{2n-2d}^{BM}(N)$의 원소는 $N$의 각각의 component의 한 점의 근방으로의 restriction에 의해 결정되므로, $N$과 transverse하게 만나는 closed complex submanifold $M'\subseteq M$에 대하여 $u_{N,M}$의 $M'$으로의 restriction은 $u_{N\cap M',M'}$이다. 또 $M$이 $N$ 위의 vector bundle이고 $N$이 zero section이면 $u_{N,M}$은 Thom class이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="9abcb" })

::: 보조정리 7
Scheme $Z$ 위의 rank $d$ vector bundle $p:E\rightarrow Z$의 Thom class를 $u_E\in H^{2d}(E,E\setminus Z)$라 하자. 그럼 $\beta\in A_k(E)$에 대하여 $H_{2k-2d}^{BM}(Z)$에서 $\cl(0_E^!\beta)=u_E\cap\cl(\beta)$이다. 
:::
::: 증명
$p^\ast:A_{k-d}(Z)\rightarrow A_k(E)$는 전사이므로 ([§Flat pullback과 localization, ⁋정리 11](/ko/math/intersection_theory/flat_pullback#thm11){: data-lid="6scvg" }) $\beta=p^\ast[V]$라 해도 된다. 그럼 $0_E^!\beta=[V]$이고, $H_{2k-2d}^{BM}(V)$에서 $u_E\cap[p^{-1}(V)]=[V]$임을 보이면 된다. $V$의 smooth locus의 작은 공 $B$ 위에서 $E$를 trivialize하면 $u_E$는 $u_{0,\mathbb{C}^d}$의 pullback이므로 $u_E\cap([B]\times[\mathbb{C}^d])=[B]\times[0]$이다. 
:::

::: 정리 8
Smooth variety $Y$의 codimension $d$ smooth closed subvariety $i:X\rightarrow Y$와 morphism $\varphi:Y'\rightarrow Y$에 대하여 $X'=\varphi^{-1}(X)$라 하자. 임의의 $\alpha\in A_k(Y')$에 대하여 $H_{2k-2d}^{BM}(X')$에서 

$$\cl(i^!\alpha)=\varphi^\ast u_{X,Y}\cap\cl(\alpha)$$

이다. 
:::
::: 증명
양변은 proper pushforward와 교환하므로 ([§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="7g1sc" }) $Y'=V$가 $k$차원 variety이고 $\alpha=[V]$라 해도 된다. $Z=\varphi^{-1}(X)$라 하고, $X\hookrightarrow Y$와 $Z\hookrightarrow V$의 deformation space를 각각 $M$과 $M_V$, $\varphi$가 유도하는 morphism을 $F:M_V\rightarrow M$, $\mathbb{A}^1$로의 morphism을 $\rho:M\rightarrow\mathbb{A}^1$과 $\rho_V=\rho\circ F$라 하자. $M$은 smooth variety를 smooth subvariety $X\times0$을 따라 blowup한 것의 open subset이므로 smooth variety이고, $M_V$는 $(k+1)$차원 variety이다. $t\neq0$이면 두 fiber는 $M_t=Y$, $(M_V)_t=V$이고, $M_0=N=N_{X/Y}$, $(M_V)_0=C_{Z/V}$이다. ([§Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="w60uo" }) 

$X\times\mathbb{A}^1$은 $M$의 smooth closed subvariety이고 [§Refined Gysin homomorphism의 성질, ⁋보조정리 4](/ko/math/intersection_theory/refined_gysin_homomorphisms#lem4){: data-lid="qf5zx" }에 의하여 $F^{-1}(X\times\mathbb{A}^1)=Z\times\mathbb{A}^1$이다. $\widetilde{u}=u_{X\times\mathbb{A}^1,M}$이라 하고 다음의 class 

$$a=F^\ast\widetilde{u}\cap[M_V]\in H_{2k+2-2d}^{BM}(Z\times\mathbb{C})$$

를 생각하자. $t\in\mathbb{A}^1$에 대하여 $a_t=\pr_2^\ast u_t\cap a\in H_{2k-2d}^{BM}(Z)$라 하자. $a=b\times[\mathbb{C}]$인 $b\in H_{2k-2d}^{BM}(Z)$가 존재하고 $u_t\cap[\mathbb{C}]=[t]$이므로 $a_t=b$이다. 즉 $a_t$는 $t$에 의존하지 않는다. 한편 짝수 degree의 cohomology class들은 서로 교환하므로 [보조정리 4](#lem4){: data-lid="gzbc1" }에 의하여 

$$a_t=F^\ast\widetilde{u}\cap(\rho_V^\ast u_t\cap[M_V])=F_t^\ast(\widetilde{u}\vert_{M_t})\cap\cl([(M_V)_t])$$

이다. 여기서 $F_t:(M_V)_t\rightarrow M_t$는 $F$의 restriction이다. $\rho$의 $X\times\mathbb{A}^1$로의 restriction은 projection이므로 $X\times\mathbb{A}^1$과 $M_t$는 transverse하게 만나고, 따라서 $\widetilde{u}\vert_{M_t}=u_{X,M_t}$이다. 

$t=1$이면 $a_1=\varphi^\ast u_{X,Y}\cap[V]$이다. $t=0$일 때, $g:Z\rightarrow X$를 $\varphi$의 restriction이라 하면 $F_0$는 closed embedding $\kappa:C_{Z/V}\rightarrow g^\ast N$과 projection $g^\ast N\rightarrow N$의 합성이고, $u_{X,N}$은 $N$의 Thom class이므로 그 $g^\ast N$으로의 pullback은 $g^\ast N$의 Thom class이다. 따라서 [보조정리 7](#lem7){: data-lid="oqied" }에 의하여 

$$a_0=u_{g^\ast N}\cap\cl(\kappa_\ast[C_{Z/V}])=\cl(0_{g^\ast N}^![C_{Z/V}])=\cl(i^![V])$$

이다. ([§Regular embedding의 intersection product, ⁋정의 1](/ko/math/intersection_theory/intersection_products#def1){: data-lid="oa4gg" })
:::

즉 $i^!$은 homology에서 $X$의 class와 cap product를 취하는 것이다. 이 식의 우변에는 normal cone이 나타나지 않으며, $X'$의 차원이 예상보다 클 때에도 $\varphi^\ast u_{X,Y}\cap$은 $X'$에 support를 갖는 올바른 차원의 class를 준다. 

$X$가 $n$차원 smooth variety이면 $u\mapsto u\cap[X]$는 isomorphism $H^{2k}(X)\cong H_{2n-2k}^{BM}(X)$이므로 cycle class map을 $\cl:A^k(X)\rightarrow H^{2k}(X)$로 볼 수 있다. 이 때 $\cl(\alpha)\cap[X]$가 [정의 2](#def2){: data-lid="abcuk" }의 class이다. $\alpha,\beta\in A^\ast(X)$의 곱은 diagonal $\Delta_X:X\rightarrow X\times X$에 대하여 $\alpha\cdot\beta=\Delta_X^!(\alpha\times\beta)$이다. ([§Blowup의 Chow ring, ⁋정의 1](/ko/math/intersection_theory/chow_rings_of_blowups#def1){: data-lid="61k2b" })

::: 따름정리 9
Smooth variety $X,Y$에 대하여 다음이 성립한다. 

1. $\alpha\in A^k(X)$, $\beta\in A^l(X)$에 대하여 $\cl(\alpha\cdot\beta)=\cl(\alpha)\cup\cl(\beta)$이다. 
2. Morphism $\varphi:X\rightarrow Y$와 $\beta\in A^l(Y)$에 대하여 $\cl(\varphi^!\beta)=\varphi^\ast\cl(\beta)$이다. 
3. $X$가 $n$차원 proper variety이면 $\alpha\in A^k(X)$, $\beta\in A^{n-k}(X)$에 대하여 $\deg(\alpha\cdot\beta)=\int_X\cl(\alpha)\cup\cl(\beta)$이다. 
:::
::: 증명
$a=\cl(\alpha)$, $b=\cl(\beta)$라 하자. 

1. $\cl$은 exterior product와 교환하므로 $\alpha\times\beta$의 homology class는 $(a\times b)\cap[X\times X]$이다. $u=u_{\Delta_X,X\times X}$라 하면 [정리 8](#thm8){: data-lid="wjvqo" }에 의하여 $\alpha\cdot\beta$의 homology class는 

    $$u\cap\bigl((a\times b)\cap[X\times X]\bigr)=\Delta_X^\ast(a\times b)\cap\bigl(u\cap[X\times X]\bigr)=(a\cup b)\cap[X]$$

    이다. 
2. $\gamma:X\rightarrow X\times Y$를 $\varphi$의 graph라 하면 $\varphi=\pr_2\circ\gamma$이고 $\varphi^!\beta=\gamma^!([X]\times\beta)$이다. ([§Local complete intersection morphism, ⁋정의 4](/ko/math/intersection_theory/local_complete_intersection_morphisms#def4){: data-lid="cfsxf" }) 첫째 결과의 증명에서와 같이 그 homology class는 $\gamma^\ast(1\times b)\cap[X]=\varphi^\ast b\cap[X]$이다. 
3. 한 점으로의 pushforward와 $\cl$이 교환하므로 첫째 결과로부터 얻는다. 
:::

첫째와 둘째 결과에 의하여 $\cl$은 smooth variety의 Chow ring에서 cohomology ring으로의 ring homomorphism이고, morphism을 따른 pullback과 교환한다. 

## Cycle class의 Hodge type

$X$가 smooth projective variety일 때 $H^{2k}(X,\mathbb{C})$는 Hodge decomposition을 갖는다. ([\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="2khry" }) Complex submanifold 위에서 $0$이 아닌 최고차 형식의 type은 하나뿐이므로 cycle class에는 다음의 제한이 생긴다. 여기에서는 임의의 variety $V$에 대하여 smooth variety $\widetilde{V}$와 birational인 projective morphism $\widetilde{V}\rightarrow V$가 존재한다는 Hironaka의 정리를 사용한다. 

::: 명제 10
Smooth projective variety $X$와 $\alpha\in A^k(X)$에 대하여 $\cl(\alpha)$의 $H^{2k}(X,\mathbb{C})$에서의 image는 $H^{k,k}(X)$에 속한다. 
:::
::: 증명
$n=\dim X$라 하고 $\alpha=[V]$라 하자. Birational morphism $\widetilde{V}\rightarrow V$와 $V\hookrightarrow X$의 합성을 $\tau$라 하면 $\cl[V]=\tau_\ast[\widetilde{V}]$이므로, $X$ 위의 임의의 닫힌 $(2n-2k)$-형식 $\eta$에 대하여 

$$\int_X\cl(\alpha)\cup[\eta]=\int_{\widetilde{V}}\tau^\ast\eta$$

이다. $\widetilde{V}$는 $(n-k)$차원 complex manifold이므로 $\eta$가 $(n-k,n-k)$가 아닌 type을 가지면 우변은 $0$이다. $H^{p,q}(X)$와 $H^{p',q'}(X)$의 cup product의 적분은 $(p',q')=(n-p,n-q)$일 때를 제외하고 $0$이고, 이 경우에는 Poincaré duality에 의하여 nondegenerate이다. 따라서 $\cl(\alpha)$의 $(k,k)$가 아닌 성분은 모두 $0$이다. 
:::

$H^{2k}(X,\mathbb{Q})\cap H^{k,k}(X)$가 algebraic cycle들의 class로 생성된다는 것이 Hodge conjecture의 내용이다. $k=1$일 때 이는 정수 계수에서도 성립한다. 

::: 예시 11
두 elliptic curve $E_1,E_2$에 대하여 $X=E_1\times E_2$라 하자. $X$는 실수 차원 $4$의 torus이므로 $H^2(X)$의 rank는 $6$이고, $X$의 cotangent bundle은 rank $2$ trivial bundle이므로 $h^{2,0}=h^{0,2}=1$, $h^{1,1}=4$이다. [명제 10](#prop10){: data-lid="5haxp" }에 의하여 $\cl:A^1(X)\rightarrow H^2(X)$의 image의 $\mathbb{C}$-span은 $H^{1,1}(X)$에 포함되므로 image의 rank는 $4$ 이하이고, $\cl$은 $\mathbb{Q}$를 tensor하여도 전사가 아니다. 

$\cl$은 단사도 아니다. $E_1$의 서로 다른 두 점 $p,q$에 대하여 $\alpha=[p\times E_2]-[q\times E_2]$라 하면, 이는 $E_1$로 parametrize된 family의 두 fiber의 차이므로 [정리 5](#thm5){: data-lid="2nw2c" }에 의하여 $\cl(\alpha)=0$이다. 그러나 $i:E_1\times0\rightarrow X$에 대하여 $i^!\alpha=[p]-[q]$이고, genus $1$인 curve의 서로 다른 두 점은 linearly equivalent하지 않으므로 이는 $A_0(E_1)$에서 $0$이 아니다. 따라서 $\alpha\neq0$이다. 
:::

## Cellular variety

[예시 11](#ex11){: data-lid="2t7zb" }과 달리, affine space들로 분할되는 scheme에서는 algebraic cycle이 homology 전체를 결정한다. 

::: 정리 12
Scheme $X$가 closed subset들의 sequence $\emptyset=X_{-1}\subseteq X_0\subseteq\cdots\subseteq X_m=X$를 갖고, 각각의 $X_i\setminus X_{i-1}$이 $\mathbb{A}^{n_{ij}}$와 isomorphic한 유한 개의 열린집합 $U_{ij}$의 분리합집합이라 하자. 그럼 모든 $k$에 대하여 $H_{2k+1}^{BM}(X)=0$이고 

$$\cl:A_k(X)\rightarrow H_{2k}^{BM}(X)$$

는 isomorphism이다. 또 $n_{ij}=k$인 $[\overline{U}_{ij}]$들은 $A_k(X)$의 basis이다. 
:::
::: 증명
$n_{ij}=k$인 $\cl[\overline{U}_{ij}]$들이 $H_{2k}^{BM}(X)$의 basis이고 $H_{2k+1}^{BM}(X)=0$임을 $m$에 대한 귀납법으로 보이자. $X'=X_{m-1}$, $U=X\setminus X'$이라 하자. $U$는 $\mathbb{C}^{n_{mj}}$들의 분리합집합이므로 $H_{2k}^{BM}(U)$는 $n_{mj}=k$인 $[U_{mj}]$들을 basis로 갖고 $H_{2k+1}^{BM}(U)=0$이다. 귀납적 가정에 의하여 $H_{2k-1}^{BM}(X')=H_{2k+1}^{BM}(X')=0$이므로 long exact sequence로부터 $H_{2k+1}^{BM}(X)=0$과 exact sequence 

$$0\rightarrow H_{2k}^{BM}(X')\rightarrow H_{2k}^{BM}(X)\rightarrow H_{2k}^{BM}(U)\rightarrow0$$

을 얻는다. $\cl[\overline{U}_{mj}]$의 $U$로의 restriction은 $[U_{mj}]$이므로 주장이 성립한다. 

[§Flat pullback과 localization, ⁋따름정리 12](/ko/math/intersection_theory/flat_pullback#cor12){: data-lid="x4j0l" }에 의하여 $A_k(X)$는 $n_{ij}=k$인 $[\overline{U}_{ij}]$들로 생성된다. $\cl$은 이 generator들을 $H_{2k}^{BM}(X)$의 basis로 옮기므로 이들은 일차독립이고 $\cl$은 isomorphism이다. 
:::

이러한 $X$가 smooth projective variety이면 [따름정리 9](#cor9){: data-lid="yupan" }에 의하여 $\cl:A^\ast(X)\rightarrow H^{2\ast}(X)$는 ring isomorphism이다. $\mathbb{P}^n$과 Grassmannian이 이러한 variety이고, 후자의 분할은 Schubert cell들이 준다. ([\[대수다양체\] §그라스만 다양체, ⁋명제 14](/ko/math/algebraic_varieties/grassmannians#prop14){: data-lid="gixiy" }) 따라서 이들의 cohomology ring은 algebraic cycle들의 교차만으로 계산할 수 있다. 또 이들에서는 rational equivalence와 위상적인 관계가 구별되지 않는다. 일반적인 smooth projective variety에서는 $\cl$의 kernel이 클 수 있으며, 다음 글에서는 rational equivalence와 이 kernel 사이에 놓이는 관계들을 살펴본다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Voi]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry I*, Cambridge University Press, 2002.
