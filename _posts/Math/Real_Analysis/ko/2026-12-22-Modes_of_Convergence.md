---
title: "수렴의 종류"
description: "Compact support를 갖는 연속함수가 Lp space에서 dense임을 보이고, 점별수렴, Lp에서의 수렴, convergence in measure 사이의 관계를 Egorov's theorem과 반례를 통해 정리한다."
excerpt: "연속함수의 Lp space에서의 근사, Egorov's theorem, convergence in measure와 반례"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/modes_of_convergence
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 6

published: false

---

지금까지 함수열의 수렴으로 점별수렴, 균등수렴, a.e. 점별수렴, $L^p$에서의 수렴을 보았다. 이 글에서는 먼저 다루기 쉬운 함수들이 $L^p(\mu)$에서 dense임을 보이고, 이어서 위의 수렴들이 서로 어떻게 다른지를 살펴본다. 이들을 비교하는 데에는 $\mu$의 값만으로 정의되는 convergence in measure가 중간 단계의 역할을 한다. 글 전체에서 $(X,\mathcal{M},\mu)$는 measure space이다.

## Lp 공간의 dense subset

::: 명제 1
$1\leq p<\infty$라 하고, $\mu(\{x\mid s(x)\neq 0\})<\infty$인 simple measurable function $s:X\rightarrow\mathbb{C}$들의 모임을 $S$라 하자. $S$는 $L^p(\mu)$의 dense subset이다.
:::
::: 증명
$S\subseteq L^p(\mu)$인 것은 자명하다. $f\in L^p(\mu)$라 하고 [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="9ma7f" }의 둘째 결과의 열 $(s_n)$을 택하자. $\lvert s_n\rvert\leq\lvert f\rvert$이므로 $s_n\in L^p(\mu)$이고, $s_n$의 $0$이 아닌 값은 유한개이므로 $s_n\in S$이다. $\lvert f-s_n\rvert^p\leq 2^p\lvert f\rvert^p$이고 우변은 $L^1(\mu)$에 속하므로, [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="az693" }에 의해 $\lVert f-s_n\rVert_p\rightarrow 0$이다.
:::

위상공간 위의 measure에 대해서는 simple function을 다시 연속함수로 근사할 수 있다.

