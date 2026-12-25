---
title: "미분형식과 유수정리"
description: "Riemann surface 위의 holomorphic 1-form과 meromorphic 1-form을 정의하고, residue가 local coordinate에 의존하지 않음과 compact Riemann surface에서 그 합이 0임을 보인다. 주기를 이용하여 holomorphic 1-form의 공간의 차원이 genus 이하임을 증명하고, hyperelliptic curve의 holomorphic 1-form들을 구한다."
excerpt: "Meromorphic 1-form, 유수정리, holomorphic 1-form의 주기"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/differential_forms
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 6

published: false

---

[§유리형함수, ⁋예시 4](/ko/math/riemann_surfaces/meromorphic_functions#ex4){: data-lid="6gptd" }에서 우리는 Riemann surface 위의 유리형함수의 residue가 local coordinate의 선택에 의존한다는 것을 살펴보았다. 복소평면에서 residue가 의미를 갖는 것은 이것이 적분 $\frac{1}{2\pi i}\oint f(z)\dd{z}$의 값이기 때문인데, 이 때 적분하는 대상은 함수 $f$가 아니라 $f(z)\dd{z}$이다. 이 글에서는 $f(z)\dd{z}$ 꼴의 대상인 1-form을 Riemann surface 위에서 정의한다. 그럼 residue는 잘 정의되고, compact Riemann surface에서 그 합은 항상 $0$이다. 또, holomorphic 1-form을 loop 위에서 적분하면 $X$의 topology와 holomorphic function들을 연결하는 주기를 얻는다.

## Holomorphic 1-form과 meromorphic 1-form

Riemann surface $X$ 위의 holomorphic 1-form은 local coordinate $z$에 대하여 $f(z)\dd{z}$로 나타나고 $f$가 holomorphic인 1-form이다. ([\[복소기하학\] §복소다양체, ⁋정의 11](/ko/math/complex_geometry/complex_manifolds#def11){: data-lid="hn9b4" }) 다른 local coordinate $w$에 대하여 $z=T(w)$라 하면 $\dd{z}=T'(w)\dd{w}$이므로, 같은 1-form은 $w$에 대하여

$$f(T(w))T'(w)\dd{w}\tag{1}$$

로 나타난다. $f$가 극을 갖는 것을 허용하면 다음의 정의를 얻는다.

::: 정의 1
Riemann surface $X$ 위의 *meromorphic 1-form*은 $X$ 안에 limit point를 갖지 않는 subset $S$에 대하여 $X\setminus S$에서 정의된 holomorphic 1-form $\omega$로서, 임의의 $p\in X$의 근방의 local coordinate $z$에 대하여 $\omega=f(z)\dd{z}$이고 $f$가 유리형함수인 것이다. 이 때 $p$에서의 $f$의 order를 $\omega$의 $p$에서의 *order*라 부르고 $\ord_p(\omega)$로 적는다. $\ord_p(\omega)>0$인 점 $p$를 $\omega$의 *zero*, $\ord_p(\omega)<0$인 점 $p$를 $\omega$의 *극<sub>pole</sub>*이라 한다.
:::

Transition map의 derivative $T'$은 zero를 갖지 않으므로 $\ord_p(\omega)$는 local coordinate의 선택에 의존하지 않는다. $X$ 위의 meromorphic 1-form들의 집합을 $\mathcal{M}^1(X)$, holomorphic 1-form들의 집합을 $\Omega^1(X)$로 적으면, 전자는 $\mathcal{M}(X)$-벡터공간이고 후자는 그 안의 $\mathbb{C}$-벡터공간이다. 유리형함수의 zero와 마찬가지로 $0$이 아닌 meromorphic 1-form의 zero와 극들은 $X$ 안에 limit point를 갖지 않는다. 실제로 $\omega$를 나타내는 함수가 $p$의 어떤 근방에서 항등적으로 $0$이라는 조건을 만족하는 $p$들의 집합과, $p$의 근방에서 $p$를 제외하면 zero도 극도 갖지 않는다는 조건을 만족하는 $p$들의 집합은 서로소인 열린집합이고 이들의 합집합은 $X$이므로, $X$가 connected라는 것으로부터 둘 중 하나는 공집합이다.

유리형함수 $f$에 대하여 $\dd{f}$는 local coordinate $z$에 대하여 $f'(z)\dd{z}$로 나타나는 meromorphic 1-form이다. $f$가 $p$의 근방에서 상수가 아니라면, Laurent series를 미분하여 다음의 식

$$\ord_p(\dd{f})=\begin{cases}\ord_p(f)-1&\text{$p$가 $f$의 극일 때}\\ \ord_p(f-f(p))-1&\text{$p$가 $f$의 극이 아닐 때}\end{cases}\tag{2}$$

을 얻는다.

::: 명제 2
$0$이 아닌 $\omega_0\in\mathcal{M}^1(X)$이 주어졌다 하자. 임의의 $\omega\in\mathcal{M}^1(X)$에 대하여 $\omega=h\omega_0$을 만족하는 $h\in\mathcal{M}(X)$가 유일하게 존재하며, $\omega\neq 0$이라면 $\ord_p(\omega)=\ord_p(h)+\ord_p(\omega_0)$이다.
:::
::: 증명
Local coordinate $z$에 대하여 $\omega=f(z)\dd{z}$, $\omega_0=f_0(z)\dd{z}$라 하자. 식 (1)에 의하여 다른 local coordinate를 택하면 $f$와 $f_0$은 같은 함수 $T'$이 곱해지므로 비 $f/f_0$은 변하지 않는다. 따라서 이들은 $X$ 위의 유리형함수 $h$를 정의한다. 나머지는 자명하다.
:::

Holomorphic map $F:X\rightarrow Y$와 $Y$ 위의 meromorphic 1-form $\omega$가 주어졌다 하고, $F$가 상수가 아니라 하자. $Y$의 local coordinate $w$에 대하여 $\omega=f(w)\dd{w}$이고 $F$가 $w=T(z)$로 나타난다면, pullback $F^\ast\omega$는 $f(T(z))T'(z)\dd{z}$로 주어지는 $X$ 위의 meromorphic 1-form이다.

::: 명제 3
위의 상황에서 $\omega\neq 0$이라면, 임의의 $p\in X$에 대하여

$$\ord_p(F^\ast\omega)=\mult_p(F)\bigl(1+\ord_{F(p)}(\omega)\bigr)-1$$

이다.
:::
::: 증명
$m=\mult_p(F)$, $k=\ord_{F(p)}(\omega)$라 하자. [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 3](/ko/math/riemann_surfaces/holomorphic_maps#thm3){: data-lid="qxznt" }에 의하여 $F$가 $w=z^m$으로 나타나는 local coordinate를 택하면 $F^\ast\omega=f(z^m)mz^{m-1}\dd{z}$이고, $f(z^m)$의 order는 $mk$이므로 $\ord_p(F^\ast\omega)=mk+m-1$이다.
:::

이제 간단한 Riemann surface들의 holomorphic 1-form을 구하자. $\mathbb{P}^1$의 $\dd{z}$는 $\mathbb{C}$에서 zero와 극을 갖지 않고, $\infty$에서는 $w=1/z$에 대하여 $\dd{z}=-w^{-2}\dd{w}$이므로 $\ord_\infty(\dd{z})=-2$이다. [명제 2](#prop2){: data-lid="tuqop" }에 의하여 $\mathbb{P}^1$ 위의 holomorphic 1-form은 $h\dd{z}$ 꼴이고, $h$는 $\mathbb{C}$에서 극을 갖지 않으며 $\ord_\infty(h)\geq 2$여야 한다. 그럼 $h$는 $\mathbb{P}^1$ 위의 holomorphic function이므로 상수이고 ([\[복소기하학\] §복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="uk5b6" }) $h(\infty)=0$이므로 $h=0$이다. 즉 $\Omega^1(\mathbb{P}^1)=0$이다. 한편 복소토러스 $\mathbb{C}/\Lambda$에서는 $\dd{(z+\lambda)}=\dd{z}$이므로 $\mathbb{C}$의 $\dd{z}$가 zero도 극도 갖지 않는 holomorphic 1-form을 정의한다. 임의의 $\omega\in\Omega^1(\mathbb{C}/\Lambda)$에 대하여 $\omega=h\dd{z}$로 적으면 $h$는 holomorphic function이므로 상수이고, 따라서 $\Omega^1(\mathbb{C}/\Lambda)=\mathbb{C}\dd{z}$이다.

::: 명제 4
Degree가 $2g+1$ 혹은 $2g+2$이고 multiple root를 갖지 않는 polynomial $h(\x)$에 대하여, $X$를 $\y^2=h(\x)$가 정의하는 compact Riemann surface라 하자. $g\geq 1$이라면 다음의 meromorphic 1-form들

$$\frac{\dd{x}}{y},\quad\frac{x\dd{x}}{y},\quad\ldots,\quad\frac{x^{g-1}\dd{x}}{y}$$

은 holomorphic이고 $\mathbb{C}$ 위에서 일차독립이다.
:::
::: 증명
[§유리형함수, ⁋예시 8](/ko/math/riemann_surfaces/meromorphic_functions#ex8){: data-lid="i7tyx" }의 계산과 식 (2)를 사용하자. $h(e)\neq 0$인 $e\in\mathbb{C}$ 위의 점에서는 $\ord(x-e)=1$이므로 $\ord(\dd{x})=0$이고 $\ord(y)=0$이다. $h(e)=0$이라면 점 $p_e=(e,0)$에서 $\ord_{p_e}(x-e)=2$이므로 $\ord_{p_e}(\dd{x})=1$이고 $\ord_{p_e}(y)=1$이다. 따라서 $\dd{x}/y$는 $X_0$에서 zero도 극도 갖지 않는다. $x$는 $X_0$에서 holomorphic이므로 주어진 1-form들은 모두 $X_0$에서 holomorphic이다.

$\deg h=2g+1$이라면 $X\setminus X_0$의 유일한 점 $\infty$에서 $\ord_\infty(x)=-2$, $\ord_\infty(y)=-(2g+1)$이므로 $\ord_\infty(\dd{x})=-3$이고

$$\ord_\infty\left(\frac{x^i\dd{x}}{y}\right)=-2i-3+(2g+1)=2(g-1-i)$$

이다. $\deg h=2g+2$라면 두 점 $\infty_\pm$에서 $\ord(x)=-1$, $\ord(y)=-(g+1)$이므로 $\ord(\dd{x})=-2$이고

$$\ord_{\infty_\pm}\left(\frac{x^i\dd{x}}{y}\right)=-i-2+(g+1)=g-1-i$$

이다. 어떤 경우든 $0\leq i\leq g-1$에 대하여 이 값은 $0$ 이상이다.

마지막으로 $\sum_ic_ix^i\dd{x}/y=0$이라면 $\sum_ic_ix^i=0$이고, $x$는 $\mathbb{C}$의 모든 값을 가지므로 $c_i$들은 모두 $0$이다.
:::

## 경로적분과 homotopy

$X$ 위의 piecewise $C^1$ path $\gamma:[0,1]\rightarrow X$와, $\gamma$의 image의 근방에서 정의된 holomorphic 1-form $\omega$에 대하여 적분 $\int_\gamma\omega$를 생각하자. $\gamma$가 하나의 chart 안에 들어 있다면 이는 $\omega=f(z)\dd{z}$에 대하여 복소평면에서의 경로적분 $\int_{z\circ\gamma}f(z)\dd{z}$이고, 식 (1)에 의하여 이 값은 local coordinate의 선택에 의존하지 않는다. 일반적으로는 $\gamma$를 chart 안에 들어가는 조각들로 나누어 더한다.

복소평면에서와 같이 이 적분은 $\gamma$의 homotopy class에만 의존한다. $\omega$가 disk에서 정의되어 있다면 $\omega=\dd{f}$를 만족하는 holomorphic function $f$, 즉 $\omega$의 원시함수가 존재한다는 것이 그 이유이다. ([\[복소해석학\] §Cauchy 정리, ⁋정리 3](/ko/math/complex_analysis/cauchy_theorem#thm3){: data-lid="io19n" })

::: 명제 5
Riemann surface $X$ 위의 holomorphic 1-form $\omega$와, 시작점과 끝점이 각각 같은 두 piecewise $C^1$ path $\gamma_0,\gamma_1$이 주어졌다 하자. $\gamma_0$과 $\gamma_1$이 path homotopic하다면 $\int_{\gamma_0}\omega=\int_{\gamma_1}\omega$이다.
:::
::: 증명
임의의 continuous path $\gamma:[a,b]\rightarrow X$에 대하여, subdivision $a=t_0<\cdots<t_n=b$와 disk인 coordinate neighborhood $U_1,\ldots,U_n$을 $\gamma([t_{i-1},t_i])\subseteq U_i$이도록 택하고, $U_i$에서의 $\omega$의 원시함수 $f_i$를 택하여

$$I(\gamma)=\sum_{i=1}^n\bigl(f_i(\gamma(t_i))-f_i(\gamma(t_{i-1}))\bigr)$$

라 하자. 이 값은 선택에 의존하지 않는다. $\gamma([t_{i-1},t_i])$를 포함하는 또 다른 disk $U_i'$과 원시함수 $f_i'$을 택하면 $f_i-f_i'$은 connected set $\gamma([t_{i-1},t_i])$를 포함하는 $U_i\cap U_i'$의 connected component에서 상수이고, 같은 $U_i$를 사용하는 한 subdivision에 점을 추가하는 것은 값을 바꾸지 않으므로, 두 subdivision을 비교하려면 이들의 공통된 세분을 생각하면 되기 때문이다. $\gamma$가 piecewise $C^1$이라면 [\[복소해석학\] §복소적분, ⁋정리 8](/ko/math/complex_analysis/complex_integration#thm8){: data-lid="c6sy3" }에 의하여 $I(\gamma)=\int_\gamma\omega$이다. 또, 정의에 의하여 $I$는 path를 이어 붙이는 것에 대하여 더해지고 방향을 바꾸면 부호가 바뀐다.

이제 $H:[0,1]^2\rightarrow X$를 $\gamma_0$에서 $\gamma_1$로의 path homotopy라 하자. $[0,1]^2$이 compact이므로 이를 작은 정사각형들로 충분히 잘게 나누면 각각의 정사각형 $Q$에 대하여 $H(Q)$가 하나의 disk인 coordinate neighborhood에 포함된다. 그럼 이 disk에서의 원시함수 하나를 사용하여 $Q$의 boundary에서의 $I$를 계산할 수 있으므로, $I(H\vert_{\partial Q})=0$이다. 이를 모든 $Q$에 대하여 더하면 안쪽의 변들에서의 값은 상쇄되고 $[0,1]^2$의 boundary에서의 값만 남으므로 $I(H\vert_{\partial[0,1]^2})=0$이다. $H$는 $[0,1]^2$의 두 변에서 상수이므로 이 두 변에서의 $I$의 값은 $0$이고, 나머지 두 변에서 $I(\gamma_0)-I(\gamma_1)=0$을 얻는다.
:::

증명에서 정의한 $I(\gamma)$를 사용하면 임의의 continuous path $\gamma$에 대해서도 $\int_\gamma\omega$를 정의할 수 있고, 이는 path homotopy에 대하여 invariant이다. 따라서 점 $p_0\in X$를 고정하면 $[\gamma]\mapsto\int_\gamma\omega$는 group homomorphism $\pi_1(X,p_0)\rightarrow\mathbb{C}$를 정의한다. $\mathbb{C}$는 abelian이므로 이는 $\pi_1(X,p_0)$의 abelianization을 지나고, [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 2](/ko/math/algebraic_topology/fibrations#thm2){: data-lid="rgll8" }에 의하여 group homomorphism

$$H_1(X;\mathbb{Z})\rightarrow\mathbb{C};\qquad c\mapsto\int_c\omega$$

을 얻는다. 우리는 마지막 절에서 이를 자세히 살펴본다.

## Residue와 유수정리

Meromorphic 1-form $\omega$는 그 극들을 제외한 Riemann surface에서 holomorphic이므로 [명제 5](#prop5){: data-lid="4kgtm" }를 적용할 수 있다. $p\in X$에 대하여 $p$를 중심으로 하는 local coordinate $z$와, $p$ 이외에는 $\omega$의 극을 포함하지 않는 closed disk $\{\lvert z\rvert\leq\epsilon\}$을 택하자.

::: 명제 6
위의 상황에서 $\omega=f(z)\dd{z}$라 하면, 적분

$$\frac{1}{2\pi i}\oint_{\lvert z\rvert=\epsilon}\omega$$

은 $f$의 Laurent series의 $z^{-1}$의 계수와 같고, $\epsilon$과 local coordinate $z$의 선택에 의존하지 않는다.
:::
::: 증명
첫째 주장은 [\[복소해석학\] §유수정리, ⁋정리 2](/ko/math/complex_analysis/residue_theorem#thm2){: data-lid="bh5ae" }이고, 따라서 적분은 $\epsilon$에 의존하지 않는다. $w=T(z)$를 $p$를 중심으로 하는 또 다른 local coordinate라 하고, $w$에 대한 disk $D=\{\lvert w\rvert<\delta\}$가 $p$ 이외에 $\omega$의 극을 포함하지 않는다 하자. $\epsilon$을 충분히 작게 하여 $\{\lvert z\rvert\leq\epsilon\}\subseteq D$라 가정할 수 있다. $T$는 $0$에서만 단순영점을 가지므로, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 3](/ko/math/complex_analysis/argument_principle#thm3){: data-lid="tqtud" }에 의하여 loop $\lvert z\rvert=\epsilon$을 $w$로 나타낸 곡선의 원점에 대한 회전수는 $1$이다. $D\setminus\{p\}$의 fundamental group은 $\mathbb{Z}$이고 loop의 class는 그 회전수로 결정되므로, 이 곡선은 $D\setminus\{p\}$에서 $\lvert w\rvert=\delta/2$를 반시계방향으로 도는 loop로 변형된다. 이 때 base point가 움직일 수 있지만, base point의 자취를 $\beta$라 하면 두 loop는 $\beta$와 $\overline{\beta}$를 앞뒤로 이어 붙인 것을 제외하고 path homotopic하고, $\beta$와 $\overline{\beta}$에서의 적분은 상쇄된다. 따라서 [명제 5](#prop5){: data-lid="dgxi0" }에 의하여 두 적분은 같다.
:::

::: 정의 7
[명제 6](#prop6){: data-lid="yzflz" }의 값을 $\omega$의 $p$에서의 *residue<sub>유수</sub>*라 부르고 $\operatorname{Res}_p(\omega)$로 적는다.
:::

$\omega$가 $p$에서 holomorphic이라면 $\operatorname{Res}_p(\omega)=0$이다. [§유리형함수, ⁋예시 4](/ko/math/riemann_surfaces/meromorphic_functions#ex4){: data-lid="jnc2p" }를 다시 살펴보면, $z=w+w^2$에 대하여 $1/z^2$의 residue는 $w$를 사용하면 $-2$로 바뀌었다. 그러나 1-form $\dd{z}/z^2$을 $w$로 나타내면

$$\frac{\dd{z}}{z^2}=\frac{1+2w}{w^2(1+w)^2}\dd{w}=\left(\frac{1}{w^2}-\frac{2}{w}+\cdots\right)(1+2w)\dd{w}=\left(\frac{1}{w^2}+0\cdot\frac{1}{w}+\cdots\right)\dd{w}$$

이므로, $T'$에서 나온 항이 $-2$를 상쇄하여 residue는 그대로 $0$이다.

::: 정리 8 (유수정리)
Compact Riemann surface $X$ 위의 임의의 meromorphic 1-form $\omega$에 대하여 $\sum_{p\in X}\operatorname{Res}_p(\omega)=0$이다.
:::
::: 증명
$X$가 compact이므로 $\omega$의 극은 유한 개이다. 이들을 $p_1,\ldots,p_n$이라 하고, $p_i$를 중심으로 하는 local coordinate $z_i$와 서로소인 closed disk $\{\lvert z_i\rvert\leq\epsilon\}$들을 택하자. $M=X\setminus\bigcup_i\{\lvert z_i\rvert<\epsilon\}$은 compact인 oriented manifold with boundary이고 $\omega$는 $M$ 위의 smooth form이다. Local coordinate에서 $\omega=f(z)\dd{z}$로 적으면 $f$가 holomorphic이므로

$$\dd{\omega}=\frac{\partial f}{\partial\bar{z}}\dd{\bar{z}}\wedge\dd{z}=0$$

이다. ([\[복소기하학\] §돌보 코호몰로지, ⁋명제 2](/ko/math/complex_geometry/dolbeault_cohomology#prop2){: data-lid="gdrlw" }) $M$의 $\lvert z_i\rvert=\epsilon$에서의 outward vector는 disk의 안쪽을 향하므로, $\partial M$의 induced orientation은 원 $\lvert z_i\rvert=\epsilon$을 시계방향으로 도는 것이다. ([\[미분다양체\] §경계가 있는 다양체, ⁋정의 9](/ko/math/manifolds/manifolds_with_boundary#def9){: data-lid="jrpj0" }) 이제 $\omega$의 실수부와 허수부에 각각 [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="5v0bl" }을 적용하면

$$0=\int_M\dd{\omega}=-\sum_{i=1}^n\oint_{\lvert z_i\rvert=\epsilon}\omega=-2\pi i\sum_{i=1}^n\operatorname{Res}_{p_i}(\omega)$$

을 얻는다.
:::

$X=\mathbb{P}^1$이고 $\omega=f(z)\dd{z}$인 경우 이는 [\[복소해석학\] §유수정리, ⁋정리 8](/ko/math/complex_analysis/residue_theorem#thm8){: data-lid="pxken" }을 $\mathbb{P}^1$ 위의 유리형함수 $f$에 적용한 것이다. 또, $0$이 아닌 $f\in\mathcal{M}(X)$에 대하여 $p$의 근방에서 $f=z^kh(z)$이고 $h(0)\neq 0$이라 하면

$$\frac{\dd{f}}{f}=\left(\frac{k}{z}+\frac{h'(z)}{h(z)}\right)\dd{z}$$

이므로 $\operatorname{Res}_p(\dd{f}/f)=\ord_p(f)$이다. 따라서 [정리 8](#thm8){: data-lid="95faz" }을 $\dd{f}/f$에 적용하면 $\sum_p\ord_p(f)=0$이라는 [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="toa5c" }의 둘째 결과를 다시 얻는다.

$X$ 위에 $0$이 아닌 holomorphic 1-form $\omega$가 존재한다면 [정리 8](#thm8){: data-lid="livyq" }은 유리형함수의 극에 대한 제약을 준다. 임의의 $f\in\mathcal{M}(X)$에 대하여 $f\omega$의 극은 $f$의 극에서만 나타나고, 그 residue들의 합이 $0$이어야 하기 때문이다. 가령 $\mathbb{C}/\Lambda$에서 $\omega=\dd{z}$로 두면, 단순극 하나만을 극으로 갖는 유리형함수 $f$는 $f\dd{z}$의 residue의 합이 $0$이 아니므로 존재하지 않는다. 이는 theta function을 사용하여 증명했던 [§유리형함수, ⁋따름정리 13](/ko/math/riemann_surfaces/meromorphic_functions#cor13){: data-lid="p2kqd" }이다. Holomorphic 1-form이 많을수록 이러한 제약도 많아진다.

::: 예시 9
$g\geq 1$에 대하여 [명제 4](#prop4){: data-lid="xlfqz" }의 $X$를 생각하고, $h(e)=0$인 점 $p=(e,0)$을 고정하자. $p$에서만 극을 갖는 유리형함수의 $p$에서의 극의 order로 가능한 값을 구하자. $0\leq i\leq g-1$에 대하여

$$\omega_i=\frac{(x-e)^i\dd{x}}{y}$$

는 [명제 4](#prop4){: data-lid="f6k4r" }의 1-form들의 일차결합이므로 holomorphic이고, $\dd{x}/y$는 $p$에서 zero를 갖지 않으므로 $\ord_p(\omega_i)=2i$이다. 만일 $f\in\mathcal{M}(X)$가 $p$에서만 극을 갖고 $\ord_p(f)=-(2i+1)$이라면, $f\omega_i$는 $p$에서 단순극을 갖고 다른 극을 갖지 않는다. 단순극에서의 residue는 $0$이 아니므로 이는 [정리 8](#thm8){: data-lid="3le12" }에 모순이다. 따라서 극의 order는 $1,3,\ldots,2g-1$일 수 없다.

이들 외의 모든 양의 정수는 실제로 나타난다. $1/(x-e)$는 $x=e$인 유일한 점 $p$에서만 극을 갖고 그 order는 $2$이다. 또 $f=y/(x-e)^{g+1}$은 $p$에서 order가 $1-2(g+1)=-(2g+1)$이고, $X_0$의 다른 점에서 holomorphic이다. $\deg h=2g+1$이라면 $\ord_\infty(f)=-(2g+1)+2(g+1)=1$이고, $\deg h=2g+2$라면 $\ord_{\infty_\pm}(f)=-(g+1)+(g+1)=0$이므로 $f$는 무한대에서도 극을 갖지 않는다. $1/(x-e)$와 $f$를 곱하여 모든 양의 짝수와 $2g+1$ 이상의 모든 홀수를 얻는다.
:::

## Holomorphic 1-form의 주기

이제 compact Riemann surface $X$ 위의 holomorphic 1-form $\omega$를 loop 위에서 적분한 값을 살펴보자.

::: 정의 10
$\omega\in\Omega^1(X)$와 $c\in H_1(X;\mathbb{Z})$에 대하여, $\int_c\omega$를 $\omega$의 $c$에 대한 *주기<sub>period</sub>*라 부른다.
:::

$\omega$의 주기들은 $\mathbb{C}$의 subgroup을 이룬다. 가령 $X=\mathbb{C}/\Lambda$이고 $\omega=\dd{z}$라 하자. $0$의 image에서 시작하는 loop를 $\mathbb{C}$로 들어올리면 $0$에서 어떤 $\lambda\in\Lambda$까지의 path가 되고 그 위에서의 $\dd{z}$의 적분은 $\lambda$이다. 거꾸로 임의의 $\lambda\in\Lambda$는 $0$과 $\lambda$를 잇는 선분에서 얻어지므로, $\dd{z}$의 주기들의 group은 정확히 $\Lambda$이다. 즉 복소토러스는 그 위의 holomorphic 1-form의 주기로부터 복원된다.

$\omega=\dd{f}$를 만족하는 holomorphic function $f:X\rightarrow\mathbb{C}$가 존재한다면 $\omega$의 주기는 모두 $0$이다. 그런데 $X$가 compact이므로 $f$는 상수이고 $\omega=0$이다. 다음 명제는 주기의 실수부만으로도 같은 결론을 얻는다는 것을 보여준다.

::: 명제 11
Compact Riemann surface $X$와 $\omega\in\Omega^1(X)$에 대하여, 모든 $c\in H_1(X;\mathbb{Z})$에 대하여 $\operatorname{Re}\int_c\omega=0$이라면 $\omega=0$이다.
:::
::: 증명
점 $p_0\in X$를 고정하자. $p_0$에서 $p$까지의 두 path에서의 $\omega$의 적분의 차이는 loop에서의 적분이므로, 가정에 의하여

$$u(p)=\operatorname{Re}\int_{p_0}^p\omega$$

는 path의 선택에 의존하지 않는 $X$ 위의 함수이다. Disk인 coordinate neighborhood에서 $\omega$의 원시함수 $f$를 택하면 여기에서 $u-\operatorname{Re}f$는 상수이므로, $u$는 연속이다. $X$가 compact이므로 $u$는 어떤 점 $p_1$에서 최댓값을 갖는다. $p_1$의 근방에서의 원시함수 $f$에 대하여 $\lvert e^f\rvert=e^{\operatorname{Re}f}$는 $p_1$에서 최댓값을 가지므로, [\[복소해석학\] §편각원리와 Rouché 정리, ⁋따름정리 10](/ko/math/complex_analysis/argument_principle#cor10){: data-lid="9oelv" }에 의하여 $e^f$는 상수이다. 따라서 $f$는 $p_1$의 근방에서 상수이고 $\omega=\dd{f}$는 이 근방에서 $0$이다. $0$이 아닌 holomorphic 1-form의 zero들은 limit point를 갖지 않으므로 $\omega=0$이다.
:::

::: 정리 12
Genus가 $g$인 compact Riemann surface $X$에 대하여 $\dim_\mathbb{C}\Omega^1(X)\leq g$이다.
:::
::: 증명
[명제 11](#prop11){: data-lid="mb33e" }은 $\mathbb{R}$-선형사상

$$\Omega^1(X)\rightarrow\Hom_\mathbb{Z}(H_1(X;\mathbb{Z}),\mathbb{R});\qquad\omega\mapsto\left(c\mapsto\operatorname{Re}\int_c\omega\right)$$

이 단사라는 것이다. $\dim_\mathbb{Q}H_1(X;\mathbb{Q})=2g$이므로 우변의 $\mathbb{R}$ 위에서의 차원은 $2g$이다. ([§리만 곡면, ⁋정의 3](/ko/math/riemann_surfaces/riemann_surfaces#def3){: data-lid="r289j" }) 따라서 $2\dim_\mathbb{C}\Omega^1(X)=\dim_\mathbb{R}\Omega^1(X)\leq 2g$이다.
:::

$X=\mathbb{P}^1$과 $X=\mathbb{C}/\Lambda$에 대해서는 앞에서의 계산에 의하여 등호가 성립한다. $\y^2=h(\x)$가 정의하는 compact Riemann surface의 genus는 $g$이므로 ([§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 13](/ko/math/riemann_surfaces/holomorphic_maps#ex13){: data-lid="9emj3" }) [명제 4](#prop4){: data-lid="een4m" }와 [정리 12](#thm12){: data-lid="0y05k" }로부터 다음을 얻는다.

::: 따름정리 13
$g\geq 1$에 대하여 [명제 4](#prop4){: data-lid="y10e0" }의 $g$개의 1-form들은 $\Omega^1(X)$의 $\mathbb{C}$-basis이다.
:::

[정리 12](#thm12){: data-lid="wvumu" }의 등호는 임의의 compact Riemann surface에 대하여 성립하며, 이는 뒤에서 Riemann–Roch 정리를 증명하는 과정에서 얻어진다. ([§Riemann–Roch 정리, ⁋정리 5](/ko/math/riemann_surfaces/riemann_roch_theorem#thm5){: data-lid="thh36" }) 이 글의 다른 결과들은 이를 사용하지 않는다. 등호가 성립하면 [정리 12](#thm12){: data-lid="3u4tw" }의 증명의 단사인 $\mathbb{R}$-선형사상은 차원이 같은 두 공간 사이의 isomorphism이므로, 임의의 homomorphism $H_1(X;\mathbb{Z})\rightarrow\mathbb{R}$은 유일한 holomorphic 1-form의 주기의 실수부로 나타난다.

$g=1$인 경우, $0$이 아닌 $\omega\in\Omega^1(X)$의 주기들은 lattice를 이룬다. 이를 구체적인 식으로 주어진 $X$에서 살펴보자.

::: 예시 14
$\y^2=\x^3-\x$가 정의하는 genus $1$의 compact Riemann surface $X$와 $\omega=\dd{x}/y$를 생각하고, $\omega$의 주기들의 group을 $\Lambda$라 하자. 우선 $\Lambda$가 $\mathbb{C}$의 lattice임을 보이자. $V=H_1(X;\mathbb{Z})\otimes_\mathbb{Z}\mathbb{R}$은 $2$차원 $\mathbb{R}$-벡터공간이고, $c\mapsto\int_c\omega$는 $\mathbb{R}$-선형사상 $P:V\rightarrow\mathbb{C}$로 확장된다. [명제 11](#prop11){: data-lid="ibz40" }을 실수 $a,b$에 대한 $(a-bi)\omega$에 적용하면, $(a,b)\neq(0,0)$일 때

$$\operatorname{Re}\left((a-bi)\int_c\omega\right)=a\operatorname{Re}\int_c\omega+b\operatorname{Im}\int_c\omega$$

를 $0$으로 만들지 않는 $c$가 존재한다. 즉 $P$의 image는 $\mathbb{C}$의 어떤 $1$차원 $\mathbb{R}$-부분공간에도 포함되지 않으므로, $P$는 전사이고 따라서 isomorphism이다. [§리만 곡면, ⁋정리 1](/ko/math/riemann_surfaces/riemann_surfaces#thm1){: data-lid="mctzm" }의 triangulation은 유한 개의 simplex로 이루어지므로 $H_1(X;\mathbb{Z})$는 finitely generated이고, 따라서 $V$ 안에서 $H_1(X;\mathbb{Z})$의 image는 $V$의 $\mathbb{R}$-basis로 생성되는 subgroup이므로, $\Lambda$는 $\mathbb{C}$의 lattice이다.

이제 $X$의 symmetry를 사용하자. $(x,y)\in X_0$이라면 $(iy)^2=-(x^3-x)=(-x)^3-(-x)$이므로 $F(x,y)=(-x,iy)$는 $X_0$의 biholomorphism을 정의한다. $X_\infty$의 coordinate $z=1/x$, $w=y/x^2$에서 이는 $(z,w)\mapsto(-z,iw)$이므로 $F$는 $X$의 biholomorphism으로 확장된다. 그럼

$$F^\ast\omega=\frac{\dd{(-x)}}{iy}=i\frac{\dd{x}}{y}=i\omega$$

이고, 임의의 loop $\gamma$에 대하여 $i\int_\gamma\omega=\int_\gamma F^\ast\omega=\int_{F\circ\gamma}\omega\in\Lambda$이다. 즉 $i\Lambda\subseteq\Lambda$이고, 다시 $i$를 곱하면 $-\Lambda=\Lambda$이므로 $i\Lambda=\Lambda$이다.

$\alpha$를 $\Lambda\setminus\{0\}$에서 절댓값이 가장 작은 원소라 하면 $\mathbb{Z}[i]\alpha\subseteq\Lambda$이다. $\mathbb{Z}[i]\alpha$는 한 변의 길이가 $\lvert\alpha\rvert$인 정사각형들의 꼭짓점들이므로, 임의의 $\lambda\in\Lambda$에 대하여 $\lvert\lambda-\mu\rvert\leq\lvert\alpha\rvert/\sqrt{2}$인 $\mu\in\mathbb{Z}[i]\alpha$가 존재한다. $\lambda-\mu\in\Lambda$이고 그 절댓값은 $\lvert\alpha\rvert$보다 작으므로 $\lambda=\mu$이다. 따라서

$$\Lambda=\alpha(\mathbb{Z}+\mathbb{Z}i)$$

이다. 즉 적분을 하나도 계산하지 않고 $\dd{x}/y$의 주기들의 lattice를 $\mathbb{C}^\times$의 원소를 곱하는 것을 제외하고 결정할 수 있다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.
