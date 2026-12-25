---
title: "스토크스 정리"
description: "경계가 있고 향을 가진 다양체 위에서 미분형식의 외미분의 적분이 경계에서의 적분과 일치한다는 스토크스 정리를 증명한다. 이를 위해 경계가 있는 다양체 위에서의 적분을 먼저 정의한다."
excerpt: "미적분학의 기본정리의 일반화인 스토크스 정리"

categories: [Math / Manifolds]
permalink: /ko/math/manifolds/stokes_theorem
sidebar: 
    nav: "manifolds-ko"

date: 2026-06-11
weight: 19
published: false

---

이번 글의 목표는 미적분학의 기본정리

$$\int_a^bf'(t)\dd{t}=f(b)-f(a)$$

를 manifold의 언어로 일반화하는 것이다. 좌변은 도함수를 영역 위에서 적분한 것이고 우변은 원래 함수를 영역의 boundary에서 (부호를 붙여) 읽은 것이므로, [§적분](/ko/math/manifolds/integration){: data-lid="t6xpx" }과 [§경계가 있는 다양체](/ko/math/manifolds/manifolds_with_boundary){: data-lid="irych" }의 언어로는 다음과 같이 일반화되어야 할 것이다. 도함수의 역할은 exterior derivative $d$가, 영역의 역할은 oriented manifold with boundary가, 부호의 역할은 induced orientation이 맡는다.

## 경계가 있는 다양체 위에서의 적분

우선 [§적분](/ko/math/manifolds/integration){: data-lid="8avvt" }의 정의가 boundary가 있는 경우로 그대로 확장된다는 것을 확인하자. $\mathbb{H}^m$의 열린집합 $V$ 위의 compactly supported $m$-form $\omega=f\dd{r}^1\wedge\cdots\wedge \dd{r}^m$에 대하여, 그 적분을 미적분학에서의 반복적분

$$\int_V\omega=\int_{\mathbb{R}^{m-1}}\int_0^\infty f\dd{r}^m\dd{r}^1\cdots \dd{r}^{m-1}$$

으로 정의한다. 여기서 $f$는 $V$ 바깥에서 $0$으로 확장한 것이다. 한편 $\partial\mathbb{H}^m$은 각 변수의 적분에 기여하지 않으므로, 이 적분은 $V\cap\interior\mathbb{H}^m$ 위에서의 적분과 같다.

