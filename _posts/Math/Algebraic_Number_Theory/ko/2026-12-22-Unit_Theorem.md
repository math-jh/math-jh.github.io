---
title: "Dirichlet 단원 정리"
description: "Number field의 ring of integers의 unit group이 finite cyclic group과 rank r_1+r_2-1의 free abelian group의 곱임을 증명하고 regulator를 정의한다. Real quadratic field의 fundamental unit을 계산하고 이를 펠 방정식과 비교한다."
excerpt: "Unit group의 구조, regulator, real quadratic field의 fundamental unit"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/unit_theorem
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 7

published: false
---

Number field $\mathbb{K}$의 원소를 그것이 생성하는 principal fractional ideal로 보내는 homomorphism은 다음의 exact sequence

$$1\rightarrow \mathcal{O}_\mathbb{K}^\times\rightarrow \mathbb{K}^\times\rightarrow \CaDiv(\mathcal{O}_\mathbb{K})\rightarrow \Cl(\mathbb{K})\rightarrow 1$$

을 준다. 즉 $\Cl(\mathbb{K})$는 principal이 아닌 ideal이 얼마나 많은지를, $\mathcal{O}_\mathbb{K}^\times$는 principal ideal의 generator가 얼마나 많은지를 나타낸다. 앞선 글에서 우리는 $\Cl(\mathbb{K})$가 유한하다는 것을 보였다. $\mathcal{O}_\mathbb{K}^\times$는 일반적으로 유한하지 않은데, 가령 $\mathbb{Z}[\sqrt{2}]$에서 $(1+\sqrt{2})(-1+\sqrt{2})=1$이므로 $1+\sqrt{2}$의 거듭제곱은 모두 unit이다. 이 글에서는 앞선 글의 방법을 다시 사용하여 $\mathcal{O}_\mathbb{K}^\times$의 구조를 결정한다. 

앞선 글에서와 같이 $\mathbb{K}$의 real embedding들을 $\sigma_1,\ldots, \sigma_{r_1}$, complex embedding의 쌍 $\{\sigma,\overline{\sigma}\}$에서 하나씩 택한 것을 $\sigma_{r_1+1},\ldots, \sigma_{r_1+r_2}$라 하고, $n=[\mathbb{K}:\mathbb{Q}]=r_1+2r_2$라 하자. 

## Unit과 root of unity

