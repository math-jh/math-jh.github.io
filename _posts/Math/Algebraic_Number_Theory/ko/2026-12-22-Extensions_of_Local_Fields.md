---
title: "국소체의 확대"
description: "Complete field의 finite extension으로 absolute value가 유일하게 확장된다는 것을 보이고, number field의 extension에서 place가 분해되는 방식을 completion으로 기술한다. Unramified, totally ramified, tamely ramified extension의 구조를 결정하고 Kummer extension의 ramification을 판정한다."
excerpt: "Absolute value의 확장, unramified와 totally ramified extension, Kummer extension의 ramification 판정"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/extensions_of_local_fields
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 9

published: false
---

Number field의 extension $\mathbb{L}/\mathbb{K}$에서 $\mathcal{O}_\mathbb{K}$의 prime ideal $\mathfrak{p}$는 일반적으로 여러 개의 prime ideal로 분해된다. 이번 글에서는 $\mathbb{K}$를 completion $\mathbb{K}_\mathfrak{p}$로 바꾸면 이들 prime ideal 각각이 하나의 field extension에 대응되고, 각각의 extension에서는 분해가 일어나지 않아 ramification index와 residue degree만이 남는다는 것을 보인다. 그 후 이렇게 얻어지는 extension들의 구조를 살펴보고, 이를 이용하여 $\mathbb{K}(\sqrt[n]{a})$에서 어떤 place가 ramified인지를 판정한다. 

## Absolute value의 확장

Field $\mathbb{K}$가 discrete absolute value $\lvert-\rvert$에 대하여 complete라 하고, $A$와 $\mathfrak{p}$를 그 valuation ring과 maximal ideal이라 하자. $A$는 DVR이므로 Dedekind domain이고, 앞선 글들의 결과를 $A$에 적용할 수 있다. 

::: 정리 1
$\mathbb{K}$가 위와 같고 $\mathbb{L}/\mathbb{K}$가 degree $n$의 finite separable extension이라 하자. $\mathbb{L}$에서의 $A$의 integral closure를 $B$라 하면 다음이 성립한다. 

1. $B$는 DVR이다. 즉 $\mathfrak{p}$ 위에 있는 $B$의 prime ideal $\mathfrak{P}$는 유일하고, 따라서 $n=e(\mathfrak{P}\mid \mathfrak{p})f(\mathfrak{P}\mid \mathfrak{p})$이다. 
2. $\lvert-\rvert$를 확장하는 $\mathbb{L}$ 위의 absolute value가 유일하게 존재하고, 이는 다음의 식

    $$\lvert x\rvert=\lvert N_{\mathbb{L}/\mathbb{K}}(x)\rvert^{1/n}$$

    으로 주어진다. 
