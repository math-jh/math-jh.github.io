---
title: "CW 복체"
description: "Cell을 차례로 붙여 만든 공간인 CW complex를 정의하고 cellular homology로 그 homology를 계산한다. Homotopy extension property와 cellular approximation theorem을 증명하고, weak homotopy equivalence에 대한 Whitehead theorem과 CW approximation을 얻는다."
excerpt: "Cellular homology, homotopy extension property, Whitehead theorem, cellular approximation과 CW approximation"

categories: [Math / Algebraic Topology]
permalink: /ko/math/algebraic_topology/cw_complexes
sidebar: 
    nav: "algebraic_topology-ko"

date: 2026-12-22
weight: 17

published: false

---

[§호모토피의 계산, ⁋정의 1](/ko/math/algebraic_topology/fibrations#def1){: data-lid="gwik9" }의 homotopy group은 sphere에서 오는 함수만으로 공간을 관찰한다. 따라서 homotopy group이 공간의 homotopy type을 결정하려면, 그 공간은 sphere와 disk로부터 만들어진 것이어야 한다. 이러한 공간이 CW complex이며, 우리는 이미 여러 글에서 그 이름을 사용해 왔다. 이번 글에서는 CW complex를 정의하고 그 기본적인 성질을 증명한다. 중심이 되는 결과는 CW complex 사이의 연속함수가 모든 homotopy group의 isomorphism을 유도하면 homotopy equivalence라는 것과, 임의의 공간을 homotopy group이 같은 CW complex로 바꿀 수 있다는 것이다.

이 글에서 $I=[0,1]$이고, $D^n$은 $\mathbb{R}^n$의 closed unit disk, $S^{n-1}=\partial D^n$이다. $D^0$은 한 점이고 $\partial D^0=\emptyset$이다.

## CW complex의 정의

연속함수들의 족 $\varphi_\alpha:\partial D^n_\alpha\rightarrow Y$가 주어졌을 때, 분리합집합 $Y\sqcup\coprod_\alpha D^n_\alpha$에서 각각의 $x\in\partial D^n_\alpha$를 $\varphi_\alpha(x)$와 identify하여 얻는 quotient space를 $Y$에 $n$-cell들을 *attaching map* $\varphi_\alpha$를 따라 붙인 공간이라 한다. $n=0$이면 이는 $Y$와 discrete space의 분리합집합이다.

::: 정의 1
위상공간 $A$에 대하여, *relative CW complex* $(X,A)$는 공간 $X$와 부분공간들의 열

$$A=X^{-1}\subseteq X^0\subseteq X^1\subseteq\cdots\subseteq X$$

로 이루어지며 다음을 만족하는 것이다.

1. 각각의 $n\geq 0$에 대하여, $X^n$은 $X^{n-1}$에 $n$-cell들을 붙인 공간이다.
2. $X=\bigcup_nX^n$이고, subset $C\subseteq X$가 닫힌집합인 것은 모든 $n$에 대하여 $C\cap X^n$이 $X^n$의 닫힌집합인 것과 동치이다.

$X^n$을 $X$의 *$n$-skeleton*이라 부른다. $A=\emptyset$일 때 $X$를 *CW complex<sub>CW 복체</sub>*라 부른다.
:::

첫째 조건은 각각의 $n$에 대하여 다음의 diagram

{% diagram Math/Algebraic_Topology/CW_Complexes-1.svg width="11.68em" alt="n-cell을 붙이는 pushout" %}

이 pushout이라는 것이다. Quotient map이 정의하는 함수 $\Phi_\alpha:D^n_\alpha\rightarrow X$를 *characteristic map*이라 부르고, $D^n_\alpha$의 interior의 image를 $e^n_\alpha$로 적어 $X$의 *$n$-cell*이라 부른다. $\Phi_\alpha$는 $D^n_\alpha$의 interior에서 $e^n_\alpha$로의 homeomorphism이고, 집합으로서 $X$는 $A$와 모든 cell의 분리합집합이다. $X=X^n$인 $n$이 존재할 때 그 최솟값을 $X$의 차원이라 한다. 정의로부터, subset $C\subseteq X$가 닫힌집합인 것은 $C\cap A$가 $A$에서 닫혀 있고 모든 $\Phi_\alpha^{-1}(C)$가 $D^n_\alpha$에서 닫혀 있는 것과 동치이다. 같은 이유로 $X$에서의 함수는 $A$와의 합성, 그리고 모든 $\Phi_\alpha$와의 합성이 연속이면 연속이다.

CW complex $X$는 Hausdorff space이다. $n$-cell의 점은 그 cell 안의 작은 공을 이용하여 $X^n$의 다른 점과 분리할 수 있고, $X^{n-1}$의 서로소인 두 열린집합은 각각의 $n$-cell에서 boundary 가까이로 조금 늘려 $X^n$의 서로소인 두 열린집합으로 확장할 수 있기 때문이다. 따라서 compact set의 image인 $\Phi_\alpha(D^n_\alpha)$는 닫힌집합이고, $e^n_\alpha$의 closure와 같다.

CW complex $X$의 cell들의 합집합 $Z$가, $Z$에 속하는 모든 cell의 closure를 포함할 때 $Z$를 $X$의 *subcomplex*라 부른다. $Z$의 subset $C$가 $Z$에 속하는 모든 cell에 대하여 $\Phi_\alpha^{-1}(C)$가 닫혀 있도록 하는 것이라 하자. $Z$에 속하지 않는 $n$-cell에 대해서는 $\Phi_\alpha^{-1}(C)=\varphi_\alpha^{-1}(C\cap X^{n-1})$이므로, 귀납적으로 모든 $\Phi_\alpha^{-1}(C)$가 닫혀 있고 $C$는 $X$의 닫힌집합이다. 특히 $Z$는 $X$의 닫힌집합이고 그 자신이 CW complex이다. CW complex와 그 subcomplex의 pair $(X,A)$를 *CW pair*라 하며, 이는 $n$-skeleton이 $A\cup X^n$인 relative CW complex이다. 또 $X/A$는 $A$에 속하지 않는 cell들과 점 $[A]$를 cell로 갖는 CW complex이다. Base point를 갖는 공간들 $X_\alpha$의 분리합집합에서 base point들을 모두 한 점으로 identify한 공간을 이들의 *wedge sum*이라 부르고 $\bigvee_\alpha X_\alpha$로 적는다. 두 공간의 wedge sum은 $X\vee Y$로 적는다.

Compact Hausdorff space $K$와의 곱은 quotient map을 보존한다. 실제로 quotient map $q:P\rightarrow Q$와 $O\subseteq Q\times K$에 대하여 $W=(q\times\id_K)^{-1}(O)$가 열린집합이라 하고, $(q(x),k)\in O$라 하자. $\{x\}\times L\subseteq W$를 만족하는 $k$의 compact neighborhood $L$을 택하면, $V=\{x'\in P\mid\{x'\}\times L\subseteq W\}$는 $L$이 compact이므로 열린집합이고, $q$의 fiber들의 합집합이므로 $q(V)$는 $Q$의 열린집합이다. $q(V)\times L\subseteq O$이므로 $O$는 $(q(x),k)$의 근방이고, 따라서 $O$는 열린집합이다. 이를 $K=I$에 적용하면 $X\times I$는 $X$의 각각의 $n$-cell $e$마다 $n$-cell $e\times\{0\}$, $e\times\{1\}$과 $(n+1)$-cell $e\times(0,1)$을 갖는 CW complex이다.

