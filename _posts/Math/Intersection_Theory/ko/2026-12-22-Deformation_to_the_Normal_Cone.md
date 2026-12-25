---
title: "Normal cone으로의 deformation"
description: "Closed subscheme W의 X에서의 embedding을 normal cone의 zero section으로 변형하는 family를 blowup으로 구성하고, 0 위의 fiber의 두 성분과 그 교차를 결정한다. 이로부터 Chow group 사이의 specialization을 얻고, 이것이 proper pushforward, flat pullback, Chern class, divisor와의 교차와 교환함을 증명한다."
excerpt: "Deformation space, 0 위의 fiber의 두 성분, specialization과 그 functoriality"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/deformation_to_the_normal_cone
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 9

published: false
---

Effective Cartier divisor $D\subseteq X$의 Gysin map은 subvariety $V$를 normal cone $C_{V\cap D/V}$로 바꾸는 과정으로 이해할 수 있었다. ([§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="1k264" }) 일반적인 closed subscheme $W\subseteq X$에 대해서도 $[V]\mapsto[C_{W\cap V/V}]$를 생각할 수 있지만, 이것이 rational equivalence를 보존한다는 것은 정의로부터 보이지 않는다. 이를 위해 필요한 것은 $W\hookrightarrow X$를 zero section $W\hookrightarrow C_{W/X}$로 연속적으로 변형하는 family이다. 이 family를 blowup으로 구성하는 방법은 [\[대수다양체\] §교차곱, ⁋명제 9](/ko/math/algebraic_varieties/intersection_product#prop9){: data-lid="vwpz4" }에서 개략적으로 살펴보았고, affine open subset 위의 구성은 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 2](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop2){: data-lid="nw6zr" }의 증명에 있다. 이번 글에서는 blowup에 의한 전체 구성을 다루고, 이로부터 specialization의 성질들을 얻는다. 

## Deformation space

Scheme $X$의 closed subscheme $W$의 ideal sheaf를 $\mathcal{I}$라 하고 $\mathbb{A}^1$의 coordinate을 $t$라 하자. $X\times\mathbb{A}^1$에서 $W\times0$의 ideal sheaf는 $\mathcal{J}=(\mathcal{I},t)$이다. 다음의 blowup 

$$\widetilde{M}=\Bl_{W\times0}(X\times\mathbb{A}^1)=\rProj\Bigl(\bigoplus_{m\geq0}\mathcal{J}^m\Bigr)$$

과 projection의 합성 $\rho:\widetilde{M}\rightarrow X\times\mathbb{A}^1\rightarrow\mathbb{A}^1$을 생각하자. 앞에서 우리는 이 blowup의 exceptional divisor가 $\mathbb{P}(C_{W/X}\oplus1)$이라는 것을 보였다. ([§Cone과 Segre class, §§Closed subscheme의 Segre class](/ko/math/intersection_theory/cones_and_segre_classes#closed-subscheme의-segre-class){: data-lid="43kmp" }) $t$는 $\mathcal{J}$의 원소이므로 $\bigoplus_m\mathcal{J}^m$의 degree $0$ 원소로도, degree $1$ 원소로도 볼 수 있다. 이들을 구별하기 위하여 뒤의 것을 $tT$로 적자. $tT$는 $\widetilde{M}$ 위의 $\mathcal{O}(1)$의 section이다. 

::: 정리 1
위의 상황에서 다음이 성립한다. 

1. $\rho$는 flat이고 $\rho^{-1}(\mathbb{A}^1\setminus0)=X\times(\mathbb{A}^1\setminus0)$이다. 
2. $tT$의 zero scheme은 $\widetilde{M}$의 effective Cartier divisor이고, $X$ 위의 scheme으로서 $\Bl_WX$와 isomorphic하다. 
3. $\widetilde{M}$의 effective Cartier divisor로서 $\rho^{-1}(0)=\mathbb{P}(C_{W/X}\oplus1)+\Bl_WX$이다. 
4. $\mathbb{P}(C_{W/X}\oplus1)\cap\Bl_WX=\mathbb{P}(C_{W/X})$이다. 이는 $\Bl_WX$에서는 exceptional divisor이고, $\mathbb{P}(C_{W/X}\oplus1)$에서는 $C_{W/X}$의 여집합이다. 
5. $M=\widetilde{M}\setminus\Bl_WX$라 하면 $\rho$의 $0$ 위의 fiber는 $M_0=C_{W/X}$이다. $X=\Spec A$이고 $\mathcal{I}$가 ideal $I$에 대응되면 $M$은 다음의 ring 

    $$\bigoplus_{n\in\mathbb{Z}}I^nt^{-n}\subseteq A[t,t^{-1}],\qquad I^n=A\quad(n\leq0)$$

    의 spectrum이다. 
6. $W\times\mathbb{A}^1\subseteq X\times\mathbb{A}^1$은 closed embedding $W\times\mathbb{A}^1\rightarrow\widetilde{M}$으로 lift된다. 그 image는 $M$에 포함되고, $t\neq0$ 위에서는 $W\hookrightarrow X$, $0$ 위에서는 $C_{W/X}$의 zero section이다. 
:::
::: 증명
모든 주장은 $X$ 위에서 국소적이므로 $X=\Spec A$이고 $\mathcal{I}$가 ideal $I$에 대응된다 하자. $J=(I,t)\subseteq A[t]$이고, $m<0$일 때 $I^m=A$로 적으면 $J^m=\bigoplus_{k\geq0}I^{m-k}t^k$이다. 또 $S=\bigoplus_mJ^m$은 $f\in J^m$을 $fT^m$으로 적어 $A[t,T]$의 subring으로 볼 수 있다. 그럼 $\widetilde{M}=\Proj S$이고, 이는 $b\in I$에 대한 $D_+(bT)$들과 $D_+(tT)$로 덮인다. 

1. $A[t,T]$는 $\mathbb{K}[t]$ 위에서 free이므로 그 submodule $S$는 torsion-free이고, $\mathbb{K}[t]$가 principal ideal domain이므로 $S$는 flat $\mathbb{K}[t]$-module이다. 따라서 $S$의 localization과, 그 direct summand인 homogeneous localization들도 flat이다. $t\neq0$ 위에서 $\mathcal{J}$는 structure sheaf와 같으므로 blowup은 isomorphism이다. 
2. $tT$는 $A[t,T]$의 non-zerodivisor이므로 $S$와 그 localization에서도 그러하다. 또 $m\geq1$일 때 $S/(tT)$의 degree $m$ 성분은 

    $$J^m/tJ^{m-1}=\bigoplus_{k\geq0}I^{m-k}t^k\Big/\bigoplus_{k\geq1}I^{m-k}t^k\cong I^m$$

    이다. $\Proj$은 degree가 $1$ 이상인 성분에 의해 결정되므로 $\Proj(S/(tT))\cong\Proj(\bigoplus_mI^m)=\Bl_WX$이다. 
3. Exceptional divisor를 $E=\mathbb{P}(C_{W/X}\oplus1)$이라 하자. $D_+(bT)$에서 $E$의 local equation은 $b$이고 $tT$의 zero scheme의 local equation은 $tT/bT$이며, 이들의 곱은 $t$이다. $D_+(tT)$에서 $E$의 local equation은 $t$이고 $tT$의 zero scheme은 공집합이다. 따라서 두 경우 모두 두 divisor의 합은 $t$로 정의된다. 
4. $E$의 homogeneous coordinate ring은 $S/JS=\bigoplus_mJ^m/J^{m+1}$이고, 그 degree $m$ 성분은 $\bigoplus_{k=0}^m(I^{m-k}/I^{m-k+1})t^k$이다. $tT$로 생성되는 ideal은 $k\geq1$인 성분들이므로, 교집합은 $\bigoplus_mI^m/I^{m+1}$의 $\Proj$이다. 이는 $\Bl_WX$의 exceptional divisor이다. 또 $tT$의 $S/JS=\bigl(\bigoplus_mI^m/I^{m+1}\bigr)[\z]$에서의 image는 $\z$이므로, 나머지 주장은 [§Cone과 Segre class, ⁋명제 2](/ko/math/intersection_theory/cones_and_segre_classes#prop2){: data-lid="yqmg9" }이다. 
5. 셋째와 넷째 결과에 의하여 $M_0=E\setminus\mathbb{P}(C_{W/X})=C_{W/X}$이다. 또 $M=D_+(tT)$의 coordinate ring은 $f/t^m$, $f\in J^m$의 꼴의 원소들로 이루어진 $A[t,t^{-1}]$의 subring이고, $J^mt^{-m}=\bigoplus_{n\leq m}I^nt^{-n}$이므로 이들의 합집합은 주어진 ring이다. 
6. $\mathcal{J}$의 $W\times\mathbb{A}^1$로의 restriction은 $t$로 생성되는 ideal sheaf이고, $t$는 $W\times\mathbb{A}^1$의 non-zerodivisor이다. 따라서 $W\times\mathbb{A}^1$을 이 ideal sheaf를 따라 blowup한 것은 자기 자신이고, surjection $\bigoplus_m\mathcal{J}^m\rightarrow\bigoplus_m(t^m)$은 closed embedding $W\times\mathbb{A}^1\rightarrow\widetilde{M}$을 정의한다. $tT$의 이 embedding을 따른 pullback은 invertible sheaf $(t)$의 generator이므로 image는 $\Bl_WX$와 만나지 않는다. $M$에서 이 closed subscheme은 $n>0$인 성분을 $0$으로, $At^{-n}$을 $(A/I)t^{-n}$으로 옮기는 surjection으로 주어지고, $t=0$으로 restrict하면 이는 $\bigoplus_nI^n/I^{n+1}\rightarrow A/I$이다. 이것이 zero section의 정의이다. 
:::

이를 그림으로 나타내면 다음과 같다. 

{% diagram Math/Intersection_Theory/Deformation_to_the_Normal_Cone-1.svg width="31.82em" alt="deformation space의 0 위의 fiber와 일반적인 fiber" %}

$t$가 $0$이 아닐 때의 fiber는 $W$를 포함하는 $X$이고, $t=0$에서 이는 두 component로 나누어진다. $W$는 $\Bl_WX$와 만나지 않으므로, $\Bl_WX$를 제외한 $M$은 $W\hookrightarrow X$를 $W\hookrightarrow C_{W/X}$로 변형하는 family이다. $M$을 $W\hookrightarrow X$의 *deformation space*라 부르자. 이 family를 이용하는 방법을 통틀어 *deformation to the normal cone*이라 부른다. $\widetilde{M}\rightarrow\mathbb{A}^1$은 $X$가 proper일 때 proper이지만 $M\rightarrow\mathbb{A}^1$은 일반적으로 그렇지 않다. 

$X$가 proper일 때 $\widetilde{M}$의 두 fiber의 degree를 비교하면, linear system의 base scheme에 대한 [§Segre class의 계산, ⁋명제 1](/ko/math/intersection_theory/computing_segre_classes#prop1){: data-lid="6oo3b" }의 등식을 임의의 closed subscheme과 line bundle에 대하여 얻는다. 

::: 명제 2
$n$차원 proper variety $X$와 closed subscheme $W\neq X$, 그리고 $X$ 위의 line bundle $\mathcal{L}$을 생각하자. $\pi:\Bl_WX\rightarrow X$의 exceptional divisor를 $E_W$라 하면 다음의 식 

$$\deg\bigl(c_1(\mathcal{L})^n\cap[X]\bigr)=\deg\bigl(c_1(\pi^\ast\mathcal{L}\otimes\mathcal{O}(-E_W))^n\cap[\Bl_WX]\bigr)+\deg\bigl(c(\mathcal{L}\vert_W)^n\cap s(W,X)\bigr)$$

이 성립하고, 우변의 두 항은 각각 $\rho^{-1}(0)$의 component $\Bl_WX$와 $\mathbb{P}(C_{W/X}\oplus1)$의 기여이다. 
:::
::: 증명
$\overline{M}=\Bl_{W\times0}(X\times\mathbb{P}^1)$은 proper variety이고 $\widetilde{M}$을 open subset으로 포함한다. $\mathbb{P}^1$로의 morphism을 다시 $\rho$라 하고, exceptional divisor를 $E=\mathbb{P}(C_{W/X}\oplus1)$이라 하자. $\rho^{-1}(0)$과 $\rho^{-1}(1)=X$는 linearly equivalent한 Cartier divisor이므로, $\overline{M}$ 위의 line bundle $\mathcal{N}$에 대하여 $\deg(c_1(\mathcal{N})^n\cap[\rho^{-1}(0)])=\deg(c_1(\mathcal{N})^n\cap[\rho^{-1}(1)])$이다. 또 [정리 1](#thm1){: data-lid="i94by" }에 의하여 $[\rho^{-1}(0)]=[E]+[\Bl_WX]$이다. 

$\mathcal{L}$의 $\overline{M}$으로의 pullback을 다시 $\mathcal{L}$로 적고 $\mathcal{N}=\mathcal{L}\otimes\mathcal{O}(-E)$라 하자. $\mathcal{N}$의 $\rho^{-1}(1)$로의 restriction은 $\mathcal{L}$이다. $E\cap\Bl_WX=E_W$이므로 $\Bl_WX$로의 restriction은 $\pi^\ast\mathcal{L}\otimes\mathcal{O}(-E_W)$이다. $E$로의 restriction은 $q^\ast\mathcal{L}\otimes\mathcal{O}(1)$이고, 따라서 $E$의 기여는 

$$\sum_{k=0}^n\binom{n}{k}\deg\bigl(c_1(\mathcal{L}\vert_W)^{n-k}\cap q_\ast(c_1(\mathcal{O}(1))^k\cap[\mathbb{P}(C_{W/X}\oplus1)])\bigr)$$

이다. $q_\ast(c_1(\mathcal{O}(1))^k\cap[\mathbb{P}(C_{W/X}\oplus1)])$은 $s(W,X)$의 $n-k$차원 성분이므로 이는 $\deg(c(\mathcal{L}\vert_W)^n\cap s(W,X))$이다. 
:::

다음으로 이 구성이 morphism과 어떻게 맞물리는지를 살펴보자. 

::: 명제 3
Morphism $\varphi:X'\rightarrow X$와 $W'=\varphi^{-1}(W)$에 대하여 $W'\hookrightarrow X'$의 deformation space를 $M'$이라 하자. 그럼 $\varphi\times\id:X'\times\mathbb{A}^1\rightarrow X\times\mathbb{A}^1$은 morphism $F:M'\rightarrow M$으로 lift되고, 다음이 성립한다. 

1. $F$가 유도하는 $M'\rightarrow M\times_XX'$은 closed embedding이다. 따라서 $F$가 $0$ 위의 fiber에 유도하는 morphism $\psi:C_{W'/X'}\rightarrow C_{W/X}$에 대하여 $C_{W'/X'}\rightarrow C_{W/X}\times_WW'$ 또한 closed embedding이다. 
2. $\varphi$가 proper이면 $F$와 $\psi$도 proper이고, $\varphi$가 closed embedding이면 $F$와 $\psi$도 closed embedding이다. 
3. $\varphi$가 flat이면 $M'=M\times_XX'$이고 $C_{W'/X'}=C_{W/X}\times_WW'$이다. 
:::
::: 증명
$X=\Spec A$, $X'=\Spec A'$이라 하고 $W$가 ideal $I$로 정의된다 하면 $W'$의 ideal은 $IA'$이다. [정리 1](#thm1){: data-lid="hqs1q" }에 의하여 $M$과 $M'$의 coordinate ring은 각각 $\bigoplus_nI^nt^{-n}$과 $\bigoplus_n(IA')^nt^{-n}$이고, $I^n\otimes_AA'\rightarrow(IA')^n$은 surjective이므로 다음의 surjection 

$$\Bigl(\bigoplus_nI^nt^{-n}\Bigr)\otimes_AA'\rightarrow\bigoplus_n(IA')^nt^{-n}$$

을 얻는다. 이는 affine open subset의 선택과 compatible하고 $t$를 $t$로 옮기므로 첫째 결과를 얻는다. $M\times_XX'\rightarrow M$은 $\varphi$의 base change이므로 둘째 결과가 성립하고, $A'$이 flat $A$-module이면 $I^n\otimes_AA'\cong(IA')^n$이므로 셋째 결과가 성립한다. 
:::

특히 $k$차원 subvariety $V\subseteq X$에 대하여 $W\cap V\hookrightarrow V$의 deformation space $M_V$는 $M$의 closed subscheme이다. $M_V$는 variety $V\times\mathbb{A}^1$의 blowup의 open subset이므로 $(k+1)$차원 variety이고, 따라서 $V\times(\mathbb{A}^1\setminus0)$의 $M$에서의 closure이다. 그 $0$ 위의 fiber는 $C_{W\cap V/V}$이다. 

## Specialization

$V\subseteq X$를 $M_V$의 $0$ 위의 fiber로 옮기면 다음의 정의를 얻는다. 

::: 정의 4
Closed subscheme $W\subseteq X$에 대하여, $k$차원 subvariety $V\subseteq X$를 $\sigma[V]=[C_{W\cap V/V}]$로 옮기는 homomorphism 

$$\sigma:A_k(X)\rightarrow A_k(C_{W/X})$$

를 $W\hookrightarrow X$의 *specialization*이라 부른다. 
:::

$C_{W\cap V/V}$가 공집합이거나 pure dimension $k$라는 것과 $\sigma$가 rational equivalence를 보존한다는 것은 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 2](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop2){: data-lid="rsi9b" }에서 증명하였다. 그 증명은 $X$와 $W$에 대하여 어떠한 가정도 하지 않으며, 임의의 $\mathbb{K}$에 대하여 그대로 성립한다. 우리는 앞으로 $\sigma$를 다음의 형태로 사용한다. $M_0=C_{W/X}$는 $M$에서 $t$로 정의되는 effective Cartier divisor이므로, $M$의 closed subscheme $Y$와 $\beta\in A_{k+1}(Y)$에 대하여 $M_0\cdot\beta\in A_k(M_0\cap Y)$가 정의된다. 

::: 명제 5
Closed subscheme $W\subseteq X$에 대하여 다음이 성립한다. 

1. $\pr:X\times(\mathbb{A}^1\setminus0)\rightarrow X$를 projection이라 하자. $\alpha\in A_k(X)$와 $\beta\in A_{k+1}(M)$에 대하여 $\beta$의 $X\times(\mathbb{A}^1\setminus0)$으로의 restriction이 $\pr^\ast\alpha$이면 $\sigma\alpha=M_0\cdot\beta$이다. 
2. Pure dimension $k$인 closed subscheme $Y\subseteq X$에 대하여 $\sigma[Y]=[C_{W\cap Y/Y}]$이다. 
3. $\beta\in A_k(W)$의 $X$로의 pushforward를 $i_\ast\beta$라 하고 $C_{W/X}$의 zero section을 $0_C:W\rightarrow C_{W/X}$라 하면 $\sigma i_\ast\beta=0_{C\ast}\beta$이다. 
:::
::: 증명
1. 우선 $\alpha=\sum n_V[V]$에 대하여 $\beta_0=\sum n_V[M_V]$라 하자. $M_V$의 $X\times(\mathbb{A}^1\setminus0)$으로의 restriction은 $V\times(\mathbb{A}^1\setminus0)$이므로 $\beta_0$은 주어진 조건을 만족하고, [§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="vnstt" }에 의하여 

    $$M_0\cdot\beta_0=\sum n_V[M_0\cap M_V]=\sum n_V[C_{W\cap V/V}]=\sigma\alpha$$

    이다. 같은 조건을 만족하는 임의의 $\beta$에 대하여, localization sequence에 의하면 $\beta-\beta_0$은 $M_0$ 위의 어떤 $\gamma\in A_{k+1}(M_0)$의 pushforward이다. ([§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="oxiw5" }) $M_0$은 함수 $t$로 정의되므로 $\mathcal{O}_M(M_0)$은 trivial이고, 따라서 $M_0\cdot\gamma=c_1(\mathcal{O}_M(M_0)\vert_{M_0})\cap\gamma=0$이다. 즉 $M_0\cdot\beta=M_0\cdot\beta_0$이다. 
2. $Y$의 irreducible component를 $Y_1,\ldots,Y_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하면 $\sigma[Y]=\sum_im_i[C_{W\cap Y_i/Y_i}]$이다. [§Cone과 Segre class, ⁋명제 8](/ko/math/intersection_theory/cones_and_segre_classes#prop8){: data-lid="7haai" }의 둘째 결과에 의하여 우변은 $[C_{W\cap Y/Y}]$이다. 
3. $V\subseteq W$이면 $W\cap V=V$이므로 $C_{W\cap V/V}=V$이고, 이는 $C_{W/X}$의 zero section에 포함된 $V$이다. 
:::

첫째 결과의 계산은 $\sigma$가 rational equivalence를 보존하는 이유이기도 하다. $M_0\cdot\beta$는 $\beta$의 class에만 의존하고, $\beta$의 선택에 따른 차이는 $\mathcal{O}_M(M_0)$이 trivial이기 때문에 사라진다. 이제 앞선 글들에서 정의한 연산들이 $\sigma$와 교환한다는 것을 보인다. 일반적인 regular embedding의 Gysin map은 $\sigma$를 거쳐 정의되므로, 그 성질들은 이로부터 얻어진다. 

::: 명제 6
Closed subscheme $W\subseteq X$와 morphism $\varphi:X'\rightarrow X$, $W'=\varphi^{-1}(W)$에 대하여 $W\hookrightarrow X$와 $W'\hookrightarrow X'$의 specialization을 각각 $\sigma$, $\sigma'$이라 하고, $\varphi$가 유도하는 morphism을 $\psi:C_{W'/X'}\rightarrow C_{W/X}$라 하자. 그럼 다음이 성립한다. 

1. $\varphi$가 proper이면 임의의 $\alpha\in A_k(X')$에 대하여 $\sigma\varphi_\ast\alpha=\psi_\ast\sigma'\alpha$이다. 
2. $\varphi$가 relative dimension $n$의 flat morphism이면 $\psi$도 그러하고, 임의의 $\alpha\in A_k(X)$에 대하여 $\sigma'\varphi^\ast\alpha=\psi^\ast\sigma\alpha$이다. 
3. $X$ 위의 vector bundle $\mathcal{E}$와 $\alpha\in A_k(X)$에 대하여 $\sigma(c_i(\mathcal{E})\cap\alpha)=c_i(p^\ast\mathcal{E}\vert_W)\cap\sigma\alpha$이다. 여기서 $p:C_{W/X}\rightarrow W$는 projection이다. 
:::
::: 증명
1. $\alpha=[V']$이라 하고 $V=\varphi(V')$이라 하자. $\varphi_\ast[V']=d[V]$라 하면 $\sigma\varphi_\ast[V']=d[C_{W\cap V/V}]$이다. [명제 3](#prop3){: data-lid="pvk5l" }을 $V'\rightarrow V$에 적용하면 variety들 사이의 proper morphism $F:M_{V'}\rightarrow M_V$를 얻는다. $F$는 $t\neq0$ 위에서 $(\varphi\vert_{V'})\times\id$이므로 $F_\ast[M_{V'}]=d[M_V]$이고, $M_{V'}$에서 $0$ 위의 fiber는 $M_V$의 $0$ 위의 fiber의 pullback이다. 따라서 [§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="m6gf8" }의 셋째 결과에 의하여 

    $$\psi_\ast[C_{W'\cap V'/V'}]=\psi_\ast(M'_0\cdot[M_{V'}])=M_0\cdot F_\ast[M_{V'}]=d[C_{W\cap V/V}]$$

    이다. 
2. [명제 3](#prop3){: data-lid="inwyr" }에 의하여 $\psi$는 $\varphi$의 restriction $W'\rightarrow W$의 base change이므로 relative dimension $n$의 flat morphism이다. $\alpha=[V]$이고 $V'=\varphi^{-1}(V)$라 하면 $V'$은 공집합이거나 pure dimension $k+n$이다. [명제 5](#prop5){: data-lid="yrw99" }의 둘째 결과와 [명제 3](#prop3){: data-lid="6wbcg" }을 $V'\rightarrow V$에 적용한 것, 그리고 [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="yhv3r" }에 의하여 

    $$\sigma'\varphi^\ast[V]=[C_{W'\cap V'/V'}]=[\psi^{-1}(C_{W\cap V/V})]=\psi^\ast[C_{W\cap V/V}]$$

    이다. 
3. $M\rightarrow X$를 $r$이라 하고, $\beta\in A_{k+1}(M)$의 $X\times(\mathbb{A}^1\setminus0)$으로의 restriction이 $\pr^\ast\alpha$라 하자. 그럼 $c_i(r^\ast\mathcal{E})\cap\beta$의 restriction은 $\pr^\ast(c_i(\mathcal{E})\cap\alpha)$이므로 [명제 5](#prop5){: data-lid="8e28p" }에 의하여 $\sigma(c_i(\mathcal{E})\cap\alpha)=M_0\cdot(c_i(r^\ast\mathcal{E})\cap\beta)$이다. Divisor와의 교차는 proper pushforward, flat pullback, line bundle의 first Chern class와 교환하므로 ([§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="t407r" }, [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="mx2hd" }) Segre class와 교환하고, 따라서 Chern class와도 교환한다. $r$의 $M_0$으로의 restriction은 $p$와 $W\hookrightarrow X$의 합성이므로 우변은 $c_i(p^\ast\mathcal{E}\vert_W)\cap(M_0\cdot\beta)=c_i(p^\ast\mathcal{E}\vert_W)\cap\sigma\alpha$이다. 
:::

둘째 결과를 open embedding $U\rightarrow X$에 적용하면 $\sigma$는 open subset으로의 restriction과 교환한다. 첫째 결과를 closed embedding $X'\hookrightarrow X$에 적용하면, $X'$에 포함되는 cycle의 specialization은 $C_{W\cap X'/X'}$ 위에서 이미 정의된다. 

마지막으로 $\sigma$는 effective Cartier divisor와의 교차와도 교환한다. $D\subseteq X$를 effective Cartier divisor라 하고 $W\cap D\hookrightarrow D$의 specialization을 $\sigma_D:A_{k-1}(D)\rightarrow A_{k-1}(C_{W\cap D/D})$라 하자. [명제 3](#prop3){: data-lid="1v8q5" }에 의하여 $C_{W\cap D/D}$는 $C_{W/X}\vert_{W\cap D}=C_{W/X}\times_W(W\cap D)$의 closed subscheme이다. 한편 $D$가 정의하는 pseudo-divisor를 $C_{W/X}\rightarrow X$를 따라 pullback한 것을 $D_C$라 하면 그 support는 $C_{W/X}\vert_{W\cap D}$이다. 

::: 명제 7
위의 상황에서 임의의 $\alpha\in A_k(X)$에 대하여 다음의 식 

$$D_C\cdot\sigma\alpha=\sigma_D(D\cdot\alpha)$$

이 $A_{k-1}(C_{W/X}\vert_{W\cap D})$에서 성립한다. 
:::
::: 증명
$\alpha=[V]$라 하고 $\beta=[M_V]$라 하자. $D$가 정의하는 pseudo-divisor를 $r:M\rightarrow X$를 따라 pullback한 것을 $D_M$이라 하면, 그 support는 $M\vert_D=M\times_XD$이고 $M_0\cap M\vert_D=C_{W/X}\vert_{W\cap D}$이다. $\sigma\alpha=M_0\cdot\beta$이므로 [§Divisor와의 교차, ⁋따름정리 6](/ko/math/intersection_theory/intersecting_with_divisors#cor6){: data-lid="i4brb" }의 둘째 결과에 의하여 $A_{k-1}(C_{W/X}\vert_{W\cap D})$에서 

$$D_C\cdot\sigma\alpha=D_M\cdot(M_0\cdot\beta)=M_0\cdot(D_M\cdot\beta)$$

이다. 이제 $\gamma=D_M\cdot\beta\in A_k(M\vert_D)$라 하자. Divisor와의 교차는 flat pullback과 교환하므로 $\gamma$의 $D\times(\mathbb{A}^1\setminus0)$으로의 restriction은 $D\cdot\alpha$의 pullback이다. 한편 $W\cap D\hookrightarrow D$의 deformation space $M_D$는 $M\vert_D$의 closed subscheme이고 $t\neq0$ 위에서 이와 같다. $\gamma_D\in A_k(M_D)$를 $D\cdot\alpha$의 pullback의 lift라 하면, localization sequence에 의하여 $A_k(M\vert_D)$에서 $\gamma-\gamma_D$는 $M_0\cap M\vert_D$ 위의 class의 pushforward이다. $\mathcal{O}_M(M_0)$이 trivial이므로 $M_0\cdot(\gamma-\gamma_D)=0$이고, [명제 5](#prop5){: data-lid="kgals" }에 의하여 $M_0\cdot\gamma=M_0\cdot\gamma_D=\sigma_D(D\cdot\alpha)$이다. 
:::

## 계산

$M_V$는 $V\times(\mathbb{A}^1\setminus0)$의 closure이므로, affine open subset에서 $\sigma[V]$는 $V$의 ideal의 모든 원소를 각각 $M$의 coordinate으로 바꾸어 적은 뒤 $t$로 나누어지는 만큼 나누고 $t=0$을 대입하여 얻을 수 있다. $X$와 $W$가 smooth이고 $V$의 ideal이 하나의 원소로 생성되면 이 계산은 그 원소에 대해서만 하면 충분하다. 

::: 예시 8
$X=\mathbb{A}^2=\Spec\mathbb{K}[\x,\y]$라 하자. 

1. $W$를 직선 $\y=0$이라 하면 $M$의 coordinate ring은 $\mathbb{K}[\x,t,\y t^{-1}]$이다. $u=\y t^{-1}$이라 하면 $M=\mathbb{A}^3$이고 $M_0=N_{W/X}$의 coordinate은 $\x,u$이다. Parabola $V=\{\y=\x^2\}$는 $M$에서 $tu=\x^2$으로 정의되므로 

    $$\sigma[V]=[\Spec\mathbb{K}[\x,u]/(\x^2)]=2[F_0]$$

    이다. 여기서 $F_c$는 $N_{W/X}$의 $\x=c$ 위의 fiber이다. $c\neq0$이고 $\operatorname{char}\mathbb{K}\neq2$일 때 $V'=\{\y=\x^2-c^2\}$에 대해서는 $tu=\x^2-c^2$이므로 $\sigma[V']=[F_c]+[F_{-c}]$이다. $V$와 $V'$이 $W$에 tangent인지에 따라 normal cone은 다른 모양을 갖지만, 모두 $N_{W/X}$의 fiber들로 이루어지고 그 개수는 중복도까지 고려하면 같다. 
2. $W$를 원점이라 하면 $M$의 coordinate ring은 $\mathbb{K}[\x,\y,t,\x t^{-1},\y t^{-1}]=\mathbb{K}[t,u,v]$이고, 여기서 $u=\x t^{-1}$, $v=\y t^{-1}$이다. Nodal cubic $V=\{\y^2=\x^2+\x^3\}$에 $\x=tu$, $\y=tv$를 대입하고 $t^2$으로 나누면 $M_V$는 $v^2=u^2+tu^3$으로 정의된다. 따라서 $\sigma[V]=[\{v^2=u^2\}]$이고, 이는 $\operatorname{char}\mathbb{K}\neq2$일 때 두 tangent line의 합이다. 

    일반적으로 원점에서 order $m$으로 소멸하는 $f$로 정의되는 curve $V$에 대하여 $M_V$의 방정식은 $t^{-m}f(tu,tv)$이고, $t=0$에서 이는 $f$의 degree $m$ 성분이다. 즉 $\sigma[V]$는 $T_0\mathbb{A}^2$의 $m$개의 직선의 합이고, $m$은 $V$의 원점에서의 중복도이다. ([§Cone과 Segre class, ⁋정리 13](/ko/math/intersection_theory/cones_and_segre_classes#thm13){: data-lid="z91nz" }) 
:::

첫째 예에서 $V$와 $W$의 교차는 $p:N_{W/X}\rightarrow W$에 대하여 $p^\ast$의 inverse를 $\sigma[V]$에 적용한 것이다. 이 과정은 $V\subseteq W$인 경우에도 그대로 의미를 갖는다. 가령 $W\hookrightarrow X$가 codimension $d$의 regular embedding이고 $V=W$가 variety이면 [명제 5](#prop5){: data-lid="1rxa7" }에 의하여 $\sigma[W]$는 $N=N_{W/X}$의 zero section의 class이고, 여기에 zero section의 Gysin map을 적용하면 

$$0_N^!\sigma[W]=0_N^!0_{N\ast}[W]=c_d(N)\cap[W]$$

를 얻는다. ([§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="o8pwp" }) $\mathbb{A}^2$의 원점을 따른 blowup의 exceptional divisor $E$에 대하여 이 class의 degree는 $-1$이었다. ([§Divisor와의 교차, ⁋예시 13](/ko/math/intersection_theory/intersecting_with_divisors#ex13){: data-lid="h16y3" }) 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
