---
title: "Degeneracy locus"
description: "Vector bundle 사이의 homomorphism의 rank가 주어진 값 이하로 떨어지는 degeneracy locus를 정의하고, 그 class를 Chern class의 Schur determinant로 나타내는 Thom–Porteous formula를 증명한다. Section들의 종속성, determinantal variety의 degree, surface의 projection에 대한 응용과 symmetric, skew-symmetric인 경우의 공식을 다룬다."
excerpt: "Degeneracy locus의 class와 Thom–Porteous formula, symmetric과 skew-symmetric homomorphism"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/degeneracy_loci
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 25

published: false
---

Rank $f$ vector bundle $\mathcal{F}$의 section $s$는 homomorphism $\mathcal{O}_X\rightarrow\mathcal{F}$와 같고, $s$가 regular section이면 이 homomorphism의 rank가 $0$이 되는 곳인 $Z(s)$는 $c_f(\mathcal{F})$로 나타난다. ([§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="189b4" }) 이번 글에서는 이를 임의의 vector bundle 사이의 homomorphism $\varphi:\mathcal{E}\rightarrow\mathcal{F}$의 rank가 주어진 정수 $r$ 이하가 되는 곳으로 일반화한다. Rank에 대한 조건은 하나의 bundle의 section이 $0$이 된다는 조건으로 쓰이지 않지만, $\varphi$의 kernel에 포함되는 부분공간을 함께 생각하면 Grassmann bundle 위에서는 그러한 조건이 된다. 우리는 이 zero scheme의 class를 구한 뒤, Grassmann bundle의 pushforward 공식을 사용하여 이를 $X$로 내린다. 

## Degeneracy locus의 scheme 구조

Scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$와 rank $f$ vector bundle $\mathcal{F}$, 그리고 homomorphism $\varphi:\mathcal{E}\rightarrow\mathcal{F}$를 생각하자. $\mathcal{E}$와 $\mathcal{F}$가 모두 trivial인 affine open subset에서 $\varphi$는 $f\times e$ matrix로 주어진다. 

::: 정의 1
정수 $0\leq r\leq\min(e,f)$에 대하여, 국소적으로 $\varphi$의 matrix의 모든 $(r+1)\times(r+1)$ minor로 생성되는 ideal이 정의하는 $X$의 closed subscheme을 $\varphi$의 *degeneracy locus*라 부르고 $D_r(\varphi)$로 적는다. 
:::

