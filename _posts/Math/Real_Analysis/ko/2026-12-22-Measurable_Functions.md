---
title: "가측함수"
description: "Sigma-algebra와 Borel set을 정의하고 measurable function이 극한에 대해 닫혀 있음을 보인다. 이어서 simple function에 의한 근사, positive measure의 기본 성질과 completion을 다룬다."
excerpt: "Sigma-algebra, measurable function과 simple function 근사, positive measure와 completion"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/measurable_functions
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 1

published: false

---

Riemann 적분은 정의역을 작은 구간으로 나누고, 각 구간에서 함수의 supremum과 infimum을 비교하여 정의된다. ([\[해석학\] §Riemann 적분, ⁋정의 1](/ko/math/analysis/riemann_integral#def1){: data-lid="rxdtu" }) 유리수에서 $1$, 무리수에서 $0$인 함수는 어떤 구간에서도 두 값의 차이가 $1$이므로 Riemann integrable하지 않으며 ([\[해석학\] §Riemann 적분, ⁋예시 9](/ko/math/analysis/riemann_integral#ex9){: data-lid="7vpdi" }), 이 함수가 유한개의 점에서만 $0$이 아닌 함수들의 점별극한이라는 사실도 도움이 되지 않는다. Lebesgue의 방법은 정의역 대신 공역을 나누는 것이다. 함수 $f$의 값이 $[y_{i-1},y_i)$에 속하는 점들을 모은 집합 $E_i=f^{-1}([y_{i-1},y_i))$ 위에서는 $f$의 값이 정의상 거의 일정하므로, $E_i$의 크기 $\mu(E_i)$를 알기만 하면 $\sum y_{i-1}\mu(E_i)$가 적분의 근사가 된다. 이를 위해서는 구간보다 훨씬 복잡한 집합 $E_i$의 크기를 말할 수 있어야 한다. 이 글에서는 크기를 잴 집합들의 모임, 이로부터 정해지는 measurable function, 그리고 크기 자체를 차례로 정의한다.

{% diagram Math/Real_Analysis/Measurable_Functions-1.svg width="44.89em" alt="정의역을 나누는 방법과 공역을 나누어 얻는 집합 E_i" %}

## Sigma-algebra와 Borel 집합

크기를 잴 집합들의 모임은 집합의 기본적인 연산에 대해 닫혀 있어야 하고, 극한을 다루기 위해 countable한 합집합에 대해서도 닫혀 있어야 한다. 이 과목에서는 유한집합도 countable set에 포함시킨다.

::: 정의 1
집합 $X$의 subset들의 모임 $\mathcal{M}$이 다음 세 조건을 만족할 때 $\mathcal{M}$을 $X$ 위의 *$\sigma$-algebra*라 부른다.

1. $X\in\mathcal{M}$이다.
2. $A\in\mathcal{M}$이면 $X\setminus A\in\mathcal{M}$이다.
3. $A_1,A_2,\ldots\in\mathcal{M}$이면 $\bigcup_{n=1}^\infty A_n\in\mathcal{M}$이다.

이때 $(X,\mathcal{M})$을 *measurable space*, $\mathcal{M}$의 원소를 $X$의 *measurable set*이라 부른다.
:::

처음 두 조건에서 $\emptyset\in\mathcal{M}$이고, 셋째 조건에서 $A_{n+1}=A_{n+2}=\cdots=\emptyset$으로 두면 $\mathcal{M}$은 유한한 합집합에 대해서도 닫혀 있다. 또 [\[집합론\] §합집합과 교집합, ⁋명제 8](/ko/math/set_theory/union_and_intersection#prop8){: data-lid="6o7qi" }에 의하여 $\bigcap A_n=X\setminus\bigcup(X\setminus A_n)$이므로 $\mathcal{M}$은 countable한 교집합에 대해서 닫혀 있고, $A\setminus B=A\cap(X\setminus B)$이므로 차집합에 대해서도 닫혀 있다. $E\in\mathcal{M}$이면 $E$에 포함되는 $\mathcal{M}$의 원소들은 $E$ 위의 $\sigma$-algebra를 이루며, measurable set $E$는 언제나 이 방식으로 measurable space로 본다.

실제로 $\sigma$-algebra의 원소를 모두 나열하는 것은 대부분 불가능하고, 포함되어야 할 집합들을 먼저 정한 뒤 이들이 생성하는 $\sigma$-algebra를 생각한다.

::: 명제 2
$X$의 subset들의 임의의 모임 $\mathcal{F}$에 대하여, $\mathcal{F}$를 포함하는 $X$ 위의 가장 작은 $\sigma$-algebra $\sigma(\mathcal{F})$가 존재한다.
:::
::: 증명
$\mathcal{F}$를 포함하는 $\sigma$-algebra들의 모임을 $\Omega$라 하자. $\mathcal{P}(X)\in\Omega$이므로 $\Omega$는 공집합이 아니다. $\sigma(\mathcal{F})$를 $\Omega$의 모든 원소의 교집합으로 정의하자. $A_1,A_2,\ldots\in\sigma(\mathcal{F})$이면 각각의 $\mathcal{M}\in\Omega$에 대해 $A_n\in\mathcal{M}$이므로 $\bigcup A_n\in\mathcal{M}$이고, $\mathcal{M}$이 임의이므로 $\bigcup A_n\in\sigma(\mathcal{F})$이다. 나머지 두 조건도 같은 방식으로 확인되므로 $\sigma(\mathcal{F})$는 $\sigma$-algebra이고, 정의에 의해 $\mathcal{F}$를 포함하는 임의의 $\sigma$-algebra에 포함된다.
:::

::: 정의 3
위상공간 $X$의 열린집합들이 생성하는 $\sigma$-algebra를 $\mathcal{B}(X)$로 적고, 그 원소를 $X$의 *Borel set*이라 부른다.
:::

닫힌집합은 열린집합의 여집합이므로 Borel set이고, 열린집합들의 countable한 교집합과 닫힌집합들의 countable한 합집합도 그렇다. 앞의 것을 *$G_\delta$ set*, 뒤의 것을 *$F_\sigma$ set*이라 부른다. 가령 $\mathbb{Q}$는 한점집합들의 countable한 합집합이므로 $\mathbb{R}$의 $F_\sigma$ set이고, 무리수의 집합은 $G_\delta$ set이다.

$\mathbb{R}$의 임의의 열린집합은 그 안에 포함되는, 양 끝점이 유리수인 열린구간들의 합집합이다. 이는 유리수가 $\mathbb{R}$에서 dense이기 때문이며 ([\[해석학\] §실수의 완비성, ⁋정리 8](/ko/math/analysis/completeness_of_reals#thm8){: data-lid="eaj4v" }), 이러한 구간은 countable개뿐이므로 $\mathcal{B}(\mathbb{R})$은 열린구간들로 생성된다. 마찬가지로 $\mathbb{R}^k$의 열린집합은 끝점이 유리수인 열린구간 $k$개의 곱들의 countable한 합집합이다.

앞으로 supremum과 극한을 자유롭게 취하기 위해 $\pm\infty$를 값으로 허용한다. $\overline{\mathbb{R}}=[-\infty,\infty]$에는 $a,b\in\mathbb{R}$에 대한 $(a,b)$, $[-\infty,a)$, $(a,\infty]$ 꼴의 집합들을 base로 하는 위상을 주고 ([\[위상수학\] §위상공간의 기저, ⁋정의 1](/ko/math/topology/topological_bases#def1){: data-lid="lvcbd" }), $[0,\infty]$는 그 부분공간으로 본다. 여기에서도 $a,b$를 유리수로 제한하여도 되므로 $\overline{\mathbb{R}}$의 열린집합은 이러한 꼴의 집합들의 countable한 합집합이다. 그런데

$$[-\infty,a)=\bigcup_{n=1}^\infty\left(\overline{\mathbb{R}}\setminus(a-1/n,\infty]\right),\qquad (a,b)=[-\infty,b)\cap(a,\infty]$$

이므로 $\mathcal{B}(\overline{\mathbb{R}})$은 $(a,\infty]$ 꼴의 집합들만으로 생성된다.

## Measurable function

도입에서 보았듯 $f$를 적분하려면 $f^{-1}([y_{i-1},y_i))$ 꼴의 집합이 measurable set이어야 한다. 연속함수의 정의를 본떠 다음과 같이 정의한다.

::: 정의 4
Measurable space $(X,\mathcal{M})$과 위상공간 $Y$에 대하여, 함수 $f:X\rightarrow Y$가 *measurable function*이라는 것은 $Y$의 임의의 열린집합 $V$에 대하여 $f^{-1}(V)\in\mathcal{M}$인 것이다. $X$가 위상공간이고 $\mathcal{M}=\mathcal{B}(X)$일 때에는 $f$를 *Borel function*이라 부른다.
:::

모든 연속함수는 Borel function이다. 또 $X$의 subset $E$에 대하여 $E$에서 $1$, $E$ 밖에서 $0$인 함수를 $E$의 *특성함수<sub>characteristic function</sub>*라 부르고 $\chi_E$로 적으면, $\chi_E$에 의한 열린집합의 preimage는 $\emptyset,E,X\setminus E,X$ 중 하나이므로 $\chi_E$가 measurable function인 것은 $E$가 measurable set인 것과 동치이다.

Preimage는 여집합과 합집합을 보존하므로, 열린집합에 대한 조건으로부터 훨씬 많은 집합의 preimage를 통제할 수 있다.

::: 명제 5
Measurable space $(X,\mathcal{M})$과 위상공간 $Y$, 함수 $f:X\rightarrow Y$에 대하여 다음이 성립한다.

1. $\mathcal{C}$가 $\mathcal{B}(Y)$를 생성하는 모임이고 모든 $C\in\mathcal{C}$에 대하여 $f^{-1}(C)\in\mathcal{M}$이면, 임의의 $B\in\mathcal{B}(Y)$에 대하여 $f^{-1}(B)\in\mathcal{M}$이다. 특히 $f$는 measurable function이다.
2. $Y=\overline{\mathbb{R}}$일 때, 모든 $a\in\mathbb{R}$에 대하여 $f^{-1}((a,\infty])\in\mathcal{M}$이면 $f$는 measurable function이다.
3. $f$가 measurable function이고 $g:Y\rightarrow Z$가 위상공간 $Z$로의 Borel function이면 $g\circ f$는 measurable function이다.
:::
::: 증명
1. $\mathcal{N}=\{B\subseteq Y\mid f^{-1}(B)\in\mathcal{M}\}$이라 하자. 다음의 식

    $$f^{-1}(Y)=X,\qquad f^{-1}(Y\setminus B)=X\setminus f^{-1}(B),\qquad f^{-1}\left(\bigcup_n B_n\right)=\bigcup_n f^{-1}(B_n)$$

    에 의하여 $\mathcal{N}$은 $Y$ 위의 $\sigma$-algebra이다. 가정에 의해 $\mathcal{C}\subseteq\mathcal{N}$이므로 $\mathcal{B}(Y)=\sigma(\mathcal{C})\subseteq\mathcal{N}$이다.
2. $(a,\infty]$ 꼴의 집합들이 $\mathcal{B}(\overline{\mathbb{R}})$을 생성하므로 첫째 결과에 의해 성립한다.
3. $Z$의 열린집합 $V$에 대하여 $g^{-1}(V)\in\mathcal{B}(Y)$이고, 첫째 결과를 $Y$의 열린집합들의 모임 $\mathcal{C}$에 적용하면 $(g\circ f)^{-1}(V)=f^{-1}(g^{-1}(V))\in\mathcal{M}$이다.
:::

두 measurable function을 결합하는 데에는 다음이 기본적이다.

::: 명제 6
Measurable function $u,v:X\rightarrow\mathbb{R}$과 연속함수 $\Phi:\mathbb{R}^2\rightarrow Y$에 대하여, 함수 $x\mapsto\Phi(u(x),v(x))$는 measurable function이다.
:::
::: 증명
$h(x)=(u(x),v(x))$로 두면 [명제 5](#prop5){: data-lid="20wq7" }의 셋째 결과에 의해 $h:X\rightarrow\mathbb{R}^2$가 measurable function임을 보이면 충분하다. 열린구간 $I,J$에 대하여 $h^{-1}(I\times J)=u^{-1}(I)\cap v^{-1}(J)$는 measurable set이다. $\mathbb{R}^2$의 임의의 열린집합은 $I\times J$ 꼴의 집합들의 countable한 합집합이므로 그 preimage도 measurable set이다.
:::

::: 따름정리 7
Measurable space $X$에 대하여 다음이 성립한다.

1. $u,v:X\rightarrow\mathbb{R}$에 대하여, $f=u+iv$가 $\mathbb{C}$로의 measurable function인 것은 $u,v$가 모두 measurable function인 것과 동치이다.
2. $f,g:X\rightarrow\mathbb{C}$가 measurable function이면 $f+g$, $fg$, $\lvert f\rvert$도 그러하다.
3. $f:X\rightarrow\mathbb{C}$가 measurable function이면 $\lvert\alpha\rvert=1$이고 $f=\alpha\lvert f\rvert$인 measurable function $\alpha:X\rightarrow\mathbb{C}$가 존재한다.
:::
::: 증명
1. $u,v$가 measurable function이면 [명제 6](#prop6){: data-lid="j275a" }을 $\Phi(s,t)=s+it$에 적용한다. 거꾸로 $f$가 measurable function이면 $u,v$는 $f$와 연속함수 $\operatorname{Re},\operatorname{Im}$의 합성이므로 [명제 5](#prop5){: data-lid="0deas" }의 셋째 결과에 의해 measurable function이다.
2. $f,g$가 real-valued인 경우 [명제 6](#prop6){: data-lid="r3mlr" }을 $\Phi(s,t)=s+t$와 $\Phi(s,t)=st$에 적용하면 된다. 일반적인 경우는 실수부와 허수부로 나누어 첫째 결과를 적용한다. $\lvert f\rvert$는 $f$와 연속함수 $z\mapsto\lvert z\rvert$의 합성이다.
3. $E=\{x\mid f(x)=0\}$은 닫힌집합 $\{0\}$의 preimage이므로 measurable set이다. $f+\chi_E$는 $Y=\mathbb{C}\setminus\{0\}$에 값을 갖는 measurable function이고, $\varphi(z)=z/\lvert z\rvert$는 $Y$에서 연속이므로 $\alpha=\varphi\circ(f+\chi_E)$는 measurable function이다. $x\in E$이면 $\alpha(x)=1$이고 $f(x)=0$이며, $x\notin E$이면 $\alpha(x)=f(x)/\lvert f(x)\rvert$이므로 어느 경우에나 $f=\alpha\lvert f\rvert$이다.
:::

연속함수와 달리 measurable function은 점별극한에 대해 닫혀 있다. $\overline{\mathbb{R}}$의 수열 $(a_n)$에 대해서도 상극한과 하극한을

$$\limsup_{n\rightarrow\infty}a_n=\inf_{n\geq 1}\sup_{k\geq n}a_k,\qquad\liminf_{n\rightarrow\infty}a_n=\sup_{n\geq 1}\inf_{k\geq n}a_k$$

로 정의한다. 실수열의 경우는 [\[해석학\] §상극한과 하극한, ⁋정의 1](/ko/math/analysis/limsup_and_liminf#def1){: data-lid="pke0y" }과 같고, $(a_n)$이 $\overline{\mathbb{R}}$에서 $L$로 수렴하는 것이 두 값이 모두 $L$인 것과 동치라는 [\[해석학\] §상극한과 하극한, ⁋정리 5](/ko/math/analysis/limsup_and_liminf#thm5){: data-lid="tnhny" }도 같은 논증으로 성립한다. 함수열에 대한 $\sup f_n$, $\limsup f_n$ 등은 점마다 취한 값으로 정의한다.

::: 명제 8
Measurable function $f_n:X\rightarrow\overline{\mathbb{R}}$ ($n=1,2,\ldots$)에 대하여 $\sup_n f_n$, $\inf_n f_n$, $\limsup_n f_n$, $\liminf_n f_n$은 모두 measurable function이다. 특히 $\overline{\mathbb{R}}$ 또는 $\mathbb{C}$에 값을 갖는 measurable function들의 점별극한은 measurable function이다.
:::
::: 증명
$g=\sup_n f_n$이라 하면 임의의 $a\in\mathbb{R}$에 대하여

$$g^{-1}((a,\infty])=\bigcup_{n=1}^\infty f_n^{-1}((a,\infty])$$

이므로 [명제 5](#prop5){: data-lid="qya71" }의 둘째 결과에 의해 $g$는 measurable function이다. $t\mapsto-t$는 $\overline{\mathbb{R}}$에서 연속이므로 $\inf_n f_n=-\sup_n(-f_n)$도 measurable function이고, 상극한과 하극한은 이 두 연산을 이어서 취한 것이다. $\overline{\mathbb{R}}$에 값을 갖는 함수열의 점별극한은 상극한과 같고, $\mathbb{C}$에 값을 갖는 경우에는 실수부와 허수부에 각각 적용한 뒤 [따름정리 7](#cor7){: data-lid="78wzy" }을 쓴다.
:::

특히 measurable function $f,g:X\rightarrow\overline{\mathbb{R}}$에 대하여 $\max(f,g)$, $\min(f,g)$가 measurable function이고, 따라서 $f$의 *positive part* $f^+=\max(f,0)$과 *negative part* $f^-=-\min(f,0)$도 그러하다. 이들은 $f=f^+-f^-$와 $\lvert f\rvert=f^++f^-$를 만족한다. 또 measurable function $f_n:X\rightarrow\mathbb{C}$에 대하여 $(f_n(x))$가 수렴하는 점 $x$들의 집합은 Cauchy 조건을 풀어 쓴

$$\bigcap_{j=1}^\infty\bigcup_{N=1}^\infty\bigcap_{m,n\geq N}\left\{x\mid\lvert f_n(x)-f_m(x)\rvert<1/j\right\}$$

이므로 measurable set이다.

[명제 8](#prop8){: data-lid="yfxrg" }에서 함수들이 countable개라는 조건은 빠질 수 없다.

::: 예시 9
$X=\mathbb{R}$에서 countable set이거나 그 여집합이 countable set인 subset들의 모임을 $\mathcal{M}$이라 하자. $A_1,A_2,\ldots\in\mathcal{M}$이 모두 countable set이면 $\bigcup A_n$도 countable set이고, 어떤 $A_m$의 여집합이 countable set이면 $\bigcup A_n$의 여집합은 $X\setminus A_m$에 포함되므로 countable set이다. 따라서 $\mathcal{M}$은 $\sigma$-algebra이다.

이제 $E=(0,\infty)$라 하고 각각의 $t\in E$에 대하여 $f_t=\chi_{\{t\}}$라 하자. $\{t\}\in\mathcal{M}$이므로 $f_t$는 모두 measurable function이고, $\sup_{t\in E}f_t=\chi_E$이다. 그런데 $E$와 그 여집합 $(-\infty,0]$은 모두 uncountable이므로 $E\notin\mathcal{M}$이고, 따라서 $\chi_E$는 measurable function이 아니다.
:::

## Simple function에 의한 근사

도입에서 언급한 근사합 $\sum y_{i-1}\mu(E_i)$는 $E_i$에서 값이 $y_{i-1}$인 함수의 적분으로 볼 수 있다. 유한개의 값만을 갖는 이러한 함수들이 적분 이론의 출발점이 된다.

::: 정의 10
Measurable space $X$ 위의 복소함수 $s$가 유한개의 값만을 가질 때 $s$를 *simple function*이라 부른다.
:::

$s$가 갖는 서로 다른 값을 $a_1,\ldots,a_n$이라 하고 $A_i=s^{-1}(\{a_i\})$로 두면 $A_1,\ldots,A_n$은 $X$의 분할이고

$$s=\sum_{i=1}^n a_i\chi_{A_i}$$

이다. $s$가 measurable function인 것은 모든 $A_i$가 measurable set인 것과 동치이다. $\infty$는 simple function의 값으로 허용하지 않는다.

::: 정리 11
Measurable space $X$에 대하여 다음이 성립한다.

1. Measurable function $f:X\rightarrow[0,\infty]$에 대하여, simple measurable function들의 열 $(s_n)$이 존재하여 $0\leq s_1\leq s_2\leq\cdots\leq f$이고 모든 $x\in X$에서 $s_n(x)\rightarrow f(x)$이다. $f$가 bounded인 임의의 subset 위에서 이 수렴은 균등수렴이다.
2. Measurable function $f:X\rightarrow\mathbb{C}$에 대하여, simple measurable function들의 열 $(s_n)$이 존재하여 $0\leq\lvert s_1\rvert\leq\lvert s_2\rvert\leq\cdots\leq\lvert f\rvert$이고 모든 $x\in X$에서 $s_n(x)\rightarrow f(x)$이다. $f$가 bounded인 임의의 subset 위에서 이 수렴은 균등수렴이다.
:::
::: 증명
1. $t\in[0,\infty)$에 대하여 $t$ 이하의 가장 큰 정수를 $\lfloor t\rfloor$로 적고, $\varphi_n:[0,\infty]\rightarrow[0,\infty)$를

    $$\varphi_n(t)=\begin{cases}2^{-n}\lfloor 2^nt\rfloor&\text{if $0\leq t<n$}\\ n&\text{if $n\leq t\leq\infty$}\end{cases}$$

    로 정의하자. $\varphi_n$은 유한개의 값을 가지며, 각각의 값의 preimage는 구간이므로 Borel function이다. 따라서 $s_n=\varphi_n\circ f$는 simple measurable function이다. 정의에 의해 $\varphi_n(t)\leq t$이고, $t<n$이면 $t-2^{-n}<\varphi_n(t)$이다.

    $\varphi_n\leq\varphi_{n+1}$을 확인하자. $t<n$이면 $2\lfloor 2^nt\rfloor$는 $2^{n+1}t$ 이하의 정수이므로 $2\lfloor 2^nt\rfloor\leq\lfloor 2^{n+1}t\rfloor$이고, 양변을 $2^{n+1}$로 나누면 된다. $n\leq t<n+1$이면 $2^{n+1}n$이 $2^{n+1}t$ 이하의 정수이므로 $\varphi_{n+1}(t)\geq n=\varphi_n(t)$이고, $t\geq n+1$이면 $\varphi_{n+1}(t)=n+1>\varphi_n(t)$이다.

    $f(x)<\infty$이면 $n>f(x)$일 때 $0\leq f(x)-s_n(x)<2^{-n}$이고, $f(x)=\infty$이면 $s_n(x)=n\rightarrow\infty$이다. 또 subset $S$ 위에서 $f\leq M$이면 $n>M$인 모든 $n$과 $x\in S$에 대하여 $0\leq f(x)-s_n(x)<2^{-n}$이므로 $S$ 위에서 수렴은 균등수렴이다.
2. $f=u+iv$라 하고 $u^+,u^-,v^+,v^-$에 첫째 결과를 적용하여 얻은 열을 각각 $(a_n),(b_n),(c_n),(d_n)$이라 하자. $s_n=(a_n-b_n)+i(c_n-d_n)$은 simple measurable function이고 $f$로 점별수렴하며, $f$가 bounded인 subset 위에서는 네 함수가 모두 bounded이므로 균등수렴한다. 각 점에서 $u^+$와 $u^-$ 중 하나는 $0$이므로 $a_n$과 $b_n$ 중 하나도 $0$이고, 따라서 $\lvert a_n-b_n\rvert=a_n+b_n$이다. 허수부도 마찬가지이므로

    $$\lvert s_n\rvert^2=(a_n+b_n)^2+(c_n+d_n)^2\leq(u^++u^-)^2+(v^++v^-)^2=\lvert f\rvert^2$$

    이고, 가운데 식은 $n$에 대해 증가한다.
:::

정리의 구성에서 $n$이 하나 커질 때마다 공역의 눈금은 절반으로 촘촘해지고 자르는 높이는 $1$만큼 올라간다. 아래 그림은 $s_1$과 $s_2$를 나타낸 것이다.

{% diagram Math/Real_Analysis/Measurable_Functions-2.svg width="37.07em" alt="함수 f와 이를 아래에서 근사하는 simple function s_1, s_2" %}

앞으로 $[0,\infty]$에서의 연산은 $a+\infty=\infty$, $0<a\leq\infty$일 때 $a\cdot\infty=\infty$, 그리고 $0\cdot\infty=0$으로 약속한다. 이 약속 아래에서 $[0,\infty]$의 덧셈과 곱셈은 교환법칙, 결합법칙, 분배법칙을 만족하며, $0\leq a_1\leq a_2\leq\cdots$이고 $0\leq b_1\leq b_2\leq\cdots$일 때 $a_n\rightarrow a$, $b_n\rightarrow b$이면 $a_n+b_n\rightarrow a+b$, $a_nb_n\rightarrow ab$이다. 따라서 [정리 11](#thm11){: data-lid="itnp0" }과 [명제 8](#prop8){: data-lid="kbqfb" }에 의해 $[0,\infty]$에 값을 갖는 두 measurable function의 합과 곱은 다시 measurable function이다.

## Positive measure

::: 정의 12
Measurable space $(X,\mathcal{M})$에 대하여, 함수 $\mu:\mathcal{M}\rightarrow[0,\infty]$가 *positive measure*, 또는 간단히 *measure*라는 것은 $\mu(A)<\infty$인 $A\in\mathcal{M}$이 적어도 하나 존재하고, $\mathcal{M}$의 서로소인 원소들의 임의의 열 $(A_n)$에 대하여 다음의 *countable additivity*

$$\mu\left(\bigcup_{n=1}^\infty A_n\right)=\sum_{n=1}^\infty\mu(A_n)$$

가 성립하는 것이다. 이때 $(X,\mathcal{M},\mu)$를 *measure space*라 부른다.
:::

$\mu(X)<\infty$일 때 $\mu$를 *finite measure*라 부르고, $\mu(X_n)<\infty$인 $X_1,X_2,\ldots\in\mathcal{M}$이 존재하여 $X=\bigcup X_n$일 때 $\mu$를 *$\sigma$-finite measure*라 부른다. 위상공간 $X$에 대하여 $\mathcal{B}(X)$ 위에 정의된 measure는 *Borel measure*라 부른다.

임의의 집합 $X$에 대하여 $\mathcal{M}=\mathcal{P}(X)$로 두고, 유한집합 $E$의 원소의 개수를 $\mu(E)$로, 무한집합 $E$에 대해서는 $\mu(E)=\infty$로 정의하면 measure를 얻는다. 이를 *counting measure*라 부른다. 또 $x_0\in X$를 고정하고 $x_0\in E$이면 $\delta_{x_0}(E)=1$, 그렇지 않으면 $\delta_{x_0}(E)=0$으로 정의한 것도 measure이며, 이를 *Dirac measure*라 부른다. 구간의 길이를 확장하는 $\mathbb{R}$ 위의 measure가 존재한다는 것은 이들과 달리 자명하지 않다.

::: 명제 13
Measure space $(X,\mathcal{M},\mu)$에 대하여 다음이 성립한다. 아래에 등장하는 집합은 모두 $\mathcal{M}$의 원소이다.

1. $\mu(\emptyset)=0$이고, 서로소인 $A_1,\ldots,A_n$에 대하여 $\mu(A_1\cup\cdots\cup A_n)=\mu(A_1)+\cdots+\mu(A_n)$이다.
2. $A\subseteq B$이면 $\mu(A)\leq\mu(B)$이고, 여기에 $\mu(A)<\infty$이면 $\mu(B\setminus A)=\mu(B)-\mu(A)$이다.
3. $A_1\subseteq A_2\subseteq\cdots$이고 $A=\bigcup A_n$이면 $\mu(A_n)\rightarrow\mu(A)$이다.
4. $A_1\supseteq A_2\supseteq\cdots$이고 $A=\bigcap A_n$이며 $\mu(A_1)<\infty$이면 $\mu(A_n)\rightarrow\mu(A)$이다.
5. 임의의 열 $(A_n)$에 대하여 $\mu(\bigcup A_n)\leq\sum\mu(A_n)$이다.
:::
::: 증명
1. $\mu(A)<\infty$인 $A$를 택하고 $A_1=A$, $A_2=A_3=\cdots=\emptyset$에 countable additivity를 적용하면 $\mu(A)=\mu(A)+\sum_{n\geq 2}\mu(\emptyset)$이므로 $\mu(\emptyset)=0$이다. 유한개의 집합에 대한 주장은 $A_{n+1}=A_{n+2}=\cdots=\emptyset$으로 두면 얻어진다.
2. $B=A\cup(B\setminus A)$는 서로소인 합집합이므로 $\mu(B)=\mu(A)+\mu(B\setminus A)\geq\mu(A)$이다. $\mu(A)<\infty$이면 이를 이항할 수 있다.
3. $B_1=A_1$, $B_n=A_n\setminus A_{n-1}$로 두면 $B_n$들은 서로소이고 $A_n=B_1\cup\cdots\cup B_n$, $A=\bigcup B_n$이다. 따라서 $\mu(A_n)=\sum_{i=1}^n\mu(B_i)\rightarrow\sum_{i=1}^\infty\mu(B_i)=\mu(A)$이다.
4. $C_n=A_1\setminus A_n$으로 두면 $C_1\subseteq C_2\subseteq\cdots$이고 $\bigcup C_n=A_1\setminus A$이다. 둘째 결과와 셋째 결과에 의해

    $$\mu(A_1)-\mu(A)=\mu(A_1\setminus A)=\lim_{n\rightarrow\infty}\mu(C_n)=\mu(A_1)-\lim_{n\rightarrow\infty}\mu(A_n)$$

    이고, $\mu(A_1)<\infty$이므로 이로부터 원하는 결과를 얻는다.
5. $B_1=A_1$, $B_n=A_n\setminus(A_1\cup\cdots\cup A_{n-1})$로 두면 $B_n$들은 서로소이고 $\bigcup B_n=\bigcup A_n$이며 $B_n\subseteq A_n$이다. 따라서 $\mu(\bigcup A_n)=\sum\mu(B_n)\leq\sum\mu(A_n)$이다.
:::

넷째 결과의 가정 $\mu(A_1)<\infty$는 빠질 수 없다.

::: 예시 14
$\mathbb{N}$ 위의 counting measure $\mu$와 $A_n=\{n,n+1,n+2,\ldots\}$를 생각하자. $A_1\supseteq A_2\supseteq\cdots$이고 모든 $n$에 대하여 $\mu(A_n)=\infty$이지만, $\bigcap A_n=\emptyset$이므로 $\mu(\bigcap A_n)=0$이다.
:::

## Completion

Measure가 $0$인 집합은 적분에 영향을 주지 않으므로 그 subset도 무시할 수 있어야 한다. 그러나 measure가 $0$인 집합의 subset이 $\mathcal{M}$에 속한다는 보장은 없다. $E\in\mathcal{M}$이고 $\mu(E)=0$이면 $E$의 모든 subset이 $\mathcal{M}$에 속할 때 $\mu$를 *complete measure*라 부른다. 다음 정리에 의해 임의의 measure는 complete measure로 확장된다.

::: 정리 15
Measure space $(X,\mathcal{M},\mu)$에 대하여, $A\subseteq E\subseteq B$이고 $\mu(B\setminus A)=0$인 $A,B\in\mathcal{M}$이 존재하는 $E\subseteq X$들의 모임을 $\mathcal{M}^\ast$라 하고, 이때 $\mu^\ast(E)=\mu(A)$로 정의하자. 그럼 $\mathcal{M}^\ast$는 $\mathcal{M}$을 포함하는 $\sigma$-algebra이고, $\mu^\ast$는 $\mathcal{M}^\ast$ 위에 잘 정의된, $\mu$를 확장하는 complete measure이다.
:::
::: 증명
먼저 $\mu^\ast$가 잘 정의됨을 보이자. $A\subseteq E\subseteq B$, $A'\subseteq E\subseteq B'$이고 $\mu(B\setminus A)=\mu(B'\setminus A')=0$이라 하면, $A\setminus A'\subseteq E\setminus A'\subseteq B'\setminus A'$이므로 $\mu(A\setminus A')=0$이고 $\mu(A)=\mu(A\cap A')$이다. $A$와 $A'$의 역할을 바꾸면 $\mu(A')=\mu(A\cap A')$이므로 $\mu(A)=\mu(A')$이다.

$E\in\mathcal{M}$이면 $A=B=E$로 둘 수 있으므로 $\mathcal{M}\subseteq\mathcal{M}^\ast$이고 $\mu^\ast$는 $\mu$의 확장이다. $A\subseteq E\subseteq B$이고 $\mu(B\setminus A)=0$이면 $X\setminus B\subseteq X\setminus E\subseteq X\setminus A$이고 $(X\setminus A)\setminus(X\setminus B)=B\setminus A$이므로 $X\setminus E\in\mathcal{M}^\ast$이다. 또 $A_n\subseteq E_n\subseteq B_n$이고 $\mu(B_n\setminus A_n)=0$이라 하고 $A=\bigcup A_n$, $E=\bigcup E_n$, $B=\bigcup B_n$으로 두면 $A\subseteq E\subseteq B$이고

$$B\setminus A\subseteq\bigcup_{n=1}^\infty(B_n\setminus A_n)$$

이므로 [명제 13](#prop13){: data-lid="6j86p" }의 다섯째 결과에 의해 $\mu(B\setminus A)=0$이다. 따라서 $E\in\mathcal{M}^\ast$이고 $\mathcal{M}^\ast$는 $\sigma$-algebra이다. 여기에서 $E_n$들이 서로소이면 $A_n$들도 서로소이므로 $\mu^\ast(E)=\mu(A)=\sum\mu(A_n)=\sum\mu^\ast(E_n)$이고, $\mu^\ast$는 measure이다.

마지막으로 $\mu^\ast(E)=0$이고 $A,B$가 위와 같다면 $\mu(B)=\mu(A)+\mu(B\setminus A)=0$이다. 임의의 $S\subseteq E$에 대하여 $\emptyset\subseteq S\subseteq B$이고 $\mu(B\setminus\emptyset)=0$이므로 $S\in\mathcal{M}^\ast$이다.
:::

$(X,\mathcal{M}^\ast,\mu^\ast)$를 $(X,\mathcal{M},\mu)$의 *completion*이라 부르고, 혼동의 여지가 없을 때에는 $\mu^\ast$도 $\mu$로 적는다. Completion으로 옮겨 가면 measurable function이 늘어나지만, 늘어난 함수는 measure가 $0$인 집합 위에서만 원래의 measurable function과 다르다.

::: 명제 16
$f$가 $\mathcal{M}^\ast$에 대한 measurable function이고 $[0,\infty]$ 또는 $\mathbb{C}$에 값을 갖는다 하자. 그럼 $\mathcal{M}$에 대한 measurable function $g$와 $\mu(N)=0$인 $N\in\mathcal{M}$이 존재하여 $X\setminus N$에서 $f=g$이다.
:::
::: 증명
$f:X\rightarrow[0,\infty]$인 경우를 먼저 보자. [정리 11](#thm11){: data-lid="rss55" }의 열 $(s_n)$을 택하고 $s_0=0$으로 두면 $s_n-s_{n-1}$은 음이 아닌 simple function이므로 특성함수들의 유한한 합으로 쓰인다. 따라서 상수 $c_i>0$과 $E_i\in\mathcal{M}^\ast$에 대하여

$$f=\sum_{n=1}^\infty(s_n-s_{n-1})=\sum_{i=1}^\infty c_i\chi_{E_i}$$

이다. $A_i\subseteq E_i\subseteq B_i$이고 $\mu(B_i\setminus A_i)=0$인 $A_i,B_i\in\mathcal{M}$을 택하고 $g=\sum_i c_i\chi_{A_i}$, $N=\bigcup_i(B_i\setminus A_i)$로 두자. $g$는 $\mathcal{M}$에 대한 measurable function들의 점별극한이므로 [명제 8](#prop8){: data-lid="1y72t" }에 의해 measurable function이고, $\mu(N)=0$이다. $x\notin N$이면 모든 $i$에 대하여 $\chi_{E_i}(x)=\chi_{A_i}(x)$이므로 $f(x)=g(x)$이다. 또 $0\leq g\leq f$이므로 $f$가 유한한 값만을 가지면 $g$도 그러하다.

$f$가 복소함수이면 실수부와 허수부의 positive part와 negative part에 위의 결과를 각각 적용하고, 얻어진 네 개의 $N$의 합집합을 택하면 된다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
