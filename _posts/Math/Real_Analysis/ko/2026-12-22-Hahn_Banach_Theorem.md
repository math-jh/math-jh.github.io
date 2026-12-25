---
title: "Hahn–Banach 정리"
description: "Sublinear functional에 의해 제한된 real linear functional의 extension을 Zorn's lemma로 증명하고, 이로부터 normed space 위의 복소판을 얻는다. 귀결로 dual space가 점을 분리함과 convex set의 분리를 다루고, Banach limit을 구성한다."
excerpt: "Hahn–Banach theorem의 실수판과 복소판, 점과 convex set의 분리, double dual"

categories: [Math / Real Analysis]
permalink: /ko/math/real_analysis/hahn_banach_theorem
sidebar: 
    nav: "real_analysis-ko"

date: 2026-12-22
weight: 10

published: false

---

Hilbert space $H$에서는 임의의 $y\in H$가 continuous linear functional $\langle y,-\rangle$을 정하므로 $H^\ast$에 충분히 많은 원소가 있다. 닫힌 부분공간 $M$ 위의 continuous linear functional $f$는 $M$으로의 정사영 $P$와 합성하여 같은 norm을 갖는 $f\circ P$로 확장된다. 일반적인 normed space에는 이러한 정사영이 없고, $V^\ast$에 $0$이 아닌 원소가 있는지조차 분명하지 않다. 이 글에서는 부분공간 위의 linear functional이 norm을 유지하며 전체 공간으로 확장됨을 증명하고 그 귀결을 살펴본다.

부분공간이 닫힌집합이 아니어도 되고, 전체 공간이 완비일 필요도 없다는 점에서 이 정리는 [§Banach 공간](/ko/math/real_analysis/banach_spaces){: data-lid="wt1aw" }의 정리들과 성격이 다르다. 증명에는 Baire category theorem 대신 Zorn's lemma를 쓴다.

## 실수판

$\lVert f\rVert\leq 1$인 linear functional $f$를 확장할 때 유지해야 할 것은 부등식 $f(x)\leq\lVert x\rVert$이다. 증명에는 이 우변의 성질 중 다음의 둘만이 쓰인다.

::: 정의 1
$\mathbb{R}$-벡터공간 $V$ 위의 함수 $p:V\rightarrow\mathbb{R}$이 모든 $x,y\in V$와 $t\geq 0$에 대하여

$$p(x+y)\leq p(x)+p(y),\qquad p(tx)=tp(x)$$

를 만족할 때 $p$를 *sublinear functional*이라 부른다.
:::

Norm은 sublinear functional이지만, sublinear functional은 음수 값을 가질 수 있고 $p(-x)$와 $p(x)$가 다를 수도 있다. 모든 linear functional도 sublinear functional이다. $F$가 linear functional이고 $F\leq p$이면 $-F(x)=F(-x)\leq p(-x)$이므로

$$-p(-x)\leq F(x)\leq p(x)\tag{1}$$

이다.

::: 정리 2 (Hahn–Banach theorem)
$p$가 $\mathbb{R}$-벡터공간 $V$ 위의 sublinear functional이고, $f:M\rightarrow\mathbb{R}$이 $V$의 부분공간 $M$ 위의 linear functional이며 모든 $x\in M$에 대하여 $f(x)\leq p(x)$라 하자. 그럼 $F\vert_M=f$이고 모든 $x\in V$에 대하여 $F(x)\leq p(x)$인 linear functional $F:V\rightarrow\mathbb{R}$이 존재한다.
:::
::: 증명
먼저 $M\neq V$일 때 $f$를 한 차원 더 큰 부분공간으로 확장하자. $x_0\in V\setminus M$을 택하고 $M_1=\{x+tx_0\mid x\in M, t\in\mathbb{R}\}$이라 하자. $M_1$의 원소를 $x+tx_0$의 꼴로 쓰는 방법은 유일하므로, 임의의 $\alpha\in\mathbb{R}$에 대하여 $f_1(x+tx_0)=f(x)+t\alpha$는 $f$를 확장하는 $M_1$ 위의 linear functional이다. $f_1\leq p$가 되도록 $\alpha$를 택할 수 있음을 보이자. $x,y\in M$이면

$$f(x)+f(y)=f(x+y)\leq p(x-x_0+y+x_0)\leq p(x-x_0)+p(y+x_0)$$