$r<f$이면 이 ideal은 국소적으로 $\coker\varphi$의 $f-r-1$번째 Fitting ideal이고, 이는 presentation의 선택에 의존하지 않는다. ([\[가환대수학\] §Fitting 아이디얼, ⁋정리 3](/ko/math/commutative_algebra/fitting_ideals#thm3){: data-lid="gfnom" }) $r=f$이면 이 ideal은 $0$이다. 따라서 이 정의는 trivialization의 선택에 의존하지 않는다. $D_r(\varphi)$의 closed point는 fiber 사이의 선형사상 $\varphi(x):\mathcal{E}(x)\rightarrow\mathcal{F}(x)$의 rank가 $r$ 이하인 $x$들이고, $D_0(\varphi)$는 $\varphi$를 $\mathcal{E}^\vee\otimes\mathcal{F}$의 section으로 본 것의 zero scheme이다. $r=\min(e,f)$이면 $D_r(\varphi)=X$이다. 또 정의로부터 임의의 morphism $\psi:X'\rightarrow X$에 대하여 $D_r(\psi^\ast\varphi)=\psi^{-1}(D_r(\varphi))$이고, matrix의 transpose를 취하면 $D_r(\varphi^\vee)=D_r(\varphi)$이다. 

모든 degeneracy locus는 국소적으로 하나의 예로부터 얻어진다. $f\times e$ matrix들의 공간 $\mathbb{A}^{ef}$ 위에는 tautological homomorphism $\Phi:\mathcal{O}^{\oplus e}\rightarrow\mathcal{O}^{\oplus f}$가 존재하고, 이는 각각의 점 $M$에서 matrix $M$으로 주어진다. 이 때 $V_r=D_r(\Phi)\subseteq\mathbb{A}^{ef}$를 *determinantal variety*라 부른다. 우리는 $(r+1)\times(r+1)$ minor들이 생성하는 $\mathbb{K}[\x_{ij}]$의 ideal이 prime ideal이고 그 quotient ring이 Cohen–Macaulay라는 Hochster–Eagon의 결과를 증명 없이 사용한다. 즉 $V_r$은 Cohen–Macaulay인 variety이다. 

$V_r$은 singular일 수 있지만, matrix와 그 kernel에 포함되는 부분공간의 쌍을 생각하면 이를 smooth variety로 바꿀 수 있다. 

::: 보조정리 2
$d=e-r$이라 하고 다음의 closed subscheme 

$$Z_r=\{(M,K)\mid M\vert_K=0\}\subseteq\mathbb{A}^{ef}\times\Gr(d,e)$$

를 universal subbundle $\mathcal{S}$에 대한 합성 $\mathcal{S}\rightarrow\mathcal{O}^{\oplus e}\overset{\Phi}{\rightarrow}\mathcal{O}^{\oplus f}$가 정의하는 $(\mathcal{S}^\vee)^{\oplus f}$의 section의 zero scheme으로 정의하자. 그럼 다음이 성립한다. 

1. $Z_r$은 $\mathbb{A}^{ef}\times\Gr(d,e)$에서 codimension $df$인 smooth variety이고, 위의 section은 regular section이다. 
2. Projection은 전사인 proper morphism $\eta:Z_r\rightarrow V_r$을 유도하고, $V_{-1}=\emptyset$이라 하면 $\eta$는 $V_r\setminus V_{r-1}$ 위에서 isomorphism이다. 특히 $V_r$의 codimension은 $(e-r)(f-r)$이고 $\eta_\ast[Z_r]=[V_r]$이다. 
:::
::: 증명
1. $\mathcal{S}$가 trivial인 $\Gr(d,e)$의 open subset $U$에서 위의 section의 $df$개의 성분은 $M$의 성분들에 대한 일차식이고, $\mathcal{S}$가 $\mathcal{O}^{\oplus e}$의 subbundle이므로 이 일차식들은 $U$의 모든 점에서 일차독립이다. 따라서 $Z_r$은 universal quotient bundle $\mathcal{Q}$에 대한 vector bundle $(\mathcal{Q}^\vee)^{\oplus f}$의 total space이고, 이는 smooth variety이며 codimension은 $df$이다. Smooth variety의 local ring은 Cohen–Macaulay이므로 rank가 $df$인 bundle의 이 section은 regular section이다. ([\[가환대수학\] §Cohen-Macaulay 환, ⁋정리 4](/ko/math/commutative_algebra/cohen_macaulay_rings#thm4){: data-lid="0zsfl" })
2. $Z_r$ 위에서 $\Phi$는 rank $r$ bundle $\mathcal{Q}$를 지나므로 $\Phi$의 $(r+1)\times(r+1)$ minor는 모두 $0$이다. 따라서 projection은 $Z_r$을 $V_r$로 옮긴다. $M$의 rank가 $r$ 이하이면 $\dim\ker M\geq d$이므로 $\eta$는 전사이고, $\Gr(d,e)$가 proper이므로 $\eta$도 proper이다. 

    $V_r\setminus V_{r-1}$에서는 국소적으로 어떤 $r\times r$ minor가 가역이다. 이 때 가역인 행과 열의 연산으로 $\Phi$를 $I_r\oplus\Phi'$의 꼴로 바꿀 수 있고, $\Phi'$의 성분들은 이 matrix의 $(r+1)\times(r+1)$ minor이므로 $0$이다. 따라서 $V_r\setminus V_{r-1}$에서 $\ker\Phi$는 $\mathcal{O}^{\oplus e}$의 rank $d$ subbundle이고, Grassmannian의 universal property에 의하여 $M\mapsto(M,\ker M)$은 $\eta$의 inverse인 morphism이다. $V_r\setminus V_{r-1}$은 $V_r$의 공집합이 아닌 open subset이므로 $\eta$는 birational이고, 

    $$\dim V_r=ef+d(e-d)-df=ef-(e-r)(f-r)$$

    이다. 
:::

이 구성은 임의의 $\varphi:\mathcal{E}\rightarrow\mathcal{F}$에 대해서도 할 수 있다. 앞으로 $X$가 pure dimension $n$이라 하고 $d=e-r$, $m=n-(e-r)(f-r)$이라 하자. Grassmann bundle $\rho:\Gr(d,\mathcal{E})\rightarrow X$의 universal subbundle $\mathcal{S}$에 대하여, 합성 $\mathcal{S}\rightarrow\rho^\ast\mathcal{E}\rightarrow\rho^\ast\mathcal{F}$는 rank $df$ vector bundle $\mathcal{S}^\vee\otimes\rho^\ast\mathcal{F}$의 section $s_\varphi$를 정의한다. $d=0$이거나 $d=e$이면 $\rho$는 $X$의 identity로 둔다. [보조정리 2](#lem2){: data-lid="x1vmb" }의 증명에서와 같이 $\rho$는 $Z(s_\varphi)$를 $D_r(\varphi)$ 위로 옮기므로 다음의 diagram 

{% diagram Math/Intersection_Theory/Degeneracy_Loci-1.svg width="11.84em" alt="degeneracy locus와 Grassmann bundle" %}

을 얻는다. 여기서 $i$와 $j$는 closed embedding이고 $\eta$는 전사인 proper morphism이다. $x\in D_r(\varphi)$ 위의 $\eta$의 fiber는 $\ker\varphi(x)$의 $d$차원 부분공간들로 이루어지므로 이 diagram은 일반적으로 cartesian이 아니다. 

::: 정의 3
위의 상황에서 $E=\mathcal{S}^\vee\otimes\rho^\ast\mathcal{F}$의 zero section의 Gysin map이 section $s_\varphi$에 대하여 정의하는 class $0_E^![\Gr(d,\mathcal{E})]\in A_m(Z(s_\varphi))$의 pushforward 

$$\mathbf{D}_r(\varphi)=\eta_\ast0_E^![\Gr(d,\mathcal{E})]\in A_m(D_r(\varphi))$$

를 $\varphi$의 *degeneracy class*라 부른다. 
:::

$\Gr(d,\mathcal{E})$는 pure dimension $n+d(e-d)=n+dr$이고 $E$의 rank는 $df$이므로 이 class의 차원은 $n+dr-df=m$이다. $D_r(\varphi)$의 차원이 $m$보다 크거나 $D_r(\varphi)=X$인 경우에도 $\mathbf{D}_r(\varphi)$는 정의되고, $D_r(\varphi)=\emptyset$이면 이는 $0$이다. $\mathbf{D}_r(\varphi)$는 다음의 의미에서 $\varphi$의 pullback과 맞는다. 

::: 명제 4
$X'$이 pure dimensional scheme이라 하자. 

1. $\psi:X'\rightarrow X$가 relative dimension을 갖는 flat morphism이면 $\mathbf{D}_r(\psi^\ast\varphi)=\psi^\ast\mathbf{D}_r(\varphi)$이다. 
2. $\iota:X'\rightarrow X$가 regular embedding이면 $\mathbf{D}_r(\iota^\ast\varphi)=\iota^!\mathbf{D}_r(\varphi)$이다. 
:::
::: 증명
$X'$ 위의 Grassmann bundle은 $G'=\Gr(d,\mathcal{E})\times_XX'$이고, 그 위의 section과 zero scheme은 모두 $\Gr(d,\mathcal{E})$ 위의 것의 pullback이다. $E'=E\times_XX'$의 zero section은 $E$의 zero section의 base change이고 이들은 모두 codimension $df$의 regular embedding이므로, $G'$ 위의 class에 대하여 $0_{E'}^!=0_E^!$이다. ([§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="5r3wl" }) 

1. $[\Gr(d,\mathcal{E})]$의 flat pullback은 $[G']$이고, $0_E^!$과 $\eta_\ast$는 모두 flat pullback과 교환한다. ([§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="6plch" }, [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="9bi5a" }) 
2. $\rho$가 flat이므로 $G'\rightarrow\Gr(d,\mathcal{E})$는 $\iota$와 같은 codimension의 regular embedding이고, 따라서 $\iota^![\Gr(d,\mathcal{E})]=[G']$이다. ([§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="1d2fy" }) $\iota^!$은 $\eta_\ast$, $0_E^!$과 각각 교환한다. ([§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="a74lc" }, [§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="h9wqx" }) 
:::

::: 정리 5
$X$가 pure dimension $n$인 scheme이고 $m=n-(e-r)(f-r)$이라 하자. 

1. $D_r(\varphi)$의 모든 irreducible component의 차원은 $m$ 이상이다. 
2. $D_r(\varphi)$가 pure dimension $m$이면, $\mathbf{D}_r(\varphi)$는 $D_r(\varphi)$의 모든 irreducible component를 양의 계수로 포함하는 $m$-cycle이다. 
3. $D_r(\varphi)$가 pure dimension $m$이고 $X$가 Cohen–Macaulay이면, $D_r(\varphi)$도 Cohen–Macaulay이고 $\mathbf{D}_r(\varphi)=[D_r(\varphi)]$이다. 
:::
::: 증명
Vector bundle $\mathcal{E}^\vee\otimes\mathcal{F}$의 total space를 $p:H\rightarrow X$라 하고, $H$ 위의 tautological homomorphism을 $\Phi_H:p^\ast\mathcal{E}\rightarrow p^\ast\mathcal{F}$, $\mathcal{V}=D_r(\Phi_H)$라 하자. $\mathcal{E}$와 $\mathcal{F}$가 trivial인 open subset $U\subseteq X$ 위에서 $H=U\times\mathbb{A}^{ef}$이고, $\Phi_H$는 $\Phi$의 $\pr_2$를 따른 pullback이므로 $\mathcal{V}=U\times V_r$이다. 따라서 $\mathcal{V}$는 pure dimension $n+ef-(e-r)(f-r)$이다. 

우선 $\mathbf{D}_r(\Phi_H)=[\mathcal{V}]$임을 보이자. 양변은 모두 $\mathcal{V}$와 같은 차원의 class이고 이 차원의 Chow group은 $\mathcal{V}$의 irreducible component들을 basis로 갖는 free abelian group이므로, 이 등식은 $X$의 open covering 위에서 확인하면 된다. $\mathbb{A}^{ef}$ 위에서는 [보조정리 2](#lem2){: data-lid="0o1ec" }와 [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="ffu9v" }에 의하여 $\mathbf{D}_r(\Phi)=\eta_\ast[Z_r]=[V_r]$이고, $\pr_2:U\times\mathbb{A}^{ef}\rightarrow\mathbb{A}^{ef}$는 relative dimension $n$의 flat morphism이므로 [명제 4](#prop4){: data-lid="yh1v1" }에 의하여 $\mathbf{D}_r(\Phi_H\vert_U)=\pr_2^\ast[V_r]=[U\times V_r]$이다. 

이제 $\varphi$를 $H$의 section $\varphi:X\rightarrow H$로 보자. 이는 codimension $ef$의 regular embedding이고 ([§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="0vps4" }) $\Phi_H$의 이 section을 따른 pullback은 $\varphi$ 자신이다. 따라서 $D_r(\varphi)=\varphi^{-1}(\mathcal{V})$이고 [명제 4](#prop4){: data-lid="5l71t" }에 의하여 

$$\mathbf{D}_r(\varphi)=\varphi^![\mathcal{V}]\tag{1}$$

이다. 

1. $D_r(\varphi)$는 pure dimension $m+ef$인 $\mathcal{V}$에서 국소적으로 $ef$개의 식으로 정의된다. 
2. $\mathcal{V}$의 irreducible component $\mathcal{V}_l$의 중복도를 $m_l$이라 하면 $\varphi^![\mathcal{V}]=\sum_lm_l\varphi^![\mathcal{V}_l]$이다. $D_r(\varphi)$의 irreducible component $Z$는 어떤 $\mathcal{V}_l$에 포함되고, 그러한 $l$에 대하여 $\varphi^{-1}(\mathcal{V}_l)$의 $m$차원 irreducible component이다. [§Regular embedding의 intersection product, ⁋명제 5](/ko/math/intersection_theory/intersection_products#prop5){: data-lid="m9v6n" }의 넷째 결과에 의하여 $\varphi^![\mathcal{V}_l]$에서의 $[Z]$의 계수는 양수이다. 
3. $X$와 $V_r$이 Cohen–Macaulay이므로 국소적으로 이들의 곱인 $\mathcal{V}$도 Cohen–Macaulay이다. $D_r(\varphi)$를 정의하는 $ef$개의 식은 $\mathcal{V}$의 local ring의 차원을 $ef$만큼 낮추므로 regular sequence를 이룬다. ([\[가환대수학\] §Cohen-Macaulay 환, ⁋정리 4](/ko/math/commutative_algebra/cohen_macaulay_rings#thm4){: data-lid="o1o05" }) 따라서 $D_r(\varphi)$는 Cohen–Macaulay이고 ([\[가환대수학\] §Cohen-Macaulay 환, ⁋따름정리 6](/ko/math/commutative_algebra/cohen_macaulay_rings#cor6){: data-lid="ggq0q" }) $D_r(\varphi)\rightarrow\mathcal{V}$는 $\varphi$와 같은 codimension $ef$의 regular embedding이다. [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="51fs9" }에 의하여 식 (1)의 우변은 $[D_r(\varphi)]$이다. 
:::

첫째 결과에 의하여 $(e-r)(f-r)$은 $D_r(\varphi)$의 codimension의 최댓값이고, 이를 $D_r(\varphi)$의 기대되는 codimension이라 부르자. $X$가 Cohen–Macaulay라는 조건은 셋째 결과에서 생략할 수 없다. $e=1$, $r=0$이면 $D_0(\varphi)$는 $\mathcal{E}^\vee\otimes\mathcal{F}$의 section의 zero scheme이고, [§Segre class와 Chern class, ⁋예시 13](/ko/math/intersection_theory/chern_classes#ex13){: data-lid="ma7ru" }에서는 $\mathbf{D}_0(\varphi)=4[v]$이지만 $[D_0(\varphi)]=5[v]$이다. 

## Thom–Porteous formula

이제 $\mathbf{D}_r(\varphi)$의 $A_m(X)$에서의 image를 계산하자. 두 vector bundle $\mathcal{E}$, $\mathcal{F}$에 대하여 $c(\mathcal{F}-\mathcal{E})=c(\mathcal{F})s(\mathcal{E})$라 하고, 그 degree $l$ 성분을 $c_l(\mathcal{F}-\mathcal{E})$로 적는다. $c(\mathcal{E})s(\mathcal{E})=1$이므로 이는 $c(\mathcal{F})/c(\mathcal{E})$이다. 정수들의 sequence $\lambda=(\lambda_1,\ldots,\lambda_d)$에 대한 [§Grassmann bundle과 flag bundle, ⁋정의 5](/ko/math/intersection_theory/grassmann_bundles#def5){: data-lid="vk8pw" }의 Schur determinant를 사용하면 $\Delta_\lambda(c(\mathcal{F}-\mathcal{E}))=\det(c_{\lambda_i+j-i}(\mathcal{F}-\mathcal{E}))_{1\leq i,j\leq d}$이다. 모든 성분이 $l$인 길이 $d$의 sequence는 $(l^d)$로 적는다. 

[정의 3](#def3){: data-lid="sw8br" }의 zero scheme의 class는 $\mathcal{S}^\vee\otimes\rho^\ast\mathcal{F}$의 top Chern class이므로, 우선 이를 Schur determinant로 나타내야 한다. 

::: 보조정리 6
Scheme $Y$ 위의 rank $d$ vector bundle $\mathcal{A}$와 rank $f$ vector bundle $\mathcal{B}$에 대하여 다음의 식 

$$c_{df}(\mathcal{A}^\vee\otimes\mathcal{B})=\Delta_{(f^d)}(c(\mathcal{B}-\mathcal{A}))$$

이 성립한다. 
:::
::: 증명
$\mathcal{A}$와 $\mathcal{B}$의 Chern root를 각각 $x_1,\ldots,x_d$, $y_1,\ldots,y_f$라 하면 좌변은 $\prod_{k=1}^d\prod_{l=1}^f(y_l-x_k)$이다. ([§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="ycixf" }) 따라서 $x_k$와 $y_l$을 변수로 보고 $\mathbb{Z}[x_1,\ldots,x_d,y_1,\ldots,y_f]$에서 등식을 보이면 된다. $u_l$을 

$$\sum_lu_l\t^l=\frac{\prod_{l=1}^f(1+y_l\t)}{\prod_{k=1}^d(1+x_k\t)}$$

으로 정의하고 $U=(u_{f+j-i})_{1\leq i,j\leq d}$라 하면 우변은 $\det U$이다. $p_{jk}$를 $\prod_{l\neq k}(1+x_l\t)$에서의 $\t^{d-j}$의 계수라 하고 $P=(p_{jk})_{1\leq j,k\leq d}$라 하자. 그럼 $UP$의 $(i,k)$ 성분 $\sum_ju_{f+j-i}p_{jk}$는 다음의 식 

$$\frac{\prod_{l=1}^f(1+y_l\t)}{1+x_k\t}$$

의 $\t^{f+d-i}$의 계수이다. $e_a$를 $y_1,\ldots,y_f$의 elementary symmetric polynomial이라 하면, $f+d-i\geq f$이므로 이 계수는 

$$\sum_{a=0}^fe_a(-x_k)^{f+d-i-a}=(-x_k)^{d-i}\prod_{l=1}^f(y_l-x_k)$$

이다. 따라서 

$$\det U\cdot\det P=\det\bigl((-x_k)^{d-i}\bigr)_{i,k}\cdot\prod_{k=1}^d\prod_{l=1}^f(y_l-x_k)\tag{2}$$

이다. $P$는 $y_l$들에 의존하지 않고, $f=0$인 경우 $U=(u_{j-i})$는 대각성분이 $1$인 upper triangular matrix이므로 식 (2)는 $\det P=\det((-x_k)^{d-i})$가 된다. 이는 $0$이 아닌 Vandermonde 행렬식이므로 일반적인 $f$에 대한 식 (2)에서 이를 소거하면 원하는 식을 얻는다. 
:::

::: 보조정리 7
$X$ 위의 rank $e$ vector bundle $\mathcal{E}$와 rank $f$ vector bundle $\mathcal{F}$, 그리고 Grassmann bundle $\rho:\Gr(d,\mathcal{E})\rightarrow X$를 생각하자. 임의의 정수들의 sequence $\lambda=(\lambda_1,\ldots,\lambda_d)$와 $\alpha\in A_\ast(X)$에 대하여 다음의 식 

$$\rho_\ast\bigl(\Delta_\lambda(c(\rho^\ast\mathcal{F}-\mathcal{S}))\cap\rho^\ast\alpha\bigr)=\Delta_\mu(c(\mathcal{F}-\mathcal{E}))\cap\alpha,\qquad\mu_i=\lambda_i-(e-d)$$

이 성립한다. 
:::
::: 증명
$d=0$이거나 $d=e$이면 $\rho$는 identity이고 $\mu$에 대한 식은 정의 그대로이므로 $1\leq d\leq e-1$이라 하자. 먼저 $\mathcal{F}=0$인 경우를 보이자. $\lambda$가 partition이면 이는 [§Grassmann bundle과 flag bundle, ⁋정리 8](/ko/math/intersection_theory/grassmann_bundles#thm8){: data-lid="1dy1c" }의 둘째 결과이다. $\Delta_\lambda$의 $i$번째 행은 $\lambda_i-i$에만 의존하므로, $\lambda_1-1,\ldots,\lambda_d-d$ 가운데 같은 것이 있으면 $\Delta_\lambda$와 $\Delta_\mu$는 모두 $0$이다. 이들이 모두 다르면 행들을 재배열하여 이 수들이 감소하도록 할 수 있고, 이 재배열은 $\Delta_\lambda$와 $\Delta_\mu$에 같은 부호를 곱한다. 재배열한 뒤에는 $\lambda_1\geq\cdots\geq\lambda_d$이다. $\lambda_d\geq0$이면 $\lambda$는 partition이다. $\lambda_d<0$이면 $\Delta_\lambda$의 마지막 행의 성분들의 index $\lambda_d+j-d$는 모두 음수이므로 $\Delta_\lambda=0$이고, $\mu_d\leq\lambda_d$이므로 $\Delta_\mu=0$이다. 

일반적인 경우, $c_l(\rho^\ast\mathcal{F}-\mathcal{S})=\sum_{a=0}^fc_a(\rho^\ast\mathcal{F})s_{l-a}(\mathcal{S})$를 각각의 행에 대입하고 행렬식의 multilinearity를 사용하면 

$$\Delta_\lambda(c(\rho^\ast\mathcal{F}-\mathcal{S}))=\sum_{a_1,\ldots,a_d=0}^fc_{a_1}(\rho^\ast\mathcal{F})\cdots c_{a_d}(\rho^\ast\mathcal{F})\Delta_{(\lambda_1-a_1,\ldots,\lambda_d-a_d)}(s(\mathcal{S}))$$

이다. 여기에 projection formula와 앞의 경우를 적용하면 각각의 $\Delta_{(\lambda_i-a_i)}(s(\mathcal{S}))$는 $\Delta_{(\mu_i-a_i)}(s(\mathcal{E}))$로 바뀌고, 같은 전개를 $c(\mathcal{F}-\mathcal{E})$에 대하여 거꾸로 적용하면 주장을 얻는다. 
:::

::: 정리 8 (Thom–Porteous formula)
Pure dimension $n$인 scheme $X$ 위의 rank $e$ vector bundle $\mathcal{E}$, rank $f$ vector bundle $\mathcal{F}$ 사이의 homomorphism $\varphi:\mathcal{E}\rightarrow\mathcal{F}$와 $0\leq r\leq\min(e,f)$에 대하여, $i:D_r(\varphi)\rightarrow X$를 closed embedding이라 하면 $A_{n-(e-r)(f-r)}(X)$에서 다음의 식 

$$i_\ast\mathbf{D}_r(\varphi)=\Delta_{((f-r)^{e-r})}(c(\mathcal{F}-\mathcal{E}))\cap[X]$$

이 성립한다. 특히 $X$가 Cohen–Macaulay이고 $D_r(\varphi)$의 codimension이 $(e-r)(f-r)$이면 우변은 $[D_r(\varphi)]$이다. 
:::
::: 증명
$d=e-r$이라 하자. $i\circ\eta=\rho\circ j$이므로 [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="ty0fp" }과 [보조정리 6](#lem6){: data-lid="9amhg" }에 의하여 

$$\begin{aligned}i_\ast\mathbf{D}_r(\varphi)&=\rho_\ast j_\ast0_E^![\Gr(d,\mathcal{E})]\\&=\rho_\ast\bigl(c_{df}(\mathcal{S}^\vee\otimes\rho^\ast\mathcal{F})\cap\rho^\ast[X]\bigr)\\&=\rho_\ast\bigl(\Delta_{(f^d)}(c(\rho^\ast\mathcal{F}-\mathcal{S}))\cap\rho^\ast[X]\bigr)\end{aligned}$$

이다. $e-d=r$이므로 [보조정리 7](#lem7){: data-lid="b0dr4" }에 의하여 마지막 식은 $\Delta_{((f-r)^d)}(c(\mathcal{F}-\mathcal{E}))\cap[X]$이다. 나머지 주장은 [정리 5](#thm5){: data-lid="q4p46" }의 셋째 결과이다. 
:::

우변은 $c(\mathcal{F}-\mathcal{E})$, 즉 $\mathcal{E}$와 $\mathcal{F}$만으로 정해지고 $\varphi$에는 의존하지 않는다. 따라서 이 class가 $0$이 아니면 임의의 $\varphi:\mathcal{E}\rightarrow\mathcal{F}$에 대하여 $D_r(\varphi)\neq\emptyset$이다. 

$\mathcal{E}$가 trivial이고 $r=e-1$이면 행렬식은 하나의 Chern class가 된다. 

::: 따름정리 9
$\mathcal{F}$를 pure dimension $n$인 Cohen–Macaulay scheme $X$ 위의 rank $f$ vector bundle이라 하고, $1\leq p\leq f$에 대하여 $s_1,\ldots,s_p$를 $\mathcal{F}$의 section이라 하자. 이들이 정의하는 $\mathcal{O}_X^{\oplus p}\rightarrow\mathcal{F}$의 degeneracy locus $D_{p-1}$, 즉 $s_1,\ldots,s_p$가 일차종속인 점들의 scheme의 codimension이 $f-p+1$이면 

$$[D_{p-1}]=c_{f-p+1}(\mathcal{F})\cap[X]$$

이다. 
:::
::: 증명
$e=p$, $r=p-1$이므로 [정리 8](#thm8){: data-lid="mi9l3" }의 행렬식은 $1\times1$ 행렬식 $c_{f-p+1}(\mathcal{F})$이다. 
:::

$p=1$이면 이는 regular section의 zero scheme에 대한 결과이고, $p=f$이면 $D_{f-1}$은 $\bigwedge^f\mathcal{F}$의 section $s_1\wedge\cdots\wedge s_f$의 zero scheme이다. 

## 일반적인 homomorphism

위의 결과들을 적용하려면 $D_r(\varphi)$가 기대되는 codimension을 갖는지를 알아야 한다. $\mathcal{E}^\vee\otimes\mathcal{F}$가 충분히 많은 section을 가지면 이는 일반적인 $\varphi$에 대하여 성립한다. 

::: 명제 10
$X$를 pure dimension $n$인 scheme이라 하고, 유한차원 부분공간 $W\subseteq\Gamma(X,\mathcal{E}^\vee\otimes\mathcal{F})$가 $\mathcal{E}^\vee\otimes\mathcal{F}$를 globally generate한다고 하자. 그럼 일반적인 $\varphi\in W$에 대하여 $D_r(\varphi)$는 공집합이거나 pure dimension $n-(e-r)(f-r)$이다. 
:::
::: 증명
$H$와 $\mathcal{V}$를 [정리 5](#thm5){: data-lid="5b9cv" }의 증명에서와 같이 정의하자. 가정에 의하여 evaluation $X\times W\rightarrow H$는 $X$ 위의 vector bundle 사이의 전사인 homomorphism이므로 relative dimension $\dim W-ef$의 flat morphism이다. 따라서 $\mathcal{V}$의 preimage $\mathcal{W}\subseteq X\times W$는 공집합이거나 pure dimension $\dim W+n-(e-r)(f-r)$이고, projection $\mathcal{W}\rightarrow W$의 $\varphi$ 위의 fiber는 $D_r(\varphi)$이다. $\mathcal{W}$의 각각의 irreducible component의 일반적인 fiber는 공집합이거나 차원이 $n-(e-r)(f-r)$이므로, 일반적인 $\varphi$에 대하여 $D_r(\varphi)$의 차원은 $n-(e-r)(f-r)$ 이하이다. 반대쪽 부등식은 [정리 5](#thm5){: data-lid="vvz8i" }의 첫째 결과이다. 
:::

::: 예시 11
$f\times e$ matrix들의 projective space $\mathbb{P}^{ef-1}$ 위에서 tautological matrix는 homomorphism $\mathcal{O}^{\oplus e}\rightarrow\mathcal{O}(1)^{\oplus f}$를 정의하고, $1\leq r\leq\min(e,f)$이면 그 $D_r$은 $V_r$의 projectivization $\mathbb{P}(V_r)$이다. $c(\mathcal{O}(1)^{\oplus f})=(1+h)^f$이므로 [정리 8](#thm8){: data-lid="ejavi" }에 의하여 

$$\deg\mathbb{P}(V_r)=\det\Biggl(\binom{f}{f-r+j-i}\Biggr)_{1\leq i,j\leq e-r}$$

이다. $r=e-1$이면 이는 $\binom{f}{e-1}$이고, 특히 $e=f$이면 determinant의 degree $e$이다. $e=f=3$, $r=1$이면 $\binom{3}{2}^2-\binom{3}{3}\binom{3}{1}=6$이고, 이는 Segre embedding $\mathbb{P}^2\times\mathbb{P}^2\rightarrow\mathbb{P}^8$의 image의 degree $\binom{4}{2}$와 같다. 

$\mathbb{P}^3$ 위의 일반적인 linear form들을 성분으로 갖는 $4\times3$ matrix를 생각하자. [명제 10](#prop10){: data-lid="hm8cq" }에 의하여 그 $3\times3$ minor들이 정의하는 scheme $D_2$는 codimension $2$이고, 그 degree는 $\binom{4}{2}=6$이다. 이는 [§Blowup의 Chow ring, ⁋예시 7](/ko/math/intersection_theory/chow_rings_of_blowups#ex7){: data-lid="0wv2g" }의 space curve의 degree를 resolution을 사용하지 않고 얻은 것이다. 
:::

$X$와 $Y$가 smooth variety이고 $\varphi:X\rightarrow Y$가 morphism이면, 미분 $\dd{\varphi}:T_X\rightarrow\varphi^\ast T_Y$의 degeneracy locus는 $\varphi$가 정해진 정도로 퇴화하는 점들로 이루어진다. $\dim X=n$, $\dim Y=l$이라 하면 $D_r(\dd{\varphi})$의 기대되는 codimension은 $(n-r)(l-r)$이고, 이 codimension을 갖는 경우 그 class는 $\Delta_{((l-r)^{n-r})}(c(\varphi^\ast T_Y-T_X))\cap[X]$이다. $n\leq l$이고 $r=n-1$이면 이는 $\dd{\varphi}$가 단사가 아닌 점들의 class이고 $c_{l-n+1}(\varphi^\ast T_Y-T_X)\cap[X]$와 같다. 

::: 예시 12
$\operatorname{char}\mathbb{K}\neq2$라 하자. $\mathbb{P}^2$의 homogeneous coordinate $\x,\y,\z$에 대한 네 quadratic form은 공통의 zero를 갖지 않으므로 다음의 morphism 

$$\varphi:\mathbb{P}^2\rightarrow\mathbb{P}^3,\qquad[\x:\y:\z]\mapsto[\y\z:\z\x:\x\y:\x^2+\y^2+\z^2]$$

이 정의된다. 이는 quadratic Veronese embedding $\mathbb{P}^2\rightarrow\mathbb{P}^5$와 projection의 합성이고, 그 image를 *Steiner surface*라 부른다. $\dd{\varphi}$의 rank가 $1$ 이하인 점들의 기대되는 codimension은 $2$이고, $\mathbb{P}^2$의 hyperplane class를 $h$라 하면 

$$\begin{aligned}c(\varphi^\ast T_{\mathbb{P}^3}-T_{\mathbb{P}^2})&=(1+2h)^4(1+h)^{-3}\\&=(1+8h+24h^2)(1-3h+6h^2)=1+5h+6h^2\end{aligned}$$

이므로 이러한 점은 중복도까지 고려하여 $6$개로 기대된다. 

이를 직접 확인하자. Euler formula와 $\operatorname{char}\mathbb{K}\neq2$라는 가정에 의하여, $\dd{\varphi}$의 rank가 $1$ 이하인 것은 네 quadratic form의 편미분들이 이루는 matrix 

$$\begin{pmatrix}0&z&y\\z&0&x\\y&x&0\\2x&2y&2z\end{pmatrix}$$

의 rank가 $2$ 이하인 것과 같다. 처음 세 행의 행렬식은 $2xyz$이므로 세 좌표 가운데 적어도 하나는 $0$이다. $x=0$이면 둘째와 셋째 행은 $(z,0,0)$, $(y,0,0)$이고, $y$와 $z$가 모두 $0$일 수는 없으므로 rank가 $2$ 이하인 것은 첫째와 넷째 행으로부터 $2(z^2-y^2)=0$인 것과 같다. 따라서 $x=0$인 점은 $[0:1:\pm1]$ 두 개이고, 나머지 좌표에 대해서도 마찬가지이므로 모두 $6$개의 점을 얻는다. 이 locus는 유한하므로 [정리 5](#thm5){: data-lid="31zf7" }에 의하여 그 length는 $6$이고, 따라서 각각의 점의 중복도는 $1$이다. 
:::

## Symmetric과 skew-symmetric homomorphism

$\mathcal{E}$를 rank $e$ vector bundle, $\mathcal{L}$을 line bundle이라 하고 $\varphi:\mathcal{E}^\vee\rightarrow\mathcal{E}\otimes\mathcal{L}$을 생각하자. $\varphi$의 dual에 $\mathcal{L}$을 tensor한 $\varphi^\vee\otimes\id_\mathcal{L}:\mathcal{E}^\vee\rightarrow\mathcal{E}\otimes\mathcal{L}$이 $\varphi$와 같으면 $\varphi$를 *symmetric*, $-\varphi$와 같으면 *skew-symmetric*이라 부른다. 이 절에서는 $\operatorname{char}\mathbb{K}\neq2$라 가정한다. 이러한 $\varphi$는 $\mathcal{E}\otimes\mathcal{E}\otimes\mathcal{L}$의 일반적인 section이 아니라 $\Sym^2\mathcal{E}\otimes\mathcal{L}$이나 $\bigwedge^2\mathcal{E}\otimes\mathcal{L}$의 section이므로, $e-r\geq2$이면 기대되는 codimension은 $(e-r)^2$보다 작고 [정리 8](#thm8){: data-lid="x6hen" }은 $D_r(\varphi)$의 class를 주지 않는다. 가령 rank가 $r$ 이하인 $e\times e$ symmetric matrix들의 codimension은 $\binom{e-r+1}{2}$이다. 

Skew-symmetric matrix의 rank는 짝수이므로 이 경우에는 $r$이 짝수인 경우만 생각하고, $D_r(\varphi)$의 scheme 구조는 minor 대신 $(r+2)\times(r+2)$ principal submatrix들의 Pfaffian으로 준다. $2\leq r\leq e-2$이면 generic skew-symmetric matrix의 $(r+1)\times(r+1)$ minor들이 생성하는 ideal은 radical이 아니기 때문이다. 가령 $4\times4$ skew-symmetric matrix의 $3\times3$ minor들은 부호를 제외하면 Pfaffian과 matrix의 성분의 곱이므로, 이들이 생성하는 ideal은 Pfaffian의 제곱을 포함하지만 Pfaffian을 포함하지 않는다. $\mathcal{E}$의 Chern root를 $x_1,\ldots,x_e$라 할 때, Chern root가 $x_i+\frac{1}{2}c_1(\mathcal{L})$인 가상의 bundle의 Chern class를 $c(\mathcal{E}\otimes\sqrt{\mathcal{L}})$로 적는다. 이는 $\mathbb{Q}$-계수의 class이다. 

::: 정리 13 (Harris–Tu, Józefiak–Lascoux–Pragacz)
$\operatorname{char}\mathbb{K}\neq2$이고 $X$가 pure dimensional인 Cohen–Macaulay scheme이라 하자. $0\leq r\leq e$와 $d=e-r$에 대하여 $A_\ast(X)\otimes_\mathbb{Z}\mathbb{Q}$에서 다음이 성립한다. 

1. $\varphi:\mathcal{E}^\vee\rightarrow\mathcal{E}\otimes\mathcal{L}$이 symmetric이고 $D_r(\varphi)$의 codimension이 $\binom{d+1}{2}$이면 

    $$[D_r(\varphi)]=2^d\Delta_{(d,d-1,\ldots,1)}(c(\mathcal{E}\otimes\sqrt{\mathcal{L}}))\cap[X]$$

    이다. 
2. $\varphi:\mathcal{E}^\vee\rightarrow\mathcal{E}\otimes\mathcal{L}$이 skew-symmetric이고 $r$이 짝수이며 $D_r(\varphi)$의 codimension이 $\binom{d}{2}$이면 

    $$[D_r(\varphi)]=\Delta_{(d-1,d-2,\ldots,1)}(c(\mathcal{E}\otimes\sqrt{\mathcal{L}}))\cap[X]$$

    이다. 
:::

이 정리는 증명하지 않는다. 다만 $r=0$이고 $\mathcal{L}=\mathcal{O}_X$인 경우의 등식은 top Chern class의 계산으로 확인할 수 있다. $D_0(\varphi)$는 rank가 $\binom{e+1}{2}$, $\binom{e}{2}$인 $\Sym^2\mathcal{E}$와 $\bigwedge^2\mathcal{E}$의 section의 zero scheme이고, 이들의 top Chern class는 각각 

$$\prod_{i\leq j}(x_i+x_j)=2^ex_1\cdots x_e\prod_{i<j}(x_i+x_j),\qquad\prod_{i<j}(x_i+x_j)$$

이다. Schur polynomial을 두 행렬식의 비로 나타내면 ([\[대수적 조합론\] §Schur function, ⁋정리 9](/ko/math/algebraic_combinatorics/schur_functions#thm9){: data-lid="rkdu6" }) $\prod_{i<j}(x_i+x_j)=\prod_{i<j}(x_i^2-x_j^2)/\prod_{i<j}(x_i-x_j)$는 partition $(e-1,\ldots,1,0)$의 Schur polynomial이고, 여기에 $x_1\cdots x_e$를 곱하면 $(e,e-1,\ldots,1)$의 Schur polynomial이 된다. 이 partition들은 conjugate를 취해도 변하지 않으므로 Chern class의 Schur determinant와 같다. $d=2$일 때 둘째 식은 $e$가 짝수이고 $r=e-2$인 경우 $c_1(\mathcal{E})$이고, $D_{e-2}(\varphi)$는 $\bigwedge^e\mathcal{E}$의 section인 Pfaffian의 zero scheme이므로 이 또한 맞는다. 

::: 예시 14
$\mathbb{P}^N$ 위에서 linear form들을 성분으로 갖는 $e\times e$ symmetric matrix 혹은 skew-symmetric matrix는 $\mathcal{E}=\mathcal{O}^{\oplus e}$, $\mathcal{L}=\mathcal{O}(1)$인 homomorphism이고, 이 때 $c(\mathcal{E}\otimes\sqrt{\mathcal{L}})=(1+h/2)^e$이다. 

1. $e=4$이고 $N=3$인 symmetric matrix의 행렬식은 quartic surface를 정의하고, 이를 *quartic symmetroid*라 부른다. $r=2$이면 $d=2$이고 기대되는 codimension은 $3$이다. $c_1=2h$, $c_2=\frac{3}{2}h^2$, $c_3=\frac{1}{2}h^3$이므로 

    $$\deg[D_2]=2^2\deg(c_1c_2-c_3)=4\Bigl(3-\frac{1}{2}\Bigr)=10$$

    이다. $4\times4$ symmetric matrix들의 projective space $\mathbb{P}^9$에서 rank가 $2$ 이하인 것들은 codimension $3$, degree $10$인 variety를 이루고 rank가 $1$인 것들의 codimension은 $6$이므로, 일반적인 $\mathbb{P}^3\subseteq\mathbb{P}^9$는 이 variety와 rank가 정확히 $2$인 서로 다른 $10$개의 점에서 transverse하게 만난다. 이러한 점의 근방에서 matrix를 $I_2\oplus\begin{pmatrix}a&b\\b&c\end{pmatrix}$의 꼴로 바꾸면 transversality에 의하여 $a,b,c$는 $\mathbb{P}^3$의 local coordinate이고, surface의 식은 unit 배를 무시하면 $ac-b^2$이다. 즉 이 점들은 surface의 node이다. Rank가 $3$인 점은 symmetric matrix들의 행렬식이 정의하는 hypersurface의 smooth point이고, 일반적인 linear section은 이러한 점에서 smooth이므로 ([\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="uw1qb" }) 일반적인 quartic symmetroid의 singular point는 정확히 이 $10$개의 node이다. 
2. $e=5$, $r=2$인 skew-symmetric matrix에 대해서는 $d=3$이고 기대되는 codimension은 $3$이다. $c_1=\frac{5}{2}h$, $c_2=\frac{5}{2}h^2$, $c_3=\frac{5}{4}h^3$이므로 $D_2$의 degree는 $\frac{25}{4}-\frac{5}{4}=5$이다. $5\times5$ skew-symmetric matrix들의 projective space $\mathbb{P}^9=\mathbb{P}(\bigwedge^2\mathbb{K}^5)$에서 rank가 $2$인 것들은 Plücker embedding의 image $\Gr(2,5)$이고, 이 수는 그 degree이다. ([\[대수적 조합론\] §Schubert calculus, ⁋명제 12](/ko/math/algebraic_combinatorics/schubert_calculus#prop12){: data-lid="iajxi" }) 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[HT]** J. Harris and L. W. Tu, *On symmetric and skew-symmetric determinantal varieties*, Topology 23 (1984), 71–84.  
**[JLP]** T. Józefiak, A. Lascoux, and P. Pragacz, *Classes of determinantal varieties associated with symmetric and skew-symmetric matrices*, Math. USSR Izv. 18 (1982), 575–586.  
