---
title: "Cox 구성과 GIT quotient"
description: "fan과 homogeneous coordinate ring, GIT quotient로 toric variety를 재구성하는 Cox의 방법을 설명한다."
excerpt: "토릭 다양체의 homogeneous coordinate ring"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/cox_construction

sidebar:
    nav: "toric_geometry-ko"

date: 2026-03-09
weight: 5

published: false
---

Projective space $\mathbb{P}^n$은 homogeneous coordinate를 통해

$$\mathbb{P}^n = (\mathbb{C}^{n+1} \setminus \{0\}) / \mathbb{C}^\ast$$

로 나타낼 수 있다. 이 구성은 projective space 위의 대수적 구조를 다루는 데 매우 유용하며, 가령 closed subvariety는 homogeneous ideal에 의해 정의되고 coherent sheaf는 graded module에 대응한다. Cox는 이러한 구성을 임의의 toric variety로 일반화하였다. 본 글에서는 fan $\Sigma$로부터 toric variety $X_\Sigma$를 homogeneous coordinate ring과 *GIT quotient*로 재구성하는 Cox의 방법을 설명한다. 이 구성은 toric variety 위의 line bundle이나 coherent sheaf를 다루는 데 필수적인 도구이며, 마지막에 짧게 짚을 secondary fan을 통한 birational geometry의 이해에도 직결된다. 

Algebraic group의 action과 orbit, orbit closure에 관한 기본 사항은 [\[대수다양체\] §대수적 군](/ko/math/algebraic_varieties/algebraic_groups){: data-lid="wfd5v" }에 있다. GIT 고유의 개념인 reductive group, invariant ring, affine GIT quotient $X/\!/G = \Spec A^G$, linearization, (semi)stable 점, projective GIT quotient는 이 글에서 쓰이는 자리마다 그 자리에서 규정하며, 첫 절에서는 Cox 구성에 본질적으로 필요한 *categorical quotient vs geometric quotient*의 구분을 정리한 뒤 본 주제로 들어간다. 이하에서 $N \cong \mathbb{Z}^n$은 rank $n$의 free abelian group, $M = \Hom_\mathbb{Z}(N, \mathbb{Z})$는 그 dual lattice, $\Sigma$는 $N_\mathbb{R}$ 위의 rational polyhedral fan으로 $N_\mathbb{R}$를 span한다고 가정한다. 각 $\rho \in \Sigma(1)$에 대해 $u_\rho \in N$은 $\rho$의 primitive generator이다.

## Categorical quotient와 geometric quotient

Group action에 대한 quotient를 정의하는 방식은 *어떤 universal property를 만족하는 morphism인가*와 *집합으로서 어떤 equivalence class를 잡는가*의 두 관점으로 갈린다. 전자는 categorical, 후자는 set-theoretic 관점이며, GIT의 핵심 통찰은 이 둘이 일반적으로 일치하지 않는다는 점이다. 가령 $\mathbb{C}^\ast$가 $\mathbb{C}^2$ 위에 $t\cdot(z_1, z_2) = (tz_1, tz_2)$로 작용할 때, 원점은 closed orbit이지만 나머지 모든 orbit의 closure가 원점을 포함하므로 set-theoretic quotient $\mathbb{C}^2/\mathbb{C}^\ast$에는 분리 성질이 결여된다. 이러한 상황을 체계적으로 다루기 위해 다음 두 개념을 분리한다.

::: 정의 1
Algebraic group $G$가 작용하는 variety $X$에 대해, morphism $\varphi: X \rightarrow Y$가 *categorical quotient<sub>범주적 몫</sub>*라 함은 다음 두 조건을 만족함을 의미한다:

1. $\varphi$는 $G$-invariant이다. 즉 모든 $g \in G$에 대해 $\varphi \circ g = \varphi$.
2. $G$-invariant morphism $f: X \rightarrow Z$가 주어질 때마다 유일한 morphism $\tilde{f}: Y \rightarrow Z$가 존재하여 $f = \tilde{f} \circ \varphi$.
:::

