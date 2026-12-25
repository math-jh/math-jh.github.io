---
title: "토릭 다양체의 층 코호몰로지"
description: "토릭 다양체의 torus-invariant divisor에 대한 층 코호몰로지를 fan의 조합론으로 계산한다. Demazure vanishing과 구조층의 고차 코호몰로지 소멸을 다룬다."
excerpt: "Fan과 polytope의 조합론과 Demazure vanishing"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/toric_cohomology

sidebar:
    nav: "toric_geometry-ko"

date: 2026-06-20
weight: 8

published: false
---

[§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="y5n4e" }에서 우리는 torus-invariant Weil divisor $D$가 정의하는 sheaf $\mathcal{O}_{X_\Sigma}(D)$의 global section이 lattice $M$ 위의 조합론적 조건으로 완전히 기술됨을 보았다. 이번 글의 목표는 이 기술을 고차 cohomology $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$ ($i > 0$)까지 확장하는 것이다. 일반적인 variety에서 sheaf cohomology를 명시적으로 계산하는 일은 어렵지만 ([\[대수다양체\] §층 코호몰로지](/ko/math/algebraic_varieties/sheaf_cohomology){: data-lid="wxbp0" }), toric variety에서는 모든 degree의 cohomology가 fan $\Sigma$의 조합론으로 환원되며, 특히 nef divisor에 대한 Demazure vanishing과 complete toric variety에서 structure sheaf의 고차 cohomology 소멸이라는 강력한 결론을 얻는다.

이하에서 $N \cong \mathbb{Z}^n$은 rank $n$의 lattice, $M = \Hom_\mathbb{Z}(N, \mathbb{Z})$는 그 dual lattice이며, $\Sigma$는 $N_\mathbb{R}$ 위의 fan으로 $X_\Sigma$를 그것이 정의하는 toric variety로 둔다. $\Sigma(1)$은 ray들의 모임이고 각 $\rho \in \Sigma(1)$에 대해 $v_\rho \in N$은 그 primitive generator이다. Torus-invariant Weil divisor는 $D = \sum_{\rho \in \Sigma(1)} a_\rho D_\rho$의 꼴이며 ([§토러스 인자와 선다발, ⁋정의 2](/ko/math/toric_geometry/toric_divisors#def2){: data-lid="su2ku" }), 우리는 $\mathcal{O}_{X_\Sigma}(D)$의 cohomology가 lattice $M$의 character로 graded됨을 본질적으로 사용한다. 계수체는 $\mathbb{C}$로 둔다.

## Global section의 격자점 기술

먼저 $H^0$을 다시 정리한다. 이것은 이미 [§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="b9qdm" }에서 증명한 결과이지만, 이번 글에서 고차 cohomology를 graded 형태로 다루기 위한 출발점이므로 polytope의 언어로 다시 적어 둔다. Divisor $D = \sum_\rho a_\rho D_\rho$에 대해 polyhedron

$$P_D = \{m \in M_\mathbb{R} \mid \langle m, v_\rho \rangle \ge -a_\rho \text{ for all } \rho \in \Sigma(1)\}$$

을 $D$의 *polytope*이라 부른다. $X_\Sigma$가 complete이면 $P_D$는 bounded, 즉 polytope이며, 나아가 $D$가 ample인 Cartier divisor이면 그 꼭짓점이 모두 $M$에 속해 lattice polytope이 된다.

::: 명제 1 (Global section의 격자점 기술)
Torus-invariant Weil divisor $D = \sum_{\rho \in \Sigma(1)} a_\rho D_\rho$에 대해

$$H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)) = \bigoplus_{m \in P_D \cap M} \mathbb{C} \cdot \rchi^m$$

이 성립한다. 특히 $X_\Sigma$가 complete이면 이 공간은 유한차원이며 그 차원은 $\#(P_D \cap M)$이다.
:::

::: 증명
[§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="q3kg7" }에 의해 $H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$은 조건 $\langle m, v_\rho \rangle \ge -a_\rho$ ($\forall \rho \in \Sigma(1)$)을 만족하는 $m \in M$들의 character $\rchi^m$으로 basis를 이룬다. 이 조건은 정확히 $m \in P_D$를 뜻하므로 basis를 이루는 character는 $P_D \cap M$로 색인된다. $X_\Sigma$가 complete이면 $\Sigma$의 support가 $N_\mathbb{R}$ 전체이므로 임의의 $v \in N_\mathbb{R}$가 ray들의 nonnegative 결합으로 적히고, 따라서 $P_D$의 recession cone $\{m \in M_\mathbb{R} \mid \langle m, v_\rho \rangle \ge 0 \ \forall \rho\}$은 $\{0\}$이 되어 $P_D$는 bounded polyhedron, 즉 polytope이고 $P_D \cap M$이 유한집합이다.
:::

