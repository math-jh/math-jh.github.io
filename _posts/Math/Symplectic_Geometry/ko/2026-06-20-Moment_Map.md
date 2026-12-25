---
title: "운동량 사상"
description: "사교다양체 위의 기본 벡터장과 해밀턴 작용, 운동량 사상을 정의하고, 그 기본 성질과 예시를 다룬다. 끝으로 아티야-기유맹-스턴버그 볼록성 정리를 서술하여 토릭 기하로의 다리를 놓는다."
excerpt: "해밀턴 작용과 운동량 사상, 그리고 아티야-기유맹-스턴버그 볼록성 정리"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/moment_map
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2026-06-20
weight: 5

published: false

---

[§사교다양체, ⁋정의 6](/ko/math/symplectic_geometry/symplectic_manifold#def6){: data-lid="7vtlx" }에서 우리는 함수 $H\in C^\infty(M)$마다 nondegeneracy를 이용해 Hamiltonian 벡터장 $X_H$를 정의하였다. 이제 우리는 함수 하나가 아니라 Lie group $G$가 symplectic manifold $(M,\omega)$에 symplectomorphism으로 작용하는 상황을 생각한다. 이때 $G$의 Lie algebra $\mathfrak{g}$의 각 원소 $X$는 $M$ 위의 벡터장 $X_M$을 낳으며, 좋은 경우에는 이 $X_M$이 어떤 함수의 Hamiltonian 벡터장이 된다. 이 함수들을 $\mathfrak{g}$에 대해 한꺼번에 모은 것이 *운동량 사상<sub>moment map</sub>* $\mu:M\rightarrow\mathfrak{g}^\ast$이다.

운동량 사상은 고전역학에서 대칭성으로부터 보존량을 얻는 Noether 정리의 기하학적 형태이다. 회전 대칭이 각운동량을, 평행이동 대칭이 선운동량을 보존시키듯, group action의 각 일매개변수 subgroup은 보존되는 함수 하나를 준다. 더 나아가 운동량 사상은 Marsden-Weinstein reduction의 출발점이며, torus action의 경우 그 image가 convex 다면체가 되어 toric 기하와 Delzant 대응으로 이어진다. 우리는 먼저 fundamental vector field와 Hamiltonian action을 정의하고, 운동량 사상의 기본 성질과 표준적인 예시들을 살펴본 뒤, 끝으로 Atiyah-Guillemin-Sternberg convexity theorem을 서술한다.

## Fundamental 벡터장

Lie group $G$가 manifold $M$ 위에 왼쪽에서 매끄럽게 작용한다는 것은, smooth morphism $\psi:G\times M\rightarrow M$이 주어져 $\psi(e,p)=p$이고 $\psi(g,\psi(h,p))=\psi(gh,p)$가 성립하는 것이다. 우리는 $\psi(g,p)$를 간단히 $g\cdot p$로 적고, 고정된 $g$에 대한 morphism $p\mapsto g\cdot p$를 $\psi_g:M\rightarrow M$으로 적는다. 각 $\psi_g$는 diffeomorphism이다.

이 action으로부터 $\mathfrak{g}$의 각 원소는 $M$ 위의 벡터장을 얻는다. $X\in\mathfrak{g}$에 대하여 [\[리 이론\] §리 군, ⁋정의 16](/ko/math/lie_theory/Lie_groups#def16){: data-lid="g4z02" }의 exponential map이 일매개변수 subgroup $t\mapsto\exp(tX)$을 주므로, 이를 작용시켜 각 점 $p$를 지나는 곡선 $t\mapsto\exp(tX)\cdot p$를 얻는다.

::: 정의 1
Lie group $G$가 manifold $M$에 작용할 때, $X\in\mathfrak{g}$의 *fundamental vector field<sub>기본 벡터장</sub>* $X_M$을

$$X_M(p)=\left.\frac{d}{\dd{t}}\right\vert_{t=0}\bigl(\exp(tX)\cdot p\bigr)$$

으로 정의한다.
:::

즉 $X_M$은 일매개변수 subgroup $\exp(tX)$의 흐름이 $M$ 위에 만드는 속도장이며, $X_M$의 흐름은 정확히 $\psi_{\exp(tX)}$이다. 대응 $X\mapsto X_M$은 선형이며, Lie bracket을 보존하는지의 여부는 부호의 관례에 따라 달라진다. 우리의 정의에서는 $[X,Y]_M=-[X_M,Y_M]$이 성립하여 부호 하나를 동반하는 Lie algebra 반준동형이 되는데, 이는 본문에서 직접 쓰이지 않으므로 [참고 5](#rmk5){: data-lid="sqzai" }로 미룬다.

이제 $M$이 symplectic manifold이고 $G$가 symplectomorphism으로 작용하는 경우, 즉 모든 $g\in G$에 대해 $\psi_g^\ast\omega=\omega$인 경우를 생각하자. 이를 $X$ 방향으로 미분하면 $\mathcal{L}_{X_M}\omega=0$을 얻는다. [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="diiqu" }의 Cartan 공식과 $\dd{\omega}=0$에 의하여

$$0=\mathcal{L}_{X_M}\omega=\dd{(\iota_{X_M}\omega)}+\iota_{X_M}(\dd{\omega})=\dd{(\iota_{X_M}\omega)}$$

이므로, $1$-form $\iota_{X_M}\omega$은 항상 closed이다. 만일 이것이 단지 closed일 뿐 아니라 exact라면, 즉 어떤 함수 $\mu^X$에 대해 $\iota_{X_M}\omega=\dd{\mu}^X$이라면 $X_M$은 $\mu^X$의 Hamiltonian 벡터장이 된다. Hamiltonian action은 이러한 $\mu^X$들을 $X$에 대해 선형이고 정합적으로 택할 수 있을 때를 가리킨다.

## Hamiltonian 작용과 운동량 사상

::: 정의 2
Symplectic manifold $(M,\omega)$ 위의 symplectomorphism에 의한 $G$-action이 *Hamiltonian action<sub>해밀턴 작용</sub>*이라는 것은, smooth morphism

$$\mu:M\rightarrow\mathfrak{g}^\ast$$

이 존재하여 다음 두 조건을 만족하는 것이다. 여기서 $X\in\mathfrak{g}$에 대해 함수 $\mu^X:M\rightarrow\mathbb{R}$을 $\mu^X(p)=\langle\mu(p),X\rangle$로, 즉 $\mu(p)\in\mathfrak{g}^\ast$를 $X$에서 평가한 값으로 정의한다.

1. 모든 $X\in\mathfrak{g}$에 대하여 $\dd{\mu}^X=\iota_{X_M}\omega$가 성립한다.
2. $\mu$는 $\Ad^\ast$-*equivariant*이다. 즉 $G$의 $M$ 위의 action과 $\mathfrak{g}^\ast$ 위의 coadjoint action에 대하여 $\mu(g\cdot p)=\Ad_g^\ast\bigl(\mu(p)\bigr)$이다.

이때 $\mu$를 action의 *운동량 사상<sub>moment map</sub>*이라 부르고, $(M,\omega,G,\mu)$를 *Hamiltonian $G$-공간*이라 부른다.
:::

여기서 $\mathfrak{g}^\ast$ 위의 *coadjoint action* $\Ad^\ast$는 [\[리 이론\] §리 군, ⁋정의 19](/ko/math/lie_theory/Lie_groups#def19){: data-lid="zfq1k" }의 adjoint action의 dual로 정의된다. 즉 $\xi\in\mathfrak{g}^\ast$, $X\in\mathfrak{g}$에 대하여 $\langle\Ad_g^\ast\xi,X\rangle=\langle\xi,\Ad_{g^{-1}}X\rangle$이다. 역원 $g^{-1}$이 들어가는 것은 $g\mapsto\Ad_g^\ast$가 left action이 되도록 하기 위함이다.

조건 1은 정의 2 직전의 관찰을 정합적으로 만든 것이다. 각 $X$마다 $X_M$의 Hamiltonian function $\mu^X$를 주되, 그 함수가 $X$에 선형으로 의존하도록 $\mathfrak{g}^\ast$-값 morphism 하나로 묶은 것이다. $\mu^X$가 $X$에 선형임은 $\mu(p)$가 $\mathfrak{g}^\ast$의 원소라는 데에 이미 담겨 있다. 조건 2는 운동량 사상이 group의 대칭성과 양립함을 요구한다. $G$가 connected이면, 아래 [명제 4](#prop4){: data-lid="rebgy" }의 2번에서 보듯 이는 조건 1을 만족하는 $\mu$에 대하여 $X\mapsto\mu^X$이 Lie algebra homomorphism이라는 조건과 동치이다.

운동량 사상의 가장 중요한 해석은 보존량이다. $G$-불변 함수 $H\in C^\infty(M)$, 즉 $H\circ\psi_g=H$인 함수를 Hamiltonian으로 갖는 흐름을 생각하면, $\mu$는 그 흐름을 따라 보존된다.

::: 명제 3 (Noether)
$(M,\omega,G,\mu)$가 Hamiltonian $G$-공간이고 $H\in C^\infty(M)$이 $G$-불변이라 하자. 그럼 $H$의 Hamiltonian 벡터장 $X_H$의 흐름을 따라 $\mu$는 일정하다. 즉 각 $X\in\mathfrak{g}$에 대해 $\mu^X$는 $X_H$를 따라 보존되는 양이다.
:::
::: 증명
$\mu^X$가 $X_H$를 따라 변화하는 율은 Poisson bracket ([§사교다양체, ⁋정의 7](/ko/math/symplectic_geometry/symplectic_manifold#def7){: data-lid="hjo0k" }) $X_H\mu^X=\{\mu^X,H\}$이다. $H$가 $G$-불변이므로 $X$ 방향으로 미분하면 $X_M H=0$, 즉 $\dd{H}(X_M)=0$이다. 한편 조건 1에 의하여 $\iota_{X_M}\omega=\dd{\mu}^X$이므로

$$\{\mu^X,H\}=-X_{\mu^X}H=-\dd{H}(X_{\mu^X})=-\dd{H}(X_M)=0$$

이다. 여기서 $X_{\mu^X}=X_M$은 조건 1과 Hamiltonian 벡터장의 유일성에서 온다. 따라서 $\mu^X$는 $X_H$의 흐름을 따라 일정하다.
:::

이것이 운동량 사상이라는 이름의 유래이다. 고전역학에서 공간의 회전 대칭은 각운동량을, 평행이동 대칭은 선운동량을 보존량으로 주는데, 운동량 사상은 이 보존량들을 group action 하나에 대해 한꺼번에 기술한다. 아래 [예시 9](#ex9){: data-lid="twr9x" }에서 보듯 cotangent bundle 위의 회전 action의 운동량 사상은 실제로 고전적인 각운동량과 일치한다.

조건 1을 만족하는 $\mu$가 존재하려면 모든 $X\in\mathfrak{g}$에 대하여 closed form $\iota_{X_M}\omega$의 class $[\iota_{X_M}\omega]\in H^1_{\mathrm{dR}}(M)$이 $0$이어야 한다. 거꾸로 이들이 모두 $0$이면, $\mathfrak{g}$의 basis $e_1,\ldots,e_d$마다 $\dd{\mu}^{e_i}=\iota_{(e_i)_M}\omega$인 함수를 택하고 이를 $X$에 대해 선형으로 확장하여 조건 1을 만족하는 $\mu$를 얻는다. 다음 명제는 이러한 $\mu$의 자유도와, $\mu$가 조건 2까지 만족하는지를 판정하는 방법을 정리한다.

::: 명제 4
$(M,\omega)$ 위의 connected Lie group $G$의 symplectic action에 대하여 다음이 성립한다.

1. 조건 1을 만족하는 $\mu:M\rightarrow\mathfrak{g}^\ast$이 존재한다면, 또 하나의 그러한 $\mu'$은 $\mu'=\mu+c$ ($c\in\mathfrak{g}^\ast$ 상수)의 꼴이다. 단 $M$이 connected라고 가정한다.
2. 조건 1을 만족하는 $\mu$가 조건 2 ($\Ad^\ast$-equivariance)도 만족할 필요충분조건은 morphism $X\mapsto\mu^X$이 Lie algebra homomorphism, 즉 $\{\mu^X,\mu^Y\}=\mu^{[X,Y]}$인 것이다.
:::
::: 증명
**1.** 두 morphism $\mu,\mu'$이 조건 1을 만족하면, 각 $X$에 대해 $\dd{(\mu'^X-\mu^X)}=\iota_{X_M}\omega-\iota_{X_M}\omega=0$이다. $M$이 connected이므로 $\mu'^X-\mu^X$은 상수이고, 이 상수를 $c(X)$라 하면 $X\mapsto c(X)$는 선형이므로 $c\in\mathfrak{g}^\ast$를 정의한다. 즉 $\mu'=\mu+c$이다.

**2.** 우선 $G$가 connected라는 가정 아래에서 $\Ad^\ast$-equivariance가 다음의 무한소 형태

$$X_M\mu^Y=-\langle\mu,[X,Y]\rangle=-\mu^{[X,Y]}\qquad\text{(모든 }X,Y\in\mathfrak{g}\text{에 대해)}$$

와 동치임을 보인다. $\mu$가 equivariant이면 $\mu^Y(\exp(tX)\cdot p)=\langle\mu(p),\Ad_{\exp(-tX)}Y\rangle$이고, 이를 $t=0$에서 미분하면 위의 식을 얻는다. 거꾸로 위의 식이 성립한다 하고, $p\in M$과 $X,Y\in\mathfrak{g}$를 고정하여 $Y_t=\Ad_{\exp(tX)}Y$라 하자. $\frac{d}{\dd{t}}Y_t=[X,Y_t]$이므로 점 $q=\exp(tX)\cdot p$에서

$$\frac{d}{\dd{t}}\mu^{Y_t}(\exp(tX)\cdot p)=(X_M\mu^{Y_t})(q)+\mu^{[X,Y_t]}(q)=0$$

이다. 따라서 $\langle\mu(\exp(X)\cdot p),\Ad_{\exp(X)}Y\rangle=\langle\mu(p),Y\rangle$이고, 이는 $g=\exp(X)$에 대하여 $\mu(g\cdot p)=\Ad_g^\ast\mu(p)$라는 것과 같다. 두 원소에 대해 이 식이 성립하면 그 곱에 대해서도 성립하고, connected Lie group의 모든 원소는 $\exp$의 image의 원소들의 유한 곱이므로 $\mu$는 equivariant이다.

좌변을 풀어 쓰면 $X_M\mu^Y=\dd{\mu}^Y(X_M)=\omega(Y_M,X_M)=\omega(X_{\mu^Y},X_{\mu^X})=\{\mu^Y,\mu^X\}=-\{\mu^X,\mu^Y\}$이다. 여기서 조건 1로부터 오는 $X_M=X_{\mu^X}$, $Y_M=X_{\mu^Y}$와 Poisson bracket의 정의, 그리고 $\omega$의 반대칭성을 사용하였다. 두 무한소 형태를 견주면 equivariance는 $\{\mu^X,\mu^Y\}=\mu^{[X,Y]}$과 동치이다.
:::

1번에 의하면 $M$이 connected일 때 조건 1만을 만족하는 $\mu$는 $\mathfrak{g}^\ast$의 상수만큼의 자유도를 갖는다. 조건 2까지 만족하는 두 운동량 사상의 차이 $c$는 모든 $g\in G$에 대하여 $\Ad_g^\ast c=c$를 만족해야 하고, 거꾸로 이러한 $c$를 운동량 사상에 더한 것은 다시 운동량 사상이다. $\Ad_{\exp(tX)}^\ast c=c$를 $t=0$에서 미분하면 $c$는 $[\mathfrak{g},\mathfrak{g}]$ 위에서 $0$이므로, $G$가 가령 semisimple이어서 $[\mathfrak{g},\mathfrak{g}]=\mathfrak{g}$인 경우에는 $c=0$이고 운동량 사상은 유일하다. 반면 $G$가 abelian이면 $\Ad^\ast$가 자명하므로 임의의 상수를 더할 수 있다.

$G$가 compact이면 조건 1을 만족하는 $\mu$로부터 조건 2까지 만족하는 것을 언제나 얻을 수 있다. $G$ 위의 total measure가 $1$인 Haar measure $\dd{g}$에 대하여

$$\bar{\mu}(p)=\int_G\Ad_g^\ast\bigl(\mu(g^{-1}\cdot p)\bigr)\dd{g}$$

라 하자. $g\exp(t\Ad_{g^{-1}}X)=\exp(tX)g$이므로 $\Ad_{g^{-1}}X$의 fundamental vector field는 $X_M$을 $\psi_{g^{-1}}$로 옮긴 것이고, $\psi_{g^{-1}}$이 $\omega$를 보존하므로 함수 $p\mapsto\langle\Ad_g^\ast\mu(g^{-1}\cdot p),X\rangle=\mu^{\Ad_{g^{-1}}X}(g^{-1}\cdot p)$의 미분은 $\psi_{g^{-1}}^\ast(\iota_{(\Ad_{g^{-1}}X)_M}\omega)=\iota_{X_M}\omega$이다. 이를 $g$에 대해 적분하면 $\bar{\mu}$는 조건 1을 만족한다. 또 $h\in G$에 대하여 $g=hk$로 치환하면

$$\bar{\mu}(h\cdot p)=\int_G\Ad_{hk}^\ast\bigl(\mu(k^{-1}\cdot p)\bigr)\dd{k}=\Ad_h^\ast\bar{\mu}(p)$$

이므로 $\bar{\mu}$는 조건 2도 만족한다. $M$이 connected이면 1번에 의해 $\bar{\mu}$는 $\mu$에 상수를 더한 것이다.

[명제 4](#prop4){: data-lid="hk8ch" }의 2번은 또한 운동량 사상이 Poisson bracket과 Lie bracket을 잇는 준동형을 준다는 점을 보여 주며, 이는 Hamiltonian action을 Poisson algebra의 언어로 재서술하는 출발점이 된다.

::: 참고 5
Fundamental vector field의 대응 $X\mapsto X_M$에서 부호 하나가 나타나는 것은 left action의 결합법칙 $\psi_g\circ\psi_h=\psi_{gh}$ 때문이다. 일매개변수 subgroup의 흐름을 합성하는 순서가 group과 vector field에서 반대로 작용하여 $[X,Y]_M=-[X_M,Y_M]$이 된다. 문헌에 따라서는 처음부터 $X_M$을 $-\frac{d}{\dd{t}}\bigr\vert_{0}\exp(tX)\cdot p$로 정의하거나 right action을 써서 준동형이 되게 하며, 이에 맞추어 운동량 사상의 정의 조건 1의 부호를 $\dd{\mu}^X=-\iota_{X_M}\omega$로 바꾸기도 한다. 우리는 **[CdS]**를 따라 위의 관례를 택하였다. 관례를 바꾸면 운동량 사상의 image는 많아야 부호만큼, 즉 $\mu(M)$에서 $-\mu(M)$으로 바뀌고, 그 볼록성은 변하지 않는다.
:::

운동량 사상은 group의 곱에 대해 자연스럽게 행동한다. 두 Hamiltonian 공간의 곱은 다시 Hamiltonian 공간이며, 그 운동량 사상은 성분별로 주어진다.

::: 명제 6
$(M_1,\omega_1,G_1,\mu_1)$과 $(M_2,\omega_2,G_2,\mu_2)$가 Hamiltonian 공간이면, 곱 $G_1\times G_2$의 곱 manifold $(M_1\times M_2,\pi_1^\ast\omega_1+\pi_2^\ast\omega_2)$ 위의 action은 Hamiltonian이며, 그 운동량 사상은

$$\mu(p_1,p_2)=\bigl(\mu_1(p_1),\mu_2(p_2)\bigr)\in\mathfrak{g}_1^\ast\oplus\mathfrak{g}_2^\ast=(\mathfrak{g}_1\oplus\mathfrak{g}_2)^\ast$$

이다.
:::
::: 증명
$G_1\times G_2$의 Lie algebra는 $\mathfrak{g}_1\oplus\mathfrak{g}_2$이고, $(X_1,X_2)\in\mathfrak{g}_1\oplus\mathfrak{g}_2$의 fundamental vector field는 곱 manifold 위에서 $(X_1)_{M_1}\oplus(X_2)_{M_2}$이다. 곱 symplectic form을 $\omega=\pi_1^\ast\omega_1+\pi_2^\ast\omega_2$라 하면, $\iota_{(X_1)_{M_1}\oplus(X_2)_{M_2}}\omega=\pi_1^\ast(\iota_{(X_1)_{M_1}}\omega_1)+\pi_2^\ast(\iota_{(X_2)_{M_2}}\omega_2)$이다. 한편 위에서 정의한 $\mu$에 대해 $\mu^{(X_1,X_2)}=\mu_1^{X_1}\circ\pi_1+\mu_2^{X_2}\circ\pi_2$이므로

$$\dd{\mu}^{(X_1,X_2)}=\pi_1^\ast(\dd{\mu_1}^{X_1})+\pi_2^\ast(\dd{\mu_2}^{X_2})=\pi_1^\ast(\iota_{(X_1)_{M_1}}\omega_1)+\pi_2^\ast(\iota_{(X_2)_{M_2}}\omega_2)$$

이 되어 조건 1이 성립한다. Equivariance는 각 성분에서 따로 성립하므로 곱에서도 성립한다.
:::

## 예시

가장 기본적인 예시는 $S^2$ 위의 회전이다. 이 예시는 운동량 사상이 height 함수라는 점에서 볼록성 정리의 원형이 된다.

::: 예시 7
반지름 $1$의 구면 $S^2\subseteq\mathbb{R}^3$에 원기둥좌표 $(\theta,h)$를 주자. 여기서 $h\in[-1,1]$은 height이고 $\theta\in[0,2\pi)$는 $z$축 둘레의 각이며, 점은 $(\sqrt{1-h^2}\cos\theta,\sqrt{1-h^2}\sin\theta,h)$이다. Area form은 이 좌표에서 $\omega=\dd{\theta}\wedge \dd{h}$로 적힌다. $G=S^1$이 $z$축 둘레의 회전 $\theta\mapsto\theta+t$로 작용하면 이는 $\omega$를 보존한다.

$S^1$의 Lie algebra $\mathfrak{g}=\mathbb{R}$의 표준 generator $X=1$의 fundamental vector field는 $X_{S^2}=\partial_\theta$이다. 그럼 $\iota_{\partial_\theta}\omega=\iota_{\partial_\theta}(\dd{\theta}\wedge \dd{h})=\dd{h}$이므로, $\mathfrak{g}^\ast\cong\mathbb{R}$로 식별하여

$$\mu(\theta,h)=h$$

로 두면 $\dd{\mu}^X=\dd{h}=\iota_{X_{S^2}}\omega$가 성립한다. $S^1$이 abelian이므로 coadjoint action은 자명하고, $h$는 $z$축 둘레의 회전에 불변이므로 $\mu$는 equivariant이다. 따라서 운동량 사상은 곧 *height function*이며, 그 image $\mu(S^2)=[-1,1]$은 두 fixed point $h=\pm1$ (북극과 남극)의 image $\{-1,1\}$의 convex hull이다.

{% interactive Math/Symplectic_Geometry/Moment_Map-1 width="20em" alt="높이 h를 바꾸면 운동량 사상 μ의 fiber μ^{-1}(h)인 위도원이 구면 위에서 움직이고, h=±1에서는 fixed point인 극 하나로 줄어든다" %}
:::

다음 예시는 $\mathbb{C}^n$ 위의 표준 torus action으로, toric 기하의 출발점이다.

::: 예시 8
$\mathbb{C}^n$에 좌표 $z_j=x_j+iy_j$를 주고 symplectic form

$$\omega=\sum_{j=1}^n \dd{x_j}\wedge \dd{y_j}=\frac{i}{2}\sum_{j=1}^n \dd{z_j}\wedge \dd{\bar{z}_j}$$

을 주자. $T^n=(S^1)^n$이 성분별 회전

$$(t_1,\ldots,t_n)\cdot(z_1,\ldots,z_n)=(e^{2\pi it_1}z_1,\ldots,e^{2\pi it_n}z_n)$$

으로 작용하면 각 $\dd{z_j}\wedge\dd{\bar{z}_j}$에는 $e^{2\pi it_j}e^{-2\pi it_j}=1$이 곱해지므로 이 action은 $\omega$를 보존한다. $\mathfrak{t}=\mathbb{R}^n$의 $j$번째 표준 generator $X=e_j$의 fundamental vector field는 $2\pi(x_j\partial_{y_j}-y_j\partial_{x_j})$이고, $\iota_{X_{\mathbb{C}^n}}\omega=-2\pi(x_j\dd{x_j}+y_j\dd{y_j})=-\pi\dd{(x_j^2+y_j^2)}=-\pi\dd{\lvert z_j\rvert^2}$이다. 따라서 $\mathfrak{t}^\ast\cong\mathbb{R}^n$으로 식별하여

$$\mu(z_1,\ldots,z_n)=-\pi\bigl(\lvert z_1\rvert^2,\ldots,\lvert z_n\rvert^2\bigr)$$

로 두면 조건 1이 성립한다. 즉 운동량 사상의 각 성분은 정확히 $-\pi\lvert z_j\rvert^2$, 즉 상수배를 무시하면 *반지름 제곱의 음수*이다. $T^n$이 abelian이므로 coadjoint action은 자명하고, 각 성분 $-\pi\lvert z_j\rvert^2$은 $T^n$의 action에 불변이므로 $\mu$는 equivariant이다. 이 action의 image는 음의 사분면 전체

$$\mu(\mathbb{C}^n)=\mathbb{R}_{\leq0}^n=\{(a_1,\ldots,a_n)\mid a_j\leq0\}$$

이며, 이것이 affine toric manifold $\mathbb{C}^n$에 대응하는 운동량 다면체이다.
:::

$\mathbb{C}^{n+1}$ 위의 표준 torus action을 $\mathbb{CP}^n$으로 내리면 운동량 사상의 image가 유계인 단체가 된다. $S^{2n+1}\subseteq\mathbb{C}^{n+1}$ 위에서 $\sum_{j=0}^n\lvert z_j\rvert^2=1$이라는 제약을 가하고 대각 $S^1$로 나누면 $\mathbb{CP}^n$을 얻는다. 남은 $T^n=T^{n+1}/S^1$ action의 운동량 사상은 상수배를 무시하면 $\bigl(\lvert z_1\rvert^2,\ldots,\lvert z_n\rvert^2\bigr)$이고, 그 image는 단체 $\{a_j\geq0, \sum_j a_j\leq1\}$이다. 여기서 $\mathbb{CP}^n$의 symplectic form은 Fubini-Study form의 상수배이다. 이 절차는 다음 글에서 다룰 symplectic reduction의 한 사례이므로, symplectic form과 운동량 사상이 $\mathbb{CP}^n$으로 내려온다는 증명은 [§사교 축약, ⁋예시 6](/ko/math/symplectic_geometry/symplectic_reduction#ex6){: data-lid="r4wxg" }과 그 직후에서 준다.

{% diagram Math/Symplectic_Geometry/Moment_Map-2.svg width="25.25em" alt="C^2의 moment polytope(음의 사분면)와 CP^2의 moment polytope(삼각형): 꼭짓점의 fiber는 점, 변의 fiber는 S^1, 내부의 fiber는 T^2이다" %}

일반적으로 compact toric manifold는 그 운동량 다면체에 의해 완전히 결정되는데, 이것이 [정리 10](#thm10){: data-lid="hn8tz" } 뒤에서 언급할 Delzant 대응이다.

마지막으로 cotangent bundle 위의 action은 운동량 사상이 고전적 운동량과 일치하는 가장 직접적인 예시이다.

::: 예시 9
Manifold $Q$ 위에 Lie group $G$가 작용하면, 이를 cotangent bundle $T^\ast Q$로 들어 올린 *cotangent lift* action을 얻는다. $g\in G$의 $Q$ 위의 action을 $\phi_g:Q\rightarrow Q$라 하면, $T^\ast Q$ 위의 action은 $(\phi_{g^{-1}})^\ast$로 정의된다. 즉 $g\cdot(q,p)=(\phi_g(q),(\dd{\phi_{g^{-1}}})^\ast_{\phi_g(q)}p)$이다. 역원이 들어가는 것은 이것이 left action이 되게 하기 위함이다. 이 action은 [§사교다양체, ⁋예시 2](/ko/math/symplectic_geometry/symplectic_manifold#ex2){: data-lid="8e3u9" }의 tautological $1$-form $\lambda$를 보존한다. 실제로 projection $\pi:T^\ast Q\rightarrow Q$와 $T^\ast Q$ 위의 action $\psi_g$에 대하여 $\pi\circ\psi_g=\phi_g\circ\pi$이므로, $\xi\in T_{(q,p)}(T^\ast Q)$에 대하여

$$\lambda_{g\cdot(q,p)}(\dd{\psi_g}\xi)=p\bigl(\dd{\phi_{g^{-1}}}\dd{\pi}\dd{\psi_g}\xi\bigr)=p\bigl(\dd{\phi_{g^{-1}}}\dd{\phi_g}\dd{\pi}\xi\bigr)=p(\dd{\pi}\xi)=\lambda_{(q,p)}(\xi)$$

이다. 따라서 이 action은 $\omega=-\dd{\lambda}$ 또한 보존한다.

이 action은 항상 Hamiltonian이며, 운동량 사상은

$$\langle\mu(q,p),X\rangle=\lambda_{(q,p)}(X_{T^\ast Q})=p\bigl(X_Q(q)\bigr)$$

로 주어진다. 여기서 $X_Q$는 $Q$ 위의 fundamental vector field이다. $Q=\mathbb{R}^3$이고 $G=\mathrm{SO}(3)$이 회전으로 작용하는 경우, $X_Q(q)=v\times q$인 $v\in\mathbb{R}^3$을 통해 $X\in\mathfrak{so}(3)$을 $v$와 identify하고 표준 내적으로 $p$와 $\mathfrak{so}(3)^\ast$의 원소를 $\mathbb{R}^3$의 벡터로 보면, $p\cdot(v\times q)=v\cdot(q\times p)$이므로 이 운동량 사상은 정확히 고전역학의 각운동량 $\mu=q\times p$를 준다.
:::

위에서 준 $\mu$가 실제로 운동량 사상임은 $\lambda$가 이 action에 불변이라는 것에서 나온다. 간단히 $\tilde{X}=X_{T^\ast Q}$로 적으면 $\mathcal{L}_{\tilde{X}}\lambda=0$이므로, Cartan 공식과 $\omega=-\dd{\lambda}$로부터

$$\dd{\mu}^X=\dd{(\iota_{\tilde{X}}\lambda)}=\mathcal{L}_{\tilde{X}}\lambda-\iota_{\tilde{X}}\dd{\lambda}=\iota_{\tilde{X}}\omega$$

이고 조건 1이 성립한다. $\pi\circ\psi_g=\phi_g\circ\pi$로부터 $\dd{\pi}(\tilde{X})=X_Q$이므로 $\lambda_{(q,p)}(\tilde{X})=p(X_Q(q))$이다. 또 $\tilde{X}$의 $g\cdot(q,p)$에서의 값은 $\Ad_{g^{-1}}X$의 fundamental vector field의 $(q,p)$에서의 값을 $\dd{\psi_g}$로 옮긴 것이고 $\lambda$는 $\psi_g$에 불변이므로

$$\langle\mu(g\cdot(q,p)),X\rangle=\lambda_{(q,p)}\bigl((\Ad_{g^{-1}}X)_{T^\ast Q}\bigr)=\langle\mu(q,p),\Ad_{g^{-1}}X\rangle=\langle\Ad_g^\ast\mu(q,p),X\rangle$$

이고 조건 2가 성립한다.

## Atiyah-Guillemin-Sternberg 볼록성 정리

[예시 7](#ex7){: data-lid="2fjc6" }의 $S^2$와 [예시 8](#ex8){: data-lid="le9fm" } 뒤의 $\mathbb{CP}^n$에서 우리는 torus action의 운동량 사상의 image가 convex 집합, 그것도 fixed point들의 image의 convex hull로 나타나는 것을 보았다. 1982년 Atiyah와 Guillemin-Sternberg가 독립적으로 증명한 다음 정리는 이것이 일반적인 현상임을 말한다. 증명에서는 운동량 사상의 각 성분 $\mu^X$이 Morse-Bott 함수라는 것, 즉 그 critical point들의 집합이 submanifold를 이루고 Hessian이 그 normal 방향으로 nondegenerate라는 것과, 이 방향들에서 Hessian의 음의 eigenvalue의 개수가 짝수라는 것으로부터 운동량 사상의 fiber가 connected임을 얻어 이를 이용한다. 상당한 분량을 요하므로 우리는 이 정리를 증명 없이 받아들인다.

::: 정리 10 (Atiyah-Guillemin-Sternberg)
$(M,\omega)$가 compact connected symplectic manifold이고, torus $T$가 $M$ 위에 운동량 사상 $\mu:M\rightarrow\mathfrak{t}^\ast$을 갖는 Hamiltonian action을 한다고 하자. 그럼 $\mu$의 image $\mu(M)\subseteq\mathfrak{t}^\ast$은 convex 집합이며, 구체적으로 action의 fixed point set $M^T$의 image $\mu(M^T)$의 convex hull이다. 특히 $M^T$가 유한 개의 connected component를 가지므로 $\mu(M)$은 convex 다면체이다.
:::

이 정리의 image $\mu(M)$을 action의 *운동량 다면체<sub>moment polytope</sub>*라 부른다. Fixed point는 운동량 사상의 critical point이며, 운동량 다면체의 꼭짓점은 모두 $\mu(M^T)$에 속한다. 예시 7의 $S^2$에서 두 극점이 fixed point이고 그 image $\{-1,1\}$의 convex hull이 구간 $[-1,1]$인 것이 이 정리의 가장 단순한 사례이다.

볼록성 정리는 toric 기하와 직접 연결된다. $2n$차원 compact connected symplectic manifold에 $n$차원 torus $T$, 즉 최대 차원의 torus가 효과적으로 Hamiltonian action을 할 때 이를 *symplectic toric manifold<sub>사교 토릭 다양체</sub>*라 부르며, 이 경우 운동량 다면체는 각 꼭짓점에서 정확히 $n$개의 변이 만나고 그 변들의 방향벡터를 lattice $\{\xi\in\mathfrak{t}^\ast\mid\xi(\ker\exp)\subseteq\mathbb{Z}\}$의 $\mathbb{Z}$-basis로 택할 수 있는 매우 특별한 다면체 (*Delzant polytope*)가 된다. 여기서 $\exp:\mathfrak{t}\rightarrow T$는 exponential map이고, [예시 8](#ex8){: data-lid="h50w9" }의 $T^n$에서 이 lattice는 $\mathbb{Z}^n$이다. Delzant의 정리는 운동량 사상을 보존하는 equivariant symplectomorphism으로 옮겨지는 것들을 같은 것으로 볼 때 이러한 다면체와 symplectic toric manifold 사이에 일대일 대응이 성립함을, 즉 다면체가 manifold를 그 action과 함께 완전히 결정함을 말한다. 이로써 symplectic 기하의 한 부류 전체가 순전히 조합론적인 convex 다면체의 데이터로 번역된다.

::: 참고 11
볼록성은 작용하는 group이 abelian, 즉 torus라는 점에 결정적으로 의존한다. Nonabelian compact connected Lie group $G$가 compact connected symplectic manifold $M$에 Hamiltonian으로 작용할 때, 운동량 사상의 image $\mu(M)\subseteq\mathfrak{g}^\ast$ 자체가 convex일 필요는 없다. 대신 $G$의 maximal torus의 Lie algebra를 $\mathfrak{t}$라 하고 $\Ad$-invariant inner product를 통해 $\mathfrak{t}^\ast\subseteq\mathfrak{g}^\ast$로 보면, $\mathfrak{t}^\ast$에는 모든 coadjoint orbit과 정확히 한 점에서 만나는 closed convex cone인 *positive Weyl chamber* $\mathfrak{t}_+^\ast$이 있다. Kirwan은 $\mu(M)$과 $\mathfrak{t}_+^\ast$의 교집합 $\mu(M)\cap\mathfrak{t}_+^\ast$이 convex 다면체임을 보였다 (Kirwan convexity theorem). $M$ 위의 maximal torus의 action에 위의 정리를 적용하여 얻는 것은 $\mu(M)$을 $\mathfrak{t}^\ast$으로 projection한 image가 convex라는 것이므로, Kirwan의 결과는 이로부터 바로 얻어지지 않는다. Coadjoint action이 자명하지 않은 nonabelian 경우에는 equivariance가 본질적인 역할을 한다.
:::

---

**참고문헌**

**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[MS]** D. McDuff and D. Salamon, *Introduction to Symplectic Topology*, 3rd ed., Oxford University Press, 2017.  
**[Ati]** M. F. Atiyah, *Convexity and commuting Hamiltonians*, Bull. London Math. Soc. **14** (1982), 1–15.  
**[GS]** V. Guillemin and S. Sternberg, *Convexity properties of the moment mapping*, Invent. Math. **67** (1982), 491–513.  
**[Del]** T. Delzant, *Hamiltoniens périodiques et images convexes de l'application moment*, Bull. Soc. Math. France **116** (1988), 315–339.