이는 universal property이므로 $Y$가 존재한다면 유일성은 자동이다. 다만 정의는 $Y$가 한 점으로 붕괴할 가능성을 배제하지 않으며, 위에서 본 $\mathbb{C}^\ast$의 scaling 예시에서는 실제로 categorical quotient가 한 점에 불과하다 ([예시 5](#ex5){: data-lid="0geno" }). 즉 categorical quotient는 *너무 적은 정보*를 담을 수 있다.

::: 정의 2
Categorical quotient $\varphi: X \rightarrow Y$가 *geometric quotient<sub>기하학적 몫</sub>*라 함은 추가로 다음 조건이 성립함을 의미한다:

1. $\varphi$는 surjective이고, 각 $y \in Y$의 fiber $\varphi^{-1}(y)$는 정확히 하나의 $G$-orbit이다.
2. $\varphi$는 submersion. 즉, $U \subseteq Y$가 열린 집합인 것과 $\varphi^{-1}(U) \subseteq X$가 열린 $G$-불변 집합인 것은 동치이다.
3. Structure sheaf의 차원에서 $\mathcal{O}_Y = (\varphi_\ast \mathcal{O}_X)^G$.
:::

Geometric quotient는 통상 $Y = X/G$로 표기하며, $Y$의 점은 정확히 $X$의 $G$-orbit과 일대일 대응한다. Categorical quotient는 closure가 서로 만나는 orbit들을 한 점으로 묶지만 ([명제 3](#prop3){: data-lid="bxt9h" }), geometric quotient는 모든 orbit을 분리한다. 직관적으로 두 개념 사이의 간극은 $X$ 안에 *다른 orbit의 closure에 포함되는 orbit*이 있을 때 발생한다.

::: 명제 3
Reductive group $G$가 affine variety $X = \Spec A$ 위에 작용한다고 하자. 그럼 invariant subring

$$A^G = \{a \in A \mid g \cdot a = a \text{ for all } g \in G\} \subseteq A$$

는 finitely generated이며, 자연스러운 morphism

$$\varphi : X \rightarrow X /\!/ G := \Spec(A^G)$$

는 categorical quotient이다. 더욱이 다음이 성립한다. 

1. $\varphi$는 surjective이고, $X$의 임의의 $G$-invariant closed subset의 image는 닫혀 있다. 
2. 두 점 $x, x' \in X$가 $\varphi$에 의해 같은 image를 가질 필요충분조건은 두 orbit closure $\overline{G\cdot x}$와 $\overline{G\cdot x'}$가 교차하는 것이다.
:::

::: 증명
$A^G$의 finite generation은 *Hilbert finiteness theorem*의 결과이다. $G$가 reductive, 곧 모든 유한차원 representation이 완전가약(completely reducible)인 group이므로 모든 rational $G$-module 또한 완전가약이고, 그 결과 $A$는 $A^G$와, 자명하지 않은 irreducible subrepresentation들의 합 $A_0$로 분해된다:

$$A = A^G \oplus A_0.$$

이로부터 $A^G$ 방향으로의 *Reynolds operator* $R: A \rightarrow A^G$가 정의된다. $A^G$의 원소를 곱하는 것은 $G$-equivariant이므로 $A_0$를 보존하고, 따라서 Reynolds operator는 $A^G$-module homomorphism이며 $A^G$ 위에서 항등이다. 또 $G$-invariant ideal $I\subseteq A$도 같은 방식으로 분해되므로 $R(I)=I\cap A^G$이다. 

이제 $J\subseteq A^G$가 ideal이라 하자. $a\in JA\cap A^G$를 $a=\sum j_ia_i$ ($j_i\in J$, $a_i\in A$)로 적으면 $a=R(a)=\sum j_iR(a_i)\in J$이므로 $JA\cap A^G=J$이다. 그럼 $J\mapsto JA$는 $A^G$의 ideal들에서 $A$의 ideal들로의, inclusion을 보존하는 injective map이므로, $A$가 Noetherian이면 $A^G$도 Noetherian이다. 이제 $A$의 generator들을 포함하는 유한차원 $G$-stable subspace $V \subseteq A$를 잡으면 $G$-equivariant surjection $\operatorname{Sym} V \rightarrow A$를 얻고, 완전가약성에 의해 $(\operatorname{Sym} V)^G \rightarrow A^G$도 surjective이다. 앞의 논증을 $\operatorname{Sym} V$에 적용하면 $(\operatorname{Sym} V)^G$는 $0$차 성분이 $\mathbb{C}$인 graded Noetherian ring이므로 finitely generated $\mathbb{C}$-algebra이고, 따라서 그 image인 $A^G$도 그러하다.

나머지 주장들은 다음의 관찰에서 나온다. $X_1,\ldots,X_r$이 $X$의 $G$-invariant closed subset이고 $\bigcap X_i=\emptyset$이라 하자. 이들의 ideal $I_1,\ldots,I_r$은 $G$-invariant이고 $\sum I_i=A$이므로, $1=\sum b_i$를 만족하는 $b_i\in I_i$들이 존재한다. 여기에 $R$을 적용하고 $a_i=R(b_i)\in I_i\cap A^G$라 하면

$$1=\sum_{i=1}^ra_i,\qquad a_i\in A^G,\qquad a_i\vert_{X_i}=0\tag{1}$$

이다. 

우선 첫째 주장을 보이자. $\mathfrak{m}$이 $A^G$의 maximal ideal이면 $\mathfrak{m}A\cap A^G=\mathfrak{m}$이므로 $\mathfrak{m}A\neq A$이고, $\mathfrak{m}A$를 포함하는 $A$의 maximal ideal에 해당하는 점이 $\varphi$에 의해 $\mathfrak{m}$으로 옮겨진다. 따라서 $\varphi$는 surjective이다. $W\subseteq X$가 $G$-invariant closed subset이고 $y\not\in\varphi(W)$라 하면, $W$와 $\varphi^{-1}(y)$는 서로소인 $G$-invariant closed subset이다. 식 (1)에 의해 $W$에서 $0$이고 $\varphi^{-1}(y)$에서 $1$인 $a\in A^G$가 존재하고, $a$를 $\Spec(A^G)$ 위의 함수로 보면 $\varphi(W)$에서 $0$이고 $y$에서 $1$이므로 $y\not\in\overline{\varphi(W)}$이다. 따라서 $\varphi(W)$는 닫혀 있다. 

둘째 주장에서, $a\in A^G$는 각 orbit closure 위에서 상수이므로 두 orbit closure가 교차하면 모든 $a\in A^G$에 대해 $a(x)=a(x')$이고, 따라서 $\varphi(x)=\varphi(x')$이다. 역으로 $\overline{G \cdot x} \cap \overline{G \cdot x'} = \emptyset$이면 식 (1)에 의해 $a(x) = 0$, $a(x') = 1$인 $a \in A^G$가 존재하므로 $\varphi(x) \ne \varphi(x')$이다.

마지막으로 $\varphi$가 categorical quotient임을 보인다. $\varphi$가 $G$-invariant인 것은 자명하다. $G$-invariant morphism $f: X \rightarrow Z$가 주어졌다 하자. $\varphi$가 surjective이므로 $f=\tilde{f}\circ\varphi$를 만족하는 $\tilde{f}$는 많아야 하나이고, 이는 $\Spec(A^G)$를 그 열린집합으로 바꾸어도 마찬가지이다. 만일 $Z=\Spec B$가 affine이면 $f$에 대응하는 ring homomorphism $B\rightarrow A$의 image는 $G$-invariant element로 이루어지므로 $A^G$에 포함되고, $B\rightarrow A^G$가 $\tilde{f}$를 정의한다. 일반적인 $Z$에 대해서는 유한한 affine open cover $\{V_i\}$를 택하고 $X_i=X\setminus f^{-1}(V_i)$라 하자. $X_i$들은 $G$-invariant closed subset이고 $\bigcap X_i=\emptyset$이므로 식 (1)의 $a_i\in A^G$들을 얻는다. $\sum a_i=1$이므로 $\Spec(A^G)$는 열린집합 $\Spec((A^G)_{a_i})$들로 덮이고, $a_i\vert_{X_i}=0$이므로 $\Spec(A_{a_i})\subseteq f^{-1}(V_i)$이다. 분해 $A=A^G\oplus A_0$를 localize하면 $(A_{a_i})^G=(A^G)_{a_i}$이므로, affine인 경우에 의해 $f\vert_{\Spec(A_{a_i})}:\Spec(A_{a_i})\rightarrow V_i$는 $\Spec((A^G)_{a_i})$를 지나 분해된다. 이렇게 얻은 morphism들은 유일성에 의해 교집합 위에서 일치하므로 $\tilde{f}:\Spec(A^G)\rightarrow Z$로 이어붙는다.
:::

여기서 얻은 $\Spec(A^G)$를 $G$-action의 *affine GIT quotient*라 부른다. 위 명제의 두 번째 부분이 categorical quotient와 geometric quotient의 차이를 정량화한다. 즉 $X/\!/G$의 한 점은 $X$의 *$G$-orbit들의 equivalence class*에 대응하되, 그 동치관계는 *orbit closure가 서로 만나는 것*이다. 모든 orbit이 이미 닫혀 있다면 이 equivalence class는 곧 orbit 자체이고 이 경우 categorical quotient는 geometric quotient가 된다. 실제로 [정의 2](#def2){: data-lid="04a34" }의 첫째 조건은 [명제 3](#prop3){: data-lid="6occy" }의 둘째 결과에서 나온다. 둘째 조건의 경우, $\varphi^{-1}(U)$가 열려 있으면 그 여집합은 $G$-invariant closed subset이고 $\varphi$가 surjective이므로 그 image는 $U$의 여집합이며, 이는 [명제 3](#prop3){: data-lid="ii85i" }의 첫째 결과에 의해 닫혀 있다. 셋째 조건은 모든 $a\in A^G$에 대해 $(A_a)^G=(A^G)_a$인 것이다.

::: 참고 4
명제의 finite generation 부분은 $G$가 reductive라는 가정을 본질적으로 사용한다. Nagata는 unipotent group의 action에 대해 invariant ring이 finitely generated가 아닐 수 있음을 보여 Hilbert의 14번째 문제의 반례를 제시하였다. 본 글에서 $G$를 reductive로 제한하는 것은 단순한 편의가 아니라 GIT가 성립하기 위한 핵심 가정이다.
:::

## $\mathbb{P}^n$을 GIT quotient로 보기

Cox 구성으로 본격적으로 들어가기 전에, 가장 간단한 toric variety인 $\mathbb{P}^n$이 어떻게 GIT quotient로 자연스럽게 나타나는지를 살펴보자. 이 예시는 *어떤 linearization을 택하느냐에 따라 quotient가 달라진다*는 GIT의 본질을 명확히 보여주며, 이후 일반 toric variety의 Cox 구성으로 곧장 일반화된다.

::: 예시 5
$G = \mathbb{C}^\ast$가 $X = \mathbb{C}^2$ 위에 scaling

$$t \cdot (z_1, z_2) = (tz_1, tz_2)$$

으로 작용한다고 하자. 우선 trivial linearization, 즉 character $\chi = 1$의 경우 affine GIT을 본다. Coordinate ring $A = \mathbb{C}[\z_1, \z_2]$ 위의 $G$-action은 (이 글에서는 자매 글인 [§아핀 토릭 다양체](/ko/math/toric_geometry/affine_toric_varieties){: data-lid="myhcf" }의 *inverse 없는* convention $t \cdot f = f \circ t$와는 반대로, 표준 GIT 컨벤션을 따라 $(t \cdot f)(x) = f(t^{-1} x)$를 채택한다) $\z_i$를 $t^{-1}\z_i$로 보내며, 임의의 monomial $\z_1^a \z_2^b$는 $t^{-(a+b)}$ 배가 된다. 따라서

$$A^G = \mathbb{C}$$

이고, [명제 3](#prop3){: data-lid="1puvs" }에 의해

$$\mathbb{C}^2 /\!/ \mathbb{C}^\ast = \Spec \mathbb{C} = \{\mathrm{pt}\}$$

으로 한 점으로 붕괴한다. 모든 비원점 orbit의 closure가 원점을 포함하여 [명제 3](#prop3){: data-lid="m4xmz" }에 의해 모든 점이 같은 equivalence class에 속한 결과이다.

이제 비자명 character $\chi(t) = t$를 써서 자명 line bundle $L = X \times \mathbb{C}$ 위에 $t \cdot (x, v) = (t \cdot x, \chi(t)v)$로 $G$-action을 얹자. 이렇게 $X$ 위의 action을 line bundle 위의 action으로 들어올리는 것을 *linearization*이라 부른다. 그럼 invariant section은

$$H^0(X, L^{\otimes n})^{G, \chi^n} = \{f \in \mathbb{C}[\z_1, \z_2] \mid f(tz_1, tz_2) = t^n f(z_1, z_2)\} = \mathbb{C}[\z_1, \z_2]_n,$$

즉 $n$차 homogeneous polynomial들의 공간이다. 따라서

$$\bigoplus_{n \ge 0} H^0(X, L^{\otimes n})^{G, \chi^n} = \mathbb{C}[\z_1, \z_2]$$

이고, projective GIT quotient는

$$\mathbb{C}^2 /\!/_\chi \mathbb{C}^\ast = \Proj \mathbb{C}[\z_1, \z_2] = \mathbb{P}^1$$

이다. 주어진 linearization $L_\chi$에 대해 점 $x \in X$가 *semistable*이라는 것은 positive degree의 invariant section 가운데 $x$에서 $0$이 아닌 값을 갖는 것이 존재한다는 뜻이고, 여기에 orbit $G \cdot x$가 semistable 점들의 집합 안에서 닫혀 있고 stabilizer $G_x$가 유한하다는 조건까지 붙은 것이 *stable*이며, semistable이 아닌 점을 *unstable*이라 부른다. 이 예시에서 직접 확인하면 $(z_1, z_2) \ne (0, 0)$인 모든 점이 semistable이고 원점은 unstable이다. 즉

$$X^{\mathrm{ss}}(L_\chi) = X^{\mathrm{s}}(L_\chi) = \mathbb{C}^2 \setminus \{0\}$$

이며, GIT quotient는 익숙한 geometric quotient

$$(\mathbb{C}^2 \setminus \{0\}) / \mathbb{C}^\ast = \mathbb{P}^1$$

과 일치한다. 같은 variety, 같은 group의 action임에도 linearization의 character 선택에 따라 quotient가 한 점에서 $\mathbb{P}^1$로 달라진다.
:::

::: 예시 6
같은 계산이 차원 $n$에서 그대로 일반화된다. $G = \mathbb{C}^\ast$가 $X = \mathbb{C}^n$ 위에 표준 scaling으로 작용하고 character $\chi(t) = t$로 linearize하면

$$\mathbb{C}^n /\!/_\chi \mathbb{C}^\ast = \Proj \mathbb{C}[\z_1, \ldots, \z_n] = \mathbb{P}^{n-1}$$

이고, semistable 집합은 $\mathbb{C}^n \setminus \{0\}$이다. 이는 통상의 projective space 정의

$$\mathbb{P}^{n-1} = (\mathbb{C}^n \setminus \{0\}) / \mathbb{C}^\ast$$

가 GIT quotient의 특수한 경우임을 명시한다. 곧 살펴볼 Cox 구성은 이 시점을 임의의 toric variety로 확장한 것이다.
:::

## Homogeneous coordinate ring과 irrelevant ideal

Projective space의 homogeneous coordinate ring은 $\mathbb{C}[\x_0, \ldots, \x_n]$으로, 각 변수가 $\mathbb{P}^n$의 coordinate hyperplane에 대응한다. Cox는 이를 toric variety로 확장하기 위해, fan의 1차원 cone 각각에 변수를 대응시킨다.

::: 정의 7
Toric variety $X_\Sigma$의 *homogeneous coordinate ring<sub>동차 좌표환</sub>* 혹은 *Cox ring<sub>콕스 환</sub>*은 다음과 같이 정의된다:

$$S = \mathbb{C}[\x_\rho \mid \rho \in \Sigma(1)].$$
:::

Cox ring $S$는 polynomial ring이므로 특히 UFD이다. 이로써 toric variety의 coordinate ring은 일반 variety보다 훨씬 단순한 형태로 인코딩된다. 실제로 divisor class group이 finitely generated free abelian group인 smooth projective variety에 대해서도 Cox ring을 정의할 수 있으나, 그 가운데 Cox ring이 polynomial ring이 되는 것은 toric variety뿐임이 알려져 있다.

이제 $S$ 위의 grading을 도입한다. [§토러스 인자와 선다발, ⁋정의 1](/ko/math/toric_geometry/toric_divisors#def1){: data-lid="1jcbv" }에서 살펴본 torus-invariant prime divisor $D_\rho$에 대해, [§토러스 인자와 선다발, ⁋명제 4](/ko/math/toric_geometry/toric_divisors#prop4){: data-lid="zgsgx" }에서 우리는 Weil divisor class group $\Cl(X_\Sigma)$가 exact sequence

$$0 \rightarrow M \rightarrow \bigoplus_{\rho \in \Sigma(1)} \mathbb{Z} \cdot D_\rho \rightarrow \Cl(X_\Sigma) \rightarrow 0$$

로부터 얻어짐을 확인하였다 (첫 번째 arrow는 [§토러스 인자와 선다발, ⁋명제 3](/ko/math/toric_geometry/toric_divisors#prop3){: data-lid="772c0" }에 의해 $m \mapsto \sum_\rho \langle m, u_\rho \rangle D_\rho$). 이 exact sequence에 $\Hom_\mathbb{Z}(-, \mathbb{C}^\ast)$를 적용하면

$$1 \rightarrow G \rightarrow (\mathbb{C}^\ast)^{\Sigma(1)} \rightarrow T_N \rightarrow 1$$

을 얻으며, 여기서 $G = \Hom_\mathbb{Z}(\Cl(X_\Sigma), \mathbb{C}^\ast)$, $T_N = N \otimes_\mathbb{Z} \mathbb{C}^\ast$는 $X_\Sigma$의 dense torus이다. 따라서 $G$는 $(\mathbb{C}^\ast)^{\Sigma(1)}$의 subgroup으로서, 자연스럽게 affine space $\mathbb{C}^{\Sigma(1)} = \Spec S$ 위에 diagonal action을 한다.

Cox ring $S$ 위의 $\Cl(X_\Sigma)$-grading은 다음과 같이 정의된다: monomial $\prod_\rho \x_\rho^{a_\rho}$ ($a_\rho \ge 0$)의 degree를 그에 대응하는 divisor의 class $[\sum_\rho a_\rho D_\rho] \in \Cl(X_\Sigma)$로 정한다. 이 grading은 $G$의 character group과 일치하며, 따라서 $G$의 action에 의한 invariant theory와 자연스럽게 연결된다.

다음으로, projective space 구성에서 원점 $\{0\}$을 제거하던 것에 해당하는 exceptional subset을 정의한다.

::: 정의 8
각 cone $\sigma \in \Sigma$에 대해 monomial $\hat{\x}_\sigma$를

$$\hat{\x}_\sigma = \prod_{\rho \not\subseteq \sigma} \x_\rho$$

로 정의한다. *Irrelevant ideal<sub>무관 아이디얼</sub>* $B(\Sigma)$는 이들 monomial로 생성되는 ideal

$$B(\Sigma) = \langle \hat{\x}_\sigma \mid \sigma \in \Sigma \rangle \subseteq S$$

이며, *exceptional set<sub>예외집합</sub>* $Z(\Sigma) = V(B(\Sigma)) \subseteq \mathbb{C}^{\Sigma(1)}$은 그 zero locus이다.
:::

명칭의 유래는 $\mathbb{P}^n$의 경우 $B(\Sigma) = \langle \x_0, \ldots, \x_n \rangle$이 되어 usual homogeneous coordinate ring의 irrelevant ideal과 일치하는 데 있다. 실제로 $\mathbb{P}^n$의 fan은 $n+1$개의 1차원 cone을 가지며, 각 maximal cone은 그 중 $n$개를 포함하므로 $\hat{\x}_\sigma$는 그 cone에 들어 있지 않은 나머지 변수 하나가 된다. 모든 maximal cone에 대해 모으면 $\langle \x_0, \ldots, \x_n \rangle$이 생성된다.

## Toric variety를 GIT quotient로 재구성하기

이제 toric variety $X_\Sigma$를 affine space $\mathbb{C}^{\Sigma(1)}$에서 exceptional set $Z(\Sigma)$를 제거한 뒤 group $G$로 quotient를 취함으로써 재구성할 수 있다.

::: 명제 9
Toric variety $X_\Sigma$는 $\mathbb{C}^{\Sigma(1)} \setminus Z(\Sigma)$에 대한 $G$의 action의 categorical quotient로

$$X_\Sigma \cong (\mathbb{C}^{\Sigma(1)} \setminus Z(\Sigma)) /\!/ G$$

로 나타난다. 더욱이 이 quotient가 geometric quotient인 것은 $\Sigma$가 *simplicial* fan인 것, 즉 각 cone이 $\mathbb{R}$-linearly independent한 ray generator들로 생성되는 것과 동치이다. 
:::

::: 증명
Cox의 원래 논문의 증명을 따라간다. 먼저 $G$가 $\mathbb{C}^{\Sigma(1)} \setminus Z(\Sigma)$ 위에 잘 정의된 action을 가짐을 본다: $Z(\Sigma)$는 coordinate subspace들의 union이며 $G$의 action은 $(\mathbb{C}^\ast)^{\Sigma(1)}$의 action으로부터 유도된 diagonal action이므로 coordinate subspace들을 보존한다.

각 cone $\sigma \in \Sigma$에 대해 $U_\sigma = \Spec \mathbb{C}[\sigma^\vee \cap M]$는 toric variety의 affine chart이다. 또

$$W_\sigma=\{x\in\mathbb{C}^{\Sigma(1)}\mid\hat{\x}_\sigma(x)\neq0\}=\Spec S_{\hat{\x}_\sigma}$$

라 하면 이는 $G$-invariant open subset이고, $Z(\Sigma)$의 정의에 의해 $W_\sigma$들의 합집합이 $\mathbb{C}^{\Sigma(1)}\setminus Z(\Sigma)$이다. $W_\sigma$는 $\rho\not\subseteq\sigma$인 모든 $\rho$에 대해 $\x_\rho\neq 0$인 점들의 집합이므로, $W_\sigma\cap W_{\sigma'}=W_{\sigma\cap\sigma'}$이다. 

우선 $(S_{\hat{\x}_\sigma})^G$를 계산하자. $G$는 $S_{\hat{\x}_\sigma}$의 monomial $\prod_\rho\x_\rho^{a_\rho}$에 class $[\sum_\rho a_\rho D_\rho]$가 정의하는 $G=\Hom_\mathbb{Z}(\Cl(X_\Sigma),\mathbb{C}^\ast)$의 character 또는 그 역으로 작용한다. $\Cl(X_\Sigma)$가 finitely generated이므로 그 원소가 정의하는 character가 자명한 것은 그 원소가 $0$인 것과 동치이고, 따라서 $(S_{\hat{\x}_\sigma})^G$는 $0$차 부분 $(S_{\hat{\x}_\sigma})^{(0)}$이다. 위의 exact sequence에 의해 $\sum_\rho a_\rho D_\rho$의 class가 $0$인 것은 적당한 $m\in M$에 대해 $a_\rho=\langle m,u_\rho\rangle$인 것이고, 이러한 $m$은 유일하다. 한편 $\prod_\rho\x_\rho^{a_\rho}$가 $S_{\hat{\x}_\sigma}$에 속하는 것은 $\rho\subseteq\sigma$인 모든 $\rho$에 대해 $a_\rho\geq 0$인 것이다. $\sigma$는 $\rho\subseteq\sigma$인 $u_\rho$들로 생성되므로, $a_\rho=\langle m,u_\rho\rangle$일 때 이 조건은 $m\in\sigma^\vee$와 같다. 따라서 $\rchi^m\mapsto\prod_\rho\x_\rho^{\langle m,u_\rho\rangle}$은 isomorphism

$$\mathbb{C}[\sigma^\vee \cap M]\cong(S_{\hat{\x}_\sigma})^{(0)}=(S_{\hat{\x}_\sigma})^G\tag{2}$$

을 정의한다. $G$는 $(\mathbb{C}^\ast)^{\Sigma(1)}$의 closed subgroup이고, 그 유한차원 representation은 character들의 direct sum이므로 reductive이다. 그럼 [명제 3](#prop3){: data-lid="rjnto" }에 의해 식 (2)가 정의하는 $\varphi_\sigma:W_\sigma\rightarrow U_\sigma$는 categorical quotient이다. 

이제 $\varphi_\sigma$들을 이어붙이자. $\tau$가 $\sigma$의 face이면 [§아핀 토릭 다양체, ⁋명제 13](/ko/math/toric_geometry/affine_toric_varieties#prop13){: data-lid="e0ue8" }에 의해 $\tau=\sigma\cap u^\perp$인 $u\in\sigma^\vee\cap M$에 대해 $U_\tau=\{\rchi^u\neq0\}\subseteq U_\sigma$이다. $\rchi^u$에 대응하는 monomial $\prod_\rho\x_\rho^{\langle u,u_\rho\rangle}$에서 $\rho\subseteq\sigma$인 $\x_\rho$의 지수는 $0$ 이상이고, 이것이 양수인 것은 $\rho\not\subseteq\tau$인 것과 동치이다. 따라서 $\varphi_\sigma^{-1}(U_\tau)=W_\tau$이고, 식 (2)는 $\sigma$와 $\tau$에 대해 같은 식으로 주어지므로 $\varphi_\sigma\vert_{W_\tau}=\varphi_\tau$이다. 임의의 두 cone $\sigma,\sigma'$에 대해 $\sigma\cap\sigma'$은 둘의 face이고 $U_\sigma\cap U_{\sigma'}=U_{\sigma\cap\sigma'}$이므로, $\varphi_\sigma$들은 $\varphi^{-1}(U_\sigma)=W_\sigma$를 만족하는 morphism $\varphi:\mathbb{C}^{\Sigma(1)}\setminus Z(\Sigma)\rightarrow X_\Sigma$로 이어붙는다. $f:\mathbb{C}^{\Sigma(1)}\setminus Z(\Sigma)\rightarrow Z$가 $G$-invariant morphism이면 각 $f\vert_{W_\sigma}$는 유일한 $\tilde{f}_\sigma:U_\sigma\rightarrow Z$를 통해 분해되고, $\varphi_{\sigma\cap\sigma'}$에 대한 유일성에 의해 $\tilde{f}_\sigma$와 $\tilde{f}_{\sigma'}$은 $U_{\sigma\cap\sigma'}$ 위에서 일치한다. 따라서 이들은 $f=\tilde{f}\circ\varphi$를 만족하는 유일한 $\tilde{f}:X_\Sigma\rightarrow Z$를 정의하고, $\varphi$는 categorical quotient이다. 

$\Sigma$가 simplicial이라 하자. [정의 2](#def2){: data-lid="olcut" }의 조건들은 각 $\varphi_\sigma:W_\sigma\rightarrow U_\sigma$에 대해 확인하면 충분하고, [명제 3](#prop3){: data-lid="02kp3" } 뒤에서 본 것과 같이 이를 위해서는 $W_\sigma$의 모든 $G$-orbit이 $W_\sigma$에서 닫혀 있음을 보이면 된다. $g=(g_\rho)\in(\mathbb{C}^\ast)^{\Sigma(1)}$이 $G$에 속하는 것은 모든 $m\in M$에 대해 $\prod_\rho g_\rho^{\langle m,u_\rho\rangle}=1$인 것이다. $x\in W_\sigma$의 stabilizer에 속하는 $g$는 $\rho\not\subseteq\sigma$일 때 $g_\rho=1$을 만족한다. $\rho\subseteq\sigma$인 $u_\rho$들은 linearly independent이므로, 이러한 $\rho$ 각각에 대해 $k=\langle m,u_\rho\rangle>0$이고 $\sigma$의 다른 ray generator 위에서 $0$인 $m\in M$이 존재하고, 이 $m$에 대한 위의 조건은 $g_\rho^k=1$이 된다. 따라서 $W_\sigma$의 모든 점의 stabilizer는 유한하고, $G$의 identity component $G^\circ$의 orbit들은 모두 같은 차원 $\dim G$를 갖는다. 그럼 [\[대수다양체\] §대수적 군, ⁋명제 22](/ko/math/algebraic_varieties/algebraic_groups#prop22){: data-lid="3c24j" }의 둘째 결과에 의해 $W_\sigma$의 모든 $G^\circ$-orbit은 닫혀 있고, 유한 개의 $G^\circ$-orbit의 합집합인 $G$-orbit도 그러하다. 

거꾸로 simplicial이 아닌 $\sigma\in\Sigma$가 존재한다 하자. 그럼 모두 $0$은 아닌 정수 $c_\rho$들에 대해 $\sum_{\rho\subseteq\sigma}c_\rho u_\rho=0$이고, 부호를 바꾸어 $c_\rho<0$인 $\rho$가 있다고 할 수 있다. $\rho\subseteq\sigma$이면 $x_\rho=0$, 아니면 $x_\rho=1$인 점을 $x$라 하고, $\rho\subseteq\sigma$이고 $c_\rho\geq 0$이면 $x'_\rho=0$, 아니면 $x'_\rho=1$인 점을 $x'$이라 하자. 두 점은 $W_\sigma$에 속하고, $0$인 좌표가 서로 다르므로 서로 다른 $G$-orbit에 속한다. 이제 $m\in\sigma^\vee\cap M$이라 하자. $m\in\sigma^\perp$이면 $\prod_\rho\x_\rho^{\langle m,u_\rho\rangle}$은 두 점에서 모두 $1$이다. $m\not\in\sigma^\perp$이면 이 monomial은 $x$에서 $0$이고, $x'$에서도 $0$이다. 만일 $x'$에서 $0$이 아니라면 $c_\rho\geq 0$인 모든 $\rho\subseteq\sigma$에 대해 $\langle m,u_\rho\rangle=0$이어야 하는데, 그럼 $\sum_{c_\rho<0}c_\rho\langle m,u_\rho\rangle=0$이고 각 $\langle m,u_\rho\rangle$는 $0$ 이상이므로 $m\in\sigma^\perp$이 되어 모순이기 때문이다. 따라서 $\varphi(x)=\varphi(x')$이고, $\varphi$의 이 fiber는 하나의 orbit이 아니므로 $\varphi$는 geometric quotient가 아니다. 
:::

Simplicial toric variety의 경우 점들이 실제로 $G$의 orbit으로 대응되므로 homogeneous coordinate의 직관적 이해가 가능하다. Non-simplicial 경우에는 categorical quotient에 그치므로 점들이 $G$-orbit과 일대일 대응하지는 않지만, 여전히 좋은 geometric interpretation을 제공한다.

## 예시

::: 예시 10 (projective space)
$\mathbb{P}^n$의 fan $\Sigma$는 원점을 center로 하는 $n+1$개의 1차원 cone $\rho_0, \ldots, \rho_n$으로 구성되며, primitive generator는 $u_0, \ldots, u_{n-1}$이 표준기저이고 $u_n = -u_0 - \cdots - u_{n-1}$이다. 각 maximal cone $\sigma_i = \mathrm{cone}(u_0, \ldots, \hat{u}_i, \ldots, u_n)$에 대해

$$\hat{\x}_{\sigma_i} = \x_i$$

이므로 irrelevant ideal은 $B(\Sigma) = \langle \x_0, \ldots, \x_n \rangle$이고 exceptional set은 $Z(\Sigma) = \{0\}$이다. 한편 Weil divisor의 exact sequence는

$$0 \rightarrow \mathbb{Z}^n \rightarrow \mathbb{Z}^{n+1} \rightarrow \Cl(\mathbb{P}^n) = \mathbb{Z} \rightarrow 0$$

이므로 $G = \Hom_\mathbb{Z}(\mathbb{Z}, \mathbb{C}^\ast) = \mathbb{C}^\ast$이고, 그 action은 diagonal scaling

$$t \cdot (\x_0, \ldots, \x_n) = (t\x_0, \ldots, t\x_n)$$

이다. 그러므로 [명제 9](#prop9){: data-lid="gsbwd" }는 익숙한

$$\mathbb{P}^n = (\mathbb{C}^{n+1} \setminus \{0\}) / \mathbb{C}^\ast$$

를 재현한다. 이는 [예시 6](#ex6){: data-lid="qvhn9" }에서 본 GIT 시점과 정확히 일치한다.
:::

::: 예시 11 (projective line의 곱)
$X = \mathbb{P}^1 \times \mathbb{P}^1$의 fan은 1차원 cone 4개 $\rho_1, \rho_2, \rho_3, \rho_4$를 가지며 primitive generator는 보통 $u_1 = (1, 0)$, $u_2 = (0, 1)$, $u_3 = (-1, 0)$, $u_4 = (0, -1)$이다. Maximal cone 4개는 각각 인접한 두 cone으로 생성되며, 예컨대 $\sigma_{12} = \mathrm{cone}(u_1, u_2)$에 대해 $\hat{\x}_{\sigma_{12}} = \x_3 \x_4$이다. 모든 maximal cone에 대해 계산하면

$$B(\Sigma) = \langle \x_1 \x_2, \x_1 \x_4, \x_2 \x_3, \x_3 \x_4 \rangle = \langle \x_1, \x_3 \rangle \cap \langle \x_2, \x_4 \rangle$$

이고 exceptional set은

$$Z(\Sigma) = \{\x_1 = \x_3 = 0\} \cup \{\x_2 = \x_4 = 0\}$$

이다. Divisor class group은 $\Cl(\mathbb{P}^1 \times \mathbb{P}^1) = \mathbb{Z} \oplus \mathbb{Z}$이므로 $G = (\mathbb{C}^\ast)^2$이고, 그 action은

$$(t_1, t_2) \cdot (\x_1, \x_2, \x_3, \x_4) = (t_1 \x_1, t_2 \x_2, t_1 \x_3, t_2 \x_4)$$

으로 각 $\mathbb{P}^1$ 인자에 독립적으로 scaling한다. 이로부터

$$\mathbb{P}^1 \times \mathbb{P}^1 = (\mathbb{C}^4 \setminus Z(\Sigma)) / (\mathbb{C}^\ast)^2$$

를 얻는다.
:::

## Cox ring과 line bundle의 대응

Projective space에서 homogeneous coordinate ring의 graded component가 twisted structure sheaf의 global section과 대응했듯, Cox ring에서도 같은 대응이 성립한다.

::: 명제 12
Toric variety $X_\Sigma$가 simplicial이라고 하자. $\beta \in \Cl(X_\Sigma)$에 대해 $S$의 $\beta$차 성분 $S_\beta$는 다음과 같은 isomorphism을 갖는다:

$$S_\beta \cong H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D)).$$

여기서 $D$는 class $\beta$에 속하는 임의의 Weil divisor이다.
:::

::: 증명
Cox ring $S$의 $\beta$차 성분은 monomial $\prod_\rho \x_\rho^{a_\rho}$들로 생성되며, 여기서 $\sum_\rho a_\rho D_\rho$가 class $\beta$를 갖는다. 한편 [§토러스 인자와 선다발, ⁋명제 7](/ko/math/toric_geometry/toric_divisors#prop7){: data-lid="qith0" }에 의해 $H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$는 $\langle m, u_\rho \rangle \ge -a_\rho$를 만족하는 lattice point $m \in M$에 대응하는 character $\chi^m$들로 이루어진다. 이 조건은 $\beta$차 monomial의 정의와 정확히 일치하며, 각 lattice point $m$에 대응하는 monomial $\prod_\rho \x_\rho^{\langle m, u_\rho \rangle + a_\rho}$의 degree가 $\sum_\rho (\langle m, u_\rho \rangle + a_\rho) D_\rho = \sum_\rho a_\rho D_\rho + \divisor(\chi^m) = \beta$가 되므로 ($\divisor(\chi^m)$은 principal divisor이므로 class group에서 사라짐) 자연스러운 isomorphism이 얻어진다.
:::

명제 12는 Cox ring이 toric variety의 모든 line bundle의 global section을 동시에 인코딩한다는 것을 의미한다. 이는 projective space에서 $\mathbb{C}[\x_0, \ldots, \x_n]$이 모든 $\mathcal{O}_{\mathbb{P}^n}(d)$의 global section을 담고 있는 것과 정확히 일치한다. 이 관점에서 Cox ring은 toric variety의 divisor class group으로 graded된 *universal* coordinate ring이다.

더 나아가 sheaf에 대한 대응도 존재한다. Smooth toric variety $X_\Sigma$ 위의 quasi-coherent sheaf $\mathcal{F}$에 대해 $\Cl(X_\Sigma)$-graded $S$-module

$$\Gamma_\ast(\mathcal{F})=\bigoplus_{\alpha\in\Cl(X_\Sigma)}H^0(X_\Sigma,\mathcal{F}\otimes\mathcal{O}_{X_\Sigma}(\alpha))$$

를 생각하자. 각 원소가 $B(\Sigma)$의 적당한 거듭제곱에 의해 $0$이 되는 graded $S$-module을 $B(\Sigma)$-torsion module이라 부른다. 그럼 $\Gamma_\ast$는 $X_\Sigma$ 위의 quasi-coherent sheaf의 category에서, graded $S$-module의 category에서 $B(\Sigma)$-torsion module들을 $0$으로 보아 얻어지는 category로의 equivalence를 정의한다. 여기서 $B(\Sigma)$-torsion module을 $0$으로 본다는 것은 kernel과 cokernel이 모두 $B(\Sigma)$-torsion인 homomorphism을 isomorphism으로 본다는 뜻이다. Simplicial이지만 singular한 경우에는 $S$ 대신 $\Pic(X_\Sigma)$로 graded된 subring $\bigoplus_{\alpha \in \Pic(X_\Sigma)} S_\alpha$를 써야 한다. 이는 projective space 위의 quasi-coherent sheaf와 graded $\mathbb{C}[\x_0,\ldots,\x_n]$-module 사이의 대응을 일반화하는 결과이며, 이 글에서는 증명 없이 받아들인다. ([Cox95])

## Secondary fan과 birational geometry

Cox 구성은 toric variety의 birational geometry를 이해하는 데도 강력한 도구이다. [§토릭 다양체의 정의, ⁋명제 8](/ko/math/toric_geometry/toric_varieties#prop8){: data-lid="l0u8x" }에서 보았듯이 lattice polytope으로부터 projective toric variety가 구성되며, Cox 구성의 관점에서 이러한 polytope의 변화는 GIT quotient에서 linearization의 변화에 대응한다.

구체적으로, $X_\Sigma$가 complete이고 simplicial이라 하고 Cox ring $S$와 group $G$를 고정하면, linearization은 $G$의 character, 곧 $\Cl(X_\Sigma)$의 원소의 선택이다. $\beta=[\sum_\rho a_\rho D_\rho]$가 정의하는 linearization에 대해 $k$제곱의 invariant section들의 공간은 [예시 5](#ex5){: data-lid="k2au7" }에서와 같이 $S_{k\beta}$이고, [명제 12](#prop12){: data-lid="z3sjq" }의 증명에 의해 그 basis는 polytope

$$P_\beta=\{m\in M_\mathbb{R}\mid\langle m,u_\rho\rangle\geq-a_\rho\text{ for all }\rho\in\Sigma(1)\}$$

을 $k$배한 것의 lattice point들이다. 따라서 $P_\beta$가 full-dimensional이면 GIT quotient $\Proj\bigoplus_{k\geq 0}S_{k\beta}$는 $P_\beta$의 normal fan이 정의하는 toric variety이고, $\beta$를 바꾸는 것은 $P_\beta$의 facet들을 평행이동하는 것이다. 

이제 $\Cl(X_\Sigma) \otimes_\mathbb{Z} \mathbb{R}$ 안에서 effective divisor들의 class가 이루는 cone인 effective cone $\mathrm{Eff}(X_\Sigma)$은 유한 개의 rational polyhedral chamber로 분해되며, 각 chamber 내부에서는 GIT quotient가 변하지 않고 이웃한 chamber로 벽을 넘으면 fan이 다른 toric variety로 바뀐다. 이 chamber 분해를 *secondary fan*이라 부른다.

$P_\beta$가 full-dimensional인 $\beta$들에서 얻어지는 toric variety들은 모두 같은 torus $T_N$을 open dense subset으로 포함하므로 서로 birational하다. 따라서 secondary fan은 $\Sigma(1)$에 속하는 ray들만으로 만들어지는 projective toric variety들과, 이들 사이의 birational map이 벽을 넘을 때마다 어떻게 바뀌는지를 유한한 조합론적 자료로 기술한다. 자세한 논의는 본 글의 범위를 벗어나므로 [CLS] Chapter 14 및 [Mum] §2를 참고한다.

---

**참고문헌**

**[CLS]** D. Cox, J. Little, H. Schenck, *Toric Varieties*, Graduate Studies in Mathematics, American Mathematical Society, 2011.  
**[Cox95]** D. Cox, "The homogeneous coordinate ring of a toric variety", *J. Algebraic Geom.* **4** (1995), no. 1, 17--50.  
**[Mum]** D. Mumford, J. Fogarty, F. Kirwan, *Geometric Invariant Theory*, 3rd ed., Ergebnisse der Mathematik, Springer, 1994.  
**[New]** P. E. Newstead, *Introduction to Moduli Problems and Orbit Spaces*, Tata Institute Lecture Notes, 1978.  
**[Ful]** W. Fulton, *Introduction to Toric Varieties*, Princeton University Press, 1993.
