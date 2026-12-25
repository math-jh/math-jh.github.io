---
title: "적분과 수렴정리"
description: "Measure space 위에서 음이 아닌 measurable function과 복소함수의 적분을 정의하고, 단조수렴정리, Fatou's lemma, dominated convergence theorem을 증명한다. Almost everywhere의 개념과 적분기호 아래의 미분도 다룬다."
excerpt: "Lebesgue integral의 정의, 단조수렴정리와 Fatou's lemma, almost everywhere, dominated convergence theorem"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/lebesgue_integration
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 2

published: false

---

Riemann 적분은 함수열의 극한과 잘 맞지 않는다. 적분과 극한을 바꾸려면 보통 균등수렴을 가정해야 하며 ([\[해석학\] §균등수렴, ⁋정리 7](/ko/math/analysis/uniform_convergence#thm7){: data-lid="1wu2h" }), 점별수렴만으로는 극한함수가 Riemann integrable하다는 보장도 없다. 이 글에서는 임의의 measure space 위에서 적분을 정의하고, 극한함수의 적분가능성을 따로 가정하지 않는 세 가지 수렴정리를 증명한다. 글 전체에서 $(X,\mathcal{M},\mu)$는 고정된 measure space이고, $A,B,E$ 등으로 적는 집합은 모두 measurable set이다. $[0,\infty]$에서의 연산은 [§가측함수, §§Simple function에 의한 근사](/ko/math/real_analysis/measurable_functions#simple-function에-의한-근사){: data-lid="3xe4i" }의 약속을 따른다.

## 음이 아닌 함수의 적분

::: 정의 1
음이 아닌 simple measurable function $s:X\rightarrow[0,\infty)$가 갖는 서로 다른 값이 $a_1,\ldots,a_n$이고 $A_i=s^{-1}(\{a_i\})$일 때, $E\in\mathcal{M}$에 대하여

$$\int_E s\dd{\mu}=\sum_{i=1}^n a_i\mu(A_i\cap E)\tag{1}$$

으로 정의한다. Measurable function $f:X\rightarrow[0,\infty]$의 $E$ 위에서의 *Lebesgue integral*은

$$\int_E f\dd{\mu}=\sup\left\{\int_E s\dd{\mu}\mid\text{$s$ is a simple measurable function with $0\leq s\leq f$}\right\}\tag{2}$$

으로 정의한다.
:::

식 (1)에서 $a_i=0$이고 $\mu(A_i\cap E)=\infty$인 항은 약속 $0\cdot\infty=0$에 의해 $0$이다. $f$가 simple function일 때 두 식이 같은 값을 준다는 것은 다음 보조정리의 마지막 결과로부터 나온다.

::: 보조정리 2
음이 아닌 simple measurable function $s,t$에 대하여, 식 (1)로 정의한 적분은 다음을 만족한다.

1. $\varphi(E)=\int_E s\dd{\mu}$로 정의된 함수 $\varphi:\mathcal{M}\rightarrow[0,\infty]$는 measure이다.
2. $\int_E(s+t)\dd{\mu}=\int_E s\dd{\mu}+\int_E t\dd{\mu}$이다.
3. $s\leq t$이면 $\int_E s\dd{\mu}\leq\int_E t\dd{\mu}$이다.
:::
::: 증명
1. $\varphi(\emptyset)=0$이다. 서로소인 $E_1,E_2,\ldots$의 합집합을 $E$라 하면 $\mu$의 countable additivity에 의해

    $$\varphi(E)=\sum_{i=1}^n a_i\sum_{r=1}^\infty\mu(A_i\cap E_r)=\sum_{r=1}^\infty\sum_{i=1}^n a_i\mu(A_i\cap E_r)=\sum_{r=1}^\infty\varphi(E_r)$$

    이다. 가운데 등호는 음이 아닌 항을 갖는 급수 유한개의 합이므로 성립한다.
2. $t$의 서로 다른 값을 $b_1,\ldots,b_m$, $B_j=t^{-1}(\{b_j\})$라 하고 $E_{ij}=E\cap A_i\cap B_j$로 두자. $E_{ij}$ 위에서 $s+t$는 상수 $a_i+b_j$이므로

    $$\int_{E_{ij}}(s+t)\dd{\mu}=(a_i+b_j)\mu(E_{ij})=\int_{E_{ij}}s\dd{\mu}+\int_{E_{ij}}t\dd{\mu}$$

    이다. $E$는 서로소인 $E_{ij}$들의 합집합이므로, 첫째 결과를 $s+t,s,t$에 각각 적용하고 $i,j$에 대해 더하면 된다.
3. $t-s$는 음이 아닌 simple measurable function이므로 둘째 결과에 의해 $\int_E t\dd{\mu}=\int_E s\dd{\mu}+\int_E(t-s)\dd{\mu}\geq\int_E s\dd{\mu}$이다.
:::

::: 명제 3
Measurable function $f,g:X\rightarrow[0,\infty]$에 대하여 다음이 성립한다.

1. $f\leq g$이면 $\int_E f\dd{\mu}\leq\int_E g\dd{\mu}$이고, $A\subseteq B$이면 $\int_A f\dd{\mu}\leq\int_B f\dd{\mu}$이다.
2. 상수 $c\in[0,\infty)$에 대하여 $\int_E cf\dd{\mu}=c\int_E f\dd{\mu}$이다.
3. $E$ 위에서 $f=0$이거나 $\mu(E)=0$이면 $\int_E f\dd{\mu}=0$이다.
4. $\int_E f\dd{\mu}=\int_X\chi_Ef\dd{\mu}$이다.
:::
::: 증명
1. $f\leq g$이면 $0\leq s\leq f$인 $s$는 모두 $0\leq s\leq g$를 만족하므로 식 (2)의 supremum이 커진다. $A\subseteq B$이면 각각의 $s$에 대하여 [보조정리 2](#lem2){: data-lid="y7u5b" }의 첫째 결과에 의해 $\int_A s\dd{\mu}\leq\int_B s\dd{\mu}$이다.
2. $c=0$이면 자명하다. $c>0$이면 $0\leq s\leq f$인 것과 $0\leq cs\leq cf$인 것이 동치이고 $\int_E cs\dd{\mu}=c\int_E s\dd{\mu}$이므로 supremum을 취하면 된다.
3. $0\leq s\leq f$라 하자. $E$ 위에서 $f=0$이면 $a_i>0$인 $i$에 대하여 $A_i\cap E=\emptyset$이고, $\mu(E)=0$이면 모든 $i$에 대하여 $\mu(A_i\cap E)=0$이다. 어느 경우에나 $\int_E s\dd{\mu}=0$이다.
4. $0\leq s\leq f$이면 $0\leq\chi_Es\leq\chi_Ef$이고 $\int_X\chi_Es\dd{\mu}=\int_E s\dd{\mu}$이므로 좌변은 우변 이하이다. 거꾸로 $0\leq s\leq\chi_Ef$이면 $s$는 $E$ 밖에서 $0$이므로 $\int_X s\dd{\mu}=\int_E s\dd{\mu}$이고, $s\leq f$이므로 우변은 좌변 이하이다.
:::

셋째 결과는 $f=\infty$인 경우에도 성립한다. 넷째 결과에 의해 $X$ 위의 적분에 대한 명제는 $f$를 $\chi_Ef$로 바꾸어 $E$ 위의 적분에 대한 명제로 옮길 수 있으므로, 앞으로는 주로 $X$ 위의 적분만을 다룬다.

## 단조수렴정리

식 (2)의 supremum은 모든 simple function에 대해 취해지므로 계산에 바로 쓰기 어렵고, 적분이 덧셈을 보존한다는 것조차 정의에서 바로 보이지 않는다. 다음 정리에 의해 증가하는 근사열 하나만으로 적분을 계산할 수 있다.

::: 정리 4 (단조수렴정리)
Measurable function $f_n:X\rightarrow[0,\infty]$들이 $f_1\leq f_2\leq\cdots$를 만족하고 $f=\lim_{n\rightarrow\infty}f_n$이라 하자. 그럼 $f$는 measurable function이고

$$\lim_{n\rightarrow\infty}\int_X f_n\dd{\mu}=\int_X f\dd{\mu}$$

이다.
:::
::: 증명
$f=\sup_n f_n$은 [§가측함수, ⁋명제 8](/ko/math/real_analysis/measurable_functions#prop8){: data-lid="3x3ug" }에 의해 measurable function이다. $\int_X f_n\dd{\mu}$는 $n$에 대해 증가하므로 극한 $\alpha\in[0,\infty]$를 가지며, $f_n\leq f$이므로 $\alpha\leq\int_X f\dd{\mu}$이다.

반대 방향을 보이기 위해 $0\leq s\leq f$인 simple measurable function $s$와 상수 $0<c<1$을 고정하고

$$E_n=\{x\in X\mid f_n(x)\geq cs(x)\}$$

라 하자. $E_n$은 measurable set이고 $E_1\subseteq E_2\subseteq\cdots$이다. 또 $X=\bigcup E_n$이다. $f(x)=0$이면 $s(x)=0$이므로 $x\in E_1$이고, $f(x)>0$이면 $c<1$이므로 $cs(x)<f(x)$여서 충분히 큰 $n$에 대하여 $x\in E_n$이기 때문이다. 이제

$$\int_X f_n\dd{\mu}\geq\int_{E_n}f_n\dd{\mu}\geq c\int_{E_n}s\dd{\mu}$$

에서 $n\rightarrow\infty$로 보내자. [보조정리 2](#lem2){: data-lid="gzm6b" }에 의해 $E\mapsto\int_E s\dd{\mu}$는 measure이므로, [§가측함수, ⁋명제 13](/ko/math/real_analysis/measurable_functions#prop13){: data-lid="ye392" }의 셋째 결과에 의해 우변은 $c\int_X s\dd{\mu}$로 수렴한다. 따라서 $\alpha\geq c\int_X s\dd{\mu}$가 모든 $c<1$에 대해 성립하여 $\alpha\geq\int_X s\dd{\mu}$이고, $s$에 대해 supremum을 취하면 $\alpha\geq\int_X f\dd{\mu}$이다.
:::

$E_n$을 정의할 때 $s$ 대신 $cs$를 쓴 것은 $s(x)=f(x)$인 점에서 $f_n(x)$가 $s(x)$에 도달하지 못할 수 있기 때문이다.

::: 정리 5
Measurable function $f_n:X\rightarrow[0,\infty]$ ($n=1,2,\ldots$)에 대하여

$$\int_X\sum_{n=1}^\infty f_n\dd{\mu}=\sum_{n=1}^\infty\int_X f_n\dd{\mu}$$

이다.
:::
::: 증명
먼저 두 함수 $f_1,f_2$를 생각하자. [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="afmfm" }에 의하여 $f_1$과 $f_2$로 각각 증가하며 수렴하는 음이 아닌 simple measurable function들의 열 $(s_k)$, $(t_k)$가 존재한다. $s_k+t_k$는 증가하며 $f_1+f_2$로 수렴하고, [보조정리 2](#lem2){: data-lid="al4lv" }에 의해 $\int_X(s_k+t_k)\dd{\mu}=\int_X s_k\dd{\mu}+\int_X t_k\dd{\mu}$이므로 [정리 4](#thm4){: data-lid="7ymgu" }에 의해 $\int_X(f_1+f_2)\dd{\mu}=\int_X f_1\dd{\mu}+\int_X f_2\dd{\mu}$이다. 귀납적으로 $g_N=f_1+\cdots+f_N$에 대해 $\int_X g_N\dd{\mu}=\sum_{n=1}^N\int_X f_n\dd{\mu}$이다. $g_N$은 증가하며 $\sum f_n$으로 수렴하므로 다시 [정리 4](#thm4){: data-lid="5m6vm" }를 적용하면 된다.
:::

$\mu$가 $\mathbb{N}$ 위의 counting measure이면 임의의 $f:\mathbb{N}\rightarrow[0,\infty]$에 대하여 $f=\sum_n f(n)\chi_{\{n\}}$이므로, [정리 5](#thm5){: data-lid="lvzrr" }에 의해 $\int_\mathbb{N}f\dd{\mu}=\sum_{n=1}^\infty f(n)$이다. 즉 음이 아닌 급수는 적분의 특수한 경우이며, 이 경우에 [정리 5](#thm5){: data-lid="vbyd4" }는 다음이 된다.

::: 따름정리 6
$a_{ij}\geq 0$ ($i,j=1,2,\ldots$)이면 $\sum_{i=1}^\infty\sum_{j=1}^\infty a_{ij}=\sum_{j=1}^\infty\sum_{i=1}^\infty a_{ij}$이다.
:::

단조성을 가정하지 않으면 일반적으로 한 방향의 부등식만 남는다.

::: 정리 7 (Fatou's lemma)
Measurable function $f_n:X\rightarrow[0,\infty]$ ($n=1,2,\ldots$)에 대하여

$$\int_X\liminf_{n\rightarrow\infty}f_n\dd{\mu}\leq\liminf_{n\rightarrow\infty}\int_X f_n\dd{\mu}$$

이다.
:::
::: 증명
$g_k=\inf_{n\geq k}f_n$으로 두면 $g_1\leq g_2\leq\cdots$이고 $g_k\rightarrow\liminf f_n$이며, 모든 $k$에 대하여 $g_k\leq f_k$이므로 $\int_X g_k\dd{\mu}\leq\int_X f_k\dd{\mu}$이다. 양변에 하극한을 취하면, 좌변은 [정리 4](#thm4){: data-lid="95ocu" }에 의해 $\int_X\liminf f_n\dd{\mu}$로 수렴한다.
:::

::: 예시 8
$\mathbb{N}$ 위의 counting measure $\mu$에 대하여 $f_n=\chi_{\{n\}}$이라 하면 $\int_\mathbb{N}f_n\dd{\mu}=1$이지만, 고정된 $k$에 대하여 $n>k$이면 $f_n(k)=0$이므로 $\lim f_n=0$이다. 따라서 [정리 7](#thm7){: data-lid="q8rhe" }의 부등식은 $0\leq 1$이 되어 등호가 성립하지 않는다.

같은 measure space에서 $g_n=\chi_{\{n,n+1,\ldots\}}$은 $n$에 대해 감소하며 $0$으로 점별수렴하지만, 모든 $n$에 대하여 $\int_\mathbb{N}g_n\dd{\mu}=\infty$이다. 즉 [정리 4](#thm4){: data-lid="qmj2n" }는 감소하는 함수열에 대해서는 성립하지 않는다.
:::

음이 아닌 measurable function을 적분하면 새로운 measure를 얻는다.

::: 명제 9
Measurable function $f:X\rightarrow[0,\infty]$에 대하여 $\varphi(E)=\int_E f\dd{\mu}$로 정의한 $\varphi$는 $\mathcal{M}$ 위의 measure이다. 또 임의의 measurable function $g:X\rightarrow[0,\infty]$에 대하여

$$\int_X g\dd{\varphi}=\int_X gf\dd{\mu}$$

이다.
:::
::: 증명
$\varphi(\emptyset)=0$이다. $E$가 서로소인 $E_1,E_2,\ldots$의 합집합이면 $\chi_Ef=\sum_n\chi_{E_n}f$이므로 [정리 5](#thm5){: data-lid="ne5cj" }에 의해 $\varphi(E)=\sum_n\varphi(E_n)$이다.

$g=\chi_E$일 때 둘째 식은 $\varphi$의 정의이고, 따라서 $g$가 음이 아닌 simple measurable function일 때에도 성립한다. 일반적인 $g$에 대해서는 $g$로 증가하며 수렴하는 simple measurable function들의 열을 택하고 양변에 [정리 4](#thm4){: data-lid="xl3wc" }를 적용한다.
:::

[명제 9](#prop9){: data-lid="a1q8t" }의 관계를 $\dd{\varphi}=f\dd{\mu}$로 적는다.

## 복소함수의 적분

복소함수의 적분은 실수부와 허수부를 다시 positive part와 negative part로 나누어 정의한다. 이때 $\infty-\infty$가 나타나지 않으려면 네 적분이 모두 유한해야 한다.

::: 정의 10
$\int_X\lvert f\rvert\dd{\mu}<\infty$인 measurable function $f:X\rightarrow\mathbb{C}$를 $\mu$에 대하여 *적분가능*하다고 하고, 이러한 함수들의 모임을 $L^1(\mu)$로 적는다. $f=u+iv\in L^1(\mu)$와 $E\in\mathcal{M}$에 대하여

$$\int_E f\dd{\mu}=\int_E u^+\dd{\mu}-\int_E u^-\dd{\mu}+i\int_E v^+\dd{\mu}-i\int_E v^-\dd{\mu}$$

로 정의한다.
:::

$u^+,u^-,v^+,v^-$는 모두 $\lvert f\rvert$ 이하이므로 우변의 네 적분은 유한하다. 또 $\overline{\mathbb{R}}$에 값을 갖는 measurable function $f$에 대해서도 $\int_E f^+\dd{\mu}$와 $\int_E f^-\dd{\mu}$ 중 적어도 하나가 유한하면 $\int_E f\dd{\mu}=\int_E f^+\dd{\mu}-\int_E f^-\dd{\mu}$로 정의하며, 이 값은 $\overline{\mathbb{R}}$에 속한다.

::: 명제 11
$f,g\in L^1(\mu)$와 $\alpha,\beta\in\mathbb{C}$에 대하여 다음이 성립한다.

1. $\alpha f+\beta g\in L^1(\mu)$이고 $\int_X(\alpha f+\beta g)\dd{\mu}=\alpha\int_X f\dd{\mu}+\beta\int_X g\dd{\mu}$이다.
2. $\left\lvert\int_X f\dd{\mu}\right\rvert\leq\int_X\lvert f\rvert\dd{\mu}$이다.
:::
::: 증명
1. $\alpha f+\beta g$는 measurable function이고 $\lvert\alpha f+\beta g\rvert\leq\lvert\alpha\rvert\lvert f\rvert+\lvert\beta\rvert\lvert g\rvert$이므로 [명제 3](#prop3){: data-lid="s0yl5" }과 [정리 5](#thm5){: data-lid="kglc5" }에 의해 $L^1(\mu)$에 속한다.

    덧셈을 보존하는 것은 실함수 $f,g$에 대해 보이면 충분하다. $h=f+g$라 하면 $h^+-h^-=f^+-f^-+g^+-g^-$이므로

    $$h^++f^-+g^-=h^-+f^++g^+$$

    이다. 양변은 음이 아닌 함수들의 합이므로 [정리 5](#thm5){: data-lid="lwnjy" }에 의해 적분은 각 항의 적분의 합이고, 이들이 모두 유한하므로 이항하면 $\int_X h\dd{\mu}=\int_X f\dd{\mu}+\int_X g\dd{\mu}$를 얻는다. $\int_X\alpha f\dd{\mu}=\alpha\int_X f\dd{\mu}$는 $\alpha\geq 0$이면 [명제 3](#prop3){: data-lid="3jj3e" }에서, $\alpha=-1$이면 $(-u)^+=u^-$, $(-u)^-=u^+$에서, $\alpha=i$이면 $i(u+iv)=-v+iu$에서 나온다. 이들과 덧셈에 대한 결과를 결합하면 임의의 $\alpha\in\mathbb{C}$에 대해 성립한다.
2. $z=\int_X f\dd{\mu}$라 하고, $\lvert\alpha\rvert=1$이고 $\alpha z=\lvert z\rvert$인 $\alpha\in\mathbb{C}$를 택하자. $\alpha f$의 실수부를 $u$라 하면 $u\leq\lvert\alpha f\rvert=\lvert f\rvert$이다. $\int_X\alpha f\dd{\mu}=\lvert z\rvert$는 실수이므로

    $$\left\lvert\int_X f\dd{\mu}\right\rvert=\int_X\alpha f\dd{\mu}=\int_X u\dd{\mu}\leq\int_X\lvert f\rvert\dd{\mu}$$

    이다.
:::

[명제 9](#prop9){: data-lid="v9lj9" }의 둘째 식도 복소함수로 확장된다. Measurable function $g:X\rightarrow\mathbb{C}$와 $f:X\rightarrow[0,\infty)$에 대하여 $g\in L^1(\varphi)$인 것과 $gf\in L^1(\mu)$인 것은 $\lvert g\rvert$에 [명제 9](#prop9){: data-lid="v9fv0" }를 적용하면 동치이고, 이때 $g$의 네 부분에 각각 적용하면 $\int_X g\dd{\varphi}=\int_X gf\dd{\mu}$이다.

## Almost everywhere

[명제 3](#prop3){: data-lid="zmnod" }의 셋째 결과에 의해 $\mu(N)=0$인 $N$ 위에서 함수의 값을 바꾸어도 적분은 변하지 않는다. 따라서 이러한 집합을 무시하는 용어가 필요하다.

::: 정의 12
점 $x\in X$에 대한 성질 $P$가 $E\in\mathcal{M}$ 위에서 *almost everywhere*, 줄여서 *a.e.* 성립한다는 것은 $\mu(N)=0$이고 $N\subseteq E$인 $N\in\mathcal{M}$이 존재하여 모든 $x\in E\setminus N$에서 $P$가 성립하는 것이다. Measure를 명시할 필요가 있을 때에는 $\mu$-a.e.라 적는다.
:::

Measure가 $0$인 집합들의 countable한 합집합의 measure는 다시 $0$이므로, 각각 a.e. 성립하는 countable개의 성질은 a.e. 동시에 성립한다. 이로부터 $X$ 위에서 a.e. $f=g$인 것은 measurable function들 사이의 동치관계이고, $f=g$ a.e.이면 모든 $E$에 대하여 $\int_E f\dd{\mu}=\int_E g\dd{\mu}$이다.

이에 따라 $X$ 전체에서 정의되지 않은 함수도 적분할 수 있다. $\mu(X\setminus E)=0$인 $E$ 위에서 정의된 measurable function $f$가 주어지면, $X\setminus E$에서 값을 $0$으로 두어 $X$ 위의 measurable function을 얻고 그 적분을 $f$의 적분으로 정의한다. $X\setminus E$에서 다른 값을 주어 measurable function을 얻더라도 적분은 같다. 또 $\mu$의 completion $\mu^\ast$에 대한 measurable function은 [§가측함수, ⁋명제 16](/ko/math/real_analysis/measurable_functions#prop16){: data-lid="g9i1d" }에 의해 $\mathcal{M}$에 대한 measurable function과 a.e. 같으므로, completion으로 옮겨 가도 새로운 적분값은 생기지 않는다.

::: 명제 13
다음이 성립한다.

1. Measurable function $f:X\rightarrow[0,\infty]$에 대하여 $\int_E f\dd{\mu}=0$이면 $E$ 위에서 a.e. $f=0$이다.
2. Measurable function $f:X\rightarrow[0,\infty]$에 대하여 $\int_X f\dd{\mu}<\infty$이면 a.e. $f<\infty$이다.
3. $f\in L^1(\mu)$이고 모든 $E\in\mathcal{M}$에 대하여 $\int_E f\dd{\mu}=0$이면 a.e. $f=0$이다.
4. $f\in L^1(\mu)$이고 $\left\lvert\int_X f\dd{\mu}\right\rvert=\int_X\lvert f\rvert\dd{\mu}$이면, $\lvert\alpha\rvert=1$인 상수 $\alpha$가 존재하여 a.e. $\alpha f=\lvert f\rvert$이다.
:::
::: 증명
1. $A_n=\{x\in E\mid f(x)>1/n\}$이라 하면 $\mu(A_n)/n\leq\int_{A_n}f\dd{\mu}\leq\int_E f\dd{\mu}=0$이므로 $\mu(A_n)=0$이다. $\{x\in E\mid f(x)>0\}=\bigcup A_n$이므로 결과를 얻는다.
2. $A=\{x\mid f(x)=\infty\}$라 하면 모든 $n$에 대하여 $n\mu(A)\leq\int_A f\dd{\mu}\leq\int_X f\dd{\mu}<\infty$이므로 $\mu(A)=0$이다.
3. $f=u+iv$라 하고 $E=\{x\mid u(x)\geq 0\}$이라 하면 $\int_E f\dd{\mu}$의 실수부는 $\int_X u^+\dd{\mu}$이므로, 첫째 결과에 의해 a.e. $u^+=0$이다. $u^-,v^+,v^-$에 대해서도 같다.
4. [명제 11](#prop11){: data-lid="q1ik3" }의 둘째 결과의 증명에서와 같이 $\alpha$와 $u$를 택하면 가정에 의해 $\int_X(\lvert f\rvert-u)\dd{\mu}=0$이다. $\lvert f\rvert-u\geq 0$이므로 첫째 결과에 의해 a.e. $u=\lvert f\rvert$이다. $u$는 $\alpha f$의 실수부이고 $\lvert\alpha f\rvert=\lvert f\rvert$이므로, $u=\lvert f\rvert$인 점에서 $\alpha f$의 허수부는 $0$이고 $\alpha f=\lvert f\rvert$이다.
:::

둘째 결과를 특성함수들의 합에 적용하면 다음을 얻는다. $E_1,E_2,\ldots\in\mathcal{M}$이 $\sum\mu(E_n)<\infty$를 만족한다 하고 $f=\sum\chi_{E_n}$이라 하자. [정리 5](#thm5){: data-lid="fztp1" }에 의해 $\int_X f\dd{\mu}=\sum\mu(E_n)<\infty$이므로 a.e. $f<\infty$이고, $f(x)$는 $x\in E_n$인 $n$의 개수이므로 a.e. $x$는 유한개의 $E_n$에만 속한다.

함수의 평균값에 대한 정보로부터 함수의 값에 대한 정보를 얻을 수도 있다.

::: 명제 14
$\mu$가 $\sigma$-finite measure이고 $f\in L^1(\mu)$라 하자. $\mathbb{C}$의 닫힌집합 $S$가 $0<\mu(E)<\infty$인 모든 $E\in\mathcal{M}$에 대하여

$$\frac{1}{\mu(E)}\int_E f\dd{\mu}\in S$$

를 만족하면, a.e. $f(x)\in S$이다.
:::
::: 증명
$\mathbb{C}\setminus S$는 열린집합이므로 이에 포함되는, 중심의 두 좌표와 반지름이 모두 유리수인 closed disk들의 합집합이고, 이러한 closed disk는 countable개이다. 따라서 $\mathbb{C}\setminus S$에 포함되는 중심 $a$, 반지름 $r>0$의 closed disk $D$에 대하여 $E=f^{-1}(D)$의 measure가 $0$임을 보이면 충분하다. $\mu(E)>0$이라 하자. $\mu$가 $\sigma$-finite이므로 $0<\mu(E')<\infty$인 measurable subset $E'\subseteq E$가 존재한다. 그럼 [명제 11](#prop11){: data-lid="xw8ww" }에 의해

$$\left\lvert\frac{1}{\mu(E')}\int_{E'}f\dd{\mu}-a\right\rvert=\frac{1}{\mu(E')}\left\lvert\int_{E'}(f-a)\dd{\mu}\right\rvert\leq\frac{1}{\mu(E')}\int_{E'}\lvert f-a\rvert\dd{\mu}\leq r$$

이므로 $E'$ 위에서의 $f$의 평균값은 $D$에 속하고, 따라서 $S$에 속하지 않는다. 이는 가정에 모순이다.
:::

## Dominated convergence theorem

[예시 8](#ex8){: data-lid="vrrmo" }의 $f_n=\chi_{\{n\}}$에서 적분과 극한이 바뀌지 않은 것은 $f_n$이 $0$이 아닌 점이 $n$에 따라 계속 옮겨 가기 때문이며, 모든 $f_n$보다 크거나 같은 함수 $g$는 모든 점에서 $1$ 이상이어서 적분이 유한할 수 없다. 적분이 유한한 $g$가 존재하면 이러한 일은 일어나지 않는다.

::: 정리 15 (Dominated convergence theorem)
Measurable function $f_n:X\rightarrow\mathbb{C}$ ($n=1,2,\ldots$)과 음이 아닌 함수 $g\in L^1(\mu)$가 다음 두 조건을 만족한다 하자.

1. a.e. $x$에 대하여 극한 $f(x)=\lim_{n\rightarrow\infty}f_n(x)$가 존재한다.
2. 모든 $n$에 대하여 a.e. $\lvert f_n\rvert\leq g$이다.

극한이 존재하지 않는 점에서는 $f(x)=0$으로 두면 $f\in L^1(\mu)$이고

$$\lim_{n\rightarrow\infty}\int_X\lvert f_n-f\rvert\dd{\mu}=0,\qquad\lim_{n\rightarrow\infty}\int_X f_n\dd{\mu}=\int_X f\dd{\mu}$$

이다.
:::
::: 증명
$(f_n(x))$가 수렴하는 점들의 집합 $C$는 measurable set이고 $f$는 $\chi_Cf_n$의 점별극한이므로 measurable function이다. 두 조건이 성립하지 않는 점들을 포함하는, measure가 $0$인 집합 $N$을 택하고 $f_n,f,g$의 $N$에서의 값을 모두 $0$으로 바꾸자. 이들의 적분은 변하지 않으므로 모든 점에서 $f_n\rightarrow f$이고 $\lvert f_n\rvert\leq g$라 가정하여도 된다.

그럼 $\lvert f\rvert\leq g$이므로 $f\in L^1(\mu)$이다. $\lvert f_n-f\rvert\leq 2g$이므로 음이 아닌 함수 $2g-\lvert f_n-f\rvert$에 [정리 7](#thm7){: data-lid="4jdbk" }을 적용하면

$$\int_X 2g\dd{\mu}\leq\liminf_{n\rightarrow\infty}\int_X(2g-\lvert f_n-f\rvert)\dd{\mu}=\int_X 2g\dd{\mu}-\limsup_{n\rightarrow\infty}\int_X\lvert f_n-f\rvert\dd{\mu}$$

이다. $\int_X 2g\dd{\mu}$가 유한하므로 $\limsup\int_X\lvert f_n-f\rvert\dd{\mu}\leq 0$이고, 첫째 식을 얻는다. 둘째 식은 [명제 11](#prop11){: data-lid="o0tfw" }의 둘째 결과를 $f_n-f$에 적용하면 나온다.
:::

[정리 4](#thm4){: data-lid="r6y88" }와 [정리 7](#thm7){: data-lid="0sxx3" }에서도 가정이 a.e. 성립하는 것으로 충분하다. 가정이 성립하지 않는 점들을 포함하는 measure $0$의 집합에서 모든 함수의 값을 $0$으로 바꾸면 되기 때문이다.

$\mu(X)<\infty$이고 모든 $n$에 대하여 $\lvert f_n\rvert\leq M$인 상수 $M$이 있으면 $g=M$으로 둘 수 있다. $\mu(X)=\infty$이면 $0$이 아닌 상수함수는 $L^1(\mu)$에 속하지 않으며, 이때에는 균등수렴조차 적분과 극한의 교환을 보장하지 않는다.

::: 예시 16
$\mathbb{N}$ 위의 counting measure $\mu$에 대하여 $f_n=\frac{1}{n}\chi_{\{1,\ldots,n\}}$이라 하자. $\sup_k\lvert f_n(k)\rvert=1/n$이므로 $(f_n)$은 $0$으로 균등수렴하지만, 모든 $n$에 대하여 $\int_\mathbb{N}f_n\dd{\mu}=n\cdot\frac{1}{n}=1$이다.

모든 $n$에 대하여 $f_n\leq g$인 $g\in L^1(\mu)$가 없음을 직접 확인할 수 있다. $f_n(k)$는 $n\geq k$일 때 $1/n$, $n<k$일 때 $0$이므로 $\sup_n f_n(k)=1/k$이다. 따라서 그러한 $g$는 $g(k)\geq 1/k$를 만족하고, $\int_\mathbb{N}g\dd{\mu}\geq\sum_{k=1}^\infty 1/k=\infty$이다. ([\[해석학\] §무한급수와 수렴판정법, ⁋예시 4](/ko/math/analysis/series#ex4){: data-lid="4fizs" })

{% diagram Math/Real_Analysis/Lebesgue_Integration-1.svg width="33.64em" alt="합이 1로 같은 f_1, f_2, f_4, f_8과 이들을 모두 덮는 1/k" %}
:::

급수에 대해서는 [정리 15](#thm15){: data-lid="s8ty0" }의 $g$를 급수 자체로부터 얻을 수 있다.

::: 따름정리 17
Measurable function $f_n:X\rightarrow\mathbb{C}$ ($n=1,2,\ldots$)이 $\sum_{n=1}^\infty\int_X\lvert f_n\rvert\dd{\mu}<\infty$를 만족한다 하자. 그럼 급수 $f(x)=\sum_{n=1}^\infty f_n(x)$는 a.e. $x$에 대하여 절대수렴하고, $f\in L^1(\mu)$이며

$$\int_X f\dd{\mu}=\sum_{n=1}^\infty\int_X f_n\dd{\mu}$$

이다.
:::
::: 증명
$\varphi=\sum\lvert f_n\rvert$이라 하면 [정리 5](#thm5){: data-lid="3wj2z" }에 의해 $\int_X\varphi\dd{\mu}=\sum\int_X\lvert f_n\rvert\dd{\mu}<\infty$이다. [명제 13](#prop13){: data-lid="c7dim" }의 둘째 결과에 의해 $N=\{x\mid\varphi(x)=\infty\}$의 measure는 $0$이고, $N$ 밖에서 급수는 절대수렴한다. $g=\chi_{X\setminus N}\varphi\in L^1(\mu)$라 하면 부분합 $f_1+\cdots+f_k$의 절댓값은 $N$ 밖에서 $g$ 이하이므로, 부분합의 열에 [정리 15](#thm15){: data-lid="pj8eb" }를 적용하면 된다.
:::

[정리 15](#thm15){: data-lid="7w6zd" }는 연속적으로 변하는 매개변수에 대해서도 쓸 수 있다. 거리공간에서의 극한은 점열을 따라 확인하면 충분하기 때문이다.

::: 명제 18
거리공간 $T$에 대하여, 함수 $f:X\times T\rightarrow\mathbb{C}$가 각각의 $t\in T$마다 $f(\cdot,t)\in L^1(\mu)$를 만족한다 하고 $F(t)=\int_X f(x,t)\dd{\mu(x)}$로 두자. 음이 아닌 $g\in L^1(\mu)$와 $\mu(N)=0$인 $N\in\mathcal{M}$이 주어졌다 하자.

1. 모든 $x\in X\setminus N$에 대하여 $t\mapsto f(x,t)$가 $t_0$에서 연속이며 모든 $t\in T$에서 $\lvert f(x,t)\rvert\leq g(x)$이면, $F$는 $t_0$에서 연속이다.
2. $T$가 $\mathbb{R}$의 열린구간이고, 모든 $x\in X\setminus N$과 $t\in T$에 대하여 편도함수 $\frac{\partial f}{\partial t}(x,t)$가 존재하며 $\left\lvert\frac{\partial f}{\partial t}(x,t)\right\rvert\leq g(x)$이면, $F$는 $T$에서 미분가능하고

    $$F'(t)=\int_X\frac{\partial f}{\partial t}(x,t)\dd{\mu(x)}$$

    이다.
:::
::: 증명
1. $t_n\rightarrow t_0$인 $T$의 임의의 점열 $(t_n)$에 대하여 함수열 $f(\cdot,t_n)$에 [정리 15](#thm15){: data-lid="zznfz" }를 적용하면 $F(t_n)\rightarrow F(t_0)$이다.
2. $t\in T$를 고정하고 $t_n\rightarrow t$, $t_n\neq t$인 $T$의 임의의 점열 $(t_n)$에 대하여

    $$h_n(x)=\frac{f(x,t_n)-f(x,t)}{t_n-t}$$

    라 하자. $x\notin N$이면 $h_n(x)\rightarrow\frac{\partial f}{\partial t}(x,t)$이다. 특히 $\frac{\partial f}{\partial t}(\cdot,t)$는 measurable function들의 a.e. 점별극한이므로 measurable function으로 볼 수 있다.

    $x\notin N$일 때 $\lvert h_n(x)\rvert\leq g(x)$임을 보이자. $\lvert\alpha\rvert=1$인 $\alpha$를 $\alpha(f(x,t_n)-f(x,t))=\lvert f(x,t_n)-f(x,t)\rvert$이도록 택하고 $\psi(\tau)$를 $\alpha f(x,\tau)$의 실수부라 하면, $\psi$는 미분가능한 실함수이고 $\lvert\psi'(\tau)\rvert\leq g(x)$이다. [\[해석학\] §평균값 정리와 테일러 정리, ⁋정리 3](/ko/math/analysis/mean_value_theorem#thm3){: data-lid="cjnsc" }에 의하여

    $$\lvert f(x,t_n)-f(x,t)\rvert=\psi(t_n)-\psi(t)\leq g(x)\lvert t_n-t\rvert$$

    이다. 따라서 [정리 15](#thm15){: data-lid="fcieb" }에 의해

    $$\frac{F(t_n)-F(t)}{t_n-t}=\int_X h_n\dd{\mu}\rightarrow\int_X\frac{\partial f}{\partial t}(x,t)\dd{\mu(x)}$$

    이고, 점열 $(t_n)$이 임의이므로 원하는 결과를 얻는다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
