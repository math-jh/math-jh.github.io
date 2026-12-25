---
title: "J-holomorphic curves"
description: "사교다양체 위의 양립할 수 있는 거의 복소구조와 J-복소정칙 곡선을 정의하고, 에너지 등식과 가제거 특이점, 그로모프 컴팩트성 정리를 개괄한다."
excerpt: "거의 복소구조에 대한 복소정칙 곡선과 그로모프 컴팩트성"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/j_holomorphic_curves
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2023-06-01
weight: 8

published: false
---

[§사교다양체](/ko/math/symplectic_geometry/symplectic_manifold){: data-lid="6ytny" }에서 우리는 symplectic form $\omega$로 부여된 manifold $(M, \omega)$의 기본 성질을 살펴 보았다. 1985년 M. Gromov는 *almost complex structure* $J$를 도입하여, 두 종류의 기하학(complex 측면과 symplectic 측면)을 한 manifold 위에서 *맞물려* 다룰 수 있는 framework을 제시하였다. 그 결과 등장하는 *J-holomorphic curve*는 Gromov-Witten 이론과 Floer theory의 근간이 되는 객체이다.

본 글에서는 compatible almost complex structure의 정의로부터 출발하여, J-holomorphic curve의 정의와 그 기본 성질 (energy identity, removable singularity), 그리고 Gromov compactness theorem의 statement까지 개괄한다.

## Compatible almost complex structure

::: 정의 1
Manifold $M$의 *almost complex structure<sub>거의 복소구조</sub>*란 tangent bundle 위의 endomorphism $J: TM \rightarrow TM$로 $J^2 = -\id_{TM}$을 만족하는 것이다. $(M, J)$를 *almost complex manifold*라 부른다.
:::

Symplectic manifold $(M, \omega)$ 위에서는 $J$가 $\omega$와 어떤 *호환성*을 가질 때 특히 유용하다.

::: 정의 2
$(M, \omega)$를 symplectic manifold라 하자. Almost complex structure $J$가 $\omega$와 *compatible*하다는 것은 다음 두 조건을 만족함을 의미한다.

1. **Tameness:** 임의의 nonzero $v \in TM$에 대해 $\omega(v, Jv) > 0$.
2. **Compatibility:** $\omega(Jv, Jw) = \omega(v, w)$가 모든 $v, w \in TM$에 대해 성립.

Tameness만 만족하는 경우 *$\omega$-tame*이라 하고, 두 조건 모두 만족하면 *$\omega$-compatible* (또는 *$\omega$-calibrated*)이라 한다.
:::

Compatible $J$가 주어지면

$$g_J(v, w) := \omega(v, J w)$$

