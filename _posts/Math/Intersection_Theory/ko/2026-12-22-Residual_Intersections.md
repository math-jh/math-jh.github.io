---
title: "Residual intersection"
description: "교차가 예상보다 큰 divisor를 포함할 때 intersection product를 divisor의 기여와 residual scheme의 기여로 나누는 residual intersection formula를 증명한다. 이를 diagonal을 따른 blowup에 적용하여 double point formula를 얻고, 평면곡선의 singularity와 P^4 안의 surface에 대한 공식을 유도한다."
excerpt: "Residual intersection formula, double point scheme과 double point formula"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/residual_intersections
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 15

published: false
---

두 곡선이 공통의 component $D$를 가지면 이들의 intersection number는 $D$가 기여하는 부분과 $D$를 제외하고 남은 두 곡선의 교차로 나누어진다. Canonical decomposition도 intersection product를 나누는 방법을 주지만, 거기에서는 $D$를 제외하고 남는 것이 하나의 교차로서 나타나지 않는다. 이번 글에서는 residual scheme의 Segre class에 대한 공식을 이용하여 남은 부분을 다시 intersection product의 꼴로 쓰고, 이를 morphism $\varphi:X\rightarrow Y$의 double point를 세는 데 적용한다. $X\times X$에서 $\varphi(x)=\varphi(x')$으로 정의되는 부분은 언제나 diagonal을 포함하므로, double point는 diagonal을 제외하고 남는 부분으로 정의해야 한다. 

## Residual intersection formula

$i:X\rightarrow Y$를 codimension $d\geq1$의 regular embedding, $N=N_{X/Y}$라 하고, $k$차원 variety $V$와 morphism $\varphi:V\rightarrow Y$를 생각하자. $W=\varphi^{-1}(X)$라 하고 $\varphi$의 restriction을 $g:W\rightarrow X$라 하자. $V$의 effective Cartier divisor $D$가 $W$에 포함된다 하면, [§Segre class의 계산, §§Divisor와 residual scheme](/ko/math/intersection_theory/computing_segre_classes#divisor와-residual-scheme){: data-lid="vzjlz" }에서와 같이 $\mathcal{I}_W=\mathcal{I}_D\cdot\mathcal{I}_R$로 정의되는 residual scheme $R\subseteq W$가 존재한다. $W=V$일 때에도 이 정의는 의미를 갖고, 이 때 $R=V$이다. 

::: 정리 1 (Residual intersection formula)
위의 상황에서 $A_{k-d}(W)$에서 다음의 식 

$$X\cdot V=\bigl\{c(g^\ast N)\cap s(D,V)\bigr\}_{k-d}+\bigl\{c(g^\ast N\otimes\mathcal{O}_V(-D))\cap s(R,V)\bigr\}_{k-d}$$

이 성립한다. 
:::
::: 증명
$c_p=c_p(g^\ast N)$이라 하고 $z=c_1(\mathcal{O}_V(D))$라 하자. 먼저 $W=V$인 경우 $R=V$이고 $s(V,V)=[V]$이므로 우변의 둘째 항은 $c_d(g^\ast N\otimes\mathcal{O}_V(-D))\cap[V]=\sum_{j=0}^dc_{d-j}(-z)^j\cap[V]$이다. ([§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="xqbeh" }) 또 $s(D,V)=\sum_{j\geq1}(-1)^{j-1}z^{j-1}\cap[D]$이고 $A_\ast(V)$에서 $[D]=z\cap[V]$이므로 첫째 항은 $-\sum_{j=1}^dc_{d-j}(-z)^j\cap[V]$이다. 따라서 우변은 $c_d\cap[V]$이고, 이는 $X\cdot V$이다. ([§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="o169x" }) 

$W\neq V$라 하자. $s(W,V)$와 $s(R,V)$의 $k$차원 성분은 $0$이므로 [§Regular embedding의 intersection product, ⁋정리 2](/ko/math/intersection_theory/intersection_products#thm2){: data-lid="a2z7v" }에 의하여 

$$X\cdot V=\sum_{p=0}^{d-1}c_p\cap\{s(W,V)\}_{k-d+p}$$

이다. [§Segre class의 계산, ⁋명제 4](/ko/math/intersection_theory/computing_segre_classes#prop4){: data-lid="kwiet" }를 $m=k-d+p$에 적용하면 이는 

$$\sum_{p=0}^{d-1}c_p\cap\{s(D,V)\}_{k-d+p}+\sum_{p=0}^{d-1}\sum_{j=0}^{d-p-1}\binom{d-p}{j}c_p(-z)^j\cap\{s(R,V)\}_{k-d+p+j}$$

이다. 첫째 합은 정리의 첫째 항이다. 둘째 합에서 $q=p+j$라 하면 $\{s(R,V)\}_{k-d+q}$의 계수는 

$$\sum_{p=0}^q\binom{d-p}{q-p}c_p(-z)^{q-p}=c_q(g^\ast N\otimes\mathcal{O}_V(-D))$$

이고, $q=d$에 해당하는 항은 $\{s(R,V)\}_k=0$이므로 둘째 합은 정리의 둘째 항이다. 
:::

$D$ 위에서 $s(D,V)=c(\mathcal{O}_V(D))^{-1}\cap[D]$이므로 첫째 항은 $\{c(g^\ast N)c(\mathcal{O}_V(D))^{-1}\}_{d-1}\cap[D]$이고, $D$와 두 bundle만으로 계산된다. 둘째 항도 그 자체로 하나의 intersection product와 같은 꼴을 갖는다. $X$를 정의하는 ideal sheaf의 pullback은 surjection $g^\ast N^\vee\rightarrow\mathcal{I}_W/\mathcal{I}_W^2$을 주고, $\mathcal{I}_W\cong\mathcal{I}_R\otimes\mathcal{O}_V(-D)$이므로 이를 $R$로 제한하고 $\mathcal{O}_V(D)$를 tensor하면 surjection 

$$(g^\ast N\otimes\mathcal{O}_V(-D))^\vee\vert_R\rightarrow\mathcal{I}_R/\mathcal{I}_R^2\tag{1}$$

을 얻는다. 따라서 $C_{R/V}$는 $N_R=(g^\ast N\otimes\mathcal{O}_V(-D))\vert_R$의 closed subcone이고, [§Regular embedding의 intersection product, ⁋정리 2](/ko/math/intersection_theory/intersection_products#thm2){: data-lid="3bnih" }의 증명은 이러한 bundle과 cone에 대하여 그대로 성립하므로 둘째 항은 $0_{N_R}^![C_{R/V}]$와 같다. 특히 $R=\emptyset$이면 이 항은 $0$이다. 

::: 따름정리 2
[정리 1](#thm1){: data-lid="l4707" }의 둘째 항을 $\mathbf{R}\in A_{k-d}(R)$이라 하자. 

1. $R\hookrightarrow V$가 codimension $d'$의 regular embedding이면 $N_{R/V}$는 $N_R$의 subbundle이고 $\mathbf{R}=c_{d-d'}(N_R/N_{R/V})\cap[R]$이다. 특히 $d'=d$이면 $\mathbf{R}=[R]$이다. 
2. $\dim R\leq k-d$이면 $R$의 모든 irreducible component의 차원은 $k-d$이고, 이들을 $R_1,\ldots,R_m$이라 하면 $\mathbf{R}=\sum_l(e_RV)_{R_l}[R_l]$이다. 더욱이 $V$가 smooth이면 $R\hookrightarrow V$는 codimension $d$의 regular embedding이고 $\mathbf{R}=[R]$이다. 
:::
::: 증명
1. 식 (1)은 locally free sheaf 사이의 surjection이므로 dual을 취하면 $N_{R/V}$는 $N_R$의 subbundle이다. $s(R,V)=c(N_{R/V})^{-1}\cap[R]$이므로 $\mathbf{R}$은 $c(N_R/N_{R/V})\cap[R]$의 $k-d$차원 성분이고, $[R]$의 차원은 $k-d'$이다. 
2. 식 (1)과 Nakayama lemma에 의하여 $R$은 $V$에서 국소적으로 $d$개의 원소로 정의되므로, 그 irreducible component의 차원은 $k-d$ 이상이다. $s(R,V)$의 차원은 $k-d$ 이하이므로 $\mathbf{R}$은 $s(R,V)$의 $k-d$차원 성분이고, 중복도의 정의에 의하여 첫째 주장을 얻는다. ([§Cone과 Segre class, ⁋정의 11](/ko/math/intersection_theory/cones_and_segre_classes#def11){: data-lid="tuc51" }) $V$가 smooth이면 그 local ring은 Cohen–Macaulay이다. $R$의 closed point에서 $R$을 정의하는 $d$개의 원소는 dimension을 $d$만큼 낮추므로 system of parameters의 일부이고, 따라서 regular sequence이다. ([\[가환대수학\] §Cohen-Macaulay 환, ⁋정리 4](/ko/math/commutative_algebra/cohen_macaulay_rings#thm4){: data-lid="emg79" }) 마지막 등식은 첫째 결과이다. 
:::

::: 예시 3
$V=\mathbb{P}^2$의 두 곡선 $D_1=A+D$, $D_2=B+D$를 생각하자. 여기서 $A$와 $B$는 공통의 component를 갖지 않고, $A$, $B$, $D$의 degree를 $a$, $b$, $\delta$라 하자. $X=D_1\times D_2\subseteq\mathbb{P}^2\times\mathbb{P}^2$이고 $\varphi$가 diagonal이면 $W=D_1\cap D_2$이고, $D$에 대한 residual scheme은 $R=A\cap B$이다. $g^\ast N=\mathcal{O}(a+\delta)\oplus\mathcal{O}(b+\delta)$이므로 [정리 1](#thm1){: data-lid="ves1z" }의 첫째 항의 degree는 

$$\deg\bigl((c_1(\mathcal{O}(a+\delta))+c_1(\mathcal{O}(b+\delta))-c_1(\mathcal{O}(\delta)))\cap[D]\bigr)=(a+b+\delta)\delta$$

이고, 둘째 항은 $[A\cap B]$로 degree가 $ab$이다. 이들의 합은 $(a+\delta)(b+\delta)$이다. 

$D$가 smooth conic이고 $A,B$가 $D$의 한 점 $P$에서 만나는 두 직선이면 이는 $9=8+1$이다. 같은 교차를 [§Regular embedding의 intersection product, ⁋예시 7](/ko/math/intersection_theory/intersection_products#ex7){: data-lid="wzzxj" }에서는 normal cone의 component로 나누어 $D$의 기여 $7$과 $P$의 기여 $2$를 얻었다. 두 분해는 서로 다르다. $P$의 기여 $2$는 두 cubic을 움직였을 때 $P$로 모이는 교점의 수이고, 둘째 항의 $1$은 $D$를 제거한 두 직선의 교점의 수이다. $P$가 $D$ 위에 있지 않으면 $W$는 $P$의 근방에서 $R$과 같으므로 두 분해는 모두 $8+1$이다. 
:::

실제 상황에서는 제외하려는 부분 $Z\subseteq W$가 $V$의 divisor가 아닐 수 있다. 이 경우에는 $Z$를 따른 blowup에서 $Z$를 divisor로 바꾼 뒤 위의 정리를 적용한다. 

::: 명제 4
[정리 1](#thm1){: data-lid="t0ylv" }의 상황에서 $D$ 대신 임의의 closed subscheme $Z\subseteq W$, $Z\neq V$가 주어졌다 하자. $b:\widetilde{V}=\Bl_ZV\rightarrow V$의 exceptional divisor를 $E$라 하고, $\widetilde{W}=b^{-1}(W)$에서 $E$에 대한 residual scheme을 $\widetilde{R}$, $b$와 $g$가 유도하는 morphism을 $\widetilde{g}:\widetilde{W}\rightarrow X$라 하자. 그럼 $A_{k-d}(W)$에서 다음의 식 

$$X\cdot V=\bigl\{c(g^\ast N)\cap s(Z,V)\bigr\}_{k-d}+b_\ast\bigl\{c(\widetilde{g}^\ast N\otimes\mathcal{O}_{\widetilde{V}}(-E))\cap s(\widetilde{R},\widetilde{V})\bigr\}_{k-d}$$

이 성립한다. 
:::
::: 증명
$X\cdot V=i^![V]$이고 $b_\ast[\widetilde{V}]=[V]$이므로 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="jeg1w" }에 의하여 $X\cdot V=b_\ast(X\cdot\widetilde{V})$이다. $\widetilde{V}$와 $E\subseteq\widetilde{W}$에 [정리 1](#thm1){: data-lid="kterb" }을 적용하자. [§Cone과 Segre class, ⁋정리 9](/ko/math/intersection_theory/cones_and_segre_classes#thm9){: data-lid="wblfw" }에 의하여 $b_\ast s(E,\widetilde{V})=s(Z,V)$이므로, projection formula에 의하여 첫째 항의 pushforward는 $\{c(g^\ast N)\cap s(Z,V)\}_{k-d}$이다. 
:::

$Z\hookrightarrow V$가 codimension $e$의 regular embedding이면 첫째 항은 $\{c(g^\ast N\vert_Z)c(N_{Z/V})^{-1}\}_{d-e}\cap[Z]$이다. 만일 $Z$의 근방에서 $W=Z$이면 이는 excess intersection formula가 주는 $Z$의 기여와 같다. 

## Double point formula

이제 $X$를 $n\geq1$차원 smooth variety, $Y$를 $m\geq1$차원 smooth variety라 하고, $X$가 proper라 하자. Morphism $\varphi:X\rightarrow Y$가 서로 다른 두 점을 같은 점으로 보내는 정도를 재기 위해, $\varphi\times\varphi$에 의한 $\Delta_Y$의 preimage $X\times_YX\subseteq X\times X$를 생각하자. 이는 언제나 $\Delta_X$를 포함한다. $b:\Bl_{\Delta_X}(X\times X)\rightarrow X\times X$를 blowup, $E$를 그 exceptional divisor라 하고 $\widetilde{W}=b^{-1}(X\times_YX)$라 하면 다음의 diagram 

{% diagram Math/Intersection_Theory/Residual_Intersections-1.svg width="15.83em" alt="diagonal의 blowup과 double point scheme" %}

의 두 square는 모두 cartesian이다. $N_{\Delta_X/X\times X}\cong T_X$이므로 $E=\mathbb{P}(T_X)$이고, $E\subseteq\widetilde{W}$이다. 

::: 정의 5
위의 상황에서 $\widetilde{W}$의 $E$에 대한 residual scheme을 $\varphi$의 *double point scheme*이라 부르고 $\widetilde{D}(\varphi)$로 적는다. $\widetilde{D}(\varphi)$ 위의 vector bundle $\varphi^\ast T_Y\otimes\mathcal{O}(-E)$에 대하여 

$$\mathbf{R}=\bigl\{c(\varphi^\ast T_Y\otimes\mathcal{O}(-E))\cap s(\widetilde{D}(\varphi),\Bl_{\Delta_X}(X\times X))\bigr\}_{2n-m}\in A_{2n-m}(\widetilde{D}(\varphi))$$

이라 하고, $p=\pr_1\circ b$에 의한 pushforward $\mathbb{D}(\varphi)=p_\ast\mathbf{R}\in A_{2n-m}(X)$를 $\varphi$의 *double point class*라 부른다. 
:::

여기서 $\varphi^\ast T_Y$는 합성 $\widetilde{D}(\varphi)\subseteq\widetilde{W}\rightarrow Y$를 따른 $T_Y$의 pullback을 간단히 적은 것이다. $X$가 proper이므로 $p$는 proper이다. 

$\widetilde{D}(\varphi)$의 closed point를 살펴보자. $E$ 밖에서 $\widetilde{D}(\varphi)$는 $X\times_YX$와 같으므로, 여기에 놓인 점은 $x\neq x'$이고 $\varphi(x)=\varphi(x')$인 순서쌍 $(x,x')$이다. $E$ 위의 점은 $x\in X$와 직선 $\ell\subseteq T_xX$의 쌍이다. $\Delta_Y$의 ideal sheaf의 local section $f$의 $X\times X$로의 pullback은 $\Delta_X$의 ideal sheaf에 속하고, 이를 $E$의 local equation으로 나누어 $E$로 제한한 것은 $f$의 $\Omega_X$에서의 image가 $\mathbb{P}(T_X)$ 위에서 정의하는 $\mathcal{O}(1)$의 section이다. 따라서 $\widetilde{D}(\varphi)\cap E$는 합성 

$$\mathcal{O}(-1)\rightarrow T_X\rightarrow\varphi^\ast T_Y$$

의 zero scheme이고, 그 closed point는 $\ell$이 $\dd{\varphi_x}:T_xX\rightarrow T_{\varphi(x)}Y$의 kernel에 포함되는 쌍 $(x,\ell)$이다. 즉 $\widetilde{D}(\varphi)$의 $X$로의 image는 $\varphi(x')=\varphi(x)$인 다른 점 $x'$이 존재하거나 $\dd{\varphi_x}$가 단사가 아닌 점 $x$들로 이루어진다. 

::: 정리 6 (Double point formula)
위의 상황에서 $A_{2n-m}(X)$에서 다음의 식 

$$\mathbb{D}(\varphi)=\varphi^!\varphi_\ast[X]-\bigl\{c(\varphi^\ast T_Y)c(T_X)^{-1}\bigr\}_{m-n}\cap[X]$$

이 성립한다. 여기서 $\{-\}_{m-n}$은 $m-n$차 성분을 뜻하고, $m<n$이면 $0$이다. 
:::
::: 증명
$N_{\Delta_Y/Y\times Y}\cong T_Y$이고 $\Delta_X\subseteq X\times_YX$이므로, [명제 4](#prop4){: data-lid="pk66o" }를 regular embedding $\Delta_Y$, $V=X\times X$, $Z=\Delta_X$에 적용하자. $s(\Delta_X,X\times X)=c(T_X)^{-1}\cap[\Delta_X]$이고 $\pr_1$의 $\Delta_X$로의 restriction은 $X$로의 isomorphism이므로, 이 식에 $\pr_{1\ast}$를 취하면 

$$\pr_{1\ast}\Delta_Y^![X\times X]=\bigl\{c(\varphi^\ast T_Y)c(T_X)^{-1}\bigr\}_{m-n}\cap[X]+\mathbb{D}(\varphi)$$

이다. 따라서 좌변이 $\varphi^!\varphi_\ast[X]$임을 보이면 된다. 

$p_1:X\times_YX\rightarrow X$를 첫 번째 projection이라 하자. $p_1$은 proper morphism $\varphi:X\rightarrow Y$를 $\varphi:X\rightarrow Y$를 따라 base change한 것이므로 [§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="g5kgp" }의 첫째 결과에 의하여 $\varphi^!\varphi_\ast[X]=p_{1\ast}\varphi^![X]$이다. 우변의 $\varphi^!:A_n(X)\rightarrow A_{2n-m}(X\times_YX)$는 두 번째 factor $X\rightarrow Y$에 대한 refined Gysin homomorphism이다. $\gamma=(\id_X,\varphi):X\rightarrow X\times Y$라 하면 $\varphi=\pr_2\circ\gamma$이므로 $\varphi^![X]=\gamma^![X\times X]$이고, 여기서 $\gamma^!$은 $\id_X\times\varphi:X\times X\rightarrow X\times Y$를 통해 정의된 것이다. 한편 $\gamma$는 $\varphi\times\id_Y:X\times Y\rightarrow Y\times Y$를 따른 $\Delta_Y$의 base change이고, $\Delta_Y$와 같은 codimension $m$의 regular embedding이다. 따라서 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="ngs44" }의 첫째 결과에 의하여 $\gamma^![X\times X]=\Delta_Y^![X\times X]$이다. 
:::

우변의 첫째 항은 $\varphi$의 image가 자기 자신과 만나는 것을, 둘째 항은 그 가운데 $X$의 각 점이 자기 자신과 만나는 부분을 나타낸다. 

::: 따름정리 7
[정리 6](#thm6){: data-lid="nmnko" }의 상황에서 다음이 성립한다. 

1. $\varphi$가 closed embedding이면 $\mathbb{D}(\varphi)=0$이다. 
2. $\dim\widetilde{D}(\varphi)\leq2n-m$이면 $\mathbb{D}(\varphi)=p_\ast[\widetilde{D}(\varphi)]$이다. 
:::
::: 증명
1. $X\times_YX=\Delta_X$이므로 $\widetilde{W}=E$이고 $\widetilde{D}(\varphi)=\emptyset$이다. 
2. $\Bl_{\Delta_X}(X\times X)$는 smooth variety를 smooth center를 따라 blowup한 것이므로 smooth이고, 주장은 [따름정리 2](#cor2){: data-lid="aaqoh" }의 둘째 결과이다. 
:::

첫째 경우에 정리는 $\varphi^!\varphi_\ast[X]=c_{m-n}(N_{X/Y})\cap[X]$라는 self-intersection formula가 된다. 둘째 경우에 $\widetilde{D}(\varphi)$의 점은 순서쌍이므로, $\varphi$의 image의 하나의 node는 $\widetilde{D}(\varphi)$의 두 점을 준다. 

::: 예시 8
$C\subseteq\mathbb{P}^2$를 degree $\delta$의 curve라 하고, $\varphi:X\rightarrow C\subseteq\mathbb{P}^2$를 그 normalization, $g$를 $X$의 genus라 하자. $\deg\varphi^!\varphi_\ast[X]=\delta^2$이고 $\deg c_1(\varphi^\ast T_{\mathbb{P}^2})=3\delta$, $\deg c_1(T_X)=2-2g$이므로 

$$\deg\mathbb{D}(\varphi)=\delta^2-3\delta+2-2g=(\delta-1)(\delta-2)-2g$$

이다. $\varphi$는 $C$로의 birational morphism이므로 $\widetilde{D}(\varphi)$는 유한하고, [따름정리 7](#cor7){: data-lid="y7olq" }에 의하여 이 수는 $\widetilde{D}(\varphi)$의 length이다. $X$는 curve이므로 $\Delta_X$는 $X\times X$의 effective Cartier divisor이고 blowup은 필요하지 않다. 

$C$의 singular point $P$마다 이 length를 계산하자. $x\neq x'$이고 $\varphi(x)=\varphi(x')=P$이며, $x$에서의 branch가 smooth라 하자. 즉 completion $\widehat{\mathcal{O}}_{\mathbb{P}^2,P}\rightarrow\widehat{\mathcal{O}}_{X,x}$는 전사이고, 이 branch의 equation $f$로 생성되는 kernel을 갖는다. 그럼 $\widetilde{D}(\varphi)$의 $(x,x')$에서의 local ring의 completion은 $\widehat{\mathcal{O}}_{X,x'}/(f)$이므로, 그 length는 $f$의 $x'$에서의 order, 즉 두 branch의 intersection multiplicity이다. 또 smooth branch의 점에서는 $\dd{\varphi_x}\neq0$이므로 $E$에서 오는 기여는 없다. 따라서 $r$개의 smooth branch가 서로 다른 접선을 갖고 만나는 점의 기여는 $r(r-1)$이고, 특히 node의 기여는 $2$이다. 서로소인 $a,b\geq2$에 대하여 $t\mapsto(t^a,t^b)$의 꼴인 점에서는 $s,t$를 $X\times X$의 두 local parameter라 할 때 $\widetilde{D}(\varphi)$는 

$$\frac{s^a-t^a}{s-t}=\frac{s^b-t^b}{s-t}=0$$

으로 정의된다. 이들은 degree가 $a-1$, $b-1$인 homogeneous polynomial이다. $s-\omega t$가 공통의 인수이면 $\omega^a=\omega^b=1$이고, $a$와 $b$가 서로소이므로 $\omega=1$이다. 그런데 $s=t$를 대입한 값은 각각 $at^{a-1}$, $bt^{b-1}$이고 $a$와 $b$ 가운데 적어도 하나는 $\mathbb{K}$에서 $0$이 아니므로, 두 polynomial은 공통의 인수를 갖지 않는다. 따라서 이 점에서의 length는 $(a-1)(b-1)$이다. 가령 cusp $(t^2,t^3)$의 기여는 $2$이고, 이는 $x\neq x'$인 순서쌍이 아니라 $\dd{\varphi_x}=0$인 점에서 온다. 

$\delta=4$, $g=0$이면 $\deg\mathbb{D}(\varphi)=6$이다. 가령 node와 cusp가 합하여 세 개인 경우, 서로 다른 접선을 갖는 세 smooth branch가 만나는 점이 하나 있는 경우, $(t^3,t^4)$의 꼴인 점이 하나 있는 경우의 기여의 합이 모두 $6$이다. 
:::

$X$가 surface이고 $Y=\mathbb{P}^4$이면 $2n-m=0$이고, double point는 다시 유한개의 점으로 기대된다. 

::: 예시 9
$X$를 smooth projective surface, $\varphi:X\rightarrow\mathbb{P}^4$를 morphism이라 하고 $H=\varphi^\ast c_1(\mathcal{O}(1))$, $\delta=\deg H^2$이라 하자. $K$를 canonical divisor class라 하면 $c_1(T_X)=-K$이고 

$$\begin{aligned}\bigl\{(1+H)^5c(T_X)^{-1}\bigr\}_2&=10H^2-5H\cdot c_1(T_X)+c_1(T_X)^2-c_2(T_X)\\&=10H^2+5H\cdot K+K^2-c_2(T_X)\end{aligned}$$

이다. $\varphi_\ast[X]=\delta[L_2]$이므로 $\deg\varphi^!\varphi_\ast[X]=\delta^2$이고, Noether formula $K^2+c_2(T_X)=12\chi(\mathcal{O}_X)$를 사용하면 ([\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋명제 4](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#prop4){: data-lid="9xj1x" }) [정리 6](#thm6){: data-lid="7eya6" }은 

$$\deg\mathbb{D}(\varphi)=\delta^2-10\delta-5H\cdot K-2K^2+12\chi(\mathcal{O}_X)\tag{2}$$

가 된다. 

1. $\mathbb{P}^2$의 conic들이 정의하는 embedding $\mathbb{P}^2\rightarrow\mathbb{P}^5$의 image를 $\mathbb{P}^5$의 일반적인 점 $P$로부터 $\mathbb{P}^4$로 project하자. $\delta=4$, $H\cdot K=-6$, $K^2=9$, $\chi=1$이므로 식 (2)의 값은 $16-40+30-18+12=0$이다. 실제로 $\mathbb{P}^5$를 $3\times3$ symmetric matrix들의 projective space로 보면 이 embedding은 $v\mapsto vv^{\mathsf{T}}$이다. 이 surface의 서로 다른 두 점을 잇는 직선과 접평면은 rank가 $2$ 이하인 matrix들로 이루어지므로, 일반적인 $P$는 이러한 직선이나 접평면 위에 있지 않다. 따라서 projection은 closed embedding이다. 
2. $\mathbb{P}^1\times\mathbb{P}^1$의 $\mathcal{O}(1,2)$가 정의하는 embedding $\mathbb{P}^1\times\mathbb{P}^1\rightarrow\mathbb{P}^5$의 image를 같은 방식으로 project하자. $\delta=4$, $H\cdot K=-6$, $K^2=8$, $\chi=1$이므로 값은 $16-40+30-16+12=2$이다. 이는 $P$를 지나고 surface와 두 점에서 만나는 직선이 하나 있다는 것에 대응된다. $\mathbb{P}^5$의 점을 두 $2\times2$ symmetric matrix의 쌍 $(M_0,M_1)$로 보면 surface의 점은 $(u_0ww^{\mathsf{T}},u_1ww^{\mathsf{T}})$이다. 일반적인 $(M_0,M_1)$이 생성하는 $2$차원 벡터공간에서 determinant는 두 개의 rank $1$ matrix $ww^{\mathsf{T}}$, $w'w'^{\mathsf{T}}$를 scalar 배를 무시하고 결정하고, $(M_0,M_1)$은 이 두 matrix에 대응되는 surface의 두 점의 합으로 유일하게 쓰인다. 

$\varphi$가 closed embedding이면 [따름정리 7](#cor7){: data-lid="0q69v" }에 의하여 식 (2)의 우변은 $0$이다. 즉 $\mathbb{P}^4$의 smooth surface의 불변량들은 하나의 관계식을 만족한다. K3 surface라면 $K=0$이고 $\chi=2$이므로 $\delta^2-10\delta+24=0$, 즉 $\delta$는 $4$ 또는 $6$이다. Abelian surface라면 $K=0$이고 $\chi=0$이므로 $\delta=10$이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
