---
title: "Linear system과 사영공간으로의 사상"
description: "Divisor D에 의해 극이 제한된 유리형함수들의 공간 L(D)의 차원을 살펴본다. Base point가 없는 linear system과 projective space로의 holomorphic map 사이의 대응을 보이고, 이 map이 embedding일 조건을 L(D)의 차원으로 나타낸다."
excerpt: "L(D)의 차원, base point, projective space로의 holomorphic map과 embedding 판정"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/linear_systems
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 8

published: false

---

[§정칙사상과 Riemann–Hurwitz 공식, ⁋명제 2](/ko/math/riemann_surfaces/holomorphic_maps#prop2){: data-lid="30bvk" }에 의하면 유리형함수는 $\mathbb{P}^1$로의 holomorphic map과 같은 것이다. 이 글에서는 여러 개의 유리형함수를 함께 사용하여 $\mathbb{P}^n$으로의 holomorphic map을 만든다. 이를 위해서는 유리형함수들을 하나씩 다루기보다 유한차원 벡터공간으로 묶어 다루는 것이 편리한데, 이러한 벡터공간을 주는 것이 [§리만 곡면의 divisor](/ko/math/riemann_surfaces/divisors){: data-lid="hr07x" }에서 정의한 divisor이다.

## 공간 $L(D)$

::: 정의 1
Compact Riemann surface $X$ 위의 divisor $D$에 대하여

$$L(D)=\{f\in\mathcal{M}(X)\mid \text{$f=0$이거나 $\divisor(f)+D\geq 0$}\}$$

으로 정의하고, $\ell(D)=\dim_\mathbb{C}L(D)$로 적는다.
:::

즉 $f\in L(D)$라는 것은 모든 $p\in X$에 대하여 $\ord_p(f)\geq -D(p)$인 것이다. $D(p)>0$이라면 이는 $p$에서 order가 $D(p)$ 이하인 극을 허용한다는 것이고, $D(p)<0$이라면 $p$에서 order가 $-D(p)$ 이상인 zero를 요구한다는 것이다. [§유리형함수, ⁋명제 3](/ko/math/riemann_surfaces/meromorphic_functions#prop3){: data-lid="128u8" }에 의하여 $L(D)$는 $\mathcal{M}(X)$의 부분공간이다. $\ell(D)$는 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋정의 1](/ko/math/algebraic_varieties/riemann_roch_theorem#def1){: data-lid="2yxjx" }의 Riemann–Roch dimension에 해당한다.

::: 명제 2
Compact Riemann surface $X$ 위의 divisor들에 대하여 다음이 성립한다.

1. $D_1\leq D_2$라면 $L(D_1)\subseteq L(D_2)$이다. 또 $L(0)=\mathbb{C}$이다.
2. $D_1-D_2=\divisor(h)$라면 $f\mapsto hf$는 isomorphism $L(D_1)\cong L(D_2)$이다. 특히 $\ell(D)$는 $D$의 linear equivalence class에만 의존한다.
3. $\deg D<0$이라면 $L(D)=0$이다. $\deg D=0$이라면 $D\sim 0$일 때 $\ell(D)=1$이고 그렇지 않을 때 $\ell(D)=0$이다.
4. 임의의 $p\in X$에 대하여 $L(D-p)$는 $L(D)$와 같거나 codimension이 $1$인 부분공간이다. 따라서 $\deg D\geq -1$이라면 $\ell(D)\leq\deg D+1$이고, 특히 $L(D)$는 항상 유한차원이다.
:::
::: 증명
1. 첫째 주장은 자명하다. $L(0)$은 $X$ 위의 holomorphic function들의 공간이므로 $\mathbb{C}$이다. ([\[복소기하학\] §복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="lcwca" })

2. $0$이 아닌 $f$에 대하여 $\divisor(hf)+D_2=\divisor(f)+D_1$이므로 $f\in L(D_1)$과 $hf\in L(D_2)$는 동치이고, inverse는 $h^{-1}$을 곱하는 것이다.

3. $0$이 아닌 $f\in L(D)$가 존재한다면 $\divisor(f)+D$는 effective divisor이고 그 degree는 $\deg D$이므로 $\deg D\geq 0$이다. 만일 $\deg D=0$이라면 $\divisor(f)+D=0$이므로 $D=\divisor(f^{-1})\sim 0$이고, 거꾸로 $D\sim 0$이라면 둘째 결과에 의하여 $\ell(D)=\ell(0)=1$이다.

4. $p$를 중심으로 하는 local coordinate $z$를 택하고, $f\in L(D)$를 $f$의 Laurent series의 $z^{-D(p)}$의 계수로 보내는 선형사상 $L(D)\rightarrow\mathbb{C}$를 생각하자. 이 map의 kernel은 정확히 $L(D-p)$이므로 첫째 주장이 성립한다. 이제 $\deg D=n\geq -1$이라 하면 $\deg(D-(n+1)p)=-1$이므로 셋째 결과에 의하여 $L(D-(n+1)p)=0$이고, $L(D)$는 이로부터 $p$를 하나씩 더하여 얻어지므로 그 차원은 $n+1$ 이하이다.
:::

같은 방식으로 meromorphic 1-form의 극을 제한할 수도 있다. $X$ 위의 divisor $D$에 대하여, $\omega=0$이거나 $\divisor(\omega)+D\geq 0$을 만족하는 $\omega\in\mathcal{M}^1(X)$들의 공간을 $L^{(1)}(D)$로 적자. 그럼 $L^{(1)}(0)=\Omega^1(X)$이다. $0$이 아닌 meromorphic 1-form $\omega_0$이 존재할 때 $K=\divisor(\omega_0)$이라 하면, [§미분형식과 유수정리, ⁋명제 2](/ko/math/riemann_surfaces/differential_forms#prop2){: data-lid="rwxvl" }와 $\divisor(h\omega_0)=\divisor(h)+K$로부터 isomorphism

$$L(D+K)\cong L^{(1)}(D);\qquad h\mapsto h\omega_0\tag{1}$$

을 얻는다. 특히 $\ell(K)=\dim\Omega^1(X)$이다.

[명제 2](#prop2){: data-lid="nx53k" }의 넷째 결과의 상한은 $\mathbb{P}^1$에서 얻어진다. [§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="bir1j" }에 의하여 $\mathbb{P}^1$ 위의 degree $n$인 divisor는 모두 $n(\infty)$와 linearly equivalent하고, $n\geq 0$일 때 $L(n(\infty))$는 $\mathbb{C}$에서 극을 갖지 않고 $\infty$에서 order가 $n$ 이하인 극을 갖는 유리함수, 즉 degree가 $n$ 이하인 polynomial들의 공간이므로 $\ell(n(\infty))=n+1$이다. 거꾸로 $\deg D\geq 1$일 때 이 상한은 $\mathbb{P}^1$에서만 얻어진다.

::: 명제 3
Compact Riemann surface $X$ 위에 $\deg D\geq 1$이고 $\ell(D)=\deg D+1$인 divisor $D$가 존재한다면 $X\cong\mathbb{P}^1$이다.
:::
::: 증명
$n=\deg D$라 하고 점 $p$를 택하여 $E=D-(n-1)p$라 하자. [명제 2](#prop2){: data-lid="ro0xf" }의 넷째 결과에 의하여 $\ell(D)\leq\ell(E)+(n-1)$이므로 $\ell(E)\geq 2$이다. $0$이 아닌 $f\in L(E)$를 택하면 $\divisor(f)+E$는 degree가 $1$인 effective divisor이므로 어떤 점 $q$이고, $E\sim q$이므로 $\ell(q)\geq 2$이다. 즉 $L(q)$는 상수가 아닌 유리형함수를 포함하며, 이는 $q$에서 단순극을 갖고 다른 극을 갖지 않는다. 이제 [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="9ob7g" }을 적용하면 된다.
:::

따라서 $X\not\cong\mathbb{P}^1$이고 $\deg D\geq 1$이라면 $\ell(D)\leq\deg D$이다. 복소토러스는 이 상한이 항상 얻어지는 경우이다.

::: 예시 4
$X=\mathbb{C}/\Lambda$라 하자. $\deg D=n\geq 1$이라면 $\ell(D)=n$임을 보이자. $X$의 genus는 $1$이므로 $X\not\cong\mathbb{P}^1$이고, 따라서 $\ell(D)\leq n$이다. 반대방향의 부등식은 $n$에 대한 귀납법으로 보인다. [§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="brwns" }의 homomorphism $A:\Div(X)\rightarrow X$를 사용하면, $D$는 degree가 $n$이고 $A$의 값이 같은 임의의 divisor와 linearly equivalent하다.

$n=1$이라면 $D\sim(A(D))$이고 상수함수가 $L((A(D)))$에 속하므로 $\ell(D)\geq 1$이다. $n\geq 2$라 하고 점 $p$를 고정하자. $\sum p_i=A(D)$를 만족하면서 어느 것도 $p$가 아닌 점들 $p_1,\ldots,p_n$을 택할 수 있다. 실제로 $p_1,\ldots,p_{n-1}$을 $p$와 다르게, 그리고 $p_n=A(D)-\sum_{i<n}p_i$ 또한 $p$와 다르게 잡으면 된다. 그럼 $D\sim\sum(p_i)$이므로 $\divisor(f)+D=\sum(p_i)$를 만족하는 $f\in L(D)$가 존재하고, $\ord_p(f)=-D(p)$이므로 $f\not\in L(D-p)$이다. 따라서 귀납적 가정에 의하여 $\ell(D)\geq\ell(D-p)+1=n$이다.
:::

Genus가 더 커지면 $\ell(D)$는 일반적으로 $\deg D$만으로 결정되지 않는다. 다음 예시에서는 한 점 $p$의 배수들에 대하여 $\ell(kp)$를 계산한다.

::: 예시 5
$g\geq 1$이라 하고, $\y^2=h(\x)$가 정의하는 genus $g$의 compact Riemann surface $X$와 $h(e)=0$인 점 $p=(e,0)$을 생각하자. $L(kp)$는 $p$에서만 order가 $k$ 이하인 극을 갖는 유리형함수들의 공간이다. [§미분형식과 유수정리, ⁋예시 9](/ko/math/riemann_surfaces/differential_forms#ex9){: data-lid="litww" }에서 $p$에서만 극을 갖는 유리형함수의 극의 order로 가능한 양의 정수는 정확히 $1,3,\ldots,2g-1$을 제외한 것들임을 보였다. 가능한 order마다 이를 극의 order로 갖는 함수를 하나씩 택하면, order가 서로 다르므로 이들은 일차독립이다. 또 $L(kp)$의 임의의 원소에서 이들의 적당한 상수배를 차례로 빼면 극의 order를 계속 줄일 수 있으므로, 이들 중 극의 order가 $k$ 이하인 것들과 상수함수 $1$은 $L(kp)$의 basis이다. 따라서

$$\ell(kp)=\begin{cases}\lfloor k/2\rfloor+1&0\leq k\leq 2g\\ k-g+1&k\geq 2g\end{cases}$$

이다. 더 구체적으로

$$u=\frac{1}{x-e},\qquad v=\frac{y}{(x-e)^{g+1}}$$

이라 하면 $\ord_p(u)=-2$, $\ord_p(v)=-(2g+1)$이고 $u,v$는 다른 극을 갖지 않으므로

$$L(2gp)=\span\{1,u,\ldots,u^g\},\qquad L((2g+1)p)=\span\{1,u,\ldots,u^g,v\}$$

이다.
:::

## Linear system과 base point

$L(D)$의 $0$이 아닌 원소 $f$는 $D$와 linearly equivalent한 effective divisor $\divisor(f)+D$를 준다. 거꾸로 $E\geq 0$이고 $E\sim D$라면 $E-D=\divisor(f)$를 만족하는 $f$는 $L(D)$에 속하며, [§리만 곡면의 divisor, ⁋명제 3](/ko/math/riemann_surfaces/divisors#prop3){: data-lid="g3rop" }에 의하여 $f$는 상수배를 제외하고 유일하다. 따라서

$$\lvert D\rvert=\{E\in\Div(X)\mid \text{$E\geq 0$이고 $E\sim D$}\}$$

라 하면 $[f]\mapsto\divisor(f)+D$는 전단사 $\mathbb{P}(L(D))\rightarrow\lvert D\rvert$를 정의한다. 이는 [\[대수다양체\] §선형계, ⁋정의 2](/ko/math/algebraic_varieties/linear_systems#def2){: data-lid="32ote" }의 complete linear system을 divisor로 나타낸 것이다.

::: 정의 6
Compact Riemann surface $X$ 위의 divisor $D$에 대하여 $\lvert D\rvert$를 $D$의 *complete linear system*이라 부른다. $0$이 아닌 부분공간 $V\subseteq L(D)$에 대하여

$$Q=\{\divisor(f)+D\mid f\in V\setminus\{0\}\}\subseteq\lvert D\rvert$$

꼴의 집합을 *linear system*이라 부르고, 그 *차원<sub>dimension</sub>*을 $\dim V-1$로 정의한다. 점 $p$가 모든 $E\in Q$에 대하여 $E(p)\geq 1$을 만족할 때 $p$를 $Q$의 *base point*라 부르고, base point가 존재하지 않는 $Q$를 *basepoint-free*라 한다.
:::

$Q$의 원소들은 모두 linearly equivalent하므로 이들의 degree는 같다. $f\in V$에 대하여 $\divisor(f)+D$의 $p$에서의 계수가 $1$ 이상이라는 것은 $f\in L(D-p)$라는 것과 같으므로, 다음이 성립한다.

::: 명제 7
$V\subseteq L(D)$가 정의하는 linear system $Q$에 대하여, $p$가 $Q$의 base point인 것과 $V\subseteq L(D-p)$인 것이 동치이다. 특히 $\ell(D)\geq 1$일 때, $p$가 $\lvert D\rvert$의 base point인 것과 $\ell(D-p)=\ell(D)$인 것이 동치이고, $\lvert D\rvert$가 basepoint-free인 것은 모든 $p\in X$에 대하여 $\ell(D-p)=\ell(D)-1$인 것과 동치이다.
:::

가령 [예시 5](#ex5){: data-lid="ikpdh" }에서 $0\leq i\leq g-1$이라면 $\ell((2i+1)p)=\ell(2ip)$이므로 $p$는 $\lvert(2i+1)p\rvert$의 base point이다. 일반적으로 $Q$가 base point를 갖는다면, 각각의 점 $p$에서 $B(p)=\min_{E\in Q}E(p)$로 두어 effective divisor $B$를 정의할 수 있다. 그럼 $\{E-B\mid E\in Q\}$는 같은 $V\subseteq L(D-B)$가 정의하는 basepoint-free linear system이다. 즉 base point는 모든 원소에 공통으로 포함된 부분을 빼면 제거된다.

## Projective space로의 holomorphic map

$X$ 위의 유리형함수 $f_0,\ldots,f_n$ 중 적어도 하나가 $0$이 아니라 하자. 유한 개의 점을 제외하면 $f_i$들은 모두 holomorphic이고 공통의 zero를 갖지 않으므로 $p\mapsto[f_0(p):\cdots:f_n(p)]$가 정의된다. 나머지 점 $p$에서는 $p$를 중심으로 하는 local coordinate $z$와 $k=\min_i\ord_p(f_i)$에 대하여 $g_i=z^{-k}f_i$로 두면, $g_i$들은 $p$의 근방에서 holomorphic이고 $p$에서 공통의 zero를 갖지 않으며 $p$가 아닌 점에서는 $[g_0:\cdots:g_n]=[f_0:\cdots:f_n]$이다. 따라서 이는 $X$ 전체에서 정의된 holomorphic map으로 유일하게 확장되고, 이를 $[f_0:\cdots:f_n]:X\rightarrow\mathbb{P}^n$으로 적는다.

::: 명제 8
Compact Riemann surface $X$에서 $\mathbb{P}^n$으로의 임의의 holomorphic map $\varphi$는 적당한 $f_0,\ldots,f_n\in\mathcal{M}(X)$에 대하여 $[f_0:\cdots:f_n]$의 꼴이다. 또, $[f_0:\cdots:f_n]=[f_0':\cdots:f_n']$인 것은 $0$이 아닌 $h\in\mathcal{M}(X)$가 존재하여 모든 $i$에 대하여 $f_i'=hf_i$인 것과 동치이다.
:::
::: 증명
각각의 $p\in X$에 대하여, $\varphi(p)$의 homogeneous coordinate 중 $0$이 아닌 것으로 나누면 $p$의 근방에서 $\varphi=[g_0:\cdots:g_n]$이고 $g_i$들은 공통의 zero를 갖지 않는 holomorphic function이다. $g_i$를 다른 선택으로 바꾸면 모든 $g_i$에 zero를 갖지 않는 같은 holomorphic function이 곱해진다. 따라서 $g_i$가 $p$의 근방에서 항등적으로 $0$이라는 조건을 만족하는 $p$들의 집합은 잘 정의되며, 이 집합과 그 여집합은 모두 열린집합이다. $X$가 connected이므로 각각의 $i$에 대하여 $g_i$는 모든 $p$의 근방에서 항등적으로 $0$이거나, 모든 $p$의 근방에서 그렇지 않다. $g_i$들이 공통의 zero를 갖지 않으므로 후자를 만족하는 $i$가 존재하고, coordinate의 순서를 바꾸어 이를 $i=0$이라 하자. 그럼 $f_i=g_i/g_0$은 $g_i$들의 선택에 의존하지 않으므로 $X$ 위의 유리형함수이고 $\varphi=[f_0:\cdots:f_n]$이다.

둘째 주장에서 $f_i'=hf_i$라면 두 map이 같은 것은 자명하다. 거꾸로 두 map이 같다 하고 $f_0\neq 0$이라 하면, 유한 개의 점을 제외하고 $f_0\neq 0$이므로 $f_0'\neq 0$이고 $f_i/f_0=f_i'/f_0'$이다. 따라서 $h=f_0'/f_0$으로 두면 된다.
:::

$\varphi=[f_0:\cdots:f_n]$이라 하고, $H\subseteq\mathbb{P}^n$을 $\sum a_i\x_i=0$이 정의하는 hyperplane이라 하자. $\varphi(X)\not\subseteq H$라면 위와 같이 $p$의 근방에서 $\varphi=[g_0:\cdots:g_n]$이고 $g_i$들이 공통의 zero를 갖지 않는 holomorphic function일 때 $\ord_p(\sum a_ig_i)$는 $g_i$들의 선택에 의존하지 않는 음이 아닌 정수이다. 이를 이용하여 $X$ 위의 divisor $\varphi^\ast H$를 정의한다.

::: 정의 9
위의 상황에서, effective divisor

$$\varphi^\ast H=\sum_{p\in X}\ord_p\left(\sum_{i=0}^na_ig_i\right)\cdot p$$

를 $\varphi$의 $H$에 대한 *hyperplane divisor*라 부른다. $\varphi(X)$를 포함하는 hyperplane이 존재하지 않을 때 $\varphi$를 *nondegenerate*라 하고, 이 때 $\varphi$의 hyperplane divisor들의 집합을 $\lvert\varphi\rvert$로 적는다.
:::

$\varphi(p)\in H$인 것은 $\varphi^\ast H(p)\geq 1$인 것과 같다. $g_i=z^{-k}f_i$, $k=\min_i\ord_p(f_i)$로 두면

$$\varphi^\ast H=\divisor\left(\sum_{i=0}^na_if_i\right)+D_\varphi,\qquad D_\varphi=-\sum_{p\in X}\min_i\ord_p(f_i)\cdot p\tag{2}$$

를 얻는다. $n=1$이고 $H$가 점 $q\in\mathbb{P}^1$이라면 $\varphi^\ast H$는 [§리만 곡면의 divisor, ⁋정의 6](/ko/math/riemann_surfaces/divisors#def6){: data-lid="e5eh4" }의 pullback $\varphi^\ast q$와 같다. 또 $\varphi$가 nonsingular projective plane curve $X$의 $\mathbb{P}^2$로의 inclusion이라면 $\varphi^\ast H$는 직선 $H$의 intersection divisor이다.

::: 정리 10
Compact Riemann surface $X$와 $n\geq 1$에 대하여 다음이 성립한다.

1. Nondegenerate holomorphic map $\varphi:X\rightarrow\mathbb{P}^n$에 대하여 $\lvert\varphi\rvert$는 차원이 $n$인 basepoint-free linear system이다.
2. $X$ 위의 차원이 $n$인 임의의 basepoint-free linear system $Q$에 대하여, $\lvert\varphi\rvert=Q$를 만족하는 nondegenerate holomorphic map $\varphi:X\rightarrow\mathbb{P}^n$이 존재하며, 이는 $\mathbb{P}^n$의 projective linear transformation을 합성하는 것을 제외하고 유일하다.
:::
::: 증명
1. $\varphi=[f_0:\cdots:f_n]$이라 하자. $\varphi$가 nondegenerate이므로 $f_0,\ldots,f_n$은 일차독립이고, $f_i\in L(D_\varphi)$이다. 따라서 $V=\span\{f_0,\ldots,f_n\}$은 $L(D_\varphi)$의 $n+1$차원 부분공간이고, 식 (2)에 의하여 $\lvert\varphi\rvert$는 $V$가 정의하는 linear system이다. 임의의 $p$에 대하여 $\varphi(p)$를 지나지 않는 hyperplane $H$가 존재하고 이 때 $\varphi^\ast H(p)=0$이므로 $p$는 base point가 아니다.

2. $Q$가 $n+1$차원 부분공간 $V\subseteq L(D)$에 의해 정의된다 하고, $V$의 basis $f_0,\ldots,f_n$을 택하여 $\varphi=[f_0:\cdots:f_n]$이라 하자. $f_i$들이 일차독립이므로 $\varphi$는 nondegenerate이다. 임의의 $p$에 대하여 $\min_i\ord_p(f_i)\geq -D(p)$이고, 만일 부등호가 진부등호라면 모든 $f\in V$에 대하여 $\ord_p(f)\geq -D(p)+1$이므로 $p$가 $Q$의 base point가 되어 모순이다. 따라서 $D_\varphi=D$이고 식 (2)에 의하여 $\lvert\varphi\rvert=Q$이다.

    유일성을 보이기 위해 $\varphi'=[f_0':\cdots:f_n']$ 또한 $\lvert\varphi'\rvert=Q$를 만족한다 하자. $D_{\varphi'}$과 $D$는 모두 $Q$의 원소들과 linearly equivalent하므로 $D_{\varphi'}-D=\divisor(h)$인 $h$가 존재한다. $f_i'$을 $hf_i'$으로 바꾸면 $\varphi'$은 변하지 않고 $D_{\varphi'}$은 $D_{\varphi'}-\divisor(h)=D$로 바뀌므로, 처음부터 $D_{\varphi'}=D$라 가정할 수 있다. 그럼 $V'=\span\{f_0',\ldots,f_n'\}\subseteq L(D)$와 $V$는 같은 집합 $Q\subseteq\lvert D\rvert$를 정의하고, $\mathbb{P}(L(D))\rightarrow\lvert D\rvert$는 전단사이므로 $V'=V$이다. 즉 $f_0',\ldots,f_n'$은 $V$의 또 다른 basis이고, 두 basis 사이의 invertible matrix가 정의하는 $\mathbb{P}^n$의 projective linear transformation을 $\varphi$에 합성하면 $\varphi'$을 얻는다.
:::

이제 $\ell(D)\geq 1$이고 $\lvert D\rvert$가 basepoint-free일 때, $L(D)$의 basis $f_0,\ldots,f_n$에 대하여 $\varphi_D=[f_0:\cdots:f_n]:X\rightarrow\mathbb{P}^{\ell(D)-1}$로 적자. $\varphi_D$의 모든 hyperplane divisor의 degree는 $\deg D$이다.

## Embedding의 판정

::: 정의 11
Compact Riemann surface $X$에서 $\mathbb{P}^n$으로의 holomorphic map $\varphi$가 *embedding*이라는 것은, $\varphi$가 단사이고 각각의 $p\in X$에서 $\varphi$를 local coordinate로 나타낸 함수의 derivative가 $0$이 아닌 것이다.
:::

$X$가 compact이고 $\mathbb{P}^n$이 Hausdorff이므로 embedding은 image로의 homeomorphism이고, 그 image는 $\mathbb{P}^n$의 복소차원 $1$의 부분다양체이다. $\varphi_D$가 embedding인지의 여부는 basis의 선택에 의존하지 않으며, 다음과 같이 $L(D)$의 차원만으로 판정된다.

::: 정리 12
$\ell(D)\geq 1$인 divisor $D$에 대하여 다음이 동치이다.

1. $\lvert D\rvert$는 basepoint-free이고 $\varphi_D$는 embedding이다.
2. $p=q$인 경우를 포함하여 임의의 $p,q\in X$에 대하여 $\ell(D-p-q)=\ell(D)-2$이다.
:::
::: 증명
둘째 조건이 성립한다면 [명제 2](#prop2){: data-lid="xzmmm" }의 넷째 결과에 의하여 $\ell(D-p)=\ell(D)-1$이므로, 어떤 경우든 $\lvert D\rvert$는 basepoint-free라 가정할 수 있다. 그럼 모든 $p$에 대하여 $\ell(D-p)=\ell(D)-1$이고, 따라서 다음 두 주장을 보이면 충분하다.

첫째로 $p\neq q$에 대하여 $\varphi_D(p)\neq\varphi_D(q)$인 것과 $L(D-p-q)\neq L(D-p)$인 것이 동치이다. $f=\sum a_if_i\in L(D)$에 대응하는 hyperplane이 $\varphi_D(p)$를 지나는 것은 $f\in L(D-p)$인 것과 같다. $\mathbb{P}^n$의 점은 그 점을 지나는 hyperplane들로 결정되므로, $\varphi_D(p)=\varphi_D(q)$인 것은 $L(D-p)=L(D-q)$인 것과 동치이다. $p\neq q$이므로 $L(D-p)\cap L(D-q)=L(D-p-q)$이고, $L(D-p)$와 $L(D-q)$의 차원은 같으므로 이는 $L(D-p)=L(D-p-q)$인 것과 동치이다.

둘째로 $p$에서 $\varphi_D$의 derivative가 $0$이 아닌 것과 $L(D-2p)\neq L(D-p)$인 것이 동치이다. $f_0\in L(D)\setminus L(D-p)$를 택하고 여기에 $L(D-p)$의 basis $f_1,\ldots,f_n$을 더하면 $L(D)$의 basis가 된다. 이 basis에 대하여 $\varphi_D$는 $p$의 근방에서 $\{x_0\neq 0\}\cong\mathbb{C}^n$으로의 map

$$\left(\frac{f_1}{f_0},\ldots,\frac{f_n}{f_0}\right)$$

으로 주어진다. $\ord_p(f_0)=-D(p)$이므로 $i\geq 1$에 대하여 $\ord_p(f_i/f_0)=\ord_p(f_i)+D(p)\geq 1$이고, 이 map의 $p$에서의 derivative가 $0$이 아닌 것은 어떤 $i\geq 1$에 대하여 $\ord_p(f_i)=-D(p)+1$인 것과 같다. 이는 $f_i\not\in L(D-2p)$인 $i\geq 1$이 존재한다는 것이다.
:::

이 조건을 만족하는 $D$를 *very ample*이라 부른다. 가령 $\mathbb{P}^1$에서 $\deg D=n\geq 1$이라면 $\ell(D-p-q)=n-1=\ell(D)-2$이므로 $D$는 very ample이고, $D=n(\infty)$에 대하여 $\varphi_D=[1:z:\cdots:z^n]$이다. [예시 4](#ex4){: data-lid="r3c98" }에 의하여 복소토러스에서는 $\deg D\geq 3$인 모든 $D$가 very ample이다. 반면 $\deg D=2$라면 $D\sim(p)+(q)$인 $p,q$에 대하여 $\ell(D-(p)-(q))=\ell(0)=1$이므로 이는 very ample이 아니고, 이 경우 $\varphi_D$는 degree $2$의 map $X\rightarrow\mathbb{P}^1$이다.

::: 예시 13
[예시 5](#ex5){: data-lid="ghood" }의 $X$, $p$, $u$, $v$를 생각하자. $\lvert 2gp\rvert$는 basepoint-free이고 $\varphi_{2gp}=[1:u:\cdots:u^g]$는 $u:X\rightarrow\mathbb{P}^1$을 지나므로, hyperelliptic involution으로 옮겨지는 두 점에서 같은 값을 갖는다. 따라서 $2gp$는 very ample이 아니다.

여기에 $p$를 한 번 더 더한 $D=(2g+1)p$를 생각하자. $\ell(D)=\ell(2gp)+1$이므로 $p$는 base point가 아니고, $q\neq p$인 점에서는 $1\in L(D)\setminus L(D-q)$이므로 $\lvert D\rvert$는 basepoint-free이다. 이제

$$\varphi_D=[1:u:\cdots:u^g:v]:X\rightarrow\mathbb{P}^{g+1}$$

이 embedding임을 보이자. $k(\x)=\x^{2g+2}h(e+1/\x)$라 하면 $h(e)=0$이므로 이는 degree $2g+1$의 polynomial이다. 또 이는 [§리만 곡면, ⁋명제 12](/ko/math/riemann_surfaces/riemann_surfaces#prop12){: data-lid="lilyu" }의 $h$에서 $k$를 만드는 과정을 $h(\x+e)$에 적용한 것이므로 multiple root를 갖지 않는다. $v^2=k(u)$이므로 $(u,v)$는 $X\setminus\{p\}$에서 nonsingular affine plane curve $C=\{\y^2=k(\x)\}$로의 holomorphic map을 정의한다. $u\neq 0$인 $C$의 점은 $x=e+1/u$, $y=v/u^{g+1}$인 $X_0$의 점 하나에서 얻어진다. $X\setminus X_0$의 근방에서 $z=1/x$, $w=y/x^{g+1}$이라 하면 $u=z/(1-ez)$, $v=w/(1-ez)^{g+1}$이므로, $z=0$인 점에서 $(u,v)=(0,w)$이다. 따라서 $u=0$인 $C$의 점, 즉 $v^2=k(0)$의 해들은 $X\setminus X_0$의 점과 일대일로 대응된다. 즉 $(u,v)$는 $X\setminus\{p\}$에서 $C$로의 전단사인 holomorphic map이고 따라서 biholomorphism이다. $C$의 각 점의 근방에서 $u$와 $v$ 중 하나는 local coordinate이므로, $\varphi_D$는 $X\setminus\{p\}$에서 단사이고 그 derivative는 $0$이 아니다. $p$에서는 $v$의 극의 order가 가장 크므로 $\varphi_D(p)=[0:\cdots:0:1]$이고, 다른 점의 image는 첫째 coordinate가 $0$이 아니므로 $\varphi_D(p)$와 다르다. 마지막으로 $\ord_p(u^g/v)=-2g+(2g+1)=1$이므로 $p$에서도 derivative는 $0$이 아니다.

따라서 $(2g+1)p$는 very ample이고, $X$는 $\mathbb{P}^{g+1}$의 부분다양체로 실현된다. [§리만 곡면, ⁋예시 9](/ko/math/riemann_surfaces/riemann_surfaces#ex9){: data-lid="n6vjd" }에서 살펴본 것과 같이 $g\geq 2$일 때 $\y^2=h(\x)$의 $\mathbb{P}^2$에서의 closure는 nonsingular가 아니었지만, 더 큰 projective space를 사용하면 $X$를 직접 넣을 수 있는 것이다.
:::

마지막으로 복소토러스에서 degree $3$인 divisor가 정의하는 embedding을 구체적으로 살펴보자.

::: 명제 14
임의의 복소토러스 $X=\mathbb{C}/\Lambda$에 대하여, multiple root를 갖지 않는 degree $3$의 polynomial $h(\x)$가 존재하여 $X$는 $\y^2=h(\x)$가 정의하는 compact Riemann surface와 biholomorphic하다.
:::
::: 증명
$X$의 점 $0$에 대하여 [예시 4](#ex4){: data-lid="vg5pk" }에서 $\ell((0))=1$, $\ell(2(0))=2$, $\ell(3(0))=3$이므로, $0$에서만 극을 갖고 그 order가 각각 $2$와 $3$인 유리형함수 $x$와 $y$가 존재한다. 다음의 $7$개의 함수

$$1,\quad x,\quad y,\quad x^2,\quad xy,\quad x^3,\quad y^2$$

는 모두 $L(6(0))$에 속하는데 $\ell(6(0))=6$이므로 이들은 일차종속이다. 이들의 $0$에서의 극의 order는 차례로 $0,2,3,4,5,6,6$이므로, 이들 사이의 자명하지 않은 관계식에서 $x^3$과 $y^2$의 계수는 모두 $0$이 아니다. 둘 중 하나의 계수가 $0$이라면 남은 함수들의 극의 order가 서로 다르므로 이들이 일차독립이 되기 때문이다. 따라서 $y^2$의 계수를 $1$로 하고, $y$를 $y+ax+b$ 꼴의 함수로 바꾸어 $xy$와 $y$의 항을 없애면 degree가 $3$인 polynomial $h$에 대하여 $y^2=h(x)$를 얻는다. 바꾼 $y$ 또한 $0$에서만 order $3$의 극을 갖는다.

$h$가 multiple root $e$를 갖는다면 $h(\x)=(\x-e)^2(a\x+b)$이고 $a\neq 0$이므로, $t=y/(x-e)$는 $t^2=ax+b$를 만족한다. 그럼 $t$는 $0$에서만 극을 갖고 그 order는 $1$이므로 [§유리형함수, ⁋따름정리 13](/ko/math/riemann_surfaces/meromorphic_functions#cor13){: data-lid="1137i" }에 모순이다.

이제 $\y^2=h(\x)$가 정의하는 compact Riemann surface를 $Y=Y_0\cup Y_\infty$라 하고 $\pi:Y\rightarrow\mathbb{P}^1$이라 하자. $X\setminus\{0\}$에서 $(x,y)$는 $Y_0$으로의 holomorphic map을 정의한다. $0$의 근방에서는 $1/x$와 $y/x^2$의 order가 각각 $2$와 $-3+4=1$이므로 이들은 holomorphic이고, 따라서 $(1/x,y/x^2)$은 $Y_\infty$로의 holomorphic map을 정의한다. 이들은 겹치는 부분에서 일치하므로 holomorphic map $\varphi:X\rightarrow Y$를 이룬다. $\pi\circ\varphi$는 유리형함수 $x$에 대응하는 map이므로 그 degree는 $2$이고, $\deg\pi=2$이다. 한편 [§리만 곡면의 divisor, ⁋명제 7](/ko/math/riemann_surfaces/divisors#prop7){: data-lid="23nrl" }과 중복도가 합성에 대하여 곱해진다는 것으로부터 $\deg(\pi\circ\varphi)=\deg\pi\cdot\deg\varphi$이므로 $\deg\varphi=1$이고, [§정칙사상과 Riemann–Hurwitz 공식, ⁋따름정리 10](/ko/math/riemann_surfaces/holomorphic_maps#cor10){: data-lid="popgx" }에 의하여 $\varphi$는 biholomorphism이다.
:::

증명의 $1,x,y$는 $L(3(0))$의 basis이므로 $\varphi_{3(0)}=[1:x:y]$이고, 그 image는 $\y^2=h(\x)$의 $\mathbb{P}^2$에서의 closure이다. 즉 모든 복소토러스는 degree $3$의 nonsingular projective plane curve로 실현된다. 이 때 $\varphi_{3(0)}$의 hyperplane divisor $(p)+(q)+(r)$은 $3(0)$과 linearly equivalent하므로, [§리만 곡면의 divisor, ⁋명제 4](/ko/math/riemann_surfaces/divisors#prop4){: data-lid="fq0dt" }에 의하여 $X$의 세 점 $p,q,r$이 중복을 고려하여 한 직선과 $X$의 교점인 것은 $X$의 덧셈에 대하여 $p+q+r=0$인 것과 동치이다. 다음 그림은 $\Lambda=\mathbb{Z}+\mathbb{Z}i$이고 $h(\x)=\x^3-\x$인 경우이다.

{% diagram Math/Riemann_Surfaces/Linear_Systems-1.svg width="31.48em" alt="복소토러스에서 p+q+r=0인 세 점과, embedding φ_{3(0)}에 의하여 한 직선 위에 놓이는 이들의 image" %}

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics 52, Springer, 1977.
