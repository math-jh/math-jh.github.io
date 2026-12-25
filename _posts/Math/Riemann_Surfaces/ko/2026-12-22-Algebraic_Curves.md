---
title: "Algebraic curve와 Laurent tail"
description: "유리형함수가 충분히 많은 compact Riemann surface인 algebraic curve를 정의하고, 이것이 projective space에 embedding을 갖는 것과 동치임을 보인다. 주어진 Laurent tail을 갖는 유리형함수가 존재하는지를 재는 공간 H^1(D)를 정의하고 유한차원임을 증명한다."
excerpt: "Algebraic curve의 정의, Laurent tail의 근사, 유리형함수들의 field, H^1(D)의 유한차원성"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/algebraic_curves
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 9

published: false

---

[§Linear system과 사영공간으로의 사상](/ko/math/riemann_surfaces/linear_systems){: data-lid="8lrf5" }에서는 $\ell(D)$의 상한을 얻었지만, 일반적인 compact Riemann surface에서 $\ell(D)$의 하한은 얻지 못했다. 이를 위해서는 유리형함수가 실제로 존재한다는 정보가 필요하기 때문이다. 이 글에서는 유리형함수가 충분히 많다는 것을 가정으로 삼아, 주어진 점들에서 원하는 극을 갖는 유리형함수를 만드는 데에 유한 개의 obstruction만이 있다는 것을 보인다.

## Algebraic curve

::: 정의 1
Compact Riemann surface $X$가 다음 두 조건을 만족할 때 이를 *algebraic curve*라 부른다.

1. $\mathcal{M}(X)$는 $X$의 점을 분리한다. 즉, 서로 다른 임의의 $p,q\in X$에 대하여 $F_f(p)\neq F_f(q)$인 $f\in\mathcal{M}(X)$가 존재한다.
2. $\mathcal{M}(X)$는 $X$의 tangent vector를 분리한다. 즉, 임의의 $p\in X$에 대하여 $\mult_p(F_f)=1$인 $f\in\mathcal{M}(X)$가 존재한다.
:::

$\mathbb{P}^1$의 biholomorphism을 $F_f$에 합성하여도 중복도는 바뀌지 않는다. 따라서 첫째 조건에서 $F_f(p)$를 $0$으로, $F_f(q)$를 $\infty$로 옮기는 Möbius transformation을 합성하고, 둘째 조건에서 $F_f(p)$를 $0$으로 옮기는 Möbius transformation을 합성하면 두 조건은 각각 다음과 동치이다.

1. 서로 다른 임의의 $p,q\in X$에 대하여 $p$에서 zero를 갖고 $q$에서 극을 갖는 유리형함수가 존재한다.
2. 임의의 $p\in X$에 대하여 $\ord_p(t)=1$인 유리형함수 $t$가 존재한다.

Algebraic curve라는 이름은 다음 정리에서 온다.

