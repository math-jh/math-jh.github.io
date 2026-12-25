---
title: "Stable maps의 moduli space"
description: "J-복소정칙 곡선의 마디 극한을 다루는 안정사상의 정의와 안정성 조건부터 모듈라이 공간의 컴팩트성, 차원 계산, 가상 기본류의 존재까지 정리한다."
excerpt: "안정사상의 정의와 모듈라이 공간의 컴팩트성, 가상 기본류"

categories: [Math / Symplectic Geometry]
permalink: /ko/math/symplectic_geometry/stable_maps
sidebar: 
    nav: "symplectic_geometry-ko"

date: 2023-06-10
weight: 9

published: false
---

[§J-holomorphic curves, ⁋명제 8](/ko/math/symplectic_geometry/j_holomorphic_curves#prop8){: data-lid="xwyeb" }은 J-holomorphic curve의 sequence가 일반적으로 smooth limit을 갖지 않으며 *nodal* limit이 발생할 수 있음을 시사한다. 이 nodal limit을 정합적으로 다루는 객체가 *stable map*이며, 그것이 만드는 moduli space $\overline{\mathcal{M}}_{g, n}(X, \beta)$가 Gromov-Witten 이론의 토대가 된다. Kontsevich-Manin (1994)에 의해 algebraic 측면에서, Li-Tian과 Fukaya-Ono (1996–1999)에 의해 symplectic 측면에서 정합적으로 구성되었다.

본 글에서는 stable map의 정의, moduli space의 compactness, expected dimension의 계산, 그리고 virtual fundamental class의 존재까지 간략히 정리한다.

## Stable nodal curve

먼저 도메인 측 도구를 정비한다.

::: 정의 1
Genus $g$, $n$개의 marked points를 갖는 *prestable curve* $(C, p_1, \ldots, p_n)$이란

- $C$는 connected complete (algebraic 또는 complex analytic) curve로, *node<sub>마디</sub>*만을 singularity로 가진다 (즉, 각 singular point의 local model이 $\{xy = 0\} \subseteq \mathbb{C}^2$).
- $p_1, \ldots, p_n \in C$는 distinct smooth points (즉 node가 아닌 점).
- $g = h^1(C, \mathcal{O}_C) = p_a(C)$가 arithmetic genus.
:::

$C$의 *normalization*은 각 node에서 만나는 두 branch를 떼어내어 얻는 smooth curve와 그로부터 $C$로의 map이다. 각 *irreducible component* $C_i$는 normalization하면 connected smooth curve가 되며, $C$의 dual graph는 vertex가 component, edge가 node인 graph이다. $C$의 component가 $c$개, node가 $\delta$개이고 $C_i$의 normalization의 genus가 $g_i$이면

$$g=\sum_{i=1}^cg_i+\delta-c+1$$

이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="ppbhp" }) 여기서 $\delta-c+1$은 connected graph인 dual graph의 first Betti number이므로, $g$는 component들의 genus와 dual graph의 독립적인 cycle의 개수를 더한 것이다.

::: 정의 2
Prestable curve $(C, p_1, \ldots, p_n)$이 *stable<sub>안정</sub>*이라 함은, automorphism group $\mathrm{Aut}(C, p_1, \ldots, p_n)$이 *유한*함을 의미한다. 등가적으로:

- Normalization의 genus가 $0$인 component $C_i$는 normalization 위에서 적어도 $3$개의 special points (marked point와 node의 preimage)를 가짐.
- Normalization의 genus가 $1$인 component는 normalization 위에서 적어도 $1$개의 special point를 가짐.
:::

특히 component가 자기 자신과 만나는 node는 두 번 센다. 가령 marked point 하나를 갖는 nodal cubic은 normalization $\mathbb{P}^1$ 위에서 세 개의 special point를 가지므로 stable이다.

{% diagram Math/Symplectic_Geometry/Stable_Maps_Moduli-1.svg width="30.84em" alt="다섯 marked point를 갖는 nodal curve와 그 dual graph: vertex는 component(안의 수는 genus), edge는 node, half-edge는 marked point이며, special point가 둘뿐인 genus 0 component는 unstable이다" %}

