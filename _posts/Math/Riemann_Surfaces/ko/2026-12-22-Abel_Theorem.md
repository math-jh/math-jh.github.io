---
title: "Abel 정리와 Jacobian"
description: "Holomorphic 1-form의 주기들이 lattice를 이룬다는 것을 보이고 이로부터 Jacobian과 Abel–Jacobi map을 정의한다. Degree 0인 divisor가 principal일 조건을 주는 Abel 정리와 Jacobi inversion을 증명하고, genus 1인 algebraic curve가 복소토러스임을 보인다."
excerpt: "주기들의 lattice와 Jacobian, Abel 정리의 증명, Jacobi inversion, genus 1인 경우의 분류"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/abel_theorem
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 12

published: false

---

[§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="wmcvx" }에 의하면 복소토러스 $X=\mathbb{C}/\Lambda$ 위의 degree $0$인 divisor $D$가 principal인 것은 $D$의 점들을 $X$의 덧셈으로 더한 값이 $0$인 것과 동치이고, 따라서 $\Cl^0(X)\cong X$이다. Genus가 더 큰 경우에는 $X$ 위에 덧셈이 존재하지 않는다. 그러나 복소토러스의 덧셈을 1-form $\dd{z}$의 적분으로 보면, 같은 조건을 임의의 $X$ 위의 holomorphic 1-form들의 적분으로 적을 수 있다. 이 글의 목표는 이를 정확히 서술하고 증명하는 것이다.

이 글 전체에서 $X$는 genus가 $g\geq 1$인 algebraic curve이다. 우리는 $\dim\Omega^1(X)=g$라는 것을 비롯하여 [§Riemann–Roch 정리](/ko/math/riemann_surfaces/riemann_roch_theorem){: data-lid="rnvot" }의 결과들을 사용한다. [§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="fbsti" }을 받아들이면 이 글의 모든 결과는 genus가 $1$ 이상인 임의의 compact Riemann surface에 대하여 성립한다.

## 주기들의 lattice

$c\in H_1(X;\mathbb{Z})$에 대하여, $\omega$를 주기 $\int_c\omega$로 보내는 것은 $\Omega^1(X)$ 위의 linear functional이다. 이를 $\int_c\in\Omega^1(X)^\ast$로 적으면 group homomorphism

$$H_1(X;\mathbb{Z})\rightarrow\Omega^1(X)^\ast;\qquad c\mapsto\int_c$$

을 얻는다. 그 image를 $\Lambda$라 하자.

