---
title: "Chow group의 localization"
description: "Torus의 action을 갖는 scheme의 equivariant Chow group이 character들을 invert한 뒤 fixed locus의 것과 같아짐을 증명한다. 임의의 표수에서 fixed locus의 smoothness를 보이고, Euler class가 어떤 ring에서 가역인지를 밝힌 뒤 Bott residue formula를 얻는다."
excerpt: "Fixed locus, equivariant Chow group의 localization 정리, Bott residue formula"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/equivariant_localization
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 33

published: false
---

[\[토릭 기하학\] §Atiyah–Bott localization 정리, ⁋정리 7](/ko/math/toric_geometry/atiyah_bott_localization#thm7){: data-lid="nnpo9" }에서 우리는 compact manifold 위의 torus action에 대하여, equivariant cohomology가 localization 후에 fixed locus의 것과 같아짐을 보았다. 그 증명은 invariant metric과 slice theorem, tubular neighborhood, 그리고 pair의 long exact sequence를 사용한다. Chow group에는 이들에 해당하는 것이 없다. Base field의 표수는 $0$이 아닐 수 있고, localization sequence는 왼쪽으로 이어지지 않는다. 대신 Chow group은 singular scheme에서도 pushforward를 가지므로, 정리는 $X$가 singular일 때에도 의미를 갖는다. 

이 글에서는 이러한 차이가 나타나는 부분을 증명한다. 즉 fixed locus의 smoothness를 임의의 표수에서 대수적으로 보이고, torsion 보조정리와 localization 정리를 정수계수에서 출발하여 증명한다. 이들로부터 적분 공식을 얻는 과정은 cohomology의 경우와 같다. 

$T$를 torus, $R_T=A_T^\ast(\pt)=\Sym(X^\ast(T))$라 하고, character $\rchi$와 $c_1^T(\mathbb{K}_\rchi)\in R_T$를 같은 기호로 적는다. ([§Equivariant Chow group, ⁋명제 9](/ko/math/intersection_theory/equivariant_chow_groups#prop9){: data-lid="nqjvy" }) $T$는 special이므로 모든 $T$-scheme $X$에 대하여 $A_\ast^T(X)$가 정의된다. 

## Fixed locus

Torus의 action을 국소적으로 살펴보려면 $T$-invariant affine open subset이 충분히 있어야 한다. 

::: 보조정리 1
$W$를 $T$의 representation, $X$를 $\mathbb{P}(W)$의 $T$-invariant locally closed subscheme이라 하자. 그럼 $X$의 모든 closed point는 $T$-invariant affine open neighborhood를 갖는다. 
:::
::: 증명
$X$의 closure를 $\overline{X}$라 하고 $Z=\overline{X}\setminus X$라 하자. $Z$의 homogeneous ideal은 $T$-invariant이므로 homogeneous weight vector들로 생성된다. 따라서 $x\in X$에 대하여, $Z$ 위에서 $0$이고 $x$에서 $0$이 아닌 양의 degree의 homogeneous weight vector $f$가 존재한다. $f\neq0$으로 정의되는 $\overline{X}$의 open subset은 $X$에 포함되고, $T$-invariant affine이며 $x$를 포함한다. 
:::

Normal variety에서는 projective embedding이 없더라도 Sumihiro의 정리에 의하여 같은 결론이 성립한다. 반면 nodal cubic curve에는 smooth locus $\mathbb{G}_m$ 위의 multiplication을 확장한 $\mathbb{G}_m$-action이 있고, node의 invariant open neighborhood는 곡선 전체뿐이므로 이 경우 affine neighborhood를 택할 수 없다. 앞으로 $T$-scheme은 모두 smooth $T$-variety $M$의 $T$-invariant closed subscheme이고, $M$의 모든 closed point가 $T$-invariant affine open neighborhood를 갖는다고 가정한다. $X$도 같은 성질을 물려받는다. [보조정리 1](#lem1){: data-lid="oz87z" }의 $X$는 $\mathbb{P}(W)\setminus Z$의 closed subscheme이므로 이 가정을 만족하고, smooth $T$-variety는 $M=X$로 두면 된다. 

$X=\Spec B$가 affine이면 $B$는 weight space $B_\rchi$들의 direct sum이다. ([\[대수다양체\] §대수적 군, ⁋명제 20](/ko/math/algebraic_varieties/algebraic_groups#prop20){: data-lid="1k1i5" }) 이 명제는 reduced인 경우에 대한 것이지만, $B$는 $M$의 $T$-invariant affine open subset의 coordinate ring을 $T$-invariant ideal로 나눈 것이므로 $X$가 reduced가 아니어도 성립한다. $\rchi\neq0$인 모든 $B_\rchi$로 생성되는 ideal이 정의하는 closed subscheme을 $X^T$라 하자. $T$가 trivial하게 작용하는 scheme $Y$에서의 morphism $Y\rightarrow X$가 $T$-equivariant인 것은 이것이 $X^T$를 지나는 것과 동치이다. 이 성질은 $X^T$를 결정하므로, 일반적인 $X$에서도 invariant affine open subset들 위의 fixed locus를 붙여 *fixed locus* $X^T\subseteq X$를 얻는다. 특히 $X\subseteq M$에 대하여 $X^T=X\cap M^T$이고, $X^T$의 closed point들은 $X$의 fixed point들이다. 

::: 명제 2
$X$가 smooth variety이면 $X^T$는 smooth이고, $x\in X^T$에서 $T_x(X^T)=(T_xX)^T$이다. 따라서 $X^T$의 connected component $F$의 embedding은 regular embedding이고, normal bundle $N_F=N_{F/X}$에 나타나는 weight는 모두 $0$이 아니다. 
:::
::: 증명
$x$의 $T$-invariant affine open neighborhood를 $\Spec B$, $x$의 maximal ideal을 $\mathfrak{m}$이라 하자. $x$가 fixed point이므로 $\mathfrak{m}$은 $T$-invariant이고, $\mathfrak{m}/\mathfrak{m}^2$의 weight vector들로 이루어진 basis를 같은 weight를 갖는 $y_1,\ldots,y_n\in\mathfrak{m}$으로 lift할 수 있다. $y_1,\ldots,y_r$의 weight가 $0$이고 나머지의 weight는 $0$이 아니라고 하자. 

$A=B/(y_{r+1},\ldots,y_n)$이라 하고 $\mathfrak{n}$을 $\mathfrak{m}$의 image라 하자. $B_\mathfrak{m}$은 $y_1,\ldots,y_n$을 regular system of parameters로 갖는 regular local ring이므로 $A_\mathfrak{n}$은 $r$차원 regular local ring이다. $\mathfrak{n}/\mathfrak{n}^2$은 weight가 $0$인 $y_1,\ldots,y_r$의 image로 생성되고, $\mathfrak{n}^k/\mathfrak{n}^{k+1}$은 이들의 $k$차 monomial들로 생성되므로 $A/\mathfrak{n}^k$에는 weight $0$만이 나타난다. 따라서 $\rchi\neq0$이면 $A_\rchi$의 원소는 모든 $\mathfrak{n}^k$에 속하고, [\[가환대수학\] §부풀림 대수, ⁋따름정리 8](/ko/math/commutative_algebra/blowup_algebra#cor8){: data-lid="q6ilz" }에 의하여 $A_\mathfrak{n}$에서의 image가 $0$이다. 

$X^T$의 ideal은 $y_{r+1},\ldots,y_n$을 포함하고, 위의 결과에 의하여 $\mathfrak{m}$에서의 localization은 이들로 생성된다. 즉 $X^T$의 $x$에서의 local ring은 $A_\mathfrak{n}$이고, 그 cotangent space는 $\mathfrak{m}/\mathfrak{m}^2$의 weight $0$인 부분이다. 나머지 주장은 이로부터 얻어진다. 
:::

이 증명에서 쓰인 것은 torus의 representation이 임의의 표수에서 weight space들의 direct sum이라는 것뿐이다. Representation이 irreducible representation들의 direct sum으로 분해되지 않는 group의 경우 fixed locus는 smooth가 아닐 수 있다. 가령 $\mathbb{K}$의 표수가 $p>0$일 때 $\mathbb{Z}/p$가 $z\mapsto z+1$로 $\mathbb{P}^1$에 작용한다고 하자. $\infty$의 근방에서 $s=1/z$는 $s/(1+s)$로 옮겨지고, 이 둘의 차이는 $s^2$에 unit을 곱한 것이다. 따라서 scheme으로서의 fixed locus는 $\infty$에서 $s^2=0$으로 정의되고 reduced가 아니다. 

Fixed locus 위에서 $T$는 trivial하게 작용하므로, [§Equivariant Chow group, ⁋명제 9](/ko/math/intersection_theory/equivariant_chow_groups#prop9){: data-lid="jw4gl" }에 의하여 $A_\ast^T(X^T)=A_\ast(X^T)\otimes R_T$이다. 

## Localization 정리

$0$이 아닌 character들이 생성하는 multiplicative subset을 $S\subseteq R_T$라 하자. $R_T$는 integral domain이므로 $R_T\rightarrow S^{-1}R_T$는 injective이고, $S$의 원소들이 homogeneous이므로 $S^{-1}R_T$는 $\mathbb{Z}$-graded ring이다. $T$의 rank가 양수이면 $S^{-1}R_T$는 $\mathbb{Q}$를 포함한다. $\rchi\neq0$에 대하여 $m\rchi$와 $\rchi$가 모두 $S$의 원소이므로 $m=(m\rchi)/\rchi$는 unit이기 때문이다. 즉 이 localization에서 유리계수는 가정이 아니라 결과이다. 

::: 보조정리 3
$X^T=\emptyset$이면 $s\cdot A_\ast^T(X)=0$인 $s\in S$가 존재한다. 
:::
::: 증명
$X$에 대한 Noetherian induction을 사용한다. $X=\emptyset$이면 자명하므로 $x\in X$를 closed point, $\Spec B$를 $x$의 $T$-invariant affine open neighborhood라 하자. $x$는 fixed point가 아니므로 $\rchi\neq0$인 어떤 $f\in B_\rchi$가 $x$에서 $0$이 아니다. $\Omega=\Spec B_f$라 하면 이는 $X$의 $T$-invariant open subset이다. $f(\lambda y)=\rchi(\lambda)^{-1}f(y)$이므로 $f$는 $\Omega$ 위의 equivariant line bundle $\mathbb{K}_{-\rchi}$의 어디에서도 $0$이 되지 않는 $T$-invariant section이고, 이는 $\Omega_T$ 위의 line bundle의 어디에서도 $0$이 되지 않는 section으로 내려간다. 따라서 [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="in6yh" }에 의하여 $\rchi\cdot A_\ast^T(\Omega)=0$이다. 

$Z=X\setminus\Omega$라 하고 $j:Z\rightarrow X$를 embedding이라 하면 $Z^T=\emptyset$이므로 귀납적 가정에 의하여 $s'\cdot A_\ast^T(Z)=0$인 $s'\in S$가 존재한다. $\alpha\in A_\ast^T(X)$에 대하여 $\rchi\alpha$의 $\Omega$로의 restriction은 $0$이므로 어떤 $\beta\in A_\ast^T(Z)$에 대하여 $\rchi\alpha=j_\ast\beta$이고, 따라서 $s'\rchi\alpha=j_\ast(s'\beta)=0$이다. 
:::

[\[토릭 기하학\] §Atiyah–Bott localization 정리, ⁋보조정리 6](/ko/math/toric_geometry/atiyah_bott_localization#lem6){: data-lid="7s6te" }에서는 stabilizer의 classifying space의 cohomology를 $\mathbb{Q}$계수로 계산하였다. 이는 finite stabilizer가 주는 torsion을 없애기 위한 것이었다. 여기서는 그 torsion도 character $\rchi$에 의하여 $0$이 된다. 가령 $\mathbb{G}_m$이 자신에 weight $a\neq0$으로 작용하면 $A_{\mathbb{G}_m}^\ast(\mathbb{G}_m)=\mathbb{Z}[t]/(at)$이고 ([§Equivariant Chow group, ⁋예시 11](/ko/math/intersection_theory/equivariant_chow_groups#ex11){: data-lid="90a8u" }), $\lvert a\rvert\geq2$이면 $t$로는 $0$이 되지 않지만 $at$로는 $0$이 된다. 

다음으로 fixed locus의 normal bundle의 Euler class를 보자. Rank $d$ equivariant vector bundle $\mathcal{E}$에 대하여 $c_d^T(\mathcal{E})$를 $\mathcal{E}$의 *equivariant Euler class*라 부른다. 

::: 명제 4
$F$를 $T$가 trivial하게 작용하는 connected scheme, $\mathcal{E}$를 $F$ 위의 rank $d$ $T$-equivariant vector bundle이라 하자. $\mathcal{E}$의 weight가 모두 $0$이 아니면, $c_d^T(\mathcal{E})\cap-$는 $S^{-1}A_\ast^T(F)=A_\ast(F)\otimes S^{-1}R_T$의 automorphism이다. 
:::
::: 증명
$T$가 $F$ 위에 trivial하게 작용하므로 $\mathcal{E}=\bigoplus_\rchi\mathcal{E}_\rchi$이고, $\mathcal{E}_\rchi$는 trivial action을 갖는 vector bundle $\mathcal{E}'_\rchi$에 대하여 $\mathcal{E}'_\rchi\otimes\mathbb{K}_\rchi$이다. $r_\rchi=\rank\mathcal{E}_\rchi$라 하면 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="ifkmj" }에 의하여 

$$c_d^T(\mathcal{E})=\prod_\rchi\Bigl(\sum_{l=0}^{r_\rchi}c_l(\mathcal{E}'_\rchi)\rchi^{r_\rchi-l}\Bigr)$$

이다. 이를 전개하면 $c_d^T(\mathcal{E})=s(1+\nu)$이고, 여기서 $s=\prod_\rchi\rchi^{r_\rchi}\in S$이며 $\nu$는 $S^{-1}R_T$를 계수로 갖는 양의 degree의 Chern class들의 polynomial이다. $\nu$는 $A_k(F)\otimes S^{-1}R_T$를 $k'<k$인 $A_{k'}(F)\otimes S^{-1}R_T$들의 합으로 옮기므로 nilpotent이고, $1+\nu$는 $\sum_m(-\nu)^m$을 inverse로 갖는다. 
:::

$F$가 smooth이거나 complete일 필요는 없다. 가역성이 성립하는 곳은 $A_\ast^T(F)$가 아니라 나타나는 weight들을 invert한 localization이고, 이를 위해 $\operatorname{Frac}(R_T)$까지 갈 필요는 없다. $S^{-1}R_T$는 grading을 유지하므로 뒤에서 degree $0$인 부분을 말할 수 있다. 

::: 정리 5 (Localization)
$X$를 smooth $T$-variety $M$의 $T$-invariant closed subscheme이라 하고, $i:X^T\rightarrow X$를 embedding이라 하자. 그럼 

$$i_\ast:S^{-1}A_\ast^T(X^T)\rightarrow S^{-1}A_\ast^T(X)$$

는 isomorphism이다. 
:::
::: 증명
$S^{-1}$은 exact functor이므로 localization sequence $A_\ast^T(X^T)\rightarrow A_\ast^T(X)\rightarrow A_\ast^T(X\setminus X^T)\rightarrow0$과 [보조정리 3](#lem3){: data-lid="0pkfc" }에 의하여 $i_\ast$는 surjective이다. 

$M^T$의 connected component $F$에 대하여 $i_F:F\rightarrow M$을 embedding, $d_F$를 그 codimension이라 하고 $X_F=X\cap F$라 하자. [명제 2](#prop2){: data-lid="zgzgh" }에 의하여 $i_F$는 regular embedding이므로 $X\rightarrow M$에 대한 refined Gysin homomorphism 

$$i_F^!:A_\ast^T(X)\rightarrow A_{\ast-d_F}^T(X_F)$$

이 정의되고, 이는 $R_T$-linear이다. $X^T$는 $X_F$들의 disjoint union이다. $\beta=\sum_F\beta_F$, $\beta_F\in A_\ast^T(X_F)$에 대하여 $i_F^!i_\ast\beta$를 계산하자. $i_F^!$은 proper pushforward와 교환하고 $F'\neq F$이면 $X_{F'}\cap F=\emptyset$이므로 $\beta_{F'}$의 기여는 $0$이다. $X_F\times_MF=X_F$이므로 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="6vdod" }의 둘째 결과에 의하여 

$$i_F^!i_\ast\beta=c_{d_F}^T(N_{F/M}\vert_{X_F})\cap\beta_F\tag{1}$$

이다. $N_{F/M}$의 weight는 모두 $0$이 아니므로, [명제 4](#prop4){: data-lid="57v83" }를 $X_F$의 각 connected component에 적용하면 $S^{-1}A_\ast^T(X_F)$에서 우변은 $\beta_F$를 결정한다. 따라서 $i_\ast\beta=0$이면 $\beta=0$이다. 
:::

Localization sequence가 왼쪽으로 이어지지 않으므로 $X\setminus X^T$의 torsion만으로는 injectivity를 얻을 수 없다. Edidin과 Graham은 higher Chow group으로 sequence를 연장하여 이를 증명하였고, 그 증명은 ambient space $M$을 필요로 하지 않는다. 위의 증명은 $M$이 있는 경우에 이를 self-intersection으로 대신한 것이고, 동시에 $i_\ast$의 inverse를 준다. 

::: 따름정리 6
[정리 5](#thm5){: data-lid="61kti" }의 상황에서, $\alpha\in S^{-1}A_\ast^T(X)$에 대하여 

$$\alpha=\sum_Fi_\ast\Bigl(c_{d_F}^T(N_{F/M}\vert_{X_F})^{-1}\cap i_F^!\alpha\Bigr)$$

이다. 여기서 $F$는 $M^T$의 모든 connected component에 걸쳐 움직인다. 특히 $X$가 smooth variety이면 $X^T$의 connected component $F$에 대하여 $\alpha=\sum_Fi_{F\ast}\bigl(c_{d_F}^T(N_F)^{-1}\cap i_F^!\alpha\bigr)$이다. 
:::
::: 증명
[정리 5](#thm5){: data-lid="q3z5d" }에 의하여 $\alpha=i_\ast\beta$로 쓰고 식 (1)을 적용하면 된다. 둘째 식은 $M=X$인 경우이다. 
:::

$S$ 전체를 invert할 필요가 있는지는 action에 달려 있다. 

::: 예시 7
$T$가 $\mathbb{P}^1=\mathbb{P}(\mathbb{K}_{\rchi_0}\oplus\mathbb{K}_{\rchi_1})$에 작용하고 $\rchi_0\neq\rchi_1$이라 하자. $j$번째 homogeneous coordinate $\x_j$는 $\mathcal{O}(1)\otimes\mathbb{K}_{\rchi_j}$의 $T$-invariant section이므로 그 zero scheme의 class는 $\zeta+\rchi_j$이고, 두 fixed point $p_0=[1:0]$, $p_1=[0:1]$의 class는 

$$[p_0]_T=\zeta+\rchi_1,\qquad[p_1]_T=\zeta+\rchi_0$$

이다. $A_\ast^T(\mathbb{P}^1)$은 $1,\zeta$를 basis로 갖는 free $R_T$-module이므로 $i_\ast$는 injective이고, 그 cokernel은 $R_T/(\rchi_1-\rchi_0)$이다. 따라서 $\rchi_1-\rchi_0$ 하나만 invert하면 $i_\ast$는 isomorphism이 된다. $\rchi_1-\rchi_0$이 더 작은 character의 배수가 아니면 정수를 invert할 필요도 없고, 가령 $T=\mathbb{G}_m$이고 $\rchi_1-\rchi_0=2t$이면 $t$와 함께 $2$도 invert해야 한다. 
:::

[보조정리 3](#lem3){: data-lid="y4y8g" }의 증명에서 쓰인 character들과 $N_{F/M}$의 weight들은 유한 개이므로, 일반적으로도 주어진 $X$에 대해서는 유한 개의 character만 invert하면 충분하다. Edidin과 Graham은 처음부터 $\mathbb{Q}$계수를 사용하고 양의 degree의 homogeneous element를 모두 invert하였다. $\mathbb{Q}$계수가 실제로 필요한 것은 torus가 아닌 group의 경우이다. Connected reductive group $G$의 maximal torus $T$와 Weyl group $W$에 대하여 $A_\ast^G(X)_\mathbb{Q}\cong(A_\ast^T(X)_\mathbb{Q})^W$이지만, 정수계수에서는 이것이 일반적으로 성립하지 않는다. 

## Bott residue formula

$X$를 $n$차원 complete smooth $T$-variety라 하고 $\pi:X\rightarrow\pt$라 하자. $X^T$의 connected component $F$도 complete이므로 $\pi_F:F\rightarrow\pt$에 대하여 $R_T$-linear homomorphism $\pi_\ast:A_\ast^T(X)\rightarrow R_T$와 $\pi_{F\ast}:A_\ast^T(F)\rightarrow R_T$가 정의되고, 이들은 $S^{-1}$ 위로 확장된다. $A_\ast^T(F)=A_\ast(F)\otimes R_T$에서 $\pi_{F\ast}(\alpha\otimes f)=\deg(\alpha)f$이다. [따름정리 6](#cor6){: data-lid="jb0gl" }에 $\pi_\ast$를 취하면 $\pi\circ i_F=\pi_F$이므로 $\alpha\in A_\ast^T(X)$에 대하여 

$$\pi_\ast\alpha=\sum_F\pi_{F\ast}\bigl(c_{d_F}^T(N_F)^{-1}\cap i_F^!\alpha\bigr)\in S^{-1}R_T\tag{2}$$

를 얻는다. 이는 [\[토릭 기하학\] §Atiyah–Bott localization 정리, ⁋정리 8](/ko/math/toric_geometry/atiyah_bott_localization#thm8){: data-lid="3mq3u" }에 대응하는 식이다. 좌변이 $R_T$에 속하므로 우변의 합도 그러하다. 이제 보통의 degree를 계산하기 위해 이를 다음과 같이 적용한다. 

::: 정리 8 (Bott residue formula)
$\mathcal{E}_1,\ldots,\mathcal{E}_m$을 $n$차원 complete smooth $T$-variety $X$ 위의 $T$-equivariant vector bundle들, $P$를 이들의 Chern class에 대한 정수계수 polynomial로, $c_l(\mathcal{E}_j)$의 degree를 $l$로 둘 때 degree $n$의 homogeneous polynomial이라 하자. $P(\mathcal{E})$와 $P^T(\mathcal{E})$를 각각 $c_l(\mathcal{E}_j)$와 $c_l^T(\mathcal{E}_j)$를 대입한 것이라 하면 

$$\deg\bigl(P(\mathcal{E})\cap[X]\bigr)=\sum_F\pi_{F\ast}\Bigl(\frac{P^T(\mathcal{E}\vert_F)}{c_{d_F}^T(N_F)}\cap[F]_T\Bigr)$$

이다. 우변의 각 항은 $S^{-1}R_T$의 degree $0$인 원소이고, 이들의 합은 정수이다. 
:::
::: 증명
$\alpha=P^T(\mathcal{E})\cap[X]_T\in A_0^T(X)$라 하자. Action을 잊는 homomorphism $\varrho$에 대하여 [§Equivariant Chow group, ⁋명제 8](/ko/math/intersection_theory/equivariant_chow_groups#prop8){: data-lid="y2ucd" }에 의하면 $\varrho(\alpha)=P(\mathcal{E})\cap[X]$이고, $\varrho$는 $\pi_\ast$와 교환하며 $A_0^T(\pt)=\mathbb{Z}$ 위에서 identity이다. 따라서 $\pi_\ast\alpha=\deg(P(\mathcal{E})\cap[X])$이다. $i_F^!$은 Chern class와 교환하고 $i_F^![X]_T=[F]_T$이므로 $i_F^!\alpha=P^T(\mathcal{E}\vert_F)\cap[F]_T$이고, 주장은 식 (2)이다. 
:::

Action을 잊는 homomorphism을 우변의 각 항에 따로 적용할 수는 없다. 각 항은 $R_T$의 원소가 아니기 때문이다. 좌변은 $\mathcal{E}_j$의 equivariant 구조에 의존하지 않으므로, $\mathcal{E}_j$에 character를 tensor하거나 $T$의 action을 바꾸어 계산하기 쉬운 것을 택할 수 있다. 

Fixed point가 isolated가 아닌 경우에는 $F$ 위의 degree를 계산해야 한다. 

::: 예시 9
$T=\mathbb{G}_m$이 $V=\mathbb{K}_0\oplus\mathbb{K}_0\oplus\mathbb{K}_t$에 작용한다고 하고 $\mathbb{P}^2=\mathbb{P}(V)$를 생각하자. Fixed locus는 직선 $L=\{\x_2=0\}$과 점 $p=[0:0:1]$이다. $L$의 hyperplane class를 $h$라 하면, $L$ 위에서 $\mathcal{O}(-1)$에는 $T$가 trivial하게 작용하므로 

$$N_L=\Hom(\mathcal{O}(-1),\mathbb{K}_t)=\mathcal{O}_L(1)\otimes\mathbb{K}_t,\qquad c_1^T(N_L)=h+t$$

이고, $T_p\mathbb{P}^2$의 weight는 $-t,-t$이다. $h^2=0$이므로 $(h+t)^{-1}=t^{-1}-t^{-2}h$이다. 

$\zeta=c_1^T(\mathcal{O}(1))$의 $L$과 $p$로의 restriction은 각각 $h$와 $-t$이므로 

$$\deg(\zeta^2)=\pi_{L\ast}\Bigl(\frac{h^2}{h+t}\Bigr)+\frac{(-t)^2}{t^2}=0+1=1$$

이다. 또 $c_1^T(T_{\mathbb{P}^2})$는 $L$에서 $2h+(h+t)=3h+t$, $p$에서 $-2t$이므로 

$$\deg\bigl(c_1(T_{\mathbb{P}^2})^2\bigr)=\pi_{L\ast}\bigl((t^2+6th)(t^{-1}-t^{-2}h)\bigr)+\frac{4t^2}{t^2}=5+4=9$$

이고, $c_2^T(T_{\mathbb{P}^2})$는 $L$에서 $2h(h+t)$이므로 $\deg c_2(T_{\mathbb{P}^2})=\pi_{L\ast}(2h)+1=3$이다. 
:::

Isolated fixed point의 경우에는 weight를 잘 선택하면 대부분의 항을 $0$으로 만들 수 있다. 

::: 예시 10
$T=\mathbb{G}_m$이 $V=\mathbb{K}^4$ 위에 서로 다른 weight $w_1t,w_2t,w_3t,w_4t$로 작용한다고 하고, $\Gr(2,4)$의 universal subbundle $\mathcal{S}$에 대하여 $c_4(\Sym^3\mathcal{S}^\vee)$의 degree를 계산하자. Fixed point는 $I=\{i,j\}$에 대응하는 coordinate subspace $E_I$이고, tangent space의 weight는 $a\in I$와 $b\notin I$에 대한 $(w_b-w_a)t$들이다. $E_I$에서 $\Sym^3\mathcal{S}^\vee$의 weight는 $0\leq l\leq3$에 대하여 $-(lw_i+(3-l)w_j)t$이므로 

$$\deg c_4(\Sym^3\mathcal{S}^\vee)=\sum_{I=\{i,j\}}\frac{\prod_{l=0}^3\bigl(lw_i+(3-l)w_j\bigr)}{\prod_{a\in I,b\notin I}(w_b-w_a)}$$

이다. $(w_1,w_2,w_3,w_4)=(0,1,-2,4)$로 두자. $0$을 포함하는 $I$에서는 $l=0$ 또는 $l=3$인 인수가 $0$이고, $\{1,-2\}$에서는 $2\cdot1+(-2)=0$, $\{-2,4\}$에서는 $2\cdot(-2)+4=0$이다. 남는 것은 weight $1,4$에 대응하는 fixed point 하나이고, 그 기여는 

$$\frac{3\cdot6\cdot9\cdot12}{(0-1)(-2-1)(0-4)(-2-4)}=\frac{1944}{72}=27$$

이다. [§Hypersurface 위의 직선, ⁋정리 6](/ko/math/intersection_theory/lines_on_hypersurfaces#thm6){: data-lid="hutjb" }에 의하여 이는 smooth cubic surface 위의 직선의 개수이다. 
:::

[정리 5](#thm5){: data-lid="apx0t" }는 singular $X$에 대해서도 성립하므로, $[X]_T$를 fixed point들의 기여로 나눌 수 있다. 이 때 singular point의 기여는 tangent weight의 곱의 역수가 아니다. 

::: 예시 11
$\rchi_0+\rchi_1=2\rchi_2$인 character $\rchi_0,\ldots,\rchi_3$이 서로 다르다고 하고 $M=\mathbb{P}(\bigoplus_j\mathbb{K}_{\rchi_j})=\mathbb{P}^3$ 안의 quadric cone $Q=\{\x_0\x_1=\x_2^2\}$을 생각하자. $\x_0\x_1-\x_2^2$은 $\mathcal{O}(2)\otimes\mathbb{K}_{2\rchi_2}$의 $T$-invariant section이므로 $A_T^1(\mathbb{P}^3)$에서 $[Q]_T=2\zeta+2\rchi_2$이다. $Q$의 fixed point는 $p_0,p_1$과 꼭짓점 $p_3$이고 $p_2\notin Q$이다. [따름정리 6](#cor6){: data-lid="yee88" }에 의하여 $S^{-1}A_\ast^T(Q)$에서 $[Q]_T=\sum_{i\in\{0,1,3\}}\beta_i[p_i]_T$이고, $\zeta\vert_{p_i}=-\rchi_i$이므로 

$$\beta_i=\frac{2\rchi_2-2\rchi_i}{\prod_{j\neq i}(\rchi_j-\rchi_i)}$$

이다. $\rchi_1-\rchi_0=2(\rchi_2-\rchi_0)$이므로 smooth point $p_0$에서는 

$$\beta_0=\frac{1}{(\rchi_2-\rchi_0)(\rchi_3-\rchi_0)}$$

이고, 이는 $T_{p_0}Q$의 weight들의 곱의 역수이다. $\beta_1$도 같은 꼴이다. 꼭짓점에서는 

$$\beta_3=\frac{2}{(\rchi_0-\rchi_3)(\rchi_1-\rchi_3)}$$

이다. 이들로부터 $\deg(c_1(\mathcal{O}(1))^2\cap[Q])=\sum_i\rchi_i^2\beta_i=2$를 얻는다. $\beta_3$의 분자 $2$는 다음과 같이 설명된다. $p_2\notin Q$이므로 $\x_2$를 잊는 projection은 $T$-equivariant finite morphism $Q\rightarrow\mathbb{P}^2$을 정의하고, 그 degree는 $2$이다. $\mathbb{P}^2$에서 $p_3$의 image의 tangent weight는 $\rchi_0-\rchi_3$과 $\rchi_1-\rchi_3$이고, 그 위의 fiber에는 $p_3$만이 있다. 
:::

---

**참고문헌**

**[EG]** D. Edidin and W. Graham, *Localization in equivariant intersection theory and the Bott residue formula*, American Journal of Mathematics 120 (1998).  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.