이므로

$$f(x)-p(x-x_0)\leq p(y+x_0)-f(y)$$

이다. 좌변의 $x\in M$에 대한 supremum을 $\alpha$라 하면, $\alpha$는 유한하고 모든 $x,y\in M$에 대하여

$$f(x)-\alpha\leq p(x-x_0),\qquad f(y)+\alpha\leq p(y+x_0)$$

이다. $t>0$일 때 두 부등식의 $x,y$에 각각 $t^{-1}x$를 대입하고 $t$를 곱하면 $f(x)-t\alpha\leq p(x-tx_0)$과 $f(x)+t\alpha\leq p(x+tx_0)$을 얻는다. 따라서 $M_1$에서 $f_1\leq p$이다.

이제 $f$를 확장하는 linear functional $g:N\rightarrow\mathbb{R}$이면서 $N$이 $M$을 포함하는 $V$의 부분공간이고 $N$에서 $g\leq p$인 순서쌍 $(N,g)$들의 모임을 $\mathcal{P}$라 하자. $N\subseteq N'$이고 $g'\vert_N=g$일 때 $(N,g)\leq(N',g')$으로 정의하면 $\mathcal{P}$는 ordered set이고, $(M,f)\in\mathcal{P}$이므로 공집합이 아니다. $\mathcal{C}$가 $\mathcal{P}$의 공집합이 아닌 totally ordered subset이면, $\mathcal{C}$에 속하는 $(N,g)$들의 $N$의 합집합 $\tilde{N}$은 부분공간이다. $\tilde{N}$의 임의의 두 원소는 $\mathcal{C}$의 어떤 한 원소 $(N,g)$의 $N$에 함께 속하기 때문이다. 또 $x\in N$일 때 $\tilde{g}(x)=g(x)$로 두면 $\tilde{g}$는 $(N,g)$의 선택에 의존하지 않고, 같은 이유로 $\tilde{g}$는 linear functional이며 $\tilde{g}\leq p$이다. 따라서 $(\tilde{N},\tilde{g})$는 $\mathcal{C}$의 upper bound이다. [\[집합론\] §선택공리, ⁋정리 4](/ko/math/set_theory/axiom_of_choice#thm4){: data-lid="5jmo6" }에 의해 $\mathcal{P}$는 maximal element $(N,F)$를 갖는다. $N\neq V$라면 첫 단계를 $(N,F)$에 적용하여 더 큰 $\mathcal{P}$의 원소를 얻으므로 모순이고, 따라서 $N=V$이다.
:::

첫 단계의 $\alpha$는 $\sup_{x\in M}(f(x)-p(x-x_0))$과 $\inf_{y\in M}(p(y+x_0)-f(y))$ 사이의 어떤 값이라도 좋으므로, extension은 일반적으로 유일하지 않다.

::: 예시 3
$\mathbb{R}^2$에 norm $\lVert(x,y)\rVert_1=\lvert x\rvert+\lvert y\rvert$를 주고 $M=\{(x,0)\mid x\in\mathbb{R}\}$ 위에서 $f(x,0)=x$라 하자. $f$의 extension은 $F_c(x,y)=x+cy$의 꼴이고, $\lvert c\rvert\leq 1$이면 $\lvert F_c(x,y)\rvert\leq\lVert(x,y)\rVert_1$이다. 거꾸로 $\lvert F_c(0,1)\rvert=\lvert c\rvert$이므로 $f$와 같은 norm $1$을 갖는 extension은 $\lvert c\rvert\leq 1$인 $F_c$ 전체이다. $\mathbb{R}^2$에 dot product에서 얻어지는 norm을 주면 $F_c$의 norm은 $\sqrt{1+c^2}$이므로 norm을 유지하는 extension은 $F_0$뿐이다. 어느 경우이든 $F_c$의 norm이 $1$ 이하인 것은 직선 $F_c=1$이 unit ball의 interior와 만나지 않는 것과 같다.

{% diagram Math/Real_Analysis/Hahn_Banach_Theorem-1.svg width="42.84em" alt="두 norm의 unit ball과 (1, 0)을 지나는 직선 F_c = 1" %}
:::

[정리 2](#thm2){: data-lid="70jtk" }에서 norm이 아닌 sublinear functional을 쓰면 bounded sequence에 극한과 비슷한 값을 줄 수 있다.

::: 예시 4 (Banach limit)
Real bounded sequence $x=(x_1,x_2,\ldots)$들의 벡터공간을 $V$라 하고

$$p(x)=\limsup_{n\rightarrow\infty}\frac{x_1+x_2+\cdots+x_n}{n}$$

이라 하자. $\limsup$의 성질에 의해 $p$는 sublinear functional이다. $M$을 수렴하는 수열들의 부분공간이라 하고 $f(x)=\lim_{n\rightarrow\infty}x_n$이라 하면, 수렴하는 수열의 처음 $n$개 항의 평균은 같은 극한으로 수렴하므로 $M$에서 $f=p$이다. [정리 2](#thm2){: data-lid="mve4v" }에 의해 $f$를 확장하고 $L\leq p$인 linear functional $L:V\rightarrow\mathbb{R}$이 존재한다. 식 (1)에 의해 모든 $x\in V$에 대하여

$$\liminf_{n\rightarrow\infty}\frac{x_1+\cdots+x_n}{n}\leq L(x)\leq\limsup_{n\rightarrow\infty}\frac{x_1+\cdots+x_n}{n}$$

이다. 특히 $\lvert L(x)\rvert\leq\sup_n\lvert x_n\rvert$이고, 모든 항이 음이 아니면 $L(x)\geq 0$이다. $Sx=(x_2,x_3,\ldots)$라 하면 $x-Sx$의 처음 $n$개 항의 평균은 $(x_1-x_{n+1})/n$이고 이는 $0$으로 수렴하므로 $L(Sx)=L(x)$이다. 가령 $x=(1,0,1,0,\ldots)$이면 평균의 극한이 $1/2$이므로 $L(x)=1/2$이다.

$L$은 어떤 $a\in\ell^1$에 대해서도 $L(x)=\sum_na_nx_n$의 꼴이 아니다. $k$번째 항만이 $1$이고 나머지가 $0$인 수열 $e_k$에 대하여 $L(e_k)=0$이므로 이러한 $a$는 $0$이어야 하지만, 모든 항이 $1$인 수열에서 $L$의 값은 $1$이기 때문이다.
:::

## 복소판

$\mathbb{C}$-벡터공간 $V$는 스칼라를 $\mathbb{R}$로 제한하면 $\mathbb{R}$-벡터공간이다. 이 $\mathbb{R}$-벡터공간 위의 linear functional $V\rightarrow\mathbb{R}$을 *real linear functional*이라 하고, $\mathbb{C}$-벡터공간으로서의 linear functional $V\rightarrow\mathbb{C}$를 이와 구별하여 *complex linear functional*이라 부르자.

::: 보조정리 5
$V$가 $\mathbb{C}$-벡터공간이라 하자.

1. $f$가 $V$ 위의 complex linear functional이고 $u$가 $f$의 실수부이면, $u$는 real linear functional이고 모든 $x\in V$에 대하여 $f(x)=u(x)-iu(ix)$이다.
2. $u$가 $V$ 위의 real linear functional이면 $f(x)=u(x)-iu(ix)$로 정의한 $f$는 complex linear functional이고, 그 실수부는 $u$이다.
3. $V$가 normed space이고 $f$와 $u$가 위와 같으면 $\sup_{\lVert x\rVert\leq 1}\lvert f(x)\rvert=\sup_{\lVert x\rVert\leq 1}\lvert u(x)\rvert$이다.
:::
::: 증명
1. $u$가 real linear functional인 것은 자명하다. 복소수 $z$의 허수부는 $iz$의 실수부에 $-1$을 곱한 것이므로, $z=f(x)$라 하면 $if(x)=f(ix)$에서 $f(x)=u(x)-iu(ix)$를 얻는다.
2. $f$가 덧셈과 실수배를 보존하는 것은 자명하고, $f(ix)=u(ix)-iu(-x)=i(u(x)-iu(ix))=if(x)$이다.
3. $\lvert u(x)\rvert\leq\lvert f(x)\rvert$이므로 우변은 좌변 이하이다. 거꾸로 $\lVert x\rVert\leq 1$이고 $f(x)\neq 0$이면 $\alpha=\overline{f(x)}/\lvert f(x)\rvert$에 대하여 $f(\alpha x)=\lvert f(x)\rvert$는 실수이므로 $\lvert f(x)\rvert=u(\alpha x)$이고, $\lVert\alpha x\rVert=\lVert x\rVert\leq 1$이다.
:::

::: 정리 6
$\mathbb{R}$ 또는 $\mathbb{C}$ 위의 normed space $V$의 부분공간 $M$과 $f\in M^\ast$에 대하여, $F\vert_M=f$이고 $\lVert F\rVert=\lVert f\rVert$인 $F\in V^\ast$가 존재한다.
:::
::: 증명
스칼라가 $\mathbb{R}$이면 $p(x)=\lVert f\rVert\lVert x\rVert$에 [정리 2](#thm2){: data-lid="r0zer" }를 적용한다. 식 (1)에 의해 $\lvert F(x)\rvert\leq\lVert f\rVert\lVert x\rVert$이므로 $\lVert F\rVert\leq\lVert f\rVert$이고, $F$는 $f$를 확장하므로 반대 부등식도 성립한다.

스칼라가 $\mathbb{C}$이면 $f$의 실수부 $u$를 위의 결과에 의해 $\lVert U\rVert=\lVert u\rVert$인 real linear functional $U:V\rightarrow\mathbb{R}$로 확장하고 $F(x)=U(x)-iU(ix)$라 하자. $x\in M$이면 $ix\in M$이므로 [보조정리 5](#lem5){: data-lid="jl1oi" }의 첫째 결과에 의해 $F(x)=f(x)$이다. 둘째와 셋째 결과에 의해 $F$는 complex linear functional이고 $\lVert F\rVert=\lVert U\rVert=\lVert u\rVert=\lVert f\rVert$이다.
:::

$V$가 Hilbert space이면 이러한 $F$는 유일하다. $f$를 $\cl(M)$으로 연속적으로 확장하여 $M$이 닫힌집합이라 하자. [§Hilbert 공간, ⁋정리 9](/ko/math/real_analysis/hilbert_spaces#thm9){: data-lid="7bgvr" }에 의해 $f=\langle y,-\rangle$인 $y\in M$과 $F=\langle z,-\rangle$인 $z\in V$가 존재하고, $F\vert_M=f$이므로 $z-y\in M^\perp$이다. 따라서 $\lVert F\rVert^2=\lVert z\rVert^2=\lVert y\rVert^2+\lVert z-y\rVert^2$이고, $\lVert F\rVert=\lVert f\rVert=\lVert y\rVert$이면 $z=y$이다.

## Dual space의 원소

앞으로 normed space의 스칼라는 $\mathbb{R}$ 또는 $\mathbb{C}$이다. [정리 6](#thm6){: data-lid="mf05j" }을 차원이 작은 부분공간에 적용하면 원하는 값을 갖는 $V^\ast$의 원소를 만들 수 있다.

::: 따름정리 7
$M$이 normed space $V$의 부분공간이고 $x_0\in V\setminus\cl(M)$이라 하자. $d=\inf_{x\in M}\lVert x_0-x\rVert$라 하면 $\lVert f\rVert=1$, $f\vert_M=0$, $f(x_0)=d$인 $f\in V^\ast$가 존재한다. 특히 $x\neq 0$인 임의의 $x\in V$에 대하여 $\lVert f\rVert=1$이고 $f(x)=\lVert x\rVert$인 $f\in V^\ast$가 존재한다.
:::
::: 증명
$x_0\notin\cl(M)$이므로 $d>0$이다. $M$과 $x_0$이 span하는 부분공간 $M_1$ 위에서 $f(x+\lambda x_0)=\lambda d$ ($x\in M$)로 정의하자. $\lambda\neq 0$이면 $-\lambda^{-1}x\in M$이므로

$$\lvert f(x+\lambda x_0)\rvert=\lvert\lambda\rvert d\leq\lvert\lambda\rvert\lVert x_0+\lambda^{-1}x\rVert=\lVert x+\lambda x_0\rVert$$

이고, 따라서 $\lVert f\rVert\leq 1$이다. 또 $\lVert x_0-x_n\rVert\rightarrow d$인 $x_n\in M$들을 택하면 $d=f(x_0-x_n)\leq\lVert f\rVert\lVert x_0-x_n\rVert$이므로 $\lVert f\rVert\geq 1$이다. 이제 [정리 6](#thm6){: data-lid="onide" }에 의해 $f$를 $V$로 확장하면 된다. 둘째 주장은 $M=\{0\}$인 경우이다.
:::

첫째 주장에 의해 $x_0\in\cl(M)$인 것은 $M$에서 $0$인 모든 $f\in V^\ast$가 $x_0$에서도 $0$인 것과 동치이다. 따라서 $M$이 $V$에서 dense임을 보이려면 $M$에서 $0$인 continuous linear functional이 $0$뿐임을 보이면 된다. 둘째 주장에 의하면 $V$의 서로 다른 두 점 $x,y$에 대하여 $f(x)\neq f(y)$인 $f\in V^\ast$가 존재하고,

$$\lVert x\rVert=\max\{\lvert f(x)\rvert\mid f\in V^\ast, \lVert f\rVert\leq 1\}\tag{2}$$

이다.

이제 $x\in V$에 대하여 $\iota(x):V^\ast\rightarrow\mathbb{C}$를 $\iota(x)(f)=f(x)$로 정의하자. (스칼라가 $\mathbb{R}$이면 공역은 $\mathbb{R}$이다.) $\lvert\iota(x)(f)\rvert\leq\lVert f\rVert\lVert x\rVert$이므로 $\iota(x)$는 $V^\ast$의 dual space $V^{\ast\ast}$의 원소이고, $V^{\ast\ast}$를 $V$의 *double dual*이라 부른다.

::: 정리 8
Normed space $V$에 대하여 다음이 성립한다.

1. $\iota:V\rightarrow V^{\ast\ast}$는 norm을 보존하는 선형사상이다.
2. $S\subseteq V$이고 모든 $f\in V^\ast$에 대하여 $\sup_{x\in S}\lvert f(x)\rvert<\infty$이면, $\sup_{x\in S}\lVert x\rVert<\infty$이다.
:::
::: 증명
1. $\iota$가 선형사상인 것은 자명하고, $\lVert\iota(x)\rVert=\lVert x\rVert$는 식 (2)이다.
2. [§Banach 공간, ⁋명제 2](/ko/math/real_analysis/banach_spaces#prop2){: data-lid="tcdau" }에 의해 $V^\ast$는 Banach space이다. 가정은 $V^\ast$ 위의 bounded linear map들의 모임 $\{\iota(x)\mid x\in S\}$가 각 점 $f$에서 bounded라는 것이므로, [§Banach 공간, ⁋정리 3](/ko/math/real_analysis/banach_spaces#thm3){: data-lid="a242n" }에 의해 $\sup_{x\in S}\lVert\iota(x)\rVert<\infty$이다. 첫째 결과에 의해 이는 결론과 같다.
:::

$V$가 유한차원이면 차원을 비교하여 $\iota$가 전단사임을 안다. 무한차원에서는 $\iota$가 전사가 아닐 수 있다.

::: 정의 9
Normed space $V$에 대하여 $\iota:V\rightarrow V^{\ast\ast}$가 전사일 때 $V$를 *reflexive*라 한다.
:::

$V^{\ast\ast}$는 Banach space이므로 reflexive인 normed space는 Banach space이다. 모든 Hilbert space $H$는 reflexive이다. $y\in H$에 대하여 $J(y)=\langle y,-\rangle$라 하면 [§Hilbert 공간, ⁋정리 9](/ko/math/real_analysis/hilbert_spaces#thm9){: data-lid="8bvtb" }에 의해 $J:H\rightarrow H^\ast$는 norm을 보존하는 전단사이고 $J(\lambda y)=\overline{\lambda}J(y)$이다. 따라서 $\varphi\in H^{\ast\ast}$에 대하여 $y\mapsto\overline{\varphi(J(y))}$는 $H$ 위의 continuous linear functional이고, 같은 정리에 의해 모든 $y$에 대하여 $\overline{\varphi(J(y))}=\langle x,y\rangle$인 $x\in H$가 존재한다. 그럼 $\varphi(J(y))=\langle y,x\rangle=J(y)(x)$이고, $H^\ast$의 모든 원소는 $J(y)$의 꼴이므로 $\varphi=\iota(x)$이다.

::: 예시 10
$\sum_n\lvert a_n\rvert<\infty$인 실수열들의 $\mathbb{R}$ 위의 Banach space $\ell^1$은 reflexive가 아니다. $f\in(\ell^1)^\ast$에 대하여 $b_n=f(e_n)$이라 하면 $\lvert b_n\rvert\leq\lVert f\rVert$이고, $a\in\ell^1$은 $\sum_{n\leq N}a_ne_n$들의 극한이므로 $f(a)=\sum_na_nb_n$이다. 거꾸로 임의의 bounded sequence $b$는 이 식에 의해 $(\ell^1)^\ast$의 원소를 정하고, 그 norm은 $\sup_n\lvert b_n\rvert$이다. 즉 $(\ell^1)^\ast$는 [예시 4](#ex4){: data-lid="123og" }의 $V$에 상한노름을 준 것이다. [예시 4](#ex4){: data-lid="hw2q0" }의 $L$은 $\lvert L(b)\rvert\leq\sup_n\lvert b_n\rvert$를 만족하므로 $(\ell^1)^{\ast\ast}$의 원소이지만, $L(b)=\sum_na_nb_n$인 $a\in\ell^1$은 존재하지 않으므로 $\iota$의 image에 속하지 않는다.
:::

## Convex set의 분리

Real linear functional $u\neq 0$과 $\gamma\in\mathbb{R}$에 대하여 $\{x\mid u(x)=\gamma\}$는 $V$를 $u<\gamma$인 부분과 $u\geq\gamma$인 부분으로 나눈다. 서로소인 두 convex set이 이러한 두 부분에 각각 포함되도록 할 수 있는지를 생각하자. $0$을 포함하는 convex set으로부터 sublinear functional을 만들면 이 문제에도 [정리 2](#thm2){: data-lid="5lj0a" }를 적용할 수 있다.

::: 정리 11
$A,B$가 normed space $V$의 서로소이고 공집합이 아닌 convex set이라 하자.

1. $A$가 열린집합이면, 모든 $a\in A$와 $b\in B$에 대하여 $\operatorname{Re}f(a)<\gamma\leq\operatorname{Re}f(b)$인 $f\in V^\ast$와 $\gamma\in\mathbb{R}$이 존재한다.
2. $A$가 compact이고 $B$가 닫힌집합이면, 모든 $a\in A$와 $b\in B$에 대하여 $\operatorname{Re}f(a)<\gamma_1<\gamma_2<\operatorname{Re}f(b)$인 $f\in V^\ast$와 $\gamma_1,\gamma_2\in\mathbb{R}$이 존재한다.
:::
::: 증명
1. 스칼라가 $\mathbb{C}$인 경우, $V$를 $\mathbb{R}$-벡터공간으로 보고 얻은 real linear functional $u$에 대하여 $f(x)=u(x)-iu(ix)$라 하면 [보조정리 5](#lem5){: data-lid="1rjfp" }에 의해 $f\in V^\ast$이고 $\operatorname{Re}f=u$이다. 따라서 스칼라가 $\mathbb{R}$이라 가정하여도 된다.

    $a_0\in A$와 $b_0\in B$를 고정하고 $x_0=b_0-a_0$, $C=\{a-b+x_0\mid a\in A, b\in B\}$라 하자. $C$는 convex set이고, $A$를 평행이동한 열린집합들의 합집합이므로 열린집합이며, $0=a_0-b_0+x_0\in C$이다. $A$와 $B$가 서로소이므로 $x_0\notin C$이다. $x\in V$에 대하여

    $$p(x)=\inf\{t>0\mid t^{-1}x\in C\}$$

    라 하자. $C$는 $0$을 중심으로 하고 반지름이 $r$인 열린공을 포함하므로 $0\leq p(x)\leq r^{-1}\lVert x\rVert$이다. $t\geq 0$에 대하여 $p(tx)=tp(x)$인 것은 정의에서 바로 나온다. $s^{-1}x\in C$이고 $t^{-1}y\in C$이면

    $$\frac{x+y}{s+t}=\frac{s}{s+t}s^{-1}x+\frac{t}{s+t}t^{-1}y\in C$$

    이므로 $p(x+y)\leq s+t$이고, $s,t$에 대한 infimum을 취하면 $p(x+y)\leq p(x)+p(y)$이다. 즉 $p$는 sublinear functional이다. $x\in C$이면 $C$가 열린집합이므로 충분히 작은 $\varepsilon>0$에 대하여 $(1+\varepsilon)x\in C$이고, 따라서 $p(x)<1$이다. 또 $p(x_0)\geq 1$이다. 그렇지 않다면 $t^{-1}x_0\in C$인 $t<1$이 존재하여 $x_0=t(t^{-1}x_0)+(1-t)0\in C$가 되기 때문이다.

    $x_0\neq 0$이므로 $\mathbb{R}x_0$ 위에서 $f(tx_0)=t$로 정의하자. $t\geq 0$이면 $t\leq tp(x_0)=p(tx_0)$이고 $t<0$이면 $t<0\leq p(tx_0)$이므로, [정리 2](#thm2){: data-lid="ixegv" }에 의해 $f$를 $V$ 위에서 $f\leq p$인 linear functional로 확장할 수 있다. 이 확장된 함수도 $f$로 적으면 식 (1)에 의해 $\lvert f(x)\rvert\leq r^{-1}\lVert x\rVert$이므로 $f\in V^\ast$이다. $a\in A$이고 $b\in B$이면

    $$f(a)-f(b)+1=f(a-b+x_0)\leq p(a-b+x_0)<1$$

    이므로 $f(a)<f(b)$이다. $\gamma=\sup_{a\in A}f(a)$라 하면 $\gamma\leq f(b)$이다. $A$가 열린집합이므로 각각의 $a\in A$에 대하여 $a+tx_0\in A$인 $t>0$이 존재하고, $f(a)<f(a)+t=f(a+tx_0)\leq\gamma$이다.

    {% diagram Math/Real_Analysis/Hahn_Banach_Theorem-2.svg width="36.10em" alt="A와 B를 나누는 f = γ, 그리고 C와 x_0을 나누는 f = 1" %}

2. $x\mapsto\inf_{b\in B}\lVert x-b\rVert$는 $V$ 위의 연속함수이고, $B$가 닫힌집합이므로 $A$ 위에서 양수이다. $A$가 compact이므로 그 최솟값 $d$는 양수이다. $A'=\{a+x\mid a\in A, \lVert x\rVert<d\}$는 convex set이고 열린집합이며 $B$와 서로소이므로, 첫째 결과에 의해 $A'$에서 $\operatorname{Re}f<\gamma$이고 $B$에서 $\operatorname{Re}f\geq\gamma$인 $f\in V^\ast$와 $\gamma$가 존재한다. $A$는 compact이므로 $\max_{a\in A}\operatorname{Re}f(a)<\gamma$이고, 이 최댓값과 $\gamma$ 사이에서 $\gamma_1<\gamma_2$를 택하면 된다.
:::

둘째 결과를 한 점 $A=\{a\}$에 적용하면, 공집합이 아닌 closed convex set $B$에 속하지 않는 점 $a$는 어떤 $f\in V^\ast$에 의해 $B$와 분리된다. 따라서 $B$는 $B$를 포함하는 $\{x\in V\mid\operatorname{Re}f(x)\geq\gamma\}$ 꼴의 집합들의 교집합이다.

::: 예시 12
[정리 11](#thm11){: data-lid="6k1w1" }에서 $B$가 한 점이더라도 $A$가 열린집합이거나 닫힌집합이라는 가정이 없으면 결론은 성립하지 않는다. 유한개의 항만이 $0$이 아닌 실수열들의 공간 $V$에 $\ell^2$의 norm을 주고, $0$이 아닌 마지막 항이 양수인 $x\in V$들의 집합을 $A$, $B=\{0\}$이라 하자. $A$는 convex set이고 $B$와 서로소이다. $f:V\rightarrow\mathbb{R}$이 linear functional이고 $A$에서 $f\geq 0$이라 하자. 임의의 $k$와 $c>0$에 대하여 $e_k\in A$이고 $e_{k+1}-ce_k\in A$이므로 $0\leq cf(e_k)\leq f(e_{k+1})$이고, $c$가 임의이므로 $f(e_k)=0$이다. 따라서 $f=0$이다. $A$에서 $f\leq 0$인 경우에는 $-f$에 같은 논증을 적용한다. 즉 $0$이 아닌 어떤 linear functional도 $A$와 $B$를 분리하지 않는다.
:::

---

**참고문헌**

**[Rud]** W. Rudin, *Real and complex analysis*, 3rd ed., McGraw-Hill, 1987.  
**[Con]** J.B. Conway, *A course in functional analysis*, 2nd ed., Springer, 1990.