::: 명제 1
$\alpha\in \mathcal{O}_\mathbb{K}$가 unit인 것과 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)=\pm 1$인 것이 동치이다. 
:::
::: 증명
$\alpha\neq 0$이라 해도 좋다. $\alpha$가 unit인 것은 $\alpha \mathcal{O}_\mathbb{K}=\mathcal{O}_\mathbb{K}$인 것과 동치이고, 이는 $\lvert \mathcal{O}_\mathbb{K}/\alpha \mathcal{O}_\mathbb{K}\rvert=\mathfrak{N}(\alpha \mathcal{O}_\mathbb{K})=\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert$가 $1$인 것과 동치이다. ([§Different와 분기, ⁋명제 3](/ko/math/algebraic_number_theory/different_and_ramification#prop3){: data-lid="unx9u" }) 
:::

이 명제에서 $\alpha\in \mathcal{O}_\mathbb{K}$라는 가정은 필요하다. 가령 $(3+4i)/5\in \mathbb{Q}(i)$의 norm은 $1$이지만 이는 $\mathbb{Z}[i]$의 원소가 아니다. 

::: 명제 2
다음이 성립한다. 

1. 임의의 $c>0$에 대하여, 모든 $i$에 대해 $\lvert\sigma_i(\alpha)\rvert\leq c$를 만족하는 $\alpha\in \mathcal{O}_\mathbb{K}$는 유한히 많다. 
2. $0$이 아닌 $\alpha\in \mathcal{O}_\mathbb{K}$에 대하여, 모든 $i$에 대해 $\lvert\sigma_i(\alpha)\rvert=1$인 것과 $\alpha$가 root of unity인 것이 동치이다. 
3. $\mathbb{K}$에 속하는 root of unity들의 group $\mu_\mathbb{K}$는 finite cyclic group이다. 
:::
::: 증명
1. [§Minkowski 이론과 class number, ⁋명제 4](/ko/math/algebraic_number_theory/minkowski_theory#prop4){: data-lid="78bqf" }에 의하여 $\iota(\mathcal{O}_\mathbb{K})$는 lattice이므로 이는 [§Minkowski 이론과 class number, ⁋명제 2](/ko/math/algebraic_number_theory/minkowski_theory#prop2){: data-lid="nssdn" }의 둘째 주장이다. 
2. $\alpha$가 root of unity라면 $\sigma_i(\alpha)$ 또한 그러하므로 $\lvert\sigma_i(\alpha)\rvert=1$이다. 거꾸로 모든 $i$에 대해 $\lvert\sigma_i(\alpha)\rvert=1$이라면 첫째 결과에 의하여 $\alpha,\alpha^2,\ldots$는 유한히 많은 값만을 갖고, 따라서 적당한 $k<l$에 대하여 $\alpha^k=\alpha^l$, 즉 $\alpha^{l-k}=1$이다. 
3. Root of unity는 $\mathcal{O}_\mathbb{K}$의 원소이므로 위의 두 결과에 의하여 $\mu_\mathbb{K}$는 유한하고, $\mathbb{K}^\times$의 finite subgroup은 cyclic이다. ([\[체론\] §거듭제곱근 가해성, ⁋보조정리 1](/ko/math/field_theory/solvability_by_radicals#lem1){: data-lid="n7p8r" }) 
:::

둘째 결과에서도 $\alpha\in \mathcal{O}_\mathbb{K}$라는 가정이 필요하며, 위의 $(3+4i)/5$가 다시 반례가 된다. 

## Dirichlet의 정리

Unit들의 곱셈을 lattice의 덧셈으로 바꾸기 위해 절댓값의 로그를 취하자. $s=r_1+r_2$라 하고, 

$$\ell:\mathcal{O}_\mathbb{K}^\times\rightarrow \mathbb{R}^s;\qquad \ell(\alpha)=(\ell_1(\alpha),\ldots, \ell_s(\alpha)),\quad \ell_i(\alpha)=\begin{cases}\log\lvert\sigma_i(\alpha)\rvert&\text{if $i\leq r_1$}\\2\log\lvert\sigma_i(\alpha)\rvert&\text{if $i>r_1$}\end{cases}$$

이라 하면 이는 group homomorphism이다. $\sum_i\ell_i(\alpha)=\log\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert$이므로, [명제 1](#prop1){: data-lid="wtzhg" }에 의하여 $\ell$의 image는 다음의 $s-1$차원 부분공간

$$H=\{(y_1,\ldots, y_s)\in \mathbb{R}^s\mid y_1+\cdots+y_s=0\}$$

에 포함된다. 

::: 명제 3
$\ker\ell=\mu_\mathbb{K}$이고, $\ell(\mathcal{O}_\mathbb{K}^\times)$는 $H$의 lattice이다. 
:::
::: 증명
첫째 주장은 [명제 2](#prop2){: data-lid="bkkhz" }의 둘째 결과이다. 둘째 주장을 위해서는 [§Minkowski 이론과 class number, ⁋명제 2](/ko/math/algebraic_number_theory/minkowski_theory#prop2){: data-lid="4y55l" }에 의하여 $\ell(\mathcal{O}_\mathbb{K}^\times)$가 discrete임을 보이면 충분하다. 임의의 $c>0$에 대하여 $\lvert\ell_i(\alpha)\rvert\leq c$가 모든 $i$에 대해 성립한다면 $\lvert\sigma_i(\alpha)\rvert\leq e^c$이고, [명제 2](#prop2){: data-lid="mg4ql" }의 첫째 결과에 의하여 이러한 $\alpha$는 유한히 많다. 
:::

따라서 $\ell(\mathcal{O}_\mathbb{K}^\times)$는 rank가 $s-1$ 이하인 free abelian group이다. 남은 것은 이것이 $H$의 full lattice라는 것, 즉 일차독립인 $\ell(u_1),\ldots, \ell(u_{s-1})$이 존재할 만큼 unit이 충분히 많다는 것이다. 다음 보조정리는 하나의 embedding을 제외한 모든 embedding에서 절댓값이 $1$보다 작은 unit이 존재한다는 것을 보여준다. 

::: 보조정리 4
$s\geq 2$라 하자. 임의의 $1\leq k\leq s$에 대하여, 모든 $i\neq k$에 대해 $\lvert\sigma_i(u)\rvert<1$을 만족하는 $u\in \mathcal{O}_\mathbb{K}^\times$가 존재한다. 
:::
::: 증명
$c=(2/\pi)^{r_2}\sqrt{\lvert\Delta_\mathbb{K}\rvert}$라 하자. 양의 실수 $c_1,\ldots, c_s$가 다음의 식

$$\prod_{i\leq r_1}c_i\prod_{i>r_1}c_i^2=c$$

를 만족한다면, 각각의 coordinate의 절댓값이 $c_i$ 이하인 점들로 이루어진 $\mathbb{R}^{r_1}\times \mathbb{C}^{r_2}$의 subset $X$는 compact이고 볼록하며 $X=-X$이다. 또 $X$의 부피는 $2^{r_1}\pi^{r_2}c=2^{r_1+r_2}\sqrt{\lvert\Delta_\mathbb{K}\rvert}$이고 이는 $\iota(\mathcal{O}_\mathbb{K})$의 covolume의 $2^n$배이다. 따라서 [§Minkowski 이론과 class number, ⁋정리 3](/ko/math/algebraic_number_theory/minkowski_theory#thm3){: data-lid="65fyp" }에 의하여, 모든 $i$에 대해 $\lvert\sigma_i(\alpha)\rvert\leq c_i$인 $0$이 아닌 $\alpha\in \mathcal{O}_\mathbb{K}$가 존재하고, 이는 $\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert\leq c$를 만족한다. 

이제 $\alpha_1=1$에서 시작하여 $0$이 아닌 원소들의 수열 $\alpha_1,\alpha_2,\ldots$를 정의하자. $\alpha_m$이 주어졌을 때 $i\neq k$에 대하여 $c_i=\lvert\sigma_i(\alpha_m)\rvert/2$로 두고 위의 식을 만족하도록 $c_k$를 정한 후, 이로부터 얻어지는 $\alpha$를 $\alpha_{m+1}$이라 하자. 그럼 모든 $i\neq k$에 대하여 

$$\lvert\sigma_i(\alpha_{m+1})\rvert<\lvert\sigma_i(\alpha_m)\rvert$$

이고, $m\geq 2$에 대하여 $\mathfrak{N}(\alpha_m \mathcal{O}_\mathbb{K})\leq c$이다. 그런데 [§Minkowski 이론과 class number, ⁋정리 7](/ko/math/algebraic_number_theory/minkowski_theory#thm7){: data-lid="uk7sg" }의 증명에서와 같이 absolute norm이 $c$ 이하인 ideal은 유한히 많으므로, 적당한 $m<m'$에 대하여 $\alpha_m \mathcal{O}_\mathbb{K}=\alpha_{m'}\mathcal{O}_\mathbb{K}$이다. 이제 $u=\alpha_{m'}/\alpha_m$이 원하는 unit이다. 
:::

::: 보조정리 5
실수 성분의 $s\times s$ 행렬 $(a_{ki})$가 모든 $k\neq i$에 대하여 $a_{ki}<0$이고 모든 $k$에 대하여 $\sum_ia_{ki}=0$을 만족한다면, 이 행렬의 rank는 $s-1$이다. 
:::
::: 증명
모든 열의 합이 $0$이므로 rank는 $s-1$ 이하이다. 처음 $s-1$개의 열이 일차독립임을 보이자. 그렇지 않다면 모두 $0$은 아닌 실수 $t_1,\ldots, t_{s-1}$이 존재하여 모든 $k$에 대하여 $\sum_{i<s}t_ia_{ki}=0$이다. $\lvert t_k\rvert$가 가장 큰 $k$를 택하고 모든 $t_i$를 $t_k$로 나누면 $t_k=1$이고 모든 $i$에 대하여 $t_i\leq 1$이라 가정할 수 있다. 그럼 $i\neq k$에 대하여 $a_{ki}<0$이므로 $t_ia_{ki}\geq a_{ki}$이고, 

$$0=\sum_{i<s}t_ia_{ki}\geq\sum_{i<s}a_{ki}=-a_{ks}>0$$

이 되어 모순이다. 
:::

::: 정리 6 (Dirichlet)
$\ell(\mathcal{O}_\mathbb{K}^\times)$는 $H$의 full lattice이다. 따라서 $r=r_1+r_2-1$에 대하여 다음의 isomorphism

$$\mathcal{O}_\mathbb{K}^\times\cong \mu_\mathbb{K}\times \mathbb{Z}^r$$

이 존재한다. 
:::
::: 증명
$s=1$이면 $H=0$이므로 첫째 주장은 자명하다. $s\geq 2$라 하고, 각각의 $k$에 대하여 [보조정리 4](#lem4){: data-lid="hz6fp" }에서 얻은 unit을 $u_k$라 하자. $a_{ki}=\ell_i(u_k)$라 하면 $i\neq k$일 때 $a_{ki}<0$이고 $\ell(u_k)\in H$이므로 $\sum_ia_{ki}=0$이다. 그럼 [보조정리 5](#lem5){: data-lid="70yfu" }에 의하여 $\ell(u_1),\ldots, \ell(u_s)$는 $H$를 생성하고, [명제 3](#prop3){: data-lid="4hl4h" }에 의하여 $\ell(\mathcal{O}_\mathbb{K}^\times)$는 $H$의 full lattice이다. 

이제 다음의 exact sequence

$$1\rightarrow \mu_\mathbb{K}\rightarrow \mathcal{O}_\mathbb{K}^\times\overset{\ell}{\rightarrow}\ell(\mathcal{O}_\mathbb{K}^\times)\rightarrow 0$$

에서 $\ell(\mathcal{O}_\mathbb{K}^\times)\cong \mathbb{Z}^r$은 free abelian group이므로 이 sequence는 split한다. 
:::

즉 적당한 unit들 $\varepsilon_1,\ldots, \varepsilon_r$이 존재하여, 임의의 unit은 $\zeta\in \mu_\mathbb{K}$와 정수 $k_1,\ldots, k_r$에 대하여 $\zeta \varepsilon_1^{k_1}\cdots \varepsilon_r^{k_r}$의 꼴로 유일하게 나타난다. 이러한 $\varepsilon_1,\ldots, \varepsilon_r$을 $\mathbb{K}$의 *system of fundamental units*라 부르고, $r=1$인 경우 $\varepsilon_1$을 *fundamental unit*이라 부른다. 

::: 따름정리 7
$\mathcal{O}_\mathbb{K}^\times$가 유한한 것은 $\mathbb{K}=\mathbb{Q}$이거나 $\mathbb{K}$가 imaginary quadratic field인 것과 동치이다. 제곱인수를 갖지 않는 $d<0$에 대하여 $\mathbb{K}=\mathbb{Q}(\sqrt{d})$라 하면 $\lvert \mathcal{O}_\mathbb{K}^\times\rvert$는 $d=-1$일 때 $4$, $d=-3$일 때 $6$이고, 그 외의 경우 $2$이다. 
:::
::: 증명
[정리 6](#thm6){: data-lid="4h4lh" }에 의하여 $\mathcal{O}_\mathbb{K}^\times$가 유한한 것은 $r_1+r_2=1$인 것과 동치이고, 이는 $(r_1,r_2)=(1,0)$ 또는 $(0,1)$인 것과 동치이다. $\mathbb{K}$가 imaginary quadratic field라면 $\mathcal{O}_\mathbb{K}^\times=\mu_\mathbb{K}$이다. $\mu_\mathbb{K}$의 order를 $m$이라 하면 $m$은 짝수이고 $\mathbb{Q}(\zeta_m)\subseteq \mathbb{K}$이므로 $\varphi(m)\leq 2$이고, 따라서 $m\in\{2,4,6\}$이다. $m=4$이면 $\mathbb{K}=\mathbb{Q}(\zeta_4)=\mathbb{Q}(\sqrt{-1})$, $m=6$이면 $\mathbb{K}=\mathbb{Q}(\zeta_6)=\mathbb{Q}(\sqrt{-3})$이다. 
:::

## Regulator

$\Delta_\mathbb{K}$가 lattice $\iota(\mathcal{O}_\mathbb{K})$의 크기를 나타내는 것과 같이, lattice $\ell(\mathcal{O}_\mathbb{K}^\times)$의 크기 또한 $\mathbb{K}$의 중요한 invariant이다. System of fundamental units $\varepsilon_1,\ldots, \varepsilon_r$에 대하여 $r\times(r+1)$ 행렬 $(\ell_i(\varepsilon_k))$를 생각하자. 각각의 행의 합은 $0$이므로 하나의 열은 나머지 열들의 합에 $-1$을 곱한 것이고, 따라서 이 행렬에서 어떤 열을 제외하더라도 남은 $r\times r$ 행렬의 행렬식의 절댓값은 같다. 또 서로 다른 두 system of fundamental units의 $\ell$에 의한 image는 $\GL_r(\mathbb{Z})$의 원소로 옮겨지므로 이 값은 system의 선택에도 의존하지 않는다. 

::: 정의 8
위의 $r\times r$ 행렬의 행렬식의 절댓값을 $\mathbb{K}$의 *regulator*라 부르고 $R_\mathbb{K}$로 적는다. $r=0$인 경우 $R_\mathbb{K}=1$로 정의한다. 
:::

::: 명제 9
$\mathbb{R}^{r+1}$의 표준적인 내적을 제한하여 $H$에서의 부피를 정의하면 $\vol(H/\ell(\mathcal{O}_\mathbb{K}^\times))=\sqrt{r+1}R_\mathbb{K}$이다. 
:::
::: 증명
$v=(1,\ldots, 1)/\sqrt{r+1}$은 $H$와 수직이고 길이가 $1$인 벡터이므로, 구하는 부피는 $\ell(\varepsilon_1),\ldots, \ell(\varepsilon_r),v$를 행으로 갖는 $(r+1)\times(r+1)$ 행렬의 행렬식의 절댓값이다. 이 행렬의 나머지 열을 모두 마지막 열에 더하면 마지막 열은 $(0,\ldots, 0,\sqrt{r+1})$이 되므로, 이 열을 따라 행렬식을 전개하여 원하는 식을 얻는다. 
:::

## Real quadratic field의 fundamental unit

Real quadratic field $\mathbb{K}=\mathbb{Q}(\sqrt{d})$에 대하여 $r_1=2$, $r_2=0$이므로 $r=1$이다. $\mathbb{K}\subseteq \mathbb{R}$로 보면 $\mu_\mathbb{K}=\{\pm 1\}$이고, fundamental unit은 $\pm \varepsilon^{\pm 1}$의 네 개이므로 이 중 $\varepsilon>1$인 것이 유일하게 존재한다. 앞으로 real quadratic field의 fundamental unit이라 하면 이를 의미하는 것으로 한다. 그럼 

$$\mathcal{O}_\mathbb{K}^\times=\{\pm \varepsilon^k\mid k\in \mathbb{Z}\},\qquad R_\mathbb{K}=\log \varepsilon$$

이다. [정리 6](#thm6){: data-lid="tey2s" }은 $\varepsilon$의 존재성만을 보여주지만, 이 경우에는 이를 직접 찾을 수 있다. 

::: 명제 10
Real quadratic field $\mathbb{K}$의 discriminant를 $\Delta$라 하자. $\mathcal{O}_\mathbb{K}$의 $1$보다 큰 unit은 정확히 다음의 식

$$u=\frac{a+b\sqrt{\Delta}}{2},\qquad a^2-\Delta b^2=\pm 4$$

를 만족하는 양의 정수 $a,b$에 대한 $u$들이고, 이 때 $N_{\mathbb{K}/\mathbb{Q}}(u)$는 $\pm 1$이다. $\mathbb{K}$의 fundamental unit은 이들 중 $b$가 가장 작은 것이며, $\Delta=5$인 경우에는 $b$가 가장 작은 두 개 중 $a$가 작은 것이다. 
:::
::: 증명
$\mathcal{O}_\mathbb{K}=\mathbb{Z}[(\Delta+\sqrt{\Delta})/2]$는 $a\equiv \Delta b\pmod{2}$인 정수 $a,b$에 대한 $(a+b\sqrt{\Delta})/2$들의 집합이다. 이 원소의 norm은 $(a^2-\Delta b^2)/4$이고, $a^2-\Delta b^2=\pm 4$라면 $a\equiv \Delta b\pmod{2}$는 자동으로 성립하므로 [명제 1](#prop1){: data-lid="y7hqb" }에 의하여 unit들은 정확히 $a^2-\Delta b^2=\pm 4$를 만족하는 정수 $a,b$에 대응된다. $u=(a+b\sqrt{\Delta})/2>1$이라 하고 그 conjugate를 $u'$이라 하면 $\lvert u'\rvert=u^{-1}<1$이므로 $a=u+u'>0$이고 $b\sqrt{\Delta}=u-u'>0$이다. 거꾸로 $a,b\geq 1$이라면 $\Delta\geq 5$이므로 $u\geq(1+\sqrt{5})/2>1$이다. 

이제 $\varepsilon^k=(a_k+b_k\sqrt{\Delta})/2$라 하면 $1$보다 큰 unit들은 $\varepsilon,\varepsilon^2,\ldots$이고, 

$$b_{k+1}=\frac{a_1b_k+b_1a_k}{2}$$

이다. $a_1\geq 2$라면 $b_{k+1}>b_k$이므로 $\varepsilon$은 $b$가 가장 작은 유일한 unit이다. $a_1=1$이라면 $\Delta b_1^2=1\mp 4$로부터 $\Delta=5$이고 $b_1=1$이다. 이 경우 $b=1$인 해는 $a=1$과 $a=3$이고, $\varepsilon=(1+\sqrt{5})/2$이다. 
:::

따라서 $b=1,2,3,\ldots$에 대하여 $\Delta b^2\pm 4$가 제곱수인지를 차례로 확인하면 fundamental unit을 얻는다. 

::: 예시 11
$d=14$라 하면 $\Delta=56$이고, $56b^2-4$와 $56b^2+4$의 값은 다음과 같다. 

$$\begin{array}{ccccc}b&1&2&3&4\\\hline 56b^2-4&52&220&500&892\\56b^2+4&60&228&508&900\end{array}$$

이들 중 처음으로 나타나는 제곱수는 $900=30^2$이므로 $\varepsilon=(30+4\sqrt{56})/2=15+4\sqrt{14}$이고, 그 norm은 $1$이다. 같은 방법으로 다음을 얻는다. 

$$\begin{array}{cccc}d&\Delta&\varepsilon&N_{\mathbb{K}/\mathbb{Q}}(\varepsilon)\\\hline
2&8&1+\sqrt{2}&-1\\
3&12&2+\sqrt{3}&1\\
5&5&(1+\sqrt{5})/2&-1\\
6&24&5+2\sqrt{6}&1\\
7&28&8+3\sqrt{7}&1\\
10&40&3+\sqrt{10}&-1\\
11&44&10+3\sqrt{11}&1\\
13&13&(3+\sqrt{13})/2&-1\\
17&17&4+\sqrt{17}&-1\\
21&21&(5+\sqrt{21})/2&1\\
29&29&(5+\sqrt{29})/2&-1\\
34&136&35+6\sqrt{34}&1\\
37&37&6+\sqrt{37}&-1\\
41&41&32+5\sqrt{41}&-1\\
61&61&(39+5\sqrt{61})/2&-1
\end{array}$$

$d=2$일 때 $\iota(\mathcal{O}_\mathbb{K})$의 원소 중 unit에 해당하는 것은 두 곡선 $x_1x_2=\pm 1$ 위에 있는 것들이고, 이들의 $\ell$에 의한 image는 $H$에 일정한 간격으로 놓인다. 

{% diagram Math/Algebraic_Number_Theory/Unit_Theorem-1.svg width="40.60em" alt="이차체의 unit과 logarithm에 의한 image" %}

Fundamental unit의 norm이 $-1$이라면 $d$의 홀수인 소인수는 모두 $4$로 나눈 나머지가 $1$인데, 이는 $a^2-\Delta b^2=-4$로부터 $-1$이 이러한 소인수를 modulus로 하는 이차 잉여가 되기 때문이다. $34=2\cdot 17$은 그 역이 성립하지 않는다는 것을 보여준다. 
:::

## 펠 방정식과의 비교

$d\equiv 2,3\pmod{4}$인 경우 $\Delta=4d$이므로 [명제 10](#prop10){: data-lid="tv18q" }의 $a$는 항상 짝수이고, $\mathcal{O}_\mathbb{K}^\times=\mathbb{Z}[\sqrt{d}]^\times$는 방정식 $x^2-dy^2=\pm 1$의 해들의 집합이다. 따라서 [정리 6](#thm6){: data-lid="xn1z2" }은 펠 방정식의 해의 구조에 대한 결과를 일반화한 것으로 볼 수 있다. ([\[정수론\] §펠 방정식, ⁋정리 6](/ko/math/number_theory/pell_equation#thm6){: data-lid="i8xmf" }, [\[정수론\] §펠 방정식, ⁋정리 7](/ko/math/number_theory/pell_equation#thm7){: data-lid="h2ij2" }) $d\equiv 1\pmod{4}$인 경우 $\mathbb{Z}[\sqrt{d}]$는 $\mathcal{O}_\mathbb{K}$보다 작으므로 둘의 unit group을 비교해야 한다. 

::: 명제 12
제곱인수를 갖지 않는 양의 정수 $d>1$이 $d\equiv 1\pmod{4}$를 만족한다 하고 $\mathbb{K}=\mathbb{Q}(\sqrt{d})$라 하자. 그럼 $[\mathcal{O}_\mathbb{K}^\times:\mathbb{Z}[\sqrt{d}]^\times]$는 $1$ 또는 $3$이고, $d\equiv 1\pmod{8}$이라면 $1$이다. 
:::
::: 증명
$\omega=(1+\sqrt{d})/2$라 하면 $\sqrt{d}=2\omega-1$이므로 $\mathbb{Z}[\sqrt{d}]=\mathbb{Z}+2\mathcal{O}_\mathbb{K}$이다. 따라서 $u\in \mathcal{O}_\mathbb{K}^\times$가 $\mathbb{Z}[\sqrt{d}]$에 속하는 것은 $\mathcal{O}_\mathbb{K}/2\mathcal{O}_\mathbb{K}$에서의 image가 $\mathbb{F}_2$에 속하는 것, 즉 $1$인 것과 동치이고, 이 때 $u^{-1}$의 image 또한 $1$이다. 이로부터 $\mathbb{Z}[\sqrt{d}]^\times$는 homomorphism $\mathcal{O}_\mathbb{K}^\times\rightarrow(\mathcal{O}_\mathbb{K}/2\mathcal{O}_\mathbb{K})^\times$의 kernel이고, 구하는 index는 $\lvert(\mathcal{O}_\mathbb{K}/2\mathcal{O}_\mathbb{K})^\times\rvert$의 약수이다. [§이차체와 원분체, ⁋정리 2](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm2){: data-lid="2s0cx" }에 의하여 $\mathcal{O}_\mathbb{K}/2\mathcal{O}_\mathbb{K}$는 $d\equiv 1\pmod{8}$일 때 $\mathbb{F}_2\times \mathbb{F}_2$이고 $d\equiv 5\pmod{8}$일 때 $\mathbb{F}_4$이므로, 이 order는 각각 $1$과 $3$이다. 
:::

::: 예시 13
$d=13$일 때 $\varepsilon=(3+\sqrt{13})/2$는 $\mathbb{Z}[\sqrt{13}]$의 원소가 아니므로 index는 $3$이고, $\varepsilon^3=18+5\sqrt{13}$이다. $N_{\mathbb{K}/\mathbb{Q}}(\varepsilon)=-1$이므로 펠 방정식 $x^2-13y^2=1$의 fundamental solution은 

$$\varepsilon^6=649+180\sqrt{13}$$

에 대응된다. $d=37$은 $37\equiv 5\pmod{8}$이지만 $\varepsilon=6+\sqrt{37}\in \mathbb{Z}[\sqrt{37}]$이므로 index가 $1$이다. 

$d=61$일 때 $\varepsilon=(39+5\sqrt{61})/2$이고 

$$\varepsilon^3=29718+3805\sqrt{61},\qquad \varepsilon^6=1766319049+226153980\sqrt{61}$$

이다. 즉 $x^2-61y^2=1$의 fundamental solution이 매우 큰 것은 이것이 $\varepsilon$의 여섯제곱이기 때문이다. 
:::

## Cubic field의 예

Quadratic field가 아닌 경우에는 [명제 10](#prop10){: data-lid="0tyqr" }과 같은 간단한 방법이 없지만, $r=1$이고 real embedding이 존재하는 경우에는 비슷한 논증이 가능하다. 

::: 예시 14
$\x^3-\x-1$의 유일한 실수해 $\theta=1.3247\cdots$에 대하여 $\mathbb{K}=\mathbb{Q}(\theta)$라 하자. $r_1=r_2=1$이므로 $r=1$이고, $\mathbb{K}\subseteq \mathbb{R}$이므로 $\mu_\mathbb{K}=\{\pm 1\}$이다. $\theta(\theta^2-1)=1$이므로 $\theta$는 unit이다. 우리의 주장은 $\theta$가 fundamental unit이라는 것이다. 

$\varepsilon>1$을 fundamental unit이라 하면 적당한 $m\geq 1$에 대하여 $\theta=\varepsilon^m$이다. $m\geq 2$라 가정하면 $1<\varepsilon\leq\sqrt{\theta}<1.151$이다. $\varepsilon$의 complex embedding에 의한 image를 $z$라 하면 $N_{\mathbb{K}/\mathbb{Q}}(\varepsilon)=\varepsilon\lvert z\rvert^2>0$이므로 이 값은 $1$이고, $\lvert z\rvert^2=\varepsilon^{-1}$이다. $\varepsilon\not\in \mathbb{Q}$이므로 $\varepsilon$의 minimal polynomial은 정수 $a,b$에 대하여 

$$\x^3-a\x^2+b\x-1,\qquad a=\varepsilon+2\Real(z),\quad b=2\varepsilon\Real(z)+\lvert z\rvert^2=a\varepsilon-\varepsilon^2+\varepsilon^{-1}$$

이다. $\lvert 2\Real(z)\rvert\leq 2\varepsilon^{-1/2}<2$이므로 $-1<a<3.151$, 즉 $a\in\{0,1,2,3\}$이다. 한편 각각의 $a$에 대하여 함수 $g_a(x)=ax-x^2+x^{-1}$은 $x>1$에서 감소한다. 실제로 $g_a'(x)=a-2x-x^{-2}$이고, $2x+x^{-2}$는 $x\geq 1$에서 증가하여 $x>1$에서 $3$보다 크기 때문이다. 그런데 $g_a(1)=a$이고 

$$g_0(1.151)>-0.46,\quad g_1(1.151)>0.69,\quad g_2(1.151)>1.84,\quad g_3(1.151)>2.99$$

이므로, $1<\varepsilon<1.151$에서 $b=g_a(\varepsilon)$은 $a-1$과 $a$ 사이에 있어 정수가 될 수 없다. 이는 모순이므로 $m=1$이고, $\mathcal{O}_\mathbb{K}^\times=\{\pm \theta^k\mid k\in \mathbb{Z}\}$이며 $R_\mathbb{K}=\log\theta=0.2811\cdots$이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Mar]** D. A. Marcus, *Number fields*, 2nd ed., Springer, 2018.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
