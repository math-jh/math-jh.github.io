---
title: "Lp 공간의 쌍대"
description: "Radon–Nikodym theorem을 이용하여 p가 1 이상이고 무한대가 아닐 때 Lp space의 dual space가 Lq space임을 증명하고, p가 1이거나 무한대일 때의 반례를 다룬다. 이어서 C_0(X)의 dual space가 regular complex Borel measure들의 공간임을 증명한다."
excerpt: "Lp space의 dual과 sigma-finite 가정, L^infty의 dual, C_0(X)의 dual과 regular complex Borel measure"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/duality_of_lp_spaces
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 12

published: false

---

[§Hilbert 공간, ⁋정리 9](/ko/math/real_analysis/hilbert_spaces#thm9){: data-lid="0n3pu" }에 의하면 $L^2(\mu)$ 위의 모든 continuous linear functional은 $L^2(\mu)$의 함수를 곱하여 적분하는 것이다. 이 글에서는 [§복소측도와 Radon–Nikodym 정리, ⁋따름정리 9](/ko/math/real_analysis/complex_measures#cor9){: data-lid="2jfpq" }를 이용하여 같은 결과를 $L^p(\mu)$로 확장한다. 내적이 없는 공간에서 linear functional $\Lambda$를 표현하는 함수를 찾는 방법은, $E\mapsto\Lambda(\chi_E)$가 complex measure임을 보이고 그 density를 취하는 것이다. 이어서 $C_0(X)$ 위의 continuous linear functional이 complex measure에 의한 적분임을 보인다. 이는 positive linear functional에 대한 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="ges6i" }를 확장한 것이다. 처음 두 절에서 $(X,\mathcal{M},\mu)$는 measure space이다.

## Lp space의 dual

$1\leq p\leq\infty$이고 $q$가 $p$의 conjugate exponent라 하자. $g\in L^q(\mu)$에 대하여

$$\Lambda_g(f)=\int_Xfg\dd{\mu}\qquad(f\in L^p(\mu))$$

로 정의하면 [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="jof31" }에 의해 $\Lambda_g$는 $L^p(\mu)$ 위의 linear functional이고 $\lvert\Lambda_g(f)\rvert\leq\lVert g\rVert_q\lVert f\rVert_p$이다. 즉 $\Lambda_g\in L^p(\mu)^\ast$이고, [§Hilbert 공간, §§Linear functional의 표현](/ko/math/real_analysis/hilbert_spaces#linear-functional의-표현){: data-lid="1eol8" }에서 정의한 $L^p(\mu)^\ast$의 norm에 대하여 $\lVert\Lambda_g\rVert\leq\lVert g\rVert_q$이다.

::: 명제 1
$p,q$와 $\Lambda_g$가 위와 같다 하자. $1<p\leq\infty$이거나, $p=1$이고 $\mu$가 $\sigma$-finite measure이면 모든 $g\in L^q(\mu)$에 대하여 $\lVert\Lambda_g\rVert=\lVert g\rVert_q$이다. 특히 $g\mapsto\Lambda_g$는 $L^q(\mu)$에서 $L^p(\mu)^\ast$로의 norm을 보존하는 단사 선형사상이다.
:::
::: 증명
$\lVert g\rVert_q>0$이라 하자. $1<p\leq\infty$이면 $1\leq q<\infty$이므로, [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="nsgm5" } 뒤에서 $g$에 대하여 $\lVert f\rVert_p>0$이고 $\int_Xgf\dd{\mu}=\lVert g\rVert_q\lVert f\rVert_p$인 $f\in L^p(\mu)$를 구성하였다. 따라서 $\lVert\Lambda_g\rVert\geq\lVert g\rVert_q$이다.

$p=1$이고 $X=\bigcup X_n$, $\mu(X_n)<\infty$라 하자. $0<c<\lVert g\rVert_\infty$이면 $E=\{x\mid\lvert g(x)\rvert>c\}$는 $\mu(E)>0$을 만족하므로, 어떤 $n$에 대하여 $F=E\cap X_n$의 measure는 $0$보다 크고 유한하다. $\lvert\alpha\rvert=1$이고 $g=\alpha\lvert g\rvert$인 measurable function $\alpha$를 택하고 ([§가측함수, ⁋따름정리 7](/ko/math/real_analysis/measurable_functions#cor7){: data-lid="tf4za" }) $f=\overline{\alpha}\chi_F$라 하면 $\lVert f\rVert_1=\mu(F)$이고 $\Lambda_g(f)=\int_F\lvert g\rvert\dd{\mu}\geq c\lVert f\rVert_1$이다. $c$는 임의이므로 $\lVert\Lambda_g\rVert\geq\lVert g\rVert_\infty$이다.
:::

이제 $g\mapsto\Lambda_g$가 전사인지를 보자.

::: 정리 2
$1\leq p<\infty$이고 $q$가 $p$의 conjugate exponent이며 $\mu$가 $\sigma$-finite measure라 하자. 임의의 $\Lambda\in L^p(\mu)^\ast$에 대하여, 모든 $f\in L^p(\mu)$에서

$$\Lambda f=\int_Xfg\dd{\mu}$$

인 $g\in L^q(\mu)$가 유일하게 존재하고, $\lVert\Lambda\rVert=\lVert g\rVert_q$이다. 즉 $g\mapsto\Lambda_g$는 $L^q(\mu)$에서 $L^p(\mu)^\ast$로의 norm을 보존하는 isomorphism이다.
:::
::: 증명
유일성과 norm에 대한 식은 [명제 1](#prop1){: data-lid="y3k3b" }이다. $g$의 존재를 보이자.

먼저 $\mu(X)<\infty$라 하자. 이때 모든 특성함수는 $L^p(\mu)$에 속하므로 $\lambda(E)=\Lambda(\chi_E)$로 정의할 수 있다. $(E_i)$가 $E$의 분할이고 $A_k=E_1\cup\cdots\cup E_k$이면, $\Lambda$가 선형사상이므로 $\lambda(A_k)=\sum_{i=1}^k\lambda(E_i)$이고

$$\lVert\chi_E-\chi_{A_k}\rVert_p=\mu(E\setminus A_k)^{1/p}\rightarrow 0$$

이므로 $\Lambda$의 연속성에 의해 $\lambda(A_k)\rightarrow\lambda(E)$이다. 따라서 $\lambda$는 complex measure이다. 또 $\mu(E)=0$이면 $\chi_E$는 $L^p(\mu)$의 원소로서 $0$이므로 $\lambda(E)=0$이다. 즉 $\lambda\ll\mu$이고, [§복소측도와 Radon–Nikodym 정리, ⁋따름정리 9](/ko/math/real_analysis/complex_measures#cor9){: data-lid="vpdmm" }에 의해 모든 $E\in\mathcal{M}$에 대하여

$$\Lambda(\chi_E)=\int_Eg\dd{\mu}=\int_X\chi_Eg\dd{\mu}$$

인 $g\in L^1(\mu)$가 존재한다. $\Lambda$와 적분은 모두 linear이므로

$$\Lambda f=\int_Xfg\dd{\mu}\tag{1}$$

는 모든 simple measurable function $f$에 대해 성립한다. $f\in L^\infty(\mu)$이면 [§가측함수, ⁋정리 11](/ko/math/real_analysis/measurable_functions#thm11){: data-lid="g3nk9" }에 의해 $\lVert f_n-f\rVert_\infty\rightarrow 0$인 simple measurable function $f_n$들이 존재한다. $\mu(X)<\infty$이므로 $\lVert f_n-f\rVert_p\rightarrow 0$이고 $g\in L^1(\mu)$이므로 $\int_Xf_ng\dd{\mu}\rightarrow\int_Xfg\dd{\mu}$이다. 따라서 (1)은 모든 $f\in L^\infty(\mu)$에 대해 성립한다.

이제 $g\in L^q(\mu)$임을 보이자. $p=1$이면 모든 $E\in\mathcal{M}$에 대하여

$$\left\lvert\int_Eg\dd{\mu}\right\rvert=\lvert\Lambda(\chi_E)\rvert\leq\lVert\Lambda\rVert\lVert\chi_E\rVert_1=\lVert\Lambda\rVert\mu(E)$$

이므로 [§적분과 수렴정리, ⁋명제 14](/ko/math/real_analysis/lebesgue_integration#prop14){: data-lid="62evj" }에 의해 a.e. $\lvert g\rvert\leq\lVert\Lambda\rVert$이다. $1<p<\infty$이면 $\lvert\alpha\rvert=1$이고 $\alpha g=\lvert g\rvert$인 measurable function $\alpha$를 택하고 $E_n=\{x\mid\lvert g(x)\rvert\leq n\}$, $f=\chi_{E_n}\lvert g\rvert^{q-1}\alpha$라 하자. $f$는 bounded이고, $(q-1)p=q$이므로 $E_n$에서 $\lvert f\rvert^p=\lvert g\rvert^q$이다. (1)에 의해

$$\int_{E_n}\lvert g\rvert^q\dd{\mu}=\int_Xfg\dd{\mu}=\Lambda f\leq\lVert\Lambda\rVert\left(\int_{E_n}\lvert g\rvert^q\dd{\mu}\right)^{1/p}$$

이고, 양변의 적분은 유한하므로 $\left(\int_{E_n}\lvert g\rvert^q\dd{\mu}\right)^{1/q}\leq\lVert\Lambda\rVert$이다. $n\rightarrow\infty$로 보내면 [§적분과 수렴정리, ⁋정리 4](/ko/math/real_analysis/lebesgue_integration#thm4){: data-lid="eyfbc" }에 의해 $\lVert g\rVert_q\leq\lVert\Lambda\rVert$이다. 이제 (1)의 양변은 모두 $L^p(\mu)$ 위의 연속함수이고, [§수렴의 종류, ⁋명제 1](/ko/math/real_analysis/modes_of_convergence#prop1){: data-lid="nhous" }에 의해 $L^p(\mu)$에서 dense인 simple function들 위에서 같으므로 $L^p(\mu)$ 전체에서 같다.

$\mu(X)=\infty$이면 [§복소측도와 Radon–Nikodym 정리, ⁋보조정리 7](/ko/math/real_analysis/complex_measures#lem7){: data-lid="bf0ah" }의 $w$를 택하고 $\dd{\tilde{\mu}}=w\dd{\mu}$라 하자. $w>0$이므로 $F\mapsto w^{1/p}F$는 $L^p(\tilde{\mu})$에서 $L^p(\mu)$로의 norm을 보존하는 전단사 선형사상이다. 따라서 $F\mapsto\Lambda(w^{1/p}F)$는 $L^p(\tilde{\mu})$ 위의 continuous linear functional이고, $\tilde{\mu}$는 finite measure이므로 모든 $F\in L^p(\tilde{\mu})$에 대하여

$$\Lambda(w^{1/p}F)=\int_XFG\dd{\tilde{\mu}}$$

인 $G\in L^q(\tilde{\mu})$가 존재한다. $1/\infty=0$으로 두고 $g=w^{1/q}G$라 하자. $q<\infty$이면 $\int_X\lvert g\rvert^q\dd{\mu}=\int_X\lvert G\rvert^q\dd{\tilde{\mu}}$이고, $q=\infty$이면 $g=G$이며 $\mu$와 $\tilde{\mu}$는 measure가 $0$인 집합이 같으므로, 어느 경우에나 $g\in L^q(\mu)$이다. $f\in L^p(\mu)$에 대하여 $F=w^{-1/p}f$를 대입하면

$$\Lambda f=\int_Xw^{-1/p}fGw\dd{\mu}=\int_Xfw^{1/q}G\dd{\mu}=\int_Xfg\dd{\mu}$$

이다.
:::

$1<p<\infty$이면 $\sigma$-finite라는 가정은 필요하지 않다. $L^p(\mu)$의 함수 하나하나는 measure가 유한한 집합들의 countable한 합집합 밖에서 $0$이고, $\lVert g\rVert_q$가 유한하다는 조건이 이러한 집합들을 하나로 묶어 주기 때문이다.

::: 명제 3
$1<p<\infty$이면 임의의 measure space에 대하여 $g\mapsto\Lambda_g$는 $L^q(\mu)$에서 $L^p(\mu)^\ast$로의 norm을 보존하는 isomorphism이다.
:::
::: 증명
[명제 1](#prop1){: data-lid="bybo9" }에 의해 전사임을 보이면 충분하다. $\Lambda\in L^p(\mu)^\ast$라 하고, measure가 유한한 countable개의 $\mathcal{M}$의 원소들의 합집합으로 쓰이는 집합들의 모임을 $\mathcal{S}$라 하자. $E\in\mathcal{S}$이면 $\mu$를 $E$의 measurable subset들로 제한한 measure는 $\sigma$-finite이므로, [정리 2](#thm2){: data-lid="a3fv5" }에 의해 $g_E\in L^q(\mu)$가 존재하여 $E$ 밖에서 $g_E=0$이고, $\{x\mid f(x)\neq 0\}\subseteq E$인 모든 $f\in L^p(\mu)$에 대하여 $\Lambda f=\int_Xfg_E\dd{\mu}$이다. $\lVert g_E\rVert_q\leq\lVert\Lambda\rVert$이고, $E\subseteq E'$이면 유일성에 의해 $E$에서 a.e. $g_{E'}=g_E$이다. 따라서

$$\lVert g_{E'}\rVert_q^q=\lVert g_E\rVert_q^q+\int_{E'\setminus E}\lvert g_{E'}\rvert^q\dd{\mu}\qquad(E\subseteq E')\tag{2}$$

이다.

$M=\sup_{E\in\mathcal{S}}\lVert g_E\rVert_q$라 하고, $\lVert g_{E_n}\rVert_q\rightarrow M$인 $E_n\in\mathcal{S}$들의 합집합을 $E_\infty$라 하자. $E_\infty\in\mathcal{S}$이고, (2)에 의해 $\lVert g_{E_\infty}\rVert_q=M$이다. 임의의 $f\in L^p(\mu)$에 대하여 $\{x\mid f(x)\neq 0\}$은 measure가 유한한 집합 $\{x\mid\lvert f(x)\rvert>1/n\}$들의 합집합이므로 $E'=E_\infty\cup\{x\mid f(x)\neq 0\}$은 $\mathcal{S}$에 속한다. $\lVert g_{E'}\rVert_q\leq M$이므로 (2)에 의해 $E'\setminus E_\infty$에서 a.e. $g_{E'}=0$이고, 따라서 a.e. $g_{E'}=g_{E_\infty}$이다. 즉

$$\Lambda f=\int_Xfg_{E'}\dd{\mu}=\int_Xfg_{E_\infty}\dd{\mu}$$

이고 $\Lambda=\Lambda_{g_{E_\infty}}$이다.
:::

::: 따름정리 4
$1<p<\infty$이면 $L^p(\mu)$는 reflexive이다.
:::
::: 증명
$\varphi\in L^p(\mu)^{\ast\ast}$라 하자. $g\mapsto\varphi(\Lambda_g)$는 $L^q(\mu)$ 위의 continuous linear functional이고 $1<q<\infty$이므로, [명제 3](#prop3){: data-lid="rq47r" }에 의해 모든 $g\in L^q(\mu)$에 대하여 $\varphi(\Lambda_g)=\int_Xgf\dd{\mu}=\Lambda_g(f)$인 $f\in L^p(\mu)$가 존재한다. 다시 [명제 3](#prop3){: data-lid="7p0f7" }에 의해 $L^p(\mu)^\ast$의 모든 원소는 $\Lambda_g$의 꼴이므로, $\varphi$는 [§Hahn–Banach 정리, ⁋정의 9](/ko/math/real_analysis/hahn_banach_theorem#def9){: data-lid="4yu6a" }의 $\iota$에 의한 $f$의 image이다.
:::

## 지수가 1과 무한대인 경우

$p=1$일 때 $\sigma$-finite라는 가정을 빼면 $g\mapsto\Lambda_g$는 단사가 아닐 수도 있고 전사가 아닐 수도 있다.

::: 예시 5
$X=\{a,b\}$에서 $\mu(\{a\})=1$, $\mu(\{b\})=\infty$라 하자. $f\in L^1(\mu)$이면 $f(b)=0$이므로, $g=\chi_{\{b\}}$에 대하여 $\lVert g\rVert_\infty=1$이지만 $\Lambda_g=0$이다. 즉 $L^\infty(\mu)\rightarrow L^1(\mu)^\ast$는 단사가 아니다.

[§가측함수, ⁋예시 9](/ko/math/real_analysis/measurable_functions#ex9){: data-lid="k0hda" }의 measurable space, 즉 $\mathbb{R}$에서 countable set이거나 그 여집합이 countable set인 subset들의 모임 $\mathcal{M}$ 위에서 counting measure $\mu$를 생각하자. $f\in L^1(\mu)$이면 각각의 $n$에 대하여 $\lvert f(x)\rvert>1/n$인 $x$는 유한개이므로 $f$는 어떤 countable set 밖에서 $0$이고 $\lVert f\rVert_1=\sum_x\lvert f(x)\rvert$이다. 따라서

$$\Lambda f=\sum_{x>0}f(x)$$

는 $\lvert\Lambda f\rvert\leq\lVert f\rVert_1$인 $L^1(\mu)$ 위의 linear functional이다. $\Lambda=\Lambda_g$인 $g\in L^\infty(\mu)$가 있다면 $f=\chi_{\{x\}}$를 대입하여 모든 $x\in\mathbb{R}$에 대해 $g(x)=\chi_{(0,\infty)}(x)$를 얻지만, 해당 예시에 의해 $\chi_{(0,\infty)}$는 $\mathcal{M}$에 대한 measurable function이 아니다. 즉 $L^\infty(\mu)\rightarrow L^1(\mu)^\ast$는 전사가 아니다.
:::

$p=\infty$이면 $\mu$가 finite measure이더라도 $L^1(\mu)\rightarrow L^\infty(\mu)^\ast$는 전사가 아닐 수 있다. [정리 2](#thm2){: data-lid="gvmpn" }의 증명을 $p=\infty$에 적용할 수 없는 것은, $\mu(E\setminus A_k)>0$인 동안 $\lVert\chi_E-\chi_{A_k}\rVert_\infty=1$이어서 $\lambda(E)=\Lambda(\chi_E)$의 countable additivity를 얻지 못하기 때문이다.

::: 예시 6
$[0,1]$ 위의 Lebesgue measure를 생각하자. $[0,1]$ 위의 연속함수에 대해서는 상한노름과 $\lVert-\rVert_\infty$가 같으므로 $C([0,1])$은 $L^\infty([0,1])$의 부분공간이다. $h=\chi_{[0,1/2]}$라 하면 임의의 $f\in C([0,1])$에 대하여 $x=1/2$의 양쪽에서의 값을 비교하여 $\lVert h-f\rVert_\infty\geq 1/2$을 얻으므로, $h$는 $C([0,1])$의 closure에 속하지 않는다. [§Hahn–Banach 정리, ⁋따름정리 7](/ko/math/real_analysis/hahn_banach_theorem#cor7){: data-lid="y328o" }에 의해 $C([0,1])$에서 $0$이고 $\Lambda h\neq 0$인 $\Lambda\in L^\infty([0,1])^\ast$가 존재한다.

이 $\Lambda$가 어떤 $g\in L^1([0,1])$에 대하여 $\Lambda_g$와 같다고 하자. $\lvert\alpha\rvert=1$이고 $\alpha g=\lvert g\rvert$인 measurable function $\alpha:[0,1]\rightarrow\mathbb{C}$를 $[0,1]$ 밖에서 $0$으로 두어 $\mathbb{R}$로 확장하면, [§Lebesgue 측도, ⁋따름정리 12](/ko/math/real_analysis/lebesgue_measure#cor12){: data-lid="j9x5d" }에 의해 $\lvert f_n\rvert\leq 1$이고 $[0,1]$에서 a.e. $f_n\rightarrow\alpha$인 $f_1,f_2,\ldots\in C([0,1])$이 존재한다. $\lvert f_ng\rvert\leq\lvert g\rvert$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="tdwuk" }에 의해

$$\int_{[0,1]}\lvert g\rvert\dd{m}=\lim_{n\rightarrow\infty}\int_{[0,1]}f_ng\dd{m}=\lim_{n\rightarrow\infty}\Lambda f_n=0$$

이고, a.e. $g=0$이므로 $\Lambda=0$이 되어 모순이다. 따라서 $L^1([0,1])\rightarrow L^\infty([0,1])^\ast$는 전사가 아니다. [정리 2](#thm2){: data-lid="zh9xa" }에 의해 $L^\infty([0,1])$은 $L^1([0,1])^\ast$이므로, 이는 $L^1([0,1])$이 reflexive가 아니라는 것과 같다.
:::

## Regular complex Borel measure

이제 $X$를 LCH space라 하자. Complex Borel measure $\mu$에 대하여 $f\mapsto\int_Xf\dd{\mu}$는 $C_0(X)$ 위의 linear functional이고, $\left\lvert\int_Xf\dd{\mu}\right\rvert\leq\lvert\mu\rvert(X)\sup\lvert f\rvert$이므로 연속이다. 그런데 서로 다른 measure가 같은 functional을 정할 수 있다. 가령 $X=[0,\omega_1]$에 order topology를 주고, Borel set $E$가 $[0,\omega_1)$의 unbounded closed subset을 포함하면 $\nu(E)=1$, 그렇지 않으면 $\nu(E)=0$이라 하자. 그럼 $\nu$는 $\nu(\{\omega_1\})=0$인 Borel measure이므로 $\omega_1$에서의 Dirac measure와 다르지만, 모든 $f\in C(X)$에 대하여 $\int_Xf\dd{\nu}=f(\omega_1)$이다. 이러한 경우를 제외하려면 [§Riesz 표현정리, ⁋정의 6](/ko/math/real_analysis/riesz_representation_theorem#def6){: data-lid="8lov5" }과 같은 조건이 필요하다.

::: 정의 7
LCH space $X$ 위의 complex Borel measure $\mu$는 $\lvert\mu\rvert$가 regular measure일 때 *regular*라 한다. $X$ 위의 regular complex Borel measure들의 모임을 $M(X)$로 적는다.
:::

[§복소측도와 Radon–Nikodym 정리, ⁋정리 3](/ko/math/real_analysis/complex_measures#thm3){: data-lid="einn5" }에 의해 $\lvert\mu\rvert$는 finite measure이다. Finite positive Borel measure $\nu$에 대해서는, $\nu$가 regular measure인 것은 임의의 Borel set $E$와 $\varepsilon>0$에 대하여

$$K\subseteq E\subseteq V,\qquad\nu(V\setminus K)<\varepsilon\tag{3}$$

인 compact set $K$와 열린집합 $V$가 존재하는 것과 동치이다. 이 조건은 다음과 같이 다른 measure로 옮겨진다.

::: 보조정리 8
$X$가 LCH space라 하자.

1. $\nu_1,\nu_2$가 $X$ 위의 regular finite positive Borel measure이고 complex Borel measure $\mu$가 어떤 상수 $c$에 대하여 $\lvert\mu\rvert\leq c(\nu_1+\nu_2)$를 만족하면 $\mu\in M(X)$이다. 특히 $M(X)$는 복소벡터공간이다.
2. $\nu$가 $X$ 위의 regular finite positive Borel measure이고 $g\in L^1(\nu)$이면 $\dd{\mu}=g\dd{\nu}$로 정의한 $\mu$는 $M(X)$에 속한다.
:::
::: 증명
1. $E$와 $\varepsilon$에 대하여 $\nu_1,\nu_2$ 각각에 대해 (3)을 만족하는 $K_1,V_1$과 $K_2,V_2$를 택하고 $K=K_1\cup K_2$, $V=V_1\cap V_2$라 하면 $K\subseteq E\subseteq V$이고 $\lvert\mu\rvert(V\setminus K)\leq 2c\varepsilon$이다. $\mu_1,\mu_2\in M(X)$와 $a_1,a_2\in\mathbb{C}$에 대하여 $\lvert a_1\mu_1+a_2\mu_2\rvert\leq\lvert a_1\rvert\lvert\mu_1\rvert+\lvert a_2\rvert\lvert\mu_2\rvert$이므로 둘째 주장을 얻는다.
2. $\mu\ll\nu$이므로 [§복소측도와 Radon–Nikodym 정리, ⁋명제 6](/ko/math/real_analysis/complex_measures#prop6){: data-lid="i08ir" }에 의해, 임의의 $\varepsilon>0$에 대하여 $\nu(E)<\delta$이면 $\lvert\mu\rvert(E)<\varepsilon$인 $\delta>0$이 존재한다. 따라서 $\nu$에 대하여 $\nu(V\setminus K)<\delta$인 $K,V$는 $\lvert\mu\rvert(V\setminus K)<\varepsilon$을 만족한다.
:::

$\lVert\mu\rVert=\lvert\mu\rvert(X)$는 $M(X)$의 norm이다. [§Riesz 표현정리, ⁋따름정리 9](/ko/math/real_analysis/riesz_representation_theorem#cor9){: data-lid="hzkqq" }에 의해 $X$가 second countable이면 finite positive Borel measure는 모두 regular measure이므로, 이때 $M(X)$는 $X$ 위의 complex Borel measure 전체이다.

## 연속함수 공간의 dual

::: 정리 9
LCH space $X$와 $\Phi\in C_0(X)^\ast$에 대하여, 모든 $f\in C_0(X)$에서

$$\Phi f=\int_Xf\dd{\mu}$$

인 $\mu\in M(X)$가 유일하게 존재하고, $\lVert\Phi\rVert=\lvert\mu\rvert(X)$이다. 즉 $M(X)$에서 $C_0(X)^\ast$로의 norm을 보존하는 isomorphism이 존재한다.
:::

$f\geq 0$인 모든 $f\in C_0(X)$에 대하여 $\Phi f\geq 0$이면 $\mu$의 존재는 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="v32jw" }에서 바로 나온다. 일반적인 $\Phi$에 대해서는 $\mu$보다 $\lvert\mu\rvert$에 해당하는 positive linear functional $\Lambda$를 먼저 구성한다. $\Phi$가 $\Lambda$에 의해 통제되면, $\Phi$는 $\Lambda$가 정하는 measure $\lambda$에 대한 $L^1(\lambda)$ 위의 continuous linear functional이 되어 [정리 2](#thm2){: data-lid="t9j96" }를 적용할 수 있다.

::: 증명 (정리 9)
**유일성.** $\mu\in M(X)$이고 모든 $f\in C_0(X)$에 대하여 $\int_Xf\dd{\mu}=0$이라 하자. [§복소측도와 Radon–Nikodym 정리, ⁋정리 12](/ko/math/real_analysis/complex_measures#thm12){: data-lid="u0ovq" }에 의해 $\dd{\mu}=h\dd{\lvert\mu\rvert}$이고 $\lvert h\rvert=1$인 Borel function $h$를 택하면, 임의의 $f\in C_c(X)$에 대하여

$$\lvert\mu\rvert(X)=\int_X\overline{h}h\dd{\lvert\mu\rvert}=\int_X(\overline{h}-f)h\dd{\lvert\mu\rvert}\leq\int_X\lvert\overline{h}-f\rvert\dd{\lvert\mu\rvert}$$

이다. $\lvert\mu\rvert$는 regular finite measure이므로 [§수렴의 종류, ⁋정리 2](/ko/math/real_analysis/modes_of_convergence#thm2){: data-lid="u7awx" }에 의해 $C_c(X)$는 $L^1(\lvert\mu\rvert)$에서 dense이고, 우변은 얼마든지 작아질 수 있다. 따라서 $\lvert\mu\rvert(X)=0$이고 $\mu=0$이다.

**$\Lambda$의 구성.** $f\in C_c(X)$가 $f\geq 0$일 때

$$\Lambda f=\sup\{\lvert\Phi h\rvert\mid h\in C_c(X), \lvert h\rvert\leq f\}$$

로 정의하자. $\lvert h\rvert\leq f$이면 $\lvert\Phi h\rvert\leq\lVert\Phi\rVert\sup\lvert f\rvert$이므로, 임의의 $f\in C_c(X)$에 대하여

$$\lvert\Phi f\rvert\leq\Lambda(\lvert f\rvert)\leq\lVert\Phi\rVert\sup\lvert f\rvert\tag{4}$$

이다. 정의에 의해 $\Lambda f\geq 0$이고, $0\leq f_1\leq f_2$이면 $\Lambda f_1\leq\Lambda f_2$이며, $c\geq 0$이면 $\Lambda(cf)=c\Lambda f$이다.

$f_1,f_2\geq 0$일 때 $\Lambda(f_1+f_2)=\Lambda f_1+\Lambda f_2$임을 보이자. $\varepsilon>0$에 대하여 $\lvert h_i\rvert\leq f_i$이고 $\Lambda f_i\leq\lvert\Phi h_i\rvert+\varepsilon$인 $h_1,h_2\in C_c(X)$를 택하고, $\alpha_i\Phi h_i=\lvert\Phi h_i\rvert$이고 $\lvert\alpha_i\rvert=1$인 복소수 $\alpha_i$를 택하자. $\lvert\alpha_1h_1+\alpha_2h_2\rvert\leq f_1+f_2$이므로

$$\Lambda f_1+\Lambda f_2\leq\lvert\Phi h_1\rvert+\lvert\Phi h_2\rvert+2\varepsilon=\Phi(\alpha_1h_1+\alpha_2h_2)+2\varepsilon\leq\Lambda(f_1+f_2)+2\varepsilon$$

이고, $\varepsilon$은 임의이다. 거꾸로 $h\in C_c(X)$가 $\lvert h\rvert\leq f_1+f_2$를 만족한다 하자. $V=\{x\mid f_1(x)+f_2(x)>0\}$이라 하고 $i=1,2$에 대하여

$$h_i(x)=\frac{f_i(x)h(x)}{f_1(x)+f_2(x)}\quad(x\in V),\qquad h_i(x)=0\quad(x\notin V)$$

으로 정의하자. $V$는 열린집합이고 $h_i$는 $V$에서 연속이다. $x_0\notin V$이면 $h(x_0)=0$이고 모든 $x$에서 $\lvert h_i(x)\rvert\leq\lvert h(x)\rvert$이므로 $h_i$는 $x_0$에서도 연속이다. 따라서 $h_i\in C_c(X)$이고, $h=h_1+h_2$, $\lvert h_i\rvert\leq f_i$이므로

$$\lvert\Phi h\rvert\leq\lvert\Phi h_1\rvert+\lvert\Phi h_2\rvert\leq\Lambda f_1+\Lambda f_2$$

이다. $h$에 대해 supremum을 취하면 $\Lambda(f_1+f_2)\leq\Lambda f_1+\Lambda f_2$이다.

Real-valued인 $f\in C_c(X)$에 대해서는 $\Lambda f=\Lambda f^+-\Lambda f^-$로 정의한다. $f=g_1-g_2$이고 $g_1,g_2\in C_c(X)$가 음이 아니면 $f^++g_2=f^-+g_1$이므로 위의 결과에 의해 $\Lambda f=\Lambda g_1-\Lambda g_2$이다. 따라서 이렇게 확장한 $\Lambda$도 합을 보존하고, $\Lambda(-f)=-\Lambda f$이므로 실수배도 보존한다. 마지막으로 $\Lambda(u+iv)=\Lambda u+i\Lambda v$로 두면 $\Lambda$는 $C_c(X)$ 위의 positive linear functional이다.

**$\mu$의 구성.** [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="s525j" }에 의해 $\Lambda$를 표현하고 해당 정리의 조건 2, 3, 4를 만족하는 Borel measure $\lambda$가 존재한다. Compact set $K$에 대하여 [§Riesz 표현정리, ⁋정리 2](/ko/math/real_analysis/riesz_representation_theorem#thm2){: data-lid="b1mcw" }로 $K\prec f$인 $f\in C_c(X)$를 택하면 (4)에 의해 $\lambda(K)\leq\int_Xf\dd{\lambda}=\Lambda f\leq\lVert\Phi\rVert$이고, $\lambda(X)$는 이러한 $\lambda(K)$들의 supremum이므로

$$\lambda(X)\leq\lVert\Phi\rVert\tag{5}$$

이다. 특히 $\lambda$는 finite measure이므로 조건 3과 4에 의해 regular measure이다. 또 (4)에 의해 모든 $f\in C_c(X)$에 대하여

$$\lvert\Phi f\rvert\leq\Lambda(\lvert f\rvert)=\int_X\lvert f\rvert\dd{\lambda}$$

이다. 즉 $\Phi$는 $C_c(X)$를 $L^1(\lambda)$의 부분공간으로 보았을 때에도 잘 정의된 norm $1$ 이하의 linear functional이고, [§Hahn–Banach 정리, ⁋정리 6](/ko/math/real_analysis/hahn_banach_theorem#thm6){: data-lid="grsni" }에 의해 $L^1(\lambda)$ 위의 norm $1$ 이하의 linear functional로 확장된다. [정리 2](#thm2){: data-lid="t5abg" }에 의해 a.e. $\lvert g\rvert\leq 1$이고 모든 $f\in C_c(X)$에 대하여

$$\Phi f=\int_Xfg\dd{\lambda}$$

인 Borel function $g$가 존재한다. $\dd{\mu}=g\dd{\lambda}$라 하면 [보조정리 8](#lem8){: data-lid="byp0e" }에 의해 $\mu\in M(X)$이고, [§복소측도와 Radon–Nikodym 정리, ⁋명제 13](/ko/math/real_analysis/complex_measures#prop13){: data-lid="gyeos" }에 의해 모든 $f\in C_c(X)$에 대하여 $\Phi f=\int_Xf\dd{\mu}$이다. 양변은 $C_0(X)$ 위의 연속함수이고 [§수렴의 종류, ⁋명제 4](/ko/math/real_analysis/modes_of_convergence#prop4){: data-lid="5th25" }에 의해 $C_c(X)$는 $C_0(X)$에서 dense이므로, 이 식은 모든 $f\in C_0(X)$에 대해 성립한다.

**Norm.** $f\in C_0(X)$에 대하여 $\lvert\Phi f\rvert\leq\lvert\mu\rvert(X)\sup\lvert f\rvert$이므로 $\lVert\Phi\rVert\leq\lvert\mu\rvert(X)$이다. 한편 [§복소측도와 Radon–Nikodym 정리, ⁋명제 13](/ko/math/real_analysis/complex_measures#prop13){: data-lid="bipul" }과 (5)에 의해

$$\lvert\mu\rvert(X)=\int_X\lvert g\rvert\dd{\lambda}\leq\lambda(X)\leq\lVert\Phi\rVert$$

이다. 거꾸로 $\mu\in M(X)$를 $f\mapsto\int_Xf\dd{\mu}$로 보내는 함수는 선형사상이므로 마지막 주장을 얻는다.
:::

증명의 마지막 두 부등식은 등호이므로 $\lvert\mu\rvert(X)=\lambda(X)$이고, $\lvert\mu\rvert\leq\lambda$로부터 $\lambda=\lvert\mu\rvert$이다. 즉 $\Lambda$는 $\lvert\mu\rvert$에 의한 적분이다. [§Banach 공간, ⁋명제 2](/ko/math/real_analysis/banach_spaces#prop2){: data-lid="ia6f6" }에 의해 $C_0(X)^\ast$는 완비이므로 $M(X)$는 norm $\lvert\mu\rvert(X)$에 대하여 Banach space이다.

::: 예시 10
$C([0,1])$에서

$$\Phi f=f(0)-\int_0^1f(x)\dd{x}$$

라 하자. $\Phi$에 대응하는 measure는 $\mu=\delta_0-m$이고, $\mu$는 $\{0\}$에서 $\delta_0$, $(0,1]$에서 $-m$이므로 $\lVert\Phi\rVert=\lvert\mu\rvert([0,1])=\delta_0([0,1])+m([0,1])=2$이다. 그러나 $\sup\lvert f\rvert\leq 1$이고 $\lvert\Phi f\rvert=2$인 $f\in C([0,1])$은 없다. $\Phi f=2$가 되도록 절댓값이 $1$인 상수를 곱하면 $\operatorname{Re}f(0)=1$이고 $\int_0^1\operatorname{Re}f(x)\dd{x}=-1$이어야 하는데, 둘째 식으로부터 $[0,1]$에서 $\operatorname{Re}f=-1$이므로 모순이기 때문이다.

$C([0,1])$은 reflexive가 아니다. $\mu\mapsto\mu(\{0\})$은 $\lvert\mu(\{0\})\rvert\leq\lvert\mu\rvert([0,1])$이므로 $M([0,1])$ 위의 continuous linear functional이다. 이것이 어떤 $f\in C([0,1])$에 대하여 $\mu\mapsto\int_{[0,1]}f\dd{\mu}$와 같다면, $\mu=\delta_x$를 대입하여 $f(x)=\chi_{\{0\}}(x)$를 얻고 이는 연속함수가 아니다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
