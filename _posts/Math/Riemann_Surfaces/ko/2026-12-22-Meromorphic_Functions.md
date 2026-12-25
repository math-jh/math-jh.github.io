---
title: "유리형함수"
description: "Riemann surface 위의 유리형함수와 그 order를 정의하고, projective line과 hyperelliptic curve 위의 유리형함수를 모두 결정한다. Theta function을 이용하여 복소토러스 위의 유리형함수를 zero와 극으로 분류한다."
excerpt: "유리형함수의 order, projective line과 hyperelliptic curve 위의 유리형함수, theta function과 복소토러스"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/meromorphic_functions
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 2

published: false

---

Compact Riemann surface 위의 holomorphic function은 상수뿐이다. ([\[복소기하학\] §복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="d17c4" }) 따라서 compact Riemann surface를 함수를 통해 살펴보기 위해서는 극을 허용해야 한다. 이 글에서 우리는 유리형함수를 정의하고, [§리만 곡면](/ko/math/riemann_surfaces/riemann_surfaces){: data-lid="htvwh" }에서 살펴본 예시들 위에 어떤 유리형함수가 존재하는지를 살펴본다.

## 유리형함수와 order

유리형함수는 $\mathbb{C}$의 열린집합 위에서 이미 정의하였으므로 ([\[복소해석학\] §편각원리와 Rouché 정리, ⁋정의 1](/ko/math/complex_analysis/argument_principle#def1){: data-lid="5au0w" }) 이를 chart를 통해 옮기면 된다.

::: 정의 1
Riemann surface $X$ 위의 *유리형함수<sub>meromorphic function</sub>* $f$는 $X$ 안에 limit point를 갖지 않는 적당한 subset $P\subseteq X$에 대하여 $X\setminus P$에서 정의된 holomorphic function으로서, $X$의 임의의 chart $\varphi:U\rightarrow \mathbb{C}$에 대하여 $f\circ\varphi^{-1}$이 $\varphi(U)$ 위의 유리형함수인 것이다. $X$ 위의 유리형함수들의 모임을 $\mathcal{M}(X)$로 적는다.
:::

여기서 두 유리형함수가 유한 개의 점, 혹은 더 일반적으로 limit point를 갖지 않는 집합을 제외한 곳에서 일치하면 이들을 같은 것으로 본다.

$X$ 위의 유리형함수 $f$와 점 $p\in X$를 생각하고, $p$를 중심으로 하는 local coordinate $z$를 택하자. $f$가 $p$의 근방에서 항등적으로 $0$이 아니라면 $f$는 $p$의 근방에서 유일한 정수 $k$와 $u(0)\neq 0$을 만족하는 holomorphic function $u$에 대하여 $f=z^ku(z)$로 나타난다. ([\[복소해석학\] §멱급수와 해석성, ⁋명제 6](/ko/math/complex_analysis/power_series_and_analyticity#prop6){: data-lid="8vof8" }, [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋명제 6](/ko/math/complex_analysis/isolated_singularities#prop6){: data-lid="tgac2" }) 만일 $w$가 $p$를 중심으로 하는 또 다른 local coordinate라면, transition map $z=T(w)$는 $T(0)=0$과 $T'(0)\neq 0$을 만족하므로 $v(0)\neq 0$인 holomorphic function $v$에 대하여 $T(w)=wv(w)$이고,

$$f=T(w)^ku(T(w))=w^k\cdot v(w)^ku(T(w))$$

에서 $v(0)^ku(0)\neq 0$이다. 즉 정수 $k$는 local coordinate의 선택에 의존하지 않는다.

::: 정의 2
위의 정수 $k$를 $f$의 $p$에서의 *order*라 부르고 $\ord_p(f)$로 적는다. $f$가 $p$의 근방에서 항등적으로 $0$이라면 $\ord_p(f)=\infty$로 둔다.
:::

따라서 $f$가 $p$에서 holomorphic인 것은 $\ord_p(f)\geq 0$인 것과 같고, $\ord_p(f)=k>0$이면 $f$는 $p$에서 order $k$의 zero를, $\ord_p(f)=-k<0$이면 order $k$의 극을 갖는다.

::: 명제 3
$X$ 위의 유리형함수 $f,g$와 $p\in X$에 대하여 다음이 성립한다.

1. $\ord_p(fg)=\ord_p(f)+\ord_p(g)$이다.
2. $\ord_p(f+g)\geq \min\{\ord_p(f),\ord_p(g)\}$이고, $\ord_p(f)\neq\ord_p(g)$라면 등호가 성립한다.
:::
::: 증명
$f,g$ 중 하나가 $p$의 근방에서 항등적으로 $0$인 경우는 자명하므로 $f=z^ku$, $g=z^lv$이고 $u(0),v(0)\neq 0$이라 하자. 그럼 $fg=z^{k+l}uv$이고 $u(0)v(0)\neq 0$이므로 첫째 주장이 성립한다. 또, $k\leq l$이라 하면 $f+g=z^k(u+z^{l-k}v)$이고 괄호 안은 holomorphic이므로 $\ord_p(f+g)\geq k$이다. 만일 $k<l$이라면 괄호 안의 함수는 $0$에서 $u(0)\neq 0$을 값으로 가지므로 등호가 성립한다.
:::

반면 $f$의 Laurent series의 다른 계수들은 일반적으로 local coordinate의 선택에 의존한다. 특히 $\mathbb{C}$의 열린집합에서는 가장 중요한 계수였던 residue도 그러하다.

::: 예시 4
$\mathbb{C}$의 원점 근방에서 유리형함수 $f=1/z^2$을 생각하자. Local coordinate $z$에 대한 $f$의 Laurent series는 $z^{-2}$이고 그 residue는 $0$이다. 한편 $z=w+w^2$은 $0$에서의 derivative가 $1$이므로 $w$ 또한 원점을 중심으로 하는 local coordinate인데, $w$에 대한 $f$의 Laurent series는

$$f=\frac{1}{w^2(1+w)^2}=\frac{1}{w^2}-\frac{2}{w}+3-4w+\cdots$$

이므로 그 residue는 $-2$이다. Order $-2$는 두 local coordinate에서 같지만 residue는 다르다.
:::

이제 일치정리를 Riemann surface로 옮기자.

::: 정리 5
Riemann surface $X$ 위의 유리형함수 $f$의 zero들의 집합이 $X$ 안에 limit point를 갖는다면 $f$는 $X$에서 항등적으로 $0$이다.
:::
::: 증명
$A=\{p\in X\mid \ord_p(f)=\infty\}$라 하자. 정의에 의하여 $A$는 열린집합이다. $p\not\in A$라면 $p$의 근방에서 $f=z^ku$이고 $u(0)\neq 0$이므로, $p$의 충분히 작은 근방에서 $p$를 제외한 모든 점은 $f$의 zero도 극도 아니다. 특히 $X\setminus A$ 또한 열린집합이고, $X\setminus A$의 점은 $f$의 zero들의 집합의 limit point가 될 수 없다. 따라서 가정으로부터 $A$는 공집합이 아니고, $X$는 connected이므로 $A=X$이다.
:::

::: 따름정리 6
$\mathcal{M}(X)$는 field이다. 또, $0$이 아닌 $f\in\mathcal{M}(X)$의 zero와 극들의 집합은 $X$ 안에 limit point를 갖지 않으며, 특히 $X$가 compact라면 이는 유한집합이다.
:::
::: 증명
[정리 5](#thm5){: data-lid="9u5p3" }의 증명에서 $f\neq 0$이면 $A=\emptyset$이고, 이 경우 모든 점 $p$는 자기 자신을 제외하고는 zero와 극을 포함하지 않는 근방을 가지므로 둘째 주장이 성립한다. Compact space의 무한집합은 항상 limit point를 가지므로 마지막 주장도 성립한다. 이제 $f\neq 0$이라면 $p$ 근방에서 $1/f=z^{-k}u^{-1}$이므로 $1/f$ 또한 유리형함수이고, [명제 3](#prop3){: data-lid="sbf4h" }과 함께 이는 $\mathcal{M}(X)$가 field임을 보여준다.
:::

## 사영직선 위의 유리형함수

$\mathbb{P}^1$의 coordinate $z$와 서로 다른 $\lambda_1,\ldots,\lambda_m\in\mathbb{C}$에 대하여, $0$이 아닌 유리함수

$$r(z)=c\prod_{i=1}^m(z-\lambda_i)^{e_i},\qquad c\neq 0,\quad e_i\in\mathbb{Z}$$

는 $\mathbb{P}^1$ 위의 유리형함수를 정의한다. $\infty$를 중심으로 하는 local coordinate는 $1/z$이고 $r(z)=(1/z)^{-\sum e_i}\cdot c\prod(1-\lambda_i/z)^{e_i}$이므로

$$\ord_{\lambda_i}(r)=e_i,\qquad \ord_\infty(r)=-\sum_{i=1}^m e_i$$

이고, 다른 점에서의 order는 $0$이다.

::: 정리 7
$\mathbb{P}^1$ 위의 유리형함수는 모두 유리함수이다. 즉 $\mathcal{M}(\mathbb{P}^1)=\mathbb{C}(z)$이다. 특히 $0$이 아닌 임의의 $f\in\mathcal{M}(\mathbb{P}^1)$에 대하여 $\sum_{p\in\mathbb{P}^1}\ord_p(f)=0$이다.
:::
::: 증명
$f\in\mathcal{M}(\mathbb{P}^1)$이 $0$이 아니라 하면, [따름정리 6](#cor6){: data-lid="f69ig" }에 의하여 $\mathbb{C}$에서 $f$의 zero와 극은 유한 개이다. 이들을 $\lambda_1,\ldots,\lambda_m$이라 하고 $e_i=\ord_{\lambda_i}(f)$, $r=\prod(z-\lambda_i)^{e_i}$라 하면, $f_1=f/r$은 $\mathbb{C}$에서 zero도 극도 갖지 않는다. $\ord_\infty(f_1)\geq 0$이면 $f_1$은 $\mathbb{P}^1$ 위의 holomorphic function이므로 [\[복소기하학\] §복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="2k4fq" }에 의하여 상수이다. $\ord_\infty(f_1)<0$이면 $1/f_1$이 $\mathbb{P}^1$ 위의 holomorphic function이므로 상수인데, $\infty$에서의 값이 $0$이므로 $1/f_1=0$이 되어 모순이다. 따라서 $f$는 $r$의 상수배이고, 나머지 주장은 위의 계산에서 나온다.
:::

Order의 합이 $0$이라는 결과는 임의의 compact Riemann surface에서도 성립하는데, $\mathbb{P}^1$에서는 $\ord_\infty$의 계산으로 바로 확인된다. $\mathbb{P}^1$의 또 다른 특징은 이것이 zero와 극에 대한 유일한 제약이라는 것이다. 즉 $\sum e_i=0$을 만족하도록 유한 개의 점에 정수 $e_i$를 임의로 지정하면, 이를 order로 갖는 유리형함수가 상수배를 제외하고 유일하게 존재한다.

## 곡선 위의 유리형함수

Nonsingular projective plane curve $X$가 homogeneous polynomial $F$로 정의되었다 하자. 같은 degree의 두 homogeneous polynomial $G,H\in\mathbb{C}[\x_0,\x_1,\x_2]$에 대하여, $G/H$의 값은 homogeneous coordinate의 선택에 의존하지 않는다. 만일 $H$가 $F$로 나누어떨어지지 않는다면, $F$는 irreducible이므로 ([§리만 곡면, ⁋정리 8](/ko/math/riemann_surfaces/riemann_surfaces#thm8){: data-lid="xgipt" }의 증명) 두 곡선 $F=0$과 $H=0$은 공통 성분을 갖지 않고, [\[대수다양체\] §베주 정리, ⁋명제 5](/ko/math/algebraic_varieties/bezout_theorem#prop5){: data-lid="66w94" }에 의하여 유한 개의 점에서만 만난다. 따라서 $H$는 $X$에서 항등적으로 $0$이 아니고, $X\cap\{x_0\neq 0\}$에서 $G/H$는 두 holomorphic function $G(1,x,y)$와 $H(1,x,y)$의 비로 주어지므로 $G/H$는 $X$ 위의 유리형함수를 정의한다. 특히 $X$의 서로 다른 두 점 $p,q$에 대하여, $p$에서 $0$이고 $q$에서 $0$이 아닌 degree $1$의 $G$와, $p,q$ 중 어느 곳에서도 $0$이 아닌 degree $1$의 $H$를 택하면 $G/H$는 $p$와 $q$에서 서로 다른 값을 갖는다. 즉 $\mathcal{M}(X)$는 상수가 아닌 원소를 갖는다.

Hyperelliptic curve의 경우에는 모든 유리형함수를 명시적으로 적을 수 있다. [§리만 곡면, ⁋명제 12](/ko/math/riemann_surfaces/riemann_surfaces#prop12){: data-lid="inhaj" }에서와 같이 multiple root를 갖지 않는 degree $2g+1$ 혹은 $2g+2$의 polynomial $h(\x)$에 대하여 $\y^2=h(\x)$가 정의하는 compact Riemann surface를 $X=X_0\cup X_\infty$라 하자.

::: 예시 8
$X$ 위의 유리형함수 $x$와 $y$의 zero와 극을 계산하자. $X_0$에서 이들은 holomorphic이고, $f=\y^2-h(\x)$의 두 편미분은 $-h'(\x)$와 $2\y$이다. $h(e)\neq 0$이라면 $x$-coordinate가 $e$인 두 점에서 $x-e$가 local coordinate이므로 $\ord(x-e)=1$이고 $\ord(y)=0$이다. $h(e)=0$이라면 점 $p_e=(e,0)$에서 $y$가 local coordinate이고, $h(\x)=(\x-e)h_1(\x)$로 적으면 $h_1(e)\neq 0$이므로

$$x-e=\frac{y^2}{h_1(x)}$$

에서 $\ord_{p_e}(x-e)=2$, $\ord_{p_e}(y)=1$이다.

무한대에서는 $X_\infty=\{w^2=k(z)\}$의 두 함수 $z=1/x$, $w=y/x^{g+1}$을 사용한다. $\deg h=2g+1$이라면 $X\setminus X_0$은 $(z,w)=(0,0)$에 해당하는 한 점 $\infty$로 이루어지고, $k$는 $0$에서 단순영점을 가지므로 위와 같은 계산으로 $\ord_\infty(z)=2$, $\ord_\infty(w)=1$이다. 따라서 $x=1/z$와 $y=w/z^{g+1}$에 대하여

$$\ord_\infty(x)=-2,\qquad \ord_\infty(y)=1-2(g+1)=-(2g+1)$$

이다. $\deg h=2g+2$라면 $X\setminus X_0$은 $z=0$, $w=\pm\sqrt{k(0)}\neq 0$에 해당하는 두 점 $\infty_+,\infty_-$로 이루어지고 이들 점에서 $z$가 local coordinate이므로

$$\ord_{\infty_\pm}(x)=-1,\qquad \ord_{\infty_\pm}(y)=-(g+1)$$

이다. 어떤 경우든 $y$의 zero는 $h$의 해에 대응되는 점들이고, $y$의 order를 모두 더하면 각각 $(2g+1)-(2g+1)$과 $(2g+2)-2(g+1)$로 $0$이 된다.
:::

$X$의 hyperelliptic involution $\sigma$는 $x\circ\sigma=x$, $y\circ\sigma=-y$를 만족한다. $X$ 위의 유리형함수 $f$에 대하여 $f\circ\sigma$ 또한 유리형함수이므로, 이를 이용하여 $f$를 $\sigma$에 대하여 invariant인 부분과 부호가 바뀌는 부분으로 나눌 수 있다.

::: 명제 9
$X$ 위의 임의의 유리형함수 $f$는 적당한 유리함수 $r,s\in\mathbb{C}(\x)$에 대하여

$$f=r(x)+s(x)y$$

의 꼴로 유일하게 나타난다. 따라서 $\mathcal{M}(X)\cong \mathbb{C}(\x)[\y]/(\y^2-h(\x))$이다.
:::
::: 증명
우선 $f\circ\sigma=f$를 만족하는 유리형함수 $f$가 $r(x)$의 꼴임을 보이자. $f$의 극들의 $x$-coordinate와 $h$의 해들을 모두 모은 유한집합을 $B\subseteq\mathbb{C}$라 하자. $e\in\mathbb{C}\setminus B$에 대하여 $x$-coordinate가 $e$인 두 점은 $\sigma$에 의해 서로 옮겨지므로 이들 점에서 $f$의 값은 같고, 이를 $r(e)$라 하자. 이들 점의 근방에서 $x$가 chart이므로 $r$은 $\mathbb{C}\setminus B$에서 holomorphic이다. 이제 $e\in B\cup\{\infty\}$를 생각하자. $e$ 위에 있는 $X$의 각각의 점에서 $x-e$는 ($e=\infty$라면 $1/x$는) 양의 order를 가지므로, 충분히 큰 정수 $N$에 대하여 $(x-e)^Nf$는 ($e=\infty$라면 $x^{-N}f$는) 이들 점에서 holomorphic이다. 한편 [§리만 곡면, ⁋명제 12](/ko/math/riemann_surfaces/riemann_surfaces#prop12){: data-lid="ksluy" }의 증명에서 정의한 $\pi:X\rightarrow\mathbb{P}^1$에 대하여, $X$는 compact이므로 $e$ 위의 점들의 임의의 근방은 $e$의 충분히 작은 근방의 preimage를 포함한다. 따라서 $(x-e)^Nr(x)$는 ($e=\infty$라면 $x^{-N}r(x)$는) $e$의 근방에서 $e$를 제외한 곳에서 bounded이고, [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="ulva1" }에 의하여 $r$은 $e$에서도 유리형이다. 즉 $r$은 $\mathbb{P}^1$ 위의 유리형함수이므로 [정리 7](#thm7){: data-lid="miopx" }에 의하여 유리함수이다.

이제 임의의 $f$에 대하여 두 함수

$$\frac{1}{2}(f+f\circ\sigma),\qquad \frac{1}{2y}(f-f\circ\sigma)$$

는 모두 $\sigma$에 대하여 invariant이므로 각각 $r(x)$, $s(x)$의 꼴이고, $f=r(x)+s(x)y$이다. 만일 $r(x)+s(x)y=0$이라면 $\sigma$를 합성하여 $r(x)-s(x)y=0$을 얻으므로 $r(x)=0$이고 $s(x)y=0$이다. $x$는 무한히 많은 값을 가지므로 $r=s=0$이고, 따라서 표현은 유일하다. 마지막 주장은 $y^2=h(x)$로부터 자명하다.
:::

## Theta function

이제 $\operatorname{Im}\tau>0$인 $\tau$를 고정하고, lattice $\Lambda=\mathbb{Z}+\mathbb{Z}\tau$가 정의하는 복소토러스 $\mathbb{C}/\Lambda$를 생각하자. Quotient map $\mathbb{C}\rightarrow\mathbb{C}/\Lambda$는 국소적으로 biholomorphism이므로, $\mathbb{C}/\Lambda$ 위의 유리형함수는 모든 $\lambda\in\Lambda$에 대하여 $f(z+\lambda)=f(z)$를 만족하는 $\mathbb{C}$ 위의 유리형함수와 같다. 이러한 함수를 *$\Lambda$-periodic*이라 하자.

$\mathbb{P}^1$의 경우에는 원하는 점에서만 단순영점을 갖는 $\mathbb{C}$ 위의 holomorphic function $z-\lambda$들을 곱하고 나누어 모든 유리형함수를 만들 수 있었다. $\mathbb{C}/\Lambda$에서 같은 일을 하기 위해서는 $a+\Lambda$에서만 단순영점을 갖는 $\mathbb{C}$ 위의 holomorphic function이 필요하다. 이 함수가 $\Lambda$-periodic일 수는 없는데, $\Lambda$-periodic인 holomorphic function은 $\mathbb{C}/\Lambda$ 위의 holomorphic function이므로 상수이기 때문이다. 대신 $1$만큼의 translation에 대해서는 invariant이고 $\tau$만큼의 translation에 대해서는 zero를 갖지 않는 함수가 곱해지는 것을 허용한다. 첫째 조건을 만족하는 함수를 $\sum_{n\in\mathbb{Z}}a_ne^{2\pi inz}$으로 적고 $\tau$만큼의 translation에서 $e^{-\pi i(\tau+2z)}$이 곱해지도록 하면, 양변의 계수를 비교하여 $a_{n+1}=e^{\pi i(2n+1)\tau}a_n$을 얻는다. $a_0=1$로 두면 $a_n=e^{\pi in^2\tau}$이다.

::: 정의 10
다음의 급수

$$\theta(z)=\sum_{n\in\mathbb{Z}}e^{\pi i(n^2\tau+2nz)}$$

으로 정의된 함수를 *theta function*이라 부른다.
:::

::: 명제 11
$\theta$는 $\mathbb{C}$ 위의 holomorphic function이고, 다음이 성립한다.

1. $\theta(-z)=\theta(z)$, $\theta(z+1)=\theta(z)$, $\theta(z+\tau)=e^{-\pi i(\tau+2z)}\theta(z)$이다.
2. $\theta$는 $\frac{1+\tau}{2}+\Lambda$의 점들에서 단순영점을 갖고, 다른 zero를 갖지 않는다.
:::
::: 증명
$\lvert\operatorname{Im}z\rvert\leq R$이라 하면

$$\left\lvert e^{\pi i(n^2\tau+2nz)}\right\rvert=e^{-\pi n^2\operatorname{Im}\tau-2\pi n\operatorname{Im}z}\leq e^{-\pi\lvert n\rvert(\lvert n\rvert\operatorname{Im}\tau-2R)}$$

이고, 우변의 합은 수렴하므로 $\theta$를 정의하는 급수는 $\lvert\operatorname{Im}z\rvert\leq R$에서 균등수렴한다. 따라서 $\theta$는 $\mathbb{C}$에서 holomorphic이다.

$n$을 $-n$으로 바꾸면 $\theta(-z)=\theta(z)$이고, $e^{2\pi in}=1$이므로 $\theta(z+1)=\theta(z)$이다. 또, $n^2\tau+2n\tau=(n+1)^2\tau-\tau$이므로

$$\theta(z+\tau)=\sum_{n\in\mathbb{Z}}e^{\pi i((n+1)^2\tau-\tau+2(n+1)z-2z)}=e^{-\pi i(\tau+2z)}\theta(z)$$

이다.

둘째 주장을 보이자. 우선 급수를 항별로 적분하면 $\int_0^1\theta(t)\dd{t}=1$이므로 $\theta$는 항등적으로 $0$이 아니다. 첫째 주장에 의하여 $\theta$의 zero들의 집합과 각각의 zero의 order는 $\Lambda$만큼의 translation에 대하여 invariant이다. $\theta$의 zero들은 isolated이므로 적당한 $c\in\mathbb{C}$를 택하여 $c,c+1,c+1+\tau,c+\tau$를 vertex로 갖는 parallelogram의 boundary $\gamma$가 $\theta$의 zero를 지나지 않도록 할 수 있다. $\operatorname{Im}\tau>0$이므로 이 순서가 $\gamma$의 양의 방향이다. [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 3](/ko/math/complex_analysis/argument_principle#thm3){: data-lid="vhiyt" }에 의하여 $\gamma$ 안쪽의 zero의 개수는 order를 고려하면 $\frac{1}{2\pi i}\oint_\gamma\frac{\theta'}{\theta}\dd{z}$이다. 첫째 주장에서

$$\frac{\theta'(z+1)}{\theta(z+1)}=\frac{\theta'(z)}{\theta(z)},\qquad \frac{\theta'(z+\tau)}{\theta(z+\tau)}=\frac{\theta'(z)}{\theta(z)}-2\pi i$$

이므로 $c+1$에서 $c+1+\tau$로 가는 변과 $c+\tau$에서 $c$로 가는 변 위에서의 적분은 상쇄되고, 나머지 두 변에서

$$\frac{1}{2\pi i}\oint_\gamma\frac{\theta'(z)}{\theta(z)}\dd{z}=\frac{1}{2\pi i}\int_c^{c+1}\left(\frac{\theta'(z)}{\theta(z)}-\frac{\theta'(z+\tau)}{\theta(z+\tau)}\right)\dd{z}=1$$

이다. $\mathbb{C}/\Lambda$의 모든 점은 $\gamma$와 그 안쪽의 점으로 대표되므로, $\theta$의 zero들은 하나의 $z_0$에 대하여 $z_0+\Lambda$이고 모두 단순영점이다.

{% diagram Math/Riemann_Surfaces/Meromorphic_Functions-1.svg width="29.78em" alt="c, c+1, c+1+τ, c+τ를 vertex로 갖는 parallelogram의 boundary γ와 그 안에 하나씩 들어가는 theta function의 zero들 z_0+Λ" %}

이제 $z=\frac{1+\tau}{2}$를 대입하면

$$\theta\left(\frac{1+\tau}{2}\right)=\sum_{n\in\mathbb{Z}}e^{\pi i(n^2\tau+n+n\tau)}=\sum_{n\in\mathbb{Z}}(-1)^ne^{\pi in(n+1)\tau}$$

인데, $n$을 $-1-n$으로 바꾸면 $n(n+1)$은 변하지 않고 $(-1)^n$의 부호는 바뀌므로 이 값은 $0$이다. 즉 $z_0=\frac{1+\tau}{2}$로 잡을 수 있다.
:::

이제 $a\in\mathbb{C}$에 대하여 $\theta_a(z)=\theta\left(z-\frac{1+\tau}{2}-a\right)$로 정의하자. 그럼 $\theta_a$는 $a+\Lambda$에서만 단순영점을 갖고, [명제 11](#prop11){: data-lid="kbppe" }에 의하여

$$\theta_a(z+1)=\theta_a(z),\qquad \theta_a(z+\tau)=e^{-\pi i(\tau+2z-1-\tau-2a)}\theta_a(z)=-e^{-2\pi i(z-a)}\theta_a(z)\tag{1}$$

이다.

## 복소토러스 위의 유리형함수

$\mathbb{C}/\Lambda$는 덧셈에 대하여 group이므로, 유한 개의 점에 정수를 곱하여 더한 값을 $\mathbb{C}/\Lambda$ 안에서 생각할 수 있다. $\mathbb{P}^1$과 달리 복소토러스의 경우 zero와 극의 위치는 이 덧셈에 의한 추가적인 제약을 받는다.

::: 정리 12
$0$이 아닌 $f\in\mathcal{M}(\mathbb{C}/\Lambda)$에 대하여 다음의 두 식

$$\sum_{p\in\mathbb{C}/\Lambda}\ord_p(f)=0,\qquad \sum_{p\in\mathbb{C}/\Lambda}\ord_p(f)\cdot p=0$$

이 성립한다. 여기서 둘째 식의 합은 $\mathbb{C}/\Lambda$의 덧셈에 대한 것이다. 거꾸로 $n\geq 1$이라 하고, $\mathbb{C}/\Lambda$의 점들 $p_1,\ldots,p_n$과 $q_1,\ldots,q_n$이 $\{p_i\}\cap\{q_j\}=\emptyset$과 $\sum p_i=\sum q_j$를 만족한다면, 정확히 $p_i$들에서 zero를, $q_j$들에서 극을 갖고 그 order가 각각의 점이 나타나는 횟수와 같은 유리형함수가 상수배를 제외하고 유일하게 존재하며, 이는 적당한 $a_i\in p_i$, $b_j\in q_j$에 대하여 다음의 식

$$\prod_{i=1}^n\frac{\theta_{a_i}(z)}{\theta_{b_i}(z)}$$

으로 주어진다.
:::
::: 증명
$f$를 $\mathbb{C}$ 위의 $\Lambda$-periodic 유리형함수로 보고, [명제 11](#prop11){: data-lid="vvqc6" }의 증명에서와 같이 $f$의 zero와 극을 지나지 않는 parallelogram의 boundary $\gamma$를 택하자. $\gamma$ 안쪽에 있는 $f$의 zero와 극을 $c_1,\ldots,c_m$이라 하고 $k_i$를 $c_i$에서의 $f$의 order라 하면, $c_i$들은 $f$의 zero와 극인 $\mathbb{C}/\Lambda$의 점들을 정확히 한 번씩 대표한다. $f'/f$는 $\Lambda$-periodic이므로 마주보는 변에서의 적분이 상쇄되어 [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 3](/ko/math/complex_analysis/argument_principle#thm3){: data-lid="jl1ob" }으로부터

$$\sum_{i=1}^mk_i=\frac{1}{2\pi i}\oint_\gamma\frac{f'(z)}{f(z)}\dd{z}=0$$

이다. 둘째 식을 위해 $zf'/f$를 적분한다. [\[복소해석학\] §편각원리와 Rouché 정리, ⁋보조정리 2](/ko/math/complex_analysis/argument_principle#lem2){: data-lid="06unc" }에 의하여 $f'/f$는 $c_i$에서 residue가 $k_i$인 단순극을 가지므로 $zf'/f$의 $c_i$에서의 residue는 $k_ic_i$이고, 따라서 [\[복소해석학\] §유수정리, ⁋정리 2](/ko/math/complex_analysis/residue_theorem#thm2){: data-lid="zpd4u" }에 의하여

$$\begin{aligned}\sum_{i=1}^mk_ic_i&=\frac{1}{2\pi i}\oint_\gamma z\frac{f'(z)}{f(z)}\dd{z}\\&=\frac{1}{2\pi i}\int_c^{c+\tau}\bigl((z+1)-z\bigr)\frac{f'(z)}{f(z)}\dd{z}+\frac{1}{2\pi i}\int_c^{c+1}\bigl(z-(z+\tau)\bigr)\frac{f'(z)}{f(z)}\dd{z}\\&=\frac{1}{2\pi i}\int_c^{c+\tau}\frac{f'(z)}{f(z)}\dd{z}-\frac{\tau}{2\pi i}\int_c^{c+1}\frac{f'(z)}{f(z)}\dd{z}\end{aligned}$$

이다. 그런데 $f(c)=f(c+1)=f(c+\tau)$이므로 $f$는 두 변을 원점을 지나지 않는 닫힌 곡선으로 보내고, 치환 $w=f(z)$를 하면 두 적분 $\frac{1}{2\pi i}\int\frac{f'}{f}\dd{z}=\frac{1}{2\pi i}\oint\frac{\dd{w}}{w}$는 이들 닫힌 곡선의 원점에 대한 회전수이므로 정수이다. 따라서 $\sum k_ic_i\in\mathbb{Z}+\mathbb{Z}\tau=\Lambda$이다.

거꾸로 $p_i,q_j$가 주어진 조건을 만족한다 하고 원소 $a_i\in p_i$, $b_j\in q_j$를 택하면 $\sum a_i-\sum b_j\in\Lambda$이다. $b_1$에 이 값을 더하여 처음부터 $\sum a_i=\sum b_j$라 가정할 수 있다. 그럼 $f(z)=\prod_i\theta_{a_i}(z)/\theta_{b_i}(z)$는 $f(z+1)=f(z)$를 만족하고, 식 (1)에 의하여

$$f(z+\tau)=\prod_{i=1}^n\frac{-e^{-2\pi i(z-a_i)}}{-e^{-2\pi i(z-b_i)}}\cdot f(z)=e^{2\pi i(\sum a_i-\sum b_i)}f(z)=f(z)$$

이므로 $\mathbb{C}/\Lambda$ 위의 유리형함수를 정의한다. $\theta_a$는 $a+\Lambda$에서만 단순영점을 가지므로 $f$의 zero와 극은 원하는 것과 같다. 만일 $f_1$이 같은 zero와 극을 같은 order로 갖는 또 다른 유리형함수라면 $f_1/f$는 $\mathbb{C}/\Lambda$ 위의 holomorphic function이므로 상수이다.
:::

특히 $\mathbb{C}/\Lambda$ 위의 상수가 아닌 모든 유리형함수는 theta function의 translation들의 비로 나타난다.

::: 따름정리 13
$\mathbb{C}/\Lambda$ 위에는 하나의 단순극만을 극으로 갖는 유리형함수가 존재하지 않는다.
:::
::: 증명
$f$가 $q$에서 단순극을 갖고 다른 극을 갖지 않는다면, [정리 12](#thm12){: data-lid="yk86b" }의 첫째 식에 의하여 $f$는 정확히 하나의 zero $p$를 가지며 이는 단순영점이다. 그럼 둘째 식에서 $p-q=0$이므로 $p=q$가 되어 모순이다.
:::

반면 $\mathbb{P}^1$ 위의 유리형함수 $z$는 $\infty$에서만 단순극을 가지므로, $\mathbb{C}/\Lambda$와 $\mathbb{P}^1$은 genus를 비교하지 않고도 유리형함수만으로 구별된다. $\mathbb{C}/\Lambda$에서 존재할 수 있는 가장 간단한 유리형함수는 두 개의 극을, 혹은 하나의 order $2$인 극을 갖는 것이다.

::: 예시 14
$a\in\mathbb{C}\setminus\Lambda$에 대하여

$$f_a(z)=\frac{\theta_a(z)\theta_{-a}(z)}{\theta_0(z)^2}$$

라 하자. $a+(-a)=0+0$이므로 $f_a$는 $\mathbb{C}/\Lambda$ 위의 유리형함수로, $0$에서 order $2$인 극을 갖고 $\pm a$에서 zero를 갖는다. $2a\in\Lambda$라면 $a$와 $-a$는 $\mathbb{C}/\Lambda$의 같은 점이므로 이는 order $2$인 zero이다.

$\theta$는 even function이므로 $\theta_a(-z)=\theta\left(z+\frac{1+\tau}{2}+a\right)=\theta_{-a}(z+1+\tau)$이고, 식 (1)에 의하여

$$f_a(-z)=\frac{\theta_{-a}(z+1+\tau)\theta_a(z+1+\tau)}{\theta_0(z+1+\tau)^2}=\frac{e^{-2\pi i(z+a)}e^{-2\pi i(z-a)}}{e^{-4\pi iz}}f_a(z)=f_a(z)$$

이다. 따라서 $0$에서 $f_a$의 Laurent series는 $c_az^{-2}+O(1)$의 꼴이고 $c_a\neq 0$이다. 이제 또 다른 $b\in\mathbb{C}\setminus\Lambda$에 대하여 $c_a^{-1}f_a-c_b^{-1}f_b$는 $0$에서도 극을 갖지 않으므로 상수이고, 이 상수는 $z=b$를 대입하여 얻는 값 $c_a^{-1}f_a(b)$와 같다. 즉

$$\frac{f_a(z)}{c_a}-\frac{f_b(z)}{c_b}=\frac{f_a(b)}{c_a}$$

이고, $0$에서만 order $2$ 이하의 극을 갖는 유리형함수들은 모두 $1$과 $f_a$의 일차결합이다. 실제로 이러한 함수 $f$에 대하여 적당한 상수 $c$를 택하면 $f-cf_a$는 많아야 하나의 단순극을 가지므로, [따름정리 13](#cor13){: data-lid="lrtbu" }에 의하여 이는 상수이다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[Mum]** D. Mumford, *Tata Lectures on Theta I*, Progress in Mathematics 28, Birkhäuser, 1983.
