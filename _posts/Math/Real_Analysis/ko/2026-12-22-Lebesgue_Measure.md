---
title: "Lebesgue 측도"
description: "Riesz representation theorem으로 유클리드 공간 위의 Lebesgue measure를 구성하고, translation invariance와 선형변환에 대한 변환식을 증명한다. Riemann 적분과의 비교, Lebesgue measurable이 아닌 집합, Lusin's theorem도 다룬다."
excerpt: "Lebesgue measure의 구성과 유일성, translation invariance와 행렬식, Lebesgue measurable이 아닌 집합, Lusin's theorem"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/lebesgue_measure
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 4

published: false

---

$\mathbb{R}^k$의 직육면체의 부피는 각 변의 길이의 곱이다. 이 글에서는 이 값을 $\mathbb{R}^k$의 모든 Borel set에 대해 정의된 measure로 확장한다. 직육면체로부터 직접 measure를 만들어 가는 대신, 부피의 개념이 이미 들어 있는 연속함수의 적분을 $C_c(\mathbb{R}^k)$ 위의 positive linear functional로 보고 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="694qs" }를 적용하면 countable additivity와 regularity를 한꺼번에 얻는다.

## Lebesgue measure의 구성

$\mathbb{R}$의 bounded interval $I_1,\ldots,I_k$의 곱 $W=I_1\times\cdots\times I_k$를 $\mathbb{R}^k$의 *box*라 부르기로 하자. 한 점으로 이루어진 구간도 허용하며, $I_i$의 양 끝점이 $\alpha_i\leq\beta_i$일 때

$$\vol(W)=\prod_{i=1}^k(\beta_i-\alpha_i)$$

로 둔다. 특히 음이 아닌 정수 $n$에 대하여, 모든 좌표가 $2^{-n}$의 정수배인 점들의 집합을 $P_n$이라 하고

$$\left\{x\in\mathbb{R}^k\mid a_i\leq x_i<a_i+2^{-n}\text{ for }i=1,\ldots,k\right\}\qquad(a\in P_n)$$

꼴의 box들의 모임을 $\Omega_n$이라 하자. $\Omega_0,\Omega_1,\ldots$의 원소들을 통틀어 *dyadic cube*라 부른다. 정의로부터 다음이 성립한다. 각각의 $n$에 대하여 $\Omega_n$의 원소들은 $\mathbb{R}^k$를 분할한다. $n\geq r$이면 $\Omega_n$의 원소는 $\Omega_r$의 유일한 원소에 포함되며, $\Omega_r$의 각 원소는 $\Omega_n$의 원소 $2^{(n-r)k}$개의 합집합이고 $P_n$의 점을 정확히 $2^{(n-r)k}$개 포함한다. 특히 두 dyadic cube는 서로소이거나 한쪽이 다른 쪽을 포함한다.

::: 보조정리 1
$\mathbb{R}^k$의 임의의 열린집합은 서로소인 countable개의 dyadic cube들의 합집합이다.
:::
::: 증명
$V$를 열린집합이라 하자. $x\in V$에 대하여 $x$를 포함하는 $\Omega_n$의 원소의 지름은 $2^{-n}\sqrt{k}$이므로, $n$이 충분히 크면 이 cube는 $V$에 포함된다. 따라서 $V$는 $V$에 포함되는 dyadic cube들의 합집합이다. $V$에 포함되는 dyadic cube들 중, $V$에 포함되는 더 큰 dyadic cube에 포함되지 않는 것들만을 남기자. 하나의 dyadic cube를 포함하는 dyadic cube는 유한개뿐이므로 남은 것들의 합집합은 여전히 $V$이고, 두 dyadic cube는 서로소이거나 한쪽이 다른 쪽을 포함하므로 남은 것들은 서로소이다. Dyadic cube는 모두 countable개이다.

{% diagram Math/Real_Analysis/Lebesgue_Measure-1.svg width="23.30em" alt="열린집합 V와 V에 포함되는 maximal dyadic cube들" %}
:::

