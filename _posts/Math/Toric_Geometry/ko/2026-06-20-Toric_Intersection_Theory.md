---
title: "토릭 다양체의 교차 이론"
description: "매끄러운 완비 토릭 다양체의 Chow 환을 팬의 조합론으로 기술한다. Linear relation과 Stanley-Reisner relation, polytope을 통한 교차수 계산을 다룬다."
excerpt: "Fan의 조합론으로 읽어내는 매끄러운 완비 토릭 다양체의 Chow 환과 교차수"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/toric_intersection_theory

sidebar:
    nav: "toric_geometry-ko"

date: 2026-06-20
weight: 7

published: false
---

[\[대수다양체\] §교차곱, ⁋정의 7](/ko/math/algebraic_varieties/intersection_product#def7){: data-lid="9ts2c" }에서 우리는 smooth variety $X$의 Chow group들 $A^\ast(X) = \bigoplus_k A^k(X)$이 intersection product에 의해 graded ring을 이룸을 보았고, 이를 Chow ring이라 불렀다. 일반적인 variety에서 Chow ring을 명시적으로 계산하는 일은 대단히 어렵지만, toric variety의 경우 모든 것이 fan $\Sigma$의 조합론으로 환원된다. 이번 글의 목표는 smooth complete toric variety $X_\Sigma$에 대해 그 Chow ring을 fan의 데이터로 완전히 기술하고, torus-invariant divisor들의 intersection number를 cone과 polytope으로부터 직접 읽어내는 방법을 정리하는 것이다.

이하에서 $N \cong \mathbb{Z}^n$은 rank $n$의 lattice, $M = \Hom_\mathbb{Z}(N, \mathbb{Z})$는 그 dual lattice이며, $\Sigma$는 $N_\mathbb{R}$ 위의 fan으로 그것이 정의하는 toric variety $X_\Sigma$가 smooth complete라고 가정한다. $\Sigma(d)$로 $\Sigma$의 $d$차원 cone들의 모임을, $\Sigma(1)$로 ray들의 모임을 적으며, 각 $\rho \in \Sigma(1)$에 대해 $v_\rho \in N$은 그 primitive generator이다. $X_\Sigma$가 smooth이므로 ([§토릭 다양체의 정의, ⁋명제 11](/ko/math/toric_geometry/toric_varieties#prop11){: data-lid="u24k0" }) 모든 cone $\sigma \in \Sigma$의 generator들은 lattice $N$의 $\mathbb{Z}$-basis의 일부를 이룬다 ([§아핀 토릭 다양체, ⁋정의 8](/ko/math/toric_geometry/affine_toric_varieties#def8){: data-lid="hl2k8" }). Intersection product와 cycle class map은 projective가 아닌 smooth complete variety에서도 같은 성질을 가지고 정의되므로, $X_\Sigma$가 projective라고 가정하지는 않는다.

## Cone과 orbit closure의 대응

[§토릭 다양체의 정의, ⁋명제 5](/ko/math/toric_geometry/toric_varieties#prop5){: data-lid="d0kh4" } 직후에 보았듯, $X_\Sigma$의 $T_N$-action에 의한 orbit들은 fan의 cone들과 일대일 대응한다. 구체적으로 $d$차원 cone $\sigma \in \Sigma(d)$에 대응하는 orbit $O(\sigma)$는 차원 $n - d$의 torus $(\mathbb{C}^\ast)^{n-d}$와 isomorphic하다. Chow ring을 다루기 위해서는 이 orbit이 아니라 그 Zariski closure가 필요하다.

::: 정의 1
Cone $\sigma \in \Sigma$에 대해, orbit $O(\sigma)$의 Zariski closure를 *orbit closure* $V(\sigma)$라 적는다. 즉

$$V(\sigma) = \overline{O(\sigma)} \subseteq X_\Sigma$$

이다.
:::

$O(\sigma)$의 차원이 $n - d$이므로 $V(\sigma)$는 codimension $d$의 irreducible closed subvariety이며, 따라서 cycle class $[V(\sigma)] \in A^d(X_\Sigma)$을 정의한다 ([\[대수다양체\] §저우 군, ⁋정의 5](/ko/math/algebraic_varieties/chow_groups#def5){: data-lid="hdb42" }). 두 극단적인 경우가 익숙하다. $d = 0$일 때, 즉 $\sigma = \{0\}$일 때 $V(\{0\}) = X_\Sigma$ 전체이며 이는 $A^0(X_\Sigma)$의 fundamental class이다. $d = 1$일 때, 즉 ray $\rho \in \Sigma(1)$에 대해 $V(\rho)$는 codimension $1$의 irreducible subvariety, 즉 [§토러스 인자와 선다발, ⁋정의 1](/ko/math/toric_geometry/toric_divisors#def1){: data-lid="i6z3g" }의 torus-invariant prime divisor $D_\rho$와 정확히 일치한다. 우리는 이하에서 $V(\rho) = D_\rho$로 두고 이 두 표기를 자유로이 혼용한다.

반대편 극단으로, $X_\Sigma$가 complete이고 $\sigma$가 maximal cone, 즉 $\dim \sigma = n$이면 $O(\sigma)$는 $0$차원 orbit, 즉 $T_N$의 fixed point이며 $V(\sigma)$는 그 한 점이다. 이는 $A^n(X_\Sigma)$의 class를 준다.

Orbit closure $V(\sigma)$ 자체도 toric variety의 구조를 갖는다. 더 정확히는, $\sigma$를 포함하는 cone들이 quotient lattice $N(\sigma) = N / (N \cap \mathbb{R}\sigma)$ 안에서 *star* $\operatorname{Star}(\sigma)$라 불리는 fan을 이루고, $V(\sigma)$는 이 fan이 정의하는 toric variety와 isomorphic이다. 이 사실은 orbit closure 사이의 교차를 다시 더 작은 toric variety 위의 문제로 환원해 주며, 아래 intersection number 계산의 바탕이 된다.

## Linear relation과 Stanley-Reisner relation

이제 우리는 ray들이 주는 divisor class $[D_\rho] \in A^1(X_\Sigma)$들이 Chow ring 전체를 generate한다는 사실과, 그들 사이에 성립하는 관계를 기술한다. 두 종류의 관계가 있다. 하나는 [§토러스 인자와 선다발, ⁋명제 3](/ko/math/toric_geometry/toric_divisors#prop3){: data-lid="7sq6d" }의 character divisor로부터 오는 *linear* relation이고, 다른 하나는 cone을 이루지 않는 ray들의 곱이 사라진다는 *Stanley-Reisner* relation이다.

먼저 linear relation을 본다. [§토러스 인자와 선다발, ⁋명제 3](/ko/math/toric_geometry/toric_divisors#prop3){: data-lid="qn2gf" }에 의해 임의의 $m \in M$에 대해 character $\rchi^m$의 divisor는

$$\divisor(\rchi^m) = \sum_{\rho \in \Sigma(1)} \langle m, v_\rho \rangle D_\rho$$

이며, 이는 principal divisor이므로 $A^1(X_\Sigma) \cong \Cl(X_\Sigma)$ ([\[대수다양체\] §저우 군, ⁋명제 11](/ko/math/algebraic_varieties/chow_groups#prop11){: data-lid="0p6ve" }) 안에서 $0$이 된다. 따라서 각 $m \in M$은 divisor class 사이의 선형 관계

$$\sum_{\rho \in \Sigma(1)} \langle m, v_\rho \rangle [D_\rho] = 0$$

을 준다. $M$이 $\{e_1^\ast, \ldots, e_n^\ast\}$로 generate되므로 $n$개의 독립적인 관계가 얻어진다.

다음으로 Stanley-Reisner relation을 본다. 이는 본질적으로 ray들의 곱 $D_{\rho_1} \cdots D_{\rho_k}$가 그 ray들이 함께 하나의 cone을 이룰 때만 비자명하다는 사실이다.

::: 명제 2
서로 다른 ray들 $\rho_1, \ldots, \rho_k \in \Sigma(1)$에 대해 다음이 성립한다.

1. 만일 $\rho_1, \ldots, \rho_k$가 함께 하나의 cone $\sigma = \rho_1 + \cdots + \rho_k \in \Sigma$를 이루면, $X_\Sigma$가 smooth라는 가정 하에 $A^\ast(X_\Sigma)$ 안에서

    $$[D_{\rho_1}] \cdots [D_{\rho_k}] = [V(\sigma)]$$

    이 성립한다.
2. 만일 $\rho_1, \ldots, \rho_k$가 $\Sigma$의 어떤 cone도 이루지 않으면

    $$[D_{\rho_1}] \cdots [D_{\rho_k}] = 0$$

    이다.
:::

::: 증명
먼저 $d$차원 cone $\tau \in \Sigma$와 $\tau$의 ray가 아닌 $\rho \in \Sigma(1)$에 대해 $[V(\tau)] \cdot [D_\rho]$를 계산한다. $\sigma \in \Sigma$의 차원을 $k$라 하면 $\sigma$는 smooth cone이므로 $U_\sigma \cong \mathbb{C}^k \times (\mathbb{C}^\ast)^{n-k}$이고 ([§아핀 토릭 다양체, ⁋명제 9](/ko/math/toric_geometry/affine_toric_varieties#prop9){: data-lid="badfv" }), $\sigma$의 face $\tau$에 대해 $O(\tau)$는 $\tau$의 ray들에 대응하는 좌표만 $0$이고 나머지 좌표는 모두 $0$이 아닌 곳이다. 따라서 $V(\tau) \cap U_\sigma$는 $\tau$의 ray들에 대응하는 좌표가 모두 $0$인 곳, 즉 $\tau$를 포함하는 $\sigma$의 face들에 대응하는 orbit들의 합집합이다. $\tau$가 $\sigma$의 face가 아니면 $O(\tau)$는 $U_\sigma$와 만나지 않고, $U_\sigma$가 열려 있으므로 $V(\tau) \cap U_\sigma = \emptyset$이다. 그러므로 $V(\tau)$는 $\tau$를 face로 갖는 cone들에 대응하는 orbit들의 합집합이고, $V(\tau) \cap D_\rho$는 $\tau$와 $\rho$를 모두 face로 갖는 cone들에 대응하는 orbit들의 합집합이다. $X_\Sigma$가 smooth이므로 $\Sigma$의 각 cone은 simplicial이고, 따라서 그러한 cone은 $\tau + \rho$도 face로 갖는다.

만일 $\tau + \rho \in \Sigma$이면 이로부터 $V(\tau) \cap D_\rho = V(\tau + \rho)$이며, 이는 codimension $d + 1$의 irreducible subvariety이다. Affine chart $U_{\tau + \rho} \cong \mathbb{C}^{d+1} \times (\mathbb{C}^\ast)^{n-d-1}$ 위에서 $V(\tau)$는 $\tau$의 ray들에 대응하는 $d$개 좌표의 공통 zero locus로, $D_\rho$는 나머지 한 좌표의 zero locus로 나타나므로 이 둘은 transverse하게 만나고, intersection multiplicity는 $1$이다 ([\[대수다양체\] §교차곱, ⁋명제 4](/ko/math/algebraic_varieties/intersection_product#prop4){: data-lid="ljkdm" }). 따라서 $[V(\tau)] \cdot [D_\rho] = [V(\tau + \rho)]$이다. 반대로 $\tau + \rho \notin \Sigma$이면 $V(\tau) \cap D_\rho = \emptyset$이고, intersection product는 ([\[대수다양체\] §교차곱, ⁋명제 6](/ko/math/algebraic_varieties/intersection_product#prop6){: data-lid="0yzhw" }) 교집합의 component들 위의 합으로 주어지므로 $[V(\tau)] \cdot [D_\rho] = 0$이다.

(1) $\sigma = \rho_1 + \cdots + \rho_k \in \Sigma$이면 각 $j \le k$에 대해 $\rho_1 + \cdots + \rho_j$는 $\sigma$의 face이므로 $\Sigma$에 속한다. Chow ring의 associativity와 ([\[대수다양체\] §교차곱, ⁋명제 6](/ko/math/algebraic_varieties/intersection_product#prop6){: data-lid="wafgm" }) 위의 계산을 $\tau = \rho_1 + \cdots + \rho_{j-1}$, $\rho = \rho_j$에 차례로 적용하면

$$[D_{\rho_1}] \cdots [D_{\rho_k}] = [V(\sigma)]$$

을 얻는다.

(2) $\rho_1, \ldots, \rho_k$가 $\Sigma$의 어떤 cone도 이루지 않는다고 하고, $\rho_1 + \cdots + \rho_j \notin \Sigma$인 가장 작은 $j$를 택하자. 각 ray는 $\Sigma$에 속하므로 $j \ge 2$이고, $\tau = \rho_1 + \cdots + \rho_{j-1}$은 $\Sigma$에 속한다. 그럼 (1)과 위의 계산에 의해

$$[D_{\rho_1}] \cdots [D_{\rho_j}] = [V(\tau)] \cdot [D_{\rho_j}] = 0$$

이므로 전체 곱도 $0$이다.
:::

명제 2의 (2)가 *Stanley-Reisner relation*이다. Fan $\Sigma$의 set of rays $\Sigma(1)$ 위에서, 함께 하나의 cone을 이루는 ray들의 부분집합을 face라 부르면 $\Sigma$는 추상적인 simplicial complex의 구조를 가지며, cone을 이루지 않는 부분집합 $\{\rho_{i_1}, \ldots, \rho_{i_k}\}$을 *non-face*라 부른다. 명제 2의 (2)는 정확히 모든 non-face에 대응하는 monomial $\x_{\rho_{i_1}} \cdots \x_{\rho_{i_k}}$이 사라진다는 진술이다. 이 두 종류의 관계가 Chow ring을 완전히 결정한다는 것이 다음 절의 주제이다.

::: 참고 3
명제 2의 (1)에서 우리는 $X_\Sigma$의 smoothness를 본질적으로 사용했다. $X_\Sigma$가 smooth가 아니라 simplicial일 뿐인 일반적 경우에는 우변에 cone의 *multiplicity* $\mult(\sigma) = [N_\sigma : \mathbb{Z}v_{\rho_1} + \cdots + \mathbb{Z}v_{\rho_k}]$가 곱해져

$$[D_{\rho_1}] \cdots [D_{\rho_k}] = \frac{1}{\mult(\sigma)}\,[V(\sigma)], \qquad [V(\sigma)] = \mult(\sigma)\,[D_{\rho_1}] \cdots [D_{\rho_k}]$$

의 꼴로 나타난다 ([CLS] Lemma 12.5.2). 여기서 $N_\sigma = N \cap \mathbb{R}\sigma$는 $\sigma$가 span하는 부분공간 안의 lattice이다. Smooth cone은 그 generator가 $N_\sigma$의 basis를 이루어 $\mult(\sigma) = 1$이므로, 위 식은 명제 2의 (1)로 환원된다. Simplicial이지만 smooth가 아닌 경우 Chow group이 torsion을 가질 수 있어 위 식은 $A^\ast(X_\Sigma)_\mathbb{Q}$ 위에서만 성립한다.
:::

## Chow 환의 표현

이제 위의 관찰을 하나의 ring isomorphism으로 묶는다. 각 ray $\rho \in \Sigma(1)$에 변수 $\x_\rho$를 대응시킨 polynomial ring을 생각하면 (이는 [§Cox 구성과 GIT quotient, ⁋정의 7](/ko/math/toric_geometry/cox_construction#def7){: data-lid="1nj2r" }의 Cox ring과 같은 변수 집합이다), divisor class $[D_\rho]$들이 $\x_\rho$의 image가 되도록 하는 surjection을 만들 수 있고, 그 kernel이 정확히 linear relation과 Stanley-Reisner relation으로 generate된다.

::: 정의 4
Fan $\Sigma$에 대해 polynomial ring $\mathbb{Z}[\x_\rho \mid \rho \in \Sigma(1)]$ 안에서 다음 두 ideal을 정의한다.

1. *Stanley-Reisner ideal<sub>스탠리-라이스너 아이디얼</sub>* $\mathcal{I}_{SR}$은 $\Sigma$의 non-face들이 주는 monomial

    $$\x_{\rho_{i_1}} \cdots \x_{\rho_{i_k}}, \qquad \{\rho_{i_1}, \ldots, \rho_{i_k}\} \text{ does not span a cone of } \Sigma$$

    들이 생성하는 ideal이다.
2. *linear ideal<sub>선형 아이디얼</sub>* $\mathcal{J}_{\mathrm{lin}}$은 $m$이 $M$ 위를 움직일 때의 선형형식

    $$\sum_{\rho \in \Sigma(1)} \langle m, v_\rho \rangle\, \x_\rho, \qquad m \in M$$

    들이 생성하는 ideal이다.
:::

$\mathcal{I}_{SR}$은 모든 non-face에 대응하는 monomial을 다 모을 필요 없이, 그 중 *minimal*한 non-face들에 대응하는 monomial만 generator로 취하면 충분하다. $\mathcal{J}_{\mathrm{lin}}$은 $M$의 basis $e_1^\ast, \ldots, e_n^\ast$가 주는 $n$개의 선형형식으로 generate된다. 이 둘의 합을 quotient하면 Chow ring이 나온다.

::: 정리 5 (Chow ring의 조합론적 표현)
$X_\Sigma$가 smooth complete toric variety이면, $\x_\rho \mapsto [D_\rho]$로 정의되는 morphism은 graded ring의 isomorphism

$$A^\ast(X_\Sigma) \cong \mathbb{Z}[\x_\rho \mid \rho \in \Sigma(1)] / (\mathcal{I}_{SR} + \mathcal{J}_{\mathrm{lin}})$$

을 유도한다.
:::

::: 증명
표기를 위해 $R = \mathbb{Z}[\x_\rho \mid \rho \in \Sigma(1)]$이라 두자. $\x_\rho \mapsto [D_\rho]$는 ring homomorphism $\varphi: R \rightarrow A^\ast(X_\Sigma)$로 유일하게 확장된다. 우리는 $\varphi$가 surjective이고 $\ker \varphi = \mathcal{I}_{SR} + \mathcal{J}_{\mathrm{lin}}$임을 보인다.

$\varphi$가 $\mathcal{I}_{SR}$과 $\mathcal{J}_{\mathrm{lin}}$을 모두 $0$으로 보냄은 이미 보았다. 즉 $\mathcal{J}_{\mathrm{lin}}$의 generator는 $\varphi$ 하에서 $\sum_\rho \langle m, v_\rho\rangle [D_\rho] = [\divisor(\rchi^m)] = 0$이 되고 ([§토러스 인자와 선다발, ⁋명제 3](/ko/math/toric_geometry/toric_divisors#prop3){: data-lid="e854a" }), $\mathcal{I}_{SR}$의 generator는 명제 2의 (2)에 의해 $0$이 된다. 따라서 $\varphi$는 quotient ring $\overline{\varphi}: R/(\mathcal{I}_{SR} + \mathcal{J}_{\mathrm{lin}}) \rightarrow A^\ast(X_\Sigma)$로 factor된다.

다음으로 $\overline{\varphi}$의 surjectivity를 본다. $X_\Sigma$가 smooth이므로 Chow group은 orbit closure들로 generate된다. 구체적으로, complete toric variety에 대해 cycle class들 $\{[V(\sigma)] \mid \sigma \in \Sigma\}$이 $A^\ast(X_\Sigma)$를 $\mathbb{Z}$-module로서 generate한다. 이를 보기 위해 차원이 $k$ 이하인 orbit들의 합집합을 $X_k$라 하자. $X_k$는 $X_\Sigma$의 closed subset이고, $X_k \setminus X_{k-1}$은 $k$차원 orbit $O(\sigma) \cong (\mathbb{C}^\ast)^k$들의 disjoint union이다. $(\mathbb{C}^\ast)^k$는 $\mathbb{A}^k$의 open subset이므로 [\[대수다양체\] §저우 군, ⁋명제 8](/ko/math/algebraic_varieties/chow_groups#prop8){: data-lid="nl3n0" }과 $\mathbb{A}^k$의 Chow group의 계산으로부터 $A_\ast((\mathbb{C}^\ast)^k)$는 fundamental class로 generate되고, 이 class는 $[V(\sigma)]$의 restriction이다. 따라서 같은 명제를 $X_{k-1} \subseteq X_k$에 적용하면 $A_\ast(X_k)$는 $A_\ast(X_{k-1})$의 image와 $k$차원 orbit들의 $[V(\sigma)]$로 generate되고, $k$에 대한 귀납으로 원하는 결과를 얻는다. 각 $[V(\sigma)]$는 명제 2의 (1)에 의해 $\sigma$를 generate하는 ray들의 divisor 곱 $[D_{\rho_1}] \cdots [D_{\rho_k}]$로 표현되므로 $[D_\rho]$들의 monomial이며, 따라서 $\varphi$의 image에 속한다. 결국 $\overline{\varphi}$는 surjective이다.

마지막으로 injectivity를 본다. $Q = R/(\mathcal{I}_{SR} + \mathcal{J}_{\mathrm{lin}})$이라 하고 그 $k$차 성분을 $Q_k$라 하자. Field $\mathbb{K}$에 대해 $\mathbb{K}[\Sigma] = (R/\mathcal{I}_{SR}) \otimes \mathbb{K}$, $S = \operatorname{Sym}_\mathbb{K}(M \otimes \mathbb{K})$라 하고, $m \in M$이 $\sum_\rho \langle m, v_\rho \rangle \x_\rho$를 곱하는 것으로 작용하게 하여 $\mathbb{K}[\Sigma]$를 graded $S$-module로 보자. 그럼 $Q \otimes \mathbb{K} = \mathbb{K}[\Sigma] \otimes_S \mathbb{K}$이다. 우리는 먼저 $Q_k$가 free abelian group임을 보이고, 이어서 $Q_k \otimes \mathbb{Q}$의 $0$이 아닌 원소마다 곱이 $Q_n \otimes \mathbb{Q}$에서 $0$이 아닌 $Q_{n-k} \otimes \mathbb{Q}$의 원소가 있음을 보인다.

각 cone $\tau \in \Sigma$에 대해 $\mathbb{K}[\tau] = \mathbb{K}[\x_\rho \mid \rho \subseteq \tau]$를 $\rho \not\subseteq \tau$인 $\x_\rho$를 모두 $0$으로 둔 $\mathbb{K}[\Sigma]$의 quotient로 보자. 각 cone에 orientation을 주되 maximal cone에는 $N_\mathbb{R}$의 고정된 orientation을 주면, cone과 그 facet 사이의 restriction에 orientation이 정하는 부호를 붙여 graded $S$-module의 complex

$$0 \rightarrow \mathbb{K}[\Sigma] \rightarrow \bigoplus_{\sigma \in \Sigma(n)} \mathbb{K}[\sigma] \rightarrow \bigoplus_{\tau \in \Sigma(n-1)} \mathbb{K}[\tau] \rightarrow \cdots \rightarrow \bigoplus_{\tau \in \Sigma(0)} \mathbb{K}[\tau] \rightarrow 0 \tag{1}$$

을 얻는다. 이 complex는 exact이다. 모든 map이 monomial을 monomial의 $\pm 1$배들의 합으로 보내므로 monomial마다 확인하면 된다. $\mathbb{K}[\Sigma]$에서 $0$이 아닌 monomial에 나타나는 변수들의 ray는 한 cone $\sigma \in \Sigma$를 생성하고, 이 monomial은 $\sigma \subseteq \tau$인 $\mathbb{K}[\tau]$들에만 나타난다. $\sigma$의 relative interior의 점에서 임의의 방향으로 조금 움직인 점은 $\sigma$를 포함하는 cone에 속하므로 $\operatorname{Star}(\sigma)$는 complete simplicial fan이고, $\tau \supsetneq \sigma$인 cone들은 $r = n - \dim \sigma$일 때 구면 $S^{r-1}$의 triangulation을 이룬다. 따라서 (1)에서 이 monomial이 이루는 부분은, $\tau = \sigma$인 항을 augmentation으로 갖는 $S^{r-1}$의 augmented simplicial chain complex의 왼쪽 끝에 $\mathbb{K}$를 붙인 것이다. $S^{r-1}$의 reduced homology는 $r-1$차에서만 $0$이 아니며 이는 모든 $(r-1)$-simplex를 같은 orientation으로 더한 fundamental class로 생성되고, 왼쪽 끝의 $\mathbb{K}$는 이 class로 옮겨지므로 이 부분은 exact이다. ($r = 0$이면 이 부분은 $0 \rightarrow \mathbb{K} \rightarrow \mathbb{K} \rightarrow 0$이다.)

$\tau$의 generator들은 $N$의 $\mathbb{Z}$-basis의 일부이므로 $m \mapsto \sum_{\rho \subseteq \tau} \langle m, v_\rho \rangle \x_\rho$는 $M \otimes \mathbb{K}$에서 $\mathbb{K}[\tau]$의 $1$차 성분으로의 surjection이고 그 kernel의 차원은 $n - \dim \tau$이다. 즉 $\mathbb{K}[\tau]$는 polynomial ring $S$를 linearly independent한 $1$차식 $n - \dim \tau$개로 나눈 것이고, 이들은 regular sequence이므로 [\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="9a6sk" }에 의해 $j > n - \dim \tau$이면 $\Tor_j^S(\mathbb{K}[\tau], \mathbb{K}) = 0$이다. (1)에서 $\bigoplus_{\tau \in \Sigma(n-i)} \mathbb{K}[\tau]$를 $C^i$, $C^i \rightarrow C^{i+1}$의 kernel을 $Z^i$라 하면 $Z^0 = \mathbb{K}[\Sigma]$이고, short exact sequence $0 \rightarrow Z^i \rightarrow C^i \rightarrow Z^{i+1} \rightarrow 0$의 $\Tor$의 long exact sequence로부터

$$\Tor_{j+1}^S(Z^{i+1}, \mathbb{K}) \rightarrow \Tor_j^S(Z^i, \mathbb{K}) \rightarrow \Tor_j^S(C^i, \mathbb{K})$$

은 exact이다. $j > i$이면 오른쪽 항은 $0$이므로, $Z^n = C^n$에서 시작하여 $i$에 대한 내림차순 귀납법을 쓰면 모든 $j > i$에 대해 $\Tor_j^S(Z^i, \mathbb{K}) = 0$이다. 특히 $j > 0$이면 $\Tor_j^S(\mathbb{K}[\Sigma], \mathbb{K}) = 0$이다.

Graded vector space $V = \bigoplus_k V_k$에 대해 $H(V, t) = \sum_k (\dim V_k) t^k$라 하자. $M \otimes \mathbb{K}$의 basis에 대한 Koszul complex는 $S$-module $\mathbb{K}$의 free resolution이고, 여기에 $\mathbb{K}[\Sigma]$를 tensor한 complex의 $j$차 항은 $\mathbb{K}[\Sigma] \otimes_\mathbb{K} \bigwedge^j(M \otimes \mathbb{K})$이다. 이 complex의 homology는 $\Tor_j^S(\mathbb{K}[\Sigma], \mathbb{K})$이므로 $0$차의 $Q \otimes \mathbb{K}$뿐이다. $\bigwedge^j(M \otimes \mathbb{K})$의 원소들이 $j$차라는 것을 고려하여 각 degree에서 alternating sum을 취하면

$$H(Q \otimes \mathbb{K}, t) = \sum_{j=0}^n (-1)^j \binom{n}{j} t^j H(\mathbb{K}[\Sigma], t) = (1-t)^n H(\mathbb{K}[\Sigma], t) \tag{2}$$

이다. $\mathbb{K}[\Sigma]$의 각 degree의 차원은 $0$이 아닌 monomial의 개수이므로 $\mathbb{K}$와 무관하고, 따라서 $\dim_\mathbb{K}(Q_k \otimes \mathbb{K})$도 $\mathbb{K}$와 무관하다. $Q_k$는 finitely generated abelian group이고 $\mathbb{K} = \mathbb{Q}$와 모든 $\mathbb{K} = \mathbb{F}_p$에서 이 차원이 같으므로 $Q_k$는 free이다.

이제 $\mathbb{K} = \mathbb{Q}$라 하자. $Q \otimes \mathbb{Q}$의 homogeneous basis를 $\mathbb{Q}[\Sigma]$의 homogeneous 원소 $f_1, f_2, \ldots$로 들어 올리면, degree에 대한 귀납법에 의해 이들은 $S$-module $\mathbb{Q}[\Sigma]$를 생성한다. 즉 $f_i$들을 basis로 갖는 free graded $S$-module에서 $\mathbb{Q}[\Sigma]$로의 surjection이 있다. $H(S, t) = (1-t)^{-n}$이므로 식 (2)에 의해 이 두 graded module의 각 degree의 차원은 같고, 따라서 $\mathbb{Q}[\Sigma]$는 $f_i$들을 basis로 갖는 free $S$-module이다.

$\sigma \in \Sigma(n)$에 대해 $\{v_\rho\}_{\rho \subseteq \sigma}$의 dual basis를 $\{u_\rho^\sigma\}_{\rho \subseteq \sigma} \subseteq M$이라 하고 $e_\sigma = \prod_{\rho \subseteq \sigma} u_\rho^\sigma \in S$라 하자. $\x_\rho \mapsto u_\rho^\sigma$는 $S$-module의 isomorphism $\mathbb{Q}[\sigma] \cong S$를 주며, 이를 통해 $f \in \mathbb{Q}[\Sigma]$의 $\mathbb{Q}[\sigma]$에서의 image를 $f_\sigma \in S$로 본다. $\tau \in \Sigma(n-1)$은 정확히 두 maximal cone $\sigma, \sigma'$의 공통 facet이고, $\rho$가 $\tau$에 속하지 않는 $\sigma$의 ray, $\rho'$이 $\tau$에 속하지 않는 $\sigma'$의 ray이면 $u := u_\rho^\sigma$와 $u_{\rho'}^{\sigma'}$은 모두 $\tau^\perp \cap M \cong \mathbb{Z}$의 generator이며 $\tau$의 서로 반대쪽에서 양수이므로 $u_{\rho'}^{\sigma'} = -u$이다. $\mathbb{Q}[\sigma] \rightarrow \mathbb{Q}[\tau]$는 $S \rightarrow S/(u)$가 되므로, (1)의 exactness는 $f \mapsto (f_\sigma)_\sigma$가 $\mathbb{Q}[\Sigma]$에서, 이러한 모든 $\tau$에 대해 $g_\sigma \equiv g_{\sigma'} \pmod{u}$인 tuple $(g_\sigma)_\sigma \in \bigoplus_{\sigma \in \Sigma(n)} S$들로의 isomorphism이라는 것을 말한다.

이제 $f \in \mathbb{Q}[\Sigma]$에 대해

$$\Phi(f) = \sum_{\sigma \in \Sigma(n)} \frac{f_\sigma}{e_\sigma}$$

라 하면 $\Phi(f) \in S$이다. 이를 보이려면 각 primitive vector $u \in M$에 대해 $\Phi(f)$의 분모에서 $u$가 약분됨을 보이면 충분하다. $e_\sigma$가 $u$로 나누어지는 $\sigma$는 $u$에 수직인 facet $\tau$를 정확히 하나 가지고, 이때 $\tau$를 공유하는 $\sigma'$도 그러하므로 이러한 maximal cone들은 $\tau$를 공유하는 것끼리 둘씩 묶인다. $e_\sigma = pu$, $e_{\sigma'} = -p'u$로 적으면 $p$와 $p'$은 $u$로 나누어지지 않으며, $S/(u)$에서는 둘 다 $\tau$의 generator들의 dual basis의 곱이므로 $p \equiv p' \pmod{u}$이다. 따라서

$$\frac{f_\sigma}{e_\sigma} + \frac{f_{\sigma'}}{e_{\sigma'}} = \frac{f_\sigma p' - f_{\sigma'} p}{u p p'}$$

의 분자는 $u$로 나누어지고, 이 합의 분모에는 $u$가 남지 않는다.

$\Phi: \mathbb{Q}[\Sigma] \rightarrow S$는 degree를 $n$만큼 낮추는 $S$-linear map이다. 우리는 임의의 $S$-linear map $\ell: \mathbb{Q}[\Sigma] \rightarrow S$가 적당한 $g \in \mathbb{Q}[\Sigma]$에 대해 $\ell(f) = \Phi(fg)$로 주어짐을 보인다. $\sigma \in \Sigma(n)$에 대해 $\x_\sigma = \prod_{\rho \subseteq \sigma} \x_\rho$라 하고 $g_\sigma = \ell(\x_\sigma)$라 하자. $\x_\sigma$의 $\mathbb{Q}[\sigma]$에서의 image는 $e_\sigma$이고 다른 maximal cone에서의 image는 $0$이므로 $f \x_\sigma = f_\sigma \cdot \x_\sigma$이다. 그럼 $E = \prod_\sigma e_\sigma$에 대해 $E \cdot f = \sum_\sigma (E/e_\sigma) f_\sigma \cdot \x_\sigma$이고, 여기에 $\ell$을 적용한 뒤 $E$로 나누면

$$\ell(f) = \sum_{\sigma \in \Sigma(n)} \frac{f_\sigma g_\sigma}{e_\sigma}$$

이다. 위와 같은 $\tau = \sigma \cap \sigma'$에 대해 $f = \prod_{\rho \subseteq \tau} \x_\rho$를 대입하면 $\sigma$와 $\sigma'$의 항만 남아 $\ell(f) = (g_\sigma - g_{\sigma'})/u$이고, 이것이 $S$의 원소이므로 $g_\sigma \equiv g_{\sigma'} \pmod{u}$이다. 따라서 $(g_\sigma)_\sigma$는 $\mathbb{Q}[\Sigma]$의 원소 $g$에서 오고, $\ell(f) = \Phi(fg)$이다.

$a \in Q_k \otimes \mathbb{Q}$가 $0$이 아니라 하고, 이를 $\mathbb{Q}[\Sigma]$의 원소 $\sum_i s_i f_i$ ($s_i \in S$)로 들어 올리자. $f_i$들의 image가 $Q \otimes \mathbb{Q}$의 basis이므로 어떤 $s_j$의 상수항은 $0$이 아니다. $\ell(f_i) = \delta_{ij}$인 $S$-linear map $\ell$에 위의 결과를 적용하면 $\Phi((\sum_i s_i f_i) g) = s_j$인 $g \in \mathbb{Q}[\Sigma]$를 얻는다. $\Phi$가 유도하는 map $\overline{\Phi}: Q \otimes \mathbb{Q} \rightarrow S \otimes_S \mathbb{Q} = \mathbb{Q}$는 $n$차가 아닌 성분에서 $0$이므로, $g$의 $n-k$차 성분의 image를 $b \in Q_{n-k} \otimes \mathbb{Q}$라 하면 $\overline{\Phi}(ab)$는 $s_j$의 상수항이다. 따라서 $ab \ne 0$이다. 특히 $k = n$이면 $b \in Q_0 \otimes \mathbb{Q} = \mathbb{Q}$이므로 $\overline{\Phi}$는 $Q_n \otimes \mathbb{Q}$ 위에서 injective이고, $\dim(Q_n \otimes \mathbb{Q}) \le 1$이다.

$X_\Sigma$가 complete이므로 $0$차원 cycle의 degree가 surjection $A^n(X_\Sigma) \rightarrow \mathbb{Z}$을 정의한다. 이를 $\overline{\varphi}$와 합성한 $Q_n \rightarrow \mathbb{Z}$도 surjection이고, $Q_n$은 rank가 $1$ 이하인 free abelian group이므로 이 합성은 injective이다. 따라서 $\overline{\varphi}$는 $Q_n$ 위에서 injective이다. 이제 $0 \ne a \in Q_k$라 하자. $Q_k$가 free이므로 $a$는 $Q_k \otimes \mathbb{Q}$에서도 $0$이 아니고, 위의 결과에서 얻은 원소에 적당한 양의 정수를 곱하면 $ab \ne 0 \in Q_n$인 $b \in Q_{n-k}$가 존재한다. 그럼 $\overline{\varphi}(a)\overline{\varphi}(b) = \overline{\varphi}(ab) \ne 0$이므로 $\overline{\varphi}(a) \ne 0$이다. 즉 $\overline{\varphi}$는 injective이고, 따라서 isomorphism이다.
:::

정리 5는 smooth complete toric variety의 Chow ring을 fan으로부터 완전히 기계적으로 계산하게 해 준다. 변수는 ray의 개수 $\lvert \Sigma(1) \rvert$만큼이고, linear ideal이 $n$개의 변수를 소거하므로 $A^1(X_\Sigma) \cong \Cl(X_\Sigma)$의 rank가 $\lvert \Sigma(1) \rvert - n$이 되는 것은 [§토러스 인자와 선다발, ⁋명제 4](/ko/math/toric_geometry/toric_divisors#prop4){: data-lid="7w2in" }의 exact sequence와 부합한다.

::: 참고 6
정리 5의 표현은 $X_\Sigma$가 smooth complete일 때 위상적 cohomology ring $H^\ast(X_\Sigma, \mathbb{Z})$의 표현과도 일치한다. Smooth complete toric variety는 odd cohomology가 사라지고 $H^\ast(X_\Sigma, \mathbb{Z})$가 torsion을 갖지 않으며, cycle class map이 ([\[대수다양체\] §저우 군, ⁋명제 12](/ko/math/algebraic_varieties/chow_groups#prop12){: data-lid="azuqt" }) isomorphism $A^k(X_\Sigma) \cong H^{2k}(X_\Sigma, \mathbb{Z})$을 주기 때문이다. 우리는 이 사실을 증명 없이 받아들인다. 따라서 위 ideal 표현은 Danilov와 Jurkiewicz에 의한 toric variety의 cohomology ring 계산으로도 알려져 있다.
:::

## 교차수와 polytope

Chow ring을 알면 $0$차원 class까지 곱을 내려보내 *intersection number*를 얻을 수 있다. $X_\Sigma$가 complete이므로 $A^n(X_\Sigma) \cong \mathbb{Z}$이며, 한 점의 class $[\mathrm{pt}]$가 generator이다. Codimension의 합이 $n$인 divisor들의 곱은 $A^n(X_\Sigma)$의 원소, 즉 정수배의 점이 되고, 그 정수를 intersection number라 부른다. Smooth case에서 이 intersection number는 maximal cone의 조합론으로 직접 읽힌다.

::: 명제 7
$X_\Sigma$가 smooth complete toric variety이고 $\rho_1, \ldots, \rho_n \in \Sigma(1)$이 서로 다른 ray라 하자. 그러면 intersection number $D_{\rho_1} \cdots D_{\rho_n} \in A^n(X_\Sigma) \cong \mathbb{Z}$는 다음과 같다.

$$D_{\rho_1} \cdots D_{\rho_n} = \begin{cases} 1 & \text{if } \rho_1 + \cdots + \rho_n \in \Sigma(n), \\ 0 & \text{otherwise.} \end{cases}$$
:::

::: 증명
만일 $\rho_1, \ldots, \rho_n$이 함께 cone을 이루지 않으면 명제 2의 (2)에 의해 곱이 $0$이다. 함께 cone을 이루는 경우, 그 cone $\sigma = \rho_1 + \cdots + \rho_n$은 $n$차원이므로 maximal cone이고, 명제 2의 (1)에 의해

$$D_{\rho_1} \cdots D_{\rho_n} = [V(\sigma)]$$

이다. $\sigma$가 maximal cone이고 $X_\Sigma$가 complete이므로 $V(\sigma)$는 $T_N$의 fixed point 하나, 즉 한 점이다. 따라서 $[V(\sigma)] = [\mathrm{pt}]$이고 intersection number는 $1$이다. (Smoothness에 의해 $\mult(\sigma) = 1$이므로 참고 3의 일반 공식에서도 같은 값을 얻는다.)
:::

명제 7은 smooth complete toric variety의 모든 top-degree intersection number를 maximal cone의 목록으로부터 즉시 읽게 해 준다. 같은 ray가 중복되어 나타나는 self-intersection $D_{\rho_1}^{a_1} \cdots D_{\rho_s}^{a_s}$ ($\sum a_i = n$)의 경우에는 명제 7만으로는 부족하고 linear relation을 사용하여 중복된 ray를 다른 ray들로 바꿔 써야 한다. 아래 예시들에서 이 계산을 구체적으로 수행한다.

한편 torus-invariant divisor $D$가 ample일 때에는 intersection number가 대응 polytope의 부피로 해석된다. [§토러스 인자와 선다발, ⁋명제 9](/ko/math/toric_geometry/toric_divisors#prop9){: data-lid="svy74" }에서 보았듯 ample torus-invariant divisor $D = \sum_\rho a_\rho D_\rho$는 strictly convex piecewise linear function $\psi_D$를 통해 lattice polytope

$$P_D = \{m \in M_\mathbb{R} \mid \langle m, v_\rho \rangle \ge -a_\rho \text{ for all } \rho \in \Sigma(1)\}$$

을 결정한다. 이 때 $D$의 $n$중 self-intersection은 polytope의 normalized volume이 된다.

::: 명제 8
$X_\Sigma$가 $n$차원 smooth complete toric variety이고 $D$가 ample torus-invariant divisor라 하자. 그러면

$$D^n = n!\, \vol(P_D)$$

이 성립한다. 여기서 $\vol(P_D)$는 lattice $M$에 대한 Euclidean volume, 즉 unit lattice cube의 부피를 $1$로 normalize한 부피이다.
:::

::: 증명
[§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="dvn0z" }에 의해 $D$에 대응하는 line bundle $\mathcal{O}_{X_\Sigma}(D)$의 global section은 $P_D \cap M$의 lattice point들에 대응하는 character $\rchi^m$들로 basis를 이루므로

$$\dim_\mathbb{C} H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(kD)) = \#(kP_D \cap M)$$

이다. $X_\Sigma$가 complete이고 $D$가 ample이므로 $X_\Sigma$는 projective이고, [\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 7](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="ydlkj" }에 의해 충분히 큰 $k$에 대해 고차 cohomology가 사라진다. 따라서 좌변은 Euler characteristic $\chi(\mathcal{O}_{X_\Sigma}(kD))$와 같다. [\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋정리 2](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#thm2){: data-lid="r8154" }에 의해 이는 $\sum_i (k^i/i!) D^i \cdot \operatorname{td}(T_{X_\Sigma})$의 $n$차 성분의 degree이고, $\operatorname{td}(T_{X_\Sigma})$의 $0$차 성분은 $1$이므로

$$\chi(\mathcal{O}_{X_\Sigma}(kD)) = \frac{D^n}{n!}\, k^n + O(k^{n-1})$$

이다. 한편 $\#(kP_D \cap M) = \#(P_D \cap k^{-1}M)$이고 $k^{-1}M$의 unit cube의 부피는 $k^{-n}$이므로, $k^{-n}\#(kP_D \cap M)$은 $P_D$의 부피의 Riemann 합이고 $k \rightarrow \infty$일 때 $\vol(P_D)$로 수렴한다. 두 결과를 비교하면 $D^n / n! = \vol(P_D)$, 즉 $D^n = n!\, \vol(P_D)$를 얻는다.
:::

이 결과는 toric variety의 교차 이론과 convex geometry의 격자점 셈을 잇는 다리이다. 가장 단순한 예로 $\mathbb{P}^n$의 hyperplane class $H$는 $P_H$가 standard simplex $\Delta_n$이 되어 $H^n = n! \vol(\Delta_n) = n! \cdot \frac{1}{n!} = 1$을 주며, 이는 $A^\ast(\mathbb{P}^n) = \mathbb{Z}[H]/(H^{n+1})$에서 $H^n = [\mathrm{pt}]$인 것과 일치한다 ([\[대수다양체\] §교차곱, ⁋예시 10](/ko/math/algebraic_varieties/intersection_product#ex10){: data-lid="vptxt" }).

## 사영공간

이제 위 도구들을 구체적인 예시에 적용한다. 가장 먼저 $\mathbb{P}^n$을 본다.

::: 예시 9 ($\mathbb{P}^n$)
[§토릭 다양체의 정의, ⁋예시 10](/ko/math/toric_geometry/toric_varieties#ex10){: data-lid="xqoe5" }에서 보았듯 $\mathbb{P}^n$의 fan은 $n+1$개의 ray $\rho_0, \ldots, \rho_n$을 가지며 그 primitive generator는

$$v_i = e_i \ (1 \le i \le n), \qquad v_0 = -e_1 - \cdots - e_n$$

이고, maximal cone들은 이들 중 하나를 뺀 $n$개로 생성되는 $n$차원 cone들이다. 따라서 $n+1$개 ray 전체의 임의의 $n$개 부분집합은 항상 하나의 maximal cone을 이루며, $n+1$개 ray 전체 $\{\rho_0, \ldots, \rho_n\}$만이 유일한 minimal non-face이다. 그러므로

$$\mathcal{I}_{SR} = (\x_0 \x_1 \cdots \x_n)$$

이다. Linear relation은 각 $m = e_j^\ast$에 대해 $\sum_i \langle e_j^\ast, v_i \rangle \x_i = \x_j - \x_0 = 0$, 즉 $\x_j = \x_0$ ($1 \le j \le n$)을 준다. 따라서 정리 5에 의해

$$A^\ast(\mathbb{P}^n) \cong \mathbb{Z}[\x_0, \ldots, \x_n] / (\x_0 \cdots \x_n, \x_1 - \x_0, \ldots, \x_n - \x_0)$$

이며, 모든 $\x_i$를 $H := \x_0$로 동일시하면 유일한 Stanley-Reisner 관계가 $H^{n+1} = 0$이 되어

$$A^\ast(\mathbb{P}^n) \cong \mathbb{Z}[H] / (H^{n+1})$$

을 회복한다. 이는 [\[대수다양체\] §교차곱, ⁋예시 10](/ko/math/algebraic_varieties/intersection_product#ex10){: data-lid="mgns1" }의 결과와 정확히 일치한다. Intersection number의 관점에서, 명제 7에 의해 서로 다른 $n$개의 $D_i$의 곱은 그들이 maximal cone을 이루므로 항상 $1$이고, 가령 $D_1 \cdots D_n = [\mathrm{pt}]$이다. 한편 $H^n = D_0^n$은 linear relation으로 $D_0 = D_1 = \cdots$이 되므로 $D_0^n = D_1 D_2 \cdots D_n = 1$로 계산되어 같은 답을 준다.
:::

## 사영선의 곱

다음으로 가장 단순한 비자명 곱공간 $\mathbb{P}^1 \times \mathbb{P}^1$을 본다. 여기서는 Picard rank가 $2$이고, Chow ring이 두 개의 독립적인 hyperplane class로 generate된다.

::: 예시 10 ($\mathbb{P}^1 \times \mathbb{P}^1$)
[§Cox 구성과 GIT quotient, ⁋예시 11](/ko/math/toric_geometry/cox_construction#ex11){: data-lid="vz1ce" }에서 보았듯 $\mathbb{P}^1 \times \mathbb{P}^1$의 fan은 $N = \mathbb{Z}^2$에서 $4$개의 ray

$$v_1 = (1, 0), \quad v_2 = (0, 1), \quad v_3 = (-1, 0), \quad v_4 = (0, -1)$$

을 가지며, maximal cone은 인접한 두 ray로 생성되는 $4$개

$$\sigma_{12} = \rho_1 + \rho_2, \quad \sigma_{23} = \rho_2 + \rho_3, \quad \sigma_{34} = \rho_3 + \rho_4, \quad \sigma_{41} = \rho_4 + \rho_1$$

이다. 마주보는 두 ray $\{\rho_1, \rho_3\}$과 $\{\rho_2, \rho_4\}$는 cone을 이루지 않으므로 이들이 minimal non-face이고, 따라서

$$\mathcal{I}_{SR} = (\x_1 \x_3,\ \x_2 \x_4)$$

이다. Linear relation은 $m = e_1^\ast$에 대해 $\langle e_1^\ast, v_1\rangle \x_1 + \cdots = \x_1 - \x_3 = 0$, $m = e_2^\ast$에 대해 $\x_2 - \x_4 = 0$을 주어 $\x_1 = \x_3$, $\x_2 = \x_4$이다. $H_1 := \x_1 = \x_3$, $H_2 := \x_2 = \x_4$로 두면 Stanley-Reisner 관계는 $H_1^2 = 0$, $H_2^2 = 0$이 되어

$$A^\ast(\mathbb{P}^1 \times \mathbb{P}^1) \cong \mathbb{Z}[H_1, H_2] / (H_1^2, H_2^2)$$

을 얻는다. 이는 [\[대수다양체\] §교차곱, ⁋예시 12](/ko/math/algebraic_varieties/intersection_product#ex12){: data-lid="bu084" }의 결과와 일치한다. Intersection number를 직접 확인하면, $\rho_1, \rho_2$는 maximal cone $\sigma_{12}$를 이루므로 명제 7에 의해 $D_1 D_2 = H_1 H_2 = 1 = [\mathrm{pt}]$이고, $\rho_1, \rho_3$은 cone을 이루지 않으므로 $D_1 D_3 = H_1^2 = 0$이다. 따라서 두 곡선 $C = aH_1 + bH_2$, $C' = a'H_1 + b'H_2$의 intersection number는

$$C \cdot C' = (aH_1 + bH_2)(a'H_1 + b'H_2) = (ab' + a'b)\, H_1 H_2 = ab' + a'b$$

이다.

이를 polytope 부피로도 확인할 수 있다. Ample divisor $D = H_1 + H_2$에 대응하는 polytope $P_D$는 정사각형 $[0,1] \times [0,1]$로 그 normalization 부피가 $1$이며, 명제 8에 의해 $D^2 = 2!\cdot 1 = 2$이다. 한편 Chow ring에서 $D^2 = (H_1 + H_2)^2 = H_1^2 + 2 H_1 H_2 + H_2^2 = 2 H_1 H_2 = 2$로 같은 값을 얻는다.
:::

## 토릭 blow-up

마지막으로, smooth complete toric variety의 가장 기본적인 birational 변형인 점에서의 blow-up이 교차 이론에서 어떻게 나타나는지를 본다. [§토릭 다양체의 정의, ⁋명제 11](/ko/math/toric_geometry/toric_varieties#prop11){: data-lid="4k0wf" } 직후에 보았듯 fan의 refinement는 toric morphism을 주며, 그 중 smooth maximal cone을 그 generator들의 합 $v_1 + \cdots + v_n$이 생성하는 새 ray로 *star subdivision*하는 것은 이 cone에 대응하는 torus-fixed point에서의 blow-up이다. 실제로 $v_1, \ldots, v_n$의 dual basis가 주는 $\mathbb{C}^n$의 좌표를 $z_1, \ldots, z_n$이라 하자. 새 maximal cone은 $v_j$를 $v_1 + \cdots + v_n$으로 바꾼 $n$개의 cone이고, 그 generator들의 dual basis가 주는 좌표는 $z_i/z_j$ ($i \ne j$)와 $z_j$이다. 이는 $\mathbb{C}^n$의 원점에서의 blow-up의 표준적인 affine chart들이다. $\mathbb{P}^2$의 한 fixed point를 blow-up하는 경우를 구체적으로 계산한다.

::: 예시 11 ($\mathbb{P}^2$의 점에서의 blow-up)
$\mathbb{P}^2$의 fan은 $N = \mathbb{Z}^2$에서 ray

$$v_1 = e_1, \quad v_2 = e_2, \quad v_0 = -e_1 - e_2$$

와 maximal cone $\sigma_{01} = \rho_0 + \rho_1$, $\sigma_{12} = \rho_1 + \rho_2$, $\sigma_{02} = \rho_0 + \rho_2$를 갖는다. Cone $\sigma_{12} = \mathrm{cone}(e_1, e_2)$에 대응하는 fixed point에서 blow-up을 하려면, 이 cone을 그 안의 새 ray

$$v_3 = e_1 + e_2$$

로 *star subdivision*한다. 즉 $\sigma_{12}$를 두 cone $\rho_1 + \rho_3 = \mathrm{cone}(e_1, e_1 + e_2)$와 $\rho_2 + \rho_3 = \mathrm{cone}(e_2, e_1 + e_2)$로 쪼갠다. 결과 fan $\Sigma'$은 $4$개의 ray $\rho_0, \rho_1, \rho_2, \rho_3$과 $4$개의 maximal cone

$$\sigma_{01} = \rho_0 + \rho_1, \quad \sigma_{02} = \rho_0 + \rho_2, \quad \rho_1 + \rho_3, \quad \rho_2 + \rho_3$$

을 가지며, 각 maximal cone의 두 generator가 $\mathbb{Z}^2$의 basis를 이루므로 ($\det$가 모두 $\pm 1$) $X_{\Sigma'}$은 smooth complete이다. 이 $X_{\Sigma'}$이 $\mathbb{P}^2$를 한 점에서 blow-up한 surface $\Bl_p \mathbb{P}^2$이며, 새 ray $\rho_3$이 exceptional divisor $E = D_{\rho_3}$에 대응한다.

{% diagram Math/Toric_Geometry/Toric_Intersection_Theory-1.svg width="28.95em" alt="Bl_p P^2의 fan Σ'(σ_12를 새 ray v_3=e_1+e_2로 star subdivision)과, 대응하는 polytope인 꼭짓점을 잘라낸 사다리꼴: 새 변이 exceptional divisor E이다" %}

이제 Chow ring을 계산한다. Cone을 이루지 않는 ray 쌍은 $\{\rho_0, \rho_3\}$ (원점에서 멀어지는 방향이 정반대), $\{\rho_1, \rho_2\}$ (원래 $\sigma_{12}$였으나 subdivision으로 직접 cone을 이루지 않게 됨) 두 가지이다. 따라서

$$\mathcal{I}_{SR} = (\x_0 \x_3,\ \x_1 \x_2)$$

이다. Linear relation은 $m = e_1^\ast$에 대해

$$\langle e_1^\ast, v_0\rangle \x_0 + \langle e_1^\ast, v_1\rangle \x_1 + \langle e_1^\ast, v_2\rangle \x_2 + \langle e_1^\ast, v_3\rangle \x_3 = -\x_0 + \x_1 + \x_3 = 0,$$

$m = e_2^\ast$에 대해 $-\x_0 + \x_2 + \x_3 = 0$을 준다. 이로부터 $\x_1 = \x_0 - \x_3$, $\x_2 = \x_0 - \x_3$이다. Generator로 $H := \x_0$ (pullback된 hyperplane class)와 $E := \x_3$를 택하면 $\x_1 = \x_2 = H - E$이고, 두 Stanley-Reisner 관계는

$$\x_0 \x_3 = H E = 0, \qquad \x_1 \x_2 = (H - E)^2 = 0$$

이 된다. 둘째 관계를 전개하면 $H^2 - 2 HE + E^2 = 0$인데 $HE = 0$이므로 $H^2 + E^2 = 0$, 즉 $E^2 = -H^2$이다. 따라서

$$A^\ast(\Bl_p \mathbb{P}^2) \cong \mathbb{Z}[H, E] / (HE, H^2 + E^2)$$

이며, intersection number의 관점에서

$$H^2 = 1, \qquad H \cdot E = 0, \qquad E^2 = -1$$

을 얻는다. 마지막으로 $H^2 = 1$임을 명제 7로 확인하자. $H = \x_0 = D_0$이지만 $\rho_0$만으로는 $2$차원 cone을 이룰 수 없으므로 linear relation으로 바꿔 써야 한다. $\x_1 = H - E$에서 $H = \x_1 + \x_3 = D_1 + E$이므로 $H^2 = H(D_1 + E) = H D_1 + HE = H D_1$이고, 다시 $H = D_1 + E$를 대입하면 $H D_1 = (D_1 + E) D_1 = D_1^2 + E D_1$이다. 여기서 $\rho_1, \rho_3$은 maximal cone $\rho_1 + \rho_3$을 이루므로 명제 7에 의해 $E D_1 = D_3 D_1 = 1$이고, $D_1^2$은 $\x_1 \x_2 = 0$ 즉 $D_1 D_2 = 0$과 $D_1 = D_2$ (둘 다 $H - E$)로부터 $D_1^2 = D_1 D_2 = 0$이다. 따라서 $H^2 = 0 + 1 = 1$로 기대값과 일치한다. 

이 계산은 blow-up의 표준적 사실, 즉 exceptional divisor의 self-intersection $E^2 = -1$과 pullback class의 보존 $H^2 = 1$, 그리고 $E$가 pullback class와 만나지 않음 $H \cdot E = 0$을 fan의 조합론만으로 재현한 것이다.
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Introduction to Toric Varieties*, Annals of Mathematics Studies, Princeton University Press, 1993.  
**[CLS]** D. Cox, J. Little, H. Schenck, *Toric Varieties*, Graduate Studies in Mathematics, American Mathematical Society, 2011.  
**[Oda]** T. Oda, *Convex Bodies and Algebraic Geometry*, Ergebnisse der Mathematik und ihrer Grenzgebiete, Springer, 1988.  
**[Sta]** R. Stanley, *Combinatorics and Commutative Algebra*, 2nd ed., Progress in Mathematics, Birkhäuser, 1996.