은 symmetric positive-definite bilinear form, 즉 *Riemannian metric*이 된다. 이로써 $(M, \omega, J)$는 *almost Kähler structure*를 갖는다. 만일 $J$가 $M$의 어떤 complex manifold 구조에서 오는 것이면 $J$를 *integrable*이라 하며 ([\[복소기하학\] §거의 복소구조, ⁋정의 8](/ko/math/complex_geometry/almost_complex_structures#def8){: data-lid="x1kg1" }), 이는 $J$의 Nijenhuis tensor $N_J$가 $0$인 것과 동치이다. ([\[복소기하학\] §거의 복소구조, ⁋정리 12](/ko/math/complex_geometry/almost_complex_structures#thm12){: data-lid="zym09" }) $J$가 integrable이면 $(M, \omega, J, g_J)$는 Kähler manifold이다.

::: 명제 3
임의의 symplectic manifold $(M, \omega)$ 위에는 compatible almost complex structure $J$가 존재한다. 더욱이 compatible $J$들의 공간 $\mathcal{J}(M, \omega)$는 contractible (특히 path-connected) 하다.
:::

::: 증명
Partition of unity를 사용하여 $M$ 위에 Riemannian metric $g$를 하나 잡고, bundle automorphism $A: TM \rightarrow TM$을 $\omega(v, w) = g(Av, w)$로 정의하자. $\omega$가 non-degenerate이므로 $A$는 invertible이고, $\omega$의 skew-symmetry에 의해 $A$는 $g$에 대해 skew-adjoint, 즉 $A^\ast = -A$이다. 따라서 $A^\ast A = -A^2$는 positive-definite symmetric이며, 그 square root $P := (A^\ast A)^{1/2}$는 $A$와 commute한다. 이제 polar decomposition $A = JP$, 즉 $J := AP^{-1}$을 생각하면 $J^\ast J = P^{-1}A^\ast A P^{-1} = \id$이고 $J^\ast = P^{-1}A^\ast = -AP^{-1} = -J$이므로, $J^{-1} = J^\ast = -J$로부터 $J^2 = -\id$을 얻는다. 또한 $A$와 $J$가 commute하므로

$$\omega(v, Jv) = g(JPv, Jv) = g(Pv, v) > 0, \qquad \omega(Jv, Jw) = g(AJv, Jw) = g(Av, w) = \omega(v, w)$$

가 성립하여 $J$는 $\omega$-compatible이다.

이 구성은 $g$에 매끄럽게 의존하며, $g$가 이미 어떤 compatible $J$의 metric $g_J$였다면 위의 $A$는 $J$ 자신이고 $P = \id$이므로 $J$가 그대로 돌아온다. 즉 $g \mapsto J$는 Riemannian metric들의 공간에서 $\mathcal{J}(M, \omega)$로의 retraction이고, metric들의 공간은 convex하여 contractible이므로 $\mathcal{J}(M, \omega)$ 또한 contractible이다.
:::

[명제 3](#prop3){: data-lid="3rbox" }은 J-holomorphic curve 이론에서 핵심적인 출발점이다. Compatible $J$는 하나로 정해지지 않으므로 이를 *섭동*할 수 있고, 가령 다른 curve의 multiple cover가 아닌 J-holomorphic curve들의 moduli space는 generic $J$, 즉 $\mathcal{J}(M, \omega)$의 적당한 dense subset에 속하는 $J$에 대하여 manifold가 된다. 한편 $\mathcal{J}(M, \omega)$가 path-connected라는 것은 moduli space로부터 정의한 값이 $J$의 선택에 의존하지 않는다는 것을 보일 때 쓰인다.

## J-holomorphic curve의 정의

이제 도메인 측은 Riemann surface로 둔다. $(\Sigma, j)$를 $j^2 = -\id$를 만족하는 almost complex structure가 부여된 (실 2차원) closed surface라 하자.

::: 정의 4
Almost complex manifold $(M, J)$와 Riemann surface $(\Sigma, j)$에 대해, smooth map $u: \Sigma \rightarrow M$이 *J-holomorphic<sub>$J$-정칙</sub>* (또는 *pseudoholomorphic<sub>유사정칙</sub>*) 이라 함은 nonlinear *Cauchy-Riemann equation<sub>코시-리만 방정식</sub>*

$$\bar{\partial}_J u := \frac{1}{2}\big(\dd{u} + J \circ \dd{u} \circ j\big) = 0$$

을 만족함을 말한다. 등가적으로, $u$의 differential $\dd{u}: T\Sigma \rightarrow TM$이 $J$-linear, 즉 $\dd{u} \circ j = J \circ \dd{u}$를 만족함을 말한다.
:::

Local coordinate $z = s + it$를 $\Sigma$에 도입하고 $u = u(s, t)$로 쓰면 Cauchy-Riemann equation은

$$\frac{\partial u}{\partial s} + J(u) \frac{\partial u}{\partial t} = 0$$

의 형태가 된다. $J$가 integrable한 (즉 complex structure를 정의하는) 표준적인 경우 이는 통상적인 holomorphic map의 조건과 일치하며, 따라서 J-holomorphic curve는 holomorphic curve의 *almost complex* 일반화이다.

## Energy identity

J-holomorphic curve의 분석에서 핵심적인 양은 *energy<sub>에너지</sub>*이다. 

::: 정의 5
Smooth map $u: \Sigma \rightarrow M$의 *energy*는

$$E(u) := \frac{1}{2}\int_\Sigma \lvert \dd{u} \rvert^2_J d\mathrm{vol}_\Sigma$$

으로 정의된다. 여기서 $\lvert \dd{u} \rvert_J$는 $\Sigma$ 위의 metric과 $g_J$로 유도되는 Hilbert-Schmidt norm이고, $d\mathrm{vol}_\Sigma$는 그 metric의 면적 form이다. $\Sigma$ 위의 metric으로는 $j$와 compatible한 것, 즉 $j$가 각 tangent space에서 isometry가 되는 것을 택한다. 실 2차원에서 $\lvert \dd{u} \rvert^2_J d\mathrm{vol}_\Sigma$는 metric의 conformal rescaling $g \mapsto \lambda g$에 대해 불변이고 $j$와 compatible한 metric들은 서로 conformal하므로, $E(u)$는 이 선택에 의존하지 않는다.
:::

J-holomorphic curve의 결정적 성질은 energy가 *topological data*만으로 결정된다는 것이다.

::: 명제 6 (Energy identity)
$J$가 $\omega$-compatible하고 $u: \Sigma \rightarrow M$이 $J$-holomorphic이면

$$E(u) = \int_\Sigma u^\ast \omega = \omega \cdot u_\ast [\Sigma]$$

이 성립한다. 즉, energy는 $u$가 represent하는 homology class $\beta := u_\ast [\Sigma] \in H_2(M, \mathbb{Z})$에 대한 symplectic area $\omega \cdot \beta$와 일치한다.
:::

::: 증명
Compatibility $\omega(Jv, Jw) = \omega(v, w)$를 사용하면 임의의 벡터 $v \in T_p \Sigma$에 대해

$$\lvert \dd{u}(v) \rvert^2_J = \omega(\dd{u}(v), J \dd{u}(v)) = \omega(\dd{u}(v), \dd{u}(jv))$$

이며, 마지막 등식에서 $J \circ \dd{u} = \dd{u} \circ j$ (J-holomorphicity)을 사용하였다. $\Sigma$의 local orthonormal frame $\{ e_1, e_2 = je_1 \}$를 잡으면

$$\lvert \dd{u} \rvert^2_J = \lvert \dd{u}(e_1) \rvert^2_J + \lvert \dd{u}(e_2) \rvert^2_J = 2\omega(\dd{u}(e_1), \dd{u}(e_2)) = 2 u^\ast \omega(e_1, e_2)$$

이고, $d\mathrm{vol}_\Sigma(e_1, e_2) = 1$이므로 양변을 $d\mathrm{vol}_\Sigma$로 적분하면

$$E(u) = \int_\Sigma u^\ast \omega$$

이다. 우변은 cohomology class만에 의존하므로 $= \omega \cdot u_\ast [\Sigma]$이다.
:::

[명제 6](#prop6){: data-lid="xsmp2" }의 직접적 결과는, 고정된 homology class $\beta$를 represent하는 J-holomorphic curve들은 모두 *uniformly bounded energy*를 가진다는 것이다. 이 사실이 moduli space의 compactness 분석의 출발점이 된다.

반대로 $M$이 compact이면 energy는 그 homology class가 될 수 있는 것들을 유한 개로 제한한다. $\tau$를 $M$ 위의 closed $2$-form이라 하고 길이가 $1$인 두 tangent vector에서 $\lvert\tau\rvert$가 갖는 최댓값을 $\lVert\tau\rVert$라 하면, 위의 frame에서 $\lvert\dd{u}(e_1)\rvert_J=\lvert\dd{u}(e_2)\rvert_J$이므로

$$\lvert u^\ast\tau(e_1,e_2)\rvert\leq\lVert\tau\rVert\lvert\dd{u}(e_1)\rvert_J\lvert\dd{u}(e_2)\rvert_J=\lVert\tau\rVert u^\ast\omega(e_1,e_2)$$

이고, 이를 적분하면 $\lvert\int_\beta\tau\rvert\leq\lVert\tau\rVert(\omega\cdot\beta)$이다. $H^2(M,\mathbb{R})$의 basis를 represent하는 closed form $\tau_1,\ldots,\tau_k$에 이를 적용하면, 주어진 $C$에 대하여 $\omega\cdot\beta\leq C$이고 J-holomorphic curve가 represent하는 $\beta$에서 $\int_\beta\tau_i$들은 모두 bounded이다. $\int_\beta\tau_i$들은 $\beta$를 torsion을 제외하고 결정하고 $H_2(M,\mathbb{Z})$는 finitely generated이므로, 이러한 $\beta$는 유한 개뿐이다. 양변이 $\beta$에 대해 더해지므로 이 부등식과 결론은 J-holomorphic curve들이 represent하는 class들의 유한합인 $\beta$에 대해서도 성립한다.

## Removable singularity

$\Sigma$의 한 점 $p$의 근방에서 $p$를 뺀 곳에서만 정의된 J-holomorphic map의 경우, 다음 *removable singularity* 정리는 energy가 유한하면 그 map이 $p$까지 매끄럽게 확장됨을 보장한다. 그 증명에는 두 부등식이 필요하다. 이하에서 $\mathbb{C}$의 열린집합에는 표준적인 metric을 주고, $B_r(z)\subseteq\mathbb{C}$로 중심이 $z$이고 반지름이 $r$인 open disk를 나타낸다.

첫째는 *mean value inequality*이다. $(M, \omega)$가 compact이고 $J$가 $\omega$-compatible이면 $(M,\omega,J)$에만 의존하는 상수 $\varepsilon_0,C_0>0$이 존재하여, 임의의 $z\in\mathbb{C}$와 $r>0$, 임의의 J-holomorphic map $u:B_r(z)\rightarrow M$에 대하여

$$E(u)<\varepsilon_0\implies\lvert\dd{u}(z)\rvert_J^2\leq\frac{C_0}{r^2}E(u)\tag{1}$$

이 성립한다. 우리는 이 부등식을 증명 없이 받아들인다.

둘째는 *isoperimetric inequality*이다. $M$이 compact이므로 적당한 $\delta>0$이 존재하여, 모든 $x\in M$에 대해 $\exp_x$는 길이가 $\delta$보다 작은 tangent vector들의 집합에서 $x$로부터의 거리가 $\delta$보다 작은 점들의 집합으로의 diffeomorphism이다. $\gamma:\mathbb{R}/2\pi\mathbb{Z}\rightarrow M$이 길이 $\ell(\gamma)$가 $\delta$보다 작은 smooth loop이면 $\gamma$ 위의 점들은 $\gamma(0)$으로부터의 거리가 $\ell(\gamma)/2$ 이하이므로, $\gamma(\theta)=\exp_{\gamma(0)}\xi(\theta)$, $\lvert\xi(\theta)\rvert\leq\ell(\gamma)/2$인 smooth map $\xi:\mathbb{R}/2\pi\mathbb{Z}\rightarrow T_{\gamma(0)}M$이 유일하게 존재한다. 이제

$$f_\gamma:[0,1]\times\mathbb{R}/2\pi\mathbb{Z}\rightarrow M,\quad f_\gamma(\tau,\theta)=\exp_{\gamma(0)}(\tau\xi(\theta)),\qquad a(\gamma)=\int_{[0,1]\times\mathbb{R}/2\pi\mathbb{Z}}f_\gamma^\ast\omega$$

라 하자. $f_\gamma$는 $\tau=0$에서 상수이므로, $\tau$를 반지름으로 보면 $\gamma$를 boundary로 갖는 disk이다. 그럼 $\lvert\partial_\tau f_\gamma\rvert=\lvert\xi(\theta)\rvert\leq\ell(\gamma)/2$이고, $M$이 compact이므로 $\exp$와 그 inverse의 미분은 길이가 $\delta/2$ 이하인 tangent vector들 위에서 bounded이고 따라서 $\gamma$와 무관한 상수 $C$에 대하여 $\lvert\partial_\theta f_\gamma\rvert\leq C\lvert\gamma'(\theta)\rvert$이다. 또 $\omega(v,w)=-g_J(v,Jw)$로부터 $\lvert\omega(v,w)\rvert\leq\lvert v\rvert\lvert w\rvert$이므로, $C_1=C/2$라 하면

$$\lvert a(\gamma)\rvert\leq\int_0^{2\pi}\int_0^1\lvert\partial_\tau f_\gamma\rvert\lvert\partial_\theta f_\gamma\rvert\dd{\tau}\dd{\theta}\leq C_1\ell(\gamma)^2\tag{2}$$

이다.

::: 명제 7 (Removable singularity, Gromov)
$(M, \omega)$가 compact symplectic manifold이고 $J$가 $\omega$-compatible이라 하자. Punctured disk $D^\ast := \{ 0 < \lvert z \rvert < 1 \}$에서 정의된 J-holomorphic map $u: D^\ast \rightarrow M$이 finite energy $E(u) < \infty$를 가지면, $u$는 origin $0$까지 $C^\infty$-매끄럽게 확장된다.
:::
::: 증명
$0<r\leq1$에 대하여 $u$를 $\{0<\lvert z\rvert<r\}$로 제한한 것의 energy를 $E(r)$이라 하고, $r<1$일 때 $\gamma_r(\theta)=u(re^{i\theta})$라 하자. 극좌표의 orthonormal frame $e_1=\partial_r$, $e_2=r^{-1}\partial_\theta=je_1$에 대하여 $\lvert\dd{u}(e_1)\rvert_J=\lvert\dd{u}(e_2)\rvert_J$이므로

$$\lvert\dd{u}(re^{i\theta})\rvert_J^2=\frac{2}{r^2}\lvert\gamma_r'(\theta)\rvert^2\tag{3}$$

이다.

먼저 $r\rightarrow0$일 때 $\ell(\gamma_r)\rightarrow0$임을 보이자. $\lvert z\rvert=r<1/2$이면 $B_r(z)\subseteq\{0<\lvert w\rvert<2r\}$이고, $E(u)<\infty$이므로 $r\rightarrow0$일 때 $E(2r)\rightarrow0$이다. 따라서 $r$이 충분히 작으면 (1)을 $u\vert_{B_r(z)}$에 적용할 수 있고, (3)과 함께 $\lvert\gamma_r'(\theta)\rvert^2\leq C_0E(2r)/2$를 얻는다. 우변이 $0$으로 수렴하므로 $\ell(\gamma_r)\rightarrow0$이다.

이제 $r$이 충분히 작아 $s\leq r$인 모든 $\gamma_s$의 길이가 $\delta$보다 작다고 하고, $0<\rho<r$에 대하여

$$F:[\rho,r]\times[0,1]\times\mathbb{R}/2\pi\mathbb{Z}\rightarrow M,\qquad F(s,\tau,\theta)=f_{\gamma_s}(\tau,\theta)$$

를 생각하자. $\omega$가 closed이므로 스토크스 정리에 의해 boundary 위에서 $F^\ast\omega$를 적분한 값은 $0$이다. $F$는 $\tau=1$에서 $u(se^{i\theta})$이고, $\tau=0$에서는 $\theta$에 의존하지 않으므로 여기에서 $F^\ast\omega$의 적분은 $0$이다. 따라서

$$\int_{\{\rho\leq\lvert z\rvert\leq r\}}u^\ast\omega=a(\gamma_r)-a(\gamma_\rho)$$

이다. [명제 6](#prop6){: data-lid="lt0sn" }의 증명의 계산은 각 점에서 이루어지므로 좌변은 $u$를 이 annulus로 제한한 것의 energy이고, (2)에 의하여 이는 $C_1(\ell(\gamma_r)^2+\ell(\gamma_\rho)^2)$ 이하이다. $\rho\rightarrow0$이라 하면 $E(r)\leq C_1\ell(\gamma_r)^2$을 얻는다. 한편 Cauchy-Schwarz 부등식과 (3)에 의해

$$\ell(\gamma_r)^2\leq2\pi\int_0^{2\pi}\lvert\gamma_r'(\theta)\rvert^2\dd{\theta}=2\pi r\cdot\frac{1}{2}\int_0^{2\pi}\lvert\dd{u}(re^{i\theta})\rvert_J^2r\dd{\theta}=2\pi rE'(r)$$

이므로 $E(r)\leq2\pi C_1rE'(r)$이다. $C_1$을 더 큰 상수로 바꾸어 $\mu=1/(4\pi C_1)$이 $1$보다 작다고 해도 된다. 그럼 $2\mu E(r)\leq rE'(r)$이므로 $r^{-2\mu}E(r)$은 증가함수이고, 따라서 적당한 상수 $C_2$에 대하여 작은 $r$에서 $E(r)\leq C_2r^{2\mu}$이다. 이를 (1)에 다시 넣으면 $\lvert\dd{u}(z)\rvert_J^2\leq C_0\lvert z\rvert^{-2}E(2\lvert z\rvert)$로부터 적당한 상수 $C_3$에 대하여

$$\lvert\dd{u}(z)\rvert_J\leq C_3\lvert z\rvert^{\mu-1}\tag{4}$$

을 얻는다. $0<\lvert z\rvert\leq\lvert w\rvert$인 두 점 $z,w$를 반지름 방향의 선분과 원 $\lvert\cdot\rvert=\lvert z\rvert$의 호로 이으면, (4)에 의해 $u(z)$와 $u(w)$ 사이의 거리는

$$C_3\int_0^{\lvert w\rvert}t^{\mu-1}\dd{t}+\pi\lvert z\rvert\cdot C_3\lvert z\rvert^{\mu-1}\leq C_3\left(\frac{1}{\mu}+\pi\right)\lvert w\rvert^\mu$$

이하이다. $M$은 compact이므로 $z\rightarrow0$일 때 $u(z)$는 어떤 점 $x_0\in M$으로 수렴하고, $u(0)=x_0$으로 두면 $u$는 $0$까지 연속으로 확장된다.

매끄러움은 *elliptic regularity*로부터 따른다. 이는 $p>2$일 때 $\mathbb{R}^{2n}$의 열린집합에 값을 갖는 $W^{1,p}$ 함수 $u$, 즉 자신과 weak derivative가 $L^p$에 속하는 함수 $u$가 smooth almost complex structure $J$에 대하여 $\partial_su+J(u)\partial_tu=0$을 거의 모든 점에서 만족하면 $C^\infty$라는 정리로, 우리는 이를 증명 없이 받아들인다. $x_0$ 근방의 좌표를 잡아 $u$를 $0$의 근방에서 정의된 연속함수로 보자. $\mu<1$이므로 $2<p<2/(1-\mu)$인 $p$를 택할 수 있고, (4)와 $\int_{\lvert z\rvert<1}\lvert z\rvert^{(\mu-1)p}<\infty$에 의해 $0$ 밖에서 계산한 일차미분은 $L^p$에 속한다. 또 $u$가 bounded이므로 $\{\lvert z\rvert>\epsilon\}$에서 부분적분할 때 나오는 원 $\lvert z\rvert=\epsilon$ 위의 적분은 $\epsilon\rightarrow0$일 때 $0$으로 수렴하고, 따라서 이 일차미분은 $0$을 포함한 근방에서 $u$의 weak derivative이다. 그러므로 $u$는 $W^{1,p}$에 속하는 해이고, $0$까지 $C^\infty$이다.
:::

[명제 7](#prop7){: data-lid="dlj48" }은 J-holomorphic curve의 *bubble* 형성 시 중요한 역할을 한다. Closed Riemann surface $\Sigma$에서 정의되고 energy가 uniformly bounded인 J-holomorphic map들의 sequence $u_\nu:\Sigma\rightarrow M$에 대하여, $\lvert\dd{u_\nu}\rvert_J$의 최댓값 $R_\nu$가 $\infty$로 발산한다고 하자. 최댓값을 갖는 점 $z_\nu$를 원점으로 하고 그 점에서 $\Sigma$의 metric이 표준적인 metric과 일치하는 holomorphic coordinate를 잡아 $v_\nu(z)=u_\nu(z/R_\nu)$로 두는 것이 *rescaling*이다. $v_\nu$가 정의되는 disk의 반지름은 $\infty$로 커지고, $\lvert\dd{v_\nu}(0)\rvert_J=1$이며, $\mathbb{C}$의 임의의 compact subset 위에서 $\nu$가 충분히 크면 $\lvert\dd{v_\nu}\rvert_J\leq2$이다. 일차미분이 bounded인 J-holomorphic map들은 compact subset 위에서 모든 계의 도함수가 bounded라는 elliptic estimate를 받아들이면, 부분수열이 $\mathbb{C}$의 compact subset들 위에서 모든 도함수까지 균등수렴하여 J-holomorphic map $v:\mathbb{C}\rightarrow M$을 준다. $\lvert\dd{v}(0)\rvert_J=1$이므로 $v$는 상수가 아니고, energy는 domain의 conformal한 좌표변환에 대해 불변이므로 $v$의 energy는 $u_\nu$들의 energy의 상한 이하이다. 따라서 $z\mapsto v(1/z)$에 [명제 7](#prop7){: data-lid="h2mxk" }을 적용하면 $v$는 J-holomorphic *sphere* $\mathbb{P}^1 = \mathbb{C} \cup \{\infty\} \rightarrow M$으로 확장된다. 이 sphere를 *bubble*이라 부른다.

## Gromov compactness

Bubble이 생기면 sequence의 극한은 더 이상 $\Sigma$ 하나에서 정의되지 않으므로, domain으로 *nodal Riemann surface*를 허용한다. 이는 유한 개의 connected closed Riemann surface에서 유한 개의 서로 다른 점들을 둘씩 짝지어 이어 붙여 얻는 connected 공간 $C$이다. 이어 붙인 점을 $C$의 *node*, 이어 붙이기 전의 각각의 Riemann surface를 $C$의 *component*라 부르고, 각 node를 cylinder로 바꾸어 얻는 closed surface의 genus를 $C$의 genus라 한다. $C$에서 정의된 J-holomorphic map은 각 component에서 정의된 J-holomorphic map들로서 이어 붙인 두 점에서의 값이 같은 것이고, 그 energy와 homology class는 component들에서의 값을 더한 것이다. Node가 아닌 서로 다른 점 $p_1,\ldots,p_n$을 marked point로 고른 $(C,p_1,\ldots,p_n,u)$는, marked point들과 $u$를 보존하는 $C$의 automorphism이 유한 개일 때 *stable map*이라 부른다. 이 조건을 component별로 적는 것과 moduli space의 구성은 [§Stable maps의 moduli space](/ko/math/symplectic_geometry/stable_maps){: data-lid="ws94q" }에서 다룬다.

Genus가 $g$이고 $n$개의 marked point를 갖는 stable map들의 sequence $(C_\nu,p_{\nu,1},\ldots,p_{\nu,n},u_\nu)$가 stable map $(C,p_1,\ldots,p_n,u)$로 *Gromov 수렴*한다는 것은, 충분히 큰 $\nu$마다 연속인 전사함수 $\phi_\nu:C_\nu\rightarrow C$가 존재하여 다음을 만족한다는 뜻이다.

1. $\phi_\nu(p_{\nu,i})=p_i$이고, $C$의 각 node의 preimage는 $C_\nu$의 node 하나이거나 $C_\nu$의 node들 밖에 embed된 원 하나이다. 이 preimage들의 바깥에서 $\phi_\nu$는 $C$에서 node들을 뺀 곳으로의 orientation을 보존하는 diffeomorphism이다.
2. $C$에서 node들을 뺀 곳의 임의의 compact subset 위에서, $\phi_\nu$로 옮긴 $C_\nu$의 complex structure와 $u_\nu\circ\phi_\nu^{-1}$은 각각 $C$의 complex structure와 $u$로 모든 도함수까지 균등수렴한다.
3. $E(u_\nu)\rightarrow E(u)$이다.

즉 $C_\nu$의 원들이 줄어들어 $C$의 node가 되고, 그 바깥에서는 map이 도함수까지 수렴하며, 세 번째 조건에 의하여 줄어드는 원들의 근방에서 사라지는 energy는 없다. J-holomorphic curve 이론의 중심 정리는 다음 *Gromov compactness theorem*이다.

::: 명제 8 (Gromov compactness)
$(M, \omega)$를 compact symplectic manifold, $J$를 $\omega$-compatible almost complex structure라 하고 $\beta \in H_2(M, \mathbb{Z})$를 고정하자. $\Sigma$가 $n$개의 marked point를 갖는 genus $g$의 connected closed Riemann surface이고, $\beta\neq0$이거나 $2g-2+n>0$이라 하자. 그럼 homology class $\beta$를 represent하는 J-holomorphic map들의 sequence $u_\nu: \Sigma \rightarrow M$은 어떤 stable map으로 Gromov 수렴하는 부분수열을 가지며, 그 극한은 genus가 $g$이고 $n$개의 marked point를 가지며 $\beta$를 represent한다.
:::

우리는 이 정리를 증명 없이 받아들인다. $\beta$와 $g,n$에 대한 가정은 $u_\nu$ 자신이 stable map이라는 것과 같다. 상수가 아닌 J-holomorphic map을 보존하는 $\Sigma$의 automorphism은 유한 개이므로 $\beta\neq0$이면 $u_\nu$는 stable하다. $\beta=0$이면 [명제 6](#prop6){: data-lid="4y1e1" }에 의해 $u_\nu$는 상수이므로, stable하려면 marked point들을 고정하는 $\Sigma$의 automorphism이 유한 개여야 하고 이는 $2g-2+n>0$일 때이다. 정리에서 쓰이는 것은 [명제 6](#prop6){: data-lid="n71v3" }에 의해 $u_\nu$들의 energy가 모두 $\omega\cdot\beta$로 같다는 것으로, 이로부터 부분수열은 energy가 집중되는 유한 개의 점 밖에서 수렴하고 그 점들에서는 위의 rescaling이 bubble들을 준다.

Gromov compactness의 의미: J-holomorphic curve들의 sequence가 limit을 가질 때, 그 limit은 *smooth* J-holomorphic curve가 아닐 수 있으며 *bubble*들이 떨어져 나가는 nodal 구조가 형성될 수 있다. 그러나 이 nodal 구조가 *유한히 많은* bubble만 가지며 *총 homology class는 보존*된다 ($\sum_i \beta_i = \beta$). 실제로 상수가 아닌 J-holomorphic sphere $v$의 energy는 (1)의 $\varepsilon_0$ 이상이다. $E(v)<\varepsilon_0$이면 $v\vert_{\mathbb{C}}$에 (1)을 모든 $r>0$에 대해 적용할 수 있어 $\dd{v}=0$이기 때문이다. 따라서 상수가 아닌 bubble은 $\omega\cdot\beta/\varepsilon_0$개 이하이다.

{% diagram Math/Symplectic_Geometry/J_Holomorphic_Curves-1.svg width="32.17em" alt="Gromov compactness의 bubbling: u_ν의 energy가 한 점에 모이며 neck이 좁아지고, 극한에서 P^1 bubble이 node로 붙은 nodal curve가 되어 β=β_1+β_2가 보존된다" %}

이 사실이 moduli space의 compactification(즉 *moduli space of stable maps* $\overline{\mathcal{M}}_{g, n}(M, \beta)$)을 가능하게 만든다.

## 응용: Gromov-Witten 이론과 Floer 이론

J-holomorphic curve의 가장 영향력 있는 응용은 [§Gromov-Witten 불변량](/ko/math/symplectic_geometry/gromov_witten){: data-lid="yci29" }이다. 거기서 우리는 stable map의 moduli space 위에 정의된 *virtual fundamental class*에 cohomology class를 evaluate하여 enumerative invariant를 얻는다. 이로부터 *quantum cohomology* 구조가 유도된다.

또 다른 응용은 *Floer homology*이다. 특정 Lagrangian submanifold 사이의 J-holomorphic strip을 세어 만든 chain complex의 homology가 Lagrangian Floer homology이며, symplectic topology의 주요 도구로 사용된다.

---

**참고문헌**

**[Gro85]** M. Gromov, *Pseudo-holomorphic curves in symplectic manifolds*, Invent. Math. **82** (1985), 307--347.  
**[MS]** D. McDuff, D. Salamon, *J-holomorphic Curves and Symplectic Topology*, AMS Colloquium Publications **52**, 2nd ed., 2012.  
**[Hum]** C. Hummel, *Gromov's Compactness Theorem for Pseudoholomorphic Curves*, Progr. Math. **151**, Birkhäuser, 1997.
