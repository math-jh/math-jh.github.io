---
title: "K-이론의 코호몰로지적 구조"
description: "Suspension으로 음의 degree의 K-group을 정의하고 pair의 long exact sequence를 만든다. Bott periodicity를 더하면 six-term exact sequence가 되며, 여기에 graded ring 구조를 주어 sphere와 complex projective space의 K-theory를 계산한다."
excerpt: "Pair의 six-term exact sequence, K-theory의 graded ring 구조, sphere와 complex projective space의 계산"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/k_theory_as_cohomology
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 3

published: false

---

[§Bott 주기성, ⁋정리 7](/ko/math/k-theory/bott_periodicity#thm7){: data-lid="qlgwd" }은 $S^2$와의 곱에 대해서만 $K^0$을 계산해 준다. 일반적인 공간의 cohomology를 계산할 때 우리가 사용하는 것은 공간을 부분공간과 quotient로 나누는 long exact sequence이므로, 이 글에서는 $K^0$에 대해서도 같은 도구를 만든다. 이를 위해서는 $K^0$ 외에 다른 degree의 group들이 필요하며, 이들은 suspension으로 정의된다. Bott periodicity는 이렇게 얻어지는 무한히 많은 group이 실제로는 두 개뿐임을 말해 주고, 그 결과 long exact sequence는 여섯 개의 항이 순환하는 sequence가 된다.

앞 글들과 마찬가지로 vector bundle은 complex vector bundle을 뜻하고, 공간은 별다른 말이 없으면 compact Hausdorff space이다. Pair $(X,A)$는 compact Hausdorff space $X$와 그 closed subset $A$를 뜻한다.

## 부분공간과 quotient

Base point가 주어진 $X$와 이를 포함하는 closed subset $A$에 대하여, quotient $X/A$의 base point는 $A$의 image이다.

::: 명제 1
Compact Hausdorff space $X$와 그 base point를 포함하는 closed subset $A$에 대하여, quotient map $\pi:X\rightarrow X/A$와 inclusion $i:A\rightarrow X$가 유도하는

$$\widetilde{K}^0(X/A)\overset{\pi^\ast}{\rightarrow}\widetilde{K}^0(X)\overset{i^\ast}{\rightarrow}\widetilde{K}^0(A)$$

는 exact이다.
:::
::: 증명
$\pi\circ i$는 상수함수이므로 $i^\ast\pi^\ast=0$이다. 거꾸로 [§위상적 K-이론, ⁋명제 7](/ko/math/k-theory/topological_k_theory#prop7){: data-lid="qalas" }에 의하여 $\widetilde{K}^0(X)$의 원소를 $[E]-n$으로 쓰고, $i^\ast([E]-n)=0$이라 하자. 같은 명제에 의하여, $E$에 trivial bundle을 더하고 $n$을 그만큼 키우면 $E\vert_A\cong\varepsilon^n$이라 가정할 수 있다. Trivialization $h:E\vert_A\rightarrow A\times\mathbb{C}^n$을 하나 고르면 [§Bott 주기성, ⁋보조정리 2](/ko/math/k-theory/bott_periodicity#lem2){: data-lid="52em5" }에 의하여 $\pi^\ast(E/h)\cong E$인 $X/A$ 위의 vector bundle $E/h$가 존재하고, 따라서 $[E]-n=\pi^\ast([E/h]-n)$이다.
:::

[명제 1](#prop1){: data-lid="umtt1" }의 $\pi^\ast$는 일반적으로 단사가 아니다. $E/h$가 trivialization $h$의 선택에 의존하기 때문이며, 이 의존성을 측정하는 것이 다음 절의 connecting homomorphism이다. 그러나 $A$가 contractible이라면 선택의 여지가 사실상 없다. 이를 보이기 위해 $\GL(n;\mathbb{C})$로의 연속함수를 확장하는 문제를 homotopy의 문제로 바꾸자.

::: 보조정리 2
Compact Hausdorff space $X$와 closed subset $A$에 대하여, 두 연속함수 $f,f':A\rightarrow\GL(n;\mathbb{C})$가 homotopic하고 $f'$이 연속함수 $X\rightarrow\GL(n;\mathbb{C})$로 확장된다면 $f$도 그러하다.
:::
::: 증명
$f'$의 extension을 $X\times\{0\}$ 위에, $f'$에서 $f$로의 homotopy를 $A\times[0,1]$ 위에 놓으면 $X\times[0,1]$의 closed subset $(X\times\{0\})\cup(A\times[0,1])$에서 $\GL(n;\mathbb{C})$로의 연속함수를 얻는다. 이를 행렬들의 벡터공간 $\Mat_n(\mathbb{C})$로의 함수로 보고 각 성분에 [\[위상수학\] §Urysohn 보조정리와 Tietze 확장정리, ⁋따름정리 7](/ko/math/topology/urysohn_and_tietze#cor7){: data-lid="jo54u" }을 적용하여 연속함수 $G:X\times[0,1]\rightarrow\Mat_n(\mathbb{C})$로 확장하자. $G^{-1}(\GL(n;\mathbb{C}))$는 $A\times[0,1]$을 포함하는 열린집합이고 $A$와 $[0,1]$이 compact이므로, $A$의 적당한 열린근방 $V$에 대하여 $V\times[0,1]\subseteq G^{-1}(\GL(n;\mathbb{C}))$이다. 이제 $A$에서 $1$, $X\setminus V$에서 $0$인 연속함수 $\lambda:X\rightarrow[0,1]$을 잡으면 $x\mapsto G(x,\lambda(x))$가 $f$의 extension이다. 실제로 $x\in V$이면 $V$의 선택에 의하여, $x\notin V$이면 $G(x,0)$이 $f'$의 extension의 값이므로 $G(x,\lambda(x))$는 가역이다.
:::

::: 명제 3
Compact Hausdorff space $X$의 closed subset $A$가 base point를 포함하고 contractible이라면, $\pi^\ast:\widetilde{K}^0(X/A)\rightarrow\widetilde{K}^0(X)$는 isomorphism이다.
:::
::: 증명
$\widetilde{K}^0(A)=0$이므로 [명제 1](#prop1){: data-lid="x7zjw" }에 의하여 $\pi^\ast$는 전사이다. 또 $A$에서 $\GL(n;\mathbb{C})$로의 임의의 연속함수는 상수함수와 homotopic하고 상수함수는 $X$로 확장되므로, [보조정리 2](#lem2){: data-lid="wm13d" }에 의하여 [§Bott 주기성, ⁋보조정리 16](/ko/math/k-theory/bott_periodicity#lem16){: data-lid="fx2ge" }의 가정이 만족되고, 따라서 $\pi^\ast$는 단사이다.
:::

## Pair의 long exact sequence

$S^1=[0,1]/\{0,1\}$로 두고, base point가 주어진 $X$의 (reduced) *suspension*을

$$\Sigma X=X\wedge S^1=(X\times[0,1])/\bigl(X\times\{0,1\}\cup\{x_0\}\times[0,1]\bigr)$$

로 정의한다. $S^0$은 두 점으로 이루어진 공간이고 $n\geq 1$에 대하여 $S^n=S^1\wedge\cdots\wedge S^1$로 본다. $S^1$을 $\mathbb{R}$의 one-point compactification으로 보면 이는 $\mathbb{R}^n\cup\{\infty\}$이고, $\Sigma(X\wedge S^n)=X\wedge S^{n+1}$이다. 또 pair $(X,A)$에 대하여 $A=\emptyset$이면 $X/\emptyset$은 $X$에 base point를 하나 추가한 공간 $X_+=X\sqcup\{\ast\}$를 뜻하는 것으로 한다.

::: 정의 4
정수 $n\geq 0$에 대하여, base point가 주어진 compact Hausdorff space $X$와 pair $(X,A)$의 *$K$-group*을 각각

$$\widetilde{K}^{-n}(X)=\widetilde{K}^0(X\wedge S^n),\qquad K^{-n}(X,A)=\widetilde{K}^{-n}(X/A)$$

로 정의하고, $K^{-n}(X)=K^{-n}(X,\emptyset)=\widetilde{K}^{-n}(X_+)$로 적는다.
:::

$X_+\wedge S^0=X_+$이고 $\widetilde{K}^0(X_+)=K^0(X)$이므로 $n=0$일 때 $K^0(X)$는 원래의 정의와 같다. Pair의 morphism $(X,A)\rightarrow(Y,B)$는 $X/A\rightarrow Y/B$를 유도하므로 $K^{-n}$은 pair들의 category에서 정의된 contravariant functor이고, pair 사이의 homotopic한 두 morphism은 같은 homomorphism을 유도한다. $D^n/\partial D^n\cong S^n$을 사용하면

$$K^{-n}(X,A)\cong K^0\bigl(X\times D^n,(X\times\partial D^n)\cup(A\times D^n)\bigr)\tag{1}$$

로 쓸 수도 있다.

::: 정리 5
Compact Hausdorff space $X$와 그 base point를 포함하는 closed subset $A$에 대하여, 다음의 long exact sequence

$$\cdots\rightarrow\widetilde{K}^{-n-1}(X)\overset{i^\ast}{\rightarrow}\widetilde{K}^{-n-1}(A)\overset{\delta}{\rightarrow}\widetilde{K}^{-n}(X/A)\overset{\pi^\ast}{\rightarrow}\widetilde{K}^{-n}(X)\overset{i^\ast}{\rightarrow}\widetilde{K}^{-n}(A)\rightarrow\cdots\rightarrow\widetilde{K}^0(X)\overset{i^\ast}{\rightarrow}\widetilde{K}^0(A)$$

가 존재하며, 이는 pair의 morphism에 대하여 자연스럽다.
:::
::: 증명
$X\wedge S^n$의 closed subset $A\wedge S^n$에 대하여 $(X\wedge S^n)/(A\wedge S^n)\cong(X/A)\wedge S^n$이므로, $\delta:\widetilde{K}^0(\Sigma A)\rightarrow\widetilde{K}^0(X/A)$를 정의하고

$$\widetilde{K}^0(\Sigma X)\overset{(\Sigma i)^\ast}{\rightarrow}\widetilde{K}^0(\Sigma A)\overset{\delta}{\rightarrow}\widetilde{K}^0(X/A)\overset{\pi^\ast}{\rightarrow}\widetilde{K}^0(X)\overset{i^\ast}{\rightarrow}\widetilde{K}^0(A)$$

가 exact임을 보인 후, 이를 $(X\wedge S^n,A\wedge S^n)$들에 적용하여 이어붙이면 된다. $\widetilde{K}^0(X)$에서의 exactness는 [명제 1](#prop1){: data-lid="3767c" }이다.

이제 $X\times[-1,1]$의 closed subset들의 quotient

$$\begin{aligned}X\cup CA&=\bigl(X\times\{0\}\cup A\times[0,1]\bigr)/\bigl(A\times\{1\}\cup\{x_0\}\times[0,1]\bigr)\\W&=\bigl(X\times[-1,0]\cup A\times[0,1]\bigr)/\bigl(X\times\{-1\}\cup A\times\{1\}\cup\{x_0\}\times[-1,1]\bigr)\end{aligned}$$

을 생각하자. $X\cup CA$는 $X$에 $A$의 cone $CA$를 붙인 것이고 $W$는 여기에 $X$의 cone $CX$를 다시 붙인 것이므로 $X\subseteq X\cup CA\subseteq W$로 볼 수 있다. $CA$와 $CX$는 contractible이고, 이들을 각각 한 점으로 보내는 quotient는

$$q:X\cup CA\rightarrow X/A,\qquad p:W\rightarrow\Sigma A$$

이다. [명제 3](#prop3){: data-lid="hufgw" }에 의하여 $q^\ast$와 $p^\ast$는 $\widetilde{K}^0$의 isomorphism이다. 한편 $X\cup CA$에서 $X$를 한 점으로 보내는 quotient map은 $p$의 restriction $p\vert_{X\cup CA}:X\cup CA\rightarrow\Sigma A$이므로,

$$\delta=(q^\ast)^{-1}\circ(p\vert_{X\cup CA})^\ast:\widetilde{K}^0(\Sigma A)\rightarrow\widetilde{K}^0(X/A)$$

로 정의한다.

$\widetilde{K}^0(X/A)$에서의 exactness를 보이기 위해 [명제 1](#prop1){: data-lid="qlqfn" }을 $X\cup CA$와 그 closed subset $X$에 적용하면

$$\widetilde{K}^0(\Sigma A)\rightarrow\widetilde{K}^0(X\cup CA)\rightarrow\widetilde{K}^0(X)$$

이 exact이다. $q$의 $X$로의 restriction이 $\pi$이므로, 가운데 항을 $q^\ast$를 통해 $\widetilde{K}^0(X/A)$로 바꾸면 이는 $\delta$와 $\pi^\ast$로 이루어진 sequence이다.

$\widetilde{K}^0(\Sigma A)$에서의 exactness를 보이기 위해 [명제 1](#prop1){: data-lid="tb3sd" }을 $W$와 그 closed subset $X\cup CA$에 적용하자. $W$에서 $X\cup CA$를 한 점으로 보내는 quotient map은 $r:W\rightarrow\Sigma X$, $r(x,t)=(x,\min(t,0)+1)$이므로

$$\widetilde{K}^0(\Sigma X)\overset{r^\ast}{\rightarrow}\widetilde{K}^0(W)\rightarrow\widetilde{K}^0(X\cup CA)$$

가 exact이다. 다음은 $\{x_0\}\times[-1,1]$을 한 점으로 보내는 것을 생략하고 $W$와 $p$, $r$을 그린 것이다.

{% diagram Math/K_Theory/K_Theory_as_Cohomology-1.svg width="37.89em" alt="X에 CA와 CX를 붙인 W와, 여기에서 CX와 X∪CA를 각각 한 점으로 보내는 p와 r" %}

가운데 항을 $p^\ast$를 통해 $\widetilde{K}^0(\Sigma A)$로 바꾸면 둘째 homomorphism은 $(p\vert_{X\cup CA})^\ast$가 되고, 그 kernel은 $\ker\delta$이다. 첫째 homomorphism $(p^\ast)^{-1}r^\ast$를 계산하기 위해 $(\Sigma i)\circ p$가 $(x,t)\mapsto(x,\max(t,0))$으로 주어진다는 것에 주목하자. 그럼

$$W\times[0,1]\rightarrow\Sigma X;\qquad((x,t),s)\mapsto\bigl(x,(1-s)(\min(t,0)+1)+s\max(t,0)\bigr)$$

은 둘째 coordinate가 $t=-1$에서 $0$, $t=1$에서 $1$이므로 잘 정의된 연속함수이고, $r$과 $(\Sigma i)\circ p$ 사이의 homotopy이다. 따라서 $r^\ast=p^\ast(\Sigma i)^\ast$, 즉 $(p^\ast)^{-1}r^\ast=(\Sigma i)^\ast$이고 $\im(\Sigma i)^\ast=\ker\delta$이다.

모든 구성이 $X$와 $A$에 대해 functorial하므로 얻어진 sequence는 자연스럽다.
:::

[정리 5](#thm5){: data-lid="4ntoy" }를 $X_+$와 $A_+$에 적용하면 $X_+/A_+=X/A$이므로, base point가 주어지지 않은 pair $(X,A)$에 대해서도 long exact sequence

$$\cdots\rightarrow K^{-n-1}(X)\rightarrow K^{-n-1}(A)\overset{\delta}{\rightarrow}K^{-n}(X,A)\rightarrow K^{-n}(X)\rightarrow K^{-n}(A)\rightarrow\cdots$$

를 얻는다. 이 sequence는 $K^0(A)$에서 끝나고, 일반적으로 마지막 homomorphism은 전사가 아니므로 이를 오른쪽으로 연장해야 한다. 그런데 [§Bott 주기성, ⁋정리 17](/ko/math/k-theory/bott_periodicity#thm17){: data-lid="r6q46" }을 $(X/A)\wedge S^n$에 적용하면 isomorphism

$$K^{-n}(X,A)\overset{\cong}{\rightarrow}K^{-n-2}(X,A)\tag{2}$$

를 얻으므로, $K^{-n}(X,A)$는 $n$의 홀짝에만 의존한다. 여기서 우리는 homeomorphism $S^1\wedge S^1\cong S^2=\CP^1$을 하나 고정하였다. 이제 모든 정수 $i$에 대하여 $K^i(X,A)$를 $i$가 짝수이면 $K^0(X,A)$, 홀수이면 $K^{-1}(X,A)$로 정의하면 (2)로부터 다음을 얻는다.

::: 정리 6 (Six-term exact sequence)
Compact Hausdorff space $X$와 그 closed subset $A$에 대하여, 다음의 순환하는 sequence

{% diagram Math/K_Theory/K_Theory_as_Cohomology-2.svg width="22.42em" alt="six-term exact sequence" %}

는 exact이고, pair의 morphism에 대하여 자연스럽다. 여기서 오른쪽의 $\delta$는 (2)의 isomorphism $K^0(A)\cong K^{-2}(A)$와 $\delta:K^{-2}(A)\rightarrow K^{-1}(X,A)$의 합성이다.
:::
::: 증명
$K^0(A)$를 제외한 곳에서의 exactness는 [정리 5](#thm5){: data-lid="5onch" }이다. $K^0(A)$에서는, (2)가 $b$와의 external product이므로 $i^\ast:K^0(X)\rightarrow K^0(A)$와 $i^\ast:K^{-2}(X)\rightarrow K^{-2}(A)$를 서로 옮기고, 따라서 $K^{-2}(X)\rightarrow K^{-2}(A)\rightarrow K^{-1}(X,A)$의 exactness로부터 원하는 결과를 얻는다.
:::

지금까지의 결과를 [\[대수적 위상수학\] §코호몰로지, ⁋정의 2](/ko/math/algebraic_topology/cohomology#def2){: data-lid="brkmb" }의 공리들과 비교해 보자. Homotopy와 exactness는 위에서 확인하였고, $K^i(X,A)$가 quotient $X/A$에만 의존하므로 excision도 성립한다. 유한 개의 공간의 disjoint union에 대한 additivity 또한 정의에서 분명하다. 성립하지 않는 것은 dimension axiom뿐으로, [§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="blcyv" }에 의하여 한 점의 $K$-group은 모든 짝수 degree에서 $\mathbb{Z}$이다. 이와 같이 dimension axiom을 제외한 공리를 만족하는 functor들을 *generalized cohomology theory*라 부른다.

## Suspension 위의 덧셈

[정리 6](#thm6){: data-lid="96ork" }을 사용하려면 $\delta$나 $f^\ast$를 구체적으로 계산할 수 있어야 한다. 이를 위해 $X\vee Y$와 $X\wedge Y$의 $K$-group을 먼저 계산하고, suspension에서 정의되는 함수들의 덧셈을 살펴본다.

::: 보조정리 7
Base point가 주어진 compact Hausdorff space $X,Y$와 $n\geq 0$에 대하여 다음이 성립한다.

1. 두 inclusion이 유도하는 homomorphism $\widetilde{K}^{-n}(X\vee Y)\rightarrow\widetilde{K}^{-n}(X)\oplus\widetilde{K}^{-n}(Y)$는 isomorphism이다.
2. 다음의 sequence

    $$0\rightarrow\widetilde{K}^{-n}(X\wedge Y)\rightarrow\widetilde{K}^{-n}(X\times Y)\rightarrow\widetilde{K}^{-n}(X\vee Y)\rightarrow 0$$

    은 exact이다.
:::
::: 증명
1. $(X\vee Y)\wedge S^n=(X\wedge S^n)\vee(Y\wedge S^n)$이므로 $n=0$이라 해도 된다. $r_X:X\vee Y\rightarrow X$와 $r_Y:X\vee Y\rightarrow Y$를 다른 쪽을 base point로 보내는 함수라 하면, $(\xi,\eta)\mapsto r_X^\ast\xi+r_Y^\ast\eta$가 주어진 homomorphism의 오른쪽 역원이므로 이는 전사이다. $\zeta\in\widetilde{K}^0(X\vee Y)$가 $X$와 $Y$ 위에서 모두 $0$이라면, $(X\vee Y)/X=Y$이고 quotient map이 $r_Y$이므로 [명제 1](#prop1){: data-lid="heb46" }에 의하여 $\zeta=r_Y^\ast\eta$인 $\eta$가 존재한다. 이를 $Y$로 제한하면 $\eta=0$이므로 $\zeta=0$이다.
2. $\pr_1:X\times Y\rightarrow X$와 $\pr_2:X\times Y\rightarrow Y$를 따른 pullback과 첫째 결과로부터, $\widetilde{K}^{-m}(X\times Y)\rightarrow\widetilde{K}^{-m}(X\vee Y)$는 모든 $m\geq 0$에 대하여 전사이다. 따라서 [정리 5](#thm5){: data-lid="da79p" }를 $X\times Y$와 $X\vee Y$에 적용하면 $\delta=0$이고, 원하는 결과를 얻는다.
:::

두 연속함수 $f,g:\Sigma Y\rightarrow Z$가 base point를 보존한다 하자. Suspension의 coordinate를 이어 붙여 정의한 함수

$$(f+g)(y,t)=\begin{cases}f(y,2t)&\text{if $t\leq 1/2$}\\g(y,2t-1)&\text{if $t\geq 1/2$}\end{cases}$$

를 $f$와 $g$의 합이라 하자. $Y=S^{n-1}$이면 이는 homotopy group의 연산이다.

::: 보조정리 8
Base point가 주어진 compact Hausdorff space들에 대하여 다음이 성립한다.

1. 연속함수 $f,g:\Sigma Y\rightarrow Z$가 base point를 보존한다면, 모든 $n\geq 0$에 대하여 $(f+g)^\ast=f^\ast+g^\ast:\widetilde{K}^{-n}(Z)\rightarrow\widetilde{K}^{-n}(\Sigma Y)$이다.
2. $M\in\operatorname{O}(n)$이 $S^n=\mathbb{R}^n\cup\{\infty\}$에 작용하는 것을 다시 $M$이라 적으면, $\id_X\wedge M:X\wedge S^n\rightarrow X\wedge S^n$은 $\widetilde{K}^0(X\wedge S^n)$ 위에 $\det M$을 곱하는 homomorphism을 유도한다.
:::
::: 증명
1. $c:\Sigma Y\rightarrow\Sigma Y\vee\Sigma Y$를 $Y\times\{1/2\}$을 base point로 보내는 함수라 하면 $f+g$는 $c$와, $f,g$가 각 성분 위에서 정의하는 함수 $(f,g):\Sigma Y\vee\Sigma Y\rightarrow Z$의 합성이다. $r_1,r_2:\Sigma Y\vee\Sigma Y\rightarrow\Sigma Y$를 각각 한쪽을 base point로 보내는 함수라 하면 [보조정리 7](#lem7){: data-lid="cizgm" }에 의하여 $(f,g)^\ast=r_1^\ast f^\ast+r_2^\ast g^\ast$이다. 그런데 $r_1\circ c$와 $r_2\circ c$는 각각 $(y,t)\mapsto(y,\min(2t,1))$과 $(y,t)\mapsto(y,\max(2t-1,0))$이고 이들은 모두 $\id_{\Sigma Y}$와 homotopic하므로, $c^\ast r_1^\ast=c^\ast r_2^\ast=\id$이고 원하는 식을 얻는다.
2. $\operatorname{O}(n)$의 path-connected component는 행렬식의 부호로 구별되는 두 개이고, homotopic한 함수는 같은 homomorphism을 유도한다. 따라서 $M$이 마지막 coordinate의 부호를 바꾸는 경우만 보이면 충분하다. 이는 $Y=X\wedge S^{n-1}$에 대하여 $\Sigma Y$의 함수 $T(y,t)=(y,1-t)$이다. 이제 $\id+T$는 $(y,t)\mapsto(y,\min(2t,2-2t))$이고, $(y,t)\mapsto(y,s\min(2t,2-2t))$를 통해 상수함수와 homotopic하므로 첫째 결과에 의하여 $0=(\id+T)^\ast=\id+T^\ast$이다.
:::

::: 예시 9
정수 $k\geq 1$에 대하여, $D^2$의 boundary를 $f:S^1\rightarrow S^1$, $f(z)=z^k$를 통해 $S^1$에 붙인 공간을 $X_k=S^1\cup_fD^2$라 하자. 가령 $X_2$는 real projective plane이다. $X_k/S^1\cong S^2$이고 $\widetilde{K}^0(S^1)=0$, $\widetilde{K}^{-1}(S^2)=\widetilde{K}^0(S^3)=0$이므로 [정리 5](#thm5){: data-lid="yj2mu" }는 다음의 exact sequence

$$0\rightarrow\widetilde{K}^{-1}(X_k)\rightarrow\widetilde{K}^{-1}(S^1)\overset{\delta}{\rightarrow}\widetilde{K}^0(S^2)\rightarrow\widetilde{K}^0(X_k)\rightarrow 0$$

을 준다. $\widetilde{K}^{-1}(S^1)=\widetilde{K}^0(S^2)\cong\mathbb{Z}$이다. $D^2\rightarrow X_k$는 pair의 morphism $(D^2,S^1)\rightarrow(X_k,S^1)$을 정의하고 이는 quotient $S^2$ 사이의 homeomorphism을 유도하므로, sequence의 naturality에 의하여 $\delta$는 $f^\ast:\widetilde{K}^{-1}(S^1)\rightarrow\widetilde{K}^{-1}(S^1)$과 $(D^2,S^1)$의 connecting homomorphism $\widetilde{K}^{-1}(S^1)\rightarrow\widetilde{K}^0(S^2)$의 합성이다. 뒤의 것은 $D^2$가 contractible이므로 isomorphism이고, $f$는 $\id_{S^1}$을 $k$번 더한 것이므로 [보조정리 8](#lem8){: data-lid="ipaz2" }에 의하여 $f^\ast$는 $k$를 곱하는 homomorphism이다. 즉 $\widetilde{K}^{-1}(X_k)=0$이다. 한편 $X_k$의 base point $x_0$에 대하여 $X_k\rightarrow\{x_0\}$이 pair $(X_k,\{x_0\})$의 long exact sequence를 split하고 $K^{-1}(\{x_0\})=\widetilde{K}^0(S^1)=0$이므로, $K^{-1}(X_k)\cong\widetilde{K}^{-1}(X_k)$이다. 따라서

$$\widetilde{K}^0(X_k)\cong\mathbb{Z}/k,\qquad K^{-1}(X_k)=0$$

이다. $K^0$은 이와 같이 torsion을 가질 수 있다.
:::

## Ring 구조

이제 $K^0$의 곱을 다른 degree로 확장한다. $\alpha\in\widetilde{K}^0(X)$와 $\beta\in\widetilde{K}^0(Y)$에 대하여, external product $\alpha\boxtimes\beta\in K^0(X\times Y)$는 $X\vee Y$ 위에서 $0$이다. $\alpha$와 $\beta$의 base point로의 restriction이 $0$이기 때문이다. 따라서 [보조정리 7](#lem7){: data-lid="31uf9" }에 의하여, $X\times Y$로의 pullback이 $\alpha\boxtimes\beta$인 유일한 원소

$$\alpha\ast\beta\in\widetilde{K}^0(X\wedge Y)$$

가 존재한다. [§Bott 주기성, ⁋정리 17](/ko/math/k-theory/bott_periodicity#thm17){: data-lid="lc6bo" }의 isomorphism은 $\beta\mapsto\beta\ast b$이다. 유일성에 의하여 $\ast$는 bilinear이고 associative이며 pullback과 호환된다. $\alpha\in\widetilde{K}^{-m}(X)$와 $\beta\in\widetilde{K}^{-n}(Y)$에 대해서는, $\alpha\ast\beta\in\widetilde{K}^0(X\wedge S^m\wedge Y\wedge S^n)$에서 $S^m$과 $Y$의 순서를 바꾸어 $\widetilde{K}^{-m-n}(X\wedge Y)$의 원소로 본다.

Pair $(X,A)$와 $(Y,B)$에 대하여 $(X/A)\wedge(Y/B)$는 $X\times Y$에서 $(X\times B)\cup(A\times Y)$를 한 점으로 보낸 quotient이므로, 위의 곱은

$$K^{-m}(X,A)\otimes K^{-n}(Y,B)\rightarrow K^{-m-n}\bigl(X\times Y,(X\times B)\cup(A\times Y)\bigr)$$

을 준다. $X=Y$일 때 diagonal $X\rightarrow X\times X$를 따라 pullback하면, $X$의 두 closed subset $A,B$에 대하여 *relative product*

$$K^{-m}(X,A)\otimes K^{-n}(X,B)\rightarrow K^{-m-n}(X,A\cup B)\tag{3}$$

를 얻는다. 이 곱은 pair의 morphism에 대하여 자연스럽다. 특히 $K^0(X,A)\rightarrow K^0(X)$와 $K^0(X,B)\rightarrow K^0(X)$를 통해 $\alpha,\beta$로 옮겨지는 두 원소의 relative product는 $K^0(X)$에서 $\alpha\beta$로 옮겨진다.

::: 명제 10
Compact Hausdorff space $X$에 대하여 $K^\ast(X)=K^0(X)\oplus K^{-1}(X)$로 두면, (3)과 (2)가 정의하는 곱에 대하여 $K^\ast(X)$는 $\mathbb{Z}/2$-graded ring이고, homogeneous element $\alpha\in K^{-m}(X)$와 $\beta\in K^{-n}(X)$에 대하여

$$\alpha\beta=(-1)^{mn}\beta\alpha$$

이다. 임의의 closed subset $A$에 대하여 $K^\ast(X,A)=K^0(X,A)\oplus K^{-1}(X,A)$는 graded $K^\ast(X)$-module이다.
:::
::: 증명
Relative product의 associativity는 $\ast$의 associativity에서, bilinearity는 $\ast$의 bilinearity에서 온다. $\alpha\ast\beta$와 $\beta\ast\alpha$는 두 factor를 바꾸는 homeomorphism으로 옮겨지며, 이를 diagonal을 따라 pullback하면 $\alpha\beta$와 $\beta\alpha$의 차이는 $S^m\wedge S^n\rightarrow S^n\wedge S^m$에서만 생긴다. 이는 $\mathbb{R}^{m+n}$에서 처음 $m$개의 coordinate와 나중 $n$개의 coordinate를 바꾸는 행렬이고 행렬식이 $(-1)^{mn}$이므로, [보조정리 8](#lem8){: data-lid="qy6g0" }에 의하여 원하는 식을 얻는다.

곱을 $n$의 홀짝에만 의존하는 group들 위에서 정의하려면 (2)와 호환되는지를 확인해야 한다. (2)는 오른쪽에서 $b$를 곱하는 것이므로 $\alpha\ast(\beta\ast b)=(\alpha\ast\beta)\ast b$이다. 또 $(\alpha\ast b)\ast\beta$와 $(\alpha\ast\beta)\ast b$는 $S^2$와 $S^n$의 순서를 바꾸는 것만큼 다르고, 이는 행렬식이 $(-1)^{2n}=1$인 행렬이므로 둘은 같다.
:::

특히 한 점의 경우 $K^\ast(\ast)=\mathbb{Z}$가 degree $0$에 있고, $\alpha\in K^{-1}(X)$는 $2\alpha^2=0$을 만족한다. 다음 명제는 connecting homomorphism이 $K^0(X)$의 곱과 호환된다는 것이다.

::: 명제 11
Compact Hausdorff space $X$와 closed subset $A$에 대하여, $\delta:K^{-n-1}(A)\rightarrow K^{-n}(X,A)$는 $K^0(X)$-linear이다. 즉 $\alpha\in K^0(X)$, $\beta\in K^{-n-1}(A)$에 대하여 $\delta(\alpha\vert_A\cdot\beta)=\alpha\cdot\delta(\beta)$이다.
:::
::: 증명
우선 $n=0$이라 하고 $Z=(X\times\{0\})\cup(A\times[0,1])\subseteq X\times[0,1]$로 두자. $X_+\cup C(A_+)$는 $Z$에서 $A\times\{1\}$을 한 점으로 보낸 quotient이므로, [정리 5](#thm5){: data-lid="uuxnv" }의 증명에서 정의한 $\delta$는 다음의 homomorphism들

$$K^0\bigl(A\times[0,1],A\times\{0,1\}\bigr)\overset{\cong}{\leftarrow}K^0\bigl(Z,(X\times\{0\})\cup(A\times\{1\})\bigr)\rightarrow K^0\bigl(Z,A\times\{1\}\bigr)\overset{\cong}{\leftarrow}K^0(X,A)$$

로부터 얻어진다. 여기서 첫째는 inclusion이, 둘째는 $A\times\{1\}\subseteq(X\times\{0\})\cup(A\times\{1\})$이, 셋째는 projection $\rho:Z\rightarrow X$가 유도하며, 왼쪽의 group은 $K^{-1}(A)$이다. $\rho^\ast\alpha\in K^0(Z)$를 곱하는 것은 relative product의 naturality에 의하여 이들 모두와 호환된다. $\rho^\ast\alpha$를 $A\times[0,1]$로 제한한 것은 $\pr_1^\ast(\alpha\vert_A)$이므로 왼쪽에서는 $\alpha\vert_A$를, 오른쪽에서는 $\alpha$를 곱하는 것이고, 원하는 식을 얻는다. 일반적인 $n$에 대해서는 식 (1)과 같이 모든 공간에 $D^n$을 곱하고, 부분공간에는 $\partial D^n$과의 곱을 추가한 pair들에 대하여 같은 논증을 반복하면 된다.
:::

Relative product의 유용함은 다음 명제에서 잘 드러난다.

::: 명제 12
Compact Hausdorff space $X$가 closed subset $A_1,\ldots,A_m$의 합집합이고, $\alpha_i\in K^0(X)$가 $\alpha_i\vert_{A_i}=0$을 만족한다 하자. 그럼 $\alpha_1\alpha_2\cdots\alpha_m=0$이다. 특히 모든 점에서 rank가 $0$인 $K^0(X)$의 원소는 nilpotent이다.
:::
::: 증명
$K^0(X,A_i)\rightarrow K^0(X)\rightarrow K^0(A_i)$가 exact이므로 $\alpha_i$는 적당한 $\widetilde{\alpha}_i\in K^0(X,A_i)$의 image이다. 그럼 $\alpha_1\cdots\alpha_m$은 relative product $\widetilde{\alpha}_1\cdots\widetilde{\alpha}_m\in K^0(X,A_1\cup\cdots\cup A_m)=K^0(X,X)=0$의 image이므로 $0$이다.

모든 점에서 rank가 $0$인 원소는 [§위상적 K-이론, ⁋명제 7](/ko/math/k-theory/topological_k_theory#prop7){: data-lid="nd0jc" }에 의하여 $[E]-n$의 꼴이고 $E$의 rank는 상수 $n$이다. $X$가 compact Hausdorff이므로 $E\vert_{A_i}$가 trivial인 유한 개의 closed subset $A_1,\ldots,A_m$으로 $X$를 덮을 수 있고, 첫째 결과에 의하여 $([E]-n)^m=0$이다.
:::

## 구면과 사영공간

$S^{2d}$들을 차례로 붙여 얻어지는 공간의 $K$-theory는 [정리 6](#thm6){: data-lid="o8rh9" }에서 connecting homomorphism이 모두 사라지므로 쉽게 계산된다. 이를 임의의 $X$와의 곱에 대해 적어두자.

::: 명제 13
Compact Hausdorff space $F$의 closed subset들의 열

$$\emptyset=F_0\subseteq F_1\subseteq\cdots\subseteq F_r=F$$

에 대하여 각각의 $F_k/F_{k-1}$이 적당한 $d_k\geq 0$에 대한 $S^{2d_k}$와 homeomorphic하다 하자. 그럼 $K^{-1}(F)=0$이고 $K^0(F)$는 rank $r$의 free abelian group이며, 임의의 compact Hausdorff space $X$에 대하여 external product

$$K^\ast(X)\otimes_\mathbb{Z}K^0(F)\rightarrow K^\ast(X\times F)$$

는 isomorphism이다.
:::
::: 증명
$k$에 대한 귀납법으로 $F_k$에 대하여 같은 주장을 보인다. $k=0$이면 모든 group이 $0$이다. $F_{k-1}$에 대하여 성립한다 하자. $K^{-1}(F_k,F_{k-1})=\widetilde{K}^{-1}(S^{2d_k})=0$이고 $K^{-1}(F_{k-1})=0$이므로 [정리 6](#thm6){: data-lid="n2k65" }에 의하여 $K^{-1}(F_k)=0$이고, 다음의 sequence

$$0\rightarrow K^0(F_k,F_{k-1})\rightarrow K^0(F_k)\rightarrow K^0(F_{k-1})\rightarrow 0$$

은 exact이다. 첫째 항은 $\widetilde{K}^0(S^{2d_k})\cong\mathbb{Z}$이고 마지막 항은 rank $k-1$의 free abelian group이므로 이 sequence는 split하고, $K^0(F_k)$는 rank $k$의 free abelian group이다. 이 sequence에 $K^\ast(X)$를 tensor한 것을 위쪽 행으로 갖는 commutative diagram

{% diagram Math/K_Theory/K_Theory_as_Cohomology-3.svg width="44.36em" alt="filtration의 한 단계에서의 external product" %}

을 생각하자. 위쪽 행은 exact이고, 아래쪽 행은 pair $(X\times F_k,X\times F_{k-1})$의 long exact sequence의 일부이다. $(X\times F_k)/(X\times F_{k-1})=X_+\wedge S^{2d_k}$이고 [§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="ebgr9" }에 의하여 $\widetilde{K}^0(S^{2d_k})$는 $b\ast\cdots\ast b$로 생성되므로, 왼쪽의 세로 homomorphism은 (2)를 $d_k$번 합성한 isomorphism이다. 오른쪽의 세로 homomorphism은 귀납적 가정에 의하여 isomorphism이다. 그럼 위쪽 행의 마지막 homomorphism이 전사이므로 $K^\ast(X\times F_k)\rightarrow K^\ast(X\times F_{k-1})$ 또한 전사이고, 따라서 아래쪽 행의 long exact sequence에서 connecting homomorphism은 모두 $0$이다. 즉 아래쪽 행도 양 끝에 $0$을 붙여 exact이고, [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="2wfrp" }에 의하여 가운데 homomorphism은 isomorphism이다.
:::

가령 $F=S^{2d}$이면 한 점과 $S^{2d}$로 이루어진 열을 사용하여, $K^\ast(X\times S^{2d})$가 $1$과 $b\ast\cdots\ast b$를 basis로 갖는 free $K^\ast(X)$-module임을 안다. $d\geq 1$이라면 $S^{2d}$는 contractible인 두 closed hemisphere의 합집합이므로 [명제 12](#prop12){: data-lid="brxxx" }에 의하여 $\widetilde{K}^0(S^{2d})$의 두 원소의 곱은 항상 $0$이고, 따라서 ring으로서 $K^0(S^{2d})\cong\mathbb{Z}[\x]/(\x^2)$이다.

$\CP^n$은 $\CP^0\subseteq\CP^1\subseteq\cdots\subseteq\CP^n$에서 $\CP^k/\CP^{k-1}\cong S^{2k}$이므로 [명제 13](#prop13){: data-lid="46gv1" }의 가정을 만족하고, 따라서 $K^0(\CP^n)$은 rank $n+1$의 free abelian group이다. $\CP^n$의 tautological line bundle도 $H$로 적고 $x=[H]-1$로 두자. $n=1$이면 $x=b$이다.

::: 정리 14
$K^{-1}(\CP^n)=0$이고 $\x\mapsto x$는 ring isomorphism

$$\mathbb{Z}[\x]/(\x^{n+1})\cong K^0(\CP^n)$$

을 정의한다. 더 일반적으로 임의의 compact Hausdorff space $X$에 대하여 $K^\ast(X\times\CP^n)\cong K^\ast(X)[\x]/(\x^{n+1})$이다.
:::
::: 증명
둘째 주장은 첫째 주장과 [명제 13](#prop13){: data-lid="kttzb" }에서 얻어지므로 첫째 주장을 보이자. $\CP^n$의 homogeneous coordinate를 $z_0,\ldots,z_n$이라 하고, $i=0,\ldots,n$에 대하여

$$D_i=\{[z_0:\cdots:z_n]\mid\text{$\lvert z_i\rvert\geq\lvert z_j\rvert$ for all $j$}\}$$

로 두자. $D_i$들은 $\CP^n$을 덮는 closed subset이고, $z_j/z_i$들을 coordinate로 사용하면 각각은 unit disk $D=\{w\in\mathbb{C}\mid\lvert w\rvert\leq 1\}$의 $n$개의 곱과 homeomorphic하다. 특히 $D_i$는 contractible이므로 $x\vert_{D_i}=0$이고, [명제 12](#prop12){: data-lid="giype" }에 의하여 $x^{n+1}=0$이다. 따라서 $1,x,\ldots,x^n$이 $K^0(\CP^n)$의 $\mathbb{Z}$-basis임을 보이면 충분하다. $n=0$일 때는 자명하므로 $\CP^{n-1}$에 대해서 성립한다 하고, $\CP^{n-1}$을 $\CP^n$의 부분공간 $\{z_0=0\}$으로 보자. $H\vert_{\CP^{n-1}}$은 $\CP^{n-1}$의 tautological line bundle이므로, exact sequence

$$0\rightarrow K^0(\CP^n,\CP^{n-1})\rightarrow K^0(\CP^n)\rightarrow K^0(\CP^{n-1})\rightarrow 0$$

과 귀납적 가정에 의하여 $x^n$이 $K^0(\CP^n,\CP^{n-1})\cong\mathbb{Z}$의 generator의 image임을 보이면 된다.

$i=1,\ldots,n$에 대하여 $x$의 lift $x_i\in K^0(\CP^n,D_i)$를 잡고 $D'=D_1\cup\cdots\cup D_n$이라 하면, $x^n$은 $x_1\cdots x_n\in K^0(\CP^n,D')$의 image이다. $D'$은 $\max_{i\geq 1}\lvert z_i\rvert\geq\lvert z_0\rvert$로 정의되므로 $[z_0:z_1:\cdots:z_n]\mapsto[tz_0:z_1:\cdots:z_n]$은 $D'$을 $\CP^{n-1}$로 수축시키는 deformation retraction이다. 따라서 $K^\ast(D')\cong K^\ast(\CP^{n-1})$이고, [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="eyb92" }에 의하여 $K^0(\CP^n,D')\cong K^0(\CP^n,\CP^{n-1})$이다. 그러므로 $x_1\cdots x_n$이 $K^0(\CP^n,D')$을 생성한다는 것을 보이면 충분하다.

$D_0$ 위의 coordinate를 $w_i=z_i/z_0$이라 하면 $D_0\cong D\times\cdots\times D$이고, $i\geq 1$에 대하여 $D_0\cap D_i=\{\lvert w_i\rvert=1\}$이다. $n=2$일 때 $(\lvert z_0\rvert,\lvert z_1\rvert,\lvert z_2\rvert)$를 합이 $1$이 되도록 나누어 $\CP^2$의 점을 삼각형의 점으로 보내면 이들은 다음과 같다.

{% diagram Math/K_Theory/K_Theory_as_Cohomology-4.svg width="21.63em" alt="CP^2를 덮는 D_0, D_1, D_2와 D_1∪D_2의 CP^1로의 deformation retraction" %}

$\CP^n/D'=D_0/(D_0\cap D')$이므로 $D_0$으로의 restriction은 isomorphism

$$K^0(\CP^n,D')\cong K^0(D_0,D_0\cap D')=\widetilde{K}^0\bigl((D/\partial D)\wedge\cdots\wedge(D/\partial D)\bigr)$$

을 준다. $x_i$를 $(D_0,D_0\cap D_i)$로 제한한 것을 계산하자. Projection $\pr_i:(D_0,D_0\cap D_i)\rightarrow(D,\partial D)$는 $w$를 $i$번째 coordinate가 $w$이고 나머지가 $0$인 점으로 보내는 $\iota_i:(D,\partial D)\rightarrow(D_0,D_0\cap D_i)$를 역으로 갖는 pair의 homotopy equivalence이다. 따라서 $b_i=\iota_i^\ast x_i\in K^0(D,\partial D)$에 대하여 $x_i\vert_{(D_0,D_0\cap D_i)}=\pr_i^\ast b_i$이다. $\iota_i$의 image는 $z_0,z_i$ 외의 coordinate가 $0$인 점들의 집합 $P_i\cong\CP^1$에 포함되고, $\iota_i$가 유도하는 $D/\partial D\rightarrow P_i/(P_i\cap D_i)$는 homeomorphism이다. $P_i\cap D_i$가 contractible이므로 [명제 3](#prop3){: data-lid="xackt" }에 의하여 $K^0(P_i,P_i\cap D_i)\cong\widetilde{K}^0(P_i)$이고, 이 isomorphism은 $x_i$의 restriction을 $x\vert_{P_i}=b$로 보낸다. 따라서 $b_i$는 $K^0(D,\partial D)\cong\mathbb{Z}$의 generator이다.

결국 $x_1\cdots x_n$의 $(D_0,D_0\cap D')$으로의 restriction은

$$\pr_1^\ast b_1\cdots\pr_n^\ast b_n=b_1\ast\cdots\ast b_n$$

이고, $b_i$들은 모두 $\pm b$에 해당하므로 [§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="61awf" }에 의하여 이는 generator이다.
:::

[정리 14](#thm14){: data-lid="qqv5i" }의 ring은 $H^\bullet(\CP^n;\mathbb{Z})$와 같은 모양을 하고 있지만, line bundle의 tensor product를 나타내는 방식은 다르다. Cohomology에서는 $c_1(L\otimes L')=c_1(L)+c_1(L')$인 반면 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="xj9ye" }), $K$-theory에서는

$$[L\otimes L']-1=([L]-1)+([L']-1)+([L]-1)([L']-1)$$

이다.

::: 예시 15
$\CP^2$의 tangent bundle은 두 line bundle의 direct sum과 stably isomorphic하지 않다. 직선 $\ell$에서의 tangent space는 $\Hom(\ell,\mathbb{C}^3/\ell)$이므로 $T\CP^2\oplus\varepsilon^1\cong(H^\vee)^{\oplus 3}$이고, $x^3=0$으로부터 $[H^\vee]=[H]^{-1}=1-x+x^2$이다. 따라서

$$[T\CP^2]=3(1-x+x^2)-1=2-3x+3x^2$$

이다. 한편 $\CP^2$의 임의의 line bundle은 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="5b8if" }에 의하여 적당한 정수 $k$에 대한 $H^{\otimes k}$이고, 모든 정수 $k$에 대하여

$$[H^{\otimes k}]=(1+x)^k=1+kx+\frac{k(k-1)}{2}x^2$$

이다. 만일 $[T\CP^2]=[H^{\otimes k}]+[H^{\otimes l}]$이라면 $x$와 $x^2$의 계수를 비교하여

$$k+l=-3,\qquad\frac{k(k-1)}{2}+\frac{l(l-1)}{2}=3$$

을 얻고, 둘째 식은 $k^2+l^2=3$과 같다. 그럼 $2kl=9-3=6$이므로 $k$와 $l$은 방정식 $\x^2+3\x+3=0$의 두 해여야 하지만 이 방정식의 판별식은 $-3$이다.
:::

---

**참고문헌**

**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.
