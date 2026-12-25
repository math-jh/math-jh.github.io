---
title: "Abelian surface와 bielliptic surface"
description: "Abelian surface 위의 line bundle의 Riemann–Roch 정리와 ampleness, polarization의 type을 다루고, 2차원 principally polarized abelian variety가 genus 2인 curve의 Jacobian이거나 두 타원곡선의 곱임을 증명한다. 이어서 Picard number가 취할 수 있는 값을 결정하고, bielliptic surface를 일곱 유형으로 분류하여 그 불변량을 계산한다."
excerpt: "Polarization의 type, genus 2인 curve의 Jacobian, Picard number와 bielliptic surface의 일곱 유형"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/abelian_and_bielliptic_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 17

published: false
---

[§Kodaira dimension 0인 곡면, ⁋정리 12](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm12){: data-lid="clvau" }의 네 유형 가운데 $e(X)=0$인 것은 abelian surface와 bielliptic surface이다. Abelian surface는 $2$차원 복소토러스이므로 그 위의 line bundle과 curve를 lattice의 언어로 계산할 수 있고, bielliptic surface는 두 타원곡선의 곱을 finite group으로 나눈 것이므로 완전한 목록을 얻을 수 있다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이다. Abelian surface를 $A=U/\Lambda$로 적는다. 여기에서 $U$는 $2$차원 복소벡터공간이고 $\Lambda\cong\mathbb{Z}^4$은 $U$의 lattice이다. $a\in A$에 의한 translation을 $\tau_a(x)=x+a$로 적고, 타원곡선은 언제나 원점을 고정하여 group으로 본다. 

## Abelian surface 위의 curve와 divisor

$K_A\sim0$이고 $\rchi(\mathcal{O}_A)=0$이므로, Riemann–Roch 정리와 genus formula는 각각 다음의 꼴이다. 

$$\rchi(\mathcal{O}_A(D))=\frac{1}{2}D^2,\qquad 2p_a(C)-2=C^2\tag{1}$$

특히 $D^2$은 언제나 짝수이다. 

::: 명제 1
$A$를 abelian surface, $H$를 $A$ 위의 ample divisor라 하자. 

