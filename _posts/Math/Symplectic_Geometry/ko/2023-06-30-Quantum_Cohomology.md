---
title: "양자 코호몰로지"
description: "3점 그로모프-위튼 불변량을 구조상수로 양자곱을 정의하고, 양자곱이 등급 교환 결합환을 이룬다는 사실을 증명하며, 노비코프 환의 도입과 구체적 환 구조 계산을 다룬다."
excerpt: "그로모프-위튼 불변량을 구조상수로 하는 합곱의 변형"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/quantum_cohomology
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2023-06-30
weight: 11

published: false
---

[§Gromov-Witten 불변량](/ko/math/symplectic_geometry/gromov_witten){: data-lid="ijgfs" }에서 우리는 compact symplectic manifold $X$와 effective class $\beta \in H_2(X, \mathbb{Z})$에 대해 genus-$0$, $n$-point GW invariant $\langle \alpha_1, \ldots, \alpha_n \rangle_{0, n, \beta}^X$를 정의하였다. 그 결과로 얻어진 [§Gromov-Witten 불변량, ⁋명제 6](/ko/math/symplectic_geometry/gromov_witten#prop6){: data-lid="94lrt" }의 WDVV equation은 본질적으로 *어떤 곱셈의 결합법칙*을 진술하는 것이라 하였다. 본 글에서는 그 곱셈을 명시적으로 구성한다. 

3-point GW invariant $\langle T_a, T_b, T_c \rangle_{0, 3, \beta}^X$를 structure constant로 삼아 $H^\ast(X)$ 위에 새 곱셈을 정의하면, $\beta = 0$ 항은 고전적 cup product와 일치하고 $\beta \neq 0$ 항은 $X$ 위의 rational curve의 기여를 더한다. 이렇게 얻어진 곱셈을 *quantum product*라 부르며, 그에 의한 $H^\ast(X)$의 새로운 ring 구조가 *quantum cohomology*이다. 본 글의 목표는 quantum product의 명시적 정의, 그것이 잘 정의된 graded commutative associative ring을 이룬다는 사실의 정리, 그리고 $\mathbb{P}^n$에서의 구체적 ring 구조 계산이다.

## Novikov ring

Quantum product의 structure constant에 등장하는 $\beta$의 합은 $\beta$가 effective인 모든 class에 대한 무한합이다. 이를 형식적으로 정합하게 다루기 위해 우리는 *Novikov ring*이라 불리는 coefficient ring을 도입한다. 

$X$를 closed symplectic manifold라 하고, symplectic form을 $\omega$로 표기한다. 적당한 $n$에 대하여 $\overline{\mathcal{M}}_{0, n}(X, \beta) \neq \emptyset$인 $\beta \in H_2(X, \mathbb{Z})$들이 생성하는 submonoid

$$H_2(X, \mathbb{Z})_{\mathrm{eff}} := \left\{ \sum_{i=1}^k \beta_i \mid k \geq 0, \text{$\overline{\mathcal{M}}_{0, n_i}(X, \beta_i) \neq \emptyset$ for some $n_i$} \right\} \subseteq H_2(X, \mathbb{Z})$$

의 원소를 *effective curve class*라 부른다. 여기서 $\omega$-compatible almost complex structure $J$는 하나 고정한다. 서로 만나지 않는 두 rational curve의 class의 합은 genus $0$ stable map으로 나타나지 않을 수 있으므로, 덧셈에 대해 닫혀 있도록 유한합을 모두 넣은 것이다. $J$-holomorphic curve의 energy $\omega(\beta) = \int_\beta \omega$는 effective $\beta$에 대해 $\geq 0$이며, $\beta = 0$이 아닌 한 strict하게 양수이다.

::: 정의 1
$X$의 *Novikov ring<sub>노비코프 환</sub>*

$$\Lambda := \left\{ \sum_{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}}} a_\beta q^\beta\ \middle\vert\ a_\beta \in \mathbb{C},\ \#\{\beta \mid a_\beta \neq 0, \omega(\beta) \leq C\} < \infty \text{ for all } C > 0 \right\}$$

는 effective curve class를 지수로 하는 formal symbol $q^\beta$들의 형식적 power series ring으로 정의된다. 덧셈과 곱셈은 $q^\beta \cdot q^{\beta'} = q^{\beta + \beta'}$로 주어진다.
:::

