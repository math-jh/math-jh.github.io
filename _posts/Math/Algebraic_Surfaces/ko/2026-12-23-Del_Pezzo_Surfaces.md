---
title: "Del Pezzo surface와 E_n lattice"
description: "-K가 ample인 surface를 평면의 점들의 blowup으로 분류하고, 그 anticanonical model을 구한다. (-1)-curve의 개수를 세고, canonical class의 orthogonal complement에 나타나는 root system으로 이들의 대칭성을 설명한 뒤 cubic surface의 27개의 직선에 적용한다."
excerpt: "-K가 ample인 surface, (-1)-curve와 E_n root system, cubic surface의 27개의 직선"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/del_pezzo_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 9

published: false
---

Smooth cubic surface $S\subset\mathbb{P}^3$는 adjunction formula에 의하여 $K_S=-H$를 만족하고, 평면의 여섯 점의 blowup이며, 정확히 $27$개의 직선을 포함한다. 이 세 가지 성질은 모두 $-K_S$가 ample이라는 것에서 나온다. 이번 글에서는 $-K$가 ample인 surface들을 살펴본다. 이들은 $\mathbb{P}^1\times\mathbb{P}^1$을 제외하면 $\mathbb{P}^2$에서 여덟 개 이하의 점을 blowup하여 얻어지고, 이 때 점들이 만족해야 하는 조건을 정확히 적을 수 있다. 

이 surface들은 유한개의 $(-1)$-curve를 갖는다. 그 class들은 lattice $\Pic(X)$만으로 결정되고, 이 lattice에서 $K$의 orthogonal complement는 리 이론의 root system을 포함한다. Cubic surface의 경우에 나타나는 것이 $E_6$이고, 우리는 이로부터 $27$개의 직선의 배치와 그 대칭성을 구한다. 

앞선 글과 같이 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, $\mathbb{K}=\mathbb{C}$나 표수에 대한 가정이 필요한 경우에는 따로 적는다. 

## 정의와 분류

::: 정의 1
$-K_X$가 ample인 surface $X$를 *del Pezzo surface*라 부르고, $d=K_X^2$을 그 *degree*라 부른다. 
:::

$\mathbb{P}^2$와 $\mathbb{P}^1\times\mathbb{P}^1$은 degree가 각각 $9$와 $8$인 del Pezzo surface이다. [§Hirzebruch surface와 elementary transformation, ⁋명제 3](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop3){: data-lid="4tbql" }에 의하여 Hirzebruch surface $\mathbb{F}_n$이 del Pezzo surface인 것은 $n\leq1$인 것과 같고, $\mathbb{F}_1$은 $\mathbb{P}^2$의 한 점의 blowup이다. 더 많은 점을 blowup할 때에는 점들의 위치가 문제가 된다. 

$p_1,\ldots,p_r\in\mathbb{P}^2$를 서로 다른 점들, $\pi:X_r\rightarrow\mathbb{P}^2$를 이들의 blowup이라 하고, 앞 글과 같이 $H$와 $E_1,\ldots,E_r$을 직선의 pullback과 exceptional curve라 하자. $-K_{X_r}\sim3H-\sum E_i$이고 $K_{X_r}^2=9-r$이므로, $X_r$이 del Pezzo surface이면 $r\leq8$이다. 

::: 정리 2
$r\leq8$이라 하자. $-K_{X_r}$이 ample인 것은 다음의 세 조건이 모두 성립하는 것과 동치이다. 

1. $p_1,\ldots,p_r$ 중 어느 셋도 한 직선 위에 있지 않다. 
2. $p_1,\ldots,p_r$ 중 어느 여섯도 한 conic 위에 있지 않다. 
3. $r=8$일 때, 여덟 점을 모두 지나고 그 중 한 점에서 singular한 cubic이 존재하지 않는다. 
:::
::: 증명
$X=X_r$이라 하자. 우선 $-K_X$가 ample이라 하자. $k\geq3$개의 $p_i$를 지나는 직선 $L$이 있으면 $-K_X\cdot\widetilde{L}=3-k\leq0$이 되어 모순이므로 첫째 조건이 성립한다. $k\geq6$개의 $p_i$를 지나는 conic $Q$가 있으면, $Q$가 irreducible일 때 $-K_X\cdot\widetilde{Q}=6-k\leq0$이고, $Q$의 support가 직선들의 합집합일 때에는 그 중 한 직선이 셋 이상의 $p_i$를 포함하므로 모두 모순이다. $r=8$이고 여덟 점을 지나며 $p_j$에서 singular한 cubic이 있으면 $D=3H-2E_j-\sum_{i\neq j}E_i$는 effective이고 $0$이 아닌데, $-K_X\cdot D=9-2-7=0$이므로 모순이다. 

