---
title: "Littlewood–Richardson 규칙"
description: "두 Schur function의 곱을 Schur function들로 전개한 계수인 Littlewood–Richardson 수를 정의한다. Pieri 규칙을 증명한 후, RSK correspondence를 이용하여 이 계수들이 lattice word 조건을 만족하는 skew tableau의 개수임을 증명한다."
excerpt: "Littlewood–Richardson 수, Pieri 규칙, reverse lattice word와 Littlewood–Richardson 규칙의 증명"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/littlewood_richardson_rule
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 4

published: false

---

Schur function들은 $\Lambda$의 $\mathbb{Z}$-basis이므로 두 Schur function의 곱은 다시 Schur function들의 정수계수 일차결합이다. 이 글에서는 이 계수들을 계산한다. 이들이 음이 아닌 정수라는 것부터가 정의에서는 분명하지 않은데, 우리의 목표는 이들이 특정한 조건을 만족하는 skew tableau의 개수임을 보이는 것이다. 특별한 언급이 없으면 tableau는 semistandard tableau를 뜻하고, shape이 $\nu/\lambda$인 tableau를 이야기할 때에는 $\lambda\subseteq\nu$인 것으로 약속한다.

## Littlewood–Richardson 수

::: 정의 1
Partition $\lambda,\mu,\nu$에 대하여, 다음의 식

$$s_\lambda s_\mu=\sum_\nu c_{\lambda\mu}^\nu s_\nu$$

으로 정해지는 정수 $c_{\lambda\mu}^\nu$를 *Littlewood–Richardson 수*라 부른다.
:::

