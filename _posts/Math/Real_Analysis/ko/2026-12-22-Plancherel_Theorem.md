---
title: "Plancherel 정리"
description: "Fourier transform이 L² 공간의 norm을 상수배로 보존하는 isomorphism으로 확장됨을 증명하고, 이로부터 L²에서의 inversion formula와 곱의 Fourier transform을 얻는다. 마지막으로 Poisson summation formula를 증명하고 그 가정이 필요함을 반례로 확인한다."
excerpt: "Plancherel 정리, L² 함수의 Fourier transform, Poisson summation formula"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/plancherel_theorem
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 17

published: false

---

[§푸리에 변환](/ko/math/real_analysis/fourier_transform){: data-lid="jp8gh" }에서 $f\in L^1(\mathbb{R}^k)$의 Fourier transform을 정의하고 inversion formula를 증명하였다. 이때 $f\in L^1(\mathbb{R}^k)$라는 것만으로는 $\hat{f}\in L^1(\mathbb{R}^k)$를 얻을 수 없고, $f\mapsto\hat{f}$의 image도 $C_0(\mathbb{R}^k)$ 전체가 아니었다. 한편 $\mathbb{T}$에서는 [§정규직교기저와 푸리에 급수, ⁋따름정리 10](/ko/math/real_analysis/orthonormal_bases#cor10){: data-lid="ta4uw" }에 의해 $f\mapsto\hat{f}$가 $L^2(\mathbb{T})$와 $\ell^2(\mathbb{Z})$ 사이의 norm을 보존하는 isomorphism이다. 이 글에서는 $\mathbb{R}^k$에서도 $L^2$에서 같은 결과가 성립함을 보인다.

## Plancherel 정리의 증명

$f\in L^2(\mathbb{R}^k)$이면 $f(x)e^{-ix\cdot t}$는 $x$에 대하여 적분가능하지 않을 수 있으므로 $\hat{f}$를 [§푸리에 변환, ⁋정의 4](/ko/math/real_analysis/fourier_transform#def4){: data-lid="tshft" }로 정의할 수는 없다. 대신 $L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$에서의 Fourier transform이 $L^2$-norm을 상수배만큼만 바꾼다는 것을 보이고, 이를 연속적으로 확장한다.

::: 보조정리 1
$f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이면 $\hat{f}\in L^2(\mathbb{R}^k)$이고 $\lVert\hat{f}\rVert_2^2=(2\pi)^k\lVert f\rVert_2^2$이다.
:::
::: 증명
$\tilde{f}(x)=\overline{f(-x)}$라 하고 $g=f\ast\tilde{f}$라 하자. [§푸리에 변환, ⁋정리 1](/ko/math/real_analysis/fourier_transform#thm1){: data-lid="yat6e" }과 [§푸리에 변환, ⁋명제 2](/ko/math/real_analysis/fourier_transform#prop2){: data-lid="14h2b" }에 의해 $g$는 $L^1(\mathbb{R}^k)$에 속하는 bounded continuous function이고

$$g(0)=\int_{\mathbb{R}^k}f(-y)\overline{f(-y)}\dd{y}=\lVert f\rVert_2^2$$

이다. 또 [§푸리에 변환, ⁋명제 5](/ko/math/real_analysis/fourier_transform#prop5){: data-lid="qnddk" }에 의해 $\hat{g}=\hat{f}\overline{\hat{f}}=\lvert\hat{f}\rvert^2$이다. [§푸리에 변환, ⁋명제 10](/ko/math/real_analysis/fourier_transform#prop10){: data-lid="3n8kc" }을 $g$와 $x=0$에 적용하면

$$(g\ast G^{(s)})(0)=\frac{1}{(2\pi)^k}\int_{\mathbb{R}^k}\lvert\hat{f}(t)\rvert^2e^{-s^2\lvert t\rvert^2/2}\dd{t}$$

이다. $s=1/n$으로 두고 $n\rightarrow\infty$로 보내면, $g$는 $0$에서 연속이므로 [§푸리에 변환, ⁋정리 3](/ko/math/real_analysis/fourier_transform#thm3){: data-lid="2q44x" }에 의해 좌변은 $g(0)=\lVert f\rVert_2^2$으로 수렴한다. 우변의 피적분함수는 증가하며 $\lvert\hat{f}(t)\rvert^2$으로 수렴하므로 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="kprtz" }에 의해 우변은 $(2\pi)^{-k}\lVert\hat{f}\rVert_2^2$으로 수렴한다.
:::

::: 정리 2 (Plancherel)
모든 $f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$에 대하여 $\mathcal{F}f=\hat{f}$인 bounded linear map $\mathcal{F}:L^2(\mathbb{R}^k)\rightarrow L^2(\mathbb{R}^k)$가 유일하게 존재한다. $\mathcal{F}$는 전단사이고, 모든 $f,g\in L^2(\mathbb{R}^k)$에 대하여

$$\langle\mathcal{F}f,\mathcal{F}g\rangle=(2\pi)^k\langle f,g\rangle$$

이다. 특히 $\lVert\mathcal{F}f\rVert_2^2=(2\pi)^k\lVert f\rVert_2^2$이다.
:::
::: 증명
$C_c(\mathbb{R}^k)\subseteq L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이므로 [§수렴의 종류, ⁋정리 2](/ko/math/real_analysis/modes_of_convergence#thm2){: data-lid="lfu30" }에 의해 $L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$는 $L^2(\mathbb{R}^k)$에서 dense이다. 따라서 $\mathcal{F}$는 많아야 하나 존재한다. $f\in L^2(\mathbb{R}^k)$에 대하여 $f_n\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이고 $\lVert f_n-f\rVert_2\rightarrow 0$인 열을 택하면, [보조정리 1](#lem1){: data-lid="zwy94" }에 의해 $\lVert\hat{f}_n-\hat{f}_m\rVert_2=(2\pi)^{k/2}\lVert f_n-f_m\rVert_2$이므로 $(\hat{f}_n)$은 Cauchy sequence이고 $L^2(\mathbb{R}^k)$에서 수렴한다. 그 극한을 $\mathcal{F}f$라 하자. 같은 등식에 의해 극한은 $(f_n)$의 선택에 의존하지 않고, $\mathcal{F}$는 linear이며 $\lVert\mathcal{F}f\rVert_2^2=(2\pi)^k\lVert f\rVert_2^2$이다. $\lVert f+cg\rVert_2^2$을 $c=1,i$에 대하여 전개하면 $\langle f,g\rangle$의 실수부와 허수부는 $f$, $g$, $f+g$, $f+ig$의 norm으로 나타나므로, 내적에 대한 식은 norm에 대한 식으로부터 나온다.

$\mathcal{F}$가 단사인 것은 자명하다. $\mathcal{F}$의 image를 $M$이라 하면, $\mathcal{F}$가 norm을 상수배만큼만 바꾸고 $L^2(\mathbb{R}^k)$가 완비이므로 $M$은 닫힌 부분공간이다. 따라서 [§Hilbert 공간, ⁋따름정리 6](/ko/math/real_analysis/hilbert_spaces#cor6){: data-lid="ew2j5" }에 의해 $M^\perp=\{0\}$임을 보이면 $M=L^2(\mathbb{R}^k)$이다. $w\in M^\perp$라 하자. $y\in\mathbb{R}^k$와 $s>0$에 대하여

$$h(t)=(2\pi)^{-k}e^{iy\cdot t}e^{-s^2\lvert t\rvert^2/2}$$

은 $L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$에 속하고, [§푸리에 변환, ⁋명제 10](/ko/math/real_analysis/fourier_transform#prop10){: data-lid="okwz0" }의 증명에서 계산한 것과 같이 $\hat{h}(t)=G^{(s)}(y-t)$이다. $\hat{h}$는 실함수이므로

$$0=\langle\hat{h},w\rangle=\int_{\mathbb{R}^k}G^{(s)}(y-t)w(t)\dd{t}=(G^{(s)}\ast w)(y)$$

이다. $y$와 $s$는 임의이고, [§푸리에 변환, ⁋정리 3](/ko/math/real_analysis/fourier_transform#thm3){: data-lid="l8nqb" }에 의해 $s\rightarrow 0$일 때 $G^{(s)}\ast w$는 $w$로 $L^2$에서 수렴하므로 $w=0$이다.
:::

$\mathcal{F}f$를 $f\in L^2(\mathbb{R}^k)$의 *Fourier transform*이라 부르고, 역시 $\hat{f}$로 적는다. $f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$일 때 두 정의는 일치한다. [정리 2](#thm2){: data-lid="cvjsn" }의 식을 적분으로 적으면

$$\int_{\mathbb{R}^k}\overline{\hat{f}(t)}\hat{g}(t)\dd{t}=(2\pi)^k\int_{\mathbb{R}^k}\overline{f(x)}g(x)\dd{x}\tag{1}$$

이고, 이를 *Parseval's formula*라 부르기도 한다. 다만 $f\in L^2(\mathbb{R}^k)$의 Fourier transform은 $L^2(\mathbb{R}^k)$의 원소로서 정의되었으므로, 한 점 $t$에서의 값 $\hat{f}(t)$는 일반적으로 의미가 없다.

## 제곱적분가능한 함수의 반전공식

$f\in L^2(\mathbb{R}^k)$의 Fourier transform은 $f$로 수렴하는 어떤 함수열로도 계산할 수 있다. 가장 간단한 것은 $f$를 bounded set 밖에서 $0$으로 바꾸는 것이다.

::: 정리 3
$f\in L^2(\mathbb{R}^k)$와 $R>0$에 대하여

$$\varphi_R(t)=\int_{\lvert x\rvert\leq R}f(x)e^{-ix\cdot t}\dd{x},\qquad\psi_R(x)=\frac{1}{(2\pi)^k}\int_{\lvert t\rvert\leq R}\hat{f}(t)e^{ix\cdot t}\dd{t}$$

라 하자. $R\rightarrow\infty$일 때 $\lVert\varphi_R-\hat{f}\rVert_2\rightarrow 0$이고 $\lVert\psi_R-f\rVert_2\rightarrow 0$이다. 또 $\hat{f}$의 Fourier transform은 $(2\pi)^kf(-x)$이다.
:::
::: 증명
$B_R=\{x\mid\lvert x\rvert\leq R\}$이라 하자. $m(B_R)<\infty$이므로 [§Lp 공간, ⁋명제 7](/ko/math/real_analysis/lp_spaces#prop7){: data-lid="4ocwm" }에 의해 $\chi_{B_R}f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이고, 그 Fourier transform은 $\varphi_R$이다. [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="xxjbn" }에 의해 $\lVert\chi_{B_R}f-f\rVert_2\rightarrow 0$이므로, [정리 2](#thm2){: data-lid="2oxkr" }에 의해 $\lVert\varphi_R-\hat{f}\rVert_2\rightarrow 0$이다.

$h\in L^2(\mathbb{R}^k)$에 대하여 $(\mathcal{G}h)(x)=(2\pi)^{-k}\hat{h}(-x)$라 하면 $\mathcal{G}$는 $L^2(\mathbb{R}^k)$ 위의 bounded linear map이다. $f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$와 $s>0$에 대하여 $u=f\ast G^{(s)}$라 하자. [§푸리에 변환, ⁋정리 1](/ko/math/real_analysis/fourier_transform#thm1){: data-lid="kng3h" }에 의해 $u\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이고, $\hat{u}(t)=\hat{f}(t)e^{-s^2\lvert t\rvert^2/2}$은 bounded function과 $L^1(\mathbb{R}^k)$의 원소의 곱이므로 $L^1(\mathbb{R}^k)$에 속한다. 따라서 [§푸리에 변환, ⁋정리 11](/ko/math/real_analysis/fourier_transform#thm11){: data-lid="fvmel" }에 의해 $\mathcal{G}\hat{u}=u$이다. $s\rightarrow 0$일 때 $u\rightarrow f$이고 $\mathcal{G}\mathcal{F}$는 연속이므로, $\mathcal{G}\hat{f}=f$가 모든 $f\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$에 대하여 성립하고, 이러한 $f$들은 dense이므로 모든 $f\in L^2(\mathbb{R}^k)$에 대하여 성립한다. 이는 마지막 주장과 같다.

$\chi_{B_R}\hat{f}\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이고 $\psi_R=\mathcal{G}(\chi_{B_R}\hat{f})$이므로, $\lVert\chi_{B_R}\hat{f}-\hat{f}\rVert_2\rightarrow 0$으로부터 $\lVert\psi_R-f\rVert_2=\lVert\mathcal{G}(\chi_{B_R}\hat{f}-\hat{f})\rVert_2\rightarrow 0$이다.
:::

특히 $f\in L^2(\mathbb{R}^k)$이고 $\hat{f}\in L^1(\mathbb{R}^k)$이면, $\psi_R(x)$는 모든 $x$에서 $(2\pi)^{-k}\int\hat{f}(t)e^{ix\cdot t}\dd{t}$로 수렴한다. $L^2$에서 수렴하는 열은 a.e. 수렴하는 부분수열을 가지므로 a.e. $x$에서 이 값은 $f(x)$이다.

::: 예시 4
$f=\chi_{[-1,1]}$의 Fourier transform은 [§푸리에 변환, ⁋예시 8](/ko/math/real_analysis/fourier_transform#ex8){: data-lid="gdf2y" }에 의해 $\hat{f}(t)=2\sin t/t$이다. $\lVert f\rVert_2^2=2$이므로 [정리 2](#thm2){: data-lid="lybxu" }에 의해 $\int 4\sin^2t/t^2\dd{t}=4\pi$이고, 따라서

$$\int_{-\infty}^\infty\frac{\sin^2t}{t^2}\dd{t}=\pi$$

이다. 또 [정리 3](#thm3){: data-lid="shz7i" }에 의해 $2\sin x/x$의 Fourier transform은 $2\pi f(-t)=2\pi\chi_{[-1,1]}(t)$이므로, $\sin x/x$의 Fourier transform은 $\pi\chi_{[-1,1]}$이다. $\sin x/x$는 $L^2(\mathbb{R})$에 속하지만 $L^1(\mathbb{R})$에 속하지 않고, 그 Fourier transform은 어떤 연속함수와도 a.e. 같지 않다. 즉 [§푸리에 변환, ⁋정리 7](/ko/math/real_analysis/fourier_transform#thm7){: data-lid="bs0t5" }은 $L^2(\mathbb{R})$의 원소에 대해서는 성립하지 않는다.
:::

[정리 2](#thm2){: data-lid="pzt2b" }로부터 [§푸리에 변환, ⁋명제 5](/ko/math/real_analysis/fourier_transform#prop5){: data-lid="q77vc" }의 셋째 결과와 반대로, 곱을 convolution으로 바꾸는 공식을 얻는다.

::: 명제 5
$f,g\in L^2(\mathbb{R}^k)$이면 $fg\in L^1(\mathbb{R}^k)$의 Fourier transform은 $(2\pi)^{-k}\hat{f}\ast\hat{g}$이다. 또 $L^1(\mathbb{R}^k)$의 원소들의 Fourier transform의 모임은 $\{\varphi\ast\psi\mid\varphi,\psi\in L^2(\mathbb{R}^k)\}$와 같다.
:::
::: 증명
$t\in\mathbb{R}^k$를 고정하고 $h(x)=g(x)e^{-ix\cdot t}$라 하자. $\overline{f}$의 Fourier transform은 $\overline{\hat{f}(-u)}$이고 $h$의 Fourier transform은 $\hat{g}(u+t)$이다. $f,g\in L^1(\mathbb{R}^k)\cap L^2(\mathbb{R}^k)$이면 이는 정의에서 바로 나오고, 각각의 식의 양변은 $L^2(\mathbb{R}^k)$에서 연속이므로 일반적인 경우에도 성립한다. 따라서 (1)에 의해

$$\int_{\mathbb{R}^k}f(x)g(x)e^{-ix\cdot t}\dd{x}=\langle\overline{f},h\rangle=\frac{1}{(2\pi)^k}\int_{\mathbb{R}^k}\hat{f}(-u)\hat{g}(u+t)\dd{u}=\frac{1}{(2\pi)^k}\int_{\mathbb{R}^k}\hat{g}(t-u)\hat{f}(u)\dd{u}$$

이고, 우변은 $(2\pi)^{-k}(\hat{f}\ast\hat{g})(t)$이다.

$h\in L^1(\mathbb{R}^k)$이면 [§가측함수, ⁋따름정리 7](/ko/math/real_analysis/measurable_functions#cor7){: data-lid="so85v" }에 의해 $\lvert\alpha\rvert=1$이고 $h=\alpha\lvert h\rvert$인 measurable function $\alpha$가 존재한다. $f=\lvert h\rvert^{1/2}$과 $g=\alpha\lvert h\rvert^{1/2}$은 $L^2(\mathbb{R}^k)$에 속하고 $h=fg$이므로, $\hat{h}=(2\pi)^{-k}\hat{f}\ast\hat{g}$이다. 거꾸로 $\varphi,\psi\in L^2(\mathbb{R}^k)$이면 [정리 2](#thm2){: data-lid="rxg9q" }에 의해 $\varphi=\hat{f}$, $\psi=\hat{g}$인 $f,g\in L^2(\mathbb{R}^k)$가 존재하고, $\varphi\ast\psi$는 $(2\pi)^kfg\in L^1(\mathbb{R}^k)$의 Fourier transform이다.
:::

## Poisson summation formula

$\mathbb{R}$ 위의 함수 $f$로부터 주기가 $2\pi$인 함수를 얻는 방법은 $F(x)=\sum_{j\in\mathbb{Z}}f(x+2\pi j)$로 정의하는 것이다. $f\in L^1(\mathbb{R})$이면

$$\sum_{j\in\mathbb{Z}}\int_{-\pi}^\pi\lvert f(x+2\pi j)\rvert\dd{x}=\int_{-\infty}^\infty\lvert f(x)\rvert\dd{x}<\infty$$

이므로, [§적분과 수렴정리, ⁋따름정리 17](/ko/math/real_analysis/lebesgue_integration#cor17){: data-lid="7wi7a" }에 의해 이 급수는 a.e. $x$에서 절대수렴하고 $F\in L^1(\mathbb{T})$이다. 또 $e^{-in(x+2\pi j)}=e^{-inx}$이므로 $F$의 Fourier coefficient는

$$\hat{F}(n)=\frac{1}{2\pi}\sum_{j\in\mathbb{Z}}\int_{-\pi}^\pi f(x+2\pi j)e^{-inx}\dd{x}=\frac{1}{2\pi}\int_{-\infty}^\infty f(x)e^{-inx}\dd{x}=\frac{1}{2\pi}\hat{f}(n)\tag{2}$$

이다. 즉 $\hat{f}$를 정수점으로 제한한 것은 $F$의 Fourier coefficient이고, $F$를 그 Fourier series의 합으로 나타낼 수 있으면 다음의 공식을 얻는다.

::: 정리 6 (Poisson summation formula)
연속함수 $f:\mathbb{R}\rightarrow\mathbb{C}$가 다음 두 조건을 만족한다 하자.

1. $\sum_{j\in\mathbb{Z}}\lvert f(x+2\pi j)\rvert$가 $x\in[-\pi,\pi]$에서 균등수렴한다.
2. $\sum_{n\in\mathbb{Z}}\lvert\hat{f}(n)\rvert<\infty$이다.

그럼 모든 $x\in\mathbb{R}$에 대하여

$$\sum_{j\in\mathbb{Z}}f(x+2\pi j)=\frac{1}{2\pi}\sum_{n\in\mathbb{Z}}\hat{f}(n)e^{inx}$$

이다. 특히 $\sum_{j\in\mathbb{Z}}f(2\pi j)=\frac{1}{2\pi}\sum_{n\in\mathbb{Z}}\hat{f}(n)$이다.
:::
::: 증명
첫째 조건의 급수의 합은 $[-\pi,\pi]$에서 연속이므로 bounded이고, 이를 적분하면 $f\in L^1(\mathbb{R})$이다. 따라서 $\hat{f}$가 정의되고 (2)가 성립한다. 또 $F$는 연속함수들의 균등수렴하는 급수이므로 $2\pi$-주기를 갖는 연속함수이다. 둘째 조건에 의해 $\sum\lvert\hat{F}(n)\rvert<\infty$이므로, [§정규직교기저와 푸리에 급수, ⁋명제 12](/ko/math/real_analysis/orthonormal_bases#prop12){: data-lid="98xfp" }에 의해 $F$의 Fourier series는 모든 점에서 $F$로 수렴한다.
:::

가령 상수 $C,\delta>0$에 대하여 $\lvert f(x)\rvert\leq C(1+\lvert x\rvert)^{-1-\delta}$이고 $\lvert\hat{f}(t)\rvert\leq C(1+\lvert t\rvert)^{-1-\delta}$인 연속함수 $f$는 두 조건을 모두 만족한다. 주기가 $2\pi$가 아닌 경우의 공식은 치환으로 얻는다. $a>0$이고 $g(x)=f(ax/2\pi)$가 [정리 6](#thm6){: data-lid="amuc3" }의 가정을 만족하면, $\hat{g}(n)=\frac{2\pi}{a}\hat{f}(2\pi n/a)$이므로

$$\sum_{j\in\mathbb{Z}}f(aj)=\frac{1}{a}\sum_{n\in\mathbb{Z}}\hat{f}\left(\frac{2\pi n}{a}\right)\tag{3}$$

이다.

::: 예시 7
$a,s>0$이라 하자.

1. $f(x)=e^{-\pi sx^2}$은 $e^{-x^2/2}$에서 $x$를 $\sqrt{2\pi s}x$로 바꾼 것이므로 [§푸리에 변환, ⁋명제 9](/ko/math/real_analysis/fourier_transform#prop9){: data-lid="cnsl2" }와 [§푸리에 변환, ⁋명제 5](/ko/math/real_analysis/fourier_transform#prop5){: data-lid="xdfxg" }에 의해 $\hat{f}(t)=s^{-1/2}e^{-t^2/4\pi s}$이다. 주기를 $1$로 하여 (3)을 적용하면

    $$\sum_{n\in\mathbb{Z}}e^{-\pi n^2s}=\frac{1}{\sqrt{s}}\sum_{n\in\mathbb{Z}}e^{-\pi n^2/s}$$

    이다. $s$가 작을 때 좌변은 천천히 수렴하지만 우변은 빠르게 수렴한다.
2. $f(x)=e^{-a\lvert x\rvert}$이면 [§푸리에 변환, ⁋예시 8](/ko/math/real_analysis/fourier_transform#ex8){: data-lid="8oax3" }로부터 $\hat{f}(t)=2a/(a^2+t^2)$이다. [정리 6](#thm6){: data-lid="mgulb" }에 $x=0$을 대입하면

    $$\frac{1}{\pi}\sum_{n\in\mathbb{Z}}\frac{a}{n^2+a^2}=\sum_{j\in\mathbb{Z}}e^{-2\pi a\lvert j\rvert}=\frac{1+e^{-2\pi a}}{1-e^{-2\pi a}}=\coth(\pi a)$$

    이므로 $\sum_{n\in\mathbb{Z}}\frac{1}{n^2+a^2}=\frac{\pi}{a}\coth(\pi a)$이다.
:::

[정리 6](#thm6){: data-lid="bosvs" }의 결론은 모든 점에서의 등식이므로, $f\in L^1(\mathbb{R})$이고 둘째 조건이 성립한다는 것만으로는 얻어지지 않는다. 이때 급수 $\sum_{n\in\mathbb{Z}}\hat{F}(n)e^{inx}$는 균등수렴하고 그 합의 Fourier coefficient는 $F$의 것과 같으므로, [§정규직교기저와 푸리에 급수, ⁋명제 13](/ko/math/real_analysis/orthonormal_bases#prop13){: data-lid="senmh" }의 둘째 결과에 의해 a.e. $x$에서는 등식이 성립한다. 그러나 $x=0$이 여기에서 제외되는 점일 수 있다.

::: 예시 8
$f=\chi_{[-\pi,\pi]}$라 하자. $\hat{f}(0)=2\pi$이고 $n\neq 0$이면 $\hat{f}(n)=2\sin(n\pi)/n=0$이므로 $\frac{1}{2\pi}\sum\hat{f}(n)e^{inx}=1$이다. 그러나 $x=\pi$에서 $\sum_jf(\pi+2\pi j)=f(\pi)+f(-\pi)=2$이다. 즉 $f$가 연속이라는 가정은 빠질 수 없다.

$f$가 연속이더라도 첫째 조건이 없으면 결론은 성립하지 않는다. $u(x)=\max(1-\lvert x\rvert,0)$이라 하고 $u_j(x)=u(2^{j-1}x)$ ($j=1,2,\ldots$)라 하자. $0\leq u_{j+1}\leq u_j$이고 $u_j$는 $\lvert x\rvert\geq 2^{1-j}$에서 $0$이다. 이제

$$f(x)=\sum_{j=1}^\infty(u_j-u_{j+1})(x-2\pi j)$$

라 하자. 각 항이 $0$이 아닌 구간들은 서로소이고 임의의 bounded set은 그중 유한개와만 만나므로 $f$는 연속이고, $\lVert f\rVert_1=\sum_{j=1}^\infty(2^{1-j}-2^{-j})=1$이다.

{% diagram Math/Real_Analysis/Plancherel_Theorem-1.svg width="34.42em" alt="2πj 근처에서만 0이 아니고 2πj에서는 0인 함수 f의 그래프" %}

$\lvert x\rvert\leq\pi$이면

$$F(x)=\sum_{j\in\mathbb{Z}}f(x+2\pi j)=\sum_{j=1}^\infty(u_j(x)-u_{j+1}(x))=u_1(x)-\lim_{j\rightarrow\infty}u_j(x)$$

이므로 $x\neq 0$일 때 $F(x)=u(x)$이고 $F(0)=0$이다. $u$는 [정리 6](#thm6){: data-lid="tge32" }의 가정을 만족한다. 실제로 $\hat{u}(0)=1$이고 $t\neq 0$이면

$$\hat{u}(t)=2\int_0^1(1-x)\cos(xt)\dd{x}=\frac{2(1-\cos t)}{t^2}$$

이기 때문이다. $[-\pi,\pi]$에서 a.e. $F=u$이므로 (2)에 의해 모든 $n\in\mathbb{Z}$에 대하여 $\hat{f}(n)=\hat{u}(n)$이고, $f$는 둘째 조건을 만족한다. 그러나

$$\sum_{j\in\mathbb{Z}}f(2\pi j)=F(0)=0,\qquad\frac{1}{2\pi}\sum_{n\in\mathbb{Z}}\hat{f}(n)=\frac{1}{2\pi}\sum_{n\in\mathbb{Z}}\hat{u}(n)=\sum_{j\in\mathbb{Z}}u(2\pi j)=1$$

이다. $\sum_jf(x+2\pi j)$는 모든 점에서 절대수렴하지만 그 합 $F$는 $0$에서 연속이 아니고, 따라서 이 수렴은 균등수렴이 아니다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[SW]** E.M. Stein and G. Weiss, *Introduction to Fourier analysis on Euclidean spaces*, Princeton University Press, 1971.
