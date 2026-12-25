---
title: "Kähler manifold"
description: "Hermitian metric과 기본형식으로 Kähler 다양체를 정의하고 동치조건을 증명한다. Fubini–Study metric 예시와 사교구조, Kähler 항등식을 다룬다."
excerpt: "Hermitian metric과 기본형식, Kähler 동치조건과 항등식"

categories: [Math / Complex Geometry]
permalink: /ko/math/complex_geometry/kahler_manifolds
sidebar:
    nav: "complex_geometry-ko"

date: 2026-06-22
weight: 4

published: false
---

Complex manifold는 tangent space 수준에서 곱셈 $i$를 흉내내는 거의 복소구조 $J$를 표준적으로 갖추며, 그 적분가능성이 holomorphic 기하 전체를 떠받쳤다 ([§거의 복소구조, ⁋명제 3](/ko/math/complex_geometry/almost_complex_structures#prop3){: data-lid="65kxz" }). 한편 smooth manifold 위에 길이와 각을 재는 Riemannian metric을 얹으면 미분기하의 풍부한 도구가 따라온다 ([\[리만기하학\] §리만 계량, ⁋정의 1](/ko/math/riemannian_geometry/Riemannian_metric#def1){: data-lid="pmksf" }). Complex manifold 위에서 이 두 구조, 곧 복소구조 $J$와 Riemannian metric $g$를 양립시키면 어떤 일이 일어나는가가 이 글의 출발점이다.

양립의 가장 자연스러운 요구는 $J$가 $g$에 대한 등거리변환이 되는 것, 곧 $g(JX, JY) = g(X, Y)$이다. 이러한 계량을 Hermitian metric이라 하며, 여기서 동반 $2$-형식 $\omega(X, Y) = g(JX, Y)$가 자연히 따라온다. 이 $\omega$가 닫힌형식일 때, 곧 $\dd{\omega} = 0$일 때 우리는 그 manifold를 Kähler manifold라 부른다. 이 한 줄의 닫힘조건이 복소기하·리만기하·사교기하 세 구조를 동시에 묶어내며, 그로부터 흘러나오는 강성이 콤팩트 complex manifold theory의 중심을 이룬다. 이 글의 목표는 Hermitian metric과 기본형식을 세우고, Kähler 조건의 여러 동치 특성화를 증명하며, $\mathbb{C}^n$과 $\mathbb{CP}^n$을 비롯한 표준 예시에서 Kähler 구조를 확인하고, Kähler manifold가 symplectic manifold임과 콤팩트 Kähler manifold의 위상적 귀결을 끌어내는 것이다.

## Hermitian 계량과 기본형식

Complex manifold $X$ 위의 Riemannian metric 가운데 복소구조와 어울리는 것을 골라낸다. 양립의 기준은 $J$가 각 tangent space에서 등거리변환이 되는 것이다.

::: 정의 1
Complex manifold $(X, J)$ 위의 Riemannian metric $g$가 *Hermitian metric<sub>에르미트 계량</sub>*이라는 것은, 모든 점에서 모든 tangent vector $X, Y$에 대하여

$$
g(JX, JY) = g(X, Y)
$$

가 성립하는 것이다. 곧 $J$가 각 tangent space에서 $g$-등거리변환인 것이다. 이러한 $g$를 갖춘 $(X, J, g)$를 *Hermitian manifold<sub>에르미트 다양체</sub>*라 한다.
:::

조건 $g(JX, JY) = g(X, Y)$를 *$J$-invariance<sub>$J$-불변성</sub>* 라 부른다. 임의의 Riemannian metric $g_0$가 주어지면 $g(X, Y) = \frac{1}{2}\big( g_0(X, Y) + g_0(JX, JY) \big)$로 평균을 취해 언제나 Hermitian metric을 만들 수 있으므로, 모든 complex manifold는 Hermitian metric을 가진다. Hermitian 조건은 $g$에 대한 제약일 뿐 추가 적분가능성을 요구하지 않으며, 그 자체로는 Kähler 조건보다 약하다.

$J$-불변 계량에는 반대칭 $2$-형식이 한 쌍으로 따라붙는다.

::: 정의 2
Hermitian manifold $(X, J, g)$의 *fundamental form<sub>기본형식</sub>* $\omega$를 두 tangent vector $X, Y$에 대하여

$$
\omega(X, Y) = g(JX, Y)
$$

로 정의한다. 또 복소값 bilinear form $h = g - i\omega$를 $(X, J, g)$의 *Hermitian form<sub>에르미트 형식</sub>*이라 한다.
:::

기본형식이 반대칭임은 $J$-invariance에서 나온다. $\omega(Y, X) = g(JY, X) = g(J(JY), JX) = g(-Y, JX) = -g(JX, Y) = -\omega(X, Y)$이므로 $\omega$는 반대칭 $2$-형식, 곧 미분 $2$-형식이다. 더 나아가 $\omega$는 $J$-불변이다. $\omega(JX, JY) = g(J^2 X, JY) = g(-X, JY) = -g(JY, X) = -\omega(Y,X) = \omega(X,Y)$이기 때문이다. $J$-불변 $2$-형식은 $(1,1)$-형식이 되며 ([§거의 복소구조, ⁋명제 7](/ko/math/complex_geometry/almost_complex_structures#prop7){: data-lid="xdjbv" }의 차수분해에서 $J$-invariance가 $(2,0)$·$(0,2)$-성분의 소멸을 강제한다), 따라서 $\omega$는 실 $(1,1)$-형식이다. 한편 $h = g - i\omega$는 $T^{1,0}X$ 위에서 Hermitian 내적의 역할을 한다. 실제로 $h(X, Y) = g(X,Y) - i g(JX, Y)$에서 $h(JX,Y)=g(JX,Y)+ig(X,Y)=ih(X,Y)$이고 $h(Y,X)=\overline{h(X,Y)}$이므로, $J$를 곱셈 $i$로 보아 $TX$를 복소벡터공간들의 bundle로 생각하면 $h$는 첫 변수에 $\mathbb{C}$-선형, 둘째에 반선형인 양의 Hermitian form이다. 이 점이 *Hermitian*이라는 이름의 근거이다. 복소화 tangent space로는 $g$와 $\omega$를 $\mathbb{C}$-쌍선형으로 확장하고, $h$는 첫 변수에 $\mathbb{C}$-선형, 둘째 변수에 반선형이 되도록 $h(X,Y)=g(X,\bar{Y})-i\omega(X,\bar{Y})$로 확장한다.

기본형식을 국소좌표로 적으면 계량의 성분이 직접 드러난다. Holomorphic coordinates $z_1, \ldots, z_n$에서 Hermitian metric의 $T^{1,0}X$-성분을

$$
g_{j\bar{k}} = h\left( \frac{\partial}{\partial z_j}, \frac{\partial}{\partial z_k} \right) = 2 g\left( \frac{\partial}{\partial z_j}, \frac{\partial}{\partial \bar{z}_k} \right)
$$

로 두자. 둘째 등호는 $J(\partial/\partial z_j)=i\partial/\partial z_j$에서 $\omega(\partial/\partial z_j,\partial/\partial\bar{z}_k)=ig(\partial/\partial z_j,\partial/\partial\bar{z}_k)$이므로 성립한다. 그럼 기본형식은

$$
\omega = \frac{i}{2} \sum_{j, k} g_{j\bar{k}}\dd{z_j} \wedge \dd{\bar{z}_k}
$$

로 표현된다. 행렬 $(g_{j\bar{k}})$는 각 점에서 양의 정부호 Hermitian 행렬이며, $\omega$가 real form이라는 것은 $\overline{g_{j\bar{k}}} = g_{k\bar{j}}$와 동치이다. 이 좌표 표현이 다음 절의 Kähler 조건을 계량 성분의 미분에 대한 대칭조건으로 옮기는 발판이 된다.

## Kähler 조건

Hermitian 조건만으로는 복소구조와 계량이 일차적으로만 맞물린다. 둘이 이차까지, 곧 미분 수준에서 완전히 양립하려면 기본형식이 닫혀야 한다. 이것이 Kähler 조건이다.

::: 정의 3
Hermitian manifold $(X, J, g)$가 *Kähler manifold<sub>켈러 다양체</sub>*라는 것은 그 기본형식 $\omega$가 닫힌형식인 것, 곧

$$
\dd{\omega} = 0
$$

인 것이다. 이때 $g$를 *Kähler metric<sub>켈러 계량</sub>*, $\omega$를 *Kähler form<sub>켈러 형식</sub>*이라 한다.
:::

조건 $\dd{\omega} = 0$은 $\omega$가 de Rham cohomology class $[\omega] \in H^2(X, \mathbb{R})$를 정의하게 하며, 이 류를 $X$의 *Kähler class<sub>켈러 류</sub>*라 한다. 모든 complex manifold가 Hermitian metric을 갖는 것과 달리, Kähler 계량의 존재는 진정한 제약이다. 아래에서 보듯 콤팩트 Kähler manifold는 짝수 degree의 cohomology가 모두 비자명해야 하므로, 이 조건을 어기는 콤팩트 complex manifold는 Kähler 계량을 전혀 가질 수 없다.

좌표에서 Kähler 조건은 계량 성분의 미분에 대한 깔끔한 대칭으로 번역된다. 기본형식 $\omega = \frac{i}{2}\sum g_{j\bar{k}}\dd{z_j} \wedge \dd{\bar{z}_k}$에 exterior derivative를 적용하면 [§돌보 코호몰로지, ⁋명제 2](/ko/math/complex_geometry/dolbeault_cohomology#prop2){: data-lid="ou8pa" }의 $d = \partial + \bar{\partial}$에 의해 $\dd{\omega}$는 $(2,1)$-성분 $\partial\omega$와 $(1,2)$-성분 $\bar{\partial}\omega$로 갈라진다. $\omega$가 real form이므로 $\partial\omega = 0$과 $\bar{\partial}\omega = 0$은 켤레로 동치이고, 따라서 $\dd{\omega} = 0$은 $\partial\omega = 0$ 하나와 동치이다. 이를 좌표로 풀면 다음 명제가 된다.

::: 명제 4
Hermitian manifold $(X, J, g)$에 대하여, 기본형식을 $\omega = \frac{i}{2}\sum_{j,k} g_{j\bar{k}}\dd{z_j} \wedge \dd{\bar{z}_k}$로 쓸 때 다음이 동치이다.

1. $\omega$는 Kähler 형식이다. 곧 $\dd{\omega} = 0$.
2. 모든 $j, k, l$에 대하여 $\partial g_{j\bar{k}}/\partial z_l = \partial g_{l\bar{k}}/\partial z_j$이다.
:::

::: 증명
$\dd{z_j}, \dd{\bar{z}_k}$가 닫혀 있으므로 $\partial\omega$는 계수의 $\partial$-미분에서만 나온다.

$$
\partial\omega = \frac{i}{2} \sum_{j,k,l} \frac{\partial g_{j\bar{k}}}{\partial z_l}\dd{z_l} \wedge \dd{z_j} \wedge \dd{\bar{z}_k}.
$$

이 $(2,1)$-형식이 $0$이라는 것은, 각 고정된 $k$에 대하여 $\dd{z_l} \wedge \dd{z_j}$의 계수가 모두 $0$이라는 것이다. $\dd{z_l} \wedge \dd{z_j} = -\dd{z_j} \wedge \dd{z_l}$이므로, $l, j$에 대한 반대칭화에서 살아남는 부분이 소멸할 조건은

$$
\frac{\partial g_{j\bar{k}}}{\partial z_l} - \frac{\partial g_{l\bar{k}}}{\partial z_j} = 0
$$

이 모든 $j, k, l$에 대해 성립하는 것이다. 곧 (2)이다. 한편 위에서 보았듯 $\omega$가 real form이므로 $\bar{\partial}\omega = \overline{\partial\omega}$이고, 따라서 $\partial\omega = 0$이면 $\bar{\partial}\omega = 0$이 따라와 $\dd{\omega} = \partial\omega + \bar{\partial}\omega = 0$이 된다. 역으로 $\dd{\omega} = 0$이면 차수분해의 직합성으로 $\partial\omega = 0$이다. 따라서 (1) ⟺ (2)이다.
:::

조건 (2)는 $g_{j\bar{k}}$가 단일한 실 함수의 이차 혼합 미분으로 표현될 수 있게 한다는 점에서 결정적이다. $\partial g_{j\bar{k}}/\partial z_l$이 $j$와 $l$에 대칭이면, $g_{j\bar{k}}$가 $z_j$에 대한 어떤 함수의 미분처럼 행동하여 국소적으로 $g_{j\bar{k}} = 2 \partial^2\varphi / \partial z_j \partial \bar{z}_k$ 꼴의 잠재함수 $\varphi$가 존재하게 된다. 이 local potential의 정확한 형태가 Kähler 조건의 또 다른 동치 특성화이며, 다음 절에서 정식화한다.

## 동치 특성화

Kähler 조건은 표면상 기본형식의 닫힘이라는 사교적 조건이지만, 그 내용은 복소구조와 Riemannian metric이 일차 미분 수준에서 완전히 양립한다는 데 있다. 이를 여러 관점에서 본 동치조건들로 묶는다.

::: 정리 5 (Kähler 동치조건)
Hermitian manifold $(X, J, g)$에 대하여 다음 네 조건이 서로 동치이다. 여기서 $\nabla$는 $g$의 Levi-Civita connection이다 ([\[리만기하학\] §레비-치비타 접속, ⁋정리 4](/ko/math/riemannian_geometry/Levi-Civita_connection#thm4){: data-lid="1i6i3" }).

1. $\omega$가 닫힘이다. 곧 $\dd{\omega} = 0$ (Kähler 조건).
2. $J$가 $\nabla$에 대해 평행하다. 곧 $\nabla J = 0$.
3. 각 점 $p$에서 holomorphic coordinates를 적절히 골라 $g_{j\bar{k}}(p) = \delta_{jk}$이고 모든 일차 미분 $\partial g_{j\bar{k}}/\partial z_l$과 $\partial g_{j\bar{k}}/\partial \bar{z}_l$이 $p$에서 소멸한다. 곧 계량이 $p$에서 표준 Hermitian metric과 이차까지 일치한다.
4. 국소적으로 실값 함수 $\varphi$가 존재하여 $\omega = i \partial\bar{\partial}\varphi$이다. 곧 $g_{j\bar{k}} = 2\partial^2\varphi/\partial z_j \partial\bar{z}_k$.
:::

::: 증명
(1) ⟺ (4)를 먼저 보인다. (4) ⟹ (1)은 [§돌보 코호몰로지, ⁋명제 3](/ko/math/complex_geometry/dolbeault_cohomology#prop3){: data-lid="x2bme" }의 $\bar{\partial}\partial = -\partial\bar{\partial}$와 $\partial^2 = \bar{\partial}^2 = 0$에서 따라온다. $\omega = i\partial\bar{\partial}\varphi$이면

$$
\dd{\omega} = (\partial + \bar{\partial})(i\partial\bar{\partial}\varphi) = i\partial^2\bar{\partial}\varphi + i\bar{\partial}\partial\bar{\partial}\varphi = 0 + i\bar{\partial}\partial\bar{\partial}\varphi
$$

이고, $\bar{\partial}\partial = -\partial\bar{\partial}$와 $\bar{\partial}^2 = 0$으로 $\bar{\partial}\partial\bar{\partial}\varphi = -\partial\bar{\partial}\bar{\partial}\varphi = 0$이므로 $\dd{\omega} = 0$이다. 또 $i\partial\bar{\partial}\varphi = i\sum_{j,k}(\partial^2\varphi/\partial z_j\partial\bar{z}_k)\dd{z_j} \wedge \dd{\bar{z}_k}$이므로, 계수를 $\frac{i}{2}g_{j\bar{k}}$와 맞추면 $\frac{i}{2}g_{j\bar{k}} = i \partial^2\varphi/\partial z_j\partial\bar{z}_k$, 곧 $g_{j\bar{k}} = 2 \partial^2\varphi/\partial z_j\partial\bar{z}_k$이다.

역으로 (1) ⟹ (4)는 [명제 4](#prop4){: data-lid="r9bnh" }의 조건 (2)에서 나온다. $\dd{\omega} = 0$이면 $\partial g_{j\bar{k}}/\partial z_l$이 $j, l$에 대칭이고, 켤레를 취하면 $\partial g_{j\bar{k}}/\partial\bar{z}_l$이 $k, l$에 대칭이다. 이 대칭성 아래에서, $\dd{\omega} = 0$인 $\omega$는 폴리디스크에서 Poincaré 보조정리로 $\omega = \dd{\beta}$인 실 $1$-형식 $\beta$를 가지고, $\beta$의 $(0,1)$-성분을 [§돌보 코호몰로지, ⁋보조정리 6](/ko/math/complex_geometry/dolbeault_cohomology#lem6){: data-lid="fxxqp" }으로, $(1,0)$-성분을 그 켤레로 풀면 실값 함수 $\varphi$로서 $\omega = i\partial\bar{\partial}\varphi$가 국소적으로 성립한다. 구체적으로, $\dd{\omega} = 0$인 실 $(1,1)$-형식은 국소적으로 $\omega = \dd{\beta} = (\partial + \bar{\partial})(\beta^{1,0} + \beta^{0,1})$로 쓰이고, 차수별로 $\partial\beta^{1,0} = 0$, $\bar{\partial}\beta^{0,1} = 0$, $\omega = \partial\beta^{0,1} + \bar{\partial}\beta^{1,0}$이 된다. $\partial$-Poincaré로 $\beta^{1,0} = \partial f$, $\bar{\partial}$-Poincaré로 $\beta^{0,1} = \bar{\partial} h$ ($h = \bar{f}$로 택할 수 있다)를 얻으면 $\omega = \partial\bar{\partial} h + \bar{\partial}\partial f = \bar{\partial}\partial(f - h)$이고, $\varphi = i(f - h)$를 실값이 되도록 조정하면 $\omega = i\partial\bar{\partial}\varphi$이다.

(1) ⟺ (3)을 본다. (3) ⟹ (1)은 즉각적이다. 점 $p$에서 계량의 일차 미분이 모두 소멸하면, [명제 4](#prop4){: data-lid="53fkz" }의 조건 (2) $\partial g_{j\bar{k}}/\partial z_l = \partial g_{l\bar{k}}/\partial z_j$가 $p$에서 양변 $0$으로 성립하므로 $\dd{\omega}$가 $p$에서 소멸한다. $p$가 임의였으므로 $\dd{\omega} = 0$이다. (1) ⟹ (3)은 (4)를 거친다. (4)에 의해 local potential $\varphi$가 존재하므로, $p$를 원점으로 하는 holomorphic coordinates에서 $\varphi$의 Taylor expansion을 holomorphic 좌표변환으로 normalize한다. $\varphi = \varphi(p) + 2\Real\big(\text{정칙항}\big) + \frac{1}{2}\sum_{j,k} g_{j\bar{k}}(p) z_j\bar{z}_k + (\text{삼차 이상})$에서, holomorphic 항은 $\partial\bar{\partial}$로 죽으므로 무시할 수 있고, 이차항의 Hermitian 부분을 표준형으로 보내는 $\mathbb{C}$-선형 좌표변환으로 $g_{j\bar{k}}(p) = \delta_{jk}$를 만든다. 그럼 $\varphi$는 $\partial\bar{\partial}$로 죽는 항을 제외하면

$$
\frac{1}{2}\sum_l\lvert z_l\rvert^2+2\Real\Big(\sum_{j,k,l}a_{jkl}z_jz_k\bar{z}_l\Big)+(\text{사차 이상}),\qquad a_{jkl}=a_{kjl}
$$

꼴이다. $w_l=z_l+2\sum_{j,k}a_{jkl}z_jz_k$는 원점에서의 미분이 항등사상이므로 원점 근방의 holomorphic coordinate이고, $\frac{1}{2}\lvert w_l\rvert^2=\frac{1}{2}\lvert z_l\rvert^2+2\Real(\sum_{j,k}a_{jkl}z_jz_k\bar{z}_l)+(\text{사차 이상})$이므로 $w$ 좌표에서 $\varphi$는 $\frac{1}{2}\sum_l\lvert w_l\rvert^2+(\text{사차 이상})$이다. 따라서 이 좌표에서 $g_{j\bar{k}}=\delta_{jk}+(\text{이차 이상})$이고, $g_{j\bar{k}}$의 일차 미분이 $p$에서 모두 소멸한다. 이렇게 얻은 좌표를 *normal coordinate*라 한다.

(2) ⟹ (1)을 본다. $\omega(X, Y) = g(JX, Y)$이고 $\nabla g = 0$이므로 $(\nabla_X\omega)(Y, Z) = g((\nabla_X J)Y, Z)$이다. 따라서 $\nabla J = 0$이면 $\nabla\omega = 0$이다. $\nabla$가 torsion-free이므로 $\nabla\omega$의 반대칭화가 $\dd{\omega}$, 곧 $\dd{\omega}(X,Y,Z) = \sum_{\text{cyc}} (\nabla_X\omega)(Y,Z)$이고, 따라서 $\dd{\omega}=0$이다.

마지막으로 (1) ⟹ (2)를 본다. 이미 보인 (1) ⟹ (3)에 의하여, 임의의 점 $p$에서 (3)의 좌표 $z_j=x_j+iy_j$를 택할 수 있다. $g$가 $J$-불변이므로 $g(\partial/\partial z_j,\partial/\partial z_k)=0$이고 $g(\partial/\partial z_j,\partial/\partial\bar{z}_k)=\frac{1}{2}g_{j\bar{k}}$이므로, 실좌표 $x_j$, $y_j$에서 $g$의 성분들은 $g_{j\bar{k}}$와 그 켤레들의 상수계수 일차결합이다. 따라서 이 성분들의 일차 미분은 $p$에서 모두 $0$이고, [\[리만기하학\] §레비-치비타 접속, ⁋명제 6](/ko/math/riemannian_geometry/Levi-Civita_connection#prop6){: data-lid="f306p" }에 의하여 Christoffel symbol도 $p$에서 모두 $0$이다. 한편 $J$는 $\partial/\partial x_j$를 $\partial/\partial y_j$로, $\partial/\partial y_j$를 $-\partial/\partial x_j$로 보내므로 이 좌표에서 $J$의 성분은 상수이다. 그러므로 $(\nabla J)_p=0$이고, $p$가 임의였으므로 $\nabla J=0$이다.
:::

이 네 동치조건은 Kähler manifold를 보는 네 가지 시점을 준다. 조건 (1)은 사교적, (2)는 리만적, (3)은 국소 해석적, (4)는 복소 해석적 시점이다. 특히 (3)은 각 점 $p$에서 좌표를 잘 택하면 계량과 평탄한 $\mathbb{C}^n$의 계량의 차이가 $\lvert z\rvert^2$의 상수배 이하임을 뜻하며, 계량의 일차 미분까지만 나타나는 국소 공식은 평탄한 경우에 확인하면 충분하다는 것이 뒤에서 볼 Kähler 항등식의 근거이다. 조건 (2)는 *holonomy group*으로 적을 수 있다. $p$에서의 holonomy group은 $p$에서 시작하고 끝나는 loop들을 따른 parallel transport가 이루는 $T_pX$의 linear transformation들의 group이다. ([\[리만기하학\] §레비-치비타 접속, ⁋정의 8](/ko/math/riemannian_geometry/Levi-Civita_connection#def8){: data-lid="7pfuk" }) $\nabla g=0$이고 $\nabla J=0$이면 parallel transport는 $g$와 $J$를 보존하므로, Kähler manifold의 holonomy group은 $T_pX\cong\mathbb{C}^n$의 $\mathbb{C}$-선형 isometry들의 group $U(n)$에 포함된다. 조건 (4)의 local potential $\varphi$를 *Kähler potential<sub>켈러 퍼텐셜</sub>* 이라 부르며, 다음 절의 Fubini–Study metric 구성에서 핵심 도구가 된다.

## 예시

가장 단순한 Kähler manifold는 평탄한 $\mathbb{C}^n$이다.

::: 예시 6 ($\mathbb{C}^n$의 표준 Kähler 구조)
$\mathbb{C}^n$에 표준 좌표 $z_1, \ldots, z_n$과 표준 Hermitian metric $g_{j\bar{k}} = \delta_{jk}$를 주면, 기본형식은

$$
\omega_0 = \frac{i}{2} \sum_{j=1}^n \dd{z_j} \wedge \dd{\bar{z}_j} = \sum_{j=1}^n \dd{x_j} \wedge \dd{y_j}
$$

이다 ($z_j = x_j + iy_j$). 계수가 상수이므로 $\dd{\omega_0} = 0$이고, 따라서 $\mathbb{C}^n$은 Kähler manifold이다. Kähler potential은 $\varphi = \frac{1}{2}\lvert z \rvert^2 = \frac{1}{2}\sum_j z_j\bar{z}_j$로, $\partial^2\varphi/\partial z_j\partial\bar{z}_k = \frac{1}{2}\delta_{jk}$를 주어 $\omega_0 = i\partial\bar{\partial}\varphi$를 확인한다. 또 $\omega_0$는 정확히 $\mathbb{R}^{2n}$의 표준 symplectic form이다 ([\[사교기하학\] §사교다양체, ⁋정의 1](/ko/math/symplectic_geometry/symplectic_manifold#def1){: data-lid="dc9fy" }).
:::

다음으로 lattice quotient에서 평탄한 콤팩트 예시가 나온다.

::: 예시 7 (복소토러스)
Lattice $\Lambda \subseteq \mathbb{C}^n$에 의한 복소토러스 $T = \mathbb{C}^n/\Lambda$는 Kähler manifold이다 ([§복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="2on87" }). $\mathbb{C}^n$의 표준 Kähler 형식 $\omega_0 = \frac{i}{2}\sum \dd{z_j} \wedge \dd{\bar{z}_j}$가 평행이동 $z \mapsto z + \lambda$에 대해 불변이므로 (계수가 상수이고 $\dd{z_j}$가 평행이동 불변), $\omega_0$는 quotient $T$ 위의 잘 정의된 $2$-형식으로 내려가고, 상수계수라 여전히 닫힌형식이다. 따라서 모든 복소토러스는 평탄한 Kähler 계량을 가진다. 차원 $1$에서는 이것이 타원곡선의 평탄 계량이고, 높은 차원에서는 복소토러스가 사영적이지 않을 수 있음에도 ([§복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="x1cnt" }) Kähler 계량은 언제나 존재한다. 곧 Kähler는 사영성보다 약한 조건이다.
:::

가장 중요한 콤팩트 예시는 Fubini–Study metric을 갖춘 complex projective space이다.

::: 예시 8 ($\mathbb{CP}^n$의 Fubini–Study metric)
Complex projective space $\mathbb{CP}^n$에 다음과 같이 Kähler 형식을 준다 ([§복소다양체, ⁋예시 6](/ko/math/complex_geometry/complex_manifolds#ex6){: data-lid="b13yi" }). 표준 열린집합 $U_i = \{z_i \neq 0\}$ 위에서 국소 함수

$$
\varphi_i = \log\frac{\lVert z \rVert^2}{\lvert z_i\rvert^2} = \log\Big( 1+\sum_{j\neq i} \lvert w_j \rvert^2 \Big)
$$

를 두자. 여기서 $z = (z_0, \ldots, z_n)$는 homogeneous coordinates이고 $\lVert z\rVert^2=\sum_{j=0}^n\lvert z_j\rvert^2$이며, $w_j = z_j/z_i$는 $U_i$ 위의 inhomogeneous coordinates이다. 이때 각각의 $U_i$ 위에서

$$
\omega_{\mathrm{FS}} = \frac{i}{2\pi} \partial\bar{\partial} \varphi_i
$$

로 정의되는 $2$-형식을 *Fubini–Study form<sub>Fubini–Study 형식</sub>*이라 한다. 이는 $\mathbb{CP}^n$ 전체에서 잘 정의된 Kähler 형식이며, 그 계량 $g_{\mathrm{FS}}$를 *Fubini–Study metric<sub>Fubini–Study 계량</sub>*이라 한다.
:::

이 정의의 정당성을 차례로 확인한다. 먼저 $U_i\cap U_j$ 위에서 $\varphi_i$와 $\varphi_j$가 같은 형식을 주는 것을 본다. $\lambda=z_j/z_i$는 $U_i\cap U_j$ 위의 영점 없는 holomorphic function이고 $\varphi_i-\varphi_j=\log\lvert\lambda\rvert^2$이므로, 국소적으로 $\log\lambda$의 branch를 택하면 $\varphi_i-\varphi_j=\log\lambda+\overline{\log\lambda}$이다. $\log\lambda$는 holomorphic이므로 $\bar{\partial}\log\lambda=0$이고 $\partial\overline{\log\lambda}=0$이며, $\partial\bar{\partial}=-\bar{\partial}\partial$이므로 $\partial\bar{\partial}\varphi_i=\partial\bar{\partial}\varphi_j$이다. 다음으로 $\dd{\omega_{\mathrm{FS}}} = 0$은 [정리 5](#thm5){: data-lid="n7pro" }의 조건 (4)에서 즉시 따라온다. $\omega_{\mathrm{FS}}$가 국소적으로 $\frac{1}{2\pi}i\partial\bar{\partial}\varphi_i$ 꼴이므로 Kähler 형식이다. 양의 정부호성, 곧 대응 계량 $g_{\mathrm{FS}}$가 Riemannian metric이 됨은 $U_i$의 inhomogeneous coordinates에서

$$
g_{j\bar{k}} = \frac{1}{\pi}\frac{\partial^2}{\partial w_j \partial\bar{w}_k}\log\Big(1 + \textstyle\sum_l \lvert w_l\rvert^2\Big) = \frac{1}{\pi} \frac{(1 + \lvert w\rvert^2)\delta_{jk} - \bar{w}_j w_k}{(1 + \lvert w\rvert^2)^2}
$$

가 각 점에서 양의 정부호 Hermitian 행렬임을 직접 계산해 확인된다 (Cauchy–Schwarz 부등식이 정부호성을 준다). 마지막으로 $\omega_{\mathrm{FS}}$는 사영변환 $\mathrm{PU}(n+1)$의 작용에 불변이다. $A\in U(n+1)$은 $\lVert z\rVert^2$를 보존하므로 $A$에 의한 $\varphi_i$의 pullback은 $\log(\lVert z\rVert^2/\lvert (Az)_i\rvert^2)$이고, 이것과 $\varphi_j$의 차이는 영점 없는 holomorphic function $z_j/(Az)_i$의 절댓값의 제곱의 로그이므로 위와 같은 계산에 의하여 $\partial\bar{\partial}$를 취하면 같은 형식을 준다. 따라서 $\omega_{\mathrm{FS}}$가 불변이다. 이 균질성 덕분에 $\mathbb{CP}^n$은 한 점에서의 값으로 전부 결정되는 등질 Kähler manifold가 된다.

Fubini–Study metric의 normalization 상수 $1/2\pi$는 Kähler 류가 정수 cohomology class가 되도록 맞춘 것이다. $\mathbb{CP}^1$의 경우 $\int_{\mathbb{CP}^1}\omega_{\mathrm{FS}} = 1$이 되어 $[\omega_{\mathrm{FS}}]$가 $H^2(\mathbb{CP}^n, \mathbb{Z})$의 generator가 된다. 이 정수성이 Fubini–Study metric을 사영매장과 잇는 다리이다.

복소사영공간이 Kähler라는 사실은 곧바로 그 부분다양체로 전파된다.

::: 명제 9
Kähler manifold $(X, J, g)$의 복소 부분다양체 $Y \subseteq X$는 유도 계량에 대해 다시 Kähler manifold이다. 특히 smooth projective variety는 모두 Kähler manifold이다 ([\[대수다양체\] §사영다양체, ⁋정의 3](/ko/math/algebraic_varieties/projective_varieties#def3){: data-lid="ywgs0" }).
:::

::: 증명
$\iota : Y \hookrightarrow X$를 포함사상이라 하자. $Y$가 복소 부분다양체이므로 그 복소구조 $J_Y$는 $J$의 restriction이고, $Y$ 위의 유도 계량 $g_Y = \iota^\ast g$는 $g$가 $J$-불변이므로 $J_Y$-불변이다. 곧 $g_Y$는 $Y$ 위의 Hermitian metric이다. $Y$의 기본형식 $\omega_Y$는 $\omega_Y(U, V) = g_Y(J_Y U, V) = g(JU, V) = \omega(U, V)$ ($U, V \in TY$)이므로, $\omega_Y = \iota^\ast\omega$, 곧 $X$의 Kähler 형식의 pullback이다. Exterior derivative는 pullback과 교환하므로

$$
\dd{\omega_Y} = \dd{(\iota^\ast\omega)} = \iota^\ast(\dd{\omega}) = \iota^\ast 0 = 0
$$

이다. 따라서 $\omega_Y$는 닫힌형식이고 $Y$는 Kähler manifold이다.

특히 smooth projective variety $Y \subseteq \mathbb{CP}^n$은 [예시 8](#ex8){: data-lid="xpvsb" }의 Kähler manifold $\mathbb{CP}^n$의 복소 부분다양체이므로, 위 논법에 의해 유도된 Fubini–Study metric에 대해 Kähler manifold이다.
:::

이 명제는 Kähler manifold의 세계가 얼마나 넓은지를 보여준다. 사영대수기하의 모든 smooth object, 곧 곡선·곡면·고차원 projective variety가 자동으로 Kähler 구조를 가지므로, Kähler 기하는 smooth projective variety의 기하 전체를 포괄하는 해석적 틀이 된다. 동시에 [예시 7](#ex7){: data-lid="p1csg" }의 비사영적 복소토러스가 보여주듯 Kähler는 사영보다 진정으로 넓어, 대수기하 바깥의 콤팩트 complex manifold까지 담는다.

## 사교구조와 위상적 귀결

Kähler 형식 $\omega$는 닫힌 $2$-형식이면서 동시에 각 점에서 nondegenerate하다. 이 두 성질이 Kähler manifold를 symplectic manifold로 만든다.

::: 명제 10
Kähler manifold $(X, J, g)$의 Kähler 형식 $\omega$는 symplectic form이다. 곧 $(X, \omega)$는 symplectic manifold이다. 더 나아가 $\omega^n / n!$은 $X$의 리만 부피형식과 일치하며, 따라서 $\omega^n$은 어디서도 소멸하지 않는다 ($n = \dim_{\mathbb{C}} X$).
:::

::: 증명
Symplectic form이려면 $\omega$가 닫혀 있고 각 점에서 비퇴화여야 한다 ([\[사교기하학\] §사교다양체, ⁋정의 1](/ko/math/symplectic_geometry/symplectic_manifold#def1){: data-lid="atsy5" }). 닫힘은 Kähler 조건 그 자체이다. 비퇴화는 점별 계산이다. 점 $p$에서 normal coordinate ([정리 5](#thm5){: data-lid="kefyp" }의 (3))를 택하면 $\omega_p = \frac{i}{2}\sum_j \dd{z_j} \wedge \dd{\bar{z}_j} = \sum_j \dd{x_j} \wedge \dd{y_j}$로 표준 symplectic form과 일치하고, 이는 nondegenerate하다. Normal coordinate를 쓰지 않더라도, $\omega_p(X, Y) = g_p(JX, Y)$에서 $g_p$가 양의 정부호이고 $J$가 가역이므로, $\omega_p(X, \cdot) = 0$이면 $g_p(JX, \cdot) = 0$, 곧 $JX = 0$, 곧 $X = 0$이다. 따라서 $\omega_p$는 nondegenerate하다.

부피형식과의 일치를 본다. 점 $p$의 normal coordinate $z_j = x_j + iy_j$에서 $\omega_p = \sum_j \dd{x_j} \wedge \dd{y_j}$이므로

$$
\frac{\omega_p^n}{n!} = \frac{1}{n!}\Big(\sum_j \dd{x_j} \wedge \dd{y_j}\Big)^n = \dd{x_1} \wedge \dd{y_1} \wedge \cdots \wedge \dd{x_n} \wedge \dd{y_n}
$$

이다 (서로 다른 $j$의 $\dd{x_j} \wedge \dd{y_j}$들이 교환하고 같은 인자의 제곱이 소멸하므로, $n$제곱의 전개에서 모든 인자를 한 번씩 쓴 항만 $n!$개 살아남는다). 한편 $g_p$가 normal coordinate에서 표준 유클리드 계량 $\sum_j(\dd{x_j}^2 + \dd{y_j}^2)$과 일치하므로 그 리만 부피형식도 $\dd{x_1} \wedge \dd{y_1} \wedge \cdots \wedge \dd{x_n} \wedge \dd{y_n}$이다. 둘이 같으므로 $\omega^n/n!$은 부피형식이고, 부피형식은 어디서도 소멸하지 않으므로 $\omega^n$도 그러하다.
:::

이로써 Kähler manifold는 복소·리만·사교의 세 구조를 한 몸에 갖춘 대상이 된다. 다만 역방향, 곧 symplectic manifold가 언제나 Kähler manifold인 것은 아니다. 사교 조건은 비퇴화 닫힌 $2$-형식만 요구하며 양립하는 복소구조나 그 적분가능성을 보장하지 않으므로, Kähler 계량을 갖지 않는 콤팩트 symplectic manifold가 존재한다. 가령 정수 성분의 Heisenberg group $\operatorname{Heis}(\mathbb{Z})$에 대하여 $4$차원 nilpotent Lie group $\operatorname{Heis}(\mathbb{R})\times\mathbb{R}$를 lattice $\operatorname{Heis}(\mathbb{Z})\times\mathbb{Z}$로 나눈 *Kodaira–Thurston manifold*를 생각하자. $\operatorname{Heis}(\mathbb{R})$의 좌표 $x,y,z$와 $\mathbb{R}$의 좌표 $t$에 대하여 $\dd{x}$, $\dd{y}$, $\theta=\dd{z}-x\dd{y}$, $\dd{t}$는 lattice의 작용에 불변이고 각 점에서 cotangent space의 기저이다. $\dd{\theta}=-\dd{x}\wedge\dd{y}$이므로 $\dd{x}\wedge\theta+\dd{y}\wedge\dd{t}$는 닫혀 있고, nondegenerate이므로 symplectic form이다. 한편 그 fundamental group $\operatorname{Heis}(\mathbb{Z})\times\mathbb{Z}$의 abelianization이 $\mathbb{Z}^3$이므로 $b_1=3$인데, [§Hodge 이론, ⁋따름정리 10](/ko/math/complex_geometry/hodge_theory#cor10){: data-lid="5ha4g" }에서 보듯 콤팩트 Kähler manifold의 $b_1$은 짝수이므로 이는 Kähler 계량을 갖지 않는다. 곧 "Kähler ⟹ symplectic"은 성립하지만 그 역은 거짓이다.

콤팩트성을 더하면 $\omega^n$의 비소멸이 cohomology에 위상적 흔적을 남긴다.

::: 명제 11
$X$가 콤팩트 connected Kähler manifold이고 $n = \dim_{\mathbb{C}} X$이면, 모든 $1 \leq k \leq n$에 대하여 cohomology class $[\omega^k] \in H^{2k}(X, \mathbb{R})$는 $0$이 아니다. 특히 Betti 수에 대해 $b_{2k}(X) \geq 1$이고, 따라서 $b_2(X) \geq 1$이다.
:::

::: 증명
$\omega$가 닫혀 있으므로 $\omega^k$도 닫혀 있고 ($\dd{(\omega^k)} = k\dd{\omega} \wedge \omega^{k-1} = 0$) cohomology class $[\omega^k] \in H^{2k}(X, \mathbb{R})$를 정의한다. 이 류가 $0$이 아님을 보이기 위해, 그 거듭제곱을 끝까지 올린 $[\omega^n]$을 적분한다. [명제 10](#prop10){: data-lid="ya8f3" }에 의해 $\omega^n/n!$은 부피형식이므로 $\omega^n$은 양의 부피형식의 양의 상수배이고, $X$가 콤팩트이므로

$$
\int_X \omega^n = n! \int_X \frac{\omega^n}{n!} = n! \cdot \mathrm{vol}(X) > 0
$$

이다. 만약 어떤 $k$에 대해 $[\omega^k] = 0$, 곧 $\omega^k = \dd{\eta}$인 $\eta$가 존재한다면, $\omega^n = \omega^k \wedge \omega^{n-k} = \dd{\eta} \wedge \omega^{n-k} = \dd{(\eta \wedge \omega^{n-k})}$ ($\omega^{n-k}$가 닫혀 있으므로) 로 $\omega^n$이 완전형식이 된다. 그러면 Stokes 정리에 의해 boundary 없는 콤팩트 $X$에서 $\int_X \omega^n = \int_X \dd{(\eta \wedge \omega^{n-k})} = 0$이 되어 위 부등식 $\int_X\omega^n > 0$과 모순이다. 따라서 모든 $1 \leq k \leq n$에 대해 $[\omega^k] \neq 0$이다.

$[\omega^k] \neq 0$이면 $H^{2k}(X, \mathbb{R}) \neq 0$이므로 $b_{2k}(X) = \dim_{\mathbb{R}} H^{2k}(X, \mathbb{R}) \geq 1$이다. $k = 1$로 두면 $b_2(X) \geq 1$이다.
:::

이 명제는 콤팩트 Kähler manifold에 대한 가장 기본적이고 강력한 위상적 장애를 준다. $b_2 = 0$인 콤팩트 complex manifold는 결코 Kähler 계량을 가질 수 없으며, 더 일반적으로 짝수 degree Betti 수가 모두 양수여야 한다는 제약이 따른다. 가령 $\mathbb{C}^2\setminus\{0\}$을 $z\mapsto 2z$가 생성하는 group $\mathbb{Z}$의 작용으로 나눈 *Hopf 곡면*을 생각하자. 이 작용은 holomorphic이고, 각 점은 $\mathbb{Z}$의 $0$이 아닌 원소로 옮긴 것들과 만나지 않는 근방을 가지므로 quotient space는 complex manifold이다. $z\mapsto(\log_2\lvert z\rvert,z/\lvert z\rvert)$가 이 quotient space와 $S^1\times S^3$ 사이의 diffeomorphism을 주므로 Hopf 곡면은 콤팩트하고 $b_2 = 0$이며, 따라서 Kähler 계량을 전혀 갖지 못한다.

{% diagram Math/Complex_Geometry/Kahler_Manifolds-1.svg width="38.19em" alt="콤팩트 manifold의 부류: complex와 symplectic의 교집합 안에 Kähler, 그 안에 projective가 있고, Kodaira–Thurston manifold는 교집합 안 Kähler 바깥에, Hopf 곡면 S^1×S^3은 complex에만 놓인다" %}

짝수 degree뿐 아니라 홀수 degree Betti 수에 대해서도 콤팩트 Kähler manifold는 강한 제약을 받으며, 그 정밀한 형태는 계량과 cohomology를 잇는 별도의 이론에서 드러난다.

## Kähler 항등식

Kähler 조건 (2) $\nabla J = 0$, 곧 복소구조가 계량과 미분 수준까지 양립한다는 사실은, $\partial$·$\bar{\partial}$와 그 형식 수반작용소들이 만족하는 일련의 교환관계를 낳는다. 이를 Kähler 항등식이라 하며, 콤팩트 Kähler manifold의 해석적 이론 전체가 여기서 출발한다. 먼저 관여하는 작용소들을 정리한다. Hermitian metric은 각 형식 공간 $\Omega^{p,q}$에 점별 Hermitian 내적 $\langle\alpha,\beta\rangle_x$를 주고, 이로부터 *Hodge star* $\ast:\Omega^{p,q}(X)\rightarrow\Omega^{n-q,n-p}(X)$가 모든 $\alpha,\beta\in\Omega^{p,q}(X)$에 대하여 식 $\alpha\wedge\ast\bar{\beta}=\langle\alpha,\beta\rangle_x\mathrm{vol}$을 만족하는 $\mathbb{C}$-선형 작용소로 정해진다. 이는 [§Hodge 이론, ⁋정의 1](/ko/math/complex_geometry/hodge_theory#def1){: data-lid="ovi5o" }에서 자세히 다룬다. 둘 중 하나가 compact support를 갖는 두 형식에 대하여 점별 내적을 적분하면 $L^2$-내적 $\langle\alpha, \beta\rangle = \int_X \alpha \wedge \ast\bar{\beta}$를 얻는다. $\partial$와 $\bar{\partial}$의 형식 수반작용소 $\partial^\ast$와 $\bar{\partial}^\ast$는 compact support를 갖는 모든 $\alpha$에 대하여 $\langle\partial\alpha, \beta\rangle = \langle\alpha, \partial^\ast\beta\rangle$와 $\langle\bar{\partial}\alpha, \beta\rangle = \langle\alpha, \bar{\partial}^\ast\beta\rangle$를 만족하는 미분작용소이다. Stokes 정리에 의해 이들은 국소적인 식 $\partial^\ast = -\ast\bar{\partial}\ast$, $\bar{\partial}^\ast = -\ast\partial\ast$로 주어지므로, $X$가 콤팩트하지 않아도 정의된다. 또 Kähler 형식과의 wedge 곱 $L : \alpha \mapsto \omega \wedge \alpha$와 그 수반작용소 $\Lambda = L^\ast$ (*contraction*)를 둔다.

::: 정리 12 (Kähler 항등식)
$(X, J, g)$가 Kähler manifold이면, $\Omega^{p,q}(X)$ 위에서 다음 교환관계가 성립한다.

$$
[\Lambda, \bar{\partial}] = -i \partial^\ast, \qquad [\Lambda, \partial] = i \bar{\partial}^\ast.
$$

여기서 $[A, B] = AB - BA$이다.
:::

::: 증명
핵심은 두 항등식이 평탄한 $\mathbb{C}^n$의 표준 Kähler 구조에서 성립함을 보이고, 그 다음 일반 Kähler manifold로 옮기는 것이다.

$X = \mathbb{C}^n$에 [예시 6](#ex6){: data-lid="l40qb" }의 표준 계량을 주자. $\dd{z_j}$와 $\dd{\bar{z}_j}$를 왼쪽에 wedge하는 작용소를 각각 $e_j$, $\bar{e}_j$라 하고, 점별 내적에 대한 이들의 수반작용소를 $i_j$, $\bar{i}_j$라 하자. $\lvert\dd{z_j}\rvert^2=\lvert\dd{\bar{z}_j}\rvert^2=2$이고 서로 다른 $\dd{z_j}$, $\dd{\bar{z}_k}$들은 직교하므로, $i_j$는 $\dd{z_j}\wedge\beta$를 $2\beta$로 보내고 $\dd{z_j}$를 포함하지 않는 형식을 $0$으로 보낸다. $\bar{i}_j$도 마찬가지이다. 따라서 $AB+BA$를 $\{A,B\}$로 적으면

$$
\{i_j,e_k\}=\{\bar{i}_j,\bar{e}_k\}=2\delta_{jk}
$$

이고, 네 종류의 작용소들 사이의 다른 모든 $\{-,-\}$는 $0$이다. 계수를 $z_k$와 $\bar{z}_k$로 미분하는 작용소를 $\partial_k$, $\bar{\partial}_k$라 하면 이들은 위의 작용소들과 교환하고, 부분적분에 의하여 $\bar{\partial}_k$는 $-\partial_k$의 형식 수반작용소이다. 그러므로

$$
L=\frac{i}{2}\sum_je_j\bar{e}_j,\qquad \Lambda=-\frac{i}{2}\sum_j\bar{i}_ji_j,\qquad \bar{\partial}=\sum_k\bar{\partial}_k\bar{e}_k,\qquad \partial^\ast=-\sum_k\bar{\partial}_ki_k
$$

이다. $i_j$와 $\bar{e}_k$가 반가환하므로

$$
[\bar{i}_ji_j,\bar{e}_k]=\bar{i}_ji_j\bar{e}_k-\bar{e}_k\bar{i}_ji_j=-(\bar{i}_j\bar{e}_k+\bar{e}_k\bar{i}_j)i_j=-2\delta_{jk}i_j
$$

이고, 따라서

$$
[\Lambda,\bar{\partial}]=-\frac{i}{2}\sum_{j,k}\bar{\partial}_k[\bar{i}_ji_j,\bar{e}_k]=i\sum_k\bar{\partial}_ki_k=-i\partial^\ast
$$

이다. $\Lambda$는 real form을 real form으로 보내므로 양변의 켤레를 취하면 $[\Lambda,\partial]=i\bar{\partial}^\ast$를 얻는다.

일반 Kähler manifold에서는 [정리 5](#thm5){: data-lid="gaw5o" }의 조건 (3)을 쓴다. 임의의 점 $p$에서 normal coordinate를 택하고, 이 좌표에서 표준 계량이 주는 작용소들에 아래첨자 $0$을 붙이자. 계량의 성분은 $p$를 원점으로 할 때 표준 계량의 성분과 $O(\lvert z\rvert^2)$만큼 차이 나고, $\Lambda$와 $\ast$의 계수는 계량의 성분들의 smooth function이므로 $\Lambda=\Lambda_0+O(\lvert z\rvert^2)$, $\ast=\ast_0+O(\lvert z\rvert^2)$이다. $\partial$와 $\bar{\partial}$는 계량에 의존하지 않는다. 임의의 형식 $\alpha$에 대하여 $\Lambda\bar{\partial}\alpha-\bar{\partial}\Lambda\alpha$와 $\partial^\ast\alpha=-\ast\bar{\partial}\ast\alpha$에는 $\Lambda$와 $\ast$의 계수의 미분이 많아야 한 번 나타나고, $O(\lvert z\rvert^2)$인 항은 한 번 미분하여도 $p$에서 $0$이다. 따라서 $p$에서 $[\Lambda,\bar{\partial}]\alpha=[\Lambda_0,\bar{\partial}]\alpha$이고 $\partial^\ast\alpha=\partial_0^\ast\alpha$이므로, 첫째 항등식은 평탄한 경우로부터 $p$에서 성립한다. 둘째 항등식도 같다. $p$가 임의였으므로 두 항등식이 $X$ 전체에서 성립한다.
:::

이 항등식들은 표면상 작은 교환관계이지만, 그 귀결은 콤팩트 Kähler manifold의 cohomology 구조 전체를 규정한다. $\partial$·$\bar{\partial}$·$d$에 딸린 Laplace 작용소들이 Kähler 항등식을 통해 서로 상수배로 묶이며, 이로부터 조화형식의 차수분해와 Hodge 수의 대칭이 따라온다. 곧 [§돌보 코호몰로지, ⁋정의 4](/ko/math/complex_geometry/dolbeault_cohomology#def4){: data-lid="q0x73" }의 Dolbeault cohomology가 콤팩트 Kähler manifold에서 de Rham cohomology를 차수별로 쪼개는 분해를 낳는다. 이 분해와 그것이 콤팩트 Kähler manifold의 위상에 부과하는 제약은 별도의 이론을 이룬다. 여기서는 Kähler 조건이 그러한 해석적 강성의 출발점인 교환관계를 어떻게 보장하는지를 확인하는 데서 멈춘다.

---

**참고문헌**

**[Huybrechts]** D. Huybrechts, *Complex Geometry: An Introduction*, Springer, 2005.  
**[Griffiths–Harris]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Moroianu]** A. Moroianu, *Lectures on Kähler Geometry*, Cambridge University Press, 2007.  
**[Wells]** R. O. Wells, *Differential Analysis on Complex Manifolds*, 3rd ed., Springer, 2008.  
**[Ballmann]** W. Ballmann, *Lectures on Kähler Manifolds*, European Mathematical Society, 2006.
