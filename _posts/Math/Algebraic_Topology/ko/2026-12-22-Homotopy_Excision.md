---
title: "Homotopy excision과 suspension"
description: "Homotopy group에 대한 excision이 성립하는 범위를 주는 Blakers–Massey theorem을 증명하고, 이로부터 Freudenthal suspension theorem과 sphere의 n번째 homotopy group, Hurewicz theorem을 얻는다. 이어서 stable homotopy group을 정의한다."
excerpt: "Blakers–Massey theorem, Freudenthal suspension theorem, Hurewicz theorem과 stable homotopy group"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/homotopy_excision
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-12-22
weight: 18

published: false

---

[§호몰로지의 계산, ⁋정리 2](/ko/math/algebraic_topology/computation_of_homology#thm2){: data-lid="evare" }에 의하여 relative homology는 excision을 만족하고, 이것이 homology의 계산을 가능하게 한다. Relative homotopy group은 long exact sequence를 갖지만 excision은 만족하지 않으며, homotopy group의 계산이 어려운 것은 이 때문이다. 그러나 pair들이 충분히 connected이면 낮은 degree에서는 excision이 성립한다. 이번 글에서는 그 정확한 범위를 증명하고, 이로부터 homotopy group에 대한 기본적인 계산들을 얻는다.

Relative homotopy group은 [§호모토피의 계산, ⁋정의 7](/ko/math/algebraic_topology/fibrations#def7){: data-lid="fpgw4" }을 따라 연속함수 $(I^i,\partial I^i,J^{i-1})\rightarrow(Y,B,y_0)$의 homotopy class로 생각한다. 여기서 $J^{i-1}$은 $I^{i-1}\times\{0\}$을 제외한 face들의 합집합이다. $n$-connected라는 말은 [§CW 복체, ⁋정의 11](/ko/math/algebraic_topology/cw_complexes#def11){: data-lid="bjuqc" }의 뜻으로 사용한다.

[§호모토피의 계산, ⁋정리 2](/ko/math/algebraic_topology/fibrations#thm2){: data-lid="fn8rm" }는 증명 없이 소개한 것이므로, 이 글에서는 이를 사용하지 않고 뒤에서 [명제 11](#prop11){: data-lid="np2iu" }로 증명한다. [§CW 복체](/ko/math/algebraic_topology/cw_complexes){: data-lid="qepit" }의 결과들 또한 이를 사용하지 않았다.

## Homotopy excision

::: 정리 1 (Blakers–Massey)
위상공간 $Y$가 두 열린집합 $Y_1,Y_2$의 합집합이고 $Y_0=Y_1\cap Y_2$가 공집합이 아니라 하자. 정수 $p,q\geq 0$에 대하여 $(Y_1,Y_0)$이 $p$-connected이고 $(Y_2,Y_0)$이 $q$-connected라면, 임의의 base point $\ast\in Y_0$에 대하여 inclusion이 유도하는 함수

$$\pi_i(Y_1,Y_0,\ast)\rightarrow\pi_i(Y,Y_2,\ast)$$

는 $1\leq i<p+q$이면 전단사이고 $i=p+q\geq 1$이면 전사이다.
:::

증명은 Puppe에 의한 것으로, cube의 subdivision과 general position 논증만을 사용한다. $\pi_i(Y,Y_2)$의 원소를 나타내는 $f:I^i\rightarrow Y$가 주어졌을 때, 우리는 $f$를 변형하여 $Y_1$ 안으로 옮기고 싶다. 이를 방해하는 것은 $f^{-1}(Y\setminus Y_1)$이다. 만일 $I^i$의 마지막 좌표 방향으로 볼 때 이 집합과 아래쪽 face $I^{i-1}\times\{0\}$ 사이에 $f^{-1}(Y\setminus Y_2)$의 점이 없다면, 이 face를 마지막 좌표를 따라 $f^{-1}(Y\setminus Y_1)$보다 위로 밀어올리고 그 위쪽 부분만을 남겨 이 집합을 없앨 수 있을 것이다. 그동안 face의 image가 $Y_2$를 벗어나지 않기 때문이다. 연결성에 대한 가정은 두 집합을 각각 cube의 서로 다른 모서리 근처로 몰아넣어 이러한 상황을 만드는 데에 쓰인다. 구체적으로 $I^i$를 작은 cube들로 나눈 후, $f^{-1}(Y\setminus Y_2)$의 점은 자신이 속하는 작은 cube에서 중점보다 작은 좌표를 적어도 $p+1$개, $f^{-1}(Y\setminus Y_1)$의 점은 중점보다 큰 좌표를 적어도 $q+1$개 갖도록 $f$를 변형한다. 마지막 좌표를 잊으면 이러한 좌표는 각각 적어도 $p$개와 $q$개가 남는데, 남은 좌표는 모두 $i-1$개이므로 $i\leq p+q$이면 두 집합의 projection은 만날 수 없다.

$\mathbb{R}^n$에서의 *cube*란 $a\in\mathbb{R}^n$, $\delta>0$과 subset $L\subseteq\{1,\ldots,n\}$이 정하는

$$W=\{x\in\mathbb{R}^n\mid\text{$a_j\leq x_j\leq a_j+\delta$ for $j\in L$ and $x_j=a_j$ for $j\notin L$}\}$$

를 뜻하는 것으로 하고 $\dim W=\lvert L\rvert$로 적는다. $W$의 *face*는 몇 개의 $j\in L$에 대하여 $x_j$를 $a_j$ 또는 $a_j+\delta$로 고정하여 얻는 cube이고, $\partial W$는 $W$가 아닌 face들의 합집합이다. $p\geq 0$에 대하여 $W$의 두 subset

$$\begin{aligned}K_p(W)&=\{x\in W\mid\text{$x_j<a_j+\delta/2$ for at least $p$ values of $j\in L$}\}\\G_p(W)&=\{x\in W\mid\text{$x_j>a_j+\delta/2$ for at least $p$ values of $j\in L$}\}\end{aligned}$$

를 정의하자. $p>\dim W$이면 이들은 공집합이다. $\dim W=2$이면 이들은 다음 그림

{% diagram Math/Algebraic_Topology/Homotopy_Excision-1.svg width="33.52em" alt="정사각형에서의 K_p와 G_p" %}

과 같다.

::: 보조정리 2
$f:W\rightarrow Y$가 연속함수이고 $A\subseteq Y$, $1\leq p\leq\dim W$라 하자. 만일 $\partial W$에 포함되는 모든 face $W'$에 대하여 $f^{-1}(A)\cap W'\subseteq K_p(W')$이라면, $\partial W$에 대하여 relative하게 $f$와 homotopic한 $g:W\rightarrow Y$가 존재하여 $g^{-1}(A)\subseteq K_p(W)$이다. 또 이 homotopy는 $f(W)$ 안에서 이루어진다. $K_p$를 $G_p$로 바꾸어도 같은 결과가 성립한다.
:::
::: 증명
$W=I^n$이라 해도 된다. $x=(1/4,\ldots,1/4)$라 하자. $x$에서 시작하는 half-line이 $[0,1/2]^n$의 boundary와 만나는 점을 $P$, $I^n$의 boundary와 만나는 점을 $Q$라 할 때, 선분 $xP$를 $xQ$로 affine하게 옮기고 선분 $PQ$를 $Q$로 보내는 연속함수를 $h:I^n\rightarrow I^n$이라 하자. $n=2$일 때 $h$는 다음 그림과 같이 색칠된 $[0,1/2]^2$을 $I^2$ 전체로 늘인다.

{% diagram Math/Algebraic_Topology/Homotopy_Excision-2.svg width="27.42em" alt="[0,1/2]^2을 정사각형 전체로 늘이는 h" %}

$h$는 $\partial I^n$의 점을 움직이지 않으므로 선분을 따라 $\partial I^n$에 대하여 relative하게 $\id$와 homotopic하고, 따라서 $g=f\circ h$는 $\partial I^n$에 대하여 relative하게 $f$와 homotopic하다.

$g(z)\in A$라 하자. 만일 모든 $j$에 대하여 $z_j<1/2$이면 $z\in K_n(I^n)\subseteq K_p(I^n)$이다. 그렇지 않다면 $z$는 선분 $PQ$ 위에 있으므로 $h(z)=Q\in\partial I^n$이고, $h(z)$는 $\partial I^n$에 포함되는 적당한 face $W'$에 속한다. $f(h(z))\in A$이므로 가정에 의하여 $h(z)\in K_p(W')$이고, 따라서 적어도 $p$개의 $j$에 대하여 $h(z)_j<1/2$이다. 그런데 적당한 $t\geq 1$에 대하여 모든 $j$에서

$$h(z)_j=\frac{1}{4}+t\left(z_j-\frac{1}{4}\right)$$

이고, $z_j\geq 1/2$이면 이 값은 $1/2$ 이상이다. 따라서 $h(z)_j<1/2$이면 $z_j<1/2$이고, $z\in K_p(I^n)$이다. $G_p$에 대한 주장은 각 좌표를 $1-x_j$로 바꾸면 얻어진다.
:::

::: 보조정리 3
$Y,Y_1,Y_2,Y_0$과 $p,q$가 [정리 1](#thm1){: data-lid="ume4g" }과 같다 하고 $f:I^n\rightarrow Y$가 연속함수라 하자. $I^n$을 충분히 작은 같은 크기의 cube들로 나누어, 각각의 cube의 $f$에 의한 image가 $Y_1$ 또는 $Y_2$에 포함되도록 하자. 그럼 homotopy $f_t:I^n\rightarrow Y$가 존재하여 $f_0=f$이고, 이 subdivision의 cube와 그 face인 모든 $W$에 대하여 다음이 성립한다.

1. $f(W)\subseteq Y_j$이면 모든 $t$에 대하여 $f_t(W)\subseteq Y_j$이다.
2. $f(W)\subseteq Y_0$이면 $f_t$는 $W$에서 $t$에 의존하지 않는다.
3. $f(W)\subseteq Y_1$이면 $f_1^{-1}(Y_1\setminus Y_0)\cap W\subseteq K_{p+1}(W)$이다.
4. $f(W)\subseteq Y_2$이면 $f_1^{-1}(Y_2\setminus Y_0)\cap W\subseteq G_{q+1}(W)$이다.
:::
::: 증명
이러한 subdivision은 [\[해석학\] §컴팩트성, ⁋보조정리 4](/ko/math/analysis/compactness#lem4){: data-lid="2f5la" }에 의하여 존재한다. $\dim W\leq k$인 cube들의 합집합을 $C^k$라 하고, $k$에 대한 귀납법으로 $\dim W\leq k$인 모든 $W$에 대하여 네 조건을 만족하는 $f_1$을 만든다. 각 단계에서는 $C^k$ 위의 homotopy를 만든 후 이를 차원이 $k+1,k+2,\ldots$인 cube들로 차례로 확장한다. $\partial W$ 위의 homotopy를 $W$로 확장할 때, $f(W)\subseteq Y_0$이면 (2)에 의하여 $\partial W$ 위의 homotopy가 움직이지 않으므로 $W$에서도 움직이지 않도록 하고, $f(W)\subseteq Y_j$이면 $(W,\partial W)$의 homotopy extension property를 $Y_j$로의 함수에 적용한다. 그럼 확장된 homotopy는 (1)과 (2)를 만족한다.

이제 $\dim W<k$인 cube에 대하여 (3)과 (4)가 이미 성립한다 하고 그 함수를 다시 $f$로 적자. $\dim W=k$이고 처음 함수에 의한 $W$의 image가 $Y_0$에 포함된다면 움직이지 않는 homotopy를 택한다. 그렇지 않고 $Y_1$에 포함된다 하자. $k\leq p$라면 $\partial W$에 포함되는 임의의 face $W'$에 대하여 $K_{p+1}(W')=\emptyset$이므로 귀납가정에 의하여 $f(\partial W)\subseteq Y_0$이고, $(Y_1,Y_0)$이 $p$-connected이므로 $f\vert_W$를 $Y_1$ 안에서 $\partial W$에 대하여 relative하게 $Y_0$ 안으로의 함수로 변형할 수 있다. 이 때 (3)의 왼쪽 집합은 공집합이다. $k=0$인 경우도 여기에 포함된다. $k\geq p+1$이라면 귀납가정에 의하여 $A=Y_1\setminus Y_0$과 $p+1$에 대하여 [보조정리 2](#lem2){: data-lid="4d2t8" }의 가정이 성립하므로, 그 homotopy를 택하면 (3)이 성립한다. $W$의 image가 $Y_2$에 포함되는 경우도 $K_{p+1}$ 대신 $G_{q+1}$을 사용하면 같다. 이들 homotopy는 $C^{k-1}$에서 움직이지 않으므로 서로 맞붙어 $C^k$ 위의 homotopy를 정의하고, 이전 단계에서 얻은 조건을 바꾸지 않는다.
:::

::: 증명 (정리 1)
$1\leq i\leq p+q$라 하고 $f:(I^i,\partial I^i,J^{i-1})\rightarrow(Y,Y_2,\ast)$가 주어졌다 하자. [보조정리 3](#lem3){: data-lid="6ulpr" }을 적용하여 얻은 homotopy를 $f_t$, $g=f_1$이라 하면, $\partial I^i$는 $f$에 의해 $Y_2$로, $J^{i-1}$은 $\ast\in Y_0$으로 옮겨지는 cube들의 합집합이므로 (1)과 (2)에 의하여 $f_t$는 $(I^i,\partial I^i,J^{i-1})\rightarrow(Y,Y_2,\ast)$의 homotopy이고, 따라서 $[f]=[g]$이다.

$\pi:I^i\rightarrow I^{i-1}$을 마지막 좌표를 잊는 함수라 하고

$$A_1=\pi(g^{-1}(Y\setminus Y_2)),\qquad A_2=\pi(g^{-1}(Y\setminus Y_1))$$

로 두자. 이들은 compact이므로 $I^{i-1}$의 닫힌집합이다. $A_1\cap A_2=\emptyset$임을 보이자. $y=\pi(z)=\pi(z')$이고 $g(z)\notin Y_2$, $g(z')\notin Y_1$이라 하고, $z$와 $z'$을 포함하는 가장 작은 cube를 각각 $W,W'$이라 하자. (1)에 의하여 $W$는 $f$에 의해 $Y_2$ 안으로 옮겨지지 않으므로 $f(W)\subseteq Y_1$이고, (3)에 의하여 $z\in K_{p+1}(W)$이다. 따라서 $y$의 좌표 중 적어도 $p$개는 subdivision의 한 구간의 interior에서 그 중점보다 작다. 같은 이유로 $z'\in G_{q+1}(W')$이므로 $y$의 좌표 중 적어도 $q$개는 subdivision의 한 구간의 interior에서 그 중점보다 크다. $W,W'$이 가장 작은 cube이므로 이들 구간은 $y$의 좌표만으로 정해지고, 두 조건을 동시에 만족하는 좌표는 없다. 그럼 $p+q\leq i-1$이 되어 $i\leq p+q$에 모순이다.

{% diagram Math/Algebraic_Topology/Homotopy_Excision-3.svg width="23.54em" alt="서로 만나지 않는 두 projection" %}

이제 [\[위상수학\] §Urysohn 보조정리와 Tietze 확장정리, ⁋정리 2](/ko/math/topology/urysohn_and_tietze#thm2){: data-lid="1epjy" }를 이용하여 $A_1$에서 $0$, $A_2$에서 $1$인 연속함수 $\tau:I^{i-1}\rightarrow[0,1]$을 잡고

$$g_s(y,t)=g(y,t+s\tau(y)(1-t))$$

로 정의하자. $y\in\partial I^{i-1}$이거나 $t=1$이면 이 값은 $\ast$이다. 또 $t=0$일 때, $y\in A_1$이면 $\tau(y)=0$이므로 $g_s(y,0)=g(y,0)\in Y_2$이고, $y\notin A_1$이면 $g(\{y\}\times I)\subseteq Y_2$이므로 역시 $g_s(y,0)\in Y_2$이다. 따라서 $g_s$는 $(I^i,\partial I^i,J^{i-1})\rightarrow(Y,Y_2,\ast)$의 homotopy이다. 한편 $y\in A_2$이면 $g_1(y,t)=g(y,1)=\ast$이고 $y\notin A_2$이면 $g(\{y\}\times I)\subseteq Y_1$이므로, $g_1$의 image는 $Y_1$에 포함되고 $g_1(y,0)\in Y_1\cap Y_2=Y_0$이다. 즉 $[f]=[g_1]$은 $\pi_i(Y_1,Y_0,\ast)$에서 온다.

단사임을 보이기 위해 $i<p+q$라 하고, $f_0,f_1:(I^i,\partial I^i,J^{i-1})\rightarrow(Y_1,Y_0,\ast)$ 사이의 $(Y,Y_2,\ast)$로의 homotopy $F:I^i\times I\rightarrow Y$가 주어졌다 하자. $F$를 $I^{i+1}$에서의 함수로 보고 [보조정리 3](#lem3){: data-lid="h87qo" }을 적용하여 얻은 함수를 $G$라 하자. 앞에서와 같이 $G$는 $I^{i-1}\times\{0\}\times I$를 $Y_2$로, $J^{i-1}\times I$를 $\ast$로 보내며, $I^i\times\{0\}$과 $I^i\times\{1\}$에서는 (1)과 (2)에 의하여 $(Y_1,Y_0,\ast)$로의 함수로서 $f_0,f_1$과 homotopic하다. 이번에는 $I^i$의 마지막 좌표 $t$를 잊는 projection $I^{i-1}\times I\times I\rightarrow I^{i-1}\times I$를 사용하면, $i<p+q$이므로 위와 같은 논증으로 두 집합 $A_1,A_2\subseteq I^{i-1}\times I$는 만나지 않는다. 이들에 대한 $\tau$를 사용하여

$$G_s(y,t,u)=G(y,t+s\tau(y,u)(1-t),u)$$

로 두면, $G_1$은 $(Y_1,Y_0,\ast)$로의 homotopy이다. 또 $u=0,1$에서 $G$의 값은 $Y_1$에 속하므로, $u$를 이 두 값으로 고정하면 $G_s$는 $(Y_1,Y_0,\ast)$로의 homotopy이다. 따라서 $\pi_i(Y_1,Y_0,\ast)$에서 $[f_0]=[f_1]$이다.
:::

CW complex에서는 열린집합 대신 subcomplex를 사용할 수 있다. 이를 위해 다음의 보조정리가 필요하다.

::: 보조정리 4
$\ast\in B\subseteq B'\subseteq Y$이고 $B$가 $B'$의 strong deformation retract라면, 모든 $i\geq 1$에 대하여 $\pi_i(Y,B,\ast)\rightarrow\pi_i(Y,B',\ast)$는 전단사이다.
:::
::: 증명
$D:B'\times I\rightarrow B'$이 strong deformation retraction이라 하자. $f:(I^i,\partial I^i,J^{i-1})\rightarrow(Y,B',\ast)$에 대하여, $\partial I^i$ 위의 homotopy $D\circ(f\vert_{\partial I^i}\times\id_I)$는 $J^{i-1}$에서 움직이지 않고 $\partial I^i$를 $B$ 안으로 옮긴다. 이를 $(I^i,\partial I^i)$의 homotopy extension property로 $I^i$에 확장하면 $f$는 $(Y,B,\ast)$로의 함수와 homotopic하므로 주어진 함수는 전사이다. 두 함수 $(I^i,\partial I^i,J^{i-1})\rightarrow(Y,B,\ast)$ 사이에 $(Y,B',\ast)$로의 homotopy $F$가 주어졌다면, $\partial I^i\times I$ 위에서 $D$와의 합성, $I^i\times\partial I$ 위에서 움직이지 않는 homotopy를 생각한다. $D$가 $B$의 점을 움직이지 않으므로 이들은 $\partial(I^i\times I)$ 위의 homotopy를 정의하고, 이를 $I^i\times I$로 확장하면 $(Y,B,\ast)$로의 homotopy를 얻는다.
:::

::: 정리 5 (Homotopy excision)
CW complex $X$가 두 subcomplex $A,B$의 합집합이고 $C=A\cap B$가 공집합이 아니라 하자. 정수 $p,q\geq 0$에 대하여 $(A,C)$가 $p$-connected이고 $(B,C)$가 $q$-connected라면, 임의의 $\ast\in C$에 대하여 $\pi_i(A,C,\ast)\rightarrow\pi_i(X,B,\ast)$는 $1\leq i<p+q$이면 전단사이고 $i=p+q\geq 1$이면 전사이다.
:::
::: 증명
[§CW 복체, ⁋명제 3](/ko/math/algebraic_topology/cw_complexes#prop3){: data-lid="fl3k9" }을 $(X,C)$에 적용하여 $C$의 열린근방 $N$과, $A$와 $B$를 보존하는 strong deformation retraction $D:N\times I\rightarrow N$을 잡고 $Y_1=A\cup N$, $Y_2=B\cup N$이라 하자. $X\setminus Y_1=B\setminus N$과 $X\setminus Y_2=A\setminus N$이 닫힌집합이므로 $Y_1,Y_2$는 열린집합이고, $Y_1\cap Y_2=C\cup N=N$이다. $Y_1$은 두 닫힌 부분공간 $A$와 $N\cap B$의 합집합이므로, $A$에서 움직이지 않고 $N\cap B$에서 $D$를 따라 움직이면 $A$는 $Y_1$의 strong deformation retract이다. 같은 이유로 $B$는 $Y_2$의 strong deformation retract이다. $C\hookrightarrow N$과 $A\hookrightarrow Y_1$이 homotopy equivalence이므로 $N\hookrightarrow Y_1$은 $C\hookrightarrow A$와 마찬가지로 $p$-connected이고, 같은 이유로 $(Y_2,N)$은 $q$-connected이다. 따라서 [정리 1](#thm1){: data-lid="0ndpl" }을 $\pi_i(Y_1,N,\ast)\rightarrow\pi_i(X,Y_2,\ast)$에 적용할 수 있다.

이제 다음의 합성

$$\pi_i(A,C,\ast)\rightarrow\pi_i(Y_1,C,\ast)\rightarrow\pi_i(Y_1,N,\ast)\rightarrow\pi_i(X,Y_2,\ast)$$

을 생각하자. $Y_1$에서 $A$로의 strong deformation retraction은 $C$를 움직이지 않으므로 첫째 함수는 전단사이고, 둘째 함수는 [보조정리 4](#lem4){: data-lid="0nh5b" }에 의하여 전단사이다. 한편 이 합성은 $\pi_i(A,C,\ast)\rightarrow\pi_i(X,B,\ast)$와 전단사함수 $\pi_i(X,B,\ast)\rightarrow\pi_i(X,Y_2,\ast)$의 합성과 같으므로 원하는 결과를 얻는다.
:::

::: 예시 6
Homology의 excision과 달리 degree에 대한 제한은 없앨 수 없다. $S^2$를 두 닫힌 반구 $D_+,D_-$의 합집합으로 보면 $D_+\cap D_-=S^1$이고, long exact sequence에 의하여 $\pi_i(D_\pm,S^1)\cong\pi_{i-1}(S^1)$이므로 두 pair는 모두 $1$-connected이다. 따라서 [정리 5](#thm5){: data-lid="con3j" }는 $\pi_2(D_+,S^1)\cong\mathbb{Z}$에서 $\pi_2(S^2,D_-)\cong\pi_2(S^2)$로의 homomorphism이 전사임을 준다. 그러나 $\pi_3(D_+,S^1)\cong\pi_2(S^1)=0$인 반면, $D_-$가 contractible이므로 [§호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="k2jpa" }에 의하여 $\pi_3(S^2,D_-)\cong\pi_3(S^2)\neq 0$이다.
:::

위의 예시에서 $\pi_3(S^2)\neq 0$인 것은 [§호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="7ue91" }의 isomorphism $\pi_3(S^2)\cong\pi_3(S^3)$과, $\id_{S^3}$이 $H_3$에 $0$이 아닌 homomorphism을 유도하므로 null-homotopic하지 않다는 사실로부터 바로 얻어지며 Hurewicz theorem을 필요로 하지 않는다.

::: 따름정리 7
$A\neq\emptyset$인 CW pair $(X,A)$와 정수 $r,s\geq 0$에 대하여, $(X,A)$가 $r$-connected이고 $A$가 $s$-connected라 하자. 그럼 quotient map이 유도하는 함수 $\pi_i(X,A)\rightarrow\pi_i(X/A)$는 $1\leq i\leq r+s$이면 전단사이고 $i=r+s+1$이면 전사이다.
:::
::: 증명
Base point $a_0\in A$를 $A$의 $0$-cell로 잡고, $A\times I$에서 $(A\times\{1\})\cup(\{a_0\}\times I)$를 한 점으로 줄인 reduced cone을 $CA$라 하자. $CA$는 contractible CW complex이고 $A\times\{0\}$을 $A$와 identify하면 $Z=X\cup CA$는 $X$와 $CA$를 subcomplex로 갖는 CW complex이며 $X\cap CA=A$이다. $\pi_k(CA,A)\cong\pi_{k-1}(A)$이므로 $(CA,A)$는 $(s+1)$-connected이고, [정리 5](#thm5){: data-lid="z6viw" }에 의하여 $\pi_i(X,A)\rightarrow\pi_i(Z,CA)$는 $i<r+s+1$이면 전단사이고 $i=r+s+1$이면 전사이다. 한편 $CA$가 contractible이므로 $\pi_i(Z)\rightarrow\pi_i(Z,CA)$는 전단사이고, [§CW 복체, ⁋따름정리 8](/ko/math/algebraic_topology/cw_complexes#cor8){: data-lid="w3e2l" }에 의하여 $Z\rightarrow Z/CA=X/A$는 homotopy equivalence이다. $\pi_i(Z)\rightarrow\pi_i(X/A)$는 $\pi_i(Z,CA)$를 지나므로 $\pi_i(Z,CA)\rightarrow\pi_i(X/A)$도 전단사이고, 이를 $\pi_i(X,A)\rightarrow\pi_i(Z,CA)$와 합성하면 quotient map이 유도하는 함수이다.
:::

## Freudenthal suspension theorem

Base point를 갖는 두 공간 $X,Y$의 *smash product* $X\wedge Y$는 $X\times Y$에서 $X\vee Y=(X\times\{y_0\})\cup(\{x_0\}\times Y)$를 한 점으로 줄인 공간이다. Base point를 보존하는 두 함수 $f,g$에 대하여 $f\times g$가 이들 사이에 유도하는 함수를 $f\wedge g$로 적는다. Base point $x_0$를 갖는 공간 $X$의 reduced suspension은 $\Sigma X=X\wedge S^1$, 즉 $X\times I$에서 $(X\times\partial I)\cup(\{x_0\}\times I)$를 한 점으로 줄인 공간이다. $\Sigma S^n\cong S^{n+1}$이고, base point를 보존하는 연속함수 $f$에 $\Sigma f=f\wedge\id_{S^1}$을 대응시키면 homomorphism

$$E:\pi_i(X)\rightarrow\pi_{i+1}(\Sigma X);\qquad[f]\mapsto[\Sigma f]$$

를 얻는다. 이를 *suspension homomorphism*이라 부른다.

::: 정리 8 (Freudenthal)
$n\geq 1$이고 $X$가 $(n-1)$-connected CW complex라 하자. 그럼 $E:\pi_i(X)\rightarrow\pi_{i+1}(\Sigma X)$는 $1\leq i<2n-1$이면 isomorphism이고 $i=2n-1$이면 전사이다.
:::
::: 증명
$\Sigma X$에서 suspension coordinate가 $[1/2,1]$에 속하는 점들의 집합을 $C_+$, $[0,1/2]$에 속하는 점들의 집합을 $C_-$라 하자. $x_0$이 $0$-cell이므로, $I$를 $1/2$에서 나누면 $\Sigma X$는 $C_+$와 $C_-$를 subcomplex로 갖는 CW complex이다. $C_\pm$는 $X$의 reduced cone이므로 contractible이고, 교집합 $C_+\cap C_-$는 $X$와 homeomorphic하다. $\pi_k(C_\pm,X)\cong\pi_{k-1}(X)$이므로 $(C_\pm,X)$는 $n$-connected이다. 다음의 diagram

{% diagram Math/Algebraic_Topology/Homotopy_Excision-4.svg width="17.63em" alt="suspension homomorphism과 excision" %}

에서 왼쪽의 $\partial$과 오른쪽의 homomorphism은 $C_\pm$가 contractible이므로 isomorphism이고, 위쪽의 homomorphism은 [정리 5](#thm5){: data-lid="omhuv" }에 의하여 $i+1<2n$이면 isomorphism, $i+1=2n$이면 전사이다. 따라서 이 diagram이 commute하는 것을 보이면 충분하다.

$f:(I^i,\partial I^i)\rightarrow(X,x_0)$에 대하여 $F_s:I^{i+1}\rightarrow\Sigma X$를

$$F_s(x,t)=\left[f(x),\frac{1+t-s(1-t)}{2}\right]$$

로 정의하자. $x\in\partial I^i$이거나 $t=1$이면 이 값은 base point이고, $t=0$이면 suspension coordinate가 $(1-s)/2$이므로 $F_s$는 $(\Sigma X,C_-)$로의 homotopy이다. $F_0$의 image는 $C_+$에 포함되고 $F_0(x,0)=[f(x),1/2]$이므로 $\partial[F_0]=[f]$이다. 한편 $F_1(x,t)=[f(x),t]$는 $\Sigma f$이다. 즉 $[F_0]\in\pi_{i+1}(C_+,X)$의 $\pi_{i+1}(\Sigma X,C_-)$에서의 image는 $E[f]$의 image와 같다.
:::

::: 따름정리 9
$n\geq 1$에 대하여 degree가 정의하는 함수 $\pi_n(S^n)\rightarrow\mathbb{Z}$는 isomorphism이다. 따라서 $\pi_n(S^n)$은 $[\id_{S^n}]$이 생성하는 infinite cyclic group이다.
:::
::: 증명
$S^n$은 $(n-1)$-connected이므로 [정리 8](#thm8){: data-lid="bxc45" }에 의하여 $E:\pi_n(S^n)\rightarrow\pi_{n+1}(S^{n+1})$은 $n\geq 1$이면 전사이다. $\pi_1(S^1)$은 $[\id_{S^1}]$이 생성하고 $E[\id_{S^n}]=[\id_{S^{n+1}}]$이므로, 모든 $n$에 대하여 $\pi_n(S^n)$은 $[\id_{S^n}]$이 생성하는 cyclic group이다. 한편 $\pi_n(S^n)$에서의 합 $f+g$는 $S^n\rightarrow S^n\vee S^n\rightarrow S^n$으로 주어지므로 $H_n$에서 $(f+g)_\ast=f_\ast+g_\ast$이고, 따라서 degree는 homomorphism이다. $\deg\id_{S^n}=1$이므로 이는 isomorphism이다.
:::

특히 $n\geq 2$이면 $S^n$이 단순연결이므로 [§CW 복체, ⁋명제 9](/ko/math/algebraic_topology/cw_complexes#prop9){: data-lid="d0j8x" }에 의하여 두 연속함수 $S^n\rightarrow S^n$은 degree가 같으면 homotopic하다.

## Hurewicz theorem

다음으로 sphere들의 wedge sum에 한 차원 높은 cell을 붙인 공간의 homotopy group을 계산한다. 이는 임의의 $(n-1)$-connected CW complex의 $\pi_n$을 결정한다.

::: 명제 10
$n\geq 2$라 하자.

1. $\pi_n(\bigvee_\alpha S^n_\alpha)$는 inclusion $S^n_\alpha\hookrightarrow\bigvee_\alpha S^n_\alpha$들을 basis로 갖는 free abelian group이다.
2. $X$가 $\bigvee_\alpha S^n_\alpha$에 base point를 보존하는 attaching map $\varphi_\beta:S^n\rightarrow\bigvee_\alpha S_\alpha^n$을 따라 $(n+1)$-cell들을 붙인 공간이라면, $\pi_{n+1}(X,\bigvee_\alpha S^n_\alpha)$는 characteristic map $\Phi_\beta$들을 basis로 갖는 free abelian group이고

    $$\pi_n(X)\cong\pi_n\Bigl(\bigvee_\alpha S^n_\alpha\Bigr)\Big/\bigl\langle[\varphi_\beta]\bigr\rangle_\beta$$

    이다.
:::
::: 증명
1. 유한 개의 cell을 갖는 CW complex들은 compact Hausdorff이므로, 이들의 유한한 곱은 cell들의 곱을 cell로 갖는 CW complex이다. 따라서 유한 개의 sphere에 대하여, $\prod_\alpha S^n_\alpha$는 $\bigvee_\alpha S^n_\alpha$를 subcomplex로 갖고 나머지 cell의 차원은 $2n$ 이상이다. 따라서 [§CW 복체, ⁋보조정리 17](/ko/math/algebraic_topology/cw_complexes#lem17){: data-lid="96rsz" }에 의하여 이 pair는 $(2n-1)$-connected이고, $n<2n-1$이므로 $\pi_n(\bigvee_\alpha S^n_\alpha)\cong\pi_n(\prod_\alpha S^n_\alpha)\cong\bigoplus_\alpha\pi_n(S_\alpha^n)$이다. 이제 [따름정리 9](#cor9){: data-lid="y4vku" }로부터 원하는 결과를 얻는다. 일반적인 경우, [§CW 복체, ⁋명제 2](/ko/math/algebraic_topology/cw_complexes#prop2){: data-lid="v1eq8" }에 의하여 $S^n$에서 오는 함수와 그 homotopy는 유한 개의 sphere의 wedge sum을 지나므로 유한한 경우로부터 따라온다.
2. $A=\bigvee_\alpha S^n_\alpha$라 하자. $(X,A)$는 $n$-connected이고 $A$는 $(n-1)$-connected이며 $n\geq 2$에서 $n+1\leq n+(n-1)$이므로, [따름정리 7](#cor7){: data-lid="0nh2y" }에 의하여 $\pi_{n+1}(X,A)\cong\pi_{n+1}(X/A)$이다. $X/A$는 $\bigvee_\beta S^{n+1}_\beta$이고 $\Phi_\beta$는 그 $\beta$번째 inclusion으로 옮겨지므로 첫째 결과에 의하여 $\pi_{n+1}(X,A)$에 대한 주장을 얻는다. 이제 exact sequence

    $$\pi_{n+1}(X,A)\overset{\partial}{\rightarrow}\pi_n(A)\rightarrow\pi_n(X)\rightarrow\pi_n(X,A)=0$$

    에서 $\partial[\Phi_\beta]=[\varphi_\beta]$이므로 나머지 주장을 얻는다.
:::

Hurewicz homomorphism $h_n:\pi_n(X)\rightarrow H_n(X)$는 $[f]\mapsto f_\ast[S^n]$으로 주어진다.

::: 명제 11
[§호모토피의 계산, ⁋정리 2](/ko/math/algebraic_topology/fibrations#thm2){: data-lid="0kjsq" }가 성립한다. 즉 path-connected space $X$에 대하여 다음이 성립한다.

1. $h_1$은 전사이고 그 kernel은 $\pi_1(X)$의 commutator subgroup이다.
2. $n\geq 2$이고 $X$가 $(n-1)$-connected이면 $h_n$은 isomorphism이고 $h_{n+1}$은 전사이다.
:::
::: 증명
Weak homotopy equivalence는 homotopy group과 homology의 isomorphism을 유도하고 $h_n$은 자연스러우므로, [§CW 복체, ⁋정리 20](/ko/math/algebraic_topology/cw_complexes#thm20){: data-lid="e43o9" }과 [§CW 복체, ⁋명제 22](/ko/math/algebraic_topology/cw_complexes#prop22){: data-lid="ezm8k" }에 의하여 $X$가 CW complex이고 $X^{n-1}$이 한 점이라 해도 된다. 그 구성에서 attaching map은 모두 base point를 보존한다. $X^n$은 $\bigvee_\alpha S^n_\alpha$이고, $X^{n+1}$은 여기에 $\varphi_\beta$를 따라 $(n+1)$-cell을 붙인 공간이다. 또 $\pi_n(X^{n+1})\cong\pi_n(X)$, $H_n(X^{n+1})\cong H_n(X)$이고, cellular homology의 계산에 의하여

$$H_n(X^{n+1})\cong H_n(X^n)/\langle(\varphi_\beta)_\ast[S^n]\rangle_\beta$$

이다.

1. $n=1$이라 하자. 우선 $\pi_1(X^1)$은 inclusion $S^1_\alpha\hookrightarrow X^1$들을 generator로 갖는 free group이다. 유한 개의 circle의 wedge sum을, circle 하나와 나머지 circle들의 wedge sum에 각각 base point의 contractible한 근방을 더한 두 열린집합으로 덮으면, 교집합이 contractible이므로 [§피복공간, ⁋따름정리 14](/ko/math/algebraic_topology/covering_spaces#cor14){: data-lid="3o2w2" }와 circle의 개수에 대한 귀납법으로 이를 얻는다. 일반적인 경우는 [§CW 복체, ⁋명제 2](/ko/math/algebraic_topology/cw_complexes#prop2){: data-lid="jxjox" }에 의하여 loop와 그 homotopy가 유한 개의 circle의 wedge sum을 지난다는 것으로부터 따라온다.

    다음으로 $\pi_1(X^2)$는 $\pi_1(X^1)$을 $[\varphi_\beta]$들이 생성하는 normal subgroup으로 나눈 것이다. 이를 보이기 위해 connected CW complex $Y$에 $\varphi:S^1\rightarrow Y$를 따라 $2$-cell $e$ 하나를 붙인 공간을, $e$와 $e$의 중심을 뺀 여집합 $V$의 두 열린집합으로 덮자. $e$는 contractible이고 $V$는 $Y$로 strong deformation retract하며, $e\cap V$의 fundamental group은 infinite cyclic이고 그 generator는 $V$에서 $[\varphi]$의 conjugate로 옮겨진다. 따라서 [§피복공간, ⁋따름정리 14](/ko/math/algebraic_topology/covering_spaces#cor14){: data-lid="ejwdt" }에 의하여 $\pi_1(Y\cup e)$는 $\pi_1(Y)$를 $[\varphi]$가 생성하는 normal subgroup으로 나눈 것이다. 이를 반복하면 유한 개의 $2$-cell을 붙인 경우를 얻고, 일반적인 경우는 다시 [§CW 복체, ⁋명제 2](/ko/math/algebraic_topology/cw_complexes#prop2){: data-lid="ihh5n" }로부터 따라온다.

    $H_1(X^1)$은 $S^1_\alpha$들을 basis로 갖는 free abelian group이므로 $h_1:\pi_1(X^1)\rightarrow H_1(X^1)$은 abelianization이고, 따라서 $H_1(X^2)$는 $\pi_1(X^2)$의 abelianization이다.
2. $n\geq 2$이면 [명제 10](#prop10){: data-lid="qmdp2" }에 의하여 $h_n:\pi_n(X^n)\rightarrow H_n(X^n)$은 basis를 basis로 옮기므로 isomorphism이고, $\pi_n(X^{n+1})$과 $H_n(X^{n+1})$은 서로 대응되는 subgroup으로 나눈 quotient이므로 $h_n$은 isomorphism이다.

    $h_{n+1}$에 대하여, $H_{n+1}(X^{n+1})\rightarrow H_{n+1}(X)$가 전사이므로 $X=X^{n+1}$이라 해도 된다. $c\in H_{n+1}(X)$의 $H_{n+1}(X,X^n)$에서의 image를 $\bar{c}$라 하자. [명제 10](#prop10){: data-lid="2hqt9" }에 의하여 $[\Phi]\mapsto\Phi_\ast[D^{n+1}]$이 정의하는 homomorphism $\pi_{n+1}(X,X^n)\rightarrow H_{n+1}(X,X^n)$은 basis를 basis로 옮기므로 isomorphism이고, $\bar{c}$에 대응되는 원소를 $\gamma$라 하자. $\partial\gamma\in\pi_n(X^n)$의 $h_n$에 의한 image는 $\partial\bar{c}=0$이고 $h_n$은 $X^n$에서 isomorphism이므로 $\partial\gamma=0$이다. 따라서 $\gamma$는 적당한 $\gamma'\in\pi_{n+1}(X)$에서 오고, $h_{n+1}(\gamma')$과 $c$는 $H_{n+1}(X,X^n)$에서 같은 image를 갖는다. $H_{n+1}(X^n)=0$이므로 $H_{n+1}(X)\rightarrow H_{n+1}(X,X^n)$은 단사이고 $h_{n+1}(\gamma')=c$이다.
:::

이를 이용하면 단순연결인 공간에 대해서는 homotopy group 대신 homology로 homotopy equivalence를 판정할 수 있다.

::: 따름정리 12
단순연결 CW complex 사이의 연속함수 $f:X\rightarrow Y$가 모든 $n$에 대하여 isomorphism $H_n(X)\rightarrow H_n(Y)$를 유도한다면 $f$는 homotopy equivalence이다.
:::
::: 증명
[§CW 복체, ⁋정리 18](/ko/math/algebraic_topology/cw_complexes#thm18){: data-lid="g36ax" }에 의하여 $f$가 cellular라 해도 되고, 그럼 mapping cylinder $M$은 $X$를 subcomplex로 갖는 CW complex이다. $M$의 cell은 $Y$의 cell들과, $X$의 각각의 $k$-cell $e$에 대한 $k$-cell $e\times\{0\}$과 $(k+1)$-cell $e\times(0,1)$이고, $f$가 cellular이므로 $e\times(0,1)$의 boundary는 $M$의 $k$-skeleton에 포함되기 때문이다. 가정에 의하여 모든 $n$에 대하여 $H_n(M,X)=0$이다. $X$가 path-connected이고 $\pi_1(M)=0$이므로 $(M,X)$는 $1$-connected이다. 이제 $n\geq 2$이고 $(M,X)$가 $(n-1)$-connected라 하자. $X$가 $1$-connected이므로 [따름정리 7](#cor7){: data-lid="bi3do" }에 의하여 $i\leq n$이면 $\pi_i(M,X)\cong\pi_i(M/X)$이다. 따라서 $M/X$는 $(n-1)$-connected이고, [명제 11](#prop11){: data-lid="a3wpm" }에 의하여

$$\pi_n(M,X)\cong\pi_n(M/X)\cong H_n(M/X)\cong H_n(M,X)=0$$

이므로 $(M,X)$는 $n$-connected이다. 귀납적으로 $X\hookrightarrow M$이 weak homotopy equivalence이므로 $f$도 그러하고, [§CW 복체, ⁋정리 14](/ko/math/algebraic_topology/cw_complexes#thm14){: data-lid="m8jq1" }에 의하여 $f$는 homotopy equivalence이다.
:::

## Stable homotopy group

[정리 8](#thm8){: data-lid="3aqte" }에서 suspension을 한 번 할 때마다 공간의 connectivity는 $1$씩 커지지만, $E$가 isomorphism인 범위는 $2$씩 커진다. 따라서 suspension을 반복하면 homotopy group은 결국 변하지 않게 된다.

::: 정의 13
Base point를 갖는 CW complex $X$와 정수 $n$에 대하여, $X$의 $n$번째 *stable homotopy group*을 다음의 식

$$\pi_n^s(X)=\varinjlim\left(\cdots\rightarrow\pi_{n+k}(\Sigma^kX)\overset{E}{\rightarrow}\pi_{n+k+1}(\Sigma^{k+1}X)\rightarrow\cdots\right)$$

으로 정의한다. 여기서 $k\geq 0$은 $n+k\geq 2$인 정수 위를 움직인다. $\pi_n^s=\pi_n^s(S^0)$로 적는다.
:::

::: 명제 14
$\pi_{n+k}(\Sigma^kX)\rightarrow\pi_n^s(X)$는 $k\geq n+2$이고 $n+k\geq 2$이면 isomorphism이다. $X$가 connected이면 $k\geq n$이고 $n+k\geq 2$일 때 이미 isomorphism이다. 특히 $k\geq n+2$이고 $n+k\geq 2$이면 $\pi_n^s\cong\pi_{n+k}(S^k)$이고, $n<0$이면 $\pi_n^s(X)=0$이다.
:::
::: 증명
$\Sigma^kX=X\wedge S^k$는 $X$의 base point가 아닌 $m$-cell마다 $(m+k)$-cell을 하나씩 갖고, 나머지 cell은 base point뿐이다. 따라서 [§CW 복체, ⁋따름정리 19](/ko/math/algebraic_topology/cw_complexes#cor19){: data-lid="snlt6" }에 의하여 $k\geq 1$이면 $\Sigma^kX$는 $(k-1)$-connected이고, [정리 8](#thm8){: data-lid="f8kie" }에 의하여 $E:\pi_{n+k}(\Sigma^kX)\rightarrow\pi_{n+k+1}(\Sigma^{k+1}X)$는 $n+k<2k-1$, 즉 $k\geq n+2$이면 isomorphism이다. $k$가 더 커져도 이 조건은 유지되므로 첫째 주장을 얻는다. $X$가 connected이면 [§CW 복체, ⁋정리 20](/ko/math/algebraic_topology/cw_complexes#thm20){: data-lid="jmndr" }에 의하여 $0$-skeleton이 한 점인 CW complex $Z$와 base point를 보존하는 weak homotopy equivalence $Z\rightarrow X$가 존재한다. [§CW 복체, ⁋정리 13](/ko/math/algebraic_topology/cw_complexes#thm13){: data-lid="ng8bt" }의 base point가 있는 경우를 사용하여 [§CW 복체, ⁋정리 14](/ko/math/algebraic_topology/cw_complexes#thm14){: data-lid="p8q1a" }의 증명을 반복하면, 이는 base point를 고정하는 homotopy에 대하여 homotopy equivalence이다. 따라서 $X$를 $Z$로 바꾸어도 되므로 $\Sigma^kX$는 $k$-connected이고, 조건은 $n+k<2k+1$, 즉 $k\geq n$이 된다. $n<0$이면 충분히 큰 $k$에 대하여 $n+k\leq k-1$이므로 $\pi_{n+k}(\Sigma^kX)=0$이다.
:::

::: 예시 15
[따름정리 9](#cor9){: data-lid="wjvuo" }에 의하여 $\pi_0^s\cong\mathbb{Z}$이다. $n=1$이면 [명제 14](#prop14){: data-lid="yy385" }에 의하여 $\pi_1^s\cong\pi_4(S^3)$이다. Hopf fibration $p:S^3\rightarrow S^2$의 homotopy class를 $\eta$로 적으면 [§호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="alfdz" }에 의하여 $\pi_3(S^2)$는 $\eta$가 생성하는 infinite cyclic group이고, $n=2$일 때의 [정리 8](#thm8){: data-lid="p3zkc" }에 의하여 $E:\pi_3(S^2)\rightarrow\pi_4(S^3)$은 전사이다. 따라서 $\pi_1^s$는 $E\eta$가 생성하는 cyclic group이다. $\pi_3(S^2)$은 $n=2$일 때의 [정리 8](#thm8){: data-lid="zv10h" }에서 isomorphism의 범위 $i<3$을 벗어나므로, $E$가 이 degree에서 단사인지는 이 정리로부터 알 수 없다.
:::

---

**참고문헌**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[May]** J. P. May, *A Concise Course in Algebraic Topology*. University of Chicago Press, 1999.  
**[tD]** T. tom Dieck, *Algebraic Topology*. European Mathematical Society, 2008.
