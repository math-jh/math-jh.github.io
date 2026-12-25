---
title: "Hodge 이론"
description: "콤팩트 Kähler manifold 위에서 형식 수반작용소와 조화형식을 정의하고 Hodge 정리를 서술한다. 이어 Hodge 분해와 hard Lefschetz 정리를 유도한다."
excerpt: "조화형식과 Hodge 정리, Hodge 분해와 hard Lefschetz 정리"

categories: [Math / Complex Geometry]
permalink: /ko/math/complex_geometry/hodge_theory
sidebar:
    nav: "complex_geometry-ko"

date: 2026-06-22
weight: 5

published: false
---

Complex manifold에서 exterior derivative가 $d = \partial + \bar{\partial}$로 갈라지고, 그로부터 regularity를 재는 Dolbeault cohomology $H^{p,q}_{\bar{\partial}}(X)$가 나옴을 보았다 ([§돌보 코호몰로지, ⁋정의 4](/ko/math/complex_geometry/dolbeault_cohomology#def4){: data-lid="n49eq" }). 같은 글에서 우리는 de Rham cohomology의 $(p,q)$-분해

$$
H^k_{\mathrm{dR}}(X, \mathbb{C}) \overset{?}{\cong} \bigoplus_{p+q=k} H^{p,q}_{\bar{\partial}}(X)
$$

가 일반 complex manifold에서는 성립하지 않으며, 추가 기하구조를 갖춘 경우에 보장됨을 예고하였다. 그 추가 구조가 바로 Kähler 조건 $\dd{\omega} = 0$이며 ([§Kähler manifold, ⁋정의 3](/ko/math/complex_geometry/kahler_manifolds#def3){: data-lid="t1f8w" }), 거기서 따라오는 [§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="iuhtc" }가 위 분해를 콤팩트 Kähler manifold에서 정확히 성립하게 만든다. 이 분해와 그에 동반하는 대칭을 규명하는 것이 Hodge 이론이며, 그것이 콤팩트 Kähler manifold의 위상에 부과하는 제약이 이 글의 주제이다.

핵심 발상은 cohomology class마다 표준 representative를 고르는 것이다. de Rham cohomology class $[\alpha] \in H^k_{\mathrm{dR}}(X)$는 $\alpha + \dd{\beta}$ 꼴의 닫힌형식 전체로 이루어진 affine 공간이며, 그 가운데 어느 하나를 본받아 류 전체를 다룰 자연스러운 방법이 없다. 그러나 Riemannian metric을 도입하면 형식들에 길이가 생기고, 각 류에서 $L^2$-norm을 최소화하는 유일한 representative를 고를 수 있다. 이 최소 representative가 *조화형식<sub>harmonic form</sub>*이며, Laplace 작용소의 kernel로 특징지어진다. 조화형식들의 공간 $\mathcal{H}^k$가 cohomology를 그대로 실현한다는 것이 Hodge 정리이고, Kähler 조건 아래에서 $\mathcal{H}^k$가 $(p,q)$-degree로 쪼개진다는 것이 Hodge 분해이다.

## Hodge star와 수반작용소

콤팩트 지향 Riemannian manifold $(M, g)$ 위에서 형식들에 점별 내적과 전역 $L^2$-내적을 부여하는 데서 출발한다. 차원을 $m = \dim_{\mathbb{R}} M$이라 하자. 계량 $g$는 각 점에서 cotangent space $T_x^\ast M$에 내적을 주고, 이를 exterior algebra $\Lambda^k T_x^\ast M$로 끌어올리면 $k$-형식들에 점별 내적 $\langle \cdot, \cdot \rangle_x$가 생긴다. 지향성은 표준 부피형식 $\mathrm{vol}_g$를 정해 주며, 이 둘을 결합하면 degree를 바꾸는 선형 동형이 따라온다.

::: 정의 1
콤팩트 지향 Riemannian manifold $(M, g)$의 차원을 $m$이라 하자. *Hodge star operator<sub>호지 별작용소</sub>* $\ast : \Lambda^k T^\ast M \rightarrow \Lambda^{m-k} T^\ast M$를, 모든 $k$-형식 $\alpha, \beta$에 대하여

$$
\alpha \wedge \ast\beta = \langle \alpha, \beta \rangle \mathrm{vol}_g
$$

가 성립하도록 정의되는 유일한 선형사상이라 한다.
:::

이 식이 $\ast\beta$를 유일하게 결정함은 wedge 곱 $\Lambda^k \times \Lambda^{m-k} \rightarrow \Lambda^m$이 non-degenerate bilinear form이기 때문이다. 곧 좌변 $\alpha \wedge \ast\beta$가 모든 $\alpha$에 대해 우변과 같아야 한다는 조건이 $\ast\beta \in \Lambda^{m-k}$를 한 점씩 결정한다. 정규직교 기저 $e_1, \ldots, e_m$에서는 $\ast(e_{i_1} \wedge \cdots \wedge e_{i_k}) = \pm e_{j_1} \wedge \cdots \wedge e_{j_{m-k}}$로, 보각 index의 곱에 지향이 정하는 부호를 붙인 것이다. Hodge star는 두 번 적용하면 부호만 남겨 항등작용소에 가까워진다. 곧 $k$-형식 위에서 $\ast\ast = (-1)^{k(m-k)}$이다.

전역 내적은 이 점별 내적을 콤팩트성으로 적분하여 얻는다.

::: 정의 2
콤팩트 지향 Riemannian manifold $M$ 위의 두 smooth $k$-form $\alpha, \beta$에 대하여 *$L^2$-inner product<sub>$L^2$-내적</sub>*를

$$
(\alpha, \beta) = \int_M \langle \alpha, \beta \rangle \mathrm{vol}_g = \int_M \alpha \wedge \ast\beta
$$

로 정의한다. 이는 smooth $k$-form space $\Omega^k(M)$ 위의 양의 정부호 내적이다.
:::

둘째 등식은 [정의 1](#def1){: data-lid="kjkwe" }에서 즉시 따라오며, $\langle \cdot, \cdot \rangle$이 각 점에서 양의 정부호이고 $M$이 콤팩트라 적분이 유한하므로 $(\cdot, \cdot)$은 양의 정부호 내적이 된다. 복소값 형식에 대해서는 둘째 변수에 복소켤레를 넣어 $(\alpha, \beta) = \int_M \alpha \wedge \ast\bar{\beta}$로 두면 Hermitian 내적이 된다. 이 $L^2$-내적이 있어야 exterior derivative $d$의 수반작용소를 말할 수 있다.

::: 정의 3
콤팩트 지향 Riemannian manifold $M$ 위에서 exterior derivative $d : \Omega^k(M) \rightarrow \Omega^{k+1}(M)$의 *형식 수반작용소<sub>formal adjoint</sub>* $d^\ast : \Omega^{k+1}(M) \rightarrow \Omega^k(M)$를, 모든 $\alpha \in \Omega^k$, $\beta \in \Omega^{k+1}$에 대하여

$$
(\dd{\alpha}, \beta) = (\alpha, d^\ast\beta)
$$

가 성립하는 작용소로 정의한다. 명시적으로, $p$-형식 위에서 $d^\ast = (-1)^{m(p+1)+1} \ast d \ast$이며, 이는 degree를 하나 내린다.
:::

수반작용소가 존재하고 유일함은 Stokes 정리에서 나온다. $M$이 boundary 없는 콤팩트 manifold이므로 $\int_M \dd{(\alpha \wedge \ast\beta)} = 0$이고, $\dd{(\alpha \wedge \ast\beta)} = \dd{\alpha} \wedge \ast\beta + (-1)^k \alpha \wedge \dd{(\ast\beta)}$를 전개하여 $\ast\ast$의 부호를 정리하면 위 명시 공식이 $(\dd{\alpha}, \beta) = (\alpha, d^\ast\beta)$를 만족함을 직접 확인할 수 있다. 작용소 $d$가 degree를 하나 올리는 반면 $d^\ast$는 하나 내리며, $d^2 = 0$에서 $(d^\ast)^2 = 0$이 따라온다. Complex manifold에서는 같은 방식으로 $\partial$과 $\bar{\partial}$의 수반작용소 $\partial^\ast$, $\bar{\partial}^\ast$를 $L^2$-내적에 대해 정의하며 ([§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="b0qw2" }에서 이미 도입), $\partial^\ast = -\ast\bar{\partial}\ast$, $\bar{\partial}^\ast = -\ast\partial\ast$ 꼴이다 (Hodge star가 $\partial$과 $\bar{\partial}$를 맞바꾸므로 수반에 켤레 작용소가 나타난다).

## Laplace 작용소와 조화형식

Riemannian metric과 수반작용소가 갖추어지면, 각 미분작용소에 그 자신과 수반작용소를 결합한 이차 작용소를 붙일 수 있다. 이것이 형식 위의 Laplace 작용소이며, 그 kernel이 조화형식이다.

::: 정의 4
콤팩트 지향 Riemannian manifold $M$ 위에서 *Hodge–de Rham Laplacian<sub>호지-드람 라플라스 작용소</sub>* $\Delta_d : \Omega^k(M) \rightarrow \Omega^k(M)$를

$$
\Delta_d = d d^\ast + d^\ast d
$$

로 정의한다. $\Delta_d \alpha = 0$인 형식 $\alpha$를 *harmonic form<sub>조화형식</sub>*이라 하고, 콤팩트 $M$ 위의 조화 $k$-형식 전체의 공간을

$$
\mathcal{H}^k(M) = \{ \alpha \in \Omega^k(M) \mid \Delta_d \alpha = 0 \}
$$

로 적는다.
:::

작용소 $\Delta_d$는 degree를 보존하는 이차 미분작용소이며, $d$와 $d^\ast$가 서로 수반이므로 $L^2$-내적에 대해 self-adjoint이다. 곧 $(\Delta_d\alpha, \beta) = (\alpha, \Delta_d\beta)$이다. 조화형식은 단순히 $\Delta_d$로 죽는 형식인데, 콤팩트성 덕분에 이 조건이 훨씬 강한 조건과 동치가 된다.

::: 명제 5
콤팩트 지향 Riemannian manifold $M$ 위의 $k$-형식 $\alpha$에 대하여 다음이 동치이다.

1. $\alpha$는 조화형식이다. 곧 $\Delta_d \alpha = 0$.
2. $\dd{\alpha} = 0$이고 $d^\ast\alpha = 0$이다.
:::

::: 증명
(2) ⟹ (1)은 정의에서 즉각적이다. $\dd{\alpha} = 0$, $d^\ast\alpha = 0$이면 $\Delta_d\alpha = d d^\ast\alpha + d^\ast \dd{\alpha} = 0 + 0 = 0$이다.

(1) ⟹ (2)에서 콤팩트성이 쓰인다. $\Delta_d\alpha = 0$이라 하고 $\alpha$ 자신과의 $L^2$-내적을 취하면, $d$와 $d^\ast$가 수반관계이므로

$$
0 = (\Delta_d\alpha, \alpha) = (d d^\ast\alpha, \alpha) + (d^\ast \dd{\alpha}, \alpha) = (d^\ast\alpha, d^\ast\alpha) + (\dd{\alpha}, \dd{\alpha}) = \lVert d^\ast\alpha \rVert^2 + \lVert \dd{\alpha} \rVert^2
$$

이다. 두 항이 모두 음이 아닌 실수인데 그 합이 $0$이므로 각각 $0$이고, $L^2$-내적이 양의 정부호이므로 $\dd{\alpha} = 0$, $d^\ast\alpha = 0$이 따라온다.
:::

이 동치는 조화형식이 닫힌형식임을 보장한다. 조화형식은 $\dd{\alpha} = 0$이므로 cohomology class $[\alpha] \in H^k_{\mathrm{dR}}(M)$를 정의하며, 동시에 $d^\ast\alpha = 0$이라는 추가 조건이 그 류 안에서 $\alpha$를 특별한 위치에 놓는다. 닫힌형식 $\alpha + \dd{\beta}$ 가운데 $\alpha$가 조화라는 것은 그것이 같은 류 안에서 $L^2$-norm을 최소화한다는 것과 같다. $\lVert \alpha + \dd{\beta} \rVert^2 = \lVert \alpha \rVert^2 + 2(\alpha, \dd{\beta}) + \lVert \dd{\beta} \rVert^2 = \lVert \alpha \rVert^2 + 2(d^\ast\alpha, \beta) + \lVert \dd{\beta} \rVert^2 = \lVert \alpha \rVert^2 + \lVert \dd{\beta} \rVert^2 \geq \lVert \alpha \rVert^2$이기 때문이다 (여기서 $d^\ast\alpha = 0$을 썼다). 곧 조화 representative는 각 류에서 가장 짧은 형식이다.

## Hodge 정리

조화형식이 각 cohomology class에서 minimal norm representative라는 관찰은, 그러한 대표가 실제로 존재하고 유일한가라는 물음을 남긴다. 이것이 Hodge 이론의 해석적 심장이며, 그 답은 $\Delta_d$가 타원작용소라는 사실에서 나오는 깊은 결과이다.

::: 정리 6 (Hodge 정리)
$M$을 콤팩트 지향 Riemannian manifold라 하자. 그러면 각 $k$에 대하여 조화 $k$-형식 공간 $\mathcal{H}^k(M)$은 유한차원이고, $L^2$-직교분해

$$
\Omega^k(M) = \mathcal{H}^k(M) \oplus d \Omega^{k-1}(M) \oplus d^\ast \Omega^{k+1}(M)
$$

이 성립한다. 따라서 각 de Rham cohomology class는 유일한 조화 representative를 가지며, 표준적인 동형

$$
H^k_{\mathrm{dR}}(M, \mathbb{R}) \cong \mathcal{H}^k(M)
$$

이 성립한다.
:::

::: 증명
분해 자체는 타원작용소 이론의 결과이므로 그 해석적인 부분은 증명 없이 받아들이고, 거기서 cohomology와의 동형을 끌어내는 부분을 증명한다.

작용소 $\Delta_d$는 콤팩트 manifold 위의 self-adjoint 이차 타원작용소이다. 미분작용소의 *주표상<sub>principal symbol</sub>*은 최고차 항의 각 $\partial/\partial x_j$를 $i\xi_j$로 바꾸어 얻는, 각 cotangent vector $\xi$에 의존하는 fiber 사이의 선형사상이고, 모든 $\xi\neq 0$에서 주표상이 가역인 작용소를 *타원작용소<sub>elliptic operator</sub>*라 한다. 좌표의 한 점에서 계량이 표준 유클리드 계량이면 $\Delta_d$의 이차항은 $-\sum_j\partial^2/\partial x_j^2$이므로 그 주표상은 $\lvert \xi \rvert^2 \cdot \id$이고, 이는 $\xi \neq 0$에서 가역이다. 우리는 콤팩트 manifold 위의 self-adjoint 타원작용소에 대한 다음 사실을 증명 없이 받아들인다. Kernel $\mathcal{H}^k = \ker\Delta_d$는 유한차원이고, 임의의 smooth $k$-형식은 $\ker\Delta_d$의 원소와 어떤 smooth $k$-형식 $\gamma$에 대한 $\Delta_d\gamma$의 합으로 쓰인다. 곧 $L^2$-직교분해 $\Omega^k = \ker\Delta_d \oplus \Img\Delta_d$가 성립한다.

이제 $\Img\Delta_d = d \Omega^{k-1} \oplus d^\ast \Omega^{k+1}$임을 본다. 우선 $\dd{\eta}$와 $d^\ast\zeta$의 내적은 $(\dd{\eta}, d^\ast\zeta) = (d \dd{\eta}, \zeta) = 0$이므로 두 부분공간은 직교한다. 또 $\Delta_d\gamma = \dd{(d^\ast\gamma)} + d^\ast(\dd{\gamma}) \in d \Omega^{k-1} + d^\ast \Omega^{k+1}$이므로 $\Img\Delta_d \subseteq d \Omega^{k-1} \oplus d^\ast \Omega^{k+1}$이다. 역으로 $\dd{\eta}$는 $\mathcal{H}^k$와 직교한다 (조화 $\alpha$에 대해 $(\dd{\eta}, \alpha) = (\eta, d^\ast\alpha) = 0$, [명제 5](#prop5){: data-lid="usqyv" }). 마찬가지로 $d^\ast\zeta$도 $\mathcal{H}^k$와 직교한다 ($(d^\ast\zeta, \alpha) = (\zeta, \dd{\alpha}) = 0$). 따라서 $d \Omega^{k-1} \oplus d^\ast \Omega^{k+1} \subseteq (\mathcal{H}^k)^\perp = \Img\Delta_d$이고, 위 포함과 합쳐 등식이 성립한다. 이로써

$$
\Omega^k(M) = \mathcal{H}^k(M) \oplus d \Omega^{k-1}(M) \oplus d^\ast \Omega^{k+1}(M)
$$

을 얻는다.

이 분해로부터 cohomology와의 동형을 끌어낸다. 닫힌 $k$-형식 $\alpha$를 위 분해로 $\alpha = h + \dd{\eta} + d^\ast\zeta$로 쓰면, $\dd{\alpha} = 0$이고 $\dd{h} = 0$ (조화는 닫힘), $\dd{(\dd{\eta})} = 0$이므로 $\dd{(d^\ast\zeta)} = 0$이다. 그러면 $0 = (d d^\ast\zeta, \zeta) = (d^\ast\zeta, d^\ast\zeta) = \lVert d^\ast\zeta \rVert^2$이 되어 $d^\ast\zeta = 0$이다. 따라서 닫힌형식은 $\alpha = h + \dd{\eta}$ 꼴, 곧 조화 부분과 완전 부분의 합으로만 쓰인다. 이는 cohomology class $[\alpha] = [h]$가 유일한 조화 대표 $h$를 가짐을 뜻한다. 존재는 방금 보인 분해가 주고, 유일성은 두 조화형식이 cohomology에서 같으면 그 차 $h_1 - h_2 = \dd{\beta}$가 조화이자 완전형식인데, 조화형식이므로 [명제 5](#prop5){: data-lid="d9o1u" }에 의해 $d^\ast(\dd{\beta}) = 0$이고, 따라서 $(\dd{\beta}, \dd{\beta}) = (\beta, d^\ast \dd{\beta}) = 0$, 곧 $\dd{\beta} = 0$이 되어 두 대표가 같음에서 나온다. 따라서 $[\alpha] \mapsto h$가 잘 정의된 선형동형 $H^k_{\mathrm{dR}}(M, \mathbb{R}) \cong \mathcal{H}^k(M)$을 준다.
:::

Hodge 정리는 위상적 불변량인 de Rham cohomology를 해석적·계량적 대상인 조화형식으로 실현한다. Cohomology class라는 형식들의 infinite-dimensional affine 공간이, 계량을 하나 정하는 순간 그 안의 유일한 조화형식이라는 한 점으로 응축되고, 이 점들이 유한차원 공간 $\mathcal{H}^k$를 이루는 것이다.

{% diagram Math/Complex_Geometry/Hodge_Theory-1.svg width="24.49em" alt="닫힌형식의 공간 H^k ⊕ dΩ^{k-1} 안에서 cohomology class h + dΩ^{k-1}은 dΩ^{k-1} 방향의 직선이고, 원점에서 이 직선에 내린 수선의 발이 조화 대표 h이다" %}

이 정리는 임의의 콤팩트 지향 Riemannian manifold에서 성립하며, 복소구조나 Kähler 조건을 전혀 요구하지 않는다. Complex manifold에서는 같은 논법이 $\bar{\partial}$에 대해서도 작동하여, $\Delta_{\bar{\partial}} = \bar{\partial}\bar{\partial}^\ast + \bar{\partial}^\ast\bar{\partial}$의 kernel $\mathcal{H}^{p,q}_{\bar{\partial}}$가 Dolbeault cohomology를 실현한다. 곧 콤팩트 Hermitian manifold에서 $L^2$-직교분해

$$
\Omega^{p,q}(X)=\mathcal{H}^{p,q}_{\bar{\partial}}(X)\oplus\bar{\partial}\Omega^{p,q-1}(X)\oplus\bar{\partial}^\ast\Omega^{p,q+1}(X)
$$

과 isomorphism $H^{p,q}_{\bar{\partial}}(X) \cong \mathcal{H}^{p,q}_{\bar{\partial}}(X)$가 성립한다. $\Delta_{\bar{\partial}}$도 타원작용소이므로 위의 증명에서 받아들인 해석적 사실이 그대로 적용되고, 나머지 논증은 $d$를 $\bar{\partial}$로 바꾸면 된다. Hermitian metric이 주어진 holomorphic vector bundle을 계수로 갖는 형식과 그 위의 $\bar{\partial}$에 대해서도 마찬가지이다. 여기서 $\Delta_d$와 $\Delta_{\bar{\partial}}$는 서로 무관한 작용소이며, 이 둘을 묶는 것이 바로 Kähler 조건이다.

## Kähler 조건과 Laplace 작용소

콤팩트 Hermitian manifold에는 세 종류의 Laplace 작용소가 산다. Exterior derivative에서 온 $\Delta_d = d d^\ast + d^\ast d$, 그리고 $\partial$·$\bar{\partial}$에서 온

$$
\Delta_\partial = \partial\partial^\ast + \partial^\ast\partial, \qquad \Delta_{\bar{\partial}} = \bar{\partial}\bar{\partial}^\ast + \bar{\partial}^\ast\bar{\partial}
$$

이다. 일반 Hermitian manifold에서는 이 셋이 서로 다른 작용소이며, 특히 $\Delta_d$가 차수보존인 반면 $\Delta_\partial$, $\Delta_{\bar{\partial}}$는 $(p,q)$-degree를 보존한다. Kähler 조건은 이 셋을 상수배로 묶어, $\Delta_d$의 조화형식이 자동으로 $(p,q)$-degree로 갈라지게 한다.

::: 정리 7 (Kähler Laplace 항등식)
$(X, J, g)$가 콤팩트 Kähler manifold이면

$$
\Delta_d = 2 \Delta_\partial = 2 \Delta_{\bar{\partial}}
$$

이 성립한다. 특히 $\Delta_d$는 $(p,q)$-degree를 보존하며, 조화 $k$-형식 공간은

$$
\mathcal{H}^k_d(X) = \bigoplus_{p+q=k} \mathcal{H}^{p,q}_{\bar{\partial}}(X)
$$

로 direct sum 분해된다. 여기서 $\mathcal{H}^{p,q}_{\bar{\partial}}(X) = \{ \alpha \in \Omega^{p,q}(X) \mid \Delta_{\bar{\partial}}\alpha = 0 \}$이다.
:::

::: 증명
Kähler 항등식 ([§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="dp2dh" }) $[\Lambda, \bar{\partial}] = -i \partial^\ast$, $[\Lambda, \partial] = i \bar{\partial}^\ast$에서 출발한다. 이를 $\partial^\ast=i[\Lambda,\bar{\partial}]$와 $\bar{\partial}^\ast=-i[\Lambda,\partial]$로 적자.

먼저 $\Delta_\partial = \Delta_{\bar{\partial}}$를 본다. 두 식을 각각 대입하면

$$
\begin{aligned}
\Delta_\partial &= \partial\partial^\ast + \partial^\ast\partial = i\big( \partial\Lambda\bar{\partial} - \partial\bar{\partial}\Lambda + \Lambda\bar{\partial}\partial - \bar{\partial}\Lambda\partial \big),\\
\Delta_{\bar{\partial}} &= \bar{\partial}\bar{\partial}^\ast + \bar{\partial}^\ast\bar{\partial} = -i\big( \bar{\partial}\Lambda\partial - \bar{\partial}\partial\Lambda + \Lambda\partial\bar{\partial} - \partial\Lambda\bar{\partial} \big)
\end{aligned}
$$

이다. [§돌보 코호몰로지, ⁋명제 3](/ko/math/complex_geometry/dolbeault_cohomology#prop3){: data-lid="a64j8" }의 $\partial\bar{\partial} = -\bar{\partial}\partial$를 써서 둘째 식의 $\bar{\partial}\partial\Lambda$와 $\Lambda\partial\bar{\partial}$를 각각 $-\partial\bar{\partial}\Lambda$와 $-\Lambda\bar{\partial}\partial$로 바꾸면 두 식의 우변이 같으므로 $\Delta_\partial = \Delta_{\bar{\partial}}$이다.

다음으로 $\Delta_d = \Delta_\partial + \Delta_{\bar{\partial}}$를 본다. $d = \partial + \bar{\partial}$, $d^\ast = \partial^\ast + \bar{\partial}^\ast$이므로

$$
\Delta_d = (\partial + \bar{\partial})(\partial^\ast + \bar{\partial}^\ast) + (\partial^\ast + \bar{\partial}^\ast)(\partial + \bar{\partial}) = \Delta_\partial + \Delta_{\bar{\partial}} + (\partial\bar{\partial}^\ast + \bar{\partial}^\ast\partial) + (\bar{\partial}\partial^\ast + \partial^\ast\bar{\partial})
$$

이다. 마지막 두 괄호의 교차항이 Kähler 항등식 아래에서 소멸함을 보이면 된다. $\bar{\partial}^\ast = -i[\Lambda, \partial]$를 쓰면 $\partial\bar{\partial}^\ast + \bar{\partial}^\ast\partial = -i\big( \partial\Lambda\partial - \partial\partial\Lambda + \Lambda\partial\partial - \partial\Lambda\partial \big) = -i(-\partial^2\Lambda + \Lambda\partial^2) = 0$이다 ($\partial^2 = 0$). 켤레로 $\bar{\partial}\partial^\ast + \partial^\ast\bar{\partial} = 0$도 따라온다. 따라서 교차항이 모두 사라져 $\Delta_d = \Delta_\partial + \Delta_{\bar{\partial}} = 2\Delta_{\bar{\partial}}$이다 ($\Delta_\partial = \Delta_{\bar{\partial}}$이므로). 같은 이유로 $\Delta_d = 2\Delta_\partial$이다.

마지막으로 차수분해를 본다. $\Delta_{\bar{\partial}}$가 $(p,q)$-degree를 보존하므로 $\Delta_d = 2\Delta_{\bar{\partial}}$도 degree를 보존한다. 따라서 $k$-형식 $\alpha = \sum_{p+q=k}\alpha^{p,q}$가 $\Delta_d\alpha = 0$인 것은 각 degree 성분이 $\Delta_d\alpha^{p,q} = 0$, 곧 $\Delta_{\bar{\partial}}\alpha^{p,q} = 0$인 것과 동치이다. 그러므로 $\mathcal{H}^k_d(X) = \bigoplus_{p+q=k}\mathcal{H}^{p,q}_{\bar{\partial}}(X)$이다.
:::

이 정리가 Hodge 이론의 전환점이다. 등식 $\Delta_d = 2\Delta_{\bar{\partial}}$은 Kähler 조건에서만 성립하며, 일반 Hermitian manifold에서는 두 Laplace 작용소가 일치하지 않아 조화형식의 차수분해가 보장되지 않는다. 콤팩트 Kähler manifold에서는 [정리 6](#thm6){: data-lid="feosm" }의 조화 표현과 위 차수분해가 맞물려, de Rham cohomology가 차수별로 쪼개진다. 이 차수보존성이 다음 절의 Hodge 분해를 즉시 낳는다.

## Hodge 분해와 Hodge 대칭

이제 콤팩트 Kähler manifold에서 de Rham cohomology의 $(p,q)$-분해를 정식화하고, 그것에 동반하는 복소켤레 대칭을 끌어낸다.

::: 정의 8
콤팩트 Kähler manifold $X$에 대하여, $(p,q)$-degree의 *Hodge subspace<sub>호지 부분공간</sub>*을

$$
H^{p,q}(X) = \{ [\alpha] \in H^{p+q}_{\mathrm{dR}}(X, \mathbb{C}) \mid \alpha \in \mathcal{H}^{p,q}_{\bar{\partial}}(X) \}
$$

로, 곧 $(p,q)$-degree의 조화형식이 대표하는 de Rham cohomology class들의 공간으로 정의한다. 그 복소차원 $h^{p,q}(X) = \dim_{\mathbb{C}} H^{p,q}(X)$를 *Hodge number<sub>호지 수</sub>*라 한다.
:::

[정리 7](#thm7){: data-lid="1wvcs" }에 의해 $\mathcal{H}^{p,q}_{\bar{\partial}}(X) \subseteq \mathcal{H}^{p+q}_d(X)$이므로, 각 $(p,q)$-조화형식은 닫힌형식이고 de Rham 류를 잘 정의한다. 또 콤팩트 Hermitian manifold에서 Dolbeault cohomology가 $\bar{\partial}$-조화형식으로 실현되므로 ([정리 6](#thm6){: data-lid="2l2pn" }의 $\bar{\partial}$-판본), $H^{p,q}(X)$는 $H^{p,q}_{\bar{\partial}}(X)$와 자연히 isomorphic이다. 곧 $H^{p,q}(X) \cong H^{p,q}_{\bar{\partial}}(X) \cong H^q(X, \Omega^p)$로, 마지막 동형은 [§돌보 코호몰로지, ⁋정리 9](/ko/math/complex_geometry/dolbeault_cohomology#thm9){: data-lid="9s4we" }에서 온다. 이 동일시가 Hodge 수가 [§돌보 코호몰로지, ⁋정의 4](/ko/math/complex_geometry/dolbeault_cohomology#def4){: data-lid="5e38f" }의 Hodge 수와 일치함을 보장한다.

::: 정리 9 (Hodge 분해와 Hodge symmetry)
$X$를 콤팩트 Kähler manifold라 하자. 그러면 각 $k$에 대하여 direct sum decomposition

$$
H^k_{\mathrm{dR}}(X, \mathbb{C}) = \bigoplus_{p+q=k} H^{p,q}(X), \qquad H^{p,q}(X) \cong H^q(X, \Omega^p)
$$

이 성립하고, 복소켤레에 대한 대칭

$$
\overline{H^{p,q}(X)} = H^{q,p}(X)
$$

이 성립한다. 따라서 Hodge 수에 대해 $h^{p,q}(X) = h^{q,p}(X)$이다.
:::

::: 증명
분해부터 본다. [정리 6](#thm6){: data-lid="0hqqa" }으로 $H^k_{\mathrm{dR}}(X, \mathbb{C}) \cong \mathcal{H}^k_d(X)$이고, [정리 7](#thm7){: data-lid="2hieo" }로 $\mathcal{H}^k_d(X) = \bigoplus_{p+q=k}\mathcal{H}^{p,q}_{\bar{\partial}}(X)$이다. 우변의 각 direct sum 성분 $\mathcal{H}^{p,q}_{\bar{\partial}}(X)$가 대표하는 cohomology class들이 정확히 [정의 8](#def8){: data-lid="6ys0n" }의 $H^{p,q}(X)$이므로, 이 동형들을 합치면

$$
H^k_{\mathrm{dR}}(X, \mathbb{C}) = \bigoplus_{p+q=k} H^{p,q}(X)
$$

이다. 둘째 동형 $H^{p,q}(X) \cong H^q(X, \Omega^p)$은 $\mathcal{H}^{p,q}_{\bar{\partial}}(X) \cong H^{p,q}_{\bar{\partial}}(X)$ ([정리 6](#thm6){: data-lid="zrtny" }의 $\bar{\partial}$-판)과 [§돌보 코호몰로지, ⁋정리 9](/ko/math/complex_geometry/dolbeault_cohomology#thm9){: data-lid="x0ny0" }를 잇대어 얻는다.

대칭을 본다. 계량 $g$가 실계량이고 $X$가 Kähler이므로 Laplace 작용소 $\Delta_d$는 실작용소이고 복소켤레와 교환한다. 곧 $\alpha$가 조화이면 $\bar{\alpha}$도 조화이다. 한편 복소켤레는 $(p,q)$-형식을 $(q,p)$-형식으로 보낸다 (좌표에서 $\overline{\dd{z_I} \wedge \dd{\bar{z}_J}} = \dd{\bar{z}_I} \wedge \dd{z_J}$이므로 holomorphic·antiholomorphic index가 맞바뀐다). 따라서 켤레사상 $\alpha \mapsto \bar{\alpha}$는 $\mathcal{H}^{p,q}_{\bar{\partial}}(X)$를 $\mathcal{H}^{q,p}_{\bar{\partial}}(X)$로 보내는 $\mathbb{R}$-선형 동형(반선형 $\mathbb{C}$-동형)이다. 이것이 cohomology 수준에서 $\overline{H^{p,q}(X)} = H^{q,p}(X)$를 준다. 반선형 동형은 복소차원을 보존하므로 $h^{p,q}(X) = \dim_{\mathbb{C}} H^{p,q}(X) = \dim_{\mathbb{C}} H^{q,p}(X) = h^{q,p}(X)$이다.
:::

Hodge 분해는 [§돌보 코호몰로지](/ko/math/complex_geometry/dolbeault_cohomology){: data-lid="57gf7" }에서 예고한 등식 $H^k_{\mathrm{dR}}(X, \mathbb{C}) = \bigoplus_{p+q=k} H^{p,q}$가 콤팩트 Kähler manifold에서 정확히 성립함을 확인해 준다. 결정적으로 이 분해는 Kähler 조건에 의존한다. 일반 콤팩트 complex manifold에서는 위 direct sum이나 Hodge symmetry가 성립하지 않을 수 있다. 가령 대각성분이 $1$인 $3 \times 3$ upper triangular 복소행렬의 group을 Gaussian integer 성분의 subgroup으로 나눈 Iwasawa manifold를 생각하자. 행렬의 $(1,2)$, $(2,3)$, $(1,3)$-성분을 $z_1,z_2,z_3$이라 하면 $\dd{z_1}$, $\dd{z_2}$, $\dd{z_3}-z_1\dd{z_2}$는 왼쪽에서의 곱에 불변이므로 이 manifold 위의 holomorphic $1$-form을 정의하는데, $\dd{(\dd{z_3}-z_1\dd{z_2})}=-\dd{z_1}\wedge\dd{z_2}$이므로 셋째는 닫혀 있지 않다. 한편 콤팩트 Kähler manifold의 holomorphic $p$-form $\alpha$는 $\bar{\partial}\alpha=0$과 (degree 때문에) $\bar{\partial}^\ast\alpha=0$을 만족하여 $\Delta_{\bar{\partial}}\alpha=0$이므로 [정리 7](#thm7){: data-lid="p3fpp" }과 [명제 5](#prop5){: data-lid="0rwqj" }에 의하여 닫혀 있다. 따라서 Iwasawa manifold는 Kähler 계량을 갖지 않는다. 실제로 이 manifold의 Dolbeault cohomology의 차원은 $h^{1,0} = 3$, $h^{0,1} = 2$이고 $b_1 = 4$이므로 direct sum이 깨진다. 또 Hopf 곡면은 $h^{1,0} = 0$, $h^{0,1} = 1$이므로 Hodge symmetry가 깨지고, 역시 Kähler 계량을 가질 수 없다. 이 두 manifold의 Hodge 수의 값은 계산 없이 받아들인다. Hodge symmetry는 holomorphic과 antiholomorphic을 맞바꾸는 복소켤레가 cohomology에 남기는 흔적으로, 이로부터 Hodge 수의 표가 대각선에 대해 대칭이 된다.

## 위상적 귀결

Hodge 분해와 Hodge symmetry는 콤팩트 Kähler manifold의 Betti 수에 직접적인 산술적 제약을 부과한다. 이는 콤팩트 complex manifold가 Kähler가 되기 위한 필요조건을 위상만으로 검출하게 해 준다.

::: 따름정리 10
$X$를 콤팩트 Kähler manifold라 하자. 그러면 Betti 수 $b_k(X) = \dim_{\mathbb{C}} H^k_{\mathrm{dR}}(X, \mathbb{C})$에 대하여

$$
b_k(X) = \sum_{p+q=k} h^{p,q}(X)
$$

이고, 홀수 degree Betti 수는 모두 짝수이다. 곧 모든 $k$에 대해 $b_{2k+1}(X)$는 짝수이다.
:::

::: 증명
[정리 9](#thm9){: data-lid="lix6u" }의 direct sum decomposition에서 차원을 세면 $b_k(X) = \dim_{\mathbb{C}} H^k_{\mathrm{dR}}(X, \mathbb{C}) = \sum_{p+q=k} \dim_{\mathbb{C}} H^{p,q}(X) = \sum_{p+q=k} h^{p,q}(X)$이다.

홀수 degree의 경우 $k = 2l+1$로 두면, 합 $\sum_{p+q=2l+1} h^{p,q}$의 항들은 $p \neq q$인 쌍 $(p,q)$로만 이루어진다 ($p + q$가 홀수라 $p = q$가 불가능). 이 항들은 [정리 9](#thm9){: data-lid="yhjes" }의 Hodge symmetry $h^{p,q} = h^{q,p}$에 의해 $(p,q)$와 $(q,p)$가 같은 값을 갖는 쌍으로 묶이며, 두 index가 서로 다르므로 각 쌍이 서로 다른 두 항을 준다. 따라서

$$
b_{2l+1}(X) = \sum_{p+q=2l+1} h^{p,q}(X) = 2 \sum_{\substack{p+q=2l+1 \\ p < q}} h^{p,q}(X)
$$

로 $2$의 배수이다. 곧 홀수 degree Betti 수는 짝수이다.
:::

가장 단순한 경우 $k = 1$에서 $b_1(X) = h^{1,0}(X) + h^{0,1}(X) = 2 h^{1,0}(X)$로, 첫 Betti 수가 holomorphic 1-form space 차원의 두 배가 된다. 이 짝수성은 콤팩트 complex manifold가 Kähler인지를 가르는 가장 손쉬운 장애이다. Hopf 곡면 $S^1 \times S^3$은 콤팩트 complex manifold이면서 $b_1 = 1$이 홀수이므로, 어떤 Hermitian metric으로도 Kähler 구조를 가질 수 없다 ([§Kähler manifold, ⁋명제 11](/ko/math/complex_geometry/kahler_manifolds#prop11){: data-lid="qoqzz" }이 짝수 degree에 준 장애를 홀수 degree로 보완한다). 이로써 Kähler 조건은 짝수 Betti 수의 양성($b_{2k} \geq 1$)과 홀수 Betti 수의 짝수성이라는 두 위상적 제약을 동시에 부과한다.

Hodge 수들을 degree에 따라 마름모꼴로 배열한 것을 Hodge 다이아몬드라 부르며, 이는 한 콤팩트 Kähler manifold의 cohomology 구조를 한눈에 담는다. $h^{p,q}$를 $(p,q)$ 위치에 두고 위에서 아래로 $k = p + q$가 커지도록 쌓으면, Hodge symmetry는 수직축에 대한 좌우 대칭으로, 등식 $h^{p,q} = h^{n-p, n-q}$는 중심에 대한 점대칭으로 나타난다. 여기서 $n$은 복소차원이다. 이 등식은 Hodge star에서 온다. $\ast$는 $(q,p)$-형식을 $(n-p,n-q)$-형식으로 보내고 $\ast\ast=\pm 1$이며, $d^\ast=-\ast d\ast$에서 $\ast\Delta_d=\Delta_d\ast$이다. 따라서 $\alpha\mapsto\ast\bar{\alpha}$는 $\mathcal{H}^{p,q}_{\bar{\partial}}(X)$에서 $\mathcal{H}^{n-p,n-q}_{\bar{\partial}}(X)$로의 반선형 동형이다. $p+q=k$인 것들을 더하면 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="okc75" }에서 오는 $b_k=b_{2n-k}$를 다시 얻는다. 아래 그림은 복소곡면($n = 2$)의 Hodge diamond를 보여준다.

{% diagram Math/Complex_Geometry/Hodge_Theory-2.svg width="22.97em" alt="복소곡면 n=2의 Hodge 다이아몬드: h^{p,q}를 마름모꼴로 배열, 수직축 좌우대칭이 Hodge symmetry" %}

Connected 복소곡면의 경우 $h^{0,0} = h^{2,2} = 1$, $h^{1,0} = h^{0,1} = h^{2,1} = h^{1,2}$ (위의 두 대칭으로 모두 같은 값 $q$, 곧 irregularity), $h^{2,0} = h^{0,2}$ (geometric genus $p_g$), 그리고 가운데 $h^{1,1}$이 자리한다. 이로부터 $b_0 = b_4 = 1$, $b_1 = b_3 = 2q$, $b_2 = 2p_g + h^{1,1}$로 모든 Betti 수가 Hodge 수로 표현된다.

가장 깔끔한 예는 complex projective space이다.

::: 예시 11 ($\mathbb{CP}^n$의 Hodge diamond)
Complex projective space $\mathbb{CP}^n$은 Fubini–Study metric에 대해 콤팩트 Kähler manifold이다 ([§Kähler manifold, ⁋예시 8](/ko/math/complex_geometry/kahler_manifolds#ex8){: data-lid="s666x" }). 그 cohomology는

$$
H^k_{\mathrm{dR}}(\mathbb{CP}^n, \mathbb{C}) = \begin{cases} \mathbb{C} & k = 0, 2, 4, \ldots, 2n \\ 0 & \text{그 외} \end{cases}
$$

로, $0$이 아닌 cohomology는 짝수 degree에만 있고 각각 $1$차원이며 Kähler 형식의 거듭제곱 $[\omega^p]$가 생성한다. 따라서 Hodge 분해에서 $H^{2p}_{\mathrm{dR}} = H^{p,p}(\mathbb{CP}^n)$만 남고 나머지 $H^{p,q}$ ($p \neq q$)는 모두 $0$이다. 곧 Hodge 수는

$$
h^{p,q}(\mathbb{CP}^n) = \begin{cases} 1 & p = q, 0 \leq p \leq n \\ 0 & p \neq q \end{cases}
$$

이다. Hodge diamond는 수직 중심축에만 $1$이 일렬로 놓이고 나머지가 모두 $0$인 형태가 된다. Betti 수는 $b_{2p} = h^{p,p} = 1$, $b_{2p+1} = 0$으로, 홀수 Betti 수가 모두 $0$ (짝수)이라 [따름정리 10](#cor10){: data-lid="4mf8o" }과 부합한다.
:::

$\mathbb{CP}^n$의 Hodge diamond가 대각선($p = q$)에만 무게가 실리는 것은 그 cohomology가 순전히 algebraic class, 곧 부분다양체의 류로만 채워진다는 사실을 반영한다. 일반 콤팩트 Kähler manifold에서는 $p \neq q$인 칸도 비지 않으며, 그 비대각 Hodge 수가 manifold의 holomorphic-geometric complexity를 잰다. 예컨대 genus $g$의 Riemann surface ($n = 1$)은 $h^{0,0} = h^{1,1} = 1$, $h^{1,0} = h^{0,1} = g$로 ([§돌보 코호몰로지, ⁋예시 11](/ko/math/complex_geometry/dolbeault_cohomology#ex11){: data-lid="qn5pt" }), 비대각 항 $g$가 곡면의 위상적 복잡성을 담는다.

## Lefschetz 연산자와 hard Lefschetz 정리

Kähler 형식 $\omega$는 cohomology에 한 가지 추가 구조를 더 새긴다. Kähler 류 $[\omega] \in H^2(X, \mathbb{R})$와의 cup 곱이 cohomology에 작용하는 연산자가 되며, 이것이 Hodge 분해와 어울려 강력한 대칭을 낳는다.

::: 정의 12
콤팩트 Kähler manifold $X$ ($n = \dim_{\mathbb{C}} X$)의 *Lefschetz operator<sub>렙셰츠 연산자</sub>* $L : H^k(X, \mathbb{C}) \rightarrow H^{k+2}(X, \mathbb{C})$를 Kähler 류와의 곱

$$
L([\alpha]) = [\omega \wedge \alpha] = [\omega] \cup [\alpha]
$$

로 정의한다. 또 [정리 6](#thm6){: data-lid="ubsjh" }의 동형 $H^\bullet(X,\mathbb{C})\cong\mathcal{H}^\bullet_d(X)$를 통해 $L$을 조화형식 위의 작용소로 보았을 때, 그 $L^2$-수반작용소 $\Lambda : H^k(X, \mathbb{C}) \rightarrow H^{k-2}(X, \mathbb{C})$를 *contraction operator<sub>축약 연산자</sub>*라 한다.
:::

연산자 $L$이 cohomology에서 잘 정의됨은 $\omega$가 닫힌형식이라 닫힌형식을 닫힌형식으로, 완전형식을 완전형식으로 보내기 때문이다. $L$은 degree를 $2$씩 올리며, $\omega$가 실 $(1,1)$-형식이므로 $H^{p,q}$를 $H^{p+1, q+1}$로 보내 Hodge 분해와 어울린다. 형식 수준에서 $L$과 $\Lambda = L^\ast$는 [§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="6kjl3" }에 나온 바로 그 작용소들이다. 이들이 cohomology에 작용하려면 조화형식을 조화형식으로 보내야 한다. $\partial\omega=0$이고 $\omega$의 degree가 짝수이므로 $[L,\partial]=0$이고, $[\Lambda,\partial]=i\bar{\partial}^\ast$의 양변의 수반을 취하면 $[\partial^\ast,L]=-i\bar{\partial}$이다. 따라서

$$
[\Delta_\partial,L]=\partial[\partial^\ast,L]+[\partial^\ast,L]\partial=-i(\partial\bar{\partial}+\bar{\partial}\partial)=0
$$

이고, $\Delta_\partial$가 self-adjoint이므로 수반을 취하면 $[\Delta_\partial,\Lambda]=0$이다. [정리 7](#thm7){: data-lid="abzm4" }에 의하여 $\Delta_d=2\Delta_\partial$이므로 $L$과 $\Lambda$는 모두 $\mathcal{H}^\bullet_d(X)$를 보존한다. 형식 수준의 $\Lambda$를 $\mathcal{H}^\bullet_d(X)$로 제한한 것은 $L$을 제한한 것의 수반작용소이므로, 이는 [정의 12](#def12){: data-lid="c4ski" }의 $\Lambda$와 같다. 이제 다음이 성립한다.

::: 정리 13 (Hard Lefschetz 정리)
$X$를 콤팩트 Kähler manifold, $n = \dim_{\mathbb{C}} X$라 하자. 그러면 각 $0 \leq k \leq n$에 대하여 $L$의 거듭제곱

$$
L^{n-k} : H^k(X, \mathbb{C}) \xrightarrow{\cong} H^{2n-k}(X, \mathbb{C})
$$

은 동형이다. 더 나아가 $k\leq n$에 대하여 $k$번째 *primitive cohomology*를 $P^k = \ker(L^{n-k+1} : H^k \rightarrow H^{2n-k+2})$로, $k>n$에 대하여 $P^k=0$으로 두면, 모든 $k$에 대하여 *Lefschetz decomposition<sub>렙셰츠 분해</sub>*

$$
H^k(X, \mathbb{C}) = \bigoplus_{j \geq 0} L^j P^{k-2j}
$$

이 성립한다.
:::

::: 증명
우선 형식 수준에서 $H=[L,\Lambda]$가 $k$-형식 위에서 $k-n$을 곱하는 작용소임을 보인다. $L$과 $\Lambda$는 미분을 포함하지 않으므로 한 점 $p$에서 계산하면 되고, $p$에서 $g_{j\bar{k}}=\delta_{jk}$인 좌표를 택하면 [§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="17ygx" }의 증명에서와 같이

$$
L=\sum_jL_j,\quad \Lambda=\sum_j\Lambda_j,\qquad L_j=\frac{i}{2}e_j\bar{e}_j,\quad \Lambda_j=-\frac{i}{2}\bar{i}_ji_j
$$

이다. $j\neq l$이면 $L_j$와 $\Lambda_l$은 교환하므로 $H=\sum_j[L_j,\Lambda_j]$이다. $\beta$를 $\dd{z_j}$와 $\dd{\bar{z}_j}$를 포함하지 않는 형식이라 하면 $\Lambda_jL_j\beta=\frac{1}{4}\bar{i}_ji_je_j\bar{e}_j\beta=\beta$이고 $\Lambda_j\beta=0$이므로 $[L_j,\Lambda_j]$는 $\beta$를 $-\beta$로, $\dd{z_j}\wedge\dd{\bar{z}_j}\wedge\beta$를 자기 자신으로 보내며, $\dd{z_j}\wedge\beta$와 $\dd{\bar{z}_j}\wedge\beta$에서는 $L_j$와 $\Lambda_j$가 모두 $0$이므로 $0$이다. 즉 $[L_j,\Lambda_j]$는 형식에 나타나는 $\dd{z_j}$와 $\dd{\bar{z}_j}$의 개수에서 $1$을 뺀 수를 곱한다. 이를 $j=1,\ldots,n$에 대하여 더하면 $H=k-n$이다.

$L$과 $\Lambda$는 degree를 각각 $2$만큼 올리고 내리므로 $[H,L]=2L$이고 $[H,\Lambda]=-2\Lambda$이다. 따라서 $e=L$, $f=\Lambda$, $h=H$는 $\mathcal{H}^\bullet_d(X)=\bigoplus_k\mathcal{H}^k_d(X)$ 위에 $\mathfrak{sl}_2$의 representation을 정의하고, [정리 6](#thm6){: data-lid="zc2t9" }에 의하여 이는 유한차원이며 $H^k(X,\mathbb{C})$는 weight $k-n$인 weight space이다. [\[리 이론\] §sl₂의 표현론, ⁋정리 9](/ko/math/lie_theory/representations_of_sl2#thm9){: data-lid="lmek0" }와 [\[리 이론\] §sl₂의 표현론, ⁋명제 6](/ko/math/lie_theory/representations_of_sl2#prop6){: data-lid="y1www" }에 의하여 이 representation은 [\[리 이론\] §sl₂의 표현론, ⁋정의 5](/ko/math/lie_theory/representations_of_sl2#def5){: data-lid="9abom" }의 $V(m)$들의 direct sum이므로, 각각의 $V(m)$에서 확인하면 된다.

$V(m)$의 weight는 $-m,-m+2,\ldots,m$이고 각 weight space는 $1$차원이며, $e$는 weight가 $m$보다 작은 weight space를 다음 weight space로 보내는 isomorphism이다. 따라서 $0\leq r$에 대하여 $e^r$은 weight $-r$인 공간을 weight $r$인 공간으로 보내는 isomorphism이고 ($r>m$이거나 $r\not\equiv m\pmod 2$이면 두 공간이 모두 $0$이다), $r=n-k$로 두면 첫째 주장을 얻는다. 또 $r\geq 0$에 대하여 $V(m)$의 weight $-r$인 $0$이 아닌 벡터가 $e^{r+1}$에 의해 $0$이 되는 것은 $m=r$인 것과 동치이다. 즉 $k\leq n$일 때 $P^k$는 $V(n-k)$와 isomorphic한 성분들의 lowest weight space들의 direct sum이다. $V(m)$에서 lowest weight space의 $e^j$에 의한 image는 weight $-m+2j$인 weight space이므로, 모든 성분에 대하여 weight가 $k-n$인 부분을 모으면 $H^k(X,\mathbb{C})=\bigoplus_{j\geq 0}L^jP^{k-2j}$이다.
:::

Hard Lefschetz 정리의 한 가지 즉각적 귀결은 Betti 수의 단봉성, 곧 $b_0 \leq b_2 \leq \cdots \leq b_{2\lfloor n/2 \rfloor}$이며 ($L^{n-k}$가 단사라 $b_k \leq b_{2n-k}$이고 Poincaré 쌍대로 $b_k = b_{2n-k}$, 또 $L$이 $k \leq n-1$에서 단사라 $b_k \leq b_{k+2}$), 이는 콤팩트 Kähler manifold의 Hodge diamond가 중앙으로 갈수록 넓어지는 형태임을 뜻한다. $\mathbb{CP}^n$의 Hodge diamond에서 $L : H^{2p} \rightarrow H^{2p+2}$이 $0 \leq p \leq n-1$에서 동형이라는 것이 그 가장 단순한 예이며 ([예시 11](#ex11){: data-lid="babhx" }), 거기서 모든 짝수 cohomology가 $[\omega^p]$로 생성됨이 바로 $L^p[1] = [\omega^p]$의 비소멸로 설명된다.

## $\partial\bar{\partial}$-보조정리

콤팩트 Kähler manifold에서 두 실 $(1,1)$-형식이 같은 cohomology class를 가지면 그 차이는 어떤 실 $1$-형식의 exterior derivative이다. [정리 7](#thm7){: data-lid="zktcm" }을 쓰면 이 차이를 함수 하나로 나타낼 수 있다.

::: 보조정리 14 ($\partial\bar{\partial}$-보조정리)
$X$를 콤팩트 Kähler manifold라 하고, $\eta$를 $d$-exact인 실 $(1,1)$-형식이라 하자. 그럼 $\eta=i\partial\bar{\partial}F$를 만족하는 smooth function $F:X\rightarrow\mathbb{R}$이 존재한다.
:::

::: 증명
$\eta=\dd{\beta}$라 하자. 임의의 조화형식 $\alpha$에 대하여 $(\eta,\alpha)=(\beta,d^\ast\alpha)=0$이므로 $\eta$는 $\mathcal{H}^{1,1}_{\bar{\partial}}(X)$와 직교하고, $\dd{\eta}=0$의 $(2,1)$-성분과 $(1,2)$-성분에서 $\partial\eta=0$, $\bar{\partial}\eta=0$이다. 따라서 $\Delta_{\bar{\partial}}$에 대한 직교분해에 의하여 $\eta=\bar{\partial}\gamma+\bar{\partial}^\ast\zeta$인 $\gamma\in\Omega^{1,0}(X)$와 $\zeta\in\Omega^{1,2}(X)$가 존재하고, $\bar{\partial}\bar{\partial}^\ast\zeta=0$에서 $\lVert\bar{\partial}^\ast\zeta\rVert^2=(\bar{\partial}\bar{\partial}^\ast\zeta,\zeta)=0$이므로 $\eta=\bar{\partial}\gamma$이다.

이제 $\gamma$를 $\partial$에 대하여 분해한다. $\Delta_{\bar{\partial}}$에 대한 직교분해의 켤레를 취하면 $\Delta_\partial$에 대한 같은 분해를 얻으므로,

$$
\gamma=\gamma_0+\partial f+\partial^\ast\xi,\qquad \Delta_\partial\gamma_0=0
$$

인 smooth complex function $f$와 $\xi\in\Omega^{2,0}(X)$가 존재한다. [정리 7](#thm7){: data-lid="tnoj9" }에 의하여 $\Delta_{\bar{\partial}}\gamma_0=0$이므로 $\bar{\partial}\gamma_0=0$이다. 또 [정리 7](#thm7){: data-lid="vek1l" }의 증명에서 $\bar{\partial}\partial^\ast=-\partial^\ast\bar{\partial}$임을 보았으므로

$$
\eta=\bar{\partial}\gamma=\bar{\partial}\partial f-\partial^\ast\bar{\partial}\xi
$$

이다. $\partial\eta=0$이고 $\partial\bar{\partial}\partial f=-\bar{\partial}\partial^2f=0$이므로 $\partial\partial^\ast\bar{\partial}\xi=0$이고, 따라서 $\lVert\partial^\ast\bar{\partial}\xi\rVert^2=(\partial\partial^\ast\bar{\partial}\xi,\bar{\partial}\xi)=0$이다. 그러므로 $\eta=\bar{\partial}\partial f=i\partial\bar{\partial}(if)$이다. $\overline{i\partial\bar{\partial}u}=-i\bar{\partial}\partial\bar{u}=i\partial\bar{\partial}\bar{u}$이고 $\eta$가 real form이므로, 양변의 실수부를 취하면 $if$의 실수부 $F$에 대하여 $\eta=i\partial\bar{\partial}F$이다.
:::

두 Kähler 형식 $\omega$와 $\omega'$이 같은 Kähler class를 가지면 [보조정리 14](#lem14){: data-lid="fwx8o" }에 의하여 $\omega'=\omega+i\partial\bar{\partial}F$이다. 즉 주어진 Kähler class 안의 Kähler 형식들은 실함수 하나로 매개된다.

---

**참고문헌**

**[Huybrechts]** D. Huybrechts, *Complex Geometry: An Introduction*, Springer, 2005.  
**[Griffiths–Harris]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Voisin]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry I*, Cambridge University Press, 2002.  
**[Wells]** R. O. Wells, *Differential Analysis on Complex Manifolds*, 3rd ed., Springer, 2008.  
**[Warner]** F. W. Warner, *Foundations of Differentiable Manifolds and Lie Groups*, Springer, 1983.
