---
title: "Schur function"
description: "Semistandard tableau의 generating function으로 Schur function을 정의하고 Bender–Knuth involution으로 대칭성을 증명한다. 이어서 Jacobi–Trudi 공식, bialternant 공식, Cauchy identity와 Hall inner product에 대한 orthonormality를 증명한다."
excerpt: "Semistandard tableau, Bender–Knuth involution, Jacobi–Trudi 공식, bialternant 공식, Hall inner product"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/schur_functions
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 2

published: false

---

[§대칭함수](/ko/math/algebraic_combinatorics/symmetric_functions){: data-lid="6yxs8" }에서 살펴본 $\Lambda$의 basis $m_\lambda$, $e_\lambda$, $h_\lambda$는 모두 symmetric function이라는 것이 정의에서 바로 드러난다. 이 글에서는 $\Lambda$의 또 다른 basis인 Schur function을 정의한다. 우리의 정의는 Young diagram의 칸을 숫자로 채우는 방법들에 대한 합이며, 이 합이 symmetric function이라는 것부터가 증명해야 할 명제이다. 대신 이 정의에서는 계수가 음이 아닌 정수라는 것이 분명하고, 이후 행렬식으로 주어지는 공식들과 비교하여 Schur function들이 $\Lambda$ 위의 자연스러운 내적에 대한 orthonormal basis임을 보인다.

## Semistandard tableau

두 partition $\mu\subseteq\lambda$에 대하여, $\lambda$의 Young diagram에서 $\mu$의 Young diagram을 뺀 차집합을 *skew shape*이라 부르고 $\lambda/\mu$로 적는다. $\mu=\varnothing$이면 이를 $\lambda$와 같은 것으로 본다. $\lvert\lambda/\mu\rvert=\lvert\lambda\rvert-\lvert\mu\rvert$는 칸의 개수이다.

::: 정의 1
Skew shape $\lambda/\mu$의 각 칸에 자연수를 하나씩 적은 것 $T:\lambda/\mu\rightarrow\{1,2,\ldots\}$이 다음 두 조건을 만족할 때, $T$를 shape이 $\lambda/\mu$인 *semistandard tableau*라 부른다.

1. 각 행의 숫자들은 왼쪽에서 오른쪽으로 weakly increasing이다.
2. 각 열의 숫자들은 위에서 아래로 strictly increasing이다.

$T$에 적힌 $i$의 개수를 $\alpha_i$라 할 때, 수열 $\alpha=(\alpha_1,\alpha_2,\ldots)$을 $T$의 *weight*라 부르고 $\x^T=\x^\alpha$로 적는다. $k=\lvert\lambda/\mu\rvert$라 할 때 $1,\ldots,k$가 한 번씩 적힌 semistandard tableau를 *standard tableau*라 부른다.
:::

이제 *skew Schur function* $s_{\lambda/\mu}$를 shape이 $\lambda/\mu$인 semistandard tableau 전체에 대한 합

$$s_{\lambda/\mu}=\sum_T\x^T$$

로 정의하고, $\mu=\varnothing$일 때 이를 *Schur function* $s_\lambda$라 부른다. 하나의 weight를 갖는 tableau는 유한 개이므로 이는 formal power series로서 잘 정의되고, 모든 항의 degree는 $\lvert\lambda/\mu\rvert$이다. 한 행으로 이루어진 $\lambda=(k)$의 경우 semistandard tableau는 weakly increasing sequence이고, 한 열로 이루어진 $\lambda=(1^k)$의 경우 strictly increasing sequence이므로

$$s_{(k)}=h_k,\qquad s_{(1^k)}=e_k$$