이 description은 뒤에서 nef인 $D$에 대해 [\[대수다양체\] §사영공간의 코호몰로지, ⁋정의 2](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#def2){: data-lid="och1a" }의 Euler characteristic을 계산할 때 쓰이며 ([따름정리 6](#cor6){: data-lid="8qfe1" }), $D$가 ample일 때 lattice point의 개수 $\#(kP_D \cap M)$가 $k$에 따라 커지는 속도는 intersection number와 polytope의 부피를 잇는다 ([§토릭 다양체의 교차 이론, ⁋명제 8](/ko/math/toric_geometry/toric_intersection_theory#prop8){: data-lid="3eh8w" }). 우리의 다음 과제는 같은 character grading을 $i > 0$의 cohomology로 끌어올리는 것이다.

## 고차 코호몰로지의 character grading

$T_N$이 $\mathcal{O}_{X_\Sigma}(D)$에 작용하므로 그 cohomology 전체가 character lattice $M$으로 graded된다. 각 weight $m \in M$의 graded piece를 fan의 조합론으로 명시적으로 적는 것이 목표이며, 그 답은 $N_\mathbb{R}$ 안의 어떤 부분집합의 *reduced cohomology*로 주어진다. 먼저 그 부분집합을 정의한다.

::: 정의 2
Torus-invariant Weil divisor $D = \sum_{\rho \in \Sigma(1)} a_\rho D_\rho$와 $m \in M$에 대해, $N_\mathbb{R}$의 부분집합

$$V_{D, m} = \bigcup_{\substack{\sigma \in \Sigma}} \operatorname{conv}\bigl(\{ v_\rho \mid \rho \in \sigma(1),\ \langle m, v_\rho \rangle < -a_\rho \}\bigr)$$

를 $D$와 $m$의 *support set<sub>지지 집합</sub>*이라 부른다. 여기서 $\sigma(1)$은 cone $\sigma$의 ray들의 모임이고 $\operatorname{conv}$는 convex hull이다.
:::

직관적으로 $V_{D, m}$은 character $\rchi^m$이 <em-ko>section이 되기에 부족한</em-ko> ray들, 즉 $\langle m, v_\rho \rangle < -a_\rho$인 ray $\rho$들의 primitive generator를 모아 각 cone 안에서 convex hull을 취해 이어붙인 도형이다. $m \in P_D$이면 그러한 ray가 하나도 없어 $V_{D, m} = \emptyset$이고, 그 외에는 $\lvert \Sigma \rvert$ 안의 어떤 polytope들의 합집합이 된다. 다음 정리는 이 도형의 위상이 정확히 weight $m$의 cohomology를 결정함을 말한다. 여기서 $\widetilde{H}^j$는 reduced singular cohomology이며, 관례상 빈 집합에 대해

$$\widetilde{H}^{-1}(\emptyset; \mathbb{C}) = \mathbb{C}, \qquad \widetilde{H}^j(\emptyset; \mathbb{C}) = 0 \ (j \ge 0)$$

으로 둔다.

::: 정리 3 (cohomology의 조합론적 기술)
Torus-invariant Weil divisor $D$에 대해, 모든 $i \ge 0$에서 $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$은 $M$으로 graded되며 각 weight $m \in M$의 piece는

$$H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))_m \cong \widetilde{H}^{i-1}(V_{D, m}; \mathbb{C})$$

로 주어진다. 따라서

$$H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)) = \bigoplus_{m \in M} \widetilde{H}^{i-1}(V_{D, m}; \mathbb{C}).$$
:::

::: 증명
증명의 골격은 $\mathcal{O}_{X_\Sigma}(D)$를 Čech complex로 계산하되, $T_N$-action에 의한 weight decomposition을 각 degree에서 취하는 것이다.

