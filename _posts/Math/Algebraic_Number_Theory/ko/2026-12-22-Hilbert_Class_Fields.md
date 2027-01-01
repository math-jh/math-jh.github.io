---
title: "Hilbert class field"
description: "Number field의 Hilbert class field를 정의하고, 그 Galois group이 class group과 isomorphic하며 split completely하는 prime ideal이 정확히 principal prime ideal임을 보인다. Discriminant가 -20과 -23인 quadratic field의 Hilbert class field를 구하여 이차형식으로 나타나는 소수를 판정하고, principal ideal theorem과 narrow Hilbert class field를 살펴본다."
excerpt: "Hilbert class field와 class group, principal prime ideal의 분해, principal ideal theorem, narrow Hilbert class field"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/hilbert_class_fields
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 16

published: false
---

$\mathbb{Q}(\sqrt{-5})$의 모든 place는 $\mathbb{Q}(\sqrt{-5},i)$에서 unramified이고, $\mathbb{Q}(\sqrt{-23})$의 모든 place는 $\x^3-\x-1$의 splitting field에서 unramified이다. ([§국소체의 확대, ⁋예시 17](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex17){: data-lid="x9ovz" }, [§분해군과 Frobenius, ⁋예시 14](/ko/math/algebraic_number_theory/frobenius_elements#ex14){: data-lid="2u78v" }) 이들의 degree는 $2$와 $3$이고, 이는 각각의 class number와 같다. 이번 글에서는 이것이 우연이 아니라, 임의의 number field $\mathbb{K}$가 $\Cl(\mathbb{K})$를 Galois group으로 갖는 extension을 갖는다는 것을 보인다. 그럼 $\mathcal{O}_\mathbb{K}$의 prime ideal이 principal인지는 이 extension에서의 분해로 판정되고, 특히 어떤 prime이 $x^2+5y^2$의 꼴인지와 같은 문제를 polynomial의 $\mathbb{F}_p$에서의 해에 대한 문제로 바꿀 수 있다. 

이번 글에서도 $\mathbb{K}$의 algebraic closure를 고정하고, abelian extension은 이에 포함된 finite extension을 의미한다. 

## Hilbert class field의 정의

::: 정의 1
Number field $\mathbb{K}$의 modulus $\mathfrak{m}=1$에 대한 ray class field $\mathbb{K}(1)$을 $\mathbb{K}$의 *Hilbert class field*라 부른다. 
:::

이번 글에서는 이를 $\mathbb{H}$로 적는다. 

::: 정리 2
Number field $\mathbb{K}$의 Hilbert class field $\mathbb{H}$에 대하여 다음이 성립한다. 

1. $\mathbb{H}$는 $\mathbb{K}$의 모든 place가 unramified인 $\mathbb{K}$의 가장 큰 abelian extension이다. 즉 $\mathbb{K}$의 모든 place는 $\mathbb{H}$에서 unramified이고, 같은 성질을 갖는 임의의 abelian extension은 $\mathbb{H}$에 포함된다. 
2. Artin map은 isomorphism $\Cl(\mathbb{K})\cong\Gal(\mathbb{H}/\mathbb{K})$를 정의한다. 특히 $[\mathbb{H}:\mathbb{K}]=h_\mathbb{K}$이다. 
3. $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$ 위에 있는 $\mathcal{O}_\mathbb{H}$의 prime ideal의 residue degree는 $\Cl(\mathbb{K})$에서의 $\mathfrak{p}$의 class의 order이다. 특히 $\mathfrak{p}$가 $\mathbb{H}$에서 split completely하는 것과 $\mathfrak{p}$가 principal ideal인 것이 동치이다. 
4. Subfield $\mathbb{F}\subseteq \mathbb{K}$에 대하여 $\mathbb{K}/\mathbb{F}$가 Galois extension이라면 $\mathbb{H}/\mathbb{F}$ 또한 Galois extension이다. 
:::
::: 증명
1. [§존재정리와 분류정리, ⁋명제 10](/ko/math/algebraic_number_theory/existence_theorem#prop10){: data-lid="r89ta" }에 의하여 abelian extension $\mathbb{L}$이 $\mathbb{H}$에 포함되는 것은 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}=1$인 것과 동치이고, [§Conductor와 norm residue symbol, ⁋정리 4](/ko/math/algebraic_number_theory/conductors#thm4){: data-lid="rtcmk" }에 의하여 이는 $\mathbb{K}$의 모든 place가 $\mathbb{L}$에서 unramified인 것과 동치이다. 
2. $\Cl_\mathfrak{m}(\mathbb{K})$는 $\mathfrak{m}=1$일 때 $\Cl(\mathbb{K})$이다. 
3. 이는 [§Artin 상호법칙, ⁋따름정리 3](/ko/math/algebraic_number_theory/artin_reciprocity#cor3){: data-lid="lexq4" }에서 $\mathfrak{m}=1$로 둔 것이다. 
4. $\mathbb{F}$를 고정하는 embedding $\sigma:\mathbb{H}\rightarrow\overline{\mathbb{K}}$에 대하여 $\sigma(\mathbb{K})=\mathbb{K}$이고, $\sigma(\mathbb{H})$는 $\mathbb{K}$의 모든 place가 unramified인 abelian extension이다. 따라서 첫째 결과에 의하여 $\sigma(\mathbb{H})\subseteq \mathbb{H}$이고, degree가 같으므로 $\sigma(\mathbb{H})=\mathbb{H}$이다. 
:::

첫째 결과에서 infinite place에 대한 조건은 생략할 수 없다. 이를 생략한 경우는 이 글의 마지막 절에서 다룬다. 또, 셋째 결과를 [§존재정리와 분류정리, ⁋명제 10](/ko/math/algebraic_number_theory/existence_theorem#prop10){: data-lid="le89l" }의 둘째 결과와 비교하면, $\mathfrak{m}=1$인 경우에는 합동식에 대한 조건이 없으므로 모든 nonzero prime ideal에 대하여 판정이 성립한다. 

이 결과를 사용하면 주어진 extension이 $\mathbb{H}$인지를 쉽게 확인할 수 있다. $\mathbb{K}$의 모든 place가 unramified이고 degree가 $h_\mathbb{K}$인 abelian extension은 정리의 첫째와 둘째 결과에 의하여 반드시 $\mathbb{H}$이기 때문이다. 

## 이차형식으로 나타나는 소수

$\mathbb{K}$가 imaginary quadratic field라면 principal ideal의 absolute norm은 하나의 이차식의 값이다. $\Delta_\mathbb{K}=-4n$인 경우 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt{-n}]$이고 $N_{\mathbb{K}/\mathbb{Q}}(x+y\sqrt{-n})=x^2+ny^2$이다. $\Delta_\mathbb{K}=-n$이 홀수인 경우에는 $\omega=(1+\sqrt{-n})/2$에 대하여 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\omega]$이고 $N_{\mathbb{K}/\mathbb{Q}}(x+y\omega)=x^2+xy+\frac{n+1}{4}y^2$이다. 

::: 명제 3
Imaginary quadratic field $\mathbb{K}$와 그 Hilbert class field $\mathbb{H}$, 그리고 $\Delta_\mathbb{K}$를 나누지 않는 소수 $p$에 대하여, $p=N_{\mathbb{K}/\mathbb{Q}}(\alpha)$인 $\alpha\in \mathcal{O}_\mathbb{K}$가 존재하는 것과 $p$가 $\mathbb{H}$에서 split completely하는 것이 동치이다. 
:::
::: 증명
$p=N_{\mathbb{K}/\mathbb{Q}}(\alpha)$라 하자. $\mathfrak{p}=(\alpha)$의 absolute norm은 $p$이므로 $\mathfrak{p}$는 residue degree가 $1$인 prime ideal이고, $p$는 $\mathbb{K}$에서 unramified이므로 split completely한다. $p$ 위에 있는 다른 prime ideal은 $\alpha$의 conjugate로 생성되므로 역시 principal이다. 따라서 [정리 2](#thm2){: data-lid="4kfzq" }에 의하여 두 prime ideal은 모두 $\mathbb{H}$에서 split completely하고, $p$는 $\mathbb{H}$에서 split completely한다. 

거꾸로 $p$가 $\mathbb{H}$에서 split completely한다면 $p$ 위에 있는 $\mathcal{O}_\mathbb{K}$의 prime ideal $\mathfrak{p}$는 $\mathfrak{N}(\mathfrak{p})=p$를 만족하고 $\mathbb{H}$에서 split completely한다. [정리 2](#thm2){: data-lid="j45l4" }에 의하여 $\mathfrak{p}=(\alpha)$이고, $\mathbb{K}$가 imaginary quadratic field이므로 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)>0$, 즉 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)=p$이다. 
:::

::: 예시 4
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$라 하고 $\mathbb{L}=\mathbb{K}(i)$라 하자. $-1$은 unit이므로 $2$ 위에 있지 않은 prime ideal은 $\mathbb{L}$에서 unramified이고, $(-1)(\sqrt{-5})^2=5\equiv 1\pmod{4}$이므로 $2$ 위에 있는 prime ideal도 unramified이다. ([§국소체의 확대, ⁋따름정리 15](/ko/math/algebraic_number_theory/extensions_of_local_fields#cor15){: data-lid="zacnd" }) $\mathbb{K}$의 infinite place는 complex place 하나이므로 역시 unramified이다. 즉 $\mathbb{L}/\mathbb{K}$는 모든 place가 unramified인 degree $2$의 abelian extension이고, $h_\mathbb{K}=2$이므로 ([§Minkowski 이론과 class number, ⁋예시 8](/ko/math/algebraic_number_theory/minkowski_theory#ex8){: data-lid="7poza" }) $\mathbb{H}=\mathbb{K}(i)=\mathbb{Q}(i,\sqrt{5})$이다. 

$p$가 $2,5$가 아닌 prime이라 하자. [명제 3](#prop3){: data-lid="jv60a" }에 의하여 $p=x^2+5y^2$이 정수해를 갖는 것은 $p$가 $\mathbb{Q}(i)$와 $\mathbb{Q}(\sqrt{5})$에서 모두 split completely하는 것과 동치이고, 이는 $p\equiv 1\pmod{4}$이고 $p\equiv\pm 1\pmod{5}$라는 것이다. 따라서 

$$p=x^2+5y^2\iff p\equiv 1,9\pmod{20}$$

이다. 가령 $29=3^2+5\cdot 2^2$, $41=6^2+5\cdot 1^2$, $61=4^2+5\cdot 3^2$이다. 제외한 두 소수 중 $5=0^2+5\cdot 1^2$은 이 꼴이고 $2$는 그렇지 않다. 

$\mathbb{K}$에서 split completely하는 나머지 prime은 $p\equiv 3,7\pmod{20}$인 것들이다. ([§이차체와 원분체, ⁋예시 10](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#ex10){: data-lid="awcp0" }) 이러한 $p$ 위에 있는 $\mathfrak{p}$는 principal이 아니므로 $\mathfrak{p}_2=(2,1+\sqrt{-5})$와 같은 class에 속하고, $\mathfrak{p}_2^2=(2)$이므로 $\mathfrak{p}\mathfrak{p}_2=(a+b\sqrt{-5})$의 꼴이다. $a^2+5b^2=2p$이므로 $a$와 $b$의 홀짝은 같고, $a=2x+y$, $b=y$로 두면 

$$p=\frac{(2x+y)^2+5y^2}{2}=2x^2+2xy+3y^2$$

이다. 가령 $(x,y)=(0,1)$과 $(1,1)$에서의 값은 각각 $3$과 $7$이다. 
:::

위의 예시에서 $\mathbb{H}$는 $\mathbb{Q}$의 abelian extension이고, 따라서 판정이 $p$에 대한 합동식으로 주어졌다. $\mathbb{Q}(\sqrt{-23})$에서는 상황이 다르다. 

::: 예시 5
$\mathbb{K}=\mathbb{Q}(\sqrt{-23})$이라 하고, $h=\x^3-\x-1$의 세 해를 $\theta_1,\theta_2,\theta_3$, $h$의 $\mathbb{Q}$ 위에서의 splitting field를 $\mathbb{L}$이라 하자. $\Gal(\mathbb{L}/\mathbb{Q})\cong S_3$이고 $\mathbb{K}\subseteq \mathbb{L}$이므로 ([§분해군과 Frobenius, ⁋예시 14](/ko/math/algebraic_number_theory/frobenius_elements#ex14){: data-lid="8lfcu" }) $\mathbb{L}/\mathbb{K}$는 degree $3$의 cyclic extension이고, $\mathbb{L}=\mathbb{K}(\theta_i)$이며 $h$는 $\mathbb{K}$ 위에서의 $\theta_i$의 minimal polynomial이다. 

$\mathbb{L}/\mathbb{K}$가 모든 place에서 unramified임을 different를 이용하여 확인하자. [§Different와 분기, ⁋정리 6](/ko/math/algebraic_number_theory/different_and_ramification#thm6){: data-lid="8kghz" }에 의하여 세 원소 $h'(\theta_i)=3\theta_i^2-1$은 모두 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}$에 속한다. $\mathfrak{P}$가 $\mathcal{O}_\mathbb{L}$의 nonzero prime ideal이라 하자. 세 원소의 곱은 $\pm\Delta(h)=\pm 23$이므로, $\mathfrak{P}$가 $23$ 위에 있지 않다면 $h'(\theta_i)\not\in \mathfrak{P}$이다. $\mathfrak{P}$가 $23$ 위에 있다면, $\mathbb{F}_{23}[\x]$에서의 분해 

$$\x^3-\x-1=(\x-3)(\x-10)^2$$

에 의하여 적당한 $i$에 대해 $\theta_i\equiv 3\pmod{\mathfrak{P}}$이고, 이 때 $h'(\theta_i)\equiv 26\equiv 3\not\equiv 0\pmod{\mathfrak{P}}$이다. 어느 경우에나 $\mathfrak{P}$는 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}$를 나누지 않으므로 [§Different와 분기, ⁋따름정리 8](/ko/math/algebraic_number_theory/different_and_ramification#cor8){: data-lid="qgqpx" }에 의하여 $\mathbb{K}$ 위에서 unramified이다. $\mathbb{K}$의 infinite place는 complex place이므로 unramified이다. $h_\mathbb{K}=3$이므로 ([§Minkowski 이론과 class number, ⁋예시 9](/ko/math/algebraic_number_theory/minkowski_theory#ex9){: data-lid="o01iu" }) $\mathbb{H}=\mathbb{L}=\mathbb{K}(\theta)$, $\theta^3-\theta-1=0$이다. 

$p\neq 23$이라 하자. $\mathbb{L}$에서 $p$ 위에 있는 prime ideal의 Frobenius element의 order가 $1,2,3$인 것은 각각 $\mathbb{F}_p[\x]$에서 $h$가 서로 다른 세 일차식의 곱인 것, 일차식과 irreducible 이차식의 곱인 것, irreducible인 것과 동치이고, 둘째 경우는 $p$가 $\mathbb{K}$에서 inert인 경우이다. 따라서 [명제 3](#prop3){: data-lid="y8i35" }에 의하여 

$$p=x^2+xy+6y^2\iff\text{$\x^3-\x-1$ has three distinct roots in $\mathbb{F}_p$}$$

이다. $p=23$은 제외해야 한다. $23=(-1)^2+(-1)\cdot 2+6\cdot 2^2$이지만 $\mathbb{F}_{23}$에서 $h$의 해는 $3$과 $10$뿐이기 때문이다. Frobenius element의 order가 $3$인 경우 $p$ 위에 있는 두 prime ideal은 principal이 아니다. $\Cl(\mathbb{K})\cong \mathbb{Z}/3\mathbb{Z}$이므로 이들의 class는 $\mathfrak{p}_2=(2,\omega)$, $\omega=(1+\sqrt{-23})/2$의 class와 그 역원이고, 따라서 그 중 하나 $\mathfrak{p}$에 대하여 $\mathfrak{p}\mathfrak{p}_2$는 principal이다. $a+b\omega\in \mathfrak{p}_2$인 것은 $a$가 짝수인 것과 동치이므로 $\mathfrak{p}\mathfrak{p}_2=(2x+y\omega)$라 하면 $2p=4x^2+2xy+6y^2$, 즉 $p=2x^2+xy+3y^2$이다. 거꾸로 $p=2x^2+xy+3y^2$이라면 $(2x+y\omega)$는 absolute norm이 $2p$이고 $\mathfrak{p}_2$로 나누어떨어지므로 $\mathfrak{p}_2\mathfrak{p}$의 꼴이고, $\mathfrak{p}$는 principal이 아니다. 작은 $p$에 대하여 이들은 다음과 같다. 

$$\begin{array}{ll}\text{three linear factors},\quad p=x^2+xy+6y^2&59,101,167,173,211,223,271,307,\ldots\\\text{irreducible},\quad p=2x^2+xy+3y^2&2,3,13,29,31,41,47,71,\ldots\\\text{linear times quadratic},\quad \text{$p$ is inert in $\mathbb{K}$}&5,7,11,17,19,37,43,53,\ldots\end{array}$$

각 종류의 $p$ 위에 있는 $\mathcal{O}_\mathbb{K}$와 $\mathcal{O}_\mathbb{H}$의 prime ideal들은 다음과 같이 놓인다. 

{% diagram Math/Algebraic_Number_Theory/Hilbert_Class_Fields-1.svg width="34.58em" alt="Hilbert class field에서 prime이 분해되는 세 가지 모양" %}

가령 $\mathbb{F}_{59}$에서 세 해는 $4,13,42$이고 $59=5^2+5\cdot 2+6\cdot 2^2$이며, $\mathbb{F}_{101}$에서 세 해는 $20,89,93$이고 $101=1^2+1\cdot 4+6\cdot 4^2$이다. $5000$ 이하의 prime 중 $23$을 제외한 $668$개를 모두 확인하면 위의 순서대로 $107$, $224$, $337$개이고 항상 주어진 동치가 성립한다. 
:::

$p$가 홀수라면 $p=x^2+xy+6y^2$에서 $x(x+y)$가 홀수이므로 $x$는 홀수, $y$는 짝수이고, 

$$x^2+xy+6y^2=\left(x+\frac{y}{2}\right)^2+23\left(\frac{y}{2}\right)^2$$

이므로 위의 조건은 $p=x^2+23y^2$이 정수해를 갖는 것과도 동치이다. 가령 $59=6^2+23$이고 $101=3^2+23\cdot 2^2$이다. 

$59\equiv 13\pmod{23}$이지만 $59$와 $13$은 [예시 5](#ex5){: data-lid="wpwmq" }에서 서로 다른 종류에 속한다. 즉 $p$를 $\lvert\Delta_\mathbb{K}\rvert$로 나눈 나머지로는 이들을 구별할 수 없고, 이는 다른 어떤 modulus를 사용하더라도 마찬가지이다. 

::: 명제 6
$\mathbb{Q}$의 Galois extension $\mathbb{L}$과 양의 정수 $N$, 그리고 $(\mathbb{Z}/N\mathbb{Z})^\times$의 subset $A$가 주어졌다 하자. 유한히 많은 예외를 제외한 모든 소수 $p$에 대하여 $p$가 $\mathbb{L}$에서 split completely하는 것과 $p\bmod N\in A$인 것이 동치라면, $\mathbb{L}\subseteq \mathbb{Q}(\zeta_N)$이다. 특히 $\mathbb{L}/\mathbb{Q}$는 abelian extension이다. 
:::
::: 증명
$\mathbb{L}\mathbb{Q}(\zeta_N)$에서 split completely하는 prime은 무한히 많고 ([§Zeta 함수와 L-함수, ⁋명제 13](/ko/math/algebraic_number_theory/zeta_and_l_functions#prop13){: data-lid="j2556" }), 이러한 $p$는 $\mathbb{L}$과 $\mathbb{Q}(\zeta_N)$에서 모두 split completely한다. $N\equiv 2\pmod{4}$라면 $N$을 $N/2$로 바꾸어도 $\mathbb{Q}(\zeta_N)$과 홀수 소수에 대한 조건은 달라지지 않으므로, $N\not\equiv 2\pmod{4}$라 해도 좋다. 그럼 유한 개를 제외한 이러한 $p$는 $p\equiv 1\pmod{N}$이고 ([§이차체와 원분체, ⁋따름정리 6](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#cor6){: data-lid="md30a" }), 따라서 $1\in A$이다. 그럼 유한히 많은 예외를 제외하고 $p\equiv 1\pmod{N}$인 모든 prime은 $\mathbb{L}$에서 split completely한다. 즉 $\mathbb{Q}(\zeta_N)$에서 split completely하는 prime은 유한 개를 제외하고 $\mathbb{L}$에서도 split completely하므로, [§Zeta 함수와 L-함수, ⁋따름정리 14](/ko/math/algebraic_number_theory/zeta_and_l_functions#cor14){: data-lid="3kwbt" }에 의하여 $\mathbb{L}\subseteq \mathbb{Q}(\zeta_N)$이다. 
:::

$\mathbb{Q}(\sqrt{-23})$의 Hilbert class field는 $\mathbb{Q}$ 위에서의 Galois group이 $S_3$이므로, $p=x^2+xy+6y^2$이 정수해를 갖는지를 $p$에 대한 합동식으로 판정하는 것은 불가능하다. 이 경우 $\x^3-\x-1$의 $\mathbb{F}_p$에서의 해의 개수가 그 역할을 대신한다. 

## Principal ideal theorem

Hilbert class field는 $\mathbb{K}$의 ideal을 principal로 만드는 extension이기도 하다. 

::: 정리 7 (Principal ideal theorem)
Number field $\mathbb{K}$의 Hilbert class field $\mathbb{H}$와 $\mathcal{O}_\mathbb{K}$의 임의의 fractional ideal $\mathfrak{a}$에 대하여, $\mathfrak{a}\mathcal{O}_\mathbb{H}$는 principal ideal이다. 
:::

우리는 이 정리를 증명하지 않고 아래에서 두 예시를 직접 확인한다. 이는 $\mathbb{K}$의 ideal에 대한 주장이고, $\mathcal{O}_\mathbb{H}$가 PID라는 것을 의미하지는 않는다. 또 [정리 2](#thm2){: data-lid="jcjia" }와는 다른 종류의 결과이다. [정리 2](#thm2){: data-lid="m9y8c" }에 의하면 principal이 아닌 prime ideal $\mathfrak{p}$는 $\mathbb{H}$에서 residue degree가 $1$보다 큰 prime ideal들로 분해되는데, [정리 7](#thm7){: data-lid="v0i0y" }은 이러한 prime ideal들의 곱이 principal이라는 것이다. 

::: 예시 8
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$이고 $\mathbb{H}=\mathbb{K}(i)$라 하자. $\Cl(\mathbb{K})$는 $\mathfrak{p}_2=(2,1+\sqrt{-5})$의 class로 생성되므로 $\mathfrak{p}_2 \mathcal{O}_\mathbb{H}$가 principal임을 보이면 충분하다. $(1+i)^2=2i$이므로 $(\mathfrak{p}_2 \mathcal{O}_\mathbb{H})^2=2\mathcal{O}_\mathbb{H}=(1+i)^2$이고, 따라서 $\mathfrak{p}_2 \mathcal{O}_\mathbb{H}=(1+i)$이다. $\mathfrak{p}_3=(3,1+\sqrt{-5})$에 대해서는 $\mathfrak{p}_2\mathfrak{p}_3=(1+\sqrt{-5})$이므로 ([§Minkowski 이론과 class number, ⁋예시 8](/ko/math/algebraic_number_theory/minkowski_theory#ex8){: data-lid="si6ar" }) $\varepsilon=(1+\sqrt{5})/2$에 대하여 

$$\mathfrak{p}_3 \mathcal{O}_\mathbb{H}=\left(\frac{1+i\sqrt{5}}{1+i}\right)=\left(\frac{1+\sqrt{5}}{2}+\frac{\sqrt{5}-1}{2}i\right)=(\varepsilon+\varepsilon^{-1}i)$$

이다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{-23})$의 경우 $\Cl(\mathbb{K})$는 $2$ 위에 있는 prime ideal의 class로 생성된다. $2$ 위에 있는 두 prime ideal은 principal이 아니므로 $\mathbb{H}/\mathbb{K}$에서 inert이고, 이들 위에 있는 $\mathcal{O}_\mathbb{H}$의 prime ideal의 absolute norm은 $2^3=8$이다. 따라서 absolute norm이 $8$인 $\mathcal{O}_\mathbb{H}$의 원소를 찾으면 된다. $h=\x^3-\x-1$의 세 해 $\theta_1,\theta_2,\theta_3$에 대하여 $\beta=\theta_1^2-\theta_2$라 하면, $\Gal(\mathbb{H}/\mathbb{K})$는 세 해의 cyclic permutation들로 이루어지므로 

$$N_{\mathbb{H}/\mathbb{K}}(\beta)=(\theta_1^2-\theta_2)(\theta_2^2-\theta_3)(\theta_3^2-\theta_1)$$

이다. $\theta_i^3=\theta_i+1$, $\theta_1\theta_2\theta_3=1$, $\theta_1+\theta_2+\theta_3=0$, $\theta_1^2+\theta_2^2+\theta_3^2=2$를 이용하여 이를 전개하면, $T=\theta_1\theta_2^2+\theta_2\theta_3^2+\theta_3\theta_1^2$에 대하여 $N_{\mathbb{H}/\mathbb{K}}(\beta)=-3-T$를 얻는다. $T$와 $T'=\theta_1^2\theta_2+\theta_2^2\theta_3+\theta_3^2\theta_1$의 합은 $(\theta_1+\theta_2+\theta_3)(\theta_1\theta_2+\theta_2\theta_3+\theta_3\theta_1)-3\theta_1\theta_2\theta_3=-3$이고 차는 $\pm\prod_{i<j}(\theta_i-\theta_j)=\pm\sqrt{-23}$이므로 

$$N_{\mathbb{H}/\mathbb{K}}(\beta)=\frac{-3\pm\sqrt{-23}}{2}$$

이고, 그 absolute norm은 $8$이다. 따라서 $(\beta)$는 $2$ 위에 있는 $\mathcal{O}_\mathbb{H}$의 두 prime ideal 중 하나이고, $\theta_1$과 $\theta_2$를 서로 바꾸면 나머지 하나의 generator를 얻는다. 즉 $2$ 위에 있는 $\mathcal{O}_\mathbb{K}$의 두 prime ideal은 $\mathcal{O}_\mathbb{H}$에서 모두 principal이다. 
:::

## Narrow Hilbert class field

$\mathfrak{m}_0=\mathcal{O}_\mathbb{K}$이고 $\mathfrak{m}_\infty$가 $\mathbb{K}$의 모든 real place들의 집합인 modulus $\mathfrak{m}$에 대한 ray class field를 $\mathbb{K}$의 *narrow Hilbert class field*라 부르고 $\mathbb{H}^+$로 적자. 

::: 명제 9
Number field $\mathbb{K}$의 narrow Hilbert class field $\mathbb{H}^+$에 대하여 다음이 성립한다. 

1. $\mathbb{H}^+$는 $\mathbb{K}$의 모든 finite place가 unramified인 $\mathbb{K}$의 가장 큰 abelian extension이다. 
2. Artin map은 isomorphism $\Cl^+(\mathbb{K})\cong\Gal(\mathbb{H}^+/\mathbb{K})$를 정의한다. 
3. $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$가 $\mathbb{H}^+$에서 split completely하는 것과 $\mathfrak{p}$가 totally positive generator를 갖는 것이 동치이다. 
:::
::: 증명
$\mathbb{L}\subseteq \mathbb{H}^+$인 것은 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$의 finite part가 $\mathcal{O}_\mathbb{K}$인 것과 동치이므로, 첫째 결과는 [정리 2](#thm2){: data-lid="paqca" }와 같이 [§Conductor와 norm residue symbol, ⁋정리 4](/ko/math/algebraic_number_theory/conductors#thm4){: data-lid="x9hza" }에서 나온다. 나머지는 [§존재정리와 분류정리, ⁋정의 9](/ko/math/algebraic_number_theory/existence_theorem#def9){: data-lid="sc52f" }와 [§존재정리와 분류정리, ⁋명제 10](/ko/math/algebraic_number_theory/existence_theorem#prop10){: data-lid="pa0iz" }이다. 
:::

정의에 의하여 $\mathbb{H}\subseteq \mathbb{H}^+$이고, $\mathbb{K}$가 real place를 갖지 않으면 $\mathbb{H}=\mathbb{H}^+$이다. Real quadratic field의 경우 [§Ray class group, ⁋명제 8](/ko/math/algebraic_number_theory/ray_class_groups#prop8){: data-lid="fsl5w" }에 의하여 $[\mathbb{H}^+:\mathbb{H}]$는 fundamental unit의 norm이 $-1$일 때 $1$, $1$일 때 $2$이다. $\mathcal{O}_\mathbb{K}$의 principal ideal $(\alpha)$가 totally positive generator를 갖는 것은, $N_{\mathbb{K}/\mathbb{Q}}(\alpha\eta)>0$인 unit $\eta$가 존재하는 것과 동치이다. $\alpha\eta$와 $-\alpha\eta$ 중 하나가 totally positive이기 때문이다. 

::: 예시 10
$\mathbb{K}=\mathbb{Q}(\sqrt{3})$이라 하면 $h_\mathbb{K}=1$이고 $h_\mathbb{K}^+=2$이므로 ([§Ray class group, ⁋예시 9](/ko/math/algebraic_number_theory/ray_class_groups#ex9){: data-lid="bi2nn" }) $\mathbb{H}=\mathbb{K}$이다. $\mathbb{K}(i)/\mathbb{K}$의 모든 finite place는 unramified이므로 ([§국소체의 확대, ⁋예시 17](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex17){: data-lid="kt2z7" }) $\mathbb{H}^+=\mathbb{K}(i)=\mathbb{Q}(\zeta_{12})$이다. $p\neq 2,3$이 $\mathbb{K}$에서 split completely한다 하면 $p\equiv\pm 1\pmod{12}$이고, $p$ 위에 있는 prime ideal은 principal이므로 $p$와 $-p$ 중 하나는 $x^2-3y^2$의 꼴이다. $p$가 $\mathbb{Q}(\zeta_{12})$에서 split completely하는 것은 $p\equiv 1\pmod{12}$인 것과 동치이므로, [명제 9](#prop9){: data-lid="qhct7" }에 의하여 

$$p=x^2-3y^2\iff p\equiv 1\pmod{12},\qquad -p=x^2-3y^2\iff p\equiv 11\pmod{12}$$

이다. 가령 $13=4^2-3\cdot 1^2$이고 $-11=1^2-3\cdot 2^2$이다. 
:::

마지막으로 $\mathbb{H}$와 $\mathbb{H}^+$가 모두 자명하지 않은 경우를 살펴보자. 

::: 예시 11
$\mathbb{K}=\mathbb{Q}(\sqrt{34})$라 하자. $h_\mathbb{K}=2$이고 $\Cl^+(\mathbb{K})$는 order $4$의 cyclic group이다. ([§Ray class group, ⁋예시 9](/ko/math/algebraic_number_theory/ray_class_groups#ex9){: data-lid="i7iqu" }) 우리의 주장은 다음의 두 식

$$\mathbb{H}=\mathbb{K}(\sqrt{2})=\mathbb{Q}(\sqrt{2},\sqrt{17}),\qquad \mathbb{H}^+=\mathbb{H}\left(\sqrt{-(5+2\sqrt{2})}\right)$$

이 성립한다는 것이다. 

$2$ 위에 있지 않은 prime ideal은 $\mathbb{K}(\sqrt{2})$에서 unramified이다. $\mathbb{K}(\sqrt{2})=\mathbb{K}(\sqrt{17})$이고 $17\equiv 1\pmod{4}$이므로 $2$ 위에 있는 prime ideal도 unramified이고, $2>0$이므로 두 real place도 unramified이다. ([§국소체의 확대, ⁋따름정리 15](/ko/math/algebraic_number_theory/extensions_of_local_fields#cor15){: data-lid="w32q0" }) $h_\mathbb{K}=2$이므로 첫째 식을 얻는다. 

$a=-(5+2\sqrt{2})$, $a'=-(5-2\sqrt{2})$라 하면 $aa'=17$이고 $a+a'=-10$이다. $\mathbb{L}=\mathbb{H}(\sqrt{a})$라 하고 $\mathbb{L}/\mathbb{H}$의 finite place를 살펴보자. $\mathcal{O}_\mathbb{H}$의 prime ideal $\mathfrak{P}$가 $2$와 $17$ 위에 있지 않으면 $v_\mathfrak{P}(a)=0$이다. $\mathfrak{P}$가 $17$ 위에 있다면, $a$와 $a'$이 생성하는 ideal은 $10$과 $17$을 포함하므로 $v_\mathfrak{P}(a)$와 $v_\mathfrak{P}(a')$ 중 하나는 $0$이고, 이들의 합은 $v_\mathfrak{P}(17)=2v_\mathfrak{P}(\sqrt{17})$이므로 $v_\mathfrak{P}(a)$는 짝수이다. 또 

$$a-(1+\sqrt{2})^2=-(5+2\sqrt{2})-(3+2\sqrt{2})=-4(2+\sqrt{2})$$

이고 $1+\sqrt{2}$는 unit이므로, $c=(1+\sqrt{2})^{-1}$에 대하여 $ac^2\equiv 1\pmod{4}$이다. 따라서 [§국소체의 확대, ⁋따름정리 15](/ko/math/algebraic_number_theory/extensions_of_local_fields#cor15){: data-lid="01jz3" }에 의하여 $\mathcal{O}_\mathbb{H}$의 모든 nonzero prime ideal은 $\mathbb{L}$에서 unramified이고, $\mathbb{K}$의 모든 finite place 또한 $\mathbb{L}$에서 unramified이다. 

$\Gal(\mathbb{H}/\mathbb{K})$의 generator $\tau$는 $\sqrt{2}$와 $\sqrt{17}$의 부호를 모두 바꾼다. $\tau(a)=a'=(\sqrt{17}/\sqrt{a})^2$이므로 $\mathbb{L}/\mathbb{K}$는 Galois extension이고, $\tau$의 $\mathbb{L}$로의 임의의 extension $\widetilde{\tau}$는 $s\in\{\pm 1\}$에 대하여 $\widetilde{\tau}(\sqrt{a})=s\sqrt{17}/\sqrt{a}$를 만족한다. 그럼 $s$의 값에 관계없이 

$$\widetilde{\tau}^2(\sqrt{a})=\frac{-s\sqrt{17}}{s\sqrt{17}/\sqrt{a}}=-\sqrt{a}$$

이다. 즉 $\widetilde{\tau}$의 order는 $4$이고, $[\mathbb{L}:\mathbb{K}]\leq 4$이므로 $\mathbb{L}/\mathbb{K}$는 $\widetilde{\tau}$로 생성되는 degree $4$의 cyclic extension이고, $h_\mathbb{K}^+=4$이므로 [명제 9](#prop9){: data-lid="ju0ve" }에 의하여 $\mathbb{L}=\mathbb{H}^+$이다. $\sqrt{2}$를 $\pm\sqrt{2}$ 중 어느 것으로 보내더라도 $a$의 image는 음수이므로 $\mathbb{H}$의 네 real place는 모두 $\mathbb{H}^+$에서 ramified이다. 

$\mathbb{K}$에서 split completely하는 홀수 소수 $p$를 생각하자. 모든 unit의 norm은 $1$이므로, $p$ 위에 있는 prime ideal이 totally positive generator를 갖는 것은 $p=x^2-34y^2$이 정수해를 갖는 것과, principal이지만 totally positive generator를 갖지 않는 것은 $-p=x^2-34y^2$이 정수해를 갖는 것과 동치이다. 위의 결과에 의하여 $2$가 modulo $p$의 이차 비잉여라면 $p$와 $-p$는 모두 $x^2-34y^2$의 꼴이 아니다. $2$가 modulo $p$의 이차 잉여라면 $s^2\equiv 2\pmod{p}$인 $s$를 택할 때, $-(5+2s)$가 이차 잉여인 경우 $p$가, 이차 비잉여인 경우 $-p$가 $x^2-34y^2$의 꼴이다. $p=3$은 첫째 경우이다. $p=47$이면 $s=7$로 둘 때 $-(5+2s)\equiv 28\equiv 13^2$이고 $47=9^2-34$이다. $p=127$이면 $s=16$으로 둘 때 $-(5+2s)\equiv 90$이 이차 비잉여이고 $-127=3^2-34\cdot 2^2$이다. 
:::

---

**참고문헌**

**[Cox]** D. A. Cox, *Primes of the form $x^2+ny^2$*, 2nd ed., Wiley, 2013.  
**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
