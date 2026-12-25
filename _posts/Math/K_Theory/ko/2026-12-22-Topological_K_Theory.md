---
title: "위상적 K-이론"
description: "Compact Hausdorff space 위의 vector bundle이 trivial bundle의 direct summand임을 보이고, 이로부터 Swan의 정리와 K^0의 정의, reduced K-theory, classifying space를 통한 표현을 얻는다."
excerpt: "Vector bundle의 complement, Swan의 정리, K^0와 reduced K-theory, classifying space"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/topological_k_theory
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 1

published: false

---

Paracompact Hausdorff space $X$ 위의 rank $n$ complex vector bundle은 classifying space로의 homotopy class들의 집합 $[X,\B\Umat(n)]$으로 분류된다. ([\[대수적 위상수학\] §분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="rwlv9" }) 이 분류는 완전하지만 계산하기 어려운데, $[X,\B\Umat(n)]$이 일반적으로 아무런 대수적 구조를 갖지 않는 집합이기 때문이다. 한편 모든 rank의 bundle을 한꺼번에 모으면 Whitney sum과 tensor product가 두 연산을 주고, 여기에 덧셈의 역원을 형식적으로 추가하면 ring이 된다. 이 ring이 topological $K$-theory의 출발점이다.

이 글에서 vector bundle은 항상 finite rank의 complex vector bundle을 뜻한다. ([\[대수적 위상수학\] §슈티펠-휘트니 특성류, ⁋정의 2](/ko/math/algebraic_topology/stiefel_whitney_classes#def2){: data-lid="xvjax" }에서 $\mathbb{R}$을 $\mathbb{C}$로 바꾼 것이다.) 단, base space가 connected라고 가정하지 않으므로, vector bundle $E\rightarrow X$의 rank는 $X$에서 정의된 locally constant function이며 component마다 값이 다를 수 있다. $X$가 compact이면 rank는 유한 개의 값만을 갖는다. Rank $n$의 trivial bundle $X\times\mathbb{C}^n$은 $\varepsilon^n$으로 적는다. 같은 base 위의 두 bundle 사이의 morphism은 $\id_X$를 덮는 것만을 생각하며, 모든 fiber에서 isomorphism인 morphism은 행렬의 역원을 취하는 연산이 연속이므로 bundle의 isomorphism이다.

## 벡터다발의 여공간

벡터공간의 부분공간은 항상 complement를 가지며, 이 사실을 bundle에서 다시 얻는 것이 이 절의 목표이다. 핵심은 연속적으로 변하는 projection들의 족이 bundle을 정의한다는 다음 보조정리로, 여기에는 $X$에 대한 가정이 필요 없다.

::: 보조정리 1
위상공간 $X$ 위의 vector bundle $F$와, $p\circ p=p$를 만족하는 bundle endomorphism $p:F\rightarrow F$가 주어졌다 하자. 그럼 $F$의 부분공간

$$\im p=\bigcup_{x\in X}\im p_x,\qquad \ker p=\bigcup_{x\in X}\ker p_x$$

는 모두 $X$ 위의 vector bundle이고, $F\cong\im p\oplus\ker p$이다.
:::
::: 증명
$\ker p=\im(1-p)$이고 $1-p$ 또한 idempotent이므로 $\im p$가 locally trivial임을 보이면 충분하다. 이는 국소적인 주장이므로 $F=X\times\mathbb{C}^n$이고 $p$가 연속함수 $x\mapsto p_x\in\End(\mathbb{C}^n)$인 경우만 보면 된다. 한 점 $x_0\in X$를 고정하고

$$g_x=p_xp_{x_0}+(1-p_x)(1-p_{x_0})$$

으로 두자. $g_{x_0}=p_{x_0}+(1-p_{x_0})=1$이고 가역인 행렬들은 열린집합을 이루므로, $x_0$의 적당한 열린근방 $V$ 위에서 $g_x$는 가역이다. 또

$$p_xg_x=p_xp_{x_0}=g_xp_{x_0}$$

이므로 $V$ 위에서 $p_x=g_xp_{x_0}g_x^{-1}$이고, 따라서 $g_x$는 $\im p_{x_0}$을 $\im p_x$로 보낸다. 그럼 homeomorphism $V\times\mathbb{C}^n\rightarrow V\times\mathbb{C}^n$, $(x,v)\mapsto(x,g_xv)$를 $V\times\im p_{x_0}$으로 제한한 것이 $(\im p)\vert_V$의 local trivialization이다. 마지막으로 덧셈 $\im p\oplus\ker p\rightarrow F$는 연속인 역함수 $v\mapsto(pv,(1-p)v)$를 갖는다.
:::

일반적으로 bundle morphism의 kernel은 rank가 점마다 달라질 수 있으므로 vector bundle이 아니다. [보조정리 1](#lem1){: data-lid="6t8vf" }은 idempotent의 경우 이러한 일이 일어나지 않음을 말해 준다. 이제 전사인 morphism의 kernel도 같은 방식으로 다룰 수 있다.

::: 명제 2
$X$가 paracompact Hausdorff space라 하고, $q:F\rightarrow E$가 $X$ 위의 vector bundle 사이의 morphism으로 모든 fiber에서 전사라 하자. 그럼 $q\circ s=\id_E$를 만족하는 bundle morphism $s:E\rightarrow F$가 존재한다. 특히 $\ker q$는 vector bundle이고 $F\cong\ker q\oplus E$이다.
:::
::: 증명
$E$와 $F$가 모두 trivial이 되는 열린집합들로 이루어진 $X$의 open covering $(U_i)$를 잡자. $U_i$ 위에서 $q$는 연속함수 $x\mapsto Q_x$로 주어지고 각 $Q_x$는 전사인 행렬이므로 $Q_xQ_x^\ast$는 가역이다. 여기서 $Q_x^\ast$는 $Q_x$의 conjugate transpose이다. 따라서 $Q_x^\ast(Q_xQ_x^\ast)^{-1}$은 $x$에 연속적으로 의존하며, $q\circ s_i=\id$를 만족하는 morphism $s_i:E\vert_{U_i}\rightarrow F\vert_{U_i}$를 정의한다. 이제 [\[위상수학\] §파라콤팩트 공간과 단위분할, ⁋정리 11](/ko/math/topology/paracompact_spaces#thm11){: data-lid="8p7ga" }에 의하여 $(U_i)$에 종속된 partition of unity $(\phi_i)$를 잡고 $s=\sum_i\phi_is_i$로 두면

$$q\circ s=\sum_i\phi_i(q\circ s_i)=\sum_i\phi_i\id_E=\id_E$$

이다.

그럼 $p=s\circ q$는 $p\circ p=s\circ(q\circ s)\circ q=p$를 만족하고, $s$가 단사이므로 $\ker p=\ker q$이며 $q$가 전사이므로 $\im p=\im s$이다. $s:E\rightarrow\im s$는 연속인 역함수 $q\vert_{\im s}$를 가지므로 isomorphism이고, 나머지는 [보조정리 1](#lem1){: data-lid="bn2b3" }에서 얻어진다.
:::

즉 paracompact Hausdorff space 위에서 vector bundle의 short exact sequence는 항상 split한다. Compactness를 더하면 모든 bundle을 trivial bundle 안에서 실현할 수 있다.

::: 정리 3
Compact Hausdorff space $X$ 위의 임의의 vector bundle $E$에 대하여, 적당한 정수 $N\geq 0$과 vector bundle $E'$이 존재하여 $E\oplus E'\cong\varepsilon^N$이다.
:::
::: 증명
$X$가 compact이므로 $X$를 덮는 유한 개의 열린집합 $U_1,\ldots,U_m$을 잡아 각각의 $E\vert_{U_i}$가 rank $n_i$의 trivial bundle이도록 할 수 있다. $E\vert_{U_i}$의 모든 fiber에서 basis를 이루는 continuous section들을 $e_{i1},\ldots,e_{in_i}$라 하자. Compact Hausdorff space는 paracompact이므로 ([\[위상수학\] §파라콤팩트 공간과 단위분할, ⁋명제 3](/ko/math/topology/paracompact_spaces#prop3){: data-lid="5b8t3" }) $(U_i)$에 종속된 partition of unity $(\phi_i)$가 존재한다. $\supp\phi_i$는 $U_i$에 포함된 $X$의 닫힌집합이므로 $\phi_ie_{ij}$를 $U_i$의 바깥에서 $0$으로 두면 $X$ 전체에서 정의된 continuous section $s_{ij}$를 얻는다.

각 점 $x\in X$에서 $\phi_i(x)>0$인 $i$가 존재하고, 이 $i$에 대하여 $s_{i1}(x),\ldots,s_{in_i}(x)$는 $E_x$의 basis이다. 따라서 $N=n_1+\cdots+n_m$에 대하여 $s_{ij}$들을 열로 갖는 morphism $q:\varepsilon^N\rightarrow E$는 모든 fiber에서 전사이고, [명제 2](#prop2){: data-lid="5tcsb" }에 의하여 $\varepsilon^N\cong\ker q\oplus E$이다.
:::

[정리 3](#thm3){: data-lid="ypf07" }은 $X$가 compact가 아니면 성립하지 않는다.

::: 예시 4
$\CP^\infty$ 위의 tautological line bundle $\gamma$를 생각하자. $\CP^\infty$는 CW complex이므로 paracompact Hausdorff이지만 compact가 아니다. 만일 $\gamma\oplus E'\cong\varepsilon^N$인 vector bundle $E'$이 존재한다면, [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 9](/ko/math/algebraic_topology/characteristic_classes#thm9){: data-lid="9evwy" }에 의하여 $c(\gamma)c(E')=1$이다. [\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="5j0nb" }에 의하여 $H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[t]$이고 $t=c_1(\gamma)$이므로, 각 degree에서 식을 풀면

$$c_k(E')=(-1)^kt^k\neq 0\qquad\text{for all $k\geq 0$}$$

이다. 그런데 $\CP^\infty$는 connected이므로 $E'$의 rank는 상수 $N-1$이고, 따라서 $k\geq N$이면 $c_k(E')=0$이어야 하므로 모순이다.
:::

## Swan의 정리

$X$ 위의 복소수값 연속함수들의 ring을 $C(X)$로 적자. Vector bundle $E\rightarrow X$의 continuous section들의 집합 $\Gamma(X,E)$는 점마다의 덧셈과 $C(X)$의 곱에 의하여 $C(X)$-module이며, $\Gamma(X,\varepsilon^n)=C(X)^n$이다. [정리 3](#thm3){: data-lid="ekj1k" }을 module의 언어로 옮기면 $\Gamma(X,E)$는 free module의 direct summand이고, 다음 정리는 이러한 module이 정확히 vector bundle에서 온다는 것을 보여준다.

::: 정리 5 (Swan)
Compact Hausdorff space $X$에 대하여, $E\mapsto\Gamma(X,E)$는 $X$ 위의 vector bundle들의 category와 finitely generated projective $C(X)$-module들의 category 사이의 범주의 동등이다.
:::
::: 증명
[정리 3](#thm3){: data-lid="rgsjm" }의 $E'$을 잡으면 $\Gamma(X,E)\oplus\Gamma(X,E')\cong C(X)^N$이므로, [\[다중선형대수학\] §사영가군, 단사가군, 평탄가군, ⁋명제 4](/ko/math/multilinear_algebra/various_modules#prop4){: data-lid="d8o4j" }에 의하여 $\Gamma(X,E)$는 finitely generated projective module이다.

이제 $\Gamma$가 fully faithful임을 보이자. 우선 trivial bundle들 사이의 morphism $\varepsilon^m\rightarrow\varepsilon^n$은 연속함수를 성분으로 갖는 $n\times m$ 행렬과 같고, 이는 $C(X)$-linear map $C(X)^m\rightarrow C(X)^n$과 같다. 따라서 이 경우 주장이 성립한다. 일반적인 $E,F$에 대해서는 [정리 3](#thm3){: data-lid="l17ce" }을 사용하여 $E=\im p$, $F=\im q$이도록 하는 idempotent $p:\varepsilon^m\rightarrow\varepsilon^m$, $q:\varepsilon^n\rightarrow\varepsilon^n$을 잡는다. 그럼 $E$에서 $F$로의 morphism은 $q\circ f\circ p=f$를 만족하는 $f:\varepsilon^m\rightarrow\varepsilon^n$과 일대일로 대응되고, 마찬가지로 $C(X)$-linear map $\Gamma(X,E)\rightarrow\Gamma(X,F)$는 $q\circ f\circ p=f$를 만족하는 $f:C(X)^m\rightarrow C(X)^n$과 일대일로 대응된다. 두 대응이 $\Gamma$와 호환되므로 trivial bundle의 경우로부터 원하는 주장을 얻는다.

마지막으로 $P$가 finitely generated projective $C(X)$-module이라 하자. 전사인 $C(X)$-linear map $C(X)^N\rightarrow P$는 $P$가 projective이므로 split하고, 따라서 $P$는 적당한 idempotent $p:C(X)^N\rightarrow C(X)^N$의 image와 isomorphic하다. $p$를 $\varepsilon^N$의 idempotent endomorphism으로 보면 [보조정리 1](#lem1){: data-lid="l82i1" }에 의하여 $E=\im p$는 vector bundle이고, $\varepsilon^N$의 section $s$가 $E$의 section인 것은 $p\circ s=s$인 것과 같으므로

$$\Gamma(X,E)=\{s\in C(X)^N\mid p(s)=s\}=\im\bigl(p:C(X)^N\rightarrow C(X)^N\bigr)\cong P$$

이다.
:::

따라서 $X$ 위의 vector bundle에 대한 질문은 ring $C(X)$ 위의 projective module에 대한 질문이며, 아래에서 정의할 $K^0(X)$는 finitely generated projective module들로부터 정의되는 ring의 불변량을 $C(X)$에 적용한 것으로도 볼 수 있다.

## $K^0(X)$의 정의

Compact Hausdorff space $X$ 위의 vector bundle들의 isomorphism class의 집합을 $\operatorname{Vect}(X)$라 하고, 그 중 rank가 상수 $n$인 것들의 집합을 $\operatorname{Vect}_n(X)$라 하자. $\operatorname{Vect}(X)$는 Whitney sum에 대하여 commutative monoid이고 항등원은 $\varepsilon^0$이다. Tensor product는 이 위에 commutative이고 associative이며 $\oplus$에 대해 분배법칙을 만족하는 곱을 주고, 그 항등원은 $\varepsilon^1$이다.

::: 정의 6
Compact Hausdorff space $X$에 대하여, commutative monoid $(\operatorname{Vect}(X),\oplus)$의 Grothendieck group을 $K^0(X)$로 적고, 이를 $X$의 *topological $K$-theory*라 부른다. ([\[대수적 구조\] §Grothendieck 군, ⁋명제 5](/ko/math/algebraic_structures/Grothendieck_groups#prop5){: data-lid="yknok" })
:::

Bundle $E$가 $K^0(X)$에서 정의하는 원소를 $[E]$로, 정수 $n\geq 0$에 대하여 $[\varepsilon^n]$을 간단히 $n$으로 적는다. $K^0(X)$의 모든 원소는 두 bundle의 차 $[E]-[F]$로 쓸 수 있고, tensor product가 $\oplus$에 대해 분배법칙을 만족하므로

$$([E]-[F])([E']-[F'])=[E\otimes E']+[F\otimes F']-[E\otimes F']-[F\otimes E']$$

은 잘 정의된 곱이다. 이를 통해 $K^0(X)$는 $1=[\varepsilon^1]$을 항등원으로 갖는 commutative ring이 된다.

연속함수 $f:X\rightarrow Y$를 따라 bundle을 pullback하는 것은 $\oplus,\otimes$와 호환되므로 ring homomorphism $f^\ast:K^0(Y)\rightarrow K^0(X)$를 유도하고, 이로써 $K^0$은 compact Hausdorff space들의 category에서 commutative ring들의 category로의 contravariant functor가 된다. [\[대수적 위상수학\] §분류공간, ⁋명제 4](/ko/math/algebraic_topology/classifying_spaces#prop4){: data-lid="ldznx" }의 complex 판본과 [\[대수적 위상수학\] §분류공간, ⁋정리 5](/ko/math/algebraic_topology/classifying_spaces#thm5){: data-lid="y3xwc" }에 의하여, homotopic한 두 연속함수를 따른 pullback은 isomorphic하므로 $f\simeq g$이면 $f^\ast=g^\ast$이다. 특히 homotopy equivalence는 $K^0$의 isomorphism을 유도한다. 한 점 위의 bundle은 벡터공간이고 그 isomorphism class는 차원으로 결정되므로 $K^0(\ast)=\mathbb{Z}$이며, 따라서 contractible인 compact Hausdorff space의 $K^0$도 $\mathbb{Z}$이다.

Grothendieck group에서의 등식은 원래의 monoid에서 공통의 원소를 더한 뒤의 등식이다. [정리 3](#thm3){: data-lid="ovi82" }은 이 공통의 원소를 trivial bundle로 고를 수 있게 해 준다.

::: 명제 7
Compact Hausdorff space $X$에 대하여 다음이 성립한다.

1. $K^0(X)$의 임의의 원소는 적당한 vector bundle $E$와 정수 $n\geq 0$에 대하여 $[E]-n$의 꼴이다.
2. 두 vector bundle $E,F$에 대하여 $[E]=[F]$인 것은 적당한 $n\geq 0$에 대하여 $E\oplus\varepsilon^n\cong F\oplus\varepsilon^n$인 것과 동치이다.
:::
::: 증명
1. 원소 $[E_1]-[E_2]$에 대하여 [정리 3](#thm3){: data-lid="2humn" }으로 $E_2\oplus E_2'\cong\varepsilon^n$인 $E_2'$을 잡으면 $[E_1]-[E_2]=[E_1\oplus E_2']-n$이다.
2. 만일 $[E]=[F]$라면 Grothendieck group의 정의에 의하여 $E\oplus G\cong F\oplus G$인 vector bundle $G$가 존재한다. $G\oplus G'\cong\varepsilon^n$인 $G'$을 잡아 양변에 더하면 $E\oplus\varepsilon^n\cong F\oplus\varepsilon^n$이다. 역은 자명하다.
:::

[명제 7](#prop7){: data-lid="2eezc" }의 둘째 조건을 만족하는 두 bundle을 *stably isomorphic*하다고 부른다. Stably isomorphic한 bundle이 항상 isomorphic한 것은 아니므로 $\operatorname{Vect}(X)\rightarrow K^0(X)$는 일반적으로 단사가 아니다.

::: 예시 8
이 현상은 real vector bundle에서 가장 쉽게 볼 수 있다. 지금까지의 논의는 $\mathbb{C}$를 $\mathbb{R}$로 바꾸어도 그대로 성립하며, 이렇게 real vector bundle로부터 얻어지는 ring을 $KO^0(X)$로 적는다. Sphere $S^2\subseteq\mathbb{R}^3$의 normal bundle은 바깥을 향하는 unit vector가 주는 section에 의하여 trivial이므로

$$TS^2\oplus\varepsilon^1\cong T\mathbb{R}^3\vert_{S^2}\cong\varepsilon^3$$

이고, 따라서 $KO^0(S^2)$에서 $[TS^2]=2=[\varepsilon^2]$이다. 그러나 [\[대수적 위상수학\] §사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋정리 8](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#thm8){: data-lid="6302y" }에 의하여 $TS^2$는 어디서도 $0$이 아닌 continuous section을 갖지 않으므로 trivial bundle이 아니다.
:::

두 compact Hausdorff space $X,Y$에 대하여, 두 projection을 따른 pullback을 곱한 것

$$K^0(X)\otimes_\mathbb{Z}K^0(Y)\rightarrow K^0(X\times Y);\qquad \alpha\otimes\beta\mapsto\alpha\boxtimes\beta=\pr_1^\ast\alpha\cdot\pr_2^\ast\beta$$

을 *external product*라 부른다. $\pr_1^\ast,\pr_2^\ast$가 ring homomorphism이고 $K^0(X\times Y)$가 commutative이므로 이는 ring homomorphism이다. Bundle의 수준에서는 $E\boxtimes F=\pr_1^\ast E\otimes\pr_2^\ast F$로 적는다.

## Reduced K-이론

공집합이 아닌 $X$의 $K^0(X)$는 항상 trivial bundle들이 만드는 $\mathbb{Z}$를 포함하므로, 이를 제외한 부분을 따로 다루는 것이 편리하다.

::: 정의 9
Base point $x_0$이 주어진 compact Hausdorff space $X$에 대하여, inclusion $\{x_0\}\hookrightarrow X$가 유도하는 restriction의 kernel

$$\widetilde{K}^0(X)=\ker\bigl(K^0(X)\rightarrow K^0(\{x_0\})=\mathbb{Z}\bigr)$$

을 $X$의 *reduced $K$-theory*라 부른다.
:::

위의 restriction은 $[E]-[F]$를 $\rank E_{x_0}-\rank F_{x_0}$으로 보낸다. 이는 ring homomorphism이므로 $\widetilde{K}^0(X)$는 $K^0(X)$의 ideal이다. 또 상수함수 $X\rightarrow\{x_0\}$이 유도하는 $\mathbb{Z}\rightarrow K^0(X)$는 이 restriction의 오른쪽 역원이므로

$$K^0(X)=\widetilde{K}^0(X)\oplus\mathbb{Z}$$

이고, base point를 보존하는 연속함수는 $\widetilde{K}^0$ 사이의 homomorphism을 유도한다. $\widetilde{K}^0(X)$는 bundle의 언어로 직접 쓸 수 있다. 두 vector bundle $E,F$에 대하여 $E\oplus\varepsilon^m\cong F\oplus\varepsilon^n$인 $m,n\geq 0$이 존재할 때 $E\sim F$라 하자. 여기서는 [명제 7](#prop7){: data-lid="jor3j" }과 달리 $m$과 $n$이 다를 수 있다.

::: 명제 10
Base point $x_0$이 주어진 compact Hausdorff space $X$에 대하여, $\operatorname{Vect}(X)/{\sim}$은 $\oplus$에 대하여 abelian group이고, 다음의 함수

$$\operatorname{Vect}(X)/{\sim}\rightarrow\widetilde{K}^0(X);\qquad E\mapsto[E]-\rank E_{x_0}$$

은 group isomorphism이다.
:::
::: 증명
$\sim$은 $\oplus$와 호환되므로 $\operatorname{Vect}(X)/{\sim}$은 commutative monoid이고, 항등원은 trivial bundle들의 class이다. [정리 3](#thm3){: data-lid="biaov" }의 $E'$은 $E\oplus E'\sim\varepsilon^0$을 만족하므로 이는 abelian group이다. $E\oplus\varepsilon^m\cong F\oplus\varepsilon^n$이면 $x_0$에서 rank를 비교하여 $[E]-\rank E_{x_0}=[F]-\rank F_{x_0}$을 얻으므로 주어진 함수는 잘 정의되고, homomorphism인 것은 정의에서 분명하다.

[명제 7](#prop7){: data-lid="q4ql2" }에 의하여 $\widetilde{K}^0(X)$의 원소는 $[E]-n$의 꼴이며 $x_0$에서의 rank가 $0$이므로 $n=\rank E_{x_0}$이다. 따라서 이 함수는 전사이다. 만일 $[E]=\rank E_{x_0}=:n$이라면 다시 [명제 7](#prop7){: data-lid="dlcid" }에 의하여 적당한 $k$에 대해 $E\oplus\varepsilon^k\cong\varepsilon^{n+k}$이고, 따라서 $E\sim\varepsilon^0$이므로 이 함수는 단사이다.
:::

## 분류공간을 통한 표현

Rank $n$ vector bundle에 $\varepsilon^1$을 더하는 것은 classifying space 사이의 함수로 나타난다. $\B\Umat(n)=\Gr(n,\mathbb{C}^\infty)$로 두고 ([\[대수적 위상수학\] §분류공간, ⁋예시 11](/ko/math/algebraic_topology/classifying_spaces#ex11){: data-lid="36zl8" }), 그 위의 tautological $n$-plane bundle을 $\gamma^n$이라 하자. Isomorphism $\mathbb{C}\oplus\mathbb{C}^\infty\cong\mathbb{C}^\infty$, $(a,(z_1,z_2,\ldots))\mapsto(a,z_1,z_2,\ldots)$을 사용하여

$$i_n:\B\Umat(n)\rightarrow\B\Umat(n+1);\qquad V\mapsto\mathbb{C}\oplus V$$

로 정의하면, 정의에 의하여 $i_n^\ast\gamma^{n+1}\cong\varepsilon^1\oplus\gamma^n$이다. $i_n$은 compact Hausdorff space들 사이의 단사 연속함수 $\Gr(n,\mathbb{C}^{n+k})\rightarrow\Gr(n+1,\mathbb{C}^{n+1+k})$들의 colimit이고, $\im i_n$과 $\Gr(n+1,\mathbb{C}^{n+1+k})$의 교집합은 정확히 $\Gr(n,\mathbb{C}^{n+k})$의 image이므로, $i_n$은 닫힌집합 위로의 homeomorphism이다. 이제

$$\B\Umat=\varinjlim_n\B\Umat(n)$$

으로 두고 여기에 colimit topology를 준다.

::: 보조정리 11
$Y_0\subseteq Y_1\subseteq\cdots$가 위상공간의 열로, 각각의 $Y_n$이 $Y_{n+1}$의 closed subspace이고 모든 $Y_n$의 한 점 집합이 닫혀 있다 하자. 그럼 $Y=\varinjlim Y_n$의 임의의 compact set은 적당한 $Y_n$에 포함된다.
:::
::: 증명
Compact set $C\subseteq Y$가 어떤 $Y_n$에도 포함되지 않는다 하자. 그럼 각각의 $n$마다 $y_n\in C\setminus Y_n$을 잡을 수 있고, 집합 $S=\{y_n\mid n\geq 0\}$은 무한집합이다. $S$의 임의의 subset $T$에 대하여, $m\geq n$이면 $y_m\notin Y_n$이므로 $T\cap Y_n$은 유한집합이고 따라서 $Y_n$의 닫힌집합이다. 그럼 colimit topology의 정의에 의하여 $T$는 $Y$의 닫힌집합이다. 즉 $S$는 $C$의 closed subset으로서 compact이면서 discrete인 무한집합이므로 모순이다.
:::

::: 정리 12
Compact Hausdorff space $X$에 대하여 자연스러운 일대일 대응

$$[X,\mathbb{Z}\times\B\Umat]\cong K^0(X)$$

이 존재한다. 여기서 좌변은 base point를 고려하지 않은 homotopy class들의 집합이다. 만일 $X$가 connected라면 임의의 base point에 대하여 $[X,\B\Umat]\cong\widetilde{K}^0(X)$이다.
:::
::: 증명
우선 $[X,\B\Umat]$을 계산한다. $X$와 $X\times[0,1]$이 모두 compact이므로, [보조정리 11](#lem11){: data-lid="glhcb" }에 의하여 $X$에서 $\B\Umat$으로의 연속함수와 이들 사이의 homotopy는 모두 적당한 $\B\Umat(n)$을 지난다. 따라서

$$[X,\B\Umat]=\varinjlim_n[X,\B\Umat(n)]=\varinjlim_n\operatorname{Vect}_n(X)$$

이고, 여기서 둘째 등식은 [\[대수적 위상수학\] §분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="opl33" }에 의한 것이며 $\operatorname{Vect}_n(X)\rightarrow\operatorname{Vect}_{n+1}(X)$는 $E\mapsto\varepsilon^1\oplus E$이다.

이제 rank가 locally constant function이라는 것으로부터 ring homomorphism $\rank:K^0(X)\rightarrow C(X,\mathbb{Z})$를 얻는다. 여기서 $C(X,\mathbb{Z})$는 $X$에서 $\mathbb{Z}$로의 연속함수들의 ring이다. $E\in\operatorname{Vect}_n(X)$를 $[E]-n$으로 보내는 함수는 $E$를 $\varepsilon^1\oplus E$로 바꾸어도 변하지 않으므로

$$\varinjlim_n\operatorname{Vect}_n(X)\rightarrow\ker(\rank)$$

를 정의한다. [명제 7](#prop7){: data-lid="rjxzg" }의 첫째 결과에 의하여 $\ker(\rank)$의 원소는 $[E]-n$의 꼴이고 이 때 $E$의 rank는 상수 $n$이므로 이 함수는 전사이다. 또 $E\in\operatorname{Vect}_n(X)$, $F\in\operatorname{Vect}_m(X)$에 대하여 $[E]-n=[F]-m$이라면 [명제 7](#prop7){: data-lid="38c4k" }의 둘째 결과에 의하여 적당한 $k$에 대해 $E\oplus\varepsilon^{m+k}\cong F\oplus\varepsilon^{n+k}$이므로, $E$와 $F$는 colimit에서 같은 원소이다. 따라서 $[X,\B\Umat]\cong\ker(\rank)$이다.

한편 연속함수 $d:X\rightarrow\mathbb{Z}$는 유한 개의 값만 가지므로, $d=d_+-d_-$를 음이 아닌 두 연속함수의 차로 쓰고 $d_\pm$를 rank로 갖는 $X$의 각 clopen set 위의 trivial bundle을 모아 $\varepsilon^{d_\pm}$이라 하면, $d\mapsto[\varepsilon^{d_+}]-[\varepsilon^{d_-}]$는 $\rank$의 오른쪽 역원인 group homomorphism이다. 그러므로

$$K^0(X)\cong C(X,\mathbb{Z})\oplus\ker(\rank)\cong C(X,\mathbb{Z})\times[X,\B\Umat]=[X,\mathbb{Z}\times\B\Umat]$$

이다. 마지막 등식은 $\mathbb{Z}$가 discrete이기 때문이다. $X$가 connected라면 rank는 한 점에서의 값으로 결정되므로 $\ker(\rank)=\widetilde{K}^0(X)$이다. 모든 구성이 pullback과 호환되므로 이 대응들은 자연스럽다.
:::

[정리 12](#thm12){: data-lid="g6elq" }는 $K^0$이 homotopy theory의 대상임을 보여준다. Vector bundle로 정의한 $K^0(X)$는 $X$가 compact일 때만 잘 작동하지만 $[X,\mathbb{Z}\times\B\Umat]$은 임의의 공간에서 의미를 가지며, 이러한 이유로 compact가 아닌 CW complex에 대해서는 이를 $K^0(X)$의 정의로 삼는 것이 보통이다. 다음 글에서는 이 functor를 계산할 수 있게 해 주는 핵심적인 결과인 Bott periodicity를 증명한다.

---

**참고문헌**

**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.  
**[Swa]** R. G. Swan, *Vector bundles and projective modules*, Transactions of the American Mathematical Society 105, 1962.
