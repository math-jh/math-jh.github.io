---
title: "레비-치비타 접속"
description: "리만 계량과 호환되는 계량 접속을 정의하고, 리만 기하학의 기본 정리의 증명으로 레비-치비타 접속의 존재와 유일성을 보인 뒤 크리스토펠 기호와 평행 운반까지 다룬다."
excerpt: "리만 다양체 위의 비틀림 없는 계량 접속과 리만 기하학의 기본 정리"

categories: [Math / Riemannian Geometry]
permalink: /ko/math/riemannian_geometry/Levi-Civita_connection
sidebar: 
    nav: "riemannian_geometry-ko"

date: 2022-12-27
weight: 3
published: false
---

[§접속](/ko/math/riemannian_geometry/connection){: data-lid="4gqzj" }에서 우리는 임의의 manifold의 tangent bundle 위에 connection이 항상 존재한다는 것을 살펴봤지만, 그러한 connection은 일반적으로 유일하지 않다. 한편 manifold 위에 추가로 non-degenerate symmetric bilinear data — 즉 (pseudo-)Riemannian metric — 이 주어지면 그것으로부터 자연스럽게 *canonical*한 connection을 하나 골라낼 수 있는데, 이 글에서는 이러한 connection — *Levi-Civita connection* — 을 정의하고 그 존재와 유일성을 보인 뒤, 이를 통해 *parallel transport*까지 도달한다.

## 리만 계량과의 호환성

(Pseudo-)Riemannian manifold $(M, g)$의 tangent bundle 위의 connection $\nabla$가 주어졌을 때, $\nabla$와 $g$를 호환되도록 만드는 가장 자연스러운 조건은 두 벡터장의 pairing이 한 벡터장에 의해 미분될 때 다음의 라이프니츠 법칙을 만족하는 것이다.

::: 정의 1
(Pseudo-)Riemannian manifold $(M, g)$ 위의 tangent bundle $TM$ 위의 connection $\nabla$가 $g$와 *compatible<sub>호환된다</sub>*하다는 것은 임의의 벡터장 $X, Y, Z \in \mathfrak{X}(M)$에 대해 다음의 식

$$X\langle Y, Z\rangle = \langle \nabla_X Y, Z\rangle + \langle Y, \nabla_X Z\rangle$$

이 성립하는 것이다. 이러한 $\nabla$를 *metric connection<sub>계량 접속</sub>*이라 부른다.
:::

위 호환성 조건은 곡선을 따른 미분으로도 적을 수 있다. 이를 위해 곡선 위에서만 정의된 벡터장의 미분을 먼저 정의하자. Smooth curve $\gamma : I \rightarrow M$에 대하여, $V(t) \in T_{\gamma(t)} M$인 smooth function $V : I \rightarrow TM$을 $\gamma$ 위의 벡터장이라 하자. $TM$ 위의 connection $\nabla$가 주어졌을 때, local coordinate $(x^i)$에서 $V = \sum_k V^k(t) \partial/\partial x^k$로 쓰고 $V$의 $\gamma$를 따른 *covariant derivative* $D_t V$를 다음의 식

$$D_t V = \sum_{k=1}^n \left(\dot{V}^k(t) + \sum_{i, j=1}^n \Gamma_{ij}^k(\gamma(t)) \dot{\gamma}^i(t) V^j(t)\right) \left.\frac{\partial}{\partial x^k}\right\vert_{\gamma(t)}$$

으로 정의한다. $D_t$는 $\mathbb{R}$-linear이고, $I$ 위의 smooth function $f$에 대하여 $D_t(fV) = \dot{f} V + f D_t V$를 만족하며, $V$가 $M$ 위의 벡터장 $\tilde{V}$의 restriction, 즉 $V(t) = \tilde{V}_{\gamma(t)}$이면 $D_t V = \nabla_{\dot{\gamma}(t)} \tilde{V}$이다. $\gamma$ 위의 벡터장은 국소적으로 $\partial/\partial x^k$들의 restriction에 함수를 곱해 더한 것이므로 이 세 성질이 $D_t V$를 결정하고, 따라서 위의 식은 local coordinate의 선택에 무관하다. 이하에서는 $D_t V$를 $\nabla_{\dot{\gamma}(t)} V$로도 적는다.

