---
title: "Verdier duality"
description: "Dualizing complex와 Verdier dual 함자를 도입하고, Verdier duality 정리를 진술하고 증명하여 다양체의 Poincaré 쌍대성을 특수한 경우로 회복한다."
excerpt: "Dualizing complex로 확장한 Poincaré duality"

categories: [Math / Sheaf Theory]
permalink: /ko/math/sheaf_theory/verdier_duality
sidebar: 
    nav: "sheaf_theory-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 3

published: false

---

[§고유 받음과 여섯 함자](/ko/math/sheaf_theory/six_functors){: data-lid="4051v" }에서 우리는 compact support를 따르는 고유 받음 $Rf_!$과 그 오른쪽 수반인 예외 역상 $f^!$을 도입하여, $Rf_\ast$, $Lf^\ast$, $\otimes^L$, $R\mathcal{H}om$과 함께 여섯 functor 형식을 완성하였다. 그 글의 도입부에서 예고하였듯이, 이 형식을 세운 가장 큰 동기는 비콤팩트 공간과 singular point를 가진 공간에까지 Poincaré duality를 확장하는 데 있다. 이 글에서 우리는 그 확장을 완성하는 정리, 곧 *Verdier duality<sub>Verdier duality</sub>*를 진술하고 증명한다.

고전적인 Poincaré duality는 방향지어진 closed $n$차원 manifold $M$에 대해 $H^p(M) \cong H_{n-p}(M)$이라는 cohomology와 homology 사이의 동형으로 나타나며, 그 boundary를 가진 형태인 Poincaré–Lefschetz duality는 compact support를 허용하여 비콤팩트 manifold로 일부 확장된다. 그러나 이 고전적 진술은 두 방향에서 한계를 가진다. 첫째, 그것은 상수 계수 또는 local system 계수에 대해서만 진술되며 임의의 sheaf complex의 cohomology를 다루지 못한다. 둘째, 그것은 manifold, 즉 모든 점이 $\mathbb{R}^n$과 homeomorphic한 열린근방을 가지는 공간을 가정하며, singular point를 가진 공간에서는 일반적으로 성립하지 않는다. Verdier duality는 이 두 한계를 한꺼번에 해소한다. 그 핵심은 manifold의 fundamental class가 떠맡던 역할을 한 점으로의 morphism $a_X: X \rightarrow \{\ast\}$에 대한 $f^!$이 대신하도록 만드는 것이다. $a_X^!$이 상수 sheaf에 주는 값을 *dualizing complex*라 부르고, 이것을 축으로 한 내부 Hom이 duality를 매개한다.

이 글 전체에서 공간과 morphism에 대한 가정은 [§고유 받음과 여섯 함자](/ko/math/sheaf_theory/six_functors){: data-lid="tl1pp" }와 같다. 즉 위상공간은 locally compact Hausdorff이고 유한한 cohomological dimension을 가지며, morphism은 separated인 연속함수로 한정한다. Bounded가 아닌 complex에 대한 $Rf_\ast$와 그 수반, 합성도 그 글에서와 같이 쓴다. 계수로는, 별도의 언급이 없으면 고정된 field $k$를 택하여 $\mathcal{O}_X = k_X$인 sheaf of $k$-vector space를 다룬다. 이는 앞 글이 $\mathbb{Z}$ 계수로 진술한 것과 다른 선택인데, field 위에서는 dual $(-)^\vee = R\Hom_k(-, k)$가 higher Ext 항을 만들지 않아 duality가 cohomology 차원에서 군더더기 없이 진술되기 때문이다. 앞 글의 정의와 결과는 $\mathbb{Z}$를 $k$로 바꾸어도 같은 증명으로 성립하므로, 이후로는 $k$ 계수인 경우로 인용한다. $\mathbb{Z}$ 계수에서의 보정은 적절한 곳에서 언급한다.

## Dualizing complex