CW는 closure-finite와 weak topology의 약자로, 뒤의 것은 둘째 조건이고 앞의 것은 다음 명제이다.

::: 명제 2
Relative CW complex $(X,A)$의 compact subset $K$는 $X\setminus A$의 유한 개의 cell과만 만나며, $A$와 유한 개의 cell의 합집합인 닫힌 부분공간에 포함된다. 이 부분공간은 그 유한 개의 cell을 갖는 relative CW complex이다.
:::
::: 증명
$K$가 만나는 각각의 cell에서 $K$의 점을 하나씩 골라 만든 집합을 $S$라 하고, $S$의 임의의 subset $T$가 닫힌집합임을 보인다. $T\cap A=\emptyset$이고, $T\cap X^{n-1}$이 닫혀 있다면 $n$-cell $e^n_\alpha$에 대하여 $\Phi_\alpha^{-1}(T)$는 $\partial D^n_\alpha$의 닫힌집합과 많아야 한 점의 합집합이므로 닫혀 있다. 따라서 귀납적으로 모든 $T\cap X^n$이 닫혀 있고 $T$는 닫힌집합이다. 즉 $S$는 $K$의 closed subset이면서 discrete이므로 유한집합이다.

이제 $K$가 만나는 cell들의 차원의 최댓값 $n$에 대한 귀납법으로 둘째 주장을 보인다. $K$가 만나는 각각의 cell $e_\alpha$에 대하여 $\Phi_\alpha(\partial D_\alpha)$는 $X^{n-1}$의 compact subset이므로, 귀납가정에 의하여 $A$와 유한 개의 cell로 이루어진 닫힌 부분공간에 포함된다. 이들 유한 개의 합집합에 $K$가 만나는 cell들을 더하면 된다.
:::

따라서 임의의 compact space에서 $X$로의 함수, 특히 sphere에서 오는 함수와 그 homotopy는 적당한 $X^n$을 지난다. 다음 명제는 subcomplex가 언제나 좋은 열린근방을 갖는다는 것이다.

