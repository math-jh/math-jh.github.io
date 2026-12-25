---
title: "Gromov-Witten 불변량"
description: "그로모프-위튼 불변량을 값매김사상과 여접선 다발의 제1 Chern 류로 정의하고 descendant 버전을 살핀다. 종수 0 공리와 WDVV 방정식, 양자 코호몰로지 구성을 다룬다."
excerpt: "안정사상 모듈라이 공간으로부터의 그로모프-위튼 불변량 정의와 양자 코호몰로지"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/gromov_witten
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2023-06-15
weight: 10

published: false
---

[§Stable maps의 moduli space](/ko/math/symplectic_geometry/stable_maps){: data-lid="yo56n" }에서 우리는 stable map들의 moduli space $\overline{\mathcal{M}}_{g, n}(X, \beta)$와 그 위의 virtual fundamental class $[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}}$를 구성하였다. 이제 evaluation map과 cotangent line bundle의 first Chern class를 결합하여 *Gromov-Witten invariant*를 정의한다.

본 글에서는 GW invariant와 descendant 버전의 정의, genus-0의 핵심 axiom들 (string, divisor, dilaton, splitting/WDVV), 그리고 quantum cohomology의 구성을 다룬다.

## Gromov-Witten invariant의 정의

::: 정의 1
$X$를 compact symplectic manifold (또는 smooth projective variety), $\beta \in H_2(X, \mathbb{Z})$를 effective class, 즉 J-holomorphic curve가 represent하는 class들의 ($0$을 포함한) 유한합, $\alpha_1, \ldots, \alpha_n \in H^\ast(X, \mathbb{Q})$를 cohomology class라 하자. *Genus $g$, $n$-point, degree $\beta$ Gromov-Witten invariant<sub>그로모프-위튼 불변량</sub>*

$$\langle \alpha_1, \ldots, \alpha_n \rangle_{g, n, \beta}^X := \int_{[\overline{\mathcal{M}}_{g,n}(X,\beta)]^{\mathrm{vir}}} \prod_{i=1}^n \mathrm{ev}_i^\ast \alpha_i$$

으로 정의된다. 여기서 $\mathrm{ev}_i: \overline{\mathcal{M}}_{g, n}(X, \beta) \rightarrow X$는 $i$번째 marked point에서의 evaluation map이다.
:::