::: 정리 2
LCH space $X$ 위의 $\mathcal{M},\mu$가 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="91fyr" }의 조건 2, 3, 4를 만족하면, $1\leq p<\infty$에 대하여 $C_c(X)$는 $L^p(\mu)$에서 dense이다.
:::
::: 증명
$C_c(X)$의 원소는 bounded이고 compact support를 가지므로 $L^p(\mu)$에 속한다. [명제 1](#prop1){: data-lid="yd9y5" }에 의해 $s\in S$를 $C_c(X)$의 원소로 근사하면 충분하다. $M=\sup\lvert s\rvert$라 하고 $\varepsilon>0$이라 하자. [§Lebesgue 측도, ⁋정리 11](/ko/math/real_analysis/lebesgue_measure#thm11){: data-lid="kvxo1" }에 의해 $g\in C_c(X)$가 존재하여 $g\neq s$인 점들의 집합의 measure가 $\varepsilon$ 미만이고 $\lvert g\rvert\leq M$이다. 따라서

$$\lVert g-s\rVert_p\leq 2M\varepsilon^{1/p}$$

이고, $\varepsilon$은 임의이다.
:::

$C_c(\mathbb{R}^k)$의 두 원소가 a.e. 같으면 모든 점에서 같으므로, $C_c(\mathbb{R}^k)$는 $\lVert-\rVert_p$를 norm으로 갖는 $L^p(\mathbb{R}^k)$의 부분공간이다. 즉 $L^p(\mathbb{R}^k)$는 연속함수만으로 정의되는 이 normed space로부터 극한을 더하여 얻어진 Banach space이다. 또 $1\leq p<\infty$일 때 $[a,b]$ 위의 Lebesgue measure에 [정리 2](#thm2){: data-lid="iww52" }를 적용하면 $C([a,b])$는 $L^p([a,b])$에서 dense이다. [\[해석학\] §Stone–Weierstrass 정리, ⁋정리 2](/ko/math/analysis/stone_weierstrass#thm2){: data-lid="t6gug" }에 의해 $[a,b]$ 위의 연속함수 $g$는 polynomial $P$로 균등근사되고 $\lVert g-P\rVert_p\leq(b-a)^{1/p}\sup\lvert g-P\rvert$이므로, polynomial들도 $L^p([a,b])$에서 dense이다.

$p=\infty$일 때에는 두 결과의 양상이 다르다. [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="1j8l0" }에서 bounded function에 대한 수렴은 균등수렴이므로 simple function들은 여전히 $L^\infty(\mu)$에서 dense이지만, 연속함수들은 그렇지 않다. 가령 $g:\mathbb{R}\rightarrow\mathbb{C}$가 연속이면 $x=0$의 양쪽에서의 값을 비교하여 $\lVert\chi_{[0,1]}-g\rVert_\infty\geq 1/2$임을 안다. 상한노름에 대하여 $C_c(X)$의 원소들의 극한이 되는 함수들은 다음의 공간을 이룬다.

::: 정의 3
LCH space $X$ 위의 연속함수 $f:X\rightarrow\mathbb{C}$가 *vanish at infinity*한다는 것은, 임의의 $\varepsilon>0$에 대하여 compact set $K$가 존재하여 $X\setminus K$에서 $\lvert f\rvert<\varepsilon$인 것이다. 이러한 함수들의 모임을 $C_0(X)$로 적는다.
:::

::: 명제 4
LCH space $X$에 대하여 $C_0(X)$는 상한노름 $\lVert f\rVert=\sup\lvert f\rvert$에 대하여 Banach space이고, $C_c(X)$는 $C_0(X)$의 dense subset이다.
:::
::: 증명
$f\in C_0(X)$이면 어떤 compact set 밖에서 $\lvert f\rvert<1$이고 그 compact set 위에서 $f$는 bounded이므로 $\lVert f\rVert<\infty$이다. $C_0(X)$가 부분공간이고 $\lVert-\rVert$가 norm인 것은 자명하다.

$f\in C_0(X)$와 $\varepsilon>0$에 대하여, $X\setminus K$에서 $\lvert f\rvert<\varepsilon$인 compact set $K$와 $K\prec g$인 $g\in C_c(X)$를 택하자. ([§Riesz 표현정리, ⁋정리 2](/ko/math/real_analysis/riesz_representation_theorem#thm2){: data-lid="ktk2y" }) $h=fg\in C_c(X)$라 하면 $\lvert f-h\rvert=(1-g)\lvert f\rvert$는 $K$에서 $0$이고 $K$ 밖에서 $\varepsilon$ 미만이므로 $\lVert f-h\rVert\leq\varepsilon$이다.

$(f_n)$이 $C_0(X)$의 Cauchy sequence이면 각 점에서 $\mathbb{C}$의 Cauchy sequence이므로 점별극한 $f$를 갖고, 이 수렴은 균등수렴이므로 $f$는 연속이다. $\varepsilon>0$에 대하여 $\lVert f-f_n\rVert<\varepsilon/2$인 $n$과 $X\setminus K$에서 $\lvert f_n\rvert<\varepsilon/2$인 compact set $K$를 택하면 $X\setminus K$에서 $\lvert f\rvert<\varepsilon$이다. 따라서 $f\in C_0(X)$이고 $\lVert f_n-f\rVert\rightarrow 0$이다.
:::

$\mathbb{R}^k$ 위의 연속함수에 대해서는 상한노름과 $\lVert-\rVert_\infty$가 같으므로, $L^\infty(\mathbb{R}^k)$에서 $C_c(\mathbb{R}^k)$의 closure는 $C_0(\mathbb{R}^k)$이다.

[정리 2](#thm2){: data-lid="y9j2k" }의 전형적인 쓰임은 연속함수에 대해 쉽게 확인되는 성질을 $L^p$의 함수로 옮기는 것이다. 함수 $f$와 $y\in\mathbb{R}^k$에 대하여 $f_y(x)=f(x-y)$로 정의하자.

::: 명제 5
$1\leq p<\infty$이고 $f\in L^p(\mathbb{R}^k)$이면, $y\mapsto f_y$는 $\mathbb{R}^k$에서 $L^p(\mathbb{R}^k)$로의 균등연속인 함수이다.
:::
::: 증명
$\varepsilon>0$이라 하자. [정리 2](#thm2){: data-lid="ae15a" }에 의해 $\lVert f-g\rVert_p<\varepsilon$인 $g\in C_c(\mathbb{R}^k)$가 존재한다. $\supp g\subseteq[-A,A]^k$라 하자. $g$는 균등연속이므로 $0<\delta<1$이 존재하여 $\lvert y\rvert<\delta$이면 모든 $x$에 대하여

$$\lvert g(x-y)-g(x)\rvert<(2A+2)^{-k/p}\varepsilon$$

이다. 좌변은 $x\notin[-A-1,A+1]^k$이면 $0$이므로 $\lVert g_y-g\rVert_p\leq\varepsilon$이다. Lebesgue measure는 translation invariant이므로 ([§Lebesgue 측도, ⁋정리 6](/ko/math/real_analysis/lebesgue_measure#thm6){: data-lid="w4hqp" }), $\lvert s-t\rvert<\delta$이면

$$\lVert f_s-f_t\rVert_p=\lVert f_{s-t}-f\rVert_p\leq\lVert f_{s-t}-g_{s-t}\rVert_p+\lVert g_{s-t}-g\rVert_p+\lVert g-f\rVert_p<3\varepsilon$$

이다.
:::

[명제 5](#prop5){: data-lid="ga2su" }도 $p=\infty$일 때에는 성립하지 않는다. $f=\chi_{[0,1]}$이면 $y\neq 0$인 모든 $y$에 대하여 $\lVert f_y-f\rVert_\infty=1$이다.

## Egorov's theorem

A.e. 점별수렴은 균등수렴보다 훨씬 약해 보이지만, $\mu(X)<\infty$이면 measure가 작은 집합을 제외하여 균등수렴을 얻을 수 있다.

::: 정리 6 (Egorov's theorem)
$\mu(X)<\infty$이고, measurable function $f_n:X\rightarrow\mathbb{C}$들이 measurable function $f:X\rightarrow\mathbb{C}$로 a.e. 점별수렴한다 하자. 그럼 임의의 $\varepsilon>0$에 대하여, $\mu(X\setminus E)<\varepsilon$이고 $E$에서 $(f_n)$이 $f$로 균등수렴하는 $E\in\mathcal{M}$이 존재한다.
:::
::: 증명
자연수 $n,j$에 대하여

$$S(n,j)=\bigcap_{i=n}^\infty\left\{x\in X\mid\lvert f_i(x)-f(x)\rvert<\frac{1}{j}\right\}$$

이라 하자. $S(1,j)\subseteq S(2,j)\subseteq\cdots$이고, $f_n(x)\rightarrow f(x)$인 모든 $x$는 $\bigcup_nS(n,j)$에 속한다. 따라서 $\mu(X\setminus S(n,j))$는 $n\rightarrow\infty$일 때 $0$으로 수렴한다. ([§가측함수, ⁋명제 13](/ko/math/real_analysis/measurable_functions#prop13){: data-lid="qq2jw" }) 여기에서 $\mu(X)<\infty$를 썼다. 각각의 $j$에 대하여 $\mu(X\setminus S(n_j,j))<2^{-j}\varepsilon$인 $n_j$를 택하고 $E=\bigcap_jS(n_j,j)$라 하면 $\mu(X\setminus E)<\varepsilon$이다. $x\in E$이고 $i\geq n_j$이면 $\lvert f_i(x)-f(x)\rvert<1/j$이며 $n_j$는 $x$에 의존하지 않으므로, $E$에서 수렴은 균등수렴이다.
:::

::: 예시 7
$[0,1]$에서 $f_n(x)=x^n$은 a.e. $0$으로 점별수렴하고, $[0,1-\varepsilon]$ 위에서는 균등수렴한다. 이때 [정리 6](#thm6){: data-lid="heiom" }의 $X\setminus E$의 measure를 $0$으로 만들 수는 없다. $m([0,1]\setminus E)=0$이면 모든 $n$에 대하여 $\sup_Ef_n=1$이기 때문이다.

$\mathbb{R}$에서 $f_n=\chi_{[n,n+1)}$은 모든 점에서 $0$으로 수렴한다. $E$에서 이 수렴이 균등수렴이면 충분히 큰 모든 $n$에 대하여 $E$에서 $f_n<1$이고, 따라서 $E\cap[n,n+1)=\emptyset$이다. 즉 $m(\mathbb{R}\setminus E)=\infty$이다. 따라서 [정리 6](#thm6){: data-lid="0weqf" }에서 $\mu(X)<\infty$라는 가정은 빠질 수 없다.
:::

## Convergence in measure

[정리 6](#thm6){: data-lid="t8zmq" }의 결론은 $f_n$과 $f$가 많이 다른 점들의 집합의 measure가 작다는 것을 포함한다. 이 성질만을 남긴 것이 다음의 정의이다.

::: 정의 8
Measurable function $f_n,f:X\rightarrow\mathbb{C}$에 대하여, 임의의 $\varepsilon>0$마다

$$\lim_{n\rightarrow\infty}\mu(\{x\in X\mid\lvert f_n(x)-f(x)\rvert>\varepsilon\})=0$$

일 때 $(f_n)$이 $f$로 *converge in measure*한다고 한다.
:::

::: 명제 9
Measurable function $f_n,f:X\rightarrow\mathbb{C}$에 대하여 다음이 성립한다.

1. $1\leq p\leq\infty$이고 $\lVert f_n-f\rVert_p\rightarrow 0$이면 $(f_n)$은 $f$로 converge in measure한다.
2. $\mu(X)<\infty$이고 a.e. $f_n\rightarrow f$이면 $(f_n)$은 $f$로 converge in measure한다.
3. $(f_n)$이 $f$로 converge in measure하면, a.e. $f_{n_i}\rightarrow f$인 부분수열 $(f_{n_i})$가 존재한다.
:::
::: 증명
1. $p=\infty$이면 $\lVert f_n-f\rVert_\infty<\varepsilon$인 $n$에 대하여 $\mu(\{\lvert f_n-f\rvert>\varepsilon\})=0$이다. $p<\infty$이면 $\lvert f_n-f\rvert>\varepsilon$인 집합 위에서 $\lvert f_n-f\rvert^p>\varepsilon^p$이므로

    $$\mu(\{x\mid\lvert f_n(x)-f(x)\rvert>\varepsilon\})\leq\frac{1}{\varepsilon^p}\int_X\lvert f_n-f\rvert^p\dd{\mu}\rightarrow 0$$

    이다.
2. $\varepsilon,\delta>0$이라 하자. [정리 6](#thm6){: data-lid="rtwwe" }에 의해 $\mu(X\setminus E)<\delta$이고 $E$에서 $f_n\rightarrow f$가 균등수렴하는 $E$가 존재한다. 충분히 큰 모든 $n$에 대하여 $E$에서 $\lvert f_n-f\rvert\leq\varepsilon$이므로 $\mu(\{\lvert f_n-f\rvert>\varepsilon\})<\delta$이다.
3. $n_1<n_2<\cdots$를

    $$E_i=\left\{x\mid\lvert f_{n_i}(x)-f(x)\rvert>2^{-i}\right\},\qquad\mu(E_i)<2^{-i}$$

    이도록 택하자. $\sum\mu(E_i)<\infty$이므로 a.e. $x$는 유한개의 $E_i$에만 속하고 ([§적분과 수렴정리, §§Almost everywhere](/ko/math/real_analysis/lebesgue_integration#almost-everywhere){: data-lid="o0e9t" }), 이러한 $x$에 대하여 $i$가 충분히 크면 $\lvert f_{n_i}(x)-f(x)\rvert\leq 2^{-i}$이다.
:::

셋째 결과에 의해 $(f_n)$이 $f$와 $h$로 모두 converge in measure하면, 공통의 부분수열을 택하여 a.e. $f=h$임을 안다. $(f_n)$이 $f$로 균등수렴하면 a.e. 점별수렴하고, 충분히 큰 $n$에 대하여 [정의 8](#def8){: data-lid="wc6yl" }의 집합이 공집합이므로 $\mu(X)$에 관계없이 converge in measure한다. $\mu(X)<\infty$이면 $\lVert f_n-f\rVert_p\leq\mu(X)^{1/p}\sup\lvert f_n-f\rvert$이므로 $L^p$에서도 수렴한다. $1\leq p<\infty$일 때 이 관계들을 모으면 다음의 그림이 된다. 부분수열이라 적힌 arrow는 부분수열로 옮긴 뒤에 성립하는 함의이고, 대각선은 모든 $n$에 대하여 a.e. $\lvert f_n\rvert\leq g$인 $g\in L^p(\mu)$가 존재할 때의 함의이다. 이때 a.e. $\lvert f\rvert\leq g$이므로, $\lvert f_n-f\rvert^p\leq(2g)^p$에 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="ze4wm" }를 적용하면 된다.

{% diagram Math/Real_Analysis/Modes_of_Convergence-1.svg width="28.88em" alt="네 가지 수렴 사이의 함의" %}

다음 예시는 arrow에 붙은 조건이 모두 필요하다는 것과, $L^p$에서의 수렴이 a.e. 점별수렴을, convergence in measure가 $L^p$에서의 수렴을 보장하지 않는다는 것을 보여준다.

::: 예시 10
$1\leq p<\infty$라 하고 Lebesgue measure를 생각하자.

1. 자연수 $n$을 $n=2^j+r$ ($j\geq 0$, $0\leq r<2^j$)로 유일하게 쓰고, $[0,1]$에서

    $$f_n=\chi_{[r2^{-j},(r+1)2^{-j}]}$$

    으로 정의하자. $\lVert f_n\rVert_p=2^{-j/p}\rightarrow 0$이므로 $(f_n)$은 $0$으로 $L^p$에서 수렴하고 converge in measure한다. 그러나 각각의 $j$에 대하여 $[r2^{-j},(r+1)2^{-j}]$들은 $[0,1]$을 덮으므로 모든 $x\in[0,1]$에 대하여 $f_n(x)=1$인 $n$이 무한히 많다. 또 $j\geq 2$이면 $x$를 포함하는 구간은 많아야 두 개이므로 $f_n(x)=0$인 $n$도 무한히 많다. 따라서 $(f_n(x))$는 어떤 점에서도 수렴하지 않는다. 부분수열 $f_{2^j}=\chi_{[0,2^{-j}]}$는 a.e. $0$으로 수렴한다.

    {% diagram Math/Real_Analysis/Modes_of_Convergence-2.svg width="35.10em" alt="j마다 [0, 1]을 덮는 f_n의 구간들과 고정된 점 x" %}

2. $[0,1]$에서 $g_n=n^{1/p}\chi_{(0,1/n)}$이라 하자. $(g_n)$은 모든 점에서 $0$으로 수렴하고 converge in measure하지만 $\lVert g_n\rVert_p=1$이다. $1\leq r<p$이면 $\lVert g_n\rVert_r=n^{1/p-1/r}\rightarrow 0$이므로, $L^r$에서의 수렴은 더 큰 지수의 $L^p$에서의 수렴을 보장하지 않는다.
3. $\mathbb{R}$에서 $h_n=n^{-1/p}\chi_{[0,n]}$이라 하자. $(h_n)$은 $0$으로 균등수렴하지만 $\lVert h_n\rVert_p=1$이다.
4. $\mathbb{R}$에서 $\chi_{[n,n+1)}$은 모든 점에서 $0$으로 수렴하지만, $\mu(\{\chi_{[n,n+1)}>1/2\})=1$이므로 converge in measure하지 않는다.
:::

[명제 9](#prop9){: data-lid="puff0" }의 셋째 결과를 이용하면 a.e. 점별수렴에 대한 정리를 convergence in measure에 대한 정리로 옮길 수 있다.

::: 따름정리 11
$1\leq p<\infty$라 하자. Measurable function $f_n:X\rightarrow\mathbb{C}$들이 $f$로 converge in measure하고, 모든 $n$에 대하여 a.e. $\lvert f_n\rvert\leq g$인 음이 아닌 함수 $g\in L^p(\mu)$가 존재하면, $f\in L^p(\mu)$이고 $\lVert f_n-f\rVert_p\rightarrow 0$이다.
:::
::: 증명
[명제 9](#prop9){: data-lid="6y3gs" }의 셋째 결과에 의해 $f$는 $(f_n)$의 어떤 부분수열의 a.e. 점별극한이므로 a.e. $\lvert f\rvert\leq g$이고 $f\in L^p(\mu)$이다. $\lVert f_n-f\rVert_p\rightarrow 0$이 아니라면, 어떤 $\delta>0$과 부분수열 $(f_{n_i})$가 존재하여 모든 $i$에 대하여 $\lVert f_{n_i}-f\rVert_p\geq\delta$이다. $(f_{n_i})$도 $f$로 converge in measure하므로 다시 부분수열로 옮겨 a.e. $f_{n_i}\rightarrow f$라 가정할 수 있다. 그럼 $\lvert f_{n_i}-f\rvert^p\leq(2g)^p$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="fazw8" }에 의해 $\lVert f_{n_i}-f\rVert_p\rightarrow 0$이고, 이는 모순이다.
:::

[예시 10](#ex10){: data-lid="fbn32" }의 $g_n$과 $h_n$에서는 극한함수의 norm이 $0$인데도 $\lVert g_n\rVert_p$와 $\lVert h_n\rVert_p$가 $0$으로 수렴하지 않는다. 다음 명제에 의해, a.e. 점별수렴하는 함수열이 $L^p$에서 수렴하지 않는 것은 언제나 norm에서 드러난다.

::: 명제 12
$1\leq p<\infty$이고 $f_n,f\in L^p(\mu)$라 하자. A.e. $f_n\rightarrow f$이고 $\lVert f_n\rVert_p\rightarrow\lVert f\rVert_p$이면 $\lVert f_n-f\rVert_p\rightarrow 0$이다.
:::
::: 증명
$\lvert f_n-f\rvert^p\leq 2^p\max(\lvert f_n\rvert,\lvert f\rvert)^p\leq 2^p(\lvert f_n\rvert^p+\lvert f\rvert^p)$이므로

$$u_n=2^p(\lvert f_n\rvert^p+\lvert f\rvert^p)-\lvert f_n-f\rvert^p$$

은 음이 아닌 함수이고, a.e. $u_n\rightarrow 2^{p+1}\lvert f\rvert^p$이다. [§적분과 수렴정리, ⁋정리 7](/ko/math/real_analysis/lebesgue_integration#thm7){: data-lid="fbvis" }에 의해

$$2^{p+1}\lVert f\rVert_p^p\leq\liminf_{n\rightarrow\infty}\int_Xu_n\dd{\mu}=2^{p+1}\lVert f\rVert_p^p-\limsup_{n\rightarrow\infty}\lVert f_n-f\rVert_p^p$$

이고, $\lVert f\rVert_p<\infty$이므로 $\limsup\lVert f_n-f\rVert_p^p\leq 0$이다.
:::

$p=\infty$이면 이 명제는 성립하지 않는다. $[0,1]$에서 $f_n=\chi_{[1/n,1]}$ ($n\geq 2$)은 a.e. 상수함수 $1$로 수렴하고 $\lVert f_n\rVert_\infty=\lVert 1\rVert_\infty=1$이지만, 모든 $n$에 대하여 $\lVert f_n-1\rVert_\infty=1$이다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
