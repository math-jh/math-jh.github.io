---
title: "Shifted symplectic 구조"
description: "Derived stack 위의 p-형식과 n-shifted symplectic 구조를 정의한다. Derived critical locus와 Darboux 정리, Lagrangian 교차를 다룬다."
excerpt: "p-형식, 드람 복합체, Darboux 정리와 Lagrangian 교차"

categories: [Math / Derived Algebraic Geometry]
permalink: /ko/math/derived_algebraic_geometry/shifted_symplectic_structures
sidebar: 
    nav: "derived_algebraic_geometry-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 4

published: false

---

고전 symplectic 기하는 smooth variety 위의 closed 비축퇴 $2$-형식을 재료로 삼는다. 그런데 대수기하에서 자연스럽게 나타나는 공간의 대부분은 매끄럽지도 않고, 심지어 scheme조차 아닌 moduli stack이다. Pantev, Toën, Vaquié, Vezzosi (이하 PTVV)는 이러한 대상에 symplectic 기하를 세우려면 두 가지를 동시에 확장해야 함을 발견하였다. 첫째로 tangent bundle과 cotangent bundle을 접복합체 $T_X$와 여접 복합체 $L_X$로 대체하고 ([§Derived scheme과 derived stack, ⁋정의 10](/ko/math/derived_algebraic_geometry/derived_schemes#def10){: data-lid="mu6p9" }), 둘째로 형식이 사는 곳을 cohomological degree 방향으로 옮겨 *shift*를 허용하는 것이다. 그 결과가 *n-shifted symplectic 구조*이며, PTVV는 Calabi–Yau 위의 sheaf의 moduli, local system의 moduli, mapping stack 등 수많은 유도 moduli stack이 표준적인 shifted symplectic 구조를 지님을 보였다. 이 구조가 virtual fundamental class와 Donaldson–Thomas류 불변량을 조직하는 뼈대가 된다.

이 글에서 우리는 먼저 derived stack 위의 $p$-형식과 closed 형식의 공간을 여접 복합체의 exterior power로부터 정의한다. 여기서 결정적인 점은 <em-ko>닫혀 있음</em-ko>이 하나의 *성질*이 아니라 정합적 homotopy로 주어지는 *자료*라는 것이다. 이어서 접복합체와 여접 복합체를 동형으로 잇는 비축퇴 조건을 부과하여 $n$-shifted symplectic 구조를 정의하고, degree별 예시로 smooth symplectic variety($0$-shifted), 분류 stack $\mathbf{B}G$($2$-shifted)를 다룬다. 그다음 derived critical locus가 canonically $(-1)$-shifted symplectic임을 보이고, 이것이 $(-1)$-shifted 대상의 국소 모형임을 말하는 Darboux 정리를 서술한다. 마지막으로 Lagrangian morphism과 그 교차, 그리고 AKSZ mapping stack 구성을 통해 이 구조들이 어떻게 생산되는지를 본다. 이하에서 $k$는 characteristic $0$의 field이고, $X$는 별다른 언급이 없으면 $k$ 위에서 유한표현인 derived Artin stack이라 하여 그 여접 복합체 $L_X$가 perfect, 곧 dualizable이 되도록 한다. ([§Derived scheme과 derived stack, ⁋정의 8](/ko/math/derived_algebraic_geometry/derived_schemes#def8){: data-lid="qecdz" })

## Derived stack 위의 p-형식

고전적으로 smooth variety 위의 $p$-형식은 $\wedge^p\Omega_X$의 대역 절단이었다. Derived 세계에서 $\Omega_X$의 자리를 여접 복합체 $L_X$가 차지하므로, $p$-형식은 $L_X$의 $p$번째 exterior power의 절단이 되어야 한다. Module $V$의 exterior power는 ([\[다중선형대수학\] §텐서대수, ⁋정의 10](/ko/math/multilinear_algebra/tensor_algebras#def10){: data-lid="t5tsi" }) characteristic $0$에서 $V^{\otimes p}$에서 $S_p$가 부호로 작용하는 direct summand와 같다. Complex $V$에 대해서도 $S_p$가 $V^{\otimes p}$에 Koszul 부호 규칙에 따라 factor들을 바꾸는 것으로 작용하게 하고, $\wedge^pV$와 $\Sym^pV$를 각각 $S_p$가 부호로 작용하는 부분과 불변 부분으로 정의한다. 이들은 $V^{\otimes p}$의 direct summand이므로 quasi-isomorphism을 보존하고, $V$가 perfect이면 perfect이다. $V$의 degree를 홀수만큼 옮기면 factor를 바꾸는 부호가 뒤집히므로

$$\wedge^p(V[-1])\simeq(\Sym^pV)[-p]$$

이다. $\QCoh(X)$에서는 이를 각각의 $\Spec R\rightarrow X$ 위에서 취한다. 한편 $L_X$는 여러 degree에 걸친 complex이므로, 절단은 $0$차 cohomology뿐 아니라 임의의 degree에서 취할 수 있다. 이 여분의 degree가 바로 형식의 *shift*이다.

::: 정의 1
Derived stack $X$와 정수 $p\geq0$, $n\in\mathbb{Z}$에 대하여, $X$ 위의 *degree $n$의 $p$-형식<sub>$p$-form of degree $n$</sub>*들의 *공간*을 $\QCoh(X)$에서의 mapping space

$$\mathcal{A}^p(X,n)=\operatorname{Map}_{\QCoh(X)}\bigl(\mathcal{O}_X,(\wedge^pL_X)[n]\bigr)$$

으로 정의한다. 이 공간의 한 점 $\mathcal{O}_X\rightarrow(\wedge^pL_X)[n]$을 degree $n$의 $p$-형식이라 부르며, 그 homotopy class는 hypercohomology class

$$\omega\in H^n\bigl(X,\wedge^pL_X\bigr)=\pi_0\mathcal{A}^p(X,n)$$

에 해당한다.
:::

$X$이 smooth 고전적 variety이면 $L_X=\Omega_X$이 degree $0$에 집중된 locally free sheaf이므로 $\wedge^pL_X=\Omega_X^p$이 고전적 $p$-형식 다발이 되고, $\mathcal{A}^p(X,0)$의 $\pi_0$은 대역 $p$-형식들의 $k$-vector space $H^0(X,\Omega_X^p)$으로 되돌아온다. 반면 $X$이 stack이거나 유도 두께를 가지면 $L_X$이 $0$이 아닌 degree에 항을 가지므로, degree $n\neq0$의 형식이 자연스럽게 등장한다. 이제 우리에게 필요한 것은 이 형식들 가운데 <em-ko>닫힌</em-ko> 것을 가려내는 일이다.

## 닫힌 형식과 de Rham 복합체

고전적으로 형식 $\omega$이 닫혀 있다는 것은 de Rham 미분이 소멸한다는 성질 $d_{\dR}\omega=0$이었다. 그러나 derived stack 위의 형식은 homotopy를 무시하고만 의미가 있으므로, 등식 $d_{\dR}\omega=0$ 대신 $d_{\dR}\omega$을 $0$으로 이어 주는 homotopy, 그리고 그 homotopy들 사이의 더 높은 homotopy까지 모두 자료로 기억해야 한다. 이를 위해 우선 affine인 경우에 de Rham complex를 정의하자. 

Animated $k$-algebra $A$와 그 $k$ 위에서의 free simplicial resolution $P_\bullet$에 대하여, 각 항의 $p$-형식들은 simplicial module $\Omega^p_{P_\bullet/k}$를 이룬다. ([§Simplicial 가환환과 animation, ⁋정의 10](/ko/math/derived_algebraic_geometry/animated_rings#def10){: data-lid="6l9th" }) $\Omega^1_{P_n/k}$가 free $P_n$-module이므로 그 normalized chain complex는 $\wedge^pL_A$를 나타내며, 그 미분을 내부 미분 $d$라 부른다. 한편 각각의 $P_n$ 위의 고전적 de Rham differential $\Omega^p_{P_n/k}\rightarrow\Omega^{p+1}_{P_n/k}$은 단체 연산과 교환하므로 $d_{\dR}:\wedge^pL_A\rightarrow\wedge^{p+1}L_A$를 준다. 이는 $A$-linear가 아니라 $k$-linear이다. Homological degree $m$의 성분에서 이를 $(-1)^m$배하여 $d_{\dR}d+dd_{\dR}=0$이 되도록 한다. $P_\bullet$은 $A$에 대하여 함자적으로 택할 수 있으므로 이 구성은 $A$에 대하여 함자적이다. 

::: 정의 2
Animated $k$-algebra $A$의 *de Rham complex<sub>드람 복합체</sub>*는 weight $p$ 성분이 $(\wedge^pL_A)[-p]$인 graded module

$$\dR(A)=\bigoplus_{p\geq0}(\wedge^pL_A)[-p]$$

에, 각 $\wedge^pL_A$의 내부 미분 $d$와 weight를 $1$ 올리는 *de Rham differential* $d_{\dR}:\wedge^pL_A\rightarrow\wedge^{p+1}L_A$를 준 것이다. 이와 같이 $d^2=d_{\dR}^2=0$이고 $dd_{\dR}+d_{\dR}d=0$인 두 미분을 갖는 graded module을 *graded mixed complex*라 부른다. $\Spec A$ 위의 *degree $n$의 closed $p$-형식<sub>closed $p$-form of degree $n$</sub>*들의 공간 $\mathcal{A}^{p,\mathrm{cl}}(\Spec A,n)$을, $k$-module들의 total complex

$$\Bigl(\prod_{i\geq0}(\wedge^{p+i}L_A)[n-i],\quad d-d_{\dR}\Bigr)$$

의 connective truncation $\tau_{\geq0}$에 [§Simplicial 가환환과 animation, ⁋정리 3](/ko/math/derived_algebraic_geometry/animated_rings#thm3){: data-lid="mtrqe" }으로 대응되는 simplicial $k$-module의 space로 정의한다. 일반적인 derived stack $X$에 대해서는 

$$\mathcal{A}^{p,\mathrm{cl}}(X,n)=\lim_{\Spec A\rightarrow X}\mathcal{A}^{p,\mathrm{cl}}(\Spec A,n)$$

으로 정의한다. $X=\Spec A$일 때 그 한 점은 형식들의 열 $\omega=(\omega_0,\omega_1,\omega_2,\ldots)$으로서, 각 $\omega_i$이 degree $n-i$의 $(p+i)$-형식이고

$$\dd{\omega_0}=0,\qquad d_{\dR}\omega_i=\dd{\omega_{i+1}}\quad(i\geq0)$$

을 만족하는 것이다. $\omega_0$을 $\omega$의 *밑에 깔린 $p$-형식*이라 부르고, $\omega\mapsto\omega_0$은 *망각 morphism*

$$\mathcal{A}^{p,\mathrm{cl}}(X,n)\rightarrow\mathcal{A}^p(X,n)$$

을 준다.
:::

첫째 항으로의 projection이 망각 morphism을 정의하는 것은, [정의 1](#def1){: data-lid="31v2h" }의 공간도 같은 방법으로 $\lim_{\Spec A\rightarrow X}\mathcal{A}^p(\Spec A,n)$으로 계산되기 때문이다. Derived Artin stack $X$에 대한 이 사실은 받아들인다. 또, $p$-형식과 closed $p$-형식의 공간이 모두 smooth covering에 대하여 descent를 만족한다는 것도 받아들인다. 따라서 $X$가 derived scheme이면 $X$의 affine open들 위에서의 limit을 취하면 충분하고, 일반적으로 $\mathcal{A}^{p,\mathrm{cl}}(X,n)$은 complex $R\Gamma(X,\wedge^{p+i}L_X)[n-i]$들의 곱에 $d-d_{\dR}$를 준 것의 connective truncation이다.

관계식 $d_{\dR}\omega_0=\dd{\omega_1}$은 $d_{\dR}\omega_0$이 $0$과 *같다*는 성질이 아니라, $d_{\dR}\omega_0$을 $0$과 잇는 homotopy $\omega_1$이 주어졌다는 *자료*이다. 나아가 $\omega_2,\omega_3,\ldots$은 더 높은 weight에서의 homotopy들이다. 따라서 closed $p$-형식은 밑에 깔린 형식 하나가 아니라, 그 형식을 닫는 자료 전체로 이루어진다.

{% diagram Math/Derived_Algebraic_Geometry/Shifted_Symplectic_Structures-1.svg width="31.98em" alt="closed p-form ω=(ω_0,ω_1,ω_2,…)의 계단: ω_i는 weight p+i, degree n−i에 있고, dω_0=0과 d_dR ω_i = dω_{i+1}이 지그재그로 맞물린다" %}

::: 참고 3
망각 morphism $\mathcal{A}^{p,\mathrm{cl}}(X,n)\rightarrow\mathcal{A}^p(X,n)$은 일반적으로 동치가 아니며, 단사조차 아니다. 그 homotopy fiber가 <em-ko>주어진 형식 $\omega_0$을 닫는 방법들의 공간</em-ko>이고, 이 공간은 비어 있을 수도, 여러 connected component를 가질 수도 있다. Smooth 고전적 variety 위의 degree $0$의 형식에서는 $L_X=\Omega_X$이 degree $0$에 집중되므로 $\mathcal{A}^p(X,0)$과 $\mathcal{A}^{p,\mathrm{cl}}(X,0)$이 각각 $p$-형식과 $d_{\dR}\omega_0=0$인 $p$-형식들의 discrete set이다. 곧 $\omega_0$을 닫는 방법의 공간은 $d_{\dR}\omega_0=0$이면 한 점이고 그렇지 않으면 비어 있어, 이 경우 닫힘은 다시 성질로 환원되어 고전적 개념과 일치한다. 그러나 $n\neq0$이거나 $X$에 stack 방향이나 유도 두께가 있으면 닫힘은 일반적으로 성질이 아니라 자료이며, 서로 다른 닫힘을 준 두 형식은 밑에 깔린 형식이 같더라도 closed 형식으로서는 다를 수 있다. 이 때문에 우리는 처음부터 형식이 아니라 형식의 *공간*을 다루고, symplectic 구조를 하나의 점이 아니라 자료를 갖춘 대상으로 취급한다.
:::

## n-shifted symplectic 구조

이제 symplectic 구조를 정의한다. 고전적 symplectic 형식의 본질은 비축퇴성, 곧 형식이 tangent space와 cotangent space를 동형으로 잇는다는 데 있었다. 이 선형대수적 조건을 먼저 분리해 두자.

::: 정의 4
$k$ 위의 유한차원 vector space $V$에 대하여, *alternating $2$-form<sub>교대 $2$-형식</sub>*이란 원소 $\omega\in\wedge^2V^\ast$을 뜻하며, 이는 $\omega(v,v)=0$을 만족하는 bilinear form과 같다. 그 *flat morphism*을

$$\omega^\flat:V\rightarrow V^\ast,\qquad \omega^\flat(v)=\omega(v,-)$$

으로 둔다. $\omega$이 *nondegenerate<sub>비퇴화</sub>*하다는 것은 $\omega^\flat$이 동형인 것을 뜻하며, 이때 쌍 $(V,\omega)$을 *symplectic vector space*라 부른다.
:::

Alternating 조건은 characteristic $0$에서 antisymmetric 조건 $\omega(v,w)=-\omega(w,v)$과 동치이고, nondegeneracy는 $\omega^\flat$이 동형이라는 것이므로 $\dim V$이 짝수임을 강제한다. 이 그림에서 우리가 shifted symplectic 기하로 옮겨 갈 때 바꾸는 것은 단 하나이다. Vector space $V$을 접복합체 $T_X$로, 그 쌍대 $V^\ast$을 여접 복합체 $L_X$로 대체하되, 동형을 요구하던 곳에서 shift $[n]$을 허용한 동치를 요구한다. 여기서 $T_X=L_X^\vee$은 $L_X$의 쌍대이며 ([§Derived scheme과 derived stack, ⁋정의 10](/ko/math/derived_algebraic_geometry/derived_schemes#def10){: data-lid="iu1ba" }), $L_X$이 perfect이므로 이 쌍대는 잘 정의된다.

::: 정의 5
Derived stack $X$ 위의 *$n$-shifted symplectic 구조<sub>$n$-shifted symplectic structure</sub>*란, degree $n$의 closed $2$-형식 $\omega\in\mathcal{A}^{2,\mathrm{cl}}(X,n)$으로서, 그 밑에 깔린 $2$-형식 $\omega_0:\mathcal{O}_X\rightarrow(\wedge^2L_X)[n]$이 유도하는 morphism

$$\omega_0^\flat:T_X\rightarrow L_X[n]$$

이 $\QCoh(X)$에서 동치인 것을 뜻한다. 이 마지막 조건을 $\omega$의 *nondegeneracy<sub>비퇴화성</sub>*라 부르고, $n$-shifted symplectic 구조를 갖춘 $X$을 $n$-shifted symplectic derived stack이라 한다.
:::

밑에 깔린 형식 $\omega_0$은 $\wedge^2T_X\rightarrow\mathcal{O}_X[n]$, 곧 접복합체 위의 antisymmetric bilinear pairing을 주며, 이를 한 변수에 대하여 수반으로 옮긴 것이 $\omega_0^\flat:T_X\rightarrow L_X[n]$이다. 따라서 nondegeneracy는 [정의 4](#def4){: data-lid="5y20a" }의 flat 사상이 동형이라는 조건을 complex 수준으로, 그리고 shift $[n]$을 허용하여 옮긴 것이다. 여기서 닫힘 자료 전체가 아니라 오직 $\omega_0$만이 nondegeneracy에 관여함에 유의한다. 곧 $n$-shifted symplectic 구조는 비축퇴 형식이라는 국소적 조건과 닫힘이라는 대역적 정합 자료를 함께 묶은 대상이다. Degree $n$을 바꾸면 서로 다른 기하가 나타나는데, 이를 낮은 degree부터 살펴본다.

::: 예시 6 ($0$-shifted: 고전적 symplectic variety)
$X$이 smooth 고전적 variety이면 $L_X=\Omega_X$, $T_X=\mathcal{T}_X$이 모두 degree $0$에 집중된 locally free sheaf이다. Degree $0$의 closed $2$-형식은 [참고 3](#rmk3){: data-lid="padbe" }에 의하여 통상적 closed $2$-형식 $\omega\in H^0(X,\Omega_X^2)$, $d_{\dR}\omega=0$과 같고, nondegeneracy $\omega_0^\flat:\mathcal{T}_X\overset{\sim}{\rightarrow}\Omega_X$은 각 점에서 [정의 4](#def4){: data-lid="dyjlk" }의 비축퇴성이다. 따라서 $0$-shifted symplectic derived stack 가운데 smooth 고전적 variety인 것은 정확히 통상적 symplectic variety이다. 가령 smooth variety $Y$의 cotangent bundle $T^\ast Y$은 canonical Liouville 형식 $\lambda$의 미분 $\omega=d_{\dR}\lambda$으로 $0$-shifted symplectic이며, 이것이 shifted 세계에서도 가장 기본적인 국소 모형이 된다.
:::

::: 예시 7 ($2$-shifted: 분류 stack $\mathbf{B}G$)
$G$을 $k$ 위의 reductive algebraic group, $\mathfrak{g}=\Lie(G)$을 그 Lie algebra라 하자. 분류 stack $\mathbf{B}G$은 geometric derived stack이고 ([§Derived scheme과 derived stack, ⁋예시 9](/ko/math/derived_algebraic_geometry/derived_schemes#ex9){: data-lid="e380f" }), 그 atlas $u:\Spec k\rightarrow\mathbf{B}G$은 $G$-torsor로서 relative dimension $\dim G$의 smooth morphism이므로 상대 여접 복합체는 fiber $G$의 항등원 cotangent space가 degree $0$에 놓인 $L_{\Spec k/\mathbf{B}G}\simeq\mathfrak{g}^\ast$이다. 추이 삼각형 ([§Derived scheme과 derived stack, ⁋명제 11](/ko/math/derived_algebraic_geometry/derived_schemes#prop11){: data-lid="6z99i" }) $u^\ast L_{\mathbf{B}G}\rightarrow L_{\Spec k}\rightarrow L_{\Spec k/\mathbf{B}G}$에서 $L_{\Spec k}=0$이므로 $u^\ast L_{\mathbf{B}G}\simeq L_{\Spec k/\mathbf{B}G}[-1]=\mathfrak{g}^\ast[-1]$, 곧 여접 복합체는 $L_{\mathbf{B}G}=\mathfrak{g}^\ast[-1]$이고 그 쌍대인 접복합체는 $T_{\mathbf{B}G}=\mathfrak{g}[1]$이다. Odd degree 대상의 exterior power에 대한 Koszul 부호 규칙에 의하여

$$\wedge^2L_{\mathbf{B}G}=\wedge^2\bigl(\mathfrak{g}^\ast[-1]\bigr)\simeq\Sym^2(\mathfrak{g}^\ast)[-2]$$

이다. $\mathbf{B}G$ 위의 quasi-coherent sheaf는 $G$의 representation이고 그 대역 절단은 $G$-불변원소이므로, degree $2$의 $2$-형식은

$$H^2\bigl(\mathbf{B}G,\wedge^2L_{\mathbf{B}G}\bigr)=H^0\bigl(\mathbf{B}G,\Sym^2\mathfrak{g}^\ast\bigr)=\bigl(\Sym^2\mathfrak{g}^\ast\bigr)^G$$

곧 $\mathfrak{g}$ 위의 $G$-불변 대칭 bilinear form과 같다. 이것이 유도하는 morphism은 $T_{\mathbf{B}G}=\mathfrak{g}[1]\rightarrow L_{\mathbf{B}G}[2]=\mathfrak{g}^\ast[1]$이므로, nondegeneracy는 이 bilinear form이 비축퇴라는 것이다. 

이 형식들을 닫는 방법은 유일하다. $G$가 reductive이고 $k$의 characteristic이 $0$이므로 $G$의 representation의 higher cohomology는 $0$이고, 따라서 모든 $i$와 $j\neq i$에 대하여 

$$H^j\bigl(\mathbf{B}G,\wedge^iL_{\mathbf{B}G}\bigr)=H^{j-i}\bigl(G,\Sym^i\mathfrak{g}^\ast\bigr)=0$$

이다. [정의 2](#def2){: data-lid="nwkj2" } 뒤에서 본 것과 같이 $\mathcal{A}^{2,\mathrm{cl}}(\mathbf{B}G,2)$를 계산하는 complex에서 $\omega_i$가 놓이는 factor는 $R\Gamma(\mathbf{B}G,\wedge^{2+i}L_{\mathbf{B}G})[2-i]$이고, 그 $j$번째 cohomology $H^{j+2-i}(\mathbf{B}G,\wedge^{2+i}L_{\mathbf{B}G})$는 $j=2i$일 때에만 $0$이 아닐 수 있다. 따라서 $i\geq1$인 factor들은 cohomological degree $2$ 이상에만 cohomology를 가지므로 $\mathcal{A}^{2,\mathrm{cl}}(\mathbf{B}G,2)\rightarrow\mathcal{A}^2(\mathbf{B}G,2)$는 동치이다. 곧 $\mathbf{B}G$ 위의 $2$-shifted symplectic 구조는 $\mathfrak{g}$ 위의 비축퇴 $G$-불변 대칭 bilinear form과 일대일 대응한다. 

$G$이 semisimple이면 Killing form $\kappa(x,y)=\operatorname{tr}(\ad x\circ\ad y)$이 이러한 형식을 주므로, $\mathbf{B}G$은 canonically $2$-shifted symplectic이다. Torus $T=\mathbb{G}_m^r$의 경우 $\mathfrak{g}=\mathfrak{t}$이 abelian이라 Killing form이 $0$이지만, adjoint 작용이 자명하여 $\mathfrak{t}$ 위의 임의의 비축퇴 대칭형식이 불변이므로, cocharacter lattice 위의 비축퇴 짝짓기를 하나 골라 $\mathbf{B}T$을 $2$-shifted symplectic으로 만들 수 있다. 특히 $\mathbf{B}\mathbb{G}_m$은 $\mathfrak{t}=k$ 위의 표준 짝짓기로 $2$-shifted symplectic이다.
:::

$0$-shifted 구조가 고전적 symplectic 기하를 그대로 담고 $2$-shifted 구조가 stack 방향의 대칭에서 나온다면, 우리에게 정작 흥미로운 것은 음의 shift이다. 음의 shift는 유도 두께에서, 특히 방정식이 만드는 장애에서 나타나며, 그 원형이 derived critical locus이다.

## Derived critical locus의 (-1)-shifted 구조

Smooth variety $U$ 위의 함수 $f:U\rightarrow\mathbb{A}^1$에 대하여, 그 미분 $\dd{f}$은 cotangent bundle $\Omega_U$의 절단이고, derived critical locus $\Crit(f)$은 $\dd{f}$의 유도 영점자리로 정의되었다. ([§Derived scheme과 derived stack, ⁋예시 17](/ko/math/derived_algebraic_geometry/derived_schemes#ex17){: data-lid="tajoq" }) 이 대상은 quasi-smooth이고 virtual dimension $0$이며, 그 여접 복합체는 Hessian이 주는 두 항의 complex로서 shift를 무시하면 자신의 dual과 같다는 것을 우리는 이미 보았다. 이제 이 동치가 $(-1)$-shifted symplectic 구조에서 나온다는 것을 보이자. 

$k$의 characteristic이 $0$이므로 connective한 commutative differential graded algebra로도 animated $k$-algebra를 나타낼 수 있다는 사실을 받아들인다. $B$가 smooth $k$-algebra $R$ 위에서 양의 homological degree의 변수들로 생성되는 graded polynomial algebra에 미분을 준 것이면, $L_B$는 Kähler differential의 differential graded module $\Omega_B$로 계산되고, $\Spec B$ 위의 closed 형식의 공간은 $\wedge^p\Omega_B$들과 그 위의 de Rham differential로 계산된다. 이 때 $d_{\dR}$은 homogeneous element $a$에 대하여 $d_{\dR}(ab)=(d_{\dR}a)b+(-1)^{\lvert a\rvert}ad_{\dR}b$를 만족하고 내부 미분 $d$와 반교환한다. 또, perfect obstruction theory $E$에 $\QCoh(t_0(X))$에서의 대칭인 동치 $E\simeq E^\vee[1]$이 주어진 것을 *symmetric obstruction theory*라 부른다.

::: 정리 8
$U$을 smooth $k$-scheme, $f:U\rightarrow\mathbb{A}^1$을 함수라 하자. Derived critical locus $\Crit(f)$은 canonically $(-1)$-shifted symplectic이다. 그 밑에 깔린 $2$-형식이 유도하는 nondegeneracy equivalence

$$T_{\Crit(f)}\overset{\sim}{\rightarrow}L_{\Crit(f)}[-1]$$

은 Hessian $\Hess(f)$의 대칭성에서 나오며, 이로써 $t_0(\Crit(f))$은 symmetric obstruction theory를 가진다.
:::
::: 증명
$Z=\Crit(f)$이라 적자. 이는 rank $\dim U$의 다발 $\Omega_U$의 절단 $\dd{f}$의 유도 영점자리이므로, [§Derived scheme과 derived stack, ⁋명제 13](/ko/math/derived_algebraic_geometry/derived_schemes#prop13){: data-lid="jtoy5" }을 $E=\Omega_U$, $s=\dd{f}$에 적용하면 embedding $Z\hookrightarrow U$의 상대 여접 복합체가 $L_{Z/U}\simeq(T_U\vert_Z)[1]$이 된다. $U$이 smooth이므로 $L_U=\Omega_U$은 degree $0$에 집중되고, [§Derived scheme과 derived stack, ⁋명제 11](/ko/math/derived_algebraic_geometry/derived_schemes#prop11){: data-lid="dc95o" }의 추이 삼각형이

$$L_Z\simeq\Bigl[T_U\vert_Z\xrightarrow{\Hess(f)}\Omega_U\vert_Z\Bigr]$$

을 주는데, 여기서 $\Omega_U$이 homological degree $0$, $T_U$이 degree $1$에 놓인다. 연결 morphism은 $Z$를 정의하는 방정식을 그 미분으로 보내는 conormal morphism이므로, 국소 좌표 $x_1,\ldots,x_m$에 대하여 방정식 $\partial_if$를 $\dd{(\partial_if)}=\sum_j(\partial_i\partial_jf)\dd{x_j}$로 보내는 Hessian이다. 이를 쌍대화하면

$$T_Z=L_Z^\vee\simeq\Bigl[T_U\vert_Z\xrightarrow{\Hess(f)^\top}\Omega_U\vert_Z\Bigr]$$

으로 $T_U$이 degree $0$, $\Omega_U$이 degree $-1$에 놓인다. Hessian은 이계 편미분의 행렬 $(\partial_i\partial_jf)$이라 대칭, 곧 $\Hess(f)^\top=\Hess(f)$이므로, 두 complex의 미분이 일치하여 shift $[-1]$만큼 어긋난 동일한 complex가 된다. 이것이 곧

$$T_Z\simeq L_Z[-1]$$

의 동치이며, degree를 대조하면 $n=-1$인 nondegeneracy 조건 $T_Z\simeq L_Z[n]$이다.

이제 이 동치를 주는 closed $2$-형식을 구성하자. $U$의 affine open $\Spec R$에서 $\dd{x_1},\ldots,\dd{x_m}$이 $\Omega_R$의 basis가 되는 $x_1,\ldots,x_m\in R$을 택하고, 그 dual basis를 $\partial_1,\ldots,\partial_m$이라 하자. $Z$의 이 부분은 homological degree $1$의 변수 $y_i$들에 대한 

$$B=R[y_1,\ldots,y_m],\qquad \dd{y_i}=\partial_if$$

로 나타난다. 여기서 $\dd{y_i}$는 $B$의 내부 미분이며, 이는 $\partial_1f,\ldots,\partial_mf$의 Koszul complex이다. $y_i$는 $\partial_i\in T_U$에 대응되므로 

$$\lambda=\sum_{i=1}^my_id_{\dR}x_i\in\Omega_B$$

는 $T_U\otimes\Omega_U$의 canonical element이고 좌표의 선택에 의존하지 않는다. 내부 미분을 $d$로 적으면 $d\lambda=\sum_i(\partial_if)d_{\dR}x_i=d_{\dR}f$이다. 이제 

$$\omega_0=d_{\dR}\lambda=\sum_{i=1}^md_{\dR}y_i\wedge d_{\dR}x_i$$

라 하면 이는 homological degree $1$, 곧 cohomological degree $-1$의 $2$-형식이고, $d$와 $d_{\dR}$이 반교환하므로 $d\omega_0=-d_{\dR}^2f=0$이고 $d_{\dR}\omega_0=0$이다. 따라서 $\omega=(\omega_0,0,0,\ldots)$은 degree $-1$의 closed $2$-형식이다. $\lambda$가 좌표에 의존하지 않으므로 이들은 $U$의 affine open들 위에서 서로 같고, 하나의 $\omega\in\mathcal{A}^{2,\mathrm{cl}}(Z,-1)$을 정의한다. 끝으로 $\omega_0^\flat$은 $\Omega_B$의 basis $d_{\dR}x_i,d_{\dR}y_i$와 그 dual basis에 대하여 부호를 무시하면

$$\frac{\partial}{\partial x_i}\mapsto d_{\dR}y_i,\qquad \frac{\partial}{\partial y_i}\mapsto d_{\dR}x_i$$

로 주어지므로 isomorphism $T_B\rightarrow\Omega_B[-1]$이다. 곧 $\omega$는 nondegenerate하고, $\omega_0^\flat$을 $Z$ 위의 두 항의 complex로 적은 것이 위의 동치이다. $E=L_Z\vert_{t_0(Z)}$라 하면 이로부터 $E\simeq E^\vee[1]$을 얻는다. $Z$는 quasi-smooth이므로 $E$는 [§Derived scheme과 derived stack, ⁋명제 15](/ko/math/derived_algebraic_geometry/derived_schemes#prop15){: data-lid="b7t6d" }의 증명에서 본 것과 같이 $t_0(Z)$의 perfect obstruction theory를 준다.
:::

$\Crit(f)$은 cotangent bundle $T^\ast U$ 안에서 영절단 $U$과 $\dd{f}$의 graph의 유도 교차이기도 하고, $T^\ast U$은 $\omega_{\mathrm{can}}=d_{\dR}\lambda$으로 $0$-shifted symplectic이다. ([예시 6](#ex6){: data-lid="0tqky" }) 우리는 뒤의 [정리 11](#thm11){: data-lid="la2lk" }에서 이로부터 $\Crit(f)$ 위의 $(-1)$-shifted symplectic 구조를 다시 얻는다. 

[정리 8](#thm8){: data-lid="lupa8" }에서 고전적 truncation $t_0(\Crit(f))$는 국소적으로 Jacobian ring $R/(\partial_1f,\ldots,\partial_mf)$의 spectrum일 뿐이지만, 유도 구조는 그 위에 symmetric obstruction theory를 준다. 거꾸로 모든 $(-1)$-shifted symplectic derived scheme이 국소적으로 이러한 꼴이라는 것이 다음의 정리이다.

::: 정리 9 (Brav–Bussi–Joyce의 Darboux 정리)
$k$가 algebraically closed이고 $(X,\omega)$이 locally of finite presentation인 $(-1)$-shifted symplectic derived scheme이라 하자. 그럼 $X$의 각 점은 Zariski 열린근방 $X'$을 가져서, 어떤 smooth scheme $U$ 위의 함수 $f:U\rightarrow\mathbb{A}^1$과 [정리 8](#thm8){: data-lid="xm9js" }의 형식 $\omega_f$에 대하여 $(-1)$-shifted symplectic derived scheme들의 동치

$$(X',\omega\vert_{X'})\simeq(\Crit(f),\omega_f)$$

가 성립한다. 그 결과 고전적 truncation $t_0(X)$은 자연스럽게 algebraic d-critical locus의 구조를 물려받는다.
:::

우리는 이 정리를 증명 없이 받아들인다. 그 아이디어는 다음과 같다. $X$를 국소적으로 smooth algebra $R$ 위에서 homological degree $1$ 이상의 변수들로 생성되는 differential graded algebra $B$로 나타내면, 한 점의 근방에서 $L_B$의 rank와 nondegeneracy를 비교하여 변수를 $R$의 좌표 $x_1,\ldots,x_m$과 degree $1$의 $y_1,\ldots,y_m$만으로 줄이고

$$\omega_0=\sum_{i=1}^md_{\dR}y_i\wedge d_{\dR}x_i$$

이 되도록 할 수 있다. 닫힘 자료까지 사용하면 $\lambda=\sum_iy_id_{\dR}x_i$에 대하여 $d\lambda=d_{\dR}\Phi$인 $\Phi\in R$을 얻고, 이는 $\dd{y_i}=\partial_i\Phi$라는 뜻이므로 $B$는 $\Crit(\Phi)$의 Koszul complex이다. 정리의 마지막 문장에 나오는 *algebraic d-critical locus*는 고전적 scheme $Y$와 다음의 자료 $s$의 쌍이다. $Y$는 $(\partial_1f,\ldots,\partial_mf)$가 생성하는 ideal $\mathcal{I}$에 대하여 $\Spec(\mathcal{O}_U/\mathcal{I})$ 꼴의 open subscheme들로 덮이고, $f$는 $Y$의 reduced subscheme 위에서 $0$이며, $s$는 국소적으로 class $f+\mathcal{I}^2$이다. 이 class가 서로 다른 국소 표현들 사이에서 일치한다는 것이 구조의 내용이다. 

이는 $(-1)$-shifted symplectic 구조가 enumerative geometry에 나타나는 이유를 설명한다. $k=\mathbb{C}$라 하자. Calabi–Yau 3-fold 위의 sheaf의 유도 moduli stack은 $(-1)$-shifted symplectic이다. ([정리 12](#thm12){: data-lid="hjmr1" } 뒤의 논의) Stable sheaf의 automorphism은 scalar뿐이고, 이를 제거한 moduli scheme $Y$도 [정리 9](#thm9){: data-lid="clcrd" }에서와 같이 국소적으로 $t_0(\Crit(f))$ 꼴이며 d-critical locus의 구조를 갖는다. 이 국소 표현에서 점 $x$에 $(-1)^{\dim U}(1-\chi(F_x))$를 대응시키는 함수를 Behrend 함수라 한다. 여기서 $F_x$는 $x$에서의 $f$의 Milnor fiber이다. 이 함수는 국소 표현의 선택에 의존하지 않으므로 $Y$ 전체에서 정의되고, $Y$가 proper이면 이를 가중치로 하는 Euler characteristic이 Donaldson–Thomas 불변량이다. 한편 $f$의 vanishing cycle이 주는 perverse sheaf는 ([\[층론\] §Perverse 층, ⁋정의 14](/ko/math/sheaf_theory/perverse_sheaves#def14){: data-lid="zm2cv" }) 국소 표현을 바꿀 때 principal $\mathbb{Z}/2$-bundle만큼 달라질 수 있으므로 그대로는 접착되지 않는다. 일반적으로 $(-1)$-shifted symplectic derived scheme $X$에 대하여 $L_X\vert_{t_0(X)}$의 determinant line bundle의 square root를 *orientation*이라 부르며, orientation을 하나 고르면 이 perverse sheaf들을 $t_0(X)$ 위의 하나의 perverse sheaf로 접착할 수 있다. $Y$ 위에서도 d-critical 구조가 정하는 canonical bundle의 square root를 고르면 같은 방법으로 perverse sheaf를 얻고, $Y$가 proper일 때 그 cohomology는 Euler characteristic이 Donaldson–Thomas 불변량인 graded vector space이다. 이 문단의 사실들은 증명 없이 받아들인다.

## Lagrangian과 mapping stack 구성

$n$-shifted symplectic 대상을 얻는 일반적인 방법으로 Lagrangian의 유도 교차와 mapping stack이 있다. 고전적으로 Lagrangian은 symplectic 형식의 restriction이 $0$인 절반 차원의 부분다양체였다. Derived stack에서는 <em-ko>restriction이 $0$이라는 것</em-ko>이 다시 성질이 아니라 자료가 된다.

::: 정의 10
$(X,\omega)$을 $n$-shifted symplectic derived stack, $g:L\rightarrow X$을 morphism이라 하자. $L$ 위의 *isotropic 구조*란 pullback $g^\ast\omega\in\mathcal{A}^{2,\mathrm{cl}}(L,n)$을 $0$으로 이어 주는 homotopy $\gamma$, 곧 closed $2$-형식으로서의 nullhomotopy $\gamma:g^\ast\omega\sim0$이다. 이 자료는 상대 접복합체 위의 morphism

$$\Theta_\gamma:T_{L/X}\rightarrow L_L[n-1]$$

을 유도한다. 실제로 합성

$$T_{L/X}\rightarrow T_L\rightarrow g^\ast T_X\overset{\omega_0^\flat}{\rightarrow}g^\ast L_X[n]\rightarrow L_L[n]$$

에서 처음 두 morphism의 합성은 $T_{L/X}$의 정의에 의하여 $0$과 이어지고, 뒤의 세 morphism의 합성은 $(g^\ast\omega_0)^\flat$이므로 $\gamma$에 의하여 $0$과 이어진다. 같은 morphism을 $0$과 잇는 이 두 homotopy의 차이는 $\operatorname{Map}(T_{L/X},L_L[n])$의 $0$에서의 loop, 곧 $T_{L/X}\rightarrow L_L[n-1]$이고, 이를 $\Theta_\gamma$로 정의한다. Isotropic 구조 $\gamma$이 *Lagrangian 구조*라는 것은 $\Theta_\gamma$이 동치인 것을 뜻하고, 이때 $g:L\rightarrow X$을 *Lagrangian morphism<sub>Lagrangian 사상</sub>*이라 부른다.
:::

여기서 $L$은 $X$와 같이 유한표현인 derived Artin stack이고 $T_{L/X}$는 $L_{L/X}$의 dual이다. 이 비축퇴 조건은 다음과 같이 읽을 수도 있다. $\gamma$는 합성 $T_L\rightarrow g^\ast T_X\rightarrow L_L[n]$을 $0$과 이으므로 $T_L$에서 $g^\ast T_X\rightarrow L_L[n]$의 homotopy fiber로의 morphism을 준다. $g^\ast T_X$ 위에서의 homotopy fiber를 비교하면 이는 $\Theta_\gamma:T_{L/X}\rightarrow L_L[n-1]$이므로, $\gamma$가 Lagrangian 구조인 것은

$$T_L\rightarrow g^\ast T_X\rightarrow L_L[n]\tag{$\ast$}$$

이 distinguished triangle인 것과 동치이다. 가령 $n=0$이고 $X$가 smooth symplectic variety, $g$가 smooth subvariety의 closed embedding이면, $\mathcal{A}^{2,\mathrm{cl}}(L,0)$이 discrete이므로 isotropic 구조는 $\omega\vert_L=0$이라는 성질이고, $T_{L/X}\simeq N_{L/X}[-1]$이므로 비축퇴 조건은 $\omega$가 유도하는 $N_{L/X}\rightarrow\Omega_L$이 isomorphism이라는 것이다. 이는 $L$이 절반 차원의 isotropic 부분다양체라는 고전적 조건과 같다. 

::: 정리 11 (Lagrangian 교차, PTVV)
$(X,\omega)$을 $n$-shifted symplectic derived stack, $g_1:L_1\rightarrow X$과 $g_2:L_2\rightarrow X$을 Lagrangian morphism이라 하자. 그럼 유도 올곱

$$L_1\times_X^hL_2$$

은 canonically $(n-1)$-shifted symplectic이다.
:::
::: 증명
$W=L_1\times_X^hL_2$이라 하고 그 projection을 $\pi_j:W\rightarrow L_j$, 합성 $W\rightarrow X$를 $q$라 하자. $W$의 정의에 의하여 $g_1\pi_1\simeq g_2\pi_2\simeq q$이므로, $\pi_1^\ast\gamma_1$과 $\pi_2^\ast\gamma_2$는 모두 $\mathcal{A}^{2,\mathrm{cl}}(W,n)$에서 $q^\ast\omega$를 $0$과 잇는 path이다. 이 둘을 이어 붙이면 $0$에서의 loop를 얻는다. $\mathcal{A}^{2,\mathrm{cl}}(W,n)$은 complex의 connective truncation이 주는 space이고 complex를 $[-1]$만큼 옮기는 것이 loop space를 취하는 것에 대응하므로, $\mathcal{A}^{2,\mathrm{cl}}(W,n)$의 $0$에서의 loop space는 $\mathcal{A}^{2,\mathrm{cl}}(W,n-1)$이다. 따라서 이 loop는 $W$ 위의 degree $n-1$의 closed $2$-형식 $\omega_W$이다. 

Nondegeneracy를 보이자. 이하의 대상들은 모두 $W$로 pullback한 것으로 보고 $\pi_j^\ast$과 $q^\ast$을 생략한다. $W$가 homotopy pullback이므로 $T_W\simeq T_{L_1}\times^h_{T_X}T_{L_2}$이고, 그 dual은 homotopy pushout $L_W\simeq L_{L_1}\amalg_{L_X}L_{L_2}$, 곧 

$$L_X\rightarrow L_{L_1}\oplus L_{L_2}\rightarrow L_W$$

가 distinguished triangle이다. 이를 $[n]$만큼 옮기면 $L_W[n-1]$은 $L_X[n]\rightarrow L_{L_1}[n]\oplus L_{L_2}[n]$의 homotopy fiber이다. 한편 ($\ast$)에 의하여 $T_{L_j}$는 $T_X\rightarrow L_{L_j}[n]$의 homotopy fiber이므로, $T_X$ 위에서 이들의 homotopy pullback을 취하면 $T_W$는 $T_X\rightarrow L_{L_1}[n]\oplus L_{L_2}[n]$의 homotopy fiber이다. 이 두 morphism은 동치 $\omega_0^\flat:T_X\simeq L_X[n]$으로 옮겨지므로 동치 

$$T_W\overset{\sim}{\rightarrow}L_W[n-1]$$

을 얻는다. 

이것이 부호를 무시하면 $\omega_W$의 밑에 깔린 형식이 주는 morphism임을 확인하면 된다. $L_X[n]\rightarrow L_{L_1}[n]\oplus L_{L_2}[n]$의 homotopy fiber의 점은 $L_X[n]$의 점 $z$와, $z$의 $L_{L_1}[n]$에서의 image를 $0$과 잇는 path $h_1$, $L_{L_2}[n]$에서의 image를 $0$과 잇는 path $h_2$로 이루어진다. $L_W[n]$에서 $h_1$과 $h_2$의 image는 모두 $z$의 image를 $0$과 잇는 path이고, 이 둘의 차이인 loop가 대응하는 $L_W[n-1]$의 점이다. 위의 동치 $T_W\rightarrow L_W[n-1]$에서 $z$는 $T_W\rightarrow T_X\simeq L_X[n]$의 값이고 $h_j$는 $\gamma_j$가 주는 homotopy이다. 따라서 이 동치는 합성 $T_W\rightarrow T_X\simeq L_X[n]\rightarrow L_W[n]$, 곧 $(q^\ast\omega_0)^\flat$을 $0$과 잇는 $\pi_1^\ast\gamma_1$과 $\pi_2^\ast\gamma_2$의 차이이고, 이는 $\omega_W$의 정의와 같다. 
:::

[정리 11](#thm11){: data-lid="hzk1o" }은 [정리 8](#thm8){: data-lid="yhp58" }의 derived critical locus에 적용된다. $U$이 smooth이면 cotangent bundle $T^\ast U$은 $0$-shifted symplectic이고, 영절단 $0:U\rightarrow T^\ast U$과 임의의 closed $1$-형식의 graph는 모두 Lagrangian morphism이다. 실제로 $1$-형식 $\alpha$의 graph $s_\alpha:U\rightarrow T^\ast U$은 $s_\alpha^\ast\lambda=\alpha$를 만족하므로 $s_\alpha^\ast\omega=d_{\dR}\alpha$이고, $\alpha$가 closed이면 $s_\alpha$는 절반 차원의 isotropic 부분다양체의 closed embedding이다. 특히 $\dd{f}$의 graph $\Gamma_{\dd{f}}$은 Lagrangian이다. 두 Lagrangian $0$과 $\Gamma_{\dd{f}}$의 유도 교차가 바로 $\Crit(f)$이므로, [정리 11](#thm11){: data-lid="piwmt" }이 $n=0$에서 $\Crit(f)$을 $(-1)$-shifted symplectic으로 만든다.

{% diagram Math/Derived_Algebraic_Geometry/Shifted_Symplectic_Structures-2.svg width="9.31em" alt="Crit(f)를 두 Lagrangian의 유도 교차로 본 pullback 사각형" %}

두 번째 보편적 조작은 mapping stack이다. 물리학의 AKSZ 구성을 derived 기하로 옮긴 PTVV의 정리는, source가 적당한 <em-ko>적분</em-ko> 자료를 가지면 target의 shifted symplectic 구조가 mapping stack으로 옮겨지되 source의 차원만큼 shift가 내려감을 말한다. 

이 자료를 정의하자. Derived stack $F$와 animated $k$-algebra $R$에 대하여 $F_R=F\times\Spec R$이라 적는다. 모든 $R$에 대하여 $\mathcal{O}_{F_R}$이 $\QCoh(F_R)$의 compact object, 곧 $\operatorname{Map}(\mathcal{O}_{F_R},-)$이 filtered colimit을 보존하는 대상이고, $F_R$ 위의 임의의 perfect complex $E$에 대하여 $R\Gamma(F_R,E)$가 $D(R)$의 perfect complex이면 $F$를 *$\mathcal{O}$-compact*라 부른다. $\mathcal{O}$-compact인 $F$의 *$d$-orientation*은 morphism 

$$\int_F:R\Gamma(F,\mathcal{O}_F)\rightarrow k[-d]$$

으로서, 모든 $R$과 $F_R$ 위의 모든 perfect complex $E$에 대하여 짝짓기 

$$R\Gamma(F_R,E)\otimes^{\mathbb{L}}_RR\Gamma(F_R,E^\vee)\rightarrow R\Gamma(F_R,\mathcal{O}_{F_R})\simeq R\Gamma(F,\mathcal{O}_F)\otimes_kR\overset{\int_F}{\rightarrow}R[-d]$$

이 동치 $R\Gamma(F_R,E)\rightarrow R\Gamma(F_R,E^\vee)^\vee[-d]$를 유도하는 것이다. $E=\mathcal{O}_F$에 대한 조건만으로는 충분하지 않다. 가령 $F=\mathbb{P}^1$이면 $R\Gamma(F,\mathcal{O}_F)=k$이므로 $d=0$에서 $\mathcal{O}_F$에 대한 짝짓기는 비축퇴이지만, $E=\mathcal{O}(1)$에 대해서는 $R\Gamma(F,E)$의 차원이 $2$이고 $R\Gamma(F,E^\vee)=0$이다.

::: 정리 12 (AKSZ mapping stack, PTVV)
$F$을 $\mathcal{O}$-compact이고 $d$-orientation $\int_F$을 갖춘 derived stack이라 하자. 그럼 임의의 $n$-shifted symplectic derived stack $(X,\omega)$에 대하여, $R\mapsto\operatorname{Map}_{\mathrm{dSt}}(F_R,X)$로 정의되는 mapping stack

$$\operatorname{Map}(F,X)$$

은 그 자체가 유한표현인 derived Artin stack이라는 가정 아래 canonically $(n-d)$-shifted symplectic이다. 그 형식은 evaluation morphism $\operatorname{ev}:F\times\operatorname{Map}(F,X)\rightarrow X$으로 $\omega$을 당긴 뒤 $F$ 위에서 $\int_F$으로 적분(transgression)하여 얻는다.
:::
::: 증명
$M=\operatorname{Map}(F,X)$이라 하자. Projection $F\times M\rightarrow M$의 fiber를 따른 적분이 형식에 대하여 정의된다는 다음 사실을 받아들인다. $F$가 $\mathcal{O}$-compact이면, 임의의 affine derived scheme $S$에 대하여 $F\times S$ 위의 형식에서 $F$ 방향으로는 함수인 성분만을 남기는 morphism 

$$R\Gamma(F\times S,\wedge^pL_{F\times S})\rightarrow R\Gamma(F,\mathcal{O}_F)\otimes_k\wedge^pL_S\qquad(p\geq0)$$

들이 존재하여 내부 미분과 $d_{\dR}$에 homotopy까지 호환되고, $S$에 대하여 함자적이다. 여기에 $\int_F\otimes\id$를 합성하면 $F\times S$ 위의 degree $n$의 closed $2$-형식으로부터 $S$ 위의 degree $n-d$의 closed $2$-형식을 얻는다. 이를 각각의 $S\rightarrow M$에 대하여 $\operatorname{ev}^\ast\omega$를 $F\times S$로 pullback한 것에 적용하고 이러한 $S$들 위에서 limit을 취하면, closed $2$-형식 

$$\int_F\operatorname{ev}^\ast\omega\in\mathcal{A}^{2,\mathrm{cl}}(M,n-d)$$

을 얻는다. 

이제 nondegeneracy를 보이면 된다. 점 $x:\Spec R\rightarrow M$은 morphism $\varphi:F_R\rightarrow X$에 대응한다. 여접 복합체는 square-zero extension으로의 확장을 분류하므로, connective $R$-module $N$에 대하여 $\operatorname{Map}(x^\ast L_M,N)$은 $\varphi$를 $F_{R\oplus N}\rightarrow X$로 확장하는 방법들의 공간이고, 이는 $\operatorname{Map}(\varphi^\ast L_X,\mathcal{O}_{F_R}\otimes_RN)$과 같다. $\varphi^\ast L_X$가 perfect이고 $F$가 $\mathcal{O}$-compact이므로 이는 $R\Gamma(F_R,\varphi^\ast T_X)\otimes_R^{\mathbb{L}}N$의 connective truncation이 주는 공간이고, 따라서 

$$x^\ast T_M\simeq R\Gamma(F_R,\varphi^\ast T_X)$$

이다. 이 동치에서 $\operatorname{ev}$가 $M$ 방향의 접복합체에 유도하는 morphism은 절단을 그 값으로 보내는 $R\Gamma(F_R,\varphi^\ast T_X)\otimes_R^{\mathbb{L}}\mathcal{O}_{F_R}\rightarrow\varphi^\ast T_X$이므로, $\int_F\operatorname{ev}^\ast\omega$의 밑에 깔린 $2$-형식은 짝짓기

$$R\Gamma(F_R,\varphi^\ast T_X)\otimes_R^{\mathbb{L}}R\Gamma(F_R,\varphi^\ast T_X)\overset{\omega_0}{\rightarrow}R\Gamma(F_R,\mathcal{O}_{F_R})[n]\overset{\int_F}{\rightarrow}R[n-d]$$

이다. $E=\varphi^\ast T_X$라 하면 $\omega$의 nondegeneracy는 $E\simeq E^\vee[n]$을 주고, 여기에 $d$-orientation의 조건을 $E$에 대하여 적용하면 

$$R\Gamma(F_R,E)\simeq R\Gamma(F_R,E^\vee)^\vee[-d]\simeq R\Gamma(F_R,E[-n])^\vee[-d]\simeq R\Gamma(F_R,E)^\vee[n-d]$$

이다. 이 합성이 위의 짝짓기가 유도하는 morphism $x^\ast T_M\rightarrow x^\ast L_M[n-d]$이므로, $\int_F\operatorname{ev}^\ast\omega$는 nondegenerate하다. 
:::

::: 참고 13
[정리 12](#thm12){: data-lid="mo5xa" }의 $d$-orientation은 여러 형태로 실현된다. Compact oriented $d$-manifold $M$에 대하여, 모든 $R$에 $M$의 singular simplicial set을 대응시키는 constant functor의 stackification을 $M$의 *Betti stack* $M_B$라 부른다. $M_B$ 위의 quasi-coherent sheaf는 $M$ 위의 local system들의 complex이고 $H^\ast(M_B,\mathcal{O})=H^\ast(M;k)$이므로, local system에 대한 Poincaré duality에 의하여 fundamental class에서의 값이 $d$-orientation을 준다. 또, 차원 $d$의 smooth projective Calabi–Yau variety에서는 trivialization $\omega_F\cong\mathcal{O}_F$와 trace morphism $H^d(F,\omega_F)\rightarrow k$가 Serre duality에 의하여 $d$-orientation을 준다. $R$에 $D(R)$의 perfect complex들의 공간을 대응시키는 functor를 $\operatorname{Perf}$라 하면, 점 $E$에서의 접복합체는 $R\mathcal{H}om(E,E)[1]$이고 짝짓기 $a\otimes b\mapsto\operatorname{tr}(ab)$는 $2$-shifted symplectic 구조의 밑에 깔린 형식이다. 이 형식이 닫힌다는 것은 받아들인다. $X$이 $2$-shifted인 $\mathbf{B}G$이나 $\operatorname{Perf}$일 때, source의 차원 $d$에 따라 $\operatorname{Map}(F,X)$은 $(2-d)$-shifted가 된다. 여기서 $\operatorname{Perf}$는 대각선이 representable한 derived Artin stack이 아니다. 대각선의 representability를 대각선 자신이 다시 atlas를 가진다는 조건으로 귀납적으로 완화한 *$n$-geometric* derived stack들을 생각하면, $\operatorname{Perf}$는 이러한 open substack들의 합집합, 곧 *locally geometric* derived stack이다. $\operatorname{Perf}$는 locally of finite presentation이어서 그 여접 복합체가 perfect이고, [정리 12](#thm12){: data-lid="bcq5y" }는 $\operatorname{Map}(F,X)$이 locally of finite presentation인 locally geometric derived stack일 때에도 그대로 성립한다. $d=2$이면 $0$-shifted가 되어 K3나 abelian surface 위의 sheaf의 moduli가 고전적 (holomorphic) symplectic 구조를 얻고, $d=3$이면 $(-1)$-shifted가 되어 [정리 9](#thm9){: data-lid="8bms8" }를 거쳐 Donaldson–Thomas 이론으로 이어지며, $d=4$이면 $(-2)$-shifted가 되어 Calabi–Yau 4-fold의 열거기하로 이어진다. 
:::

## 예시: shifted 구조의 생산

앞의 두 정리는 구체적 moduli를 계산 가능한 대상으로 만든다. 먼저 [예시 6](#ex6){: data-lid="ak7i7" }의 cotangent bundle을 임의의 shift로 올린 표준 대상을 본다.

::: 예시 14 (shifted cotangent stack)
Derived stack $X$과 정수 $n$에 대하여, *$n$-shifted 여접 stack* $T^\ast[n]X$을 $\Spec R$에 morphism $u:\Spec R\rightarrow X$와 $u^\ast L_X[n]$의 점의 쌍들의 공간

$$T^\ast[n]X(R)=\bigl\{(u,p)\mid u\in X(R),\quad p\in\operatorname{Map}(R,u^\ast L_X[n])\bigr\}$$

을 대응시키는 functor로 정의한다. 이는 $L_X[n]$의 전체 공간이며, $T_X[-n]$이 connective이면 $X$ 위의 상대 Spec $\rSpec_{\mathcal{O}_X}\Sym_{\mathcal{O}_X}(T_X[-n])$과 같다. $\rho:T^\ast[n]X\rightarrow X$를 projection이라 하면, tautological한 점 $p$의 $\rho^\ast L_X[n]\rightarrow L_{T^\ast[n]X}[n]$에서의 image가 degree $n$의 canonical Liouville $1$-형식 $\lambda$이고, $\omega=d_{\dR}\lambda$은 $(d_{\dR}\lambda,0,0,\ldots)$으로서 degree $n$의 closed $2$-형식이다. 두 distinguished triangle 

$$\rho^\ast L_X[n]\rightarrow T_{T^\ast[n]X}\rightarrow\rho^\ast T_X,\qquad \rho^\ast L_X[n]\rightarrow L_{T^\ast[n]X}[n]\rightarrow\rho^\ast T_X$$

사이에서 $\omega_0^\flat$은 부호를 무시하면 양 끝에 identity를 유도하고, 따라서 동치이다. 이는 $X$가 $x_i$들로 생성되는 affine derived scheme일 때 $\lambda=\sum p_id_{\dR}x_i$로부터 [정리 8](#thm8){: data-lid="tmnco" }의 증명과 같이 계산되며, 일반적인 $X$에 대해서는 받아들인다. $n=0$이고 $X$이 smooth 고전적 variety이면 $T^\ast[0]X=T^\ast X$은 [예시 6](#ex6){: data-lid="ut76w" }의 통상적 cotangent bundle과 그 Liouville symplectic 구조로 되돌아온다. $n$에 관계없이 base $X$는 stack이거나 유도 두께를 가져도 된다. 특히 $X=\mathbf{B}G$, $n=1$이면 $L_{\mathbf{B}G}[1]=\mathfrak{g}^\ast$이므로 $T^\ast[1]\mathbf{B}G\simeq[\mathfrak{g}^\ast/G]$은 coadjoint quotient이고, 이는 $1$-shifted symplectic이다.
:::

::: 예시 15 (local system의 moduli)
$G$을 semisimple algebraic group이라 하면 $\mathbf{B}G$은 [예시 7](#ex7){: data-lid="4srwq" }에 의하여 $2$-shifted symplectic이다. Compact oriented $d$-manifold $M$의 Betti stack $M_B$에 대하여, mapping stack

$$\operatorname{Loc}_G(M)=\operatorname{Map}(M_B,\mathbf{B}G)$$

은 $M$ 위의 $G$-local system들의 유도 moduli stack이고, $M_B$이 fundamental class로 $d$-orientation을 가지므로 [정리 12](#thm12){: data-lid="d207c" }에 의하여 $(2-d)$-shifted symplectic이다. $d=1$, 곧 $M=S^1$이면

$$\operatorname{Loc}_G(S^1)=\operatorname{Map}(S^1_B,\mathbf{B}G)\simeq[G/G]$$

은 adjoint quotient이다. $S^1$은 두 점을 두 path로 이은 것이므로 $S^1_B$는 homotopy pushout $\ast\amalg_{\ast\amalg\ast}\ast$이고, 따라서 $\operatorname{Map}(S^1_B,\mathbf{B}G)\simeq\mathbf{B}G\times^h_{\mathbf{B}G\times\mathbf{B}G}\mathbf{B}G$의 점은 $G$-torsor와 그 automorphism의 쌍, 곧 conjugation을 무시한 monodromy $g\in G$이기 때문이다. 이는 $1$-shifted symplectic이고, group-valued moment map 이론의 quasi-Hamiltonian 구조를 유도 기하로 실현한 것이다. $d=2$, 곧 $M$이 genus $g$의 compact Riemann surface $\Sigma_g$이면 $\operatorname{Loc}_G(\Sigma_g)$은 $0$-shifted symplectic이 되고, 그 형식은 character variety의 smooth한 부분에서 고전적 Atiyah–Bott–Goldman symplectic 형식과 같다. 이 마지막 형식을 Lagrangian 교차로도 볼 수 있다. $\Sigma_g$를 $m$개의 circle을 따라 경계가 있는 두 surface로 자르면, 각 조각의 $G$-local system을 경계로 제한하는 morphism은 Lagrangian morphism이다. 이는 surface와 그 경계의 상대적인 Poincaré duality가 [정의 10](#def10){: data-lid="dkhjv" }의 비축퇴 조건을 주기 때문이며, 증명 없이 받아들인다. 그럼 $\operatorname{Loc}_G(\Sigma_g)$이 $1$-shifted symplectic인 $[G/G]^m$ 위에서 두 Lagrangian의 유도 교차로 나타나고, [정리 11](#thm11){: data-lid="29kxc" }이 shift를 $1$에서 $0$으로 내려 같은 $0$-shifted 구조를 준다. 곧 하나의 shifted symplectic 형식이 mapping stack 관점과 Lagrangian 교차 관점에서 동시에 나오며, 이 정합성이 shifted symplectic 기하가 위상적 장이론의 언어를 대수기하 안에서 재현하는 방식이다.
:::

이로써 우리는 여접 복합체의 exterior power에서 출발하여 $p$-형식과 closed 형식의 공간을 세우고, 접복합체와 여접 복합체를 shift만큼 어긋난 동형으로 잇는 nondegeneracy를 부과하여 $n$-shifted symplectic 구조를 얻었다. Degree $0$은 고전적 symplectic variety를, degree $2$는 reductive group의 분류 stack을, degree $-1$은 derived critical locus와 Calabi–Yau 3-fold의 열거기하를 담는다. 그리고 Lagrangian 교차와 AKSZ mapping stack이라는 두 보편적 조작이 이 구조들을 서로 낳으며, 유도 moduli 위에 virtual class를 조직하는 symmetric 뼈대를 제공한다. 이것이 PTVV가 derived algebraic geometry 위에 세운 shifted symplectic 기하의 골격이다.

---

**참고문헌**

**[PTVV]** T. Pantev, B. Toën, M. Vaquié, G. Vezzosi, *Shifted symplectic structures*, Publications mathématiques de l'IHÉS 117 (2013), 271–328.  
**[BBJ]** C. Brav, V. Bussi, D. Joyce, *A Darboux theorem for shifted symplectic structures on derived Artin stacks, with applications*, Geometry & Topology 19 (2015), 1287–1359.  
**[Cal]** D. Calaque, *Lectures on shifted symplectic geometry*, lecture notes.  
**[Toë]** B. Toën, *Derived algebraic geometry*, EMS Surveys in Mathematical Sciences 1 (2014), 153–240.