$X_\Sigma$의 affine open cover로 maximal cone들이 주는 $\{U_\sigma\}_{\sigma \in \Sigma_{\max}}$를 택한다. 각 $U_\sigma$는 affine이므로 $\mathcal{O}_{X_\Sigma}(D)$에 대해 acyclic하고 ([\[대수다양체\] §층 코호몰로지, ⁋명제 12](/ko/math/algebraic_varieties/sheaf_cohomology#prop12){: data-lid="dtfnb" }), 유한 교집합 $U_{\sigma_0} \cap \cdots \cap U_{\sigma_p} = U_{\sigma_0 \cap \cdots \cap \sigma_p}$ 역시 affine이므로, [\[대수다양체\] §층 코호몰로지, ⁋정리 11](/ko/math/algebraic_varieties/sheaf_cohomology#thm11){: data-lid="gvftd" }에 의해 이 cover로 계산한 Čech cohomology가 sheaf cohomology와 일치한다.

각 affine chart 위의 section $H^0(U_\sigma, \mathcal{O}_{X_\Sigma}(D))$은 [§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="p9t6u" }을 $\sigma$의 face들로 이루어진 fan에 적용하면 $\langle m, v_\rho \rangle \ge -a_\rho$ ($\rho \in \sigma(1)$)를 만족하는 $\rchi^m$들로 spanned되며, 따라서 $T_N$-action에 대해 $M$으로 graded된다. 이 grading은 교집합 위에서도 보존되고 Čech coboundary와 호환되므로, 전체 Čech complex가 weight $m$ 성분으로 분해된다. 고정된 $m$에 대한 weight-$m$ Čech complex에서, chart $U_\sigma$가 $\rchi^m$을 section으로 가질 조건은 모든 $\rho \in \sigma(1)$에 대해 $\langle m, v_\rho \rangle \ge -a_\rho$인 것, 즉 $\sigma$가 $\langle m, v_\rho \rangle < -a_\rho$인 ray를 하나도 갖지 않는 것이다.

이제 $V = V_{D,m}$이라 하고, $V$가 각 cone과 어떻게 만나는지를 보자. $\sigma \in \Sigma$에 대해 $\langle m, v_\rho \rangle < -a_\rho$인 $\rho \in \sigma(1)$들의 $v_\rho$의 convex hull을 $V_\sigma$라 하자. $\tau$가 $\sigma$의 face이면 $\sigma$ 위에서 $0$ 이상이고 $\tau = \sigma \cap u^\perp$인 $u \in M$이 존재한다. $V_\sigma$의 점 $\sum_\rho c_\rho v_\rho$ ($c_\rho \ge 0$)가 $\tau$에 속하면 $\sum_\rho c_\rho \langle u, v_\rho \rangle = 0$이므로 $c_\rho \ne 0$인 $\rho$는 모두 $\tau$의 ray이고, 따라서 $V_\sigma \cap \tau = V_\tau$이다. 임의의 $\sigma' \in \Sigma$에 대해 $\sigma \cap \sigma'$은 두 cone의 face이므로 $V_{\sigma'} \cap \sigma = V_{\sigma'} \cap (\sigma \cap \sigma') = V_{\sigma \cap \sigma'} \subseteq V_\sigma$이고, 이들을 모든 $\sigma'$에 대해 합하면

$$V \cap \sigma = V_\sigma \qquad (\sigma \in \Sigma) \tag{1}$$

이다. 즉 $V \cap \sigma$는 비어 있거나 convex polytope이고, 비어 있는 것은 $\rchi^m$이 $U_\sigma$ 위의 section인 것과 동치이다.

일반적으로 $W \subseteq \lvert \Sigma \rvert$가 모든 $\sigma \in \Sigma$에 대해 $W \cap \sigma$가 비어 있거나 convex polytope인 집합이라 하자. $\Sigma_{\max}$의 nonempty subset $\{\sigma_0, \ldots, \sigma_p\}$ 가운데 $W \cap \sigma_0 \cap \cdots \cap \sigma_p \ne \emptyset$인 것들의 모임을 $K_W$라 하면, 이는 nonempty subset을 취하는 것에 대해 닫혀 있으므로 simplicial complex이다. 우리는 모든 $j$에 대해

$$\widetilde{H}^j(K_W; \mathbb{C}) \cong \widetilde{H}^j(W; \mathbb{C}) \tag{2}$$

임을 보인다. $W = \emptyset$이면 $K_W = \emptyset$이므로 $W \ne \emptyset$이라 하자. $\sigma, \sigma' \in \Sigma_{\max}$에 대해 $\sigma \cap \sigma'$은 두 cone의 face이므로 $W \cap \sigma \cap \sigma'$은 비어 있거나 두 polytope $W \cap \sigma$와 $W \cap \sigma'$의 공통 face이다. 따라서 $W \cap \sigma$ ($\sigma \in \Sigma_{\max}$)들의 face들은 서로 공통 face에서만 만나고, 이들을 barycentric subdivision하면 모든 $W \cap \sigma_0 \cap \cdots \cap \sigma_p$가 subcomplex가 되는 $W$의 triangulation을 얻는다. $\Sigma_{\max}$에 total order를 주고, 이 triangulation에 대한 simplicial cochain들로 이루어진 double complex

$$C^{p,q} = \bigoplus_{\sigma_0 < \cdots < \sigma_p} C^q(W \cap \sigma_0 \cap \cdots \cap \sigma_p; \mathbb{C})$$

를 생각하자. $p$ 방향의 differential은 restriction들의 alternating sum이다. $q$를 고정하면 $p$ 방향의 complex는 $W$의 $q$-simplex $s$마다 하나씩의 complex의 direct sum이고, $s$에 해당하는 것은 $s \subseteq \sigma$인 $\sigma \in \Sigma_{\max}$들을 꼭짓점으로 하는 simplex의 simplicial cochain complex이다. $s$는 적어도 하나의 $\sigma$에 포함되므로 이 cohomology는 $0$차의 $\mathbb{C}$뿐이고, 따라서 $p$ 방향의 cohomology는 $0$차의 $C^q(W; \mathbb{C})$뿐이다. 반대로 $p$를 고정하면 convex polytope은 contractible이므로 $q$ 방향의 cohomology는 $0$차에서만 $0$이 아니며, 그 값은 $K_W$의 $p$-simplex마다 하나씩의 $\mathbb{C}$로 이루어진 $C^p(K_W; \mathbb{C})$이다. 그럼 [\[호몰로지 대수학\] §스펙트럼 열, ⁋예시 11](/ko/math/homological_algebra/spectral_sequences#ex11){: data-lid="c3m9u" }의 두 spectral sequence는 각각 $H^\bullet(W; \mathbb{C})$와 $H^\bullet(K_W; \mathbb{C})$에서 멈추고 같은 total complex의 cohomology로 수렴하므로 식 (2)를 얻는다.

식 (1)에 의해 $W = V$에 대해 식 (2)를 쓸 수 있다. $\tau = \sigma_0 \cap \cdots \cap \sigma_p$일 때 $H^0(U_\tau, \mathcal{O}_{X_\Sigma}(D))$의 weight-$m$ 성분은 $V \cap \tau = \emptyset$이면 $\mathbb{C} \cdot \rchi^m$이고 그렇지 않으면 $0$이므로, weight-$m$ Čech complex의 $p$차 항은 $K_V$에 속하지 않는 $\{\sigma_0, \ldots, \sigma_p\} \subseteq \Sigma_{\max}$마다 $\mathbb{C}$를 하나씩 갖는다. $\Sigma_{\max}$의 모든 nonempty subset으로 이루어진 simplex를 $\mathcal{S}$라 하면, 이는 $\mathcal{S}$ 위의 simplicial cochain 가운데 $K_V$ 위에서 $0$인 것들의 complex, 즉 relative cochain complex $C^\bullet(\mathcal{S}, K_V; \mathbb{C})$이고 differential도 같다. $\mathcal{S}$가 contractible이므로 pair $(\mathcal{S}, K_V)$의 reduced cohomology의 long exact sequence에서 connecting homomorphism은 isomorphism

$$\widetilde{H}^{i-1}(K_V; \mathbb{C}) \cong H^i(\mathcal{S}, K_V; \mathbb{C})$$

을 준다. $K_V = \emptyset$인 경우에도 위의 관례에 의해 양변은 $i = 0$에서만 $\mathbb{C}$이다. 이를 식 (2)와 합하면

$$H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))_m \cong H^i(\mathcal{S}, K_V; \mathbb{C}) \cong \widetilde{H}^{i-1}(K_V; \mathbb{C}) \cong \widetilde{H}^{i-1}(V_{D,m}; \mathbb{C})$$

이다. 즉 degree가 $i$에서 $i-1$로 이동하는 것은 connecting homomorphism 때문이다. 가령 $\mathbb{P}^1$에서 $D = -D_0 - D_1$, $m = 0$이면 $\rchi^0$은 두 affine chart 위에서는 section이 아니고 그 교집합 위에서만 section이므로 weight-$0$ Čech complex는 $1$차에만 $\mathbb{C}$를 가지며, $V_{D,0}$은 두 점 $\{v_0, v_1\}$이므로 $\widetilde{H}^0(V_{D,0}; \mathbb{C}) = \mathbb{C}$이다. 빈 집합에 대한 이 관례 하에서 $i = 0$ 항을 모으면 명제 1과 일치함을 확인할 수 있다.
:::

정리 3은 toric cohomology 계산을 순수하게 조합론적 문제로 환원한다. 각 $m \in M$마다 $N_\mathbb{R}$ 안의 한 도형 $V_{D, m}$을 그리고 그 위상을 읽으면 되는 것이다. $V_{D, m} = \emptyset$인 $m$들이 $H^0$을 주고 ($\widetilde{H}^{-1}(\emptyset) = \mathbb{C}$), $V_{D, m}$이 비지 않으면서 위상적으로 비자명한 $m$들이 고차 cohomology를 만든다. 실제 계산에서 가장 중요한 경우는 $X_\Sigma$가 complete이고 $D$가 nef일 때인데, 이 경우 모든 $V_{D, m}$이 비어 있거나 한 점과 같은 cohomology를 가져 고차 cohomology가 통째로 사라진다. 이것이 다음 절의 Demazure vanishing이다.

::: 참고 4
정의 2의 support set $V_{D, m}$은 문헌에 따라 동치인 여러 형태로 나타난다. [CLS]는 $\lvert \Sigma \rvert$ 안에서 $\langle m, \cdot \rangle - \psi_D \ge 0$ 또는 $< 0$이 되는 영역의 위상으로 기술하며, Cox의 local cohomology 접근 ([CLS] §9.5)은 Cox ring 위의 monomial ideal에 대한 local cohomology로 같은 답을 준다. 또한 $X_\Sigma$가 complete이면 $\lvert \Sigma \rvert = N_\mathbb{R}$가 contractible하므로 pair의 long exact sequence를 통해 $V_{D, m}$의 reduced cohomology $\widetilde{H}^{i-1}(V_{D, m}; \mathbb{C})$를 상대 cohomology $H^i(N_\mathbb{R}, V_{D, m}; \mathbb{C})$로 바꿔 쓸 수 있다.
:::

## Demazure vanishing

이제 nef divisor에 대한 고차 cohomology 소멸을 본다. Divisor $D$가 *nef<sub>numerically effective</sub>*라는 것은 모든 irreducible complete curve $C \subseteq X_\Sigma$에 대해 intersection number $D \cdot C \ge 0$인 것이다. Complete toric variety에서 nef 조건은 $D$가 Cartier일 때 그에 대응하는 piecewise linear function ([§토러스 인자와 선다발, ⁋명제 6](/ko/math/toric_geometry/toric_divisors#prop6){: data-lid="714ma" }) $\psi_D$가 *convex*한 것, 즉 모든 maximal cone $\sigma$와 모든 $v \in N_\mathbb{R}$에 대해 $\psi_D(v) \le \langle m_\sigma, v \rangle$인 것과 동치이다. 여기서 $m_\sigma \in M$은 $\sigma$ 위에서 $\psi_D = \langle m_\sigma, \cdot \rangle$인 원소이다. 이는 ample에 대응하는 strictly convex의 부등호를 등호 허용으로 완화한 조건이다 ([§토러스 인자와 선다발, ⁋정의 8](/ko/math/toric_geometry/toric_divisors#def8){: data-lid="ketkb" }). Nef인 Cartier divisor는 동치로 basepoint-free, 즉 대응 line bundle이 globally generated인 것으로도 특징지어진다 ([\[대수다양체\] §사영공간의 코호몰로지, ⁋정의 4](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#def4){: data-lid="wjcyi" }). 우리는 convex이면 globally generated이고, globally generated이면 nef이며, nef이면 convex임을 차례로 보여 이 세 조건이 동치임을 확인한다.

우선 $\psi_D$가 convex라 하자. 그럼 각 maximal cone $\sigma$와 모든 $\rho$에 대해 $\langle m_\sigma, v_\rho \rangle \ge \psi_D(v_\rho) = -a_\rho$이므로 $m_\sigma \in P_D \cap M$이고, [명제 1](#prop1){: data-lid="sfh3f" }에 의해 $\rchi^{m_\sigma}$은 $\mathcal{O}_{X_\Sigma}(D)$의 global section이다. $D\rvert_{U_\sigma} = \divisor(\rchi^{-m_\sigma})$이므로 $U_\sigma$ 위에서 $\mathcal{O}_{X_\Sigma}(D)$는 $\rchi^{m_\sigma}$으로 생성되고, 따라서 $\mathcal{O}_{X_\Sigma}(D)$는 globally generated이다. 이때 irreducible complete curve $C$ 위에서 항등적으로 $0$이 아닌 global section이 존재하므로 $D \cdot C = \deg \mathcal{O}_{X_\Sigma}(D)\rvert_C \ge 0$이다. 즉 $D$는 nef이다.

이제 $D$가 nef라 하고, $(n-1)$차원 cone $\tau$를 공유하는 두 maximal cone $\sigma, \sigma'$을 생각하자. $\tau^\perp \cap M \cong \mathbb{Z}$의 generator 가운데 $\sigma'$ 위에서 $0$ 이상인 것을 $u$라 하면 $\sigma$ 위에서는 $u \le 0$이다. $\tau$에 대응하는 orbit의 closure $V(\tau)$는 $U_{\sigma'}$에서 $\sigma'^\vee \cap M$의 원소 중 $\tau^\perp$에 속하지 않는 것들의 character가 모두 $0$이 되는 곳이므로, 그 coordinate ring은 $\mathbb{C}[\sigma'^\vee \cap \tau^\perp \cap M] = \mathbb{C}[\rchi^u]$이다. 마찬가지로 $U_\sigma$에서는 $\mathbb{C}[\rchi^{-u}]$이므로 $V(\tau) \cong \mathbb{P}^1$이다. $m_\sigma$와 $m_{\sigma'}$은 $\tau$ 위에서 같으므로 $m_{\sigma'} - m_\sigma = ku$인 $k \in \mathbb{Z}$가 존재한다. $D$와 linearly equivalent한 $D + \divisor(\rchi^{m_\sigma})$은 $U_\sigma$ 위에서 $0$이고 $U_{\sigma'}$ 위에서 $\divisor(\rchi^{-ku})$이므로, 이를 $V(\tau)$로 제한하면 $\rchi^u$의 영점인 한 점에 계수 $-k$를 준 divisor이다. 따라서

$$D \cdot V(\tau) = -k, \qquad m_{\sigma'} - m_\sigma = ku$$

이고, $D$가 nef이므로 $k \le 0$이다.

Maximal cone $\sigma$를 고정하고, $\sigma$의 interior의 점 $v$를 $(n-1)$차원 cone들이 span하는 hyperplane 어디에도 속하지 않도록 택하자. $n-2$차원 이하의 cone들과 $v$가 span하는 부분공간들은 $N_\mathbb{R}$ 전체를 덮지 못하므로, 이들의 합집합에 속하지 않는 $w \in N_\mathbb{R}$들은 dense하다. 이러한 $w$에 대해 $v$에서 $w$로 가는 선분은 $(n-1)$차원 cone들의 relative interior를 지나면서만 다른 maximal cone으로 넘어간다. $\sigma_1$에서 $\sigma_2$로 넘어갈 때 위의 결과에 의해 $m_{\sigma_2} - m_{\sigma_1} = ku$이고 $k \le 0$이며, 선분이 $u < 0$인 쪽에서 $u > 0$인 쪽으로 가므로 $\langle u, w - v \rangle > 0$이다. 즉 선분 위에서 $\psi_D$의 기울기 $\langle m_{\sigma_i}, w - v \rangle$는 넘어갈 때마다 커지지 않는다. 처음의 기울기가 $\langle m_\sigma, w - v \rangle$이므로 $\psi_D(w) \le \psi_D(v) + \langle m_\sigma, w - v \rangle = \langle m_\sigma, w \rangle$이고, $\psi_D$의 연속성에 의해 이 부등식은 모든 $w \in N_\mathbb{R}$에서 성립한다. 따라서 $\psi_D$는 convex이다.

::: 정리 5 (Demazure vanishing)
$X_\Sigma$가 complete toric variety이고 $D$가 nef인 torus-invariant Cartier divisor라 하자. 그러면

$$H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)) = 0 \qquad (i > 0)$$

이 성립한다. 특히 $X_\Sigma$가 smooth이고 $D$가 nef이면 같은 결론이 성립한다.
:::

::: 증명
정리 3에 의해 각 $m \in M$에서 $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))_m = \widetilde{H}^{i-1}(V_{D, m}; \mathbb{C})$이므로, 모든 $m \in M$과 $j \ge 0$에 대해 $\widetilde{H}^j(V_{D,m}; \mathbb{C}) = 0$임을 보이면 충분하다.

$D$가 nef이므로 위에서 본 것과 같이 $\psi_D$는 convex piecewise linear function이고, 각 maximal cone $\sigma$ 위에서 $\psi_D(v) = \langle m_\sigma, v \rangle$ ($m_\sigma \in M$)이며 convexity로부터 모든 $v \in N_\mathbb{R}$에서 $\psi_D(v) \le \langle m_\sigma, v \rangle$가 성립한다 ([§토러스 인자와 선다발, ⁋명제 6](/ko/math/toric_geometry/toric_divisors#prop6){: data-lid="tz2ch" } 직후 및 [§토러스 인자와 선다발, ⁋정의 8](/ko/math/toric_geometry/toric_divisors#def8){: data-lid="w8gzj" }). 부호 규약 $\psi_D(v_\rho) = -a_\rho$를 상기하면, 조건 $\langle m, v_\rho \rangle < -a_\rho$는 $\langle m, v_\rho \rangle < \psi_D(v_\rho)$로 다시 적힌다. 함수

$$h_m(v) = \langle m, v \rangle - \psi_D(v)$$

를 생각하면 $V_{D, m}$은 정확히 $h_m(v_\rho) < 0$인 ray $v_\rho$들이 각 cone 안에서 이루는 convex hull들의 합집합이다.

위의 부등식과 각 maximal cone 위에서의 등호로부터 $\psi_D = \min_{\sigma} \langle m_\sigma, \cdot \rangle$이므로

$$h_m(v) = \max_{\sigma} \langle m - m_\sigma, v \rangle$$

이다. 따라서 $C = \{v \in N_\mathbb{R} \mid h_m(v) < 0\}$은 유한 개의 열린 halfspace의 교집합이고, 특히 convex이다. $h_m(v_\rho) < 0$인 ray가 없으면 $V_{D,m} = \emptyset$이고 $j \ge 0$에서 $\widetilde{H}^j(\emptyset; \mathbb{C}) = 0$이다.

$h_m(v_\rho) < 0$인 ray가 있다고 하고, 그러한 모든 $v_\rho$들의 convex hull을 $W$라 하자. $C$가 convex이므로 $W \subseteq C$이고, 정의에 의해 $V_{D,m} \subseteq W$이다. 이웃한 $v_\rho$들을 잇는 $V_{D,m}$은 꺾인 도형일 수 있으므로 $V_{D,m}$과 $W$는 일반적으로 다르지만, 이 둘의 reduced cohomology는 같다. $\Sigma$가 complete이므로 $W \subseteq \lvert \Sigma \rvert$이고, 각 $\sigma \in \Sigma$에 대해 $W \cap \sigma$는 convex polytope과 polyhedral cone의 교집합이므로 비어 있거나 convex polytope이다. 따라서 [정리 3](#thm3){: data-lid="40idp" }의 증명의 식 (2)를 $V_{D,m}$과 $W$에 모두 적용할 수 있다. 이제 $\tau \in \Sigma$에 대해

$$V_{D,m} \cap \tau \ne \emptyset \iff W \cap \tau \ne \emptyset$$

임을 보이자. $V_{D,m} \subseteq W$이므로 한 방향은 분명하다. 거꾸로 $x \in W \cap \tau$이면 $h_m(x) < 0$이고, $x$는 $\tau$의 $v_\rho$들의 nonnegative 결합이며 $h_m$은 $\tau$ 위에서 linear이므로, 적어도 하나의 $\rho \in \tau(1)$에 대해 $h_m(v_\rho) < 0$이다. 이 $v_\rho$는 $V_{D,m} \cap \tau$에 속한다. 그러므로 $V_{D,m}$과 $W$가 정의하는 simplicial complex $K_{V_{D,m}}$과 $K_W$는 같고, $W$가 convex이므로

$$\widetilde{H}^j(V_{D,m}; \mathbb{C}) \cong \widetilde{H}^j(K_{V_{D,m}}; \mathbb{C}) = \widetilde{H}^j(K_W; \mathbb{C}) \cong \widetilde{H}^j(W; \mathbb{C}) = 0 \qquad (j \ge 0)$$

이다.

그러므로 모든 $i > 0$과 모든 $m \in M$에 대해 $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))_m = \widetilde{H}^{i-1}(V_{D, m}; \mathbb{C}) = 0$이고, weight를 모두 합하면 $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)) = 0$을 얻는다. Smooth인 경우 Cartier와 Weil이 일치하므로 nef Weil divisor에 대해서도 같은 결론이 성립한다.
:::

Demazure vanishing은 toric variety에서 nef line bundle이 acyclic임을 말한다. 이는 일반적인 projective variety에서 ample line bundle에 대한 [\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 7](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="jbmej" }이 <em-ko>충분히 큰 twist에 대해서만</em-ko> 소멸을 주는 것에 비해 훨씬 강하다. Toric의 조합론적 강성 덕분에 twist 없이 nef 자체에서 즉시 소멸이 일어나며, 이는 nef cone의 모든 lattice point에서 cohomology가 $H^0$에 집중됨을 뜻한다. 한 가지 직접적 귀결로, nef divisor의 Euler characteristic이 $H^0$의 차원과 같아져 lattice point counting $\#(P_D \cap M)$로 계산된다.

::: 따름정리 6
$X_\Sigma$가 complete toric variety이고 $D$가 nef Cartier divisor이면

$$\chi(\mathcal{O}_{X_\Sigma}(D)) = \dim_\mathbb{C} H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)) = \#(P_D \cap M)$$