이다. 이 두 경우는 symmetric function이지만, 일반적인 $\lambda/\mu$에 대해서는 [정의 1](#def1){: data-lid="tyfzi" }의 조건이 숫자들의 순서를 사용하므로 변수를 바꾸었을 때 $s_{\lambda/\mu}$가 변하지 않는다는 것이 분명하지 않다.

::: 정리 2 (Bender–Knuth)
$s_{\lambda/\mu}$는 symmetric function이다.
:::
::: 증명
주어진 수열 $\alpha$의 재배열은 충분히 큰 $n$에 대하여 $S_n$의 원소로 얻어진다. [\[군론\] §대칭군, ⁋명제 6](/ko/math/group_theory/symmetric_groups#prop6){: data-lid="liubc" }의 증명에서 보았듯 $S_n$은 이웃한 두 수 $i,i+1$을 바꾸는 transposition들로 생성되므로, 각각의 $i$에 대하여 $s_{\lambda/\mu}$가 $\x_i$와 $\x_{i+1}$을 바꾸는 것에 대해 invariant임을 보이면 충분하다. 이를 위해 shape이 $\lambda/\mu$인 semistandard tableau들의 집합 위에, $i$의 개수와 $i+1$의 개수를 서로 바꾸고 다른 숫자들은 고정하는 involution을 만들자.

Tableau $T$를 고정하자. 한 열에는 $i$와 $i+1$이 각각 많아야 한 번 나타난다. 둘이 모두 나타나는 열에서 이들은 위아래로 이웃하며, 이 때 이 두 칸을 *묶인* 칸이라 하고, 그렇지 않은 열에 적힌 $i$나 $i+1$의 칸을 *자유로운* 칸이라 하자. 한 행에서 $i$와 $i+1$이 적힌 칸들은 연속해 있다. 우리는 이 가운데 묶인 $i$들은 $i$들의 왼쪽 끝에, 묶인 $i+1$들은 $i+1$들의 오른쪽 끝에 모여 있음을 보인다. $r$번째 행의 $(r,c)$에 묶인 $i$가 있고 $c'<c$인 칸 $(r,c')$에도 $i$가 있다 하자. $(r+1,c)$가 $\lambda/\mu$에 속하므로 $c'<c\leq\lambda_{r+1}$이고, $(r,c')$이 $\lambda/\mu$에 속하므로 $c'>\mu_r\geq\mu_{r+1}$이다. 따라서 $(r+1,c')$도 $\lambda/\mu$에 속하고, 그 값은 $i$보다 크고 $(r+1,c)$의 값 $i+1$ 이하이므로 $i+1$이다. 즉 $(r,c')$도 묶여 있다. $i+1$에 대해서도 마찬가지로, $(r,c)$에 묶인 $i+1$이 있고 $c'>c$인 $(r,c')$에 $i+1$이 있다면 $\mu_{r-1}<c<c'\leq\lambda_r\leq\lambda_{r-1}$이므로 $(r-1,c')$이 $\lambda/\mu$에 속하고 그 값은 $i$ 이상 $i+1$ 미만이다.

따라서 각 행에서 자유로운 칸들은 연속해 있고, 여기에는 왼쪽부터 $a$개의 $i$와 $b$개의 $i+1$이 적혀 있다. 모든 행에서 이를 $b$개의 $i$와 $a$개의 $i+1$로 바꾼 것을 $T^\ast$라 하자. 각 행이 weakly increasing이라는 것은 바꾼 칸들의 왼쪽에는 $i$ 이하, 오른쪽에는 $i+1$ 이상의 숫자들만 있다는 것에서 분명하다. 또 자유로운 칸의 바로 위에는 $i$보다 작은 숫자만, 바로 아래에는 $i+1$보다 큰 숫자만 있을 수 있으므로 각 열도 strictly increasing이다. 묶인 칸들은 바뀌지 않고 자유로운 칸들은 여전히 자유로우므로 $T^{\ast\ast}=T$이다. 마지막으로 묶인 칸들에는 $i$와 $i+1$이 같은 개수만큼 있으므로, $T$에서 $T^\ast$로 옮겨갈 때 $i$의 개수와 $i+1$의 개수는 서로 바뀐다.
:::

가령 다음 그림은 $i=2$일 때 색칠된 자유로운 칸들이 바뀌는 것을 보여준다.

{% diagram Math/Algebraic_Combinatorics/Schur_Functions-1.svg width="33.02em" alt="숫자 2와 3에 대한 Bender–Knuth involution" %}

왼쪽 tableau에는 $2$가 $4$개, $3$이 $5$개 있고, 오른쪽 tableau에는 $2$가 $5$개, $3$이 $4$개 있다.

Partition $\lambda,\mu\vdash k$에 대하여, shape이 $\lambda$이고 weight가 $\mu$인 semistandard tableau의 개수를 *Kostka number*라 부르고 $K_{\lambda\mu}$로 적는다. 그럼 [정리 2](#thm2){: data-lid="1e2y8" }와 [§대칭함수, ⁋명제 3](/ko/math/algebraic_combinatorics/symmetric_functions#prop3){: data-lid="2g1g0" }에 의하여

$$s_\lambda=\sum_{\mu\vdash k}K_{\lambda\mu}m_\mu\tag{1}$$

이다.

::: 명제 3
$K_{\lambda\lambda}=1$이고, $K_{\lambda\mu}\neq 0$이면 $\mu\trianglelefteq\lambda$이다. 따라서 임의의 commutative ring $A$에 대하여 $\lambda\vdash k$인 $s_\lambda$들은 $\Lambda_A^k$의 $A$-basis이다. 또 $\ell(\lambda)>n$이면 $\rho_n(s_\lambda)=0$이고, $\lambda\vdash k$이고 $\ell(\lambda)\leq n$인 $\rho_n(s_\lambda)$들은 $\Lambda_{A,n}^k$의 $A$-basis이다.
:::
::: 증명
$T$가 shape이 $\lambda$인 semistandard tableau라 하면, 각 열이 strictly increasing이므로 $i$번째 행의 숫자는 $i$ 이상이다. 즉 $r$ 이하의 숫자들은 모두 처음 $r$개의 행에 적혀 있으므로, $T$의 weight를 $\mu$라 하면 $\mu_1+\cdots+\mu_r\leq\lambda_1+\cdots+\lambda_r$이다. $\mu=\lambda$인 경우 모든 $r$에 대해 등호가 성립하므로 $i$번째 행에는 $i$만이 적혀 있어야 하고, 이는 실제로 semistandard tableau이다. 따라서 식 (1)의 계수들은 dominance order를 확장한 total order에 대하여 대각성분이 $1$인 정수 삼각행렬을 이루고, $s_\lambda$들은 basis이다.

$\rho_n(s_\lambda)$는 $n$ 이하의 숫자만을 사용한 tableau들에 대한 합이고, 첫째 열이 strictly increasing이므로 $\ell(\lambda)>n$이면 이러한 tableau는 없다. $\ell(\lambda)\leq n$인 경우에는 식 (1)에 $\rho_n$을 취한 것에 같은 논증을 적용한다.
:::

::: 예시 4
$\lambda=(3,1)$이라 하자. Weight가 $(2,1,1)$인 semistandard tableau는 첫째 행에 $1$이 두 개 있어야 하므로, 첫째 행의 마지막 칸과 둘째 행의 칸에 $2$와 $3$을 넣는 두 가지가 있다. Standard tableau는 둘째 행의 칸에 $2,3,4$ 중 하나를 넣는 세 가지이고, weight가 $(2,2)$나 $(3,1)$인 것은 하나씩이다. 따라서

$$s_{(3,1)}=m_{(3,1)}+m_{(2,2)}+2m_{(2,1,1)}+3m_{(1,1,1,1)}$$

이다. 비슷하게 $s_{(2,2)}=m_{(2,2)}+m_{(2,1,1)}+2m_{(1,1,1,1)}$이다.
:::

## Jacobi–Trudi 공식

이제 $s_{\lambda/\mu}$를 $h_k$나 $e_k$들로 나타내자. Semistandard tableau의 각 행은 $h_k$의 monomial 하나에 해당하므로, 열에 대한 조건을 무시한 채움들의 합은 $h_k$들의 곱이다. 열에 대한 조건을 어긴 채움들은 행렬식의 나머지 항들과 상쇄되는데, 이 상쇄는 tableau의 행들을 평면의 path로 바꾸어 보면 두 path의 교차로 나타난다.

유한한 directed graph $G$의 각 edge에 commutative ring $R$의 원소가 weight로 주어져 있고, $G$에 directed cycle이 없다 하자. Path $P$의 weight $\operatorname{wt}(P)$는 $P$의 edge들의 weight의 곱으로 정의하고, 길이가 $0$인 path의 weight는 $1$로 둔다.

::: 보조정리 5 (Lindström–Gessel–Viennot)
$G$의 vertex $u_1,\ldots,u_n$과 $v_1,\ldots,v_n$에 대하여, $u_i$에서 $v_j$로 가는 모든 path의 weight의 합을 $M_{ij}$라 하자. 그럼

$$\det(M_{ij})=\sum_{\sigma\in S_n}\sgn(\sigma)\sum_{(P_1,\ldots,P_n)}\operatorname{wt}(P_1)\cdots\operatorname{wt}(P_n)$$

이다. 여기에서 안쪽의 합은 $P_i$가 $u_i$에서 $v_{\sigma(i)}$로 가는 path이고, 어떤 두 $P_i,P_j$ ($i\neq j$)도 vertex를 공유하지 않는 $(P_1,\ldots,P_n)$ 전체에 대한 것이다.
:::
::: 증명
행렬식의 정의에 의하여 좌변은 우변의 합에서 vertex를 공유하지 않는다는 조건을 없앤 것이다. 따라서 두 path가 vertex를 공유하는 $(\sigma;P_1,\ldots,P_n)$들의 집합 위에, $\sgn(\sigma)$의 부호를 바꾸고 weight의 곱을 보존하는 involution이 존재함을 보이면 충분하다.

다른 path와 vertex를 공유하는 $P_i$ 중 $i$가 가장 작은 것을 택하고, $P_i$를 따라갈 때 처음으로 만나는 다른 path의 vertex를 $x$, $x$를 지나는 $P_j$ ($j\neq i$) 중 $j$가 가장 작은 것을 택하자. $P_i$와 $P_j$에서 $x$ 이후의 부분을 서로 바꾼 것을 $P_i^\ast,P_j^\ast$라 하고, 나머지 path들은 그대로 둔다. 새로운 path들은 $\sigma$에 $i$와 $j$를 바꾸는 transposition을 합성한 permutation에 대응되므로 부호가 바뀌고, 사용된 edge들은 중복도를 포함하여 그대로이므로 weight의 곱은 보존된다.

이 과정을 한 번 더 적용하면 원래의 path들로 돌아오는 것을 보이자. $P_i$보다 번호가 작은 path들은 다른 path와 vertex를 공유하지 않았고, $P_i^\ast$와 $P_j^\ast$의 vertex들은 합쳐서 $P_i$와 $P_j$의 vertex들과 같으므로 이는 새로운 path들에 대해서도 그러하다. $P_i^\ast$와 $P_j^\ast$는 $x$를 공유하므로 가장 작은 번호는 다시 $i$이다. $P_i^\ast$에서 $x$ 이전의 부분은 $P_i$와 같고, 이 부분의 vertex들은 다른 $P_k$에 속하지 않는다. 또 이들은 $P_i$의 $x$ 이후의 부분에도 속하지 않는데, 만일 그렇다면 $G$에 directed cycle이 있기 때문이다. 따라서 이들은 $P_j^\ast$에도 속하지 않고, $P_i^\ast$가 처음으로 다른 path와 만나는 vertex는 $x$이다. $x$를 지나는 path들의 번호는 변하지 않으므로 $j$도 그대로이다.
:::

::: 정리 6 (Jacobi–Trudi)
$\mu\subseteq\lambda$라 하자. $n\geq\ell(\lambda)$이면

$$s_{\lambda/\mu}=\det\bigl(h_{\lambda_i-\mu_j-i+j}\bigr)_{1\leq i,j\leq n}$$

이고, $n\geq\ell(\lambda')$이면

$$s_{\lambda/\mu}=\det\bigl(e_{\lambda'_i-\mu'_j-i+j}\bigr)_{1\leq i,j\leq n}$$

이다.
:::
::: 증명
[§대칭함수, ⁋명제 3](/ko/math/algebraic_combinatorics/symmetric_functions#prop3){: data-lid="11tgc" }에 의하여 임의의 자연수 $N$에 대하여 변수가 $N$개인 경우에 보이면 충분하다. 이 때 $s_{\lambda/\mu}$는 숫자 $1,\ldots,N$만을 사용한 tableau들에 대한 합이다. 두 식 모두 $\mathbb{Z}^2$의 점들을 vertex로 하는 graph에 [보조정리 5](#lem5){: data-lid="0no7w" }를 적용하여 얻어지며, path들이 지나는 유한한 영역만을 생각하면 되므로 graph가 유한하다는 가정은 문제가 되지 않는다.

**첫째 식.** $1\leq y\leq N$인 점 $(x,y)\in\mathbb{Z}^2$들을 vertex로 하고, $(x,y)\rightarrow(x+1,y)$에 weight $\x_y$, $(x,y)\rightarrow(x,y+1)$에 weight $1$을 준 graph를 생각하자. $(a,1)$에서 $(b,N)$으로 가는 path는 높이 $y$에서 오른쪽으로 가는 edge의 개수들로 결정되므로 이들의 weight의 합은 $h_{b-a}(\x_1,\ldots,\x_N)$이다. 이제 $u_i=(\mu_i-i,1)$, $v_i=(\lambda_i-i,N)$이라 하면 $u_j$에서 $v_i$로 가는 path들의 weight의 합은 $h_{\lambda_i-\mu_j-i+j}$이고, 주어진 행렬식은 [보조정리 5](#lem5){: data-lid="0u4nk" }의 행렬식의 transpose이다.

$u_i$에서 시작하는 path $P_i$에 대하여, $P_i$가 높이 $y$ 이하에서 사용한 오른쪽 edge의 개수를 $b_i(y)$라 하고 $Y_i(y)=\mu_i-i+b_i(y)$라 하자. 그럼 $P_i$의 높이 $y$인 vertex들의 $x$좌표는 구간 $[Y_i(y-1),Y_i(y)]$의 정수들이다. 우리는 $i<k$일 때 $P_i$와 $P_k$가 vertex를 공유하지 않는 것과

$$Y_k(y)<Y_i(y-1)\qquad\text{for all $1\leq y\leq N$}\tag{2}$$

이 동치임을 보인다. 식 (2)가 성립하면 각각의 높이에서 두 구간이 서로소이므로 한 방향은 분명하다. 거꾸로 두 path가 vertex를 공유하지 않는다 하자. $Y_k(0)=\mu_k-k<\mu_i-i=Y_i(0)$이고, $Y_k(y-1)<Y_i(y-1)$이라면 높이 $y$에서 두 구간이 서로소이고 $P_k$의 구간의 왼쪽 끝이 $P_i$의 구간의 왼쪽 끝보다 왼쪽에 있으므로 $Y_k(y)<Y_i(y-1)\leq Y_i(y)$이다. 따라서 $y$에 대한 귀납법으로 식 (2)를 얻는다.

특히 vertex를 공유하지 않는 path들의 끝점은 $x$좌표가 $Y_1(N)>Y_2(N)>\cdots>Y_n(N)$을 만족하고, $\lambda_i-i$ 또한 $i$에 대해 strictly decreasing이므로 이들이 정의하는 permutation은 항상 $\id$이다. 또 이웃한 $P_i,P_{i+1}$들에 대해 식 (2)가 성립하면 모든 $i<k$에 대해서도 성립한다.

이제 $u_i$에서 $v_i$로 가는 path $P_i$에 대하여, 오른쪽 edge들의 높이를 차례로 $\lambda/\mu$의 $i$번째 행에 적자. 이는 $(P_1,\ldots,P_n)$과 각 행이 weakly increasing인 채움 $T$ 사이의 전단사이고, $\operatorname{wt}(P_1)\cdots\operatorname{wt}(P_n)=\x^T$이다. $i$번째 행의 칸 $(i,c)$에 대하여 $T(i,c)\leq y$인 것은 $c\leq\mu_i+b_i(y)$인 것과 같다. 따라서 남은 것은 $T$의 열들이 strictly increasing인 것과, 모든 $i$에 대하여

$$\mu_{i+1}+b_{i+1}(y)\leq\mu_i+b_i(y-1)\qquad\text{for all $1\leq y\leq N$}\tag{3}$$

인 것이 동치임을 보이는 것이다. 식 (3)은 $k=i+1$일 때의 식 (2)를 다시 쓴 것이다. 우선 $T$의 열들이 strictly increasing이라 하고 $c=\mu_{i+1}+b_{i+1}(y)$라 하자. $c\leq\mu_i$이면 식 (3)은 자명하다. $c>\mu_i$이면 $\mu_{i+1}\leq\mu_i<c\leq\lambda_{i+1}\leq\lambda_i$이므로 $(i,c)$와 $(i+1,c)$는 모두 $\lambda/\mu$에 속하고, $T(i,c)<T(i+1,c)\leq y$로부터 $c\leq\mu_i+b_i(y-1)$을 얻는다. 거꾸로 식 (3)을 가정하고, $\lambda/\mu$에 속하는 $(i,c)$와 $(i+1,c)$에 대하여 $y=T(i+1,c)$라 하면 $c\leq\mu_{i+1}+b_{i+1}(y)\leq\mu_i+b_i(y-1)$이므로 $T(i,c)\leq y-1$이다.

**둘째 식.** $0\leq y\leq N$인 점 $(x,y)\in\mathbb{Z}^2$들을 vertex로 하고, $1\leq y\leq N$에 대하여 $(x,y-1)\rightarrow(x,y)$에 weight $1$, $(x,y-1)\rightarrow(x+1,y)$에 weight $\x_y$를 준 graph를 생각하자. $(a,0)$에서 $(b,N)$으로 가는 path들의 weight의 합은 $e_{b-a}(\x_1,\ldots,\x_N)$이다. $u_i=(\mu'_i-i,0)$, $v_i=(\lambda'_i-i,N)$이라 하면 주어진 행렬식은 앞에서와 같이 $u_i$에서 $v_j$로 가는 path들에 대한 행렬식의 transpose이다.

$u_i$에서 시작하는 path $P_i$는 각각의 높이 $y$에서 정확히 하나의 vertex를 지나며, 그 $x$좌표 $Y_i(y)$는 $y$가 $1$만큼 커질 때 $0$ 또는 $1$만큼 커진다. $i<k$에 대하여 $Y_i(0)>Y_k(0)$이고 $Y_i-Y_k$는 한 번에 많아야 $1$만큼 변하는 정수값 함수이므로, $P_i$와 $P_k$가 vertex를 공유하지 않는 것은 모든 $y$에서 $Y_i(y)>Y_k(y)$인 것과 동치이다. 따라서 vertex를 공유하지 않는 path들이 정의하는 permutation은 $\id$이고, 이 조건은 이웃한 path들에 대해서만 확인하면 된다.

$u_j$에서 $v_j$로 가는 $P_j$가 대각선 방향의 edge를 사용하는 높이 $y$들을 차례로 $\lambda/\mu$의 $j$번째 열에 적으면, 이는 $(P_1,\ldots,P_n)$과 각 열이 strictly increasing인 채움 $T$ 사이의 전단사를 준다. $j$번째 열에서 $y$ 이하인 숫자의 개수를 $a_j(y)$라 하면 $Y_j(y)=\mu'_j-j+a_j(y)$이므로, $P_j$와 $P_{j+1}$이 vertex를 공유하지 않는 것은 모든 $y$에 대하여

$$\mu'_{j+1}+a_{j+1}(y)\leq\mu'_j+a_j(y)\tag{4}$$

인 것과 같다. $T$의 행들이 weakly increasing이라 하고 $r=\mu'_{j+1}+a_{j+1}(y)$라 하자. $r\leq\mu'_j$이면 식 (4)는 자명하고, 그렇지 않으면 $(r,j)$와 $(r,j+1)$이 모두 $\lambda/\mu$에 속하고 $T(r,j)\leq T(r,j+1)\leq y$이므로 $r\leq\mu'_j+a_j(y)$이다. 거꾸로 식 (4)를 가정하고, $\lambda/\mu$에 속하는 $(r,j)$와 $(r,j+1)$에 대하여 $y=T(r,j+1)$이라 하면 $r\leq\mu'_{j+1}+a_{j+1}(y)\leq\mu'_j+a_j(y)$이므로 $T(r,j)\leq y$이다.
:::

다음 그림은 $\lambda=(3,2)$, $N=4$인 경우에 첫째 식의 증명에 나오는 path들을 그린 것이다.

{% diagram Math/Algebraic_Combinatorics/Schur_Functions-2.svg width="34.97em" alt="shape (3,2)의 두 채움에 대응되는 lattice path의 쌍" %}

왼쪽은 semistandard tableau에 대응되는, vertex를 공유하지 않는 두 path이다. 오른쪽의 채움은 둘째 열이 strictly increasing이 아니며, 대응되는 두 path는 $(0,2)$에서 만난다. 이 점 이후의 부분을 서로 바꾸면 $u_1$에서 $v_2$로, $u_2$에서 $v_1$로 가는 두 path를 얻고, 이는 $\det\begin{pmatrix}h_3&h_4\\h_1&h_2\end{pmatrix}=h_3h_2-h_4h_1$에서 $h_4h_1$의 항이다.

::: 따름정리 7
$\omega(s_{\lambda/\mu})=s_{\lambda'/\mu'}$이다. 특히 $\omega(s_\lambda)=s_{\lambda'}$이다.
:::
::: 증명
$\omega(h_k)=e_k$이므로 [정리 6](#thm6){: data-lid="448pp" }의 첫째 식에 $\omega$를 취하면 $\det(e_{\lambda_i-\mu_j-i+j})$이고, 이는 $\lambda'/\mu'$에 대한 둘째 식이다.
:::

::: 예시 8
$\lambda=(3,1)$이면 $\lambda'=(2,1,1)$이므로 [정리 6](#thm6){: data-lid="a3y2o" }의 두 식은

$$s_{(3,1)}=\det\begin{pmatrix}h_3&h_4\\1&h_1\end{pmatrix}=h_3h_1-h_4,\qquad s_{(3,1)}=\det\begin{pmatrix}e_2&e_3&e_4\\1&e_1&e_2\\0&1&e_1\end{pmatrix}=e_2e_1^2-e_2^2-e_3e_1+e_4$$

이다. $h_3h_1=m_{(4)}+2m_{(3,1)}+2m_{(2,2)}+3m_{(2,1,1)}+4m_{(1,1,1,1)}$에서 $h_4$를 빼면 [예시 4](#ex4){: data-lid="8zj6r" }의 결과를 얻는다.
:::

## Bialternant 공식

변수가 $n$개인 경우 $\ell(\lambda)\leq n$인 $\lambda$에 대하여 $\rho_n(s_\lambda)=s_\lambda(\x_1,\ldots,\x_n)$은 두 행렬식의 비로 나타난다. $\alpha=(\alpha_1,\ldots,\alpha_n)\in\mathbb{N}^n$에 대하여

$$a_\alpha=\det\bigl(\x_i^{\alpha_j}\bigr)_{1\leq i,j\leq n}$$

으로 정의하고 $\delta=(n-1,n-2,\ldots,0)$이라 하자. $a_\delta$는 Vandermonde 행렬식 $\prod_{i<j}(\x_i-\x_j)$이다.

::: 정리 9
$\ell(\lambda)\leq n$이면

$$s_\lambda(\x_1,\ldots,\x_n)=\frac{a_{\lambda+\delta}}{a_\delta}$$

이다.
:::
::: 증명
$n$개의 변수 중 $\x_i$를 제외한 $n-1$개의 변수에 대한 $k$번째 elementary symmetric polynomial을 $e_k^{(i)}$라 하자. $n$개의 변수에서 $H(\t)=\prod_{j=1}^n(1-\x_j\t)^{-1}$이므로

$$H(\t)\sum_{k=0}^{n-1}(-1)^ke_k^{(i)}\t^k=\prod_{j=1}^n\frac{1}{1-\x_j\t}\prod_{j\neq i}(1-\x_j\t)=\frac{1}{1-\x_i\t}$$

이고, 양변의 $\t^m$의 계수를 비교하고 $k=n-j$로 두면 임의의 $m\geq 0$에 대하여

$$\sum_{j=1}^nh_{m-n+j}(-1)^{n-j}e_{n-j}^{(i)}=\x_i^m$$

을 얻는다. 따라서 행렬 $M=\bigl((-1)^{n-j}e_{n-j}^{(i)}\bigr)_{j,i}$와 임의의 $\alpha\in\mathbb{N}^n$에 대하여

$$\bigl(h_{\alpha_l-n+j}\bigr)_{l,j}M=\bigl(\x_i^{\alpha_l}\bigr)_{l,i},\qquad\det\bigl(h_{\alpha_l-n+j}\bigr)_{l,j}\det M=a_\alpha$$

이다. $\alpha=\delta$인 경우 $h_{\delta_l-n+j}=h_{j-l}$이므로 왼쪽 행렬은 대각성분이 $1$인 상삼각행렬이고, $\det M=a_\delta$이다. $\alpha=\lambda+\delta$인 경우 $h_{\alpha_l-n+j}=h_{\lambda_l-l+j}$이므로 [정리 6](#thm6){: data-lid="69lo1" }에 의하여 $a_{\lambda+\delta}=s_\lambda(\x_1,\ldots,\x_n)a_\delta$이다.
:::

즉 [\[다중선형대수학\] §대칭텐서, ⁋정의 16](/ko/math/multilinear_algebra/symmetric_tensors#def16){: data-lid="3bcar" }에서 정의한 Schur polynomial은 우리가 정의한 $s_\lambda$의 $\rho_n$에 의한 image이다. 이로써 [\[다중선형대수학\] §대칭텐서, ⁋참고 17](/ko/math/multilinear_algebra/symmetric_tensors#rmk17){: data-lid="wa6pq" }에서 나열한 Schur polynomial의 세 가지 표현이 모두 같다는 것이 증명되었다. Bialternant 공식의 우변에서는 $s_\lambda$가 symmetric이라는 것이 분명하지만 계수가 음이 아니라는 것은 드러나지 않는다.

## Cauchy identity

두 묶음의 변수 $\x_1,\x_2,\ldots$와 $\y_1,\y_2,\ldots$를 생각하고, symmetric function $f$에 각각을 대입한 것을 $f(x)$, $f(y)$로 적자. 다음의 formal power series

$$\Omega(x,y)=\prod_{i,j\geq 1}\frac{1}{1-\x_i\y_j}$$

는 $\x$들과 $\y$들 각각에 대해 symmetric이다.

::: 정리 10 (Cauchy)
다음의 식

$$\Omega(x,y)=\sum_\lambda h_\lambda(x)m_\lambda(y)=\sum_\lambda z_\lambda^{-1}p_\lambda(x)p_\lambda(y)=\sum_\lambda s_\lambda(x)s_\lambda(y)$$

이 성립한다. 여기에서 합은 모든 partition $\lambda$에 대한 것이다.
:::
::: 증명
우선 $\Omega(x,y)=\prod_j\sum_{k\geq 0}h_k(x)\y_j^k$를 전개하면 $\y^\alpha$의 계수는 $\prod_jh_{\alpha_j}(x)$이고, 이는 $\alpha$를 재배열하여 얻은 partition $\lambda$에 대하여 $h_\lambda(x)$와 같다. 따라서 첫째 식을 얻는다. 둘째로, $\x_i\y_j$ 전체를 변수로 하는 symmetric function을 생각하면 $\Omega(x,y)$는 이 변수들에 대한 $\sum_kh_k$이고, 이 변수들에 대한 $p_k$는 $\sum_{i,j}\x_i^k\y_j^k=p_k(x)p_k(y)$이다. 따라서 [§대칭함수, ⁋정리 8](/ko/math/algebraic_combinatorics/symmetric_functions#thm8){: data-lid="ic5qt" }에서 둘째 식을 얻는다.

마지막 식의 양변에서 주어진 $\x^\alpha\y^\beta$의 계수는, $\x^\alpha$에 나타나는 변수들이 모두 $\x_1,\ldots,\x_n$에 속하는 $n$을 택하면 $\x_{n+1}=\x_{n+2}=\cdots=0$을 대입하여도 변하지 않는다. 따라서 임의의 $n$에 대하여 $\x$가 $n$개인 경우에 보이면 충분하다. $\alpha\in\mathbb{N}^n$에 대하여 $h_\alpha=\prod_ih_{\alpha_i}$라 하면, 첫째 식에서와 같은 방법으로 $\Omega(x,y)=\sum_{\alpha\in\mathbb{N}^n}h_\alpha(y)\x^\alpha$이므로

$$\begin{aligned}
a_\delta(x)\Omega(x,y)&=\sum_{\sigma\in S_n}\sgn(\sigma)\prod_{i=1}^n\x_i^{n-\sigma(i)}\sum_{\alpha\in\mathbb{N}^n}h_\alpha(y)\x^\alpha\\
&=\sum_{\beta\in\mathbb{N}^n}\x^\beta\sum_{\sigma\in S_n}\sgn(\sigma)\prod_{i=1}^nh_{\beta_i-n+\sigma(i)}(y)\\
&=\sum_{\beta\in\mathbb{N}^n}\x^\beta\det\bigl(h_{\beta_i-n+j}(y)\bigr)_{1\leq i,j\leq n}
\end{aligned}$$

이다. $\beta$의 두 성분이 같으면 행렬식은 $0$이다. $\beta$의 성분들이 모두 다르면 이를 감소하는 순서로 재배열한 것은 $\ell(\lambda)\leq n$인 유일한 partition $\lambda$에 대하여 $\lambda+\delta$ 꼴이고, 이 때 행렬식은 재배열하는 permutation의 부호와 $\det(h_{\lambda_i-i+j}(y))=s_\lambda(y)$의 곱이다. 하나의 $\lambda$에 대응되는 $\beta$들에 대하여 부호와 $\x^\beta$의 곱을 더하면 $a_{\lambda+\delta}(x)$이므로

$$a_\delta(x)\Omega(x,y)=\sum_{\ell(\lambda)\leq n}a_{\lambda+\delta}(x)s_\lambda(y)$$

이고, 양변을 $a_\delta(x)$로 나누면 [정리 9](#thm9){: data-lid="uzegy" }에 의하여 원하는 식을 얻는다. $\ell(\lambda)>n$이면 $s_\lambda(\x_1,\ldots,\x_n)=0$이므로 합은 모든 $\lambda$에 대한 것으로 써도 된다.
:::

## Hall inner product

[정리 10](#thm10){: data-lid="2v784" }은 $\Omega(x,y)$를 세 쌍의 basis $(h_\lambda,m_\lambda)$, $(z_\lambda^{-1}p_\lambda,p_\lambda)$, $(s_\lambda,s_\lambda)$로 전개한 것이다. 이 가운데 첫째 쌍이 서로 dual basis가 되도록 bilinear form을 정의하면, 나머지 두 쌍도 이 bilinear form에 대하여 서로 dual이 된다는 것을 보일 수 있다.

::: 정의 11
$h_\lambda$들과 $m_\lambda$들이 $\Lambda$의 basis라는 사실을 이용하여, $\Lambda$ 위의 $\mathbb{Z}$-bilinear form을

$$\langle h_\lambda,m_\mu\rangle=\delta_{\lambda\mu}$$

로 정의한다. 이를 *Hall inner product*라 부르고, 같은 식으로 $\Lambda_\mathbb{Q}$ 위의 $\mathbb{Q}$-bilinear form도 정의한다.
:::

정의에 의하여 $\langle h_\mu,f\rangle$는 $f$의 $\x^\mu$의 계수이다. 이 정의만으로는 $\langle -,-\rangle$가 symmetric인지도 분명하지 않은데, 이는 다음과 같이 $\Omega(x,y)$가 $x$와 $y$를 바꾸는 것에 대해 invariant라는 것으로부터 얻어진다.

::: 보조정리 12
각각의 $k$에 대하여 $(u_\lambda)_{\lambda\vdash k}$와 $(v_\lambda)_{\lambda\vdash k}$가 $\Lambda_\mathbb{Q}^k$의 basis라 하자. 그럼 모든 $\lambda,\mu$에 대하여 $\langle u_\lambda,v_\mu\rangle=\delta_{\lambda\mu}$인 것과 $\sum_\lambda u_\lambda(x)v_\lambda(y)=\Omega(x,y)$인 것은 동치이다.
:::
::: 증명
$k$를 고정하고 $u_\lambda=\sum_\rho a_{\lambda\rho}h_\rho$, $v_\mu=\sum_\tau b_{\mu\tau}m_\tau$라 하여 정사각행렬 $(a_{\lambda\rho})$와 $(b_{\mu\tau})$를 각각 $U,V$라 하자. $\langle u_\lambda,v_\mu\rangle=\sum_\rho a_{\lambda\rho}b_{\mu\rho}$이므로 첫째 조건은 모든 $k$에 대하여 $UV^t=I$인 것이다. 한편

$$\sum_{\lambda\vdash k}u_\lambda(x)v_\lambda(y)=\sum_{\rho,\tau}\left(\sum_\lambda a_{\lambda\rho}b_{\lambda\tau}\right)h_\rho(x)m_\tau(y)$$

이고 $h_\rho(x)m_\tau(y)$들은 일차독립이므로, [정리 10](#thm10){: data-lid="ta0gg" }에 의하여 둘째 조건은 $U^tV=I$인 것이다. $UV^t=I$는 $V^tU=I$와 같고, 이를 transpose하면 $U^tV=I$이다.
:::

::: 정리 13
Hall inner product는 symmetric이고 positive definite이며, 다음이 성립한다.

1. $\langle p_\lambda,p_\mu\rangle=z_\lambda\delta_{\lambda\mu}$이다.
2. $\langle s_\lambda,s_\mu\rangle=\delta_{\lambda\mu}$이다. 즉 $s_\lambda$들은 $\Lambda$의 orthonormal $\mathbb{Z}$-basis이다.
3. $\omega$는 isometry이다. 즉 $\langle\omega(f),\omega(g)\rangle=\langle f,g\rangle$이다.
4. $h_\mu=\sum_\lambda K_{\lambda\mu}s_\lambda$이고 $e_\mu=\sum_\lambda K_{\lambda'\mu}s_\lambda$이다.
:::
::: 증명
[정리 10](#thm10){: data-lid="0bxzp" }의 셋째 표현과 [보조정리 12](#lem12){: data-lid="ydsdi" }를 $u_\lambda=v_\lambda=s_\lambda$에 적용하면 둘째 결과를 얻는다. $\langle -,-\rangle$은 orthonormal basis를 가지므로 symmetric이고 positive definite이다. 첫째 결과는 같은 방법을 $u_\lambda=z_\lambda^{-1}p_\lambda$, $v_\lambda=p_\lambda$에 적용한 것이다. [따름정리 7](#cor7){: data-lid="54prp" }에 의하여 $\omega$는 orthonormal basis $s_\lambda$들의 permutation이므로 isometry이다. 마지막으로 $\langle h_\mu,s_\lambda\rangle$는 $s_\lambda$의 $\x^\mu$의 계수 $K_{\lambda\mu}$이므로 $h_\mu$에 대한 식을 얻고, 여기에 $\omega$를 취하면 $e_\mu=\sum_\lambda K_{\lambda\mu}s_{\lambda'}$이다.
:::

[정리 10](#thm10){: data-lid="wnamt" }의 마지막 식에서 $\y$에 대한 symmetric function들에만 $\omega$를 취할 수도 있다. $\Omega(x,y)=\sum_\lambda h_\lambda(x)m_\lambda(y)=\sum_\lambda m_\lambda(x)h_\lambda(y)$의 마지막 식에 이를 적용하면 $\sum_\lambda m_\lambda(x)e_\lambda(y)$이고, 이는 $\prod_i\sum_{k\geq 0}e_k(y)\x_i^k$를 전개한 것이므로 *dual Cauchy identity*

$$\prod_{i,j\geq 1}(1+\x_i\y_j)=\sum_\lambda s_\lambda(x)s_{\lambda'}(y)$$

를 얻는다.

::: 예시 14
$s_\lambda$들이 orthonormal이므로 임의의 $f\in\Lambda$는 $f=\sum_\lambda\langle f,s_\lambda\rangle s_\lambda$로 전개되고, 특히 $\langle f,f\rangle$는 계수들의 제곱의 합이다. $\langle p_3,p_3\rangle=z_{(3)}=3$이므로 $p_3$은 서로 다른 세 Schur function의 부호를 준 합이다. 이를 직접 구하기 위해 [명제 3](#prop3){: data-lid="x7orl" }의 삼각행렬을 이용하자. $s_{(3)}=m_{(3)}+m_{(2,1)}+m_{(1,1,1)}$, $s_{(2,1)}=m_{(2,1)}+2m_{(1,1,1)}$, $s_{(1,1,1)}=m_{(1,1,1)}$이므로

$$p_3=m_{(3)}=s_{(3)}-s_{(2,1)}+s_{(1,1,1)}$$

이다. 비슷하게 $\langle p_4,p_4\rangle=4$이고 $p_4=s_{(4)}-s_{(3,1)}+s_{(2,1,1)}-s_{(1,1,1,1)}$이다. 여기에는 $s_{(2,2)}$가 나타나지 않는다.
:::

---

**참고문헌**

**[Mac]** I. G. Macdonald, *Symmetric functions and Hall polynomials*, 2nd ed., Oxford University Press, 1995.  
**[Sta]** R. P. Stanley, *Enumerative combinatorics, Volume 2*, Cambridge University Press, 1999.  
**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.