Stability 조건은 *moduli problem이 well-posed*하기 위한 최소 조건이다. Genus $0$의 경우 $\mathrm{Aut}(\mathbb{P}^1) = \mathrm{PGL}_2(\mathbb{C})$는 3-transitive하므로 3개의 점이 finiteness를 강제한다. Genus $1$의 경우 translation들이 무한히 많은 automorphism을 주지만 한 점을 고정하면 유한 개만 남고, genus가 $2$ 이상이면 $0$이 아닌 holomorphic vector field가 없어 automorphism group이 이미 유한하므로 추가조건이 없다. ([\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, §§안정사상](/ko/math/gromov-witten_theory/moduli_of_stable_maps#안정사상){: data-lid="mi8zr" }) 서로 다른 component나 한 node의 두 branch를 맞바꾸는 방법은 유한하므로, automorphism group 전체의 유한성은 각 component에서의 이 조건과 같다.

Deligne-Mumford는 1969년 genus가 $2$ 이상이고 marked point가 없는 stable curve들의 moduli space $\overline{\mathcal{M}}_g$가 smooth proper *Deligne-Mumford stack*임을 보였고, marked point가 있는 stable curve들의 moduli space $\overline{\mathcal{M}}_{g, n}$은 Knudsen이 1983년에 다루었다. Deligne-Mumford stack은 각 점의 automorphism group이 유한한 quotient로 국소적으로 기술되는 공간이다. ([\[스택\] §대수적 스택, ⁋정의 6](/ko/math/stacks/algebraic_stacks#def6){: data-lid="0e5ul" }) $\overline{\mathcal{M}}_{g,n}$은 $2g-2+n>0$일 때, 즉 $g \geq 2$이거나 $g = 1$이고 $n \geq 1$이거나 $g = 0$이고 $n \geq 3$일 때 정의되며, 그 dimension은 $3g - 3 + n$이다. ([\[곡선의 모듈라이\] §Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="o570y" })

## Stable map의 정의

::: 정의 3
Symplectic manifold (또는 smooth projective variety) $X$, genus $g \geq 0$, $n \geq 0$, homology class $\beta \in H_2(X, \mathbb{Z})$가 주어졌다고 하자. *Genus $g$, $n$-marked, $\beta$-class stable map*이란

$$(C, p_1, \ldots, p_n, f),\qquad f: C \rightarrow X$$

으로 다음 조건을 만족한다.

- $(C, p_1, \ldots, p_n)$은 genus $g$의 prestable curve.
- $f$는 $J$-holomorphic (또는 algebraic하게는 morphism).
- $f_\ast [C] = \beta \in H_2(X, \mathbb{Z})$.
- *Stability<sub>안정성</sub>*: 모든 *contracted* component $C_i$ ($f\vert_{C_i}$가 상수 map)에 대해, $C_i$의 normalization의 automorphism 중 그 위의 special point들, 즉 marked point와 node의 preimage들을 각각 고정하는 것이 유한 개 (즉 [정의 2](#def2){: data-lid="r11t8" }의 genus와 special point의 개수에 대한 조건을 $C_i$가 만족).

두 stable map $(C, p_\bullet, f)$와 $(C', p'_\bullet, f')$이 *isomorphic*이라 함은 marked points와 map을 보존하는 isomorphism $\phi: C \xrightarrow{\sim} C'$이 존재함을 말한다.
:::

Stability 조건은 *non-contracted* component에서는 자동으로 성립한다 ($f\vert_{C_i}$가 non-constant면 그것이 finiteness를 보장). Contracted component에 대해서만 prestable curve의 stability 조건을 부과한다. 따라서 이 조건은 marked point들과 $f$를 보존하는 $C$의 automorphism이 유한 개라는 것과 같다.

Symplectic manifold의 경우에는 $\omega$-compatible almost complex structure $J$를 하나 고정하고, 이를 표기에 적지 않는다.

## Moduli space의 compactness

::: 명제 4 (Compactness)
$(X, \omega)$가 compact symplectic manifold일 때, *genus $g$, $n$-marked, $\beta$-class stable map들의 isomorphism class 집합*

$$\overline{\mathcal{M}}_{g, n}(X, \beta) := \big\{ (C, p_\bullet, f) \big\} \big/ \sim$$

은 Gromov 수렴이 주는 topology에 대하여 compact (Hausdorff) topological space를 이룬다.
:::

여기서 Gromov 수렴은 [§J-holomorphic curves, §§Gromov compactness](/ko/math/symplectic_geometry/j_holomorphic_curves#gromov-compactness){: data-lid="ki26k" }에서 정의한 것으로, isomorphic한 stable map으로 바꾸어도 바뀌지 않으므로 isomorphism class들의 sequence에 대해서도 뜻을 갖는다. 이것이 주는 topology란, subset $F\subseteq\overline{\mathcal{M}}_{g, n}(X, \beta)$가 closed인 것을 $F$의 원소들의 sequence가 Gromov 수렴하면 그 극한도 $F$에 속한다는 것으로 정의한 topology이다. 이 topology에서 sequence가 수렴하는 것은 Gromov 수렴하는 것과 같다. 우리는 이 사실과 [명제 4](#prop4){: data-lid="m4rn2" }를 증명 없이 받아들이고, 그 논증의 골격만 설명한다.

Compactness는 [§J-holomorphic curves, ⁋명제 8](/ko/math/symplectic_geometry/j_holomorphic_curves#prop8){: data-lid="odwrt" }을 domain의 complex structure가 변하는 sequence와 이미 nodal인 stable map들의 sequence까지 일반화하는 것이다. Homology class $\beta$가 fixed이므로 이러한 sequence의 energy는 uniformly bounded이다. Domain에 marked point를 추가하여 stable curve로 만들면 Deligne-Mumford moduli space $\overline{\mathcal{M}}_{g, m}$의 compactness에 의해 부분수열의 domain들이 nodal curve로 수렴하고, 그 node들의 바깥에서는 [§J-holomorphic curves, ⁋명제 8](/ko/math/symplectic_geometry/j_holomorphic_curves#prop8){: data-lid="i0ggl" }과 같이 reparametrization과 bubble formation 후 map들이 수렴한다. Node로 좁아지는 neck 위에서는 $J$-holomorphic cylinder의 energy가 작으면 그 image의 직경도 작으므로, 양쪽의 극한이 node에서 이어져 stable map을 이룬다. Hausdorff성은 이 수렴의 극한이 isomorphism을 제외하고 유일하다는 것에서 나오며, 여기에 stability 조건이 쓰인다. 가령 상수가 아닌 J-holomorphic map $f:\mathbb{P}^1\rightarrow X$ 하나로 이루어진 상수 sequence의 극한으로, special point가 하나뿐인 contracted component를 $\mathbb{P}^1$에 붙인 것도 허용한다면 극한은 유일하지 않다.

## Evaluation map과 cotangent line bundle

$\overline{\mathcal{M}}_{g, n}(X, \beta)$ 위에는 두 가지 핵심 natural map이 있다.

**Evaluation map.** $i$번째 marked point에서의 evaluation

$$\mathrm{ev}_i: \overline{\mathcal{M}}_{g, n}(X, \beta) \rightarrow X,\qquad (C, p_\bullet, f) \mapsto f(p_i)$$

**Forgetful map.** $2g-2+n>0$이면 map $f$를 forget하고 도메인만 남겨 $\overline{\mathcal{M}}_{g, n}(X, \beta) \rightarrow \overline{\mathcal{M}}_{g, n}$을 얻는다. 또 $n\geq1$이고, $\beta\neq0$이거나 $2g-2+(n-1)>0$이면 marked point 하나를 forget하여 $\overline{\mathcal{M}}_{g, n}(X, \beta) \rightarrow \overline{\mathcal{M}}_{g, n-1}(X, \beta)$을 얻는다. 어느 경우든 자료를 잊고 나면 stability 조건을 만족하지 않는 component가 생길 수 있으므로, 이러한 component를 한 점으로 수축하는 것을 stable해질 때까지 반복한다. 이 과정을 *stabilization*이라 부른다. 두 조건은 target이 존재하기 위해 필요한 것으로, 가령 $\overline{\mathcal{M}}_{0, 3}(X, 0)\cong X$이지만 $\overline{\mathcal{M}}_{0, 2}(X, 0)=\emptyset$이다.

**Cotangent line bundle (psi class).** $i$번째 marked point에서의 cotangent line의 first Chern class

$$\psi_i := c_1(\mathbb{L}_i) \in H^2(\overline{\mathcal{M}}_{g, n}(X, \beta), \mathbb{Q})$$

여기서 $\mathbb{L}_i$의 fiber over $(C, p_\bullet, f)$는 $T^\ast_{p_i} C$이다. $\psi$ class는 *gravitational descendant* Gromov-Witten invariant의 정의에 사용된다.

## Expected dimension

$\overline{\mathcal{M}}_{g, n}(X, \beta)$의 *expected* (또는 *virtual*) dimension은 방정식 $\bar{\partial}_Jf=0$의 linearization으로부터 정의된다. 먼저 domain $C$가 smooth하다 하고 그 complex structure를 고정하자. $f$를 $f^\ast TX$의 section $\xi$의 방향으로 움직일 때 $\bar{\partial}_Jf$의 일차적인 변화를 대응시키는 linear operator

$$D_f:\Omega^0(C,f^\ast TX)\rightarrow\Omega^{0,1}(C,f^\ast TX)$$

를 생각하면, $\ker D_f$는 방정식을 일차까지 만족하면서 $f$를 움직이는 방향들, 즉 $f$의 *first-order deformation*들의 공간이다. 이러한 방향이 실제 해들의 family로 이어지지 않을 수 있는데, $\coker D_f$가 $0$이면 implicit function theorem에 의하여 $f$ 근방의 해들은 $\ker D_f$를 tangent space로 갖는 manifold를 이룬다. 일반적으로는 $f$ 근방의 해들이 $\ker D_f$의 원점 근방에서 $\coker D_f$에 값을 갖는 함수의 zero set으로 나타나며, 이러한 이유로 $\coker D_f$를 *obstruction space*라 부른다. 즉 $\dim\ker D_f-\dim\coker D_f$는 변수의 개수에서 방정식의 개수를 뺀 것이다.

$X$가 complex manifold이면 $D_f$는 holomorphic vector bundle $f^\ast TX$의 $\bar{\partial}$-operator이므로, 그 kernel과 cokernel은 Dolbeault cohomology $H^0(C,f^\ast TX)$와 $H^1(C,f^\ast TX)$이다. 일반적인 $J$에 대하여 $D_f$는 $f^\ast TX$의 어떤 $\bar{\partial}$-operator와 미분을 포함하지 않는 항만큼만 다르고, 이러한 항은 kernel과 cokernel의 차원의 차를 바꾸지 않는다. 따라서 이 경우에도 $H^0(C,f^\ast TX)$, $H^1(C,f^\ast TX)$을 이 $\bar{\partial}$-operator에 대한 것으로 읽으면 두 차원의 차는 같다. $C$가 nodal이면 각 component 위의 section들로서 node에서의 값이 같은 것들에 대해 같은 것을 생각한다.

여기에 domain이 움직이는 방향을 더하고 domain의 reparametrization을 뺀

$$\mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{g, n}(X, \beta)=\dim H^0(C, f^\ast TX) - \dim H^1(C, f^\ast TX) + \dim \mathrm{Def}(C, p_\bullet) - \dim \mathrm{Aut}(C, p_\bullet)$$

이 expected dimension의 정의이다. 여기서 $\mathrm{Def}(C, p_\bullet)$는 domain의 first-order deformation들의 공간이고, $\mathrm{Aut}(C, p_\bullet)$는 domain의 automorphism group으로, 이를 따라 $f$를 reparametrize한 것은 같은 stable map이므로 그 차원을 뺀다. $X$가 smooth projective variety이면 네 항은 stable map의 deformation space와 obstruction space를 계산하는 하나의 exact sequence에 놓인다. ([\[그로모프-위튼 이론\] §안정사상들의 모듈라이 공간, ⁋명제 4](/ko/math/gromov-witten_theory/moduli_of_stable_maps#prop4){: data-lid="3pt8g" })

::: 명제 5 (Expected dimension)
$X$가 complex dimension $d$일 때

$$\mathrm{vdim}_\mathbb{C} \overline{\mathcal{M}}_{g, n}(X, \beta) = \int_\beta c_1(TX) + (d - 3)(1 - g) + n$$

이다.
:::

::: 증명
$C$의 component의 개수를 $c$, node의 개수를 $\delta$, $C_i$의 normalization의 genus를 $g_i$, $\beta_i=f_\ast[C_i]$라 하자. 각 $C_i$의 normalization 위에서 $f^\ast TX$는 rank $d$, degree $\int_{\beta_i}c_1(TX)$의 complex vector bundle이므로 Riemann-Roch에 의하여 $\dim H^0-\dim H^1$은 $\int_{\beta_i}c_1(TX)+d(1-g_i)$이다. Node마다 두 branch에서의 값이 같다는 조건이 $d$개씩 붙으므로

$$\dim H^0(C, f^\ast TX) - \dim H^1(C, f^\ast TX)=\sum_{i=1}^c\left(\int_{\beta_i}c_1(TX)+d(1-g_i)\right)-d\delta=\int_\beta c_1(TX)+d(1-g)$$

이다. 마지막 등식은 $g=\sum_ig_i+\delta-c+1$에서 나온다. 한편 $n$-pointed prestable curve의 deformation 차원에서 automorphism 차원을 뺀 값은 $3g - 3 + n$이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋따름정리 6](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#cor6){: data-lid="tqzjz" }) 둘을 더하면 위 공식이 나온다.
:::

$X$가 Calabi-Yau ($c_1 = 0$) 이고 $g = 0$, $n = 0$이면 $\mathrm{vdim} = d - 3$이므로, $d = 3$ (Calabi-Yau 3-fold)에서 $\mathrm{vdim} = 0$이 되어 *유한 개의 점*을 세는 enumerative problem이 된다.

## Virtual fundamental class

$\overline{\mathcal{M}}_{g, n}(X, \beta)$은 일반적으로 *singular*이며 *actual* dimension이 expected dimension과 다를 수 있다 (예: excess intersection으로 더 큼). 그럼에도 불구하고, deformation-obstruction theory의 정교한 사용을 통해 *virtual fundamental class*

$$[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}} \in H_{2 \mathrm{vdim}}(\overline{\mathcal{M}}_{g, n}(X, \beta), \mathbb{Q})$$

가 정합적으로 construct된다.

::: 명제 6 (Virtual fundamental class)
Li-Tian, Behrend-Fantechi (algebraic case), Fukaya-Ono, Ruan, Siebert (symplectic case) 등에 의해, moduli space $\overline{\mathcal{M}}_{g, n}(X, \beta)$ 위에 *virtual fundamental class* $[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}}$가 잘 정의되며, expected dimension의 homology class를 이룬다.
:::

Virtual fundamental class의 정확한 construction은 매우 기술적이며, 본 글의 범위를 넘어선다 ([LT], [BF], [FO]). 핵심 idea: actual moduli space가 너무 큰 경우, *obstruction bundle*의 *Euler class*를 곱하여 expected dimension의 cycle을 인공적으로 만들어낸다. 모든 점에서 obstruction space가 $0$이어서 moduli space가 expected dimension의 smooth space, 정확히는 유한한 automorphism group을 기억하는 orbifold가 되는 경우에는 $[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}} = [\overline{\mathcal{M}}_{g, n}(X, \beta)]$이다.

Virtual fundamental class는 다음의 핵심 성질을 만족한다. [명제 6](#prop6){: data-lid="xghj6" }과 마찬가지로 이들도 증명 없이 받아들인다.

- **Deformation invariance:** $X$의 complex/symplectic structure의 deformation 하에 invariant. 특히 virtual fundamental class 위에서의 적분은 $J$의 선택에 의존하지 않는다.
- **Splitting axiom:** 분할 $\{1,\ldots,n\}=S_1\sqcup S_2$와 $g=g_1+g_2$가 $S_1,S_2\neq\emptyset$이고 $2g_i-1+\lvert S_i\rvert>0$이도록 주어졌을 때, domain이 node 하나에서 genus $g_1$, $g_2$의 두 curve로 나뉘고 $S_1$, $S_2$의 marked point가 각각에 놓이는 stable curve들이 이루는 $\overline{\mathcal{M}}_{g,n}$의 boundary divisor를 생각하자. 이 divisor의 class를 forgetful map으로 당겨 $[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}}$과 cap한 것은, $\beta_1+\beta_2=\beta$인 모든 $\beta_1,\beta_2$에 대하여 $\overline{\mathcal{M}}_{g_1,S_1\cup\{\bullet\}}(X,\beta_1)\times_X\overline{\mathcal{M}}_{g_2,S_2\cup\{\bullet\}}(X,\beta_2)$의 virtual fundamental class를 더한 것이다. 여기서 fiber product는 두 map의 $\bullet$에서의 값이 같다는 조건으로 정의되고, 그 virtual fundamental class는 두 virtual fundamental class의 곱과 diagonal의 class $[\Delta_X]\in H^\ast(X\times X)$를 $\mathrm{ev}_\bullet\times\mathrm{ev}_\bullet$로 당긴 것의 cap product이다.
- **Forgetful axiom:** Marked point 하나를 잊는 forgetful map $\pi:\overline{\mathcal{M}}_{g, n+1}(X, \beta)\rightarrow\overline{\mathcal{M}}_{g, n}(X, \beta)$에 대하여 $[\overline{\mathcal{M}}_{g, n+1}(X, \beta)]^{\mathrm{vir}}=\pi^\ast[\overline{\mathcal{M}}_{g, n}(X, \beta)]^{\mathrm{vir}}$. 여기서 $\pi^\ast$는 $\overline{\mathcal{M}}_{g, n}(X, \beta)$의 cycle에 그 위의 $\pi$의 fiber들을 모은 cycle을 대응시킨다.

이 axiom들이 *Gromov-Witten 불변량*의 정합성을 보장한다.

## 응용

[§Gromov-Witten 불변량](/ko/math/symplectic_geometry/gromov_witten){: data-lid="xc8ct" }에서 우리는 evaluation map $\mathrm{ev}_i$와 psi class $\psi_i$를 사용하여

$$\langle \tau_{a_1}(\alpha_1), \ldots, \tau_{a_n}(\alpha_n) \rangle_{g, \beta}^X := \int_{[\overline{\mathcal{M}}_{g,n}(X,\beta)]^{\mathrm{vir}}} \prod_i \psi_i^{a_i} \mathrm{ev}_i^\ast \alpha_i$$

으로 *descendant Gromov-Witten invariant*를 정의한다. 이로부터 quantum cohomology 구조가 유도된다.

---

**참고문헌**

**[KM]** M. Kontsevich, Yu. Manin, *Gromov-Witten classes, quantum cohomology, and enumerative geometry*, Comm. Math. Phys. **164** (1994), 525--562.  
**[LT]** J. Li, G. Tian, *Virtual moduli cycles and Gromov-Witten invariants of algebraic varieties*, J. Amer. Math. Soc. **11** (1998), 119--174.  
**[BF]** K. Behrend, B. Fantechi, *The intrinsic normal cone*, Invent. Math. **128** (1997), 45--88.  
**[FO]** K. Fukaya, K. Ono, *Arnold conjecture and Gromov-Witten invariant*, Topology **38** (1999), 933--1048.  
**[MS]** D. McDuff, D. Salamon, *J-holomorphic Curves and Symplectic Topology*, AMS Colloquium Publications **52**, 2nd ed., 2012.