여기서 finiteness 조건 ($\omega(\beta) \leq C$인 $\beta$ 중 $a_\beta \neq 0$인 것이 유한 개)은 지수를 effective curve class로 한정하면 저절로 성립한다. [§J-holomorphic curves, §§Energy identity](/ko/math/symplectic_geometry/j_holomorphic_curves#energy-identity){: data-lid="4meoe" }에서 본 것과 같이 $\omega(\beta)\leq C$인 effective curve class $\beta$는 유한 개이기 때문이다. $\Lambda$의 곱셈이 잘 정의되는 것도 이 유한성 덕분이다. $q^\beta$의 계수는 $\beta_1+\beta_2=\beta$인 effective curve class의 쌍들에 대한 합인데, $\omega(\beta_1),\omega(\beta_2)\leq\omega(\beta)$이므로 이러한 쌍은 유한 개이다. 조건이 실제로 급수를 제한하는 것은 effective가 아닌 class도 지수로 허용할 때이다.

만일 $X$가 Fano variety, 즉 $c_1(TX)$가 ample인 smooth projective variety이면, $c_1(TX)$를 represent하는 Kähler form을 $\omega$로 택할 수 있다. 따라서 $0$이 아닌 effective curve class $\beta$에 대하여 $\int_\beta c_1(TX)>0$이고, 이 값이 주어진 상수 이하인 $\beta$는 유한 개이다. 우리가 small quantum product만 다룬다면 각 cohomology degree에서 기여하는 $\beta$에 대해 $\int_\beta c_1(TX)$가 bounded이므로 단순히 monoid ring $\mathbb{C}[H_2(X, \mathbb{Z})_{\mathrm{eff}}]$로 충분하지만, 일반적 경우를 위해 completion을 둔다.

$\Lambda$ 위에 grading을 다음으로 둔다.

::: 정의 2
Novikov variable $q^\beta$의 *degree<sub>차수</sub>*는

$$\deg q^\beta := 2 \int_\beta c_1(TX) = 2 c_1(TX) \cdot \beta$$

로 정의된다. 이로써 $\mathbb{C}[H_2(X, \mathbb{Z})_{\mathrm{eff}}]$는 graded $\mathbb{C}$-algebra가 되고, $\Lambda$는 이를 $\omega(\beta)$의 크기에 대해 completion한 것으로 homogeneous element들의 무한합을 포함한다.
:::

이 grading은 임의로 도입한 것이 아니라 [§Stable maps의 moduli space, ⁋명제 5](/ko/math/symplectic_geometry/stable_maps#prop5){: data-lid="j9fqo" }의 virtual dimension 공식

$$\mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{0, n}(X, \beta) = \int_\beta c_1(TX) + (\dim_\mathbb{C} X - 3) + n$$

에서 자연스럽게 유도된다. $\beta$에 의존하는 부분이 정확히 $\int_\beta c_1(TX)$이므로, 이를 $q^\beta$의 degree로 잡으면 뒤따르는 quantum product가 grading을 보존하게 된다.

::: 참고 3
일부 문헌에서는 $\deg q^\beta = \int_\beta c_1(TX)$로 (factor $2$ 없이) 정의하기도 한다. 그러나 cohomology에서 *복소* degree와 *실* degree의 일관성을 위해 cohomology class의 degree를 $\deg_\mathbb{R}$로 잡는 본 글의 convention에서는 factor $2$가 필요하다. McDuff-Salamon [MS]의 convention을 따른다.
:::

## Quantum product의 정의

이제 우리는 small quantum product를 정의한다. $X$의 cohomology $H^\ast(X, \mathbb{C})$의 graded basis를 $\{ T_0 = 1, T_1, \ldots, T_N \}$이라 하고, Poincaré pairing을

$$\eta_{ab} := \int_X T_a \cup T_b,\qquad (\eta^{ab}) := (\eta_{ab})^{-1}$$

로 놓는다. Dual basis는 $T^a := \sum_b \eta^{ab} T_b$로 정의되며, $\int_X T^b \cup T_a = \delta_a^b$를 만족한다.

::: 정의 4
*Small quantum product* $\ast_q : H^\ast(X, \mathbb{C}) \otimes_\mathbb{C} H^\ast(X, \mathbb{C}) \rightarrow H^\ast(X, \mathbb{C}) \otimes_\mathbb{C} \Lambda$는

$$T_a \ast_q T_b := \sum_{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}}} \sum_c \langle T_a, T_b, T_c \rangle_{0, 3, \beta}^X \eta^{cd} T_d q^\beta$$

로 정의된다 (반복되는 index $d$는 합한다). 양변을 $\Lambda$-linear extension하여 $\ast_q$를 $H^\ast(X, \mathbb{C}) \otimes_\mathbb{C} \Lambda$ 위의 $\Lambda$-bilinear product로 확장한다.
:::