[§경계가 있는 다양체, ⁋명제 3](/ko/math/manifolds/manifolds_with_boundary#prop3){: data-lid="y2846" }에서 살펴본 것과 같이 chart들의 transition은 interior를 interior로 보내는 diffeomorphism이다. $\omega$를 interior로 제한한 것은 compact support를 갖지 않을 수 있지만, 이 경우에도 transition에 대하여 [§적분, ⁋정리 3](/ko/math/manifolds/integration#thm3){: data-lid="4mm7j" }의 등식이 성립한다. 이를 보기 위해, $\partial\mathbb{H}^m$의 근방에서 $0$이고 $r^m\geq\epsilon$에서 $1$인 $C^\infty$ 함수 $\chi_\epsilon:\mathbb{H}^m\rightarrow[0,1]$을 $f$에 곱하자. 그럼 $\chi_\epsilon f$의 support는 $V\cap\interior\mathbb{H}^m$ 안의 compact set이므로 정리의 등식이 성립한다. 한편 $\chi_\epsilon$을 곱하기 전의 양변의 피적분함수는 각각 $\mathbb{H}^m$의 열린집합 위에서 compact support를 갖는 연속함수로부터 오므로 bounded이고 그 support도 bounded이다. 따라서 $\epsilon\rightarrow0$일 때 양변은 $\chi_\epsilon$을 곱하기 전의 적분으로 수렴한다. 그러므로 적분의 잘 정의됨과 chart 무관성, 그리고 partition of unity를 통한 전체 적분의 정의는 [§적분](/ko/math/manifolds/integration){: data-lid="622f1" }에서의 논증이 그대로 적용된다. 즉 oriented manifold with boundary $M$ 위의 compactly supported $m$-form $\omega$에 대하여 $\int_M\omega$가 잘 정의된다.

이 때 필요한 smooth partition of unity는 경계가 있는 경우에도 존재한다. 점 $p\in M$과 그 근방이 주어지면, [§미분다양체, ⁋보조정리 5](/ko/math/manifolds/smooth_manifolds#lem5){: data-lid="5gfnd" }의 함수를 $p$를 포함하는 chart의 각 좌표에 대입하여 곱한 뒤 chart 바깥에서 $0$으로 확장하여, $p$에서 양수이고 compact support가 주어진 근방에 포함되는 $C^\infty$ 함수 $M\rightarrow[0,1]$을 얻는다. 한편 $M$은 second countable이고 locally compact인 Hausdorff space이므로, $K_n\subseteq\interior K_{n+1}$이고 $M=\bigcup_nK_n$인 compact set들 $K_1,K_2,\ldots$이 존재한다. $n\leq0$일 때에는 $K_n=\emptyset$이라 하자. $M$의 open covering $(U_\alpha)$가 주어졌다면, 각각의 $n\geq0$과 $p\in K_{n+1}\setminus\interior K_n$에 대하여 support가 어떤 $U_\alpha$와 $\interior K_{n+2}\setminus K_{n-1}$의 교집합에 포함되고 $p$에서 양수인 위와 같은 함수를 택하고, $K_{n+1}\setminus\interior K_n$이 compact이므로 이들 가운데 유한 개를 뽑아 $K_{n+1}\setminus\interior K_n$의 모든 점에서 적어도 하나가 양수이도록 할 수 있다. 모든 $n$에 대하여 이들을 모은 것을 $(\psi_i)$라 하면, 각각의 $\interior K_n$과 만나는 support는 유한 개뿐이므로 $\sum_j\psi_j$는 어디에서도 $0$이 아닌 $C^\infty$ 함수이고, $\phi_i=\psi_i/\sum_j\psi_j$들이 $(U_\alpha)$에 subordinate한 smooth partition of unity이다.

$m=1$인 경우에는 [§경계가 있는 다양체](/ko/math/manifolds/manifolds_with_boundary){: data-lid="u4o0a" }에서 살펴본 것과 같이 positively oriented chart만으로 $M$을 덮지 못할 수 있으므로, negatively oriented chart $(U,x)$에 대해서는

$$\int_M\omega=-\int_{x(U)}(x^{-1})^\ast\omega\qquad(\supp\omega\subseteq U)$$

으로 부호를 붙여 정의한다. 이것이 잘 정의되는 것은 orientation을 뒤집는 transition에 위에서와 같이 [§적분, ⁋정리 3](/ko/math/manifolds/integration#thm3){: data-lid="slcxy" }을 적용하면 절댓값 때문에 부호가 한 번 더 바뀐다는 것으로부터 확인된다.

마지막으로 $0$차원의 경우를 약속하자. Oriented $0$차원 manifold는 부호 $\epsilon(p)=\pm1$가 주어진 (discrete한) 점들의 모임이고, compactly supported $0$-form은 유한 개의 점에서만 $0$이 아닌 함수 $f$이므로, 그 적분을

$$\int_Mf=\sum_{p\in M}\epsilon(p)f(p)$$

으로 정의한다.

## 스토크스 정리

::: 정리 1 (Stokes)
$m\geq1$차원의 oriented manifold with boundary $M$과 compactly supported $(m-1)$-form $\omega$가 주어졌다 하자. $\partial M$에 induced orientation을 주고 $\iota:\partial M \rightarrow M$을 inclusion이라 하면, 다음의 식

$$\int_M\dd{\omega}=\int_{\partial M}\iota^\ast\omega$$

이 성립한다. 특히 $\partial M=\emptyset$이라면 $\int_M\dd{\omega}=0$이다.
:::
::: 증명
우선 partition of unity를 통해 주장을 국소적인 명제로 줄이자. $M$을 덮는 chart들 $(U_\alpha,x_\alpha)$와 이에 subordinate한 smooth partition of unity $(\phi_i)$를 택하면, $\supp\omega$가 compact이므로 $\omega=\sum_i\phi_i\omega$는 유한 합이다. 한편 $\sum_i\phi_i=1$로부터 $\sum_i\dd{\phi_i}=0$이므로

$$\sum_i\dd{(\phi_i\omega)}=\sum_i\bigl(\dd{\phi_i}\wedge\omega+\phi_i\dd{\omega}\bigr)=\dd{\omega}$$

이고, 양변이 모두 $\omega$에 대해 선형이므로 $\supp\omega$가 하나의 chart $(U,x)$에 들어가는 경우만 증명하면 충분하다. $m\geq2$라면 chart를 positively oriented로 택할 수 있다. ([§경계가 있는 다양체](/ko/math/manifolds/manifolds_with_boundary){: data-lid="oszsa" })

이제 $m\geq 2$라 하고, $V=x(U)\subseteq\mathbb{H}^m$ 위에서 $\eta=(x^{-1})^\ast\omega$를 좌표로 적자.

$$\eta=\sum_{i=1}^mf_i\dd{r}^1\wedge\cdots\wedge\widehat{\dd{r}^i}\wedge\cdots\wedge \dd{r}^m$$

여기서 $\widehat{\dd{r}^i}$는 해당 항을 생략한다는 뜻이고, $f_i$들은 compactly supported인 $C^\infty$ 함수들로 $V$ 바깥에서 $0$으로 확장한다. Exterior derivative를 계산하면 $\dd{r}^j\wedge \dd{r}^1\wedge\cdots\wedge\widehat{\dd{r}^i}\wedge\cdots\wedge \dd{r}^m$은 $j=i$가 아니면 $0$이고 $j=i$일 때 $(-1)^{i-1}\dd{r}^1\wedge\cdots\wedge \dd{r}^m$이므로

$$\dd{\eta}=\sum_{i=1}^m(-1)^{i-1}\frac{\partial f_i}{\partial r^i}\dd{r}^1\wedge\cdots\wedge \dd{r}^m$$

이다. 따라서

$$\int_M\dd{\omega}=\int_{\mathbb{H}^m}\dd{\eta}=\sum_{i=1}^m(-1)^{i-1}\int_{\mathbb{H}^m}\frac{\partial f_i}{\partial r^i}\dd{r}^1\cdots \dd{r}^m$$

이다. $i<m$인 항들은 $r^i$에 대한 적분을 가장 안쪽에서 수행하면, $f_i$가 compact support를 가지므로 미적분학의 기본정리에 의하여

$$\int_{-\infty}^\infty\frac{\partial f_i}{\partial r^i}\dd{r}^i=0$$

이 되어 사라진다. $i=m$인 항은 $r^m$에 대한 적분을 가장 안쪽에서 수행하면

$$\int_0^\infty\frac{\partial f_m}{\partial r^m}\dd{r}^m=-f_m(r',0)$$

이므로, $r'=(r^1,\ldots,r^{m-1})$에 대하여

$$\int_M\dd{\omega}=(-1)^{m-1}\int_{\mathbb{R}^{m-1}}\bigl(-f_m(r',0)\bigr)\dd{r}'=(-1)^m\int_{\mathbb{R}^{m-1}}f_m(r',0)\dd{r}'$$

을 얻는다.

{% diagram Math/Manifolds/Stokes_Theorem-1.svg width="23.66em" alt="m=2일 때 스토크스 정리의 증명: supp η를 가로지르는 수평선 위의 적분은 양 끝이 supp η 밖이라 0이고, 수직선 위의 적분은 아래 끝이 ∂H^2에 닿아 경계항 −f_2(r^1,0)만 남는다" %}

특히 $U$가 $\partial M$과 만나지 않는다면 $f_m(r',0)=0$이므로 $\int_M\dd{\omega}=0$이고, 이 경우 $\iota^\ast\omega=0$이므로 주장이 성립한다.

이제 boundary 쪽을 계산하자. Inclusion $\partial\mathbb{H}^m\hookrightarrow\mathbb{H}^m$을 따라 pullback하면 $r^m$이 상수함수 $0$이 되므로 $\dd{r}^m$은 $0$으로 당겨지고, 따라서 $i<m$인 항들이 모두 사라져

$$\iota^\ast\eta=f_m(r',0)\dd{r}^1\wedge\cdots\wedge \dd{r}^{m-1}$$

이다. 그런데 [§경계가 있는 다양체, ⁋정의 9](/ko/math/manifolds/manifolds_with_boundary#def9){: data-lid="ugqko" }의 induced orientation은 제한된 chart $(r^1,\ldots,r^{m-1})$이 주는 orientation의 $(-1)^m$배이므로

$$\int_{\partial M}\iota^\ast\omega=(-1)^m\int_{\mathbb{R}^{m-1}}f_m(r',0)\dd{r}'$$

이 되어 두 값이 일치한다.

마지막으로 $m=1$인 경우를 살펴보자. $\omega$는 compactly supported function $f$이고, $\supp f$가 chart $(U,x)$에 들어간다고 하자. Chart의 부호를 $\epsilon=\pm1$이라 하면 적분의 정의에 의해

$$\int_M\dd{f}=\epsilon\int_{x(U)}\dd{\bigl((x^{-1})^\ast f\bigr)}$$

이다. 만일 $x(U)$가 $\partial\mathbb{H}^1$과 만나지 않으면 위에서와 같이 기본정리에 의해 양변이 모두 $0$이다. $x(U)$가 경계점 $0$을 포함하면, $g=(x^{-1})^\ast f$에 대하여

$$\int_0^\infty g'(t)\dd{t}=-g(0)=-f(p)$$

이다. 여기서 $p=x^{-1}(0)\in\partial M$이다. 즉 $\int_M\dd{f}=-\epsilon f(p)$이다. 한편 chart $x$에 대하여 inward 벡터는 $\partial/\partial x$이므로 outward vector $-\partial/\partial x$가 positively oriented인 것은 $\epsilon=-1$인 것과 동치이고, 따라서 [§경계가 있는 다양체, ⁋정의 9](/ko/math/manifolds/manifolds_with_boundary#def9){: data-lid="3af10" }에 의해 $p$의 부호는 $\epsilon(p)=-\epsilon$이다. 그럼

$$\int_{\partial M}\iota^\ast\omega=\epsilon(p)f(p)=-\epsilon f(p)=\int_M\dd{f}$$

가 되어 주장이 성립한다.
:::

위의 증명을 한 문장으로 줄이자면, Stokes 정리는 본질적으로 미적분학의 기본정리에 partition of unity를 묻힌 것이다. 정리의 형태에서 바로 읽을 수 있는 중요한 특수한 경우는 boundary가 없는 경우이다.

::: 따름정리 2
Boundary가 없는 oriented manifold $M$ 위의 compactly supported $(m-1)$-form $\omega$에 대하여 $\int_M\dd{\omega}=0$이다. 특히 $M$이 compact라면, $M$ 위의 임의의 exact $m$-form의 적분은 $0$이다.
:::
::: 증명
[정리 1](#thm1){: data-lid="m5y7o" }에서 $\partial M=\emptyset$인 경우이다. $M$이 compact라면 임의의 differential form이 compactly supported이므로 둘째 주장이 따라나온다.
:::

::: 예시 3
$M=[0,1]$에 표준적인 orientation, 즉 $\interior M=(0,1)$에 $\mathbb{R}$의 표준 orientation을 주자. [§경계가 있는 다양체, ⁋예시 5](/ko/math/manifolds/manifolds_with_boundary#ex5){: data-lid="mtvjx" }에서 살펴본 것과 같이 $\partial M=\{0,1\}$이고, 점 $1$에서는 outward vector $\partial/\partial t$가 positively oriented이므로 $\epsilon(1)=+1$, 점 $0$에서는 outward 벡터가 $-\partial/\partial t$이므로 $\epsilon(0)=-1$이다. 따라서 임의의 $C^\infty$ 함수 $f$에 대하여 [정리 1](#thm1){: data-lid="ez58u" }은

$$\int_{[0,1]}\dd{f}=f(1)-f(0)$$

이 되어 미적분학의 기본정리를 복원한다.
:::

::: 참고 4
미적분학에서 다루는 Green 정리, divergence 정리, 고전적인 Stokes 정리는 모두 [정리 1](#thm1){: data-lid="rz61c" }의 특수한 경우이다. 가령 $\mathbb{R}^2$의 (boundary가 smooth한) bounded domain $D$와 $1$-form $\omega=P\dd{x}+Q\dd{y}$에 대하여 $\dd{\omega}=(\partial Q/\partial x-\partial P/\partial y)\dd{x}\wedge \dd{y}$이므로 [정리 1](#thm1){: data-lid="rhctz" }은 Green 정리가 된다. 이들 고전적 정리들에서 등장하는 반시계 방향이나 바깥쪽 법선 같은 조건들이 정확히 induced orientation의 내용이다.
:::

---

**참고문헌**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