$s_\lambda$들은 Hall inner product에 대해 orthonormal이므로 $c_{\lambda\mu}^\nu=\langle s_\lambda s_\mu,s_\nu\rangle$이다. ([§Schur function, ⁋정리 13](/ko/math/algebraic_combinatorics/schur_functions#thm13){: data-lid="qvmzl" }) 또 degree를 비교하면 $\lvert\nu\rvert\neq\lvert\lambda\rvert+\lvert\mu\rvert$일 때 $c_{\lambda\mu}^\nu=0$이다. 같은 수가 skew Schur function의 전개에서도 나타난다. 편의상 $\lambda\not\subseteq\nu$이면 $s_{\nu/\lambda}=0$으로 둔다.

::: 명제 2
다음이 성립한다.

1. $s_{\nu/\lambda}=\sum_\mu c_{\lambda\mu}^\nu s_\mu$이다. 따라서 임의의 $f\in\Lambda$에 대하여 $\langle s_{\nu/\lambda},f\rangle=\langle s_\nu,s_\lambda f\rangle$이다.
2. $c_{\lambda\mu}^\nu=c_{\mu\lambda}^\nu=c_{\lambda'\mu'}^{\nu'}$이다.
3. $c_{\lambda\mu}^\nu\neq 0$이면 $\lambda\subseteq\nu$이고 $\mu\subseteq\nu$이다.
:::
::: 증명
1. 두 묶음의 변수 $\x_1,\x_2,\ldots$와 $\y_1,\y_2,\ldots$를 합친 것을 $s_\nu$에 대입한 것을 $s_\nu(x,y)$로 적자. 우선 다음의 식

    $$s_\nu(x,y)=\sum_\lambda s_\lambda(x)s_{\nu/\lambda}(y)\tag{1}$$

    을 보인다. 양변에 $\x_{n+1}=\x_{n+2}=\cdots=0$을 대입한 식이 모든 $n$에 대하여 성립하면 충분하다. $s_\nu$는 symmetric function이므로 변수를 $\x_1,\ldots,\x_n,\y_1,\y_2,\ldots$의 순서로 대입해도 된다. 그럼 $s_\nu(x,y)$는 shape이 $\nu$인 tableau들에 대한 합이고, 각각의 tableau에서 $n$ 이하의 숫자가 적힌 칸들은 어떤 partition $\lambda\subseteq\nu$를 이룬다. $\lambda$를 고정하면 이러한 tableau는 $n$ 이하의 숫자만을 사용한 shape $\lambda$의 tableau와, $n$보다 큰 숫자만을 사용한 shape $\nu/\lambda$의 tableau의 쌍과 같으므로 식 (1)을 얻는다.

    이제 셋째 묶음의 변수 $\z_1,\z_2,\ldots$에 대하여 [§Schur function, ⁋정리 10](/ko/math/algebraic_combinatorics/schur_functions#thm10){: data-lid="lkawy" }을 세 번 적용하면

    $$\sum_\nu s_\nu(x,y)s_\nu(z)=\prod_{i,k}\frac{1}{1-\x_i\z_k}\prod_{j,k}\frac{1}{1-\y_j\z_k}=\sum_{\lambda,\mu}s_\lambda(x)s_\mu(y)s_\lambda(z)s_\mu(z)=\sum_{\lambda,\mu,\nu}c_{\lambda\mu}^\nu s_\lambda(x)s_\mu(y)s_\nu(z)$$

    이다. 좌변에 식 (1)을 대입하고 $s_\lambda(x)s_\nu(z)$의 계수를 비교하면 첫째 식을 얻는다. 둘째 식은 $f=s_\mu$일 때 양변이 모두 $c_{\lambda\mu}^\nu$이므로 성립한다.

2. 첫째 등호는 $s_\lambda s_\mu=s_\mu s_\lambda$로부터 얻어진다. $\omega$는 $s_\lambda$를 $s_{\lambda'}$으로 옮기는 ring homomorphism이므로 ([§Schur function, ⁋따름정리 7](/ko/math/algebraic_combinatorics/schur_functions#cor7){: data-lid="fvs4i" }) 정의의 식에 $\omega$를 취하면 둘째 등호를 얻는다.

3. $\lambda\not\subseteq\nu$이면 $s_{\nu/\lambda}=0$이므로 첫째 결과에 의하여 $c_{\lambda\mu}^\nu=0$이다. $\mu$에 대해서는 둘째 결과의 첫째 등호를 사용하면 된다.
:::

즉 $s_{\nu/\lambda}$는 $s_\lambda$를 곱하는 연산의 adjoint를 $s_\nu$에 적용한 것이다. 이 관점에서 $s_\lambda$와의 곱을 계산하는 것은 skew shape의 tableau를 세는 문제로 바뀐다.

## Pieri 규칙

$\mu$가 한 행이나 한 열로 이루어진 경우 위의 관점은 바로 답을 준다. Skew shape $\nu/\lambda$의 각 열에 칸이 많아야 하나 있을 때 이를 *horizontal strip*이라 부르고, 각 행에 칸이 많아야 하나 있을 때 *vertical strip*이라 부른다. $\nu/\lambda$가 horizontal strip인 것은 모든 $i$에 대하여 $\nu_{i+1}\leq\lambda_i$인 것, 즉

$$\nu_1\geq\lambda_1\geq\nu_2\geq\lambda_2\geq\cdots$$

인 것과 같다. 가령 $\nu/(3,1)$이 두 개의 칸을 갖는 horizontal strip인 $\nu$는 다음의 다섯 개이다.

{% diagram Math/Algebraic_Combinatorics/Littlewood_Richardson_Rule-1.svg width="40.97em" alt="(3,1)에 칸 두 개의 horizontal strip을 추가하는 다섯 방법" %}

::: 정리 3 (Pieri)
Partition $\lambda$와 $k\geq 0$에 대하여

$$h_ks_\lambda=\sum_\nu s_\nu,\qquad e_ks_\lambda=\sum_\nu s_\nu$$

이다. 첫째 식의 합은 $\nu/\lambda$가 $k$개의 칸을 갖는 horizontal strip인 $\nu$ 전체에 대한 것이고, 둘째 식의 합은 $\nu/\lambda$가 $k$개의 칸을 갖는 vertical strip인 $\nu$ 전체에 대한 것이다.
:::
::: 증명
$h_ks_\lambda$에서 $s_\nu$의 계수는 [명제 2](#prop2){: data-lid="pkun3" }에 의하여 $\langle s_\nu,s_\lambda h_k\rangle=\langle s_{\nu/\lambda},h_k\rangle$이다. $\langle h_k,m_\mu\rangle=\delta_{(k)\mu}$이므로 이는 $s_{\nu/\lambda}$에서 $\x_1^k$의 계수, 즉 모든 칸에 $1$이 적힌 shape $\nu/\lambda$의 tableau의 개수이다. 단, $\lvert\nu/\lambda\rvert=k$여야 한다. 모든 칸에 $1$을 적은 것은 행에 대한 조건을 항상 만족하고, 열에 대한 조건을 만족하는 것은 각 열에 칸이 많아야 하나 있는 것과 같다. 둘째 식은 $\lambda'$에 대한 첫째 식에 $\omega$를 취한 것이다.
:::

$\varnothing$에서 시작하여 $h_{\mu_1},h_{\mu_2},\ldots$를 차례로 곱하면 [정리 3](#thm3){: data-lid="xolgm" }에 의하여 $h_\mu$에서 $s_\nu$의 계수는 horizontal strip들을 차례로 추가하여 $\nu$에 이르는 방법의 수이다. $i$번째로 추가한 strip의 칸에 $i$를 적으면 이는 shape이 $\nu$이고 weight가 $\mu$인 tableau의 개수이므로, 우리는 $h_\mu=\sum_\nu K_{\nu\mu}s_\nu$를 다시 얻는다.

[§Schur function, ⁋정리 6](/ko/math/algebraic_combinatorics/schur_functions#thm6){: data-lid="utrdd" }에 의하여 임의의 $s_\mu$는 $h_k$들의 polynomial이므로, 원리적으로는 [정리 3](#thm3){: data-lid="ryn25" }만으로 모든 $c_{\lambda\mu}^\nu$를 계산할 수 있다.

::: 예시 4
$s_{(2,1)}=h_2h_1-h_3$이므로 $s_{(2,1)}^2=h_2(h_1s_{(2,1)})-h_3s_{(2,1)}$이다. 우선 $h_1s_{(2,1)}=s_{(3,1)}+s_{(2,2)}+s_{(2,1,1)}$이고, 여기에 $h_2$를 곱하면

$$\begin{aligned}
h_2s_{(3,1)}&=s_{(5,1)}+s_{(4,2)}+s_{(4,1,1)}+s_{(3,3)}+s_{(3,2,1)},\\
h_2s_{(2,2)}&=s_{(4,2)}+s_{(3,2,1)}+s_{(2,2,2)},\\
h_2s_{(2,1,1)}&=s_{(4,1,1)}+s_{(3,2,1)}+s_{(3,1,1,1)}+s_{(2,2,1,1)}
\end{aligned}$$

이다. 이들의 합에서 $h_3s_{(2,1)}=s_{(5,1)}+s_{(4,2)}+s_{(4,1,1)}+s_{(3,2,1)}$을 빼면

$$s_{(2,1)}^2=s_{(4,2)}+s_{(4,1,1)}+s_{(3,3)}+2s_{(3,2,1)}+s_{(3,1,1,1)}+s_{(2,2,2)}+s_{(2,2,1,1)}$$

이다. 즉 $c_{(2,1)(2,1)}^{(3,2,1)}=2$이다.
:::

이 계산에서는 항들이 상쇄되어 최종적인 계수가 음이 아니라는 것이 드러나지 않는다. 이제 상쇄가 없는 공식을 구하자.

## Tableau의 곱과 skew tableau

Tableau $T,U$에 대하여, 두 row word를 이어 붙인 word $w(T)w(U)$의 insertion tableau

$$T\cdot U=P\bigl(w(T)w(U)\bigr)$$

를 이들의 *곱*이라 하자. $w\sim w'$이면 앞뒤에 같은 word를 붙인 것들도 서로 Knuth equivalent이므로, [§RSK 대응, ⁋따름정리 15](/ko/math/algebraic_combinatorics/rsk_correspondence#cor15){: data-lid="o1xvg" }에 의하여 임의의 word $w_1,w_2$에 대하여 $P(w_1w_2)=P(w_1)\cdot P(w_2)$이다. 또 $T\cdot U$의 weight는 $T$와 $U$의 weight의 합이므로

$$s_\lambda s_\mu=\sum_{(T,U)}\x^T\x^U=\sum_{(T,U)}\x^{T\cdot U}\tag{2}$$

이다. 여기에서 합은 shape이 각각 $\lambda,\mu$인 tableau의 쌍 $(T,U)$ 전체에 대한 것이다. 따라서 $c_{\lambda\mu}^\nu$를 구하기 위해서는 주어진 tableau $V$가 $T\cdot U$로 몇 번 나타나는지를 세면 된다. 이 횟수가 $V$의 shape에만 의존한다는 것은 다음 명제에서 함께 얻는다.

Shape이 $\nu/\lambda$인 tableau $S$에 대해서도 맨 아래 행부터 차례로, 각 행은 왼쪽에서 오른쪽으로 읽어 얻는 word를 row word라 부르고 $w(S)$로 적는다.

::: 명제 5
Shape이 $\nu$인 tableau $V$와 shape이 $\mu$인 tableau $U_0$을 고정하자. 그럼 다음의 두 집합

$$\{(T,U)\mid\text{$T$ has shape $\lambda$, $U$ has shape $\mu$, }T\cdot U=V\},\qquad\{S\mid\text{$S$ has shape $\nu/\lambda$, }P(w(S))=U_0\}$$

사이에 전단사가 존재한다. 단, $\lambda\not\subseteq\nu$이면 둘째 집합은 공집합으로 둔다.
:::
::: 증명
두 집합을 각각 정수행렬들의 한 집합 $\mathcal{B}$와 대응시킨다. 행렬 $B$를 위아래의 두 부분으로 나누면, 두 부분의 insertion tableau로부터 $(T,U)$를 얻고 $B$의 recording tableau로부터 $S$를 얻는다. $\mathcal{B}$를 정의하기 전에 이 두 가지를 먼저 확인하자.

$\ell=\ell(\lambda)$라 하고, $i$번째 행의 모든 칸에 $i$를 적은 shape $\lambda$의 tableau를 $T_\lambda$라 하자. 음이 아닌 정수행렬 $B$에 대하여 $B$의 처음 $\ell$개의 행으로 이루어진 행렬을 $C$, 나머지 행들로 이루어진 행렬을 $A$라 하자. [§RSK 대응, ⁋정리 4](/ko/math/algebraic_combinatorics/rsk_correspondence#thm4){: data-lid="ox72z" }의 $B$에 대응되는 쌍들의 수열은 $C$에 대응되는 것 뒤에, $A$에 대응되는 것의 첫째 성분에 $\ell$을 더한 것을 이어 붙인 것이다. 따라서

$$P(B)=P(C)\cdot P(A)\tag{3}$$

이고, $Q(B)$에서 $\ell$ 이하의 숫자가 적힌 부분은 $Q(C)$이다. $Q(B)$에서 $\ell$보다 큰 숫자가 적힌 부분에서 모든 숫자에서 $\ell$을 뺀 것을 $S$라 하면, $S$는 skew shape의 tableau이다.

이 때 $P(w(S))=Q(A)$임을 보이자. $B^t$에 대응되는 word를 $w$라 하면 [§RSK 대응, ⁋정리 9](/ko/math/algebraic_combinatorics/rsk_correspondence#thm9){: data-lid="anvpm" }에 의하여 $P(w)=P(B^t)=Q(B)$이므로 $w\sim w(Q(B))$이다. ([§RSK 대응, ⁋명제 12](/ko/math/algebraic_combinatorics/rsk_correspondence#prop12){: data-lid="g8yud" }) 두 word에서 $\ell$ 이하의 숫자들을 모두 지워도 이들은 여전히 Knuth equivalent이다. 하나의 elementary Knuth transformation에 나오는 $x,y,z$ 중 $x$는 $y$나 $z$보다 크지 않으므로, 이 가운데 지워지는 숫자가 있으면 $x$도 지워지고, $x$가 지워지면 남은 두 word는 같아지기 때문이다. $w(Q(B))$에서 $\ell$ 이하의 숫자들을 지우고 남은 숫자들에서 $\ell$을 빼면 $w(S)$이고, $w$에 같은 과정을 적용하면 $A^t$에 대응되는 word이다. $B^t$에 대응되는 쌍들의 수열에서 둘째 성분이 $\ell$보다 큰 것들만 남긴 것이 $A^t$에 대응되는 수열의 둘째 성분에 $\ell$을 더한 것이기 때문이다. 따라서 $w(S)\sim w(A^t)$이고 $P(w(S))=P(A^t)=Q(A)$이다. 여기에서 $w(A^t)$는 $A^t$에 대응되는 word이다.

이제 $P(B)=V$, $Q(C)=T_\lambda$, $Q(A)=U_0$을 모두 만족하는 $B$들의 집합을 $\mathcal{B}$라 하고, $\mathcal{B}$가 두 집합 각각과 일대일로 대응됨을 보이자. 첫째 집합의 $(T,U)$에 대하여, [§RSK 대응, ⁋정리 4](/ko/math/algebraic_combinatorics/rsk_correspondence#thm4){: data-lid="w33hk" }에 의하여 $(P(C),Q(C))=(T,T_\lambda)$인 $C$와 $(P(A),Q(A))=(U,U_0)$인 $A$가 유일하게 존재한다. $Q(C)=T_\lambda$이므로 $C$는 처음 $\ell$개의 행에서만 $0$이 아니고, 식 (3)에 의하여 이들을 합친 $B$는 $\mathcal{B}$에 속한다. 거꾸로 $B\in\mathcal{B}$에 대하여 $(P(C),P(A))$는 첫째 집합에 속하고, 두 대응은 서로의 역이다.

다음으로 $B\in\mathcal{B}$에 대하여 $Q(B)$의 shape은 $V$의 shape $\nu$와 같고 $\ell$ 이하의 숫자가 적힌 부분은 $T_\lambda$이므로, 위에서 정의한 $S$의 shape은 $\nu/\lambda$이고 $P(w(S))=Q(A)=U_0$이다. 거꾸로 둘째 집합의 $S$가 주어지면, $\lambda$에는 $T_\lambda$를, $\nu/\lambda$에는 $S$의 숫자들에 $\ell$을 더한 것을 적은 $Q$는 shape이 $\nu$인 tableau이다. $(P(B),Q(B))=(V,Q)$인 유일한 $B$에 대하여 $Q(C)=T_\lambda$이고 $Q(A)=P(w(S))=U_0$이므로 $B\in\mathcal{B}$이다. 이 두 대응도 서로의 역이다. $\lambda\not\subseteq\nu$이면 $\mathcal{B}$는 공집합이다.
:::

특히 두 집합의 크기는 $V$와 $U_0$의 선택과 무관하고 이들의 shape에만 의존한다. 첫째 집합은 $U_0$과, 둘째 집합은 $V$와 무관하게 정의되었기 때문이다. 이로부터 다음을 얻는다.

::: 따름정리 6
Shape이 $\mu$인 임의의 tableau $U_0$에 대하여, $c_{\lambda\mu}^\nu$는 shape이 $\nu/\lambda$이고 $P(w(S))=U_0$인 tableau $S$의 개수이다. 특히 $c_{\lambda\mu}^\nu\geq 0$이다.
:::
::: 증명
이러한 $S$의 개수를 $N_\nu$라 하면 [명제 5](#prop5){: data-lid="ke9sq" }에 의하여 shape이 $\nu$인 임의의 $V$는 식 (2)의 $T\cdot U$로 정확히 $N_\nu$번 나타난다. 따라서

$$s_\lambda s_\mu=\sum_\nu N_\nu\sum_V\x^V=\sum_\nu N_\nu s_\nu$$

이다. 안쪽의 합은 shape이 $\nu$인 tableau $V$ 전체에 대한 것이다.
:::

## Littlewood–Richardson 규칙

[따름정리 6](#cor6){: data-lid="v7v24" }에서 $U_0$을 잘 고르면 $P(w(S))=U_0$이라는 조건을 $w(S)$에서 바로 확인할 수 있다. [명제 5](#prop5){: data-lid="o8aa6" }의 증명에서와 같이, $i$번째 행의 모든 칸에 $i$를 적은 shape $\mu$의 tableau를 $T_\mu$라 하자. 이는 shape과 weight가 모두 $\mu$인 유일한 tableau이다.

Word $w=v_1v_2\cdots v_m$이 *reverse lattice word*라는 것은, 모든 $1\leq r\leq m$과 $i\geq 1$에 대하여 $v_rv_{r+1}\cdots v_m$에서 $i$의 개수가 $i+1$의 개수보다 작지 않은 것이다. 즉 $w$를 뒤에서부터 읽을 때 어느 순간에도 지금까지 읽은 $i$의 개수가 $i+1$의 개수 이상이어야 한다.

::: 보조정리 7
Word $w$가 reverse lattice word인 것과, 어떤 partition $\mu$에 대하여 $P(w)=T_\mu$인 것은 동치이다. 이 때 $\mu$는 $w$의 weight이다.
:::
::: 증명
우선 reverse lattice word라는 조건이 elementary Knuth transformation에 대해 invariant임을 보이자. 이 조건은 $w$의 suffix $v_r\cdots v_m$들에 대한 조건이고, suffix에서 $i$의 개수가 $i+1$의 개수 이상이라는 것을 이 suffix가 $i$에서 좋다고 하자. 변환에 나오는 세 숫자 뒤의 word를 $b$라 하면, 변환의 전후에 서로 다른 숫자들로 이루어진 suffix는 하나씩뿐이다. 따라서 변환 전의 word가 reverse lattice word라 가정하고 변환 후의 이 suffix 하나가 모든 $i$에서 좋다는 것을 보이면 된다. Word $u$에서 $i$의 개수를 $n_i(u)$로 적자. 좋은 suffix의 앞에 $j$를 추가하면 $j\geq 2$일 때 $j-1$에서만 좋지 않게 될 수 있고, $j=1$이면 항상 좋다.

첫째 변환에서는 $x<y\leq z$이고, $yzxb$와 $yxzb$에서 서로 다른 suffix는 각각 $xb$와 $zb$이다. $yxzb$가 reverse lattice word라 하면 $xzb$가 $x-1$에서 좋고 $z>x$이므로 $n_{x-1}(b)=n_{x-1}(xzb)\geq n_x(xzb)=n_x(b)+1$이다. 따라서 $xb$는 좋다. 거꾸로 $yzxb$가 reverse lattice word라 하자. $x\neq z-1$이면 $zxb$가 $z-1$에서 좋다는 것으로부터 $n_{z-1}(b)\geq n_z(b)+1$이므로 $zb$는 좋다. $x=z-1$이면 $y=z$이므로 $yzxb=zzxb$가 $z-1$에서 좋다는 것으로부터 $n_{z-1}(b)+1\geq n_z(b)+2$이고 $zb$는 역시 좋다.

둘째 변환에서는 $x\leq y<z$이고, $xzyb$와 $zxyb$에서 서로 다른 suffix는 각각 $zyb$와 $xyb$이다. $xzyb$가 reverse lattice word이면 이것이 $x-1$에서 좋고 $z>x$이므로 $xyb$도 $x-1$에서 좋다. 거꾸로 $zxyb$가 reverse lattice word라 하자. $x\neq z-1$이면 $zxyb$가 $z-1$에서 좋다는 것으로부터 $zyb$도 $z-1$에서 좋다. $x=z-1$이면 $y=x$이고, $b$가 좋으므로 $n_x(xb)=n_x(b)+1\geq n_z(b)+1=n_z(zxb)$이다. 즉 $zyb=zxb$는 $z-1=x$에서 좋다.

[§RSK 대응, ⁋명제 12](/ko/math/algebraic_combinatorics/rsk_correspondence#prop12){: data-lid="kxknh" }에 의하여 이제 tableau $T$에 대하여 $w(T)$가 reverse lattice word인 것과 $T=T_\mu$ 꼴인 것이 동치임을 보이면 된다. $w(T_\mu)$를 뒤에서부터 읽으면 $1$을 $\mu_1$개, $2$를 $\mu_2$개, $\ldots$ 읽게 되므로 이는 reverse lattice word이다. 거꾸로 $w(T)$가 reverse lattice word라 하자. $r$번째 행보다 위의 행들에 대하여 $i$번째 행에는 $i$만 적혀 있다고 가정하자. $w(T)$를 뒤에서부터 읽을 때 $r$번째 행에서 처음으로 읽는 숫자는 그 행의 가장 오른쪽 숫자이고, 이전까지 읽은 숫자는 모두 $r-1$ 이하이므로 이 숫자는 $r$ 이하여야 한다. 한편 열에 대한 조건에 의하여 $r$번째 행의 숫자들은 $r$ 이상이므로 이들은 모두 $r$이다. 따라서 귀납법에 의하여 원하는 결과를 얻는다. $w$와 $P(w)$의 weight는 같으므로 $\mu$는 $w$의 weight이다.
:::

::: 정리 8 (Littlewood–Richardson)
$c_{\lambda\mu}^\nu$는 다음의 두 조건을 만족하는, shape이 $\nu/\lambda$인 semistandard tableau $S$의 개수이다.

1. $S$의 weight는 $\mu$이다.
2. $w(S)$는 reverse lattice word이다.
:::
::: 증명
[보조정리 7](#lem7){: data-lid="5iask" }에 의하여 두 조건은 $P(w(S))=T_\mu$인 것과 동치이다. 이제 [따름정리 6](#cor6){: data-lid="lgk9u" }을 $U_0=T_\mu$에 적용하면 된다.
:::

두 조건을 만족하는 $S$를 shape이 $\nu/\lambda$이고 weight가 $\mu$인 *Littlewood–Richardson tableau*라 부른다. 둘째 조건은 $S$의 숫자들을 맨 위의 행부터 차례로, 각 행은 오른쪽에서 왼쪽으로 읽을 때 매 순간 $1$의 개수가 $2$의 개수 이상, $2$의 개수가 $3$의 개수 이상이라는 식으로 확인하면 된다. 특히 비어 있지 않은 첫 행에는 $1$만 적힌다. $\mu=(k)$인 경우 $S$의 모든 숫자는 $1$이고 둘째 조건은 자명하므로 [정리 3](#thm3){: data-lid="rk0zz" }의 첫째 식을 다시 얻는다. $\mu=(1^k)$인 경우 둘째 조건은 숫자들이 위의 방법으로 읽었을 때 $1,2,\ldots,k$의 순서로 나타난다는 것이고, 한 행에 두 숫자가 있으면 이들이 오른쪽에서 왼쪽으로 커지게 되어 행에 대한 조건을 어기므로 $\nu/\lambda$는 vertical strip이다. 거꾸로 vertical strip에 대해서는 위의 행부터 $1,2,\ldots,k$를 차례로 적은 것이 유일한 $S$이므로 둘째 식을 얻는다.

::: 예시 9
$\lambda=\mu=(2,1)$이고 $\nu=(3,2,1)$이라 하자. $\nu/\lambda$는 서로 다른 행과 열에 놓인 세 칸으로 이루어져 있으므로 행과 열에 대한 조건은 없다. 첫째 행의 칸에는 $1$이 적혀야 하고, 남은 $1$과 $2$는 어느 순서로 적어도 둘째 조건을 만족한다.

{% diagram Math/Algebraic_Combinatorics/Littlewood_Richardson_Rule-2.svg width="14.73em" alt="shape (3,2,1)/(2,1)인 두 Littlewood–Richardson tableau" %}

따라서 $c_{(2,1)(2,1)}^{(3,2,1)}=2$이고, 이는 [예시 4](#ex4){: data-lid="i9afd" }의 결과와 같다.
:::

::: 예시 10
$\lambda=\mu=(3,2,1)$이고 $\nu=(5,4,2,1)$이라 하자. $S$의 첫째 행의 두 칸은 모두 $1$이다. 둘째 행의 두 칸에는 $3$이 올 수 없는데, 행에 대한 조건에 의하여 $3$이 있다면 오른쪽 칸에 있고 이는 $2$보다 먼저 읽히기 때문이다. 또 둘째 행의 오른쪽 칸은 $1$의 아래에 있으므로 $2$이다. 따라서 둘째 행은 $1,2$이거나 $2,2$이다. 나머지 두 행의 칸들은 다른 행의 칸들과 열을 공유하지 않는다. 둘째 행이 $1,2$이면 남은 숫자는 $2,3$이고, 둘째 행이 $2,2$이면 남은 숫자는 $1,3$이다. 두 경우 모두 남은 숫자들을 어느 순서로 적어도 둘째 조건을 만족하므로 다음의 네 tableau를 얻는다.

{% diagram Math/Algebraic_Combinatorics/Littlewood_Richardson_Rule-3.svg width="40.63em" alt="shape (5,4,2,1)/(3,2,1)이고 weight가 (3,2,1)인 네 Littlewood–Richardson tableau" %}

즉 $c_{(3,2,1)(3,2,1)}^{(5,4,2,1)}=4$이다.
:::

[명제 2](#prop2){: data-lid="j0g9u" }의 등식 $c_{\lambda\mu}^\nu=c_{\mu\lambda}^\nu$는 [정리 8](#thm8){: data-lid="xwopl" }의 관점에서는 분명하지 않다. $\nu/\lambda$와 $\nu/\mu$는 일반적으로 전혀 다른 모양이기 때문이다. 가령 $\lambda=(2,2)$, $\mu=(2,1)$, $\nu=(4,2,1)$이면 $\nu/\lambda$의 Littlewood–Richardson tableau는 첫째 행에 $1,1$, 셋째 행에 $2$를 적은 것이고, $\nu/\mu$의 weight $(2,2)$인 Littlewood–Richardson tableau는 첫째 행에 $1,1$, 둘째 행에 $2$, 셋째 행에 $2$를 적은 것이다.

[정리 8](#thm8){: data-lid="htn4b" }과 [명제 2](#prop2){: data-lid="y436y" }의 첫째 결과를 함께 사용하면 $s_{\nu/\lambda}$를 Schur function들로 전개할 수 있다. 이 때에는 $\mu$를 고정하지 않고 shape이 $\nu/\lambda$이고 둘째 조건을 만족하는 tableau들을 모두 나열한 후 이들의 weight를 읽으면 된다. 가령 $\nu=(3,3,2)$이고 $\lambda=(2,1)$이면

$$s_{(3,3,2)/(2,1)}=s_{(3,2)}+s_{(3,1,1)}+s_{(2,2,1)}$$

이다. 첫째 행의 칸에는 $1$, 둘째 행의 오른쪽 칸에는 $2$가 적혀야 하고, 둘째 행의 왼쪽 칸이 $1$이면 셋째 행은 $1,2$이거나 $1,3$이거나 $2,3$이며, 둘째 행의 왼쪽 칸이 $2$인 것은 $1$보다 $2$가 많아져 불가능하기 때문이다.

---

**참고문헌**

**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[Mac]** I. G. Macdonald, *Symmetric functions and Hall polynomials*, 2nd ed., Oxford University Press, 1995.  
**[Sta]** R. P. Stanley, *Enumerative combinatorics, Volume 2*, Cambridge University Press, 1999.