::: 정리 2
Compact Riemann surface $X$가 algebraic curve인 것과, 어떤 $N$에 대하여 embedding $X\rightarrow\mathbb{P}^N$이 존재하는 것이 동치이다.
:::
::: 증명
$X$가 algebraic curve라 하자. 각각의 $p\in X$에 대하여 $\mult_p(F_f)=1$인 $f$를 택하면, [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 3](/ko/math/riemann_surfaces/holomorphic_maps#thm3){: data-lid="uo3bs" }에 의하여 $p$의 열린근방 $U_p$가 존재하여 $F_f$는 $U_p$에서 단사이고 $U_p$의 모든 점에서 중복도가 $1$이다. $X$가 compact이므로 이러한 열린집합 유한 개 $U_1,\ldots,U_r$로 $X$를 덮을 수 있고, 이에 해당하는 유리형함수를 $f_1,\ldots,f_r$이라 하자. 이제

$$K=(X\times X)\setminus\bigcup_{i=1}^r(U_i\times U_i)$$

는 compact space $X\times X$의 닫힌집합이므로 compact이고, $(p,p)$ 꼴의 점을 포함하지 않는다. $(p,q)\in K$에 대하여 $F_f(p)\neq F_f(q)$인 $f$를 택하면 이 부등식은 $(p,q)$의 어떤 근방에서도 성립하므로, 유한 개의 유리형함수 $f_{r+1},\ldots,f_m$이 존재하여 임의의 $(p,q)\in K$에 대하여 이들 중 하나는 $p$와 $q$에서 서로 다른 값을 갖는다. $p\neq q$이고 $(p,q)\not\in K$라면 어떤 $U_i$가 $p,q$를 모두 포함하므로 $F_{f_i}(p)\neq F_{f_i}(q)$이다. 따라서

$$\Phi=(F_{f_1},\ldots,F_{f_m}):X\rightarrow(\mathbb{P}^1)^m$$

은 단사이고, 각각의 점에서 적어도 하나의 성분의 중복도가 $1$이다.

이제 다음의 Segre embedding

$$s:(\mathbb{P}^1)^m\rightarrow\mathbb{P}^{2^m-1};\qquad \left([a_{i,0}:a_{i,1}]\right)_{i=1}^m\mapsto\left[a_{1,\epsilon_1}a_{2,\epsilon_2}\cdots a_{m,\epsilon_m}\right]_{(\epsilon_i)\in\{0,1\}^m}$$

을 합성하자. 주어진 점에서 $a_{i,\delta_i}\neq 0$인 $\delta_i$들을 택하고 $(\delta_i)$에 해당하는 homogeneous coordinate로 나머지를 나누면, $(\delta_i)$와 $i$번째 성분만 다른 index에 해당하는 coordinate는 $a_{i,1-\delta_i}/a_{i,\delta_i}$이다. 이들은 $(\mathbb{P}^1)^m$의 원래 점을 결정하므로 $s$는 단사이다. 또 $X$의 점 $p$에서 $F_{f_i}$의 중복도가 $1$이라면, $a_{i,1-\delta_i}/a_{i,\delta_i}$는 $\mathbb{P}^1$의 $F_{f_i}(p)$의 근방에서 local coordinate이므로 $s\circ\Phi$의 이 성분은 $p$에서 $0$이 아닌 derivative를 갖는다. 따라서 $s\circ\Phi$는 embedding이다.

거꾸로 embedding $\varphi:X\rightarrow\mathbb{P}^N$이 주어졌다 하자. $\mathbb{P}^N$의 homogeneous coordinate의 두 일차식 $L_1,L_2$에 대하여, $L_2$가 $\varphi(X)$에서 항등적으로 $0$이 아니라면 $(L_1/L_2)\circ\varphi$는 $X$ 위의 유리형함수이다. 서로 다른 $p,q\in X$에 대하여 $\varphi(p)\neq\varphi(q)$이므로, $L_1$이 $\varphi(p)$에서 $0$이고 $\varphi(q)$에서 $0$이 아니도록, $L_2$가 두 점에서 모두 $0$이 아니도록 택하면 이 함수는 $p$와 $q$에서 다른 값을 갖는다. 또 $\varphi(p)$의 $j$번째 homogeneous coordinate가 $0$이 아니라 하면, $\varphi$의 $p$에서의 derivative가 $0$이 아니므로 어떤 $i$에 대하여 $(\x_i/\x_j)\circ\varphi$의 $p$에서의 derivative가 $0$이 아니다. 즉 이 함수의 $p$에서의 중복도는 $1$이다.
:::

[\[복소기하학\] §Kodaira 매장정리, ⁋정리 12](/ko/math/complex_geometry/kodaira_embedding_theorem#thm12){: data-lid="lt2dm" }에 의하면 $\mathbb{P}^N$에 embedding된 compact Riemann surface의 image는 유한 개의 homogeneous polynomial의 공통 zero set이다. 따라서 algebraic curve는 정확히 homogeneous polynomial들로 정의되는 compact Riemann surface이다.

앞에서 구체적으로 다룬 compact Riemann surface들은 algebraic curve이다. $\mathbb{P}^1$은 자명하고, 복소토러스와 $\y^2=h(\x)$가 정의하는 genus $g\geq 1$의 compact Riemann surface는 각각 [§Linear system과 사영공간으로의 사상, ⁋명제 14](/ko/math/riemann_surfaces/linear_systems#prop14){: data-lid="ewx2w" }와 [§Linear system과 사영공간으로의 사상, ⁋예시 13](/ko/math/riemann_surfaces/linear_systems#ex13){: data-lid="wcooy" }에서 embedding을 구성하였으며, nonsingular projective plane curve는 $\mathbb{P}^2$로의 inclusion을 갖는다. 사실 다음이 성립한다.

::: 정리 3
모든 compact Riemann surface는 algebraic curve이다.
:::

이 정리를 증명하려면 아무 함수도 주어지지 않은 $X$ 위에서 유리형함수를 만들어야 하고, 이는 $X$ 위의 편미분방정식을 풀거나 이에 상응하는 해석적인 결과를 사용해야 한다. 우리는 이 정리를 증명하지 않고 받아들인다. 다만 이 글의 나머지 결과는 [정리 3](#thm3){: data-lid="gc4li" }을 사용하지 않으며, 필요할 때마다 $X$가 algebraic curve라는 것을 가정에 적는다. 따라서 위에서 나열한 예시들에 대해서는 이 결과들이 [정리 3](#thm3){: data-lid="1edba" }과 무관하게 증명되고, [정리 3](#thm3){: data-lid="xwwpj" }을 받아들이면 이들은 임의의 compact Riemann surface에 대하여 성립한다.

## Laurent tail의 근사

$X$가 algebraic curve라는 가정은 한 점이나 두 점에서의 조건만을 다루지만, 이로부터 유한 개의 점에서 Laurent series의 앞부분을 원하는 대로 지정할 수 있다. 우선 여러 점을 동시에 다룰 수 있도록 하는 함수를 만든다.

::: 보조정리 4
$X$가 algebraic curve이고 $n\geq 2$라 하자. 서로 다른 점 $p_1,\ldots,p_n\in X$에 대하여, $p_1$에서 zero를 갖고 $p_2,\ldots,p_n$에서 모두 극을 갖는 유리형함수가 존재한다.
:::
::: 증명
$n$에 대한 귀납법을 사용한다. $n=2$인 경우는 [정의 1](#def1){: data-lid="03du6" }의 첫째 조건이다. $n\geq 3$이라 하고, $p_1$에서 zero를 갖고 $p_2,\ldots,p_{n-1}$에서 극을 갖는 $g$와, $p_1$에서 zero를 갖고 $p_n$에서 극을 갖는 $h$를 택하자. 양의 정수 $m$에 대하여 $g+h^m$은 $p_1$에서 zero를 갖는다. $2\leq i\leq n$에 대하여, $h$가 $p_i$에서 극을 갖지 않는다면 $i\neq n$이므로 $g$가 $p_i$에서 극을 갖고, 따라서 $g+h^m$도 그러하다. $h$가 $p_i$에서 극을 갖는다면 충분히 큰 $m$에 대하여 $\ord_{p_i}(h^m)<\ord_{p_i}(g)$이므로 $g+h^m$은 $p_i$에서 극을 갖는다. 따라서 $m$을 충분히 크게 잡으면 된다.
:::

점 $p$를 중심으로 하는 local coordinate $z$에 대하여, 유한합 $\sum_{k=a}^bc_kz^k$ ($a,b\in\mathbb{Z}$)를 *Laurent polynomial*이라 부르자.

::: 정리 5
$X$가 algebraic curve라 하고, 서로 다른 점 $p_1,\ldots,p_n\in X$와 $p_i$를 중심으로 하는 local coordinate $z_i$를 고정하자. 임의의 Laurent polynomial $r_1(z_1),\ldots,r_n(z_n)$과 임의의 정수 $N$에 대하여, 모든 $i$에 대하여

$$\ord_{p_i}(f-r_i(z_i))\geq N$$

을 만족하는 $f\in\mathcal{M}(X)$가 존재한다.
:::
::: 증명
우선 각각의 $i$에 대하여 $\ord_{p_i}(f_i-r_i(z_i))\geq N$인 $f_i\in\mathcal{M}(X)$를 만들자. $\ord_{p_i}(t)=1$인 $t\in\mathcal{M}(X)$를 택하면 임의의 정수 $k$에 대하여 $\ord_{p_i}(t^k)=k$이다. 따라서 $r_i(z_i)$의 가장 낮은 항부터 차례로 $t^k$의 상수배를 빼서 없애면, 유한 번의 단계 후에 $r_i(z_i)-\sum_kb_kt^k$의 order가 $N$ 이상이 되고, $f_i=\sum_kb_kt^k$로 두면 된다. $n=1$이라면 이것으로 충분하다.

$n\geq 2$라 하자. [보조정리 4](#lem4){: data-lid="yqusy" }에 의하여 각각의 $i$에 대하여 $p_i$에서 zero를 갖고 나머지 $p_j$들에서 극을 갖는 $g_i$가 존재한다. 양의 정수 $M$에 대하여

$$e_i=\frac{1}{1+g_i^M}$$

이라 하면 $1-e_i=g_i^M/(1+g_i^M)$이므로 $\ord_{p_i}(1-e_i)\geq M$이고, $j\neq i$에 대하여 $\ord_{p_j}(e_i)\geq M$이다. 이제 $f=\sum_{i=1}^ne_if_i$라 하면

$$f-r_j(z_j)=(f_j-r_j(z_j))-(1-e_j)f_j+\sum_{i\neq j}e_if_i$$

이다. 우변의 첫째 항의 $p_j$에서의 order는 $N$ 이상이고, 나머지 항들의 order는 $M+\min_i\ord_{p_j}(f_i)$ 이상이므로, $M$을 충분히 크게 잡으면 모든 $j$에 대하여 $\ord_{p_j}(f-r_j(z_j))\geq N$이다.
:::

가령 $N=1$이고 $r_i$들이 상수라면, 서로 다른 유한 개의 점에서 임의의 값을 갖는 유리형함수가 존재한다. 이를 이용하면 유리형함수들의 field $\mathcal{M}(X)$의 크기를 알 수 있다. 상수가 아닌 $f\in\mathcal{M}(X)$는 $\mathbb{C}$ 위에서 transcendental이므로, $f$의 유리함수들은 $\mathcal{M}(X)$의 subfield $\mathbb{C}(f)$를 이룬다.

::: 정리 6
Compact Riemann surface $X$ 위의 상수가 아닌 유리형함수 $f$에 대하여 $d=\deg F_f$, $D=F_f^\ast(\infty)$라 하자.

1. $[\mathcal{M}(X):\mathbb{C}(f)]\leq d$이다.
2. $X$가 algebraic curve라면 $[\mathcal{M}(X):\mathbb{C}(f)]=d$이다. 또 이 경우 정수 $c$가 존재하여, 충분히 큰 모든 $m$에 대하여 $\ell(mD)\geq md-c$이다.
:::
::: 증명
1. $g_1,\ldots,g_k\in\mathcal{M}(X)$가 $\mathbb{C}(f)$ 위에서 일차독립이라 하자. $g_i$가 $f(p)=a\in\mathbb{C}$인 점 $p$에서 극을 갖는다면, $g_i$에 $f-a$의 충분히 큰 거듭제곱을 곱하여 이를 없앨 수 있다. $g_i$들의 극은 유한 개이므로, $g_i$들에 $f$의 $0$이 아닌 polynomial을 곱하여 이들이 모두 $f$의 극에서만 극을 갖는다고 가정할 수 있고, 이 때 $\mathbb{C}(f)$ 위에서의 일차독립은 유지된다. 그럼 $g_1,\ldots,g_k\in L(m_0D)$인 양의 정수 $m_0$이 존재한다. $m\geq m_0$에 대하여

    $$f^jg_i,\qquad 0\leq j\leq m-m_0,\quad 1\leq i\leq k$$

    는 모두 $L(mD)$에 속하고 $\mathbb{C}$ 위에서 일차독립이므로

    $$\ell(mD)\geq k(m-m_0+1)\tag{1}$$

    이다. 한편 $\deg D=d$이므로 [§Linear system과 사영공간으로의 사상, ⁋명제 2](/ko/math/riemann_surfaces/linear_systems#prop2){: data-lid="ttkds" }에 의하여 $\ell(mD)\leq md+1$이다. 이들이 모든 $m\geq m_0$에 대하여 성립하므로 $k\leq d$이다.

2. $F_f$의 branch point가 아닌 $a\in\mathbb{C}$를 택하면 $F_f^{-1}(a)$는 서로 다른 $d$개의 점 $p_1,\ldots,p_d$로 이루어진다. [정리 5](#thm5){: data-lid="0age3" }에 의하여 $g_i(p_j)=\delta_{ij}$인 $g_1,\ldots,g_d\in\mathcal{M}(X)$가 존재한다. 이들이 $\mathbb{C}(f)$ 위에서 일차독립임을 보이자. 그렇지 않다면, 분모를 없애고 $\x-a$의 거듭제곱으로 나누어 적어도 하나의 $i$에 대하여 $u_i(a)\neq 0$인 polynomial $u_1(\x),\ldots,u_d(\x)$가 존재하여 $\sum_iu_i(f)g_i=0$이다. 그런데 이 식을 $p_j$에서 계산하면 모든 $j$에 대하여 $u_j(a)=0$이므로 모순이다. 따라서 첫째 결과와 함께 $[\mathcal{M}(X):\mathbb{C}(f)]=d$를 얻고, 마지막 주장은 식 (1)에서 $k=d$로 둔 것이다.
:::

예를 들어 $\y^2=h(\x)$가 정의하는 compact Riemann surface에서 $f=x$라 하면 $d=2$이고, 이는 [§유리형함수, ⁋명제 9](/ko/math/riemann_surfaces/meromorphic_functions#prop9){: data-lid="wnk48" }에서 $1,y$가 $\mathcal{M}(X)$의 $\mathbb{C}(x)$-basis라는 것과 일치한다.

## Laurent tail의 공간

[정리 5](#thm5){: data-lid="tva2q" }의 $f$는 지정한 점 $p_1,\ldots,p_n$에서의 조건만을 만족하며, 그 밖의 점에서는 극을 가질 수 있다. 지정한 점들에서 주어진 극을 갖고 다른 점에서는 극을 갖지 않는 유리형함수를 찾는 것은 더 어려운 문제이다. 가령 [§유리형함수, ⁋따름정리 13](/ko/math/riemann_surfaces/meromorphic_functions#cor13){: data-lid="q0d1q" }에 의하면 복소토러스에서는 단 하나의 단순극도 이와 같이 실현할 수 없다. 이 문제의 obstruction을 하나의 벡터공간으로 모으자.

점 $p\in X$의 근방에서 정의된 유리형함수들의 germ, 즉 $p$의 충분히 작은 근방에서 일치하는 것들을 같은 것으로 본 equivalence class들의 공간을 $\mathcal{M}_p$라 하고, divisor $D$에 대하여 $\mathcal{M}_p(D)=\{f\in\mathcal{M}_p\mid\ord_p(f)\geq -D(p)\}$라 하자.

::: 정의 7
Compact Riemann surface $X$ 위의 divisor $D$에 대하여

$$\mathcal{T}[D](X)=\bigoplus_{p\in X}\mathcal{M}_p/\mathcal{M}_p(D)$$

의 원소를 *Laurent tail divisor*라 부른다. $f\in\mathcal{M}(X)$를 각각의 점에서의 germ으로 보내는 선형사상을

$$\alpha_D:\mathcal{M}(X)\rightarrow\mathcal{T}[D](X)$$

로 적고, $H^1(D)=\coker(\alpha_D)$로 정의한다.
:::

$f\in\mathcal{M}(X)$의 극은 유한 개이고 $D(p)\neq 0$인 점도 유한 개이므로, 유한 개의 점을 제외하면 $f$의 germ은 $\mathcal{M}_p(D)$에 속하고 따라서 $\alpha_D$는 잘 정의된다. $p$를 중심으로 하는 local coordinate $z$를 택하면 $\mathcal{M}_p/\mathcal{M}_p(D)$의 원소는

$$\sum_{k<-D(p)}c_kz^k$$

꼴의 유한합으로 유일하게 나타난다. 즉 $\mathcal{T}[D](X)$의 원소는 유한 개의 점에서 Laurent series의 앞부분을 $z^{-D(p)}$의 바로 앞까지 지정한 것이다. $\alpha_D(f)=0$인 것은 모든 $p$에 대하여 $\ord_p(f)\geq -D(p)$인 것이므로

$$\ker(\alpha_D)=L(D)$$

이다. 한편 $Z\in\mathcal{T}[D](X)$의 $H^1(D)$에서의 class가 $0$인 것은 $Z$를 정확히 실현하는 유리형함수가 존재하는 것과 같다. $D=0$이라면 $Z$는 유한 개의 점에서 극에 해당하는 항들을 지정한 것이고, 이 때 $Z=\alpha_0(f)$는 $f$가 지정된 극을 갖고 다른 극을 갖지 않는다는 뜻이다. 따라서 $H^1(0)$이 바로 위에서 말한 문제의 obstruction이다.

$D_1\leq D_2$라면 $\mathcal{M}_p(D_1)\subseteq\mathcal{M}_p(D_2)$이므로, 각각의 점에서 뒤쪽의 항들을 버리는 전사인 선형사상 $t:\mathcal{T}[D_1](X)\rightarrow\mathcal{T}[D_2](X)$가 존재한다.

::: 명제 8
Compact Riemann surface $X$ 위의 divisor $D_1\leq D_2$에 대하여 $\dim\ker t=\deg(D_2-D_1)$이고, 다음의 exact sequence

$$0\rightarrow L(D_1)\rightarrow L(D_2)\rightarrow\ker t\rightarrow H^1(D_1)\rightarrow H^1(D_2)\rightarrow 0$$

이 존재한다. 따라서 전사인 선형사상 $H^1(D_1)\rightarrow H^1(D_2)$의 kernel의 차원은 $(\deg D_2-\ell(D_2))-(\deg D_1-\ell(D_1))$이다.
:::
::: 증명
$\ker t=\bigoplus_p\mathcal{M}_p(D_2)/\mathcal{M}_p(D_1)$이고 $p$에 해당하는 성분은 $-D_2(p)\leq k<-D_1(p)$인 $z^k$들을 basis로 가지므로 첫째 주장이 성립한다. 이제 $t\circ\alpha_{D_1}=\alpha_{D_2}$이므로, 각 행이 exact인 다음의 commutative diagram

{% diagram Math/Riemann_Surfaces/Algebraic_Curves-1.svg width="27.00em" alt="D_1 이하의 tail과 D_2 이하의 tail을 비교하는 commutative diagram" %}

에 [\[호몰로지 대수학\] §Diagram chasing, ⁋정리 6](/ko/math/homological_algebra/diagram_chasing#thm6){: data-lid="6qe0m" }을 적용하면 exact sequence $L(D_1)\rightarrow L(D_2)\rightarrow\ker t\rightarrow H^1(D_1)\rightarrow H^1(D_2)$를 얻는다. 첫째 map은 inclusion이고, 마지막 map은 $t$가 전사이므로 전사이다. 마지막 주장은 $H^1(D_1)\rightarrow H^1(D_2)$의 kernel이 $\ker t$를 $L(D_2)/L(D_1)$의 image로 나눈 것과 isomorphic하다는 것으로부터 얻어진다.
:::

## 유한차원성

이제 $X$가 algebraic curve일 때 $H^1(D)$가 유한차원임을 보인다. [명제 8](#prop8){: data-lid="ktqh8" }에 의하면 $\deg D-\ell(D)$의 변화가 $H^1$의 차원을 조절하므로, 이 값이 얼마나 커질 수 있는지를 알아야 한다.

::: 보조정리 9
$X$가 algebraic curve라 하고, 상수가 아닌 $f\in\mathcal{M}(X)$에 대하여 $D=F_f^\ast(\infty)$라 하자. 그럼 $\deg(mD)-\ell(mD)$ ($m\geq 0$)들은 최댓값을 가지며, 임의의 divisor $A$에 대하여 $\deg A-\ell(A)$는 이 최댓값 이하이다.
:::
::: 증명
$s(A)=\deg A-\ell(A)$라 하자. [§Linear system과 사영공간으로의 사상, ⁋명제 2](/ko/math/riemann_surfaces/linear_systems#prop2){: data-lid="iua1p" }에 의하여 $A\sim B$라면 $s(A)=s(B)$이고, 점을 하나 더할 때 $\ell$은 많아야 $1$ 증가하므로 $A\leq B$라면 $s(A)\leq s(B)$이다. 특히 $s(mD)$는 $m$에 대하여 감소하지 않으며, [정리 6](#thm6){: data-lid="gx78m" }에 의하여 충분히 큰 $m$에 대하여 $s(mD)\leq c$이므로 최댓값을 갖는다.

임의의 $A$에 대하여 $A\leq P$인 effective divisor $P$를 택하자. $\ell(mD-P)\geq\ell(mD)-\deg P$이고 우변은 $m$이 커짐에 따라 한없이 커지므로, 충분히 큰 $m$에 대하여 $0$이 아닌 $h\in L(mD-P)$가 존재한다. 그럼 $P-\divisor(h)\leq mD$이므로

$$s(A)\leq s(P)=s(P-\divisor(h))\leq s(mD)$$

이다.
:::

::: 정리 10
Algebraic curve $X$ 위의 임의의 divisor $D$에 대하여 $H^1(D)$는 유한차원이다.
:::
::: 증명
[보조정리 9](#lem9){: data-lid="3iiqb" }에 의하여 정수 $\deg A-\ell(A)$가 최대가 되는 divisor $A_0$이 존재한다. 우선 $H^1(A_0)=0$임을 보이자. 임의의 $Z\in\mathcal{T}[A_0](X)$에 대하여, $Z$의 $0$이 아닌 성분은 유한 개이므로 이 점들에서 $A_0$의 계수를 충분히 크게 바꾸어 $B\geq A_0$이고 $Z$의 $\mathcal{T}[B](X)$에서의 image가 $0$이도록 할 수 있다. 그럼 $Z$의 class는 $H^1(A_0)\rightarrow H^1(B)$의 kernel에 속한다. 그런데 [명제 8](#prop8){: data-lid="rotak" }에 의하여 이 kernel의 차원은

$$(\deg B-\ell(B))-(\deg A_0-\ell(A_0))\leq 0$$

이므로 kernel은 $0$이고, $Z$의 class도 $0$이다.

이제 임의의 $D$에 대하여 $P\geq D$이고 $P\geq A_0$인 divisor $P$를 택하자. $H^1(A_0)\rightarrow H^1(P)$가 전사이므로 $H^1(P)=0$이고, 따라서 $H^1(D)$는 $H^1(D)\rightarrow H^1(P)$의 kernel과 같다. [명제 8](#prop8){: data-lid="yq2aw" }에 의하여 이는 유한차원이다.
:::

즉 algebraic curve에서는 주어진 Laurent tail을 정확히 실현하는 유리형함수가 존재하기 위한 조건이, $\mathcal{T}[D](X)$ 위의 유한 개의 linear functional이 모두 $0$이 되는 것으로 주어진다. 또, 증명의 $P$에 대하여 $\deg P-\ell(P)\geq\deg A_0-\ell(A_0)$이므로 이 값 또한 최대이고, 따라서

$$\dim H^1(D)=\max_A(\deg A-\ell(A))-(\deg D-\ell(D))\tag{2}$$

이다. $\ell(0)=1$이므로 특히 $\dim H^1(0)=1+\max_A(\deg A-\ell(A))$이다.

[보조정리 9](#lem9){: data-lid="humnb" }에 의하여 이 최댓값은 상수가 아닌 유리형함수 하나로부터 계산할 수 있다. $\mathbb{P}^1$에서는 $n\geq 0$에 대하여 $n-\ell(n(\infty))=-1$이므로 $H^1(0)=0$이다. 즉 $\mathbb{P}^1$에서는 유한 개의 점에서 극에 해당하는 항들을 임의로 지정할 수 있으며, 실제로 $\sum_kc_k(z-a)^{-k}$들과 $\infty$에서의 polynomial을 더하면 된다. 복소토러스에서는 [§Linear system과 사영공간으로의 사상, ⁋예시 4](/ko/math/riemann_surfaces/linear_systems#ex4){: data-lid="9hnfp" }에 의하여 $\deg A\geq 1$일 때 $\deg A-\ell(A)=0$이므로 $\dim H^1(0)=1$이다. 이들은 모두 genus와 같은데, 이를 더 높은 genus에서 확인하고 그 obstruction을 직접 적어보자.

::: 예시 11
$g\geq 1$이라 하고, $\y^2=h(\x)$가 정의하는 genus $g$의 compact Riemann surface $X$와 $h(e)=0$인 점 $p=(e,0)$을 생각하자. $u=1/(x-e)$는 $p$에서만 극을 갖고 그 order는 $2$이므로 $F_u^\ast(\infty)=2p$이다. [§Linear system과 사영공간으로의 사상, ⁋예시 5](/ko/math/riemann_surfaces/linear_systems#ex5){: data-lid="gy2pp" }에 의하여 $m\geq g$일 때

$$\deg(2mp)-\ell(2mp)=2m-(2m-g+1)=g-1$$

이고, [보조정리 9](#lem9){: data-lid="agyk3" }에 의하여 이것이 $\deg A-\ell(A)$의 최댓값이다. 따라서 식 (2)에 의하여 $\dim H^1(0)=g$이고 $H^1(2gp)=0$이다.

$H^1(0)$의 basis를 찾기 위해 $D_1=0$, $D_2=2gp$에 대하여 [명제 8](#prop8){: data-lid="o1r5u" }을 적용하자. $p$를 중심으로 하는 local coordinate $z$에 대하여 $\ker t$는 $p$에서의 tail $z^{-1},z^{-2},\ldots,z^{-2g}$를 basis로 갖고, $H^1(0)$은 이를 $L(2gp)=\span\{1,u,\ldots,u^g\}$의 image로 나눈 것이다. $u^i$의 극의 order는 $2i$이므로

$$z^{-1},\quad z^{-3},\quad\ldots,\quad z^{-(2g-1)}$$

의 class들이 $H^1(0)$의 basis이다.

한편 이 tail들이 유리형함수로 실현되지 않는다는 것은 holomorphic 1-form을 이용하여 직접 확인할 수도 있다. $\omega\in\Omega^1(X)$와 $Z=(Z_q)_{q\in X}\in\mathcal{T}[0](X)$에 대하여

$$\langle\omega,Z\rangle=\sum_{q\in X}\operatorname{Res}_q(Z_q\omega)$$

라 하자. $Z_q$에 $q$에서 holomorphic인 함수를 더하여도 $Z_q\omega$의 residue는 변하지 않으므로 이는 잘 정의되고, [§미분형식과 유수정리, ⁋정리 8](/ko/math/riemann_surfaces/differential_forms#thm8){: data-lid="b9xow" }에 의하여 $\langle\omega,\alpha_0(f)\rangle=\sum_q\operatorname{Res}_q(f\omega)=0$이다. 즉 각각의 $\omega$는 $H^1(0)$ 위의 linear functional을 정의한다. $0\leq i\leq g-1$에 대하여 $\omega_i=(x-e)^i\dd{x}/y$라 하면, [§미분형식과 유수정리, ⁋따름정리 13](/ko/math/riemann_surfaces/differential_forms#cor13){: data-lid="i51t1" }에 의하여 이들은 $\Omega^1(X)$의 basis이고, $\ord_p(\dd{x}/y)=0$이므로 $\ord_p(\omega_i)=2i$이다. 따라서 $p$에서의 tail $z^{-(2j+1)}$에 대하여

$$\langle\omega_i,z^{-(2j+1)}\rangle\begin{cases}=0&j<i\\ \neq 0&j=i\end{cases}$$

이다. 즉 $(\langle\omega_i,z^{-(2j+1)}\rangle)_{i,j}$는 대각성분이 $0$이 아닌 삼각행렬이므로 invertible이고, $\omega_0,\ldots,\omega_{g-1}$이 정의하는 linear functional들은 $H^1(0)$의 dual space의 basis이다. 다시 말해, $X$ 위에서 주어진 $Z\in\mathcal{T}[0](X)$를 실현하는 유리형함수가 존재하는 것은 모든 $\omega\in\Omega^1(X)$에 대하여 $\langle\omega,Z\rangle=0$인 것과 동치이다.
:::

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[For]** O. Forster, *Lectures on Riemann Surfaces*, Graduate Texts in Mathematics 81, Springer, 1981.
