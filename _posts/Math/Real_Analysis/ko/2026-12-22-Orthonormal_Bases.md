---
title: "정규직교기저와 푸리에 급수"
description: "Hilbert space의 orthonormal set에 대하여 Bessel's inequality와 Riesz–Fischer theorem을 증명하고, orthonormal basis의 동치조건과 존재를 다룬다. 이를 trigonometric system에 적용하여 L^2 함수의 Fourier series가 norm으로 수렴함을 보인다."
excerpt: "Bessel's inequality와 Parseval's identity, Riesz–Fischer theorem, 원 위의 Fourier series"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/orthonormal_bases
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 8

published: false

---

유한차원 복소내적공간의 orthonormal basis $x_1,\ldots,x_n$에 대해서는 모든 벡터 $v$가 $v=\sum_i\langle x_i,v\rangle x_i$로 쓰인다. ([\[선형대수학\] §복소내적공간, §§Orthonormal basis](/ko/math/linear_algebra/complex_inner_product_spaces#orthonormal-basis){: data-lid="tupi3" }) 무한차원 Hilbert space에서는 서로 orthogonal한 단위벡터가 무한히 많이 있을 수 있으므로 우변은 무한합이 되고, 이 합이 수렴하는지와 그 극한이 $v$인지를 따로 확인해야 한다. 이 글에서는 이 두 문제를 일반적인 Hilbert space에서 다룬 뒤, $L^2$의 함수를 $e^{int}$들의 합으로 나타내는 데 적용한다.

## Orthonormal set

::: 정의 1
Hilbert space $H$의 벡터들의 모임 $\{u_\alpha\mid\alpha\in A\}$가 *orthonormal set*이라는 것은

$$\langle u_\alpha,u_\beta\rangle=\begin{cases}1&\text{if }\alpha=\beta\\0&\text{if }\alpha\neq\beta\end{cases}$$

인 것이다. 이때 $x\in H$에 대하여 함수 $\hat{x}:A\rightarrow\mathbb{C}$를 $\hat{x}(\alpha)=\langle u_\alpha,x\rangle$로 정의하고, 그 값을 $\{u_\alpha\}$에 대한 $x$의 *Fourier coefficient*라 부른다.
:::

내적은 둘째 변수에 대해 linear이므로 $x\mapsto\hat{x}$는 선형사상이다. 유한개의 $u_\alpha$만을 쓸 때에는 다음이 성립한다.

::: 명제 2
$\{u_\alpha\mid\alpha\in A\}$가 $H$의 orthonormal set이고 $F$가 $A$의 finite subset이라 하자. $\{u_\alpha\mid\alpha\in F\}$가 span하는 부분공간을 $M_F$라 하면 다음이 성립한다.

1. 복소수 $c_\alpha$ ($\alpha\in F$)에 대하여 $y=\sum_{\alpha\in F}c_\alpha u_\alpha$라 하면, $\alpha\in F$일 때 $\hat{y}(\alpha)=c_\alpha$이고 $\alpha\in A\setminus F$일 때 $\hat{y}(\alpha)=0$이다. 또 $\lVert y\rVert^2=\sum_{\alpha\in F}\lvert c_\alpha\rvert^2$이다.
2. $x\in H$의 $M_F$로의 정사영은 $s_F(x)=\sum_{\alpha\in F}\hat{x}(\alpha)u_\alpha$이고

    $$\lVert x-s_F(x)\rVert^2=\lVert x\rVert^2-\sum_{\alpha\in F}\lvert\hat{x}(\alpha)\rvert^2\tag{1}$$

    이다. 특히 $s_F(x)$는 $M_F$에서 $x$에 가장 가까운 점이다.
:::
::: 증명
1. 첫 주장은 $\langle u_\alpha,y\rangle=\sum_{\beta\in F}c_\beta\langle u_\alpha,u_\beta\rangle$에서 나오고, 따라서 $\langle y,y\rangle=\sum_{\alpha\in F}\overline{c_\alpha}\langle u_\alpha,y\rangle=\sum_{\alpha\in F}\lvert c_\alpha\rvert^2$이다.
2. 첫째 결과에 의해 모든 $\alpha\in F$에 대하여 $\langle u_\alpha,x-s_F(x)\rangle=\hat{x}(\alpha)-\hat{x}(\alpha)=0$이므로 $x-s_F(x)\in M_F^\perp$이다. $M_F$는 유한차원이므로 닫힌집합이고, [§Hilbert 공간, ⁋정리 4](/ko/math/real_analysis/hilbert_spaces#thm4){: data-lid="vz1w0" }의 분해의 유일성에 의해 $s_F(x)$는 $x$의 정사영이다. 나머지는 같은 정리의 둘째와 셋째 결과에 첫째 결과를 적용한 것이다.
:::

식 (1)의 좌변은 음이 아니므로 $\sum_{\alpha\in F}\lvert\hat{x}(\alpha)\rvert^2\leq\lVert x\rVert^2$이 모든 유한집합 $F$에 대해 성립한다. $A$가 무한집합일 때의 합은 counting measure에 대한 적분으로 이해한다. 즉 $\varphi:A\rightarrow[0,\infty]$에 대하여 $\sum_{\alpha\in A}\varphi(\alpha)$는 $A$ 위의 counting measure에 대한 $\varphi$의 적분이고, 이는 유한집합 $F\subseteq A$에 대한 $\sum_{\alpha\in F}\varphi(\alpha)$들의 supremum과 같다. 이 supremum이 적분 이하인 것은 자명하다. 거꾸로 $0\leq s\leq\varphi$인 simple function $s$가 유한집합 밖에서 $0$이면 그 적분은 $\varphi$의 유한합 이하이고, 그렇지 않으면 $s$는 어떤 양수 값을 무한히 많은 점에서 가지므로 $\varphi$의 유한합들도 bounded가 아니다.

이제 유한차원에서의 coordinate를 대신하는 것은 $\ell^2(A)$의 원소이다.

::: 정리 3
$\{u_\alpha\mid\alpha\in A\}$가 Hilbert space $H$의 orthonormal set이고, $u_\alpha$들의 일차결합 전체의 모임을 $P$라 하자.

1. (Bessel's inequality) 모든 $x\in H$에 대하여 $\sum_{\alpha\in A}\lvert\hat{x}(\alpha)\rvert^2\leq\lVert x\rVert^2$이다.
2. (Riesz–Fischer theorem) $x\mapsto\hat{x}$는 $H$에서 $\ell^2(A)$로의 연속인 선형사상이고, 이를 $\cl(P)$로 제한하면 $\ell^2(A)$로의 norm을 보존하는 전단사이다.
:::
::: 증명
1. 식 (1)에서 얻은 부등식에 유한집합 $F$에 대한 supremum을 취하면 된다.
2. $x\mapsto\hat{x}$를 $\Phi$라 하자. 첫째 결과에 의해 $\Phi(x)\in\ell^2(A)$이고 $\lVert\Phi(x)-\Phi(y)\rVert_2=\lVert\Phi(x-y)\rVert_2\leq\lVert x-y\rVert$이므로 $\Phi$는 연속인 선형사상이다. [명제 2](#prop2){: data-lid="v8oyy" }의 첫째 결과에 의해 $x\in P$이면 $\lVert\Phi(x)\rVert_2=\lVert x\rVert$이다. 양변은 모두 $x$에 대해 연속이므로 이 식은 $x\in\cl(P)$에 대해서도 성립하고, 특히 $\Phi$는 $\cl(P)$에서 단사이다.

    남은 것은 $\Phi(\cl(P))=\ell^2(A)$임을 보이는 것이다. [명제 2](#prop2){: data-lid="5g03f" }에 의해 $\Phi(P)$는 유한집합 밖에서 $0$인 함수 전체의 모임이므로, counting measure에 대한 [§수렴의 종류, ⁋명제 1](/ko/math/real_analysis/modes_of_convergence#prop1){: data-lid="6zdmo" }에 의해 $\ell^2(A)$에서 dense이다. $\varphi\in\ell^2(A)$라 하고 $\lVert\Phi(x_n)-\varphi\rVert_2\rightarrow 0$인 $x_n\in P$들을 택하자. $\lVert x_n-x_m\rVert=\lVert\Phi(x_n)-\Phi(x_m)\rVert_2$이므로 $(x_n)$은 Cauchy sequence이고, $H$가 완비이므로 어떤 $x\in\cl(P)$로 수렴한다. $\Phi$는 연속이므로 $\Phi(x)=\varphi$이다.
:::

Fourier coefficient의 정의와 Bessel's inequality는 $H$의 완비성과 무관하지만, 주어진 $\varphi\in\ell^2(A)$를 Fourier coefficient로 갖는 벡터를 만들 때에는 완비성을 썼다. $\cl(P)=H$이면 $H$와 $\ell^2(A)$는 Hilbert space로서 구별되지 않는다. 이 조건은 다음과 같이 여러 방식으로 쓸 수 있다.

::: 정리 4
Hilbert space $H$의 orthonormal set $\{u_\alpha\mid\alpha\in A\}$와 $u_\alpha$들의 일차결합 전체의 모임 $P$에 대하여 다음은 동치이다.

1. $\{u_\alpha\}$는 maximal orthonormal set이다. 즉 이를 proper subset으로 포함하는 orthonormal set은 없다.
2. $P$는 $H$에서 dense이다.
3. 모든 $x\in H$에 대하여 $\sum_{\alpha\in A}\lvert\hat{x}(\alpha)\rvert^2=\lVert x\rVert^2$이다.
4. (Parseval's identity) 모든 $x,y\in H$에 대하여 $\sum_{\alpha\in A}\overline{\hat{x}(\alpha)}\hat{y}(\alpha)=\langle x,y\rangle$이다.
:::
::: 증명
첫째 조건을 가정하자. $P$가 dense가 아니라면 [§Hilbert 공간, ⁋따름정리 6](/ko/math/real_analysis/hilbert_spaces#cor6){: data-lid="khu84" }에 의해 $P^\perp$에 단위벡터 $u$가 존재하고, $\{u_\alpha\}$에 $u$를 더한 것도 orthonormal set이므로 모순이다.

둘째 조건을 가정하면 $\cl(P)=H$이므로 셋째 조건은 [정리 3](#thm3){: data-lid="1n9xv" }의 둘째 결과이다.

셋째 조건을 가정하자. 임의의 복소내적공간에서 $\lVert x+i^ky\rVert^2=\lVert x\rVert^2+\lVert y\rVert^2+i^k\langle x,y\rangle+i^{-k}\langle y,x\rangle$이고 $\sum_{k=0}^3i^{-k}=\sum_{k=0}^3i^{-2k}=0$이므로

$$\langle x,y\rangle=\frac{1}{4}\sum_{k=0}^3i^{-k}\lVert x+i^ky\rVert^2$$

이다. 셋째 조건은 선형사상 $x\mapsto\hat{x}$가 $H$와 $\ell^2(A)$의 norm을 보존한다는 것이므로, 이 식을 두 공간에 각각 적용하면 내적도 보존한다. 이것이 넷째 조건이다.

넷째 조건을 가정하자. $\{u_\alpha\}$에 단위벡터 $u$를 더한 것이 더 큰 orthonormal set이라면 모든 $\alpha$에 대하여 $\hat{u}(\alpha)=0$이므로 $1=\langle u,u\rangle=\sum_{\alpha\in A}\lvert\hat{u}(\alpha)\rvert^2=0$이 되어 모순이다.
:::

::: 정의 5
[정리 4](#thm4){: data-lid="ddp2k" }의 조건들을 만족하는 orthonormal set을 $H$의 *orthonormal basis<sub>정규직교기저</sub>*라 부른다.
:::

$\{u_\alpha\}$가 orthonormal basis이고 $x\in H$라 하자. 식 (1)과 [정리 4](#thm4){: data-lid="6rasb" }의 셋째 조건에 의해, 임의의 $\varepsilon>0$에 대하여 유한집합 $F_0\subseteq A$가 존재하여 $F_0$을 포함하는 모든 유한집합 $F$에 대해

$$\left\lVert x-\sum_{\alpha\in F}\hat{x}(\alpha)u_\alpha\right\rVert<\varepsilon$$

이다. 이러한 뜻에서 $x=\sum_{\alpha\in A}\hat{x}(\alpha)u_\alpha$이고, $A$가 countable set이면 $A$의 원소를 어떤 순서로 나열하더라도 부분합은 $x$로 수렴한다. $A$가 uncountable set이더라도 각각의 $x$에 대하여 $\hat{x}(\alpha)\neq 0$인 $\alpha$는 countable개이다. $\lvert\hat{x}(\alpha)\rvert>1/n$인 $\alpha$는 Bessel's inequality에 의해 $n^2\lVert x\rVert^2$개 이하이기 때문이다.

$H$가 무한차원이면 orthonormal basis는 [\[선형대수학\] §벡터공간의 기저, ⁋정의 7](/ko/math/linear_algebra/basis#def7){: data-lid="d89o2" }의 뜻에서의 basis가 아니다. $A$에서 서로 다른 원소 $\alpha_1,\alpha_2,\ldots$를 택하면 [정리 3](#thm3){: data-lid="x37sq" }에 의해 $\hat{x}(\alpha_n)=1/n$이고 나머지 Fourier coefficient가 $0$인 $x\in H$가 존재하는데, 이는 유한개의 $u_\alpha$의 일차결합이 아니다.

::: 정리 6
Hilbert space $H$의 모든 orthonormal set은 어떤 orthonormal basis에 포함된다. 특히 모든 Hilbert space는 orthonormal basis를 갖고, 어떤 집합 $A$에 대한 $\ell^2(A)$와 내적을 보존하며 isomorphic하다.
:::
::: 증명
주어진 orthonormal set $B$를 포함하는 $H$의 orthonormal set들의 모임을 $\mathcal{P}$라 하고 inclusion으로 순서를 주자. $\mathcal{C}$가 $\mathcal{P}$의 공집합이 아닌 totally ordered subset이고 $S=\bigcup_{C\in\mathcal{C}}C$라 하면, $S$의 임의의 두 원소는 $\mathcal{C}$의 어떤 한 원소에 함께 속하므로 $S$는 orthonormal set이고, 따라서 $\mathcal{C}$의 upper bound이다. $\mathcal{P}$는 $B$를 포함하므로 공집합이 아니고, [\[집합론\] §선택공리, ⁋정리 4](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="j2xz3" }에 의해 maximal element를 갖는다. 이는 maximal orthonormal set이므로 orthonormal basis이다. 둘째 주장은 $B=\emptyset$으로 두고 [정리 3](#thm3){: data-lid="ibgqk" }과 [정리 4](#thm4){: data-lid="bs47l" }를 적용하면 된다.
:::

자주 쓰이는 Hilbert space에서는 orthonormal basis가 countable set이다. 이는 다음 조건으로 확인할 수 있다. 거리공간이 countable한 dense subset을 가질 때 이를 *separable*이라 한다.

::: 명제 7
Hilbert space $H$가 separable인 것은 $H$가 countable한 orthonormal basis를 갖는 것과 동치이고, 이때 $H$의 모든 orthonormal set은 countable set이다.
:::
::: 증명
$D$가 $H$의 countable한 dense subset이고 $\{u_\alpha\mid\alpha\in A\}$가 orthonormal set이라 하자. $\alpha\neq\beta$이면 $\lVert u_\alpha-u_\beta\rVert^2=2$이므로 $u_\alpha$를 중심으로 하고 반지름이 $1/\sqrt{2}$인 열린공들은 서로소이다. 각각의 열린공에서 $D$의 원소를 하나씩 택하면 $A$에서 $D$로의 단사함수를 얻으므로 $A$는 countable set이다. [정리 6](#thm6){: data-lid="2ahi6" }에 의해 orthonormal basis는 존재한다.

거꾸로 $\{u_1,u_2,\ldots\}$가 orthonormal basis이면, 실수부와 허수부가 유리수인 복소수를 계수로 갖는 $u_n$들의 일차결합들은 countable set을 이룬다. 이 집합의 closure는 모든 일차결합을 포함하므로 [정리 4](#thm4){: data-lid="m0yi7" }의 둘째 조건에 의해 $H$ 전체이다.
:::

::: 예시 8
$[-1,1]$에서 polynomial들은 $L^2([-1,1])$의 dense subset이므로 ([§수렴의 종류, §§Lp 공간의 dense subset](/ko/math/real_analysis/modes_of_convergence#lp-공간의-dense-subset){: data-lid="y8uim" }), $1,x,x^2,\ldots$에 그람-슈미트 과정을 적용하고 norm으로 나누어 얻는 polynomial $p_0,p_1,p_2,\ldots$는 [정리 4](#thm4){: data-lid="kn9iq" }의 둘째 조건에 의해 $L^2([-1,1])$의 orthonormal basis이다. 처음 네 개는

$$p_0=\sqrt{\frac{1}{2}},\qquad p_1=\sqrt{\frac{3}{2}}x,\qquad p_2=\sqrt{\frac{5}{8}}(3x^2-1),\qquad p_3=\sqrt{\frac{7}{8}}(5x^3-3x)$$

이다. $p_3$은 [§Hilbert 공간, ⁋예시 5](/ko/math/real_analysis/hilbert_spaces#ex5){: data-lid="lnssr" }에서 구한 $x^3-3x/5$를 그 norm $\sqrt{8/175}$로 나눈 것이다.

반면 $\ell^2(\mathbb{R})$에서 $\{\chi_{\{r\}}\mid r\in\mathbb{R}\}$은 uncountable한 orthonormal set이므로 [명제 7](#prop7){: data-lid="mh2p7" }에 의해 $\ell^2(\mathbb{R})$은 separable이 아니다. 이는 orthonormal basis이기도 하다. $\varphi\in\ell^2(\mathbb{R})$의 $\chi_{\{r\}}$에 대한 Fourier coefficient가 $\varphi(r)$이기 때문이다.
:::

## Trigonometric system

단위원 $\mathbb{T}=\{z\in\mathbb{C}\mid\lvert z\rvert=1\}$ 위의 함수 $F$는 $f(t)=F(e^{it})$에 의해 $\mathbb{R}$ 위의 주기 $2\pi$인 함수 $f$와 일대일로 대응한다. 앞으로 이 둘을 구별하지 않고, $\mathbb{T}$ 위의 연속함수들의 공간 $C(\mathbb{T})$는 상한노름을 갖춘 연속인 주기 $2\pi$의 함수들의 공간으로 본다. 주기 $2\pi$인 함수는 $(-\pi,\pi]$에서의 값으로 결정되므로, $1\leq p<\infty$에 대하여 주기 $2\pi$인 Lebesgue measurable function $f$로서

$$\lVert f\rVert_p=\left(\frac{1}{2\pi}\int_{-\pi}^\pi\lvert f(t)\rvert^p\dd{t}\right)^{1/p}<\infty$$

인 것들의 공간 $L^p(\mathbb{T})$는 $(-\pi,\pi)$ 위의 measure $m/2\pi$에 대한 $L^p$ space이다. $1/2\pi$를 곱한 것은 상수함수 $1$의 norm을 $1$로 만들기 위한 것이다. $L^2(\mathbb{T})$의 내적은

$$\langle f,g\rangle=\frac{1}{2\pi}\int_{-\pi}^\pi\overline{f(t)}g(t)\dd{t}$$

이다. 정수 $n$에 대하여 $u_n(t)=e^{int}$라 하면 $\langle u_n,u_m\rangle$은 $e^{i(m-n)t}$의 적분을 $2\pi$로 나눈 것이므로, $m=n$이면 $1$이고 $m\neq n$이면 $0$이다. 즉 $\{u_n\mid n\in\mathbb{Z}\}$는 orthonormal set이고, 그 일차결합은 trigonometric polynomial이다.

::: 정리 9
$1\leq p<\infty$에 대하여 trigonometric polynomial들은 $L^p(\mathbb{T})$에서 dense이다. 특히 $\{u_n\mid n\in\mathbb{Z}\}$는 $L^2(\mathbb{T})$의 orthonormal basis이다.
:::
::: 증명
$f\in L^p(\mathbb{T})$와 $\varepsilon>0$이 주어졌다 하자. $(-\pi,\pi)$에 제한한 Lebesgue measure에 [§수렴의 종류, ⁋정리 2](/ko/math/real_analysis/modes_of_convergence#thm2){: data-lid="6qi20" }를 적용하면 $\lVert f-g\rVert_p<\varepsilon$인 $g\in C_c((-\pi,\pi))$가 존재하고, $g$는 $\pm\pi$ 근처에서 $0$이므로 $C(\mathbb{T})$의 원소로 확장된다. [\[해석학\] §Stone–Weierstrass 정리, ⁋따름정리 10](/ko/math/analysis/stone_weierstrass#cor10){: data-lid="q8rrm" }에 의해 모든 $t$에서 $\lvert g(t)-T(t)\rvert<\varepsilon$인 trigonometric polynomial $T$가 존재한다. $\lVert g-T\rVert_p\leq\sup\lvert g-T\rvert\leq\varepsilon$이므로 $\lVert f-T\rVert_p<2\varepsilon$이다. $p=2$일 때 이는 [정리 4](#thm4){: data-lid="dqb89" }의 둘째 조건이다.
:::

$f\in L^1(\mathbb{T})$와 $n\in\mathbb{Z}$에 대하여

$$\hat{f}(n)=\frac{1}{2\pi}\int_{-\pi}^\pi f(t)e^{-int}\dd{t}$$

로 정의하고 이를 $f$의 *Fourier coefficient*, 급수 $\sum_{n=-\infty}^\infty\hat{f}(n)e^{int}$를 $f$의 *Fourier series*라 부른다. [§Lp 공간, ⁋명제 7](/ko/math/real_analysis/lp_spaces#prop7){: data-lid="bvoex" }에 의해 $L^2(\mathbb{T})\subseteq L^1(\mathbb{T})$이고, $f\in L^2(\mathbb{T})$이면 $\overline{u_n(t)}=e^{-int}$이므로 $\hat{f}(n)=\langle u_n,f\rangle$이다. 즉 이 정의는 [정의 1](#def1){: data-lid="y0h9d" }과 일치한다. Fourier series의 부분합을

$$s_N(f;t)=\sum_{n=-N}^N\hat{f}(n)e^{int}$$

로 적자. [정리 9](#thm9){: data-lid="06art" }에 [정리 3](#thm3){: data-lid="3f65m" }과 [정리 4](#thm4){: data-lid="25jvk" }를 적용하면 다음을 얻는다.

::: 따름정리 10
다음이 성립한다.

1. $f\in L^2(\mathbb{T})$이면 $\lim_{N\rightarrow\infty}\lVert f-s_N(f;-)\rVert_2=0$이다.
2. $f,g\in L^2(\mathbb{T})$이면

    $$\sum_{n=-\infty}^\infty\overline{\hat{f}(n)}\hat{g}(n)=\frac{1}{2\pi}\int_{-\pi}^\pi\overline{f(t)}g(t)\dd{t}$$

    이고 좌변의 급수는 절대수렴한다. 특히 $\sum_n\lvert\hat{f}(n)\rvert^2=\lVert f\rVert_2^2$이다.
3. $\sum_{n=-\infty}^\infty\lvert c_n\rvert^2<\infty$인 복소수들 $c_n$에 대하여, 모든 $n$에 대하여 $\hat{f}(n)=c_n$인 $f\in L^2(\mathbb{T})$가 유일하게 존재한다.
:::

셋째 결과에는 Lebesgue integral이 필요하다. $L^2(\mathbb{T})$의 원소 가운데에는 Riemann integrable function과 a.e. 같지 않은 것이 있으므로 ([§Lebesgue 측도, ⁋예시 5](/ko/math/real_analysis/lebesgue_measure#ex5){: data-lid="t4zk4" }), Riemann integrable function만으로는 모든 $(c_n)\in\ell^2(\mathbb{Z})$를 얻을 수 없다.

::: 예시 11
$(-\pi,\pi)$에서 $f(t)=t$이고 $f(\pi)=0$인 주기 $2\pi$의 함수 $f$를 생각하자. $\hat{f}(0)=0$이고, $n\neq 0$이면 부분적분에 의해

$$\hat{f}(n)=\frac{1}{2\pi}\left(\frac{\pi e^{-in\pi}+\pi e^{in\pi}}{-in}\right)+\frac{1}{2\pi in}\int_{-\pi}^\pi e^{-int}\dd{t}=\frac{(-1)^ni}{n}$$

이다. $\lVert f\rVert_2^2=\pi^2/3$이므로 [따름정리 10](#cor10){: data-lid="7km27" }의 둘째 결과에 의해

$$\frac{\pi^2}{3}=2\sum_{n=1}^\infty\frac{1}{n^2},\qquad\sum_{n=1}^\infty\frac{1}{n^2}=\frac{\pi^2}{6}$$

이다. $[-\pi,\pi]$에서 $g(t)=t^2$인 주기 $2\pi$의 함수 $g$에 대해서는 $\hat{g}(0)=\pi^2/3$이고 $n\neq 0$일 때 $\hat{g}(n)=2(-1)^n/n^2$이다. $\lVert g\rVert_2^2=\pi^4/5$이므로

$$\frac{\pi^4}{5}=\frac{\pi^4}{9}+8\sum_{n=1}^\infty\frac{1}{n^4},\qquad\sum_{n=1}^\infty\frac{1}{n^4}=\frac{\pi^4}{90}$$

이다.
:::

[따름정리 10](#cor10){: data-lid="ng8sq" }의 수렴은 $L^2$에서의 수렴이므로 주어진 점 $t$에서 $s_N(f;t)$가 $f(t)$로 수렴한다는 것을 뜻하지 않는다. [§Lp 공간, ⁋정리 6](/ko/math/real_analysis/lp_spaces#thm6){: data-lid="8rh2v" }에 의해 어떤 부분수열이 a.e. 수렴한다는 것을 알 뿐이다. Fourier coefficient가 충분히 빨리 작아지면 점별수렴보다 강한 결론을 얻는다.

::: 명제 12
$f\in C(\mathbb{T})$가 $\sum_{n=-\infty}^\infty\lvert\hat{f}(n)\rvert<\infty$를 만족하면 $s_N(f;-)$는 $f$로 균등수렴한다. 특히 $f$가 연속미분가능하면 그러하다.
:::
::: 증명
$\lvert\hat{f}(n)e^{int}\rvert=\lvert\hat{f}(n)\rvert$이므로 [\[해석학\] §균등수렴, ⁋정리 4](/ko/math/analysis/uniform_convergence#thm4){: data-lid="cz36m" }에 의해 $s_N(f;-)$는 어떤 함수 $g$로 균등수렴하고, $g$는 연속이다. 균등수렴하면 $L^2(\mathbb{T})$에서도 수렴하므로 [따름정리 10](#cor10){: data-lid="bt3uc" }의 첫째 결과에 의해 a.e. $f=g$이고, 두 함수가 모두 연속이므로 모든 점에서 $f=g$이다.

$f$가 연속미분가능하면 $f$의 주기성과 부분적분에 의해 $\widehat{f'}(n)=in\hat{f}(n)$이다. $f'\in L^2(\mathbb{T})$이므로 [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="7k9qp" }를 $\mathbb{Z}\setminus\{0\}$ 위의 counting measure에 적용하면

$$\sum_{n\neq 0}\lvert\hat{f}(n)\rvert=\sum_{n\neq 0}\frac{1}{\lvert n\rvert}\left\lvert\widehat{f'}(n)\right\rvert\leq\left(\sum_{n\neq 0}\frac{1}{n^2}\right)^{1/2}\lVert f'\rVert_2<\infty$$

이다.
:::

[예시 11](#ex11){: data-lid="h363l" }의 $g$는 연속이고 $\sum_n\lvert\hat{g}(n)\rvert<\infty$이므로 모든 $t\in[-\pi,\pi]$에 대하여

$$t^2=\frac{\pi^2}{3}+4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos nt$$

이고, $t=0$을 대입하면 $\sum_{n=1}^\infty(-1)^{n+1}/n^2=\pi^2/12$를 얻는다. 같은 예시의 $f$는 $\pi$에서 불연속이고 $\sum_n\lvert\hat{f}(n)\rvert=\infty$이다.

{% diagram Math/Real_Analysis/Orthonormal_Bases-1.svg width="46.00em" alt="불연속인 f와 s_5(f;t), 연속인 g와 s_5(g;t)" %}

$L^1(\mathbb{T})$의 함수에 대해서는 Hilbert space의 이론을 직접 쓸 수 없지만, trigonometric polynomial에 의한 근사로 다음을 얻는다.

::: 명제 13
$f\in L^1(\mathbb{T})$에 대하여 다음이 성립한다.

1. (Riemann–Lebesgue lemma) $\lvert n\rvert\rightarrow\infty$일 때 $\hat{f}(n)\rightarrow 0$이다.
2. 모든 $n\in\mathbb{Z}$에 대하여 $\hat{f}(n)=0$이면 a.e. $f=0$이다.
:::
::: 증명
1. $\varepsilon>0$이라 하자. [정리 9](#thm9){: data-lid="isz4n" }에 의해 $\lVert f-T\rVert_1<\varepsilon$인 trigonometric polynomial $T$가 존재한다. $\lvert n\rvert$이 충분히 크면 $\hat{T}(n)=0$이므로 $\lvert\hat{f}(n)\rvert=\lvert\hat{f}(n)-\hat{T}(n)\rvert\leq\lVert f-T\rVert_1<\varepsilon$이다.
2. 가정에 의해 모든 trigonometric polynomial $g$에 대하여

    $$\int_{-\pi}^\pi f(t)g(t)\dd{t}=0\tag{2}$$

    이다. $g\in C(\mathbb{T})$이면 $g$로 균등수렴하는 trigonometric polynomial $T_k$들이 존재하고 $\lvert\int_{-\pi}^\pi f(g-T_k)\dd{t}\rvert\leq2\pi\lVert f\rVert_1\sup\lvert g-T_k\rvert$이므로 (2)는 $g$에 대해서도 성립한다. 이제 measurable set $E\subseteq(-\pi,\pi)$에 대하여 [§Lebesgue 측도, ⁋따름정리 12](/ko/math/real_analysis/lebesgue_measure#cor12){: data-lid="umnh9" }를 $X=(-\pi,\pi)$에 적용하면, a.e. $g_k\rightarrow\chi_E$이고 $\lvert g_k\rvert\leq 1$인 $g_1,g_2,\ldots\in C_c((-\pi,\pi))$를 얻는다. $\lvert fg_k\rvert\leq\lvert f\rvert$이므로 [§적분과 수렴정리, ⁋정리 15](/ko/math/real_analysis/lebesgue_integration#thm15){: data-lid="67xa5" }에 의해 $\int_Ef\dd{t}=\lim_{k\rightarrow\infty}\int_{-\pi}^\pi fg_k\dd{t}=0$이다. $E$는 임의이므로 [§적분과 수렴정리, ⁋명제 13](/ko/math/real_analysis/lebesgue_integration#prop13){: data-lid="w6iyh" }의 셋째 결과에 의해 a.e. $f=0$이다.
:::

첫째 결과는 $L^2(\mathbb{T})$에 대한 [따름정리 10](#cor10){: data-lid="fz15d" }의 셋째 결과와 달리 필요조건만을 준다. 다음 글에서는 Banach space의 일반적인 정리들을 증명하고, 이를 이용하여 $0$으로 수렴하는 수열이 모두 $L^1(\mathbb{T})$의 함수의 Fourier coefficient인 것은 아니라는 사실과, $f$가 연속이더라도 $s_N(f;t)$가 $f(t)$로 수렴하지 않을 수 있다는 사실을 보인다.

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[SS]** E.M. Stein and R. Shakarchi, *Fourier analysis: an introduction*, Princeton University Press, 2003.