::: 명제 3
CW pair $(X,A)$에 대하여, $A$를 포함하는 열린집합 $N$과 $A$로의 strong deformation retraction $D:N\times I\rightarrow N$이 존재하여, $X$의 임의의 subcomplex $Z$에 대하여 $D((N\cap Z)\times I)\subseteq Z$이다. 특히 $A\neq\emptyset$이면 $(X,A)$는 good pair이다. ([§호몰로지의 계산, ⁋정의 3](/ko/math/algebraic_topology/computation_of_homology#def3){: data-lid="dtzed" })
:::
::: 증명
$X_n=A\cup X^n$이라 하자. $N_0=A$는 $X_0$의 열린집합이다. $X_{n-1}$의 열린집합 $N_{n-1}$이 주어졌을 때, $A$에 속하지 않는 $n$-cell들에 대하여

$$N_n=N_{n-1}\cup\bigcup_\alpha\Phi_\alpha\bigl(\{ru\mid u\in\varphi_\alpha^{-1}(N_{n-1}),\quad 1/2<r\leq 1\}\bigr)$$

로 정의하면 이는 $X_n$의 열린집합이고 $N_n\cap X_{n-1}=N_{n-1}$이다. 또 각 cell에서 $ru$를 $u$로 옮기는 선분을 따라 움직이면 $N_{n-1}$로의 strong deformation retraction $\rho^n:N_n\times I\rightarrow N_n$을 얻는다. $N=\bigcup_nN_n$은 $X$의 열린집합이다. 이제 $N_n$의 점에 대하여, 시간이 $[0,2^{-n}]$에 있을 때는 움직이지 않고, $k=n,n-1,\ldots,1$의 순서로 시간 구간 $[2^{-k},2^{-k+1}]$에서 $\rho^k$를 적용하자. $\rho^{n+1}$은 $N_n$의 점을 움직이지 않으므로 이는 $N$에서 잘 정의된 함수 $D$를 주고, 각각의 $N_n\times I$에서 연속이므로 연속이다. $D$는 $A$의 점을 움직이지 않고 $N$을 $A$로 보내며, 각 단계에서 점은 자신이 속하는 cell의 closure 안에서만 움직이므로 $Z$를 보존한다.
:::

## Cellular homology

CW complex의 homology는 cell들이 생성하는 작은 chain complex로 계산된다. CW complex $X$에 대하여

$$C_n^{\mathrm{cell}}(X)=H_n(X^n,X^{n-1})$$

로 두고, $d_n:C_n^{\mathrm{cell}}(X)\rightarrow C_{n-1}^{\mathrm{cell}}(X)$를 다음의 diagram

{% diagram Math/Algebraic_Topology/CW_Complexes-2.svg width="21.54em" alt="cellular boundary의 정의" %}

의 합성으로 정의한다. 여기서 $\partial$은 $(X^n,X^{n-1})$의 connecting homomorphism이고 세로 방향의 homomorphism은 inclusion이 유도하는 것이다. $d_{n-1}\circ d_n$은 $(X^{n-1},X^{n-2})$의 long exact sequence에서 이웃한 두 homomorphism의 합성을 포함하므로 $0$이다. Abelian group $G$에 대해서는 $C^n_{\mathrm{cell}}(X;G)=\Hom(C_n^{\mathrm{cell}}(X),G)$로 두고, coboundary를 $\delta\varphi=\varphi\circ d_{n+1}$로 정의한다.

연속함수 $f:X\rightarrow Y$가 모든 $n$에 대하여 $f(X^n)\subseteq Y^n$을 만족하면 $f$를 *cellular map*이라 부른다. Cellular map은 $C^{\mathrm{cell}}_\bullet$ 사이의 chain map을 유도한다.

::: 정리 4 (Cellular homology)
CW complex $X$에 대하여 다음이 성립한다.

1. $C_n^{\mathrm{cell}}(X)$는 $X$의 $n$-cell들을 basis로 갖는 free abelian group이고, $k\neq n$이면 $H_k(X^n,X^{n-1})=0$이다.
2. $k\leq n$이면 $H_k(X,X^n)=0$이다.
3. $H_n(X)\cong H_n(C_\bullet^{\mathrm{cell}}(X))$이고, 임의의 abelian group $G$에 대하여 $H^n(X;G)\cong H^n(C^\bullet_{\mathrm{cell}}(X;G))$이다. 이 isomorphism들은 cellular map에 대하여 자연스럽다.
4. $n\geq 2$일 때, $n$-cell $e_\alpha^n$과 $(n-1)$-cell $e_\beta^{n-1}$에 대하여 $d_{\alpha\beta}$를 다음의 합성

    $$S^{n-1}\overset{\varphi_\alpha}{\rightarrow}X^{n-1}\rightarrow X^{n-1}/(X^{n-1}\setminus e^{n-1}_\beta)\cong D^{n-1}/\partial D^{n-1}\cong S^{n-1}$$

    의 degree라 하면 $d_n(e_\alpha^n)=\sum_\beta d_{\alpha\beta}e_\beta^{n-1}$이다.
:::
::: 증명
1. $n=0$이면 $X^0$이 discrete이므로 분명하다. $n\geq 1$이면 characteristic map들은 pair의 morphism $(\coprod_\alpha D^n_\alpha,\coprod_\alpha\partial D^n_\alpha)\rightarrow(X^n,X^{n-1})$을 정의하고, 이는 quotient 사이의 homeomorphism을 유도한다. 두 pair가 모두 good pair이므로 [§호몰로지의 계산, ⁋명제 4](/ko/math/algebraic_topology/computation_of_homology#prop4){: data-lid="tvj0q" }에 의하여

    $$H_k(X^n,X^{n-1})\cong\bigoplus_\alpha H_k(D^n_\alpha,\partial D^n_\alpha)$$

    이다. $D^n$이 contractible이므로 $H_k(D^n,\partial D^n)\cong\widetilde{H}_{k-1}(S^{n-1})$이고, [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋명제 1](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#prop1){: data-lid="sw3wt" }에 의하여 이는 $k=n$일 때 $\mathbb{Z}$이고 나머지 경우 $0$이다. $H_n(D^n,\partial D^n)$의 generator를 하나 고정하고, 그 $\Phi_\alpha$에 의한 image를 다시 $e^n_\alpha$로 적는다.
2. 첫째 결과와 $(X^{m+1},X^m)$의 long exact sequence에 의하여 $H_k(X^m)\rightarrow H_k(X^{m+1})$은 $k<m$이면 isomorphism이고 $k=m$이면 전사이다. 한편 [명제 2](#prop2){: data-lid="dmz2s" }에 의하여 $X$의 임의의 singular chain은 적당한 $X^m$의 chain이므로, $H_k(X)$의 원소는 적당한 $H_k(X^m)$에서 오고, $H_k(X^m)$의 원소가 $H_k(X)$에서 $0$이면 충분히 큰 $m'$에 대하여 $H_k(X^{m'})$에서 이미 $0$이다. 따라서 $H_k(X^n)\rightarrow H_k(X)$는 $k<n$이면 isomorphism, $k=n$이면 전사이고, $(X,X^n)$의 long exact sequence로부터 원하는 결과를 얻는다.
3. $k>n$이면 $H_k(X^n)=0$임이 첫째 결과로부터 $n$에 대한 귀납법으로 얻어진다. 그럼 $H_n(X^{n-1})=0$이므로 $H_n(X^n)\rightarrow C_n^{\mathrm{cell}}(X)$는 단사이고, 그 image는 $\partial:C_n^{\mathrm{cell}}(X)\rightarrow H_{n-1}(X^{n-1})$의 kernel이다. 같은 이유로 $H_{n-1}(X^{n-1})\rightarrow C_{n-1}^{\mathrm{cell}}(X)$도 단사이므로 이 kernel은 $\ker d_n$이다. 따라서

    $$H_n(X)\cong H_n(X^{n+1})\cong\coker\bigl(C_{n+1}^{\mathrm{cell}}(X)\overset{\partial}{\rightarrow}H_n(X^n)\bigr)\cong\ker d_n/\im d_{n+1}$$

    이다.

    Cohomology의 경우, 첫째와 둘째 결과에 [§코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="40gqa" }를 relative chain complex에 대하여 적용하면 $H^n(X^n,X^{n-1};G)\cong C^n_{\mathrm{cell}}(X;G)$이고 $k\neq n$이면 $H^k(X^n,X^{n-1};G)=0$이며, $k\leq n$이면 $H^k(X,X^n;G)=0$이다. 따라서 $H^n(X;G)\cong H^n(X^{n+1};G)$이고, $k>n$이면 $H^k(X^n;G)=0$이다. 그럼 두 exact sequence

    $$\begin{gathered}0\rightarrow H^n(X^{n+1};G)\rightarrow H^n(X^n;G)\overset{\delta}{\rightarrow}C^{n+1}_{\mathrm{cell}}(X;G)\\H^{n-1}(X^{n-1};G)\overset{\delta}{\rightarrow}C^n_{\mathrm{cell}}(X;G)\rightarrow H^n(X^n;G)\rightarrow 0\end{gathered}$$

    을 얻고, $C^{n-1}_{\mathrm{cell}}(X;G)\rightarrow H^{n-1}(X^{n-1};G)$ 또한 전사이다. 한편 evaluation $H^k(-;G)\rightarrow\Hom(H_k(-),G)$은 pair의 connecting homomorphism과 commute한다. 부분공간의 cocycle $\varphi$를 전체 공간의 cochain $\widetilde{\varphi}$로 확장하면 $\delta[\varphi]$는 $\widetilde{\varphi}\circ\partial$이 나타내고, 이것이 relative cycle $c$에서 갖는 값은 $\varphi(\partial c)$이기 때문이다. 따라서 이들로부터 만들어지는 합성 $C^{n-1}_{\mathrm{cell}}\rightarrow C^n_{\mathrm{cell}}\rightarrow C^{n+1}_{\mathrm{cell}}$은 $d_n$, $d_{n+1}$과의 합성이고, $H^n(X;G)$는 이 complex의 cohomology이다. 모든 구성은 pair들의 long exact sequence에서 왔으므로 cellular map에 대하여 자연스럽다.
4. $\Phi_\alpha$는 pair의 morphism $(D^n,S^{n-1})\rightarrow(X^n,X^{n-1})$이므로, $\partial(e_\alpha^n)\in H_{n-1}(X^{n-1})$은 $S^{n-1}$의 generator의 $\varphi_\alpha$에 의한 image이다. 그 $e^{n-1}_\beta$-성분은 첫째 결과에 의하여 $X^{n-1}/(X^{n-1}\setminus e^{n-1}_\beta)$에서 읽을 수 있고, homeomorphism $D^{n-1}/\partial D^{n-1}\cong S^{n-1}$을 generator들이 대응되도록 고르면 이는 정의에 의하여 $d_{\alpha\beta}$이다.
:::

::: 예시 5
$S^{k-1}\rightarrow\RP^{k-1}$을 두 antipodal point를 identify하는 quotient map이라 하면, $\RP^k$는 $\RP^{k-1}$에 이를 attaching map으로 하여 $k$-cell 하나를 붙인 공간이다. $D^k$를 $S^k$의 닫힌 반구로 보면 그 boundary에서만 antipodal point가 identify되기 때문이다. 따라서 $\RP^n$은 $k=0,1,\ldots,n$마다 $k$-cell을 하나씩 갖는다.

$k\geq 2$에 대하여 $d_k$는 다음의 합성

$$q:S^{k-1}\rightarrow\RP^{k-1}\rightarrow\RP^{k-1}/\RP^{k-2}\cong S^{k-1}$$

의 degree이다. $q$는 적도 $S^{k-2}$를 한 점으로 보내고 두 열린 반구를 각각 homeomorphic하게 옮긴다. $S^{k-1}$에서 아래쪽 반구를 한 점으로 보내고 위쪽 반구에서는 $q$와 같은 함수를 $q_+$라 하면, contractible인 반구를 한 점으로 줄인 것이므로 $q_+$의 degree는 $\pm 1$이다. Antipodal map $a$에 대하여 $q\circ a=q$이므로 위쪽 반구를 한 점으로 보내고 아래쪽 반구에서 $q$와 같은 함수는 $q_+\circ a$이다. $q$는 $S^{k-1}\rightarrow S^{k-1}/S^{k-2}\cong S^{k-1}\vee S^{k-1}$을 지나고 이 wedge sum의 homology는 두 성분의 direct sum이므로, [§사상의 차수와 Brouwer·Lefschetz 고정점 정리, ⁋따름정리 5](/ko/math/algebraic_topology/degree_and_fixed_point_theorems#cor5){: data-lid="oz3b3" }에 의하여

$$\deg q=\deg q_++\deg(q_+\circ a)=\pm(1+(-1)^k)$$

이다. $d_1$은 $1$-cell의 양 끝점이 같으므로 $0$이다. 즉 $C_\bullet^{\mathrm{cell}}(\RP^n)$은 각 degree $0\leq k\leq n$에서 $\mathbb{Z}$이고 $d_k$는 $k$가 짝수이면 $\pm 2$를 곱하는 것, 홀수이면 $0$이다. 따라서

$$H_k(\RP^n)\cong\begin{cases}\mathbb{Z}&\text{if $k=0$, or $k=n$ is odd}\\\mathbb{Z}/2&\text{if $0<k<n$ and $k$ is odd}\\0&\text{otherwise}\end{cases}$$

를 얻는다.
:::

## Homotopy extension property

Cell을 하나씩 붙여 만든 공간에서는 함수와 homotopy도 cell 위에서 차례로 만들어 나갈 수 있다. 이를 위해서는 이미 부분공간에서 정의된 homotopy를 전체 공간으로 확장할 수 있어야 한다.

::: 정의 6
위상공간 $X$와 닫힌 부분공간 $A$에 대하여, pair $(X,A)$가 *homotopy extension property*를 갖는다는 것은 임의의 연속함수 $f:X\rightarrow Y$와 $H_0=f\vert_A$를 만족하는 homotopy $H:A\times I\rightarrow Y$에 대하여, $F_0=f$이고 $F\vert_{A\times I}=H$인 homotopy $F:X\times I\rightarrow Y$가 존재하는 것이다.
:::

::: 명제 7
임의의 relative CW complex $(X,A)$는 homotopy extension property를 갖는다.
:::
::: 증명
우선 $(D^n,\partial D^n)$을 생각하자. $\mathbb{R}^n\times\mathbb{R}$의 점 $c=(0,2)$에서의 radial projection은 $D^n\times I$에서 $(D^n\times\{0\})\cup(\partial D^n\times I)$로의 retraction $\rho$를 준다.

{% diagram Math/Algebraic_Topology/CW_Complexes-3.svg width="14.18em" alt="D^n×I의 밑면과 옆면으로의 retraction" %}

따라서 $(D^n\times\{0\})\cup(\partial D^n\times I)$에서 정의된 연속함수는 $\rho$와 합성하여 $D^n\times I$로 확장된다.

이제 $f$와 $H$가 주어졌다 하고, $X^{n-1}\times I$에서 $F$가 정의되었다 하자. 각각의 $n$-cell에 대하여 $f\circ\Phi_\alpha$와 $F\circ(\varphi_\alpha\times\id_I)$는 $(D^n\times\{0\})\cup(\partial D^n\times I)$에서의 연속함수를 정의하므로 이를 $D^n\times I$로 확장하면 $F$가 $X^n\times I$로 확장된다. 이를 모든 $n$에 대하여 반복하여 얻은 $F$는 각각의 $X^n\times I$에서 연속이므로 $X\times I$에서 연속이다.
:::

$\rho$와 $\id_{D^n\times I}$를 잇는 선분을 따라 움직이면 $(D^n\times\{0\})\cup(\partial D^n\times I)$는 $D^n\times I$의 strong deformation retract이기도 하다.

::: 따름정리 8
다음이 성립한다.

1. CW pair $(X,A)$에서 $A$가 contractible이라면 quotient map $q:X\rightarrow X/A$는 homotopy equivalence이다.
2. 임의의 공간 $Y$와 homotopic한 두 연속함수 $\varphi,\psi:\partial D^n\rightarrow Y$에 대하여, $Y$에 이들을 attaching map으로 하여 $n$-cell을 붙인 두 공간은 homotopy equivalent하다.
:::
::: 증명
1. $\id_A$에서 한 점 $a_0\in A$로의 상수함수로 가는 homotopy를 $A\rightarrow X$의 homotopy로 보고, [명제 7](#prop7){: data-lid="vzota" }을 이용하여 이를 $f_0=\id_X$인 homotopy $f_t:X\rightarrow X$로 확장하자. $f_t(A)\subseteq A$이므로 $f_t$는 homotopy $\bar{f}_t:X/A\rightarrow X/A$를 유도하고 $\bar{f}_0=\id$이다. 또 $f_1(A)=\{a_0\}$이므로 $f_1=g\circ q$인 연속함수 $g:X/A\rightarrow X$가 존재한다. 그럼 $g\circ q=f_1\simeq\id_X$이고, $q\circ g\circ q=q\circ f_1=\bar{f}_1\circ q$이므로 $q\circ g=\bar{f}_1\simeq\id_{X/A}$이다.
2. $H:\partial D^n\times I\rightarrow Y$가 $\varphi$에서 $\psi$로의 homotopy라 하고, $Y$에 $D^n\times I$를 $H$를 따라 붙인 공간을 $W$라 하자. 위에서 본 strong deformation retraction은 $W$를 $Y\cup_\varphi(D^n\times\{0\})$으로 변형한다. $I$를 뒤집어 같은 논증을 하면 $W$는 $Y\cup_\psi(D^n\times\{1\})$으로도 변형되므로 두 공간은 모두 $W$와 homotopy equivalent하다.
:::

두 공간 $X$와 $Y$에 대하여 $X$에서 $Y$로의 연속함수들의 homotopy class의 집합을 $[X,Y]$로 적는다. 두 공간에 base point가 주어졌을 때, base point를 보존하는 연속함수들을 base point를 고정하는 homotopy로 나눈 집합은 $[X,Y]_\ast$로 적는다. 앞으로 CW complex의 base point는 항상 $0$-cell인 것으로 한다. $\pi_n(Y,y_0)=[S^n,Y]_\ast$이다.

::: 명제 9
CW complex $X$와 base point를 갖는 path-connected space $Y$에 대하여, $[X,Y]_\ast\rightarrow[X,Y]$는 전사이다. $Y$가 단순연결이라면 이는 전단사이다.
:::
::: 증명
$f:X\rightarrow Y$에 대하여 $f(x_0)$에서 $y_0$으로 가는 path를 $\{x_0\}\times I$ 위의 homotopy로 보고 이를 $X\times I$로 확장하면, $f$는 base point를 보존하는 함수와 homotopic하다.

$Y$가 단순연결이라 하고, base point를 보존하는 두 함수 $f,g$ 사이의 homotopy $H:X\times I\rightarrow Y$가 주어졌다 하자. $\{x_0\}\times I$에서 $H$는 $y_0$에서의 loop이고, 가정에 의하여 이 loop를 끝점을 고정한 채 상수함수로 변형할 수 있다. 이 homotopy와 $X\times\partial I$ 위의 움직이지 않는 homotopy를 합치면 $X\times I$의 subcomplex $(X\times\partial I)\cup(\{x_0\}\times I)$ 위에서 $H$의 homotopy를 얻고, 이를 [명제 7](#prop7){: data-lid="3u1yl" }로 $X\times I$ 전체에 확장한 후 시간 $1$에서의 함수를 취하면 base point를 고정하는 $f$와 $g$ 사이의 homotopy를 얻는다.
:::

## Whitehead theorem

[§호모토피의 계산, ⁋정의 7](/ko/math/algebraic_topology/fibrations#def7){: data-lid="9ua2d" }에서 $J^{n-1}$을 한 점으로 줄이면 $(I^n,\partial I^n,J^{n-1})$은 $(D^n,\partial D^n,s_0)$이 되므로, $\pi_n(Y,B,y_0)$의 원소는 연속함수 $(D^n,\partial D^n,s_0)\rightarrow(Y,B,y_0)$의 homotopy class이다.

::: 보조정리 10
연속함수 $f:(D^n,\partial D^n,s_0)\rightarrow(Y,B,y_0)$이 $\pi_n(Y,B,y_0)$에서 trivial한 원소를 나타내는 것은, $f$가 $\partial D^n$에 대하여 relative하게 $B$ 안으로의 함수와 homotopic한 것과 동치이다.
:::
::: 증명
$f$가 그러한 함수 $g$와 homotopic하다면, $D^n$을 $s_0$으로 수축하는 homotopy와 $g$의 합성은 $(D^n,\partial D^n,s_0)\rightarrow(Y,B,y_0)$의 homotopy이므로 $[f]=[g]$는 자명하다. 거꾸로 $F:D^n\times I\rightarrow Y$가 $f$에서 상수함수로의 homotopy이고 $F(\partial D^n\times I)\subseteq B$라 하자. $D^n\times\{0\}$은 $D^n\times I$ 안에서 $\partial D^n\times\{0\}$을 고정한 채 $(\partial D^n\times I)\cup(D^n\times\{1\})$로 변형되고, $F$는 이 subset을 $B$로 보내므로 이를 $F$와 합성하면 원하는 homotopy를 얻는다.
:::

::: 정의 11
정수 $n\geq 0$에 대하여 다음과 같이 정의한다.

1. 공간 $Y$가 *$n$-connected*라는 것은 $Y$가 공집합이 아닌 path-connected space이고 모든 $1\leq i\leq n$에 대하여 $\pi_i(Y)=0$인 것이다.
2. Pair $(Y,B)$가 *$n$-connected*라는 것은 $0\leq k\leq n$인 모든 $k$와 모든 연속함수 $(D^k,\partial D^k)\rightarrow(Y,B)$에 대하여, 이 함수가 $\partial D^k$에 대하여 relative하게 $B$ 안으로의 함수와 homotopic한 것이다.
3. 연속함수 $f:Y\rightarrow Z$가 *$n$-connected*라는 것은 함수 $\pi_0(Y)\rightarrow\pi_0(Z)$와, 모든 $y\in Y$와 $i\geq 1$에 대한 homomorphism $f_\ast:\pi_i(Y,y)\rightarrow\pi_i(Z,f(y))$가 $i<n$이면 전단사이고 $i=n$이면 전사인 것이다. $f$가 모든 $n$에 대하여 $n$-connected이면 $f$를 *weak homotopy equivalence*라 부른다.
:::

[보조정리 10](#lem10){: data-lid="v0ua9" }에 의하여, pair $(Y,B)$가 $n$-connected인 것은 $B$가 $Y$의 모든 path-component와 만나고 모든 $b\in B$와 $1\leq k\leq n$에 대하여 $\pi_k(Y,B,b)=0$인 것과 같다. 이는 다시 [§호모토피의 계산, ⁋명제 8](/ko/math/algebraic_topology/fibrations#prop8){: data-lid="6ohl4" }에 의하여 inclusion $B\hookrightarrow Y$가 $n$-connected인 것과 동치이다. 실제로 inclusion이 $n$-connected이면 $\pi_k(Y,B,b)\rightarrow\pi_{k-1}(B,b)$의 image는 $\pi_{k-1}(B,b)\rightarrow\pi_{k-1}(Y,b)$의 kernel이므로 자명하고, 따라서 $\pi_k(Y,B,b)$의 모든 원소는 $\pi_k(Y,b)$에서 오는데 $\pi_k(B,b)\rightarrow\pi_k(Y,b)$가 전사이므로 이들도 자명하다. 반대 방향은 exact sequence에서 바로 읽을 수 있다.

$Y$의 path $\gamma$가 주어졌을 때, $f:(I^n,\partial I^n)\rightarrow(Y,\gamma(0))$에 대하여 $\partial I^n$ 위의 homotopy $(x,t)\mapsto\gamma(t)$를 [명제 7](#prop7){: data-lid="qxu67" }로 $I^n$에 확장하고 시간 $1$에서의 함수를 취하면 $\pi_n(Y,\gamma(0))\rightarrow\pi_n(Y,\gamma(1))$을 얻는다. 이는 isomorphism이고, 그 inverse는 $\gamma$를 거꾸로 따라간 path가 준다. Homotopic한 두 함수가 homotopy group에 유도하는 homomorphism은 base point의 궤적이 정의하는 path에 대한 이 isomorphism만큼만 다르므로, homotopy equivalence는 weak homotopy equivalence이다.

::: 보조정리 12 (Compression lemma)
Relative CW complex $(X,A)$와 pair $(Y,B)$에 대하여, $X\setminus A$가 $k$-cell을 갖는 모든 $k$와 모든 연속함수 $(D^k,\partial D^k)\rightarrow(Y,B)$가 $\partial D^k$에 대하여 relative하게 $B$ 안으로의 함수와 homotopic하다 하자. 그럼 임의의 연속함수 $f:(X,A)\rightarrow(Y,B)$는 $A$에 대하여 relative하게 $B$ 안으로의 함수와 homotopic하다.
:::
::: 증명
$f_0=f$로 두고, $f_k:X\rightarrow Y$가 $f_k(X^{k-1})\subseteq B$를 만족한다 하자. 각각의 $k$-cell에 대하여 $f_k\circ\Phi_\alpha:(D^k,\partial D^k)\rightarrow(Y,B)$를 $\partial D^k$에 대하여 relative하게 $B$ 안으로 변형하면, 이들은 $X^{k-1}$을 고정하는 $X^k$ 위의 homotopy를 정의한다. [명제 7](#prop7){: data-lid="mww8k" }을 이용하여 이를 $X$로 확장하고, 시간 $1$에서의 함수를 $f_{k+1}$이라 하면 $f_{k+1}(X^k)\subseteq B$이다. $f_k$에서 $f_{k+1}$로의 homotopy를 시간 구간 $[1-2^{-k},1-2^{-k-1}]$에서 수행하면, $X^k$의 점은 시간 $1-2^{-k-1}$ 이후로 움직이지 않으므로 $X\times I$에서 연속인 homotopy를 얻고, 시간 $1$에서의 함수는 $X$를 $B$로 보낸다.
:::

연속함수 $f:Y\rightarrow Z$의 *mapping cylinder*는 $(Y\times I)\sqcup Z$에서 $(y,1)$을 $f(y)$와 identify한 공간 $M_f$이다. $Y$를 $Y\times\{0\}$과 identify하면 $Y,Z\subseteq M_f$이고, $(y,t)\mapsto f(y)$가 정의하는 retraction $r:M_f\rightarrow Z$는 strong deformation retraction이며 $r\vert_Y=f$이다. 따라서 $f$가 $n$-connected인 것은 inclusion $Y\hookrightarrow M_f$가, 즉 pair $(M_f,Y)$가 $n$-connected인 것과 같다. $f$가 base point를 보존할 때에는 $M_f$에서 $\{y_0\}\times I$를 한 점으로 줄인 reduced mapping cylinder를 사용하면, $Y$와 $Z$의 base point가 같은 점이 되고 위의 성질은 모두 그대로 성립한다.

::: 정리 13
$n$-connected인 연속함수 $f:Y\rightarrow Z$와 CW complex $X$에 대하여, $g\mapsto f\circ g$가 정의하는 함수

$$f_\ast:[X,Y]\rightarrow[X,Z]$$

는 $\dim X<n$이면 전단사이고 $\dim X=n$이면 전사이다. 특히 $f$가 weak homotopy equivalence이면 임의의 CW complex $X$에 대하여 $f_\ast$는 전단사이다. $f$가 base point를 보존하면 $[X,Y]_\ast\rightarrow[X,Z]_\ast$에 대해서도 같은 결과가 성립한다.
:::
::: 증명
$\dim X\leq n$이라 하고 $g:X\rightarrow Z\subseteq M_f$가 주어졌다 하자. $(M_f,Y)$가 $n$-connected이므로 [보조정리 12](#lem12){: data-lid="6fqph" }를 $(X,\emptyset)$에 적용하면 $M_f$ 안에서 $g$와 homotopic한 $g':X\rightarrow Y$를 얻는다. 여기에 $r$을 합성하면 $f\circ g'\simeq g$이다.

$\dim X<n$이라 하고 $g_0,g_1:X\rightarrow Y$에 대하여 $f\circ g_0$과 $f\circ g_1$이 $Z$ 안에서 homotopic하다 하자. $M_f$ 안에서 $g_i$는 $t\mapsto(g_i(x),t)$를 통해 $f\circ g_i$와 homotopic하므로, 이들을 이어 붙이면 $g_0$에서 $g_1$로의 homotopy $H:X\times I\rightarrow M_f$를 얻는다. $\dim(X\times I)\leq n$이므로 [보조정리 12](#lem12){: data-lid="hcy4q" }를 $(X\times I,X\times\partial I)$에 적용하면 $H$를 양 끝을 고정한 채 $Y$ 안으로의 homotopy로 바꿀 수 있다. $f$가 weak homotopy equivalence이면 $(M_f,Y)$가 모든 $n$에 대하여 $n$-connected이므로, 두 논증 모두 $X$의 차원에 대한 가정 없이 성립한다.

Base point가 있는 경우에는 reduced mapping cylinder를 사용하고, 위의 두 pair를 각각 $(X,\{x_0\})$과 $(X\times I,(X\times\partial I)\cup(\{x_0\}\times I))$로 바꾸면 된다.
:::

::: 정리 14 (Whitehead)
CW complex 사이의 weak homotopy equivalence $f:X\rightarrow Y$는 homotopy equivalence이다.
:::
::: 증명
[정리 13](#thm13){: data-lid="0xt81" }에 의하여 $f_\ast:[Y,X]\rightarrow[Y,Y]$가 전사이므로 $f\circ g\simeq\id_Y$인 $g:Y\rightarrow X$가 존재한다. 그럼 $f\circ(g\circ f)\simeq f=f\circ\id_X$이고 $f_\ast:[X,X]\rightarrow[X,Y]$가 단사이므로 $g\circ f\simeq\id_X$이다.
:::

[정리 14](#thm14){: data-lid="ny2ho" }에서 isomorphism들은 하나의 연속함수가 유도하는 것이어야 하며, 두 공간이 모두 CW complex여야 한다. 다음의 두 예시는 각각의 조건을 뺄 수 없음을 보여준다.

::: 예시 15
$X=S^2\times\RP^3$과 $Y=\RP^2\times S^3$을 생각하자. 두 공간은 모두 $S^2\times S^3$을 universal cover로 가지고 fundamental group이 $\mathbb{Z}/2$이다. [§호모토피의 계산, ⁋예시 12](/ko/math/algebraic_topology/fibrations#ex12){: data-lid="a1dwv" }에 의하여 $n\geq 2$이면 두 공간의 $n$번째 homotopy group은 모두 $\pi_n(S^2\times S^3)$이므로, $X$와 $Y$의 모든 homotopy group은 서로 isomorphic하다.

그러나 $X$와 $Y$는 homotopy equivalent하지 않다. [예시 5](#ex5){: data-lid="abwzo" }와 [§코호몰로지, ⁋따름정리 10](/ko/math/algebraic_topology/cohomology#cor10){: data-lid="pdgv5" }으로 $H_5$를 계산하면

$$H_5(S^2\times\RP^3)\cong H_2(S^2)\otimes H_3(\RP^3)\cong\mathbb{Z}$$

인 반면, $H_2(\RP^2)=0$이고 $\Tor_1^\mathbb{Z}(H_1(\RP^2),H_3(S^3))=\Tor_1^\mathbb{Z}(\mathbb{Z}/2,\mathbb{Z})=0$이므로 $H_5(\RP^2\times S^3)=0$이기 때문이다. 따라서 이들 사이에는 모든 homotopy group의 isomorphism을 유도하는 연속함수가 존재하지 않는다.
:::

::: 예시 16
$\mathbb{R}$의 부분공간 $Y=\{0\}\cup\{1/n\mid n\geq 1\}$과, 같은 집합에 discrete topology를 준 공간 $Y^\delta$를 생각하자. $Y$의 임의의 path는 상수함수이고, $n\geq 1$에 대하여 $S^n$이 connected이므로 sphere에서 $Y$로의 연속함수도 상수함수이다. 따라서 identity map $Y^\delta\rightarrow Y$는 weak homotopy equivalence이다. 한편 $Y$는 compact이므로 임의의 연속함수 $g:Y\rightarrow Y^\delta$의 image는 유한집합이고, $Y^\delta$에서 homotopic한 두 함수는 같으므로 $Y^\delta\rightarrow Y\overset{g}{\rightarrow}Y^\delta$는 결코 $\id_{Y^\delta}$와 homotopic하지 않다. 즉 이 weak homotopy equivalence는 homotopy equivalence가 아니며, $Y$는 어떠한 CW complex와도 homotopy equivalent하지 않다. 만일 $h:X\rightarrow Y$가 CW complex $X$에서의 homotopy equivalence라면 [정리 13](#thm13){: data-lid="n568x" }에 의하여 $h$는 적당한 $h':X\rightarrow Y^\delta$와 $Y^\delta\rightarrow Y$의 합성과 homotopic하다. 그럼 $h'$은 weak homotopy equivalence이고 [정리 14](#thm14){: data-lid="25xx8" }에 의하여 homotopy equivalence이므로, $Y^\delta\rightarrow Y$도 homotopy equivalence가 되기 때문이다.
:::

## Cellular approximation

CW complex 사이의 연속함수는 cell의 구조와 아무런 관계가 없을 수 있다. 가령 낮은 차원의 cell이 높은 차원의 cell을 가득 채우며 지나갈 수 있다. 이러한 함수도 homotopy를 통해 cellular map으로 바꿀 수 있으며, 그 핵심은 다음의 보조정리이다.

::: 보조정리 17
Relative CW complex $(Y,B)$에서 $Y\setminus B$의 모든 cell의 차원이 $n$보다 크다면, $(Y,B)$는 $n$-connected이다.
:::
::: 증명
$k\leq n$이고 $f:(D^k,\partial D^k)\rightarrow(Y,B)$가 주어졌다 하자. [명제 2](#prop2){: data-lid="waji7" }에 의하여 $Y\setminus B$가 유한 개의 cell만을 갖는다고 해도 된다. 차원이 가장 큰 cell $e^m$을 하나 골라 $Y=W\cup e^m$이라 하면 $(W,B)$는 cell이 하나 적은 relative CW complex이므로, $f$를 $\partial D^k$에 대하여 relative하게 $W$ 안으로의 함수로 변형할 수 있음을 보이면 cell의 개수에 대한 귀납법으로 원하는 결과를 얻는다. $m>n\geq k$이다.

$e^m$을 $\mathbb{R}^m$과 identify하고, $B_r\subseteq e^m$을 원점을 중심으로 하는 반지름 $r$의 닫힌 공이라 하자. $B_r$은 $Y$의 닫힌집합이므로 $K_r=f^{-1}(B_r)$은 $D^k$의 닫힌집합이고 $\partial D^k$와 만나지 않는다. [\[위상수학\] §Urysohn 보조정리와 Tietze 확장정리, ⁋따름정리 7](/ko/math/topology/urysohn_and_tietze#cor7){: data-lid="7s23l" }로 $f\vert_{K_3}:K_3\rightarrow\mathbb{R}^m$의 각 성분을 $D^k$로 확장한 후, [\[해석학\] §Stone–Weierstrass 정리, ⁋정리 4](/ko/math/analysis/stone_weierstrass#thm4){: data-lid="pvpxg" }로 이를 polynomial로 근사하면, 성분이 polynomial인 함수 $g:D^k\rightarrow\mathbb{R}^m$이 존재하여 모든 $x\in K_3$에 대하여 $\lvert g(x)-f(x)\rvert<1/2$이다. 이제 $B_1$에서 $1$, $B_2$의 바깥에서 $0$인 연속함수 $\lambda:\mathbb{R}^m\rightarrow[0,1]$을 잡고

$$f_t(x)=\begin{cases}f(x)+t\lambda(f(x))\bigl(g(x)-f(x)\bigr)&\text{if $x\in K_3$}\\f(x)&\text{if $x\notin K_2$}\end{cases}$$

로 정의하자. 두 식은 겹치는 곳에서 일치하고, $K_3$의 interior와 $D^k\setminus K_2$는 $D^k$를 덮는 열린집합이므로 $f_t$는 연속인 homotopy이며, $\partial D^k$에서는 움직이지 않는다.

$f_1$의 image가 $B_{1/2}$의 interior를 모두 포함하지는 않는다는 것을 보이자. $\lvert f_1(x)\rvert<1/2$이면 $x\in K_3$이고 $\lvert f_1(x)-f(x)\rvert<1/2$이므로 $\lvert f(x)\rvert<1$이고, 따라서 $\lambda(f(x))=1$이며 $f_1(x)=g(x)$이다. 그런데 $g$는 compact set $D^k$ 위의 polynomial이므로 적당한 $L$에 대하여 $\lvert g(x)-g(y)\rvert\leq L\lvert x-y\rvert$이다. $D^k$를 한 변의 길이가 $1/N$인 $O(N^k)$개의 cube로 덮으면 $g(D^k)$는 부피의 합이 $O(N^k\cdot N^{-m})$인 공들로 덮이고, $k<m$이므로 이는 $N\rightarrow\infty$일 때 $0$으로 수렴한다. 따라서 $g(D^k)$가 포함하지 않는 점 $q\in\interior B_{1/2}$이 존재하고, $q\notin f_1(D^k)$이다.

이제 $D^m$에서 $q$에 해당하는 점으로부터 boundary를 향하는 선분을 따라 움직이면 $Y\setminus\{q\}$는 $W$로 strong deformation retract하므로, 이를 $f_1$과 합성하여 원하는 homotopy를 얻는다. 다음 그림은 $k=1$, $m=2$인 경우이다.

{% diagram Math/Algebraic_Topology/CW_Complexes-4.svg width="16.24em" alt="f_1(D^k)가 지나지 않는 점 q에서 boundary로 밀어내는 것" %}
:::

::: 정리 18 (Cellular approximation)
CW complex 사이의 연속함수 $f:X\rightarrow Y$가 subcomplex $A\subseteq X$에서 cellular라 하자. 그럼 $f$는 $A$에 대하여 relative하게 cellular map과 homotopic하다.
:::
::: 증명
$f_0=f$로 두고, $f_n:X\rightarrow Y$가 $A$와 $X^{n-1}$에서 cellular라 하자. $A$에 속하지 않는 $n$-cell의 characteristic map에 대하여 $f_n\circ\Phi_\alpha$는 $\partial D^n$을 $Y^{n-1}$로 보낸다. [보조정리 17](#lem17){: data-lid="oikir" }에 의하여 $(Y,Y^n)$은 $n$-connected이므로 이를 $\partial D^n$에 대하여 relative하게 $Y^n$ 안으로 변형할 수 있고, 이들은 $A\cup X^{n-1}$을 고정하는 $A\cup X^n$ 위의 homotopy를 정의한다. 이를 [명제 7](#prop7){: data-lid="3o8wm" }로 $X$에 확장하여 얻은 함수를 $f_{n+1}$이라 하자. [보조정리 12](#lem12){: data-lid="9zvvg" }의 증명에서와 같이 이 homotopy들을 무한히 이어 붙이면 된다.
:::

::: 따름정리 19
다음이 성립한다.

1. 두 cellular map $f,g:X\rightarrow Y$가 homotopic하다면, 이들 사이에는 cellular map $X\times I\rightarrow Y$인 homotopy가 존재한다.
2. CW complex $X$에 대하여 $\pi_i(X^n)\rightarrow\pi_i(X)$는 $i<n$이면 전단사이고 $i=n$이면 전사이다.
3. CW complex $X$의 $n$-skeleton이 한 점이면 $X$는 $n$-connected이다.
:::
::: 증명
1. $X\times I$와 그 subcomplex $X\times\partial I$에 [정리 18](#thm18){: data-lid="08m66" }을 적용하면 된다.
2. [보조정리 17](#lem17){: data-lid="4khdc" }에 의하여 $(X,X^n)$이 $n$-connected이다.
3. 둘째 결과에서 $\pi_i(X^n)=0$이다.
:::

특히 $S^n$은 $0$-cell 하나와 $n$-cell 하나를 가지므로 셋째 결과는 [§호모토피의 계산, ⁋명제 13](/ko/math/algebraic_topology/fibrations#prop13){: data-lid="mzuzd" }을 다시 준다.

## CW approximation

마지막으로 homotopy group만을 관찰하는 한 임의의 공간을 CW complex로 바꾸어도 된다는 것을 보인다.

::: 정리 20 (CW approximation)
임의의 위상공간 $Y$에 대하여 CW complex $Z$와 weak homotopy equivalence $f:Z\rightarrow Y$가 존재한다. $n\geq 1$에 대하여 $Y$가 $(n-1)$-connected라면 $Z^{n-1}$이 한 점이도록 할 수 있다.
:::
::: 증명
$Y$의 각 path-component에 대하여 얻은 함수들을 분리합집합에서 모으면 되므로 $Y$가 path-connected라 하자. $n\geq 1$이고 $Y$가 $(n-1)$-connected라 하고, $Z^{n-1}$을 한 점, $f_{n-1}:Z^{n-1}\rightarrow Y$를 base point로의 함수라 하자. $i\leq n-1$이면 $\pi_i(Y)=0$이므로 $f_{n-1}$은 $(n-1)$-connected이다. $n=1$인 경우가 일반적인 path-connected space의 경우이다.

$m\geq n$이고 차원이 $m-1$ 이하인 connected CW complex $Z^{m-1}$과 $(m-1)$-connected인 $f_{m-1}:Z^{m-1}\rightarrow Y$가 주어졌다 하자. 먼저 $m\geq 2$이면 $\pi_{m-1}(Z^{m-1})\rightarrow\pi_{m-1}(Y)$의 kernel의 trivial하지 않은 각 원소를 나타내는 함수 $S^{m-1}\rightarrow Z^{m-1}$을 attaching map으로 하여 $m$-cell을 하나씩 붙인다. 이 함수와 $f_{m-1}$의 합성이 null-homotopic이므로 $f_{m-1}$은 이들 cell로 확장된다. 다음으로 $\pi_m(Y)$의 각 원소마다 base point에 $S^m$을 하나씩 wedge로 붙이고, 그 위에서는 그 원소를 나타내는 함수로 $f_{m-1}$을 확장한다. 이렇게 얻은 $f_m:Z^m\rightarrow Y$가 $m$-connected임을 보이자. [보조정리 17](#lem17){: data-lid="ddx7q" }에 의하여 $\pi_i(Z^{m-1})\rightarrow\pi_i(Z^m)$은 $i<m-1$이면 전단사, $i=m-1$이면 전사이므로, $\pi_i(Z^m)\rightarrow\pi_i(Y)$는 $i<m-1$이면 전단사이고 $i=m-1$이면 전사이다. $m\geq 2$일 때 $\pi_{m-1}(Z^m)$의 원소가 $\pi_{m-1}(Y)$에서 $0$이라면, 이를 $\pi_{m-1}(Z^{m-1})$로 들어올린 것은 위에서 cell을 붙인 원소이므로 $\pi_{m-1}(Z^m)$에서 $0$이다. $m=1$이면 $Z^1$은 connected이므로 $\pi_0$에서는 분명하다. 마지막으로 $\pi_m(Z^m)\rightarrow\pi_m(Y)$는 구성에 의하여 전사이다.

$Z=\bigcup_mZ^m$과 $f=\bigcup_mf_m$으로 두면, [보조정리 17](#lem17){: data-lid="lf7sz" }에 의하여 $i<m$일 때 $\pi_i(Z^m)\rightarrow\pi_i(Z)$가 전단사이므로 $f$는 weak homotopy equivalence이다.
:::

이러한 $f:Z\rightarrow Y$를 $Y$의 *CW approximation*이라 부른다.

::: 따름정리 21
연속함수 $h:Y\rightarrow Y'$과 CW approximation $f:Z\rightarrow Y$, $f':Z'\rightarrow Y'$에 대하여, $f'\circ\widetilde{h}\simeq h\circ f$를 만족하는 $\widetilde{h}:Z\rightarrow Z'$이 homotopy를 제외하고 유일하게 존재한다. 특히 $Y$의 CW approximation은 homotopy equivalence를 제외하고 유일하다.
:::
::: 증명
첫째 주장은 [정리 13](#thm13){: data-lid="8dw6v" }에 의하여 $f'_\ast:[Z,Z']\rightarrow[Z,Y']$이 전단사라는 것이다. $Y=Y'$, $h=\id_Y$이면 $\widetilde{h}$는 weak homotopy equivalence이므로 [정리 14](#thm14){: data-lid="ea0xs" }에 의하여 homotopy equivalence이다.
:::

::: 명제 22
Weak homotopy equivalence $f:Y\rightarrow Z$는 임의의 abelian group $G$에 대하여 $H_k(-;G)$와 $H^k(-;G)$의 isomorphism을 유도한다.
:::
::: 증명
$Z$를 $M_f$로 바꾸면 모든 $n$에 대하여 $n$-connected인 pair $(M,Y)$에 대하여 $H_k(M,Y)=0$임을 보이면 된다. 그럼 free abelian group들의 chain complex $C_\bullet(M,Y)$의 homology가 모두 $0$이므로, [§코호몰로지, ⁋정리 4](/ko/math/algebraic_topology/cohomology#thm4){: data-lid="a0k6c" }와 [§코호몰로지, ⁋정리 5](/ko/math/algebraic_topology/cohomology#thm5){: data-lid="v25fz" }에 의하여 임의의 계수에 대한 relative homology와 cohomology도 $0$이다.

$H_k(M,Y)$의 원소를 나타내는 relative cycle $\sum_in_i\sigma_i$가 주어졌다 하자. $\sigma_i$마다 $\Delta^k$를 하나씩 준비하고, $\sigma_i$의 어떤 $(k-1)$-face와 $\sigma_j$의 어떤 $(k-1)$-face가 singular simplex로서 같을 때 이들을 identify하면, 유한 개의 cell을 갖는 CW complex $K$와 연속함수 $\sigma:K\rightarrow M$을 얻는다. $\sigma$에 의해 $Y$로 옮겨지는 $(k-1)$-face들의 합집합을 $L$이라 하자. $K$의 서로 다른 $(k-1)$-face는 서로 다른 singular simplex를 주므로, $\kappa=\sum_in_i\Delta^k_i\in C_k(K)$의 boundary에서 $L$에 속하지 않는 face의 계수는 모두 $0$이다. 즉 $\kappa$는 $(K,L)$의 relative cycle이고 $\sigma_\ast[\kappa]$는 주어진 원소이다. 그런데 [보조정리 12](#lem12){: data-lid="sqfsp" }에 의하여 $\sigma:(K,L)\rightarrow(M,Y)$는 $L$에 대하여 relative하게 $Y$ 안으로의 함수와 homotopic하므로 $\sigma_\ast[\kappa]=0$이다.
:::

---

**참고문헌**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2002.  
**[May]** J. P. May, *A Concise Course in Algebraic Topology*. University of Chicago Press, 1999.  
**[tD]** T. tom Dieck, *Algebraic Topology*. European Mathematical Society, 2008.