적분이 $0$이 아니려면 $\sum_i \deg \alpha_i = 2\, \mathrm{vdim}_\mathbb{C}\, \overline{\mathcal{M}}_{g, n}(X, \beta)$를 요구하며 ([§Stable maps의 moduli space, ⁋명제 5](/ko/math/symplectic_geometry/stable_maps#prop5){: data-lid="6nsa2" }), 그 외에는 GW invariant가 정의상 $0$이다.

## Descendant Gromov-Witten invariant

Cotangent line bundle의 first Chern class $\psi_i$를 적분 안에 끼워 넣은 *descendant* 버전은 GW invariant의 풍부한 정합성 조건을 표현하는 데 필수적이다.

::: 정의 2
비음정수 $a_1, \ldots, a_n$과 cohomology class $\alpha_1, \ldots, \alpha_n$에 대해 *descendant Gromov-Witten invariant*

$$\langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{g, n, \beta}^X := \int_{[\overline{\mathcal{M}}_{g,n}(X,\beta)]^{\mathrm{vir}}} \prod_{i=1}^n \psi_i^{a_i}\, \mathrm{ev}_i^\ast \alpha_i$$

으로 정의된다. 여기서 $\psi_i$는 $i$번째 marked point에서의 cotangent line bundle의 first Chern class이다.
:::

$a_i = 0$이면 [정의 1](#def1){: data-lid="vmqof" }의 primary GW invariant로 환원된다. 이하에서 $\tau_0(\alpha) = \alpha$로 적고 $\tau_{-1}(\alpha) := 0$으로 약속하여, 아래 등식들의 우변에서 $a_i = 0$인 index에 $\tau_{a_i - 1}$이 나타나면 그 항은 없는 것으로 읽는다. $\psi$ class의 power는 *gravitational descendant*라 불리며, 물리에서 *gravitational coupling*의 quantum 보정과 관련된다.

## Genus-0 axiom: string, divisor, dilaton

Genus $0$의 primary GW invariant들은 *Kontsevich-Manin axiom*이라 불리는 일련의 정합성 조건을 만족한다. 여기서는 가장 사용 빈도가 높은 세 low-level axiom을 정리한다.

세 axiom은 모두 marked point 하나를 잊는 forgetful map에서 나온다. $\beta\neq0$이거나 $n\geq3$이라 하고, 잊을 marked point를 $0$번째라 하여

$$\pi:\overline{\mathcal{M}}_{0, n+1}(X, \beta) \rightarrow \overline{\mathcal{M}}_{0, n}(X, \beta)$$

를 생각하자. $(C,p_1,\ldots,p_n,f)$ 위의 $\pi$의 fiber는 $0$번째 marked point의 위치를 나타내는 $C$이고, 그 위에서 $\mathrm{ev}_0$은 $f$이며 $j\geq1$이면 $\mathrm{ev}_j=\mathrm{ev}_j\circ\pi$이다. 정확히는 fiber는 $C$를 $(C,p_\bullet,f)$의 유한한 automorphism group으로 나눈 것이고, 아래의 적분들은 이를 고려한 것이다. [§Stable maps의 moduli space, §§Virtual fundamental class](/ko/math/symplectic_geometry/stable_maps#virtual-fundamental-class){: data-lid="r6y9h" }의 forgetful axiom에 의하여 $[\overline{\mathcal{M}}_{0, n+1}(X, \beta)]^{\mathrm{vir}}=\pi^\ast[\overline{\mathcal{M}}_{0, n}(X, \beta)]^{\mathrm{vir}}$이므로, $\overline{\mathcal{M}}_{0, n+1}(X, \beta)$ 위에서의 적분은 먼저 $\pi$의 fiber를 따라 적분하여 계산할 수 있다. 따라서 $\Phi\in H^\ast(\overline{\mathcal{M}}_{0, n}(X, \beta),\mathbb{Q})$이고 $c\in H^2(\overline{\mathcal{M}}_{0, n+1}(X, \beta),\mathbb{Q})$의 각 fiber $C$ 위에서의 적분이 $\delta$이면

$$\int_{[\overline{\mathcal{M}}_{0, n+1}(X, \beta)]^{\mathrm{vir}}}\pi^\ast\Phi=0,\qquad \int_{[\overline{\mathcal{M}}_{0, n+1}(X, \beta)]^{\mathrm{vir}}}c\cup\pi^\ast\Phi=\delta\int_{[\overline{\mathcal{M}}_{0, n}(X, \beta)]^{\mathrm{vir}}}\Phi\tag{1}$$

이다. ([\[그로모프-위튼 이론\] §Descendant 불변량, ⁋보조정리 5](/ko/math/gromov-witten_theory/descendant_invariants#lem5){: data-lid="2scdc" })

$\pi$에 의해 $\psi_j$가 어떻게 변하는지는 boundary에서 결정된다. $D_{0j}\subseteq\overline{\mathcal{M}}_{0, n+1}(X, \beta)$를 $0$번째와 $j$번째 marked point만이 하나의 contracted component 위에 놓이는 stable map들로 이루어진 divisor라 하자. $D_{0j}$는 각 fiber $C$와 $p_j$에서만 만나므로 $\pi$는 $D_{0j}$를 $\overline{\mathcal{M}}_{0, n}(X, \beta)$로 isomorphic하게 보낸다. $D_{0j}$ 밖에서는 $0$번째 marked point를 잊어도 $p_j$의 근방이 바뀌지 않으므로 $j$번째 cotangent line은 $\pi$로 당긴 것과 같다. $D_{0j}$의 근방에서는 $z$를 $p_j$가 $z=0$인 $C$의 좌표, $t$를 $0$번째 marked point의 좌표라 하면, $t\rightarrow0$일 때 두 marked point가 놓이는 contracted component의 좌표는 $u=z/t$이다. 그럼 $\dd{z}=t\dd{u}$이므로, $C$의 cotangent line의 generator $\dd{z}$는 $\overline{\mathcal{M}}_{0, n+1}(X, \beta)$의 $j$번째 cotangent line의 section으로서 $D_{0j}=\{t=0\}$ 위에서 한 번 사라진다. 이로부터 다음의 *비교 공식*

$$\psi_j=\pi^\ast\psi_j+[D_{0j}]\tag{2}$$

을 얻는다. ([\[그로모프-위튼 이론\] §Descendant 불변량, ⁋보조정리 2](/ko/math/gromov-witten_theory/descendant_invariants#lem2){: data-lid="3c92k" }) 또 $D_{0j}$에서 $0$번째와 $j$번째 marked point가 놓인 component는 세 개의 special point를 갖는 $\mathbb{P}^1$로 고정되어 있어 두 cotangent line은 $D_{0j}$ 위에서 trivial이고, 서로 다른 $D_{0i}$와 $D_{0j}$는 만나지 않으므로

$$\psi_j\cup[D_{0j}]=\psi_0\cup[D_{0j}]=0,\qquad [D_{0i}]\cup[D_{0j}]=0\quad(i\neq j)$$

이다. $a\geq1$이면 $\psi_j^a=\psi_j^{a-1}\cup(\pi^\ast\psi_j+[D_{0j}])$에서 $a\geq2$인 경우 $[D_{0j}]$를 포함하는 항이 사라지므로, 이를 반복하여 $\psi_j^a=\psi_j\cup\pi^\ast\psi_j^{a-1}=\pi^\ast\psi_j^a+[D_{0j}]\cup\pi^\ast\psi_j^{a-1}$이다. 따라서

$$\prod_{j=1}^n \psi_j^{a_j} = \pi^\ast\biggl(\prod_{j=1}^n \psi_j^{a_j}\biggr) + \sum_{j=1}^n [D_{0j}] \cup \pi^\ast\biggl(\psi_j^{a_j - 1} \prod_{i \neq j} \psi_i^{a_i}\biggr)\tag{3}$$

이다. 여기서 $a_j = 0$인 $j$에 대한 항은 없는 것으로 읽는다.

::: 명제 3 (String equation)
$\beta \neq 0$이거나 $n \geq 3$일 때

$$\langle 1, \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n+1, \beta}^X = \sum_{i=1}^n \langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_i - 1}(\alpha_i), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n, \beta}^X$$

이다. 한편 $\beta = 0$, $n = 2$이면 $\langle 1, \alpha_1, \alpha_2 \rangle_{0, 3, 0}^X = \int_X \alpha_1 \cup \alpha_2$이다.
:::

::: 증명
둘째 식은 $\overline{\mathcal{M}}_{0, 3}(X, 0) \cong X$이고 evaluation map들이 모두 $\id_X$라는 것에서 나온다. 상수 map $f$에 대하여 $H^1(\mathbb{P}^1,f^\ast TX)=H^1(\mathbb{P}^1,\mathcal{O})\otimes T_{f(\mathbb{P}^1)}X=0$이므로 이 경우 virtual fundamental class는 $X$의 fundamental class이다.

첫째 식을 보이기 위해 (3)에 $\prod_j\mathrm{ev}_j^\ast\alpha_j$를 곱하여 적분하자. $j\geq1$에 대해 $\mathrm{ev}_j=\mathrm{ev}_j\circ\pi$이므로 첫째 항은 $\pi^\ast\Phi$ 꼴이고 (1)에 의해 그 적분은 $0$이다. $[D_{0j}]$의 각 fiber 위에서의 적분은 $1$이므로, $j$에 대한 항은 (1)에 의해 $\psi_j^{a_j-1}\prod_{i\neq j}\psi_i^{a_i}\prod_i\mathrm{ev}_i^\ast\alpha_i$를 $[\overline{\mathcal{M}}_{0, n}(X, \beta)]^{\mathrm{vir}}$ 위에서 적분한 것이고, 이는 우변의 $j$번째 항이다.
:::

::: 명제 4 (Divisor equation)
$D \in H^2(X, \mathbb{Q})$이고 $\beta \neq 0$일 때

$$\langle D, \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n+1, \beta}^X = (D \cdot \beta) \langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n, \beta}^X + \sum_{j=1}^n \langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_j - 1}(D \cup \alpha_j), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n, \beta}^X$$

이며, 여기서 $D \cdot \beta = \int_\beta D$이다. 모든 $a_i$가 $0$인 primary invariant에서는 우변의 합이 통째로 사라진다.
:::

::: 증명
[명제 3](#prop3){: data-lid="be80x" }과 같이 $D$가 놓인 marked point를 $0$번째라 하고, (3)에 $\mathrm{ev}_0^\ast D \cup \prod_j \mathrm{ev}_j^\ast \alpha_j$를 곱하여 적분하자. $\pi$의 fiber $C$ 위에서 $\mathrm{ev}_0$은 $f$이므로 $\mathrm{ev}_0^\ast D$의 $C$ 위에서의 적분은 $\int_Cf^\ast D=D\cdot\beta$이고, 따라서 (3)의 첫째 항은 (1)에 의해 $D \cdot \beta$의 배수를 준다. 한편 $D_{0j}$ 위에서 $\mathrm{ev}_0 = \mathrm{ev}_j$이므로 $[D_{0j}]\cup\mathrm{ev}_0^\ast D=[D_{0j}]\cup\pi^\ast\mathrm{ev}_j^\ast D$이고, $[D_{0j}]$의 각 fiber 위에서의 적분은 $1$이므로 나머지 항들은 $\tau_{a_j - 1}(D \cup \alpha_j)$를 넣은 invariant들을 준다.
:::

Divisor equation은 $H^2$의 marked point가 본질적으로 intersection number $D \cdot \beta$만큼 invariant를 곱한다는 statement이다. 따라서 $\beta\neq0$인 primary invariant에서 $H^2$의 class들은 언제나 intersection number로 빼낼 수 있다.

::: 명제 5 (Dilaton equation)
$\beta \neq 0$이거나 $n \geq 3$일 때

$$\langle \tau_1(1), \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n+1, \beta}^X = (n - 2) \langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{0, n, \beta}^X$$

이다.
:::

::: 증명
$\tau_1(1)$이 놓인 marked point를 $0$번째라 하고 (3)에 $\psi_0\cup\prod_j\mathrm{ev}_j^\ast\alpha_j$를 곱하여 적분하자. $\psi_0\cup[D_{0j}]=0$이므로 (3)의 첫째 항만 남고, (1)에 의해 $\psi_0$의 fiber $C$ 위에서의 적분을 구하면 된다.

$0$번째 marked point의 좌표 $t$가 $C$의 marked point와 node를 피해 움직이는 동안 $0$번째 cotangent line은 $C$의 cotangent line이고 $\dd{t}$로 생성된다. $p_j$의 근방에서는 위의 contracted component의 좌표 $u=z/t$에서 $0$번째 marked point가 $u=1$에 놓이고, 그 cotangent line의 generator $\dd{u}$는 $z$에 대한 미분 $\dd{z}=t\dd{u}$로부터 $\dd{t}/t$에 대응된다. $C$의 node에서도 $0$번째 marked point는 두 node 사이에 끼어든 contracted component 위에 놓이고, 같은 계산에 의해 generator는 한 branch의 좌표 $x$에 대해 $\dd{x}/x$이다. 따라서 $\psi_0$을 $C$로 제한한 것은 marked point와 node의 preimage들에서 simple pole을 허용한 $1$-form들이 이루는 line bundle의 first Chern class이다. $C$의 각 component $C_i\cong\mathbb{P}^1$ 위에서 이 line bundle의 degree는 $-2$에 $C_i$의 special point의 개수를 더한 것이다. $C$가 $c$개의 component를 가지면 genus가 $0$이므로 node는 $c-1$개이고, 모두 더하면 $-2c+n+2(c-1)=n-2$이다.
:::

## Splitting axiom과 WDVV equation

GW invariant의 가장 강력한 정합성 조건은 *splitting axiom*이며, 그것의 가장 사용 빈도 높은 결과가 *WDVV equation*이다. 도메인 curve의 nodal degeneration boundary에서 virtual class가 splitting되며, 네 개의 marked point를 둘씩 나누는 서로 다른 splitting pattern들이 같은 값을 주어야 한다는 정합 조건이 WDVV equation이다.

우선 genus $0$에서 [§Stable maps의 moduli space, §§Virtual fundamental class](/ko/math/symplectic_geometry/stable_maps#virtual-fundamental-class){: data-lid="bnb8r" }의 splitting axiom을 적분으로 적자. $\{T_a\}$를 $H^\ast(X,\mathbb{C})$의 homogeneous basis라 하고, $\eta_{ab} = \int_X T_a \cup T_b$의 역행렬을 $(\eta^{ab})$라 하자. $H^{\mathrm{odd}}(X)=0$이면 $X\times X$의 diagonal의 class는

$$[\Delta_X]=\sum_{e,f}\eta^{ef}T_e\otimes T_f$$

이다. 양변을 $T_a\otimes T_b$와 곱하여 적분하면 모두 $\eta_{ab}$이기 때문이다. $\{1,\ldots,n\}=S_1\sqcup S_2$이고 $\lvert S_1\rvert,\lvert S_2\rvert\geq2$일 때, node 하나가 $S_1$의 marked point와 $S_2$의 marked point를 가르는 curve들이 이루는 $\overline{\mathcal{M}}_{0,n}$의 boundary divisor의 class를 $\overline{\mathcal{M}}_{0,n}(X,\beta)$로 당긴 것을 $[D_{S_1\vert S_2}]$라 하자. 그럼 splitting axiom은

$$\int_{[\overline{\mathcal{M}}_{0,n}(X,\beta)]^{\mathrm{vir}}}[D_{S_1\vert S_2}]\cup\prod_{i=1}^n\mathrm{ev}_i^\ast\alpha_i=\sum_{\beta_1+\beta_2=\beta}\sum_{e,f}\eta^{ef}\langle \alpha_{S_1},T_e\rangle_{0,\lvert S_1\rvert+1,\beta_1}^X\langle T_f,\alpha_{S_2}\rangle_{0,\lvert S_2\rvert+1,\beta_2}^X\tag{4}$$

이다. 여기서 $\alpha_{S_1}$은 $i\in S_1$인 $\alpha_i$들을 나열한 것이고, $T_e$와 $T_f$는 node의 두 branch가 $X$의 같은 점으로 간다는 조건 $[\Delta_X]$에서 나온다. $X$가 $\mathbb{P}^n$과 같은 homogeneous variety이면 (4)는 virtual fundamental class 없이 증명할 수 있고 ([\[그로모프-위튼 이론\] §그로모프-위튼 불변량, ⁋명제 5](/ko/math/gromov-witten_theory/gromov-witten_invariants#prop5){: data-lid="u0k8r" }), 일반적인 $X$에 대해서는 우리가 증명 없이 받아들인 splitting axiom이다.

이제 모든 $\beta$에 대한 invariant들을 한꺼번에 다루기 위해 effective class $\beta$마다 형식적인 변수 $q^\beta$를 도입하고 $q^0=1$, $q^\beta q^{\beta'}=q^{\beta+\beta'}$이라 하자. 이들을 *Novikov variable<sub>노비코프 변수</sub>*이라 부르고, $q^\beta$들의 형식적인 급수 $\sum_\beta a_\beta q^\beta$, $a_\beta\in\mathbb{C}$들이 이루는 ring을 $\Lambda$로 적는다. $J$를 하나 고정하면 임의의 $C$에 대해 $\omega\cdot\beta\leq C$인 effective class $\beta$는 유한 개이므로 ([§J-holomorphic curves, §§Energy identity](/ko/math/symplectic_geometry/j_holomorphic_curves#energy-identity){: data-lid="s8b5m" }) 주어진 $\beta$를 $\beta_1+\beta_2$로 쓰는 방법도 유한하고, 따라서 $\Lambda$의 곱셈은 잘 정의된다. 다음 명제의 $F$는 $t^a$들을 변수로 하고 $\Lambda$를 계수로 하는 형식적 급수이다.

::: 명제 6 (WDVV equation, genus-0)
Gromov-Witten potential

$$F(t) := \sum_{n \geq 3,\, \beta} \frac{1}{n!} \langle t, \ldots, t \rangle_{0, n, \beta}^X\, q^\beta,\qquad t = \sum_a t^a T_a \in H^\ast(X, \mathbb{C})$$

은 다음 *Witten-Dijkgraaf-Verlinde-Verlinde equation*을 만족한다.

$$\sum_{e, f} \partial_a \partial_b \partial_e F\, \eta^{ef}\, \partial_f \partial_c \partial_d F = \sum_{e, f} \partial_a \partial_c \partial_e F\, \eta^{ef}\, \partial_f \partial_b \partial_d F$$

여기서 $t^a$와 $q^\beta$는 형식적 변수이고 $\partial_a = \partial / \partial t^a$이며, $\eta_{ab} = \int_X T_a \cup T_b$는 Poincaré pairing, $(\eta^{ab})$는 그 역행렬이다. 이는 $H^{\mathrm{odd}}(X) = 0$일 때의 식이며, 일반적으로는 홀수차 $T_a$에 대응하는 $t^a$들을 서로 anticommute하는 변수로 두면 $T_a, T_b, T_c, T_d$의 degree로 정해지는 부호를 우변에 붙인 같은 등식이 성립한다.
:::

::: 증명
$H^{\mathrm{odd}}(X) = 0$인 경우를 보인다. 일반적인 경우는 증명 없이 받아들인다. 증명은 map과 뒤의 $m$개의 marked point를 잊고 domain을 안정화하는 forgetful map $\pi : \overline{\mathcal{M}}_{0, 4+m}(X, \beta) \rightarrow \overline{\mathcal{M}}_{0, 4} \cong \mathbb{P}^1$에서 출발한다. $\{a, b\} \vert \{c, d\}$ splitting과 $\{a, c\} \vert \{b, d\}$ splitting에 대응하는 $\overline{\mathcal{M}}_{0, 4}$의 두 boundary point는 $\mathbb{P}^1$의 두 점이므로 같은 cohomology class를 갖고, 따라서 이를 $\pi$로 당긴 $\overline{\mathcal{M}}_{0, 4+m}(X, \beta)$의 두 class도 같다. $\pi$는 $\overline{\mathcal{M}}_{0,4+m}$을 거치고, 첫째 boundary point를 $\overline{\mathcal{M}}_{0,4+m}$으로 당긴 것은 처음 두 marked point가 $S_1$에, 다음 두 marked point가 $S_2$에 속하는 모든 분할 $S_1\sqcup S_2$에 대한 boundary divisor들의 합이다. 처음 네 marked point에 $T_a, T_b, T_c, T_d$를, 나머지에 $t$를 넣고 각각의 분할에 (4)를 적용하자. 나머지 $m$개의 marked point 중 $m_1$개가 $S_1$에 속하는 분할은 $\binom{m}{m_1}$개이므로, 이 class와의 적분은

$$\sum_{\beta_1 + \beta_2 = \beta}\sum_{m_1 + m_2 = m} \binom{m}{m_1} \sum_{e, f} \langle T_a, T_b, T_e, \underbrace{t, \ldots, t}_{m_1} \rangle_{0, m_1 + 3, \beta_1}^X \eta^{ef} \langle T_f, T_c, T_d, \underbrace{t, \ldots, t}_{m_2} \rangle_{0, m_2 + 3, \beta_2}^X$$

이고, 둘째 boundary point에서 얻는 적분은 여기에서 $b$와 $c$를 바꾼 것이다. 양쪽에 $q^\beta/m!$을 곱하여 모든 $m$과 $\beta$에 대해 더하면, $\frac{1}{m!}\binom{m}{m_1} = \frac{1}{m_1! m_2!}$이고

$$\partial_a \partial_b \partial_e F = \sum_{k \geq 0, \beta} \frac{1}{k!} \langle T_a, T_b, T_e, \underbrace{t, \ldots, t}_{k} \rangle_{0, k+3, \beta}^X q^\beta$$

이므로 원하는 등식을 얻는다.
:::

{% diagram Math/Symplectic_Geometry/Gromov_Witten_Invariants-1.svg width="35.23em" alt="WDVV equation의 기하적 출처: M̄_{0,4}(X,β)의 두 boundary divisor {a,b}|{c,d}와 {a,c}|{b,d}에서 곡선은 node 하나로 만나는 두 P^1이고 degree가 β_1+β_2=β로 나뉜다" %}

## Quantum cohomology

WDVV equation의 가장 중요한 직접적 응용은 *quantum cohomology*의 구성이다. $F$의 세 번째 도함수들을 structure constant로 하는 곱셈을 정의하면, WDVV equation은 이 곱셈의 결합법칙이 된다.

::: 정의 7 (Quantum cohomology)
$X$의 *big quantum product<sub>큰 양자 곱</sub>* $\circ_t: H^\ast(X,\mathbb{C}) \otimes_\mathbb{C} H^\ast(X,\mathbb{C}) \rightarrow H^\ast(X,\mathbb{C})\otimes_\mathbb{C}\Lambda[[t^0,\ldots,t^N]]$은 다음으로 정의된다.

$$T_a \circ_t T_b := \sum_{c, d}\, \partial_a \partial_b \partial_c F(t)\, \eta^{cd}\, T_d$$

여기서 $F(t)$는 Gromov-Witten potential이고 $\{ T_0=1,T_1,\ldots,T_N \}$은 $H^\ast(X,\mathbb{C})$의 homogeneous basis이다. $\circ_t$를 $\Lambda[[t^0,\ldots,t^N]]$-bilinear하게 확장하면, WDVV equation에 의해 $\circ_t$는 associative이고, $F$의 편미분의 순서를 바꿀 수 있으므로 graded commutative이다. 특히 $H^{\mathrm{odd}}(X) = 0$이면 commutative이다. $t=0$에서의 곱셈 $\circ_0$을 *small quantum product<sub>작은 양자 곱</sub>* $\star_q$라 부르며, 이는 $\Lambda$에 계수를 갖는다.
:::

결합법칙과 WDVV equation의 관계를 $H^{\mathrm{odd}}(X)=0$일 때 확인하자. 정의를 두 번 적용하고 $\sum_g\eta^{fg}\eta_{gd}=\delta^f_d$를 쓰면

$$\int_X((T_a\circ_tT_b)\circ_tT_c)\cup T_d=\sum_{e,f}\partial_a\partial_b\partial_eF\eta^{ef}\partial_f\partial_c\partial_dF$$

이다. 또 $\circ_t$는 commutative이므로 $T_a\circ_t(T_b\circ_tT_c)=(T_b\circ_tT_c)\circ_tT_a$이고, 이를 $T_d$와 곱하여 적분한 것은 우변에서 $a,b,c$를 각각 $b,c,a$로 바꾼 $\sum_{e,f}\partial_b\partial_c\partial_eF\eta^{ef}\partial_f\partial_a\partial_dF$이다. 두 값이 같다는 것은 [명제 6](#prop6){: data-lid="xxtno" }의 등식에서 $a$와 $b$의 이름을 맞바꾼 것이고, Poincaré pairing은 nondegenerate이므로 결합법칙은 WDVV equation과 동치이다.

$F(t)$는 형식적 급수이므로 $\circ_t$의 $t$에 $H^\ast(X,\mathbb{C})$의 원소를 대입하는 것은 이 급수가 수렴할 때에만 뜻을 갖는다. 수렴하는 경우 $(H^\ast(X,\mathbb{C}), \circ_t)$은 수렴 영역의 $t$로 매개되는 graded commutative, associative algebra들의 family를 이룬다. $\beta\neq0$인 모든 $q^\beta$에 $0$을 대입하면 small quantum product는 classical cup product가 되며, $\star_q$의 비자명한 항들은 $X$ 위의 rational curve에서 나온다. 한편 $\deg T_a=2$인 방향의 $t^a$는 새로운 변수를 더하지 않는다. $\beta\neq0$인 primary invariant에 $H^2$의 원소 $D$를 $k$번 더 넣으면 [명제 4](#prop4){: data-lid="vyuhf" }에 의해 $(D\cdot\beta)^k$이 곱해지므로, $1/k!$을 곱해 더하면 그 효과는 $q^\beta$를 $e^{D\cdot\beta}q^\beta$로 바꾸는 것과 같다.

## $\mathbb{P}^n$의 GW invariant 예시

::: 예시 8 ($X = \mathbb{P}^n$)
$\mathbb{P}^n$의 cohomology basis는 $\{ 1, H, H^2, \ldots, H^n \}$이고 effective curve class는 $d H^\vee$ ($d \geq 0$)로 매개된다. Marked point가 $m$개인 moduli $\overline{\mathcal{M}}_{0, m}(\mathbb{P}^n, d)$의 expected dimension은 $d(n+1) + n - 3 + m$이다.

가장 기본적인 GW invariant는 *line counting*이다. $d = 1$일 때, $\mathbb{P}^n$ 안의 직선 중 두 generic point를 지나는 것은 유일하다. 이는

$$\langle H^n, H^n \rangle_{0, 2, 1}^{\mathbb{P}^n} = 1$$

으로 표현된다. 이 등식을 확인하자. Euler sequence에 의해 $T\mathbb{P}^n$은 $\mathcal{O}(1)^{n+1}$의 quotient이므로 genus $0$의 모든 stable map $f:C\rightarrow\mathbb{P}^n$에 대해 $H^1(C,f^\ast T\mathbb{P}^n)=0$이고, 따라서 $\overline{\mathcal{M}}_{0,m}(\mathbb{P}^n,d)$는 expected dimension을 갖는 smooth space이며 그 virtual fundamental class는 보통의 fundamental class이다. ([\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋명제 5](/ko/math/gromov-witten_theory/moduli_of_stable_maps#prop5){: data-lid="j0fu8" }) $m=2$, $d=1$일 때 그 차원은 $2n$이고, 이는 $\mathbb{P}^n\times\mathbb{P}^n$의 차원과 같다. Degree $1$ stable map은 한 component를 직선으로 isomorphic하게 보내고 나머지 component들에서 상수인데, 이러한 component가 있으면 stability에 의해 두 marked point가 모두 그 위에 놓여 image가 같아진다. 그러므로 서로 다른 두 점 $(x,y)$ 위에서 $(\mathrm{ev}_1,\mathrm{ev}_2):\overline{\mathcal{M}}_{0,2}(\mathbb{P}^n,1)\rightarrow\mathbb{P}^n\times\mathbb{P}^n$의 fiber는 $x,y$를 지나는 유일한 직선이 주는, 자명하지 않은 automorphism이 없는 점 하나이다. $\overline{\mathcal{M}}_{0,2}(\mathbb{P}^n,1)$이 smooth이므로 generic smoothness에 의해 일반적인 $(x,y)$ 위에서 이 점은 multiplicity $1$로 세어지고, 따라서 $(\mathrm{ev}_1,\mathrm{ev}_2)$의 degree는 $1$이다. $H^n$은 점의 class이므로 위의 적분은 이 degree와 같다 (한 점을 지날 조건이 각각 codimension $n$이므로 둘을 합하면 $\overline{\mathcal{M}}_{0, 2}(\mathbb{P}^n, 1)$의 expected dimension $2n$과 정확히 맞아 떨어진다).

$\mathbb{P}^2$에서 5개의 generic point를 지나는 conic ($d = 2$)의 개수는 고전적으로 $1$이며, [\[그로모프-위튼 이론\] §그로모프-위튼 불변량, §§그로모프-위튼 불변량](/ko/math/gromov-witten_theory/gromov-witten_invariants#그로모프-위튼-불변량){: data-lid="8tesf" }에서 확인한 것과 같이 $\mathbb{P}^2$에서 $3d-1$개의 generic point를 지나는 degree $d$ rational curve의 개수 $N_d$는 GW invariant와 일치하므로

$$\langle H^2, H^2, H^2, H^2, H^2 \rangle_{0, 5, 2}^{\mathbb{P}^2} = 1$$

이다. 일반적인 $d$에 대한 *Kontsevich's recursion formula*는 [명제 6](#prop6){: data-lid="3vwcj" }으로부터 도출되며, 이는 $d\geq2$에 대하여

$$N_d=\sum_{\substack{d_1+d_2=d\\ d_1,d_2\geq1}}N_{d_1}N_{d_2}\left[d_1^2d_2^2\binom{3d-4}{3d_1-2}-d_1^3d_2\binom{3d-4}{3d_1-1}\right]$$

이다. ([\[그로모프-위튼 이론\] §그로모프-위튼 불변량, ⁋정리 7](/ko/math/gromov-witten_theory/gromov-witten_invariants#thm7){: data-lid="qsn2l" }) $N_1=1$에서 시작하면 $N_2=1$, $N_3=12$이고, $\mathbb{P}^2$의 rational curve counting이 모두 결정된다.
:::

[명제 6](#prop6){: data-lid="xttgj" }의 WDVV equation에 의해 $\mathbb{P}^2$의 *모든* genus-0 rational curve count가 $d = 1$ case ($= 1$)로부터 재귀적으로 결정된다는 것이 Kontsevich (1994)의 유명한 결과이다.

## 더 멀리: virtual class와 비-symplectic extension

$X$가 Calabi-Yau ($c_1(TX) = 0$)일 때 expected dimension은 $g, n$에만 의존하며, 일반적으로 $\dim X = 3$이면 genus $0$ point-free invariant가 *유한 개의 rational curve*를 세는 enumerative 의미를 갖는다.

Higher genus 및 K-theoretic extension (Givental, Lee, Okounkov), open/relative GW invariant (Solomon), generalized Donaldson-Thomas invariant (Joyce-Song), GW invariant와 Donaldson-Thomas invariant의 동치 (MNOP conjecture) 등은 본 글의 범위를 넘어선다.

---

**참고문헌**

**[KM]** M. Kontsevich, Yu. Manin, *Gromov-Witten classes, quantum cohomology, and enumerative geometry*, Comm. Math. Phys. **164** (1994), 525--562.  
**[RT]** Y. Ruan, G. Tian, *A mathematical theory of quantum cohomology*, J. Differential Geom. **42** (1995), 259--367.  
**[BF]** K. Behrend, B. Fantechi, *The intrinsic normal cone*, Invent. Math. **128** (1997), 45--88.  
**[MS]** D. McDuff, D. Salamon, *J-holomorphic Curves and Symplectic Topology*, AMS Colloquium Publications **52**, 2nd ed., 2012.  
**[HKKPTVVZ]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.
