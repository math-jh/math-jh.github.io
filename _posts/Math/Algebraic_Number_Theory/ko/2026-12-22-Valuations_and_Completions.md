---
title: "Valuation과 완비화"
description: "Field 위의 absolute value와 그 equivalence를 정의하고 completion을 구성한다. Ostrowski의 정리로 number field의 place를 모두 결정하고, Hensel의 보조정리로 completion의 unit group을 살펴본 뒤 product formula를 증명한다."
excerpt: "Absolute value와 completion, Ostrowski의 정리, p-adic number field, product formula"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/valuations_and_completions
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 8

published: false
---

$\mathbb{R}$은 $\mathbb{Q}$에 보통의 절댓값으로 거리를 주어 얻은 completion이다. 한편 prime $p$를 고정하면 $p$로 많이 나누어떨어지는 수를 작은 수로 보는 다른 거리를 $\mathbb{Q}$에 줄 수 있고, 이에 대한 completion에서는 법 $p^k$에 대한 합동식들을 모든 $k$에 대하여 한꺼번에 다룰 수 있다. 이번 글에서는 number field에 줄 수 있는 이러한 거리를 모두 결정하고, 각각에 대한 completion의 구조를 살펴본다. 

## Absolute value

::: 정의 1
Field $\mathbb{K}$ 위의 *absolute value<sub>절댓값</sub>*는 다음의 세 조건을 만족하는 함수 $\lvert-\rvert:\mathbb{K}\rightarrow \mathbb{R}_{\geq 0}$이다. 

1. $\lvert x\rvert=0$인 것과 $x=0$인 것이 동치이다. 
2. 임의의 $x,y\in \mathbb{K}$에 대하여 $\lvert xy\rvert=\lvert x\rvert\lvert y\rvert$이다. 
3. 임의의 $x,y\in \mathbb{K}$에 대하여 $\lvert x+y\rvert\leq \lvert x\rvert+\lvert y\rvert$이다. 

만일 셋째 조건보다 강한 조건 $\lvert x+y\rvert\leq \max(\lvert x\rvert,\lvert y\rvert)$가 항상 성립한다면 $\lvert-\rvert$를 *nonarchimedean*이라 하고, 그렇지 않다면 *archimedean*이라 한다. 
:::

둘째 조건으로부터 $\lvert 1\rvert=\lvert -1\rvert=1$이다. $0$이 아닌 모든 원소를 $1$로 보내는 absolute value를 *trivial*하다고 하고, 앞으로는 nontrivial absolute value만을 생각한다. $\lvert-\rvert$가 nonarchimedean이고 $\lvert x\rvert<\lvert y\rvert$라면 $\lvert x+y\rvert=\lvert y\rvert$이다. 만일 $\lvert x+y\rvert<\lvert y\rvert$라면 $\lvert y\rvert=\lvert (x+y)-x\rvert\leq\max(\lvert x+y\rvert,\lvert x\rvert)<\lvert y\rvert$가 되어 모순이기 때문이다. 