::: 명제 1
$\Lambda$는 복소차원이 $g$인 벡터공간 $\Omega^1(X)^\ast$의 lattice이다. 또, 임의의 homomorphism $\chi:H_1(X;\mathbb{Z})\rightarrow\mathbb{R}$에 대하여 $\operatorname{Re}\int_c\omega=\chi(c)$를 만족하는 $\omega\in\Omega^1(X)$가 유일하게 존재한다.
:::
::: 증명
[§Riemann–Roch 정리, ⁋정리 5](/ko/math/riemann_surfaces/riemann_roch_theorem#thm5){: data-lid="37uc7" }에 의하여 $\dim_\mathbb{R}\Omega^1(X)=2g$이고, 이는 $\mathbb{R}$-벡터공간 $\Hom_\mathbb{Z}(H_1(X;\mathbb{Z}),\mathbb{R})$의 차원과 같다. [§미분형식과 유수정리, ⁋명제 11](/ko/math/riemann_surfaces/differential_forms#prop11){: data-lid="ckd4d" }에 의하면 $\omega\mapsto(c\mapsto\operatorname{Re}\int_c\omega)$는 두 공간 사이의 단사인 $\mathbb{R}$-선형사상이므로 isomorphism이다. 이것이 둘째 주장이다.

첫째 주장을 위해, 위의 homomorphism을 확장한 $\mathbb{R}$-선형사상 $P:H_1(X;\mathbb{Z})\otimes_\mathbb{Z}\mathbb{R}\rightarrow\Omega^1(X)^\ast$를 생각하자. 양변의 $\mathbb{R}$ 위에서의 차원은 $2g$이다. $P$가 전사가 아니라면 $P$의 image에서 $0$이고 $0$이 아닌 $\mathbb{R}$-선형사상 $\lambda:\Omega^1(X)^\ast\rightarrow\mathbb{R}$이 존재한다. $\lambda$는 $\mathbb{C}$-선형사상 $v\mapsto\lambda(v)-i\lambda(iv)$의 실수부이고, $\Omega^1(X)^\ast$ 위의 $\mathbb{C}$-선형사상은 적당한 $\omega\in\Omega^1(X)$에서의 값을 취하는 것이다. 즉 모든 $c$에 대하여 $\operatorname{Re}\int_c\omega=0$인 $\omega\neq 0$이 존재하고, 이는 [§미분형식과 유수정리, ⁋명제 11](/ko/math/riemann_surfaces/differential_forms#prop11){: data-lid="zsg9g" }에 모순이다. 따라서 $P$는 isomorphism이다. [§리만 곡면, ⁋정리 1](/ko/math/riemann_surfaces/riemann_surfaces#thm1){: data-lid="ii9id" }에 의하여 $H_1(X;\mathbb{Z})$는 finitely generated이므로, $H_1(X;\mathbb{Z})\otimes_\mathbb{Z}\mathbb{R}$에서 그 image는 $\mathbb{R}$-basis가 생성하는 subgroup이고 $\Lambda$는 이를 $P$로 옮긴 것이다.
:::

::: 정의 2
복소토러스 $\Jac(X)=\Omega^1(X)^\ast/\Lambda$를 $X$의 *Jacobian*이라 부른다.
:::

$\Omega^1(X)$의 basis $\omega_1,\ldots,\omega_g$를 고정하면 $\Omega^1(X)^\ast\cong\mathbb{C}^g$이고, $\Jac(X)$는 $\mathbb{C}^g$를 벡터 $\left(\int_c\omega_1,\ldots,\int_c\omega_g\right)$들의 lattice로 나눈 복소차원 $g$의 복소토러스이다. ([\[복소기하학\] §복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="jhedz" })

두 점 $p,q\in X$에 대하여, $q$에서 $p$까지의 path $\gamma$를 택하면 $\omega\mapsto\int_\gamma\omega$는 $\Omega^1(X)^\ast$의 원소이다. 다른 path를 택하면 이 값은 loop에서의 적분만큼 바뀌므로, $\Jac(X)$에서의 class는 $p,q$만으로 결정된다. 이를 $\int_q^p$로 적자. 이제 점 $p_0\in X$를 고정하여

$$A:X\rightarrow\Jac(X);\qquad p\mapsto\int_{p_0}^p$$

를 정의하고, 이를 *Abel–Jacobi map*이라 부른다. $A$를 $\Div(X)$로 선형으로 확장한 것 또한 $A$로 적으면, $D=\sum_i(p_i-q_i)\in\Div^0(X)$에 대하여

$$A(D)=\sum_i\int_{q_i}^{p_i}\tag{1}$$

이므로 $\Div^0(X)$에서 $A$는 $p_0$의 선택에 의존하지 않는다. 가령 $X=\mathbb{C}/\Lambda'$이고 $p_0=0$이라면, $\Omega^1(X)$의 basis로 $\dd{z}$를 택하였을 때 $\Jac(X)=\mathbb{C}/\Lambda'$이고 $A$는 항등함수이므로 식 (1)은 $X$의 덧셈으로 계산한 $\sum_i(p_i-q_i)$이다.

$p$의 근방의 local coordinate $z$에 대하여 $\omega_i=f_i(z)\dd{z}$라 하면 $A$는 국소적으로 $f_i$들의 원시함수로 주어진다. 따라서 $A$는 holomorphic이고 그 derivative는

$$(f_1(z),\ldots,f_g(z))\tag{2}$$

이다. $g\geq 2$라면 이 벡터가 정의하는 $\mathbb{P}^{g-1}$의 점은 $\varphi_K(p)$이다. ([§Canonical map, ⁋정리 2](/ko/math/riemann_surfaces/canonical_maps#thm2){: data-lid="l18gz" }) 즉 canonical map은 Abel–Jacobi map의 derivative의 방향을 기록한 것이다.

## Abel 정리

Principal divisor가 $A$의 kernel에 속한다는 것은 $\mathbb{P}^1$ 위에 $0$이 아닌 holomorphic 1-form이 존재하지 않는다는 것에서 나온다.

::: 명제 3
$0$이 아닌 임의의 $f\in\mathcal{M}(X)$에 대하여 $A(\divisor(f))=0$이다.
:::
::: 증명
$f$가 상수라면 자명하므로, $f$가 상수가 아니라 하고 이에 대응하는 map을 $F:X\rightarrow\mathbb{P}^1$이라 하자. $t\in\mathbb{P}^1$에 대하여

$$u(t)=A(F^\ast t-F^\ast(\infty))\in\Jac(X)$$

라 하자. $F$의 branch point가 아닌 점의 근방에서는 $F$의 local inverse $s_1,\ldots,s_d$에 대하여 $u(t)=\sum_iA(s_i(t))-A(F^\ast(\infty))$이므로 $u$는 holomorphic이다. 또 [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 7](/ko/math/riemann_surfaces/holomorphic_maps#thm7){: data-lid="b49q2" }의 증명에 의하여, $t$가 branch point $b$로 다가갈 때 $F^\ast t$의 점들은 중복도를 고려하여 $F^\ast b$의 점들로 다가가므로 $u$는 $\mathbb{P}^1$ 전체에서 연속이다. $\Jac(X)$의 chart를 사용하여 $b$의 근방에서 $u$를 $\mathbb{C}^g$로의 함수로 나타내고 [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="xgbzw" }를 적용하면, $u$는 $\mathbb{P}^1$ 전체에서 holomorphic이다.

$\mathbb{C}^g$의 coordinate $z_1,\ldots,z_g$에 대하여 $\dd{z_i}$는 translation에 대하여 invariant이므로 $\Jac(X)$ 위의 holomorphic 1-form을 정의한다. $u^\ast\dd{z_i}$는 $\mathbb{P}^1$ 위의 holomorphic 1-form이고 $\Omega^1(\mathbb{P}^1)=0$이므로 ([§미분형식과 유수정리, ⁋명제 3](/ko/math/riemann_surfaces/differential_forms#prop3){: data-lid="2sfcu" } 이후) 모든 $i$에 대하여 $u^\ast\dd{z_i}=0$이다. 따라서 $u$는 국소적으로 상수이고, $\mathbb{P}^1$이 connected이므로 상수이다. $u(\infty)=0$이므로 $A(\divisor(f))=A(F^\ast(0)-F^\ast(\infty))=u(0)=0$이다.
:::

Abel 정리는 이 명제의 역도 성립한다는 것이다. 이를 증명하려면 $A(D)=0$이라는 조건으로부터 $\divisor(f)=D$를 만족하는 유리형함수를 만들어야 한다. 우리는 우선 holomorphic이라는 조건을 버리고 원하는 zero와 극을 갖는 smooth function을 만든 다음, 이를 유리형함수로 바꾸는 데에 필요한 조건이 바로 $A(D)=0$임을 보인다.

$X$ 위의 smooth인 complex-valued 1-form은 local coordinate $z$에 대하여 $a\dd{z}+b\dd{\bar{z}}$의 꼴이고, 두 항은 각각 local coordinate의 선택에 의존하지 않는다. 특히 두 1-form이 모두 $a\dd{z}$ 꼴이라면 이들의 wedge product는 $0$이다.

::: 보조정리 4
$X$의 점들 $p_1,\ldots,p_n,q_1,\ldots,q_n$과 $q_i$에서 $p_i$까지의 path $\gamma_i$가 주어졌다 하고, $D=\sum_i(p_i-q_i)$라 하자. 그럼 유한집합 $\{s\in X\mid D(s)\neq 0\}$의 여집합에서 정의되고 zero를 갖지 않는 smooth function $f$가 존재하여 다음이 성립한다.

1. 임의의 $s\in X$와 $s$를 중심으로 하는 local coordinate $z$에 대하여, $s$의 근방에서 $f=z^{D(s)}\psi$이고 $\psi$는 zero를 갖지 않는 smooth function이다.
2. 임의의 $\omega\in\Omega^1(X)$에 대하여 $\frac{\dd{f}}{f}\wedge\omega$는 $X$ 전체에서 smooth인 $2$-form으로 확장되고

    $$\int_X\frac{\dd{f}}{f}\wedge\omega=2\pi i\sum_{i=1}^n\int_{\gamma_i}\omega$$

    이다.
:::
::: 증명
첫째 성질이 성립한다면 $s$의 근방에서

$$\frac{\dd{f}}{f}=D(s)\frac{\dd{z}}{z}+\frac{\dd{\psi}}{\psi}$$

이고 $\dd{z}\wedge\omega=0$이므로, $\frac{\dd{f}}{f}\wedge\omega=\frac{\dd{\psi}}{\psi}\wedge\omega$는 $s$에서 smooth이다. $\gamma_i$들을 충분히 잘게 나누면, 각각의 조각은 $\{\lvert z\rvert<1\}$과 biholomorphic한 coordinate neighborhood $U$ 안에서 점 $a$로부터 점 $b$까지의 path이고 그 image가 적당한 $r<1$에 대하여 $\{\lvert z\rvert<r\}$에 포함된다고 할 수 있다. 각각의 조각에 대하여 $D$를 $b-a$로 바꾼 주장을 만족하는 함수를 찾으면, 이들을 모두 곱한 것이 원하는 $f$이다. 실제로 이웃한 두 조각이 공유하는 점에서 $z$의 지수는 상쇄되고, $\frac{\dd{f}}{f}$는 각각의 함수에 대한 것의 합이기 때문이다.

이제 하나의 조각을 생각하고, $a$와 $b$를 $z$의 값으로도 적자. $a=b$라면 $f=1$로 두면 된다. $a\neq b$라 하자. Meromorphic 1-form

$$\left(\frac{1}{z-b}-\frac{1}{z-a}\right)\dd{z}$$

의 $\{\lvert z\rvert<r\}$에서의 residue의 합은 $0$이므로, $\{r<\lvert z\rvert<1\}$ 안의 임의의 loop에서의 적분은 $0$이다. 따라서 이 영역에서 $\frac{z-b}{z-a}$의 logarithm $\lambda(z)$가 holomorphic function으로 정의된다. $r<r'<r''<1$을 택하고, $\lvert z\rvert\leq r'$에서 $1$이고 $\lvert z\rvert\geq r''$에서 $0$인 smooth function $\rho$를 택하여

$$f=\begin{cases}\frac{z-b}{z-a}&\lvert z\rvert\leq r'\\ e^{\rho\lambda}&r<\lvert z\rvert<1\\ 1&X\setminus U\end{cases}$$

이라 하자. 이들은 겹치는 부분에서 일치하고, $f$는 첫째 성질을 만족한다.

$\{\lvert z\rvert\leq r'\}$에서 $f$는 유리형함수이므로 $\frac{\dd{f}}{f}\wedge\omega=0$이고, $\{\lvert z\rvert\geq r''\}$에서 $\dd{f}=0$이다. $U$에서 $\omega$의 원시함수 $h$를 택하자. $\frac{\dd{f}}{f}$는 $a,b$ 바깥에서 closed form이므로

$$\dd{\left(h\frac{\dd{f}}{f}\right)}=\omega\wedge\frac{\dd{f}}{f}=-\frac{\dd{f}}{f}\wedge\omega$$

이다. $r''<R<1$인 $R$에 대하여 $\{\lvert z\rvert\leq R\}$에서 $a$와 $b$를 중심으로 하는 작은 open disk들을 제외한 것에 [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="6ih12" }을 적용하자. $\lvert z\rvert=R$에서의 적분은 $0$이고, $a,b$ 근방의 원들은 시계방향으로 돌게 되므로

$$-\int_X\frac{\dd{f}}{f}\wedge\omega=-2\pi i\left(\operatorname{Res}_b\left(h\frac{\dd{f}}{f}\right)+\operatorname{Res}_a\left(h\frac{\dd{f}}{f}\right)\right)=-2\pi i(h(b)-h(a))$$

이다. $h(b)-h(a)$는 $a$에서 $b$까지의 이 조각에서의 $\omega$의 적분이므로 원하는 식을 얻는다.
:::

이 $f$에 smooth function $u$에 대한 $e^{-u}$를 곱하면 $\frac{\dd{f}}{f}$는 $\frac{\dd{f}}{f}-\dd{u}$로 바뀐다. $u$를 적당히 택하여 이것이 meromorphic 1-form이 되면 $fe^{-u}$는 유리형함수이다. 다음 보조정리는 이를 방해하는 것이 holomorphic 1-form의 complex conjugate $\overline{\omega_2}$뿐임을 보여주며, [정리 6](#thm6){: data-lid="p9eoj" }의 증명에서 $A(D)=0$이라는 가정은 이 항이 $0$임을 보이는 데에 사용된다.

::: 보조정리 5
$X$ 위의 smooth인 complex-valued 1-form $\theta$가 $\dd{\theta}=0$을 만족한다면, $\omega_1,\omega_2\in\Omega^1(X)$와 smooth function $u:X\rightarrow\mathbb{C}$가 존재하여 $\theta=\omega_1+\overline{\omega_2}+\dd{u}$이다.
:::
::: 증명
우선 $\theta$가 real-valued라 하자. Coordinate disk에서 $\theta=P\dd{x}+Q\dd{y}$라 하면 $\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$이므로 $\int_0^1(xP(tx,ty)+yQ(tx,ty))\dd{t}$는 $\theta$의 원시함수이다. [§미분형식과 유수정리, ⁋명제 5](/ko/math/riemann_surfaces/differential_forms#prop5){: data-lid="ix3d9" }의 증명은 disk에서 원시함수가 존재한다는 것만을 사용하므로, $\theta$의 적분 또한 path homotopy에 대하여 invariant이고 homomorphism $c\mapsto\int_c\theta$를 정의한다. [명제 1](#prop1){: data-lid="a2lo1" }에 의하여 모든 $c\in H_1(X;\mathbb{Z})$에 대하여 $\operatorname{Re}\int_c\omega=\int_c\theta$인 $\omega\in\Omega^1(X)$가 존재한다. 그럼 $\theta-\operatorname{Re}\omega$의 loop에서의 적분은 모두 $0$이므로, $u(p)=\int_{p_0}^p(\theta-\operatorname{Re}\omega)$는 잘 정의된 smooth function이고 $\theta=\operatorname{Re}\omega+\dd{u}=\frac{1}{2}\omega+\frac{1}{2}\overline{\omega}+\dd{u}$이다.

일반적인 $\theta$의 실수부와 허수부는 각각 $\frac{1}{2}(\omega+\overline{\omega})+\dd{u}$와 $\frac{1}{2}(\omega'+\overline{\omega'})+\dd{u'}$의 꼴이다. 따라서 $\omega_1=\frac{1}{2}(\omega+i\omega')$, $\omega_2=\frac{1}{2}(\omega-i\omega')$으로 두고 $u$ 대신 $u+iu'$을 택하면 된다.
:::

::: 정리 6 (Abel)
$X$ 위의 degree $0$인 divisor $D$에 대하여, $D$가 principal divisor인 것과 $\Jac(X)$에서 $A(D)=0$인 것이 동치이다.
:::
::: 증명
한 방향은 [명제 3](#prop3){: data-lid="ziay3" }이다. $A(D)=0$이라 하자. $D=0$이라면 자명하므로 $D\neq 0$이라 하고, $D=\sum_{i=1}^n(p_i-q_i)$로 적은 뒤 $q_i$에서 $p_i$까지의 path $\gamma_i$를 택하자. $A(D)=0$이라는 것은 적당한 $c\in H_1(X;\mathbb{Z})$가 존재하여 모든 $\omega\in\Omega^1(X)$에 대하여 $\sum_i\int_{\gamma_i}\omega=\int_c\omega$가 성립한다는 것이다. [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 2](/ko/math/algebraic_topology/fibrations#thm2){: data-lid="up449" }에 의하여 $-c$는 $p_1$에서 시작하는 loop로 나타나므로, $\gamma_1$의 뒤에 이 loop를 이어 붙여

$$\sum_{i=1}^n\int_{\gamma_i}\omega=0\qquad(\omega\in\Omega^1(X))\tag{3}$$

이라 가정할 수 있다. 이제 $f$를 [보조정리 4](#lem4){: data-lid="4gnyo" }의 함수라 하자. 한편 $\sum_sD(s)=0$이므로 [§Riemann–Roch 정리, ⁋명제 10](/ko/math/riemann_surfaces/riemann_roch_theorem#prop10){: data-lid="z3ucs" }에 의하여, $D(s)\neq 0$인 점 $s$들에서만 극을 갖고 이들이 residue가 $D(s)$인 단순극인 meromorphic 1-form $\eta$가 존재한다.

$s$를 중심으로 하는 local coordinate $z$에 대하여 $\frac{\dd{f}}{f}$와 $\eta$는 모두 $D(s)\frac{\dd{z}}{z}$에 $s$에서 smooth인 1-form을 더한 것이므로, $\frac{\dd{f}}{f}-\eta$는 $X$ 전체에서 smooth이고 closed이다. [보조정리 5](#lem5){: data-lid="quawb" }에 의하여 이를 $\omega_1+\overline{\omega_2}+\dd{u}$로 적고 $\eta$를 $\eta+\omega_1$로 바꾸면

$$\frac{\dd{f}}{f}=\eta+\overline{\omega_2}+\dd{u}\tag{4}$$

이다. $\omega_2=0$임을 보이자. 식 (4)의 양변에 $\omega_2$를 wedge product하고 $X$에서 적분하면, 좌변은 [보조정리 4](#lem4){: data-lid="uikwu" }와 식 (3)에 의하여 $0$이다. 우변에서 $\eta\wedge\omega_2=0$이고, $\dd{\omega_2}=0$이므로 $\int_X\dd{u}\wedge\omega_2=\int_X\dd{(u\omega_2)}=0$이다. 따라서 $\int_X\overline{\omega_2}\wedge\omega_2=0$이다. 그런데 local coordinate $z=x+iy$에 대하여 $\omega_2=h\dd{z}$라 하면

$$\overline{\omega_2}\wedge\omega_2=\lvert h\rvert^2\dd{\bar{z}}\wedge\dd{z}=2i\lvert h\rvert^2\dd{x}\wedge\dd{y}$$

이므로 $\omega_2=0$이다.

이제 $\widetilde{f}=fe^{-u}$라 하면 식 (4)에 의하여 $\dd{\widetilde{f}}=\widetilde{f}\eta$이다. $\eta$는 local coordinate에 대하여 $a\dd{z}$ 꼴이므로 $\widetilde{f}$는 $D(s)\neq 0$인 점들 바깥에서 holomorphic이다. 또 $D(s)\neq 0$인 점 $s$의 근방에서 $z^{-D(s)}\widetilde{f}$는 zero를 갖지 않는 smooth function $\psi e^{-u}$이고 $s$ 바깥에서 holomorphic이므로 $s$에서도 holomorphic이다. 즉 $\widetilde{f}$는 $X$ 위의 유리형함수이고 $\divisor(\widetilde{f})=D$이다.
:::

[정리 6](#thm6){: data-lid="al8fy" }은 $A$가 단사인 homomorphism $\Cl^0(X)\rightarrow\Jac(X)$를 유도한다는 것이다. 서로 다른 두 점 $p,q$에 대하여 $p-q$는 principal divisor가 아니므로 ([§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="bpumk" }), 특히 다음을 얻는다.

::: 따름정리 7
Abel–Jacobi map $A:X\rightarrow\Jac(X)$는 단사이고, 그 derivative는 모든 점에서 $0$이 아니다.
:::
::: 증명
$A(p)=A(q)$라면 $A(p-q)=0$이므로 $p\sim q$이고, $p=q$이다. 식 (2)에 의하여 derivative가 $p$에서 $0$인 것은 모든 holomorphic 1-form이 $p$에서 zero를 갖는 것과 같다. $g\geq 2$라면 [§Canonical map, ⁋정리 2](/ko/math/riemann_surfaces/canonical_maps#thm2){: data-lid="jfq56" }에 의하여 $\lvert K\rvert$는 basepoint-free이므로 이는 불가능하다. $g=1$이라면 $0$이 아닌 $\omega\in\Omega^1(X)$의 divisor는 degree가 $0$인 effective divisor이므로 $0$이고, $\omega$는 zero를 갖지 않는다.
:::

## Jacobi inversion

$\Jac(X)$의 임의의 점이 $\Div^0(X)$의 원소에서 얻어진다는 것을 보이자. 복소차원을 비교하면 이를 위해서는 적어도 $g$개의 점이 필요한데, 실제로 $g$개의 점으로 충분하다.

::: 정리 8 (Jacobi inversion)
점 $p_0\in X$를 고정하고 $A(p)=\int_{p_0}^p$라 하자. 그럼 임의의 $\xi\in\Jac(X)$에 대하여 $\xi=A(p_1)+\cdots+A(p_g)$를 만족하는 $p_1,\ldots,p_g\in X$가 존재한다. 따라서 $A$는 isomorphism $\Cl^0(X)\cong\Jac(X)$를 유도한다.
:::
::: 증명
Holomorphic map $u:X^g\rightarrow\Jac(X)$를 $u(p_1,\ldots,p_g)=\sum_jA(p_j)$로 정의하자. $0$이 아닌 $\omega\in\Omega^1(X)$에 대하여 $\omega$의 zero가 아닌 점 $p_1$을 택하면, $p_1$에서 zero를 갖는 holomorphic 1-form들의 공간의 차원은 $g-1$이다. 이 공간의 $0$이 아닌 원소와 그 zero가 아닌 점 $p_2$를 택하고 이를 반복하면, 모든 $p_1,\ldots,p_g$에서 zero를 갖는 holomorphic 1-form이 $0$뿐이도록 하는 점들을 얻는다. $p_j$를 중심으로 하는 local coordinate $z_j$에 대하여 $\omega_i=f_{ij}(z_j)\dd{z_j}$라 하면, 식 (2)에 의하여 $u$의 $(p_1,\ldots,p_g)$에서의 derivative는 행렬 $(f_{ij}(0))_{i,j}$이다. $\sum_ic_if_{ij}(0)=0$이 모든 $j$에 대하여 성립한다면 $\sum_ic_i\omega_i$는 모든 $p_j$에서 zero를 가지므로 $0$이고, 따라서 이는 가역행렬이다. [\[해석학\] §역함수 정리와 음함수 정리, ⁋정리 1](/ko/math/analysis/inverse_function_theorem#thm1){: data-lid="7q972" }에 의하여 $u$의 image는 공집합이 아닌 열린집합을 포함한다.

$\sum_jA(p_j)=A(\sum_jp_j-gp_0)$이므로, $\Jac(X)$의 subgroup $A(\Div^0(X))$는 공집합이 아닌 열린집합을 포함한다. 이 열린집합의 translation들을 생각하면 $A(\Div^0(X))$는 열린집합이고, 그 여집합은 다른 coset들의 합집합이므로 역시 열린집합이다. $\Jac(X)$는 connected이므로 $A(\Div^0(X))=\Jac(X)$이고, [정리 6](#thm6){: data-lid="95plv" }과 함께 마지막 주장을 얻는다.

이제 $\xi=A(D)$, $\deg D=0$이라 하자. Riemann–Roch 정리에 의하여 $\ell(D+gp_0)\geq g+1-g=1$이므로 $D+gp_0$과 linearly equivalent한 effective divisor $p_1+\cdots+p_g$가 존재한다. [명제 3](#prop3){: data-lid="sdneh" }에 의하여

$$\xi=A(D)=A(p_1+\cdots+p_g-gp_0)=\sum_{j=1}^gA(p_j)$$

이다.
:::

$\Cl^0(X)$는 유리형함수의 divisor로 정의된 group이고 $\Jac(X)$는 주기로 정의된 복소토러스이므로, [정리 8](#thm8){: data-lid="fko6p" }은 $\Cl^0(X)$에 복소차원 $g$의 복소토러스 구조를 준다. 특히 $\Jac(X)\cong(\mathbb{R}/\mathbb{Z})^{2g}$이므로 임의의 양의 정수 $n$에 대하여 $nD\sim 0$을 만족하는 divisor class $D$들의 group은 $(\mathbb{Z}/n\mathbb{Z})^{2g}$와 isomorphic하다.

$\xi$를 나타내는 $p_1,\ldots,p_g$가 순서를 제외하고 유일한 것은 아니다. $\sum_jA(p_j)=\sum_jA(q_j)$인 것은 [정리 6](#thm6){: data-lid="fahp0" }에 의하여 $\sum_jp_j\sim\sum_jq_j$인 것과 같으므로, $\xi=A(D)$를 나타내는 effective divisor들의 집합은 $\lvert D+gp_0\rvert\cong\mathbb{P}^{\ell(D+gp_0)-1}$이다. 증명에서 택한 점들에 대해서는 $\ell(K-\sum_jp_j)=0$이므로 $\ell(\sum_jp_j)=1$이고, 이 경우에는 $p_1,\ldots,p_g$가 순서를 제외하고 유일하다.

::: 예시 9
$g\geq 2$라 하고, 서로 다른 $e_1,\ldots,e_{2g+1}\in\mathbb{C}$에 대하여 $\y^2=\prod_i(\x-e_i)$가 정의하는 genus $g$의 $X$를 생각하자. $p_i=(e_i,0)$이라 하고 $p_0=\infty$라 하자. [§리만 곡면의 divisor, ⁋예시 5](/ko/math/riemann_surfaces/divisors#ex5){: data-lid="ojebn" }에 의하면 $p_i-\infty$의 class들은 $\Cl^0(X)$에서 $(\mathbb{Z}/2\mathbb{Z})^{2g}$와 isomorphic한 subgroup을 생성한다. [정리 8](#thm8){: data-lid="5dw3t" }에 의하여 $2\xi=0$을 만족하는 $\xi\in\Jac(X)$는 정확히 $2^{2g}$개이므로, 이들은 모두 $A(p_1),\ldots,A(p_{2g+1})$ 중 일부의 합이다.

Hyperelliptic involution $\sigma$와 $\pi:X\rightarrow\mathbb{P}^1$에 대하여 $p+\sigma(p)=\pi^\ast(\pi(p))\sim\pi^\ast(\infty)=2\infty$이므로 $A(\sigma(p))=-A(p)$이다. 즉 $\Jac(X)$에서 $\xi\mapsto-\xi$는 $A(X)$를 보존하고 $A(X)$에서 $\sigma$와 같다. $A$가 단사이므로 $2A(p)=0$인 것은 $\sigma(p)=p$인 것과 동치이고, 이러한 점은 $\infty$와 $p_1,\ldots,p_{2g+1}$이다. [§Canonical map, ⁋정리 10](/ko/math/riemann_surfaces/canonical_maps#thm10){: data-lid="ux610" }에 의하여 이들은 $X$의 Weierstrass point들이다.

$g=2$라면 $u:X\times X\rightarrow\Jac(X)$에 대하여 $u(p,q)=u(p',q')$인 것은 $p+q\sim p'+q'$인 것과 동치이다. Riemann–Roch 정리에 의하여 $\ell(p+q)=1+\ell(K-p-q)$이고, $\deg(K-p-q)=0$이므로 $\ell(p+q)=2$인 것은 $p+q\sim K$인 것과 같다. $\lvert K\rvert$의 원소는 $p+\sigma(p)$들이므로, $u$는 $q=\sigma(p)$인 점들을 모두 $0$으로 보내고 그 바깥에서는 $p$와 $q$의 순서를 바꾸는 것을 제외하고 단사이다.
:::

## Genus가 1인 경우

$g=1$이라면 $\Jac(X)$의 복소차원은 $X$와 같은 $1$이다. 이 경우 Abel–Jacobi map은 $X$를 $\mathbb{C}$의 lattice로 나타낸다.

::: 정리 10
$X$를 genus가 $1$인 algebraic curve, $\omega$를 $X$ 위의 $0$이 아닌 holomorphic 1-form이라 하고, $\omega$의 주기들의 group을 $\Lambda\subseteq\mathbb{C}$라 하자. 그럼 $\Lambda$는 lattice이고

$$A:X\rightarrow\mathbb{C}/\Lambda;\qquad p\mapsto\int_{p_0}^p\omega$$

는 biholomorphism이다. 또 $A^\ast\dd{z}=\omega$이다.
:::
::: 증명
$\Omega^1(X)=\mathbb{C}\omega$이므로 $\Lambda$가 lattice인 것은 [명제 1](#prop1){: data-lid="5dioe" }이고, 주어진 map은 $\Omega^1(X)^\ast\cong\mathbb{C}$로 볼 때의 Abel–Jacobi map이다. [따름정리 7](#cor7){: data-lid="ix3eh" }에 의하여 $A$는 상수가 아니고, 단사이며 모든 점에서의 중복도가 $1$이므로 그 degree는 $1$이다. 따라서 [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="uxy44" }에 의하여 $A$는 biholomorphism이다. 마지막 주장은 $A$가 국소적으로 $\omega$의 원시함수라는 것이다.
:::

[§Linear system과 사영공간으로의 사상, ⁋명제 14](/ko/math/riemann_surfaces/linear_systems#prop14){: data-lid="uxccz" }에서는 복소토러스가 $\y^2=h(\x)$, $\deg h=3$의 꼴로 나타난다는 것을 보였다. [정리 10](#thm10){: data-lid="gd4nm" }은 거꾸로 방정식이 주어졌을 때 lattice를 $\dd{x}/y$의 주기로 복원하는 방법을 준다. 복소토러스들 사이의 holomorphic map은 이미 모두 알고 있으므로, 다음의 분류를 얻는다.

::: 따름정리 11
Genus가 $1$인 algebraic curve $X_1,X_2$ 위에 $0$이 아닌 holomorphic 1-form $\omega_1,\omega_2$를 택하고 이들의 주기들의 lattice를 $\Lambda_1,\Lambda_2$라 하자. $X_1\cong X_2$인 것은 $\alpha\Lambda_1=\Lambda_2$를 만족하는 $\alpha\in\mathbb{C}^\times$가 존재하는 것과 동치이다. 따라서 genus가 $1$인 algebraic curve들의 biholomorphism class들은 $\operatorname{Im}\tau>0$인 $\tau\in\mathbb{C}$들을 다음의 관계

$$\tau\sim\frac{a\tau+b}{c\tau+d},\qquad\begin{pmatrix}a&b\\c&d\end{pmatrix}\in\SL_2(\mathbb{Z})$$

로 나눈 것과 일대일로 대응된다.
:::
::: 증명
첫째 주장은 [정리 10](#thm10){: data-lid="91xee" }과 [§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 16](/ko/math/riemann_surfaces/holomorphic_maps#prop16){: data-lid="j3ny1" }에서 나온다. 임의의 lattice는 그 $\mathbb{Z}$-basis의 순서를 적절히 택하고 $\mathbb{C}^\times$의 원소를 곱하여 $\operatorname{Im}\tau>0$인 $\Lambda_\tau=\mathbb{Z}+\mathbb{Z}\tau$로 옮길 수 있고, 복소토러스는 algebraic curve이므로 모든 $\tau$가 나타난다.

$\alpha\Lambda_{\tau'}=\Lambda_\tau$라 하면 $\alpha\tau'=a\tau+b$, $\alpha=c\tau+d$인 정수 $a,b,c,d$가 존재하고, $\alpha\tau',\alpha$가 $\Lambda_\tau$의 $\mathbb{Z}$-basis이므로 $ad-bc=\pm 1$이다. $\tau'=\frac{a\tau+b}{c\tau+d}$이고

$$\operatorname{Im}\tau'=\frac{(ad-bc)\operatorname{Im}\tau}{\lvert c\tau+d\rvert^2}$$

이므로 $ad-bc=1$이다. 거꾸로 $\tau'$이 이러한 꼴이라면 $\alpha=c\tau+d$에 대하여 $\alpha\Lambda_{\tau'}=\Lambda_\tau$이다.
:::

::: 예시 12
$\y^2=\x^3-\x$가 정의하는 genus $1$의 $X$를 생각하자. [§미분형식과 유수정리, ⁋예시 14](/ko/math/riemann_surfaces/differential_forms#ex14){: data-lid="w3vdt" }에 의하여 $\omega=\dd{x}/y$의 주기들의 lattice는 적당한 $\alpha\in\mathbb{C}^\times$에 대하여 $\Lambda=\alpha\mathbb{Z}[i]$이므로, [정리 10](#thm10){: data-lid="02i9w" }에 의하여 $X\cong\mathbb{C}/\mathbb{Z}[i]$이다. $p_0=\infty$로 두고 $A:X\rightarrow\mathbb{C}/\Lambda$를 생각하자. $(1+i)\Lambda\subseteq\Lambda$이므로 $\mathbb{C}/\Lambda$에는 $z\mapsto(1+i)z$가 정의하는 degree $2$의 holomorphic map이 존재하는데 ([§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 17](/ko/math/riemann_surfaces/holomorphic_maps#ex17){: data-lid="l3ggm" }), 이를 $X$의 방정식으로 적어보자.

이 map에 의한 $x$의 pullback $x'$은 $(x,y)$와 $(x,-y)$에서 같은 값을 가지므로 $x$의 유리함수이고, $\infty$와 또 다른 한 점에서만 order $2$의 극을 갖는다. 이 다른 점을 $(0,0)$으로 두면 $x'$은 $ax+b+c/x$의 꼴이고, 그 계수와 $y'$은 $y'^2=x'^3-x'$과 $\dd{x'}/y'=(1+i)\dd{x}/y$로부터 정해진다. 이렇게 얻은 $X$ 위의 유리형함수

$$x'=\frac{x^2-1}{2ix},\qquad y'=-\frac{(1+i)y(x^2+1)}{4x^2}$$

를 생각하자. $x'^2-1=-\frac{(x^2+1)^2}{4x^2}$이므로

$$x'^3-x'=x'(x'^2-1)=\frac{i(x^2-1)(x^2+1)^2}{8x^3}$$

이고, $(1+i)^2=2i$와 $y^2=x(x^2-1)$에 의하여 $y'^2$ 또한 이와 같다. 따라서 $M=(x',y')$은 유한 개의 점을 제외하고 $X$로의 holomorphic map을 정의한다. [§Linear system과 사영공간으로의 사상, ⁋명제 14](/ko/math/riemann_surfaces/linear_systems#prop14){: data-lid="5igjp" }의 증명에서와 같이 $x'$이 극을 갖는 점에서 $X_\infty$의 coordinate $1/x'$, $y'/x'^2$을 사용하면 $M$은 $X$에서 $X$로의 holomorphic map으로 확장된다. 실제로 $(y'/x'^2)^2=\frac{1}{x'}-\frac{1}{x'^3}$이므로 이들 또한 극을 갖지 않는다. $x$가 $\infty$에서 극을 가지므로 $x'$도 그러하고, $M(\infty)=\infty$이다.

이제 $\dd{x'}=\frac{x^2+1}{2ix^2}\dd{x}$이므로

$$M^\ast\omega=\frac{\dd{x'}}{y'}=-\frac{4}{2i(1+i)}\cdot\frac{\dd{x}}{y}=(1+i)\omega$$

이다. $\mathbb{C}/\Lambda$로 옮긴 $A\circ M\circ A^{-1}$은 [§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 16](/ko/math/riemann_surfaces/holomorphic_maps#prop16){: data-lid="ne0tg" }에 의하여 $z\mapsto\beta z+\gamma$의 꼴인데, $\dd{z}$의 pullback을 비교하면 $\beta=1+i$이고 $0$을 $0$으로 보내므로 $\gamma=0$으로 둘 수 있다. 즉 $M$은 $1+i$를 곱하는 map이다. $M$에 의해 $\infty$로 가는 점은 $x'$의 극인 $\infty$와 $(0,0)$이고, 이는 degree가 $2$라는 것과 일치한다. 또 $A((0,0))$은 $(1+i)z\in\Lambda$를 만족하는 $0$이 아닌 점, 즉 $\alpha\frac{1+i}{2}$의 class이다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[FK]** H. M. Farkas and I. Kra, *Riemann Surfaces*, 2nd ed., Graduate Texts in Mathematics 71, Springer, 1992.