이 성립한다.
:::

::: 증명
Euler characteristic의 정의 $\chi(\mathcal{O}_{X_\Sigma}(D)) = \sum_{i \ge 0} (-1)^i \dim H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$에서 ([\[대수다양체\] §사영공간의 코호몰로지, ⁋정의 2](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#def2){: data-lid="ynqyl" }), 정리 5에 의해 $i > 0$ 항이 모두 사라지므로 $\chi = \dim H^0$이다. 명제 1에 의해 $\dim H^0 = \#(P_D \cap M)$이다.
:::

## 구조층의 고차 코호몰로지 소멸

Demazure vanishing의 가장 단순하고 중요한 특수경우는 $D = 0$, 즉 structure sheaf $\mathcal{O}_{X_\Sigma}$ 자체에 대한 것이다. 영 divisor는 자명하게 nef Cartier divisor이므로 다음을 얻는다.

::: 따름정리 7
$X_\Sigma$가 complete toric variety이면

$$H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}) = 0 \qquad (i > 0)$$

이고, $H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}) = \mathbb{C}$이다.
:::

::: 증명
$D = 0$은 $\psi_D \equiv 0$에 대응하며 이는 convex piecewise linear function이므로 nef Cartier divisor이다. 따라서 정리 5에 의해 $H^i(X_\Sigma, \mathcal{O}_{X_\Sigma}) = 0$ ($i > 0$)이다. $H^0$의 경우 명제 1에서 $P_0 = \{m \in M_\mathbb{R} \mid \langle m, v_\rho \rangle \ge 0 \ \forall \rho\}$인데, $X_\Sigma$가 complete이면 임의의 $v \in N_\mathbb{R}$가 ray들의 nonnegative 결합이므로 이 조건은 모든 $v \in N_\mathbb{R}$에서 $\langle m, v \rangle \ge 0$을 뜻하고, 따라서 $m = 0$뿐이다. 따라서 $P_0 \cap M = \{0\}$이고 $H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}) = \mathbb{C} \cdot \rchi^0 = \mathbb{C}$이다.
:::

