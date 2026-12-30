---
title: "리만 곡률"
description: "평행 운반의 경로 의존성을 점별로 측정하는 리만 곡률 텐서를 정의하고, 구면 위 측지 삼각형 예시를 통해 곡률 텐서가 홀로노미를 어떻게 지배하는지 살펴본다."
excerpt: "평행 운반의 경로 의존성을 측정하는 리만 곡률 텐서"

categories: [Math / Riemannian Geometry]
permalink: /ko/math/riemannian_geometry/curvature
sidebar: 
    nav: "riemannian_geometry-ko"

date: 2026-05-20
weight: 4
published: false

---

[§레비-치비타 접속, ⁋정의 8](/ko/math/riemannian_geometry/Levi-Civita_connection#def8){: data-lid="8s9o4" }에서 우리는 Riemannian manifold $(M, g)$ 위에서 곡선 $\gamma$를 따라 벡터를 *상수처럼* 옮기는 parallel transport $P_\gamma$를 정의했다. 그러나 일반적으로 같은 두 점 $p, q$ 사이를 잇는 두 곡선 $\gamma_1, \gamma_2$에 대해 $P_{\gamma_1} \ne P_{\gamma_2}$일 수 있다. 즉 어떤 길을 따라 벡터를 옮기느냐에 따라 도착한 벡터가 달라진다. 이 *path-dependence*를 점별 정보로 측정하는 텐서가 *리만 곡률 텐서*이다.

## 평행 운반의 path-dependence

먼저 path-dependence가 실제로 일어나는 가장 표준적인 예시를 살펴보자. $\mathbb{R}^3$에 embedding된 곡면에서는 [§레비-치비타 접속, ⁋명제 11](/ko/math/riemannian_geometry/Levi-Civita_connection#prop11){: data-lid="ge6h4" }에 의해 곡선 $\gamma$ 위의 벡터장 $V$의 covariant derivative $D_t V$가 $\dot{V}$를 접평면 위로 정사영한 것이다. 따라서 $V$가 parallel인 것은 모든 $t$에서 $\dot{V}(t)$가 $T_{\gamma(t)} M$에 수직인 것과 동치이다.

::: 예시 1
표준 round metric을 갖춘 2차원 구면 $S^2 \subseteq \mathbb{R}^3$를 생각하고, 다음의 세 곡선으로 이루어진 닫힌 곡선 $\gamma$를 보자. 매개변수 $t$는 모두 $[0, \pi/2]$에서 움직인다.

1. 적도 위의 점 $p_0 = (1, 0, 0)$에서 출발해 0° 자오선을 따라 북극 $N = (0, 0, 1)$으로 가는 곡선 $\gamma_1(t) = (\cos t, 0, \sin t)$.
2. 북극에서 90° 자오선을 따라 적도 위의 점 $p_1 = (0, 1, 0)$으로 내려오는 곡선 $\gamma_2(t) = (0, \sin t, \cos t)$.
3. 적도를 따라 $p_1$에서 $p_0$로 돌아오는 곡선 $\gamma_3(t) = (\sin t, \cos t, 0)$.

출발점 $p_0$에서 적도 방향의 단위 벡터 $v = (0, 1, 0) \in T_{p_0} S^2$을 잡고 이를 $\gamma$를 따라 parallel transport하자.

- $\gamma_1$ (0° 자오선): 상수벡터 $V(t) = (0, 1, 0)$은 $\gamma_1(t)$에 수직이므로 $\gamma_1$ 위의 벡터장이고 $\dot{V} = 0$이다. 따라서 $V$는 parallel이고, $v$는 북극에서 벡터 $(0, 1, 0)$이 된다.
- $\gamma_2$ (90° 자오선): $V(t) = \dot{\gamma}_2(t) = (0, \cos t, -\sin t)$는 $V(0) = (0, 1, 0)$을 만족하고, $\dot{V}(t) = -\gamma_2(t)$는 접평면에 수직이므로 parallel이다. 따라서 북극에서의 $(0, 1, 0)$은 $p_1$에서 $V(\pi/2) = (0, 0, -1)$이 된다.
- $\gamma_3$ (적도): 상수벡터 $V(t) = (0, 0, -1)$은 $\gamma_3(t)$에 수직이고 $\dot{V} = 0$이므로 parallel이다. 따라서 $p_0$로 돌아왔을 때 여전히 $(0, 0, -1)$이다.

결국 닫힌 곡선 $\gamma_1 \cdot \gamma_2 \cdot \gamma_3$를 따라 한 바퀴 parallel transport한 결과 초기 벡터 $(0, 1, 0)$은 $(0, 0, -1)$으로, 즉 *90° 회전된* 벡터로 돌아온다. 

{% interactive Math/Riemannian_Geometry/Curvature-1 width="20em" alt="구면의 측지삼각형을 따라 parallel transport한 벡터" %}

이를 다른 식으로 해석하면, $p_0$에서 $p_1$로 가는 *두 가지 path*, 곧 $\gamma_1 \cdot \gamma_2$로 가는 길과 $\gamma_3$의 역으로 가는 길의 parallel transport가 일치하지 않는다는 것이다. 
:::

일반적으로 $p$에서 출발하여 $p$로 돌아오는 곡선 $\gamma$를 따른 parallel transport $P_\gamma : T_p M \rightarrow T_p M$을 $\gamma$의 *holonomy*라 부른다. 위 예시에서 닫힌 곡선이 둘러싸는 면적은 $S^2$ 전체 면적 $4\pi$의 $1/8$인 $\pi/2$이며, 정확히 이만큼이 holonomy의 회전 각도 (radian)와 일치한다. 이는 $2$차원에서 holonomy의 회전 각도가 다음에 정의할 곡률 텐서를 곡선이 둘러싸는 영역 위에서 적분한 값이라는 사실의 예이며, 이 사실은 [명제 4](#prop4){: data-lid="s9913" } 뒤에서 보인다.

## 리만 곡률 텐서

위 예시에서처럼 작은 *닫힌 곡선* (loop)를 따라 parallel transport했을 때 벡터가 얼마나 회전하는지를 *무한소* 수준에서 측정하는 자료가 곡률 텐서이다. 이를 형식적으로 정의하면 다음과 같다.

::: 정의 2
Manifold $M$ 위의 tangent bundle $TM$ 위의 connection $\nabla$가 주어졌다 하자. $\nabla$의 *리만 곡률 텐서<sub>Riemann curvature tensor</sub>* $R$은 다음의 식

$$R(X, Y) Z := \nabla_X \nabla_Y Z - \nabla_Y \nabla_X Z - \nabla_{[X, Y]} Z$$

으로 정의되는 함수 $R : \mathfrak{X}(M)^{\times 3} \rightarrow \mathfrak{X}(M)$이다.
:::

정의에서 $\nabla_{[X, Y]} Z$항이 왜 등장하는지는 다음 명제가 보여준다.

::: 명제 3
[정의 2](#def2){: data-lid="hm2e5" }의 $R$은 세 인수 모두에 대해 $C^\infty(M)$-linear이다. 따라서 $R$은 실제로 $M$ 위의 $(1, 3)$-tensor field이며, 그 값 $R(X, Y)Z$의 점 $p$에서의 값은 $X_p, Y_p, Z_p$에만 의존한다.
:::

::: 증명
$R(X, Y)$가 $Z$에 대해 $C^\infty$-linear임을 보이는 게 비자명하다. 라이프니츠 법칙으로 풀어 쓰면

$$\begin{aligned}
\nabla_X \nabla_Y (fZ) &= \nabla_X(f \nabla_Y Z + (Yf) Z) \\
&= f \nabla_X \nabla_Y Z + (Xf)(\nabla_Y Z) + (Yf)(\nabla_X Z) + X(Yf) Z
\end{aligned}$$

이고 $\nabla_Y \nabla_X(fZ)$도 비슷한 식으로 풀면, 차를 취했을 때 $X, Y$의 미분 결과들이 $X(Yf) - Y(Xf) = [X, Y] f$로 정리되어

$$\nabla_X \nabla_Y(fZ) - \nabla_Y \nabla_X(fZ) = f(\nabla_X \nabla_Y Z - \nabla_Y \nabla_X Z) + ([X, Y]f) Z$$

이다. 한편 $\nabla_{[X, Y]}(fZ) = f \nabla_{[X, Y]} Z + ([X, Y] f) Z$이므로 그 차

$$R(X, Y)(fZ) = f \cdot R(X, Y) Z$$

가 되어 $Z$에 대한 $C^\infty$-linearity를 얻는다. $X, Y$에 대한 $C^\infty$-linearity는 비슷한 방식으로 (혹은 $R(X, Y)Z = -R(Y, X)Z$ 대칭과 결합해) 확인된다.
:::

[정의 2](#def2){: data-lid="anhdu" }의 $\nabla_{[X, Y]} Z$항이 정확히 위 증명에서 $[X, Y]f$를 통해 등장하는 $Z$에 대한 비-$C^\infty$-linearity를 *상쇄*시키는 역할을 한다. 만약 이 항이 없다면 $\nabla_X \nabla_Y - \nabla_Y \nabla_X$는 점별 정보만으로 결정되지 않는 자료가 되고, $X, Y$가 펼치는 작은 평행사변형 loop 위의 holonomy라는 점별 정보로서의 의미가 사라진다.

## Path-dependence와의 관계

[예시 1](#ex1){: data-lid="yebuh" }의 직관에 맞춰, 곡률 텐서를 작은 loop 위의 parallel transport holonomy의 *무한소 generator*로 해석할 수 있다. 이를 위해 곡률 텐서가 두 방향의 covariant derivative의 교환관계에 어떻게 나타나는지를 먼저 살펴보자.

$\mathbb{R}^2$의 열린집합 (또는 직사각형) 위에서 정의된 smooth function $\Gamma(s, t) \in M$이 주어졌다 하고, $X(s, t) \in T_{\Gamma(s, t)} M$을 $\Gamma$ 위의 벡터장이라 하자. $s$를 고정한 곡선과 $t$를 고정한 곡선을 따른 covariant derivative를 각각 $D_t$, $D_s$라 하면 다음의 식

$$D_s D_t X - D_t D_s X = R(\partial_s \Gamma, \partial_t \Gamma) X\tag{1}$$

이 성립한다. 이를 보이기 위해 local coordinate $(x^i)$에서 $X = \sum_k X^k \partial_k$로 쓰자. $D_s D_t X$와 $D_t D_s X$를 라이프니츠 법칙으로 전개하면 $X^k$의 미분이 들어간 항은 서로 같으므로 좌변은 $\sum_k X^k (D_s D_t \partial_k - D_t D_s \partial_k)$이다. $\Gamma$의 좌표성분을 $\Gamma^i$로 적으면 $D_t \partial_k = \sum_j \partial_t \Gamma^j \nabla_{\partial_j} \partial_k$이고, 따라서

$$D_s D_t \partial_k = \sum_j (\partial_s \partial_t \Gamma^j) \nabla_{\partial_j} \partial_k + \sum_{i, j} \partial_s \Gamma^i \partial_t \Gamma^j \nabla_{\partial_i} \nabla_{\partial_j} \partial_k$$

이다. 여기에서 $s$와 $t$를 바꾼 식을 빼면 첫째 항은 사라지고, $[\partial_i, \partial_j] = 0$이므로

$$D_s D_t \partial_k - D_t D_s \partial_k = \sum_{i, j} \partial_s \Gamma^i \partial_t \Gamma^j R(\partial_i, \partial_j) \partial_k = R(\partial_s \Gamma, \partial_t \Gamma) \partial_k$$

를 얻는다.

이제 위의 해석을 정확히 적으면 다음과 같다.

::: 명제 4
점 $p \in M$과 두 벡터 $X_p, Y_p \in T_p M$에 대해, $p$를 원점으로 하는 local coordinate를 고정하고 좌표가 $sX_p + tY_p$인 점을 $\Gamma(s, t)$라 하자. 충분히 작은 $\epsilon > 0$에 대하여, 정사각형 $[0, \epsilon]^2$의 둘레를 $(0, 0)$, $(\epsilon, 0)$, $(\epsilon, \epsilon)$, $(0, \epsilon)$, $(0, 0)$의 순서로 도는 곡선을 $\Gamma$로 옮긴 loop를 $\partial D_\epsilon$이라 하자. 즉 $\partial D_\epsilon$은 $p$에서 출발하여 $X_p$, $Y_p$, $-X_p$, $-Y_p$ 방향의 순서로 돈다. 그럼 이를 따른 parallel transport $P_{\partial D_\epsilon} : T_p M \rightarrow T_p M$는 $\epsilon \rightarrow 0$일 때 임의의 $Z_p \in T_p M$에 대해

$$P_{\partial D_\epsilon}(Z_p) = Z_p - \epsilon^2 R(X_p, Y_p) Z_p + O(\epsilon^3)$$

을 만족한다. 즉 $R(X_p, Y_p)$는 $X_p, Y_p$ 방향의 무한소 loop holonomy의 *generator* (의 음수배)이다.
:::

::: 증명
$Z_p$를 $s \mapsto \Gamma(s, 0)$을 따라 parallel transport하고, 이어서 각각의 $s$마다 $t \mapsto \Gamma(s, t)$를 따라 parallel transport하여 얻은 벡터를 $Z(s, t)$라 하자. 선형 상미분방정식의 해는 매개변수에 smooth하게 의존하므로 $Z$는 $\Gamma$ 위의 smooth 벡터장이다. $D_t Z = 0$이고 $D_s Z(s, 0) = 0$이므로, 식 (1)에 의해

$$D_t D_s Z = D_s D_t Z - R(\partial_s \Gamma, \partial_t \Gamma) Z = -R(\partial_s \Gamma, \partial_t \Gamma) Z$$

이다. $(0, 0)$에서 우변은 $-R(X_p, Y_p) Z_p$이므로, 좌표성분으로 적으면 $0 \le s, t \le \epsilon$에서

$$D_s Z(s, t) = -t R(X_p, Y_p) Z_p + O(\epsilon^2)$$

이다.

Loop의 처음 두 변을 따라 $Z_p$를 옮긴 벡터는 $Z(\epsilon, \epsilon)$이다. 셋째 변 $s \mapsto \Gamma(s, \epsilon)$을 따라 $\Gamma(s, \epsilon)$에서 $\Gamma(0, \epsilon)$으로 가는 parallel transport를 $P_s$라 하자. 이 곡선 위의 parallel frame으로 $Z(s, \epsilon)$을 전개하면 $\frac{d}{\dd{s}} P_s(Z(s, \epsilon)) = P_s(D_s Z(s, \epsilon))$이고, 좌표성분에서 $P_s = \id + O(\epsilon)$이므로

$$P_\epsilon(Z(\epsilon, \epsilon)) - Z(0, \epsilon) = \int_0^\epsilon P_s(D_s Z(s, \epsilon)) \dd{s} = -\epsilon^2 R(X_p, Y_p) Z_p + O(\epsilon^3)$$

이다. 마지막으로 넷째 변을 따른 parallel transport는 $Z(0, \epsilon)$을 $Z(0, 0) = Z_p$로 옮기고, 좌표성분에서 $\id + O(\epsilon)$이다. 따라서 위 식의 양변에 이를 적용하면 $P_{\partial D_\epsilon}(Z_p) - Z_p = -\epsilon^2 R(X_p, Y_p) Z_p + O(\epsilon^3)$을 얻는다.
:::

$p$를 지나는 loop $\partial D$로 둘러싸인 작은 disk $D$에 대해서도, $p$에서 나가는 곡선들을 따른 parallel transport로 $D$의 각 점에서의 tangent space를 $T_p M$과 동일시하여 $R$을 $\End(T_p M)$-valued $2$-form으로 보면

$$P_{\partial D} \approx \exp\left(-\int_D R\right) \in \GL(T_p M)$$

이라는 근사식이 성립한다. 일반적으로는 서로 다른 점에서의 곡률이 교환하지 않으므로, 정확한 등식을 얻으려면 적분의 순서까지 고려한 *non-abelian Stokes* 정리가 필요하다. $R$이 처음 두 인수에 대해 antisymmetric이므로 $\End(TM)$-값을 갖는 $2$-form으로 다루어진다는 사실이 이러한 표현의 배경이다.

한편 $\dim M = 2$이고 $\nabla$가 Levi-Civita connection이면 위의 식은 $D$의 크기에 관계없이 정확한 등식이다. $D$ 위의 orthonormal frame $(E_1, E_2)$를 잡으면 metric compatibility에 의해 $\nabla_X E_1 = \omega(X) E_2$, $\nabla_X E_2 = -\omega(X) E_1$을 만족하는 $1$-form $\omega$가 존재한다. $J$를 $J E_1 = E_2$, $J E_2 = -E_1$인 endomorphism이라 하면, [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="10tnk" }의 6번에 의해

$$R(X, Y) E_1 = \bigl(X\omega(Y) - Y\omega(X) - \omega([X, Y])\bigr) E_2 = \dd{\omega}(X, Y) J E_1$$

이고 $E_2$에 대해서도 마찬가지이므로 $R = \dd{\omega} J$이다. $J$는 회전과 교환하므로 parallel transport로 tangent space들을 동일시하여도 이 식은 그대로이다. 이제 $\partial D$ 위의 단위벡터장 $V = \cos\theta E_1 + \sin\theta E_2$에 대하여

$$D_t V = \bigl(\dot{\theta} + \omega(\dot{\gamma})\bigr) J V$$

이므로, $V$가 parallel인 것은 $\dot{\theta} = -\omega(\dot{\gamma})$인 것과 동치이다. 따라서 [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="5q37a" }에 의해 $P_{\partial D}$는 각도 $-\int_{\partial D} \omega = -\int_D \dd{\omega}$만큼의 회전, 즉 $\exp\left(-\int_D R\right)$이다.

## 곡률 텐서의 대칭성

곡률 텐서는 정의로부터 첫 두 인수에 대해 antisymmetric이며, metric-compatible이고 torsion-free인 Levi-Civita connection의 경우 추가로 더 강한 대칭성들을 만족한다.

::: 명제 5
$(M, g)$의 Levi-Civita connection의 곡률 텐서 $R$은 다음 대칭성들을 만족한다.

1. $R(X, Y) Z = -R(Y, X) Z$. (정의로부터)
2. $\langle R(X, Y) Z, W\rangle = -\langle R(X, Y) W, Z\rangle$. (metric-compatibility로부터)
3. $\langle R(X, Y) Z, W\rangle = \langle R(Z, W) X, Y\rangle$. (pair symmetry)
4. (제1 Bianchi 항등식) $R(X, Y) Z + R(Y, Z) X + R(Z, X) Y = 0$. (torsion-freeness로부터)
:::

::: 증명
첫째 식은 정의에서 바로 나온다. [명제 3](#prop3){: data-lid="shrsx" }에 의해 나머지 식들의 양변은 각 점에서의 벡터들의 값에만 의존하므로, $X, Y, Z, W$가 coordinate vector field들의 상수계수 일차결합이라 가정해도 된다. 그럼 이들의 Lie bracket은 모두 $0$이다.

둘째 식을 보이자. Metric compatibility를 두 번 적용하면

$$XY\langle Z, Z\rangle = 2\langle \nabla_X \nabla_Y Z, Z\rangle + 2\langle \nabla_Y Z, \nabla_X Z\rangle$$

이고, 여기에서 $X$와 $Y$를 바꾼 식을 빼면 $0 = [X, Y]\langle Z, Z\rangle = 2\langle R(X, Y) Z, Z\rangle$이다. $Z$에 $Z + W$를 대입하면 원하는 식을 얻는다.

넷째 식을 보이자. Bracket이 모두 $0$이므로 torsion-freeness는 $\nabla_X Y = \nabla_Y X$ 등을 뜻하고, 따라서

$$R(X, Y) Z + R(Y, Z) X + R(Z, X) Y = \nabla_X(\nabla_Y Z - \nabla_Z Y) + \nabla_Y(\nabla_Z X - \nabla_X Z) + \nabla_Z(\nabla_X Y - \nabla_Y X) = 0$$

이다.

셋째 식을 보이기 위해 넷째 식에서 얻는 다음의 네 식

$$\begin{aligned}
\langle R(X, Y) Z, W\rangle + \langle R(Y, Z) X, W\rangle + \langle R(Z, X) Y, W\rangle &= 0 \\
\langle R(Y, Z) W, X\rangle + \langle R(Z, W) Y, X\rangle + \langle R(W, Y) Z, X\rangle &= 0 \\
\langle R(Z, W) X, Y\rangle + \langle R(W, X) Z, Y\rangle + \langle R(X, Z) W, Y\rangle &= 0 \\
\langle R(W, X) Y, Z\rangle + \langle R(X, Y) W, Z\rangle + \langle R(Y, W) X, Z\rangle &= 0
\end{aligned}$$

을 모두 더하자. 둘째 식에 의해 각 줄의 처음 두 항들은 서로 상쇄되고, 마지막 항들은 첫째 식과 둘째 식에 의해 $2\langle R(Z, X) Y, W\rangle + 2\langle R(W, Y) Z, X\rangle = 0$이 된다. 따라서 $\langle R(Z, X) Y, W\rangle = \langle R(Y, W) Z, X\rangle$이고, 문자를 바꾸면 셋째 식을 얻는다.
:::

이 대칭성들로 인해 metric으로 lower index $R_{ijkl} := \langle R(\partial_i, \partial_j) \partial_k, \partial_l\rangle$로 보면, $R_{ijkl}$은 $ij$ pair에 대해 antisymmetric, $kl$ pair에 대해 antisymmetric, $(ij, kl)$ pair 교환에 대해 symmetric이며, $R_{ijkl} + R_{iklj} + R_{iljk} = 0$이 성립하는 $(0, 4)$-tensor가 된다. 이 대칭성을 갖는 $(0, 4)$-tensor들이 이루는 벡터공간의 차원은 $n = \dim M$에 대해 $n^2(n^2 - 1)/12$이다. ($n = 2$일 때 1차원, $n = 3$일 때 6차원, $n = 4$일 때 20차원) 실제로 $N = n(n - 1)/2$라 하면 앞의 세 대칭성을 갖는 tensor들은 $\bigwedge^2 T_p M$ 위의 symmetric bilinear form들이므로 $N(N + 1)/2$차원을 이룬다. 이들에 대해 $R_{ijkl} + R_{iklj} + R_{iljk}$는 네 index 모두에 대해 antisymmetric이므로, 마지막 식은 서로 다른 네 index의 집합마다 하나씩 $\binom{n}{4}$개의 독립인 조건을 준다. 따라서 차원은 $N(N + 1)/2 - \binom{n}{4} = n^2(n^2 - 1)/12$이다. 이것이 Riemannian 기하학에서의 *국소* 기하 정보의 자유도이다.

## 평탄 접속과 path-independence

[정의 2](#def2){: data-lid="nqu5k" }의 $R$이 항등적으로 $0$이 되는 가장 중요한 경우를 따로 정의해 두자.

::: 정의 6
Connection $\nabla$의 곡률 텐서가 $R \equiv 0$일 때 $\nabla$를 *flat<sub>평탄</sub>* connection이라 부른다.
:::

[명제 4](#prop4){: data-lid="efdsy" }는 loop의 크기가 $0$으로 가는 극한에 대한 진술이므로, 유한한 길이의 곡선에 대한 결과를 얻으려면 식 (1)을 직접 사용해야 한다. Flat connection $\nabla$와, $p$에서 $q$로 가는 두 곡선을 잇는 smooth homotopy $\Gamma : [0, 1] \times [0, 1] \rightarrow M$이 주어졌다 하자. 즉 $\Gamma(s, 0) = p$, $\Gamma(s, 1) = q$이고 $\gamma_1 = \Gamma(0, -)$, $\gamma_2 = \Gamma(1, -)$이다. $Z_p \in T_p M$을 각각의 $s$마다 $t \mapsto \Gamma(s, t)$를 따라 parallel transport하여 얻은 벡터를 $V(s, t)$라 하자. $D_t V = 0$이고 $R \equiv 0$이므로 식 (1)에 의해

$$D_t D_s V = D_s D_t V = 0$$

이다. 즉 $D_s V$는 $t$ 방향으로 parallel이고, $V(s, 0) = Z_p$이므로 $t = 0$에서 $D_s V = 0$이다. 따라서 $D_s V \equiv 0$이고, 특히 $t = 1$에서 $T_q M$의 벡터 $V(s, 1)$은 $s$에 무관하다. 즉 $P_{\gamma_1} = P_{\gamma_2}$이다. $\Gamma$가 $t$에 대하여 조각마다 smooth이면 각 조각에 같은 논증을 차례로 적용하면 된다. Homotopy가 연속이기만 한 경우에도, $[0, 1]^2$를 각 조각의 image가 local coordinate의 공 하나에 들어가도록 잘게 나누고, 공 안에서 끝점이 같은 두 곡선은 좌표의 일차결합으로 주어지는 homotopy로 이어진다는 것을 조각마다 사용하면 같은 결론을 얻는다.

따라서 flat connection 하에서는 끝점을 고정하여 homotopic한 두 곡선의 parallel transport가 같고, 특히 simply connected domain 안에서 parallel transport는 *path-independent*이다. 이는 simply connected domain 위의 모든 $T_p M$이 canonical하게 한 fixed 벡터공간과 동일시되도록 하며, 한 점에서의 basis를 parallel transport하면 parallel frame $(E_1, \ldots, E_n)$을 얻는다. 여기에 $\nabla$의 torsion-freeness를 더하면 $[E_i, E_j] = \nabla_{E_i} E_j - \nabla_{E_j} E_i = 0$이다. $(\theta^1, \ldots, \theta^n)$을 이 frame의 dual frame이라 하면 [\[미분다양체\] §리 미분, ⁋명제 4](/ko/math/manifolds/Lie_derivative#prop4){: data-lid="2mnr4" }의 6번에 의해 $\dd{\theta^i}(E_j, E_k) = -\theta^i([E_j, E_k]) = 0$이다. Local coordinate의 공 위에서 closed $1$-form $\sum_j a_j \dd{x^j}$는 함수 $x \mapsto \int_0^1 \sum_j a_j(ux) x^j \dd{u}$의 미분이므로, 국소적으로 $\theta^i = \dd{t^i}$인 함수 $t^1, \ldots, t^n$이 존재한다. 이들의 미분이 각 점에서 일차독립이므로 $(t^1, \ldots, t^n)$은 local coordinate이고 $\partial/\partial t^i = E_i$이다. 이 coordinate에서 $\nabla$는 단순 partial derivative로 환원되며, 이를 *flat coordinate*라 부른다.

---

**참고문헌**

**[Lee]** John M. Lee. *Introduction to Riemannian Manifolds*, Graduate texts in mathematics, Springer, 2019

---
