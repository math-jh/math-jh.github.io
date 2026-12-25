---
title: "Schur–Weyl 쌍대성"
description: "Double centralizer 정리로 tensor power 위의 symmetric group과 general linear group의 작용이 서로를 결정한다는 Schur–Weyl duality를 증명한다. 이로부터 characteristic 0에서 general linear group의 polynomial representation을 분류하고, 그 character가 Schur polynomial임을 보인다."
excerpt: "Double centralizer 정리, Schur–Weyl duality, general linear group의 polynomial representation의 분류"

categories: [Math / Algebraic Combinatorics]
permalink: /ko/math/algebraic_combinatorics/schur_weyl_duality
sidebar: 
    nav: "algebraic_combinatorics-ko"

date: 2026-12-22
weight: 6

published: false

---

[§대칭군의 표현](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups){: data-lid="nu50c" }에서 우리는 Schur function이 $S_m$의 irreducible representation에 대응되는 것을 살펴보았다. 한편 [§Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="31zdo" }의 bialternant 공식은 $n$개의 변수에 대한 Schur polynomial이 $\GL_n$의 표현론과도 관련이 있음을 암시한다. 이 글에서는 tensor power $\T^m(V)$ 위에서 $S_m$과 $\GL(V)$의 작용이 서로를 결정한다는 것을 증명하고, 이를 이용하여 $S_m$의 irreducible representation으로부터 $\GL(V)$의 irreducible representation을 얻는다.

이 글에서 $\mathbb{K}$는 별도의 언급이 없으면 characteristic이 $0$인 field이다. Algebraically closed라는 가정은 필요하지 않다. $V$는 $n$차원 $\mathbb{K}$-벡터공간이고 $n\geq 1$이며, representation은 모두 유한차원이다.

## Double centralizer 정리

$\mathbb{K}$-벡터공간 $E$와 subalgebra $A\subseteq\End_\mathbb{K}(E)$에 대하여, $A$의 모든 원소와 commute하는 endomorphism들의 algebra는 $\End_A(E)$이다. 이를 $B$라 하면 정의에 의하여 $A\subseteq\End_B(E)$인데, $A$가 semisimple이면 등호가 성립한다.

::: 정리 1 (Double centralizer)
$\mathbb{K}$를 임의의 field, $E$를 유한차원 $\mathbb{K}$-벡터공간이라 하고, $A\subseteq\End_\mathbb{K}(E)$가 semisimple ring인 subalgebra, $B=\End_A(E)$라 하자. 그럼 다음이 성립한다.

1. $\End_B(E)=A$이다.
2. $S_1,\ldots,S_r$이 simple $A$-module의 isomorphism class마다 하나씩 고른 것이고 모든 $i$에 대하여 $\End_A(S_i)=\mathbb{K}$라 하자. $W_i=\Hom_A(S_i,E)$라 하면 $s\otimes f\mapsto f(s)$는 isomorphism

    $$\bigoplus_{i=1}^rS_i\otimes_\mathbb{K}W_i\cong E$$

    을 주고, $B$의 작용은 $B\cong\prod_{i=1}^r\End_\mathbb{K}(W_i)$를 유도한다. 특히 $B$는 semisimple ring이고, $W_1,\ldots,W_r$은 서로 isomorphic하지 않은 simple $B$-module이며, 임의의 simple $B$-module은 이들 중 하나와 isomorphic하다.