$D_t V = 0$인 벡터장 $V$를 $\gamma$ 위의 *parallel* 벡터장이라 한다. Local coordinate에서 $D_t V = 0$은 $V^k$들에 대한 일계 선형 상미분방정식이므로, 한 점에서의 값을 주면 그 값을 갖는 parallel 벡터장이 유일하게 존재한다. 이는 [정의 8](#def8){: data-lid="5q2vf" }과 [명제 9](#prop9){: data-lid="d3hqb" }에서 자세히 다룬다.

한편 $g$를 $(0, 2)$-tensor field로 보고 [§접속, §§Tensor field 위에서의 공변미분](/ko/math/riemannian_geometry/connection#tensor-field-위에서의-공변미분){: data-lid="anwec" }을 따라 그 covariant derivative $\nabla g$를 정의할 수 있다. 다음 명제는 호환성 조건을 $\nabla g$와 parallel 벡터장으로 각각 다시 쓴 것이다.

::: 명제 2
(Pseudo-)Riemannian manifold $(M, g)$ 위의 connection $\nabla$에 대해, 다음의 세 조건이 동치이다.

1. $\nabla$는 $g$와 compatible이다. 즉 [정의 1](#def1){: data-lid="bfu93" }의 식이 성립한다.
2. $\nabla g = 0$이다. 즉 $g$를 $(0, 2)$-tensor field로 보았을 때 그 covariant derivative가 항등적으로 $0$이다.
3. 임의의 곡선 $\gamma : I \rightarrow M$과 그 위의 parallel 벡터장 $V, W$에 대해 함수 $t \mapsto \langle V(t), W(t)\rangle$이 상수이다.
:::

::: 증명
(1) ⟺ (2): $(\nabla_X g)(Y, Z) = X(g(Y, Z)) - g(\nabla_X Y, Z) - g(Y, \nabla_X Z)$이므로, [정의 1](#def1){: data-lid="6esnd" }의 식은 $\nabla_X g = 0$이 모든 $X$에 대해 성립한다는 것과 동치이다.

(2) ⟺ (3): 곡선 $\gamma$ 위의 임의의 벡터장 $V, W$에 대하여 다음의 식

$$\frac{d}{\dd{t}}\langle V, W\rangle = (\nabla_{\dot{\gamma}} g)(V, W) + \langle D_t V, W\rangle + \langle V, D_t W\rangle\tag{$\dagger$}$$

이 성립한다. 이를 보이기 위해 $\partial_i = \partial/\partial x^i$라 하고 $V = \sum_i V^i \partial_i$, $W = \sum_j W^j \partial_j$로 쓰면 $\langle V, W\rangle = \sum_{i,j} V^i W^j g_{ij}(\gamma(t))$이다. $\nabla g$의 식으로부터

$$\frac{d}{\dd{t}} g_{ij}(\gamma(t)) = (\nabla_{\dot{\gamma}} g)(\partial_i, \partial_j) + \langle \nabla_{\dot{\gamma}} \partial_i, \partial_j\rangle + \langle \partial_i, \nabla_{\dot{\gamma}} \partial_j\rangle$$

이고 $D_t V = \sum_i (\dot{V}^i \partial_i + V^i \nabla_{\dot{\gamma}} \partial_i)$이므로, $\sum_{i,j} V^i W^j g_{ij}$를 미분하여 정리하면 식 ($\dagger$)을 얻는다.

$\nabla g = 0$이고 $V, W$가 parallel이면 식 ($\dagger$)의 우변이 $0$이므로 $\langle V, W\rangle$은 상수이다. 거꾸로 (3)을 가정하자. $\nabla g$는 tensor field이므로 임의의 점 $p \in M$과 $X_p, Y_p, Z_p \in T_p M$에 대하여 $(\nabla_{X_p} g)(Y_p, Z_p) = 0$임을 보이면 충분하다. $\gamma(0) = p$, $\dot{\gamma}(0) = X_p$인 곡선 $\gamma$를 잡고, $V(0) = Y_p$, $W(0) = Z_p$인 $\gamma$ 위의 parallel 벡터장 $V, W$를 잡자. (3)에 의해 식 ($\dagger$)의 좌변은 $0$이고, $D_t V = D_t W = 0$이므로 $t = 0$에서 $(\nabla_{X_p} g)(Y_p, Z_p) = 0$을 얻는다.
:::

## 비틀림

Metric과의 호환성만으로는 connection이 유일하게 결정되지 않는다. 유일성을 위해 부과되는 또 하나의 자연스러운 조건이 *torsion-freeness*이다.

::: 정의 3
Manifold $M$ 위의 tangent bundle $TM$ 위의 connection $\nabla$의 *torsion<sub>비틀림</sub>*은 다음의 식

$$T(X, Y) := \nabla_X Y - \nabla_Y X - [X, Y]$$

로 정의된 $\mathfrak{X}(M) \times \mathfrak{X}(M) \rightarrow \mathfrak{X}(M)$ 함수이다. 만일 $T \equiv 0$이면 $\nabla$를 *torsion-free<sub>비틀림 없는</sub>* connection이라 부른다.
:::

직접 계산으로부터 $T$는 $X, Y$ 둘 다에 대해 $C^\infty$-bilinear이며, antisymmetric 즉 $T(X, Y) = -T(Y, X)$이다. 따라서 $T$는 $(1, 2)$-tensor field로, 정의에 등장하는 벡터장들의 *국소적인* 정보가 아닌 점별 정보만으로 결정되는 자료가 된다.

기하학적으로 $T = 0$ 조건은 connection coefficient $\Gamma_{ij}^k$가 $i, j$ 두 index에 대해 대칭이라는 것과 동치이다. 실제로 local coordinate $(x^i)$에서 $E_i = \partial/\partial x^i$를 잡으면 $[E_i, E_j] = 0$이므로

$$T(E_i, E_j) = \nabla_{E_i} E_j - \nabla_{E_j} E_i = \sum_{k=1}^n (\Gamma_{ij}^k - \Gamma_{ji}^k) E_k$$

가 되어 $T = 0 \iff \Gamma_{ij}^k = \Gamma_{ji}^k$를 얻는다.

## 리만 기하학의 기본 정리

이제 우리는 (pseudo-)Riemannian manifold 위에 metric-compatible torsion-free connection이 유일하게 존재한다는 것을 보인다. 이것이 *리만 기하학의 기본 정리<sub>fundamental theorem of Riemannian geometry</sub>*이다.

::: 정리 4 (리만 기하학의 기본 정리)
Pseudo-Riemannian manifold $(M, g)$ 위에 metric과 compatible하고 torsion-free인 connection $\nabla$이 유일하게 존재한다. 이 connection을 $g$의 *Levi-Civita connection<sub>Levi-Civita 접속</sub>*이라 부른다.
:::

::: 증명
먼저 유일성을 보이기 위해, 그러한 $\nabla$가 존재한다 가정하고 임의의 벡터장 $X, Y, Z$에 대해 metric-compatibility를 세 번 적용하면

$$\begin{aligned}
X\langle Y, Z\rangle &= \langle \nabla_X Y, Z\rangle + \langle Y, \nabla_X Z\rangle \\
Y\langle Z, X\rangle &= \langle \nabla_Y Z, X\rangle + \langle Z, \nabla_Y X\rangle \\
Z\langle X, Y\rangle &= \langle \nabla_Z X, Y\rangle + \langle X, \nabla_Z Y\rangle
\end{aligned}$$

가 모두 성립한다. 첫째 둘째 식의 합에서 셋째 식을 빼고 torsion-free 조건 $\nabla_X Y - \nabla_Y X = [X, Y]$ 등을 정리하면 다음의 *Koszul 공식*

$$2 \langle \nabla_X Y, Z\rangle = X\langle Y, Z\rangle + Y\langle Z, X\rangle - Z\langle X, Y\rangle - \langle X, [Y, Z]\rangle + \langle Y, [Z, X]\rangle + \langle Z, [X, Y]\rangle \tag{$\ast$}$$

을 얻는다. 우변은 $\nabla$에 의존하지 않으므로, $g$의 non-degeneracy에 의해 $\nabla_X Y$가 우변에 의해 유일하게 결정된다. 따라서 그러한 $\nabla$는 많아야 하나이다.

존재성을 보이기 위해 식 ($\ast$)의 우변을 $F(X, Y, Z)$라 하자. $Z$를 $fZ$로 바꾸면 $f F(X, Y, Z)$ 외에 남는 항은

$$(Xf)\langle Y, Z\rangle + (Yf)\langle Z, X\rangle - (Yf)\langle X, Z\rangle - (Xf)\langle Y, Z\rangle = 0$$

이므로 $F$는 $Z$에 대해 $C^\infty$-linear이다. 따라서 $g$의 non-degeneracy에 의해 $2\langle \nabla_X Y, Z\rangle = F(X, Y, Z)$를 모든 $Z$에 대해 만족하는 벡터장 $\nabla_X Y$가 유일하게 존재한다. 같은 방식으로 $X$를 $fX$로 바꾸면

$$(Yf)\langle Z, X\rangle - (Zf)\langle X, Y\rangle + (Zf)\langle Y, X\rangle - (Yf)\langle Z, X\rangle = 0$$

이 남고, $Y$를 $fY$로 바꾸면

$$(Xf)\langle Y, Z\rangle - (Zf)\langle X, Y\rangle + (Zf)\langle X, Y\rangle + (Xf)\langle Z, Y\rangle = 2(Xf)\langle Y, Z\rangle$$

가 남으므로 $\nabla_{fX} Y = f\nabla_X Y$이고 $\nabla_X(fY) = f\nabla_X Y + (Xf)Y$이다. 즉 $\nabla$는 connection이다. 또 $F$의 식에서 바로

$$F(X, Y, Z) + F(X, Z, Y) = 2X\langle Y, Z\rangle, \qquad F(X, Y, Z) - F(Y, X, Z) = 2\langle [X, Y], Z\rangle$$

를 얻으며, 첫째 식은 metric compatibility이고 둘째 식은 torsion-freeness이다.
:::

위 정리의 증명 과정에서 등장한 식 ($\ast$)을 다시 명제로 정리해 두자.

::: 명제 5 (Koszul 공식)
Pseudo-Riemannian manifold $(M, g)$의 Levi-Civita connection $\nabla$는 다음의 식

$$2\langle \nabla_X Y, Z\rangle = X\langle Y, Z\rangle + Y\langle Z, X\rangle - Z\langle X, Y\rangle - \langle X, [Y, Z]\rangle + \langle Y, [Z, X]\rangle + \langle Z, [X, Y]\rangle$$

으로 metric으로부터 명시적으로 표현된다.
:::

## 크리스토펠 기호

Koszul 공식은 local coordinate에서 connection coefficient를 metric으로부터 직접 계산할 수 있게 해 준다. Local coordinate $(x^i)$에서 $E_i = \partial/\partial x^i$를 잡으면 $[E_i, E_j] = 0$이므로 [명제 5](#prop5){: data-lid="s47aq" }에 $X = E_i, Y = E_j, Z = E_k$를 대입하면

$$2\langle \nabla_{E_i} E_j, E_k\rangle = E_i g_{jk} + E_j g_{ki} - E_k g_{ij}$$

가 된다. 따라서 metric $(g_{ij})$의 역행렬 $(g^{ij})$에 대해 $\nabla_{E_i} E_j = \sum_{k=1}^n \Gamma_{ij}^k E_k$의 *Christoffel symbols* $\Gamma_{ij}^k$는 다음과 같이 명시적으로 표현된다.

::: 명제 6
Pseudo-Riemannian manifold $(M, g)$의 Levi-Civita connection의 connection coefficient는 local coordinate $(x^i)$에서

$$\Gamma_{ij}^k = \frac{1}{2} \sum_{l=1}^n g^{kl} \left(\frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} - \frac{\partial g_{ij}}{\partial x^l}\right)$$

로 주어진다. 이를 *Christoffel symbols<sub>크리스토펠 기호</sub>*라 부른다.
:::

Christoffel symbols는 index $i, j$에 대해 대칭이며 ($\Gamma_{ij}^k = \Gamma_{ji}^k$), 이는 [정의 3](#def3){: data-lid="nyx72" } 직후의 관찰과 일치하는 결과이다.

::: 예시 7
유클리드 공간 $\mathbb{R}^n$에 standard metric $g_{ij} = \delta_{ij}$를 주면 모든 $\Gamma_{ij}^k = 0$이며, Levi-Civita connection은 표준적인 component별 미분

$$\nabla_X Y = \sum_{k=1}^n X(Y^k) \frac{\partial}{\partial x^k}$$

으로 환원된다.
:::

## 평행 운반

Connection이 있는 임의의 vector bundle 위에서는 곡선을 따라 벡터를 *상수처럼* 옮기는 자료 — *parallel transport* — 가 정의된다. Tangent bundle의 경우 이는 [명제 2](#prop2){: data-lid="2kz3w" } 앞에서 정의한 $D_t$를 사용하여 다음과 같이 적을 수 있다.

::: 정의 8
Manifold $M$ 위의 tangent bundle $TM$ 위의 connection $\nabla$와 smooth curve $\gamma : I \rightarrow M$이 주어졌다 하자. $\gamma$ 위의 벡터장 $V : I \rightarrow TM$이 다음의 식

$$D_t V = \nabla_{\dot{\gamma}(t)} V = 0$$

을 모든 $t \in I$에서 만족할 때, $V$를 $\gamma$ 위의 *parallel<sub>평행</sub>* 벡터장이라 부른다. 주어진 초기값 $V(t_0) = v_0 \in T_{\gamma(t_0)} M$에 대해 위 조건을 만족하는 유일한 parallel 벡터장이 존재하며 (다음 명제), 이를 통해 정의된 선형 isomorphism

$$P_\gamma^{t_0, t_1} : T_{\gamma(t_0)} M \rightarrow T_{\gamma(t_1)} M, \qquad v_0 \mapsto V(t_1)$$

을 $\gamma$를 따른 *parallel transport<sub>평행 운반</sub>*라 부른다.
:::

::: 명제 9
[정의 8](#def8){: data-lid="xrz0x" }의 parallel transport는 well-defined이다. 즉 임의의 초기값 $v_0 \in T_{\gamma(t_0)} M$에 대해 [정의 8](#def8){: data-lid="rxqrl" }의 식과 초기값 조건을 동시에 만족하는 parallel 벡터장 $V$가 유일하게 존재한다.
:::

::: 증명
우선 구간 $I' \subseteq I$의 image $\gamma(I')$가 하나의 local coordinate $(x^i)$ 안에 들어간다 하자. $I'$ 위에서 $V = \sum_k V^k(t) \partial/\partial x^k$로 표현하면, $D_t V = 0$ 조건은 

$$\dot{V}^k(t) + \sum_{i, j} \Gamma_{ij}^k(\gamma(t)) \dot{\gamma}^i(t) V^j(t) = 0, \qquad k = 1, \ldots, n$$

이라는 $n$개의 일계 선형 ODE 시스템과 동치가 된다. 선형 ODE의 표준 이론에 의해, $I'$의 한 점에서의 값을 주면 $I'$ 전체에서 정의된 해가 유일하게 존재한다.

일반적인 경우 임의의 $t_1 \in I$에 대하여, $t_0$과 $t_1$을 잇는 콤팩트 구간을 유한 개의 소구간으로 나누어 각 소구간의 image가 하나의 local coordinate 안에 들어가도록 할 수 있다. $t_0$을 포함하는 소구간에서 시작하여 앞 소구간의 끝값을 다음 소구간의 초기값으로 삼으면, $t_0$과 $t_1$ 사이에서 parallel 벡터장이 유일하게 결정된다. 각 소구간은 조금 넓혀도 같은 local coordinate 안에 들어가므로, 해의 유일성에 의해 이어 붙인 벡터장은 이음매에서도 smooth이다. 또한 서로 다른 $t_1$에 대해 얻은 벡터장들은 유일성에 의해 공통의 정의역에서 일치하므로, 이들이 $I$ 전체에서 정의된 유일한 parallel 벡터장 $V$를 준다.
:::

Metric-compatible connection이라는 추가 가정이 들어가면, 더 강한 성질이 따른다.

::: 명제 10
$(M, g)$의 Levi-Civita connection $\nabla$에 대해, parallel transport $P_\gamma^{t_0, t_1} : T_{\gamma(t_0)} M \rightarrow T_{\gamma(t_1)} M$은 *isometry*이다. 즉 임의의 $v, w \in T_{\gamma(t_0)} M$에 대해

$$\langle P_\gamma^{t_0, t_1}(v), P_\gamma^{t_0, t_1}(w)\rangle = \langle v, w\rangle$$

이 성립한다.
:::

::: 증명
$V, W$를 $\gamma$ 위의 parallel 벡터장으로 잡고 $f(t) := \langle V(t), W(t)\rangle$을 보면 [명제 2](#prop2){: data-lid="697d8" }의 (3)에서 $f$는 상수이다.
:::

유클리드 공간 안에 놓인 manifold에서는 $D_t$를 다음과 같이 보통의 미분으로 계산할 수 있다.

::: 명제 11
$M \subseteq \mathbb{R}^N$이 embedded submanifold이고, $M$에 유클리드 metric의 restriction $g$를 주자. 곡선 $\gamma : I \rightarrow M$ 위의 벡터장 $V$를 $\mathbb{R}^N$에 값을 갖는 함수로 보면, Levi-Civita connection에 대한 covariant derivative $D_t V(t)$는 $\dot{V}(t) \in \mathbb{R}^N$을 $T_{\gamma(t)} M$ 위로 정사영한 것이다.
:::

::: 증명
$M$의 local coordinate $(x^1, \ldots, x^n)$에 대응하는 매개화를 $\mathbf{x} : U \rightarrow \mathbb{R}^N$이라 하고, 그 편미분을 $\mathbf{x}_i$, $\mathbf{x}_{ij}$로 적자. 그럼 $\partial/\partial x^i = \mathbf{x}_i$이고 $g_{ij} = \langle \mathbf{x}_i, \mathbf{x}_j\rangle$이다. $\partial g_{jl}/\partial x^i = \langle \mathbf{x}_{ij}, \mathbf{x}_l\rangle + \langle \mathbf{x}_j, \mathbf{x}_{il}\rangle$ 등을 대입하면

$$\frac{1}{2}\left(\frac{\partial g_{jl}}{\partial x^i} + \frac{\partial g_{il}}{\partial x^j} - \frac{\partial g_{ij}}{\partial x^l}\right) = \langle \mathbf{x}_{ij}, \mathbf{x}_l\rangle$$

이고, [명제 6](#prop6){: data-lid="wpovh" }에 의해 좌변은 $\sum_k \Gamma_{ij}^k g_{kl} = \bigl\langle \sum_k \Gamma_{ij}^k \mathbf{x}_k, \mathbf{x}_l\bigr\rangle$이다. 이것이 모든 $l$에 대해 성립하므로 $\mathbf{x}_{ij}$의 정사영은 $\sum_k \Gamma_{ij}^k \mathbf{x}_k$이다. 이제 $V = \sum_k V^k \mathbf{x}_k$를 미분하면

$$\dot{V} = \sum_k \dot{V}^k \mathbf{x}_k + \sum_{i, j} \dot{\gamma}^i V^j \mathbf{x}_{ij}$$

이고, 그 정사영은 $\sum_k \bigl(\dot{V}^k + \sum_{i, j} \Gamma_{ij}^k \dot{\gamma}^i V^j\bigr) \mathbf{x}_k = D_t V$이다.
:::

Parallel transport는 임의의 곡선 $\gamma$에 대해 정의되지만, 일반적으로 두 끝점 $p = \gamma(t_0), q = \gamma(t_1)$ 사이에 여러 곡선이 존재하는 경우 곡선마다 다른 isomorphism $P_\gamma^{t_0, t_1}$이 얻어진다. 이 *path-dependence*가 어떻게 측정되는지를 다루는 자료가 [§리만 곡률](/ko/math/riemannian_geometry/curvature){: data-lid="u2zl0" }에서 정의되는 *리만 곡률 텐서*이다.

---

**참고문헌**

**[Lee]** John M. Lee. *Introduction to Riemannian Manifolds*, Graduate texts in mathematics, Springer, 2019

---