따름정리 7은 complete toric variety가 cohomology의 관점에서 매우 <em-ko>단순</em-ko>함을 말한다. Structure sheaf의 고차 cohomology가 통째로 사라지므로, 가령 smooth complete toric variety는 Hodge 수 $h^{0, q} = \dim H^q(X_\Sigma, \mathcal{O}_{X_\Sigma}) = 0$ ($q > 0$)을 가지며, 이는 smooth complete toric variety가 홀수 degree cohomology를 갖지 않고 그 cohomology가 algebraic cycle로 채워진다는 사실과 정합적이다 ([§토릭 다양체의 교차 이론, ⁋참고 6](/ko/math/toric_geometry/toric_intersection_theory#rmk6){: data-lid="8gc5a" }). 또한 smooth complete toric variety에서는 $\Pic(X_\Sigma) \cong H^2(X_\Sigma, \mathbb{Z})$이다. Complete variety 위의 coherent sheaf와 그 cohomology가 대응하는 complex analytic space 위의 것과 같다는 GAGA 정리를 증명 없이 받아들이면, holomorphic function들의 sheaf에 대한 exponential sequence $0 \rightarrow \mathbb{Z} \rightarrow \mathcal{O} \rightarrow \mathcal{O}^\ast \rightarrow 0$의 long exact sequence에서 $H^1(\mathcal{O}) = H^2(\mathcal{O}) = 0$이기 때문이다. 이 group은 free이다. Maximal cone의 generator들이 $N$의 $\mathbb{Z}$-basis이므로 모든 $\langle m, v_\rho \rangle$가 $k$의 배수이면 $m \in kM$이고, 따라서 [§토러스 인자와 선다발, ⁋명제 4](/ko/math/toric_geometry/toric_divisors#prop4){: data-lid="a9tsg" }의 $\Pic(X_\Sigma) = \Cl(X_\Sigma) \cong \mathbb{Z}^{\Sigma(1)}/M$에는 torsion이 없다.

## 사영공간

이제 위 도구들을 구체적 예시에 적용해 고전적 답을 회복한다. 먼저 $\mathbb{P}^n$ 위의 $\mathcal{O}(d)$의 cohomology가 [\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 1](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="1dbcm" }과 일치함을 확인한다.

::: 예시 8 ($\mathbb{P}^n$ 위의 $\mathcal{O}(d)$)
[§Cox 구성과 GIT quotient, ⁋예시 10](/ko/math/toric_geometry/cox_construction#ex10){: data-lid="jo0kg" }에서 보았듯 $\mathbb{P}^n$의 fan은 ray $\rho_0, \ldots, \rho_n$을 가지며 그 primitive generator는

$$v_i = e_i \ (1 \le i \le n), \qquad v_0 = -e_1 - \cdots - e_n$$

이고, hyperplane class $H = D_0$에 대응하는 divisor가 $d > 0$에 대해 $\mathcal{O}_{\mathbb{P}^n}(d) = \mathcal{O}_{\mathbb{P}^n}(dH)$를 준다. $D = dH = d D_0$이므로 $a_0 = d$, $a_i = 0$ ($i \ge 1$)이다.

먼저 $d \ge 0$인 경우를 본다. $\psi_{dH}$는 [§토러스 인자와 선다발, ⁋예시 11](/ko/math/toric_geometry/toric_divisors#ex11){: data-lid="ydcs0" }에서 본 $\psi_H$의 $d$배이며, $\psi_H$가 strictly convex이므로 $d \ge 0$에서 $\psi_{dH}$는 convex이고 따라서 $dH$는 nef이다. 정리 5에 의해 $H^i(\mathbb{P}^n, \mathcal{O}(d)) = 0$ ($i > 0$)이고, 명제 1에 의해 $H^0$은

$$P_{dH} = \{m \in M_\mathbb{R} \mid \langle m, v_0 \rangle \ge -d,\ \langle m, v_i \rangle \ge 0 \ (1 \le i \le n)\}$$

의 lattice point들이 준다. $m = (m_1, \ldots, m_n)$로 적으면 조건은 $m_i \ge 0$과 $-(m_1 + \cdots + m_n) \ge -d$, 즉 $\sum m_i \le d$이다. 이는 $d$배 표준 simplex $d\Delta_n$이며 그 격자점의 개수는

$$\#(d\Delta_n \cap M) = \binom{n + d}{n}$$

이다. 이것은 정확히 degree $d$의 homogeneous polynomial 공간 $\mathbb{C}[\x_0, \ldots, \x_n]_d$의 차원으로, [\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 1](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="764yt" }의 $q = 0$, $d \ge 0$ 경우와 일치한다.

이제 $d < 0$인 경우를 본다. $d < 0$이면 $a_0 = d < 0$이고 $P_{dH}$의 조건 $m_i \ge 0$, $\sum m_i \le d < 0$은 양립 불가능하므로 $P_{dH} \cap M = \emptyset$, 즉 $H^0 = 0$이다. 고차 cohomology는 정리 3으로 계산한다. Weight $m$의 piece는 $\widetilde{H}^{i-1}(V_{dH, m})$인데, $V_{dH, m}$은 $\langle m, v_\rho \rangle < -a_\rho$인 ray들이 각 cone 안에서 이루는 convex hull들의 합집합이다. $\mathbb{P}^n$의 fan에서 $n+1$개의 ray 중 $n$개씩이 maximal cone을 이루고 $n+1$개 전체는 cone을 이루지 않으므로 ([§토릭 다양체의 교차 이론, ⁋예시 9](/ko/math/toric_geometry/toric_intersection_theory#ex9){: data-lid="jd62g" }), 모든 $n+1$개 ray가 <em-ko>부족한</em-ko> weight $m$에 대해서는 $V_{dH, m}$이 각 maximal cone마다 그 안의 $n$개 ray의 convex hull을 담아 그 합집합이 simplex $\operatorname{conv}\{v_0, \ldots, v_n\}$의 boundary가 되며, $v_0 + \cdots + v_n = 0$이라 원점이 이 simplex의 interior에 있으므로 그 boundary는 $(n-1)$차원 구면 $S^{n-1}$과 homeomorphic하다. 이 때 $\widetilde{H}^{n-1}(V_{dH, m}; \mathbb{C}) = \mathbb{C}$이 되어 $H^n$에 기여하고, 그 외 degree는 $0$이다. 이러한 $m$들을 세면 $\langle m, v_i \rangle < 0$ ($1 \le i \le n$)이고 $\langle m, v_0 \rangle < -d$인 $m$, 즉 $m_i < 0$과 $\sum m_i > d$를 만족하는 격자점들로 그 개수가 $\binom{-d-1}{n} = \binom{-d - 1}{-d - n - 1}$이다. 이는 [\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 1](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="3nokm" }의 $q = n$, $d \le -n-1$ 경우 $\mathbb{C}[\x_0^{-1}, \ldots, \x_n^{-1}]_{-d-n-1}$의 차원과 일치한다. 한편 부족하지 않은 ray가 하나라도 있는 weight에서는 부족한 ray들이 하나의 cone을 이루므로 $V_{dH, m}$이 비어 있거나 하나의 simplex가 되어 contractible하다. 따라서 중간 degree $0 < i < n$에서는 모든 weight $m$에 대해 $\widetilde{H}^{i-1}(V_{dH, m}; \mathbb{C}) = 0$이 되어 $H^i = 0$이며, 이로써 Bott 공식 전체가 fan의 조합론으로부터 회복된다.
:::

## 사영선의 곱

다음으로 Picard rank가 $2$인 가장 단순한 곱공간 $\mathbb{P}^1 \times \mathbb{P}^1$ 위에서 bidegree $(a, b)$ line bundle의 cohomology를 계산한다.

::: 예시 9 ($\mathbb{P}^1 \times \mathbb{P}^1$)
[§Cox 구성과 GIT quotient, ⁋예시 11](/ko/math/toric_geometry/cox_construction#ex11){: data-lid="atogv" }에서 보았듯 $\mathbb{P}^1 \times \mathbb{P}^1$의 fan은 $N = \mathbb{Z}^2$에서 $4$개의 ray

$$v_1 = (1, 0), \quad v_2 = (0, 1), \quad v_3 = (-1, 0), \quad v_4 = (0, -1)$$

을 가지며 maximal cone은 인접한 두 ray로 생성되는 $4$개이다. 두 hyperplane class를 [§토릭 다양체의 교차 이론, ⁋예시 10](/ko/math/toric_geometry/toric_intersection_theory#ex10){: data-lid="qsmt4" }에서처럼 $H_1 = D_1 = D_3$, $H_2 = D_2 = D_4$로 두면, line bundle $\mathcal{O}(a, b)$는 divisor $D = a D_3 + b D_4$ ($a, b \in \mathbb{Z}$)에 대응한다. (Linear equivalence로 $D_1 \sim D_3$, $D_2 \sim D_4$이므로 이 한 표현이 일반적인 bidegree를 모두 준다. 우리의 부호 규약 $P_D=\{m\mid \langle m,v_\rho\rangle\ge -a_\rho\}$에서 이 표현이 아래의 표준 polytope $[0,a]\times[0,b]$를 준다.)

$a, b \ge 0$인 경우, $D$의 polytope은

$$P_D = \{(m_1, m_2) \in M_\mathbb{R} \mid m_1 \ge 0,\ m_1 \le a,\ m_2 \ge 0,\ m_2 \le b\} = [0, a] \times [0, b]$$

인 직사각형이다. 이 divisor는 nef이므로 (각 인자에서 $\psi$가 convex) 정리 5에 의해 $H^i = 0$ ($i > 0$)이고, 명제 1에 의해

$$\dim H^0(\mathbb{P}^1 \times \mathbb{P}^1, \mathcal{O}(a, b)) = \#([0,a]\times[0,b] \cap \mathbb{Z}^2) = (a + 1)(b + 1)$$

이다. 이는 Künneth 공식 $H^0(\mathcal{O}(a, b)) = H^0(\mathbb{P}^1, \mathcal{O}(a)) \otimes H^0(\mathbb{P}^1, \mathcal{O}(b))$과 $\dim H^0(\mathbb{P}^1, \mathcal{O}(d)) = d + 1$ ($d \ge 0$)로부터 얻는 $(a+1)(b+1)$과 일치한다.

부호가 섞인 경우, 가령 $a \ge 0$이고 $b \le -2$를 보자. 이 때 $D = a D_3 + b D_4$는 nef가 아니므로 정리 3을 직접 쓴다. 각 weight $m = (m_1, m_2)$에서 $V_{D, m}$은 ray 조건 $\langle m, v_\rho \rangle < -a_\rho$로 결정되는데, $\rho_1, \rho_3$ 방향($m_1$ 성분)에서는 $0 \le m_1 \le a$가 가능하여 위상에 기여하지 않고, $\rho_2, \rho_4$ 방향($m_2$ 성분)에서는 $m_2 > b$이면서 $m_2 < 0$인 두 조건이 동시에 만족되어 마주보는 두 ray $v_2, v_4$가 모두 $V_{D, m}$에 들어간다. 이 두 점 $\{v_2, v_4\} = \{(0,1), (0,-1)\}$은 cone을 이루지 못하므로 $V_{D, m}$이 두 점의 disjoint union, 즉 $S^0$과 homotopy 동치가 되어 $\widetilde{H}^0(V_{D, m}; \mathbb{C}) = \mathbb{C}$이고 나머지 reduced cohomology는 $0$이다. $b < m_2 < 0$이지만 $m_1 < 0$이거나 $m_1 > a$이면 $v_1$과 $v_3$ 중 정확히 하나도 $V_{D,m}$에 들어가고, $V_{D,m}$은 이 점을 거쳐 $v_2$와 $v_4$를 잇는 꺾은선이므로 contractible하다. $m_2 \ge 0$이거나 $m_2 \le b$이면 $v_2$와 $v_4$ 중 하나만 들어가므로 $V_{D,m}$은 한 점이거나 선분이다. 따라서 $H^1$에만 기여하며, 그러한 $m$의 개수는 $0 \le m_1 \le a$인 $a + 1$개의 $m_1$과 $b < m_2 < 0$인 $-b - 1$개의 $m_2$를 곱한

$$\dim H^1(\mathbb{P}^1 \times \mathbb{P}^1, \mathcal{O}(a, b)) = (a + 1)(-b - 1)$$

이다. 이것은 Künneth $H^1(\mathcal{O}(a,b)) = H^0(\mathbb{P}^1, \mathcal{O}(a)) \otimes H^1(\mathbb{P}^1, \mathcal{O}(b))$과 $\dim H^1(\mathbb{P}^1, \mathcal{O}(b)) = -b - 1$ ($b \le -2$)로부터 얻는 값과 일치한다. $a, b$가 모두 $\le -2$인 경우에는 네 ray 전체가 $V_{D, m}$에 들어가 boundary가 $S^1$과 homotopy 동치가 되어 $\widetilde{H}^1 = \mathbb{C}$을 주고, 이는 $H^2(\mathcal{O}(a,b))$를 채운다. 이렇게 $\mathbb{P}^1 \times \mathbb{P}^1$의 모든 line bundle cohomology가 fan의 격자점 셈으로 환원된다.
:::

이 두 예시는 정리 3의 조합론적 기술이 고전적인 Bott 공식과 Künneth 분해를 모두 fan의 데이터로부터 재현함을 보여 준다. 핵심은 cohomology가 항상 character lattice $M$으로 graded되고, 각 weight의 기여가 $N_\mathbb{R}$ 안의 한 도형 $V_{D, m}$의 reduced cohomology라는 단일 원리로 통제된다는 점이다. Nef divisor에서는 이 도형들이 모두 자명해져 Demazure vanishing이 성립하고, 그 특수경우로 complete toric variety의 structure sheaf가 acyclic해진다.

---

**참고문헌**

**[Ful]** W. Fulton, *Introduction to Toric Varieties*, Annals of Mathematics Studies, Princeton University Press, 1993.  
**[CLS]** D. Cox, J. Little, H. Schenck, *Toric Varieties*, Graduate Studies in Mathematics, American Mathematical Society, 2011.  
**[Dem]** M. Demazure, *Sous-groupes algébriques de rang maximum du groupe de Cremona*, Ann. Sci. École Norm. Sup. **3** (1970), 507–588.  
**[Mus]** M. Mustaţă, *Vanishing theorems on toric varieties*, Tohoku Math. J. **54** (2002), 451–470.
