---
title: "소 아이디얼의 분해"
description: "Dedekind domain의 finite separable extension에서 prime ideal이 분해되는 방식을 ramification index와 residue degree로 기술하고 이들 사이의 등식을 증명한다. Dedekind–Kummer 정리로 분해를 계산하고, power basis를 갖지 않는 Dedekind의 삼차체를 살펴본다."
excerpt: "Ramification index와 residue degree, Dedekind–Kummer 정리, power basis가 없는 삼차체"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/factorization_of_primes
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 3

published: false
---

$\mathbb{Z}$의 prime $p$는 $\mathbb{Z}[i]$에서 $p=2$이면 한 prime element의 제곱의 unit배가 되고, $p\equiv 3\pmod{4}$이면 그대로 prime element로 남으며, $p\equiv 1\pmod{4}$이면 서로 다른 두 prime element의 곱이 된다. ([\[정수론\] §가우스 정수와 두 제곱수의 합, ⁋정리 6](/ko/math/number_theory/gaussian_integers#thm6){: data-lid="t9j2k" }) 일반적인 number field $\mathbb{K}$에서는 원소 대신 ideal $p\mathcal{O}_\mathbb{K}$를 분해해야 하고, 이번 글에서는 이 분해가 어떠한 모양을 갖는지, 그리고 이를 어떻게 계산하는지를 살펴본다. 

이 글의 결과들은 뒤에서 $\mathbb{Z}$가 아닌 ring에 대해서도 사용되므로, 우리는 이 글 전체에서 Dedekind domain $A$와 $\mathbb{K}=\Frac(A)$, degree $n$의 finite separable extension $\mathbb{L}/\mathbb{K}$, 그리고 $\mathbb{L}$에서의 $A$의 integral closure $B$를 고정한다. 그럼 [§수체와 정수환, ⁋정리 9](/ko/math/algebraic_number_theory/number_fields#thm9){: data-lid="hdxsm" }에 의하여 $B$ 또한 Dedekind domain이고, [§수체와 정수환, ⁋정리 8](/ko/math/algebraic_number_theory/number_fields#thm8){: data-lid="441cw" }에 의하여 finitely generated $A$-module이다. 

## Ramification index와 residue degree

$A$의 nonzero prime ideal $\mathfrak{p}$에 대하여, lying over에 의해 $\mathfrak{p}B\neq B$이므로 ([\[가환대수학\] §정수적 확장과 아이디얼, ⁋명제 1](/ko/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="hsqpv" }) [\[가환대수학\] §인자, ⁋따름정리 4](/ko/math/commutative_algebra/divisors#cor4){: data-lid="jfogo" }로부터 다음의 유일한 분해

$$\mathfrak{p}B=\mathfrak{P}_1^{e_1}\cdots \mathfrak{P}_g^{e_g},\qquad e_i\geq 1\tag{1}$$

를 얻는다. 여기서 $\mathfrak{P}_1,\ldots, \mathfrak{P}_g$는 $B$의 서로 다른 prime ideal이다. 

$B$의 nonzero prime ideal $\mathfrak{P}$가 이들 중 하나인 것은 $\mathfrak{p}B\subseteq \mathfrak{P}$인 것과 동치이고, 이는 $\mathfrak{p}$가 maximal ideal이므로 $\mathfrak{P}\cap A=\mathfrak{p}$인 것과 동치이다. 이 때 $\mathfrak{P}$가 $\mathfrak{p}$ *위에 있다*고 말하고 $\mathfrak{P}\mid \mathfrak{p}$로 적는다. 거꾸로 $B$의 임의의 nonzero prime ideal $\mathfrak{P}$에 대하여 $\mathfrak{P}\cap A$는 $A$의 nonzero prime ideal이므로 ([\[가환대수학\] §정수적 확장과 아이디얼, ⁋보조정리 2](/ko/math/commutative_algebra/lying_over_and_going_up#lem2){: data-lid="o9hrh" }), $\mathfrak{P}$는 유일한 $\mathfrak{p}$ 위에 있다. 또, 이 경우 $B/\mathfrak{P}$는 $A/\mathfrak{p}$의 field extension이고, $B$가 finitely generated $A$-module이므로 이는 finite extension이다. 

::: 정의 1
위의 상황에서 $\mathfrak{P}$가 $\mathfrak{p}$ 위에 있다 하자. 

1. 분해 (1)에서의 $\mathfrak{P}$의 지수를 $\mathfrak{P}$의 *ramification index*라 부르고 $e(\mathfrak{P}\mid \mathfrak{p})$로 적는다. 
2. Residue field들 사이의 extension의 degree $[B/\mathfrak{P}:A/\mathfrak{p}]$를 $\mathfrak{P}$의 *residue degree*라 부르고 $f(\mathfrak{P}\mid \mathfrak{p})$로 적는다. 
3. $e(\mathfrak{P}\mid \mathfrak{p})=1$이고 $B/\mathfrak{P}$가 $A/\mathfrak{p}$의 separable extension이면 $\mathfrak{P}$가 $\mathfrak{p}$ 위에서 *unramified<sub>비분기</sub>*라 하고, 그렇지 않으면 *ramified*라 한다. $\mathfrak{p}$ 위에 있는 모든 prime ideal이 unramified이면 $\mathfrak{p}$가 $\mathbb{L}$에서 unramified라 하고, 그렇지 않으면 $\mathfrak{p}$가 $\mathbb{L}$에서 ramified라 한다. 
:::

Number field의 경우 residue field는 모두 finite field이고 따라서 perfect이므로, $\mathfrak{P}$가 unramified인 것은 단순히 $e(\mathfrak{P}\mid \mathfrak{p})=1$인 것과 같다. 

::: 명제 2
Finite separable extension들 $\mathbb{K}\subseteq \mathbb{L}\subseteq \mathbb{M}$과 $\mathbb{M}$에서의 $A$의 integral closure $C$가 주어졌다 하자. $C$의 prime ideal $\mathfrak{R}$이 $B$의 prime ideal $\mathfrak{P}$ 위에 있고, $\mathfrak{P}$가 $A$의 prime ideal $\mathfrak{p}$ 위에 있다면 다음의 식

$$e(\mathfrak{R}\mid \mathfrak{p})=e(\mathfrak{R}\mid \mathfrak{P})e(\mathfrak{P}\mid \mathfrak{p}),\qquad f(\mathfrak{R}\mid \mathfrak{p})=f(\mathfrak{R}\mid \mathfrak{P})f(\mathfrak{P}\mid \mathfrak{p})$$

이 성립한다. 
:::
::: 증명
$C$는 $\mathbb{M}$에서의 $B$의 integral closure이기도 하다. $\mathfrak{p}B=\prod_i \mathfrak{P}_i^{e_i}$라 하면 $\mathfrak{p}C=\prod_i(\mathfrak{P}_iC)^{e_i}$이고, $\mathfrak{R}$은 유일한 $\mathfrak{P}_i$ 위에 있으므로 $\mathfrak{P}_i=\mathfrak{P}$인 인수에서만 나타난다. 따라서 첫째 식을 얻는다. 둘째 식은 field extension $A/\mathfrak{p}\subseteq B/\mathfrak{P}\subseteq C/\mathfrak{R}$의 degree를 비교한 것이다. 
:::

이제 이들 사이의 기본적인 관계식을 보이자. 이를 위해 $S=A\setminus \mathfrak{p}$에 대하여 $B_\mathfrak{p}=S^{-1}B$로 적는다. 그럼 [\[가환대수학\] §정수적 확장, ⁋명제 12](/ko/math/commutative_algebra/integral_extension#prop12){: data-lid="1upd3" }에 의하여 $B_\mathfrak{p}$는 $\mathbb{L}$에서의 $A_\mathfrak{p}$의 integral closure이다. 한편 $B/\mathfrak{p}B$는 $A/\mathfrak{p}$-module이고 $S$의 원소들은 field $A/\mathfrak{p}$에서 이미 가역이므로, canonical homomorphism

$$B/\mathfrak{p}B\rightarrow B_\mathfrak{p}/\mathfrak{p}B_\mathfrak{p}\tag{2}$$

은 isomorphism이다. 

::: 정리 3
분해 (1)에서 $f_i=f(\mathfrak{P}_i\mid \mathfrak{p})$라 하면 다음의 식

$$\sum_{i=1}^g e_if_i=n$$

이 성립한다. 
:::
::: 증명
$k=A/\mathfrak{p}$라 하고, $\dim_k B/\mathfrak{p}B$를 두 가지 방법으로 계산하자. 

우선 [\[가환대수학\] §인자, ⁋명제 9](/ko/math/commutative_algebra/divisors#prop9){: data-lid="2ihds" }에 의하여 $A_\mathfrak{p}$는 DVR이므로 PID이고, 따라서 [§수체와 정수환, ⁋정리 8](/ko/math/algebraic_number_theory/number_fields#thm8){: data-lid="100m7" }을 $A_\mathfrak{p}$에 적용하면 $B_\mathfrak{p}$는 rank $n$의 free $A_\mathfrak{p}$-module이다. 그럼 $B_\mathfrak{p}/\mathfrak{p}B_\mathfrak{p}$는 $k$ 위에서 $n$차원이므로 isomorphism (2)에 의하여 $\dim_kB/\mathfrak{p}B=n$이다. 

한편 $i\neq j$라면 $\mathfrak{P}_i^{e_i}+\mathfrak{P}_j^{e_j}$를 포함하는 prime ideal은 $\mathfrak{P}_i$와 $\mathfrak{P}_j$를 모두 포함해야 하므로 존재하지 않고, 따라서 $\mathfrak{P}_1^{e_1},\ldots, \mathfrak{P}_g^{e_g}$는 pairwise comaximal이다. 그럼 [\[환론\] §중국인의 나머지정리, ⁋명제 6](/ko/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="dh6l0" }에 의하여 

$$B/\mathfrak{p}B\cong \prod_{i=1}^g B/\mathfrak{P}_i^{e_i}$$

이므로, $\dim_kB/\mathfrak{P}_i^{e_i}=e_if_i$임을 보이면 충분하다. 이를 위해 $\mathfrak{P}=\mathfrak{P}_i$라 하고 임의의 $j\geq 0$에 대하여 $\pi\in \mathfrak{P}^j\setminus \mathfrak{P}^{j+1}$을 택하자. $(\pi)+\mathfrak{P}^{j+1}$은 $\mathfrak{P}^{j+1}$을 포함하므로 $\mathfrak{P}$의 거듭제곱이고, $\mathfrak{P}^j$에 포함되며 $\mathfrak{P}^{j+1}$과 다르므로 $\mathfrak{P}^j$와 같다. 따라서 $b\mapsto b\pi$로 정의된 $B\rightarrow \mathfrak{P}^j/\mathfrak{P}^{j+1}$은 전사이다. 또, $(\pi)$의 분해에서 $\mathfrak{P}$의 지수는 정확히 $j$이므로 $b\pi\in \mathfrak{P}^{j+1}$인 것과 $b\in \mathfrak{P}$인 것이 동치이다. 즉 $\mathfrak{P}^j/\mathfrak{P}^{j+1}\cong B/\mathfrak{P}$이고 이는 $k$ 위에서 $f_i$차원이다. 이를 $j=0,\ldots, e_i-1$에 대해 더하면 원하는 결과를 얻는다. 
:::

따라서 $\mathfrak{p}$ 위에 있는 prime ideal은 많아야 $n$개이다. $g=n$인 경우, 즉 모든 $e_i$와 $f_i$가 $1$인 경우 $\mathfrak{p}$가 $\mathbb{L}$에서 *split completely*한다고 말하고, $g=1$이고 $e_1=n$인 경우 $\mathfrak{p}$가 $\mathbb{L}$에서 *totally ramified*라 한다. 또 $\mathfrak{p}B$가 그대로 prime ideal인 경우, 즉 $g=1$이고 $f_1=n$인 경우 $\mathfrak{p}$가 $\mathbb{L}$에서 *inert*라 한다. 

$\mathbb{L}/\mathbb{K}$가 Galois extension이라면 [정리 3](#thm3){: data-lid="efla9" }의 식은 더 단순해진다. 

::: 명제 4
$\mathbb{L}/\mathbb{K}$가 Galois extension이고 $G=\Gal(\mathbb{L}/\mathbb{K})$라 하자. 그럼 $G$는 $\mathfrak{p}$ 위에 있는 prime ideal들의 집합에 transitive하게 작용한다. 특히 $e(\mathfrak{P}_i\mid \mathfrak{p})$와 $f(\mathfrak{P}_i\mid \mathfrak{p})$는 $i$에 의존하지 않으며, 이들을 각각 $e$와 $f$로 적으면 $n=efg$이다. 
:::
::: 증명
임의의 $\sigma\in G$는 $A$의 원소를 고정하므로 integral element를 integral element로 보내고, 따라서 $\sigma(B)=B$이다. 그럼 $\sigma$는 $\mathfrak{p}$ 위에 있는 prime ideal을 $\mathfrak{p}$ 위에 있는 prime ideal로 보낸다. 

이제 결론에 반하여 $\mathfrak{p}$ 위에 있는 두 prime ideal $\mathfrak{P},\mathfrak{P}'$가 모든 $\sigma\in G$에 대하여 $\sigma(\mathfrak{P})\neq \mathfrak{P}'$를 만족한다 하자. 그럼 [\[환론\] §중국인의 나머지정리, ⁋명제 6](/ko/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="a9hof" }에 의하여 $x\in \mathfrak{P}'$이고 모든 $\sigma\in G$에 대하여 $x\equiv 1\pmod{\sigma(\mathfrak{P})}$인 $x\in B$가 존재한다. [§수체와 정수환, ⁋명제 4](/ko/math/algebraic_number_theory/number_fields#prop4){: data-lid="d871x" }에 의하여 $N_{\mathbb{L}/\mathbb{K}}(x)=\prod_{\sigma\in G}\sigma(x)$이고, 이는 $x$의 배수이면서 $A$의 원소이므로 $\mathfrak{P}'\cap A=\mathfrak{p}\subseteq \mathfrak{P}$에 속한다. 그럼 $\mathfrak{P}$가 prime ideal이므로 적당한 $\sigma\in G$에 대하여 $\sigma(x)\in \mathfrak{P}$, 즉 $x\in \sigma^{-1}(\mathfrak{P})$이고, 이는 $x\equiv 1\pmod{\sigma^{-1}(\mathfrak{P})}$에 모순이다. 

마지막으로 $\sigma(\mathfrak{P}_i)=\mathfrak{P}_j$라 하자. $\sigma(\mathfrak{p}B)=\mathfrak{p}B$이므로 분해 (1)의 유일성에 의하여 $e_i=e_j$이고, $\sigma$가 유도하는 $A/\mathfrak{p}$-isomorphism $B/\mathfrak{P}_i\cong B/\mathfrak{P}_j$에 의하여 $f_i=f_j$이다. 따라서 $n=efg$는 [정리 3](#thm3){: data-lid="a7hk3" }의 결과이다. 
:::

## Dedekind–Kummer 정리

이제 분해 (1)을 실제로 계산하는 방법을 살펴보자. $\theta\in B$가 $\mathbb{L}=\mathbb{K}(\theta)$를 만족한다 하고, $\theta$의 minimal polynomial을 $f$라 하자. 그럼 [§수체와 정수환, ⁋명제 2](/ko/math/algebraic_number_theory/number_fields#prop2){: data-lid="uz5u0" }에 의하여 $f\in A[\x]$이다. 만일 $B=A[\theta]$라면 $B\cong A[\x]/(f)$이므로 $B/\mathfrak{p}B$는 $f$를 $(A/\mathfrak{p})[\x]$로 보낸 것만으로 결정된다. 일반적으로는 이를 만족하는 $\theta$가 존재하지 않을 수도 있지만, 고정된 $\mathfrak{p}$에 대해서는 이 등식이 $\mathfrak{p}$에서 localize한 후에 성립하는 것으로 충분하다. 

::: 정리 5 (Dedekind–Kummer)
$\mathbb{L}=\mathbb{K}(\theta)$를 만족하는 $\theta\in B$와 그 minimal polynomial $f\in A[\x]$, 그리고 $A$의 nonzero prime ideal $\mathfrak{p}$에 대하여 $B_\mathfrak{p}=A_\mathfrak{p}[\theta]$가 성립한다 하자. $k=A/\mathfrak{p}$라 하고, $f$의 $k[\x]$에서의 image $\overline{f}$를 서로 다른 monic irreducible polynomial들의 거듭제곱의 곱

$$\overline{f}=\overline{h_1}^{e_1}\cdots \overline{h_g}^{e_g},\qquad h_i\in A[\x]$$

으로 쓰자. 그럼 $\mathfrak{P}_i=\mathfrak{p}B+h_i(\theta)B$들은 $\mathfrak{p}$ 위에 있는 서로 다른 prime ideal 전체이고, 다음의 식

$$\mathfrak{p}B=\mathfrak{P}_1^{e_1}\cdots \mathfrak{P}_g^{e_g},\qquad f(\mathfrak{P}_i\mid \mathfrak{p})=\deg \overline{h_i}$$

이 성립한다. 
:::
::: 증명
$f$는 monic이므로 $A_\mathfrak{p}[\x]$의 원소를 $f$로 나눌 수 있고, 따라서 $A_\mathfrak{p}[\x]\rightarrow A_\mathfrak{p}[\theta]$의 kernel은 $(f)$이다. 이를 isomorphism (2)와 합치면 다음의 isomorphism

$$B/\mathfrak{p}B\cong B_\mathfrak{p}/\mathfrak{p}B_\mathfrak{p}=A_\mathfrak{p}[\theta]/\mathfrak{p}A_\mathfrak{p}[\theta]\cong k[\x]/(\overline{f})$$

을 얻고, 이는 $\theta$의 image를 $\x$의 image로 보낸다. $k[\x]$는 PID이므로 $k[\x]/(\overline{f})$의 prime ideal은 정확히 $\overline{h_1},\ldots, \overline{h_g}$로 생성되는 $g$개의 ideal이고, 이들의 $B$에서의 preimage가 $\mathfrak{P}_i=\mathfrak{p}B+h_i(\theta)B$이다. 따라서 $\mathfrak{P}_1,\ldots, \mathfrak{P}_g$는 $\mathfrak{p}B$를 포함하는 prime ideal 전체이고, $B/\mathfrak{P}_i\cong k[\x]/(\overline{h_i})$이므로 $f(\mathfrak{P}_i\mid \mathfrak{p})=\deg \overline{h_i}$이다. 

이제 $\mathfrak{p}B=\prod_i\mathfrak{P}_i^{e_i'}$라 하자. $f-\prod_ih_i^{e_i}$의 계수는 모두 $\mathfrak{p}$에 속하고 $f(\theta)=0$이므로 

$$\prod_{i=1}^g \mathfrak{P}_i^{e_i}\subseteq \mathfrak{p}B+\left(\prod_{i=1}^gh_i(\theta)^{e_i}\right)B\subseteq \mathfrak{p}B=\prod_{i=1}^g\mathfrak{P}_i^{e_i'}$$

이고, 따라서 모든 $i$에 대하여 $e_i'\leq e_i$이다. 그런데 [정리 3](#thm3){: data-lid="tnu4j" }에 의하여 

$$\sum_{i=1}^g e_i'\deg \overline{h_i}=n=\deg \overline{f}=\sum_{i=1}^g e_i\deg \overline{h_i}$$

이므로 모든 $i$에 대하여 $e_i'=e_i$이다. 
:::

$A=\mathbb{Z}$이고 $\mathfrak{p}=(p)$인 경우, 조건 $B_\mathfrak{p}=A_\mathfrak{p}[\theta]$는 유한한 abelian group $\mathcal{O}_\mathbb{L}/\mathbb{Z}[\theta]$를 $(p)$에서 localize한 것이 $0$이라는 것이고, 이는 $p$가 index $[\mathcal{O}_\mathbb{L}:\mathbb{Z}[\theta]]$를 나누지 않는 것과 동치이다. [§판별식, ⁋명제 7](/ko/math/algebraic_number_theory/discriminants#prop7){: data-lid="j88om" }에 의하여 이러한 index를 나눌 수 있는 $p$는 $p^2\mid \Delta(f)$를 만족해야 하므로, 고정된 $\theta$에 대하여 유한 개의 $p$를 제외하면 [정리 5](#thm5){: data-lid="tfn15" }를 적용할 수 있다. 일반적인 $A$에서도 같은 논증이 다음을 준다. 

::: 따름정리 6
$\theta$와 $f$가 위와 같다 하자. 만일 $\Delta(f)\not\in \mathfrak{p}$라면 $B_\mathfrak{p}=A_\mathfrak{p}[\theta]$이고 $\mathfrak{p}$는 $\mathbb{L}$에서 unramified이다. 특히 $\mathbb{L}$에서 ramified인 $A$의 prime ideal은 유한히 많다. 
:::
::: 증명
$\Delta(f)$는 $f$의 계수들에 대한 정수계수 polynomial이므로 $A$의 원소이다. $B_\mathfrak{p}$의 $A_\mathfrak{p}$-basis $\beta_1,\ldots, \beta_n$을 택하고 $\theta^{i-1}=\sum_jc_{ij}\beta_j$, $C=(c_{ij})\in\Mat_n(A_\mathfrak{p})$라 하면 [§판별식, ⁋명제 2](/ko/math/algebraic_number_theory/discriminants#prop2){: data-lid="duu8z" }와 [§판별식, ⁋명제 3](/ko/math/algebraic_number_theory/discriminants#prop3){: data-lid="h8c5b" }에 의하여

$$\Delta(f)=(\det C)^2\Delta_{\mathbb{L}/\mathbb{K}}(\beta_1,\ldots, \beta_n)$$

이고, 우변의 두 인수는 모두 $A_\mathfrak{p}$에 속한다. $\Delta(f)\not\in \mathfrak{p}$라면 좌변은 $A_\mathfrak{p}$의 unit이므로 $\det C$ 또한 그러하고, 따라서 $1,\theta,\ldots, \theta^{n-1}$은 $B_\mathfrak{p}$의 $A_\mathfrak{p}$-basis이다. 즉 $B_\mathfrak{p}=A_\mathfrak{p}[\theta]$이다. 한편 $\Delta(\overline{f})$는 $\Delta(f)$의 $k=A/\mathfrak{p}$에서의 image이므로 $0$이 아니고, 따라서 $\overline{f}$는 $k$의 algebraic closure에서 중근을 갖지 않는다. 그럼 [정리 5](#thm5){: data-lid="1ogah" }에서 모든 $e_i$는 $1$이고 각각의 $\overline{h_i}$는 separable polynomial이므로 $B/\mathfrak{P}_i\cong k[\x]/(\overline{h_i})$는 $k$의 separable extension이다. 

$\mathbb{L}/\mathbb{K}$가 separable이므로 $\Delta(f)\neq 0$이고, [\[가환대수학\] §인자, ⁋따름정리 4](/ko/math/commutative_algebra/divisors#cor4){: data-lid="233pb" }에 의하여 $\Delta(f)$를 포함하는 prime ideal은 유한히 많다. 위의 조건을 만족하는 $\theta$는 항상 존재하므로 마지막 주장을 얻는다. 실제로 $A$는 field가 아닌 integral domain이므로 $\mathbb{K}$는 무한하고, [\[체론\] §분리가능확대체, ⁋정리 14](/ko/math/field_theory/separable_extensions#thm14){: data-lid="cvgzf" }에 의하여 $\mathbb{L}$은 primitive element를 가지며, 이에 $A$의 적당한 원소를 곱하면 $B$의 원소로 만들 수 있다. 
:::

::: 예시 7
$\mathcal{O}_{\mathbb{Q}(\sqrt{-5})}=\mathbb{Z}[\sqrt{-5}]$에 [정리 5](#thm5){: data-lid="uwjx8" }를 적용하자. ([§수체와 정수환, ⁋예시 3](/ko/math/algebraic_number_theory/number_fields#ex3){: data-lid="u7hie" }) $f=\x^2+5$는 $\mathbb{F}_2[\x]$에서 $(\x+1)^2$, $\mathbb{F}_3[\x]$에서 $(\x+1)(\x-1)$이므로 

$$(2)=(2,1+\sqrt{-5})^2,\qquad (3)=(3,1+\sqrt{-5})(3,1-\sqrt{-5})$$

이고, 이는 [§수체와 정수환, ⁋예시 12](/ko/math/algebraic_number_theory/number_fields#ex12){: data-lid="6lybu" }에서 직접 계산한 결과와 일치한다. 

이제 $\mathbb{K}=\mathbb{Q}(\theta)$, $\theta=\sqrt[3]{2}$를 생각하자. [§판별식, ⁋예시 10](/ko/math/algebraic_number_theory/discriminants#ex10){: data-lid="gn23a" }에서 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\theta]$임을 보였으므로 모든 $p$에 [정리 5](#thm5){: data-lid="g0l47" }를 적용할 수 있다. $f=\x^3-2$를 $\mathbb{F}_p[\x]$에서 분해하면 다음과 같다. 

1. $p=2$일 때 $\overline{f}=\x^3$이고 $p=3$일 때 $\overline{f}=(\x+1)^3$이므로, $(2)=(\theta)^3$이고 $(3)=(3,\theta+1)^3$이다. 즉 $2$와 $3$은 모두 totally ramified이다. 
2. $p=5$일 때 $\overline{f}=(\x+2)(\x^2-2\x-1)$이고, $\x^2-2\x-1=(\x-1)^2-2$는 $2$가 $\mathbb{F}_5$에서 제곱이 아니므로 irreducible이다. 따라서 $(5)=\mathfrak{P}_1\mathfrak{P}_2$이고 $f_1=1$, $f_2=2$이다. 
3. $p=7$일 때 $\mathbb{F}_7$의 원소의 세제곱은 $0,\pm 1$뿐이므로 $\overline{f}$는 해를 갖지 않고, degree가 $3$이므로 irreducible이다. 따라서 $7$은 inert이다. 
4. $p=31$일 때 $\overline{f}=(\x-4)(\x-7)(\x-20)$이므로 $31$은 split completely한다. 

{% diagram Math/Algebraic_Number_Theory/Factorization_of_Primes-1.svg width="34.57em" alt="세제곱근 2를 추가한 삼차체에서 prime이 분해되는 모양" %}

둘째 경우에서 $f_1\neq f_2$이므로, [명제 4](#prop4){: data-lid="vldal" }는 $\mathbb{L}/\mathbb{K}$가 Galois라는 가정 없이는 성립하지 않는다. $e_i$ 또한 마찬가지인데, $\x^3-\x-1$의 해 $\theta$에 대하여 $\mathbb{Q}(\theta)$의 ring of integers는 $\mathbb{Z}[\theta]$이고 ([§판별식, ⁋예시 8](/ko/math/algebraic_number_theory/discriminants#ex8){: data-lid="1d9ke" }) $\mathbb{F}_{23}[\x]$에서 

$$\x^3-\x-1=(\x-3)(\x-10)^2$$

이므로 $(23)=\mathfrak{P}_1\mathfrak{P}_2^2$이다. 
:::

## Power basis가 없는 삼차체

[정리 5](#thm5){: data-lid="gy7zu" }의 가정을 만족하는 $\theta$가 항상 존재하는 것은 아니다. $k[\x]$에서 주어진 degree를 갖는 monic irreducible polynomial의 개수가 제한되어 있기 때문이다. Number field $\mathbb{K}$의 ring of integers가 적당한 $\theta$에 대하여 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\theta]$의 꼴이라면 $1,\theta,\ldots,\theta^{n-1}$을 $\mathbb{K}$의 *power basis*라 부르자. 

::: 따름정리 8
Number field $\mathbb{K}$와 prime $p$, 그리고 자연수 $d$에 대하여, $p$ 위에 있는 residue degree $d$의 prime ideal의 개수가 $\mathbb{F}_p[\x]$의 degree $d$ monic irreducible polynomial의 개수보다 크다 하자. 그럼 $\mathbb{K}=\mathbb{Q}(\theta)$를 만족하는 임의의 $\theta\in \mathcal{O}_\mathbb{K}$에 대하여 $p$는 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나눈다. 특히 $\mathbb{K}$는 power basis를 갖지 않는다. 
:::
::: 증명
만일 $p$가 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나누지 않는다면 [정리 5](#thm5){: data-lid="1whhq" }에 의하여 $p$ 위에 있는 residue degree $d$의 서로 다른 prime ideal들은 $\mathbb{F}_p[\x]$의 서로 다른 degree $d$ monic irreducible polynomial들에 대응되므로 가정에 모순이다. 
:::

Dedekind는 이러한 현상이 실제로 일어나는 다음의 예시를 제시하였다. 

::: 예시 9 (Dedekind)
$f=\x^3+\x^2-2\x+8$이라 하자. $\mathbb{F}_3$에서 $f(0)=2$, $f(1)=2$, $f(-1)=1$이므로 $f$는 $\mathbb{F}_3$에서 해를 갖지 않는다. $f$의 degree는 $3$이므로 $f$는 $\mathbb{F}_3[\x]$에서 irreducible이고, monic이므로 $\mathbb{Q}[\x]$에서도 irreducible이다. ([\[체론\] §원분확대, ⁋보조정리 3](/ko/math/field_theory/cyclotomic_extensions#lem3){: data-lid="m9blv" }) $f$의 해 $\theta$에 대하여 $\mathbb{K}=\mathbb{Q}(\theta)$라 하자. 우선 $\eta=(\theta^2+\theta)/2$라 하고 $\theta^3=-\theta^2+2\theta-8$을 이용하면 

$$\theta^2=-\theta+2\eta,\qquad \theta\eta=\frac{\theta^3+\theta^2}{2}=\theta-4,\qquad \eta^2=\frac{(\theta+1)\theta\eta}{2}=\frac{(\theta+1)(\theta-4)}{2}=-2-2\theta+\eta\tag{3}$$

를 얻는다. 따라서 $M=\mathbb{Z}\oplus \mathbb{Z}\theta\oplus \mathbb{Z}\eta$는 $\mathbb{K}$의 subring이고, finitely generated $\mathbb{Z}$-module이므로 그 원소는 모두 algebraic integer이다. 식 (3)으로부터 $1,\theta,\eta$를 곱하는 선형사상의 trace를 계산하면

$$\tr_{\mathbb{K}/\mathbb{Q}}(1)=3,\qquad \tr_{\mathbb{K}/\mathbb{Q}}(\theta)=-1,\qquad \tr_{\mathbb{K}/\mathbb{Q}}(\eta)=2$$

이고, 다시 식 (3)에 의하여 $\theta^2,\theta\eta,\eta^2$의 trace는 각각 $5,-13,-2$이다. 따라서

$$\Delta_{\mathbb{K}/\mathbb{Q}}(1,\theta,\eta)=\det\begin{pmatrix}3&-1&2\\-1&5&-13\\2&-13&-2\end{pmatrix}=-503$$

이고 $503$은 prime이므로, [§판별식, ⁋명제 7](/ko/math/algebraic_number_theory/discriminants#prop7){: data-lid="z4i4u" }에 의하여 $\mathcal{O}_\mathbb{K}=M$이고 $\Delta_\mathbb{K}=-503$이다. 

이제 $2$의 분해를 계산하자. 식 (3)에 의하여 ring homomorphism $\mathcal{O}_\mathbb{K}\rightarrow \mathbb{F}_2$는 다음의 식

$$a^2=a,\qquad ab=a,\qquad b^2=b$$

를 만족하는 $\theta,\eta$의 image $a,b\in \mathbb{F}_2$에 의해 결정되고, 이를 만족하는 $(a,b)$는 $(0,0),(0,1),(1,1)$의 세 개이다. 이들의 kernel은 $2$ 위에 있고 residue degree가 $1$인 서로 다른 세 prime ideal이며, $[\mathbb{K}:\mathbb{Q}]=3$이므로 [정리 3](#thm3){: data-lid="bhgpp" }에 의하여 $2$는 $\mathbb{K}$에서 split completely한다. 그런데 $\mathbb{F}_2[\x]$의 degree $1$ monic polynomial은 $\x$와 $\x+1$ 두 개뿐이므로, [따름정리 8](#cor8){: data-lid="9vrsa" }에 의하여 $\mathbb{K}$는 power basis를 갖지 않는다. 

이를 직접 확인할 수도 있다. $\theta'=c+u\theta+v\eta$ ($c,u,v\in \mathbb{Z}$)에 대하여 $\mathbb{Z}[\theta']=\mathbb{Z}[\theta'-c]$이므로 $c=0$이라 해도 좋고, 식 (3)을 이용하면 

$$\theta'^2=(-8uv-2v^2)+(-u^2+2uv-2v^2)\theta+(2u^2+v^2)\eta$$

이다. 따라서 $1,\theta',\theta'^2$을 $1,\theta,\eta$로 나타내는 행렬의 행렬식은 

$$u(2u^2+v^2)-v(-u^2+2uv-2v^2)=2u^3+u^2v-uv^2+2v^3$$

이고, $u^2v-uv^2=uv(u-v)$는 항상 짝수이므로 이 값 또한 항상 짝수이다. $\mathbb{K}=\mathbb{Q}(\theta')$라면 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta']]$는 이 값의 절댓값이므로 ([§판별식, ⁋보조정리 6](/ko/math/algebraic_number_theory/discriminants#lem6){: data-lid="ftski" }) 짝수이다. 

한편 $\mathbb{F}_2[\x]$에서 $\overline{f}=\x^2(\x+1)$이므로, [정리 5](#thm5){: data-lid="0nu44" }의 가정을 확인하지 않고 $\theta$에 적용하면 $2$가 $\mathbb{K}$에서 ramified라는 잘못된 결론을 얻는다. 실제로 $\Delta(f)=2^2\cdot(-503)$이고 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]=2$이므로 $\theta$는 $p=2$에서 이 가정을 만족하지 않는다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
