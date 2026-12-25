---
title: "Riemann–Roch 정리"
description: "Algebraic curve에서 Laurent tail의 공간 H^1(D)를 이용하여 Riemann–Roch 정리를 증명한다. Residue pairing으로 Serre duality를 보이고, holomorphic 1-form의 공간의 차원이 homology로 정의한 genus와 같다는 것을 얻는다. 이를 이용하여 genus 0인 경우를 분류하고 주어진 residue를 갖는 meromorphic 1-form을 만든다."
excerpt: "Residue pairing과 Serre duality, holomorphic 1-form의 차원, Riemann–Roch 정리"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/riemann_roch_theorem
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 10

published: false

---

[§Algebraic curve와 Laurent tail, ⁋정리 10](/ko/math/riemann_surfaces/algebraic_curves#thm10){: data-lid="dgv3e" }에서 우리는 algebraic curve $X$ 위의 divisor $D$에 대하여 $H^1(D)$가 유한차원임을 보였다. 이 글에서는 $H^1(D)$의 dual space가 meromorphic 1-form들로 이루어진 공간과 같다는 것을 증명하고, 이로부터 $\ell(D)$를 계산하는 Riemann–Roch 정리를 얻는다.

## $H^1(D)$를 사용한 Riemann–Roch 공식

$X$를 algebraic curve라 하자. [§Algebraic curve와 Laurent tail, ⁋정리 10](/ko/math/riemann_surfaces/algebraic_curves#thm10){: data-lid="08eat" } 이후의 식 (2)에 의하면, divisor $A$ 전체에 대한 $\deg A-\ell(A)$의 최댓값을 $M$이라 할 때 임의의 $D$에 대하여

$$\dim H^1(D)=M-(\deg D-\ell(D))$$

이다. $M$은 $D$에 의존하지 않으므로, $D=0$일 때의 식 $\dim H^1(0)=M+1$을 빼면 $M$이 없어진다.

::: 정리 1
Algebraic curve $X$ 위의 임의의 divisor $D$에 대하여

$$\ell(D)-\dim H^1(D)=\deg D+1-\dim H^1(0)$$

이 성립한다.
:::

$\dim H^1(D)\geq 0$이므로 이는 $\ell(D)$의 하한

$$\ell(D)\geq\deg D+1-\dim H^1(0)\tag{1}$$

을 준다. 이 식을 실제 계산에 사용하려면 상수 $\dim H^1(0)$과, 등호와의 차이 $\dim H^1(D)$를 알아야 한다. 가령 [§Algebraic curve와 Laurent tail, ⁋예시 11](/ko/math/riemann_surfaces/algebraic_curves#ex11){: data-lid="7h6dd" }에서는 $\y^2=h(\x)$가 정의하는 genus $g$의 $X$에 대하여 $\dim H^1(0)=g$임을 계산하고, holomorphic 1-form들이 residue를 통하여 $H^1(0)$의 dual space를 이룬다는 것을 확인하였다. 다음 절에서는 이를 임의의 algebraic curve와 임의의 $D$로 일반화한다.

## Residue pairing과 Serre duality

$X$를 compact Riemann surface, $D$를 $X$ 위의 divisor라 하고, $\omega\in L^{(1)}(-D)$를 택하자. 즉 $\omega$는 모든 $p$에 대하여 $\ord_p(\omega)\geq D(p)$를 만족하는 meromorphic 1-form이다. $Z=(Z_p)_{p\in X}\in\mathcal{T}[D](X)$에 대하여

$$\langle\omega,Z\rangle=\sum_{p\in X}\operatorname{Res}_p(Z_p\omega)$$

라 하자. $Z_p$는 $\mathcal{M}_p(D)$의 원소를 더하는 것을 제외하고 결정되고, $u\in\mathcal{M}_p(D)$라면 $\ord_p(u\omega)\geq -D(p)+D(p)=0$이므로 $\operatorname{Res}_p(u\omega)=0$이다. 따라서 이 값은 잘 정의된다. 또 $f\in\mathcal{M}(X)$에 대하여 $\langle\omega,\alpha_D(f)\rangle$는 meromorphic 1-form $f\omega$의 residue의 합이므로 [§미분형식과 유수정리, ⁋정리 8](/ko/math/riemann_surfaces/differential_forms#thm8){: data-lid="4ef5e" }에 의하여 $0$이다. 즉 $\langle\omega,-\rangle$는 $H^1(D)=\coker(\alpha_D)$ 위의 linear functional을 정의하고, 우리는 선형사상

$$\operatorname{Res}:L^{(1)}(-D)\rightarrow H^1(D)^\ast;\qquad\omega\mapsto\langle\omega,-\rangle$$

을 얻는다. 이를 *residue pairing*이라 부르자.

::: 명제 2
Compact Riemann surface $X$ 위의 임의의 divisor $D$에 대하여 $\operatorname{Res}:L^{(1)}(-D)\rightarrow H^1(D)^\ast$는 단사이다.
:::
::: 증명
$0$이 아닌 $\omega\in L^{(1)}(-D)$와 임의의 점 $p$를 택하고 $k=\ord_p(\omega)\geq D(p)$라 하자. $p$를 중심으로 하는 local coordinate $z$에 대하여, $p$에서의 성분이 $z^{-k-1}$이고 다른 성분이 $0$인 $Z\in\mathcal{T}[D](X)$를 생각하면 $Z_p\omega$는 $p$에서 단순극을 갖는다. 단순극에서의 residue는 $0$이 아니므로 $\langle\omega,Z\rangle\neq 0$이다.
:::

이 map이 전사라는 것을 보이려면 $H^1(D)$ 위에 주어진 linear functional로부터 meromorphic 1-form을 만들어야 한다. 이를 위해 $H^1$의 원소에 유리형함수를 곱하는 연산을 사용한다. $C$를 effective divisor, $A$를 임의의 divisor라 하고 $f\in L(C)$라 하자. $u\in\mathcal{M}_p(A-C)$라면

$$\ord_p(fu)\geq -C(p)-(A(p)-C(p))=-A(p)$$

이므로 $fu\in\mathcal{M}_p(A)$이다. 따라서 각각의 성분에 $f$를 곱하는 것은 선형사상 $\mathcal{T}[A-C](X)\rightarrow\mathcal{T}[A](X)$를 정의한다. 이는 $\alpha_{A-C}(h)$를 $\alpha_A(fh)$로 보내므로 선형사상

$$\mu_f:H^1(A-C)\rightarrow H^1(A)$$

를 유도하고, $\mu_f$는 $f\in L(C)$에 대하여 선형이다. 또 $\omega\in L^{(1)}(-A)$라면 $f\omega\in L^{(1)}(-(A-C))$이고, 정의에 의하여

$$\langle\omega,\mu_f(Z)\rangle=\langle f\omega,Z\rangle\tag{2}$$

이다. 다음 보조정리는 $H^1(A)$ 위의 임의의 두 linear functional이 유리형함수를 곱하는 것을 통하여 연결된다는 것을 보여준다.

::: 보조정리 3
Algebraic curve $X$ 위의 divisor $A$와 linear functional $\phi_1,\phi_2:H^1(A)\rightarrow\mathbb{C}$가 주어졌다 하자. 그럼 effective divisor $C$와, 둘 중 적어도 하나가 $0$이 아닌 $f_1,f_2\in L(C)$가 존재하여 $H^1(A-C)$ 위에서 $\phi_1\circ\mu_{f_1}=\phi_2\circ\mu_{f_2}$이다.
:::
::: 증명
점 $p$를 고정하고 $C=np$라 하자. 우리는 충분히 큰 $n$에 대하여 선형사상

$$L(C)\oplus L(C)\rightarrow H^1(A-C)^\ast;\qquad(f_1,f_2)\mapsto\phi_1\circ\mu_{f_1}-\phi_2\circ\mu_{f_2}$$

가 단사가 아님을 차원을 비교하여 보인다. $b=\dim H^1(0)$이라 하자. 식 (1)에 의하여 정의역의 차원은 $2(n+1-b)$ 이상이다. 한편 $n>\deg A$라면 $\deg(A-C)<0$이므로 $\ell(A-C)=0$이고, [정리 1](#thm1){: data-lid="eylrb" }에 의하여 공역의 차원은

$$\dim H^1(A-C)=-\deg(A-C)-1+b=n-\deg A-1+b$$

이다. $n$이 충분히 크다면 $2(n+1-b)>n-\deg A-1+b$이다.
:::

::: 정리 4 (Serre duality)
Algebraic curve $X$ 위의 임의의 divisor $D$에 대하여 $\operatorname{Res}:L^{(1)}(-D)\rightarrow H^1(D)^\ast$는 isomorphism이다. 특히 canonical divisor $K$에 대하여 $\dim H^1(D)=\ell(K-D)$이다.
:::
::: 증명
[명제 2](#prop2){: data-lid="iuip6" }에 의하여 전사임을 보이면 충분하다. $\phi:H^1(D)\rightarrow\mathbb{C}$를 임의의 linear functional이라 하자. 상수가 아닌 $h\in\mathcal{M}(X)$를 택하면 $\omega=\dd{h}$는 $0$이 아닌 meromorphic 1-form이다. $A\leq D$이고 $A\leq\divisor(\omega)$인 divisor $A$를 택하자. 그럼 $\omega\in L^{(1)}(-A)$이므로 $\langle\omega,-\rangle$는 $H^1(A)$ 위의 linear functional이고, $\phi$와 전사 $H^1(A)\rightarrow H^1(D)$를 합성한 것 또한 $H^1(A)$ 위의 linear functional이다. 후자를 $\phi_A$라 하자. 두 linear functional $\phi_A$와 $\langle\omega,-\rangle$에 [보조정리 3](#lem3){: data-lid="zm97c" }을 적용하고 식 (2)를 사용하면, effective divisor $C$와 $f_1,f_2\in L(C)$가 존재하여 $H^1(A-C)$ 위에서

$$\phi_A\circ\mu_{f_1}=\langle f_2\omega,-\rangle\tag{3}$$

이다. $f_1=0$이라면 $f_2\neq 0$이고 $\langle f_2\omega,-\rangle=0$이 되어 [명제 2](#prop2){: data-lid="zaak5" }에 모순이므로, $f_1\neq 0$이다. 이제 $\eta=(f_2/f_1)\omega$라 하고, $\eta\in L^{(1)}(-D)$이고 $\phi=\langle\eta,-\rangle$임을 보이자.

유한 개의 점 $p$를 제외하면 $r_p=0$인 임의의 $r=(r_p)_{p\in X}\in\bigoplus_p\mathcal{M}_p$를 생각하자. $r$이 정의하는 $\mathcal{T}[D](X)$와 $\mathcal{T}[A](X)$의 원소를 각각 $[r]_D,[r]_A$로 적자. $f_1^{-1}r$ 또한 유한 개의 성분을 제외하면 $0$이므로, 식 (3)의 양변을 $f_1^{-1}r$이 정의하는 $\mathcal{T}[A-C](X)$의 원소에서 계산할 수 있다. 좌변은 $\phi_A([r]_A)=\phi([r]_D)$이므로

$$\phi([r]_D)=\sum_{p\in X}\operatorname{Res}_p\left(f_1^{-1}r_pf_2\omega\right)=\sum_{p\in X}\operatorname{Res}_p(r_p\eta)$$

이다. 따라서 $\eta\in L^{(1)}(-D)$임을 보이면 우변은 $\langle\eta,[r]_D\rangle$이고 증명이 끝난다. 만일 어떤 점 $p$에서 $k=\ord_p(\eta)<D(p)$라면, $p$에서의 성분이 $z^{-k-1}$이고 다른 성분이 $0$인 $r$을 택하자. $-k-1\geq -D(p)$이므로 $[r]_D=0$이고 좌변은 $0$이지만, $r_p\eta$는 $p$에서 단순극을 가지므로 우변은 $0$이 아니다. 이는 모순이다.

마지막 주장은 [§Linear system과 사영공간으로의 사상](/ko/math/riemann_surfaces/linear_systems){: data-lid="pgvug" }의 식 (1)에서 얻은 isomorphism $L(K-D)\cong L^{(1)}(-D)$로부터 나온다.
:::

$H^1(D)$의 정의를 다시 살펴보면, [정리 4](#thm4){: data-lid="xo23v" }는 주어진 $Z\in\mathcal{T}[D](X)$에 대하여 $\alpha_D(f)=Z$를 만족하는 유리형함수 $f$가 존재하는 것과, 모든 $\omega\in L^{(1)}(-D)$에 대하여

$$\sum_{p\in X}\operatorname{Res}_p(Z_p\omega)=0$$

인 것이 동치라는 뜻이다. 즉 유수정리로부터 얻어지는 필요조건들이 충분조건이기도 하다.

## Riemann–Roch 정리

[정리 4](#thm4){: data-lid="d93f0" }에서 $D=0$으로 두면 $\dim H^1(0)=\ell(K)=\dim\Omega^1(X)$이다. 이를 [정리 1](#thm1){: data-lid="fg2pt" }에 대입하면 임의의 $D$에 대하여

$$\ell(D)-\ell(K-D)=\deg D+1-\dim\Omega^1(X)\tag{4}$$

이다. 이제 $\dim\Omega^1(X)$를 계산하면 된다. [§미분형식과 유수정리, ⁋정리 12](/ko/math/riemann_surfaces/differential_forms#thm12){: data-lid="lmtv6" }에서는 주기를 이용하여 $\dim\Omega^1(X)\leq g$임을 보였는데, 식 (4)를 이용하면 등호를 얻는다.

::: 정리 5
Genus가 $g$인 algebraic curve $X$에 대하여 $\dim_\mathbb{C}\Omega^1(X)=g$이다.
:::
::: 증명
식 (4)에 $D=K$를 대입하면 $\ell(K)-\ell(0)=\deg K+1-\dim\Omega^1(X)$이고, $\ell(K)=\dim\Omega^1(X)$, $\ell(0)=1$이므로

$$2\dim\Omega^1(X)=\deg K+2$$

이다. $X$는 상수가 아닌 유리형함수를 가지므로 [§리만 곡면의 divisor, ⁋정리 11](/ko/math/riemann_surfaces/divisors#thm11){: data-lid="8j0rd" }에 의하여 $\deg K=2g-2$이다.
:::

여기서 $g=\frac{1}{2}\dim_\mathbb{Q}H_1(X;\mathbb{Q})$는 $X$의 위상에 의해 정의된 값이고 ([§리만 곡면, ⁋정의 3](/ko/math/riemann_surfaces/riemann_surfaces#def3){: data-lid="i3x4i" }), $\Omega^1(X)$는 $X$의 복소구조에 의해 정의된 공간이다. 둘을 연결하는 것은 $\deg K$로, 이는 Riemann–Hurwitz 공식을 통하여 $g$와 연결되고 식 (4)를 통하여 $\dim\Omega^1(X)$와 연결된다. [정리 5](#thm5){: data-lid="9ddxy" }를 식 (4)에 대입하면 다음을 얻는다.

::: 정리 6 (Riemann–Roch)
Genus가 $g$인 algebraic curve $X$ 위의 임의의 divisor $D$와 canonical divisor $K$에 대하여

$$\ell(D)-\ell(K-D)=\deg D+1-g$$

이 성립한다.
:::

[정리 1](#thm1){: data-lid="nsi5t" }부터 [정리 6](#thm6){: data-lid="5xcpd" }까지의 증명은 $X$가 algebraic curve라는 가정만을 사용하며, [§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="ltbqh" }을 사용하지 않는다. 따라서 $\mathbb{P}^1$, 복소토러스, $\y^2=h(\x)$가 정의하는 compact Riemann surface, nonsingular projective plane curve와 같이 projective space로의 embedding을 이미 알고 있는 경우 이 결과들은 완전히 증명된 것이다. [§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="a93cp" }을 받아들이면 위의 결과들은 모두 임의의 compact Riemann surface에 대하여 성립한다. 특히 이 경우 [§미분형식과 유수정리, ⁋정리 12](/ko/math/riemann_surfaces/differential_forms#thm12){: data-lid="j5o1h" }의 부등식은 항상 등식이다.

같은 식을 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="mjp1w" }에서는 sheaf cohomology의 Euler characteristic이 additive라는 것과 Serre duality로부터 얻었다. 위의 증명에서 이에 해당하는 것은 각각 [§Algebraic curve와 Laurent tail, ⁋명제 8](/ko/math/riemann_surfaces/algebraic_curves#prop8){: data-lid="xh8xa" }의 exact sequence와 [정리 4](#thm4){: data-lid="m3njo" }이고, 여기서는 $H^1(D)$와 그 dual space와의 pairing을 모두 residue로 직접 적을 수 있다.

## Degree가 큰 divisor

$\deg D>2g-2$라면 $\deg(K-D)<0$이므로 $\ell(K-D)=0$이고, $\ell(D)$는 $\deg D$만으로 결정된다.

::: 명제 7
Genus가 $g$인 algebraic curve $X$ 위의 divisor $D$에 대하여 다음이 성립한다.

1. $\deg D\geq 2g-1$이라면 $\ell(D)=\deg D+1-g$이다.
2. $\deg D=2g-2$일 때, $D\sim K$라면 $\ell(D)=g$이고 그렇지 않다면 $\ell(D)=g-1$이다.
3. $\deg D\geq 2g$라면 $\lvert D\rvert$는 basepoint-free이고, $\deg D\geq 2g+1$이라면 $D$는 very ample이다.
:::
::: 증명
1. [§Linear system과 사영공간으로의 사상, ⁋명제 2](/ko/math/riemann_surfaces/linear_systems#prop2){: data-lid="cq8rh" }의 셋째 결과에 의하여 $\ell(K-D)=0$이다.

2. $\deg(K-D)=0$이므로, 같은 결과에 의하여 $\ell(K-D)$는 $D\sim K$일 때 $1$, 그렇지 않을 때 $0$이다.

3. $\deg D\geq 2g$라면 $D$와 $D-p$ 모두에 첫째 결과를 적용할 수 있으므로 $\ell(D-p)=\ell(D)-1$이고, [§Linear system과 사영공간으로의 사상, ⁋명제 7](/ko/math/riemann_surfaces/linear_systems#prop7){: data-lid="hpdx9" }에 의하여 $\lvert D\rvert$는 basepoint-free이다. $\deg D\geq 2g+1$이라면 $D-p-q$에도 첫째 결과를 적용할 수 있으므로 $\ell(D-p-q)=\ell(D)-2$이고, [§Linear system과 사영공간으로의 사상, ⁋정리 12](/ko/math/riemann_surfaces/linear_systems#thm12){: data-lid="jfg5r" }에 의하여 $D$는 very ample이다.
:::

셋째 결과에서 $\deg D=2g+1$로 두면 $\ell(D)=g+2$이므로, genus가 $g$인 algebraic curve는 항상 $\mathbb{P}^{g+1}$에 embedding을 갖는다. 또 $2g+1$을 $2g$로 바꿀 수는 없다. [§Linear system과 사영공간으로의 사상, ⁋예시 13](/ko/math/riemann_surfaces/linear_systems#ex13){: data-lid="q2tml" }의 $2gp$는 degree가 $2g$이지만 very ample이 아니었다.

첫째 결과에서 $g=0$으로 두면 genus가 $0$인 경우를 완전히 분류할 수 있다.

::: 따름정리 8
Genus가 $0$인 algebraic curve는 $\mathbb{P}^1$과 biholomorphic하다.
:::
::: 증명
점 $p\in X$를 택하면 $\deg p=1\geq 2g-1$이므로 $\ell(p)=2$이다. 따라서 상수가 아닌 유리형함수 $f\in L(p)$가 존재하고, 이는 $p$에서 단순극을 갖고 다른 극을 갖지 않는다. 이제 [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="rd3mq" }의 셋째 결과를 적용하면 된다.
:::

[§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="omr64" }을 받아들이면, $H_1(X;\mathbb{Q})=0$인 compact Riemann surface $X$는 모두 $\mathbb{P}^1$과 biholomorphic하다. 즉 구면 위의 복소구조는 biholomorphism을 제외하고 유일하다. 이 주장은 앞의 정리들과 달리 [§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="9xiuz" }에 본질적으로 의존한다. $X$ 위에 상수가 아닌 유리형함수가 존재한다는 것 자체가 결론의 일부이기 때문이다. Genus가 $1$ 이상일 때에는 이러한 유일성이 성립하지 않으며, 이미 복소토러스들 중에 서로 biholomorphic하지 않은 것들이 존재한다. ([§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 16](/ko/math/riemann_surfaces/holomorphic_maps#prop16){: data-lid="8nazh" })

::: 예시 9
[§리만 곡면의 divisor, ⁋예시 16](/ko/math/riemann_surfaces/divisors#ex16){: data-lid="d8pue" }의 genus $3$인 Fermat curve $X=\{x_0^4+x_1^4+x_2^4=0\}$과 $\zeta^4=-1$인 $\zeta$, 점 $p=[1:\zeta:0]$을 생각하고, $x=x_1/x_0$, $y=x_2/x_0$이라 하자. $4p$는 canonical divisor이므로 모든 $k$에 대하여 $K-kp\sim(4-k)p$이고, 따라서

$$\ell(kp)=k-2+\ell((4-k)p)$$

이다. $X\not\cong\mathbb{P}^1$이므로 $\ell(p)=1$이고, 이로부터 $\ell(3p)=2$, $\ell(4p)=3$이며 $k\geq 5$일 때 $\ell(kp)=k-2$이다. $k=2$인 경우 위의 식은 아무 정보도 주지 않으므로 $\ell(K-2p)$를 직접 계산해야 한다. $\Omega^1(X)$의 basis를

$$\frac{\dd{x}}{y^3},\qquad\frac{y\dd{x}}{y^3},\qquad\frac{(x-\zeta)\dd{x}}{y^3}$$

으로 잡으면, $\dd{x}/y^3$의 zero는 직선 $x_0=0$ 위에만 있고 직선 $x_2=0$은 $p$를 포함하는 서로 다른 네 점에서 $X$와 만나므로 이들의 $p$에서의 order는 차례로 $0,1,4$이다. 따라서 $p$에서의 order가 $2$ 이상인 holomorphic 1-form은 셋째 원소의 상수배뿐이고 $\ell(2p)=\ell(K-2p)=1$이다. 정리하면 $k=0,1,2,\ldots$에 대하여 $\ell(kp)$는

$$1,\quad 1,\quad 1,\quad 2,\quad 3,\quad 3,\quad 4,\quad 5,\quad\ldots$$

이다. 즉 $p$에서만 극을 갖는 유리형함수의 극의 order로 가능하지 않은 양의 정수는 $1,2,5$이다. $3$과 $4$를 실현하는 함수는 각각 $y/(x-\zeta)$와 $1/(x-\zeta)$이다. 실제로 $\divisor(x-\zeta)=4p-\divisor(\x_0)$이고 $\divisor(y)=\divisor(\x_2)-\divisor(\x_0)$이므로

$$\divisor\left(\frac{y}{x-\zeta}\right)=\divisor(\x_2)-4p,\qquad\divisor\left(\frac{1}{x-\zeta}\right)=\divisor(\x_0)-4p$$

이고, $\divisor(\x_2)$에서 $p$의 계수는 $1$이다.

$1,2,5$가 불가능하다는 것은 [정리 4](#thm4){: data-lid="04f69" }에서도 볼 수 있다. $p$에서의 order가 $0,1,4$인 holomorphic 1-form과 $p$에서의 tail $z^{-1},z^{-2},z^{-5}$의 residue pairing을 나타내는 행렬은 대각성분이 $0$이 아닌 삼각행렬이므로, 이들 tail은 $3$차원 공간 $H^1(0)$의 basis를 이룬다.

한편 $\deg D=4$이지만 $D\not\sim K$라면 [명제 7](#prop7){: data-lid="0wlla" }에 의하여 $\ell(D)=2$이다. 즉 이 경우 $\ell(D)$는 $\deg D$만으로 결정되지 않는다.
:::

## 주어진 residue를 갖는 1-form

Compact Riemann surface 위의 meromorphic 1-form의 residue들의 합은 $0$이다. Riemann–Roch 정리를 이용하면 이것이 residue들에 대한 유일한 제약이라는 것을 보일 수 있다.

::: 명제 10
Algebraic curve $X$의 서로 다른 점 $p_1,\ldots,p_n$과 $\sum_{i=1}^nr_i=0$을 만족하는 $r_1,\ldots,r_n\in\mathbb{C}$에 대하여, 다음을 만족하는 $\omega\in\mathcal{M}^1(X)$가 존재한다. $\omega$는 $X\setminus\{p_1,\ldots,p_n\}$에서 holomorphic이고, 각각의 $p_i$에서 $\ord_{p_i}(\omega)\geq -1$, $\operatorname{Res}_{p_i}(\omega)=r_i$이다. 이러한 $\omega$는 $\Omega^1(X)$의 원소를 더하는 것을 제외하고 유일하다.
:::
::: 증명
$n\geq 1$이라 하고 $P=p_1+\cdots+p_n$이라 하자. 구하는 것은 $L^{(1)}(P)$의 원소 중 residue가 주어진 값인 것이다. $\deg(K+P)=2g-2+n\geq 2g-1$이므로 [명제 7](#prop7){: data-lid="ah5g3" }에 의하여

$$\dim L^{(1)}(P)=\ell(K+P)=(2g-2+n)+1-g=g+n-1$$

이다. 선형사상 $\rho:L^{(1)}(P)\rightarrow\mathbb{C}^n$을 $\rho(\omega)=(\operatorname{Res}_{p_i}(\omega))_{i=1}^n$으로 정의하자. $\omega\in L^{(1)}(P)$는 $p_i$에서 많아야 단순극을 가지므로 $\rho(\omega)=0$인 것은 $\omega\in\Omega^1(X)$인 것과 동치이고, 유일성은 이로부터 나온다. 또 [정리 5](#thm5){: data-lid="2mf11" }에 의하여 $\ker\rho$의 차원은 $g$이므로 $\im\rho$의 차원은 $n-1$이다. 한편 [§미분형식과 유수정리, ⁋정리 8](/ko/math/riemann_surfaces/differential_forms#thm8){: data-lid="au7r2" }에 의하여 $\im\rho$는 $n-1$차원 부분공간 $\{\sum_ir_i=0\}$에 포함되므로 둘은 같다.
:::

가령 서로 다른 두 점 $p,q$에 대하여 $p$와 $q$에서 residue가 각각 $1$과 $-1$인 단순극을 갖고 다른 극을 갖지 않는 meromorphic 1-form이 존재한다. $\divisor(f)=p-q$인 유리형함수 $f$가 존재한다면 $\dd{f}/f$가 이러한 1-form이겠지만, $X\not\cong\mathbb{P}^1$이라면 [§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="10i3s" }에 의하여 이러한 $f$는 존재하지 않는다. 즉 유리형함수로는 실현되지 않는 zero와 극도 1-form의 residue로는 항상 실현된다.

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[Ser]** J.-P. Serre, *Algebraic Groups and Class Fields*, Graduate Texts in Mathematics 117, Springer, 1988.