::: 보조정리 2
$\mathbb{R}^k$ 위의 두 Borel measure $\lambda,\lambda'$이 모든 compact set에서 유한한 값을 갖고 모든 dyadic cube에서 같은 값을 가지면 $\lambda=\lambda'$이다.
:::
::: 증명
[보조정리 1](#lem1){: data-lid="qwemy" }과 countable additivity에 의해 $\lambda$와 $\lambda'$은 모든 열린집합에서 같은 값을 갖는다. [§Riesz 표현정리, ⁋따름정리 9](/ko/math/real_analysis/riesz_representation_theorem#cor9){: data-lid="wqny2" }에 의해 두 measure는 모두 regular measure이고, outer regular인 집합의 measure는 열린집합의 measure로 결정되므로 모든 Borel set에서 $\lambda=\lambda'$이다.
:::

::: 정리 3
$\mathcal{B}(\mathbb{R}^k)$를 포함하는 $\sigma$-algebra $\mathcal{L}(\mathbb{R}^k)$와 그 위의 complete measure $m$이 존재하여 다음을 만족한다.

1. 모든 box $W$에 대하여 $m(W)=\vol(W)$이다.
2. 모든 $E\in\mathcal{L}(\mathbb{R}^k)$는 outer regular이고 inner regular이다. 또 $E\in\mathcal{L}(\mathbb{R}^k)$인 것은 $A\subseteq E\subseteq B$이고 $m(B\setminus A)=0$인 $F_\sigma$ set $A$와 $G_\delta$ set $B$가 존재하는 것과 동치이다.
3. 모든 $f\in C_c(\mathbb{R}^k)$에 대하여

    $$\int_{\mathbb{R}^k}f\dd{m}=\lim_{n\rightarrow\infty}2^{-nk}\sum_{x\in P_n}f(x)$$

    이다.

또 첫째 조건을 만족하는 $\mathbb{R}^k$ 위의 Borel measure는 $m$을 $\mathcal{B}(\mathbb{R}^k)$로 제한한 것뿐이다.
:::
::: 증명
$f\in C_c(\mathbb{R}^k)$에 대하여

$$\Lambda_nf=2^{-nk}\sum_{x\in P_n}f(x)\qquad(n=0,1,2,\ldots)$$

라 하자. $\supp f$가 bounded이므로 이는 유한합이다. 먼저 극한 $\Lambda f=\lim\Lambda_nf$가 존재함을 보이자. 실수부와 허수부로 나누면 $f$가 real-valued라 가정하여도 된다. $\supp f\subseteq W=[-R,R)^k$인 자연수 $R$을 택하고 $\varepsilon>0$이라 하자. $f$는 compact set $[-R,R]^k$ 위에서 균등연속이므로 ([\[해석학\] §연속함수의 성질, ⁋정리 6](/ko/math/analysis/continuous_functions#thm6){: data-lid="4slt9" }), $W$에 포함되는 $\Omega_N$의 각 원소 위에서 $f$의 supremum과 infimum의 차가 $\varepsilon$ 이하인 $N$이 존재한다. $g$와 $h$를 $\Omega_N$의 이러한 원소 위에서 각각 $f$의 infimum과 supremum을 값으로 갖고 $W$ 밖에서 $0$인 함수라 하면 $g\leq f\leq h$이다. $g,h$는 $\Omega_N$의 각 원소 위에서 상수이고 $\Omega_N$의 각 원소는 $P_n$의 점을 $2^{(n-N)k}$개 포함하므로, $n\geq N$이면 $\Lambda_ng=\Lambda_Ng$이고 $\Lambda_nh=\Lambda_Nh$이다. 따라서

$$\Lambda_Ng\leq\Lambda_nf\leq\Lambda_Nh,\qquad\Lambda_Nh-\Lambda_Ng\leq\varepsilon(2R)^k$$

가 모든 $n\geq N$에 대해 성립한다. $\varepsilon$이 임의이므로 $(\Lambda_nf)$는 Cauchy sequence이고, 극한이 존재한다.

$\Lambda$는 $C_c(\mathbb{R}^k)$ 위의 positive linear functional이다. 이에 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="hb123" }를 적용하여 얻은 $\sigma$-algebra와 measure를 $\mathcal{L}(\mathbb{R}^k)$와 $m$이라 하자. $m$은 complete measure이고 셋째 조건이 성립한다. $\mathbb{R}^k$는 $\sigma$-compact이므로 둘째 조건은 [§Riesz 표현정리, ⁋정리 7](/ko/math/real_analysis/riesz_representation_theorem#thm7){: data-lid="i3yd4" }에서 나온다.

첫째 조건을 보이자. 우선 $W=\prod(\alpha_i,\beta_i)$이고 모든 $i$에 대하여 $\alpha_i<\beta_i$라 하자. 구간 $(\alpha_i,\beta_i)$에 속하는 $2^{-n}$의 정수배의 개수는 $2^n(\beta_i-\alpha_i)-1$ 이상 $2^n(\beta_i-\alpha_i)+1$ 이하이다. 따라서 $f\prec W$이면

$$\Lambda f\leq\lim_{n\rightarrow\infty}2^{-nk}\prod_{i=1}^k\left(2^n(\beta_i-\alpha_i)+1\right)=\vol(W)$$

이다. $K$가 $W$에 포함되는 compact set이면 [§Riesz 표현정리, ⁋정리 2](/ko/math/real_analysis/riesz_representation_theorem#thm2){: data-lid="t5qkd" }에 의해 $K\prec f\prec W$인 $f$가 존재하여 $m(K)\leq\Lambda f\leq\vol(W)$이고, $W$는 inner regular이므로 $m(W)\leq\vol(W)$이다. 거꾸로, closure가 $W$에 포함되는 $\Omega_r$의 원소들의 closure의 합집합을 $K_r$이라 하자. $(\alpha_i,\beta_i)$에 포함되고 양 끝점이 이웃한 $2^{-r}$의 정수배인 닫힌구간은 $2^r(\beta_i-\alpha_i)-2$개 이상이므로, $r$이 충분히 크면 이러한 cube의 개수는 $\prod(2^r(\beta_i-\alpha_i)-2)$ 이상이다. $K_r\prec f_r\prec W$인 $f_r$을 택하면 $f_r$은 이 cube들 위에서 $1$이므로, $n\geq r$일 때

$$\Lambda_nf_r\geq 2^{-rk}\prod_{i=1}^k\left(2^r(\beta_i-\alpha_i)-2\right)=\prod_{i=1}^k\left(\beta_i-\alpha_i-2^{1-r}\right)$$

이다. $n\rightarrow\infty$로 보내면 우변은 $\Lambda f_r\leq m(W)$ 이하이고, $r\rightarrow\infty$로 보내면 $\vol(W)\leq m(W)$를 얻는다.

일반적인 box $W$의 변의 끝점이 $\alpha_i\leq\beta_i$라 하면, 모든 $j\geq 1$에 대하여

$$\prod_{i=1}^k(\alpha_i,\beta_i)\subseteq W\subseteq\prod_{i=1}^k\left(\alpha_i-\frac{1}{j},\beta_i+\frac{1}{j}\right)$$

이다. 왼쪽의 집합은 $\alpha_i=\beta_i$인 $i$가 있으면 공집합이고 이때 $\vol(W)=0$이므로, 어느 경우에나 그 measure는 $\vol(W)$이다. 오른쪽의 measure는 $\prod(\beta_i-\alpha_i+2/j)$이고 $j\rightarrow\infty$일 때 $\vol(W)$로 수렴하므로 $m(W)=\vol(W)$이다.

마지막으로 첫째 조건을 만족하는 Borel measure는 box에서 유한한 값을 가지므로 모든 compact set에서도 그러하다. 따라서 유일성은 [보조정리 2](#lem2){: data-lid="zwyg7" }에서 나온다.
:::

[정리 3](#thm3){: data-lid="p2mhg" }의 $m$을 $\mathbb{R}^k$의 *Lebesgue measure*라 부르고, $\mathcal{L}(\mathbb{R}^k)$의 원소를 *Lebesgue measurable set*, $\mathcal{L}(\mathbb{R}^k)$에 대한 measurable function을 *Lebesgue measurable function*이라 부른다. 차원을 명시할 때에는 $m$ 대신 $m_k$로 적는다. 둘째 조건에 의해 $(\mathbb{R}^k,\mathcal{L}(\mathbb{R}^k),m)$은 $m$을 $\mathcal{B}(\mathbb{R}^k)$로 제한한 것의 completion이다. $E\in\mathcal{L}(\mathbb{R}^k)$ 위에서의 적분 $\int_Ef\dd{m}$은 $\int_Ef(x)\dd{x}$로도 적고, $L^1(m)$을 $L^1(\mathbb{R}^k)$로, $m$을 $E$의 measurable subset들로 제한한 measure에 대한 $L^1$을 $L^1(E)$로 적는다.

한 점의 Lebesgue measure는 $0$이므로 countable set의 measure도 $0$이다. $\mathbb{R}$의 subset $S$에 대하여 $m(S)=0$인 것은, 임의의 $\varepsilon>0$에 대하여 $S$를 길이의 합이 $\varepsilon$ 미만인 countable개의 구간으로 덮을 수 있는 것과 동치이다. 실제로 $m(S)=0$이면 $S$를 포함하고 $m(V)<\varepsilon$인 열린집합 $V$가 존재하고, [보조정리 1](#lem1){: data-lid="0ss9v" }에 의해 $V$는 길이의 합이 $m(V)$인 구간들로 나뉜다. 거꾸로 이러한 구간들이 각각의 $\varepsilon$마다 존재하면 $S$는 measure가 $0$인 Borel set에 포함되고, $m$은 complete measure이다. 따라서 [\[해석학\] §Riemann 적분, ⁋정리 11](/ko/math/analysis/riemann_integral#thm11){: data-lid="2kjpl" }에서 쓴 measure $0$의 개념은 Lebesgue measure에 대한 것과 같다. 해당 글에서 진술만 했던 이 정리는 이제 다음과 같이 증명된다.

::: 명제 4
Bounded function $f:[a,b]\rightarrow\mathbb{R}$에 대하여 다음이 성립한다.

1. $f$가 Riemann integrable하면 $f\in L^1([a,b])$이고, 두 적분의 값은 같다.
2. $f$가 Riemann integrable한 것은 $f$가 a.e. $x\in[a,b]$에서 연속인 것과 동치이다.
:::
::: 증명
$\lvert f\rvert\leq M$이라 하자. [\[해석학\] §Riemann 적분, ⁋보조정리 2](/ko/math/analysis/riemann_integral#lem2){: data-lid="2v5x6" }에 의해 분할을 세분하면 하합은 증가하고 상합은 감소하므로, 분할 $P_1\subseteq P_2\subseteq\cdots$를 mesh가 $0$으로 수렴하고 $L(P_n,f)$와 $U(P_n,f)$가 각각 $f$의 하적분과 상적분으로 수렴하도록 택할 수 있다. $P_n$이 정하는 각각의 열린구간 $(x_{i-1},x_i)$ 위에서 $[x_{i-1},x_i]$에서의 $f$의 infimum을 값으로 갖고 $P_n$의 점에서 $0$인 함수를 $l_n$, infimum 대신 supremum을 쓴 것을 $u_n$이라 하자. [정리 3](#thm3){: data-lid="p5ty2" }의 첫째 조건에 의해

$$\int_{[a,b]}l_n\dd{m}=L(P_n,f),\qquad\int_{[a,b]}u_n\dd{m}=U(P_n,f)$$

이다. $N=\bigcup P_n$은 countable set이므로 $m(N)=0$이고, $[a,b]\setminus N$에서

$$l_1\leq l_2\leq\cdots\leq f\leq\cdots\leq u_2\leq u_1$$

이다. 이곳에서 $l=\lim l_n$, $u=\lim u_n$이라 하면 $l\leq f\leq u$이고, $\lvert l_n\rvert,\lvert u_n\rvert\leq M$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="tulpx" }에 의해 $\int_{[a,b]}l\dd{m}$과 $\int_{[a,b]}u\dd{m}$은 각각 $f$의 하적분과 상적분이다. 따라서 $f$가 Riemann integrable한 것은 $\int_{[a,b]}(u-l)\dd{m}=0$인 것과 동치이고, $u-l\geq 0$이므로 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="crm4z" }에 의해 이는 a.e. $l=u$인 것과 동치이다.

이때 a.e. $f=l$이고 $m$은 complete measure이므로 $f$는 Lebesgue measurable function이며, $\int_{[a,b]}f\dd{m}=\int_{[a,b]}l\dd{m}$은 $f$의 Riemann 적분이다. 이로부터 첫째 결과를 얻는다.

둘째 결과를 위해서는 $x\in[a,b]\setminus N$일 때 $f$가 $x$에서 연속인 것과 $l(x)=u(x)$인 것이 동치임을 보이면 충분하다. $f$가 $x$에서 연속이면, 임의의 $\varepsilon>0$에 대하여 $n$이 충분히 클 때 $x$를 포함하는 $P_n$의 부분구간 위에서 $\lvert f-f(x)\rvert<\varepsilon$이므로 $u_n(x)-l_n(x)\leq 2\varepsilon$이다. 거꾸로 $l(x)=u(x)$이면, 임의의 $\varepsilon>0$에 대하여 $u_n(x)-l_n(x)<\varepsilon$인 $n$이 존재한다. $x\notin P_n$이므로 $x$를 포함하는 열린구간 $(x_{i-1},x_i)$가 있고, 이 위에서 $\lvert f-f(x)\rvert<\varepsilon$이다.
:::

이상적분도 음이 아닌 함수에 대해서는 Lebesgue integral과 같다. 가령 $f:(0,1]\rightarrow[0,\infty)$가 모든 $c\in(0,1)$에 대하여 $[c,1]$에서 Riemann integrable하면, $\chi_{[1/n,1]}f$에 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="vzoj6" }를 적용하여

$$\int_{(0,1]}f\dd{m}=\lim_{n\rightarrow\infty}\int_{1/n}^1f(x)\dd{x}$$

를 얻는다. 따라서 [\[해석학\] §이상적분, ⁋명제 2](/ko/math/analysis/improper_integrals#prop2){: data-lid="dcjs0" }에 의해 $p>0$에 대하여 $x^{-p}$은 $p<1$일 때 $L^1((0,1])$에, $p>1$일 때 $L^1([1,\infty))$에 속하고, $p=1$이면 어느 쪽에도 속하지 않는다.

유리수에서 $1$, 무리수에서 $0$인 함수는 Riemann integrable하지 않지만 상수함수 $0$과 a.e. 같다. 다음은 measure가 $0$인 집합 위에서 값을 고치더라도 Riemann integrable하게 만들 수 없는 함수이다.

::: 예시 5
$[0,1]$의 유리수들을 $r_1,r_2,\ldots$로 나열하고

$$V=\bigcup_{n=1}^\infty\left(r_n-2^{-n-2},r_n+2^{-n-2}\right),\qquad E=[0,1]\setminus V$$

라 하자. $V$는 $[0,1]$의 모든 유리수를 포함하는 열린집합이지만 $m(V)\leq\sum 2^{-n-1}=1/2$이므로, 닫힌집합 $E$는 interior point를 갖지 않으면서 $m(E)\geq 1/2$이다.

함수 $g:[0,1]\rightarrow\mathbb{R}$이 a.e. $g=\chi_E$를 만족한다 하자. $m(E\cap I)=0$인, 끝점이 유리수인 열린구간 $I$들과 $E$의 교집합을 모두 모으면 measure가 $0$이므로, 이들과 양 끝점 $0,1$을 $E$에서 제외한 집합을 $E'$이라 하면 $m(E')=m(E)$이다. $x\in E'$이고 $I\subseteq(0,1)$이 $x$를 포함하는 열린구간이면 $m(E\cap I)>0$이므로 $g=1$인 점이 $I$에 존재한다. 또 $V\cap I$는 공집합이 아닌 열린집합이므로 $m(V\cap I)>0$이고, 따라서 $g=0$인 점도 $I$에 존재한다. 즉 $g$는 $E'$의 모든 점에서 불연속이고 $m(E')\geq 1/2$이므로, [명제 4](#prop4){: data-lid="gmg4i" }에 의해 $g$는 Riemann integrable하지 않다.
:::

## Translation invariance

$E\subseteq\mathbb{R}^k$와 $x\in\mathbb{R}^k$에 대하여 $E+x=\{y+x\mid y\in E\}$라 하자. Box를 translation하여도 부피는 변하지 않으므로 Lebesgue measure도 같은 성질을 갖는다. 거꾸로 이 성질은 상수배를 제외하고 Lebesgue measure를 결정한다.

::: 정리 6
$\mathbb{R}^k$의 Lebesgue measure $m$에 대하여 다음이 성립한다.

1. $E\in\mathcal{L}(\mathbb{R}^k)$이고 $x\in\mathbb{R}^k$이면 $E+x\in\mathcal{L}(\mathbb{R}^k)$이고 $m(E+x)=m(E)$이다.
2. $\mu$가 $\mathbb{R}^k$ 위의 Borel measure로서 모든 compact set에서 유한한 값을 갖고, 모든 Borel set $E$와 $x\in\mathbb{R}^k$에 대하여 $\mu(E+x)=\mu(E)$를 만족한다 하자. 그럼 $c=\mu([0,1)^k)$에 대하여 $\mathcal{B}(\mathbb{R}^k)$ 위에서 $\mu=cm$이다.
:::
::: 증명
1. $y\mapsto y+x$는 $\mathbb{R}^k$의 homeomorphism이므로 Borel set을 Borel set으로 옮기고, $\lambda(E)=m(E+x)$는 $\mathbb{R}^k$ 위의 Borel measure이다. $W$가 box이면 $W+x$도 부피가 같은 box이므로 $\lambda(W)=m(W)$이고, [정리 3](#thm3){: data-lid="ed91f" }의 유일성에 의해 모든 Borel set $E$에 대하여 $m(E+x)=m(E)$이다. $E\in\mathcal{L}(\mathbb{R}^k)$이면 [정리 3](#thm3){: data-lid="guogs" }의 둘째 조건의 $A,B$를 택하자. $A+x\subseteq E+x\subseteq B+x$이고 $m((B+x)\setminus(A+x))=m(B\setminus A)=0$이므로 $E+x\in\mathcal{L}(\mathbb{R}^k)$이고 $m(E+x)=m(A+x)=m(A)=m(E)$이다.
2. $[0,1)^k$는 $\Omega_n$의 원소 $2^{nk}$개의 서로소인 합집합이고, $\Omega_n$의 원소들은 모두 서로의 translation이다. 따라서 $Q\in\Omega_n$이면 $2^{nk}\mu(Q)=c=2^{nk}cm(Q)$이므로 $\mu(Q)=cm(Q)$이다. $c$는 유한하므로 $cm$도 모든 compact set에서 유한한 값을 갖고, [보조정리 2](#lem2){: data-lid="829uq" }에 의해 $\mu=cm$이다.
:::

특성함수에서 시작하여 simple function과 단조수렴정리를 거치면, 첫째 결과로부터 모든 $f\in L^1(\mathbb{R}^k)$와 $y\in\mathbb{R}^k$에 대하여

$$\int_{\mathbb{R}^k}f(x+y)\dd{x}=\int_{\mathbb{R}^k}f(x)\dd{x}$$

이다.

둘째 결과를 이용하면 measure의 변환을 상수 하나의 계산으로 바꿀 수 있다. 선형변환 $T:\mathbb{R}^k\rightarrow\mathbb{R}^k$가 가역이면 $E\mapsto m(T(E))$는 translation invariant인 measure이고, 이에 대응하는 상수는 $T$에만 의존한다. 이 상수가 $\lvert\det T\rvert$라는 것이 다음 정리이다. $k$개의 벡터가 만드는 평행육면체의 부피를 행렬식의 절댓값으로 해석한 [\[선형대수학\] §행렬식, §§행렬식의 기하학적 의미](/ko/math/linear_algebra/determinant#행렬식의-기하학적-의미){: data-lid="2wdft" }의 논의는 $E=[0,1)^k$인 경우에 해당한다.

::: 정리 7
선형변환 $T:\mathbb{R}^k\rightarrow\mathbb{R}^k$와 $E\in\mathcal{L}(\mathbb{R}^k)$에 대하여 $T(E)\in\mathcal{L}(\mathbb{R}^k)$이고

$$m(T(E))=\lvert\det T\rvert m(E)$$

이다.
:::
::: 증명
먼저 $T$가 가역이 아니라 하자. $T$의 image $Y$는 $\mathbb{R}^k$의 proper subspace이므로 $v\notin Y$인 벡터 $v$가 존재한다. $Y$는 닫힌집합이고, 임의의 자연수 $N$에 대하여 $Y_N=Y\cap[-N,N]^k$이라 하면 집합

$$Y_N+v,\quad Y_N+\frac{1}{2}v,\quad Y_N+\frac{1}{3}v,\quad\ldots$$

들은 서로소이다. $y+v/i=y'+v/j$이고 $i\neq j$이면 $v\in Y$이기 때문이다. 이들은 모두 하나의 bounded set에 포함되고 [정리 6](#thm6){: data-lid="0yz04" }에 의해 같은 measure를 가지므로 $m(Y_N)=0$이다. 따라서 $m(Y)=0$이고, $m$이 complete measure이므로 $T(E)\subseteq Y$는 $\mathcal{L}(\mathbb{R}^k)$에 속하며 $m(T(E))=0=\lvert\det T\rvert m(E)$이다.

이제 $T$가 가역이라 하자. $T$는 homeomorphism이므로 $\mu(E)=m(T(E))$는 $\mathbb{R}^k$ 위의 Borel measure이고 compact set에서 유한한 값을 갖는다. 또

$$\mu(E+x)=m(T(E)+Tx)=m(T(E))=\mu(E)$$

이므로 [정리 6](#thm6){: data-lid="uzske" }의 둘째 결과에 의해 상수 $\Delta(T)=m(T([0,1)^k))$에 대하여 모든 Borel set $E$에서 $m(T(E))=\Delta(T)m(E)$이다. 이 식에서 $E=T^{-1}([0,1)^k)$로 두면 $\Delta(T)>0$이고, 식을 두 번 적용하면 가역인 두 선형변환 $S,T$에 대하여

$$\Delta(ST)=\Delta(S)\Delta(T)$$

이다. $\lvert\det(ST)\rvert=\lvert\det S\rvert\lvert\det T\rvert$이고 ([\[선형대수학\] §행렬식의 존재성과 유일성, ⁋보조정리 4](/ko/math/linear_algebra/existence_and_uniqueness_of_determinant#lem4){: data-lid="a96wy" }), 가역행렬은 기본행렬들의 곱이므로 ([\[선형대수학\] §가우스 소거법, §§첨가행렬](/ko/math/linear_algebra/Gaussian_elimination#첨가행렬){: data-lid="7eyzi" }), $T$가 기본행렬로 주어지는 경우에 $\Delta(T)=\lvert\det T\rvert$임을 보이면 충분하다.

$T$가 두 좌표를 교환하면 $T([0,1)^k)=[0,1)^k$이므로 $\Delta(T)=1=\lvert\det T\rvert$이다. $T$가 한 좌표에 $r\neq 0$을 곱하면 $T([0,1)^k)$는 한 변의 길이가 $\lvert r\rvert$이고 나머지 변의 길이가 $1$인 box이므로 $\Delta(T)=\lvert r\rvert=\lvert\det T\rvert$이다. 마지막으로 $S_r$이 $j$번째 좌표에 $i$번째 좌표의 $r$배를 더하는 선형변환이고 $i\neq j$라 하자. $j$번째 좌표의 부호를 바꾸는 선형변환을 $D$라 하면 $D^{-1}=D$이고, $DS_rD$는 $j$번째 좌표 $x_j$를

$$-(-x_j+rx_i)=x_j-rx_i$$

로 옮기고 나머지 좌표를 보존하므로 $DS_rD=S_{-r}=S_r^{-1}$이다. 따라서 $\Delta(S_r)=\Delta(D)^2\Delta(S_r)=\Delta(S_r^{-1})=\Delta(S_r)^{-1}$이고, $\Delta(S_r)>0$이므로 $\Delta(S_r)=1=\lvert\det S_r\rvert$이다.

이로써 $E$가 Borel set일 때 정리가 성립한다. $E\in\mathcal{L}(\mathbb{R}^k)$이면 [정리 3](#thm3){: data-lid="bpgn1" }의 둘째 조건의 $A,B$에 대하여 $T(A)\subseteq T(E)\subseteq T(B)$이고 $m(T(B)\setminus T(A))=\lvert\det T\rvert m(B\setminus A)=0$이므로, $T(E)\in\mathcal{L}(\mathbb{R}^k)$이고 $m(T(E))=m(T(A))=\lvert\det T\rvert m(E)$이다.
:::

특히 orthogonal matrix로 주어지는 선형변환은 Lebesgue measure를 보존하므로, $m$은 회전에 의해서도 변하지 않으며 좌표축의 선택에 의존하지 않는다. 또 원점을 중심으로 하는 반지름 $r$인 열린공의 measure는 반지름 $1$인 열린공의 measure의 $r^k$배이다.

::: 따름정리 8
$T:\mathbb{R}^k\rightarrow\mathbb{R}^k$가 가역인 선형변환이고 $f$가 $[0,\infty]$에 값을 갖는 Lebesgue measurable function이거나 $f\in L^1(\mathbb{R}^k)$이면

$$\int_{\mathbb{R}^k}f(Tx)\dd{x}=\frac{1}{\lvert\det T\rvert}\int_{\mathbb{R}^k}f(x)\dd{x}$$

이다.
:::
::: 증명
열린집합 $V$에 대하여 $(f\circ T)^{-1}(V)=T^{-1}(f^{-1}(V))$이므로 [정리 7](#thm7){: data-lid="bbia7" }에 의해 $f\circ T$는 Lebesgue measurable function이다. $f=\chi_E$이면 $f\circ T=\chi_{T^{-1}(E)}$이고, 좌변은 $m(T^{-1}(E))=\lvert\det T\rvert^{-1}m(E)$이다. 따라서 음이 아닌 simple measurable function에 대해서도 식이 성립하고, [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="qvaz4" }의 근사열에 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="hk0mz" }를 적용하면 음이 아닌 $f$에 대해 성립한다. $f\in L^1(\mathbb{R}^k)$이면 실수부와 허수부의 positive part와 negative part에 각각 적용한다.
:::

## Lebesgue measurable set의 범위

Countable set의 Lebesgue measure는 $0$이지만 그 역은 성립하지 않는다.

::: 예시 9 (Cantor set)
$C_0=[0,1]$에서 시작하여, $C_n$을 이루는 각각의 닫힌구간을 삼등분하고 가운데 열린구간을 제거한 것을 $C_{n+1}$이라 하자. $C_n$은 길이가 $3^{-n}$인 서로소인 닫힌구간 $2^n$개의 합집합이다. Compact set $C=\bigcap C_n$을 *Cantor set*이라 부른다. 모든 $n$에 대하여 $m(C)\leq m(C_n)=(2/3)^n$이므로 $m(C)=0$이다.

한편 $C$는 uncountable이다. $a_1,a_2,\ldots\in\{0,2\}$에 대하여 $x=\sum_{i=1}^\infty a_i3^{-i}$라 하면, $C_n$을 이루는 구간들의 왼쪽 끝점은 정확히 $\sum_{i=1}^na_i3^{-i}$ 꼴의 수들이고

$$0\leq x-\sum_{i=1}^na_i3^{-i}\leq\sum_{i=n+1}^\infty 2\cdot 3^{-i}=3^{-n}$$

이므로 모든 $n$에 대하여 $x\in C_n$이다. 두 수열이 $n$번째 항에서 처음으로 다르면 대응하는 두 점은 $C_n$의 서로 다른 구간에 속하므로, 이 대응은 $\{0,2\}^\mathbb{N}$에서 $C$로의 단사함수이다. $\{0,2\}^\mathbb{N}$은 uncountable이다. ([\[집합론\] §기수들 사이의 연산, ⁋명제 10](/ko/math/set_theory/operation_of_cardinals#prop10){: data-lid="fbnsr" })
:::

$m$은 complete measure이므로 [예시 9](#ex9){: data-lid="xswmt" }의 $C$의 모든 subset은 Lebesgue measurable set이다. $C$의 cardinality는 $\mathbb{R}$의 cardinality $2^{\aleph_0}$과 같으므로 $\mathcal{L}(\mathbb{R})$의 cardinality는 $2^{2^{\aleph_0}}$이다. 반면 $\mathcal{B}(\mathbb{R})$은 끝점이 유리수인 열린구간들의 모임에서 시작하여, 여집합과 countable한 합집합을 취하는 과정을 모든 countable ordinal에 걸쳐 반복하면 얻어진다. 각 단계에서 얻는 집합들의 개수와 단계의 개수가 모두 $2^{\aleph_0}$ 이하이므로 $\mathcal{B}(\mathbb{R})$의 cardinality는 $2^{\aleph_0}$이다. 따라서 Borel set이 아닌 Lebesgue measurable set이 존재한다.

그럼에도 $\mathbb{R}^k$의 모든 subset이 Lebesgue measurable set인 것은 아니다. 다음 정리에 의해, 모든 subset이 Lebesgue measurable set이라는 성질은 measure가 $0$인 집합에 대해서만 성립한다.

::: 정리 10
$A\subseteq\mathbb{R}^k$의 모든 subset이 $\mathcal{L}(\mathbb{R}^k)$에 속하면 $m(A)=0$이다.
:::
::: 증명
$\mathbb{R}^k$에서 $x-y\in\mathbb{Q}^k$일 때 $x\sim y$로 정의하면 $\sim$은 동치관계이다. 선택공리에 의해 각 equivalence class에서 원소를 정확히 하나씩 뽑은 집합 $S$가 존재한다. ([\[집합론\] §선택공리](/ko/math/set_theory/axiom_of_choice){: data-lid="168hd" }) 임의의 $x\in\mathbb{R}^k$는 어떤 $s\in S$와 동치이므로 $x\in S+(x-s)$이고, 따라서 $\mathbb{R}^k$는 $S+t$ ($t\in\mathbb{Q}^k$)들의 합집합이다. 또 $t\neq t'$이면 $S+t$와 $S+t'$은 서로소이다. $s+t=s'+t'$이면 $s\sim s'$이므로 $s=s'$이고 $t=t'$이기 때문이다.

$t\in\mathbb{Q}^k$를 고정하고 $A_t=A\cap(S+t)$라 하자. 가정에 의해 $A_t\in\mathcal{L}(\mathbb{R}^k)$이다. $K$를 $A_t$에 포함되는 compact set이라 하고

$$H=\bigcup_{r\in\mathbb{Q}^k\cap[0,1]^k}(K+r)$$

이라 하자. $K+r\subseteq S+(t+r)$이므로 우변의 집합들은 서로소이고, [정리 6](#thm6){: data-lid="l69z0" }에 의해 $m(H)=\sum_rm(K)$이다. $H$는 bounded set이므로 $m(H)<\infty$이고, 합은 무한히 많은 $r$에 대한 것이므로 $m(K)=0$이다. $A_t$는 inner regular이므로 $m(A_t)=0$이다. $A$는 countable개의 $A_t$들의 합집합이므로 $m(A)=0$이다.
:::

특히 $m(A)>0$인 모든 $A\in\mathcal{L}(\mathbb{R}^k)$는 Lebesgue measurable set이 아닌 subset을 포함한다.

이는 $\mathcal{L}(\mathbb{R}^k)$를 더 크게 잡아서 해결할 수 있는 문제가 아니다. $\mathbb{R}^k$의 모든 subset에 대해 정의된 measure $\mu$가 translation invariant이고 $\mu([0,1)^k)=1$이라 하자. 모든 equivalence class는 $[0,1)^k$의 점을 포함하므로 증명의 $S$를 $[0,1)^k$ 안에서 택할 수 있다. 이때 서로소인 집합 $S+r$ ($r\in\mathbb{Q}^k\cap[-1,1]^k$)들의 합집합은 $[0,1)^k$를 포함하고 $[-1,2)^k$에 포함되므로

$$1\leq\sum_{r\in\mathbb{Q}^k\cap[-1,1]^k}\mu(S)\leq 3^k$$

이다. 그런데 가운데 합은 $\mu(S)=0$이면 $0$이고 $\mu(S)>0$이면 $\infty$이므로 모순이다. 즉 부피를 모든 subset으로 확장하면서 countable additivity와 translation invariance를 함께 유지할 수는 없다.

## Lusin's theorem

Lebesgue measurable function은 모든 점에서 불연속일 수 있지만, measure가 작은 집합을 제외하면 연속함수와 같다. 이는 [정리 3](#thm3){: data-lid="euict" }의 regularity에서 나오는 성질이므로 일반적인 LCH space에서 증명한다.

::: 정리 11 (Lusin's theorem)
LCH space $X$ 위의 $\mathcal{M},\mu$가 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="j7fya" }의 조건 2, 3, 4를 만족한다 하자. Measurable function $f:X\rightarrow\mathbb{C}$가 $\mu(A)<\infty$인 $A\in\mathcal{M}$의 밖에서 $0$이면, 임의의 $\varepsilon>0$에 대하여

$$\mu(\{x\mid f(x)\neq g(x)\})<\varepsilon,\qquad\sup_{x\in X}\lvert g(x)\rvert\leq\sup_{x\in X}\lvert f(x)\rvert$$

인 $g\in C_c(X)$가 존재한다.
:::
::: 증명
먼저 $A$가 compact이고 $0\leq f<1$인 경우에 첫째 조건을 만족하는 $g$를 찾자. [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="6c6li" }의 증명에서 구성한 simple function $s_n$은 이 경우 $s_n=2^{-n}\lfloor 2^nf\rfloor$이다. $s_0=0$으로 두고 $t_n=s_n-s_{n-1}$ ($n\geq 1$)이라 하면

$$2^nt_n=\lfloor 2^nf\rfloor-2\lfloor 2^{n-1}f\rfloor\in\{0,1\}$$

이므로 $2^nt_n$은 어떤 $T_n\in\mathcal{M}$의 특성함수이고, $T_n\subseteq A$이다. 따라서 $f=\sum_{n=1}^\infty 2^{-n}\chi_{T_n}$이다. [§Riesz 표현정리, ⁋보조정리 1](/ko/math/real_analysis/riesz_representation_theorem#lem1){: data-lid="irdh2" }에 의해 $A\subseteq V$이고 $\cl(V)$가 compact인 열린집합 $V$가 존재한다. $\mu(T_n)<\infty$이므로 조건 3과 4에 의해

$$K_n\subseteq T_n\subseteq V_n\subseteq V,\qquad\mu(V_n\setminus K_n)<2^{-n}\varepsilon$$

인 compact set $K_n$과 열린집합 $V_n$이 존재한다. [§Riesz 표현정리, ⁋정리 2](/ko/math/real_analysis/riesz_representation_theorem#thm2){: data-lid="et5qb" }에 의해 $K_n\prec h_n\prec V_n$인 $h_n$을 택하고

$$g=\sum_{n=1}^\infty 2^{-n}h_n$$

이라 하자. $0\leq h_n\leq 1$이므로 이 급수는 균등수렴하고, 따라서 $g$는 연속이다. $V$ 밖에서 $g=0$이므로 $\supp g\subseteq\cl(V)$이고 $g\in C_c(X)$이다. $x\notin V_n\setminus K_n$이면 $h_n(x)=\chi_{T_n}(x)$이므로, $f$와 $g$는 $\bigcup(V_n\setminus K_n)$ 밖에서 같고 이 집합의 measure는 $\varepsilon$ 미만이다.

$A$가 compact이고 $f$가 bounded이면, $f$는 $0\leq f_j<1$이고 $A$ 밖에서 $0$인 네 개의 함수 $f_j$의 일차결합이므로 각각에 $\varepsilon/4$로 위의 결과를 적용한다. $\mu(A)<\infty$이고 $f$가 bounded이면, 조건 4에 의해 $\mu(A\setminus K)<\varepsilon/2$인 compact set $K\subseteq A$를 택하고 $\chi_Kf$에 $\varepsilon/2$로 적용한다. $f$가 bounded가 아니면 $B_n=\{x\mid\lvert f(x)\rvert>n\}$이라 하자. $B_n\subseteq A$는 $n$에 대해 감소하고 교집합이 공집합이며 $\mu(A)<\infty$이므로 $\mu(B_n)\rightarrow 0$이다. $f$는 $B_n$ 밖에서 bounded function $\chi_{X\setminus B_n}f$와 같으므로, $\mu(B_n)<\varepsilon/2$인 $n$을 택하고 이 함수에 $\varepsilon/2$로 적용한다.

마지막으로 $R=\sup\lvert f\rvert$라 하자. $R=\infty$이면 둘째 조건은 자명하다. $R<\infty$이면 $\lvert z\rvert\leq R$에서 $\varphi(z)=z$, $\lvert z\rvert>R$에서 $\varphi(z)=Rz/\lvert z\rvert$로 정의한 함수 $\varphi:\mathbb{C}\rightarrow\mathbb{C}$는 연속이고 $\varphi(0)=0$이다. $g$ 대신 $\varphi\circ g\in C_c(X)$를 택하면 둘째 조건이 성립하고, $f(x)=g(x)$인 점에서는 $\lvert g(x)\rvert\leq R$이므로 $\varphi(g(x))=f(x)$이다.
:::

[정리 11](#thm11){: data-lid="s82ly" }은 $f$가 대부분의 점에서 연속이라는 뜻이 아니다. 가령 $f:[a,b]\rightarrow\mathbb{C}$가 Lebesgue measurable function이면 [정리 11](#thm11){: data-lid="a4b2t" }과 inner regularity에 의해 $m([a,b]\setminus K)<\varepsilon$이고 $f$를 $K$로 제한한 함수가 연속인 compact set $K$가 존재하지만, 이때 연속성은 $K$ 안에서 $x$에 접근하는 경우에만 보장된다. 유리수에서 $1$, 무리수에서 $0$인 함수는 모든 점에서 불연속이지만 무리수만으로 이루어진 compact set 위에서는 상수함수이다.

::: 따름정리 12
[정리 11](#thm11){: data-lid="r57qh" }의 $X$가 $\sigma$-compact이면, 임의의 measurable function $f:X\rightarrow\mathbb{C}$에 대하여 a.e. $g_n(x)\rightarrow f(x)$이고 $\sup\lvert g_n\rvert\leq\sup\lvert f\rvert$인 $g_1,g_2,\ldots\in C_c(X)$가 존재한다.
:::
::: 증명
$X=\bigcup K_n$이고 $K_1\subseteq K_2\subseteq\cdots$인 compact set $K_n$들을 택하자. $\mu(K_n)<\infty$이므로 [정리 11](#thm11){: data-lid="x599l" }을 $\chi_{K_n}f$에 적용하여

$$E_n=\{x\mid g_n(x)\neq\chi_{K_n}(x)f(x)\},\qquad\mu(E_n)<2^{-n}$$

이고 $\sup\lvert g_n\rvert\leq\sup\lvert f\rvert$인 $g_n\in C_c(X)$를 얻는다. $\sum\mu(E_n)<\infty$이므로 a.e. $x$는 유한개의 $E_n$에만 속한다. ([§적분과 수렴정리, §§Almost everywhere](/ko/math/real_analysis/lebesgue_integration#almost-everywhere){: data-lid="9xaul" }) 이러한 $x$에 대하여 $n$이 충분히 크면 $x\in K_n\setminus E_n$이고 $g_n(x)=f(x)$이다.
:::

특히 모든 Lebesgue measurable function $f:\mathbb{R}^k\rightarrow\mathbb{C}$는 $C_c(\mathbb{R}^k)$의 원소들의 a.e. 점별극한이다. 적분이 유한한 함수에 대해서는 점별수렴보다 강한 근사가 가능한데, 이를 다루기 위해 다음 글에서 함수들 사이의 거리를 적분으로 정의한다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
