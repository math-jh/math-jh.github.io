---
title: "RSK 대응"
description: "Row insertion으로 음이 아닌 정수행렬과 shape이 같은 semistandard tableau의 쌍 사이의 전단사인 RSK correspondence를 구성한다. 행렬의 transpose가 두 tableau를 서로 바꾼다는 것과, tableau의 shape을 increasing subsequence들로 읽는 Greene의 정리를 증명한다."
excerpt: "Row insertion, RSK correspondence와 그 대칭성, Knuth equivalence와 Greene의 정리"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/rsk_correspondence
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 3

published: false

---

[§Schur function, ⁋정리 10](/ko/math/algebraic_combinatorics/schur_functions#thm10){: data-lid="yluxb" }의 식

$$\prod_{i,j\geq 1}\frac{1}{1-\x_i\y_j}=\sum_\lambda s_\lambda(x)s_\lambda(y)\tag{1}$$

의 양변은 모두 조합적인 대상들을 센다. 좌변을 전개하였을 때 나오는 항은 $\x_i\y_j$를 몇 번 고르는지를 적은 행렬에 대응되고, 우변의 항은 shape이 같은 semistandard tableau 두 개의 쌍에 대응된다. 이 글에서는 이 두 집합 사이의 전단사를 명시적으로 구성하고, 이 전단사가 갖는 성질들을 살펴본다. 이 글에서 tableau는 shape이 partition인 semistandard tableau를 뜻한다.

## Row insertion

이 전단사는 행렬을 숫자들의 쌍 $(u_k,v_k)$의 수열로 읽은 뒤, $v_k$들을 하나씩 tableau에 끼워 넣어 만든다. 숫자를 끼워 넣을 때마다 칸이 하나씩 늘어나므로, 늘어난 칸에 $u_k$를 적어 두면 shape이 같은 둘째 tableau를 얻는다. 우선 숫자 하나를 끼워 넣는 과정을 정의하자.

::: 정의 1
Tableau $T$와 자연수 $x$에 대하여 다음의 과정을 $x$의 $T$로의 *row insertion*이라 부르고, 그 결과를 $T\leftarrow x$로 적는다. 첫째 행에서 시작하여, 현재의 행에 $x$보다 큰 숫자가 없으면 $x$를 그 행의 오른쪽 끝에 새로운 칸을 만들어 적고 끝낸다. $x$보다 큰 숫자가 있으면 그 가운데 가장 왼쪽에 있는 것을 $x$로 바꾸고, 원래 있던 숫자를 새로운 $x$로 하여 다음 행에서 같은 과정을 반복한다. 빈 행에서는 $x$를 첫째 칸에 적고 끝낸다.
:::

어떤 행에서 숫자 $y$가 $x$로 바뀌어 다음 행으로 내려갈 때 $x$가 $y$를 *밀어낸다*고 한다. 가령 다음 그림은 $2$를 row insertion하는 과정으로, 색칠된 칸의 $3$과 $5$가 차례로 밀려난 후 셋째 행에 새로운 칸이 생긴다.

{% diagram Math/Algebraic_Combinatorics/RSK_Correspondence-1.svg width="36.85em" alt="tableau에 2를 row insertion하는 과정" %}

::: 보조정리 2
$T$의 shape이 $\lambda$이면 $T\leftarrow x$는 tableau이고, 그 shape은 $\lambda$에 칸 하나를 추가한 partition이다. 거꾸로 tableau $T'$과, 제거하였을 때 다시 partition이 되는 $T'$의 칸 $B$가 주어지면, $T'=T\leftarrow x$이고 이 과정에서 새로 생긴 칸이 $B$이도록 하는 $T$와 $x$가 유일하게 존재한다.
:::
::: 증명
각 행이 weakly increasing으로 유지되는 것은 분명하다. $r$번째 행의 $c$번째 칸에서 $x$가 $y$를 밀어냈다 하자. 원래 $(r+1,c)$에 칸이 있었다면 그 숫자는 $y$보다 크고, 없었다면 $r+1$번째 행의 길이는 $c$보다 작으므로, 어느 경우에나 $y$가 $r+1$번째 행에서 놓이는 칸 $(r+1,c')$은 $c'\leq c$를 만족한다. 따라서 새로운 칸이 생기더라도 shape은 partition이다. $y$의 바로 위 $(r,c')$에 있는 숫자는 $c'=c$이면 $x$이고 $c'<c$이면 $x$ 이하이므로 항상 $y$보다 작다. $y$가 $(r+1,c')$에서 $z$를 밀어냈다면 $(r+2,c')$에 원래 있던 숫자는 $z$보다 크므로 $y$보다 크고, 이 숫자가 바뀌는 것은 $z$로 바뀌는 경우뿐이다. 첫째 행에 놓이는 숫자에 대해서도 바로 아래의 숫자에 대한 같은 논증이 성립한다. 따라서 $T\leftarrow x$의 열들은 strictly increasing이다.

이제 $T'$과 $B$가 주어졌다 하자. $B$를 제거하고 거기에 적혀 있던 숫자 $y$를 바로 윗행으로 올려, 그 행에서 $y$보다 작은 숫자 중 가장 오른쪽에 있는 것 $x$를 $y$로 바꾸고, $x$를 다시 그 윗행으로 올리는 것을 반복하자. $y$가 있던 칸의 바로 위에는 $y$보다 작은 숫자가 있으므로 이러한 $x$는 항상 존재한다. 첫째 행에서 나온 숫자를 $x$, 남은 것을 $T$라 하자.

$T$가 tableau임을 보이자. 행들이 weakly increasing인 것은 분명하다. $(r+1,c')$에 있던 $y$가 $(r,c)$에 놓였다면, $(r,c')$의 숫자가 $y$보다 작으므로 $c\geq c'$이다. $(r-1,c)$에 있던 숫자는 $(r,c)$에 있던 숫자보다 작았으므로 $y$보다 작고, 이 숫자가 바뀐다면 $(r,c)$에 있던 숫자로 바뀌므로 여전히 $y$보다 작다. $c=c'$인 경우 $(r+1,c')$은 제거되거나 $y$보다 큰 숫자로 바뀌었다. $c>c'$인 경우, $(r+1,c')$이 $B$였다면 $(r+1,c)$에는 칸이 없다. $(r+1,c')$의 $y$를 $z$가 대신했다면, $y$는 그 행에서 $z$보다 작은 숫자 중 가장 오른쪽에 있었으므로 $(r+1,c)$의 숫자는 존재한다면 $z$ 이상이고 따라서 $y$보다 크다.

두 과정이 서로의 역이라는 것은 한 행에서만 확인하면 된다. Row insertion에서 $x$가 $y$를 밀어냈다면 $x$의 오른쪽에는 $y$ 이상의 숫자들만 있으므로 $x$는 새로운 행에서 $y$보다 작은 숫자 중 가장 오른쪽에 있다. 거꾸로 위의 과정에서 $y$가 $x$를 대신했다면 $y$의 왼쪽에는 $x$ 이하의 숫자들만 있으므로 $y$는 새로운 행에서 $x$보다 큰 숫자 중 가장 왼쪽에 있다.
:::

두 숫자를 연달아 insertion하였을 때 새로 생기는 칸들의 위치 관계는 두 숫자의 크기로 결정된다. 이는 늘어난 칸들에 적은 숫자들이 실제로 tableau를 이룬다는 것을 보일 때 사용된다.

::: 보조정리 3
$T$에 $x$를 row insertion하여 새로 생긴 칸을 $B$, $T\leftarrow x$에 $x'$을 row insertion하여 새로 생긴 칸을 $B'$이라 하자. $x\leq x'$이면 $B'$은 $B$보다 오른쪽 열에 있고 $B$와 같거나 위쪽의 행에 있다. $x>x'$이면 $B'$은 $B$보다 아래쪽 행에 있고 $B$와 같거나 왼쪽의 열에 있다.
:::
::: 증명
$x\leq x'$이라 하고, 첫째 행에서 $x$가 $c$번째 칸에 놓였다 하자. 이 칸까지의 숫자들은 $x'$ 이하이므로 $x'$은 $c'>c$인 $c'$번째 칸에 놓인다. $x$가 새로운 칸을 만들었다면 $x'$도 같은 행에 새로운 칸을 만들고 주장이 성립한다. $x$가 $y$를 밀어내고 $x'$은 새로운 칸을 만들었다면, $B'$은 첫째 행에 있고 $B$는 그보다 아래의 행에 있다. $B$를 추가한 후의 shape에서 첫째 행의 길이는 $c'-1$이므로 $B$는 $c'$번째보다 왼쪽 열에 있다. $x,x'$이 각각 $y,y'$을 밀어냈다면 $y'$은 원래의 행에서 $y$의 오른쪽에 있던 숫자이므로 $y\leq y'$이고, 다음 행에서 같은 논증을 반복하면 된다.

$x>x'$이라 하고 첫째 행에서 $x$가 $c$번째 칸에 놓였다 하자. $x$ 자신이 $x'$보다 크므로 $x'$은 항상 어떤 숫자 $y'$을 밀어내고, 그 칸은 $c'\leq c$인 $c'$번째 칸이며 $y'\leq x$이다. $x$가 새로운 칸을 만들었다면 $B$는 첫째 행의 $c$번째 칸이고, [보조정리 2](#lem2){: data-lid="zeb6i" }의 증명에서 보았듯 밀려난 숫자들이 놓이는 열은 아래로 갈수록 오른쪽으로 가지 않으므로 $B'$은 첫째 행보다 아래에 있고 그 열은 $c'$번째이거나 그보다 왼쪽이다. $x$가 $y$를 밀어냈다면 $y'\leq x<y$이므로 다음 행에서 같은 논증을 반복하면 된다.
:::

## RSK 대응

유한 개를 제외한 모든 성분이 $0$인 음이 아닌 정수들의 행렬 $A=(a_{ij})_{i,j\geq 1}$를 생각하자. $A$의 성분을 $(1,1),(1,2),\ldots,(2,1),(2,2),\ldots$의 순서로 읽으면서 $a_{ij}$번씩 쌍 $(i,j)$를 적으면, 쌍들의 수열

$$\begin{pmatrix}u_1&u_2&\cdots&u_m\\v_1&v_2&\cdots&v_m\end{pmatrix}$$

을 얻는다. 이 때 $m=\sum_{i,j}a_{ij}$이고, $u_1\leq\cdots\leq u_m$이며 $u_k=u_{k+1}$이면 $v_k\leq v_{k+1}$이다. 거꾸로 이 조건을 만족하는 쌍들의 수열은 유일한 $A$에서 얻어지므로, 앞으로 둘을 구별하지 않는다.

이제 빈 tableau에서 시작하여 $v_1,\ldots,v_m$을 차례로 row insertion하여 얻은 tableau를 $P(A)$라 하고, $v_k$를 insertion할 때 새로 생긴 칸에 $u_k$를 적어 얻은 채움을 $Q(A)$라 하자. $P(A)$를 *insertion tableau*, $Q(A)$를 *recording tableau*라 부른다. 자연수들의 유한한 수열 $w=v_1v_2\cdots v_m$을 *word*라 부르고, $u_k=k$로 두어 얻는 $P$와 $Q$를 $P(w),Q(w)$로 적는다. $P(A)$는 word $v_1\cdots v_m$의 insertion tableau와 같다.

::: 정리 4 (Robinson–Schensted–Knuth)
대응 $A\mapsto(P(A),Q(A))$는 유한 개를 제외한 모든 성분이 $0$인 음이 아닌 정수행렬들의 집합에서, shape이 같은 tableau들의 쌍 $(P,Q)$들의 집합으로의 전단사이다. $P(A)$에서 $j$의 개수는 $A$의 $j$번째 열의 합이고, $Q(A)$에서 $i$의 개수는 $A$의 $i$번째 행의 합이다.
:::
::: 증명
$P(A)$와 $Q(A)$의 shape이 같다는 것과 개수에 대한 주장은 정의에서 분명하다. $Q(A)$가 tableau임을 보이자. 각 단계에서 추가되는 칸은 shape의 행과 열의 끝에 놓이고 $u_k$는 weakly increasing이므로, $Q(A)$의 행과 열은 모두 weakly increasing이다. $u_k=u_{k+1}=\cdots=u_l$이면 $v_k\leq\cdots\leq v_l$이므로 [보조정리 3](#lem3){: data-lid="0dkry" }에 의하여 이 때 추가된 칸들은 차례로 더 오른쪽의 열에 있고, 따라서 한 열에 같은 숫자가 두 번 나타나지 않는다.

이제 shape이 같은 $(P,Q)$가 주어졌다 하자. $Q$의 가장 큰 숫자가 적힌 칸들 가운데 가장 오른쪽 열에 있는 것을 $B$라 하자. 한 열에는 같은 숫자가 두 번 나타나지 않으므로 $B$는 유일하고, $B$의 오른쪽과 아래에는 칸이 없으므로 $B$를 제거한 것은 다시 partition이다. $B$에 적힌 숫자를 $u_m$, [보조정리 2](#lem2){: data-lid="b4xfu" }에 의하여 $P$와 $B$에서 얻어지는 숫자를 $v_m$이라 하고, 남은 두 tableau에 이 과정을 반복하여 $(u_k,v_k)$들을 얻는다. $(P,Q)=(P(A),Q(A))$라면 위에서 보인 것에 의하여 마지막에 추가된 칸이 바로 $B$이므로, 이 과정은 $A$를 복원한다. 남은 것은 임의의 $(P,Q)$에서 얻은 $(u_k,v_k)$들이 행렬에서 얻어지는 순서로 놓여 있음을 보이는 것이다. $u_k$들은 weakly increasing이다. 만일 $u_k=u_{k+1}$이고 $v_k>v_{k+1}$이라면 [보조정리 3](#lem3){: data-lid="dn1sw" }에 의하여 $v_{k+1}$에 대응되는 칸은 $v_k$에 대응되는 칸과 같거나 왼쪽의 열에 있다. 그러나 $u_k=u_{k+1}$인 칸들 중 더 오른쪽의 열에 있는 것을 먼저 제거하였으므로 이는 모순이다.
:::

이 전단사에서 $\prod_{i,j}(\x_j\y_i)^{a_{ij}}=\x^{P(A)}\y^{Q(A)}$이므로, 식 (1)은 [정리 4](#thm4){: data-lid="pwc72" }의 양변을 센 것에 지나지 않는다. 즉 [정리 4](#thm4){: data-lid="s4bjm" }는 [§Schur function, ⁋정리 10](/ko/math/algebraic_combinatorics/schur_functions#thm10){: data-lid="zl4ke" }의 다른 증명을 준다. 또 행의 합이 $\lambda$, 열의 합이 $\mu$인 음이 아닌 정수행렬의 개수는 $\sum_\nu K_{\nu\lambda}K_{\nu\mu}$이다.

::: 예시 5
다음의 행렬

$$A=\begin{pmatrix}1&0&2\\0&2&0\\1&1&0\end{pmatrix}\qquad\leftrightarrow\qquad\begin{pmatrix}1&1&1&2&2&3&3\\1&3&3&2&2&1&2\end{pmatrix}$$

을 생각하자. 처음 세 숫자 $1,3,3$은 첫째 행에 차례로 놓인다. 이후의 과정을 그리면 다음과 같다. 각 단계에서 새로 생긴 칸을 색칠하였다.

{% diagram Math/Algebraic_Combinatorics/RSK_Correspondence-2.svg width="33.84em" alt="셋째 단계부터 일곱째 단계까지의 P와 Q" %}

넷째 단계에서 $2$는 첫째 행의 두 $3$ 중 왼쪽의 것을 밀어내고, 다섯째 단계에서 $2$는 남은 $3$을 밀어낸다. 여섯째 단계에서 $1$은 첫째 행의 $2$를, 이 $2$는 다시 둘째 행의 $3$을 밀어내어 셋째 행이 생긴다. $P(A)$의 weight $(2,3,2)$와 $Q(A)$의 weight $(3,2,2)$는 각각 $A$의 열의 합과 행의 합이다.
:::

$A$가 permutation matrix인 경우를 따로 살펴보자. $\sigma\in S_m$을 word $\sigma(1)\sigma(2)\cdots\sigma(m)$으로 보면 $P(\sigma)$와 $Q(\sigma)$는 standard tableau이고, 거꾸로 standard tableau의 쌍은 모든 행과 열의 합이 $1$인 행렬에서 얻어진다.

::: 따름정리 6
$\sigma\mapsto(P(\sigma),Q(\sigma))$는 $S_m$에서, 크기가 $m$이고 shape이 같은 standard tableau들의 쌍들의 집합으로의 전단사이다. 따라서 shape이 $\lambda$인 standard tableau의 개수를 $f^\lambda$라 하면

$$\sum_{\lambda\vdash m}(f^\lambda)^2=m!$$

이다.
:::

가령 $m=4$이면 $\lambda=(4),(3,1),(2,2),(2,1,1),(1,1,1,1)$에 대하여 $f^\lambda$는 각각 $1,3,2,3,1$이고 $1+9+4+9+1=24$이다.

## RSK 대응의 대칭성

$P(A)$와 $Q(A)$는 전혀 다른 방법으로 정의되었지만, 식 (1)은 $x$와 $y$를 바꾸어도 변하지 않는다. 이 대칭성은 전단사 자체에서 성립한다. 우선 permutation의 경우를 살펴본다.

::: 정리 7
임의의 $\sigma\in S_m$에 대하여 $P(\sigma^{-1})=Q(\sigma)$이고 $Q(\sigma^{-1})=P(\sigma)$이다.
:::
::: 증명
$0\leq i,j\leq m$에 대하여, word $\sigma(1)\cdots\sigma(i)$에서 $j$ 이하의 숫자들만 남긴 word의 insertion tableau의 shape을 $\lambda(i,j)$라 하자. Row insertion에서 어떤 숫자가 놓이는 칸은 그보다 큰 숫자들에 의존하지 않으며, 큰 숫자를 insertion하는 것은 그보다 작은 숫자들을 움직이지 않는다. 따라서 $\lambda(i,j)$는 $P(\sigma(1)\cdots\sigma(i))$에서 $j$ 이하의 숫자가 적힌 칸들로 이루어진 부분이다. 특히

$$\varnothing=\lambda(m,0)\subseteq\lambda(m,1)\subseteq\cdots\subseteq\lambda(m,m),\qquad\varnothing=\lambda(0,m)\subseteq\lambda(1,m)\subseteq\cdots\subseteq\lambda(m,m)$$

에서 $\lambda(m,j)$에 새로 추가되는 칸은 $P(\sigma)$에서 $j$가 적힌 칸이고, $\lambda(i,m)$에 새로 추가되는 칸은 $Q(\sigma)$에서 $i$가 적힌 칸이다. 그러므로 $\sigma^{-1}$에 대해 같은 방법으로 정의한 partition들을 $\lambda^{-}(i,j)$라 할 때 $\lambda^{-}(i,j)=\lambda(j,i)$임을 보이면 충분하다.

이를 위해 $i,j\geq 1$에 대하여 $\lambda(i,j)$를 다음의 세 partition

$$\rho=\lambda(i-1,j-1),\qquad\mu=\lambda(i-1,j),\qquad\nu=\lambda(i,j-1)$$

과 $\sigma(i)=j$인지의 여부로 나타내자. $\mu$와 $\nu$는 $\rho$와 같거나 $\rho$에 칸 하나를 추가한 것이다.

1. $\sigma(i)=j$이면 $\rho=\mu=\nu$이다. $j$는 $j-1$ 이하의 숫자들 다음으로 insertion되는 가장 큰 숫자이므로 $\lambda(i,j)$는 $\rho$의 첫째 행 끝에 칸 하나를 추가한 것이다.
2. $\sigma(i)\neq j$이고 $\mu=\rho$이면, $j$는 $\sigma(1),\ldots,\sigma(i)$에 나타나지 않으므로 $\lambda(i,j)=\nu$이다.
3. $\sigma(i)\neq j$이고 $\nu=\rho$이면, $\sigma(i)>j$이므로 $\lambda(i,j)=\mu$이다.
4. $\mu\neq\rho$이고 $\nu\neq\rho$이면, $j$는 $\sigma(1),\ldots,\sigma(i-1)$에 나타나고 $\sigma(i)<j$이다. $\sigma(1),\ldots,\sigma(i-1)$ 중 $j$ 이하의 숫자들의 insertion tableau를 $T$, 여기에서 $j$를 제외한 것을 $T_0$이라 하면 $j$는 칸 $\mu/\rho$에 적혀 있고, $T_0\leftarrow\sigma(i)$에서 새로 생기는 칸은 $\nu/\rho$이다. $j$는 $T$의 가장 큰 숫자이므로, $T\leftarrow\sigma(i)$는 $T_0\leftarrow\sigma(i)$와 같은 과정을 따라가다가 새로운 칸을 만들어야 하는 행에서 처음으로 달라질 수 있다. 이 행의 끝에 $j$가 없으면, 즉 $\mu\neq\nu$이면 새로 생기는 칸은 그대로 $\nu/\rho$이므로 $\lambda(i,j)=\mu\cup\nu$이다. 이 행의 끝에 $j$가 있으면, 즉 $\mu=\nu$이면 $j$가 밀려나 다음 행의 끝에 놓인다. 따라서 $\mu/\rho$가 $r$번째 행에 있다고 할 때 $\lambda(i,j)$는 $\mu$의 $r+1$번째 행 끝에 칸 하나를 추가한 것이다.

이 규칙들은 $\mu$와 $\nu$를 서로 바꾸어도 변하지 않고, $\sigma(i)=j$인 것은 $\sigma^{-1}(j)=i$인 것과 같다. 또 $\lambda(i,0)=\lambda(0,j)=\varnothing$이다. 따라서 $i+j$에 대한 귀납법으로 $\lambda^{-}(i,j)=\lambda(j,i)$를 얻는다.
:::

가령 $\sigma$가 word $2413$으로 주어진 permutation일 때 $\lambda(i,j)$들은 다음 표와 같고, 색칠된 칸은 $\sigma(i)=j$인 곳이다.

{% diagram Math/Algebraic_Combinatorics/RSK_Correspondence-3.svg width="19.48em" alt="2413에 대한 partition λ(i,j)들의 표" %}

일반적인 행렬은 같은 숫자들에 순서를 주어 permutation의 경우로 옮길 수 있다. Word $w=v_1\cdots v_m$에 대하여, $w$의 숫자들을 작은 것부터, 같은 숫자들은 왼쪽에 있는 것부터 차례로 $1,\ldots,m$으로 바꾸어 얻는 permutation을 $w$의 *standardization*이라 부르고 $\operatorname{st}(w)$로 적는다. 마찬가지로 크기가 $m$인 tableau $T$에 대하여, $T$의 숫자들을 작은 것부터, 같은 숫자들은 왼쪽 열에 있는 것부터 차례로 $1,\ldots,m$으로 바꾼 것을 $\operatorname{st}(T)$로 적는다. $T$의 한 열에는 같은 숫자가 두 번 나타나지 않으므로 이는 잘 정의된다. $T$의 한 행에서 같은 숫자들은 왼쪽부터 차례로 번호를 받고 한 열의 숫자들은 모두 다르므로, $\operatorname{st}(T)$는 standard tableau이다. $T$는 $\operatorname{st}(T)$와 weight로 결정된다.

::: 보조정리 8
Word $w$에 대하여 $P(\operatorname{st}(w))=\operatorname{st}(P(w))$이고 $Q(\operatorname{st}(w))=Q(w)$이다. 또 행렬 $A$에 대응되는 word를 $w=v_1\cdots v_m$이라 하면 $Q(\operatorname{st}(w))=\operatorname{st}(Q(A))$이다.
:::
::: 증명
$w$의 각각의 숫자에 $\operatorname{st}(w)$의 대응되는 숫자를 붙여 놓고, $w$의 insertion을 진행하면서 이 붙은 숫자들이 함께 움직인다고 하자. 우리는 매 단계에서 값이 같은 숫자들에 붙은 숫자들이 왼쪽 열에서 오른쪽 열로 갈수록 커진다는 것과, 붙은 숫자들의 움직임이 $\operatorname{st}(w)$의 insertion과 같다는 것을 귀납법으로 보인다.

$r$번째 행에 값이 $x$인 숫자가 들어올 때, 여기에 붙은 숫자가 $r$번째 행의 값이 $x$인 숫자들에 붙은 숫자들보다 크다는 것을 확인하면 충분하다. 이 경우 붙은 숫자들로 비교하여 처음으로 더 큰 숫자를 찾는 것과 값으로 비교하는 것이 같은 결과를 주기 때문이다. $r=1$이면 새로 들어오는 숫자는 값이 같은 숫자들 중 $w$에서 가장 뒤에 있는 것이므로 분명하다. $r>1$이면 $x$는 $r-1$번째 행에서 밀려난 것이고, $r$번째 행에 있는 값이 $x$인 숫자들은 원래의 tableau에서 이보다 왼쪽 열에 있었으므로 귀납적 가정에 의하여 더 작은 숫자가 붙어 있다.

이제 insertion이 끝난 후에도 값이 같은 숫자들에 붙은 숫자들이 왼쪽에서 오른쪽으로 커진다는 것을 보이자. Tableau에서 같은 값이 두 행에 있으면 아래에 있는 것이 더 왼쪽 열에 있다. 새로 들어온 숫자는 첫째 행에서 값이 같은 모든 숫자의 오른쪽에 놓이고, 다른 행에 있는 같은 값은 그보다 왼쪽 열에 있으므로, 이 숫자는 값이 같은 숫자들 중 가장 오른쪽에 있다. $r-1$번째 행에서 밀려나 $r$번째 행에 놓인 숫자 $x$를 생각하자. $x$는 $r-1$번째 행에서 값이 $x$인 숫자 중 가장 왼쪽에 있었으므로, 값이 같고 더 작은 숫자가 붙은 것들은 모두 $r$번째 행이나 그보다 아래의 행에 있다. 이 가운데 $r$번째 행에 있는 것들은 새로운 $x$의 왼쪽에 있고, 더 아래에 있는 것들도 더 왼쪽 열에 있다. 더 큰 숫자가 붙은 것들은 $x$가 원래 있던 열보다 오른쪽에 있었고 $x$는 오른쪽으로 움직이지 않으므로 여전히 $x$의 오른쪽에 있다. 한 번의 insertion에서 값이 같은 두 숫자가 함께 밀려날 수는 없는데, 한 행에서 밀려나는 숫자는 그 윗행에서 밀려난 숫자보다 크기 때문이다. 이로써 첫째 주장을 얻고, 새로 생기는 칸들이 같으므로 $Q(\operatorname{st}(w))=Q(w)$이다.

마지막으로 $Q(A)$는 $Q(w)$의 숫자 $k$를 $u_k$로 바꾼 것이다. $u_k=\cdots=u_l$이면 이들이 적힌 칸은 [보조정리 3](#lem3){: data-lid="ro1hu" }에 의하여 차례로 더 오른쪽 열에 있으므로 $\operatorname{st}(Q(A))=Q(w)$이다.
:::

::: 정리 9
임의의 $A$에 대하여 $P(A^t)=Q(A)$이고 $Q(A^t)=P(A)$이다.
:::
::: 증명
$A$에 대응되는 쌍들의 수열을 $(u_k,v_k)_{1\leq k\leq m}$, $w=v_1\cdots v_m$, $\sigma=\operatorname{st}(w)$라 하자. $\sigma(k)$는 $k$번째 쌍이 $(v_k,k)$의 lexicographic order에서 몇 번째인지를 나타낸다. $v_k=v_l$이고 $k<l$이면 $u_k\leq u_l$이므로, 쌍들을 이 순서로 재배열하면 $(v_k,u_k)$들은 lexicographic order로 놓이고 이는 $A^t$에 대응되는 쌍들의 수열이다. 이 수열의 $l$번째에 있는 것은 원래의 수열의 $\sigma^{-1}(l)$번째 쌍이다. 원래의 수열은 $u$가 weakly increasing이고, $u_k=u_l$이고 $k<l$이면 $v_k\leq v_l$이므로 재배열된 수열에서도 $u$가 같은 쌍들은 원래의 순서대로 놓여 있다. 따라서 $A^t$에 대응되는 word의 standardization은 $\sigma^{-1}$이다.

이제 [보조정리 8](#lem8){: data-lid="iy8ue" }과 [정리 7](#thm7){: data-lid="lgl9m" }에 의하여

$$\operatorname{st}(P(A^t))=P(\sigma^{-1})=Q(\sigma)=\operatorname{st}(Q(A))$$

이고, $P(A^t)$와 $Q(A)$의 weight는 모두 $A$의 행의 합들이므로 $P(A^t)=Q(A)$이다. $A$를 $A^t$로 바꾸면 나머지 식을 얻는다.
:::

특히 $A=A^t$인 것은 $P(A)=Q(A)$인 것과 동치이고, 따라서 symmetric matrix들은 tableau들과 일대일로 대응된다.

::: 따름정리 10
다음의 식

$$\sum_\lambda s_\lambda=\prod_{i\geq 1}\frac{1}{1-\x_i}\prod_{i<j}\frac{1}{1-\x_i\x_j}$$

이 성립한다. 또 $\sum_{\lambda\vdash m}f^\lambda$는 $\sigma^2=\id$를 만족하는 $\sigma\in S_m$의 개수이다.
:::
::: 증명
$A\mapsto P(A)$는 symmetric matrix들과 tableau들 사이의 전단사이다. $\x^{P(A)}$에서 $\x_j$의 지수는 $A$의 $j$번째 열의 합이므로, 대각성분 $a_{ii}$는 $\x_i^{a_{ii}}$를, $i<j$인 $a_{ij}=a_{ji}$는 $(\x_i\x_j)^{a_{ij}}$를 기여한다. 이들은 자유롭게 고를 수 있으므로 $\x^{P(A)}$들의 합은 우변과 같다. 둘째 주장은 $\sigma=\sigma^{-1}$인 것이 $P(\sigma)=Q(\sigma)$인 것과 동치라는 [정리 7](#thm7){: data-lid="pl86z" }과 [따름정리 6](#cor6){: data-lid="0x1wj" }의 결과이다.
:::

[예시 5](#ex5){: data-lid="fryf0" }의 행렬에 대하여 $A^t$에 대응되는 쌍들의 수열은 $\begin{pmatrix}1&1&2&2&2&3&3\\1&3&2&2&3&1&1\end{pmatrix}$이고, word $1322311$의 insertion tableau를 직접 계산하면 첫째 행이 $1,1,1,3$, 둘째 행이 $2,2$, 셋째 행이 $3$으로 $Q(A)$와 같다.

## Knuth equivalence

[정리 4](#thm4){: data-lid="abeln" }에 의하여 $P(w)$만으로는 $w$가 결정되지 않는다. $P(w)$가 같은 word들은 다음의 관계로 설명된다.

::: 정의 11
Word 안의 이웃한 세 숫자를 다음과 같이 바꾸는 것을 *elementary Knuth transformation*이라 부른다.

1. $x<y\leq z$일 때 $yzx$를 $yxz$로, 또는 $yxz$를 $yzx$로 바꾼다.
2. $x\leq y<z$일 때 $xzy$를 $zxy$로, 또는 $zxy$를 $xzy$로 바꾼다.

두 word $w,w'$이 elementary Knuth transformation을 유한 번 적용하여 서로 옮겨질 수 있을 때 이들이 *Knuth equivalent*라 하고 $w\sim w'$으로 적는다.
:::

두 변환 모두 이웃한 $x$와 $z$의 순서를 바꾸는데, 이를 위해서는 그 바로 옆에 $x$와 $z$ 사이의 크기를 갖는 $y$가 있어야 한다. Tableau $T$의 행들을 맨 아래 행부터 차례로, 각 행은 왼쪽에서 오른쪽으로 읽어 얻는 word를 $T$의 *row word*라 부르고 $w(T)$로 적는다.

::: 명제 12
임의의 word $w$에 대하여 $w\sim w(P(w))$이다.
:::
::: 증명
Word의 길이에 대한 귀납법을 사용하면, tableau $T$와 자연수 $x$에 대하여 $w(T)x\sim w(T\leftarrow x)$임을 보이면 충분하다. $T$의 첫째 행을 $r_1\leq\cdots\leq r_p$라 하자. $r_p\leq x$이면 $w(T)x=w(T\leftarrow x)$이다. $x$가 $r_q$를 밀어내는 경우, $r_{q-1}\leq x<r_q$이고 (단, $q=1$이면 첫째 부등식은 없다) 다음의 식

$$r_1\cdots r_px\sim r_qr_1\cdots r_{q-1}xr_{q+1}\cdots r_p$$

을 보이면 된다. 그럼 우변에서 맨 앞의 $r_q$를 제외한 것은 $T\leftarrow x$의 첫째 행이고, $T$의 나머지 행들의 row word 뒤에 $r_q$를 붙인 것에 대해 같은 논증을 반복할 수 있기 때문이다.

우선 $x$를 왼쪽으로 옮기자. $q<l\leq p$이면 $x<r_{l-1}\leq r_l$이므로 첫째 변환에 의하여 $r_{l-1}r_lx\sim r_{l-1}xr_l$이다. 이를 $l=p,p-1,\ldots,q+1$에 차례로 적용하면 $r_1\cdots r_qxr_{q+1}\cdots r_p$를 얻는다. 다음으로 $r_q$를 왼쪽으로 옮기자. $r_{q-1}\leq x<r_q$이므로 둘째 변환에 의하여 $r_{q-1}r_qx\sim r_qr_{q-1}x$이고, $1\leq l\leq q-2$에 대해서는 $r_l\leq r_{l+1}<r_q$이므로 $r_lr_qr_{l+1}\sim r_qr_lr_{l+1}$이다. 이들을 차례로 적용하면 원하는 식을 얻는다. $r_{q-1}<r_q$인 것은 $r_{q-1}\leq x<r_q$에서 얻어진다.
:::

## Greene의 정리

$P(w)$의 shape은 row insertion을 하지 않고도 $w$에서 직접 읽을 수 있다. Word $w=v_1\cdots v_m$의 subsequence는 index들의 집합 $\{i_1<\cdots<i_s\}$로 주어지며, $v_{i_1}\leq\cdots\leq v_{i_s}$일 때 weakly increasing, $v_{i_1}>\cdots>v_{i_s}$일 때 strictly decreasing이라 한다. $w$의 서로소인 $k$개의 weakly increasing subsequence들의 합집합의 크기의 최댓값을 $I_k(w)$, 서로소인 $k$개의 strictly decreasing subsequence들의 합집합의 크기의 최댓값을 $D_k(w)$라 하자. 공집합도 subsequence로 생각한다.

::: 정리 13 (Greene)
$P(w)$의 shape을 $\lambda$라 하면 임의의 $k\geq 1$에 대하여

$$I_k(w)=\lambda_1+\cdots+\lambda_k,\qquad D_k(w)=\lambda'_1+\cdots+\lambda'_k$$

이다.
:::
::: 증명
우선 tableau $T$의 row word $w=w(T)$에 대하여 주장을 보이자. $T$의 shape을 $\lambda$라 하자. $T$의 각 행은 $w$의 weakly increasing subsequence이므로 $I_k(w)\geq\lambda_1+\cdots+\lambda_k$이다. 한편 $T$의 각 열을 아래에서 위로 읽으면 $w$의 strictly decreasing subsequence이고, weakly increasing subsequence는 이와 많아야 하나의 원소를 공유한다. 따라서 $k$개의 weakly increasing subsequence들의 합집합은 $j$번째 열과 많아야 $\min(k,\lambda'_j)$개의 원소를 공유하고

$$I_k(w)\leq\sum_j\min(k,\lambda'_j)=\lambda_1+\cdots+\lambda_k$$

이다. 행과 열의 역할을 바꾸면 $D_k(w)\geq\lambda'_1+\cdots+\lambda'_k$와 $D_k(w)\leq\sum_i\min(k,\lambda_i)=\lambda'_1+\cdots+\lambda'_k$를 얻는다.

[명제 12](#prop12){: data-lid="cpqga" }에 의하여 이제 $I_k$와 $D_k$가 elementary Knuth transformation에 대해 invariant임을 보이면 된다. 우선 $I_k$를 보자.

첫째 변환의 경우 $x<y\leq z$이고 $w=ayxzb$, $w'=ayzxb$라 하자. 여기서 $a,b$는 word이다. $w'$에서는 $z$가 $x$보다 앞에 있으므로 $w'$의 weakly increasing subsequence는 이 둘을 함께 포함할 수 없고, 따라서 $w$에서도 같은 숫자들로 이루어진 weakly increasing subsequence이다. 즉 $I_k(w')\leq I_k(w)$이다. 거꾸로 $w$의 서로소인 weakly increasing subsequence $S_1,\ldots,S_k$를 생각하자. $x$와 $z$를 함께 포함하는 $S_i$가 없으면 이들은 $w'$에서도 weakly increasing subsequence이다. $S_i=S'xzS''$이라 하자. 여기서 $S'$은 $a$의, $S''$은 $b$의 subsequence이다. $y$가 어떤 $S_j$에도 속하지 않는다면 $S_i$를 $S'yzS''$으로 바꾸면 된다. $S'$의 숫자들은 $x$ 이하이므로 이는 weakly increasing이다. $y$가 $S_j$에 속한다면 $j\neq i$이고, $x$와 $z$가 $S_i$에 속하므로 $S_j=R'yR''$에서 $R'$은 $a$의, $R''$은 $b$의 subsequence이다. $S_i$와 $S_j$를 $S'xR''$과 $R'yzS''$으로 바꾸면, $x<y\leq z$이므로 이들은 $w'$의 서로소인 weakly increasing subsequence이고 합집합의 크기는 변하지 않는다.

둘째 변환의 경우 $x\leq y<z$이고 $w=axzyb$, $w'=azxyb$라 하자. 앞에서와 같이 $I_k(w')\leq I_k(w)$이다. $w$에서 $S_i=S'xzS''$이라 하면, $y$를 포함하는 $S_j$가 없는 경우 이를 $S'xyS''$으로 바꾸고, $S_j=R'yR''$인 경우 $S_i$와 $S_j$를 $S'xyR''$과 $R'zS''$으로 바꾼다. $x\leq y<z$이므로 이들은 $w'$의 서로소인 weakly increasing subsequence이다.

이제 $D_k$를 보자. $\operatorname{st}$의 정의에 의하여 $w$의 strictly decreasing subsequence와 $\operatorname{st}(w)$의 decreasing subsequence는 같은 index들의 집합이므로 $D_k(w)=D_k(\operatorname{st}(w))$이다. 또 [보조정리 8](#lem8){: data-lid="djmsx" }에 의하여 $P(w)$와 $P(\operatorname{st}(w))$의 shape은 같으므로, $w$가 permutation이라 가정해도 된다. $w$를 거꾸로 읽은 permutation을 $w^\ast$라 하면 $D_k(w)=I_k(w^\ast)$이다. $x<y<z$일 때 $yzx$와 $yxz$를 거꾸로 읽으면 $xzy$와 $zxy$이므로, 두 permutation $w,w'$이 elementary Knuth transformation으로 옮겨지면 $w^\ast,w'^\ast$도 그러하고, 이미 보인 것에 의하여 $I_k(w^\ast)=I_k(w'^\ast)$이다. 한편 $w$가 permutation이면 [명제 12](#prop12){: data-lid="gspkc" }에서 $w$를 $w(P(w))$로 옮기는 변환들은 모두 permutation 사이의 변환이므로 원하는 결과를 얻는다.
:::

특히 $\lambda_1$은 가장 긴 weakly increasing subsequence의 길이이고, $\ell(\lambda)$는 가장 긴 strictly decreasing subsequence의 길이이다. 길이가 $pq$보다 큰 permutation은 길이가 $p$보다 큰 increasing subsequence나 길이가 $q$보다 큰 decreasing subsequence를 갖는데, 그렇지 않다면 $\lambda$가 $q$개의 행과 $p$개의 열을 갖는 직사각형에 포함되기 때문이다. 이는 Erdős–Szekeres의 정리이다.

::: 예시 14
[정리 13](#thm13){: data-lid="ddxi0" }은 $k$개의 subsequence의 합집합의 크기만을 말하며, 길이가 각각 $\lambda_1,\ldots,\lambda_k$인 서로소인 increasing subsequence들이 존재한다는 뜻은 아니다. $w=236145$라 하자. Row insertion을 해 보면 $P(w)$의 첫째 행은 $1,3,4,5$이고 둘째 행은 $2,6$이므로 $\lambda=(4,2)$이다. $w$의 길이 $4$인 increasing subsequence는 $2345$ 하나뿐이고, 남은 $6,1$은 increasing이 아니다. 그럼에도 $I_2(w)=6$인 것은 $236$과 $145$를 택할 수 있기 때문이다.
:::

Greene의 정리로부터 다음을 얻는다.

::: 따름정리 15
두 word $w,w'$에 대하여 $w\sim w'$인 것과 $P(w)=P(w')$인 것은 동치이다. 특히 각각의 Knuth equivalence class는 정확히 하나의 tableau의 row word를 포함한다.
:::
::: 증명
$P(w)=P(w')$이면 [명제 12](#prop12){: data-lid="ofjtm" }에 의하여 $w\sim w(P(w))\sim w'$이다. 거꾸로 $w\sim w'$이라 하자. 자연수 $j$에 대하여 $w$에서 $j$ 이하의 숫자만을 남긴 word를 $w_{\leq j}$라 하면 $w_{\leq j}\sim w'_{\leq j}$이다. 하나의 elementary Knuth transformation에 나오는 $x,y,z$ 중 가장 큰 숫자는 $z$이므로, $z\leq j$이면 변환은 그대로 남고, $z>j$이면 $z$가 지워져 남은 두 word는 같아지기 때문이다. [정리 13](#thm13){: data-lid="6cyn7" }의 증명에서 $I_k$는 Knuth equivalence에 대해 invariant이므로 $P(w_{\leq j})$와 $P(w'_{\leq j})$의 shape은 같다. 한편 [정리 7](#thm7){: data-lid="dc9ft" }의 증명에서와 같이 $P(w_{\leq j})$는 $P(w)$에서 $j$ 이하의 숫자가 적힌 부분이다. 따라서 모든 $j$에 대하여 $P(w)$와 $P(w')$에서 $j$ 이하의 숫자가 적힌 칸들이 같고, $P(w)=P(w')$이다.

마지막 주장을 보이기 위해서는 tableau $T$에 대하여 $P(w(T))=T$임을 보이면 된다. 이를 위해 $T$의 첫째 행을 $r_1\leq\cdots\leq r_p$, 나머지 행들로 이루어진 tableau를 $U$라 할 때, $U$에 $r_1,\ldots,r_p$를 차례로 insertion하면 $T$가 된다는 것을 $T$의 행의 개수에 대한 귀납법으로 보이면 충분하다. $U$가 비어 있으면 자명하다. $U$의 첫째 행을 $s_1\leq\cdots\leq s_q$라 하면 $q\leq p$이고 $r_l<s_l$이다. $r_l$이 들어올 때 첫째 행은 $r_1,\ldots,r_{l-1},s_l,\ldots,s_q$이므로, $l\leq q$이면 $r_l$은 $s_l$을 밀어내고 $l>q$이면 행의 끝에 놓인다. 따라서 첫째 행은 $r_1,\ldots,r_p$가 되고, 밀려난 $s_1,\ldots,s_q$는 차례로 $U$에서 첫째 행을 제외한 tableau에 insertion되므로 귀납적 가정에 의하여 둘째 행부터는 $U$가 된다.
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[Sag]** B. E. Sagan, *The symmetric group*, 2nd ed., Springer, 2001.  
**[Sta]** R. P. Stanley, *Enumerative combinatorics, Volume 2*, Cambridge University Press, 1999.  
**[Gre]** C. Greene, *An extension of Schensted's theorem*, Advances in Mathematics 14 (1974), 254–265.
