---
title: "대칭함수"
description: "무한히 많은 변수의 symmetric function들의 ring을 정의하고, partition으로 index된 monomial, elementary, complete homogeneous, power sum symmetric function이 각각 어느 계수 위에서 basis가 되는지 증명한다."
excerpt: "Partition과 Young diagram, symmetric function의 ring, m, e, h, p basis와 involution ω"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/symmetric_functions
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 1

published: false

---

Polynomial ring $A[\x_1,\ldots,\x_n]$에서 변수의 permutation에 대해 invariant인 원소들은 subring $A[\x_1,\ldots,\x_n]^{S_n}$을 이룬다. ([\[다중선형대수학\] §대칭텐서, §§대칭함수](/ko/math/multilinear_algebra/symmetric_tensors#대칭함수){: data-lid="d22vu" }) 이 ring에서 성립하는 항등식들은 대부분 변수의 개수와 관계가 없으며, 변수의 개수가 작을 때 추가로 생기는 관계식들은 오히려 계산을 복잡하게 만든다. 이 글에서는 변수의 개수를 무한히 늘려 이러한 관계식들이 없는 ring을 정의하고, 이 ring의 표준적인 basis들을 살펴본다. 이들 basis는 모두 partition으로 index되므로 partition에 대한 언어를 먼저 정리한다.

## 분할과 Young diagram

::: 정의 1
음이 아닌 정수들의 수열 $\lambda=(\lambda_1,\lambda_2,\ldots)$이 $\lambda_1\geq\lambda_2\geq\cdots$를 만족하고 유한 개를 제외한 모든 $\lambda_i$가 $0$일 때 이를 *partition<sub>분할</sub>*이라 부른다. $\lambda$의 *크기*는 $\lvert\lambda\rvert=\sum_i\lambda_i$, *길이*는 $0$이 아닌 $\lambda_i$의 개수 $\ell(\lambda)$이며, $\lvert\lambda\rvert=k$인 것을 $\lambda\vdash k$로 적는다.
:::

[\[다중선형대수학\] §대칭텐서, ⁋정의 16](/ko/math/multilinear_algebra/symmetric_tensors#def16){: data-lid="3df5d" }과 [\[대수다양체\] §그라스만 다양체, ⁋정의 12](/ko/math/algebraic_varieties/grassmannians#def12){: data-lid="yv0fo" }에서는 성분의 개수를 고정한 partition만을 다루었는데, 여기에서는 이러한 제한을 두지 않는다. 대신 끝에 붙은 $0$들은 적지 않으므로 $(4,2,1)$과 $(4,2,1,0,0)$은 같은 partition이고, 모든 성분이 $0$인 partition은 $\varnothing$으로 적는다. $i$와 같은 성분의 개수를 $m_i(\lambda)$라 하고 $\lambda=(1^{m_1(\lambda)}2^{m_2(\lambda)}\cdots)$으로 적기도 한다. 가령 $(1^k)$은 $1$이 $k$개 있는 partition이다.

Partition $\lambda$의 *Young diagram*은 집합

$$\{(i,j)\mid i\geq 1\text{ and }1\leq j\leq\lambda_i\}$$

이다. 각각의 원소를 *칸*이라 부르고, $(i,j)$를 위에서 $i$번째 행, 왼쪽에서 $j$번째 열에 놓인 정사각형으로 그린다. 앞으로 partition과 그 Young diagram을 구별하지 않으며, 두 partition의 Young diagram 사이의 inclusion을 $\mu\subseteq\lambda$로 적는다. 이는 모든 $i$에 대하여 $\mu_i\leq\lambda_i$인 것과 같다. 행과 열을 바꾸어 얻는 partition을 $\lambda$의 *conjugate*라 부르고 $\lambda'$으로 적는다. 즉 $\lambda'_j$는 $\lambda$의 $j$번째 열의 칸의 개수이고, $\lambda''=\lambda$와 $\lambda'_1=\ell(\lambda)$이 성립한다. 가령 다음 그림의 두 Young diagram은 점선에 대한 대칭으로 서로 옮겨진다.

{% diagram Math/Algebraic_Combinatorics/Symmetric_Functions-1.svg width="22.73em" alt="partition (4,2,1)과 그 conjugate (3,2,1,1)의 Young diagram" %}

크기가 같은 두 partition $\lambda,\mu$에 대하여, 만일 모든 $k\geq 1$에 대하여

$$\mu_1+\cdots+\mu_k\leq\lambda_1+\cdots+\lambda_k$$

이라면 $\mu\trianglelefteq\lambda$로 적고, 이 partial order를 *dominance order*라 부른다. $\mu\trianglelefteq\lambda$이고 $\mu\neq\lambda$라면, $\mu_i\neq\lambda_i$인 가장 작은 $i$에서 $\mu_i<\lambda_i$이므로 $\mu$는 lexicographic order에서도 $\lambda$보다 작다. 따라서 크기가 $k$인 partition들을 lexicographic order로 나열하면 이는 dominance order를 확장한 total order가 된다. 가령 크기가 $6$인 partition들의 dominance order는 다음 그림과 같이 오른쪽으로 갈수록 커지고, $(3,3)$과 $(4,1,1)$, 그리고 $(2,2,2)$와 $(3,1,1,1)$은 서로 비교되지 않는다.

{% diagram Math/Algebraic_Combinatorics/Symmetric_Functions-2.svg width="36.97em" alt="크기가 6인 partition들의 dominance order" %}

## 대칭함수의 ring

Commutative ring $A$를 고정하고, 변수의 개수가 $n$인 경우의 ring을 

$$\Lambda_{A,n}=A[\x_1,\ldots,\x_n]^{S_n}$$

으로 적자. 또 degree $k$의 homogeneous polynomial들로 이루어진 부분을 $\Lambda_{A,n}^k$로 적는다. 변수의 개수를 줄이는 것은 $\x_n=0$을 대입하는 ring homomorphism $\Lambda_{A,n}\rightarrow\Lambda_{A,n-1}$로 주어지므로, 변수가 무한히 많은 경우의 ring은 이들의 inverse limit으로 정의하는 것이 자연스럽다. 그러나 가령

$$\prod_{i=1}^n(1+\x_i)\in\Lambda_{A,n}$$

들은 이 homomorphism들에 대해 서로 대응되므로, ring으로서의 inverse limit에는 degree가 유한하지 않은 원소 $\prod_{i\geq 1}(1+\x_i)$가 들어 있게 된다. 우리는 이러한 원소를 배제하고 싶으므로 degree마다 따로 limit을 취해야 한다. 이를 직접적으로 쓰면 다음과 같다.

유한 개를 제외한 모든 성분이 $0$인 음이 아닌 정수들의 수열 $\alpha=(\alpha_1,\alpha_2,\ldots)$에 대하여 $\x^\alpha=\x_1^{\alpha_1}\x_2^{\alpha_2}\cdots$로 적고, 그 degree를 $\lvert\alpha\rvert=\sum_i\alpha_i$로 정의한다. 변수가 무한히 많은 경우, $\x^\alpha$들의 형식적인 무한합

$$f=\sum_\alpha c_\alpha\x^\alpha,\qquad c_\alpha\in A$$

을 $A$ 위의 formal power series라 부른다. 주어진 $\alpha$에 대하여 $\alpha=\beta+\gamma$인 쌍 $(\beta,\gamma)$는 유한 개뿐이므로 이들 사이의 곱은 잘 정의된다.

::: 정의 2
Formal power series $f=\sum_\alpha c_\alpha\x^\alpha$가 다음 두 조건을 만족할 때 이를 $A$ 위의 *symmetric function<sub>대칭함수</sub>*이라 부른다.

1. 어떤 $d$가 존재하여, $\lvert\alpha\rvert>d$이면 $c_\alpha=0$이다.
2. $\beta$가 $\alpha$의 성분들을 재배열한 것이면 $c_\alpha=c_\beta$이다.

Symmetric function들의 모임을 $\Lambda_A$로 적고, degree가 $k$인 항들만 갖는 symmetric function들의 모임을 $\Lambda_A^k$로 적는다. $A=\mathbb{Z}$인 경우 $\Lambda=\Lambda_\mathbb{Z}$, $\Lambda^k=\Lambda_\mathbb{Z}^k$, $\Lambda_n=\Lambda_{\mathbb{Z},n}$으로 적는다.
:::

둘째 조건은 $f$가 변수의 임의의 재배열에 대해 invariant라는 것이고, 변수의 재배열은 곱을 보존하므로 $\Lambda_A$는 ring이다. 첫째 조건에 의하여 $\Lambda_A=\bigoplus_{k\geq 0}\Lambda_A^k$이고, $\Lambda_A$는 graded ring이다. ([\[대수적 구조\] §등급환, ⁋정의 1](/ko/math/algebraic_structures/graded_rings#def1){: data-lid="x3fef" }) 이름과는 달리 symmetric function은 함수가 아니다.

자연수 $n$에 대하여 $\x_{n+1}=\x_{n+2}=\cdots=0$을 대입하는 것은 ring homomorphism

$$\rho_n:\Lambda_A\rightarrow\Lambda_{A,n};\qquad f\mapsto f(\x_1,\ldots,\x_n)$$

을 정의한다. 여기에서 $f(\x_1,\ldots,\x_n)$은 첫째 조건에 의하여 polynomial이다. 이제 partition $\lambda$에 대하여, $\lambda$의 성분들을 재배열하여 얻는 서로 다른 모든 수열 $\alpha$에 대한 합

$$m_\lambda=\sum_\alpha\x^\alpha$$

를 *monomial symmetric function*이라 부른다. 가령 $m_{(2,1)}=\sum_{i\neq j}\x_i^2\x_j$이다.

::: 명제 3
음이 아닌 정수 $k$에 대하여 다음이 성립한다.

1. $\lambda\vdash k$인 $m_\lambda$들은 $\Lambda_A^k$의 $A$-basis이다.
2. $\ell(\lambda)>n$이면 $\rho_n(m_\lambda)=0$이고, $\lambda\vdash k$이고 $\ell(\lambda)\leq n$인 $\rho_n(m_\lambda)$들은 $\Lambda_{A,n}^k$의 $A$-basis이다. 특히 $\rho_n$은 surjective이고, $n\geq k$이면 $\rho_n:\Lambda_A^k\rightarrow\Lambda_{A,n}^k$은 isomorphism이다.
3. $\rho_n$들은 isomorphism $\Lambda_A^k\cong\varprojlim_n\Lambda_{A,n}^k$을 유도한다.
:::
::: 증명
1. 임의의 $\alpha$는 정확히 하나의 partition의 재배열이다. 따라서 $f=\sum_\alpha c_\alpha\x^\alpha\in\Lambda_A^k$는 $f=\sum_{\lambda\vdash k}c_\lambda m_\lambda$로 쓸 수 있고, 서로 다른 $m_\lambda$들은 공통된 monomial을 갖지 않으므로 이 표현은 유일하다. 크기가 $k$인 partition은 유한 개이다.

2. $\ell(\lambda)>n$이면 $m_\lambda$의 모든 monomial은 $n$개보다 많은 변수를 포함하므로 $\rho_n(m_\lambda)=0$이다. $\ell(\lambda)\leq n$이면 $\rho_n(m_\lambda)$는 $(\lambda_1,\ldots,\lambda_n)$의 서로 다른 재배열들에 대한 합이므로, 첫째 결과의 증명에서와 같은 이유로 이들은 $\Lambda_{A,n}^k$의 basis이다. $\lambda\vdash k$이면 $\ell(\lambda)\leq k$이므로 나머지 주장을 얻는다.

3. 둘째 결과에 의하여 $n>k$일 때 transition map $\Lambda_{A,n}^k\rightarrow\Lambda_{A,n-1}^k$은 basis를 basis로 옮기는 isomorphism이다. 따라서 $\varprojlim_n\Lambda_{A,n}^k\rightarrow\Lambda_{A,k}^k$은 isomorphism이고, 이를 $\Lambda_A^k\rightarrow\varprojlim_n\Lambda_{A,n}^k$과 합성한 것은 isomorphism $\rho_k$이다.
:::

즉 $\Lambda_A$는 $\Lambda_{A,n}$들의 graded ring으로서의 inverse limit이다. 셋째 결과는 앞으로 $\Lambda_A$의 항등식을 증명하는 데에 사용된다. Degree $k$의 두 symmetric function이 같다는 것을 보이기 위해서는 충분히 큰 $n$에 대하여 $n$개의 변수에서 이들이 같다는 것만 확인하면 된다. 또 첫째 결과에 의하여 $\Lambda_A\cong A\otimes_\mathbb{Z}\Lambda$이다.

## Elementary symmetric function

앞서 인용한 글에서 살펴본 elementary symmetric polynomial과 complete homogeneous symmetric polynomial은 모든 $n$에 대하여 동시에 정의되므로, $\Lambda$의 원소를 정의한다. 이 글에서는 이들에 power sum을 추가한다.

::: 정의 4
$k\geq 1$에 대하여

$$e_k=\sum_{i_1<\cdots<i_k}\x_{i_1}\cdots\x_{i_k},\qquad h_k=\sum_{i_1\leq\cdots\leq i_k}\x_{i_1}\cdots\x_{i_k},\qquad p_k=\sum_{i\geq 1}\x_i^k$$

를 각각 *elementary symmetric function<sub>기본대칭함수</sub>*, *complete homogeneous symmetric function*, *power sum symmetric function*이라 부른다. 또 $e_0=h_0=1$로 두고, $k<0$이면 $e_k=h_k=0$으로 둔다. Partition $\lambda$에 대하여 $e_\lambda=e_{\lambda_1}e_{\lambda_2}\cdots e_{\lambda_{\ell(\lambda)}}$로 정의하고, $h_\lambda$와 $p_\lambda$도 같은 방식으로 정의한다.
:::

정의에 의하여 $e_k=m_{(1^k)}$, $h_k=\sum_{\lambda\vdash k}m_\lambda$, $p_k=m_{(k)}$이다. $\rho_n(h_k)$는 [\[다중선형대수학\] §대칭텐서, ⁋정의 15](/ko/math/multilinear_algebra/symmetric_tensors#def15){: data-lid="0mps9" }의 $h_k$이고, $\rho_n(e_k)$는 같은 글의 elementary symmetric polynomial이며 $k>n$이면 $0$이다.

::: 정리 5
$\lambda\vdash k$에 대하여, 음이 아닌 정수 $a_{\lambda\mu}$들이 존재하여

$$e_{\lambda'}=m_\lambda+\sum_{\mu\triangleleft\lambda}a_{\lambda\mu}m_\mu$$

이다. 따라서 $\lambda\vdash k$인 $e_\lambda$들은 $\Lambda_A^k$의 $A$-basis이고, $\Lambda_A=A[e_1,e_2,\ldots]$이며 $e_1,e_2,\ldots$는 $A$ 위에서 algebraically independent이다. 또 $\Lambda_{A,n}=A[\rho_n(e_1),\ldots,\rho_n(e_n)]$이고 $\rho_n(e_1),\ldots,\rho_n(e_n)$은 $A$ 위에서 algebraically independent이다.
:::
::: 증명
$e_{\lambda'}=\prod_je_{\lambda'_j}$를 전개하였을 때 나오는 각각의 항은 $\lambda$의 $j$번째 열마다 서로 다른 $\lambda'_j$개의 자연수를 고르는 것에 대응된다. 고른 숫자들을 각 열에 위에서부터 작은 순서로 적자. 이 항이 $\x^\mu$라면 $\mu_i$는 적힌 $i$의 개수이다. 각 열의 숫자들은 서로 다르므로 $j$번째 열에는 $r$ 이하의 숫자가 많아야 $\min(r,\lambda'_j)$개 있고, 이는 $j$번째 열의 칸 가운데 처음 $r$개의 행에 속하는 것의 개수이다. 이를 모든 $j$에 대해 더하면

$$\mu_1+\cdots+\mu_r\leq\sum_j\min(r,\lambda'_j)=\lambda_1+\cdots+\lambda_r$$

이므로, $\x^\mu$의 계수가 $0$이 아닌 partition $\mu$는 $\mu\trianglelefteq\lambda$를 만족한다. 만일 $\mu=\lambda$라면 모든 $r$에 대해 등호가 성립하므로 각 열에서 $r$ 이하의 숫자는 정확히 처음 $r$개의 행에 놓이고, 따라서 $i$번째 행의 칸에는 모두 $i$가 적혀야 한다. 즉 $\x^\lambda$의 계수는 $1$이다.

크기가 $k$인 partition들을 dominance order를 확장한 total order로 나열하면, 위의 식은 $e_{\lambda'}$들을 $m_\mu$들로 나타내는 정수행렬이 대각성분이 $1$인 삼각행렬임을 뜻한다. 이러한 행렬은 정수 위에서 가역이므로 [명제 3](#prop3){: data-lid="z8zkl" }에 의하여 $e_{\lambda'}$들은 $\Lambda_A^k$의 basis이고, $\lambda$가 크기 $k$의 partition 전체를 움직이면 $\lambda'$도 그러하다. $e_\lambda$들은 $e_1,e_2,\ldots$의 서로 다른 monomial 전체이므로 이는 $e_i$들이 $\Lambda_A$를 생성하고 algebraically independent라는 것과 같다.

이제 $\rho_n$은 surjective이고 $k>n$이면 $\rho_n(e_k)=0$이므로, $\lambda_1\leq n$이고 $\lambda\vdash k$인 $\rho_n(e_\lambda)$들은 $\Lambda_{A,n}^k$을 생성한다. 한편 $\lambda_1\leq n$은 $\ell(\lambda')\leq n$과 같고, 위의 식에 $\rho_n$을 취하면 $\ell(\lambda)\leq n$인 $\lambda$들에 대하여 $\rho_n(e_{\lambda'})$들을 $\rho_n(m_\mu)$들로 나타내는 행렬 또한 대각성분이 $1$인 삼각행렬이므로, [명제 3](#prop3){: data-lid="8l4c1" }에 의하여 이들은 $\Lambda_{A,n}^k$의 basis이다.
:::

특히 $\Lambda_A$에서는 $e_k$들 사이에 아무런 관계식이 없으므로, $\Lambda_A$에서 정의되는 $A$-algebra homomorphism은 $e_k$들의 image를 임의로 정하는 것으로 주어진다.

## Involution ω

형식적인 변수 $\t$를 추가하여 다음의 generating function들

$$E(\t)=\sum_{k\geq 0}e_k\t^k=\prod_{i\geq 1}(1+\x_i\t),\qquad H(\t)=\sum_{k\geq 0}h_k\t^k=\prod_{i\geq 1}\frac{1}{1-\x_i\t}$$

을 생각하자. 그럼 $E(-\t)H(\t)=1$이고, 양변의 $\t^k$의 계수를 비교하면 $k\geq 1$에 대하여

$$\sum_{r=0}^k(-1)^re_rh_{k-r}=0\tag{1}$$

을 얻는다. 이 식은 부호를 무시하면 $e$와 $h$를 서로 바꾸어도 변하지 않는다. [정리 5](#thm5){: data-lid="2t43m" }에 의하여 $\omega(e_k)=h_k$를 만족하는 $A$-algebra homomorphism $\omega:\Lambda_A\rightarrow\Lambda_A$가 유일하게 존재하며, 이 대칭성은 다음의 결과로 나타난다.

::: 명제 6
$\omega\circ\omega=\id$이다. 따라서 $\omega(h_k)=e_k$이고, $\lambda\vdash k$인 $h_\lambda$들은 $\Lambda_A^k$의 $A$-basis이며, $\Lambda_A=A[h_1,h_2,\ldots]$이고 $h_1,h_2,\ldots$는 $A$ 위에서 algebraically independent이다. 또 $\Lambda_{A,n}=A[\rho_n(h_1),\ldots,\rho_n(h_n)]$이고 $\rho_n(h_1),\ldots,\rho_n(h_n)$은 $A$ 위에서 algebraically independent이다.
:::
::: 증명
$\omega(h_k)=e_k$임을 $k$에 대한 귀납법으로 보이자. $k=0$인 경우는 자명하다. $k\geq 1$이고 $k$보다 작은 경우에 주장이 성립한다 하자. 식 (1)에 $\omega$를 취하면

$$0=\sum_{r=0}^k(-1)^rh_r\omega(h_{k-r})=\omega(h_k)+\sum_{r=1}^k(-1)^rh_re_{k-r}$$

이다. 한편 식 (1)에서 $r$을 $k-r$로 바꾸고 $(-1)^k$를 곱하면 $\sum_{r=0}^k(-1)^rh_re_{k-r}=0$이므로 $\omega(h_k)=e_k$를 얻는다. 따라서 $\omega\circ\omega$는 모든 $e_k$를 고정하고 $\omega\circ\omega=\id$이다. $\omega$는 $e_\lambda$를 $h_\lambda$로 옮기는 graded automorphism이므로 $h_\lambda$들에 대한 주장은 [정리 5](#thm5){: data-lid="7jqmt" }에서 얻어진다.

$\Lambda_{A,n}$의 경우, 식 (1)에 의하여 $\rho_n(e_1),\ldots,\rho_n(e_n)$은 $\rho_n(h_1),\ldots,\rho_n(h_n)$의 정수계수 polynomial이므로 후자는 $\Lambda_{A,n}$을 생성한다. 즉 $\rho_n(e_i)\mapsto\rho_n(h_i)$로 주어지는 $A$-algebra homomorphism $\theta:\Lambda_{A,n}\rightarrow\Lambda_{A,n}$은 surjective이다. $A=\mathbb{Z}$일 때, 각각의 $\Lambda_n^k$은 finite rank의 free abelian group이므로 $\theta$의 surjectivity로부터 $\Lambda_n^k$에서 $\theta$의 행렬식은 $\pm 1$이다. 일반적인 $A$에 대한 $\theta$의 행렬은 이 정수행렬의 image이므로 $\theta$는 isomorphism이고, 따라서 $\rho_n(h_1),\ldots,\rho_n(h_n)$은 algebraically independent이다.
:::

$\omega$는 변수가 무한히 많을 때에만 나타나는 대칭성이다. $\rho_n(e_{n+1})=0$이지만 $\rho_n(h_{n+1})\neq 0$이므로, $\omega$는 $\ker\rho_n$을 보존하지 않고 따라서 $\Lambda_{A,n}$의 endomorphism을 유도하지 않는다. 위의 증명에서 $\theta$는 $n$보다 큰 $k$에 대하여 $\rho_n(e_k)$를 $\rho_n(h_k)$로 옮기지 않는다. 또 $\omega(m_\lambda)$는 $m_\mu$들로 나타내었을 때 일반적으로 간단한 꼴이 아니다. 가령 $\omega(m_{(1,1)})=\omega(e_2)=h_2=m_{(2)}+m_{(1,1)}$이다.

## Power sum

Power sum의 generating function으로는

$$P(\t)=\sum_{k\geq 1}p_k\t^{k-1}=\sum_{i\geq 1}\frac{\x_i}{1-\x_i\t}$$

를 택하는 것이 편리하다. $H(\t)$를 $\t$에 대하여 형식적으로 미분하면, 곱의 미분법에 의하여

$$H'(\t)=P(\t)H(\t),\qquad E'(\t)=P(-\t)E(\t)$$

이고, 양변의 $\t^{k-1}$의 계수를 비교하면 다음을 얻는다.

::: 명제 7 (Newton)
$k\geq 1$에 대하여 $\Lambda$에서

$$kh_k=\sum_{r=1}^kp_rh_{k-r},\qquad ke_k=\sum_{r=1}^k(-1)^{r-1}p_re_{k-r}$$

이 성립한다. 특히 $\omega(p_k)=(-1)^{k-1}p_k$이다.
:::
::: 증명
마지막 주장만 보이면 된다. 첫째 식에 $\omega$를 취하면 $ke_k=\sum_{r=1}^k\omega(p_r)e_{k-r}$이고, 이를 둘째 식과 비교하면

$$\sum_{r=1}^k\bigl(\omega(p_r)-(-1)^{r-1}p_r\bigr)e_{k-r}=0$$

이다. $e_0=1$이므로 $k$에 대한 귀납법으로 원하는 결과를 얻는다.
:::

둘째 식을 $p_k$에 대해 풀면 $p_k$를 $e_1,\ldots,e_k$의 정수계수 polynomial로 나타낼 수 있다. 여기에 $\rho_n$을 취하면 $k>n$일 때 $\rho_n(e_k)=0$이므로, $n$개의 변수에서 power sum들은 점화식

$$p_k=\sum_{r=1}^n(-1)^{r-1}e_rp_{k-r},\qquad k>n$$

을 만족한다. 반대로 $e_k$나 $h_k$를 $p_1,\ldots,p_k$로 나타내기 위해서는 $k$로 나누어야 하므로, $p_\lambda$들은 정수계수에서는 basis가 되지 못한다.

::: 정리 8
Partition $\lambda$에 대하여 $z_\lambda=\prod_{i\geq 1}i^{m_i(\lambda)}m_i(\lambda)!$, $\varepsilon_\lambda=(-1)^{\lvert\lambda\rvert-\ell(\lambda)}$라 하자. 그럼 $\omega(p_\lambda)=\varepsilon_\lambda p_\lambda$이고, $\Lambda_\mathbb{Q}$에서

$$h_k=\sum_{\lambda\vdash k}z_\lambda^{-1}p_\lambda,\qquad e_k=\sum_{\lambda\vdash k}\varepsilon_\lambda z_\lambda^{-1}p_\lambda$$

이다. 또 commutative ring $A$에 대하여 다음이 동치이다.

1. $p_1,p_2,\ldots$가 $\Lambda_A$를 $A$-algebra로서 생성한다.
2. 모든 $k$에 대하여 $\lambda\vdash k$인 $p_\lambda$들이 $\Lambda_A^k$의 $A$-basis이다.
3. $A$는 $\mathbb{Q}$-algebra이다.
:::
::: 증명
[명제 7](#prop7){: data-lid="nxhoy" }에 의하여 $\omega(p_\lambda)=\prod_i(-1)^{\lambda_i-1}p_{\lambda_i}=\varepsilon_\lambda p_\lambda$이다. 또 formal power series로서

$$H(\t)=\prod_{i\geq 1}\exp\left(\sum_{r\geq 1}\frac{\x_i^r\t^r}{r}\right)=\exp\left(\sum_{r\geq 1}\frac{p_r\t^r}{r}\right)=\prod_{r\geq 1}\sum_{m\geq 0}\frac{p_r^m\t^{rm}}{r^mm!}$$

이고, 마지막 식을 전개하여 $\t^k$의 계수를 보면 $m_1,m_2,\ldots$의 선택이 $\lambda=(1^{m_1}2^{m_2}\cdots)\vdash k$에 대응되므로 $h_k$에 대한 식을 얻는다. $e_k$에 대한 식은 여기에 $\omega$를 취한 것이다.

셋째 조건을 가정하면 방금 보인 식에 의하여 $h_k$들이 $p_i$들의 polynomial이므로 첫째 조건이 성립한다. 즉 $p_\lambda$들은 $\Lambda_A^k$을 생성한다. $A=\mathbb{Q}$일 때 그 개수는 크기가 $k$인 partition의 개수, 즉 $\dim\Lambda_\mathbb{Q}^k$과 같으므로 이들은 basis이다. 일반적인 $\mathbb{Q}$-algebra $A$에 대해서는 $\Lambda_A\cong A\otimes_\mathbb{Q}\Lambda_\mathbb{Q}$이므로 둘째 조건이 성립한다. 둘째 조건이 첫째 조건을 함의하는 것은 자명하다.

이제 첫째 조건을 가정하고, 모든 정수 $k\geq 1$이 $A$에서 가역임을 보이자. $I=\bigoplus_{k\geq 1}\Lambda_A^k$라 하면 [정리 5](#thm5){: data-lid="whjpp" }에 의하여 $\Lambda_A$는 $e_i$들을 변수로 갖는 polynomial ring이므로 $I/I^2$의 degree $k$ 성분은 $e_k$의 class로 생성되는 rank $1$의 free $A$-module이다. [명제 7](#prop7){: data-lid="642fp" }의 둘째 식에서 $1\leq r\leq k-1$인 항은 $I^2$에 속하므로

$$p_k\equiv(-1)^{k-1}ke_k\pmod{I^2}$$

이다. 첫째 조건에 의하여 $e_k$는 $p_\lambda$들의 $A$-계수 일차결합인데, $\ell(\lambda)\geq 2$인 $p_\lambda$는 $I^2$에 속하므로 어떤 $a\in A$에 대하여 $e_k\equiv ap_k\equiv(-1)^{k-1}ake_k\pmod{I^2}$이다. 따라서 $(-1)^{k-1}ak=1$이고 $k$는 $A$에서 가역이다.
:::

같은 논증으로 $\rho_n(p_1),\ldots,\rho_n(p_n)$은 $\Lambda_{\mathbb{Q},n}$을 생성하고 $\mathbb{Q}$ 위에서 algebraically independent이다. [명제 7](#prop7){: data-lid="aqo70" }에 의하여 $\rho_n(e_1),\ldots,\rho_n(e_n)$이 이들의 유리수 계수 polynomial이고, degree $k$에서 이들의 monomial의 개수가 $\dim\Lambda_{\mathbb{Q},n}^k$과 같기 때문이다.

::: 예시 9
$\Lambda^2$에서 $p_{(1,1)}=e_1^2$이고 $p_{(2)}=e_1^2-2e_2$이다. $e_{(1,1)}=e_1^2$과 $e_{(2)}=e_2$가 $\Lambda^2$의 basis이므로, $p_{(1,1)}$과 $p_{(2)}$가 생성하는 subgroup은 $\Lambda^2$에서 index가 $2$이다. 이들은 $\mathbb{Z}$ 위에서 일차독립이지만, $A=\mathbb{F}_2$에서는 $p_{(1,1)}=p_{(2)}$가 되어 일차독립조차 아니다.

Degree $3$에서 $z_{(3)}=3$, $z_{(2,1)}=2$, $z_{(1,1,1)}=6$이므로 [정리 8](#thm8){: data-lid="2abuj" }의 식은

$$h_3=\frac{1}{3}p_3+\frac{1}{2}p_2p_1+\frac{1}{6}p_1^3,\qquad e_3=\frac{1}{3}p_3-\frac{1}{2}p_2p_1+\frac{1}{6}p_1^3$$

이다. 이를 monomial symmetric function으로 확인할 수 있다.

$$p_2p_1=m_{(3)}+m_{(2,1)},\qquad p_1^3=m_{(3)}+3m_{(2,1)}+6m_{(1,1,1)}$$

이므로 $h_3$의 식에서 $m_{(3)}$, $m_{(2,1)}$, $m_{(1,1,1)}$의 계수는 각각 $1/3+1/2+1/6=1$, $1/2+3/6=1$, $6/6=1$이고, $e_3$의 식에서는 $1/3-1/2+1/6=0$, $-1/2+3/6=0$, $1$이다.
:::

---

**참고문헌**

**[Mac]** I. G. Macdonald, *Symmetric functions and Hall polynomials*, 2nd ed., Oxford University Press, 1995.  
**[Sta]** R. P. Stanley, *Enumerative combinatorics, Volume 2*, Cambridge University Press, 1999.  
**[Sag]** B. E. Sagan, *The symmetric group*, 2nd ed., Springer, 2001.
