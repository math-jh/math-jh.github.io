---
title: "돌보 코호몰로지"
description: "복소다양체 위에서 Dolbeault cohomology를 정의하고 Dolbeault 정리를 증명한다. 콤팩트 Riemann surface의 Hodge 수를 예시로 계산한다."
excerpt: "Dolbeault–Grothendieck 보조정리와 Dolbeault 정리"

categories: [Math / Complex Geometry]
permalink: /ko/math/complex_geometry/dolbeault_cohomology
sidebar:
    nav: "complex_geometry-ko"

date: 2026-06-22
weight: 3

published: false
---

거의 복소구조의 언어로 복소화 differential form이 차수별로 $(p,q)$-형식으로 갈라짐을 보았다 ([§거의 복소구조, ⁋명제 7](/ko/math/complex_geometry/almost_complex_structures#prop7){: data-lid="4kkac" }). 그러나 이 분해는 형식 자체의 정적인 분류일 뿐, 그 위에서 작동하는 미분연산자 $d$가 이 분해와 어떻게 어울리는지는 아직 묻지 않았다. Smooth manifold에서 $d$와 그로부터 얻는 de Rham cohomology가 위상을 읽어냈듯이 ([\[미분다양체\] §미분형식, ⁋정리 2](/ko/math/manifolds/differential_forms#thm2){: data-lid="p8qhe" }), complex manifold에서는 $d$가 $(p,q)$-분해와 맞물려 두 연산자 $\partial$와 $\bar{\partial}$로 갈라지고, 그중 $\bar{\partial}$가 holomorphicity를 측정하는 복합체를 만든다.

이 글의 목표는 적분가능한 거의 복소구조, 곧 complex manifold 위에서 $d = \partial + \bar{\partial}$ 분해를 세우고, $\bar{\partial}$로부터 Dolbeault cohomology $H^{p,q}_{\bar{\partial}}(X)$를 정의하며, 그것이 holomorphic $p$-형식의 sheaf $\Omega^p$의 sheaf cohomology $H^q(X, \Omega^p)$와 일치한다는 Dolbeault 정리를 증명하는 것이다. 핵심 도구는 폴리디스크에서 $\bar{\partial}$-closed 형식이 항상 $\bar{\partial}$-완전하다는 $\bar{\partial}$-Poincaré 보조정리이며, 이것이 Dolbeault 복합체를 holomorphic form sheaf의 fine resolution으로 바꿔준다.

## $\partial$와 $\bar{\partial}$ 연산자

Complex manifold $X$ 위에서 exterior derivative $d$는 복소화 형식에도 $\mathbb{C}$-선형으로 확장된다. 국소 holomorphic coordinate $z_1, \ldots, z_n$에서 $(p,q)$-형식은

$$
\omega = \sum_{\lvert I \rvert = p, \lvert J \rvert = q} f_{IJ}\dd{z_I} \wedge \dd{\bar{z}_J}, \qquad
\dd{z_I} = \dd{z_{i_1}} \wedge \cdots \wedge \dd{z_{i_p}}, \quad \dd{\bar{z}_J} = \dd{\bar{z}_{j_1}} \wedge \cdots \wedge \dd{\bar{z}_{j_q}}
$$

로 적힌다. 여기서 $\dd{z_I}$와 $\dd{\bar{z}_J}$는 상수계수 closed 형식이므로 ($\dd{(\dd{z_j})} = \dd{(\dd{\bar{z}_j})} = 0$), $\dd{\omega}$는 계수 $f_{IJ}$의 exterior derivative에서만 나온다. 그런데 함수의 exterior derivative는

$$
\dd{f_{IJ}} = \sum_{k} \frac{\partial f_{IJ}}{\partial z_k}\dd{z_k} + \sum_{k} \frac{\partial f_{IJ}}{\partial \bar{z}_k}\dd{\bar{z}_k}
$$

로 $(1,0)$-부분과 $(0,1)$-부분으로 자연히 갈라진다. 앞항을 wedge하면 형식의 degree가 $(p+1,q)$로, 뒷항을 wedge하면 $(p,q+1)$로 올라간다. 이 갈림이 $\partial$와 $\bar{\partial}$의 정의를 준다.

::: 정의 1
Complex manifold $X$ 위의 $(p,q)$-형식 $\omega = \sum_{I,J} f_{IJ}\dd{z_I} \wedge \dd{\bar{z}_J}$에 대하여 *del 연산자<sub>del operator</sub>* $\partial$와 *del-bar 연산자<sub>del-bar operator</sub>* $\bar{\partial}$를 국소좌표에서

$$
\partial \omega = \sum_{I,J} \sum_{k} \frac{\partial f_{IJ}}{\partial z_k}\dd{z_k} \wedge \dd{z_I} \wedge \dd{\bar{z}_J}, \qquad
\bar{\partial} \omega = \sum_{I,J} \sum_{k} \frac{\partial f_{IJ}}{\partial \bar{z}_k}\dd{\bar{z}_k} \wedge \dd{z_I} \wedge \dd{\bar{z}_J}
$$

으로 정의한다. 그러면 $\partial : \Omega^{p,q}(X) \rightarrow \Omega^{p+1,q}(X)$이고 $\bar{\partial} : \Omega^{p,q}(X) \rightarrow \Omega^{p,q+1}(X)$이다.
:::

위 정의는 좌표 표현으로 주어졌지만 좌표에 무관하게 잘 정의된다. 이를 보는 가장 깔끔한 방법은 $\partial$와 $\bar{\partial}$를 exterior derivative $d$의 성분으로 규정하는 것이다. $(p,q)$-형식에 $d$를 작용시키면 그 값은 $(p+1,q)$-형식과 $(p,q+1)$-형식의 합이며, $\partial \omega$와 $\bar{\partial} \omega$는 각각 그 두 성분이다. $d$가 좌표 무관이고 $(p,q)$-분해가 좌표 무관이므로 ([§거의 복소구조, ⁋명제 7](/ko/math/complex_geometry/almost_complex_structures#prop7){: data-lid="8vruk" }), 두 성분으로 추출한 $\partial$와 $\bar{\partial}$도 좌표에 무관하다. 다음 명제가 이 관점을 정식화한다.

::: 명제 2
Complex manifold $X$ 위에서 exterior derivative는 $\Omega^{p,q}(X)$ 위에서

$$
d = \partial + \bar{\partial}
$$

로 분해된다. 곧 임의의 $(p,q)$-형식 $\omega$에 대하여 $\dd{\omega}$의 $(p+1,q)$-성분은 $\partial\omega$, $(p,q+1)$-성분은 $\bar{\partial}\omega$이며, 다른 degree의 성분은 없다.
:::

::: 증명
$X$가 complex manifold이므로 그 표준 거의 복소구조는 적분가능하고 ([§거의 복소구조, ⁋정리 12](/ko/math/complex_geometry/almost_complex_structures#thm12){: data-lid="tfila" }), 따라서 $\dd{(\Omega^{1,0})} \subseteq \Omega^{2,0} \oplus \Omega^{1,1}$이 성립한다 ([§거의 복소구조, ⁋명제 11](/ko/math/complex_geometry/almost_complex_structures#prop11){: data-lid="wirg3" }의 동치조건 (3)). 켤레를 취하면 $\dd{(\Omega^{0,1})} \subseteq \Omega^{1,1} \oplus \Omega^{0,2}$도 성립한다.

이제 국소좌표에서 $\omega = \sum_{I,J} f_{IJ}\dd{z_I} \wedge \dd{\bar{z}_J}$를 미분하자. $d$는 antiderivation이고 $\dd{z_j}, \dd{\bar{z}_j}$가 닫혀 있으므로

$$
\dd{\omega} = \sum_{I,J} \dd{f_{IJ}} \wedge \dd{z_I} \wedge \dd{\bar{z}_J}
$$

이다. 함수 $f_{IJ}$에 대하여 $\dd{f_{IJ}} = \partial f_{IJ} + \bar{\partial} f_{IJ}$이고, 여기서 $\partial f_{IJ} = \sum_k (\partial f_{IJ}/\partial z_k)\dd{z_k}$는 $(1,0)$-형식, $\bar{\partial} f_{IJ} = \sum_k (\partial f_{IJ}/\partial \bar{z}_k)\dd{\bar{z}_k}$는 $(0,1)$-형식이다. 위 표현에서 $\dd{z_I} \wedge d\bar{z}_J$가 degree $(p,q)$이므로, $\partial f_{IJ}$를 wedge한 항은 정확히 $(p+1,q)$-형식이고 이들의 합이 [정의 1](#def1){: data-lid="ajcq6" }의 $\partial\omega$이다. 마찬가지로 $\bar{\partial} f_{IJ}$를 wedge한 항은 $(p,q+1)$-형식이고 그 합이 $\bar{\partial}\omega$이다. 다른 degree의 항은 나타나지 않으므로 $\dd{\omega} = \partial\omega + \bar{\partial}\omega$이고 분해가 차수별로 성립한다.
:::

이 분해는 본질적으로 $X$의 적분가능성에 의존한다. 적분가능하지 않은 거의 complex manifold에서는 $d$가 $(p,q)$-형식을 네 개의 degree $(p+2,q-1), (p+1,q), (p,q+1), (p-1,q+2)$로 흩뜨려 $d = \mu + \partial + \bar{\partial} + \bar{\mu}$ 꼴이 되며, 두 여분의 항 $\mu, \bar{\mu}$가 정확히 Nijenhuis tensor를 담는다. Complex manifold에서는 이 여분 항이 소멸하여 깔끔한 두 항 분해가 살아남고, 비로소 $\bar{\partial}$만으로 닫힌 복합체를 세울 수 있다.

## $\partial$와 $\bar{\partial}$의 멱영성

$d = \partial + \bar{\partial}$ 분해에 $d^2 = 0$을 대입하면 세 항이 차수별로 갈라져 각각 소멸해야 한다. 이것이 Dolbeault 복합체의 토대이다.

::: 명제 3
Complex manifold $X$ 위에서 다음이 성립한다.

$$
\partial^2 = 0, \qquad \bar{\partial}^2 = 0, \qquad \partial \bar{\partial} + \bar{\partial} \partial = 0.
$$
:::

::: 증명
Exterior derivative는 $d^2 = 0$을 만족한다 ([\[미분다양체\] §미분형식, ⁋정리 2](/ko/math/manifolds/differential_forms#thm2){: data-lid="n1mqc" }). [명제 2](#prop2){: data-lid="lv2fa" }에 의해 $(p,q)$-형식 $\omega$에 대하여 $d = \partial + \bar{\partial}$이므로

$$
0 = d^2 \omega = (\partial + \bar{\partial})(\partial + \bar{\partial})\omega = \partial^2 \omega + (\partial\bar{\partial} + \bar{\partial}\partial)\omega + \bar{\partial}^2 \omega
$$

이다. 우변의 세 항은 각각 degree $(p+2,q)$, $(p+1,q+1)$, $(p,q+2)$의 형식이다. 서로 다른 degree의 형식들의 합이 $0$이 되려면 각 degree의 성분이 따로 $0$이어야 하므로 ([명제 2](#prop2){: data-lid="scdvs" }와 같은 $(p,q)$-분해의 직합성에 의해),

$$
\partial^2 \omega = 0, \qquad (\partial\bar{\partial} + \bar{\partial}\partial)\omega = 0, \qquad \bar{\partial}^2 \omega = 0
$$

이 모든 $\omega$에 대해 성립한다. 따라서 $\partial^2 = 0$, $\bar{\partial}^2 = 0$, $\partial\bar{\partial} + \bar{\partial}\partial = 0$이다.
:::

세 항등식 중 $\bar{\partial}^2 = 0$이 우리에게 직접 쓰이는 것으로, 이것이 $\bar{\partial}$를 미분으로 갖는 복합체를 가능하게 한다. 관계식 $\partial\bar{\partial} = -\bar{\partial}\partial$는 두 연산자가 반가환함을, 곧 $(p,q)$-형식의 lattice 위에서 $\partial$(가로 방향)와 $\bar{\partial}$(세로 방향)가 만드는 사각형이 부호를 바꿔 닫힘을 뜻한다. 아래 그림은 이 이중복합체(double complex) 구조의 한 조각을 보여준다.

{% diagram Math/Complex_Geometry/Dolbeault_Cohomology-1.svg width="13.56em" alt="Dolbeault 이중복합체의 (p,q) 격자 한 조각: 가로 del, 세로 del-bar 화살표와 반가환 사각형" %}

각 $p$를 고정하고 $q$만 변화시키면, 세로 방향 arrow들만 모아 $\bar{\partial}^2 = 0$인 복합체를 얻는다. 이것이 Dolbeault 복합체이다.

## 돌보 코호몰로지

고정된 $p$에 대하여 $\bar{\partial}$는 $\Omega^{p,q}$들을 $q$에 대해 한 칸씩 밀어 올리며 $\bar{\partial}^2 = 0$을 만족하므로, 이들은 cochain complex를 이룬다.

::: 정의 4
Complex manifold $X$와 고정된 정수 $p \geq 0$에 대하여, $\bar{\partial}$를 미분으로 갖는 cochain complex

$$
0 \rightarrow \Omega^{p,0}(X) \xrightarrow{\bar{\partial}} \Omega^{p,1}(X) \xrightarrow{\bar{\partial}} \Omega^{p,2}(X) \xrightarrow{\bar{\partial}} \cdots
$$

를 *Dolbeault complex<sub>Dolbeault 복합체</sub>*라 한다. 그 $q$번째 cohomology

$$
H^{p,q}_{\bar{\partial}}(X) = \frac{\ker\left( \bar{\partial} : \Omega^{p,q}(X) \rightarrow \Omega^{p,q+1}(X) \right)}{\Img\left( \bar{\partial} : \Omega^{p,q-1}(X) \rightarrow \Omega^{p,q}(X) \right)}
$$

를 $X$의 *Dolbeault cohomology<sub>돌보 코호몰로지</sub>*라 한다. 그 복소차원 $h^{p,q}(X) = \dim_{\mathbb{C}} H^{p,q}_{\bar{\partial}}(X)$를 *Hodge number<sub>호지 수</sub>*라 한다.
:::

$\bar{\partial}\omega = 0$인 형식을 *$\bar{\partial}$-closed<sub>$\bar{\partial}$-닫힌</sub>* 형식, $\omega = \bar{\partial}\eta$ 꼴인 형식을 *$\bar{\partial}$-exact<sub>$\bar{\partial}$-완전</sub>* 형식이라 한다. Dolbeault cohomology는 $\bar{\partial}$-closed 형식을 $\bar{\partial}$-exact 형식으로 나눈 것이며, de Rham cohomology가 $d$에 대해 측정하는 것과 같은 종류의 양을 $\bar{\partial}$에 대해 측정한다. 분모와 분자가 모두 잘 정의됨은 $\bar{\partial}^2 = 0$에서 따라온다. 곧 exact form $\bar{\partial}\eta$는 $\bar{\partial}(\bar{\partial}\eta) = 0$이므로 항상 닫혀 있어, $\Img \subseteq \ker$이고 quotient가 의미를 가진다.

$p = 0$인 경우가 가장 기본적이다. $\Omega^{0,0}(X)$는 smooth 복소함수 전체이고, 함수 $f$가 $\bar{\partial} f = 0$을 만족하는 것은 모든 좌표에서 $\partial f/\partial \bar{z}_k = 0$, 곧 Cauchy–Riemann equations가 성립하는 것이므로 $f$가 holomorphic function임과 동치이다. 따라서

$$
H^{0,0}_{\bar{\partial}}(X) = \ker\left( \bar{\partial} : \Omega^{0,0}(X) \rightarrow \Omega^{0,1}(X) \right) = \mathcal{O}(X)
$$

로 전역 holomorphic function의 공간이 된다. $X$가 콤팩트 연결이면 이는 $\mathbb{C}$이다 ([§복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="2s9rg" }). 더 높은 $q$에서는 $\bar{\partial}$-방정식의 풀이가능성이 비자명한 정보가 되며, 이 정보가 정확히 holomorphic form sheaf의 cohomology로 해석된다는 것이 이 글의 주된 결과이다. 그 다리를 놓는 국소 보조정리부터 세운다.

## $\bar{\partial}$-Poincaré 보조정리

de Rham 이론에서 Poincaré 보조정리는 볼록영역에서 closed 형식이 완전함을 말하며, 이로부터 de Rham complex가 constant sheaf의 fine resolution이 된다. (Fine sheaf는 [정의 7](#def7){: data-lid="ugvrt" } 뒤에서 정의한다.) $\bar{\partial}$에 대한 대응물은 폴리디스크에서 $\bar{\partial}$-closed 형식($q \geq 1$)이 $\bar{\partial}$-완전하다는 것으로, 이를 Dolbeault–Grothendieck 보조정리라 한다. 그 핵심은 한 변수 $\bar{\partial}$-방정식 $\partial u/\partial\bar{z} = f$를 Cauchy 적분으로 푸는 것이며, 변수 개수에 대한 귀납으로 일반 차원에 도달한다. 우선 한 변수의 비균질 Cauchy–Riemann equations를 다룬다.

::: 보조정리 5 (한 변수 $\bar{\partial}$-문제)
$f$가 닫힌원판 $\overline{D} = \{ \zeta \in \mathbb{C} : \lvert \zeta \rvert \leq r \}$의 근방에서 정의된 smooth 복소함수라 하자. 그러면

$$
u(\zeta) = \frac{1}{2\pi i} \int_{D} \frac{f(w)}{w - \zeta}\dd{w} \wedge \dd{\bar{w}}
$$

로 정의되는 함수 $u$는 $D$의 interior에서 매끄럽고

$$
\frac{\partial u}{\partial \bar{\zeta}} = f
$$

를 만족한다.
:::

::: 증명
적분의 분모에 $w = \zeta$에서 singular point가 있으나 $1/(w-\zeta)$가 국소적분가능하므로 ($\dd{w} \wedge \dd{\bar{w}} = -2i\dd{x}\dd{y}$를 극좌표로 보면 $1/\lvert w - \zeta\rvert$의 적분은 수렴) $u$는 잘 정의된다.

주장이 국소적이므로 $D$의 interior의 한 점 $\zeta_0$를 고정하고 그 근방에서 보이면 충분하다. $\zeta_0$의 닫힌 원판 근방 $V \subseteq D$ 위에서 값이 $1$이고 $D$ 안에 compact support를 갖는 smooth 차단함수 $\chi$를 잡아 $f = \chi f + (1 - \chi)f$로 쪼개고, 두 조각이 주는 적분을 각각 $u_1, u_2$라 하자. $(1-\chi)f$는 $V$에서 소멸하므로 그 support는 $V$의 interior와 만나지 않고, 따라서 $\zeta$가 $V$의 interior에서 움직이는 동안 $u_2$의 피적분함수는 singular point를 만나지 않는다. 곧 $u_2$는 $V$의 interior에서 smooth하며 $\zeta$에 대해 holomorphic이므로 $\partial u_2/\partial\bar{\zeta} = 0$이다. 남은 $u_1$은 $\chi f$를 $\mathbb{C}$ 전체로 $0$-확장해도 값이 변하지 않으므로, 적분영역을 $\mathbb{C}$ 전체로 두고 다룰 수 있다.

변수치환 $w = \zeta + s$로 singular point를 적분기호 밖으로 옮기면

$$
u_1(\zeta) = \frac{1}{2\pi i} \int_{\mathbb{C}} \frac{(\chi f)(\zeta + s)}{s}\dd{s} \wedge \dd{\bar{s}}
$$

이고, 적분영역이 $\zeta$에 무관해졌으므로 피적분함수의 $\zeta$-의존성은 smooth $(\chi f)(\zeta + s)$에만 있다. $1/s$가 국소적분가능하고 $\chi f$가 compact support를 가지므로 적분기호 아래에서 몇 번이든 미분할 수 있고, 특히 $u_1$은 smooth하다. $\partial/\partial\bar{\zeta}$를 적용하면

$$
\frac{\partial u_1}{\partial \bar{\zeta}}(\zeta) = \frac{1}{2\pi i} \int_{\mathbb{C}} \frac{1}{s} \frac{\partial (\chi f)}{\partial \bar{\zeta}}(\zeta + s)\dd{s} \wedge \dd{\bar{s}} = \frac{1}{2\pi i} \int_{D'} \frac{1}{w - \zeta} \frac{\partial (\chi f)}{\partial \bar{w}}(w)\dd{w} \wedge \dd{\bar{w}}
$$

이다 (다시 $s = w - \zeta$로 되돌리고, $\chi f$의 support를 품는 큰 원판 $D'$로 적분영역을 줄였다). 이제 일반화된 Cauchy 적분공식을 적용한다. Smooth function $g$와 영역 $D'$에 대하여 Cauchy–Pompeiu 공식

$$
g(\zeta) = \frac{1}{2\pi i} \int_{\partial D'} \frac{g(w)}{w - \zeta}\dd{w} + \frac{1}{2\pi i} \int_{D'} \frac{1}{w - \zeta} \frac{\partial g}{\partial \bar{w}}\dd{w} \wedge \dd{\bar{w}}
$$

가 성립한다. 이를 보이기 위해 $D'$에서 닫힌원판 $\lvert w-\zeta\rvert\leq\varepsilon$을 뺀 영역 $D'_\varepsilon$ 위의 $1$-형식 $g(w)/(w-\zeta)\dd{w}$를 생각하자. $1/(w-\zeta)$는 $D'_\varepsilon$에서 holomorphic이므로 이 형식의 exterior derivative는 $-(w-\zeta)^{-1}(\partial g/\partial\bar{w})\dd{w}\wedge\dd{\bar{w}}$이고, [\[미분다양체\] §스토크스 정리, ⁋정리 1](/ko/math/manifolds/stokes_theorem#thm1){: data-lid="6a1jh" }에 의하여

$$
\int_{\partial D'}\frac{g(w)}{w-\zeta}\dd{w}-\int_{\lvert w-\zeta\rvert=\varepsilon}\frac{g(w)}{w-\zeta}\dd{w}=-\int_{D'_\varepsilon}\frac{1}{w-\zeta}\frac{\partial g}{\partial\bar{w}}\dd{w}\wedge\dd{\bar{w}}
$$

이다. $w=\zeta+\varepsilon e^{i\theta}$로 두면 좌변의 둘째 적분은 $i\int_0^{2\pi}g(\zeta+\varepsilon e^{i\theta})\dd{\theta}$이므로 $\varepsilon\rightarrow 0$일 때 $2\pi ig(\zeta)$로 수렴하고, $1/(w-\zeta)$가 국소적분가능하므로 우변은 $D'$ 위의 적분으로 수렴한다. 이 공식을 $g = \chi f$에 쓰면 $D'$의 경계가 $\chi f$의 support 바깥에 놓이므로 경계적분이 사라지고, 우변에 남은 둘째 항이 위에서 계산한 $\partial u_1/\partial\bar{\zeta}$와 정확히 같다. 따라서 $\partial u_1/\partial\bar{\zeta} = \chi f$이다.

$V$의 interior에서는 $\chi = 1$이므로 그곳에서 $u = u_1 + u_2$가 smooth하고

$$
\frac{\partial u}{\partial \bar{\zeta}} = \frac{\partial u_1}{\partial \bar{\zeta}} + \frac{\partial u_2}{\partial \bar{\zeta}} = \chi f = f
$$

이다. $\zeta_0$가 $D$의 interior의 임의의 점이었으므로 원하는 등식이 interior 전체에서 성립한다.
:::

이 한 변수 풀이를 변수 개수에 대한 귀납으로 끌어올리면 폴리디스크 전체에서의 결과를 얻는다. 표기를 위해 폴리디스크를 $\Delta = \{ z \in \mathbb{C}^n : \lvert z_j \rvert < r_j \}$로 적고, 반지름 $r_j$가 $\infty$인 것도 허용한다.

::: 보조정리 6 ($\bar{\partial}$-Poincaré 보조정리, Dolbeault–Grothendieck)
폴리디스크 $\Delta \subseteq \mathbb{C}^n$ 위에서 $q \geq 1$이고 $\omega \in \Omega^{p,q}(\Delta)$가 $\bar{\partial}\omega = 0$이면, $\eta \in \Omega^{p,q-1}(\Delta)$가 존재하여 $\omega = \bar{\partial}\eta$이다. 따라서 $q \geq 1$에 대하여 $H^{p,q}_{\bar{\partial}}(\Delta) = 0$이다.
:::

::: 증명
$p$는 계산에 관여하지 않으므로 ($\dd{z_I}$ 인자는 $\bar{\partial}$를 통과해 그대로 남는다) $p = 0$인 경우를 보이면 충분하다. 두 폴리디스크 $\Delta'$, $\Delta$에 대하여 $\Delta'$의 closure가 $\Delta$의 compact subset인 것을 $\Delta'\Subset\Delta$로 적자.

우선 임의의 $\Delta'\Subset\Delta$에 대하여 $\Delta'$ 위에서 $\omega=\bar{\partial}\eta$인 $\eta\in\Omega^{0,q-1}(\Delta')$이 존재함을 보인다. 이는 $\omega$가 $\dd{\bar{z}_1},\ldots,\dd{\bar{z}_m}$만 포함한다고 가정하고 $m$에 대한 귀납법으로 보이며, $m=n$인 경우가 원하는 주장이다. $m<q$이면 $\omega=0$이므로 자명하고, 이것이 귀납의 출발이다. $m\geq q$이고 $m-1$일 때 주장이 임의의 두 폴리디스크에 대하여 성립한다 하자. $\omega$를

$$
\omega=\dd{\bar{z}_m}\wedge\alpha+\beta,\qquad \alpha=\sum_J\alpha_J\dd{\bar{z}_J}
$$

로 쓰되 $\alpha$와 $\beta$가 $\dd{\bar{z}_1},\ldots,\dd{\bar{z}_{m-1}}$만 포함하게 하자. $l>m$에 대하여 $\bar{\partial}\omega$에서 $\dd{\bar{z}_l}\wedge\dd{\bar{z}_m}\wedge\dd{\bar{z}_J}$의 계수는 $\partial\alpha_J/\partial\bar{z}_l$이므로, $\bar{\partial}\omega=0$에서 $\partial\alpha_J/\partial\bar{z}_l=0$을 얻는다. 이제 $\Delta'\Subset\Delta''\Subset\Delta$인 폴리디스크 $\Delta''$을 택하고, $\Delta''$의 $m$번째 반지름을 $r''_m$이라 하여

$$
g_J(z) = \frac{1}{2\pi i} \int_{\lvert w\rvert<r''_m} \frac{\alpha_J(z_1, \ldots, z_{m-1}, w, z_{m+1}, \ldots, z_n)}{w - z_m}\dd{w} \wedge \dd{\bar{w}}
$$

로 정의하자. 곧 [보조정리 5](#lem5){: data-lid="hj7ib" }의 한 변수 풀이를 $m$번째 변수에 적용한 것이다. 그 증명에서 한 적분기호 아래의 미분은 나머지 변수들에 대해서도 할 수 있으므로 $g_J$는 $\Delta''$에서 smooth하고, $\partial g_J/\partial\bar{z}_m=\alpha_J$이며, $l>m$이면 $\partial\alpha_J/\partial\bar{z}_l=0$이므로 $\partial g_J/\partial\bar{z}_l=0$이다. 따라서 $\gamma=\sum_Jg_J\dd{\bar{z}_J}$로 두면

$$
\bar{\partial}\gamma=\dd{\bar{z}_m}\wedge\alpha+\sum_J\sum_{l<m}\frac{\partial g_J}{\partial\bar{z}_l}\dd{\bar{z}_l}\wedge\dd{\bar{z}_J}
$$

이고, $\Delta''$ 위의 형식 $\omega-\bar{\partial}\gamma$는 $\dd{\bar{z}_1},\ldots,\dd{\bar{z}_{m-1}}$만 포함한다. 또 $\bar{\partial}(\omega-\bar{\partial}\gamma)=0$이므로 $\Delta'\Subset\Delta''$에 귀납가정을 적용하면 $\Delta'$ 위에서 $\omega-\bar{\partial}\gamma=\bar{\partial}h$인 $h$가 존재하고, $\omega=\bar{\partial}(\gamma+h)$이다.

이제 $\Delta$ 전체에서의 $\eta$를 얻기 위해 $\Delta$를 $\Delta_1\Subset\Delta_2\Subset\cdots$인 폴리디스크들의 합집합으로 쓰고 $\Delta_0=\emptyset$으로 두자. 위의 결과에 의하여 각각의 $\Delta_\nu$ 위에는 $\bar{\partial}$를 취하여 $\omega$가 되는 형식이 존재하지만, 이들이 서로의 확장이라는 보장은 없다. 따라서 $\Delta_\nu$ 위의 풀이 $\eta_\nu$가 주어졌을 때 $\Delta_{\nu+1}$ 위의 풀이를 $\eta_\nu$에 맞추어 고른다. $\Delta_{\nu+1}$ 위의 풀이 $\eta'$을 아무것이나 하나 택하면 $\Delta_\nu$ 위에서 $\bar{\partial}(\eta'-\eta_\nu)=0$이다.

$q\geq 2$라 하자. $\Delta_{\nu-1}\Subset P\Subset\Delta_\nu$인 폴리디스크 $P$를 택하면, $\eta'-\eta_\nu$는 $\bar{\partial}$-closed $(0,q-1)$-형식이고 $q-1\geq 1$이므로 앞의 결과에 의하여 $P$ 위에서 $\eta'-\eta_\nu=\bar{\partial}\zeta$인 $\zeta$가 존재한다. $P$ 안에 compact support를 갖고 $\Delta_{\nu-1}$에서 $1$인 smooth function $\chi$에 대하여 $\chi\zeta$를 $P$ 밖에서 $0$으로 확장하고 $\eta_{\nu+1}=\eta'-\bar{\partial}(\chi\zeta)$로 두자. 그럼 $\Delta_{\nu+1}$ 위에서 $\bar{\partial}\eta_{\nu+1}=\omega$이고 $\Delta_{\nu-1}$ 위에서 $\eta_{\nu+1}=\eta'-\bar{\partial}\zeta=\eta_\nu$이다. 따라서 $\mu>\nu$이면 $\eta_\mu$들은 $\Delta_{\nu-1}$에서 모두 같고, 이들이 $\Delta$ 위의 형식 $\eta$를 정의하며 $\bar{\partial}\eta=\omega$이다.

$q=1$이면 $\eta'-\eta_\nu$는 $\Delta_\nu$ 위의 holomorphic function이므로, 그 멱급수를 충분히 높은 차수에서 자른 polynomial $P_\nu$에 대하여 $\Delta_{\nu-1}$ 위에서 $\lvert\eta'-\eta_\nu-P_\nu\rvert\leq 2^{-\nu}$이다. $\eta_{\nu+1}=\eta'-P_\nu$로 두면 $\bar{\partial}\eta_{\nu+1}=\omega$이고, $\eta_{\nu+1}-\eta_\nu$는 $\Delta_\nu$에서 holomorphic이며 $\Delta_{\nu-1}$에서 그 절댓값이 $2^{-\nu}$ 이하이다. 따라서 고정된 $\mu$에 대하여 $\sum_{\nu>\mu}(\eta_{\nu+1}-\eta_\nu)$는 $\Delta_\mu$ 위에서 균등수렴하고 그 합은 holomorphic이다. 즉 $\eta=\lim_\nu\eta_\nu$는 $\Delta_\mu$ 위에서 $\eta_{\mu+1}$과 holomorphic function의 합이므로 smooth하고 $\bar{\partial}\eta=\omega$를 만족한다. $\mu$가 임의였으므로 이는 $\Delta$ 전체에서 성립한다.
:::

이 보조정리는 $\bar{\partial}$-cohomology가 순전히 국소적으로는 자명함을 말한다. 폴리디스크 위에서는 모든 $\bar{\partial}$-closed 형식($q \geq 1$)이 완전하므로 $H^{p,q}_{\bar{\partial}}(\Delta) = 0$이고, $q = 0$ 부분만 holomorphic $p$-형식으로 살아남는다. 따라서 대역적인 $H^{p,q}_{\bar{\partial}}(X)$의 비자명함은 국소 정보가 아니라 폴리디스크들을 이어 붙이는 대역적 방식, 곧 대역적 복소구조에서 온다. 이 국소 자명성과 대역 비자명성의 간극을 정확히 재는 장치가 sheaf cohomology이며, 그 일치가 Dolbeault 정리이다.

## Dolbeault 정리

Smooth manifold에서 de Rham 정리는 de Rham complex가 constant sheaf $\underline{\mathbb{R}}$의 acyclic resolution임을 써서 de Rham cohomology를 sheaf cohomology와 동일시한다. 곧 $\underline{\mathbb{R}}$에서 smooth $k$-형식의 sheaf들의 complex로 가는 resolution에 [\[대수다양체\] §층 코호몰로지, ⁋명제 17](/ko/math/algebraic_varieties/sheaf_cohomology#prop17){: data-lid="aik52" }을 적용한 것이다. Complex manifold에서는 같은 추상 de Rham 논법이 $\bar{\partial}$-복합체에 적용되어, holomorphic $p$-형식의 sheaf를 분해한다. 먼저 분해할 sheaf를 정한다.

::: 정의 7
Complex manifold $X$ 위의 *holomorphic $p$-form<sub>정칙 $p$-형식</sub>*의 sheaf $\Omega^p$를, 각 열린집합 $U \subseteq X$에 대하여 $U$ 위의 holomorphic $(p,0)$-형식

$$
\Omega^p(U) = \{ \omega \in \Omega^{p,0}(U) \mid \bar{\partial}\omega = 0 \}
$$

들로 정의되는 sheaf라 한다. 곧 국소적으로 $\omega = \sum_{\lvert I \rvert = p} f_I\dd{z_I}$이되 모든 계수 $f_I$가 holomorphic인 형식들의 sheaf이다.
:::

$p = 0$일 때 $\Omega^0$은 holomorphic function의 structure sheaf $\mathcal{O}_X$이다. $p = 1$일 때 $\Omega^1$은 holomorphic 1-형식의 sheaf로, holomorphic cotangent bundle의 holomorphic section들이 이루는 sheaf이다 ([§복소다양체, ⁋정의 11](/ko/math/complex_geometry/complex_manifolds#def11){: data-lid="hqlmt" }). 조건 $\bar{\partial}\omega = 0$은 $(p,0)$-형식의 계수에 대한 Cauchy–Riemann equations이며, 정의에 의해 $\Omega^p = \ker(\bar{\partial} : \Omega^{p,0} \rightarrow \Omega^{p,1})$로 $\bar{\partial}$-closed $(p,0)$-형식들의 sheaf이다. 이 sheaf의 sheaf cohomology ([\[대수다양체\] §층 코호몰로지, ⁋정의 1](/ko/math/algebraic_varieties/sheaf_cohomology#def1){: data-lid="71sjc" }) $H^q(X, \Omega^p)$가 Dolbeault cohomology의 정체임을 보이려 한다. 인용한 글의 정의와 결과들은 variety 위의 sheaf에 대해 적혀 있지만, 이 글에서 쓰는 것들은 정의와 증명 모두 임의의 위상공간 위의 sheaf에 대해 그대로 성립한다.

추상 de Rham 논법의 핵심은 smooth 형식의 sheaf $\mathcal{A}^{p,q}$ (각 $U$에 $\Omega^{p,q}(U)$를 대응시키는 sheaf)가 *fine sheaf<sub>미세층</sub>* 라는 점이다. Paracompact Hausdorff space $X$ 위의 sheaf $\mathcal{F}$가 fine sheaf라는 것은, $X$의 임의의 locally finite open covering $\{U_i\}$에 대하여 sheaf endomorphism $\rho_i:\mathcal{F}\rightarrow\mathcal{F}$들이 존재하여 각 $\rho_i$의 support가 $U_i$에 포함되고 $\sum_i\rho_i=\id$인 것이다. 여기서 $\rho_i$의 support는 $\rho_i$가 stalk에서 $0$이 아닌 점들의 집합의 closure이다. Manifold는 paracompact Hausdorff이고, $\{U_i\}$에 종속된 smooth partition of unity $\{\rho_i\}$가 존재하므로 ([\[미분다양체\] §미분다양체, §§Smooth partition of unity](/ko/math/manifolds/smooth_manifolds#smooth-partition-of-unity){: data-lid="xgg2n" }) 형식에 $\rho_i$를 곱하는 morphism을 생각하면 $\mathcal{A}^{p,q}$는 fine sheaf이다. 같은 이유로 vector bundle을 계수로 갖는 smooth 형식들의 sheaf도 fine sheaf이다.

Fine sheaf $\mathcal{F}$는 acyclic이다. 즉 모든 $q>0$에 대하여 $H^q(X,\mathcal{F})=0$이다. 이를 보이기 위해 $\mathcal{F}$의 Godement resolution $0\rightarrow\mathcal{F}\rightarrow\mathcal{G}^0\rightarrow\mathcal{G}^1\rightarrow\cdots$를 생각하자. 이는 flasque resolution이고 ([\[대수다양체\] §층 코호몰로지, ⁋명제 15](/ko/math/algebraic_varieties/sheaf_cohomology#prop15){: data-lid="rr45q" }) flasque sheaf는 acyclic이므로 ([\[대수다양체\] §층 코호몰로지, ⁋명제 16](/ko/math/algebraic_varieties/sheaf_cohomology#prop16){: data-lid="s6z47" }), $H^q(X,\mathcal{F})$는 complex $\Gamma(X,\mathcal{G}^\bullet)$의 cohomology이다. $q>0$이고 $s\in\Gamma(X,\mathcal{G}^q)$가 $\dd{s}=0$을 만족한다 하자. 위의 sequence가 exact이므로 $X$의 locally finite open covering $\{U_i\}$와 $t_i\in\mathcal{G}^{q-1}(U_i)$를 택하여 $U_i$ 위에서 $s=\dd{t_i}$이도록 할 수 있다. 이 covering에 대한 $\rho_i$들은 Godement resolution의 구성에 의하여 complex의 morphism $\rho_i:\mathcal{G}^\bullet\rightarrow\mathcal{G}^\bullet$을 유도한다. $\mathcal{G}^\bullet$의 구성은 열린집합으로의 restriction과 교환하고 endomorphism들의 유한합을 보존하므로, 유도된 $\rho_i$의 support도 $U_i$에 포함되고 $\sum_i\rho_i=\id$이다. 따라서 $\rho_i(t_i)$를 $U_i$ 밖에서 $0$으로 확장한 section들의 합 $t=\sum_i\rho_i(t_i)\in\Gamma(X,\mathcal{G}^{q-1})$이 잘 정의되고

$$
\dd{t}=\sum_i\rho_i(\dd{t_i})=\sum_i\rho_i(s)=s
$$

이므로 $H^q(X,\mathcal{F})=0$이다. 특히 모든 $q' > 0$에 대하여 $H^{q'}(X, \mathcal{A}^{p,q}) = 0$이다. 이제 $\bar{\partial}$-복합체가 $\Omega^p$의 분해임을 확인한다.

::: 명제 8
Complex manifold $X$와 고정된 $p \geq 0$에 대하여, sheaf의 sequence

$$
0 \rightarrow \Omega^p \rightarrow \mathcal{A}^{p,0} \xrightarrow{\bar{\partial}} \mathcal{A}^{p,1} \xrightarrow{\bar{\partial}} \mathcal{A}^{p,2} \xrightarrow{\bar{\partial}} \cdots
$$

는 exact sequence이다. 곧 smooth $(p,q)$-형식 sheaf의 $\bar{\partial}$-복합체는 holomorphic $p$-형식 sheaf $\Omega^p$의 분해이며, 각 $\mathcal{A}^{p,q}$가 fine sheaf이므로 이는 fine resolution이다.
:::

::: 증명
완전성은 stalk 수준에서, 곧 각 점의 임의로 작은 근방에서 확인하면 충분하다. 각 점은 폴리디스크 근방을 가지므로 [보조정리 6](#lem6){: data-lid="y7ztl" }을 그러한 근방에서 쓸 수 있다.

먼저 $\Omega^p \rightarrow \mathcal{A}^{p,0}$의 위치에서의 완전성, 곧 $\Omega^p = \ker(\bar{\partial} : \mathcal{A}^{p,0} \rightarrow \mathcal{A}^{p,1})$이다. 이는 [정의 7](#def7){: data-lid="vrmeh" } 그 자체이다. $\Omega^p$에서의 morphism은 inclusion이고, holomorphic $(p,0)$-형식이 정확히 $\bar{\partial}$로 죽는 smooth $(p,0)$-형식이므로 이 위치에서 완전하다 ($\Omega^p \rightarrow \mathcal{A}^{p,0}$이 단사이고 그 image가 $\bar{\partial}$의 kernel과 같다).

다음으로 $q \geq 1$에서 $\ker(\bar{\partial} : \mathcal{A}^{p,q} \rightarrow \mathcal{A}^{p,q+1}) = \Img(\bar{\partial} : \mathcal{A}^{p,q-1} \rightarrow \mathcal{A}^{p,q})$임을 보인다. 포함 $\Img \subseteq \ker$은 [명제 3](#prop3){: data-lid="5bdi3" }의 $\bar{\partial}^2 = 0$에서 따라온다. 반대 포함을 stalk에서 본다. $x \in X$와 $x$ 근방의 $\bar{\partial}$-closed $(p,q)$-형식 $\omega$의 stalk가 주어지면, $x$의 충분히 작은 폴리디스크 근방 $\Delta$를 잡아 $\omega$가 $\Delta$에서 정의된 $\bar{\partial}$-closed 형식이게 할 수 있다. [보조정리 6](#lem6){: data-lid="3cl9y" }에 의해 $\Delta$에서 $\omega = \bar{\partial}\eta$인 $\eta \in \mathcal{A}^{p,q-1}(\Delta)$가 존재하므로, stalk 수준에서 $\omega$는 $\bar{\partial}$의 image에 든다. 따라서 $\ker \subseteq \Img$이고 이 위치에서도 완전하다.

마지막으로 각 $\mathcal{A}^{p,q}$가 fine sheaf라는 것은 이미 보았으므로, 이 sequence는 $\Omega^p$의 fine resolution이다.
:::

Fine sheaf는 sheaf cohomology에서 acyclic하므로, 이 fine resolution으로부터 추상 de Rham 정리를 적용할 수 있다. Sheaf cohomology에서 acyclic resolution은 그 global section 복합체의 cohomology로 원래 sheaf의 cohomology를 계산해 준다 ([\[대수다양체\] §층 코호몰로지, ⁋명제 17](/ko/math/algebraic_varieties/sheaf_cohomology#prop17){: data-lid="slf72" }). 이를 위 분해에 적용하면 Dolbeault 정리가 나온다.

::: 정리 9 (Dolbeault)
Complex manifold $X$와 정수 $p, q \geq 0$에 대하여, 표준적인 isomorphism

$$
H^{p,q}_{\bar{\partial}}(X) \cong H^q(X, \Omega^p)
$$

이 성립한다. 곧 Dolbeault cohomology는 holomorphic $p$-형식 sheaf의 $q$번째 sheaf cohomology와 일치한다.
:::

::: 증명
[명제 8](#prop8){: data-lid="cnw04" }에 의해

$$
0 \rightarrow \Omega^p \rightarrow \mathcal{A}^{p,0} \xrightarrow{\bar{\partial}} \mathcal{A}^{p,1} \xrightarrow{\bar{\partial}} \cdots
$$

는 $\Omega^p$의 분해이고, 각 $\mathcal{A}^{p,q}$는 fine sheaf라 $\Gamma(X, -)$-acyclic하다. 따라서 이는 acyclic resolution이다.

Acyclic resolution에 대한 추상 de Rham 정리는, $0 \rightarrow \mathcal{F} \rightarrow \mathcal{A}^0 \rightarrow \mathcal{A}^1 \rightarrow \cdots$이 $\Gamma(X,-)$-acyclic resolution이면

$$
H^q(X, \mathcal{F}) \cong \frac{\ker\left( \Gamma(X, \mathcal{A}^q) \rightarrow \Gamma(X, \mathcal{A}^{q+1}) \right)}{\Img\left( \Gamma(X, \mathcal{A}^{q-1}) \rightarrow \Gamma(X, \mathcal{A}^q) \right)}
$$

임을 준다 ([\[대수다양체\] §층 코호몰로지, ⁋명제 17](/ko/math/algebraic_varieties/sheaf_cohomology#prop17){: data-lid="5ipto" }). 우리 분해에 적용하면 $\mathcal{F} = \Omega^p$, $\mathcal{A}^q = \mathcal{A}^{p,q}$이고 global section은 $\Gamma(X, \mathcal{A}^{p,q}) = \Omega^{p,q}(X)$, 그 사이의 morphism은 $\bar{\partial}$이다. 따라서

$$
H^q(X, \Omega^p) \cong \frac{\ker\left( \bar{\partial} : \Omega^{p,q}(X) \rightarrow \Omega^{p,q+1}(X) \right)}{\Img\left( \bar{\partial} : \Omega^{p,q-1}(X) \rightarrow \Omega^{p,q}(X) \right)} = H^{p,q}_{\bar{\partial}}(X)
$$

이다. 이 isomorphism은 acyclic resolution이 유도하는 표준 morphism이므로 자연스럽다.
:::

Dolbeault 정리는 해석적으로 정의된 $\bar{\partial}$-cohomology를 층론적으로 정의된 $H^q(X, \Omega^p)$로 옮긴다. 이 일치 덕분에 두 세계의 도구를 자유로이 오갈 수 있다. 해석학 쪽에서는 $\bar{\partial}$-방정식의 풀이가능성으로 $H^{p,q}$의 소멸을 증명할 수 있고, 대수기하 쪽에서는 sheaf cohomology의 장치, 곧 long exact sequence·Serre duality·소멸정리 따위를 $H^{p,q}$에 그대로 쓸 수 있다. 특히 $p = 0$이면 $H^{0,q}_{\bar{\partial}}(X) \cong H^q(X, \mathcal{O}_X)$로, structure sheaf의 cohomology가 $\bar{\partial}$-cohomology로 계산된다.

## de Rham 코호몰로지와의 비교

Complex manifold는 동시에 smooth manifold이므로 복소계수 de Rham cohomology $H^k_{\mathrm{dR}}(X, \mathbb{C})$도 가진다. $X$ 위의 복소계수 smooth $k$-형식의 공간을 $\mathcal{A}^k(X)$라 하면 $\mathcal{A}^k(X) = \bigoplus_{p+q=k} \Omega^{p,q}(X)$라는 형식 수준의 분해가 있으므로, cohomology 수준에서도

$$
H^k_{\mathrm{dR}}(X, \mathbb{C}) \cong \bigoplus_{p+q=k} H^{p,q}_{\bar{\partial}}(X)
$$

가 성립하기를 기대할 수 있다. 그러나 이 분해는 일반적인 complex manifold에서는 성립하지 않는다. 문제는 $d = \partial + \bar{\partial}$의 닫힘조건 $\dd{\omega} = 0$이 $\partial\omega = 0$과 $\bar{\partial}\omega = 0$을 따로 함의하지 않는다는 데 있다. $d$-closed 형식을 차수별로 쪼개면 각 조각이 $\bar{\partial}$-닫힌지가 보장되지 않으므로, $d$-cohomology class를 $\bar{\partial}$-cohomology class들로 자연히 분해할 수 없다.

이 분해가 보장되는 것은 $X$가 콤팩트하고 적절한 추가 기하구조를 갖춘 경우이다. 이 경우에는 위 직합 분해(Hodge decomposition)와 더불어 $H^{p,q}$와 $H^{q,p}$ 사이의 켤레 대칭이 성립하며, 그 결과 de Rham Betti 수가 Hodge 수들의 합 $b_k = \sum_{p+q=k} h^{p,q}$로 쪼개진다. 일반적인 콤팩트 complex manifold에서는 이 등식이 깨질 수 있고, 언제나 성립하는 것은 부등식 $b_k \leq \sum_{p+q=k} h^{p,q}$이다. 이는 double complex $(\Omega^{\bullet,\bullet}(X),\partial,\bar{\partial})$의 spectral sequence에서 나온다. ([\[호몰로지 대수학\] §스펙트럼 열, ⁋예시 11](/ko/math/homological_algebra/spectral_sequences#ex11){: data-lid="mmiv4" }) $\bar{\partial}$에 대한 cohomology를 먼저 취하면 그 첫째 페이지가 $E_1^{p,q}=H^{p,q}_{\bar{\partial}}(X)$이고 이 spectral sequence는 $H^{p+q}_{\mathrm{dR}}(X,\mathbb{C})$로 수렴하는데, 다음 페이지는 앞 페이지의 cohomology이므로 각 성분의 차원은 페이지가 넘어갈 때 늘어나지 않는다. 추가 구조가 무엇이고 그 아래에서 분해가 왜 성립하는지는 별도의 이론을 요구한다.

## 예시

가장 단순한 경우는 $\mathbb{C}^n$이며, $\bar{\partial}$-Poincaré 보조정리가 거의 모든 것을 소멸시킨다.

::: 예시 10 ($\mathbb{C}^n$의 Dolbeault cohomology)
$\mathbb{C}^n$ 자체가 폴리디스크 (반지름 무한) 이므로 [보조정리 6](#lem6){: data-lid="pcu2v" }이 적용되어, $q \geq 1$에 대하여

$$
H^{p,q}_{\bar{\partial}}(\mathbb{C}^n) = 0
$$

이다. $q = 0$인 경우 $H^{p,0}_{\bar{\partial}}(\mathbb{C}^n)$은 $\bar{\partial}$-closed $(p,0)$-형식, 곧 holomorphic $p$-형식의 공간 $\Omega^p(\mathbb{C}^n)$이며, 이는 holomorphic function을 계수로 갖는 $\sum_I f_I\dd{z_I}$들로 이루어진 무한차원 공간이다. 특히 $H^{0,0}_{\bar{\partial}}(\mathbb{C}^n) = \mathcal{O}(\mathbb{C}^n)$은 전역 holomorphic function 전체이다. $\mathbb{C}^n$이 콤팩트하지 않으므로 [§복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="sa3th" }의 상수성은 적용되지 않고, 다항식을 비롯한 풍부한 holomorphic function이 살아남는다.
:::

콤팩트한 경우의 가장 기본적인 예는 복소차원 $1$의 Riemann surface이다. 차원이 $1$이므로 $(p,q)$는 $p, q \in \{0, 1\}$의 네 가지뿐이다.

::: 예시 11 (콤팩트 Riemann surface의 Hodge 수)
$X$를 genus $g$의 콤팩트 connected Riemann surface라 하자. 복소차원이 $1$이므로 Dolbeault cohomology는 $H^{0,0}, H^{1,0}, H^{0,1}, H^{1,1}$의 넷이고, 그 Hodge 수는 다음과 같다.

먼저 $H^{0,0}_{\bar{\partial}}(X) = \mathcal{O}(X) = \mathbb{C}$이므로 $h^{0,0} = 1$이다 ([§복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="0ifnf" }에 의해 콤팩트 connected complex manifold 위 holomorphic function은 상수). 다음으로 $H^{1,0}_{\bar{\partial}}(X)$은 $\bar{\partial}$-closed $(1,0)$-형식, 곧 전역 holomorphic 1-형식의 공간 $\Omega^1(X)$이다 (분모인 $\bar{\partial}(\Omega^{1,-1})$는 degree가 음수라 없다). 콤팩트 Riemann surface가 algebraic curve라는 [\[리만 곡면\] §Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="afnvo" }을 받아들이면, [\[리만 곡면\] §Riemann–Roch 정리, ⁋정리 5](/ko/math/riemann_surfaces/riemann_roch_theorem#thm5){: data-lid="m3o9p" }에 의하여 $h^{1,0} = \dim_{\mathbb{C}} \Omega^1(X) = g$이다. Dolbeault 정리로 $h^{0,1} = \dim_{\mathbb{C}} H^1(X, \mathcal{O}_X)$이다. [\[대수다양체\] §세르 쌍대성](/ko/math/algebraic_varieties/serre_duality){: data-lid="08f8y" }에서 본 Serre duality는 콤팩트 complex manifold에서도 성립하며, 우리는 이를 증명 없이 받아들인다. 그럼 $H^1(X, \mathcal{O}_X) \cong H^0(X, \Omega^1)^\ast$에 의해 $h^{0,1} = h^{1,0} = g$이다. 마지막으로 $H^{1,1}_{\bar{\partial}}(X) \cong H^1(X, \Omega^1)$이며, 이는 다시 Serre duality로 $H^0(X, \mathcal{O}_X)^\ast \cong \mathbb{C}$와 isomorphic하므로 $h^{1,1} = 1$이다.

정리하면 콤팩트 Riemann surface의 Hodge 수는 $h^{0,0} = h^{1,1} = 1$, $h^{1,0} = h^{0,1} = g$이다. 한편 위상적으로 $X$의 Betti 수는 $b_0 = b_2 = 1$, $b_1 = 2g$이므로, $b_1 = h^{1,0} + h^{0,1} = 2g$로 degree $1$에서 Hodge 분해가 실제로 성립함을 확인할 수 있다. 곧 Riemann surface에서는 앞 절에서 일반적으로 깨진다고 한 분해가 회복되며, 이는 복소차원 $1$ 콤팩트 complex manifold가 갖추는 추가 기하구조의 한 귀결이다.
:::

이 두 예시는 Dolbeault cohomology의 두 얼굴을 보여준다. $\mathbb{C}^n$에서는 $\bar{\partial}$-Poincaré가 모든 고차 cohomology를 죽여 순전히 local holomorphic form만 남고, 콤팩트 곡면에서는 콤팩트성과 Serre duality가 맞물려 Hodge 수가 genus라는 위상적 불변량으로 결정된다. 전자는 국소 자명성을, 후자는 대역적 강성을 대표한다. 일반 차원의 콤팩트 complex manifold에서 Hodge 수들이 만드는 대칭과 그 위상적 의미는 추가 기하구조를 갖춘 manifold에서 비로소 온전히 드러난다.

---

**참고문헌**

**[Huybrechts]** D. Huybrechts, *Complex Geometry: An Introduction*, Springer, 2005.  
**[Griffiths–Harris]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Wells]** R. O. Wells, *Differential Analysis on Complex Manifolds*, 3rd ed., Springer, 2008.  
**[Voisin]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry I*, Cambridge University Press, 2002.  
**[Hörmander]** L. Hörmander, *An Introduction to Complex Analysis in Several Variables*, 3rd ed., North-Holland, 1990.