Nonarchimedean absolute value는 valuation과 같은 것을 곱셈으로 적은 것이다. 실제로 valuation $v:\mathbb{K}^\times\rightarrow \mathbb{Z}$와 $0<c<1$에 대하여 ([\[가환대수학\] §정칙국소환, ⁋정의 6](/ko/math/commutative_algebra/regular_local_rings#def6){: data-lid="xrd7n" }), $\lvert x\rvert=c^{v(x)}$와 $\lvert 0\rvert=0$은 nonarchimedean absolute value를 정의한다. 거꾸로 nonarchimedean absolute value $\lvert-\rvert$에 대하여 다음의 집합

$$\mathcal{O}=\{x\in \mathbb{K}\mid \lvert x\rvert\leq 1\},\qquad \mathfrak{m}=\{x\in \mathbb{K}\mid \lvert x\rvert<1\}$$

을 생각하면, $\mathcal{O}$는 valuation ring이고 $\mathfrak{m}$은 그 유일한 maximal ideal이다. 특히 $\lvert \mathbb{K}^\times\rvert$가 infinite cyclic group일 때 $\lvert-\rvert$를 *discrete*하다고 하자. 이 경우 $\lvert \mathbb{K}^\times\rvert$의 generator $0<c<1$에 대하여 $\lvert x\rvert=c^{v(x)}$로 정의된 $v$는 discrete valuation이고 $\mathcal{O}$는 DVR이다. ([\[가환대수학\] §인자, ⁋정의 5](/ko/math/commutative_algebra/divisors#def5){: data-lid="m0sxw" }) 

::: 명제 2
$\mathbb{K}$ 위의 absolute value $\lvert-\rvert$가 nonarchimedean인 것과, 임의의 정수 $m$에 대하여 $\lvert m\rvert\leq 1$인 것이 동치이다. 
:::
::: 증명
Nonarchimedean이라면 $\lvert 1+\cdots+1\rvert\leq 1$이므로 한쪽 방향은 자명하다. 거꾸로 모든 정수의 absolute value가 $1$ 이하라 하자. 그럼 임의의 $x,y\in \mathbb{K}$와 $k\geq 1$에 대하여 

$$\lvert x+y\rvert^k\leq\sum_{i=0}^k\left\lvert\binom{k}{i}\right\rvert\lvert x\rvert^i\lvert y\rvert^{k-i}\leq(k+1)\max(\lvert x\rvert,\lvert y\rvert)^k$$

이다. 양변의 $k$제곱근을 취하고 $k\rightarrow\infty$로 보내면 원하는 부등식을 얻는다. 
:::

$\mathbb{K}$ 위의 absolute value는 $d(x,y)=\lvert x-y\rvert$를 통해 $\mathbb{K}$를 거리공간으로 만들고, 덧셈과 곱셈, 그리고 $\mathbb{K}^\times$에서의 역원은 모두 이 위상에 대한 연속함수이다. 서로 다른 absolute value가 같은 위상을 정의할 수 있으므로 이를 구별하지 않는 것이 자연스럽다. 

::: 명제 3
$\mathbb{K}$ 위의 두 nontrivial absolute value $\lvert-\rvert_1,\lvert-\rvert_2$에 대하여 다음이 모두 동치이다. 

1. $\lvert-\rvert_1$과 $\lvert-\rvert_2$는 $\mathbb{K}$에 같은 위상을 정의한다. 
2. $\lvert x\rvert_1<1$인 임의의 $x\in \mathbb{K}$는 $\lvert x\rvert_2<1$을 만족한다. 
3. 적당한 실수 $s>0$이 존재하여 임의의 $x\in \mathbb{K}$에 대하여 $\lvert x\rvert_2=\lvert x\rvert_1^s$이다. 
:::
::: 증명
$\lvert x\rvert_i<1$인 것은 수열 $(x^k)$가 $\lvert-\rvert_i$가 정의하는 위상에서 $0$으로 수렴하는 것과 동치이므로 첫째 조건은 둘째 조건을 함의한다. 또, 셋째 조건이 성립한다면 두 거리에 대한 열린공들의 모임이 같으므로 첫째 조건이 성립한다. 

이제 둘째 조건을 가정하자. $\lvert-\rvert_1$은 nontrivial이므로 $\lvert y\rvert_1>1$인 $y\in \mathbb{K}$가 존재하고, 가정을 $y^{-1}$에 적용하면 $\lvert y\rvert_2>1$이다. 임의의 $x\in \mathbb{K}^\times$에 대하여 $\lvert x\rvert_1=\lvert y\rvert_1^\alpha$인 실수 $\alpha$를 택하자. 정수 $m,n$이 $n>0$과 $m/n>\alpha$를 만족한다면 $\lvert x^ny^{-m}\rvert_1<1$이므로 $\lvert x^ny^{-m}\rvert_2<1$, 즉 $\lvert x\rvert_2<\lvert y\rvert_2^{m/n}$이다. 같은 방식으로 $m/n<\alpha$라면 $\lvert x\rvert_2>\lvert y\rvert_2^{m/n}$이므로, $\lvert x\rvert_2=\lvert y\rvert_2^\alpha$이다. 따라서 $\lvert y\rvert_2=\lvert y\rvert_1^s$인 $s>0$에 대하여 $\lvert x\rvert_2=\lvert y\rvert_1^{s\alpha}=\lvert x\rvert_1^s$이다. 
:::

이 동치조건들이 성립할 때 $\lvert-\rvert_1$과 $\lvert-\rvert_2$가 *equivalent*하다고 한다. 셋째 조건에 의하여 이는 equivalence relation이고, equivalent absolute value들은 모두 nonarchimedean이거나 모두 archimedean이다. ([명제 2](#prop2){: data-lid="220cc" }) 반대로 서로 equivalent가 아닌 absolute value들은 다음의 의미에서 독립적이다. 

::: 정리 4 (Weak approximation)
$\mathbb{K}$ 위의 nontrivial absolute value들 $\lvert-\rvert_1,\ldots,\lvert-\rvert_r$이 어느 둘도 equivalent가 아니라 하자. 그럼 임의의 $a_1,\ldots,a_r\in \mathbb{K}$와 $\varepsilon>0$에 대하여, 모든 $i$에 대해 $\lvert x-a_i\rvert_i<\varepsilon$을 만족하는 $x\in \mathbb{K}$가 존재한다. 
:::
::: 증명
$r=1$이면 자명하므로 $r\geq 2$라 하자. 우선 $\lvert z\rvert_1>1$이고 모든 $i\geq 2$에 대하여 $\lvert z\rvert_i<1$인 $z\in \mathbb{K}$가 존재함을 $r$에 대한 귀납법으로 보이자. $r=2$일 때, [명제 3](#prop3){: data-lid="vnnqm" }에 의하여 $\lvert a\rvert_1<1$, $\lvert a\rvert_2\geq 1$인 $a$와 $\lvert b\rvert_2<1$, $\lvert b\rvert_1\geq 1$인 $b$가 존재하므로 $z=b/a$로 두면 된다. $r\geq 3$일 때, 귀납적 가정에 의하여 $\lvert z\rvert_1>1$이고 $2\leq i\leq r-1$에 대하여 $\lvert z\rvert_i<1$인 $z$와, $\lvert w\rvert_1>1$이고 $\lvert w\rvert_r<1$인 $w$를 택하자. $\lvert z\rvert_r\leq 1$이라면 충분히 큰 $k$에 대하여 $z^kw$가 원하는 원소이다. $\lvert z\rvert_r>1$이라면 $t_k=z^k/(1+z^k)$은 $k\rightarrow\infty$일 때 $\lvert-\rvert_1$과 $\lvert-\rvert_r$에 대해서는 $1$로, $2\leq i\leq r-1$인 $\lvert-\rvert_i$에 대해서는 $0$으로 수렴하므로, 충분히 큰 $k$에 대하여 $t_kw$가 원하는 원소이다. 

이제 같은 방식으로 각각의 $i$에 대하여 $\lvert z_i\rvert_i>1$이고 $j\neq i$이면 $\lvert z_i\rvert_j<1$인 $z_i$를 택하자. $z_i^k/(1+z_i^k)$는 $k\rightarrow \infty$일 때 $\lvert-\rvert_i$에 대해서는 $1$로, $j\neq i$인 $\lvert-\rvert_j$에 대해서는 $0$으로 수렴한다. 따라서 충분히 큰 $k$에 대하여 $x=\sum_ia_iz_i^k/(1+z_i^k)$로 두면 된다. 
:::

## Completion

Absolute value가 주어진 field $\mathbb{K}$의 모든 Cauchy sequence가 수렴할 때, 즉 $\mathbb{K}$가 완비 거리공간일 때 $\mathbb{K}$를 *complete*라 한다. 

::: 명제 5
$\mathbb{K}$ 위의 absolute value $\lvert-\rvert$에 대하여, 이를 확장하는 absolute value가 주어진 complete field $\widehat{\mathbb{K}}$가 존재하여 $\mathbb{K}$가 $\widehat{\mathbb{K}}$에서 dense이다. 또, 임의의 complete field $\mathbb{F}$에 대하여 absolute value를 보존하는 homomorphism $\mathbb{K}\rightarrow \mathbb{F}$는 absolute value를 보존하는 homomorphism $\widehat{\mathbb{K}}\rightarrow \mathbb{F}$로 유일하게 확장된다. 
:::
::: 증명
$\mathbb{K}$의 Cauchy sequence들의 집합 $R$은 항마다의 덧셈과 곱셈에 대해 commutative ring이고, $0$으로 수렴하는 수열들의 집합 $\mathfrak{n}$은 $R$의 ideal이다. $(x_k)\in R\setminus \mathfrak{n}$이라면 적당한 $\delta>0$이 존재하여 충분히 큰 $k$에 대하여 $\lvert x_k\rvert\geq \delta$이고, 이러한 $k$에 대하여 

$$\lvert x_k^{-1}-x_l^{-1}\rvert=\frac{\lvert x_l-x_k\rvert}{\lvert x_k\rvert\lvert x_l\rvert}\leq\delta^{-2}\lvert x_k-x_l\rvert$$

이므로, 유한히 많은 항을 $0$으로 바꾼 $(x_k^{-1})$은 Cauchy sequence이고 $R/\mathfrak{n}$에서 $(x_k)$의 역원이다. 따라서 $\widehat{\mathbb{K}}=R/\mathfrak{n}$은 field이고, 상수수열을 통해 $\mathbb{K}$를 포함한다. $\bigl\lvert\lvert x_k\rvert-\lvert x_l\rvert\bigr\rvert\leq \lvert x_k-x_l\rvert$이므로 $(x_k)$의 absolute value를 $\lim_k\lvert x_k\rvert$로 정의할 수 있고, 이는 $\mathbb{K}$의 absolute value를 확장한다. $(x_k)$로 나타나는 $\widehat{\mathbb{K}}$의 원소는 $\mathbb{K}$의 원소들의 수열 $x_1,x_2,\ldots$의 극한이므로 $\mathbb{K}$는 dense이다. $\widehat{\mathbb{K}}$의 Cauchy sequence $(\xi_k)$에 대하여 $\lvert \xi_k-x_k\rvert<1/k$인 $x_k\in \mathbb{K}$를 택하면 $(x_k)$는 Cauchy sequence이고 $(\xi_k)$는 $(x_k)$로 나타나는 원소로 수렴하므로 $\widehat{\mathbb{K}}$는 complete이다. 

Absolute value를 보존하는 $\varphi:\mathbb{K}\rightarrow \mathbb{F}$가 주어졌다면, $x=\lim x_k$에 대하여 $\varphi(x)=\lim\varphi(x_k)$로 정의하는 것이 유일한 확장이다. 
:::

이러한 $\widehat{\mathbb{K}}$는 둘째 주장에 의하여 유일하고, 이를 $\lvert-\rvert$에 대한 $\mathbb{K}$의 *completion*이라 부른다. $\lvert-\rvert$를 이와 equivalent인 absolute value로 바꾸어도 Cauchy sequence와 수렴이 변하지 않으므로 $\widehat{\mathbb{K}}$는 변하지 않는다. 

Nonarchimedean인 경우 위의 completion을 ring의 completion과 비교하자. ([\[가환대수학\] §완비화, ⁋정의 1](/ko/math/commutative_algebra/completion#def1){: data-lid="gx7kc" }) 

::: 명제 6
$\lvert-\rvert$가 $\mathbb{K}$ 위의 discrete absolute value이고, $\mathcal{O}$와 $\mathfrak{m}=(\pi)$가 그 valuation ring과 maximal ideal이라 하자. 그럼 $\widehat{\mathbb{K}}$의 absolute value는 discrete이고 $\lvert\widehat{\mathbb{K}}^\times\rvert=\lvert \mathbb{K}^\times\rvert$이다. 또, $\widehat{\mathbb{K}}$의 valuation ring $\widehat{\mathcal{O}}$와 maximal ideal $\widehat{\mathfrak{m}}$에 대하여 $\widehat{\mathfrak{m}}=\pi\widehat{\mathcal{O}}$이고, 임의의 $k\geq 1$에 대하여 

$$\mathcal{O}/\mathfrak{m}^k\cong\widehat{\mathcal{O}}/\widehat{\mathfrak{m}}^k,\qquad \widehat{\mathcal{O}}\cong\varprojlim_k \mathcal{O}/\mathfrak{m}^k$$

이다. 
:::
::: 증명
[명제 2](#prop2){: data-lid="9c6h5" }에 의하여 $\widehat{\mathbb{K}}$의 absolute value는 nonarchimedean이다. $x\in\widehat{\mathbb{K}}^\times$에 대하여 $\lvert x-y\rvert<\lvert x\rvert$인 $y\in \mathbb{K}$를 택하면 $\lvert y\rvert=\lvert x\rvert$이므로 $\lvert\widehat{\mathbb{K}}^\times\rvert=\lvert \mathbb{K}^\times\rvert$이다. 특히 $\pi$는 $\widehat{\mathfrak{m}}$의 원소 중 absolute value가 가장 큰 것이므로 $\widehat{\mathfrak{m}}=\pi\widehat{\mathcal{O}}$이고, $\widehat{\mathfrak{m}}^k=\{x\mid \lvert x\rvert\leq \lvert\pi\rvert^k\}$이다. 

따라서 $\mathcal{O}\cap\widehat{\mathfrak{m}}^k=\mathfrak{m}^k$이고, 임의의 $x\in\widehat{\mathcal{O}}$에 대하여 $\lvert x-y\rvert\leq \lvert \pi\rvert^k$인 $y\in \mathbb{K}$는 $\mathcal{O}$에 속하므로 $\mathcal{O}/\mathfrak{m}^k\rightarrow\widehat{\mathcal{O}}/\widehat{\mathfrak{m}}^k$는 isomorphism이다. 이제 canonical homomorphism $\widehat{\mathcal{O}}\rightarrow\varprojlim_k\widehat{\mathcal{O}}/\widehat{\mathfrak{m}}^k$의 kernel은 $\bigcap_k\widehat{\mathfrak{m}}^k=0$이다. 또 우변의 원소 $(\overline{x_k})_k$가 주어졌다면 $x_{k+1}-x_k\in\widehat{\mathfrak{m}}^k$이므로 $(x_k)$는 Cauchy sequence이고, 그 극한은 주어진 원소로 보내진다. 
:::

따라서 discrete absolute value에 대하여 $\mathbb{K}$가 complete인 것과 DVR $\mathcal{O}$가 $\mathfrak{m}$에 대하여 complete ring인 것은 같은 조건이다. 또, $\mathcal{O}/\mathfrak{m}$의 각 원소의 representative를 하나씩 모은 집합 $S\ni 0$을 고정하면, $\widehat{\mathbb{K}}$의 $0$이 아닌 원소는 다음의 수렴하는 급수

$$\sum_{i=m}^\infty a_i\pi^i,\qquad a_i\in S,\quad a_m\neq 0$$

으로 유일하게 나타난다. $x\in\widehat{\mathcal{O}}$에 대하여 $x\equiv a_0\pmod{\pi}$인 $a_0\in S$가 유일하게 존재하고, $(x-a_0)/\pi$에 같은 과정을 반복하면 되기 때문이다. 

::: 예시 7
Prime $p$에 대하여, 유리수 $x\neq 0$을 $x=p^{v_p(x)}a/b$ ($p\nmid ab$)로 쓰고 $\lvert x\rvert_p=p^{-v_p(x)}$라 하자. 이에 대한 $\mathbb{Q}$의 completion을 $\mathbb{Q}_p$, 그 valuation ring을 $\mathbb{Z}_p$로 적고, 각각의 원소를 *$p$-adic number*, *$p$-adic integer*라 부른다. $\lvert-\rvert_p$의 $\mathbb{Q}$에서의 valuation ring은 $\mathbb{Z}_{(p)}$이고 $\mathbb{Z}_{(p)}/p^k\mathbb{Z}_{(p)}\cong \mathbb{Z}/p^k\mathbb{Z}$이므로 [명제 6](#prop6){: data-lid="vcddm" }에 의하여 $\mathbb{Z}_p\cong\varprojlim_k \mathbb{Z}/p^k\mathbb{Z}$이다. 

$S=\{0,1,\ldots,p-1\}$에 대한 급수로 $\mathbb{Z}_p$의 원소를 나타내면 가령 

$$-1=\sum_{i=0}^\infty(p-1)p^i,\qquad \frac{1}{1-p}=\sum_{i=0}^\infty p^i$$

이다. 이들은 부분합 $p^k-1$과 $(p^k-1)/(p-1)$이 $\lvert-\rvert_p$에 대하여 각각 $-1$과 $1/(1-p)$로 수렴한다는 것에서 나온다. 같은 방식으로 $\mathbb{Z}_2$에서는 $\sum_{i\geq 0}4^i=1/(1-4)=-1/3$이므로 $1/3=1+2\cdot(-1/3)=1+2\sum_{i\geq 0}4^i$이다. $\mathbb{Z}/2^k\mathbb{Z}$에서의 $1/3$과 $-1$의 image는 $k=2$까지 같고 $k=3$에서 처음으로 달라지며, 이는 $\lvert 1/3-(-1)\rvert_2=\lvert 4/3\rvert_2=1/4$이라는 것과 같다. 

{% diagram Math/Algebraic_Number_Theory/Valuations_and_Completions-1.svg width="34.78em" alt="2-adic integer의 residue class가 이루는 나무" %}
:::

## Ostrowski의 정리와 place

::: 정리 8 (Ostrowski)
$\mathbb{Q}$ 위의 임의의 nontrivial absolute value는 보통의 절댓값 $\lvert-\rvert_\infty$이거나, 유일한 prime $p$에 대한 $\lvert-\rvert_p$와 equivalent이다. 
:::
::: 증명
$\lvert-\rvert$가 nonarchimedean이라 하자. 그럼 $\{m\in \mathbb{Z}\mid \lvert m\rvert<1\}$은 $\mathbb{Z}$의 prime ideal이고, $\lvert-\rvert$가 nontrivial이므로 $0$이 아니다. 따라서 이는 적당한 prime $p$에 대하여 $(p)$이고, $p$와 서로소인 정수의 absolute value는 $1$이므로 $x\in \mathbb{Q}^\times$에 대하여 $\lvert x\rvert=\lvert p\rvert^{v_p(x)}$이다. 서로 다른 prime $p,q$에 대하여 $\lvert p\rvert_p<1$이고 $\lvert p\rvert_q=1$이므로 $p$는 유일하다. 

이제 $\lvert-\rvert$가 archimedean이라 하자. 임의의 두 정수 $m,n>1$과 $k\geq 1$에 대하여 $m^k$을 $n$진법으로 

$$m^k=\sum_{i=0}^{r}a_in^i,\qquad 0\leq a_i<n,\quad r\leq \frac{k\log m}{\log n}$$

이라 쓰자. $\lvert a_i\rvert\leq a_i<n$이므로 

$$\lvert m\rvert^k\leq (r+1)n\max(1,\lvert n\rvert)^r\leq\left(\frac{k\log m}{\log n}+1\right)n\max(1,\lvert n\rvert)^{k\log m/\log n}$$

이고, 양변의 $k$제곱근을 취한 후 $k\rightarrow \infty$로 보내면 $\lvert m\rvert\leq\max(1,\lvert n\rvert)^{\log m/\log n}$을 얻는다. [명제 2](#prop2){: data-lid="nodct" }에 의하여 $\lvert m\rvert>1$인 정수 $m>1$이 존재하므로, 이 부등식에서 모든 정수 $n>1$에 대하여 $\lvert n\rvert>1$이어야 한다. 그럼 임의의 $m,n>1$에 대하여 $\lvert m\rvert^{1/\log m}\leq \lvert n\rvert^{1/\log n}$이고, $m$과 $n$을 바꾸면 등호를 얻는다. 이 공통의 값을 $e^s$이라 하면 $s>0$이고 $\lvert n\rvert=n^s$이다. 따라서 임의의 $x\in \mathbb{Q}$에 대하여 $\lvert x\rvert=\lvert x\rvert_\infty^s$이다. 
:::

이제 number field $\mathbb{K}$를 생각하자. $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$는 다음의 absolute value

$$\lvert x\rvert_\mathfrak{p}=\mathfrak{N}(\mathfrak{p})^{-v_\mathfrak{p}(x)}$$

를 정의하고, 이는 discrete이다. 또, embedding $\sigma:\mathbb{K}\rightarrow \mathbb{C}$는 archimedean absolute value $\lvert \sigma(x)\rvert$를 정의하며, 서로 복소켤레인 두 embedding은 같은 absolute value를 정의한다. [정리 8](#thm8){: data-lid="wooyl" }을 일반화하면 이들이 전부라는 것을 알 수 있다. 

::: 정리 9
Number field $\mathbb{K}$ 위의 임의의 nontrivial absolute value는 다음 중 정확히 하나와 equivalent이다. 

1. $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$에 대한 $\lvert-\rvert_\mathfrak{p}$. 
2. Real embedding $\sigma$에 대한 $\lvert\sigma(-)\rvert$. 
3. Complex embedding들의 복소켤레 쌍 $\{\sigma,\overline{\sigma}\}$에 대한 $\lvert\sigma(-)\rvert$. 

또, $\mathbb{K}$의 completion은 둘째 경우 $\mathbb{R}$, 셋째 경우 $\mathbb{C}$이다. 
:::
::: 증명
$\lvert-\rvert$가 nonarchimedean이고 그 valuation ring과 maximal ideal이 $\mathcal{O},\mathfrak{m}$이라 하자. $\mathcal{O}$는 $\mathbb{Z}$를 포함하고 integrally closed이므로 ([\[가환대수학\] §인자, ⁋명제 6](/ko/math/commutative_algebra/divisors#prop6){: data-lid="o58h8" }) $\mathcal{O}_\mathbb{K}\subseteq \mathcal{O}$이다. $\mathfrak{p}=\mathfrak{m}\cap \mathcal{O}_\mathbb{K}$는 prime ideal이고, 만일 $\mathfrak{p}=0$이라면 $\mathcal{O}_\mathbb{K}$의 $0$이 아닌 원소들의 absolute value가 모두 $1$이므로 $\lvert-\rvert$는 trivial이 되어 모순이다. $x\in \mathbb{K}^\times$가 $v_\mathfrak{p}(x)=0$을 만족한다면 $x$는 $(\mathcal{O}_\mathbb{K})_\mathfrak{p}$의 unit이므로 $\mathcal{O}_\mathbb{K}\setminus \mathfrak{p}$의 두 원소의 비이고, 따라서 $\lvert x\rvert=1$이다. 그럼 $v_\mathfrak{p}(\pi)=1$인 $\pi$에 대하여 $\lvert x\rvert=\lvert\pi\rvert^{v_\mathfrak{p}(x)}$이므로 $\lvert-\rvert$는 $\lvert-\rvert_\mathfrak{p}$와 equivalent이다. 서로 다른 $\mathfrak{p},\mathfrak{q}$에 대하여 $x\in \mathfrak{p}\setminus \mathfrak{q}$를 택하면 $\lvert x\rvert_\mathfrak{p}<1$이고 $\lvert x\rvert_\mathfrak{q}=1$이므로 $\mathfrak{p}$는 유일하다. 

이제 $\lvert-\rvert$가 archimedean이라 하자. [명제 2](#prop2){: data-lid="uhwcp" }와 [정리 8](#thm8){: data-lid="sxdtb" }에 의하여 이를 $\mathbb{Q}$로 제한한 것은 적당한 $s>0$에 대하여 $\lvert-\rvert_\infty^s$이다. 따라서 $\mathbb{K}$의 completion $\widehat{\mathbb{K}}$에서의 $\mathbb{Q}$의 closure는 absolute value $\lvert-\rvert_\infty^s$가 주어진 $\mathbb{R}$이다. $\mathbb{K}=\mathbb{Q}(\theta)$라 하면 $\mathbb{E}=\mathbb{R}(\theta)\subseteq\widehat{\mathbb{K}}$는 $\mathbb{R}$의 finite extension이므로, $\mathbb{R}$을 고정하는 isomorphism을 통해 $\mathbb{R}$ 또는 $\mathbb{C}$와 같은 것으로 볼 수 있다. 이 때 $\mathbb{K}\subseteq \mathbb{E}$는 embedding $\sigma:\mathbb{K}\rightarrow \mathbb{C}$를 정의한다. 

$\mathbb{E}$ 위에서 $\lvert z\rvert=\lvert z\rvert_\infty^s$임을 보이자. $\mathbb{E}=\mathbb{R}$이면 자명하다. $\mathbb{E}=\mathbb{C}$라면 $\lvert z\rvert_\infty=1$인 $z$에 대하여 보이면 충분하다. 이러한 $z$의 임의의 거듭제곱을 $z^k=a_k+b_ki$라 쓰면 $\lvert z\rvert^k\leq \lvert a_k\rvert+\lvert b_k\rvert\lvert i\rvert\leq 1+\lvert i\rvert$이므로 $\lvert z\rvert\leq 1$이고, 같은 결과를 $z^{-1}$에 적용하면 $\lvert z\rvert=1$이다. 따라서 $\lvert x\rvert=\lvert\sigma(x)\rvert_\infty^s$이다. 이로부터 $\mathbb{E}$는 complete이고 $\mathbb{K}$를 포함하므로 $\widehat{\mathbb{K}}=\mathbb{E}$이며, $\sigma$가 real embedding이면 $\mathbb{K}$의 closure가 $\mathbb{R}$에 포함되므로 $\mathbb{E}=\mathbb{R}$이고, complex embedding이면 $\mathbb{E}=\mathbb{C}$이다. 

마지막으로 두 embedding $\sigma,\tau$가 equivalent absolute value를 정의한다 하자. $\mathbb{Q}$로 제한하면 $\lvert\sigma(x)\rvert_\infty=\lvert\tau(x)\rvert_\infty$이므로, [명제 5](#prop5){: data-lid="jfow7" }에 의하여 $\tau\circ\sigma^{-1}$은 $\sigma(\mathbb{K})$와 $\tau(\mathbb{K})$의 closure들 사이의 absolute value를 보존하는 isomorphism으로 확장된다. 이 isomorphism은 $\mathbb{Q}$의 closure인 $\mathbb{R}$을 고정하므로 항등함수이거나 복소켤레이고, 따라서 $\tau=\sigma$이거나 $\tau=\overline{\sigma}$이다. 
:::

::: 정의 10
Number field $\mathbb{K}$ 위의 nontrivial absolute value들의 equivalence class를 $\mathbb{K}$의 *place*라 부른다. Nonarchimedean absolute value로 정의되는 place를 *finite place*, archimedean absolute value로 정의되는 place를 *infinite place*라 하고, infinite place는 대응되는 embedding에 따라 *real place*와 *complex place*로 나눈다. 
:::

[정리 9](#thm9){: data-lid="b2o4v" }에 의하여 finite place는 $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal과 같은 것이고, real place는 $r_1$개, complex place는 $r_2$개이다. Place $v$에 대한 $\mathbb{K}$의 completion을 $\mathbb{K}_v$로 적는다. $v$가 finite place라면 그 valuation ring을 $\mathcal{O}_v$로 적고, $v$가 $\mathfrak{p}$에 대응될 때에는 이들을 $\mathbb{K}_\mathfrak{p}$, $\mathcal{O}_\mathfrak{p}$로도 적는다. $\lvert-\rvert_\mathfrak{p}$의 $\mathbb{K}$에서의 valuation ring은 $(\mathcal{O}_\mathbb{K})_\mathfrak{p}$이므로, [명제 6](#prop6){: data-lid="nahtq" }에 의하여 $\mathcal{O}_\mathfrak{p}$의 maximal ideal은 $\mathfrak{p}\mathcal{O}_\mathfrak{p}$이고 다음의 isomorphism

$$\mathcal{O}_\mathbb{K}/\mathfrak{p}^k\cong \mathcal{O}_\mathfrak{p}/\mathfrak{p}^k\mathcal{O}_\mathfrak{p},\qquad \mathcal{O}_\mathfrak{p}\cong\varprojlim_k \mathcal{O}_\mathbb{K}/\mathfrak{p}^k\tag{1}$$

이 존재한다. 즉 $\mathcal{O}_\mathfrak{p}$는 $\mathcal{O}_\mathbb{K}$의 $\mathfrak{p}$-adic completion이다. $\mathfrak{p}$를 법으로 하는 합동식은 $\mathcal{O}_\mathbb{K}$와 $\mathcal{O}_\mathfrak{p}$ 중 어디에서 생각해도 같으므로, 앞으로는 $x,y\in \mathcal{O}_\mathfrak{p}$에 대해서도 $x\equiv y\pmod{\mathfrak{p}^k}$로 적는다. 

## Hensel의 보조정리와 unit group

$\mathcal{O}_\mathfrak{p}$를 사용하는 가장 큰 이점은 $\mathfrak{p}$의 거듭제곱을 법으로 하는 합동식의 해로부터 실제 해를 얻을 수 있다는 것이다. $\mathcal{O}_\mathfrak{p}$는 $\mathfrak{p}\mathcal{O}_\mathfrak{p}$에 대하여 complete ring이므로 [\[가환대수학\] §완비화의 성질들, ⁋정리 7](/ko/math/commutative_algebra/properties_of_completion#thm7){: data-lid="q17p5" }을 적용할 수 있다. 즉 $f\in \mathcal{O}_\mathfrak{p}[\x]$와 $a\in \mathcal{O}_\mathfrak{p}$가 $f'(a)\neq 0$과 

$$f(a)\equiv 0\pmod{f'(a)^2\mathfrak{p}}\tag{2}$$

를 만족한다면 $f(b)=0$이고 $b\equiv a\pmod{f'(a)\mathfrak{p}}$인 $b\in \mathcal{O}_\mathfrak{p}$가 유일하게 존재한다. 특히 $f$의 residue field에서의 image의 중근이 아닌 해는 $f$의 해로 유일하게 lift된다. 

이를 이용하여 $\mathcal{O}_\mathfrak{p}^\times$의 구조를 살펴보자. $m\geq 1$에 대하여 $U_\mathfrak{p}^{(m)}=1+\mathfrak{p}^m\mathcal{O}_\mathfrak{p}$라 하고, $U_\mathfrak{p}^{(0)}=\mathcal{O}_\mathfrak{p}^\times$라 하자. $\pi$가 $\mathcal{O}_\mathfrak{p}$의 uniformizer라면 $\mathbb{K}_\mathfrak{p}^\times=\pi^\mathbb{Z}\times \mathcal{O}_\mathfrak{p}^\times$이므로 ([\[가환대수학\] §인자, ⁋명제 8](/ko/math/commutative_algebra/divisors#prop8){: data-lid="dhu1q" }), $\mathbb{K}_\mathfrak{p}^\times$를 이해하는 것은 이들을 이해하는 것과 같다. 

::: 명제 11
$\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$에 대하여 $q=\mathfrak{N}(\mathfrak{p})$라 하자. 그럼 다음이 성립한다. 

1. $\mathcal{O}_\mathfrak{p}^\times/U_\mathfrak{p}^{(1)}\cong(\mathcal{O}_\mathbb{K}/\mathfrak{p})^\times$이고, 임의의 $m\geq 1$에 대하여 $U_\mathfrak{p}^{(m)}/U_\mathfrak{p}^{(m+1)}$은 additive group $\mathcal{O}_\mathbb{K}/\mathfrak{p}$와 isomorphic하다. 
2. $\mathbb{K}_\mathfrak{p}$는 $\x^{q-1}-1$의 해를 모두 포함하고, 이들을 residue field로 보내는 것은 $(\mathcal{O}_\mathbb{K}/\mathfrak{p})^\times$로의 isomorphism이다. 
3. 양의 정수 $n$에 대하여 $U_\mathfrak{p}^{(2v_\mathfrak{p}(n)+1)}$의 임의의 원소는 $U_\mathfrak{p}^{(1)}$의 원소의 $n$제곱이다. 특히 $\mathfrak{p}\nmid n$이라면 $U_\mathfrak{p}^{(1)}$의 임의의 원소는 $U_\mathfrak{p}^{(1)}$의 원소의 $n$제곱이다. 
:::
::: 증명
1. Residue field로의 homomorphism $\mathcal{O}_\mathfrak{p}^\times\rightarrow(\mathcal{O}_\mathfrak{p}/\mathfrak{p}\mathcal{O}_\mathfrak{p})^\times$는 전사이고 kernel은 $U_\mathfrak{p}^{(1)}$이다. $m\geq 1$이라 하고 함수 $1+\pi^ma\mapsto a\bmod \mathfrak{p}$를 생각하자. $2m\geq m+1$이므로 

    $$(1+\pi^ma)(1+\pi^mb)\equiv 1+\pi^m(a+b)\pmod{\mathfrak{p}^{m+1}}$$

    이고, 따라서 이는 kernel이 $U_\mathfrak{p}^{(m+1)}$인 surjective homomorphism이다. 
2. $\x^{q-1}-1$은 $\mathcal{O}_\mathbb{K}/\mathfrak{p}$에서 $q-1$개의 서로 다른 해를 가지므로 이들은 모두 $\mathcal{O}_\mathfrak{p}$에서의 해로 유일하게 lift된다. $\x^{q-1}-1$의 해는 많아야 $q-1$개이므로 이들이 전부이고, residue field로 보내는 homomorphism은 전단사이다. 
3. $u\in U_\mathfrak{p}^{(2v_\mathfrak{p}(n)+1)}$에 대하여 $f=\x^n-u$, $a=1$이라 하면 $f(1)=1-u\in n^2\mathfrak{p}\mathcal{O}_\mathfrak{p}$이고 $f'(1)=n$이므로 조건 (2)가 성립한다. 따라서 $b^n=u$이고 $b\equiv 1\pmod{n\mathfrak{p}}$인 $b$가 존재한다. 
:::

::: 예시 12
$p$가 홀수 prime이고 $u\in \mathbb{Z}_p^\times$라 하자. $\x^2-u$에 Hensel의 보조정리를 적용하면 $u$가 $\mathbb{Q}_p$에서 제곱인 것과 $u\bmod p$가 $\mathbb{F}_p$에서 제곱인 것이 동치이다. 가령 $\x^2+1$은 $\mathbb{F}_5$에서 해 $2$를 가지므로 $\mathbb{Z}_5$에서 $2$와 합동인 해를 하나 갖고, 이는 

$$2+1\cdot 5+2\cdot 5^2+1\cdot 5^3+3\cdot 5^4+4\cdot 5^5+\cdots$$

이다. $p=2$일 때 [명제 11](#prop11){: data-lid="p4zxi" }의 셋째 결과는 $u\equiv 1\pmod{8}$인 $u$가 $\mathbb{Q}_2$에서 제곱이라는 것이고, 홀수의 제곱은 항상 법 $8$에 대하여 $1$과 합동이므로 그 역도 성립한다. 따라서 $\mathbb{Q}_p^\times/(\mathbb{Q}_p^\times)^2$의 order는 $p$가 홀수이면 $4$, $p=2$이면 $8$이다. 

이제 다음의 polynomial

$$f=(\x^2-13)(\x^2-17)(\x^2-221)$$

을 생각하자. $221=13\cdot 17$이고 $f$는 $\mathbb{Q}$에서 해를 갖지 않는다. 그러나 $f$는 $\mathbb{R}$과 모든 $\mathbb{Q}_p$에서 해를 갖는다. 실제로 $17\equiv 1\pmod{8}$이므로 $17$은 $\mathbb{Q}_2$에서 제곱이고, $17\equiv 2^2\pmod{13}$, $13\equiv 8^2\pmod{17}$이므로 $17$과 $13$은 각각 $\mathbb{Q}_{13}$과 $\mathbb{Q}_{17}$에서 제곱이다. 그 외의 $p$에 대해서는 $\mathbb{F}_p^\times$의 제곱이 아닌 두 원소의 곱이 제곱이므로 $13,17,221$ 중 하나가 $\mathbb{F}_p$에서 제곱이다. 따라서 모든 completion에서 해가 존재하더라도 $\mathbb{Q}$에서의 해는 존재하지 않을 수 있다. 
:::

## Product formula

한 place를 정의하는 absolute value는 거듭제곱을 취하는 만큼의 자유도를 갖는다. Number field의 경우 다음과 같이 선택하면 서로 다른 place들 사이의 관계식을 얻는다. 

::: 정의 13
Number field $\mathbb{K}$의 place $v$에 대하여 함수 $\lVert-\rVert_v:\mathbb{K}\rightarrow \mathbb{R}_{\geq 0}$을 다음의 식

$$\lVert x\rVert_v=\begin{cases}\mathfrak{N}(\mathfrak{p})^{-v_\mathfrak{p}(x)}&\text{if $v$ is the finite place given by $\mathfrak{p}$}\\\lvert\sigma(x)\rvert&\text{if $v$ is the real place given by $\sigma$}\\\lvert\sigma(x)\rvert^2&\text{if $v$ is the complex place given by $\{\sigma,\overline{\sigma}\}$}\end{cases}$$

으로 정의하고, 이를 $v$의 *normalized absolute value*라 부른다. 여기서 $\lVert 0\rVert_v=0$으로 둔다. 
:::

$v$가 complex place인 경우 $\lVert-\rVert_v$는 $\lVert 1+1\rVert_v=4$이므로 삼각부등식을 만족하지 않고, 따라서 [정의 1](#def1){: data-lid="1ci5a" }의 의미에서의 absolute value가 아니라 그 제곱이다. 그럼에도 이를 택하는 것은 두 embedding $\sigma$와 $\overline{\sigma}$의 기여를 모두 세기 위해서이다. 

::: 정리 14 (Product formula)
임의의 $x\in \mathbb{K}^\times$에 대하여, 유한 개를 제외한 모든 place $v$에서 $\lVert x\rVert_v=1$이고 

$$\prod_v\lVert x\rVert_v=1$$

이 성립한다. 
:::
::: 증명
Infinite place는 유한히 많고, $x\mathcal{O}_\mathbb{K}$의 분해에 나타나는 prime ideal도 유한히 많으므로 첫째 주장이 성립한다. 이제 infinite place에 대한 곱은 $\mathbb{K}$의 $\mathbb{C}$로의 embedding 전체에 대한 곱이므로 

$$\prod_{v\mid\infty}\lVert x\rVert_v=\prod_{\sigma:\mathbb{K}\rightarrow \mathbb{C}}\lvert\sigma(x)\rvert=\lvert N_{\mathbb{K}/\mathbb{Q}}(x)\rvert$$

이고 ([§수체와 정수환, ⁋명제 4](/ko/math/algebraic_number_theory/number_fields#prop4){: data-lid="4wzl3" }), finite place에 대한 곱은 $\prod_\mathfrak{p}\mathfrak{N}(\mathfrak{p})^{-v_\mathfrak{p}(x)}=\mathfrak{N}(x\mathcal{O}_\mathbb{K})^{-1}$이다. [§Different와 분기, ⁋명제 3](/ko/math/algebraic_number_theory/different_and_ramification#prop3){: data-lid="t23zi" }의 둘째 결과에 의하여 $\mathfrak{N}(x\mathcal{O}_\mathbb{K})=\lvert N_{\mathbb{K}/\mathbb{Q}}(x)\rvert$이므로 원하는 식을 얻는다. 
:::

증명에서 $v\mid\infty$는 $v$가 infinite place라는 뜻이다. [정리 14](#thm14){: data-lid="e97c6" }는 유리함수의 zero와 pole의 개수가 중복도를 세었을 때 서로 같다는 것에 대응되는 식이다. $\mathbb{K}=\mathbb{Q}$인 경우 이는 $x=\pm\prod_pp^{v_p(x)}$라는 것과 같다. 

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *Local fields*, Springer, 1979.
