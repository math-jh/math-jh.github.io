---
title: "Segre class와 Chern class"
description: "Projective bundle 위의 line bundle의 first Chern class를 이용하여 vector bundle의 Segre class를 정의하고, 그 inverse로 Chern class를 정의한다. Splitting principle을 증명하여 Chern class의 vanishing과 Whitney formula를 얻고, section의 zero scheme과 top Chern class의 관계를 살펴본다."
excerpt: "Segre class, Chern class, splitting principle, Whitney formula, zero scheme"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/chern_classes
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 4

published: false
---

앞선 글에서 우리는 line bundle $\mathcal{L}$의 first Chern class를 homomorphism $c_1(\mathcal{L})\cap-:A_k(X)\rightarrow A_{k-1}(X)$로 정의하였다. ([§Divisor와의 교차, ⁋정의 8](/ko/math/intersection_theory/intersecting_with_divisors#def8){: data-lid="lmekn" }) 이번 글에서는 이를 임의의 rank의 vector bundle로 확장한다. 방법은 vector bundle $\mathcal{E}$의 projective bundle $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$ 위에 있는 tautological line bundle을 이용하는 것이다. $X$의 cycle을 $\mathbb{P}(\mathcal{E})$로 pullback하고, 이 line bundle의 first Chern class를 여러 번 적용한 뒤 다시 $X$로 pushforward하면 $\mathcal{E}$에만 의존하는 homomorphism을 얻는다. 이렇게 정의되는 것은 Chern class가 아니라 그 inverse인 Segre class이고, Chern class는 이로부터 정의한다. 

복소수체 위의 variety의 Chern class는 cohomology의 원소로 이미 살펴보았으나 ([\[대수다양체\] §천 특성류](/ko/math/algebraic_varieties/chern_classes){: data-lid="s0l4b" }) 여기에서는 $X$가 singular이거나 reduced가 아닌 경우도 다루므로, Chern class는 어떤 ring의 원소가 아니라 $A_\ast(X)$에 작용하는 homomorphism으로 정의된다. 

## Segre class

Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$는 rank $e$의 locally free sheaf를 뜻하고, 그 total space는 $E=\rSpec_X\Sym(\mathcal{E}^\vee)$이다. ([\[스킴\] §준연접층, ⁋정의 21](/ko/math/scheme_theory/quasicoherent_sheaves#def21){: data-lid="2wvdg" }) Rank는 언제나 $X$ 전체에서 일정한 것으로 한다. $e\geq1$일 때 $\mathcal{E}$의 *projective bundle*은 

$$\pi:\mathbb{P}(\mathcal{E})=\rProj_X\Sym(\mathcal{E}^\vee)\rightarrow X$$

이다. ([\[스킴\] §준연접층, ⁋정의 23](/ko/math/scheme_theory/quasicoherent_sheaves#def23){: data-lid="jto4l" }) $\mathcal{E}$가 trivial인 open subset $U\subseteq X$ 위에서 이는 $U\times\mathbb{P}^{e-1}$이므로 $\pi$는 proper이고 relative dimension $e-1$의 flat morphism이다. 또 surjection $\pi^\ast\mathcal{E}^\vee\rightarrow\mathcal{O}(1)$의 dual을 취하면 $\pi^\ast\mathcal{E}$의 rank $1$ subbundle $\mathcal{O}(-1)$을 얻는다. 즉 $\mathbb{P}(\mathcal{E})$의 점은 $\mathcal{E}$의 fiber 안의 직선이고, *tautological line bundle* $\mathcal{O}(-1)$의 이 점에서의 fiber는 그 직선 자신이다. 

이 구성은 base change와 잘 맞는다. 즉 morphism $\varphi:X'\rightarrow X$에 대하여 $\mathbb{P}(\varphi^\ast\mathcal{E})=\mathbb{P}(\mathcal{E})\times_XX'$이고 ([\[스킴\] §준연접층, ⁋명제 24](/ko/math/scheme_theory/quasicoherent_sheaves#prop24){: data-lid="to9bd" }), $\mathbb{P}(\mathcal{E})$ 위의 $\mathcal{O}(1)$의 pullback은 $\mathbb{P}(\varphi^\ast\mathcal{E})$ 위의 $\mathcal{O}(1)$이다. 또 $e=1$이면 $\pi$는 isomorphism이고, 이를 통해 $\mathbb{P}(\mathcal{E})$를 $X$와 identify하면 $\mathcal{O}(-1)=\mathcal{E}$이다. 

::: 정의 1
Scheme $X$ 위의 rank $e\geq1$ vector bundle $\mathcal{E}$와 정수 $i$에 대하여, homomorphism $s_i(\mathcal{E})\cap-:A_k(X)\rightarrow A_{k-i}(X)$를 다음의 식 

$$s_i(\mathcal{E})\cap\alpha=\pi_\ast\bigl(c_1(\mathcal{O}(1))^{e-1+i}\cap\pi^\ast\alpha\bigr)$$

으로 정의하고 $s_i(\mathcal{E})$를 $\mathcal{E}$의 $i$번째 *Segre class*라 부른다. $i<-(e-1)$이면 $s_i(\mathcal{E})=0$으로 둔다. 
:::

$\pi^\ast\alpha\in A_{k+e-1}(\mathbb{P}(\mathcal{E}))$이므로 우변은 실제로 $A_{k-i}(X)$의 원소이다. 문헌에 따라서는 $\mathbb{P}(\mathcal{E})$ 대신 $\mathcal{E}$의 rank $1$ quotient들의 공간 $\mathbb{P}(\mathcal{E}^\vee)$와 그 위의 $\mathcal{O}(1)$을 사용하기도 하는데, 이렇게 정의한 $i$번째 Segre class는 $s_i(\mathcal{E}^\vee)=(-1)^is_i(\mathcal{E})$이다. 

::: 명제 2
Scheme $X$ 위의 vector bundle $\mathcal{E},\mathcal{F}$와 $\alpha\in A_k(X)$에 대하여 다음이 성립한다. 

1. $i<0$이면 $s_i(\mathcal{E})\cap\alpha=0$이고, $s_0(\mathcal{E})\cap\alpha=\alpha$이다. 
2. 임의의 $i,j$에 대하여 $s_i(\mathcal{E})\cap(s_j(\mathcal{F})\cap\alpha)=s_j(\mathcal{F})\cap(s_i(\mathcal{E})\cap\alpha)$이다. 
3. Proper morphism $\varphi:X'\rightarrow X$와 $\beta\in A_k(X')$에 대하여 $\varphi_\ast(s_i(\varphi^\ast\mathcal{E})\cap\beta)=s_i(\mathcal{E})\cap\varphi_\ast\beta$이다. 
4. Relative dimension $n$의 flat morphism $\varphi:X'\rightarrow X$에 대하여 $\varphi^\ast(s_i(\mathcal{E})\cap\alpha)=s_i(\varphi^\ast\mathcal{E})\cap\varphi^\ast\alpha$이다. 
5. Line bundle $\mathcal{L}$에 대하여 $s_i(\mathcal{L})\cap\alpha=(-1)^ic_1(\mathcal{L})^i\cap\alpha$이다. 
:::
::: 증명
셋째와 넷째 결과를 먼저 보이자. $\varphi$의 base change를 $\varphi':\mathbb{P}(\varphi^\ast\mathcal{E})\rightarrow\mathbb{P}(\mathcal{E})$, $\pi$의 base change를 $\pi':\mathbb{P}(\varphi^\ast\mathcal{E})\rightarrow X'$이라 하고 $m=e-1+i$라 하자. $\varphi$가 proper이면 [§Divisor와의 교차, ⁋명제 9](/ko/math/intersection_theory/intersecting_with_divisors#prop9){: data-lid="nvox2" }와 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="8ldqp" }에 의하여 

$$\begin{aligned}\varphi_\ast\pi'_\ast\bigl(c_1(\mathcal{O}(1))^m\cap\pi'^\ast\beta\bigr)&=\pi_\ast\varphi'_\ast\bigl(c_1(\varphi'^\ast\mathcal{O}(1))^m\cap\pi'^\ast\beta\bigr)\\&=\pi_\ast\bigl(c_1(\mathcal{O}(1))^m\cap\varphi'_\ast\pi'^\ast\beta\bigr)=\pi_\ast\bigl(c_1(\mathcal{O}(1))^m\cap\pi^\ast\varphi_\ast\beta\bigr)\end{aligned}$$

이다. $\varphi$가 flat이면 같은 두 명제와 [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="5g9ni" }에 의하여 

$$\varphi^\ast\pi_\ast\bigl(c_1(\mathcal{O}(1))^m\cap\pi^\ast\alpha\bigr)=\pi'_\ast\varphi'^\ast\bigl(c_1(\mathcal{O}(1))^m\cap\pi^\ast\alpha\bigr)=\pi'_\ast\bigl(c_1(\varphi'^\ast\mathcal{O}(1))^m\cap\pi'^\ast\varphi^\ast\alpha\bigr)$$

이다. 

첫째 결과에서 $\alpha=[V]$라 해도 되고, 셋째 결과를 closed embedding $V\rightarrow X$에 적용하면 $X=V$가 $k$차원 variety이고 $\alpha=[X]$라 해도 된다. $i<0$이면 $A_{k-i}(X)=0$이므로 주장이 성립한다. $i=0$이라 하자. $A_k(X)=\mathbb{Z}[X]$이므로 어떤 정수 $a$에 대하여 $s_0(\mathcal{E})\cap[X]=a[X]$이고, 넷째 결과를 open embedding에 적용하면 $a$는 $X$를 공집합이 아닌 open subset으로 바꾸어 계산할 수 있다. 따라서 $\mathcal{E}$가 trivial이고 $\mathbb{P}(\mathcal{E})=X\times\mathbb{P}^{e-1}$이라 하자. $\mathbb{P}^{e-1}$의 linear subspace들 $L_0\subseteq L_1\subseteq\cdots\subseteq L_{e-1}=\mathbb{P}^{e-1}$을 고정하면, $X\times L_j$ 위에서 $X\times L_{j-1}$은 $\mathcal{O}(1)$의 section의 zero scheme이므로 $c_1(\mathcal{O}(1))\cap[X\times L_j]=[X\times L_{j-1}]$이다. 이를 반복하면 $c_1(\mathcal{O}(1))^{e-1}\cap[X\times\mathbb{P}^{e-1}]=[X\times L_0]$이고, 이를 $X$로 pushforward한 것은 $[X]$이므로 $a=1$이다. 

둘째 결과를 보이기 위해 $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$, $\rho:\mathbb{P}(\mathcal{F})\rightarrow X$와 $P=\mathbb{P}(\mathcal{E})\times_X\mathbb{P}(\mathcal{F})$의 projection $\pi':P\rightarrow\mathbb{P}(\mathcal{F})$, $\rho':P\rightarrow\mathbb{P}(\mathcal{E})$를 생각하자. $\mathcal{E}$와 $\mathcal{F}$의 rank를 각각 $e,f$라 하고, $\mathbb{P}(\mathcal{E})$와 $\mathbb{P}(\mathcal{F})$ 위의 $\mathcal{O}(1)$을 각각 $P$로 pullback한 것을 $\mathcal{M},\mathcal{N}$이라 하면, 위에서와 같은 계산에 의하여 

$$\begin{aligned}s_i(\mathcal{E})\cap(s_j(\mathcal{F})\cap\alpha)&=\pi_\ast\bigl(c_1(\mathcal{O}(1))^{e-1+i}\cap\pi^\ast\rho_\ast(c_1(\mathcal{O}(1))^{f-1+j}\cap\rho^\ast\alpha)\bigr)\\&=\pi_\ast\bigl(c_1(\mathcal{O}(1))^{e-1+i}\cap\rho'_\ast(c_1(\mathcal{N})^{f-1+j}\cap\pi'^\ast\rho^\ast\alpha)\bigr)\\&=(\pi\circ\rho')_\ast\bigl(c_1(\mathcal{M})^{e-1+i}\cap c_1(\mathcal{N})^{f-1+j}\cap(\pi\circ\rho')^\ast\alpha\bigr)\end{aligned}$$

이다. $\pi\circ\rho'=\rho\circ\pi'$이고 $c_1(\mathcal{M})$과 $c_1(\mathcal{N})$은 commute하므로 마지막 식은 $(\mathcal{E},i)$와 $(\mathcal{F},j)$를 바꾸어도 변하지 않는다. 

마지막으로 다섯째 결과에서는 $\pi$가 isomorphism이고 $\mathcal{O}(1)=\mathcal{L}^\vee$이므로 $s_i(\mathcal{L})\cap\alpha=c_1(\mathcal{L}^\vee)^i\cap\alpha$이고, 이는 $(-1)^ic_1(\mathcal{L})^i\cap\alpha$와 같다. 
:::

첫째 결과의 $s_0(\mathcal{E})\cap\alpha=\alpha$는 다음을 뜻한다. 

::: 따름정리 3
Rank $e\geq1$ vector bundle $\mathcal{E}$에 대하여 $\pi^\ast:A_k(X)\rightarrow A_{k+e-1}(\mathbb{P}(\mathcal{E}))$는 단사이고, $\beta\mapsto\pi_\ast(c_1(\mathcal{O}(1))^{e-1}\cap\beta)$가 그 left inverse이다. 
:::

## Chern class의 정의

[명제 2](#prop2){: data-lid="oky1z" }에 의하여 $s_i(\mathcal{E})$들은 서로 commute하고 $s_0(\mathcal{E})=\id$이며, $s_i(\mathcal{E})$는 차원을 $i$만큼 낮추므로 하나의 $\alpha$에 대하여 $s_i(\mathcal{E})\cap\alpha\neq0$인 $i$는 유한히 많다. 따라서 $s(\mathcal{E})=1+s_1(\mathcal{E})+s_2(\mathcal{E})+\cdots$는 $A_\ast(X)=\bigoplus_kA_k(X)$의 endomorphism이고 그 inverse를 생각할 수 있다. 

::: 정의 4
Vector bundle $\mathcal{E}$의 *Chern class* $c_i(\mathcal{E})\cap-:A_k(X)\rightarrow A_{k-i}(X)$를 $c_0(\mathcal{E})=1$과 다음의 식 

$$c_i(\mathcal{E})=-\sum_{j=1}^is_j(\mathcal{E})c_{i-j}(\mathcal{E}),\qquad i\geq1$$

으로 정의한다. 여기서 우변의 곱은 homomorphism들의 합성이다. 또 $c(\mathcal{E})=\sum_{i\geq0}c_i(\mathcal{E})$를 $\mathcal{E}$의 *total Chern class*라 부른다. 
:::

즉 $c(\mathcal{E})s(\mathcal{E})=1$이다. 가령 $c_1(\mathcal{E})=-s_1(\mathcal{E})$이고 $c_2(\mathcal{E})=s_1(\mathcal{E})^2-s_2(\mathcal{E})$이다. Rank $0$인 vector bundle에 대해서는 $c(0)=s(0)=1$로 둔다. 

$\mathcal{L}$이 line bundle이면 [명제 2](#prop2){: data-lid="n00a4" }의 다섯째 결과에 의하여 $s(\mathcal{L})=\sum_i(-c_1(\mathcal{L}))^i$이고, 따라서 $c(\mathcal{L})=1+c_1(\mathcal{L})$이다. 즉 $c_1(\mathcal{L})$이라는 기호는 앞선 글의 것과 같은 뜻을 갖는다. 

::: 명제 5
Scheme $X$ 위의 vector bundle $\mathcal{E},\mathcal{F}$와 $\alpha\in A_k(X)$에 대하여 다음이 성립한다. 

1. $c_i(\mathcal{E})\cap(c_j(\mathcal{F})\cap\alpha)=c_j(\mathcal{F})\cap(c_i(\mathcal{E})\cap\alpha)$이다. 
2. Proper morphism $\varphi:X'\rightarrow X$와 $\beta\in A_k(X')$에 대하여 $\varphi_\ast(c_i(\varphi^\ast\mathcal{E})\cap\beta)=c_i(\mathcal{E})\cap\varphi_\ast\beta$이다. 
3. Relative dimension $n$의 flat morphism $\varphi:X'\rightarrow X$에 대하여 $\varphi^\ast(c_i(\mathcal{E})\cap\alpha)=c_i(\varphi^\ast\mathcal{E})\cap\varphi^\ast\alpha$이다. 
:::
::: 증명
$c_i(\mathcal{E})$는 $s_1(\mathcal{E}),\ldots,s_i(\mathcal{E})$의 정수계수 polynomial이고 이 polynomial은 $\mathcal{E}$에 의존하지 않는다. 따라서 모든 주장은 [명제 2](#prop2){: data-lid="gdo2e" }의 둘째, 셋째, 넷째 결과로부터 얻어진다. 
:::

위의 정의로부터 분명하지 않은 것은 $i>\rank\mathcal{E}$일 때 $c_i(\mathcal{E})=0$이라는 것과, exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow0$에 대하여 $c(\mathcal{E})=c(\mathcal{E}')c(\mathcal{E}'')$이라는 것이다. $\mathcal{E}$가 line bundle들을 quotient로 갖는 filtration을 가질 때 이들을 먼저 증명하고, 일반적인 경우를 이로부터 얻는다. 

## Filtration을 갖는 vector bundle의 section

$\mathcal{E}$의 section $s$는 $\mathcal{O}_X\rightarrow\mathcal{E}$이고, 그 dual $\mathcal{E}^\vee\rightarrow\mathcal{O}_X$의 image는 ideal sheaf이다. 이 ideal sheaf가 정의하는 closed subscheme을 $s$의 *zero scheme*이라 부르고 $Z(s)$로 적는다. $\mathcal{E}$의 local trivialization에서 $s=(s_1,\ldots,s_e)$라 하면 $Z(s)$는 $s_1=\cdots=s_e=0$으로 정의된다. 따라서 임의의 morphism $\varphi:X'\rightarrow X$에 대하여 $Z(\varphi^\ast s)=\varphi^{-1}(Z(s))$이다. 

임의의 $x\in Z(s)$에 대하여 $s_1,\ldots,s_e$가 $\mathcal{O}_{X,x}$의 regular sequence일 때 $s$를 *regular section*이라 부르자. Local trivialization을 바꾸면 $s_1,\ldots,s_e$의 Koszul complex는 isomorphic한 complex로 바뀌고, Noetherian local ring의 maximal ideal의 원소들이 regular sequence인 것은 Koszul complex의 $H_1$이 $0$인 것과 동치이므로 ([\[가환대수학\] §코쥴 복합체, ⁋정리 9](/ko/math/commutative_algebra/koszul_complex#thm9){: data-lid="2fu3m" }) 이 조건은 local trivialization의 선택에도, $s_i$들의 순서에도 의존하지 않는다. 

::: 보조정리 6
Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$가 subbundle들의 filtration 

$$0=\mathcal{E}_0\subseteq\mathcal{E}_1\subseteq\cdots\subseteq\mathcal{E}_e=\mathcal{E}$$

을 갖고 각각의 $\mathcal{L}_l=\mathcal{E}_l/\mathcal{E}_{l-1}$이 line bundle이라 하자. $\mathcal{E}$의 section $s$의 zero scheme을 $i:Z\rightarrow X$라 하면, 다음을 만족하는 homomorphism $\Gamma:A_k(X)\rightarrow A_{k-e}(Z)$가 존재한다. 

1. 임의의 $\alpha\in A_k(X)$에 대하여 $i_\ast\Gamma(\alpha)=c_1(\mathcal{L}_1)\cdots c_1(\mathcal{L}_e)\cap\alpha$이다. 
2. $X$가 pure dimension $n$이고 $s$가 regular section이면 $Z$는 공집합이거나 pure dimension $n-e$이고, $\Gamma([X])=[Z]$이다. 

특히 $s$가 어디에서도 $0$이 되지 않으면 $c_1(\mathcal{L}_1)\cdots c_1(\mathcal{L}_e)\cap\alpha=0$이다. 
:::
::: 증명
$s$의 $\mathcal{E}/\mathcal{E}_l$에서의 image의 zero scheme을 $Z_l$이라 하면 

$$Z=Z_0\subseteq Z_1\subseteq\cdots\subseteq Z_e=X$$

이다. $Z_l$ 위에서 $s$는 $\mathcal{E}_l\vert_{Z_l}$의 section이고, 그 $\mathcal{L}_l\vert_{Z_l}$에서의 image를 $t_l$이라 하면 $Z(t_l)=Z_{l-1}$이다. 따라서 $D_l=(\mathcal{L}_l\vert_{Z_l},Z_{l-1},t_l)$은 $Z_l$ 위의 pseudo-divisor이고, [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="wwmkz" }에 의하여 homomorphism $A_m(Z_l)\rightarrow A_{m-1}(Z_{l-1})$; $\beta\mapsto D_l\cdot\beta$가 정의된다. 이제 

$$\Gamma(\alpha)=D_1\cdot(D_2\cdots(D_e\cdot\alpha)\cdots)$$

으로 정의하자. $D_l\cdot\beta$의 $A_{m-1}(Z_l)$에서의 image는 $c_1(\mathcal{L}_l\vert_{Z_l})\cap\beta$이므로, 이를 $X$로 pushforward하면 projection formula에 의하여 $\beta$의 pushforward에 $c_1(\mathcal{L}_l)$을 적용한 것이다. 이를 반복하면 첫째 결과를 얻는다. $s$가 어디에서도 $0$이 되지 않으면 $Z=\emptyset$이므로 마지막 주장은 첫째 결과의 특수한 경우이다. 

둘째 결과를 보이자. $W$를 $Z$의 irreducible component, $w$를 그 generic point라 하자. $w$의 근방에서 처음 $l$개가 $\mathcal{E}_l$의 basis가 되는 $\mathcal{E}$의 local basis $v_1,\ldots,v_e$를 잡고 $s=\sum_ls_lv_l$이라 하면 $Z_l$은 $s_{l+1}=\cdots=s_e=0$으로 정의된다. 가정에 의하여 $s_e,s_{e-1},\ldots,s_1$은 $A=\mathcal{O}_{X,w}$의 regular sequence이고, $A/(s_1,\ldots,s_e)=\mathcal{O}_{Z,w}$는 $0$차원이다. Non-zerodivisor로 나눌 때마다 차원은 $1$씩 줄어들므로 ([\[가환대수학\] §Depth, ⁋명제 9](/ko/math/commutative_algebra/depth#prop9){: data-lid="q3ehd" }) $\dim A=e$이고, $X$는 pure dimension $n$이므로 $\dim W=n-e$이다. 따라서 $Z$는 pure dimension $n-e$이고 $A_{n-e}(Z)=Z_{n-e}(Z)$이므로, 각각의 $W$에 대하여 $\Gamma([X])$와 $[Z]$에서의 $[W]$의 계수를 비교하면 된다. 

$D_l\cdot-$는 open subset으로의 restriction과 교환하므로 이 계수들은 $X$를 $w$의 열린 근방으로 바꾸어 계산할 수 있다. $\mathcal{O}_{Z_l}$에서 $s_l$을 곱하는 endomorphism의 kernel은 coherent이고 $w$에서의 stalk이 $0$이므로, $X$를 $w$의 충분히 작은 affine open neighborhood로 바꾸면 $v_1,\ldots,v_e$는 $X$ 전체에서 정의되고 모든 $l$에 대하여 $s_l$은 $\mathcal{O}_{Z_l}$에서 non-zerodivisor이다. 그럼 $Z_{l-1}$은 $Z_l$에서 $s_l$로 정의되는 effective Cartier divisor이고, $D_l$은 이 divisor가 정의하는 pseudo-divisor이다. 따라서 [§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="yjmr2" }와 [§Cycle과 rational equivalence, ⁋명제 9](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop9){: data-lid="5ye1e" }에 의하여, $Z_l$이 pure dimension $m$이면 $Z_{l-1}$은 pure dimension $m-1$이고 $D_l\cdot[Z_l]=[Z_{l-1}]$이다. $Z_e=X$에서 시작하여 이를 반복하면 $\Gamma([X])=[Z]$를 얻는다. 
:::

이 보조정리를 projective bundle 위에서 적용하면 filtration을 갖는 vector bundle의 Chern class가 결정된다. 

::: 정리 7
Rank $e$ vector bundle $\mathcal{E}$가 line bundle $\mathcal{L}_1,\ldots,\mathcal{L}_e$를 quotient로 갖는 subbundle들의 filtration을 갖는다면 

$$c(\mathcal{E})=\prod_{l=1}^e\bigl(1+c_1(\mathcal{L}_l)\bigr)$$

이다. 
:::
::: 증명
$e=0$이면 자명하므로 $e\geq1$이라 하고, $\zeta=c_1(\mathcal{O}(1))$이라 하자. $\mathbb{P}(\mathcal{E})$ 위에서 $\mathcal{O}(-1)$은 $\pi^\ast\mathcal{E}$의 subbundle이므로, 여기에 $\mathcal{O}(1)$을 tensor하면 $\pi^\ast\mathcal{E}\otimes\mathcal{O}(1)$의 어디에서도 $0$이 되지 않는 section을 얻는다. $\pi^\ast\mathcal{E}\otimes\mathcal{O}(1)$은 $\pi^\ast\mathcal{L}_l\otimes\mathcal{O}(1)$들을 quotient로 갖는 filtration을 가지므로, [보조정리 6](#lem6){: data-lid="xlv2m" }에 의하여 $\mathbb{P}(\mathcal{E})$ 위에서 

$$\prod_{l=1}^e\bigl(\zeta+c_1(\pi^\ast\mathcal{L}_l)\bigr)=0$$

이다. $c_1(\mathcal{L}_1),\ldots,c_1(\mathcal{L}_e)$의 $j$번째 elementary symmetric polynomial을 $\sigma_j$라 하자. $\alpha\in A_k(X)$와 $m\geq1$에 대하여 위의 식을 $\zeta^{m-1}\cap\pi^\ast\alpha$에 적용하고 $\pi_\ast$를 취하면 

$$0=\sum_{j=0}^e\pi_\ast\bigl(\zeta^{e-1+m-j}\cap\pi^\ast(\sigma_j\cap\alpha)\bigr)=\sum_{j=0}^es_{m-j}(\mathcal{E})\cap(\sigma_j\cap\alpha)$$

이다. [명제 2](#prop2){: data-lid="6oska" }에 의하여 $s_{m-j}(\mathcal{E})$는 $j>m$일 때 $0$이고 $j=m$일 때 $1$이므로, 이는 $s(\mathcal{E})(1+\sigma_1+\cdots+\sigma_e)$에서 차원을 $m$만큼 낮추는 부분이 $0$이라는 것이다. 모든 $m\geq1$에 대하여 이것이 성립하므로 $s(\mathcal{E})(1+\sigma_1+\cdots+\sigma_e)=1$이고, 따라서 $c(\mathcal{E})=1+\sigma_1+\cdots+\sigma_e$이다. 
:::

## Splitting principle

일반적인 vector bundle은 위와 같은 filtration을 갖지 않는다. 그러나 $\mathbb{P}(\mathcal{E})$ 위에서는 $\pi^\ast\mathcal{E}$가 적어도 하나의 line subbundle $\mathcal{O}(-1)$을 가지므로, 이를 반복하면 $X$를 다른 scheme으로 바꾸어 filtration을 얻을 수 있다. 

::: 명제 8 (Splitting principle)
Scheme $X$ 위의 vector bundle $\mathcal{E}_1,\ldots,\mathcal{E}_m$에 대하여, 다음을 만족하는 proper이고 relative dimension $N$의 flat morphism $\psi:X'\rightarrow X$와 homomorphism $\rho:A_{k+N}(X')\rightarrow A_k(X)$가 존재한다. 

1. 각각의 $\psi^\ast\mathcal{E}_j$는 line bundle들을 quotient로 갖는 subbundle들의 filtration을 갖는다. 
2. $\rho\circ\psi^\ast=\id$이다. 특히 $\psi^\ast:A_k(X)\rightarrow A_{k+N}(X')$은 단사이다. 
3. Closed subscheme $i:Z\rightarrow X$와 $i':\psi^{-1}(Z)\rightarrow X'$에 대하여 $\rho(i'_\ast\gamma)$는 $i_\ast:A_k(Z)\rightarrow A_k(X)$의 image에 속한다. 
:::
::: 증명
$\mathcal{E}_j$들 가운데 rank가 $0$인 것은 무시해도 되고, $\sum_j(\rank\mathcal{E}_j-1)$에 대한 귀납법을 사용한다. 이 값이 $0$이면 모든 $\mathcal{E}_j$가 line bundle이므로 $\psi=\id$, $\rho=\id$로 두면 된다. 그렇지 않다면 $e=\rank\mathcal{E}_1\geq2$라 하고 $\pi:\mathbb{P}(\mathcal{E}_1)\rightarrow X$를 생각하자. $\mathcal{Q}=\pi^\ast\mathcal{E}_1/\mathcal{O}(-1)$은 rank $e-1$ vector bundle이므로, $\mathbb{P}(\mathcal{E}_1)$ 위의 vector bundle $\mathcal{Q},\pi^\ast\mathcal{E}_2,\ldots,\pi^\ast\mathcal{E}_m$에 귀납적 가정을 적용하여 $\psi_1:X'\rightarrow\mathbb{P}(\mathcal{E}_1)$과 $\rho_1$을 얻는다. $\psi=\pi\circ\psi_1$이라 하고 

$$\rho(\beta)=\pi_\ast\bigl(c_1(\mathcal{O}(1))^{e-1}\cap\rho_1(\beta)\bigr)$$

이라 하자. $\psi_1^\ast\mathcal{Q}$의 filtration의 $\psi^\ast\mathcal{E}_1$에서의 preimage들에 $0$을 더한 것은 $\psi^\ast\mathcal{E}_1$의 filtration이고, 그 첫 번째 quotient는 $\psi_1^\ast\mathcal{O}(-1)$이다. 둘째 결과는 [따름정리 3](#cor3){: data-lid="32d5o" }과 $\rho_1\circ\psi_1^\ast=\id$로부터 얻는다. 셋째 결과에서는 귀납적 가정에 의하여 $\rho_1(i'_\ast\gamma)$가 $\pi^{-1}(Z)$ 위의 class의 pushforward이고, $c_1(\mathcal{O}(1))$과 $\pi_\ast$는 closed embedding의 pushforward와 교환하므로 $\rho(i'_\ast\gamma)$는 $Z$ 위의 class의 pushforward이다. 
:::

이제 앞에서 남겨 두었던 두 성질을 증명할 수 있다. 

::: 정리 9
Scheme $X$ 위의 vector bundle에 대하여 다음이 성립한다. 

1. $i>\rank\mathcal{E}$이면 $c_i(\mathcal{E})=0$이다. 
2. (Whitney formula) Vector bundle들의 exact sequence $0\rightarrow\mathcal{E}'\rightarrow\mathcal{E}\rightarrow\mathcal{E}''\rightarrow0$에 대하여 $c(\mathcal{E})=c(\mathcal{E}')c(\mathcal{E}'')$이다. 
:::
::: 증명
1. $\mathcal{E}$에 [명제 8](#prop8){: data-lid="7xrbv" }을 적용하여 $\psi:X'\rightarrow X$를 얻는다. [정리 7](#thm7){: data-lid="i1i6v" }에 의하여 $c_i(\psi^\ast\mathcal{E})=0$이고, [명제 5](#prop5){: data-lid="4ovya" }에 의하여 $\psi^\ast(c_i(\mathcal{E})\cap\alpha)=c_i(\psi^\ast\mathcal{E})\cap\psi^\ast\alpha=0$이다. $\psi^\ast$는 단사이므로 $c_i(\mathcal{E})\cap\alpha=0$이다. 
2. $\mathcal{E}'$과 $\mathcal{E}''$에 [명제 8](#prop8){: data-lid="drsmt" }을 적용하여 $\psi:X'\rightarrow X$를 얻는다. $\psi^\ast\mathcal{E}'$의 filtration에 $\psi^\ast\mathcal{E}''$의 filtration의 preimage들을 이어 붙이면 $\psi^\ast\mathcal{E}$의 filtration이고, 그 quotient들은 $\psi^\ast\mathcal{E}'$의 것과 $\psi^\ast\mathcal{E}''$의 것을 모은 것이다. 따라서 [정리 7](#thm7){: data-lid="650qo" }에 의하여 $c(\psi^\ast\mathcal{E})=c(\psi^\ast\mathcal{E}')c(\psi^\ast\mathcal{E}'')$이고, $\psi^\ast$가 단사이므로 같은 식이 $X$ 위에서 성립한다. 
:::

$c(\mathcal{E})$는 invertible이므로 둘째 결과에 의하여 $[\mathcal{E}]-[\mathcal{F}]\mapsto c(\mathcal{E})c(\mathcal{F})^{-1}$은 vector bundle들의 Grothendieck group 위에서 잘 정의된다. ([\[K-이론\] §대수적 K-이론, ⁋정의 1](/ko/math/k-theory/algebraic_k_theory#def1){: data-lid="twki4" }) 또 trivial bundle의 Chern class는 $1$이므로 $c(\mathcal{E}\oplus\mathcal{O}_X)=c(\mathcal{E})$이다. 

[명제 8](#prop8){: data-lid="nsmym" }의 $\psi:X'\rightarrow X$와 $\psi^\ast\mathcal{E}$의 filtration의 quotient $\mathcal{L}_1,\ldots,\mathcal{L}_e$에 대하여 $x_l=c_1(\mathcal{L}_l)$을 $\mathcal{E}$의 *Chern root*라 부른다. 그럼 $c_i(\psi^\ast\mathcal{E})$는 $x_1,\ldots,x_e$의 $i$번째 elementary symmetric polynomial이다. 정수계수 symmetric polynomial은 elementary symmetric polynomial들의 polynomial로 유일하게 나타나므로 ([\[대수적 조합론\] §대칭함수, ⁋정리 5](/ko/math/algebraic_combinatorics/symmetric_functions#thm5){: data-lid="qnlr6" }) $x_1,\ldots,x_e$의 symmetric polynomial은 $c_1(\mathcal{E}),\ldots,c_e(\mathcal{E})$의 polynomial로서 $A_\ast(X)$에 작용한다. 또 $\psi^\ast$가 단사이므로, Chern class들 사이의 항등식은 Chern root들에 대한 항등식으로 확인할 수 있다. 다음은 이 방법의 예이다. 

::: 명제 10
Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$, rank $f$ vector bundle $\mathcal{F}$와 line bundle $\mathcal{L}$에 대하여 다음이 성립한다. 

1. $c_i(\mathcal{E}^\vee)=(-1)^ic_i(\mathcal{E})$이다. 
2. $\mathcal{E}$와 $\mathcal{F}$의 Chern root를 각각 $x_1,\ldots,x_e$, $y_1,\ldots,y_f$라 하면 다음의 식 

    $$\begin{aligned}c(\mathcal{E}\otimes\mathcal{F})&=\prod_{l=1}^e\prod_{m=1}^f(1+x_l+y_m),\\c\bigl(\bigwedge\nolimits^d\mathcal{E}\bigr)&=\prod_{l_1<\cdots<l_d}(1+x_{l_1}+\cdots+x_{l_d}),\\c(\Sym^d\mathcal{E})&=\prod_{l_1\leq\cdots\leq l_d}(1+x_{l_1}+\cdots+x_{l_d})\end{aligned}$$

    이 성립한다. 특히 $c_1(\bigwedge^e\mathcal{E})=c_1(\mathcal{E})$이다. 
3. 임의의 $p$에 대하여 다음의 식 

    $$c_p(\mathcal{E}\otimes\mathcal{L})=\sum_{i=0}^p\binom{e-i}{p-i}c_i(\mathcal{E})c_1(\mathcal{L})^{p-i}$$

    이 성립한다. 
:::
::: 증명
[명제 8](#prop8){: data-lid="1gf7q" }에 의하여 $\mathcal{E}$와 $\mathcal{F}$가 각각 line bundle $\mathcal{L}_1,\ldots,\mathcal{L}_e$와 $\mathcal{M}_1,\ldots,\mathcal{M}_f$를 quotient로 갖는 filtration을 갖는다고 해도 된다. 

1. $(\mathcal{E}/\mathcal{E}_l)^\vee$들은 $\mathcal{E}^\vee$의 filtration을 이루고 그 quotient들은 $\mathcal{L}_l^\vee$이다. 따라서 [정리 7](#thm7){: data-lid="74fpu" }에 의하여 $c(\mathcal{E}^\vee)=\prod_l(1-x_l)$이다. 
2. $\mathcal{E}\otimes\mathcal{F}$는 $\mathcal{E}_l\otimes\mathcal{F}$들로 이루어진 filtration을 갖고 그 quotient $\mathcal{L}_l\otimes\mathcal{F}$는 $\mathcal{L}_l\otimes\mathcal{M}_m$들을 quotient로 갖는 filtration을 가지므로, [정리 7](#thm7){: data-lid="r11r5" }로부터 첫째 식을 얻는다. 나머지 두 식을 위해 $\overline{\mathcal{E}}=\mathcal{E}/\mathcal{L}_1$이라 하면 다음의 두 exact sequence 

    $$0\rightarrow\mathcal{L}_1\otimes\bigwedge\nolimits^{d-1}\overline{\mathcal{E}}\rightarrow\bigwedge\nolimits^d\mathcal{E}\rightarrow\bigwedge\nolimits^d\overline{\mathcal{E}}\rightarrow0,\qquad0\rightarrow\mathcal{L}_1\otimes\Sym^{d-1}\mathcal{E}\rightarrow\Sym^d\mathcal{E}\rightarrow\Sym^d\overline{\mathcal{E}}\rightarrow0$$

    이 존재한다. Exactness는 국소적으로 확인할 수 있고, $\mathcal{L}_1$의 generator를 포함하는 $\mathcal{E}$의 local basis를 잡으면 이는 $\bigwedge^d\mathcal{E}$와 $\Sym^d\mathcal{E}$의 basis를 이 generator가 나타나는 것과 나타나지 않는 것으로 나눈 것이다. 따라서 $e$와 $d$에 대한 귀납법에 의하여 $\bigwedge^d\mathcal{E}$와 $\Sym^d\mathcal{E}$는 각각 $l_1<\cdots<l_d$와 $l_1\leq\cdots\leq l_d$에 대한 $\mathcal{L}_{l_1}\otimes\cdots\otimes\mathcal{L}_{l_d}$들을 quotient로 갖는 filtration을 갖고, 다시 [정리 7](#thm7){: data-lid="k9yvz" }을 적용하면 된다. 
3. $t=c_1(\mathcal{L})$이라 하면 둘째 결과에 의하여 $c_p(\mathcal{E}\otimes\mathcal{L})$은 $x_1+t,\ldots,x_e+t$의 $p$번째 elementary symmetric polynomial이다. 이를 전개하면 $x_1,\ldots,x_e$ 가운데 $i$개의 곱은 이들을 포함하는 $p$개의 index를 고르는 방법의 수만큼 $t^{p-i}$과 함께 나타나고, 그 수는 $\binom{e-i}{p-i}$이다. 
:::

## Zero scheme과 top Chern class

Rank $e$ vector bundle $\mathcal{E}$의 마지막 Chern class $c_e(\mathcal{E})$를 *top Chern class*라 부른다. $e=1$일 때 $c_1(\mathcal{E})\cap[X]$는 $\mathcal{E}$의 section의 zero scheme으로 계산되었다. 다음은 이를 임의의 rank로 확장한 것이다. 

::: 정리 11
Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$와 그 section $s$에 대하여, zero scheme의 closed embedding을 $i:Z(s)\rightarrow X$라 하자. 

1. 임의의 $\alpha\in A_k(X)$에 대하여 $c_e(\mathcal{E})\cap\alpha$는 $i_\ast:A_{k-e}(Z(s))\rightarrow A_{k-e}(X)$의 image에 속한다. 특히 $\mathcal{E}$가 어디에서도 $0$이 되지 않는 section을 가지면 $c_e(\mathcal{E})=0$이다. 
2. $X$가 pure dimensional이고 $s$가 regular section이면 $c_e(\mathcal{E})\cap[X]=i_\ast[Z(s)]$이다. 
:::
::: 증명
$\mathcal{E}$에 [명제 8](#prop8){: data-lid="kkr62" }을 적용하여 $\psi:X'\rightarrow X$와 $\rho$를 얻고, $\psi^\ast\mathcal{E}$의 section $\psi^\ast s$에 [보조정리 6](#lem6){: data-lid="fw5jy" }을 적용하자. $Z(\psi^\ast s)=\psi^{-1}(Z(s))$이고, 이 scheme의 $X'$으로의 closed embedding을 $i'$이라 하자. [정리 7](#thm7){: data-lid="66n8e" }에 의하여 $c_e(\psi^\ast\mathcal{E})$는 filtration의 quotient들의 $c_1$의 곱이다. 

1. [보조정리 6](#lem6){: data-lid="6rg90" }의 첫째 결과에 의하여 $\psi^\ast(c_e(\mathcal{E})\cap\alpha)=c_e(\psi^\ast\mathcal{E})\cap\psi^\ast\alpha=i'_\ast\gamma$인 $\gamma$가 존재한다. 여기에 $\rho$를 적용하면 [명제 8](#prop8){: data-lid="2t9s2" }의 둘째와 셋째 결과에 의하여 $c_e(\mathcal{E})\cap\alpha=\rho(i'_\ast\gamma)$는 $i_\ast$의 image에 속한다. 
2. $x'\in Z(\psi^\ast s)$의 image를 $x\in Z(s)$라 하면 $\mathcal{O}_{X,x}\rightarrow\mathcal{O}_{X',x'}$은 flat local homomorphism이므로 regular sequence를 regular sequence로 옮긴다. 따라서 $\psi^\ast s$는 regular section이고, $X'$ 또한 pure dimensional이다. 또 $X$가 pure dimension $n$이면 $Z(s)$는 공집합이거나 pure dimension $n-e$이다. [보조정리 6](#lem6){: data-lid="xp4zn" }의 증명에서 이 주장은 $\mathcal{E}$의 filtration을 사용하지 않고 얻은 것이기 때문이다. 따라서 [보조정리 6](#lem6){: data-lid="arxuf" }의 둘째 결과와 [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="x7bs1" }, 그리고 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="rae44" }에 의하여 

    $$\psi^\ast(c_e(\mathcal{E})\cap[X])=c_e(\psi^\ast\mathcal{E})\cap[X']=i'_\ast[\psi^{-1}(Z(s))]=\psi^\ast i_\ast[Z(s)]$$

    이고, $\psi^\ast$가 단사이므로 원하는 식을 얻는다. 
:::

위의 증명에서 보았듯이 $X$가 pure dimension $n$이고 $s$가 regular section이면 $Z(s)$는 공집합이거나 pure dimension $n-e$이다. $X$의 모든 local ring이 Cohen–Macaulay이면 그 역도 성립한다. 실제로 closed point $z\in Z(s)$에서 $\dim\mathcal{O}_{X,z}=n$이고 $\dim\mathcal{O}_{Z(s),z}=n-e$이면 $s_1,\ldots,s_e$는 $\mathcal{O}_{X,z}$의 system of parameters의 일부이므로 regular sequence이고 ([\[가환대수학\] §Cohen-Macaulay 환, ⁋정리 4](/ko/math/commutative_algebra/cohen_macaulay_rings#thm4){: data-lid="av7xe" }), 이 성질은 $z$를 specialization으로 갖는 $Z(s)$의 점들에서도 유지된다. 특히 $X$가 smooth variety이면 [정리 11](#thm11){: data-lid="qur6l" }의 둘째 결과는 $Z(s)$가 예상되는 차원 $n-e$를 갖기만 하면 적용할 수 있다. 

::: 예시 12
$\mathbb{P}^n$에서 $h=c_1(\mathcal{O}(1))$이라 하자. Euler exact sequence의 dual ([\[스킴\] §미분과 여접층, ⁋정리 10](/ko/math/scheme_theory/sheaf_of_differentials#thm10){: data-lid="a87zz" }) 

$$0\rightarrow\mathcal{O}\rightarrow\mathcal{O}(1)^{\oplus(n+1)}\rightarrow T_{\mathbb{P}^n}\rightarrow0$$

에 [정리 9](#thm9){: data-lid="zz5ds" }를 적용하면 $c(T_{\mathbb{P}^n})=(1+h)^{n+1}$이고, 따라서 $c_i(T_{\mathbb{P}^n})\cap[\mathbb{P}^n]=\binom{n+1}{i}[L_{n-i}]$이다. 

$i=n$인 경우를 section으로 확인하자. 서로 다른 $a_0,\ldots,a_n\in\mathbb{K}$에 대하여 $\mathcal{O}(1)^{\oplus(n+1)}$의 section $(a_0\x_0,\ldots,a_n\x_n)$의 $T_{\mathbb{P}^n}$에서의 image를 $s$라 하자. 위의 sequence의 $\mathcal{O}\rightarrow\mathcal{O}(1)^{\oplus(n+1)}$은 $1$을 $(\x_0,\ldots,\x_n)$으로 옮기므로, $\x_0\neq0$인 affine open subset에서 $\y_j=\x_j/\x_0$이라 하고 $j\geq1$번째 성분들을 $T_{\mathbb{P}^n}$의 local basis로 잡으면 $s$의 성분은 $(a_j-a_0)\y_j$이다. 따라서 이 affine open subset에서 $Z(s)$는 원점 하나이고 reduced이다. 다른 affine open subset들에서도 마찬가지이므로 $Z(s)$는 $n+1$개의 coordinate point들이고 $s$는 regular section이다. 즉 $c_n(T_{\mathbb{P}^n})\cap[\mathbb{P}^n]$의 degree는 $n+1$이다. 

$n=2$이면 $c(T_{\mathbb{P}^2})=1+3h+3h^2$이다. $T_{\mathbb{P}^2}$가 line bundle $\mathcal{O}(a)$를 subbundle로, $\mathcal{O}(b)$를 그 quotient로 갖는다면 [정리 7](#thm7){: data-lid="wi2xb" }에 의하여 $a+b=3$이고 $ab=3$이어야 하는데, $(a-b)^2=-3$이 되어 이러한 정수 $a,b$는 존재하지 않는다. $\mathbb{P}^2$의 모든 line bundle은 $\mathcal{O}(a)$의 꼴이므로 $T_{\mathbb{P}^2}$는 $\mathbb{P}^2$ 위에서 line bundle들을 quotient로 갖는 filtration을 갖지 않는다. 즉 [명제 8](#prop8){: data-lid="4zrjk" }에서 $X$를 $X'$으로 바꾸는 과정은 실제로 필요하다. 
:::

[정리 11](#thm11){: data-lid="i7srg" }의 둘째 결과에서 $s$가 regular section이라는 가정을 $Z(s)$의 차원에 대한 조건으로 바꿀 수는 없다. 다음은 $Z(s)$가 예상되는 차원을 갖지만 등식이 성립하지 않는 예이다. 

::: 예시 13
$\mathbb{P}^1$의 $\mathbb{P}^3$로의 closed embedding $[x:y]\mapsto[x^4:x^3y:xy^3:y^4]$의 image를 $C$라 하고, $\mathbb{P}^4$의 coordinate를 $\x_0,\ldots,\x_3,\z$라 하자. $\mathbb{P}^3=\{\z=0\}$ 안의 $C$와 점 $v=[0:0:0:0:1]$을 잇는 직선들의 합집합인 projective cone을 $\overline{X}\subseteq\mathbb{P}^4$라 하자. $\overline{X}$의 homogeneous coordinate ring은 $C$의 것에 변수 $\z$를 더한 것이고, $\z\neq0$인 affine open subset은 [§Divisor와의 교차, ⁋예시 7](/ko/math/intersection_theory/intersecting_with_divisors#ex7){: data-lid="g7m7c" }의 surface $X$이다. 

$\overline{X}$ 위의 $\mathcal{E}=\mathcal{O}(1)\oplus\mathcal{O}(1)$과 그 section $s=(\x_0,\x_3)$을 생각하자. $\overline{X}$에서 $\x_1^4=\x_0^3\x_3$이고 $\x_2^4=\x_0\x_3^3$이므로 $Z(s)$의 support는 $v$ 한 점이고, 그 차원은 예상되는 차원 $0$이다. 앞선 글의 계산에 의하여 $Z(s)$의 length는 $5$이므로 $[Z(s)]=5[v]$이다. 한편 $\z$의 zero scheme이 $C$이므로 $c_1(\mathcal{O}(1))\cap[\overline{X}]=[C]$이고, $\mathcal{O}(1)$의 $C\cong\mathbb{P}^1$으로의 restriction은 $\mathcal{O}_{\mathbb{P}^1}(4)$이므로 

$$\deg(c_2(\mathcal{E})\cap[\overline{X}])=\deg(c_1(\mathcal{O}(1))^2\cap[\overline{X}])=4$$

이다. 즉 $c_2(\mathcal{E})\cap[\overline{X}]\neq[Z(s)]$이다. $\overline{X}$의 $v$에서의 local ring은 Cohen–Macaulay가 아니고, $\x_0,\x_3$은 이 ring의 regular sequence가 아니다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
