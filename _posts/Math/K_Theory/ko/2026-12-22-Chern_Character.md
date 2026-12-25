---
title: "Chern character"
description: "Chern class로부터 K-theory에서 rational cohomology로의 ring homomorphism인 Chern character를 정의하고, 이것이 finite CW complex에서 rational isomorphism임을 보인다. 이어 sphere 위의 Chern class의 정수성과 Atiyah–Hirzebruch spectral sequence를 살펴본다."
excerpt: "Chern character의 정의, rational isomorphism, Chern class의 정수성, Atiyah–Hirzebruch spectral sequence"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/chern_character
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 6

published: false

---

앞 글들에서 계산한 $K$-group의 rank는 언제나 cohomology의 rank와 같았다. 가령 $K^0(\CP^n)$과 $H^\bullet(\CP^n;\mathbb{Z})$은 모두 rank $n+1$의 free abelian group이다. 그러나 [§Splitting principle과 Thom isomorphism, ⁋예시 8](/ko/math/k-theory/thom_isomorphism#ex8){: data-lid="2lqk9" }에서 본 것과 같이 torsion까지 같지는 않다. 이 글에서는 둘을 직접 비교하는 homomorphism인 Chern character를 정의하고, $\mathbb{Q}$를 tensor하면 이것이 isomorphism이 된다는 것을 보인다. 그런 다음 torsion에서 생기는 차이를 재는 Atiyah–Hirzebruch spectral sequence를 구성한다.

앞 글들과 같이 $K^\ast(X)$를 생각할 때의 $X$는 compact Hausdorff space이고, vector bundle은 complex vector bundle이다. Cohomology는 singular cohomology이며, $H^{\mathrm{ev}}(X;\mathbb{Q})=\prod_kH^{2k}(X;\mathbb{Q})$로 적는다.

## Chern character의 정의

Line bundle $L,L'$에 대하여 $c_1(L\otimes L')=c_1(L)+c_1(L')$이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="x0td2" }) $K$-theory의 곱은 tensor product이므로, line bundle에서 cohomology로의 ring homomorphism을 얻으려면 이 덧셈을 곱으로 바꾸어야 하고, 이를 해 주는 것이 $e^{c_1(L)}$이다. 일반적인 vector bundle에 대해서는 splitting principle을 사용한다. $k\geq 1$에 대하여 power sum $\x_1^k+\cdots+\x_n^k$는 elementary symmetric polynomial $e_1,\ldots,e_n$의 정수계수 polynomial이며 ([\[다중선형대수학\] §대칭텐서, §§대칭함수](/ko/math/multilinear_algebra/symmetric_tensors#대칭함수){: data-lid="xklmf" }), 이를 $s_k(e_1,\ldots,e_n)$으로 적자. 인용한 글에서는 elementary symmetric polynomial을 $s_k$로 적었으나, 여기서는 이를 $e_k$로 적고 $s_k$는 power sum을 나타내는 polynomial에 사용한다.

::: 정의 1
Rank $n$ vector bundle $E\rightarrow X$의 *Chern character*를

$$\operatorname{ch}(E)=n+\sum_{k\geq 1}\frac{1}{k!}s_k\bigl(c_1(E),\ldots,c_n(E)\bigr)\in H^{\mathrm{ev}}(X;\mathbb{Q})$$

로 정의한다. 그 $H^{2k}(X;\mathbb{Q})$-성분을 $\operatorname{ch}_k(E)$로 적는다.
:::

$X$가 compact이므로 일반적인 vector bundle의 rank는 $X$를 이루는 유한 개의 disjoint open subset 위에서 각각 상수이다. 이 경우 $\operatorname{ch}(E)$는 각각의 open subset 위에서 위의 식으로 정의한다.

연속함수 $\rho$에 대하여 $\rho^\ast E\cong L_1\oplus\cdots\oplus L_n$이고 $x_i=c_1(L_i)$라 하면, [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 9](/ko/math/algebraic_topology/characteristic_classes#thm9){: data-lid="31x1l" }에 의하여 $\rho^\ast c_i(E)$는 $x_1,\ldots,x_n$의 $i$번째 elementary symmetric polynomial이므로

$$\rho^\ast\operatorname{ch}(E)=\sum_{i=1}^ne^{x_i}\tag{1}$$

이다. 처음 몇 항은

$$\operatorname{ch}(E)=n+c_1+\frac{c_1^2-2c_2}{2}+\frac{c_1^3-3c_1c_2+3c_3}{6}+\cdots$$

이다. 이는 [\[대수다양체\] §Todd Class, ⁋정의 1](/ko/math/algebraic_varieties/todd_class#def1){: data-lid="7dyzv" }과 같은 식을 singular cohomology에서 쓴 것이다.

::: 명제 2
$[E]\mapsto\operatorname{ch}(E)$는 연속함수에 의한 pullback과 호환되는 ring homomorphism $\operatorname{ch}:K^0(X)\rightarrow H^{\mathrm{ev}}(X;\mathbb{Q})$를 정의한다. 또 각각의 정수 $k\geq 1$과 $m\geq 0$, 그리고 $\alpha\in K^0(X)$에 대하여 $\operatorname{ch}_m(\psi^k(\alpha))=k^m\operatorname{ch}_m(\alpha)$이다.
:::
::: 증명
Pullback과의 호환성은 Chern class의 naturality에서 온다. 두 vector bundle $E,E'$에 대하여, 이들이 모두 line bundle들의 direct sum이 되는 공간으로의 $\rho$를 [§Splitting principle과 Thom isomorphism, ⁋정리 4](/ko/math/k-theory/thom_isomorphism#thm4){: data-lid="kc3bf" }의 구성을 두 번 반복하여 얻자. 이 구성은 projective bundle을 반복하여 취하는 것이고, [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 1](/ko/math/algebraic_topology/projective_bundles#thm1){: data-lid="975vc" }의 증명은 $\mathbb{Q}$-계수에서도 그대로 성립하므로 $\rho^\ast$는 $H^\bullet(-;\mathbb{Q})$에서 단사이다. $\rho^\ast E\cong\bigoplus L_i$, $\rho^\ast E'\cong\bigoplus L_j'$이고 $x_i=c_1(L_i)$, $x_j'=c_1(L_j')$이라 하면, $\rho^\ast(E\oplus E')$은 $L_i$들과 $L_j'$들의 direct sum이고 $\rho^\ast(E\otimes E')$은 $L_i\otimes L_j'$들의 direct sum이므로 (1)에 의하여

$$\begin{aligned}\rho^\ast\operatorname{ch}(E\oplus E')&=\sum_ie^{x_i}+\sum_je^{x_j'}=\rho^\ast\bigl(\operatorname{ch}(E)+\operatorname{ch}(E')\bigr)\\\rho^\ast\operatorname{ch}(E\otimes E')&=\sum_{i,j}e^{x_i+x_j'}=\rho^\ast\bigl(\operatorname{ch}(E)\operatorname{ch}(E')\bigr)\end{aligned}$$

이다. 따라서 첫째 식과 [\[대수적 구조\] §Grothendieck 군, ⁋명제 5](/ko/math/algebraic_structures/Grothendieck_groups#prop5){: data-lid="ddvfs" }에 의하여 $\operatorname{ch}$는 $K^0(X)$로 확장되고, 둘째 식에 의하여 이는 ring homomorphism이다.

마지막 주장의 양변은 $\alpha$에 대해 additive이고 pullback과 호환되므로 splitting principle에 의하여 $\alpha=[L]$인 경우만 보이면 된다. $c_1(L)=x$라 하면 $\operatorname{ch}(\psi^k([L]))=\operatorname{ch}(L^{\otimes k})=e^{kx}$이고, 그 $H^{2m}$-성분은 $k^mx^m/m!$이다.
:::

$X$에 base point가 주어졌다면 $\operatorname{ch}$는 $\widetilde{K}^0(X)$를 $\widetilde{H}^{\mathrm{ev}}(X;\mathbb{Q})$로 보낸다. 또 external product $\alpha\boxtimes\beta=\pr_1^\ast\alpha\cdot\pr_2^\ast\beta$에 대하여 $\operatorname{ch}(\alpha\boxtimes\beta)=\operatorname{ch}(\alpha)\times\operatorname{ch}(\beta)$이다.

## 구면 위의 정수성

$\operatorname{ch}$의 정의에는 분모 $k!$이 나타나지만, sphere 위에서 그 image는 정수계수 cohomology이다. 이것이 Chern character의 응용에서 가장 중요한 사실이다. $\CP^1=S^2$ 위의 tautological line bundle $H$에 대하여 $t=c_1(H)$로 두면, 이는 $H^2(S^2;\mathbb{Z})\cong\mathbb{Z}$의 generator이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 11](/ko/math/algebraic_topology/characteristic_classes#ex11){: data-lid="bfe8v" })

::: 명제 3
$n\geq 1$에 대하여 $\operatorname{ch}:\widetilde{K}^0(S^{2n})\rightarrow\widetilde{H}^{\mathrm{ev}}(S^{2n};\mathbb{Q})=H^{2n}(S^{2n};\mathbb{Q})$는 단사이고, 그 image는 $H^{2n}(S^{2n};\mathbb{Z})$이다.
:::
::: 증명
$n=1$이면 $\widetilde{K}^0(S^2)$는 $b=[H]-1$로 생성되고 $t^2=0$이므로 $\operatorname{ch}(b)=e^t-1=t$이다. 일반적으로 $\widetilde{K}^0(S^{2n})$은 $n$개의 $b$의 곱 $b\ast\cdots\ast b$로 생성된다. ([§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="411xn" }) 이를 quotient map $(S^2)^n\rightarrow S^{2n}$을 따라 pullback한 것은 $b\boxtimes\cdots\boxtimes b$이고, 그 Chern character는 $t\times\cdots\times t$이다. 이 quotient map은 $H^{2n}(S^{2n};\mathbb{Z})\rightarrow H^{2n}((S^2)^n;\mathbb{Z})\cong\mathbb{Z}$ 위의 isomorphism을 유도하고 $t\times\cdots\times t$는 뒤의 group의 generator이므로, $\operatorname{ch}(b\ast\cdots\ast b)$는 $H^{2n}(S^{2n};\mathbb{Z})$의 generator이다.
:::

::: 따름정리 4
$n\geq 1$이라 하자. $S^{2n}$ 위의 임의의 vector bundle $E$에 대하여 $c_n(E)$는 $H^{2n}(S^{2n};\mathbb{Z})$에서 $(n-1)!$의 배수이고, 거꾸로 $(n-1)!$의 임의의 배수는 어떤 vector bundle의 $c_n$이다.
:::
::: 증명
$S^{2n}$에서 $c_n(E)$를 제외한 positive degree의 Chern class는 모두 $0$이고, positive degree의 두 class의 곱도 $0$이다. $\rho^\ast E$를 line bundle들의 direct sum으로 쪼개고 $x_i$를 이들의 first Chern class라 하면, 멱급수의 등식

$$\sum_{k\geq 1}(-1)^{k-1}\Bigl(\sum_ix_i^k\Bigr)\y^k=\y\frac{\dd{}}{\dd{\y}}\log\prod_i(1+x_i\y)$$

의 우변은 $\rho^\ast$에 의한 $\y\frac{\dd{}}{\dd{\y}}\log(1+c_n(E)\y^n)=nc_n(E)\y^n$의 image이다. 따라서 $s_n(c_1(E),\ldots)=(-1)^{n-1}nc_n(E)$이고

$$\operatorname{ch}_n(E)=\frac{(-1)^{n-1}}{(n-1)!}c_n(E)$$

이다. [명제 3](#prop3){: data-lid="hayy5" }에 의하여 $\operatorname{ch}_n(E)$는 $H^{2n}(S^{2n};\mathbb{Z})$에 속하므로 첫째 주장을 얻는다. 거꾸로 $H^{2n}(S^{2n};\mathbb{Z})$의 임의의 원소는 적당한 $[E]-m\in\widetilde{K}^0(S^{2n})$의 Chern character이고, 위의 식에 의하여 $c_n(E)$는 그 $(-1)^{n-1}(n-1)!$배이다.
:::

이로부터 어떤 sphere가 almost complex structure를 가질 수 있는지를 결정할 수 있다. ([\[복소기하학\] §거의 복소구조, ⁋정의 1](/ko/math/complex_geometry/almost_complex_structures#def1){: data-lid="x25z3" })

::: 따름정리 5
$n\geq 1$에 대하여 $S^{2n}$이 almost complex structure를 갖는 것은 $n=1$이거나 $n=3$인 것과 동치이다.
:::
::: 증명
$S^2=\CP^1$은 complex manifold이고, $S^6$은 octonion의 곱으로 정의되는 almost complex structure를 갖는다. ([\[복소기하학\] §거의 복소구조, ⁋예시 15](/ko/math/complex_geometry/almost_complex_structures#ex15){: data-lid="2tyvj" }) 거꾸로 $S^{2n}$의 almost complex structure가 주어졌다 하고, 이를 통해 $TS^{2n}$을 rank $n$ complex vector bundle로 본 것을 $E$라 하자. $c_n(E)$는 $E$의 Euler class이므로, $E$의 표준적인 방향이 정하는 fundamental class 위에서의 값은 $\rchi(S^{2n})=2$이다. 따라서 [따름정리 4](#cor4){: data-lid="g7kcw" }에 의하여 $(n-1)!$은 $2$의 약수이고 $n\leq 3$이다.

$n=2$인 경우를 제외하자. $TS^4\oplus\varepsilon_\mathbb{R}^1$은 $S^4\subseteq\mathbb{R}^5$의 normal bundle과 tangent bundle의 direct sum이므로 trivial이고, 따라서 $TS^4\otimes_\mathbb{R}\mathbb{C}\cong E\oplus\overline{E}$의 class는 $K^0(S^4)$에서 $4$이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 13](/ko/math/algebraic_topology/characteristic_classes#prop13){: data-lid="10jxx" }) 그런데 $c_2(\overline{E})=c_2(E)$이므로 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋명제 10](/ko/math/algebraic_topology/characteristic_classes#prop10){: data-lid="s3aw1" }) $\operatorname{ch}_2(E)=\operatorname{ch}_2(\overline{E})$이고, $0=\operatorname{ch}_2(E\oplus\overline{E})=2\operatorname{ch}_2(E)=-2c_2(E)$이다. 이는 $c_2(E)$의 값이 $2$라는 것에 모순이다.
:::

## 유리계수에서의 isomorphism

이제 $\operatorname{ch}$를 $K^{-n}(X,A)$로 확장하고, 이를 long exact sequence를 통해 sphere의 경우로 환원하자. 이 절부터는 공간이 유한 개의 cell을 갖는 CW complex, 즉 *finite CW complex*라 하고, pair $(X,A)$는 finite CW complex와 그 subcomplex를 뜻하는 것으로 한다. 그럼 $H^\bullet(X,A)\cong\widetilde{H}^\bullet(X/A)$이다. 각각의 $n\geq 0$에 대하여

$$h^{-n}(X,A)=\widetilde{H}^{\mathrm{ev}}\bigl((X/A)\wedge S^n;\mathbb{Q}\bigr)$$

으로 두면 $K^{-n}(X,A)=\widetilde{K}^0((X/A)\wedge S^n)$ 위의 Chern character는 homomorphism

$$\operatorname{ch}:K^{-n}(X,A)\rightarrow h^{-n}(X,A)$$

를 준다. $s\in\widetilde{H}^1(S^1;\mathbb{Z})$를 generator라 하면 $\widetilde{H}^k(X/A)\rightarrow\widetilde{H}^{k+n}((X/A)\wedge S^n)$, $a\mapsto a\times s\times\cdots\times s$가 isomorphism이므로

$$h^{-n}(X,A)\cong\bigoplus_{k\equiv n\bmod{2}}H^k(X,A;\mathbb{Q})\tag{2}$$

이다. 특히 $\operatorname{ch}:K^{-1}(X)\rightarrow H^{\mathrm{odd}}(X;\mathbb{Q})$를 얻는다.

Functor $\widetilde{H}^{\mathrm{ev}}(-;\mathbb{Q})$는 homotopic한 두 함수에 같은 homomorphism을 대응시키고, [§K-이론의 코호몰로지적 구조, ⁋명제 1](/ko/math/k-theory/k_theory_as_cohomology#prop1){: data-lid="c0itc" }의 exactness와 [§K-이론의 코호몰로지적 구조, ⁋명제 3](/ko/math/k-theory/k_theory_as_cohomology#prop3){: data-lid="wl6b0" }의 결론을 만족한다. [§K-이론의 코호몰로지적 구조, ⁋정리 5](/ko/math/k-theory/k_theory_as_cohomology#thm5){: data-lid="65pod" }의 증명은 $\widetilde{K}^0$에 대하여 이 성질들만을 사용하므로, 같은 구성이 $h^{-n}$들의 long exact sequence를 준다. 이 구성은 두 공간 사이의 연속함수들이 유도하는 homomorphism만을 사용하므로 $\operatorname{ch}$는 $K$-theory의 sequence에서 $h$의 sequence로의 morphism이다. 또 $S^1\wedge S^1\cong S^2$를 $s\times s$가 $t$로 옮겨지도록 고르면 $\operatorname{ch}(\beta\ast b)=\operatorname{ch}(\beta)\times t$이므로, $\operatorname{ch}$는 Bott periodicity의 isomorphism $K^{-n}\cong K^{-n-2}$와 (2)에서 오는 isomorphism $h^{-n}\cong h^{-n-2}$를 서로 옮긴다. 따라서 $K$-theory에서와 같이 모든 정수 $i$에 대하여 $h^i$를 정의하면, $\operatorname{ch}$는 순환하는 six-term exact sequence들 사이의 morphism이 된다.

::: 정리 6
Finite CW complex $X$와 subcomplex $A$에 대하여, $\operatorname{ch}$는 isomorphism

$$K^0(X,A)\otimes_\mathbb{Z}\mathbb{Q}\cong H^{\mathrm{ev}}(X,A;\mathbb{Q}),\qquad K^{-1}(X,A)\otimes_\mathbb{Z}\mathbb{Q}\cong H^{\mathrm{odd}}(X,A;\mathbb{Q})$$

를 유도한다. 특히 $K^0(X)\otimes\mathbb{Q}\cong H^{\mathrm{ev}}(X;\mathbb{Q})$는 ring isomorphism이다.
:::
::: 증명
$K^i(X,A)_\mathbb{Q}=K^i(X,A)\otimes\mathbb{Q}$로 적자. 우선 $X/A\cong S^p$인 경우를 보자. $K^{-n}(X,A)=\widetilde{K}^0(S^{p+n})$이고, $p+n$이 짝수이면 $\operatorname{ch}$는 [명제 3](#prop3){: data-lid="ifvnv" }에 의하여 $\mathbb{Z}\hookrightarrow\mathbb{Q}$이므로 $\mathbb{Q}$를 tensor하면 isomorphism이다. $p+n=0$인 경우에도 $\widetilde{K}^0(S^0)=\mathbb{Z}$에서 같은 결론을 얻는다. $p+n$이 홀수이면 양변은 모두 $0$이다.

이제 $K^i(X,A)=\widetilde{K}^i(X/A)$이므로 $A$가 한 점이거나 공집합인 경우만 보이면 되고, $K^i(X)=\widetilde{K}^i(X)\oplus K^i(\ast)$이므로 $A=\emptyset$이라 해도 된다. $X$의 cell의 개수에 대한 귀납법을 사용하자. $X=\emptyset$이면 양변은 $0$이다. $X\neq\emptyset$이면 차원이 가장 큰 cell $e^p$를 하나 제거한 subcomplex를 $Y$라 하자. 그럼 $X/Y\cong S^p$이다. $\mathbb{Q}$는 flat $\mathbb{Z}$-module이므로 아래의 commutative diagram에서 $A=Y$로 둔 것의 두 행은 모두 exact이다.

{% diagram Math/K_Theory/Chern_Character-1.svg width="42.68em" alt="두 exact sequence 사이의 Chern character" %}

첫째와 넷째 세로 homomorphism은 귀납적 가정에 의하여, 둘째와 다섯째 세로 homomorphism은 위에서 본 경우에 의하여 isomorphism이므로 [\[호몰로지 대수학\] §Diagram chasing, ⁋따름정리 2](/ko/math/homological_algebra/diagram_chasing#cor2){: data-lid="wcmfh" }에 의하여 가운데의 homomorphism도 isomorphism이다. 마지막 주장은 [명제 2](#prop2){: data-lid="cvvzr" }에서 온다.
:::

따라서 finite CW complex $X$에 대하여 $K^0(X)$와 $K^{-1}(X)$의 rank는 각각 짝수 번째와 홀수 번째 Betti number의 합이고, 이들의 차는 Euler characteristic $\rchi(X)$이다. $K^0(X)\otimes\mathbb{Q}$만으로는 cohomology의 degree가 보이지 않지만, [명제 2](#prop2){: data-lid="wl55f" }에 의하여 이 정보는 Adams operation에 담겨 있다.

::: 따름정리 7
Finite CW complex $X$와 정수 $k\geq 2$, $m\geq 0$에 대하여, $\psi^k$의 $K^0(X)\otimes\mathbb{Q}$ 위에서의 eigenvalue $k^m$에 대한 eigenspace는 $\operatorname{ch}$를 통해 $H^{2m}(X;\mathbb{Q})$와 isomorphic하고, $K^0(X)\otimes\mathbb{Q}$는 이들의 direct sum이다. 특히 이 eigenspace는 $k$에 의존하지 않는다.
:::
::: 증명
[정리 6](#thm6){: data-lid="g0noi" }의 isomorphism을 통해 $\psi^k$를 $H^{\mathrm{ev}}(X;\mathbb{Q})$ 위의 linear map으로 옮기면, [명제 2](#prop2){: data-lid="wv0md" }에 의하여 이는 $H^{2m}(X;\mathbb{Q})$ 위에서 $k^m$을 곱하는 것이다. $k\geq 2$이므로 $k^m$들은 서로 다르다.
:::

$K^0(X)$가 torsion-free이면 [정리 6](#thm6){: data-lid="wlt9s" }에 의하여 $\operatorname{ch}$는 $K^0(X)$ 위에서 단사이지만, 그 image가 $H^{\mathrm{ev}}(X;\mathbb{Z})$인 것은 아니다. 둘의 차이는 vector bundle의 Chern class가 만족해야 하는 합동식을 준다.

::: 예시 8
$\CP^3$에서 $h=-c_1(H)$로 두면 $H^\bullet(\CP^3;\mathbb{Z})=\mathbb{Z}[\x]/(\x^4)$이고 $\x$는 $h$에 대응한다. [§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="shprb" }에 의하여 $K^0(\CP^3)$은 $[H]$의 거듭제곱들로 생성되므로, 임의의 vector bundle $E$는 적당한 정수 $m_k$들에 대하여 $[E]=\sum_km_k[H^\vee]^k$이고 $\operatorname{ch}(E)=\sum_km_ke^{kh}$이다. $c_i(E)=a_ih^i$라 하고 $h$와 $h^3$의 계수를 비교하면

$$a_1=\sum_km_kk,\qquad a_1^3-3a_1a_2+3a_3=\sum_km_kk^3$$

이다. 임의의 정수 $k$에 대하여 $k^3-k$는 $6$의 배수이므로 $3(a_3-a_1a_2)\equiv a_1-a_1^3\equiv 0\pmod{6}$, 즉

$$a_3\equiv a_1a_2\pmod{2}$$

이다. 가령 $\CP^3$ 위의 어떤 vector bundle도 $c(E)=1+h+h^2$을 만족하지 않는다.
:::

## Thom class와 Todd class

$K$-theory와 cohomology에는 각각 Thom isomorphism이 있다. $\operatorname{ch}$는 이 둘을 서로 옮기지 않으며, 그 차이가 Todd class이다. Rank $n$ vector bundle $E\rightarrow X$에 대하여, [\[대수다양체\] §Todd Class, ⁋정의 3](/ko/math/algebraic_varieties/todd_class#def3){: data-lid="8d0nw" }과 같이 $\rho^\ast E\cong L_1\oplus\cdots\oplus L_n$이고 $x_i=c_1(L_i)$일 때

$$\rho^\ast\operatorname{td}(E)=\prod_{i=1}^n\frac{x_i}{1-e^{-x_i}}$$

인 class $\operatorname{td}(E)\in H^{\mathrm{ev}}(X;\mathbb{Q})$를 *Todd class*라 하자. 우변은 $x_1,\ldots,x_n$의 symmetric한 멱급수이므로 $c_i(E)$들의 멱급수로 쓸 수 있고, 상수항이 $1$이므로 가역이다. 한편 $E$의 complex structure는 $E$의 방향을 정하고, $E_0$을 $E$에서 zero section을 제외한 것이라 하면

$$\widetilde{H}^\bullet(\operatorname{Th}(E))\cong H^\bullet(D(E),S(E))\cong H^\bullet(E,E_0)$$

이다. 따라서 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="fo5uq" }의 Thom class를 $\widetilde{H}^{2n}(\operatorname{Th}(E);\mathbb{Z})$의 원소로 볼 수 있다.

::: 명제 9
Rank $n\geq 1$ vector bundle $E\rightarrow X$에 대하여 $u_E\in\widetilde{K}^0(\operatorname{Th}(E))$를 [§Splitting principle과 Thom isomorphism, ⁋정리 6](/ko/math/k-theory/thom_isomorphism#thm6){: data-lid="91j5y" }의 Thom class, $U_E\in\widetilde{H}^{2n}(\operatorname{Th}(E);\mathbb{Q})$를 cohomology의 Thom class라 하면

$$\operatorname{ch}(u_E)=(-1)^n\operatorname{td}(E^\vee)^{-1}\cdot U_E$$

이다. 또 $u_E'=(-1)^n[\lambda^n(E)]^{-1}\cdot u_E$로 두면 $\operatorname{ch}(u_E')=\operatorname{td}(E)^{-1}\cdot U_E$이다.
:::
::: 증명
모든 항이 pullback과 호환되고, $\rho:F(E)\rightarrow X$가 유도하는 $\widetilde{H}^\bullet(\operatorname{Th}(E);\mathbb{Q})\rightarrow\widetilde{H}^\bullet(\operatorname{Th}(\rho^\ast E);\mathbb{Q})$는 cohomology의 Thom isomorphism을 통해 단사인 $\rho^\ast$로 옮겨지므로 $E=L_1\oplus\cdots\oplus L_n$이라 해도 된다. $P=\mathbb{P}(E\oplus\varepsilon^1)$로 두고, 그 위의 tautological line bundle $L$에 대하여 $\ell=c_1(L)$이라 하자. $\pi^\ast(E\oplus\varepsilon^1)\otimes L^\vee$는 inclusion $L\subseteq\pi^\ast(E\oplus\varepsilon^1)$이 정의하는, 어디서도 $0$이 아닌 section을 가지므로 그 Euler class는 $0$이고

$$-\ell\prod_{i=1}^n(x_i-\ell)=0\tag{3}$$

이다. 같은 이유로 $\prod_i(x_i-\ell)$의 $\mathbb{P}(E)$로의 restriction은 $0$이다. 또 [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 1](/ko/math/algebraic_topology/projective_bundles#thm1){: data-lid="7mbdd" }에 의하여 $H^\bullet(P;\mathbb{Q})$와 $H^\bullet(\mathbb{P}(E);\mathbb{Q})$는 각각 $1,\ell,\ldots,\ell^n$과 $1,\ell,\ldots,\ell^{n-1}$을 basis로 갖는 free $H^\bullet(X;\mathbb{Q})$-module이므로, restriction은 전사이고 그 kernel $\widetilde{H}^\bullet(\operatorname{Th}(E);\mathbb{Q})$는 $\prod_i(x_i-\ell)$로 생성되는 rank $1$ free module이다. 한편 $U_E$도 이 module을 생성하고 degree가 $2n$이므로 $U_E$는 $\prod_i(x_i-\ell)$에 $H^0(X;\mathbb{Q})$의 원소를 곱한 것이다. $H^0(X;\mathbb{Q})$의 원소는 각 점에서의 값으로 결정되므로 각 점 $x$ 위의 fiber에서 이를 결정하면 된다. $E_x=\mathbb{C}^n$ 위에서 $\prod_i(x_i-\ell)$은 $\CP^n$의 $(-c_1(H))^n$이고, 이는 complex manifold로서의 $\CP^n$의 방향에 대하여 값이 $1$이므로 $U_{E_x}$와 같다. 즉 $U_E$의 $P$에서의 image는 $\prod_i(x_i-\ell)$이다.

이제 $u_E$의 $K^0(P)$에서의 image는 $\sum_i(-1)^i[\lambda^i(E)][L]^{n-i}=\prod_i([L]-[L_i])$이므로 그 Chern character는

$$\prod_{i=1}^n(e^\ell-e^{x_i})=\prod_{i=1}^n(x_i-\ell)\cdot\prod_{i=1}^n\frac{e^\ell-e^{x_i}}{x_i-\ell}$$

이다. 여기서 둘째 곱은 $\ell$과 $x_i$들의 멱급수이고, (3)에 의하여 $\prod_i(x_i-\ell)$에 곱할 때에는 여기에 $\ell=0$을 대입해도 된다. 그 결과는

$$\prod_{i=1}^n\frac{1-e^{x_i}}{x_i}=(-1)^n\prod_{i=1}^n\frac{1-e^{x_i}}{-x_i}=(-1)^n\operatorname{td}(E^\vee)^{-1}$$

이다. $H^\bullet(P,\mathbb{P}(E);\mathbb{Q})\rightarrow H^\bullet(P;\mathbb{Q})$가 단사이므로 첫째 식을 얻는다. 둘째 식은 $\operatorname{ch}([\lambda^n(E)]^{-1})=\prod_ie^{-x_i}$와

$$\prod_{i=1}^ne^{-x_i}\frac{e^{x_i}-1}{x_i}=\prod_{i=1}^n\frac{1-e^{-x_i}}{x_i}=\operatorname{td}(E)^{-1}$$

에서 얻어진다.
:::

$u_E'$의 zero section으로의 restriction은 $\lambda_{-1}(E^\vee)$이고 $U_E$의 zero section으로의 restriction은 $c_n(E)$이므로, 둘째 식을 zero section으로 제한하면

$$\operatorname{ch}\bigl(\lambda_{-1}(E^\vee)\bigr)=c_n(E)\operatorname{td}(E)^{-1}\tag{4}$$

이다. $u_E$ 대신 $u_E'$을 Thom class로 사용하면 이와 같이 부호와 dual이 식에서 사라진다. Todd class가 Riemann–Roch 형태의 정리들에 나타나는 것은 이 식 때문이다.

## Atiyah–Hirzebruch spectral sequence

[정리 6](#thm6){: data-lid="0ee83" }의 증명에서는 cell을 하나씩 붙였다. 같은 차원의 cell들을 한꺼번에 붙이면서 connecting homomorphism을 기록하면, torsion까지 포함하여 $K^\ast(X)$를 $H^\bullet(X;\mathbb{Z})$와 비교하는 spectral sequence를 얻는다. [\[호몰로지 대수학\] §스펙트럼 열](/ko/math/homological_algebra/spectral_sequences){: data-lid="qzdwl" }에서는 filtered complex로부터 spectral sequence를 만들었지만, $K$-theory는 cochain complex의 cohomology로 정의되지 않았으므로 여기서는 long exact sequence로부터 직접 구성한다.

Finite CW complex $X$의 $p$-skeleton을 $X^p$라 하고, $p<0$이면 $X^p=\emptyset$으로 둔다. $K^n(X)$에

$$F^pK^n(X)=\ker\bigl(K^n(X)\rightarrow K^n(X^{p-1})\bigr)=\im\bigl(K^n(X,X^{p-1})\rightarrow K^n(X)\bigr)$$

으로 decreasing filtration을 주자. $F^0K^n(X)=K^n(X)$이고 $p>\dim X$이면 $F^pK^n(X)=0$이다. 아래에서는 finite CW complex $W$와 그 subcomplex $Z\subseteq Y$에 대하여 $(W/Z,Y/Z)$의 long exact sequence

$$\cdots\rightarrow K^n(W,Y)\rightarrow K^n(W,Z)\rightarrow K^n(Y,Z)\overset{\delta}{\rightarrow}K^{n+1}(W,Y)\rightarrow\cdots$$

를 사용한다. 여기서 $\delta$는 $K^n(Y,Z)\rightarrow K^n(Y)$와 $(W,Y)$의 connecting homomorphism의 합성이다.

::: 정리 10 (Atiyah–Hirzebruch)
Finite CW complex $X$에 대하여, $E_1^{p,q}=K^{p+q}(X^p,X^{p-1})$이고 $K^{p+q}(X)$와 그 filtration $F^p$로 수렴하는 spectral sequence $E_r^{p,q}$가 존재한다. 그 $E_2$ page는

$$E_2^{p,q}\cong\begin{cases}H^p(X;\mathbb{Z})&\text{if $q$ is even}\\0&\text{if $q$ is odd}\end{cases}$$

이다.
:::
::: 증명
$r\geq 1$에 대하여 $K^{p+q}(X^p,X^{p-1})$의 두 subgroup을

$$\begin{aligned}Z_r^{p,q}&=\im\bigl(K^{p+q}(X^{p+r-1},X^{p-1})\rightarrow K^{p+q}(X^p,X^{p-1})\bigr)\\B_r^{p,q}&=\im\bigl(\delta:K^{p+q-1}(X^{p-1},X^{p-r})\rightarrow K^{p+q}(X^p,X^{p-1})\bigr)\end{aligned}$$

로 두자. $Z_1^{p,q}$는 전체이고 $B_1^{p,q}=0$이다. $r$이 커지면 $Z_r$은 작아지고 $B_r$은 커지며, connecting homomorphism $K^{p+q-1}(X^{p-1})\rightarrow K^{p+q}(X^p,X^{p-1})$은 $K^{p+q}(X,X^{p-1})$을 지나므로 항상 $B_r^{p,q}\subseteq Z_{r'}^{p,q}$이다. 이제 $E_r^{p,q}=Z_r^{p,q}/B_r^{p,q}$로 두고 differential $d_r:E_r^{p,q}\rightarrow E_r^{p+r,q-r+1}$을 다음과 같이 정의하자. $a\in Z_r^{p,q}$의 lift $\widetilde{a}\in K^{p+q}(X^{p+r-1},X^{p-1})$을 고르고, connecting homomorphism

$$\delta:K^{p+q}(X^{p+r-1},X^{p-1})\rightarrow K^{p+q+1}(X^{p+r},X^{p+r-1})$$

에 의한 image의 class를 $d_r(a)$라 한다. 두 lift의 차는 $K^{p+q}(X^{p+r-1},X^p)$에서 오므로 그 image는 $B_r^{p+r,q-r+1}$에 속하고, 따라서 이는 lift의 선택에 의존하지 않는다. $a\in B_r^{p,q}$이면 $a$는 $K^{p+q}(X,X^{p-1})$에서 오는 lift를 가지므로 $d_r(a)=0$이다. 즉 $d_r$은 잘 정의된다.

다음의 diagram

{% diagram Math/K_Theory/Chern_Character-2.svg width="35.92em" alt="d_r을 정의하는 두 exact sequence" %}

에서 가로줄과 세로줄은 모두 exact이다. $d_r$의 kernel을 계산하자. $d_r(a)=0$이면 $\delta(\widetilde{a})$는 $K^{p+q}(X^{p+r-1},X^p)$의 원소의 $\delta$에 의한 image와 같고, $\widetilde{a}$에서 그 원소를 빼면 $\delta(\widetilde{a})=0$인 lift를 얻는다. 그럼 $\widetilde{a}$는 $K^{p+q}(X^{p+r},X^{p-1})$에서 오므로 $a\in Z_{r+1}^{p,q}$이다. 거꾸로 $a\in Z_{r+1}^{p,q}$이면 $\delta(\widetilde{a})=0$인 lift가 있으므로, $\ker d_r=Z_{r+1}^{p,q}/B_r^{p,q}$이다. 한편 $E_r^{p,q}$로 들어오는 $d_r$의 image는 $\delta$에 의한 $K^{p+q-1}(X^{p-1},X^{p-r-1})$의 image, 즉 $B_{r+1}^{p,q}$를 $B_r^{p,q}$로 나눈 것이다. 따라서 $d_r\circ d_r=0$이고 $\ker d_r/\im d_r=Z_{r+1}^{p,q}/B_{r+1}^{p,q}=E_{r+1}^{p,q}$이다.

$r>\dim X$이면 $Z_r^{p,q}$는 $K^{p+q}(X,X^{p-1})$의 image이고 $B_r^{p,q}$는 $K^{p+q-1}(X^{p-1})$의 image이므로 더 이상 변하지 않는다. $K^{p+q}(X,X^{p-1})$에서 $E_\infty^{p,q}=Z_\infty^{p,q}/B_\infty^{p,q}$로의 전사 homomorphism의 kernel은 $K^{p+q}(X,X^p)$의 image와 $\delta(K^{p+q-1}(X^{p-1}))$의 합이다. 이는 $K^{p+q}(X,X^{p-1})\rightarrow F^pK^{p+q}(X)/F^{p+1}K^{p+q}(X)$의 kernel과 같으므로 $E_\infty^{p,q}\cong F^pK^{p+q}(X)/F^{p+1}K^{p+q}(X)$를 얻고, 이것이 [\[호몰로지 대수학\] §스펙트럼 열, ⁋정의 5](/ko/math/homological_algebra/spectral_sequences#def5){: data-lid="z8878" }의 수렴이다.

이제 $E_2$ page를 계산하자. $X^p/X^{p-1}$은 $p$-cell마다 하나씩의 $S^p$들의 wedge sum이므로, $q$가 홀수이면 $E_1^{p,q}=0$이다. $q$가 짝수이면 [명제 3](#prop3){: data-lid="6shht" }에 의하여

$$\operatorname{ch}:K^{p+q}(X^p,X^{p-1})\rightarrow h^{p+q}(X^p,X^{p-1})\cong H^p(X^p,X^{p-1};\mathbb{Q})$$

는 단사이고 그 image는 $H^p(X^p,X^{p-1};\mathbb{Z})$이다. $\operatorname{ch}$는 connecting homomorphism과 호환되고, $h$의 connecting homomorphism은 (2)를 통해 cohomology의 connecting homomorphism과 degree에만 의존하는 부호를 제외하고 같다. 실제로 $h$의 connecting homomorphism은 [§K-이론의 코호몰로지적 구조, ⁋정리 5](/ko/math/k-theory/k_theory_as_cohomology#thm5){: data-lid="u7ydl" }의 증명에서와 같이 $X\cup CA$에서 $X$를 한 점으로 보내는 quotient map $X\cup CA\rightarrow\Sigma A$로 정의되는데, cohomology의 connecting homomorphism $\delta$도 suspension isomorphism $a\mapsto a\times s$에 이 map의 pullback을 합성한 것과 부호를 제외하고 같고, $\delta(a\times s)=\pm\delta a\times s$이다. 따라서 $E_1^{\bullet,q}$와 그 differential $d_1$은 부호를 제외하고

$$\cdots\rightarrow H^{p-1}(X^{p-1},X^{p-2};\mathbb{Z})\overset{\delta}{\rightarrow}H^p(X^p,X^{p-1};\mathbb{Z})\overset{\delta}{\rightarrow}H^{p+1}(X^{p+1},X^p;\mathbb{Z})\rightarrow\cdots$$

와 같다. 이 complex의 $p$번째 cohomology가 $H^p(X;\mathbb{Z})$임을 보이면 된다. 위에서 spectral sequence를 구성할 때에는 $K^\ast$의 long exact sequence만을 사용하였으므로, 같은 구성을 $H^\ast(-;\mathbb{Z})$에 적용하면 $E_1^{p,q}=H^{p+q}(X^p,X^{p-1};\mathbb{Z})$이고 $H^{p+q}(X;\mathbb{Z})$로 수렴하는 spectral sequence를 얻는다. 이 경우 $q\neq 0$이면 $E_1^{p,q}=0$이므로 $r\geq 2$에 대하여 $d_r=0$이고, 각각의 $H^p(X;\mathbb{Z})$의 filtration에서 $0$이 아닌 quotient는 $E_\infty^{p,0}=E_2^{p,0}$ 하나뿐이다. 즉 위 complex의 $p$번째 cohomology는 $H^p(X;\mathbb{Z})$이다.
:::

$q$가 홀수이면 $E_r^{p,q}=0$이므로 짝수 $r$에 대하여 $d_r=0$이고, 처음으로 $0$이 아닐 수 있는 differential은 $d_3:H^p(X;\mathbb{Z})\rightarrow H^{p+3}(X;\mathbb{Z})$이다. Atiyah와 Hirzebruch는 이것이 mod $2$ reduction, [\[대수적 위상수학\] §Eilenberg–MacLane 공간, ⁋정리 12](/ko/math/algebraic_topology/eilenberg_maclane_spaces#thm12){: data-lid="rjk9f" }의 $\operatorname{Sq}^2:H^p(X;\mathbb{Z}/2)\rightarrow H^{p+2}(X;\mathbb{Z}/2)$, 그리고 $0\rightarrow\mathbb{Z}\overset{2}{\rightarrow}\mathbb{Z}\rightarrow\mathbb{Z}/2\rightarrow 0$의 connecting homomorphism $H^{p+2}(X;\mathbb{Z}/2)\rightarrow H^{p+3}(X;\mathbb{Z})$의 합성임을 보였다. 특히 $2d_3=0$이다. 더 일반적으로 모든 differential은 유리계수에서 사라진다.

::: 따름정리 11
[정리 10](#thm10){: data-lid="1xm7g" }의 spectral sequence에서 $r\geq 2$에 대한 $d_r$의 image는 모두 torsion group이다. 특히 $H^\bullet(X;\mathbb{Z})$가 torsion-free이면 $E_2=E_\infty$이고

$$K^0(X)\cong\bigoplus_kH^{2k}(X;\mathbb{Z}),\qquad K^{-1}(X)\cong\bigoplus_kH^{2k+1}(X;\mathbb{Z})$$

는 abelian group의 isomorphism이다.
:::
::: 증명
$q=0,-1$에 대한 $E_r^{p,q}$들의 rank의 합을 $R_r$이라 하자. $E_r^{p,q}$와 $d_r$은 $q$에 대하여 주기 $2$를 가지므로 $R_{r+1}$은 $R_r$에서 $q=0,-1$에 대한 $d_r:E_r^{p,q}\rightarrow E_r^{p+r,q-r+1}$들의 rank의 합의 두 배를 뺀 것이다. 그런데 $R_2$는 $H^\bullet(X;\mathbb{Z})$의 rank이고 $R_\infty$는 $K^0(X)\oplus K^{-1}(X)$의 rank이므로, [정리 6](#thm6){: data-lid="ybwxy" }에 의하여 $R_2=R_\infty$이다. 따라서 $r\geq 2$이면 모든 $d_r$의 rank는 $0$이다.

$H^\bullet(X;\mathbb{Z})$가 torsion-free이면 $E_2$가 torsion-free이므로 $d_2=0$이고, $E_3=E_2$이다. 이를 반복하면 모든 $r\geq 2$에 대하여 $d_r=0$이다. 그럼 filtration의 quotient들이 모두 finitely generated free abelian group이므로 filtration은 split하고, 원하는 isomorphism을 얻는다.
:::

$X$가 torsion을 갖는 경우에는 differential이 모두 사라지더라도 $K^\ast(X)$가 cohomology의 direct sum과 다를 수 있다. Spectral sequence가 결정하는 것은 filtration의 quotient들뿐이기 때문이다.

::: 예시 12
$X=\RP^{2n+1}$이라 하자. $H^0(X;\mathbb{Z})\cong H^{2n+1}(X;\mathbb{Z})\cong\mathbb{Z}$이고, $1\leq i\leq n$에 대하여 $H^{2i}(X;\mathbb{Z})\cong\mathbb{Z}/2$이며 나머지는 $0$이다. $d_r$은 $r$이 홀수일 때만 $0$이 아닐 수 있고, 짝수 번째 cohomology에서 출발하는 것의 도착점은 $\mathbb{Z}$인 $H^{2n+1}$뿐이다. [따름정리 11](#cor11){: data-lid="tr5l9" }에 의하여 그 image는 torsion이므로 $0$이고, $H^{2n+1}$에서 출발하는 것은 도착점이 $0$이므로 $E_2=E_\infty$이다. 따라서 $\widetilde{K}^0(X)$는 quotient가 모두 $\mathbb{Z}/2$인 길이 $n$의 filtration을 갖고, 그 order는 $2^n$이다.

[§Splitting principle과 Thom isomorphism, ⁋예시 8](/ko/math/k-theory/thom_isomorphism#ex8){: data-lid="h98x2" }에 의하면 $\widetilde{K}^0(X)$는 $(\mathbb{Z}/2)^n$이 아니라 $\mathbb{Z}/2^n$이다. 이는 $H$의 pullback에서 $1$을 뺀 원소 $x$로 생성되고 $x^2=-2x$를 만족한다. $x^i=(-2)^{i-1}x$이고, $x$는 $\CP^n$의 원소의 pullback이며 $X$의 $(2i-1)$-skeleton은 cellular map $X\rightarrow\CP^n$에 의하여 $\CP^{i-1}$로 옮겨지므로 $x^i\in F^{2i}K^0(X)$이다. 즉 $2^{i-1}\mathbb{Z}/2^n\mathbb{Z}\subseteq F^{2i}K^0(X)$이고, 양변의 order가 $2^{n-i+1}$로 같으므로 filtration은

$$\mathbb{Z}/2^n\mathbb{Z}\supset 2\mathbb{Z}/2^n\mathbb{Z}\supset 4\mathbb{Z}/2^n\mathbb{Z}\supset\cdots\supset 0$$

이고, 이웃한 두 단계의 extension은 모두 nontrivial이다.
:::

---

**참고문헌**

**[AH]** M. F. Atiyah and F. Hirzebruch, *Vector bundles and homogeneous spaces*, Proceedings of Symposia in Pure Mathematics 3, American Mathematical Society, 1961, 7–38.  
**[Ati]** M. F. Atiyah, *K-Theory*, W. A. Benjamin, 1967.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.  
**[MS]** J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Annals of Mathematics Studies 76, Princeton University Press, 1974.  
