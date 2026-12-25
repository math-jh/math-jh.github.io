---
title: "푸리에 변환"
description: "유클리드 공간 위의 적분가능한 함수에 대하여 convolution과 Fourier transform을 정의하고, 미분과 convolution이 Fourier transform에 의해 곱셈으로 바뀜을 보인다. Riemann–Lebesgue lemma와 inversion formula를 증명한다."
excerpt: "Convolution, 적분가능한 함수의 Fourier transform, Riemann–Lebesgue lemma, inversion formula"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/fourier_transform
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 16

published: false

---

[§정규직교기저와 푸리에 급수](/ko/math/real_analysis/orthonormal_bases){: data-lid="1xs2y" }에서는 주기가 $2\pi$인 함수를 $e^{int}$들로 전개하였다. 주기를 갖지 않는 $\mathbb{R}$ 위의 함수에 대해서는 정수 $n$만으로는 부족하고, 모든 실수 $t$에 대하여 $e^{ixt}$를 생각해야 한다. 이 함수들은 $L^2(\mathbb{R})$에 속하지 않으므로 orthonormal set의 이론을 그대로 적용할 수는 없다. 그러나 $f\in L^1(\mathbb{R})$이면 $f(x)e^{-ixt}$의 적분은 모든 $t$에 대하여 정의되고, 이 글에서는 이로부터 얻어지는 $t$에 대한 함수를 살펴본다. 아래에서 measure는 모두 $\mathbb{R}^k$의 Lebesgue measure이고, $x\cdot t=x_1t_1+\cdots+x_kt_k$이다.

## Convolution

::: 정리 1
$1\leq p\leq\infty$이고 $f\in L^1(\mathbb{R}^k)$, $g\in L^p(\mathbb{R}^k)$라 하자. A.e. $x$에 대하여 $y\mapsto f(x-y)g(y)$는 $L^1(\mathbb{R}^k)$에 속하고, 이러한 $x$에서 정의된 함수

$$(f\ast g)(x)=\int_{\mathbb{R}^k}f(x-y)g(y)\dd{y}$$

