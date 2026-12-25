---
title: "거의 복소구조"
description: "거의 복소구조를 정의하고 표준 거의 복소구조와 복소화 접다발 분해를 다룬다. Nijenhuis tensor로 적분가능성을 특징짓고 Newlander–Nirenberg 정리를 서술한다."
excerpt: "거의 복소다양체, 적분가능성과 Newlander–Nirenberg 정리"

categories: [Math / Complex Geometry]
permalink: /ko/math/complex_geometry/almost_complex_structures
sidebar:
    nav: "complex_geometry-ko"

date: 2026-06-22
weight: 2

published: false
---

Complex manifold는 holomorphic transition function을 갖는 좌표계로 정의되었고, 그 강성의 거의 모든 출처가 이 holomorphicity였다 ([§복소다양체, ⁋정의 3](/ko/math/complex_geometry/complex_manifolds#def3){: data-lid="7q3dt" }). 그러나 복소구조가 tangent space 수준에서 무엇을 하는지는 좌표계의 언어만으로는 잘 보이지 않는다. 각 점에서 holomorphic coordinate $z_j = x_j + i y_j$의 곱셈 $i$는 실 tangent space $T_p M$ 위의 한 선형사상, 곧 $\partial/\partial x_j$를 $\partial/\partial y_j$로, $\partial/\partial y_j$를 $-\partial/\partial x_j$로 보내는 morphism으로 나타난다. 이 morphism을 $J_p$라 하면 $J_p^2 = -\id$이고, 점이 변할 때 $J_p$는 매끄럽게 변한다. 이렇게 추출된 자료 $J$가 거의 복소구조이다.

이 글의 목표는 거의 복소구조를 복소구조와 독립적으로 정의하고, 복소구조에서 오는 $J$가 이를 만족함을 보인 뒤, 거꾸로 어떤 $J$가 복소구조에서 오는가 하는 *적분가능성* 물음에 답하는 것이다. 답의 핵심은 Nijenhuis tensor의 소멸이며, 이것이 복소구조의 존재와 동치라는 Newlander–Nirenberg 정리가 이 글의 정점이다. 거의 복소구조는 복소구조보다 약하므로 위상적 제약만으로 존재 여부가 갈리는 일도 있으며, 짝수차원이라도 거의 복소구조를 전혀 갖지 못하는 manifold가 있다는 사실도 함께 다룬다.

## 거의 복소구조

거의 복소구조는 tangent bundle 위에서 곱셈 $i$를 흉내내는 다발 morphism이다. 어떤 좌표계도 전제하지 않고, 오직 $J^2 = -\id$이라는 대수적 조건만으로 규정된다.

::: 정의 1
Smooth manifold $M$ 위의 *almost complex structure<sub>거의 복소구조</sub>*란 실 vector bundle endomorphism $J : TM \rightarrow TM$로서, 각 점 $p$에서의 restriction $J_p : T_p M \rightarrow T_p M$이 모두

$$
J_p^2 = -\id_{T_p M}
$$

을 만족하는 것이다. 거의 복소구조를 갖춘 manifold $(M, J)$를 *almost complex manifold<sub>거의 복소다양체</sub>*라 한다.
:::

여기서 $J$가 vector bundle morphism이라는 것은 $J$가 항등사상을 덮는 smooth morphism이며 각 fiber에서 $\mathbb{R}$-선형이라는 뜻이다 ([\[미분다양체\] §벡터장, ⁋정의 1](/ko/math/manifolds/vector_fields#def1){: data-lid="b76p0" }의 단면 개념과 같은 수준의 매끄러움이다). 조건 $J_p^2 = -\id$은 각 tangent space $T_p M$을 $\mathbb{C}$-벡터공간으로 만든다. 곧 스칼라 곱

$$
(a + bi) \cdot v = a v + b J_p v \qquad (a, b \in \mathbb{R}, v \in T_p M)
$$

이 잘 정의되고, $i \cdot v = J_p v$이다. 이 $\mathbb{C}$-벡터공간 구조에서 실차원과 복소차원의 관계를 따지면 거의 complex manifold의 차원에 즉각적인 제약이 나온다.

::: 명제 2
거의 complex manifold $(M, J)$의 실차원은 짝수이다. 더 정확히, $\dim_{\mathbb{R}} M = 2n$이면 각 $T_p M$은 $J_p$를 통해 복소차원 $n$의 $\mathbb{C}$-벡터공간이 된다.
:::

::: 증명
위에서 본 대로 $J_p^2 = -\id$이면 $(a+bi)\cdot v = av + b J_p v$가 $T_p M$ 위에 $\mathbb{C}$-벡터공간 구조를 준다. 실제로 결합법칙을 확인하면, $i \cdot (i \cdot v) = J_p(J_p v) = -v = (i \cdot i) \cdot v$이고 나머지 공리는 $\mathbb{R}$-선형성에서 따라온다. 따라서 $T_p M$은 $\mathbb{C}$ 위의 벡터공간이다. 이 $\mathbb{C}$-벡터공간을 $\mathbb{R}$ 위로 다시 보면 실차원이 복소차원의 두 배이므로, $\dim_{\mathbb{R}} T_p M = 2 \dim_{\mathbb{C}} T_p M$이다. 따라서 실차원은 짝수 $2n$이고 복소차원은 $n$이다.
:::

짝수차원은 필요조건일 뿐 충분조건이 아니다. 이 글의 마지막에서 보듯 $S^4$처럼 짝수차원이면서도 거의 복소구조를 전혀 갖지 못하는 manifold가 있다. 우선은 거의 복소구조의 가장 중요한 출처, 곧 complex manifold로부터 표준적으로 유도되는 $J$를 구성한다.

## 복소다양체의 표준 거의 복소구조

Complex manifold $M$은 실차원 $2n$의 smooth manifold이기도 하다. Holomorphic coordinate $z_j = x_j + i y_j$가 주는 실좌표 $(x_1, y_1, \ldots, x_n, y_n)$에서, 곱셈 $i$를 tangent space 위의 선형사상으로 옮긴 것이 표준 거의 복소구조이다.

::: 명제 3
$M$을 complex manifold라 하고, 각 점 $p$에서 holomorphic coordinate $z_j = x_j + i y_j$에 대하여 $T_p M$ 위의 선형사상 $J_p$를

$$
J_p\left( \frac{\partial}{\partial x_j} \right) = \frac{\partial}{\partial y_j}, \qquad
J_p\left( \frac{\partial}{\partial y_j} \right) = -\frac{\partial}{\partial x_j}
$$

로 정의하자. 그러면 $J = (J_p)_p$는 $M$ 위의 거의 복소구조이며, holomorphic 좌표의 선택에 무관하게 잘 정의된다. 이를 복소구조의 *standard almost complex structure<sub>표준 거의 복소구조</sub>*라 한다.
:::

::: 증명
먼저 한 좌표계 안에서 $J_p^2 = -\id$임을 확인하자. 정의에서

$$
J_p^2\left( \frac{\partial}{\partial x_j} \right) = J_p\left( \frac{\partial}{\partial y_j} \right) = -\frac{\partial}{\partial x_j}, \qquad
J_p^2\left( \frac{\partial}{\partial y_j} \right) = J_p\left( -\frac{\partial}{\partial x_j} \right) = -\frac{\partial}{\partial y_j}
$$

이므로 기저 위에서 $J_p^2 = -\id$이고, 선형성으로 $T_p M$ 전체에서 성립한다. 매끄러움은 $J$의 성분이 좌표기저에 대해 상수($0$ 또는 $\pm 1$)이므로 자명하다.

좌표 무관성을 보인다. 다른 holomorphic coordinate $w_k = u_k + i v_k$를 잡자. Wirtinger 미분으로 표현하면, $J_p$는 $\partial/\partial z_j = \frac{1}{2}(\partial/\partial x_j - i \partial/\partial y_j)$에 대하여

$$
J_p\left( \frac{\partial}{\partial z_j} \right) = i \frac{\partial}{\partial z_j}, \qquad
J_p\left( \frac{\partial}{\partial \bar{z}_j} \right) = -i \frac{\partial}{\partial \bar{z}_j}
$$

으로 작용한다. 실제로 $J_p(\partial/\partial z_j) = \frac{1}{2}(J_p \partial/\partial x_j - i J_p \partial/\partial y_j) = \frac{1}{2}(\partial/\partial y_j + i \partial/\partial x_j) = i \cdot \frac{1}{2}(\partial/\partial x_j - i \partial/\partial y_j)$이다. Transition function $w = w(z)$가 holomorphic이므로 Cauchy–Riemann 조건 $\partial w_k / \partial \bar{z}_j = 0$이 성립하고, 연쇄법칙에 의해 $\partial/\partial z_j = \sum_k (\partial w_k/\partial z_j) \partial/\partial w_k$로서 $\partial/\partial w_k$들만의 일차결합이 된다. 곧 $J_p$가 곱셈 $i$로 작용하는 부분공간 $\span_{\mathbb{C}}\{\partial/\partial z_j\}$은 좌표에 무관하게 같은 부분공간이고, 그 켤레도 마찬가지다. 따라서 $J_p$는 두 좌표계에서 같은 선형사상이다.
:::

이 $J$가 곱셈 $i$를 그대로 옮긴 것임은 작용 $J_p(\partial/\partial z_j) = i \partial/\partial z_j$에서 분명하다. 거의 복소구조는 이렇게 complex manifold마다 표준적으로 따라오는 자료이지만, 그 역은 자명하지 않다. 임의로 주어진 거의 복소구조 $J$가 어떤 complex manifold의 표준 거의 복소구조와 일치하는가 하는 물음이 적분가능성 문제이며, 이를 정식화하려면 $J$의 고유공간 분해를 먼저 손에 쥐어야 한다.

## 복소화 접다발의 분해

거의 복소구조 $J$는 실 tangent space 위의 morphism이라 $\pm i$ 같은 복소 고유값을 직접 다룰 수 없다. Tangent space를 복소화하면 $J$가 대각화되어 $\pm i$ 고유공간으로 갈라지고, 이 분해가 (p,q)-형식 분해의 출발점이 된다.

::: 정의 4
거의 complex manifold $(M, J)$의 점 $p$에서 *complexified tangent space<sub>복소화 접공간</sub>*를 $T_p^{\mathbb{C}} M = T_p M \otimes_{\mathbb{R}} \mathbb{C}$라 하고, $J_p$를 $\mathbb{C}$-선형으로 확장한 morphism (여전히 $J_p$로 적는다) 의 $+i$ 고유공간과 $-i$ 고유공간을 각각

$$
T_p^{1,0} M = \{ v \in T_p^{\mathbb{C}} M \mid J_p v = i v \}, \qquad
T_p^{0,1} M = \{ v \in T_p^{\mathbb{C}} M \mid J_p v = -i v \}
$$

으로 정의한다. $T_p^{1,0} M$의 벡터를 *(1,0)-vector*, $T_p^{0,1} M$의 벡터를 *(0,1)-vector*라 한다.
:::

확장된 $J_p$도 $J_p^2 = -\id$을 만족하므로 그 minimal polynomial은 $X^2 + 1 = (X-i)(X+i)$를 나누고, 두 근 $\pm i$가 서로 다르므로 $J_p$는 diagonalizable하다. 따라서 직합 분해

$$
T_p^{\mathbb{C}} M = T_p^{1,0} M \oplus T_p^{0,1} M
$$

이 성립한다. $T_p^{\mathbb{C}} M$ 위의 복소켤레 $\overline{v \otimes \lambda} = v \otimes \bar{\lambda}$는 $J_p$와 가환이지만 ($J_p \bar{v} = \overline{J_p v}$) $\mathbb{C}$ 위에서 반선형이므로, $+i$ 고유벡터의 켤레는 $-i$ 고유벡터가 되어 켤레는 두 고유공간을 맞바꾼다.

::: 명제 5
복소켤레는 $\overline{T_p^{1,0} M} = T_p^{0,1} M$을 만족한다. 따라서 두 부분공간은 같은 복소차원 $n$을 가진다.
:::

::: 증명
$v \in T_p^{1,0} M$이면 $J_p v = i v$이다. $J_p$는 실 morphism의 복소선형 확장이므로 켤레와 교환한다는 의미에서 $J_p \bar{v} = \overline{J_p v} = \overline{i v} = -i \bar{v}$이다. 따라서 $\bar{v} \in T_p^{0,1} M$이고 $\overline{T_p^{1,0} M} \subseteq T_p^{0,1} M$이다. 켤레는 대합($\bar{\bar{v}} = v$)이므로 반대 포함도 같은 논법으로 성립하여 $\overline{T_p^{1,0} M} = T_p^{0,1} M$이다. 켤레는 $\mathbb{R}$-선형 동형이므로 두 부분공간의 복소차원이 같고, 그 합이 $\dim_{\mathbb{C}} T_p^{\mathbb{C}} M = 2n$이므로 각각 $n$이다.
:::

Complex manifold의 표준 거의 복소구조에 대해서는 이 추상적 분해가 holomorphic tangent space와 정확히 일치한다. 명제 3의 증명에서 $J_p(\partial/\partial z_j) = i \partial/\partial z_j$이고 $J_p(\partial/\partial \bar{z}_j) = -i \partial/\partial \bar{z}_j$임을 보았으므로,

$$
T_p^{1,0} M = \span_{\mathbb{C}}\left\{ \frac{\partial}{\partial z_1}, \ldots, \frac{\partial}{\partial z_n} \right\}, \qquad
T_p^{0,1} M = \span_{\mathbb{C}}\left\{ \frac{\partial}{\partial \bar{z}_1}, \ldots, \frac{\partial}{\partial \bar{z}_n} \right\}
$$

이 되어, complex manifold에서 좌표로 도입했던 holomorphic·antiholomorphic tangent space ([§복소다양체, ⁋정의 10](/ko/math/complex_geometry/complex_manifolds#def10){: data-lid="rnv08" }) 과 일치한다. 거의 복소구조의 언어는 이 분해를 좌표 없이, 고유공간으로 규정한다.

쌍대 쪽에서도 같은 분해가 일어난다. 복소화 cotangent space $T_p^{\ast\mathbb{C}} M = T_p^\ast M \otimes_{\mathbb{R}} \mathbb{C}$ 위에 $J_p$의 전치를 작용시키면, $+i$ 고유공간 $\Lambda^{1,0}_p$과 $-i$ 고유공간 $\Lambda^{0,1}_p$으로 갈라진다. $\Lambda^{1,0}_p$은 $T_p^{0,1} M$ 위에서 소멸하는 (1,0)-covector들, $\Lambda^{0,1}_p$은 $T_p^{1,0} M$ 위에서 소멸하는 (0,1)-covector들로 이루어진다. 표준 거의 복소구조에서는 $\Lambda^{1,0}_p = \span_{\mathbb{C}}\{\dd{z_j}\}$, $\Lambda^{0,1}_p = \span_{\mathbb{C}}\{\dd{\bar{z}_j}\}$이다.

## (p,q)-형식

Cotangent space의 분해를 exterior algebra로 끌어올리면 복소화 differential form이 차수별로 정밀하게 갈라진다. 이 (p,q)-분해는 적분가능성을 differential form의 언어로 옮기는 데 쓰이며, 더 나아가 Dolbeault theory 전체의 무대가 된다.

::: 정의 6
거의 complex manifold $(M, J)$ 위의 복소화 differential form의 다발을 $\Lambda^k_{\mathbb{C}} = \bigwedge^k (T^\ast M) \otimes_{\mathbb{R}} \mathbb{C}$라 하자. 음이 아닌 정수 $p, q$에 대하여 *(p,q)-form<sub>(p,q)-형식</sub>*의 다발 $\Lambda^{p,q}$을 각 점 $x$에서

$$
\Lambda^{p,q}_x = \left( \bigwedge\nolimits^p \Lambda^{1,0}_x \right) \wedge \left( \bigwedge\nolimits^q \Lambda^{0,1}_x \right)
$$

으로 정의한다. $\Lambda^{p,q}$의 smooth section 전체를 $\Omega^{p,q}(M)$으로 적는다.
:::

말하자면 $(p,q)$-형식은 (1,0)-covector $p$개와 (0,1)-covector $q$개를 wedge한 것들의 $\mathbb{C}$-선형결합이다. 표준 거의 복소구조에서는 국소적으로

$$
\Omega^{p,q}(M) \ni \omega = \sum_{\lvert I \rvert = p, \lvert K \rvert = q} f_{IK}\dd{z_{i_1}} \wedge \cdots \wedge \dd{z_{i_p}} \wedge \dd{\bar{z}_{k_1}} \wedge \cdots \wedge \dd{\bar{z}_{k_q}}
$$

꼴로 적힌다. 여기서 $I = (i_1 < \cdots < i_p)$, $K = (k_1 < \cdots < k_q)$는 증가 다중지표이고 $f_{IK}$는 smooth 복소함수이다. $\bigwedge^p \Lambda^{1,0}$의 복소차원이 $\binom{n}{p}$, $\bigwedge^q \Lambda^{0,1}$의 복소차원이 $\binom{n}{q}$이므로 $\Lambda^{p,q}$의 fiber 복소차원은 $\binom{n}{p}\binom{n}{q}$이다.

이 자료가 복소화 differential form 전체를 차수별로 분해한다.

::: 명제 7
거의 complex manifold $(M, J)$에서 복소화 $k$-형식의 다발은 직합

$$
\bigwedge\nolimits^k (T^\ast M) \otimes_{\mathbb{R}} \mathbb{C} = \bigoplus_{p + q = k} \Lambda^{p,q}
$$

으로 분해된다. 단면 수준에서 $\Omega^k(M) \otimes_{\mathbb{R}} \mathbb{C} = \bigoplus_{p+q=k} \Omega^{p,q}(M)$이다.
:::

::: 증명
각 점 $x$에서 [명제 5](#prop5){: data-lid="lg5ly" }의 쌍대 버전으로 $T_x^{\ast\mathbb{C}} M = \Lambda^{1,0}_x \oplus \Lambda^{0,1}_x$이다 (cotangent space 위의 $J_x$ 전치도 $\pm i$ 고유공간 분해를 가진다). 직합으로 분해된 벡터공간 $W = W' \oplus W''$의 exterior algebra는

$$
\bigwedge\nolimits^k W = \bigoplus_{p+q=k} \left( \bigwedge\nolimits^p W' \right) \wedge \left( \bigwedge\nolimits^q W'' \right)
$$

으로 분해된다 (exterior algebra의 보편성에서 따라오는 표준 동형이다). $W = T_x^{\ast\mathbb{C}} M$, $W' = \Lambda^{1,0}_x$, $W'' = \Lambda^{0,1}_x$에 적용하면 우변의 $(p,q)$-항이 정확히 $\Lambda^{p,q}_x$이므로 점별 분해를 얻는다. 이 분해가 점에 대해 매끄럽게 변하므로 다발의 직합 분해가 되고 ([\[미분다양체\] §미분형식, ⁋정의 1](/ko/math/manifolds/differential_forms#def1){: data-lid="fitdu" }의 $\Omega^k$를 복소화한 것이다), 단면을 취하면 $\Omega^k(M)\otimes\mathbb{C}$의 분해가 된다.
:::

이 분해 자체는 임의의 거의 복소구조에서 성립하므로, 거의 복소구조만 있으면 (p,q)-형식을 말할 수 있다. 그러나 exterior derivative $d$가 이 분해와 어떻게 어울리는가는 거의 복소구조가 적분가능한지에 달려 있다. 적분가능성이 바로 이 어긋남을 재는 척도이며, 다음 절에서 그 정밀한 동치들을 세운다.

## 적분가능성과 Nijenhuis 텐서

Complex manifold의 표준 거의 복소구조 $J$에 대해서는 $T^{1,0} M$이 좌표 벡터장 $\partial/\partial z_j$들로 생성되고, 이들의 Lie bracket이 다시 $\partial/\partial z_k$들의 결합이므로 $T^{1,0} M$이 Lie bracket에 대해 닫힌다. 거꾸로 이 닫힘성이 $J$가 복소구조에서 옴을 보장하는가 하는 물음이 적분가능성이다. 먼저 적분가능성을 정의하고, 그것을 Lie bracket 닫힘성과 동치인 텐서 조건으로 옮긴다.

::: 정의 8
거의 complex manifold $(M, J)$의 거의 복소구조 $J$가 *integrable<sub>적분가능</sub>*하다는 것은, $M$ 위에 complex manifold 구조가 존재하여 그 표준 거의 복소구조 ([명제 3](#prop3){: data-lid="jaq2k" }) 가 $J$와 일치하는 것이다.
:::

적분가능성은 정의상 복소구조의 존재라는 대역적 조건이지만, 놀랍게도 순전히 국소적인 미분 조건으로 판정된다. 그 판정량이 Nijenhuis tensor이다. (1,0)-벡터장들의 Lie bracket이 다시 (1,0)이 되는가, 곧 분포 $T^{1,0} M$이 *involutive<sub>대합적</sub>* 한가를 재기 위해, 실 벡터장 $X, Y$에서 얻는 (1,0)-벡터장 $X-iJX$와 $Y-iJY$의 Lie bracket을 생각하자. 이 bracket의 (0,1)-성분의 두 배는 어떤 실 벡터장 $N$에 대하여 $N+iJN$ 꼴로 쓰이고, 이 (0,1)-성분은 $N=0$일 때, 그리고 그때에만 소멸한다. 이 $N$을 $X$와 $Y$로 적은 것이 Nijenhuis tensor이며, 그 계산은 [명제 11](#prop11){: data-lid="gw0vj" }의 증명에서 한다.

::: 정의 9
거의 complex manifold $(M, J)$의 *Nijenhuis tensor<sub>네이엔하위스 텐서</sub>* $N_J$는 두 벡터장 $X, Y \in \mathfrak{X}(M)$에 대하여

$$
N_J(X, Y) = [X, Y] + J[JX, Y] + J[X, JY] - [JX, JY]
$$

으로 정의되는 $\mathfrak{X}(M) \times \mathfrak{X}(M) \rightarrow \mathfrak{X}(M)$ morphism이다. 여기서 $[-,-]$은 벡터장의 Lie bracket이다 ([\[미분다양체\] §리 미분, ⁋정의 5](/ko/math/manifolds/Lie_derivative#def5){: data-lid="6g63m" }).
:::

표현식에 Lie bracket이 들어 있어 처음에는 미분연산자처럼 보이지만, 실제로는 함수에 대해 $C^\infty(M)$-쌍선형이어서 각 점에서의 값이 그 점에서의 $X_p, Y_p$에만 의존한다. 곧 $N_J$는 진짜 텐서이다.

::: 명제 10
Nijenhuis tensor $N_J$는 두 변수 모두에서 $C^\infty(M)$-선형이고 반대칭이다. 따라서 각 점 $p$에서 $N_J(X, Y)\vert_p$는 $X_p, Y_p$에만 의존하는 $(1,2)$-텐서를 정의한다.
:::

::: 증명
반대칭 $N_J(X,Y) = -N_J(Y,X)$은 Lie bracket의 반대칭성에서 항별로 즉시 따라온다. $C^\infty(M)$-선형성은 첫 변수에서 보이면 충분하다 (반대칭으로 둘째도 따라온다). $f \in C^\infty(M)$에 대하여 Lie bracket의 곱규칙 $[fX, Y] = f[X,Y] - (Yf) X$을 각 항에 적용한다. 네 항을 전개하면

$$
\begin{aligned}
[fX, Y] &= f[X,Y] - (Yf) X, \\
J[J(fX), Y] = J[fJX, Y] &= f J[JX, Y] - (Yf) J(JX) = f J[JX,Y] + (Yf) X, \\
J[fX, JY] &= f J[X, JY] - ((JY)f) JX, \\
[J(fX), JY] = [fJX, JY] &= f [JX, JY] - ((JY)f) JX
\end{aligned}
$$

이다. 둘째 줄에서 $J(JX) = -X$를 썼다. 이제 $N_J(fX, Y) = [fX,Y] + J[J(fX),Y] + J[fX, JY] - [J(fX), JY]$에 대입하면, $f$가 곱해진 항들의 합은 정확히 $f N_J(X,Y)$이고, 미분이 떨어진 보정항들은

$$
-(Yf) X + (Yf) X - ((JY)f) JX + ((JY)f) JX = 0
$$

으로 상쇄된다. 따라서 $N_J(fX, Y) = f N_J(X, Y)$이다. 덧셈 보존은 Lie bracket의 가법성에서 명백하므로 $N_J$는 $C^\infty(M)$-선형이고, 점별로 결정되는 텐서이다.
:::

이제 핵심 동치를 세운다. Nijenhuis tensor의 소멸은 (1,0)-분포의 대합성과 같은 내용이며, 이는 다시 exterior derivative가 (p,q)-분해를 한 칸 어긋남까지만 흩뜨린다는 형식 조건과 같다.

::: 명제 11
거의 complex manifold $(M, J)$에 대하여 다음 세 조건은 서로 동치이다.

1. $N_J = 0$.
2. $T^{1,0} M$이 *involutive*하다. 곧 임의의 (1,0)-벡터장 $Z, W$에 대하여 $[Z, W]$도 다시 (1,0)-벡터장이다.
3. $\dd{(\Omega^{1,0}(M))} \subseteq \Omega^{2,0}(M) \oplus \Omega^{1,1}(M)$.
:::

::: 증명
(1) ⟺ (2)를 보인다. 임의의 실 벡터장 $X$에 대하여 $Z = X - i J X$로 두면 $J Z = J X + i X = i(X - iJX) = i Z$이므로 $Z \in T^{1,0} M$이고, 모든 (1,0)-벡터장은 이런 꼴이다 ($T^{1,0}$으로의 사영이 $X \mapsto \frac{1}{2}(X - iJX)$이므로). 두 (1,0)-벡터장 $Z = X - iJX$, $W = Y - iJY$의 Lie bracket을 전개하면

$$
[Z, W] = [X, Y] - [JX, JY] - i\big( [JX, Y] + [X, JY] \big).
$$

$[Z,W]$가 다시 (1,0)이려면 $J[Z,W] = i[Z,W]$, 동치로 $[Z,W]$의 (0,1)-성분이 $0$이어야 한다. $[Z,W]$의 (0,1)-성분은 $\frac{1}{2}([Z,W] + i J[Z,W])$이고, 직접 계산하면

$$
[Z,W] + iJ[Z,W] = N_J(X,Y) + i J N_J(X,Y)
$$

가 성립한다. 실제로 $A=[X,Y]-[JX,JY]$, $B=[JX,Y]+[X,JY]$로 두면 $[Z,W]=A-iB$이고 $N_J(X,Y)=A+JB$이므로, 좌변은 $A-iB+iJA+JB=(A+JB)+iJ(A+JB)$이다. 따라서 $[Z,W]$가 (1,0)이 될 필요충분조건은 $N_J(X,Y) + iJ N_J(X,Y) = 0$이고, $N_J$는 실 벡터장이므로 이는 $N_J(X,Y) = 0$과 동치이다. $X, Y$가 임의였으므로 (1) ⟺ (2)이다.

(2) ⟺ (3)을 보인다. 실 벡터장에 대한 exterior derivative의 항등식

$$
\dd{\alpha}(U, V) = U(\alpha(V)) - V(\alpha(U)) - \alpha([U, V])
$$

을 (1,0)-형식 $\alpha \in \Omega^{1,0}(M)$과 두 (0,1)-벡터장 $\bar{Z}, \bar{W}$에 적용하자. $\alpha$는 (0,1)-벡터장 위에서 소멸하므로 $\alpha(\bar{Z}) = \alpha(\bar{W}) = 0$이고, 따라서

$$
\dd{\alpha}(\bar{Z}, \bar{W}) = -\alpha([\bar{Z}, \bar{W}]).
$$

$\dd{\alpha}$의 (0,2)-성분이 $0$이라는 것은 모든 (1,0)-형식 $\alpha$와 모든 (0,1)-벡터장 쌍에 대해 좌변이 $0$이라는 것과 같고, 위 식에서 이는 $[\bar{Z}, \bar{W}]$에 (1,0)-성분이 없다는 것, 곧 $[\bar{Z}, \bar{W}]$가 다시 (0,1)이라는 것과 동치이다. 켤레를 취하면 이는 $T^{1,0}M$의 involutivity와 같다. 한편 $\dd{\alpha}$는 $2$-형식이므로 (2,0)+(1,1)+(0,2)로 분해되며, $\dd{(\Omega^{1,0})} \subseteq \Omega^{2,0}\oplus\Omega^{1,1}$은 정확히 (0,2)-성분의 소멸을 뜻한다. 따라서 (2) ⟺ (3)이다.
:::

이로써 적분가능성의 후보 판정량이 갖춰졌다. 조건 (2)는 적분가능성과 곧바로 이어진다. 만약 $J$가 복소구조에서 온다면 $T^{1,0} M$이 $\partial/\partial z_j$들로 생성되고 $[\partial/\partial z_j, \partial/\partial z_k] = 0$이므로 involutive하다. 곧 적분가능성은 $N_J = 0$을 함의한다. 진짜 깊이는 그 역, 곧 $N_J = 0$이 복소구조의 존재를 보장한다는 데 있으며, 이것이 Newlander–Nirenberg 정리이다.

## Newlander–Nirenberg 정리

분포의 involutivity가 integral manifold를 낳는다는 것은 실 영역에서 Frobenius 정리의 내용이다. 그러나 $T^{1,0} M$은 복소 분포이고 그 integral manifold가 holomorphic 좌표를 주어야 하므로, 실 Frobenius 정리만으로는 부족하다. Newlander와 Nirenberg는 smooth 경우에 대해 이 holomorphic 적분가능성이 정확히 $N_J = 0$과 동치임을 증명했다.

::: 정리 12 (Newlander–Nirenberg)
거의 complex manifold $(M, J)$의 거의 복소구조 $J$가 적분가능할 필요충분조건은 $N_J = 0$이다. 곧 $N_J = 0$이면 $M$ 위에 유일한 complex manifold 구조가 존재하여 그 표준 거의 복소구조가 $J$와 일치한다.
:::

::: 증명
필요성은 이미 보았다. $J$가 복소구조에서 오면 [명제 11](#prop11){: data-lid="uamkl" }의 조건 (2)가 성립하고, 동치인 (1)에 의해 $N_J = 0$이다.

충분성이 정리의 본체이다. $N_J = 0$이라 가정하면 [명제 11](#prop11){: data-lid="unsxd" }에 의해 복소 분포 $T^{1,0} M$이 involutive하다. 보이고자 하는 바는 각 점 $p$의 근방에서 정의된 복소함수 $z_1, \ldots, z_n$이 존재하여, 모든 (0,1)-벡터장 $\bar{Z}$에 대하여 $\bar{Z}z_j=0$이고 $\dd{z_1},\ldots,\dd{z_n}$이 $p$에서 일차독립인 것이다. 이것이 성립하면 $\dd{z_j}$들은 $p$의 근방에서 $\Lambda^{1,0}$의 기저이고, $\dd{z_j}$와 $\dd{\bar{z}_j}$들이 복소화 cotangent space의 기저가 되므로 inverse function theorem에 의해 $z_j$들의 실수부와 허수부는 $p$ 근방의 좌표이다. 이렇게 얻은 두 coordinate system $z_j$와 $w_k$에 대하여 $\bar{Z}w_k=0$은 $\partial w_k/\partial\bar{z}_j=0$을 뜻하므로 transition function은 holomorphic이고, 이들이 $M$ 위에 complex manifold 구조를 정의한다. $\dd{z_j}$들이 $\Lambda^{1,0}$을 생성하므로 그 표준 거의 복소구조는 $J$이다.

$M$과 $J$가 실해석적($C^\omega$)인 경우에는 이러한 $z_j$를 Frobenius 정리로 얻는다. $T^{0,1}M$도 involutive하므로, $p$의 근방의 실해석적 좌표 $x\in\mathbb{R}^{2n}$에서 $T^{0,1}M$의 실해석적 frame $\bar{Z}_1,\ldots,\bar{Z}_n$을 잡으면 실해석적 함수 $c_{jk}^l$에 대하여 $[\bar{Z}_j,\bar{Z}_k]=\sum_l c_{jk}^l\bar{Z}_l$이다. 여기에 나타나는 함수들은 모두 $x$에 대한 수렴 멱급수이므로, 실변수 $x$를 복소변수로 바꾸면 $\bar{Z}_j$들은 $\mathbb{C}^{2n}$의 열린집합 $\Omega$ 위의 holomorphic vector field로 확장되고 같은 식이 $\Omega$에서 성립한다. 즉 이들은 $\Omega$ 위의 rank $n$인 holomorphic involutive distribution을 생성한다. [\[미분다양체\] §Distribution, ⁋정리 3](/ko/math/manifolds/distribution#thm3){: data-lid="9byzj" }은 증명의 미분방정식과 inverse function theorem을 holomorphic한 것으로 바꾸면 holomorphic distribution에 대해서도 성립하므로, $p$의 근방에서 integral manifold가 $f_1,\ldots,f_n=\text{constant}$로 주어지는 일차독립인 holomorphic function $f_1,\ldots,f_n$이 존재한다. $f_j$는 integral manifold 위에서 상수이므로 $\bar{Z}_kf_j=0$이고, $f_j$를 실변수로 제한한 것을 $z_j$라 하면 $\bar{Z}_kz_j=0$이다. 또 $p$에서 $z_j$의 미분을 $T_p^{\mathbb{C}}M=\mathbb{C}^{2n}$으로 확장한 것이 $f_j$의 미분이므로 $\dd{z_j}$들은 $p$에서 일차독립이다.

Smooth($C^\infty$) 경우에는 $J$의 성분을 복소변수로 확장할 수 없으므로 위 논법이 작동하지 않고, $z_j$에 대한 방정식 $\bar{Z}_1z_j=\cdots=\bar{Z}_nz_j=0$을 해석적인 방법으로 직접 풀어야 한다. 이 방정식계가 일차독립인 해 $n$개를 갖는다는 것이 Newlander와 Nirenberg의 결과이며, 우리는 이를 증명하지 않고 받아들인다.

유일성은 두 복소구조가 같은 $J$를 주면 두 좌표계의 transition function이 양쪽 모두에서 $\bar{\partial}$를 죽여 holomorphic이 되고, 따라서 두 복소구조가 양립가능하다는 데서 따라온다.
:::

이 정리는 거의 complex manifold의 미분기하와 complex manifold의 holomorphic 기하 사이를 잇는 다리이다. 적분가능성이라는 대역적·해석적 조건이 Nijenhuis 텐서라는 점별 텐서의 소멸로 환원되므로, 주어진 $J$가 복소구조에서 오는지를 국소 계산만으로 판정할 수 있다. 실차원 $2$에서는 $N_J$가 항상 $0$이 된다. 정의식에 $Y = JX$를 넣으면 $[JX, JX] = 0$과 $J(JX) = -X$에서 $N_J(X, JX) = [X, JX] + [JX, X] = 0$이고, 한편 $0 \neq v \in T_p M$에 대하여 $J_p v = a v$가 되는 실수 $a$는 $-v = a^2 v$를 낳아 존재할 수 없으므로 $\{v, J_p v\}$가 $T_p M$의 기저이기 때문이다. 반대칭인 $N_J$가 이 기저의 두 벡터에서 소멸하면 $p$에서 $N_J$ 전체가 소멸한다. 곧 모든 거의 복소구조가 적분가능하며, orientable surface 위의 거의 복소구조는 언제나 복소구조, 곧 Riemann surface 구조를 준다. 차원이 올라가면 $N_J \neq 0$인 거의 복소구조가 풍부하게 나타나, 적분가능성이 진정한 제약이 된다.

## 예시

가장 단순한 예는 평탄한 경우이다.

::: 예시 13 ($\mathbb{R}^{2n} = \mathbb{C}^n$의 표준 $J$)
$\mathbb{R}^{2n}$에 좌표 $(x_1, y_1, \ldots, x_n, y_n)$를 주고

$$
J_0\left( \frac{\partial}{\partial x_j} \right) = \frac{\partial}{\partial y_j}, \qquad
J_0\left( \frac{\partial}{\partial y_j} \right) = -\frac{\partial}{\partial x_j}
$$

으로 상수계수 거의 복소구조 $J_0$를 정의하면, 이는 동일시 $z_j = x_j + i y_j$로 $\mathbb{R}^{2n} = \mathbb{C}^n$에 준 복소구조의 표준 $J$이다. $N_{J_0}$가 점별로 결정된다는 [명제 10](#prop10){: data-lid="n56bp" }에 의해 좌표 벡터장에서의 값만 확인하면 되는데, $J_0$가 좌표 벡터장을 좌표 벡터장으로 보내고 좌표 벡터장들끼리의 Lie bracket은 모두 $0$이므로 $N_{J_0} = 0$이고, 따라서 적분가능하다. 이는 $\mathbb{C}^n$이 complex manifold라는 사실의 거의 복소구조 버전이다.
:::

콤팩트한 예로 가장 기본적인 것은 Riemann sphere이다.

::: 예시 14 ($S^2 \cong \mathbb{CP}^1$)
$2$차원 구면 $S^2$는 complex manifold $\mathbb{CP}^1$의 바탕 smooth manifold이며 ([§복소다양체, ⁋예시 9](/ko/math/complex_geometry/complex_manifolds#ex9){: data-lid="lodue" }), 그 표준 거의 복소구조는 적분가능하다. 더 일반적으로 [정리 12](#thm12){: data-lid="j2t7v" } 직후의 관찰에 따라, $S^2$ 위의 임의의 거의 복소구조는 실차원 $2$이므로 $N_J = 0$을 자동으로 만족하여 적분가능하다. 따라서 $S^2$ 위의 모든 거의 복소구조는 어떤 Riemann surface 구조에서 온다.
:::

적분불가능성이 처음 본격적으로 나타나는 것은 $S^6$이다.

::: 예시 15 ($S^6$의 octonion 거의 복소구조)
$6$차원 구면 $S^6$는 거의 복소구조를 가진다. 이를 octonion $\mathbb{O}$의 곱셈으로부터 다음과 같이 구성한다. $\mathbb{O}$는 quaternion algebra $\mathbb{H}$에 대하여 $8$차원 실벡터공간 $\mathbb{H}\oplus\mathbb{H}$에 곱

$$
(a,b)\cdot(r,s)=(ar-\bar{s}b,sa+b\bar{r})
$$

을 준 것이다. 이 곱은 $(1,0)$을 항등원으로 갖고 결합법칙을 만족하지 않지만 $\lvert p\cdot v\rvert=\lvert p\rvert\lvert v\rvert$를 만족한다. ([\[K-이론\] §Adams operation과 Hopf invariant, ⁋정리 10](/ko/math/k-theory/adams_operations#thm10){: data-lid="x4xlo" }) $(a,b)$의 실수부를 $a$의 실수부로 정의하면, 실수부가 $0$인 원소들의 공간 $\Img \mathbb{O} \cong \mathbb{R}^7$ 안의 단위구면이 $S^6$이고, 점 $p \in S^6$에서의 tangent space $T_p S^6$은 $p$에 직교하는 $\Img \mathbb{O}$의 부분공간이다. 여기서 $J_p(v) = p \cdot v$로 정의하자.

우선 $p\cdot v$가 다시 $T_pS^6$에 속한다. $p=(a,b)$, $v=(r,s)$라 하면 $\bar{a}=-a$이므로 $p\cdot v$의 실수부는 $\Real(ar-\bar{s}b)=-\Real(\bar{a}r+\bar{b}s)=-\langle p,v\rangle=0$이다. 또 $p$를 왼쪽에 곱하는 선형사상은 $\lvert p\rvert=1$이므로 내적을 보존하고, 따라서 $\langle p,p\cdot v\rangle=\langle p\cdot 1,p\cdot v\rangle=\langle 1,v\rangle=0$이다. 다음으로 $\bar{a}=-a$와 $a^2=-\lvert a\rvert^2$을 쓰면

$$
\begin{aligned}
p\cdot(p\cdot v)&=\bigl(a(ar-\bar{s}b)-(\bar{a}\bar{s}+r\bar{b})b,(sa+b\bar{r})a+b(\bar{r}\bar{a}-\bar{b}s)\bigr)\\
&=\bigl(-(\lvert a\rvert^2+\lvert b\rvert^2)r,-(\lvert a\rvert^2+\lvert b\rvert^2)s\bigr)=-v
\end{aligned}
$$

이므로 $J_p^2 = -\id$이고, $J$는 거의 복소구조이다. 이 거의 복소구조는 적분가능하지 않다. 곧 $N_J \neq 0$이며, 우리는 이 사실을 증명 없이 받아들인다. 한편 $S^6$ 위에 (이 $J$와는 다른) 적분가능 거의 복소구조, 곧 complex manifold 구조가 아예 존재하는가 하는 물음은 오랫동안 미해결 문제로 남아 있다.
:::

마지막으로 거의 복소구조의 존재 자체가 위상적 제약을 받는다는 사실을 짚는다. 짝수차원은 명제 2에 따라 필요조건이지만 충분하지 않다.

::: 예시 16 ($S^4$에는 거의 복소구조가 없다)
$4$차원 구면 $S^4$는 짝수차원이지만 거의 복소구조를 전혀 갖지 못한다. $S^4$에 거의 복소구조 $J$가 있다고 하자. 그럼 $TS^4$은 $J$를 통해 rank $2$의 complex vector bundle이 되어 Chern class $c_1,c_2$를 갖고, $S^4$에 $J$가 정하는 방향을 주면 $c_2$는 $TS^4$의 Euler class이므로 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="tyckk" }) $\int_{S^4}c_2=\rchi(S^4)=2$이다. 한편 $S^4$의 cohomology ([\[대수적 위상수학\] §코호몰로지](/ko/math/algebraic_topology/cohomology){: data-lid="xg44v" }) 는 degree $0$과 $4$에서만 $0$이 아니므로 $c_1\in H^2(S^4;\mathbb{Z})$은 $0$이다. 따라서 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 13](/ko/math/algebraic_topology/characteristic_classes#prop13){: data-lid="tw5zo" }의 셋째 결과에 의하여

$$
\int_{S^4}p_1(TS^4)=\int_{S^4}(c_1^2-2c_2)=-4
$$

이다. 그런데 $S^4\subseteq\mathbb{R}^5$의 normal bundle은 trivial real line bundle $\varepsilon$이므로 $TS^4\oplus\varepsilon$은 $T\mathbb{R}^5$의 $S^4$로의 restriction, 곧 trivial bundle이고, 같은 명제의 둘째 결과에 의하여 $p_1(TS^4)=p_1(TS^4\oplus\varepsilon)=0$이다. 이는 모순이다.
:::

같은 계산은 임의의 closed 거의 complex $4$-manifold $M$에 대한 제약을 준다. $H^2(M;\mathbb{R})$ 위의 대칭 bilinear form $(\alpha,\beta)\mapsto\int_M\alpha\wedge\beta$의 signature를 $\sigma(M)$이라 하자. Hirzebruch의 signature 정리 $\int_Mp_1(TM)=3\sigma(M)$을 증명 없이 받아들이면, $p_1=c_1^2-2c_2$와 $\int_Mc_2=\rchi(M)$에서

$$
\int_Mc_1^2=2\rchi(M)+3\sigma(M)
$$

을 얻는다. $S^4$에서는 $H^2$가 $0$이므로 좌변과 $\sigma(S^4)$가 모두 $0$인데 $2\rchi(S^4)=4$이므로 이 식이 성립할 수 없고, 이것이 [예시 16](#ex16){: data-lid="d4rew" }을 다르게 본 것이다.

[예시 15](#ex15){: data-lid="p8udz" }와 [예시 16](#ex16){: data-lid="9fxc9" }은 거의 복소구조의 위계를 보여준다. $S^4$는 거의 복소구조조차 갖지 못하고, $S^6$는 거의 복소구조는 갖지만 그 표준적인 것이 적분가능하지 않으며 (복소구조의 존재 여부는 미결), $S^2$는 거의 복소구조가 언제나 적분가능하다. 거의 복소구조에서 복소구조로 가는 다리가 Newlander–Nirenberg 정리이고, 그 다리를 건널 수 있는지를 가르는 척도가 Nijenhuis tensor이다. 적분가능한 거의 복소구조 위에서 exterior derivative가 (p,q)-분해와 맞물려 $\partial$와 $\bar{\partial}$로 갈라지는 정밀한 구조는 Dolbeault cohomology에서 본격적으로 다룬다.

---

**참고문헌**

**[Huybrechts]** D. Huybrechts, *Complex Geometry: An Introduction*, Springer, 2005.  
**[Griffiths–Harris]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Kobayashi–Nomizu]** S. Kobayashi and K. Nomizu, *Foundations of Differential Geometry, Vol. II*, Wiley, 1969.  
**[Newlander–Nirenberg]** A. Newlander and L. Nirenberg, *Complex analytic coordinates in almost complex manifolds*, Ann. of Math. **65** (1957), 391–404.  
**[Moroianu]** A. Moroianu, *Lectures on Kähler Geometry*, Cambridge University Press, 2007.
