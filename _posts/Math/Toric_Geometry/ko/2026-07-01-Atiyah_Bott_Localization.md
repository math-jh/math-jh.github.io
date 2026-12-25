---
title: "Atiyah–Bott localization 정리"
description: "Torus가 작용하는 콤팩트 다양체의 동변 코호몰로지가 고정점 자리로 국소화됨을 보이고, 동변 적분을 고정점 기여의 합으로 주는 Atiyah–Bott–Berline–Vergne 공식을 다룬다."
excerpt: "Torus 고정점을 통한 국소화와 ABBV integration formula"

categories: [Math / Toric Geometry]
permalink: /ko/math/toric_geometry/atiyah_bott_localization
sidebar: 
    nav: "toric_geometry-ko"

date: 2026-07-01
last_modified_at: 2026-07-01
weight: 11

published: false

---

앞 글에서 torus $T=(S^1)^n$이 작용하는 공간의 equivariant cohomology $H_T^\bullet(X)$이 항상 $H_T^\bullet(\mathrm{pt})=\mathbb{Q}[t_1,\ldots,t_n]$ 위의 algebra이며, 회전하는 $S^2$에서 fixed point로의 restriction이 그 원소를 결정하는 현상을 보았다. ([§동변 코호몰로지, ⁋예시 6](/ko/math/toric_geometry/equivariant_cohomology#ex6){: data-lid="5j2lb" }) 이 글의 목표는 이를 일반적인 정리로 만드는 것이다. 곧 $H_T^\bullet(\mathrm{pt})$의 $0$이 아닌 원소들을 모두 가역으로 만들면 (polynomial ring의 field of fractions로 넘어가면) $H_T^\bullet(X)$이 fixed locus $X^T$의 equivariant cohomology와 동형이 됨을 보인다. 이것이 Atiyah–Bott와 Berline–Vergne의 *localization theorem*이며, 그 즉각적 귀결로 compact manifold 위의 equivariant 적분이 fixed point 각각에서의 국소적 기여의 유한합으로 계산된다는 Atiyah–Bott–Berline–Vergne 공식을 얻는다.

이 글 전체에서 $T=(S^1)^n$은 $n$차원 torus, $M$은 $T$가 매끄럽게 작용하는 compact oriented smooth manifold이며, 계수는 $\mathbb{Q}$로 둔다. 그럼 $T$가 connected이므로 작용은 방향을 보존하고, base ring을

$$R:=H_T^\bullet(\mathrm{pt};\mathbb{Q})=\mathbb{Q}[t_1,\ldots,t_n],\qquad \lvert t_i\rvert=2$$

로 적는다. 이는 character lattice $\mathrm{Hom}(T,S^1)$의 symmetric algebra $\mathrm{Sym}_{\mathbb{Q}}\big(\mathrm{Hom}(T,S^1)\otimes\mathbb{Q}\big)$이고, 각 character $\chi\in\mathrm{Hom}(T,S^1)$은 degree $2$ 원소로서 $R$ 안에 놓인다. ([§동변 코호몰로지, ⁋명제 4](/ko/math/toric_geometry/equivariant_cohomology#prop4){: data-lid="rqmjl" }) $R$은 정역이므로 그 field of fractions $\mathrm{Frac}(R)=\mathbb{Q}(t_1,\ldots,t_n)$가 존재한다. 임의의 $R$-module $N$에 대하여 그 *localization*을

$$N_{\mathrm{loc}}:=N\otimes_R\mathrm{Frac}(R)$$

로 적기로 한다. $\mathrm{Frac}(R)$이 $R$ 위에서 flat이므로 $N\mapsto N_{\mathrm{loc}}$은 exact functor이고, $N$이 torsion $R$-module (모든 원소가 $0$이 아닌 $R$의 원소에 의해 소멸되는 module) 이면 $N_{\mathrm{loc}}=0$이다.

## 고정점 성분과 그 normal bundle

Localization 정리의 무대는 fixed locus $M^T=\{x\in M\mid g\cdot x=x\text{ for all }g\in T\}$이다. Torus 작용의 fixed locus는 부분다양체이며, 각 성분 주위에서 작용이 normal 방향으로 어떻게 보이는지가 정리의 핵심 데이터가 된다. 이를 적기 위해 $T$의 real representation $V$의 weight란 complex representation $V\otimes_{\mathbb{R}}\mathbb{C}$의 weight를 뜻하는 것으로 한다. ([\[리 이론\] §원환면의 작용, ⁋정의 4](/ko/math/lie_theory/torus_action#def4){: data-lid="gzbcs" }) 이들은 $\lambda$와 $-\lambda$의 쌍으로 나타나고, $V$가 $T$-불변 complex structure를 가지면 $V\otimes_{\mathbb{R}}\mathbb{C}\cong V\oplus\overline{V}$이므로 각 쌍 중 하나가 complex representation $V$의 weight이다. 특히 weight $0$이 나타나지 않는 것은 $V^T=0$인 것과 동치이다.

::: 명제 1
$T$가 compact smooth manifold $M$ 위에 매끄럽게 작용할 때, fixed locus $M^T$은 closed smooth 부분다양체이며 유한히 많은 connected component $F$의 disjoint union이다. 각 성분 $F$는 $T$-불변이고 그 위에서 $T$가 자명하게 작용한다. 더 나아가 $F$의 normal bundle $N_F=TM\vert_F/TF$은 fiber마다 $T$-작용을 가지며, 이 작용의 weight들은 모두 $0$이 아니다.
:::
::: 증명
$T$는 콤팩트이므로 $M$ 위에 $T$-불변 Riemann metric을 평균화로 만들 수 있고, 그에 대한 exponential map은 $T$-동변이다. 한 fixed point $x\in M^T$에서 $T$는 tangent space $T_xM$ 위에 선형으로 (isotropy representation으로) 작용하며, 이 선형표현의 weight $0$ 고유공간을 $(T_xM)^T$라 하면 $T$-동변 exponential map이 $(T_xM)^T$의 작은 근방을 $M^T$ 위로 보내는 chart를 준다. 따라서 $M^T$은 각 점 근방에서 $(T_xM)^T$로 모형화되는 smooth 부분다양체이고, $M$이 콤팩트이므로 성분의 수는 유한하다. 정의상 $M^T$의 모든 점이 고정되므로 각 성분 위에서 작용은 자명하다.

성분 $F$에서 $T_xM=T_xF\oplus(N_F)_x$로 분해할 때, $T_xF=(T_xM)^T$는 정확히 weight $0$ 부분이므로 그 보충 $(N_F)_x$ 위의 isotropy representation에는 weight $0$이 나타나지 않는다. 만일 normal 방향에 weight $0$ 성분이 있었다면 그 방향이 fixed locus를 키워 $F$의 차원과 모순이다. 

$F$의 근방에서의 작용도 $N_F$으로 나타난다. $T$-불변 metric에 대한 $TF$의 orthogonal complement를 $N_F$과 같은 것으로 보고, $x\in F$와 $v\in(N_F)_x$에 $\exp_x(v)$를 대응시키자. 이 함수의 zero section에서의 미분은 isomorphism $TF\oplus N_F\cong TM\vert_F$이고 $F$는 콤팩트이므로, 충분히 작은 $\epsilon>0$에 대하여 이 함수는 길이가 $\epsilon$보다 작은 벡터들의 disk bundle에서 $F$의 열린근방으로의 diffeomorphism이다. Exponential map이 $T$-동변이므로 이 diffeomorphism도 $T$-동변이고, 이를 $F$의 *동변 tubular neighborhood*라 부른다. 이 논증은 $F$ 대신 $M$의 임의의 콤팩트 $T$-불변 부분다양체를 두어도 그대로 성립한다.
:::

곧 fixed locus는 차원이 제각각일 수 있는 부분다양체들의 모임이며, 각 성분 $F$ 위에서는 $T$가 아무 일도 하지 않는 대신 그 normal 방향에 모든 비자명한 작용이 응축되어 있다. Isolated fixed point, 곧 $F=\{p\}$가 한 점인 경우에는 $N_F=T_pM$이 곧 tangent space 전체이고, 그 위의 isotropy representation의 weight $w_1(p),\ldots,w_m(p)\in\mathrm{Hom}(T,S^1)$ (여기서 $m=\dim_{\mathbb{C}}M$, 단 $M$이 almost complex manifold일 때) 들이 작용의 모든 국소 정보를 담는다. ([\[리 이론\] §원환면의 작용, ⁋정의 4](/ko/math/lie_theory/torus_action#def4){: data-lid="ow68l" }) 앞으로 이 weight들이 $R$의 일차식으로 분모에 등장한다.

## 동변 Euler class

명제 1의 normal bundle $N_F$은 $T$-동변 vector bundle이다. 우리는 그 *동변 Euler class*를 만들어, localization 정리에서 $F$로의 기여를 이 class로 나누는 형태로 기술할 것이다. 정의는 Borel construction을 통해 보통의 Euler class를 동변 판본으로 들어올리는 것이다. 우리는 이를 복소 $T$-동변 bundle에 한정해 정의하는데, $N_F$은 언제나 $T$-불변 complex structure를 가지므로 이것으로 충분하다.

실제로 $F$가 connected이므로 $N_F$의 fiber들은 $T$의 representation으로서 모두 isomorphic하고, 나타나는 유한 개의 weight $\lambda:\mathrm{Lie}(T)\rightarrow\mathbb{R}$는 모두 $0$이 아니다. 따라서 이들 모두에 대하여 $\lambda(X)\neq 0$인 $X\in\mathrm{Lie}(T)$가 존재한다. $X$가 $N_F$의 fiber에 주는 infinitesimal action을 $A$라 하면, $T$가 metric을 보존하므로 $A$는 skew-symmetric이고, $X$의 선택에 의하여 $A$의 kernel은 $0$이다. 그럼 $-A^2$은 positive definite이므로 $J=A(-A^2)^{-1/2}$로 두면 $J^2=-\id$이다. $T$가 abelian이므로 $A$는 $T$의 작용과 commute하고, 따라서 $J$도 그러하다. 이러한 $J$는 하나로 정해지지 않는다. 다만 $M$이 complex manifold이고 $T$가 holomorphic하게 작용하면 (예시의 $\mathbb{P}^n$, Grassmannian, smooth toric variety가 모두 그러하다) $N_F$은 $M$으로부터 complex structure를 물려받으며, 이 경우에는 항상 이를 사용한다.

::: 정의 2
$T$-공간 $Y$ 위의 복소 $T$-동변 vector bundle $E\rightarrow Y$에 대하여, Borel construction $E_T=ET\times_T E\rightarrow Y_T=ET\times_T Y$은 $Y_T$ 위의 보통의 복소 vector bundle이다. ([§동변 코호몰로지, ⁋정의 1](/ko/math/toric_geometry/equivariant_cohomology#def1){: data-lid="qiy2q" }) 그 보통의 Chern class와 top Chern class (= Euler class) 를 통해 $E$의 *equivariant Chern class<sub>동변 천 특성류</sub>*와 *equivariant Euler class<sub>동변 오일러 특성류</sub>*를

$$c_i^T(E):=c_i(E_T)\in H_T^{2i}(Y),\qquad e_T(E):=c_{\mathrm{rank}}^T(E)=e\big((E_T)_{\mathbb{R}}\big)\in H_T^{2\mathrm{rank}(E)}(Y)$$

로 정의한다. 여기서 우변의 보통 Chern class와 Euler class는 각각 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 6](/ko/math/algebraic_topology/characteristic_classes#def6){: data-lid="kscpq" }과 [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 3](/ko/math/algebraic_topology/characteristic_classes#def3){: data-lid="7st7d" }의 것이다.
:::

보통의 특성류가 만족하던 naturality와 Whitney 합 공식은 Borel construction이 함자적이므로 그대로 동변 판본으로 이어진다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 9](/ko/math/algebraic_topology/characteristic_classes#thm9){: data-lid="5l74p" }) 특히 $T$-동변 bundle의 직합에 대해 $e_T(E\oplus E')=e_T(E)e_T(E')$이다.

이 정의가 명제 1의 fixed component $F$ 위에서 어떻게 구체화되는지를 살피자. $F$ 위에서 $T$가 자명하게 작용하므로 $F_T=ET\times_T F=BT\times F$이고, 따라서

$$H_T^\bullet(F)=H^\bullet(BT\times F)=R\otimes_{\mathbb{Q}}H^\bullet(F;\mathbb{Q})$$

이다 (Künneth). $T$가 자명하게 작용하는 공간 위의 $T$-동변 복소 bundle $N_F$은 weight에 따라 고유 subbundle들로 분해된다. 곧 $N_F=\bigoplus_{\chi}(N_F)_\chi$이고 여기서 $T$는 $(N_F)_\chi$ 위에 character $\chi\in\mathrm{Hom}(T,S^1)$로 작용한다. 명제 1에 의해 나타나는 $\chi$는 모두 $0$이 아니다. 이제 $L_\chi=ET\times_T\mathbb{C}_\chi$라 하면 $(N_F)_\chi$의 Borel construction은 $BT\times F$ 위의 bundle

$$\pr_1^\ast L_\chi\otimes\pr_2^\ast(N_F)_\chi$$

이고, $c_1(L_\chi)=\chi$이다.

이들의 Chern class를 계산하기 위해 [\[대수적 위상수학\] §사영다발과 Leray–Hirsch 정리, ⁋정리 5](/ko/math/algebraic_topology/projective_bundles#thm5){: data-lid="47ch3" }를 각각의 $(N_F)_\chi$에 차례로 적용하면, $\rho^\ast:H^\bullet(F)\rightarrow H^\bullet(F')$이 단사이고 각 $\rho^\ast(N_F)_\chi$가 line bundle들의 합인 연속함수 $\rho:F'\rightarrow F$를 얻는다. 이 line bundle들의 first Chern class $x_{\chi,j}\in H^2(F')$을 $(N_F)_\chi$의 *Chern root*라 부른다. 이들은 일반적으로 $H^\bullet(F)$이 아닌 $H^\bullet(F')$의 원소이지만, 이들에 대한 $l$번째 elementary symmetric polynomial은 $c_l\big((N_F)_\chi\big)$의 image이므로 $H^\bullet(F)$에서 온다. Line bundle의 tensor product의 $c_1$은 $c_1$들의 합이므로 ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋예시 8](/ko/math/algebraic_topology/characteristic_classes#ex8){: data-lid="l6lwc" }) $F'$ 위로 당긴 $(N_F)_\chi$의 Borel construction의 Chern root는 $x_{\chi,j}+\chi$이고, 따라서 $R\otimes_{\mathbb{Q}}H^\bullet(F')$에서

$$e_T(N_F)=\prod_{\chi}\prod_{j}\big(x_{\chi,j}+\chi\big)$$

이다. $r_\chi=\mathrm{rank}(N_F)_\chi$라 하고 우변을 전개하면, $R\otimes_{\mathbb{Q}}H^\bullet(F)$에서의 식

$$e_T(N_F)=\prod_{\chi}\sum_{l=0}^{r_\chi}c_l\big((N_F)_\chi\big)\chi^{r_\chi-l}$$

을 얻는다. Isolated fixed point $F=\{p\}$에서는 $H^\bullet(F)=\mathbb{Q}$라 모든 $x_{\chi,j}=0$이고, weight를 $w_1,\ldots,w_m$으로 다시 적으면

$$e_T(N_p)=\prod_{j=1}^m w_j\in R$$

이라는 가장 단순한 형태가 된다. 곧 isolated fixed point에서 동변 Euler class는 isotropy weight들의 곱이다.

다음 명제가 localization에서 결정적이다. $e_T(N_F)$은 $F$ 위에서 일반적으로 $0$이 아닌 nilpotent 보정항을 갖지만, localize하면 가역이 된다.

::: 명제 3
명제 1의 fixed component $F$에 대하여, $e_T(N_F)$은 localize된 ring $H_T^\bullet(F)_{\mathrm{loc}}=H^\bullet(F)\otimes_{\mathbb{Q}}\mathrm{Frac}(R)$ 안에서 가역이다.
:::
::: 증명
위의 식에서 $l=0$인 항만을 곱한 것은 $s=\prod_\chi\chi^{r_\chi}\in R$이고, 나머지 항은 모두 $R\otimes H^{>0}(F)$에 속한다. 즉 $e_T(N_F)=s+\nu$, $\nu\in R\otimes H^{>0}(F)$이다. 나타나는 $\chi$가 모두 $0$이 아니고 $R$이 정역이므로 $s\neq 0$은 $\mathrm{Frac}(R)$에서 가역이다. 또 $F$가 compact manifold이므로 $H^k(F;\mathbb{Q})$는 $k>\dim F$이면 $0$이고, 따라서 $\nu$는 nilpotent이다. 그럼 $e_T(N_F)=s(1+s^{-1}\nu)$에서 $1+s^{-1}\nu$는 유한 geometric series $\sum_m(-s^{-1}\nu)^m$을 역으로 가지므로, $e_T(N_F)$은 $H^\bullet(F)\otimes\mathrm{Frac}(R)$에서 가역이다.
:::

Isolated fixed point에서는 $e_T(N_p)=\prod_j w_j$이 $R$의 $0$이 아닌 원소이므로, 보정항 없이 곧바로 $\mathrm{Frac}(R)$에서 가역이다. 일반적인 양의 차원 성분에서도 localization 후에는 분모에 둘 수 있는 양이 된다는 것이 이 명제의 내용이다.

## 동변 적분

Compact oriented manifold 위에서는 cohomology class를 fundamental class 위에서 평가하는 적분이 있다. ([\[대수적 위상수학\] §푸앵카레 쌍대성, ⁋정의 10](/ko/math/algebraic_topology/Poincare_duality#def10){: data-lid="d07qp" }) 동변 판본에서는 이것이 $R$에 값을 갖는 $R$-선형 사상이 되며, fiber를 따라 적분하는 Gysin morphism으로 실현된다.

::: 정의 4
$M$이 $\dim_{\mathbb{R}}M=d$인 compact oriented $T$-manifold라 하자. Borel construction $M_T=ET\times_TM\rightarrow BT$은 fiber $M$을 갖는 fiber bundle이고 ([§동변 코호몰로지, ⁋명제 2](/ko/math/toric_geometry/equivariant_cohomology#prop2){: data-lid="yt1nh" }) $BT=(\mathbb{CP}^\infty)^n$은 simply connected이므로, [\[대수적 위상수학\] §호모토피의 계산, ⁋정리 15](/ko/math/algebraic_topology/fibrations#thm15){: data-lid="u38z5" }의 spectral sequence

$$E_2^{p,q}=H^p\big(BT;H^q(M)\big)\Rightarrow H^{p+q}(M_T)$$

를 얻는다. $q>d$이면 $H^q(M)=0$이므로 $E_\infty^{k-d,d}$은 $H^k(M_T)$의 quotient이고, 동시에 $E_2^{k-d,d}$의 부분공간이다. 이제 합성

$$\int_M:H_T^k(M)=H^k(M_T)\rightarrow E_\infty^{k-d,d}\hookrightarrow H^{k-d}\big(BT;H^d(M)\big)\rightarrow H^{k-d}(BT)=R^{k-d}$$

을 $M$ 위의 *equivariant integration<sub>동변 적분</sub>* 또는 $M\rightarrow\mathrm{pt}$의 pushforward $\pi_\ast$라 부른다. 여기서 마지막 morphism은 fundamental class $[M]$ 위에서의 평가 $H^d(M)\rightarrow\mathbb{Q}$가 유도하는 것이다. 

또, $j:F\hookrightarrow M$이 closed $T$-부분다양체의 포함이고 그 normal bundle $N_F$이 oriented이며 $c=\mathrm{codim}F$라 하자. 동변 tubular neighborhood를 통한 excision과 Thom isomorphism을 합성한

$$j_\ast:H_T^\bullet(F)\cong H_T^{\bullet+c}(N_F,N_F\setminus F)\cong H_T^{\bullet+c}(M,M\setminus F)\rightarrow H_T^{\bullet+c}(M)$$

을 $j$의 동변 Gysin pushforward라 부른다. 여기서 첫째 isomorphism은 projection $p:N_F\rightarrow F$와 $(N_F)_T\rightarrow F_T$의 Thom class $u$에 대하여 $\beta\mapsto p^\ast\beta\smile u$이다.
:::

위의 spectral sequence는 $H^\bullet(BT)$의 원소를 곱하는 것과 호환되므로 $\int_M$은 $R$-선형이며 degree를 $d=\dim_{\mathbb{R}}M$만큼 낮춘다. $k=d$인 경우 $H_T^d(M)\rightarrow E_\infty^{0,d}\hookrightarrow H^d(M)$은 fiber로의 restriction이다. 따라서 Borel construction을 잊고 $t_i=0$으로 보내면 ([§동변 코호몰로지, ⁋정의 8](/ko/math/toric_geometry/equivariant_cohomology#def8){: data-lid="ebzys" }의 augmentation) 보통의 적분 $H^\bullet(M)\rightarrow\mathbb{Q}$, 곧 fundamental class 위에서의 평가로 환원된다. 특히 $T$가 $F$ 위에 자명하게 작용하면 $b\in H^k(F)$에 대하여 $\int_Fb\in R^{k-\dim F}$은 $k<\dim F$일 때 $0$이고 $k=\dim F$일 때 보통의 적분이므로, $\int_F:R\otimes H^\bullet(F)\rightarrow R$은 보통의 적분을 $R$-선형으로 확장한 것이다.

이 값들은 방향에 의존하므로 앞으로 쓸 규약을 정해 둔다. Fixed component $F$의 normal bundle $N_F$에는 $T$-불변 complex structure를 하나 택하여 이것이 주는 방향을 준다. $M$과 $N_F$이 oriented이므로, $TM\vert_F=TF\oplus N_F$이 oriented bundle의 등식이 되도록 하는 $F$의 방향이 유일하게 존재한다. $N_F$의 rank는 짝수이므로 두 성분의 순서는 상관이 없다. 앞으로 $\int_F$는 $F$의 이 방향에 대한 것이다. $F=\{p\}$이 한 점이면 방향은 부호 $\varepsilon_p=\pm 1$이고 $\int_p\beta=\varepsilon_p\beta$이며, $\varepsilon_p=1$인 것은 $N_p=T_pM$의 complex structure가 주는 방향이 $M$의 방향과 같은 것과 동치이다.

이 적분이 fixed component로 어떻게 분해되는지를 지배하는 것이 다음의 세 항등식이다.

::: 명제 5
$j_F:F\hookrightarrow M$을 fixed component의 포함, $\pi_M:M\rightarrow\mathrm{pt}$, $\pi_F:F\rightarrow\mathrm{pt}$을 상수사상이라 하고, $N_F$에 $T$-불변 complex structure를, $F$에 $TM\vert_F=TF\oplus N_F$이 oriented bundle의 등식이 되도록 하는 방향을 주자. 그럼 다음이 성립한다.

1. (자기교차 공식) 모든 $\beta\in H_T^\bullet(F)$에 대하여 $j_F^\ast j_{F\ast}\beta=e_T(N_F)\smile\beta$이다.
2. (직교성) 서로 다른 성분 $F\neq G$에 대하여 $j_F^\ast j_{G\ast}=0$이다.
3. (함자성) $\pi_{M\ast}\circ j_{F\ast}=\pi_{F\ast}$, 곧 $\int_M j_{F\ast}\beta=\int_F\beta$이다.
:::
::: 증명
(1) $j_F^\ast j_{F\ast}\beta$는 $p^\ast\beta\smile u$의 $H_T^\bullet(N_F)$에서의 image를 zero section으로 제한한 것이다. $p^\ast\beta$의 제한은 $\beta$이고, Thom class $u$의 제한은 정의에 의하여 $(N_F)_T$의 Euler class $e_T(N_F)$이다. ([\[대수적 위상수학\] §벡터다발의 특성류, ⁋정리 2](/ko/math/algebraic_topology/characteristic_classes#thm2){: data-lid="6x921" }, [\[대수적 위상수학\] §벡터다발의 특성류, ⁋정의 3](/ko/math/algebraic_topology/characteristic_classes#def3){: data-lid="mglhl" }) $u$의 degree가 짝수이므로 곱의 순서는 상관이 없고, $j_F^\ast j_{F\ast}\beta=e_T(N_F)\smile\beta$를 얻는다.

(2) $j_{G\ast}\beta$는 $H_T^\bullet(M,M\setminus G)$의 원소의 image이므로 $M\setminus G$로 제한하면 $0$이다. $F\subseteq M\setminus G$이므로 $j_F^\ast j_{G\ast}\beta=0$이다.

(3) 양변은 $\beta$에 대하여 $R$-선형이고 $H_T^\bullet(F)=R\otimes H^\bullet(F)$이므로, $b\in H^k(F)$에 대하여 $\beta=1\otimes b$인 경우만 보이면 된다. 이 때 양변은 $R^{k-\dim F}$의 원소이고 $k\leq\dim F$이므로, $k<\dim F$이면 모두 $0$이다. $k=\dim F$이면 양변은 $R^0=\mathbb{Q}$의 원소이므로, 위에서 본 것과 같이 $BT$의 한 점 위의 fiber로 제한한 뒤 보통의 적분을 취하여 계산할 수 있다. 동변 Thom class를 fiber로 제한한 것은 $N_F$의 보통의 Thom class이므로, 보통의 cohomology에서 $\int_Mj_{F\ast}b=\int_Fb$임을 보이면 충분하다.

$F$는 connected이고 콤팩트이므로 한 점 $x\in F$에 대하여 $H^{\dim F}(F,F\setminus\{x\})\rightarrow H^{\dim F}(F)$는 isomorphism이고, $b$는 $x$에서의 $F$의 방향이 주는 generator의 $\int_Fb$배의 image이다. 여기에 $u$를 곱하면 $H^d(N_F,N_F\setminus\{x\})\cong H^d(M,M\setminus\{x\})$의 원소를 얻는데, $u$를 $(N_F)_x$로 제한한 것은 $N_F$의 방향이 주는 generator이고 $T_xM=T_xF\oplus(N_F)_x$의 방향은 두 방향을 합한 것이므로, 이 원소는 $x$에서의 $M$의 방향이 주는 generator의 $\int_Fb$배이다. 이 generator의 $H^d(M)$에서의 image를 $[M]$ 위에서 평가한 값은 $1$이므로 $\int_Mj_{F\ast}b=\int_Fb$이다.
:::

(1)은 보통의 위상수학에서 부분다양체의 자기교차가 그 normal bundle의 Euler class로 주어진다는 사실의 동변 판본이며, (3)은 $F$ 위의 적분을 $M$ 위의 적분으로 바꾸어 계산할 수 있음을 뜻한다. 세 항등식을 합치면, $M$ 전체에서의 적분을 fixed component들로 쪼개 읽는 길이 열린다.

## 국소화 정리

이제 핵심 보조정리로 넘어간다. Fixed locus를 제거한 열린집합 위에서는 작용이 어디서도 자명하지 않으므로, 그 equivariant cohomology가 $R$ 위에서 torsion이 된다. 이것이 localization의 대수적 원천이다.

::: 보조정리 6
$U=M\setminus M^T$이라 하면 $H_T^\bullet(U)$은 torsion $R$-module이다. 같은 결론이 pair의 상대 cohomology $H_T^\bullet(M,M^T)$에도 성립한다.
:::
::: 증명
$U$의 한 점 $x$를 보자. $x$는 fixed point가 아니므로 그 stabilizer $T_x=\{g\in T\mid g\cdot x=x\}$은 $T$의 진부분 closed subgroup이다. Orbit $T\cdot x\cong T/T_x$는 콤팩트 $T$-불변 부분다양체이므로 명제 1의 증명에서와 같이 동변 tubular neighborhood를 갖는다. $T$-불변 metric에 대한 $T_x(T\cdot x)$의 orthogonal complement의 충분히 작은 열린 원판을 $S_x$라 하면 (slice 정리), $(g,v)\mapsto g\cdot\exp_x(v)$는 $T\times_{T_x}S_x$에서 $x$의 $T$-불변 열린근방 $U_x$로의 diffeomorphism을 준다. $U$는 열린집합이므로 $S_x$를 줄여 $U_x\subseteq U$이도록 할 수 있다. $ET$는 contractible이고 $T_x$도 그 위에 free하게 작용하므로 $ET$를 $T_x$의 universal bundle로 쓸 수 있고, $ET\times_T(T\times_{T_x}S_x)=ET\times_{T_x}S_x$이므로

$$H_T^\bullet(U_x)=H_{T_x}^\bullet(S_x)$$

이다. 이 module 위의 $R=H_T^\bullet(\mathrm{pt})$-작용은 restriction map $R=H_T^\bullet(\mathrm{pt})\rightarrow H_{T_x}^\bullet(\mathrm{pt})$을 거친다. $T$가 connected이고 $T_x\neq T$이므로 $T_x$의 항등성분 $T_x^0$은 차원이 $n$보다 작은 torus이다. $T_x^0$은 divisible group이므로 $T_x\cong T_x^0\times\Gamma$이고 $\Gamma$는 finite group이다. $H^{>0}(B\Gamma;\mathbb{Q})=0$이므로 $\mathbb{Q}$-계수에서 $H_{T_x}^\bullet(\mathrm{pt};\mathbb{Q})=H^\bullet(BT_x^0;\mathbb{Q})=\mathrm{Sym}_{\mathbb{Q}}\big(\mathrm{Hom}(T_x^0,S^1)\otimes\mathbb{Q}\big)$이고, restriction map $\mathrm{Hom}(T,S^1)\otimes\mathbb{Q}\rightarrow\mathrm{Hom}(T_x^0,S^1)\otimes\mathbb{Q}$은 차원이 떨어지므로 kernel이 $0$이 아니다. 그 kernel의 $0$이 아닌 원소 $\chi_x\in R$을 고르면, $\chi_x$의 $H_T^2(U_x)$에서의 image는 $0$이다.

이제 $U_{x_1},\ldots,U_{x_r}$이 이러한 열린집합들이고 $V=U_{x_1}\cup\cdots\cup U_{x_r}$이라 하자. $\chi_{x_i}$의 $H_T^2(V)$에서의 image는 $U_{x_i}$로 제한하면 $0$이므로 $H_T^2(V,U_{x_i})$의 원소의 image이다. 이들의 cup product는 $H_T^{2r}(V,U_{x_1}\cup\cdots\cup U_{x_r})=H_T^{2r}(V,V)=0$에 속하므로, $\chi=\chi_{x_1}\cdots\chi_{x_r}\in R$의 $H_T^\bullet(V)$에서의 image는 $0$이다. $R$이 정역이므로 $\chi\neq 0$이다. 만일 $K\subseteq V$가 $T$-불변 부분공간이면 $\chi$의 $H_T^\bullet(K)$에서의 image도 $0$이고, $T$-불변인 $L\subseteq K$에 대하여 $H_T^\bullet(K,L)$은 $H_T^\bullet(K)$-module이므로 $\chi$는 $H_T^\bullet(K)$와 $H_T^\bullet(K,L)$을 모두 소멸시킨다.

$M^T$의 각 성분의 동변 tubular neighborhood들을 서로소가 되도록 충분히 작게 잡고, 그 안에서 반지름을 줄인 열린 disk bundle들의 합집합을 $W$라 하자. $K=M\setminus W$는 $U$에 포함되는 콤팩트 $T$-불변 집합이므로, 위의 $U_x$ 유한 개로 덮을 수 있고 이로부터 $K$에 대한 $\chi$를 얻는다. $\overline{W}\setminus M^T$은 fiber의 반지름 방향을 따라 $\partial W$ 위로 동변 deformation retract하므로 $U$는 $K$ 위로 동변 deformation retract한다. 따라서 $H_T^\bullet(U)\cong H_T^\bullet(K)$이고, 이는 $\chi$에 의해 소멸된다.

마지막으로 $\overline{W}$는 $M^T$ 위로 동변 deformation retract하므로 $H_T^\bullet(M,M^T)\cong H_T^\bullet(M,\overline{W})$이다. $W$보다 반지름이 작은 열린 disk bundle들의 합집합 $W'$에 대하여 $\overline{W'}\subseteq W$이므로, excision과 $\overline{W}\setminus W'$의 $\partial W$ 위로의 retraction에 의하여

$$H_T^\bullet(M,\overline{W})\cong H_T^\bullet(M\setminus W',\overline{W}\setminus W')\cong H_T^\bullet(K,\partial W)$$

이다. $\partial W\subseteq K$이므로 우변도 $\chi$에 의해 소멸되고, 따라서 $H_T^\bullet(M,M^T)$은 torsion이다.
:::

이 torsion 현상이 의미하는 바는 직관적으로 명료하다. $\mathrm{Spec}R$을 $\mathrm{Lie}(T)$ 위의 좌표공간으로 볼 때, equivariant cohomology는 그 위의 module로서 stabilizer들이 주는 linear subspace $\mathrm{Lie}(T_x)$들의 합집합 안에 support를 가진다. $U$ 위에서는 모든 stabilizer가 proper subgroup이므로 이들은 유한 개의 proper linear subspace이고, 따라서 $H_T^\bullet(U)$은 field of fractions로 넘어가면 사라진다. 이제 본 정리를 증명한다.

::: 정리 7 (Atiyah–Bott, Berline–Vergne localization 정리)
포함 $i:M^T\hookrightarrow M$이 유도하는 restriction map은 localization 후 동형

$$i^\ast:H_T^\bullet(M)_{\mathrm{loc}}\xrightarrow{\ \cong\ }H_T^\bullet(M^T)_{\mathrm{loc}}=\bigoplus_F H_T^\bullet(F)_{\mathrm{loc}}$$

이 된다. 그 역사상은 fixed component 별 pushforward를 동변 Euler class로 나눈 것으로 주어진다. 곧 $\beta=(\beta_F)_F$에 대하여

$$(i^\ast)^{-1}(\beta)=\sum_F j_{F\ast}\left(\frac{\beta_F}{e_T(N_F)}\right)$$

이다.
:::
::: 증명
Pair $(M,M^T)$의 동변 cohomology long exact sequence

$$\cdots\rightarrow H_T^k(M,M^T)\rightarrow H_T^k(M)\xrightarrow{\ i^\ast\ }H_T^k(M^T)\rightarrow H_T^{k+1}(M,M^T)\rightarrow\cdots$$

에 exact functor인 localization $-\otimes_R\mathrm{Frac}(R)$을 적용한다. [보조정리 6](#lem6){: data-lid="07ohs" }에 의해 $H_T^\bullet(M,M^T)$이 torsion이므로 $H_T^\bullet(M,M^T)_{\mathrm{loc}}=0$이고, 따라서 exact sequence에서 양옆 항이 사라져

$$i^\ast:H_T^\bullet(M)_{\mathrm{loc}}\xrightarrow{\ \cong\ }H_T^\bullet(M^T)_{\mathrm{loc}}$$

이 동형이다.

역사상의 명시적 형태를 확인하기 위해 morphism $J(\beta)=\sum_F j_{F\ast}\big(\beta_F/e_T(N_F)\big)$을 생각한다 ([명제 3](#prop3){: data-lid="ofs8n" }에 의해 $e_T(N_F)$이 localization 후 가역이라 잘 정의된다). 임의의 성분 $G$에 대하여 $J(\beta)$를 $G$로 제한하면, [명제 5](#prop5){: data-lid="o22y6" }의 직교성으로 $F\neq G$ 항이 모두 사라지고 자기교차 공식으로

$$j_G^\ast J(\beta)=j_G^\ast j_{G\ast}\left(\frac{\beta_G}{e_T(N_G)}\right)=e_T(N_G)\smile\frac{\beta_G}{e_T(N_G)}=\beta_G$$

이다. 곧 $i^\ast\circ J=\id$이고, $i^\ast$이 이미 동형이므로 $J=(i^\ast)^{-1}$이다.
:::

정리의 내용을 다시 읽으면, $H_T^\bullet(M)_{\mathrm{loc}}$의 임의의 원소 $\alpha$는 그 fixed point로의 restriction $(i_F^\ast\alpha)_F$만으로 완전히 복원된다. 곧 $i$를 성분 $F$로 제한한 $i_F=j_F$에 대하여

$$\alpha=\sum_F j_{F\ast}\left(\frac{i_F^\ast\alpha}{e_T(N_F)}\right)\quad\text{in }H_T^\bullet(M)_{\mathrm{loc}}$$

이 항상 성립한다. 이는 [§동변 코호몰로지, ⁋예시 6](/ko/math/toric_geometry/equivariant_cohomology#ex6){: data-lid="sbhi7" }에서 관찰한, $t$를 가역으로 만들면 fixed point로의 restriction이 동형이 된다는 현상의 일반적인 형태이다. Equivariantly formal한 경우 ([§동변 코호몰로지, ⁋정의 8](/ko/math/toric_geometry/equivariant_cohomology#def8){: data-lid="zr79k" }) 에는 restriction map이 localization 이전에도 단사이므로, localization은 단사성을 전사성까지 끌어올리는 역할만 한다.

## Atiyah–Bott–Berline–Vergne integration formula

Localization 정리에 equivariant integration을 결합하면, $M$ 전체에서의 적분이 fixed component 각각에서의 국소 적분의 합으로 분해된다.

::: 정리 8 (ABBV integration formula)
각 fixed component $F$에 대하여 $N_F$에 $T$-불변 complex structure를, $F$에 [명제 5](#prop5){: data-lid="5o8qs" }의 방향을 주자. 그럼 $\alpha\in H_T^\bullet(M)$에 대하여

$$\int_M\alpha=\sum_F\int_F\frac{i_F^\ast\alpha}{e_T(N_F)}$$

이 $\mathrm{Frac}(R)$ 안에서 성립한다. 여기서 합은 fixed locus $M^T$의 connected component $F$ 전체에 대한 것이다. 특히 좌변은 $R$의 원소이고 우변은 fixed point에서의 데이터만으로 계산된다.
:::
::: 증명
[정리 7](#thm7){: data-lid="a9ffe" }의 등식 $\alpha=\sum_F j_{F\ast}\big(i_F^\ast\alpha/e_T(N_F)\big)$을 $H_T^\bullet(M)_{\mathrm{loc}}$ 안에서 잡고, $\mathrm{Frac}(R)$-선형으로 확장한 equivariant integration $\int_M$을 양변에 적용한다. [명제 5](#prop5){: data-lid="1248e" }의 함자성 $\int_M\circ j_{F\ast}=\int_F$로부터

$$\int_M\alpha=\sum_F\int_M j_{F\ast}\left(\frac{i_F^\ast\alpha}{e_T(N_F)}\right)=\sum_F\int_F\frac{i_F^\ast\alpha}{e_T(N_F)}$$

를 얻는다. 좌변 $\int_M\alpha$은 정의상 $R$에 속하므로, 우변의 합도 $R$의 원소이다 (각 항은 $\mathrm{Frac}(R)$에 있으나 그 합은 분모가 약분되어 $R$로 떨어진다).
:::

우변의 각 항은 $N_F$의 complex structure의 선택과 무관하다. $e_T(N_F)$은 $N_F$의 방향에만 의존하고, 이 방향을 뒤집으면 $e_T(N_F)$과 $\int_F$의 부호가 함께 바뀌기 때문이다. 

방향의 규약은 가장 간단한 예에서도 필요하다. $S^1$이 $S^2$를 weight $1$로 회전시킬 때, 두 극 각각의 tangent space에는 weight가 $t$가 되도록 complex structure를 줄 수 있다. 이들이 주는 방향은 한 극에서만 $S^2$의 방향과 같으므로 두 극의 부호 $\varepsilon_p$는 서로 다르고, $\alpha=1$에 대한 우변은 $1/t-1/t=0=\int_{S^2}1$이다. 마찬가지로 $T=(S^1)^2$이 $S^4\subseteq\mathbb{C}^2\oplus\mathbb{R}$에 $\mathbb{C}^2$의 좌표별로 작용하면 두 극 $(0,\pm1)$의 tangent space는 모두 $\mathbb{C}^2$이고 그 Euler class는 $t_1t_2$이다. 바깥쪽 normal vector $(0,\pm1)$을 앞에 놓아 $S^4$의 방향을 정하면 이는 두 극 중 하나에서만 $\mathbb{C}^2$의 방향과 같으므로, 우변은 $1/(t_1t_2)-1/(t_1t_2)=0=\int_{S^4}1$이다.

가장 자주 쓰는 경우는 fixed point가 모두 isolated일 때이다. 이때 각 $F=\{p\}$에서 $\int_p$은 $p$에서의 값에 부호 $\varepsilon_p$를 곱하는 것이고 $e_T(N_p)=\prod_j w_j(p)$이다. $M$의 방향이 $T$-불변 almost complex structure로부터 온 것이면 $\varepsilon_p=1$이므로, 공식이 다음과 같이 단순해진다.

::: 따름정리 9
$M$이 $T$-불변 almost complex structure를 갖고, $M$의 방향은 이것이 주는 방향이라 하자. $M^T$이 유한 개의 isolated fixed point들로 이루어진 경우, 각 $p\in M^T$의 isotropy weight를 $w_1(p),\ldots,w_m(p)$ ($m=\dim_{\mathbb{C}}M$) 이라 하면

$$\int_M\alpha=\sum_{p\in M^T}\frac{i_p^\ast\alpha}{\prod_{j=1}^m w_j(p)}$$

이다. 더 나아가 동변 tangent bundle의 Euler class $\alpha=e_T(TM)$을 대입하면

$$\chi(M)=\#M^T$$

곧 Euler characteristic이 fixed point의 개수와 같다. 일반적으로 fixed locus가 양의 차원 성분을 가질 때는 $\chi(M)=\sum_F\chi(F)$이다.
:::
::: 증명
첫 식은 [정리 8](#thm8){: data-lid="mzbmy" }에서 $F=\{p\}$, $i_p^\ast\alpha\in R$, $e_T(N_p)=\prod_j w_j(p)$을 대입한 것이다. $N_p=T_pM$에는 $M$의 almost complex structure를 주므로 $\varepsilon_p=1$이다.

둘째 식을 보자. Isolated fixed point에서는 $N_p=T_pM$이므로 $i_p^\ast e_T(TM)=e_T(T_pM)=e_T(N_p)$이고, 따라서

$$\int_M e_T(TM)=\sum_{p}\frac{e_T(N_p)}{e_T(N_p)}=\sum_p 1=\#M^T$$

이다. 한편 $\int_M e_T(TM)$은 degree $2m-2m=0$의 $R$-원소, 곧 상수이며, $t_i=0$으로 보내면 보통의 적분 $\int_M e(TM)$가 된다. 보통의 Euler class를 fundamental class 위에서 평가한 값이 Euler characteristic $\chi(M)$이므로 ([\[대수적 위상수학\] §벡터다발의 특성류, §§오일러 특성류](/ko/math/algebraic_topology/characteristic_classes#오일러-특성류){: data-lid="tbj01" }) $\int_M e_T(TM)=\chi(M)$이고, 따라서 $\chi(M)=\#M^T$이다. 양의 차원 성분이 있는 일반적 경우에는 $TF$와 $N_F$이 모두 $TM\vert_F$의 complex subbundle이므로 $F$의 방향은 $TF$의 complex structure가 주는 것이다. 각 성분에서 $i_F^\ast e_T(TM)=e_T(TF)\smile e_T(N_F)$이므로 ($TM\vert_F=TF\oplus N_F$에 대한 Whitney 합 공식) ABBV의 피적분은 $e_T(TF)\smile e_T(N_F)/e_T(N_F)=e_T(TF)$이고, $T$가 $F$ 위에서 자명하게 작용하므로 $\int_F e_T(TF)=\int_F e(TF)=\chi(F)$가 되어 $\chi(M)=\sum_F\chi(F)$를 얻는다.
:::

곧 Atiyah–Bott–Berline–Vergne 공식은 위상적 불변량인 Euler characteristic을 <em-ko>fixed point를 세는</em-ko> 조합적 양으로 바꾸어 주며, 이는 콤팩트 Lie group 작용에 대한 고전적인 결과를 equivariant integration의 특수한 경우로 회수한다.

## 예시: 사영공간

[§동변 코호몰로지, ⁋정리 7](/ko/math/toric_geometry/equivariant_cohomology#thm7){: data-lid="1z475" }에서 계산한 $\mathbb{P}^n$ 위의 표준 작용으로 돌아가, ABBV 공식이 무엇을 주는지를 본다. $T=(S^1)^{n+1}$이 좌표별로 작용하고, fixed point는 $n+1$개의 좌표점 $p_i=[0:\cdots:1:\cdots:0]$ ($i$번째 자리에 $1$) 이다.

::: 예시 10
$\mathbb{P}^n$의 fixed point $p_i$ 근방의 점, 곧 $\mathbb{C}^{n+1}$의 직선은 linear map $\mathbb{C}_{t_i}\rightarrow\bigoplus_{j\neq i}\mathbb{C}_{t_j}$의 그래프로 유일하게 적히고 이 대응은 $T$-동변이다. 따라서 $p_i$에서 tangent space는

$$T_{p_i}\mathbb{P}^n=\mathrm{Hom}\Big(\mathbb{C}_{t_i},\bigoplus_{j\neq i}\mathbb{C}_{t_j}\Big)=\bigoplus_{j\neq i}\mathbb{C}_{t_j-t_i}$$

이므로 isotropy weight는 $\{t_j-t_i\mid j\neq i\}$이고, 따라서

$$e_T(N_{p_i})=\prod_{j\neq i}(t_j-t_i)$$

이다. [§동변 코호몰로지, ⁋정리 7](/ko/math/toric_geometry/equivariant_cohomology#thm7){: data-lid="30yj1" }에서 $h=c_1(\mathcal{O}(-1))$의 fixed point restriction은 $i_{p_i}^\ast h=t_i$였다. [따름정리 9](#cor9){: data-lid="m31d7" }를 $\alpha=h^k$에 적용하면

$$\int_{\mathbb{P}^n}h^k=\sum_{i=0}^n\frac{t_i^k}{\prod_{j\neq i}(t_j-t_i)}$$

이다. 좌변은 degree $2k-2n$의 homogeneous element 또는 $0$이므로 우변도 그러해야 하고, 실제로 이는 다음의 항등식

$$\sum_{i=0}^n\frac{t_i^k}{\prod_{j\neq i}(t_i-t_j)}=h_{k-n}(t_0,\ldots,t_n)$$

($h_{k-n}$은 complete homogeneous symmetric polynomial, 음의 degree이면 $0$) 의 한 형태이다. $k<n$이면 좌변은 위의 식에 의하여 $\pm\int_{\mathbb{P}^n}h^k$이고 그 degree가 음수이므로 $0$이다. $k\geq n$이면 이 항등식은 부분분수 전개

$$\prod_{i=0}^n\frac{1}{1-t_iz}=\sum_{i=0}^n\frac{t_i^n}{\prod_{j\neq i}(t_i-t_j)}\cdot\frac{1}{1-t_iz}$$

의 양변에서 $z^{k-n}$의 계수를 비교하여 얻어진다. 분모의 부호를 정리하면 $\prod_{j\neq i}(t_j-t_i)=(-1)^n\prod_{j\neq i}(t_i-t_j)$이므로

$$\int_{\mathbb{P}^n}h^k=(-1)^n h_{k-n}(t_0,\ldots,t_n)$$

이다. 두 가지 특수한 경우가 의미를 분명히 해 준다.

1. $k=0$, 곧 $\alpha=1$이고 $n\geq 1$이면 $h_{-n}=0$이므로

$$\sum_{i=0}^n\frac{1}{\prod_{j\neq i}(t_j-t_i)}=0$$

이다. 이것이 Bott 잔여 형태의 vanishing 항등식이며, degree가 모자라 적분이 $0$이어야 한다는 사실의 화신이다.

2. $k=n$이면 $h_0=1$이므로 $\int_{\mathbb{P}^n}h^n=(-1)^n$이다. 동치로 ample hyperplane class $\zeta=c_1(\mathcal{O}(1))=-h$를 쓰면 $i_{p_i}^\ast\zeta=-t_i$이고

$$\int_{\mathbb{P}^n}\zeta^n=\sum_{i=0}^n\frac{(-t_i)^n}{\prod_{j\neq i}(t_j-t_i)}=\sum_{i=0}^n\frac{t_i^n}{\prod_{j\neq i}(t_i-t_j)}=1$$

이 되어, $\mathbb{P}^n$의 degree $\int_{\mathbb{P}^n}\zeta^n=1$을 fixed point의 합으로 회복한다.
:::

이 예시에서 주목할 점은, 우변의 각 항이 $t_i$의 유리함수로 분모를 가짐에도 그 합은 언제나 $t_i$들의 polynomial이 되고, 특히 $k\leq n$이면 $t$에 무관한 정수가 된다는 것이다. ABBV 공식에 의하면 이는 그 합이 $\int_{\mathbb{P}^n}h^k\in R^{2k-2n}$이기 때문이다. 또한 [따름정리 9](#cor9){: data-lid="08ozo" }의 Euler characteristic 계산은 여기서 $\chi(\mathbb{P}^n)=\#\{p_0,\ldots,p_n\}=n+1$로 즉시 확인된다.

## 예시: Grassmannian

다음으로 Grassmannian $\mathrm{Gr}(k,n)$, 곧 $\mathbb{C}^n$의 $k$차원 부분공간들의 공간을 보자. $T=(S^1)^n$이 $\mathbb{C}^n$의 좌표에 작용하면 $\mathrm{Gr}(k,n)$ 위에 작용이 유도되고, 그 fixed point는 좌표 부분공간들이다. 이는 Schubert calculus의 동변 판본으로 가는 입구가 된다.

::: 예시 11
$T=(S^1)^n$이 좌표별로 작용하는 $\mathrm{Gr}(k,n)$에서, $k$-원소 부분집합 $I\subseteq\{1,\ldots,n\}$마다 좌표 부분공간 $E_I=\mathrm{span}(e_i\mid i\in I)$이 fixed point이고, fixed point는 정확히 이들 $\binom{n}{k}$개이다. [예시 10](#ex10){: data-lid="qm67w" }에서와 같이 $E_I$ 근방의 부분공간은 linear map $E_I\rightarrow\bigoplus_{j\notin I}\mathbb{C}_{t_j}$의 그래프로 유일하게 적히고 이 대응은 $T$-동변이므로, $E_I$에서 tangent space는

$$T_{E_I}\mathrm{Gr}(k,n)=\mathrm{Hom}\big(E_I,\mathbb{C}^n/E_I\big)=\bigoplus_{i\in I,\ j\notin I}\mathbb{C}_{t_j-t_i}$$

이므로 isotropy weight는 $\{t_j-t_i\mid i\in I,\ j\notin I\}$이고

$$e_T(N_{E_I})=\prod_{i\in I,\ j\notin I}(t_j-t_i)$$

이다. [따름정리 9](#cor9){: data-lid="cobhv" }로부터 우선 $\chi\big(\mathrm{Gr}(k,n)\big)=\binom{n}{k}$를 얻는다. 일반적인 class $\alpha$에 대해서는

$$\int_{\mathrm{Gr}(k,n)}\alpha=\sum_{\lvert I\rvert=k}\frac{i_{E_I}^\ast\alpha}{\prod_{i\in I,\ j\notin I}(t_j-t_i)}$$

이다.

구체적인 Schubert calculus 계산으로 $\mathrm{Gr}(2,4)$의 Plücker degree를 회복하자. Plücker embedding $\mathrm{Gr}(k,n)\hookrightarrow\mathbb{P}\big(\bigwedge^k\mathbb{C}^n\big)$에서 hyperplane class $\zeta=c_1(\mathcal{O}(1))$의 fixed point restriction은 [예시 10](#ex10){: data-lid="quymj" }의 $\mathbb{P}^n$ 컨벤션과 마찬가지로 tautological line $\mathcal{O}(-1)$의 fiber인 Plücker 좌표선 $\bigwedge^k E_I=e_{i_1}\wedge\cdots\wedge e_{i_k}$ ($I=\{i_1<\cdots<i_k\}$) 의 weight $\sum_{i\in I}t_i$에 부호를 뒤집은 것, 곧

$$i_{E_I}^\ast\zeta=-\sum_{i\in I}t_i$$

이다. $\dim_{\mathbb{C}}\mathrm{Gr}(2,4)=4$이므로 degree는 $\int_{\mathrm{Gr}(2,4)}\zeta^4$이고, ABBV로

$$\int_{\mathrm{Gr}(2,4)}\zeta^4=\sum_{\lvert I\rvert=2}\frac{\big(-\sum_{i\in I}t_i\big)^4}{\prod_{i\in I,\ j\notin I}(t_j-t_i)}=2$$

가 된다. 실제로 이 합은 $\int_{\mathrm{Gr}(2,4)}\zeta^4\in R^0$이라 $t$에 무관한 상수이므로 서로 다른 수를 대입하여 계산할 수 있고, 가령 $(t_1,t_2,t_3,t_4)=(1,2,3,4)$를 대입하면 $I=\{1,2\},\{1,3\},\{1,4\},\{2,3\},\{2,4\},\{3,4\}$의 순서로

$$\frac{27}{4}-\frac{256}{3}+\frac{625}{4}+\frac{625}{4}-432+\frac{2401}{12}=2$$

이다. 이는 $\mathrm{Gr}(2,4)\subseteq\mathbb{P}^5$의 degree가 $2$, 곧 $\mathbb{P}^3$ 안에서 일반 위치의 네 직선과 모두 만나는 직선의 개수가 $2$라는 고전적 Schubert 계산과 일치한다.
:::

이 예시가 보여 주듯, equivariant class의 fixed point restriction만 알면 그 intersection number가 좌표 부분공간 위의 유한합으로 환원된다. 가령 좌표 flag에 대한 Schubert variety는 $T$-불변이므로 [\[대수적 조합론\] §Schubert calculus, ⁋정의 1](/ko/math/algebraic_combinatorics/schubert_calculus#def1){: data-lid="b1tw1" }의 Schubert class는 equivariant class로 들어올려지고, equivariant Schubert calculus는 이들의 restriction을 다루는 이론이다.

## 매끄러운 toric variety로의 적용

마지막으로 이 글의 무대인 toric variety와의 연결을 본다. $N$을 rank $n$ lattice, $\Sigma\subseteq N_{\mathbb{R}}$를 fan, $X_\Sigma$를 그에 대응하는 toric variety라 하자. ([§토릭 다양체의 정의, ⁋정의 3](/ko/math/toric_geometry/toric_varieties#def3){: data-lid="mrezd" }) $X_\Sigma$ 위에는 algebraic torus $T_N=N\otimes\mathbb{C}^\ast$의 작용이 있고 ([§토릭 다양체의 정의, ⁋명제 5](/ko/math/toric_geometry/toric_varieties#prop5){: data-lid="2x6p7" }), 그 콤팩트 subgroup $T=(S^1)^n$이 $X_\Sigma$ 위에 작용한다. $X_\Sigma$가 smooth complete이면 ([§토릭 다양체의 정의, ⁋명제 11](/ko/math/toric_geometry/toric_varieties#prop11){: data-lid="ciuc2" }) compact complex manifold로서 ABBV 공식의 가정을 만족한다. $T$의 character lattice $\mathrm{Hom}(T,S^1)$은 $N$의 dual lattice $\mathrm{Hom}(N,\mathbb{Z})$이다.

이때 $T$-fixed point는 fan의 maximal cone, 곧 $n$차원 cone $\sigma\in\Sigma(n)$과 일대일 대응한다. 실제로 cone $\sigma$에 대응하는 orbit closure $V(\sigma)$는 ([§토릭 다양체의 교차 이론, ⁋정의 1](/ko/math/toric_geometry/toric_intersection_theory#def1){: data-lid="6r2mx" }) $\sigma$가 maximal일 때 한 점으로 줄어들며, 이것이 affine chart $U_\sigma\cong\mathbb{C}^n$의 원점인 fixed point $x_\sigma$이다. $X_\Sigma$가 사영적이면 maximal cone들은 그 fan을 normal fan으로 갖는 polytope $P$의 꼭짓점들과 대응하므로 ([§토릭 다양체의 정의, ⁋명제 8](/ko/math/toric_geometry/toric_varieties#prop8){: data-lid="9zh4d" }), fixed point는 곧 $P$의 꼭짓점이다.

각 fixed point $x_\sigma$에서 isotropy weight를 읽는 것도 조합적이다. Smooth maximal cone $\sigma$는 $N$의 basis를 이루는 primitive ray generator $v_1,\ldots,v_n$으로 생성되며, tangent space $T_{x_\sigma}X_\Sigma$의 weight는 정확히 이 basis의 dual basis $u_1,\ldots,u_n\in\mathrm{Hom}(T,S^1)$ (곧 $\langle u_i,v_j\rangle=\delta_{ij}$) 이다. 이는 $U_\sigma\cong\mathbb{C}^n$의 좌표함수가 $\rchi^{u_1},\ldots,\rchi^{u_n}$이고, $g\in T$가 $i$번째 좌표에 $\rchi^{u_i}(g)$를 곱하는 것으로 작용하기 때문이다. 따라서

$$e_T(N_{x_\sigma})=\prod_{i=1}^n u_i\in R$$

이고, [따름정리 9](#cor9){: data-lid="fu116" }는 임의의 $\alpha\in H_T^\bullet(X_\Sigma)$에 대하여

$$\int_{X_\Sigma}\alpha=\sum_{\sigma\in\Sigma(n)}\frac{i_{x_\sigma}^\ast\alpha}{\prod_{i=1}^n u_i^\sigma}$$

을 준다. 곧 ABBV 공식은 $X_\Sigma$ 위의 동변 intersection number를 fan의 꼭짓점 (maximal cone) 들에 대한 유한합으로 바꾸며, 각 꼭짓점의 기여는 그 cone의 dual basis로 명시된다.

{% diagram Math/Toric_Geometry/Atiyah_Bott_Localization-1.svg width="16.90em" alt="P^2의 moment polytope P의 각 꼭짓점에서 나가는 두 모서리의 primitive 벡터가 그 fixed point의 tangent space의 isotropy weight이다" %}

이 합의 항들은 [§토릭 다양체의 교차 이론, ⁋정리 5](/ko/math/toric_geometry/toric_intersection_theory#thm5){: data-lid="tz1r9" }에서 본, smooth complete toric variety의 cohomology ring을 fan으로부터 조합적으로 기술하는 표현과 정확히 호응한다. 각 ray $\rho\in\Sigma(1)$에 대하여 divisor $D_\rho$는 $T$-불변 부분다양체이므로, 그 포함 $j_\rho$로부터 equivariant class $[D_\rho]_T=j_{\rho\ast}1\in H_T^2(X_\Sigma)$를 얻는다. 이는 $H_T^2(X_\Sigma,X_\Sigma\setminus D_\rho)$의 원소의 image이다. $\rho_1,\ldots,\rho_k$가 $\Sigma$의 cone을 생성하지 않으면 $D_{\rho_1}\cap\cdots\cap D_{\rho_k}=\emptyset$이므로 이들의 곱은 $H_T^{2k}(X_\Sigma,X_\Sigma)=0$을 지나고, 따라서 $\x_\rho\mapsto[D_\rho]_T$는 ring homomorphism

$$\mathbb{Q}[\x_\rho\mid\rho\in\Sigma(1)]/\mathcal{I}_{SR}\rightarrow H_T^\bullet(X_\Sigma)$$

을 정의한다. 이는 isomorphism이다.

이를 보이기 위해 우선 fixed point $x_\sigma$로의 restriction을 계산하자. $\rho$가 $\sigma$의 ray가 아니면 $x_\sigma\notin D_\rho$이므로 $[D_\rho]_T$의 restriction은 $0$이다. $\rho$가 $\sigma$의 ray이면, $\sigma$의 dual basis 중 $\rho$에 대응하는 것을 $u_\rho^\sigma$라 할 때 $D_\rho\cap U_\sigma$는 좌표 $\rchi^{u_\rho^\sigma}$의 zero set이므로 그 normal bundle의 $x_\sigma$에서의 weight는 $u_\rho^\sigma$이고, [명제 5](#prop5){: data-lid="4z9w2" }의 (1)과 같은 계산으로 $[D_\rho]_T$의 restriction은 $u_\rho^\sigma$이다. $\sigma$의 ray들에 대한 $u_\rho^\sigma$들은 $R$의 polynomial ring으로서의 generator들이므로, polynomial $f$의 $x_\sigma$로의 restriction이 $0$인 것은 $f$에 $\sigma$의 ray들의 변수만으로 이루어진 monomial이 나타나지 않는 것과 동치이다. $\Sigma$가 complete이므로 $\mathcal{I}_{SR}$에 속하지 않는 모든 monomial은 어떤 maximal cone의 ray들의 변수로 이루어지고, 따라서 모든 $x_\sigma$로의 restriction이 $0$인 $f$는 $\mathcal{I}_{SR}$에 속한다. 즉 위의 homomorphism은 단사이다.

한편 [§토릭 다양체의 교차 이론, ⁋참고 6](/ko/math/toric_geometry/toric_intersection_theory#rmk6){: data-lid="4cedo" }과 [§토릭 다양체의 교차 이론, ⁋정리 5](/ko/math/toric_geometry/toric_intersection_theory#thm5){: data-lid="2a0am" }의 증명에 의하여 $H^\bullet(X_\Sigma;\mathbb{Z})$는 $[D_\rho]$들로 생성되고 짝수 degree에만 있는 free abelian group이므로, $X_\Sigma$는 equivariantly formal이다. 특히 $H_T^\bullet(X_\Sigma)$은 free $R$-module이므로 fixed point들로의 restriction은 단사이다. 그런데 $m\in\mathrm{Hom}(T,S^1)$에 대하여 $m$과 $\sum_\rho\langle m,v_\rho\rangle[D_\rho]_T$의 $x_\sigma$로의 restriction은 모두 $m$이므로, $H_T^2(X_\Sigma)$에서

$$m=\sum_{\rho\in\Sigma(1)}\langle m,v_\rho\rangle[D_\rho]_T$$

이다. 따라서 위의 homomorphism의 image는 $R$의 원소를 곱하는 것에 대하여 닫혀 있다. 또 $H_T^\bullet(X_\Sigma)$을 $R$의 positive degree 원소들이 생성하는 부분으로 나눈 것은 $H^\bullet(X_\Sigma)$이고 이는 $[D_\rho]$들로 생성되므로, degree에 대한 귀납으로 위의 homomorphism은 전사이다. 

보통의 cohomology ring은 $R$의 positive degree 원소를 $0$으로 보내어 얻어지므로, 위의 식에서 $m$을 $0$으로 보낸 것이 바로 linear relation이다. 따라서 toric variety의 교차 이론 전체가 두 가지 조합적 데이터, 곧 cohomology ring의 fan 표현과 ABBV의 꼭짓점별 localization 사이의 변환으로 정리된다. Fixed point가 모두 isolated이고 꼭짓점으로 명시되는 toric 세팅은 localization 정리가 가장 투명하게 작동하는 본보기이다.

---

**참고문헌**

**[AB]** M. F. Atiyah and R. Bott, *The moment map and equivariant cohomology*, Topology **23** (1984), 1–28.  
**[BGV]** N. Berline, E. Getzler, and M. Vergne, *Heat Kernels and Dirac Operators*, Grundlehren der mathematischen Wissenschaften 298, Springer, 1992.  
**[GS]** V. W. Guillemin and S. Sternberg, *Supersymmetry and Equivariant de Rham Theory*, Springer, 1999.  
**[AF]** D. Anderson and W. Fulton, *Equivariant Cohomology in Algebraic Geometry*, Cambridge Studies in Advanced Mathematics 210, Cambridge University Press, 2023.  
**[BT]** R. Bott and L. W. Tu, *Differential Forms in Algebraic Topology*, Springer, 1982.