위 공식의 우변에서 $\langle T_a, T_b, T_c \rangle_{0, 3, \beta}^X$는 3-point GW invariant이고, $\eta^{cd} T_d$는 Poincaré dual을 통한 cohomology class의 raise이다. 즉 $\sum_c \langle T_a, T_b, T_c \rangle T^c$로 다시 쓸 수 있다. $\beta = 0$ 항만 추출하면

$$\langle T_a, T_b, T_c \rangle_{0, 3, 0}^X = \int_X T_a \cup T_b \cup T_c$$

이므로 $\beta = 0$ 기여는 정확히 고전적 cup product를 회복한다. 그 외의 $\beta \neq 0$ 항은 $X$ 위의 비자명한 rational curve의 기여로서, classical cup product의 *quantum 보정*에 해당한다.

::: 명제 5
Small quantum product $\ast_q$는 grading을 보존한다. 즉

$$\deg(T_a \ast_q T_b) = \deg T_a + \deg T_b$$

가 $H^\ast(X) \otimes \Lambda$의 grading ([정의 2](#def2){: data-lid="mkpqx" }의 $\Lambda$ grading과 cohomology grading의 합) 아래에서 성립한다.
:::
::: 증명
[정의 4](#def4){: data-lid="laglg" }에서 $T_d q^\beta$ 항의 계수가 nonzero이려면 GW invariant $\langle T_a, T_b, T_c \rangle_{0, 3, \beta}^X$가 nonzero여야 한다. [§Gromov-Witten 불변량, ⁋정의 1](/ko/math/symplectic_geometry/gromov_witten#def1){: data-lid="t4vf6" }의 dimension 조건은

$$\deg T_a + \deg T_b + \deg T_c = 2 \mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{0, 3}(X, \beta) = 2 \int_\beta c_1(TX) + 2(\dim_\mathbb{C} X - 3) + 6$$

이다. 한편 Poincaré duality에 의해 $\deg T^c = 2 \dim_\mathbb{C} X - \deg T_c$이므로, $\eta^{cd} T_d = T^c$의 degree는 $2 \dim_\mathbb{C} X - \deg T_c$이다. 따라서 $T_d q^\beta$ 항의 총 degree는

$$\begin{aligned}
\deg T_d + \deg q^\beta &= (2 \dim_\mathbb{C} X - \deg T_c) + 2 \int_\beta c_1(TX) \\
&= 2 \dim_\mathbb{C} X + (\deg T_a + \deg T_b + \deg T_c - 2(\dim_\mathbb{C} X - 3) - 6) - \deg T_c \\
&= \deg T_a + \deg T_b
\end{aligned}$$

가 되어, $\ast_q$가 grading-preserving임이 따른다.
:::

이 명제는 quantum product가 classical cup product의 *graded* deformation임을 보장한다. $q^\beta$의 degree 정의가 정확히 GW invariant의 dimension 조건과 맞물려 있다는 점이 본질적이다.

## Ring axiom

Quantum product가 unit, associativity, super-commutativity의 세 가지 ring 공리를 모두 만족한다는 사실이 이 곱셈을 *quantum cohomology ring*이라 부를 수 있게 한다.

::: 정리 6 (Quantum cohomology의 ring axiom)
$X$를 closed symplectic manifold라 하자. Small quantum product $\ast_q$는 다음을 만족한다.

(1) **Unit**: 모든 $T_a \in H^\ast(X)$에 대해 $1 \ast_q T_a = T_a$.

(2) **Super-commutativity**: $T_a \ast_q T_b = (-1)^{\deg T_a \cdot \deg T_b} T_b \ast_q T_a$.

(3) **Associativity**: $(T_a \ast_q T_b) \ast_q T_c = T_a \ast_q (T_b \ast_q T_c)$.

따라서 $(H^\ast(X, \mathbb{C}) \otimes \Lambda, \ast_q)$는 graded commutative associative unital $\Lambda$-algebra이다.
:::
::: 증명
(1) $1 \in H^0(X)$를 evaluate하는 marked point는 기하학적 제약을 주지 않으며, $\psi$ class가 없는 primary invariant에서는 [§Gromov-Witten 불변량, ⁋명제 3](/ko/math/symplectic_geometry/gromov_witten#prop3){: data-lid="zsgzz" }의 string equation의 우변이 사라진다. 구체적으로 $\beta = 0$인 case는

$$\langle 1, T_a, T_b \rangle_{0, 3, 0}^X = \int_X 1 \cup T_a \cup T_b = \eta_{ab}$$

이고, $\beta \neq 0$인 경우 $\overline{\mathcal{M}}_{0, 3}(X, \beta) \rightarrow \overline{\mathcal{M}}_{0, 2}(X, \beta)$의 forgetful map의 fiber dimension 계산을 거치면 $\langle 1, T_a, T_b \rangle_{0, 3, \beta}^X = 0$ ($\beta \neq 0$). 따라서

$$1 \ast_q T_a = \sum_\beta \langle 1, T_a, T_c \rangle_{0, 3, \beta}^X \eta^{cd} T_d q^\beta = \sum_c \eta_{ac} T^c = T_a.$$

(2) 3-point GW invariant는 marked point의 순서에 대해 다음과 같이 변환된다. $\overline{\mathcal{M}}_{0, 3}(X, \beta)$에서 marked point의 permutation은 super-cohomology의 부호 규칙에 따라 작용하므로

$$\langle T_a, T_b, T_c \rangle = (-1)^{\deg T_a \deg T_b} \langle T_b, T_a, T_c \rangle.$$

이로부터 super-commutativity가 즉시 따른다.

(3) Associativity는 정확히 [§Gromov-Witten 불변량, ⁋명제 6](/ko/math/symplectic_geometry/gromov_witten#prop6){: data-lid="8q9zv" }의 WDVV equation의 직접적 귀결이다. $H^{\mathrm{odd}}(X)=0$이라 하자. WDVV equation에서 $t=0$으로 두면 $\partial_a\partial_b\partial_eF$는 $\sum_\beta\langle T_a,T_b,T_e\rangle_{0,3,\beta}q^\beta$가 되고, $a$와 $b$의 이름을 맞바꾸면

$$\sum_{e, f, \beta_1, \beta_2} \langle T_a, T_b, T_e \rangle_{0, 3, \beta_1} \eta^{ef} \langle T_f, T_c, T_d \rangle_{0, 3, \beta_2} q^{\beta_1 + \beta_2}=\sum_{e, f, \beta_1, \beta_2} \langle T_b, T_c, T_e \rangle_{0, 3, \beta_1} \eta^{ef} \langle T_f, T_a, T_d \rangle_{0, 3, \beta_2} q^{\beta_1 + \beta_2}$$

를 얻는다. [정의 4](#def4){: data-lid="2zndh" }를 두 번 적용하면 좌변은 $\int_X ((T_a \ast_q T_b) \ast_q T_c) \cup T_d$이고, 우변은 $\int_X ((T_b \ast_q T_c) \ast_q T_a) \cup T_d$, 즉 (2)에 의해 $\int_X (T_a \ast_q (T_b \ast_q T_c)) \cup T_d$이다. 따라서 모든 $T_d$에 대해 두 값이 같음으로부터 $(T_a \ast_q T_b) \ast_q T_c = T_a \ast_q (T_b \ast_q T_c)$이 따른다. $H^{\mathrm{odd}}(X)\neq0$인 경우의 WDVV equation은 앞 글에서 증명하지 않았으며, 이 경우의 결합법칙은 증명 없이 받아들인다.
:::

(1)은 $1 \in H^0(X)$이 ring identity로 작동함을 보장하고, (3)은 GW invariant의 깊은 정합성인 [§Gromov-Witten 불변량, ⁋명제 6](/ko/math/symplectic_geometry/gromov_witten#prop6){: data-lid="81wo0" }의 가장 비자명한 결과이다. (3)의 증명에서 사용되는 splitting axiom은 $\overline{\mathcal{M}}_{0, 4}(X, \beta)$의 nodal degeneration boundary 위에서의 virtual class의 분해에 의존한다.

::: 정의 7
[정리 6](#thm6){: data-lid="tyj3u" }의 graded commutative associative unital $\Lambda$-algebra

$$QH^\ast(X) := \left( H^\ast(X, \mathbb{C}) \otimes_\mathbb{C} \Lambda,\ \ast_q \right)$$

를 $X$의 *small quantum cohomology ring<sub>작은 양자 코호몰로지 환</sub>*이라 부른다.
:::

$q \rightarrow 0$의 극한은 모든 $\beta \neq 0$ 항을 제거하는 것이며, 이 극한에서 $\ast_q$는 classical cup product로 환원된다. 즉 $QH^\ast(X) / (q) \cong H^\ast(X, \mathbb{C})$가 ring isomorphic하다. 이런 의미에서 quantum cohomology는 classical cohomology의 *Novikov 방향의 deformation*이다.

## 사영공간의 양자 코호몰로지

이제 구체적인 예시로 $\mathbb{P}^n$의 quantum cohomology를 계산한다. $\mathbb{P}^n$은 Fano이므로 [명제 5](#prop5){: data-lid="atds4" }에 의해 [정의 4](#def4){: data-lid="og2pt" }의 합은 유한합이다. 따라서 이 절에서는 $\Lambda = \mathbb{C}[[q]]$ 대신 polynomial ring $\mathbb{C}[q]$를 계수로 사용하여, $QH^\ast(\mathbb{P}^n)$으로 $H^\ast(\mathbb{P}^n, \mathbb{C}) \otimes_\mathbb{C} \mathbb{C}[q]$에 $\ast_q$를 준 것을 나타낸다. 우선 $\mathbb{P}^1$에서 출발한다.

::: 예시 8 ($X = \mathbb{P}^1$)
$H^\ast(\mathbb{P}^1) = \mathbb{C}[H] / (H^2)$, $\deg H = 2$. Effective curve class는 $d \cdot [\mathbb{P}^1]$ ($d \geq 0$)로 매개되며, $[\mathbb{P}^1]$에 대응하는 Novikov variable을 $q$로 표기한다. $c_1(T\mathbb{P}^1) = 2H$이므로

$$\deg q = 2 \int_{[\mathbb{P}^1]} 2 H = 4.$$

Cohomology basis $\{ T_0 = 1, T_1 = H \}$, Poincaré pairing $\eta_{ab} = \int_{\mathbb{P}^1} T_a T_b$는 $\eta_{01} = \eta_{10} = 1$, 나머지는 $0$. 따라서 $\eta^{01} = \eta^{10} = 1$.

$H \ast_q H$를 계산한다. [정의 4](#def4){: data-lid="fa1gu" }에 따라

$$H \ast_q H = \sum_{d \geq 0} \langle H, H, T_c \rangle_{0, 3, d}^{\mathbb{P}^1} \eta^{ce} T_e q^d.$$

$d = 0$ 항은 $\langle H, H, T_c \rangle_{0, 3, 0} = \int_{\mathbb{P}^1} H \cup H \cup T_c = 0$ (왜냐하면 $H^2 = 0$ in $\mathbb{P}^1$).

$d = 1$ 항은 virtual dimension 공식에 의해 $\mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{0, 3}(\mathbb{P}^1, 1) = 2 + (1 - 3) + 3 = 3$. 인자들의 degree 합 $\deg H + \deg H + \deg T_c = 4 + \deg T_c$가 $2 \cdot 3 = 6$이어야 하므로 $\deg T_c = 2$, 즉 $T_c = H$. 이 GW invariant의 값은 [§Gromov-Witten 불변량, ⁋명제 4](/ko/math/symplectic_geometry/gromov_witten#prop4){: data-lid="icjb7" }에 의해 $\int_{[\mathbb{P}^1]}H=1$과 $\langle H,H\rangle_{0,2,1}^{\mathbb{P}^1}$의 곱이고, 후자는 [§Gromov-Witten 불변량, ⁋예시 8](/ko/math/symplectic_geometry/gromov_witten#ex8){: data-lid="33e50" }에서 $1$이다. 이는 세 marked point를 주어진 서로 다른 세 점으로 보내는 degree $1$ map $\mathbb{P}^1\rightarrow\mathbb{P}^1$이 domain의 reparametrization을 제외하고 하나라는 것을 나타낸다. 따라서

$$\langle H, H, H \rangle_{0, 3, 1}^{\mathbb{P}^1} = 1.$$

$d \geq 2$ 항은 dimension 조건이 맞지 않아 $0$. 정리하면

$$H \ast_q H = \langle H, H, H \rangle_{0, 3, 1} \cdot \eta^{10} \cdot T_0 \cdot q = 1 \cdot 1 \cdot 1 \cdot q = q \cdot 1.$$

즉 $QH^\ast(\mathbb{P}^1) \cong \mathbb{C}[H, q] / (H^2 - q)$.
:::

이는 classical $H^\ast(\mathbb{P}^1) = \mathbb{C}[H]/(H^2)$에서 relation $H^2 = 0$이 quantum correction에 의해 $H^2 = q$로 deform된 형태이다. 

::: 예시 9 ($X = \mathbb{P}^2$)
$H^\ast(\mathbb{P}^2) = \mathbb{C}[H]/(H^3)$, $\deg H = 2$. Effective curve class는 $d \cdot \ell$ ($d \geq 0$, $\ell$은 line class)로 매개되고 $c_1(T \mathbb{P}^2) = 3H$이므로 $\deg q = 2 \int_\ell 3 H = 6$.

$H \ast_q H$의 dimension 조건을 확인하자. 결과는 $\deg H + \deg H = 4$ degree의 element이어야 한다. $T_e q^d$ 항이 기여하려면 $T_e$의 cohomology degree가 $4 - 6 d$여야 한다. $d = 0$이면 $\deg T_e = 4$, 즉 $T_e = H^2$. $d \geq 1$이면 $\deg T_e < 0$이므로 기여 없음. 즉

$$H \ast_q H = (\text{classical part}) = H^2$$

으로 quantum correction이 없다.

다음으로 $H \ast_q H^2$를 계산하자. 결과는 degree $6$이고, $T_e q^d$ 항에서 $T_e$의 degree는 $6 - 6 d$. $d = 0$이면 $\deg T_e = 6$, 그러나 $\mathbb{P}^2$에서 $H^3 = 0$이므로 classical 기여는 $0$. $d = 1$이면 $\deg T_e = 0$, 즉 $T_e = 1$. 이 항의 계수를 구하기 위한 GW invariant는

$$\langle H, H^2, H^2 \rangle_{0, 3, 1}^{\mathbb{P}^2}$$

이며 (dimension 조건: $2 + 4 + 4 = 10 = 2 \cdot 5 = 2 \mathrm{vdim}_\mathbb{C}$, 여기서 $\mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{0, 3}(\mathbb{P}^2, 1) = 3 + (2 - 3) + 3 = 5$이므로 $\deg H + \deg H^2 + \deg H^2 = 10$임을 만족), 기하학적으로 $\mathbb{P}^2$ 안의 직선 중 두 generic point를 지나는 것의 수이다 (첫째 marked point는 이 직선과 한 generic line의 유일한 교점에 놓인다). 실제로 [§Gromov-Witten 불변량, ⁋명제 4](/ko/math/symplectic_geometry/gromov_witten#prop4){: data-lid="v0l48" }에 의해 이는 $\int_\ell H=1$과 $\langle H^2,H^2\rangle_{0,2,1}^{\mathbb{P}^2}$의 곱이고, 후자는 [§Gromov-Witten 불변량, ⁋예시 8](/ko/math/symplectic_geometry/gromov_witten#ex8){: data-lid="ikeqs" }에서 $1$이므로

$$\langle H, H^2, H^2 \rangle_{0, 3, 1}^{\mathbb{P}^2} = 1.$$

Poincaré dual basis는 $T^0 = H^2$, $T^2 = 1$이므로 ($T_2 = H^2$)

$$H \ast_q H^2 = 1 \cdot 1 \cdot q = q \cdot 1.$$

$d \geq 2$ 항은 dimension 조건에 의해 모두 $0$.

따라서 $\mathbb{P}^2$에서 $H \ast_q H \ast_q H = H \ast_q H^2 = q \cdot 1$이고, ring 구조는

$$QH^\ast(\mathbb{P}^2) \cong \mathbb{C}[H, q] / (H^3 - q).$$
:::

$\mathbb{P}^2$의 경우 $H \ast_q H = H^2$는 classical 관계와 같지만 $H^3$가 quantum correction을 받는다. 일반적으로 $\mathbb{P}^n$에서 정확히 *top degree*에서만 quantum correction이 발생함을 다음 명제가 보여준다.

::: 명제 10 ($\mathbb{P}^n$의 양자 cohomology)
$n \geq 1$에 대해

$$QH^\ast(\mathbb{P}^n) \cong \mathbb{C}[H, q] / (H^{n+1} - q),\qquad \deg H = 2,\ \deg q = 2(n+1).$$
:::
::: 증명
$c_1(T \mathbb{P}^n) = (n+1) H$이므로 $\deg q = 2(n+1)$이고, [정의 4](#def4){: data-lid="zbozm" }의 합

$$H \ast_q H^k = \sum_{d \geq 0} \sum_c \langle H, H^k, T_c \rangle_{0, 3, d}^{\mathbb{P}^n} \eta^{ce} T_e q^d$$

에서 비자명한 $q^d$ 항에 기여하는 $T_e$의 cohomology degree는 dimension 조건에 의해

$$\deg T_e = \deg H + \deg H^k - 2 \int_{d \ell} c_1(T \mathbb{P}^n) - 2 (\dim \mathbb{P}^n - 3) - 6 + 2 \dim \mathbb{P}^n = 2(k+1) - 2 d (n+1)$$

이고, $\deg T_e \in \{0, 2, \ldots, 2 n\}$이려면 $0 \leq 2(k+1) - 2 d (n+1) \leq 2 n$. $0 \leq k \leq n$, $d \geq 0$에서 $d = 0$인 경우 classical 기여, $d \geq 1$인 경우 $k + 1 \geq d (n+1) + 0$이므로 $k + 1 \geq n + 1$ 즉 $k = n$이어야 하고 이때 $d = 1$, $\deg T_e = 0$, $T_e = 1$.

$d = 0$ 기여는 $\int_{\mathbb{P}^n} H \cup H^k \cup T_c = \delta_{c, n - k - 1}$ ($0 \leq k \leq n - 1$의 경우)와 $0$ ($k = n$의 경우). 이를 raise하면 $H \ast_q H^k = H^{k+1}$ for $0 \leq k \leq n - 1$.

$k = n$, $d = 1$ 기여는

$$\langle H, H^n, H^n \rangle_{0, 3, 1}^{\mathbb{P}^n} = 1$$

이다. 이는 [§Gromov-Witten 불변량, ⁋명제 4](/ko/math/symplectic_geometry/gromov_witten#prop4){: data-lid="xcocm" }에 의해 $\int_\ell H=1$과 $\langle H^n,H^n\rangle_{0,2,1}^{\mathbb{P}^n}$의 곱이고, 후자는 [§Gromov-Witten 불변량, ⁋예시 8](/ko/math/symplectic_geometry/gromov_witten#ex8){: data-lid="npghk" }에서 $1$이기 때문이다. Poincaré dual에 의해 이 항은 $1 \cdot q$를 준다. 따라서

$$H \ast_q H^n = q \cdot 1.$$

이로부터 $H$에 의한 generator로 $QH^\ast(\mathbb{P}^n) = \mathbb{C}[H, q]/(H^{n+1} - q)$가 따른다. 
:::

위 ring 구조에서 $q$를 $H^{n+1}$로 *해석*하면 quantum cohomology가 단일 generator $H$에 의해 생성된 자유 $\mathbb{C}$-algebra $\mathbb{C}[H]$의 모습으로 나타난다. 이러한 *cyclic* 구조는 $\mathbb{P}^n$의 매우 특수한 성질이며, 일반적인 Fano variety에서는 더 복잡한 관계식이 등장한다.

::: 참고 11
$\mathbb{P}^n$의 경우 $X$가 Fano이므로 ($c_1(TX)$가 ample) 각 cohomology degree에서 비자명한 GW invariant를 주는 $\beta$가 유한 개이고, 따라서 $\Lambda$의 completion 없이 polynomial ring $\mathbb{C}[q]$만 사용해도 [정의 4](#def4){: data-lid="75mkj" }의 합이 형식적으로 well-defined이다. 일반적 non-Fano case에서는 무한합을 다루기 위해 [정의 1](#def1){: data-lid="ac62n" }의 completion이 본질적이다.
:::

## 큰 양자 코호몰로지와 고전 극한

위에서 정의한 small quantum product는 cohomology의 *고정된* basis 위에서의 곱셈이고, 그 deformation은 오직 Novikov variable $q$를 통해서만 일어났다. 이제 이를 cohomology class 자체를 추가 deformation 매개변수로 삼아 확장해보자. Cohomology class $t = \sum_a t^a T_a$를 GW invariant에 추가로 삽입하되, 우선 그 $H^2$ 성분 $t_2 = \sum_{a: \deg T_a = 2} t^a T_a$만 켜자. $\beta\neq0$이면 [§Gromov-Witten 불변량, ⁋명제 4](/ko/math/symplectic_geometry/gromov_witten#prop4){: data-lid="6rdz6" }에 의하여 $H^2$ class 하나를 추가로 삽입하면 GW invariant가 intersection number $\langle t_2, \beta\rangle = \int_\beta t_2$만큼 곱해질 뿐이다 (primary 삽입에는 $\psi$-보정이 없다). $\beta=0$이면 $\overline{\mathcal{M}}_{0,k+3}(X,0)\cong\overline{\mathcal{M}}_{0,k+3}\times X$이고 $H^1(C,\mathcal{O}_C)=0$이므로 virtual fundamental class는 보통의 fundamental class이다. 이 때 evaluation map들은 모두 $X$로의 projection이므로, $k\geq1$이면 $\overline{\mathcal{M}}_{0,k+3}$의 차원이 양수여서 invariant는 $0$이고, 이는 $\langle t_2,0\rangle=0$이 곱해진 것과 같다. 따라서 $t_2$를 $k$번 삽입하여 합하면

$$\sum_{k \ge 0} \frac{1}{k!} \langle T_a, T_b, T_c, \underbrace{t_2, \ldots, t_2}_{k} \rangle_{0, k+3, \beta}^X q^\beta = e^{\langle t_2, \beta\rangle} q^\beta \langle T_a, T_b, T_c \rangle_{0, 3, \beta}^X$$

가 된다. 즉 $H^2$ 방향을 켜는 효과는 Novikov variable을 $q^\beta \mapsto e^{\langle t_2, \beta\rangle} q^\beta$로 reparametrize하는 것에 지나지 않으며, $H^2$ 방향의 deformation은 이미 small quantum product의 $q$ 안에 들어 있다 (이런 의미에서 $q_a = e^{t^a}$로 두기도 한다). 한편 $T_0=1$ 방향은 곱셈을 바꾸지 않는다. 네 개 이상의 class를 넣은 primary invariant는 그 중 하나가 $1$이면 [§Gromov-Witten 불변량, ⁋명제 3](/ko/math/symplectic_geometry/gromov_witten#prop3){: data-lid="2twhi" }에 의해 $0$이기 때문이다. 따라서 새로운 deformation은 degree가 $0$도 $2$도 아닌 방향에서 나오는데, 이 방향들은 divisor equation으로 지수함수로 접히지 않아 $t$에 대한 멱급수로 남는다. 가령 $\mathbb{P}^1$에는 이러한 방향이 없다. 이렇게 cohomology class 자체를 deformation 매개변수로 삼아 모든 방향을 켠 가장 일반적인 곱셈이 *big quantum product*이다.

::: 정의 12
$t^0,\ldots,t^N$을 형식적 변수라 하고 $t = \sum_a t^a T_a$라 하자. *Gromov-Witten potential<sub>그로모프-위튼 퍼텐셜</sub>*을

$$F(t) := \sum_{n \geq 3, \beta} \frac{1}{n!} \langle \underbrace{t, \ldots, t}_{n \text{ copies}} \rangle_{0, n, \beta}^X q^\beta$$

으로 정의한다. 이는 $\Lambda[[t^0,\ldots,t^N]]$의 원소이다. *Big quantum product* $\circ_t:H^\ast(X,\mathbb{C})\otimes_\mathbb{C}H^\ast(X,\mathbb{C})\rightarrow H^\ast(X,\mathbb{C})\otimes_\mathbb{C}\Lambda[[t^0,\ldots,t^N]]$는

$$T_a \circ_t T_b := \sum_{c, d} \partial_a \partial_b \partial_c F(t) \eta^{cd} T_d$$

로 정의되며, 이를 $\Lambda[[t^0,\ldots,t^N]]$-bilinear하게 확장하면 [정리 6](#thm6){: data-lid="jowve" }과 동일한 논증으로 graded commutative associative ring을 이룬다.
:::

Big quantum product에서 $t \rightarrow 0$의 극한은 small quantum product의 specialization과 일치한다. 즉 $T_a \circ_0 T_b = T_a \ast_q T_b$. 더욱이 small quantum product와 마찬가지로 $q \rightarrow 0$의 극한은 classical cup product $T_a \cup T_b$을 회복한다. 이로써 quantum cohomology는 cohomology class 방향 ($t$)과 Novikov variable 방향 ($q$)의 두 deformation을 동시에 갖는 구조임이 드러난다.

[정리 6](#thm6){: data-lid="0yx0k" }의 ring 공리는 small과 big 양쪽에 모두 적용되며, 두 deformation 방향 모두에서 결합법칙과 super-commutativity가 보존된다. 결합법칙은 [§Gromov-Witten 불변량, ⁋명제 6](/ko/math/symplectic_geometry/gromov_witten#prop6){: data-lid="een31" }에서, $1$이 항등원이라는 것은 [§Gromov-Witten 불변량, ⁋명제 3](/ko/math/symplectic_geometry/gromov_witten#prop3){: data-lid="vksia" }에서 나오며, 두 방향이 $H^2$ 위에서 서로 맞물리는 것은 위에서 본 것과 같이 [§Gromov-Witten 불변량, ⁋명제 4](/ko/math/symplectic_geometry/gromov_witten#prop4){: data-lid="qqghc" }에서 나온다.

---

**참고문헌**

**[MS]** D. McDuff, D. Salamon, *J-holomorphic Curves and Symplectic Topology*, AMS Colloquium Publications **52**, 2nd ed., 2012.  
**[KM]** M. Kontsevich, Yu. Manin, *Gromov-Witten classes, quantum cohomology, and enumerative geometry*, Comm. Math. Phys. **164** (1994), 525--562.  
**[RT]** Y. Ruan, G. Tian, *A mathematical theory of quantum cohomology*, J. Differential Geom. **42** (1995), 259--367.  
**[FP]** W. Fulton, R. Pandharipande, *Notes on stable maps and quantum cohomology*, in *Algebraic Geometry — Santa Cruz 1995*, Proc. Sympos. Pure Math. **62**, AMS, 1997, 45--96.  
**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.
