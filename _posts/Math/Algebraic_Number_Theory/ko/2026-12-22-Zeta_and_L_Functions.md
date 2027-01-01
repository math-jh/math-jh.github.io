---
title: "Zeta 함수와 L-함수"
description: "Dedekind zeta function의 수렴과 Euler product를 증명하고 class number formula를 진술한다. Dirichlet L-function이 1에서 0이 아님을 보여 등차수열에 속하는 prime의 density를 구하고, Chebotarev density theorem과 split completely하는 prime ideal의 density를 살펴본다."
excerpt: "Dedekind zeta function, Dirichlet L-function, 등차수열의 prime, Chebotarev density theorem"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/zeta_and_l_functions
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 11

published: false
---

급수 $\sum_{n\geq 1}n^{-1}$은 발산한다. Euler는 이 급수를 형식적으로 모든 소수 $p$에 대한 $(1-p^{-1})^{-1}$들의 곱으로 나타낼 수 있다는 것으로부터 소수가 무한히 많을 뿐 아니라 $\sum_pp^{-1}$ 또한 발산한다는 것을 알아내었다. 이번 글에서는 이 논증을 number field의 prime ideal로 확장한다. 이를 통해 특정한 방식으로 분해되는 prime ideal이 전체에서 차지하는 비율을 계산할 수 있고, 특히 Galois extension은 그 안에서 split completely하는 prime ideal들의 집합으로 결정된다는 것을 알게 된다. 

## Dedekind zeta function

::: 정의 1
Number field $\mathbb{K}$의 *Dedekind zeta function*은 $\Real(s)>1$인 복소수 $s$에 대하여 

$$\zeta_\mathbb{K}(s)=\sum_\mathfrak{a}\frac{1}{\mathfrak{N}(\mathfrak{a})^s}$$

으로 정의되는 함수이다. 여기서 $\mathfrak{a}$는 $\mathcal{O}_\mathbb{K}$의 nonzero ideal 전체를 움직인다. $\mathbb{K}=\mathbb{Q}$인 경우 이를 $\zeta(s)=\sum_{n\geq 1}n^{-s}$로 적고 *Riemann zeta function*이라 부른다. 
:::

이 급수가 실제로 수렴한다는 것은 다음 명제에서 확인한다. 증명의 핵심은 $\mathcal{O}_\mathbb{K}$의 ideal이 prime ideal들의 곱으로 유일하게 분해된다는 것이다. 

::: 명제 2
$\zeta_\mathbb{K}(s)$를 정의하는 급수는 $\Real(s)>1$에서 절대수렴하고, 임의의 $\sigma_0>1$에 대하여 $\Real(s)\geq \sigma_0$에서 균등수렴한다. 따라서 $\zeta_\mathbb{K}(s)$는 $\Real(s)>1$에서 holomorphic이다. 또, 이 영역에서 

$$\zeta_\mathbb{K}(s)=\prod_\mathfrak{p}\left(1-\frac{1}{\mathfrak{N}(\mathfrak{p})^s}\right)^{-1}$$

이고 $\zeta_\mathbb{K}(s)\neq 0$이다. 여기서 $\mathfrak{p}$는 $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal 전체를 움직인다. 
:::
::: 증명
$\sigma>1$을 실수라 하고 $n=[\mathbb{K}:\mathbb{Q}]$라 하자. $x>0$에 대하여, 모든 소인수의 absolute norm이 $x$ 이하인 ideal들의 집합을 $J_x$라 하자. $\mathfrak{N}(\mathfrak{p})\leq x$인 prime ideal은 유한히 많으므로, 이들에 대한 기하급수 $\sum_{k\geq 0}\mathfrak{N}(\mathfrak{p})^{-k\sigma}$들을 곱하면 ideal의 분해의 유일성에 의하여 

$$\prod_{\mathfrak{N}(\mathfrak{p})\leq x}\left(1-\frac{1}{\mathfrak{N}(\mathfrak{p})^\sigma}\right)^{-1}=\sum_{\mathfrak{a}\in J_x}\frac{1}{\mathfrak{N}(\mathfrak{a})^\sigma}\tag{1}$$

이다. 각각의 소수 $p$ 위에는 많아야 $n$개의 prime ideal이 있고 이들의 absolute norm은 $p$ 이상이므로, 좌변은 

$$\prod_{p\leq x}\left(1-\frac{1}{p^\sigma}\right)^{-n}\leq\left(\sum_{m\geq 1}\frac{1}{m^\sigma}\right)^n$$