비콤팩트하거나 특이한 공간에서 Poincaré duality를 끌어내려면, manifold에서 fundamental class $[M] \in H_n(M)$이 cap product를 통해 수행하던 역할을 대체할 대상이 필요하다. 방향지어진 $n$차원 manifold의 경우 [§고유 받음과 여섯 함자, ⁋정리 7](/ko/math/sheaf_theory/six_functors#thm7){: data-lid="gpysj" }이 알려 주듯 $a_X^! k \cong k_X[n]$이며, degree 이동 $[n]$이 바로 fundamental class의 차원 정보를 담는다. 일반적인 공간에서는 $a_X^! k$가 shift된 상수 sheaf가 아닐 수 있지만, 그것이 duality를 매개하는 객체로서의 역할은 그대로 유지한다. 우리는 이 객체를 다음과 같이 명명한다.

::: 정의 1
위상공간 $X$의 구조 morphism $a_X: X \rightarrow \{\ast\}$에 대해, $\{\ast\}$ 위의 계수 $k$의 예외 역상

$$\omega_X := a_X^! k$$

을 $X$의 *dualizing complex<sub>쌍대화 복합체</sub>*라 부른다. 여기서 $a_X^!$은 [§고유 받음과 여섯 함자, ⁋정의 6](/ko/math/sheaf_theory/six_functors#def6){: data-lid="ghhub" }에서 정의한 $R(a_X)_!$의 오른쪽 수반이다.
:::

$\omega_X$는 일반적으로 한 degree에 집중되지 않는 $D(\Sh(X))$의 대상이며, 그 cohomology sheaf $\mathcal{H}^{-i}(\omega_X)$는 presheaf $U\mapsto H^{-i}(U,\omega_X\vert_U)$의 sheafification이다. 뒤의 [명제 3](#prop3){: data-lid="6rsfl" }에 의해 $\omega_X\vert_U\cong\omega_U$이고, $H_i^{BM}(U,k):=H^{-i}(U,\omega_U)$를 $U$의 *Borel–Moore homology*라 부른다. [따름정리 5](#cor5){: data-lid="ba3zi" }를 $\mathcal{F}^\bullet=k_U$에 적용하면 이는 $H^i_c(U,k)^\vee$와 isomorphic하다. 이 해석은 [예시 10](#ex10){: data-lid="4bflb" }에서 구체적으로 확인한다. 한편 $X$가 방향지어진 $n$차원 topological manifold이면 [§고유 받음과 여섯 함자, ⁋정리 7](/ko/math/sheaf_theory/six_functors#thm7){: data-lid="nxmh7" }을 $Y = \{\ast\}$에 적용하여 $\omega_X \cong k_X[n]$을 얻는데, 이 특수한 경우가 곧 Poincaré duality의 sheaf 차원 표현이며 [정리 9](#thm9){: data-lid="mu33j" }에서 다룬다.

Dualizing complex를 축으로 삼아 sheaf complex 하나하나에 그 <em-ko>쌍대</em-ko>를 대응시키는 functor를 정의한다. 이는 [§층의 유도 범주와 유도 functor, ⁋정의 7](/ko/math/sheaf_theory/derived_category_of_sheaves#def7){: data-lid="yyfvg" }의 derived sheaf-Hom $R\mathcal{H}om$의 둘째 변수에 $\omega_X$를 고정한 것이다.

::: 정의 2
$X$ 위의 *Verdier dual functor<sub>Verdier 쌍대 함자</sub>* $\mathbf{D}_X: D(\Sh(X))^{\op} \rightarrow D(\Sh(X))$를

$$\mathbf{D}_X(\mathcal{F}^\bullet) := R\mathcal{H}om(\mathcal{F}^\bullet, \omega_X)$$

로 정의한다. $\mathbf{D}_X(\mathcal{F}^\bullet)$을 $\mathcal{F}^\bullet$의 *Verdier dual<sub>베르디에 쌍대</sub>*이라 부른다.
:::

정의에서 $\mathcal{F}^\bullet = k_X$로 두면 $\mathbf{D}_X(k_X) = R\mathcal{H}om(k_X, \omega_X) \cong \omega_X$이므로, 상수 sheaf의 Verdier dual이 dualizing complex 자신이다. 또 점 $\{\ast\}$ 위에서는 $a_{\{\ast\}} = \id$이므로 $\omega_{\{\ast\}} = k$이고, 따라서 점 위에서 $\mathbf{D}_{\{\ast\}}(\mathcal{F}^\bullet) = R\Hom_k(\mathcal{F}^\bullet, k) = (\mathcal{F}^\bullet)^\vee$이 통상적인 $k$-vector space complex의 dual로 환원된다. 이것이 $\mathbf{D}_X$를 쌍대라 부르는 근거이며, 아래에서 이 점별 dual이 compactly supported cohomology를 통해 대역적 cohomology와 짝지어짐을 본다.

쌍대 functor가 잘 행동하기 위해 먼저 확인할 형식적 성질은, dualizing complex가 열린 부분공간으로의 restriction과 호환된다는 사실이다. 이는 $\omega_X$가 본질적으로 국소적인 객체임을 말하며, [예시 10](#ex10){: data-lid="6gej7" }의 stalk 계산을 정당화한다.

::: 명제 3
Open embedding $j: U \hookrightarrow X$에 대해 $j^{-1}\omega_X \cong \omega_U$이 성립한다. 즉 dualizing complex의 열린집합으로의 restriction은 그 열린집합의 dualizing complex이다.
:::
::: 증명
$a_U = a_X \circ j$이므로 [§고유 받음과 여섯 함자, ⁋명제 5](/ko/math/sheaf_theory/six_functors#prop5){: data-lid="sosx3" }의 합성 동형의 수반 형태에 의해 $\omega_U = a_U^! k = (a_X j)^! k \cong j^! a_X^! k = j^! \omega_X$이다. 따라서 open embedding $j$에 대해 $j^! \cong j^{-1}$임을 보이면 된다. Open embedding은 fiber가 $0$차원이고 국소적으로 항등 morphism이므로 topological submersion of relative dimension $0$이며, 그 fiber는 표준적으로 방향지어진 한 점이다. 따라서 [§고유 받음과 여섯 함자, ⁋정리 7](/ko/math/sheaf_theory/six_functors#thm7){: data-lid="fah67" }에서 $d = 0$, $\operatorname{or}_{U/X} \cong k_U$인 경우에 해당하여 $j^! \mathcal{G}^\bullet \cong j^{-1}\mathcal{G}^\bullet[0] = j^{-1}\mathcal{G}^\bullet$을 얻는다. 이를 $\mathcal{G}^\bullet = \omega_X$에 적용하면 $j^{-1}\omega_X \cong \omega_U$이다.
:::

같은 논증은 closed embedding에는 적용되지 않는다. Closed embedding $i: Z \hookrightarrow X$에 대해 $i^! \omega_X \cong \omega_Z$은 여전히 성립하지만 ($a_Z = a_X i$이므로), 통상적 restriction $i^{-1}\omega_X$는 일반적으로 $\omega_Z$과 다르며 바로 이 차이가 singular point에서의 비자명한 현상을 만든다. 이 점은 [예시 10](#ex10){: data-lid="ild5q" }에서 분명해진다.

## Verdier duality 정리

이제 이 글의 중심 정리를 진술한다. Verdier duality는 [§고유 받음과 여섯 함자, ⁋정의 6](/ko/math/sheaf_theory/six_functors#def6){: data-lid="t0fcn" }의 $(Rf_!, f^!)$ 수반을 내부 Hom의 차원으로 끌어올린 것으로, 앞 글에서 확보한 모든 형식, 즉 두 adjunction과 projection formula가 한 줄의 동형으로 결집하는 지점이다. 진술은 두 층위로 주어진다. 먼저 $Y$ 위의 sheaf complex로서의 동형을 주는 국소적 형태이고, 거기에 전역 단면을 취해 얻는 대역적 형태이다.

::: 정리 4 (Verdier duality)
Compactifiable map $f: X \rightarrow Y$와 $\mathcal{F}^\bullet \in D(\Sh(X))$, $\mathcal{G}^\bullet \in D(\Sh(Y))$에 대해 $Y$ 위의 자연스러운 동형

$$Rf_\ast R\mathcal{H}om(\mathcal{F}^\bullet, f^! \mathcal{G}^\bullet) \cong R\mathcal{H}om(Rf_! \mathcal{F}^\bullet, \mathcal{G}^\bullet)$$

이 성립한다. 전역 단면 $R\Gamma(Y, -)$을 취하면 대역적 형태

$$R\Hom_X(\mathcal{F}^\bullet, f^! \mathcal{G}^\bullet) \cong R\Hom_Y(Rf_! \mathcal{F}^\bullet, \mathcal{G}^\bullet)$$

을 얻는다.
:::
::: 증명
국소적 형태를 Yoneda 논법으로 증명한다. 임의의 $\mathcal{H}^\bullet \in D(\Sh(Y))$에 대해 좌변과의 morphism 집합을 변형한다.

$$\begin{aligned}
\Hom_{D(Y)}\big(\mathcal{H}^\bullet, Rf_\ast R\mathcal{H}om(\mathcal{F}^\bullet, f^!\mathcal{G}^\bullet)\big)
&\cong \Hom_{D(X)}\big(f^{-1}\mathcal{H}^\bullet, R\mathcal{H}om(\mathcal{F}^\bullet, f^!\mathcal{G}^\bullet)\big) \\
&\cong \Hom_{D(X)}\big(f^{-1}\mathcal{H}^\bullet \otimes^L \mathcal{F}^\bullet, f^!\mathcal{G}^\bullet\big) \\
&\cong \Hom_{D(Y)}\big(Rf_!(f^{-1}\mathcal{H}^\bullet \otimes^L \mathcal{F}^\bullet), \mathcal{G}^\bullet\big) \\
&\cong \Hom_{D(Y)}\big(\mathcal{H}^\bullet \otimes^L Rf_!\mathcal{F}^\bullet, \mathcal{G}^\bullet\big) \\
&\cong \Hom_{D(Y)}\big(\mathcal{H}^\bullet, R\mathcal{H}om(Rf_!\mathcal{F}^\bullet, \mathcal{G}^\bullet)\big).
\end{aligned}$$

첫째 동형은 [§층의 유도 범주와 유도 functor, ⁋정리 9](/ko/math/sheaf_theory/derived_category_of_sheaves#thm9){: data-lid="shb0a" }의 $(f^{-1}, Rf_\ast)$ 수반이고, 둘째와 다섯째 동형은 [§층의 유도 범주와 유도 functor, ⁋명제 8](/ko/math/sheaf_theory/derived_category_of_sheaves#prop8){: data-lid="g1lj3" }의 tensor-hom adjunction이며, 셋째 동형은 [§고유 받음과 여섯 함자, ⁋정의 6](/ko/math/sheaf_theory/six_functors#def6){: data-lid="w4v5w" }의 $(Rf_!, f^!)$ 수반이고, 넷째 동형은 [§고유 받음과 여섯 함자, ⁋정리 9](/ko/math/sheaf_theory/six_functors#thm9){: data-lid="qpbjt" }이다. 모든 자연 동형이 $\mathcal{H}^\bullet$에 함자적이므로 Yoneda 보조정리에 의해 양 끝의 대상이 isomorphic하고, 이것이 국소적 형태이다.

대역적 형태는 국소적 형태에 $R\Gamma(Y, -)$을 적용하여 얻는다. $a_Y \circ f = a_X$이므로 [§층의 유도 범주와 유도 functor, ⁋정리 10](/ko/math/sheaf_theory/derived_category_of_sheaves#thm10){: data-lid="dopvg" }의 합성 동형에 의해 $R\Gamma(Y, Rf_\ast(-)) = R\Gamma(X, -)$이고, [§층의 유도 범주와 유도 functor, ⁋명제 8](/ko/math/sheaf_theory/derived_category_of_sheaves#prop8){: data-lid="rgytl" } 직후의 서술에 따라 $R\Hom = R\Gamma \circ R\mathcal{H}om$이므로, 좌변은 $R\Gamma(X, R\mathcal{H}om(\mathcal{F}^\bullet, f^!\mathcal{G}^\bullet)) = R\Hom_X(\mathcal{F}^\bullet, f^!\mathcal{G}^\bullet)$이고 우변은 $R\Hom_Y(Rf_!\mathcal{F}^\bullet, \mathcal{G}^\bullet)$이다.
:::

대역적 형태에서 $f = a_X: X \rightarrow \{\ast\}$, $\mathcal{G}^\bullet = k$로 specialize하면 dualizing complex의 정의가 곧바로 작동하여, $\mathbf{D}_X$의 전역 cohomology가 compactly supported cohomology의 dual임을 얻는다. 이것이 Verdier duality의 가장 자주 인용되는 형태이다.

::: 따름정리 5
임의의 $\mathcal{F}^\bullet \in D(\Sh(X))$에 대해 자연스러운 동형

$$R\Gamma(X, \mathbf{D}_X \mathcal{F}^\bullet) \cong R\Gamma_c(X, \mathcal{F}^\bullet)^\vee$$

이 성립한다. 특히 cohomology 차원에서 각 $j$에 대해

$$H^j(X, \mathbf{D}_X \mathcal{F}^\bullet) \cong H^{-j}_c(X, \mathcal{F}^\bullet)^\vee$$

이다.
:::
::: 증명
[정리 4](#thm4){: data-lid="2gfrs" }의 대역적 형태에서 $f = a_X$, $\mathcal{G}^\bullet = k$로 둔다. 우변은

$$R\Hom_{\{\ast\}}(R(a_X)_! \mathcal{F}^\bullet, k) = R\Hom_k(R\Gamma_c(X, \mathcal{F}^\bullet), k) = R\Gamma_c(X, \mathcal{F}^\bullet)^\vee$$

인데, 여기서 $R(a_X)_! = R\Gamma_c(X, -)$은 [§고유 받음과 여섯 함자, ⁋정의 11](/ko/math/sheaf_theory/six_functors#def11){: data-lid="34so6" }이고 dual은 $(-)^\vee = R\Hom_k(-, k)$이다. 좌변은 $a_X^! k = \omega_X$이므로

$$R\Hom_X(\mathcal{F}^\bullet, a_X^! k) = R\Hom_X(\mathcal{F}^\bullet, \omega_X) = R\Gamma(X, R\mathcal{H}om(\mathcal{F}^\bullet, \omega_X)) = R\Gamma(X, \mathbf{D}_X \mathcal{F}^\bullet)$$

이다. 두 변을 같게 두면 첫 동형이 성립한다. Cohomology 차원의 식은, field $k$ 위에서 dual functor $R\Hom_k(-, k)$이 exact하여 $H^j(C^\bullet{}^\vee) = (H^{-j}(C^\bullet))^\vee$이 성립하므로 얻어진다.
:::

Cohomological 형태 $H^j(X, \mathbf{D}_X \mathcal{F}) \cong H^{-j}_c(X, \mathcal{F})^\vee$이 모든 sheaf complex에 대해 성립한다는 점이 고전적 Poincaré duality를 넘어서는 일반성이다. 우변의 compactly supported cohomology가 degree의 부호를 뒤집어 좌변의 통상적 cohomology와 짝지어진다. Field $k$를 택한 것이 결정적인데, $\mathbb{Z}$ 계수에서는 $R\Hom_\mathbb{Z}(-, \mathbb{Z})$이 $\Ext^1_\mathbb{Z}$ 항을 만들어 universal coefficient 보정이 붙으므로 위의 깔끔한 차수별 동형 대신 short exact sequence가 끼어든다.

## Constructible complex와 biduality

[따름정리 5](#cor5){: data-lid="mu3o1" }는 임의의 $\mathcal{F}^\bullet$에 대해 성립하지만, $\mathbf{D}_X$가 진정한 의미의 duality, 즉 두 번 적용하면 항등으로 돌아오는 involution이 되려면 대상을 적절히 제한해야 한다. 임의의 sheaf complex는 너무 거칠어서 $\mathbf{D}_X \mathbf{D}_X \mathcal{F}^\bullet$이 $\mathcal{F}^\bullet$으로 돌아오지 않을 수 있다. 올바른 정의역은 위상적으로 잘 통제된 complex, 곧 constructible complex이다. 이를 위해 이 절에서는 공간을 classical topology를 준 complex algebraic variety로, morphism을 algebraic morphism으로 한정한다.

::: 정의 6
Complex algebraic variety $X$의 *stratification<sub>층화</sub>*은 유한히 많은 smooth locally closed subvariety들로의 분할 $X = \bigsqcup_\alpha S_\alpha$로서, 각 $\overline{S_\alpha}$가 stratum들의 합집합이 되는 것을 말한다. 유계 complex $\mathcal{F}^\bullet \in D^b(\Sh(X))$가 *constructible<sub>구성가능</sub>*하다는 것은 어떤 stratification $\{S_\alpha\}$가 존재하여, 모든 $j$와 모든 $\alpha$에 대해 cohomology sheaf의 restriction $\mathcal{H}^j(\mathcal{F}^\bullet)\vert_{S_\alpha}$이 finite rank의 locally constant sheaf가 되는 것이다. Constructible complex들이 이루는 $D^b(\Sh(X))$의 full triangulated subcategory를 $D^b_c(X)$로 적는다.
:::

직관적으로 constructible complex는 공간을 유한히 많은 조각으로 잘랐을 때 각 조각 위에서 국소상수가 되는 complex이다. 상수 sheaf $k_X$, closed subvariety에 support를 가진 상수 sheaf, 그리고 [예시 10](#ex10){: data-lid="ni020" }에서 다룰 특이공간의 dualizing complex가 모두 이 부류에 속한다. 두 stratification은 항상 공통의 세분을 가지므로 $D^b_c(X)$는 shift와 mapping cone에 대해 닫혀 있다. 나아가 algebraic morphism에 대한 여섯 functor는 모두 constructible complex를 constructible complex로 보내며, 특히 $\omega_X \in D^b_c(X)$이고 $\mathbf{D}_X$가 $D^b_c(X)$를 자기 자신으로 보낸다. 우리는 이 사실을 증명 없이 받아들인다. 이들 가운데 일부는 서로 동치이다. 가령 열린-닫힌 분해에서 $\mathcal{F}^\bullet$이 constructible이면, [§고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="7095p" }의 둘째 triangle에 의해 $i^!\mathcal{F}^\bullet$이 constructible인 것과 $Rj_\ast j^{-1}\mathcal{F}^\bullet$이 constructible인 것은 동치이다.

::: 정리 7 (biduality)
$\mathcal{F}^\bullet \in D^b_c(X)$에 대해 자연스러운 동형

$$\mathcal{F}^\bullet \xrightarrow{\sim} \mathbf{D}_X \mathbf{D}_X \mathcal{F}^\bullet$$

이 성립한다. 따라서 $\mathbf{D}_X: D^b_c(X)^{\op} \rightarrow D^b_c(X)$는 삼각범주의 anti-equivalence이며 $\mathbf{D}_X^2 \cong \id$이다.
:::
::: 증명
자연 morphism $\mathcal{F}^\bullet \rightarrow \mathbf{D}_X \mathbf{D}_X \mathcal{F}^\bullet$은 tensor-hom adjunction의 evaluation, 즉 $\mathcal{F}^\bullet \otimes^L R\mathcal{H}om(\mathcal{F}^\bullet, \omega_X) \rightarrow \omega_X$에 대응하는 morphism으로 표준적으로 존재한다 ([§층의 유도 범주와 유도 functor, ⁋명제 8](/ko/math/sheaf_theory/derived_category_of_sheaves#prop8){: data-lid="t25en" }). 이것이 동형임은 [§층의 유도 범주와 유도 functor, ⁋명제 1](/ko/math/sheaf_theory/derived_category_of_sheaves#prop1){: data-lid="zsfj5" }에 의해 각 점 $x\in X$에서의 stalk로 확인하면 된다. Embedding $\{x\}\hookrightarrow X$를 $i$로 적자.

먼저 $x$의 어떤 근방계 $\{B_\delta\}$에 대해 $i^!\mathcal{F}^\bullet\cong R\Gamma_c(B_\delta,\mathcal{F}^\bullet)$임을 보인다. 여기서 다음 사실을 증명 없이 받아들인다. $\mathcal{F}^\bullet$에 대한 stratification을 적당히 세분하면 $\{x\}$는 stratum이고, compact space $L$과 $x$의 열린근방 $B$에 대해 homeomorphism

$$B\cong(L\times[0,1))/(L\times\{0\})$$

이 존재하여 $L\times\{0\}$의 image가 $x$이며, 다른 stratum들과 $B$의 교집합은 어떤 subset $S'\subseteq L$에 대한 $S'\times(0,1)$이다. 즉 algebraic stratification은 점 $x$ 근방에서 원뿔형 구조를 가진다.

$[0,1)$ 성분으로의 사영 $r:B\rightarrow[0,1)$은 proper이다. $\mathcal{A}^\bullet=Rr_\ast(\mathcal{F}^\bullet\vert_B)$로 두고, 구간 $[a,b]\subseteq(0,1)$과 $s\in[a,b]$를 택하자. $l\in L$에 대해 $\mathcal{F}^\bullet\vert_{\{l\}\times[a,b]}$의 cohomology sheaf들은 상수 sheaf이므로, 사영 $L\times[a,b]\rightarrow L$에 [§고유 받음과 여섯 함자, ⁋정리 2](/ko/math/sheaf_theory/six_functors#thm2){: data-lid="nhyg2" }를 적용하면 restriction $R\Gamma(L\times[a,b],\mathcal{F}^\bullet)\rightarrow R\Gamma(L\times\{s\},\mathcal{F}^\bullet)$는 동형이다. 다시 같은 정리에 의해 이는 $R\Gamma([a,b],\mathcal{A}^\bullet)\rightarrow\mathcal{A}^\bullet_s$이다. 이것이 모든 $s$에 대해 동형이므로 $\mathcal{A}^\bullet\vert_{(0,1)}$의 cohomology sheaf들은 상수 sheaf이다.

이제 $i_0:\{0\}\hookrightarrow[0,1)$과 $j_0:(0,1)\hookrightarrow[0,1)$을 inclusion이라 하자. $r^{-1}(0)=\{x\}$이므로 [§고유 받음과 여섯 함자, ⁋정리 8](/ko/math/sheaf_theory/six_functors#thm8){: data-lid="vg50k" }의 동형 $r^{-1}i_0{}_!\cong i_!(r\vert_{\{x\}})^{-1}$의 오른쪽 수반을 취하면 $i_0^!\mathcal{A}^\bullet\cong i^!\mathcal{F}^\bullet$이다. $0<\delta<1$에 대해 $B_\delta=r^{-1}([0,\delta))$라 하면, $[0,\delta)$ 위에서 둘째 recollement triangle에 $R\Gamma_c([0,\delta),-)$를 적용하여

$$i^!\mathcal{F}^\bullet\rightarrow R\Gamma_c(B_\delta,\mathcal{F}^\bullet)\rightarrow R\Gamma_c([0,\delta),Rj_0{}_\ast j_0^{-1}\mathcal{A}^\bullet)\xrightarrow{+1}$$

을 얻는다. 셋째 항은 $0$이다. 이를 보이기 위해서는 $\mathcal{A}^\bullet\vert_{(0,1)}$이 bounded이므로 truncation에 의해 이를 상수 sheaf $M$으로 바꾸어 보면 충분하다. 이 때 $R\Gamma_c([0,\delta),Rj_0{}_\ast M)$은 restriction $R\Gamma([0,\delta],Rj_0{}_\ast M)\rightarrow(Rj_0{}_\ast M)_\delta=M$의 mapping cone의 shift이고, 왼쪽은 구간 $(0,\delta')$들에 대한 $R\Gamma((0,\delta'),M)=M$의 colimit이므로 이 restriction은 동형이다. 따라서 $i^!\mathcal{F}^\bullet\cong R\Gamma_c(B_\delta,\mathcal{F}^\bullet)$이고, 이 동형들은 $\delta'<\delta$일 때의 morphism $R\Gamma_c(B_{\delta'},\mathcal{F}^\bullet)\rightarrow R\Gamma_c(B_\delta,\mathcal{F}^\bullet)$과 호환된다.

$L$이 compact이므로 $B_\delta$들은 $x$의 근방계를 이룬다. 따라서 [명제 3](#prop3){: data-lid="oi3wr" }과 [따름정리 5](#cor5){: data-lid="m22a5" }에 의해

$$(\mathbf{D}_X\mathcal{F}^\bullet)_x\cong\varinjlim_\delta R\Gamma(B_\delta,\mathbf{D}_{B_\delta}(\mathcal{F}^\bullet\vert_{B_\delta}))\cong\varinjlim_\delta R\Gamma_c(B_\delta,\mathcal{F}^\bullet)^\vee\cong(i^!\mathcal{F}^\bullet)^\vee$$

이다. [따름정리 5](#cor5){: data-lid="lq4jd" }의 동형은 $\varphi:\mathcal{F}^\bullet\vert_{B_\delta}\rightarrow\omega_{B_\delta}$를 합성 $R\Gamma_c(B_\delta,\mathcal{F}^\bullet)\rightarrow R\Gamma_c(B_\delta,\omega_{B_\delta})\rightarrow k$로 보내므로, 이 동형은 pairing

$$i^!\mathcal{F}^\bullet\otimes i^{-1}\mathbf{D}_X\mathcal{F}^\bullet\rightarrow i^!(\mathcal{F}^\bullet\otimes^L\mathbf{D}_X\mathcal{F}^\bullet)\rightarrow i^!\omega_X\cong k$$

로 주어진다. 한편 tensor-hom adjunction과 수반 $(i_\ast,i^!)$로부터

$$i^!\mathbf{D}_X\mathcal{F}^\bullet\cong R\Hom_X(i_\ast k,R\mathcal{H}om(\mathcal{F}^\bullet,\omega_X))\cong R\Hom_X(i_\ast\mathcal{F}^\bullet_x,\omega_X)\cong(\mathcal{F}^\bullet_x)^\vee$$

이고, 이는 pairing $i^!\mathbf{D}_X\mathcal{F}^\bullet\otimes i^{-1}\mathcal{F}^\bullet\rightarrow i^!\omega_X\cong k$로 주어진다. $\mathbf{D}_X\mathcal{F}^\bullet$도 constructible하므로 첫째 식을 $\mathbf{D}_X\mathcal{F}^\bullet$에 적용하고 둘째 식을 대입하면 $(\mathbf{D}_X\mathbf{D}_X\mathcal{F}^\bullet)_x\cong(i^!\mathbf{D}_X\mathcal{F}^\bullet)^\vee\cong(\mathcal{F}^\bullet_x)^{\vee\vee}$이다. 자연 morphism은 evaluation $\mathcal{F}^\bullet\otimes^L\mathbf{D}_X\mathcal{F}^\bullet\rightarrow\omega_X$에 대응하고 위의 두 pairing도 이 evaluation에서 왔으므로, 그 stalk는 이 동일시 아래에서 표준 morphism $\mathcal{F}^\bullet_x\rightarrow(\mathcal{F}^\bullet_x)^{\vee\vee}$이다. $\mathcal{F}^\bullet_x$의 cohomology가 유한차원이라는 constructibility 가정에 의해 이는 동형이다.
:::

Biduality가 성립하면 $\mathbf{D}_X$는 다른 다섯 functor와의 호환 관계를 통해 그들을 짝지어 교환한다. 다음 명제는 Verdier duality의 형식적 귀결로서, $\mathbf{D}$가 $Rf_\ast$와 $Rf_!$을, 그리고 $Lf^\ast$와 $f^!$을 서로 맞바꾼다는 것을 말한다.

::: 명제 8
Complex algebraic variety 사이의 algebraic morphism $f: X \rightarrow Y$와 $\mathcal{F}^\bullet \in D^b_c(X)$, $\mathcal{G}^\bullet \in D^b_c(Y)$에 대해 자연스러운 동형

$$\mathbf{D}_Y(Rf_! \mathcal{F}^\bullet) \cong Rf_\ast(\mathbf{D}_X \mathcal{F}^\bullet), \qquad f^!(\mathbf{D}_Y \mathcal{G}^\bullet) \cong \mathbf{D}_X(f^{-1}\mathcal{G}^\bullet)$$

이 성립한다. Biduality와 결합하면 이로부터 $Rf_! \cong \mathbf{D}_Y Rf_\ast \mathbf{D}_X$와 $f^! \cong \mathbf{D}_X f^{-1} \mathbf{D}_Y$을 얻는다.
:::
::: 증명
첫 동형은 [정리 4](#thm4){: data-lid="k95he" }의 국소적 형태에서 $\mathcal{G}^\bullet$를 $\omega_Y$로 둔 경우이다. 그럼 좌변은 $Rf_\ast R\mathcal{H}om(\mathcal{F}^\bullet, f^!\omega_Y)$인데, $a_Y f = a_X$이므로 $f^! \omega_Y = f^! a_Y^! k = (a_Y f)^! k = a_X^! k = \omega_X$이고, 따라서 좌변은 $Rf_\ast R\mathcal{H}om(\mathcal{F}^\bullet, \omega_X) = Rf_\ast(\mathbf{D}_X \mathcal{F}^\bullet)$이다. 우변은 $R\mathcal{H}om(Rf_!\mathcal{F}^\bullet, \omega_Y) = \mathbf{D}_Y(Rf_!\mathcal{F}^\bullet)$이다. 이로써 첫 동형이 성립한다.

둘째 동형은 Yoneda 논법으로 얻는다. 임의의 $\mathcal{H}^\bullet \in D(\Sh(X))$에 대해

$$\begin{aligned}
\Hom_{D(X)}\big(\mathcal{H}^\bullet, f^!\mathbf{D}_Y\mathcal{G}^\bullet\big)
&\cong \Hom_{D(Y)}\big(Rf_!\mathcal{H}^\bullet, R\mathcal{H}om(\mathcal{G}^\bullet,\omega_Y)\big) \\
&\cong \Hom_{D(Y)}\big(Rf_!\mathcal{H}^\bullet\otimes^L\mathcal{G}^\bullet, \omega_Y\big) \\
&\cong \Hom_{D(Y)}\big(Rf_!(\mathcal{H}^\bullet\otimes^L f^{-1}\mathcal{G}^\bullet), \omega_Y\big) \\
&\cong \Hom_{D(X)}\big(\mathcal{H}^\bullet\otimes^L f^{-1}\mathcal{G}^\bullet, \omega_X\big) \\
&\cong \Hom_{D(X)}\big(\mathcal{H}^\bullet, \mathbf{D}_X f^{-1}\mathcal{G}^\bullet\big)
\end{aligned}$$

이다. 첫째와 넷째 동형은 [§고유 받음과 여섯 함자, ⁋정의 6](/ko/math/sheaf_theory/six_functors#def6){: data-lid="qlgap" }의 $(Rf_!, f^!)$ 수반과 $f^!\omega_Y\cong\omega_X$이고, 둘째와 다섯째 동형은 [§층의 유도 범주와 유도 functor, ⁋명제 8](/ko/math/sheaf_theory/derived_category_of_sheaves#prop8){: data-lid="kz0o0" }의 tensor-hom adjunction이며, 셋째 동형은 [§고유 받음과 여섯 함자, ⁋정리 9](/ko/math/sheaf_theory/six_functors#thm9){: data-lid="ji9sp" }이다. Yoneda 보조정리에 의해 $f^!\mathbf{D}_Y\mathcal{G}^\bullet \cong \mathbf{D}_X f^{-1}\mathcal{G}^\bullet$을 얻는다.

끝의 두 식은 [정리 7](#thm7){: data-lid="w8ypx" }에서 나온다. $f$가 algebraic morphism이므로 $Rf_!\mathcal{F}^\bullet$은 constructible하고, 첫 동형의 양변에 $\mathbf{D}_Y$를 적용하면 $Rf_!\mathcal{F}^\bullet\cong\mathbf{D}_Y\mathbf{D}_YRf_!\mathcal{F}^\bullet\cong\mathbf{D}_YRf_\ast\mathbf{D}_X\mathcal{F}^\bullet$이다. 또 둘째 동형의 $\mathcal{G}^\bullet$에 $\mathbf{D}_Y\mathcal{G}^\bullet$을 대입하면 $f^!\mathcal{G}^\bullet\cong f^!\mathbf{D}_Y\mathbf{D}_Y\mathcal{G}^\bullet\cong\mathbf{D}_Xf^{-1}\mathbf{D}_Y\mathcal{G}^\bullet$이다.
:::

명제는 여섯 functor가 $\mathbf{D}$ 아래에서 둘씩 짝을 이룬다는 구조를 드러낸다. $Rf_\ast$와 $Rf_!$이 한 쌍, $Lf^\ast = f^{-1}$과 $f^!$이 한 쌍이다. 이 대칭은 여섯 functor 형식이 단지 functor들의 모음이 아니라 duality를 내장한 구조임을 보여 주며, perverse sheaf 이론에서 self-dual 객체를 다룰 때 본질적인 역할을 한다.

## Poincaré 쌍대성의 회복

이제 가장 고전적인 경우로 돌아가, Verdier duality가 manifold의 Poincaré duality를 특수한 경우로 포함함을 확인한다. 관건은 manifold에서 dualizing complex가 shift된 상수 sheaf로 단순화된다는 [정의 1](#def1){: data-lid="b7ibr" } 직후의 관찰이다.

::: 정리 9 (Poincaré duality)
$X$가 connected oriented $n$차원 topological manifold이면 $\omega_X \cong k_X[n]$이고, 각 $p$에 대해 자연스러운 동형

$$H^p(X, k) \cong H^{n-p}_c(X, k)^\vee$$

이 성립한다.
:::
::: 증명
$a_X: X \rightarrow \{\ast\}$은 fiber가 $X$ 자신인 $n$차원 topological submersion이다. 상대 orientation sheaf $\operatorname{or}_{X/\{\ast\}}=\mathcal{H}^{-n}(\omega_X)$는 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정의 1](/ko/math/algebraic_topology/Poincare_duality#def1){: data-lid="e2fsy" }의 orientation sheaf를 $k$ 계수로 옮긴 것이다. 실제로 chart 안의 열린 공 $B$에 대해 [명제 3](#prop3){: data-lid="q84e9" }과 [따름정리 5](#cor5){: data-lid="kmhg6" }에 의해

$$H^{-n}(B,\omega_X)\cong H^n_c(B,k)^\vee\cong H^n(X,X\setminus B;k)^\vee\cong H_n(X,X\setminus B;k)$$

이고, 더 작은 공 $B'\subseteq B$에 대해 이 동형들은 restriction과 호환된다. 가운데 동형은 닫힌 공 $\overline{B}$와 그 boundary에 대한 첫째 recollement triangle과 excision에서 나온다. $X$가 방향지어졌으므로 이 sheaf는 $k_X$와 isomorphic하고, 따라서 [§고유 받음과 여섯 함자, ⁋정리 7](/ko/math/sheaf_theory/six_functors#thm7){: data-lid="s6cko" }에 의해

$$\omega_X = a_X^! k \cong a_X^{-1} k \otimes \operatorname{or}_{X/\{\ast\}}[n] \cong k_X[n]$$

이다. 그럼 $\mathbf{D}_X k_X = R\mathcal{H}om(k_X, \omega_X) \cong \omega_X \cong k_X[n]$이다. [따름정리 5](#cor5){: data-lid="uhtuk" }를 $\mathcal{F}^\bullet = k_X$에 적용하면

$$H^j(X, \mathbf{D}_X k_X) \cong H^{-j}_c(X, k)^\vee$$

인데, 좌변은 $H^j(X, k_X[n]) = H^{j+n}(X, k)$이다. $p = j + n$으로 치환하면 $-j = n - p$이므로 $H^p(X, k) \cong H^{n-p}_c(X, k)^\vee$을 얻는다.
:::

이 동형을 [\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정리 11](/ko/math/algebraic_topology/Poincare_duality#thm11){: data-lid="1rmfe" }의 고전적 진술과 대조하는 것이 유익하다. 그 정리는 방향지어진 콤팩트 $n$차원 manifold $M$에 대해 fundamental class와의 cap product가 동형 $H^p(M; A) \cong H_{n-p}(M; A)$을 준다고 말한다. $M$이 콤팩트이면 [§고유 받음과 여섯 함자, ⁋따름정리 4](/ko/math/sheaf_theory/six_functors#cor4){: data-lid="kytaa" }에 의해 $H^{n-p}_c(M, k) = H^{n-p}(M, k)$이고, manifold 위에서 상수 sheaf의 cohomology는 singular cohomology와 같다. 콤팩트 manifold의 singular homology는 유한차원이므로 field $k$ 위에서 universal coefficient에 의해 $H^{n-p}(M, k)^\vee \cong H_{n-p}(M, k)$이고, [정리 9](#thm9){: data-lid="0ql6k" }의 우변은 $H_{n-p}(M, k)$으로 정리되어 고전적 형태와 정확히 일치한다. 두 진술의 차이는 도달하는 경로에 있다. 고전적 증명은 fundamental class라는 기하학적 cycle을 cap product로 작용시키는 반면, Verdier duality는 같은 동형을 $a_X^! k \cong k_X[n]$이라는 함자적 사실로부터 끌어낸다. 후자는 콤팩트성을 요구하지 않으며 ($H_c$가 그 역할을 흡수한다) 상수 계수에 국한되지 않으므로, 임의의 local system이나 더 일반적인 constructible complex로 그대로 확장된다.

비콤팩트 경우의 구체적 점검으로 $X = \mathbb{R}^n$을 보면, [§고유 받음과 여섯 함자, ⁋예시 12](/ko/math/sheaf_theory/six_functors#ex12){: data-lid="fcxc9" }에서 계산한 $H^{n-p}_c(\mathbb{R}^n, k) \cong k$ ($p = 0$일 때, 즉 $n - p = n$일 때) 외에는 $0$이라는 결과와, $H^p(\mathbb{R}^n, k) \cong k$ ($p = 0$), 그 외 $0$이라는 가축성이 [정리 9](#thm9){: data-lid="97wsz" }의 동형 $H^0 \cong (H^n_c)^\vee$을 통해 정확히 맞아떨어진다. 콤팩트성을 compactly supported cohomology가 대신함을 보여 주는 가장 단순한 사례이다.

## 특이공간에서의 dualizing complex

Verdier duality 자체는 [정리 4](#thm4){: data-lid="t7i1z" }에서 보았듯이 manifold 가정 없이 성립한다. 그러나 [정리 9](#thm9){: data-lid="oh5it" }의 결정적 단순화, 곧 $\omega_X \cong k_X[n]$은 manifold가 아닌 공간에서는 성립하지 않을 수 있다. $\omega_X$는 위상공간 $X$에만 의존하므로 algebraic variety의 singular point가 항상 이를 막는 것은 아니다. 가령 cusp $\{(x,y)\in\mathbb{C}^2\mid y^2=x^3\}$는 $t\mapsto(t^2,t^3)$에 의해 $\mathbb{C}$와 homeomorphic하므로 $\omega_X\cong k_X[2]$이다. 반면 node에서는 dualizing complex가 shift된 상수 sheaf가 아니며, 이러한 공간의 cohomology가 Poincaré duality를 만족하지 못하는 것이 intersection cohomology가 필요해지는 출발점이다. 이제 node에서 이를 구체적으로 계산한다.

::: 예시 10
복소 평면곡선의 node $X = \{(x, y) \in \mathbb{C}^2 \mid xy = 0\}$를 생각하자. 이는 두 복소직선 $\{x = 0\}$과 $\{y = 0\}$이 원점 $0$에서 만나는 공간으로, 실 $2$차원이며 $0$을 제외하면 매끄럽다. 우리는 dualizing complex $\omega_X$의 원점에서의 stalk cohomology가

$$\mathcal{H}^{-2}(\omega_X)_0 \cong k^2, \qquad \mathcal{H}^{-1}(\omega_X)_0 \cong k$$

임을 보인다. 이는 $X$가 실 $2$차원 manifold였다면 가졌을 $\omega_X \cong k_X[2]$의 stalk, 즉 $\mathcal{H}^{-2} \cong k$, $\mathcal{H}^{-1} \cong 0$과 다르다.
:::

계산은 [명제 3](#prop3){: data-lid="to8lk" }에 기반한 국소적 묘사에서 출발한다. Dualizing complex의 stalk는 작은 열린근방의 duality로 표현되는데, [명제 3](#prop3){: data-lid="7daep" }에 의해 열린근방 $U \ni 0$ 위에서 $\omega_X\vert_U = \omega_U$이므로

$$\mathcal{H}^j(\omega_X)_0 = \varinjlim_{U \ni 0} H^j(U, \omega_U) = \varinjlim_{U \ni 0} H^j(U, \mathbf{D}_U k_U)$$

이고, [따름정리 5](#cor5){: data-lid="siumx" }를 $U$ 위에서 $\mathcal{F}^\bullet = k_U$에 적용하면 $H^j(U, \mathbf{D}_U k_U) \cong H^{-j}_c(U, k)^\vee$이다. 이제 $0<\varepsilon$에 대해 $\lvert x\rvert,\lvert y\rvert<\varepsilon$으로 주어지는 근방 $U$의 compactly supported cohomology $H^\bullet_c(U, k)$를 계산하면 된다. $\varepsilon'<\varepsilon$에 대응하는 근방 $U'\subseteq U$에 대해 $H^\bullet_c(U',k)\rightarrow H^\bullet_c(U,k)$는 동형이므로 위의 colimit은 어느 한 $U$에서의 값과 같다. 이 morphism이 동형인 것은 아래의 long exact sequence가 $U'$과 $U$에 대해 호환되고, $0<\lvert z\rvert<\varepsilon'$과 $0<\lvert z\rvert<\varepsilon$으로 주어지는 두 punctured disk의 compactly supported cohomology가 [정리 9](#thm9){: data-lid="176ax" }에 의해 서로 homotopy equivalent한 두 공간의 cohomology의 dual이기 때문이다.

원점의 작은 근방 $U$는 두 복소직선 각각에서의 작은 원판 $\{x = 0, \lvert y\rvert < \varepsilon\}$과 $\{y = 0, \lvert x\rvert < \varepsilon\}$이 원점에서 한 점으로 붙은 공간, 곧 두 개의 열린 $2$-원판을 중심에서 접합한 공간이다. 원점을 중심으로 하는 작은 구면과 $X$의 교집합은 두 원 $S^1 \sqcup S^1$이다. $H^\bullet_c(U, k)$을 계산하기 위해 닫힌집합 $\{0\}$과 열린 보충집합 $V = U \setminus \{0\}$에 대한 [§고유 받음과 여섯 함자, ⁋정리 10](/ko/math/sheaf_theory/six_functors#thm10){: data-lid="3vwxg" }의 첫째 recollement triangle에 $R\Gamma_c(U, -)$을 적용한다. 보충집합 $V$는 두 개의 punctured disk, 즉 두 개의 $S^1 \times \mathbb{R}$의 disjoint union이다. 각 $S^1 \times \mathbb{R}$은 방향지어진 $2$차원 manifold이므로 [정리 9](#thm9){: data-lid="jm65t" }에 의해 $H^q_c(S^1 \times \mathbb{R}, k) \cong H^{2-q}(S^1 \times \mathbb{R}, k)^\vee \cong H^{2-q}(S^1, k)^\vee$ ($\mathbb{R}$이 가축이므로 Künneth에 의해 $H^\bullet(S^1 \times \mathbb{R}) \cong H^\bullet(S^1)$)이고, 이는 $q = 1$과 $q = 2$에서 각각 $k$, 그 외에는 $0$이다. 따라서 두 성분을 합하여

$$H^1_c(V, k) \cong k^2, \qquad H^2_c(V, k) \cong k^2$$

이고 나머지 degree는 $0$이다. 한편 $H^q_c(\{0\}, k) = H^q(\{0\}, k)$은 $q = 0$에서 $k$, 그 외 $0$이다.

Recollement triangle이 주는 long exact sequence

$$\cdots \rightarrow H^q_c(V) \rightarrow H^q_c(U) \rightarrow H^q(\{0\}) \rightarrow H^{q+1}_c(V) \rightarrow \cdots$$

를 차수별로 읽는다. $U$가 connected이고 콤팩트하지 않으므로 $H^0_c(U) = 0$이며, 따라서 $q = 0$ 부분

$$0 = H^0_c(V) \rightarrow H^0_c(U) = 0 \rightarrow H^0(\{0\}) = k \xrightarrow{\delta} H^1_c(V) = k^2 \rightarrow H^1_c(U) \rightarrow H^1(\{0\}) = 0$$

에서 connecting map $\delta$가 단사이고, $H^1_c(U) = \coker\delta \cong k^2 / k \cong k$이다. 한편 $q \geq 1$ 부분에서 $H^1(\{0\}) = 0 \rightarrow H^2_c(V) = k^2 \rightarrow H^2_c(U) \rightarrow H^2(\{0\}) = 0$이므로 $H^2_c(U) \cong k^2$이다. 정리하면 $H^1_c(U, k) \cong k$, $H^2_c(U, k) \cong k^2$이고 그 외는 $0$이다. (검산으로 compactly supported Euler characteristic은 $\chi_c(U) = \chi_c(V) + \chi_c(\{0\})$에서 $\chi_c(S^1 \times \mathbb{R}) = 0$이므로 $\chi_c(U) = 0 + 1 = 1$이고, $-\dim H^1_c + \dim H^2_c = -1 + 2 = 1$과 일치한다.)

이제 stalk 공식 $\mathcal{H}^j(\omega_X)_0 \cong H^{-j}_c(U, k)^\vee$에 대입하면 $\mathcal{H}^{-2}(\omega_X)_0 \cong H^2_c(U)^\vee \cong k^2$, $\mathcal{H}^{-1}(\omega_X)_0 \cong H^1_c(U)^\vee \cong k$을 얻어 [예시 10](#ex10){: data-lid="tp499" }의 주장이 확인된다. 최고차 stalk $\mathcal{H}^{-2}(\omega_X)_0 \cong k^2$의 차원 $2$는 node를 지나는 국소 분지(branch)의 수와 정확히 일치하며, $0$이어야 할 $\mathcal{H}^{-1}(\omega_X)_0$에 추가로 나타나는 $k$가 singular point가 만들어 내는 잉여 항이다. Smooth한 variety였다면 [정리 9](#thm9){: data-lid="c5l4d" }에 의해 $\omega_X$이 한 degree에 집중되었을 것이나, node에서는 두 degree에 퍼진다.

::: 참고 11
[예시 10](#ex10){: data-lid="79ktp" }이 보여 주는 현상은 특이공간의 cohomology theory를 다시 설계해야 할 필요를 시사한다. $\omega_X$가 shift된 상수 sheaf가 아니므로 $\mathbf{D}_X k_X = \omega_X \not\cong k_X[n]$이고, 따라서 [정리 9](#thm9){: data-lid="dtghp" }의 유도를 쓸 수 없고, 통상적 cohomology $H^\bullet(X)$은 Poincaré duality를 만족하지 않을 수 있다. 가령 두 개의 $\mathbb{P}^1$을 한 점에서 붙인 공간은 compact이지만 $H^0\cong k$이고 $H^2\cong k^2$이다. 이를 복구하려면 $k_X$를 대신할, 그 자체로 self-dual에 가까운 constructible complex를 찾아야 한다. 그러한 complex를 stratification에 적합한 <em-ko>중간</em-ko> 받음과 절단으로 구성하여 특이공간에서 Poincaré duality를 회복하는 것이 intersection cohomology와 그 sheaf 차원 정식화의 출발점이며, 이는 constructible complex의 추가 구조를 다룬 뒤에 본격적으로 전개된다.
:::

---

**참고문헌**

**[KS]** M. Kashiwara, P. Schapira, *Sheaves on manifolds*, Springer, 1990.  
**[Iv]** B. Iversen, *Cohomology of sheaves*, Springer, 1986.  
**[Dim]** A. Dimca, *Sheaves in topology*, Springer, 2004.  
**[Ver]** J.-L. Verdier, *Dualité dans la cohomologie des espaces localement compacts*, Séminaire Bourbaki, 1965–1966.