3. $\mathbb{L}$은 이 absolute value에 대하여 complete이고, 그 valuation ring은 $B$이다. 
:::
::: 증명
1. [§수체와 정수환, ⁋정리 8](/ko/math/algebraic_number_theory/number_fields#thm8){: data-lid="gcpkg" }에 의하여 $B$는 rank $n$의 free $A$-module이고, $A$는 $\mathfrak{p}$에 대하여 complete ring이므로 ([§Valuation과 완비화, ⁋명제 6](/ko/math/algebraic_number_theory/valuations_and_completions#prop6){: data-lid="t4bwc" }) $B\cong\varprojlim_kB/\mathfrak{p}^kB$이다. $\mathfrak{p}B=\prod_{i=1}^g \mathfrak{P}_i^{e_i}$라 하면 [\[환론\] §중국인의 나머지정리, ⁋명제 6](/ko/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="fs8p8" }에 의하여 

    $$B\cong\varprojlim_kB/\mathfrak{p}^kB\cong\varprojlim_k\prod_{i=1}^gB/\mathfrak{P}_i^{ke_i}\cong\prod_{i=1}^g\varprojlim_kB/\mathfrak{P}_i^{ke_i}$$

    이다. 우변의 각각의 인수는 $0$이 아닌 ring이고 $B$는 integral domain이므로 $g=1$이다. 따라서 Dedekind domain $B$는 nonzero prime ideal을 하나만 가지므로 DVR이고, 마지막 식은 [§소 아이디얼의 분해, ⁋정리 3](/ko/math/algebraic_number_theory/factorization_of_primes#thm3){: data-lid="uf2jr" }이다. 
2. $e=e(\mathfrak{P}\mid \mathfrak{p})$, $f=f(\mathfrak{P}\mid \mathfrak{p})$라 하고, $0<c<1$에 대하여 $\mathbb{K}$에서 $\lvert a\rvert=c^{v_\mathfrak{p}(a)}$라 하자. $a\in \mathbb{K}^\times$에 대하여 $v_\mathfrak{P}(a)=e\cdot v_\mathfrak{p}(a)$이므로, $x\in \mathbb{L}^\times$에 대하여 $\lvert x\rvert=c^{v_\mathfrak{P}(x)/e}$로 정의한 것은 $\mathbb{K}$의 absolute value를 확장하는 absolute value이다. 한편 [§Different와 분기, ⁋명제 3](/ko/math/algebraic_number_theory/different_and_ramification#prop3){: data-lid="gsdt7" }의 둘째 결과에 의하여 $v_\mathfrak{p}(N_{\mathbb{L}/\mathbb{K}}(x))=f\cdot v_\mathfrak{P}(x)$이고 $n=ef$이므로 주어진 식이 성립한다. 

    이제 $\lvert-\rvert'$가 $\lvert-\rvert$의 임의의 확장이라 하자. [§Valuation과 완비화, ⁋명제 2](/ko/math/algebraic_number_theory/valuations_and_completions#prop2){: data-lid="oxvr3" }에 의하여 이는 nonarchimedean이고, 그 valuation ring $\mathcal{O}'$은 $A$를 포함하며 integrally closed이므로 ([\[가환대수학\] §인자, ⁋명제 6](/ko/math/commutative_algebra/divisors#prop6){: data-lid="qovdg" }) $B\subseteq \mathcal{O}'$이다. $\mathcal{O}'$의 maximal ideal과 $B$의 교집합은 $\mathfrak{p}$를 포함하는 prime ideal이므로 $\mathfrak{P}$이고, 따라서 $B^\times$의 원소들은 $\lvert-\rvert'$에 대하여 absolute value $1$을 갖는다. 그럼 $\mathfrak{P}=(\Pi)$에 대하여 $\lvert x\rvert'=\lvert\Pi\rvert'^{v_\mathfrak{P}(x)}$이고, $\mathbb{K}$의 원소에서의 값으로부터 $\lvert\Pi\rvert'^e=c$이므로 $\lvert-\rvert'=\lvert-\rvert$이다. 
3. 둘째 결과의 식에서 $\lvert x\rvert\leq 1$인 것과 $v_\mathfrak{P}(x)\geq 0$인 것이 동치이므로 valuation ring은 $B$이다. $\mathfrak{p}^kB=\mathfrak{P}^{ke}$이므로 $B\cong\varprojlim_kB/\mathfrak{P}^k$이고, 따라서 $B$의 Cauchy sequence는 $B$에서 수렴한다. $\mathbb{L}$의 Cauchy sequence는 bounded이므로 적당한 $\Pi^m$을 곱하면 $B$의 수열이 되고, 따라서 역시 수렴한다. 
:::

Archimedean인 경우에도 같은 결론이 성립한다. $\mathbb{C}/\mathbb{R}$에서 $\lvert z\rvert=\lvert N_{\mathbb{C}/\mathbb{R}}(z)\rvert^{1/2}$이고, 이것이 $\mathbb{R}$의 절댓값의 유일한 확장이라는 것은 [§Valuation과 완비화, ⁋정리 9](/ko/math/algebraic_number_theory/valuations_and_completions#thm9){: data-lid="t7wop" }의 증명에서 보인 것이다. 

[정리 1](#thm1){: data-lid="nukqq" }의 유일성에 의하여, $\mathbb{L}$에서 $\mathbb{L}'$로의 임의의 $\mathbb{K}$-isomorphism $\sigma$는 absolute value를 보존한다. $x\mapsto \lvert\sigma(x)\rvert$ 또한 $\mathbb{K}$의 absolute value를 확장하기 때문이다. 특히 $\mathbb{K}$ 위에서 conjugate인 두 원소는 같은 absolute value를 갖는다. 

::: 정의 2
Discrete absolute value에 대하여 complete이고 residue field가 finite field인 field를 *local field*라 부른다. Local field의 finite separable extension $\mathbb{L}/\mathbb{K}$에 대하여, [정리 1](#thm1){: data-lid="5qo7b" }의 $e(\mathfrak{P}\mid \mathfrak{p})$와 $f(\mathfrak{P}\mid \mathfrak{p})$를 각각 $e(\mathbb{L}/\mathbb{K})$, $f(\mathbb{L}/\mathbb{K})$로 적는다. 
:::

[정리 1](#thm1){: data-lid="xm3t2" }에 의하여 이 때 $\mathbb{L}$ 또한 local field이다. Number field $\mathbb{K}$의 finite place에서의 completion $\mathbb{K}_\mathfrak{p}$는 local field이다. ([§Valuation과 완비화, ⁋정리 9](/ko/math/algebraic_number_theory/valuations_and_completions#thm9){: data-lid="3t1n7" } 이후의 논의) 문헌에 따라서는 $\mathbb{R}$과 $\mathbb{C}$도 local field에 포함시키지만, 이 글에서는 이들을 따로 다룬다. 

## Place의 분해

이제 number field의 extension $\mathbb{L}/\mathbb{K}$를 생각하자. $\mathbb{L}$의 place $w$를 정의하는 absolute value를 $\mathbb{K}$로 제한한 것이 $\mathbb{K}$의 place $v$를 정의할 때, $w$가 $v$ *위에 있다*고 말하고 $w\mid v$로 적는다. $v$가 $\mathfrak{p}$로 주어지는 finite place라면 $w\mid v$인 것은 $w$가 $\mathfrak{p}$ 위에 있는 prime ideal로 주어지는 것과 동치이다. $w\mid v$일 때 $\mathbb{L}_w$에서의 $\mathbb{K}$의 closure는 $\mathbb{K}_v$이므로 $\mathbb{K}_v\subseteq \mathbb{L}_w$이다. 

::: 정리 3
Number field의 extension $\mathbb{L}/\mathbb{K}$와 $\mathbb{K}$의 place $v$에 대하여, $v$ 위에 있는 $\mathbb{L}$의 place는 유한히 많고 다음의 homomorphism

$$\mathbb{L}\otimes_\mathbb{K}\mathbb{K}_v\rightarrow\prod_{w\mid v}\mathbb{L}_w,\qquad x\otimes a\mapsto(ax)_w$$

은 $\mathbb{K}_v$-algebra isomorphism이다. 또, $\mathbb{L}=\mathbb{K}(\theta)$이고 $\theta$의 $\mathbb{K}$ 위에서의 minimal polynomial이 $f$라면, $v$ 위에 있는 place $w$들은 $f$의 $\mathbb{K}_v[\x]$에서의 서로 다른 monic irreducible factor $f_w$들과 일대일로 대응되고 $\mathbb{L}_w=\mathbb{K}_v(\theta)\cong \mathbb{K}_v[\x]/(f_w)$이다. 
:::
::: 증명
$f$는 separable이므로 $\mathbb{K}_v[\x]$에서 서로 다른 monic irreducible polynomial들의 곱 $f=f_1\cdots f_g$이고, 

$$\mathbb{L}\otimes_\mathbb{K}\mathbb{K}_v\cong \mathbb{K}_v[\x]/(f)\cong\prod_{i=1}^g\mathbb{E}_i,\qquad \mathbb{E}_i=\mathbb{K}_v[\x]/(f_i)$$

이다. $\mathbb{E}_i$는 $\mathbb{K}_v$의 finite extension이므로 [정리 1](#thm1){: data-lid="2115d" }과 그 직후의 논의에 의하여 $\mathbb{K}_v$의 absolute value의 유일한 확장을 갖고 이에 대하여 complete이다. 이를 homomorphism $\mathbb{L}\rightarrow \mathbb{E}_i$, $\theta\mapsto \x$를 통해 $\mathbb{L}$로 제한하면 $v$ 위에 있는 place $w_i$를 얻는다. $\mathbb{E}_i$에서의 $\mathbb{L}$의 closure는 $\mathbb{K}_v$와 $\theta$의 image를 포함하는 field이므로 $\mathbb{E}_i$ 전체이고, 따라서 $\mathbb{L}_{w_i}=\mathbb{E}_i$이다. 

이제 $i\mapsto w_i$가 전단사임을 보이면 충분하다. $w_i=w_j$라면 $\theta$를 $\theta$로 보내는 $\mathbb{K}_v$-isomorphism $\mathbb{L}_{w_i}\cong \mathbb{L}_{w_j}$가 존재하므로 $\theta$의 $\mathbb{K}_v$ 위에서의 minimal polynomial이 같고, 따라서 $i=j$이다. 임의의 $w\mid v$에 대하여, $\mathbb{L}_w$에서 $\theta$는 $f$의 해이므로 어떤 $f_i$의 해이고 $\mathbb{K}_v(\theta)\subseteq \mathbb{L}_w$는 $\mathbb{E}_i$와 isomorphic하다. 확장의 유일성에 의하여 $\mathbb{L}_w$의 absolute value를 $\mathbb{K}_v(\theta)$로 제한한 것은 $\mathbb{E}_i$의 absolute value와 같으므로 $w=w_i$이다. 
:::

$v$가 $\mathfrak{p}$, $w$가 $\mathfrak{P}$로 주어지는 finite place인 경우를 살펴보자. $\mathbb{K}_v$와 $\mathbb{L}_w$의 residue field는 각각 $\mathcal{O}_\mathbb{K}/\mathfrak{p}$와 $\mathcal{O}_\mathbb{L}/\mathfrak{P}$이고, $\mathbb{K}_v$의 uniformizer는 $\mathfrak{p}(\mathcal{O}_\mathbb{K})_\mathfrak{p}$의 generator로 택할 수 있다. ([§Valuation과 완비화, ⁋명제 6](/ko/math/algebraic_number_theory/valuations_and_completions#prop6){: data-lid="d1xxd" }) 이를 $\mathfrak{P}$로 나눌 수 있는 횟수는 $e(\mathfrak{P}\mid \mathfrak{p})$이므로 다음의 식

$$e(\mathbb{L}_w/\mathbb{K}_v)=e(\mathfrak{P}\mid \mathfrak{p}),\qquad f(\mathbb{L}_w/\mathbb{K}_v)=f(\mathfrak{P}\mid \mathfrak{p})\tag{1}$$

이 성립한다. 즉 ramification index와 residue degree는 completion에서 계산할 수 있고, $[\mathbb{L}:\mathbb{K}]=\sum_{w\mid v}[\mathbb{L}_w:\mathbb{K}_v]$는 [§소 아이디얼의 분해, ⁋정리 3](/ko/math/algebraic_number_theory/factorization_of_primes#thm3){: data-lid="n7sxp" }의 식이 된다. 

::: 따름정리 4
$\mathbb{L}/\mathbb{K}$와 $v$가 위와 같다 하고 $x\in \mathbb{L}$이라 하자. 그럼 

$$N_{\mathbb{L}/\mathbb{K}}(x)=\prod_{w\mid v}N_{\mathbb{L}_w/\mathbb{K}_v}(x),\qquad \tr_{\mathbb{L}/\mathbb{K}}(x)=\sum_{w\mid v}\tr_{\mathbb{L}_w/\mathbb{K}_v}(x)$$

이고, normalized absolute value에 대하여 $\prod_{w\mid v}\lVert x\rVert_w=\lVert N_{\mathbb{L}/\mathbb{K}}(x)\rVert_v$이다. 
:::
::: 증명
$x$를 곱하는 $\mathbb{K}$-linear map의 행렬은 $\mathbb{L}\otimes_\mathbb{K}\mathbb{K}_v$에서 $x$를 곱하는 $\mathbb{K}_v$-linear map의 행렬과 같으므로 앞의 두 식은 [정리 3](#thm3){: data-lid="kxvo3" }과 [\[다중선형대수학\] §노름과 대각합, ⁋명제 2](/ko/math/multilinear_algebra/norms_and_traces#prop2){: data-lid="qu3we" }의 결과이다. 따라서 $\lVert x\rVert_w=\lVert N_{\mathbb{L}_w/\mathbb{K}_v}(x)\rVert_v$를 보이면 충분하다. $w$가 $\mathfrak{P}$로 주어지는 finite place라면 [§Different와 분기, ⁋명제 3](/ko/math/algebraic_number_theory/different_and_ramification#prop3){: data-lid="7h3qh" }에 의하여 $v_\mathfrak{p}(N_{\mathbb{L}_w/\mathbb{K}_v}(x))=f(\mathfrak{P}\mid \mathfrak{p})v_\mathfrak{P}(x)$이고 $\mathfrak{N}(\mathfrak{P})=\mathfrak{N}(\mathfrak{p})^{f(\mathfrak{P}\mid \mathfrak{p})}$이므로 성립한다. Infinite place의 경우 $\mathbb{L}_w=\mathbb{K}_v$이면 자명하고, $\mathbb{L}_w=\mathbb{C}$, $\mathbb{K}_v=\mathbb{R}$이면 $\lVert x\rVert_w=\lvert x\rvert^2=\lvert N_{\mathbb{C}/\mathbb{R}}(x)\rvert$이다. 
:::

Infinite place에 대해서도 ramification을 정의해 두면 finite place와 함께 다룰 수 있다. 

::: 정의 5
Number field의 extension $\mathbb{L}/\mathbb{K}$와 $\mathbb{K}$의 infinite place $v$, 그 위에 있는 $\mathbb{L}$의 place $w$에 대하여 

$$e(w\mid v)=[\mathbb{L}_w:\mathbb{K}_v],\qquad f(w\mid v)=1$$

로 정의한다. $e(w\mid v)=2$인 경우, 즉 $v$가 real place이고 $w$가 complex place인 경우 $w$가 $v$ 위에서 *ramified*라 하고, 그렇지 않은 경우 *unramified*라 한다. $v$ 위에 있는 모든 place가 unramified이면 $v$가 $\mathbb{L}$에서 unramified라 하고, 그렇지 않으면 ramified라 한다. 
:::

$w$가 $v$ 위에 있는 finite place인 경우에는 식 (1)의 값을 $e(w\mid v)$, $f(w\mid v)$로 적는다. 그럼 임의의 place $v$에 대하여 $[\mathbb{L}:\mathbb{K}]=\sum_{w\mid v}e(w\mid v)f(w\mid v)$이고, $[\mathbb{L}_w:\mathbb{K}_v]=1$이 모든 $w\mid v$에 대하여 성립할 때 $v$가 $\mathbb{L}$에서 *split completely*한다고 말한다. 문헌에 따라서는 $\mathbb{C}/\mathbb{R}$을 $e=1$, $f=2$인 unramified extension으로 보기도 하지만, class field theory에서는 위의 정의가 편리하다. 

::: 예시 6
$\mathbb{K}=\mathbb{Q}$, $\mathbb{L}=\mathbb{Q}(\theta)$, $\theta=\sqrt[3]{2}$라 하자. $\x^3-2$는 $\mathbb{R}$에서 일차식과 irreducible 이차식의 곱이므로 $\mathbb{L}\otimes_\mathbb{Q}\mathbb{R}\cong \mathbb{R}\times \mathbb{C}$이고, $\mathbb{Q}$의 infinite place는 $\mathbb{L}$에서 ramified이다. 

$\mathbb{F}_5[\x]$에서 $\x^3-2$는 $\x+2$와 irreducible polynomial $\x^2-2\x-1$의 곱이므로 ([§소 아이디얼의 분해, ⁋예시 7](/ko/math/algebraic_number_theory/factorization_of_primes#ex7){: data-lid="a5jny" }) $5$ 위에는 두 place가 있고, 이들의 residue degree는 $1$과 $2$이다. 따라서 $\mathbb{L}\otimes_\mathbb{Q}\mathbb{Q}_5\cong \mathbb{Q}_5\times \mathbb{E}$이고 $\mathbb{E}$는 $\mathbb{Q}_5$의 quadratic extension이다. 즉 $2$는 $\mathbb{Q}_5$에서 세제곱근을 정확히 하나 갖는다. $2$와 $3$은 $\mathbb{L}$에서 totally ramified이므로 $\x^3-2$는 $\mathbb{Q}_2[\x]$와 $\mathbb{Q}_3[\x]$에서 irreducible이다. 
:::

## Unramified extension

Local field의 finite separable extension $\mathbb{L}/\mathbb{K}$가 $e(\mathbb{L}/\mathbb{K})=1$을 만족하면 *unramified*라 하고, $f(\mathbb{L}/\mathbb{K})=1$을 만족하면 *totally ramified*라 하자. Finite field는 perfect이므로 이는 [§소 아이디얼의 분해, ⁋정의 1](/ko/math/algebraic_number_theory/factorization_of_primes#def1){: data-lid="4vw89" }과 일치한다. Unramified extension은 residue field의 extension으로 완전히 결정된다. 

::: 보조정리 7
Local field $\mathbb{K}$의 residue field의 characteristic이 $p$라 하자. $g\in A[\x]$가 monic이고 residue field에서의 image $\overline{g}$가 중근을 갖지 않는다면, $g$의 임의의 해 $\theta$에 대하여 $\mathbb{K}(\theta)/\mathbb{K}$는 unramified이고 $\mathbb{K}(\theta)$의 residue field는 $\theta$의 image로 생성된다. 특히 $p\nmid m$이라면 primitive $m$-th root of unity $\zeta_m$에 대하여 $\mathbb{K}(\zeta_m)/\mathbb{K}$는 unramified이다. 
:::
::: 증명
$\theta$의 $\mathbb{K}$ 위에서의 minimal polynomial $h$는 $A[\x]$에 속하고 ([§수체와 정수환, ⁋명제 2](/ko/math/algebraic_number_theory/number_fields#prop2){: data-lid="c0qwu" }) $g$를 나눈다. $\overline{h}$ 또한 중근을 갖지 않으므로 $\Delta(h)$는 $A$의 unit이고, [§소 아이디얼의 분해, ⁋따름정리 6](/ko/math/algebraic_number_theory/factorization_of_primes#cor6){: data-lid="taubw" }에 의하여 $\mathbb{K}(\theta)$의 valuation ring은 $A[\theta]$이며 $\mathbb{K}(\theta)/\mathbb{K}$는 unramified이다. 마지막 주장은 $g=\x^m-1$에 이를 적용한 것이다. 
:::

::: 정리 8
Residue field가 $\mathbb{F}_q$인 local field $\mathbb{K}$와 그 algebraic closure $\overline{\mathbb{K}}$를 고정하자. 그럼 다음이 성립한다. 

1. 임의의 $m\geq 1$에 대하여 $\overline{\mathbb{K}}$는 $\mathbb{K}$의 degree $m$ unramified extension을 정확히 하나 포함하고, 이는 $\mathbb{K}_{(m)}=\mathbb{K}(\zeta_{q^m-1})$이다. 
2. $\mathbb{K}_{(m)}/\mathbb{K}$는 Galois extension이고, residue field로의 action은 다음의 isomorphism

    $$\Gal(\mathbb{K}_{(m)}/\mathbb{K})\cong\Gal(\mathbb{F}_{q^m}/\mathbb{F}_q)$$

    을 정의한다. 특히 이는 order $m$의 cyclic group이다. 
3. $\overline{\mathbb{K}}$에 포함된 $\mathbb{K}$의 finite separable extension $\mathbb{L}$에 대하여, $\mathbb{K}_{(m)}\subseteq \mathbb{L}$인 것과 $m\mid f(\mathbb{L}/\mathbb{K})$인 것이 동치이다. 또, $f=f(\mathbb{L}/\mathbb{K})$라 하면 $\mathbb{L}/\mathbb{K}_{(f)}$는 totally ramified이다. 
:::
::: 증명
$\zeta=\zeta_{q^m-1}$이라 하자. $q^m-1$은 $q$와 서로소이므로 [보조정리 7](#lem7){: data-lid="jk719" }에 의하여 $\mathbb{K}_{(m)}/\mathbb{K}$는 unramified이고 그 residue field는 $\mathbb{F}_q(\overline{\zeta})$이다. $\x^{q^m-1}-1$은 $\mathbb{F}_q$의 algebraic closure에서도 중근을 갖지 않으므로 $\overline{\zeta}$의 order는 정확히 $q^m-1$이고, 따라서 $\mathbb{F}_q(\overline{\zeta})=\mathbb{F}_{q^m}$이다. 즉 $[\mathbb{K}_{(m)}:\mathbb{K}]=f(\mathbb{K}_{(m)}/\mathbb{K})=m$이다. 

$\mathbb{K}_{(m)}$은 separable polynomial $\x^{q^m-1}-1$의 splitting field이므로 $\mathbb{K}$의 Galois extension이다. $\sigma\in\Gal(\mathbb{K}_{(m)}/\mathbb{K})$는 valuation ring과 maximal ideal을 보존하므로 residue field에 작용하고, $\sigma(\zeta)=\zeta^a$는 $\overline{\zeta}^a$에 의해 결정되므로 이 action이 정의하는 homomorphism은 단사이다. 양쪽의 order가 모두 $m$이므로 이는 isomorphism이고, 우변은 cyclic이다. ([\[체론\] §갈루아 이론의 기본정리, ⁋예시 5](/ko/math/field_theory/fundamental_theorem_of_galois_theory#ex5){: data-lid="vvgmy" }) 

셋째 결과를 보이자. $\mathbb{K}_{(m)}\subseteq \mathbb{L}$이라면 $m=f(\mathbb{K}_{(m)}/\mathbb{K})$는 $f$를 나눈다. 거꾸로 $m\mid f$라 하자. $q^m-1$은 $q^f-1$을 나누므로 $\x^{q^m-1}-1$은 $\mathbb{L}$의 residue field $\mathbb{F}_{q^f}$에서 서로 다른 일차식의 곱이고, [\[가환대수학\] §완비화의 성질들, ⁋정리 7](/ko/math/commutative_algebra/properties_of_completion#thm7){: data-lid="56xzf" }에 의하여 그 해는 모두 $\mathbb{L}$에 속한다. 따라서 $\mathbb{K}_{(m)}\subseteq \mathbb{L}$이다. 특히 $\mathbb{K}_{(f)}\subseteq \mathbb{L}$이고, $f(\mathbb{L}/\mathbb{K}_{(f)})=f/f=1$이다. 

마지막으로 $\mathbb{L}/\mathbb{K}$가 degree $m$의 unramified extension이라면 $f(\mathbb{L}/\mathbb{K})=m$이므로 $\mathbb{K}_{(m)}\subseteq \mathbb{L}$이고, degree가 같으므로 $\mathbb{L}=\mathbb{K}_{(m)}$이다. 
:::

가령 $\mathbb{Q}_2$의 quadratic unramified extension은 $\mathbb{Q}_2(\zeta_3)=\mathbb{Q}_2(\sqrt{-3})$이다. $\mathbb{K}_{(m)}/\mathbb{K}$의 임의의 subextension은 다시 unramified이고, 셋째 결과에 의하여 $\mathbb{K}_{(l)}\subseteq \mathbb{K}_{(m)}$인 것은 $l\mid m$인 것과 동치이다. 

::: 따름정리 9
다음이 성립한다. 

1. Local field $\mathbb{K}$의 finite separable extension들 $\mathbb{L},\mathbb{L}'\subseteq\overline{\mathbb{K}}$에 대하여, $\mathbb{L}/\mathbb{K}$가 unramified라면 $\mathbb{L}\mathbb{L}'/\mathbb{L}'$ 또한 unramified이다. 만일 $\mathbb{L}'/\mathbb{K}$ 또한 unramified라면 $\mathbb{L}\mathbb{L}'/\mathbb{K}$도 unramified이다. 
2. Number field $\mathbb{K}$의 finite extension들 $\mathbb{L},\mathbb{L}'\subseteq\overline{\mathbb{K}}$와 $\mathbb{K}$의 place $v$에 대하여, $v$가 $\mathbb{L}$에서 unramified라면 $v$ 위에 있는 $\mathbb{L}'$의 모든 place는 $\mathbb{L}\mathbb{L}'$에서 unramified이다. 만일 $v$가 $\mathbb{L}'$에서도 unramified라면 $v$는 $\mathbb{L}\mathbb{L}'$에서 unramified이다. 
:::
::: 증명
1. [정리 8](#thm8){: data-lid="bvuy7" }에 의하여 $\mathbb{L}=\mathbb{K}(\zeta_m)$, $m=q^{[\mathbb{L}:\mathbb{K}]}-1$이므로, 첫째 주장은 $\mathbb{L}\mathbb{L}'=\mathbb{L}'(\zeta_m)$에 [보조정리 7](#lem7){: data-lid="3ct0b" }을 적용한 것이다. 둘째 주장은 $e(\mathbb{L}\mathbb{L}'/\mathbb{K})=e(\mathbb{L}\mathbb{L}'/\mathbb{L}')e(\mathbb{L}'/\mathbb{K})$에서 나온다. 
2. $\mathbb{M}=\mathbb{L}\mathbb{L}'$의 place $u\mid v$에 대하여 $u$ 아래에 있는 $\mathbb{L}$과 $\mathbb{L}'$의 place를 $w,w'$라 하자. [정리 3](#thm3){: data-lid="nmwvu" }에 의하여 $\mathbb{M}_u$는 $\mathbb{K}_v$에 $\mathbb{M}$의 원소들을 추가한 것이므로 $\mathbb{M}_u=\mathbb{L}_w\mathbb{L}'_{w'}$이고, finite place의 경우 첫째 결과를 적용하면 된다. Infinite place의 경우 $\mathbb{L}_w=\mathbb{K}_v$이므로 $\mathbb{M}_u=\mathbb{L}'_{w'}$이다. 
:::

## Totally ramified extension

이제 반대로 residue field가 변하지 않는 경우를 살펴보자. Local field $\mathbb{K}$의 valuation ring을 $A$, maximal ideal을 $\mathfrak{p}$라 하자. Monic polynomial $\x^n+a_{n-1}\x^{n-1}+\cdots+a_0\in A[\x]$이 모든 $i$에 대하여 $a_i\in \mathfrak{p}$이고 $a_0\not\in \mathfrak{p}^2$일 때 이를 *Eisenstein polynomial*이라 부른다. 

::: 명제 10
Local field의 degree $n$ finite separable extension $\mathbb{L}/\mathbb{K}$와 $\mathbb{L}$의 valuation ring $B$에 대하여 다음이 성립한다. 

1. $\mathbb{L}/\mathbb{K}$가 totally ramified라면 $B$의 임의의 uniformizer $\Pi$에 대하여 $B=A[\Pi]$이고, $\Pi$의 minimal polynomial은 degree $n$의 Eisenstein polynomial이다. 
2. 거꾸로 $\mathbb{L}=\mathbb{K}(\Pi)$이고 $\Pi$가 degree $m$의 Eisenstein polynomial의 해라면, $n=m$이고 $\mathbb{L}/\mathbb{K}$는 totally ramified이며 $\Pi$는 $B$의 uniformizer이다. 
:::
::: 증명
$\mathfrak{P}$를 $B$의 maximal ideal이라 하고 $e=e(\mathbb{L}/\mathbb{K})$라 하자. $a\in \mathbb{K}^\times$에 대하여 $v_\mathfrak{P}(a)=e\cdot v_\mathfrak{p}(a)$이다. 

1. $e=n$이므로, 모두 $0$은 아닌 $c_0,\ldots,c_{n-1}\in \mathbb{K}$에 대하여 $0$이 아닌 $c_i\Pi^i$들의 $v_\mathfrak{P}$는 modulo $n$에 대하여 $i$와 합동이고 따라서 서로 다르다. 그럼 

    $$v_\mathfrak{P}\left(\sum_{i=0}^{n-1}c_i\Pi^i\right)=\min_i\bigl(n\cdot v_\mathfrak{p}(c_i)+i\bigr)$$

    이고, 특히 $1,\Pi,\ldots,\Pi^{n-1}$은 $\mathbb{K}$ 위에서 일차독립이므로 $\mathbb{L}$의 basis이다. 이 합이 $B$에 속하는 것은 모든 $i$에 대하여 $n\cdot v_\mathfrak{p}(c_i)+i\geq 0$인 것, 즉 $c_i\in A$인 것과 동치이므로 $B=A[\Pi]$이다. $\Pi$의 conjugate들은 모두 $\Pi$와 같은 absolute value를 가지므로, $\Pi$의 minimal polynomial의 최고차항을 제외한 계수들은 모두 absolute value가 $1$보다 작다. 또 상수항은 $\pm N_{\mathbb{L}/\mathbb{K}}(\Pi)$이고 $v_\mathfrak{p}(N_{\mathbb{L}/\mathbb{K}}(\Pi))=f(\mathbb{L}/\mathbb{K})v_\mathfrak{P}(\Pi)=1$이다. 
2. $\Pi^m=-\sum_{i=0}^{m-1}a_i\Pi^i$라 하자. $\Pi$는 $A$ 위에서 integral이고 우변은 $\mathfrak{P}$에 속하므로 $v_\mathfrak{P}(\Pi)\geq 1$이다. 그럼 $i\geq 1$에 대하여 $v_\mathfrak{P}(a_i\Pi^i)\geq e+1$이고 $v_\mathfrak{P}(a_0)=e$이므로 $m\cdot v_\mathfrak{P}(\Pi)=e$이다. 그런데 $e\leq n\leq m$이므로 $v_\mathfrak{P}(\Pi)=1$이고 $e=n=m$이다. 
:::

특히 separable Eisenstein polynomial은 $\mathbb{K}[\x]$에서 irreducible이다. Residue field의 characteristic이 $e(\mathbb{L}/\mathbb{K})$를 나누지 않는 경우 $\mathbb{L}/\mathbb{K}$를 *tamely ramified*, 그렇지 않은 경우 *wildly ramified*라 하자. 이는 [§Different와 분기, ⁋정리 7](/ko/math/algebraic_number_theory/different_and_ramification#thm7){: data-lid="bnrgr" } 직후의 정의와 같다. Totally ramified extension이 tamely ramified라면 그 minimal polynomial은 가장 간단한 꼴로 택할 수 있다. 

::: 정리 11
Local field $\mathbb{K}$의 residue field의 characteristic이 $p$이고 $p\nmid n$이라 하자. Degree $n$의 finite extension $\mathbb{L}/\mathbb{K}$가 totally ramified인 것은, $\mathbb{K}$의 적당한 uniformizer $\pi$에 대하여 $\mathbb{L}=\mathbb{K}(\sqrt[n]{\pi})$인 것과 동치이다. 
:::
::: 증명
$\x^n-\pi$는 Eisenstein polynomial이고 $p\nmid n$이므로 separable이다. 따라서 한쪽 방향은 [명제 10](#prop10){: data-lid="pzwv1" }에서 나온다. 

거꾸로 $\mathbb{L}/\mathbb{K}$가 totally ramified라 하고, $\mathbb{L}$과 $\mathbb{K}$의 uniformizer $\Pi,\pi_0$을 택하자. ($p\nmid n$이므로 $\mathbb{L}/\mathbb{K}$는 separable이다.) $e(\mathbb{L}/\mathbb{K})=n$이므로 $\Pi^n=u\pi_0$인 $u\in B^\times$가 존재하고, 두 field의 residue field가 같으므로 $u\equiv a\pmod{\mathfrak{P}}$인 $a\in A^\times$가 존재한다. 그럼 $u/a\in 1+\mathfrak{P}$이고, $\x^n-u/a$는 residue field에서 중근이 아닌 해 $1$을 가지므로 Hensel의 보조정리에 의하여 $w^n=u/a$인 $w\in B^\times$가 존재한다. 이제 $\pi=a\pi_0$이라 하면 $(\Pi/w)^n=\pi$이고, $\x^n-\pi$는 irreducible이므로 $[\mathbb{K}(\Pi/w):\mathbb{K}]=n$, 즉 $\mathbb{L}=\mathbb{K}(\Pi/w)$이다. 
:::

이를 [정리 8](#thm8){: data-lid="qfu7u" }과 합치면, 임의의 tamely ramified extension $\mathbb{L}/\mathbb{K}$는 $\mathbb{K}_{(f)}$에 그 uniformizer의 $e$제곱근을 추가하여 얻어진다. 

::: 예시 12
소수 $p$와 $\zeta=\zeta_{p^r}$에 대하여, [§이차체와 원분체, ⁋명제 3](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#prop3){: data-lid="2whfx" }에 의하여 $p$는 $\mathbb{Q}(\zeta)$에서 totally ramified이므로 $\mathbb{Q}_p(\zeta)/\mathbb{Q}_p$는 degree $\varphi(p^r)$의 totally ramified extension이고 $1-\zeta$는 uniformizer이다. $\varphi(p^r)=p^{r-1}(p-1)$이므로 이는 $r=1$일 때 tamely ramified이고, $r\geq 2$일 때 wildly ramified이다. 

$r=1$이고 $p$가 홀수일 때 [정리 11](#thm11){: data-lid="naqqx" }의 uniformizer를 구하자. $\lambda=1-\zeta$라 하면 $p=\prod_{i=1}^{p-1}(1-\zeta^i)$이고 $(1-\zeta^i)/\lambda=1+\zeta+\cdots+\zeta^{i-1}\equiv i\pmod{\lambda}$이다. $\mathbb{F}_p^\times$의 모든 원소의 곱은 $-1$이므로 

$$\frac{p}{\lambda^{p-1}}\equiv(p-1)!\equiv-1\pmod{\lambda}\tag{2}$$

이고, $-p/\lambda^{p-1}\in 1+(\lambda)$는 $\mathbb{Q}_p(\zeta)$에서 $p-1$제곱이다. 따라서 $\mathbb{Q}_p(\zeta_p)=\mathbb{Q}_p(\sqrt[p-1]{-p})$이다. 가령 $p=3$이면 $\mathbb{Q}_3(\zeta_3)=\mathbb{Q}_3(\sqrt{-3})$이고, 이는 $\mathbb{Q}(\zeta_3)=\mathbb{Q}(\sqrt{-3})$이라는 것과 일치한다. 
:::

## Kummer extension의 ramification

Number field $\mathbb{K}$가 primitive $n$-th root of unity를 포함하면, $\mathbb{K}$의 Galois extension 중 Galois group이 order가 $n$의 약수인 cyclic group인 것은 모두 $\mathbb{K}(\sqrt[n]{a})$의 꼴이다. ([\[체론\] §거듭제곱근 가해성, ⁋명제 5](/ko/math/field_theory/solvability_by_radicals#prop5){: data-lid="9eftd" }) 이러한 extension의 ramification을 $a$로부터 읽어내자. $\mathfrak{p}$가 $n$을 나누는지에 따라 상황이 달라지는데, 우선 $\mathfrak{p}\nmid n$인 경우는 $v_\mathfrak{p}(a)$만으로 결정된다. 

::: 정리 13
Number field $\mathbb{K}$와 $a\in \mathbb{K}^\times$, 양의 정수 $n$에 대하여 $\mathbb{L}=\mathbb{K}(\sqrt[n]{a})$라 하자. $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$가 $\mathfrak{p}\nmid n$을 만족한다면 다음이 성립한다. 

1. $\mathfrak{p}$ 위에 있는 임의의 prime ideal $\mathfrak{P}$는 tamely ramified이고 

    $$e(\mathfrak{P}\mid \mathfrak{p})=\frac{n}{\gcd(n,v_\mathfrak{p}(a))}$$

    이다. 특히 $\mathfrak{p}$가 $\mathbb{L}$에서 unramified인 것과 $n\mid v_\mathfrak{p}(a)$인 것이 동치이다. 
2. $\mathbb{K}$가 primitive $n$-th root of unity를 포함하고 $v_\mathfrak{p}(a)=0$이라 하자. 그럼 $f(\mathfrak{P}\mid \mathfrak{p})$는 $a^f$가 modulo $\mathfrak{p}$에 대하여 $n$제곱인 가장 작은 양의 정수 $f$이다. 특히 $\mathfrak{p}$가 split completely하는 것과 $\x^n\equiv a\pmod{\mathfrak{p}}$가 해를 갖는 것이 동치이다. 
:::
::: 증명
$\mathfrak{P}$에 대응되는 place를 $w$라 하고 $\mathbb{L}_w$에서의 $\sqrt[n]{a}$의 image를 $\alpha$라 하면, [정리 3](#thm3){: data-lid="0bfez" }에 의하여 $\mathbb{L}_w=\mathbb{K}_\mathfrak{p}(\alpha)$이고 $\alpha^n=a$이다. 

1. $v=v_\mathfrak{p}(a)$, $d=\gcd(n,v)$, $m=n/d$라 하고 $\beta=\alpha^m$이라 하자. $\mathbb{K}_\mathfrak{p}$의 uniformizer $\pi$에 대하여 $a=\pi^vu$, $u\in \mathcal{O}_\mathfrak{p}^\times$라 하면 $\beta\pi^{-v/d}$는 $\x^d-u$의 해이다. $\mathfrak{p}\nmid d$이므로 $\x^d-u$는 residue field에서 중근을 갖지 않고, [보조정리 7](#lem7){: data-lid="hejbi" }에 의하여 $\mathbb{K}'=\mathbb{K}_\mathfrak{p}(\beta)$는 $\mathbb{K}_\mathfrak{p}$의 unramified extension이다. 따라서 $\mathbb{K}'$의 normalized valuation에서 $\beta$의 값은 $v/d$이다. 이제 $e'=e(\mathbb{L}_w/\mathbb{K}')$라 하고 $\alpha^m=\beta$의 양변의 $v_\mathfrak{P}$를 비교하면 $m\cdot v_\mathfrak{P}(\alpha)=e'v/d$이다. $m$과 $v/d$는 서로소이므로 $m\mid e'$이고, $e'\leq[\mathbb{K}'(\alpha):\mathbb{K}']\leq m$이므로 $e'=m$이다. 즉 $e(\mathfrak{P}\mid \mathfrak{p})=m$이고, 이는 $n$의 약수이므로 $\mathfrak{p}$로 나누어떨어지지 않는다. 
2. $q=\mathfrak{N}(\mathfrak{p})$라 하자. $\x^n-1$은 $\mathbb{F}_q$에서 중근을 갖지 않으므로 $\mathbb{F}_q$는 primitive $n$-th root of unity를 포함하고, 따라서 $n\mid q-1$이다. [보조정리 7](#lem7){: data-lid="dvjx6" }에 의하여 $\mathbb{L}_w$의 residue field는 $\mathbb{F}_q(\overline{\alpha})$이다. $\overline{\alpha}^q=\overline{\alpha}\cdot\overline{a}^{(q-1)/n}$이고 $\overline{a}^{(q-1)/n}\in \mathbb{F}_q$이므로, 임의의 $i\geq 1$에 대하여 $\overline{\alpha}^{q^i}=\overline{\alpha}\cdot\overline{a}^{i(q-1)/n}$이다. $[\mathbb{F}_q(\overline{\alpha}):\mathbb{F}_q]$는 $\overline{\alpha}^{q^i}=\overline{\alpha}$인 가장 작은 $i\geq 1$이므로, 이는 $(\overline{a}^i)^{(q-1)/n}=1$인 가장 작은 $i\geq 1$과 같다. $\mathbb{F}_q^\times$는 order $q-1$의 cyclic group이므로 이 조건은 $\overline{a}^i$가 $n$제곱인 것과 동치이다. 
:::

$\mathfrak{p}\mid n$인 경우에는 $v_\mathfrak{p}(a)=0$이더라도 $\mathfrak{p}$가 ramified일 수 있고, 이는 $a$가 modulo $\mathfrak{p}$의 높은 거듭제곱에 대하여 $n$제곱인지에 의존한다. $n=p$가 prime이고 $\mathbb{K}$가 primitive $p$-th root of unity를 포함하는 경우를 살펴보자. 이 경우 $\mathbb{L}/\mathbb{K}$는 자명하거나 degree $p$의 cyclic extension이므로 $\mathfrak{p}$는 totally ramified이거나 inert이거나 split completely한다. 

::: 정리 14
소수 $p$와 primitive $p$-th root of unity $\zeta$를 포함하는 number field $\mathbb{K}$, 그리고 $\mathbb{K}$에서 $p$제곱이 아닌 $a\in \mathbb{K}^\times$에 대하여 $\mathbb{L}=\mathbb{K}(\sqrt[p]{a})$라 하자. $\mathfrak{p}$가 $p$ 위에 있는 $\mathcal{O}_\mathbb{K}$의 prime ideal이고 $\lambda=1-\zeta$라 하면 다음이 성립한다. 

1. $p\nmid v_\mathfrak{p}(a)$라면 $\mathfrak{p}$는 $\mathbb{L}$에서 totally ramified이다. 
2. $v_\mathfrak{p}(a)=0$이라 하자. $\mathfrak{p}$가 $\mathbb{L}$에서 unramified인 것은 $\x^p\equiv a\pmod{\lambda^p\mathcal{O}_\mathfrak{p}}$가 해를 갖는 것과 동치이고, $\mathfrak{p}$가 split completely하는 것은 $\x^p\equiv a\pmod{\lambda^p\mathfrak{p}\mathcal{O}_\mathfrak{p}}$가 해를 갖는 것과 동치이다. 
:::
::: 증명
$\mathfrak{p}$ 위에 있는 place $w$를 고정하고, $\mathbb{L}_w=\mathbb{K}_\mathfrak{p}(\alpha)$, $\alpha^p=a$라 하자. $\mathfrak{P}$를 $w$에 대응되는 prime ideal이라 한다. 

1. $p\cdot v_\mathfrak{P}(\alpha)=e(\mathfrak{P}\mid \mathfrak{p})v_\mathfrak{p}(a)$이므로 $p\mid e(\mathfrak{P}\mid \mathfrak{p})$이고, $[\mathbb{L}:\mathbb{K}]=p$이므로 $\mathfrak{p}$는 totally ramified이다. 
2. $s=v_\mathfrak{p}(\lambda)$라 하면 식 (2)와 같이 $p/\lambda^{p-1}\equiv -1\pmod{\mathfrak{p}}$이므로 $v_\mathfrak{p}(p)=(p-1)s$이다. ($p=2$이면 $\lambda=2$이므로 이는 자명하다.) 

    우선 $b^p\equiv a\pmod{\lambda^p\mathcal{O}_\mathfrak{p}}$인 $b\in \mathcal{O}_\mathfrak{p}$가 존재한다 하자. $b$는 unit이고 $a$를 $a/b^p$로, $\alpha$를 $\alpha/b$로 바꾸어도 $\mathbb{L}_w$는 변하지 않으므로 $a=1+\lambda^pc$, $c\in \mathcal{O}_\mathfrak{p}$라 해도 좋다. $\alpha=1+\lambda y$라 하면 $y$는 다음의 polynomial

    $$g(\x)=\frac{(1+\lambda\x)^p-1}{\lambda^p}-c=\x^p+\sum_{i=1}^{p-1}\binom{p}{i}\lambda^{i-p}\x^i-c$$

    의 해이다. $1\leq i\leq p-1$에 대하여 $v_\mathfrak{p}\left(\binom{p}{i}\lambda^{i-p}\right)=(p-1)s+(i-p)s=(i-1)s$이므로 $g\in \mathcal{O}_\mathfrak{p}[\x]$이고, modulo $\mathfrak{p}$에 대하여 $i=1$인 항만이 남아 $\overline{g}=\x^p-\x-\overline{c}$이다. $\overline{g}'=-1$이므로 $\overline{g}$는 중근을 갖지 않고, [보조정리 7](#lem7){: data-lid="2fwgr" }에 의하여 $\mathbb{L}_w=\mathbb{K}_\mathfrak{p}(y)$는 $\mathbb{K}_\mathfrak{p}$ 위에서 unramified이다. 만일 $a\equiv b^p\pmod{\lambda^p\mathfrak{p}\mathcal{O}_\mathfrak{p}}$였다면 $\overline{c}=0$이고 $\overline{g}=\x^p-\x$는 해 $0$을 가지므로, Hensel의 보조정리에 의하여 $g$는 $\mathcal{O}_\mathfrak{p}$에서 해를 갖는다. 그럼 $a$는 $\mathbb{K}_\mathfrak{p}$에서 $p$제곱이고 $\zeta\in \mathbb{K}$이므로 $\x^p-a$는 $\mathbb{K}_\mathfrak{p}[\x]$에서 일차식들의 곱이며, [정리 3](#thm3){: data-lid="iie5f" }에 의하여 $\mathfrak{p}$는 split completely한다. 

    거꾸로 $\mathfrak{p}$가 split completely한다면 $\alpha\in \mathbb{K}_\mathfrak{p}$이므로 $\x=\alpha$가 임의의 modulus에 대하여 주어진 합동식의 해이다. 이제 $\mathfrak{p}$가 unramified이지만 $\x^p\equiv a\pmod{\lambda^p\mathcal{O}_\mathfrak{p}}$가 해를 갖지 않는다 하자. Residue field는 perfect이므로 $a\equiv b^p\pmod{\mathfrak{p}}$인 $b\in \mathcal{O}_\mathfrak{p}^\times$가 존재하고, 가정에 의하여 이러한 $b$에 대한 $v_\mathfrak{p}(a/b^p-1)$의 값은 $1$ 이상 $ps$ 미만이다. 이 값이 최대가 되는 $b$를 택하고 $a$를 $a/b^p$로 바꾸어 $a=1+x$, $m=v_\mathfrak{p}(x)<ps$라 하자. $\overline{\alpha}^p=1$이므로 $\overline{\alpha}=1$이고, 따라서 $\alpha=1+y$, $y\in \mathfrak{P}$이다. $\mathbb{L}_w/\mathbb{K}_\mathfrak{p}$는 unramified이므로 $v_\mathfrak{P}$는 $v_\mathfrak{p}$의 확장이고, 이를 같은 기호 $v_\mathfrak{p}$로 적자. $t=v_\mathfrak{p}(y)\geq 1$에 대하여 다음의 식

    $$x=(1+y)^p-1=y^p+\sum_{i=1}^{p-1}\binom{p}{i}y^i$$

    에서 $v_\mathfrak{p}(y^p)=pt$이고 나머지 항들의 $v_\mathfrak{p}$는 $(p-1)s+t$ 이상이다. $t\geq s$라면 우변의 모든 항의 $v_\mathfrak{p}$가 $ps$ 이상이므로 $m<ps$에 모순이다. $t<s$라면 $pt<(p-1)s+t$이므로 $m=pt$이다. 이 때 $\mathbb{K}_\mathfrak{p}$의 uniformizer $\pi$에 대하여 $x=\pi^{pt}x_0$이라 하고, residue field가 perfect임을 이용하여 $z^p\equiv x_0\pmod{\mathfrak{p}}$인 $z\in \mathcal{O}_\mathfrak{p}$를 택하면 

    $$(1+\pi^tz)^p\equiv 1+\pi^{pt}z^p\equiv 1+x\pmod{\mathfrak{p}^{m+1}}$$

    이다. 따라서 $a/(1+\pi^tz)^p\equiv 1\pmod{\mathfrak{p}^{m+1}}$이고, 이는 $m$이 최대라는 것에 모순이다. 
:::

$p\mid v_\mathfrak{p}(a)$인 일반적인 경우에는 $v_\mathfrak{p}(c)=-v_\mathfrak{p}(a)/p$인 $c\in \mathbb{K}^\times$를 택하고 $a$를 $ac^p$로 바꾸면 둘째 경우가 된다. 

$n$이 합성수이고 $\mathbb{K}$가 primitive $n$-th root of unity를 포함하는 경우에는 소인수분해 $n=\prod_iq_i$, $q_i=p_i^{r_i}$를 이용한다. $\alpha^n=a$라 하고 $\alpha_i=\alpha^{n/q_i}$라 하면 $\alpha_i^{q_i}=a$이고, $n/q_i$들의 최대공약수가 $1$이므로 $\alpha$는 $\alpha_i$들의 거듭제곱의 곱이다. 따라서 $\mathbb{K}(\alpha)$는 $\mathbb{K}(\alpha_i)$들의 compositum이다. $\mathfrak{p}$ 위에 있는 place에서의 $\mathbb{K}(\alpha_i)$의 completion은 $\mathbb{K}_\mathfrak{p}$의 extension으로서 degree가 $p_i$의 거듭제곱이고, 이 degree들은 서로소이므로 $\mathbb{K}(\alpha)$에서의 ramification index와 residue degree는 각각 $\mathbb{K}(\alpha_i)$에서의 값들의 곱이다. $\mathfrak{p}\nmid p_i$인 $i$에 대해서는 [정리 13](#thm13){: data-lid="zveie" }이 ramification index를 준다. $\mathfrak{p}\mid p_i$인 $i$는 많아야 하나이고, 이 때 $\mathbb{K}(\alpha_i)/\mathbb{K}$는 $p_i$제곱근을 하나씩 추가하는 degree $1$ 또는 $p_i$의 extension들을 $r_i$번 쌓은 것이므로 자명하지 않은 각 단계에 [정리 14](#thm14){: data-lid="zu78u" }를 적용하면 된다. 둘째 단계부터는 $\mathfrak{p}$ 대신 그 위에 있는 prime ideal을, $a$ 대신 앞 단계에서 추가한 원소를 사용한다. 

가장 자주 사용하는 것은 $p=2$인 경우이다. 이 경우 $\lambda=2$이고 $\lambda^p=4$이므로 다음을 얻는다. 

::: 따름정리 15
Number field $\mathbb{K}$와 제곱이 아닌 $a\in \mathbb{K}^\times$에 대하여 $\mathbb{L}=\mathbb{K}(\sqrt{a})$라 하자. 그럼 다음이 성립한다. 

1. $\mathfrak{p}\nmid 2$라면, $\mathfrak{p}$가 $\mathbb{L}$에서 unramified인 것과 $v_\mathfrak{p}(a)$가 짝수인 것이 동치이다. 
2. $\mathfrak{p}\mid 2$라면, $\mathfrak{p}$가 $\mathbb{L}$에서 unramified인 것과 $ac^2\equiv 1\pmod{4\mathcal{O}_\mathfrak{p}}$인 $c\in \mathbb{K}^\times$가 존재하는 것이 동치이다. 또, $\mathfrak{p}$가 split completely하는 것과 $ac^2\equiv 1\pmod{4\mathfrak{p}\mathcal{O}_\mathfrak{p}}$인 $c\in \mathbb{K}^\times$가 존재하는 것이 동치이다. 
3. Real embedding $\sigma$로 주어지는 real place가 $\mathbb{L}$에서 ramified인 것과 $\sigma(a)<0$인 것이 동치이다. Complex place는 항상 unramified이다. 
:::
::: 증명
첫째 결과는 [정리 13](#thm13){: data-lid="u2rey" }이다. 둘째 결과의 어느 조건이 성립하더라도 $v_\mathfrak{p}(a)$는 짝수이므로 $v_\mathfrak{p}(a)=0$이라 해도 좋고, 그럼 이는 [정리 14](#thm14){: data-lid="777f8" }에서 $c=b^{-1}$로 둔 것이다. 여기서 $\mathbb{K}$는 $\mathbb{K}_\mathfrak{p}$에서 dense이므로 $c$를 $\mathbb{K}$의 원소로 택할 수 있다. 셋째 결과는 $\x^2-\sigma(a)$가 $\mathbb{R}[\x]$에서 irreducible인 것이 $\sigma(a)<0$인 것과 동치라는 것에서 나온다. 
:::

::: 예시 16
제곱인수를 갖지 않는 정수 $d\neq 1$에 대하여 $\mathbb{K}=\mathbb{Q}$, $\mathbb{L}=\mathbb{Q}(\sqrt{d})$라 하자. $d$가 홀수일 때, 홀수의 제곱은 modulo $8$에 대하여 $1$과 합동이므로 [따름정리 15](#cor15){: data-lid="ypmjy" }는 $2$가 unramified인 것이 $d\equiv 1\pmod{4}$인 것과 동치이고, split completely하는 것이 $d\equiv 1\pmod{8}$인 것과 동치라는 것이다. 이는 [§이차체와 원분체, ⁋정리 2](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm2){: data-lid="mytcb" }와 일치한다. 

$\mathbb{Q}_2^\times/(\mathbb{Q}_2^\times)^2$의 order는 $8$이고 ([§Valuation과 완비화, ⁋예시 12](/ko/math/algebraic_number_theory/valuations_and_completions#ex12){: data-lid="0ao13" }) 그 representative로 $\pm 1,\pm 5,\pm 2,\pm 10$을 택할 수 있으므로, $\mathbb{Q}_2$의 quadratic extension은 $d=5,-1,-5,\pm 2,\pm 10$에 대한 $\mathbb{Q}_2(\sqrt{d})$의 일곱 개이다. 이 중 $\mathbb{Q}_2(\sqrt{5})$만이 unramified이고 나머지 여섯 개는 모두 wildly ramified이다. 대응되는 $\mathbb{Q}(\sqrt{d})$의 discriminant를 나누는 $2$의 거듭제곱은 $d=-1,-5$일 때 $4$, $d=\pm 2,\pm 10$일 때 $8$이다. 
:::

::: 예시 17
$\mathbb{K}=\mathbb{Q}(\sqrt{3})$과 $\mathbb{L}=\mathbb{K}(i)$를 생각하자. $-1$은 unit이므로 [따름정리 15](#cor15){: data-lid="b7a92" }에 의하여 $2$ 위에 있지 않은 prime ideal은 모두 $\mathbb{L}$에서 unramified이다. 또 $(-1)\cdot(\sqrt{3})^2=-3\equiv 1\pmod{4}$이므로 $2$ 위에 있는 prime ideal도 unramified이다. 따라서 $\mathbb{K}$의 모든 finite place는 $\mathbb{L}$에서 unramified이다. 그러나 $-1$은 $\mathbb{K}$의 두 real embedding에서 모두 음수이므로 두 real place는 모두 ramified이다. 즉 모든 finite place가 unramified인 것만으로는 모든 place가 unramified임을 알 수 없다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$와 $\mathbb{L}=\mathbb{K}(i)$에 대해서는 $(-1)\cdot(\sqrt{-5})^2=5\equiv 1\pmod{4}$이므로 마찬가지로 모든 finite place가 unramified이고, 이는 [§Different와 분기, ⁋예시 13](/ko/math/algebraic_number_theory/different_and_ramification#ex13){: data-lid="ysbyj" }에서 different를 계산하여 얻은 결과이다. $\mathbb{K}$의 유일한 infinite place는 complex place이므로 이 경우에는 $\mathbb{K}$의 모든 place가 $\mathbb{L}$에서 unramified이다. 
:::

::: 예시 18
$\mathbb{K}=\mathbb{Q}(\zeta_3)$, $\lambda=1-\zeta_3$이라 하면 $(\lambda)$는 $3$ 위에 있는 유일한 prime ideal이고 $(3)=(\lambda)^2$이다. $\lambda$로 나누어떨어지지 않고 $\mathbb{K}$에서 세제곱이 아닌 $a\in \mathcal{O}_\mathbb{K}$에 대하여 $\mathbb{K}(\sqrt[3]{a})$에서의 $(\lambda)$의 분해를 살펴보자. $\mathcal{O}_\mathbb{K}/(\lambda)=\mathbb{F}_3$이므로 $\lambda\nmid b$인 임의의 $b$는 $\pm(1+\lambda y)$의 꼴이고, [정리 14](#thm14){: data-lid="ljjd9" }의 증명의 계산에 의하여 

$$b^3\equiv\pm\bigl(1+\lambda^3(y^3-y)\bigr)\equiv\pm 1\pmod{\lambda^4}$$

이다. 따라서 $(\lambda)$가 unramified인 것은 $a\equiv\pm 1\pmod{\lambda^3}$인 것과, split completely하는 것은 $a\equiv\pm 1\pmod{\lambda^4}$, 즉 $a\equiv\pm 1\pmod{9}$인 것과 동치이다. 

$a$가 정수라면 $v_{(\lambda)}(a\mp 1)$은 짝수이므로 두 조건은 같다. 가령 $a=2$이면 $(\lambda)$는 totally ramified이고, $a=10$이면 split completely한다. $(\lambda)$가 inert인 경우의 예로 $a=1+\lambda^3$을 택할 수 있다. $\lambda^3=-3\sqrt{-3}$이므로 $a=1-3\sqrt{-3}$이고, 이 때 $N_{\mathbb{K}/\mathbb{Q}}(a)=28$이므로 $a$는 $\mathbb{K}$에서 세제곱이 아니다. [정리 13](#thm13){: data-lid="8qvbp" }에 의하여 $\mathbb{K}(\sqrt[3]{a})$에서 ramified인 prime ideal은 $(2)$와 $a$를 나누는 $7$ 위의 prime ideal 하나이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *Local fields*, Springer, 1979.