는 $L^p(\mathbb{R}^k)$에 속하며 $\lVert f\ast g\rVert_p\leq\lVert f\rVert_1\lVert g\rVert_p$이다.
:::
::: 증명
$f$와 $g$를 measure가 $0$인 집합에서 바꾸어도 각각의 $x$에 대하여 $f(x-y)g(y)$는 $y$에 대해 measure가 $0$인 집합에서만 바뀐다. 따라서 [§가측함수, ⁋명제 16](/ko/math/real_analysis/measurable_functions#prop16){: data-lid="0jsm6" }에 의해 $f$와 $g$가 Borel function이라 하여도 된다. $(x,y)\mapsto x-y$는 연속이므로 $(x,y)\mapsto f(x-y)g(y)$는 $\mathbb{R}^{2k}$ 위의 Borel function이고, [§곱측도와 Fubini 정리, ⁋정리 6](/ko/math/real_analysis/product_measures#thm6){: data-lid="w4h3v" }에 의해

$$F(x)=\int_{\mathbb{R}^k}\lvert f(x-y)\rvert\lvert g(y)\rvert\dd{y}$$

는 $x$에 대한 measurable function이다.

$\lVert F\rVert_p\leq\lVert f\rVert_1\lVert g\rVert_p$임을 보이자. $p=\infty$이면 자명하다. $1<p<\infty$이고 $q$가 $p$의 conjugate exponent이면, measure $\lvert f(x-y)\rvert\dd{y}$에 대하여 함수 $\lvert g\rvert$와 $1$에 [§Lp 공간, ⁋정리 3](/ko/math/real_analysis/lp_spaces#thm3){: data-lid="axtwl" }을 적용하여

$$F(x)^p\leq\lVert f\rVert_1^{p/q}\int_{\mathbb{R}^k}\lvert f(x-y)\rvert\lvert g(y)\rvert^p\dd{y}\tag{1}$$

를 얻는다. $p=1$일 때에는 $p/q=0$으로 두면 (1)이 등호로 성립한다. (1)을 $x$에 대하여 적분하고 우변의 적분의 순서를 바꾸면

$$\lVert F\rVert_p^p\leq\lVert f\rVert_1^{p/q}\int_{\mathbb{R}^k}\lvert g(y)\rvert^p\left(\int_{\mathbb{R}^k}\lvert f(x-y)\rvert\dd{x}\right)\dd{y}=\lVert f\rVert_1^{p/q+1}\lVert g\rVert_p^p=\lVert f\rVert_1^p\lVert g\rVert_p^p$$

이다. 특히 a.e. $F(x)<\infty$이고, 이러한 $x$에서 $f\ast g$가 정의된다. $f(x-y)g(y)$의 실수부와 허수부의 positive part와 negative part에 [§곱측도와 Fubini 정리, ⁋정리 6](/ko/math/real_analysis/product_measures#thm6){: data-lid="v9wst" }을 적용하면 $f\ast g$는 measurable function이고, $\lvert f\ast g\rvert\leq F$이므로 원하는 부등식을 얻는다.
:::

함수 $f\ast g$를 $f$와 $g$의 *convolution*이라 부른다. $y$를 $x-y$로 치환하면 $f\ast g=g\ast f$이고, $f,g,h\in L^1(\mathbb{R}^k)$이면 적분의 순서를 바꾸어 a.e. $(f\ast g)\ast h=f\ast(g\ast h)$임을 확인할 수 있다. 따라서 $L^1(\mathbb{R}^k)$는 convolution을 곱셈으로 하는 $\mathbb{C}$-algebra이다.

두 인자의 지수가 conjugate exponent이면 convolution은 모든 점에서 정의되고, 인자들보다 좋은 성질을 갖는다.

::: 명제 2
$1\leq p<\infty$이고 $q$가 $p$의 conjugate exponent라 하자. $f\in L^p(\mathbb{R}^k)$, $g\in L^q(\mathbb{R}^k)$이면 $(f\ast g)(x)$는 모든 $x\in\mathbb{R}^k$에 대하여 정의되고, $f\ast g$는 균등연속이며 $\sup\lvert f\ast g\rvert\leq\lVert f\rVert_p\lVert g\rVert_q$이다.
:::
::: 증명
$\varphi(y)=f(-y)$라 하면 $f(x-y)=\varphi_x(y)$이므로, [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="eudx0" }에 의해 $(f\ast g)(x)$가 정의되고 그 절댓값은 $\lVert f\rVert_p\lVert g\rVert_q$ 이하이다. 같은 정리에 의해

$$\lvert(f\ast g)(x)-(f\ast g)(x')\rvert\leq\lVert\varphi_x-\varphi_{x'}\rVert_p\lVert g\rVert_q$$

이므로, [§수렴의 종류, ⁋명제 5](/ko/math/real_analysis/modes_of_convergence#prop5){: data-lid="rg33m" }에 의해 $f\ast g$는 균등연속이다.
:::

$\varphi\in L^1(\mathbb{R}^k)$가 $\int\varphi\dd{m}=1$을 만족한다 하고, $s>0$에 대하여

$$\varphi^{(s)}(x)=s^{-k}\varphi(x/s)$$

라 하자. [§Lebesgue 측도, ⁋따름정리 8](/ko/math/real_analysis/lebesgue_measure#cor8){: data-lid="myw0q" }에 의해 $\int\varphi^{(s)}\dd{m}=1$이고 $\lVert\varphi^{(s)}\rVert_1=\lVert\varphi\rVert_1$이다. $s$가 작아지면 $\varphi^{(s)}$의 적분의 대부분은 $0$의 작은 근방에서 얻어지므로, $(g\ast\varphi^{(s)})(x)$는 $x$ 근처에서의 $g$의 가중평균에 가까워진다.

::: 정리 3
$\varphi\in L^1(\mathbb{R}^k)$이고 $\int\varphi\dd{m}=1$이라 하자.

1. $1\leq p<\infty$이고 $g\in L^p(\mathbb{R}^k)$이면 $\lim_{s\rightarrow 0}\lVert g\ast\varphi^{(s)}-g\rVert_p=0$이다.
2. $g\in L^\infty(\mathbb{R}^k)$가 점 $x$에서 연속이면 $\lim_{s\rightarrow 0}(g\ast\varphi^{(s)})(x)=g(x)$이다.
:::
::: 증명
$(g\ast\varphi^{(s)})(x)=\int g(x-y)\varphi^{(s)}(y)\dd{y}$에서 $y=sz$로 치환하면

$$(g\ast\varphi^{(s)})(x)-g(x)=\int_{\mathbb{R}^k}(g(x-sz)-g(x))\varphi(z)\dd{z}\tag{2}$$

이다.

1. (2)에 [정리 1](#thm1){: data-lid="ujcrz" }의 증명에서와 같이 measure $\lvert\varphi(z)\rvert\dd{z}$에 대한 Hölder's inequality를 적용하고 $x$에 대하여 적분한 뒤 순서를 바꾸면

    $$\lVert g\ast\varphi^{(s)}-g\rVert_p^p\leq\lVert\varphi\rVert_1^{p-1}\int_{\mathbb{R}^k}\lVert g_{sz}-g\rVert_p^p\lvert\varphi(z)\rvert\dd{z}$$

    이다. [§수렴의 종류, ⁋명제 5](/ko/math/real_analysis/modes_of_convergence#prop5){: data-lid="mbdxp" }에 의해 각각의 $z$에 대하여 $\lVert g_{sz}-g\rVert_p\rightarrow 0$이고, 피적분함수는 $(2\lVert g\rVert_p)^p\lvert\varphi(z)\rvert$ 이하이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="ei3ml" }에 의해 우변은 $0$으로 수렴한다.
2. (2)의 피적분함수는 각각의 $z$에 대하여 $0$으로 수렴하고, a.e. $z$에서 그 절댓값은 $2\lVert g\rVert_\infty\lvert\varphi(z)\rvert$ 이하이다. 따라서 같은 정리에 의해 결론을 얻는다.
:::

## Fourier transform의 정의와 성질

::: 정의 4
$f\in L^1(\mathbb{R}^k)$에 대하여

$$\hat{f}(t)=\int_{\mathbb{R}^k}f(x)e^{-ix\cdot t}\dd{x}\qquad(t\in\mathbb{R}^k)$$

로 정의한 함수 $\hat{f}:\mathbb{R}^k\rightarrow\mathbb{C}$를 $f$의 *Fourier transform*이라 부른다.
:::

$\lvert f(x)e^{-ix\cdot t}\rvert=\lvert f(x)\rvert$이므로 이 적분은 모든 $t$에 대하여 정의된다. 지수의 부호와 $2\pi$의 위치는 문헌마다 다르다. 우리의 선택은 Fourier coefficient의 정의와 같은 지수 $e^{-int}$를 쓰고 $\mathbb{R}^k$의 measure를 $m$ 그대로 두는 것이다. $f\in L^1(\mathbb{R})$이 $(-\pi,\pi)$의 밖에서 $0$이면, 이를 $(-\pi,\pi)$로 제한하여 얻어지는 $L^1(\mathbb{T})$의 원소의 $n$번째 Fourier coefficient는 $\frac{1}{2\pi}\hat{f}(n)$이다.

Fourier transform이 유용한 이유는 평행이동, convolution, 미분과 같은 연산이 $\hat{f}$에 대해서는 곱셈으로 바뀌기 때문이다.

::: 명제 5
$f,g\in L^1(\mathbb{R}^k)$라 하자.

1. $a\in\mathbb{R}^k$이면 $f_a$의 Fourier transform은 $e^{-ia\cdot t}\hat{f}(t)$이고, $e^{ix\cdot a}f(x)$의 Fourier transform은 $\hat{f}(t-a)$이다.
2. $s>0$이면 $f(x/s)$의 Fourier transform은 $s^k\hat{f}(st)$이고, 따라서 $f^{(s)}$의 Fourier transform은 $\hat{f}(st)$이다. $\overline{f(-x)}$의 Fourier transform은 $\overline{\hat{f}(t)}$이다.
3. $f\ast g$의 Fourier transform은 $\hat{f}\hat{g}$이다.
4. $\hat{f}$와 $\hat{g}$는 bounded measurable function이고 $\int\hat{f}g\dd{m}=\int f\hat{g}\dd{m}$이다.
:::
::: 증명
처음 두 결과는 정의에서 변수를 치환하면 얻어진다.

[정리 1](#thm1){: data-lid="nbrzh" }의 증명에 의해 $(x,y)\mapsto f(x-y)g(y)$는 $L^1(\mathbb{R}^{2k})$에 속하므로, $e^{-ix\cdot t}=e^{-i(x-y)\cdot t}e^{-iy\cdot t}$를 곱하고 적분의 순서를 바꾸면

$$\int_{\mathbb{R}^k}(f\ast g)(x)e^{-ix\cdot t}\dd{x}=\int_{\mathbb{R}^k}g(y)e^{-iy\cdot t}\left(\int_{\mathbb{R}^k}f(x-y)e^{-i(x-y)\cdot t}\dd{x}\right)\dd{y}=\hat{f}(t)\hat{g}(t)$$

이다.

$\lvert\hat{f}\rvert\leq\lVert f\rVert_1$이고, [§적분과 수렴정리, ⁋명제 18](/ko/math/real_analysis/lebesgue_integration#prop18){: data-lid="3jz6u" }에 의해 $\hat{f}$는 연속이다. $f(x)g(t)e^{-ix\cdot t}$는 $L^1(\mathbb{R}^{2k})$에 속하므로, 이 함수의 두 반복적분을 비교하면 넷째 결과를 얻는다.
:::

::: 명제 6
$1\leq j\leq k$이고 $f\in L^1(\mathbb{R}^k)$라 하자.

1. $x_jf(x)$가 $L^1(\mathbb{R}^k)$에 속하면 $\hat{f}$는 $t_j$에 대하여 편미분가능하고, $\partial\hat{f}/\partial t_j$는 $-ix_jf(x)$의 Fourier transform이다.
2. $f$가 연속미분가능하고 $\partial f/\partial x_j\in L^1(\mathbb{R}^k)$이면, $\partial f/\partial x_j$의 Fourier transform은 $it_j\hat{f}(t)$이다. $k=1$일 때에는 $f$가 연속미분가능하다는 가정을, $f$가 모든 bounded closed interval에서 absolutely continuous하다는 가정으로 바꾸어도 된다.
:::
::: 증명
1. $\left\lvert\frac{\partial}{\partial t_j}f(x)e^{-ix\cdot t}\right\rvert=\lvert x_jf(x)\rvert$이므로 [§적분과 수렴정리, ⁋명제 18](/ko/math/real_analysis/lebesgue_integration#prop18){: data-lid="36fks" }의 둘째 결과이다.
2. 먼저 $k=1$이라 하자. [§절대연속함수, ⁋정리 6](/ko/math/real_analysis/absolutely_continuous_functions#thm6){: data-lid="jogjn" }에 의해 $f(x)=f(0)+\int_0^xf'(u)\dd{u}$이고 $f'\in L^1(\mathbb{R})$이므로, $x\rightarrow\pm\infty$일 때 $f(x)$는 수렴한다. $f\in L^1(\mathbb{R})$이므로 두 극한은 모두 $0$이다. [§절대연속함수, ⁋따름정리 7](/ko/math/real_analysis/absolutely_continuous_functions#cor7){: data-lid="5oq2t" }에 의해

    $$\int_{-R}^Rf'(x)e^{-ixt}\dd{x}=f(R)e^{-iRt}-f(-R)e^{iRt}+it\int_{-R}^Rf(x)e^{-ixt}\dd{x}$$

    이고, $R\rightarrow\infty$이면 원하는 식을 얻는다.

    일반적인 $k$에 대해서는 [§곱측도와 Fubini 정리, ⁋정리 11](/ko/math/real_analysis/product_measures#thm11){: data-lid="z9e66" }에 의해, $x_j$를 제외한 a.e. 좌표들에 대하여 $f$와 $\partial f/\partial x_j$는 $x_j$의 함수로서 $L^1(\mathbb{R})$에 속한다. 따라서 $x_j$에 대한 적분에 $k=1$일 때의 결과를 적용한 뒤 나머지 좌표에 대하여 적분하면 된다.
:::

둘째 결과는 [§정규직교기저와 푸리에 급수, ⁋명제 12](/ko/math/real_analysis/orthonormal_bases#prop12){: data-lid="s1o78" }의 증명에서 $f'$의 Fourier coefficient가 $in\hat{f}(n)$이었던 것에 대응한다. 대략적으로 말해, $f$가 무한대에서 빠르게 감소할수록 $\hat{f}$는 여러 번 미분가능하고 $f$가 여러 번 미분가능할수록 $\hat{f}$는 무한대에서 빠르게 감소한다. 아무런 가정이 없을 때에도 $\hat{f}$는 무한대에서 $0$으로 수렴한다.

::: 정리 7 (Riemann–Lebesgue lemma)
$f\in L^1(\mathbb{R}^k)$이면 $\hat{f}\in C_0(\mathbb{R}^k)$이고 $\sup\lvert\hat{f}\rvert\leq\lVert f\rVert_1$이다.
:::
::: 증명
$\hat{f}$가 연속이고 부등식이 성립하는 것은 [명제 5](#prop5){: data-lid="yvgir" }의 증명에서 보였다. $t\neq 0$에 대하여 $a=\pi t/\lvert t\rvert^2$이라 하면 $e^{-ia\cdot t}=e^{-i\pi}=-1$이므로, [명제 5](#prop5){: data-lid="58glh" }의 첫째 결과에 의해 $f-f_a$의 Fourier transform의 $t$에서의 값은 $2\hat{f}(t)$이다. 따라서

$$2\lvert\hat{f}(t)\rvert\leq\lVert f-f_a\rVert_1$$

이다. $\lvert t\rvert\rightarrow\infty$이면 $\lvert a\rvert=\pi/\lvert t\rvert\rightarrow 0$이므로, [§수렴의 종류, ⁋명제 5](/ko/math/real_analysis/modes_of_convergence#prop5){: data-lid="9npi5" }에 의해 우변은 $0$으로 수렴한다.
:::

이로부터 convolution에 대한 항등원은 $L^1(\mathbb{R}^k)$에 존재하지 않는다는 것을 알 수 있다. 모든 $f\in L^1(\mathbb{R}^k)$에 대하여 $f\ast e=f$이면 $\hat{f}\hat{e}=\hat{f}$이고, $f$를 $\hat{f}(t)\neq 0$이 되도록 택하면 $\hat{e}(t)=1$이다. [명제 5](#prop5){: data-lid="1c87m" }의 첫째 결과에 의해 이러한 $f$는 각각의 $t$마다 존재하므로 $\hat{e}=1$이 되어 [정리 7](#thm7){: data-lid="xo75j" }에 모순이다. [정리 3](#thm3){: data-lid="vhqh8" }의 $\varphi^{(s)}$들은 이러한 항등원을 대신한다.

::: 예시 8
$\mathbb{R}$에서 다음이 성립한다.

1. $f=\chi_{[-1,1]}$이면 $t\neq 0$일 때

    $$\hat{f}(t)=\int_{-1}^1e^{-ixt}\dd{x}=\frac{2\sin t}{t}$$

    이고 $\hat{f}(0)=2$이다. $\int_{n\pi}^{(n+1)\pi}\lvert\sin t\rvert/t\dd{t}\geq 2/((n+1)\pi)$이므로 $\hat{f}\notin L^1(\mathbb{R})$이다. 즉 $f\in L^1(\mathbb{R}^k)$라는 것으로부터 $\hat{f}\in L^1(\mathbb{R}^k)$를 얻을 수는 없다.
2. $f(x)=e^{-\lvert x\rvert}$이면

    $$\hat{f}(t)=\int_0^\infty e^{-x(1+it)}\dd{x}+\int_0^\infty e^{-x(1-it)}\dd{x}=\frac{1}{1+it}+\frac{1}{1-it}=\frac{2}{1+t^2}$$

    이다. $f$는 $0$에서 미분가능하지 않고, $\lvert t\rvert\rightarrow\infty$일 때 $\hat{f}(t)$는 $t^{-2}$보다 빠르게 감소하지 않는다.

{% diagram Math/Real_Analysis/Fourier_Transform-1.svg width="43.06em" alt="불연속인 함수와 0에서 꺾인 함수, 그리고 각각의 Fourier transform" %}
:::

## 반전공식

$2\pi$-주기함수의 Fourier series에 대응하는 것은 적분 $\int\hat{f}(t)e^{ix\cdot t}\dd{t}$이다. 여기에 $\hat{f}$의 정의를 대입하고 적분의 순서를 바꾸면 $\int e^{i(x-y)\cdot t}\dd{t}$가 나타나는데, 이 적분은 수렴하지 않는다. 이를 피하기 위해 $t$에 대하여 빠르게 감소하는 함수를 곱한 뒤, 그 함수를 $1$로 보내는 방법을 사용한다. 곱할 함수로는 Fourier transform을 직접 계산할 수 있는 다음의 함수를 택한다.

::: 명제 9
$\mathbb{R}^k$에서 $e^{-\lvert x\rvert^2/2}$의 Fourier transform은 $(2\pi)^{k/2}e^{-\lvert t\rvert^2/2}$이다.
:::
::: 증명
$e^{-\lvert x\rvert^2/2}e^{-ix\cdot t}$는 각 좌표에 대한 함수의 곱이므로, [§곱측도와 Fubini 정리, ⁋정리 6](/ko/math/real_analysis/product_measures#thm6){: data-lid="n17lc" }에 의해 $k=1$인 경우를 보이면 충분하다. $g(x)=e^{-x^2/2}$이라 하면 $g'(x)=-xg(x)$이다. 따라서 $-ixg(x)=ig'(x)$이고, [명제 6](#prop6){: data-lid="a2u9w" }의 두 결과에 의해

$$\hat{g}'(t)=i\cdot it\hat{g}(t)=-t\hat{g}(t)$$

이다. 그러므로 $e^{t^2/2}\hat{g}(t)$의 도함수는 $0$이고 $\hat{g}(t)=\hat{g}(0)e^{-t^2/2}$이다. [§곱측도와 Fubini 정리, ⁋예시 13](/ko/math/real_analysis/product_measures#ex13){: data-lid="90qjc" }에 의해

$$\hat{g}(0)=\int_{-\infty}^\infty e^{-x^2/2}\dd{x}=\sqrt{2}\int_{-\infty}^\infty e^{-u^2}\dd{u}=\sqrt{2\pi}$$

이다.
:::

이제

$$G(x)=(2\pi)^{-k/2}e^{-\lvert x\rvert^2/2}$$

라 하면 $\int G\dd{m}=1$이고, [명제 5](#prop5){: data-lid="enmgx" }에 의해 $G^{(s)}$의 Fourier transform은 $e^{-s^2\lvert t\rvert^2/2}$이다.

{% diagram Math/Real_Analysis/Fourier_Transform-2.svg width="45.37em" alt="s가 작아질 때 0 근처로 모이는 G^(s)와 1로 가는 그 Fourier transform" %}

::: 명제 10
$f\in L^1(\mathbb{R}^k)$와 $s>0$, $x\in\mathbb{R}^k$에 대하여

$$(f\ast G^{(s)})(x)=\frac{1}{(2\pi)^k}\int_{\mathbb{R}^k}\hat{f}(t)e^{ix\cdot t}e^{-s^2\lvert t\rvert^2/2}\dd{t}$$

이다.
:::
::: 증명
$h(t)=(2\pi)^{-k}e^{ix\cdot t}e^{-s^2\lvert t\rvert^2/2}$이라 하자. [명제 9](#prop9){: data-lid="2e05q" }와 [명제 5](#prop5){: data-lid="lnh17" }의 처음 두 결과에 의해

$$\hat{h}(y)=(2\pi)^{-k}\cdot s^{-k}(2\pi)^{k/2}e^{-\lvert y-x\rvert^2/2s^2}=G^{(s)}(y-x)=G^{(s)}(x-y)$$

이다. 따라서 [명제 5](#prop5){: data-lid="b1mtx" }의 넷째 결과 $\int\hat{f}h\dd{m}=\int f\hat{h}\dd{m}$이 원하는 식이다.
:::

::: 정리 11 (Inversion formula)
$f\in L^1(\mathbb{R}^k)$이고 $\hat{f}\in L^1(\mathbb{R}^k)$이면, 함수

$$g(x)=\frac{1}{(2\pi)^k}\int_{\mathbb{R}^k}\hat{f}(t)e^{ix\cdot t}\dd{t}$$

는 $C_0(\mathbb{R}^k)$에 속하고 a.e. $f=g$이다.
:::
::: 증명
$g(x)$는 $\hat{f}$의 Fourier transform의 $-x$에서의 값의 $(2\pi)^{-k}$배이므로 [정리 7](#thm7){: data-lid="6j519" }에 의해 $g\in C_0(\mathbb{R}^k)$이다. [명제 10](#prop10){: data-lid="vmv89" }에서 $s=1/n$으로 두고 $n\rightarrow\infty$로 보내자. $\hat{f}\in L^1(\mathbb{R}^k)$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="jfj3u" }에 의해 우변은 모든 $x$에서 $g(x)$로 수렴한다. 한편 [정리 3](#thm3){: data-lid="h0q9q" }에 의해 좌변은 $f$로 $L^1$에서 수렴하므로, [§Lp 공간, ⁋정리 6](/ko/math/real_analysis/lp_spaces#thm6){: data-lid="w734p" }에 의해 어떤 부분수열이 a.e. $f$로 수렴한다. 따라서 a.e. $f=g$이다.
:::

[정리 11](#thm11){: data-lid="l328h" }의 결론에 의하면 $\hat{f}\in L^1(\mathbb{R}^k)$이기 위해서는 $f$가 $C_0(\mathbb{R}^k)$의 원소와 a.e. 같아야 한다. [예시 8](#ex8){: data-lid="498ot" }의 $\chi_{[-1,1]}$은 연속함수와 a.e. 같지 않으므로, 그 Fourier transform이 $L^1(\mathbb{R})$에 속하지 않는다는 것은 계산하지 않고도 알 수 있다. 같은 예시의 $e^{-\lvert x\rvert}$에 대해서는 정리의 가정이 성립하므로

$$\int_{-\infty}^\infty\frac{e^{ixt}}{1+t^2}\dd{t}=\pi e^{-\lvert x\rvert}$$

을 얻는다. 양변이 모두 연속이므로 이 식은 모든 $x\in\mathbb{R}$에서 성립한다.

$\hat{f}=0$이면 $\hat{f}\in L^1(\mathbb{R}^k)$이므로 다음을 얻는다.

::: 따름정리 12
$f,g\in L^1(\mathbb{R}^k)$이고 $\hat{f}=\hat{g}$이면 a.e. $f=g$이다.
:::

[정리 7](#thm7){: data-lid="k36oz" }과 [따름정리 12](#cor12){: data-lid="1ztb3" }에 의해 $f\mapsto\hat{f}$는 $L^1(\mathbb{R}^k)$에서 $C_0(\mathbb{R}^k)$로의 단사인 bounded linear map이다. [§Banach 공간, ⁋정리 12](/ko/math/real_analysis/banach_spaces#thm12){: data-lid="hvtlk" }의 $L^1(\mathbb{T})\rightarrow C_0(\mathbb{Z})$와 마찬가지로 이는 전사가 아니다.

::: 예시 13
$g:\mathbb{R}\rightarrow\mathbb{R}$이 $g(-t)=-g(t)$를 만족하는 연속함수이고 $t\geq e$일 때 $g(t)=1/\log t$라 하자. $g\in C_0(\mathbb{R})$이지만, $\hat{f}=g$인 $f\in L^1(\mathbb{R})$은 존재하지 않는다.

이러한 $f$가 존재한다고 하자. $g(t)=\frac{1}{2}(\hat{f}(t)-\hat{f}(-t))=-i\int f(x)\sin(xt)\dd{x}$이고 $\lvert f(x)\sin(xt)/t\rvert\leq\lvert f(x)\rvert/e$이므로, $R>e$에 대하여 적분의 순서를 바꾸면

$$\int_e^R\frac{g(t)}{t}\dd{t}=-i\int_{-\infty}^\infty f(x)\left(\int_e^R\frac{\sin(xt)}{t}\dd{t}\right)\dd{x}$$

이다. $x>0$이면 안쪽의 적분은 $\int_{ex}^{Rx}\frac{\sin u}{u}\dd{u}$이고, $x<0$이면 $-x$에서의 값의 부호를 바꾼 것이다. [\[해석학\] §이상적분, ⁋명제 7](/ko/math/analysis/improper_integrals#prop7){: data-lid="1ey9z" }에 의해 $\int_0^A\frac{\sin u}{u}\dd{u}$는 $A\rightarrow\infty$일 때 수렴하므로 $A\geq 0$에 대하여 bounded이고, 따라서 안쪽의 적분의 절댓값은 $x$와 $R$에 의존하지 않는 상수 $M$ 이하이다. 그러므로 좌변의 절댓값은 모든 $R$에 대하여 $M\lVert f\rVert_1$ 이하이다. 그러나

$$\int_e^R\frac{g(t)}{t}\dd{t}=\int_e^R\frac{1}{t\log t}\dd{t}=\log\log R$$

은 $R\rightarrow\infty$일 때 발산하므로 모순이다.
:::

$f\in L^1(\mathbb{R}^k)$라는 조건은 $\hat{f}$의 정의에는 자연스럽지만, 그 image를 간단히 묘사할 수 없고 inversion formula에는 $\hat{f}\in L^1(\mathbb{R}^k)$라는 별도의 가정이 필요하다. 다음 글에서는 $L^2(\mathbb{R}^k)$에서 이러한 비대칭이 사라짐을 보인다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[SW]** E.M. Stein and G. Weiss, *Introduction to Fourier analysis on Euclidean spaces*, Princeton University Press, 1971.
