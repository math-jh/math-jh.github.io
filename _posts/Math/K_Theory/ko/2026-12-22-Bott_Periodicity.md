---
title: "Bott 주기성"
description: "Clutching function으로 X×S² 위의 vector bundle을 기술하고, Laurent polynomial 근사와 선형화, 고윳값에 따른 분해로 external product 정리를 증명한다. 이로부터 Bott periodicity와 infinite unitary group의 homotopy group을 얻는다."
excerpt: "Clutching function, external product 정리의 증명, Bott periodicity와 unitary group의 homotopy group"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/bott_periodicity
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 2

published: false

---

[§위상적 K-이론, ⁋정의 6](/ko/math/k-theory/topological_k_theory#def6){: data-lid="47lfz" }의 $K^0(X)$는 정의만으로는 거의 계산할 수 없다. 이 글의 목표는 $K^0(X\times S^2)$를 $K^0(X)$로 나타내는 것이며, 그 결과는 reduced $K$-theory가 $S^2$와의 smash product에 의해 변하지 않는다는 Bott periodicity이다. 증명의 방법은 직접적이다. $X\times S^2$ 위의 bundle은 $S^2$를 두 disk로 나누고 그 boundary를 따라 $X$ 위의 bundle을 자기 자신과 붙여 얻어지며, 붙이는 함수를 Laurent polynomial, polynomial, linear function으로 차례로 바꾸어 결국 $1$과 $z$만 남긴다.

앞 글과 마찬가지로 vector bundle은 complex vector bundle을 뜻한다.

## Clutching function

두 조각 위의 bundle을 붙이는 구성을 정당화하기 위해 우선 다음의 확장 결과를 준비한다.

::: 보조정리 1
Compact Hausdorff space $Y$와 그 closed subset $A$, 그리고 $Y$ 위의 vector bundle $E,F$가 주어졌다 하자.

1. $E\vert_A$의 임의의 continuous section은 $E$의 continuous section으로 확장된다.
2. 임의의 isomorphism $\varphi:E\vert_A\rightarrow F\vert_A$는 $A$의 적당한 열린근방 $U$ 위의 isomorphism $E\vert_U\rightarrow F\vert_U$로 확장된다.
:::
::: 증명
1. $Y$는 compact Hausdorff이므로 normal이고, 따라서 각 점은 $\cl(W)$ 위에서 $E$가 trivial인 열린근방 $W$를 갖는다. 이들 중 유한 개 $W_1,\ldots,W_m$으로 $Y$를 덮자. $E\vert_A$의 section $s$를 $A\cap\cl(W_i)$로 제한한 것은 유한 개의 연속함수로 주어지므로, [\[위상수학\] §Urysohn 보조정리와 Tietze 확장정리, ⁋따름정리 7](/ko/math/topology/urysohn_and_tietze#cor7){: data-lid="nngvb" }을 그 실수부와 허수부에 적용하여 $E\vert_{\cl(W_i)}$의 section $s_i$로 확장할 수 있다. 이제 $(W_i)$에 종속된 partition of unity $(\phi_i)$를 잡으면 ([\[위상수학\] §파라콤팩트 공간과 단위분할, ⁋정리 11](/ko/math/topology/paracompact_spaces#thm11){: data-lid="zyxhn" }) $\sum_i\phi_is_i$가 원하는 확장이다.
2. $\varphi$는 vector bundle $\Hom(E,F)$의 $A$ 위에서의 section이므로 첫째 결과에 의하여 morphism $\widetilde{\varphi}:E\rightarrow F$로 확장된다. $\widetilde{\varphi}$가 isomorphism인 점들의 집합은 열린집합이고 $A$를 포함하므로 이를 $U$로 두면 된다.
:::

::: 보조정리 2
$Y$가 compact Hausdorff space라 하자.

1. $Y$가 두 closed subset $A,B$의 합집합이고, $A$ 위의 vector bundle $E_A$, $B$ 위의 vector bundle $E_B$와 isomorphism $\varphi:E_A\vert_{A\cap B}\rightarrow E_B\vert_{A\cap B}$가 주어졌다 하자. 그럼 $E_A\sqcup E_B$에서 $v\in E_A\vert_{A\cap B}$와 $\varphi(v)$를 identify하여 얻어지는 공간 $E_A\cup_\varphi E_B$는 $Y$ 위의 vector bundle이다.
2. $A$가 $Y$의 공집합이 아닌 closed subset이고, $Y$ 위의 vector bundle $E$와 trivialization $h:E\vert_A\rightarrow A\times\mathbb{C}^n$이 주어졌다 하자. 모든 $a,a'\in A$와 $v\in\mathbb{C}^n$에 대하여 $h^{-1}(a,v)$와 $h^{-1}(a',v)$를 identify하여 얻어지는 공간 $E/h$는 $Y/A$ 위의 vector bundle이고, quotient map $\pi:Y\rightarrow Y/A$에 대하여 $\pi^\ast(E/h)\cong E$이다.
:::
::: 증명
1. $A\cap B$에 속하지 않는 점의 근방에서는 자명하다. $x\in A\cap B$라 하고, $x$의 $A$에서의 closed neighborhood $V$ 위에서 $E_A$의 trivialization을 잡자. 이를 $\varphi$로 옮기면 $V\cap B$ 위에서 $E_B$의 trivialization을 얻고, [보조정리 1](#lem1){: data-lid="tlqua" }을 $B$와 closed subset $V\cap B$에 적용하면 이는 $B$에서 $V\cap B$의 열린근방 $W$ 위의 trivialization으로 확장된다. 이제 $x$의 $Y$에서의 열린근방 $N$을 $N\cap A\subseteq V$, $N\cap B\subseteq W$이도록 잡으면, 두 trivialization은 $N\cap A\cap B$ 위에서 $\varphi$를 통해 일치한다. $N\cap A$와 $N\cap B$는 $N$의 closed subset이므로 이들을 이어 붙인 것은 $N$ 위의 trivialization이다.
2. $Y$가 normal이므로 $Y/A$는 compact Hausdorff이다. [보조정리 1](#lem1){: data-lid="y7otl" }에 의하여 $h$는 $A$의 열린근방 $U$ 위의 trivialization $\widetilde{h}:E\vert_U\rightarrow U\times\mathbb{C}^n$으로 확장된다. $U/A$는 $Y/A$에서 점 $A/A$의 열린근방이다. $\pi:Y\rightarrow Y/A$는 closed이고 각 점의 preimage가 compact이므로 [\[위상수학\] §고유사상, ⁋정리 6](/ko/math/topology/proper_maps#thm6){: data-lid="yyfaa" }에 의하여 universally closed이고, [\[위상수학\] §고유사상, ⁋명제 3](/ko/math/topology/proper_maps#prop3){: data-lid="ca4mb" }에 의하여 그 restriction $U\rightarrow U/A$도 그러하다. 즉 $U\times\mathbb{C}^n\rightarrow(U/A)\times\mathbb{C}^n$은 closed인 전사 연속함수이므로 quotient map이다. 따라서 $\widetilde{h}$는 $E/h$의 $U/A$ 위에서의 trivialization을 유도한다. $Y\setminus A$ 위에서는 $E/h$가 $E$와 같다. 또 $E\rightarrow E/h$는 모든 fiber에서 isomorphism이고 $\pi$를 덮으므로 isomorphism $E\cong\pi^\ast(E/h)$를 준다.
:::

가장 간단한 적용은 sphere $S^k$를 upper hemisphere $D_+$와 lower hemisphere $D_-$로 나누는 것이다. $D_+\cap D_-=S^{k-1}$이고, 연속함수 $f:S^{k-1}\rightarrow\GL(n;\mathbb{C})$가 주어지면 [보조정리 2](#lem2){: data-lid="rjxl1" }로 $D_+\times\mathbb{C}^n$의 $(x,v)$와 $D_-\times\mathbb{C}^n$의 $(x,f(x)v)$를 붙여 $S^k$ 위의 rank $n$ bundle $E_f$를 얻는다. 이 때 $f$를 $E_f$의 *clutching function*이라 부른다.

{% diagram Math/K_Theory/Bott_Periodicity-1.svg width="26.54em" alt="두 hemisphere 위의 trivial bundle을 clutching function으로 붙이는 것" %}

::: 명제 3
임의의 $k\geq 1$과 $n\geq 0$에 대하여, $[f]\mapsto E_f$는 일대일 대응 $[S^{k-1},\GL(n;\mathbb{C})]\rightarrow\operatorname{Vect}_n(S^k)$이다.
:::
::: 증명
Homotopy $f_t$가 주어지면 같은 방식으로 $S^k\times[0,1]$ 위의 bundle을 만들 수 있고, 그 양 끝으로의 restriction이 $E_{f_0}$과 $E_{f_1}$이다. 두 inclusion $S^k\rightarrow S^k\times[0,1]$이 homotopic하므로 [\[대수적 위상수학\] §분류공간, ⁋명제 4](/ko/math/algebraic_topology/classifying_spaces#prop4){: data-lid="hyo8o" }의 complex 판본과 [\[대수적 위상수학\] §분류공간, ⁋정리 5](/ko/math/algebraic_topology/classifying_spaces#thm5){: data-lid="fs06e" }에 의하여 $E_{f_0}\cong E_{f_1}$이고, 따라서 주어진 함수는 잘 정의된다. $D_\pm$가 contractible이므로 $S^k$ 위의 임의의 bundle은 $D_\pm$ 위에서 trivial이고, 두 trivialization을 $S^{k-1}$ 위에서 비교하면 이 bundle은 $E_f$의 꼴이다. 즉 이 함수는 전사이다.

이제 $E_f\cong E_g$라 하자. 이 isomorphism을 $D_\pm$로 제한한 것은 연속함수 $h_\pm:D_\pm\rightarrow\GL(n;\mathbb{C})$로 주어지고, $S^{k-1}$ 위에서 $gh_+=h_-f$가 성립한다. $D_\pm$가 contractible이고 $\GL(n;\mathbb{C})$가 path-connected이므로 $h_\pm$는 상수함수 $1$과 homotopic하고, 따라서 $f\simeq h_-f=gh_+\simeq g$이다.
:::

특히 $\GL(n;\mathbb{C})$가 path-connected이므로 $S^1$ 위의 모든 complex vector bundle은 trivial이다.

이제 같은 구성을 $X$를 parameter로 두고 반복한다. $S^2$를 $\CP^1=\mathbb{C}\cup\{\infty\}$로 보고, $z\in\mathbb{C}$는 $(z,1)$이 span하는 직선에, $\infty$는 $(1,0)$이 span하는 직선에 대응시키자.

$$D_0=\{z\in\mathbb{C}\mid\lvert z\rvert\leq 1\},\qquad D_\infty=\{z\in\mathbb{C}\mid\lvert z\rvert\geq 1\}\cup\{\infty\}$$

으로 두면 $D_0\cap D_\infty=S^1$이다. $S^2$의 base point는 $1\in S^1$로 고정한다.

::: 정의 4
Compact Hausdorff space $X$ 위의 vector bundle $E$에 대하여, $E$의 *clutching function*은 $E$를 $X\times S^1$로 pullback한 bundle의 automorphism $f$, 즉 $(x,z)\in X\times S^1$에 연속적으로 의존하는 linear automorphism들 $f(x,z):E_x\rightarrow E_x$이다. 이 때 $E\times D_0$의 $(v,z)$와 $E\times D_\infty$의 $(f(x,z)v,z)$를 ($v\in E_x$, $z\in S^1$) identify하여 얻어지는 $X\times S^2$ 위의 vector bundle을 $[E,f]$로 적는다.
:::

이것이 vector bundle인 것은 [보조정리 2](#lem2){: data-lid="4r72j" }의 첫째 결과이다. 앞으로 clutching function들 사이의 homotopy는 clutching function들을 지나는 것만을 뜻하며, 이는 $X\times[0,1]$ 위의 bundle $E\times[0,1]$의 clutching function과 같다.

::: 명제 5
Compact Hausdorff space $X$ 위의 vector bundle $E,E'$과 이들의 clutching function $f,f'$에 대하여 다음이 성립한다.

1. $E$의 두 clutching function $f_0,f_1$이 homotopic하면 $[E,f_0]\cong[E,f_1]$이다.
2. $E$의 automorphism $g$에 대하여 $[E,gf]\cong[E,f]\cong[E,fg]$이다.
3. $[E,f]\oplus[E',f']\cong[E\oplus E',f\oplus f']$이고 $[E,f]\otimes[E',f']\cong[E\otimes E',f\otimes f']$이다.
4. $X\times S^2$ 위의 임의의 vector bundle $F$에 대하여, $E=F\vert_{X\times\{1\}}$이라 하면 $f(x,1)=\id$이고 $F\cong[E,f]$인 clutching function $f$를 다음과 같이 얻는다. $X\times\{1\}$ 위에서 항등함수인 두 isomorphism $h_0:F\vert_{X\times D_0}\rightarrow E\times D_0$, $h_\infty:F\vert_{X\times D_\infty}\rightarrow E\times D_\infty$를 잡고 $f=h_\infty h_0^{-1}$로 둔다. 이 때 $f$의 homotopy class는 $h_0,h_\infty$의 선택에 의존하지 않는다.
:::
::: 증명
1. Homotopy $f_t$는 $X\times[0,1]\times S^2$ 위의 bundle $[E\times[0,1],f_t]$를 정의하고, 그 양 끝으로의 restriction은 homotopic한 두 inclusion을 따른 pullback이므로 [\[대수적 위상수학\] §분류공간, ⁋정리 5](/ko/math/algebraic_topology/classifying_spaces#thm5){: data-lid="k6taw" }에 의하여 isomorphic하다.
2. $E\times D_0$ 위에서 항등함수, $E\times D_\infty$ 위에서 $g$인 함수는 isomorphism $[E,f]\rightarrow[E,gf]$를 정의하고, $E\times D_0$ 위에서 $g$, $E\times D_\infty$ 위에서 항등함수인 함수는 isomorphism $[E,fg]\rightarrow[E,f]$를 정의한다.
3. 정의에서 분명하다.
4. $D_0$는 convex이므로, $X\times D_0$의 항등함수는 $(x,z)\mapsto(x,1)$과 homotopic하고 따라서 isomorphism $F\vert_{X\times D_0}\cong E\times D_0$가 존재한다. 이를 $X\times\{1\}$로 제한하여 얻어지는 $E$의 automorphism의 역을 합성하면 원하는 $h_0$을 얻고, $h_\infty$도 마찬가지이다. 그럼 $h_0$과 $h_\infty$가 isomorphism $F\cong[E,f]$를 정의한다. 다른 선택 $h_0'$은 $X\times\{1\}$ 위에서 항등함수인 $E\times D_0$의 automorphism $a$에 대하여 $h_0'=ah_0$의 꼴이고, 다음의 식

    $$a_t(x,z)=a(x,(1-t)z+t)$$

    는 $a$와 항등함수 사이의 homotopy이다. $D_\infty$에서도 coordinate $1/z$를 사용하여 같은 논증을 반복할 수 있으므로, 새로운 선택으로부터 얻어지는 clutching function은 $f$와 homotopic하다.
:::

## External product 정리

$H$를 $S^2=\CP^1$ 위의 tautological line bundle이라 하자. $D_0$ 위에서는 $(z,1)$이, $D_\infty$ 위에서는 $(1,z^{-1})$이 $H$의 어디서도 $0$이 아닌 section이고, $S^1$ 위에서 $c(z,1)=cz(1,z^{-1})$이므로 $H$는 clutching function $z$로 주어진다. 즉 $X$가 한 점일 때 $H=[\mathbb{C},z]$이다. 일반적으로 $X$ 위의 bundle $E$에 대하여 [명제 5](#prop5){: data-lid="8zj1j" }로부터

$$E\boxtimes H=[E,z],\qquad[E,f]\otimes\pr_2^\ast H^{\otimes n}\cong[E,z^nf]\quad(n\in\mathbb{Z})\tag{1}$$

를 얻는다. 여기서 $H^{\otimes(-1)}$은 $H$의 dual bundle이고, 이는 clutching function $z^{-1}$로 주어진다.

::: 명제 6
$K^0(S^2)$에서 $([H]-1)^2=0$이다. 특히 $[H]$는 가역이고 $[H]^{-1}=2-[H]$이다.
:::
::: 증명
$\GL(2;\mathbb{C})$는 path-connected이므로, 항등행렬과 두 coordinate를 바꾸는 행렬 $\tau$를 잇는 path $\tau_t$가 존재한다. 그럼

$$\begin{pmatrix}z&0\\0&1\end{pmatrix}\tau_t\begin{pmatrix}z&0\\0&1\end{pmatrix}\tau_t^{-1}$$

는 $\begin{pmatrix}z^2&0\\0&1\end{pmatrix}$과 $\begin{pmatrix}z&0\\0&z\end{pmatrix}$ 사이의 homotopy이다. 따라서 [명제 5](#prop5){: data-lid="nb0im" }에 의하여 $H^{\otimes 2}\oplus\varepsilon^1\cong H\oplus H$이고, $K^0(S^2)$에서 $[H]^2+1=2[H]$이다. 이 식을 정리하면 $[H](2-[H])=1$이다.
:::

따라서 $\y\mapsto[H]$는 ring homomorphism $\mathbb{Z}[\y]/(\y-1)^2\rightarrow K^0(S^2)$를 정의하고, 이를 external product와 합성하면 ring homomorphism

$$\mu:K^0(X)\otimes_\mathbb{Z}\mathbb{Z}[\y]/(\y-1)^2\rightarrow K^0(X\times S^2)$$

를 얻는다. 이 글의 핵심은 다음 정리이다.

::: 정리 7 (External product 정리)
임의의 compact Hausdorff space $X$에 대하여 $\mu$는 ring isomorphism이다. 즉, $K^0(X\times S^2)$의 임의의 원소는 $\alpha,\beta\in K^0(X)$에 대하여

$$\pr_1^\ast\alpha+\beta\boxtimes([H]-1)$$

의 꼴로 유일하게 나타난다.
:::

$X$가 한 점이면 $K^0(S^2)=\mathbb{Z}[\y]/(\y-1)^2$이다. 정리의 증명은 다음 세 절에 걸쳐 이루어진다. 우선 clutching function을 Laurent polynomial로, 이를 다시 $z$에 대한 일차식으로 바꾸고, 일차식의 경우 $E$를 고윳값의 위치에 따라 분해하여 $\mu$가 전사임을 보인다. 그 다음 이 분해로부터 $\mu$의 왼쪽 역함수를 만든다.

## Laurent polynomial 근사와 선형화

$E$의 clutching function $\ell$이 $E$의 bundle endomorphism $a_i$들에 대하여

$$\ell(x,z)=\sum_{\lvert i\rvert\leq n}a_i(x)z^i$$

의 꼴일 때 이를 *Laurent polynomial clutching function*이라 부르고, 음의 degree의 항이 없으면 *polynomial clutching function*이라 부른다. 각각의 $a_i(x)$는 가역일 필요가 없다.

::: 보조정리 8
$E$가 compact Hausdorff space $X$ 위의 vector bundle이라 하자.

1. $E$의 임의의 clutching function은 Laurent polynomial clutching function과 homotopic하다.
2. 두 Laurent polynomial clutching function $\ell_0,\ell_1$이 homotopic하다면, 이들은 Laurent polynomial clutching function들 $\ell_t(x,z)=\sum_{\lvert i\rvert\leq n}a_i(x,t)z^i$를 지나는 homotopy로 이어진다. 여기서 $n$은 $t$에 의존하지 않고 $a_i$는 $E\times[0,1]$의 endomorphism이다.
:::
::: 증명
[§위상적 K-이론, ⁋정리 3](/ko/math/k-theory/topological_k_theory#thm3){: data-lid="vb37z" }에 의하여 $E$는 trivial bundle의 subbundle이므로 Hermitian metric을 가지며, 이로부터 $\End(E_x)$ 위의 operator norm $\lVert-\rVert$을 얻는다.

1. 주어진 clutching function $f$에 대하여

    $$a_k(x)=\frac{1}{2\pi}\int_{-\pi}^{\pi}f(x,e^{i\theta})e^{-ik\theta}\dd{\theta},\qquad\sigma_n(x,z)=\sum_{\lvert k\rvert<n}\left(1-\frac{\lvert k\rvert}{n}\right)a_k(x)z^k$$

    로 두자. $f$가 연속이고 $S^1$이 compact이므로 $a_k$는 $x$에 연속적으로 의존한다. Fejér kernel

    $$F_n(\theta)=\sum_{\lvert k\rvert<n}\left(1-\frac{\lvert k\rvert}{n}\right)e^{ik\theta}=\frac{1}{n}\left(\frac{\sin(n\theta/2)}{\sin(\theta/2)}\right)^2$$

    은 음이 아니고 $[-\pi,\pi]$에서의 평균이 $1$이며, 정의로부터 다음의 식

    $$\sigma_n(x,z)-f(x,z)=\frac{1}{2\pi}\int_{-\pi}^\pi F_n(\theta)\bigl(f(x,ze^{-i\theta})-f(x,z)\bigr)\dd{\theta}$$

    이 성립한다. 임의의 $\epsilon>0$에 대하여, $X\times S^1$이 compact이므로 적당한 $\delta\in(0,\pi)$가 존재하여 $\lvert\theta\rvert<\delta$이면 모든 $(x,z)$에서 $\lVert f(x,ze^{-i\theta})-f(x,z)\rVert<\epsilon$이다. $M=\sup\lVert f\rVert$라 하면 $\delta\leq\lvert\theta\rvert\leq\pi$에서 $F_n(\theta)\leq 1/(n\sin^2(\delta/2))$이므로

    $$\lVert\sigma_n(x,z)-f(x,z)\rVert\leq\epsilon+\frac{2M}{n\sin^2(\delta/2)}$$

    이고, 따라서 $\sigma_n$은 $f$로 균등수렴한다. $X\times S^1$이 compact이므로 $\lVert f^{-1}\rVert$은 bounded이고, 따라서 $n$을 충분히 크게 잡아 모든 점에서 $\lVert f^{-1}(\sigma_n-f)\rVert<1$이도록 하면, 임의의 $t\in[0,1]$에 대하여

    $$(1-t)f+t\sigma_n=f\bigl(1+tf^{-1}(\sigma_n-f)\bigr)$$

    는 가역이다. 즉 $\sigma_n$은 $f$와 homotopic한 Laurent polynomial clutching function이다.
2. $\ell_0$과 $\ell_1$ 사이의 homotopy를 $X\times[0,1]$ 위의 bundle $E\times[0,1]$의 clutching function $f$로 보고 첫째 결과의 증명을 적용하면, $f$에 충분히 가까운 Laurent polynomial clutching function $\sigma$를 얻는다. $t=0$에서 $\sigma$를 제한한 $\sigma_0$은 선분 $(1-s)\ell_0+s\sigma_0$을 통해 $\ell_0$과 이어지고, 이 선분은 Laurent polynomial clutching function들로 이루어져 있다. $t=1$에서도 마찬가지이므로, $\ell_0$에서 $\sigma_0$, $\sigma_0$에서 $\sigma_1$, $\sigma_1$에서 $\ell_1$로의 homotopy를 이으면 된다.
:::

Laurent polynomial clutching function은 polynomial clutching function $q$에 대하여 $z^{-m}q$로 쓸 수 있으므로, 식 (1)에 의하여 $[E,z^{-m}q]\cong[E,q]\otimes\pr_2^\ast H^{\otimes(-m)}$이다. 이제 polynomial $q$의 degree를 낮추는 대신 $E$의 rank를 키운다. 이는 고계 선형 미분방정식을 일계 연립방정식으로 바꾸는 것과 같은 방법이다. $q(x,z)=\sum_{i=0}^na_i(x)z^i$에 대하여 $E^{\oplus(n+1)}$의 endomorphism들의 족

$$L^nq=\begin{pmatrix}1&-z&0&\cdots&0&0\\0&1&-z&\cdots&0&0\\\vdots&\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&0&\cdots&1&-z\\a_n&a_{n-1}&a_{n-2}&\cdots&a_1&a_0\end{pmatrix}$$

를 생각하자. 여기서 $a_n=0$인 경우도 허용하므로 $L^nq$는 $q$뿐만 아니라 $n$에도 의존한다. 또 $L^0q=a_0$이다.

::: 명제 9
Compact Hausdorff space $X$ 위의 vector bundle $E$와, degree가 $n$ 이하인 polynomial clutching function $q$에 대하여 $L^nq$는 $E^{\oplus(n+1)}$의 clutching function이고

$$[E^{\oplus(n+1)},L^nq]\cong[E^{\oplus n},1]\oplus[E,q]$$

이다.
:::
::: 증명
$L^nq$의 첫째 열에 $z$를 곱해 둘째 열에 더하고, 그 결과의 둘째 열에 $z$를 곱해 셋째 열에 더하는 과정을 마지막 열까지 반복하면, 위의 $n$개의 행에는 항등행렬과 $0$만 남고 마지막 행은

$$(a_n,\quad a_nz+a_{n-1},\quad\ldots,\quad a_nz^{n-1}+\cdots+a_1,\quad q)$$

가 된다. 이 행렬은 대각성분이 모두 $1$이고 마지막 행을 제외하면 항등행렬인 하삼각행렬 $R$에 대하여 $R\cdot\diag(1,\ldots,1,q)$와 같다. 열에 대한 조작은 대각성분이 $1$인 상삼각행렬 $C$를 오른쪽에 곱하는 것이므로

$$L^nq=R\cdot\diag(1,\ldots,1,q)\cdot C^{-1}$$

이고 $L^nq$는 가역이다. $R$과 $C^{-1}$의 대각성분이 아닌 성분들에 $t\in[0,1]$을 곱하면 $L^nq$와 $\diag(1,\ldots,1,q)$ 사이의 homotopy를 얻으므로, [명제 5](#prop5){: data-lid="g2lor" }로부터 원하는 결과를 얻는다.
:::

## 일차식의 분해

이제 $E$의 endomorphism $a,b$에 대하여 $p(x,z)=a(x)z+b(x)$의 꼴인 clutching function을 생각하자. 이를 *linear clutching function*이라 부른다. 만일 $a=1$이라면 $z+b(x)$가 모든 $z\in S^1$에서 가역이라는 것은 $b(x)$의 고윳값이 단위원 위에 있지 않다는 뜻이므로, $E_x$를 고윳값이 단위원의 안에 있는 부분과 밖에 있는 부분으로 나눌 수 있다. 일반적인 경우 $a$는 가역이 아닐 수 있으므로 단위원을 보존하는 변수변환을 먼저 적용한다. $0\leq t<1$에 대하여 $z\mapsto(z+t)/(1+tz)$는 $S^1$을 자기 자신으로 보내고, 다음의 식

$$(1+tz)p\left(x,\frac{z+t}{1+tz}\right)=(a+tb)z+(ta+b)\tag{2}$$

이 성립하므로 우변은 모든 $0\leq t<1$에서 다시 clutching function이다. $p(x,1)=a+b$가 가역이고 $X$가 compact이므로, 적당한 $t_0\in(0,1)$에 대하여 $a+tb$는 모든 $t\in[t_0,1]$에서 $E$의 automorphism이다. $t\in[t_0,1)$에 대하여

$$b_t=(a+tb)^{-1}(ta+b)$$

로 두면 식 (2)의 우변은 $(a+tb)(z+b_t)$이고, 따라서 $b_t(x)$는 단위원 위의 고윳값을 갖지 않는다. 이제

$$P_t(x)=\frac{1}{2\pi i}\oint_{\lvert\zeta\rvert=1}(\zeta-b_t(x))^{-1}\dd{\zeta}$$

로 정의하자.

::: 보조정리 10
$P_t$는 $b_t$와 commute하는 $E$의 idempotent endomorphism이다. $\im P_t(x)$는 $\lvert\lambda\rvert<1$인 고윳값 $\lambda$에 대한 $b_t(x)$의 generalized eigenspace들의 direct sum이고, $\ker P_t(x)$는 $\lvert\lambda\rvert>1$인 고윳값에 대한 것들의 direct sum이다.
:::
::: 증명
피적분함수가 $(x,\zeta)$에 대해 연속이므로 $P_t$는 $x$에 연속적으로 의존하고, 나머지는 각각의 점 $x$에서 확인하면 된다. [\[선형대수학\] §조르당 표준형, ⁋정리 6](/ko/math/linear_algebra/Jordan_canonical_form#thm6){: data-lid="ugs99" }에 의하여 $E_x$는 $b_t(x)$의 generalized eigenspace $G_\lambda$들의 direct sum이고, $G_\lambda$ 위에서 $b_t(x)=\lambda+N$인 nilpotent $N$에 대하여

$$(\zeta-\lambda-N)^{-1}=\sum_{k\geq 0}\frac{N^k}{(\zeta-\lambda)^{k+1}}$$

은 유한합이다. $k\geq 1$인 항의 적분은 $0$이고, $k=0$인 항의 적분은 [\[복소해석학\] §유수정리, ⁋정리 2](/ko/math/complex_analysis/residue_theorem#thm2){: data-lid="e8g09" }에 의하여 $\lvert\lambda\rvert<1$이면 $2\pi i$, $\lvert\lambda\rvert>1$이면 $0$이다. 따라서 $P_t(x)$는 $\lvert\lambda\rvert<1$인 $G_\lambda$ 위에서 항등함수이고 $\lvert\lambda\rvert>1$인 $G_\lambda$ 위에서 $0$이다.
:::

[§위상적 K-이론, ⁋보조정리 1](/ko/math/k-theory/topological_k_theory#lem1){: data-lid="6jtob" }에 의하여 $\im P_t$와 $\ker P_t$는 $X$ 위의 vector bundle이다. $t_0\leq s<t<1$이라면 $X\times[s,t]$ 위에서 같은 보조정리를 적용하여 얻어지는 bundle의 양 끝이 $\im P_s$와 $\im P_t$이므로, 이들은 homotopy invariance에 의하여 isomorphic하다. 즉 다음의 bundle들

$$E_-(p)=\im P_t,\qquad E_+(p)=\ker P_t$$

의 isomorphism class는 $t$의 선택에 의존하지 않고 $p$에 의해서만 결정된다.

::: 명제 11
Compact Hausdorff space $X$ 위의 vector bundle $E$와 그 linear clutching function $p$에 대하여, $E\cong E_+(p)\oplus E_-(p)$이고

$$[E,p]\cong[E_+(p),1]\oplus[E_-(p),z]$$

이다.
:::
::: 증명
위와 같이 $t\in[t_0,1)$을 고정하자. 식 (2)의 $t$를 $0$에서부터 움직이면 $p$와 $(a+tb)(z+b_t)$ 사이의 homotopy를 얻으므로, [명제 5](#prop5){: data-lid="bhj4b" }에 의하여 $[E,p]\cong[E,z+b_t]$이다. $b_t$는 $P_t$와 commute하므로 $E_\pm=E_\pm(p)$를 보존하고, 따라서

$$[E,z+b_t]\cong[E_+,z+b_t]\oplus[E_-,z+b_t]$$

이다. $E_+$에서 $b_t$의 모든 고윳값은 절댓값이 $1$보다 크므로 $s\in[0,1]$에 대해 $sz+b_t$는 가역이고, $E_-$에서는 모든 고윳값의 절댓값이 $1$보다 작으므로 $z+sb_t$가 가역이다. 이들을 homotopy로 사용하면

$$[E_+,z+b_t]\cong[E_+,b_t]\cong[E_+,1],\qquad[E_-,z+b_t]\cong[E_-,z]$$

이다. 여기서 $[E_+,b_t]\cong[E_+,1]$은 [명제 5](#prop5){: data-lid="pyc4l" }의 둘째 결과이다.
:::

이로부터 $\mu$가 전사임을 얻는다. $X\times S^2$ 위의 임의의 vector bundle $F$는 [명제 5](#prop5){: data-lid="fzj9i" }와 [보조정리 8](#lem8){: data-lid="wrjq3" }에 의하여 degree $n$ 이하의 polynomial clutching function $q$에 대해 $[E,z^{-m}q]$의 꼴이고, $V_\pm=(E^{\oplus(n+1)})_\pm(L^nq)$라 하면 [명제 9](#prop9){: data-lid="jdsij" }와 [명제 11](#prop11){: data-lid="vuzf0" }에 의하여 $K^0(X\times S^2)$에서

$$[F]=\bigl(\pr_1^\ast[V_+]+[V_-]\boxtimes[H]-n\pr_1^\ast[E]\bigr)\cdot\pr_2^\ast[H]^{-m}\tag{3}$$

이다. [명제 6](#prop6){: data-lid="98vww" }에 의하여 $[H]^{-1}=2-[H]$이므로 우변은 $\mu$의 image에 속한다.

## External product 정리의 증명

$\mu$가 단사임을 보이기 위해, 식 (3)의 bundle $V_-$로부터 $K^0(X\times S^2)$에서 $K^0(X)$로의 homomorphism을 만든다. 우선 $E_-(p)$가 $p$에 어떻게 의존하는지를 정리하자.

::: 보조정리 12
Compact Hausdorff space $X$ 위의 vector bundle $E,E'$과 이들의 linear clutching function $p,p'$에 대하여 다음이 성립한다.

1. $E_-(1)=0$이고 $E_-(z)=E_-(-z)=E$이다.
2. $(E\oplus E')_-(p\oplus p')\cong E_-(p)\oplus E'_-(p')$이다.
3. $E$의 automorphism $g$에 대하여 $E_-(gp)\cong E_-(p)$이고, isomorphism $\varphi:E\rightarrow E'$에 대하여 $E'_-(\varphi p\varphi^{-1})\cong E_-(p)$이다.
4. $p_0$과 $p_1$이 linear clutching function들 $p_s=a_sz+b_s$를 지나는 homotopy로 이어진다면 $E_-(p_0)\cong E_-(p_1)$이다.
:::
::: 증명
1. $p=1$이면 $b_t=t^{-1}$의 고윳값이 $1$보다 크고, $p=\pm z$이면 $b_t=t$의 고윳값이 $1$보다 작다.
2. $t_0$을 $p$와 $p'$에 공통으로 잡으면 $P_t$가 두 성분의 direct sum이다.
3. $gp$에 대한 $b_t$는 $(ga+tgb)^{-1}(tga+gb)=(a+tb)^{-1}(ta+b)$로 $p$에 대한 것과 같다. $\varphi p\varphi^{-1}$에 대한 $b_t$는 $\varphi b_t\varphi^{-1}$이므로 $\varphi$가 원하는 isomorphism을 준다.
4. Homotopy를 $E\times[0,1]$의 linear clutching function으로 보면, $E_-$의 구성은 $X\times[0,1]$ 위의 vector bundle을 주고 그 양 끝이 $E_-(p_0)$과 $E_-(p_1)$이다.
:::

이제 degree가 $n$ 이하인 polynomial clutching function $q$에 대하여 $V_n(E,q)=(E^{\oplus(n+1)})_-(L^nq)$라 하자.

::: 보조정리 13
Compact Hausdorff space $X$ 위의 vector bundle $E$와 degree가 $n$ 이하인 polynomial clutching function $q$에 대하여

$$V_{n+1}(E,q)\cong V_n(E,q),\qquad V_{n+1}(E,zq)\cong V_n(E,q)\oplus E$$

이다.
:::
::: 증명
$q$를 degree가 $n+1$ 이하인 polynomial로 보면 $a_{n+1}=0$이므로, $L^{n+1}q$의 첫째 열은 첫째 성분만 $1$이고 나머지는 $0$이며, 첫째 행과 열을 지운 것은 $L^nq$이다. 첫째 행의 $-z$를 $-sz$로 바꾸면 모든 $s\in[0,1]$에서 가역이므로 $L^{n+1}q$는 linear clutching function들을 지나 $1\oplus L^nq$와 homotopic하고, [보조정리 12](#lem12){: data-lid="lx5gv" }에 의하여 첫째 isomorphism을 얻는다.

$zq$의 상수항은 $0$이고 $z^{i+1}$의 계수는 $a_i$이므로

$$L^{n+1}(zq)=\begin{pmatrix}1&-z&\cdots&0&0&0\\\vdots&\vdots&\ddots&\vdots&\vdots&\vdots\\0&0&\cdots&1&-z&0\\0&0&\cdots&0&1&-z\\a_n&a_{n-1}&\cdots&a_1&a_0&0\end{pmatrix}$$

이다. 마지막 두 행을 바꾸면 이는 왼쪽 위의 블록이 $L^nq$이고 마지막 열의 성분이 맨 아래의 $-z$뿐인 하삼각 블록행렬이다. 이 때 왼쪽 아래 블록에 있는 유일한 성분 $1$을 $s\in[0,1]$로 바꾸어도 가역이므로, $L^{n+1}(zq)$는 linear clutching function들을 지나 $g\cdot(L^nq\oplus(-z))$와 homotopic하다. 여기서 $g$는 마지막 두 성분을 바꾸는 automorphism이다. 따라서 [보조정리 12](#lem12){: data-lid="d3bbn" }에 의하여

$$V_{n+1}(E,zq)\cong(E^{\oplus(n+2)})_-(L^nq\oplus(-z))\cong V_n(E,q)\oplus E$$

이다.
:::

::: 증명 (정리 7)
$X\times S^2$ 위의 vector bundle $F$에 대하여 $E=F\vert_{X\times\{1\}}$이라 하고, [명제 5](#prop5){: data-lid="6v5s3" }의 clutching function $f$와 homotopic한 Laurent polynomial clutching function을 $z^{-m}q$로 쓰자. 여기서 $m\geq 0$이고 $q$는 degree가 $n$ 이하인 polynomial clutching function이다. 이제

$$\nu(F)=[V_n(E,q)]-m[E]\in K^0(X)$$

로 정의하고, 이것이 $F$의 isomorphism class에만 의존함을 보이자. $z^{-m}q$를 $z^{-(m+1)}(zq)$로 쓰거나 $n$을 키워도 [보조정리 13](#lem13){: data-lid="b7xny" }에 의하여 $\nu(F)$는 변하지 않는다. $z^{-m'}q'$이 $f$와 homotopic한 다른 Laurent polynomial clutching function이라면, [보조정리 8](#lem8){: data-lid="8gvzp" }의 둘째 결과에 의하여 둘은 Laurent polynomial clutching function들을 지나는 homotopy로 이어진다. 필요한 만큼 $m$, $m'$과 $n$을 키우고 $m=m'$이라 하면 이는 degree가 $n$ 이하인 polynomial clutching function들 $q_s$를 지나는 $q$와 $q'$ 사이의 homotopy이고, $L^nq_s$는 linear clutching function들을 지나는 homotopy이므로 [보조정리 12](#lem12){: data-lid="1t1fi" }에 의하여 $V_n(E,q)\cong V_n(E,q')$이다. 마지막으로 isomorphism $F\cong F'$이 $X\times\{1\}$ 위에서 $\varphi:E\rightarrow E'$을 준다면 $F'$의 clutching function은 $\varphi f\varphi^{-1}$과 homotopic하므로, 다시 [보조정리 12](#lem12){: data-lid="0p7v5" }에 의하여 $\nu(F)=\nu(F')$이다.

$L^n(q\oplus q')$은 성분들을 재배열하면 $L^nq\oplus L^nq'$과 같으므로 $\nu(F\oplus F')=\nu(F)+\nu(F')$이고, 따라서 $\nu$는 group homomorphism $\nu:K^0(X\times S^2)\rightarrow K^0(X)$로 확장된다. $X$ 위의 vector bundle $E$에 대하여 $\pr_1^\ast E=[E,1]$이고 $E\boxtimes H=[E,z]$이므로, [보조정리 12](#lem12){: data-lid="j8rdx" }와 [보조정리 13](#lem13){: data-lid="x7ehk" }으로부터

$$\nu(\pr_1^\ast E)=[V_0(E,1)]=[E_-(1)]=0,\qquad\nu(E\boxtimes H)=[V_1(E,z)]=[V_0(E,1)]+[E]=[E]$$

이다.

이제 $\alpha,\beta\in K^0(X)$에 대하여 $\pr_1^\ast\alpha+\beta\boxtimes([H]-1)=0$이라 하자. $H$를 점 $1$로 제한한 것은 trivial이므로 이 식을 $X\times\{1\}$로 제한하면 $\alpha=0$이고, $\nu$를 적용하면 $\beta=0$이다. $1$과 $\y-1$이 $\mathbb{Z}[\y]/(\y-1)^2$의 $\mathbb{Z}$-basis이므로 $\mu$는 단사이다. $\mu$가 전사인 것은 식 (3)에서 이미 보았다.
:::

::: 예시 14
$X$가 한 점이고 $E=\mathbb{C}$라 하고, 다음의 Laurent polynomial

$$\ell(z)=2z-5+2z^{-1}=z^{-1}q(z),\qquad q(z)=2z^2-5z+2=(2z-1)(z-2)$$

를 생각하자. $z=e^{i\theta}$에서 $\ell(z)=4\cos\theta-5<0$이므로 $\ell$은 clutching function이고, 선분을 통해 상수 $-1$과 homotopic하므로 $[\mathbb{C},\ell]$은 trivial이다. 이를 위의 과정으로 다시 얻어보자. $m=1$, $n=2$이고

$$L^2q=\begin{pmatrix}1&-z&0\\0&1&-z\\2&-5&2\end{pmatrix}=az+b,\qquad\det(a+tb)=t(2t-1)(t-2)$$

이다. $a$는 nilpotent이므로 변수변환 (2)가 반드시 필요하다. $a+tb$는 $1/2<t\leq 1$에서 가역이므로 $t=3/4$로 두면 $b_t$의 고윳값은 $2/5$, $4/3$, $5/2$이다. 이 중 단위원 안에 있는 것은 $q$의 root $1/2$에서 오는 $2/5$ 하나이므로 $V_2(\mathbb{C},q)$는 $1$차원이고, $\nu([\mathbb{C},\ell])=1-1=0$으로 $\nu(\varepsilon^1)=0$과 일치한다.
:::

일반적으로 $X$가 한 점이고 $E=\mathbb{C}$라 하자. $L^nq=az+b$라 하면 [명제 9](#prop9){: data-lid="g025p" }의 증명에 의하여 $\det(az+b)=q(z)$이므로, $b_t$의 고윳값 $\lambda$는 다음의 식

$$\det\bigl((t-\lambda)a+(1-t\lambda)b\bigr)=(1-t\lambda)^{n+1}q\left(\frac{t-\lambda}{1-t\lambda}\right)=0$$

의 해이다. 즉 $q$의 root $r$마다 고윳값 $(t-r)/(1-tr)$이 하나씩 대응되고, 나머지 $n+1-\deg q$개의 고윳값은 $1/t$이다. [예시 14](#ex14){: data-lid="57nhz" }의 $4/3$이 이 $1/t$이다. $0<t<1$일 때 $r\mapsto(t-r)/(1-tr)$은 단위원의 안과 밖을 각각 보존하고 $1/t>1$이므로, $V_n(\mathbb{C},q)$의 차원은 단위원 안에 있는 $q$의 root의 개수를 중복도까지 센 것이다. 이는 편각원리에 의하여 $q$의 회전수와 같으므로, $z^{-m}q$와 homotopic한 $f:S^1\rightarrow\mathbb{C}^\times$에 대하여 $\nu([\mathbb{C},f])$는 $f$의 회전수이다.

## Bott 주기성

$b=[H]-1\in\widetilde{K}^0(S^2)$를 *Bott class*라 부른다. [정리 7](#thm7){: data-lid="64gpw" }에 의하여 $K^0(S^2)=\mathbb{Z}\oplus\mathbb{Z}b$이고 $b^2=0$이며, $\widetilde{K}^0(S^2)=\mathbb{Z}b$이다.

::: 예시 15
정수 $k$에 대하여 $b^2=0$으로부터

$$[H^{\otimes k}]=(1+b)^k=1+kb$$

이다. 따라서 $S^2$ 위의 line bundle들은 $K^0(S^2)$에서 모두 구별된다. 한편 $\CP^1$의 tangent bundle은 각 직선 $L$에서의 fiber가 $\Hom(L,\mathbb{C}^2/L)$이므로, $[\varepsilon^2/H]=2-[H]=[H]^{-1}$을 사용하면

$$[T\CP^1]=[H]^{-1}(2-[H])=[H]^{-2}=1-2b$$

를 얻는다. 즉 $TS^2$는 real vector bundle로서는 stably trivial이지만 ([§위상적 K-이론, ⁋예시 8](/ko/math/k-theory/topological_k_theory#ex8){: data-lid="e98dc" }), complex line bundle로서는 그렇지 않다.
:::

이제 [정리 7](#thm7){: data-lid="jarzh" }을 reduced $K$-theory에 대한 주장으로 옮긴다. Base point $x_0,y_0$이 주어진 두 compact Hausdorff space $X,Y$에 대하여, 이들의 *wedge sum*과 *smash product*는 각각

$$X\vee Y=(X\times\{y_0\})\cup(\{x_0\}\times Y)\subseteq X\times Y,\qquad X\wedge Y=(X\times Y)/(X\vee Y)$$

이다. $X\vee Y$는 $X\times Y$의 closed subset이므로 $X\wedge Y$는 다시 compact Hausdorff이고, 그 base point는 $X\vee Y$의 image이다. 이 quotient의 $\widetilde{K}^0$은 다음 보조정리로 계산할 수 있다.

::: 보조정리 16
Compact Hausdorff space $Y$와 그 base point를 포함하는 closed subset $A$에 대하여, 모든 $n$에 대해 임의의 연속함수 $A\rightarrow\GL(n;\mathbb{C})$가 $Y\rightarrow\GL(n;\mathbb{C})$로 확장된다고 하자. 그럼 quotient map $\pi:Y\rightarrow Y/A$와 inclusion $A\hookrightarrow Y$가 유도하는 다음의 sequence

$$0\rightarrow\widetilde{K}^0(Y/A)\overset{\pi^\ast}{\rightarrow}\widetilde{K}^0(Y)\rightarrow\widetilde{K}^0(A)$$

는 exact이다.
:::
::: 증명
합성 $A\rightarrow Y\rightarrow Y/A$는 상수함수이므로 합성은 $0$이다. $\widetilde{K}^0(Y)$의 원소 $[E]-n$이 $A$ 위에서 $0$이라 하자. [§위상적 K-이론, ⁋명제 7](/ko/math/k-theory/topological_k_theory#prop7){: data-lid="wi4lo" }에 의하여, $E$에 trivial bundle을 더하고 $n$을 그만큼 키우면 $E\vert_A$가 rank $n$의 trivial bundle이라 가정할 수 있다. Trivialization $h$를 하나 고르면 [보조정리 2](#lem2){: data-lid="micks" }에 의하여 $[E]-n=\pi^\ast([E/h]-n)$이다. 따라서 가운데에서 exact이다.

이제 $Y/A$ 위의 vector bundle $G$에 대하여 $\pi^\ast([G]-n)=0$이고 $n$이 base point $A/A$에서의 $G$의 rank라 하자. 마찬가지로 trivial bundle을 더하여 trivialization $k:\pi^\ast G\rightarrow Y\times\mathbb{C}^n$이 존재한다고 가정할 수 있다. $G$의 점 $A/A$에서의 fiber의 basis를 고르면 $A$ 위에서 $\pi^\ast G$의 또 다른 trivialization $k_0:\pi^\ast G\vert_A\rightarrow A\times\mathbb{C}^n$을 얻고, $k_0\circ(k\vert_A)^{-1}$은 연속함수 $g:A\rightarrow\GL(n;\mathbb{C})$로 주어진다. 가정에 의하여 $g$를 $\widetilde{g}:Y\rightarrow\GL(n;\mathbb{C})$로 확장하면, trivialization $\widetilde{g}\circ k$는 $A$ 위에서 $k_0$과 일치한다. 따라서 그 역함수 $Y\times\mathbb{C}^n\rightarrow\pi^\ast G\rightarrow G$는 $(Y/A)\times\mathbb{C}^n\rightarrow G$를 유도하며, 이는 [보조정리 2](#lem2){: data-lid="9t650" }의 증명에서와 같이 $Y\times\mathbb{C}^n\rightarrow(Y/A)\times\mathbb{C}^n$이 quotient map이므로 연속이고 모든 fiber에서 isomorphism이다. 즉 $G$는 trivial이고 $[G]-n=0$이다.
:::

::: 정리 17 (Bott periodicity)
Base point가 주어진 임의의 compact Hausdorff space $X$에 대하여, homomorphism

$$\widetilde{K}^0(X)\rightarrow\widetilde{K}^0(X\times S^2);\qquad\beta\mapsto\beta\boxtimes b$$

는 isomorphism $\widetilde{K}^0(X)\cong\widetilde{K}^0(X\wedge S^2)$를 유도한다. 여기서 우변은 quotient map $X\times S^2\rightarrow X\wedge S^2$를 통해 $\widetilde{K}^0(X\times S^2)$의 subgroup으로 본 것이다.
:::
::: 증명
연속함수 $g:X\vee S^2\rightarrow\GL(n;\mathbb{C})$에 대하여, $g_1(x)=g(x,1)$, $g_2(z)=g(x_0,z)$라 하면 $(x,z)\mapsto g_1(x)g(x_0,1)^{-1}g_2(z)$는 $g$의 $X\times S^2$로의 확장이다. 따라서 [보조정리 16](#lem16){: data-lid="j9seu" }에 의하여 $\widetilde{K}^0(X\wedge S^2)$는 $\widetilde{K}^0(X\times S^2)\rightarrow\widetilde{K}^0(X\vee S^2)$의 kernel이다.

$\widetilde{K}^0(X\vee S^2)$의 원소가 $X$와 $S^2$ 위에서 모두 $0$이면 그 자신도 $0$이다. 실제로 이러한 원소 $[E]-n$에 대하여, 충분히 큰 trivial bundle을 더하면 $E$는 $X$와 $S^2$ 위에서 각각 trivial이고, 두 trivialization이 한 점 $(x_0,1)$에서 일치하도록 한쪽에 상수행렬을 곱하면 $X\vee S^2$ 위의 trivialization을 얻기 때문이다. 따라서 $\widetilde{K}^0(X\wedge S^2)$는 $X\times\{1\}$과 $\{x_0\}\times S^2$ 위에서 모두 $0$이 되는 $K^0(X\times S^2)$의 원소들로 이루어진다.

[정리 7](#thm7){: data-lid="dsvli" }에 의하여 $K^0(X\times S^2)$의 원소를 $\pr_1^\ast\alpha+\beta\boxtimes b$로 유일하게 쓰자. $b$의 점 $1$로의 restriction이 $0$이므로 이 원소를 $X\times\{1\}$로 제한한 것은 $\alpha$이고, $\alpha=0$일 때 $\{x_0\}\times S^2$로 제한한 것은 $\beta$의 $x_0$에서의 rank를 $r$이라 하면 $rb$이다. $K^0(S^2)$에서 $rb=0$인 것은 $r=0$인 것과 동치이므로, 두 restriction이 모두 $0$인 것은 $\alpha=0$이고 $\beta\in\widetilde{K}^0(X)$인 것과 동치이다.
:::

$S^k\wedge S^2\cong S^{k+2}$이므로, sphere의 reduced $K$-theory는 $S^0$과 $S^1$의 경우로 결정된다. $S^0$은 두 점이므로 $\widetilde{K}^0(S^0)=\mathbb{Z}$이고, $S^1$ 위의 모든 vector bundle은 trivial이므로 $\widetilde{K}^0(S^1)=0$이다.

::: 따름정리 18
임의의 $n\geq 0$에 대하여

$$\widetilde{K}^0(S^{2n})\cong\mathbb{Z},\qquad\widetilde{K}^0(S^{2n+1})=0$$

이다. $n\geq 1$일 때 $\widetilde{K}^0(S^{2n})$은 quotient map $(S^2)^n\rightarrow S^{2n}$을 따른 pullback이 $b\boxtimes\cdots\boxtimes b$인 원소로 생성된다.
:::

이 결과를 [명제 3](#prop3){: data-lid="fdbyy" }과 비교하면 unitary group의 homotopy group을 얻으며, Bott가 원래 증명한 것도 이 형태의 주장이다. Inclusion $\Umat(n)\hookrightarrow\Umat(n+1)$, $A\mapsto\diag(1,A)$에 대한 colimit을 $\Umat=\varinjlim_n\Umat(n)$으로 적자.

::: 따름정리 19
임의의 $i\geq 0$에 대하여

$$\pi_i(\Umat)\cong\begin{cases}\mathbb{Z}&\text{if $i$ is odd}\\0&\text{if $i$ is even}\end{cases}$$

이고, $i<2n$이면 $\pi_i(\Umat(n))\cong\pi_i(\Umat)$이다.
:::
::: 증명
$\Umat(n)$은 path-connected이므로 $i=0$인 경우는 분명하다. $i\geq 1$이라 하고 $k=i+1\geq 2$로 두자. $\Umat(n)\hookrightarrow\GL(n;\mathbb{C})$는 homotopy equivalence이고 ([\[대수적 위상수학\] §분류공간, ⁋예시 11](/ko/math/algebraic_topology/classifying_spaces#ex11){: data-lid="c6pkb" }), path-connected topological group으로의 free homotopy class는 base point를 보존하는 homotopy class와 같다. 실제로 base point $s_0\in S^i$에서의 값을 곱하여 $f$를 $f(s_0)^{-1}f$로 바꾸면 되고, homotopy에 대해서도 마찬가지이다. 따라서 [명제 3](#prop3){: data-lid="m5klk" }은 일대일 대응

$$\pi_{k-1}(\Umat(n))\cong\operatorname{Vect}_n(S^k)$$

를 준다. 이 때 $\Umat(n)\hookrightarrow\Umat(n+1)$은 $E\mapsto\varepsilon^1\oplus E$에 대응된다. $S^{k-1}$과 $S^{k-1}\times[0,1]$은 compact이므로 [§위상적 K-이론, ⁋보조정리 11](/ko/math/k-theory/topological_k_theory#lem11){: data-lid="goc7l" }에 의하여 $\pi_{k-1}(\Umat)=\varinjlim_n\pi_{k-1}(\Umat(n))$이고, [§위상적 K-이론, ⁋정리 12](/ko/math/k-theory/topological_k_theory#thm12){: data-lid="opqk5" }의 증명에서 본 것과 같이 $\varinjlim_n\operatorname{Vect}_n(S^k)\cong\widetilde{K}^0(S^k)$이다. 결국 일대일 대응

$$\pi_{k-1}(\Umat)\cong\widetilde{K}^0(S^k);\qquad[f]\mapsto[E_f]-n$$

을 얻는다. Topological group의 homotopy group에서 덧셈은 점마다의 곱으로 주어진다. 실제로 $f$는 $f$와 상수함수 $1$을 이어 붙인 것과, $g$는 $1$과 $g$를 이어 붙인 것과 homotopic하고, 이 둘을 점마다 곱하면 $f$와 $g$를 이어 붙인 것이 된다. 또 $f,g:S^{k-1}\rightarrow\Umat(n)$에 대하여 [명제 6](#prop6){: data-lid="pe5xw" }의 증명과 같은 방법으로 $\diag(fg,1)\simeq\diag(f,g)$이므로 $[E_{fg}]+n=[E_f]+[E_g]$이다. 즉 이 대응은 group isomorphism이고, 첫째 주장은 [따름정리 18](#cor18){: data-lid="13r5n" }로부터 얻어진다.

둘째 주장을 위해, $\Umat(n+1)$이 $S^{2n+1}\subseteq\mathbb{C}^{n+1}$에 작용하는 것을 첫째 standard basis vector $e_1$에서 보면 fiber가 $\Umat(n)$인 fiber bundle $\Umat(n+1)\rightarrow S^{2n+1}$, $A\mapsto Ae_1$을 얻는다. Fiber bundle은 Serre fibration이므로 [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="fwmmw" }에 의하여

$$\pi_{i+1}(S^{2n+1})\rightarrow\pi_i(\Umat(n))\rightarrow\pi_i(\Umat(n+1))\rightarrow\pi_i(S^{2n+1})$$

이 exact이다. $i<2n$이면 [\[대수적 위상수학\] §호모토피의 계산, ⁋명제 13](/ko/math/algebraic_topology/fibrations#prop13){: data-lid="ur646" }에 의하여 양 끝이 $0$이므로 가운데 함수는 isomorphism이고, 이를 반복한 뒤 colimit을 취하면 된다.
:::

가령 $\pi_3(\Umat(2))\cong\mathbb{Z}$이고 $\pi_4(\Umat(3))=0$, $\pi_5(\Umat(3))\cong\mathbb{Z}$이다. 이를 classifying space로 옮기자. $\E\Umat(n)$이 contractible이므로 fiber bundle $\E\Umat(n)\rightarrow\B\Umat(n)$에 [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="754ey" }을 적용하면 $\pi_{i+1}(\B\Umat(n))\cong\pi_i(\Umat(n))$이고, [§위상적 K-이론, ⁋보조정리 11](/ko/math/k-theory/topological_k_theory#lem11){: data-lid="5qx7i" }을 사용하여 $n$에 대한 colimit을 취하면 $\pi_{i+1}(\B\Umat)\cong\pi_i(\Umat)$이다. 따라서 [따름정리 19](#cor19){: data-lid="obdb8" }에 의하여 $\mathbb{Z}\times\B\Umat$의 homotopy group은 모든 짝수 degree에서 $\mathbb{Z}$, 모든 홀수 degree에서 $0$이다.

---

**참고문헌**

**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[AB]** M. F. Atiyah and R. Bott, *On the periodicity theorem for complex vector bundles*, Acta Mathematica 112, 1964.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.
