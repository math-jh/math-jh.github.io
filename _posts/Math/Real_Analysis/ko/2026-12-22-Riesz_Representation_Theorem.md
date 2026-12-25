---
title: "Riesz 표현정리"
description: "LCH space에서 compact support를 갖는 연속함수들 위의 positive linear functional이 적절한 regularity 조건으로 유일하게 결정되는 measure에 의한 적분임을 증명한다. 이어서 sigma-compact space에서의 regularity와 이것이 성립하지 않는 예를 다룬다."
excerpt: "LCH space 위의 Urysohn's lemma와 partition of unity, positive linear functional의 표현, Borel measure의 regularity"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/riesz_representation_theorem
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 3

published: false

---

위상공간 위의 연속함수를 적분하는 데에는 measure의 이론 전체가 필요하지 않은 경우가 많다. 가령 $\mathbb{R}$의 bounded interval 밖에서 $0$인 연속함수 $f$의 Riemann 적분 $\Lambda f$는 measure 없이도 정의되며, $f$에 대해 선형이고 $f\geq 0$이면 $\Lambda f\geq 0$이다. ([\[해석학\] §Riemann 적분, ⁋명제 12](/ko/math/analysis/riemann_integral#prop12){: data-lid="ga28p" }) 이 글에서는 이 두 성질만으로 measure가 결정됨을 보인다. 즉 LCH space 위에서 연속함수에 대한 적분의 형식적인 성질을 갖는 대상은 모두 어떤 measure에 의한 적분이며, 그 measure의 정의역은 모든 Borel set을 포함한다. LCH space의 정의는 [\[위상수학\] §국소 옹골공간과 일점 옹골화, ⁋정의 1](/ko/math/topology/locally_compact_spaces#def1){: data-lid="74xaw" }을 따른다.

## Compact support를 갖는 연속함수

위상공간 $X$ 위의 복소함수 $f$에 대하여, $f$의 support를 [\[위상수학\] §파라콤팩트 공간과 단위분할, §§단위분할의 존재](/ko/math/topology/paracompact_spaces#단위분할의-존재){: data-lid="i7bzz" }에서와 같이 $f(x)\neq 0$인 점들의 집합의 closure $\supp f$로 정의한다. $X$ 위의 연속인 복소함수 $f$ 중 $\supp f$가 compact인 것들의 모임을 $C_c(X)$로 적는다. $\supp(f+g)\subseteq\supp f\cup\supp g$이고 $\supp(fg)\subseteq\supp f$이므로 $C_c(X)$는 합과 곱에 대해 닫힌 복소벡터공간이다. 또 $f\in C_c(X)$의 image는 compact set $f(\supp f)$와 $\{0\}$의 합집합에 포함되므로 ([\[위상수학\] §옹골공간, ⁋명제 8](/ko/math/topology/compact_spaces#prop8){: data-lid="8zadv" }) $f$는 bounded function이다.

이 글에서 measure는 compact set과 열린집합 사이에 끼어 있는 함수들로부터 구성된다. Compact set $K$에 대하여 $f\in C_c(X)$가 $0\leq f\leq 1$이고 $K$ 위에서 $f=1$일 때

$$K\prec f$$

로 적고, 열린집합 $V$에 대하여 $f\in C_c(X)$가 $0\leq f\leq 1$이고 $\supp f\subseteq V$일 때

$$f\prec V$$

로 적는다. $K\prec f\prec V$는 두 조건이 모두 성립한다는 뜻이다. 이러한 함수가 충분히 많다는 것은 LCH space의 성질이다.

{% diagram Math/Real_Analysis/Riesz_Representation_Theorem-1.svg width="32.05em" alt="K ≺ f ≺ V인 함수 f의 그래프와 그 아래에 나란히 놓은 K, supp f, V" %}

::: 보조정리 1
LCH space $X$의 compact set $K$와 열린집합 $U$가 $K\subseteq U$를 만족하면, $K\subseteq V\subseteq\cl(V)\subseteq U$이고 $\cl(V)$가 compact인 열린집합 $V$가 존재한다.
:::
::: 증명
[\[위상수학\] §국소 옹골공간과 일점 옹골화, ⁋명제 2](/ko/math/topology/locally_compact_spaces#prop2){: data-lid="n13ab" }에 의하여 각각의 $x\in K$에 대해 $x\in W_x$, $\cl(W_x)\subseteq U$이고 $\cl(W_x)$가 compact인 열린집합 $W_x$가 존재한다. $K$가 compact이므로 유한개의 점 $x_1,\ldots,x_n$에 대하여 $K\subseteq V=W_{x_1}\cup\cdots\cup W_{x_n}$이고, $\cl(V)=\cl(W_{x_1})\cup\cdots\cup\cl(W_{x_n})$은 $U$에 포함되는 compact set이다.
:::

::: 정리 2 (Urysohn's lemma)
LCH space $X$의 compact set $K$와 열린집합 $V$가 $K\subseteq V$를 만족하면, $K\prec f\prec V$인 $f\in C_c(X)$가 존재한다.
:::
::: 증명
[보조정리 1](#lem1){: data-lid="a11at" }에 의하여 $K\subseteq W\subseteq\cl(W)\subseteq V$이고 $Y=\cl(W)$가 compact인 열린집합 $W$를 택하자. $Y$는 compact Hausdorff space이므로 normal space이고 ([\[위상수학\] §옹골공간, ⁋명제 7](/ko/math/topology/compact_spaces#prop7){: data-lid="77ry6" }), $Y\setminus W$와 $K$는 $Y$의 서로소인 닫힌집합이다. ([\[위상수학\] §옹골공간, ⁋따름정리 5](/ko/math/topology/compact_spaces#cor5){: data-lid="836dg" }) 따라서 [\[위상수학\] §Urysohn 보조정리와 Tietze 확장정리, ⁋정리 2](/ko/math/topology/urysohn_and_tietze#thm2){: data-lid="79fzb" }에 의해 $Y\setminus W$에서 $0$, $K$에서 $1$인 연속함수 $g:Y\rightarrow[0,1]$이 존재한다.

$f$를 $Y$에서 $g$, $X\setminus W$에서 $0$으로 정의하자. 두 정의는 공통부분 $Y\setminus W$에서 일치한다. $Y$와 $X\setminus W$는 $X$를 덮는 두 닫힌집합이고 $f$는 각각의 위에서 연속이므로, 닫힌집합의 $f$에 의한 preimage는 두 닫힌집합의 합집합이다. 따라서 $f$는 $X$에서 연속이다. $\supp f\subseteq\cl(W)\subseteq V$이고 $\cl(W)$가 compact이므로 $f\in C_c(X)$이며 $K\prec f\prec V$이다.
:::

여러 개의 열린집합으로 덮인 compact set 위에서 함수를 나누려면 partition of unity가 필요하다. LCH space는 paracompact가 아닐 수 있으므로 [\[위상수학\] §파라콤팩트 공간과 단위분할, ⁋정리 11](/ko/math/topology/paracompact_spaces#thm11){: data-lid="savy1" }을 $X$에 직접 적용할 수는 없지만, compact set 위에서는 다음이 성립한다.

::: 정리 3
LCH space $X$의 compact set $K$와 열린집합 $V_1,\ldots,V_n$이 $K\subseteq V_1\cup\cdots\cup V_n$을 만족하면, $h_i\prec V_i$ ($i=1,\ldots,n$)이고

$$0\leq\sum_{i=1}^n h_i\leq 1,\qquad K\text{ 위에서 }\sum_{i=1}^n h_i=1$$

인 $h_1,\ldots,h_n\in C_c(X)$가 존재한다.
:::
::: 증명
각각의 $x\in K$에 대하여 $x\in V_i$인 $i$를 택하고 한점집합 $\{x\}\subseteq V_i$에 [보조정리 1](#lem1){: data-lid="mnklr" }을 적용하면, $\cl(W_x)$가 compact이고 $V_i$에 포함되는 $x$의 열린근방 $W_x$를 얻는다. $K\subseteq W_{x_1}\cup\cdots\cup W_{x_m}$인 유한개의 점을 택하고, $\cl(W_{x_j})$들 중 $V_i$에 포함되는 것들의 합집합을 $H_i$라 하자. $H_i$는 $V_i$에 포함되는 compact set이므로 [정리 2](#thm2){: data-lid="xdy1k" }에 의해 $H_i\prec g_i\prec V_i$인 $g_i$가 존재한다. 이제

$$h_1=g_1,\quad h_2=(1-g_1)g_2,\quad\ldots,\quad h_n=(1-g_1)(1-g_2)\cdots(1-g_{n-1})g_n$$

으로 정의하면 $h_i\prec V_i$이고, 귀납적으로

$$h_1+\cdots+h_n=1-(1-g_1)(1-g_2)\cdots(1-g_n)$$

이다. 우변은 $0$ 이상 $1$ 이하이다. $x\in K$이면 $x$는 어떤 $H_i$에 속하여 $g_i(x)=1$이므로 우변은 $1$이다.
:::

[정리 3](#thm3){: data-lid="vbu01" }의 $h_1,\ldots,h_n$을 $V_1,\ldots,V_n$에 종속된 $K$ 위의 partition of unity라 부르기로 한다.

## Positive linear functional의 표현

::: 정의 4
LCH space $X$에 대하여, 선형사상 $\Lambda:C_c(X)\rightarrow\mathbb{C}$가 *positive linear functional*이라는 것은 $f\in C_c(X)$가 $f\geq 0$을 만족할 때마다 $\Lambda f\geq 0$인 것이다.
:::

여기에서 $f\geq 0$은 $f$가 음이 아닌 실숫값만을 갖는다는 뜻이다. Real-valued인 $f\in C_c(X)$는 $f^+,f^-\in C_c(X)$의 차이므로 $\Lambda f=\Lambda f^+-\Lambda f^-$는 실수이고, real-valued인 $f,g$가 $f\leq g$를 만족하면 $\Lambda g-\Lambda f=\Lambda(g-f)\geq 0$이므로 $\Lambda f\leq\Lambda g$이다.

$X$ 위의 Borel measure $\mu$가 모든 compact set $K$에 대하여 $\mu(K)<\infty$를 만족하면, $f\in C_c(X)$는 bounded이고 $\supp f$ 밖에서 $0$이므로 $L^1(\mu)$에 속한다. 따라서 $f\mapsto\int_X f\dd{\mu}$는 positive linear functional이다. 다음 정리에 의해 모든 positive linear functional은 이와 같이 얻어진다.

::: 정리 5 (Riesz representation theorem)
LCH space $X$와 positive linear functional $\Lambda:C_c(X)\rightarrow\mathbb{C}$에 대하여, $\mathcal{B}(X)$를 포함하는 $\sigma$-algebra $\mathcal{M}$과 $\mathcal{M}$ 위의 measure $\mu$가 존재하여 다음이 성립한다.

1. 모든 $f\in C_c(X)$에 대하여 $\Lambda f=\int_X f\dd{\mu}$이다.
2. 모든 compact set $K\subseteq X$에 대하여 $\mu(K)<\infty$이다.
3. 모든 $E\in\mathcal{M}$에 대하여 $\mu(E)=\inf\{\mu(V)\mid E\subseteq V\text{ open}\}$이다.
4. $E$가 열린집합이거나, $E\in\mathcal{M}$이고 $\mu(E)<\infty$이면 $\mu(E)=\sup\{\mu(K)\mid K\subseteq E\text{ compact}\}$이다.
5. $\mu$는 complete measure이다.

또, $\mathcal{B}(X)$를 포함하는 두 $\sigma$-algebra $\mathcal{M}_1,\mathcal{M}_2$ 위에 각각 정의된 measure $\mu_1,\mu_2$가 모두 앞의 네 조건을 만족하면, $\mathcal{M}_1\cap\mathcal{M}_2$ 위에서 $\mu_1=\mu_2$이다. 특히 네 조건을 만족하는 Borel measure는 유일하다.
:::

조건 3과 4에 의해 $\mu$는 compact set에서의 값으로 결정되므로 유일성은 어렵지 않다. 존재성의 증명에서는 이를 거꾸로 이용하여, 열린집합의 measure를 $\Lambda$로 정의하고 조건 3을 일반적인 집합의 measure의 정의로 삼는다. 이렇게 정의한 함수가 countable additivity를 만족하는 집합들을 골라내는 것이 증명의 주된 내용이다.

::: 증명 (정리 5)
**유일성.** 조건 4에 의해 열린집합의 measure는 compact set의 measure로 결정되고, 조건 3에 의해 모든 집합의 measure는 열린집합의 measure로 결정된다. 따라서 모든 compact set $K$에 대하여 $\mu_1(K)=\mu_2(K)$임을 보이면 된다. $\varepsilon>0$이라 하자. 조건 2와 3에 의해 $\mu_2(V)<\mu_2(K)+\varepsilon$인 열린집합 $V\supseteq K$가 존재하고, [정리 2](#thm2){: data-lid="ezbqd" }에 의해 $K\prec f\prec V$인 $f$가 존재한다. $\chi_K\leq f\leq\chi_V$이므로

$$\mu_1(K)\leq\int_X f\dd{\mu_1}=\Lambda f=\int_X f\dd{\mu_2}\leq\mu_2(V)<\mu_2(K)+\varepsilon$$

이고, $\varepsilon$이 임의이므로 $\mu_1(K)\leq\mu_2(K)$이다. $\mu_1$과 $\mu_2$의 역할을 바꾸면 등호를 얻는다.

**구성.** 열린집합 $V$에 대하여

$$\mu(V)=\sup\{\Lambda f\mid f\prec V\}\tag{1}$$

로 정의하자. $V_1\subseteq V_2$이면 $\mu(V_1)\leq\mu(V_2)$이므로, 임의의 $E\subseteq X$에 대하여

$$\mu(E)=\inf\{\mu(V)\mid E\subseteq V\text{ open}\}\tag{2}$$

로 정의하면 $E$가 열린집합일 때 (1)과 같은 값을 얻는다. 정의에 의해 $\mu(\emptyset)=0$이고, $A\subseteq B$이면 $\mu(A)\leq\mu(B)$이다. $\mu$는 $X$의 모든 subset에 대해 정의되지만 일반적으로 모든 subset 위에서 countable additivity를 만족하지는 않는다. $\mathcal{M}_F$를 $\mu(E)<\infty$이고

$$\mu(E)=\sup\{\mu(K)\mid K\subseteq E\text{ compact}\}$$

인 $E\subseteq X$들의 모임이라 하자. $\mu(X)=\infty$이면 $X\notin\mathcal{M}_F$이므로 $\mathcal{M}_F$는 $\sigma$-algebra가 아니다. 그래서 조건을 compact set과의 교집합으로 옮겨, 모든 compact set $K$에 대하여 $E\cap K\in\mathcal{M}_F$인 $E\subseteq X$들의 모임을 $\mathcal{M}$이라 하자. 조건 3은 (2)에 의해 성립한다. 또 $\mu(E)=0$이면 $E$의 모든 subset $A$에 대하여 $\mu(A)=0$이고 따라서 $A\in\mathcal{M}_F$이며, 같은 이유로 $A\cap K\in\mathcal{M}_F$이므로 $A\in\mathcal{M}$이다. 즉 $\mu$가 $\mathcal{M}$ 위의 measure임을 보이면 조건 5도 성립한다.

**1단계.** 임의의 $E_1,E_2,\ldots\subseteq X$에 대하여 $\mu(\bigcup E_i)\leq\sum\mu(E_i)$이다.

먼저 열린집합 $V_1,V_2$에 대하여 $\mu(V_1\cup V_2)\leq\mu(V_1)+\mu(V_2)$임을 보이자. $g\prec V_1\cup V_2$라 하고, $K=\supp g$에 [정리 3](#thm3){: data-lid="d2559" }을 적용하여 $h_1\prec V_1$, $h_2\prec V_2$이고 $K$ 위에서 $h_1+h_2=1$인 $h_1,h_2$를 택하자. $h_ig\prec V_i$이고 $g=h_1g+h_2g$이므로

$$\Lambda g=\Lambda(h_1g)+\Lambda(h_2g)\leq\mu(V_1)+\mu(V_2)$$

이고, $g$에 대해 supremum을 취하면 된다. 귀납적으로 유한개의 열린집합에 대해서도 같은 부등식이 성립한다.

이제 일반적인 경우를 보자. $\mu(E_i)=\infty$인 $i$가 있으면 자명하므로 모든 $\mu(E_i)$가 유한하다 하자. $\varepsilon>0$에 대하여 $\mu(V_i)<\mu(E_i)+2^{-i}\varepsilon$인 열린집합 $V_i\supseteq E_i$를 택하고 $V=\bigcup V_i$라 하자. $f\prec V$이면 $\supp f$가 compact이므로 어떤 $n$에 대하여 $f\prec V_1\cup\cdots\cup V_n$이고, 따라서

$$\Lambda f\leq\mu(V_1\cup\cdots\cup V_n)\leq\sum_{i=1}^n\mu(V_i)\leq\sum_{i=1}^\infty\mu(E_i)+\varepsilon$$

이다. $f$에 대해 supremum을 취하면 $\mu(\bigcup E_i)\leq\mu(V)\leq\sum\mu(E_i)+\varepsilon$이고, $\varepsilon$은 임의이다.

**2단계.** $K$가 compact set이면 $K\in\mathcal{M}_F$이고 $\mu(K)=\inf\{\Lambda f\mid K\prec f\}$이다.

$K\prec f$와 $0<\alpha<1$에 대하여 $V_\alpha=\{x\mid f(x)>\alpha\}$라 하자. $K\subseteq V_\alpha$이고, $g\prec V_\alpha$이면 $\alpha g\leq f$이므로 $\Lambda g\leq\alpha^{-1}\Lambda f$이다. 따라서

$$\mu(K)\leq\mu(V_\alpha)=\sup\{\Lambda g\mid g\prec V_\alpha\}\leq\alpha^{-1}\Lambda f$$

이고, $\alpha\rightarrow 1$로 보내면 $\mu(K)\leq\Lambda f$이다. 특히 $\mu(K)<\infty$이므로 조건 2가 성립하고, $K$ 자신이 $K$에 포함되는 compact set이므로 $K\in\mathcal{M}_F$이다. 한편 $\varepsilon>0$에 대하여 $\mu(V)<\mu(K)+\varepsilon$인 열린집합 $V\supseteq K$를 택하고 [정리 2](#thm2){: data-lid="fab5n" }로 $K\prec f\prec V$인 $f$를 택하면 $\Lambda f\leq\mu(V)<\mu(K)+\varepsilon$이므로 등호가 성립한다.

**3단계.** 열린집합 $V$에 대하여 $\mu(V)=\sup\{\mu(K)\mid K\subseteq V\text{ compact}\}$이다. 특히 $\mu(V)<\infty$이면 $V\in\mathcal{M}_F$이다.

$\alpha<\mu(V)$라 하자. $\alpha<\Lambda f$인 $f\prec V$가 존재한다. $K=\supp f$라 하면, $K$를 포함하는 임의의 열린집합 $W$에 대하여 $f\prec W$이고 따라서 $\Lambda f\leq\mu(W)$이다. (2)에 의해 $\Lambda f\leq\mu(K)$이므로 $\alpha<\mu(K)$이고 $K\subseteq V$이다.

**4단계.** $E_1,E_2,\ldots\in\mathcal{M}_F$가 서로소이고 $E=\bigcup E_i$이면 $\mu(E)=\sum\mu(E_i)$이다. 여기에 $\mu(E)<\infty$이면 $E\in\mathcal{M}_F$이다.

먼저 서로소인 두 compact set $K_1,K_2$에 대하여 $\mu(K_1\cup K_2)=\mu(K_1)+\mu(K_2)$임을 보이자. $\varepsilon>0$이라 하자. [정리 2](#thm2){: data-lid="3zbfa" }를 $K_1$과 열린집합 $X\setminus K_2$에 적용하면 $K_1$에서 $1$, $K_2$에서 $0$인 $f\in C_c(X)$, $0\leq f\leq 1$을 얻고, 2단계에 의해 $K_1\cup K_2\prec g$이고 $\Lambda g<\mu(K_1\cup K_2)+\varepsilon$인 $g$가 존재한다. $K_1\prec fg$이고 $K_2\prec(1-f)g$이므로 다시 2단계에 의해

$$\mu(K_1)+\mu(K_2)\leq\Lambda(fg)+\Lambda(g-fg)=\Lambda g<\mu(K_1\cup K_2)+\varepsilon$$

이다. $\varepsilon$이 임의이므로 1단계와 결합하여 등호를 얻는다. 귀납적으로 서로소인 유한개의 compact set에 대해서도 같은 등식이 성립한다.

$\mu(E)=\infty$이면 1단계에 의해 $\sum\mu(E_i)=\infty$이다. $\mu(E)<\infty$라 하고 $\varepsilon>0$이라 하자. $E_i\in\mathcal{M}_F$이므로 $\mu(H_i)>\mu(E_i)-2^{-i}\varepsilon$인 compact set $H_i\subseteq E_i$가 존재한다. $K_n=H_1\cup\cdots\cup H_n$이라 하면

$$\mu(E)\geq\mu(K_n)=\sum_{i=1}^n\mu(H_i)>\sum_{i=1}^n\mu(E_i)-\varepsilon\tag{3}$$

이 모든 $n$과 $\varepsilon>0$에 대해 성립하므로 $\mu(E)\geq\sum\mu(E_i)$이고, 1단계와 결합하여 등호를 얻는다. 또 $n$이 충분히 크면 $\mu(E)\leq\sum_{i=1}^n\mu(E_i)+\varepsilon$이므로 (3)에 의해 $\mu(E)\leq\mu(K_n)+2\varepsilon$이고, 따라서 $E\in\mathcal{M}_F$이다. $E_i=\emptyset$을 허용하므로 이 결과는 유한개의 집합에 대해서도 성립한다.

**5단계.** $E\in\mathcal{M}_F$이고 $\varepsilon>0$이면, $K\subseteq E\subseteq V$이고 $\mu(V\setminus K)<\varepsilon$인 compact set $K$와 열린집합 $V$가 존재한다.

정의에 의해 $K\subseteq E\subseteq V$이고 $\mu(V)-\varepsilon/2<\mu(E)<\mu(K)+\varepsilon/2$인 $K,V$가 존재한다. $V\setminus K$는 열린집합이고 $\mu(V\setminus K)\leq\mu(V)<\infty$이므로 3단계에 의해 $V\setminus K\in\mathcal{M}_F$이다. 따라서 4단계에 의해 $\mu(K)+\mu(V\setminus K)=\mu(V)<\mu(K)+\varepsilon$이다.

**6단계.** $A,B\in\mathcal{M}_F$이면 $A\setminus B$, $A\cup B$, $A\cap B$도 $\mathcal{M}_F$에 속한다.

$\varepsilon>0$에 대하여 5단계에 의해 $K_1\subseteq A\subseteq V_1$, $K_2\subseteq B\subseteq V_2$이고 $\mu(V_i\setminus K_i)<\varepsilon$인 $K_i,V_i$를 택하자.

$$A\setminus B\subseteq V_1\setminus K_2\subseteq(V_1\setminus K_1)\cup(K_1\setminus V_2)\cup(V_2\setminus K_2)$$

이므로 1단계에 의해 $\mu(A\setminus B)\leq\mu(K_1\setminus V_2)+2\varepsilon$이다. $K_1\setminus V_2$는 $A\setminus B$에 포함되는 compact set이고 $\mu(A\setminus B)\leq\mu(A)<\infty$이므로 $A\setminus B\in\mathcal{M}_F$이다. $A\cup B$는 $A\setminus B$와 $B$의 서로소인 합집합이고 $\mu(A\cup B)<\infty$이므로 4단계에 의해 $\mathcal{M}_F$에 속하고, $A\cap B=A\setminus(A\setminus B)$도 그러하다.

**7단계.** $\mathcal{M}$은 $\mathcal{B}(X)$를 포함하는 $\sigma$-algebra이다.

$K$를 임의의 compact set이라 하자. $A\in\mathcal{M}$이면 $(X\setminus A)\cap K=K\setminus(A\cap K)$는 $\mathcal{M}_F$의 두 원소의 차집합이므로 6단계에 의해 $X\setminus A\in\mathcal{M}$이다. $A=\bigcup A_i$이고 $A_i\in\mathcal{M}$이면 $B_1=A_1\cap K$,

$$B_n=(A_n\cap K)\setminus(B_1\cup\cdots\cup B_{n-1})\qquad(n\geq 2)$$

으로 두자. 6단계에 의해 $B_n$은 $\mathcal{M}_F$의 서로소인 원소들이고 $A\cap K=\bigcup B_n$이며 $\mu(A\cap K)\leq\mu(K)<\infty$이므로, 4단계에 의해 $A\cap K\in\mathcal{M}_F$이다. 따라서 $A\in\mathcal{M}$이다. 마지막으로 $C$가 닫힌집합이면 $C\cap K$는 compact이므로 ([\[위상수학\] §옹골공간, ⁋보조정리 3](/ko/math/topology/compact_spaces#lem3){: data-lid="h9z3b" }) 2단계에 의해 $C\in\mathcal{M}$이다. 특히 $X\in\mathcal{M}$이고, $\mathcal{M}$은 모든 닫힌집합을 포함하는 $\sigma$-algebra이므로 $\mathcal{B}(X)\subseteq\mathcal{M}$이다.

**8단계.** $\mathcal{M}_F=\{E\in\mathcal{M}\mid\mu(E)<\infty\}$이다.

$E\in\mathcal{M}_F$이면 모든 compact set $K$에 대하여 2단계와 6단계에 의해 $E\cap K\in\mathcal{M}_F$이므로 $E\in\mathcal{M}$이다. 거꾸로 $E\in\mathcal{M}$이고 $\mu(E)<\infty$라 하고 $\varepsilon>0$이라 하자. $\mu(V)<\infty$인 열린집합 $V\supseteq E$가 존재하고, 3단계와 5단계에 의해 $\mu(V\setminus K)<\varepsilon$인 compact set $K\subseteq V$가 존재한다. $E\cap K\in\mathcal{M}_F$이므로 $\mu(E\cap K)<\mu(H)+\varepsilon$인 compact set $H\subseteq E\cap K$가 존재한다. $E\subseteq(E\cap K)\cup(V\setminus K)$이므로

$$\mu(E)\leq\mu(E\cap K)+\mu(V\setminus K)<\mu(H)+2\varepsilon$$

이고, 따라서 $E\in\mathcal{M}_F$이다. 이 결과와 3단계로부터 조건 4가 성립한다.

**9단계.** $\mu$는 $\mathcal{M}$ 위의 measure이다.

$E_1,E_2,\ldots\in\mathcal{M}$이 서로소이고 $E=\bigcup E_i$라 하자. $\mu(E_i)=\infty$인 $i$가 있으면 $\mu(E)=\infty$이므로 countable additivity가 성립한다. 모든 $\mu(E_i)$가 유한하면 8단계에 의해 $E_i\in\mathcal{M}_F$이므로 4단계에 의해 성립한다.

**10단계.** 모든 $f\in C_c(X)$에 대하여 $\Lambda f=\int_X f\dd{\mu}$이다.

양변이 $f$에 대해 선형이므로 $f$가 real-valued인 경우를 보이면 충분하다. 또 모든 real-valued $f$에 대하여

$$\Lambda f\leq\int_X f\dd{\mu}\tag{4}$$

임을 보이면, $f$ 대신 $-f$를 대입하여 반대 방향의 부등식도 얻는다.

$K=\supp f$라 하고 $f$의 image를 포함하는 닫힌구간 $[a,b]$ ($a<b$)를 택하자. $\varepsilon>0$에 대하여 $y_i-y_{i-1}<\varepsilon$ ($i=1,\ldots,n$)이고

$$y_0<a<y_1<\cdots<y_n=b$$

인 $y_0,\ldots,y_n$을 택하고

$$E_i=\{x\in K\mid y_{i-1}<f(x)\leq y_i\}\qquad(i=1,\ldots,n)$$

이라 하자. $E_i$들은 서로소인 Borel set이고 합집합은 $K$이다. 조건 3과 $f$의 연속성에 의해, $\mu(V_i)<\mu(E_i)+\varepsilon/n$이고 $V_i$ 위에서 $f<y_i+\varepsilon$인 열린집합 $V_i\supseteq E_i$가 존재한다. [정리 3](#thm3){: data-lid="iqs0p" }에 의해 $h_i\prec V_i$이고 $K$ 위에서 $\sum h_i=1$인 $h_1,\ldots,h_n$을 택하자. 그럼 $f=\sum h_if$이고, $K\prec\sum h_i$이므로 2단계에 의해

$$\mu(K)\leq\Lambda\left(\sum_{i=1}^n h_i\right)=\sum_{i=1}^n\Lambda h_i$$

이다. $h_if\leq(y_i+\varepsilon)h_i$이고 $\Lambda h_i\leq\mu(V_i)<\mu(E_i)+\varepsilon/n$이며, $E_i$ 위에서 $y_i-\varepsilon<f$이다. $y_i+\varepsilon$은 음수일 수 있으므로 $\lvert a\rvert$를 더하고 빼면, $\lvert a\rvert+y_i+\varepsilon>0$으로부터

$$\begin{aligned}
\Lambda f&=\sum_{i=1}^n\Lambda(h_if)\leq\sum_{i=1}^n(y_i+\varepsilon)\Lambda h_i\\
&=\sum_{i=1}^n(\lvert a\rvert+y_i+\varepsilon)\Lambda h_i-\lvert a\rvert\sum_{i=1}^n\Lambda h_i\\
&\leq\sum_{i=1}^n(\lvert a\rvert+y_i+\varepsilon)\left(\mu(E_i)+\frac{\varepsilon}{n}\right)-\lvert a\rvert\mu(K)\\
&=\sum_{i=1}^n(y_i-\varepsilon)\mu(E_i)+2\varepsilon\mu(K)+\frac{\varepsilon}{n}\sum_{i=1}^n(\lvert a\rvert+y_i+\varepsilon)\\
&\leq\int_X f\dd{\mu}+\varepsilon\left(2\mu(K)+\lvert a\rvert+b+\varepsilon\right)
\end{aligned}$$

을 얻는다. 넷째 줄에서는 $\sum\mu(E_i)=\mu(K)$를 썼다. $\mu(K)<\infty$이고 $\varepsilon$이 임의이므로 (4)가 성립한다.
:::

가령 $x_0\in X$를 고정하고 $\Lambda f=f(x_0)$으로 정의하면, 식 (1)에 의해 열린집합 $V$의 measure는 $x_0\in V$일 때 $1$, 아닐 때 $0$이다. 즉 $\mu$는 Dirac measure $\delta_{x_0}$이다.

## Borel measure의 regularity

[정리 5](#thm5){: data-lid="vtnz9" }의 조건 3과 4에는 다음과 같이 이름을 붙인다.

::: 정의 6
LCH space $X$의 $\mathcal{B}(X)$를 포함하는 $\sigma$-algebra $\mathcal{M}$ 위에 정의된 measure $\mu$와 $E\in\mathcal{M}$에 대하여, 다음의 식

$$\mu(E)=\inf\{\mu(V)\mid E\subseteq V\text{ open}\}$$

이 성립하면 $E$를 *outer regular*라 하고, 다음의 식

$$\mu(E)=\sup\{\mu(K)\mid K\subseteq E\text{ compact}\}$$

이 성립하면 $E$를 *inner regular*라 한다. $X$의 모든 Borel set이 outer regular이고 inner regular일 때 $\mu$를 *regular measure*라 부른다.
:::

[정리 5](#thm5){: data-lid="uryc7" }의 $\mu$에 대하여 모든 $E\in\mathcal{M}$은 outer regular이지만, inner regular인 것은 열린집합이거나 $\mu(E)<\infty$인 경우에만 보장된다. 이 제한은 $X$가 너무 크지 않으면 사라진다. $X$의 subset이 countable개의 compact set의 합집합일 때 이를 *$\sigma$-compact*라 부르기로 하자.

::: 정리 7
$\sigma$-compact인 LCH space $X$와 [정리 5](#thm5){: data-lid="7dsao" }의 $\mathcal{M},\mu$에 대하여 다음이 성립한다.

1. $E\in\mathcal{M}$이고 $\varepsilon>0$이면, $F\subseteq E\subseteq V$이고 $\mu(V\setminus F)<\varepsilon$인 닫힌집합 $F$와 열린집합 $V$가 존재한다.
2. 모든 $E\in\mathcal{M}$은 outer regular이고 inner regular이다. 특히 $\mu$는 regular measure이다.
3. $E\in\mathcal{M}$이면, $A\subseteq E\subseteq B$이고 $\mu(B\setminus A)=0$인 $F_\sigma$ set $A$와 $G_\delta$ set $B$가 존재한다. 특히 $(X,\mathcal{M},\mu)$는 $\mu$를 $\mathcal{B}(X)$로 제한한 것의 completion이다.
:::
::: 증명
$X=\bigcup_{n=1}^\infty K_n$이고 $K_n$이 compact라 하자.

1. $\mu(K_n\cap E)<\infty$이므로 [정리 5](#thm5){: data-lid="h97fy" }의 조건 3에 의해 $\mu(V_n\setminus(K_n\cap E))<2^{-n-1}\varepsilon$인 열린집합 $V_n\supseteq K_n\cap E$가 존재한다. $V=\bigcup V_n$이라 하면 $E\subseteq V$이고 $V\setminus E\subseteq\bigcup(V_n\setminus(K_n\cap E))$이므로 $\mu(V\setminus E)<\varepsilon/2$이다. 같은 결과를 $X\setminus E$에 적용하면 $\mu(W\setminus(X\setminus E))<\varepsilon/2$인 열린집합 $W\supseteq X\setminus E$를 얻는다. $F=X\setminus W$는 닫힌집합이고 $F\subseteq E$이며 $E\setminus F=W\setminus(X\setminus E)$이므로 $\mu(V\setminus F)=\mu(V\setminus E)+\mu(E\setminus F)<\varepsilon$이다.
2. Outer regular인 것은 [정리 5](#thm5){: data-lid="pb70m" }의 조건 3이다. $F$가 닫힌집합이면 $F\cap(K_1\cup\cdots\cup K_n)$은 $n$에 대해 증가하는 compact set이고 합집합이 $F$이므로, [§가측함수, ⁋명제 13](/ko/math/real_analysis/measurable_functions#prop13){: data-lid="iuvi3" }의 셋째 결과에 의해 $F$는 inner regular이다. 일반적인 $E\in\mathcal{M}$에 대해서는 첫째 결과에 의해 $\mu(E\setminus F)<\varepsilon$인 닫힌집합 $F\subseteq E$가 존재하므로 $\mu(E)\leq\mu(F)+\varepsilon$이고, $F$가 inner regular이므로 $E$도 inner regular이다.
3. 첫째 결과를 $\varepsilon=1/j$ ($j=1,2,\ldots$)에 적용하여 $F_j\subseteq E\subseteq V_j$를 얻고 $A=\bigcup F_j$, $B=\bigcap V_j$라 하면, 모든 $j$에 대하여 $B\setminus A\subseteq V_j\setminus F_j$이므로 $\mu(B\setminus A)=0$이다. 따라서 $\mathcal{M}$의 원소는 모두 completion에 속한다. 거꾸로 $A\subseteq E\subseteq B$이고 $\mu(B\setminus A)=0$인 Borel set $A,B$가 있으면, $\mu$가 complete measure이므로 $E\setminus A\in\mathcal{M}$이고 $E\in\mathcal{M}$이다.
:::

지금까지는 $\Lambda$로부터 얻어진 measure만을 다루었다. 공간에 조금 더 강한 조건을 주면, 처음부터 주어진 Borel measure도 자동으로 regular measure가 된다.

::: 정리 8
LCH space $X$의 모든 열린집합이 $\sigma$-compact라 하고, $\lambda$가 모든 compact set $K$에 대하여 $\lambda(K)<\infty$인 $X$ 위의 Borel measure라 하자. 그럼 $\lambda$는 regular measure이다. 또 $\lambda'$이 같은 조건을 만족하는 Borel measure이고 모든 $f\in C_c(X)$에 대하여 $\int_X f\dd{\lambda}=\int_X f\dd{\lambda'}$이면 $\lambda=\lambda'$이다.
:::
::: 증명
$\Lambda f=\int_X f\dd{\lambda}$는 $C_c(X)$ 위의 positive linear functional이다. 이에 대한 [정리 5](#thm5){: data-lid="l814x" }의 measure를 $\mu$라 하자. $X$ 자신이 $\sigma$-compact이므로 [정리 7](#thm7){: data-lid="4new0" }에 의해 $\mu$는 regular measure이다. 따라서 $\mathcal{B}(X)$ 위에서 $\lambda=\mu$임을 보이면 첫째 주장을 얻고, $\mu$는 $\Lambda$만으로 결정되므로 둘째 주장도 얻는다.

먼저 열린집합 $V$를 생각하자. 가정에 의해 $V=\bigcup K_i$인 compact set $K_1,K_2,\ldots$가 존재한다. $K_i\prec f_i\prec V$인 $f_i$를 택하고 $g_n=\max(f_1,\ldots,f_n)$이라 하면 $g_n\in C_c(X)$이고 $g_n$은 증가하며 $\chi_V$로 점별수렴한다. [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="4fn95" }에 의하여

$$\lambda(V)=\lim_{n\rightarrow\infty}\int_X g_n\dd{\lambda}=\lim_{n\rightarrow\infty}\Lambda g_n=\lim_{n\rightarrow\infty}\int_X g_n\dd{\mu}=\mu(V)$$

이다.

이제 $E$를 임의의 Borel set이라 하고 $\varepsilon>0$이라 하자. [정리 7](#thm7){: data-lid="u59qd" }의 첫째 결과에 의해 $F\subseteq E\subseteq V$이고 $\mu(V\setminus F)<\varepsilon$인 닫힌집합 $F$와 열린집합 $V$가 존재한다. $V\setminus F$는 열린집합이므로 $\lambda(V\setminus F)=\mu(V\setminus F)<\varepsilon$이고, 따라서

$$\lambda(E)\leq\lambda(V)=\mu(V)\leq\mu(E)+\varepsilon,\qquad\mu(E)\leq\mu(V)=\lambda(V)\leq\lambda(E)+\varepsilon$$

이다. $\varepsilon$이 임의이므로 $\lambda(E)=\mu(E)$이다.
:::

::: 따름정리 9
Second countable LCH space $X$는 [정리 8](#thm8){: data-lid="80c0l" }의 가정을 만족한다. 특히 $\mathbb{R}^k$의 열린집합 $X$ 위에서, compact set마다 유한한 값을 갖는 모든 Borel measure는 regular measure이다.
:::
::: 증명
$X$의 countable base $\mathcal{U}$를 고정하고 ([\[위상수학\] §옹골성과 필터의 수렴, ⁋정의 10](/ko/math/topology/filter_convergence#def10){: data-lid="a72rh" }), $V$를 $X$의 열린집합이라 하자. 각각의 $x\in V$에 대하여 [보조정리 1](#lem1){: data-lid="45pin" }에 의해 $\cl(W)$가 compact이고 $V$에 포함되는 $x$의 열린근방 $W$가 존재하고, $x\in B\subseteq W$인 $B\in\mathcal{U}$를 택하면 $\cl(B)$는 $\cl(W)$의 closed subset이므로 $V$에 포함되는 compact set이다. 이렇게 얻어지는 $B$들은 countable개이고 이들의 closure의 합집합은 $V$이다. $\mathbb{R}^k$의 열린집합은 LCH space이고 ([\[위상수학\] §국소 옹골공간과 일점 옹골화, ⁋명제 5](/ko/math/topology/locally_compact_spaces#prop5){: data-lid="lf44b" }) second countable이므로 둘째 주장을 얻는다.
:::

[정리 7](#thm7){: data-lid="ijsi0" }에서 $X$가 $\sigma$-compact라는 가정과, [정리 5](#thm5){: data-lid="pxvf6" }의 유일성에서 조건 3은 빠질 수 없다.

::: 예시 10
$\mathbb{R}$에 discrete topology를 준 것을 $\mathbb{R}_d$라 하고 $X=\mathbb{R}_d\times\mathbb{R}$이라 하자. $X$는 열린집합 $L_x=\{x\}\times\mathbb{R}$들의 서로소인 합집합이고 각각의 $L_x$는 $\mathbb{R}$과 homeomorphic하므로 LCH space이다. Compact set은 유한개의 $L_x$로 덮이므로, $f\in C_c(X)$에 대하여

$$\Lambda f=\sum_{x\in\mathbb{R}}\int_{-\infty}^\infty f(x,y)\dd{y}$$

는 bounded interval 위에서의 Riemann 적분 유한개의 합이고, $\Lambda$는 positive linear functional이다. $\mu$를 [정리 5](#thm5){: data-lid="xdi7t" }의 measure라 하고, 닫힌집합 $E=\mathbb{R}_d\times\{0\}$을 생각하자.

$E$에 포함되는 compact set $K$는 유한집합이다. 한 점 $p=(x,0)$에 대하여, $L_x$ 위에서 $\max(0,1-n\lvert y\rvert)$이고 $L_x$ 밖에서 $0$인 함수를 $t_{x,n}$이라 하면 $\{p\}\prec t_{x,n}$이고 $\Lambda t_{x,n}=1/n$이다. 따라서 [정리 5](#thm5){: data-lid="tz1kv" }의 증명의 2단계에 의해 $\mu(\{p\})=0$이고 $\mu(K)=0$이다.

반면 $\mu(E)=\infty$이다. $V$가 $E$를 포함하는 열린집합이면 각각의 $x$에 대하여 $\{x\}\times[-1/n_x,1/n_x]\subseteq V$인 자연수 $n_x$가 존재한다. $\mathbb{R}$은 uncountable이므로 어떤 자연수 $n$에 대하여 $n_x=n$인 $x$가 무한히 많다. 이러한 $x$를 $N$개 택하여 $t_{x,n}$들을 더한 함수를 $f$라 하면 $f\prec V$이고 $\Lambda f=N/n$이다. $N$은 임의이므로 $\mu(V)=\infty$이고, 조건 3에 의해 $\mu(E)=\infty$이다. 즉 $E$는 inner regular가 아니다.

이제 $\mathbb{R}_d$ 위의 counting measure에 대한 적분으로

$$\nu(B)=\sum_{x\in\mathbb{R}}\mu(B\cap L_x)\qquad(B\in\mathcal{B}(X))$$

라 정의하면, [§적분과 수렴정리, ⁋정리 5](/ko/math/real_analysis/lebesgue_integration#thm5){: data-lid="ypou2" }에 의해 $\nu$는 Borel measure이다. 유한개의 $L_x$의 합집합에 포함되는 Borel set 위에서 $\nu$와 $\mu$는 같으므로, 모든 $f\in C_c(X)$에 대하여 $\int_X f\dd{\nu}=\Lambda f$이고 모든 compact set $K$에 대하여 $\nu(K)=\mu(K)<\infty$이다. 즉 $\nu$는 [정리 5](#thm5){: data-lid="0z7zf" }의 조건 1과 2를 만족한다.

$\nu$는 조건 4도 만족한다. $B$가 열린집합이거나 $\nu(B)<\infty$인 Borel set이라 하자. 각각의 $x$에 대하여 $B\cap L_x$는 열린집합이거나 $\mu(B\cap L_x)<\infty$를 만족하므로, $\mu$에 대한 조건 4에 의해 $\mu(B\cap L_x)$는 compact set $K_x\subseteq B\cap L_x$들의 measure $\mu(K_x)$의 supremum이다. $\nu(B)$는 유한집합 $S\subseteq\mathbb{R}$에 대한 합 $\sum_{x\in S}\mu(B\cap L_x)$들의 supremum이므로, 유한개의 $K_x$의 합집합인 compact set $K\subseteq B$들의 measure $\nu(K)=\sum_{x\in S}\mu(K_x)$의 supremum이기도 하다.

그러나 $\nu(E)=\sum_x\mu(\{(x,0)\})=0\neq\mu(E)$이다. 따라서 조건 3을 제외한 나머지 조건만으로는 measure가 결정되지 않는다.
:::

도입에서 언급한 $\mathbb{R}$ 위의 Riemann 적분, 더 일반적으로 $\mathbb{R}^k$ 위의 Riemann 적분에 [정리 5](#thm5){: data-lid="mrkq4" }를 적용하여 얻는 measure가 Lebesgue measure이며, 다음 글에서 그 성질을 살펴본다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
