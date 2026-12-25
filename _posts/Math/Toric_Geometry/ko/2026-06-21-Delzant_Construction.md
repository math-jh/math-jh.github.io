---
title: "Delzant 구성"
description: "symplectic toric manifold와 Delzant polytope을 정의하고 Delzant 정리를 서술한다. 사교 축약 구성과 toric variety와의 대응을 정리한다."
excerpt: "Delzant polytope, Delzant 정리, 사교 축약에 의한 구성"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/delzant_construction
sidebar: 
    nav: "toric_geometry-ko"

date: 2026-06-21
weight: 9

published: false
---

[\[사교기하학\] §운동량 사상, ⁋정리 10](/ko/math/symplectic_geometry/moment_map#thm10){: data-lid="rxibk" }은 compact connected symplectic manifold 위의 torus action이 Hamiltonian일 때 그 운동량 사상의 image가 볼록 다면체가 됨을 말한다. 작용하는 torus의 차원이 variety의 절반, 즉 가능한 가장 큰 차원에 이르는 극단적인 경우에 이 대응은 완벽해진다. 이때 variety는 운동량 다면체에 의해 그 사교 구조와 action까지 통째로 복원되며, 거꾸로 다면체가 만족해야 할 조합론적 조건도 정확히 결정된다. 이것이 1988년 Delzant가 증명한 정리이며, symplectic 기하의 한 부류 전체를 순전히 볼록 다면체의 데이터로 번역한다.

이 글에서 우리는 먼저 그 대응에 참여하는 variety와 다면체를 각각 *symplectic toric manifold*와 *Delzant polytope*로 정의하고, Delzant 정리를 서술한다. 정리의 핵심은 임의의 Delzant 다면체로부터 실제로 symplectic toric manifold를 만들어 내는 구성에 있다. 이 구성은 다면체의 $d$개 facet이 결정하는 short exact sequence $0\rightarrow N\rightarrow\mathbb{T}^d\rightarrow\mathbb{T}^n\rightarrow0$의 subtorus $N$을 $\mathbb{C}^d$의 표준 Hamiltonian action에 제한하고, 이를 [\[사교기하학\] §사교 축약, ⁋정리 2](/ko/math/symplectic_geometry/symplectic_reduction#thm2){: data-lid="em5as" }의 사교 축약으로 나누어 variety를 얻는 것이다. 끝으로 같은 다면체가 [§토릭 다양체의 정의](/ko/math/toric_geometry/toric_varieties){: data-lid="5qo6p" }에서 다룬 대수기하의 projective toric variety도 결정한다는 점을 정리하고, $\mathbb{CP}^n$과 $\mathbb{CP}^1\times\mathbb{CP}^1$, Hirzebruch surface를 예시로 든다.

## Symplectic toric manifold와 Delzant 다면체

운동량 다면체가 variety를 완전히 결정하려면 torus의 차원이 충분히 커야 한다. $2n$차원 connected symplectic manifold $(M,\omega)$ 위에서 효과적인 Hamiltonian action을 하는 torus $T$의 차원은 많아야 $n$이다. $T$가 abelian이므로 운동량 사상 $\mu$는 $T$-불변이고, 임의의 $X,Y\in\mathfrak{t}$에 대하여 $\omega(X_M,Y_M)=\dd{\mu}^X(Y_M)=0$이다. 즉 각 orbit의 tangent space는 isotropic이므로 orbit의 차원은 $n$ 이하이다. 한편 $T$의 자명하지 않은 closed subgroup $H$의 fixed point set $M^H$은 closed submanifold이고, action이 효과적이므로 $M$ 전체가 아니어서 interior가 비어 있다. $T$의 closed subgroup은 countable하게 많으므로 Baire category theorem에 의해 어느 $M^H$에도 속하지 않는 점이 있고, 이 점의 stabilizer는 자명하므로 그 orbit의 차원은 $\dim T$이다. 이제 이 최대치에 도달하는 action을 따로 이름 붙인다.

::: 정의 1
$(M,\omega)$를 차원 $2n$의 compact connected symplectic manifold라 하자. $n$차원 torus $\mathbb{T}^n=(S^1)^n$이 $M$ 위에 운동량 사상 $\mu:M\rightarrow(\mathfrak{t}^n)^\ast$을 갖는 *효과적<sub>effective</sub>* [\[사교기하학\] §운동량 사상, ⁋정의 2](/ko/math/symplectic_geometry/moment_map#def2){: data-lid="sb27j" }의 Hamiltonian action을 할 때, 네 쌍 $(M,\omega,\mathbb{T}^n,\mu)$을 *symplectic toric manifold<sub>사교 토릭 다양체</sub>*라 부른다. 여기서 action이 효과적이라는 것은 모든 점을 고정하는 원소가 항등원뿐인 것, 즉 $\mathbb{T}^n\rightarrow\Diff(M)$이 단사인 것이다.
:::

Torus의 차원 $n$이 정확히 $(\dim M)/2$이라는 점이 결정적이다. 효과성은 이 action이 더 작은 torus의 action으로 환원되지 않음을, 즉 $\mathbb{T}^n$ 전체가 실질적으로 움직임을 보장한다. 두 symplectic toric manifold $(M_1,\omega_1,\mathbb{T}^n,\mu_1)$과 $(M_2,\omega_2,\mathbb{T}^n,\mu_2)$이 *isomorphic*하다는 것은, $\mathbb{T}^n$-동변인 symplectomorphism $\varphi:M_1\rightarrow M_2$, 즉 $\varphi^\ast\omega_2=\omega_1$이고 action과 commute하는 diffeomorphism이 존재하여 $\mu_2\circ\varphi=\mu_1$이 성립하는 것이다. 운동량 사상은 [\[사교기하학\] §운동량 사상, ⁋명제 4](/ko/math/symplectic_geometry/moment_map#prop4){: data-lid="52160" }에 의해 상수만큼의 자유도를 가지므로, 다면체를 평행이동시키는 자유도를 허용하여 $\mu_2\circ\varphi=\mu_1+\text{(상수)}$까지 같은 것으로 본다.

이제 다면체 쪽의 조건을 정한다. 볼록성 정리는 운동량 다면체가 볼록임만을 주지만, action이 효과적이고 차원이 최대일 때는 각 꼭짓점에서의 국소 모형이 다면체에 강한 정수론적 제약을 부과한다. 이 제약을 추출한 것이 다음 정의이다.

::: 정의 2
$\mathbb{R}^n$의 convex polytope $\Delta$가 *Delzant polytope<sub>델잔트 다면체</sub>*라는 것은 다음 세 조건을 만족하는 것이다.

1. (*simple*) 각 꼭짓점에서 정확히 $n$개의 facet이 만난다 (동치로, $n$개의 모서리가 만난다).
2. (*rational<sub>유리</sub>*) 각 꼭짓점에서 만나는 모서리들의 방향을 $\mathbb{Z}^n$의 원소인 primitive vector $v_1,\ldots,v_n\in\mathbb{Z}^n$으로 택할 수 있다.
3. (*smooth*, 또는 *unimodular*) 각 꼭짓점에서 위 $v_1,\ldots,v_n$을 $\mathbb{Z}^n$의 $\mathbb{Z}$-basis가 되도록 택할 수 있다.
:::

세 조건은 점점 강해지는 정수론적 매끄러움의 단계이다. 조건 1은 꼭짓점이 $n$개의 facet의 횡단 교차로만 생김을 요구하여, 가령 정팔면체의 꼭짓점처럼 $n$개보다 많은 facet이 모이는 경우를 배제한다. 조건 3은 꼭짓점에서 나가는 $n$개의 모서리 방향이 lattice의 basis를 이룬다는 것으로, 동치로는 그 $n$개의 primitive 벡터를 열로 갖는 $n\times n$ 행렬의 행렬식이 $\pm1$이라는 조건이다.

{% diagram Math/Toric_Geometry/Delzant_Construction-1.svg width="21.87em" alt="Delzant 조건 3의 의미: 꼭짓점의 두 모서리 벡터가 Z^2의 basis이면(det=1) 그 평행사변형에 다른 lattice point가 없고, det=2이면 그 안에 lattice point가 하나 더 있어 smooth가 아니다" %}

이는 [§토릭 다양체의 정의, ⁋명제 11](/ko/math/toric_geometry/toric_varieties#prop11){: data-lid="k2r9m" }에서 maximal cone의 generator들이 lattice의 basis일 때 toric variety가 smooth였던 조건과 정확히 같은 형태이며, 실제로 두 매끄러움은 같은 대응의 양면이다.

::: 참고 3
조건 3은 각 꼭짓점 $p$에서의 국소 모형을 표준화한다. 꼭짓점 $p$에서 만나는 $n$개의 facet의 안쪽을 향하는 primitive 법선 벡터 $u_1,\ldots,u_n\in\mathbb{Z}^n$이 lattice의 basis를 이룰 때, 다면체는 $p$ 근방에서 표준 양사분면 $\mathbb{R}_{\geq0}^n$의 평행이동과 $\GL(n;\mathbb{Z})$ 변환으로 옮겨진다. 이 표준 모형이 아래 구성에서 각 꼭짓점에 대응하는 부분이 정확히 $\mathbb{C}^n$의 표준 toric chart가 되도록 보장하며, 그것이 결과 variety의 smoothness의 근원이다. Simple·rational만 만족하고 smooth가 깨지면 같은 구성이 smooth variety 대신 symplectic orbifold를 낳는다.
:::

## Delzant 정리

이제 두 부류를 잇는 정리를 서술한다. 정리는 대응의 존재와 유일성을 한꺼번에 주장한다. 즉 모든 symplectic toric manifold는 Delzant polytope을 운동량 다면체로 가지며, 다면체가 variety를 동형을 무시하고 결정하고, 거꾸로 모든 Delzant polytope이 이렇게 실현된다.

::: 정리 4 (Delzant)
대응

$$(M,\omega,\mathbb{T}^n,\mu)\mapsto\mu(M)$$

은 symplectic toric manifold의 isomorphism class와, 평행이동을 무시한 Delzant polytope 사이의 전단사이다. 구체적으로 다음이 성립한다.

1. 임의의 symplectic toric manifold $(M,\omega,\mathbb{T}^n,\mu)$의 운동량 다면체 $\Delta=\mu(M)$은 Delzant polytope이다.
2. 두 symplectic toric manifold가 isomorphic할 필요충분조건은 그 운동량 다면체가 평행이동으로 일치하는 것이다.
3. 임의의 Delzant polytope $\Delta\subseteq\mathbb{R}^n$에 대하여, $\mu(M)=\Delta$인 symplectic toric manifold $(M_\Delta,\omega_\Delta,\mathbb{T}^n,\mu_\Delta)$이 존재한다.
:::

세 주장 가운데 가장 내용이 풍부한 것은 존재성 3이다. 1은 [참고 3](#rmk3){: data-lid="172y7" }의 모형에 대응하는 fixed point 근방의 $\mathbb{T}^n$-동변 표준형에서 나오고, 2는 여기에 더하여 $\Delta$의 각 점 근방에서 얻은 국소적인 isomorphism들을 $\Delta$ 전체 위에서 이어붙이는 논증을 필요로 한다. 우리는 1과 2를 증명 없이 받아들인다. 반면 3은 주어진 조합론적 데이터로부터 실제로 variety를 만들어야 하며, 우리는 이를 [정리 6](#thm6){: data-lid="nh54t" }에서 증명한다. 구성의 출발점은 다면체의 facet들이 주는 선형 데이터를 short exact sequence로 묶는 것이다.

## Facet 데이터와 부분 torus

Delzant polytope $\Delta\subseteq\mathbb{R}^n$이 $d$개의 facet을 갖는다고 하자. 각 facet $F_i$는 안쪽을 향하는 primitive 법선 벡터 $u_i\in\mathbb{Z}^n$과 실수 $\lambda_i\in\mathbb{R}$로 결정되는 반공간 $\{x\in\mathbb{R}^n\mid\langle x,u_i\rangle\geq-\lambda_i\}$의 boundary에 놓이며, 따라서 다면체는

$$\Delta=\{x\in\mathbb{R}^n\mid\langle x,u_i\rangle\geq-\lambda_i,\ i=1,\ldots,d\}$$

로 적힌다. 이 facet 법선들이 구성의 모든 선형 데이터를 담는다. 법선 벡터들을 모아 morphism

$$\beta:\mathbb{R}^d\rightarrow\mathbb{R}^n,\qquad \beta(e_i)=u_i$$

을 정의하자. 여기서 $e_1,\ldots,e_d$은 $\mathbb{R}^d$의 표준 basis이다. $\Delta$의 한 꼭짓점에서 만나는 $n$개의 facet의 법선을 $u_1,\ldots,u_n$이라 하고, 이 꼭짓점에서 나가는 모서리 가운데 $F_i$에 놓이지 않는 것의 방향을 $v_i$라 하자. $v_i$는 $i\neq j$인 $F_j$ 위에 놓이므로 $\langle v_i,u_j\rangle=0$이고, $\Delta$의 안쪽을 향하므로 $\langle v_i,u_i\rangle>0$이다. [정의 2](#def2){: data-lid="b0g5v" }의 조건 3에 의해 $v_1,\ldots,v_n$은 $\mathbb{Z}^n$의 basis이므로 $u_i$는 그 dual basis의 $i$번째 원소의 양의 정수배이고, $u_i$가 primitive이므로 dual basis의 원소와 같다. 즉 Delzant polytope의 각 꼭짓점에서 만나는 $n$개의 facet의 법선은 $\mathbb{Z}^n$의 basis를 이룬다. 특히 $\beta$은 $\mathbb{Z}^d$을 $\mathbb{Z}^n$ 위로 보내는 전사이다. 다음 보조정리가 이 전사성을 정확히 만들고 subtorus를 추출한다.

::: 보조정리 5
$\Delta$이 $d$개 facet을 갖는 Delzant polytope이고 $\beta:\mathbb{Z}^d\rightarrow\mathbb{Z}^n$이 $\beta(e_i)=u_i$로 주어진다고 하자. 그럼 $\beta$은 전사이며, 그 kernel $\mathfrak{n}:=\ker\beta\subseteq\mathbb{Z}^d$은 rank $d-n$의 자유 subgroup이고 $\mathbb{Z}^d$의 direct sum 인자(direct summand)이다. 따라서 $\beta$을 실수계수로 확장한 $\beta:\mathbb{R}^d\rightarrow\mathbb{R}^n$은 short exact sequence

$$0\rightarrow\mathfrak{n}_\mathbb{R}\rightarrow\mathbb{R}^d\overset{\beta}{\rightarrow}\mathbb{R}^n\rightarrow0$$

을 주고, 이를 quotient torus로 지수화하면 short exact sequence

$$0\rightarrow N\rightarrow\mathbb{T}^d\overset{\bar{\beta}}{\rightarrow}\mathbb{T}^n\rightarrow0$$

을 얻는다. 여기서 $\mathbb{T}^k=\mathbb{R}^k/\mathbb{Z}^k$이고 $N=\mathfrak{n}_\mathbb{R}/\mathfrak{n}$은 차원 $d-n$의 subtorus이다.
:::
::: 증명
$\Delta$의 한 꼭짓점 $p$을 택하면, simple 조건에 의해 $p$에서 정확히 $n$개의 facet $F_{i_1},\ldots,F_{i_n}$이 만나고, smooth 조건에 의해 그 법선 $u_{i_1},\ldots,u_{i_n}$은 $\mathbb{Z}^n$의 $\mathbb{Z}$-basis를 이룬다. 이 $n$개의 벡터가 이미 $\beta(\mathbb{Z}^d)$ 안에서 $\mathbb{Z}^n$ 전체를 생성하므로 $\beta$은 전사이다.

전사인 $\mathbb{Z}$-module morphism $\beta:\mathbb{Z}^d\rightarrow\mathbb{Z}^n$에 대하여, $\mathbb{Z}^n$이 자유이므로 short exact sequence $0\rightarrow\ker\beta\rightarrow\mathbb{Z}^d\rightarrow\mathbb{Z}^n\rightarrow0$은 분할된다. 따라서 $\mathbb{Z}^d\cong\ker\beta\oplus\mathbb{Z}^n$이고 $\mathfrak{n}=\ker\beta$은 rank $d-n$의 자유 direct sum 인자이다. 이 분해에 $-\otimes_\mathbb{Z}\mathbb{R}$을 취하면 $\mathbb{R}^d\cong\mathfrak{n}_\mathbb{R}\oplus\mathbb{R}^n$이므로 실수계수 exact sequence도 곧바로 따라온다.

마지막으로 functor $V\mapsto V/(\text{격자})$을 적용한다. $\mathfrak{n}$이 $\mathbb{Z}^d$의 direct sum 인자이므로 $N=\mathfrak{n}_\mathbb{R}/\mathfrak{n}$은 $\mathbb{T}^d=\mathbb{R}^d/\mathbb{Z}^d$의 closed subtorus이고, quotient $\mathbb{T}^d/N$은 $\mathbb{R}^n/\mathbb{Z}^n=\mathbb{T}^n$과 isomorphic하다. 분할성 덕분에 torsion이 생기지 않아 $N$은 연결된 차원 $d-n$의 torus이며, 지수화한 열 $0\rightarrow N\rightarrow\mathbb{T}^d\rightarrow\mathbb{T}^n\rightarrow0$이 완전하다.
:::

이 exact sequence가 구성의 척추이다. 큰 torus $\mathbb{T}^d$은 곧 $\mathbb{C}^d$ 위에 표준적으로 작용하고, 그 안의 subtorus $N$이 우리가 나눌 대칭이며, quotient $\mathbb{T}^n$이 축약 후에도 살아남아 결과 variety에 작용하는 토러스가 된다. $N$이 $\mathbb{Z}^d$의 direct sum 인자라는 점은 단순한 부수 사실이 아니라, $N$이 $\mathbb{T}^d$의 closed subgroup으로서 매끄럽게 작용하고 quotient가 다시 torus가 되도록 보장하는 핵심이다. 상수 $\lambda_i$들은 아직 쓰이지 않았는데, 이들은 다음 절에서 축약을 취하는 운동량 사상의 값을 정하는 데 들어간다.

## 사교 축약에 의한 구성

이제 [\[사교기하학\] §운동량 사상, ⁋예시 8](/ko/math/symplectic_geometry/moment_map#ex8){: data-lid="ns6uh" }의 $\mathbb{C}^d$ 위 표준 Hamiltonian torus action에서 출발한다. $\mathbb{C}^d$에 좌표 $z_k=x_k+iy_k$와 symplectic form $\omega_0=\sum_{k=1}^d \dd{x_k}\wedge \dd{y_k}$을 주고, $\mathbb{T}^d$이 성분별 회전

$$(t_1,\ldots,t_d)\cdot(z_1,\ldots,z_d)=(e^{2\pi it_1}z_1,\ldots,e^{2\pi it_d}z_d)$$

으로 작용한다고 하자. 이 action의 운동량 사상은 부호 관례를 [정리 4](#thm4){: data-lid="5elsh" }의 구성에 맞도록 택하여

$$\phi:\mathbb{C}^d\rightarrow(\mathfrak{t}^d)^\ast\cong\mathbb{R}^d,\qquad \phi(z)=\pi\bigl(\lvert z_1\rvert^2,\ldots,\lvert z_d\rvert^2\bigr)$$

으로 둔다. 이는 예시 8의 운동량 사상의 부호를 뒤집은 것으로, [\[사교기하학\] §운동량 사상, ⁋참고 5](/ko/math/symplectic_geometry/moment_map#rmk5){: data-lid="ydd05" }가 정리한 반대 부호 관례를 택한 것에 해당하며, 이하의 구성은 이 관례를 일관되게 따른다.

subtorus $N\subseteq\mathbb{T}^d$의 action에 대한 운동량 사상은 $\phi$을 $N$의 Lie algebra로 사영한 것이다. [보조정리 5](#lem5){: data-lid="57hc3" }의 exact sequence를 Lie algebra 수준에서 쌍대화하면, $N$의 Lie algebra $\mathfrak{n}_\mathbb{R}$의 포함 $\iota:\mathfrak{n}_\mathbb{R}\hookrightarrow\mathbb{R}^d$의 쌍대 $\iota^\ast:(\mathbb{R}^d)^\ast\rightarrow\mathfrak{n}_\mathbb{R}^\ast$을 합성하여 $N$-action의 운동량 사상

$$\phi_N:=\iota^\ast\circ\phi:\mathbb{C}^d\rightarrow\mathfrak{n}_\mathbb{R}^\ast$$

을 얻는다. 우리는 적절한 값에서 이 사상의 영점집합을 잘라 $N$으로 나눌 것이다. 그 값을 정하는 것이 다면체의 상수 $\lambda=(\lambda_1,\ldots,\lambda_d)$이다.

::: 정리 6 (Delzant 구성)
$\Delta=\{x\in\mathbb{R}^n\mid\langle x,u_i\rangle\geq-\lambda_i\}$을 $d$개 facet을 갖는 Delzant 다면체라 하고, [보조정리 5](#lem5){: data-lid="8l7ox" }의 exact sequence $0\rightarrow N\rightarrow\mathbb{T}^d\rightarrow\mathbb{T}^n\rightarrow0$과 위의 $\phi_N=\iota^\ast\circ\phi$을 택하자. $\lambda\in\mathbb{R}^d$의 image $\iota^\ast(\lambda)\in\mathfrak{n}_\mathbb{R}^\ast$을 $c$라 두면, $c$은 $\phi_N$의 regular value이고 $N$은 영점집합 $\phi_N^{-1}(c)$ 위에 자유롭고 proper하게 작용한다. 따라서 사교 축약 ([\[사교기하학\] §사교 축약, ⁋정리 2](/ko/math/symplectic_geometry/symplectic_reduction#thm2){: data-lid="3cvkr" })

$$M_\Delta:=\phi_N^{-1}(c)/N=\mathbb{C}^d /\!\!/_{\!c}\, N$$

은 차원 $2n$의 compact connected symplectic manifold이고, 그 위에는 quotient $\mathbb{T}^n=\mathbb{T}^d/N$의 효과적 Hamiltonian action이 잔여 action으로 내려와 $(M_\Delta,\omega_\Delta,\mathbb{T}^n,\mu_\Delta)$을 symplectic toric manifold로 만든다. 그 운동량 다면체는 정확히 $\mu_\Delta(M_\Delta)=\Delta$이다.
:::
::: 증명
먼저 $c$이 regular value이고 action이 자유로움을 본다. 점 $z\in\mathbb{C}^d$에서 좌표가 영이 되는 첨자의 집합을 $I(z)=\{k\mid z_k=0\}$이라 하자. $\mathbb{T}^d$의 점 $z$에서의 stabilizer는 정확히 $I(z)$가 지표하는 좌표 subtorus $\mathbb{T}^{I(z)}=\{t\mid t_k=0\text{ for }k\notin I(z)\}$이다. 따라서 $N$이 $z$에서 자유롭게 작용할 필요충분조건은 $N\cap\mathbb{T}^{I(z)}=\{1\}$이다. Lie algebra 수준의 조건 $\mathfrak{n}_\mathbb{R}\cap\mathbb{R}^{I(z)}=0$은 이 교집합이 finite group임만을 주므로, 아래에서는 이를 격자 수준의 조건으로 강화한다.

이제 $\phi_N(z)=c$인 점, 즉 $\iota^\ast\bigl(\pi(\lvert z_1\rvert^2,\ldots,\lvert z_d\rvert^2)-\lambda\bigr)=0$인 점을 보자. 이 조건은 벡터 $\pi(\lvert z_k\rvert^2)_k-\lambda$가 $\iota^\ast$의 kernel, 곧 $\mathfrak{n}_\mathbb{R}^\perp=\im\beta^\ast=\{(\langle x,u_k\rangle)_k\mid x\in\mathbb{R}^n\}$에 속함을 뜻한다. 따라서 어떤 $x\in\mathbb{R}^n$이 존재하여 모든 $k$에 대해

$$\pi\lvert z_k\rvert^2-\lambda_k=\langle x,u_k\rangle,\qquad\text{즉}\qquad \pi\lvert z_k\rvert^2=\langle x,u_k\rangle+\lambda_k\geq0$$

이 성립한다. 마지막 부등식은 정확히 $x\in\Delta$임을 말한다. 이 $x=\mu_\Delta(z)$이 곧 잔여 운동량 사상의 값이 되며, 따라서 $\phi_N^{-1}(c)$의 점은 다면체의 점 $x\in\Delta$로 사영된다. $z_k=0$인 첨자는 정확히 $x$이 facet $F_k$ 위에 놓이는, 즉 $\langle x,u_k\rangle+\lambda_k=0$인 첨자이므로 $I(z)=\{k\mid x\in F_k\}$이다.

$x$이 $\Delta$의 점일 때 그것이 놓이는 facet들의 집합 $I(z)=\{k\mid x\in F_k\}$을 보면, simple 조건에 의해 그 개수는 많아야 $n$이고 해당 법선 $\{u_k\mid k\in I(z)\}$은 일차독립이다. Smooth 조건에 의해 이들은 $\mathbb{Z}^n$의 $\mathbb{Z}$-basis의 일부로 확장되므로, $\beta$은 $\mathbb{Z}^{I(z)}$을 $\mathbb{Z}^n$의 direct sum 인자 위로 단사로 보낸다. 그럼 유도된 morphism $\mathbb{T}^{I(z)}\rightarrow\mathbb{T}^n$도 단사이고, [보조정리 5](#lem5){: data-lid="gcz8q" }에서 $N=\ker\bar{\beta}$이므로 $N\cap\mathbb{T}^{I(z)}=\ker(\bar{\beta}\rvert_{\mathbb{T}^{I(z)}})=\{1\}$이다. 따라서 위 판정에 의해 $N$은 $\phi_N^{-1}(c)$의 모든 점에서 자유롭게 작용한다. 자유로운 action은 $N$이 compact이므로 proper하며, [\[사교기하학\] §사교 축약, ⁋보조정리 1](/ko/math/symplectic_geometry/symplectic_reduction#lem1){: data-lid="65wkz" }에 의해 stabilizer의 Lie algebra가 영이라는 것은 $c$이 $\phi_N$의 regular value임과 동치이다.

이제 [\[사교기하학\] §사교 축약, ⁋정리 2](/ko/math/symplectic_geometry/symplectic_reduction#thm2){: data-lid="nynvs" }의 모든 가정이 충족되었다. $N$은 compact torus이고 $c$은 regular value이며 action은 자유롭고 proper하므로, 축약공간 $M_\Delta=\phi_N^{-1}(c)/N$은 smooth variety이고 유일한 symplectic form $\omega_\Delta$을 가지며 그 차원은

$$\dim M_\Delta=\dim\mathbb{C}^d-2\dim N=2d-2(d-n)=2n$$

이다. $\Delta$이 compact이고 위에서 $\phi_N^{-1}(c)$이 $\Delta$ 위로 사영되며 각 fiber가 좌표들의 절댓값 $\lvert z_k\rvert$이 고정된 $\mathbb{T}^d$의 한 orbit이라 bounded이고 닫혀 있으므로 $\phi_N^{-1}(c)$은 compact이고, 따라서 그 quotient $M_\Delta$도 compact이다. 이 fiber들과 $\Delta$이 연결이므로 $\phi_N^{-1}(c)$과 그 quotient $M_\Delta$도 연결이다.

잔여 action은 다음과 같이 내려온다. $\mathbb{T}^d$이 $\mathbb{C}^d$ 위에 작용하고 그 subgroup $N$의 action으로 나누었으므로, quotient group $\mathbb{T}^n=\mathbb{T}^d/N$이 $M_\Delta$ 위에 작용한다. 이 action은 $\omega_\Delta$을 보존하며 그 운동량 사상은 $\phi-\lambda$가 $\phi_N^{-1}(c)$ 위에서 유도하는 사상이 $\mathbb{T}^n$ 방향으로 내려온 것, 즉 $\beta^\ast\circ\mu_\Delta=\phi-\lambda$를 만족하는 위의 $\mu_\Delta(z)=x$이다. 실제로 quotient map을 $q:\phi_N^{-1}(c)\rightarrow M_\Delta$, 포함을 $j:\phi_N^{-1}(c)\hookrightarrow\mathbb{C}^d$라 하고, $Y\in\mathbb{R}^n$에 대하여 $\beta(X)=Y$인 $X\in\mathbb{R}^d$를 택하자. 그럼 $\mu_\Delta^Y\circ q=\langle\beta^\ast\circ\mu_\Delta,X\rangle=\phi^X\circ j-\langle\lambda,X\rangle$이고, $X$의 fundamental vector field는 $\phi_N^{-1}(c)$에 접하며 $q$에 의해 $Y$의 fundamental vector field $Y_{M_\Delta}$로 옮겨진다. 우리의 부호 관례에서 $\dd{\phi}^X=-\iota_{X_{\mathbb{C}^d}}\omega_0$이므로, $q^\ast\omega_\Delta=j^\ast\omega_0$으로부터

$$q^\ast\dd{\mu_\Delta^Y}=j^\ast\dd{\phi}^X=-j^\ast(\iota_{X_{\mathbb{C}^d}}\omega_0)=-q^\ast(\iota_{Y_{M_\Delta}}\omega_\Delta)$$

이다. $q$가 submersion이므로 $\dd{\mu_\Delta^Y}=-\iota_{Y_{M_\Delta}}\omega_\Delta$이고, $\mu_\Delta$는 $\mathbb{T}^n$-불변이므로 같은 부호 관례에서 $\mathbb{T}^n$-action의 운동량 사상이다. Action의 효과성은 다음에서 나온다. $\mathbb{T}^n$의 한 원소가 $M_\Delta$의 모든 점을 고정하면, 그것을 $\mathbb{T}^d$로 들어 올린 action은 $\phi_N^{-1}(c)$을 $N$-orbit 안에서 보존하는데, interior point $x\in\Delta^\circ$ 위의 fiber에서는 $I(z)=\emptyset$이라 $\mathbb{T}^d$ 전체가 자유롭게 작용하므로 그 원소는 $N$에 속해야 하고, 따라서 $\mathbb{T}^n$에서는 항등원이다.

끝으로 운동량 다면체가 $\Delta$임은 위 projection에서 직접 읽힌다. $\mu_\Delta(z)=x$이 가능한 값의 집합은 정확히 $\{x\in\mathbb{R}^n\mid\langle x,u_k\rangle+\lambda_k\geq0\text{ for all }k\}=\Delta$이므로 $\mu_\Delta(M_\Delta)=\Delta$이다.
:::

이 구성은 Delzant 정리의 존재성 부분, 즉 [정리 4](#thm4){: data-lid="ig0y8" }의 3을 증명한다. 상수 $\lambda_i$들이 비로소 여기서 쓰였는데, 이들은 축약을 취하는 운동량 값 $c=\iota^\ast(\lambda)$을 정하여 다면체의 facet들이 놓이는 위치, 곧 다면체의 크기와 모양을 결정한다. 법선 $u_i$들이 작용하는 subtorus $N$을 통해 variety의 *위상*과 action을 빚는다면, 상수 $\lambda_i$들은 그 위에 얹히는 symplectic form의 *부피*를 조절하는 셈이다. 두 다면체가 평행이동으로만 다르면 $u_i$이 같고 $\lambda_i$만 일제히 바뀌는데, 이는 운동량 사상에 상수를 더하는 자유도에 흡수되어 같은 symplectic toric manifold를 준다. 이것이 [정리 4](#thm4){: data-lid="hkcry" }의 유일성 2에서 평행이동을 허용하는 이유이다.

증명 안에서 각 점 $z$의 좌표 소멸 패턴 $I(z)$이 그 image $x$이 놓이는 facet들과 정확히 대응한 것은 우연이 아니다. 다면체의 face 구조가 그대로 축약공간을 $\mathbb{T}^n$-action의 stabilizer에 따라 나눈 stratification으로 번역되며, 꼭짓점(가장 많은 facet이 만나는 곳)은 $\mathbb{T}^n$-action의 fixed point에, facet의 상대 내부는 complex codimension $1$의 stratum에 대응한다. 이 대응은 [§토릭 다양체의 정의, ⁋명제 5](/ko/math/toric_geometry/toric_varieties#prop5){: data-lid="m7l4d" } 직후에서 본 cone과 orbit의 대응의 사교기하학적 짝이다.

## 대수기하의 toric variety와의 대응

같은 다면체 $\Delta$은 [§토릭 다양체의 정의](/ko/math/toric_geometry/toric_varieties){: data-lid="m123p" }와 [§토러스 인자와 선다발](/ko/math/toric_geometry/toric_divisors){: data-lid="j4i8e" }에서 다룬 대수기하의 toric variety도 결정한다. 그쪽에서는 $\Delta$의 *normal fan* ([§토릭 다양체의 정의, ⁋정의 6](/ko/math/toric_geometry/toric_varieties#def6){: data-lid="frlyy" }) $\Sigma_\Delta$을 만들고, 이로부터 projective toric variety $X_\Sigma$을 얻는다 ([§토릭 다양체의 정의, ⁋명제 8](/ko/math/toric_geometry/toric_varieties#prop8){: data-lid="03qm5" }). 두 구성이 같은 입력에서 출발하므로, 한 다면체가 사교 쪽의 $M_\Delta$과 대수 쪽의 $X_{\Sigma_\Delta}$을 동시에 준다.

::: 명제 7
$\Delta\subseteq\mathbb{R}^n$을 Delzant 다면체라 하자. [정리 6](#thm6){: data-lid="xeraa" }의 사교 축약으로 얻은 symplectic toric manifold $M_\Delta$은, $\Delta$의 normal fan $\Sigma_\Delta$이 정의하는 smooth projective toric variety $X_{\Sigma_\Delta}$과 diffeomorphism이며, 그 diffeomorphism은 두 variety 위의 $\mathbb{T}^n$-action을 옮긴다. 나아가 $\Delta$의 상수 $\lambda_k$이 모두 정수이면, $M_\Delta$ 위의 symplectic form $\omega_\Delta$은 $\Delta$이 결정하는 [§토러스 인자와 선다발, ⁋명제 9](/ko/math/toric_geometry/toric_divisors#prop9){: data-lid="onfva" }의 ample line bundle의 Chern 형식을 대표하는 Kähler 형식과 cohomology류가 같다.
:::
::: 증명
$\Delta$의 simple 조건은 $\Sigma_\Delta$의 모든 maximal cone이 simplicial임을, smooth 조건은 그 generator들이 $\mathbb{Z}^n$의 basis를 이룸을 준다. 따라서 [§토릭 다양체의 정의, ⁋명제 11](/ko/math/toric_geometry/toric_varieties#prop11){: data-lid="04o1i" }에 의해 $X_{\Sigma_\Delta}$은 smooth이다. 또 $\Delta$이 simple이므로 상수 $\lambda_k$을 유리수로 조금 움직여도 normal fan이 $\Sigma_\Delta$ 그대로이고, 거기에 적당한 양의 정수배를 취하면 같은 normal fan을 갖는 full-dimensional lattice polytope을 얻으므로 [§토릭 다양체의 정의, ⁋명제 8](/ko/math/toric_geometry/toric_varieties#prop8){: data-lid="vtoc4" }에 의해 $X_{\Sigma_\Delta}$은 projective이다.

Diffeomorphism은 $X_{\Sigma_\Delta}$도 $\mathbb{C}^d$에서 출발하는 quotient라는 데에서 나온다. $N$의 complexification $N_\mathbb{C}=\ker\bigl((\mathbb{C}^\ast)^d\rightarrow(\mathbb{C}^\ast)^n\bigr)$을 생각하면, $\Sigma_\Delta$의 ray generator들이 $u_1,\ldots,u_d$이므로 [§Cox 구성과 GIT quotient, ⁋명제 9](/ko/math/toric_geometry/cox_construction#prop9){: data-lid="j1h05" }에 의해 $X_{\Sigma_\Delta}$은 geometric quotient $(\mathbb{C}^d\setminus Z(\Sigma_\Delta))/N_\mathbb{C}$이다. 여기서 $z\notin Z(\Sigma_\Delta)$인 것은 $\{u_k\mid k\in I(z)\}$이 $\Sigma_\Delta$의 cone을 생성하는 것, 곧 facet $F_k$ ($k\in I(z)$)들이 공통점을 갖는 것과 동치이다. [정리 6](#thm6){: data-lid="xuehf" }의 증명에서 본 대로 $z\in\phi_N^{-1}(c)$이면 $I(z)=\{k\mid x\in F_k\}$이므로 $\phi_N^{-1}(c)\subseteq\mathbb{C}^d\setminus Z(\Sigma_\Delta)$이다.

이제 $\mathbb{C}^d\setminus Z(\Sigma_\Delta)$의 각 $N_\mathbb{C}$-orbit이 $\phi_N^{-1}(c)$과 정확히 하나의 $N$-orbit에서 만남을 보인다. $N_\mathbb{C}$의 원소는 $N$의 원소와 $\xi\in\mathfrak{n}_\mathbb{R}$이 주는 $e^\xi=(e^{\xi_1},\ldots,e^{\xi_d})$의 곱으로 유일하게 적히고 $N$은 $\phi_N^{-1}(c)$을 보존하므로, 고정된 $z$에 대해 $\phi_N(e^\xi z)=c$인 $\xi$가 유일하게 존재함을 보이면 된다. 이 $\xi$는 함수

$$f(\xi)=\frac{\pi}{2}\sum_{k=1}^d\lvert z_k\rvert^2e^{2\xi_k}-\langle\lambda,\xi\rangle,\qquad \xi\in\mathfrak{n}_\mathbb{R}$$

의 critical point이다. $\{u_k\mid k\in I(z)\}$이 일차독립이므로 $\mathfrak{n}_\mathbb{R}\cap\mathbb{R}^{I(z)}=0$이고, 따라서 $f$의 Hessian은 모든 점에서 positive definite이다. 또 $\eta\in\mathfrak{n}_\mathbb{R}$이 $0$이 아니라 하자. 어떤 $k\notin I(z)$에서 $\eta_k>0$이면 $t\rightarrow\infty$일 때 $f(t\eta)\rightarrow\infty$이다. 그렇지 않은 경우, facet $F_k$ ($k\in I(z)$)들 위에만 놓이는 점 $x_0\in\Delta$을 잡으면 $\sum_k\eta_ku_k=0$이므로

$$-\langle\lambda,\eta\rangle=-\sum_{k=1}^d\bigl(\langle x_0,u_k\rangle+\lambda_k\bigr)\eta_k=-\sum_{k\notin I(z)}\bigl(\langle x_0,u_k\rangle+\lambda_k\bigr)\eta_k>0$$

이 되어 역시 $f(t\eta)\rightarrow\infty$이다. 마지막 부등식은 $k\notin I(z)$에서 괄호 안이 양수이고 $\eta_k\leq0$이며, $\eta\notin\mathbb{R}^{I(z)}$이라 이들 $\eta_k$이 모두 $0$일 수는 없기 때문이다. 그러므로 $f$는 유일한 critical point를 가지며, implicit function theorem에 의해 이 점은 $z$에 smooth하게 의존한다. 따라서 포함 $\phi_N^{-1}(c)\hookrightarrow\mathbb{C}^d\setminus Z(\Sigma_\Delta)$이 유도하는 map

$$M_\Delta=\phi_N^{-1}(c)/N\rightarrow(\mathbb{C}^d\setminus Z(\Sigma_\Delta))/N_\mathbb{C}=X_{\Sigma_\Delta}$$

은 diffeomorphism이고, 포함이 $\mathbb{T}^d$-동변이므로 이는 $\mathbb{T}^n$-동변이다. 이 diffeomorphism 아래에서 $\Delta$의 face $F$의 상대 내부 위에 놓이는 점들은 stabilizer가 같은 $\mathbb{T}^n$-orbit들의 족을 이루며, 이는 [§토릭 다양체의 정의, ⁋명제 5](/ko/math/toric_geometry/toric_varieties#prop5){: data-lid="u2p3x" } 직후에서 본, $F$에 대응하는 cone의 $(\mathbb{C}^\ast)^n$-orbit 하나로 옮겨진다.

이제 $\lambda_k$이 모두 정수라 하고 $D=\sum_k\lambda_kD_{\rho_k}$라 하자. $\langle x,u_k\rangle\geq-\lambda_k$으로 정의되는 $D$의 polytope은 정확히 $\Delta$이다. $\Delta$의 꼭짓점 $p$에 대응하는 $\Sigma_\Delta$의 maximal cone을 $\sigma_p$라 하면, $p\in F_k$인 $u_k$들은 $\mathbb{Z}^n$의 basis이고 $\langle p,u_k\rangle=-\lambda_k$이므로 $p\in\mathbb{Z}^n$이다. 따라서 $D$는 Cartier divisor이고 $\psi_D$는 $\sigma_p$ 위에서 $\langle p,\cdot\rangle$이다. $v\in\sigma_p$이면 $\langle x,v\rangle$은 $x\in\Delta$ 가운데 $x=p$에서 최소이고, 다른 꼭짓점 $p'$에서도 최소인 것은 $v\in\sigma_{p'}$인 것과 동치이다. 즉 $\psi_D$는 strictly convex이고, [§토러스 인자와 선다발, ⁋명제 9](/ko/math/toric_geometry/toric_divisors#prop9){: data-lid="9pb94" }에 의해 $D$는 ample이다. 우리는 위의 diffeomorphism으로 $M_\Delta$과 $X_{\Sigma_\Delta}$을 identify하고, $i/2\pi$를 곱한 curvature가 $\omega_\Delta$인 connection을 $\mathcal{O}(D)$ 위에 정의하여 $[\omega_\Delta]=c_1(\mathcal{O}(D))$임을 보인다.

먼저 $\mathcal{O}(D)$의 section을 $\mathbb{C}^d$의 함수로 적는다. Quotient map을 $q:\mathbb{C}^d\setminus Z(\Sigma_\Delta)\rightarrow X_{\Sigma_\Delta}$이라 하면, [§Cox 구성과 GIT quotient, ⁋명제 9](/ko/math/toric_geometry/cox_construction#prop9){: data-lid="5eefo" }의 증명에서 $q^\ast\rchi^m=\prod_kz_k^{\langle m,u_k\rangle}$이다. 열린집합 $U\subseteq X_{\Sigma_\Delta}$ 위의 $\mathcal{O}(D)$의 section $f$에 대하여 $s=(q^\ast f)\prod_kz_k^{\lambda_k}$이라 하면, $q^\ast f$가 $N_\mathbb{C}$-불변이므로

$$s(gz)=\Bigl(\prod_{k=1}^dg_k^{\lambda_k}\Bigr)s(z)\qquad(g\in N_\mathbb{C})$$

이다. $U_{\sigma_p}$ 위에서 $\mathcal{O}(D)$는 $\rchi^p$으로 생성되고, 이에 대응하는 함수는 $\prod_kz_k^{\langle p,u_k\rangle+\lambda_k}$이다. $p\in F_k$이면 지수가 $0$이고 $p\notin F_k$이면 $q^{-1}(U_{\sigma_p})$ 위에서 $z_k\neq0$이므로, 이는 $q^{-1}(U_{\sigma_p})$ 위에서 $0$이 되지 않는 regular function이다. 따라서 $M_\Delta$의 열린집합 $U$ 위에서 complex line bundle $\mathcal{O}(D)$의 smooth section은, $q^{-1}(U)\cap\phi_N^{-1}(c)$ 위의 smooth function $s$ 가운데 위의 식을 $g\in N$에 대하여 만족하는 것과 같다. $X\in\mathfrak{n}_\mathbb{R}$이 정의하는 $N$의 원소에 대하여 위의 식의 괄호 안의 값은 $e^{2\pi i\langle\lambda,X\rangle}$이다.

이제 $\mathbb{C}^d$ 위의 $1$-form $\alpha=\frac{1}{2}\sum_k(x_k\dd{y_k}-y_k\dd{x_k})$을 생각하자. $\dd{\alpha}=\omega_0$이고 $\alpha$는 $\mathbb{T}^d$-불변이다. $X\in\mathbb{R}^d$의 fundamental vector field는 $X_{\mathbb{C}^d}=2\pi\sum_kX_k(x_k\partial_{y_k}-y_k\partial_{x_k})$이므로 $\alpha(X_{\mathbb{C}^d})=\pi\sum_kX_k\lvert z_k\rvert^2=\langle\phi(z),X\rangle$이다. 특히 $X\in\mathfrak{n}_\mathbb{R}$이면 $\phi_N^{-1}(c)$ 위에서 $\alpha(X_{\mathbb{C}^d})=\langle c,X\rangle=\langle\lambda,X\rangle$이다. 위와 같은 $\phi_N^{-1}(c)$ 위의 함수 $s$에 대하여

$$\nabla s=\dd{s}-2\pi is\alpha$$

라 하자. $N$이 $s$에 작용하는 식을 $X\in\mathfrak{n}_\mathbb{R}$ 방향으로 미분하면 $\dd{s}(X_{\mathbb{C}^d})=2\pi i\langle\lambda,X\rangle s$이므로 $(\nabla s)(X_{\mathbb{C}^d})=0$이고, $\alpha$가 $N$-불변이므로 $\nabla s$는 $N$에 대하여 $s$와 같은 식으로 변한다. 따라서 $\nabla s$는 $M_\Delta$ 위의 $\mathcal{O}(D)$-값 $1$-form이고, $\nabla$는 $\mathcal{O}(D)$의 connection이다. 그 curvature를 $\phi_N^{-1}(c)$으로 pullback한 것은 $-2\pi i\dd{\alpha}=-2\pi i\omega_0$의 제한, 곧 $-2\pi iq^\ast\omega_\Delta$이고, $q^\ast$은 differential form 위에서 injective이므로 $\nabla$의 curvature는 $-2\pi i\omega_\Delta$이다.

같은 line bundle의 두 connection의 차는 전역적인 $1$-form이고 curvature의 차는 그 exterior derivative이므로, curvature의 cohomology class는 connection에 무관하다. 그러므로 [\[복소기하학\] §Kodaira 매장정리, ⁋정의 3](/ko/math/complex_geometry/kodaira_embedding_theorem#def3){: data-lid="gv1ep" }의 first Chern form과 비교하면

$$c_1(\mathcal{O}(D))=\left[\frac{i}{2\pi}(-2\pi i\omega_\Delta)\right]=[\omega_\Delta]\in H^2(M_\Delta;\mathbb{R})$$

이다. $D$가 ample이므로 $c_1(\mathcal{O}(D))$을 대표하는 Kähler 형식이 존재하고, $\omega_\Delta$은 이 형식과 cohomology류가 같다.
:::

이 명제는 사교기하와 대수기하의 두 toric 세계가 Delzant 다면체라는 하나의 조합론적 데이터 위에서 만남을 보여 준다. 대수 쪽은 다면체로부터 normal fan을 거쳐 complex manifold를 짓고, 사교 쪽은 같은 다면체의 facet으로부터 subtorus를 거쳐 symplectic manifold를 짓는다. 둘은 같은 smooth variety이며, 다면체의 크기를 담은 상수 $\lambda_i$들이 한쪽에서는 ample line bundle의 선택으로, 다른 쪽에서는 symplectic form의 부피로 나타난다. 다면체가 lattice polytope이라는 조건(상수 $\lambda_i$가 정수가 되도록 함)은 대수 쪽에서 line bundle이 실제로 존재하기 위한 정수성 조건이며, 사교 쪽에서는 형식이 정수 cohomology류를 갖는 prequantization 조건에 해당한다.

## 예시

가장 작은 예시부터 시작한다. 표준 단체가 $\mathbb{CP}^n$을 주는 것은 Delzant 구성의 원형이다.

::: 예시 8
$\mathbb{R}^n$의 표준 단체 ([§토릭 다양체의 정의, ⁋예시 10](/ko/math/toric_geometry/toric_varieties#ex10){: data-lid="fomxn" })

$$\Delta=\{x\in\mathbb{R}^n\mid x_i\geq0\ (i=1,\ldots,n),\ x_1+\cdots+x_n\leq1\}$$

을 생각하자. 이는 $d=n+1$개의 facet을 가지며, 안쪽 법선은 $u_i=e_i$ ($i=1,\ldots,n$)와 $u_{n+1}=-e_1-\cdots-e_n$이고 상수는 $\lambda_i=0$, $\lambda_{n+1}=1$이다. 각 꼭짓점에서 만나는 $n$개의 법선이 $\mathbb{Z}^n$의 basis를 이루므로 $\Delta$은 Delzant polytope이다.

$\beta:\mathbb{Z}^{n+1}\rightarrow\mathbb{Z}^n$은 $\beta(e_i)=e_i$ ($i\leq n$), $\beta(e_{n+1})=-e_1-\cdots-e_n$이므로 그 kernel은 $\mathfrak{n}=\mathbb{Z}\cdot(1,1,\ldots,1)$이고, subtorus $N\subseteq\mathbb{T}^{n+1}$은 대각 원 $S^1$이다. 따라서 [정리 6](#thm6){: data-lid="sfi38" }의 구성은 $\mathbb{C}^{n+1}$을 대각 $S^1$로 축약하는 것, 곧

$$M_\Delta=\mathbb{C}^{n+1}/\!\!/_{\!c}\,S^1=\mathbb{CP}^n$$

이다. 여기서 $c=1$이고 영점집합은 $\pi\sum_k\lvert z_k\rvert^2=1$이므로, 이는 [\[사교기하학\] §사교 축약, ⁋예시 6](/ko/math/symplectic_geometry/symplectic_reduction#ex6){: data-lid="ero74" }에서 $S^{2n+1}/S^1=\mathbb{CP}^n$으로 계산한 축약을 반지름이 $1/\sqrt{\pi}$인 구면에서 한 것이다. 잔여 action $\mathbb{T}^n=\mathbb{T}^{n+1}/S^1$의 운동량 다면체는 $\Delta$, 즉 표준 단체이고, symplectic form은 직선 $\mathbb{CP}^1\subseteq\mathbb{CP}^n$의 넓이가 $1$이 되는 Fubini-Study 형식이다. 대수 쪽에서 같은 단체의 normal fan은 [§토릭 다양체의 정의, ⁋예시 10](/ko/math/toric_geometry/toric_varieties#ex10){: data-lid="p3gd8" }의 $\mathbb{P}^n$의 fan이므로 [명제 7](#prop7){: data-lid="2pk84" }이 확인된다.
:::

곱은 다면체의 곱에 대응한다. 정사각형이 $\mathbb{CP}^1\times\mathbb{CP}^1$을 주는 다음 예시가 그 가장 단순한 사례이다.

::: 예시 9
$\mathbb{R}^2$의 단위 정사각형

$$\Delta=[0,1]\times[0,1]=\{x\in\mathbb{R}^2\mid x_1\geq0,\ x_2\geq0,\ x_1\leq1,\ x_2\leq1\}$$

을 생각하자. 네 facet의 안쪽 법선은 $u_1=e_1$, $u_2=e_2$, $u_3=-e_1$, $u_4=-e_2$이고 상수는 $\lambda_1=\lambda_2=0$, $\lambda_3=\lambda_4=1$이다. 각 꼭짓점에서 만나는 두 법선, 가령 $(0,0)$에서 $\{e_1,e_2\}$과 $(1,1)$에서 $\{-e_1,-e_2\}$은 모두 $\mathbb{Z}^2$의 basis이므로 정사각형은 Delzant polytope이다.

$\beta:\mathbb{Z}^4\rightarrow\mathbb{Z}^2$은 $\beta(e_1)=e_1$, $\beta(e_2)=e_2$, $\beta(e_3)=-e_1$, $\beta(e_4)=-e_2$이므로 그 kernel은 $\mathfrak{n}=\mathbb{Z}\cdot(1,0,1,0)\oplus\mathbb{Z}\cdot(0,1,0,1)$이고, subtorus $N\subseteq\mathbb{T}^4$은 두 좌표쌍 $(z_1,z_3)$과 $(z_2,z_4)$을 각각 대각으로 회전시키는 $S^1\times S^1$이다. 축약은 두 인자에서 따로 일어나 각각 $\mathbb{C}^2/\!\!/S^1=\mathbb{CP}^1$을 주므로

$$M_\Delta=(\mathbb{C}^2/\!\!/_{\!c_1}S^1)\times(\mathbb{C}^2/\!\!/_{\!c_2}S^1)=\mathbb{CP}^1\times\mathbb{CP}^1$$

이다. 이는 정사각형이 두 구간의 곱 $[0,1]\times[0,1]$이고 구간이 [\[사교기하학\] §운동량 사상, ⁋예시 7](/ko/math/symplectic_geometry/moment_map#ex7){: data-lid="ut9ml" }에서 본 $\mathbb{CP}^1=S^2$의 운동량 다면체라는 사실의 반영이다. 그곳의 구간 $[-1,1]$은 symplectic form을 상수배하고 운동량 사상을 평행이동하면 $[0,1]$이 된다. 더 일반적으로 두 Delzant polytope의 곱은 두 symplectic toric manifold의 곱에 대응하며, 직사각형 $[0,a]\times[0,b]$은 두 인자의 symplectic form이 각각 $a$, $b$로 재조정된 $\mathbb{CP}^1\times\mathbb{CP}^1$을 준다.
:::

마지막 예시는 같은 정사각형을 비틀어 얻는 Hirzebruch surface로, 다면체의 모양을 바꿀 때 symplectic toric manifold가 어떻게 바뀌는지를 보여 준다.

::: 예시 10
정수 $a\geq0$과 양의 실수 $h$에 대하여 $\mathbb{R}^2$의 사다리꼴

$$\Delta_a=\{x\in\mathbb{R}^2\mid x_1\geq0,\ x_2\geq0,\ x_1\leq1,\ x_2\leq h-a x_1\}$$

을 생각하자 (여기서 $h>a$로 두어 다면체가 비지 않게 한다). 네 facet의 안쪽 법선은 $u_1=e_1$, $u_2=e_2$, $u_3=-e_1$, $u_4=(-a,-1)$이고, 위쪽 모서리의 기울기가 $-a$이다. 각 꼭짓점에서 만나는 두 법선의 행렬식을 보면, 가령 $(1,h-a)$에서 $\{-e_1,(-a,-1)\}$의 행렬식은 $\det\begin{pmatrix}-1&-a\\0&-1\end{pmatrix}=1$이고 나머지 꼭짓점에서도 $\pm1$이므로 $\Delta_a$은 Delzant polytope이다.

이 다면체가 정의하는 symplectic toric manifold $M_{\Delta_a}$은 *Hirzebruch surface<sub>히르체브루흐 곡면</sub>* $\mathbb{F}_a=\mathbb{P}(\mathcal{O}_{\mathbb{P}^1}\oplus\mathcal{O}_{\mathbb{P}^1}(a))$이다. $a=0$이면 $\Delta_0$은 직사각형이 되어 [예시 9](#ex9){: data-lid="d7g0y" }의 $\mathbb{F}_0=\mathbb{CP}^1\times\mathbb{CP}^1$로 환원되고, $a$이 커질수록 사다리꼴이 기울어지며 위쪽 모서리의 법선 $(-a,-1)$이 비틀린다. $\beta:\mathbb{Z}^4\rightarrow\mathbb{Z}^2$은 네 법선 $e_1,e_2,-e_1,(-a,-1)$로 주어지고 그 kernel은 $\mathfrak{n}=\mathbb{Z}\cdot(1,0,1,0)\oplus\mathbb{Z}\cdot(0,1,-a,1)$이다. [명제 7](#prop7){: data-lid="3357u" }의 증명에서와 같이 $M_{\Delta_a}$은 $\mathbb{C}^4\setminus Z(\Sigma_{\Delta_a})$을 $N_\mathbb{C}\cong(\mathbb{C}^\ast)^2$의 action

$$(s,r)\cdot(z_1,z_2,z_3,z_4)=(sz_1,rz_2,sr^{-a}z_3,rz_4)$$

으로 나눈 quotient이다. 마주보는 두 facet은 만나지 않으므로 $Z(\Sigma_{\Delta_a})=\{z_1=z_3=0\}\cup\{z_2=z_4=0\}$이다. 따라서 $[z_2:z_4]$는 $M_{\Delta_a}$에서 $\mathbb{CP}^1$으로의 map을 정의한다. $r$로만 나누면 $z_1$은 trivial line bundle의, $z_3$은 $\mathcal{O}(a)$나 $\mathcal{O}(-a)$의 fiber의 좌표가 되고, $s$로 나누는 것은 이 둘의 direct sum을 projectivize하는 것이다. Line bundle $L$에 대하여 $\mathbb{P}(E)\cong\mathbb{P}(E\otimes L)$이므로 어느 경우에도 결과는 $\mathbb{F}_a$이다.

$a>0$이면 $\mathcal{O}\oplus\mathcal{O}(a)$는 $L\oplus L$ 꼴이 아니므로 $\mathbb{F}_a$은 $\mathbb{CP}^1$ 위의 holomorphic $\mathbb{CP}^1$-다발로서 비자명하다. 그러나 smooth 다발로서는 $a$의 홀짝만이 남는다. $S^2$ 위에서 structure group이 $\SO(3)$인 $S^2$-다발은 $\pi_1(\SO(3))\cong\mathbb{Z}/2$의 원소로 분류되고, $\mathbb{F}_a$에 대응하는 원소는 회전을 $a$번 반복한 loop의 class, 곧 $a$ mod $2$이기 때문이다. 따라서 $a$가 짝수이면 $M_{\Delta_a}$은 $S^2\times S^2$와 diffeomorphic하고, 이때 $\Delta_0$과 $\Delta_a$이 구별하는 것은 바탕 manifold가 아니라 그 위의 symplectic form과 $\mathbb{T}^2$-action이다. $a$가 홀수이면 $z_1=0$으로 정의되는 section의 self-intersection이 $a$인데 $S^2\times S^2$에서는 모든 class의 self-intersection이 짝수이므로, $M_{\Delta_a}$은 $S^2\times S^2$와 diffeomorphic하지 않다. 대수 쪽에서 $\Delta_a$의 normal fan은 ray $e_1,e_2,-e_1,(-a,-1)$이 생성하는 fan으로, 정확히 $\mathbb{F}_a$의 표준 fan이며 [명제 7](#prop7){: data-lid="g84gz" }이 다시 확인된다.

{% interactive Math/Toric_Geometry/Delzant_Construction-2 width="24em" alt="a와 h를 바꾸면 Hirzebruch surface의 Delzant polytope Δ_a와 네 facet의 안쪽 법선 u_1, …, u_4가 변하고, 오른쪽의 normal fan에서 ray u_4=(−a,−1)이 함께 비틀린다" %}
:::

세 예시는 Delzant polytope의 조합론적 변형이 symplectic toric manifold의 변형으로 직접 번역됨을 보여 준다. 단체를 정사각형으로 바꾸면 $\mathbb{CP}^2$이 $\mathbb{CP}^1\times\mathbb{CP}^1$이 되고, 정사각형을 사다리꼴로 비틀면 Hirzebruch surface들의 족이 나온다. 다면체의 꼭짓점을 잘라내는 조작은 fixed point에서의 blow-up에, 모서리의 기울기를 바꾸는 조작은 다발 구조의 비틀림에 대응한다. 이렇게 Delzant 정리는 symplectic manifold의 분류 문제 하나를 Delzant polytope의 조합론으로 온전히 옮겨 놓는다.

---

**참고문헌**

**[Del]** T. Delzant, *Hamiltoniens périodiques et images convexes de l'application moment*, Bull. Soc. Math. France **116** (1988), 315–339.  
**[CdS-T]** A. Cannas da Silva, *Symplectic toric manifolds*, in *Symplectic Geometry of Integrable Hamiltonian Systems*, Advanced Courses in Mathematics CRM Barcelona, Birkhäuser, 2003, pp. 85–173.  
**[CdS]** A. Cannas da Silva, *Lectures on Symplectic Geometry*, Lecture Notes in Mathematics 1764, Springer, 2008.  
**[Gui]** V. Guillemin, *Moment Maps and Combinatorial Invariants of Hamiltonian $T^n$-spaces*, Progress in Mathematics 122, Birkhäuser, 1994.  
**[CLS]** D. Cox, J. Little, H. Schenck, *Toric Varieties*, Graduate Studies in Mathematics, American Mathematical Society, 2011.