거꾸로 세 조건을 가정하자. $K_X^2=9-r>0$이므로 [§Curve의 cone과 ample cone, ⁋정리 3](/ko/math/algebraic_surfaces/cone_of_curves#thm3){: data-lid="j96zk" }에 의하여 모든 irreducible curve $C\subset X$에 대하여 $-K_X\cdot C>0$임을 보이면 충분하다. $-K_X\cdot E_i=1$이므로 $C$는 $E_i$가 아니라고 하자. 그럼 $C\sim aH-\sum m_iE_i$이고, $a\geq1$은 $\pi(C)$의 degree, $m_i\geq0$은 $p_i$에서의 $\pi(C)$의 multiplicity이다. $-K_X\cdot C\leq0$, 곧

$$\sum_im_i\geq3a\tag{1}$$

라 가정하자. $X$는 rational이므로 $h^2(-K_X)=h^0(2K_X)=0$이고, Riemann–Roch 정리에 의하여 $h^0(-K_X)\geq1+K_X^2=10-r\geq2$이다. 따라서 $C$의 한 점을 지나는 $D\in\lvert-K_X\rvert$가 존재한다. $C$가 $D$의 component가 아니면 $D\cdot C\geq1$이 되어 가정에 모순이므로 $D-C$는 effective이고, $0\leq H\cdot(D-C)=3-a$이다. 

$a=1$이면 $m_i\leq1$이므로 식 (1)은 직선 $\pi(C)$가 세 점을 지난다는 것이 되어 첫째 조건에 모순이다. $a=2$이면 $\pi(C)$는 smooth conic이므로 $m_i\leq1$이고, 식 (1)은 둘째 조건에 모순이다. $a=3$이면 $\pi(C)$는 arithmetic genus가 $1$인 irreducible curve이므로 singular point는 하나 이하이고 그 multiplicity는 $2$이다. 따라서 $\sum m_i\leq r+1\leq9$이고, 식 (1)이 성립하려면 $r=8$이고 $\pi(C)$가 여덟 점을 모두 지나며 그 중 한 점에서 singular해야 한다. 이는 셋째 조건에 모순이다. 
:::

셋째 조건의 cubic은 irreducible이 아니어도 된다. 다만 처음 두 조건이 성립하면 이러한 cubic은 언제나 irreducible이다. 이후 $X_r$로 적는 surface에서는 언제나 $r\leq8$이고 점들이 [정리 2](#thm2){: data-lid="ccma1" }의 세 조건을 만족한다고 가정하며, 그 degree를 $d=9-r$로 적는다. 

이제 del Pezzo surface는 이들과 $\mathbb{P}^1\times\mathbb{P}^1$뿐이라는 것을 보이자. $\mathbb{K}=\mathbb{C}$는 Picard number가 $1$인 경우를 판정할 때에만 사용한다. 

::: 정리 3
$\mathbb{K}=\mathbb{C}$라 하자. Del Pezzo surface는 $\mathbb{P}^1\times\mathbb{P}^1$이거나, $\mathbb{P}^2$에서 [정리 2](#thm2){: data-lid="mia8g" }의 조건을 만족하는 서로 다른 $r\leq8$개의 점을 blowup한 surface $X_r$이다. 
:::
::: 증명
$X$를 del Pezzo surface, $f:X\rightarrow Y$를 surface로의 birational morphism이라 하자. $K_X=f^\ast K_Y+R$이고 $R$은 $f$가 contract하는 curve들 위의 effective divisor 또는 $0$이다. $K_Y^2\geq K_X^2>0$이고, irreducible curve $C\subset Y$의 proper transform을 $\widetilde{C}$라 하면

$$-K_Y\cdot C=-f^\ast K_Y\cdot\widetilde{C}=-K_X\cdot\widetilde{C}+R\cdot\widetilde{C}>0$$

이므로 $Y$ 또한 del Pezzo surface이다. 

$Y$를 $X$의 minimal model이라 하자. $-K_Y$가 ample이므로 $K_Y$는 nef가 아니고, [§Curve의 cone과 ample cone, ⁋따름정리 16](/ko/math/algebraic_surfaces/cone_of_curves#cor16){: data-lid="zxrk7" }에 의하여 $Y\cong\mathbb{P}^2$이거나, $Y$는 모든 fiber가 $\mathbb{P}^1$인 morphism $Y\rightarrow B$를 갖는다. 뒤의 경우 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="mzp30" }에 의하여 $K_Y^2=8(1-g(B))$이고 이것이 양수이므로 $B\cong\mathbb{P}^1$이다. 그럼 [§Hirzebruch surface와 elementary transformation, ⁋따름정리 10](/ko/math/algebraic_surfaces/hirzebruch_surfaces#cor10){: data-lid="1r0o9" }에 의하여 $Y\cong\mathbb{F}_n$이고 $n\neq1$이며, $-K_Y$가 ample이므로 $n=0$, 곧 $Y\cong\mathbb{P}^1\times\mathbb{P}^1$이다. 

$Y\cong\mathbb{P}^1\times\mathbb{P}^1$이고 $X\neq Y$이면 $X\rightarrow Y$는 $Y$의 한 점의 blowup을 지난다. 이는 $\mathbb{P}^2$의 두 점의 blowup과 isomorphic하므로 ([§Rational map의 해소, ⁋예시 11](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex11){: data-lid="cdzga" }) $X$는 $\mathbb{P}^2$로의 birational morphism을 갖는다. 따라서 $X\cong\mathbb{P}^1\times\mathbb{P}^1$이 아니면 $X$는 $\mathbb{P}^2$에서 $r=9-K_X^2\leq8$번의 점의 blowup으로 얻어진다. 어떤 단계에서 이전의 exceptional curve 위의 점을 blowup했다면, $X$는 $C\cong\mathbb{P}^1$이고 $C^2\leq-2$인 curve를 포함한다. 그럼 $-K_X\cdot C=2+C^2\leq0$이 되어 모순이다. 따라서 $X$는 서로 다른 $r$개의 점의 blowup이고, 이 점들은 [정리 2](#thm2){: data-lid="zrq9m" }의 조건을 만족한다. 
:::

## Anticanonical model

$\lvert-nK_X\rvert$의 차원은 앞 글의 vanishing에서 바로 나온다. 

::: 명제 4
$X=X_r$의 degree를 $d$라 하자. $n\geq0$과 $i\geq1$에 대하여 $H^i(X,\mathcal{O}_X(-nK_X))=0$이고

$$h^0(X,\mathcal{O}_X(-nK_X))=1+\frac{n(n+1)}{2}d$$

이다. 
:::
::: 증명
$D=-nK_X$라 하면 $D-K_X=-(n+1)K_X$는 ample이다. [§평면의 blowup과 linear system, ⁋따름정리 13](/ko/math/algebraic_surfaces/linear_systems_on_blowups#cor13){: data-lid="epnxp" }을 적용하면 된다. 
:::

특히 $h^0(-K_X)=d+1$이다. $\lvert-K_X\rvert$가 정의하는 rational map을 조사하기 위하여, 유한한 subscheme $Z$를 포함하는 $D\in\lvert-K_X\rvert$를 택하고 문제를 $D$ 위로 옮기자. $D$는 reducible이거나 nonreduced일 수 있다. 

::: 보조정리 5
$X=X_r$의 degree를 $d$라 하고, $Z\subset X$를 length가 $2$ 이하이고 $d$보다 작은 closed subscheme이라 하자. 그럼 restriction $H^0(X,\mathcal{O}_X(-K_X))\rightarrow H^0(Z,\mathcal{O}_X(-K_X)\vert_Z)$는 전사이다. 
:::
::: 증명
$h^0(-K_X)=d+1>\length(Z)$이므로 $Z$를 포함하는 $D\in\lvert-K_X\rvert$가 존재한다. $\mathcal{O}_X(-K_X-D)\cong\mathcal{O}_X$이고 $H^1(X,\mathcal{O}_X)=0$이므로 $H^0(X,\mathcal{O}_X(-K_X))\rightarrow H^0(D,\mathcal{O}_D(-K_X))$는 전사이다. 따라서 $\mathcal{F}=\mathcal{I}_Z\otimes\mathcal{O}_D(-K_X)$에 대하여 $H^1(D,\mathcal{F})=0$임을 보이면 충분하다. 여기에서 $\mathcal{I}_Z$는 $\mathcal{O}_D$에서의 $Z$의 ideal sheaf이다. 

$H^1(D,\mathcal{F})\neq0$이라 가정하자. $X$ 위의 Serre duality에 의하여 $\Ext^1_X(\mathcal{F},\mathcal{O}_X(K_X))\cong H^1(X,\mathcal{F})^\ast\neq0$이다 ([\[대수다양체\] §세르 쌍대성](/ko/math/algebraic_varieties/serre_duality){: data-lid="9p7c2" }). $D$를 정의하는 section $s$를 곱하는 exact sequence

$$0\rightarrow\mathcal{O}_X(K_X)\rightarrow\mathcal{O}_X(K_X+D)\rightarrow\mathcal{O}_D(K_X+D)\rightarrow0$$

에 $\Hom_X(\mathcal{F},-)$를 취하자. $s$는 $\mathcal{F}$에 $0$으로 작용하므로 $\Ext^1_X(\mathcal{F},\mathcal{O}_X(K_X))\rightarrow\Ext^1_X(\mathcal{F},\mathcal{O}_X(K_X+D))$는 $0$이고, 따라서 $\Hom_X(\mathcal{F},\mathcal{O}_D(K_X+D))$는 $0$이 아니다. $K_X+D\sim0$이므로 $0$이 아닌 homomorphism $\psi:\mathcal{F}\rightarrow\mathcal{O}_D$를 얻는다. 

[§평면의 blowup과 linear system, ⁋보조정리 11](/ko/math/algebraic_surfaces/linear_systems_on_blowups#lem11){: data-lid="7s7uc" }을 $D_1=-K_X$, $D_2=0$에 적용하면, $A\geq0$이고 $B>0$인 분해 $D=A+B$가 존재하여

$$-K_X\cdot B\leq-A\cdot B+\length(Z)$$

이다. $A=0$이면 $d\leq\length(Z)$가 되어 가정에 모순이다. $A>0$이면 $D$가 ample이므로 [§평면의 blowup과 linear system, ⁋명제 12](/ko/math/algebraic_surfaces/linear_systems_on_blowups#prop12){: data-lid="kcvou" }에 의하여 $A\cdot B\geq1$이다. $-K_X\cdot B\geq1$이고 $\length(Z)\leq2$이므로 $-K_X\cdot B=A\cdot B=1$이어야 한다. 그럼 $B^2=D\cdot B-A\cdot B=0$이고 $B^2+K_X\cdot B=-1$인데, 이는 $2p_a(B)-2$이므로 짝수여야 하여 모순이다. 
:::

::: 정리 6
$X=X_r$의 degree $d$가 $3$ 이상이라 하자. 

1. $-K_X$는 very ample이고, $X$를 $\mathbb{P}^d$의 degree $d$의 surface로 embed한다. 
2. $d=3$이면 $X$는 $\mathbb{P}^3$의 smooth cubic surface이다. 거꾸로 $\mathbb{P}^3$의 모든 smooth cubic surface는 어떤 $X_6$과 isomorphic하다. 
3. $d=4$이면 $X$는 $\mathbb{P}^4$에서 두 quadric의 complete intersection이다. 거꾸로 $\mathbb{P}^4$에서 두 quadric의 complete intersection인 smooth surface는 degree $4$의 del Pezzo surface이다. 
:::
::: 증명
1. Length가 $2$인 closed subscheme은 서로 다른 두 점이거나 한 점에서의 tangent vector이므로, [보조정리 5](#lem5){: data-lid="eaecw" }는 $\lvert-K_X\rvert$가 점과 tangent vector를 분리한다는 것을 뜻한다. 따라서 $-K_X$는 very ample이다 ([\[대수다양체\] §고다이라 소멸정리, ⁋명제 5](/ko/math/algebraic_varieties/kodaira_vanishing#prop5){: data-lid="9nyub" }). $h^0(-K_X)=d+1$이고 $(-K_X)^2=d$이다. 
2. 첫 주장은 1의 $d=3$인 경우이다. $S$를 smooth cubic surface라 하면 $K_S=-H$이므로 $-K_S$는 ample이다. $S$는 $27$개의 직선을 포함하고 ([\[교차이론\] §Hypersurface 위의 직선, ⁋정리 6](/ko/math/intersection_theory/lines_on_hypersurfaces#thm6){: data-lid="m0f28" }), 그 중 하나인 $N$은 정확히 $10$개의 다른 직선과 만난다 ([§Ruled surface와 Noether–Enriques 정리, ⁋예시 13](/ko/math/algebraic_surfaces/ruled_surfaces#ex13){: data-lid="leyox" }). 따라서 $S$는 서로 만나지 않는 두 직선을 포함하고, [§Castelnuovo의 contraction 정리, ⁋예시 8](/ko/math/algebraic_surfaces/castelnuovo_contraction#ex8){: data-lid="4brhr" }에 의하여 $\mathbb{P}^2$의 서로 다른 여섯 점의 blowup이다. [정리 2](#thm2){: data-lid="3yztg" }에 의하여 이 여섯 점은 세 조건을 만족한다. 
3. $\mathbb{P}^4$ 위의 quadric들의 공간은 $15$차원이고 [명제 4](#prop4){: data-lid="fedrv" }에 의하여 $h^0(X,\mathcal{O}_X(-2K_X))=13$이므로, $X$를 포함하는 서로 다른 두 quadric $Q_1,Q_2$가 존재한다. $X$는 irreducible이고 hyperplane에 포함되지 않으므로 $Q_1$, $Q_2$는 irreducible이고 reduced이다. 따라서 $Q_1\cap Q_2$는 $2$차원의 complete intersection이고 그 degree는 $4$이다. $X$의 degree 또한 $4$이므로 $Q_1\cap Q_2$는 $X$ 이외의 component를 갖지 않고 $X$의 generic point에서 reduced이다. Complete intersection은 embedded component를 갖지 않으므로 $X=Q_1\cap Q_2$이다. 거꾸로 두 quadric의 complete intersection인 smooth surface $X$에 대하여 adjunction formula를 두 번 적용하면 $K_X=(-5+2+2)H=-H$이고 $K_X^2=4$이다. 
:::

$X_r$ 위에서 $-K_X$는 $p_1,\ldots,p_r$을 지나는 cubic들에 대응한다. 즉 2는 한 직선 위에 세 점이 있지도, 한 conic 위에 모두 있지도 않은 여섯 점을 지나는 cubic들이 $\mathbb{P}^2$의 blowup을 $\mathbb{P}^3$에 놓는다는 것이고, 모든 smooth cubic surface는 이렇게 얻어진다. $\mathbb{P}^1\times\mathbb{P}^1$ 위의 $-K=2H_1+2H_2$ 또한 very ample이고 이는 degree $8$의 surface를 $\mathbb{P}^8$에 놓는다. 

$d=2$이면 [보조정리 5](#lem5){: data-lid="cqioh" }는 $\lvert-K_X\rvert$가 base point를 갖지 않는다는 것만을 말해준다. 

::: 정리 7
$\operatorname{char}\mathbb{K}\neq2$라 하자. 

1. $X=X_7$이면 $\lvert-K_X\rvert$는 finite morphism $\varphi:X\rightarrow\mathbb{P}^2$를 정의하고, 이는 어떤 smooth plane quartic $B$를 따라 branch된 double cover이다. 
2. 거꾸로 smooth plane quartic $B$를 따라 branch된 $\mathbb{P}^2$의 double cover는 degree $2$의 del Pezzo surface이다. 
3. 1의 상황에서 $X$의 $(-1)$-curve $e$에 대하여 $\varphi(e)$는 $B$의 bitangent이고 $\varphi^{-1}(\varphi(e))=e+e'$이다. 여기에서 $e'\sim-K_X-e$는 $e\cdot e'=2$인 $(-1)$-curve이다. 이는 $\{e,e'\}$ 꼴의 쌍들과 $B$의 bitangent들 사이의 일대일 대응이다. 
:::
::: 증명
1. $\lvert-K_X\rvert$는 base point를 갖지 않고 $h^0(-K_X)=3$이므로 $\varphi:X\rightarrow\mathbb{P}^2$를 정의한다. $\varphi^\ast\mathcal{O}(1)=\mathcal{O}_X(-K_X)$가 ample이므로 $\varphi$는 어떤 curve도 contract하지 않고, 따라서 finite이며 그 degree는 $(-K_X)^2=2$이다. $\varphi_\ast\mathcal{O}_X$의 stalk는 $2$차원 regular local ring 위의 depth $2$인 module이므로 free이다 ([\[가환대수학\] §Auslander-Buchsbaum 공식, ⁋따름정리 5](/ko/math/commutative_algebra/auslander_buchsbaum_formula#cor5){: data-lid="d7jn0" }). 표수가 $2$가 아니므로 trace의 절반이 $\mathcal{O}_{\mathbb{P}^2}\rightarrow\varphi_\ast\mathcal{O}_X$를 split하고, 적당한 $n$에 대하여 $\varphi_\ast\mathcal{O}_X\cong\mathcal{O}_{\mathbb{P}^2}\oplus\mathcal{O}_{\mathbb{P}^2}(-n)$이다. 그럼

    $$3=h^0(X,\mathcal{O}_X(-K_X))=h^0(\mathbb{P}^2,\mathcal{O}(1))+h^0(\mathbb{P}^2,\mathcal{O}(1-n))$$

    이므로 $n\geq2$이고, $1=\rchi(\mathcal{O}_X)=1+\rchi(\mathcal{O}_{\mathbb{P}^2}(-n))$에서 $(n-1)(n-2)=0$이므로 $n=2$이다. $\mathcal{O}(-2)$는 trace가 $0$인 원소들로 이루어지므로, 그 원소들의 제곱은 $\mathcal{O}_{\mathbb{P}^2}$에 속한다. 즉 곱셈은 quartic form $f$에 의하여 주어지고 $X$는

    $$w^2=f(x_0,x_1,x_2)$$

    로 정의된다. 여기에서 $w$는 $\varphi^\ast\mathcal{O}(2)$의 section이다. 표수가 $2$가 아니므로 이 surface는 $w=0$이고 $f$와 그 편미분이 모두 $0$인 점에서만 singular하다. 따라서 $X$가 smooth인 것은 $B=\{f=0\}$이 smooth인 것과 같다. 

2. $B=\{f=0\}$이고 $X$가 $w^2=f$로 주어진다고 하자. $B$가 smooth이므로 $f$는 제곱이 아니고, $X$는 smooth하고 irreducible이다. $R=\{w=0\}$이라 하고, $B$의 점 근방에서 $f,u$를 $\mathbb{P}^2$의 local coordinate라 하면 $w,u$는 $X$의 local coordinate이고 $df\wedge du=2w(dw\wedge du)$이다. 따라서 $K_X\sim\varphi^\ast K_{\mathbb{P}^2}+R$이고, $R$은 $\varphi^\ast\mathcal{O}(2)$의 section $w$의 영점이므로 $\mathcal{O}_X(K_X)\cong\varphi^\ast\mathcal{O}(-1)$이다. $\varphi$가 finite이므로 $-K_X$는 ample이고 $K_X^2=2$이다. 

3. $-K_X\cdot e=1$이므로 $\varphi$는 $e$를 직선 $\ell=\varphi(e)$로 isomorphic하게 보낸다. $\varphi^\ast\ell\in\lvert-K_X\rvert$는 $e$를 포함하므로 $\varphi^\ast\ell=e+e'$이고 $e'\sim-K_X-e$이다. $e$는 $\ell$ 위의 section이므로 $f\vert_\ell=(w\vert_e)^2$은 이차형식의 제곱이고, $B$는 직선을 포함하지 않으므로 이는 $0$이 아니다. 따라서 $\ell\cap B=2p+2q$이다. 거꾸로 $\ell$이 bitangent이면 $f\vert_\ell=g^2$이고 $\varphi^{-1}(\ell)$은 서로 다른 두 curve $w=g$와 $w=-g$의 합이다. 이들은 모두 $\mathbb{P}^1$과 isomorphic하고 $-K_X$와의 intersection number가 $1$이므로 $(-1)$-curve이다. 마지막으로 $e\cdot(-K_X-e)=1+1=2$이다. 
:::

$d=1$이면 $h^0(-K_X)=2$이므로 $\lvert-K_X\rvert$는 pencil이고, $K_X^2=1\neq0$이므로 base point를 갖는다. 

::: 명제 8
$X=X_8$이라 하자. $\lvert-K_X\rvert$의 모든 원소는 irreducible이고 reduced인 arithmetic genus $1$의 curve이고, $\lvert-K_X\rvert$의 base locus는 reduced인 한 점 $x$이다. $x$는 어떤 $E_i$에도 속하지 않고, $p_9=\pi(x)$는 $p_1,\ldots,p_8$을 지나는 모든 cubic이 공유하는 아홉째 점이다. $x$의 blowup $Y$는 $\mathbb{P}^2$의 아홉 점 $p_1,\ldots,p_9$의 blowup이고, $\lvert-K_Y\rvert$는 morphism $Y\rightarrow\mathbb{P}^1$을 정의한다. 
:::
::: 증명
$D\in\lvert-K_X\rvert$에 대하여 $-K_X\cdot D=1$이고 $-K_X$는 ample이므로 $D$는 irreducible이고 reduced이다. $2p_a(D)-2=D^2+K_X\cdot D=0$이므로 $p_a(D)=1$이다. 서로 다른 두 원소 $D,D'$은 공통의 component를 갖지 않고 $D\cdot D'=1$이므로 한 점 $x$에서 transversal하게 만난다. $\lvert-K_X\rvert$는 $D$와 $D'$이 생성하므로 이것이 base locus이다. 

$x\in E_i$라 하자. $E_i$의 다른 한 점을 지나는 $D\in\lvert-K_X\rvert$는 $E_i$와 적어도 두 점에서 만나는데 $D\cdot E_i=1$이므로 $E_i$를 component로 갖는다. $D$는 irreducible이므로 $D=E_i$이고, 이는 $D^2=1$에 모순이다. 따라서 $x$는 $E_i$에 속하지 않고, $p_9=\pi(x)$는 $p_1,\ldots,p_8$과 다른 점이며 $Y$는 $\mathbb{P}^2$의 아홉 점의 blowup이다. $E$를 $x$ 위의 exceptional curve라 하면 $D$와 $D'$의 proper transform은 $-K_X-E\sim-K_Y$에 속하고 서로 만나지 않으므로 $\lvert-K_Y\rvert$는 base point를 갖지 않는다. 
:::

아홉째 점의 존재는 [§평면의 blowup과 linear system, ⁋정리 9](/ko/math/algebraic_surfaces/linear_systems_on_blowups#thm9){: data-lid="cmspw" }의 다른 표현이다. $E$는 $-K_Y\cdot E=1$이므로 $Y\rightarrow\mathbb{P}^1$의 section이다. 

## $(-1)$-curve의 개수

$X=X_r$에서 $(-1)$-curve $e$의 class는 $e^2=K_X\cdot e=-1$을 만족한다. Del Pezzo surface에서는 그 역도 성립한다. 

::: 명제 9
$X=X_r$이라 하자. 

1. $e\in\Pic(X)$가 $e^2=K_X\cdot e=-1$을 만족하면, $\lvert e\rvert$는 하나의 $(-1)$-curve로 이루어진다. 
2. $X$의 $(-1)$-curve는 $E_1,\ldots,E_r$과, 다음의 class를 갖는 curve들이다. 여기에서 $(a;m_1,m_2,\ldots)$는 $aH-\sum m_iE_i$의 $0$이 아닌 $m_i$들을 순서와 관계없이 적은 것이고, 지수는 반복되는 횟수이다. 

    $$(1;1^2),\quad(2;1^5),\quad(3;2,1^6),\quad(4;2^3,1^5),\quad(5;2^6,1^2),\quad(6;3,2^7)$$

3. $X$의 $(-1)$-curve의 개수는 다음과 같다. 

    | $r$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |
    |:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
    | $d$ | $9$ | $8$ | $7$ | $6$ | $5$ | $4$ | $3$ | $2$ | $1$ |
    | 개수 | $0$ | $1$ | $3$ | $6$ | $10$ | $16$ | $27$ | $56$ | $240$ |
:::
::: 증명
1. $\rchi(\mathcal{O}_X(e))=1+\frac{1}{2}(e^2-K_X\cdot e)=1$이다. $(K_X-e)\cdot(-K_X)=-d-1<0$이므로 $h^2(e)=h^0(K_X-e)=0$이고, 따라서 $h^0(e)\geq1$이다. $C\in\lvert e\rvert$라 하면 $-K_X\cdot C=1$이고 $-K_X$가 ample이므로 $C$는 irreducible이고 reduced이다. $C^2=K_X\cdot C=-1$에서 $p_a(C)=0$이므로 $C$는 $(-1)$-curve이다. $C^2<0$이므로 $\lvert e\rvert=\{C\}$이다. 
2. $E_i$가 아닌 $(-1)$-curve의 class를 $aH-\sum m_iE_i$라 하면 $a\geq1$, $m_i\geq0$이다. $i>r$일 때 $m_i=0$으로 놓아 $m_1,\ldots,m_8$을 정의하면

    $$\sum_{i=1}^8m_i=3a-1,\qquad\sum_{i=1}^8m_i^2=a^2+1\tag{2}$$

    이다. Cauchy–Schwarz inequality에서 $(3a-1)^2\leq8(a^2+1)$, 곧 $(a-7)(a+1)\leq0$이다. $a=7$이면 등호가 성립하여 모든 $m_i$가 $\frac{20}{8}$이어야 하므로 모순이고, 따라서 $a\leq6$이다. $a=1$이면 $\sum m_i=\sum m_i^2=2$이므로 $(1;1^2)$이다. $a=2,3,4$이면 식 (2)에서 $\sum(m_i-1)^2$은 각각 $3,2,3$이고 $\sum(m_i-1)$은 각각 $-3,0,3$이다. 따라서 $m_i-1$ 중 $0$이 아닌 것은 각각 $-1$ 셋, $1$과 $-1$ 하나씩, $1$ 셋이다. $a=5,6$이면 $\sum(m_i-2)^2$은 각각 $2,1$이고 $\sum(m_i-2)$는 각각 $-2,1$이므로 $m_i-2$ 중 $0$이 아닌 것은 각각 $-1$ 둘, $1$ 하나이다. 이로부터 위에 적은 class들만 가능하고, 이들은 모두 식 (2)를 만족하므로 1에 의하여 실제로 $(-1)$-curve의 class이다. 
3. $r\leq6$이면 $r+\binom{r}{2}+\binom{r}{5}$이고, $r=6$에서 $6+15+6=27$이다. $r=7$이면 $7+21+21+7=56$이고, $r=8$이면

    $$8+28+56+56+56+28+8=240$$

    이다. 
:::

가령 $(3;2,1^6)$은 한 점에서 singular하고 다른 여섯 점을 지나는 cubic이고, $(6;3,2^7)$은 한 점에서 multiplicity가 $3$이고 나머지 일곱 점에서 $2$인 sextic이다. $\mathbb{P}^1\times\mathbb{P}^1$에서는 모든 curve의 self-intersection number가 음이 아니므로 $(-1)$-curve가 없다. 

$r=7$일 때 [정리 7](#thm7){: data-lid="q036z" }에 의하여 $56$개의 $(-1)$-curve는 branch quartic의 bitangent $28$개 위에 둘씩 놓인다. $\mathbb{K}=\mathbb{C}$이면 모든 smooth plane quartic은 [정리 3](#thm3){: data-lid="c9qzg" }과 [정리 7](#thm7){: data-lid="bch85" }에 의하여 어떤 $X_7$의 branch curve이므로, 이는 smooth plane quartic이 정확히 $28$개의 bitangent를 갖는다는 것의 또 다른 증명을 준다. 이 개수는 [\[곡선의 모듈라이\] §Genus 3 곡선의 moduli, ⁋정리 11](/ko/math/moduli_of_curves/genus_three_curves#thm11){: data-lid="qbpmx" }에서는 odd theta characteristic의 개수로 나타났다. 

$r=4$인 경우는 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋예시 4](/ko/math/intersection_theory/pointed_rational_curves#ex4){: data-lid="q07hx" }의 $\overline{M}_{0,5}$이다. 이는 $\mathbb{P}^1\times\mathbb{P}^1$의 diagonal 위의 세 점의 blowup이다. 첫째 점을 blowup하고 그 점을 지나는 두 ruling의 proper transform을 $p_1,p_2$로 contract하면 $\mathbb{P}^2$를 얻고, 나머지 두 점은 $p_3,p_4$로 간다. 첫째 점의 exceptional curve는 $p_1$과 $p_2$를 지나는 직선으로, diagonal은 $p_3$과 $p_4$를 지나는 직선으로 가고, 앞의 직선은 $p_3,p_4$를, 뒤의 직선은 $p_1,p_2$를 지나지 않는다. 따라서 네 점 중 어느 셋도 한 직선 위에 있지 않고, $\overline{M}_{0,5}$의 열 개의 boundary curve는 $X_4$의 모든 $(-1)$-curve이다. 

## $K^\perp$와 root system

[명제 9](#prop9){: data-lid="30wsp" }에 의하여 $(-1)$-curve의 배치는 lattice $\Pic(X_r)$과 그 원소 $K=K_{X_r}$만으로 결정된다. $r\geq3$이라 하고

$$K^\perp=\{v\in\Pic(X_r)\mid v\cdot K=0\}$$

을 생각하자. $K^2=9-r>0$이고 $\Pic(X_r)$의 signature는 $(1,r)$이므로 $K^\perp$는 rank가 $r$인 negative definite lattice이다. 따라서 $(v,w)=-v\cdot w$는 $K^\perp\otimes\mathbb{R}$의 inner product이다. 

::: 명제 10
$3\leq r\leq8$이라 하고 $\Phi_r=\{\alpha\in K^\perp\mid\alpha^2=-2\}$라 하자. 

1. $\Phi_r$은 inner product $(v,w)=-v\cdot w$에 대하여 $K^\perp\otimes\mathbb{R}$의 root system이다. 
2. $\Phi_r$의 원소는 $E_i-E_j$ ($i\neq j$)와, 다음의 class들과 그 $-1$배이다. 

    $$(1;1^3),\quad(2;1^6),\quad(3;2,1^7)$$

3. $\alpha_0=H-E_1-E_2-E_3$과 $\alpha_i=E_i-E_{i+1}$ ($1\leq i\leq r-1$)은 $\Phi_r$의 simple root들이고 $K^\perp$의 basis이다. 그 Dynkin diagram은 증명 뒤의 그림과 같다. 
:::
::: 증명
우선 둘째 결과를 보이자. $\alpha=aH-\sum m_iE_i\in\Phi_r$이라 하고, 필요하면 부호를 바꾸어 $a\geq0$이라 하자. $m_i$를 $0$으로 연장하면 $\sum_{i=1}^8m_i=3a$, $\sum_{i=1}^8m_i^2=a^2+2$이다. Cauchy–Schwarz inequality에서 $9a^2\leq8(a^2+2)$, 곧 $a\leq4$이고, $a=4$이면 모든 $m_i$가 $\frac{12}{8}$이어야 하므로 모순이다. $a=0$이면 $\alpha=E_i-E_j$이다. $a=1$이면 $\sum m_i=\sum m_i^2=3$이고, $a=2$이면 $\sum m_i=\sum m_i^2=6$이므로 $m_i$는 $0$ 또는 $1$이다. $a=3$이면 $\sum(m_i-1)^2=1$이고 $\sum(m_i-1)=1$이므로 하나의 $m_i$는 $2$, 나머지는 $1$이다. 거꾸로 이들은 모두 $\Phi_r$에 속한다. 

이제 나머지를 보이자. $\alpha_0,\ldots,\alpha_{r-1}$은 모두 $\Phi_r$에 속한다. $v=aH-\sum m_iE_i\in K^\perp$이면 $v-a\alpha_0$은 $E_i$들의 계수의 합이 $0$인 linear combination이므로 $\alpha_1,\ldots,\alpha_{r-1}$의 정수계수 linear combination이다. 따라서 $\alpha_0,\ldots,\alpha_{r-1}$은 $K^\perp$를 생성하고, 그 개수가 rank와 같으므로 basis이다. 특히 $\Phi_r$은 $K^\perp\otimes\mathbb{R}$을 span한다. $\Phi_r$은 definite lattice의 길이가 정해진 vector들의 집합이므로 유한하고, $c\alpha\in\Phi_r$이면 $c^2=1$이다. $\alpha\in\Phi_r$에 대한 reflection은

$$s_\alpha(v)=v+(v\cdot\alpha)\alpha\tag{3}$$

이고, 이는 $\Pic(X_r)$의 isometry이며 $s_\alpha(K)=K$이므로 $\Phi_r$을 보존한다. 마지막으로 $2(\beta,\alpha)/(\alpha,\alpha)=-\beta\cdot\alpha$는 정수이다. 이로써 [\[리 이론\] §근계, ⁋정의 9](/ko/math/lie_theory/root_systems#def9){: data-lid="77kku" }의 조건이 모두 성립한다. 

$\Phi_r^+$를 $a>0$인 root들과 $i<j$인 $E_i-E_j$들의 집합이라 하자. 이는 positive root들의 집합이다. $\Phi_r^+$의 원소가 모두 $\alpha_0,\ldots,\alpha_{r-1}$의 음이 아닌 정수계수 linear combination이라는 것은 다음의 식들에서 나온다. $E_i-E_j=\alpha_i+\cdots+\alpha_{j-1}$이고, $i<j<k$이면

$$H-E_i-E_j-E_k=\alpha_0+(E_1-E_i)+(E_2-E_j)+(E_3-E_k)$$

이며 $1\leq i$, $2\leq j$, $3\leq k$이다. $(2;1^6)$은 여섯 점을 셋씩 나누어 $(1;1^3)$ 꼴 둘의 합으로, $(3;2,1^7)$은 multiplicity가 $2$인 점을 공유하는 $(2;1^6)$과 $(1;1^3)$의 합으로 적을 수 있다. $\alpha_i$들은 linearly independent하므로 이들은 두 positive root의 합이 아니다. 거꾸로 $\alpha_i$가 아닌 positive root는 두 positive root의 합이다. $(2;1^6)$과 $(3;2,1^7)$은 이미 보았고, $j>i+1$이면 $E_i-E_j=(E_i-E_{i+1})+(E_{i+1}-E_j)$이다. $\alpha_0$이 아닌 $H-\sum_{i\in I}E_i$에 대해서는 $i\in I$이고 $i-1\geq1$이 $I$에 속하지 않는 $i$가 있으므로, $i$를 $i-1$로 바꾼 root와 $E_{i-1}-E_i$의 합이다. 따라서 simple root는 $\alpha_0,\ldots,\alpha_{r-1}$이다. ([\[리 이론\] §근계, ⁋정의 15](/ko/math/lie_theory/root_systems#def15){: data-lid="q1v8r" }) 이들 사이의 intersection number는 $\alpha_i\cdot\alpha_{i+1}=1$ ($1\leq i\leq r-2$)과, $r\geq4$일 때의 $\alpha_0\cdot\alpha_3=1$을 제외하면 모두 $0$이다. 
:::

{% diagram Math/Algebraic_Surfaces/Del_Pezzo_Surfaces-1.svg width="22.07em" alt="평면의 r개의 점의 blowup의 simple root들의 Dynkin diagram" %}

$\alpha_0$은 $\alpha_3$과만 이어져 있고, $r=3$이면 $\alpha_0$은 $\alpha_1,\alpha_2$와 분리되어 있다. 따라서 [\[리 이론\] §Borel subgroup, ⁋정리 6](/ko/math/lie_theory/borel_subgroup#thm6){: data-lid="f2ynm" }의 목록에서 $\Phi_3,\ldots,\Phi_8$은 각각

$$A_2\times A_1,\quad A_4,\quad D_5,\quad E_6,\quad E_7,\quad E_8$$

이다. [명제 10](#prop10){: data-lid="yutfc" }에서 root의 개수를 세면 $r(r-1)+2\binom{r}{3}+2\binom{r}{6}$이고 $r=8$이면 여기에 $16$을 더한 것이므로, 순서대로 $8,20,40,72,126,240$이다. $r=8$일 때 root의 개수와 $(-1)$-curve의 개수가 같은 것은 $K^2=1$이기 때문이다. 이 경우 $e\mapsto e+K$는 $(-1)$-curve의 class들과 $\Phi_8$ 사이의 일대일 대응이다. 

식 (3)의 reflection들이 생성하는 group은 Weyl group $W(\Phi_r)$이다. ([\[리 이론\] §근계, ⁋정의 17](/ko/math/lie_theory/root_systems#def17){: data-lid="pqpwa" }) $s_i=s_{\alpha_i}$로 적으면, $1\leq i\leq r-1$일 때 $s_i$는 $E_i$와 $E_{i+1}$을 바꾸고, $s_0$은 $p_1,p_2,p_3$에서의 quadratic Cremona transformation이 주는 basis의 변환이다. ([§평면의 blowup과 linear system, ⁋명제 4](/ko/math/algebraic_surfaces/linear_systems_on_blowups#prop4){: data-lid="dgh7f" }) 

::: 정리 11
$3\leq r\leq8$이라 하고, $G_r$을 $K$를 고정하는 $\Pic(X_r)$의 isometry들의 group이라 하자. 

1. $G_r=W(\Phi_r)$이고, 이는 $s_0,s_1,\ldots,s_{r-1}$로 생성된다. 
2. $G_r$은 $X_r$의 $(-1)$-curve의 class들 위에 transitive하게 작용한다. 
3. $G_3,\ldots,G_8$의 order는 각각

    $$12,\quad120,\quad1920,\quad51840,\quad2903040,\quad696729600$$

    이다. 
:::
::: 증명
$W_r\subseteq G_r$을 $s_0,\ldots,s_{r-1}$이 생성하는 subgroup이라 하자. $G_r$은 [명제 9](#prop9){: data-lid="n1gso" }에 의하여 $(-1)$-curve의 class들의 집합을 보존한다. 

우선 $W_r$이 이 집합 위에 transitive하게 작용함을 보이자. $e=aH-\sum m_iE_i$를 $(-1)$-curve의 class라 하자. $a=0$이면 $e$는 어떤 $E_i$이고, $s_1,\ldots,s_{r-1}$은 $E_i$들의 모든 permutation을 생성한다. $a>0$이라 하고 permutation을 취하여 $m_1\geq m_2\geq\cdots\geq m_r$이라 하자. [명제 9](#prop9){: data-lid="fd0t1" }의 목록에서 가장 큰 세 $m_i$의 합은 $a=1,\ldots,6$일 때 각각 $2,3,4,6,6,7$이므로 언제나 $a$보다 크다. 따라서 $s_0(e)$에서 $H$의 계수 $2a-m_1-m_2-m_3$은 $a$보다 작다. $s_0(e)$는 다시 $(-1)$-curve의 class이므로 이 계수는 음이 아니고, 이 과정을 반복하면 $a=0$인 경우에 이른다. 

다음으로 $E_r$의 stabilizer를 구하자. $E_r$을 고정하는 $g\in G_r$은 $E_r^\perp=\mathbb{Z}H\oplus\bigoplus_{i<r}\mathbb{Z}E_i=\Pic(X_{r-1})$을 보존하고 $K_{X_r}-E_r=K_{X_{r-1}}$을 고정한다. 거꾸로 $\Pic(X_{r-1})$의 이러한 isometry는 $E_r$을 고정하도록 유일하게 확장된다. 따라서 stabilizer는 $G_{r-1}$이다. 여기에서 $G_2$는 같은 방법으로 정의하며, $\Pic(X_2)$의 $(-1)$-curve의 class $E_1$, $E_2$, $L=H-E_1-E_2$ 가운데 $L$만이 다른 둘과 만나므로 $G_2$는 $E_1$과 $E_2$를 바꾸는 $s_1$로 생성되는 order $2$의 group이다. 

이제 $r$에 대한 귀납법으로 $G_r=W_r$임을 보이자. $r=2$일 때 $W_2=\langle s_1\rangle$이라 하면 $G_2=W_2$이다. $g\in G_r$이면 transitivity에 의하여 $wg(E_r)=E_r$인 $w\in W_r$이 존재하고, $wg\in G_{r-1}=W_{r-1}\subseteq W_r$이므로 $g\in W_r$이다. 모든 $s_\alpha$ ($\alpha\in\Phi_r$)는 $G_r$에 속하므로 $W(\Phi_r)=G_r$이다. Order는 orbit의 크기를 곱하여 $6\cdot2=12$, $10\cdot12=120$, $16\cdot120=1920$, $27\cdot1920=51840$, $56\cdot51840=2903040$, $240\cdot2903040=696729600$이다. 
:::

$G_r$은 $\Pic(X_r)$과 그 원소 $K$의 대칭성이고, 그 원소가 $X_r$의 automorphism에서 온다는 보장은 없다. 

## 27개의 직선

$S\subset\mathbb{P}^3$을 smooth cubic surface라 하고, [정리 6](#thm6){: data-lid="j25jd" }에 의하여 이를 평면의 여섯 점의 blowup $X_6$으로 보자. $S$ 위의 직선은 $(-1)$-curve와 같으므로 ([§Castelnuovo의 contraction 정리, ⁋예시 8](/ko/math/algebraic_surfaces/castelnuovo_contraction#ex8){: data-lid="fkwoe" }) [명제 9](#prop9){: data-lid="3ywqs" }에 의하여 $27$개의 직선은 다음과 같다. 

- $E_1,\ldots,E_6$. 
- $p_i$와 $p_j$를 지나는 직선의 proper transform $F_{ij}=H-E_i-E_j$, $15$개. 
- $p_j$를 제외한 다섯 점을 지나는 conic의 proper transform $G_j=2H-\sum_{i\neq j}E_i$, $6$개. 

서로 만나지 않는 여섯 직선의 집합을 *six*라 하고, 두 six $\{e_1,\ldots,e_6\}$과 $\{e_1',\ldots,e_6'\}$이 $e_i\cdot e_j'=1$ ($i\neq j$), $e_i\cdot e_i'=0$을 만족하도록 순서를 붙일 수 있을 때 이 둘을 *double six*라 부른다. 또 $S$와의 교집합이 세 직선의 합인 평면을 *tritangent plane*이라 부른다. 

::: 정리 12
$S$를 smooth cubic surface라 하자. 

1. 서로 다른 두 직선의 intersection number는 다음의 경우에 $1$이고, 그 밖에는 $0$이다. 

    $$E_i\cdot F_{ij}=E_i\cdot G_j=F_{ij}\cdot G_j=1\quad(i\neq j),\qquad F_{ij}\cdot F_{kl}=1\quad(\{i,j\}\cap\{k,l\}=\emptyset)$$

    각 직선은 정확히 $10$개의 다른 직선과 만난다. 
2. Tritangent plane은 $45$개이고, 그 위의 세 직선은 $\{E_i,F_{ij},G_j\}$ ($i\neq j$) $30$개와 $\{F_{ij},F_{kl},F_{mn}\}$ ($\{i,j,k,l,m,n\}=\{1,\ldots,6\}$) $15$개이다. 
3. Six는 $72$개이고, 각각의 six는 정확히 하나의 double six에 속한다. 따라서 double six는 $36$개이다. 
4. $27$개의 직선의 permutation 가운데 서로 만나는지의 여부를 보존하는 것들의 group은 $W(E_6)$과 isomorphic하고, 그 order는 $51840$이다. 
:::
::: 증명
1. 앞의 식은 class로부터 바로 계산된다. $E_i$는 $F_{ij}$ $5$개와 $G_j$ $5$개를 만난다. $G_j$도 같다. $F_{ij}$는 $E_i,E_j,G_i,G_j$와, 나머지 네 점 중 둘을 고른 $F_{kl}$ $6$개를 만난다. 

2. 서로 만나는 두 직선 $L,L'$은 하나의 평면을 결정하고, 이 평면과 $S$의 교집합의 나머지 부분은 class가 $-K_S-L-L'$인 직선 $L''$이다. $E_i+F_{ij}+G_j\sim3H-\sum E_i$이고 $F_{ij}+F_{kl}+F_{mn}\sim3H-\sum E_i$이며, 1에 의하여 서로 만나는 두 직선은 이 가운데 정확히 한 꼴의 세 직선에 함께 속한다. 이들의 개수는 $6\cdot5+15=45$이다. 

3. $3\leq r\leq6$에 대하여, $e_1,\ldots,e_r$이 $X_r$의 서로 만나지 않는 $(-1)$-curve의 class들이면 $g(E_i)=e_i$인 $g\in G_r$이 유일하게 존재함을 보이자. 이러한 $g$는 $K$를 고정하므로 $3H=-K+\sum E_i$의 image를, 따라서 $H$의 image를 결정하여 유일하다. 존재성은 $r$에 대한 귀납법으로 보인다. [정리 11](#thm11){: data-lid="j2wts" }에 의하여 $e_r=E_r$이라 해도 되고, 그럼 $e_1,\ldots,e_{r-1}$은 $\Pic(X_{r-1})$에 속하는 $(-1)$-curve의 class이다. $r\geq4$이면 귀납적 가정에 의하여 $g\in G_{r-1}$을 얻는다. $r=3$이면 $e_1,e_2$는 $E_1,E_2,H-E_1-E_2$ 가운데 서로 만나지 않는 둘이므로 $\{e_1,e_2\}=\{E_1,E_2\}$이고 $g\in G_2$이다. 

    $r=6$에서 이는 순서를 붙인 six들과 $G_6$의 원소들 사이의 일대일 대응이므로 six의 개수는 $51840/6!=72$이다. Double six의 정의에서 $e_j'$은 $e_1,\ldots,e_6$ 가운데 $e_j$를 제외한 다섯과만 만나는 직선이다. $\{E_1,\ldots,E_6\}$의 여섯 직선 중 정확히 다섯과 만나는 직선은 $G_1,\ldots,G_6$뿐이고, 이들은 실제로 $\{E_1,\ldots,E_6\}$과 double six를 이룬다. $G_6$은 six들 위에 transitive하게 작용하므로 모든 six는 정확히 하나의 double six에 속한다. 

4. $G_6$의 원소는 $27$개의 class를 permute하고 intersection number를 보존한다. 직선들의 class는 $\Pic(S)$를 생성하므로 이 작용은 faithful이다. 거꾸로 $\tau$를 만나는지의 여부를 보존하는 permutation이라 하자. 모든 직선의 self-intersection number는 $-1$이므로 $\tau$는 직선들 사이의 intersection number를 모두 보존한다. $\Pic(S)$ 위의 intersection form은 nondegenerate이고 직선들이 $\Pic(S)$를 생성하므로, 직선들의 linear combination $\sum c_LL$이 $\Pic(S)$에서 $0$인 것은 모든 직선 $L'$에 대하여 $\sum c_L(L\cdot L')=0$인 것과 같다. 따라서 $\tau$는 $\Pic(S)$의 isometry $g$로 확장된다. $27$개의 직선의 class의 합은

    $$\sum_iE_i+\sum_{i<j}F_{ij}+\sum_jG_j=27H-9\sum_iE_i=-9K_S$$

    이고 $g$는 이를 고정하므로 $g(K_S)=K_S$, 곧 $g\in G_6$이다. [정리 11](#thm11){: data-lid="enqjz" }에 의하여 $G_6=W(E_6)$이고 그 order는 $51840$이다. 
:::

Double six의 개수 $36$은 $\Phi_6$의 positive root의 개수와 같다. 실제로 $\alpha=2H-\sum E_i\in\Phi_6$에 대하여 $E_i\cdot\alpha=1$이므로 식 (3)에서 $s_\alpha(E_i)=E_i+\alpha=G_i$이다. 즉 $s_\alpha$는 double six의 두 six를 서로 바꾸고, $\pm\alpha$가 이 double six에 대응한다. 

$S$의 한 점을 지나는 직선들은 그 점에서의 접평면에 포함되므로 셋 이하이다. 정확히 세 직선이 지나는 점을 *Eckardt point*라 부른다. 이는 세 직선이 한 점을 공유하는 tritangent plane에 대응하고, 그 개수는 $27$개의 직선의 class만으로는 결정되지 않는다. 

::: 예시 13 (Clebsch diagonal cubic surface)
$\mathbb{K}=\mathbb{C}$라 하고, 좌표의 첨자를 $\mathbb{Z}/5$의 원소로 보아

$$S:\quad\sum_{i\in\mathbb{Z}/5}\x_i=\sum_{i\in\mathbb{Z}/5}\x_i^3=0\quad\subset\mathbb{P}^4$$

를 생각하자. 이는 hyperplane $\sum\x_i=0$에 놓인 cubic surface이다. Singular point에서는 $(x_i^2)_i$가 $(1,\ldots,1)$의 상수배이므로 $x_i=\pm t$이고 $t\neq0$이다. 그러나 다섯 개의 $\pm t$의 합은 $0$이 아니므로 $S$는 smooth이다. Symmetric group $S_5$는 좌표를 바꾸어 $S$에 작용한다. 

우선 $\{m,a,b,c,d\}=\mathbb{Z}/5$에 대하여

$$\x_m=0,\qquad\x_a+\x_b=0,\qquad\x_c+\x_d=0$$

으로 주어지는 $15$개의 직선이 $S$에 포함된다. 이들을 $R_{ab,cd}$로 적자. 이들은 $\mathbb{Q}$ 위에서 정의된다. 나머지 $12$개를 찾기 위하여 $\zeta=e^{2\pi i/5}$이라 하고, $\mathbb{Z}/5$의 permutation $\sigma$에 대하여 $v_\sigma=(\zeta^{\sigma(i)})_i$라 하자. $v=v_\sigma$와 그 켤레 $\overline{v}$에 대하여 $v,\overline{v}$의 성분의 합은 $0$이고, 성분별로 $v^3,v^2\overline{v}=v,v\overline{v}^2=\overline{v},\overline{v}^3$의 성분의 합도 모두 $0$이므로 $v$와 $\overline{v}$를 잇는 직선 $M_\sigma$는 $S$에 포함된다. $M_\sigma$는 복소켤레에 대하여 보존되므로 실수 직선이고, 그 실수점은

$$x_i=\cos\Bigl(\theta+\frac{2\pi\sigma(i)}{5}\Bigr),\qquad\theta\in\mathbb{R}/\pi\mathbb{Z}$$

이다. $\sigma$를 $\pm\sigma+c$로 바꾸어도 $M_\sigma$는 변하지 않는다. 거꾸로 $x_i=0$인 점은 $\theta=\frac{\pi}{2}-\frac{2\pi\sigma(i)}{5}$이고, $\mathbb{R}/\pi\mathbb{Z}$에서 이 다섯 점의 순환 순서는 $-2\sigma(i)\in\mathbb{Z}/5$의 순환 순서와 같다. 따라서 $M_\sigma$는 $\sigma$를 $\pm\sigma+c$ 꼴의 변환을 제외하고 결정하고, 서로 다른 $M_\sigma$는 $120/10=12$개이다. $M_\sigma$ 위에서 어떤 좌표도 항등적으로 $0$이 아니므로 이들은 $R_{ab,cd}$ 꼴이 아니다. 이로써 $15+12=27$개의 직선을 모두 찾았고, 이들은 모두 실수 직선이다. 

$M_\sigma$는 $v+\overline{v}$와 $(v-\overline{v})/(\zeta-\zeta^{-1})$이 span하고, 이들의 성분은 $\mathbb{Q}(\zeta)$의 원소 중 실수이므로 $\mathbb{Q}(\sqrt{5})$에 속한다. 가령 $\sigma=\id$이면 $\gamma=\frac{1+\sqrt{5}}{2}$에 대하여 $M_\sigma$는

$$(2,\gamma^{-1},-\gamma,-\gamma,\gamma^{-1}),\qquad(0,1,\gamma^{-1},-\gamma^{-1},-1)$$

이 span한다. $\sqrt{5}\mapsto-\sqrt{5}$는 $\zeta\mapsto\zeta^2$에서 오므로 $M_\sigma$를 $M_{2\sigma}$로 보내고, $M_{2\sigma}\neq M_\sigma$이다. 따라서 $27$개의 직선은 모두 $\mathbb{Q}(\sqrt{5})$ 위에서 정의되고, 이 중 $\mathbb{Q}$ 위에서 정의되는 것은 $15$개의 $R_{ab,cd}$뿐이다. 

$12$개의 직선 $M_\sigma$는 double six를 이룬다. Permutation $x\mapsto\pm x+c$는 모두 even이므로 $M_\sigma$를 $\sigma$의 부호에 따라 여섯 개씩 나눌 수 있다. $M_\sigma$가 평면 $\x_m=0$과 만나는 점은, $\sigma(m)=0$이 되도록 $\sigma$에 상수를 더하면 $x_i=\sin\frac{2\pi\sigma(i)}{5}$이다. $m$이 아닌 네 좌표는 서로 다르고 $\sigma(a)=-\sigma(b)$일 때 $x_a=-x_b$이므로, 이 점은 평면 $\x_m=0$ 위의 세 직선 $R_{ab,cd}$ 가운데 정확히 하나에 속한다. 각각의 $R_{ab,cd}$는 하나의 $\x_m=0$에만 속하므로 $M_\sigma$는 이들 중 정확히 다섯과 만나고, [정리 12](#thm12){: data-lid="zp5m9" }에 의하여 다른 $M_\tau$들 중 정확히 다섯과 만난다. $\sigma=\id$라 해도 된다. 좌표의 순환 $i\mapsto i+1$은 $M_{\id}$를 보존하고, 이것이 보존하는 $M_\tau$는 $\tau(i)=ki+c$ 꼴의 $M_{\id}$와 $M_{2\id}$뿐이다. $x\mapsto2x$는 odd이므로 나머지 열 개는 부호에 따라 다섯 개씩의 두 orbit으로 나뉘고, $M_{\id}$와 만나는 다섯 직선은 이 둘 중 하나이다. 만일 이것이 부호가 같은 다섯이면, even permutation들의 작용에 의하여 부호가 같은 여섯 직선은 서로 모두 만난다. 이 중 두 직선이 결정하는 평면을 $\Pi$라 하면, 나머지 직선은 각각 $\Pi$에 놓이거나 두 직선의 교점을 지난다. $\Pi$는 그 교점에서의 접평면이므로 뒤의 경우에도 직선은 $\Pi$에 놓이고, cubic curve $\Pi\cap S$가 여섯 직선을 포함하게 되어 모순이다. 따라서 부호가 같은 $M_\sigma$들은 서로 만나지 않고, $M_\sigma$는 부호가 다른 여섯 직선 중 $M_{2\sigma}$를 제외한 다섯과 만난다. 즉 $\sigma$의 부호로 나눈 두 six는 double six이고, $\sqrt{5}\mapsto-\sqrt{5}$는 이 둘을 서로 바꾼다. 

![Clebsch diagonal cubic surface의 실수점과 그 위의 실수 직선 27개](/assets/images/Math/Algebraic_Surfaces/Cubic_Surface_Lines.png){: .align-center width="560px"}

위의 그림은 한 affine chart에서 $S$의 실수점 가운데 원기둥 안에 놓인 부분을 그린 것이다. 빨간 직선 여섯 개와 파란 직선 여섯 개가 $\sigma$의 부호로 나눈 두 six이고, 노란 직선 $15$개가 $R_{ab,cd}$이다. 직선 가운데 곡면 뒤에 놓인 부분은 옅게 비치도록 그렸다. 검은 점은 노란 직선 셋이 한 점에서 만나는 곳으로, 일부는 역시 곡면 뒤에 비쳐 보인다. 

마지막으로 $S$의 Eckardt point를 모두 구하자. 서로 다른 $a,b$에 대하여 평면 $\x_a+\x_b=0$ 위에서 나머지 세 좌표는 합과 세제곱의 합이 $0$이므로 그 곱이 $0$이고, 따라서 이 평면은 세 직선 $R_{ab,cd}$를 포함하는 tritangent plane이다. 이 세 직선은 모두 $x_a=1$, $x_b=-1$이고 나머지 좌표가 $0$인 점을 지나므로 이 점은 Eckardt point이다. 이러한 점은 $10$개이다. 위의 그림에서 검은 점 $7$개가 이러한 점이고, 나머지 셋은 이 affine chart의 무한원에 있다. 평면 $\x_m=0$ 또한 세 직선 $R_{ab,cd}$를 포함하지만, 이 세 직선이 공유하는 점은 모든 좌표가 $0$이어야 하므로 존재하지 않는다. 이제 어떤 $M_\sigma$를 포함하는 tritangent plane을 보자. 부호가 같은 두 $M_\sigma$는 만나지 않으므로 하나의 평면은 부호가 다른 둘까지만 포함할 수 있다. $M_\sigma$를 포함하는 다섯 tritangent plane은 이와 만나는 다섯 $M_\tau$를 모두 포함해야 하므로 각각 $M_\tau$ 하나와 $R=R_{ab,cd}$ 하나를 더 포함하고, 이러한 평면은 $6\cdot5=30$개이다. $30+10+5=45$이므로 이로써 모든 tritangent plane을 보았다. $\sigma(m)=0$이 되도록 $\sigma$를 택하면, $R$과 만나는 $M_\sigma$는 필요하면 $\sigma$를 $-\sigma$로 바꾸어 $(\sigma(a),\sigma(c))$가 $(1,\pm2)$ 또는 $(2,\pm1)$인 넷이고, 그 교점에서 $x_a/x_c$의 값은 각각 $\pm\gamma$와 $\pm\gamma^{-1}$로 모두 다르다. 따라서 $M_\sigma,M_\tau,R$은 한 점을 공유하지 않고, $S$의 Eckardt point는 위의 $10$개뿐이다. 
:::

같은 $\mathbb{K}=\mathbb{C}$ 위에서 Fermat cubic $\x_0^3+\x_1^3+\x_2^3+\x_3^3=0$의 Eckardt point는 더 많다. $\omega^3=1$이고 $i\neq j$일 때 평면 $\x_i+\omega\x_j=0$ 위에서 나머지 두 좌표 $\x_k,\x_l$은 $\x_k^3+\x_l^3=0$을 만족하고, 이는 $\x_k=\x_l=0$인 점을 공유하는 세 직선이다. 이러한 평면과 점은 $18$개이므로 Fermat cubic은 적어도 $18$개의 Eckardt point를 갖는다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[Dol]** I. V. Dolgachev, *Classical algebraic geometry: a modern view*, Cambridge University Press, 2012.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
**[Man]** Yu. I. Manin, *Cubic forms: algebra, geometry, arithmetic*, 2nd ed., North-Holland Mathematical Library 4, North-Holland, 1986.
