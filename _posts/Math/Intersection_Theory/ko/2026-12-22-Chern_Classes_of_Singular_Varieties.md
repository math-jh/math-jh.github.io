---
title: "Singular variety의 Chern class"
description: "Constructible function의 pushforward와 양립하는 Chern–Schwartz–MacPherson class를 정의하고 그 유일성을 resolution of singularities로부터 증명한다. Isolated singularity를 갖는 projective hypersurface에서 이를 virtual tangent bundle의 Chern class와 비교하여 Milnor number의 합을 얻고, 일반적인 hypersurface에 대한 Aluffi의 공식을 다룬다."
excerpt: "Constructible function, Chern–Schwartz–MacPherson class, hypersurface의 Milnor class"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/chern_classes_of_singular_varieties
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 36

published: false
---

Smooth proper variety $X$에 대하여 $c(T_X)\cap[X]$의 $0$차원 성분의 degree는 topological Euler characteristic이다. ([\[대수다양체\] §천 특성류, ⁋명제 10](/ko/math/algebraic_varieties/chern_classes#prop10){: data-lid="afbsb" }) $X$가 singular이면 tangent bundle이 없으므로 이 class를 그대로 정의할 수 없다. $X$가 smooth variety $M$의 hypersurface이면 [§Local complete intersection morphism, ⁋정의 8](/ko/math/intersection_theory/local_complete_intersection_morphisms#def8){: data-lid="cidfl" }의 virtual tangent bundle이 존재하지만, 그 Chern class의 degree는 $X$의 Euler characteristic이 아니라 같은 linear system에 속하는 smooth hypersurface의 Euler characteristic이다. 가령 plane cubic에 대하여 이 수는 항상 $0$이고, nodal cubic의 Euler characteristic은 $1$이다. 

이 글에서는 Euler characteristic을 degree로 갖고 proper pushforward와 양립하는 class를 정의한 뒤, hypersurface의 경우 이것이 virtual tangent bundle의 Chern class와 얼마나 다른지 계산한다. 모든 scheme은 $\mathbb{C}$ 위에서 정의된다. 따로 적지 않으면 점은 closed point를 뜻한다. 

## Constructible function

[§Cycle class map](/ko/math/intersection_theory/cycle_class_map){: data-lid="xk5h6" }의 Borel–Moore homology를 사용하여, scheme $X$에 대해 

$$\chi(X)=\sum_i(-1)^i\operatorname{rank}H_i^{BM}(X)$$

라 하자. 우변의 group들은 finitely generated이고, $X$가 compact이면 이는 보통의 Euler characteristic이다. Closed subscheme $Z\subseteq X$에 대한 Borel–Moore homology의 long exact sequence로부터 

$$\chi(X)=\chi(Z)+\chi(X\setminus Z)$$

이므로, constructible subset $W\subseteq X$를 ([\[스킴\] §평탄사상, ⁋정의 12](/ko/math/scheme_theory/flat_morphisms#def12){: data-lid="0enfe" }) 서로소인 locally closed subset $W_1,\ldots,W_r$로 나누어 $\chi(W)=\sum_i\chi(W_i)$로 정의할 수 있다. 두 분할의 공통의 세분을 생각하면 이 값은 분할에 의존하지 않는다. 

::: 정의 1
Scheme $X$에 대하여, constructible subset들의 characteristic function $\mathbf{1}_W$의 유한한 $\mathbb{Z}$-linear combination으로 나타나는 함수 $\alpha:X\rightarrow\mathbb{Z}$를 $X$ 위의 *constructible function*이라 부르고, 이들의 group을 $\operatorname{CF}(X)$로 적는다. $\alpha=\sum_im_i\mathbf{1}_{W_i}$에 대하여 $\chi(X,\alpha)=\sum_im_i\chi(W_i)$라 하고, proper morphism $\varphi:X\rightarrow Y$에 대하여 $\alpha$의 *pushforward*를 

$$(\varphi_\ast\alpha)(y)=\chi\bigl(\varphi^{-1}(y),\alpha\vert_{\varphi^{-1}(y)}\bigr)$$

으로 정의한다. 
:::

$\chi$가 additive이므로 $\chi(X,\alpha)$는 $\alpha$를 나타내는 방법에 의존하지 않고, $\varphi_\ast\mathbf{1}_W(y)=\chi(\varphi^{-1}(y)\cap W)$이다. 임의의 morphism $\varphi:X\rightarrow Y$와 locally closed subset $W\subseteq X$에 대하여 $Y$를 유한히 많은 locally closed subset으로 나누어 각각의 조각 위에서 $W\rightarrow Y$가 topological fiber bundle이 되도록 할 수 있고, fiber bundle의 $\chi$는 base와 fiber의 $\chi$의 곱이다. 우리는 이를 위상수학의 결과로서 받아들인다. 그럼 $\varphi_\ast\alpha$는 constructible이고, 각각의 조각에서 비교하면 proper morphism $\varphi:X\rightarrow Y$, $\psi:Y\rightarrow Z$에 대하여 

$$(\psi\circ\varphi)_\ast=\psi_\ast\circ\varphi_\ast,\qquad\chi(Y,\varphi_\ast\alpha)=\chi(X,\alpha)$$

이다. 즉 $\operatorname{CF}$는 scheme과 proper morphism의 category에서 abelian group의 category로의 functor이다. $A_\ast$ 또한 같은 category 위의 functor이므로 이 둘을 비교할 수 있다. 

## Chern–Schwartz–MacPherson class

::: 정리 2 (MacPherson)
각각의 scheme $X$에 대한 group homomorphism $c_\ast:\operatorname{CF}(X)\rightarrow A_\ast(X)$들로서 다음의 두 조건을 만족하는 것이 유일하게 존재한다. 

1. 임의의 proper morphism $\varphi:X\rightarrow Y$와 $\alpha\in\operatorname{CF}(X)$에 대하여 $\varphi_\ast c_\ast(\alpha)=c_\ast(\varphi_\ast\alpha)$이다. 
2. $X$가 smooth이면 $c_\ast(\mathbf{1}_X)=c(T_X)\cap[X]$이다. 
:::

존재는 증명 없이 받아들인다. MacPherson은 각 variety $V$에 local Euler obstruction이라 불리는 constructible function과 Nash blowup 위의 tautological bundle의 Chern class를 대응시켜 $c_\ast$를 구성하였다. 그는 homology에서 naturality를 보였지만, 이 증명은 Chow group에서도 성립한다. 이제 유일성을 증명하자. 다음 증명은 $c_\ast$를 계산하는 방법도 준다. 

::: 증명 (정리 2의 유일성)
$\operatorname{CF}(X)$가 smooth variety $Y$에서 $X$로의 proper morphism $\varphi$에 대한 함수 $\varphi_\ast\mathbf{1}_Y$들로 생성됨을 보이면 충분하다. 두 조건에 의하여 $c_\ast(\varphi_\ast\mathbf{1}_Y)=\varphi_\ast(c(T_Y)\cap[Y])$이기 때문이다. 

$\alpha\in\operatorname{CF}(X)$의 support를 포함하는 closed subset $S\subseteq X$에 대한 Noetherian induction을 사용한다. $S=\emptyset$이면 $\alpha=0$이다. $S\neq\emptyset$이라 하고 $S$의 irreducible component를 $V_1,\ldots,V_r$이라 하자. 각 $V_i$의 resolution of singularities $Y_i\rightarrow V_i$를 택하고 $V_i\rightarrow X$와의 합성을 $\varphi_i:Y_i\rightarrow X$라 하면, $\varphi_i$는 proper이고 $\varphi_{i\ast}\mathbf{1}_{Y_i}$는 $V_i$의 바깥에서 $0$, $V_i$의 어떤 nonempty open subset에서 $1$이다. 한편 $\alpha$는 constructible이므로 $V_i$의 어떤 nonempty open subset에서 상수 $m_i$이다. 따라서 $\alpha-\sum_im_i\varphi_{i\ast}\mathbf{1}_{Y_i}$는 $S$의 어떤 dense open subset에서 $0$이고, 그 support는 $S$보다 작은 closed subset에 포함되므로 귀납적 가정을 적용할 수 있다. 
:::

::: 정의 3
Scheme $X$에 대하여 $c_{SM}(X)=c_\ast(\mathbf{1}_X)\in A_\ast(X)$를 $X$의 *Chern–Schwartz–MacPherson class*라 부른다. 
:::

$\mathbf{1}_X$는 $X$의 점들에만 의존하므로 $c_{SM}(X)$는 $c_{SM}(X_\red)$와 같다. Constructible subset $W\subseteq X$에 대한 $c_\ast(\mathbf{1}_W)\in A_\ast(X)$도 $X$를 명시한 뒤 $c_{SM}(W)$로 적기로 한다. 

::: 명제 4
Scheme $X$와 $\alpha\in\operatorname{CF}(X)$에 대하여 다음이 성립한다. 

1. Open embedding $j:U\rightarrow X$에 대하여 $j^\ast c_\ast(\alpha)=c_\ast(\alpha\vert_U)$이다. 
2. $X$가 proper이면 $\deg c_\ast(\alpha)=\chi(X,\alpha)$이다. 특히 $\deg c_{SM}(X)=\chi(X)$이다. 
3. $X$가 reduced이고 pure dimension $n$이면 $c_{SM}(X)$의 $n$차원 성분은 $[X]$이다. 
:::
::: 증명
1. [정리 2](#thm2){: data-lid="v4i9f" }의 증명에 의하여 $\alpha=\varphi_\ast\mathbf{1}_Y$, $Y$는 smooth, $\varphi$는 proper인 경우만 보면 된다. $V=\varphi^{-1}(U)$와 $\varphi_U:V\rightarrow U$에 대하여 $\alpha\vert_U=\varphi_{U\ast}\mathbf{1}_V$이고 $V$는 smooth이므로, [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="dkhdm" }에 의하여 

    $$j^\ast\varphi_\ast(c(T_Y)\cap[Y])=\varphi_{U\ast}(c(T_V)\cap[V])$$

    이다. 
2. $\varphi:X\rightarrow\pt$에 대하여 $\varphi_\ast\alpha=\chi(X,\alpha)\mathbf{1}_\pt$이고 $c_\ast(\mathbf{1}_\pt)=[\pt]$이다. 
3. $X_\sm$의 여집합의 차원은 $n-1$ 이하이므로 $A_n(X)\rightarrow A_n(X_\sm)$은 isomorphism이고, $c_{SM}(X)\vert_{X_\sm}=c(T_{X_\sm})\cap[X_\sm]$의 $n$차원 성분은 $[X_\sm]$이다. 
:::

Constructible function 사이의 등식은 모두 $c_\ast$에 의하여 class 사이의 등식이 된다. 가령 closed subset $X_1,X_2\subseteq X$에 대하여 $\mathbf{1}_{X_1\cup X_2}=\mathbf{1}_{X_1}+\mathbf{1}_{X_2}-\mathbf{1}_{X_1\cap X_2}$이므로 $A_\ast(X_1\cup X_2)$에서 

$$c_{SM}(X_1\cup X_2)=c_{SM}(X_1)+c_{SM}(X_2)-c_{SM}(X_1\cap X_2)$$

이다. 이를 사용하면 [\[토릭 기하학\] §토릭 다양체 위의 로그 미분형식, ⁋정의 5](/ko/math/toric_geometry/logarithmic_differentials#def5){: data-lid="kug0z" }의 SNC divisor의 여집합의 class를 계산할 수 있다. 

::: 명제 5
Smooth variety $X$의 SNC divisor $D=D_1+\cdots+D_r$에 대하여 $U=X\setminus D$라 하면 $A_\ast(X)$에서 다음의 식 

$$c_{SM}(U)=\frac{c(T_X)}{\prod_{i=1}^r(1+D_i)}\cap[X]=c\bigl(\Omega_X^1(\log D)^\vee\bigr)\cap[X]$$

이 성립한다. 여기서 $D_i$는 $c_1(\mathcal{O}_X(D_i))$를 뜻한다. 
:::
::: 증명
$I\subseteq\{1,\ldots,r\}$에 대하여 $D_I=\bigcap_{i\in I}D_i$, $D_\emptyset=X$라 하면 $\mathbf{1}_U=\prod_i(1-\mathbf{1}_{D_i})=\sum_I(-1)^{\lvert I\rvert}\mathbf{1}_{D_I}$이다. $D_I$는 공집합이거나 codimension $\lvert I\rvert$의 smooth scheme이고, 그 normal bundle은 $\bigoplus_{i\in I}\mathcal{O}_X(D_i)\vert_{D_I}$이며, $[D_I]=\prod_{i\in I}D_i\cap[X]$이다. 따라서 

$$c_{SM}(U)=\sum_I(-1)^{\lvert I\rvert}c(T_X)\prod_{i\in I}\frac{D_i}{1+D_i}\cap[X]=c(T_X)\prod_{i=1}^r\biggl(1-\frac{D_i}{1+D_i}\biggr)\cap[X]$$

이고, 이것이 첫째 등식이다. 둘째 등식을 보이자. $D$가 국소적으로 $z_1\cdots z_k=0$일 때 $\Omega_X^1(\log D)$는 $\dd{z_1}/z_1,\ldots,\dd{z_k}/z_k,\dd{z_{k+1}},\ldots,\dd{z_n}$으로 생성되므로, $\dd{z_i}/z_i$의 계수를 $D_i$로 제한하는 residue는 다음의 exact sequence 

$$0\rightarrow\Omega_X^1\rightarrow\Omega_X^1(\log D)\rightarrow\bigoplus_{i=1}^r\mathcal{O}_{D_i}\rightarrow0$$

을 정의한다. $c(\mathcal{O}_{D_i})=c(\mathcal{O}_X(-D_i))^{-1}=(1-D_i)^{-1}$이므로 $c(\Omega_X^1(\log D))=c(\Omega_X^1)\prod_i(1-D_i)^{-1}$이고, 여기에 dual을 취하면 된다. 
:::

Characteristic $0$에서 임의의 smooth variety는 compactification을 적절히 blowup하면 smooth proper variety에서 SNC divisor를 제외한 것이 되고, 임의의 variety는 smooth인 locally closed subvariety들로 나누어진다. 따라서 $c_{SM}$의 계산은 원리적으로 [명제 5](#prop5){: data-lid="xxb3d" }로 환원된다. Toric variety에서는 이 계산이 특히 간단하다. 

::: 명제 6
Fan $\Sigma$가 정의하는 toric variety $X_\Sigma$에 대하여 다음의 식 

$$c_{SM}(X_\Sigma)=\sum_{\sigma\in\Sigma}[V(\sigma)]$$

이 $A_\ast(X_\Sigma)$에서 성립한다. 여기서 $V(\sigma)$는 [\[토릭 기하학\] §토릭 다양체의 교차 이론, ⁋정의 1](/ko/math/toric_geometry/toric_intersection_theory#def1){: data-lid="kh31i" }의 orbit closure이다. 
:::
::: 증명
먼저 $X_\Sigma$가 smooth라 하자. 그럼 $T_N$의 여집합 $D$는 SNC divisor이고 $\Omega^1_{X_\Sigma}(\log D)$는 trivial이므로 ([\[토릭 기하학\] §토릭 다양체 위의 로그 미분형식, ⁋명제 8](/ko/math/toric_geometry/logarithmic_differentials#prop8){: data-lid="v7ak9" }) [명제 5](#prop5){: data-lid="v37wk" }에 의하여 $c_\ast(\mathbf{1}_{T_N})=[X_\Sigma]$이다. 일반적인 $\Sigma$에 대해서는 모든 cone이 smooth인 refinement $\Sigma'$을 택하자. ([\[토릭 기하학\] §토릭 다양체의 정의](/ko/math/toric_geometry/toric_varieties){: data-lid="g7t4d" }) $\pi:X_{\Sigma'}\rightarrow X_\Sigma$는 proper birational이고 $\pi^{-1}(T_N)=T_N$이므로 $\pi_\ast\mathbf{1}_{T_N}=\mathbf{1}_{T_N}$이고, 

$$c_\ast(\mathbf{1}_{T_N})=\pi_\ast[X_{\Sigma'}]=[X_\Sigma]$$

이다. 이제 각각의 $\sigma\in\Sigma$에 대하여 $V(\sigma)$는 orbit $O(\sigma)$를 torus로 갖는 toric variety이므로 같은 식에 의하여 $c_\ast(\mathbf{1}_{O(\sigma)})=[V(\sigma)]$이다. $\mathbf{1}_{X_\Sigma}=\sum_\sigma\mathbf{1}_{O(\sigma)}$이므로 원하는 식을 얻는다. 
:::

$X_\Sigma$가 complete이면 [명제 4](#prop4){: data-lid="2kjaz" }에 의하여 $\chi(X_\Sigma)$는 $\Sigma$의 maximal cone의 개수이다. 이 수는 $X_\Sigma$의 singularity와 무관하다. 

[정리 2](#thm2){: data-lid="sny8f" }는 characteristic $0$인 임의의 algebraically closed field 위에서도 $\chi$를 적절히 정의하면 성립한다. 반면 positive characteristic에서는 resolution of singularities의 존재와 별개로 정리 자체가 성립하지 않는다. 

::: 예시 7
$\mathbb{K}$를 characteristic $p>0$인 algebraically closed field라 하고 $\chi$를 $\ell$-adic cohomology로 정의한 Euler characteristic이라 하자. Morphism 

$$\varphi:\mathbb{P}^1\rightarrow\mathbb{P}^1;\qquad[s:t]\mapsto[s^p-st^{p-1}:t^p]$$

을 생각하자. $\varphi$는 $\infty=[1:0]$의 바깥에서 $s\mapsto s^p-s$이고, 그 미분은 $-1$이므로 이는 étale이다. 따라서 $\infty$가 아닌 점의 fiber는 $p$개의 점이고 $\infty$의 fiber는 한 점이다. 즉 

$$\varphi_\ast\mathbf{1}_{\mathbb{P}^1}=p\mathbf{1}_{\mathbb{P}^1}-(p-1)\mathbf{1}_\infty$$

이다. 만일 [정리 2](#thm2){: data-lid="4jruo" }의 두 조건을 만족하는 $c_\ast$가 존재한다면 우변의 $c_\ast$의 degree는 $2p-(p-1)=p+1$이고, $\varphi_\ast(c(T_{\mathbb{P}^1})\cap[\mathbb{P}^1])$의 degree는 $2$이다. $p+1\neq2$이므로 이는 모순이다. Characteristic $0$에서는 degree $p$의 finite morphism $\mathbb{P}^1\rightarrow\mathbb{P}^1$이 한 점의 바깥 전체에서 étale일 수 없다. 
:::

## Hypersurface와 Milnor class

$M$을 smooth variety, $X\subseteq M$을 effective Cartier divisor라 하고 $\mathcal{L}=\mathcal{O}_M(X)$라 하자. $X\rightarrow\Spec\mathbb{C}$는 lci morphism이고 그 virtual tangent bundle은 $[T_M\vert_X]-[\mathcal{L}\vert_X]$이다. 이로부터 정의되는 class를 

$$c_{vir}(X)=\frac{c(T_M\vert_X)}{c(\mathcal{L}\vert_X)}\cap[X]=c(T_M\vert_X)\cap s(X,M)\in A_\ast(X)$$

로 적자. 둘째 등식은 $N_{X/M}=\mathcal{L}\vert_X$와 [§Cone과 Segre class, ⁋명제 4](/ko/math/intersection_theory/cones_and_segre_classes#prop4){: data-lid="lcw6u" }의 둘째 결과로부터 나온다. 또 [§Local complete intersection morphism, ⁋명제 9](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop9){: data-lid="i2cem" }에 의하여 이는 $M$의 선택에 의존하지 않는다. $X$가 smooth이면 $c_{vir}(X)=c(T_X)\cap[X]=c_{SM}(X)$이다. 

::: 정의 8
위의 상황에서 다음의 class 

$$\mathcal{M}(X)=(-1)^{\dim X}\bigl(c_{vir}(X)-c_{SM}(X)\bigr)\in A_\ast(X)$$

를 $X$의 *Milnor class*라 부른다. 
:::

문헌에 따라 부호를 생략하거나 $c_{SM}(X)-c_{vir}(X)$를 사용하기도 한다. 위의 부호는 $X$가 isolated singularity만을 가질 때 $\mathcal{M}(X)$가 각 singular point의 Milnor number를 계수로 갖는 $0$-cycle과 같은 degree를 갖도록 택한 것이다. $X$가 $\mathbb{P}^{n+1}$의 hypersurface인 경우에 이를 증명하자. $X_\sm$ 위에서 두 class가 같으므로 $\mathcal{M}(X)$는 singular locus에서 오고, 따라서 Euler characteristic만 비교하면 된다. 이 때 pencil의 singular member의 개수가 필요하며, 이는 [§Dual variety와 class formula, ⁋정리 9](/ko/math/intersection_theory/dual_varieties#thm9){: data-lid="71v3v" }로 주어진다. 

::: 정리 9
$n\geq1$이라 하고, $X\subseteq\mathbb{P}^{n+1}$을 singular point가 유한한 degree $a$의 reduced hypersurface, $X_a\subseteq\mathbb{P}^{n+1}$을 degree $a$의 smooth hypersurface라 하자. $X$의 singular point $x$에 대하여 $\mu_x=\mu_x(X)$를 Milnor number라 하면 다음의 식 

$$\chi(X)=\chi(X_a)-(-1)^n\sum_x\mu_x$$

이 성립한다. 따라서 $\deg\mathcal{M}(X)=\sum_x\mu_x$이고, $A_\ast(\mathbb{P}^{n+1})$에서 

$$c_{SM}(X)=c_{vir}(X)-(-1)^n\sum_x\mu_x\cdot[\pt]$$

이다. 
:::
::: 증명
$X$의 singular point들의 집합을 $S$라 하자. [명제 4](#prop4){: data-lid="n6sih" }의 첫째 결과에 의하여 $c_{SM}(X)$와 $c_{vir}(X)$의 $X\setminus S$로의 restriction은 모두 $c(T_{X\setminus S})\cap[X\setminus S]$이므로, [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="5qvc8" }에 의하여 $c_{vir}(X)-c_{SM}(X)$는 $S$ 위의 $0$-cycle의 class이다. $h=c_1(\mathcal{O}(1))$이라 하면 $\deg c_{vir}(X)$는 $(1+h)^{n+2}ah/(1+ah)$의 $h^{n+1}$의 계수이고, 이는 $a$와 $n$에만 의존하므로 $\chi(X_a)$와 같다. 따라서 나머지 주장은 모두 첫째 식으로부터 나온다. $a=1$이면 $X$는 smooth이므로 $a\geq2$라 하자. $X$를 정의하는 polynomial을 $f$라 하고 $n$에 대한 귀납법을 사용한다. 

$n=1$인 경우를 보자. $X$의 각 component 위에 $X$의 smooth point를 하나씩 택하고, $X$와 이 점들에서의 접선에 속하지 않는 점 $P\in\mathbb{P}^2$를 택하자. $P$ 방향의 $f$의 방향미분을 $D_Pf$라 하면 이는 $X$의 어떤 component 위에서도 $0$이 아니므로, $X$에서 $D_Pf=0$이 정의하는 scheme $Z$는 유한하고 그 length는 $a(a-1)$이다. $x\in X$에 대하여 $P$와 $x$를 지나는 직선과 $X$의 $x$에서의 intersection multiplicity를 $i_x$라 하고, $X$의 smooth point에서는 $\mu_x=0$이라 하자. 그럼 모든 $x\in X$에 대하여 다음의 식 

$$\length(\mathcal{O}_{Z,x})=\mu_x+i_x-1$$

이 성립한다. 실제로 $x\not\in Z$이면 $P$와 $x$를 지나는 직선은 $x$에서 $X$에 transverse하므로 양변은 $0$이다. $x\in Z$이면 이는 [§Dual variety와 class formula, ⁋정리 9](/ko/math/intersection_theory/dual_varieties#thm9){: data-lid="z6b64" }의 증명에서 $U$를 $P$에 대응되는 $1$차원 부분공간으로 두고 얻은 length에 대한 등식이다. 그 논증은 $\mathcal{O}_{Z,x}$의 length가 유한하다는 것과 $x\neq P$만을 사용하고, $H$는 $P$와 $x$를 지나는 직선이므로 그 둘째 항은 $X$의 방정식을 이 직선에 제한한 것의 미분의 order $i_x-1$이다. 따라서 $a(a-1)=\sum_x(\mu_x+i_x-1)$이다. 

이제 $P$에서의 projection $q:X\rightarrow\mathbb{P}^1$을 생각하자. $P$를 지나는 각 직선 위에서 $i_x$들의 합은 $a$이므로, $q_\ast\mathbf{1}_X$는 $a$에서 그 직선 위의 $i_x-1$들의 합을 뺀 것이다. 따라서 

$$\chi(X)=\chi(\mathbb{P}^1,q_\ast\mathbf{1}_X)=2a-\sum_x(i_x-1)=2a-a(a-1)+\sum_x\mu_x$$

이다. $X$ 대신 $X_a$에 대하여 같은 식을 적고 빼면 $n=1$인 경우를 얻는다. 

$n\geq2$라 하자. $X$의 두 component는 $n-1\geq1$차원 이상의 교집합을 갖고 이는 singular locus에 포함되므로, $X$는 irreducible이다. $\mathbb{P}^{(n+1)\vee}$의 일반적인 직선 $\ell$을 택하고, 이에 속하는 두 일반적인 hyperplane $H,H'$에 대하여 $B=X\cap H\cap H'$이라 하자. Bertini의 정리에 의하여 $X\cap H$와 $B$는 각각 $\mathbb{P}^n$과 $\mathbb{P}^{n-1}$의 degree $a$인 smooth hypersurface이다. $\ell$에 속하는 hyperplane section 가운데 singular인 것은 다음과 같다. 

1. $X^\vee$가 hypersurface가 아니면 $\ell$은 $X^\vee$와 만나지 않는다. $X^\vee$가 hypersurface이면 $\ell$은 $X^\vee$와 그 일반적인 $\delta_X$개의 점에서 만난다. [§Dual variety와 class formula, ⁋따름정리 3](/ko/math/intersection_theory/dual_varieties#cor3){: data-lid="sc6pl" }에 의하여 $X_\sm$에서 $X^\vee$로의 rational map은 birational이므로, 이러한 $H$는 한 점 $y\in X_\sm$에서만 접하고 이 map은 $y$에서 unramified이다. $y$의 근방에서 $X$를 $\x_{n+1}=q(\x_1,\ldots,\x_n)$, $H$를 $\x_{n+1}=0$으로 적으면 이 map의 미분은 $q$의 Hessian으로 주어지므로 Hessian은 nondegenerate이고, 따라서 $X\cap H$의 $y$에서의 Milnor number는 $1$이다. 또 $X^\vee$는 $x\in S$를 지나는 hyperplane들의 집합 $x^\vee$와 다르므로, ($X^\vee=x^\vee$이면 $X=(X^\vee)^\vee=\{x\}$이다) 이러한 $H$는 $S$와 만나지 않는다. 
2. 각각의 $x\in S$에 대하여 $\ell$은 $x$를 지나는 hyperplane $H_x$를 정확히 하나 포함하고, $\ell$이 일반적이므로 $H_x$는 $x$를 지나는 일반적인 hyperplane이며 $x$마다 서로 다르다. $x$를 지나는 hyperplane들의 linear system은 $x$의 바깥에서 base point를 갖지 않으므로, Bertini의 정리에 의하여 $X\cap H_x$의 singular point는 $x$뿐이다. 그 Milnor number는 정의에 의하여 $\mu_x'=\mu_x'(X)$이다. 

두 경우 모두 $X\cap H$는 $H\cong\mathbb{P}^n$의 hypersurface이고 $n-1\geq1$차원이며 singular point가 유한하므로 reduced이다. 따라서 여기에 귀납적 가정을 적용할 수 있다. $m$차원의 degree $a$인 smooth hypersurface의 Euler characteristic을 $\chi_m$이라 하면, 이들의 Euler characteristic은 각각 $\chi_{n-1}+(-1)^n$과 $\chi_{n-1}+(-1)^n\mu_x'$이다. 

이제 $\widehat{X}=\{(x,H)\in X\times\ell\mid x\in H\}$라 하자. $\widehat{X}\rightarrow X$의 fiber는 $X\setminus B$ 위에서 한 점이고 $B$ 위에서 $\ell\cong\mathbb{P}^1$이므로 $\chi(\widehat{X})=\chi(X)+\chi(B)$이다. 또 $\widehat{X}\rightarrow\ell$의 $H$ 위에서의 fiber는 $X\cap H$이므로, $\mathbf{1}_{\widehat{X}}$의 $\ell$로의 pushforward를 계산하면 다음의 식 

$$\chi(X)+\chi_{n-2}=2\chi_{n-1}+(-1)^n\Bigl(\delta_X+\sum_{x\in S}\mu_x'\Bigr)$$

을 얻는다. $X$ 대신 $X_a$를 택하면 $\delta_{X_a}=a(a-1)^n$이므로 $\chi_n+\chi_{n-2}=2\chi_{n-1}+(-1)^na(a-1)^n$이다. 두 식을 빼고 $\delta_X=a(a-1)^n-\sum_x(\mu_x+\mu_x')$을 대입하면 

$$\chi(X)-\chi_n=(-1)^n\Bigl(\delta_X-a(a-1)^n+\sum_{x\in S}\mu_x'\Bigr)=-(-1)^n\sum_{x\in S}\mu_x$$

이다. 
:::

$\deg X^\vee$에 대한 식에서는 $\mu_x+\mu_x'$이 나타나고 $\chi(X)$에 대한 식에서는 $\mu_x$만 나타난다. 이 차이는 singularity subscheme의 Segre class를 어디에서 취하는지의 차이와 같다. $f$의 편미분들이 $\mathbb{P}^{n+1}$에서 정의하는 closed subscheme을 $J$라 하면, Euler의 식 $af=\sum_i\x_i\partial f/\partial\x_i$에 의하여 $J\subseteq X$이다. $X$가 irreducible이고 $a\geq2$일 때 [§Dual variety와 class formula, ⁋명제 8](/ko/math/intersection_theory/dual_varieties#prop8){: data-lid="hs09s" }과 [§Dual variety와 class formula, ⁋정리 9](/ko/math/intersection_theory/dual_varieties#thm9){: data-lid="07uoa" }를 비교하면 $X$에서의 Segre class의 degree는 

$$\deg s(J,X)=\sum_x(\mu_x+\mu_x')$$

이다. 한편 $x$의 affine 근방에서 $X$를 $g=0$으로 적으면 $J$의 ideal은 $g$와 그 편미분 $g_1,\ldots,g_{n+1}$로 생성된다. $x$를 지나는 formal curve 위에서 $g$의 order는 $g_1,\ldots,g_{n+1}$이 생성하는 ideal의 order보다 크므로, Milnor number가 $g$의 선택에 의존하지 않는다는 것의 증명과 같은 논증으로 두 ideal $(g,g_1,\ldots,g_{n+1})$과 $(g_1,\ldots,g_{n+1})$은 같은 Segre class를 정의한다. 뒤의 ideal은 $n+1$차원 regular local ring에서 $n+1$개의 원소로 생성되므로, [§Intersection multiplicity, ⁋명제 2](/ko/math/intersection_theory/intersection_multiplicities#prop2){: data-lid="3ahde" }에 의하여 

$$s(J,\mathbb{P}^{n+1})=\sum_x\mu_x[x]$$

이다. 즉 [정리 9](#thm9){: data-lid="7v1cx" }의 보정항은 $X$가 아니라 ambient space에서의 $J$의 Segre class이다. 

::: 예시 10
1. $X$가 plane curve이면 [정리 9](#thm9){: data-lid="agi9u" }는 $\chi(X)=3a-a^2+\sum_x\mu_x$이다. 따라서 nodal cubic과 cuspidal cubic의 Euler characteristic은 각각 $1$과 $2$이고, 이는 $\mathbb{P}^1$의 두 점을 붙인 공간, $\mathbb{P}^1$과 homeomorphic한 공간의 Euler characteristic과 같다. 
2. $X\subseteq\mathbb{P}^3$이 cubic surface이면 $c_{vir}(X)=3h+3h^2+9h^3$이다. [§Dual variety와 class formula, ⁋예시 11](/ko/math/intersection_theory/dual_varieties#ex11){: data-lid="nhe57" }의 $4$개의 node를 갖는 cubic surface에 대해서는 $c_{SM}(X)=3h+3h^2+5h^3$이고 $\chi(X)=5$이다. 
3. $X$가 $\x\y\z=\t^3$이 정의하는 cubic surface라 하자. $X$의 singular point는 세 점 $[1:0:0:0]$, $[0:1:0:0]$, $[0:0:1:0]$이고, 이들의 근방에서 $X$는 $uv=w^3$이므로 $\mu_x=2$이다. 따라서 $c_{SM}(X)=3h+3h^2+3h^3$이다. 한편 $X$는 torus $\t\neq0$을 포함하는 normal toric variety이고, 그 여집합은 $\t=0$과 $\x\y\z=0$의 교집합인 세 직선이다. 즉 $X$의 orbit closure는 $X$와 세 직선, 세 점이고, [명제 6](#prop6){: data-lid="7hywy" }이 주는 class도 $3h+3h^2+3h^3$이다. 
:::

## Aluffi의 공식

Singular locus가 유한하지 않으면 $\mathcal{M}(X)$는 $0$차원이 아닌 성분도 가질 수 있다. 이 경우에도 $\mathcal{M}(X)$는 $J$의 Segre class로 결정된다. 일반적인 smooth variety $M$과 effective Cartier divisor $X$에 대하여, $X$를 국소적으로 정의하는 함수 $g$와 그 편미분들이 정의하는 $M$의 closed subscheme을 $J$라 하자. $ug$의 편미분은 $g$의 편미분의 $u$배와 $g$의 배수의 합이므로 $J$는 $g$의 선택에 의존하지 않는다. 다음 정리는 증명 없이 진술한다. 

::: 정리 11 (Aluffi)
위의 상황에서 $s(J,M)$의 $\dim M-p$차원 성분을 $s_p$라 하면, $A_\ast(X)$에서 다음의 식 

$$c_{SM}(X)=c_{vir}(X)+c(T_M\vert_X)\cap\sum_{p\geq0}\frac{(-1)^p}{(1+c_1(\mathcal{L}))^{p+1}}\cap s_p$$

이 성립한다. 
:::

$M=\mathbb{P}^{n+1}$이고 $J$가 유한하면 $s_{n+1}=\sum_x\mu_x[x]$만 남으므로 이는 [정리 9](#thm9){: data-lid="qruin" }이다. 우변의 모양은 residual intersection과 관련이 있다. $k\geq1$에 대하여 $\mathcal{I}_X\cdot\mathcal{I}_J^k$가 정의하는 closed subscheme을 $W_k$라 하자. $J$를 따른 blowup에서 $\mathcal{I}_J^k$는 exceptional divisor의 $k$배를 정의하므로, [§Cone과 Segre class, ⁋따름정리 10](/ko/math/intersection_theory/cones_and_segre_classes#cor10){: data-lid="2ylkp" }에 의하여 $\mathcal{I}_J^k$가 정의하는 subscheme의 Segre class의 $\dim M-p$차원 성분은 $k^ps_p$이다. 따라서 [§Segre class의 계산, ⁋명제 4](/ko/math/intersection_theory/computing_segre_classes#prop4){: data-lid="uez25" }에서 $\sum_j\binom{p+j}{j}(-c_1(\mathcal{L}))^j=(1+c_1(\mathcal{L}))^{-(p+1)}$을 사용하면 

$$s(W_k,M)=s(X,M)+\sum_{p\geq0}\frac{k^p}{(1+c_1(\mathcal{L}))^{p+1}}\cap s_p$$

이다. 우변은 $k$에 대한 polynomial이고, $k=-1$을 대입한 것에 $c(T_M\vert_X)$를 작용시킨 것이 [정리 11](#thm11){: data-lid="kg28d" }의 우변이다. $W_{-1}$이라는 scheme은 없지만, [정리 11](#thm11){: data-lid="ieyno" }은 $X$에서 $J$를 제거한 것의 Segre class로 이 값을 택하면 $c_{SM}(X)$를 얻는다는 뜻이다. 

$X=D_1\cup D_2$가 두 smooth divisor로 이루어진 SNC divisor인 경우에는 [정리 11](#thm11){: data-lid="0732g" }을 직접 확인할 수 있다. 국소적으로 $X$는 $z_1z_2=0$이므로 $J=D_1\cap D_2$이고 $s(J,M)=(1+D_1)^{-1}(1+D_2)^{-1}D_1D_2\cap[M]$이다. $L=c_1(\mathcal{L})=D_1+D_2$라 하면 $s_p$에 $(-1)^p(1+L)^{-(p+1)}$을 곱하여 더한 것은 $D_i$를 $-D_i/(1+L)$로 바꾸고 전체를 $1+L$로 나눈 것이다. 따라서 [정리 11](#thm11){: data-lid="zwevu" }의 우변의 둘째 항은 다음의 식 

$$\frac{c(T_M)}{1+L}\cdot\frac{D_1D_2}{(1+L)^2\bigl(1-\frac{D_1}{1+L}\bigr)\bigl(1-\frac{D_2}{1+L}\bigr)}\cap[M]=\frac{c(T_M)D_1D_2}{(1+L)(1+D_1)(1+D_2)}\cap[M]$$

이다. 한편 [명제 5](#prop5){: data-lid="wm9br" }에 의하여 $A_\ast(M)$에서 $c_{SM}(X)=c(T_M)\bigl(1-(1+D_1)^{-1}(1+D_2)^{-1}\bigr)\cap[M]$이고 $c_{vir}(X)=c(T_M)\bigl(1-(1+L)^{-1}\bigr)\cap[M]$이므로, 그 차이도 위의 식과 같다. 

::: 예시 12
$X\subseteq\mathbb{P}^3$을 $f=\x^2\z-\y^2\w$가 정의하는 cubic surface라 하자. $X$의 singular locus는 직선 $L=\{\x=\y=0\}$이다. 두 방법으로 $c_{SM}(X)$를 계산하자. 

$[s:t]\in\mathbb{P}^1$과 fiber의 homogeneous coordinate $u,v$에 대하여 다음의 morphism 

$$([s:t],[u:v])\mapsto[\x:\y:\z:\w]=[sv:tv:t^2u:s^2u]$$

은 Hirzebruch surface $\mathbb{F}_1$에서 $X$로의 finite birational morphism $\varphi$를 정의한다. $\varphi$는 $L$의 바깥에서 bijective이고, $L$의 preimage인 $v=0$에서 $[s:t]\mapsto[0:0:t^2:s^2]$이다. 이는 두 점 $P_1=[0:0:1:0]$, $P_2=[0:0:0:1]$에서만 ramified인 double cover이므로 

$$\varphi_\ast\mathbf{1}_{\mathbb{F}_1}=\mathbf{1}_X+\mathbf{1}_L-\mathbf{1}_{P_1}-\mathbf{1}_{P_2}$$

이다. $H=\varphi^\ast h$라 하면 $H^2=\deg X=3$이고, $\mathbb{F}_1$의 ruling의 fiber는 직선으로 옮겨지므로 일반적인 hyperplane section은 이 ruling의 section, 즉 $\mathbb{P}^1$이다. 따라서 adjunction formula로부터 $c_1(T_{\mathbb{F}_1})\cdot H=H^2+2=5$이고, $\chi(\mathbb{F}_1)=4$이므로 $A_\ast(\mathbb{P}^3)$에서 

$$c_{SM}(X)=(3h+5h^2+4h^3)-(h^2+2h^3)+2h^3=3h+4h^2+4h^3$$

이다. 이를 $c_{vir}(X)=3h+3h^2+9h^3$과 비교하면 $\mathcal{M}(X)=-h^2+5h^3$이다. 

이제 [정리 11](#thm11){: data-lid="gp2xy" }로 계산하자. $J$의 ideal은 $(\x\z,\y\w,\x^2,\y^2)$이고, $P_1,P_2$를 제외하면 $J=L$이므로 어떤 정수 $e$에 대하여 $s(J,\mathbb{P}^3)=h^2+eh^3$이다. $f$의 편미분들이 정의하는 rational map 

$$\mathbb{P}^3\dashrightarrow\mathbb{P}^3;\qquad[\x:\y:\z:\w]\mapsto[2\x\z:-2\y\w:\x^2:-\y^2]$$

의 일반적인 점 위의 fiber는 $\x^2$과 $\y^2$의 값으로부터 부호를 제외하고 $\x,\y$가 정해지고 이들로부터 $\z,\w$가 정해지므로 $4/2=2$개의 점이다. 따라서 [§Segre class의 계산, ⁋명제 1](/ko/math/intersection_theory/computing_segre_classes#prop1){: data-lid="pgg2f" }에 의하여 $2=8-\deg\bigl((1+2h)^3\cap s(J,\mathbb{P}^3)\bigr)=2-e$이고 $e=0$이다. 이를 [정리 11](#thm11){: data-lid="vo8r4" }에 대입하면 

$$c_{SM}(X)=3h+3h^2+9h^3+(1+h)^4\frac{h^2}{(1+3h)^3}=3h+4h^2+4h^3$$

이 되어 위의 결과와 같다. 반면 $s(L,\mathbb{P}^3)=h^2/(1+h)^2=h^2-2h^3$이다. $J$는 $P_1$과 $P_2$에 embedded point를 가지며, [§Segre class의 계산, ⁋예시 5](/ko/math/intersection_theory/computing_segre_classes#ex5){: data-lid="fal9x" }에서와 같이 이들이 각각 $h^3$만큼을 더한다. $J$를 $L$로 바꾸어 [정리 11](#thm11){: data-lid="hmv2x" }의 우변을 계산하면 $h^3$의 계수가 $6$이 되므로 $\chi(X)=4$와 맞지 않는다. 즉 [정리 11](#thm11){: data-lid="pgm5q" }에서는 $J$의 reduced structure가 아닌 scheme structure를 사용해야 한다. 
:::

---

**참고문헌**

**[Mac]** R. D. MacPherson, *Chern classes for singular algebraic varieties*, Ann. of Math. (2) 100 (1974), 423–432.  
**[Ken]** G. Kennedy, *MacPherson's Chern classes of singular algebraic varieties*, Comm. Algebra 18 (1990), 2821–2839.  
**[Alu]** P. Aluffi, *Chern classes for singular hypersurfaces*, Trans. Amer. Math. Soc. 351 (1999), 3989–4026.  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.
