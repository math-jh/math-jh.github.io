---
title: "절대연속함수"
description: "증가함수가 거의 모든 점에서 미분가능함을 보이고, absolutely continuous function이 도함수의 Lebesgue integral로 복원되는 함수와 정확히 같음을 증명한다. Cantor function을 반례로 살펴보고, 유클리드 공간에서의 변수변환 정리를 측도의 미분으로부터 얻는다."
excerpt: "증가함수의 미분가능성, Cantor function, 미적분의 기본정리의 Lebesgue 판, 변수변환 정리"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/absolutely_continuous_functions
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 14

published: false

---

$h\in L^1([a,b])$이고 $f(x)=\int_a^xh(t)\dd{t}$이면 [§측도의 미분, ⁋따름정리 8](/ko/math/real_analysis/differentiation_of_measures#cor8){: data-lid="x6vx7" }에 의해 a.e. $f'=h$이다. 즉 적분한 뒤 미분하면 원래의 함수를 얻는다. 이 글에서는 거꾸로, 함수 $f:[a,b]\rightarrow\mathbb{C}$를 미분한 뒤 적분하여

$$f(x)-f(a)=\int_a^xf'(t)\dd{t}\qquad(a\leq x\leq b)\tag{1}$$

를 얻을 수 있는 조건을 찾는다. [\[해석학\] §미적분의 기본정리, ⁋정리 5](/ko/math/analysis/fundamental_theorem_of_calculus#thm5){: data-lid="r7oj3" }는 $f$가 $[a,b]$에서 연속이고 $(a,b)$의 모든 점에서 미분가능하며 $f'$이 Riemann integrable할 때 (1)이 성립함을 말한다. Lebesgue integral에서는 $f'$이 a.e. 존재하고 $L^1$에 속하기만 하면 (1)의 우변이 정의되지만, 이것만으로 등호가 성립하지는 않는다.

## 증가함수의 도함수

증가함수 $f$에 대해서는 (1)의 한쪽 부등식이 언제나 성립한다. 이를 보이기 위해 $f$로부터 measure를 만들고 [§측도의 미분, ⁋정리 10](/ko/math/real_analysis/differentiation_of_measures#thm10){: data-lid="g8yda" }을 적용한다.

::: 정리 1
$f:[a,b]\rightarrow\mathbb{R}$이 증가함수이면 $f$는 a.e. 미분가능하고, $f'$은 음이 아닌 Lebesgue measurable function이며

$$\int_a^bf'(t)\dd{t}\leq f(b)-f(a)$$

이다.
:::
::: 증명
$g(x)=x+f(x)$라 하자. $x<x'$이면 $g(x')-g(x)\geq x'-x$이므로 $g$는 순증가함수이다. $y\in[g(a),g(b)]$에 대하여

$$\varphi(y)=\sup\{x\in[a,b]\mid g(x)\leq y\}$$

로 정의하자. $\varphi$는 증가함수이고 $\varphi(g(x))=x$이다. 또 $y<y'$이고 $\varphi(y)<\varphi(y')$이면, $\varphi(y)<s<t<\varphi(y')$인 $s,t$에 대하여 $g(s)>y$이고 $g(t)\leq y'$이므로 $y'-y\geq g(t)-g(s)\geq t-s$이다. $s\rightarrow\varphi(y)$, $t\rightarrow\varphi(y')$으로 보내면 $\varphi(y')-\varphi(y)\leq y'-y$를 얻으므로 $\varphi$는 연속이다.

{% diagram Math/Real_Analysis/Absolutely_Continuous_Functions-1.svg width="38.38em" alt="불연속점이 있는 순증가함수 g와 그 역할을 뒤집은 연속함수 φ" %}

$\mathbb{R}$의 Borel set $E$에 대하여 $\mu(E)=m(\varphi^{-1}(E))$로 정의하면 $\mu$는 finite positive Borel measure이고 $\mu(\mathbb{R})=g(b)-g(a)$이다. $a\leq\alpha<\beta\leq b$라 하자. $\alpha<\varphi(y)<\beta$이면 $g(\alpha)\leq y\leq g(\beta)$이고, $g(\alpha)\leq y\leq g(\beta)$이면 $\alpha\leq\varphi(y)\leq\beta$이므로

$$\mu((\alpha,\beta))\leq g(\beta)-g(\alpha)\leq\mu([\alpha,\beta])\tag{2}$$

이다.

$\dd{\mu}=w\dd{m}+\dd{\mu_s}$를 $\mu$의 $m$에 대한 Lebesgue decomposition이라 하자. $\mu$는 positive measure이므로 $w\geq 0$으로 택할 수 있고 $\mu_s$도 positive measure이다. $h_i>0$이고 $h_i\rightarrow 0$이면 $(x,x+h_i)$와 $[x,x+h_i]$는 모두 $x$로 shrink nicely하고, 왼쪽의 구간 $(x-h_i,x)$와 $[x-h_i,x]$도 그러하다. 따라서 (2)와 [§측도의 미분, ⁋정리 10](/ko/math/real_analysis/differentiation_of_measures#thm10){: data-lid="csivy" }에 의해 a.e. $x\in(a,b)$에서 $g$는 미분가능하고 $g'(x)=w(x)$이다. 즉 a.e. $f'=w-1$이다. $f$는 증가함수이므로 $f'\geq 0$이고

$$\int_a^bf'(t)\dd{t}=\int_{[a,b]}w\dd{m}-(b-a)\leq\mu(\mathbb{R})-(b-a)=f(b)-f(a)$$

이다.
:::

$\mu$는 $[a,b]$에 concentrated되어 있으므로 마지막 부등식의 양변의 차이는 $\mu_s([a,b])$이다. 따라서 등호가 성립하는 것은 $\mu\ll m$인 것과 동치이다.

함수 $f:[a,b]\rightarrow\mathbb{C}$의 total variation을 [\[해석학\] §Riemann–Stieltjes 적분, ⁋정의 11](/ko/math/analysis/riemann_stieltjes_integral#def11){: data-lid="ia05d" }과 같은 식

$$V_a^b(f)=\sup\left\{\sum_{i=1}^n\lvert f(x_i)-f(x_{i-1})\rvert\mid a=x_0<x_1<\cdots<x_n=b\right\}$$

으로 정의하고, 이 값이 유한할 때 $f$를 유계변동함수라 부르자. $V(x)=V_a^x(f)$라 하고 $V(a)=0$으로 두면, $[a,x]$의 분할에 점 $y$를 덧붙인 것은 $[a,y]$의 분할이므로

$$\lvert f(y)-f(x)\rvert\leq V(y)-V(x)\qquad(a\leq x\leq y\leq b)\tag{3}$$

이다. 특히 $V$는 증가함수이고, $f$가 real-valued이면 $V-f$도 증가함수이다. ([\[해석학\] §Riemann–Stieltjes 적분, ⁋정리 12](/ko/math/analysis/riemann_stieltjes_integral#thm12){: data-lid="j14q9" })

::: 따름정리 2
$f:[a,b]\rightarrow\mathbb{C}$가 유계변동함수이면 $f$는 a.e. 미분가능하고 $f'\in L^1([a,b])$이며

$$\int_a^b\lvert f'(t)\rvert\dd{t}\leq V_a^b(f)$$

이다.
:::
::: 증명
$f$의 실수부와 허수부도 유계변동함수이고, 이들은 각각 두 증가함수의 차이므로 [정리 1](#thm1){: data-lid="9tpew" }에 의해 a.e. 미분가능하다. $f$와 $V$가 모두 미분가능한 점에서는 (3)에 의해 $\lvert f'\rvert\leq V'$이므로, [정리 1](#thm1){: data-lid="v5ola" }을 $V$에 적용하면 된다.
:::

[정리 1](#thm1){: data-lid="x06ca" }의 부등식은 $f$가 불연속이면 당연히 등식이 아닐 수 있다. 다음 예시에 의하면 $f$가 연속이더라도 그러하다.

::: 예시 3 (Cantor function)
[§Lebesgue 측도, ⁋예시 9](/ko/math/real_analysis/lebesgue_measure#ex9){: data-lid="mojxf" }에서 Cantor set $C=\bigcap C_n$을 정의한 $C_n$은 길이가 $3^{-n}$인 서로소인 닫힌구간 $2^n$개의 합집합이고 $m(C_n)=(2/3)^n$이다. $x\in[0,1]$에 대하여

$$\psi_n(x)=\left(\frac{3}{2}\right)^nm(C_n\cap[0,x])$$

라 하자. $\psi_n$은 $\psi_n(0)=0$, $\psi_n(1)=1$인 연속인 증가함수이고, $[0,1]\setminus C_n$의 각 connected component에서 상수이다. $J$가 $C_n$을 이루는 구간 중 하나이면 $J$의 두 끝점에서의 $\psi_n$의 값의 차는 $(3/2)^n3^{-n}=2^{-n}$이다. 또 $m(C_{n+1}\cap J)=\frac{2}{3}m(J)$이므로 $\psi_{n+1}$의 값의 차도 $2^{-n}$이다. 따라서 $\psi_n$과 $\psi_{n+1}$은 $[0,1]\setminus C_n$과 각각의 $J$의 끝점에서 같고, 모든 점에서 $\lvert\psi_{n+1}-\psi_n\rvert\leq 2^{-n}$이다. 그러므로 $(\psi_n)$은 어떤 함수 $\psi$로 균등수렴하고, $\psi$는 $\psi(0)=0$, $\psi(1)=1$인 연속인 증가함수이다. 이를 *Cantor function*이라 부른다.

{% diagram Math/Real_Analysis/Absolutely_Continuous_Functions-2.svg width="27.60em" alt="Cantor function의 그래프" %}

모든 $j\geq n$에 대하여 $[0,1]\setminus C_n$에서 $\psi_j=\psi_n$이므로, $\psi$는 $[0,1]\setminus C$의 각 connected component에서 상수이다. $[0,1]\setminus C$는 $[0,1]$의 열린집합이고 $m(C)=0$이므로 a.e. $\psi'=0$이다. 따라서

$$\int_0^1\psi'(t)\dd{t}=0<1=\psi(1)-\psi(0)$$

이다. $\psi'$이 $0$이 아니거나 존재하지 않는 점은 모두 $C$에 속하고, $m(C)=0$이므로 이 점들은 적분에 영향을 주지 않는다.
:::

## Absolutely continuous function

(1)이 성립한다면 $\lambda(E)=\int_Ef'\dd{m}$은 $\lambda\ll m$인 complex measure이고, $f$의 증분은 $\lambda$의 구간에서의 값이다. 따라서 [§복소측도와 Radon–Nikodym 정리, ⁋명제 6](/ko/math/real_analysis/complex_measures#prop6){: data-lid="5uczg" }의 $\varepsilon$-$\delta$ 조건을 유한개의 구간의 합집합에 적용하면 $f$에 대한 필요조건을 얻는다.

::: 정의 4
함수 $f:[a,b]\rightarrow\mathbb{C}$가 *absolutely continuous*하다는 것은, 임의의 $\varepsilon>0$에 대하여 $\delta>0$이 존재하여 $[a,b]$에 포함되는 서로소인 열린구간 $(\alpha_1,\beta_1),\ldots,(\alpha_n,\beta_n)$이

$$\sum_{i=1}^n(\beta_i-\alpha_i)<\delta$$

를 만족하면 항상

$$\sum_{i=1}^n\lvert f(\beta_i)-f(\alpha_i)\rvert<\varepsilon$$

인 것이다.
:::

여기에서 $\delta$는 구간의 개수 $n$에 의존하지 않는다. $n=1$인 경우의 조건은 균등연속성이므로 absolutely continuous function은 연속이다. $\lvert f(x)-f(y)\rvert\leq M\lvert x-y\rvert$이면 $\delta=\varepsilon/(M+1)$로 둘 수 있으므로 Lipschitz function은 absolutely continuous하다.

반면 [예시 3](#ex3){: data-lid="y4r2t" }의 $\psi$는 균등연속이지만 absolutely continuous하지 않다. $C_n$을 이루는 구간 $2^n$개의 길이의 합은 $(2/3)^n\rightarrow 0$이지만, 이 구간들에서의 $\psi$의 증분의 합은 모든 $n$에 대하여 $1$이기 때문이다.

::: 명제 5
$f:[a,b]\rightarrow\mathbb{C}$가 absolutely continuous하면 $f$는 유계변동함수이고, $V(x)=V_a^x(f)$도 absolutely continuous하다.
:::
::: 증명
$\varepsilon>0$이라 하고 [정의 4](#def4){: data-lid="4e510" }의 $\delta$를 택하자. $(\alpha_1,\beta_1),\ldots,(\alpha_n,\beta_n)$이 서로소이고 길이의 합이 $\delta$보다 작다고 하자. 각각의 $[\alpha_i,\beta_i]$를 임의로 분할하면 여기에서 얻어지는 열린구간들도 서로소이고 길이의 합은 같으므로, 이 구간들의 양 끝점에서의 $f$의 값의 차의 절댓값의 합은 $\varepsilon$보다 작다. 분할에 대한 supremum을 취하면

$$\sum_{i=1}^nV_{\alpha_i}^{\beta_i}(f)\leq\varepsilon\tag{4}$$

이다.

$\varepsilon=1$로 두고 $[a,b]$를 길이가 $\delta$보다 작은 구간 $N$개로 나누자. 분할에 점을 더하면 합은 감소하지 않으므로, $V_a^b(f)$는 이 $N$개의 구간에서의 total variation의 합 이하이고 (4)에 의해 $V_a^b(f)\leq N$이다. 같은 이유로 $\alpha<\beta$이면 $V(\beta)\leq V(\alpha)+V_\alpha^\beta(f)$이므로, (4)로부터 $\sum(V(\beta_i)-V(\alpha_i))\leq\varepsilon$이다.
:::

이제 (1)이 성립하는 함수는 정확히 absolutely continuous function이다.

::: 정리 6 (Fundamental theorem of calculus)
함수 $f:[a,b]\rightarrow\mathbb{C}$에 대하여 다음은 동치이다.

1. $f$는 absolutely continuous하다.
2. $f$는 a.e. 미분가능하고, $f'\in L^1([a,b])$이며, 모든 $x\in[a,b]$에 대하여 $f(x)-f(a)=\int_a^xf'(t)\dd{t}$이다.
3. $h\in L^1([a,b])$가 존재하여 모든 $x\in[a,b]$에 대하여 $f(x)-f(a)=\int_a^xh(t)\dd{t}$이다.

이때 셋째 조건의 $h$는 a.e. $f'$과 같다.
:::
::: 증명
둘째 조건이 성립하면 셋째 조건은 자명하다. 셋째 조건을 가정하자. $h$를 $[a,b]$ 밖에서 $0$으로 확장하면 [§측도의 미분, ⁋따름정리 8](/ko/math/real_analysis/differentiation_of_measures#cor8){: data-lid="2rmjj" }에 의해 a.e. $f'=h$이고, 이로부터 둘째 조건과 마지막 주장을 얻는다. 또 $\lambda(E)=\int_{E\cap[a,b]}\lvert h\rvert\dd{m}$은 $\lambda\ll m$인 finite measure이므로, [§복소측도와 Radon–Nikodym 정리, ⁋명제 6](/ko/math/real_analysis/complex_measures#prop6){: data-lid="5udtz" }을 서로소인 구간들의 합집합 $E=\bigcup(\alpha_i,\beta_i)$에 적용하면 $\sum\lvert f(\beta_i)-f(\alpha_i)\rvert\leq\lambda(E)$로부터 첫째 조건을 얻는다.

첫째 조건을 가정하고 둘째 조건을 보이자. $f$의 실수부와 허수부도 absolutely continuous하므로 $f$가 real-valued라 하여도 된다. [명제 5](#prop5){: data-lid="r7wip" }에 의해 $V$와 $V-f$는 모두 absolutely continuous한 증가함수이고 $f=V-(V-f)$이므로, $f$가 증가함수라 하여도 된다. 또 $[a,b]$ 대신 $[a,x]$를 생각하면 되므로 $\int_a^bf'(t)\dd{t}=f(b)-f(a)$임을 보이면 충분하다. [정리 1](#thm1){: data-lid="lmvay" }의 증명의 $g$와 $\mu$를 생각하자. 그 증명에서 $f'=w-1$이었으므로, $\mu\ll m$임을 보이면 $\int_{[a,b]}w\dd{m}=\mu([a,b])=g(b)-g(a)$가 되어 원하는 등식을 얻는다.

$g(x)=x+f(x)$도 absolutely continuous하다. $m(E)=0$인 Borel set $E\subseteq(a,b)$와 $\varepsilon>0$에 대하여 $g$에 대한 $\delta$를 택하고, $E\subseteq U\subseteq(a,b)$이고 $m(U)<\delta$인 열린집합 $U$를 택하자. $U$는 countable개의 서로소인 열린구간 $(\alpha_i,\beta_i)$의 합집합이고, 식 (2)에 의해 임의의 $n$에 대하여

$$\sum_{i=1}^n\mu((\alpha_i,\beta_i))\leq\sum_{i=1}^n(g(\beta_i)-g(\alpha_i))<\varepsilon$$

이므로 $\mu(E)\leq\mu(U)\leq\varepsilon$이다. $\varepsilon$은 임의이므로 $\mu(E)=0$이다. 한편 $\varphi(y)=a$이면 모든 $\beta>a$에 대하여 $g(a)\leq y\leq g(\beta)$이므로 $\mu(\{a\})\leq g(\beta)-g(a)$이고, $g$가 연속이므로 $\mu(\{a\})=0$이다. 같은 방법으로 $\mu(\{b\})=0$이고, $\mu(\mathbb{R}\setminus[a,b])=0$이므로 $\mu\ll m$이다.
:::

특히 absolutely continuous function $f$가 a.e. $f'=0$이면 $f$는 상수함수이다. [예시 3](#ex3){: data-lid="8k0sc" }의 $\psi$는 이 결론을 만족하지 않는다.

::: 따름정리 7
$f,g:[a,b]\rightarrow\mathbb{C}$가 absolutely continuous하다 하자.

1. $V_a^b(f)=\int_a^b\lvert f'(t)\rvert\dd{t}$이다.
2. (부분적분) $fg$는 absolutely continuous하고

    $$\int_a^bf'(t)g(t)\dd{t}=f(b)g(b)-f(a)g(a)-\int_a^bf(t)g'(t)\dd{t}$$

    이다.
:::
::: 증명
1. $a=x_0<\cdots<x_n=b$이면 [정리 6](#thm6){: data-lid="4x6pd" }에 의해 $\sum\lvert f(x_i)-f(x_{i-1})\rvert\leq\sum\int_{x_{i-1}}^{x_i}\lvert f'\rvert\dd{m}=\int_a^b\lvert f'\rvert\dd{m}$이므로 $V_a^b(f)$는 우변 이하이다. 반대쪽 부등식은 [따름정리 2](#cor2){: data-lid="rzqcy" }이다.
2. $f,g$는 연속이므로 $\lvert f\rvert,\lvert g\rvert\leq M$인 $M$이 존재하고

    $$\lvert f(\beta)g(\beta)-f(\alpha)g(\alpha)\rvert\leq M\lvert g(\beta)-g(\alpha)\rvert+M\lvert f(\beta)-f(\alpha)\rvert$$

    이므로 $fg$는 absolutely continuous하다. $f$와 $g$가 모두 미분가능한 점에서 $(fg)'=f'g+fg'$이고 $f'g$와 $fg'$은 $L^1([a,b])$에 속하므로, $fg$에 [정리 6](#thm6){: data-lid="v4vh7" }을 적용하면 된다.
:::

[정리 6](#thm6){: data-lid="iyd74" }의 첫째 조건은 $f$가 주어졌을 때 직접 확인해야 하는 조건이다. $f$가 예외 없이 모든 점에서 미분가능하면 $f'\in L^1([a,b])$라는 것만으로 충분하다. 이를 위해 도함수의 크기로 image의 measure를 통제하는 다음의 보조정리를 먼저 증명한다.

::: 보조정리 8
함수 $f:[a,b]\rightarrow\mathbb{R}$과 Lebesgue measurable set $E\subseteq[a,b]$, 상수 $c>0$에 대하여, $f$가 $E$의 모든 점에서 미분가능하고 $E$에서 $\lvert f'\rvert<c$라 하자. 그럼 $f(E)\subseteq G$이고 $m(G)\leq cm(E)$인 Borel set $G$가 존재한다.
:::
::: 증명
$\varepsilon>0$이라 하자. $f(E)\subseteq G$이고 $m(G)\leq c(m(E)+\varepsilon)$인 Borel set $G$를 찾으면, $\varepsilon=1,1/2,1/3,\ldots$에 대한 $G$들의 교집합이 원하는 집합이다. $E\subseteq U$이고 $m(U)<m(E)+\varepsilon$인 $\mathbb{R}$의 열린집합 $U$를 택하자. 자연수 $n$에 대하여

$$E_n=\{x\in E\mid\text{$\lvert f(y)-f(x)\rvert\leq c\lvert y-x\rvert$ for all $y\in[a,b]$ with $\lvert y-x\rvert<1/n$}\}$$

이라 하면 $E_1\subseteq E_2\subseteq\cdots$이고 $\bigcup E_n=E$이다.

[§Lebesgue 측도, ⁋보조정리 1](/ko/math/real_analysis/lebesgue_measure#lem1){: data-lid="6nmod" }에 의해 $U$는 countable개의 서로소인 구간의 합집합이고, 이들을 다시 나누어 각 구간 $I_1,I_2,\ldots$의 길이가 $1/n$보다 작다고 할 수 있다. $x,y\in E_n\cap I_i$이면 $\lvert f(x)-f(y)\rvert\leq cm(I_i)$이므로 $f(E_n\cap I_i)$는 길이가 $cm(I_i)$인 어떤 닫힌구간에 포함된다. 이 닫힌구간들의 합집합을 $G_n$이라 하면 $f(E_n)\subseteq G_n$이고 $m(G_n)\leq cm(U)$이다. 이제

$$G=\bigcup_{N=1}^\infty\bigcap_{n=N}^\infty G_n$$

이라 하자. $f(E_N)\subseteq f(E_n)\subseteq G_n$이 모든 $n\geq N$에 대해 성립하므로 $f(E)\subseteq G$이고, $G$는 증가하는 집합 $\bigcap_{n\geq N}G_n$들의 합집합이므로 $m(G)\leq cm(U)\leq c(m(E)+\varepsilon)$이다.
:::

::: 정리 9
$f:[a,b]\rightarrow\mathbb{C}$가 $[a,b]$의 모든 점에서 미분가능하고 $f'\in L^1([a,b])$이면, $f$는 absolutely continuous하고 모든 $x\in[a,b]$에 대하여 $f(x)-f(a)=\int_a^xf'(t)\dd{t}$이다.
:::
::: 증명
$f$가 real-valued라 하여도 된다. $a\leq\alpha<\beta\leq b$이고 $\eta>0$이라 하자. 자연수 $j$에 대하여 $E_j=\{x\in[\alpha,\beta]\mid(j-1)\eta\leq\lvert f'(x)\rvert<j\eta\}$라 하면 이들은 $[\alpha,\beta]$의 분할이다. [보조정리 8](#lem8){: data-lid="l3bz0" }에 의해 $f([\alpha,\beta])$는 measure가

$$\sum_{j=1}^\infty j\eta m(E_j)\leq\int_\alpha^\beta\lvert f'(t)\rvert\dd{t}+\eta(\beta-\alpha)$$

이하인 Borel set에 포함된다. $f$는 연속이므로 $f([\alpha,\beta])$는 $f(\alpha)$와 $f(\beta)$를 양 끝으로 하는 구간을 포함하고, $\eta$는 임의이므로

$$\lvert f(\beta)-f(\alpha)\rvert\leq\int_\alpha^\beta\lvert f'(t)\rvert\dd{t}$$

이다. $f'\in L^1([a,b])$이므로 [§복소측도와 Radon–Nikodym 정리, ⁋명제 6](/ko/math/real_analysis/complex_measures#prop6){: data-lid="l0a2g" }에 의해 $f$는 absolutely continuous하고, 나머지는 [정리 6](#thm6){: data-lid="f2vmx" }이다.
:::

모든 점에서 미분가능하고 $f'$이 bounded인 함수는 [정리 9](#thm9){: data-lid="cym0f" }의 가정을 만족한다. 이러한 $f'$ 중에는 Riemann integrable하지 않은 것이 있지만, Lebesgue integral에 대해서는 언제나 (1)이 성립한다. [예시 3](#ex3){: data-lid="n38ia" }의 $\psi$에 의해 모든 점에서 미분가능하다는 조건을 a.e. 미분가능하다는 조건으로 바꿀 수는 없고, 다음 예시에 의해 $f'\in L^1([a,b])$라는 조건도 빠질 수 없다.

::: 예시 10
[\[해석학\] §미적분의 기본정리, ⁋예시 6](/ko/math/analysis/fundamental_theorem_of_calculus#ex6){: data-lid="perwz" }의 함수 $f(x)=x^2\sin(1/x^2)$, $f(0)=0$은 $[0,1]$의 모든 점에서 미분가능하다. $x_n=(\pi(n+1/2))^{-1/2}$이라 하면 $f(x_n)=(-1)^n/(\pi(n+1/2))$이므로

$$\sum_{n=1}^N\lvert f(x_n)-f(x_{n+1})\rvert\geq\sum_{n=1}^N\frac{1}{\pi(n+1/2)}$$

이고, 우변은 $N\rightarrow\infty$일 때 발산한다. 즉 $f$는 유계변동함수가 아니고, [명제 5](#prop5){: data-lid="m9l8g" }에 의해 absolutely continuous하지 않다. 따라서 [정리 9](#thm9){: data-lid="9av0v" }에 의해 $f'\notin L^1([0,1])$이다. $0<\varepsilon<1$이면 $f$는 $[\varepsilon,1]$에서 연속미분가능하므로 $\int_\varepsilon^1f'(t)\dd{t}=f(1)-f(\varepsilon)$이고, 이 값은 $\varepsilon\rightarrow 0$일 때 $f(1)-f(0)$으로 수렴한다. 그러나 이 수렴은 $\lvert f'\rvert$의 적분이 무한한 상태에서 양과 음의 부분이 상쇄되어 얻어지는 것이므로 $f'$의 Lebesgue integral을 주지 않는다.
:::

## 변수변환

일변수의 치환적분에 대응하는 $\mathbb{R}^k$에서의 결과는 $f$를 적분하는 영역을 사상 $T$로 옮기는 변수변환이다. $T$가 가역인 선형변환이면 이는 [§Lebesgue 측도, ⁋따름정리 8](/ko/math/real_analysis/lebesgue_measure#cor8){: data-lid="rum91" }이다. 일반적인 $T$에 대해서는 $E\mapsto m(T(E))$를 하나의 measure로 보고 그 derivative를 계산한다. 작은 공 위에서 $T$는 그 미분에 가깝고 선형변환은 measure를 행렬식의 절댓값만큼 늘이므로, 이 derivative는 야코비 행렬식의 절댓값이어야 한다.

열린집합 $V\subseteq\mathbb{R}^k$에서 정의된 $C^1$ 사상 $T:V\rightarrow\mathbb{R}^k$에 대하여, $x\in V$에서의 $T$의 미분과 그 야코비 행렬을 구별하지 않고 $J_T(x)$로 적자. ([\[해석학\] §다변수 미분, ⁋정의 1](/ko/math/analysis/multivariable_differentiation#def1){: data-lid="dzgkl" }) $B(x,r)$은 [§측도의 미분](/ko/math/real_analysis/differentiation_of_measures){: data-lid="05df3" }에서와 같이 열린공이다.

::: 보조정리 11
열린집합 $V\subseteq\mathbb{R}^k$에서 정의된 $C^1$ 사상 $T:V\rightarrow\mathbb{R}^k$에 대하여 다음이 성립한다.

1. $E\subseteq V$이고 $m(E)=0$이면 $m(T(E))=0$이다. 따라서 $E\subseteq V$가 Lebesgue measurable set이면 $T(E)$도 그러하다.
2. 모든 $x\in V$에 대하여

    $$\lim_{r\rightarrow 0}\frac{m(T(B(x,r)))}{m(B(x,r))}=\lvert\det J_T(x)\rvert$$

    이다.
:::
::: 증명
1. $V$의 각 점은 $\cl(Q)\subseteq V$인 dyadic cube $Q$에 포함되고 dyadic cube는 countable개이므로, $E$가 이러한 $Q$ 하나에 포함된다고 하여도 된다. $\cl(Q)$는 compact convex set이고 $J_T$는 연속이므로, [\[해석학\] §다변수 미분, ⁋정리 11](/ko/math/analysis/multivariable_differentiation#thm11){: data-lid="dcth2" }에 의해 모든 $x,y\in\cl(Q)$에 대하여 $\lvert T(x)-T(y)\rvert\leq M\lvert x-y\rvert$인 상수 $M>0$이 존재한다. $\varepsilon>0$에 대하여 $E\subseteq U$이고 $m(U)<\varepsilon$인 열린집합 $U$를 택하고, [§Lebesgue 측도, ⁋보조정리 1](/ko/math/real_analysis/lebesgue_measure#lem1){: data-lid="rt1vg" }에 의해 $U$를 서로소인 dyadic cube $Q_1,Q_2,\ldots$의 합집합으로 쓰자. $Q\cap Q_i$는 공집합이거나 dyadic cube이고, 그 한 변의 길이를 $s_i$라 하면 지름은 $\sqrt{k}s_i$이므로 $T(Q\cap Q_i)$는 한 변의 길이가 $2M\sqrt{k}s_i$인 닫힌 cube에 포함된다. 따라서 $T(E)$는 measure가

    $$\sum_i(2M\sqrt{k})^ks_i^k\leq(2M\sqrt{k})^km(U)<(2M\sqrt{k})^k\varepsilon$$

    이하인 Borel set에 포함된다. $\varepsilon$은 임의이고 $m$은 complete measure이므로 $m(T(E))=0$이다.

    $E\subseteq V$가 Lebesgue measurable set이면 [§Lebesgue 측도, ⁋정리 3](/ko/math/real_analysis/lebesgue_measure#thm3){: data-lid="t9ps1" }에 의해 $E$는 countable개의 compact set과 measure가 $0$인 집합의 합집합이다. $T$는 연속이므로 compact set의 image는 compact이고, 따라서 $T(E)$는 Lebesgue measurable set이다.
2. $m$은 translation invariant이므로 $x=0$이고 $T(0)=0$이라 하여도 된다. $A=J_T(0)$이라 하고 $0<\varepsilon<1$이라 하자.

    먼저 $A$가 가역이라 하고 $S=A^{-1}\circ T$라 하자. [§Lebesgue 측도, ⁋정리 7](/ko/math/real_analysis/lebesgue_measure#thm7){: data-lid="4sfmx" }에 의해 $m(T(B(0,r)))=\lvert\det A\rvert m(S(B(0,r)))$이므로 $m(S(B(0,r)))/m(B(0,r))\rightarrow 1$임을 보이면 된다. $J_S(0)$은 항등변환이므로 $y$가 $0$에 충분히 가까우면 $\lvert S(y)-y\rvert\leq\varepsilon\lvert y\rvert$이고, 따라서 충분히 작은 $r$에 대하여 $S(B(0,r))\subseteq B(0,(1+\varepsilon)r)$이다. 또 [\[해석학\] §역함수 정리와 음함수 정리, ⁋정리 1](/ko/math/analysis/inverse_function_theorem#thm1){: data-lid="8z49u" }에 의해 $S$는 $0$의 근방에서 $C^1$인 역함수 $R$을 갖고 $J_R(0)$도 항등변환이므로, 같은 이유로 충분히 작은 $r$에 대하여 $R(B(0,r/(1+\varepsilon)))\subseteq B(0,r)$이다. $z=S(R(z))$이므로 이는 $B(0,r/(1+\varepsilon))\subseteq S(B(0,r))$임을 뜻한다. 그러므로 충분히 작은 $r$에 대하여

    $$(1+\varepsilon)^{-k}\leq\frac{m(S(B(0,r)))}{m(B(0,r))}\leq(1+\varepsilon)^k$$

    이다.

    $A$가 가역이 아니면 $A$의 image는 $\mathbb{R}^k$의 proper subspace이므로, 이를 $x_k=0$으로 주어지는 부분공간 안으로 옮기는 orthogonal matrix $U$가 존재한다. $\lvert y\rvert<r$이고 $r$이 충분히 작으면 $\lvert UT(y)-UAy\rvert=\lvert T(y)-Ay\rvert\leq\varepsilon r$이므로, $UT(y)$의 처음 $k-1$개의 좌표의 절댓값은 $(\lVert A\rVert+\varepsilon)r$ 이하이고 마지막 좌표의 절댓값은 $\varepsilon r$ 이하이다. $U$는 $m$을 보존하므로

    $$m(T(B(0,r)))=m(UT(B(0,r)))\leq 2^k(\lVert A\rVert+\varepsilon)^{k-1}\varepsilon r^k$$

    이다. $m(B(0,r))$은 $r^k$의 상수배이고 $\varepsilon$은 임의이므로 구하는 극한은 $0=\lvert\det A\rvert$이다.
:::

::: 정리 12 (변수변환)
$V\subseteq\mathbb{R}^k$가 열린집합이고 $T:V\rightarrow\mathbb{R}^k$가 단사인 $C^1$ 사상이라 하자. $f:T(V)\rightarrow[0,\infty]$가 Lebesgue measurable function이면 $x\mapsto f(T(x))\lvert\det J_T(x)\rvert$도 $V$에서 Lebesgue measurable function이고

$$\int_{T(V)}f(y)\dd{y}=\int_Vf(T(x))\lvert\det J_T(x)\rvert\dd{x}$$

이다. $f$가 복소함수일 때에는 $f\in L^1(T(V))$인 것과 $(f\circ T)\lvert\det J_T\rvert\in L^1(V)$인 것이 동치이고, 이때 같은 식이 성립한다.
:::
::: 증명
**1단계.** $Z=\{x\in V\mid\det J_T(x)=0\}$이라 하면 $m(T(Z))=0$이다.

$Z$는 $V$의 닫힌 subset이므로 countable개의 compact set의 합집합이다. 따라서 compact set $K\subseteq Z$에 대하여 $m(T(K))=0$임을 보이면 충분하다. $K\subseteq W\subseteq V$인 bounded open set $W$를 택하고 $\varepsilon>0$이라 하자. [보조정리 11](#lem11){: data-lid="hu6ab" }의 둘째 결과에 의해 각각의 $x\in K$에 대하여 $B(x,r_x)\subseteq W$이고 $m(T(B(x,r_x)))\leq\varepsilon m(B(x,r_x))$인 $r_x>0$이 존재한다. $K$는 유한개의 $B(x,r_x/3)$으로 덮이므로, [§측도의 미분, ⁋보조정리 3](/ko/math/real_analysis/differentiation_of_measures#lem3){: data-lid="p6cre" }에 의해 유한개의 점 $x_1,\ldots,x_n\in K$가 존재하여 $r_i=r_{x_i}$라 할 때 $B(x_i,r_i/3)$들은 서로소이고 $K\subseteq\bigcup B(x_i,r_i)$이다. 따라서

$$m(T(K))\leq\sum_{i=1}^nm(T(B(x_i,r_i)))\leq\varepsilon\sum_{i=1}^nm(B(x_i,r_i))=3^k\varepsilon\sum_{i=1}^nm(B(x_i,r_i/3))\leq 3^k\varepsilon m(W)$$

이고, $\varepsilon$은 임의이므로 $m(T(K))=0$이다.

**2단계.** $V'=V\setminus Z$라 하면, 모든 Borel set $E\subseteq V'$에 대하여

$$m(T(E))=\int_E\lvert\det J_T(x)\rvert\dd{x}\tag{5}$$

이다.

$V'$은 열린집합이고 $T$는 $V'$에서 단사이며 모든 점에서 $J_T$가 가역이므로, [\[해석학\] §역함수 정리와 음함수 정리, ⁋정리 1](/ko/math/analysis/inverse_function_theorem#thm1){: data-lid="pig13" }에 의해 $T(V')$은 열린집합이고 $T^{-1}:T(V')\rightarrow V'$은 $C^1$ 사상이다. $\cl(W)$가 $V'$에 포함되는 compact set인 열린집합 $W$를 택하고, $\mathbb{R}^k$의 Borel set $E$에 대하여 $\mu(E)=m(T(E\cap W))$라 하자. $T$는 $V'$에서 $T(V')$으로의 homeomorphism이므로 $\mu$는 Borel measure이고, $\mu(\mathbb{R}^k)\leq m(T(\cl(W)))<\infty$이다. [보조정리 11](#lem11){: data-lid="wm3zv" }의 첫째 결과에 의해 $\mu\ll m$이므로 [§측도의 미분, ⁋정리 10](/ko/math/real_analysis/differentiation_of_measures#thm10){: data-lid="amiiq" }에 의해 모든 Borel set $E$에 대하여 $\mu(E)=\int_ED\mu\dd{m}$이다. $x\in W$이면 충분히 작은 $r$에 대하여 $B(x,r)\subseteq W$이므로 [보조정리 11](#lem11){: data-lid="28eir" }의 둘째 결과에 의해 $(D\mu)(x)=\lvert\det J_T(x)\rvert$이다. 따라서 $E\subseteq W$이면 (5)가 성립한다. $V'$은 증가하는 이러한 $W$들의 열의 합집합이므로, 양변에 극한을 취하면 모든 Borel set $E\subseteq V'$에 대하여 (5)를 얻는다.

**3단계.** $A\subseteq T(V')$이 Borel set이면 $E=V'\cap T^{-1}(A)$에 (5)를 적용하여

$$\int_{T(V')}\chi_A(y)\dd{y}=\int_{V'}\chi_A(T(x))\lvert\det J_T(x)\rvert\dd{x}$$

를 얻는다. 따라서 $T(V')$에서 정리의 식은 음이 아닌 simple Borel function에 대해 성립하고, [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="4ndoa" }과 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="isc64" }에 의해 $[0,\infty]$에 값을 갖는 모든 Borel function에 대해 성립한다. $f$가 Lebesgue measurable function이면 [§가측함수, ⁋명제 16](/ko/math/real_analysis/measurable_functions#prop16){: data-lid="bb3db" }에 의해 $m(N)=0$인 Borel set $N\subseteq T(V')$ 밖에서 $f$와 같은 Borel function $f_0$이 존재한다. [보조정리 11](#lem11){: data-lid="9y6zy" }의 첫째 결과를 $T^{-1}$에 적용하면 $m(V'\cap T^{-1}(N))=0$이므로 $V'$에서 a.e. $f\circ T=f_0\circ T$이고, 식은 $f$에 대해서도 성립한다. 마지막으로 $T(V)\setminus T(V')=T(Z)$의 measure는 $0$이고 $Z$에서 $f(T(x))\lvert\det J_T(x)\rvert=0$이므로, $V'$과 $T(V')$을 $V$와 $T(V)$로 바꾸어도 양변은 변하지 않는다.

복소함수 $f$에 대한 주장은 $\lvert f\rvert$와 $f$의 실수부와 허수부의 positive part와 negative part에 각각 앞의 결과를 적용한 것이다.
:::

[\[미적분학\] §다중적분, ⁋정리 4](/ko/math/calculus/multiple_integrals#thm4){: data-lid="3lmeq" }에서 진술만 했던 결과는, $\mathbf{T}$가 $D'$을 포함하는 열린집합에서 $C^1$이고 $D'$의 boundary의 measure가 $0$일 때 [정리 12](#thm12){: data-lid="kl242" }로부터 얻어진다. 이때 $D'$의 점 중 $D'$의 interior에 속하지 않는 것들의 image의 measure는 [보조정리 11](#lem11){: data-lid="3exh4" }의 첫째 결과에 의해 $0$이므로, $D'$의 interior에 [정리 12](#thm12){: data-lid="7344i" }를 적용하면 되기 때문이다. 극좌표의 경우를 보면, $V=(0,\infty)\times(-\pi,\pi)$에서 $T(r,\theta)=(r\cos\theta,r\sin\theta)$라 하면 $T$는 단사이고 $\det J_T(r,\theta)=r$이다. $T(V)$는 $\mathbb{R}^2$에서 $\{(x,0)\mid x\leq 0\}$을 제외한 것이고 제외된 집합의 measure는 $0$이므로, 음이 아닌 Lebesgue measurable function $f:\mathbb{R}^2\rightarrow[0,\infty]$에 대하여

$$\int_{\mathbb{R}^2}f\dd{m}=\int_Vf(r\cos\theta,r\sin\theta)r\dd{m(r,\theta)}$$

이다. $T$가 단사라는 가정이 없으면 $T(V)$의 점은 그 preimage의 개수만큼 거듭 더해진다. 가령 위의 $V$를 $(0,\infty)\times(-2\pi,2\pi)$로 바꾸면 우변은 두 배가 되지만 $T(V)$는 $\mathbb{R}^2\setminus\{(0,0)\}$일 뿐이다.

$C^1$이라는 가정도 a.e. 미분가능하다는 것으로 약화할 수 없다. $k=1$일 때에도 그러하다.

::: 예시 13
[예시 3](#ex3){: data-lid="11lqi" }의 $\psi$에 대하여 $g(x)=x+\psi(x)$라 하면 $g:[0,1]\rightarrow[0,2]$는 연속인 순증가함수이고 전사이므로 homeomorphism이다. a.e. $g'=1$이지만

$$m(g([0,1]))=2\neq 1=\int_0^1g'(t)\dd{t}$$

이다. $[0,1]\setminus C$의 각 connected component에서 $\psi$는 상수이므로 $g$는 이 구간을 translation하고, 따라서 $m(g([0,1]\setminus C))=1$이다. 그러므로 $m(g(C))=1$이다. 즉 $g$는 measure가 $0$인 집합 $C$를 measure가 $1$인 집합으로 옮기고, $g$에 대해서는 [보조정리 11](#lem11){: data-lid="tje1l" }의 첫째 결과가 성립하지 않는다.

$m(g(C))>0$이므로 [§Lebesgue 측도, ⁋정리 10](/ko/math/real_analysis/lebesgue_measure#thm10){: data-lid="bqoc2" }에 의해 Lebesgue measurable set이 아닌 $A\subseteq g(C)$가 존재한다. $B=g^{-1}(A)$는 $C$의 subset이므로 Lebesgue measurable set이다. $B$가 Borel set이라면 $g$가 homeomorphism이므로 $A=g(B)$도 Borel set이어야 하고, 이는 $A$의 선택에 모순이다. 따라서 $B$는 Borel set이 아닌 Lebesgue measurable set이다. 또 $\chi_B$는 Lebesgue measurable function이고 $g^{-1}$은 연속이지만, 합성 $\chi_B\circ g^{-1}=\chi_A$는 Lebesgue measurable function이 아니다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[SS]** E.M. Stein and R. Shakarchi, *Real analysis: measure theory, integration, and Hilbert spaces*, Princeton University Press, 2005.