1. $A$ 위의 irreducible curve $C$는 $C^2\geq0$을 만족한다. $C^2=0$인 것은 $C$가 $A$의 $1$차원 abelian subvariety의 translate인 것과 동치이다. 
2. Divisor $D$가 ample인 것은 $D^2>0$이고 $D\cdot H>0$인 것과 동치이다. 이 때 $h^0(D)=\frac{1}{2}D^2$이고 $i>0$이면 $h^i(D)=0$이다. 
:::
::: 증명
1. Translation $\tau_a$는 $\id_A$와 homotopic하므로 $\tau_a^\ast C\equiv C$이다. $C$의 한 점을 $C$ 밖의 점으로 옮기는 translation이 있으므로 적당한 $a$에 대하여 $\tau_a^\ast C\neq C$이고, $C^2=C\cdot\tau_a^\ast C\geq0$이다. 

    $C^2=0$이라 하자. 식 (1)에 의하여 $p_a(C)=1$이다. $C$의 normalization이 $\mathbb{P}^1$이면 [§Albanese variety와 irregular surface, ⁋명제 4](/ko/math/algebraic_surfaces/albanese_varieties#prop4){: data-lid="4euyj" }에 의하여 $\id_A$가 $C$를 한 점으로 보내야 하므로 모순이다. 따라서 $C$의 normalization의 genus는 $1$이고, [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="uh1jj" }에 의하여 $C$는 smooth이다. $C$를 translate하여 $0\in C$라 하고 $0$을 $C$의 원점으로 택하면, inclusion $C\rightarrow A$는 $0$을 $0$으로 보내는 복소토러스 사이의 holomorphic map이므로 homomorphism이다. 즉 $C$는 abelian subvariety이다. 거꾸로 $1$차원 abelian subvariety의 translate는 genus $1$인 smooth curve이므로 식 (1)에 의하여 $C^2=0$이다. 
2. $D$가 ample이면 두 부등식이 성립한다. 거꾸로 $D^2>0$, $D\cdot H>0$이라 하자. 임의의 irreducible curve $C$는 $C^2\geq0$, $C\cdot H>0$을 만족하고, $\Num(A)\otimes\mathbb{R}$의 signature는 $(1,\rho(A)-1)$이므로 $D\cdot C>0$이다. 따라서 Nakai–Moishezon 판정법에 의하여 $D$는 ample이다. ([§Curve의 cone과 ample cone, ⁋정리 3](/ko/math/algebraic_surfaces/cone_of_curves#thm3){: data-lid="aaspa" }) $K_A\sim0$이므로 Kodaira vanishing에 의하여 $i>0$이면 $h^i(D)=0$이고, 식 (1)에서 $h^0(D)=\frac{1}{2}D^2$이다. 
:::

Line bundle 자체는 numerical class보다 더 많은 정보를 갖는다. 이를 기술하기 위해 $U$ 위의 Hermitian form $H$를 사용하자. Hermitian form은 첫째 변수에 대하여 linear인 것으로 하고, $H$의 허수부를 $E=\operatorname{Im}H$로 적는다. $E$는 $E(ix,iy)=E(x,y)$를 만족하는 real alternating form이고, 거꾸로 이러한 $E$는 $H(x,y)=E(ix,y)+iE(x,y)$에 의하여 $H$를 결정한다. $H^2(A,\mathbb{Z})$를 $\Lambda$ 위의 정수값 alternating form들의 group과 동일시하자. 

$E$가 $\Lambda$ 위에서 정수값을 갖는다고 하고, $\beta:\Lambda\rightarrow\{\lvert z\rvert=1\}$이 $\beta(\lambda+\mu)=(-1)^{E(\lambda,\mu)}\beta(\lambda)\beta(\mu)$를 만족한다고 하자. $\Lambda$의 basis에서의 $\beta$의 값을 임의로 정하면 이러한 $\beta$가 유일하게 결정된다. 그럼

$$e_\lambda(v)=\beta(\lambda)\exp\Bigl(\pi H(v,\lambda)+\frac{\pi}{2}H(\lambda,\lambda)\Bigr)\tag{2}$$

는 $e_{\lambda+\mu}(v)=e_\lambda(v+\mu)e_\mu(v)$를 만족하므로, $\Lambda$의 $U\times\mathbb{C}$ 위의 작용 $(v,s)\mapsto(v+\lambda,e_\lambda(v)s)$에 의한 quotient는 $A$ 위의 line bundle이다. 이를 $\mathcal{L}(H,\beta)$로 적는다. 그 section은 $f(v+\lambda)=e_\lambda(v)f(v)$를 만족하는 $U$ 위의 holomorphic function이다. 

::: 명제 2 (Appell–Humbert)
$A=U/\Lambda$를 abelian surface라 하자. 

1. $c_1(\mathcal{L}(H,\beta))=-E$이다. 
2. $A$ 위의 모든 line bundle은 유일한 $(H,\beta)$에 대하여 $\mathcal{L}(H,\beta)$와 isomorphic하다. 
3. $w\in U$의 image를 $a\in A$라 하면 $\tau_a^\ast\mathcal{L}(H,\beta)\cong\mathcal{L}(H,\beta\cdot e^{2\pi iE(w,-)})$이다. 
:::
::: 증명
1. $\lvert e_\lambda(v)\rvert^2=\exp(\pi H(v+\lambda,v+\lambda)-\pi H(v,v))$이므로 $\lvert s\rvert^2e^{-\pi H(v,v)}$은 $\mathcal{L}(H,\beta)$ 위의 Hermitian metric을 정의한다. 따라서 $c_1$은 상수계수 $(1,1)$-form $\frac{i}{2\pi}\partial\bar{\partial}(\pi H(v,v))$로 표현되고, $H=\sum h_{jk}z_j\bar{z}_k$로 적으면 이는 $\frac{i}{2}\sum h_{jk}\dd{z_j}\wedge\dd{\bar{z}_k}$이다. 두 벡터 $x,y$에서의 값은 $\frac{i}{2}(H(x,y)-H(y,x))=-\operatorname{Im}H(x,y)$이다. 
2. 우선 $c_1(\mathcal{L})=0$이라 하자. Exponential sequence에 의하여 $\mathcal{L}$은 $H^1(A,\mathcal{O}_A)$의 원소에서 온다. Hodge 분해에 의하여 $H^1(A,\mathbb{R})\rightarrow H^1(A,\mathcal{O}_A)$는 isomorphism이므로 $\mathcal{L}$은 $H^1(A,\{\lvert z\rvert=1\})=\operatorname{Hom}(\Lambda,\{\lvert z\rvert=1\})$의 원소에서 오고, 이는 $\mathcal{L}\cong\mathcal{L}(0,\beta)$라는 뜻이다. 일반적인 $\mathcal{L}$의 $c_1$은 type이 $(1,1)$인 class이므로 [\[복소기하학\] §Kodaira 매장정리, ⁋예시 14](/ko/math/complex_geometry/kodaira_embedding_theorem#ex14){: data-lid="mfkvh" }에서와 같이 평균을 취하면 상수계수 $(1,1)$-form $-\operatorname{Im}H$로 표현된다. $H$에 대한 $\beta'$을 하나 택하면 $\mathcal{L}\otimes\mathcal{L}(H,\beta')^{-1}$의 $c_1$은 $0$이므로 $\mathcal{L}(0,\beta'')$과 isomorphic하고, $\mathcal{L}\cong\mathcal{L}(H,\beta'\beta'')$이다. 

    첫째 결과에 의하여 $H$는 $\mathcal{L}$로 결정된다. $\mathcal{L}(0,\beta)$가 trivial이면 어디에서도 $0$이 아닌 $f$가 $f(v+\lambda)=\beta(\lambda)f(v)$를 만족한다. $\lvert f\rvert$는 $\Lambda$의 translation에 의하여 보존되므로 bounded이고, Liouville 정리에 의하여 $f$는 상수이다. 따라서 $\beta=1$이다. 
3. $\tau_a^\ast\mathcal{L}(H,\beta)$는 $e_\lambda(v+w)$로 정의된다. 이에 해당하는 section $f$를 $f(v)e^{-\pi H(v,w)}$로 바꾸면 $e_\lambda(v+w)$는

    $$e_\lambda(v+w)e^{-\pi H(\lambda,w)}=e_\lambda(v)e^{\pi H(w,\lambda)-\pi H(\lambda,w)}=e_\lambda(v)e^{2\pi iE(w,\lambda)}$$

    로 바뀐다. 
:::

$D$를 $A$ 위의 divisor라 하고 $\mathcal{O}_A(D)\cong\mathcal{L}(H,\beta)$라 하자. $a\in A$에 $\tau_a^\ast D-D$의 linear equivalence class를 대응시키는 함수를

$$\phi_D:A\rightarrow\Pic(A)$$

로 적으면, [명제 2](#prop2){: data-lid="yx4it" }에 의하여 이는 $w\mapsto e^{2\pi iE(w,-)}$이고 따라서 group homomorphism이다. 이것이 *theorem of the square*이다. 또

$$\ker\phi_D=\{w\in U\mid E(w,\Lambda)\subseteq\mathbb{Z}\}/\Lambda\tag{3}$$

이고, $H$가 nondegenerate이면 이는 finite group이다. 

::: 따름정리 3
$D$가 abelian surface $A$ 위의 ample divisor이면 $\lvert2D\rvert$은 base point를 갖지 않는다. 
:::
::: 증명
[명제 1](#prop1){: data-lid="orwew" }에 의하여 $h^0(D)>0$이므로 $D$가 effective라 하자. $\phi_D$가 homomorphism이므로 임의의 $a\in A$에 대하여 $\tau_a^\ast D+\tau_{-a}^\ast D\sim2D$이다. 주어진 $x\in A$에 대하여 $x+a$와 $x-a$가 모두 $D$에 속하지 않는 $a$를 택하면, $x$는 $\tau_a^\ast D+\tau_{-a}^\ast D$에 속하지 않는다. 
:::

## Polarization의 type

$D$가 $A$ 위의 ample divisor이고 $\mathcal{O}_A(D)\cong\mathcal{L}(H,\beta)$라 하자. $E\wedge E$는 $D^2>0$을 나타내므로 $H$는 definite이다. $H$가 negative definite이면 $-D$의 $c_1$이 positive $(1,1)$-form으로 표현되어 $-D$가 ample이 되므로, $H$는 positive definite이다. Ample divisor의 numerical class를 $A$의 *polarization*이라 부른다. 정수값을 갖는 nondegenerate alternating form의 표준형에 의하여 $\Lambda$의 basis $\lambda_1,\lambda_2,\mu_1,\mu_2$와 양의 정수 $d_1\mid d_2$가 존재하여

$$E(\lambda_i,\mu_j)=d_i\delta_{ij},\qquad E(\lambda_1,\lambda_2)=E(\mu_1,\mu_2)=0$$

이다. $d_1,d_2$는 $E$에 의하여 결정되고, $(d_1,d_2)$를 polarization의 *type*이라 부른다. Type이 $(1,1)$인 것이 principal polarization이다. 

::: 명제 4
$D$를 type이 $(d_1,d_2)$인 $A$ 위의 ample divisor라 하자. 그럼 다음이 성립한다. 

1. $D^2=2d_1d_2$, $h^0(D)=d_1d_2$이고 $\ker\phi_D\cong(\mathbb{Z}/d_1\times\mathbb{Z}/d_2)^2$이다. 
2. $d_1=1$, $d_2=d$이면, principal polarization $\Theta$를 갖는 abelian surface $J$와 kernel이 $\mathbb{Z}/d$와 isomorphic한 전사 homomorphism $p:A\rightarrow J$가 존재하여 $D\sim p^\ast\Theta$이다. 
:::
::: 증명
1. $\Lambda$의 basis의 dual basis를 $\lambda_i^\ast,\mu_i^\ast$라 하면 $E=\sum_id_i\lambda_i^\ast\wedge\mu_i^\ast$이고 $E\wedge E=2d_1d_2\lambda_1^\ast\wedge\mu_1^\ast\wedge\lambda_2^\ast\wedge\mu_2^\ast$이다. 따라서 $D^2=\pm2d_1d_2$이고, $D^2>0$이므로 부호는 $+$이다. $h^0(D)$의 값은 [명제 1](#prop1){: data-lid="csr25" }에서 나온다. 식 (3)의 $\{w\mid E(w,\Lambda)\subseteq\mathbb{Z}\}$는 $\lambda_i/d_i$와 $\mu_i/d_i$들로 생성되므로 마지막 주장이 성립한다. 
2. $\Lambda'=\Lambda+\mathbb{Z}\frac{\mu_2}{d}$라 하자. $\lambda_1,\mu_1,\lambda_2,\frac{\mu_2}{d}$는 $\Lambda'$의 basis이고 $E$는 $\Lambda'$ 위에서 정수값을 가지며 unimodular이다. $J=U/\Lambda'$이라 하고 $p:A\rightarrow J$를 quotient map이라 하면 $\ker p=\Lambda'/\Lambda\cong\mathbb{Z}/d$이다. $\mathcal{O}_A(D)\cong\mathcal{L}(H,\beta)$라 하자. $\beta'(\mu_2/d)$를 $\beta(\mu_2)$의 $d$제곱근으로 택하고 $\lambda_1,\mu_1,\lambda_2$에서는 $\beta'=\beta$로 두면, $E(\mu_2/d,\mu_2/d)=0$이므로 $\beta'\vert_\Lambda=\beta$이다. 식 (2)에 의하여 $\mathcal{L}(H,\beta)$는 $J$ 위의 $\mathcal{L}(H,\beta')$의 pullback이다. $J$는 positive definite인 $H$를 가지므로 projective이고, $E$가 unimodular이므로 $\mathcal{L}(H,\beta')$은 $J$의 principal polarization을 정의한다. 
:::

가령 $D$가 type이 $(1,1)$인 ample divisor이면 $h^0(D)=1$이고 $\phi_D$는 단사이다. 따라서 $\lvert D\rvert$은 하나의 effective divisor만을 갖고, 이를 $\Theta$로 적는다. [명제 2](#prop2){: data-lid="wapi4" }에서 $\beta$는 $E$가 unimodular이므로 translation에 의하여 임의의 것으로 옮겨지고, 같은 principal polarization을 나타내는 effective divisor들은 모두 $\Theta$의 translate이다. 

다음으로 타원곡선을 포함하는 abelian surface를 구별하자. 

::: 명제 5
Abelian surface $A=U/\Lambda$에 대하여 다음은 모두 동치이다. 

1. $A$는 $1$차원 abelian subvariety를 포함한다. 
2. 두 타원곡선 $B_1,B_2$와 kernel이 유한한 전사 homomorphism $B_1\times B_2\rightarrow A$가 존재한다. 
3. $x^2=0$인 $0\neq x\in\operatorname{NS}(A)$가 존재한다. 
:::
::: 증명
1을 가정하고 $B_1=U_1/\Lambda_1\subseteq A$를 $1$차원 abelian subvariety라 하자. $A$ 위의 ample divisor에 해당하는 positive definite Hermitian form을 $H$라 하고, $U_2$를 $H$에 대한 $U_1$의 orthogonal complement라 하자. $U_1$은 $i$에 의하여 보존되므로 $U_2=\{y\mid E(U_1,y)=0\}$이고, $E$는 $\Lambda$ 위에서 정수값을 갖고 $U_1$은 $\Lambda_1$로 생성되므로 $\Lambda\cap U_2$의 rank는 $2$이다. 따라서 $B_2=U_2/(\Lambda\cap U_2)$는 $A$의 $1$차원 abelian subvariety이고, $U=U_1\oplus U_2$이므로 덧셈 $B_1\times B_2\rightarrow A$는 전사이고 그 kernel은 유한하다. 

2를 가정하면 $B_1\times\{0\}$의 image $C$는 $1$차원 abelian subvariety이므로 [명제 1](#prop1){: data-lid="5xaoi" }에 의하여 $C^2=0$이고, ample divisor와의 intersection number가 양수이므로 그 class는 $0$이 아니다. 이것이 3이다. 

3을 가정하고 $x$에 해당하는 alternating form을 $E$, Hermitian form을 $H$라 하자. $E\wedge E=0$이고 $E\neq0$이므로 $E$의 rank는 $2$이고, 그 radical $U_1=\{y\mid E(y,-)=0\}$은 $2$차원 실부분공간이다. $E(ix,iy)=E(x,y)$이므로 $U_1$은 $i$에 의하여 보존된다. $E$는 $\Lambda$ 위에서 정수값을 가지므로 $\Lambda\cap U_1$의 rank는 $2$이고, $U_1/(\Lambda\cap U_1)$은 $A$의 $1$차원 abelian subvariety이다. 
:::

따라서 $\rho(A)=1$인 abelian surface는 타원곡선을 포함하지 않는다. 이러한 $A$에서 type이 $(1,d)$인 linear system은 다음과 같다. 

::: 명제 6
$\rho(A)=1$이고 $D$가 type이 $(1,d)$인 $A$ 위의 ample divisor라 하고, $d\geq2$라 하자. 그럼 $\lvert D\rvert$은 fixed component를 갖지 않고, 그 일반적인 원소는 genus $d+1$인 smooth curve이다. $d=2$이면 $\lvert D\rvert$은 정확히 네 개의 base point를 갖고, $d\geq3$이면 base point를 갖지 않는다. 
:::
::: 증명
$E$가 $\Lambda$ 위의 정수값 alternating form으로서 primitive이고 $\rho(A)=1$이므로 $\operatorname{NS}(A)$는 $D$의 class로 생성된다. $\lvert D\rvert$의 fixed part를 $Z$, $D\sim M+Z$라 하자. $h^0(M)=h^0(D)=d\geq2$이므로 $M\neq0$이다. $Z\neq0$이면 $M\equiv aD$, $Z\equiv bD$이고, ample divisor와의 intersection number로부터 $a,b\geq1$이 되어 $a+b=1$에 모순이다. 따라서 $Z=0$이다. 

따라서 $\lvert D\rvert$의 두 일반적인 원소는 공통 component를 갖지 않고, base point는 많아야 $D^2=2d$개이다. $a\in\ker\phi_D$이면 $\tau_a^\ast D\sim D$이므로 $\lvert D\rvert$의 base point들의 집합은 $\ker\phi_D$의 translation에 의하여 보존된다. [명제 4](#prop4){: data-lid="1o5g1" }에 의하여 $\lvert\ker\phi_D\rvert=d^2$이고 translation은 fixed point를 갖지 않으므로, base point의 개수는 $d^2$의 배수이다. $d\geq3$이면 $2d<d^2$이므로 base point는 없다. $d=2$이면 $\lvert D\rvert$은 pencil이고 $D^2=4>0$이므로 base point가 존재하며, 따라서 그 개수는 정확히 $4$이다. 이 때 두 일반적인 원소는 네 점에서 각각 intersection multiplicity $1$로 만나므로 이 점들에서 smooth이다. 

Bertini 정리에 의하여 일반적인 원소 $C$는 base point 밖에서 smooth이고, 따라서 smooth이다. $C$는 ample이므로 connected이고, 식 (1)에 의하여 그 genus는 $d+1$이다. 
:::

## Principal polarization

Genus $2$인 smooth curve $C$의 Jacobian $\Jac(C)$는 principal polarization을 갖는 abelian surface이다. [\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋정리 8](/ko/math/moduli_of_curves/torelli_theorem#thm8){: data-lid="54z66" }에 의하면 그 theta divisor는 Abel–Jacobi map에 의한 $C$의 image의 translate이다. 두 타원곡선의 곱 $B_1\times B_2$도 $B_1\times\{0\}+\{0\}\times B_2$에 의하여 principal polarization을 갖는다. $2$차원에서는 이 둘이 전부이다. 

::: 정리 7
$A$를 abelian surface, $\Theta$를 $\Theta^2=2$인 $A$ 위의 effective divisor라 하자. 그럼 다음 중 정확히 하나가 성립한다. 

1. $\Theta$는 genus $2$인 smooth curve이고, inclusion $\Theta\rightarrow A$는 isomorphism $\Jac(\Theta)\cong A$를 유도한다. 이 isomorphism은 $\Jac(\Theta)$의 theta divisor를 $\Theta$의 translate로 보낸다. 
2. $B_1\cdot B_2=1$인 두 타원곡선 $B_1,B_2\subseteq A$가 존재하여, 덧셈은 isomorphism $B_1\times B_2\cong A$이고 $\Theta$는 $B_1\times\{0\}+\{0\}\times B_2$의 translate이다. 
:::
::: 증명
[명제 1](#prop1){: data-lid="xfuho" }에 의하여 $\Theta$는 ample이다. $\Theta=\sum_im_iC_i$를 irreducible component로의 분해라 하자. $\Theta\cdot C_i\geq1$이고 $\sum_im_i(\Theta\cdot C_i)=2$이므로, $\Theta$는 $C_1$이거나 $2C_1$이거나 서로 다른 두 curve의 합 $C_1+C_2$이다. $\Theta=2C_1$이면 $\Theta^2=4C_1^2$이 되어 모순이다. 

**$\Theta$가 irreducible인 경우.** $C=\Theta$라 하면 식 (1)에 의하여 $p_a(C)=2$이다. $C$의 normalization을 $C^\nu$라 하자. [명제 1](#prop1){: data-lid="dojmb" }의 증명에서와 같이 $g(C^\nu)\neq0$이다. $g(C^\nu)=1$이면 $C^\nu\rightarrow A$는 homomorphism과 translation의 합성이므로 $C$는 $1$차원 abelian subvariety의 translate이고, $C^2=0$이 되어 모순이다. 따라서 $g(C^\nu)=2=p_a(C)$이고, $C$는 smooth이다. 

$\alpha:C\rightarrow\Jac(C)$를 Abel–Jacobi map이라 하면, Albanese map의 universal property에 의하여 homomorphism $p:\Jac(C)\rightarrow A$가 존재하여 inclusion $C\rightarrow A$는 $p\circ\alpha$와 translation의 합성이다. ([§Albanese variety와 irregular surface, ⁋정리 2](/ko/math/algebraic_surfaces/albanese_varieties#thm2){: data-lid="kx8be" }) $C$를 translate하여 inclusion이 $p\circ\alpha$라 하자. $p$의 image는 $C$를 포함하는 abelian subvariety이고 $C$의 genus는 $2$이므로 이는 $A$이다. 따라서 $p$는 étale이고 그 kernel $N$은 유한하다. $n=\lvert N\rvert$이라 하자. 

$C'=\alpha(C)$라 하면 $p$는 $C'$에서 $C$로의 isomorphism이다. $p(y)\in C$이면 $p(y)=p(c)$인 $c\in C'$이 존재하므로 $y\in C'+k$, $k=y-c\in N$이다. 또 $C'+k=C'$이면 임의의 $c\in C'$에 대하여 $c$와 $c+k$의 image가 같으므로 $k=0$이다. 그러므로

$$p^\ast C=\sum_{k\in N}(C'+k)$$

이고, 우변의 $n$개의 curve는 서로 다르며 모두 $C'$과 numerically equivalent하다. 식 (1)에 의하여 $C'^2=2$이므로 양변의 self-intersection을 계산하면 $2n=2n^2$이고, $n=1$이다. 즉 $p$는 isomorphism이고, theta divisor에 대한 주장은 위에서 인용한 정리이다. 

**$\Theta=C_1+C_2$인 경우.** $\Theta\cdot C_1=\Theta\cdot C_2=1$이므로 $C_i^2+C_1\cdot C_2=1$이다. $C_i^2$은 음이 아닌 짝수이고 $C_1\cdot C_2\geq0$이므로 $C_i^2=0$, $C_1\cdot C_2=1$이다. [명제 1](#prop1){: data-lid="ciu21" }에 의하여 $C_i$는 $1$차원 abelian subvariety $B_i$의 translate이다. $B_1\neq B_2$이므로 $B_1\cap B_2$는 finite group이고, translation에 의하여 각 점에서의 intersection multiplicity는 같다. $B_1\cdot B_2=1$이므로 $B_1\cap B_2=\{0\}$이고 덧셈 $B_1\times B_2\rightarrow A$는 단사이다. 양변은 모두 $2$차원 복소토러스이므로 이는 isomorphism이다. $C_1=B_1+c_1$, $C_2=B_2+c_2$라 하고 $c_1$의 $B_2$ 성분과 $c_2$의 $B_1$ 성분만큼 translate하면 원하는 꼴을 얻는다. 

두 경우는 $\Theta$가 irreducible인지에 의하여 구별된다. 
:::

그러므로 모든 $2$차원 principally polarized abelian variety는 genus $2$인 curve의 Jacobian이거나 두 타원곡선의 곱이다. $\Jac(C)$에서 $C$는 theta divisor로서 복원되므로 첫째 경우의 $C$는 $(A,\Theta)$에 의하여 결정된다. Genus $2$인 curve의 moduli space와 $2$차원 principally polarized abelian variety의 moduli space는 모두 $3$차원이고, 곱에 해당하는 locus는 $2$차원이다. 다만 두 경우를 구별하는 것은 $A$가 아니라 $(A,\Theta)$이다. 이는 뒤의 [예시 11](#ex11){: data-lid="x3bfl" }에서 볼 것이다. 

$A$의 principal polarization $\Theta$를 translate하여 $(-1)^\ast\Theta=\Theta$라 할 수 있다. $-1$은 $H^2(A,\mathbb{Z})$에 자명하게 작용하므로 $(-1)^\ast\Theta\equiv\Theta$이고, 따라서 $(-1)^\ast\Theta=\tau_a^\ast\Theta$인 $a\in A$가 존재한다. $2b=a$인 $b\in A$를 택하면

$$(-1)^\ast\tau_b^\ast\Theta=\tau_{-b}^\ast(-1)^\ast\Theta=\tau_{a-b}^\ast\Theta=\tau_b^\ast\Theta$$

이므로 $\Theta$를 $\tau_b^\ast\Theta$로 바꾸면 된다. 이러한 $\Theta$에 대하여 $\lvert2\Theta\rvert$은 $A/\{\pm1\}$을 projective space로 보낸다. $A$의 $16$개의 $2$-torsion point의 blowup을 $\pi:\widetilde{A}\rightarrow A$라 하면, $\widetilde{A}/\{\pm1\}$은 Kummer surface $\operatorname{Kum}(A)$이다.

::: 명제 8
$(A,\Theta)$가 [정리 7](#thm7){: data-lid="zyj7o" }의 첫째 경우에 해당하고 $(-1)^\ast\Theta=\Theta$라 하자. 그럼 $\lvert2\Theta\rvert$은 morphism $A\rightarrow\mathbb{P}^3$을 정의하고, 이는 $A/\{\pm1\}$에서 $\mathbb{P}^3$의 quartic surface로의 isomorphism을 유도한다. 이 quartic surface의 singular point는 $16$개의 node이다.
:::
::: 증명
$Y=A/\{\pm1\}$, $q:A\rightarrow Y$를 quotient map이라 하자. $(-1)^\ast\Theta=\Theta$이므로 $-1$의 작용은 $\mathcal{O}_A(\Theta)$로 lift되고, $2$-torsion point에서의 fiber에 $\pm1$로 작용한다. $\mathcal{O}_A(2\Theta)$에서는 이 작용이 자명하므로 $q^\ast\mathcal{M}\cong\mathcal{O}_A(2\Theta)$인 $Y$ 위의 line bundle $\mathcal{M}$이 존재한다. $q$는 finite이므로 $\mathcal{M}$은 ample이다. 

**Section의 개수.** $f:\widetilde{Y}=\operatorname{Kum}(A)\rightarrow Y$를 minimal resolution, $\widetilde{q}:\widetilde{A}\rightarrow\widetilde{Y}$를 quotient map이라 하자. $n\geq1$이라 하자. $\widetilde{q}^\ast f^\ast\mathcal{M}^{\otimes n}\cong\pi^\ast\mathcal{O}_A(2n\Theta)$이고 $\mathcal{O}_{\widetilde{Y}}$는 $\widetilde{q}_\ast\mathcal{O}_{\widetilde{A}}$의 direct summand이므로, $H^i(\widetilde{Y},f^\ast\mathcal{M}^{\otimes n})$은

$$H^i(\widetilde{A},\pi^\ast\mathcal{O}_A(2n\Theta))\cong H^i(A,2n\Theta)$$

의 direct summand이다. ([§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="punv7" }) $i>0$이면 이는 [명제 1](#prop1){: data-lid="im4h3" }에 의하여 $0$이다. $f^\ast\mathcal{M}$의 self-intersection은 $\frac{1}{2}(2\Theta)^2=4$이고 $\widetilde{Y}$는 K3 surface이므로 Riemann–Roch 정리에 의하여

$$h^0(Y,\mathcal{M}^{\otimes n})=h^0(\widetilde{Y},f^\ast\mathcal{M}^{\otimes n})=2+2n^2\tag{4}$$

이다. 첫 등식은 $Y$가 normal이므로 성립한다. $n=1$이면 이 값은 $4=h^0(A,2\Theta)$이므로 $H^0(A,2\Theta)=q^\ast H^0(Y,\mathcal{M})$이다. [따름정리 3](#cor3){: data-lid="ibe3o" }에 의하여 $\lvert2\Theta\rvert$은 base point를 갖지 않으므로 morphism $\Psi:Y\rightarrow\mathbb{P}^3$이 정의되고, $\Psi^\ast\mathcal{O}(1)\cong\mathcal{M}$이 ample이므로 $\Psi$는 finite이다. 

**$\Psi$는 단사이다.** $x,y\in A$의 image가 같다고 하자. 임의의 $w\in A$에 대하여 $\tau_w^\ast\Theta+\tau_{-w}^\ast\Theta\in\lvert2\Theta\rvert$이 $x$를 포함하는 것과 $y$를 포함하는 것은 동치이다. $\Theta=-\Theta$이므로 $x$를 포함한다는 것은 $w\in(\Theta-x)\cup(\Theta+x)$라는 것이고, 따라서

$$(\Theta-x)\cup(\Theta+x)=(\Theta-y)\cup(\Theta+y)$$

이다. $\Theta$는 irreducible이므로 $\Theta-x$는 $\Theta-y$이거나 $\Theta+y$이다. $\phi_\Theta$가 단사이므로 $\Theta$를 보존하는 translation은 identity뿐이고, $x=\pm y$이다. 

**$\Psi$는 image로의 isomorphism이다.** $\Psi$는 단사이므로 image $S=\Psi(Y)$로의 birational morphism이고, $\mathcal{M}$의 self-intersection이 $4$이므로 $S$는 quartic surface이다. $\mathcal{Q}$를 $\mathcal{O}_S\rightarrow\Psi_\ast\mathcal{O}_Y$의 cokernel이라 하자. 충분히 큰 $n$에 대하여

$$h^0(S,\mathcal{O}_S(n))=\binom{n+3}{3}-\binom{n-1}{3}=2n^2+2$$

이고 $H^1(S,\mathcal{O}_S(n))=0$이므로, 식 (4)에 의하여 $h^0(\mathcal{Q}(n))=0$이다. $\mathcal{Q}(n)$은 global section들로 생성되므로 $\mathcal{Q}=0$이다. 따라서 $Y\cong S$이다. $Y$의 singular point는 $A$의 $16$개의 $2$-torsion point의 image이고, 그 점에서 $Y$는 국소적으로 $\mathbb{C}^2/\{\pm1\}$이므로 node이다. 
:::

[정리 7](#thm7){: data-lid="p0lk0" }의 둘째 경우에는 $2\Theta=2(B_1\times\{0\})+2(\{0\}\times B_2)$이므로 $\lvert2\Theta\rvert$이 정의하는 morphism은 $B_1\times B_2\rightarrow\mathbb{P}^1\times\mathbb{P}^1\subseteq\mathbb{P}^3$이고, $A/\{\pm1\}$에서 단사가 아니다. $\operatorname{Kum}(A)$의 lattice는 [§K3 surface의 lattice와 period, ⁋정리 19](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm19){: data-lid="vdfaf" }에서 계산하였다. 

## Picard number

$A$를 abelian surface라 하면 $h^{1,1}(A)=4$이므로 $1\leq\rho(A)\leq4$이다. 우선 곱의 경우를 계산하자. $B_1=\mathbb{C}/\Lambda_1$, $B_2=\mathbb{C}/\Lambda_2$를 타원곡선이라 하면 homomorphism $B_1\rightarrow B_2$는 $h\Lambda_1\subseteq\Lambda_2$인 복소수 $h$에 의한 곱셈이고, 이들은 $\mathbb{C}$의 discrete subgroup $\operatorname{Hom}(B_1,B_2)$를 이루므로 그 rank는 $2$ 이하이다. $h\neq0$이면 $\deg h$를 그 degree라 하고, $\deg0=0$이라 하자. 

::: 명제 9
$B_1,B_2$를 타원곡선이라 하고 $A=B_1\times B_2$라 하자. $f_1$과 $f_2$를 각각 $\{0\}\times B_2$와 $B_1\times\{0\}$의 class라 하고, $h\in\operatorname{Hom}(B_1,B_2)$의 graph $\Gamma_h\subseteq A$에 대하여

$$\varepsilon_h=[\Gamma_h]-(\deg h)f_1-f_2$$

라 하자. 그럼 $h\mapsto\varepsilon_h$는 $\operatorname{Hom}(B_1,B_2)$에서 $\{f_1,f_2\}^\perp\subseteq\operatorname{NS}(A)$로의 group isomorphism이고

$$\operatorname{NS}(A)=\mathbb{Z}f_1\oplus\mathbb{Z}f_2\oplus\operatorname{Hom}(B_1,B_2),\qquad(af_1+bf_2+\varepsilon_h)^2=2(ab-\deg h)$$

이다. 특히 $\rho(A)=2+\operatorname{rank}\operatorname{Hom}(B_1,B_2)$이다. 
:::
::: 증명
$f_1^2=f_2^2=0$이고 $f_1\cdot f_2=1$이므로 $\operatorname{NS}(A)=\mathbb{Z}f_1\oplus\mathbb{Z}f_2\oplus\{f_1,f_2\}^\perp$이다. $B_2$의 점의 class에 해당하는 $\Lambda_2$ 위의 unimodular alternating form을 $E_2$라 하자. $\psi_h:A\rightarrow B_2$를 $\psi_h(x,y)=y-h(x)$로 정의하면 $\Gamma_h=\psi_h^{-1}(0)$이고, $\psi_h$는 $0$ 위에서 submersion이므로 $[\Gamma_h]$는 $E_2$의 $\psi_h$에 의한 pullback이다. 이를 $\Lambda_1\oplus\Lambda_2$에서 전개하면

$$E_2(y-hx,y'-hx')=E_2(y,y')+E_2(hx,hx')-\bigl(E_2(hx,y')+E_2(y,hx')\bigr)$$

이다. 첫 항은 $f_2$, 둘째 항은 $(\deg h)f_1$에 해당하므로 $\varepsilon_h$는 마지막 항에 해당하고, 이는 $h$에 대하여 additive이다. 

$\{f_1,f_2\}^\perp$의 원소에 해당하는 alternating form $E$는 $\Lambda_1\times\Lambda_1$과 $\Lambda_2\times\Lambda_2$에서 $0$이다. 이는 $E$를 $\{0\}\times B_2$와 $B_1\times\{0\}$으로 제한한 것의 degree가 $0$이라는 뜻이기 때문이다. 따라서 $E$는 $\Lambda_1\times\Lambda_2$에서의 값으로 결정되고, $E_2$가 unimodular이므로 $E(x,y')=-E_2(hx,y')$인 homomorphism $h:\Lambda_1\rightarrow\Lambda_2$가 유일하게 존재한다. $E$가 $E(ix,iy')=E(x,y')$을 만족하는 것은 $h$의 실선형 확장이 $i$와 commute하는 것, 곧 $h\in\operatorname{Hom}(B_1,B_2)$인 것과 동치이다. 이로부터 $h\mapsto\varepsilon_h$는 isomorphism이다. 

마지막으로 $\Gamma_h\cong B_1$이므로 $0=\Gamma_h^2=2\deg h+\varepsilon_h^2$이고, 원하는 식을 얻는다. 
:::

$B_1$과 $B_2$ 사이에 $0$이 아닌 homomorphism이 없으면 $\rho(A)=2$이다. $\operatorname{Hom}(B_1,B_2)\neq0$이면 그 rank는 $\operatorname{End}(B_1)$의 rank와 같으므로, $\operatorname{End}(B_1)=\mathbb{Z}$이면 $\rho(A)=3$이고 $B_1$이 complex multiplication을 가지면 $\rho(A)=4$이다. $\mathbb{C}/(\mathbb{Z}+\mathbb{Z}\tau)$가 complex multiplication을 갖는 것은 $\tau$가 $\mathbb{Q}$ 위에서 degree $2$인 것과 동치이고, 이러한 $\tau$는 countable개이므로 두 경우가 모두 나타난다. $B_1$만이 complex multiplication을 가지면 $B_1$과 $B_2$ 사이의 homomorphism은 $0$뿐이므로 $\rho(A)=2$인 경우도 나타난다. $\rho=1$인 예는 period로부터 얻는다. 

::: 명제 10
$1\leq\rho\leq4$인 모든 정수 $\rho$에 대하여 $\rho(A)=\rho$인 abelian surface $A$가 존재한다. 더 구체적으로, 허수부가 positive definite인 symmetric $2\times2$ 복소행렬들의 공간을 $\mathbb{H}_2$라 하고 $\tau\in\mathbb{H}_2$에 대하여 $A_\tau=\mathbb{C}^2/(\mathbb{Z}^2+\tau\mathbb{Z}^2)$이라 하면, $\mathbb{H}_2$의 countable개의 proper analytic subset의 합집합에 속하지 않는 모든 $\tau$에 대하여 $\rho(A_\tau)=1$이다. 
:::
::: 증명
$\rho\geq2$인 경우는 위에서 보았으므로 둘째 주장을 증명한다. $\mathbb{C}^2$의 표준적인 basis를 $e_1,e_2$, $\tau$의 두 열을 $\tau_1,\tau_2$라 하자. $H^2(A_\tau,\mathbb{Z})$를 $\mathbb{Z}^4$ 위의 alternating form들의 group으로 보면 이는 $\tau$에 의존하지 않는다. Integral class $x$가 $\operatorname{NS}(A_\tau)$에 속하는 것은 그 $(0,2)$-part가 $0$인 것, 곧 $x\cdot[\dd{z_1}\wedge\dd{z_2}]=0$인 것과 동치이다. $e_1,e_2,\tau_1,\tau_2$의 두 원소에서의 $\dd{z_1}\wedge\dd{z_2}$의 값은

$$1,\qquad\tau_{12},\qquad\tau_{22},\qquad-\tau_{11},\qquad-\tau_{12},\qquad\det\tau$$

이므로, $x\cdot[\dd{z_1}\wedge\dd{z_2}]$는 $m_i\in\mathbb{Z}$에 대하여 $m_1+m_2\tau_{12}+m_3\tau_{22}+m_4\tau_{11}+m_5\tau_{12}+m_6\det\tau$의 꼴이고, $x\mapsto(m_i)$는 단사이다. 다섯 함수 $1,\tau_{11},\tau_{12},\tau_{22},\det\tau$는 linearly independent하므로 이것이 $\mathbb{H}_2$에서 항등적으로 $0$인 것은 $m_1=m_3=m_4=m_6=0$이고 $m_2=-m_5$인 경우뿐이다. 이러한 $x$들은 rank $1$인 subgroup을 이룬다. 나머지 countable개의 $x$에 대하여 $x\in\operatorname{NS}(A_\tau)$인 $\tau$들은 $\mathbb{H}_2$의 proper analytic subset을 이룬다. 따라서 이들을 제외한 $\tau$에 대하여 $\rho(A_\tau)\leq1$이다. 한편 [\[곡선의 모듈라이\] §Period map과 Torelli 정리, ⁋명제 4](/ko/math/moduli_of_curves/torelli_theorem#prop4){: data-lid="loh7q" }에 의하여 모든 $A_\tau$는 principal polarization을 가지므로 $\rho(A_\tau)=1$이다. Baire category 정리에 의하여 이러한 $\tau$는 존재한다. 
:::

$\rho(A_\tau)=1$이면 [명제 5](#prop5){: data-lid="r2rgd" }와 [정리 7](#thm7){: data-lid="z5s9p" }에 의하여 $A_\tau$는 genus $2$인 curve의 Jacobian이다. [명제 4](#prop4){: data-lid="zxjv3" }와 같이 이러한 $A_\tau$를 cyclic subgroup과 관련지으면 $\rho=1$이고 type이 $(1,d)$인 예도 얻는다. $p:A\rightarrow A_\tau$가 kernel이 $\mathbb{Z}/d$인 전사 homomorphism이면 $p^\ast$는 $\operatorname{NS}\otimes\mathbb{Q}$의 isomorphism이고, $\Lambda$를 $\mathbb{Z}^2+\tau\mathbb{Z}^2$에서 $\tau_2$를 $d\tau_2$로 바꾸어 얻은 sublattice로 택하면 $p^\ast\Theta$의 type은 $(1,d)$이기 때문이다. 

::: 예시 11
$B=\mathbb{C}/\mathbb{Z}[\sqrt{-2}]$라 하고 $A=B\times B$라 하자. $\operatorname{End}(B)=\mathbb{Z}[\sqrt{-2}]$이고 $h=p+q\sqrt{-2}$의 degree는 $\lvert h\rvert^2=p^2+2q^2$이다. $\rho(A)=4$이고, $h=1+\sqrt{-2}$에 대하여

$$\Theta=2f_1+2f_2+\varepsilon_h$$

라 하면 [명제 9](#prop9){: data-lid="xx9q7" }에 의하여 $\Theta^2=2(4-3)=2$이고 $\Theta\cdot(f_1+f_2)=4>0$이다. $f_1+f_2$는 ample이므로 [명제 1](#prop1){: data-lid="h9ip9" }에 의하여 $\Theta$는 ample이고 $h^0(\Theta)=1$이다. 이에 해당하는 effective divisor도 $\Theta$로 적자. 

$k=p+q\sqrt{-2}$에 대하여 $\varepsilon_h\cdot\varepsilon_k=-(\lvert h+k\rvert^2-\lvert h\rvert^2-\lvert k\rvert^2)=-2(p+2q)$이다. 따라서 임의의 $x=af_1+bf_2+\varepsilon_k\in\operatorname{NS}(A)$에 대하여

$$\Theta\cdot x=2a+2b-2(p+2q)$$

는 짝수이다. $\Theta$가 [정리 7](#thm7){: data-lid="zq2i3" }의 둘째 경우에 해당하면 $\Theta\cdot B_1=1$이므로 모순이다. 그러므로 $\Theta$는 genus $2$인 smooth curve이고 $B\times B\cong\Jac(\Theta)$이다. 한편 $f_1+f_2$는 같은 $A$에 곱의 principal polarization을 정의한다. 즉 하나의 복소토러스가 genus $2$인 curve의 Jacobian이면서 두 타원곡선의 곱일 수 있다. 
:::

## Bielliptic surface의 분류

$X=(A_1\times A_2)/G$를 bielliptic surface라 하자. [§Kodaira dimension 0인 곡면, ⁋정의 9](/ko/math/algebraic_surfaces/kodaira_dimension_zero#def9){: data-lid="923m0" }에서와 같이 $A_1$과 $A_2$는 타원곡선이고, finite group $G$는 두 곡선에 faithful하게 작용하며, $A_1$에는 translation으로 작용하고 $A_2/G\cong\mathbb{P}^1$이다. $G$가 $A_2$ 위의 holomorphic 1-form에 작용하는 character를 $\chi:G\rightarrow\mathbb{C}^\times$라 하면, [§Kodaira dimension 0인 곡면, ⁋명제 10](/ko/math/algebraic_surfaces/kodaira_dimension_zero#prop10){: data-lid="y59zt" }의 증명에 의하여 $K_X$의 order $d$는 $\chi$의 order와 같고 $d\in\{2,3,4,6\}$이다. $\omega=e^{2\pi i/3}$이라 하자. 

::: 정리 12 (Bagnera–de Franchis)
$X=(A_1\times A_2)/G$를 bielliptic surface라 하고 $T=\ker\chi$라 하자. $A_2$의 원점을 적당히 택하면, primitive $d$th root of unity $\zeta$와 $\gamma\in G$가 존재하여 $\gamma$는 $A_2$에 $x\mapsto\zeta x$로 작용하고, $T$는 $\{x\in A_2\mid\zeta x=x\}$의 subgroup에 의한 translation으로 작용하며

$$G=T\times\langle\gamma\rangle,\qquad\langle\gamma\rangle\cong\mathbb{Z}/d$$

이다. $G$와 $A_2$, 그리고 $A_2$ 위의 작용은 다음 일곱 경우 중 하나이고, 이들은 임의의 $A_1$에 대하여 모두 나타난다. 

| 유형 | $G$ | $A_2$ | $\gamma$의 작용 | $T$의 generator의 작용 | $K_X$의 order |
|---|---|---|---|---|---|
| 1 | $\mathbb{Z}/2$ | 임의 | $x\mapsto-x$ | | $2$ |
| 2 | $\mathbb{Z}/2\times\mathbb{Z}/2$ | 임의 | $x\mapsto-x$ | $x\mapsto x+c$, $c$의 order는 $2$ | $2$ |
| 3 | $\mathbb{Z}/3$ | $\mathbb{C}/\mathbb{Z}[\omega]$ | $x\mapsto\omega x$ | | $3$ |
| 4 | $\mathbb{Z}/3\times\mathbb{Z}/3$ | $\mathbb{C}/\mathbb{Z}[\omega]$ | $x\mapsto\omega x$ | $x\mapsto x+\frac{1-\omega}{3}$ | $3$ |
| 5 | $\mathbb{Z}/4$ | $\mathbb{C}/\mathbb{Z}[i]$ | $x\mapsto ix$ | | $4$ |
| 6 | $\mathbb{Z}/4\times\mathbb{Z}/2$ | $\mathbb{C}/\mathbb{Z}[i]$ | $x\mapsto ix$ | $x\mapsto x+\frac{1+i}{2}$ | $4$ |
| 7 | $\mathbb{Z}/6$ | $\mathbb{C}/\mathbb{Z}[\omega]$ | $x\mapsto-\omega x$ | | $6$ |

:::
::: 증명
$\chi(G)$는 order가 $d$인 cyclic group이므로 임의의 primitive $d$th root of unity $\zeta$에 대하여 $\chi(\gamma)=\zeta$인 $\gamma\in G$가 존재한다. $\gamma$는 $A_2$에 $x\mapsto\zeta x+c$로 작용하고, $\zeta\neq1$이므로 $x\mapsto(1-\zeta)x$는 전사이다. 따라서 $\gamma$는 fixed point를 갖고, 이를 $A_2$의 원점으로 택하면 $c=0$이다. $\gamma^d$은 $A_2$에 자명하게 작용하고 $G$의 작용은 faithful하므로 $\gamma^d=1$이다. $\chi$는 $\langle\gamma\rangle$에서 단사이므로 $T\cap\langle\gamma\rangle=1$이고, $G$는 abelian이므로 $G=T\times\langle\gamma\rangle$이다. 

$T$는 $A_2$에 translation으로 작용하고 이 작용은 faithful하므로, $T$를 $A_2$의 subgroup으로 볼 수 있다. $t\in T$에 의한 translation이 $\gamma$와 commute하므로 $\zeta t=t$이다. $A_2=\mathbb{C}/\Lambda_2$에서 $1-\zeta$를 곱하는 homomorphism의 degree는 $\lvert1-\zeta\rvert^2$이고, 이는 $d=2,3,4,6$일 때 각각 $4,3,2,1$이다. 따라서 $T$는 order가 $4,3,2,1$인 group $\{x\in A_2\mid\zeta x=x\}$의 subgroup이다. 

한편 $G$는 $A_1$에 translation으로 faithful하게 작용하므로 $A_1$의 finite subgroup과 isomorphic하고, 이러한 group은 두 원소로 생성된다. $d=2$이면 $\{x\mid-x=x\}\cong(\mathbb{Z}/2)^2$이지만, $T$가 이 전체이면 $G\cong(\mathbb{Z}/2)^3$은 두 원소로 생성되지 않으므로 $T$의 order는 $1$이나 $2$이다. $d=3$이면 $T$의 order는 $1$이나 $3$, $d=4$이면 $1$이나 $2$, $d=6$이면 $1$이다. 이것이 일곱 경우이다. 

$d=3,6$이면 $\zeta\Lambda_2=\Lambda_2$이므로 $\Lambda_2$는 $\mathbb{Z}[\omega]$-module이고, $\mathbb{Z}[\omega]$는 principal ideal domain이므로 $\Lambda_2$는 rank $1$인 free module이다. 따라서 좌표를 상수배로 바꾸어 $\Lambda_2=\mathbb{Z}[\omega]$라 할 수 있다. $d=4$일 때도 같은 방법으로 $\Lambda_2=\mathbb{Z}[i]$이다. $(1-\omega)\frac{1-\omega}{3}=-\omega$, $(1-i)\frac{1+i}{2}=1$이므로 $\frac{1-\omega}{3}$과 $\frac{1+i}{2}$은 각각 $\{x\mid\omega x=x\}$와 $\{x\mid ix=x\}$의 generator이다. $\zeta$는 임의의 primitive $d$th root of unity로 택할 수 있으므로 표의 것과 같이 택한다. 

거꾸로 표의 각 $G$는 두 원소로 생성되므로 임의의 $A_1$의 subgroup과 isomorphic하고, 이에 의하여 $G$를 $A_1$에 작용하게 한다. $A_2$ 위의 주어진 작용은 faithful하고 $\gamma$가 holomorphic 1-form을 보존하지 않으므로, $A_2/G$ 위의 holomorphic 1-form은 $0$뿐이고 $A_2/G\cong\mathbb{P}^1$이다. 따라서 $(A_1\times A_2)/G$는 bielliptic surface이다. 
:::

$X$는 두 fibration을 갖는다. $\alpha:X\rightarrow A_1/G$는 $A_1\times A_2\rightarrow A_1$이 유도하는 것이고, $G$가 $A_1$에 fixed point 없이 작용하므로 그 모든 fiber는 $A_2$와 isomorphic한 smooth curve이다. $\varphi:X\rightarrow A_2/G\cong\mathbb{P}^1$의 fiber는 multiple fiber일 수 있다. $x\in A_2$의 stabilizer를 $G_x$라 하면 $x$의 image 위의 fiber의 multiplicity는 $\lvert G_x\rvert$이고, 그 fiber는 $A_1/G_x$의 $\lvert G_x\rvert$배이다. 

::: 명제 13
$X=(A_1\times A_2)/G$를 bielliptic surface라 하고, $T$, $d$, $\zeta$를 [정리 12](#thm12){: data-lid="m3ve4" }에서와 같이 두자. 

1. $\varphi:X\rightarrow\mathbb{P}^1$의 multiple fiber들의 multiplicity는 $d=2,3,4,6$에 대하여 각각 $(2,2,2,2)$, $(3,3,3)$, $(2,4,4)$, $(2,3,6)$이다. 
2. $A_2=\mathbb{C}/\Lambda_2$라 하고 $A_2/T=\mathbb{C}/\Lambda_2'$이라 하면

    $$H_1(X,\mathbb{Z})\cong\mathbb{Z}^2\oplus\Lambda_2/(1-\zeta)\Lambda_2',\qquad H^2(X,\mathbb{Z})\cong\mathbb{Z}^2\oplus\Lambda_2/(1-\zeta)\Lambda_2'$$

    이다. 두 group의 torsion subgroup의 order는 $\lvert1-\zeta\rvert^2/\lvert T\rvert$이다. 

특히 $X$의 유형은 $K_X$의 order와 $H_1(X,\mathbb{Z})$에 의하여 결정된다. 각 유형의 값은 다음과 같다. 

| 유형 | $\lvert G\rvert$ | $\varphi$의 multiplicity | $H_1(X,\mathbb{Z})$의 torsion | $b_1$ | $b_2$ |
|---|---|---|---|---|---|
| 1 | $2$ | $(2,2,2,2)$ | $(\mathbb{Z}/2)^2$ | $2$ | $2$ |
| 2 | $4$ | $(2,2,2,2)$ | $\mathbb{Z}/2$ | $2$ | $2$ |
| 3 | $3$ | $(3,3,3)$ | $\mathbb{Z}/3$ | $2$ | $2$ |
| 4 | $9$ | $(3,3,3)$ | $0$ | $2$ | $2$ |
| 5 | $4$ | $(2,4,4)$ | $\mathbb{Z}/2$ | $2$ | $2$ |
| 6 | $8$ | $(2,4,4)$ | $0$ | $2$ | $2$ |
| 7 | $6$ | $(2,3,6)$ | $0$ | $2$ | $2$ |

:::
::: 증명
1. $T$는 $A_2$에 fixed point 없이 작용하므로, $x\in A_2$의 stabilizer $G_x$는 $\chi$에 의하여 $\langle\gamma\rangle$의 $A_2/T$ 위의 작용에서 $x$의 image의 stabilizer와 isomorphic하다. 따라서 $T=0$이라 가정하고 $\langle\gamma\rangle$의 orbit을 세면 된다. $\gamma^k$의 fixed point는 $\lvert1-\zeta^k\rvert^2$개이다. $d=2$이면 fixed point가 $4$개, $d=3$이면 $3$개이다. $d=4$이면 $\gamma$의 fixed point는 $2$개, $\gamma^2$의 fixed point는 $4$개이므로, stabilizer의 order가 $4$인 점 $2$개와 stabilizer의 order가 $2$인 $2$개의 점으로 이루어진 orbit 하나가 있다. $d=6$이면 $\gamma,\gamma^2,\gamma^3$의 fixed point가 각각 $1,3,4$개이므로, stabilizer의 order가 $6$, $3$, $2$인 orbit이 하나씩 있고 그 원소는 각각 $1$, $2$, $3$개이다. 
2. $\mathbb{C}^2\rightarrow A_1\times A_2\rightarrow X$는 universal cover이므로, $\pi_1(X)$는 $G$의 원소들의 lift

    $$(z_1,z_2)\mapsto(z_1+s,\chi(g)z_2+t)$$

    로 이루어진 group $\Pi$이다. $s=0$이면 $g$는 $A_1$에 자명하게 작용하므로 $g=1$이고 $t\in\Lambda_2$이다. 따라서 $A_1/G=\mathbb{C}/\Lambda_1'$에 대하여 exact sequence

    $$0\rightarrow\Lambda_2\rightarrow\Pi\rightarrow\Lambda_1'\rightarrow0$$

    을 얻는다. $\Pi$의 translation들로 이루어진 subgroup을 $N$이라 하면 $\Pi$는 $N$과 $\gamma$의 lift $\widetilde{\gamma}$로 생성되고, $N$은 abelian normal subgroup이다. $N$의 원소 $(z_1+s,z_2+t)$들의 $t$는 $T$의 원소의 lift와 $\Lambda_2$의 원소들, 곧 $\Lambda_2'$ 전체를 움직인다. $\widetilde{\gamma}$와 이 원소의 commutator는 $(0,(\zeta-1)t)$만큼의 translation이므로 $[\Pi,\Pi]=(1-\zeta)\Lambda_2'$이고, 이는 $\Lambda_2$에 포함된다. $\Lambda_1'\cong\mathbb{Z}^2$은 free이므로 $H_1(X,\mathbb{Z})=\Pi/[\Pi,\Pi]$에 대한 식을 얻는다. $[\Lambda_2':\Lambda_2]=\lvert T\rvert$이고 $[\Lambda_2':(1-\zeta)\Lambda_2']=\lvert1-\zeta\rvert^2$이므로 torsion subgroup의 order는 $\lvert1-\zeta\rvert^2/\lvert T\rvert$이다. $H^2(X,\mathbb{Z})$는 $b_2(X)=2$와 universal coefficient theorem에서 나온다. 

표의 torsion subgroup은 유형 1을 제외하면 그 order가 $1,2,3$ 중 하나이므로 order에 의하여 결정된다. 유형 1에서는 $\Lambda_2'=\Lambda_2$, $1-\zeta=2$이므로 $\Lambda_2/2\Lambda_2\cong(\mathbb{Z}/2)^2$이다. $(d,\lvert H_1(X,\mathbb{Z})_{\mathrm{tors}}\rvert)$는 일곱 유형에서 모두 다르다. 
:::

모든 경우에 $\varphi$의 multiplicity $m_i$들은 $\sum_i(1-\frac{1}{m_i})=2$를 만족한다. 이는 $K_X\equiv0$이라는 것을 $\varphi$의 multiple fiber로 나타낸 것이다. 

::: 명제 14
$X=(A_1\times A_2)/G$를 bielliptic surface라 하고, $F_\alpha$와 $F_\varphi$를 각각 $\alpha:X\rightarrow A_1/G$와 $\varphi:X\rightarrow\mathbb{P}^1$의 fiber의 class라 하자. 

1. $F_\alpha\cdot F_\varphi=\lvert G\rvert$이다. 또 $\frac{1}{\lvert T\rvert}F_\alpha$와 $\frac{1}{d}F_\varphi$는 $\Num(X)$에 속하고, 이들을 basis로 하여 $\Num(X)\cong U$이다. 
2. $X$ 위의 모든 irreducible curve $C$는 $C^2\geq0$을 만족한다. Divisor $D$가 ample인 것은 $D\cdot F_\alpha>0$이고 $D\cdot F_\varphi>0$인 것과 동치이다. 이 때 $h^0(D)=\frac{1}{2}D^2$이다. 
:::
::: 증명
$\theta:A_1\times A_2\rightarrow X$를 quotient map이라 하자. 

1. $\theta^\ast F_\alpha$와 $\theta^\ast F_\varphi$는 각각 $\{x_1\}\times A_2$ 꼴의 curve $\lvert G\rvert$개와 $A_1\times\{x_2\}$ 꼴의 curve $\lvert G\rvert$개의 합이므로, $\lvert G\rvert(F_\alpha\cdot F_\varphi)=\lvert G\rvert^2$이다. $p_g(X)=0$이므로 $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$는 전사이고, $\Num(X)$는 $H^2(X,\mathbb{Z})$를 torsion subgroup으로 나눈 것으로서 rank $2$인 unimodular lattice이다. $K_X\equiv0$이고 $\rchi(\mathcal{O}_X)=0$이므로 $D^2=2\rchi(\mathcal{O}_X(D))$는 짝수이다. 또 $F_\alpha\neq0$은 $F_\alpha^2=0$을 만족한다. $F_\alpha$의 배수인 primitive 원소를 $u$라 하고 $u\cdot v'=1$인 $v'$을 택하면, $v=v'-\frac{v'^2}{2}u$에 대하여 $u^2=v^2=0$, $u\cdot v=1$이다. 즉 $\Num(X)\cong U$이고, $x^2=0$인 원소는 $u$나 $v$의 배수이다. $F_\alpha\cdot F_\varphi>0$이므로 양의 정수 $m,m'$에 대하여 $F_\alpha=m'u$, $F_\varphi=mv$라 할 수 있고, $mm'=\lvert G\rvert=d\lvert T\rvert$이다. 

    [명제 13](#prop13){: data-lid="0gcj2" }에 의하여 $\varphi$는 multiplicity가 $d$인 fiber를 가지므로 $d$는 $m$을 나누고, $m'$은 $\lvert T\rvert$를 나눈다. $T=0$이면 이로써 $m=d$, $m'=1$이다. $T\neq0$이면 $\lvert T\rvert$는 $2$나 $3$으로 소수이므로 $m'\neq1$임을 보이면 충분하다. 

    $m'=1$이라 하자. 그럼 $D\cdot F_\alpha=1$인 divisor $D$가 존재한다. 충분히 큰 $n$에 대하여 $\rchi(\mathcal{O}_X(D+nF_\alpha))=\frac{1}{2}D^2+n>0$이고 $K_X-D-nF_\alpha$와 $F_\alpha$의 intersection number는 $-1$이므로 $h^2(D+nF_\alpha)=0$이다. 따라서 $D$를 $D+nF_\alpha$로 바꾸어 $D$가 effective라 할 수 있다. $D\cdot F_\alpha=1$이므로 $D$의 component 가운데 $C\cdot F_\alpha=1$인 irreducible curve $C$가 존재한다. $\alpha\vert_C:C\rightarrow A_1/G$는 degree가 $1$이고 $A_1/G$는 smooth curve이므로 이는 isomorphism이다. $X\times_{A_1/G}A_1\cong A_1\times A_2$이므로 $\theta^{-1}(C)$는 어떤 morphism $r:A_1\rightarrow A_2$의 graph이고, $\theta^{-1}(C)$가 $G$에 의하여 보존되므로 $r$은 $G$-equivariant이다. $r(x)=h(x)+c$로 적자. 여기에서 $h$는 homomorphism이다. $\gamma$가 $A_1$에서 $a$만큼의 translation으로 작용한다고 하면

    $$h(x)+h(a)+c=\zeta h(x)+\zeta c$$

    이므로 $(1-\zeta)h$는 상수이고, 따라서 $h=0$이며 $r$은 상수이다. 그럼 $r$의 유일한 값은 $T$의 translation에 의하여 보존되어야 하므로 $T=0$이 되어 모순이다. 
2. $\theta^\ast C$는 abelian surface $A_1\times A_2$ 위의 effective divisor이므로 [명제 1](#prop1){: data-lid="sgv8a" }에 의하여 $\lvert G\rvert C^2=(\theta^\ast C)^2\geq0$이다. $F_\alpha$와 $F_\varphi$는 nef이고 $0$이 아니므로 $D$가 ample이면 두 부등식이 성립한다. 거꾸로 두 부등식이 성립한다고 하면 $D$는 $a,b>0$에 대하여 $au+bv$이고 $D^2=2ab>0$이다. Irreducible curve $C$의 class는 $a',b'\geq0$에 대하여 $a'u+b'v$이고 $0$이 아니므로 $D\cdot C=ab'+a'b>0$이다. 따라서 Nakai–Moishezon 판정법에 의하여 $D$는 ample이다. $D-K_X$도 $D$와 numerically equivalent하므로 ample이고, Kodaira vanishing에 의하여 $h^0(D)=\rchi(\mathcal{O}_X(D))=\frac{1}{2}D^2$이다. 
:::

증명의 $m'=1$인 경우는 $\alpha$가 section을 갖는 것과 같다. 즉 $T=0$인 네 유형에서는 $\gamma$의 fixed point $x_2\in A_2$에 대하여 $A_1\times\{x_2\}$의 image가 $\alpha$의 section이고, $T\neq0$인 세 유형에서는 $\alpha$가 section을 갖지 않는다. 

::: 예시 15
[§Kodaira dimension 0인 곡면, ⁋예시 15](/ko/math/algebraic_surfaces/kodaira_dimension_zero#ex15){: data-lid="l7r48" }의 두 surface에서 $d=2$인 것을 비교하자. 첫째는 유형 1, 둘째는 유형 2이다. 두 surface의 $p_g,q,b_i,e$와 $K_X$의 order, $\varphi$의 multiplicity는 모두 같지만, $H_1$의 torsion subgroup은 각각 $(\mathbb{Z}/2)^2$과 $\mathbb{Z}/2$이므로 둘은 homeomorphic하지 않다. 

유형 2에서 $c$의 lift도 $c\in\Lambda_2'$으로 적으면 $(1-\zeta)\Lambda_2'=2\Lambda_2+\mathbb{Z}\cdot2c$이다. $2c\in\Lambda_2$는 $2\Lambda_2$에 속하지 않으므로 $\Lambda_2/(1-\zeta)\Lambda_2'\cong\mathbb{Z}/2$이다. $\Num(X)$의 basis는 유형 1에서는 $F_\alpha,\frac{1}{2}F_\varphi$이고 유형 2에서는 $\frac{1}{2}F_\alpha,\frac{1}{2}F_\varphi$이다. 유형 2에서 $\frac{1}{2}F_\alpha$를 class로 갖는 divisor $D$는 effective divisor와 linearly equivalent하지 않다. $D$가 effective이면 $D\cdot F_\alpha=0$이므로 $D$의 component는 모두 $\alpha$의 fiber에 포함되고, $\alpha$의 fiber는 모두 smooth irreducible curve이므로 $D$의 class는 $F_\alpha$의 정수배가 되기 때문이다. 
:::

$A_2$ 위의 $\gamma$가 정해지면 $A_1$은 임의이므로, 유형 1과 2의 surface는 두 타원곡선 $A_1,A_2$에 의존하는 $2$-parameter family를, 나머지 다섯 유형의 surface는 $A_1$에만 의존하는 $1$-parameter family를 이룬다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BL]** C. Birkenhake and H. Lange, *Complex abelian varieties*, 2nd ed., Grundlehren der mathematischen Wissenschaften 302, Springer, 2004.  
**[Mum]** D. Mumford, *Abelian varieties*, Tata Institute of Fundamental Research Studies in Mathematics 5, Oxford University Press, 1970.  
**[Ser]** F. Serrano, *Divisors of bielliptic surfaces and embeddings in $\mathbb{P}^4$*, Mathematische Zeitschrift 203 (1990), 527–533.
