---
title: "모듈라이 공간의 stable cohomology"
description: "Surface bundle의 vertical tangent bundle로 Miller–Morita–Mumford class를 정의하고, 이들이 stable range에서 algebraically independent임을 branched cover의 구성으로 증명한다. Mapping class group의 homological stability와 Madsen–Weiss 정리를 소개하고, Thom spectrum의 rational cohomology를 계산하여 Mumford의 추정을 얻는다."
excerpt: "Miller–Morita–Mumford class의 독립성, homological stability, Madsen–Weiss 정리와 Mumford의 추정"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/stable_cohomology
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 23

published: false
---

[§Mapping class group, ⁋정리 16](/ko/math/moduli_of_curves/mapping_class_groups#thm16){: data-lid="c4r2k" }에 의하여 $M_g$의 rational cohomology는 $\operatorname{Mod}_g$의 group cohomology이고, 후자는 genus $g$ surface를 fiber로 갖는 bundle들의 characteristic class들의 ring이다. 이 관점에서는 서로 다른 genus의 surface를 이어 붙이는 연산을 사용할 수 있으며, 그 결과 $g$가 차수 $k$에 비하여 크면 $H^k(M_g;\mathbb{Q})$는 $g$에 의존하지 않게 된다. 이번 글에서 우리는 이 안정된 cohomology가 각 짝수 차수에 generator를 하나씩 갖는 polynomial ring이라는 Mumford의 추정을 다룬다. 우리는 이 polynomial ring이 cohomology에 단사로 들어간다는 것을 증명하고, 전사라는 것은 Madsen–Weiss 정리로부터 유도한다. 

이 글에서 곡선은 $\mathbb{C}$ 위의 것이고, 계수를 적지 않은 cohomology의 계수는 $\mathbb{Z}$이다. $\Sigma_g^b$는 genus $g$이고 $b$개의 boundary component를 갖는 compact connected oriented surface이고, $\operatorname{Mod}_g^b=\operatorname{Mod}(\Sigma_g^b)$로 적는다. 즉 위첨자는 boundary component의 개수를, $\operatorname{Mod}_{g,n}$의 둘째 아래첨자는 marked point의 개수를 뜻한다. $\Sigma_g=\Sigma_g^0$이고 $\operatorname{Mod}_g=\operatorname{Mod}_g^0$이다. 

## Surface bundle과 characteristic class

$\Diff^+(\Sigma_g^b)$를 $\partial\Sigma_g^b$의 근방에서 identity인 orientation-preserving diffeomorphism들의 topological group이라 하자. $\operatorname{Mod}_g^b=\pi_0\Diff^+(\Sigma_g^b)$이다. 

::: 정의 1
CW complex $B$ 위의 *surface bundle*은 fiber가 $\Sigma_g^b$이고 structure group이 $\Diff^+(\Sigma_g^b)$인 fiber bundle $\pi:E\rightarrow B$이다. Fiber들의 tangent bundle이 이루는 $E$ 위의 oriented rank $2$ vector bundle을 $\pi$의 *vertical tangent bundle*이라 부르고 $T_\pi$로 적는다. $T_\pi$의 Euler class를 $e=e(T_\pi)\in H^2(E)$라 하고, $K=-e$로 적는다. 
:::

$T_\pi$에 metric을 주면 $T_\pi$는 complex line bundle이 되고 $e=c_1(T_\pi)$이므로, $K$는 그 dual의 첫째 Chern class이다. $\pi$가 compact Riemann surface들의 holomorphic family라면 $T_\pi^\vee$는 relative dualizing sheaf $\omega_\pi$이므로 $K=c_1(\omega_\pi)$이다. $b\geq1$이면 $\partial E=B\times\partial\Sigma_g^b$이므로, $E$에 $b$개의 $B\times D^2$를 붙여 genus $g$의 closed surface를 fiber로 갖는 bundle을 얻는다. 이를 $\pi$를 <em-ko>닫은 것</em-ko>이라 부르자. 

[\[대수적 위상수학\] §분류공간, ⁋정리 8](/ko/math/algebraic_topology/classifying_spaces#thm8){: data-lid="4tczb" }에 의하여 fiber가 $\Sigma_g^b$인 surface bundle들은 $\B\Diff^+(\Sigma_g^b)$로의 homotopy class들로 분류된다. 다음 결과는 이 공간을 discrete group의 classifying space로 바꾸어 준다. 

::: 정리 2 (Earle–Eells, Earle–Schatz)
$g\geq2$이거나 $b\geq1$이면 $\Diff^+(\Sigma_g^b)$의 각각의 component는 weakly contractible이다. 
:::

따라서 이 가정 아래에서 $\B\Diff^+(\Sigma_g^b)\rightarrow\B\operatorname{Mod}_g^b$는 weak homotopy equivalence이고, CW complex $B$ 위의 surface bundle들의 isomorphism class는 $[B,\B\operatorname{Mod}_g^b]$와 일대일로 대응된다. 특히 $\B\operatorname{Mod}_g^b$ 위에 universal surface bundle이 존재하며, 이로부터 정의한 $\B\operatorname{Mod}_g^b$의 cohomology class는 surface bundle의 characteristic class가 된다. 

이러한 class를 얻기 위하여 fiber를 따른 적분을 정의하자. $E\rightarrow B$가 fiber bundle이고 $A\subseteq E$가 그 subbundle이며, fiber들의 pair $(F,F_0)$가 $q>2$에 대하여 $H^q(F,F_0)=0$을 만족한다 하자. 또 $\pi_1(B)$의 action에 대하여 invariant인 homomorphism $\varepsilon:H^2(F,F_0)\rightarrow\mathbb{Z}$가 주어졌다 하자. [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 15](/ko/math/algebraic_topology/fibrations#thm15){: data-lid="gz707" }의 spectral sequence는 $\pi_1(B)$가 fiber의 cohomology에 자명하지 않게 작용할 때에도, 또 fiber bundle의 pair에 대해서도, $E_2$항을 local coefficient를 갖는 cohomology

$$E_2^{p,q}=H^p\bigl(B;H^q(F,F_0)\bigr)\Rightarrow H^{p+q}(E,A)$$

로 바꾸면 성립한다. $q>2$인 row가 $0$이므로 $E_\infty^{k,2}$는 $H^{k+2}(E,A)$의 quotient이고 $E_2^{k,2}$의 subgroup이다. 이제 합성

$$\pi_!:H^{k+2}(E,A)\twoheadrightarrow E_\infty^{k,2}\hookrightarrow H^k\bigl(B;H^2(F,F_0)\bigr)\overset{\varepsilon}{\rightarrow}H^k(B)$$

을 *fiber를 따른 적분*이라 부른다. 별다른 말이 없으면 surface bundle에 대해서는 $A=\partial E$로 두고, $\varepsilon$은 fundamental class $[F,\partial F]$에서의 값을 취하는 것으로 한다. 

::: 명제 3
$\pi:E\rightarrow B$와 $A$, $\varepsilon$이 위와 같다 하자. 

1. $(E',A')\rightarrow B'$과 $\varepsilon'$이 같은 조건을 만족하고, bundle map $h:(E',A')\rightarrow(E,A)$가 $f:B'\rightarrow B$를 덮으며 fiber 위에서 $\varepsilon'\circ h^\ast=d\cdot\varepsilon$이라 하면, $\pi'_!(h^\ast y)=d\cdot f^\ast\pi_!(y)$이다. 
2. $x\in H^\bullet(B)$와 $y\in H^\bullet(E,A)$에 대하여 $\pi_!(\pi^\ast x\smile y)=x\smile\pi_!(y)$이고, $A=\emptyset$이면 $\pi_!(\pi^\ast x)=0$이다. 
3. $B$가 manifold이고 $\pi$가 closed surface를 fiber로 갖는 smooth한 surface bundle이며 $s:B\rightarrow E$가 smooth section이라 하자. $s(B)$의 normal bundle의 Thom class가 정의하는 class를 $v\in H^2(E)$라 하면, 임의의 $y\in H^\bullet(E)$에 대하여

    $$v\smile y=v\smile\pi^\ast s^\ast y,\qquad\pi_!(v\smile y)=s^\ast y$$

    이다. 특히 $v^2=-K\smile v$이다. 
:::
::: 증명
1. Bundle map $h$는 spectral sequence 사이의 morphism을 유도하고, 이는 $E_2^{k,2}$ 위에서 $f$와 $h^\ast:H^2(F,F_0)\rightarrow H^2(F',F'_0)$이 유도하는 map이다. 여기에 $\varepsilon'$을 합성하면 된다. 

2. Spectral sequence의 곱에서 $x$는 $E_2^{\bullet,0}$의 원소이므로 $x$를 왼쪽에서 곱하는 것은 부호 없이 $E_2^{\bullet,2}$ 위의 곱을 유도하고, 첫째 식을 얻는다. $A=\emptyset$이면 $\pi_!(1)\in H^{-2}(B)=0$이므로 둘째 식은 첫째 식에서 $y=1$로 둔 것이다. 

3. $s(B)$의 tubular neighborhood를 $U$라 하면 $s(B)$의 normal bundle은 $s^\ast T_\pi$이고, [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="d5hto" }의 Thom class는 excision에 의하여 $\widetilde{v}\in H^2(E,E\setminus s(B))\cong H^2(U,U\setminus s(B))$를 정의한다. $v$는 그 image이다. $U$는 $s(B)$로 deformation retract되므로 $H^\bullet(U)$에서 $y\vert_U=(\pi^\ast s^\ast y)\vert_U$이고, 따라서 $\widetilde{v}\smile y=\widetilde{v}\smile\pi^\ast s^\ast y$이다. 이로부터 첫째 식을 얻는다. $v$의 fiber로의 restriction은 한 점의 Poincaré dual이므로 $\pi_!(v)=1\in H^0(B)$이고, 짝수 차수의 $v$와는 곱의 순서를 바꿀 수 있으므로 둘째 결과에 의하여 $\pi_!(v\smile y)=s^\ast y$이다. 마지막으로 $s^\ast v=e(s^\ast T_\pi)=-s^\ast K$이므로, 첫째 식을 $y=v$와 $y=K$에 적용하면

    $$v^2=v\smile\pi^\ast s^\ast v=-v\smile\pi^\ast s^\ast K=-v\smile K$$

    이다. 
:::

::: 정의 4
$g\geq2$라 하고, $\pi:E\rightarrow\B\operatorname{Mod}_g$를 universal surface bundle이라 하자. $i\geq0$에 대하여

$$\kappa_i=\pi_!(K^{i+1})\in H^{2i}(\operatorname{Mod}_g)$$

를 *Miller–Morita–Mumford class*라 부른다. $b\geq1$이면 임의의 $g\geq0$에 대하여, $\B\operatorname{Mod}_g^b$ 위의 universal surface bundle을 닫은 것에 대한 같은 식으로 $\kappa_i\in H^{2i}(\operatorname{Mod}_g^b)$를 정의한다. 
:::

[명제 3](#prop3){: data-lid="6mbci" }의 첫째 결과에 의하여 임의의 surface bundle $\pi:E\rightarrow B$에 대하여 classifying map을 따른 $\kappa_i$의 pullback은 $\pi_!(K^{i+1})\in H^{2i}(B)$이고, 우리는 이를 $\kappa_i(\pi)$로 적는다. Capping homomorphism $\operatorname{Mod}_g^b\rightarrow\operatorname{Mod}_g$를 따른 $\kappa_i$의 pullback도 $\kappa_i$이다. $\kappa_0$은 fiber 위에서 $K$를 적분한 값이므로 $\kappa_0=-\rchi(\Sigma_g)=2g-2$이다. 

부호에는 두 가지 convention이 있다. $K=-e$이므로

$$\kappa_i=(-1)^{i+1}\pi_!(e^{i+1})$$

이고, 문헌에 따라서는 부호를 붙이지 않은 $e_i=\pi_!(e^{i+1})$을 사용하기도 한다. 우리의 부호는 대수적인 정의와 맞춘 것으로, 곡선들의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 $\kappa_i(\pi)=\pi_\ast\bigl(c_1(\omega_\pi)^{i+1}\bigr)$이다. [§Mapping class group, ⁋정리 16](/ko/math/moduli_of_curves/mapping_class_groups#thm16){: data-lid="2zc6t" }을 통하여 $\kappa_i$는 $H^{2i}(M_g;\mathbb{Q})$의 원소로도 볼 수 있다. 

Marked point가 하나 있는 경우는 universal bundle의 total space로 나타난다. 

::: 보조정리 5
$g\geq2$라 하고 $\pi:E\rightarrow\B\operatorname{Mod}_g$를 universal surface bundle이라 하자. $\B\operatorname{Mod}_{g,1}$은 $E$와 weakly homotopy equivalent하고, 이 equivalence는 $\pi$를 marked point를 잊는 homomorphism이 유도하는 map으로 옮긴다. 또 $\B\operatorname{Mod}_{g,1}$ 위의 universal surface bundle과 그 section $s$에 대하여 $\psi=s^\ast K\in H^2(\operatorname{Mod}_{g,1})$이라 하면, $\psi$는 $K\in H^2(E)$에 대응되고 $i\geq1$에 대하여 $\pi_!(\psi^i)=\kappa_{i-1}$이다. 
:::
::: 증명
$\Diff^+(\Sigma_g)$는 $\Sigma_g$ 위에 transitive하게 작용하고, 한 점 $z$의 stabilizer를 $\Diff^+(\Sigma_g,z)$라 하면 $\Diff^+(\Sigma_g)\rightarrow\Sigma_g$는 이를 fiber로 갖는 fibration이다. 따라서

$$E\simeq\E\Diff^+(\Sigma_g)\times_{\Diff^+(\Sigma_g)}\Sigma_g\simeq\B\Diff^+(\Sigma_g,z)$$

이다. $j\geq1$이면 $\pi_{j+1}(\Sigma_g)=0$이고 [정리 2](#thm2){: data-lid="kn6ap" }에 의하여 $\pi_j(\Diff^+(\Sigma_g))=0$이므로, [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 10](/ko/math/algebraic_topology/fibrations#thm10){: data-lid="c8b5p" }의 long exact sequence에서 $\pi_j(\Diff^+(\Sigma_g,z))=0$이다. 즉 $\B\Diff^+(\Sigma_g,z)\rightarrow\B\pi_0\Diff^+(\Sigma_g,z)=\B\operatorname{Mod}_{g,1}$은 weak homotopy equivalence이다. 

이 대응에서 $E$ 위의 surface bundle은 둘째 projection $E\times_{\B\operatorname{Mod}_g}E\rightarrow E$이고 $s$는 diagonal이다. 이 bundle의 vertical tangent bundle은 첫째 projection을 따른 $T_\pi$의 pullback이므로, diagonal을 따라 다시 당기면 $T_\pi$이다. 따라서 $\psi=K$이고 마지막 식은 $\kappa_{i-1}$의 정의이다. 
:::

## Mapping class group의 abelianization

낮은 차수의 homology는 Dehn twist들 사이의 relation으로 계산할 수 있다. $\Sigma_0^4$의 boundary component를 $d_0,d_1,d_2,d_3$이라 하고, 그 안의 simple closed curve $x,y,z$를 다음 그림과 같이 택하자. $x$는 $d_1,d_2$를, $y$는 $d_1,d_3$을, $z$는 $d_2,d_3$을 둘러싼다. 또 $T_{d_i}$를 $d_i$와 평행한 곡선에 대한 Dehn twist라 하자. 

{% diagram Math/Moduli_of_Curves/Stable_Cohomology-1.svg width="15.48em" alt="네 boundary component를 갖는 구면과 그 안의 두 component씩을 둘러싸는 곡선 x, y, z" %}

::: 명제 6 (Lantern relation)
$\operatorname{Mod}_0^4$에서 $T_xT_yT_z=T_{d_0}T_{d_1}T_{d_2}T_{d_3}$이다. 
:::
::: 증명
각각의 $d_i$를 marked point $s_i$를 갖는 disk로 막아 $\operatorname{Mod}_{0,4}$에서 먼저 계산하자. $s_1$과 $s_3$을 각각 반시계방향으로 도는, $s_2$를 base point로 하는 simple loop $\alpha$와 $\beta$를 택하되 $\alpha$는 $x$의 안쪽에, $\beta$는 $z$의 안쪽에 놓이도록 하자. [§Mapping class group, ⁋보조정리 7](/ko/math/moduli_of_curves/mapping_class_groups#lem7){: data-lid="gx1h0" }의 첫째 결과에서 $\alpha$를 왼쪽으로 민 곡선은 $s_1$만을 둘러싸므로 그 twist는 자명하고, 오른쪽으로 민 곡선은 $x$이다. 따라서 $\operatorname{Push}(\alpha)=T_x^{-1}$이고, 같은 이유로 $\operatorname{Push}(\beta)=T_z^{-1}$이다. 한편 그림에서 $s_2$로부터 보면 $s_3$은 $s_1$의 오른쪽에 있으므로, $\beta$를 돈 뒤 $\alpha$를 도는 loop은 $s_1$과 $s_3$을 함께 반시계방향으로 한 번 도는 simple loop $\gamma$와 homotopic하다. $\gamma$를 왼쪽으로 민 곡선은 $y$이고, 오른쪽으로 민 곡선은 $s_0$이 아닌 세 점을 모두 둘러싸므로 그 twist는 자명하다. 즉

$$T_y=\operatorname{Push}(\gamma)=\operatorname{Push}(\alpha)\operatorname{Push}(\beta)=T_x^{-1}T_z^{-1}$$

이고, $\operatorname{Mod}_{0,4}$에서 $T_xT_yT_z=1$이다. 

[§Mapping class group, ⁋보조정리 7](/ko/math/moduli_of_curves/mapping_class_groups#lem7){: data-lid="ffnjr" }의 둘째 결과에 의하여 $\operatorname{Mod}_0^4\rightarrow\operatorname{Mod}_{0,4}$의 kernel은 $T_{d_i}$들로 생성되고, 이들은 서로 교환되므로 적당한 정수 $a_i$에 대하여

$$T_xT_yT_z=T_{d_0}^{a_0}T_{d_1}^{a_1}T_{d_2}^{a_2}T_{d_3}^{a_3}$$

이다. 서로 다른 $i,j$를 택하고 나머지 두 boundary component를 disk로 막자. 그 결과는 annulus이고, $T_{d_i}$와 $T_{d_j}$는 모두 그 core curve에 대한 twist $T$가 되며, 막은 두 component에 대한 twist는 자명해진다. $x,y,z$는 각각 네 boundary component를 두 개씩으로 나누고 그 세 가지 방법이 모두 다르므로, 이 중 정확히 하나가 $d_i,d_j$를 같은 쪽에 두고 나머지 둘은 $d_i$와 $d_j$를 분리한다. 전자는 disk를 bound하므로 그 twist가 자명하고, 후자는 core curve와 isotopic하다. 따라서 $T^2=T^{a_i+a_j}$이다. $T^k$는 annulus의 두 boundary를 잇는 arc를 $k$바퀴 더 도는 arc로 옮기고 이들은 끝점을 고정하는 homotopy에 대하여 서로 다르므로, $T$의 order는 무한하고 $a_i+a_j=2$이다. 이것이 모든 $i\neq j$에 대하여 성립하므로 $a_0=a_1=a_2=a_3=1$이다. 
:::

$\Sigma_0^4$를 다른 surface에 embedding하면 그 surface의 mapping class group에서도 같은 relation을 얻는다. 

::: 정리 7
$g\geq3$이면 임의의 $n,b\geq0$에 대하여 $\operatorname{Mod}_{g,n}$과 $\operatorname{Mod}_g^b$의 abelianization은 $0$이다. 
:::
::: 증명
[§Mapping class group, ⁋보조정리 7](/ko/math/moduli_of_curves/mapping_class_groups#lem7){: data-lid="cfop1" }에 의하여 $\operatorname{Mod}_{g,b}$는 $\operatorname{Mod}_g^b$의 quotient이므로 후자만 보이면 충분하다. 또 같은 결과와 [§Mapping class group, ⁋정리 9](/ko/math/moduli_of_curves/mapping_class_groups#thm9){: data-lid="qje1k" }에 의하여 $\operatorname{Mod}_g^b$는 nonseparating simple closed curve들에 대한 Dehn twist와 boundary component에 평행한 곡선들에 대한 Dehn twist로 생성된다. 

$a,a'$이 $\Sigma_g^b$ 위의 nonseparating simple closed curve라 하자. $a$를 따라 자른 surface와 $a'$을 따라 자른 surface는 모두 genus $g-1$이고 $b+2$개의 boundary component를 가지므로, compact surface의 분류에 의하여 둘 사이의 diffeomorphism 중 원래의 $b$개의 boundary component의 근방에서 identity이고 $a$의 두 copy를 $a'$의 두 copy로 옮기며 붙이는 방법과 호환되는 것이 존재한다. 이는 $\varphi(a)=a'$인 $\varphi\in\operatorname{Mod}_g^b$를 정의하고 $T_{a'}=\varphi T_a\varphi^{-1}$이므로, 모든 nonseparating curve에 대한 Dehn twist는 abelianization에서 같은 class $t$를 갖는다. 

$g\geq3$이므로 $\Sigma_0^4$를, genus $g-3$이고 $4+b$개의 boundary component를 갖는 connected surface와 네 boundary component를 따라 붙이면 genus가 $(g-3)+3=g$인 $\Sigma_g^b$를 얻는다. $d_0,\ldots,d_3$이나 $x,y,z$ 중 어느 하나를 따라 $\Sigma_0^4$를 자르더라도 각각의 조각은 여전히 바깥의 connected surface와 만나므로, 이 일곱 곡선은 모두 nonseparating이다. 따라서 [명제 6](#prop6){: data-lid="9gw7c" }에서 $3t=4t$이고 $t=0$이다. 

이제 $\delta$를 $\Sigma_g^b$의 boundary component라 하자. $\Sigma_0^4$를, genus $g-2$이고 $3+(b-1)$개의 boundary component를 갖는 connected surface와 $d_1,d_2,d_3$을 따라 붙이면 genus가 $(g-2)+2=g$이고 $d_0$을 boundary component로 갖는 $\Sigma_g^b$를 얻으므로, $d_0=\delta$라 할 수 있다. 같은 이유로 $d_1,d_2,d_3,x,y,z$는 모두 nonseparating이고, [명제 6](#prop6){: data-lid="vzifz" }에서 $[T_\delta]+3t=3t$이므로 $[T_\delta]=0$이다. 
:::

따라서 $g\geq3$이면 $H^1(M_{g,n};\mathbb{Q})=0$일 뿐만 아니라 $H_1(\operatorname{Mod}_{g,n};\mathbb{Z})=0$이다. 가정 $g\geq3$은 필요하다. $\operatorname{Mod}_{1,1}$의 abelianization은 [§Mapping class group, ⁋예시 17](/ko/math/moduli_of_curves/mapping_class_groups#ex17){: data-lid="1xivf" }에서 보았듯 $\mathbb{Z}/12$이다. 또 [§Genus 2 곡선의 moduli, ⁋명제 4](/ko/math/moduli_of_curves/genus_two_curves#prop4){: data-lid="dfm0t" }에 의하여 $\mathcal{M}_2$ 위에는 order가 정확히 $10$인 line bundle $\mathcal{L}$이 존재하는데, $\mathcal{L}^{\otimes10}$의 trivialization은 character $\operatorname{Mod}_2\rightarrow\mu_{10}$을 정의하고, 이 character의 $k$제곱이 자명하면 $\mathcal{L}^{\otimes k}$도 자명하므로 이는 전사이다. 따라서 $\operatorname{Mod}_2$의 abelianization도 $0$이 아니다. 

## Homological stability

Boundary가 있는 surface들 사이에는 다음의 세 가지 map이 있다. $\Sigma_0^3$을 두 boundary component를 따라 $\Sigma_g^b$에 붙이면 $\Sigma_{g+1}^{b-1}$을, 한 boundary component를 따라 붙이면 $\Sigma_g^{b+1}$을, disk를 붙이면 $\Sigma_g^{b-1}$을 얻는다. Diffeomorphism을 새로 붙인 부분 위에서 identity로 연장하면 homomorphism

$$\alpha:\operatorname{Mod}_g^b\rightarrow\operatorname{Mod}_{g+1}^{b-1}\quad(b\geq2),\qquad\beta:\operatorname{Mod}_g^b\rightarrow\operatorname{Mod}_g^{b+1}\quad(b\geq1),\qquad\gamma:\operatorname{Mod}_g^b\rightarrow\operatorname{Mod}_g^{b-1}\quad(b\geq1)$$

을 얻는다. $\beta$를 거친 뒤 새로 생긴 boundary component 하나를 disk로 막으면 처음의 surface를 돌려받으므로, 적당한 $\gamma$에 대하여 $\gamma\circ\beta=\id$이다. 다음 정리는 Harer가 1985년에 더 좁은 범위에서 증명하였고, Ivanov, Boldsen, Randal-Williams 등이 범위를 넓힌 것이다. 

::: 정리 8 (Harer, Boldsen, Randal-Williams)
$g\geq0$이라 하자. 

1. $\alpha_\ast:H_k(\operatorname{Mod}_g^b;\mathbb{Z})\rightarrow H_k(\operatorname{Mod}_{g+1}^{b-1};\mathbb{Z})$은 $3k\leq2g+1$이면 전사이고 $3k\leq2g-2$이면 isomorphism이다. 
2. $\beta_\ast:H_k(\operatorname{Mod}_g^b;\mathbb{Z})\rightarrow H_k(\operatorname{Mod}_g^{b+1};\mathbb{Z})$은 항상 단사이고 $3k\leq2g$이면 isomorphism이다. 
3. $\gamma_\ast:H_k(\operatorname{Mod}_g^b;\mathbb{Z})\rightarrow H_k(\operatorname{Mod}_g^{b-1};\mathbb{Z})$은 $3k\leq2g$이면 isomorphism이다. $b\geq2$이면 $\gamma_\ast$는 항상 전사이고, $b=1$이면 $3k\leq2g+3$에 대하여 전사이다. 
:::

합성 $\alpha\circ\beta:\operatorname{Mod}_g^1\rightarrow\operatorname{Mod}_{g+1}^1$은 $\Sigma_1^2$를 붙이는 homomorphism이다. 이를 따른 colimit을

$$\operatorname{Mod}_\infty=\varinjlim_g\operatorname{Mod}_g^1$$

로 적는다. Homology는 filtered colimit과 교환되므로 $H_k(\operatorname{Mod}_\infty;\mathbb{Z})=\varinjlim_gH_k(\operatorname{Mod}_g^1;\mathbb{Z})$이다. 

::: 따름정리 9
$g\geq2$이고 $3k\leq2g-2$이면 임의의 abelian group $A$에 대하여 다음의 isomorphism들

$$H^k(\operatorname{Mod}_g;A)\cong H^k(\operatorname{Mod}_g^1;A)\cong H^k(\operatorname{Mod}_\infty;A)$$

이 capping homomorphism과 inclusion에 의하여 유도된다. 특히 이 범위에서 $H^k(M_g;\mathbb{Q})$는 $g$에 의존하지 않는다. 
:::
::: 증명
$3k\leq2g-2$이면 $k$ 이하의 모든 차수와 $g$ 이상의 모든 genus에 대하여 같은 부등식이 성립한다. 따라서 [정리 8](#thm8){: data-lid="ypyqe" }에 의하여 $j\leq k$에 대한 $H_j(\operatorname{Mod}_g^1;\mathbb{Z})\rightarrow H_j(\operatorname{Mod}_g;\mathbb{Z})$와 $H_j(\operatorname{Mod}_g^1;\mathbb{Z})\rightarrow H_j(\operatorname{Mod}_\infty;\mathbb{Z})$은 모두 isomorphism이다. $H^k$는 universal coefficient theorem에 의하여 $H_k$와 $H_{k-1}$로 결정되므로 첫째 주장을 얻는다. 둘째 주장은 [§Mapping class group, ⁋정리 16](/ko/math/moduli_of_curves/mapping_class_groups#thm16){: data-lid="khvla" }에서 따라온다. 
:::

이 범위를 *stable range*라 부른다. Galatius, Kupers, Randal-Williams는 $\operatorname{Mod}_{3k-1}^1\rightarrow\operatorname{Mod}_{3k}^1$의 relative homology group $H_{2k}(\operatorname{Mod}_{3k}^1,\operatorname{Mod}_{3k-1}^1;\mathbb{Z})$이 $0$이 아님을 보였으므로, 범위의 기울기 $2/3$은 더 크게 할 수 없다. 

$k=2$일 때 [따름정리 9](#cor9){: data-lid="4eo1p" }의 범위는 $g\geq4$이고, 이 경우의 homology와 그 바로 바깥의 $g=3$인 경우는 다음과 같이 알려져 있다. 

::: 정리 10 (Harer, Korkmaz–Stipsicz, Sakasai)
$g\geq4$이면 $H_2(\operatorname{Mod}_g;\mathbb{Z})\cong\mathbb{Z}$이고, $H_2(\operatorname{Mod}_3;\mathbb{Z})\cong\mathbb{Z}\oplus\mathbb{Z}/2$이다. 
:::

[정리 7](#thm7){: data-lid="jqyz6" }과 universal coefficient theorem에 의하여 $g\geq3$이면 $H^2(\operatorname{Mod}_g;\mathbb{Z})\cong\Hom(H_2(\operatorname{Mod}_g;\mathbb{Z}),\mathbb{Z})\cong\mathbb{Z}$이다. 이는 $\mathcal{M}_g$ 위의 line bundle들과 다음과 같이 이어진다. [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="pzl2a" }에 의하여 곡선의 family $\pi$마다 rank $g$ vector bundle $\pi_\ast\omega_\pi$가 base change와 호환되도록 정해지므로, 이들은 $\mathcal{M}_g$ 위의 vector bundle을 정의한다. 그 첫째 Chern class를 $\lambda$라 하자. Mumford와 Arbarello–Cornalba에 의하면 $g\geq3$일 때 $c_1:\Pic(\mathcal{M}_g)\rightarrow H^2(\operatorname{Mod}_g;\mathbb{Z})$는 isomorphism이고, 두 group은 $\lambda$로 생성되는 $\mathbb{Z}$이다. $\kappa_1$과의 관계는 Grothendieck–Riemann–Roch 정리로 계산할 수 있다. $R^1\pi_\ast\mathcal{O}\cong(\pi_\ast\omega_\pi)^\vee$이므로 $\pi_\ast\mathcal{O}-R^1\pi_\ast\mathcal{O}$의 첫째 Chern class는 $\lambda$이고, 이는 $T_\pi$의 Todd class의 차수 $2$인 부분 $K^2/12$의 fiber를 따른 적분과 같다. 즉 $\kappa_1=12\lambda$이다. 

## Surface를 이어 붙이는 연산

두 surface $\Sigma_g^1$과 $\Sigma_h^1$을 $\Sigma_0^3$의 두 boundary component에 붙이면 $\Sigma_{g+h}^1$을 얻고, 이는 homomorphism

$$\mu:\operatorname{Mod}_g^1\times\operatorname{Mod}_h^1\rightarrow\operatorname{Mod}_{g+h}^1$$

을 정의한다. $\kappa_i$는 이 연산에 대하여 덧셈적이다. 

::: 명제 11
$i\geq1$이면 $H^{2i}(\operatorname{Mod}_g^1\times\operatorname{Mod}_h^1)$에서

$$\mu^\ast\kappa_i=\pr_1^\ast\kappa_i+\pr_2^\ast\kappa_i$$

이다. 
:::
::: 증명
$B=\B\operatorname{Mod}_g^1\times\B\operatorname{Mod}_h^1$이라 하고, $\pr_1,\pr_2$로 당긴 universal surface bundle을 $\pi_1:E_1\rightarrow B$, $\pi_2:E_2\rightarrow B$라 하자. $\mu$로 당긴 universal surface bundle을 닫은 것은

$$E=E_1\cup(B\times P)\cup E_2$$

이고, 여기서 $P$는 $\Sigma_0^3$의 남은 boundary component를 disk로 막은 것, 즉 annulus이다. $\pi:E\rightarrow B$에 대하여 $B\times P$ 위에서 $T_\pi$는 $TP$의 pullback이다. $TP$의 trivialization $\tau$를 하나 고정하자. 

Line bundle $L$과 부분공간 $A$ 위의 $L$의 trivialization $\tau$에 대하여 relative Chern class $c_1(L,\tau)\in H^2(X,A)$가 정의되고, 이는 pullback과 호환되며 $H^2(X)$에서의 image는 $c_1(L)$이다. 따라서 $T_\pi^\vee$와 $\tau$는 $K$의 lift $K_\tau\in H^2(E,B\times P)$를 정의한다. 

$$H^\bullet(E,B\times P)\cong H^\bullet(E_1,\partial E_1)\oplus H^\bullet(E_2,\partial E_2)$$

에서 $K_\tau$의 두 성분을 $K_1,K_2$라 하자. $\varepsilon$을 $H^2(\Sigma_{g+h},P)\rightarrow H^2(\Sigma_{g+h})\cong\mathbb{Z}$로 택하면 이는 $H^2(\Sigma_g^1,\partial\Sigma_g^1)\oplus H^2(\Sigma_h^1,\partial\Sigma_h^1)\cong\mathbb{Z}^2$ 위에서 두 성분으로의 projection $\varepsilon_1,\varepsilon_2$의 합이다. Fiber를 따른 적분은 $\varepsilon$에 대하여 덧셈적이므로, $(E,\emptyset)\rightarrow(E,B\times P)$와 $\varepsilon$에, 또 두 inclusion $(E_j,\partial E_j)\rightarrow(E,B\times P)$와 $\varepsilon_j$에 [명제 3](#prop3){: data-lid="mnh03" }의 첫째 결과를 적용하면

$$\mu^\ast\kappa_i=\pi_!(K^{i+1})=\pi_{1!}(K_1^{i+1})+\pi_{2!}(K_2^{i+1})$$

이다. 

이제 $\pi_1$을 닫은 것을 $\widehat{\pi}_1:\widehat{E}_1=E_1\cup(B\times D)\rightarrow B$라 하고, $\widehat{K}=-e(T_{\widehat{\pi}_1})$이라 하자. $\partial E_1$ 위의 trivialization $\tau$는 $\widehat{K}$의 lift $\widehat{K}_\tau\in H^2(\widehat{E}_1,\partial E_1)$을 정의하고, 이 group은 $H^2(E_1,\partial E_1)\oplus H^2(B\times D,B\times\partial D)$이다. 첫째 성분은 $K_1$이다. $B\times D$ 위에서 $T_{\widehat{\pi}_1}$과 $\tau$는 모두 $D$에서 당긴 것이므로 둘째 성분은 $H^2(D,\partial D)$의 원소의 pullback이고, $i\geq1$이면 그 $i+1$제곱은 $H^{2i+2}(D,\partial D)=0$의 원소의 pullback이므로 $0$이다. 따라서 $\widehat{K}_\tau^{i+1}$의 성분은 $K_1^{i+1}$과 $0$이고, 앞에서와 같이 $\pr_1^\ast\kappa_i=\widehat{\pi}_{1!}(\widehat{K}^{i+1})=\pi_{1!}(K_1^{i+1})$이다. $E_2$에 대해서도 같으므로 원하는 식을 얻는다. 
:::

$i=0$이면 둘째 성분이 사라지지 않고, 실제로 $2(g+h)-2$는 $(2g-2)+(2h-2)$와 다르다. $\operatorname{Mod}_g^1\rightarrow\operatorname{Mod}_{g+1}^1$은 $\mu$를 $\operatorname{Mod}_g^1\times\{1\}\subseteq\operatorname{Mod}_g^1\times\operatorname{Mod}_1^1$로 제한한 것이고 $i\geq1$일 때 $\kappa_i$는 자명한 group의 cohomology에서 $0$이므로, <em-ko>$i\geq1$이면 stabilization은 $\kappa_i$를 $\kappa_i$로 당긴다</em-ko>. 따라서 $\kappa_i$들은 $H^{2i}(\operatorname{Mod}_\infty;\mathbb{Q})$의 원소를 정의한다. 

## 분기하는 cover와 class의 비자명성

이제 $\kappa_i$가 $0$이 아닌 surface bundle을 구성한다. 핵심은 section을 갖는 surface bundle에 대하여 그 section을 따라 분기하는 cover를 취하면, 새로운 bundle의 $\kappa_i$에 $\psi^i$의 항이 나타난다는 것이다. 

::: 명제 12 (Miller, Morita)
임의의 $i\geq0$과 $G\geq2$에 대하여, 적당한 $h\geq G$가 존재하여 $H^{2i}(\operatorname{Mod}_h;\mathbb{Q})$에서 $\kappa_i\neq0$이다. 
:::
::: 증명
$i$에 대한 귀납법을 사용한다. $i=0$이면 $\kappa_0=2h-2\neq0$이다. $i\geq1$이라 하고, 어떤 $g\geq2$에 대하여 $H^{2i-2}(\operatorname{Mod}_g;\mathbb{Q})$에서 $\kappa_{i-1}\neq0$이라 하자. 

첫째로, 임의의 $c\in\mathbb{Q}\setminus\{0\}$에 대하여 $H^{2i}(\operatorname{Mod}_{g,1};\mathbb{Q})$에서 $\kappa_i+c\psi^i\neq0$임을 보인다. [보조정리 5](#lem5){: data-lid="520ab" }에 의하여 $\B\operatorname{Mod}_{g,1}$은 $\B\operatorname{Mod}_g$ 위의 universal surface bundle의 total space이고, 이 위의 $\kappa_i$는 $\B\operatorname{Mod}_g$의 $\kappa_i$의 pullback이다. 따라서 이 bundle의 fiber를 따라 적분하면 [명제 3](#prop3){: data-lid="r55kn" }의 둘째 결과와 [보조정리 5](#lem5){: data-lid="z8l1l" }에 의하여

$$\pi_!(\kappa_i+c\psi^i)=c\kappa_{i-1}\neq0$$

이다. 

둘째로, 한 fiber의 cover를 구성한다. $F$를 genus $g$의 곡선, $z\in F$라 하고 $\Phi=\pi_1(F\setminus\{z\})$라 하자. $\Phi$는 $a_1,b_1,\ldots,a_g,b_g$로 생성되는 free group이고, $z$를 한 바퀴 도는 loop $\ell$은 $\prod_j[a_j,b_j]$이다. $m\geq2$에 대하여 $H_m$을 대각성분이 $1$인 $\mathbb{Z}/m$ 위의 $3\times3$ upper triangular matrix들의 group이라 하고, $E_{jk}$를 $(j,k)$-성분만 $1$인 matrix라 하자. Homomorphism $\rho:\Phi\rightarrow H_m$을

$$\rho(a_1)=1+E_{12},\qquad\rho(b_1)=1+E_{23},\qquad\rho(a_j)=\rho(b_j)=1\quad(j\geq2)$$

으로 정의하면 $\rho(\ell)=[1+E_{12},1+E_{23}]=1+E_{13}$이다. $H_m$은 $1+E_{12}$와 $1+E_{23}$으로 생성되므로 $\rho$는 전사이고, $\rho(\ell)$의 order는 $m$이다. $N=\ker\rho$에 대응하는 $F\setminus\{z\}$의 cover에 유한 개의 점을 더하여 얻는 곡선을 $F''$이라 하면, $F''\rightarrow F$는 degree $d=m^3$이고 $z$ 위의 $m^2$개의 점에서만 ramification index $m$으로 분기한다. [\[리만 곡면\] §정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="2fk0y" }에 의하여 $F''$의 genus $g''$은

$$2g''-2=m^3(2g-2)+m^2(m-1)$$

을 만족하므로, $m$을 충분히 크게 택하여 $g''\geq G$이도록 할 수 있다. 

셋째로, 이 cover를 family로 연장한다. $\Gamma_1$을 $H_1(F;\mathbb{Z}/3)$ 위에 자명하게 작용하는 $\operatorname{Mod}_{g,1}$의 원소들의 subgroup이라 하자. [§Mapping class group, ⁋명제 10](/ko/math/moduli_of_curves/mapping_class_groups#prop10){: data-lid="p1swe" }, [§Mapping class group, ⁋정리 12](/ko/math/moduli_of_curves/mapping_class_groups#thm12){: data-lid="ooe3u" }, [§Mapping class group, ⁋보조정리 15](/ko/math/moduli_of_curves/mapping_class_groups#lem15){: data-lid="cwg8d" }에 의하여 $\Gamma_1$은 $\operatorname{Teich}_{g,1}$ 위에 properly discontinuous하고 자유롭게 작용한다. 따라서 $Y_1=\operatorname{Teich}_{g,1}/\Gamma_1$은 complex manifold이고, [§Teichmüller 공간, ⁋정리 15](/ko/math/moduli_of_curves/teichmuller_spaces#thm15){: data-lid="pfbo9" }의 universal family의 quotient는 section $s$를 갖는 $Y_1$ 위의 곡선들의 family $\mathcal{C}_1\rightarrow Y_1$이다. [§Teichmüller 공간, ⁋정리 13](/ko/math/moduli_of_curves/teichmuller_spaces#thm13){: data-lid="ihus3" }에 의하여 $\operatorname{Teich}_{g,1}$은 contractible이므로 $\pi_1(Y_1)=\Gamma_1$이고 $\pi_2(Y_1)=0$이다. $W=\mathcal{C}_1\setminus s(Y_1)$이라 하면 $W\rightarrow Y_1$은 fiber가 $F\setminus\{z\}$인 fiber bundle이므로 exact sequence

$$1\rightarrow\Phi\rightarrow\pi_1(W)\rightarrow\Gamma_1\rightarrow1$$

을 얻는다. Finitely generated group $\Phi$의 index $d$인 subgroup은 유한 개이므로, conjugation이 $N$을 보존하는 $\pi_1(W)$의 원소들의 subgroup $Q$는 유한한 index를 갖고 $\Phi\subseteq Q$이다. 

$Q$는 conjugation으로 $N$의 abelianization $H_1(F''\setminus\{z\text{ 위의 점들}\};\mathbb{Z})$ 위에 작용한다. $H_1(F'';\mathbb{Z})$는 이 group을 $f\ell^mf^{-1}$ ($f\in\Phi$)들의 class로 나눈 것이다. $\ell$은 $s(Y_1)$의 normal circle bundle의 fiber이고 이 bundle은 oriented이므로, $\pi_1(W)$의 원소에 의한 $\ell$의 conjugate는 $\Phi$ 안에서 $\ell$과 conjugate이다. 따라서 $Q$는 $H_1(F'';\mathbb{Z}/3)$ 위에 작용하고, $N$은 자명하게 작용한다. $R$을 이 action의 kernel이라 하면 $R$은 $\pi_1(W)$에서 유한한 index를 갖는다. $f\in\Phi$의 action은 $f$가 정의하는 $F''\rightarrow F$의 deck transformation이 유도하는 것이고, deck transformation은 $F''$의 automorphism이므로 [§Mapping class group, ⁋보조정리 15](/ko/math/moduli_of_curves/mapping_class_groups#lem15){: data-lid="0678g" }에 의하여 $f\in R$인 것은 $f\in N$인 것과 동치이다. 즉

$$R\cap\Phi=N$$

이다. $R$의 $\Gamma_1$에서의 image를 $\Gamma_0$이라 하자. $\Gamma_0$은 $\operatorname{Mod}_{g,1}$의 유한한 index의 subgroup이다. $Y=\operatorname{Teich}_{g,1}/\Gamma_0$이라 하고, $\pi':E'\rightarrow Y$를 $\mathcal{C}_1$의 pullback, $s:Y\rightarrow E'$을 그 section이라 하자. $\pi_1(E'\setminus s(Y))=R\Phi$이고 $[R\Phi:R]=[\Phi:N]=d$이므로, $R$은 $E'\setminus s(Y)$의 degree $d$인 connected cover $W''$를 정의한다. $R\rightarrow\Gamma_0$이 전사이고 $R\cap\Phi=N$이므로 $W''\rightarrow Y$의 fiber는 $N$에 대응하는 $F\setminus\{z\}$의 connected cover이다. 

$E'$의 $s(Y)$ 근방에서 $s(Y)=\{u=0\}$인 holomorphic coordinate $(y,u)$를 택하면, $\rho(\ell)$의 order가 $m$이므로 그 위에서 $W''$의 각각의 component는 $(y,w)\mapsto(y,w^m)$이 정의하는 punctured disk들의 family이다. 여기에 $w=0$인 점들을 더하면 $W''$는 complex manifold $E''$으로 연장되고, 이 연장은 좌표의 선택에 의존하지 않는다. 이로부터 proper holomorphic submersion $\pi'':E''\rightarrow Y$와 $p:E''\rightarrow E'$을 얻고, $\pi''$의 fiber는 genus $g''$의 곡선이다. 

{% diagram Math/Moduli_of_Curves/Stable_Cohomology-2.svg width="13.32em" alt="section을 따라 분기하는 cover p와 Y 위의 두 surface bundle" %}

넷째로, $\kappa_i(\pi'')$을 계산한다. $K'=c_1(\omega_{\pi'})$, $K''=c_1(\omega_{\pi''})$이라 하고 $v\in H^2(E';\mathbb{Q})$를 $s(Y)$의 class라 하자. $w=0$이 정의하는 divisor를 $D''$이라 하면 $\dd{(w^m)}=mw^{m-1}\dd{w}$이므로 $\omega_{\pi''}=p^\ast\omega_{\pi'}\otimes\mathcal{O}\bigl((m-1)D''\bigr)$이고, $p^\ast v=m[D'']$이다. 따라서 $c=1-\frac{1}{m}$에 대하여

$$K''=p^\ast(K'+cv)$$

이다. [명제 3](#prop3){: data-lid="018mg" }의 셋째 결과에 의하여 $j\geq1$이면 $v^j=(-K')^{j-1}v$이므로

$$\begin{aligned}
(K'+cv)^{i+1}&=K'^{i+1}+\sum_{j=1}^{i+1}\binom{i+1}{j}c^j(-1)^{j-1}K'^iv\\
&=K'^{i+1}+\bigl(1-(1-c)^{i+1}\bigr)K'^iv
\end{aligned}$$

이다. $\pi'_!(K'^iv)=(s^\ast K')^i=\psi^i$이고 $p$는 fiber 위에서 degree $d$이므로, [명제 3](#prop3){: data-lid="v8zc8" }의 첫째 결과에 의하여

$$\kappa_i(\pi'')=d\left(\kappa_i+\left(1-\frac{1}{m^{i+1}}\right)\psi^i\right)\bigg\vert_Y$$

이다. 여기서 우변의 괄호 안은 $H^{2i}(\operatorname{Mod}_{g,1};\mathbb{Q})$의 원소이고, $Y$로의 restriction은 $\Gamma_0$으로의 restriction이다. 이 원소는 첫째 단계에 의하여 $0$이 아니다. $\Gamma_0$에 포함되는 $\operatorname{Mod}_{g,1}$의 유한한 index의 normal subgroup으로의 restriction이 [§Mapping class group, ⁋보조정리 14](/ko/math/moduli_of_curves/mapping_class_groups#lem14){: data-lid="nkxox" }에 의하여 단사이므로 $\Gamma_0$으로의 restriction도 단사이고, 따라서 $\kappa_i(\pi'')\neq0$이다. $\kappa_i(\pi'')$은 classifying map $Y\rightarrow\B\operatorname{Mod}_{g''}$을 따른 $\kappa_i$의 pullback이므로 $H^{2i}(\operatorname{Mod}_{g''};\mathbb{Q})$에서 $\kappa_i\neq0$이다. 
:::

각각의 $\kappa_i$가 $0$이 아니라는 사실과 덧셈성으로부터 이들 사이에 아무런 relation도 없다는 것을 얻는다. 

::: 정리 13 (Miller, Morita)
$g\geq2$라 하고 $\kappa_i$의 차수를 $2i$라 하자. Homomorphism

$$\mathbb{Q}[\kappa_1,\kappa_2,\ldots]\rightarrow H^\bullet(\operatorname{Mod}_g;\mathbb{Q})\cong H^\bullet(M_g;\mathbb{Q})$$

은 $3k\leq2g-2$인 모든 차수 $k$에서 단사이다. 또 $\mathbb{Q}[\kappa_1,\kappa_2,\ldots]\rightarrow H^\bullet(\operatorname{Mod}_\infty;\mathbb{Q})$는 단사이다. 
:::
::: 증명
$P$를 차수 $k$의 $0$이 아닌 homogeneous polynomial이라 하자. $k=0$이면 자명하므로 $k>0$이라 하고, 우선 어떤 $H$에 대하여 $H^k(\operatorname{Mod}_H^1;\mathbb{Q})$에서 $P\neq0$임을 보인다. 

$P$에 $0$이 아닌 계수로 나타나는 monomial 중 인자의 개수 $r$이 가장 큰 것 하나를 $M=\kappa_{i_1}\cdots\kappa_{i_r}$이라 하자. 여기서 $i_1,\ldots,i_r\geq1$은 서로 같을 수 있다. [명제 12](#prop12){: data-lid="xb6zv" }와 [정리 8](#thm8){: data-lid="634wy" }의 셋째 결과에 의하여, 각각의 $i\geq1$에 대하여 충분히 큰 $h_i$와 $\langle\kappa_i,a_i\rangle\neq0$인 $a_i\in H_{2i}(\operatorname{Mod}_{h_i}^1;\mathbb{Q})$가 존재한다. $H=\sum_jh_{i_j}$라 하고, $\mu$를 반복하여 얻는 homomorphism

$$\mu_r:\operatorname{Mod}_{h_{i_1}}^1\times\cdots\times\operatorname{Mod}_{h_{i_r}}^1\rightarrow\operatorname{Mod}_H^1$$

을 생각하자. [명제 11](#prop11){: data-lid="imach" }에 의하여 $i\geq1$이면 $\mu_r^\ast\kappa_i=\sum_{j=1}^r\pr_j^\ast\kappa_i$이다. 

$M'=\kappa_{l_1}\cdots\kappa_{l_q}$가 $P$에 나타나는 monomial이라 하면 $q\leq r$이고

$$\bigl\langle M',\mu_{r\ast}(a_{i_1}\times\cdots\times a_{i_r})\bigr\rangle=\sum_{f:\{1,\ldots,q\}\rightarrow\{1,\ldots,r\}}\prod_{j=1}^r\Bigl\langle\prod_{f(u)=j}\kappa_{l_u},a_{i_j}\Bigr\rangle$$

이다. 모든 차수가 짝수이므로 부호는 나타나지 않는다. $a_{i_j}$의 차수는 양수이므로 $f$가 전사가 아니면 해당하는 항은 $0$이다. 따라서 $q<r$이면 이 값은 $0$이고, $q=r$이면 $f$가 bijection이고 모든 $u$에 대하여 $l_u=i_{f(u)}$인 항만이 남으므로 $M'\neq M$이면 $0$이다. $M'=M$이고 $M=\prod_i\kappa_i^{m_i}$이면 그 값은

$$\prod_im_i!\langle\kappa_i,a_i\rangle^{m_i}\neq0$$

이다. 즉 $P$를 $\mu_{r\ast}(a_{i_1}\times\cdots\times a_{i_r})$에서 계산한 값은 $M$의 계수와 이 수의 곱이고, $P\neq0$이다. 

Stabilization은 $i\geq1$일 때 $\kappa_i$를 보존하므로, $P$는 $H^k(\operatorname{Mod}_\infty;\mathbb{Q})$에서도 $0$이 아니다. 이것이 둘째 주장이다. $3k\leq2g-2$이면 [따름정리 9](#cor9){: data-lid="zv6zu" }의 두 isomorphism은 $\kappa_i$를 보존하므로 $P$는 $H^k(\operatorname{Mod}_g;\mathbb{Q})$에서도 $0$이 아니다. 
:::

$g$를 고정하면 이 homomorphism은 모든 차수에서 단사일 수 없다. 가령 $\kappa_1^{2g-2}$의 차수는 $4g-4$이고, [§Ribbon graph와 cell 분해, ⁋따름정리 15](/ko/math/moduli_of_curves/ribbon_graphs#cor15){: data-lid="7vxas" }에 의하여 $H^{4g-4}(M_g;\mathbb{Q})=0$이다. 

## Surface bundle의 signature

Base도 surface인 경우 $\kappa_1$은 total space의 signature로 해석된다. Closed oriented $4$-manifold $E$의 *signature* $\operatorname{sign}(E)$는 $H^2(E;\mathbb{R})$ 위의 intersection form의 양의 고윳값의 개수에서 음의 고윳값의 개수를 뺀 것이고, Hirzebruch의 signature theorem에 의하면 $\operatorname{sign}(E)=\frac{1}{3}\langle p_1(TE),[E]\rangle$이다. 

::: 명제 14 (Atiyah)
$B$가 closed connected oriented surface이고 $\pi:E\rightarrow B$가 closed surface를 fiber로 갖는 smooth한 surface bundle이면

$$\langle\kappa_1(\pi),[B]\rangle=3\operatorname{sign}(E)$$

이다. 
:::
::: 증명
$TE\cong\pi^\ast TB\oplus T_\pi$이고 $H^4(E;\mathbb{Z})\cong\mathbb{Z}$에는 torsion이 없으므로 $p_1(TE)=\pi^\ast p_1(TB)+p_1(T_\pi)$이다. $H^4(B)=0$이므로 첫째 항은 $0$이다. $T_\pi$를 complex line bundle로 보면 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 13](/ko/math/algebraic_topology/characteristic_classes#prop13){: data-lid="giymi" }에 의하여 $p_1(T_\pi)=c_1(T_\pi)^2=e^2=K^2$이다. 따라서 signature theorem에서

$$3\operatorname{sign}(E)=\langle K^2,[E]\rangle=\langle\pi_!(K^2),[B]\rangle=\langle\kappa_1(\pi),[B]\rangle$$

이다. 
:::

따라서 $\langle\kappa_1(\pi),[B]\rangle$는 항상 $3$의 배수이다. 또 Chern, Hirzebruch, Serre에 의하면 $\pi_1(B)$가 $H^\bullet(F;\mathbb{Q})$ 위에 자명하게 작용할 때에는 $\operatorname{sign}(E)=\operatorname{sign}(B)\operatorname{sign}(F)$이고, surface의 signature는 $0$으로 약속하므로 이 경우 $\kappa_1(\pi)=0$이다. 다음 예시에서는 signature가 $0$이 아니다. 

::: 예시 15 (Atiyah, Kodaira)
$F$를 fixed point가 없는 involution $\tau$를 갖는 genus $3$의 곡선이라 하자. 이는 genus $2$ 곡선의 connected double étale cover로 얻는다. $f:B\rightarrow F$를 $\pi_1(F)\rightarrow H_1(F;\mathbb{Z}/2)\cong(\mathbb{Z}/2)^6$의 kernel에 대응하는 degree $64$의 étale cover라 하면 $B$의 genus는 $1+64\cdot2=129$이다. $X=B\times F$ 안의 두 graph

$$\Gamma_f=\{(b,f(b))\},\qquad\Gamma_{\tau f}=\{(b,\tau f(b))\}$$

는 $\tau$에 fixed point가 없으므로 서로소이다. $D=\Gamma_f+\Gamma_{\tau f}$라 하자. 

$D$의 class는 $H^2(X;\mathbb{Z}/2)$에서 $0$이다. Künneth decomposition에서 $H^2(B)\otimes H^0(F)$와 $H^0(B)\otimes H^2(F)$의 성분은 각각 $64+64$와 $1+1$이므로 짝수이고, $H^1(B)\otimes H^1(F)$의 성분은 $f^\ast$와 $(\tau f)^\ast$가 정의하는데 $f$의 정의에 의하여 이들은 $H^1(F;\mathbb{Z}/2)$ 위에서 $0$이기 때문이다. $H^2(X;\mathbb{Z})$에는 torsion이 없으므로 $[D]=2\eta$이고, $\eta$는 $(1,1)$-class이므로 어떤 line bundle의 첫째 Chern class이다. $\Pic^0(X)$는 divisible이므로 $\mathcal{L}^{\otimes2}\cong\mathcal{O}_X(D)$인 line bundle $\mathcal{L}$이 존재한다. 이제 $q:E\rightarrow X$를 $\mathcal{L}$이 정의하는, $D$를 따라 분기하는 double cover라 하자. $D$는 $B$ 위에서 étale이므로 $\pi=\pr_1\circ q:E\rightarrow B$는 submersion이고, 그 fiber는 두 점에서 분기하는 $F$의 double cover이므로 genus $\frac{1}{2}(2\cdot4+2)+1=6$이다. 

$K_F$를 $\omega_F$의 첫째 Chern class의 $X$로의 pullback이라 하면 [명제 12](#prop12){: data-lid="ldmb2" }의 증명에서와 같이 $K=q^\ast(K_F+\frac{1}{2}D)$이다. $K_F^2=0$이고, $\Gamma_f$와 $\Gamma_{\tau f}$는 $F$ 위에서 degree가 $64$이므로 $K_F\cdot D=2\cdot64\cdot4=512$이다. $\Gamma_f$의 normal bundle은 $f^\ast TF$이므로 $\Gamma_f^2=-64\cdot4=-256$이고, $D^2=-512$이다. 따라서

$$\langle\kappa_1(\pi),[B]\rangle=2\left(K_F+\frac{1}{2}D\right)^2=2\left(512-128\right)=768$$

이고 [명제 14](#prop14){: data-lid="eowwi" }에 의하여 $\operatorname{sign}(E)=256$이다. 
:::

이 예시는 [명제 12](#prop12){: data-lid="9jebf" }의 구성의 원형이다. $\operatorname{Mod}_6$에서 $\kappa_1\neq0$이고, $\kappa_1=12\lambda$이므로 $\langle\lambda,[B]\rangle=64$이다. 

## Madsen–Weiss 정리

[정리 13](#thm13){: data-lid="t20oq" }이 전사이기도 하다는 것을 보이려면 $\B\operatorname{Mod}_\infty$의 homology 전체를 다른 방법으로 알아내야 한다. Madsen–Weiss 정리는 이를 어떤 Thom spectrum의 infinite loop space와 비교한다. 

$\Gr_2^+(\mathbb{R}^{n+2})$를 $\mathbb{R}^{n+2}$의 oriented $2$-plane들의 Grassmannian, $L_n$을 그 위의 tautological bundle, $L_n^\perp$을 그 orthogonal complement라 하자. $L_n^\perp$은 rank $n$의 oriented vector bundle이다. $\Gr_2^+(\mathbb{R}^{n+2})\subseteq\Gr_2^+(\mathbb{R}^{n+3})$ 위에서 $L_{n+1}^\perp$은 $L_n^\perp\oplus\mathbb{R}$이므로, Thom space 사이의 map

$$\Sigma\operatorname{Th}(L_n^\perp)\rightarrow\operatorname{Th}(L_{n+1}^\perp)$$

을 얻는다. 

::: 정의 16
$(n+2)$번째 공간이 $\operatorname{Th}(L_n^\perp)$이고 structure map이 위와 같은 [\[대수적 위상수학\] §Spectrum과 일반 코호몰로지, ⁋정의 9](/ko/math/algebraic_topology/spectra#def9){: data-lid="ehkdc" }의 spectrum을 $\operatorname{MTSO}(2)$로 적고,

$$\Omega^\infty\operatorname{MTSO}(2)=\varinjlim_n\Omega^{n+2}\operatorname{Th}(L_n^\perp)$$

이라 한다. 
:::

정의에 의하여 $k\geq0$이면 $\pi_k(\Omega^\infty\operatorname{MTSO}(2))=\pi_k(\operatorname{MTSO}(2))$이다. $\operatorname{MTSO}(2)$는 음의 차수의 homotopy group도 가지며, 이는 $\B\SO(2)$ 위의 rank $-2$인 virtual bundle $-L$의 Thom spectrum으로 생각할 수 있다. 

이 공간과 surface bundle의 관계는 다음과 같다. $\mathbb{R}^{n+2}$에 embedding된 genus $g$의 oriented surface $S$에 대하여 $\nu$를 그 normal bundle이라 하면, $S$의 tubular neighborhood의 바깥을 한 점으로 보내는 map $S^{n+2}\rightarrow\operatorname{Th}(\nu)$와, $x\in S$를 $T_xS$로 보내는 Gauss map이 유도하는 $\operatorname{Th}(\nu)\rightarrow\operatorname{Th}(L_n^\perp)$이 있다. 그 합성은 $\Omega^{n+2}\operatorname{Th}(L_n^\perp)$의 한 점이다. Embedding들의 공간 $\operatorname{Emb}(\Sigma_g,\mathbb{R}^\infty)$는 contractible이고 $\Diff^+(\Sigma_g)$는 그 위에 자유롭게 작용하므로 $\operatorname{Emb}(\Sigma_g,\mathbb{R}^\infty)/\Diff^+(\Sigma_g)$는 $\B\Diff^+(\Sigma_g)$이고, 위의 구성을 이 공간의 모든 점에 대하여 행하면 $g\geq2$에 대하여

$$\alpha_g:\B\operatorname{Mod}_g\rightarrow\Omega^\infty\operatorname{MTSO}(2)$$

를 얻는다. 

$\Omega^\infty\operatorname{MTSO}(2)$ 위에도 $\kappa_i$에 해당하는 class가 있다. $u_n\in\widetilde{H}^n(\operatorname{Th}(L_n^\perp))$을 Thom class라 하고 $t=-e(L_n)$이라 하자. $u_n\smile t^{i+1}\in\widetilde{H}^{n+2+2i}(\operatorname{Th}(L_n^\perp))$이 정의하는 map $\operatorname{Th}(L_n^\perp)\rightarrow K(\mathbb{Z},n+2+2i)$에 $\Omega^{n+2}$를 취하면 $K(\mathbb{Z},2i)$로의 map을 얻는다. $u_{n+1}$은 $\Sigma\operatorname{Th}(L_n^\perp)$에서 $u_n$의 suspension으로 제한되므로 이들은 $n$에 대하여 호환되고, class $k_i\in H^{2i}(\Omega^\infty\operatorname{MTSO}(2);\mathbb{Z})$를 정의한다. 

이때 $\alpha_g^\ast k_i=\kappa_i$이다. 실제로 $B$ 위의 surface bundle $\pi:E\rightarrow B$가 $B\times\mathbb{R}^{n+2}$에 fiberwise로 embedding되어 있고 그 fiberwise normal bundle이 $\nu$라 하면, $\alpha_g^\ast k_i$는 $K^{i+1}$의 다음 합성에 의한 image이다. 

$$H^{2i+2}(E)\overset{u\smile}{\rightarrow}H^{2i+2+n}\bigl(D(\nu),S(\nu)\bigr)\rightarrow H^{2i+2+n}\bigl(B\times(D^{n+2},S^{n+1})\bigr)\cong H^{2i}(B)$$

여기서 둘째 map은 excision과 inclusion으로 정의한다. 이 map들은 $B$ 위의 bundle pair들의 spectral sequence 사이의 map을 유도하고, fiber의 가장 높은 차수의 cohomology 위에서는 orientation을 보존하는 isomorphism $H^2(F)\rightarrow H^{n+2}(D(\nu_F),S(\nu_F))\rightarrow H^{n+2}(D^{n+2},S^{n+1})$이다. 따라서 합성은 $\pi_!$이다. 

이제 $\operatorname{MTSO}(2)$의 rational homotopy group을 계산하자. 

::: 명제 17
임의의 정수 $k$에 대하여 $\pi_k(\operatorname{MTSO}(2))$는 finitely generated이고

$$\pi_k(\operatorname{MTSO}(2))\otimes\mathbb{Q}\cong H_{k+2}(\B\SO(2);\mathbb{Q})$$

이다. 이는 $k\geq-2$가 짝수이면 $\mathbb{Q}$이고 그 밖에는 $0$이다. 또 $i\geq1$이면 $k_i$는 isomorphism $\pi_{2i}(\Omega^\infty\operatorname{MTSO}(2))\otimes\mathbb{Q}\cong\pi_{2i}(K(\mathbb{Z},2i))\otimes\mathbb{Q}$를 유도한다. 
:::
::: 증명
$X_n=\operatorname{Th}(L_n^\perp)$은 base point와 차원이 $n$ 이상인 cell들로 이루어진 finite CW complex이므로 $(n-1)$-connected이다. $n>k+3$이면 $n+2+k<2n-1$이므로 [\[대수적 위상수학\] §Homotopy excision과 suspension, ⁋정리 8](/ko/math/algebraic_topology/homotopy_excision#thm8){: data-lid="4rscv" }에 의하여 $\pi_{n+2+k}(X_n)\cong\pi^s_{n+2+k}(X_n)$이고, $n\geq2$일 때 $X_n$은 단순연결인 finite complex이므로 [\[대수적 위상수학\] §Serre spectral sequence의 응용, ⁋따름정리 8](/ko/math/algebraic_topology/applications_of_serre_spectral_sequence#cor8){: data-lid="lr6pb" }에 의하여 이 group은 finitely generated이다. 또 [\[대수적 위상수학\] §Spectrum과 일반 코호몰로지, ⁋따름정리 18](/ko/math/algebraic_topology/spectra#cor18){: data-lid="llrcc" }과 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="4znuk" }의 homology에 대한 형태에 의하여

$$\pi_{n+2+k}(X_n)\otimes\mathbb{Q}\cong\widetilde{H}_{n+2+k}(X_n;\mathbb{Q})\cong H_{k+2}\bigl(\Gr_2^+(\mathbb{R}^{n+2});\mathbb{Q}\bigr)$$

이고, 두 isomorphism은 Hurewicz homomorphism과 Thom isomorphism이므로 $n$에 대하여 호환된다. $\B\SO(2)=\varinjlim_n\Gr_2^+(\mathbb{R}^{n+2})$이므로 colimit을 취하면 둘째 주장을 얻는다. 

첫째 주장을 보이려면 $\pi_{n+2+k}(X_n)\rightarrow\pi_{n+3+k}(X_{n+1})$이 큰 $n$에 대하여 isomorphism임을 보이면 된다. $\Gr_2^+(\mathbb{R}^{n+2})\rightarrow\B\SO(2)$의 homotopy fiber는 $\mathbb{R}^{n+2}$의 orthonormal $2$-frame들의 공간이고 이는 $(n-1)$-connected이므로, $\Gr_2^+(\mathbb{R}^{n+2})\rightarrow\Gr_2^+(\mathbb{R}^{n+3})$은 차수 $n-1$ 이하의 integral homology에서 isomorphism이다. 따라서 $\Sigma X_n\rightarrow X_{n+1}$은 차수 $2n$ 이하의 homology에서 isomorphism이고, 이 두 공간은 단순연결이므로 Whitehead 정리에 의하여 차수 $2n-1$ 이하의 homotopy group에서도 그러하다. 여기에 위의 suspension isomorphism을 합성하면 된다. 

$\B\SO(2)\simeq\CP^\infty$이고 $H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[t]$이므로 $H_{k+2}(\B\SO(2);\mathbb{Q})$는 주장한 것과 같다. 마지막으로 $k_i$가 $\pi_{2i}$ 위에 유도하는 map은 Hurewicz homomorphism $\pi_{n+2+2i}(X_n)\rightarrow H_{n+2+2i}(X_n)$과 $u_n\smile t^{i+1}$에서의 값의 합성이고, Thom isomorphism 아래에서 이는 $t^{i+1}$에서의 값 $H_{2i+2}(\B\SO(2);\mathbb{Q})\rightarrow\mathbb{Q}$이다. $t^{i+1}$은 $H^{2i+2}(\B\SO(2);\mathbb{Q})$를 생성하므로 이는 isomorphism이다. 
:::

$k_0$은 $\alpha_g$의 image 위에서 $2g-2$이므로 $\alpha_g$의 image는 $g$마다 다른 component에 놓인다. $\Omega^\infty\operatorname{MTSO}(2)$는 loop space이므로 모든 component는 서로 homotopy equivalent하고, base point의 component를 $\Omega^\infty_0\operatorname{MTSO}(2)$로 적는다. $\B\operatorname{Mod}_g^1\rightarrow\B\operatorname{Mod}_g$와 $\alpha_g$의 합성을 이 component로 평행이동하면 이들은 stabilization과 homotopy를 제외하고 호환되며, map $\B\operatorname{Mod}_\infty\rightarrow\Omega_0^\infty\operatorname{MTSO}(2)$를 정의한다. $i\geq1$일 때 $k_i$는 loop의 합성에 대하여 덧셈적이고 한 점 위에서 $0$이므로, 평행이동은 $k_i$의 pullback을 바꾸지 않는다. 

두 공간을 비교하려면 fundamental group을 조정해야 한다. $\B\operatorname{Mod}_\infty$의 fundamental group은 $\operatorname{Mod}_\infty$인데 loop space의 fundamental group은 abelian이기 때문이다. $\pi_1(X)$가 perfect인 connected CW complex $X$에 대하여, $X$에 $2$-cell과 $3$-cell들을 붙여 단순연결이고 $X\rightarrow X^+$가 모든 integral homology group의 isomorphism을 유도하는 공간 $X^+$를 만들 수 있으며, 이는 homotopy equivalence를 제외하고 유일하다. 이를 Quillen의 *plus construction*이라 부른다. [정리 7](#thm7){: data-lid="pq3cw" }에 의하여 $\operatorname{Mod}_\infty$는 perfect group들의 colimit이므로 perfect이고, $\B\operatorname{Mod}_\infty^+$가 정의된다. 

::: 정리 18 (Madsen–Weiss)
위의 map들은 homotopy equivalence

$$\mathbb{Z}\times\B\operatorname{Mod}_\infty^+\simeq\Omega^\infty\operatorname{MTSO}(2)$$

를 유도한다. 특히 $\Omega_0^\infty\operatorname{MTSO}(2)$는 단순연결이고, $\B\operatorname{Mod}_\infty\rightarrow\Omega_0^\infty\operatorname{MTSO}(2)$는 모든 integral homology group의 isomorphism을 유도한다. 
:::

우변의 rational cohomology는 [명제 17](#prop17){: data-lid="w40sh" }로 결정된다. 

::: 명제 19
$H^\bullet(\Omega_0^\infty\operatorname{MTSO}(2);\mathbb{Q})=\mathbb{Q}[k_1,k_2,\ldots]$이다. 
:::
::: 증명
$W=\Omega^\infty_0\operatorname{MTSO}(2)$, $Z=\prod_{i\geq1}K(\mathbb{Z},2i)$라 하고 $k=(k_i)_i:W\rightarrow Z$라 하자. $W$와 $Z$는 단순연결이고, [명제 17](#prop17){: data-lid="oixs1" }에 의하여 이들의 homotopy group은 finitely generated이며 $k$는 모든 $j$에 대하여 isomorphism $\pi_j(W)\otimes\mathbb{Q}\cong\pi_j(Z)\otimes\mathbb{Q}$를 유도한다. 따라서 $\pi_j(W)\rightarrow\pi_j(Z)$의 kernel과 cokernel은 모두 finite이다. $V$를 $k$의 homotopy fiber라 하면 $\pi_1(Z)=0$이므로 $V$는 path-connected이고, long exact sequence에 의하여 $\pi_1(V)$는 $\pi_2(Z)$의 quotient로서 finite abelian group이며 $j\geq2$에 대하여 $\pi_j(V)$도 finite이다. 

$\widetilde{V}$를 $V$의 universal cover라 하자. Finite abelian group들의 Serre class에 [\[대수적 위상수학\] §Serre spectral sequence의 응용, ⁋따름정리 8](/ko/math/algebraic_topology/applications_of_serre_spectral_sequence#cor8){: data-lid="yf1zj" }을 적용하면 $j>0$에 대하여 $H_j(\widetilde{V};\mathbb{Z})$는 finite이고 $H_j(\widetilde{V};\mathbb{Q})=0$이다. $\widetilde{V}\rightarrow V$는 유한한 degree의 cover이므로 transfer에 의하여 $H_j(\widetilde{V};\mathbb{Q})\rightarrow H_j(V;\mathbb{Q})$는 전사이고, 따라서 $j>0$에 대하여 $H_j(V;\mathbb{Q})=0$이다. 이제 fibration $V\rightarrow W\rightarrow Z$에 대한 [\[대수적 위상수학\] §Serre spectral sequence의 응용, ⁋정리 1](/ko/math/algebraic_topology/applications_of_serre_spectral_sequence#thm1){: data-lid="3z7xf" }의 spectral sequence에는 $q=0$인 row만이 남으므로 $k^\ast:H^\bullet(Z;\mathbb{Q})\rightarrow H^\bullet(W;\mathbb{Q})$는 isomorphism이다. 

$\prod_{i>N}K(\mathbb{Z},2i)$는 $(2N+1)$-connected이므로 차수 $2N+1$ 이하에서 $Z$의 cohomology는 유한한 곱 $\prod_{i\leq N}K(\mathbb{Z},2i)$의 것과 같다. [\[대수적 위상수학\] §Serre spectral sequence의 응용, ⁋명제 9](/ko/math/algebraic_topology/applications_of_serre_spectral_sequence#prop9){: data-lid="mp7ci" }에 의하여 각각의 factor의 rational cohomology는 $\mathbb{Q}[\iota_{2i}]$이므로, Künneth 공식에서 $H^\bullet(Z;\mathbb{Q})=\mathbb{Q}[\iota_2,\iota_4,\ldots]$이고 $k^\ast\iota_{2i}=k_i$이다. 
:::

$\alpha_g^\ast k_i=\kappa_i$였으므로, 이를 [정리 18](#thm18){: data-lid="cw45y" } 및 [따름정리 9](#cor9){: data-lid="grr2m" }와 합하면 다음을 얻는다. 이는 Mumford가 1983년에 추정한 것이다. 

::: 따름정리 20 (Mumford의 추정)
$H^\bullet(\operatorname{Mod}_\infty;\mathbb{Q})=\mathbb{Q}[\kappa_1,\kappa_2,\ldots]$이다. 따라서 $g\geq2$이고 $3k\leq2g-2$이면 $H^k(M_g;\mathbb{Q})$는 차수가 $k$인 $\kappa_1,\kappa_2,\ldots$의 monomial들을 basis로 갖는다. 
:::

즉 stable range에서 홀수 차수의 rational cohomology는 $0$이고, $H^{2w}(M_g;\mathbb{Q})$의 차원은 $w$의 partition의 개수 $p(w)$이다. $w=1$이면 $g\geq4$에 대하여 $H^2(M_g;\mathbb{Q})=\mathbb{Q}\kappa_1$이고, 이는 [정리 10](#thm10){: data-lid="3zrth" }과 일치한다. [정리 18](#thm18){: data-lid="vt342" }은 rational cohomology보다 많은 정보를 담고 있다. 가령 Galatius는 이로부터 임의의 prime $p$에 대하여 $H_\bullet(\operatorname{Mod}_\infty;\mathbb{F}_p)$를 계산하였고, 여기에는 $\kappa_i$로 보이지 않는 torsion class들이 나타난다. 

## Stable range의 바깥

[따름정리 20](#cor20){: data-lid="ydyw0" }은 $M_g$의 cohomology의 일부만을 설명한다. Stable range는 $k\leq\frac{2}{3}(g-1)$인 반면, [§Ribbon graph와 cell 분해, ⁋따름정리 15](/ko/math/moduli_of_curves/ribbon_graphs#cor15){: data-lid="9100a" }에 의하여 $0$이 아닐 수 있는 차수는 $4g-5$까지이다. 가령 $g=20$이면 stable range는 $k\leq12$이고, 이 범위의 Betti number의 합은

$$\sum_{w=0}^6p(w)=1+1+2+3+5+7+11=30$$

이다. 한편 [§Ribbon graph와 cell 분해, ⁋정리 21](/ko/math/moduli_of_curves/ribbon_graphs#thm21){: data-lid="pr1vg" }에 의하면

$$\rchi_\mathrm{orb}(\mathcal{M}_{20})=\frac{B_{40}}{40\cdot38}\approx-1.27\times10^{13}$$

이다. $\rchi_\mathrm{orb}$는 $M_g$의 보통의 Euler characteristic $\rchi(M_g)$와 다르지만, Harer와 Zagier는 $g\rightarrow\infty$일 때 $\rchi(M_g)$가 $\rchi_\mathrm{orb}(\mathcal{M}_g)$와 점근적으로 같음을 보였다. $\lvert\rchi(M_g)\rvert$는 Betti number들의 합을 넘지 않으므로 이 합은 $g$에 대하여 지수함수보다 빠르게 증가하며, $\kappa_i$들의 monomial로는 이를 설명할 수 없다. $\frac{B_{2g}}{2g(2g-2)}$의 부호는 $(-1)^{g+1}$이므로, 큰 짝수 $g$에 대하여 $M_g$는 홀수 차수의 cohomology도 많이 갖는다. 

이 class들의 대부분은 구체적으로 알려져 있지 않다. 가장 높은 차수에 대해서는 Church, Farb, Putman과 Morita, Sakasai, Suzuki가 $H^{4g-5}(M_g;\mathbb{Q})=0$임을 증명하였고, Chan, Galatius, Payne은 $g=3,5$와 $g\geq7$에 대하여 $H^{4g-6}(M_g;\mathbb{Q})\neq0$이며 그 차원이 $g$에 대하여 적어도 지수적으로 증가함을 증명하였다. Looijenga에 의하면 $\kappa_i$들의 monomial은 차수가 $2g-4$보다 크면 $H^\bullet(M_g;\mathbb{Q})$에서 $0$이므로, 후자의 class들은 $\kappa_i$들이 생성하는 subring에 속하지 않는다. 

---

**참고문헌**

**[Ati]** M. F. Atiyah, *The signature of fibre-bundles*, Global Analysis (Papers in Honor of K. Kodaira), University of Tokyo Press, 1969, 73–84.  
**[Bol]** S. K. Boldsen, *Improved homological stability for the mapping class group with integral or twisted coefficients*, Mathematische Zeitschrift, 2012.  
**[FM]** B. Farb, D. Margalit, *A primer on mapping class groups*, Princeton University Press, 2012.  
**[GKRW]** S. Galatius, A. Kupers, O. Randal-Williams, *$E_2$-cells and mapping class groups*, Publications mathématiques de l'IHÉS, 2019.  
**[Har]** J. L. Harer, *Stability of the homology of the mapping class groups of orientable surfaces*, Annals of Mathematics 121, 1985.  
**[MW]** I. Madsen, M. Weiss, *The stable moduli space of Riemann surfaces: Mumford's conjecture*, Annals of Mathematics 165, 2007.  
**[Mil]** E. Y. Miller, *The homology of the mapping class group*, Journal of Differential Geometry 24, 1986.  
**[Mor]** S. Morita, *Characteristic classes of surface bundles*, Inventiones mathematicae 90, 1987.  
**[RW]** O. Randal-Williams, *Resolutions of moduli spaces and homological stability*, Journal of the European Mathematical Society 18, 2016.  
