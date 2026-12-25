---
title: "Perverse 층"
description: "t-구조를 도입해 middle perversity에 따른 perverse sheaf를 정의한다. Verdier 쌍대성에 대해 자기쌍대인 IC 층과 분해정리, nearby·vanishing cycle을 다룬다."
excerpt: "t-structure와 IC 층, 분해정리, nearby·vanishing cycle"

categories: [Math / Sheaf Theory]
permalink: /ko/math/sheaf_theory/perverse_sheaves
sidebar: 
    nav: "sheaf_theory-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 4

published: false

---

[§Verdier duality](/ko/math/sheaf_theory/verdier_duality){: data-lid="9iq7u" }에서 우리는 임의의 morphism에 대해 작동하는 Verdier dual functor $\mathbf{D}_X = R\mathcal{H}om(-, \omega_X)$를 도입하고, constructible complex 위에서 그것이 $\mathbf{D}_X^2 \cong \id$인 anti-equivalence임을 확인하였다. 그 글의 마지막에서 본 node $X = \{xy = 0\} \subseteq \mathbb{C}^2$의 dualizing complex 계산은 특이공간에서 일어나는 결정적인 현상을 드러냈다. ([§Verdier duality, ⁋예시 10](/ko/math/sheaf_theory/verdier_duality#ex10){: data-lid="a80ht" }) 실 $n$차원 smooth variety에서는 $\omega_X \cong k_X[n]$이어서 상수 sheaf의 Verdier dual이 자기 자신의 shift로 돌아온다. 반면 singular point가 있으면 $\omega_X$가 shift된 상수 sheaf가 아닐 수 있고, node처럼 그러한 경우에는 $\mathbf{D}_X(k_X) = \omega_X \not\cong k_X[n]$이므로 통상적 cohomology가 Poincaré duality를 만족하지 않을 수 있다.

이 글의 목표는 이 결함을 구조적으로 해소하는 것이다. 우리는 constructible derived category $D^b_c(X)$ 안에서, $\mathbf{D}_X$에 대해 자기쌍대이면서 abelian category를 이루는 full subcategory를 찾고자 한다. 그러한 범주의 대상은 상수 sheaf의 단순한 shift가 아니라 singular point에 맞추어 <em-ko>중간</em-ko>으로 절단된 complex이며, 그 가운데 자기쌍대인 simple 대상이 바로 intersection cohomology를 계산하는 IC sheaf이다. 이 subcategory를 *perverse sheaf<sub>perverse 층</sub>*의 범주라 부른다. 그것을 정의하는 도구는 triangulated category 위의 새로운 종류의 절단 구조인 t-structure이며, perverse sheaf의 범주는 한 특정한 t-structure의 heart로 나타난다.

이 글 전체에서 $X$는 classical topology를 준 complex algebraic variety이고, open embedding을 비롯한 morphism은 모두 algebraic morphism이며, 계수는 고정된 field $k$를 택한다. $\dim$은 항상 복소 차원을 가리킨다. 이는 [§Verdier duality](/ko/math/sheaf_theory/verdier_duality){: data-lid="7d934" }이 실 위상 차원으로 shift를 적었던 것과 다른 규약인데, perverse sheaf의 middle perversity는 복소 차원으로 normalize할 때 Verdier duality와 군더더기 없이 맞아떨어지기 때문이다. 복소 $n$차원 smooth variety는 실 $2n$차원이므로 [§Verdier duality, ⁋정리 9](/ko/math/sheaf_theory/verdier_duality#thm9){: data-lid="t3wqo" }의 $\omega_X \cong k_X[2n]$이 성립하고, 따라서 $\mathbf{D}_X(k_X[n]) \cong k_X[2n][-n] = k_X[n]$이 되어 복소 차원만큼 shift한 $k_X[n]$이 자기쌍대가 된다. 이 normalization이 아래 perverse t-structure의 핵심 규약이다.

## t-structure의 정의

Triangulated category는 그 자체로 abelian category가 아니다. ([\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="qa2gj" }) 유도 범주 $D(\mathcal{A})$에는 kernel과 cokernel이 없고, 대신 distinguished triangle이 short exact sequence의 역할을 대신한다. 그러나 $D(\mathcal{A})$에는 원래의 abelian category $\mathcal{A}$가 degree $0$에 집중된 complex로 다시 박혀 있으며, 임의의 complex에서 그 cohomology object $H^i \in \mathcal{A}$를 뽑아내는 functor가 있다. T-structure는 이 <em-ko>어느 degree에 놓여 있는가</em-ko>라는 정보와 <em-ko>cohomology를 뽑아 abelian category로 떨어뜨리는</em-ko> 조작을 임의의 triangulated category 위에서 공리화한 것이다.

::: 정의 1
Triangulated category $\mathcal{T}$ 위의 *t-structure<sub>t-구조</sub>*는 full subcategory들의 쌍 $(\mathcal{T}^{\leq 0}, \mathcal{T}^{\geq 0})$로서, $\mathcal{T}^{\leq n} := \mathcal{T}^{\leq 0}[-n]$, $\mathcal{T}^{\geq n} := \mathcal{T}^{\geq 0}[-n]$으로 적을 때 다음 세 조건을 만족하는 것이다.

1. (포함) $\mathcal{T}^{\leq 0} \subseteq \mathcal{T}^{\leq 1}$이고 $\mathcal{T}^{\geq 1} \subseteq \mathcal{T}^{\geq 0}$이다.
2. (직교성) $X \in \mathcal{T}^{\leq 0}$, $Y \in \mathcal{T}^{\geq 1}$이면 $\Hom_{\mathcal{T}}(X, Y) = 0$이다.
3. (절단 삼각형) 임의의 $X \in \mathcal{T}$에 대해 distinguished triangle

$$A \rightarrow X \rightarrow B \xrightarrow{+1}$$

이 존재하여 $A \in \mathcal{T}^{\leq 0}$, $B \in \mathcal{T}^{\geq 1}$이다.
:::

직관적으로 $\mathcal{T}^{\leq 0}$은 <em-ko>degree $0$ 이하에 놓인</em-ko> 대상들, $\mathcal{T}^{\geq 0}$은 <em-ko>degree $0$ 이상에 놓인</em-ko> 대상들의 모임이다. Shift $[-n]$이 complex를 $n$칸 뒤로 밀므로 ([\[호몰로지 대수학\] §유도범주, ⁋정의 4](/ko/math/homological_algebra/derived_categories#def4){: data-lid="oh6w7" }), $\mathcal{T}^{\leq n} = \mathcal{T}^{\leq 0}[-n]$은 <em-ko>degree $n$ 이하</em-ko>를 뜻하고 첫째 조건은 $\mathcal{T}^{\leq 0} \subseteq \mathcal{T}^{\leq 1} \subseteq \cdots$, $\cdots \subseteq \mathcal{T}^{\geq 1} \subseteq \mathcal{T}^{\geq 0}$이라는 단조성을 말한다. 둘째 조건은 낮은 degree의 대상에서 더 높은 degree의 대상으로 가는 morphism이 없다는 것이며, 셋째 조건은 임의의 대상을 낮은 부분 $A$와 높은 부분 $B$로 쪼개는 삼각형의 존재를 보장한다. 이 삼각형은 사실 유일하며, 그로부터 절단 functor가 나온다.

::: 명제 2
$(\mathcal{T}^{\leq 0}, \mathcal{T}^{\geq 0})$이 t-structure이면 포함 functor $\mathcal{T}^{\leq n} \hookrightarrow \mathcal{T}$는 오른쪽 수반 $\tau_{\leq n}: \mathcal{T} \rightarrow \mathcal{T}^{\leq n}$을, 포함 functor $\mathcal{T}^{\geq n} \hookrightarrow \mathcal{T}$는 왼쪽 수반 $\tau_{\geq n}: \mathcal{T} \rightarrow \mathcal{T}^{\geq n}$을 가진다. 각 $X$에 대해 [정의 1](#def1){: data-lid="ld7r9" }의 절단 삼각형은 유일하게 결정되며 $X$에 functorial하고, 표준적으로

$$\tau_{\leq 0} X \rightarrow X \rightarrow \tau_{\geq 1} X \xrightarrow{+1}$$

의 형태이다.
:::
::: 증명
$X \in \mathcal{T}$에 [정의 1](#def1){: data-lid="14dcq" }의 셋째 조건을 적용해 삼각형 $A \rightarrow X \rightarrow B \xrightarrow{+1}$, $A \in \mathcal{T}^{\leq 0}$, $B \in \mathcal{T}^{\geq 1}$을 택한다. 임의의 $A' \in \mathcal{T}^{\leq 0}$에 대해 이 삼각형에 $\Hom_{\mathcal{T}}(A', -)$을 적용하자. 이로부터 long exact sequence를 얻는 것은 [\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="us0xz" }의 공리에서 나온다. Morphism $g:A'\rightarrow X$의 $B$로의 합성이 $0$이면, 삼각형 $A'\xrightarrow{\id}A'\rightarrow0\xrightarrow{+1}$에서 위의 삼각형으로 가는 morphism의 두 성분 $g$와 $0\rightarrow B$가 주어진 것이므로, (TR2)로 삼각형을 돌린 뒤 (TR3)을 쓰면 $g$의 lift $A'\rightarrow A$가 존재한다. 역으로 같은 삼각형을 비교하면 $A\rightarrow X\rightarrow B$의 합성은 $0$이다. 나머지 항에서의 exactness는 삼각형을 돌려서 얻고, $\Hom_{\mathcal{T}}(-,B')$에 대해서도 마찬가지이다. 따라서 exact sequence

$$\Hom(A', B[-1]) \rightarrow \Hom(A', A) \rightarrow \Hom(A', X) \rightarrow \Hom(A', B)$$

를 얻는다. $B \in \mathcal{T}^{\geq 1}$이고 $B[-1] \in \mathcal{T}^{\geq 2} \subseteq \mathcal{T}^{\geq 1}$이므로 직교성에 의해 양 끝 항이 $0$이고, 따라서

$$\Hom_{\mathcal{T}}(A', A) \xrightarrow{\sim} \Hom_{\mathcal{T}}(A', X)$$

이 모든 $A' \in \mathcal{T}^{\leq 0}$에 대해 성립한다. 이것이 바로 $A$가 포함 functor에 대한 $X$의 오른쪽 수반의 값임을 뜻하므로 $\tau_{\leq 0} X := A$로 둔다. 수반의 보편성에 의해 $A$는 유일한 동형을 제외하고 결정되고, 같은 보편성이 morphism $X \rightarrow X'$에 대한 $\tau_{\leq 0} X \rightarrow \tau_{\leq 0} X'$을 유일하게 주므로 functoriality가 따른다. 마찬가지로 임의의 $B' \in \mathcal{T}^{\geq 1}$에 대해 삼각형에 $\Hom_{\mathcal{T}}(-, B')$을 적용하면 long exact sequence

$$\Hom(A[1], B') \rightarrow \Hom(B, B') \rightarrow \Hom(X, B') \rightarrow \Hom(A, B')$$

를 얻는데, $A[1] \in \mathcal{T}^{\leq -1} \subseteq \mathcal{T}^{\leq 0}$이므로 양 끝 항이 $0$이고 $\Hom_{\mathcal{T}}(B, B') \cong \Hom_{\mathcal{T}}(X, B')$이다. 즉 $B$는 포함 functor에 대한 $X$의 왼쪽 수반의 값이므로 $\tau_{\geq 1} X := B$로 둔다. 끝으로 morphism $X \rightarrow X'$과 두 절단 삼각형이 주어지면 $\tau_{\leq 0}X \rightarrow \tau_{\leq 0}X'$을 삼각형 사이의 morphism으로 완성하는 $\tau_{\geq 1}X \rightarrow \tau_{\geq 1}X'$이 [\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="1dck1" }의 (TR3)에 의해 존재하고, 방금 본 동형에 의해 유일하다. 따라서 절단 삼각형 전체가 $X$에 functorial하며, $X \rightarrow X$를 항등 morphism으로 두면 유일성도 얻는다. 일반 degree $n$에 대한 결과는 shift $[-n]$을 적용하여 얻는다.
:::

절단 functor $\tau_{\leq n}$, $\tau_{\geq n}$이 갖추어졌으니, 이제 abelian category에서 cohomology를 뽑던 조작을 일반화할 수 있다. 두 절단을 합성하여 한 degree에 집중된 부분만을 추려내는 것이다.

::: 정의 3
t-structure $(\mathcal{T}^{\leq 0}, \mathcal{T}^{\geq 0})$의 *heart<sub>심장</sub>*는 full subcategory

$$\mathcal{C} := \mathcal{T}^{\leq 0} \cap \mathcal{T}^{\geq 0}$$

이다. 또 *cohomology functor<sub>코호몰로지 함자</sub>* $H^0: \mathcal{T} \rightarrow \mathcal{C}$를

$$H^0 := \tau_{\leq 0} \circ \tau_{\geq 0} \cong \tau_{\geq 0} \circ \tau_{\leq 0}$$

으로 정의하고, $n \in \mathbb{Z}$에 대해 $H^n(X) := H^0(X[n])$으로 적는다.
:::

정의에서 두 절단의 합성이 순서에 무관함, 즉 $\tau_{\leq 0}\tau_{\geq 0} \cong \tau_{\geq 0}\tau_{\leq 0}$임을 확인하자. 먼저 $X\in\mathcal{T}^{\leq n}$인 것은 모든 $B\in\mathcal{T}^{\geq n+1}$에 대해 $\Hom_{\mathcal{T}}(X,B)=0$인 것과 동치이다. 후자를 가정하면 [명제 2](#prop2){: data-lid="f1fw4" }에 의해 $\Hom(\tau_{\geq n+1}X,\tau_{\geq n+1}X)\cong\Hom(X,\tau_{\geq n+1}X)=0$이므로 $\tau_{\geq n+1}X=0$이고 $\tau_{\leq n}X\cong X$이기 때문이다. 쌍대로 $X\in\mathcal{T}^{\geq n}$인 것은 모든 $A\in\mathcal{T}^{\leq n-1}$에 대해 $\Hom_{\mathcal{T}}(A,X)=0$인 것과 동치이다. 특히 long exact sequence에 의해, distinguished triangle $X\rightarrow Y\rightarrow Z\xrightarrow{+1}$에서 $X$와 $Z$가 $\mathcal{T}^{\leq n}$에 속하면 $Y$도 그러하고, $\mathcal{T}^{\geq n}$에 대해서도 마찬가지이다.

이제 합성 $\tau_{\leq-1}X\rightarrow\tau_{\leq0}X\rightarrow X$에 [\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="965v5" }의 (TR4)를 적용하면, $\tau_{\leq-1}X\rightarrow\tau_{\leq0}X$의 mapping cone $E$에 대해 distinguished triangle

$$E\rightarrow\tau_{\geq0}X\rightarrow\tau_{\geq1}X\xrightarrow{+1}$$

을 얻는다. $E$는 $\tau_{\leq0}X$와 $(\tau_{\leq-1}X)[1]$의 extension이므로 $\mathcal{T}^{\leq0}$에 속하고, $(\tau_{\geq1}X)[-1]$과 $\tau_{\geq0}X$의 extension이므로 $\mathcal{T}^{\geq0}$에 속한다. 따라서 위의 삼각형은 $\tau_{\geq0}X$의 절단 삼각형이고 $E\cong\tau_{\leq0}\tau_{\geq0}X$이다. 한편 오른쪽 수반의 합성에 의해 $\tau_{\leq-1}\tau_{\leq0}X\cong\tau_{\leq-1}X$이므로 삼각형 $\tau_{\leq-1}X\rightarrow\tau_{\leq0}X\rightarrow E\xrightarrow{+1}$은 $\tau_{\leq0}X$의 절단 삼각형이고 $E\cong\tau_{\geq0}\tau_{\leq0}X$이다. 이 공통의 값 $E$는 $\mathcal{C}$에 속한다. Heart $\mathcal{C}$가 단순한 subcategory가 아니라 abelian category를 이룬다는 것이 t-structure 이론의 핵심 정리이다.

::: 정리 4
t-structure의 heart $\mathcal{C}$는 abelian category이며, cohomology functor $H^0: \mathcal{T} \rightarrow \mathcal{C}$는 cohomological functor이다. 즉 distinguished triangle $X \rightarrow Y \rightarrow Z \xrightarrow{+1}$에 대해 long exact sequence

$$\cdots \rightarrow H^n(X) \rightarrow H^n(Y) \rightarrow H^n(Z) \rightarrow H^{n+1}(X) \rightarrow \cdots$$

이 $\mathcal{C}$ 안에서 성립한다.
:::
::: 증명
$\mathcal{C}$는 extension에 대해 닫혀 있으므로 유한한 direct sum을 가진다. $\mathcal{C}$ 안의 morphism $f: X \rightarrow Y$에 대한 kernel과 cokernel을 절단으로 구성하자. $\mathcal{T}$ 안에서 [\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="s7bev" }의 (TR1)을 써서 $f$를 distinguished triangle $X \xrightarrow{f} Y \rightarrow C \xrightarrow{+1}$로 채운다. $C$는 $Y$와 $X[1]$의 extension이고 둘 다 $\mathcal{T}^{\geq-1}$과 $\mathcal{T}^{\leq0}$에 속하므로, $C$도 $\mathcal{T}^{\geq-1}\cap\mathcal{T}^{\leq0}$에 속한다. 따라서

$$K := H^{-1}(C) = \tau_{\leq 0}(C[-1]), \qquad Q := H^0(C) = \tau_{\geq 0}(C)$$

이다. 임의의 $W\in\mathcal{C}$에 대해 직교성에 의해 $\Hom(W,Y[-1])=0$이고 $\Hom(X[1],W)=0$이므로, 위의 삼각형의 long exact sequence와 [명제 2](#prop2){: data-lid="em0f0" }는 exact sequence

$$0\rightarrow\Hom(W,K)\rightarrow\Hom(W,X)\rightarrow\Hom(W,Y),\qquad 0\rightarrow\Hom(Q,W)\rightarrow\Hom(Y,W)\rightarrow\Hom(X,W)$$

를 준다. 즉 $K=\ker f$이고 $Q=\coker f$이다.

이제 $\coker(\ker f\rightarrow X)\cong\ker(Y\rightarrow\coker f)$임을 보이면 $\mathcal{C}$는 abelian category이다. 합성 $Y\rightarrow C\rightarrow Q$에 대한 distinguished triangle을 $I\rightarrow Y\rightarrow Q\xrightarrow{+1}$로 적자. $\tau_{\leq-1}C=K[1]$이므로, 이 합성에 (TR4)를 적용하면 distinguished triangle

$$K\rightarrow X\rightarrow I\xrightarrow{+1}$$

을 얻고 합성 $X\rightarrow I\rightarrow Y$는 $f$이다. 첫째 삼각형에 의해 $I$는 $Q[-1]$과 $Y$의 extension이므로 $\mathcal{T}^{\geq0}$에 속하고, 둘째 삼각형에 의해 $X$와 $K[1]$의 extension이므로 $\mathcal{T}^{\leq0}$에 속한다. 즉 $I\in\mathcal{C}$이다. 앞 문단을 $Y\rightarrow Q$와 $K\rightarrow X$에 적용하면 $I=\ker(Y\rightarrow Q)$이고 $I=\coker(K\rightarrow X)$이다.

끝으로 $H^0$이 cohomological functor임을 보인다. Distinguished triangle $X\rightarrow Y\rightarrow Z\xrightarrow{+1}$이 주어졌다 하자. 우선 $X,Y,Z$가 모두 $\mathcal{T}^{\leq0}$에 속하면, 임의의 $W\in\mathcal{C}$에 대해 $\Hom(X[1],W)=0$이고 $\Hom(X,W)\cong\Hom(H^0(X),W)$이며 $Y$, $Z$도 마찬가지이므로 $H^0(X)\rightarrow H^0(Y)\rightarrow H^0(Z)\rightarrow0$은 exact이다. 다음으로 $X\in\mathcal{T}^{\leq0}$만을 가정하자. 임의의 $W\in\mathcal{T}^{\geq1}$에 대해 $\Hom(X,W)=\Hom(X[1],W)=0$이므로 $\tau_{\geq1}Y\cong\tau_{\geq1}Z$이고, 합성 $Y\rightarrow Z\rightarrow\tau_{\geq1}Z$에 (TR4)를 적용하면 distinguished triangle $X\rightarrow\tau_{\leq0}Y\rightarrow\tau_{\leq0}Z\xrightarrow{+1}$을 얻는다. $H^0(\tau_{\leq0}Y)\cong H^0(Y)$이므로 앞의 경우에 의해 이 때에도 $H^0(X)\rightarrow H^0(Y)\rightarrow H^0(Z)\rightarrow0$은 exact이다. 쌍대로 $Z\in\mathcal{T}^{\geq0}$이면 $0\rightarrow H^0(X)\rightarrow H^0(Y)\rightarrow H^0(Z)$가 exact이다.

일반적인 경우 합성 $\tau_{\leq0}X\rightarrow X\rightarrow Y$의 mapping cone을 $U$라 하면, 방금 본 것에 의해 $H^0(X)\rightarrow H^0(Y)\rightarrow H^0(U)\rightarrow0$은 exact이다. 이 합성에 (TR4)를 적용하고 삼각형을 돌리면 distinguished triangle $U\rightarrow Z\rightarrow(\tau_{\geq1}X)[1]\xrightarrow{+1}$을 얻는다. $(\tau_{\geq1}X)[1]\in\mathcal{T}^{\geq0}$이므로 $H^0(U)\rightarrow H^0(Z)$는 단사이다. 따라서 $H^0(X)\rightarrow H^0(Y)\rightarrow H^0(Z)$는 exact이고, 이를 돌린 삼각형들에 적용하면 long exact sequence를 얻는다.
:::

t-structure가 추상적으로 무엇을 포착하는지는 가장 기본적인 예에서 분명해진다. 유도 범주 $D(\mathcal{A})$에는 원래의 abelian category $\mathcal{A}$를 heart로 회복하는 t-structure가 있다.

::: 예시 5
Abelian category $\mathcal{A}$의 유도 범주 $D(\mathcal{A})$ 위에서

$$D^{\leq 0}(\mathcal{A}) := \{ C^\bullet \mid H^i(C^\bullet) = 0 \text{ for } i > 0 \}, \qquad D^{\geq 0}(\mathcal{A}) := \{ C^\bullet \mid H^i(C^\bullet) = 0 \text{ for } i < 0 \}$$

으로 두면 $(D^{\leq 0}, D^{\geq 0})$은 t-structure이며, 이를 *standard t-structure*라 부른다. 그 heart는 $\mathcal{A}$ (정확히는 $A \mapsto A[0]$로 박힌 full subcategory)이고, cohomology functor $H^0$은 complex의 통상적 $0$차 cohomology object이다.
:::

세 공리를 점검한다. 포함 조건은 cohomology의 소멸 범위가 넓어지는 단조성이므로 자명하게 성립한다. 직교성은 $C^\bullet \in D^{\leq 0}$, $D^\bullet \in D^{\geq 1}$일 때 $\Hom_{D(\mathcal{A})}(C^\bullet, D^\bullet) = 0$임을 말한다. 이러한 morphism을 roof $C^\bullet \leftarrow E^\bullet \rightarrow D^\bullet$으로 나타내자. $E^\bullet$의 cohomology는 degree $\leq 0$에만 있으므로 $\tau_{\leq 0}E^\bullet = (\cdots \rightarrow E^{-1} \rightarrow \ker d^0 \rightarrow 0)$에서 $E^\bullet$으로의 inclusion은 quasi-isomorphism이고, $D^\bullet$의 cohomology는 degree $\geq 1$에만 있으므로 $D^\bullet$에서 $(0 \rightarrow D^1/\im d^0 \rightarrow D^2 \rightarrow \cdots)$으로의 projection은 quasi-isomorphism이다. 따라서 이 morphism은 degree $\leq 0$에 놓인 complex에서 degree $\geq 1$에 놓인 complex로의 chain map으로 대표되고, 이는 $0$이다. 절단 삼각형은 good truncation

$$\tau_{\leq 0} C^\bullet = (\cdots \rightarrow C^{-1} \rightarrow \ker d^0 \rightarrow 0), \qquad \tau_{\geq 1} C^\bullet = (0 \rightarrow \im d^0 \rightarrow C^1 \rightarrow \cdots)$$

이 주는 short exact sequence에서 나온다. Heart는 $H^i = 0$ ($i \neq 0$)인 complex들, 곧 한 degree에 집중된 complex들이고 이는 $\mathcal{A}$와 동치이다. 이 standard t-structure 위에서 [정리 4](#thm4){: data-lid="v9k4s" }는 [\[호몰로지 대수학\] §유도범주, ⁋정의 12](/ko/math/homological_algebra/derived_categories#def12){: data-lid="43r60" }를 만족하는 triangulated category $D(\mathcal{A})$에서 distinguished triangle이 $\mathcal{A}$ 안의 cohomology long exact sequence를 준다는 익숙한 사실이 된다. Perverse sheaf의 이론은 같은 유도 범주 위에 standard t-structure와 *다른* t-structure를 얹고, 그 heart로 새로운 abelian category를 얻는 데에 있다.

## Perverse (middle) t-structure

이제 무대를 constructible derived category로 옮긴다. $X$ 위의 bounded constructible complex들이 이루는 full triangulated subcategory $D^b_c(X)$는 [§Verdier duality, ⁋정의 6](/ko/math/sheaf_theory/verdier_duality#def6){: data-lid="os4jo" }에서 algebraic stratification을 써서 정의하였고, 그것이 여섯 functor와 Verdier dual functor $\mathbf{D}_X$ 모두에 대해 닫혀 있음을 그 글에서 보았다. Standard t-structure는 cohomology sheaf $\mathcal{H}^i(\mathcal{F})$가 어느 degree에서 살아 있는지만 보지만, constructible 세계에서는 각 $\mathcal{H}^i$의 support가 closed subvariety이므로 그 *차원*이라는 추가 정보가 있다. Middle perversity t-structure는 degree와 차원을 한꺼번에 묶어, cohomology가 높은 degree로 갈수록 support가 그만큼 작아질 것을 요구한다.

::: 정의 6
$\mathcal{F}^\bullet \in D^b_c(X)$의 cohomology sheaf의 support를 $\operatorname{supp}\mathcal{H}^i(\mathcal{F}^\bullet) := \overline{\{x \in X \mid \mathcal{H}^i(\mathcal{F}^\bullet)_x \neq 0\}}$로 적는다. *perverse t-structure* (middle perversity)를 다음 full subcategory들로 정의한다.

$$
{}^{p}D^{\leq 0}(X) := \{ \mathcal{F}^\bullet \mid \dim \operatorname{supp}\mathcal{H}^i(\mathcal{F}^\bullet) \leq -i \text{ for all } i \},
$$

$$
{}^{p}D^{\geq 0}(X) := \{ \mathcal{F}^\bullet \mid \mathbf{D}_X \mathcal{F}^\bullet \in {}^{p}D^{\leq 0}(X) \}.
$$

첫째 조건을 *support 조건*, 둘째를 정의하는 $\dim \operatorname{supp}\mathcal{H}^i(\mathbf{D}_X \mathcal{F}^\bullet) \leq -i$를 *cosupport 조건*이라 부른다. 이 t-structure의 heart

$$\operatorname{Perv}(X) := {}^{p}D^{\leq 0}(X) \cap {}^{p}D^{\geq 0}(X)$$

의 대상을 $X$ 위의 *perverse sheaf<sub>perverse 층</sub>*라 부른다.
:::

Support 조건은 degree $i$가 커질수록 support의 차원이 $-i$ 이하로 줄어들기를 요구하며, 특히 $i > 0$이면 $\dim \operatorname{supp}\mathcal{H}^i \leq -i < 0$이므로 $\mathcal{H}^i = 0$이다. 따라서 ${}^{p}D^{\leq 0}$의 대상은 degree $\leq 0$에 집중되고, support가 $d$차원인 곳에서는 degree $-d$까지만 cohomology를 가질 수 있다.

{% diagram Math/Sheaf_Theory/Perverse_Sheaves-1.svg width="16.10em" alt="degree i와 cohomology sheaf의 support 차원에서 support 조건이 허용하는 삼각형" %}

Cosupport 조건은 이 제약을 $\mathbf{D}_X$로 옮긴 것으로, biduality $\mathbf{D}_X^2 \cong \id$ ([§Verdier duality, ⁋정리 7](/ko/math/sheaf_theory/verdier_duality#thm7){: data-lid="syppz" }) 덕분에 두 조건이 $\mathbf{D}_X$ 아래에서 정확히 맞교환된다. Smooth connected $n$차원 variety $X$ 위의 finite rank local system $L$에 대해 $L[n]$을 보면, $\mathcal{H}^{-n}(L[n]) = L$의 support가 $X$ 전체이므로 $\dim X = n \leq -(-n) = n$이 등호로 성립하고 다른 degree의 cohomology가 없어 support 조건을 만족하며, $\mathbf{D}_X(L[n]) \cong L^\vee[n]$ 역시 같은 이유로 support 조건을 만족하므로 $L[n] \in \operatorname{Perv}(X)$이다. 이것이 이름의 *middle*이 가리키는 normalization이다.

이제 이 두 subcategory가 정말로 t-structure를 이룬다는 것을 보인다. 이를 위해 다음 용어를 쓴다. Triangulated functor $F:D^b_c(X)\rightarrow D^b_c(Y)$가 ${}^{p}D^{\leq0}(X)$를 ${}^{p}D^{\leq0}(Y)$로 보내면 *right t-exact*, ${}^{p}D^{\geq0}(X)$를 ${}^{p}D^{\geq0}(Y)$로 보내면 *left t-exact*, 둘 다이면 *t-exact*라 한다. 일반적인 t-structure들 사이의 functor에 대해서도 마찬가지이다. 또 t-structure가 *bounded*라는 것은 모든 대상이 충분히 큰 $n$에 대해 $\mathcal{T}^{\leq n}\cap\mathcal{T}^{\geq-n}$에 속하는 것이다.

닫힌 subvariety $i:Z\hookrightarrow X$와 그 보충집합 $j:U\hookrightarrow X$에 대해 $j^{-1}$, $j_!$, $i^{-1}$, $i_\ast$는 exact functor이고 cohomology sheaf의 support의 차원을 늘리지 않으므로 right t-exact이다. [§Verdier duality, ⁋명제 8](/ko/math/sheaf_theory/verdier_duality#prop8){: data-lid="mw2b4" }에 의해 $\mathbf{D}$는 이들을 각각 $j^{-1}$, $Rj_\ast$, $i^!$, $i_\ast$로 바꾸므로 이 네 functor는 left t-exact이다. 따라서 $j^{-1}$과 $i_\ast$는 t-exact이다. 또 $\mathcal{H}^m(\mathcal{F}^\bullet)$의 support의 차원은 $U$와 $Z$로 제한한 것의 support의 차원 가운데 큰 것이므로, $\mathcal{F}^\bullet\in{}^{p}D^{\leq0}(X)$인 것은 $j^{-1}\mathcal{F}^\bullet\in{}^{p}D^{\leq0}(U)$이고 $i^{-1}\mathcal{F}^\bullet\in{}^{p}D^{\leq0}(Z)$인 것과 동치이다. 쌍대로 $\mathcal{F}^\bullet\in{}^{p}D^{\geq0}(X)$인 것은 $j^{-1}\mathcal{F}^\bullet\in{}^{p}D^{\geq0}(U)$이고 $i^!\mathcal{F}^\bullet\in{}^{p}D^{\geq0}(Z)$인 것과 동치이다.

모든 성분이 $d$차원인 smooth variety $X$ 위에서 모든 cohomology sheaf가 local system인 complex $\mathcal{F}^\bullet$에 대해서는 두 조건을 degree로 읽을 수 있다. $\mathcal{F}^\bullet\in{}^{p}D^{\leq0}(X)$인 것은 $m>-d$에서 $\mathcal{H}^m(\mathcal{F}^\bullet)=0$인 것이다. Degree $m$에 놓인 local system의 Verdier dual은 degree $-m-2d$에 놓인 local system이므로, $\mathcal{F}^\bullet\in{}^{p}D^{\geq0}(X)$인 것은 $m<-d$에서 $\mathcal{H}^m(\mathcal{F}^\bullet)=0$인 것이다. 특히 이러한 perverse sheaf는 local system $L$에 대한 $L[d]$이다.

::: 정리 7
$({}^{p}D^{\leq 0}(X), {}^{p}D^{\geq 0}(X))$은 $D^b_c(X)$ 위의 bounded t-structure이다. 따라서 $\operatorname{Perv}(X)$은 abelian category이고, 그 위의 cohomology functor ${}^{p}\mathcal{H}^i: D^b_c(X) \rightarrow \operatorname{Perv}(X)$이 정의된다. 또한 Verdier dual functor는 $\mathbf{D}_X({}^{p}D^{\leq 0}) = {}^{p}D^{\geq 0}$, $\mathbf{D}_X({}^{p}D^{\geq 0}) = {}^{p}D^{\leq 0}$을 만족하므로 $\operatorname{Perv}(X)$을 자기 자신으로 보내며, $\operatorname{Perv}(X)$은 Noetherian이자 Artinian, 즉 모든 대상이 유한 길이를 가진다.
:::
::: 증명
포함 조건은 정의에서 곧바로 나오고, $\mathbf{D}_X$가 두 subcategory를 맞바꾸는 것은 정의와 biduality에서 나온다.

직교성을 보이기 위해 $\mathcal{F}^\bullet\in{}^{p}D^{\leq0}(X)$, $\mathcal{G}^\bullet\in{}^{p}D^{\geq1}(X)$라 하자. $\mathcal{F}^\bullet$과 $\mathbf{D}_X\mathcal{G}^\bullet$의 cohomology sheaf가 모두 각 stratum에서 local system이고 각 stratum이 connected인 stratification을 택하고, $\Hom(\mathcal{F}^\bullet,\mathcal{G}^\bullet)=0$임을 stratum의 수에 대한 귀납법으로 보인다. $d$차원 stratum $S$의 embedding을 $i_S$라 하면, support 조건에 의해 $i_S^{-1}\mathcal{F}^\bullet$의 cohomology는 $-d$ 이하의 degree에만 있다. 마찬가지로 $i_S^{-1}\mathbf{D}_X\mathcal{G}^\bullet$의 cohomology는 $-d-1$ 이하의 degree에만 있으므로, 그 Verdier dual $i_S^!\mathcal{G}^\bullet$의 cohomology는 $1-d$ 이상의 degree에만 있다. 따라서 standard t-structure의 직교성에 의해 $\Hom(i_S^{-1}\mathcal{F}^\bullet,i_S^!\mathcal{G}^\bullet)=0$이다. 이제 차원이 가장 큰 stratum $S$를 택하면, $S$는 다른 stratum의 closure와 만나지 않으므로 $X$에서 열려 있다. $j=i_S$라 하고 $i$를 그 보충집합의 embedding이라 하면, [§고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="zvvfb" }의 둘째 triangle에서 exact sequence

$$\Hom(i^{-1}\mathcal{F}^\bullet,i^!\mathcal{G}^\bullet)\rightarrow\Hom(\mathcal{F}^\bullet,\mathcal{G}^\bullet)\rightarrow\Hom(j^{-1}\mathcal{F}^\bullet,j^{-1}\mathcal{G}^\bullet)$$

를 얻는다. 왼쪽은 귀납 가정에 의해, 오른쪽은 $j^{-1}=j^!$이므로 방금 본 것에 의해 $0$이다.

절단 삼각형의 존재는 $X$에 대한 Noetherian induction으로 보인다. 즉 $X$와 다른 모든 닫힌 subvariety $Z\subseteq X$에 대해 이를 가정한다. $\mathcal{F}^\bullet\in D^b_c(X)$에 대해, 모든 $\mathcal{H}^m(\mathcal{F}^\bullet)$이 local system이 되는 공집합이 아닌 smooth irreducible 열린집합 $j:U\hookrightarrow X$를 택하고 그 차원을 $d$, 보충집합의 embedding을 $i:Z\hookrightarrow X$라 하자. Standard truncation $\tau_{\leq-d}j^{-1}\mathcal{F}^\bullet$과 $\tau_{\geq1-d}j^{-1}\mathcal{F}^\bullet$은 각각 ${}^{p}D^{\leq0}(U)$와 ${}^{p}D^{\geq1}(U)$에 속한다. 이제 $\mathcal{Y}^\bullet$과 $\mathcal{A}^\bullet$을 distinguished triangle

$$\mathcal{Y}^\bullet\rightarrow\mathcal{F}^\bullet\rightarrow Rj_\ast\tau_{\geq1-d}j^{-1}\mathcal{F}^\bullet\xrightarrow{+1},\qquad \mathcal{A}^\bullet\rightarrow\mathcal{Y}^\bullet\rightarrow i_\ast{}^{p}\tau_{\geq1}i^{-1}\mathcal{Y}^\bullet\xrightarrow{+1}$$

로 정의한다. 여기서 ${}^{p}\tau_{\geq1}i^{-1}\mathcal{Y}^\bullet$은 귀납 가정에 의해 존재한다. $j^{-1}\mathcal{A}^\bullet\cong j^{-1}\mathcal{Y}^\bullet\cong\tau_{\leq-d}j^{-1}\mathcal{F}^\bullet$이고 $i^{-1}\mathcal{A}^\bullet\cong{}^{p}\tau_{\leq0}i^{-1}\mathcal{Y}^\bullet$이므로 $\mathcal{A}^\bullet\in{}^{p}D^{\leq0}(X)$이다. 합성 $\mathcal{A}^\bullet\rightarrow\mathcal{Y}^\bullet\rightarrow\mathcal{F}^\bullet$의 mapping cone을 $\mathcal{B}^\bullet$이라 하면 (TR4)에 의해 distinguished triangle

$$i_\ast{}^{p}\tau_{\geq1}i^{-1}\mathcal{Y}^\bullet\rightarrow\mathcal{B}^\bullet\rightarrow Rj_\ast\tau_{\geq1-d}j^{-1}\mathcal{F}^\bullet\xrightarrow{+1}$$

이 있다. $j^{-1}i_\ast=0$이고 그 오른쪽 수반을 취하면 $i^!Rj_\ast=0$이므로, $j^{-1}\mathcal{B}^\bullet\cong\tau_{\geq1-d}j^{-1}\mathcal{F}^\bullet$이고 $i^!\mathcal{B}^\bullet\cong{}^{p}\tau_{\geq1}i^{-1}\mathcal{Y}^\bullet$이다. 따라서 $\mathcal{B}^\bullet\in{}^{p}D^{\geq1}(X)$이고, $\mathcal{A}^\bullet\rightarrow\mathcal{F}^\bullet\rightarrow\mathcal{B}^\bullet\xrightarrow{+1}$이 구하는 삼각형이다. $\mathcal{F}^\bullet$의 cohomology가 $b$ 이하의 degree에만 있으면 $\mathcal{F}^\bullet\in{}^{p}D^{\leq b+\dim X}(X)$이고, 이를 $\mathbf{D}_X\mathcal{F}^\bullet$에도 적용하면 이 t-structure가 bounded임을 안다. $\operatorname{Perv}(X)$가 abelian category이고 ${}^{p}\mathcal{H}^i$가 정의되는 것은 [정리 4](#thm4){: data-lid="pnru9" }이다.

남은 것은 유한 길이성이다. 우선 perverse sheaf $\mathcal{S}$가 닫힌 subvariety $Z$에 support를 가지면 $j^{-1}\mathcal{S}=0$이므로 두 recollement triangle에 의해 $\mathcal{S}\cong i_\ast i^{-1}\mathcal{S}\cong i_\ast i^!\mathcal{S}$이다. 따라서 $\mathcal{K}=i^{-1}\mathcal{S}\cong i^!\mathcal{S}$는 $Z$ 위의 perverse sheaf이고 $\mathcal{S}\cong i_\ast\mathcal{K}$이다. 또 $d$차원 smooth irreducible variety $U$ 위의 local system $L$과 차원이 $d$보다 작은 닫힌 subvariety $i:W\hookrightarrow U$에 대해

$$\Hom(i_\ast\mathcal{K},L[d])=0,\qquad\Hom(L[d],i_\ast\mathcal{K})=0\qquad(\mathcal{K}\in\operatorname{Perv}(W))\tag{1}$$

이다. $i^{-1}L[d]$는 degree $-d$에만 cohomology를 가지고 $\dim W\leq d-1$이므로 ${}^{p}D^{\leq-1}(W)$에 속하고, 직교성에 의해 둘째 식을 얻는다. 첫째 식은 $\mathbf{D}_U$를 적용하여 얻는다.

이제 $\operatorname{Perv}(X)$가 Noetherian임을 다시 $X$에 대한 Noetherian induction으로 보인다. $\mathcal{F}\in\operatorname{Perv}(X)$의 부분대상들의 증가열 $\mathcal{F}_1\subseteq\mathcal{F}_2\subseteq\cdots$를 생각하고, $X$의 smooth irreducible 열린집합 $U$를 고정하여 $d=\dim U$라 하자. 임의의 perverse sheaf $\mathcal{G}$는 $U$의 어떤 dense 열린집합 위에서 $M[d]$ 꼴이고, 이 local system $M$의 rank는 short exact sequence에 대해 additive이다. $\mathcal{F}_j$에 대응하는 rank들은 증가하고 $\mathcal{F}$에 대응하는 rank 이하이므로 어떤 $j_0$부터 일정하다. $\mathcal{N}=\mathcal{F}/\mathcal{F}_{j_0}$로 두고, $\mathcal{N}$이 $U$의 dense 열린집합 $U'$ 위에서 $L[d]$ 꼴이라 하자. $j\geq j_0$에 대해 $\mathcal{F}_j/\mathcal{F}_{j_0}\subseteq\mathcal{N}$에 대응하는 rank는 $0$이므로, 이를 $U'$으로 제한한 것은 차원이 $d$보다 작은 닫힌집합에 support를 가지는 $L[d]$의 부분대상이고, (1)의 첫째 식에 의해 $0$이다. 즉 $i:Z\hookrightarrow X$를 $U'$의 보충집합의 embedding이라 하면 $\mathcal{F}_j/\mathcal{F}_{j_0}\cong i_\ast\mathcal{K}_j$이다. 그런데 $i^!\mathcal{N}\in{}^{p}D^{\geq0}(Z)$이므로

$$\Hom(i_\ast\mathcal{K}_j,\mathcal{N})\cong\Hom(\mathcal{K}_j,i^!\mathcal{N})\cong\Hom(\mathcal{K}_j,{}^{p}\mathcal{H}^0(i^!\mathcal{N}))$$

이고, 따라서 $\mathcal{K}_j$들은 $\operatorname{Perv}(Z)$ 안에서 ${}^{p}\mathcal{H}^0(i^!\mathcal{N})$의 부분대상들의 증가열을 이룬다. 귀납 가정에 의해 이 열은 유한 번 뒤에 일정하다. 끝으로 $\mathcal{F}$의 부분대상들의 감소열 $\mathcal{F}_j$에 대해 $\mathbf{D}_X(\mathcal{F}/\mathcal{F}_j)$는 $\mathbf{D}_X\mathcal{F}$의 부분대상들의 증가열이므로 $\operatorname{Perv}(X)$는 Artinian이기도 하다.
:::

[정리 7](#thm7){: data-lid="eyymb" }이 보장하는 self-duality가 perverse sheaf 이론의 출발 동기를 정확히 실현한다. $\mathbf{D}_X$가 $\operatorname{Perv}(X)$을 보존하므로, perverse sheaf 가운데 $\mathbf{D}_X \mathcal{F} \cong \mathcal{F}$인 자기쌍대 대상을 논할 수 있고, 그러한 대상의 *hypercohomology* $H^k(X,\mathcal{F}):=H^k(R\Gamma(X,\mathcal{F}))$는 [§Verdier duality, ⁋따름정리 5](/ko/math/sheaf_theory/verdier_duality#cor5){: data-lid="2hg4e" }에 의해 Poincaré duality $H^k(X,\mathcal{F})\cong H^{-k}_c(X,\mathcal{F})^\vee$를 만족한다. 가장 단순한 경우를 점검하자.

::: 예시 8
한 점 $X = \{\ast\}$ 위에서는 $D^b_c(\{\ast\}) = D^b(\operatorname{Vec}^{fd}_k)$ (유한차원 $k$-벡터공간의 bounded derived category)이고, $\dim\{\ast\} = 0$이므로 perverse t-structure는 standard t-structure와 일치한다. 따라서

$$\operatorname{Perv}(\{\ast\}) \cong \operatorname{Vec}^{fd}_k$$

이며, perverse sheaf는 한 degree $0$에 놓인 유한차원 벡터공간이다. 한편 smooth connected $n$차원 variety $X$ 위에서는, [정의 6](#def6){: data-lid="vlf8f" } 직후에 보았듯 local system의 shift $L[n]$이 perverse sheaf이며, $L$이 자기쌍대 ($L \cong L^\vee$)이면 $\mathbf{D}_X(L[n]) \cong L^\vee[n] \cong L[n]$이 자기쌍대 perverse sheaf이다.
:::

[예시 8](#ex8){: data-lid="5gx97" }의 smooth한 경우와 대조적으로, 특이공간에서는 상수 sheaf의 shift가 self-duality를 잃을 수 있다.

::: 참고 9
[§Verdier duality, ⁋예시 10](/ko/math/sheaf_theory/verdier_duality#ex10){: data-lid="hfgr4" }의 node $X = \{xy = 0\}$ (복소 $1$차원)에서 $k_X[1]$을 생각하면, $\mathbf{D}_X(k_X[1]) \cong \omega_X[-1]$인데 $\omega_X$가 원점에서 두 degree에 퍼진 잉여 stalk를 가지므로 $\mathbf{D}_X(k_X[1]) \not\cong k_X[1]$이다. 즉 smooth variety였다면 자기쌍대였을 $k_X[\dim]$이 singular point 때문에 self-duality를 잃는다. 이 결함을 메우는 자기쌍대 perverse sheaf가 다음 절의 IC sheaf이며, node의 경우 그것은 두 분지 각각의 $k[1]$의 direct sum으로 분해되어 $k_X[1]$과는 원점 stalk가 다르다. 이는 [명제 11](#prop11){: data-lid="wbqun" } 직후에 확인한다.
:::

## IC 층과 intermediate extension

[정리 7](#thm7){: data-lid="0sko1" }에 의해 $\operatorname{Perv}(X)$은 유한 길이의 abelian category이므로, Jordan–Hölder 의미에서 그 simple 대상이 모든 perverse sheaf의 구성 벽돌이 된다. 우리는 이 simple 대상을 명시적으로 구성한다. 그 도구는 열린 부분 위의 perverse sheaf를 전체로 <em-ko>중간만큼</em-ko> 연장하는 functor이다. 두 극단적 연장인 $j_!$과 $Rj_\ast$은 일반적으로 perverse sheaf를 perverse sheaf로 보내지 않지만, 그 perverse cohomology 사이의 자연 morphism의 image를 취하면 perverse sheaf가 되며 이것이 intermediate extension이다.

::: 정의 10
Open embedding $j: U \hookrightarrow X$와 perverse sheaf $\mathcal{F} \in \operatorname{Perv}(U)$에 대해, 표준 morphism $j_! \mathcal{F} \rightarrow Rj_\ast \mathcal{F}$에 perverse cohomology ${}^{p}\mathcal{H}^0$을 적용하여 얻는 $\operatorname{Perv}(X)$ 안의 morphism의 image

$$j_{!\ast} \mathcal{F} := \im\big({}^{p}\mathcal{H}^0(j_! \mathcal{F}) \rightarrow {}^{p}\mathcal{H}^0(Rj_\ast \mathcal{F})\big)$$

을 $\mathcal{F}$의 *intermediate extension<sub>중간 연장</sub>*이라 부른다. 나아가 irreducible closed subvariety $Z \subseteq X$ (복소 차원 $d$)와 그 smooth한 dense 열린 부분 $U_Z \subseteq Z$ 위의 local system $L$에 대해, open embedding $j: U_Z \hookrightarrow Z$와 closed embedding $i_Z: Z \hookrightarrow X$를 두고

$$\operatorname{IC}_Z(L) := (i_Z)_\ast j_{!\ast}(L[d]) \in \operatorname{Perv}(X)$$

을 $(Z, L)$의 *intersection cohomology sheaf* 또는 *IC sheaf*라 부른다.
:::

정의에서 $L[d]$는 smooth $d$차원 variety $U_Z$ 위의 perverse sheaf이고 ([예시 8](#ex8){: data-lid="ijdoo" }), closed embedding에 대한 $(i_Z)_\ast$은 perverse sheaf를 perverse sheaf로 보내는 t-exact functor이므로 $\operatorname{IC}_Z(L)$은 $X$ 위의 perverse sheaf이다. $j^{-1}$도 t-exact이므로 $U_Z$로 제한하면 $L[d]$로 돌아오고, 따라서 support는 $Z$이다. $X$ 자신이 irreducible이고 $L$이 trivial rank $1$ local system이면 $\operatorname{IC}_X := \operatorname{IC}_X(k_{U})$로 적고, 이것이 $X$의 intersection cohomology를 계산하는 complex이다. Smooth한 $X$에서는 $U = X$, $j = \id$이므로 $\operatorname{IC}_X = k_X[\dim X]$이 되어 [예시 8](#ex8){: data-lid="w3dg5" }의 상수 sheaf shift로 환원된다.

Intermediate extension의 결정적 성질은 그것이 열린 부분 위의 자료를 closed 부분으로 <em-ko>과잉도 부족도 없이</em-ko> 연장한다는 것이며, 이를 부분대상과 quotient object의 support로 특징짓는다.

::: 명제 11
Open embedding $j: U \hookrightarrow X$, closed 보충 $i: Z = X \setminus U \hookrightarrow X$와 $\mathcal{F} \in \operatorname{Perv}(U)$에 대해 다음이 성립한다.

1. $j_{!\ast}\mathcal{F}$는 $j^{-1}(j_{!\ast}\mathcal{F}) \cong \mathcal{F}$인 $\operatorname{Perv}(X)$의 대상 가운데, $Z$에 support를 가진 $0$ 아닌 부분대상도 quotient object도 가지지 않는 유일한 것이다.
2. Verdier duality와 교환한다. 즉 $\mathbf{D}_X(j_{!\ast}\mathcal{F}) \cong j_{!\ast}(\mathbf{D}_U \mathcal{F})$이다. 특히 $L$이 자기쌍대 local system이면 $\operatorname{IC}_Z(L)$은 자기쌍대 perverse sheaf이다.
:::
::: 증명
(1) $j^{-1}$은 t-exact이고 $j^{-1}j_!\mathcal{F}\cong\mathcal{F}\cong j^{-1}Rj_\ast\mathcal{F}$이므로 $j^{-1}(j_{!\ast}\mathcal{F})\cong\mathcal{F}$이다. [§고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="blf2s" }을 써서 [정리 7](#thm7){: data-lid="hucaq" }의 증명에서 본 것과 같이 $Z$에 support를 가진 perverse sheaf는 $\mathcal{K}\in\operatorname{Perv}(Z)$에 대한 $i_\ast\mathcal{K}$ 꼴이다. $Rj_\ast$는 left t-exact이고 $j_!$은 right t-exact이므로 ${}^{p}\mathcal{H}^0(Rj_\ast\mathcal{F})={}^{p}\tau_{\leq0}Rj_\ast\mathcal{F}$, ${}^{p}\mathcal{H}^0(j_!\mathcal{F})={}^{p}\tau_{\geq0}j_!\mathcal{F}$이고, 따라서

$$\begin{aligned}
\Hom(i_\ast\mathcal{K},{}^{p}\mathcal{H}^0(Rj_\ast\mathcal{F}))&\cong\Hom(i_\ast\mathcal{K},Rj_\ast\mathcal{F})\cong\Hom(j^{-1}i_\ast\mathcal{K},\mathcal{F})=0,\\
\Hom({}^{p}\mathcal{H}^0(j_!\mathcal{F}),i_\ast\mathcal{K})&\cong\Hom(j_!\mathcal{F},i_\ast\mathcal{K})\cong\Hom(\mathcal{F},j^{-1}i_\ast\mathcal{K})=0
\end{aligned}$$

이다. $j_{!\ast}\mathcal{F}$는 ${}^{p}\mathcal{H}^0(Rj_\ast\mathcal{F})$의 부분대상이고 ${}^{p}\mathcal{H}^0(j_!\mathcal{F})$의 quotient object이므로, $Z$에 support를 가진 $0$ 아닌 부분대상도 quotient object도 가지지 않는다.

유일성을 보이기 위해 $\mathcal{G}\in\operatorname{Perv}(X)$가 $j^{-1}\mathcal{G}\cong\mathcal{F}$이고 같은 성질을 가진다 하자. 두 수반 $(j_!,j^{-1})$, $(j^{-1},Rj_\ast)$가 주는 morphism $j_!\mathcal{F}\rightarrow\mathcal{G}\rightarrow Rj_\ast\mathcal{F}$의 합성은 표준 morphism이고, ${}^{p}\mathcal{H}^0$을 적용하면

$${}^{p}\mathcal{H}^0(j_!\mathcal{F})\rightarrow\mathcal{G}\rightarrow{}^{p}\mathcal{H}^0(Rj_\ast\mathcal{F})$$

을 얻는다. 두 morphism은 $U$ 위에서 동형이므로 첫째의 cokernel과 둘째의 kernel은 $Z$에 support를 가지고, 각각 $\mathcal{G}$의 quotient object와 부분대상이므로 $0$이다. 즉 첫째는 전사이고 둘째는 단사이므로 $\mathcal{G}$는 합성의 image $j_{!\ast}\mathcal{F}$와 같다.

(2) Verdier duality는 [§Verdier duality, ⁋명제 8](/ko/math/sheaf_theory/verdier_duality#prop8){: data-lid="4zs5e" }에 의해 $j_!$과 $Rj_\ast$을 맞교환하고 $j^{-1}$을 보존하므로, morphism $j_!\mathcal{F} \rightarrow Rj_\ast\mathcal{F}$에 $\mathbf{D}_X$를 적용하면 $\mathbf{D}_U\mathcal{F}$에 대한 같은 종류의 morphism $j_!(\mathbf{D}_U\mathcal{F}) \rightarrow Rj_\ast(\mathbf{D}_U\mathcal{F})$이 (방향을 보존한 채) 나온다. $\mathbf{D}_X$는 ${}^{p}D^{\leq0}$과 ${}^{p}D^{\geq0}$을 맞바꾸므로 $\mathbf{D}_X\circ{}^{p}\mathcal{H}^0\cong{}^{p}\mathcal{H}^0\circ\mathbf{D}_X$이고, $\operatorname{Perv}(X)$의 anti-equivalence이므로 morphism의 image를 dual morphism의 image로 보낸다. 따라서 $\mathbf{D}_X(j_{!\ast}\mathcal{F}) \cong j_{!\ast}(\mathbf{D}_U\mathcal{F})$이다. 또 $(i_Z)_\ast=(i_Z)_!$은 $\mathbf{D}$와 교환한다. Smooth $d$차원 $U_Z$ 위에서 $\mathbf{D}_{U_Z}(L[d]) \cong L^\vee[d]$이므로, $L \cong L^\vee$이면 $\operatorname{IC}_Z(L)$이 자기쌍대이다.
:::

이를 이용해 [참고 9](#rmk9){: data-lid="c4czu" }의 node $X=\{xy=0\}$의 경우를 확인하자. 두 직선을 $C_1$, $C_2$, 그 closed embedding을 $\nu_1:C_1\hookrightarrow X$, $\nu_2:C_2\hookrightarrow X$, 원점의 보충집합을 $U$라 하자. $\mathcal{G}=\nu_1{}_\ast k_{C_1}[1]\oplus\nu_2{}_\ast k_{C_2}[1]$은 perverse sheaf이고 $U$로 제한하면 $k_U[1]$이다. 또 [정리 7](#thm7){: data-lid="npsyb" }의 증명의 (1)을 각 $C_l$과 원점에 적용하면, 원점에 support를 가진 perverse sheaf와 $\mathcal{G}$ 사이의 morphism은 어느 방향으로도 $0$이다. 따라서 [명제 11](#prop11){: data-lid="whecj" }에 의해 $j_{!\ast}(k_U[1])\cong\mathcal{G}$이다. 원점에서의 stalk는 degree $-1$에 놓인 $k^2$으로, $k_X[1]$의 stalk인 $k$와 다르다.

[명제 11](#prop11){: data-lid="rog0m" }의 첫째 성질이 단순성을 함의한다. $Z$에 support를 가진 부분대상도 quotient object도 없는 perverse sheaf는, local system $L$이 irreducible이면 더 쪼갤 수 없다. 이로부터 $\operatorname{Perv}(X)$의 simple 대상이 완전히 분류된다.

::: 정리 12
$\operatorname{Perv}(X)$의 simple 대상은 정확히, irreducible closed subvariety $Z \subseteq X$와 그 smooth한 dense 열린 부분 위의 irreducible local system $L$의 쌍 $(Z, L)$에 대한 IC sheaf $\operatorname{IC}_Z(L)$들이다. 두 쌍 $(Z, L)$과 $(Z, L')$은 $L$과 $L'$을 공통의 dense 열린 부분으로 제한한 것이 isomorphic할 때 같은 것으로 본다. 그럼 서로 다른 쌍은 서로 isomorphic하지 않은 simple 대상을 주며, 이로써 simple 대상이 $(Z, L)$로 완전히 분류된다.
:::
::: 증명
먼저 $\operatorname{IC}_Z(L)$이 $L$을 더 작은 dense 열린 부분 $U' \subseteq U_Z$로 제한해도 변하지 않음을 본다. $W = U_Z \setminus U'$의 차원은 $d$보다 작으므로 $L[d]$와 그 dual $L^\vee[d]$를 $W$로 제한한 것은 ${}^{p}D^{\leq -1}(W)$에 속한다. 따라서 [정리 7](#thm7){: data-lid="g1bzi" }의 증명의 (1)에서 본 것과 같이 직교성에 의해 $L[d]$에서 $W$에 support를 가진 perverse sheaf로의 morphism은 $0$이고, $\mathbf{D}$를 적용하면 그러한 perverse sheaf에서 $L[d]$로의 morphism도 $0$이다. 이제 $\operatorname{IC}_Z(L)$의 부분대상이나 quotient object가 $Z \setminus U'$에 support를 가지면 $U_Z$로 제한했을 때 $0$이고, [명제 11](#prop11){: data-lid="hhytw" }의 첫째 성질에 의해 그 자신도 $0$이다. 그러므로 같은 성질의 유일성에 의해 $\operatorname{IC}_Z(L) \cong \operatorname{IC}_Z(L\vert_{U'})$이다.

이를 써서 $L$이 irreducible이면 $\operatorname{IC}_Z(L)$이 단순함을 보인다. $\mathcal{G} \subseteq \operatorname{IC}_Z(L)$이 부분대상이라 하자. $\mathcal{G}$는 constructible하므로 dense 열린 부분 $U' \subseteq U_Z$을 잡아 $\mathcal{G}\vert_{U'}$의 cohomology sheaf가 모두 local system이 되도록 할 수 있고, 그럼 support 조건과 cosupport 조건에 의해 $\mathcal{G}\vert_{U'}$은 $L\vert_{U'}$의 부분 local system $L'$에 대해 $L'[d]$ 꼴이다. $Z$가 irreducible이므로 $U_Z$는 connected complex manifold이고 $W$의 real codimension은 $2$ 이상이므로 $\pi_1(U') \rightarrow \pi_1(U_Z)$는 전사이다. $U_Z$의 loop를 homotopy로 움직여 $W$를 피하게 할 수 있기 때문이다. Connected manifold 위의 local system은 $\pi_1$의 representation과 대응하므로 ([\[대수적 위상수학\] §피복공간, ⁋정리 11](/ko/math/algebraic_topology/covering_spaces#thm11){: data-lid="r1mby" }) $L\vert_{U'}$도 irreducible이고, $L'$은 $0$ 또는 $L\vert_{U'}$이다. $L' = 0$이면 $\mathcal{G}$가, $L' = L\vert_{U'}$이면 quotient $\operatorname{IC}_Z(L)/\mathcal{G}$가 $Z \setminus U'$에 support를 가지므로 앞 문단에 의해 $0$이다. 따라서 $\operatorname{IC}_Z(L)$은 단순하다. 또 $\operatorname{IC}_Z(L)$의 support는 $Z$이고 $L$은 dense 열린 부분으로의 restriction으로 복원되므로, 서로 다른 쌍은 isomorphic하지 않은 대상을 준다.

역으로 임의의 simple perverse sheaf $\mathcal{S}$를 잡고 $Z = \operatorname{supp}\mathcal{S}$라 하자. $\mathcal{S}=(i_Z)_\ast\mathcal{S}'$으로 적으면 $\mathcal{S}'$은 $Z$ 위의 simple perverse sheaf이다. $\mathcal{S}'$의 cohomology sheaf가 모두 local system이 되는 smooth한 dense 열린 부분 $j:U\hookrightarrow Z$를 택하자. $\mathcal{S}'$의 $0$ 아닌 부분대상과 quotient object는 $\mathcal{S}'$ 자신뿐이고 그 support는 $Z$이므로, [명제 11](#prop11){: data-lid="l7lbk" }의 유일성에 의해 $\mathcal{S}'\cong j_{!\ast}(\mathcal{S}'\vert_U)$이다. $U$가 connected가 아니면 $\mathcal{S}'\vert_U$는 각 성분에 support를 가진 $0$ 아닌 perverse sheaf들의 direct sum이고, $j_{!\ast}$가 direct sum을 보존하므로 $\mathcal{S}'$도 $0$ 아닌 두 대상의 direct sum이 되어 모순이다. 따라서 $U$는 connected이고 그 closure $Z$는 irreducible이며, $d=\dim Z$라 하면 $\mathcal{S}'\vert_U$는 어떤 local system $L$에 대한 $L[d]$이다. 끝으로 $0\neq L'\subsetneq L$인 local system $L'$이 있다면, $Rj_\ast$가 left t-exact이므로 ${}^{p}\mathcal{H}^0(Rj_\ast L'[d])\rightarrow{}^{p}\mathcal{H}^0(Rj_\ast L[d])$가 단사이고 $j_{!\ast}(L'[d])$는 $\mathcal{S}'$의 부분대상이다. 이를 $U$로 제한하면 $L'[d]$이므로 이는 $0$도 $\mathcal{S}'$도 아니어서 모순이다. 따라서 $L$은 irreducible이고 $\mathcal{S}\cong\operatorname{IC}_Z(L)$이다.
:::

[정리 12](#thm12){: data-lid="5fnzw" }와 [정리 7](#thm7){: data-lid="ggwpd" }의 유한 길이성을 결합하면, $X$ 위의 모든 perverse sheaf는 IC sheaf들의 유한 번 반복된 extension으로 얻어진다. 즉 IC sheaf가 perverse sheaf의 범주의 simple object 전체를 이룬다. 이 사실이 perverse sheaf를 특이공간의 cohomology theory의 자연스러운 계수로 만든다. $\operatorname{IC}_X$의 hypercohomology $H^k(X, \operatorname{IC}_X)$이 곧 $X$의 intersection cohomology이며, [명제 11](#prop11){: data-lid="07o6q" }의 self-duality에 의해 ($k_{U}$가 자기쌍대이므로) [§Verdier duality, ⁋따름정리 5](/ko/math/sheaf_theory/verdier_duality#cor5){: data-lid="pjxzg" }를 통해 singular $X$에서도 Poincaré duality를 회복한다.

## 분해정리

IC sheaf의 위력이 가장 극적으로 드러나는 곳이 proper morphism에 대한 받음이다. Complex algebraic variety 사이의 proper morphism에서 받음 $Rf_\ast$이 IC sheaf를 어떻게 분해하는지를 기술하는 것이 Beilinson–Bernstein–Deligne–Gabber의 분해정리이며, 이는 Deligne의 projective variety에 대한 spectral sequence 퇴화 정리와 hard Lefschetz 정리를 perverse sheaf의 언어로 통합하고 특이공간으로까지 확장한 결과이다.

::: 정리 13 (분해정리)
$k$의 characteristic이 $0$이라 하고, $f: X \rightarrow Y$를 complex algebraic variety 사이의 proper morphism이라 하자. 그럼 $D^b_c(Y)$ 안에서 direct sum decomposition

$$Rf_\ast \operatorname{IC}_X \cong \bigoplus_{i \in \mathbb{Z}} {}^{p}\mathcal{H}^i(Rf_\ast \operatorname{IC}_X)[-i]$$

이 성립하며, 각 perverse cohomology ${}^{p}\mathcal{H}^i(Rf_\ast \operatorname{IC}_X)$은 semisimple perverse sheaf, 즉 유한히 많은 IC sheaf $\operatorname{IC}_Z(L)$ (단, $Z \subseteq Y$ irreducible closed, $L$ semisimple local system)의 direct sum이다. 더 일반적으로, $\operatorname{IC}_X$ 자리에 semisimple local system을 계수로 가지는 IC sheaf $\operatorname{IC}_X(L_X)$을 넣어도 같은 결론이 성립한다.
:::

우리는 이 정리를 증명 없이 받아들인다. 원래의 증명은 유한체 위의 variety로 환원한 뒤 Frobenius의 weight를 이용한다 ([BBD]). 그 뒤 de Cataldo와 Migliorini가 고전적인 Hodge 이론을 이용한 증명을 주었고 ([dCM]), Saito의 mixed Hodge module 이론도 또 다른 증명을 준다.

분해정리는 통상적 sheaf 이론에서는 기대할 수 없는 강력한 강직성을 말한다. 일반적으로 $Rf_\ast$은 perverse cohomology의 shift들로 direct sum 분해되지 않으며 비자명한 extension으로 엮여 있다. 분해정리는 계수의 characteristic이 $0$이고 입력이 IC sheaf이며 morphism이 proper일 때 이 extension이 모두 갈라져, 받음이 simple perverse sheaf들의 shift된 direct sum으로 완전히 분해됨을 보장한다. 이 분해는 support에 따라 항을 모으면 support가 되는 subvariety 위의 intersection cohomology 항들의 합으로 정리되며, singular support에 놓인 항들이 morphism $f$의 singular fiber가 만드는 cohomology를 정확히 포착한다. 이 분해가 cohomological Hall algebra, flop 공식, Springer theory 등 여러 기하학적 논증의 토대가 된다.

## Nearby·vanishing cycle과 disk 위의 perverse 층

Perverse sheaf의 범주를 구체적으로 손에 쥐는 가장 효과적인 방법은 그것을 선형대수적 자료로 번역하는 것이다. 가장 단순하지만 비자명한 경우, 곧 disk 위에서 한 점을 따라 stratify한 경우에 이 번역이 완전히 이루어지며, 그 번역의 두 축이 nearby cycle과 vanishing cycle functor이다. 이 functor들은 한 regular function $f$의 singular fiber 근처에서 perverse sheaf가 어떻게 변하는지를 측정한다.

::: 정의 14
Regular function $f: X \rightarrow \mathbb{C}$와 singular fiber $X_0 = f^{-1}(0)$, closed embedding $i: X_0 \hookrightarrow X$를 생각하자. $X^\ast=X\setminus X_0$에 대해 $\widetilde{X^\ast}=X^\ast\times_{\mathbb{C}^\ast}\mathbb{C}$를 $\exp:\mathbb{C}\rightarrow\mathbb{C}^\ast$에 의한 pullback이라 하고, $\pi:\widetilde{X^\ast}\rightarrow X^\ast\hookrightarrow X$를 합성이라 하자. $\mathcal{F}\in D^b_c(X)$에 대해 각 항이 injective인 $K$-injective resolution $\mathcal{F}\rightarrow\mathcal{I}^\bullet$을 택하여

$$\psi_f\mathcal{F}:=i^{-1}\pi_\ast\pi^{-1}\mathcal{I}^\bullet,\qquad \phi_f\mathcal{F}:=\operatorname{Cone}\big(i^{-1}\mathcal{I}^\bullet\rightarrow i^{-1}\pi_\ast\pi^{-1}\mathcal{I}^\bullet\big)$$

으로 정의한다. 이렇게 얻는 functor

$$\psi_f, \phi_f : D^b_c(X) \rightarrow D^b_c(X_0)$$

을 각각 *nearby cycle<sub>근방 순환</sub>* functor와 *vanishing cycle<sub>소멸 순환</sub>* functor라 부른다 ($\psi_f \mathcal{F}$의 stalk는 $x \in X_0$에서의 Milnor fiber cohomology를 계산한다). 그 perverse normalization을

$$\Psi_f := \psi_f[-1], \qquad \Phi_f := \phi_f[-1]$$

로 둔다.
:::

Resolution의 선택은 chain homotopy를 제외하고 유일하고 위의 두 구성은 chain homotopy를 보존하므로, $\psi_f$와 $\phi_f$는 functor로서 잘 정의된다. $\pi$는 local homeomorphism이므로 $\pi^{-1}$은 exact functor의 오른쪽 수반이고, 따라서 $\pi^{-1}\mathcal{I}^\bullet$은 $K$-injective이며 $\psi_f\mathcal{F}\cong i^{-1}R\pi_\ast\pi^{-1}\mathcal{F}$이다. 점 $x\in X_0$에서의 *Milnor fiber*는 $x$를 중심으로 하는 작은 공과, $0$에 충분히 가까운 $t\neq0$에 대한 $f^{-1}(t)$의 교집합이다. 우리는 $\psi_f\mathcal{F}$와 $\phi_f\mathcal{F}$가 constructible이라는 것과, $\psi_f\mathcal{F}$의 $x$에서의 stalk가 이 Milnor fiber 위의 $\mathcal{F}$의 cohomology라는 것을 증명 없이 받아들인다.

Nearby cycle은 $f$의 일반 fiber를 singular fiber 쪽으로 극한을 취해 얻는 complex이고, vanishing cycle은 일반 fiber와 singular fiber의 차이를 재는 complex이다. 정의에 의해 두 functor는 distinguished triangle $i^{-1}\mathcal{F} \rightarrow \psi_f\mathcal{F} \rightarrow \phi_f\mathcal{F} \xrightarrow{+1}$로 엮이며, 둘째 morphism을 shift한 것을 $\operatorname{can}: \Psi_f\mathcal{F} \rightarrow \Phi_f\mathcal{F}$로 적는다. 한편 $\widetilde{X^\ast}$의 deck transformation $w\mapsto w+2\pi i$에 의한 pullback은 $\psi_f\mathcal{F}$의 automorphism $T$를 주며, 이를 monodromy라 부른다. Mapping cone의 degree $m$인 원소를 $a\in i^{-1}\mathcal{I}^{m+1}$과 $b\in i^{-1}\pi_\ast\pi^{-1}\mathcal{I}^m$의 쌍 $(a,b)$로 적으면 그 differential은 $d(a,b)=(-da,a+db)$이고 $\operatorname{can}(b)=(0,b)$이다. $X$에서 pullback한 $a$에 대해서는 $Ta=a$이므로

$$(a,b)\mapsto(T-\id)b$$

는 chain map이고, 이를 shift한 것을 *variation* morphism $\operatorname{var}: \Phi_f\mathcal{F} \rightarrow \Psi_f\mathcal{F}$라 부른다. 정의에 의해 $\Psi_f\mathcal{F}$ 위에서 $T - \id = \operatorname{var} \circ \operatorname{can}$이다. 우리는 $\Psi_f$와 $\Phi_f$가 perverse t-structure에 대해 t-exact여서 $\operatorname{Perv}(X) \rightarrow \operatorname{Perv}(X_0)$을 정의한다는 것과, 이들이 Verdier duality와 교환한다는 것도 증명 없이 받아들인다. 아래의 논의는 이 사실들을 쓰지 않는다. 이제 가장 단순한 경우인 disk에서 이 자료가 perverse sheaf를 완전히 결정함을 본다. Disk는 algebraic variety가 아니지만, 원점과 그 보충집합으로 이루어진 stratification을 고정하고 이에 대해 constructible한 complex만 보면 perverse sheaf의 정의와 앞의 결과들이 그대로 적용된다.

::: 정리 15
$\Delta \subseteq \mathbb{C}$를 원점을 포함한 disk라 하고, 좌표함수 $f(z) = z$에 대한 stratification $\{0\} \sqcup \Delta^\ast$ ($\Delta^\ast = \Delta \setminus \{0\}$)을 생각하자. 이 stratification에 종속된 perverse sheaf의 범주 $\operatorname{Perv}(\Delta, 0)$은, 다음 자료의 범주 $\mathcal{Q}$와 동치이다.

1. 유한차원 $k$-벡터공간의 쌍 $\Psi, \Phi$,
2. 선형사상 $\operatorname{can}: \Psi \rightarrow \Phi$과 $\operatorname{var}: \Phi \rightarrow \Psi$,

단, $T_\Psi := \id_\Psi + \operatorname{var} \circ \operatorname{can}$이 가역 (동치로 $\id_\Phi + \operatorname{can} \circ \operatorname{var}$이 가역)이라는 조건을 만족한다. 이 동치 아래 $\Psi = \Psi_f$ (nearby cycle, 곧 $\Delta^\ast$ 위 local system의 stalk)이고 $\Phi = \Phi_f$ (vanishing cycle)이며, $T_\Psi$은 monodromy action이다.
:::
::: 증명
$\Delta$의 중심이 원점이라 해도 된다. $j: \Delta^\ast \hookrightarrow \Delta$와 $i: \{0\} \hookrightarrow \Delta$를 inclusion, $K=\Delta\cap[0,\infty)$, $S=\Delta\setminus K$라 하고 $s:S\hookrightarrow\Delta$를 inclusion이라 하자. $\mathcal{F}\in\operatorname{Perv}(\Delta,0)$에 대해 $\mathcal{G}=\mathcal{F}[-1]$로 두면 $\mathcal{G}\vert_{\Delta^\ast}$는 local system $L$이고, 원점에서의 support 조건과 cosupport 조건은 $H^m(i^{-1}\mathcal{G})=0$ ($m>1$), $H^m(i^!\mathcal{G})=0$ ($m<1$)이다.

먼저 $\mathcal{G}$를 두 sheaf로 분해한다. $K$에 대한 [§고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="e99h2" }의 둘째 triangle을

$$R\Gamma_K\mathcal{G}\rightarrow\mathcal{G}\rightarrow Rs_\ast s^{-1}\mathcal{G}\xrightarrow{+1}$$

로 적자. $S$는 가축이므로 $\Psi=\Gamma(S,L)$에 대해 $s^{-1}\mathcal{G}\cong\Psi_S$이다. 원점의 작은 disk와 $S$의 교집합은 가축이고, $x\in K\setminus\{0\}$의 작은 disk와 $S$의 교집합은 위쪽과 아래쪽의 두 반원판이므로 $Rs_\ast\Psi_S$는 한 sheaf $\mathcal{B}=s_\ast\Psi_S$이고 $\mathcal{B}_0=\Psi$, $\mathcal{B}_x=\Psi\oplus\Psi$이다. 다음으로 $R\Gamma_K\mathcal{G}$도 어떤 sheaf $\mathcal{A}$에 대한 $\mathcal{A}[-1]$이다. $x\in K\setminus\{0\}$에서 $L_x\rightarrow\Psi\oplus\Psi$는 각 성분이 동형이므로 단사이고, $R\Gamma_K\mathcal{G}$의 stalk는 그 cokernel을 degree $1$에 둔 것이다. 원점에서는 $H^m(i^!\mathcal{G})=0$ ($m<1$)이므로 $m<0$이면 $H^m(\mathcal{G}_0)\cong H^m((Rj_\ast L)_0)=0$이고, $H^0(\mathcal{G}_0)\rightarrow H^0((Rj_\ast L)_0)=\Gamma(\Delta^\ast,L)\subseteq\Psi$는 단사이다. 이와 $H^m(\mathcal{G}_0)=0$ ($m>1$)으로부터 $R\Gamma_K\mathcal{G}$의 원점에서의 stalk도 degree $1$에만 cohomology를 가진다. 따라서 $\mathcal{G}$는 sheaf의 morphism $\delta:\mathcal{B}\rightarrow\mathcal{A}$로 이루어진 complex $[\mathcal{B}\xrightarrow{\delta}\mathcal{A}]$와 isomorphic하며, 여기서 $\mathcal{B}$는 degree $0$, $\mathcal{A}$는 degree $1$에 있다.

$\mathcal{G}'$이 마찬가지로 $\delta':\mathcal{B}'\rightarrow\mathcal{A}'$을 준다고 하면

$$\Hom_{D(\Sh(\Delta))}(\mathcal{G},\mathcal{G}')\cong\{(b,a)\mid b:\mathcal{B}\rightarrow\mathcal{B}',\quad a:\mathcal{A}\rightarrow\mathcal{A}',\quad a\delta=\delta'b\}\tag{2}$$

이다. 왼쪽에서 오른쪽으로의 대응은 위의 triangle의 functoriality에서 오고, 전사성은 $(b,a)$가 complex의 morphism을 주므로 분명하다. 단사임을 보이기 위해 $g:\mathcal{G}\rightarrow\mathcal{G}'$에 대응하는 $b$, $a$가 $0$이라 하자. $\mathcal{G}\rightarrow\mathcal{B}\xrightarrow{b}\mathcal{B}'$이 $0$이므로 $g$는 어떤 $\mathcal{G}\rightarrow\mathcal{A}'[-1]$과 $\mathcal{A}'[-1]\rightarrow\mathcal{G}'$의 합성이다. $s^{-1}\mathcal{A}=0$이므로 모든 $m$에 대해 $\Hom(\mathcal{A},\mathcal{B}'[m])=0$이고, 따라서 $\Hom(\mathcal{A}[-1],\mathcal{A}'[-1])\cong\Hom(\mathcal{A}[-1],\mathcal{G}')$이다. $a=0$이므로 $\mathcal{A}[-1]\rightarrow\mathcal{G}\rightarrow\mathcal{A}'[-1]$은 $0$이고, $\mathcal{G}\rightarrow\mathcal{A}'[-1]$은 $\mathcal{B}\rightarrow\mathcal{A}'[-1]$을 거친다. 두 sheaf 사이의 음의 degree의 morphism은 $0$이므로 $g=0$이다.

이제 $\delta$를 선형대수로 적는다. $\mathcal{A}$는 $K$에 support를 가지고 $K\setminus\{0\}$ 위에서 locally constant이므로, $\Phi:=\mathcal{A}_0$과 $P:=\Gamma(K\setminus\{0\},\mathcal{A})$, 그리고 원점 근방의 section을 제한하는 선형사상 $\rho:\Phi\rightarrow P$로 결정된다. $\mathcal{B}\vert_K$에 대해서는 이 선형사상이 diagonal $\Psi\rightarrow\Psi\oplus\Psi$이다. 여기서 첫째 성분은 $K$의 위쪽, 둘째 성분은 아래쪽 반원판에서의 값이다. 따라서 $\delta$는 원점에서의 선형사상 $\operatorname{can}:\Psi\rightarrow\Phi$와 $K\setminus\{0\}$ 위의 선형사상 $(\alpha,\beta):\Psi\oplus\Psi\rightarrow P$로서

$$\rho\circ\operatorname{can}=\alpha+\beta$$

를 만족하는 것과 같다. $\mathcal{G}\vert_{\Delta^\ast}$가 degree $0$에 놓인 local system인 것은, $x\in K\setminus\{0\}$에서 $(\alpha,\beta)$가 전사이고 $\ker(\alpha,\beta)=L_x$의 두 성분으로의 projection이 모두 동형인 것이다. 이는 $\alpha$와 $\beta$가 모두 동형인 것과 동치이다. 이 때 $b\in\Psi$를 $K$의 아래쪽에서 위쪽으로 시계 반대 방향을 따라 $K$를 가로질러 연장한 것은 $\alpha u+\beta b=0$인 $u$이므로 monodromy는 $T=-\alpha^{-1}\beta$이다. $-\alpha^{-1}:P\rightarrow\Psi$를 써서 $P$를 $\Psi$와 동일시하고 $\operatorname{var}:=-\alpha^{-1}\rho$라 하면, $\alpha=-\id$, $\beta=T$가 되고 위의 식은

$$\operatorname{var}\circ\operatorname{can}=T-\id$$

가 된다. 즉 $(\Psi,\Phi,\operatorname{can},\operatorname{var})$는 $\mathcal{Q}$의 대상이고 $T_\Psi=T$이다. (2)의 $b$는 선형사상 $\Psi\rightarrow\Psi'$과, $a$는 $\rho$와 호환되는 $\Phi\rightarrow\Phi'$과 $P\rightarrow P'$의 쌍과 같다. $\alpha=-\id$이므로 $a\delta=\delta'b$에 의해 $P\rightarrow P'$은 $b$와 같고, 남는 조건은 $\Psi\rightarrow\Psi'$과 $\Phi\rightarrow\Phi'$이 $\operatorname{can}$, $\operatorname{var}$와 commute하는 것이다. 따라서 이 대응은 fully faithful이다.

역으로 $\mathcal{Q}$의 대상이 주어지면 $P=\Psi$, $\rho=\operatorname{var}$, $\alpha=-\id$, $\beta=T_\Psi$로 $\mathcal{A}$와 $\delta$를 정의하고 $\mathcal{F}=[\mathcal{B}\xrightarrow{\delta}\mathcal{A}][1]$로 둔다. $\mathcal{F}\vert_{\Delta^\ast}$는 local system의 shift이다. $s^{-1}i_\ast=0$의 오른쪽 수반을 취하면 $i^!\mathcal{B}=i^!Rs_\ast\Psi_S=0$이고, $\mathcal{A}$에 대해서는 원점 근방의 section을 $K\setminus\{0\}$으로 제한하는 morphism이 $\rho$이므로

$$i^{-1}\mathcal{F}\cong[\Psi\xrightarrow{\operatorname{can}}\Phi],\qquad i^!\mathcal{F}\cong[\Phi\xrightarrow{\operatorname{var}}\Psi]\tag{3}$$

이다. 첫째 complex는 degree $-1$과 $0$에, 둘째 complex는 degree $0$과 $1$에 놓여 있다. 따라서 $\mathcal{F}$는 perverse sheaf이고, $R\Gamma_K\mathcal{B}=0$이므로 $\mathcal{F}$에 대응하는 자료는 처음의 자료이다. 이로써 동치를 얻는다.

끝으로 이 자료가 $\Psi_f\mathcal{F}=\psi_f\mathcal{G}$, $\Phi_f\mathcal{F}=\phi_f\mathcal{G}$와 [정의 14](#def14){: data-lid="zaq4c" } 직후의 $\operatorname{can}$, $\operatorname{var}$임을 본다. $\Delta^\ast$의 pullback $\widetilde{\Delta^\ast}$은 가축이므로 $\psi_f\mathcal{G}$는 그 위의 $L$의 section이고, 이를 편각이 $0$과 $2\pi$ 사이인 부분으로 제한하면 $\psi_f\mathcal{G}\cong\Gamma(S,L)=\Psi$이다. 이 동일시 아래에서 $\mathcal{G}_0\rightarrow\psi_f\mathcal{G}$는 $\mathcal{G}_0\rightarrow\mathcal{B}_0=\Psi$이고, 그 mapping cone은 $\mathcal{A}_0=\Phi$이며 $\psi_f\mathcal{G}\rightarrow\phi_f\mathcal{G}$는 $\operatorname{can}$이다. 이를 원소로 적으면 다음과 같다. $\mathcal{G}$의 cohomology는 degree $0$ 이상에만 있으므로 degree $0$에서 시작하는 injective resolution $\mathcal{I}^\bullet$을 택하고, $\Phi$의 원소를 $K$에 support를 가지고 $da=0$인 원점 근방의 section $a\in\mathcal{I}^1$로 대표하자. $\widetilde{\Delta^\ast}$ 위에서 $db=-a$이고 편각이 $0$과 $2\pi$ 사이인 부분에서 $0$인 $b$를 택하면, 대응하는 $\phi_f\mathcal{G}$의 원소는 $(a,b)$이다. [정의 14](#def14){: data-lid="6eygu" } 직후의 $\operatorname{var}$는 이를 $(T-\id)b$로 보내고, 이를 편각이 $0$과 $2\pi$ 사이인 부분으로 제한한 것은 편각이 $2\pi$와 $4\pi$ 사이인 부분에서의 $b$의 값 $v\in\Psi$이다. 편각이 $2\pi$인 점들의 근방에서 $b$는 아래쪽에서 $0$, 위쪽에서 $v$이고 $db=-a$이므로 $\alpha v=-\rho(a)$, 즉 $v=-\alpha^{-1}\rho(a)$이다. 이는 위에서 정의한 $\operatorname{var}$와 같다. 한편 부호 규약은 문헌마다 달라 $T_\Psi = \id - \operatorname{var}\circ\operatorname{can}$로 적기도 한다.
:::

[정리 15](#thm15){: data-lid="qdct3" }는 disk 위의 perverse sheaf 이론을 완전히 선형대수로 환원한다. 동치 아래 simple 대상과 표준 functor가 어떤 자료에 대응하는지를 구체적으로 계산해 보면 intermediate extension의 기제가 투명해진다.

::: 예시 16
$\Delta^\ast$ 위의 rank $r$ local system $L$의 monodromy를 $T: V \rightarrow V$ ($V = k^r$)이라 하자. $\Delta^\ast$가 smooth한 복소 $1$차원이므로 $L[1]$이 그 위의 perverse sheaf이다. [정리 15](#thm15){: data-lid="5uw7q" }의 동치 아래 세 가지 표준 연장이 다음 자료에 대응한다.

1. $j_!(L[1])  \leftrightarrow (\Psi, \Phi, \operatorname{can}, \operatorname{var}) = (V, V, \id_V, T - \id)$,
2. $Rj_\ast(L[1])  \leftrightarrow (V, V, T - \id, \id_V)$,
3. $j_{!\ast}(L[1]) = \operatorname{IC}_\Delta(L)  \leftrightarrow (V, \im(T - \id), T - \id, \hookrightarrow)$.
:::

세 자료 모두 $T_\Psi = \id + \operatorname{var}\circ\operatorname{can} = T$이므로 [정리 15](#thm15){: data-lid="5tvyy" }의 가역성 조건을 만족한다. 이들이 세 연장에 대응한다는 것은 [정리 15](#thm15){: data-lid="vn99j" }의 증명의 (3)에서 나온다. $j_!(L[1])$과 $Rj_\ast(L[1])$은 $\Delta^\ast$ 위에서 $L[1]$이므로 자료의 $\Psi$는 $V$이고 $T_\Psi=T$이다. $i^{-1}j_!=0$이므로 $j_!(L[1])$의 $\operatorname{can}$은 동형이고, 이를 써서 $\Phi$를 $V$와 동일시하면 $\operatorname{can}=\id_V$, $\operatorname{var}=T-\id$이다. 마찬가지로 $i^!Rj_\ast=0$이므로 $Rj_\ast(L[1])$의 $\operatorname{var}$는 동형이고, 이를 써서 $\Phi$를 $V$와 동일시하면 $\operatorname{var}=\id_V$, $\operatorname{can}=T-\id$이다. 특히 이 둘은 모두 perverse sheaf이다. 표준 morphism $j_!(L[1]) \rightarrow Rj_\ast(L[1])$은 $\Delta^\ast$ 위에서 항등이므로 $\Psi$ 위에서 $\id_V$이고, $\operatorname{can}$과 commute해야 하므로 $\Phi$ 위에서 $T-\id$이다. 즉 이 morphism은 $(\id_V, T - \id): (V, V, \id, T-\id) \rightarrow (V, V, T-\id, \id)$이다. $\mathcal{Q}$에서 kernel과 cokernel은 성분별로 계산되므로 그 image는 셋째 자료

$$\big(V, \im(T - \id), \operatorname{can} = (T - \id)\text{ (전사)}, \operatorname{var} = \text{포함}\big)$$

으로, 곧 $\operatorname{can}$이 전사이고 $\operatorname{var}$이 단사인 intermediate extension이다. 이는 [명제 11](#prop11){: data-lid="m3zgs" }이 추상적으로 기술한, $Z = \{0\}$에 support를 가진 부분대상과 quotient object의 부재를 선형대수로 본 것인데, $\{0\}$에 support를 가진 자료는 $\Psi = 0$인 것 ($\Phi$만 있는 skyscraper)이고, $\operatorname{can}$ 전사성이 그러한 quotient object를, $\operatorname{var}$ 단사성이 그러한 부분대상을 배제한다.

Monodromy가 trivial한 특수한 경우 $T = \id$ (상수 sheaf $k_{\Delta^\ast}$)에서는 $T - \id = 0$이므로 $\im(T - \id) = 0$이고, 따라서 $\operatorname{IC}_\Delta(k) \leftrightarrow (V, 0, 0, 0)$, 곧 vanishing cycle이 없는 자료가 되어 $j_{!\ast}(k_{\Delta^\ast}[1]) = k_\Delta[1]$이 [예시 8](#ex8){: data-lid="fzqr6" }의 smooth한 경우로 환원된다. 반면 $j_!$과 $Rj_\ast$은 이때 $\Phi = V \neq 0$인 자료를 주어, 원점에서 $V$만큼의 잉여를 가진 채 perverse sheaf로 남는다. 이 잉여가 [참고 9](#rmk9){: data-lid="gmbr2" }에서 본 특이공간의 잉여 stalk와 같은 종류의 현상이며, intermediate extension이 그것을 정확히 깎아 내어 자기쌍대 대상을 만든다.

---

**참고문헌**

**[BBD]** A. Beilinson, J. Bernstein, P. Deligne, *Faisceaux pervers*, Astérisque **100**, Société Mathématique de France, 1982.  
**[KS]** M. Kashiwara, P. Schapira, *Sheaves on manifolds*, Springer, 1990.  
**[dCM]** M. A. de Cataldo, L. Migliorini, *The decomposition theorem, perverse sheaves and the topology of algebraic maps*, Bulletin of the American Mathematical Society **46** (2009).  
**[Ach]** P. Achar, *Perverse sheaves and applications to representation theory*, American Mathematical Society, 2021.  
**[Dim]** A. Dimca, *Sheaves in topology*, Springer, 2004.
