---
title: "Darboux 정리"
description: "다르부 정리를 푸앵카레 보조정리와 모저의 방법으로 증명한다. 사교다양체에서 국소적으로 표준 모델로 가는 사교동형사상이 존재함을 보이고, 그 대역적 일반화인 모저 안정성 정리를 다룬다."
excerpt: "모저의 방법으로 증명하는 다르부 정리와 모저 안정성 정리"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/darboux_theorem
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2026-06-20
weight: 4

published: false

---

[§사교다양체, ⁋참고 8](/ko/math/symplectic_geometry/symplectic_manifold#rmk8){: data-lid="nnb9d" }에서 우리는 임의의 symplectic manifold $(M,\omega)$가 각 점 근방에서 표준 model $(\mathbb{R}^{2n},\omega_0)$과 symplectomorphic하다는 *Darboux 정리*를 예고하였다. 이는 symplectic 기하가 리만 기하와 근본적으로 다른 지점이다. 리만 기하에서는 곡률이라는 국소 불변량이 존재하여, 두 리만 manifold가 국소적으로 isometric하려면 곡률 텐서가 일치해야 한다. 반면 symplectic 기하에는 이러한 국소 불변량이 전혀 없다. 모든 symplectic manifold는 같은 차원이라면 국소적으로 완전히 동일하게 생겼으며, symplectic 기하의 모든 비자명한 내용은 대역적인 차원에서 비로소 나타난다.

이 사실을 증명하는 현대적인 방법은 J. Moser가 1965년에 도입한 *Moser의 방법<sub>Moser's method</sub>*, 혹은 *Moser의 trick*이다. 그 핵심은 두 symplectic form을 직선으로 잇는 경로 $\omega_t$를 만든 뒤, 이 경로를 따라 form을 옮겨 주는 시간의존 벡터장을 nondegeneracy를 이용해 풀어내는 것이다. 이 방법은 Darboux 정리뿐 아니라 그 대역적 일반화인 Moser stability 정리까지 한꺼번에 준다. 우리는 먼저 증명에 필요한 Poincaré lemma의 정밀한 형태를 정리한 후, Moser의 방법을 전개하여 Darboux 정리를 증명하고, 끝으로 Moser stability 정리를 서술한다.

## Poincaré lemma

Moser의 방법은 $\omega-\omega_0$가 exact라는 사실, 즉 적당한 $1$-form $\alpha$에 대하여 $\omega-\omega_0=\dd{\alpha}$임을 필요로 한다. 한 점 근방의 작은 공으로 정의역을 제한하면 closed form은 언제나 exact가 되는데, 이것이 Poincaré lemma이다. ([\[대수적 위상수학\] §코호몰로지](/ko/math/algebraic_topology/cohomology){: data-lid="1pmho" }) 우리의 증명에서는 단순히 $\dd{\alpha}=\omega-\omega_0$인 $\alpha$가 존재한다는 것뿐 아니라, 그 $\alpha$를 중심점에서 사라지도록 택할 수 있다는 정밀한 형태가 필요하다. 이를 위해 명시적인 homotopy operator를 구성한다.

::: 보조정리 1
원점 $0$을 포함하는 볼록열린집합 $U\subseteq\mathbb{R}^m$ 위에서 정의된 closed $k$-form $\beta$ ($k\geq 1$)에 대하여, $U$ 위의 $(k-1)$-form $\alpha$가 존재하여 $\dd{\alpha}=\beta$를 만족한다. 더욱이 $\beta_0=0$이면, 즉 $\beta$가 원점에서 사라지면, 위의 $\alpha$를 $\alpha_0=0$이도록 택할 수 있다.
:::
::: 증명
$U$가 원점에 대해 볼록이므로, 각 $t\in[0,1]$에 대하여 scaling map $\psi_t(x)=tx$는 $U$를 $U$ 안으로 보낸다. $\psi_1=\id_U$이고 $\psi_0$은 상수사상 $x\mapsto 0$이다. Operator $h:\Omega^k(U)\rightarrow\Omega^{k-1}(U)$를 다음의 식

$$(h\beta)_x(v_1,\ldots,v_{k-1})=\int_0^1 t^{k-1}\beta_{tx}(x,v_1,\ldots,v_{k-1})\dd{t}$$

으로 정의하고, 이것이 chain homotopy 항등식

$$\dd{(h\beta)}+h(\dd{\beta})=\psi_1^\ast\beta-\psi_0^\ast\beta$$

를 만족함을 보이자. 벡터장 $V=\sum_i x_i\partial/\partial x_i$의 flow는 $\phi^s=\psi_{e^s}$이고 $\phi^{s+r}=\phi^r\circ\phi^s$이므로, [\[미분다양체\] §리 미분, ⁋정의 3](/ko/math/manifolds/Lie_derivative#def3){: data-lid="g8x6o" }에 의해 $(\phi^s)^\ast\beta$를 $s$에 대해 미분한 것은 $(\phi^s)^\ast\mathcal{L}_V\beta$이다. 따라서 $t=e^s$로 두고 [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="rxfj8" }의 Cartan 공식 $\mathcal{L}_V=\dd{\iota_V}+\iota_V d$를 적용하면, $0<t\leq 1$에서

$$\frac{d}{\dd{t}}\psi_t^\ast\beta=\frac{1}{t}\psi_t^\ast\mathcal{L}_V\beta=\dd{\left(\frac{1}{t}\psi_t^\ast\iota_V\beta\right)}+\frac{1}{t}\psi_t^\ast\iota_V(\dd{\beta})$$

이다. 그런데 $V_{tx}=tx$이고 $\dd{\psi_t}(v)=tv$이므로

$$\left(\frac{1}{t}\psi_t^\ast\iota_V\beta\right)_x(v_1,\ldots,v_{k-1})=\frac{1}{t}\beta_{tx}(tx,tv_1,\ldots,tv_{k-1})=t^{k-1}\beta_{tx}(x,v_1,\ldots,v_{k-1})$$

이고, $\dd{\beta}$에 대해서도 마찬가지이다. 위의 식을 $[\epsilon,1]$에서 적분한 뒤 $\epsilon\rightarrow 0$으로 보내면, 우변은 $\dd{(h\beta)}+h(\dd{\beta})$가 되고 좌변은 $\psi_1^\ast\beta-\psi_\epsilon^\ast\beta\rightarrow\psi_1^\ast\beta-\psi_0^\ast\beta$가 되어 원하는 항등식을 얻는다.

이제 $\beta$가 closed이므로 $\dd{\beta}=0$이고, $k\geq 1$이므로 $\psi_0^\ast\beta=0$이다. 따라서 $\alpha=h\beta$로 두면

$$\dd{\alpha}=\dd{(h\beta)}=\psi_1^\ast\beta=\beta$$

를 얻는다.

마지막으로 $\beta_0=0$인 경우를 보자. 위 적분식에서 $\alpha_x=(h\beta)_x$는 피적분함수 $t^{k-1}\beta_{tx}(x,-)$의 적분이다. $x=0$을 대입하면 모든 $t$에 대해 피적분함수가 $\beta_0(0,-)=0$이므로 $\alpha_0=0$이다.
:::

위 보조정리에서 구성한 $\alpha$는 단지 존재할 뿐 아니라 $\beta$에 선형적으로 의존하므로, 본문에서 $\beta=\omega-\omega_0$에 적용할 때 $\omega$와 $\omega_0$이 한 점에서 일치하면 $\beta$가 그 점에서 사라지고, 따라서 $\alpha$ 또한 그 점에서 사라지도록 택할 수 있다. 이 마지막 성질은 Moser의 방법에서 생성하는 벡터장이 중심점을 fixed point로 갖게 하여, 흐름이 그 점 근방에서 모든 $t\in[0,1]$에 대해 잘 정의되도록 보장하는 데 결정적이다.

## Moser의 방법과 Darboux 정리

이제 Darboux 정리를 서술하고, Moser의 방법으로 증명한다. 증명의 골격은 다음과 같다. 한 점 $p$에서 출발하여, 우선 $p$에서 $\omega$를 표준형으로 만드는 좌표를 잡아 두 form $\omega$와 상수계수 form $\omega_0$이 $p$에서 일치하도록 한다. 그 다음 이 둘을 직선으로 잇는 경로 $\omega_t$를 만들고, 이 경로 전체가 작은 근방에서 symplectic임을 확인한 뒤, $\omega_t$를 $\omega_0$으로 끌어오는 isotopy를 nondegeneracy를 통해 구성한다.

::: 정리 2 (Darboux)
$(M,\omega)$가 $2n$차원 symplectic manifold라 하자. 그럼 임의의 점 $p\in M$마다 $p$의 열린근방 $U$와 좌표사상 $\varphi:U\rightarrow\mathbb{R}^{2n}$이 존재하여 $\varphi(p)=0$이고

$$\varphi^\ast\omega_0=\omega\vert_U$$

가 성립한다. 여기서 $\omega_0=\sum_{i=1}^n \dd{x_i}\wedge \dd{y_i}$은 $\mathbb{R}^{2n}$의 canonical symplectic form이다. 즉 $U$에서 좌표 $(x_1,\ldots,x_n,y_1,\ldots,y_n)$을 적당히 택하면 $\omega=\sum_{i=1}^n \dd{x_i}\wedge \dd{y_i}$로 적힌다.
:::
::: 증명
문제가 국소적이므로, 우선 $p$ 근방의 임의의 coordinate system을 잡아 상황을 $\mathbb{R}^{2n}$의 원점 $0$ 근방에서의 문제로 옮긴다. 즉 $0$의 열린근방 위에서 symplectic form $\omega$가 주어졌고 $p$가 $0$에 대응한다고 가정해도 좋으며, 우리의 목표는 $0$ 근방에서 정의된 diffeomorphism $\varphi$로 $0$을 고정하고 $\varphi^\ast\omega_0=\omega$를 만족하는 것을 찾는 것이다.

**1단계 (한 점에서의 표준화).** $\omega_0$의 원점에서의 값 $\omega_0\vert_0$과 $\omega$의 원점에서의 값 $\omega\vert_0$을 $T_0\mathbb{R}^{2n}$ 위의 두 linear symplectic form으로 비교한다. ([§사교벡터공간, ⁋보조정리 2](/ko/math/symplectic_geometry/linear_symplectic_geometry#lem2){: data-lid="t4i7t" }에 의하여) 두 linear symplectic form은 적당한 선형동형으로 옮겨지므로, 원점에서의 선형좌표변환 $A\in\GL(2n;\mathbb{R})$을 취하여 $A^\ast(\omega_0\vert_0)=\omega\vert_0$이 성립하도록 할 수 있다. $A$로 좌표를 한 번 더 바꾸면, 처음부터

$$\omega\vert_0=\omega_0\vert_0\qquad\text{(원점 }0\text{에서)}$$

라고 가정해도 좋다. 즉 $\omega$와 $\omega_0$은 이제 원점에서 정확히 같은 값을 갖는다.

**2단계 (경로의 구성).** 두 form을 직선으로 잇는 form들의 족을

$$\omega_t=\omega_0+t(\omega-\omega_0)=(1-t)\omega_0+t\omega,\qquad t\in[0,1]$$

으로 정의한다. 각 $\omega_t$는 closed인 두 form의 일차결합이므로 $\dd{\omega_t}=0$이다. 한편 nondegeneracy를 살펴보자. 원점에서는 $\omega\vert_0=\omega_0\vert_0$이므로 모든 $t$에 대해

$$\omega_t\vert_0=(1-t)\omega_0\vert_0+t\omega\vert_0=\omega_0\vert_0$$

이고, 이는 nondegenerate이다. 이 등식은 임의의 $t\in\mathbb{R}$에 대해서도 성립한다. Nondegeneracy는 $(\omega_t)_x^n\neq 0$이라는 열린조건이고 $[-1,2]$가 compact이므로, $0$의 충분히 작은 열린공 $B$가 존재하여 모든 $x\in B$와 모든 $t\in[-1,2]$에 대해 $(\omega_t)_x$가 nondegenerate이도록 할 수 있다. 따라서 $B$ 위에서 $\{\omega_t\}_{t\in[0,1]}$은 symplectic form들의 경로이다. $[0,1]$보다 큰 구간을 택한 것은 4단계에서 흐름을 얻기 위해서이다.

**3단계 ($\alpha$의 선택).** $\omega-\omega_0$은 $B$ 위에서 closed이고, $B$가 볼록이므로 [보조정리 1](#lem1){: data-lid="3jwo3" }에 의하여 $1$-form $\alpha$가 존재하여

$$\dd{\alpha}=\omega-\omega_0$$

을 만족한다. 더욱이 1단계에 의하여 $\omega-\omega_0$은 원점에서 사라지므로, [보조정리 1](#lem1){: data-lid="gs3tr" }의 정밀한 형태에 의해 $\alpha_0=0$이도록 택할 수 있다.

**4단계 (벡터장의 구성).** 각 $t\in(-1,2)$에 대하여 $\omega_t$가 $B$ 위에서 nondegenerate이므로, 대응 $X\mapsto\iota_X\omega_t$는 벡터장과 $1$-form 사이의 동형이다. ([§사교다양체](/ko/math/symplectic_geometry/symplectic_manifold){: data-lid="tp0tw" }) 따라서 시간의존 벡터장 $X_t$를

$$\iota_{X_t}\omega_t=-\alpha\tag{$\ast$}$$

으로 유일하게 정의할 수 있다. 원점에서는 $\alpha_0=0$이므로 $\iota_{(X_t)_0}(\omega_t)_0=0$이고, $(\omega_t)_0$이 nondegenerate이므로 $(X_t)_0=0$이다. 즉 원점은 모든 $t$에 대해 $X_t$의 영점이다.

이제 $X_t$의 흐름 $\phi_t$, 즉 $\phi_0=\id$이고 $\frac{d}{\dd{t}}\phi_t(x)=X_t(\phi_t(x))$를 만족하는 isotopy를 생각한다. $X_t$가 $t$에 의존하므로, $B\times(-1,2)$ 위의 벡터장 $\hat{X}_{(x,t)}=X_t(x)+\partial_t$를 생각하자. $\hat{X}$의 $t$-성분은 $1$이므로 $(x,0)$에서 출발하는 $\hat{X}$의 integral curve는 $t\mapsto(\phi_t(x),t)$의 꼴이고, 이를 통해 $\phi_t$가 정의된다. 원점이 모든 $X_t$의 영점이므로 $(0,0)$에서 출발하는 integral curve는 $t\mapsto(0,t)$이고, 이는 $t=1$에서도 정의된다. 그런데 $\hat{X}$의 흐름이 시간 $1$까지 정의되는 점들의 집합은 [\[미분다양체\] §벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="lwhg4" }의 5번에 의해 $B\times(-1,2)$의 열린집합이므로, 원점의 충분히 작은 열린근방 $U\subseteq B$가 존재하여 $\phi_t$가 모든 $t\in[0,1]$에 대해 $U$ 위에서 정의되고 $\phi_t(U)\subseteq B$이다. 또 같은 정리의 7번에 의해 각 $\phi_t$는 $U$에서 그 image로의 diffeomorphism이다.

**5단계 (Cartan 공식 계산).** $U$ 위에서 $\phi_t^\ast\omega_t$가 $t$에 무관하게 일정함을 보인다. $t$에 대해 미분하면

$$\frac{d}{\dd{t}}(\phi_t^\ast\omega_t)=\phi_t^\ast\left(\mathcal{L}_{X_t}\omega_t+\frac{\dd{\omega_t}}{\dd{t}}\right)$$

이다. $\phi_t$는 하나의 벡터장의 flow가 아니어서 $\phi_{t+s}=\phi_s\circ\phi_t$를 만족하지 않으므로, 이 식은 Lie derivative의 정의에서 바로 나오지는 않는다. 우선 $t$와 무관한 form $\eta$에 대하여

$$\frac{d}{\dd{t}}(\phi_t^\ast\eta)=\phi_t^\ast(\mathcal{L}_{X_t}\eta)$$

임을 보이자. 여기서 $\mathcal{L}_{X_t}$는 $t$를 고정하여 얻은 벡터장 $X_t$에 대한 Lie derivative이다. 양변을 각각 $D\eta$로 적으면, 어느 쪽이든 $D$는 $d$와 commute하고

$$D(\eta\wedge\zeta)=D\eta\wedge\phi_t^\ast\zeta+\phi_t^\ast\eta\wedge D\zeta$$

를 만족한다. 우변의 경우 이는 [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="q2hca" }의 3번이고, 좌변의 경우 곱의 미분법과 $\phi_t^\ast$가 $d$와 commute한다는 사실이다. 함수 $f$에 대해서는 $\phi_t$의 정의와 chain rule에 의해

$$\frac{d}{\dd{t}}f(\phi_t(x))=\dd{f}\bigl(X_t(\phi_t(x))\bigr)=(X_tf)(\phi_t(x))$$

이므로 두 $D$가 일치하고, 따라서 $\dd{f}$에 대해서도 일치한다. 좌표에서 모든 form은 $f\dd{x_{i_1}}\wedge\cdots\wedge\dd{x_{i_k}}$ 꼴의 합이므로 임의의 $\eta$에 대하여 위의 식이 성립한다. 이제 $\phi_s^\ast\omega_t$를 두 변수 $(s,t)$의 함수로 보고 $s=t$에서 chain rule을 적용하면, $s$에 대한 미분은 $\phi_t^\ast(\mathcal{L}_{X_t}\omega_t)$를, $t$에 대한 미분은 $\phi_t^\ast\bigl(\frac{\dd{\omega_t}}{\dd{t}}\bigr)$를 주어 처음의 식을 얻는다. 이 논증은 임의의 manifold 위의 시간의존 벡터장과 form들의 $C^\infty$ 족에 대하여 성립한다.

이제 [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="h1quc" }의 Cartan 공식 $\mathcal{L}_{X_t}=\dd{\iota_{X_t}}+\iota_{X_t}d$를 적용하고, $\omega_t$가 closed이므로 $\iota_{X_t}(\dd{\omega_t})=0$임과 $\frac{\dd{\omega_t}}{\dd{t}}=\omega-\omega_0=\dd{\alpha}$임을 쓰면

$$\begin{aligned}
\mathcal{L}_{X_t}\omega_t+\frac{\dd{\omega_t}}{\dd{t}}&=\dd{(\iota_{X_t}\omega_t)}+\iota_{X_t}(\dd{\omega_t})+\dd{\alpha}\\
&=\dd{(\iota_{X_t}\omega_t)}+\dd{\alpha}\\
&=\dd{(\iota_{X_t}\omega_t+\alpha)}
\end{aligned}$$

을 얻는다. 그런데 $(\ast)$에 의하여 $\iota_{X_t}\omega_t+\alpha=0$이므로 괄호 안이 $0$이고, 따라서

$$\frac{d}{\dd{t}}(\phi_t^\ast\omega_t)=\phi_t^\ast\dd{(0)}=0$$

이다. 즉 $\phi_t^\ast\omega_t$는 $t$에 무관하게 일정하다.

**6단계 (결론).** 5단계로부터 $U$ 위에서

$$\phi_1^\ast\omega_1=\phi_0^\ast\omega_0=\id^\ast\omega_0=\omega_0$$

이다. 한편 $\omega_1=\omega$이므로, $\phi_1$은 원점을 고정하는 diffeomorphism이며 $\phi_1^\ast\omega=\omega_0$을 만족한다. 따라서 $\varphi=\phi_1$로 두면 $\varphi^\ast\omega_0$이 아니라 $\phi_1^\ast\omega=\omega_0$을 얻으므로, 원하는 좌표사상은 $\varphi=\phi_1^{-1}$이다. 실제로 $\phi_1^\ast\omega=\omega_0$의 양변에 $(\phi_1^{-1})^\ast$를 적용하면 $\omega=(\phi_1^{-1})^\ast\omega_0$, 즉 $(\phi_1^{-1})^\ast\omega_0=\omega$이고, $\phi_1^{-1}$은 원점을 고정한다. 처음에 잡은 coordinate system과 1단계의 선형변환을 합성하면, 이는 곧 $M$의 원래 점 $p$ 근방에서 $\varphi(p)=0$, $\varphi^\ast\omega_0=\omega$를 만족하는 좌표사상을 준다.
:::

위 증명에서 얻은 좌표 $(x_1,\ldots,x_n,y_1,\ldots,y_n)$을 *Darboux coordinate<sub>Darboux coordinates</sub>*라 부른다. 이 좌표에서 [§사교다양체, ⁋정의 6](/ko/math/symplectic_geometry/symplectic_manifold#def6){: data-lid="qva78" }의 Hamiltonian 벡터장은 [§고전역학, ⁋명제 1](/ko/math/symplectic_geometry/classical_mechanics#prop1){: data-lid="4cso5" }의 Hamilton 방정식 그대로 적히므로, Darboux 정리는 모든 symplectic manifold가 국소적으로 고전역학의 phase space와 동일함을 말한다.

::: 참고 3
Moser의 방법의 핵심은 두 군데에서 nondegeneracy를 사용한다는 점이다. 첫째로 경로 $\omega_t$ 전체가 작은 근방에서 symplectic이어야 하며, 둘째로 그래야만 $(\ast)$에서 $1$-form $\alpha$를 벡터장 $X_t$로 풀어낼 수 있다. 만일 $\omega$가 nondegenerate가 아니었다면, 가령 일반적인 closed $2$-form에 대해서는 이 방법이 작동하지 않으며, 실제로 그러한 form에는 국소 불변량 (가령 각 점에서의 rank의 변화)이 존재할 수 있다. 또한 증명은 본질적으로 *왜* 국소 불변량이 없는지를 설명한다. 한 점에서 일치하도록 맞춘 두 symplectic form을 잇는 직선경로가 그 점의 충분히 작은 근방에서 symplectic으로 유지되며, 그 경로를 따라 흐름으로 옮길 수 있기 때문이다.
:::

## Moser stability 정리

Moser의 방법은 한 점 근방이 아니라 compact manifold 전체에서도 작동하며, 이때 얻어지는 결과가 Moser stability 정리이다. Darboux 정리에서는 두 form $\omega_0$과 $\omega$이 한 점에서 일치한다는 사실로부터 $\alpha$가 그 점에서 사라지게 만들어 흐름이 그 점의 근방에서 모든 $t\in[0,1]$에 대해 존재함을 보장하였다. 대역적인 경우에는 $M$이 compact라는 가정이 흐름의 대역적 존재를 보장하는 역할을 대신하며, $\omega-\omega_0$이 exact라는 조건이 $\alpha$의 존재를 준다.

::: 정리 4 (Moser stability)
$M$이 boundary가 없는 compact manifold이고, $\{\omega_t\}_{t\in[0,1]}$이 $M$ 위의 symplectic form들의 $C^\infty$ 경로라 하자. 만일 de Rham cohomology class $[\omega_t]\in H^2_{\mathrm{dR}}(M)$이 모든 $t$에 대해 일정하다면, isotopy $\{\phi_t\}_{t\in[0,1]}$이 존재하여 $\phi_0=\id$이고

$$\phi_t^\ast\omega_t=\omega_0$$

이 모든 $t$에 대해 성립한다. 특히 $\phi_1$은 $(M,\omega_0)$과 $(M,\omega_1)$ 사이의 symplectomorphism이다.
:::
::: 증명
$[\omega_t]$가 $t$에 무관하게 일정하므로, 그 시간미분의 cohomology class는 $\frac{d}{\dd{t}}[\omega_t]=\left[\frac{\dd{\omega_t}}{\dd{t}}\right]=0$이다. 즉 각 $t$에 대하여 closed $2$-form $\frac{\dd{\omega_t}}{\dd{t}}$는 exact이다. 이제 $t$에 대해 $C^\infty$로 의존하는 $1$-form들의 족 $\alpha_t$를 택하여

$$\frac{\dd{\omega_t}}{\dd{t}}=\dd{\alpha_t}$$

가 성립하도록 하자. $M$은 symplectic form을 가지므로 orientable이고, 따라서 Riemannian metric을 하나 고정하면 [\[복소기하학\] §Hodge 이론, ⁋정리 6](/ko/math/complex_geometry/hodge_theory#thm6){: data-lid="h2g6g" }을 적용할 수 있다. $d$의 formal adjoint를 $d^\ast$, Laplacian을 $\Delta=dd^\ast+d^\ast d$라 하자. 이 정리의 증명에서 $\Omega^k(M)$은 harmonic form들의 공간 $\mathcal{H}^k(M)=\ker\Delta$와 $\im\Delta$의 직교합이다. 따라서 $\Delta$를 $\mathcal{H}^k(M)$의 orthogonal complement $\im\Delta$로 제한하면, 이는 kernel이 $0$이고 $\Delta(\im\Delta)=\Delta(\Omega^k(M))=\im\Delta$이므로 $\im\Delta$에서 자기 자신으로의 전단사이다. $\mathcal{H}^k(M)$ 위에서 $0$이고 $\im\Delta$ 위에서 이 전단사의 역인 linear operator를 $G$라 하자. $d\Delta=dd^\ast d=\Delta d$이고 $d$는 $\mathcal{H}^k(M)$ 위에서 $0$이므로 $G$는 $d$와 commute한다. Exact form은 harmonic form들과 직교하므로, exact $2$-form $\beta$에 대하여

$$\dd{(d^\ast G\beta)}=\Delta G\beta-d^\ast \dd{(G\beta)}=\beta-d^\ast G(\dd{\beta})=\beta$$

이다. 따라서 $\alpha_t=d^\ast G\bigl(\frac{\dd{\omega_t}}{\dd{t}}\bigr)$로 두면 위의 식이 성립한다. 이제 $\alpha_t$가 $t$에 대해 $C^\infty$임을 보자. $\Omega^k(M)$에 모든 계수의 도함수의 uniform convergence가 주는 topology를 주면 이는 complete이고 가산 개의 seminorm으로 정의되는 벡터공간이며, $\im\Delta=\mathcal{H}^k(M)^\perp$은 그 closed subspace이다. 이러한 공간들 사이의 전단사인 continuous linear operator의 역은 연속이라는 open mapping theorem을 증명 없이 받아들이면, $G$는 연속이고 $d^\ast G$ 또한 연속이다. $d^\ast G$는 $t$와 무관하고 $\frac{\dd{\omega_t}}{\dd{t}}$의 $t$에 대한 difference quotient는 이 topology에서 수렴하므로, $\alpha_t$는 $t$에 대해 몇 번이든 미분가능하고 그 도함수들은 다시 $\Omega^1(M)$의 원소이다. 즉 $\alpha_t$는 $t$에 대해 $C^\infty$이다. 각 $\omega_t$가 nondegenerate이므로, 대응 $X\mapsto\iota_X\omega_t$가 동형이고 따라서 시간의존 벡터장 $X_t$를

$$\iota_{X_t}\omega_t=-\alpha_t$$

로 유일하게 정의한다. $X_t$를 $[0,1]$을 포함하는 열린구간 $I$까지 $C^\infty$로 확장하고, [정리 2](#thm2){: data-lid="v3hh5" }의 4단계와 같이 $M\times I$ 위의 벡터장 $X_t+\partial_t$를 생각하자. $M\times[0,1]$이 compact이므로 [\[미분다양체\] §벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="9bw2p" }의 4번의 $\epsilon$을 $M\times[0,1]$의 모든 점에 대하여 공통으로 택할 수 있고, 따라서 $(x,0)$에서 출발하는 integral curve는 모두 $t=1$까지 연장된다. 즉 $X_t$의 흐름 $\phi_t$는 모든 $t\in[0,1]$에 대해 $M$ 전체에서 정의된다. 이제 [정리 2](#thm2){: data-lid="j17z6" }의 5단계와 동일한 계산을 수행하면, [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="rrprq" }의 Cartan 공식과 $\dd{\omega_t}=0$에 의하여

$$\frac{d}{\dd{t}}(\phi_t^\ast\omega_t)=\phi_t^\ast\left(\mathcal{L}_{X_t}\omega_t+\frac{\dd{\omega_t}}{\dd{t}}\right)=\phi_t^\ast\dd{(\iota_{X_t}\omega_t+\alpha_t)}=\phi_t^\ast\dd{(0)}=0$$

을 얻는다. 따라서 $\phi_t^\ast\omega_t$는 $t$에 무관하게 일정하며, $\phi_0=\id$이므로 $\phi_t^\ast\omega_t=\omega_0$이다. $t=1$로 두면 $\phi_1^\ast\omega_1=\omega_0$이므로 $\phi_1$은 symplectomorphism이다.
:::

이 정리는 symplectic 구조가 cohomology class를 고정한 채로는 *변형에 대해 안정적*이라는 것을 말한다. 즉 같은 cohomology class를 갖는 두 symplectic form을 그 class를 유지하는 경로로 이을 수 있다면, 그 둘은 본질적으로 같은 symplectic manifold를 정의한다. Darboux 정리는 이 정리의 국소판으로 볼 수 있는데, 국소적으로는 $H^2_{\mathrm{dR}}$이 소멸하므로 cohomology class 조건이 자동으로 성립하고, compact성 대신 중심점을 fixed point로 갖는 흐름의 국소존재성이 그 역할을 대신한다.

::: 참고 5
Cohomology class가 일정하다는 가정은 본질적이다. 만일 $[\omega_0]\neq[\omega_1]$이라면, symplectomorphism $\phi_1$은 $\phi_1^\ast[\omega_1]=[\omega_0]$을 강제하는데, $\phi_1$이 $\id$과 isotopic하다면 $\phi_1^\ast$는 $H^2_{\mathrm{dR}}(M)$ 위에서 항등사상이므로 $[\omega_1]=[\omega_0]$이어야 하기 때문이다. 가령 $2$차원 torus $T^2$의 orientation을 하나 고정하면, $\int_{T^2}\omega=[\omega]\frown[T^2]$은 cohomology class에 의해 결정되고 $0$이 아니며, area form $\omega$가 주는 orientation이 고정한 것과 같으면 양수, 반대이면 음수이다. 따라서 $\omega$가 주는 orientation으로 잰 $T^2$의 전체 면적은 $\left\lvert\int_{T^2}\omega\right\rvert$이다. Diffeomorphism $\varphi:T^2\rightarrow T^2$가 $\varphi^\ast\omega_1=\omega_0$을 만족하면 $\int_{T^2}\omega_0=\pm\int_{T^2}\omega_1$이고 부호는 $\varphi$가 orientation을 보존하는지에 따라 정해지므로, 전체 면적이 다른 두 area form은 결코 symplectomorphic할 수 없다. 따라서 대역적인 symplectic 기하에는 Darboux 정리에도 불구하고 부피와 같은 대역 불변량이 존재한다.
:::

---

**참고문헌**

**[MS]** D. McDuff and D. Salamon, *Introduction to Symplectic Topology*, 3rd ed., Oxford University Press, 2017.  
**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[Mos]** J. Moser, *On the volume elements on a manifold*, Trans. Amer. Math. Soc. **120** (1965), 286–294.
