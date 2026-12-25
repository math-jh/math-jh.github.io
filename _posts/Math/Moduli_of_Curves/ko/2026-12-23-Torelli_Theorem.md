---
title: "Period map과 Torelli 정리"
description: "곡선의 Jacobian 위의 principal polarization과 theta divisor를 정의하고, theta divisor가 effective divisor들의 class로 이루어져 있다는 Riemann의 정리를 증명한다. Theta divisor의 Gauss map으로부터 곡선을 복원하여 Torelli 정리를 증명하고, Noether 정리를 통해 period map의 미분이 단사인 곡선들을 결정한다."
excerpt: "Principally polarized Jacobian, theta divisor와 Torelli 정리, period map의 미분"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/torelli_theorem
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 24

published: false
---

곡선의 Jacobian은 holomorphic 1-form들의 주기가 이루는 lattice로 정의된 복소토러스이고, homology의 intersection form은 그 위에 하나의 polarization을 준다. 이로부터 곡선들의 moduli space에서 principally polarized abelian variety들의 moduli space로의 map을 얻는데, 후자는 허수부가 positive definite인 symmetric matrix들의 공간을 discrete group으로 나눈 것이므로 훨씬 다루기 쉽다. 이번 글에서 우리는 이 map이 곡선의 isomorphism class를 구별한다는 Torelli 정리를 증명하고, 그 미분이 언제 단사인지 살펴본다. 

