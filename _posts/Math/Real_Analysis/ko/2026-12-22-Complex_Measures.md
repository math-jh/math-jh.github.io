---
title: "복소측도와 Radon–Nikodym 정리"
description: "Complex measure와 그 total variation을 정의하고 total variation이 finite measure임을 증명한다. 이어서 Lebesgue decomposition과 Radon–Nikodym theorem을 Hilbert space의 정리로부터 증명하고, polar decomposition과 Hahn decomposition을 얻는다."
excerpt: "Complex measure의 total variation, absolute continuity, Lebesgue decomposition과 Radon–Nikodym theorem, Hahn decomposition"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/complex_measures
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 11

published: false

---

[§적분과 수렴정리, ⁋명제 9](/ko/math/real_analysis/lebesgue_integration#prop9){: data-lid="ve2a8" }에 의하면 음이 아닌 measurable function $f$는 $E\mapsto\int_Ef\dd{\mu}$에 의해 새로운 measure를 정한다. $f\in L^1(\mu)$가 복소함수이면 같은 식은 복소수 값을 갖는 set function을 주고, [§적분과 수렴정리, ⁋따름정리 17](/ko/math/real_analysis/lebesgue_integration#cor17){: data-lid="y1yo0" }에 의해 이 함수도 countable additivity를 만족한다. 이 글에서는 이러한 set function을 일반적으로 정의하고, 그중 어떤 것이 주어진 $\mu$에 대한 적분으로 얻어지는지를 결정한다. 글 전체에서 $(X,\mathcal{M})$은 measurable space이고, 집합 $E$의 분할은 $\mathcal{M}$의 서로소인 원소들의 열 $E_1,E_2,\ldots$로서 합집합이 $E$인 것을 뜻한다. $E_i=\emptyset$을 허용하므로 유한한 분할도 이에 포함된다.

## Complex measure와 total variation

::: 정의 1
함수 $\mu:\mathcal{M}\rightarrow\mathbb{C}$가 *complex measure*라는 것은 임의의 $E\in\mathcal{M}$과 $E$의 임의의 분할 $(E_i)$에 대하여

$$\mu(E)=\sum_{i=1}^\infty\mu(E_i)$$

인 것이다. 실수 값만을 갖는 complex measure를 *signed measure*라 부르고, $X$가 위상공간이고 $\mathcal{M}=\mathcal{B}(X)$일 때에는 complex measure를 *complex Borel measure*라 부른다.
:::

이와 구별하기 위해 지금까지의 measure를 positive measure라 부르기로 한다. Positive measure는 $\infty$를 값으로 가질 수 있지만 complex measure는 그렇지 않으므로, positive measure가 complex measure인 것은 finite measure인 것과 동치이다. $E_i=\emptyset$인 분할을 생각하면 $\mu(\emptyset)=0$이다. 또 분할의 순서를 바꾸어도 합집합은 변하지 않으므로 정의의 급수는 항들의 순서를 어떻게 바꾸어도 수렴하고, 따라서 절대수렴한다.

$\lvert\mu(E)\rvert\leq\lambda(E)$가 모든 $E$에 대하여 성립하는 positive measure $\lambda$를 찾는다고 하자. $E$의 분할 $(E_i)$에 대하여 $\lambda(E)=\sum\lambda(E_i)\geq\sum\lvert\mu(E_i)\rvert$이어야 하므로, $\lambda(E)$는

$$\lvert\mu\rvert(E)=\sup\left\{\sum_{i=1}^\infty\lvert\mu(E_i)\rvert\mid\text{$(E_i)$ is a partition of $E$}\right\}\tag{1}$$

이상이다. 이 값으로 정의한 함수 $\lvert\mu\rvert:\mathcal{M}\rightarrow[0,\infty]$를 $\mu$의 *total variation*이라 부른다. $\lvert\mu(E)\rvert\leq\lvert\mu\rvert(E)$이지만 일반적으로 등호는 성립하지 않는다. $\mu$가 positive measure이면 $\lvert\mu\rvert=\mu$이다. 이러한 $\lambda$가 존재한다는 것은 $\lvert\mu\rvert$ 자신이 positive measure라는 다음의 정리로부터 나온다.

::: 정리 2
Complex measure $\mu$의 total variation $\lvert\mu\rvert$는 positive measure이다.
:::
::: 증명
$\lvert\mu\rvert(\emptyset)=0$이다. $(E_i)$를 $E\in\mathcal{M}$의 분할이라 하자. $t_i<\lvert\mu\rvert(E_i)$인 실수 $t_i$들을 임의로 택하면, 각각의 $i$에 대하여 $\sum_j\lvert\mu(A_{ij})\rvert>t_i$인 $E_i$의 분할 $(A_{ij})_j$가 존재한다. 임의의 $n$에 대하여 $i\leq n$인 $A_{ij}$들과 $E_{n+1},E_{n+2},\ldots$를 모으면 $E$의 분할을 얻으므로

$$\sum_{i=1}^nt_i\leq\sum_{i=1}^n\sum_{j=1}^\infty\lvert\mu(A_{ij})\rvert\leq\lvert\mu\rvert(E)$$

이다. $t_i$들에 대해 supremum을 취하고 $n\rightarrow\infty$로 보내면 $\sum_i\lvert\mu\rvert(E_i)\leq\lvert\mu\rvert(E)$를 얻는다.

거꾸로 $(A_j)$를 $E$의 임의의 분할이라 하자. 고정된 $j$에 대하여 $(A_j\cap E_i)_i$는 $A_j$의 분할이고, 고정된 $i$에 대하여 $(A_j\cap E_i)_j$는 $E_i$의 분할이다. 따라서 [§적분과 수렴정리, ⁋따름정리 6](/ko/math/real_analysis/lebesgue_integration#cor6){: data-lid="4rvig" }에 의해

$$\sum_{j=1}^\infty\lvert\mu(A_j)\rvert\leq\sum_{j=1}^\infty\sum_{i=1}^\infty\lvert\mu(A_j\cap E_i)\rvert=\sum_{i=1}^\infty\sum_{j=1}^\infty\lvert\mu(A_j\cap E_i)\rvert\leq\sum_{i=1}^\infty\lvert\mu\rvert(E_i)$$

이고, $(A_j)$에 대해 supremum을 취하면 $\lvert\mu\rvert(E)\leq\sum_i\lvert\mu\rvert(E_i)$이다.
:::

식 (1) 앞의 논의와 함께, $\lvert\mu\rvert$는 모든 $E$에 대하여 $\lvert\mu(E)\rvert\leq\lambda(E)$를 만족하는 가장 작은 positive measure $\lambda$이다. $\mu$가 $\infty$를 값으로 갖지 않는다는 조건은 $\lvert\mu\rvert$에도 그대로 전해진다.

::: 정리 3
$\mu$가 $X$ 위의 complex measure이면 $\lvert\mu\rvert(X)<\infty$이다.
:::
::: 증명
먼저 복소수 $z_1,\ldots,z_n$에 대하여

$$\left\lvert\sum_{i\in S}z_i\right\rvert\geq\frac{1}{4}\sum_{i=1}^n\lvert z_i\rvert\tag{2}$$

인 $S\subseteq\{1,\ldots,n\}$이 존재함을 보이자. $\lvert z_i\rvert$는 $z_i$의 실수부와 허수부 각각의 positive part와 negative part, 모두 네 수의 합 이하이므로, 이 네 수 중 하나를 골라 $i$에 대해 더한 것은 (2)의 우변 이상이다. 그것이 실수부의 positive part라면 $S$를 $z_i$의 실수부가 양수인 $i$들의 집합으로 두자. 그 합은 $\sum_{i\in S}z_i$의 실수부이므로 (2)가 성립하고, 나머지 경우도 같다.

이제 $\lvert\mu\rvert(E)=\infty$인 $E\in\mathcal{M}$은 $\lvert\mu(A)\rvert>1$이고 $\lvert\mu\rvert(B)=\infty$인 서로소인 $A,B\in\mathcal{M}$의 합집합임을 보이자. $\mu(E)$는 복소수이므로, $\sum_{i=1}^n\lvert\mu(E_i)\rvert>4(1+\lvert\mu(E)\rvert)$인 $E$의 분할 $(E_i)$와 $n$이 존재한다. (2)를 $\mu(E_1),\ldots,\mu(E_n)$에 적용하여 얻은 $S$에 대하여 $A=\bigcup_{i\in S}E_i$, $B=E\setminus A$라 하면 $\lvert\mu(A)\rvert>1+\lvert\mu(E)\rvert\geq 1$이고

$$\lvert\mu(B)\rvert=\lvert\mu(E)-\mu(A)\rvert\geq\lvert\mu(A)\rvert-\lvert\mu(E)\rvert>1$$

이다. [정리 2](#thm2){: data-lid="1onlm" }에 의해 $\lvert\mu\rvert(A)$와 $\lvert\mu\rvert(B)$ 중 적어도 하나는 $\infty$이므로, 필요하면 $A$와 $B$를 바꾸면 된다.

$\lvert\mu\rvert(X)=\infty$라 가정하자. 위의 결과를 $X$에 적용하여 $X=A_1\cup B_1$로 나누고, 다시 $B_1$에 적용하여 $B_1=A_2\cup B_2$로 나누는 것을 반복하면 $\lvert\mu(A_i)\rvert>1$인 서로소인 집합 $A_1,A_2,\ldots$를 얻는다. 그럼 급수 $\sum\mu(A_i)$는 $\mu(\bigcup A_i)$로 수렴해야 하지만 그 항들이 $0$으로 수렴하지 않으므로 모순이다.
:::

특히 모든 $E$에 대하여 $\lvert\mu(E)\rvert\leq\lvert\mu\rvert(X)<\infty$이므로 complex measure의 값들은 bounded이다. $\mathcal{M}$ 위의 complex measure $\mu,\lambda$와 $c\in\mathbb{C}$에 대하여 $(\mu+\lambda)(E)=\mu(E)+\lambda(E)$, $(c\mu)(E)=c\mu(E)$로 정의하면 complex measure들은 복소벡터공간을 이루고, 식 (1)로부터 $\lvert\mu+\lambda\rvert\leq\lvert\mu\rvert+\lvert\lambda\rvert$이고 $\lvert c\mu\rvert=\lvert c\rvert\lvert\mu\rvert$이다. 따라서

$$\lVert\mu\rVert=\lvert\mu\rvert(X)$$

는 이 공간의 norm이다.

$\mu$가 signed measure이면

$$\mu^+=\frac{1}{2}(\lvert\mu\rvert+\mu),\qquad\mu^-=\frac{1}{2}(\lvert\mu\rvert-\mu)$$

는 $\lvert\mu(E)\rvert\leq\lvert\mu\rvert(E)$에 의해 finite positive measure이고, $\mu=\mu^+-\mu^-$와 $\lvert\mu\rvert=\mu^++\mu^-$를 만족한다. $\mu^+$와 $\mu^-$를 각각 $\mu$의 *positive variation*과 *negative variation*이라 부르고, $\mu=\mu^+-\mu^-$를 $\mu$의 *Jordan decomposition*이라 부른다. 일반적인 complex measure는 실수부와 허수부가 모두 signed measure이므로 finite positive measure 네 개의 일차결합이다.

## Absolute continuity와 mutual singularity

$f\in L^1(\mu)$에 대하여 $\lambda(E)=\int_Ef\dd{\mu}$이면, $\mu(E)=0$일 때 $\lambda(E)=0$이다. 반면 $\mathbb{R}$ 위의 Dirac measure $\delta_0$은 $m(\{0\})=0$이지만 $\delta_0(\{0\})=1$이므로 Lebesgue measure $m$에 대한 적분으로 쓸 수 없다. 이 두 경우를 다음과 같이 이름 붙인다.

::: 정의 4
$\mu$를 $\mathcal{M}$ 위의 positive measure라 하고, $\lambda,\lambda_1,\lambda_2$를 $\mathcal{M}$ 위의 positive measure 또는 complex measure라 하자.

1. $\mu(E)=0$인 모든 $E\in\mathcal{M}$에 대하여 $\lambda(E)=0$일 때, $\lambda$가 $\mu$에 대하여 *absolutely continuous*하다고 하고 $\lambda\ll\mu$로 적는다.
2. $A\in\mathcal{M}$에 대하여, 모든 $E\in\mathcal{M}$에서 $\lambda(E)=\lambda(A\cap E)$일 때 $\lambda$가 $A$에 *concentrated*되어 있다고 한다.
3. $\lambda_1$과 $\lambda_2$가 각각 서로소인 두 집합 $A_1,A_2\in\mathcal{M}$에 concentrated되어 있을 때, $\lambda_1$과 $\lambda_2$가 *mutually singular*라 하고 $\lambda_1\perp\lambda_2$로 적는다.
:::

$\lambda$가 $A$에 concentrated되어 있는 것은 $E\cap A=\emptyset$인 모든 $E\in\mathcal{M}$에 대하여 $\lambda(E)=0$인 것과 동치이다. 특히 $\lambda\perp\mu$인 것은 $\lambda$가 $\mu(A)=0$인 어떤 $A$에 concentrated되어 있는 것과 동치이다.

::: 명제 5
$\mu$를 $\mathcal{M}$ 위의 positive measure라 하고, $\lambda,\lambda_1,\lambda_2$를 $\mathcal{M}$ 위의 complex measure라 하자.

1. $\lambda$가 $A$에 concentrated되어 있으면 $\lvert\lambda\rvert$도 그러하다. 따라서 $\lambda_1\perp\lambda_2$이면 $\lvert\lambda_1\rvert\perp\lvert\lambda_2\rvert$이다.
2. $\lambda\ll\mu$이면 $\lvert\lambda\rvert\ll\mu$이다.
3. $\lambda_1\perp\mu$이고 $\lambda_2\perp\mu$이면 $\lambda_1+\lambda_2\perp\mu$이고, $\lambda_1\ll\mu$이고 $\lambda_2\ll\mu$이면 $\lambda_1+\lambda_2\ll\mu$이다.
4. $\lambda_1\ll\mu$이고 $\lambda_2\perp\mu$이면 $\lambda_1\perp\lambda_2$이다.
5. $\lambda\ll\mu$이고 $\lambda\perp\mu$이면 $\lambda=0$이다.
:::
::: 증명
1. $E\cap A=\emptyset$이고 $(E_i)$가 $E$의 분할이면 모든 $i$에 대하여 $\lambda(E_i)=0$이므로 $\lvert\lambda\rvert(E)=0$이다.
2. $\mu(E)=0$이고 $(E_i)$가 $E$의 분할이면 $\mu(E_i)=0$이고 따라서 $\lambda(E_i)=0$이므로 $\lvert\lambda\rvert(E)=0$이다.
3. $\lambda_1,\lambda_2$가 각각 $\mu(A_1)=\mu(A_2)=0$인 $A_1,A_2$에 concentrated되어 있으면 $\lambda_1+\lambda_2$는 $A_1\cup A_2$에 concentrated되어 있고 $\mu(A_1\cup A_2)=0$이다. 둘째 주장은 자명하다.
4. $\lambda_2$가 $\mu(A)=0$인 $A$에 concentrated되어 있다 하자. $A$의 모든 measurable subset $E$에 대하여 $\mu(E)=0$이고 따라서 $\lambda_1(E)=0$이므로, $\lambda_1$은 $X\setminus A$에 concentrated되어 있다.
5. 넷째 결과에 의해 $\lambda\perp\lambda$이다. 즉 $\lambda$는 서로소인 두 집합 $A_1,A_2$에 모두 concentrated되어 있으므로 $\lambda(E)=\lambda(E\cap A_1)=\lambda(E\cap A_1\cap A_2)=0$이다.
:::

Absolutely continuous라는 이름은 다음의 동치조건에서 온 것이다.

::: 명제 6
$\mu$가 $\mathcal{M}$ 위의 positive measure이고 $\lambda$가 complex measure일 때, $\lambda\ll\mu$인 것은 임의의 $\varepsilon>0$에 대하여 $\delta>0$이 존재하여 $\mu(E)<\delta$인 모든 $E\in\mathcal{M}$에 대하여 $\lvert\lambda(E)\rvert<\varepsilon$인 것과 동치이다. 이때 $\lvert\lambda\rvert$도 같은 조건을 만족한다.
:::
::: 증명
둘째 조건을 가정하고 $\mu(E)=0$이라 하면 모든 $\varepsilon>0$에 대하여 $\lvert\lambda(E)\rvert<\varepsilon$이므로 $\lambda(E)=0$이다.

거꾸로 $\lambda\ll\mu$라 하자. [명제 5](#prop5){: data-lid="8smgp" }에 의해 $\lvert\lambda\rvert\ll\mu$이고 $\lvert\lambda(E)\rvert\leq\lvert\lambda\rvert(E)$이므로 $\lvert\lambda\rvert$에 대하여 조건을 보이면 충분하다. 조건이 성립하지 않는다면 어떤 $\varepsilon>0$과 $E_1,E_2,\ldots\in\mathcal{M}$이 존재하여 $\mu(E_n)<2^{-n}$이고 $\lvert\lambda\rvert(E_n)\geq\varepsilon$이다. $A_n=\bigcup_{i\geq n}E_i$, $A=\bigcap A_n$이라 하면 $\mu(A)\leq\mu(A_n)\leq 2^{-n+1}$이 모든 $n$에 대하여 성립하므로 $\mu(A)=0$이다. 그런데 [정리 3](#thm3){: data-lid="6a2m7" }에 의해 $\lvert\lambda\rvert(A_1)<\infty$이므로 [§가측함수, ⁋명제 13](/ko/math/real_analysis/measurable_functions#prop13){: data-lid="odykn" }의 넷째 결과에 의해

$$\lvert\lambda\rvert(A)=\lim_{n\rightarrow\infty}\lvert\lambda\rvert(A_n)\geq\varepsilon$$

이고, 이는 $\lvert\lambda\rvert\ll\mu$에 모순이다.
:::

증명에서는 $\lvert\lambda\rvert$가 finite measure라는 사실을 썼다. $\lambda$가 $\infty$를 값으로 갖는 positive measure이면 [명제 6](#prop6){: data-lid="gif1g" }은 성립하지 않는다. 가령 $(0,1)$에서 $\lambda(E)=\int_Ex^{-1}\dd{x}$라 하면 $\lambda\ll m$이지만, 모든 $n$에 대하여 $m((0,1/n))=1/n$이고 $\lambda((0,1/n))=\infty$이다.

## Radon–Nikodym theorem

이제 $\lambda\ll\mu$이면 $\lambda$가 $\mu$에 대한 적분으로 쓰인다는 것을 보인다. $\lambda$와 $\mu$가 finite positive measure일 때 $\varphi=\lambda+\mu$라 하면 $\lambda\leq\varphi$이므로 $f\mapsto\int_Xf\dd{\lambda}$는 Hilbert space $L^2(\varphi)$ 위의 continuous linear functional이다. 여기에 [§Hilbert 공간, ⁋정리 9](/ko/math/real_analysis/hilbert_spaces#thm9){: data-lid="nx5yk" }를 적용하면 $\lambda$의 $\varphi$에 대한 density를 얻고, 이로부터 $\mu$에 대한 density를 계산할 수 있다. $\mu$가 $\sigma$-finite measure일 때에는 먼저 이를 finite measure로 바꾼다.

::: 보조정리 7
$\mu$가 $X$ 위의 $\sigma$-finite positive measure이면, 모든 $x\in X$에서 $0<w(x)\leq 1$인 $w\in L^1(\mu)$가 존재한다.
:::
::: 증명
$X=\bigcup_{n=1}^\infty E_n$이고 $\mu(E_n)<\infty$라 하자.

$$w=\sum_{n=1}^\infty\frac{2^{-n}}{1+\mu(E_n)}\chi_{E_n}$$

이라 하면 모든 점에서 $0<w\leq\sum 2^{-n}=1$이고, [§적분과 수렴정리, ⁋정리 5](/ko/math/real_analysis/lebesgue_integration#thm5){: data-lid="o7bve" }에 의해 $\int_Xw\dd{\mu}=\sum 2^{-n}\mu(E_n)/(1+\mu(E_n))\leq 1$이다.
:::

$\dd{\tilde{\mu}}=w\dd{\mu}$로 정의한 $\tilde{\mu}$는 finite measure이고, $w>0$이므로 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="2cv1l" }에 의해 $\tilde{\mu}(E)=0$인 것과 $\mu(E)=0$인 것은 동치이다.

::: 정리 8 (Lebesgue decomposition)
$\mu$를 $\mathcal{M}$ 위의 $\sigma$-finite positive measure라 하고, $\lambda$를 $\mathcal{M}$ 위의 complex measure라 하자.

1. $\lambda=\lambda_a+\lambda_s$이고 $\lambda_a\ll\mu$, $\lambda_s\perp\mu$인 complex measure $\lambda_a,\lambda_s$가 유일하게 존재한다. $\lambda$가 positive measure이면 $\lambda_a,\lambda_s$도 그러하다.
2. 모든 $E\in\mathcal{M}$에 대하여 $\lambda_a(E)=\int_Eh\dd{\mu}$인 $h\in L^1(\mu)$가 유일하게 존재한다.
:::
::: 증명
**유일성.** $\lambda_a',\lambda_s'$이 첫째 조건을 만족하는 다른 쌍이면 $\lambda_a'-\lambda_a=\lambda_s-\lambda_s'$이다. [명제 5](#prop5){: data-lid="cdtz7" }의 셋째 결과에 의해 좌변은 $\mu$에 대하여 absolutely continuous하고 우변은 $\mu$와 mutually singular이므로, 다섯째 결과에 의해 양변은 $0$이다. $h$의 유일성은 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="po92q" }의 셋째 결과에서 나온다.

**존재.** $\lambda$는 finite positive measure 네 개의 일차결합이고, 이들 각각의 분해를 일차결합하면 [명제 5](#prop5){: data-lid="75b13" }의 셋째 결과에 의해 $\lambda$의 분해를 얻는다. 따라서 $\lambda$가 finite positive measure라 가정하여도 된다. [보조정리 7](#lem7){: data-lid="33bm4" }의 $w$를 택하고

$$\varphi(E)=\lambda(E)+\int_Ew\dd{\mu}\qquad(E\in\mathcal{M})$$

라 하자. $\varphi$는 finite positive measure이고, 임의의 measurable function $f:X\rightarrow[0,\infty]$에 대하여

$$\int_Xf\dd{\varphi}=\int_Xf\dd{\lambda}+\int_Xfw\dd{\mu}\tag{3}$$

이다. $f$가 특성함수이면 이는 정의이고, 따라서 simple function에 대해 성립하며, 일반적인 경우는 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="lmvlv" }에서 나온다. $f\in L^1(\varphi)$인 복소함수에 대해서도 (3)이 성립한다.

$\lambda\leq\varphi$이므로 $f\in L^2(\varphi)$이면 [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="du5v1" }에 의해

$$\left\lvert\int_Xf\dd{\lambda}\right\rvert\leq\int_X\lvert f\rvert\dd{\lambda}\leq\int_X\lvert f\rvert\dd{\varphi}\leq\varphi(X)^{1/2}\left(\int_X\lvert f\rvert^2\dd{\varphi}\right)^{1/2}$$

이다. $\varphi$-a.e. 같은 함수는 $\lambda$-a.e. 같으므로 $f\mapsto\int_Xf\dd{\lambda}$는 $L^2(\varphi)$ 위에 잘 정의된 linear functional이고, 위의 부등식에 의해 연속이다. [§Hilbert 공간, ⁋정리 9](/ko/math/real_analysis/hilbert_spaces#thm9){: data-lid="t4z81" }에 의해 이 functional은 어떤 $y\in L^2(\varphi)$에 대한 내적 $\langle y,f\rangle=\int_X\overline{y}f\dd{\varphi}$와 같으므로, $g=\overline{y}$라 하면

$$\int_Xf\dd{\lambda}=\int_Xfg\dd{\varphi}\qquad(f\in L^2(\varphi))\tag{4}$$

이다. $\varphi(E)>0$인 $E$에 대하여 $f=\chi_E$를 대입하면 $0\leq\lambda(E)\leq\varphi(E)$이므로

$$0\leq\frac{1}{\varphi(E)}\int_Eg\dd{\varphi}=\frac{\lambda(E)}{\varphi(E)}\leq 1$$

이고, [§적분과 수렴정리, ⁋명제 14](/ko/math/real_analysis/lebesgue_integration#prop14){: data-lid="sccdt" }에 의해 $\varphi$-a.e. $g(x)\in[0,1]$이다. $\varphi$의 값이 $0$인 집합 위에서 $g$를 바꾸어도 (4)는 변하지 않으므로 모든 $x$에서 $0\leq g(x)\leq 1$이라 하자. $f$가 음이 아닌 bounded measurable function이면 (4)의 우변에 (3)을 적용하여

$$\int_X(1-g)f\dd{\lambda}=\int_Xfgw\dd{\mu}\tag{5}$$

를 얻는다.

이제

$$A=\{x\mid 0\leq g(x)<1\},\qquad B=\{x\mid g(x)=1\}$$

이라 하고 $\lambda_a(E)=\lambda(A\cap E)$, $\lambda_s(E)=\lambda(B\cap E)$로 정의하자. 두 함수는 모두 positive measure이고 그 합은 $\lambda$이다. (5)에 $f=\chi_B$를 대입하면 좌변은 $0$이고 우변은 $\int_Bw\dd{\mu}$이다. $w>0$이므로 $\mu(B)=0$이고, $\lambda_s$는 $B$에 concentrated되어 있으므로 $\lambda_s\perp\mu$이다.

마지막으로 $E\in\mathcal{M}$에 대하여 $f=(1+g+\cdots+g^n)\chi_E$를 (5)에 대입하면

$$\int_E(1-g^{n+1})\dd{\lambda}=\int_Eg(1+g+\cdots+g^n)w\dd{\mu}$$

이다. $B$에서 $1-g^{n+1}=0$이고, $A$에서 $1-g^{n+1}$은 증가하며 $1$로 수렴하므로 좌변은 $\lambda(A\cap E)=\lambda_a(E)$로 수렴한다. 우변의 피적분함수는 $n$에 대해 증가하므로 어떤 measurable function $h:X\rightarrow[0,\infty]$로 점별수렴하고, [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="pys5z" }에 의해 우변은 $\int_Eh\dd{\mu}$로 수렴한다. 따라서 모든 $E\in\mathcal{M}$에 대하여 $\lambda_a(E)=\int_Eh\dd{\mu}$이다. $E=X$로 두면 $\int_Xh\dd{\mu}=\lambda_a(X)<\infty$이므로 a.e. $h<\infty$이고, $h=\infty$인 점에서 값을 $0$으로 바꾸면 $h\in L^1(\mu)$이다. 이 식으로부터 $\lambda_a\ll\mu$이다.
:::

순서쌍 $(\lambda_a,\lambda_s)$를 $\lambda$의 $\mu$에 대한 *Lebesgue decomposition*이라 부른다. $\lambda\ll\mu$이면 유일성에 의해 $\lambda_a=\lambda$이고 $\lambda_s=0$이므로 다음을 얻는다.

::: 따름정리 9 (Radon–Nikodym theorem)
$\mu$가 $\mathcal{M}$ 위의 $\sigma$-finite positive measure이고 $\lambda$가 $\lambda\ll\mu$인 complex measure이면, 모든 $E\in\mathcal{M}$에 대하여

$$\lambda(E)=\int_Eh\dd{\mu}$$

인 $h\in L^1(\mu)$가 유일하게 존재한다.
:::

이 $h$를 $\lambda$의 $\mu$에 대한 *Radon–Nikodym derivative*라 부르고 $\dd{\lambda}=h\dd{\mu}$ 또는 $h=\dd{\lambda}/\dd{\mu}$로 적는다. $\lambda$가 $\sigma$-finite positive measure인 경우에도 비슷한 결과가 성립한다. $X$를 $\lambda(X_n)<\infty$인 서로소인 집합 $X_1,X_2,\ldots$로 나누고 각각의 $E\mapsto\lambda(E\cap X_n)$에 [정리 8](#thm8){: data-lid="wo9a0" }을 적용하여 더하면, $\lambda=\lambda_a+\lambda_s$이고 $\lambda_a\ll\mu$, $\lambda_s\perp\mu$인 positive measure $\lambda_a,\lambda_s$와 $\lambda_a(E)=\int_Eh\dd{\mu}$인 measurable function $h:X\rightarrow[0,\infty)$를 얻는다. 이때 $h$는 각각의 $X_n$ 위에서 적분가능하지만 $L^1(\mu)$에 속할 필요는 없다.

::: 예시 10
$[0,1]$에서 $T(x)=\max(2x-1,0)$이라 하고, $[0,1]$의 Borel set $E$에 대하여 $\lambda(E)=m(T^{-1}(E))$로 정의하자. $T^{-1}$는 서로소인 합집합을 보존하므로 $\lambda$는 finite positive measure이다. $T^{-1}(\{0\})=[0,1/2]$이고, $E\subseteq(0,1]$이면 $T^{-1}(E)=\{(y+1)/2\mid y\in E\}$이므로

$$\lambda(E)=\frac{1}{2}\delta_0(E)+\frac{1}{2}m(E)$$

이다. 따라서 $\lambda$의 $m$에 대한 Lebesgue decomposition은 $\lambda_a=m/2$, $\lambda_s=\delta_0/2$이고, $h$는 상수함수 $1/2$이다.

$S(x)=x^2$에 대하여 $\lambda'(E)=m(S^{-1}(E))$라 하면 $0\leq a\leq b\leq 1$일 때

$$\lambda'([a,b])=\sqrt{b}-\sqrt{a}=\int_a^b\frac{1}{2\sqrt{x}}\dd{x}$$

이다. $E\mapsto\int_E(2\sqrt{x})^{-1}\dd{x}$와 $\lambda'$은 $[0,1]$에 포함되는 모든 구간에서 같은 값을 가지므로, 이들을 $\mathbb{R}$ 위의 Borel measure로 확장하여 [§Lebesgue 측도, ⁋보조정리 2](/ko/math/real_analysis/lebesgue_measure#lem2){: data-lid="nhc9t" }를 적용하면 둘은 같다. 즉 $\lambda'\ll m$이고, $m$에 대한 Radon–Nikodym derivative $1/(2\sqrt{x})$는 bounded가 아니다.
:::

[정리 8](#thm8){: data-lid="kzd7d" }과 [따름정리 9](#cor9){: data-lid="ggarb" }에서 $\sigma$-finite라는 가정은 빠질 수 없다.

::: 예시 11
$[0,1]$의 Lebesgue measurable set들의 $\sigma$-algebra 위에서 counting measure를 $\nu$라 하자. $[0,1]$은 uncountable이므로 $\nu$는 $\sigma$-finite measure가 아니다.

$\nu(E)=0$인 것은 $E=\emptyset$인 것과 동치이므로 $m\ll\nu$이다. 그런데 $m(E)=\int_Eh\dd{\nu}$인 $h$가 있다면 모든 $x$에 대하여 $h(x)=m(\{x\})=0$이므로 $m=0$이 되어 모순이다. 즉 [따름정리 9](#cor9){: data-lid="kk7e2" }는 $\mu=\nu$에 대하여 성립하지 않는다.

한편 $\nu$ 자신은 $\nu_a\ll m$이고 $\nu_s\perp m$인 두 positive measure의 합 $\nu_a+\nu_s$로 쓸 수 없다. 이렇게 쓸 수 있다면 $\nu_s$가 concentrated되어 있고 $m(A)=0$인 $A$가 존재한다. 모든 $x$에 대하여 $m(\{x\})=0$이므로 $\nu_a(\{x\})=0$이고 $\nu_s(\{x\})=1$이며, 따라서 $x\in A$이다. 즉 $A=[0,1]$이고 이는 $m(A)=0$에 모순이다. 그러므로 $\sigma$-finite가 아닌 positive measure는 $\sigma$-finite인 $\mu=m$에 대해서도 Lebesgue decomposition을 갖지 않을 수 있다.
:::

## Polar decomposition과 Hahn decomposition

$\lambda\ll\lvert\lambda\rvert$이고 $\lvert\lambda\rvert$는 finite measure이므로 [따름정리 9](#cor9){: data-lid="a6cid" }를 이 쌍에 적용할 수 있다. 그 결과는 복소수를 $z=e^{i\theta}\lvert z\rvert$로 쓰는 것에 해당한다.

::: 정리 12 (Polar decomposition)
$\mu$가 $X$ 위의 complex measure이면, 모든 $x\in X$에서 $\lvert h(x)\rvert=1$이고 $\dd{\mu}=h\dd{\lvert\mu\rvert}$인 measurable function $h:X\rightarrow\mathbb{C}$가 존재한다.
:::
::: 증명
$\lvert\mu(E)\rvert\leq\lvert\mu\rvert(E)$이므로 $\mu\ll\lvert\mu\rvert$이고, [따름정리 9](#cor9){: data-lid="sydm4" }에 의해 $\dd{\mu}=h\dd{\lvert\mu\rvert}$인 $h\in L^1(\lvert\mu\rvert)$가 존재한다. $r>0$에 대하여 $A_r=\{x\mid\lvert h(x)\rvert<r\}$라 하자. $(E_j)$가 $A_r$의 분할이면

$$\sum_{j=1}^\infty\lvert\mu(E_j)\rvert=\sum_{j=1}^\infty\left\lvert\int_{E_j}h\dd{\lvert\mu\rvert}\right\rvert\leq\sum_{j=1}^\infty r\lvert\mu\rvert(E_j)=r\lvert\mu\rvert(A_r)$$

이므로 $\lvert\mu\rvert(A_r)\leq r\lvert\mu\rvert(A_r)$이다. $r<1$이면 $\lvert\mu\rvert(A_r)<\infty$로부터 $\lvert\mu\rvert(A_r)=0$이고, 따라서 a.e. $\lvert h\rvert\geq 1$이다. 한편 $\lvert\mu\rvert(E)>0$이면

$$\left\lvert\frac{1}{\lvert\mu\rvert(E)}\int_Eh\dd{\lvert\mu\rvert}\right\rvert=\frac{\lvert\mu(E)\rvert}{\lvert\mu\rvert(E)}\leq 1$$

이므로, [§적분과 수렴정리, ⁋명제 14](/ko/math/real_analysis/lebesgue_integration#prop14){: data-lid="03btu" }를 $S=\{z\mid\lvert z\rvert\leq 1\}$에 적용하면 a.e. $\lvert h\rvert\leq 1$이다. $\lvert h\rvert\neq 1$인 점에서 $h$의 값을 $1$로 바꾸면 된다.
:::

이 $h$는 $\lvert\mu\rvert$-a.e. 같은 것을 제외하고 유일하다. 이를 이용하여 $f\in L^1(\lvert\mu\rvert)$의 complex measure $\mu$에 대한 적분을

$$\int_Xf\dd{\mu}=\int_Xfh\dd{\lvert\mu\rvert}$$

로 정의한다. $\int_X\chi_E\dd{\mu}=\mu(E)$이고

$$\left\lvert\int_Xf\dd{\mu}\right\rvert\leq\int_X\lvert f\rvert\dd{\lvert\mu\rvert}\tag{6}$$

이다. $f$가 bounded measurable function이면 [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="5zqsw" }에 의해 $f$로 균등수렴하는 simple measurable function들이 존재하고, (6)에 의해 $\int_Xf\dd{\mu}$는 이들의 적분의 극한이다. 따라서 $f$가 bounded이면 적분은 $\mu$에 대해서도 linear이다. 즉

$$\int_Xf\dd{(\mu+\lambda)}=\int_Xf\dd{\mu}+\int_Xf\dd{\lambda}$$

이고, 상수배에 대해서도 같다.

::: 명제 13
$\mu$가 $\mathcal{M}$ 위의 positive measure이고 $g\in L^1(\mu)$라 하자. $\lambda(E)=\int_Eg\dd{\mu}$이면 모든 $E\in\mathcal{M}$에 대하여

$$\lvert\lambda\rvert(E)=\int_E\lvert g\rvert\dd{\mu}$$

이고, 모든 bounded measurable function $f$에 대하여 $\int_Xf\dd{\lambda}=\int_Xfg\dd{\mu}$이다.
:::
::: 증명
둘째 식은 $f$가 특성함수일 때 $\lambda$의 정의이므로 simple function에 대해 성립한다. $f$가 bounded이면 $f$로 균등수렴하는 simple measurable function들을 택하여, 좌변에는 식 (6)을, 우변에는 $g\in L^1(\mu)$임을 쓰면 $f$에 대해서도 성립한다.

[정리 12](#thm12){: data-lid="2p7vj" }에 의해 $\lvert h\rvert=1$이고 $\dd{\lambda}=h\dd{\lvert\lambda\rvert}$인 $h$를 택하고, 둘째 식에 $f=\chi_E\overline{h}$를 대입하면

$$\lvert\lambda\rvert(E)=\int_E\overline{h}h\dd{\lvert\lambda\rvert}=\int_X\chi_E\overline{h}\dd{\lambda}=\int_E\overline{h}g\dd{\mu}$$

이다. 따라서 $u=\overline{h}g\in L^1(\mu)$의 적분은 모든 $E$ 위에서 음이 아닌 실수이다. $E=\{x\mid\operatorname{Im}u(x)>0\}$으로 두면 $\int_E\operatorname{Im}u\dd{\mu}=0$이므로 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="teofs" }의 첫째 결과에 의해 $\mu(E)=0$이고, 같은 방법으로 $\operatorname{Im}u<0$인 점들의 집합과 $\operatorname{Re}u<0$인 점들의 집합의 measure도 $0$이다. 즉 $\mu$-a.e. $u\geq 0$이고, $\lvert u\rvert=\lvert g\rvert$이므로 a.e. $u=\lvert g\rvert$이다.
:::

[명제 13](#prop13){: data-lid="002c2" }에 의해 $g\mapsto g\dd{\mu}$는 $L^1(\mu)$에서 $\mathcal{M}$ 위의 complex measure들의 공간으로의 norm을 보존하는 선형사상이다. $\mu$가 $\sigma$-finite measure이면 [따름정리 9](#cor9){: data-lid="4a4a5" }에 의해 그 image는 $\mu$에 대하여 absolutely continuous한 complex measure 전체이다.

Signed measure에 대해서는 polar decomposition의 $h$가 $\pm 1$만을 값으로 가지며, 이로부터 positive variation과 negative variation이 서로 다른 집합에 놓여 있음을 안다.

::: 정리 14 (Hahn decomposition)
$X$ 위의 signed measure $\mu$에 대하여, 서로소인 $A,B\in\mathcal{M}$이 존재하여 $X=A\cup B$이고 모든 $E\in\mathcal{M}$에 대하여

$$\mu^+(E)=\mu(A\cap E),\qquad\mu^-(E)=-\mu(B\cap E)$$

이다. 특히 $\mu^+\perp\mu^-$이다.
:::
::: 증명
[정리 12](#thm12){: data-lid="5p2zv" }에 의해 $\lvert h\rvert=1$이고 $\dd{\mu}=h\dd{\lvert\mu\rvert}$인 $h$를 택하자. $\mu$는 실수 값을 가지므로 모든 $E$에 대하여 $\int_E\operatorname{Im}h\dd{\lvert\mu\rvert}=0$이고, [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="mi62a" }의 셋째 결과에 의해 a.e. $\operatorname{Im}h=0$이다. 따라서 measure가 $0$인 집합 위에서 값을 바꾸어 $h$가 $\pm 1$만을 값으로 갖는다고 하여도 된다. $A=\{x\mid h(x)=1\}$, $B=\{x\mid h(x)=-1\}$이라 하면

$$\mu^+(E)=\frac{1}{2}(\lvert\mu\rvert+\mu)(E)=\int_E\frac{1+h}{2}\dd{\lvert\mu\rvert}=\int_{A\cap E}h\dd{\lvert\mu\rvert}=\mu(A\cap E)$$

이고, $\mu=\mu^+-\mu^-$와 $\mu(E)=\mu(A\cap E)+\mu(B\cap E)$로부터 둘째 식을 얻는다.
:::

즉 $A$의 모든 measurable subset에서 $\mu\geq 0$이고 $B$의 모든 measurable subset에서 $\mu\leq 0$이다. Signed measure를 두 positive measure의 차로 쓰는 방법은 여러 가지이지만, 그중 Jordan decomposition은 다음과 같이 가장 작은 것이다.

::: 따름정리 15
Signed measure $\mu$가 finite positive measure $\lambda_1,\lambda_2$에 대하여 $\mu=\lambda_1-\lambda_2$이면, $\lambda_1\geq\mu^+$이고 $\lambda_2\geq\mu^-$이다.
:::
::: 증명
$\mu\leq\lambda_1$이므로 [정리 14](#thm14){: data-lid="wbjuq" }의 $A$에 대하여 $\mu^+(E)=\mu(A\cap E)\leq\lambda_1(A\cap E)\leq\lambda_1(E)$이다. 따라서 $\lambda_2-\mu^-=\lambda_1-\mu^+\geq 0$이다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