이하이다. $\sigma>1$이므로 우변은 유한하고 $x$에 의존하지 않는다. $\mathfrak{N}(\mathfrak{a})\leq x$인 ideal은 모두 $J_x$에 속하므로 급수 $\sum_\mathfrak{a}\mathfrak{N}(\mathfrak{a})^{-\sigma}$는 수렴한다. $\Real(s)\geq \sigma_0$이라면 $\lvert \mathfrak{N}(\mathfrak{a})^{-s}\rvert\leq \mathfrak{N}(\mathfrak{a})^{-\sigma_0}$이므로 절대수렴과 균등수렴을 얻는다. Holomorphic function들의 균등수렴하는 급수의 합은 연속이고 그 적분은 항별로 계산할 수 있으므로, $\zeta_\mathbb{K}(s)$는 holomorphic이다. ([\[복소해석학\] §Cauchy 적분공식, ⁋정리 8](/ko/math/complex_analysis/cauchy_integral_formula#thm8){: data-lid="3wziq" }) 

$\Real(s)=\sigma>1$이라면 식 (1)은 $\sigma$를 $s$로 바꾸어도 성립하고, 

$$\left\lvert\zeta_\mathbb{K}(s)-\prod_{\mathfrak{N}(\mathfrak{p})\leq x}\left(1-\frac{1}{\mathfrak{N}(\mathfrak{p})^s}\right)^{-1}\right\rvert\leq\sum_{\mathfrak{N}(\mathfrak{a})>x}\frac{1}{\mathfrak{N}(\mathfrak{a})^\sigma}$$

이다. $x\rightarrow \infty$일 때 우변은 $0$으로 수렴하므로 원하는 식을 얻는다. 마지막으로 급수 $\sum_\mathfrak{p}\sum_{k\geq 1}\frac{1}{k}\mathfrak{N}(\mathfrak{p})^{-ks}$는 $\sum_\mathfrak{p}\sum_{k\geq 1}\mathfrak{N}(\mathfrak{p})^{-k\sigma}\leq \zeta_\mathbb{K}(\sigma)$에 의하여 절대수렴하고, 그 합의 exponential이 $\zeta_\mathbb{K}(s)$이므로 $\zeta_\mathbb{K}(s)\neq 0$이다. 
:::

이 곱을 $\zeta_\mathbb{K}(s)$의 *Euler product*라 부른다. $p$ 위에 있는 prime ideal들에 대한 인수만을 모으면 이는 $p$가 $\mathbb{K}$에서 분해되는 방식을 담고 있다. 위의 증명에서 나타난 급수를 앞으로 

$$\log\zeta_\mathbb{K}(s)=\sum_\mathfrak{p}\sum_{k\geq 1}\frac{1}{k\mathfrak{N}(\mathfrak{p})^{ks}}\tag{2}$$

으로 적는다. $s>1$이 실수라면 이는 보통의 로그함수의 값이다. 

$\zeta_\mathbb{K}(s)$를 정의하는 급수는 $s=1$에서 수렴하지 않지만, $\zeta_\mathbb{K}(s)$는 더 넓은 영역으로 확장되고, $s=1$에서의 행동은 $\mathbb{K}$의 거의 모든 invariant를 담고 있다. 우리는 다음 정리를 증명하지 않고 사용한다. 

::: 정리 3 (Class number formula)
$\zeta_\mathbb{K}(s)$는 $\mathbb{C}$ 전체에서 정의된 유리형함수로 analytic continuation된다. 그 극은 $s=1$ 하나뿐이고, 이는 residue가 

$$\frac{2^{r_1}(2\pi)^{r_2}h_\mathbb{K}R_\mathbb{K}}{\lvert\mu_\mathbb{K}\rvert\sqrt{\lvert\Delta_\mathbb{K}\rvert}}$$

인 단순극이다. 
:::

이 값은 absolute norm이 $t$ 이하인 $\mathcal{O}_\mathbb{K}$의 ideal의 개수를 $t$로 나눈 것의 $t\rightarrow \infty$에서의 극한과 같다. 하나의 ideal class에 속하는 ideal을 세는 것은 lattice의 원소를 unit을 곱하는 것을 무시하고 세는 것과 같으므로, lattice의 covolume에 들어 있는 $\sqrt{\lvert\Delta_\mathbb{K}\rvert}$과 unit의 크기를 나타내는 $R_\mathbb{K}$, $\lvert\mu_\mathbb{K}\rvert$가 나타나고, 이 극한이 ideal class에 의존하지 않으므로 $h_\mathbb{K}$가 곱해진다. $\mathbb{K}=\mathbb{Q}$인 경우 residue는 $2/2=1$이다. 

이 식의 $h_\mathbb{K}$와 $R_\mathbb{K}$는 직접 계산하기 어려운 값이므로, residue를 다른 방법으로 계산할 수 있다면 이 정리는 $h_\mathbb{K}$에 대한 정보를 준다. Quadratic field의 경우 이는 다음 절에서 다루는 함수를 통해 가능하다. 

## Dirichlet L-function

양의 정수 $m$에 대하여, group homomorphism $\chi:(\mathbb{Z}/m\mathbb{Z})^\times\rightarrow \mathbb{C}^\times$를 modulo $m$에 대한 *Dirichlet character*라 부른다. 정수 $a$가 $m$과 서로소이면 $\chi(a)=\chi(a\bmod m)$, 그렇지 않으면 $\chi(a)=0$으로 두어 $\chi$를 $\mathbb{Z}$에서 정의된 함수로 본다. 그럼 임의의 정수 $a,b$에 대하여 $\chi(ab)=\chi(a)\chi(b)$이다. $(\mathbb{Z}/m\mathbb{Z})^\times$ 위에서 항상 $1$인 Dirichlet character를 $\chi_0$으로 적자. 

Dirichlet character를 다루기 위해 일반적인 finite abelian group $G$를 생각하고, group homomorphism $G\rightarrow \mathbb{C}^\times$들이 곱셈에 대해 이루는 group을 $\widehat{G}$라 하자. 

::: 보조정리 4
Finite abelian group $G$에 대하여 다음이 성립한다. 

1. $G$의 subgroup $H$에 대하여, $\widehat{H}$의 임의의 원소는 정확히 $[G:H]$개의 방법으로 $\widehat{G}$의 원소로 확장된다. 특히 $\lvert\widehat{G}\rvert=\lvert G\rvert$이다. 
2. $g\in G$에 대하여 $\sum_{\chi\in\widehat{G}}\chi(g)$는 $g=1$일 때 $\lvert G\rvert$이고, $g\neq 1$일 때 $0$이다. 
3. $1$이 아닌 $\chi\in\widehat{G}$에 대하여 $\sum_{g\in G}\chi(g)=0$이다. 
4. $g\in G$의 order가 $f$라면, $\chi$가 $\widehat{G}$ 전체를 움직일 때 $\chi(g)$는 각각의 $f$-th root of unity를 $\lvert G\rvert/f$번씩 값으로 갖는다. 
:::
::: 증명
1. $H\neq G$라 하고 $x\in G\setminus H$를 택하자. $x^k\in H$인 가장 작은 $k\geq 1$에 대하여, $H$와 $x$로 생성되는 subgroup $H'$의 원소는 $hx^i$ ($h\in H$, $0\leq i<k$)의 꼴로 유일하게 나타나고 $[H':H]=k$이다. $\chi\in\widehat{H}$를 $H'$으로 확장하는 것은 $z^k=\chi(x^k)$인 $z\in \mathbb{C}^\times$를 택하여 $hx^i\mapsto \chi(h)z^i$로 정의하는 것과 같으므로, 정확히 $k$개의 방법이 있다. 이를 반복하면 원하는 결과를 얻고, 둘째 주장은 $H=1$인 경우이다. 
2. $g=1$이면 첫째 결과에서 나온다. $g\neq 1$이라면 $g$로 생성되는 cyclic subgroup은 $g$를 $1$로 보내지 않는 character를 갖고, 이를 $G$로 확장하여 $\psi(g)\neq 1$인 $\psi\in\widehat{G}$를 얻는다. $\chi\mapsto \psi\chi$는 $\widehat{G}$의 permutation이므로 $\psi(g)\sum_\chi\chi(g)=\sum_\chi\chi(g)$이고, 따라서 이 합은 $0$이다. 
3. $\chi(g_0)\neq 1$인 $g_0\in G$를 택하면 $\chi(g_0)\sum_g\chi(g)=\sum_g\chi(g)$이므로 이 합은 $0$이다. 
4. $g$로 생성되는 cyclic subgroup $H$에 대하여, $\widehat{H}$의 원소는 $g$를 임의의 $f$-th root of unity로 보내어 결정된다. 이제 첫째 결과를 적용하면 된다. 
:::

::: 정의 5
Modulo $m$에 대한 Dirichlet character $\chi$의 *Dirichlet $L$-function*은 $\Real(s)>1$에서 

$$L(s,\chi)=\sum_{n=1}^\infty\frac{\chi(n)}{n^s}$$

으로 정의되는 함수이다. 
:::

$\chi$는 곱을 보존하고 $\lvert\chi(n)\rvert\leq 1$이므로, [명제 2](#prop2){: data-lid="tu8ix" }의 증명을 그대로 반복하면 $\Real(s)>1$에서 이 급수는 절대수렴하고 

$$L(s,\chi)=\prod_p\left(1-\frac{\chi(p)}{p^s}\right)^{-1},\qquad \log L(s,\chi)=\sum_p\sum_{k\geq 1}\frac{\chi(p)^k}{kp^{ks}}$$

이다. 둘째 식은 $\log L(s,\chi)$의 정의이고, 그 exponential이 $L(s,\chi)$이다. $\chi=\chi_0$인 경우에는 

$$L(s,\chi_0)=\zeta(s)\prod_{p\mid m}\left(1-\frac{1}{p^s}\right)\tag{3}$$

이므로 $\zeta(s)$와 본질적으로 같다. 

::: 명제 6
다음이 성립한다. 

1. $\zeta(s)$는 $\Real(s)>0$에서 정의된 유리형함수로 확장되고, 그 극은 $s=1$에서의 residue가 $1$인 단순극 하나뿐이다. 
2. Modulo $m$에 대한 Dirichlet character $\chi\neq\chi_0$에 대하여, $\sum_n\chi(n)n^{-s}$은 $\Real(s)>0$에서 수렴하고 이 영역에서 holomorphic이다. 
:::
::: 증명
1. $\Real(s)>1$이라면 $\frac{1}{s-1}=\int_1^\infty x^{-s}\dd{x}$이므로 

    $$\zeta(s)-\frac{1}{s-1}=\sum_{n=1}^\infty\int_n^{n+1}\left(\frac{1}{n^s}-\frac{1}{x^s}\right)\dd{x}$$

    이다. $n\leq x\leq n+1$일 때 

    $$\left\lvert\frac{1}{n^s}-\frac{1}{x^s}\right\rvert=\left\lvert\int_n^x\frac{s}{u^{s+1}}\dd{u}\right\rvert\leq\frac{\lvert s\rvert}{n^{\Real(s)+1}}\tag{4}$$

    이므로, 우변의 급수는 $\Real(s)>0$의 임의의 compact subset에서 균등수렴하고 따라서 이 영역에서 holomorphic이다. 
2. $A(n)=\sum_{k=1}^n\chi(k)$라 하자. [보조정리 4](#lem4){: data-lid="1xhg8" }의 셋째 결과에 의하여 연속한 $m$개의 정수에 대한 $\chi$의 값의 합은 $0$이므로 $\lvert A(n)\rvert\leq m$이다. $\chi(n)=A(n)-A(n-1)$을 대입하여 정리하면 임의의 $N$에 대하여 

    $$\sum_{n=1}^N\frac{\chi(n)}{n^s}=\frac{A(N)}{N^s}+\sum_{n=1}^{N-1}A(n)\left(\frac{1}{n^s}-\frac{1}{(n+1)^s}\right)$$

    이다. $\Real(s)>0$이라면 $A(N)N^{-s}$은 $0$으로 수렴하고, 식 (4)에 의하여 우변의 합의 항의 절댓값은 $m\lvert s\rvert n^{-\Real(s)-1}$ 이하이므로, 주어진 급수는 $\Real(s)>0$의 임의의 compact subset에서 균등수렴한다. 
:::

증명에서 얻은 식은 $L(1,\chi)$의 값을 어림하는 데에도 유용하며, 이는 아래의 [예시 10](#ex10){: data-lid="w7cos" }에서 사용한다. 이제 다음이 이번 글에서 필요한 핵심적인 결과이다. 

::: 정리 7
Modulo $m$에 대한 Dirichlet character $\chi\neq \chi_0$에 대하여 $L(1,\chi)\neq 0$이다. 
:::
::: 증명
$G=(\mathbb{Z}/m\mathbb{Z})^\times$라 하고, 모든 $\chi\in\widehat{G}$에 대한 곱 $F(s)=\prod_\chi L(s,\chi)$를 생각하자. 어떤 $\chi\neq\chi_0$에 대하여 $L(1,\chi)=0$이면 $L(s,\chi_0)$의 단순극이 상쇄되어 $F(s)$는 $\Real(s)>0$에서 holomorphic이 된다. 우리는 이것이 $F(s)$를 나타내는 급수의 계수가 음이 아니라는 것과 모순임을 보인다. $p\nmid m$인 소수 $p$의 $G$에서의 order를 $f_p$라 하고 $g_p=\varphi(m)/f_p$라 하면, [보조정리 4](#lem4){: data-lid="6sy9v" }의 넷째 결과에 의하여 

$$\prod_{\chi\in\widehat{G}}(1-\chi(p)\x)=\prod_{\zeta^{f_p}=1}(1-\zeta\x)^{g_p}=(1-\x^{f_p})^{g_p}\tag{5}$$

이다. 따라서 $\Real(s)>1$에서 

$$F(s)=\prod_{p\nmid m}\left(1-\frac{1}{p^{f_ps}}\right)^{-g_p}=\sum_{n=1}^\infty\frac{a_n}{n^s}$$

이고, 여기서 $a_n$은 음이 아닌 정수이다. 또, $f_p\mid \varphi(m)$이므로 $(1-\x^{f_p})^{-g_p}$를 $\x$에 대한 급수로 전개하면 $\x^{k\varphi(m)}$의 계수는 모든 $k\geq 0$에 대하여 $1$ 이상이다. 따라서 $m$과 서로소인 임의의 양의 정수 $k$에 대하여 $n=k^{\varphi(m)}$이라 하면 $a_n\geq 1$이다. 

이제 어떤 $\chi\neq \chi_0$에 대하여 $L(1,\chi)=0$이라 가정하자. [명제 6](#prop6){: data-lid="z7iy9" }과 식 (3)에 의하여 $L(s,\chi_0)$은 $s=1$에서 단순극을 갖고 $\Real(s)>0$의 다른 점에서는 holomorphic이므로, $F(s)$는 $\Real(s)>0$ 전체에서 holomorphic이다. 그럼 [\[복소해석학\] §멱급수와 해석성, ⁋정리 1](/ko/math/complex_analysis/power_series_and_analyticity#thm1){: data-lid="2p3bd" }에 의하여 $2$를 중심으로 하는 $F$의 Taylor series는 $\lvert s-2\rvert<2$에서 $F(s)$로 수렴한다. $F(s)$의 급수는 $2$의 근방에서 균등수렴하므로 [\[복소해석학\] §Cauchy 적분공식, ⁋정리 2](/ko/math/complex_analysis/cauchy_integral_formula#thm2){: data-lid="gippx" }에 의하여 이를 항별로 미분할 수 있고, 따라서 $0<r<2$에 대하여 

$$F(2-r)=\sum_{k=0}^\infty\frac{(-r)^k}{k!}\sum_{n=1}^\infty\frac{a_n(-\log n)^k}{n^2}=\sum_{n=1}^\infty\frac{a_n}{n^2}\sum_{k=0}^\infty\frac{(r\log n)^k}{k!}=\sum_{n=1}^\infty\frac{a_n}{n^{2-r}}$$

이다. 여기서 모든 항이 음이 아니므로 합의 순서를 바꿀 수 있다. 즉 급수 $\sum_na_nn^{-s}$은 모든 실수 $s>0$에서 수렴한다. 그러나 $s=1/\varphi(m)$일 때 

$$\sum_{n=1}^\infty\frac{a_n}{n^{1/\varphi(m)}}\geq\sum_{\gcd(k,m)=1}\frac{1}{k}\geq\sum_{j\geq 0}\frac{1}{1+jm}=\infty$$

이므로 모순이다. 
:::

증명에서 사용한 함수 $F(s)$는 cyclotomic field의 Dedekind zeta function과 거의 같다. 

::: 명제 8
$\Real(s)>1$에서 다음이 성립한다. 

1. $\mathbb{K}=\mathbb{Q}(\zeta_m)$이라 하면, modulo $m$에 대한 모든 Dirichlet character $\chi$에 대한 곱으로서 

    $$\zeta_\mathbb{K}(s)=\prod_{\mathfrak{p}\mid m}\left(1-\frac{1}{\mathfrak{N}(\mathfrak{p})^s}\right)^{-1}\prod_\chi L(s,\chi)$$

    이다. 여기서 $\mathfrak{p}\mid m$은 $\mathfrak{p}$가 $m$의 소인수 위에 있는 prime ideal이라는 뜻이다. 
2. $\mathbb{K}$가 quadratic field이고 $D=\lvert\Delta_\mathbb{K}\rvert$라 하면, 소수 $p$에 대하여 $\chi_\mathbb{K}(p)$의 값을 갖는 modulo $D$에 대한 Dirichlet character $\chi_\mathbb{K}$가 존재하고 $\zeta_\mathbb{K}(s)=\zeta(s)L(s,\chi_\mathbb{K})$이다. 
:::
::: 증명
1. $p\nmid m$이라면 [§이차체와 원분체, ⁋정리 5](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm5){: data-lid="itunp" }에 의하여 $p$ 위에는 absolute norm이 $p^{f_p}$인 $g_p$개의 prime ideal이 있다. 따라서 이들에 대한 Euler product의 인수는 식 (5)에 $\x=p^{-s}$을 대입한 것의 역수이다. $p\mid m$인 경우 모든 $\chi$에 대하여 $\chi(p)=0$이다. 
2. [§이차체와 원분체, ⁋정리 9](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm9){: data-lid="oiham" }의 $\chi:(\mathbb{Z}/D\mathbb{Z})^\times\rightarrow\{\pm 1\}$을 $\chi_\mathbb{K}$라 하면 $p\nmid D$인 $p$에 대하여 주어진 조건이 성립하고, $p\mid D$라면 $p$는 ramified이므로 양쪽의 값이 모두 $0$이다. 이제 $p$ 위에 있는 prime ideal에 대한 $\zeta_\mathbb{K}(s)$의 Euler product의 인수의 역수는, $p$가 split completely할 때 $(1-p^{-s})^2$, inert일 때 $1-p^{-2s}$, ramified일 때 $1-p^{-s}$이다. 이들은 모두 $(1-p^{-s})(1-\chi_\mathbb{K}(p)p^{-s})$과 같다. 
:::

둘째 결과에서 $\zeta(s)$의 $s=1$에서의 residue는 $1$이므로, $\zeta_\mathbb{K}(s)$의 residue는 $L(1,\chi_\mathbb{K})$이다. 이를 [정리 3](#thm3){: data-lid="gu4ym" }과 비교하면 다음을 얻는다. 

::: 따름정리 9
Quadratic field $\mathbb{K}$와 $D=\lvert\Delta_\mathbb{K}\rvert$에 대하여, $\mathbb{K}$가 imaginary quadratic field라면 

$$L(1,\chi_\mathbb{K})=\frac{2\pi h_\mathbb{K}}{\lvert \mathcal{O}_\mathbb{K}^\times\rvert\sqrt{D}}$$

이고, $\mathbb{K}$가 fundamental unit이 $\varepsilon>1$인 real quadratic field라면 

$$L(1,\chi_\mathbb{K})=\frac{2h_\mathbb{K}\log\varepsilon}{\sqrt{D}}$$

이다. 
:::
::: 증명
$\mathbb{K}$가 imaginary quadratic field라면 $r_1=0$, $r_2=1$, $R_\mathbb{K}=1$이고 $\mathcal{O}_\mathbb{K}^\times=\mu_\mathbb{K}$이다. Real quadratic field라면 $r_1=2$, $r_2=0$, $\lvert\mu_\mathbb{K}\rvert=2$이고 $R_\mathbb{K}=\log\varepsilon$이다. ([§Dirichlet 단원 정리, ⁋명제 10](/ko/math/algebraic_number_theory/unit_theorem#prop10){: data-lid="5eg2h" } 직전의 논의) 
:::

$h_\mathbb{K}$는 정수이므로, 이를 결정하기 위해서는 $L(1,\chi_\mathbb{K})$를 적당한 오차 안에서만 알면 된다. 

::: 예시 10
$\chi=\chi_\mathbb{K}$라 하고, $D$의 배수 $N$에 대하여 $S_N=\sum_{n=1}^N\chi(n)/n$이라 하자. $A(N)=0$이므로 [명제 6](#prop6){: data-lid="66b72" }의 증명에서와 같이 

$$L(1,\chi)-S_N=\sum_{n>N}A(n)\left(\frac{1}{n}-\frac{1}{n+1}\right)$$

이고, $A(n)$은 $n$을 $D$로 나눈 나머지에만 의존한다. 따라서 $A(n)$의 최솟값과 최댓값을 $A_-,A_+$라 하면 

$$S_N+\frac{A_-}{N+1}\leq L(1,\chi)\leq S_N+\frac{A_+}{N+1}$$

이다. 

1. $\mathbb{K}=\mathbb{Q}(\sqrt{-5})$라 하자. $D=20$이고 $\chi$는 $1,3,7,9$에서 $1$, $11,13,17,19$에서 $-1$이다. ([§이차체와 원분체, ⁋예시 10](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#ex10){: data-lid="rdug5" }) 따라서 $A_-=0$, $A_+=4$이고 

    $$S_{20}=1+\frac{1}{3}+\frac{1}{7}+\frac{1}{9}-\frac{1}{11}-\frac{1}{13}-\frac{1}{17}-\frac{1}{19}=1.3080\cdots$$

    이다. $\lvert \mathcal{O}_\mathbb{K}^\times\rvert=2$이므로 [따름정리 9](#cor9){: data-lid="xmn2j" }에 의하여 $h_\mathbb{K}=\frac{\sqrt{20}}{\pi}L(1,\chi)$이고, 위의 부등식을 $N=20$에 적용하면 $1.86<h_\mathbb{K}<2.14$이다. 따라서 $h_\mathbb{K}=2$이고, 이는 [§Minkowski 이론과 class number, ⁋예시 8](/ko/math/algebraic_number_theory/minkowski_theory#ex8){: data-lid="gvyck" }의 결과와 일치한다. 이로부터 거꾸로 $L(1,\chi)=2\pi/\sqrt{20}=1.4049\cdots$을 얻는다. 
2. $\mathbb{K}=\mathbb{Q}(\sqrt{-23})$이라 하자. $D=23$이고, $\mathbb{K}\subseteq \mathbb{Q}(\zeta_{23})$이므로 $\chi$는 르장드르 기호 $(-/23)$이다. 이는 $1,2,3,4,6,8,9,12,13,16,18$에서 $1$이고 나머지 $11$개의 reduced residue class에서 $-1$이다. 이로부터 $A_-=0$, $A_+=5$이고 $S_{23}=1.8380\cdots$이다. $h_\mathbb{K}=\frac{\sqrt{23}}{\pi}L(1,\chi)$이므로 $2.80<h_\mathbb{K}<3.13$, 즉 $h_\mathbb{K}=3$이다. 
3. $\mathbb{K}=\mathbb{Q}(\sqrt{10})$이라 하자. $D=40$이고 $\varepsilon=3+\sqrt{10}$이며, $\chi$는 $1,3,9,13,27,31,37,39$에서 $1$이고 나머지 $8$개의 reduced residue class에서 $-1$이다. 이로부터 $A_-=-2$, $A_+=2$이고 $S_{40}=1.1422\cdots$이다. $h_\mathbb{K}=\frac{\sqrt{40}}{2\log \varepsilon}L(1,\chi)$이므로 $1.90<h_\mathbb{K}<2.08$, 즉 $h_\mathbb{K}=2$이다. 
:::

## Dirichlet density

식 (2)에서 $k\geq 2$인 항들의 합은 $s\geq 1$에서 bounded이다. 실제로 $\mathfrak{N}(\mathfrak{p})\geq 2$이므로 실수 $s>1$에 대하여 

$$\sum_\mathfrak{p}\sum_{k\geq 2}\frac{1}{k\mathfrak{N}(\mathfrak{p})^{ks}}\leq\sum_\mathfrak{p}\frac{1}{\mathfrak{N}(\mathfrak{p})^2}\cdot\frac{1}{1-\mathfrak{N}(\mathfrak{p})^{-1}}\leq 2\zeta_\mathbb{K}(2)$$

이다. 한편 [정리 3](#thm3){: data-lid="0uzn5" }에 의하여 $(s-1)\zeta_\mathbb{K}(s)$는 $s\rightarrow 1^+$일 때 양수로 수렴한다. 따라서 $s\rightarrow 1^+$일 때 

$$\sum_\mathfrak{p}\frac{1}{\mathfrak{N}(\mathfrak{p})^s}=\log\frac{1}{s-1}+O(1)\tag{6}$$

이다. $\mathbb{K}=\mathbb{Q}$인 경우에는 [정리 3](#thm3){: data-lid="d3grx" } 대신 [명제 6](#prop6){: data-lid="tqn1v" }을 사용하면 된다. 이를 기준으로 삼아 prime ideal들의 집합의 크기를 비교할 수 있다. 

::: 정의 11
$\mathcal{O}_\mathbb{K}$의 nonzero prime ideal들의 집합 $S$에 대하여, 극한 

$$\delta(S)=\lim_{s\rightarrow 1^+}\frac{\sum_{\mathfrak{p}\in S}\mathfrak{N}(\mathfrak{p})^{-s}}{\log\frac{1}{s-1}}$$

이 존재한다면 이를 $S$의 *Dirichlet density*라 부른다. 
:::

식 (6)에 의하여 모든 prime ideal의 집합의 density는 $1$이고, finite set의 density는 $0$이다. 따라서 density가 $0$이 아닌 집합은 무한집합이다. 또, 서로소인 두 집합의 density가 존재한다면 이들의 합집합의 density는 그 합이고, density가 $0$인 집합을 더하거나 빼는 것은 density를 바꾸지 않는다. 특히 $f(\mathfrak{p}\mid p)\geq 2$인 $\mathfrak{p}$들의 집합은 $\sum_\mathfrak{p}\mathfrak{N}(\mathfrak{p})^{-s}\leq [\mathbb{K}:\mathbb{Q}]\sum_pp^{-2}$이므로 density가 $0$이다. 

::: 정리 12 (Dirichlet)
양의 정수 $m$과 서로소인 정수 $a$에 대하여, $p\equiv a\pmod{m}$인 소수 $p$들의 집합의 Dirichlet density는 $1/\varphi(m)$이다. 특히 이러한 소수는 무한히 많다. 
:::
::: 증명
Modulo $m$에 대한 Dirichlet character $\chi$에 대하여, 식 (6)을 얻을 때와 같은 방식으로 실수 $s>1$에 대하여 $\log L(s,\chi)=\sum_p\chi(p)p^{-s}+O(1)$이다. 여기에 $\chi(a)^{-1}$을 곱하고 모든 $\chi$에 대해 더하면, [보조정리 4](#lem4){: data-lid="u71cl" }의 둘째 결과를 $pa^{-1}\in(\mathbb{Z}/m\mathbb{Z})^\times$에 적용하여 

$$\sum_\chi\chi(a)^{-1}\log L(s,\chi)=\sum_p\left(\sum_\chi\chi(pa^{-1})\right)\frac{1}{p^s}+O(1)=\varphi(m)\sum_{p\equiv a}\frac{1}{p^s}+O(1)$$

을 얻는다. 여기서 가운데의 합은 $p\nmid m$인 prime에 대한 것이다. 

$\chi=\chi_0$인 경우 식 (3)과 [명제 6](#prop6){: data-lid="3hx0m" }에 의하여 $\log L(s,\chi_0)=\log\frac{1}{s-1}+O(1)$이다. $\chi\neq \chi_0$이라면 [정리 7](#thm7){: data-lid="h2sjz" }에 의하여 $s\rightarrow 1^+$일 때 $L(s,\chi)$는 $0$이 아닌 $L(1,\chi)$로 수렴한다. 따라서 $L(1,\chi)$의 근방에서 정의된 연속인 로그함수와 $\log L(s,\chi)$의 차는 $1$에 충분히 가까운 $s>1$에 대하여 $2\pi i \mathbb{Z}$의 값을 갖는 연속함수, 즉 상수이고, $\log L(s,\chi)$는 bounded이다. 그럼 위의 식의 좌변은 $\log\frac{1}{s-1}+O(1)$이므로 원하는 결과를 얻는다. 
:::

[\[정수론\] §소수, ⁋정리 7](/ko/math/number_theory/primes#thm7){: data-lid="59c21" }은 $m=4$, $a=3$인 경우에 해당한다. 그 증명은 임의의 $m$과 $a$로 일반화되지 않지만, 위의 증명은 모든 $a$를 동시에 다룬다. 

$p=2$를 제외하면 $p\equiv 1\pmod{m}$인 것은 $p$가 $\mathbb{Q}(\zeta_m)$에서 split completely하는 것과 같으므로 ([§이차체와 원분체, ⁋따름정리 6](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#cor6){: data-lid="w5mfw" }), [정리 12](#thm12){: data-lid="q6b8q" }는 $\mathbb{Q}(\zeta_m)$에서 split completely하는 prime들의 density가 $1/[\mathbb{Q}(\zeta_m):\mathbb{Q}]$라는 것을 보여준다. 이는 일반적인 Galois extension에서도 성립한다. 

::: 명제 13
Number field의 Galois extension $\mathbb{L}/\mathbb{K}$에 대하여, $\mathbb{L}$에서 split completely하는 $\mathcal{O}_\mathbb{K}$의 prime ideal들의 집합의 Dirichlet density는 $1/[\mathbb{L}:\mathbb{K}]$이다. 
:::
::: 증명
$n=[\mathbb{L}:\mathbb{K}]$라 하고, 식 (6)을 $\mathbb{L}$에 적용하자. $\mathcal{O}_\mathbb{L}$의 prime ideal $\mathfrak{P}$가 $\mathfrak{p}$ 위에 있다면 $\mathfrak{N}(\mathfrak{P})=\mathfrak{N}(\mathfrak{p})^{f(\mathfrak{P}\mid \mathfrak{p})}$이다. $f(\mathfrak{P}\mid \mathfrak{p})\geq 2$인 $\mathfrak{P}$에 대한 $\mathfrak{N}(\mathfrak{P})^{-s}$의 합은 $n\sum_\mathfrak{p}\mathfrak{N}(\mathfrak{p})^{-2}$ 이하이고, $\mathfrak{p}$가 $\mathbb{L}$에서 ramified인 $\mathfrak{P}$는 유한히 많다. 남은 $\mathfrak{P}$는 $e(\mathfrak{P}\mid \mathfrak{p})=f(\mathfrak{P}\mid \mathfrak{p})=1$인 것들이고, $\mathbb{L}/\mathbb{K}$가 Galois extension이므로 이는 $\mathfrak{p}$가 split completely하는 것과 동치이다. 이러한 $\mathfrak{p}$ 위에는 absolute norm이 $\mathfrak{N}(\mathfrak{p})$인 $n$개의 prime ideal이 있으므로, split completely하는 $\mathfrak{p}$들의 집합을 $S$라 하면 

$$\log\frac{1}{s-1}+O(1)=\sum_\mathfrak{P}\frac{1}{\mathfrak{N}(\mathfrak{P})^s}=n\sum_{\mathfrak{p}\in S}\frac{1}{\mathfrak{N}(\mathfrak{p})^s}+O(1)$$

이다. 
:::

::: 따름정리 14
Number field $\mathbb{K}$의 finite extension $\mathbb{E}$에 대하여, $\mathbb{E}$에서 split completely하는 $\mathcal{O}_\mathbb{K}$의 prime ideal들의 집합을 $\mathcal{S}(\mathbb{E}/\mathbb{K})$라 하자. 그럼 다음이 성립한다. 

1. $\mathbb{L}/\mathbb{K}$와 $\mathbb{M}/\mathbb{K}$가 하나의 algebraic closure에 포함된 Galois extension이라면, $\mathbb{L}\subseteq \mathbb{M}$인 것과 $\mathcal{S}(\mathbb{M}/\mathbb{K})\setminus \mathcal{S}(\mathbb{L}/\mathbb{K})$의 Dirichlet density가 $0$인 것이 동치이다. 특히 $\mathcal{S}(\mathbb{L}/\mathbb{K})$와 $\mathcal{S}(\mathbb{M}/\mathbb{K})$가 유한히 많은 원소를 제외하고 일치한다면 $\mathbb{L}=\mathbb{M}$이다. 
2. $\mathbb{E}\neq \mathbb{K}$라면 $\mathcal{S}(\mathbb{E}/\mathbb{K})$에 속하지 않는 prime ideal이 무한히 많다. 
:::
::: 증명
1. $\mathbb{L}\subseteq \mathbb{M}$이라면 $\mathcal{S}(\mathbb{M}/\mathbb{K})\subseteq \mathcal{S}(\mathbb{L}/\mathbb{K})$이다. 거꾸로 주어진 차집합의 density가 $0$이라 하자. [§분해군과 Frobenius, ⁋따름정리 6](/ko/math/algebraic_number_theory/frobenius_elements#cor6){: data-lid="ny2tl" }에 의하여 $\mathcal{S}(\mathbb{L}\mathbb{M}/\mathbb{K})=\mathcal{S}(\mathbb{L}/\mathbb{K})\cap \mathcal{S}(\mathbb{M}/\mathbb{K})$이므로, 이는 $\mathcal{S}(\mathbb{M}/\mathbb{K})$에서 density가 $0$인 집합을 뺀 것이다. [명제 13](#prop13){: data-lid="r5137" }을 양쪽에 적용하면 $[\mathbb{L}\mathbb{M}:\mathbb{K}]=[\mathbb{M}:\mathbb{K}]$, 즉 $\mathbb{L}\subseteq \mathbb{M}$이다. 
2. $\mathbb{E}$를 포함하는 가장 작은 $\mathbb{K}$의 Galois extension을 $\mathbb{L}$이라 하면, [§분해군과 Frobenius, ⁋따름정리 6](/ko/math/algebraic_number_theory/frobenius_elements#cor6){: data-lid="y2m0b" }에 의하여 $\mathcal{S}(\mathbb{E}/\mathbb{K})=\mathcal{S}(\mathbb{L}/\mathbb{K})$이고 그 density는 $1/[\mathbb{L}:\mathbb{K}]\leq 1/2$이다. 따라서 여집합의 density는 $1/2$ 이상이다. 
:::

첫째 결과에서 Galois extension이라는 가정은 필요하다. $\mathbb{Q}(\sqrt[3]{2})$와 $\mathbb{Q}(\zeta_3\sqrt[3]{2})$는 서로 다른 field이지만, 이들을 포함하는 가장 작은 $\mathbb{Q}$의 Galois extension이 같으므로 둘에서 split completely하는 prime은 같다. 

## Chebotarev density theorem

$\mathfrak{p}$가 $\mathbb{L}$에서 split completely하는 것은 $\mathfrak{p}$ 위에 있는 prime ideal의 Frobenius element가 $1$인 것과 동치이다. ([§분해군과 Frobenius, ⁋명제 8](/ko/math/algebraic_number_theory/frobenius_elements#prop8){: data-lid="7inqx" }) 다음 정리는 $1$이 아닌 conjugacy class에 대해서도 [명제 13](#prop13){: data-lid="fwxlm" }과 같은 결과가 성립한다는 것을 보여준다. 이 정리 또한 증명하지 않고 진술만 한다. 

::: 정리 15 (Chebotarev)
Number field의 Galois extension $\mathbb{L}/\mathbb{K}$와 $G=\Gal(\mathbb{L}/\mathbb{K})$의 conjugacy class $C$에 대하여, $\mathbb{L}$에서 unramified이고 그 위에 있는 $\mathfrak{P}$의 Frobenius element $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$가 $C$에 속하는 $\mathcal{O}_\mathbb{K}$의 prime ideal들의 집합의 Dirichlet density는 $\lvert C\rvert/\lvert G\rvert$이다. 
:::

$\mathbb{L}=\mathbb{Q}(\zeta_m)$, $\mathbb{K}=\mathbb{Q}$인 경우 $p\nmid m$의 Frobenius element는 $\sigma_p$이므로 ([§분해군과 Frobenius, ⁋명제 12](/ko/math/algebraic_number_theory/frobenius_elements#prop12){: data-lid="w8mpx" }) 이는 [정리 12](#thm12){: data-lid="2ivqe" }와 같은 결과이다. 이 정리에 의하여 $G$의 임의의 원소는 무한히 많은 prime ideal의 Frobenius element로 나타난다. 

::: 예시 16
$h=\x^3-\x-1$의 $\mathbb{Q}$ 위에서의 splitting field를 $\mathbb{L}$이라 하면 $\Gal(\mathbb{L}/\mathbb{Q})\cong S_3$이고 $\mathbb{L}$에서 ramified인 prime은 $23$뿐이다. ([§분해군과 Frobenius, ⁋예시 14](/ko/math/algebraic_number_theory/frobenius_elements#ex14){: data-lid="jq63h" }) $p\neq 23$이라면 $\overline{h}\in \mathbb{F}_p[\x]$의 irreducible factor들의 degree는 Frobenius element의 cycle들의 길이이다. $S_3$의 conjugacy class는 항등원, 세 개의 transposition, 두 개의 $3$-cycle로 이루어지므로, [정리 15](#thm15){: data-lid="ja3ra" }에 의하여 $\overline{h}$가 서로 다른 세 일차식의 곱인 $p$의 density는 $1/6$, 일차식과 irreducible 이차식의 곱인 $p$의 density는 $1/2$, irreducible인 $p$의 density는 $1/3$이다. $10^5$ 이하의 prime 중 $23$을 제외한 $9591$개를 직접 확인하면 이들은 각각 $1567$, $4823$, $3201$개이고, 그 비율은 $0.163$, $0.503$, $0.334$이다. 

특히 $h$가 $\mathbb{F}_p$에서 해를 갖는 $p$의 density는 $2/3$이다. 이 값은 $h$의 해 $\theta$에 대하여 $\mathbb{Q}(\theta)$에서 $p$ 위에 residue degree가 $1$인 prime ideal이 존재하는 $p$의 density이기도 하며, 이는 $1/[\mathbb{Q}(\theta):\mathbb{Q}]=1/3$과 다르다. 한편 $\mathbb{Q}(\theta)$에서 split completely하는 $p$의 density는 $1/6$으로 역시 $1/3$이 아니므로, [명제 13](#prop13){: data-lid="foj45" }에서 Galois extension이라는 가정은 생략할 수 없다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *A course in arithmetic*, Springer, 1973.
