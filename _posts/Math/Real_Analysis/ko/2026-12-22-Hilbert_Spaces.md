---
title: "Hilbert 공간"
description: "완비인 복소내적공간으로 Hilbert space를 정의하고, closed convex set에서의 최단거리로부터 정사영과 orthogonal complement에 의한 분해를 얻는다. 이어서 continuous linear functional이 모두 내적으로 표현됨을 증명한다."
excerpt: "Hilbert space의 정의와 정사영, continuous linear functional의 Riesz representation theorem"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/hilbert_spaces
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 7

published: false

---

$L^p$ space들 가운데 $L^2(\mu)$의 norm은 내적에서 얻어진다. 유한차원 복소내적공간에서는 임의의 부분공간 $U$에 대하여 $V=U\oplus U^\perp$이 성립하고 ([\[선형대수학\] §복소내적공간, ⁋명제 4](/ko/math/linear_algebra/complex_inner_product_spaces#prop4){: data-lid="0ssmu" }), 이는 orthonormal basis를 유한개의 단계로 만들어 증명하였다. 무한차원에서는 이러한 방법을 쓸 수 없는 대신, 완비성을 이용하여 정사영을 최단거리를 주는 점으로 얻는다. 이 글에서는 이 분해와, 그 결과로 얻어지는 linear functional의 표현을 다룬다.

## Hilbert space의 정의

::: 정의 1
복소내적공간 $H$가 norm $\lVert x\rVert=\sqrt{\langle x,x\rangle}$에서 얻어지는 거리 $\lVert x-y\rVert$에 대하여 완비 거리공간일 때, $H$를 *Hilbert space*라 부른다.
:::

내적은 [\[선형대수학\] §복소내적공간, ⁋정의 1](/ko/math/linear_algebra/complex_inner_product_spaces#def1){: data-lid="csjr5" }을 따라 둘째 변수에 대해 linear이고 첫째 변수에 대해 conjugate-linear이다. 즉 $\langle\alpha x,y\rangle=\overline{\alpha}\langle x,y\rangle$이고 $\langle x,\alpha y\rangle=\alpha\langle x,y\rangle$이다.

Measure space $(X,\mathcal{M},\mu)$에 대하여 $f,g\in L^2(\mu)$의 내적을

$$\langle f,g\rangle=\int_X\overline{f}g\dd{\mu}$$

로 정의하자. [§Lp 공간, ⁋정리 5](/ko/math/real_analysis/lp_spaces#thm5){: data-lid="9b3ij" }에 의해 $\overline{f}g\in L^1(\mu)$이므로 이 적분은 유한하고, 이 내적이 정하는 norm은 $\lVert-\rVert_2$이다. [§Lp 공간, ⁋정리 6](/ko/math/real_analysis/lp_spaces#thm6){: data-lid="i4t0i" }에 의해 $L^2(\mu)$는 Hilbert space이다. $\mu$가 집합 $A$ 위의 counting measure이면 $\ell^2(A)$를 얻고, $A=\{1,\ldots,n\}$이면 standard Hermitian inner product를 갖춘 $\mathbb{C}^n$을 얻는다. 임의의 유한차원 복소내적공간은 orthonormal basis를 택하면 $\mathbb{C}^n$과 내적을 보존하며 isomorphic하므로 Hilbert space이다. 특히 Hilbert space의 유한차원 부분공간은 완비이므로 닫힌집합이다. ([\[해석학\] §완비 거리공간과 축소사상 정리, ⁋명제 2](/ko/math/analysis/contraction_mapping#prop2){: data-lid="dmw2n" })

반면 $[0,1]$ 위의 연속인 복소함수들의 공간 $C([0,1])$에 $L^2([0,1])$의 내적을 준 것은 Hilbert space가 아니다. [§수렴의 종류, ⁋정리 2](/ko/math/real_analysis/modes_of_convergence#thm2){: data-lid="dyti9" }에 의해 $C([0,1])$은 $L^2([0,1])$에서 dense이지만, $\chi_{[0,1/2]}$과 a.e. 같은 연속함수는 없으므로 $L^2([0,1])$ 전체와 다르다. 따라서 $C([0,1])$은 닫힌집합이 아니고, 완비일 수 없다.

복소내적공간 $H$의 벡터 $x,x',y$에 대하여 [\[선형대수학\] §복소내적공간, ⁋명제 3](/ko/math/linear_algebra/complex_inner_product_spaces#prop3){: data-lid="0k3ci" }에 의해

$$\lvert\langle x,y\rangle-\langle x',y\rangle\rvert\leq\lVert x-x'\rVert\lVert y\rVert$$

이므로 $x\mapsto\langle x,y\rangle$는 연속이고, 같은 이유로 $x\mapsto\langle y,x\rangle$도 연속이다. $\lvert\lVert x\rVert-\lVert x'\rVert\rvert\leq\lVert x-x'\rVert$이므로 norm도 연속이다. 또

$$\lVert x\pm y\rVert^2=\lVert x\rVert^2\pm 2\Real\langle x,y\rangle+\lVert y\rVert^2$$

의 두 식을 더하면, 실수의 경우의 [\[선형대수학\] §내적공간, ⁋명제 5](/ko/math/linear_algebra/inner_product_spaces#prop5){: data-lid="c6ifk" }와 같은 평행사변형 법칙

$$\lVert x+y\rVert^2+\lVert x-y\rVert^2=2\lVert x\rVert^2+2\lVert y\rVert^2\tag{1}$$

을 얻는다. $\langle x,y\rangle=0$이면 $\lVert x+y\rVert^2=\lVert x\rVert^2+\lVert y\rVert^2$이다.

$\langle x,y\rangle=0$일 때 $x$와 $y$가 orthogonal하다고 하고 $x\perp y$로 적는다. Subset $S\subseteq H$에 대하여

$$S^\perp=\{x\in H\mid\langle s,x\rangle=0\text{ for all }s\in S\}$$

라 하자. 이는 continuous linear functional $x\mapsto\langle s,x\rangle$들의 kernel의 교집합이므로, $S$가 무엇이든 $H$의 닫힌 부분공간이다.

## 최단거리와 정사영

벡터공간의 subset $E$가 *convex set*이라는 것은 임의의 $u,v\in E$와 $0\leq t\leq 1$에 대하여 $(1-t)u+tv\in E$인 것이다. 모든 부분공간은 convex set이다.

::: 정리 2
$E$가 Hilbert space $H$의 공집합이 아닌 closed convex set이고 $x\in H$이면, $\lVert x-y\rVert=\inf_{u\in E}\lVert x-u\rVert$인 $y\in E$가 유일하게 존재한다.
:::
::: 증명
$\delta=\inf_{u\in E}\lVert x-u\rVert$라 하자. $u,v\in E$이면 (1)을 $x-u$와 $x-v$에 적용하여

$$\lVert u-v\rVert^2=2\lVert x-u\rVert^2+2\lVert x-v\rVert^2-4\left\lVert x-\frac{u+v}{2}\right\rVert^2\leq 2\lVert x-u\rVert^2+2\lVert x-v\rVert^2-4\delta^2\tag{2}$$

을 얻는다. 부등식에서는 $(u+v)/2\in E$임을 썼다. $\lVert x-u\rVert=\lVert x-v\rVert=\delta$이면 우변이 $0$이므로 $u=v$이고, 유일성이 성립한다.

{% diagram Math/Real_Analysis/Hilbert_Spaces-1.svg width="29.01em" alt="closed convex set E의 두 점 u, v와 x를 중심으로 하고 반지름이 δ인 원" %}

$\lVert x-y_n\rVert\rightarrow\delta$인 $E$의 수열 $(y_n)$을 택하자. (2)를 $y_n,y_m$에 적용하면 $m,n\rightarrow\infty$일 때 우변이 $0$으로 수렴하므로 $(y_n)$은 Cauchy sequence이다. $H$가 완비이므로 $y_n\rightarrow y$인 $y\in H$가 존재하고, $E$가 닫힌집합이므로 $y\in E$이다. Norm이 연속이므로 $\lVert x-y\rVert=\delta$이다.
:::

증명에서 완비성과 평행사변형 법칙을 모두 썼다. Banach space에서는 이 정리의 존재와 유일성이 모두 성립하지 않을 수 있다.

::: 예시 3
상한노름을 갖춘 $[0,1]$ 위의 연속인 실함수들의 Banach space에서

$$E=\left\{f\mid\int_0^{1/2}f(x)\dd{x}-\int_{1/2}^1f(x)\dd{x}=1\right\}$$

이라 하자. 식의 좌변은 $f$에 대해 연속이고 linear이므로 $E$는 closed convex set이다. $0<\eta<1/2$에 대하여 $[0,1/2-\eta]$에서 $c$, $[1/2+\eta,1]$에서 $-c$이고 그 사이에서 일차함수인 연속함수를 $f_\eta$라 하면 좌변의 값은 $c(1-\eta)$이므로, $c=1/(1-\eta)$일 때 $f_\eta\in E$이고 $\lVert f_\eta\rVert=1/(1-\eta)$이다. 따라서 $\inf_{f\in E}\lVert f\rVert\leq 1$이다. 그런데 $\lVert f\rVert\leq 1$이면 두 적분의 절댓값이 모두 $1/2$ 이하이므로, $f\in E$이려면 $[0,1/2]$에서 $f=1$, $[1/2,1]$에서 $f=-1$이어야 하고 이러한 연속함수는 없다. 즉 $E$에는 $0$에 가장 가까운 원소가 없다.

{% diagram Math/Real_Analysis/Hilbert_Spaces-2.svg width="28.63em" alt="1/2에서 불연속인 함수에 다가가는 E의 원소 f_η들" %}

$L^1([0,1])$에서 a.e. $f\geq 0$이고 $\int_{[0,1]}f\dd{m}=1$인 $f$들의 모임은 closed convex set이고, 그 원소의 norm은 모두 $1$이다. 즉 $0$에 가장 가까운 원소가 유일하지 않다.
:::

$E$가 부분공간이면 최단거리를 주는 점은 orthogonality로 특징지어진다.

::: 정리 4
$M$을 Hilbert space $H$의 닫힌 부분공간이라 하자.

1. 모든 $x\in H$는 $x=Px+Qx$, $Px\in M$, $Qx\in M^\perp$으로 유일하게 쓰인다. 즉 $H=M\oplus M^\perp$이다.
2. $Px$는 $M$에서 $x$에 가장 가까운 점이고, $Qx$는 $M^\perp$에서 $x$에 가장 가까운 점이다.
3. $P:H\rightarrow M$과 $Q:H\rightarrow M^\perp$은 선형사상이고 $\lVert x\rVert^2=\lVert Px\rVert^2+\lVert Qx\rVert^2$이다.
:::
::: 증명
1. $x\in M\cap M^\perp$이면 $\langle x,x\rangle=0$이므로 $x=0$이고, 유일성이 성립한다. $M$에서 $x$에 가장 가까운 점을 $y$라 하고 $z=x-y$라 하자. $\lVert u\rVert=1$인 $u\in M$과 $\alpha=\langle u,z\rangle$에 대하여 $y+\alpha u\in M$이므로

    $$\lVert z\rVert^2\leq\lVert z-\alpha u\rVert^2=\lVert z\rVert^2-\alpha\langle z,u\rangle-\overline{\alpha}\langle u,z\rangle+\lvert\alpha\rvert^2=\lVert z\rVert^2-\lvert\alpha\rvert^2$$

    이다. 따라서 $\alpha=0$이고, $M$의 모든 원소는 이러한 $u$의 상수배이므로 $z\in M^\perp$이다.
2. $u\in M$이면 $Px-u\in M$이고 $Qx\in M^\perp$이므로 $\lVert x-u\rVert^2=\lVert Px-u\rVert^2+\lVert Qx\rVert^2\geq\lVert Qx\rVert^2$이고, 등호는 $u=Px$일 때 성립한다. $Qx$에 대해서도 같다.
3. $x,x'\in H$와 $\alpha,\beta\in\mathbb{C}$에 대하여

    $$P(\alpha x+\beta x')-\alpha Px-\beta Px'=\alpha Qx+\beta Qx'-Q(\alpha x+\beta x')$$

    이다. 좌변은 $M$에, 우변은 $M^\perp$에 속하므로 양변은 $0$이고, $P$와 $Q$는 선형사상이다. 마지막 식은 $\langle Px,Qx\rangle=0$에서 나온다.
:::

$P$를 $M$으로의 *정사영*이라 부른다. $x\in M$이면 $Px=x$이므로 $P^2=P$이고, 셋째 결과에 의해 $\lVert Px\rVert\leq\lVert x\rVert$이다. [\[선형대수학\] §최소제곱법, ⁋명제 1](/ko/math/linear_algebra/least_squares_method#prop1){: data-lid="b02fo" }은 [정리 4](#thm4){: data-lid="761d9" }의 둘째 결과를 $\mathbb{R}^m$에서 행렬의 image에 적용한 것에 해당한다.

::: 예시 5
$L^2([-1,1])$에서 $1,x,x^2$이 span하는 부분공간을 $M$이라 하고 $f(x)=x^3$이라 하자. $M$은 유한차원이므로 닫힌집합이다. $\int_{-1}^1x^n\dd{x}$는 $n$이 홀수이면 $0$, 짝수이면 $2/(n+1)$이므로 $x^3-bx$는 $1,x^2$과 orthogonal하고, $x$와의 내적은 $2/5-2b/3$이다. 따라서 $b=3/5$일 때 $x^3-3x/5\in M^\perp$이고, $Pf=3x/5$, $Qf=x^3-3x/5$이다. [정리 4](#thm4){: data-lid="74emz" }에 의해

$$\min_{a,b,c\in\mathbb{C}}\int_{-1}^1\left\lvert x^3-a-bx-cx^2\right\rvert^2\dd{x}=\lVert Qf\rVert_2^2=\frac{2}{7}-\frac{12}{25}+\frac{6}{25}=\frac{8}{175}$$

이다. 또 $g\in M^\perp$이고 $\lVert g\rVert_2=1$이면 $\langle g,f\rangle=\langle g,Qf\rangle$이므로 $\lvert\langle g,f\rangle\rvert\leq\lVert Qf\rVert_2$이고, 등호는 $g=Qf/\lVert Qf\rVert_2$일 때 성립한다. 즉 $1,x,x^2$과 orthogonal한 단위벡터 $g$에 대한 $\left\lvert\int_{-1}^1\overline{g(x)}x^3\dd{x}\right\rvert$의 최댓값은 $\sqrt{8/175}$이다.
:::

::: 따름정리 6
Hilbert space $H$의 부분공간 $M$에 대하여 $(M^\perp)^\perp=\cl(M)$이다. 특히 $M$이 $H$에서 dense인 것은 $M^\perp=\{0\}$인 것과 동치이다.
:::
::: 증명
$M\subseteq(M^\perp)^\perp$이고 우변은 닫힌집합이므로 $\cl(M)\subseteq(M^\perp)^\perp$이다. 거꾸로 $x\in(M^\perp)^\perp$이라 하자. 벡터공간의 연산은 연속이므로 $\cl(M)$은 닫힌 부분공간이고, [정리 4](#thm4){: data-lid="i7w0u" }에 의해 $x=y+z$, $y\in\cl(M)$, $z\in\cl(M)^\perp\subseteq M^\perp$으로 쓸 수 있다. $\langle z,x\rangle=0$이고 $\langle z,y\rangle=0$이므로 $\langle z,z\rangle=0$이고, 따라서 $x=y\in\cl(M)$이다. $M$이 dense이면 내적의 연속성에 의해 $M^\perp=\cl(M)^\perp=H^\perp=\{0\}$이고, $M^\perp=\{0\}$이면 $\cl(M)=\{0\}^\perp=H$이다.
:::

[정리 4](#thm4){: data-lid="zm6lc" }에서 $M$이 닫힌집합이라는 가정과 $H$가 완비라는 가정은 모두 필요하다.

::: 예시 7
$\ell^2$에서 유한개의 항만이 $0$이 아닌 수열들의 부분공간을 $M$이라 하자. $(1,0,0,\ldots)$, $(0,1,0,\ldots)$ 등이 $M$에 속하므로 $M^\perp=\{0\}$이지만, $(1/n)_{n\geq 1}\in\ell^2\setminus M$이므로 $M\oplus M^\perp\neq\ell^2$이다.

$C([0,1])$에 $L^2([0,1])$의 내적을 주고, $[1/2,1]$에서 $0$인 함수들의 부분공간을 $M$이라 하자. $M$의 함수열이 $f\in C([0,1])$로 수렴하면 $\int_{1/2}^1\lvert f(x)\rvert^2\dd{x}=0$이므로 $f\in M$이고, $M$은 $C([0,1])$의 닫힌 부분공간이다. $g\in M^\perp$이면 $[0,1/2]$에서 $(1/2-x)g(x)$이고 $[1/2,1]$에서 $0$인 함수는 $M$에 속하므로

$$\int_0^{1/2}\left(\frac{1}{2}-x\right)\lvert g(x)\rvert^2\dd{x}=0$$

이고, $g$는 $[0,1/2]$에서 $0$이다. 따라서 $M\oplus M^\perp$의 원소는 모두 $x=1/2$에서 $0$이고, $M\oplus M^\perp\neq C([0,1])$이다.
:::

## Linear functional의 표현

각각의 $y\in H$에 대하여 $x\mapsto\langle y,x\rangle$는 $H$ 위의 continuous linear functional이다. 유한차원에서는 모든 linear functional이 이와 같지만, 무한차원에서는 연속이 아닌 linear functional이 존재하므로 연속성을 가정하여야 한다. Linear functional의 연속성은 다음과 같이 부등식으로 확인할 수 있다.

::: 보조정리 8
Normed space $V$ 위의 linear functional $L:V\rightarrow\mathbb{C}$에 대하여 다음은 동치이다.

1. $L$은 연속이다.
2. $L$은 $0$에서 연속이다.
3. 상수 $C$가 존재하여 모든 $x\in V$에 대하여 $\lvert Lx\rvert\leq C\lVert x\rVert$이다.
:::
::: 증명
첫째 조건에서 둘째 조건이 나오는 것은 자명하다. 둘째 조건을 가정하면 $\lVert x\rVert\leq\delta$일 때 $\lvert Lx\rvert\leq 1$인 $\delta>0$이 존재하고, $x\neq 0$이면 $\delta x/\lVert x\rVert$에 이를 적용하여 $\lvert Lx\rvert\leq\delta^{-1}\lVert x\rVert$를 얻는다. 셋째 조건을 가정하면 $\lvert Lx-Lx'\rvert\leq C\lVert x-x'\rVert$이므로 $L$은 연속이다.
:::

가령 $C([0,1])$에 $L^2([0,1])$의 내적을 주고 $Lf=f(0)$이라 하자. $f_n(x)=\max(0,1-nx)$이면 $Lf_n=1$이지만 $\lVert f_n\rVert_2^2=1/(3n)\rightarrow 0$이므로 $L$은 연속이 아니다. 무한차원 Hilbert space $H$에도 연속이 아닌 linear functional이 존재한다. $H$의 벡터공간으로서의 basis를 단위벡터들로 잡고 그중 서로 다른 $e_1,e_2,\ldots$를 택하여, $Le_n=n$이고 나머지 basis의 원소에서는 $0$이 되도록 $L$을 정하면 [보조정리 8](#lem8){: data-lid="xku30" }의 셋째 조건이 성립하지 않기 때문이다.

::: 정리 9 (Riesz representation theorem)
Hilbert space $H$ 위의 continuous linear functional $L:H\rightarrow\mathbb{C}$에 대하여, 모든 $x\in H$에 대하여

$$Lx=\langle y,x\rangle$$

인 $y\in H$가 유일하게 존재한다. 또 $\lVert y\rVert=\sup_{\lVert x\rVert\leq 1}\lvert Lx\rvert$이다.
:::
::: 증명
$\langle y,x\rangle=\langle y',x\rangle$가 모든 $x$에 대해 성립하면 $x=y-y'$을 대입하여 $y=y'$을 얻으므로 유일성이 성립한다.

$L=0$이면 $y=0$으로 둔다. $L\neq 0$이면 $M=\ker L$은 $H$와 다른 닫힌 부분공간이므로, [정리 4](#thm4){: data-lid="xhaqw" }에 의해 $\lVert z\rVert=1$인 $z\in M^\perp$이 존재한다. $x\in H$에 대하여

$$u=(Lx)z-(Lz)x$$

라 하면 $Lu=0$이므로 $u\in M$이고 $\langle z,u\rangle=0$이다. 이를 전개하면 $Lx=(Lz)\langle z,x\rangle$이므로 $y=\overline{Lz}z$로 두면 된다.

마지막으로 $\lVert x\rVert\leq 1$이면 $\lvert Lx\rvert\leq\lVert y\rVert$이고, $y\neq 0$이면 $x=y/\lVert y\rVert$에서 $Lx=\lVert y\rVert$이다.
:::

이 정리는 [§Riesz 표현정리, ⁋정리 5](/ko/math/real_analysis/riesz_representation_theorem#thm5){: data-lid="j8ue6" }와 이름이 같지만 서로 다른 정리이다. $L\neq 0$일 때 증명의 $u$는 $x\in M^\perp$이면 $M\cap M^\perp=\{0\}$에 속하므로 $x$는 $z$의 상수배이다. 즉 $(\ker L)^\perp$은 $1$차원이고, $y$는 이 공간을 span한다.

유한차원 벡터공간의 dual space는 모든 linear functional들의 공간이었지만 ([\[선형대수학\] §선형사상들의 공간, ⁋정의 4](/ko/math/linear_algebra/space_of_linear_maps#def4){: data-lid="vobcz" }), normed space $V$에 대해서는 continuous linear functional들만을 모은 공간을 $V$의 dual space라 부르고 $V^\ast$로 적는다. $L\in V^\ast$의 norm은 $\lVert L\rVert=\sup_{\lVert x\rVert\leq 1}\lvert Lx\rvert$로 정의하며, [보조정리 8](#lem8){: data-lid="xc6e5" }에 의해 이 값은 유한하다. 유한차원 복소내적공간에서는 orthonormal basis를 이용하면 모든 linear functional이 $\langle y,-\rangle$ 꼴이므로 두 정의가 같다. [정리 9](#thm9){: data-lid="atq5z" }에 의해

$$H\rightarrow H^\ast;\qquad y\mapsto\langle y,-\rangle$$

는 norm을 보존하는 전단사함수이다. 다만 내적의 첫째 변수가 conjugate-linear이므로 이 함수도 linear가 아니라 conjugate-linear이다. $H=L^2(\mu)$이면 [정리 9](#thm9){: data-lid="jufyp" }는 $L^2(\mu)$ 위의 모든 continuous linear functional이 유일한 $g\in L^2(\mu)$에 의하여 $f\mapsto\int_Xfg\dd{\mu}$로 주어진다는 것이다. [정리 9](#thm9){: data-lid="cuym7" }의 $y$를 $\overline{g}$로 두면 된다.

[정리 9](#thm9){: data-lid="h2424" }에서도 완비성은 빠질 수 없다.

::: 예시 10
$C([0,1])$에 $L^2([0,1])$의 내적을 주고 $Lf=\int_0^{1/2}f(x)\dd{x}$라 하자. [\[선형대수학\] §복소내적공간, ⁋명제 3](/ko/math/linear_algebra/complex_inner_product_spaces#prop3){: data-lid="z5ub6" }을 $L^2([0,1])$의 $\chi_{[0,1/2]}$과 $f$에 적용하면 $\lvert Lf\rvert\leq\lVert f\rVert_2/\sqrt{2}$이므로 $L$은 연속이다. $g\in C([0,1])$이 모든 $f\in C([0,1])$에 대하여 $Lf=\langle g,f\rangle$를 만족한다 하면 $\chi_{[0,1/2]}-g$는 $C([0,1])$의 모든 원소와 orthogonal하다. $C([0,1])$은 $L^2([0,1])$에서 dense이므로 [따름정리 6](#cor6){: data-lid="kdv7o" }에 의해 a.e. $g=\chi_{[0,1/2]}$이고, 이는 $g$가 연속이라는 데 모순이다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Fol]** G.B. Folland, *Real analysis: modern techniques and their applications*, 2nd ed., Wiley, 1999.