이 글에서 $C$는 $\mathbb{C}$ 위의 genus $g\geq1$인 곡선이고, $V=H^0(C,\omega_C)$이다. Divisor $D$에 대하여 $h^0(D)=\dim H^0(C,\mathcal{O}_C(D))$로 적고, $K$를 canonical divisor라 한다. $J(C)$는 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정의 2](/ko/math/riemann_surfaces/abel_theorem#def2){: data-lid="gh7i4" }의 Jacobian $V^\ast/H_1(C;\mathbb{Z})$이다. Homology의 intersection number는 [§Mapping class group](/ko/math/moduli_of_curves/mapping_class_groups){: data-lid="9ukc4" }에서와 같이 $a$가 동쪽을, $b$가 북쪽을 향할 때 $a\cdot b=1$이 되도록 센다. 

## 주기행렬

$C$를 한 점에서 만나는 $2g$개의 닫힌 곡선 $a_1,b_1,\ldots,a_g,b_g$를 따라 잘라, boundary를 반시계방향으로 돌 때 변들이 차례로

$$a_1,b_1,a_1^{-1},b_1^{-1},\ldots,a_g,b_g,a_g^{-1},b_g^{-1}$$

으로 놓이는 $4g$각형 $\Delta$를 얻자. 그럼 이들은 $a_i\cdot b_j=\delta_{ij}$, $a_i\cdot a_j=b_i\cdot b_j=0$을 만족하는 $H_1(C;\mathbb{Z})$의 basis이다. 

{% diagram Math/Moduli_of_Curves/Torelli_Theorem-1.svg width="17.40em" alt="Genus 2인 곡선을 자른 팔각형 Δ. 점선은 변 a_1의 점에서 이에 붙는 a_1^{-1}의 점까지의 path이다" %}

::: 명제 1
$C$ 위의 smooth closed 1-form $\theta,\eta$에 대하여 다음이 성립한다. 

$$\int_C\theta\wedge\eta=\sum_{k=1}^g\left(\int_{a_k}\theta\int_{b_k}\eta-\int_{b_k}\theta\int_{a_k}\eta\right)$$

:::
::: 증명
$\Delta$는 simply connected이므로 그 위에서 $\theta=\dd{f}$인 함수 $f$가 존재하고, Stokes 정리에 의하여 좌변은 $\int_{\partial\Delta}f\eta$이다. 변 $a_k$의 점에서 이에 붙는 $a_k^{-1}$의 점까지 $\Delta$ 안의 path를 택하면 이는 $C$에서 $b_k$와 homologous한 닫힌 곡선이므로, $f$의 값은 $a_k^{-1}$에서 $\int_{b_k}\theta$만큼 크다. 따라서 이 두 변의 기여는 $-\int_{b_k}\theta\int_{a_k}\eta$이다. 변 $b_k$에서 $b_k^{-1}$로의 path는 $a_k$를 거꾸로 도는 것이므로 $f$의 값은 $b_k^{-1}$에서 $\int_{a_k}\theta$만큼 작고, 이 두 변의 기여는 $\int_{a_k}\theta\int_{b_k}\eta$이다. 
:::

::: 정리 2 (Riemann)
$V$의 basis $\omega_1,\ldots,\omega_g$로서 $\int_{a_j}\omega_i=\delta_{ij}$를 만족하는 것이 유일하게 존재한다. 이 때 행렬 $\tau=(\tau_{ij})$, $\tau_{ij}=\int_{b_j}\omega_i$는 대칭이고 $\operatorname{Im}\tau$는 positive definite이다. 
:::
::: 증명
$0\neq\omega\in V$라 하고 $A_k=\int_{a_k}\omega$, $B_k=\int_{b_k}\omega$라 하자. Local coordinate $z=x+iy$에서 $\omega=f\dd{z}$이면 $\frac{i}{2}\omega\wedge\bar{\omega}=\lvert f\rvert^2\dd{x}\wedge\dd{y}$이므로 [명제 1](#prop1){: data-lid="bs1ba" }에 의하여

$$0<\frac{i}{2}\int_C\omega\wedge\bar{\omega}=\frac{i}{2}\sum_k\bigl(A_k\overline{B_k}-B_k\overline{A_k}\bigr)=\sum_k\operatorname{Im}\bigl(\overline{A_k}B_k\bigr)\tag{1}$$

이다. 특히 모든 $A_k$가 $0$이면 $\omega=0$이고, $\dim V=g$이므로 $\omega\mapsto(A_1,\ldots,A_g)$는 isomorphism $V\cong\mathbb{C}^g$이다. 이로부터 첫째 주장을 얻는다. $\omega_i\wedge\omega_j=0$에 [명제 1](#prop1){: data-lid="kk5vb" }을 적용하면 $0=\tau_{ji}-\tau_{ij}$이다. $c\in\mathbb{C}^g\setminus\{0\}$에 대하여 식 (1)을 $\omega=\sum c_i\omega_i$에 적용하면 $A_k=c_k$, $B_k=\sum_i\tau_{ik}c_i$이고, $\tau$가 대칭이므로 그 우변은 $\sum_{i,k}\bar{c}_k(\operatorname{Im}\tau)_{ki}c_i$이다. 
:::

이러한 $\tau$를 $C$와 $a_i,b_i$의 *period matrix*라 부르고, 대칭이고 허수부가 positive definite인 $g\times g$ 복소행렬들의 공간을 $\mathbb{H}_g$로 적어 *Siegel upper half-space*라 부른다. $\mathbb{H}_1=\mathbb{H}$이다. $V^\ast$의 원소를 $\omega_1,\ldots,\omega_g$에서의 값으로 나타내면 $a_j$와 $b_j$에 해당하는 원소는 각각 $\mathbb{Z}^g$의 표준벡터 $e_j$와 $\tau$의 $j$번째 열 $\tau_j$이므로

$$J(C)=\mathbb{C}^g/(\mathbb{Z}^g+\tau\mathbb{Z}^g)\tag{2}$$

이다. 이제 복소토러스에 intersection form이 더해 주는 자료를 정의하자. 

::: 정의 3
$U$가 유한차원 복소벡터공간, $\Lambda\subseteq U$가 lattice라 하자. $U$ 위의 positive definite Hermitian form $H$로서 $E=\operatorname{Im}H$가 $\Lambda$ 위에서 정수값을 갖는 unimodular alternating form인 것을 복소토러스 $U/\Lambda$의 *principal polarization*이라 하고, $(U/\Lambda,H)$를 *principally polarized abelian variety*라 부른다. $(U/\Lambda,H)$에서 $(U'/\Lambda',H')$으로의 isomorphism은 $\Lambda$를 $\Lambda'$으로, $H$를 $H'$으로 옮기는 복소벡터공간의 isomorphism $U\rightarrow U'$이다. 
:::

$H$는 첫째 변수에 대하여 선형인 것으로 한다. $H(z,w)=E(iz,w)+iE(z,w)$이므로 $H$는 $E$에 의하여 결정된다. 

::: 명제 4
두 벡터 $x,y\in\mathbb{C}^g$에 대하여 $x\cdot y=\sum_ix_iy_i$로 적자. $\tau\in\mathbb{H}_g$에 대하여 $H_\tau(z,w)=z\cdot(\operatorname{Im}\tau)^{-1}\bar{w}$는 $\mathbb{C}^g/(\mathbb{Z}^g+\tau\mathbb{Z}^g)$의 principal polarization이고, 모든 $g$차원 principally polarized abelian variety는 이것과 isomorphic하다. $\tau,\tau'\in\mathbb{H}_g$에 해당하는 것들이 서로 isomorphic한 것은

$$\tau'=(P\tau+Q)(R\tau+S)^{-1},\qquad\begin{pmatrix}P&Q\\R&S\end{pmatrix}\in\Sp_{2g}(\mathbb{Z})$$

인 것과 동치이다. $\tau$가 $C$의 period matrix이면 $H_\tau$는 $J(C)$ 위에서 intersection form의 $-1$배를 허수부로 가지며, 따라서 $a_i,b_i$의 선택에 의존하지 않는다. 
:::
::: 증명
$Y=\operatorname{Im}\tau$라 하고 $E=\operatorname{Im}H_\tau$라 하자. $Y$는 real symmetric matrix이므로 $E(e_i,e_j)=0$이고

$$E(e_i,\tau_j)=\operatorname{Im}(Y^{-1}\bar{\tau})_{ij}=-\delta_{ij},\qquad E(\tau_i,\tau_j)=\operatorname{Im}(\tau Y^{-1}\bar{\tau})_{ij}=0$$

이다. 마지막 등식은 $X=\operatorname{Re}\tau$에 대하여 $(X+iY)Y^{-1}(X-iY)=XY^{-1}X+Y$이기 때문이다. 따라서 $E$는 unimodular이다. $C$의 period matrix이면 $e_i,\tau_j$는 $a_i,b_j$에 해당하므로 $E$는 intersection form의 $-1$배이다. 

거꾸로 $(U/\Lambda,H)$가 주어졌다 하자. Unimodular alternating form은 $\mathbb{Z}$ 위에서 표준형을 가지므로, $E(\lambda_i,\mu_j)=-\delta_{ij}$이고 나머지 값이 모두 $0$인 $\Lambda$의 basis $\lambda_1,\ldots,\lambda_g,\mu_1,\ldots,\mu_g$가 존재한다. $\lambda_i$들이 생성하는 실부분공간 $U_0$ 위에서 $E=0$이고, $v,iv\in U_0$이면 $H(v,v)=E(iv,v)=0$이므로 $v=0$이다. 따라서 $\lambda_i$들은 $U$의 $\mathbb{C}$-basis이고, 이를 통해 $U=\mathbb{C}^g$, $\lambda_i=e_i$, $\mu_j=\tau_j$라 할 수 있다. $H$는 $U_0=\mathbb{R}^g$ 위에서 실수값을 가지므로 real symmetric이고 positive definite인 행렬 $M$에 대하여 $H(z,w)=z\cdot M\bar{w}$이고, $E(e_i,\tau_j)=-(M\operatorname{Im}\tau)_{ij}$에서 $\operatorname{Im}\tau=M^{-1}$이다. $X=\operatorname{Re}\tau$라 하면 $0=E(\tau_i,\tau_j)=({}^t(\operatorname{Im}\tau)MX-{}^tXM\operatorname{Im}\tau)_{ij}=(X-{}^tX)_{ij}$이므로 $\tau\in\mathbb{H}_g$이다. 

이 과정에서 선택한 것은 $\Lambda$의 basis뿐이므로, 같은 조건을 만족하는 다른 basis $\mu'_j=\sum_k(P_{jk}\mu_k+Q_{jk}\lambda_k)$, $\lambda_j'=\sum_k(R_{jk}\mu_k+S_{jk}\lambda_k)$를 택하자. $E$의 값이 같다는 것은 네 행렬이 $\Sp_{2g}(\mathbb{Z})$의 원소를 이룬다는 것이다. $\mu_j',\lambda'_j$의 좌표를 행으로 갖는 행렬은 $P\tau+Q$와 $R\tau+S$이므로, $\lambda'_j$를 $e_j$로 보내는 좌표에서 $\mu_j'$을 행으로 갖는 행렬은 $(P\tau+Q)(R\tau+S)^{-1}$이다. 이는 $\tau'$의 transpose이고 $\tau'$은 대칭이므로 원하는 식을 얻는다. 
:::

$\Sp_{2g}(\mathbb{Z})$의 $\mathbb{H}_g$ 위의 action은 properly discontinuous이고, orbifold $\mathcal{A}_g=[\mathbb{H}_g/\Sp_{2g}(\mathbb{Z})]$를 principally polarized abelian variety들의 moduli space라 부른다. 그 차원은 $g(g+1)/2$이다. 이제부터 $J(C)$는 [명제 4](#prop4){: data-lid="vrsrr" }의 principal polarization을 가진 것으로 본다. 

## Theta function

$\tau\in\mathbb{H}_g$에 대하여

$$\theta(z)=\theta(z,\tau)=\sum_{m\in\mathbb{Z}^g}\exp\bigl(\pi i(m\cdot\tau m)+2\pi i(m\cdot z)\bigr)$$

을 *Riemann theta function*이라 부른다. $\operatorname{Im}\tau$가 positive definite이므로 이 급수는 $z\in\mathbb{C}^g$의 compact subset에서 균등하게 절대수렴하고, $\theta$는 holomorphic이다. $m$을 $-m$으로 바꾸면 $\theta(-z)=\theta(z)$이고, $m$을 $m-e_j$로 바꾸면

$$\theta(z+e_j)=\theta(z),\qquad\theta(z+\tau_j)=\exp(-\pi i\tau_{jj}-2\pi iz_j)\theta(z)\tag{3}$$

이다. 따라서 $\theta$의 zero divisor는 $\mathbb{Z}^g+\tau\mathbb{Z}^g$의 translation에 의하여 보존되고, $\mathbb{C}^g/(\mathbb{Z}^g+\tau\mathbb{Z}^g)$ 위의 effective divisor $\Theta$를 정의한다. 이를 *theta divisor*라 부른다. 

::: 명제 5
식 (3)을 만족하는 $\mathbb{C}^g$ 위의 holomorphic function은 $\theta$의 상수배이다. 
:::
::: 증명
$f$가 식 (3)의 첫째 조건을 만족하면 $f(z)=\sum_mc_me^{2\pi i(m\cdot z)}$으로 전개된다. 둘째 조건에서 $e^{2\pi i(m\cdot z)}$의 계수를 비교하면 $c_me^{2\pi i(m\cdot\tau_j)}=c_{m+e_j}e^{-\pi i\tau_{jj}}$이므로, 모든 $c_m$은 $c_0$에 의하여 결정된다. 
:::

$\theta$는 $\tau$를 통해 정의되었으므로 $\Theta$는 lattice의 basis에 의존한다. 다음 명제는 이 의존이 translation뿐이라는 것이다. Principally polarized abelian variety $(U/\Lambda,H)$에 대하여, $\rchi(\lambda+\mu)=(-1)^{E(\lambda,\mu)}\rchi(\lambda)\rchi(\mu)$를 만족하는 함수 $\rchi:\Lambda\rightarrow\{\lvert z\rvert=1\}$을 생각하고, 모든 $\lambda\in\Lambda$에 대하여

$$f(v+\lambda)=\rchi(\lambda)\exp\Bigl(\pi H(v,\lambda)+\frac{\pi}{2}H(\lambda,\lambda)\Bigr)f(v)$$

를 만족하는 $U$ 위의 holomorphic function들의 공간을 $\operatorname{Th}(H,\rchi)$라 하자. 

::: 명제 6
$(U/\Lambda,H)$가 principally polarized abelian variety라 하자. 임의의 $\rchi$에 대하여 $\operatorname{Th}(H,\rchi)$는 $1$차원이다. 그 $0$이 아닌 원소의 zero divisor를 $\Theta_\rchi$라 하면, $\Theta_\rchi$들은 그 가운데 하나를 translate한 것들 전체이고, [명제 4](#prop4){: data-lid="wk8ua" }의 동일시 아래에서 theta divisor $\Theta$는 이들 중 하나이다. 또 $\Theta$를 보존하는 $U/\Lambda$의 translation은 identity뿐이다. 
:::
::: 증명
$f\in\operatorname{Th}(H,\rchi)$와 $w\in U$에 대하여 $f_w(v)=f(v+w)e^{-\pi H(v,w)}$라 하자. $H(w,\lambda)-H(\lambda,w)=2iE(w,\lambda)$이므로 $f_w\in\operatorname{Th}(H,\rchi\cdot e^{2\pi iE(w,-)})$이고, 그 zero divisor는 $f$의 것을 $-w$만큼 옮긴 것이다. 두 $\rchi$의 비는 homomorphism $\Lambda\rightarrow\{\lvert z\rvert=1\}$이고 $E$가 nondegenerate이므로 이는 항상 $e^{2\pi iE(w,-)}$ 꼴이다. 따라서 하나의 $\rchi$에 대하여 $\operatorname{Th}(H,\rchi)$가 $1$차원임을 보이면 둘째 주장까지 얻는다. 

$U=\mathbb{C}^g$, $H=H_\tau$, $Y=\operatorname{Im}\tau$라 하고 $h(z)=\frac{\pi}{2}(z\cdot Y^{-1}z)$라 하자. $e_j$는 실벡터이므로 $h(z+e_j)-h(z)=\pi H(z,e_j)+\frac{\pi}{2}H(e_j,e_j)$이고, $\tau_j=\bar{\tau}_j+2iYe_j$이므로

$$h(z+\tau_j)-h(z)=\pi H(z,\tau_j)+\frac{\pi}{2}H(\tau_j,\tau_j)+2\pi iz_j+\pi i\tau_{jj}$$

이다. 따라서 $f$가 식 (3)을 만족하는 것은 $e^hf$가 $\rchi_0(e_j)=\rchi_0(\tau_j)=1$인 $\rchi_0$에 대하여 $\operatorname{Th}(H,\rchi_0)$에 속하는 것과 같다. 여기에서 $\lambda=e_j,\tau_j$에 대한 조건이 나머지 $\lambda$에 대한 조건을 함의하는 것은 $\rchi_0$의 정의에서 확인된다. 이제 첫 세 주장은 [명제 5](#prop5){: data-lid="13jny" }에서 나온다. 

$f\in\operatorname{Th}(H,\rchi)$의 zero divisor가 $w$만큼의 translation에 의하여 보존된다 하자. 그럼 entire function $k$에 대하여 $f_w=e^kf$이고, $k(v+\lambda)-k(v)-2\pi iE(w,\lambda)\in2\pi i\mathbb{Z}$이다. $\dd{k}$는 compact인 $U/\Lambda$ 위의 holomorphic 1-form이므로 계수가 상수이고, $k-k(0)$은 $\Lambda$에서, 따라서 $U$에서 순허수값을 갖는 $\mathbb{C}$-선형사상이므로 $0$이다. 그럼 모든 $\lambda$에 대하여 $E(w,\lambda)\in\mathbb{Z}$이고, $E$가 unimodular이므로 $w\in\Lambda$이다. 
:::

특히 principally polarized abelian variety 사이의 isomorphism은 한쪽의 theta divisor를 다른 쪽의 theta divisor의 translate로 옮긴다. 

## Riemann의 정리

점 $p_0\in C$를 고정하고 $A:C\rightarrow J(C)$를 Abel–Jacobi map이라 하자. ([\[리만 곡면\] §Abel 정리와 Jacobian](/ko/math/riemann_surfaces/abel_theorem){: data-lid="6h3k3" }) $C$의 $d$번째 symmetric product를 $C^{(d)}$로 적고, 그 점을 degree $d$의 effective divisor로 본다. 이는 $d$차원의 compact complex manifold이고 $A$는 $D=\sum p_i\mapsto\sum A(p_i)$에 의하여 $C^{(d)}\rightarrow J(C)$로 연장된다. 그 image를 $W_d$로 적자. Abel 정리에 의하여 이 map의 $D$를 지나는 fiber는 complete linear system $\lvert D\rvert$이다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 6](/ko/math/riemann_surfaces/abel_theorem#thm6){: data-lid="2t9zv" }) 이제 $\Theta\subseteq J(C)$를 식 (2)에 의한 theta divisor라 하자. 

::: 명제 7
$\kappa\in J(C)$가 존재하여 다음이 성립한다: $\xi\in\mathbb{C}^g$에 대하여 $C$ 위의 함수 $\theta(A(p)-\xi)$가 항등적으로 $0$이 아니면, 이는 중복도까지 세어 정확히 $g$개의 zero $p_1,\ldots,p_g$를 갖고 $\sum_iA(p_i)=\xi+\kappa$이다. 
:::
::: 증명
$\Delta$ 위에서 $A$의 lift $\widetilde{A}:\Delta\rightarrow\mathbb{C}^g$를 택하고 $F(p)=\theta(\widetilde{A}(p)-\xi)$라 하자. $a_i,b_i$를 조금 움직여 $F$가 $\partial\Delta$에서 zero를 갖지 않는다고 할 수 있다. [명제 1](#prop1){: data-lid="1eg2j" }의 증명에서와 같이 $\widetilde{A}$는 $a_k$에 비하여 $a_k^{-1}$에서 $\tau_k$만큼 크고, $b_k$에 비하여 $b_k^{-1}$에서 $e_k$만큼 작다. 따라서 식 (3)에 의하여 $\dd\log F$는 $a_k^{-1}$에서 $\dd\log F-2\pi i\omega_k$가 되고, $b_k^{-1}$에서는 바뀌지 않는다. 그럼 zero의 개수는

$$\frac{1}{2\pi i}\int_{\partial\Delta}\dd\log F=\sum_k\int_{a_k}\omega_k=g$$

이다. 또 유수정리에 의하여 $\sum_i\widetilde{A}_j(p_i)=\frac{1}{2\pi i}\int_{\partial\Delta}\widetilde{A}_j\dd\log F$이다. $a_k$와 $a_k^{-1}$의 기여는

$$\int_{a_k}\widetilde{A}_j\omega_k+\tau_{jk}-\tau_{jk}\cdot\frac{1}{2\pi i}\int_{a_k}\dd\log F$$

이다. $a_k$의 양 끝에서 $\widetilde{A}$는 $e_k$만큼 다르므로 $F$의 값이 같고 마지막 적분은 $2\pi i$의 정수배이다. 따라서 뒤의 두 항을 $j=1,\ldots,g$에 대하여 모은 벡터는 $\tau_k$의 정수배로 lattice에 속하고, 첫째 항은 $\xi$와 무관하다. $b_k$와 $b_k^{-1}$의 기여는 $\delta_{jk}\cdot\frac{1}{2\pi i}\int_{b_k}\dd\log F$이고, $b_k$의 시작점을 $x_k$라 하면 식 (3)에 의하여 이는 정수를 제외하고 $\delta_{jk}\bigl(\xi_k-\widetilde{A}_k(x_k)-\frac{1}{2}\tau_{kk}\bigr)$이다. 이들을 더하면, 같은 $a_i,b_i$를 사용하는 $\xi$들에 대하여 $\sum_iA(p_i)-\xi\in J(C)$는 일정하다. 고정된 $a_i,b_i$는 가까이 있는 $\xi$에 대해서도 사용할 수 있으므로 이 값은 $\xi$에 대하여 locally constant이다. 한편 $\theta(A(p)-\xi)$가 항등적으로 $0$인 $\xi$들은 $\mathbb{C}^g$의 진부분인 closed analytic subset이고 그 complement는 connected이므로, 이 값은 하나의 상수 $\kappa$이다. 
:::

::: 정리 8 (Riemann)
[명제 7](#prop7){: data-lid="zu8qi" }의 $\kappa$에 대하여, divisor로서 $\Theta=W_{g-1}-\kappa$이다. 특히 $\Theta$는 irreducible이고 중복도가 $1$이다. 
:::
::: 증명
$D=p_1+\cdots+p_g$가 $h^0(D)=1$을 만족하고 $\xi=A(D)-\kappa$라 하자. $\theta(A(p)-\xi)$가 $p$의 함수로서 항등적으로 $0$이 아니면, 그 zero divisor $D'$은 [명제 7](#prop7){: data-lid="fsov2" }에 의하여 $A(D')=A(D)$를 만족하므로 $D'\in\lvert D\rvert=\{D\}$이다. 따라서 어느 경우이든 $\theta(A(p_g)-\xi)=0$이고, $\theta$가 짝함수이므로 $A(p_1+\cdots+p_{g-1})-\kappa\in\Theta$이다. $h^0(D)=1$인 $D$들은 $C^{(g)}$의 dense open subset을 이룬다. 실제로 [\[리만 곡면\] §Riemann–Roch 정리, ⁋정리 6](/ko/math/riemann_surfaces/riemann_roch_theorem#thm6){: data-lid="xfp4j" }에 의하여 이는 $h^0(K-D)=0$과 같은 조건이고, $p_1,p_2,\ldots$를 차례로 앞의 점들에서 $0$인 어떤 $\omega\neq0$의 zero가 아니도록 고르면 $h^0(K-D)$는 매번 $1$씩 줄어든다. 따라서 closure를 취하면 $W_{g-1}-\kappa\subseteq\Theta$이다. 같은 이유로 일반적인 $E\in C^{(g-1)}$은 $h^0(E)=1$을 만족하므로 $C^{(g-1)}\rightarrow W_{g-1}$은 일반적인 점에서 단사이고, $W_{g-1}$은 $g-1$차원의 irreducible closed analytic subset이다. 

$\Theta=-\Theta$이므로 $\Theta_1=\kappa-W_{g-1}$도 $\Theta$의 irreducible component이다. Effective divisor $Z$에 대하여 $\Theta=\Theta_1+Z$로 적자. 일반적인 $D=p_1+\cdots+p_g\in C^{(g)}$를 택하면 $p_i$들은 서로 다르고 $h^0(D)=1$이며, $\xi=A(D)-\kappa$에 대하여 $\theta(-\xi)\neq0$이므로 $\theta(A(p)-\xi)$는 항등적으로 $0$이 아니다. $A(p_i)-\xi=\kappa-A(D-p_i)\in\Theta_1$이므로 서로 다른 $g$개의 점 $p_i$가 모두 $\Theta_1$에서 오는 zero이고, zero는 모두 $g$개이므로 $A(C)-\xi$는 $Z$와 만나지 않는다. 즉 $\xi\notin A(C)-Z$이다. $\xi$는 $J(C)$의 dense subset을 움직이므로, $Z$가 $0$이 아니라면 그 irreducible component $Z_1$에 대하여 $A(C)-Z_1$은 $J(C)$가 아닌 irreducible closed analytic subset이다. 그 차원은 $g-1$ 이하인데 모든 $p\in C$에 대하여 $A(p)-Z_1$을 포함하므로 $A(C)-Z_1=A(p)-Z_1$이다. 따라서 $Z_1$은 모든 $A(p)-A(q)$만큼의 translation에 의하여 보존되고, 이들은 $J(C)$를 생성하므로 ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="lk5oo" }) $Z_1=J(C)$가 되어 모순이다. 그럼 $\Theta=\kappa-W_{g-1}$이고, $\Theta=-\Theta$에서 정리를 얻는다. 
:::

::: 따름정리 9
$2\kappa=A(K)$이다. 
:::
::: 증명
Degree가 $g-1$인 $D$에 대하여 $h^0(D)=h^0(K-D)$이므로 $W_{g-1}=A(K)-W_{g-1}$이다. 한편 $\Theta=-\Theta$와 [정리 8](#thm8){: data-lid="u0vdk" }에서 $W_{g-1}=2\kappa-W_{g-1}$이다. 따라서 $W_{g-1}$은 $2\kappa-A(K)$만큼의 translation에 의하여 보존되고, [명제 6](#prop6){: data-lid="nk08u" }에 의하여 이는 $0$이다. 
:::

$g=1$이면 $W_0=\{0\}$이고 $\kappa=\frac{1+\tau}{2}$이다. 즉 $\theta(z,\tau)$는 $\mathbb{Z}+\mathbb{Z}\tau$를 제외하고 $\frac{1+\tau}{2}$에서만 zero를 갖는다. $g=2$이면 $\Theta$는 $C$와 isomorphic하고, 이로부터 곡선이 polarization에 의하여 복원된다. 일반적인 $g$에서 $\Theta$의 점이 smooth인지는 $h^0$으로 결정된다. 다음 정리는 증명하지 않으며, 이 글의 다른 증명에서도 사용하지 않는다. 

::: 정리 10 (Riemann singularity 정리)
$D\in C^{(g-1)}$에 대하여, 점 $A(D)-\kappa$에서 $\Theta$의 중복도는 $h^0(D)$이다. 
:::

::: 예시 11
$\tau=\diag(\tau^{(1)},\tau^{(2)})$, $\tau^{(i)}\in\mathbb{H}_{g_i}$, $g_i\geq1$이라 하자. $\theta(z,\tau)$를 정의하는 급수는 두 급수의 곱 $\theta(z^{(1)},\tau^{(1)})\theta(z^{(2)},\tau^{(2)})$로 나누어지므로, 이에 해당하는 theta divisor는 적어도 두 component를 갖는다. [정리 8](#thm8){: data-lid="kzfzo" }에 의하여 Jacobian의 theta divisor는 irreducible이므로, 양의 차원을 갖는 두 principally polarized abelian variety의 곱은 어떤 smooth curve의 Jacobian도 아니다. 가령 두 타원곡선의 곱 $E_1\times E_2$는 자연스러운 polarization에 대하여 genus $2$인 smooth curve의 Jacobian이 아니다. 여기에서 polarization은 빼놓을 수 없다. 같은 복소토러스가 여러 개의 principal polarization을 가질 수 있고, 그 가운데 하나는 이러한 곱이면서 다른 하나는 Jacobian일 수 있기 때문이다. 
:::

## Theta divisor의 Gauss map

$J(C)$의 모든 점에서의 tangent space를 translation을 통해 $V^\ast$와 동일시하자. $\Theta$의 smooth locus $\Theta^\mathrm{sm}$의 점에서의 tangent space는 $V^\ast$의 hyperplane이고, 이는 $V$의 $1$차원 부분공간과 같다. 이렇게 얻어지는 holomorphic map

$$\mathcal{G}:\Theta^\mathrm{sm}\rightarrow\mathbb{P}(V)$$

를 *Gauss map*이라 부른다. $\mathcal{G}$는 $\Theta$를 translate해도 바뀌지 않으므로 $(J(C),H)$만으로 결정된다. 여기서 $\mathbb{P}(V)$의 점은 상수배를 제외한 $0\neq\omega\in V$이고, 이는 canonical map $\varphi_K:C\rightarrow\mathbb{P}(V^\ast)=\mathbb{P}^{g-1}$의 target의 hyperplane과 같다. 

::: 보조정리 12
$D\in C^{(d)}$에서 $A:C^{(d)}\rightarrow J(C)$의 미분의 image의 annihilator는 $H^0(C,\omega_C(-D))\subseteq V$이다. 
:::
::: 증명
$D=\sum_in_ip_i$이면 $D$의 근방에서 $C^{(d)}$는 $C^{(n_i)}$들의 곱이므로 $D=np$라 하자. $p$에서의 좌표 $z$에 대하여, $p$에 가까운 $n$개의 점 $z_1,\ldots,z_n$의 divisor는 power sum $s_r=\sum_jz_j^r$, $1\leq r\leq n$을 좌표로 갖는다. $\omega=\sum_{r\geq0}c_rz^r\dd{z}\in V$에 대하여 $A$의 $\omega$에 해당하는 성분은 상수를 제외하고 $\sum_{r\geq1}\frac{c_{r-1}}{r}s_r$이다. $r>n$이면 $s_r$은 $s_1,\ldots,s_n$의 weighted homogeneous polynomial이고 그 weight가 $r$이므로 일차항을 갖지 않는다. 따라서 $D=np$에서 이 성분의 미분은 $\sum_{r=1}^n\frac{c_{r-1}}{r}\dd{s_r}$이고, 이것이 $0$인 것은 $c_0=\cdots=c_{n-1}=0$인 것, 즉 $\omega$가 $D$에서 vanish하는 것과 같다. 
:::

$h^0(D)=1$인 $D\in C^{(g-1)}$들의 open subset을 $C^{(g-1)}_\circ$라 하자. Riemann–Roch 정리에 의하여 $h^0(K-D)=1$이므로, $D$에서 vanish하는 $\omega_D\in V$가 상수배를 제외하고 유일하게 존재한다. [보조정리 12](#lem12){: data-lid="76rge" }에 의하여 $D$에서 $A$의 미분은 단사이고, $A^{-1}(A(D))=\lvert D\rvert=\{D\}$이며 $A$는 proper이므로, $A(D)-\kappa$의 근방에서 $\Theta$는 $C^{(g-1)}_\circ$와 biholomorphic한 submanifold이다. 즉 $A-\kappa$에 의하여 $C^{(g-1)}_\circ$는 $\Theta^\mathrm{sm}$의 open subset이고, 그 위에서

$$\mathcal{G}(D)=[\omega_D]\tag{4}$$

이다. $C^{(g-1)}\setminus C^{(g-1)}_\circ$는 $g-2$차원 이하이고 이를 $A$로 보내면 모든 fiber가 $1$차원 이상이므로, $\Theta$에서 $C^{(g-1)}_\circ$의 complement는 codimension이 $2$ 이상이다. 

$\mathcal{G}$의 미분이 isomorphism이 아닌 점들의 집합을 $R\subseteq\Theta^\mathrm{sm}$이라 하자. $\operatorname{div}\omega_D=D+D'$으로 적으면 $D'$도 degree $g-1$의 effective divisor이다. 

::: 명제 13
$D\in C^{(g-1)}_\circ$에 대하여 $D\in R$인 것은 $D$와 $D'$이 공통의 점을 갖는 것과 동치이다. 또 $R$은 공집합이거나 모든 component의 codimension이 $1$이고, $R\cap C^{(g-1)}_\circ$는 $R$에서 dense이다. 
:::
::: 증명
$D$의 tangent vector는 $D$의 각 점 $p$에서 $D$를 정의하는 $z^a$의 일차 변화 $z^a+\varepsilon h$, $\deg h<a$, $\varepsilon^2=0$으로 주어진다. 이를 $D_\varepsilon$이라 하고, $D_\varepsilon$에서 vanish하는 $\omega_D+\varepsilon\eta$를 생각하자. $\mathcal{G}$의 미분이 이 벡터를 $0$으로 보내는 것은 $\eta$가 $\omega_D$의 상수배인 것이고, $\omega_D$에 $1+\varepsilon c$를 곱하여 $\eta=0$이라 할 수 있다. 거꾸로 $\omega_D$가 $D_\varepsilon$에서 vanish하면 $\varepsilon\eta$도 그러하므로 $\eta$는 $D$에서 vanish하고, $h^0(K-D)=1$이므로 $\eta$는 $\omega_D$의 상수배이다. 따라서 미분의 kernel은 $\omega_D$가 $D_\varepsilon$에서 vanish하는 벡터들의 공간이다. $p$에서 $\omega_D=z^{a+b}u\dd{z}$, $u(p)\neq0$이라 하면, 이 조건은 $z^{a+b}u=(z^a+\varepsilon h)(z^bu+\varepsilon k)$인 $k$가 존재하는 것, 즉 $z^a$가 $z^bh$를 나누는 것이다. $\deg h<a$이므로 $0$이 아닌 이러한 $h$가 존재하는 것은 $a>0$, $b>0$인 것과 동치이다. $a$와 $b$는 $D$와 $D'$에서 $p$의 계수이므로 첫째 주장을 얻는다. 

$\lvert K\rvert$는 basepoint-free이므로 ([\[리만 곡면\] §Canonical map, ⁋정리 2](/ko/math/riemann_surfaces/canonical_maps#thm2){: data-lid="871o3" }) 일반적인 $\omega\in V$의 divisor $F$는 서로 다른 $2g-2$개의 점으로 이루어진다. $g=1$이면 $R=\emptyset$이므로 $g\geq2$라 하자. $h^0(K-F)=1$이므로 $F$의 점들이 $V$ 위에 주는 조건의 rank는 $g-1$이고, 그 가운데 $g-1$개의 점 $D$를 골라 $h^0(K-D)=1$이게 할 수 있다. 이 $D$에서 $\mathcal{G}$의 미분은 isomorphism이므로 $R\neq\Theta^\mathrm{sm}$이다. $R$은 local하게 $\mathcal{G}$의 Jacobian determinant의 zero locus이므로 둘째 주장을 얻고, $C^{(g-1)}_\circ$의 complement의 codimension이 $2$ 이상이므로 마지막 주장을 얻는다. 
:::

이제 $R$의 image를 계산하자. $\mathcal{G}$의 $C^{(g-1)}_\circ$ 위의 fiber는 식 (4)에 의하여 $\operatorname{div}\omega$에 포함되는 divisor들로 이루어지므로 유한하다. 따라서 $R$의 각 component의 image의 closure는 $g-2$차원이다. 우선 다음의 보조정리가 필요하다. 

::: 보조정리 14
$C$가 hyperelliptic이 아니고 $g\geq3$이라 하자. 유한 개를 제외한 모든 $p\in C$에 대하여, 일반적인 $\omega\in H^0(C,\omega_C(-2p))$의 divisor는 $p$와 다르고 서로도 다른 점들 $q_i$에 대하여 $2p+q_1+\cdots+q_{2g-4}$이다. 
:::
::: 증명
$\varphi_K$가 embedding이므로 $h^0(K-2p)=g-2\geq1$이다. Weierstrass point가 아닌 $p$를 택하면 $h^0(3p)=1$이므로 $h^0(K-3p)<h^0(K-2p)$이고, 일반적인 $\omega$는 $p$에서 정확히 order $2$의 zero를 갖는다. 

$g\geq4$라 하자. $q\neq p$가 $\lvert K-2p\rvert$의 모든 원소에서 계수 $2$ 이상으로 나타난다면 $h^0(K-2p-2q)=h^0(K-2p)$이고, Riemann–Roch 정리에 의하여 $h^0(2p+2q)=h^0(2p)+2=3$이다. 그런데 $C$가 hyperelliptic이 아니고 $2p+2q$는 $0$이나 $K$와 linearly equivalent하지 않으므로 이는 Clifford 정리에 모순이다. ([\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="tgtcp" }) 따라서 $\lvert K-2p\rvert$의 base point들은 계수가 $1$이고, 이들을 제거한 basepoint-free linear system의 일반적인 원소는 서로 다른 점들로 이루어지며 $p$와 base point들을 피한다. 

$g=3$이면 $\omega$는 상수배를 제외하고 유일하고 그 divisor는 $2p+q+r$이다. $q=r$인 $p$가 무한히 많다 하자. 그럼 $\{(p,q)\in C\times C:2A(p)+2A(q)=A(K)\}$는 $1$차원인 component를 갖고, 그 위에서 $A(p)+A(q)$는 유한집합에 값을 가지므로 상수이다. $p$는 이 component에서 상수가 아니므로 서로 다른 두 effective divisor $p+q\sim p'+q'$을 얻고, 이는 $C$가 hyperelliptic이 아니라는 것에 모순이다. 
:::

::: 명제 15
$g\geq2$라 하고, $\mathcal{B}\subseteq\mathbb{P}(V)$를 $\mathcal{G}(R)$의 closure라 하자. 

1. $C$가 hyperelliptic이 아니면 $\mathcal{B}$는 적당한 $p\in C$에 대하여 $\operatorname{div}\omega\geq2p$인 $[\omega]$들의 집합 $C^\ast$이다. 이는 $\varphi_K(C)$에 접하는 hyperplane들의 집합이고 irreducible이다. 
2. $C$가 hyperelliptic이고 $F:C\rightarrow\mathbb{P}^1$이 degree $2$의 map, $\beta_1,\ldots,\beta_{2g+2}$가 그 branch point들이라 하자. $\varphi_K=\nu\circ F$인 rational normal curve $\nu:\mathbb{P}^1\rightarrow\mathbb{P}^{g-1}$에 대하여, $\mathcal{B}$는 점 $\nu(\beta_j)$를 지나는 hyperplane들이 이루는 $2g+2$개의 hyperplane의 union이다. 
:::
::: 증명
$C$가 hyperelliptic이 아니라 하자. 이 때 $g\geq3$이다. $D\in R\cap C^{(g-1)}_\circ$이면 [명제 13](#prop13){: data-lid="sc8p0" }에 의하여 $\operatorname{div}\omega_D$는 어떤 $2p$ 이상이므로 $\mathcal{B}\subseteq C^\ast$이다. $C^\ast$는 $p\in C$ 위의 fiber가 $\mathbb{P}(H^0(C,\omega_C(-2p)))\cong\mathbb{P}^{g-3}$인 bundle의 image이므로 $g-2$차원 이하의 irreducible closed subset이다. $R\neq\emptyset$이면 $\mathcal{B}$는 $g-2$차원이므로 $\mathcal{B}=C^\ast$이다. [보조정리 14](#lem14){: data-lid="1aikn" }의 $p$와 $\omega$를 택하고 $G=p+q_1+\cdots+q_{2g-4}$라 하자. $h^0(K-G)=h^0(\mathcal{O}_C(p))=1$이므로 $G$의 서로 다른 $2g-3$개의 점이 $V$ 위에 주는 조건의 rank는 $g-1$이고, $p$에서 시작하여 독립인 조건을 주는 점들을 더해 나가면 $h^0(K-D)=1$인 $D=p+q_{i_1}+\cdots+q_{i_{g-2}}$를 얻는다. $\omega_D=\omega$이고 $D'$은 $p$를 포함하므로 $D\in R$이다. 

$C$가 hyperelliptic이라 하고 $\iota$를 hyperelliptic involution이라 하자. $V$의 원소의 divisor는 $\mathbb{P}^1$ 위의 $g-1$차 form $f$에 대한 $F^\ast\operatorname{div}f$이다. $D\in C^{(g-1)}$이 어떤 $p+\iota(p)$를 포함하면 $h^0(D)\geq2$이다. 그렇지 않다면, $F^\ast\operatorname{div}f\geq D$인 것은 $\operatorname{div}f\geq F_\ast D$인 것과 같고 양변의 degree는 $g-1$이므로 $f$는 상수배를 제외하고 유일하다. 따라서 이러한 $D$들이 $C^{(g-1)}_\circ$를 이루고 $\operatorname{div}\omega_D=F^\ast F_\ast D=D+\iota(D)$이다. $D$와 $\iota(D)$가 공통의 점 $p$를 가지면 $p,\iota(p)\in D$이므로 $p=\iota(p)$이다. 즉 $D\in R$인 것은 $D$가 $F$의 ramification point를 포함하는 것이고, 이 때 $\omega_D$에 해당하는 hyperplane은 어떤 $\nu(\beta_j)$를 지난다. 각각의 $j$에 대하여 이러한 $D$들의 image의 closure는 $g-2$차원이므로 $\nu(\beta_j)$를 지나는 hyperplane 전체이다. 
:::

## Torelli 정리

::: 정리 16 (Torelli)
$C,C'$이 genus $g\geq1$인 곡선이고 principally polarized abelian variety로서 $J(C)\cong J(C')$이면 $C\cong C'$이다. 
:::
::: 증명
$g=1$이면 $C\cong J(C)$이다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 10](/ko/math/riemann_surfaces/abel_theorem#thm10){: data-lid="rd4ch" }) $g\geq2$라 하자. 주어진 isomorphism은 [명제 6](#prop6){: data-lid="m3tri" }에 의하여 $\Theta$를 $\Theta'$의 translate로 옮기므로 Gauss map과 양립하고, isomorphism $\mathbb{P}(V)\cong\mathbb{P}(V')$은 $\mathcal{B}$를 $\mathcal{B}'$으로 옮긴다. 따라서 $\mathcal{B}\subseteq\mathbb{P}(V)$로부터 $C$를 복원하면 충분하다. [명제 15](#prop15){: data-lid="mdob0" }에 의하여 $C$가 hyperelliptic인 것은 $\mathcal{B}$가 irreducible이 아닌 것과 같으므로, 두 경우를 나누어 생각할 수 있다. 

$C$가 hyperelliptic이 아니라 하자. $\mathcal{B}=C^\ast$는 pair $(p,\omega)$, $\omega\in H^0(C,\omega_C(-2p))$들의 공간의 image이다. 이러한 pair의 path $(p_t,\omega_t)$에 대하여, local coordinate에서 $\omega_t=f_t\dd{z}$로 적고 $f_t(p_t)=0$을 미분하면 $f_0'(p_0)=0$이므로 $\dot{f}(p_0)=0$이다. 즉 $\dot{\omega}$는 $p_0$에서 vanish한다. 일반적인 $(p,\omega)$에서 $C^\ast$는 smooth이고 그 tangent space는 이러한 $\dot{\omega}$들로 이루어지므로, $[\omega]$에서 $C^\ast$에 접하는 $\mathbb{P}(V)$의 hyperplane은 $\{\eta\in V:\eta(p)=0\}$이다. 이는 $\mathbb{P}(V^\ast)$의 점 $\varphi_K(p)$이다. 일반적인 $(p,\omega)$에서의 $p$는 유한 개를 제외한 $C$의 모든 점을 움직이므로, $C^\ast$의 smooth point에서의 tangent hyperplane들의 closure는 $\varphi_K(C)\cong C$이다. 

$C$가 hyperelliptic이라 하자. $\mathcal{B}$는 $\mathbb{P}(V^\ast)=\mathbb{P}^{g-1}$에서 rational normal curve $N=\nu(\mathbb{P}^1)$ 위의 $2g+2$개의 점의 집합 $\{\nu(\beta_j)\}$를 결정한다. $g=2$이면 $N=\mathbb{P}^1$이다. $g\geq3$이면, 이 점들을 지나는 quadric을 $N$으로 제한한 것은 $\mathbb{P}^1$ 위의 $2g-2$차 form이고 $2g+2$개의 zero를 가지므로 $0$이다. 따라서 이 점들을 지나는 quadric들은 $N$을 포함하는 quadric들이다. $N$은 이들의 교집합이다. 실제로 $\nu=[1:x:\cdots:x^{g-1}]$인 좌표에서 quadric $\x_i\x_{j+1}=\x_{i+1}\x_j$들은 $N$을 포함하고, 이들의 공통해는 $\x_0\neq0$이면 $[1:x:\cdots:x^{g-1}]$ 꼴이며 $\x_0=0$이면 $\x_i^2=\x_{i-1}\x_{i+1}$에서 $\x_1=\cdots=\x_{g-2}=0$이기 때문이다. 즉 $\mathcal{B}$는 pair $(N,\{\nu(\beta_j)\})\cong(\mathbb{P}^1,\{\beta_j\})$를 결정하고, 이는 $C$를 결정한다. ([\[리만 곡면\] §Canonical map, ⁋따름정리 3](/ko/math/riemann_surfaces/canonical_maps#cor3){: data-lid="ctlnz" })
:::

이 증명은 Andreotti에 의한 것이다. $g=3$이면 $\varphi_K(C)$는 nonsingular plane quartic이고, 점 $p$에서의 접선은 이 곡선과 두 점 $q,r$에서 더 만난다. 이 때 $D=p+q$, $D'=p+r$은 $p$를 공유하므로 $R$의 점을 준다. 

{% diagram Math/Moduli_of_Curves/Torelli_Theorem-2.svg width="20.76em" alt="평면 quartic의 점 p에서의 접선이 곡선과 두 점 q, r에서 더 만난다. D=p+q와 D'=p+r이 p를 공유한다" %}

증명을 조금 더 살펴보면 $J(C)$의 automorphism도 모두 찾을 수 있다. 이를 위해, 그리고 다음 절의 Noether 정리를 위해 canonical curve의 hyperplane section의 monodromy를 계산하자. 

::: 보조정리 17
$C$가 hyperelliptic이 아니고 $g\geq3$이라 하자. $\mathcal{U}\subseteq\mathbb{P}(V)$를 $\operatorname{div}\omega$가 서로 다른 점들로 이루어진 $[\omega]$들의 open subset이라 하면, $\pi_1(\mathcal{U})$는 $\operatorname{div}\omega$의 $2g-2$개의 점 위에 symmetric group 전체로 작용한다. 또 일반적인 $[\omega]\in\mathcal{U}$에 대하여, $\operatorname{div}\omega$의 임의의 $g-1$개의 점은 $\mathbb{P}(V^\ast)$에서 일차독립이다. 
:::
::: 증명
$\varphi_K$가 embedding이므로 서로 다른 $p,q\in C$에 대하여 $h^0(K-p-q)=g-2$이다. 따라서 $\omega(p)=\omega(q)=0$인 $([\omega],p,q)$들의 공간은 $\{(p,q)\in C\times C:p\neq q\}$ 위의 $\mathbb{P}^{g-3}$-bundle이고 irreducible이다. $\mathcal{U}$ 위의 부분은 그 nonempty Zariski open subset이므로 connected이고, 이는 monodromy group이 서로 다른 점들의 순서쌍 위에 transitive하게 작용한다는 뜻이다. [보조정리 14](#lem14){: data-lid="aau4s" }의 $\omega_0$을 택하고 $\eta(p)\neq0$인 $\eta\in V$에 대하여 $\omega_t=\omega_0+t\eta$라 하자. $p$에서의 좌표에서 $\omega_0=z^2u\dd{z}$, $u(p)\neq0$이므로 $\omega_t$는 $p$의 근방에서 $z^2\approx-t\eta(p)/u(p)$인 두 zero를 갖고, $t$가 $0$을 한 바퀴 돌면 이들은 서로 바뀌며 나머지 zero는 제자리로 돌아온다. 즉 monodromy group은 transposition을 포함하고, 순서쌍 위에 transitive하므로 모든 transposition을 포함한다. 

$\operatorname{div}\omega$의 점들은 rank $g-1$의 조건을 주므로 그 가운데 어떤 $g-1$개는 일차독립이다. 첫째 주장에 의하여 $[\omega]\in\mathcal{U}$와 $\operatorname{div}\omega$의 $g-1$개의 점의 pair들의 공간은 connected complex manifold이고, 이들이 일차독립이 아닌 pair들은 이 공간 전체가 아닌 closed analytic subset을 이룬다. 이 공간은 $\mathcal{U}$의 finite covering이므로 그 image도 $\mathcal{U}$의 진부분인 closed analytic subset이고, 그 바깥의 $[\omega]$가 원하는 조건을 만족한다. 
:::

::: 명제 18
$g\geq2$라 하고, $\phi:J(C)\rightarrow J(C')$이 principally polarized abelian variety의 isomorphism이라 하자. 그럼 isomorphism $\psi:C\rightarrow C'$이 존재하여 $\phi=\psi_\ast$이거나 $\phi=-\psi_\ast$이다. 또 $\Aut(C)\rightarrow\Aut(J(C),H)$는 단사이고, $C$가 hyperelliptic이면 전사, 그렇지 않으면 $\Aut(J(C),H)=\Aut(C)\times\{\pm1\}$이다. 
:::
::: 증명
[정리 16](#thm16){: data-lid="9bgyz" }의 증명에서 $\phi$가 유도하는 $\mathbb{P}(V^\ast)\cong\mathbb{P}(V'^\ast)$은 $\varphi_K(C)$를 $\varphi_{K'}(C')$으로, hyperelliptic인 경우에는 branch point들까지 보존하며 옮긴다. 이는 isomorphism $\psi:C\rightarrow C'$으로 들어올려지고, $\varphi_K(C)$는 $\mathbb{P}(V^\ast)$를 생성하므로 $\phi=c\psi_\ast$인 상수 $c\in\mathbb{C}^\times$이 존재한다. $\psi_\ast^{-1}\circ\phi$를 생각하면, $J(C)$에서 $c$를 곱하는 것이 $(J(C),H)$의 automorphism일 때 $c=\pm1$임을 보이면 된다. 

[명제 6](#prop6){: data-lid="wxi3l" }에 의하여 $T(x)=cx+w$가 $\Theta$를 보존하는 $w$가 존재한다. $T$의 미분은 scalar이므로 $\mathcal{G}\circ T=\mathcal{G}$이고, 따라서 $T$는 $\mathcal{G}$의 일반적인 fiber 위에 monodromy와 교환하는 permutation으로 작용한다. $\Theta$에서 $C^{(g-1)}_\circ$의 complement는 codimension이 $2$ 이상이므로 일반적인 fiber는 $C^{(g-1)}_\circ$에 포함된다. 또 connected complex manifold에서 진부분인 closed analytic subset을 제거해도 $\pi_1$의 원소들은 모두 남은 부분의 loop로 나타나므로, monodromy group은 $\mathbb{P}(V)$의 어떤 nonempty Zariski open subset 위에서 계산하여도 같다. $C$가 hyperelliptic이 아니면, [보조정리 17](#lem17){: data-lid="y348h" }에 의하여 이 fiber는 $\operatorname{div}\omega$의 $g-1$개의 점으로 이루어진 subset들 전체이고 monodromy group은 symmetric group이다. $T(D)$는 $D$의 stabilizer에 의하여 보존되는 $g-1$개의 점의 집합이므로 $D$이거나 $D'$이다. $C$가 hyperelliptic이면 fiber는 $\operatorname{div}f$의 서로 다른 $g-1$개의 점마다 $F$의 두 preimage 중 하나를 고르는 방법들이고, monodromy group은 각각의 점에서의 선택을 따로 바꾸는 원소들과 점들의 permutation들을 유도하는 원소들을 포함한다. 전자는 $\operatorname{div}f$의 점 하나를 어떤 $\beta_j$의 둘레로 한 바퀴 돌리고 나머지 점들을 고정하여 얻는다. 이들과 교환하는 $T$는 어떤 선택도 바꾸지 않거나 모두 바꾸므로 역시 $T(D)=D$이거나 $T(D)=\iota(D)=D'$이다. $A(D)+A(D')=A(K)=2\kappa$이므로 $D\mapsto D'$은 $\Theta$에서 $x\mapsto-x$이다. 그럼 $T(x)=x$이거나 $T(x)=-x$인 것이 $\Theta$의 nonempty open subset에서 성립하고, 그 점에서 미분하면 $g\geq2$이므로 $c=\pm1$이다. 

$\psi\in\Aut(C)$가 $V^\ast$에 $\pm1$로 작용하면 $\varphi_K\circ\psi=\varphi_K$이다. $C$가 hyperelliptic이 아니면 이로부터 $\psi=\id$이고, 따라서 $\Aut(C)\rightarrow\Aut(J(C),H)$는 단사이며 그 image는 $-1$을 포함하지 않는다. $C$가 hyperelliptic이면 $\psi\in\{\id,\iota\}$이고, $C/\iota\cong\mathbb{P}^1$ 위에는 $0$이 아닌 holomorphic 1-form이 없으므로 $\iota$는 $V$에 $-1$로 작용한다. 
:::

## Period map의 미분

$\operatorname{Teich}_g$ 위에서는 marking이 $H_1(C;\mathbb{Z})$의 basis를 고정한다. 즉 $\overline{S}$에서 $a_i,b_i$를 고르면, 점 $[C,f]$에 $f(a_i),f(b_i)$에 대한 period matrix를 대응시키는 map

$$\mathcal{P}:\operatorname{Teich}_g\rightarrow\mathbb{H}_g$$

를 얻는다. 이를 *period map*이라 부른다. $g=1$이면 $\operatorname{Teich}_1=\operatorname{Teich}_{1,1}$로 두며, $\mathcal{P}$는 [§Teichmüller 공간, ⁋예시 18](/ko/math/moduli_of_curves/teichmuller_spaces#ex18){: data-lid="774gg" }의 $\operatorname{Teich}_{1,1}\cong\mathbb{H}$이다. $\mathbb{H}_g$는 symmetric matrix들의 공간의 open subset이므로, 그 tangent space를 $\omega_i\omega_j\mapsto\dot{\tau}_{ij}$를 통해 $(\Sym^2V)^\ast$와 동일시하자. 한편 $\operatorname{Teich}_g$의 $[C,f]$에서의 tangent space는 $H^1(C,\mathcal{T}_C)=H^0(C,\omega_C^{\otimes2})^\ast$이다. ([§Teichmüller 공간, ⁋명제 17](/ko/math/moduli_of_curves/teichmuller_spaces#prop17){: data-lid="xjlox" })

::: 정리 19 (Rauch)
$\mathcal{P}$는 holomorphic이다. Beltrami coefficient의 일차 변화 $\dot{\mu}$에 대한 $\tau$의 변화는

$$\dot{\tau}_{ij}=\int_C\dot{\mu}\omega_i\omega_j\dd{z}\wedge\dd{\bar{z}}=-2i\langle\dot{\mu},\omega_i\omega_j\rangle$$

이고, 따라서 $\mathcal{P}$의 미분은 곱 $m:\Sym^2H^0(C,\omega_C)\rightarrow H^0(C,\omega_C^{\otimes2})$의 dual의 $-2i$배이다. 여기에서 적분 안의 $\omega_i$는 $\omega_i=\omega_i(z)\dd{z}$의 계수를 뜻한다. 
:::
::: 증명
Universal family $\pi:\mathcal{C}\rightarrow\operatorname{Teich}_g$의 모든 fiber에서 $h^0(\mathcal{C}_t,\omega_{\mathcal{C}_t})=g$이므로 $\pi_\ast\omega_\pi$는 vector bundle이다. ([§Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="on7jg" }와 같은 결과가 complex manifold 위의 family에 대해서도 성립한다.) 그 holomorphic section을 local하게 상수인 homology class에서 적분한 것은 좌표 조각 위의 적분들의 합이므로 holomorphic function이다. $a$-주기들의 행렬의 역행렬을 곱하여 normalize하면, $\omega_i$들과 $\tau$도 holomorphic하게 변한다. 

$0\in B\subseteq\mathbb{C}$ 위의 marked family와 [§Teichmüller 공간, ⁋명제 16](/ko/math/moduli_of_curves/teichmuller_spaces#prop16){: data-lid="thm7t" }의 trivialization $F_b:C\rightarrow\mathcal{C}_b$를 택하고, $\mathcal{C}_b$의 normalized basis를 $\omega_i^b$라 하자. $F_b^\ast\omega_j^b$는 $C$ 위의 closed 1-form이고 $\omega_j^0$과 같은 $a$-주기를 가지므로 [명제 1](#prop1){: data-lid="attur" }에 의하여

$$\int_C\omega_i\wedge F_b^\ast\omega_j^b=\sum_k\bigl(\delta_{ik}\tau_{jk}(b)-\tau_{ik}(0)\delta_{jk}\bigr)=\tau_{ij}(b)-\tau_{ij}(0)$$

이다. $\mathcal{C}_b$의 좌표 $w$에 대하여 $\dd(w\circ F_b)$는 $\dd{z}+\mu_b\dd{\bar{z}}$의 함수배이므로, $F_b^\ast\omega_j^b=h_j^b(\dd{z}+\mu_b\dd{\bar{z}})$이고 $h_j^0=\omega_j(z)$이다. 그럼 좌변은 $\int_C\omega_i(z)h_j^b\mu_b\dd{z}\wedge\dd{\bar{z}}$이고, $\mu_0=0$이므로 $b=0$에서 미분하면 첫째 등식을 얻는다. 둘째 등식은 $\dd{z}\wedge\dd{\bar{z}}=-2i\cdot\frac{i}{2}\dd{z}\wedge\dd{\bar{z}}$에서 나온다. 
:::

$g=1$, $\tau=i$이면 [§Teichmüller 공간, ⁋예시 18](/ko/math/moduli_of_curves/teichmuller_spaces#ex18){: data-lid="lyube" }에서 $\partial/\partial\tau$에 대하여 $\langle\dot{\mu},\dd{z}^2\rangle=\frac{i}{2}$이므로 위의 식은 $\dot{\tau}=-2i\cdot\frac{i}{2}=1$을 주며, 이는 옳다. 이제 $\mathcal{P}$의 미분이 단사인 것은 $m$이 전사인 것과 같다. 

::: 정리 20 (Noether)
$C$가 hyperelliptic이 아니면 $m:\Sym^2H^0(C,\omega_C)\rightarrow H^0(C,\omega_C^{\otimes2})$는 전사이다. 
:::
::: 증명
$g\geq3$이다. [보조정리 17](#lem17){: data-lid="m18p3" }을 만족하는 일반적인 $\omega_0$을 택하고 $\operatorname{div}\omega_0=p_1+\cdots+p_{2g-2}$, $E=p_1+\cdots+p_{g-2}$라 하자. 이 가운데 임의의 $g-1$개의 점이 일차독립이므로 $h^0(K-E)=2$이다. $H^0(C,\omega_C(-E))$의 basis를 $s_1,s_2$라 하면 $s_1,s_2$는 $E$를 제외하면 공통의 zero를 갖지 않는다. 만일 $q$가 $\lvert K-E\rvert$의 base point라면 $\omega_0$의 divisor에서 $E$를 뺀 것에 $q$가 속하므로 $j\geq g-1$에 대하여 $q=p_j$인데, $p_1,\ldots,p_{g-2},p_j$가 일차독립이므로 $h^0(K-E-p_j)=1$이 되어 모순이기 때문이다. 

$\eta_1,\eta_2\in V$가 $s_1\eta_1+s_2\eta_2=0$을 만족하면, 유리형함수 $h=\eta_2/s_1=-\eta_1/s_2$는 $E$ 이하의 pole만을 가지므로 $H^0(C,\mathcal{O}_C(E))$에 속한다. Riemann–Roch 정리에 의하여 $h^0(E)=h^0(K-E)+(g-2)+1-g=1$이므로, $(\eta_1,\eta_2)\mapsto s_1\eta_1+s_2\eta_2$의 kernel은 $1$차원이고 image는 $2g-1$차원이다. 이 image는 $E$에서 vanish하는 $H^0(C,\omega_C^{\otimes2})$의 원소들의 공간 $H^0(C,\omega_C^{\otimes2}(-E))$에 포함되고, 그 차원은 $(4g-4)-(g-2)+1-g=2g-1$이므로 둘은 같다. 따라서 $m$의 image는 $H^0(C,\omega_C^{\otimes2}(-E))$를 포함한다. $p_1,\ldots,p_{g-2}$가 일차독립이므로 $\eta_i(p_j)=0$ $(j\neq i)$, $\eta_i(p_i)\neq0$인 $\eta_1,\ldots,\eta_{g-2}\in V$가 존재하고, $m$의 image에 속하는 $\eta_i^2$들은 $p_1,\ldots,p_{g-2}$에서의 값의 공간을 생성한다. 그러므로 $m$은 전사이다. 
:::

::: 따름정리 21
$g\geq2$라 하고 $[C,f]\in\operatorname{Teich}_g$라 하자. 

1. $g=2$이거나 $C$가 hyperelliptic이 아니면 $\mathcal{P}$의 미분은 $[C,f]$에서 단사이다. 
2. $g\geq3$이고 $C$가 hyperelliptic이면, 이 미분의 kernel은 $H^1(C,\mathcal{T}_C)$의 $\iota$에 대한 anti-invariant subspace이고 그 차원은 $g-2$이다. Invariant subspace는 $\iota$가 연장되는 first-order deformation들의 공간이고, 그 위에서 이 미분은 단사이다. 
:::
::: 증명
첫째 결과에서 $C$가 hyperelliptic이 아닌 경우는 [정리 20](#thm20){: data-lid="a1yhm" }과 [정리 19](#thm19){: data-lid="o3uiv" }이다. $C$가 $\y^2=h(\x)$로 주어진 hyperelliptic curve라 하자. $V$는 $x^i\dd{x}/y$, $0\leq i\leq g-1$로 생성되므로 $m$의 image는 $f_0(x)(\dd{x}/y)^2$, $\deg f_0\leq2g-2$들의 공간이다. 이는 $H^0(C,\omega_C^{\otimes2})$의 $\iota$에 대한 invariant subspace이고 그 차원은 $2g-1$이다. ([§곡선의 family, ⁋예시 8](/ko/math/moduli_of_curves/families_of_curves#ex8){: data-lid="rgm8f" }) $g=2$이면 이는 $3g-3$과 같다. $g\geq3$이면 $\mathcal{P}$의 미분의 kernel은 $m$의 image의 annihilator이고, $\iota$는 pairing을 보존하므로 이는 $g-2$차원의 anti-invariant subspace이다. 
:::

[명제 18](#prop18){: data-lid="5j5z9" }에서 보았듯이 $\iota$는 $J(C)$에 $-1$로 작용하고, $-1\in\Sp_{2g}(\mathbb{Z})$는 $\mathbb{H}_g$ 위에 자명하게 작용한다. 따라서 $\iota$에 해당하는 $\varphi\in\operatorname{Mod}_g$에 대하여 $\mathcal{P}(\varphi\cdot x)=\mathcal{P}(x)$이다. $\varphi$는 $[C,f]$를 고정하고 order가 $2$이므로, 그 근방에서 $\varphi(u,v)=(u,-v)$인 좌표 $u\in\mathbb{C}^{2g-1}$, $v\in\mathbb{C}^{g-2}$를 택할 수 있고, $v=0$이 hyperelliptic curve들의 locus이다. 즉 $\mathcal{P}(u,v)=\mathcal{P}(u,-v)$이고, [따름정리 21](#cor21){: data-lid="byx2d" }의 kernel은 이로부터 나오는 것이다. 

$\mathcal{P}$는 $\operatorname{Mod}_g\rightarrow\Sp_{2g}(\mathbb{Z})$와 양립하므로 moduli space 사이의 morphism

$$t:\mathcal{M}_g\rightarrow\mathcal{A}_g;\qquad C\mapsto(J(C),H)$$

를 정의한다. 위의 결과들을 $t$에 대한 것으로 정리하면 다음과 같다. 

::: 명제 22
$g\geq2$라 하자. $t$는 isomorphism class들 위에서 단사이다. $g\geq3$이면 stack의 morphism $t:\mathcal{M}_g\rightarrow\mathcal{A}_g$는 hyperelliptic curve에 해당하는 점들의 바깥에서 unramified이지만, 이 점들에서는 unramified가 아니고 따라서 immersion이 아니다. 이 경우 $\mathcal{M}_g$에서 hyperelliptic locus를 제외하더라도 $t$는 immersion이 아니다. 
:::
::: 증명
첫째 주장은 [정리 16](#thm16){: data-lid="5bhiz" }이다. $\operatorname{Teich}_g\rightarrow\mathcal{M}_g$와 $\mathbb{H}_g\rightarrow\mathcal{A}_g$는 étale이므로 $t$가 $C$에서 unramified인 것은 $\mathcal{P}$의 미분이 단사인 것이고, 둘째 주장은 [따름정리 21](#cor21){: data-lid="t9jy2" }에서 나온다. Immersion은 monomorphism이므로, stack의 morphism으로서 automorphism group들 사이의 isomorphism을 유도해야 한다. $C$가 hyperelliptic이 아니면 [명제 18](#prop18){: data-lid="9d4y8" }에 의하여 $-1\in\Aut(J(C),H)$는 $\Aut(C)$에서 오지 않으므로 $t$는 monomorphism이 아니다. 
:::

$C$가 hyperelliptic이 아니면 $\Aut(J(C),H)/\Aut(C)$의 order가 $2$이므로, $t$는 stack으로서는 그 image 위에서 generic degree가 $2$인 morphism이다. Coarse moduli space 사이의 map $M_g\rightarrow A_g$는 단사이고 이러한 차이는 보이지 않는다. Oort와 Steenbrink에 의하여 $\mathbb{C}$ 위에서 이는 immersion이라는 것이 알려져 있다. 

차원을 비교하면 $g\geq2$일 때 $\dim\mathcal{A}_g-\dim\mathcal{M}_g=\frac{g(g+1)}{2}-(3g-3)=\frac{(g-2)(g-3)}{2}$이다. $g=2,3$이면 이는 $0$이고, [따름정리 21](#cor21){: data-lid="lqmw7" }에 의하여 $\mathcal{P}$는 일반적인 점에서 local isomorphism이므로 Jacobian들이 $\mathcal{A}_g$에서 nonempty open subset을 포함한다. 그러나 [예시 11](#ex11){: data-lid="y9kzm" }에 의하여 모든 principally polarized abelian variety가 Jacobian인 것은 아니다. $g\geq4$이면 Jacobian들은 codimension이 $1$ 이상인 locus를 이루고, 가령 $g=4$이면 이는 $10$차원인 $\mathcal{A}_4$ 안의 $9$차원의 locus이다. 이 locus를 $\tau$에 대한 조건으로 나타내는 것이 Schottky problem이다. 

---

**참고문헌**

**[ACGH]** E. Arbarello, M. Cornalba, P. A. Griffiths and J. Harris, *Geometry of algebraic curves*, Vol. I, Grundlehren der mathematischen Wissenschaften 267, Springer, 1985.  
**[And]** A. Andreotti, *On a theorem of Torelli*, American Journal of Mathematics 80 (1958), 801–828.  
**[GH]** P. Griffiths and J. Harris, *Principles of algebraic geometry*, Wiley, 1978.  
**[OS]** F. Oort and J. Steenbrink, *The local Torelli problem for algebraic curves*, in *Journées de géométrie algébrique d'Angers*, Sijthoff & Noordhoff, 1980, 157–204.  
