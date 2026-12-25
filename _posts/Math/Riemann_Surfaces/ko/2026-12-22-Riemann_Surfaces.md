---
title: "리만 곡면"
description: "Compact Riemann surface의 genus를 homology로 정의하고, nonsingular plane curve와 hyperelliptic curve에 Riemann surface 구조를 준다. Irreducible plane curve의 connectedness와 무한대에서의 compactification을 증명한다."
excerpt: "Genus, affine plane curve와 projective plane curve, hyperelliptic curve의 compactification"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/riemann_surfaces
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 1

published: false

---

[\[복소기하학\] §복소다양체, ⁋정의 8](/ko/math/complex_geometry/complex_manifolds#def8){: data-lid="wu7ph" }에서 우리는 복소차원이 $1$인 connected complex manifold를 Riemann surface라 불렀다. 그곳에서 살펴본 예시는 projective line과 복소차원 $1$의 복소토러스 $\mathbb{C}/\Lambda$였는데, 이 글에서는 여기에 polynomial로 정의되는 예시들을 더한다. 평면에서 식 $f(x,y)=0$으로 주어지는 곡선이 언제 Riemann surface가 되는지를 살펴보고, 여기에 유한 개의 점을 더해 compact Riemann surface를 만드는 것이 이 글의 목표이다.

앞으로 projective space $\mathbb{CP}^n$을 $\mathbb{P}^n$으로 적는다. Riemann surface $X$의 점 $p$에 대하여, $p$를 포함하는 chart $z:U\rightarrow \mathbb{C}$가 $z(p)=0$을 만족하면 이를 *$p$를 중심으로 하는 local coordinate*라 부른다. 임의의 chart에 translation을 합성하면 되므로 이러한 local coordinate는 항상 존재한다.

## 콤팩트 리만 곡면의 genus

Compact Riemann surface의 가장 기본적인 invariant는 그 위상으로부터 나온다. 이를 정의하기 위해 다음의 사실을 증명 없이 받아들인다.

::: 정리 1 (Radó)
Compact Riemann surface $X$ 위에는 유한 개의 simplex로 이루어진 [\[대수적 위상수학\] §호몰로지, ⁋정의 3](/ko/math/algebraic_topology/homology#def3){: data-lid="qp4ff" }의 $\Delta$-complex 구조가 존재하여, 각각의 $\sigma_\alpha:\Delta^{n(\alpha)}\rightarrow X$가 단사이고 $n(\alpha)\leq 2$이며, 각각의 $1$-simplex가 정확히 두 개의 $2$-simplex의 face가 되도록 할 수 있다.
:::

이러한 구조를 $X$의 *triangulation*이라 부르자. Triangulation이 하나 주어지면, 미리 정해 둔 유한집합 $S\subseteq X$의 점들이 모두 vertex가 되도록 이를 세분할 수 있다. 실제로 $S$의 점 $p$가 어떤 $2$-simplex의 interior에 있다면 $p$를 이 simplex의 세 vertex와 이어 세 개의 $2$-simplex로 나누면 되고, $p$가 어떤 $1$-simplex의 interior에 있다면 이 $1$-simplex를 $p$에서 둘로 나눈 후 이를 face로 갖는 두 $2$-simplex 각각에서 $p$를 마주보는 vertex와 이으면 된다. 새로 생기는 vertex를 순서상 항상 마지막에 두면 각각의 simplex의 vertex들의 순서도 face마다 일치한다.

::: 명제 2
Compact Riemann surface $X$에 대하여 $b_i=\dim_\mathbb{Q}H_i(X;\mathbb{Q})$라 하자. 그럼 $b_0=b_2=1$이고 $i>2$에 대하여 $b_i=0$이며, $b_1$은 짝수이다. 또, $X$의 임의의 triangulation의 vertex, edge, $2$-simplex의 개수를 각각 $V,E,F$라 하면 다음의 식

$$V-E+F=b_0-b_1+b_2=2-b_1$$

이 성립한다.
:::
::: 증명
Triangulation이 정의하는 simplicial chain complex의 $\mathbb{Q}$-coefficient 버전

$$0\rightarrow C_2\overset{\partial_2}{\rightarrow} C_1\overset{\partial_1}{\rightarrow} C_0\rightarrow 0$$

은 유한차원 벡터공간들로 이루어지고, $\dim C_0=V$, $\dim C_1=E$, $\dim C_2=F$이다. [\[대수적 위상수학\] §호몰로지의 계산, ⁋정리 5](/ko/math/algebraic_topology/computation_of_homology#thm5){: data-lid="pqp2e" }에 의하여 이 complex의 homology는 $H_i(X;\mathbb{Q})$와 isomorphic하므로, $b_i$는 모두 유한하고 $i>2$에 대하여 $b_i=0$이다. 뿐만 아니라 $\dim C_i=\dim\ker\partial_i+\dim\im\partial_i$이고 $b_i=\dim\ker\partial_i-\dim\im\partial_{i+1}$이므로, alternating sum을 취하면 $\dim\im\partial_i$들이 상쇄되어 $V-E+F=b_0-b_1+b_2$를 얻는다.

$X$가 connected manifold이므로 path-connected이고, 따라서 $b_0=1$이다. ([\[대수적 위상수학\] §호몰로지, ⁋명제 10](/ko/math/algebraic_topology/homology#prop10){: data-lid="5nrn3" })

이제 $X$가 orientable임을 보이자. 두 chart $z=x+iy$, $w=u+iv$ 사이의 transition map $w=T(z)$는 holomorphic이고 그 inverse도 holomorphic이므로 $T'\neq 0$이며, [\[복소해석학\] §복소정칙함수, ⁋정리 5](/ko/math/complex_analysis/holomorphic_functions#thm5){: data-lid="0n87k" }에 의하여 그 Jacobian의 행렬식은

$$u_xv_y-u_yv_x=u_x^2+v_x^2=\lvert T'\rvert^2>0$$

이다. 따라서 [\[미분다양체\] §향, ⁋명제 2](/ko/math/manifolds/orientation#prop2){: data-lid="1wbv0" }에 의하여 $X$는 orientable이다. 이러한 transition map은 $H_2(\mathbb{R}^2,\mathbb{R}^2\setminus\{0\};\mathbb{Z})$의 generator를 보존하므로, 각 chart에서 $\mathbb{C}$의 반시계방향이 정하는 generator를 옮겨 온 것은 겹치는 곳에서 일치하고 $X$의 local homology의 generator들을 연속적으로 정한다. 이 방향에 대하여 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 9](/ko/math/algebraic_topology/Poincare_duality#thm9){: data-lid="3k14k" }에 의하여 fundamental class $[X]\in H_2(X;\mathbb{Q})$가 정의되고 이것이 $H_2(X;\mathbb{Q})$를 생성하므로 $b_2=1$이다.

마지막으로 $b_1$이 짝수임을 보이기 위하여 bilinear form

$$H^1(X;\mathbb{Q})\times H^1(X;\mathbb{Q})\rightarrow \mathbb{Q};\qquad (\alpha,\beta)\mapsto (\alpha\smile\beta)([X])$$

를 생각하자. [\[대수적 위상수학\] §합곱, ⁋명제 2](/ko/math/algebraic_topology/cup_products#prop2){: data-lid="1wwqw" }에 의하여 $\alpha\smile\beta=-\beta\smile\alpha$이므로 이는 skew-symmetric이다. 이제 $\beta\neq 0$이라 하면 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="4vymy" }에 의하여 $\beta\frown[X]\in H_1(X;\mathbb{Q})$ 또한 $0$이 아니다. 한편 [\[대수적 위상수학\] §코호몰로지, ⁋명제 3](/ko/math/algebraic_topology/cohomology#prop3){: data-lid="f3xv2" }에 의하여 $H^1(X;\mathbb{Q})\cong \Hom(H_1(X;\mathbb{Q}),\mathbb{Q})$이므로 $\alpha(\beta\frown[X])\neq 0$을 만족하는 $\alpha$가 존재하고, cap product의 정의에 의하여 이 값은 부호를 제외하면 $(\alpha\smile\beta)([X])$와 같다. 즉 위의 bilinear form은 nondegenerate이다. 이 form을 나타내는 $b_1\times b_1$ 행렬 $A$는 $A^t=-A$와 $\det A\neq 0$을 만족하는데, $\det A=\det A^t=(-1)^{b_1}\det A$이므로 $b_1$은 짝수이다.
:::

::: 정의 3
Compact Riemann surface $X$의 *genus<sub>종수</sub>*는 정수 $g(X)=\frac{1}{2}\dim_\mathbb{Q}H_1(X;\mathbb{Q})$이다.
:::

따라서 $X$의 Euler characteristic은 $\rchi(X)=2-2g(X)$이며, 이는 임의의 triangulation에 대하여 $V-E+F$로 계산할 수 있다. Compact connected orientable surface의 classification theorem에 따르면 genus가 $g$인 compact Riemann surface는 sphere에 $g$개의 handle을 붙인 surface와 homeomorphic하지만, 앞으로의 논의에서 우리가 사용하는 것은 [명제 2](#prop2){: data-lid="y9050" }뿐이다.

가령 $\mathbb{P}^1$은 $S^2$와 homeomorphic하므로 ([\[복소기하학\] §복소다양체, ⁋예시 9](/ko/math/complex_geometry/complex_manifolds#ex9){: data-lid="xpmng" }) [\[대수적 위상수학\] §사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋명제 1](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#prop1){: data-lid="c10wk" }에 의하여 $g(\mathbb{P}^1)=0$이다. 또, [\[복소기하학\] §복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="os049" }의 복소토러스 $\mathbb{C}/\Lambda$를 생각하자. $\Lambda=\mathbb{Z}\omega_1+\mathbb{Z}\omega_2$라 하면 $\omega_1,\omega_2$는 $\mathbb{C}$의 $\mathbb{R}$-basis이므로, $(s,t)\mapsto s\omega_1+t\omega_2$가 homeomorphism $\mathbb{R}^2/\mathbb{Z}^2\cong \mathbb{C}/\Lambda$를 유도한다. 즉 $\mathbb{C}/\Lambda$는 $S^1\times S^1$과 homeomorphic하고, [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋예시 16](/ko/math/algebraic_topology/Poincare_duality#ex16){: data-lid="xyjez" }의 계산에 의하여 그 genus는 $1$이다.

복소토러스는 $\Lambda$의 선택에 따라 위상적으로는 모두 같지만 Riemann surface로서는 다를 수 있다. 다만 $0$이 아닌 복소수 $\alpha$를 곱하는 map은 biholomorphism $\mathbb{C}/\Lambda\cong \mathbb{C}/\alpha\Lambda$를 유도하므로, $\alpha=1/\omega_1$로 두고 필요하다면 $\omega_2$의 부호를 바꾸어 lattice가 항상

$$\Lambda_\tau=\mathbb{Z}+\mathbb{Z}\tau,\qquad \operatorname{Im}\tau>0$$

의 꼴이라 가정할 수 있다.

## Affine plane curve

이제 $\mathbb{C}[\x,\y]$의 polynomial $f$가 정의하는 집합

$$X=\{(x,y)\in \mathbb{C}^2\mid f(x,y)=0\}$$

을 생각하자. $X$의 점 근방에서 $x$나 $y$를 local coordinate로 사용할 수 있으려면, $X$가 그 근방에서 함수의 그래프로 나타나야 한다. 이를 보장하는 것이 음함수 정리의 holomorphic 버전이다.

::: 보조정리 4
$\mathbb{C}^2$의 점 $(x_0,y_0)$의 근방에서 정의된 holomorphic function $f$가 $f(x_0,y_0)=0$과 $\frac{\partial f}{\partial \y}(x_0,y_0)\neq 0$을 만족한다고 하자. 그럼 $x_0$을 중심으로 하는 open disk $D$와 $y_0$을 중심으로 하는 open disk $D'$, 그리고 holomorphic function $\phi:D\rightarrow D'$이 존재하여 다음의 식

$$\{(x,y)\in D\times D'\mid f(x,y)=0\}=\{(x,\phi(x))\mid x\in D\}$$

이 성립한다.
:::
::: 증명
가정에 의하여 한 변수 함수 $y\mapsto f(x_0,y)$는 $y_0$에서 단순영점을 가지며, 그 zero는 isolated이므로 ([\[복소해석학\] §영점과 일치정리, ⁋명제 2](/ko/math/complex_analysis/zeros_and_identity_theorem#prop2){: data-lid="m8bm6" }) 충분히 작은 $r>0$에 대하여 $0<\lvert y-y_0\rvert\leq r$에서 $f(x_0,y)\neq 0$이다. 이제 $D'$을 $y_0$을 중심으로 하고 반지름이 $r$인 open disk라 하고 그 boundary를 $\gamma$라 하자. $\gamma$는 compact이고 $f$는 연속이므로, $x_0$을 중심으로 하는 disk $D$를 충분히 작게 잡으면 모든 $x\in D$와 $y\in\gamma$에 대하여 $f(x,y)\neq 0$이다. 그럼 [\[복소해석학\] §편각원리와 Rouché 정리, ⁋정리 3](/ko/math/complex_analysis/argument_principle#thm3){: data-lid="oqijr" }에 의하여 $D'$ 안에서 $y\mapsto f(x,y)$의 zero의 개수는

$$N(x)=\frac{1}{2\pi i}\oint_\gamma \frac{1}{f(x,y)}\frac{\partial f}{\partial \y}(x,y)\dd{y}$$

이고, 이는 $x$에 대하여 연속인 정수값 함수이므로 $D$에서 상수 $N(x_0)=1$이다. 즉 각각의 $x\in D$마다 $f(x,y)=0$을 만족하는 $y\in D'$이 유일하게 존재하며, 이를 $\phi(x)$라 하자. 이 zero는 단순영점이므로 [\[복소해석학\] §편각원리와 Rouché 정리, ⁋보조정리 2](/ko/math/complex_analysis/argument_principle#lem2){: data-lid="xepjq" }에 의하여 $\frac{1}{f}\frac{\partial f}{\partial \y}$는 이 점에서 residue가 $1$인 단순극을 갖고, 여기에 $y$를 곱한 함수의 residue는 $\phi(x)$이다. 따라서 [\[복소해석학\] §유수정리, ⁋정리 2](/ko/math/complex_analysis/residue_theorem#thm2){: data-lid="x14se" }에 의하여

$$\phi(x)=\frac{1}{2\pi i}\oint_\gamma \frac{y}{f(x,y)}\frac{\partial f}{\partial \y}(x,y)\dd{y}$$

이다. 피적분함수는 $D\times\gamma$에서 연속이고 $x$에 대하여 holomorphic이며 그 $x$에 대한 derivative도 연속이므로, 적분기호 아래에서 미분하면 $\phi$는 $D$에서 holomorphic이다.
:::

두 변수의 역할을 바꾸면 $\frac{\partial f}{\partial \x}(x_0,y_0)\neq 0$인 점 근방에서 $X$는 $y$에 대한 함수의 그래프이다. 따라서 문제가 되는 것은 두 편미분이 모두 사라지는 점들이다.

::: 정의 5
상수가 아닌 polynomial $f\in\mathbb{C}[\x,\y]$가 *nonsingular*라는 것은 세 식

$$f=0,\qquad \frac{\partial f}{\partial \x}=0,\qquad \frac{\partial f}{\partial \y}=0$$

을 동시에 만족하는 점이 $\mathbb{C}^2$ 안에 존재하지 않는 것이다. 이 때 $f$의 zero set을 *nonsingular affine plane curve*라 부른다.
:::

::: 명제 6
Nonsingular affine plane curve $X$는 자연스럽게 복소차원 $1$의 complex manifold이고, 두 coordinate function $x,y:X\rightarrow\mathbb{C}$는 holomorphic이다. 뿐만 아니라, $p\in X$에서 $\frac{\partial f}{\partial \y}(p)\neq 0$이면 $x$를 $p$의 근방으로 제한한 것이 chart이고, $\frac{\partial f}{\partial \x}(p)\neq 0$이면 $y$를 $p$의 근방으로 제한한 것이 chart이다.
:::
::: 증명
$X$는 $\mathbb{C}^2$의 부분공간이므로 Hausdorff이고 second countable이다. $\frac{\partial f}{\partial \y}(p)\neq 0$이라면 [보조정리 4](#lem4){: data-lid="eul92" }의 $D,D',\phi$에 대하여 $x:X\cap (D\times D')\rightarrow D$는 $x\mapsto (x,\phi(x))$를 inverse로 갖는 homeomorphism이고, $\frac{\partial f}{\partial \x}(p)\neq 0$인 경우도 마찬가지이다. Nonsingular라는 가정에 의하여 이들이 $X$를 덮는다. 이들 사이의 transition map은 항등함수이거나 $x\mapsto \phi(x)$ 혹은 $y\mapsto\psi(y)$ 꼴의 함수를 제한한 것이므로 holomorphic이고, 같은 이유로 $x$와 $y$는 각각의 chart에서 holomorphic이다.
:::

그럼 $X$가 Riemann surface가 되기 위해 남은 조건은 connected라는 것뿐이다. 이는 자동으로 성립하지 않는데, 가령 $f=\x(\x-1)$은 nonsingular이지만 그 zero set은 서로 만나지 않는 두 직선이다. 이 예시에서 문제는 $f$가 두 polynomial의 곱으로 나누어지는 것인데, 실제로 이것이 유일한 장애물이다.

::: 정리 7
Irreducible polynomial $f\in \mathbb{C}[\x,\y]$가 nonsingular라면, 그 zero set $X$는 connected이고 따라서 Riemann surface이다.
:::
::: 증명
$f$를 $\y$에 대한 polynomial

$$f=a_0(\x)\y^n+a_1(\x)\y^{n-1}+\cdots+a_n(\x),\qquad a_0\neq 0$$

으로 적자. 만일 $n=0$이라면 $f$는 $\x$에 대한 irreducible polynomial이므로 degree가 $1$이고, $X$는 직선 $\mathbb{C}$이므로 connected이다. 따라서 $n\geq 1$이라 하자. 그럼 $f$가 irreducible이므로 $a_0,\ldots, a_n$은 common factor를 갖지 않고, [\[환론\] §다항식환, ⁋따름정리 15](/ko/math/ring_theory/polynomial_rings#cor15){: data-lid="fldpu" }에 의하여 $f$는 $\mathbb{C}(\x)[\y]$에서도 irreducible이다.

우선 유한 개의 $x$를 제외하면 $f(x,\y)$가 서로 다른 $n$개의 해를 갖는다는 것을 보이자. $\frac{\partial f}{\partial \y}$는 $\y$에 대한 degree가 $n-1$인 $0$이 아닌 polynomial이므로 $\mathbb{C}(\x)[\y]$에서 irreducible polynomial $f$와 서로소이다. 따라서 분모를 없애면 적당한 $u,v\in \mathbb{C}[\x,\y]$와 $0$이 아닌 $r\in \mathbb{C}[\x]$에 대하여

$$uf+v\frac{\partial f}{\partial \y}=r(\x)$$

이다. $B$를 $a_0r$의 zero들의 집합이라 하면 이는 유한집합이고, $x\not\in B$에 대하여 $f(x,\y)$는 degree가 정확히 $n$이며 $f(x,y)=\frac{\partial f}{\partial \y}(x,y)=0$을 만족하는 $y$가 존재하지 않으므로 서로 다른 $n$개의 해를 갖는다. [보조정리 4](#lem4){: data-lid="ua4cl" }를 이들 각각에 적용하면, $x_0\not\in B$를 중심으로 하는 충분히 작은 disk $D\subseteq \mathbb{C}\setminus B$ 위에서 이 해들은 서로 다른 holomorphic function $\phi_1,\ldots,\phi_n$으로 주어지고, $X$의 점 중 $x$-coordinate가 $D$에 속하는 것들은 이들의 그래프의 분리합집합이다.

이제 결론에 반하여 $X$가 공집합이 아닌 서로소인 두 열린집합 $X_1,X_2$의 합집합이라 하자. $x\not\in B$에 대하여 $x$-coordinate가 $x$인 $X_1$의 점의 개수를 $n_1(x)$라 하면, 위의 $D$에서 각각의 $\phi_j$의 그래프는 connected이므로 $X_1$ 혹은 $X_2$ 중 정확히 하나에 포함된다. 즉 $n_1$은 locally constant이고, $\mathbb{C}\setminus B$는 connected이므로 $n_1$은 상수이다. 다음의 polynomial

$$p_1(x,\y)=\prod_{(x,y)\in X_1}(\y-y)=\y^{n_1}+s_1(x)\y^{n_1-1}+\cdots+s_{n_1}(x)$$

을 생각하면, 각각의 $s_k$는 국소적으로 $\phi_j$들의 polynomial이므로 $\mathbb{C}\setminus B$에서 holomorphic이다.

이제 $s_k$가 유리함수임을 보인다. $x\not\in B$를 고정할 때 $f(x,y)=0$의 임의의 해 $y$는 부등식

$$\lvert y\rvert\leq 1+\max_{1\leq i\leq n}\left\lvert\frac{a_i(x)}{a_0(x)}\right\rvert$$

을 만족한다. 실제로 우변의 최댓값을 $M$이라 할 때 $\lvert y\rvert>1+M$이라면 $\lvert y\rvert^n\leq M(\lvert y\rvert^{n-1}+\cdots+1)\leq M\lvert y\rvert^n/(\lvert y\rvert-1)<\lvert y\rvert^n$이 되어 모순이다. 따라서 충분히 큰 정수 $N$에 대하여, $s_k(x)$는 각각의 $b\in B$ 근방에서 $\lvert x-b\rvert^{-N}$의 상수배로, 그리고 $\lvert x\rvert$가 클 때 $\lvert x\rvert^N$의 상수배로 bound된다. 그럼 $q(x)=\prod_{b\in B}(x-b)^N$에 대하여 $qs_k$는 $B$의 점들 근방에서 bounded이므로 [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="nnpbw" }에 의하여 entire function으로 확장되고, 그 크기가 $\lvert x\rvert$의 거듭제곱의 상수배로 bound되므로 [\[복소해석학\] §Cauchy 적분공식, ⁋정리 4](/ko/math/complex_analysis/cauchy_integral_formula#thm4){: data-lid="gh4wn" }에 의하여 충분히 큰 $m$에 대하여 $m$번째 derivative가 모두 $0$이고, 따라서 이는 polynomial이다. 즉 $s_k\in \mathbb{C}(\x)$이다.

같은 방식으로 $X_2$에 대해서도 $p_2\in\mathbb{C}(\x)[\y]$를 정의하면, 모든 $x\not\in B$에 대하여 $f(x,\y)=a_0(x)p_1(x,\y)p_2(x,\y)$이므로 $\mathbb{C}(\x)[\y]$에서 $f=a_0p_1p_2$이다. 그런데 $f$는 $\mathbb{C}(\x)[\y]$에서 irreducible이므로 $p_1,p_2$ 중 하나는 $\y$에 대한 degree가 $0$이고, 일반성을 잃지 않고 이것이 $p_1$이라 하자. 그럼 $X_1$의 모든 점의 $x$-coordinate는 $B$에 속한다. 한편 $b\in B$에 대하여 $f(b,\y)$가 $0$이라면 $f$가 $\x-b$로 나누어떨어지는데, 이는 $n\geq 1$이고 $f$가 irreducible이라는 것에 모순이다. 따라서 $x$-coordinate가 $b$인 $X$의 점은 유한 개이고, $X_1$은 유한집합이다. 그런데 $X_1$은 공집합이 아닌 $X$의 열린집합이고 $X$의 각 점은 $\mathbb{C}$의 열린집합과 homeomorphic한 근방을 가지므로 이는 모순이다.
:::

이렇게 얻어지는 Riemann surface $X$는 절대로 compact일 수 없다. $X$는 무한집합이므로 $x$와 $y$ 중 적어도 하나는 $X$ 위에서 상수가 아닌 holomorphic function인데, 이는 [\[복소기하학\] §복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="7c0lp" }에 의하여 compact Riemann surface 위에는 존재하지 않는다.

## Projective plane curve

Compact Riemann surface를 얻는 가장 직접적인 방법은 $\mathbb{C}^2$를 $\mathbb{P}^2$로 바꾸는 것이다. Degree $d\geq 1$의 homogeneous polynomial $F\in\mathbb{C}[\x_0,\x_1,\x_2]$에 대하여, $F(\lambda x_0,\lambda x_1,\lambda x_2)=\lambda^dF(x_0,x_1,x_2)$이므로 $\mathbb{P}^2$의 subset

$$X=\{[x_0:x_1:x_2]\in\mathbb{P}^2\mid F(x_0,x_1,x_2)=0\}$$

이 잘 정의된다. 만일 세 편미분 $\frac{\partial F}{\partial \x_i}$가 $\mathbb{P}^2$ 안에서 공통의 zero를 갖지 않는다면 $F$를 *nonsingular*라 하고, $X$를 *nonsingular projective plane curve of degree $d$*라 부른다. 다음의 *Euler formula*

$$\sum_{i=0}^2\x_i\frac{\partial F}{\partial \x_i}=d\cdot F$$

에 의하여 편미분들의 공통의 zero는 자동으로 $F$의 zero이므로, 이 정의에서 $F=0$을 따로 요구할 필요가 없다. 이 식은 $F$가 monomial일 때 확인하면 충분하며, 이 경우는 자명하다.

::: 정리 8
Nonsingular projective plane curve $X$는 compact Riemann surface이다.
:::
::: 증명
$U_i=\{x_i\neq 0\}\subseteq\mathbb{P}^2$라 하고, $X_i=X\cap U_i$라 하자. 우선 $X_0$은 $f_0(\x,\y)=F(1,\x,\y)$의 zero set과 같다. 만일 어떤 점 $(x,y)$에서 $f_0,\frac{\partial f_0}{\partial \x},\frac{\partial f_0}{\partial \y}$가 모두 $0$이라면, $F,\frac{\partial F}{\partial \x_1},\frac{\partial F}{\partial \x_2}$가 점 $(1,x,y)$에서 모두 $0$이고, Euler formula에 의하여 $\frac{\partial F}{\partial \x_0}(1,x,y)=0$이므로 $F$가 nonsingular라는 가정에 모순이다. 따라서 $f_0$은 nonsingular이거나 상수이며, 전자의 경우 $X_0$은 [명제 6](#prop6){: data-lid="rsd5e" }에 의하여 복소차원 $1$의 complex manifold이고 후자의 경우 $X_0$은 공집합이다. $X_1$과 $X_2$에 대해서도 마찬가지이다.

이제 이들 complex structure가 겹치는 부분에서 일치하는 것을 보이자. $X_0\cap X_1$에서 $X_0$의 chart는 $x_1/x_0$이거나 $x_2/x_0$이고, $X_1$의 chart는 $x_0/x_1$이거나 $x_2/x_1$이다. 그런데

$$\frac{x_0}{x_1}=\left(\frac{x_1}{x_0}\right)^{-1},\qquad \frac{x_2}{x_1}=\frac{x_2}{x_0}\left(\frac{x_1}{x_0}\right)^{-1}$$

이고, $X_0$ 위의 두 함수 $x_1/x_0$, $x_2/x_0$은 holomorphic이며 $X_0\cap X_1$에서 $x_1/x_0\neq 0$이므로, $X_1$의 chart는 $X_0$의 complex structure에 대하여 holomorphic이다. 거꾸로도 마찬가지이고, 다른 두 쌍의 경우도 같다. 따라서 $X$는 복소차원 $1$의 complex manifold이다. 또 $X$는 compact Hausdorff space $\mathbb{P}^2$의 닫힌집합이므로 compact이다. ([\[위상수학\] §옹골공간, ⁋보조정리 3](/ko/math/topology/compact_spaces#lem3){: data-lid="s4r5f" })

마지막으로 $X$가 connected임을 보인다. 우선 $F$는 irreducible이다. 만일 $F=GH$이고 $G,H$가 상수가 아니라면 이들은 모두 homogeneous이고, $\mathbb{P}^2$의 두 곡선 $G=0$과 $H=0$은 공통의 점 $p$를 갖는다. ([\[대수다양체\] §베주 정리, ⁋명제 1](/ko/math/algebraic_varieties/bezout_theorem#prop1){: data-lid="jnpfd" }) 이는 이들이 common component를 갖는 경우에도 마찬가지이다. 그럼 $p$에서

$$\frac{\partial F}{\partial \x_i}=\frac{\partial G}{\partial \x_i}H+G\frac{\partial H}{\partial \x_i}=0$$

이 모든 $i$에 대하여 성립하므로 $F$가 nonsingular라는 가정에 모순이다. 이제 필요하다면 variable의 순서를 바꾸어 $F$가 $\x_0$의 상수배가 아니라 하자. 그럼 $F$는 $\x_0$으로 나누어떨어지지 않으므로 $f_0$의 degree는 $d$이다. 만일 $f_0=gh$이고 $g,h$의 degree가 각각 $e,d-e$라면 $F=\x_0^e g(\x_1/\x_0,\x_2/\x_0)\cdot \x_0^{d-e}h(\x_1/\x_0,\x_2/\x_0)$는 $F$를 두 homogeneous polynomial의 곱으로 나타낸 것이므로 $e=0$이거나 $e=d$이다. 즉 $f_0$은 irreducible이고, [정리 7](#thm7){: data-lid="mmmbz" }에 의하여 $X_0$은 connected이다. 한편 $X\setminus X_0$은 $0$이 아닌 homogeneous polynomial $F(0,\x_1,\x_2)$의 $\mathbb{P}^1$에서의 zero들이므로 유한집합이고, $X$의 어떤 점도 isolated point가 아니므로 $X_0$은 $X$에서 dense이다. 따라서 [\[위상수학\] §연결공간, ⁋명제 2](/ko/math/topology/connected_spaces#prop2){: data-lid="musqa" }에 의하여 $X$는 connected이다.
:::

그러나 nonsingular affine plane curve에서 시작하여 이를 compact Riemann surface로 만들고 싶을 때, $\mathbb{P}^2$에서의 closure를 취하는 것이 항상 답이 되지는 않는다.

::: 예시 9
Degree가 $n\geq 1$이고 서로 다른 $n$개의 해를 갖는 polynomial $h(\x)=a_n\x^n+\cdots+a_0$에 대하여 $f=\y^2-h(\x)$를 생각하자. $f$의 두 편미분은 $-h'(\x)$와 $2\y$이므로, $f$가 nonsingular가 아니라면 $h(x)=h'(x)=0$을 만족하는 $x$가 존재해야 하는데 $h$는 multiple root를 갖지 않으므로 이는 불가능하다. 또, $h$는 어떤 polynomial의 제곱이 아니므로 $f$는 irreducible이다. 따라서 [정리 7](#thm7){: data-lid="bj51d" }에 의하여 $f$의 zero set은 Riemann surface이다.

$n\geq 3$이라 하자. $\mathbb{P}^2$에서 이 곡선의 closure는 다음의 homogeneous polynomial

$$F=\x_0^{n-2}\x_2^2-\left(a_n\x_1^n+a_{n-1}\x_0\x_1^{n-1}+\cdots+a_0\x_0^n\right)$$

으로 정의되고, $\x_0=0$을 대입하면 $\x_1=0$이 되므로 새로 추가되는 점은 $[0:0:1]$ 하나뿐이다. 이 점 근방에서 $\x_2=1$로 두면 $F$는

$$\x_0^{n-2}-\left(a_n\x_1^n+a_{n-1}\x_0\x_1^{n-1}+\cdots+a_0\x_0^n\right)$$

이 된다. $n=3$이라면 이는 원점에서 $\x_0$에 대한 편미분이 $1$이므로 $F$는 nonsingular이고, 따라서 $\y^2=h(\x)$의 closure는 nonsingular projective plane curve of degree $3$이다. 반면 $n\geq 4$라면 위의 식에는 상수항과 일차항이 모두 존재하지 않으므로, $F$의 세 편미분은 $[0:0:1]$에서 모두 $0$이고 $F$는 nonsingular가 아니다.
:::

## Hyperelliptic curve의 compactification

[예시 9](#ex9){: data-lid="1otph" }의 $n\geq 4$인 경우에는 $\mathbb{P}^2$를 잊고, 무한대 근방에 해당하는 Riemann surface를 따로 만들어 직접 붙이는 편이 낫다. 두 Riemann surface $X,Y$와 이들의 공집합이 아닌 열린집합 $U\subseteq X$, $V\subseteq Y$, 그리고 biholomorphism $\varphi:U\rightarrow V$가 주어졌다 하자. 그럼 분리합집합 $X\sqcup Y$에서 각각의 $p\in U$를 $\varphi(p)\in V$와 같은 것으로 본 quotient space $X\cup_\varphi Y$를 생각할 수 있다.

::: 명제 10
위의 상황에서 $Z=X\cup_\varphi Y$가 Hausdorff라면, $Z$ 위에는 두 inclusion $X\rightarrow Z$와 $Y\rightarrow Z$가 모두 열린집합으로의 biholomorphism이 되도록 하는 유일한 Riemann surface 구조가 존재한다.
:::
::: 증명
Quotient map을 $\pi:X\sqcup Y\rightarrow Z$라 하자. $X$의 열린집합 $W$에 대하여 $\pi^{-1}(\pi(W))=W\sqcup\varphi(W\cap U)$는 열린집합이므로 $\pi(W)$는 열린집합이고, $\pi\vert_X$는 단사이므로 $X$에서 열린집합 $\pi(X)$로의 homeomorphism이다. $Y$에 대해서도 마찬가지이다. 따라서 $X$와 $Y$의 chart들은 $Z$의 chart들을 정의하며, 이들이 $Z$를 덮는다. $X$의 chart $z$와 $Y$의 chart $w$ 사이의 transition map은 $w\circ\varphi\circ z^{-1}$이고 이는 holomorphic이며 그 inverse도 holomorphic이므로, 이들은 holomorphic atlas를 이룬다. $Z$는 second countable인 두 열린집합의 합집합이므로 second countable이고, 만나는 두 connected set $\pi(X)$, $\pi(Y)$의 합집합이므로 connected이다. ([\[위상수학\] §연결공간, ⁋명제 3](/ko/math/topology/connected_spaces#prop3){: data-lid="vm2jy" }) 유일성은 주어진 조건이 $X$와 $Y$의 모든 chart가 $Z$의 chart여야 한다는 것을 뜻하므로 자명하다.
:::

::: 예시 11
$X=Y=\mathbb{C}$이고 $U=V=\mathbb{C}\setminus\{0\}$이라 하자. $\varphi(z)=1/z$로 잡으면 $X\cup_\varphi Y$는 [\[복소기하학\] §복소다양체, ⁋예시 9](/ko/math/complex_geometry/complex_manifolds#ex9){: data-lid="kh3zk" }의 $\mathbb{P}^1$이다. 반면 $\varphi(z)=z$로 잡으면 $X$의 원점과 $Y$의 원점은 $X\cup_\varphi Y$의 서로 다른 두 점이지만, 이들의 임의의 두 근방은 충분히 작은 $z\neq 0$을 공유하므로 $X\cup_\varphi Y$는 Hausdorff가 아니다. 즉 [명제 10](#prop10){: data-lid="zms5i" }의 가정은 생략할 수 없다.
:::

이제 정수 $g\geq 0$과, degree가 $2g+1$이거나 $2g+2$이고 multiple root를 갖지 않는 polynomial $h(\x)$를 고정하자. [예시 9](#ex9){: data-lid="hnlxa" }에 의하여 $\y^2=h(\x)$는 Riemann surface

$$X_0=\{(x,y)\in\mathbb{C}^2\mid y^2=h(x)\}$$

를 정의한다. 무한대 근방에서의 coordinate는 $z=1/x$여야 할 것이므로, 다음의 polynomial

$$k(\z)=\z^{2g+2}h(1/\z)$$

를 생각하자. $z\neq 0$에서 $k$의 zero는 $h$의 $0$이 아닌 해의 역수들이고 이들은 모두 단순영점이다. 또, $h$의 degree가 $2g+2$라면 $k(0)$은 $h$의 최고차항의 계수이므로 $0$이 아니고, $h$의 degree가 $2g+1$이라면 $k$는 $0$에서 단순영점을 갖는다. 어떤 경우든 $k$는 multiple root를 갖지 않으며 상수가 아니다. $k$가 상수라면 $h$는 $\x^{2g+2}$의 상수배인데 이는 multiple root를 갖기 때문이다. 따라서 $\w^2=k(\z)$ 또한 Riemann surface

$$X_\infty=\{(z,w)\in\mathbb{C}^2\mid w^2=k(z)\}$$

를 정의한다. 이제 $X_0$의 열린집합 $\{x\neq 0\}$과 $X_\infty$의 열린집합 $\{z\neq 0\}$ 사이의 map

$$\varphi(x,y)=\left(\frac{1}{x},\frac{y}{x^{g+1}}\right)$$

을 생각하면, $(y/x^{g+1})^2=h(x)/x^{2g+2}=k(1/x)$이므로 이는 잘 정의되고, $(z,w)\mapsto (1/z,w/z^{g+1})$을 inverse로 갖는 biholomorphism이다.

::: 명제 12
위의 상황에서 $X=X_0\cup_\varphi X_\infty$는 compact Riemann surface이다. $X\setminus X_0$은 $h$의 degree가 $2g+1$일 때 한 점, $2g+2$일 때 두 점으로 이루어진다.
:::
::: 증명
$X_0$에서 $x$, $X_\infty$에서 $1/z$로 주어지는 함수를 생각하면, 이는 $\varphi$에 의해 서로 같은 것으로 본 점들에서 일치하므로 연속함수 $\pi:X\rightarrow\mathbb{P}^1$을 정의하고, 이 때 $\pi^{-1}(\mathbb{P}^1\setminus\{\infty\})=X_0$, $\pi^{-1}(\mathbb{P}^1\setminus\{0\})=X_\infty$이다. $X$의 서로 다른 두 점 $p,q$를 생각하자. 만일 $\pi(p)\neq\pi(q)$라면 $\mathbb{P}^1$이 Hausdorff이므로 $\pi(p)$와 $\pi(q)$를 분리하는 두 열린집합의 preimage가 $p$와 $q$를 분리한다. 만일 $\pi(p)=\pi(q)$라면 $p,q$는 모두 $X_0$에 속하거나 모두 $X_\infty$에 속하고, 이들은 Hausdorff인 $X$의 열린집합이므로 역시 $p$와 $q$는 분리된다. 따라서 $X$는 Hausdorff이고, [명제 10](#prop10){: data-lid="0wiab" }에 의하여 Riemann surface이다.

$X$는 다음의 두 집합

$$K_0=\{(x,y)\in X_0\mid \lvert x\rvert\leq 1\},\qquad K_\infty=\{(z,w)\in X_\infty\mid \lvert z\rvert\leq 1\}$$

의 합집합이다. $K_0$은 $\mathbb{C}^2$의 닫힌집합이고 그 위에서 $\lvert y\rvert^2=\lvert h(x)\rvert$가 bounded이므로 compact이며, $K_\infty$도 마찬가지이다. 따라서 $X$는 compact이다.

마지막으로 $X\setminus X_0$은 $X_\infty$에서 $z=0$인 점들이므로 $w^2=k(0)$의 해들에 대응된다. 위에서 본 것과 같이 $k(0)=0$인 것은 $h$의 degree가 $2g+1$인 것과 동치이므로 주장이 성립한다. 다음 그림은 $g=1$이고 $h$의 degree가 각각 $3$과 $4$일 때 $X_0$과 $X_\infty$의 실수점들을 그린 것으로, 같은 색의 곡선들이 $\varphi$에 의해 붙고 굵은 점들이 $X\setminus X_0$이다.

{% diagram Math/Riemann_Surfaces/Riemann_Surfaces-1.svg width="32.89em" alt="h의 degree가 3일 때와 4일 때 X_0과 X_∞의 실수점: 새로 추가되는 점은 각각 한 개와 두 개이다" %}
:::

이 $X$를 $\y^2=h(\x)$가 정의하는 compact Riemann surface라 부르기로 한다. $g\geq 2$인 경우 이는 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋예시 6](/ko/math/algebraic_varieties/riemann_roch_theorem#ex6){: data-lid="hby8v" } 이후에서 정의한 hyperelliptic curve의 예시로, 증명에서 정의한 $\pi:X\rightarrow\mathbb{P}^1$이 그 정의에서 요구하는 degree $2$ map에 해당한다. 또, 식 $y\mapsto -y$, $w\mapsto -w$는 $\varphi$와 호환되므로 biholomorphism $\sigma:X\rightarrow X$를 정의하며, $\sigma\circ\sigma=\id_X$이고 $\pi\circ\sigma=\pi$이다. 우리는 $\sigma$를 *hyperelliptic involution*이라 부른다. $\pi$에 의해 같은 점으로 가는 두 점은 항상 $\sigma$에 의해 서로 옮겨진다.

Polynomial $h$의 degree로부터 정해진 정수 $g$가 [정의 3](#def3){: data-lid="55utx" }의 genus와 같다는 것은 이 구성만으로는 보이지 않는다. 이를 계산하기 위해서는 $\pi$와 같은 map이 두 Riemann surface의 Euler characteristic을 어떻게 연결하는지를 알아야 한다.

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[Don]** S. Donaldson, *Riemann Surfaces*, Oxford Graduate Texts in Mathematics 22, Oxford University Press, 2011.
