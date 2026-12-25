---
title: "Postnikov tower와 obstruction theory"
description: "공간의 homotopy group을 낮은 degree부터 하나씩 남기는 Postnikov tower를 구성하고, 단순연결인 공간에서는 각 단계가 k-invariant로 결정되는 principal fibration임을 증명한다. 이로부터 lift와 extension의 존재를 cohomology class로 판정하는 obstruction theory를 얻는다."
excerpt: "Postnikov tower의 구성과 유일성, k-invariant와 principal fibration, lift와 extension의 obstruction class"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/postnikov_towers
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-12-22
weight: 20

published: false

---

CW complex는 공간을 cell의 차원에 따라 차례로 쌓아 올린 것으로, 그 각 단계에서 homology는 쉽게 계산되지만 homotopy group은 그렇지 않다. 이번 글에서는 반대로 homotopy group을 하나씩 추가하며 공간을 쌓아 올린다. 이 때 각 단계에 더해지는 조각은 sphere가 아니라 Eilenberg–MacLane space이고, 조각을 붙이는 방법은 attaching map이 아니라 cohomology class로 기록된다. 그 결과 어떤 공간으로의 함수를 만들거나 확장하는 문제는 cohomology class가 $0$인지를 묻는 문제가 된다.

이 글에서 $n$-connected는 [§CW 복체, ⁋정의 11](/ko/math/algebraic_topology/cw_complexes#def11){: data-lid="dghwa" }의 뜻이고, $K(G,n)$과 fundamental class $\iota_n$은 [§Eilenberg–MacLane 공간](/ko/math/algebraic_topology/eilenberg_maclane_spaces){: data-lid="c7p0t" }의 것이다. CW complex의 base point는 $0$-cell이다.

## Homotopy fiber

먼저 임의의 연속함수를 fibration으로 바꾸는 방법을 정해 둔다. Base point $y_0$을 갖는 공간 $Y$에 대하여 $PY$는 [§호모토피의 계산, ⁋예시 11](/ko/math/algebraic_topology/fibrations#ex11){: data-lid="p5sz3" }에서와 같이 $y_0$에서 시작하는 path들의 공간이고, $\gamma\mapsto\gamma(1)$은 fiber가 $\Omega Y$인 fibration $PY\rightarrow Y$이다.

::: 정의 1
Base point를 보존하는 연속함수 $f:X\rightarrow Y$에 대하여, 공간

$$F_f=\{(x,\gamma)\in X\times PY\mid\gamma(1)=f(x)\}$$

을 $f$의 *homotopy fiber*라 부른다.
:::

$F_f$는 $PY\rightarrow Y$의 $f$를 따른 pullback이므로 projection $F_f\rightarrow X$는 다시 Hurewicz fibration이고, 그 fiber는 $\Omega Y$이다. $F_f$로의 함수 $W\rightarrow F_f$는 함수 $g:W\rightarrow X$와, 상수함수에서 $f\circ g$로의 homotopy의 쌍이다. 즉 $F_f$로의 함수를 주는 것은 $f\circ g$가 null-homotopic인 $g$를 고르는 것에 더하여 그 null-homotopy까지 하나 고르는 것이다.

::: 명제 2
Base point를 보존하는 연속함수 $f:X\rightarrow Y$에 대하여

$$E_f=\{(x,\delta)\in X\times Y^I\mid\delta(1)=f(x)\},\qquad e:E_f\rightarrow Y;\quad(x,\delta)\mapsto\delta(0)$$

라 하자. 그럼 $e$는 Hurewicz fibration이고 $e^{-1}(y_0)=F_f$이며, $x$를 $x$와 $f(x)$에서의 상수 path의 쌍으로 보내는 함수 $c:X\rightarrow E_f$는 $e\circ c=f$를 만족하는 homotopy equivalence이다. 따라서 $Y$가 path-connected이면 다음의 long exact sequence

$$\cdots\rightarrow\pi_{i+1}(Y)\rightarrow\pi_i(F_f)\rightarrow\pi_i(X)\overset{f_\ast}{\rightarrow}\pi_i(Y)\rightarrow\cdots$$

가 존재한다.
:::
::: 증명
$H:W\times I\rightarrow Y$와 $H_0$의 lift $w\mapsto(x_w,\delta_w)$가 주어졌다 하자. $\delta_w(0)=H(w,0)$이므로

$$\delta_{w,s}(t)=\begin{cases}H\bigl(w,s-(1+s)t\bigr)&\text{if $t\leq s/(1+s)$}\\\delta_w\bigl((1+s)t-s\bigr)&\text{if $t\geq s/(1+s)$}\end{cases}$$

는 $H(w,s)$에서 $f(x_w)$로의 path이고 $\delta_{w,0}=\delta_w$이다. 따라서 $(w,s)\mapsto(x_w,\delta_{w,s})$는 $H$의 lift이다. $e\circ c=f$는 분명하고, projection $E_f\rightarrow X$와 $c$의 합성은 한 방향으로는 $\id_X$이고 다른 방향으로는 $(x,\delta)\mapsto(x,t\mapsto\delta(s+(1-s)t))$를 통해 $\id_{E_f}$와 homotopic하다. 마지막 주장은 $e$에 [§호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="s9363" }을 적용한 것이다.
:::

$F_f$의 homotopy type은 $f$의 homotopy class에만 의존한다. $f$에서 $f'$으로의 homotopy $H$가 주어지면, $(x,\gamma)$를 $\gamma$ 뒤에 path $t\mapsto H(x,t)$를 이어 붙인 것으로 보내는 함수 $F_f\rightarrow F_{f'}$이 정의되고, $H$를 뒤집어 얻은 함수가 그 homotopy inverse이다. 이들은 $X$로의 projection과 호환된다.

우리에게 중요한 것은 $Y$가 Eilenberg–MacLane space인 경우이다. $k:B\rightarrow K(G,n+1)$에 대하여 $F_k\rightarrow B$를 $k$가 정하는 *principal fibration*이라 부르기로 한다. 그 fiber $\Omega K(G,n+1)$은 weak homotopy equivalence를 제외하고 $K(G,n)$이다.

## Postnikov tower의 구성

::: 정의 3
Connected CW complex $X$의 *Postnikov tower*는 다음의 commutative diagram

{% diagram Math/Algebraic_Topology/Postnikov_Towers-1.svg width="9.11em" alt="Postnikov tower" %}

으로, 각각의 $n\geq 1$에 대하여 $X_n$이 path-connected space이고 다음을 만족하는 것이다.

1. $i\leq n$이면 $(q_n)_\ast:\pi_i(X)\rightarrow\pi_i(X_n)$은 isomorphism이다.
2. $i>n$이면 $\pi_i(X_n)=0$이다.
:::

가령 $X_1$은 $K(\pi_1(X),1)$과 weakly homotopy equivalent하고, $X$가 $(n-1)$-connected라면 $X_n$은 $K(\pi_n(X),n)$과 그러하다.

::: 명제 4
Connected CW complex $X$에 대하여 다음이 성립한다.

1. $X$의 Postnikov tower로서, 각각의 $q_n$이 $X$를 subcomplex로 갖는 CW complex $X_n$으로의 inclusion이고 $X_n\setminus X$의 모든 cell의 차원이 $n+2$ 이상인 것이 존재한다.
2. $X_n$이 위와 같다 하고, $Y$가 모든 $i>n$에 대하여 $\pi_i(Y)=0$인 path-connected space라 하자. 그럼 임의의 연속함수 $X\rightarrow Y$는 $X_n$으로 확장되고, 두 extension은 $X$에 대하여 relative하게 homotopic하다.
:::
::: 증명
1. [§Eilenberg–MacLane 공간, ⁋명제 3](/ko/math/algebraic_topology/eilenberg_maclane_spaces#prop3){: data-lid="93lqe" }의 증명의 후반부와 같이, $X$에서 시작하여 $m=n+1,n+2,\ldots$에 대하여 차례로 $\pi_m$의 generator들을 따라 $(m+1)$-cell을 붙이면 $\pi_i$를 $i>n$에서 모두 없앨 수 있다. 이렇게 얻은 공간을 $X_n$이라 하면 $(X_n,X)$는 [§CW 복체, ⁋보조정리 17](/ko/math/algebraic_topology/cw_complexes#lem17){: data-lid="i8dt7" }에 의하여 $(n+1)$-connected이므로 $i\leq n$일 때 $\pi_i(X)\cong\pi_i(X_n)$이다. $n\geq 2$일 때 $i>n-1$이면 $\pi_i(X_{n-1})=0$이므로, 둘째 결과를 inclusion $X\rightarrow X_{n-1}$에 적용하여 이를 확장하는 $p_n:X_n\rightarrow X_{n-1}$을 얻는다.
2. $X_n\setminus X$의 $k$-cell에 대하여 $k-1\geq n+1$이므로 $\pi_{k-1}(Y)=0$이고, extension은 [§Eilenberg–MacLane 공간, ⁋보조정리 2](/ko/math/algebraic_topology/eilenberg_maclane_spaces#lem2){: data-lid="5mj5i" }에 의하여 존재한다. 두 extension이 주어지면 $(X_n\times\partial I)\cup(X\times I)$에서 정의된 함수를 얻고, $X_n\times I$의 나머지 cell의 차원은 $n+3$ 이상이므로 같은 보조정리로 이를 $X_n\times I$로 확장하면 된다.
:::

앞으로 CW complex의 Postnikov tower는 항상 첫째 결과의 성질을 갖는 것으로 잡는다. 둘째 결과는 이러한 tower의 유일성을 준다. $X_n'$이 다른 Postnikov tower의 $n$번째 공간이라면 $q_n':X\rightarrow X_n'$의 extension $X_n\rightarrow X_n'$은 $i\leq n$에서 $\pi_i$의 isomorphism을 유도하고 $i>n$에서는 양쪽이 모두 $0$이므로 weak homotopy equivalence이다. 이들은 $X$에 대하여 relative한 homotopy를 제외하고 유일하므로 $p_n$들과도 homotopy를 제외하고 호환된다. 같은 이유로 연속함수 $f:X\rightarrow Y$는 $X_n\rightarrow Y_n$을 homotopy를 제외하고 유일하게 정한다.

$(X_n,X)$가 $(n+1)$-connected이므로 [§CW 복체, ⁋정리 13](/ko/math/algebraic_topology/cw_complexes#thm13){: data-lid="9k5yp" }에 의하여, CW complex $W$에 대한 함수

$$[W,X]\rightarrow[W,X_n]\tag{1}$$

은 $\dim W\leq n$이면 전단사이고 $\dim W=n+1$이면 전사이다. 즉 차원이 $n$ 이하인 공간에서 관찰하는 한 $X$와 $X_n$은 구별되지 않는다.

$p_n$의 homotopy fiber를 $F$라 하면, [명제 2](#prop2){: data-lid="ghi9x" }의 exact sequence에서 $\pi_i(X_n)\rightarrow\pi_i(X_{n-1})$은 $i\neq n$일 때 isomorphism이고 $\pi_n(X_{n-1})=\pi_{n+1}(X_{n-1})=0$이므로 $\pi_n(F)\cong\pi_n(X)$이고 나머지는 $0$이다. 즉 $X_n$은 weak homotopy equivalence를 제외하고 base space가 $X_{n-1}$, fiber가 $K(\pi_n(X),n)$인 fibration의 total space이다.

## k-invariant

Homotopy group만으로 $X$를 결정할 수 없는 것은 이 fibration들이 곱이 아니기 때문이다. $X$가 단순연결일 때 이들은 principal fibration이고, 따라서 각 단계는 하나의 cohomology class로 결정된다.

::: 정리 5
단순연결인 CW complex $X$와 $n\geq 2$에 대하여 $G=\pi_n(X)$, $K=K(G,n+1)$이라 하자. 그럼 연속함수 $k:X_{n-1}\rightarrow K$와 weak homotopy equivalence $\rho_n:X_n\rightarrow F_k$가 존재하여 다음의 diagram

{% diagram Math/Algebraic_Topology/Postnikov_Towers-2.svg width="15.88em" alt="k-invariant와 principal fibration" %}

이 commute한다.
:::
::: 증명
[§CW 복체, ⁋정리 18](/ko/math/algebraic_topology/cw_complexes#thm18){: data-lid="hhmat" }을 이용하여 $p_n$을 $X$에 대하여 relative하게 변형하면 $p_n$이 cellular라 해도 된다. $M$을 $p_n$의 reduced mapping cylinder라 하면 $M$은 $X_n=X_n\times\{0\}$과 $X_{n-1}$을 subcomplex로 갖는 CW complex이고, $X_{n-1}\hookrightarrow M$은 homotopy equivalence이다. $(M,X_n)$의 long exact sequence에서

$$\pi_{n+1}(M,X_n)\overset{\partial}{\cong}\pi_n(X_n)\cong G,\qquad\pi_i(M,X_n)=0\quad(i\neq n+1)$$

이다. $(M,X_n)$이 $n$-connected이고 $X_n$이 단순연결이므로, [§Homotopy excision과 suspension, ⁋따름정리 7](/ko/math/algebraic_topology/homotopy_excision#cor7){: data-lid="h9d5d" }에 의하여 $\pi_i(M,X_n)\rightarrow\pi_i(M/X_n)$은 $1\leq i\leq n+1$에서 isomorphism이다. 따라서 $M/X_n$은 $n$-connected이고 $\pi_{n+1}(M/X_n)\cong G$이다. 여기에 차원이 $n+3$ 이상인 cell들을 붙여 $\pi_i$를 $i\geq n+2$에서 모두 없애면 $K(G,n+1)$을 얻으므로 이를 $K$라 하자. 다음의 합성

$$\kappa:M\rightarrow M/X_n\hookrightarrow K$$

은 $X_n$을 base point $\ast$로 보내고, 모든 $i\geq 1$에 대하여 isomorphism $\kappa_\ast:\pi_i(M,X_n)\rightarrow\pi_i(K)$를 유도한다. $\pi_{n+1}(K)$와 $G$는 $\kappa_\ast$의 역과 $\partial$의 합성을 통해 동일시한다. $k=\kappa\vert_{X_{n-1}}$로 두자. $x\in X_n$에 대하여 $t\mapsto\kappa(x,t)$는 $\ast$에서 $k(p_n(x))$로의 path이므로

$$\rho_n(x)=\bigl(p_n(x),t\mapsto\kappa(x,t)\bigr)$$

는 $F_k$로의 함수를 정의하고, 주어진 diagram은 commute한다.

$\rho_n$이 weak homotopy equivalence임을 보이기 위해, $\rho_n$과 inclusion $F_k\hookrightarrow F_\kappa$의 합성을 $\rho_n'$이라 하자. $\rho_n'$은 $x\mapsto(x,\ast)$와 homotopic하다. 여기서 $\ast$는 상수 path이고, homotopy는

$$(x,s)\mapsto\bigl((x,s),t\mapsto\kappa(x,st)\bigr)$$

이다. 이는 [명제 2](#prop2){: data-lid="hbsnw" }의 homotopy equivalence $c:M\rightarrow E_\kappa$를 $X_n$으로 제한한 것이므로, $c$는 pair의 morphism $(M,X_n)\rightarrow(E_\kappa,F_\kappa)$를 정의한다. [§호모토피의 계산, ⁋보조정리 9](/ko/math/algebraic_topology/fibrations#lem9){: data-lid="stfm6" }에 의하여 $e_\ast:\pi_i(E_\kappa,F_\kappa)\rightarrow\pi_i(K)$는 isomorphism이고 $e\circ c=\kappa$이므로, $c_\ast:\pi_i(M,X_n)\rightarrow\pi_i(E_\kappa,F_\kappa)$도 모든 $i\geq 1$에 대하여 isomorphism이다. 이제 두 pair의 long exact sequence를 비교하면 [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="70ydh" }에 의하여 $i\geq 2$일 때 $(\rho_n')_\ast:\pi_i(X_n)\rightarrow\pi_i(F_\kappa)$는 isomorphism이다. $K$가 $2$-connected이고 $M$이 단순연결이므로 $F_\kappa$는 단순연결이고, 따라서 $\rho_n'$은 weak homotopy equivalence이다. 마지막으로 $F_k\rightarrow X_{n-1}$과 $F_\kappa\rightarrow M$은 fiber가 모두 $\Omega K$인 fibration이고 $X_{n-1}\hookrightarrow M$이 homotopy equivalence이므로, 같은 논증으로 $F_k\hookrightarrow F_\kappa$도 weak homotopy equivalence이다. 그러므로 $\rho_n$도 그러하다.
:::

위의 증명에서 얻은 $k$에 대응되는 cohomology class를

$$k^{n+1}=k^\ast\iota_{n+1}\in H^{n+1}(X_{n-1};\pi_n(X))$$

로 적고 $X$의 *$k$-invariant*라 부른다. 이는 $K$를 만드는 과정의 선택에 의존하지 않는다. $H_n(M,X_n)=0$이고 $H_{n+1}(M,X_n)\cong\pi_{n+1}(M/X_n)$이므로 [§코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="6owsr" }에 의하여

$$H^{n+1}(M,X_n;G)\cong\Hom\bigl(\pi_{n+1}(M,X_n),G\bigr)$$

이고, $\kappa^\ast\iota_{n+1}$은 $\partial:\pi_{n+1}(M,X_n)\cong G$에 대응되는 원소 $u$의 $H^{n+1}(M;G)\cong H^{n+1}(X_{n-1};G)$에서의 image이기 때문이다. Exact sequence

$$H^{n+1}(M,X_n;G)\rightarrow H^{n+1}(X_{n-1};G)\overset{p_n^\ast}{\rightarrow}H^{n+1}(X_n;G)\tag{2}$$

에 의하여 특히 $p_n^\ast k^{n+1}=0$이다.

$X_1$은 weakly contractible이므로, 단순연결인 CW complex $X$에 대하여 각각의 $X_n$은 $\pi_2(X),\ldots,\pi_n(X)$와 $k$-invariant $k^4,\ldots,k^{n+1}$로 weak homotopy equivalence를 제외하고 단계적으로 복원된다. $X$ 자신도 이 tower로부터 복원된다. [명제 2](#prop2){: data-lid="aeywh" }를 반복하여 $X_n$들을 이와 homotopy equivalent한 공간으로 바꾸어 모든 $p_n$이 fibration이 되도록 하면, $i$를 고정할 때 $\pi_i(X_n)$은 $n\geq i$에서 변하지 않으므로 inverse limit의 $\pi_i$는 $\pi_i(X)$이고, 따라서 $X\rightarrow\varprojlim_nX_n$은 weak homotopy equivalence이다. $k$-invariant가 모두 $0$인 것은 이 과정이 단순한 곱이라는 뜻이다.

::: 명제 6
[정리 5](#thm5){: data-lid="2sb4l" }의 상황에서 다음이 모두 동치이다.

1. $k^{n+1}=0$이다.
2. $p_n\circ s\simeq\id$를 만족하는 $s:X_{n-1}\rightarrow X_n$이 존재한다.
3. $X_{n-1}$로의 projection과 homotopy를 제외하고 호환되는 weak homotopy equivalence $X_n\rightarrow X_{n-1}\times\Omega K$가 존재한다.
:::
::: 증명
$k^{n+1}=0$이면 [§Eilenberg–MacLane 공간, ⁋정리 8](/ko/math/algebraic_topology/eilenberg_maclane_spaces#thm8){: data-lid="f7ptr" }에 의하여 $k$는 상수함수와 homotopic하고, 상수함수의 homotopy fiber는 $X_{n-1}\times\Omega K$이다. 따라서 $\rho_n$과 $F_k\simeq X_{n-1}\times\Omega K$의 합성이 셋째 조건의 함수이다. 셋째 조건을 가정하면, [§CW 복체, ⁋정리 13](/ko/math/algebraic_topology/cw_complexes#thm13){: data-lid="ry8b3" }에 의하여 $x\mapsto(x,\ast)$로 주어지는 $X_{n-1}\rightarrow X_{n-1}\times\Omega K$는 homotopy를 제외하고 $X_n$을 지나고, 이것이 둘째 조건의 $s$이다. 둘째 조건을 가정하면 $k^{n+1}=s^\ast p_n^\ast k^{n+1}=0$이다.
:::

::: 예시 7
$S^2$의 첫째 $k$-invariant를 계산하자. $\pi_2(S^2)\cong\mathbb{Z}$이므로 $X_2=K(\mathbb{Z},2)=\CP^\infty$이고, $\pi_3(S^2)\cong\mathbb{Z}$이므로 $k^4\in H^4(\CP^\infty;\mathbb{Z})$이다. $H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[\iota_2]$이므로 ([§벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="eddim" }) 이 group은 $\iota_2^2$이 생성하는 $\mathbb{Z}$이다. 한편 $X_3$은 $S^2$에 차원이 $5$ 이상인 cell들을 붙인 공간이므로 $H^4(X_3;\mathbb{Z})\rightarrow H^4(S^2;\mathbb{Z})=0$은 단사이고 $H^4(X_3;\mathbb{Z})=0$이다. 그럼 exact sequence (2)에서

$$\mathbb{Z}\cdot u=H^4(M,X_3;\mathbb{Z})\rightarrow H^4(\CP^\infty;\mathbb{Z})=\mathbb{Z}\cdot\iota_2^2$$

은 전사이고 $u$의 image가 $k^4$이므로 $k^4=\pm\iota_2^2$이다.

$S^3\times\CP^\infty$는 [§호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="dpx0g" }에 의하여 $S^2$와 모든 homotopy group이 isomorphic하다. 그 Postnikov tower는 $S^3$의 것과 $\CP^\infty$의 것의 곱이므로 $k^4=0$이고, 따라서 두 공간은 homotopy group이 아니라 $k$-invariant로 구별된다.
:::

$X$가 단순연결이 아닐 때에는 [정리 5](#thm5){: data-lid="aufoe" }가 성립하지 않을 수 있다. 방해가 되는 것은 loop를 따라 base point를 옮기는 $\pi_1(X)$의 $\pi_n(X)$에의 action이다.

::: 예시 8
$X=\RP^2$이라 하자. $X_1=K(\mathbb{Z}/2,1)$이고 $\pi_2(X)\cong\pi_2(S^2)\cong\mathbb{Z}$이다. 이 때 어떤 $k:X_1\rightarrow K=K(\mathbb{Z},3)$에 대해서도 $X_1$ 위의 weak homotopy equivalence $X_2\rightarrow F_k$는 존재하지 않는다.

우선 일반적으로 $k:B\rightarrow K$가 주어졌을 때, $\omega\in\Omega K$와 $(b,\gamma)\in F_k$에 대하여 $\omega$ 뒤에 $\gamma$를 이어 붙이는 것은 연속함수 $m:\Omega K\times F_k\rightarrow F_k$를 정의한다. $m$을 $\Omega K$로 제한한 것은 inclusion $j:\Omega K\rightarrow F_k$와, $F_k$로 제한한 것은 $\id$와 homotopic하다. 따라서 $\alpha:S^n\rightarrow\Omega K$와 loop $\lambda:S^1\rightarrow F_k$에 대하여, $j\circ\alpha$와 $\lambda$가 정의하는 함수 $S^n\vee S^1\rightarrow F_k$는 $(s,t)\mapsto m(\alpha(s),\lambda(t))$를 통해 $S^n\times S^1$로 확장된다. 이는 $j\circ\alpha$를 $\lambda$를 따라 옮겨도 같은 원소라는 뜻이므로, $\pi_1(F_k)$는 $\pi_n(\Omega K)$의 image에 자명하게 작용한다.

$X_2$가 $F_k$와 위와 같이 equivalent하다면 $\pi_2(X_1)=\pi_3(X_1)=0$이므로 $\pi_2(\Omega K)\rightarrow\pi_2(F_k)$는 isomorphism이고, $\pi_1(X_2)$는 $\pi_2(X_2)$에 자명하게 작용한다. 그러나 $\pi_1(\RP^2)$의 generator는 universal cover $S^2$의 antipodal map을 통해 $\pi_2(\RP^2)\cong\pi_2(S^2)$에 작용하고, 이 map의 degree는 [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋따름정리 5](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#cor5){: data-lid="e9y3u" }에 의하여 $-1$이므로 이는 모순이다.
:::

위의 논증은 임의의 $n\geq 2$에 적용되므로, 모든 $n\geq 2$에 대하여 $X_n\rightarrow X_{n-1}$이 principal fibration이려면 $\pi_1(X)$가 이러한 모든 $\pi_n(X)$에 자명하게 작용해야 한다. 거꾸로 이 조건이 성립하면 [정리 5](#thm5){: data-lid="zbcqy" }의 결론도 성립한다는 것이 알려져 있으나, 이 글에서는 단순연결인 경우만을 사용한다.

## Lift의 obstruction class

이제 $k:B\rightarrow K=K(G,n+1)$, $n\geq 1$이 정하는 principal fibration $F_k\rightarrow B$를 고정하자. CW pair $(X,A)$와 연속함수 $g:X\rightarrow B$, 그리고 $A$ 위에서 $g$의 lift $h:A\rightarrow F_k$가 주어졌을 때, $h$를 $X$ 전체로 확장하는 $g$의 lift를 찾는 문제

{% diagram Math/Algebraic_Topology/Postnikov_Towers-3.svg width="13.13em" alt="relative lifting problem" %}

를 생각한다.

$h(a)=(g(a),\gamma_a)$로 적으면 $\gamma_a$는 $\ast$에서 $k(g(a))$로의 path이다. 즉 $h$는 $k\circ g$의 $A$ 위에서의 null-homotopy이고, 우리는 이를 $X$ 위의 null-homotopy로 확장하려 한다. $CA$를 $A\times I$에서 $A\times\{1\}$을 한 점으로 줄인 cone, $X\cup CA$를 $A\times\{0\}$을 따라 $CA$를 $X$에 붙인 공간이라 하고, 그 base point를 cone의 꼭짓점으로 잡자. $A=\emptyset$이면 $X\cup CA$는 $X$에 점을 하나 추가한 공간으로 본다. 그럼 연속함수

$$\widehat{g}:X\cup CA\rightarrow K;\qquad x\mapsto k(g(x)),\quad(a,t)\mapsto\gamma_a(1-t)$$

이 정의된다. $CA$는 contractible이고 $(X\cup CA)/CA\cong X/A$이므로 $\widetilde{H}^{n+1}(X\cup CA;G)\cong H^{n+1}(X,A;G)$이다.

::: 정의 9
위의 상황에서

$$\mathfrak{o}(g,h)=\widehat{g}^\ast\iota_{n+1}\in H^{n+1}(X,A;G)$$

를 $h$를 확장하는 $g$의 lift에 대한 *obstruction class*라 부른다.
:::

정의에 의하여 pair의 morphism $\psi:(X',A')\rightarrow(X,A)$에 대하여 $\mathfrak{o}(g\circ\psi,h\circ\psi\vert_{A'})=\psi^\ast\mathfrak{o}(g,h)$이고, $\mathfrak{o}(g,h)$의 $H^{n+1}(X;G)$에서의 image는 $g^\ast k^\ast\iota_{n+1}$이다. 또 $A$를 고정하는 homotopy로 $g$를 바꾸어도 $\mathfrak{o}(g,h)$는 변하지 않는다.

::: 정리 10
$h$를 확장하는 $g$의 lift $X\rightarrow F_k$가 존재하는 것은 $\mathfrak{o}(g,h)=0$인 것과 동치이다. 특히 $A=\emptyset$일 때 $g$의 lift가 존재하는 것은 $g^\ast k^\ast\iota_{n+1}=0$인 것과 동치이다.
:::
::: 증명
$h$를 확장하는 lift는 $A$ 위에서 주어진 null-homotopy를 확장하는 $k\circ g$의 null-homotopy이고, 이는 $\widehat{g}$를 $CX\supseteq X\cup CA$로 확장하는 것과 같다. 이러한 extension이 존재하면 $CX$가 contractible이므로 $\widehat{g}$는 null-homotopic이고 $\mathfrak{o}(g,h)=0$이다. 거꾸로 $\mathfrak{o}(g,h)=0$이면 [§Eilenberg–MacLane 공간, ⁋정리 8](/ko/math/algebraic_topology/eilenberg_maclane_spaces#thm8){: data-lid="b1be3" }에 의하여 $\widehat{g}$는 base point를 고정한 채 상수함수와 homotopic하다. 상수함수는 $CX$로 확장되므로 CW pair $(CX,X\cup CA)$의 homotopy extension property에 의하여 $\widehat{g}$도 $CX$로 확장된다.
:::

이를 Postnikov tower에 적용할 때에는 $F_k$ 대신 $X_n$으로의 함수를 얻고 싶다. 두 공간은 weakly homotopy equivalent할 뿐이므로 lift 조건도 homotopy를 제외하고 성립한다. 앞으로 단순연결인 CW complex $Y$의 Postnikov tower를 $Y_n$으로, [정리 5](#thm5){: data-lid="upp8o" }의 함수들을 같은 기호 $p_n,k,\rho_n$으로 적는다.

::: 따름정리 11
$Y$가 단순연결인 CW complex이고 $n\geq 2$라 하자. CW pair $(X,A)$와 $p_n\circ h=g\vert_A$를 만족하는 $g:X\rightarrow Y_{n-1}$, $h:A\rightarrow Y_n$에 대하여, $h$의 extension $g':X\rightarrow Y_n$으로서 $p_n\circ g'$이 $A$에 대하여 relative하게 $g$와 homotopic한 것이 존재하는 것은

$$\mathfrak{o}(g,\rho_n\circ h)\in H^{n+1}(X,A;\pi_n(Y))$$

이 $0$인 것과 동치이다.
:::
::: 증명
그러한 $g'$이 존재하면 $\rho_n\circ g'$은 $\rho_n\circ h$를 확장하는 $p_n\circ g'$의 lift이므로 $\mathfrak{o}(g,\rho_n\circ h)=\mathfrak{o}(p_n\circ g',\rho_n\circ h)=0$이다. 거꾸로 이 class가 $0$이면 $\rho_n\circ h$를 확장하는 $g$의 lift $l:X\rightarrow F_k$가 존재한다. $\rho_n$의 mapping cylinder $M_{\rho_n}$에서 $l\vert_A=\rho_n\circ h$는 cylinder의 선분을 따라 $h:A\rightarrow Y_n$과 homotopic하고, 이 homotopy를 $X$로 확장하면 $h$를 확장하는 $X\rightarrow M_{\rho_n}$을 얻는다. $\rho_n$이 weak homotopy equivalence이므로 [§CW 복체, ⁋보조정리 12](/ko/math/algebraic_topology/cw_complexes#lem12){: data-lid="8g8k2" }에 의하여 이는 $A$에 대하여 relative하게 $g':X\rightarrow Y_n$과 homotopic하다. 이 homotopy들에 retraction $M_{\rho_n}\rightarrow F_k$를 합성하면 $A$ 위에서는 움직이지 않으므로 $A$에 대하여 relative하게 $l\simeq\rho_n\circ g'$이고, $Y_{n-1}$로 내리면 $g\simeq p_n\circ g'$이다.
:::

## 확장의 obstruction

[따름정리 11](#cor11){: data-lid="hykq0" }을 $n=2,3,\ldots$에 대하여 차례로 적용하면 $Y$로의 함수를 확장하는 문제를 다룰 수 있다.

::: 정리 12
단순연결인 CW complex $Y$와 CW pair $(X,A)$에 대하여 다음이 성립한다.

1. 모든 $n\geq 2$에 대하여 $H^{n+1}(X,A;\pi_n(Y))=0$이면, 임의의 연속함수 $A\rightarrow Y$는 $X$로 확장된다.
2. 모든 $n\geq 2$에 대하여 $H^n(X,A;\pi_n(Y))=0$이면, $A$ 위에서 같은 두 연속함수 $X\rightarrow Y$는 $A$에 대하여 relative하게 homotopic하다.
:::
::: 증명
1. $f:A\rightarrow Y$가 주어졌다 하자. $Y_1$의 homotopy group은 모두 $0$이므로 [§Eilenberg–MacLane 공간, ⁋보조정리 2](/ko/math/algebraic_topology/eilenberg_maclane_spaces#lem2){: data-lid="wutw8" }에 의하여 $q_1\circ f$는 $g_1:X\rightarrow Y_1$로 확장된다. 이제 [따름정리 11](#cor11){: data-lid="lwnoh" }을 반복하여, $g_n\vert_A=q_n\circ f$이고 $p_n\circ g_n$이 $A$에 대하여 relative하게 $g_{n-1}$과 homotopic한 $g_n:X\rightarrow Y_n$들을 얻는다.

    $q_n:Y\hookrightarrow Y_n$에 대하여 $(Y_n,Y)$는 $(n+1)$-connected이므로, [§CW 복체, ⁋보조정리 12](/ko/math/algebraic_topology/cw_complexes#lem12){: data-lid="qfqgp" }에 의하여 $g_n\vert_{A\cup X^{n+1}}$은 $A$에 대하여 relative하게 $f$를 확장하는 $f_n:A\cup X^{n+1}\rightarrow Y$와 $Y_n$ 안에서 homotopic하다. 그럼 $A\cup X^n$ 위에서 $Y_n$으로의 함수로서

    $$q_n\circ f_{n+1}=p_{n+1}\circ q_{n+1}\circ f_{n+1}\simeq p_{n+1}\circ g_{n+1}\simeq g_n\simeq q_n\circ f_n$$

    이고 이 homotopy들은 모두 $A$를 고정한다. 이를 $(A\cup X^n)\times I\rightarrow Y_n$으로 보면, 양 끝과 $A\times I$를 제외한 cell의 차원은 $n+1$ 이하이므로 다시 [§CW 복체, ⁋보조정리 12](/ko/math/algebraic_topology/cw_complexes#lem12){: data-lid="3on17" }에 의하여 $Y$ 안에서의 homotopy로 바꿀 수 있다. 즉 $A\cup X^n$ 위에서 $f_{n+1}$과 $f_n$은 $A$에 대하여 relative하게 homotopic하다. 이제 $f_1'=f_1\vert_{A\cup X^1}$에서 시작하여, $f_n$의 $A\cup X^n$으로의 restriction과 $A$에 대하여 relative하게 homotopic한 $f_n':A\cup X^n\rightarrow Y$가 주어지면 homotopy extension property를 이용하여 $f_{n+1}\vert_{A\cup X^{n+1}}$을 $f_n'$의 extension인 $f'_{n+1}$로 바꾼다. $\bigcup_nf_n'$이 원하는 extension이다.
2. $X'=X\times I$와 $A'=(X\times\partial I)\cup(A\times I)$에 대하여 $X'/A'\cong\Sigma(X/A)$이므로

    $$H^{n+1}(X',A';\pi_n(Y))\cong H^n(X,A;\pi_n(Y))=0$$

    이다. 여기서 $X/\emptyset$은 $X$에 base point를 추가한 공간이다. 따라서 두 함수와 $A\times I$ 위의 움직이지 않는 homotopy가 정의하는 $A'\rightarrow Y$에 첫째 결과를 적용하면 된다.
:::

$X\setminus A$가 $(n+1)$-cell을 갖는 모든 $n$에 대하여 $\pi_n(Y)=0$이라는 [§Eilenberg–MacLane 공간, ⁋보조정리 2](/ko/math/algebraic_topology/eilenberg_maclane_spaces#lem2){: data-lid="3dlze" }의 조건과 비교하면, [정리 12](#thm12){: data-lid="krhdj" }는 cell의 유무 대신 cohomology만을 요구한다. 일반적으로는 각 단계의 obstruction class가 앞 단계에서 고른 lift에 의존하므로, 한 선택에서 $\mathfrak{o}\neq 0$이라 하여 extension이 존재하지 않는 것은 아니다.

Obstruction class는 cell 위에서 직접 읽을 수도 있다. $n\geq 2$이고 $f:X^n\rightarrow Y$가 주어졌을 때, $X$의 $(n+1)$-cell $e_\alpha$의 attaching map $\varphi_\alpha$에 대하여 $f\circ\varphi_\alpha$는 $\pi_n(Y)$의 원소를 정한다. $Y$가 단순연결이므로 base point는 문제가 되지 않는다. $f$가 $e_\alpha$로 확장되는 것은 이 원소가 $0$인 것과 동치이며, 이 값들은 cochain

$$c(f)\in C^{n+1}_{\mathrm{cell}}(X;\pi_n(Y));\qquad c(f)(e_\alpha)=[f\circ\varphi_\alpha]$$

를 정의한다. $c(f)$를 *obstruction cochain*이라 부른다.

::: 명제 13
단순연결인 CW complex $Y$와 CW complex $X$, 그리고 $n\geq 2$와 $f:X^n\rightarrow Y$에 대하여 다음이 성립한다.

1. $q_{n-1}\circ f$는 $g:X\rightarrow Y_{n-1}$로 확장된다. $c(f)$는 cocycle이고, 그 cohomology class는 $n$에만 의존하는 부호를 제외하고 $g^\ast k^{n+1}\in H^{n+1}(X;\pi_n(Y))$이다.
2. $[c(f)]=0$인 것은 $f\vert_{X^{n-1}}$이 $X^{n+1}$로 확장되는 것과 동치이다.
:::
::: 증명
1. $i\geq n$이면 $\pi_i(Y_{n-1})=0$이므로 [§Eilenberg–MacLane 공간, ⁋보조정리 2](/ko/math/algebraic_topology/eilenberg_maclane_spaces#lem2){: data-lid="n2t9l" }에 의하여 $g$가 존재한다. $h=q_n\circ f:X^n\rightarrow Y_n$은 $g\vert_{X^n}$의 lift이므로 $\mathfrak{o}=\mathfrak{o}(g,\rho_n\circ h)\in H^{n+1}(X,X^n;\pi_n(Y))$를 얻고, 그 $H^{n+1}(X;\pi_n(Y))$에서의 image는 $g^\ast k^{n+1}$이다. $\mathfrak{o}$의 $H^{n+1}(X^{n+1},X^n;\pi_n(Y))=C^{n+1}_{\mathrm{cell}}(X;\pi_n(Y))$에서의 image를 $c$라 하자. 다음의 합성

    $$H^{n+1}(X,X^n)\rightarrow H^{n+1}(X^{n+1},X^n)\overset{\delta}{\rightarrow}H^{n+2}(X^{n+2},X^{n+1})$$

    은 $(X^{n+2},X^{n+1})$의 long exact sequence에서 이웃한 두 homomorphism $H^{n+1}(X^{n+2})\rightarrow H^{n+1}(X^{n+1})\rightarrow H^{n+2}(X^{n+2},X^{n+1})$의 합성을 지나므로 $0$이다. 따라서 $c$는 $g^\ast k^{n+1}$을 나타내는 cocycle이고, $c=\pm c(f)$임을 보이면 충분하다.

    Obstruction class의 자연스러움에 의하여 characteristic map $(D^{n+1},\partial D^{n+1})\rightarrow(X,X^n)$으로 당겨서 확인하면 되므로, $(X,X^n)$ 대신 $(D^{n+1},\partial D^{n+1})$과 $h:\partial D^{n+1}\rightarrow Y_n$, $g:D^{n+1}\rightarrow Y_{n-1}$을 생각하자. $M$을 $p_n$의 mapping cylinder라 하면, $g$와 $(a,t)\mapsto(h(a),t)$를 이어 붙여 $\pi_{n+1}(M,Y_n)$의 원소 $\theta$를 얻고, $\partial\theta$는 부호를 제외하고 $[h]$이다. 한편 $\rho_n$의 정의에 의하여 $\rho_n(h(a))$의 둘째 좌표는 $t\mapsto\kappa(h(a),t)$이므로 $\widehat{g}$는 $\kappa_\ast\theta\in\pi_{n+1}(K)$를 나타낸다. $\pi_{n+1}(K)\cong\pi_n(Y)$는 $\kappa_\ast$와 $\partial$을 통해 정해졌으므로 이 원소는 $\pm[h]$이고, 부호는 sphere와 disk의 방향의 선택에서 오는 것이므로 $n$에만 의존한다.
2. $[c(f)]=0$이면 $g^\ast k^{n+1}=0$이므로 [따름정리 11](#cor11){: data-lid="x53zf" }을 $A=\emptyset$에 적용하여 $p_n\circ g'\simeq g$인 $g':X\rightarrow Y_n$을 얻는다. $(Y_n,Y)$가 $(n+1)$-connected이므로 $g'\vert_{X^{n+1}}$은 적당한 $f':X^{n+1}\rightarrow Y$에 대한 $q_n\circ f'$과 homotopic하다. 그럼 $X^{n-1}$ 위에서 $q_{n-1}\circ f'\simeq g=q_{n-1}\circ f$이고, (1)에 의하여 $[X^{n-1},Y]\rightarrow[X^{n-1},Y_{n-1}]$이 전단사이므로 $f'\vert_{X^{n-1}}\simeq f\vert_{X^{n-1}}$이다. Homotopy extension property로 $f'$을 바꾸면 $f\vert_{X^{n-1}}$의 extension을 얻는다.

    거꾸로 $f\vert_{X^{n-1}}$의 extension $f'':X^{n+1}\rightarrow Y$가 존재한다 하고, $q_{n-1}\circ f''$의 $X$로의 extension을 $g''$이라 하자. $g$와 $g''$은 $X^{n-1}$에서 같고, $(X\times\partial I)\cup(X^{n-1}\times I)$에 속하지 않는 $X\times I$의 cell의 차원은 $n+1$ 이상이므로 [§Eilenberg–MacLane 공간, ⁋보조정리 2](/ko/math/algebraic_topology/eilenberg_maclane_spaces#lem2){: data-lid="xxkcx" }에 의하여 $g\simeq g''$이다. $g''\vert_{X^{n+1}}=p_n\circ q_n\circ f''$이고 $p_n^\ast k^{n+1}=0$이므로 $g^\ast k^{n+1}=g''^\ast k^{n+1}$은 $X^{n+1}$ 위에서 $0$이다. $H^{n+1}(X)\rightarrow H^{n+1}(X^{n+1})$은 단사이므로 $g^\ast k^{n+1}=0$이다.
:::

둘째 결과에서 $f$를 $X^n$이 아니라 $X^{n-1}$에서만 고정하는 것은, $f$를 $n$-cell 위에서 바꾸면 $c(f)$가 coboundary만큼 변하기 때문이다. $X^{n-1}$에서 $f$와 같은 $f_1:X^n\rightarrow Y$가 주어지면, $f$와 $f_1$, 그리고 $X^{n-1}$ 위의 움직이지 않는 homotopy는 $X\times I$의 $n$-skeleton $(X^n\times\partial I)\cup(X^{n-1}\times I)$에서 정의된 함수 $F$를 준다. $n$-cell $e$에 대하여 $\eta(e)=c(F)(e\times I)$라 하자. 다음 그림은 $(n+1)$-cell $e$에 대하여 $e\times I$의 boundary의 각 부분에서 $c(F)$의 값을 부호를 제외하고 적은 것이다.

{% diagram Math/Algebraic_Topology/Postnikov_Towers-4.svg width="16.88em" alt="e×I의 boundary의 각 부분에서 c(F)의 값" %}

부호는 $e\times I$에 곱의 orientation을 주었을 때의 boundary

$$d_{n+2}(e\times I)=d_{n+1}e\times I+(-1)^{n+1}\bigl(e\times\{1\}-e\times\{0\}\bigr)$$

에서 정해진다. $F$는 $X^n\times\{0\}$에서 $f$, $X^n\times\{1\}$에서 $f_1$이고, 첫째 결과를 $X\times I$에 적용하면 $c(F)$는 cocycle이므로, $X$의 $(n+1)$-cell $e$에 대하여

$$0=c(F)\bigl(d_{n+2}(e\times I)\bigr)=\eta(d_{n+1}e)+(-1)^{n+1}\bigl(c(f_1)(e)-c(f)(e)\bigr)$$

이고, 따라서 $c(f_1)-c(f)=(-1)^n\delta\eta$이다. 각각의 $n$-cell 위에서 $f_1$을 $f$와 $\pi_n(Y)$의 임의의 원소만큼 다르게 잡을 수 있으므로 모든 cochain $\eta$가 이렇게 얻어진다. 즉 $[c(f)]=0$이면 $f$를 $n$-cell 위에서만 바꾸어 $c(f)$를 없앨 수 있다. $X^n$ 위의 $f$ 자체가 확장되는 것은 $c(f)=0$인 것과 동치이고, 이는 더 강한 조건이다.

마지막으로 [예시 7](#ex7){: data-lid="3cl4i" }의 $k$-invariant를 이용하여 $S^2$로의 함수가 존재할 조건을 계산하자.

::: 예시 14
$\sigma\in H^2(S^2;\mathbb{Z})$를 generator라 하자. $\dim X\leq 4$인 CW complex $X$와 $u\in H^2(X;\mathbb{Z})$에 대하여, $f^\ast\sigma=u$인 $f:X\rightarrow S^2$가 존재하는 것은 $u\smile u=0$인 것과 동치이다. $\sigma\smile\sigma=0$이므로 이 조건은 필요하다. 거꾸로 $u\smile u=0$이라 하고, $Y=S^2$의 Postnikov tower에서 $u$에 대응되는 $g:X\rightarrow Y_2=K(\mathbb{Z},2)$를 잡자. $g^\ast k^4=\pm u\smile u=0$이므로 $g$는 homotopy를 제외하고 $Y_3$으로 lift되고, $\dim X\leq 4$이므로 (1)에 의하여 이 lift는 $X\rightarrow S^2$에서 온다.

$X=S^2\times S^2$이고 $\sigma_i=\pr_i^\ast\sigma$라 하면 $u=a\sigma_1+b\sigma_2$에 대하여 $u\smile u=2ab\sigma_1\smile\sigma_2$이다. 따라서 두 factor로의 restriction의 degree가 각각 $a,b$인 연속함수 $S^2\times S^2\rightarrow S^2$가 존재하는 것은 $ab=0$인 것과 동치이고, 특히 $(\id,\id):S^2\vee S^2\rightarrow S^2$는 $S^2\times S^2$로 확장되지 않는다. $X=\CP^2$이면 $H^2$의 generator $x$에 대하여 $(ax)\smile(ax)=a^2x^2$이므로, 임의의 연속함수 $\CP^2\rightarrow S^2$는 $H^2$에 $0$을 유도한다.
:::

---

**참고문헌**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[MT]** R. E. Mosher and M. C. Tangora, *Cohomology Operations and Applications in Homotopy Theory*. Harper & Row, 1968.  
**[Whi]** G. W. Whitehead, *Elements of Homotopy Theory*. Springer, 1978.
