---
title: "지수사상"
description: "측지선의 자료를 한 점의 접공간 위로 모으는 지수사상을 정의하고 매끄러움을 보인다. 역함수 정리로 정규근방과 정규좌표를 얻고 계량, 크리스토펠 기호, 가우스 보조정리를 다룬 뒤, 짧은 측지선이 최단곡선이라는 것과 호프-리노 정리를 증명한다."
excerpt: "측지선을 한 점의 접공간 위로 모으는 지수사상과 정규좌표, 가우스 보조정리, 호프-리노 정리"

categories: [Math / Riemannian Geometry]
permalink: /ko/math/riemannian_geometry/exponential_map
sidebar: 
    nav: "riemannian_geometry-ko"

date: 2026-06-20
weight: 6

published: false

---

[§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="e17f9" }에서 우리는 Riemannian manifold $(M, g)$의 각 점 $p$와 vector $v \in T_p M$마다 초기조건 $\gamma(0) = p$, $\dot{\gamma}(0) = v$를 만족하는 측지선이 국소적으로 유일하게 존재함을 보았다. 유일성에 의해 이러한 측지선들은 정의역의 공통부분에서 일치하므로, 이들을 모두 이어 붙이면 가장 큰 열린구간에서 정의된 측지선을 얻는다. 이를 $\gamma_v$로 적기로 하자. 같은 글의 [§측지선, ⁋참고 10](/ko/math/riemannian_geometry/geodesics#rmk10){: data-lid="yo0w0" }에서 예고했듯, 대응 $v \mapsto \gamma_v(1)$은 한 점의 tangent space 위로 측지선의 자료를 모아 manifold의 국소 구조를 linearize하는 도구가 된다. 이 글에서는 이 대응, 즉 *exponential map*을 정식으로 도입하고, 그것이 smooth 국소 diffeomorphism임을 보인 뒤, 이로부터 얻는 normal coordinate와 Gauss lemma를 다룬다. 마지막으로 이를 사용하여 짧은 측지선이 최단곡선임을 보이고 Hopf–Rinow 정리를 증명한다.

## Exponential map의 정의

측지선은 그 정의역이 항상 $\mathbb{R}$ 전체일 필요가 없으므로, exponential map은 $T_p M$ 전체가 아니라 $0$의 적당한 근방 위에서만 정의된다. 다음 정의에서 그 정의역을 명시한다.

::: 정의 1
Riemannian manifold $(M, g)$의 점 $p \in M$에 대해, 집합

$$\mathcal{E}_p = \{v \in T_p M \mid \gamma_v \text{ is defined on an interval containing } [0, 1]\}$$

위에서 정의되는 *exponential map<sub>지수사상</sub>* $\exp_p : \mathcal{E}_p \rightarrow M$을

$$\exp_p(v) = \gamma_v(1)$$

로 정의한다. 여기서 $\gamma_v$는 [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="lhdag" }의 초기조건 $\gamma_v(0) = p$, $\dot{\gamma}_v(0) = v$를 만족하는, 가장 큰 열린구간에서 정의된 측지선이다.
:::

$v = 0$에 대응하는 측지선은 상수곡선 $\gamma_0(t) \equiv p$이므로 $0 \in \mathcal{E}_p$이며 $\exp_p(0) = p$이다. 정의역 $\mathcal{E}_p$가 열린집합이고 그 위에서 $\exp_p$가 매끄럽다는 사실은 다음 절에서 측지선이 초기조건에 매끄럽게 의존한다는 성질로부터 보일 것이다. 그에 앞서, exponential map이 어떻게 측지선 전체의 자료를 담는지를 보이는 동차성을 정리해 둔다.

다음 보조정리는 측지선을 정의하는 방정식이 매개변수 $t$의 일차 재척도에 대해 가지는 동차성<sub>homogeneity</sub>을 표현한다. 즉 초기속도에 $s$를 곱하면 같은 측지선을 $s$배의 속도로 지나가는 측지선을 얻는다. ($s < 0$이면 반대 방향으로 지나간다.)

::: 보조정리 2
Riemannian manifold $(M, g)$의 점 $p$, vector $v \in T_p M$, 그리고 실수 $s$에 대해, $\gamma_v(st)$가 정의되는 모든 $t$에서 $\gamma_{sv}(t)$도 정의되고

$$\gamma_{sv}(t) = \gamma_v(st)$$

가 성립한다. 특히 $\gamma_v$가 $t = s$에서 정의되면 $sv \in \mathcal{E}_p$이고 $\exp_p(sv) = \gamma_v(s)$이다.
:::

::: 증명
곡선 $\sigma(t) := \gamma_v(st)$를 정의하자. $\gamma_v$의 정의역은 $0$을 포함하는 열린구간이므로, $\gamma_v(st)$가 정의되는 $t$들도 $0$을 포함하는 열린구간을 이룬다. 연쇄법칙에 의해 $\dot{\sigma}(t) = s \dot{\gamma}_v(st)$이고, 곡선을 따른 covariant derivative에 대해 다시 연쇄법칙을 적용하면

$$D_t \dot{\sigma}(t) = D_t\bigl(s \dot{\gamma}_v(st)\bigr) = s^2 (D_t \dot{\gamma}_v)(st)$$

이다. $\gamma_v$가 측지선이므로 $D_t \dot{\gamma}_v \equiv 0$이고, 따라서 $D_t \dot{\sigma} \equiv 0$이 되어 $\sigma$도 측지선이다. 또한 $\sigma(0) = \gamma_v(0) = p$이고 $\dot{\sigma}(0) = s \dot{\gamma}_v(0) = sv$이므로, $\sigma$는 초기조건 $\sigma(0) = p$, $\dot{\sigma}(0) = sv$를 만족하는 측지선이다. [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="cby68" }의 유일성에 의해 $\sigma$는 $\gamma_{sv}$를 $\sigma$의 정의역으로 제한한 것이고, 따라서 $\gamma_{sv}(t) = \gamma_v(st)$이다. $\gamma_v$가 $t = s$에서 정의되면 $\sigma$는 $[0, 1]$을 포함하는 구간에서 정의되므로, $t = 1$을 대입하여 $\exp_p(sv) = \gamma_{sv}(1) = \gamma_v(s)$를 얻는다.
:::

[보조정리 2](#lem2){: data-lid="o9q4e" }는 한 vector $v$가 정하는 직선 $s \mapsto sv$가 exponential map 아래에서 측지선 $s \mapsto \gamma_v(s)$로 보내짐을 말해 준다. 즉 exponential map은 $T_p M$의 원점을 지나는 직선들을 $p$를 지나는 측지선들로 옮기며, 이것이 exponential map이 $p$ 근방의 기하를 그 tangent space 위로 끌어올리는 방식이다.

## 매끄러움과 0에서의 미분

Exponential map의 정의역이 열린집합이고 그 위에서 exponential map이 매끄럽다는 사실은 상미분방정식 해의 초기조건에 대한 smooth 의존성에서 나온다. [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="xaqo9" }의 증명에서 측지선 방정식은 위치와 속도를 변수로 하는 일계 상미분방정식 시스템으로 환원되었다. 이는 $TM$ 위의 벡터장의 integral flow에 대한 방정식이므로, 벡터장의 flow에 대한 일반적인 정리를 적용할 수 있다.

::: 명제 3
Riemannian manifold $(M, g)$에 대하여 $TM$의 subset $\mathcal{E} = \bigcup_{p \in M} \mathcal{E}_p$는 열린집합이고, 각 $v \in \mathcal{E}_p$를 $\exp_p(v)$로 보내는 함수 $\mathcal{E} \rightarrow M$은 매끄럽다. 특히 각각의 점 $p$에 대해 $\mathcal{E}_p$는 $T_p M$의 열린집합이고 $\exp_p : \mathcal{E}_p \rightarrow M$은 매끄럽다. 더욱이 $\mathcal{E}_p$는 $0$에 대해 *star-shaped*이다. 즉 $v \in \mathcal{E}_p$이면 모든 $0 \le s \le 1$에 대해 $sv \in \mathcal{E}_p$이다.
:::

::: 증명
각각의 $v \in TM$에 대하여, $TM$ 안의 곡선 $t \mapsto \dot{\gamma}_v(t)$의 $t = 0$에서의 속도벡터를 $G(v) \in T_v(TM)$이라 하자. $M$의 local coordinate $(x^i)$와 이에 대응하는 $TM$의 local coordinate $(x^i, w^i)$에서 측지선 방정식을 [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="79gky" }의 증명과 같이 일계 시스템으로 쓰면

$$G = \sum_k w^k \frac{\partial}{\partial x^k} - \sum_{i, j, k} \Gamma_{ij}^k(x) w^i w^j \frac{\partial}{\partial w^k}$$

이므로 $G$는 $TM$ 위의 smooth 벡터장이다. 또 이 식에 의해 $G$의 integral flow는 정확히 측지선 $\gamma$의 속도 $\dot{\gamma}$로 주어지는 곡선들이다. 따라서 $v$에서 시작하는 $G$의 maximal integral flow는 $\gamma_v$의 정의역에서 정의된 $\dot{\gamma}_v$이다.

이제 [\[미분다양체\] §벡터장, ⁋정리 6](/ko/math/manifolds/vector_fields#thm6){: data-lid="b65ur" }을 $G$에 적용하자. $G$의 flow를 $\phi^t$라 하면 $\phi^1$의 정의역은 정확히 $\mathcal{E}$이고, 이는 $TM$의 열린집합이며 $\phi^1$은 그 위에서 매끄럽다. $\phi^1(v) = \dot{\gamma}_v(1)$이므로, $v \in \mathcal{E}_p$에 대하여 $\exp_p(v) = \gamma_v(1)$은 $\phi^1(v)$를 projection $TM \rightarrow M$으로 보낸 것이다. 따라서 첫째 주장을 얻고, 이를 $T_p M$으로 제한하면 둘째 주장을 얻는다. 마지막으로 $v \in \mathcal{E}_p$이면 $\gamma_v$가 $[0, 1]$에서 정의되므로 [보조정리 2](#lem2){: data-lid="4geff" }에 의해 $0 \le s \le 1$에 대해 $sv \in \mathcal{E}_p$이다.
:::

[보조정리 2](#lem2){: data-lid="4g236" }에 의해 $v \in \mathcal{E}_p$이면 $[0, 1]$에서 $\gamma_v(s) = \exp_p(sv)$이므로, $\mathcal{E}_p$가 star-shaped라는 것은 $\exp_p(v)$로 가는 측지선 전체가 $\exp_p$의 image 안에 있음을 뜻한다. 이제 exponential map의 핵심 성질, 즉 $0$에서의 미분을 계산한다. 여기서 우리는 vector space $T_p M$의 한 점 $0$에서의 tangent space $T_0(T_p M)$을 vector space 자신 $T_p M$과 표준적으로 동일시한다. 구체적으로, $v \in T_p M$을 곡선 $t \mapsto tv$의 $t = 0$에서의 속도벡터로 보는 동일시이다.

::: 명제 4
위의 표준적 동일시 $T_0(T_p M) \cong T_p M$ 아래에서, exponential map $\exp_p$의 $0$에서의 미분은 항등사상이다. 즉

$$(d\exp_p)_0 = \id_{T_p M}$$

이다.
:::

::: 증명
임의의 $v \in T_p M \cong T_0(T_p M)$을 잡자. 동일시에 따라 $v$는 곡선 $\tau(t) := tv$ (값이 $T_p M$ 안에 있는 곡선)의 $t = 0$에서의 속도벡터로 표현된다. 미분의 정의에 의해, $(d\exp_p)_0(v)$는 합성곡선 $t \mapsto \exp_p(\tau(t)) = \exp_p(tv)$의 $t = 0$에서의 속도벡터이다. [보조정리 2](#lem2){: data-lid="7indw" }에 의해 $\exp_p(tv) = \gamma_v(t)$이므로, 이 합성곡선은 측지선 $\gamma_v$ 자신이고, 따라서

$$(d\exp_p)_0(v) = \left.\frac{d}{\dd{t}}\right\vert_{t = 0} \exp_p(tv) = \left.\frac{d}{\dd{t}}\right\vert_{t = 0} \gamma_v(t) = \dot{\gamma}_v(0) = v$$

를 얻는다. $v$가 임의였으므로 $(d\exp_p)_0 = \id_{T_p M}$이다.
:::

## Normal neighborhood와 normal coordinate

[명제 4](#prop4){: data-lid="ropw7" }에서 $(d\exp_p)_0$이 가역이므로, manifold 사이의 smooth 함수에 대한 역함수 정리를 적용할 수 있다. 이로부터 exponential map이 $p$ 근방에 coordinate system을 부여한다.

::: 정의 5
Riemannian manifold $(M, g)$의 점 $p$에 대해, $0$의 star-shaped 열린근방 $V \subseteq T_p M$이 존재하여 $\exp_p\vert_V : V \rightarrow \exp_p(V)$가 diffeomorphism이 될 때, image $U := \exp_p(V)$를 $p$의 *normal neighborhood<sub>정규근방</sub>*라 부른다.
:::

::: 증명
[명제 3](#prop3){: data-lid="3qwy3" }에 의해 $\exp_p$는 $0$의 열린근방 $\mathcal{E}_p$ 위에서 매끄러우며, [명제 4](#prop4){: data-lid="yj3wo" }에 의해 $(d\exp_p)_0 = \id_{T_p M}$은 isomorphism이다. 따라서 manifold 사이의 smooth 함수에 대한 [\[미분다양체\] §부분다양체와 역함수 정리, ⁋따름정리 5](/ko/math/manifolds/submanifolds#cor5){: data-lid="qomph" }에 의해, $0$의 적당한 열린근방 $V_0$ 위에서 $\exp_p$가 $V_0$와 $\exp_p(V_0)$ 사이의 diffeomorphism을 정의한다. $V_0$ 안에 $\lVert \cdot \rVert_g$에 대한 $0$ 중심의 열린 공 $V$를 잡으면 이는 [명제 3](#prop3){: data-lid="2wrcr" }의 의미에서 $0$에 대해 star-shaped이고 $\exp_p\vert_V$도 diffeomorphism이며, $U = \exp_p(V)$는 normal neighborhood이다.
:::

Normal neighborhood 위에서 exponential map의 역사상은 $T_p M$ 위로의 smooth 좌표를 준다. 여기에 tangent space의 orthonormal basis를 통한 선형동형을 합성하면 manifold 위의 구체적인 coordinate system을 얻는다.

::: 정의 6
$p$의 normal neighborhood $U = \exp_p(V)$와 $T_p M$의 $g_p$에 대한 orthonormal basis $(E_1, \ldots, E_n)$이 주어졌다 하자. 이 basis가 정하는 선형동형 $E : \mathbb{R}^n \rightarrow T_p M$, $E(x^1, \ldots, x^n) = \sum_i x^i E_i$에 대해, 합성

$$\varphi := E^{-1} \circ (\exp_p\vert_V)^{-1} : U \rightarrow \mathbb{R}^n$$

을 $p$를 중심으로 하는 *normal coordinate<sub>정규좌표</sub>*라 부른다.
:::

정의에 의해 $\varphi(p) = 0$이며, 점 $\exp_p(v) \in U$의 normal coordinate는 $v = \sum_i x^i E_i$를 만족하는 $(x^1, \ldots, x^n)$이다. 이 coordinate system이 가지는 특징적인 성질들을 모아 다음 명제로 정리한다. 핵심은 normal coordinate에서 $p$를 지나는 측지선들이 원점을 지나는 직선으로 보이고, 그 결과 $p$에서 metric과 connection이 가장 단순한 형태를 가진다는 것이다.

::: 명제 7
$p$를 중심으로 하는 normal coordinate $(x^i)$에서 다음이 성립한다.

1. 각 $v = \sum_i v^i E_i \in V$에 대해, 측지선 $\gamma_v$는 좌표상에서 원점을 지나는 직선 $t \mapsto (t v^1, \ldots, t v^n)$으로 표현된다 (이것이 정의되는 $t$에 대해).
2. Metric의 성분은 $p$에서 $g_{ij}(p) = \delta_{ij}$이다.
3. Christoffel symbols는 $p$에서 모두 소멸한다. 즉 $\Gamma_{ij}^k(p) = 0$이다.
:::

::: 증명
(1) $v = \sum_i v^i E_i \in V$에 대해 [보조정리 2](#lem2){: data-lid="hme2l" }에 의해 $\exp_p(tv) = \gamma_v(t)$이고, $tv = \sum_i (t v^i) E_i$의 normal coordinate는 정의상 $(t v^1, \ldots, t v^n)$이다. 따라서 $\varphi(\gamma_v(t)) = (t v^1, \ldots, t v^n)$이 되어, $\gamma_v$는 좌표상에서 원점을 지나는 직선이다.

(2) Normal coordinate의 좌표기저 vector $\partial_i\vert_p$는 $\varphi$의 미분 $\dd{\varphi_p}$의 역, 즉 $(\dd{\varphi_p})^{-1}(e_i)$이다. 한편 $\varphi = E^{-1} \circ (\exp_p\vert_V)^{-1}$이고 [명제 4](#prop4){: data-lid="wxurq" }에서 $(d\exp_p)_0 = \id$이므로, $p$에서의 미분은 $\dd{\varphi_p} = E^{-1} \circ (d\exp_p)_0^{-1} = E^{-1}$이며, 따라서 $\partial_i\vert_p = E(e_i) = E_i$이다. $(E_i)$가 $g_p$에 대한 orthonormal basis이므로

$$g_{ij}(p) = g_p(\partial_i\vert_p, \partial_j\vert_p) = g_p(E_i, E_j) = \delta_{ij}$$

이다.

(3) $v = \sum_i v^i E_i \in V$를 임의로 잡자. (1)에 의해 $\gamma_v(t)$의 좌표성분은 $\gamma_v^k(t) = t v^k$이므로 $\ddot{\gamma}_v^k(t) = 0$이다. [§측지선, ⁋정의 4](/ko/math/riemannian_geometry/geodesics#def4){: data-lid="qfsft" } 직후의 좌표 측지선 방정식

$$\ddot{\gamma}_v^k(t) + \sum_{i, j} \Gamma_{ij}^k(\gamma_v(t)) \dot{\gamma}_v^i(t) \dot{\gamma}_v^j(t) = 0$$

에 이를 대입하면, $\dot{\gamma}_v^i(t) = v^i$이므로

$$\sum_{i, j} \Gamma_{ij}^k(\gamma_v(t)) v^i v^j = 0$$

이 모든 $t$에서 성립한다. $t = 0$에서 $\gamma_v(0) = p$이므로

$$\sum_{i, j} \Gamma_{ij}^k(p) v^i v^j = 0$$

이고, 이는 모든 $v = (v^1, \ldots, v^n) \in \mathbb{R}^n$ (충분히 작은 $v$, 따라서 척도조정으로 모든 $v$)에 대해 성립한다. 각 $k$에 대해 $\sum_{i, j} \Gamma_{ij}^k(p) v^i v^j$는 $v$에 대한 이차형식이고, Levi-Civita connection은 torsion-free이므로 [§레비-치비타 접속, ⁋정의 3](/ko/math/riemannian_geometry/Levi-Civita_connection#def3){: data-lid="w9r31" }에 의해 $\Gamma_{ij}^k(p) = \Gamma_{ji}^k(p)$로 대칭이다. 대칭인 이차형식이 항등적으로 $0$이면 그 계수가 모두 $0$이므로 ($v = E_i + E_j$ 등을 대입해 편극화하면), $\Gamma_{ij}^k(p) = 0$을 얻는다.
:::

[명제 7](#prop7){: data-lid="ue559" }은 normal coordinate가 점 $p$에서 manifold를 <em-ko>유클리드 공간에 일차근사적으로 가장 가깝게</em-ko> 펴는 좌표임을 말해 준다. $g_{ij}(p) = \delta_{ij}$와 $\Gamma_{ij}^k(p) = 0$은 곡률을 계산할 때 한 점에서의 계산을 크게 단순화하는 도구가 된다. 다만 이 성질들은 일반적으로 점 $p$에서만 성립하며, $p$를 벗어나면 $g_{ij}$의 일차 도함수가 다시 나타날 수 있다 (오직 $M$이 평탄할 때만 좌표 전체에서 $g_{ij} = \delta_{ij}$로 둘 수 있다).

## Gauss lemma

Normal coordinate는 $p$를 지나는 측지선을 원점을 지나는 직선으로 펴므로, $T_p M$의 동심 구면이 normal neighborhood 안에서 어떤 자취로 보이는지를 물을 수 있다. Gauss lemma는 이 측지구면이 방사방향 측지선과 직교함을 말한다. 먼저 그 자취들에 이름을 붙인다. 반지름 $r > 0$에 대해, exponential map의 정의역 안의 구면 $S_r := \{v \in V : \lVert v \rVert_g = r\}$의 image $\exp_p(S_r)$을 반지름 $r$의 *geodesic sphere<sub>측지구면</sub>*라 부른다.

Gauss lemma를 깔끔하게 진술하기 위해, exponential map의 미분이 방사벡터와 그에 수직인 벡터에 대해 어떻게 작용하는지를 비교한다. 다음 보조정리가 핵심 계산이다.

::: 보조정리 8
$v \in V \setminus \{0\}$에 대해, $T_v(T_p M) \cong T_p M$의 동일시 아래에서 $v$ 자신을 방사벡터로 본다. 그럼 임의의 $w \in T_p M \cong T_v(T_p M)$에 대해

$$\bigl\langle (d\exp_p)_v(v), (d\exp_p)_v(w) \bigr\rangle_{\exp_p(v)} = \langle v, w \rangle_p$$

가 성립한다.
:::

::: 증명
$w$를 $v$에 평행한 성분과 수직인 성분으로 나누면 양변이 모두 $w$에 대해 선형이므로, $w = v$인 경우와 $\langle v, w \rangle_p = 0$인 경우만 보이면 충분하다.

먼저 $w = v$인 경우. [명제 4](#prop4){: data-lid="b5fwy" }의 증명과 같이 곡선 $t \mapsto v + tv = (1 + t)v$를 생각하면, [보조정리 2](#lem2){: data-lid="n43eg" }에 의해 $\exp_p((1 + t)v) = \gamma_v(1 + t)$이므로

$$(d\exp_p)_v(v) = \left.\frac{d}{\dd{t}}\right\vert_{t = 0} \gamma_v(1 + t) = \dot{\gamma}_v(1)$$

이다. 측지선의 속력은 [§측지선, ⁋명제 6](/ko/math/riemannian_geometry/geodesics#prop6){: data-lid="2v9yv" }에 의해 상수이고 $\dot{\gamma}_v(0) = v$이므로, $\lVert \dot{\gamma}_v(1) \rVert = \lVert v \rVert$이다. 따라서

$$\langle (d\exp_p)_v(v), (d\exp_p)_v(v) \rangle = \lVert \dot{\gamma}_v(1) \rVert^2 = \lVert v \rVert^2 = \langle v, v \rangle_p$$

가 되어 $w = v$인 경우가 성립한다.

다음으로 $\langle v, w \rangle_p = 0$인 경우. $w$를 실현하는 변분을 잡는다. $T_p M$ 안에서 $s \mapsto v(s)$를 $v(0) = v$, $\frac{d}{\dd{s}}\big\vert_{s=0} v(s) = w$이고 $\lVert v(s) \rVert_g \equiv \lVert v \rVert_g$인 곡선으로 택한다 ($\langle v, w\rangle_p = 0$이므로 원점 중심의 반지름 $\lVert v \rVert_g$인 구면 위의 곡선으로 가능하다). 이제 변분

$$\Gamma(s, t) := \exp_p\bigl(t v(s)\bigr)$$

를 생각하자. 각 $s$에 대해 $t \mapsto \Gamma(s, t)$는 [보조정리 2](#lem2){: data-lid="41ms0" }에 의해 측지선 $\gamma_{v(s)}$이며, $\Gamma(0, t) = \gamma_v(t)$이다. 변분장은

$$J(t) := \left.\frac{\partial \Gamma}{\partial s}\right\vert_{s = 0}(t) = (d\exp_p)_{tv}(t w)$$

이고, 특히 $t = 1$에서 $J(1) = (d\exp_p)_v(w)$이다. 또한 $\partial_t \Gamma(0, t) = \dot{\gamma}_v(t)$이므로, 우리가 보이려는 것은 $\langle J(1), \dot{\gamma}_v(1) \rangle = 0$이다.

함수 $f(t) := \langle J(t), \dot{\gamma}_v(t) \rangle$를 생각하자. Metric-compatibility에 의해

$$\frac{d}{\dd{t}} f(t) = \langle D_t J, \dot{\gamma}_v \rangle + \langle J, D_t \dot{\gamma}_v \rangle$$

이고, $\gamma_v$가 측지선이므로 둘째 항은 $0$이다. 첫째 항을 위해 대칭 보조정리 $D_t \partial_s \Gamma = D_s \partial_t \Gamma$ ([§측지선, §§에너지의 제1변분](/ko/math/riemannian_geometry/geodesics#에너지의-제1변분){: data-lid="msecu" }에서 사용한 것) 를 적용하면 $D_t J = D_t \partial_s \Gamma\vert_{s=0} = D_s \partial_t \Gamma\vert_{s=0}$이고, 따라서

$$\langle D_t J, \dot{\gamma}_v \rangle = \langle D_s \partial_t \Gamma, \partial_t \Gamma \rangle\big\vert_{s = 0} = \frac{1}{2} \left.\frac{\partial}{\partial s}\right\vert_{s = 0} \langle \partial_t \Gamma, \partial_t \Gamma \rangle$$

이다. 그런데 각 $s$에 대해 $\partial_t \Gamma(s, t) = \dot{\gamma}_{v(s)}(t)$의 크기는 측지선의 속력이라 상수이고 그 값은 $\lVert \dot{\gamma}_{v(s)}(0) \rVert = \lVert v(s) \rVert = \lVert v \rVert$로 $s$에 무관하다. 즉 $\langle \partial_t \Gamma, \partial_t \Gamma \rangle \equiv \lVert v \rVert^2$은 $s$에 대해 상수이므로 그 $s$-미분이 $0$이고, 따라서 $\frac{d}{\dd{t}} f(t) = 0$이다.

이로써 $f$는 상수이다. 한편 $J(0) = (d\exp_p)_0(0) = 0$이므로 $f(0) = \langle J(0), \dot{\gamma}_v(0) \rangle = 0$이고, 따라서 $f \equiv 0$이다. 특히 $f(1) = \langle J(1), \dot{\gamma}_v(1) \rangle = \langle (d\exp_p)_v(w), (d\exp_p)_v(v) \rangle = 0 = \langle v, w \rangle_p$를 얻는다.
:::

[보조정리 8](#lem8){: data-lid="21vmo" }으로부터 Gauss lemma가 곧바로 따라 나온다.

::: 정리 9 (Gauss lemma)
Normal neighborhood $U = \exp_p(V)$ 안에서, $p$를 지나는 방사 측지선은 자신이 만나는 측지구면과 직교한다. 즉 $v \in V \setminus \{0\}$이고 $q = \exp_p(v)$이며 $r = \lVert v \rVert_g$이면, $q$에서 측지선 $\gamma_v$의 속도벡터 $\dot{\gamma}_v(1)$는 측지구면 $\exp_p(S_r)$의 $q$에서의 tangent space에 수직이다.
:::

::: 증명
측지구면 $\exp_p(S_r)$의 $q = \exp_p(v)$에서의 tangent space는, $S_r = \{u \in V : \lVert u \rVert = r\}$이 $v$에서 가지는 tangent space를 $(d\exp_p)_v$로 보낸 것이다. $S_r$의 $v$에서의 tangent space는 $v$에 수직인 vector들 $\{w \in T_p M \mid \langle v, w \rangle_p = 0\}$로 이루어지므로, $\exp_p(S_r)$의 $q$에서의 tangent vector는 $\langle v, w \rangle_p = 0$인 $w$에 대한 $(d\exp_p)_v(w)$ 꼴이다.

한편 [보조정리 8](#lem8){: data-lid="lvsu4" }의 증명에서 $\dot{\gamma}_v(1) = (d\exp_p)_v(v)$임을 보였다. 따라서 임의의 그러한 tangent vector $(d\exp_p)_v(w)$에 대해, [보조정리 8](#lem8){: data-lid="xikpt" }에 의해

$$\langle \dot{\gamma}_v(1), (d\exp_p)_v(w) \rangle_q = \langle (d\exp_p)_v(v), (d\exp_p)_v(w) \rangle_q = \langle v, w \rangle_p = 0$$

이다. 즉 $\dot{\gamma}_v(1)$는 측지구면의 모든 tangent vector에 수직이다.
:::

{% diagram Math/Riemannian_Geometry/Exponential_Map-1.svg width="30.29em" alt="Gauss lemma: exp_p는 T_pM의 동심원 S_r과 원점에서 나가는 ray를 측지구면 exp_p(S_r)과 방사 측지선으로 옮기며, v ⊥ w이면 q=exp_p(v)에서 γ̇_v(1)과 (d exp_p)_v(w)도 수직이다" %}

[보조정리 8](#lem8){: data-lid="sk5qh" }에서 $w = v$인 경우는 방사 측지선 $\gamma_v\vert_{[0, 1]}$의 길이가 $T_p M$에서의 거리 $\lVert v \rVert$와 같음을 뜻한다. 여기에 Gauss lemma의 직교성을 더하면 이 측지선이 $p$와 $\exp_p(v)$를 잇는 곡선들 중 가장 짧다는 것을 보일 수 있다. 이는 [§측지선, ⁋따름정리 5](/ko/math/riemannian_geometry/geodesics#cor5){: data-lid="15rgq" } 뒤에서 언급했던, 측지선이 충분히 짧은 구간에서 길이를 최소화한다는 주장으로, [명제 12](#prop12){: data-lid="sw52v" }에서 증명한다.

## 예시

가장 기본적인 두 예시에서 exponential map을 직접 계산한다.

::: 예시 10
유클리드 공간 $\mathbb{R}^n$에 standard metric을 주자. [§측지선, ⁋예시 8](/ko/math/riemannian_geometry/geodesics#ex8){: data-lid="ajvtr" }에서 보았듯 측지선은 직선 $\gamma_v(t) = p + tv$이며, 이는 모든 $t \in \mathbb{R}$에서 정의된다. 따라서 $\mathcal{E}_p = T_p M = \mathbb{R}^n$이고

$$\exp_p(v) = \gamma_v(1) = p + v$$

이다. 즉 $T_p \mathbb{R}^n \cong \mathbb{R}^n$을 표준적으로 $\mathbb{R}^n$과 동일시하면 exponential map은 평행이동 $v \mapsto p + v$이다. 이는 전체 위에서 diffeomorphism이므로 $\mathbb{R}^n$ 전체가 임의의 $p$의 normal neighborhood이며, [명제 4](#prop4){: data-lid="4a9gy" }의 $(d\exp_p)_0 = \id$도 평행이동의 미분이 항등사상이라는 사실로 직접 확인된다. 이 경우 normal coordinate는 ($p$를 원점으로 옮긴) 표준 데카르트 좌표이고, 모든 점에서 $g_{ij} = \delta_{ij}$, $\Gamma_{ij}^k = 0$이다.
:::

::: 예시 11
$\mathbb{R}^3$에 매장된 단위 구면 $S^2$에 round metric을 주자. [§측지선, ⁋예시 9](/ko/math/riemannian_geometry/geodesics#ex9){: data-lid="cqjk6" }에서 점 $p \in S^2$와 unit vector $v \in T_p S^2$에 대한 측지선이 대원

$$\gamma_v(t) = (\cos t) p + (\sin t) v$$

임을 보았다. 일반의 $v \in T_p S^2$에 대해서는 [보조정리 2](#lem2){: data-lid="0n43s" }의 동차성으로 속력 $\lVert v \rVert = r$을 반영하면

$$\gamma_v(t) = (\cos rt) p + \frac{\sin rt}{r} v$$

이고, 따라서

$$\exp_p(v) = \gamma_v(1) = (\cos r) p + \frac{\sin r}{r} v, \qquad r = \lVert v \rVert$$

이다. 기하적으로 $\exp_p$는 접평면 $T_p S^2$의 vector $v$를, $v$ 방향의 대원을 따라 arc length $r = \lVert v \rVert$만큼 나아간 점으로 보내는 *방사사상*이다. 이 사상은 $r < \pi$인 영역, 즉 열린 공 $\{v : \lVert v \rVert < \pi\}$ 위에서 diffeomorphism이며, 그 image는 $p$의 대척점 $-p$를 제외한 $S^2 \setminus \{-p\}$로서 $p$의 normal neighborhood이다. 반지름 $r$의 측지구면 $\exp_p(S_r)$은 $p$로부터의 거리가 $r$인 위도원이며 ([명제 12](#prop12){: data-lid="uzhm6" }), [정리 9](#thm9){: data-lid="5yuey" }가 말하듯 $p$에서 나오는 대원들(경도선)이 이 위도원들과 직교한다. $r = \pi$에서 $\exp_p$가 구면 $S_\pi$ 전체를 한 점 $-p$로 보내 diffeomorphism이 깨지는 것은, normal neighborhood가 일반적으로 $T_p M$ 전체로 확장되지 않는 전형적인 예이다.
:::

[예시 11](#ex11){: data-lid="89iz0" }에서 보듯 $S^2$의 exponential map은 한 점의 접평면에서 측지거리를 따라 구면을 펴는 사상이며, 이는 지도제작에서 한 점을 중심으로 한 *방위투영*의 기하적 모형이기도 하다. 일반의 Riemannian manifold에서도 exponential map은 같은 방식으로 tangent space의 평탄한 기하를 측지선을 따라 manifold 위로 옮기며, 이로써 우리는 한 점 근방의 곡률 정보를 tangent space 위의 좌표로 환원해 분석할 수 있다.

## 최단곡선과 완비성

이 절에서 $(M, g)$는 connected Riemannian manifold이고 $d_g$는 [§리만 계량, ⁋정의 2](/ko/math/riemannian_geometry/Riemannian_metric#def2){: data-lid="ul74n" } 뒤에서 정의한 거리이다. $d_g$가 대칭이고 삼각부등식을 만족한다는 것은 정의에서 바로 나오며, $p \neq q$이면 $d_g(p, q) > 0$이라는 것은 다음 명제에서 얻는다.

::: 명제 12
점 $p \in M$에 대해 $\delta > 0$을 $\exp_p$가 열린 공 $\{v \in T_p M : \lVert v \rVert_g < \delta\}$ 위에서 그 image로의 diffeomorphism이 되도록 택하자.

1. $\lVert v \rVert_g < \delta$이면 $d_g(p, \exp_p(v)) = \lVert v \rVert_g$이다. 즉 측지선 $\gamma_v\vert_{[0, 1]}$은 $p$에서 $\exp_p(v)$로 가는 곡선들 중 길이가 가장 짧다. 또한 길이가 $\lVert v \rVert_g$인 다른 곡선은 모두 $\gamma_v\vert_{[0, 1]}$을 단조롭게 다시 매개화한 것이다.
2. $0 < \rho \le \delta$이면 $\exp_p\bigl(\{v \in T_p M : \lVert v \rVert_g < \rho\}\bigr) = \{q \in M : d_g(p, q) < \rho\}$이다.

특히 $p \neq q$이면 $d_g(p, q) > 0$이고, $d_g$가 정의하는 위상은 $M$의 원래 위상과 같다.
:::

::: 증명
$U = \exp_p(\{\lVert v \rVert_g < \delta\})$라 하고, $x \in U$에 대해 $x = \exp_p(u)$, $\lVert u \rVert_g < \delta$일 때 $r(x) = \lVert u \rVert_g$라 하자. $r$은 $U$에서 연속이고 $U \setminus \{p\}$에서 매끄럽다. $x = \exp_p(u) \neq p$에서 $\nu_x := (d\exp_p)_u(u / \lVert u \rVert_g)$라 하면 [보조정리 8](#lem8){: data-lid="s7zpr" }에 의해 $\nu_x$는 단위벡터이고, 임의의 $\xi = (d\exp_p)_u(w) \in T_x M$에 대해

$$\langle \nu_x, \xi \rangle = \frac{\langle u, w \rangle_p}{\lVert u \rVert_g} = \dd{r_x}(\xi)$$

이다. 따라서 $\lvert \dd{r_x}(\xi) \rvert \le \lVert \xi \rVert_g$이고, 등호는 $\xi$가 $\nu_x$의 상수배일 때에만 성립한다.

$0 < \rho < \delta$라 하고 $B_\rho = \exp_p(\{\lVert v \rVert_g < \rho\})$라 하자. 우리는 $c : [0, 1] \rightarrow M$이 $c(0) = p$이고 $c(1) \notin B_\rho$인 조각마다 smooth한 곡선이면 $\length(c) \ge \rho$임을 보인다. $B_\rho$는 열린집합이므로 $c(t) \notin B_\rho$인 가장 작은 $t$가 존재하며, 이를 $t_1$이라 하자. $\exp_p(\{\lVert v \rVert_g \le \rho\})$는 콤팩트이므로 닫혀 있고 $c([0, t_1))$을 포함한다. 따라서 $c(t_1)$도 여기에 속하고, $r(c(t_1)) = \rho$이다. $t_0$을 $c(t) = p$인 가장 큰 $t \in [0, t_1]$이라 하면

$$\rho = \int_{t_0}^{t_1} \frac{d}{\dd{t}} r(c(t)) \dd{t} \le \int_{t_0}^{t_1} \lVert \dot{c}(t) \rVert_g \dd{t} \le \length(c)\tag{$\dagger$}$$

이다.

(1) $v = 0$이면 자명하므로 $0 < \rho := \lVert v \rVert_g < \delta$라 하자. $\exp_p$가 주어진 공 위에서 단사이므로 $\exp_p(v) \notin B_\rho$이고, 위에서 보인 것에 의해 $p$에서 $\exp_p(v)$로 가는 모든 곡선의 길이는 $\rho$ 이상이다. $\gamma_v\vert_{[0, 1]}$의 길이는 [§측지선, ⁋명제 6](/ko/math/riemannian_geometry/geodesics#prop6){: data-lid="rex9e" }에 의해 $\rho$이므로 첫째 주장을 얻는다. 곡선 $c$의 길이가 $\rho$이면 식 ($\dagger$)의 부등호가 모두 등호이므로, $c$는 $[t_0, t_1]$ 밖에서 상수이고 그 안에서는 $\dot{c} = \lVert \dot{c} \rVert_g \nu_{c(t)}$이다. $c(t) = \exp_p(u(t))$로 쓰면 $\dot{u}$는 $u / \lVert u \rVert_g$의 음이 아닌 상수배이므로 $u / \lVert u \rVert_g$는 상수이다. 따라서 $u(t)$는 $0$에서 $v$까지의 선분을 단조롭게 움직인다.

(2) $\lVert v \rVert_g < \rho$이면 (1)에 의해 $d_g(p, \exp_p(v)) < \rho$이다. 거꾸로 $d_g(p, q) < \rho$이면 $d_g(p, q) < \rho' < \rho$인 $\rho'$과 길이가 $\rho'$보다 작은 $p$에서 $q$로 가는 곡선이 존재하므로, 위에서 보인 것에 의해 $q \in B_{\rho'}$이다.

마지막 주장을 보이자. $p \neq q$이면 $q \notin B_\rho$인 $\rho < \delta$가 존재하므로 $d_g(p, q) \ge \rho > 0$이다. 또 $\exp_p$가 diffeomorphism이므로 $\rho \rightarrow 0$일 때 $B_\rho$들은 $p$에서의 neighborhood basis를 이루고, (2)에 의해 이들은 $d_g$에 대한 열린 공이다.
:::

[명제 12](#prop12){: data-lid="8nqg8" }는 $p$ 근방에서의 결과이다. 전역적으로는 두 점을 잇는 최단곡선이 존재하지 않을 수 있다. 가령 $\mathbb{R}^2 \setminus \{0\}$에서 $(-1, 0)$과 $(1, 0)$ 사이의 거리는 $2$이지만 길이가 $2$인 곡선은 존재하지 않는다. 다음 정리는 완비성이 이러한 경우를 배제한다는 것을 보여준다.

::: 정리 13 (Hopf–Rinow)
Connected Riemannian manifold $(M, g)$에 대하여 다음이 모두 동치이다.

1. 어떤 점 $p \in M$에 대하여 $\exp_p$가 $T_p M$ 전체에서 정의된다.
2. $M$의 모든 측지선은 $\mathbb{R}$ 전체에서 정의된 측지선으로 연장된다. 즉 $M$은 geodesically complete이다.
3. 거리공간 $(M, d_g)$가 complete이다.
4. $d_g$에 대해 closed이고 bounded인 $M$의 subset은 모두 콤팩트이다.

또한 이 조건들이 성립하면, 임의의 두 점 $p, q \in M$에 대하여 $p$에서 $q$로 가는 길이 $d_g(p, q)$의 측지선이 존재한다.
:::

::: 증명
우선 단위속력 측지선 두 개를 이어 붙인 곡선 $c : [0, L] \rightarrow M$의 길이가 $d_g(c(0), c(L))$이면 $c$는 측지선임을 보이자. 이어 붙인 점을 $t_0 \in (0, L)$이라 하고 $w = \dot{c}(t_0^-) - \dot{c}(t_0^+)$라 하자. $w$를 $c$를 따라 parallel transport한 벡터장에 $\varphi(0) = \varphi(L) = 0$, $\varphi(t_0) = 1$인 smooth function $\varphi$를 곱한 것을 $V$라 하고, $c_s(t) = \exp_{c(t)}(sV(t))$라 하자. [명제 3](#prop3){: data-lid="cbjku" }에 의해 이는 작은 $s$에 대해 정의되고, $[0, t_0]$과 $[t_0, L]$ 위에서 각각 $(s, t)$에 매끄럽게 의존한다. $c_s$는 $c$와 끝점이 같으므로 [§측지선, ⁋명제 2](/ko/math/riemannian_geometry/geodesics#prop2){: data-lid="aziwj" }에 의해

$$2L E(c_s) \ge \length(c_s)^2 \ge \length(c)^2 = 2L E(c)$$

이고, 따라서 $E(c_s)$의 $s = 0$에서의 미분은 $0$이다. 한편 두 구간에 각각 [§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="1azej" }을 적용하면 이 미분은 $\langle V(t_0), \dot{c}(t_0^-) - \dot{c}(t_0^+)\rangle = \lVert w \rVert_g^2$이다. 따라서 $w = 0$이고, [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="l2j1k" }의 유일성에 의해 $c$는 하나의 측지선이다.

**최단 측지선의 존재.** (1)의 점 $p$와 임의의 $q \in M$에 대하여, $p$에서 $q$로 가는 길이 $\ell := d_g(p, q)$의 측지선이 존재함을 보이자. $\ell > 0$이라 가정해도 된다. 우선 다음을 보인다.

> ($\ast$) 임의의 점 $y \neq q$와 충분히 작은 $\rho > 0$에 대하여, $\lVert v \rVert_g = 1$인 $v \in T_y M$이 존재하여 $d_g(\exp_y(\rho v), q) = d_g(y, q) - \rho$이다.

$\rho$를 [명제 12](#prop12){: data-lid="40cfo" }의 $\delta$와 $d_g(y, q)$보다 작게 잡고 $S = \exp_y(\{\lVert u \rVert_g = \rho\})$라 하자. $S$는 콤팩트이고 $d_g(-, q)$는 연속이므로, $S$ 위에서 $d_g(-, q)$를 최소로 하는 점 $x = \exp_y(\rho v)$가 존재한다. $y$에서 $q$로 가는 곡선은 [명제 12](#prop12){: data-lid="4lcsm" }의 증명에서와 같이 $S$의 어떤 점 $x'$을 지나므로, 그 길이는 $d_g(y, x') + d_g(x', q) \ge \rho + d_g(x, q)$ 이상이다. 따라서 $d_g(y, q) \ge \rho + d_g(x, q)$이고, 삼각부등식에 의해 등호가 성립한다.

($\ast$)를 $y = p$에 적용하여 얻은 단위벡터를 $v$라 하고 $\gamma(t) = \exp_p(tv)$라 하자. (1)에 의해 $\gamma$는 모든 $t$에서 정의된다. 집합 $A = \{t \in [0, \ell] \mid d_g(\gamma(t), q) = \ell - t\}$는 닫혀 있고, $v$의 정의에 의해 양수인 원소를 갖는다. $A$의 최댓값 $t_0$이 $\ell$보다 작다고 가정하자. 그럼 $\gamma(t_0) \neq q$이므로 ($\ast$)에 의해, 작은 $\rho > 0$과 $\gamma(t_0)$에서 출발하는 길이 $\rho$의 측지선이 존재하여 그 끝점 $x$가 $d_g(x, q) = \ell - t_0 - \rho$를 만족한다. 이 때

$$d_g(p, x) \ge d_g(p, q) - d_g(x, q) = t_0 + \rho$$

이므로, $\gamma\vert_{[0, t_0]}$과 이 측지선을 이어 붙인 길이 $t_0 + \rho$의 곡선은 $p$에서 $x$로 가는 최단곡선이다. 위에서 보인 것에 의해 이는 하나의 측지선이고, 따라서 $\gamma\vert_{[0, t_0 + \rho]}$와 같다. 그럼 $x = \gamma(t_0 + \rho)$이고 $t_0 + \rho \in A$가 되어 $t_0$이 최댓값이라는 것에 모순이다. 따라서 $\ell \in A$, 즉 $\gamma(\ell) = q$이다.

**(1) ⟹ (4).** $K$가 closed이고 bounded이면 어떤 $R > 0$에 대하여 $K$의 모든 점은 $p$로부터의 거리가 $R$ 이하이다. 방금 보인 것에 의해 $K \subseteq \exp_p(\{\lVert v \rVert_g \le R\})$이고, 우변은 콤팩트집합의 연속함수에 의한 image이므로 콤팩트이다. $K$는 닫혀 있으므로 콤팩트이다.

**(4) ⟹ (3).** Cauchy sequence는 bounded이므로 그 closure는 콤팩트이다. 따라서 수렴하는 subsequence를 가지며, Cauchy sequence 자신도 수렴한다.

**(3) ⟹ (2).** 단위속력 측지선 $\gamma$의 최대 정의역이 $(a, b)$이고 $b < \infty$라 가정하자. $d_g(\gamma(t), \gamma(t')) \le \lvert t - t' \rvert$이므로, (3)에 의해 $t \rightarrow b$일 때 $\gamma(t)$는 어떤 점 $x \in M$으로 수렴한다. [명제 3](#prop3){: data-lid="1u9he" }에 의해 $\mathcal{E}$는 $0 \in T_x M$의 열린근방이므로, $x$의 열린근방 $W$와 $\eta > 0$이 존재하여 $y \in W$이고 $\lVert w \rVert_g \le \eta$인 모든 $w \in T_y M$이 $\mathcal{E}$에 속한다. $\gamma(t) \in W$이고 $b - t < \eta$인 $t$를 택하면 $\eta \dot{\gamma}(t) \in \mathcal{E}$이므로 [보조정리 2](#lem2){: data-lid="a6e82" }에 의해 $\gamma$는 $t + \eta > b$까지 연장되고, 이는 모순이다. $a > -\infty$인 경우는 $\gamma$를 거꾸로 매개화하면 같다. 단위속력이 아닌 측지선은 상수이거나 단위속력 측지선을 일정한 비율로 다시 매개화한 것이다.

**(2) ⟹ (1).** 정의에서 자명하다. 또 (2)가 성립하면 모든 점 $p$가 (1)을 만족하므로, 위에서 보인 최단 측지선의 존재에 의해 마지막 주장을 얻는다.
:::

특히 콤팩트이고 connected인 Riemannian manifold는 (4)를 만족하므로 geodesically complete이다. 이하에서는 [정리 13](#thm13){: data-lid="b8gpl" }의 조건들을 만족하는 connected Riemannian manifold를 단순히 complete라 부른다.

---

**참고문헌**

**[Lee]** John M. Lee, *Introduction to Riemannian Manifolds*, Graduate Texts in Mathematics, Springer, 2019.  
**[dC]** Manfredo P. do Carmo, *Riemannian Geometry*, Birkhäuser, 1992.

---
