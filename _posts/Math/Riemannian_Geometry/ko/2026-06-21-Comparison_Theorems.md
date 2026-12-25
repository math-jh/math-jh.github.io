---
title: "비교 정리"
description: "곡률과 위상을 잇는 두 비교 정리인 보네-마이어스, 카르탕-아다마르 정리를 증명한다. 단면곡률과 리치 곡률, 야코비 장, 켤레점, 지표형식을 도입한다."
excerpt: "야코비 장, 켤레점, 지표형식, 보네-마이어스 정리, 카르탕-아다마르 정리"

categories: [Math / Riemannian Geometry]
permalink: /ko/math/riemannian_geometry/comparison_theorems
sidebar: 
    nav: "riemannian_geometry-ko"

date: 2026-06-21
weight: 9

published: false
---

[§리만 곡률, ⁋정의 2](/ko/math/riemannian_geometry/curvature#def2){: data-lid="5ommd" }에서 우리는 Riemannian manifold $(M, g)$의 곡률 텐서 $R$을 정의했고, [§지수사상, ⁋정리 9](/ko/math/riemannian_geometry/exponential_map#thm9){: data-lid="atd5l" }에 이르기까지 한 점 근방의 측지선이 exponential map을 통해 tangent space 위로 linearize됨을 보았다. 곡률은 정의상 한 점에서의 무한소 자료이지만, 그것의 부호를 manifold 전체에서 통제하면 manifold의 *전역* 위상과 거리에 강한 제약이 걸린다. 이 글에서 다루는 두 정리가 그 전형이다. Ricci curvature가 양의 하한을 가지면 manifold는 콤팩트이고 fundamental group이 유한해지며 (Bonnet–Myers), sectional curvature가 어디서도 양이 아니면 단순연결 완비 manifold는 통째로 유클리드 공간과 diffeomorphic이 된다 (Cartan–Hadamard). 두 정리 모두 곡률이 측지선 다발의 퍼짐을 어떻게 지배하는지를 측정하는 도구, 즉 Jacobi field와 에너지의 제2변분에서 나온다.

## 단면곡률과 Ricci curvature

곡률 텐서 $R$은 $(1, 3)$-tensor로서 정보가 많지만, 비교 정리에서 부호를 통제하는 대상은 그로부터 얻는 두 개의 스칼라·이차형식 형태의 곡률이다. 먼저 한 평면에 대응하는 sectional curvature를 정의한다.

::: 정의 1
Riemannian manifold $(M, g)$의 점 $p$와 $T_p M$의 일차독립인 두 벡터 $u, v$에 대해, 이들이 펼치는 평면 $\Pi = \span\{u, v\}$의 *sectional curvature<sub>단면곡률</sub>*를

$$K(u, v) = \frac{\langle R(u, v) v, u\rangle}{\langle u, u\rangle \langle v, v\rangle - \langle u, v\rangle^2}$$

로 정의한다.
:::

분모는 $u, v$가 펼치는 평행사변형의 넓이의 제곱으로, $u, v$가 일차독립일 때 양수이다. [§리만 곡률, ⁋명제 5](/ko/math/riemannian_geometry/curvature#prop5){: data-lid="zkwdl" }의 대칭성을 사용하면 $K(u, v)$가 평면 $\Pi$에만 의존하고 그 안의 basis $\{u, v\}$의 선택과 무관함을 확인할 수 있으므로, $K$를 $2$-평면들의 함수 $K(\Pi)$로 보아도 된다. 특히 $u, v$가 정규직교이면 분모가 $1$이 되어 $K(u, v) = \langle R(u, v) v, u\rangle$이다. $2$차원 manifold에서는 평면이 tangent space 자신 하나뿐이므로 $K$가 점마다 하나의 수가 되며, 이것이 고전적인 Gauss curvature와 일치한다.

Ricci curvature는 sectional curvature를 한 방향에 대해 평균낸 것으로, Bonnet–Myers에서 가정으로 쓰이는 곡률이다.

::: 정의 2
Riemannian manifold $(M, g)$의 점 $p$와 단위 벡터 $v \in T_p M$에 대해, *Ricci curvature<sub>리치 곡률</sub>* $\operatorname{Ric}(v, v)$를

$$\operatorname{Ric}(v, v) = \sum_{i=1}^{n-1} \langle R(e_i, v) v, e_i\rangle$$

로 정의한다. 여기서 $(e_1, \ldots, e_{n-1}, v)$는 $T_p M$의 orthonormal basis이다.
:::

이 합은 orthonormal basis의 선택과 무관하며, $v$에 수직인 $e_i$들이 펼치는 평면들의 sectional curvature의 합 $\sum_{i=1}^{n-1} K(e_i, v)$과 같다. 일반의 벡터에 대해서는 $\operatorname{Ric}$을 쌍선형·대칭으로 확장하여 $(0, 2)$-tensor로 본다. $\operatorname{Ric}(v, v) \ge (n-1)k$라는 조건은 $v$에 수직인 $n-1$개 방향의 sectional curvature 평균이 $k$ 이상이라는 뜻으로, sectional curvature를 점별로 모두 통제하는 것보다 약한 가정이다. 이 약한 가정만으로 전역 결과를 얻는 것이 Bonnet–Myers 정리의 강점이다.

## Jacobi field

비교 정리의 핵심 장치는 한 측지선을 다른 측지선들로 흔드는 변분의 변분장이다. [§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="nuod9" }에서 곡선의 변분을 도입했는데, 변분의 각 곡선이 다시 측지선이 되도록 제한하면 변분장이 만족하는 이계 방정식을 곡률로 표현할 수 있다.

::: 정의 3
측지선 $\gamma : I \rightarrow M$을 따른 벡터장 $J$가 *Jacobi equation<sub>야코비 방정식</sub>*

$$D_t^2 J + R(J, \dot{\gamma})\dot{\gamma} = 0$$

을 모든 $t \in I$에서 만족할 때, $J$를 $\gamma$를 따른 *Jacobi field<sub>야코비 장</sub>*라 부른다. 여기서 $D_t$는 $\gamma$를 따른 covariant derivative이다.
:::

Jacobi equation은 $\gamma$를 따른 벡터장에 대한 선형 이계 상미분방정식이다. Local frame을 잡아 성분으로 풀어 쓰면 $J$의 성분에 대한 선형 이계 시스템이 되며, 그 계수는 $\gamma$를 따른 곡률 $R(\cdot, \dot{\gamma})\dot{\gamma}$로 주어진다. 다음 명제는 이 방정식이 측지선의 변분에서 자연히 등장함을 보이고, 동시에 해의 존재와 유일성을 정리한다.

::: 명제 4
측지선 $\gamma : [a, b] \rightarrow M$에 대해 다음이 성립한다.

1. 변분 $\Gamma : (-\varepsilon, \varepsilon) \times [a, b] \rightarrow M$의 각 곡선 $t \mapsto \Gamma(s, t)$가 측지선이면, 그 변분장 $J(t) = \partial_s \Gamma\vert_{s=0}(t)$는 $\gamma$를 따른 Jacobi field이다.
2. 임의의 $t_0 \in [a, b]$와 두 벡터 $u, w \in T_{\gamma(t_0)} M$에 대해, $J(t_0) = u$, $D_t J(t_0) = w$를 만족하는 Jacobi field $J$가 $[a, b]$ 위에서 유일하게 존재한다. 따라서 $\gamma$를 따른 Jacobi field들은 $2n$차원 벡터공간을 이룬다.
:::

::: 증명
(1) $\Gamma$의 각 곡선이 측지선이므로 $D_t \partial_t \Gamma = 0$이 모든 $(s, t)$에서 성립한다. 양변에 $D_s$를 적용하면 $D_s D_t \partial_t \Gamma = 0$이다. 곡률의 정의 [§리만 곡률, ⁋정의 2](/ko/math/riemannian_geometry/curvature#def2){: data-lid="yxd4j" }로부터 [§리만 곡률, §§Path-dependence와의 관계](/ko/math/riemannian_geometry/curvature#path-dependence와의-관계){: data-lid="tfc7s" }에서 얻은, $\Gamma$ 위의 임의의 벡터장 $X$에 대한 교환관계

$$D_s D_t X - D_t D_s X = R(\partial_s \Gamma, \partial_t \Gamma) X$$

를 $X = \partial_t \Gamma$에 쓰면

$$D_s D_t \partial_t \Gamma = D_t D_s \partial_t \Gamma + R(\partial_s \Gamma, \partial_t \Gamma) \partial_t \Gamma$$

이다. 좌변이 $0$이고, [§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="ewq4p" }의 증명에서 쓴 대칭 보조정리 $D_s \partial_t \Gamma = D_t \partial_s \Gamma$에 의해 $D_s \partial_t \Gamma = D_t \partial_s \Gamma$이므로

$$0 = D_t D_t \partial_s \Gamma + R(\partial_s \Gamma, \partial_t \Gamma) \partial_t \Gamma$$

가 된다. $s = 0$에서 평가하면 $\partial_s \Gamma\vert_{s=0} = J$, $\partial_t \Gamma\vert_{s=0} = \dot{\gamma}$이므로

$$D_t^2 J + R(J, \dot{\gamma})\dot{\gamma} = 0$$

을 얻어 $J$는 Jacobi field이다.

(2) $\gamma$를 따라 parallel orthonormal frame $(E_1, \ldots, E_n)$을 잡고 $J = \sum_i J^i E_i$로 쓰면, $E_i$들이 평행이므로 $D_t^2 J = \sum_i \ddot{J}^i E_i$이고, $R(J, \dot{\gamma})\dot{\gamma} = \sum_{i, j} J^j \langle R(E_j, \dot{\gamma})\dot{\gamma}, E_i\rangle E_i$이다. 따라서 Jacobi equation은

$$\ddot{J}^i(t) + \sum_{j} a^i_j(t) J^j(t) = 0, \qquad a^i_j(t) = \langle R(E_j, \dot{\gamma})\dot{\gamma}, E_i\rangle$$

라는 선형 이계 상미분방정식 시스템이 되며, 그 계수 $a^i_j$는 $t$에 대해 매끄럽다. 선형 상미분방정식의 표준 이론에 의해 초기조건 $J^i(t_0)$, $\dot{J}^i(t_0)$를 주면 해가 $[a, b]$ 전체에서 유일하게 존재하며, 초기자료 $(J(t_0), D_t J(t_0)) \in T_{\gamma(t_0)} M \times T_{\gamma(t_0)} M$이 $2n$차원을 이루므로 Jacobi field들의 공간도 $2n$차원이다.
:::

[명제 4](#prop4){: data-lid="lx82e" }는 Jacobi field를 <em-ko>이웃한 측지선들이 $\gamma$로부터 무한소로 벌어지는 속도</em-ko>로 해석하게 한다. 곡률이 이 벌어짐을 통제하는 방식이 Jacobi equation에 직접 나타난다. 가령 sectional curvature가 상수 $K$이면 $\dot{\gamma}$에 수직인 $J$에 대하여 $R(J, \dot{\gamma})\dot{\gamma} = K\lVert\dot{\gamma}\rVert^2 J$이다. 실제로 [§리만 곡률, ⁋명제 5](/ko/math/riemannian_geometry/curvature#prop5){: data-lid="1350s" }에 의해 $J \mapsto R(J, \dot{\gamma})\dot{\gamma}$는 self-adjoint이고 그 값은 $\dot{\gamma}$에 수직이므로, $\dot{\gamma}$의 orthogonal complement 위에서 이차형식 $\langle R(J, \dot{\gamma})\dot{\gamma}, J\rangle = K\lVert\dot{\gamma}\rVert^2 \lVert J\rVert^2$으로부터 결정된다. $K < 0$이면 방정식은 $D_t^2 J = (\text{양의 상수}) J$ 꼴이 되어 한 점에서 나온 측지선들이 지수적으로 벌어지고, $K > 0$이면 $D_t^2 J = -(\text{양의 상수}) J$ 꼴의 진동 방정식이 되어 벌어졌던 측지선들이 다시 모인다. 이 두 양상이 각각 Cartan–Hadamard와 Bonnet–Myers의 기하학적 뿌리이다.

측지선을 따라 두 점에서 변분장이 동시에 소멸하는 비자명한 Jacobi field가 있으면, 그 두 점은 측지선을 따라 이웃 측지선들이 다시 한 점으로 모이는 위치이다. 이를 다음과 같이 부른다.

::: 정의 5
측지선 $\gamma : [a, b] \rightarrow M$ 위의 두 점 $\gamma(t_0)$, $\gamma(t_1)$ ($t_0 < t_1$)에 대해, $J(t_0) = 0$이고 $J(t_1) = 0$이면서 $J \not\equiv 0$인 Jacobi field $J$가 존재하면, $\gamma(t_1)$을 $\gamma$를 따른 $\gamma(t_0)$의 *conjugate point<sub>켤레점</sub>*라 부른다.
:::

$J(t_0) = 0$인 Jacobi field는 정확히 $\gamma(t_0)$에서 출발하는 측지선들의 변분의 변분장이다. 이를 보이기 위해 매개변수를 옮겨 $t_0 = 0$이라 하고 $p = \gamma(0)$, $v = \dot{\gamma}(0)$이라 하자. 그럼 $\gamma(t) = \exp_p(tv)$이다. 임의의 $w \in T_p M$에 대하여, [§지수사상, ⁋명제 3](/ko/math/riemannian_geometry/exponential_map#prop3){: data-lid="xspvb" }에 의해 작은 $s$에 대해 정의되는 변분 $\Gamma(s, t) = \exp_p(t(v + sw))$를 생각하면 각 곡선 $t \mapsto \Gamma(s, t)$는 $p$에서 출발하는 측지선이므로, 그 변분장

$$J(t) = (d\exp_p)_{tv}(tw)$$

는 [명제 4](#prop4){: data-lid="tby51" }에 의해 Jacobi field이다. 또 $J(0) = 0$이고, $\partial_t \Gamma(s, 0) = v + sw$이므로 $D_t J(0) = D_s \partial_t \Gamma(0, 0) = w$이다. 거꾸로 $J(0) = 0$인 임의의 Jacobi field는 $w = D_t J(0)$에 대한 위의 Jacobi field와 초기조건이 같으므로, [명제 4](#prop4){: data-lid="ci9cm" }의 유일성에 의해 그와 일치한다. 이런 $J$가 $t_1$에서 다시 소멸한다는 것은 $\gamma(t_0)$에서 나온 측지선 다발이 무한소적으로 $\gamma(t_1)$에서 다시 모임을 뜻한다.

{% interactive Math/Riemannian_Geometry/Comparison_Theorems-1 width="22em" alt="sectional curvature가 상수 K인 경우 J(0)=0, 길이 1의 J'(0)을 갖는 수직 Jacobi field의 크기: K>0이면 sin꼴로 진동해 t=π/√K에서 다시 0이 되어 conjugate point가 생기고, K=0이면 t, K<0이면 sinh꼴로 지수적으로 벌어진다" %}

Conjugate point는 또한 exponential map의 critical point와 정확히 대응한다. $\gamma(t) = \exp_p(t v)$ ($p = \gamma(0)$, $v = \dot{\gamma}(0)$) 꼴로 쓰면, 방금 본 것과 같이 $J(0) = 0$인 Jacobi field는 $J(t) = (d\exp_p)_{tv}(t w)$ 꼴이고 ([§지수사상, ⁋보조정리 8](/ko/math/riemannian_geometry/exponential_map#lem8){: data-lid="2jsmd" }의 증명에서 본 변분장도 이러한 꼴이다), $J \not\equiv 0$인 것은 $w \neq 0$인 것과 동치이다. 따라서 $t_1 > 0$에 대하여 $\gamma(t_1)$이 $p$의 conjugate point인 것은 $(d\exp_p)_{t_1 v}$가 비가역, 즉 $t_1 v$가 $\exp_p$의 critical point인 것과 동치이다. 이 동치성이 Cartan–Hadamard 증명에서 결정적으로 쓰인다.

## Index form과 에너지의 제2변분

측지선이 길이 또는 에너지를 *최소화*하는지를 판정하려면 [§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="z0f8r" }의 제1변분만으로는 부족하고, critical point에서의 이차 변화, 즉 제2변분을 보아야 한다. 그 이차형식이 index form이다. 먼저 그것을 정의한다.

측지선 $\gamma : [a, b] \rightarrow M$에 대해, $\gamma$를 따른 벡터장 중 양 끝에서 소멸하고 ($V(a) = V(b) = 0$) 조각마다 smooth한 것들의 공간을 생각하자. 그 위에서 다음 대칭 bilinear form을 정의한다.

::: 정의 6
측지선 $\gamma : [a, b] \rightarrow M$과 양 끝에서 소멸하는 $\gamma$를 따른 벡터장 $V, W$에 대해, *index form<sub>지표형식</sub>* $I(V, W)$를

$$I(V, W) = \int_a^b \Bigl( \langle D_t V, D_t W\rangle - \langle R(V, \dot{\gamma})\dot{\gamma}, W\rangle \Bigr) \dd{t}$$

로 정의한다.
:::

Index form이 측지선의 최소화 성질을 판정하는 도구임은 다음 제2변분 공식에서 드러난다. $\gamma$의 고정변분 $\Gamma$의 변분장이 $V$일 때, 에너지 $E(s) = E(\gamma_s)$의 $s = 0$에서의 이차도함수가 정확히 $I(V, V)$로 주어진다.

::: 명제 7 (에너지의 제2변분)
측지선 $\gamma : [a, b] \rightarrow M$의 고정변분 $\Gamma$의 변분장을 $V$라 하자. 그럼

$$\left.\frac{d^2}{\dd{s}^2}\right\vert_{s=0} E(\gamma_s) = I(V, V) = \int_a^b \Bigl( \lVert D_t V\rVert^2 - \langle R(V, \dot{\gamma})\dot{\gamma}, V\rangle \Bigr) \dd{t}$$

이 성립한다.
:::

::: 증명
[§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="225hl" }의 증명에서 $\frac{d}{\dd{s}} E(\gamma_s) = \int_a^b \langle D_s \partial_t \Gamma, \partial_t \Gamma\rangle \dd{t}$임을 보였다. 다시 $s$에 대해 미분하면 metric-compatibility에 의해

$$\frac{d^2}{\dd{s}^2} E(\gamma_s) = \int_a^b \Bigl( \langle D_s D_s \partial_t \Gamma, \partial_t \Gamma\rangle + \langle D_s \partial_t \Gamma, D_s \partial_t \Gamma\rangle \Bigr) \dd{t}$$

이다. 둘째 피적분항에 대칭 보조정리 $D_s \partial_t \Gamma = D_t \partial_s \Gamma$를 쓰면 $\langle D_t \partial_s \Gamma, D_t \partial_s \Gamma\rangle$이다. 첫째 항은 곡률 교환관계 $D_s D_t \partial_s \Gamma = D_t D_s \partial_s \Gamma + R(\partial_s \Gamma, \partial_t \Gamma)\partial_s \Gamma$를 사용하여

$$D_s D_s \partial_t \Gamma = D_s D_t \partial_s \Gamma = D_t D_s \partial_s \Gamma + R(\partial_s \Gamma, \partial_t \Gamma) \partial_s \Gamma$$

로 바꾼다. 이제 $s = 0$에서 평가하자. 변분이 고정변분이고 $\gamma$가 측지선이므로 $\partial_t \Gamma\vert_{s=0} = \dot{\gamma}$, $\partial_s \Gamma\vert_{s=0} = V$이다. 첫째 항의 $D_t D_s \partial_s \Gamma$ 부분은 metric-compatibility에 의해

$$\int_a^b \langle D_t D_s \partial_s \Gamma, \dot{\gamma}\rangle \dd{t} = \Bigl[\langle D_s \partial_s \Gamma, \dot{\gamma}\rangle\Bigr]_a^b - \int_a^b \langle D_s \partial_s \Gamma, D_t \dot{\gamma}\rangle \dd{t}$$

인데, $\gamma$가 측지선이라 $D_t \dot{\gamma} = 0$이고, 경계항은 $\Gamma$가 고정변분이라 각 $s$에서 $\Gamma(s, a), \Gamma(s, b)$가 상수이므로 $\partial_s \Gamma(s, a) = \partial_s \Gamma(s, b) = 0$이 되어 모두 소멸한다. 따라서 그 부분은 $0$이다. 남은 항을 모으면

$$\left.\frac{d^2}{\dd{s}^2}\right\vert_{s=0} E(\gamma_s) = \int_a^b \Bigl( \langle R(V, \dot{\gamma})V, \dot{\gamma}\rangle + \lVert D_t V\rVert^2 \Bigr) \dd{t}$$

이 되는데, $\langle R(V, \dot{\gamma})V \cdots\rangle$ 항의 부호를 [§리만 곡률, ⁋명제 5](/ko/math/riemannian_geometry/curvature#prop5){: data-lid="jmhvk" }의 대칭성으로 정리하면 $\langle R(V, \dot{\gamma})\dot{\gamma}, V\rangle$의 부호는 음이 되어

$$\left.\frac{d^2}{\dd{s}^2}\right\vert_{s=0} E(\gamma_s) = \int_a^b \Bigl( \lVert D_t V\rVert^2 - \langle R(V, \dot{\gamma})\dot{\gamma}, V\rangle \Bigr) \dd{t} = I(V, V)$$

를 얻는다.
:::

[명제 7](#prop7){: data-lid="pcrzn" }에 따라, 측지선 $\gamma$가 에너지를 (따라서 충분히 가까운 곡선들 사이에서 길이를) 국소적으로 최소화하려면 모든 고정변분장 $V$에 대해 $I(V, V) \ge 0$이어야 한다. 거꾸로 어떤 $V$에서 $I(V, V) < 0$이면 그 방향으로 흔들어 더 짧은 곡선을 얻을 수 있으므로 $\gamma$는 최소화 곡선이 아니다. Index form의 부호를 곡률의 부호로 통제하는 것이 두 비교 정리의 공통 전략이다.

Index form의 부분적분 형태도 자주 쓰인다. 양 끝에서 소멸하는 smooth $V, W$에 대해 $\langle D_t V, D_t W\rangle$를 부분적분하면

$$I(V, W) = -\int_a^b \langle D_t^2 V + R(V, \dot{\gamma})\dot{\gamma}, W\rangle \dd{t}$$

이고, 따라서 $I(V, W) = 0$이 모든 $W$에 대해 성립하는 것은 $V$가 양 끝에서 소멸하는 Jacobi field인 것과 동치이다. 이는 index form의 퇴화 방향이 정확히 양 끝에서 소멸하는 Jacobi field임을 말한다.

이로부터 측지선이 conjugate point를 지나면 더 이상 최소화 곡선이 아니라는 것을 얻는다. $\gamma(t_1)$이 $\gamma(a)$의 conjugate point이고 $a < t_1 < b$라 하자. $J(a) = J(t_1) = 0$이고 $J \not\equiv 0$인 Jacobi field $J$를 택하고, $V$를 $[a, t_1]$에서 $J$, $[t_1, b]$에서 $0$이라 하자. 양 끝에서 소멸하는 smooth 벡터장 $W$에 대해 $[a, t_1]$에서 부분적분하면

$$I(V, V) = 0, \qquad I(V, W) = \langle D_t J(t_1), W(t_1)\rangle$$

이다. $J \not\equiv 0$이므로 [명제 4](#prop4){: data-lid="tx5ux" }의 유일성에 의해 $D_t J(t_1) \neq 0$이다. $W(t_1) = -D_t J(t_1)$인 $W$를 택하면

$$I(V + \epsilon W, V + \epsilon W) = -2\epsilon \lVert D_t J(t_1)\rVert^2 + \epsilon^2 I(W, W)$$

이므로, 충분히 작은 $\epsilon > 0$에 대해 이 값은 음수이다. $U = V + \epsilon W$는 $t_1$을 제외하면 smooth이고, 변분 $\Gamma(s, t) = \exp_{\gamma(t)}(sU(t))$에 대해서도 [§측지선, ⁋정리 3](/ko/math/riemannian_geometry/geodesics#thm3){: data-lid="azacr" }과 [명제 7](#prop7){: data-lid="kuhf4" }의 계산을 $[a, t_1]$과 $[t_1, b]$에서 각각 하여 더하면 $t_1$에서의 경계항이 상쇄되어 같은 식을 얻는다. 따라서 $E(\gamma_s)$의 $s = 0$에서의 미분은 $0$이고 이차도함수는 음수이므로, 작은 $s \neq 0$에 대해 $E(\gamma_s) < E(\gamma)$이다. 그럼 [§측지선, ⁋명제 2](/ko/math/riemannian_geometry/geodesics#prop2){: data-lid="w71r1" }에 의해 $\length(\gamma_s) < \length(\gamma)$이다.

## Bonnet–Myers 정리

이제 첫 비교 정리를 증명한다. Ricci curvature가 양의 하한을 가지면 측지선을 일정 길이 이상 늘릴 수 없다는 것이 핵심이다. 길이가 그 한계를 넘으면 index form이 음의 값을 가져 측지선이 최소화 곡선이기를 멈추기 때문이다.

::: 정리 8 (Bonnet–Myers)
$(M, g)$가 $n \ge 2$차원 connected complete Riemannian manifold이고, 어떤 상수 $k > 0$에 대해 모든 단위 벡터 $v$에서

$$\operatorname{Ric}(v, v) \ge (n-1)k$$

가 성립한다고 하자. 그럼 $M$의 임의의 두 점 사이의 거리는 $\pi/\sqrt{k}$ 이하이다. 즉 $\operatorname{diam}(M) \le \pi/\sqrt{k}$이며, 따라서 $M$은 콤팩트하다.
:::

::: 증명
두 점 $p, q \in M$를 잡고 $L := d(p, q)$라 하자. $M$이 complete이므로 [§지수사상, ⁋정리 13](/ko/math/riemannian_geometry/exponential_map#thm13){: data-lid="idbwm" }에 의해 $p$에서 $q$로 가는, arc length로 매개화된 최소화 측지선 $\gamma : [0, L] \rightarrow M$이 존재한다 ($\lVert \dot{\gamma}\rVert \equiv 1$). $L > \pi/\sqrt{k}$라 가정하고 모순을 이끈다.

$\gamma$를 따라 $\dot{\gamma}$에 수직인 parallel orthonormal frame $(E_1, \ldots, E_{n-1}, E_n = \dot{\gamma})$을 잡는다 ([§레비-치비타 접속, ⁋정의 8](/ko/math/riemannian_geometry/Levi-Civita_connection#def8){: data-lid="chu1h" }의 parallel transport로 $T_p M$의 orthonormal basis를 운반한 것이며, 측지선의 속도가 평행이라 $E_n = \dot{\gamma}$이고 [§레비-치비타 접속, ⁋명제 10](/ko/math/riemannian_geometry/Levi-Civita_connection#prop10){: data-lid="r6yed" }에 의해 직교성과 정규성이 보존된다). 각 $i = 1, \ldots, n-1$에 대해 양 끝에서 소멸하는 벡터장

$$V_i(t) := \sin\Bigl(\frac{\pi t}{L}\Bigr) E_i(t)$$

를 놓자. $E_i$가 평행이므로 $D_t V_i = \frac{\pi}{L}\cos(\frac{\pi t}{L}) E_i$이고, [명제 7](#prop7){: data-lid="bkbb9" }의 index form은

$$I(V_i, V_i) = \int_0^L \Bigl( \frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} - \sin^2\frac{\pi t}{L}\langle R(E_i, \dot{\gamma})\dot{\gamma}, E_i\rangle \Bigr) \dd{t}$$

이다. 이제 $i$에 대해 합하면, $\sum_{i=1}^{n-1}\langle R(E_i, \dot{\gamma})\dot{\gamma}, E_i\rangle = \operatorname{Ric}(\dot{\gamma}, \dot{\gamma}) \ge (n-1)k$이므로

$$\sum_{i=1}^{n-1} I(V_i, V_i) \le \int_0^L \Bigl( (n-1)\frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} - (n-1)k\sin^2\frac{\pi t}{L} \Bigr) \dd{t} = (n-1)\int_0^L \Bigl( \frac{\pi^2}{L^2}\cos^2\frac{\pi t}{L} - k\sin^2\frac{\pi t}{L} \Bigr) \dd{t}$$

이다. $\int_0^L \cos^2(\pi t/L)\dd{t} = \int_0^L \sin^2(\pi t/L)\dd{t} = L/2$이므로 우변은

$$(n-1)\frac{L}{2}\Bigl( \frac{\pi^2}{L^2} - k \Bigr)$$

이다. 가정 $L > \pi/\sqrt{k}$는 $\pi^2/L^2 < k$를 뜻하므로 이 값은 음수이고, 따라서 적어도 하나의 $i$에서 $I(V_i, V_i) < 0$이다. 그 $V_i$를 변분장으로 갖는 고정변분 $\Gamma(s, t) = \exp_{\gamma(t)}(sV_i(t))$를 ([§지수사상, ⁋명제 3](/ko/math/riemannian_geometry/exponential_map#prop3){: data-lid="4u8a7" }) 잡으면 [명제 7](#prop7){: data-lid="3th2m" }에 의해 $E(\gamma_s)$의 $s = 0$에서의 이차도함수가 음이고, [§측지선, ⁋따름정리 5](/ko/math/riemannian_geometry/geodesics#cor5){: data-lid="argjb" }에 의해 일차도함수는 $0$이므로, 충분히 작은 $s \ne 0$에 대해 $E(\gamma_s) < E(\gamma)$이다. 한편 $\gamma$는 일정한 속력을 가져 [§측지선, ⁋명제 2](/ko/math/riemannian_geometry/geodesics#prop2){: data-lid="l75o2" }의 부등식에서 등호를 만족하므로

$$\length(\gamma_s)^2 \le 2L E(\gamma_s) < 2L E(\gamma) = \length(\gamma)^2$$

이 되어 $\gamma_s$가 $\gamma$보다 짧다. 즉 $\gamma$는 $p$와 $q$ 사이의 최소화 곡선이 아니며, 이는 $\gamma$가 최소화 측지선이라는 데 모순이다. 따라서 $L \le \pi/\sqrt{k}$이다.

$p, q$가 임의였으므로 $\operatorname{diam}(M) \le \pi/\sqrt{k} < \infty$이다. [§지수사상, ⁋정리 13](/ko/math/riemannian_geometry/exponential_map#thm13){: data-lid="uv922" }에 의해 $M$의 closed bounded subset은 콤팩트이므로, $M$ 자신이 콤팩트하다.
:::

Bonnet–Myers 정리에서 직경의 상한 $\pi/\sqrt{k}$는 sharp이다. 반지름 $1/\sqrt{k}$의 둥근 구면 $S^n$은 모든 sectional curvature가 $k$이므로 $\operatorname{Ric} = (n-1)k$를 등호로 만족하고, 그 직경이 정확히 $\pi/\sqrt{k}$이다. 콤팩트성으로부터 fundamental group에 대한 다음 결과가 곧바로 따라온다.

::: 따름정리 9
[정리 8](#thm8){: data-lid="jolk8" }의 가정 아래에서 $M$의 fundamental group $\pi_1(M)$은 finite group이다.
:::

::: 증명
$M$의 universal cover $\pi : \tilde{M} \rightarrow M$를 생각하자. $\tilde{M}$에 $g$를 끌어올린 metric $\tilde{g} = \pi^\ast g$를 주면 $\pi$는 국소등거리사상이고, 따라서 $(\tilde{M}, \tilde{g})$의 곡률은 $(M, g)$의 곡률을 국소적으로 그대로 가지므로 $\tilde{M}$도 같은 Ricci 하한 $\operatorname{Ric} \ge (n-1)k$를 만족한다. 또한 $M$은 complete이고, 그 universal cover $\tilde{M}$ 역시 끌어올린 metric에 대해 complete이다. 실제로 $\tilde{M}$의 측지선의 $\pi$에 의한 image는 $M$의 측지선이므로 $\mathbb{R}$ 전체로 연장되고, 그 lifting은 ([\[대수적 위상수학\] §피복공간, ⁋보조정리 6](/ko/math/algebraic_topology/covering_spaces#lem6){: data-lid="m7onm" }) $\pi$가 국소등거리사상이므로 다시 측지선이며 처음의 측지선을 연장한다. 그럼 [정리 8](#thm8){: data-lid="4bfgd" }을 $(\tilde{M}, \tilde{g})$에 적용하여 $\tilde{M}$도 콤팩트하다.

한편 $\pi : \tilde{M} \rightarrow M$의 각 fiber $\pi^{-1}(p)$는 deck transformation group과 전단사이고, universal cover의 경우 이 group이 $\pi_1(M)$과 isomorphic이다. $\tilde{M}$이 콤팩트하고 $\pi$가 covering map이므로 fiber $\pi^{-1}(p)$는 이산이며 콤팩트집합 $\tilde{M}$ 안에서 closed discrete set, 즉 유한집합이다. 따라서 $\pi_1(M) \cong \pi^{-1}(p)$는 finite group이다.
:::

[따름정리 9](#cor9){: data-lid="v7t7b" }는 양의 Ricci curvature가 위상에 거는 제약을 잘 보여준다. $n \ge 2$차원에서, $\mathbb{R}^n$은 콤팩트가 아니므로 [정리 8](#thm8){: data-lid="isz9v" }에 의해, 토러스 $T^n$처럼 fundamental group이 무한인 manifold는 [따름정리 9](#cor9){: data-lid="98keh" }에 의해 Ricci curvature가 양의 하한을 갖는 complete metric을 허용할 수 없다. 특히 $\pi_1$이 무한인 콤팩트 manifold는 양의 Ricci metric을 가질 수 없다.

## Cartan–Hadamard 정리

반대쪽 부호, 즉 sectional curvature가 어디서도 양이 아닌 경우를 다룬다. 이때는 Jacobi field가 발산만 할 뿐 다시 소멸하지 못하므로 conjugate point가 없고, 그 결과 exponential map이 어디서도 critical point를 갖지 않아 전역 diffeomorphism이 된다. 먼저 conjugate point의 부재를 보인다.

::: 보조정리 10
$(M, g)$의 모든 sectional curvature가 $K \le 0$이라 하자. 그럼 임의의 측지선 $\gamma$ 위에는 conjugate point가 없다. 동치로, 임의의 점 $p \in M$에 대해 $\exp_p$는 정의역의 모든 점에서 nonsingular (미분이 가역) 이다.
:::

::: 증명
측지선 $\gamma$를 따른 Jacobi field $J$로 $J(t_0) = 0$이고 $J \not\equiv 0$인 것을 잡고, $f(t) := \langle J(t), J(t)\rangle$을 보자. Metric-compatibility로

$$f'(t) = 2\langle D_t J, J\rangle, \qquad f''(t) = 2\langle D_t^2 J, J\rangle + 2\langle D_t J, D_t J\rangle$$

이고, Jacobi equation $D_t^2 J = -R(J, \dot{\gamma})\dot{\gamma}$를 대입하면

$$f''(t) = 2\lVert D_t J\rVert^2 - 2\langle R(J, \dot{\gamma})\dot{\gamma}, J\rangle$$

이다. $J(t)$와 $\dot{\gamma}(t)$가 일차독립이면 [정의 1](#def1){: data-lid="kco5t" }에 의해

$$\langle R(J, \dot{\gamma})\dot{\gamma}, J\rangle = K(J, \dot{\gamma})\bigl(\lVert J\rVert^2 \lVert\dot{\gamma}\rVert^2 - \langle J, \dot{\gamma}\rangle^2\bigr) \le 0$$

이고, 일차종속이면 $R$의 antisymmetry에 의해 이 값은 $0$이다. 따라서

$$f''(t) = 2\lVert D_t J\rVert^2 - 2\langle R(J, \dot{\gamma})\dot{\gamma}, J\rangle \ge 0$$

이 되어 $f$는 convex function이다. $J \not\equiv 0$이고 $J(t_0) = 0$이므로 $D_t J(t_0) \ne 0$이고 (그렇지 않으면 [명제 4](#prop4){: data-lid="qb0me" }의 유일성에 의해 $J \equiv 0$), 따라서 $f(t_0) = 0$, $f'(t_0) = 0$, 그리고 $f''(t_0) = 2\lVert D_t J(t_0)\rVert^2 > 0$이다. Convex이고 $t_0$에서 최솟값 $0$을 갖는 $f$는 $t > t_0$에서 $f(t) > 0$, 즉 $J(t) \ne 0$이다. 그러므로 $J$는 $t_0$ 이후 다시 소멸하지 않으며 conjugate point가 없다.

Conjugate point가 없다는 것은 [정의 5](#def5){: data-lid="hghvw" } 뒤에서 본 동치성에 의해 $(d\exp_p)_{tv}$가 모든 $tv \in \mathcal{E}_p \setminus \{0\}$에서 가역인 것과 동치이고, $0$에서는 [§지수사상, ⁋명제 4](/ko/math/riemannian_geometry/exponential_map#prop4){: data-lid="oa3ki" }에 의해 항상 가역이다. 따라서 이는 $\exp_p$가 정의역 전체에서 nonsingular인 것과 같다.
:::

이제 sectional curvature가 비양인 완비 단순연결 manifold의 전역 구조를 결정한다. $\exp_p$가 nonsingular일 뿐 아니라 전역 diffeomorphism임을 보이는 것이 관건이며, 단순연결성이 그 도약을 가능하게 한다.

::: 정리 11 (Cartan–Hadamard)
$(M, g)$가 $n$차원 complete, 단순연결 Riemannian manifold이고 모든 sectional curvature가 $K \le 0$이라 하자. 그럼 임의의 점 $p \in M$에서 exponential map

$$\exp_p : T_p M \rightarrow M$$

은 diffeomorphism이다. 특히 $M$은 $\mathbb{R}^n$과 diffeomorphic이고, $M$의 임의의 두 점은 유일한 측지선으로 이어지며 그 측지선이 최단 곡선이다.
:::

::: 증명
$M$이 complete이므로 모든 측지선이 $\mathbb{R}$ 전체로 연장되고, 따라서 $\exp_p$는 $T_p M$ 전체에서 정의되고 매끄럽다. ([§지수사상, ⁋명제 3](/ko/math/riemannian_geometry/exponential_map#prop3){: data-lid="3weyo" }) [보조정리 10](#lem10){: data-lid="9ioou" }에 의해 $\exp_p$는 모든 점에서 nonsingular이므로 국소 diffeomorphism이다.

핵심은 $\exp_p$를 통해 $T_p M$ 위로 끌어올린 metric $\tilde{g} := \exp_p^\ast g$가 complete임을 보이는 것이다. $\exp_p$가 국소 diffeomorphism이므로 $\tilde{g}$는 $T_p M$ 위의 smooth Riemannian metric이고, $\exp_p : (T_p M, \tilde{g}) \rightarrow (M, g)$는 국소등거리사상이다. $(T_p M, \tilde{g})$에서 원점을 지나는 직선 $t \mapsto tv$는 $\exp_p$ 아래에서 측지선 $\gamma_v(t) = \exp_p(tv)$로 보내지므로 ([§지수사상, ⁋보조정리 2](/ko/math/riemannian_geometry/exponential_map#lem2){: data-lid="y71ut" }) 이 직선들은 $\tilde{g}$의 측지선이며, 이들이 원점에서 모든 방향으로 모든 시간에 정의되므로 $(T_p M, \tilde{g})$는 원점에서 geodesically complete이다. [§지수사상, ⁋정리 13](/ko/math/riemannian_geometry/exponential_map#thm13){: data-lid="vx6az" }은 한 점에서의 geodesic completeness로부터 전체의 completeness를 주므로 $(T_p M, \tilde{g})$는 complete이다.

이제 $\exp_p$가 covering map임을 보이자. 편의상 $N = (T_p M, \tilde{g})$라 하고 $F = \exp_p : N \rightarrow M$이라 하자. $M$은 complete이므로 [§지수사상, ⁋정리 13](/ko/math/riemannian_geometry/exponential_map#thm13){: data-lid="bp2f5" }에 의해 $M$의 임의의 점은 $p$에서 출발하는 측지선 위에 있고, 따라서 $F$는 surjective이다. $q \in M$을 고정하고, $\delta > 0$을 $\exp_q$가 $\{u \in T_q M : \lVert u\rVert < \delta\}$에서 그 image $U$로의 diffeomorphism이 되도록 택하자. 각각의 $x \in F^{-1}(q)$에 대하여 $N$의 exponential map을 $\exp_x : T_x N \rightarrow N$이라 하고

$$U_x = \exp_x\bigl(\{w \in T_x N : \lVert w\rVert < \delta\}\bigr)$$

라 하자. $N$이 complete이므로 $\exp_x$는 $T_x N$ 전체에서 정의된다. 우리는 $F^{-1}(U)$가 서로소인 열린집합 $U_x$들의 합집합이고, 각각의 $F\vert_{U_x} : U_x \rightarrow U$가 diffeomorphism임을 보인다.

$F$는 국소등거리사상이므로 측지선을 측지선으로 옮기고, 따라서 $F \circ \exp_x = \exp_q \circ \dd{F_x}$이다. $\dd{F_x}$는 내적을 보존하는 isomorphism이므로, 우변은 $T_x N$의 반지름 $\delta$인 열린 공에서 $U$로의 diffeomorphism이다. 따라서 이 공 위에서 $\exp_x$는 단사이고 그 미분은 모든 점에서 가역이므로, $\exp_x$는 이 공에서 열린집합 $U_x$로의 diffeomorphism이다. 그럼 $F\vert_{U_x}$도 $U_x$에서 $U$로의 diffeomorphism이다.

$F(y) \in U$인 $y \in N$을 생각하자. $F(y) = \exp_q(u)$, $\lVert u\rVert < \delta$라 하면 $c(t) = \exp_q((1 - t)u)$는 $F(y)$에서 $q$로 가는 측지선이다. $\dd{F_y}(w') = \dot{c}(0)$인 $w' \in T_y N$을 초기속도로 갖는 $N$의 측지선 $\tilde{c}$는 $[0, 1]$에서 정의되고 $F \circ \tilde{c} = c$를 만족한다. 따라서 $x = \tilde{c}(1)$은 $F^{-1}(q)$의 원소이고, $\tilde{c}$를 거꾸로 따라가면 $x$에서 $y$로 가는 길이 $\lVert u\rVert < \delta$의 측지선을 얻으므로 $y \in U_x$이다.

마지막으로 $y \in U_x \cap U_{x'}$이라 하고 $y = \exp_x(w) = \exp_{x'}(w')$이라 하자. 여기에서 $w, w'$의 길이는 $\delta$보다 작다. $\exp_q(\dd{F_x}(w)) = F(y) = \exp_q(\dd{F_{x'}}(w'))$이므로 $\dd{F_x}(w) = \dd{F_{x'}}(w')$이다. 따라서 두 측지선 $t \mapsto \exp_x(tw)$와 $t \mapsto \exp_{x'}(tw')$은 $F$에 의해 같은 측지선으로 옮겨지고, $t = 1$에서 같은 점 $y$를 지난다. $\dd{F_y}$가 단사이므로 이들의 $t = 1$에서의 속도도 같고, [§측지선, ⁋정리 7](/ko/math/riemannian_geometry/geodesics#thm7){: data-lid="zhvss" }의 유일성에 의해 두 측지선은 일치한다. $t = 0$을 대입하면 $x = x'$이다.

이상에서 $\exp_p : T_p M \rightarrow M$은 covering map이다. ([\[대수적 위상수학\] §피복공간, ⁋정의 3](/ko/math/algebraic_topology/covering_spaces#def3){: data-lid="j80l1" }) $\exp_p(v_0) = \exp_p(v_1)$이라 하고 $v_0$에서 $v_1$로 가는 path를 $\alpha$라 하자. $M$이 단순연결이므로 loop $\exp_p \circ \alpha$는 constant path와 path homotopic하고, 이 homotopy의 $v_0$에서 시작하는 lifting도 path homotopy이므로 ([\[대수적 위상수학\] §피복공간, ⁋보조정리 7](/ko/math/algebraic_topology/covering_spaces#lem7){: data-lid="3cd0y" }) $\alpha$의 끝점 $v_1$은 constant path의 lifting의 끝점 $v_0$과 같다. 따라서 $\exp_p$는 단사이고, 전단사인 국소 diffeomorphism이므로 diffeomorphism이다.

$\exp_p$가 전단사이므로 임의의 $q \in M$에 대해 $q = \exp_p(v)$인 $v$가 유일하게 존재하고, 그 측지선 $\gamma_v$가 $p$와 $q$를 잇는 유일한 측지선이다. $M$이 complete이므로 [§지수사상, ⁋정리 13](/ko/math/riemannian_geometry/exponential_map#thm13){: data-lid="p6do8" }에 의해 $p$와 $q$를 잇는 최단 측지선이 존재하고, 이는 $\gamma_v$일 수밖에 없다. 따라서 $\gamma_v$가 $p$와 $q$ 사이의 최단 곡선이다.
:::

[정리 11](#thm11){: data-lid="u2t5d" }은 sectional curvature가 비양인 단순연결 완비 manifold가 위상적으로 가장 단순한 manifold, 즉 $\mathbb{R}^n$임을 말한다. 이런 manifold를 *Cartan–Hadamard manifold*라 부르며, 유클리드 공간 $\mathbb{R}^n$ ($K \equiv 0$)과 hyperbolic space $\mathbb{H}^n$ ($K \equiv -1$)이 대표적인 예이다. 두 정리를 나란히 놓으면 곡률의 부호가 전역 위상에 미치는 영향이 선명하다. Ricci curvature의 양의 하한은 manifold를 콤팩트하게 닫아 fundamental group을 유한하게 만들고, sectional curvature의 비양성은 단순연결인 경우 manifold를 콤팩트성과 정반대인 $\mathbb{R}^n$으로 완전히 펼친다. Sectional curvature의 부호가 [명제 4](#prop4){: data-lid="wdvzd" } 뒤에서 본 Jacobi field의 수렴·발산 양상을 통해 측지선 다발이 벌어지는 정도를 지배하고, 그것이 다시 전역 구조로 번역되는 것이다.

---

**참고문헌**

**[dC]** Manfredo P. do Carmo, *Riemannian Geometry*, Birkhäuser, 1992.  
**[CE]** Jeff Cheeger, David G. Ebin, *Comparison Theorems in Riemannian Geometry*, North-Holland, 1975.  
**[Lee]** John M. Lee, *Introduction to Riemannian Manifolds*, Graduate Texts in Mathematics, Springer, 2019.

---
