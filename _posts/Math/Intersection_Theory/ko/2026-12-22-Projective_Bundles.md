---
title: "사영다발과 벡터다발의 Chow group"
description: "Projective bundle의 Chow group을 base의 Chow group으로 나타내고, 이로부터 vector bundle의 pullback이 Chow group의 isomorphism임을 증명한다. 그 inverse로 zero section의 Gysin map을 정의하고 top Chern class와의 관계를 살펴본다."
excerpt: "Projective bundle formula, vector bundle의 homotopy invariance, zero section의 Gysin map"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/projective_bundles
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 5

published: false
---

Vector bundle $p:E\rightarrow X$에 대하여 우리는 $p^\ast:A_k(X)\rightarrow A_{k+e}(E)$가 전사라는 것을 증명하였다. ([§Flat pullback과 localization, ⁋정리 11](/ko/math/intersection_theory/flat_pullback#thm11){: data-lid="hfstb" }) 이번 글에서는 이것이 단사이기도 하다는 것을 보인다. $E$는 $X$ 위에서 proper가 아니므로 $E$의 cycle을 $X$로 pushforward하여 $p^\ast$의 inverse를 직접 만들 수는 없다. 대신 우리는 $E$를 projective bundle $\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$ 안에 넣고 이 projective bundle의 Chow group을 계산한다. 

앞선 글에서와 같이 $\mathcal{E}$는 rank $e\geq1$의 vector bundle, $E$는 그 total space이고, $\mathbb{P}(\mathcal{E})$는 $\mathcal{E}$의 fiber 안의 직선들의 공간이다. $\pi:\mathbb{P}(\mathcal{E})\rightarrow X$ 위의 tautological line bundle $\mathcal{O}(-1)\subseteq\pi^\ast\mathcal{E}$에 대하여 

$$\zeta=c_1(\mathcal{O}(1)),\qquad\mathcal{Q}=\pi^\ast\mathcal{E}/\mathcal{O}(-1)$$

이라 하고, rank $e-1$ vector bundle $\mathcal{Q}$를 *universal quotient bundle*이라 부른다. $\zeta^i\cap-$는 $c_1(\mathcal{O}(1))\cap-$를 $i$번 적용한 것이다. 

## Projective bundle formula

Projective bundle $q:\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)\rightarrow X$를 생각하자. 이는 $\Sym(\mathcal{E}^\vee)$에 변수 $\z$를 더한 graded algebra $\Sym(\mathcal{E}^\vee)[\z]$의 $\rProj$이다. $\z=0$으로 정의되는 closed subscheme은 $\mathbb{P}(\mathcal{E})$이고, 그 여집합은 $\rSpec_X\Sym(\mathcal{E}^\vee)=E$이다. 직선으로 생각하면 $E$의 점 $v$에는 $(v,1)$이 span하는 직선이 대응되고, $\mathbb{P}(\mathcal{E})$는 $\mathcal{E}$에 포함되는 직선들로 이루어진다. 이들을 다음의 diagram 

{% diagram Math/Intersection_Theory/Projective_Bundles-1.svg width="18.20em" alt="projective completion과 그 closed subscheme, 여집합" %}

으로 나타내자. 여기서 $i$는 closed embedding, $j$는 open embedding이고 두 삼각형은 모두 commute한다. 

::: 보조정리 1
위의 상황에서 다음이 성립한다. 

1. $\mathbb{P}(\mathcal{E})$는 $\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$ 위의 $\mathcal{O}(1)$의 어떤 section의 zero scheme이고, $\mathcal{O}(1)$의 $\mathbb{P}(\mathcal{E})$로의 restriction은 $\mathbb{P}(\mathcal{E})$ 위의 $\mathcal{O}(1)$이다. 또 $\mathcal{O}(1)$의 $E$로의 restriction은 trivial이다. 
2. 임의의 $\alpha\in A_k(X)$와 $l\geq0$에 대하여 $i_\ast(\zeta^l\cap\pi^\ast\alpha)=\zeta^{l+1}\cap q^\ast\alpha$이다. 
:::
::: 증명
첫째 결과의 section은 $\z$, 즉 합성 $\mathcal{O}(-1)\rightarrow q^\ast(\mathcal{E}\oplus\mathcal{O}_X)\rightarrow\mathcal{O}$의 dual이다. $\z$는 $E$ 위에서 $0$이 되지 않으므로 $\mathcal{O}(1)$은 $E$ 위에서 trivial이고, 나머지는 위의 설명으로부터 분명하다. 

둘째 결과를 보이자. $\alpha=[V]$라 하면 $q^{-1}(V)$는 variety이고, $\z$의 $q^{-1}(V)$로의 restriction은 $0$이 아니며 그 zero scheme은 $\pi^{-1}(V)$이다. 따라서 $\zeta\cap q^\ast[V]=i_\ast\pi^\ast[V]$이다. 일반적인 $l$에 대한 식은 여기에 $\zeta^l$을 적용하고 projection formula를 사용하면 된다. ([§Divisor와의 교차, ⁋명제 9](/ko/math/intersection_theory/intersecting_with_divisors#prop9){: data-lid="63vsl" })
:::

::: 정리 2 (Projective bundle formula)
Scheme $X$ 위의 rank $e\geq1$ vector bundle $\mathcal{E}$와 임의의 정수 $m$에 대하여, 다음의 homomorphism 

$$\theta_\mathcal{E}:\bigoplus_{l=0}^{e-1}A_{m-e+1+l}(X)\rightarrow A_m(\mathbb{P}(\mathcal{E}));\qquad(\alpha_l)_l\mapsto\sum_{l=0}^{e-1}\zeta^l\cap\pi^\ast\alpha_l$$

은 isomorphism이다. 
:::
::: 증명
우선 단사임을 보이자. $\sum_l\zeta^l\cap\pi^\ast\alpha_l=0$이고 $\alpha_l$이 모두 $0$은 아니라 하고, $\alpha_l\neq0$인 가장 큰 $l$을 $h$라 하자. 주어진 식에 $\zeta^{e-1-h}$를 적용한 뒤 $\pi_\ast$를 취하면 Segre class의 정의에 의하여 

$$0=\sum_{l=0}^h\pi_\ast\bigl(\zeta^{e-1-(h-l)}\cap\pi^\ast\alpha_l\bigr)=\sum_{l=0}^hs_{l-h}(\mathcal{E})\cap\alpha_l=\alpha_h$$

이다. ([§Segre class와 Chern class, ⁋명제 2](/ko/math/intersection_theory/chern_classes#prop2){: data-lid="rncnk" }) 이는 $h$의 선택에 모순이다. 

다음으로 전사임을 보이자. $X$의 closed subscheme $Z$와 그 여집합 $U$에 대하여 $\theta_{\mathcal{E}\vert_Z}$와 $\theta_{\mathcal{E}\vert_U}$가 모두 전사이면 $\theta_\mathcal{E}$도 전사이다. 실제로 $\beta\in A_m(\mathbb{P}(\mathcal{E}))$에 대하여 $\beta\vert_{\pi^{-1}(U)}=\theta_{\mathcal{E}\vert_U}((\gamma_l))$이라 하고 $\gamma_l$을 $X$ 위의 class $\alpha_l$로 확장하면, localization sequence에 의하여 $\beta-\theta_\mathcal{E}((\alpha_l))$은 $\pi^{-1}(Z)=\mathbb{P}(\mathcal{E}\vert_Z)$ 위의 class의 pushforward이고, 이는 $\theta_{\mathcal{E}\vert_Z}$의 image에 속한다. ([§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="wv3ca" }) 그런데 $\theta$는 closed embedding의 pushforward와 교환하므로 $\beta$는 $\theta_\mathcal{E}$의 image에 속한다. 따라서 Noetherian induction에 의하여 $X$를 $\mathcal{E}$가 trivial이 되는 공집합이 아닌 open subset으로 바꿀 수 있고, $\mathcal{E}=\mathcal{O}_X^{\oplus e}$라 해도 된다. 

이제 $e$에 대한 귀납법을 사용한다. $e=1$이면 $\pi$가 isomorphism이므로 자명하다. $\mathcal{E}=\mathcal{O}_X^{\oplus e}$에 대하여 주장이 성립한다 하고 $\mathcal{E}\oplus\mathcal{O}_X$에 대한 주장을 보이자. $\beta\in A_m(\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X))$라 하면 [§Flat pullback과 localization, ⁋정리 11](/ko/math/intersection_theory/flat_pullback#thm11){: data-lid="xc8lc" }에 의하여 $j^\ast\beta=p^\ast\alpha=j^\ast q^\ast\alpha$인 $\alpha\in A_{m-e}(X)$가 존재한다. 따라서 localization sequence와 귀납적 가정에 의하여 적당한 $\alpha_0,\ldots,\alpha_{e-1}$에 대하여 $\beta-q^\ast\alpha=i_\ast\bigl(\sum_l\zeta^l\cap\pi^\ast\alpha_l\bigr)$이고, [보조정리 1](#lem1){: data-lid="exk1h" }에 의하여 

$$\beta=q^\ast\alpha+\sum_{l=0}^{e-1}\zeta^{l+1}\cap q^\ast\alpha_l$$

이다. 
:::

가령 $\mathcal{E}$가 trivial이면 $A_m(X\times\mathbb{P}^n)\cong\bigoplus_{l=0}^nA_{m-n+l}(X)$이고, $X=\Spec\mathbb{K}$인 경우는 앞에서 계산한 $\mathbb{P}^n$의 Chow group이다. 

[정리 2](#thm2){: data-lid="i9dtd" }에서 $\zeta^e\cap\pi^\ast\alpha$ 또한 $\zeta^l\cap\pi^\ast\alpha_l$들의 합으로 나타나야 한다. 이를 나타내는 식은 $\mathcal{E}$의 Chern class로 주어진다. 또 주어진 $\beta$에 대한 $\alpha_l$들은 universal quotient bundle을 사용하여 구할 수 있다. 

::: 명제 3
Rank $e\geq1$ vector bundle $\mathcal{E}$에 대하여 다음이 성립한다. 

1. $0\leq m\leq e-1$에 대하여 $c_m(\mathcal{Q})=\sum_{t=0}^m\zeta^tc_{m-t}(\pi^\ast\mathcal{E})$이고, 임의의 $\alpha\in A_k(X)$에 대하여 $\sum_{t=0}^e\zeta^{e-t}\cap\pi^\ast(c_t(\mathcal{E})\cap\alpha)=0$이다. 
2. $0\leq l,m\leq e-1$과 $\alpha\in A_k(X)$에 대하여 다음의 식 

    $$\pi_\ast\bigl(\zeta^lc_{e-1-m}(\mathcal{Q})\cap\pi^\ast\alpha\bigr)=\begin{cases}\alpha&\text{if $l=m$}\\0&\text{if $l\neq m$}\end{cases}$$

    이 성립한다. 
3. $\beta=\sum_{l=0}^{e-1}\zeta^l\cap\pi^\ast\alpha_l$이면 $\alpha_l=\pi_\ast(c_{e-1-l}(\mathcal{Q})\cap\beta)$이다. 
:::
::: 증명
1. Exact sequence $0\rightarrow\mathcal{O}(-1)\rightarrow\pi^\ast\mathcal{E}\rightarrow\mathcal{Q}\rightarrow0$에 Whitney formula를 적용하면 ([§Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="x7nlq" }) $c(\mathcal{Q})=c(\pi^\ast\mathcal{E})(1-\zeta)^{-1}=c(\pi^\ast\mathcal{E})(1+\zeta+\zeta^2+\cdots)$이다. $\mathcal{Q}$의 rank는 $e-1$이므로 $c_e(\mathcal{Q})=0$이고, 이것이 둘째 식이다. 
2. 첫째 결과와 Segre class의 정의에 의하여 좌변은 

    $$\sum_{t=0}^{e-1-m}\pi_\ast\bigl(\zeta^{l+t}\cap\pi^\ast(c_{e-1-m-t}(\mathcal{E})\cap\alpha)\bigr)=\sum_{t=0}^{e-1-m}s_{l+t-(e-1)}(\mathcal{E})c_{e-1-m-t}(\mathcal{E})\cap\alpha$$

    이다. $a=l+t-(e-1)$이라 하면 $a\geq0$인 항만 남고, $l\leq e-1$이므로 $a\geq0$이면 $t\geq0$은 자동으로 성립한다. 따라서 이는 $\sum_{a=0}^{l-m}s_a(\mathcal{E})c_{l-m-a}(\mathcal{E})\cap\alpha$이고, $s(\mathcal{E})c(\mathcal{E})=1$이므로 $l=m$일 때 $\alpha$, $l\neq m$일 때 $0$이다. 
3. 둘째 결과로부터 자명하다. 
:::

$X$가 smooth quasi-projective variety이면 $\mathbb{P}(\mathcal{E})$ 또한 그러하고 $A^\ast(X)$와 $A^\ast(\mathbb{P}(\mathcal{E}))$는 ring이다. ([\[대수다양체\] §교차곱, ⁋정의 7](/ko/math/algebraic_varieties/intersection_product#def7){: data-lid="jieol" }) 위의 결과를 이 ring들에 대한 것으로 옮기기 위해, 우선 smooth quasi-projective variety $Y$ 위의 line bundle $\mathcal{L}$과 $\alpha\in A_\ast(Y)$에 대하여 다음의 식 

$$c_1(\mathcal{L})\cap\alpha=(c_1(\mathcal{L})\cap[Y])\cdot\alpha$$

가 성립한다는 것을 보이자. $\alpha=[V]$라 해도 된다. $Y$를 $\mathbb{P}^N$의 locally closed subscheme으로 보고 $\mathcal{O}_{\mathbb{P}^N}(1)$의 restriction을 $\mathcal{O}_Y(1)$이라 하자. $\mathcal{L}$은 $\mathbb{P}^N$ 위의 어떤 coherent sheaf의 restriction이므로, 충분히 큰 $d$를 잡으면 $\mathcal{L}\otimes\mathcal{O}_Y(d)$와 $\mathcal{O}_Y(d)$는 모두 globally generated이므로 ([\[스킴\] §스킴의 층 코호몰로지, ⁋보조정리 8](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#lem8){: data-lid="iia1g" }) 이들은 $V$ 위에서 $0$이 아닌 section을 갖는다. 양변은 $\mathcal{L}$에 대하여 additive이므로 ([§Divisor와의 교차, ⁋명제 9](/ko/math/intersection_theory/intersecting_with_divisors#prop9){: data-lid="wrsn5" }) $V$를 포함하지 않는 effective Cartier divisor $D$에 대하여 $\mathcal{L}=\mathcal{O}_Y(D)$라 해도 된다. 또 $Y$는 factorial이므로 $D$의 irreducible component들도 effective Cartier divisor이고 ([\[스킴\] §인자와 선형계, ⁋명제 5](/ko/math/scheme_theory/divisors_and_linear_systems#prop5){: data-lid="nnchs" }), 다시 additivity에 의하여 $D$가 subvariety라 해도 된다. 그럼 좌변은 $[D\cap V]$이고 우변은 $[D]\cdot[V]$이다. $D\cap V$의 irreducible component $T$에 대하여 $A=\mathcal{O}_{Y,T}$라 하고, $V$에 대응되는 prime ideal을 $\mathfrak{p}$, $D$의 local equation을 $a\in A$라 하자. $a$는 $A$와 $A/\mathfrak{p}$ 모두에서 non-zerodivisor이므로 $i\geq1$일 때 $\Tor_i^A(A/aA,A/\mathfrak{p})=0$이고, 따라서 $T$에서의 $D$와 $V$의 intersection multiplicity는 $\length(A/(\mathfrak{p}+aA))$이다. 이는 $[D\cap V]$에서의 $[T]$의 계수이다. 

한편 $\pi^\ast:A^\ast(X)\rightarrow A^\ast(\mathbb{P}(\mathcal{E}))$는 ring homomorphism이다. 실제로 properly intersect하는 subvariety $V,W\subseteq X$와 $V\cap W$의 irreducible component $T$에 대하여, $\pi^{-1}(T)$는 $\pi^{-1}(V)\cap\pi^{-1}(W)$의 irreducible component이고 $\mathcal{O}_{X,T}\rightarrow\mathcal{O}_{\mathbb{P}(\mathcal{E}),\pi^{-1}(T)}$는 maximal ideal이 maximal ideal을 생성하는 flat local homomorphism이다. 이러한 homomorphism을 따른 base change는 $\Tor$와 교환하고 length를 보존하므로, $\pi^{-1}(T)$에서의 $\pi^{-1}(V)$와 $\pi^{-1}(W)$의 intersection multiplicity는 $T$에서의 $V$와 $W$의 것과 같다. 이로부터 [정리 2](#thm2){: data-lid="tg645" }와, $\alpha=[X]$인 경우의 [명제 3](#prop3){: data-lid="fn5fz" }의 첫째 결과는 ring isomorphism 

$$A^\ast(\mathbb{P}(\mathcal{E}))\cong A^\ast(X)[\zeta]\big/\Bigl(\sum_{t=0}^ec_t(\mathcal{E})\zeta^{e-t}\Bigr)$$

으로 쓸 수 있다. 여기서 $c_t(\mathcal{E})$는 $c_t(\mathcal{E})\cap[X]\in A^t(X)$를 줄여 적은 것이다. 이 표기는 $c_t(\mathcal{E})\cap-$와도 맞는다. 즉 임의의 $\alpha\in A^\ast(X)$에 대하여 $c_t(\mathcal{E})\cap\alpha=(c_t(\mathcal{E})\cap[X])\cdot\alpha$이다. 실제로 $\alpha$에 대한 [명제 3](#prop3){: data-lid="e9hwe" }의 관계식과, $[X]$에 대한 관계식에 $\pi^\ast\alpha$를 곱한 것은 $\zeta^e\cap\pi^\ast\alpha$를 나타내는 두 식이고, [정리 2](#thm2){: data-lid="g6l3l" }에 의하여 그 계수들은 서로 같다. $X$가 singular이면 이러한 ring은 없지만 [정리 2](#thm2){: data-lid="j0psp" }는 여전히 성립한다. 

$\mathcal{E}$의 subbundle은 $\mathbb{P}(\mathcal{E})$의 closed subscheme을 정의하고, 그 class는 다음과 같이 주어진다. 

::: 명제 4
Rank $e$ vector bundle $\mathcal{E}$의 rank $f\geq1$ subbundle $\mathcal{F}$에 대하여 $i:\mathbb{P}(\mathcal{F})\rightarrow\mathbb{P}(\mathcal{E})$를 closed embedding, $\pi_\mathcal{F}:\mathbb{P}(\mathcal{F})\rightarrow X$를 projection이라 하자. 그럼 임의의 $\alpha\in A_k(X)$에 대하여 

$$i_\ast\pi_\mathcal{F}^\ast\alpha=c_{e-f}\bigl(\pi^\ast(\mathcal{E}/\mathcal{F})\otimes\mathcal{O}(1)\bigr)\cap\pi^\ast\alpha=\sum_{t=0}^{e-f}\zeta^{e-f-t}\cap\pi^\ast\bigl(c_t(\mathcal{E}/\mathcal{F})\cap\alpha\bigr)$$

이다. 
:::
::: 증명
둘째 등식은 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="r0xtt" }이다. 첫째 등식에서는 $\alpha=[V]$라 하고 $X$를 $V$로 바꾸어 $X$가 variety이고 $\alpha=[X]$라 해도 된다. 합성 $\mathcal{O}(-1)\rightarrow\pi^\ast\mathcal{E}\rightarrow\pi^\ast(\mathcal{E}/\mathcal{F})$는 $\pi^\ast(\mathcal{E}/\mathcal{F})\otimes\mathcal{O}(1)$의 section $s$를 정의하고, 그 zero scheme은 직선이 $\mathcal{F}$에 포함되는 곳인 $\mathbb{P}(\mathcal{F})$이다. $\mathcal{F}$의 basis를 포함하는 $\mathcal{E}$의 local basis를 잡으면 $s$의 성분은 $\mathbb{P}^{e-1}$의 homogeneous coordinate 가운데 $e-f$개이다. $\mathbb{P}(\mathcal{F})$의 점의 근방에서는 나머지 coordinate 가운데 하나로 이들을 나눈 것이 $s$의 성분이고, 이들은 $X$ 위의 affine space의 coordinate의 일부이므로 regular sequence이다. 따라서 $s$는 regular section이고, 주장은 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="81nsa" }로부터 얻어진다. 
:::

::: 예시 5
정수 $n\geq0$에 대하여 $\mathbb{P}^1$ 위의 vector bundle $\mathcal{E}=\mathcal{O}\oplus\mathcal{O}(n)$과 surface $S_n=\mathbb{P}(\mathcal{E})$를 생각하고, $\pi:S_n\rightarrow\mathbb{P}^1$의 fiber의 class를 $\mathfrak{f}\in A_1(S_n)$이라 하자. [정리 2](#thm2){: data-lid="bl7f8" }에 의하여 $A_1(S_n)$은 $\zeta\cap[S_n]$과 $\mathfrak{f}$를 basis로 갖는다. Intersection number는 $\mathfrak{f}\cdot\mathfrak{f}=0$, $\deg(\zeta\cap\mathfrak{f})=1$이고, 

$$\deg(\zeta^2\cap[S_n])=\deg(s_1(\mathcal{E})\cap[\mathbb{P}^1])=-\deg(c_1(\mathcal{E})\cap[\mathbb{P}^1])=-n$$

이다. 

$\mathcal{E}$의 subbundle $\mathcal{O}(n)$과 $\mathcal{O}$는 각각 $\pi$의 section의 image인 곡선 $C$와 $C'$을 정의한다. Quotient bundle은 각각 $\mathcal{O}$와 $\mathcal{O}(n)$이므로 [명제 4](#prop4){: data-lid="szkzr" }에 의하여 

$$[C]=\zeta\cap[S_n],\qquad[C']=\zeta\cap[S_n]+n\mathfrak{f}$$

이다. 따라서 $C\cdot C=-n$, $C\cdot C'=-n+n=0$, $C'\cdot C'=-n+2n=n$이다. 실제로 두 subbundle은 어느 fiber에서도 만나지 않으므로 $C\cap C'=\emptyset$이다. 

$n>0$이면 $C$는 $S_n$에서 self-intersection number가 음수인 유일한 곡선이다. $C$가 아닌 곡선 $D$의 class를 $a\zeta\cap[S_n]+b\mathfrak{f}$라 하면 $a=D\cdot\mathfrak{f}\geq0$이고 $b-na=D\cdot C\geq0$이므로 

$$D\cdot D=-na^2+2ab=a(2b-na)\geq na^2\geq0$$

이기 때문이다. 따라서 서로 다른 $n\geq0$에 대한 $S_n$들은 서로 isomorphic하지 않다. 
:::

## Vector bundle의 Chow group

이제 [정리 2](#thm2){: data-lid="t2hi2" }를 $\mathcal{E}\oplus\mathcal{O}_X$에 적용하여 처음의 목표를 증명한다. 

::: 정리 6
Scheme $X$ 위의 rank $e$ vector bundle $p:E\rightarrow X$에 대하여 $p^\ast:A_k(X)\rightarrow A_{k+e}(E)$는 모든 $k$에 대하여 isomorphism이다. 
:::
::: 증명
$e=0$이면 자명하므로 $e\geq1$이라 하자. 전사인 것은 이미 증명하였으므로 $p^\ast\alpha=0$인 $\alpha\in A_k(X)$에 대하여 $\alpha=0$임을 보이면 된다. $j^\ast q^\ast\alpha=p^\ast\alpha=0$이므로 $q^\ast\alpha$는 $\mathbb{P}(\mathcal{E})$ 위의 class의 $i$에 의한 pushforward이고, 여기에 [정리 2](#thm2){: data-lid="qijhq" }와 [보조정리 1](#lem1){: data-lid="e68su" }을 적용하면 적당한 $\alpha_0,\ldots,\alpha_{e-1}$에 대하여 

$$q^\ast\alpha=i_\ast\Bigl(\sum_{l=0}^{e-1}\zeta^l\cap\pi^\ast\alpha_l\Bigr)=\sum_{l=0}^{e-1}\zeta^{l+1}\cap q^\ast\alpha_l$$

이다. $\mathcal{E}\oplus\mathcal{O}_X$는 rank $e+1$이므로 $1,\zeta,\ldots,\zeta^e$를 사용하는 표현은 [정리 2](#thm2){: data-lid="wd91m" }에 의하여 유일하다. 양변에서 $\zeta^0$의 계수를 비교하면 $\alpha=0$이다. 
:::

이 증명에서 $\mathcal{E}\oplus\mathcal{O}_X$를 exact sequence $0\rightarrow\mathcal{E}\rightarrow\mathcal{G}\rightarrow\mathcal{O}_X\rightarrow0$의 $\mathcal{G}$로 바꾸어도 된다. 즉 이러한 $\mathcal{G}$에 대하여 $\mathbb{P}(\mathcal{G})\setminus\mathbb{P}(\mathcal{E})$는 $X$ 위의 affine bundle이고, sequence가 split하지 않아 이것이 vector bundle이 아니더라도 그 pullback은 Chow group의 isomorphism이다. 

## Zero section의 Gysin map

Vector bundle의 zero section을 $0_E:X\rightarrow E$로 적자. $E$의 class를 zero section과 교차시키는 것은 $p^\ast$의 inverse를 취하는 것이다. 

::: 정의 7
Rank $e$ vector bundle $p:E\rightarrow X$에 대하여, 다음의 homomorphism 

$$0_E^!=(p^\ast)^{-1}:A_k(E)\rightarrow A_{k-e}(X)$$

을 zero section $0_E$의 *Gysin map*이라 부른다. 
:::

[정리 6](#thm6){: data-lid="vxej0" }의 증명에 의하여 이는 projective bundle 위의 Chern class로 나타낼 수 있다. $\beta\in A_k(E)$에 대하여 $j^\ast\overline{\beta}=\beta$인 $\overline{\beta}\in A_k(\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X))$를 잡고, $\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$의 universal quotient bundle을 $\mathcal{Q}$라 하자. $\overline{\beta}=\sum_{l=0}^e\zeta^l\cap q^\ast\alpha_l$이라 하면 $\mathcal{O}(1)$이 $E$ 위에서 trivial이므로 $\beta=j^\ast\overline{\beta}=p^\ast\alpha_0$이고, [명제 3](#prop3){: data-lid="wz141" }의 셋째 결과에 의하여 

$$0_E^!\beta=q_\ast(c_e(\mathcal{Q})\cap\overline{\beta})\tag{1}$$

이다. 가령 $\beta=[V]$이면 $\overline{\beta}$로 $V$의 closure의 class를 택할 수 있다. 

::: 명제 8
Rank $e$ vector bundle $p:E\rightarrow X$에 대하여 다음이 성립한다. 

1. Morphism $\varphi:X'\rightarrow X$에 대하여 $E'=E\times_XX'$이라 하고 $\varphi_E:E'\rightarrow E$를 projection이라 하자. $\varphi$가 proper이면 $0_E^!\varphi_{E\ast}\beta=\varphi_\ast0_{E'}^!\beta$이고, $\varphi$가 relative dimension $n$의 flat morphism이면 $0_{E'}^!\varphi_E^\ast\beta=\varphi^\ast0_E^!\beta$이다. 
2. $X$ 위의 vector bundle $\mathcal{F}$와 $\beta\in A_k(E)$에 대하여 $0_E^!(c_i(p^\ast\mathcal{F})\cap\beta)=c_i(\mathcal{F})\cap0_E^!\beta$이다. 
3. $\mathcal{E}$의 section $s$를 closed embedding $s:X\rightarrow E$로 보면, 임의의 $\alpha\in A_k(X)$에 대하여 $0_E^!s_\ast\alpha=c_e(\mathcal{E})\cap\alpha$이다. 특히 $0_E^!0_{E\ast}\alpha=c_e(\mathcal{E})\cap\alpha$이다. 
4. $e=1$이면 $0_E^!$은 effective Cartier divisor $0_E:X\rightarrow E$의 Gysin map과 같다. 
:::
::: 증명
1. $E'$의 projection을 $p':E'\rightarrow X'$이라 하자. $\varphi$가 proper이면 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="04w90" }에 의하여 $p^\ast\varphi_\ast=\varphi_{E\ast}p'^\ast$이고, $\varphi$가 flat이면 $\varphi_E^\ast p^\ast=p'^\ast\varphi^\ast$이다. 양쪽의 pullback들의 inverse를 취하면 된다. 
2. Chern class가 $p^\ast$와 교환한다는 것으로부터 얻어진다. 
3. $\alpha=[V]$라 하면 첫째 결과에 의하여 $X$를 $V$로 바꾸어 $X$가 variety이고 $\alpha=[X]$라 해도 된다. $p^\ast\mathcal{E}$는 $v\in E$에서의 값이 $v$ 자신인 tautological section $\tau$를 갖는다. Section $\tau-p^\ast s$를 생각하자. $\mathcal{E}$의 local trivialization에서 $E$의 fiber의 coordinate을 $t_1,\ldots,t_e$, $s=(s_1,\ldots,s_e)$라 하면 $\tau-p^\ast s$의 성분은 $t_l-s_l$이므로, 이는 regular section이고 그 zero scheme은 $s(X)$이다. 따라서 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="6q13i" }에 의하여 

    $$s_\ast[X]=c_e(p^\ast\mathcal{E})\cap[E]=p^\ast(c_e(\mathcal{E})\cap[X])$$

    이고, 여기에 $0_E^!$을 적용하면 된다. 
4. Zero section을 $D\subseteq E$라 하고 $\alpha=[V]\in A_k(X)$라 하면, $D$와 $p^{-1}(V)$의 교차는 $V$의 zero section으로의 image이고 이는 variety $p^{-1}(V)$의 effective Cartier divisor이다. 따라서 $D\cdot p^\ast[V]=[V]$이고, $D\cdot-$는 $p^\ast$의 inverse이다. 
:::

셋째 결과의 우변은 $s$에 의존하지 않는다. 실제로 $\lambda\in\mathbb{A}^1$에 대한 section $\lambda s$들은 $0_{E\ast}\alpha$와 $s_\ast\alpha$를 잇는 rational equivalence를 정의한다. 특히 $0_E^!0_{E\ast}\alpha=c_e(\mathcal{E})\cap\alpha$는 zero section의 self-intersection이 top Chern class로 주어진다는 것이다. 이를 localization sequence와 결합하면 zero section의 여집합의 Chow group을 얻는다. 

::: 따름정리 9
Rank $e$ vector bundle $p:E\rightarrow X$에서 zero section을 제외한 것을 $E^\circ$라 하고 $p^\circ:E^\circ\rightarrow X$를 $p$의 restriction이라 하자. 그럼 다음의 sequence 

$$A_k(X)\overset{c_e(\mathcal{E})\cap-}{\rightarrow}A_{k-e}(X)\overset{p^{\circ\ast}}{\rightarrow}A_k(E^\circ)\rightarrow0$$

은 exact이다. 
:::
::: 증명
Localization sequence $A_k(X)\overset{0_{E\ast}}{\rightarrow}A_k(E)\rightarrow A_k(E^\circ)\rightarrow0$에서 $A_k(E)$를 isomorphism $0_E^!$을 통해 $A_{k-e}(X)$와 identify하면 [명제 8](#prop8){: data-lid="jsecg" }의 셋째 결과에 의하여 첫 번째 homomorphism은 $c_e(\mathcal{E})\cap-$가 된다. 
:::

::: 예시 10
$n\geq1$, $d\geq1$에 대하여 $\mathbb{P}^n$ 위의 line bundle $\mathcal{O}(-d)$의 total space에서 zero section을 제외한 $n+1$차원 variety를 $L^\circ$라 하자. $c_1(\mathcal{O}(-d))\cap[L_k]=-d[L_{k-1}]$이므로 [따름정리 9](#cor9){: data-lid="orltk" }에 의하여 

$$A_k(L^\circ)\cong\begin{cases}\mathbb{Z}&\text{if $k=n+1$}\\\mathbb{Z}/d\mathbb{Z}&\text{if $1\leq k\leq n$}\\0&\text{otherwise}\end{cases}$$

이다. $1\leq k\leq n$일 때 generator는 $L_{k-1}$의 $L^\circ$에서의 preimage의 class이다. 

$d=1$이면 $L^\circ$는 $\mathbb{A}^{n+1}\setminus\{0\}$이다. $\mathbb{K}$의 characteristic이 $d$를 나누지 않으면, $v\mapsto v^{\otimes d}$는 $L^\circ$를 $\mathbb{A}^{n+1}\setminus\{0\}$을 $1$의 $d$제곱근들의 group $\mu_d$의 scalar 곱으로 나눈 quotient와 identify한다. 즉 $1\leq k\leq n$일 때 $A_k(\mathbb{A}^{n+1}\setminus\{0\})=0$이지만, 이 quotient의 $A_k$는 order가 $d$인 cyclic group이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
