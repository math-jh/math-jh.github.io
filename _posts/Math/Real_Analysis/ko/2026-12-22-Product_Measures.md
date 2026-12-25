---
title: "곱측도와 Fubini 정리"
description: "두 measure space의 곱에서 product measure를 구성하고, 적분의 순서를 바꿀 수 있는 조건인 Fubini 정리와 Tonelli 정리를 증명한다. 각각의 가정이 빠질 때의 반례와, Lebesgue measure의 곱과 completion의 관계를 다룬다."
excerpt: "Product measure의 구성, Fubini–Tonelli 정리와 그 반례, completion에서의 Fubini 정리"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/product_measures
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 15

published: false

---

두 변수의 함수 $f(x,y)$의 두 반복적분

$$\int_X\left(\int_Yf(x,y)\dd{\nu(y)}\right)\dd{\mu(x)},\qquad\int_Y\left(\int_Xf(x,y)\dd{\mu(x)}\right)\dd{\nu(y)}\tag{1}$$

을 생각하자. [§적분과 수렴정리, ⁋따름정리 6](/ko/math/real_analysis/lebesgue_integration#cor6){: data-lid="appgz" }은 $\mu,\nu$가 $\mathbb{N}$ 위의 counting measure이고 $f\geq 0$일 때 두 값이 같다는 것이다. 일반적인 measure에 대해서는 먼저 안쪽의 적분이 정의되어야 하고, 그 결과가 바깥쪽 변수에 대한 measurable function이어야 한다. 이 글에서는 $X\times Y$ 위에 적당한 $\sigma$-algebra와 measure를 정의하여 이 문제를 해결하고, (1)의 두 값이 $X\times Y$에서의 하나의 적분과 같아지는 조건을 찾는다.

## Measurable rectangle과 monotone class

::: 정의 1
Measurable space $(X,\mathcal{M})$, $(Y,\mathcal{N})$에 대하여, $A\in\mathcal{M}$과 $B\in\mathcal{N}$의 곱 $A\times B\subseteq X\times Y$를 *measurable rectangle*이라 부른다. Measurable rectangle들이 생성하는 $X\times Y$ 위의 $\sigma$-algebra를 $\mathcal{M}\otimes\mathcal{N}$으로 적고, $\mathcal{M}$과 $\mathcal{N}$의 *product $\sigma$-algebra*라 부른다.
:::

$E\subseteq X\times Y$와 $x\in X$, $y\in Y$에 대하여

$$E_x=\{y\in Y\mid(x,y)\in E\},\qquad E^y=\{x\in X\mid(x,y)\in E\}$$

를 각각 $E$의 $x$-section, $y$-section이라 부른다. $X\times Y$에서 정의된 함수 $f$에 대해서는 $f(x,\cdot):Y\rightarrow\mathbb{C}$와 $f(\cdot,y):X\rightarrow\mathbb{C}$가 이에 대응한다. 가령 $\chi_E(x,\cdot)=\chi_{E_x}$이다.

::: 명제 2
$E\in\mathcal{M}\otimes\mathcal{N}$이면 모든 $x\in X$와 $y\in Y$에 대하여 $E_x\in\mathcal{N}$이고 $E^y\in\mathcal{M}$이다. 또 $f$가 $\mathcal{M}\otimes\mathcal{N}$에 대한 measurable function이면 모든 $x$와 $y$에 대하여 $f(x,\cdot)$과 $f(\cdot,y)$는 각각 $\mathcal{N}$과 $\mathcal{M}$에 대한 measurable function이다.
:::
::: 증명
$x$를 고정하고, $E_x\in\mathcal{N}$인 $E\subseteq X\times Y$들의 모임을 $\Omega$라 하자. $(A\times B)_x$는 $x\in A$이면 $B$이고 그렇지 않으면 $\emptyset$이므로 $\Omega$는 모든 measurable rectangle을 포함한다. 여집합과 countable union을 취하는 것은 $x$-section을 취하는 것과 교환되므로 $\Omega$는 $\sigma$-algebra이고, 따라서 $\mathcal{M}\otimes\mathcal{N}\subseteq\Omega$이다. $f(x,\cdot)^{-1}(V)=(f^{-1}(V))_x$이므로 $f$에 대한 주장도 얻는다. $y$에 대해서도 같다.
:::

각각의 $x$에 대하여 $\nu(E_x)$가 정의되었으므로, 다음으로 $x\mapsto\nu(E_x)$가 measurable function임을 보여야 한다. 이를 만족하는 $E$들의 모임이 $\sigma$-algebra임을 직접 보이기는 어렵다. $E_x$와 $F_x$의 measure만으로는 $E_x\cap F_x$의 measure가 정해지지 않기 때문이다. 반면 증가하는 열의 합집합과 감소하는 열의 교집합은 수렴정리로 다룰 수 있으므로, 이 두 연산만으로 $\mathcal{M}\otimes\mathcal{N}$을 얻을 수 있음을 보이자.

집합 $Z$의 subset들의 모임 $\mathcal{C}$가 *monotone class*라는 것은, $\mathcal{C}$의 원소들의 증가하는 열 $E_1\subseteq E_2\subseteq\cdots$에 대하여 $\bigcup E_i\in\mathcal{C}$이고, 감소하는 열 $E_1\supseteq E_2\supseteq\cdots$에 대하여 $\bigcap E_i\in\mathcal{C}$인 것이다. 임의의 모임을 포함하는 가장 작은 monotone class는 그 모임을 포함하는 모든 monotone class의 교집합으로 주어진다. 서로소인 유한개의 measurable rectangle의 합집합을 *elementary set*이라 부르자.

::: 정리 3 (Monotone class theorem)
$\mathcal{M}\otimes\mathcal{N}$은 모든 elementary set을 포함하는 가장 작은 monotone class이다.
:::
::: 증명
Elementary set들의 모임을 $\mathcal{E}$, 이를 포함하는 가장 작은 monotone class를 $\mathcal{C}$라 하자. $\sigma$-algebra는 monotone class이므로 $\mathcal{C}\subseteq\mathcal{M}\otimes\mathcal{N}$이다. $\mathcal{C}$는 모든 measurable rectangle을 포함하므로, $\mathcal{C}$가 $\sigma$-algebra임을 보이면 $\mathcal{M}\otimes\mathcal{N}\subseteq\mathcal{C}$를 얻는다.

먼저 $P,Q\in\mathcal{E}$이면 $P\cap Q$, $P\setminus Q$, $P\cup Q$도 $\mathcal{E}$에 속한다. Measurable rectangle에 대해서는

$$\begin{aligned}
(A_1\times B_1)\cap(A_2\times B_2)&=(A_1\cap A_2)\times(B_1\cap B_2),\\
(A_1\times B_1)\setminus(A_2\times B_2)&=[(A_1\setminus A_2)\times B_1]\cup[(A_1\cap A_2)\times(B_1\setminus B_2)]
\end{aligned}$$

이고 둘째 식의 우변은 서로소인 합집합이다. 첫째 식으로부터 두 elementary set의 교집합이 elementary set임을 얻고, 둘째 식으로부터 $P$에서 $Q$를 이루는 rectangle을 하나씩 제외하여 $P\setminus Q\in\mathcal{E}$를 얻는다. 또 $P\cup Q=(P\setminus Q)\cup Q$는 서로소인 합집합이다.

$P\subseteq X\times Y$에 대하여, $P\setminus Q$, $Q\setminus P$, $P\cup Q$가 모두 $\mathcal{C}$에 속하는 $Q\subseteq X\times Y$들의 모임을 $\Omega(P)$라 하자. 정의에 의해 $Q\in\Omega(P)$인 것과 $P\in\Omega(Q)$인 것은 동치이고, $\mathcal{C}$가 monotone class이므로 $\Omega(P)$도 monotone class이다.

$P\in\mathcal{E}$이면 앞의 결과에 의해 $\mathcal{E}\subseteq\Omega(P)$이므로 $\mathcal{C}\subseteq\Omega(P)$이다. 따라서 $Q\in\mathcal{C}$이면 모든 $P\in\mathcal{E}$에 대하여 $P\in\Omega(Q)$, 즉 $\mathcal{E}\subseteq\Omega(Q)$이고, 다시 $\mathcal{C}\subseteq\Omega(Q)$이다. 그러므로 $P,Q\in\mathcal{C}$이면 $P\setminus Q$와 $P\cup Q$도 $\mathcal{C}$에 속한다.

$X\times Y\in\mathcal{E}\subseteq\mathcal{C}$이므로 $\mathcal{C}$는 여집합에 대해 닫혀 있다. $E_1,E_2,\ldots\in\mathcal{C}$이면 $E_1\cup\cdots\cup E_n\in\mathcal{C}$이고 이들은 증가하므로 $\bigcup E_i\in\mathcal{C}$이다. 따라서 $\mathcal{C}$는 $\sigma$-algebra이다.
:::

## Product measure

감소하는 열에 대한 수렴정리는 measure가 유한할 때에만 쓸 수 있으므로, 지금부터 $\mu$와 $\nu$가 $\sigma$-finite measure라 가정한다.

::: 정리 4
$\sigma$-finite measure space $(X,\mathcal{M},\mu)$, $(Y,\mathcal{N},\nu)$와 $E\in\mathcal{M}\otimes\mathcal{N}$에 대하여, $x\mapsto\nu(E_x)$와 $y\mapsto\mu(E^y)$는 각각 $\mathcal{M}$과 $\mathcal{N}$에 대한 measurable function이고

$$\int_X\nu(E_x)\dd{\mu(x)}=\int_Y\mu(E^y)\dd{\nu(y)}$$

이다.
:::
::: 증명
$X$와 $Y$를 서로소인 집합들의 합집합 $X=\bigcup X_i$, $Y=\bigcup Y_j$로 쓰고, $X_i\in\mathcal{M}$, $Y_j\in\mathcal{N}$, $\mu(X_i)<\infty$, $\nu(Y_j)<\infty$라 하자. $i,j$를 고정하고, $E\cap(X_i\times Y_j)$에 대하여 정리의 결론이 성립하는 $E\in\mathcal{M}\otimes\mathcal{N}$들의 모임을 $\mathcal{C}$라 하자.

$E=A\times B$이면 $E\cap(X_i\times Y_j)=(A\cap X_i)\times(B\cap Y_j)$이다. 이 집합의 $x$-section의 measure는 $\nu(B\cap Y_j)\chi_{A\cap X_i}(x)$이고 $y$-section의 measure는 $\mu(A\cap X_i)\chi_{B\cap Y_j}(y)$이므로, 두 적분은 모두 $\mu(A\cap X_i)\nu(B\cap Y_j)$이다. 따라서 $\mathcal{C}$는 모든 measurable rectangle을 포함하고, 유한합을 취하면 모든 elementary set을 포함한다.

$E_1\subseteq E_2\subseteq\cdots$가 $\mathcal{C}$의 원소이고 $E=\bigcup E_n$이면, $(E_n\cap(X_i\times Y_j))_x$의 measure는 $n$에 대해 증가하며 $(E\cap(X_i\times Y_j))_x$의 measure로 수렴한다. $y$-section에 대해서도 그러하므로 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="1kgc6" }에 의해 $E\in\mathcal{C}$이다. $E_1\supseteq E_2\supseteq\cdots$이고 $E=\bigcap E_n$일 때에는, $x$-section의 measure가 모두 $\nu(Y_j)\chi_{X_i}(x)$ 이하이고 이 함수의 적분은 $\mu(X_i)\nu(Y_j)<\infty$이므로 [§가측함수, ⁋명제 13](/ko/math/real_analysis/measurable_functions#prop13){: data-lid="zee7h" }과 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="kb5ju" }에 의해 $E\in\mathcal{C}$이다. 즉 $\mathcal{C}$는 monotone class이고, [정리 3](#thm3){: data-lid="v4tk6" }에 의해 $\mathcal{C}=\mathcal{M}\otimes\mathcal{N}$이다.

이제 임의의 $E\in\mathcal{M}\otimes\mathcal{N}$에 대하여 $\nu(E_x)=\sum_{i,j}\nu((E\cap(X_i\times Y_j))_x)$이고 $\mu(E^y)$도 마찬가지이므로, [§적분과 수렴정리, ⁋정리 5](/ko/math/real_analysis/lebesgue_integration#thm5){: data-lid="fwfkc" }에 의해 원하는 결과를 얻는다.
:::

::: 정의 5
$\sigma$-finite measure space $(X,\mathcal{M},\mu)$, $(Y,\mathcal{N},\nu)$와 $E\in\mathcal{M}\otimes\mathcal{N}$에 대하여

$$(\mu\times\nu)(E)=\int_X\nu(E_x)\dd{\mu(x)}=\int_Y\mu(E^y)\dd{\nu(y)}$$

로 정의하고, $\mu\times\nu$를 $\mu$와 $\nu$의 *product measure*라 부른다.
:::

서로소인 $E_1,E_2,\ldots$의 $x$-section들도 서로소이므로, [§적분과 수렴정리, ⁋정리 5](/ko/math/real_analysis/lebesgue_integration#thm5){: data-lid="hrue1" }에 의해 $\mu\times\nu$는 measure이다. 또

$$(\mu\times\nu)(A\times B)=\mu(A)\nu(B)\qquad(A\in\mathcal{M}, B\in\mathcal{N})\tag{2}$$

이고, $X\times Y$는 countable개의 $X_i\times Y_j$의 합집합이므로 $\mu\times\nu$는 $\sigma$-finite measure이다.

(2)를 만족하는 $\mathcal{M}\otimes\mathcal{N}$ 위의 measure는 $\mu\times\nu$뿐이다. $\lambda$가 (2)를 만족하면, $\lambda(E\cap(X_i\times Y_j))=(\mu\times\nu)(E\cap(X_i\times Y_j))$인 $E$들의 모임은 모든 elementary set을 포함하고, $X_i\times Y_j$의 measure가 유한하므로 monotone class이다. 따라서 [정리 3](#thm3){: data-lid="a4anh" }에 의해 이 모임은 $\mathcal{M}\otimes\mathcal{N}$이고, $i,j$에 대한 합을 취하면 $\lambda=\mu\times\nu$이다.

## Fubini 정리

[정의 5](#def5){: data-lid="jc402" }는 $f=\chi_E$일 때 (1)의 두 반복적분이 모두 $\int_{X\times Y}f\dd{(\mu\times\nu)}$와 같다는 것이다. 이를 일반적인 함수로 확장하면 다음을 얻는다.

::: 정리 6 (Fubini–Tonelli)
$\sigma$-finite measure space $(X,\mathcal{M},\mu)$, $(Y,\mathcal{N},\nu)$와 $\mathcal{M}\otimes\mathcal{N}$에 대한 measurable function $f$에 대하여 다음이 성립한다.

1. $f$가 $[0,\infty]$에 값을 가지면, $x\mapsto\int_Yf(x,y)\dd{\nu(y)}$와 $y\mapsto\int_Xf(x,y)\dd{\mu(x)}$는 measurable function이고

    $$\int_X\left(\int_Yf(x,y)\dd{\nu(y)}\right)\dd{\mu(x)}=\int_{X\times Y}f\dd{(\mu\times\nu)}=\int_Y\left(\int_Xf(x,y)\dd{\mu(x)}\right)\dd{\nu(y)}\tag{3}$$

    이다.
2. $f$가 복소함수이고 $\lvert f\rvert$의 두 반복적분 중 하나가 유한하면 $f\in L^1(\mu\times\nu)$이다.
3. $f\in L^1(\mu\times\nu)$이면 a.e. $x$에 대하여 $f(x,\cdot)\in L^1(\nu)$이고 a.e. $y$에 대하여 $f(\cdot,y)\in L^1(\mu)$이다. (3)의 안쪽 적분은 각각 a.e. 정의된 $L^1(\mu)$와 $L^1(\nu)$의 원소이고, (3)이 성립한다.
:::
::: 증명
1. [명제 2](#prop2){: data-lid="0ctn8" }에 의해 안쪽의 적분들이 정의된다. $f=\chi_E$이면 결론은 [정리 4](#thm4){: data-lid="vytx2" }와 [정의 5](#def5){: data-lid="ppuxu" }이고, 따라서 음이 아닌 simple measurable function에 대해서도 성립한다. 일반적인 $f$에 대해서는 [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="6k721" }에 의해 $0\leq s_1\leq s_2\leq\cdots$이고 $s_n\rightarrow f$인 simple measurable function들을 택한다. [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="xwo8w" }를 안쪽의 적분에 적용하면 $\int_Ys_n(x,y)\dd{\nu(y)}$는 증가하며 $\int_Yf(x,y)\dd{\nu(y)}$로 수렴한다. 따라서 이는 $x$에 대한 measurable function이고, 다시 같은 정리를 바깥쪽의 적분과 $X\times Y$에서의 적분에 적용하면 (3)의 첫째 등식을 얻는다. 둘째 등식도 같다.
2. $\lvert f\rvert$에 첫째 결과를 적용하면 $\int_{X\times Y}\lvert f\rvert\dd{(\mu\times\nu)}<\infty$이다.
3. $f$가 real-valued라 하여도 된다. $f=f^+-f^-$라 하고 $\varphi_\pm(x)=\int_Yf^\pm(x,y)\dd{\nu(y)}$라 하자. 첫째 결과에 의해 $\int_X\varphi_\pm\dd{\mu}\leq\int_{X\times Y}\lvert f\rvert\dd{(\mu\times\nu)}<\infty$이므로 a.e. $\varphi_+$와 $\varphi_-$가 모두 유한하고, 이러한 $x$에 대하여 $f(x,\cdot)\in L^1(\nu)$이고 그 적분은 $\varphi_+(x)-\varphi_-(x)$이다. 첫째 결과를 $f^+$와 $f^-$에 적용한 두 식을 빼면 (3)의 첫째 등식을 얻는다. $y$에 대해서도 같다.
:::

첫째 결과를 Tonelli의 정리, 셋째 결과를 Fubini의 정리라 부르기도 한다. 실제로는 둘을 함께 사용하는 경우가 많다. 즉 복소함수 $f$에 대하여 $\int_X\int_Y\lvert f\rvert\dd{\nu}\dd{\mu}<\infty$임을 먼저 확인하면, $f$의 적분의 순서를 바꿀 수 있다. $\mu$가 $\sigma$-finite일 때 [§적분과 수렴정리, ⁋따름정리 17](/ko/math/real_analysis/lebesgue_integration#cor17){: data-lid="zvj84" }은 $Y=\mathbb{N}$이고 $\nu$가 counting measure인 경우이다.

::: 예시 7 (적분가능성)
$X=Y=\mathbb{N}$이고 $\mu,\nu$가 counting measure라 하자. $f(n,n)=1$, $f(n,n+1)=-1$이고 나머지 값은 $0$인 함수 $f$에 대하여

$$\sum_{m=1}^\infty\sum_{n=1}^\infty f(m,n)=0,\qquad\sum_{n=1}^\infty\sum_{m=1}^\infty f(m,n)=1$$

이다. 고정된 $m$에 대한 합은 언제나 $1-1=0$이지만, 고정된 $n$에 대한 합은 $n=1$일 때 $1$이고 $n\geq 2$일 때 $0$이기 때문이다. $\lvert f\rvert$의 합은 $\infty$이므로 [정리 6](#thm6){: data-lid="0xowj" }의 셋째 결과는 적용되지 않는다.

{% diagram Math/Real_Analysis/Product_Measures-1.svg width="33.29em" alt="f(m, n)의 값과 가로줄과 세로줄의 합" %}

$(0,1)\times(0,1)$에서도 같은 현상이 일어난다. $\frac{\partial}{\partial y}\frac{y}{x^2+y^2}=\frac{x^2-y^2}{(x^2+y^2)^2}$이므로

$$\int_0^1\left(\int_0^1\frac{x^2-y^2}{(x^2+y^2)^2}\dd{y}\right)\dd{x}=\int_0^1\frac{1}{1+x^2}\dd{x}=\frac{\pi}{4}$$

이고, $x$와 $y$를 바꾸면 피적분함수의 부호가 바뀌므로 다른 순서의 반복적분은 $-\pi/4$이다. 따라서 [정리 6](#thm6){: data-lid="db0kq" }에 의해 이 함수의 절댓값의 적분은 $\infty$이다.
:::

::: 예시 8 (Counting measure)
$X=Y=[0,1]$이라 하고, $\mu$는 $\mathcal{B}([0,1])$ 위의 Lebesgue measure, $\nu$는 $\mathcal{B}([0,1])$ 위의 counting measure라 하자. $[0,1]$은 uncountable이므로 $\nu$는 $\sigma$-finite measure가 아니다. 집합 $D=\{(x,x)\mid x\in[0,1]\}$은

$$D=\bigcap_{n=1}^\infty\bigcup_{j=1}^n\left(\left[\frac{j-1}{n},\frac{j}{n}\right]\times\left[\frac{j-1}{n},\frac{j}{n}\right]\right)$$

이므로 $\mathcal{B}([0,1])\otimes\mathcal{B}([0,1])$에 속한다. 그러나 모든 $x$에 대하여 $\nu(D_x)=\nu(\{x\})=1$이고 모든 $y$에 대하여 $\mu(D^y)=\mu(\{y\})=0$이므로

$$\int_X\nu(D_x)\dd{\mu(x)}=1,\qquad\int_Y\mu(D^y)\dd{\nu(y)}=0$$

이다. $\chi_D$는 음이 아닌 measurable function이므로, 결론이 성립하지 않는 이유는 $\nu$가 $\sigma$-finite measure가 아니라는 것뿐이다.
:::

$f$가 $\mathcal{M}\otimes\mathcal{N}$에 대한 measurable function이라는 가정도 필요하다. 두 반복적분이 모두 정의되고 $f$가 bounded이며 $\mu(X)=\nu(Y)=1$인 경우에도 그러하다.

::: 예시 9 (Measurability)
연속체가설, 즉 $\mathbb{R}$의 임의의 uncountable subset과 $\mathbb{R}$ 사이에 전단사함수가 존재한다는 것을 가정하자. 그럼 $[0,1]$ 위의 well-ordering $\prec$ 중에서 모든 $y\in[0,1]$에 대하여 $\{x\mid x\prec y\}$가 countable set인 것이 존재한다. 이를 보이기 위해 [\[집합론\] §선택공리, ⁋정리 1](/ko/math/set_theory/axiom_of_choice#thm1){: data-lid="u37gr" }에 의해 $[0,1]$ 위의 임의의 well-ordering $\prec'$을 택하자. 모든 $\{x\mid x\prec'y\}$가 countable set이면 이를 그대로 쓰면 된다. 그렇지 않으면 $S=\{x\mid x\prec'y_0\}$이 uncountable인 가장 작은 $y_0$이 존재한다. $S$는 $\mathbb{R}$의 uncountable subset이므로 연속체가설에 의해 $S$와 $[0,1]$ 사이에 전단사함수가 존재하고, $y_0$의 최소성에 의해 $S$의 각 원소보다 작은 원소는 countable개이다. 따라서 이 전단사함수로 $S$의 순서를 $[0,1]$로 옮기면 된다.

이제 $E=\{(x,y)\in[0,1]\times[0,1]\mid x\prec y\}$라 하자. 각각의 $y$에 대하여 $E^y$는 countable set이고, 각각의 $x$에 대하여 $E_x=\{y\mid x\prec y\}$는 countable set $\{y\mid y\prec x\}\cup\{x\}$의 여집합이다. 즉 모든 section은 Borel set이고

$$\int_0^1\left(\int_0^1\chi_E(x,y)\dd{y}\right)\dd{x}=1,\qquad\int_0^1\left(\int_0^1\chi_E(x,y)\dd{x}\right)\dd{y}=0$$

이다. 따라서 [정리 6](#thm6){: data-lid="294m4" }에 의해 $E\notin\mathcal{B}([0,1])\otimes\mathcal{B}([0,1])$이다. 이 예시는 [명제 2](#prop2){: data-lid="b522n" }의 역이 성립하지 않는다는 것도 보여준다.
:::

## Completion과 Lebesgue measure

$\mathbb{R}^k\times\mathbb{R}^l=\mathbb{R}^{k+l}$에서는 두 가지의 measure를 생각할 수 있다. 하나는 [§Lebesgue 측도, ⁋정리 3](/ko/math/real_analysis/lebesgue_measure#thm3){: data-lid="li836" }의 $m_{k+l}$이고, 다른 하나는 product measure $m_k\times m_l$이다. Borel set 위에서는 둘이 같다.

::: 명제 10
$\mathcal{B}(\mathbb{R}^k)\otimes\mathcal{B}(\mathbb{R}^l)=\mathcal{B}(\mathbb{R}^{k+l})$이고, 이 위에서 $m_k\times m_l=m_{k+l}$이다. 또

$$\mathcal{B}(\mathbb{R}^{k+l})\subsetneq\mathcal{L}(\mathbb{R}^k)\otimes\mathcal{L}(\mathbb{R}^l)\subsetneq\mathcal{L}(\mathbb{R}^{k+l})$$

이고, $\mathcal{L}(\mathbb{R}^{k+l})$과 $m_{k+l}$은 $\mathcal{L}(\mathbb{R}^k)\otimes\mathcal{L}(\mathbb{R}^l)$과 $m_k\times m_l$의 completion이다.
:::
::: 증명
$\mathbb{R}^{k+l}$의 dyadic cube는 $\mathbb{R}^k$와 $\mathbb{R}^l$의 dyadic cube의 곱이므로 $\mathcal{B}(\mathbb{R}^k)\otimes\mathcal{B}(\mathbb{R}^l)$에 속하고, [§Lebesgue 측도, ⁋보조정리 1](/ko/math/real_analysis/lebesgue_measure#lem1){: data-lid="1rcex" }에 의해 모든 열린집합이 그러하다. 따라서 $\mathcal{B}(\mathbb{R}^{k+l})\subseteq\mathcal{B}(\mathbb{R}^k)\otimes\mathcal{B}(\mathbb{R}^l)$이다. 거꾸로 두 projection $\pr_1:\mathbb{R}^{k+l}\rightarrow\mathbb{R}^k$, $\pr_2:\mathbb{R}^{k+l}\rightarrow\mathbb{R}^l$은 연속이므로, Borel set $A,B$에 대하여 $A\times B=\pr_1^{-1}(A)\cap\pr_2^{-1}(B)$는 Borel set이다. (2)에 의해 $m_k\times m_l$은 dyadic cube에서 $m_{k+l}$과 같은 값을 갖고 bounded set에서 유한하므로, [§Lebesgue 측도, ⁋보조정리 2](/ko/math/real_analysis/lebesgue_measure#lem2){: data-lid="d3wlj" }에 의해 $\mathcal{B}(\mathbb{R}^{k+l})$ 위에서 둘은 같다.

$A\in\mathcal{L}(\mathbb{R}^k)$이면 $F\subseteq A\subseteq G$이고 $m_k(G\setminus F)=0$인 Borel set $F,G$가 존재한다. $F\times\mathbb{R}^l\subseteq A\times\mathbb{R}^l\subseteq G\times\mathbb{R}^l$이고

$$m_{k+l}((G\setminus F)\times\mathbb{R}^l)=m_k(G\setminus F)m_l(\mathbb{R}^l)=0$$

이므로 $A\times\mathbb{R}^l\in\mathcal{L}(\mathbb{R}^{k+l})$이다. 같은 이유로 $B\in\mathcal{L}(\mathbb{R}^l)$이면 $\mathbb{R}^k\times B\in\mathcal{L}(\mathbb{R}^{k+l})$이고, 이 둘의 교집합인 $A\times B$도 그러하므로 $\mathcal{L}(\mathbb{R}^k)\otimes\mathcal{L}(\mathbb{R}^l)\subseteq\mathcal{L}(\mathbb{R}^{k+l})$이다. $A$와 $B$를 각각에 포함되고 measure가 같은 Borel set으로 바꾸어도 $A\times B$의 measure는 변하지 않으므로, $m_{k+l}$을 $\mathcal{L}(\mathbb{R}^k)\otimes\mathcal{L}(\mathbb{R}^l)$로 제한한 것은 (2)를 만족하고, 따라서 이는 $m_k\times m_l$이다. $\mathcal{L}(\mathbb{R}^{k+l})$의 원소는 $m_{k+l}(G\setminus F)=0$인 두 Borel set $F\subseteq G$ 사이에 있으므로 $\mathcal{L}(\mathbb{R}^k)\otimes\mathcal{L}(\mathbb{R}^l)$의 completion에 속하고, $m_{k+l}$이 complete measure이므로 그 역도 성립한다.

이제 등호가 성립하지 않음을 보이자. [§절대연속함수, ⁋예시 13](/ko/math/real_analysis/absolutely_continuous_functions#ex13){: data-lid="ihi9e" }에서 Borel set이 아닌 $B\in\mathcal{L}(\mathbb{R})$을 얻었다. $k\geq 2$이면 $B\times\mathbb{R}^{k-1}\in\mathcal{L}(\mathbb{R}^k)$이고 그 $y$-section이 $B$이므로, [명제 2](#prop2){: data-lid="yexkp" }에 의해 이는 Borel set이 아니다. 즉 모든 $k$에 대하여 Borel set이 아닌 $A\in\mathcal{L}(\mathbb{R}^k)$가 존재한다. 같은 이유로 $A\times\mathbb{R}^l$은 가운데의 모임에 속하지만 Borel set이 아니다. 또 [§Lebesgue 측도, ⁋정리 10](/ko/math/real_analysis/lebesgue_measure#thm10){: data-lid="x6swa" }에 의해 $A\notin\mathcal{L}(\mathbb{R}^k)$인 $A\subseteq\mathbb{R}^k$가 존재하고, 이때 $A\times\{0\}$은 $m_{k+l}(\mathbb{R}^k\times\{0\})=0$인 집합의 subset이므로 $\mathcal{L}(\mathbb{R}^{k+l})$에 속하지만, $y=0$에서의 section이 $A$이므로 가운데의 모임에 속하지 않는다.
:::

마지막 논증에 의하면 $m_k$와 $m_l$이 complete measure이더라도 $m_k\times m_l$은 complete measure가 아니다. 따라서 $\mathbb{R}^{k+l}$의 Lebesgue measurable function에는 [정리 6](#thm6){: data-lid="ytfif" }을 바로 적용할 수 없고, $A\times\{0\}$의 특성함수처럼 어떤 section은 measurable function이 아닐 수도 있다. 그러나 이러한 section은 무시할 수 있다.

::: 정리 11
$(X,\mathcal{M},\mu)$, $(Y,\mathcal{N},\nu)$가 $\sigma$-finite인 complete measure space이고, $f$가 $\mathcal{M}\otimes\mathcal{N}$의 $\mu\times\nu$에 대한 completion에 대한 measurable function이라 하자. 그럼 a.e. $x$에 대하여 $f(x,\cdot)$은 $\mathcal{N}$에 대한 measurable function이고, a.e. $y$에 대하여 $f(\cdot,y)$는 $\mathcal{M}$에 대한 measurable function이다. 이로부터 a.e. 정의되는 안쪽의 적분에 대하여 [정리 6](#thm6){: data-lid="3t6ya" }의 세 결과가 모두 성립한다.
:::
::: 증명
[§가측함수, ⁋명제 16](/ko/math/real_analysis/measurable_functions#prop16){: data-lid="syb7g" }에 의해 $\mathcal{M}\otimes\mathcal{N}$에 대한 measurable function $g$와 $(\mu\times\nu)(N)=0$인 $N\in\mathcal{M}\otimes\mathcal{N}$이 존재하여 $N$ 밖에서 $f=g$이다. $\int_X\nu(N_x)\dd{\mu(x)}=0$이므로 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="fsfzu" }에 의해 a.e. $x$에 대하여 $\nu(N_x)=0$이다. 이러한 $x$에 대하여 $f(x,\cdot)$은 $N_x$ 밖에서 measurable function $g(x,\cdot)$과 같고 $\nu$는 complete measure이므로, $f(x,\cdot)$은 measurable function이고 그 적분은 $g(x,\cdot)$의 적분과 같다. 따라서 $x\mapsto\int_Yf(x,y)\dd{\nu(y)}$는 a.e. 정의되고 $x\mapsto\int_Yg(x,y)\dd{\nu(y)}$와 a.e. 같으며, $\mu$가 complete measure이므로 정의되지 않는 점에서의 값을 어떻게 정하더라도 measurable function이다. $y$에 대해서도 같으므로, $g$에 대한 [정리 6](#thm6){: data-lid="m9d7t" }의 결과가 $f$에 대해서도 성립한다.
:::

[명제 10](#prop10){: data-lid="72njs" }에 의해 $\mathbb{R}^{k+l}$의 Lebesgue measurable function은 모두 [정리 11](#thm11){: data-lid="9b796" }의 가정을 만족한다. 이로부터 [예시 9](#ex9){: data-lid="6olox" }의 $E$는 Lebesgue measurable set도 아님을 알 수 있다. 만일 $E\in\mathcal{L}(\mathbb{R}^2)$이라면 두 반복적분이 같아야 하기 때문이다.

## 적분의 계산

음이 아닌 함수에 대한 [정리 6](#thm6){: data-lid="4niv9" }은 measurable function이라는 것 외의 조건 없이 적용되므로, 하나의 적분을 이중적분으로 바꾸어 순서를 교환하는 계산에 자주 쓰인다. 첫째 예는 함수의 적분을 그 함수가 $t$보다 큰 집합의 measure로 나타내는 것이다.

::: 명제 12
$\sigma$-finite measure space $(X,\mathcal{M},\mu)$와 measurable function $f:X\rightarrow[0,\infty]$, $0<p<\infty$에 대하여

$$\int_Xf^p\dd{\mu}=\int_0^\infty pt^{p-1}\mu(\{x\in X\mid f(x)>t\})\dd{t}$$

이다.
:::
::: 증명
$E=\{(x,t)\in X\times[0,\infty)\mid f(x)>t\}$라 하자. $f(x)>t$인 것은 $f(x)>r>t$인 유리수 $r$이 존재하는 것과 동치이므로

$$E=\bigcup_{r\in\mathbb{Q}, r>0}\{x\mid f(x)>r\}\times[0,r)\in\mathcal{M}\otimes\mathcal{B}([0,\infty))$$

이다. $\int_0^{f(x)}pt^{p-1}\dd{t}=f(x)^p$이므로 [정리 6](#thm6){: data-lid="f8o8m" }에 의해

$$\int_Xf^p\dd{\mu}=\int_X\left(\int_0^\infty pt^{p-1}\chi_E(x,t)\dd{t}\right)\dd{\mu(x)}=\int_0^\infty pt^{p-1}\left(\int_X\chi_E(x,t)\dd{\mu(x)}\right)\dd{t}$$

이고, 우변의 안쪽 적분은 $\mu(\{x\mid f(x)>t\})$이다.

{% diagram Math/Real_Analysis/Product_Measures-2.svg width="29.72em" alt="f의 그래프 아래의 집합 E와 그 세로 방향, 가로 방향의 section" %}
:::

::: 예시 13 (Gamma function과 beta function)
$p,q>0$에 대하여

$$B(p,q)=\int_0^1v^{p-1}(1-v)^{q-1}\dd{v}$$

라 하자. [\[미적분학\] §이상적분, ⁋예시 7](/ko/math/calculus/improper_integrals#ex7){: data-lid="lbds6" }의 $\Gamma$에 대하여, [정리 6](#thm6){: data-lid="taaqt" }에 의해

$$\Gamma(p)\Gamma(q)=\int_{(0,\infty)\times(0,\infty)}x^{p-1}y^{q-1}e^{-x-y}\dd{m_2(x,y)}$$

이다. $V=(0,\infty)\times(0,1)$에서 $T(u,v)=(uv,u(1-v))$라 하면 $T$는 $V$에서 $(0,\infty)\times(0,\infty)$로의 전단사인 $C^1$ 사상이고, $T(u,v)=(x,y)$이면 $u=x+y$이다. 또

$$\lvert\det J_T(u,v)\rvert=\left\lvert\det\begin{pmatrix}v&u\\1-v&-u\end{pmatrix}\right\rvert=u$$

이다. 따라서 [§절대연속함수, ⁋정리 12](/ko/math/real_analysis/absolutely_continuous_functions#thm12){: data-lid="3p6b3" }와 [정리 6](#thm6){: data-lid="ndb94" }에 의해

$$\Gamma(p)\Gamma(q)=\int_0^\infty\int_0^1(uv)^{p-1}(u(1-v))^{q-1}e^{-u}u\dd{v}\dd{u}=\Gamma(p+q)B(p,q)$$

이다. $p=q=1/2$이면 $v=\sin^2\theta$로 치환하여 $B(1/2,1/2)=\int_0^{\pi/2}2\dd{\theta}=\pi$이고 $\Gamma(1)=1$이므로 $\Gamma(1/2)=\sqrt{\pi}$이다. $x=s^2$으로 치환하면 $\Gamma(1/2)=2\int_0^\infty e^{-s^2}\dd{s}$이므로, 이로부터 $\int_{-\infty}^\infty e^{-s^2}\dd{s}=\sqrt{\pi}$를 다시 얻는다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
