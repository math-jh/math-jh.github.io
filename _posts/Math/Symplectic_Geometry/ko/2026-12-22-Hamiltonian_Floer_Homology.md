---
title: "Hamiltonian Floer homology"
description: "Loop들의 공간 위의 action functional의 critical point가 1-periodic orbit임을 보이고, 그 negative gradient flow인 Floer 방정식의 해를 세어 Hamiltonian Floer homology를 구성한다. 작은 Hamiltonian에서의 Morse homology와의 비교로부터 Arnold conjecture의 homological 판을 얻는다."
excerpt: "Action functional과 Floer 방정식, Conley–Zehnder index, Hamiltonian Floer homology와 Arnold conjecture"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/hamiltonian_floer_homology
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2026-12-22
weight: 12

published: false
---

Closed manifold $M$ 위의 Morse function의 critical point의 개수는 [\[미분다양체\] §Morse 부등식, ⁋정리 2](/ko/math/manifolds/morse_inequalities#thm2){: data-lid="xqzlv" }에 의해 $M$의 homology의 차원의 합 이상이다. $M$이 symplectic manifold이고 $H$가 $C^2$에서 충분히 작은 Morse function이면, $X_H$의 flow의 시각 $1$에서의 fixed point는 정확히 $H$의 critical point들이므로 fixed point의 개수에 대해서도 같은 부등식이 성립한다. V. Arnold는 1960년대에 $H$가 작지 않거나 시간에 의존하는 경우에도 이러한 부등식이 성립할 것이라 예상하였다. A. Floer는 loop들의 공간 위의 함수에 대한 Morse homology를 구성하여 이 문제에 접근하였고, 이번 글에서 우리는 이 구성을 개관한다.

이 글에서 $(M,\omega)$는 connected이고 closed인, 즉 compact이고 boundary가 없는 $2n$차원 symplectic manifold이다. Floer homology의 구성은 비선형 elliptic PDE의 해석적 결과들에 의존한다. 우리는 Fredholm 성질과 index 공식, transversality, compactness, gluing을 증명하지 않는다. 이에 의존하는 [정리 7](#thm7){: data-lid="jxh7b" }, [정리 11](#thm11){: data-lid="86yok" }, [정리 15](#thm15){: data-lid="alc17" }와, [정리 11](#thm11){: data-lid="7s75x" }에 대응되는 continuation map에 대한 결과는 진술만 하고, 이들로부터 나머지를 유도한다.

## 주기궤도와 action functional

$S^1=\mathbb{R}/\mathbb{Z}$라 하고, 시간에 의존하는 Hamiltonian $H:S^1\times M\rightarrow\mathbb{R}$, $H_t=H(t,-)$를 생각하자. 각각의 $t$에 대하여 $X_{H_t}$는 [§사교다양체, ⁋정의 6](/ko/math/symplectic_geometry/symplectic_manifold#def6){: data-lid="cjh20" }의 규약 $\iota_{X_{H_t}}\omega=\dd{H_t}$로 정의되고, 이들이 생성하는 flow를 $\varphi_H^t$로 적는다. 즉 $\varphi_H^0=\id$이고 $\varphi_H^t(p)$의 $t$에 대한 미분은 $X_{H_t}(\varphi_H^t(p))$이다. $\varphi_H^1$ 꼴의 diffeomorphism을 *Hamiltonian diffeomorphism*이라 부른다. $\varphi_H^1$의 fixed point $p$는 $x(t)=\varphi_H^t(p)$를 통해 방정식

$$\dot{x}(t)=X_{H_t}(x(t)),\qquad x(t+1)=x(t)\tag{1}$$

의 해와 일대일로 대응된다.

::: 정의 1
(1)의 해 $x:S^1\rightarrow M$을 $H$의 *1-periodic orbit*이라 부르고, 이들 중 contractible한 loop인 것들의 집합을 $\mathcal{P}(H)$로 적는다. $x$가 *nondegenerate*라는 것은 $\dd{\varphi_H^1}:T_{x(0)}M\rightarrow T_{x(0)}M$이 $1$을 고윳값으로 갖지 않는 것이다. 모든 $x\in\mathcal{P}(H)$가 nondegenerate이면 $H$가 *nondegenerate*라 한다.
:::

$x$가 nondegenerate인 것은 $M\times M$에서 $\varphi_H^1$의 graph와 diagonal이 $(x(0),x(0))$에서 transverse하게 만나는 것과 같으므로, 이러한 $x(0)$은 $\varphi_H^1$의 isolated fixed point이다. Contractible한 orbit에 가까운 orbit은 contractible하므로, $H$가 nondegenerate이면 $M$이 compact인 것으로부터 $\mathcal{P}(H)$는 유한집합이다. Nondegenerate인 $H$들은 $C^\infty(S^1\times M)$의 dense open subset을 이룬다.

도입부에서 언급한 작은 Hamiltonian의 경우를 먼저 확인하자.

::: 명제 2
$h:M\rightarrow\mathbb{R}$이 Morse function이면 $\varepsilon_0>0$이 존재하여, 모든 $0<\varepsilon<\varepsilon_0$에 대하여 $\varepsilon h$의 1-periodic orbit은 $h$의 critical point에서의 constant loop들뿐이고 이들은 모두 nondegenerate이다.
:::
::: 증명
$M$을 유한 개의 coordinate system의 정의역에 포함되는 compact set들의 interior로 덮자. $\varepsilon h$의 1-periodic orbit의 길이는 $\varepsilon\max\lvert X_h\rvert$ 이하이므로, $\varepsilon$이 충분히 작으면 각각의 1-periodic orbit $x$는 이 compact set들 중 하나에 포함된다. 그 좌표에서 $x$를 $\mathbb{R}^{2n}$의 loop로 보면 $\ddot{x}=\varepsilon\dd{X_h}(x)\dot{x}$이다. 여기서 $\dd{X_h}$는 이 좌표에서의 야코비 행렬이고, 그 norm은 유한 개의 compact set 위에서 공통의 상수 $C$ 이하이다. 한편 $\int_0^1\dot{x}(t)\dd{t}=0$이므로 $\dot{x}$의 Fourier 전개는 상수항을 갖지 않고, 따라서

$$2\pi\lVert\dot{x}\rVert_{L^2}\leq\lVert\ddot{x}\rVert_{L^2}\leq\varepsilon C\lVert\dot{x}\rVert_{L^2}$$

이다. $\varepsilon C<2\pi$이면 $\dot{x}=0$이다.

$p\in\Crit(h)$라 하고, $\omega_p$가 $\mathbb{R}^{2n}$의 표준적인 symplectic form이 되는 $T_pM$의 basis를 택하자. $X_{\varepsilon h}$를 $p$에서 미분한 행렬은 $\varepsilon B$이고, 여기서 $B$는 $\omega_p(Bv,w)=\Hess_p(h)(v,w)$로 정해지는 가역행렬이다. $\dd{\varphi_{\varepsilon h}^1}=e^{\varepsilon B}$이므로, $\varepsilon\lVert B\rVert<2\pi$이면 $e^{\varepsilon B}$가 $1$을 고윳값으로 갖는 것은 $\varepsilon B$가 $0$을 고윳값으로 갖는 것과 같다. $B$는 가역이므로 $p$는 nondegenerate이다. $\Crit(h)$는 유한집합이므로 $\varepsilon_0$을 공통으로 택할 수 있다.
:::

이제 1-periodic orbit들을 어떤 함수의 critical point로 나타내자. $\mathcal{L}M$을 contractible한 $C^\infty$ loop $x:S^1\rightarrow M$들의 공간이라 하자. $x$에서의 tangent vector는 $x$를 따라 정의된 벡터장 $\xi(t)\in T_{x(t)}M$이다. $x\in\mathcal{L}M$은 contractible하므로 원판 $D^2$에서의 $C^\infty$ 함수 $\bar{x}:D^2\rightarrow M$으로 $\bar{x}(e^{2\pi it})=x(t)$를 만족하는 것이 존재한다. 이를 $x$의 *capping disk*라 부른다. 두 capping disk를 붙이면 $S^2$에서 $M$으로의 함수를 얻으므로, 이하에서 다음의 가정을 둔다.

$$\text{모든 $C^\infty$ 함수 $v:S^2\rightarrow M$에 대하여}\quad\int_{S^2}v^\ast\omega=0,\quad\int_{S^2}v^\ast c_1(TM)=0\tag{2}$$

여기서 $c_1(TM)$은 compatible almost complex structure $J$에 대한 complex vector bundle $(TM,J)$의 first Chern class이고 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="c8fam" }), [§J-holomorphic curves, ⁋명제 3](/ko/math/symplectic_geometry/j_holomorphic_curves#prop3){: data-lid="xbhws" }에 의해 $J$의 선택과 무관하다. (2)의 첫째 조건을 만족하는 $(M,\omega)$를 *symplectically aspherical*이라 부르고, 문헌에 따라 둘째 조건도 여기에 포함시킨다. $\pi_2(M)=0$이면 (2)가 성립하므로 $\mathbb{R}^{2n}/\mathbb{Z}^{2n}$과 genus가 $1$ 이상인 closed surface는 이를 만족한다. 반면 $S^2$는 (2)를 만족하지 않는다.

::: 정의 3
(2)를 가정하자. $x\in\mathcal{L}M$과 그 capping disk $\bar{x}$에 대하여

$$\mathcal{A}_H(x)=-\int_{D^2}\bar{x}^\ast\omega-\int_0^1H_t(x(t))\dd{t}$$

로 정의된 함수 $\mathcal{A}_H:\mathcal{L}M\rightarrow\mathbb{R}$을 $H$의 *symplectic action functional*이라 부른다.
:::

(2)의 첫째 조건에 의해 $\mathcal{A}_H(x)$는 $\bar{x}$의 선택과 무관하다. 이제 $\omega$와 compatible한 almost complex structure들의 족 $J=(J_t)_{t\in S^1}$을 택하자. $g_{J_t}(v,w)=\omega(v,J_tw)$는 metric이고, $\mathcal{L}M$에는 다음의 $L^2$-metric이 주어진다.

$$\langle\xi,\eta\rangle=\int_0^1g_{J_t}(\xi(t),\eta(t))\dd{t}$$

::: 명제 4
$x\in\mathcal{L}M$과 $x$를 따라 정의된 벡터장 $\xi$에 대하여

$$\dd{\mathcal{A}_H}(\xi)=-\int_0^1\omega(\xi,\dot{x}-X_{H_t}(x))\dd{t}$$

이다. 따라서 $\mathcal{A}_H$의 critical point들의 집합은 $\mathcal{P}(H)$이고, $L^2$-metric에 대한 gradient는

$$\nabla\mathcal{A}_H(x)=J_t(x)(\dot{x}-X_{H_t}(x))$$

이다.
:::
::: 증명
$x_0=x$이고 $r=0$에서 $\partial_rx_r=\xi$인 loop들의 족 $x_r$을 택하자. $x_r$의 capping disk로 $\bar{x}$에 annulus $(r',t)\mapsto x_{r'}(t)$ ($0\leq r'\leq r$)를 붙인 것을 사용할 수 있다. 바깥쪽을 향하는 방향과 $t$가 증가하는 방향이 순서대로 $D^2$의 방향을 정하므로

$$\frac{d}{\dd{r}}\bigg\vert_{r=0}\int_{D^2}\bar{x}_r^\ast\omega=\int_0^1\omega(\xi,\dot{x})\dd{t}$$

이다. 또 $\dd{H_t}(\xi)=\omega(X_{H_t},\xi)=-\omega(\xi,X_{H_t})$이므로

$$\dd{\mathcal{A}_H}(\xi)=-\int_0^1\omega(\xi,\dot{x})\dd{t}+\int_0^1\omega(\xi,X_{H_t}(x))\dd{t}$$

에서 첫째 식을 얻는다. $\omega$가 nondegenerate이므로 이 값이 모든 $\xi$에 대하여 $0$인 것은 $\dot{x}=X_{H_t}(x)$인 것과 동치이다. 마지막으로 $J_t$가 $\omega$를 보존하므로 임의의 $v,w$에 대하여 $g_{J_t}(J_tv,w)=\omega(J_tv,J_tw)=\omega(v,w)$이고, 따라서 $-\omega(\xi,v)=\omega(v,\xi)=g_{J_t}(J_tv,\xi)$이다.
:::

## Floer 방정식

[명제 4](#prop4){: data-lid="v4818" }에 의해 $\mathcal{A}_H$의 negative gradient flow의 integral curve $s\mapsto u(s,-)$는 다음의 방정식을 만족한다.

::: 정의 5
$C^\infty$ 함수 $u:\mathbb{R}\times S^1\rightarrow M$에 대한 방정식

$$\frac{\partial u}{\partial s}+J_t(u)\left(\frac{\partial u}{\partial t}-X_{H_t}(u)\right)=0\tag{3}$$

을 *Floer 방정식*이라 부른다. $u$의 *energy*는

$$E(u)=\int_{-\infty}^\infty\int_0^1\left\lvert\frac{\partial u}{\partial s}\right\rvert_{J_t}^2\dd{t}\dd{s}$$

이다.
:::

$g_{J_t}$에 대한 $H_t$의 gradient를 $\nabla H_t$라 하면, $g_{J_t}(J_tX_{H_t},w)=\omega(X_{H_t},w)=\dd{H_t}(w)$이므로 $\nabla H_t=J_tX_{H_t}$이다. 따라서 (3)은

$$\frac{\partial u}{\partial s}+J_t(u)\frac{\partial u}{\partial t}=\nabla H_t(u)$$

로도 쓸 수 있다. $H=0$이고 $J$가 $t$와 무관하면 이는 [§J-holomorphic curves, ⁋정의 4](/ko/math/symplectic_geometry/j_holomorphic_curves#def4){: data-lid="d5tbc" }의 방정식이다. 반대로 $H$, $J$와 $u$가 모두 $t$와 무관하면 이는 $\partial_su=\nabla H(u)$, 즉 $-H$의 negative gradient flow의 방정식이다.

$\mathcal{L}M$에서 $\mathcal{A}_H$의 negative gradient flow는 존재하지 않는다. $M=\mathbb{C}$, $H=0$일 때 $u(s,t)=e^{2\pi(s+it)}$는 (3)의 해인데, 임의의 초기조건 $\sum_ka_ke^{2\pi ikt}$에 대하여 (3)의 해는 형식적으로 $\sum_ka_ke^{2\pi k(s+it)}$이고 이는 $k\rightarrow\infty$에서 $a_k$들이 충분히 빨리 감소하지 않으면 $s>0$에서, $k\rightarrow-\infty$에서 그러하면 $s<0$에서 수렴하지 않기 때문이다. Floer의 관점은 flow를 생각하는 대신 두 critical point를 잇는 (3)의 해들의 공간만을 생각하는 것이다. $x,y\in\mathcal{P}(H)$에 대하여

$$\lim_{s\rightarrow-\infty}u(s,-)=x,\qquad\lim_{s\rightarrow\infty}u(s,-)=y\tag{4}$$

를 만족하는 (3)의 해들의 집합을 $\mathcal{M}(x,y)$로 적는다. 여기서 수렴은 $t$에 대하여 모든 계의 도함수까지 균등수렴하는 것을 뜻하고, 이 때 $\partial_su$도 $0$으로 균등수렴한다. (3)은 $s$ 방향의 평행이동에 대하여 불변이므로 $\mathbb{R}$이 $\mathcal{M}(x,y)$에 작용하고, $x\neq y$일 때 그 quotient $\mathcal{M}(x,y)/\mathbb{R}$을 $\mathcal{L}(x,y)$로 적는다.

::: 명제 6
$u\in\mathcal{M}(x,y)$이면

$$E(u)=\mathcal{A}_H(x)-\mathcal{A}_H(y)$$

이다. 특히 $\mathcal{M}(x,y)\neq\emptyset$이고 $x\neq y$이면 $\mathcal{A}_H(x)>\mathcal{A}_H(y)$이고, $\mathcal{M}(x,x)$의 원소는 $u(s,t)=x(t)$뿐이다.
:::
::: 증명
(3)은 $\partial_su=-\nabla\mathcal{A}_H(u(s,-))$이므로 [명제 4](#prop4){: data-lid="z5clu" }에 의해

$$\frac{d}{\dd{s}}\mathcal{A}_H(u(s,-))=\left\langle\nabla\mathcal{A}_H(u(s,-)),\frac{\partial u}{\partial s}\right\rangle=-\int_0^1\left\lvert\frac{\partial u}{\partial s}\right\rvert_{J_t}^2\dd{t}$$

이다. 이를 $s$에 대하여 적분하고 (4)를 사용하면 첫째 식을 얻는다. $E(u)=0$이면 $\partial_su=0$이므로 $u$는 $s$와 무관하고, 이로부터 나머지를 얻는다.
:::

거꾸로 energy가 유한한 해는 모두 이러한 꼴이다. 다음은 진술만 한다.

::: 정리 7
$H$가 nondegenerate이고 $u$가 (3)의 해로서 각각의 $u(s,-)$가 contractible하다 하자. $E(u)<\infty$인 것은 $u\in\mathcal{M}(x,y)$인 $x,y\in\mathcal{P}(H)$가 존재하는 것과 동치이다.
:::

## Conley–Zehnder index

[\[미분다양체\] §Morse homology, ⁋명제 6](/ko/math/manifolds/morse_homology#prop6){: data-lid="728mc" }에서 두 critical point를 잇는 trajectory들의 공간의 차원은 index의 차이로 주어졌다. $x\in\mathcal{P}(H)$에서 $\mathcal{A}_H$의 Hessian은 [명제 4](#prop4){: data-lid="ipju2" }의 gradient를 미분한 $\xi\mapsto J_t(\nabla_t\xi-\nabla_\xi X_{H_t})$이다. $M=\mathbb{C}$이고 $H=0$이면 이는 $\xi\mapsto i\partial_t\xi$이고, $e^{2\pi ikt}$가 고윳값 $-2\pi k$를 갖는 eigenvector이다. 일반적인 경우의 Hessian도 이러한 operator에 bounded operator를 더한 것이어서 무한 개의 양의 고윳값과 무한 개의 음의 고윳값을 갖는다. 따라서 Morse index를 그대로 정의할 수는 없지만, 두 critical point의 index의 차이에 해당하는 정수는 정의할 수 있다. 한 critical point에서의 Hessian을 다른 critical point에서의 Hessian으로 이어지는 operator들의 족으로 변화시킬 때, 고윳값이 음수에서 양수로, 또는 양수에서 음수로 $0$을 지나는 횟수를 부호를 주어 센 것이 그것이다.

이 횟수는 유한차원의 대상으로 셀 수 있다. $x$에서 Hessian의 kernel은 $\nabla_t\xi=\nabla_\xi X_{H_t}$를 만족하는 벡터장 $\xi(t)=\dd{\varphi_H^t}(\xi(0))$ 중 $\xi(1)=\xi(0)$인 것들로 이루어지므로, $\ker(\id-\dd{\varphi_H^1})$과 isomorphic하다. 즉 $0$이 고윳값이 되는 것은 flow의 미분 $t\mapsto\dd{\varphi_H^t}$를 시각 $1$까지 따라간 결과가 $1$을 고윳값으로 갖는 것과 같다. 그러므로 $\dd{\varphi_H^t}$를 symplectic matrix들의 path로 보고, 끝점이 $1$을 고윳값으로 갖지 않는 path들에 정수를 대응시킨다.

$\mathbb{R}^{2n}$에 $\omega_0=\sum\dd{x_i}\wedge\dd{y_i}$와 $J_0(\partial/\partial x_i)=\partial/\partial y_i$를 주고, $\omega_0$을 보존하는 선형사상들의 group을 $\Sp(2n)$이라 하자. $J_0$을 통해 $\mathbb{R}^{2n}=\mathbb{C}^n$으로 보면 $U(n)=\Sp(2n)\cap O(2n)$이다. $A\in\Sp(2n)$의 polar decomposition $A=UP$, $P=(A^tA)^{1/2}$에서 $P$와 그 거듭제곱들은 다시 $\Sp(2n)$에 속하므로, $(A,r)\mapsto UP^{1-r}$에 의해 $U(n)$은 $\Sp(2n)$의 deformation retract이다. Loop $\Phi:S^1\rightarrow\Sp(2n)$에 대하여 이를 $U(n)$의 loop로 바꾼 뒤 $\det:U(n)\rightarrow U(1)$을 취한 것의 degree를 $\deg\Phi$로 적는다. 이는 isomorphism $\pi_1(\Sp(2n))\cong\mathbb{Z}$를 준다. 또

$$\mathcal{SP}(n)=\{\Psi:[0,1]\rightarrow\Sp(2n)\mid\Psi(0)=\id,\quad\det(\id-\Psi(1))\neq 0\}$$

이라 하자. Symmetric matrix $S$에 대하여 $\ind^-(S)$는 $S$의 음의 고윳값의 개수를 중복을 포함하여 센 것이다.

::: 정리 8
다음의 세 조건을 만족하는 함수 $\mu_{\mathrm{CZ}}:\mathcal{SP}(n)\rightarrow\mathbb{Z}$가 유일하게 존재한다.

1. $\mathcal{SP}(n)$의 homotopy를 따라 $\mu_{\mathrm{CZ}}$는 일정하다.
2. $\Phi(0)=\id$인 loop $\Phi:S^1\rightarrow\Sp(2n)$에 대하여 $\mu_{\mathrm{CZ}}(\Phi\Psi)=\mu_{\mathrm{CZ}}(\Psi)-2\deg\Phi$이다.
3. $S$가 $\lVert S\rVert<2\pi$인 invertible symmetric matrix이고 $\Psi(t)=e^{tJ_0S}$이면 $\mu_{\mathrm{CZ}}(\Psi)=\ind^-(S)-n$이다.
:::

이 정수를 $\Psi$의 *Conley–Zehnder index*라 부른다. 문헌의 정의는 전체의 부호가 반대인 경우도 많다. 정리의 증명은 생략하지만, 유일성은 $\{A\in\Sp(2n)\mid\det(\id-A)\neq 0\}$이 두 개의 component를 갖고 이들 각각의 loop가 $\Sp(2n)$에서 null-homotopic이라는 사실에서 나온다. $\Psi(1)$과 $\Psi'(1)$이 같은 component에 속하면, $\Psi$를 따라간 뒤 이 component 안에서 $\Psi(1)$을 $\Psi'(1)$로 잇고 $\Psi'$을 거꾸로 따라와 $\Sp(2n)$의 loop를 얻는다. 위의 사실에 의해 이 loop의 degree는 이은 path의 선택과 무관하고, $\Psi$와 $\Psi'$이 $\mathcal{SP}(n)$에서 homotopic한 것은 이 degree가 $0$인 것과 같다. 즉 $\mathcal{SP}(n)$의 component는 $\Psi(1)$이 속하는 component와 하나의 정수로 정해진다. 조건 3의 path들은 두 component에 모두 끝점을 가지며, 조건 2의 loop들은 이 정수를 바꾼다.

::: 예시 9
$n=1$이라 하고 $\mathbb{R}^2=\mathbb{C}$에서 $J_0$을 $i$의 곱으로 보자. $c\not\in 2\pi\mathbb{Z}$에 대하여 $\Psi_c(t)=e^{ict}$는 $\mathcal{SP}(1)$의 원소이다. $0<c<2\pi$이면 $S=c\id$에 대한 조건 3에 의해 $\mu_{\mathrm{CZ}}(\Psi_c)=-1$이고, $-2\pi<c<0$이면 $\mu_{\mathrm{CZ}}(\Psi_c)=1$이다. $\Psi_{c+2\pi k}$는 $\Psi_c$에 degree가 $k$인 loop $e^{2\pi ikt}$를 곱한 것이므로, 조건 2에 의해

$$\mu_{\mathrm{CZ}}(\Psi_c)=-(2k+1)\qquad(2\pi k<c<2\pi(k+1), k\in\mathbb{Z})$$

이다. 즉 이 경우 index는 회전수를 센다.
:::

$x\in\mathcal{P}(H)$가 nondegenerate라 하고 capping disk $\bar{x}$를 택하자. $D^2$는 contractible하므로 symplectic vector bundle $\bar{x}^\ast TM$은 trivial하고, 그 trivialization은 homotopy를 제외하고 유일하다. 이를 $\partial D^2$로 제한하여 symplectic isomorphism들 $\Phi_t:\mathbb{R}^{2n}\rightarrow T_{x(t)}M$을 얻고,

$$\Psi_x(t)=\Phi_t^{-1}\circ\dd{\varphi_H^t}\circ\Phi_0\in\Sp(2n)$$

이라 하면 $\Psi_x\in\mathcal{SP}(n)$이다. 다른 capping disk에서 얻은 trivialization을 $\Phi_t'$이라 하면 $\Psi_x$는 loop $g(t)=(\Phi_t')^{-1}\circ\Phi_t$에 의해 $g(t)\Psi_x(t)g(0)^{-1}$로 바뀐다. 두 disk를 붙인 $v:S^2\rightarrow M$에 대하여 $v^\ast TM$은 두 원판 위의 trivial bundle을 $g$로 붙인 것이고, $S^2$ 위의 complex vector bundle의 $c_1$을 적분한 값은 두 trivialization을 비교하는 loop의 degree와 부호를 제외하고 같다. 따라서 $\deg g=\pm\int_{S^2}v^\ast c_1(TM)$이고, 이는 (2)의 둘째 조건에 의해 $0$이다. 따라서

$$\lvert x\rvert=\mu_{\mathrm{CZ}}(\Psi_x)+n$$

은 $x$에 의해서만 정해지고, 이를 $x$의 *차수*라 부른다. $n$을 더한 것은 다음의 결과를 위한 것이다. Morse function $f$와 $p\in\Crit(f)$에 대하여 $f$의 $p$에서의 index를 $\ind_p(f)$로 적는다.

::: 명제 10
$h$가 Morse function이면, 충분히 작은 $\varepsilon>0$과 $p\in\Crit(h)$에 대하여 constant orbit $p\in\mathcal{P}(\varepsilon h)$의 차수는 $\lvert p\rvert=2n-\ind_p(h)=\ind_p(-h)$이다.
:::
::: 증명
Compatible $J$를 택하고, $\omega$와 $J$가 각각 $\omega_0$과 $J_0$이 되는 $T_pM$의 basis를 잡자. $g_J$는 이 basis에서 표준적인 metric이다. $\Hess_p(h)$의 행렬을 $S$라 하자. $\nabla(\varepsilon h)=JX_{\varepsilon h}$로부터 $X_{\varepsilon h}=-J\nabla(\varepsilon h)$이므로, 이를 $p$에서 미분하면 $\Psi_p(t)=e^{-\varepsilon tJ_0S}=e^{tJ_0(-\varepsilon S)}$를 얻는다. $\varepsilon\lVert S\rVert<2\pi$이면 [정리 8](#thm8){: data-lid="ehqh2" }의 조건 3에 의해

$$\mu_{\mathrm{CZ}}(\Psi_p)=\ind^-(-\varepsilon S)-n=(2n-\ind_p(h))-n$$

이다.
:::

이는 앞에서 $t$와 무관한 Floer 방정식의 해가 $-H$의 negative gradient flow였던 것과 맞는다. Constant orbit $p$에서 $\mathcal{A}_H(p)=-H(p)$이기도 하다.

## Floer complex

다음은 [\[미분다양체\] §Morse homology, ⁋정리 11](/ko/math/manifolds/morse_homology#thm11){: data-lid="2u5xn" }과 [\[미분다양체\] §Morse homology, ⁋정리 12](/ko/math/manifolds/morse_homology#thm12){: data-lid="ex35k" }에 해당하는 결과이고, 역시 진술만 한다. Compatible almost complex structure들의 족 $J=(J_t)_{t\in S^1}$에 대하여 어떤 성질이 generic $J$에 대해 성립한다는 것은, 이러한 족들의 공간에서 countable개의 dense open subset의 교집합을 포함하는 집합에 속하는 $J$에 대하여 성립한다는 뜻이다.

::: 정리 11
(2)를 가정하고 $H$가 nondegenerate라 하자. Generic $J$에 대하여, 서로 다른 모든 $x,y\in\mathcal{P}(H)$에 대해 다음이 성립한다.

1. $\mathcal{M}(x,y)$는 공집합이거나 $\lvert x\rvert-\lvert y\rvert$차원 manifold이다. $\mathbb{R}$은 이에 free하게 작용하고 $\mathcal{L}(x,y)$는 $\lvert x\rvert-\lvert y\rvert-1$차원 manifold이다. 특히 $\mathcal{M}(x,y)\neq\emptyset$이면 $\lvert x\rvert>\lvert y\rvert$이다.
2. $\lvert x\rvert-\lvert y\rvert=1$이면 $\mathcal{L}(x,y)$는 유한집합이다.
3. $\lvert x\rvert-\lvert y\rvert=2$이면 $\mathcal{L}(x,y)$는 compact 1차원 manifold with boundary $\overline{\mathcal{L}}(x,y)$의 interior이고, 그 boundary는

    $$\bigsqcup_{\lvert z\rvert=\lvert x\rvert-1}\mathcal{L}(x,z)\times\mathcal{L}(z,y)$$

    이다.
:::

첫째 결과가 어떻게 나오는지 보자. $u\in\mathcal{M}(x,y)$를 따라 정의된 벡터장 $\xi$에 (3)의 좌변을 $\xi$ 방향으로 미분한 것을 대응시키는 선형사상 $D_u$를 $u$에서의 (3)의 *linearization*이라 부른다. 적당한 Sobolev space에서 보면 $D_u$의 kernel과 cokernel은 모두 유한차원이다. 이러한 operator를 *Fredholm operator*, $\dim\ker D_u-\dim\coker D_u$를 그 *index*라 부르고, $D_u$의 index는 $\mu_{\mathrm{CZ}}(\Psi_x)-\mu_{\mathrm{CZ}}(\Psi_y)$이다. $D_u$가 전사이면 implicit function theorem에 의해 $u$의 근방에서 $\mathcal{M}(x,y)$는 $\ker D_u$와 같은 차원의 manifold이고, 이 차원은 $D_u$의 index이다. 첫째 결과는 generic $J$에 대하여 모든 $D_u$가 전사라는 것에서 나온다. 둘째와 셋째 결과에서 compactness가 필요한 부분을 조금 더 설명하자. [명제 6](#prop6){: data-lid="exejs" }에 의해 $\mathcal{M}(x,y)$의 원소들의 energy는 모두 $\mathcal{A}_H(x)-\mathcal{A}_H(y)$로 같으므로, 이들의 수열의 극한에서 일어나는 일은 두 가지이다. 하나는 Morse homology에서와 같이 trajectory가 끊어지는 것이다.

{% diagram Math/Symplectic_Geometry/Hamiltonian_Floer_Homology-1.svg width="41.06em" alt="Floer 방정식의 해: 왼쪽은 periodic orbit x에서 y로 가는 cylinder u이고, 오른쪽은 극한에서 z를 거치는 두 cylinder u_1, u_2로 끊어진 것이다" %}

다른 하나는 [§J-holomorphic curves, ⁋명제 8](/ko/math/symplectic_geometry/j_holomorphic_curves#prop8){: data-lid="093se" }에서와 같이 energy가 한 점에 집중되어 $J_t$-holomorphic sphere $v:S^2\rightarrow M$이 떨어져 나가는 것이다. (3)에서 $X_{H_t}$를 포함하는 항은 미분을 포함하지 않으므로 한 점의 근방을 확대하면 사라지고, 극한에서는 $H=0$인 방정식이 남는다. 그런데 [§J-holomorphic curves, ⁋명제 6](/ko/math/symplectic_geometry/j_holomorphic_curves#prop6){: data-lid="pqubl" }에 의해 $v$의 energy는 $\int_{S^2}v^\ast\omega$이고, 이는 (2)에 의해 $0$이므로 $v$는 상수함수이다. 따라서 (2)를 가정하면 끊어지는 현상만이 남는다.

::: 정의 12
(2)를 가정하자. $H$가 nondegenerate이고 $J$가 [정리 11](#thm11){: data-lid="k70kg" }을 만족할 때, $CF_k(H)$를 $\lvert x\rvert=k$인 $x\in\mathcal{P}(H)$들을 basis로 갖는 $\mathbb{Z}/2$-벡터공간이라 하고 $d:CF_k(H)\rightarrow CF_{k-1}(H)$를

$$dx=\sum_{\lvert y\rvert=k-1}\#\mathcal{L}(x,y)y$$

로 정의한다. 여기서 $\#\mathcal{L}(x,y)$는 원소의 개수를 $2$로 나눈 나머지이다.
:::

::: 명제 13
$d^2=0$이다.
:::
::: 증명
$\lvert y\rvert=\lvert x\rvert-2$일 때 $d^2x$에서 $y$의 계수는 [정리 11](#thm11){: data-lid="ie0vk" }의 셋째 결과에 의해 $\overline{\mathcal{L}}(x,y)$의 경계점의 개수를 $2$로 나눈 나머지이고, compact 1차원 manifold with boundary의 경계점의 개수는 짝수이다.
:::

이 complex $CF_\bullet(H)=CF_\bullet(H,J)$를 *Floer complex*라 부르고, 그 homology $HF_\bullet(H,J)$를 $H$의 *Hamiltonian Floer homology*라 부른다. Morse homology에서와 같이 trajectory에 부호를 주면 정수 계수의 complex도 정의할 수 있다. 이를 위해서는 $\mathcal{M}(x,y)$들에 gluing과 compatible한 방향을 주어야 하는데, 이 글에서는 $\mathbb{Z}/2$ 계수만을 사용한다.

## 불변성

Floer homology가 $H$와 $J$에 의존하지 않음을 보이기 위하여 continuation map을 사용한다. $(H^0,J^0)$과 $(H^1,J^1)$이 [정의 12](#def12){: data-lid="ph0x9" }의 조건을 만족한다 하고, $s\leq-1$에서 $(H^0,J^0)$이고 $s\geq 1$에서 $(H^1,J^1)$인 $C^\infty$ 족 $(H^s,J^s)_{s\in\mathbb{R}}$를 택하자. $x\in\mathcal{P}(H^0)$과 $y\in\mathcal{P}(H^1)$에 대하여, 방정식

$$\frac{\partial u}{\partial s}+J_t^s(u)\left(\frac{\partial u}{\partial t}-X_{H_t^s}(u)\right)=0\tag{5}$$

의 해로서 (4)를 만족하는 것들의 집합을 $\mathcal{N}(x,y)$로 적는다. [명제 6](#prop6){: data-lid="f7i7i" }의 증명에서 $H$가 $s$에 의존한다는 것을 고려하면

$$\frac{d}{\dd{s}}\mathcal{A}_{H^s}(u(s,-))=-\int_0^1\left\lvert\frac{\partial u}{\partial s}\right\rvert^2\dd{t}-\int_0^1\frac{\partial H_t^s}{\partial s}(u)\dd{t}$$

이므로, $\mathcal{N}(x,y)$의 원소의 energy는

$$E(u)=\mathcal{A}_{H^0}(x)-\mathcal{A}_{H^1}(y)-\int_{-1}^1\int_0^1\frac{\partial H_t^s}{\partial s}(u)\dd{t}\dd{s}$$

이고, 이는 $x$, $y$와 $(H^s)$에만 의존하는 상수 이하이다. 따라서 [정리 11](#thm11){: data-lid="0ujxt" }과 같은 해석적 결과가 (5)에 대해서도 성립한다. 이제 (5)는 $s$ 방향의 평행이동에 대해 불변이 아니므로 $\mathbb{R}$의 작용이 없고, generic $(H^s,J^s)$에 대하여 $\mathcal{N}(x,y)$는 $\lvert x\rvert-\lvert y\rvert$차원 manifold이다. 이 차원이 $0$이면 $\mathcal{N}(x,y)$는 유한집합이고, 차원이 $1$이면 $\mathcal{N}(x,y)$는 compact 1차원 manifold with boundary의 interior이며 그 boundary는

$$\bigsqcup_{\lvert x'\rvert=\lvert x\rvert-1}\mathcal{L}(x,x')\times\mathcal{N}(x',y)\sqcup\bigsqcup_{\lvert y'\rvert=\lvert x\rvert}\mathcal{N}(x,y')\times\mathcal{L}(y',y)\tag{6}$$

이다. 이 결과와, $(H^s,J^s)$를 하나의 매개변수에 대하여 변화시킨 경우의 같은 결과도 진술만 한다.

::: 정리 14
$\Phi(x)=\sum_{\lvert y\rvert=\lvert x\rvert}\#\mathcal{N}(x,y)y$로 정의된 $\Phi:CF_\bullet(H^0,J^0)\rightarrow CF_\bullet(H^1,J^1)$은 chain map이고, isomorphism $HF_\bullet(H^0,J^0)\cong HF_\bullet(H^1,J^1)$을 유도한다. 이 isomorphism은 $(H^s,J^s)$의 선택과 무관하다.
:::
::: 증명
$\lvert y\rvert=\lvert x\rvert-1$일 때 (6)의 점의 개수는 짝수이고, 이는 $(\Phi d+d\Phi)(x)$에서 $y$의 계수가 $0$이라는 것이다. 즉 $\Phi$는 chain map이다.

두 선택 $(H^s,J^s)$와 $(\tilde{H}^s,\tilde{J}^s)$에 대한 chain map을 $\Phi$, $\tilde{\Phi}$라 하고, 두 족을 끝점을 고정한 채 잇는 generic한 족 $(H^{s,r},J^{s,r})_{r\in[0,1]}$을 택하자. $\lvert y\rvert=\lvert x\rvert+1$일 때, 각각의 $r$에 대한 (5)의 해들을 모은 공간의 차원은 $\lvert x\rvert-\lvert y\rvert+1=0$이고, 이들의 개수를 세어 $K:CF_\bullet(H^0,J^0)\rightarrow CF_{\bullet+1}(H^1,J^1)$을 정의한다. $\lvert y\rvert=\lvert x\rvert$이면 이 공간의 차원은 $1$이고, 그 끝점은 $r=0$, $r=1$에서의 해와 $\mathcal{L}(x,x')$ 또는 $\mathcal{L}(y',y)$의 원소로 끊어진 것들이므로 $\Phi+\tilde{\Phi}=dK+Kd$이다. 따라서 $\Phi$와 $\tilde{\Phi}$는 homology에서 같은 homomorphism을 유도한다.

$(H^1,J^1)$에서 $(H^2,J^2)$로의 족을 $s$ 방향으로 충분히 멀리 평행이동하여 $(H^0,J^0)$에서 $(H^1,J^1)$로의 족에 이어 붙이면, gluing에 의해 이 족에 대한 chain map은 두 chain map의 합성이다. 그러므로 위에서 보인 것에 의해, 족들이 homology에 유도하는 homomorphism은 합성과 compatible하다. 마지막으로 $s$와 무관한 족 $(H^0,J^0)$에 대해서는 $\mathcal{N}(x,y)=\mathcal{M}(x,y)$이고, [정리 11](#thm11){: data-lid="g5no4" }의 첫째 결과와 [명제 6](#prop6){: data-lid="ox5hb" }에 의해 $\lvert x\rvert=\lvert y\rvert$이면 이는 $x=y$일 때 한 점, $x\neq y$일 때 공집합이다. $x$가 nondegenerate이므로 상수인 해 $u(s,t)=x(t)$에서의 linearization은 isomorphism이고, 따라서 이 족도 $\Phi$를 정의하는 데 사용할 수 있다. 즉 $\Phi=\id$이다. 이를 $(H^0,J^0)$에서 $(H^1,J^1)$로 갔다가 돌아오는 족에 적용하면 $\Phi$가 isomorphism을 유도함을 안다.
:::

따라서 $HF_\bullet(H,J)$는 $(M,\omega)$에만 의존한다. 이를 계산하기 위해서는 하나의 $H$에 대해서만 계산하면 충분하고, [명제 2](#prop2){: data-lid="f51th" }와 [명제 10](#prop10){: data-lid="33bod" }에 의해 작은 Morse function이 자연스러운 선택이다. 이 때 basis와 차수는 $-h$의 Morse complex의 것과 같고, differential을 비교하는 것이 다음의 결과이다. 이 역시 진술만 한다.

::: 정리 15 (Floer, Salamon–Zehnder)
(2)를 가정하자. $h$가 Morse function이고 $J$가 $t$와 무관한 compatible almost complex structure로서 $(-h,g_J)$가 Morse–Smale이라 하자. 그럼 충분히 작은 $\varepsilon>0$에 대하여, $\lvert x\rvert-\lvert y\rvert\leq 1$인 $x,y\in\mathcal{P}(\varepsilon h)$ 사이의 (3)의 해는 모두 $t$와 무관하고, 이들에서 (3)의 linearization은 전사이다.
:::

여기서 Morse–Smale은 [\[미분다양체\] §Morse homology, ⁋정의 5](/ko/math/manifolds/morse_homology#def5){: data-lid="sqhig" }의 뜻이고, 특히 $g_J$는 $-h$에 adapted이다. 이러한 $h$와 $J$는 항상 존재한다. 임의의 Morse function을 critical point들의 근방에서 $M$의 diffeomorphism과 합성하여, 각각의 critical point의 근방의 Darboux coordinate에서 $h$가 상수와 $\sum(\pm x_i^2\pm y_i^2)$의 합이 되도록 할 수 있다. 이 근방에서 $J$를 표준적인 것으로 두면 $g_J$는 adapted이고, 이 근방 밖에서 $J$를 조금 바꾸어 Morse–Smale 조건을 얻는다. Metric을 $g_J$ 꼴인 것들 안에서만 바꾸어도 이 조건을 얻을 수 있다는 것은 진술만 한다.

::: 정리 16
(2)를 만족하는 closed symplectic manifold $(M,\omega)$와 [정의 12](#def12){: data-lid="fn5l4" }의 조건을 만족하는 $(H,J)$에 대하여

$$HF_k(H,J)\cong H_k(M;\mathbb{Z}/2)$$

이다.
:::
::: 증명
[정리 15](#thm15){: data-lid="w1rim" }의 $h$, $J$와 $\varepsilon$을 택하자. [명제 2](#prop2){: data-lid="3hnm9" }와 [명제 10](#prop10){: data-lid="ojlzt" }에 의해 $CF_k(\varepsilon h)$의 basis는 $\ind_p(-\varepsilon h)=k$인 $p\in\Crit(h)$들이다. $t$와 무관한 (3)의 해는 $-\varepsilon h$의 negative gradient flow의 integral curve이므로, $\lvert p\rvert-\lvert q\rvert=1$일 때 $\mathcal{L}(p,q)$는 $-\varepsilon h$에 대하여 $p$에서 $q$로 가는 trajectory들의 집합이다. 따라서 $CF_\bullet(\varepsilon h)$는 $(-\varepsilon h,g_J)$의 Morse complex $C_\bullet(-\varepsilon h;\mathbb{Z}/2)$와 같고, [\[미분다양체\] §Morse homology, ⁋정리 20](/ko/math/manifolds/morse_homology#thm20){: data-lid="v8o7l" }에 의해 그 homology는 $H_\bullet(M;\mathbb{Z}/2)$이다. 

$J$는 generic하게 택한 것이 아니지만, generic $J'$이 $J$에 충분히 가까우면 $J$와 $J'$에 대한 differential은 같다. 우선 차수의 차이가 $1$인 $J$의 해들에서 linearization이 전사이므로, 이들 각각의 근방에는 평행이동을 제외하고 $J'$의 해가 정확히 하나 있다. 거꾸로 $J'\rightarrow J$일 때 차수의 차이가 $1$인 $J'$의 해들의 극한은 compactness에 의해 $J$의 해이거나 $J$의 해들로 끊어진 것이다. [정리 15](#thm15){: data-lid="ks9m4" }에 의해 차수의 차이가 $1$ 이하인 $J$의 해는 $-\varepsilon h$의 trajectory이고, $(-h,g_J)$가 Morse–Smale이므로 그 중 상수가 아닌 것은 차수의 차이가 정확히 $1$이다. 그러므로 끊어진 각각의 조각에서 차수의 차이는 $1$ 이상이고, 그 합이 $1$이므로 조각은 하나뿐이다. 즉 $J'$이 $J$에 충분히 가까우면 차수의 차이가 $1$인 $J'$의 해는 모두 $J$의 해의 근방에 있다. 이제 [정리 14](#thm14){: data-lid="bpsed" }에 의해 원하는 결과를 얻는다.
:::

## Arnold conjecture

::: 따름정리 17
$(M,\omega)$가 (2)를 만족하는 closed symplectic manifold이고 $H:S^1\times M\rightarrow\mathbb{R}$이 nondegenerate이면

$$\#\mathcal{P}(H)\geq\sum_k\dim H_k(M;\mathbb{Z}/2)$$

이다. 특히 $\varphi_H^1$은 우변 이상의 개수의 fixed point를 갖는다.
:::
::: 증명
$\#\mathcal{P}(H)$는 $CF_\bullet(H)$의 차원이고, 이는 그 homology의 차원 이상이다. 서로 다른 $x\in\mathcal{P}(H)$는 서로 다른 fixed point $x(0)$을 주므로 [정리 16](#thm16){: data-lid="t9bqa" }에서 결론을 얻는다.
:::

더 정확한 결과도 얻는다. $\mathcal{P}(H)$가 유한집합이므로 $CF_\bullet(H)$는 유한 개의 차수에서만 $0$이 아니고, 차수를 평행이동하면 [\[미분다양체\] §Morse 부등식, ⁋보조정리 1](/ko/math/manifolds/morse_inequalities#lem1){: data-lid="xcddz" }을 적용할 수 있다. 이로부터 차수가 $k$인 $x\in\mathcal{P}(H)$의 개수가 $H_k(M;\mathbb{Z}/2)$의 차원 이상이라는 것과, 가장 낮은 차수부터 취한 이들의 alternating sum에 대한 부등식이 나온다. $\varphi$가 Hamiltonian diffeomorphism이 아니면 이러한 결과는 성립하지 않는다. 가령 $\mathbb{T}^2=\mathbb{R}^2/\mathbb{Z}^2$에 $\omega=\dd{x}\wedge\dd{y}$를 주면, $0<a<1$에 대한 평행이동 $(x,y)\mapsto(x+a,y)$는 symplectomorphism이고 identity와 symplectomorphism들을 통해 이어지지만 fixed point를 갖지 않는다. 이 평행이동을 생성하는 벡터장 $a\partial_x$에 대하여 $\iota_{a\partial_x}\omega=a\dd{y}$는 closed form이지만 exact form이 아니다.

::: 예시 18
$\mathbb{T}^2=\mathbb{R}^2/\mathbb{Z}^2$, $\omega=\dd{x}\wedge\dd{y}$ 위의 함수

$$H(x,y)=\varepsilon(\cos 2\pi x+\cos 2\pi y),\qquad\varepsilon>0$$

를 생각하자. $H$의 critical point는 최대점 $(0,0)$, saddle $(1/2,0)$, $(0,1/2)$와 최소점 $(1/2,1/2)$이다. Contractible한 loop는 $\mathbb{R}^2$의 loop로 lift되고 $X_H=(\partial_yH,-\partial_xH)$를 미분한 행렬의 norm은 $4\pi^2\varepsilon$ 이하이므로, $\varepsilon<1/2\pi$이면 [명제 2](#prop2){: data-lid="4gtw4" }의 증명에서와 같이 $\mathcal{P}(H)$는 네 개의 constant orbit으로 이루어진다. 최대점, 두 saddle, 최소점의 차수는 차례대로 $0,1,1,2$이고 $H_k(\mathbb{T}^2;\mathbb{Z}/2)$의 차원은 $1,2,1$이므로 $d=0$이다.

이제 $\varepsilon>1/2\pi$이고 $2\pi\varepsilon\not\in\mathbb{Z}$라 하자. 최대점에서 $\Hess(H)=-4\pi^2\varepsilon\id$이므로 $\Psi(t)=e^{4\pi^2\varepsilon tJ_0}$이고, [예시 9](#ex9){: data-lid="63biu" }에 의해 $k<2\pi\varepsilon<k+1$이면 그 차수는 $-2k$이다. 마찬가지로 최소점에서 $\Psi(t)=e^{-4\pi^2\varepsilon tJ_0}$이므로 그 차수는 $2k+2$이다. Saddle에서 $\Psi(1)$의 고윳값은 $e^{\pm4\pi^2\varepsilon}$이고, $\varepsilon$을 $0$으로 줄이는 동안 $1$이 되지 않으므로 [정리 8](#thm8){: data-lid="ekroi" }의 조건 1에 의해 차수는 여전히 $1$이다. 즉 네 constant orbit은 모두 nondegenerate이고 이들의 차수는 $-2k,1,1,2k+2$이다. 만일 $\mathcal{P}(H)$가 이들로만 이루어져 있다면 $H$는 nondegenerate이고 $k\geq 1$로부터 $CF_0(H)=0$이므로, $HF_0(H)\cong H_0(\mathbb{T}^2;\mathbb{Z}/2)\neq 0$에 모순이다. 따라서 $H$는 상수가 아닌 contractible 1-periodic orbit을 갖는다.
:::

## 일반적인 symplectic manifold

(2)를 가정하지 않으면 세 가지가 달라진다. 우선 $\mathcal{A}_H$와 차수는 $x$가 아니라 $x$와 그 capping disk의 쌍 $(x,\bar{x})$에 대하여 정의된다. $\bar{x}$에 sphere $A\in\pi_2(M)$을 붙인 것을 $\bar{x}\#A$로 적자. $\bar{x}$를 $\bar{x}\#A$로 바꾸면 $\Psi_x$에는 degree가 $A$ 위에서 $c_1(TM)$을 적분한 값인 loop가 곱해지므로, 정의와 [정리 8](#thm8){: data-lid="j7yjj" }의 조건 2로부터

$$\mathcal{A}_H(x,\bar{x}\#A)=\mathcal{A}_H(x,\bar{x})-\omega(A),\qquad\lvert(x,\bar{x}\#A)\rvert=\lvert(x,\bar{x})\rvert-2c_1(A)\tag{7}$$

이다. 여기서 $\omega(A)$와 $c_1(A)$는 $\omega$와 $c_1(TM)$을 $A$ 위에서 적분한 값이다. $\omega$와 $c_1$의 값이 모두 같은 capping disk들을 동일시하면, $\Gamma=\pi_2(M)/(\ker\omega\cap\ker c_1)$이 이 쌍들에 작용한다. 둘째로, $x$에서 $y$로 가는 해의 energy가 bounded가 아닐 수 있으므로 무한합이 필요하고, 계수로 $\mathbb{Z}/2$ 대신 다음의 ring을 사용한다.

$$\Lambda_\omega=\left\{\sum_{A\in\Gamma}a_Aq^A\mid\text{$a_A\in\mathbb{Z}/2$, 임의의 $C\in\mathbb{R}$에 대하여 $a_A\neq 0$이고 $\omega(A)\leq C$인 $A$는 유한 개}\right\}$$

이는 [§양자 코호몰로지, ⁋정의 1](/ko/math/symplectic_geometry/quantum_cohomology#def1){: data-lid="zy0w6" }의 Novikov ring과 같은 finiteness 조건으로 정의되지만, $J$-holomorphic curve로 나타나는 class만이 아니라 $\Gamma$의 모든 원소를 지수로 허용한다. $q^A$는 $(x,\bar{x})$를 $(x,\bar{x}\#A)$로 보내고, Floer complex는 각각의 $x\in\mathcal{P}(H)$마다 capping disk를 하나씩 택한 것을 basis로 갖는 free $\Lambda_\omega$-module이다. 셋째로, 상수가 아닌 $J$-holomorphic sphere가 존재하여 [정리 11](#thm11){: data-lid="e1yfm" }의 compactness가 성립하지 않을 수 있다.

::: 예시 19
$S^2$에 [§운동량 사상, ⁋예시 7](/ko/math/symplectic_geometry/moment_map#ex7){: data-lid="ntzve" }의 $\omega=\dd{\theta}\wedge\dd{h}$를 주고, $c>0$, $c\not\in 2\pi\mathbb{Z}$에 대하여 $H=ch$라 하자. $X_H=c\partial_\theta$이므로 $\varphi_H^t$는 $z$축 둘레의 각 $ct$의 회전이고, $\mathcal{P}(H)$는 북극 $N$과 남극 $S$로 이루어진다. 이는 $\sum_k\dim H_k(S^2;\mathbb{Z}/2)=2$와 일치한다.

$k<c/2\pi<k+1$이라 하고, $N$과 $S$의 capping disk로 상수함수를 택하자. $N$의 근방에서 $r^2=x^2+y^2$이라 하면 $h=\sqrt{1-r^2}$이므로 $\dd{\theta}\wedge\dd{h}$는 $N$에서 $r\dd{r}\wedge\dd{\theta}=\dd{x}\wedge\dd{y}$이고, $\varphi_H^t$는 $J_0$의 방향으로의 회전이다. 따라서 $\Psi_N(t)=e^{ctJ_0}$이고 [예시 9](#ex9){: data-lid="x0fv0" }에 의해 $\lvert N\rvert=-(2k+1)+1=-2k$이다. $S$의 근방에서는 $h=-\sqrt{1-r^2}$이므로 $\omega$는 $S$에서 $-\dd{x}\wedge\dd{y}$이고, 같은 회전이 $J_0$의 반대 방향의 회전이 되어 $\lvert S\rvert=(2k+1)+1=2k+2$이다. $k=0$이면 이는 각각 $0$과 $2$이고, $c$가 $2\pi$의 배수를 지날 때마다 상수함수를 capping disk로 갖는 $N$과 $S$의 차수는 $-2$와 $2$씩 바뀐다.

$\pi_2(S^2)$의 generator $A=[S^2]$에 대하여 $\omega(A)=4\pi$이고 $c_1(A)=2$이므로, (7)에 의해 capping disk를 바꾸면 차수는 $4$의 배수만큼 바뀐다. $k$의 값과 무관하게 $-2k$와 $2k+2$는 $4$를 법으로 $0$과 $2$를 하나씩 이룬다. 즉 각각의 orbit의 차수는 $c$에 따라 바뀌지만, 모든 capping disk를 함께 생각하면 차수들의 집합은 바뀌지 않는다. $S^2$에서 $\omega(A)=2\pi c_1(A)$이고, 이와 같이 $\omega$와 $c_1$이 비례하는 경우에는 아래에서 설명하는 것과 같이 (2)가 성립하지 않더라도 Floer complex가 정의된다. 모든 차수가 짝수이므로 $d=0$이고, Floer homology는 $N$과 $S$를 basis로 갖는 rank $2$의 free $\Lambda_\omega$-module이다.
:::

Compactness의 문제는 $J$-holomorphic sphere들이 이루는 공간의 차원에 달려 있다. $\pi_2(M)$ 위에서 $[\omega]$와 $c_1$이 양의 상수배로 비례하는 *monotone*인 경우는 Floer가 1989년에 다루었고, H. Hofer와 D. Salamon, K. Ono는 1995년에 이를 $\omega(A)>0$이고 $3-n\leq c_1(A)<0$인 $A\in\pi_2(M)$이 없는 경우로 확장하였다. 상수가 아닌 $J$-holomorphic sphere는 다른 sphere $w$와 degree가 $2$ 이상인 holomorphic map $\psi:S^2\rightarrow S^2$의 합성 $w\circ\psi$로 쓸 수 있을 때 *multiple cover*라 하고, 그렇지 않을 때 *simple*이라 한다. Generic $J$에 대하여 class가 $A$인 simple sphere들의 공간의 complex dimension은 [§Stable maps의 moduli space, ⁋명제 5](/ko/math/symplectic_geometry/stable_maps#prop5){: data-lid="1crb0" }에서 marked point가 없고 genus가 $0$인 경우의 값인 $c_1(A)+n-3$이다. 따라서 $c_1(A)<3-n$이면 이러한 sphere는 없고, $3-n\leq c_1(A)<0$인 경우는 이들의 가정이 배제한다. Multiple cover는 simple sphere를 거치므로, 이 가정에서는 generic $J$에 대하여 $c_1(A)<0$인 $J$-holomorphic sphere가 나타나지 않고, 차수의 차이가 $2$ 이하인 해들의 공간에서 sphere가 떨어져 나가는 일을 차원을 세어 배제할 수 있다.

일반적인 경우에는 $c_1$의 값이 음수인 simple sphere $w$가 있을 수 있다. 이 때 $J$를 어떻게 바꾸어도 $w$가 있는 한 $w\circ\psi$들이 함께 있고, $\psi$의 degree $k$가 커지면 이들의 class에 대한 위의 값은 음수가 되지만 $w\circ\psi$들이 이루는 공간의 차원은 오히려 커진다. 그러므로 $J$를 바꾸는 것만으로는 transversality를 얻을 수 없다. K. Fukaya와 K. Ono, G. Liu와 G. Tian, 그리고 Y. Ruan은 [§Stable maps의 moduli space, ⁋명제 6](/ko/math/symplectic_geometry/stable_maps#prop6){: data-lid="fhq5v" }의 virtual fundamental class와 같은 종류의 방법으로 이를 해결하였다. 이 방법은 유한한 automorphism group의 크기로 나누는 것을 포함하므로 계수가 $\mathbb{Q}$이다.

::: 정리 20 (Fukaya–Ono, Liu–Tian, Ruan)
임의의 closed symplectic manifold $(M,\omega)$와 nondegenerate $H:S^1\times M\rightarrow\mathbb{R}$에 대하여

$$\#\mathcal{P}(H)\geq\sum_k\dim H_k(M;\mathbb{Q})$$

이다.
:::

M. Abouzaid와 A. Blumberg는 2021년에 Morava $K$-theory를 계수로 갖는 Floer homology를 구성하여, 임의의 소수 $p$에 대하여 우변을 $\sum_k\dim H_k(M;\mathbb{F}_p)$로 바꾼 부등식도 모든 closed symplectic manifold에서 성립함을 보였다. S. Bai와 G. Xu는 2022년에 정수 계수의 Floer homology를 구성하여, $H_\bullet(M;\mathbb{Z})$의 torsion을 모든 소수에 대하여 동시에 고려한 하한을 얻었다. Arnold의 원래 예상은 모든 fixed point가 nondegenerate일 때 $\varphi_H^1$의 fixed point의 개수가 $M$ 위의 Morse function이 가질 수 있는 critical point의 개수의 최솟값 이상이라는 것으로, homology의 차원의 합에 대한 위의 결과들보다 강하다.

---

**참고문헌**

**[Sal]** D. Salamon, *Lectures on Floer homology*, in *Symplectic Geometry and Topology*, IAS/Park City Mathematics Series **7**, American Mathematical Society, 1999, 143–229.  
**[AD]** M. Audin and M. Damian, *Morse Theory and Floer Homology*, Universitext, Springer, 2014.  
**[MS]** D. McDuff and D. Salamon, *J-holomorphic Curves and Symplectic Topology*, 2nd ed., AMS Colloquium Publications **52**, American Mathematical Society, 2012.  
**[Flo]** A. Floer, *Symplectic fixed points and holomorphic spheres*, Comm. Math. Phys. **120** (1989), 575–611.  
**[SZ]** D. Salamon and E. Zehnder, *Morse theory for periodic solutions of Hamiltonian systems and the Maslov index*, Comm. Pure Appl. Math. **45** (1992), 1303–1360.  
**[FHS]** A. Floer, H. Hofer and D. Salamon, *Transversality in elliptic Morse theory for the symplectic action*, Duke Math. J. **80** (1995), 251–292.  
**[HS]** H. Hofer and D. Salamon, *Floer homology and Novikov rings*, in *The Floer Memorial Volume*, Progress in Mathematics **133**, Birkhäuser, 1995, 483–524.  
**[Ono]** K. Ono, *On the Arnold conjecture for weakly monotone symplectic manifolds*, Invent. Math. **119** (1995), 519–537.  
**[FO]** K. Fukaya and K. Ono, *Arnold conjecture and Gromov–Witten invariant*, Topology **38** (1999), 933–1048.  
**[LT]** G. Liu and G. Tian, *Floer homology and Arnold conjecture*, J. Differential Geom. **49** (1998), 1–74.  
**[Rua]** Y. Ruan, *Virtual neighborhoods and pseudo-holomorphic curves*, Turkish J. Math. **23** (1999), 161–231.  
**[AB]** M. Abouzaid and A. J. Blumberg, *Arnold Conjecture and Morava K-theory*, arXiv:2103.01507.  
**[BX]** S. Bai and G. Xu, *Arnold conjecture over integers*, arXiv:2209.08599.

---
