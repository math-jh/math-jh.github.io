---
title: "Reflexive Polytope과 Batyrev Mirror"
description: "Reflexive polytope과 그 dual을 정의하고 Batyrev mirror construction으로 mirror pair를 만드는 원리를 설명한다. 구체적 계산 예제도 다룬다."
excerpt: "쌍대성으로부터 얻는 Batyrev mirror symmetry"

categories: [Math / Mirror Symmetry]
permalink: /ko/math/mirror_symmetry/toric_geometry_batyrev
sidebar: 
    nav: "mirror_symmetry-ko"

date: 2025-01-03
weight: 2

published: false
---

[\[토릭 기하학\] §토릭 다양체의 정의, ⁋명제 8](/ko/math/toric_geometry/toric_varieties#prop8){: data-lid="xvplm" }에서 살펴 보았듯이, full-dimensional lattice polytope $P$의 normal fan $\Sigma_P$로부터 projective toric variety $X_{\Sigma_P}$를 구성할 수 있다. Batyrev는 이러한 toric variety의 특별한 경우, 즉 reflexive polytope이라는 조건 아래에서 두 개의 dual polytope으로부터 자연스럽게 mirror pair가 생겨남을 보였다. 본 글에서는 reflexive polytope과 그 dual의 정의를 소개하고, Batyrev mirror construction의 정수를 설명한다. 마지막으로 $\mathbb{P}^2$ 예제를 통해 이 construction이 실제로 어떻게 작동하는지를 구체적으로 계산한다.

Reflexive polytope의 정의와 기본 성질은 [\[토릭 기하학\] §파노 다양체, ⁋정의 1](/ko/math/toric_geometry/reflexive_polytope_fano#def1){: data-lid="mogna" }에서 자세히 다루었으므로, 여기서는 그 결과를 바탕으로 Batyrev mirror construction을 설명한다. 핵심 사실은 reflexive polytope $\Delta \subseteq M_{\mathbb{R}}$와 그 dual $\Delta^\circ \subseteq N_{\mathbb{R}}$가 서로 쌍대 관계를 이루며, 그 normal fan으로부터 정의되는 toric variety $X_\Delta$, $X_{\Delta^\circ}$가 각각 Gorenstein Fano variety가 된다는 것이다.

## Batyrev mirror construction

Reflexive polytope $\Delta \subseteq M_{\mathbb{R}}$로부터 toric variety $X_\Delta = X_{\Sigma_\Delta}$가 Gorenstein Fano variety로 정의된다 ([\[토릭 기하학\] §파노 다양체, ⁋명제 4](/ko/math/toric_geometry/reflexive_polytope_fano#prop4){: data-lid="1cw4w" }). 그 anticanonical divisor $-K_{X_\Delta}$의 global section은 $\Delta$의 lattice points $\Delta \cap M$에 의해 indexing된다 ([\[토릭 기하학\] §파노 다양체, ⁋명제 5](/ko/math/toric_geometry/reflexive_polytope_fano#prop5){: data-lid="qafwp" }).

::: 정의 1
Reflexive polytope $\Delta \subseteq M_{\mathbb{R}}$에 대하여, $\Delta$의 lattice points $\Delta \cap M = \{m_0, \ldots, m_s\}$를 이용하여 다음의 *general anticanonical section*을 정의한다.

$$f_\Delta(\x) = \sum_{i=0}^{s} c_i \x^{m_i} \in \mathbb{C}[M]$$

여기서 $c_i \in \mathbb{C}$는 일반적인 계수이고, $\x^{m_i}$는 character $\chi^{m_i} : T_N \rightarrow \mathbb{C}^\ast$에 해당하는 monomial이다. $f_\Delta = 0$으로 정의되는 $T_N$의 부분다양체를 ambient $X_\Delta$ 안으로 취한 closure를 $Y_\Delta$라 하면, 일반적인 $c_i$에 대해 $Y_\Delta$는 canonical Gorenstein singularity만을 갖고 canonical divisor가 trivial한 *Calabi-Yau variety<sub>칼라비-야우 다양체</sub>*가 된다 ([Bat]).
:::

여기서 normal Gorenstein variety가 *canonical singularity*만을 갖는다는 것은, 임의의 resolution의 discrepancy $a_i$가 모두 $0$ 이상인 것이다. ([\[토릭 기하학\] §파노 다양체, ⁋정의 8](/ko/math/toric_geometry/reflexive_polytope_fano#def8){: data-lid="8ml35" } 앞의 논의)

Batyrev의 핵심 관찰은 다음과 같다. $\Delta$가 reflexive이면 $\Delta^\circ$ 또한 reflexive이므로, 동일한 construction을 $\Delta^\circ$에 대해 반복하여 mirror Calabi-Yau $Y_{\Delta^\circ}$를 얻는다. 즉 $\Delta^\circ$의 lattice points로부터 toric variety $X_{\Delta^\circ}$ 위의 anticanonical section을 정의하고, 그 zero locus를 취한다.

$Y_\Delta$는 일반적으로 singular하므로 그 Hodge number를 다음과 같이 보정한다. Algebraic variety $Z$에 대하여

$$E(Z;u,v)=\sum_{p,q}\sum_k(-1)^kh^{p,q}\bigl(H^k_c(Z;\mathbb{C})\bigr)u^pv^q$$

이라 하자. 여기서 $h^{p,q}$는 $H^k_c(Z;\mathbb{C})$의 mixed Hodge structure가 주는 것으로, $Z$가 smooth projective라면 $E(Z;u,v)=\sum_{p,q}(-1)^{p+q}h^{p,q}(Z)u^pv^q$이다. 이제 canonical Gorenstein singularity만을 갖는 projective variety $Y$와, exceptional divisor $D_i$들의 합집합이 simple normal crossing divisor인 resolution $\pi:Z\rightarrow Y$를 택하고 $K_Z=\pi^\ast K_Y+\sum_{i\in I}a_iD_i$라 하자. Subset $J\subseteq I$에 대하여 $D_J^\circ=\bigcap_{j\in J}D_j\setminus\bigcup_{i\not\in J}D_i$라 하면 ($D_\emptyset^\circ=Z\setminus\bigcup_iD_i$), 다음의 식

$$E_{\mathrm{st}}(Y;u,v)=\sum_{J\subseteq I}E(D_J^\circ;u,v)\prod_{j\in J}\frac{uv-1}{(uv)^{a_j+1}-1}$$

은 $\pi$의 선택에 의존하지 않는다는 것이 알려져 있다. 만일 이 식이 polynomial이라면, $u^pv^q$의 계수에 $(-1)^{p+q}$를 곱한 것을 $Y$의 *stringy Hodge number*라 부르고 $h^{p,q}_{\mathrm{st}}(Y)$로 적는다. $Y_\Delta$의 경우 이 식은 항상 polynomial이다. 특히 $\pi$가 crepant라면 ([\[토릭 기하학\] §파노 다양체, ⁋정의 8](/ko/math/toric_geometry/reflexive_polytope_fano#def8){: data-lid="9w3tc" }) 모든 $a_j$가 $0$이어서 위의 식은 $\sum_JE(D_J^\circ;u,v)=E(Z;u,v)$가 되므로, $h^{p,q}_{\mathrm{st}}(Y)=h^{p,q}(Z)$이다.

::: 명제 2 (Batyrev mirror symmetry)
$\dim X_\Delta = n \ge 4$이고 $\Delta$가 reflexive polytope라 하자. $\Delta$와 그 dual $\Delta^\circ$로부터 얻어지는 Calabi-Yau pair $(Y_\Delta, Y_{\Delta^\circ})$의 *stringy* Hodge number는 다음 mirror symmetry를 만족한다:

$$h^{1,1}_{\mathrm{st}}(Y_\Delta) = h^{n-2,1}_{\mathrm{st}}(Y_{\Delta^\circ}), \qquad h^{n-2,1}_{\mathrm{st}}(Y_\Delta) = h^{1,1}_{\mathrm{st}}(Y_{\Delta^\circ}).$$

(Batyrev–Borisov 형태에서는 일반 $h^{p,q}_{\mathrm{st}}(Y_\Delta) = h^{n-1-p,q}_{\mathrm{st}}(Y_{\Delta^\circ})$로 확장됨.)
:::

::: 증명
Face $\Theta$ 위의 lattice points 개수를 $l(\Theta)$, relative interior lattice points 개수를 $l^\ast(\Theta)$라 표기하자. 또 $\Delta$의 proper face $\Theta$에 대하여

$$\Theta^\circ = \{v \in \Delta^\circ \mid \langle u, v \rangle = -1 \text{ for all } u \in \Theta\}$$

를 $\Theta$의 dual face라 하면, $\Theta \mapsto \Theta^\circ$는 $\Delta$의 proper face들과 $\Delta^\circ$의 proper face들 사이의 일대일 대응이고 $\dim \Theta + \dim \Theta^\circ = n - 1$이다. Batyrev는 toric variety의 조합론적 성질을 이용하여 stringy Hodge number를 lattice point count로 직접 표현하였으며, 우리는 그 결과인 다음의 두 식을 증명 없이 받아들인다.

$$h^{1,1}_{\mathrm{st}}(Y_\Delta) = l(\Delta^\circ) - 1 - n - \sum_{\operatorname{codim} \Theta^\circ = 1} l^\ast(\Theta^\circ) + \sum_{\operatorname{codim} \Theta^\circ = 2} l^\ast(\Theta^\circ) l^\ast(\Theta),$$

$$h^{n-2,1}_{\mathrm{st}}(Y_\Delta) = l(\Delta) - 1 - n - \sum_{\operatorname{codim} \Theta = 1} l^\ast(\Theta) + \sum_{\operatorname{codim} \Theta = 2} l^\ast(\Theta) l^\ast(\Theta^\circ).$$

$\Delta$와 $\Delta^\circ$의 역할을 바꾸면 두 식이 정확히 서로 swap되므로, 위 mirror symmetry가 따라온다. ([Bat], [CK, Theorem 4.1.5])
:::

위의 두 식의 각 항은 다음과 같은 의미를 갖는다. $\Delta^\circ$의 boundary 위의 lattice point들을 모두 ray로 추가하여 얻는 $X_\Delta$의 crepant partial resolution을 생각하면, $h^{1,1}_{\mathrm{st}}(Y_\Delta)$의 식은 그 안에서 $Y_\Delta$의 proper transform이 갖는 divisor class를 센 것이다. $\Delta^\circ$의 $0$이 아닌 lattice point $l(\Delta^\circ)-1$개가 각각 toric divisor를 주고, 이들 사이의 linear relation이 $n$개 있다. Facet $\Theta^\circ$의 relative interior에 속한 lattice point의 divisor는 $X_\Delta$의 torus fixed point로 옮겨지는데, 일반적인 $Y_\Delta$는 이 점을 지나지 않으므로 이들은 제외한다. 한편 $\operatorname{codim}\Theta^\circ=2$이면 $\Theta$는 edge이고, $Y_\Delta$는 $\Theta$에 대응하는 $1$차원 torus orbit과 $l^\ast(\Theta)+1$개의 점에서 만난다. 따라서 $\Theta^\circ$의 relative interior에 속한 lattice point의 divisor는 proper transform 위에서 $l^\ast(\Theta)+1$개의 component로 나뉘고, 마지막 항은 이 때 늘어난 개수이다.

$h^{n-2,1}_{\mathrm{st}}(Y_\Delta)$의 식은 $Y_\Delta$의 deformation을 센 것이다. $f_\Delta$의 계수는 $l(\Delta)$개이고, 여기에서 $f_\Delta$의 상수배에 해당하는 $1$과 torus $T_N$의 작용에 해당하는 $n$을 뺀다. 각 facet $\Theta$의 relative interior에 속한 lattice point들은 $X_\Delta$의 automorphism group에서 torus 이외의 방향을 주므로 이들도 제외한다. 마지막 항은 $f_\Delta$의 계수를 바꾸는 것으로 나타나지 않는 deformation의 개수이다.

$n = 4$이면 $Y_\Delta$는 crepant resolution $\hat{Y}_\Delta$를 갖고, 따라서 $Y_\Delta$의 stringy Hodge number는 $\hat{Y}_\Delta$의 보통의 Hodge number와 같다. 이를 보기 위해 $\Delta^\circ$의 boundary를 그 위의 lattice point를 모두 꼭짓점으로 갖는 simplex들로 나누어 $X_\Delta$의 crepant partial resolution을 얻자. (이 분할은 결과가 projective이도록 택할 수 있다.) 각 facet 위에서 lattice point들은 원점으로부터의 lattice distance가 $1$인 hyperplane 위에 있고, 꼭짓점 이외의 lattice point를 갖지 않는 lattice 삼각형은 자신이 놓인 평면의 affine lattice를 생성하므로, 차원이 $3$ 이하인 cone은 모두 smooth이다. 따라서 이 partial resolution은 유한 개의 torus fixed point에서만 singular할 수 있다. 그런데 $f_\Delta$가 정의하는 linear system은 base point free이므로 일반적인 member는 이 점들을 지나지 않고, Bertini 정리에 의해 그 바깥에서 smooth이다. 이것이 $\hat{Y}_\Delta$이다. 반면 $n \ge 5$이면 crepant resolution이 존재하지 않을 수 있다. 가령 $\mathbb{P}(1,1,1,1,2,2)$ 안의 일반적인 degree $8$ hypersurface는 singular locus $\mathbb{P}(2,2)$와 만나는 네 점에서 $\mathbb{C}^4/\{\pm 1\}$과 같은 singularity를 갖는다. 여기서 $\mathbb{P}(1,1,1,1,2,2)$는 $\mathbb{C}^6\setminus\{0\}$을 weight가 $(1,1,1,1,2,2)$인 $\mathbb{C}^\ast$-action으로 나눈 weighted projective space이다. 이 singularity는 원점을 blowup하여 얻어지는, exceptional divisor가 $\mathbb{P}^3$이고 discrepancy가 $1$인 resolution을 가지므로 exceptional divisor의 discrepancy가 항상 양수이다. 한편 $\mathbb{C}^4/\{\pm1\}$ 위의 임의의 Weil divisor는 그 두 배가 Cartier이므로 ($\mathbb{Q}$-factorial), 임의의 resolution의 exceptional locus는 divisor이다. 따라서 이 variety는 crepant resolution을 갖지 않는다.

## $\mathbb{P}^2$ 예제

이제 $\mathbb{P}^2$를 toric variety로서 구체적으로 분석하고, 이로부터 reflexive polytope과 그 dual을 계산한다.

::: 예시 3
$\mathbb{P}^2$는 lattice $N = \mathbb{Z}^2$에서 다음의 세 ray

$$v_1 = (1,0), \qquad v_2 = (0,1), \qquad v_3 = (-1,-1)$$

로 생성되는 fan $\Sigma$에 의해 정의되는 toric variety이다. Maximal cone들은

$$\sigma_1 = \operatorname{Cone}(v_2, v_3), \qquad \sigma_2 = \operatorname{Cone}(v_1, v_3), \qquad \sigma_3 = \operatorname{Cone}(v_1, v_2)$$

이며, 각각 $\mathbb{C}^2$에 해당하는 affine chart를 준다. 이들은 $\mathbb{P}^2$의 표준적인 좌표차트 $U_i = \{[x_0:x_1:x_2] \mid x_i \neq 0\}$와 일치한다.
:::

$N_{\mathbb{R}}$에서 $\Sigma$의 ray generator들의 convex hull을 $\Delta^\circ = \operatorname{Conv}\{(1,0), (0,1), (-1,-1)\}$라 하자. $\Sigma$의 cone들은 원점에서 $\Delta^\circ$의 proper face들 위로 세운 cone들이며, 아래에서 보듯 $\Sigma$는 $\Delta^\circ$의 dual polytope $\Delta$의 normal fan이다. 먼저 $\Delta^\circ$의 각 face에 대응하는 inner normal 벡터를 계산하면 다음과 같다.

Facet $\Theta_1 = \operatorname{Conv}\{(0,1), (-1,-1)\}$를 생각하자. 이 edge를 포함하는 직선은 $y = 2x + 1$, 즉 $2x - y = -1$이다. 임의의 $(x,y) \in \Delta^\circ$에 대해 $2x - y \ge -1$를 확인할 수 있는데, $(1,0)$에서 $2 > -1$이고 $(0,1), (-1,-1)$에서는 등호가 성립한다. 따라서 $\langle (2,-1), (x,y) \rangle = 2x - y = -1$이 되며, 정수 벡터 $(2,-1) \in M$에 의해 $\Theta_1$가 정의된다.

Facet $\Theta_2 = \operatorname{Conv}\{(1,0), (-1,-1)\}$는 직선 $x - 2y = 1$ 위에 있다. 정수 벡터 $(-1, 2) \in M$에 대해 $\langle (-1, 2), (x,y) \rangle = -x + 2y = -1$이 되며, $\Delta^\circ$의 interior인 원점에서는 $0 > -1$이므로 이것이 inner normal direction임을 확인할 수 있다. 남은 점 $(0,1)$에 대해서는 $\langle (-1,2), (0,1) \rangle = 2 > -1$이므로 $(-1,2)$는 올바른 inner normal 벡터이다.

Facet $\Theta_3 = \operatorname{Conv}\{(1,0), (0,1)\}$는 직선 $x + y = 1$ 위에 있다. 정수 벡터 $(-1,-1) \in M$에 대해 $\langle (-1,-1), (x,y) \rangle = -x-y = -1$이 되어 역시 reflexive 조건을 만족한다.

원점 $(0,0)$은 $\Delta^\circ$의 interior에 있으므로, 위의 계산에 의해 $\Delta^\circ$는 reflexive polytope임을 확인할 수 있다. 이제 dual polytope $\Delta$를 계산한다.

$$\Delta = \{u \in M_{\mathbb{R}} \mid \langle u, v \rangle \ge -1 \text{ for all } v \in \Delta^\circ\}$$

각 꼭짓점 $v \in \Delta^\circ$에 대해 $\langle u, v \rangle \ge -1$를 적용하면:
- $v = (1,0)$: $u_1 \ge -1$
- $v = (0,1)$: $u_2 \ge -1$
- $v = (-1,-1)$: $-u_1 - u_2 \ge -1$, 즉 $u_1 + u_2 \le 1$

따라서 $\Delta$는 다음 부등식 시스템으로 정의된다.

$$\Delta = \{(u_1, u_2) \in M_{\mathbb{R}} \mid u_1 \ge -1, \quad u_2 \ge -1, \quad u_1 + u_2 \le 1\}$$

$\Delta$의 꼭짓점은 이들 직선의 교점들이므로 $(-1,-1), (2,-1), (-1,2)$이다. $\Delta$ 위의 lattice points를 세면:

- $u_1 = -1$: $u_2 = -1, 0, 1, 2$ (4점)
- $u_1 = 0$: $u_2 = -1, 0, 1$ (3점)
- $u_1 = 1$: $u_2 = -1, 0$ (2점)
- $u_1 = 2$: $u_2 = -1$ (1점)

따라서 $l(\Delta) = 10$이다. 한편 $\Delta^\circ$의 lattice points는 꼭짓점 $(1,0), (0,1), (-1,-1)$과 원점 $(0,0)$뿐이므로 $l(\Delta^\circ) = 4$이다.

{% diagram Math/Mirror_Symmetry/Toric_Geometry_and_Batyrev_Mirror-1.svg width="32.70em" alt="reflexive polytope Δ°⊆N_R(lattice point 4개)와 그 dual polytope Δ⊆M_R(lattice point 10개). Δ°의 세 facet의 inner normal이 Δ의 세 꼭짓점이다" %}

$\Delta$의 facets는 $u_1 = -1$, $u_2 = -1$, $u_1 + u_2 = 1$이며, 이들의 primitive inner normal 벡터들은 각각 $(1,0), (0,1), (-1,-1)$이다. 따라서 $\Delta$의 normal fan은 ray generator들이 $(1,0), (0,1), (-1,-1)$인 fan으로, 이는 $\mathbb{P}^2$의 standard fan이다. 즉 ambient $X_\Delta \cong \mathbb{P}^2$. 반면 $\Delta^\circ$의 normal fan을 계산하면 ray들이 $(2,-1), (-1,2), (-1,-1)$이 되어 ($\mathbb{P}^2$의 fan과 lattice-isomorphic이 아니며, 인접 두 ray의 determinant가 $\pm 3$이다), $X_{\Delta^\circ}$는 세 점에 $\mathbb{Z}/3$ singular point를 갖는 singular Gorenstein Fano surface가 된다. ([\[토릭 기하학\] §파노 다양체, ⁋예시 6](/ko/math/toric_geometry/reflexive_polytope_fano#ex6){: data-lid="5n4ul" }에서 같은 reflexive pair를 다룬다.)

$n=2$인 경우 anticanonical hypersurface $Y_\Delta \subseteq X_\Delta = \mathbb{P}^2$는 일반적으로 차원 $1$의 smooth genus-$1$ curve (elliptic curve)가 된다 (anticanonical class $-K_{\mathbb{P}^2} = \mathcal{O}(3)$의 generic section은 cubic curve이며 generic이면 smooth). Mirror 측 $Y_{\Delta^\circ}$도 일반적으로 $X_{\Delta^\circ}$의 세 singular point를 지나지 않으므로 smooth genus-$1$ curve가 된다. 1차원 Calabi-Yau에서 mirror symmetry는 $g(Y_\Delta) = g(Y_{\Delta^\circ}) = 1$로 trivial하게 표현되며, 본격적인 Batyrev mirror symmetry는 $n \ge 4$인 경우 (CY 3-fold 이상)에 들어가서야 nontrivial한 의미를 가진다. 명제 2의 lattice point 공식 또한 $n \ge 4$에서만 실제 Hodge number를 계산한다. 실제로 $n=2$에 그대로 대입하면 $\Delta^\circ$의 edge에는 interior lattice point가 없고 $\Delta$의 각 edge에는 두 개씩 있으므로 $h^{1,1}$ 쪽 식은 $4 - 1 - 2 - 0 + 3 \cdot 1 \cdot 2 = 7$을 주는데, 이는 elliptic curve의 $h^{1,1} = 1$과 어긋난다. 두 식이 $\Delta \leftrightarrow \Delta^\circ$ 아래에서 서로 swap된다는 형식적 항등식만은 차원과 무관하게 성립한다.

---

**참고문헌**

**[Bat]** V. V. Batyrev, *Dual polyhedra and mirror symmetry for Calabi-Yau hypersurfaces in toric varieties*, J. Algebraic Geom. **3** (1994), 493--545.  
**[CK]** D. A. Cox, S. Katz, *Mirror symmetry and algebraic geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[CLS]** D. Cox, J. Little, H. Schenck, *Toric Varieties*, Graduate Studies in Mathematics **124**, AMS, 2011.  
**[Ful]** W. Fulton, *Introduction to Toric Varieties*, Annals of Mathematics Studies **131**, Princeton University Press, 1993.
