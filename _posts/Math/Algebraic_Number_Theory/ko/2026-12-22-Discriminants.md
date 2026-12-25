---
title: "판별식"
description: "Finite extension의 원소들의 discriminant와 number field의 discriminant를 정의하고 polynomial을 이용한 계산법을 다룬다. 이를 이용하여 integral basis를 판정하고, Stickelberger 정리와 discriminant의 부호 공식을 증명한다."
excerpt: "Discriminant의 정의와 계산, integral basis의 판정, Stickelberger 정리"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/discriminants
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 2

published: false
---

앞선 글에서 우리는 degree $n$의 number field $\mathbb{K}$의 ring of integers $\mathcal{O}_\mathbb{K}$가 rank $n$의 free abelian group이라는 것을 보였다. ([§수체와 정수환, ⁋따름정리 10](/ko/math/algebraic_number_theory/number_fields#cor10){: data-lid="o9ae7" }) 그러나 $\mathcal{O}_\mathbb{K}$의 원소 $n$개가 주어졌을 때 이들이 $\mathcal{O}_\mathbb{K}$를 생성하는지를 정의로부터 직접 확인하는 것은 어렵다. 이번 글에서는 trace form의 행렬식을 이용하여 이를 판정하는 방법을 살펴본다. 

## 원소들의 discriminant

::: 정의 1
Degree $n$의 finite extension $\mathbb{L}/\mathbb{K}$와 $\alpha_1,\ldots, \alpha_n\in \mathbb{L}$에 대하여, 다음의 식

$$\Delta_{\mathbb{L}/\mathbb{K}}(\alpha_1,\ldots, \alpha_n)=\det\bigl(\tr_{\mathbb{L}/\mathbb{K}}(\alpha_i\alpha_j)\bigr)_{1\leq i,j\leq n}$$

으로 정의된 $\mathbb{K}$의 원소를 $\alpha_1,\ldots, \alpha_n$의 *discriminant<sub>판별식</sub>*라 부른다. 
:::

즉 $\alpha_1,\ldots, \alpha_n$이 $\mathbb{L}$의 $\mathbb{K}$-basis일 때, 이들의 discriminant는 trace form을 이 basis에 대해 나타낸 행렬의 행렬식이다. 

::: 명제 2
Degree $n$의 finite extension $\mathbb{L}/\mathbb{K}$와 $\alpha_1,\ldots, \alpha_n\in \mathbb{L}$에 대하여 다음이 성립한다. 

1. $C=(c_{ij})\in\Mat_n(\mathbb{K})$에 대하여 $\beta_i=\sum_{j}c_{ij}\alpha_j$라 하면 다음의 식

    $$\Delta_{\mathbb{L}/\mathbb{K}}(\beta_1,\ldots, \beta_n)=(\det C)^2\Delta_{\mathbb{L}/\mathbb{K}}(\alpha_1,\ldots, \alpha_n)$$

    이 성립한다. 
2. $\mathbb{L}/\mathbb{K}$가 separable이고 $\sigma_1,\ldots, \sigma_n$이 $\mathbb{K}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$ 전체라 하면 다음의 식

    $$\Delta_{\mathbb{L}/\mathbb{K}}(\alpha_1,\ldots, \alpha_n)=\det\bigl(\sigma_i(\alpha_j)\bigr)^2$$

    이 성립한다. 
3. $\mathbb{L}/\mathbb{K}$가 separable이라면, $\Delta_{\mathbb{L}/\mathbb{K}}(\alpha_1,\ldots, \alpha_n)\neq 0$인 것과 $\alpha_1,\ldots, \alpha_n$이 $\mathbb{L}$의 $\mathbb{K}$-basis인 것이 동치이다. 
:::
::: 증명
1. $G=(\tr_{\mathbb{L}/\mathbb{K}}(\alpha_i\alpha_j))$라 하면 trace의 $\mathbb{K}$-linearity에 의하여 $(\tr_{\mathbb{L}/\mathbb{K}}(\beta_i\beta_j))=CGC^t$이므로 양변에 행렬식을 취하면 된다. 
2. $S=(\sigma_i(\alpha_j))$라 하면 [§수체와 정수환, ⁋명제 4](/ko/math/algebraic_number_theory/number_fields#prop4){: data-lid="du8ig" }에 의하여 $S^tS$의 $(j,k)$ 성분은

    $$\sum_{i=1}^n\sigma_i(\alpha_j)\sigma_i(\alpha_k)=\sum_{i=1}^n\sigma_i(\alpha_j\alpha_k)=\tr_{\mathbb{L}/\mathbb{K}}(\alpha_j\alpha_k)$$

    이므로 양변에 행렬식을 취하면 된다. 
3. 어떤 $c_i\in \mathbb{K}$에 대하여 $x=\sum_i c_i\alpha_i$라 하면, 행벡터 $(c_1,\ldots, c_n)$을 $G$의 왼쪽에 곱한 것의 $j$번째 성분은 $\tr_{\mathbb{L}/\mathbb{K}}(x\alpha_j)$이다. 만일 $\alpha_1,\ldots, \alpha_n$이 basis가 아니라면 이들은 일차종속이므로 모두 $0$은 아닌 $c_i$들에 대하여 $x=0$이도록 할 수 있고, 따라서 $\det G=0$이다. 거꾸로 이들이 basis인데 $\det G=0$이라면 $(c_1,\ldots, c_n)G=0$이도록 하는 모두 $0$은 아닌 $c_i$들이 존재한다. 그럼 $x\neq 0$이고 모든 $j$에 대하여 $\tr_{\mathbb{L}/\mathbb{K}}(x\alpha_j)=0$이므로 trace form은 non-degenerate가 아니고, 이는 [§수체와 정수환, ⁋명제 6](/ko/math/algebraic_number_theory/number_fields#prop6){: data-lid="2jkbi" }에 모순이다. 
:::

이제 $\mathbb{L}=\mathbb{K}(\theta)$이고 $\alpha_j=\theta^{j-1}$인 경우를 살펴보자. $\mathbb{L}/\mathbb{K}$가 separable이라 하고 $\theta$의 minimal polynomial을 $f$라 하면, $\theta_i=\sigma_i(\theta)$들은 $f$의 서로 다른 $n$개의 해이다. 일반적으로 monic polynomial $f=\prod_{i=1}^n(\x-\theta_i)$에 대하여 $f$의 *discriminant*를 다음의 식 

$$\Delta(f)=\prod_{1\leq i<j\leq n}(\theta_i-\theta_j)^2$$

으로 정의하자. 이는 $\theta_1,\ldots, \theta_n$에 대한 정수계수 symmetric polynomial이므로 $f$의 계수들에 대한 정수계수 polynomial로 나타나고, 정의에 의하여 $\Delta(f)\neq 0$인 것은 $f$가 중근을 갖지 않는 것과 동치이다. 

::: 명제 3
Degree $n$의 finite separable extension $\mathbb{L}=\mathbb{K}(\theta)$와 $\theta$의 minimal polynomial $f\in \mathbb{K}[\x]$에 대하여, 다음의 식

$$\Delta_{\mathbb{L}/\mathbb{K}}(1,\theta,\ldots,\theta^{n-1})=\Delta(f)=(-1)^{n(n-1)/2}N_{\mathbb{L}/\mathbb{K}}(f'(\theta))$$

이 성립한다. 
:::
::: 증명
[명제 2](#prop2){: data-lid="5zl4p" }의 둘째 결과에 의하여 좌변은 행렬 $(\theta_i^{j-1})$의 행렬식의 제곱이고, 이 Vandermonde 행렬의 행렬식은 $\prod_{i<j}(\theta_j-\theta_i)$이므로 첫째 등식을 얻는다. 한편 $f'(\theta_i)=\prod_{j\neq i}(\theta_i-\theta_j)$이므로 

$$N_{\mathbb{L}/\mathbb{K}}(f'(\theta))=\prod_{i=1}^nf'(\theta_i)=\prod_{i\neq j}(\theta_i-\theta_j)=\prod_{i<j}\bigl(-(\theta_i-\theta_j)^2\bigr)=(-1)^{n(n-1)/2}\Delta(f)$$

이다. 
:::

둘째 식의 장점은 $f$의 해를 모르더라도 norm을 계산하는 것으로 충분하다는 것이다. 이를 이용하면 항이 세 개인 polynomial의 discriminant를 명시적으로 구할 수 있다. 

::: 명제 4
$n\geq 2$에 대하여 $f=\x^n+a\x+b\in \mathbb{Q}[\x]$가 irreducible이라 하자. 그럼 다음의 식

$$\Delta(f)=(-1)^{n(n-1)/2}\bigl(n^nb^{n-1}+(1-n)^{n-1}a^n\bigr)$$

이 성립한다. 
:::
::: 증명
$f$의 해 $\theta$를 하나 택하고 $\mathbb{L}=\mathbb{Q}(\theta)$, $N=N_{\mathbb{L}/\mathbb{Q}}$라 하자. $f$가 irreducible이므로 $b\neq 0$이고, $f=\prod_i(\x-\theta_i)$에 $\x=0$을 대입하면 $N(\theta)=(-1)^nb$이다. $\theta^n=-a\theta-b$를 이용하면 

$$\theta f'(\theta)=n\theta^n+a\theta=-(n-1)a\theta-nb$$

이다. 만일 $a=0$이라면 $N(\theta)N(f'(\theta))=(-nb)^n$으로부터 $N(f'(\theta))=n^nb^{n-1}$이므로 [명제 3](#prop3){: data-lid="z11xj" }에 의하여 원하는 식을 얻는다. $a\neq 0$이라면 $c=-nb/((n-1)a)$로 두었을 때 $\theta f'(\theta)=-(n-1)a(\theta-c)$이고 $N(\theta-c)=\prod_i(\theta_i-c)=(-1)^nf(c)$이므로

$$\begin{aligned}
N(\theta)N(f'(\theta))&=(n-1)^na^nf(c)=(n-1)^na^n\left(c^n+ac+b\right)\\
&=(-1)^nn^nb^n+(n-1)^na^n\left(b-\frac{nb}{n-1}\right)\\
&=(-1)^nn^nb^n-(n-1)^{n-1}a^nb
\end{aligned}$$

이다. 양변을 $N(\theta)=(-1)^nb$로 나누면 $N(f'(\theta))=n^nb^{n-1}+(1-n)^{n-1}a^n$이고, 다시 [명제 3](#prop3){: data-lid="255hu" }에 의하여 원하는 식을 얻는다. 
:::

특히 $n=2$일 때 이는 $a^2-4b$이고, $n=3$일 때는 $-4a^3-27b^2$이다. 

## 수체의 discriminant

이제 degree $n$의 number field $\mathbb{K}$를 생각하자. $\omega_1,\ldots, \omega_n$과 $\omega_1',\ldots, \omega_n'$이 모두 $\mathbb{K}$의 integral basis라면, 이들 사이의 변환행렬 $C$는 $\GL_n(\mathbb{Z})$의 원소이므로 ([\[다중선형대수학\] §기저변환, ⁋명제 4](/ko/math/multilinear_algebra/change_of_basis#prop4){: data-lid="jzgra" }) $\det C=\pm 1$이고, 따라서 [명제 2](#prop2){: data-lid="993p6" }의 첫째 결과에 의하여 이들의 discriminant는 같다. 

::: 정의 5
Number field $\mathbb{K}$의 integral basis $\omega_1,\ldots, \omega_n$에 대하여, 이들의 discriminant

$$\Delta_\mathbb{K}=\Delta_{\mathbb{K}/\mathbb{Q}}(\omega_1,\ldots, \omega_n)$$

을 $\mathbb{K}$의 *discriminant<sub>판별식</sub>*라 부른다. 
:::

$\omega_i\omega_j$가 algebraic integer이므로 그 trace는 정수이고 ([§수체와 정수환, ⁋명제 2](/ko/math/algebraic_number_theory/number_fields#prop2){: data-lid="o3usy" }), 따라서 $\Delta_\mathbb{K}$는 $0$이 아닌 정수이다. Integral basis가 아닌 algebraic integer들의 discriminant는 $\Delta_\mathbb{K}$와 정확히 이들이 생성하는 subgroup의 index의 제곱만큼 차이난다. 이를 위해 우선 다음을 보이자. 

::: 보조정리 6
$C\in\Mat_n(\mathbb{Z})$가 $\det C\neq 0$을 만족한다 하고, $C$의 행벡터들이 생성하는 $\mathbb{Z}^n$의 subgroup을 $M$이라 하자. 그럼 $[\mathbb{Z}^n:M]=\lvert\det C\rvert$이다. 
:::
::: 증명
$C$의 두 행을 바꾸거나, 한 행의 정수배를 다른 행에 더하는 것은 $M$과 $\lvert\det C\rvert$를 바꾸지 않는다. 이 연산으로 첫째 열의 성분들에 유클리드 호제법을 적용하면 첫째 열에 많아야 하나의 $0$이 아닌 성분만 남겨 이를 첫째 행으로 옮길 수 있고, 남은 행과 열에 대해 이를 반복하면 $C$를 상삼각행렬로 바꿀 수 있다. 이 때 대각성분 $d_1,\ldots, d_n$은 $\lvert d_1\cdots d_n\rvert=\lvert\det C\rvert\neq 0$을 만족한다. 이제 임의의 $x\in \mathbb{Z}^n$에 대하여, 첫째 행의 정수배를 빼서 첫째 성분을 $0\leq x_1<\lvert d_1\rvert$이도록 하고, 이어서 둘째 행의 정수배를 빼서 둘째 성분을 $0\leq x_2<\lvert d_2\rvert$이도록 하는 것을 반복하면 $x$는 $M$에 대한 coset 안에서 $0\leq x_i<\lvert d_i\rvert$를 모두 만족하는 원소를 갖는다. 만일 이러한 두 원소 $x,x'$가 같은 coset에 속한다면 $x-x'$는 $C$의 행벡터들의 정수계수 일차결합인데, 그 첫째 성분은 $d_1$의 배수이면서 절댓값이 $\lvert d_1\rvert$보다 작으므로 $0$이고 첫째 행의 계수 또한 $0$이다. 이를 반복하면 $x=x'$이다. 따라서 coset의 개수는 $\lvert d_1\cdots d_n\rvert$이다. 
:::

::: 명제 7
Degree $n$의 number field $\mathbb{K}$의 $\mathbb{Q}$-basis를 이루는 $\alpha_1,\ldots, \alpha_n\in \mathcal{O}_\mathbb{K}$에 대하여, $M=\bigoplus_i \mathbb{Z}\alpha_i$라 하자. 그럼 다음이 성립한다. 

1. $\Delta_{\mathbb{K}/\mathbb{Q}}(\alpha_1,\ldots, \alpha_n)=[\mathcal{O}_\mathbb{K}:M]^2\Delta_\mathbb{K}$이다. 특히 이 값이 제곱인수를 갖지 않는다면 $\alpha_1,\ldots, \alpha_n$은 integral basis이다. 
2. Prime $p$가 $[\mathcal{O}_\mathbb{K}:M]$을 나누는 것과, 모두 $0$은 아닌 정수 $0\leq c_1,\ldots, c_n<p$가 존재하여 

    $$\frac{c_1\alpha_1+\cdots+c_n\alpha_n}{p}\in \mathcal{O}_\mathbb{K}$$

    인 것이 동치이다. 
:::
::: 증명
Integral basis $\omega_1,\ldots, \omega_n$을 택하고 $\alpha_i=\sum_j c_{ij}\omega_j$, $C=(c_{ij})\in\Mat_n(\mathbb{Z})$라 하면 [보조정리 6](#lem6){: data-lid="uww21" }에 의하여 $[\mathcal{O}_\mathbb{K}:M]=\lvert\det C\rvert$이다. 

1. 이는 [명제 2](#prop2){: data-lid="3y7l6" }의 첫째 결과이다. 
2. $p$가 $\det C$를 나누는 것은 $C$를 $\Mat_n(\mathbb{F}_p)$의 원소로 보았을 때 가역이 아닌 것과 동치이고, 이는 다시 모두 $0$은 아닌 정수 $0\leq c_1,\ldots, c_n<p$가 존재하여 행벡터 $(c_1,\ldots, c_n)C$의 모든 성분이 $p$의 배수인 것과 동치이다. 그런데 이 행벡터의 성분들은 $c_1\alpha_1+\cdots+c_n\alpha_n$을 $\omega_1,\ldots, \omega_n$에 대해 나타낸 계수들이므로, 이는 $c_1\alpha_1+\cdots+c_n\alpha_n\in p\mathcal{O}_\mathbb{K}$인 것과 같다. 
:::

따라서 algebraic integer $\alpha_1,\ldots, \alpha_n$으로부터 시작하여 integral basis를 찾는 것은 유한한 과정이다. $p^2$이 이들의 discriminant를 나누는 prime $p$는 유한히 많고, 각각의 $p$마다 유한히 많은 $c_1,\ldots, c_n$에 대하여 위의 원소가 algebraic integer인지를 확인하면 되며, 이러한 원소가 존재한다면 이를 $M$에 추가하여 index를 줄일 수 있다. 

::: 예시 8
$f=\x^3-\x-1$은 $\pm 1$을 해로 갖지 않으므로 $\mathbb{Q}[\x]$에서 irreducible이고, [명제 4](#prop4){: data-lid="swrq5" }에 의하여

$$\Delta(f)=-4\cdot(-1)^3-27\cdot(-1)^2=-23$$

이다. 이는 제곱인수를 갖지 않으므로, $f$의 해 $\theta$에 대하여 $\mathbb{K}=\mathbb{Q}(\theta)$의 ring of integers는 $\mathbb{Z}[\theta]$이고 $\Delta_\mathbb{K}=-23$이다. 

더 높은 degree의 예시로 $f=\x^5-\x-1$을 생각하자. $f$의 $\overline{\mathbb{F}_5}$에서의 해 $\alpha$에 대하여, $i\in \mathbb{F}_5$라면 $(\alpha+i)^5-(\alpha+i)-1=\alpha^5-\alpha-1=0$이므로 $f$의 해는 $\alpha+i$들이다. 만일 $f$가 $\mathbb{F}_5[\x]$에서 degree $1\leq d<5$의 monic factor를 갖는다면 그 해들의 합 $d\alpha+j$ ($j\in \mathbb{F}_5$)가 $\mathbb{F}_5$에 속해야 하므로 $\alpha\in \mathbb{F}_5$인데, $\mathbb{F}_5$의 임의의 원소 $\alpha$는 $\alpha^5-\alpha=0$을 만족하므로 모순이다. 따라서 $f$는 $\mathbb{F}_5[\x]$에서 irreducible이고, monic이므로 $\mathbb{Q}[\x]$에서도 irreducible이다. ([\[체론\] §원분확대, ⁋보조정리 3](/ko/math/field_theory/cyclotomic_extensions#lem3){: data-lid="g9oog" }) 이제 [명제 4](#prop4){: data-lid="dsgjn" }에 의하여 

$$\Delta(f)=5^5\cdot(-1)^4+(-4)^4\cdot(-1)^5=3125-256=2869=19\cdot 151$$

이므로 $\mathbb{K}=\mathbb{Q}(\theta)$의 ring of integers는 $\mathbb{Z}[\theta]$이고 $\Delta_\mathbb{K}=2869$이다. 
:::

## Integral basis의 판정

Discriminant가 제곱인수를 갖는 경우에는 [명제 7](#prop7){: data-lid="bzlle" }의 둘째 조건을 직접 확인해야 한다. 다음 명제는 minimal polynomial의 꼴로부터 이 확인을 생략할 수 있는 경우를 알려준다. 

::: 명제 9
Polynomial $f=\x^n+a_{n-1}\x^{n-1}+\cdots+a_0\in \mathbb{Z}[\x]$와 prime $p$에 대하여, $p$가 $a_0,\ldots, a_{n-1}$을 모두 나누고 $p^2$이 $a_0$을 나누지 않는다 하자. 그럼 $f$는 $\mathbb{Q}[\x]$에서 irreducible이고, $f$의 해 $\theta$와 $\mathbb{K}=\mathbb{Q}(\theta)$에 대하여 $p$는 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나누지 않는다. 
:::
::: 증명
우선 $f$가 degree $1$ 이상의 두 monic polynomial $g,h\in \mathbb{Q}[\x]$의 곱이라 하자. 그럼 [\[체론\] §원분확대, ⁋보조정리 3](/ko/math/field_theory/cyclotomic_extensions#lem3){: data-lid="8m0wt" }에 의하여 $g,h\in \mathbb{Z}[\x]$이다. 이제 이를 $\mathbb{F}_p[\x]$로 보내면 $\x^n=\bar{g}\bar{h}$이고, $\mathbb{F}_p[\x]$는 UFD이므로 $\bar{g}$와 $\bar{h}$는 모두 $\x$의 거듭제곱이다. 따라서 $g$와 $h$의 상수항은 모두 $p$의 배수이고 $a_0=g(0)h(0)$은 $p^2$의 배수가 되어 모순이다. 

이제 $p$가 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나눈다 하자. 그럼 [명제 7](#prop7){: data-lid="w17bv" }에 의하여 모두 $0$은 아닌 정수 $0\leq c_0,\ldots, c_{n-1}<p$가 존재하여 $(c_0+c_1\theta+\cdots+c_{n-1}\theta^{n-1})/p\in \mathcal{O}_\mathbb{K}$이다. $c_j\neq 0$인 가장 작은 $j$를 택하고, 이 원소에 $\theta^{n-1-j}$를 곱하면 

$$\frac{c_j\theta^{n-1}}{p}+\frac{\theta^n}{p}\bigl(c_{j+1}+c_{j+2}\theta+\cdots+c_{n-1}\theta^{n-2-j}\bigr)\in \mathcal{O}_\mathbb{K}$$

을 얻는다. 그런데 $a_i$들이 모두 $p$의 배수이므로 $\theta^n/p=-(a_{n-1}\theta^{n-1}+\cdots+a_0)/p$는 $\mathbb{Z}[\theta]$의 원소이고, 따라서 $c_j\theta^{n-1}/p\in \mathcal{O}_\mathbb{K}$이다. 이 원소의 norm은 

$$N_{\mathbb{K}/\mathbb{Q}}\left(\frac{c_j\theta^{n-1}}{p}\right)=\frac{c_j^nN_{\mathbb{K}/\mathbb{Q}}(\theta)^{n-1}}{p^n}=\pm\frac{c_j^na_0^{n-1}}{p^n}$$

인데, $c_j$는 $p$의 배수가 아니고 $a_0^{n-1}$은 $p$로 정확히 $n-1$번 나누어지므로 이는 정수가 아니다. 이는 [§수체와 정수환, ⁋명제 2](/ko/math/algebraic_number_theory/number_fields#prop2){: data-lid="0ssia" }에 모순이다. 
:::

이 명제의 조건을 만족하는 $f$를 $p$에 대한 *Eisenstein polynomial*이라 부른다. 

::: 예시 10
$\mathbb{K}=\mathbb{Q}(\theta)$, $\theta=\sqrt[3]{2}$라 하자. $f=\x^3-2$는 $2$에 대한 Eisenstein polynomial이고 $\Delta(f)=-27\cdot 4=-108=-2^2\cdot 3^3$이므로, [명제 7](#prop7){: data-lid="a30ej" }에 의하여 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나눌 수 있는 prime은 $2$와 $3$뿐이다. [명제 9](#prop9){: data-lid="hda13" }에 의하여 $2$는 이 index를 나누지 않는다. 한편 $\theta+1$의 minimal polynomial은 

$$(\x-1)^3-2=\x^3-3\x^2+3\x-3$$

이고 이는 $3$에 대한 Eisenstein polynomial이므로 $3$은 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta+1]]=[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\theta]]$를 나누지 않는다. 따라서 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt[3]{2}]$이고 $\Delta_\mathbb{K}=-108$이다. 
:::

두 number field의 integral basis로부터 이들의 compositum의 integral basis를 얻을 수 있는 경우도 있다. 

::: 명제 11
어떤 field 안에 들어있는 두 number field $\mathbb{K},\mathbb{K}'$의 degree를 각각 $n,n'$이라 하고, 이들의 compositum $\mathbb{L}=\mathbb{K}(\mathbb{K}')$가 $[\mathbb{L}:\mathbb{Q}]=nn'$을 만족한다 하자. 만일 $\Delta_\mathbb{K}$와 $\Delta_{\mathbb{K}'}$가 서로소라면, $\mathbb{K}$의 integral basis $(\alpha_i)$와 $\mathbb{K}'$의 integral basis $(\beta_j)$에 대하여 $(\alpha_i\beta_j)$는 $\mathbb{L}$의 integral basis이고 $\Delta_\mathbb{L}=\Delta_\mathbb{K}^{n'}\Delta_{\mathbb{K}'}^{n}$이다. 
:::
::: 증명
곱셈으로 정의된 $\mathbb{Q}$-algebra homomorphism $\mathbb{K}\otimes_\mathbb{Q}\mathbb{K}'\rightarrow \mathbb{L}$의 image는 $\mathbb{K}$와 $\mathbb{K}'$를 포함하는 $\mathbb{L}$의 subring이고 $\mathbb{Q}$ 위에서 유한차원인 integral domain이므로 field이며, 따라서 $\mathbb{L}$ 전체이다. 양변의 차원이 모두 $nn'$이므로 이는 isomorphism이고, 특히 $(\alpha_i\beta_j)$는 $\mathbb{L}$의 $\mathbb{Q}$-basis이다. 

임의의 $x\in \mathcal{O}_\mathbb{L}$을 $x=\sum_{i,j}c_{ij}\alpha_i\beta_j$ ($c_{ij}\in \mathbb{Q}$)로 쓰고 $y_j=\sum_i c_{ij}\alpha_i\in \mathbb{K}$라 하자. $\mathbb{K}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$를 $\tau_1,\ldots, \tau_{n'}$이라 하면, $\mathbb{L}=\mathbb{K}(\mathbb{K}')$이므로 이들을 $\mathbb{K}'$로 제한한 것은 서로 다르고, 따라서 이들은 $\mathbb{K}'$의 $n'$개의 embedding 전체이다. 이제 $T=(\tau_k(\beta_j))_{k,j}$라 하면 [명제 2](#prop2){: data-lid="36w4h" }의 둘째 결과에 의하여 $(\det T)^2=\Delta_{\mathbb{K}'}$이고, 

$$\tau_k(x)=\sum_{j=1}^{n'}\tau_k(\beta_j)y_j,\qquad 1\leq k\leq n'$$

이다. $T$의 adjugate matrix를 이 연립방정식의 양변에 곱하면 $(\det T)y_j$는 $\tau_k(x)$들과 $\tau_k(\beta_j)$들의 정수계수 polynomial로 나타나므로 $\mathbb{Z}$에 대해 integral이고, 따라서 $\Delta_{\mathbb{K}'}y_j=(\det T)^2y_j$ 또한 그러하다. 즉 $\Delta_{\mathbb{K}'}y_j\in \mathcal{O}_\mathbb{K}$이고, $(\alpha_i)$가 $\mathbb{K}$의 integral basis이므로 모든 $i,j$에 대하여 $\Delta_{\mathbb{K}'}c_{ij}\in \mathbb{Z}$이다. $\mathbb{K}$와 $\mathbb{K}'$의 역할을 바꾸면 $\Delta_\mathbb{K}c_{ij}\in \mathbb{Z}$이고, $\Delta_\mathbb{K}$와 $\Delta_{\mathbb{K}'}$가 서로소이므로 $c_{ij}\in \mathbb{Z}$이다. 따라서 $(\alpha_i\beta_j)$는 $\mathbb{L}$의 integral basis이다. 

마지막으로 [\[다중선형대수학\] §노름과 대각합, ⁋명제 3](/ko/math/multilinear_algebra/norms_and_traces#prop3){: data-lid="pl2vs" }에 의하여 $\tr_{\mathbb{L}/\mathbb{Q}}(\alpha_i\beta_j\alpha_k\beta_l)=\tr_{\mathbb{K}/\mathbb{Q}}(\alpha_i\alpha_k)\tr_{\mathbb{K}'/\mathbb{Q}}(\beta_j\beta_l)$이다. 즉 $(\alpha_i\beta_j)$에 대한 trace form의 행렬은 $G=(\tr_{\mathbb{K}/\mathbb{Q}}(\alpha_i\alpha_k))$와 $G'=(\tr_{\mathbb{K}'/\mathbb{Q}}(\beta_j\beta_l))$의 Kronecker product $G\otimes G'=(G\otimes I_{n'})(I_n\otimes G')$이고, 그 행렬식은 $(\det G)^{n'}(\det G')^n$이다. 
:::

## Stickelberger 정리와 부호

지금까지는 discriminant를 이미 알고 있는 원소로부터 계산하였지만, 어떤 정수가 number field의 discriminant가 되기 위해서는 그 자체로 만족해야 하는 조건들이 있다. Degree $n$의 number field $\mathbb{K}$에 대하여, $\mathbb{Q}$의 algebraic closure를 $\mathbb{C}$ 안에서 택하면 $\mathbb{K}$에서 $\mathbb{C}$로의 embedding은 정확히 $n$개이다. 이들 중 image가 $\mathbb{R}$에 포함되는 것을 *real embedding*, 그렇지 않은 것을 *complex embedding*이라 부르자. Complex embedding $\sigma$에 대하여 이를 복소켤레와 합성한 $\overline{\sigma}$는 $\sigma$와 다른 complex embedding이므로, real embedding의 개수를 $r_1$, complex embedding들의 쌍 $\{\sigma,\overline{\sigma}\}$의 개수를 $r_2$라 하면 $n=r_1+2r_2$이다. 

::: 정리 12
Number field $\mathbb{K}$에 대하여 다음이 성립한다. 

1. (Stickelberger) $\Delta_\mathbb{K}\equiv 0\pmod{4}$이거나 $\Delta_\mathbb{K}\equiv 1\pmod{4}$이다. 
2. $\Delta_\mathbb{K}$의 부호는 $(-1)^{r_2}$이다. 
:::
::: 증명
$\mathbb{K}$의 integral basis $\omega_1,\ldots, \omega_n$과 $\mathbb{C}$로의 embedding $\sigma_1,\ldots, \sigma_n$에 대하여 $D=\det(\sigma_i(\omega_j))$라 하면 [명제 2](#prop2){: data-lid="7ri4d" }에 의하여 $\Delta_\mathbb{K}=D^2$이다. 

1. $D$를 permutation들에 대한 합으로 전개하여 even permutation에 해당하는 항들의 합을 $D_+$, odd permutation에 해당하는 항들의 합의 부호를 바꾼 것을 $D_-$라 하자. 즉 

    $$D_+=\sum_{\pi\text{ even}}\prod_{i=1}^n\sigma_i(\omega_{\pi(i)}),\qquad D_-=\sum_{\pi\text{ odd}}\prod_{i=1}^n\sigma_i(\omega_{\pi(i)})$$

    이고 $D=D_+-D_-$이다. 이제 $\sigma_i(\mathbb{K})$들을 모두 포함하는 $\mathbb{Q}$의 finite Galois extension $\mathbb{M}\subseteq \mathbb{C}$를 택하자. ([\[체론\] §갈루아 확장, ⁋명제 11](/ko/math/field_theory/galois_extension#prop11){: data-lid="tlcuz" }) 임의의 $\rho\in\Gal(\mathbb{M}/\mathbb{Q})$에 대하여 $\rho\circ\sigma_1,\ldots,\rho\circ\sigma_n$은 $\sigma_1,\ldots, \sigma_n$의 순서를 바꾼 것이므로, $\rho$는 이 permutation이 even이면 $D_+$와 $D_-$를 각각 고정하고, odd이면 이들을 서로 바꾼다. 따라서 $D_++D_-$와 $D_+D_-$는 $\Gal(\mathbb{M}/\mathbb{Q})$에 의해 고정되어 유리수이고, algebraic integer들의 합과 곱으로 나타나므로 정수이다. 이제 원하는 결과는 다음의 식

    $$\Delta_\mathbb{K}=(D_+-D_-)^2=(D_++D_-)^2-4D_+D_-\equiv(D_++D_-)^2\pmod{4}$$

    으로부터 얻어진다. 
2. 행렬 $(\sigma_i(\omega_j))$에 복소켤레를 취하면 $r_2$개의 쌍 $\{\sigma,\overline{\sigma}\}$에 해당하는 행들이 서로 바뀌므로 $\overline{D}=(-1)^{r_2}D$이다. 즉 $r_2$가 짝수라면 $D$는 실수이고, $r_2$가 홀수라면 $D$는 순허수이다. $D\neq 0$이므로 $\Delta_\mathbb{K}=D^2$의 부호는 $(-1)^{r_2}$이다. 
:::

첫째 결과는 [명제 7](#prop7){: data-lid="1qxlw" }과 함께 integral basis를 판정하는 데에도 사용할 수 있다. 만일 algebraic integer $\alpha_1,\ldots, \alpha_n$의 discriminant가 $4m$이고, $m$이 제곱인수를 갖지 않으며 $m\not\equiv 1\pmod{4}$라 하자. 그럼 $[\mathcal{O}_\mathbb{K}:M]$은 $1$ 또는 $2$인데, 만일 $2$라면 $\Delta_\mathbb{K}=m$은 [정리 12](#thm12){: data-lid="tp1tp" }에 모순이므로 $\alpha_1,\ldots, \alpha_n$은 integral basis이다. 

::: 예시 13
$f=\x^3-\x+2$는 $\pm 1,\pm 2$를 해로 갖지 않으므로 $\mathbb{Q}[\x]$에서 irreducible이고, 

$$\Delta(f)=-4\cdot(-1)^3-27\cdot 2^2=-104=4\cdot(-26)$$

이다. $-26$은 제곱인수를 갖지 않고 $-26\equiv 2\pmod{4}$이므로, $f$의 해 $\theta$에 대하여 $\mathbb{Q}(\theta)$의 ring of integers는 $\mathbb{Z}[\theta]$이고 그 discriminant는 $-104$이다. 

반면 $\mathbb{Q}(\sqrt{5})$에서 $1,\sqrt{5}$의 discriminant는 $20=4\cdot 5$이고 $5\equiv 1\pmod{4}$이므로 위의 논증을 적용할 수 없다. 실제로 $(1+\sqrt{5})/2$는 algebraic integer이므로 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\sqrt{5}]]=2$이고, $\Delta_{\mathbb{Q}(\sqrt{5})}=5$이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