:::
::: 증명
1. $f\in\End_B(E)$라 하고 $E$의 basis $x_1,\ldots,x_d$를 고정하자. $A$가 semisimple ring이므로 $E^d$는 semisimple $A$-module이고 ([\[환론\] §아틴-웨더번 정리, ⁋명제 2](/ko/math/ring_theory/artin_wedderburn#prop2){: data-lid="wlg1w" }), $x=(x_1,\ldots,x_d)$가 생성하는 submodule $Ax$는 $E^d$의 direct summand이다. ([\[환론\] §반단순가군, ⁋정리 5](/ko/math/ring_theory/semisimple_modules#thm5){: data-lid="z5k4t" }) $E^d$에서 $Ax$로의 $A$-linear projection $\pi$를 $d\times d$ 행렬로 보면 그 성분들은 $\End_A(E)=B$에 속한다. 따라서 각 성분에 $f$를 적용하는 $f^{\oplus d}:E^d\rightarrow E^d$는 $\pi$와 commute하고,

    $$f^{\oplus d}(x)=f^{\oplus d}(\pi(x))=\pi(f^{\oplus d}(x))\in Ax$$

    이다. 즉 어떤 $a\in A$가 존재하여 모든 $i$에 대해 $f(x_i)=ax_i$이고, $f=a\in A$이다.

2. $E$는 simple $A$-module들의 direct sum이다. 주어진 map은 $E$에 대하여 direct sum을 보존하므로 $E=S_j$일 때 isomorphism임을 보이면 되는데, [\[환론\] §나눗셈환, ⁋보조정리 10](/ko/math/ring_theory/division_rings#lem10){: data-lid="hue9r" }과 가정에 의하여 $\Hom_A(S_i,S_j)$는 $i=j$이면 $\mathbb{K}$이고 $i\neq j$이면 $0$이므로 이는 분명하다. $b\in B$는 $W_i$에 $f\mapsto b\circ f$로 작용하고, 이 때 위의 isomorphism은 $B$-linear이다. $b$가 모든 $W_i$에 $0$으로 작용하면 $E$ 위에서도 $0$이므로 $B\rightarrow\prod_i\End_\mathbb{K}(W_i)$는 injective이다. 거꾸로 $\prod_i\End_\mathbb{K}(W_i)$의 원소를 $\bigoplus_iS_i\otimes W_i$의 둘째 성분들에 작용시킨 것은 $A$의 작용과 commute하므로 이는 surjective이다.

    만일 $W_i=0$이라면, [\[환론\] §아틴-웨더번 정리, ⁋정리 11](/ko/math/ring_theory/artin_wedderburn#thm11){: data-lid="x23zz" }의 분해에서 $S_i$에 대응되는 $A$의 인자가 $E$에 $0$으로 작용하게 되어 $A\subseteq\End_\mathbb{K}(E)$라는 가정에 모순이다. 즉 모든 $W_i$는 $0$이 아니고, 나머지 주장은 [\[환론\] §아틴-웨더번 정리, ⁋따름정리 12](/ko/math/ring_theory/artin_wedderburn#cor12){: data-lid="bz4m5" }에서 얻어진다.
:::

즉 $E$ 위에서 두 algebra $A$와 $B$는 서로의 centralizer이고, 둘의 simple module들은 $S_i\leftrightarrow W_i$로 일대일로 대응된다. 이제 이를 $E=\T^m(V)$에 적용하자.

## Schur–Weyl 쌍대성

$S_m$은 [\[다중선형대수학\] §대칭텐서, §§대칭텐서](/ko/math/multilinear_algebra/symmetric_tensors#대칭텐서){: data-lid="48yz5" }에서와 같이

$$\sigma(x_1\otimes\cdots\otimes x_m)=x_{\sigma^{-1}(1)}\otimes\cdots\otimes x_{\sigma^{-1}(m)}$$

으로 $\T^m(V)$에 작용하고, $g\in\GL(V)$는 $g^{\otimes m}(x_1\otimes\cdots\otimes x_m)=gx_1\otimes\cdots\otimes gx_m$으로 작용한다. 두 작용은 commute한다.

::: 보조정리 2
$\T^m(V)$ 위의 endomorphism 중 $S_m$의 작용과 commute하는 것들의 algebra $\End_{S_m}(\T^m(V))$는 $g\in\GL(V)$에 대한 $g^{\otimes m}$들로 span된다.
:::
::: 증명
$V$가 유한차원이므로 $X_1\otimes\cdots\otimes X_m$을 $x_1\otimes\cdots\otimes x_m\mapsto X_1x_1\otimes\cdots\otimes X_mx_m$으로 보는 것은 isomorphism $\T^m(\End_\mathbb{K}(V))\cong\End_\mathbb{K}(\T^m(V))$을 준다. 이 때

$$\sigma\circ(X_1\otimes\cdots\otimes X_m)\circ\sigma^{-1}=X_{\sigma^{-1}(1)}\otimes\cdots\otimes X_{\sigma^{-1}(m)}$$

이므로, $\End_{S_m}(\T^m(V))$는 $\End_\mathbb{K}(V)$의 symmetric tensor들의 공간 $\Sym^m(\End_\mathbb{K}(V))$와 같다. ([\[다중선형대수학\] §대칭텐서, ⁋정의 3](/ko/math/multilinear_algebra/symmetric_tensors#def3){: data-lid="kph4b" })

우선 이 공간이 $X\in\End_\mathbb{K}(V)$에 대한 $X^{\otimes m}$들로 span됨을 보이자. $m=0$인 경우는 자명하므로 $m\geq 1$이라 하자. 임의의 $u\in\Sym^m(\End_\mathbb{K}(V))$에 대하여 $u=(m!)^{-1}\sum_{\sigma\in S_m}\sigma u$이므로, $u$는 $\sum_\sigma\sigma(X_1\otimes\cdots\otimes X_m)$ 꼴의 원소들의 일차결합이다. 그런데 이 원소는 $\Sym(\End_\mathbb{K}(V))$에서의 곱 $X_1X_2\cdots X_m$이므로 ([\[다중선형대수학\] §대칭텐서, ⁋명제 4](/ko/math/multilinear_algebra/symmetric_tensors#prop4){: data-lid="3vs2r" }), [\[다중선형대수학\] §대칭텐서, ⁋따름정리 5](/ko/math/multilinear_algebra/symmetric_tensors#cor5){: data-lid="jbimp" }의 다섯째 결과에 의하여 $X_H=\sum_{i\in H}X_i$에 대한 $X_H^{\otimes m}$들의 일차결합이다.

이제 $X\in\End_\mathbb{K}(V)$를 고정하자. $X+c\id_V$는 유한 개의 $c\in\mathbb{K}$를 제외하면 가역이고 $\mathbb{K}$는 무한집합이므로, $X+c_j\id_V$가 가역인 서로 다른 $c_0,\ldots,c_m\in\mathbb{K}$가 존재한다. $(X+c\id_V)^{\otimes m}=\sum_{i=0}^mc^iY_i$로 전개하면 $Y_i$들은 $c$와 무관하고 $Y_0=X^{\otimes m}$이다. Vandermonde 행렬 $(c_j^i)_{i,j}$는 가역이므로 $Y_0$은 $(X+c_j\id_V)^{\otimes m}$들의 일차결합이다.
:::

이제 $\lambda\vdash m$에 대하여, $S^\lambda$를 $\mathbb{K}$ 위의 Specht module이라 하고

$$\mathbb{S}_\lambda(V)=\Hom_{S_m}(S^\lambda,\T^m(V))$$

로 정의하자. $\GL(V)$의 작용은 $S_m$의 작용과 commute하므로 $(g\cdot f)(s)=g^{\otimes m}f(s)$는 $\mathbb{S}_\lambda(V)$ 위의 $\GL(V)$의 representation을 정의한다. $V\mapsto\mathbb{S}_\lambda(V)$를 *Schur functor*라 부른다.

::: 정리 3 (Schur–Weyl)
$S_m$의 작용이 정의하는 $\mathbb{K}[S_m]\rightarrow\End_\mathbb{K}(\T^m(V))$의 image를 $A$, $g\in\GL(V)$에 대한 $g^{\otimes m}$들이 span하는 부분공간을 $B$라 하자. 그럼 $A$와 $B$는 semisimple ring이고

$$B=\End_A(\T^m(V)),\qquad A=\End_B(\T^m(V))$$

이다. 또 $S_m\times\GL(V)$의 representation으로서

$$\T^m(V)\cong\bigoplus_{\lambda\vdash m}S^\lambda\otimes_\mathbb{K}\mathbb{S}_\lambda(V)$$

이고, $\mathbb{S}_\lambda(V)$들은 $0$이거나 $\GL(V)$의 irreducible representation이며, $0$이 아닌 것들은 서로 isomorphic하지 않다.
:::
::: 증명
$B=\End_A(\T^m(V))$는 [보조정리 2](#lem2){: data-lid="9j92t" }이다. [§대칭군의 표현, ⁋정리 7](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm7){: data-lid="jjjuw" }에 의하여 $\mathbb{K}[S_m]\cong\prod_\lambda\End_\mathbb{K}(S^\lambda)$이므로 이는 semisimple ring이고, 그 quotient인 $A$ 또한 $\End_\mathbb{K}(S^\lambda)$들 가운데 일부의 곱이다. 즉 simple $A$-module은 이 일부에 해당하는 $S^\lambda$들이고, $\End_A(S^\lambda)=\mathbb{K}$이므로 [정리 1](#thm1){: data-lid="xqmoa" }을 적용할 수 있다. 나머지 $S^\lambda$들은 $A$-module이 아니므로 $\T^m(V)$의 submodule로 나타나지 않고, 이들에 대해서는 $\mathbb{S}_\lambda(V)=0$이다.

$\GL(V)$의 representation $\mathbb{S}_\lambda(V)$에서 $\GL(V)$-invariant subspace는 $B$-submodule과 같고, 이들 사이의 $\GL(V)$-map은 $B$-linear map과 같다. $B$가 $g^{\otimes m}$들로 span되기 때문이다. 따라서 마지막 주장도 [정리 1](#thm1){: data-lid="qurc8" }에서 얻어진다.
:::

$\lambda=(m)$이면 $S^{(m)}$이 trivial representation이므로 $\mathbb{S}_{(m)}(V)=\Sym^m(V)$는 symmetric tensor들의 공간이고, $\lambda=(1^m)$이면 $\mathbb{S}_{(1^m)}(V)$는 $\sigma z=\sgn(\sigma)z$를 만족하는 $z$들의 공간으로 characteristic이 $0$이므로 $\bigwedge^mV$와 isomorphic하다. 가령 $m=2$이면 [정리 3](#thm3){: data-lid="at9l4" }의 분해는 $V\otimes V\cong\Sym^2(V)\oplus\bigwedge^2V$이다.

## Character

$V$의 basis $v_1,\ldots,v_n$을 고정하여 $\GL(V)=\GL_n(\mathbb{K})$로 보고, $a_1,\ldots,a_n\in\mathbb{K}^\times$을 대각성분으로 갖는 대각행렬을 $\diag(a_1,\ldots,a_n)$으로 적자.

::: 정리 4
$\lambda\vdash m$이고 $g=\diag(a_1,\ldots,a_n)$이면 $\mathbb{S}_\lambda(V)$ 위에서 $g$의 trace는

$$\tr\bigl(g\vert_{\mathbb{S}_\lambda(V)}\bigr)=s_\lambda(a_1,\ldots,a_n)$$

이다. 따라서 $\mathbb{S}_\lambda(V)\neq 0$인 것은 $\ell(\lambda)\leq n$인 것과 동치이고, $\dim\mathbb{S}_\lambda(V)$는 shape이 $\lambda$이고 $n$ 이하의 숫자만을 사용한 semistandard tableau의 개수이다.
:::
::: 증명
$\sigma\in S_m$의 cycle type을 $\mu$라 하고, $\T^m(V)$ 위에서 $\sigma\circ g^{\otimes m}$의 trace를 두 가지 방법으로 계산하자. $\T^m(V)$의 basis $v_{i_1}\otimes\cdots\otimes v_{i_m}$은 $\sigma\circ g^{\otimes m}$에 의하여 $a_{i_1}\cdots a_{i_m}v_{i_{\sigma^{-1}(1)}}\otimes\cdots\otimes v_{i_{\sigma^{-1}(m)}}$으로 옮겨지므로, 대각성분이 $0$이 아닌 것은 $j\mapsto i_j$가 $\sigma$의 각 cycle 위에서 상수일 때이다. 따라서 trace는 각 cycle마다 index를 하나씩 고르는 방법들에 대한 합

$$\prod_{j=1}^{\ell(\mu)}\bigl(a_1^{\mu_j}+\cdots+a_n^{\mu_j}\bigr)=p_\mu(a_1,\ldots,a_n)$$

이다. 한편 [정리 3](#thm3){: data-lid="q4r3j" }에 의하여 이는 $\sum_\lambda\rchi^\lambda(\mu)\tr(g\vert_{\mathbb{S}_\lambda(V)})$와 같다. [§대칭군의 표현, ⁋정리 10](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm10){: data-lid="gnyw9" }에 의하여 $p_\mu=\sum_\lambda\rchi^\lambda(\mu)s_\lambda$이므로 모든 $\mu\vdash m$에 대하여

$$\sum_{\lambda\vdash m}\rchi^\lambda(\mu)\Bigl(\tr\bigl(g\vert_{\mathbb{S}_\lambda(V)}\bigr)-s_\lambda(a_1,\ldots,a_n)\Bigr)=0$$

이다. $p_\mu$들과 $s_\lambda$들은 모두 $\Lambda_\mathbb{Q}^m$의 basis이므로 행렬 $(\rchi^\lambda(\mu))_{\lambda,\mu}$는 가역이고, 첫째 주장을 얻는다. $a_1=\cdots=a_n=1$을 대입하면 $\dim\mathbb{S}_\lambda(V)=s_\lambda(1,\ldots,1)$이고, 이는 $n$ 이하의 숫자만을 사용한 shape $\lambda$의 tableau의 개수이다. $\ell(\lambda)\leq n$이면 $i$번째 행에 $i$를 적은 tableau가 있고, $\ell(\lambda)>n$이면 첫째 열을 채울 수 없으므로 이러한 tableau는 없다.
:::

이 차원은 hook length를 이용하여 계산할 수도 있다.

::: 명제 5
$\ell(\lambda)\leq n$이면

$$\dim\mathbb{S}_\lambda(V)=\prod_{1\leq i<j\leq n}\frac{\lambda_i-\lambda_j+j-i}{j-i}=\prod_{(i,j)\in\lambda}\frac{n+j-i}{\operatorname{hook}_\lambda(i,j)}$$

이다.
:::
::: 증명
$l_i=\lambda_i+n-i$라 하고, 변수 $\t$에 대하여 $\x_i=\t^{n-i}$를 대입하자. 그럼 $a_{\lambda+\delta}$는 $\det\bigl((\t^{l_j})^{n-i}\bigr)_{i,j}=\prod_{i<j}(\t^{l_i}-\t^{l_j})$가 되므로, [§Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="h444e" }에 의하여

$$s_\lambda(\t^{n-1},\ldots,\t,1)=\prod_{1\leq i<j\leq n}\frac{\t^{l_i}-\t^{l_j}}{\t^{n-i}-\t^{n-j}}$$

이다. 분모와 분자의 각 인자를 $\t-1$로 나눈 후 $\t=1$을 대입하면 첫째 등호를 얻는다. 다음으로 [§대칭군의 표현, ⁋정리 16](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm16){: data-lid="fmos8" }과 그 증명의 식 (3)을 비교하면 $\prod_{i<j}(l_i-l_j)=\prod_il_i!/\prod_{(i,j)\in\lambda}\operatorname{hook}_\lambda(i,j)$이다. $\prod_{i<j}(j-i)=\prod_i(n-i)!$이고

$$\frac{l_i!}{(n-i)!}=(n-i+1)(n-i+2)\cdots(n-i+\lambda_i)=\prod_{j=1}^{\lambda_i}(n+j-i)$$

이므로 둘째 등호를 얻는다.
:::

::: 예시 6
$n=3$이고 $m=3$이라 하자. [명제 5](#prop5){: data-lid="gkok0" }에 의하여 $\mathbb{S}_{(3)}(V)$, $\mathbb{S}_{(2,1)}(V)$, $\mathbb{S}_{(1,1,1)}(V)$의 차원은 각각

$$\frac{3\cdot 4\cdot 5}{3\cdot 2\cdot 1}=10,\qquad\frac{3\cdot 4\cdot 2}{3\cdot 1\cdot 1}=8,\qquad\frac{3\cdot 2\cdot 1}{3\cdot 2\cdot 1}=1$$

이고, $S^\lambda$의 차원은 각각 $1,2,1$이므로 [정리 3](#thm3){: data-lid="c2yhq" }의 분해에서 차원을 비교하면 $27=1\cdot 10+2\cdot 8+1\cdot 1$이다. $n=2$이면 이 차원들은 $4,2,0$이고 $8=1\cdot 4+2\cdot 2$이다. 이 경우 $\mathbb{S}_{(1,1,1)}(V)=0$이므로 $\mathbb{K}[S_3]\rightarrow\End_\mathbb{K}(\T^3(V))$는 injective가 아니고, $\sum_\sigma\sgn(\sigma)\sigma$가 그 kernel을 생성한다.
:::

## Polynomial representation

$\GL_n(\mathbb{K})$의 representation $\rho:\GL_n(\mathbb{K})\rightarrow\GL(W)$가 *polynomial representation*이라는 것은, $W$의 basis에 대하여 $\rho(g)$의 각 성분이 $g$의 성분 $g_{ij}$들에 대한 polynomial이라는 것이다. 이는 basis의 선택과 무관하다. 이 polynomial들이 모두 degree $m$의 homogeneous polynomial일 때 $W$를 *degree $m$의 polynomial representation*이라 부른다. $\mathbb{K}$가 무한집합이므로 $\GL_n(\mathbb{K})$ 위에서 $0$인 polynomial $f(g_{ij})$는 $0$이다. $f\cdot\det$이 $\Mat_n(\mathbb{K})$ 전체에서 $0$이기 때문이다. 따라서 이 polynomial들은 $\rho$로부터 유일하게 결정된다.

$\T^m(V)$는 degree $m$의 polynomial representation이고, 그 direct summand와 isomorphic한 $\mathbb{S}_\lambda(V)$도 그러하다. 우리는 이들이 irreducible polynomial representation 전체임을 보인다.

::: 명제 7
$W$가 $\GL_n(\mathbb{K})$의 polynomial representation이면, degree $m$의 polynomial representation $W_m$들이 존재하여 $W=\bigoplus_{m\geq 0}W_m$이다.
:::
::: 증명
$c\in\mathbb{K}^\times$에 대하여 $\rho(c\id)$의 성분은 $c$에 대한 polynomial이므로, 유한 개를 제외하고 $0$인 $\pi_m\in\End_\mathbb{K}(W)$들에 대하여 $\rho(c\id)=\sum_mc^m\pi_m$이다. $\rho(c\id)\rho(d\id)=\rho(cd\id)$로부터

$$\sum_{i,j}c^id^j\pi_i\pi_j=\sum_m(cd)^m\pi_m$$

이 모든 $c,d\in\mathbb{K}^\times$에 대하여 성립하고, $\mathbb{K}$가 무한집합이므로 $\pi_i\pi_j=\delta_{ij}\pi_i$이다. 또 $c=1$을 대입하면 $\sum_m\pi_m=\id_W$이다. 따라서 $W_m=\pi_m(W)$라 하면 $W=\bigoplus_mW_m$이다. $c\id$는 $\GL_n(\mathbb{K})$의 모든 원소와 commute하므로 $\rho(g)$는 모든 $\pi_m$과 commute하고, $W_m$은 $\GL_n(\mathbb{K})$-invariant이다. $W_m$ 위에서 $\rho(cg)=c^m\rho(g)$이므로, $\rho(g)$의 성분 $f$의 degree $i$인 부분을 $f_i$라 하면 $\sum_i(c^i-c^m)f_i(g)=0$이 모든 $c$와 $g$에 대하여 성립한다. 따라서 $i\neq m$이면 $f_i=0$이다.
:::

::: 정리 8
Characteristic이 $0$인 field $\mathbb{K}$에 대하여 다음이 성립한다.

1. $\GL_n(\mathbb{K})$의 모든 polynomial representation은 irreducible representation들의 direct sum이다.
2. $\ell(\lambda)\leq n$인 partition $\lambda$에 대한 $\mathbb{S}_\lambda(V)$들은 서로 isomorphic하지 않은 irreducible polynomial representation이고, 임의의 irreducible polynomial representation은 이들 중 하나와 isomorphic하다.
3. Polynomial representation $W$에 대하여 $\tr(\diag(a_1,\ldots,a_n)\vert_W)=\rchi_W(a_1,\ldots,a_n)$인 유일한 symmetric polynomial $\rchi_W\in\Lambda_n$이 존재하고, $\rchi_W=\rchi_{W'}$이면 $W\cong W'$이다.
:::
::: 증명
[명제 7](#prop7){: data-lid="1d5wy" }에 의하여 $W$가 degree $m$의 polynomial representation이라 가정해도 된다. $\rho(g)$의 성분들을 정의하는 homogeneous polynomial은 $\rho$를 degree $m$의 homogeneous polynomial mapping $\End_\mathbb{K}(V)\rightarrow\End_\mathbb{K}(W)$로 확장한다. [\[다중선형대수학\] §대칭텐서, ⁋명제 10](/ko/math/multilinear_algebra/symmetric_tensors#prop10){: data-lid="0av5x" }에 의하여 선형사상

$$\theta:\Sym^m(\End_\mathbb{K}(V))\rightarrow\End_\mathbb{K}(W)$$

이 존재하여 $\rho(g)=\theta(g^{\otimes m})$이다. [보조정리 2](#lem2){: data-lid="ed36u" }와 그 증명에서 $\Sym^m(\End_\mathbb{K}(V))$는 [정리 3](#thm3){: data-lid="own7b" }의 algebra $B$이고 $g^{\otimes m}$들로 span된다. $\theta(g^{\otimes m}h^{\otimes m})=\rho(gh)=\theta(g^{\otimes m})\theta(h^{\otimes m})$이고 $\theta(\id)=\id_W$이므로 $\theta$는 algebra homomorphism이다. 즉 $W$는 $B$-module이고, $\GL_n(\mathbb{K})$-invariant subspace와 $B$-submodule은 같다.

$B$는 semisimple ring이므로 $W$는 simple $B$-module들의 direct sum이다. [정리 1](#thm1){: data-lid="wfskq" }과 [정리 4](#thm4){: data-lid="h4ha8" }에 의하여 simple $B$-module은 $\lambda\vdash m$이고 $\ell(\lambda)\leq n$인 $\mathbb{S}_\lambda(V)$들이고, 이들은 서로 isomorphic하지 않다. $\lvert\lambda\rvert\neq\lvert\mu\rvert$이면 $\mathbb{S}_\lambda(V)$와 $\mathbb{S}_\mu(V)$는 degree가 다르므로 isomorphic하지 않다. 이로써 첫째와 둘째 결과를 얻는다. $W\cong\bigoplus_\lambda\mathbb{S}_\lambda(V)^{\oplus r_\lambda}$이면 [정리 4](#thm4){: data-lid="dyffi" }에 의하여 $\rchi_W=\sum_\lambda r_\lambda s_\lambda(\x_1,\ldots,\x_n)$이고, $\mathbb{K}$가 무한집합이므로 이는 trace로부터 유일하게 결정된다. [§Schur function, ⁋명제 3](/ko/math/algebraic_combinatorics/schur_functions#prop3){: data-lid="bjkg0" }에 의하여 $\ell(\lambda)\leq n$인 $s_\lambda(\x_1,\ldots,\x_n)$들은 $\Lambda_n$의 basis이므로 $\rchi_W$는 $r_\lambda$들을 결정한다.
:::

셋째 결과의 $\rchi_W$를 $W$의 *character*라 부르자. Tensor product의 character는 character들의 곱이므로, $s_\lambda s_\mu$의 전개로부터

$$\mathbb{S}_\lambda(V)\otimes\mathbb{S}_\mu(V)\cong\bigoplus_{\ell(\nu)\leq n}\mathbb{S}_\nu(V)^{\oplus c_{\lambda\mu}^\nu}\tag{1}$$

를 얻는다. 즉 Littlewood–Richardson 수는 $S_m$에서는 induced representation에 나타나는 irreducible representation의 중복도이고, $\GL_n(\mathbb{K})$에서는 tensor product에 나타나는 irreducible representation의 중복도이다. 특히 $\mu=(k)$와 $\mu=(1^k)$인 경우 [§Littlewood–Richardson 규칙, ⁋정리 3](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#thm3){: data-lid="dmyx2" }은 각각 $\Sym^k(V)$와 $\bigwedge^kV$를 tensor하는 규칙이 된다.

위의 분류에서 characteristic이 $0$이라는 가정의 역할은 크게 두 가지이다. 우선 $\mathbb{K}$가 무한집합이므로 polynomial과 polynomial이 정의하는 함수를 구별하지 않아도 된다. 또 $m!$이 $\mathbb{K}$에서 가역이라는 것은 [보조정리 2](#lem2){: data-lid="gars9" }의 증명에서 직접 사용되었고, $\mathbb{K}[S_m]$이 semisimple이 되도록 한다. [정리 3](#thm3){: data-lid="4drmf" }에서 $A$와 $B$가 서로의 centralizer라는 부분은 임의의 무한한 field에서 성립한다는 것이 알려져 있지만, characteristic이 양수이면 $A$와 $B$는 일반적으로 semisimple이 아니고 [정리 8](#thm8){: data-lid="7v8ps" }도 성립하지 않는다.

::: 예시 9
$\mathbb{K}$가 characteristic이 $2$인 무한한 field이고 $V=\mathbb{K}v_1\oplus\mathbb{K}v_2$라 하자. Symmetric algebra의 degree $2$ 성분 $\S^2(V)$는 $v_1^2,v_1v_2,v_2^2$를 basis로 갖는 $\GL_2(\mathbb{K})$의 polynomial representation이다. $(av_1+bv_2)^2=a^2v_1^2+b^2v_2^2$이므로 $U=\mathbb{K}v_1^2\oplus\mathbb{K}v_2^2$는 $\GL_2(\mathbb{K})$-invariant subspace이다.

$U$의 invariant complement가 있다면 이는 $u=v_1v_2+\alpha v_1^2+\beta v_2^2$ 꼴의 원소로 span되는 직선이다. $c\neq 0,1$인 $c\in\mathbb{K}$를 고르면 $\diag(c,1)$은 $u$를 $cv_1v_2+\alpha c^2v_1^2+\beta v_2^2$로 옮기고, 이것이 $cu$와 같아야 하므로 $\alpha=\beta=0$이다. 그런데 $v_1\mapsto v_1+v_2$, $v_2\mapsto v_2$로 주어지는 $\GL_2(\mathbb{K})$의 원소는 $v_1v_2$를 $v_1v_2+v_2^2$으로 옮기므로 이 직선은 invariant가 아니다. 따라서 $\S^2(V)$는 irreducible representation들의 direct sum이 아니다.
:::

## Rational representation

$\rho(g)$의 성분들이 $g_{ij}$와 $\det(g)^{-1}$에 대한 polynomial일 때 $W$를 *rational representation*이라 부른다. 가령 $V^\ast$이나, $g\mapsto\det(g)^r$ ($r\in\mathbb{Z}$)으로 정의되는 $1$차원 representation $\det^r$은 rational representation이다. $W$가 rational representation이면 충분히 큰 $r$에 대하여 $W\otimes\det^r$은 polynomial representation이다. 이 관찰로부터 분류가 바로 확장된다.

::: 명제 10
$\GL_n(\mathbb{K})$의 모든 rational representation은 irreducible representation들의 direct sum이고, irreducible rational representation의 isomorphism class들은 $\lambda_1\geq\cdots\geq\lambda_n$을 만족하는 정수들의 수열 $\lambda=(\lambda_1,\ldots,\lambda_n)\in\mathbb{Z}^n$과 일대일로 대응된다. $\lambda$에 대응되는 representation은 $\lambda_n+r\geq 0$인 임의의 $r$에 대하여 $\mathbb{S}_{\lambda+(r^n)}(V)\otimes\det^{-r}$이다.
:::
::: 증명
$W\otimes\det^r$이 polynomial representation이 되도록 하는 $r$을 택하면 첫째 주장은 [정리 8](#thm8){: data-lid="luf0x" }에서 얻어진다. $\ell(\lambda)\leq n$인 partition $\lambda$에 대하여 $\mathbb{S}_\lambda(V)\otimes\det$의 character는 $\x_1\cdots\x_ns_\lambda(\x_1,\ldots,\x_n)$이고, [§Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="n9t73" }의 분자의 각 행에 $\x_i$를 곱하면 이는 $s_{\lambda+(1^n)}(\x_1,\ldots,\x_n)$이다. 따라서 [정리 8](#thm8){: data-lid="vvu7c" }에 의하여 $\mathbb{S}_\lambda(V)\otimes\det\cong\mathbb{S}_{\lambda+(1^n)}(V)$이고, $\mathbb{S}_{\lambda+(r^n)}(V)\otimes\det^{-r}$은 $r$의 선택과 무관하다. 임의의 irreducible rational representation이 이 꼴이라는 것은 분명하다. 두 수열 $\lambda,\mu$에 대응되는 representation이 isomorphic하면, 충분히 큰 공통의 $r$에 대하여 $\det^r$을 tensor하면 $\mathbb{S}_{\lambda+(r^n)}(V)\cong\mathbb{S}_{\mu+(r^n)}(V)$이므로 $\lambda=\mu$이다.
:::

## Highest weight

이제 $\mathbb{K}=\mathbb{C}$라 하고, 지금까지의 분류를 Lie algebra $\sl_n=\sl_n(\mathbb{C})$의 highest weight 이론과 비교하자. $\GL_n(\mathbb{C})$의 polynomial representation $\rho$를 항등행렬에서 미분하면 $\gl_n$의 representation $\dd{\rho}:\gl_n\rightarrow\End_\mathbb{C}(W)$를 얻고, $\rho(\exp X)=\exp(\dd{\rho}(X))$이다. 가령 $\T^m(V)$ 위에서 $X\in\gl_n$은

$$x_1\otimes\cdots\otimes x_m\mapsto\sum_{i=1}^mx_1\otimes\cdots\otimes Xx_i\otimes\cdots\otimes x_m$$

으로 작용한다. 이하에서 사용하는 Lie algebra의 용어들은 [\[리 이론\] §근계](/ko/math/lie_theory/root_systems){: data-lid="isy5y" }와 [\[리 이론\] §최고 무게 가군](/ko/math/lie_theory/highest_weight_modules){: data-lid="cspus" }의 것이다. $\sl_n$의 Cartan subalgebra $\mathfrak{h}$로는 trace가 $0$인 대각행렬들의 부분공간을, positive root로는 $i<j$에 대하여 $\diag(d_1,\ldots,d_n)\mapsto d_i-d_j$로 주어지는 것들을 택한다. $(i,j)$ 성분만 $1$이고 나머지가 $0$인 행렬을 $E_{ij}$라 하면, simple root에 대응되는 raising operator와 coroot은 각각

$$e_i=E_{i,i+1},\qquad h_i=E_{ii}-E_{i+1,i+1},\qquad 1\leq i\leq n-1$$

이다.

$\ell(\lambda)\leq n$인 $\lambda\vdash m$에 대하여 $\mathbb{S}_\lambda(V)$의 weight들은 $s_\lambda$에서 읽을 수 있다. $\mu\in\mathbb{N}^n$에 대하여, 모든 $\diag(a_1,\ldots,a_n)$이 $a_1^{\mu_1}\cdots a_n^{\mu_n}$을 곱하는 것으로 작용하는 벡터들의 부분공간을 $\mathbb{S}_\lambda(V)_\mu$라 하자. $\T^m(V)$는 $v_{i_1}\otimes\cdots\otimes v_{i_m}$들을 basis로 가지므로 이러한 부분공간들의 direct sum이고, 이 분해는 $S_m$의 작용으로 보존되므로 $\mathbb{S}_\lambda(V)=\bigoplus_\mu\mathbb{S}_\lambda(V)_\mu$이다. [정리 4](#thm4){: data-lid="4atdt" }에 의하여 $\dim\mathbb{S}_\lambda(V)_\mu$는 $s_\lambda$의 $\x^\mu$의 계수, 즉 shape이 $\lambda$이고 weight가 $\mu$인 tableau의 개수이다. 이로써 tableau의 weight라는 이름은 표현론에서의 weight와 맞는다.

$\mathfrak{h}^\ast$의 원소 $\alpha$가 dominant integral weight라는 것은 모든 $\alpha(h_i)$가 음이 아닌 정수라는 것이고 ([\[리 이론\] §최고 무게 가군, ⁋정의 11](/ko/math/lie_theory/highest_weight_modules#def11){: data-lid="e0xia" }), $L(\alpha)$는 $\alpha$를 highest weight로 갖는 irreducible highest weight module이다. ([\[리 이론\] §최고 무게 가군, ⁋정의 9](/ko/math/lie_theory/highest_weight_modules#def9){: data-lid="u5lkl" })

::: 정리 11
$\ell(\lambda)\leq n$이면 $\mathbb{S}_\lambda(V)$는 $\sl_n$의 representation으로서 irreducible이고,

$$\bar\lambda(h_i)=\lambda_i-\lambda_{i+1},\qquad 1\leq i\leq n-1$$

로 정해지는 dominant integral weight $\bar\lambda$에 대하여 $\mathbb{S}_\lambda(V)\cong L(\bar\lambda)$이다. 따라서 $\sl_n$의 모든 유한차원 irreducible representation은 $\lambda_n=0$인 유일한 $\lambda$에 대한 $\mathbb{S}_\lambda(V)$와 isomorphic하다.
:::
::: 증명
$U\subseteq\mathbb{S}_\lambda(V)$가 $\sl_n$-invariant subspace라 하자. $\id\in\gl_n$은 $\mathbb{S}_\lambda(V)$ 위에 $m=\lvert\lambda\rvert$를 곱하는 것으로 작용하고 $\gl_n=\sl_n\oplus\mathbb{C}\id$이므로 $U$는 $\gl_n$-invariant이다. $\GL_n(\mathbb{C})$의 모든 원소는 $\exp X$ 꼴이다. 이는 Jordan block마다 확인하면 되는데, $c\neq 0$이고 $N$이 nilpotent이면 $c(\id+N)$은 $(\log c)\id+\sum_{r\geq 1}(-1)^{r-1}N^r/r$의 exponential이기 때문이다. 그런데 $\rho(\exp X)=\exp(\dd{\rho}(X))$이므로 $U$는 $\GL_n(\mathbb{C})$-invariant이다. [정리 3](#thm3){: data-lid="mxeo7" }에 의하여 $U=0$이거나 $U=\mathbb{S}_\lambda(V)$이다.

$\mathbb{S}_\lambda(V)_\lambda$의 차원은 $K_{\lambda\lambda}=1$이므로 $0$이 아닌 $v\in\mathbb{S}_\lambda(V)_\lambda$를 택할 수 있다. $\diag(d_1,\ldots,d_n)\in\gl_n$은 $v$에 $\sum_i\lambda_id_i$를 곱하는 것으로 작용하므로 $h_iv=(\lambda_i-\lambda_{i+1})v$이다. 대각행렬 $H=\diag(d_1,\ldots,d_n)$에 대하여 $[H,e_i]=(d_i-d_{i+1})e_i$이므로, $e_iv$는 $\lambda$의 $i$번째 성분에 $1$을 더하고 $i+1$번째 성분에서 $1$을 뺀 $\mu$에 대하여 $H$가 $\sum_j\mu_jd_j$를 곱하는 것으로 작용하는 벡터이다. $e_iv\neq 0$이라면 $\mu\in\mathbb{N}^n$이고 $\mathbb{S}_\lambda(V)_\mu\neq 0$이어야 하는데, $\mu$를 재배열한 partition을 $\mu^+$라 할 때 $s_\lambda$의 대칭성과 [§Schur function, ⁋명제 3](/ko/math/algebraic_combinatorics/schur_functions#prop3){: data-lid="nv8w9" }에 의하여 $\mu^+\trianglelefteq\lambda$이고,

$$\mu_1+\cdots+\mu_i\leq\mu^+_1+\cdots+\mu^+_i\leq\lambda_1+\cdots+\lambda_i$$

이다. 그런데 좌변은 $\lambda_1+\cdots+\lambda_i+1$이므로 이는 모순이다. 따라서 모든 $i$에 대하여 $e_iv=0$이고, $v$는 weight $\bar\lambda$의 highest weight vector이다. ([\[리 이론\] §최고 무게 가군, ⁋정의 4](/ko/math/lie_theory/highest_weight_modules#def4){: data-lid="5z0yh" }) $\mathbb{S}_\lambda(V)$는 irreducible이므로 $v$로 생성되고, [\[리 이론\] §최고 무게 가군, ⁋명제 10](/ko/math/lie_theory/highest_weight_modules#prop10){: data-lid="q64y5" }에 의하여 $\mathbb{S}_\lambda(V)\cong L(\bar\lambda)$이다.

임의의 음이 아닌 정수 $c_1,\ldots,c_{n-1}$에 대하여 $\lambda_n=0$이고 $\lambda_i-\lambda_{i+1}=c_i$인 partition은 $\lambda_i=c_i+\cdots+c_{n-1}$로 유일하게 정해진다. 따라서 마지막 주장은 [\[리 이론\] §최고 무게 가군, ⁋정리 12](/ko/math/lie_theory/highest_weight_modules#thm12){: data-lid="s8lz3" }에서 얻어진다.
:::

$\GL_n(\mathbb{C})$의 representation으로서 $\mathbb{S}_\lambda(V)$와 $\mathbb{S}_{\lambda+(1^n)}(V)\cong\mathbb{S}_\lambda(V)\otimes\det$은 서로 다르지만, $\det$은 $\sl_n$에서 trivial representation이 되므로 둘은 $\sl_n$의 representation으로는 isomorphic하다. 또 $\sl_n$의 Weyl group은 $\diag(d_1,\ldots,d_n)$의 성분들을 permute하는 $S_n$이고, $\delta=(n-1,\ldots,1,0)$은 모든 $h_i$에서 $1$의 값을 가지므로 $\mathfrak{h}$ 위에서 Weyl vector와 같다. 따라서 [정리 4](#thm4){: data-lid="gssaf" }와 bialternant 공식을 합친 식

$$\rchi_{\mathbb{S}_\lambda(V)}=\frac{\sum_{\sigma\in S_n}\sgn(\sigma)\sigma(\x^{\lambda+\delta})}{\sum_{\sigma\in S_n}\sgn(\sigma)\sigma(\x^\delta)}$$

은 $\mathfrak{h}$로 제한하였을 때 $\sl_n$에 대한 [\[리 이론\] §Weyl character formula, ⁋정리 9](/ko/math/lie_theory/weyl_character_formula#thm9){: data-lid="clune" }이고, [명제 5](#prop5){: data-lid="httpv" }의 첫째 등호는 [\[리 이론\] §Weyl character formula, ⁋따름정리 10](/ko/math/lie_theory/weyl_character_formula#cor10){: data-lid="zkitq" }이다.

::: 예시 12
$n=3$이고 $\lambda=(2,1)$이라 하자. $s_{(2,1)}=m_{(2,1)}+2m_{(1,1,1)}$이므로

$$\frac{s_{(2,1)}(\x_1,\x_2,\x_3)}{\x_1\x_2\x_3}=2+\sum_{i\neq j}\frac{\x_i}{\x_j}$$

이고, 이는 $\GL_3(\mathbb{C})$가 conjugation으로 작용하는 $\sl_3$의 character이다. $E_{ij}$가 $a_i/a_j$를 곱하는 weight를 갖고, trace가 $0$인 대각행렬들의 부분공간이 $2$차원이기 때문이다. 따라서 $\mathbb{S}_{(2,1)}(V)\cong\sl_3\otimes\det$이고, $\sl_3$의 representation으로서 $\mathbb{S}_{(2,1)}(V)$는 adjoint representation이다. 다음 그림은 $s_{(2,1)}(\x_1,\x_2,\x_3)$의 여덟 항에 대응되는 tableau를 각각의 weight의 위치에 놓은 것으로, 바깥의 여섯은 $E_{ij}$들의 weight에, 가운데의 둘은 trace가 $0$인 대각행렬들의 weight에 해당한다.

{% diagram Math/Algebraic_Combinatorics/Schur_Weyl_Duality-1.svg width="16.37em" alt="shape이 (2,1)이고 숫자가 3 이하인 여덟 tableau와 그 weight" %}

식 (1)을 [§Littlewood–Richardson 규칙, ⁋예시 4](/ko/math/algebraic_combinatorics/littlewood_richardson_rule#ex4){: data-lid="g2oxu" }의 전개에 적용하면, $\ell(\nu)>3$인 항들은 사라지고

$$\mathbb{S}_{(2,1)}(V)^{\otimes 2}\cong\mathbb{S}_{(4,2)}(V)\oplus\mathbb{S}_{(4,1,1)}(V)\oplus\mathbb{S}_{(3,3)}(V)\oplus\mathbb{S}_{(3,2,1)}(V)^{\oplus 2}\oplus\mathbb{S}_{(2,2,2)}(V)$$

를 얻는다. [명제 5](#prop5){: data-lid="ydswm" }로 차원을 계산하면 $8^2=27+10+10+2\cdot 8+1$이다. $\sl_3$의 representation으로 보면 $\mathbb{S}_{(3,2,1)}(V)\cong\mathbb{S}_{(2,1)}(V)\otimes\det$이고 $\mathbb{S}_{(2,2,2)}(V)\cong\det^2$이므로, 이는 $\sl_3\otimes\sl_3$에 adjoint representation이 두 번, trivial representation이 한 번 나타난다는 것을 뜻한다.
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Young tableaux*, London Mathematical Society Student Texts 35, Cambridge University Press, 1997.  
**[FH]** W. Fulton and J. Harris, *Representation theory: a first course*, Springer, 1991.  
**[Mac]** I. G. Macdonald, *Symmetric functions and Hall polynomials*, 2nd ed., Oxford University Press, 1995.
