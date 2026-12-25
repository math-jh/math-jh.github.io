---
title: "Kodaira 매장정리"
description: "양의 선다발을 정의하고, Kodaira 소멸정리로 콤팩트 복소다양체의 사영 매장 조건을 보이는 Kodaira 매장정리를 서술한다. 정수 Kähler 류와 복소토러스·K3 곡면 예도 다룬다."
excerpt: "Chern connection, 양의 선다발, Kodaira 소멸정리"

categories: [Math / Complex Geometry]
permalink: /ko/math/complex_geometry/kodaira_embedding_theorem
sidebar:
    nav: "complex_geometry-ko"

date: 2026-06-22
weight: 6

published: false
---

콤팩트 Kähler manifold는 복소·리만·사교의 세 구조를 한 몸에 갖춘 풍부한 대상이지만 ([§Kähler manifold, ⁋정의 3](/ko/math/complex_geometry/kahler_manifolds#def3){: data-lid="5qoft" }), 그 자체로는 대수기하의 대상이 아니다. 모든 smooth한 projective variety가 Kähler manifold임은 보았으나 ([§Kähler manifold, ⁋명제 9](/ko/math/complex_geometry/kahler_manifolds#prop9){: data-lid="aanld" }), 그 역, 곧 어떤 콤팩트 complex manifold가 projective space $\mathbb{CP}^N$ 안으로 holomorphic 매장되어 projective variety가 되는가는 전혀 자명하지 않다. 복소토러스 가운데 일부만 사영적이고 ([§복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="s899v" }) 나머지는 Kähler이면서도 projective space에 결코 들어가지 못한다는 사실이, 이 물음이 진짜 내용을 담고 있음을 말해 준다. 이 글의 주제는 그 판정을 완전히 해결하는 Kodaira의 정리이다. 답은 한 줄로 요약된다. 콤팩트 complex manifold가 사영적인 것은 그 위에 *양의 line bundle*이 존재하는 것과 동치이다.

양의 line bundle이란 holomorphic line bundle 가운데 그 곡률이 Kähler 형식이 되는 것을 말한다. 곧 사영성이라는 대역적·대수적 성질이, line bundle에 얹은 계량의 곡률이라는 국소·미분기하적 양정치성으로 환원된다. 이 환원을 가능하게 하는 두 기둥이 있다. 하나는 양의 line bundle 위에서 고차 cohomology가 사라진다는 Kodaira 소멸정리이고, 다른 하나는 그 소멸을 충분히 큰 거듭제곱 $L^{\otimes k}$에 반복 적용하여 전역 section이 점을 분리하고 tangent vector를 분리하도록 만드는 embedding 논법이다. 우리는 먼저 line bundle 위의 Hermitian metric과 Chern connection에서 곡률과 제1 Chern 류를 세우고, 양의 line bundle을 정의한 뒤, Kodaira 소멸정리와 매장정리를 차례로 서술하며, 마지막으로 정수 Kähler 류를 가진 manifold가 사영적이라는 따름정리와 그 예시들을 다룬다.

## Hermitian 선다발과 Chern connection

Holomorphic line bundle은 그 자체로 미분기하적 양을 갖지 않으며, 곡률을 말하려면 먼저 fiber에 길이를 재는 계량을 얹어야 한다. Complex manifold $X$ 위의 holomorphic line bundle $L$이란 각 점의 fiber가 복소 1차원 벡터공간이고 transition function이 holomorphic인 복소 line bundle이다 ([\[대수다양체\] §선다발과 벡터다발, ⁋정의 1](/ko/math/algebraic_varieties/line_bundles#def1){: data-lid="d0fj2" }). 여기에 fiber마다 매끄럽게 변하는 Hermitian 내적을 주는 것이 출발점이다.

::: 정의 1
Complex manifold $X$ 위의 holomorphic line bundle $L$의 *Hermitian metric<sub>에르미트 계량</sub>* $h$란, 각 점 $x \in X$의 fiber $L_x$ 위에 Hermitian 내적 $h_x : L_x \times L_x \rightarrow \mathbb{C}$를 매끄럽게 주는 것이다. 곧 국소 holomorphic frame $e$ ($L\vert_U$의 영점 없는 holomorphic section) 에 대하여 양의 함수

$$
h(e, e) = e^{-\varphi}, \qquad \varphi \in C^\infty(U, \mathbb{R})
$$

가 정해지고, 두 section $s = f e$, $t = g e$의 내적이 $h(s, t) = f \bar{g} e^{-\varphi}$로 주어지는 것이다. 이러한 $h$를 갖춘 $(L, h)$를 *Hermitian line bundle<sub>에르미트 선다발</sub>*이라 한다.
:::

국소 holomorphic frame $e$를 바꾸면 $e' = u e$ ($u$는 영점 없는 holomorphic function) 이고, $h(e', e') = \lvert u \rvert^2 h(e, e)$이므로 potential은 $\varphi' = \varphi - \log\lvert u \rvert^2$로 변한다. 따라서 $\varphi$ 자체는 대역적으로 정의되지 않지만, 그 변환이 holomorphic·antiholomorphic 함수의 합 $\log\lvert u\rvert^2 = \log u + \log\bar{u}$만큼이라는 점이 결정적이다. 이 변환항은 $\partial\bar{\partial}$ 아래에서 소멸하므로, $\partial\bar{\partial}\varphi$가 frame의 선택과 무관한 대역적 $(1,1)$-형식을 정의하게 된다. 모든 complex manifold 위의 모든 holomorphic line bundle은 partition of unity로 국소 계량을 이어붙여 Hermitian metric을 가지므로, $h$의 존재 자체는 제약이 아니다. 제약은 그로부터 나오는 곡률의 양정치성에 있다.

Hermitian metric은 section을 미분하는 표준적인 방법, 곧 계량과 holomorphic 구조에 모두 어울리는 connection ([\[리만기하학\] §접속, ⁋정의 1](/ko/math/riemannian_geometry/connection#def1){: data-lid="5rr59" }) 을 유일하게 결정한다. 여기서 holomorphic 구조가 정하는 작용소 $\bar{\partial}$는 국소 holomorphic frame $e$와 smooth function $f$에 대하여 $\bar{\partial}(fe)=\bar{\partial}f\otimes e$로 정의되는 것이다. $e'=ue$이면 $\bar{\partial}u=0$이므로 이는 frame의 선택에 무관하다.

::: 명제 2 (Chern connection)
Hermitian line bundle $(L, h)$ 위에 다음 두 조건을 만족하는 connection $\nabla$가 유일하게 존재한다.

1. $\nabla$는 $h$와 호환된다. 곧 임의의 section $s, t$에 대하여 $\dd{h(s, t)} = h(\nabla s, t) + h(s, \nabla t)$이다.
2. $\nabla$의 $(0,1)$-성분은 holomorphic 구조의 $\bar{\partial}$ 작용소와 일치한다. 곧 $\nabla^{0,1} = \bar{\partial}$이다.

이 $\nabla$를 $(L, h)$의 *Chern connection<sub>Chern connection</sub>*이라 한다. 국소 holomorphic frame $e$에서 $h(e,e) = e^{-\varphi}$일 때 그 connection 형식은 $\theta = \partial\log h(e, e) = -\partial\varphi$로 주어진다.
:::

::: 증명
국소 holomorphic frame $e$를 고정하고 connection을 $\nabla e = \theta \otimes e$로 적으면, $\theta$는 $U$ 위의 복소값 $1$-형식이며 $\nabla$를 결정한다. 조건 (2)는 $\nabla e$의 $(0,1)$-성분이 $\bar{\partial} e = 0$ ($e$가 holomorphic이므로) 임을 요구하므로, $\theta$는 $(1,0)$-형식이어야 한다. 조건 (1)을 $s = t = e$에 적용하면

$$
\dd{h(e, e)} = h(\nabla e, e) + h(e, \nabla e) = \theta h(e,e) + \bar{\theta} h(e,e)
$$

이다. 좌변 $\dd{h(e,e)} = (\partial + \bar{\partial}) h(e,e)$를 $(1,0)$-성분과 $(0,1)$-성분으로 갈라 비교하면, $\theta$가 $(1,0)$-형식이고 $\bar{\theta}$가 $(0,1)$-형식이므로

$$
\partial h(e,e) = \theta h(e,e), \qquad \bar{\partial} h(e,e) = \bar{\theta} h(e,e)
$$

가 따라온다. 첫 식에서 $\theta = \partial h(e,e)/h(e,e) = \partial\log h(e,e)$로 $\theta$가 유일하게 결정되고, 둘째 식은 그 켤레로 자동으로 성립한다. $h(e,e) = e^{-\varphi}$이면 $\theta = \partial(-\varphi) = -\partial\varphi$이다. 역으로 이렇게 정의한 $\theta$가 두 조건을 모두 만족함은 위 계산을 거꾸로 읽으면 된다. Frame을 $e' = u e$로 바꾸면 $\theta' = \partial\log(\lvert u\rvert^2 h(e,e)) = \theta + \partial\log u$이다. 한편 $\nabla e=\theta\otimes e$인 connection에 대하여 $\nabla(ue)=(\dd{u}+u\theta)\otimes e=(\theta+u^{-1}\dd{u})\otimes ue$이고, $u$가 holomorphic이므로 $u^{-1}\dd{u}=\partial\log u$이다. 즉 $\theta'$은 frame $e$에서 $\theta$로 정의한 connection을 frame $e'$에서 적은 것과 같으므로, 국소 정의들이 하나의 대역적 connection $\nabla$로 이어붙는다.
:::

Chern connection을 $L$의 값을 갖는 형식으로 $\nabla(\alpha\otimes s)=\dd{\alpha}\otimes s+(-1)^{\deg\alpha}\alpha\wedge\nabla s$에 의해 확장하자. 그럼 $\theta$가 $1$-형식이므로 $\theta\wedge\theta=0$이고

$$
\nabla^2e=\nabla(\theta\otimes e)=\dd{\theta}\otimes e-\theta\wedge\theta\otimes e=\dd{\theta}\otimes e
$$

이다. $\nabla^2$은 함수의 곱과 교환하므로 $\nabla^2$은 스칼라값 $2$-형식 $\Theta=\dd{\theta}$를 곱하는 작용소이며, 이를 $\nabla$의 *곡률*이라 한다. $\theta = -\partial\varphi$이므로

$$
\Theta = \dd{(-\partial\varphi)} = -(\partial + \bar{\partial})\partial\varphi = -\bar{\partial}\partial\varphi = \partial\bar{\partial}\varphi
$$

이다 ($\partial^2 = 0$, $\bar{\partial}\partial = -\partial\bar{\partial}$를 사용). 곧 곡률은 potential의 $\partial\bar{\partial}$로, 정확히 앞서 관찰한 틀-불변 형식이다. 다음 정의에서 이를 대역적 곡률 형식으로 정식화한다.

::: 정의 3
Hermitian line bundle $(L, h)$의 Chern connection의 *curvature form<sub>곡률 형식</sub>* $\Theta = \Theta(L, h)$를, 국소 holomorphic frame $e$에서 $h(e,e) = e^{-\varphi}$일 때

$$
\Theta = \partial\bar{\partial}\varphi = -\partial\bar{\partial}\log h(e, e)
$$

로 정의되는 대역적 $2$-형식이라 한다. 이는 순허수 $(1,1)$-형식이며 (실함수 $\varphi$에 대해 $\overline{\partial\bar{\partial}\varphi} = -\partial\bar{\partial}\varphi$이므로), 여기에 $\frac{i}{2\pi}$를 곱해 real form으로 normalize한 $L$의 *first Chern form<sub>제1 Chern 형식</sub>*을

$$
c_1(L, h) = \frac{i}{2\pi}\Theta
$$

로 정의한다.
:::

곡률 $\Theta$가 frame의 선택과 무관함은 potential 변환항 $\log\lvert u\rvert^2$가 $\partial\bar{\partial}$로 소멸하기 때문이고, $\Theta$가 closed $(1,1)$-형식임은 그 정의 $\Theta = \partial\bar{\partial}\varphi$에서 직접 따라온다 ($\dd{\Theta} = (\partial + \bar{\partial})\partial\bar{\partial}\varphi = 0$). $\Theta$ 자체는 $\overline{\partial\bar{\partial}\varphi} = \bar{\partial}\partial\bar{\varphi} = -\partial\bar{\partial}\varphi$로 순허수이지만, $\frac{i}{2\pi}$ normalization을 거친 $c_1(L,h)$는 closed 실 $(1,1)$-형식이 된다. 결정적으로, 제1 Chern 형식의 de Rham 류는 계량 $h$의 선택과 무관하다. 두 계량 $h$, $h'$의 비 $h'/h = e^{-\psi}$는 대역적 양함수 $e^{-\psi}$로 주어지므로 두 곡률의 차가 $\Theta' - \Theta = \partial\bar{\partial}\psi = \dd{(\bar{\partial}\psi)}$로 완전형식이 되어, cohomology class

$$
c_1(L) = [c_1(L, h)] = \left[ \frac{i}{2\pi}\Theta \right] \in H^2(X, \mathbb{R})
$$

가 잘 정의된다. 이 류 $c_1(L)$이 line bundle $L$의 *제1 Chern 류*이다. 이는 정수계수로 정의되는 제1 Chern 류 ([\[대수다양체\] §천 특성류, ⁋정의 1](/ko/math/algebraic_varieties/chern_classes#def1){: data-lid="q4nnh" }) 의 $H^2(X,\mathbb{R})$에서의 image와 같다. 정수계수의 제1 Chern 류는 지수열

$$
0\rightarrow\mathbb{Z}\rightarrow\mathcal{O}_X\xrightarrow{\exp(2\pi i-)}\mathcal{O}_X^\ast\rightarrow 0
$$

의 연결사상 $\delta:\Pic(X)=H^1(X,\mathcal{O}_X^\ast)\rightarrow H^2(X,\mathbb{Z})$에, $\mathbb{CP}^1$ 위의 $\mathcal{O}(1)$이 fundamental class 위에서 $1$을 값으로 갖는 류로 가도록 부호를 붙인 것이다. 위의 주장을 보이기 위해 이 지수열을 닫힌 복소 $1$-형식의 sheaf $\mathcal{Z}^1$에 대한 exact sequence $0\rightarrow\mathbb{C}\rightarrow\mathcal{A}^0\xrightarrow{d}\mathcal{Z}^1\rightarrow 0$과 비교하자. $n\mapsto 2\pi in$, $f\mapsto 2\pi if$, $u\mapsto u^{-1}\dd{u}$는 앞의 sequence에서 뒤의 sequence로의 morphism이므로, $2\pi i\delta(L)$의 $H^2(X,\mathbb{C})$에서의 image는 $u^{-1}\dd{u}$가 유도하는 $L$의 image $\lambda\in H^1(X,\mathcal{Z}^1)$의 연결사상에 의한 image이다. $X$의 open covering $\{U_i\}$ 위에서 $L$의 holomorphic frame $e_i$들과 transition function $e_j=u_{ij}e_i$를 택하고 $e_i$에 대한 connection 형식을 $\theta_i$라 하면, $\lambda$를 나타내는 Čech cocycle은 $u_{ij}^{-1}\dd{u_{ij}}=\theta_j-\theta_i$이다. 그런데 $\Theta=\dd{\theta_i}$이므로, $\lambda$는 exact sequence $0\rightarrow\mathcal{Z}^1\rightarrow\mathcal{A}^1\xrightarrow{d}\mathcal{Z}^2\rightarrow 0$의 연결사상에 의한 $\Theta\in\Gamma(X,\mathcal{Z}^2)$의 image이다. 이 두 연결사상의 합성 $\Gamma(X,\mathcal{Z}^2)\rightarrow H^2(X,\mathbb{C})$는 $X$와 $L$에 무관한 부호를 제외하면 닫힌형식에 그 de Rham 류를 대응시키는 것이므로, $2\pi i\delta(L)=\pm[\Theta]$, 곧 $\delta(L)=\pm c_1(L)$이고 이 부호는 모든 $X$와 $L$에 대하여 같다. [예시 6](#ex6){: data-lid="2cfgp" }에서 볼 것처럼 $\mathbb{CP}^1$ 위의 $\mathcal{O}(1)$에 대하여 $c_1(\mathcal{O}(1))=[\omega_{\mathrm{FS}}]$이고

$$
\int_{\mathbb{CP}^1}\omega_{\mathrm{FS}}=\frac{i}{2\pi}\int_{\mathbb{C}}\frac{\dd{w}\wedge\dd{\bar{w}}}{(1+\lvert w\rvert^2)^2}=\frac{1}{\pi}\int_0^{2\pi}\int_0^\infty\frac{r}{(1+r^2)^2}\dd{r}\dd{\phi}=1
$$

이므로, $\delta$에 위와 같이 부호를 붙인 것은 모든 $L$에 대하여 $c_1(L)$과 같다. 따라서 $c_1(L)$은 $H^2(X, \mathbb{Z})$ ([\[대수적 위상수학\] §코호몰로지, ⁋정의 2](/ko/math/algebraic_topology/cohomology#def2){: data-lid="d1wj9" }) 의 image에 놓이는 정수류이다.

## 양의 선다발

곡률에서 만든 실 $(1,1)$-형식 $\omega_L = \frac{i}{2\pi}\Theta$는 각 점에서 Hermitian form을 정의하므로, 그것이 양정치인지를 물을 수 있다. 이 양정치성이 line bundle의 사영기하적 성질 전부를 좌우한다.

::: 정의 4
콤팩트 complex manifold $X$ 위의 holomorphic line bundle $L$이 *positive<sub>양의</sub>*라는 것은, 어떤 Hermitian metric $h$가 존재하여 그 곡률 형식 $\Theta(L, h)$로부터 얻는 실 $(1,1)$-형식

$$
\omega_L = \frac{i}{2\pi}\Theta(L, h)
$$

가 양정치인 것이다. 곧 국소 holomorphic frame에서 $\Theta = \partial\bar{\partial}\varphi = \sum_{j,k} \varphi_{j\bar{k}}\dd{z_j} \wedge \dd{\bar{z}_k}$로 쓸 때, 각 점에서 Hermitian matrix $(\varphi_{j\bar{k}})$가 양의 정부호인 것이다. 이때 $c_1(L)$을 *positive class<sub>양의 류</sub>*라 부른다.
:::

양의 line bundle의 정의는 곧 곡률 형식이 Kähler 형식이라는 조건이다. $\omega_L = \frac{i}{2\pi}\Theta$는 closed 실 $(1,1)$-형식이고, 양정치성은 그것이 비퇴화일 뿐 아니라 양의 Hermitian metric $g_{j\bar{k}} = \frac{1}{\pi}\varphi_{j\bar{k}}$를 정의함을 뜻한다. 따라서 $L$이 양의 line bundle이면 $\omega_L$은 $X$ 위의 Kähler 형식이 되고, 그 Kähler 류 $[\omega_L] = c_1(L)$은 positive class이자 정수류이다. 역으로 $X$ 위의 어떤 Kähler 형식 $\omega$가 $c_1(L)$을 대표한다고 하자. $L$의 계량 $h_0$을 아무것이나 하나 택하면 $\omega-\frac{i}{2\pi}\Theta(L,h_0)$은 $d$-exact인 실 $(1,1)$-형식이므로, [§Hodge 이론, ⁋보조정리 14](/ko/math/complex_geometry/hodge_theory#lem14){: data-lid="bbvdw" }에 의하여 어떤 실함수 $\psi$에 대하여 $\frac{i}{2\pi}\partial\bar{\partial}\psi$와 같다. 이제 $h=e^{-\psi}h_0$으로 두면 $\Theta(L,h)=\Theta(L,h_0)+\partial\bar{\partial}\psi$이므로 $\frac{i}{2\pi}\Theta(L,h)=\omega$이고, $L$은 양의 line bundle이다. 곧 양의 line bundle의 존재는 다음 세 조건의 동치로 정리된다.

::: 명제 5
콤팩트 complex manifold $X$ 위의 holomorphic line bundle $L$에 대하여 다음이 동치이다.

1. $L$은 양의 line bundle이다.
2. $c_1(L)$을 대표하는 양의 $(1,1)$-형식 $\omega = \frac{i}{2\pi}\Theta(L, h)$가 존재한다.
3. $L$의 어떤 계량에 대한 곡률 형식 $\frac{i}{2\pi}\Theta(L, h)$가 $X$ 위의 Kähler 형식이다.
:::

::: 증명
(1) ⟺ (2)는 정의의 재진술이다. [정의 4](#def4){: data-lid="t8lew" }에서 $L$이 양이라는 것은 어떤 $h$의 곡률로 만든 $\omega_L = \frac{i}{2\pi}\Theta(L,h)$가 양정치인 것이고, 이 $\omega_L$이 [정의 3](#def3){: data-lid="g9aec" }의 $c_1(L)$을 대표하므로 곧 (2)이다.

(2) ⟺ (3)을 본다. $\omega = \frac{i}{2\pi}\Theta(L, h)$는 [정의 3](#def3){: data-lid="3lyz7" } 직후에 본 바와 같이 closed 실 $(1,1)$-형식이다 ($\Theta = \partial\bar{\partial}\varphi$이므로 $\dd{\omega} = 0$). 따라서 $\omega$가 양정치라는 조건은, closed 실 $(1,1)$-형식이 양정치라는 것, 곧 그것이 정의하는 Hermitian metric $g_{j\bar{k}} = \frac{1}{\pi}\varphi_{j\bar{k}}$가 Riemannian metric이고 그 기본형식이 $\omega$인 것과 같다. 닫힘과 양정치를 모두 갖춘 실 $(1,1)$-형식은 정확히 Kähler 형식이므로 ([§Kähler manifold, ⁋정의 3](/ko/math/complex_geometry/kahler_manifolds#def3){: data-lid="0yw3b" }), (2)와 (3)은 동치이다. 곧 $L$이 양이라는 것은 그 곡률을 Kähler 형식으로 만드는 계량이 존재한다는 것과 같다.
:::

이 명제가 양의 line bundle과 Kähler 기하를 잇는 다리이다. 양의 line bundle을 갖는 콤팩트 complex manifold는 자동으로 Kähler manifold이며, 그 Kähler 류는 $H^2(X, \mathbb{Z})$ 안에 놓이는 정수류이다. 거꾸로 이 정수성이 매장정리의 핵심이다. 정수 Kähler 류는 어떤 line bundle의 제1 Chern 류로 실현되고, 그 line bundle이 바로 사영매장을 만들어 내는 양의 line bundle이 된다. 가장 단순한 예는 complex projective space의 hyperplane bundle이다.

::: 예시 6 ($\mathbb{CP}^n$의 $\mathcal{O}(1)$)
Complex projective space $\mathbb{CP}^n$ ([§복소다양체, ⁋예시 6](/ko/math/complex_geometry/complex_manifolds#ex6){: data-lid="vvlg9" }) 위의 hyperplane bundle $\mathcal{O}(1)$을 ([\[대수다양체\] §선다발과 벡터다발, ⁋예시 12](/ko/math/algebraic_varieties/line_bundles#ex12){: data-lid="jtfuh" }) 생각하자. 그 쌍대인 tautological bundle $\mathcal{O}(-1)$에 표준 Hermitian metric $h([z])(v, v) = \lVert v \rVert^2$ ($v \in \mathcal{O}(-1)_{[z]} \subseteq \mathbb{C}^{n+1}$이 직선 위의 벡터) 를 주면, 그 쌍대계량을 $\mathcal{O}(1)$에 얹었을 때 곡률 형식이

$$
\frac{i}{2\pi}\Theta(\mathcal{O}(1), h) = \omega_{\mathrm{FS}}
$$

로 정확히 Fubini–Study 형식이 된다. ([§Kähler manifold, ⁋예시 8](/ko/math/complex_geometry/kahler_manifolds#ex8){: data-lid="zbxye" }) $\omega_{\mathrm{FS}}$는 양정치 Kähler 형식이므로 $\mathcal{O}(1)$은 양의 line bundle이고, $c_1(\mathcal{O}(1)) = [\omega_{\mathrm{FS}}]$는 $H^2(\mathbb{CP}^n, \mathbb{Z})$의 generator이다. 곧 $\mathbb{CP}^n$은 양의 line bundle을 가지며, 항등 embedding $\mathbb{CP}^n \hookrightarrow \mathbb{CP}^n$이 $\mathcal{O}(1)$의 전역 section(homogeneous coordinates $z_0, \ldots, z_n$)으로 주어진다는 점에서 매장정리의 결론을 자명하게 실현한다.
:::

## Kodaira 소멸정리

매장정리의 첫째 기둥은 양의 line bundle 위에서 고차 cohomology가 사라진다는 소멸정리이다. 이는 holomorphic line bundle의 전역 section을 충분히 확보하기 위한 도구이며, 그 해석적 증명은 곡률의 양정치성을 cohomology의 소멸로 바꾸는 Bochner 유형의 항등식에서 나온다.

::: 정리 7 (Kodaira 소멸정리)
$X$를 복소차원 $n$의 콤팩트 complex manifold, $L$을 $X$ 위의 양의 line bundle이라 하자. $K_X = \Omega^n_X$를 canonical line bundle ([\[대수다양체\] §표준선다발, ⁋정의 5](/ko/math/algebraic_varieties/canonical_bundle#def5){: data-lid="t5ecu" }) 이라 하면, 모든 $q > 0$에 대하여

$$
H^q(X, K_X \otimes L) = 0
$$

이 성립한다. 동치로, $\Omega^n_X \otimes L$의 값을 갖는 모든 $q > 0$차 Dolbeault cohomology가 소멸한다.
:::

::: 증명
$L$이 양이므로 [명제 5](#prop5){: data-lid="hnm4t" }에 의해 $X$는 곡률 형식 $\omega = \frac{i}{2\pi}\Theta(L, h)$를 Kähler 형식으로 갖는다. $X$에는 이 Kähler 형식이 정하는 계량을 준다. $L$의 값을 갖는 $(n,q)$-형식들은 $\bar{\partial}$에 대하여 $K_X\otimes L$의 fine resolution을 이루므로, [§돌보 코호몰로지, ⁋정리 9](/ko/math/complex_geometry/dolbeault_cohomology#thm9){: data-lid="5nozk" }의 증명에서와 같이 $H^q(X,K_X\otimes L)$은 이 complex의 cohomology이다. 또 [§Hodge 이론, ⁋정리 6](/ko/math/complex_geometry/hodge_theory#thm6){: data-lid="feplh" } 직후에 서술한 vector bundle 계수의 $\bar{\partial}$에 대한 결과에 의해, 이는 $\Delta_{\bar{\partial}} = \bar{\partial}\bar{\partial}^\ast + \bar{\partial}^\ast\bar{\partial}$의 kernel인 조화형식 공간 $\mathcal{H}^{n,q}(X, L)$과 isomorphic하다. 따라서 $q > 0$에서 $L$의 값을 갖는 $(n, q)$-차 조화형식이 $0$임을 보이면 된다.

이를 위해 *Bochner–Kodaira–Nakano 항등식*

$$
\Delta_{\bar{\partial}} = \Delta_\partial + [i\Theta(L, h), \Lambda]
$$

을 보인다. 여기서 $\Lambda$는 Kähler 형식과의 wedge 곱 $L_\omega$의 수반작용소이다. ([§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="dab9l" }) 또 $L$의 값을 갖는 형식 위의 $\partial$은 $L$의 Chern connection $\nabla$의 $(1,0)$-성분을 뜻하고, $\partial^\ast$는 그 형식 수반작용소, $\Delta_\partial = \partial\partial^\ast + \partial^\ast\partial$이다. $\nabla=\partial+\bar{\partial}$이고 $\nabla^2$은 $(1,1)$-형식 $\Theta$를 곱하는 작용소이므로 $\partial^2=0$, $\bar{\partial}^2=0$이고 $\partial\bar{\partial}+\bar{\partial}\partial=\Theta$이다.

먼저 $L$의 값을 갖는 형식 위에서도 Kähler 항등식 $[\Lambda,\bar{\partial}]=-i\partial^\ast$와 $[\Lambda,\partial]=i\bar{\partial}^\ast$가 성립함을 보인다. 임의의 점 $p$를 원점으로 하는 holomorphic coordinate와 $p$ 근방의 holomorphic frame $e$를 택하고 $h(e,e)=e^{-\varphi}$라 하자. $\log u=\frac{1}{2}\varphi(p)+\sum_j\frac{\partial\varphi}{\partial z_j}(p)z_j$인 holomorphic function $u$에 대하여 $e$를 $ue$로 바꾸면 $\varphi$는 $\varphi-2\Real\log u=O(\lvert z\rvert^2)$으로 바뀌므로, 처음부터 $\varphi=O(\lvert z\rvert^2)$이라 해도 된다. 그럼 $\theta=-\partial\varphi$는 $p$에서 $0$이다. $\ast$와 $\Lambda$를 $\ast(\alpha\otimes e)=\ast\alpha\otimes e$, $\Lambda(\alpha\otimes e)=\Lambda\alpha\otimes e$로 확장하면, Stokes 정리와 $\dd{h(s,t)}=h(\nabla s,t)+h(s,\nabla t)$에서 스칼라값 형식의 경우와 같이 $\partial^\ast=-\ast\bar{\partial}\ast$, $\bar{\partial}^\ast=-\ast\partial\ast$를 얻는다. 임의의 스칼라값 형식 $\alpha$에 대하여 $\bar{\partial}(\alpha\otimes e)=\bar{\partial}\alpha\otimes e$이고 $\partial(\alpha\otimes e)=(\partial\alpha+\theta\wedge\alpha)\otimes e$이므로, $p$에서 $L$의 값을 갖는 형식에 대한 두 항등식의 양변은 스칼라값 형식 $\alpha$에 대한 양변에 $e$를 곱한 것과 같다. 따라서 이들은 [§Kähler manifold, ⁋정리 12](/ko/math/complex_geometry/kahler_manifolds#thm12){: data-lid="s4273" }로부터 따라온다.

이제 $\partial^\ast=i[\Lambda,\bar{\partial}]$와 $\bar{\partial}^\ast=-i[\Lambda,\partial]$를 대입하면

$$
\begin{aligned}
\Delta_{\bar{\partial}}-\Delta_\partial&=-i\big(\bar{\partial}\Lambda\partial-\bar{\partial}\partial\Lambda+\Lambda\partial\bar{\partial}-\partial\Lambda\bar{\partial}\big)-i\big(\partial\Lambda\bar{\partial}-\partial\bar{\partial}\Lambda+\Lambda\bar{\partial}\partial-\bar{\partial}\Lambda\partial\big)\\
&=i\big((\partial\bar{\partial}+\bar{\partial}\partial)\Lambda-\Lambda(\partial\bar{\partial}+\bar{\partial}\partial)\big)=[i\Theta,\Lambda]
\end{aligned}
$$

이므로 원하는 항등식을 얻는다. 우리는 Kähler 형식을 $\omega=\frac{i}{2\pi}\Theta$로 택하였으므로 $[i\Theta,\Lambda]=2\pi[L_\omega,\Lambda]$이고, [§Hodge 이론, ⁋정리 13](/ko/math/complex_geometry/hodge_theory#thm13){: data-lid="ngsk3" }의 증명에서 본 것처럼 $[L_\omega,\Lambda]$는 $k$-형식 위에서 $k-n$을 곱하는 작용소이다. 따라서 $[i\Theta,\Lambda]$는 $(n,q)$-형식 위에서 $2\pi q$를 곱하는 작용소이다. $\alpha$가 $L$의 값을 갖는 $(n,q)$-차 조화형식이면 위 항등식과 $\alpha$의 $L^2$-내적을 취하여

$$
0 = (\Delta_{\bar{\partial}}\alpha, \alpha) = \lVert \partial^\ast\alpha \rVert^2 + \lVert \partial\alpha \rVert^2 + 2\pi q\lVert\alpha\rVert^2
$$

을 얻는다. 우변의 세 항은 모두 음이 아니고 $q>0$이므로 $\alpha=0$이다. 따라서 $H^q(X, K_X \otimes L) = 0$이다.
:::

이 소멸정리는 양의 line bundle $L$을 점점 더 큰 거듭제곱 $L^{\otimes k}$로 비틀면 더욱 강력해진다. $L$이 양이면 $L^{\otimes k}$의 곡률이 $k\Theta$로 $k$배 양정치이므로, $L^{\otimes k}$도 양의 line bundle이고 소멸정리가 그대로 적용된다. Canonical line bundle과의 텐서를 떼어내기 위해 $L^{\otimes k} \otimes K_X^{-1}$에 적용하자. $K_X^{-1}$의 계량을 하나 택하여 그 제1 Chern 형식을 $\kappa$라 하면 $L^{\otimes k}\otimes K_X^{-1}$의 제1 Chern 형식은 $k\omega_L+\kappa$이고, $X$가 콤팩트이므로 $k$가 충분히 클 때 이는 양정치이다. 따라서 이러한 $k$에 대하여 $H^q(X, K_X \otimes (L^{\otimes k} \otimes K_X^{-1})) = H^q(X, L^{\otimes k}) = 0$ ($q > 0$) 이 따라온다. 이 고차 cohomology의 소멸이 전역단면의 풍부함을 보장하는 메커니즘이며, embedding 논법의 기관차가 된다. 한편 이 정리는 smooth한 projective variety에 대한 대수적 Kodaira 소멸정리 ([\[대수다양체\] §고다이라 소멸정리, ⁋명제 1](/ko/math/algebraic_varieties/kodaira_vanishing#prop1){: data-lid="o95tx" }) 와 같은 결론을 준다. 그쪽은 smooth projective variety 위의 ample line bundle에 대한 진술이고, 여기서는 콤팩트 complex manifold 위의 양의 line bundle에 대하여 곡률과 조화형식을 써서 이를 증명하였다.

## Kodaira 매장정리

이제 주정리를 서술한다. 매장정리의 둘째 기둥은 소멸정리를 반복 적용하여 $L^{\otimes k}$ ($k \gg 0$) 의 전역단면이 사영매장을 정의하도록 만드는 것이다. 전역단면 공간을 $\Gamma(X, L^{\otimes k})$ ([\[대수다양체\] §선다발과 벡터다발, ⁋정의 15](/ko/math/algebraic_varieties/line_bundles#def15){: data-lid="30277" }) 라 하고, 기저 $s_0, \ldots, s_N$을 택하면 morphism

$$
\Phi_k : X \dashrightarrow \mathbb{CP}^N, \qquad x \mapsto [s_0(x) : \cdots : s_N(x)]
$$

가 section들이 동시에 소멸하지 않는 점들에서 정의된다. 이 $\Phi_k$가 모든 점에서 잘 정의되고(basepoint-free), 단사이며(점 분리), 도함수가 단사(tangent vector 분리)일 때 $\Phi_k$는 holomorphic embedding이 되고 $L^{\otimes k}$을 *very ample<sub>매우 풍부한</sub>* line bundle이라 부른다.

::: 정의 8
콤팩트 complex manifold $X$ 위의 holomorphic line bundle $M$이 *very ample<sub>매우 풍부한</sub>*이라는 것은, 전역 section들의 기저 $s_0, \ldots, s_N \in \Gamma(X, M)$로 정의되는 morphism $\Phi_M : X \rightarrow \mathbb{CP}^N$이 holomorphic embedding인 것, 곧 다음 세 조건을 만족하는 것이다.

1. *base-point freeness<sub>기저점 없음</sub>*: 각 점 $x$에서 어떤 $s_i$가 $s_i(x) \neq 0$이다. 따라서 $\Phi_M$이 $X$ 전체에서 정의된다.
2. *점 분리<sub>separation of points</sub>*: $x \neq y$이면 어떤 section이 $s(x) = 0$, $s(y) \neq 0$이 되어 $\Phi_M(x) \neq \Phi_M(y)$이다.
3. *separation of tangent vectors<sub>접벡터 분리</sub>*: 각 점 $x$에서 $\Phi_M$의 미분 $\dd{\Phi_M}\vert_x$가 단사이다.
:::

세 조건은 정확히 $\Phi_M$이 holomorphic injective immersion, 곧 콤팩트성과 함께 holomorphic embedding이 되기 위한 요구이다. (1)은 morphism이 어디서나 정의되게 하고, (2)는 단사성을, (3)은 몰입성을 보장한다. $X$가 콤팩트이므로 injective immersion은 곧 위상적 embedding이고, holomorphic injective immersion은 closed 복소 부분다양체로의 embedding이 된다. 따라서 $M$이 very ample이면 $X$는 $\Phi_M$을 통해 $\mathbb{CP}^N$의 closed 복소 부분다양체로 실현된다. $X$가 connected이면 뒤에서 볼 [정리 12](#thm12){: data-lid="g1xv9" }에 의하여 이는 smooth projective variety ([\[대수다양체\] §사영다양체, ⁋정의 3](/ko/math/algebraic_varieties/projective_varieties#def3){: data-lid="6fjbt" }) 이다. 세 분리 조건 각각을 section의 존재로 환원하면, 그 section의 존재가 다름 아닌 고차 cohomology의 소멸에서 나온다는 것이 매장정리 증명의 골자이다.

::: 정리 9 (Kodaira 매장정리)
$X$를 콤팩트 connected complex manifold라 하자. $X$ 위에 양의 line bundle $L$이 존재하면, 충분히 큰 모든 $k$에 대하여 $L^{\otimes k}$은 very ample이다. 따라서 $\Phi_{L^{\otimes k}} : X \hookrightarrow \mathbb{CP}^N$이 holomorphic embedding이고, $X$는 projective variety이다. 역으로 smooth projective variety는 양의 line bundle($\mathbb{CP}^N$의 $\mathcal{O}(1)$의 restriction)을 가진다. 곧 콤팩트 connected complex manifold $X$가 사영적인 것은 $X$ 위에 양의 line bundle이 존재하는 것과 동치이다.
:::

::: 증명
역방향부터 본다. $X \subseteq \mathbb{CP}^N$이 smooth한 projective variety이면, [예시 6](#ex6){: data-lid="ybpxa" }에서 $\mathcal{O}(1)$이 $\mathbb{CP}^N$ 위의 양의 line bundle이므로 그 restriction $\mathcal{O}(1)\vert_X$도 Fubini–Study 형식의 restriction을 곡률로 가져 양정치이다 ([§Kähler manifold, ⁋명제 9](/ko/math/complex_geometry/kahler_manifolds#prop9){: data-lid="jd0ng" }의 유도 Kähler 형식이 양정치). 따라서 $X$는 양의 line bundle을 가진다.

정방향을 보이기 위해서는 충분히 큰 $k$에서 $L^{\otimes k}$이 [정의 8](#def8){: data-lid="nzdsk" }의 세 조건을 만족함을 보여야 한다. $\dim_{\mathbb{C}}X=0$이면 $X$는 한 점이므로 자명하다. $n=\dim_{\mathbb{C}}X\geq 1$이라 하고, $\omega_L$을 $L$의 양의 제1 Chern 형식이라 하자. 한 점 $x$에서의 값을 지정하는 section을 찾으려면 $x$에서 소멸하는 holomorphic function들의 ideal sheaf $\mathcal{I}_x$에 대하여 $H^1(X,L^{\otimes k}\otimes\mathcal{I}_x)=0$이면 충분하다. $n=1$이면 $\mathcal{I}_x$는 line bundle이므로 [정리 7](#thm7){: data-lid="j9sbj" }을 쓸 수 있지만, $n\geq 2$이면 $x$는 함수 하나의 영점집합이 아니므로 $\mathcal{I}_x$가 line bundle이 아니다. 따라서 $x$를 blow-up하여 divisor로 바꾸고, 그 위에서 소멸정리를 적용한다.

*Blow-up.* $x$를 원점으로 하는 좌표 $z=(z_1,\ldots,z_n)$이 닫힌공 $\lVert z\rVert\leq r$의 근방에서 정의되어 있다 하고, $B_\rho=\{\lVert z\rVert<\rho\}$로 적자. $x$에서의 blow-up $\pi:\widetilde{X}\rightarrow X$는 $B_r$을

$$
\{(z,\ell)\in B_r\times\mathbb{CP}^{n-1}\mid z\in\ell\}
$$

로 바꾸어 얻는 complex manifold이고 ([\[대수다양체\] §유리사상, ⁋예시 12](/ko/math/algebraic_varieties/rational_maps#ex12){: data-lid="cx9o8" }), exceptional divisor는 $E=\pi^{-1}(x)\cong\mathbb{CP}^{n-1}$이다. $\ell=[1:v_2:\cdots:v_n]$인 곳에서 $z=(t,tv_2,\ldots,tv_n)$으로 두면 $(t,v_2,\ldots,v_n)$이 $\widetilde{X}$의 좌표이며 $E=\{t=0\}$이고, 다른 차트도 마찬가지이다. 이 좌표에서 $\pi^\ast(\dd{z_1}\wedge\cdots\wedge\dd{z_n})=t^{n-1}\dd{t}\wedge\dd{v_2}\wedge\cdots\wedge\dd{v_n}$이므로 [\[대수다양체\] §표준선다발, ⁋명제 12](/ko/math/algebraic_varieties/canonical_bundle#prop12){: data-lid="vggq1" }의 식 $K_{\widetilde{X}}=\pi^\ast K_X\otimes\mathcal{O}((n-1)E)$가 이 경우에도 성립한다. $n=1$이면 $\pi$는 항등사상이고 아래의 논증은 그대로 성립한다.

*$\mathcal{O}(-E)$의 계량.* $\sigma$를 $E$에서만 소멸하는 $\mathcal{O}(E)$의 표준 section이라 하고, $q:(z,\ell)\mapsto\ell$을 $\pi^{-1}(B_r)$에서 $\mathbb{CP}^{n-1}$로의 projection이라 하자. $(z,\ell)$에 $z\in\ell$을 대응시키는 것은 $q^\ast\mathcal{O}(-1)$의 section이고 위의 좌표에서 이는 frame $(1,v_2,\ldots,v_n)$의 $t$배이므로 $E$를 따라 한 번 소멸한다. 따라서 $\pi^{-1}(B_r)$ 위에서 $\mathcal{O}(E)\cong q^\ast\mathcal{O}(-1)$이고 이 isomorphism은 $\sigma$를 이 section으로 보낸다. 그러므로 $\mathcal{O}(-1)$의 표준 계량은 $\pi^{-1}(B_r)$ 위에서 $\lvert\sigma\rvert^2=\lVert z\rVert^2$인 $\mathcal{O}(E)$의 계량을 준다. $B_{r/2}$에서 $1$이고 $B_r$ 안에 compact support를 갖는, $\lVert z\rVert$만의 smooth function $\chi$를 택하면, $E$ 밖에서

$$
\lvert\sigma\rvert^2=\exp\big(\chi(z)\log\lVert z\rVert^2\big)
$$

으로 정의되는 계량은 $\pi^{-1}(B_{r/2})$에서 위의 계량과 같고 $B_r$ 밖에서는 $\lvert\sigma\rvert=1$이므로, $\widetilde{X}$ 전체에서 $\mathcal{O}(E)$의 smooth한 계량이다. 그 쌍대계량에 대한 $\mathcal{O}(-E)$의 제1 Chern 형식을 $\tau_x$라 하면 $E$ 밖에서 $\tau_x=\frac{i}{2\pi}\partial\bar{\partial}(\chi\log\lVert z\rVert^2)$이다. 따라서 $\tau_x$는 $\pi^{-1}(B_{r/2})$에서 $q^\ast\omega_{\mathrm{FS}}$이고 $B_r$ 밖에서 $0$이다.

*$x$에 무관한 상수.* 실 $(1,1)$-형식 $\eta$가 모든 실 tangent vector $v$에 대하여 $\eta(v,Jv)\geq 0$을 만족하는 것을 $\eta\geq 0$으로 적자. $X$를 유한 개의 차트 $U_a$와 closure가 $U_a$에 포함되는 compact set인 열린집합 $W_a\subseteq U_a$들로 덮고, $r$을 충분히 작게 잡아 모든 $a$와 $x\in W_a$에 대하여 $U_a$의 좌표에서 $x$를 중심으로 하는 반지름 $r$의 닫힌공이 $U_a$의 어떤 고정된 compact set $K_a$에 포함되게 하자. $x\in W_a$에 대한 위의 구성에는 $U_a$의 좌표를 $x$가 원점이 되도록 평행이동한 것을 쓴다. 그럼 $r/2\leq\lVert z\rVert\leq r$에서의 $\tau_x$는 $x$에 무관한 하나의 형식 $\frac{i}{2\pi}\partial\bar{\partial}(\chi\log\lVert z\rVert^2)$을 평행이동한 것이므로 그 계수가 $x$에 무관한 상수로 bounded이고, $K_a$ 위에서 $\omega_L$은 표준 계량의 Kähler 형식의 어떤 양의 상수배 이상이다. $\pi^{-1}(B_{r/2})$에서는 $\tau_x=q^\ast\omega_{\mathrm{FS}}\geq 0$이고 $B_r$ 밖에서는 $\tau_x=0$이므로, $x$에 무관한 상수 $C>0$이 존재하여 $\widetilde{X}$ 전체에서

$$
\tau_x+C\pi^\ast\omega_L\geq 0
$$

이다. 또 $K_X^{-1}$의 계량을 하나 택하고 그 제1 Chern 형식을 $\kappa$라 하면, $X$가 콤팩트이므로 $\kappa+c\omega_L\geq 0$인 상수 $c>0$이 존재한다.

*소멸.* $S$를 $X$의 한 점 또는 서로 다른 두 점의 집합이라 하고, $S$의 점들에서의 blow-up을 다시 $\pi:\widetilde{X}\rightarrow X$, 그 exceptional divisor들의 합을 $E=\sum_{x\in S}E_x$라 하자. $m\in\{1,2\}$에 대하여

$$
\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-mE)\otimes K_{\widetilde{X}}^{-1}=\pi^\ast(L^{\otimes k}\otimes K_X^{-1})\otimes\mathcal{O}(-m'E),\qquad m'=m+n-1
$$

이고, 위의 계량들에 대한 이 line bundle의 제1 Chern 형식은

$$
F=\pi^\ast(k\omega_L+\kappa)+m'\sum_{x\in S}\tau_x\geq(k-c-2m'C)\pi^\ast\omega_L+m'\sum_{x\in S}(\tau_x+C\pi^\ast\omega_L)
$$

이다. $k>c+2m'C$이면 우변의 각 항이 $\geq 0$이므로 $F\geq 0$이다. 나아가 $F(v,Jv)=0$이라 하면 $\pi^\ast\omega_L(v,Jv)=0$에서 $\dd{\pi}(v)=0$이다. $\pi$는 $E$ 밖에서 국소적으로 biholomorphic이므로 $v\neq 0$이라면 $v$는 어떤 $E_x$의 점에서의 벡터이고, 위의 좌표에서 $\dd{\pi}$의 kernel은 $\dd{t}=0$으로 주어지므로 $v$는 $E_x$의 tangent vector이다. 그런데 이때 $\tau_x(v,Jv)=0$이고, $E_x$ 근방에서 $\tau_x=q^\ast\omega_{\mathrm{FS}}$이며 $q\vert_{E_x}:E_x\rightarrow\mathbb{CP}^{n-1}$이 isomorphism이므로 $v=0$이 되어 모순이다. 따라서 $F$는 양정치이고, $\widetilde{X}$에 [정리 7](#thm7){: data-lid="rsccy" }을 적용하면

$$
H^1(\widetilde{X},\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-mE))=0,\qquad m=1,2
$$

를 얻는다. $m'\leq n+1$이고 $c$와 $C$는 $S$에 무관하므로, 이는 $k>c+2(n+1)C$인 모든 $k$와 모든 $S$에 대하여 성립한다. 이제 이러한 $k$를 고정하자.

*Base-point freeness와 점 분리.* $S=\{x,y\}$라 하자. $E$로의 restriction이 주는 exact sequence

$$
0\rightarrow\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-E)\rightarrow\pi^\ast L^{\otimes k}\rightarrow\pi^\ast L^{\otimes k}\vert_E\rightarrow 0
$$

의 long exact sequence와 $m=1$인 경우의 소멸에 의하여 $\Gamma(\widetilde{X},\pi^\ast L^{\otimes k})\rightarrow\Gamma(E,\pi^\ast L^{\otimes k}\vert_E)$는 전사이다. $\pi^\ast L^{\otimes k}\vert_{E_x}$는 $L^{\otimes k}_x$를 fiber로 갖는 trivial bundle이므로, 임의의 $(a,b)\in L_x^{\otimes k}\oplus L_y^{\otimes k}$에 대하여 $E_x$에서 상수 $a$이고 $E_y$에서 상수 $b$인 $\pi^\ast L^{\otimes k}$의 section $\tilde{s}$가 존재한다.

이러한 section은 $X$ 위의 section에서 온다. 일반적으로 $\tilde{s}$를 $\pi^\ast L^{\otimes k}$의 임의의 holomorphic section이라 하면, [§복소다양체, ⁋정리 14](/ko/math/complex_geometry/complex_manifolds#thm14){: data-lid="iin8k" }에 의하여 $\tilde{s}$는 각 $E_x$ 위에서 상수이다. $\pi$는 콤팩트 공간에서 Hausdorff space로의 전사인 연속함수이므로 quotient map이고, 따라서 $\tilde{s}=\pi^\ast s$인 $L^{\otimes k}$의 연속인 section $s$가 존재하며 $s$는 $S$ 밖에서 holomorphic이다. $x\in S$ 근방의 frame에 대한 $s$의 계수는 연속이고 $x$ 밖에서 holomorphic이므로, 변수 하나만 움직이는 각각의 복소 직선 위에서 연속이고 많아야 한 점을 제외한 곳에서 holomorphic이다. 한 변수 함수의 removable singularity에 의하여 이는 그 직선 위에서 holomorphic이고, [§복소다양체, ⁋정의 1](/ko/math/complex_geometry/complex_manifolds#def1){: data-lid="rr1ab" }에 의하여 $s$는 $x$에서도 holomorphic이다. 그러므로 restriction map

$$
\Gamma(X, L^{\otimes k}) \rightarrow L^{\otimes k}_x \oplus L^{\otimes k}_y
$$

은 전사이다. $(a,b)=(0,b)$, $b\neq 0$으로 두면 $x$와 $y$가 분리되고, $b$만 보면 $y$는 base point가 아니다. $x$와 $y$가 임의였으므로 [정의 8](#def8){: data-lid="yfrm9" }의 (1)과 (2)가 성립한다.

*Tangent vector의 분리.* $S=\{x\}$라 하고, $x$ 근방에서 $L^{\otimes k}$의 holomorphic frame $e$를 택하자. Exact sequence

$$
0\rightarrow\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-2E)\rightarrow\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-E)\rightarrow(\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-E))\vert_E\rightarrow 0
$$

과 $m=2$인 경우의 소멸에 의하여 $\Gamma(\widetilde{X},\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-E))\rightarrow\Gamma(E,(\pi^\ast L^{\otimes k}\otimes\mathcal{O}(-E))\vert_E)$는 전사이다. $\mathcal{O}(-E)$의 section은 $E$에서 소멸하는 함수이고 $\mathcal{O}(-2E)$의 section은 $E$를 따라 두 번 이상 소멸하는 함수이다. 임의의 선형형식 $a(z)=\sum_ja_jz_j$에 대하여 $\pi^\ast(ae)$는 $\pi^{-1}(B_r)$ 위에서 $E$에서 소멸하므로 우변의 원소를 정의한다. 따라서 $\widetilde{X}$ 전체에서 정의되고 $E$에서 소멸하며 $\pi^\ast(ae)$와의 차이가 $E$를 따라 두 번 이상 소멸하는 $\pi^\ast L^{\otimes k}$의 section이 존재하고, 앞에서와 같이 이는 $s(x)=0$인 $s\in\Gamma(X,L^{\otimes k})$의 pullback이다. $x$ 근방에서 $s=fe$로 쓰면 위의 좌표에서

$$
f(t,tv_2,\ldots,tv_n)-a(t,tv_2,\ldots,tv_n)=t(\dd{f_x}-a)(1,v_2,\ldots,v_n)+O(t^2)
$$

이 $t^2$으로 나누어떨어지므로 모든 $v_2,\ldots,v_n$에 대하여 $(\dd{f_x}-a)(1,v_2,\ldots,v_n)=0$이고, 따라서 $\dd{f_x}=a$이다. 즉 $s(x)=0$인 section의 $x$에서의 미분은 임의의 선형형식이 될 수 있다.

이제 $0\neq v\in T_x^{1,0}X$라 하자. $s_0(x)\neq 0$인 section $s_0$과, $s(x)=0$이고 $x$에서의 미분이 $v$에서 $0$이 아닌 section $s$를 택하면, $x$ 근방의 holomorphic function $s/s_0$의 $v$ 방향 미분은 $0$이 아니다. $s/s_0$은 $\mathbb{CP}^N$의 homogeneous coordinate들의 두 일차결합의 비와 $\Phi_{L^{\otimes k}}$의 합성이므로 $\dd{\Phi_{L^{\otimes k}}}\vert_x(v)\neq 0$이다. 따라서 [정의 8](#def8){: data-lid="c64xs" }의 (3)이 성립한다.

그러므로 $k>c+2(n+1)C$인 모든 $k$에 대하여 $L^{\otimes k}$은 very ample이다. 즉 $\Phi_{L^{\otimes k}} : X \hookrightarrow \mathbb{CP}^N$은 holomorphic embedding이고, $X$가 connected이므로 [정리 12](#thm12){: data-lid="wwptp" }에 의하여 $X$는 projective variety이다.
:::

이 정리에서 반드시 강조할 점은 embedding을 주는 것이 $L$ 자체가 아니라 그 충분히 큰 거듭제곱 $L^{\otimes k}$이라는 것이다. $L$의 전역 section은 embedding을 정의하기에 너무 적을 수 있으며, $k$를 키워 곡률을 $k$배로 양정치화해야 소멸정리가 충분한 section을 공급한다. 마찬가지로 embedding $\Phi_{L^{\otimes k}}$이 들어가는 사영공간의 차원 $N = \dim\Gamma(X, L^{\otimes k}) - 1$도 $k$에 따라 커진다. 정리의 결론은 어떤 $k$와 어떤 $N$에 대해 embedding이 존재한다는 것이지, 미리 정한 작은 $N$이나 $L$ 자체로 된다는 것이 아니다. 이 정리는 미분기하적 조건(곡률의 양정치성)에서 대수기하적 결론(사영성)을 끌어내며, 복소해석과 대수기하를 잇는 다리로서 콤팩트 complex manifold 이론의 정점에 놓인다.

## Hodge 다양체와 Chow 정리

매장정리의 가정인 양의 line bundle의 존재는, cohomology의 언어로 정수 Kähler 류의 존재로 번역된다. 이것이 정리를 위상적으로 검출 가능한 형태로 바꾸어 준다.

::: 정의 10
콤팩트 complex manifold $X$ 위의 Kähler 형식 $\omega$의 Kähler 류 $[\omega] \in H^2(X, \mathbb{R})$가 정수 cohomology의 image에 놓일 때, 곧

$$
[\omega] \in \Img\big( H^2(X, \mathbb{Z}) \rightarrow H^2(X, \mathbb{R}) \big)
$$

일 때, $\omega$를 *integral Kähler form<sub>정수 켈러 형식</sub>*, 그 류를 *integral Kähler class<sub>정수 켈러 류</sub>*라 한다. 정수 Kähler 류를 적어도 하나 갖는 콤팩트 complex manifold를 *Hodge manifold<sub>호지 다양체</sub>*라 한다.
:::

정수 Kähler 류의 조건은 양의 line bundle의 존재와 정확히 같은 내용이다. 제1 Chern 류 morphism $c_1 : \Pic(X) \rightarrow H^2(X, \mathbb{Z})$는 지수열의 연결사상이므로, 그 image는 $H^2(X,\mathbb{Z})\rightarrow H^2(X,\mathcal{O}_X)$의 kernel이다. 아래에서 보듯 Kähler 류가 정수류이면 그 정수계수의 representative는 이 kernel에 속하고, 따라서 어떤 line bundle $L$의 $c_1(L)$이다. 그 $L$의 곡률을 Kähler 형식과 맞추면 $L$이 양의 line bundle이 된다. 따라서 정수 Kähler 류의 존재와 양의 line bundle의 존재가 동치이고, 매장정리는 다음 따름정리로 다시 쓰인다.

::: 따름정리 11 (Kodaira 판정)
콤팩트 connected complex manifold $X$가 Hodge manifold이면, 곧 정수 Kähler 류를 가지면, $X$는 projective variety이다. 따라서 콤팩트 connected complex manifold가 사영적인 것은 그것이 Hodge manifold인 것과 동치이다.
:::

::: 증명
$X$가 정수 Kähler 류 $[\omega]$를 갖는다 하고, $H^2(X,\mathbb{R})$에서의 image가 $[\omega]$인 $\gamma\in H^2(X,\mathbb{Z})$를 택하자. 지수열의 long exact sequence

$$
\Pic(X)=H^1(X,\mathcal{O}_X^\ast)\rightarrow H^2(X,\mathbb{Z})\rightarrow H^2(X,\mathcal{O}_X)
$$

에서 $\gamma$의 $H^2(X,\mathcal{O}_X)$에서의 image가 $0$임을 보이면 $\gamma$는 어떤 line bundle에서 온다. 둘째 morphism은 inclusion $\mathbb{Z}\rightarrow\mathbb{C}\rightarrow\mathcal{O}_X$가 유도하는 것이므로 $H^2(X,\mathbb{C})\rightarrow H^2(X,\mathcal{O}_X)$를 계산하면 된다. 복소계수 smooth $k$-형식을 그 $(0,k)$-성분으로 보내는 projection $\Pi:\mathcal{A}^k\rightarrow\mathcal{A}^{0,k}$는, $\dd{\alpha}$의 $(0,k+1)$-성분이 $\bar{\partial}\Pi(\alpha)$이므로 $\Pi d=\bar{\partial}\Pi$를 만족하고, degree $0$에서 inclusion $\mathbb{C}\rightarrow\mathcal{O}_X$와 호환된다. 즉 $\Pi$는 $\mathbb{C}$의 fine resolution에서 $\mathcal{O}_X$의 fine resolution ([§돌보 코호몰로지, ⁋명제 8](/ko/math/complex_geometry/dolbeault_cohomology#prop8){: data-lid="pcqfy" }) 으로의 morphism이고, 따라서 $H^2(X,\mathbb{C})\rightarrow H^2(X,\mathcal{O}_X)\cong H^{0,2}_{\bar{\partial}}(X)$는 닫힌형식의 류를 그 $(0,2)$-성분의 류로 보낸다. $\omega$는 $(1,1)$-형식이므로 그 $(0,2)$-성분은 $0$이고, $\gamma$의 image는 $0$이다. 정수계수의 $c_1$은 연결사상에 부호를 붙인 것이므로, 필요하면 dual을 취하여 $c_1(L)=[\omega]$인 holomorphic line bundle $L$을 얻는다. 이와 같이 $(1,1)$-형식으로 대표되는 정수류가 모두 line bundle에서 온다는 것을 *Lefschetz의 $(1,1)$-류 정리*라 한다.

이제 $\omega$가 $c_1(L)$을 대표하는 Kähler 형식이므로, [정의 4](#def4){: data-lid="y43p5" } 뒤에서 [§Hodge 이론, ⁋보조정리 14](/ko/math/complex_geometry/hodge_theory#lem14){: data-lid="ys7t9" }를 써서 본 것처럼 $\omega = \frac{i}{2\pi}\Theta(L, h)$인 $L$의 계량 $h$가 존재하고, 따라서 [명제 5](#prop5){: data-lid="teuyf" }에 의해 $L$은 양의 line bundle이다. [정리 9](#thm9){: data-lid="y30sl" }를 적용하면 $X$는 projective variety이다. 역으로 projective variety는 $\mathcal{O}(1)$의 restriction으로 양의 line bundle을 가지고, 그 Kähler 류 $[\omega_{\mathrm{FS}}\vert_X] = c_1(\mathcal{O}(1)\vert_X)$가 정수류이므로 Hodge manifold이다.
:::

이 따름정리가 Kodaira 정리의 가장 쓰기 좋은 형태이다. 콤팩트 complex manifold가 사영적인지를 묻는 대신, 그 위에 정수 Kähler 류가 있는지만 확인하면 된다. 그런데 사영적이라는 결론에는 아직 미세한 간격이 있다. Embedding $X \hookrightarrow \mathbb{CP}^N$이 주는 것은 $X$가 $\mathbb{CP}^N$의 closed 복소 *해석적* 부분다양체라는 것이지, 곧바로 다항식으로 정의되는 대수적 부분다양체라는 것은 아니다. 이 간격을 메우는 것이 Chow의 정리이다. 여기서 complex manifold $M$의 *analytic subset*은, $M$의 각 점의 어떤 근방에서 유한 개의 holomorphic function의 공통 영점집합인 $M$의 closed subset을 말한다.

::: 정리 12 (Chow)
Complex projective space $\mathbb{CP}^N$의 closed 복소 해석적 부분집합은 모두 algebraic하다. 곧 유한 개의 homogeneous polynomial의 공통 영점으로 주어진다. 따라서 $\mathbb{CP}^N$에 holomorphic embedding된 콤팩트 connected complex manifold는 smooth한 projective algebraic variety이다.
:::

::: 증명
증명에는 *Remmert–Stein 정리*를 쓴다. 이는 complex manifold $M$의 analytic subset $S$와 $M\setminus S$의 analytic subset $A$에 대하여, $A$의 모든 irreducible component의 차원이 $\dim S$보다 크면 $A$의 $M$에서의 closure가 $M$의 analytic subset이라는 것이며, 우리는 이를 증명 없이 받아들인다.

$Z \subseteq \mathbb{CP}^N$을 공집합이 아닌 closed 복소 해석적 부분집합이라 하고, $p:\mathbb{C}^{N+1}\setminus\{0\}\rightarrow\mathbb{CP}^N$에 대하여 $\widehat{Z}=p^{-1}(Z)\cup\{0\}\subseteq \mathbb{C}^{N+1}$이라 하자. $p^{-1}(Z)$는 $\mathbb{C}^{N+1} \setminus \{0\}$의 analytic subset이고 원점을 지나는 직선에서 원점을 뺀 것들의 합집합이므로 그 각 성분의 차원이 $1$ 이상이다. 따라서 $M=\mathbb{C}^{N+1}$과 $S=\{0\}$에 Remmert–Stein 정리를 적용하면 $\widehat{Z}$는 $\mathbb{C}^{N+1}$의 analytic subset이다. 그러므로 원점을 중심으로 하는 열린공 $B$와 $B$ 위의 holomorphic function $g_1,\ldots,g_m$이 존재하여 $\widehat{Z}\cap B$는 $g_1,\ldots,g_m$의 공통 영점집합이다.

$B$ 위의 holomorphic function $g$가 $\widehat{Z}\cap B$에서 소멸한다 하고, 그 멱급수를 동차성분의 합 $g=\sum_{d\geq 0}g^{(d)}$로 쓰자. $z\in\widehat{Z}\cap B$이고 $\lvert t\rvert\leq 1$이면 $tz\in\widehat{Z}\cap B$이므로

$$
0=g(tz)=\sum_{d\geq 0}t^dg^{(d)}(z)
$$

이고, 이것이 $\lvert t\rvert\leq 1$인 모든 $t$에 대하여 성립하므로 모든 $d$에 대하여 $g^{(d)}(z)=0$이다. 즉 $g$의 각 동차성분은 $\widehat{Z}\cap B$에서 소멸하는 homogeneous polynomial이다. 이제 $g_1,\ldots,g_m$의 모든 동차성분들이 생성하는 $\mathbb{C}[\x_0,\ldots,\x_N]$의 ideal을 생각하면, polynomial ring은 Noetherian이므로 이 동차성분들 가운데 유한 개 $F_1,\ldots,F_r$이 이 ideal을 생성한다. $B$에서 $F_1,\ldots,F_r$이 모두 소멸하는 점에서는 $g_1,\ldots,g_m$의 모든 동차성분이 소멸하므로 $g_1,\ldots,g_m$도 소멸하고, 따라서 $\widehat{Z}\cap B$는 $B$에서의 $F_1,\ldots,F_r$의 공통 영점집합이다. $\widehat{Z}$와 $F_1,\ldots,F_r$의 공통 영점집합은 모두 스칼라곱에 닫혀 있으므로 $\mathbb{C}^{N+1}$ 전체에서도 이 둘은 같고, $Z = Z(F_1, \ldots, F_r)$는 사영대수적 집합 ([\[대수다양체\] §사영다양체, ⁋정의 3](/ko/math/algebraic_varieties/projective_varieties#def3){: data-lid="164uv" }) 이다.

마지막으로 $Z$가 embedding된 콤팩트 connected complex manifold라 하고 $Z=Z_1\cup Z_2$를 두 algebraic set의 합집합이라 하자. $Z_1\neq Z$이면 $Z\setminus Z_1$은 $Z$의 공집합이 아닌 열린집합이고 $Z_2$에 포함된다. $Z_2$를 정의하는 homogeneous polynomial을 $Z$의 국소좌표에서 본 holomorphic function은 이 열린집합에서 소멸하므로, $Z$가 connected라는 것과 [§복소다양체, ⁋명제 13](/ko/math/complex_geometry/complex_manifolds#prop13){: data-lid="s2sqo" }의 증명에서 쓴 논법에 의하여 $Z$ 전체에서 소멸한다. 따라서 $Z=Z_2$이고 $Z$는 irreducible이다. 복소 부분다양체인 algebraic set이 대수적인 의미에서도 smooth하다는 것은 증명 없이 받아들인다.
:::

Chow 정리와 매장정리를 합치면 결론이 깔끔해진다. Hodge manifold는 어떤 $\mathbb{CP}^N$에 holomorphic embedding되고, Chow 정리에 의해 그 image는 homogeneous polynomial로 정의되는 smooth projective algebraic variety이다. 곧 사영 complex manifold와 projective algebraic variety가 같은 대상이 되어, 복소해석적으로 정의된 Hodge manifold가 순수 대수기하의 대상으로 옮겨진다. 이것이 콤팩트 Kähler manifold와 projective algebraic variety 사이의 경계를 정확히 그어 준다. 이 대응은 공간을 넘어 그 위의 sheaf로 이어지는데, projective variety 위의 algebraic coherent sheaf와 해석적인 coherent sheaf가 cohomology까지 포함하여 서로 대응한다는 Serre의 결과를 *GAGA*라 부른다.

## 예시

Kodaira 판정의 힘은 사영성과 비사영성을 가르는 구체적인 예에서 드러난다. 가장 먼저 보았던 complex projective space는 자명한 양의 예이다.

::: 예시 13 ($\mathbb{CP}^n$과 그 부분다양체)
[예시 6](#ex6){: data-lid="zf803" }에서 $\mathbb{CP}^n$은 양의 line bundle $\mathcal{O}(1)$을 가지므로 [정리 9](#thm9){: data-lid="nop7e" }에 의해 사영적이다. 이는 동어반복에 가깝지만, 그 부분다양체로 가면 내용이 생긴다. $\mathbb{CP}^n$의 smooth closed 복소 부분다양체 $Y$는 $\mathcal{O}(1)\vert_Y$를 양의 line bundle로 물려받으므로 ([§Kähler manifold, ⁋명제 9](/ko/math/complex_geometry/kahler_manifolds#prop9){: data-lid="kbb05" }), 다시 사영적이다. 곧 사영공간의 smooth analytic submanifold는 전부 projective algebraic variety이며, 이는 [정리 12](#thm12){: data-lid="vekms" }의 한 특수경우이기도 하다.
:::

대조적인 예가 복소토러스이다. 모든 복소토러스는 Kähler이지만 ([§Kähler manifold, ⁋예시 7](/ko/math/complex_geometry/kahler_manifolds#ex7){: data-lid="5ru0g" }), 사영적인 것은 그 가운데 일부뿐이다.

::: 예시 14 (복소토러스와 abelian variety)
Lattice $\Lambda \subseteq \mathbb{C}^n$에 의한 복소토러스 $T = \mathbb{C}^n/\Lambda$를 ([§복소다양체, ⁋예시 7](/ko/math/complex_geometry/complex_manifolds#ex7){: data-lid="249om" }) 생각하자. [따름정리 11](#cor11){: data-lid="gk2gt" }에 의해 $T$가 사영적인 것은 정수 Kähler 류를 갖는 것과 동치이다. $\omega$가 $T$ 위의 정수 Kähler 형식이라 하고, $a\in T$에 의한 평행이동을 $t_a$라 하자. 전체 부피가 $1$인 평행이동 불변 측도에 대하여 평균 $\int_Tt_a^\ast\omega\dd{a}$를 취하면 이는 평행이동 불변인 양의 닫힌 $(1,1)$-형식이고, 각 $t_a$가 항등사상과 homotopic하므로 그 류는 $[\omega]$이다. 따라서 평행이동 불변인 정수 Kähler 형식이 존재하는지만 보면 충분하다. 이러한 형식은 $\mathbb{C}^n$ 위의 상수계수 형식이므로 양의 정부호 Hermitian form $H$에 대하여 $-\Img H$로 주어진다. $H_2(T,\mathbb{Z})$는 $\Lambda$의 두 원소 $\lambda_1,\lambda_2$가 정하는 $2$차원 토러스들의 류로 생성되고, 이 토러스 위에서 상수계수 형식 $-\Img H$의 적분은 $-\Img H(\lambda_1,\lambda_2)$이다. $H^2(T,\mathbb{Z})$에는 torsion이 없으므로, 이 류가 정수류인 것은 $\Img H$가 $\Lambda\times\Lambda$ 위에서 정수값을 갖는 것과 동치이다. 이 조건이 *Riemann bilinear relations<sub>리만 쌍선형 관계</sub>*이다. Riemann 관계를 만족하는 양의 정부호 $H$가 존재할 때, 그리고 오직 그때 $T$는 사영적이며 이러한 $T$를 *abelian variety<sub>아벨 다양체</sub>*라 한다.

차원 $n = 1$에서는 $\Lambda=\mathbb{Z}\lambda_1+\mathbb{Z}\lambda_2$에 대하여 $H(u,v)=u\bar{v}/\lvert\Img(\lambda_1\bar{\lambda}_2)\rvert$로 두면 $\Img H(\lambda_1,\lambda_2)=\pm 1$이므로 모든 lattice가 Riemann 관계를 만족하고, 모든 복소토러스가 타원곡선으로 사영적이다.

그러나 $n \geq 2$에서는 일반적인 lattice $\Lambda$가 Riemann 관계를 만족하는 $H$를 전혀 허용하지 않는다. $\Lambda$를 그 basis가 정하는 isomorphism $P:\mathbb{R}^{2n}\rightarrow\mathbb{C}^n$, $P(\mathbb{Z}^{2n})=\Lambda$로 나타내면, 이러한 $P$들은 $n\times 2n$ 복소행렬들의 공간의 열린집합 $\mathcal{U}$를 이룬다. $\Lambda$ 위에서 정수값을 갖는 $H$가 있으면 $E=P^\ast\Img H$는 $\mathbb{Z}^{2n}$ 위의 $0$이 아닌 정수 반대칭형식이고, $J=P^{-1}\circ i\circ P$에 대하여 $E(Ju,Jv)=E(u,v)$이다. 하나의 $E\neq 0$을 고정하면, 이 조건은 $E$의 $(0,2)$-성분이 $0$인 것, 곧 $P$를 $\mathbb{C}^{2n}$으로 $\mathbb{C}$-선형으로 확장한 것의 kernel 위에서 $E$가 $0$인 것과 동치이다. 이 kernel의 basis를 국소적으로 $P$의 성분들의 holomorphic function으로 택할 수 있으므로, 조건을 만족하는 $P$들의 집합 $\mathcal{U}_E$는 $\mathcal{U}$의 analytic subset이다.

$\mathcal{U}$는 $P$가 표준적인 방향을 보존하는지에 따라 두 개의 connected component로 나뉘고, $\mathcal{U}_E$는 그 어느 것도 포함하지 않는다. 실제로 $E\neq 0$이고 $2n\geq 4$이므로 $E(u',v')\neq 0$인 $\mathbb{R}^{2n}$의 basis $u,v,u',v',w_1,\ldots,w_{2n-4}$를 택할 수 있고, $u'$을 큰 상수배로 바꾸어 $\lvert E(u',v')\rvert>\lvert E(u,v)\rvert$이게 할 수 있다. $Ju=u'$, $Jv=v'$이고 $w_{2j-1}$을 $w_{2j}$로 보내는 $J$에 대하여 $E(Ju,Jv)\neq E(u,v)$이고, $u$를 $-u$로 바꾸면 같은 성질을 가지면서 반대의 방향을 정하는 $J$를 얻는다. 한편 $\mathcal{U}_E$를 정의하는 holomorphic function들이 어떤 열린집합에서 모두 $0$이면 [§복소다양체, ⁋명제 13](/ko/math/complex_geometry/complex_manifolds#prop13){: data-lid="fcdkm" }의 증명에서 쓴 논법에 의하여 이를 포함하는 connected component 전체가 $\mathcal{U}_E$에 포함되므로, $\mathcal{U}_E$는 interior를 갖지 않는다. 따라서 $\mathcal{U}_E$는 국소적으로 항등적으로 $0$이 아닌 holomorphic function의 영점집합에 포함되고, 그러므로 measure zero이다. 정수 반대칭형식 $E$는 가산 개뿐이므로 모든 $\mathcal{U}_E$의 합집합도 measure zero이고, 그 밖의 $\Lambda$는 Riemann 관계를 만족하는 $H$를 갖지 않는다. 따라서 *generic complex torus*는 양의 line bundle을 갖지 않아 사영적이지 않다. 이것이 Kähler이면서 사영적이지 않은 콤팩트 complex manifold의 가장 표준적인 예이며, Kodaira 판정이 빈 정리가 아님을 보여 준다.
:::

마지막으로 사영성과 비사영성이 한 부류 안에서 갈리는 더 미묘한 예가 K3 곡면이다.

::: 예시 15 (K3 곡면)
복소차원 $2$의 콤팩트 complex manifold 가운데 canonical line bundle이 자명하고($K_X \cong \mathcal{O}_X$) 첫 Betti 수가 $0$인 단일연결 곡면을 *K3 surface<sub>K3 곡면</sub>*라 한다 (사영적인 경우의 정의는 [\[대수다양체\] §K3 Surfaces, ⁋정의 1](/ko/math/algebraic_varieties/k3_surfaces#def1){: data-lid="u4xpa" }). 모든 K3 곡면은 Kähler manifold이지만, 모든 K3 곡면이 사영적인 것은 아니다. 이 예시에서는 K3 곡면이 Kähler라는 것을 비롯하여 K3 곡면과 콤팩트 complex surface에 대해 알려진 사실들을 증명 없이 받아들인다. K3 곡면 위에는 $H^2(X, \mathbb{Z})$ 안에 $(1,1)$-류로 놓이는 정수류, 곧 Néron–Severi lattice가 있다. 콤팩트 complex surface는 $c_1(L)^2 > 0$인 holomorphic line bundle $L$을 가지면 사영적이므로, 이 lattice 안에 양의 자기교차를 갖는 류가 존재하면 그 곡면은 사영적이다. 역으로 사영적인 K3 곡면은 [따름정리 11](#cor11){: data-lid="m7e1u" }에 의해 정수 Kähler 류를 가지며, 그 자기교차는 양수이다. $K_X$가 자명하므로 $H^{2,0}(X)$는 $1$차원이고, $H^2(X,\mathbb{Z})$를 고정된 lattice와 동일시하였을 때 직선 $H^{2,0}(X)\subseteq H^2(X,\mathbb{C})$를 $X$의 *period<sub>주기</sub>*라 한다. 정수류 $\gamma$가 $(1,1)$-류인 것은 $\gamma$가 이 직선과 직교하는 것과 동치이므로, Néron–Severi lattice는 주기로 결정된다. Generic K3 곡면은 $H^{1,1}$과 $H^2(X, \mathbb{Z})$의 교집합이 자명하여 정수 Kähler 류를 갖지 못해 비사영이고, 주기를 specialize하여 자기교차가 양수인 정수 $(1,1)$-류가 나타나면 사영 K3 곡면이 된다. 곧 K3 곡면의 사영성은 주기에 대한 가산개 조건으로, 사영 K3는 비사영 K3로 이루어진 연속체 안에서 조밀하지만 측도 $0$인 부분을 이룬다. 이는 Kodaira 판정이 한 변형족 안에서 사영성을 정밀하게 가려내는 방식을 보여 주는 예이다.
:::

세 예시는 Kodaira 정리의 내용을 단계적으로 드러낸다. $\mathbb{CP}^n$과 그 부분다양체는 정리의 충분성을 자명하게 실현하고, 복소토러스는 Kähler와 사영 사이의 진정한 간격을 양의 line bundle의 부재로 설명하며, K3 곡면은 그 간격이 한 다양체족 안에서 주기의 산술로 갈린다는 것을 보여 준다. 이들을 관통하는 원리는 한결같다. 콤팩트 complex manifold의 사영성은 곡률이 Kähler가 되는 양의 line bundle, 동치로 정수 Kähler 류의 존재로 완전히 결정된다.

---

**참고문헌**

**[Griffiths–Harris]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Huybrechts]** D. Huybrechts, *Complex Geometry: An Introduction*, Springer, 2005.  
**[Wells]** R. O. Wells, *Differential Analysis on Complex Manifolds*, 3rd ed., Springer, 2008.  
**[Demailly]** J.-P. Demailly, *Complex Analytic and Differential Geometry*, 2012.  
**[Voisin]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry I*, Cambridge University Press, 2002.
