---
title: "Cone과 Segre class"
description: "Scheme 위의 cone과 그 projective completion을 정의하고, 이를 이용하여 cone의 Segre class를 정의한다. Closed subscheme의 Segre class를 normal cone의 Segre class로 정의한 뒤, proper morphism과 flat morphism에 대한 birational invariance를 증명하고 그 leading term이 Samuel multiplicity임을 보인다."
excerpt: "Cone, projective completion, closed subscheme의 Segre class, birational invariance, multiplicity"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/cones_and_segre_classes
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 7

published: false
---

지금까지 우리가 교차시킬 수 있었던 것은 effective Cartier divisor와 vector bundle의 zero section이다. 일반적인 closed subscheme $W\subseteq X$에 대하여 이들과 같은 역할을 하는 것은 normal cone $C_{W/X}$이다. $W$가 effective Cartier divisor이면 $C_{W/X}$는 line bundle이지만 ([§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="a5gef" }), 일반적으로 이는 vector bundle이 아니고 여러 개의 irreducible component를 가질 수 있다. 이번 글에서는 vector bundle의 Segre class의 정의를 이러한 대상으로 확장하고, 이로부터 $W$가 $X$에 놓인 방식을 기록하는 $A_\ast(W)$의 원소를 얻는다. 

## Cone과 projective completion

Scheme $X$ 위의 quasi-coherent graded $\mathcal{O}_X$-algebra $\mathcal{A}^\bullet=\bigoplus_{d\geq0}\mathcal{A}^d$가 $\mathcal{A}^0=\mathcal{O}_X$를 만족하고, $\mathcal{A}^1$이 coherent이며 $\mathcal{A}^\bullet$이 $\mathcal{A}^1$로 생성된다 하자. 

::: 정의 1
위와 같은 $\mathcal{A}^\bullet$에 대하여 $p:C=\rSpec_X(\mathcal{A}^\bullet)\rightarrow X$를 $X$ 위의 *cone<sub>뿔</sub>*이라 부른다. 또 $C$의 *projective cone*과 *projective completion<sub>사영적 완비</sub>*을 각각 

$$\mathbb{P}(C)=\rProj_X(\mathcal{A}^\bullet),\qquad q:\mathbb{P}(C\oplus1)=\rProj_X(\mathcal{A}^\bullet[\z])\rightarrow X$$

으로 정의한다. 여기서 $\z$의 degree는 $1$이고, $\mathcal{A}^\bullet[\z]$의 degree $d$ 성분은 $\bigoplus_{k=0}^d\mathcal{A}^k\z^{d-k}$이다. 
:::

Affine open subset $U=\Spec A$ 위에서 $\mathcal{A}^\bullet$은 degree $1$ 원소 $a_0,\ldots,a_r$로 생성되는 graded $A$-algebra $S$이고, surjection $A[\x_0,\ldots,\x_r]\rightarrow S$에 의하여 $C\vert_U$와 $\mathbb{P}(C)\vert_U$는 각각 $U\times\mathbb{A}^{r+1}$과 $U\times\mathbb{P}^r$의 closed subscheme이다. 특히 $\mathbb{P}(C)$와 $\mathbb{P}(C\oplus1)$은 $X$ 위에서 proper이고, 이들 위에는 $\mathbb{P}^r$의 $\mathcal{O}(1)$로부터 오는 line bundle $\mathcal{O}(1)$이 있다. Surjection $\mathcal{A}^\bullet\rightarrow\mathcal{A}^0$은 closed embedding $X\rightarrow C$를 정의하고, 이를 $C$의 *zero section*이라 부른다. 

$X$ 위의 vector bundle $\mathcal{E}$에 대하여 $\mathcal{A}^\bullet=\Sym(\mathcal{E}^\vee)$로 두면 $C$는 $\mathcal{E}$의 total space $E$이고, $\mathbb{P}(C)$와 $\mathbb{P}(C\oplus1)$은 $\mathcal{O}(1)$까지 포함하여 $\mathbb{P}(\mathcal{E})$와 $\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)$이다. 다른 쪽 끝에는 $d>0$에 대하여 $\mathcal{A}^d=0$인 경우가 있다. 이 때 $C=X$이고 $\mathbb{P}(C)$는 공집합이지만 $\mathbb{P}(C\oplus1)=X$이다. 

::: 명제 2
Scheme $X$ 위의 cone $C$에 대하여 다음이 성립한다. 

1. $\z$는 $\mathbb{P}(C\oplus1)$ 위의 $\mathcal{O}(1)$의 section이고, 그 zero scheme은 effective Cartier divisor $\mathbb{P}(C)$이며 그 여집합은 $C$이다. 또 $\mathcal{O}(1)$의 $\mathbb{P}(C)$로의 restriction은 $\mathbb{P}(C)$ 위의 $\mathcal{O}(1)$이다. 
2. $C$의 irreducible component $C_1,\ldots,C_m$에 reduced structure를 주면 각각의 $C_i$는 $X$의 subvariety $X_i=p(C_i)$ 위의 cone이다. 또 $\mathbb{P}(C\oplus1)$의 irreducible component는 $\mathbb{P}(C_1\oplus1),\ldots,\mathbb{P}(C_m\oplus1)$이고, 그 중복도는 $C_i$의 $C$에서의 중복도 $m_i$와 같다. 
3. $C$가 pure dimension $n$이면 $\mathbb{P}(C\oplus1)$은 pure dimension $n$이고 $\mathbb{P}(C)$는 공집합이거나 pure dimension $n-1$이며, 다음의 식 

    $$[\mathbb{P}(C\oplus1)]=\sum_{i=1}^mm_i[\mathbb{P}(C_i\oplus1)],\qquad c_1(\mathcal{O}(1))\cap[\mathbb{P}(C\oplus1)]=[\mathbb{P}(C)]$$

    이 성립한다. 
:::
::: 증명
1. $X=\Spec A$이고 $C=\Spec S$라 하자. $a\in S$를 $a/\z^{\deg a}$로 옮기면 $S\cong S[\z]_{(\z)}$이므로 $\z\neq0$인 open subset은 $C$이다. Degree $1$ 원소 $a\in S$에 대하여 $a\neq0$인 affine open subset의 coordinate ring은 

    $$S[\z]_{(a)}=S_{(a)}[\z/a]$$

    이고 이는 $S_{(a)}$ 위의 polynomial ring이다. 따라서 $\z$의 local equation $\z/a$는 non-zerodivisor이고 그 quotient는 $S_{(a)}$이다. 이러한 open subset들과 $C$는 $\mathbb{P}(C\oplus1)$을 덮으므로 첫째 주장을 얻고, 둘째 주장은 $\mathcal{A}^\bullet[\z]/(\z)=\mathcal{A}^\bullet$으로부터 얻는다. 
2. 다시 $X=\Spec A$이고 $C=\Spec S$라 하자. $S$의 minimal prime ideal $\mathfrak{p}$에 속하는 homogeneous element들이 생성하는 ideal은 prime ideal이므로 ([\[가환대수학\] §등급환의 국소화, ⁋보조정리 2](/ko/math/commutative_algebra/localization_of_graded_rings#lem2){: data-lid="6cu6h" }) $\mathfrak{p}$는 homogeneous이다. 따라서 $S/\mathfrak{p}$는 degree $1$ 원소들로 생성되는 graded integral domain이고, 그 degree $0$ 성분은 $A/(A\cap\mathfrak{p})$이다. 즉 $C_i$는 $X$의 closed subvariety 위의 cone이고, zero section을 가지므로 이 subvariety는 $p(C_i)$이다. 

    첫째 결과에 의하여 $\mathbb{P}(C)$는 $\mathbb{P}(C\oplus1)$의 effective Cartier divisor이므로 어떠한 irreducible component도 포함하지 않는다. 따라서 $\mathbb{P}(C\oplus1)$의 irreducible component들은 open subset $C$의 irreducible component들의 closure이고 그 중복도도 같다. $(S/\mathfrak{p})[\z]$는 integral domain이므로 $\mathbb{P}(C_i\oplus1)$은 variety이고 $C_i$를 open subset으로 포함하며, 따라서 $C_i$의 closure이다. 
3. $C_i$는 $\mathbb{P}(C_i\oplus1)$의 공집합이 아닌 open subset이므로 둘의 차원이 같고, 이로부터 첫째 식을 얻는다. $\mathbb{P}(C)$는 pure dimension $n$인 scheme의 effective Cartier divisor이므로 공집합이거나 pure dimension $n-1$이다. 둘째 식은 [§Divisor와의 교차, ⁋명제 12](/ko/math/intersection_theory/intersecting_with_divisors#prop12){: data-lid="avejn" }의 첫째와 셋째 결과를 $\mathbb{P}(C)\subseteq\mathbb{P}(C\oplus1)$에 적용한 것이다. 
:::

둘째 결과에서 $\mathbb{P}(C\oplus1)$을 $\mathbb{P}(C)$로 바꾸면 주장은 성립하지 않는다. $C$의 irreducible component $C_i$가 zero section에 포함되면 $\mathbb{P}(C_i)$가 공집합이 되어, $\mathbb{P}(C)$는 이 component에 대한 정보를 잃기 때문이다. 

## Cone의 Segre class

Vector bundle의 Segre class는 $\mathbb{P}(\mathcal{E})$ 위에서 $c_1(\mathcal{O}(1))$의 거듭제곱을 취하고 이를 pushforward하여 정의하였다. ([§Segre class와 Chern class, ⁋정의 1](/ko/math/intersection_theory/chern_classes#def1){: data-lid="18ajq" }) Cone에 대해서는 $X$의 cycle을 pullback하는 대신 cone 자신의 fundamental cycle을 사용하며, 위에서 본 이유로 $\mathbb{P}(C)$ 대신 $\mathbb{P}(C\oplus1)$을 사용한다. 

::: 정의 3
Scheme $X$ 위의 cone $C$에 대하여, 다음의 식 

$$s(C)=q_\ast\Bigl(\sum_{i\geq0}c_1(\mathcal{O}(1))^i\cap[\mathbb{P}(C\oplus1)]\Bigr)\in A_\ast(X)$$

으로 정의된 class를 $C$의 *Segre class*라 부른다. 
:::

$k<0$이면 $A_k=0$이므로 우변의 합은 유한하다. $s(C)$는 homomorphism이 아니라 $A_\ast(X)$의 원소이다. 다음 명제의 둘째 결과에 의하면 vector bundle의 경우 이는 앞서 정의한 homomorphism $s(\mathcal{E})=c(\mathcal{E})^{-1}$을 $[X]$에 적용한 것이다. 

::: 명제 4
Scheme $X$ 위의 cone $C$와 그 irreducible component $C_1,\ldots,C_m$, 이들의 중복도 $m_1,\ldots,m_m$에 대하여 다음이 성립한다. 

1. $A_\ast(X)$에서 $s(C)=\sum_{i=1}^mm_is(C_i)$이다. 여기서 $s(C_i)\in A_\ast(p(C_i))$는 $A_\ast(X)$로의 pushforward를 뜻한다. 
2. $C$가 vector bundle $\mathcal{E}$의 total space이면 $s(C)=c(\mathcal{E})^{-1}\cap[X]$이다. 
3. $\mathcal{A}^\bullet[\z]$가 정의하는 cone을 $C\oplus1$이라 하면 $s(C\oplus1)=s(C)$이다. 
4. $C$가 pure dimensional이라 하고 projection을 $\pi:\mathbb{P}(C)\rightarrow X$라 하자. 그럼 다음의 식 

    $$s(C)=\sum_{C_i\subseteq X}m_i[C_i]+\pi_\ast\Bigl(\sum_{i\geq0}c_1(\mathcal{O}(1))^i\cap[\mathbb{P}(C)]\Bigr)$$

    이 성립한다. 여기서 첫째 합은 zero section에 포함되는 irreducible component들에 대한 것이다. 
:::
::: 증명
1. $\mathbb{P}(C\oplus1)$ 위의 $\mathcal{O}(1)$의 $\mathbb{P}(C_i\oplus1)$로의 restriction은 $\mathcal{O}(1)$이므로, 이는 [명제 2](#prop2){: data-lid="v9qdh" }의 둘째 결과와 projection formula로부터 얻어진다. 
2. $X$의 irreducible component를 $X_1,\ldots,X_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하자. $E$는 국소적으로 $X\times\mathbb{A}^e$이므로 그 irreducible component는 $E\vert_{X_i}$들이다. $\xi_i$를 $X_i$의 generic point라 하면 $E\vert_{X_i}$의 generic point에서의 local ring은 $\mathcal{O}_{X,\xi_i}$ 위에서 flat이고, $\mathfrak{m}_{\xi_i}$로 나눈 quotient는 field이다. 따라서 그 length는 $m_i$이다. 첫째 결과에 의하여 $X$를 $X_i$로 바꾸어 $X$가 variety라 해도 된다. 이 때 $[\mathbb{P}(\mathcal{E}\oplus\mathcal{O}_X)]=q^\ast[X]$이고, $\mathcal{E}\oplus\mathcal{O}_X$의 rank를 $e+1$이라 하면 [§Segre class와 Chern class, ⁋정의 1](/ko/math/intersection_theory/chern_classes#def1){: data-lid="c8hd8" }에 의하여 

    $$s(C)=\sum_{i\geq0}q_\ast\bigl(c_1(\mathcal{O}(1))^i\cap q^\ast[X]\bigr)=\sum_{i\geq0}s_{i-e}(\mathcal{E}\oplus\mathcal{O}_X)\cap[X]=s(\mathcal{E}\oplus\mathcal{O}_X)\cap[X]$$

    이다. $c(\mathcal{E}\oplus\mathcal{O}_X)=c(\mathcal{E})$이므로 원하는 식을 얻는다. ([§Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="obi3f" })
3. $C\oplus1$의 irreducible component들은 $C_i\oplus1$이고 그 중복도는 $m_i$이므로 첫째 결과에 의하여 $C$가 variety라 해도 된다. $C\oplus1$의 projective completion을 $q':\mathbb{P}'\rightarrow X$라 하면 [명제 2](#prop2){: data-lid="hm4ac" }를 $C\oplus1$에 적용하여 $c_1(\mathcal{O}(1))\cap[\mathbb{P}']=[\mathbb{P}(C\oplus1)]$을 얻는다. 따라서 $s(C\oplus1)=q'_\ast[\mathbb{P}']+s(C)$이다. 그런데 $p(C)$는 $C$의 zero section과 isomorphic하므로 $\dim p(C)\leq\dim C<\dim\mathbb{P}'$이고, $q'_\ast[\mathbb{P}']=0$이다. 
4. [명제 2](#prop2){: data-lid="w01mw" }의 셋째 결과에 의하여 [정의 3](#def3){: data-lid="ct4gs" }의 $i\geq1$인 항들의 합은 둘째 항이다. $i=0$인 항은 $\sum_im_iq_\ast[\mathbb{P}(C_i\oplus1)]$이고, $\dim p(C_i)<\dim C_i$이면 $q_\ast[\mathbb{P}(C_i\oplus1)]=0$이다. $\dim p(C_i)=\dim C_i$이면 variety $C_i$는 자신의 zero section과 같은 차원을 가지므로 $C_i=p(C_i)$이고, $\mathbb{P}(C_i\oplus1)=C_i$이므로 $q_\ast[\mathbb{P}(C_i\oplus1)]=[C_i]$이다. 
:::

셋째 결과에 의하면 trivial summand를 몇 번 더하더라도 결과는 바뀌지 않는다. 즉 $\mathbb{P}(C)$에서 $\mathbb{P}(C\oplus1)$로 바꾸는 것이 의미를 갖는 것은 넷째 결과의 첫째 합 때문이고, 이 합은 다음 예시에서와 같이 실제로 나타난다. 

::: 예시 5
$X=\mathbb{A}^1=\Spec\mathbb{K}[\x]$ 위의 cone $C=\Spec\mathbb{K}[\x,\y]/(\x\y)$를 생각하자. 여기서 $\y$의 degree는 $1$이다. $C$는 zero section $C_1=X$와 원점 위의 fiber $C_2=\mathbb{A}^1$의 합집합이고 두 component의 중복도는 모두 $1$이다. $C_1$은 $X$ 위의 rank $0$ vector bundle이고 $C_2$는 원점 위의 line bundle이므로, [명제 4](#prop4){: data-lid="tnu7k" }에 의하여 

$$s(C)=[X]+[0]\in A_1(X)\oplus A_0(X)$$

이다. (물론 $A_0(\mathbb{A}^1)=0$이므로 둘째 항은 class로서는 $0$이고, $X$를 $\mathbb{P}^1$로 확장하면 $0$이 아니게 된다.) 한편 $\mathbb{P}(C)=\rProj_X(\mathbb{K}[\x,\y]/(\x\y))$는 원점 위의 한 점이므로, $\mathbb{P}(C)$만으로는 $[0]$밖에 얻지 못한다. 

이 cone은 reducible scheme의 normal cone으로 나타난다. 실제로 $Y=\Spec\mathbb{K}[\x,\y]/(\x\y)$에서 $\y=0$으로 정의되는 직선을 $W$라 하면, $W$의 ideal의 $m$번째 거듭제곱은 $m\geq1$일 때 $\y^m$으로 생성되고 $\x\y^m=0$이므로 $C_{W/Y}\cong C$이다. 
:::

## Closed subscheme의 Segre class

이제 closed subscheme $W\subseteq X$의 ideal sheaf를 $\mathcal{I}$라 하자. $\mathcal{I}$는 coherent이므로 $\bigoplus_{m\geq0}\mathcal{I}^m/\mathcal{I}^{m+1}$은 우리의 조건을 만족하는 graded $\mathcal{O}_W$-algebra이고, normal cone 

$$C_{W/X}=\rSpec_W\Bigl(\bigoplus_{m\geq0}\mathcal{I}^m/\mathcal{I}^{m+1}\Bigr)$$

은 $W$ 위의 cone이다. $W\hookrightarrow X$가 regular embedding일 때 ([\[스킴\] §완전교차, ⁋정의 1](/ko/math/scheme_theory/complete_intersections#def1){: data-lid="9tfa4" }) $\mathcal{I}/\mathcal{I}^2$은 locally free이고, 이 때 normal cone은 normal bundle $N_{W/X}=(\mathcal{I}/\mathcal{I}^2)^\vee$이다. 이는 다음으로부터 얻어진다. 

::: 보조정리 6
Ring $A$의 regular sequence $a_1,\ldots,a_d$와 $\mathfrak{a}=(a_1,\ldots,a_d)$에 대하여, $T_i$를 $a_i$의 $\mathfrak{a}/\mathfrak{a}^2$에서의 image로 옮기는 homomorphism 

$$(A/\mathfrak{a})[T_1,\ldots,T_d]\rightarrow\bigoplus_{m\geq0}\mathfrak{a}^m/\mathfrak{a}^{m+1}$$

은 isomorphism이다. 
:::
::: 증명
전사임은 분명하다. 단사임을 보이기 위해, degree $m$의 homogeneous polynomial $F\in A[T_1,\ldots,T_d]$가 $F(a_1,\ldots,a_d)\in\mathfrak{a}^{m+1}$을 만족한다 하자. $\mathfrak{a}^{m+1}=\mathfrak{a}\cdot\mathfrak{a}^m$이므로 계수가 모두 $\mathfrak{a}$에 속하는 degree $m$의 homogeneous polynomial $F'$이 존재하여 $F'(a_1,\ldots,a_d)=F(a_1,\ldots,a_d)$이다. 따라서 $F$를 $F-F'$으로 바꾸면, $F(a_1,\ldots,a_d)=0$일 때 $F$의 계수가 모두 $\mathfrak{a}$에 속한다는 것을 보이면 충분하다. 

$d$에 대한 귀납법을 사용한다. $d=1$이면 $F=cT_1^m$이고 $a_1$은 non-zerodivisor이므로 $c=0$이다. $d>1$이라 하고 $\mathfrak{b}=(a_1,\ldots,a_{d-1})$이라 하자. 귀납적 가정에 의하여 각각의 $\mathfrak{b}^k/\mathfrak{b}^{k+1}$은 free $A/\mathfrak{b}$-module이고 $a_d$는 $A/\mathfrak{b}$ 위에서 non-zerodivisor이므로, $a_dx\in\mathfrak{b}^m$이면 $x\in\mathfrak{b}^m$이다. 

이제 $m$에 대한 귀납법을 사용한다. $m=0$이면 자명하다. $m>0$이라 하고 $F=G+T_dH$로 적자. 여기서 $G$는 $T_1,\ldots,T_{d-1}$의 degree $m$ polynomial이고 $H$는 degree $m-1$ polynomial이다. $a_dH(a_1,\ldots,a_d)=-G(a_1,\ldots,a_{d-1})\in\mathfrak{b}^m$이므로 $H(a_1,\ldots,a_d)\in\mathfrak{b}^m$이다. $\mathfrak{b}^m\subseteq\mathfrak{a}^m$이므로 처음의 관찰과 $m$에 대한 귀납적 가정에 의하여 $H$의 계수는 모두 $\mathfrak{a}$에 속한다. 또 $T_1,\ldots,T_{d-1}$의 degree $m$의 homogeneous polynomial $h$가 존재하여 $H(a_1,\ldots,a_d)=h(a_1,\ldots,a_{d-1})$이다. 그럼 $G+a_dh$는 $(a_1,\ldots,a_{d-1})$에서 $0$이므로 $d$에 대한 귀납적 가정에 의하여 그 계수는 모두 $\mathfrak{b}$에 속하고, 따라서 $G$의 계수는 모두 $\mathfrak{a}$에 속한다. 
:::

::: 정의 7
Closed subscheme $W\subseteq X$에 대하여 $s(W,X)=s(C_{W/X})\in A_\ast(W)$를 $W$의 $X$에서의 *Segre class*라 부른다. 
:::

$W\hookrightarrow X$가 regular embedding이면 [보조정리 6](#lem6){: data-lid="ajct4" }과 [명제 4](#prop4){: data-lid="6qixo" }에 의하여 

$$s(W,X)=c(N_{W/X})^{-1}\cap[W]$$

이다. 특히 effective Cartier divisor $D$에 대하여 $s(D,X)=\sum_{i\geq0}(-1)^ic_1(\mathcal{O}_X(D)\vert_D)^i\cap[D]$이다. $W=X$이면 $C_{X/X}=X$이므로 $s(X,X)=[X]$이다. 

일반적인 $W$의 normal cone은 blowup을 통해 다룰 수 있다. Scheme $X$와 closed subscheme $W$에 대하여, $W$를 따른 *blowup*은 앞에서와 같이 

$$\pi:\Bl_WX=\rProj_X\Bigl(\bigoplus_{m\geq0}\mathcal{I}^m\Bigr)\rightarrow X$$

이다. $X=\Spec A$이고 $W$가 ideal $I$로 정의된다 하자. Degree $1$ 원소로 본 $b\in I$에 대하여 $b\neq0$인 affine open subset의 coordinate ring은 $x/b^m$, $x\in I^m$의 꼴의 원소들로 이루어지고, $I$는 이 ring에서 $b$로 생성되는 ideal을 생성한다. 만일 $b\cdot(x/b^m)=0$이면 $A$에서 $b^{k+1}x=0$인 $k$가 존재하므로 $x/b^m=0$이다. 즉 $b$는 이 ring의 non-zerodivisor이다. 따라서 $E=\pi^{-1}(W)$는 $\Bl_WX$의 effective Cartier divisor이고, 그 ideal sheaf $\mathcal{I}\cdot\mathcal{O}_{\Bl_WX}$는 $\mathcal{O}(1)$이다. 또 $\bigoplus_m\mathcal{I}^m\otimes\mathcal{O}_X/\mathcal{I}=\bigoplus_m\mathcal{I}^m/\mathcal{I}^{m+1}$이므로 

$$E=\mathbb{P}(C_{W/X}),\qquad\mathcal{O}_{\Bl_WX}(E)\vert_E=\mathcal{O}(-1)$$

이다. $E$를 이 blowup의 *exceptional divisor*라 부른다. $W$의 여집합 위에서 $\pi$는 isomorphism이다. 

이를 $X\times\mathbb{A}^1$의 closed subscheme $W\times0$에 적용하면 projective completion을 얻는다. $\mathbb{A}^1$의 coordinate을 $t$라 하면 $W\times0$의 ideal sheaf는 $\mathcal{J}=(\mathcal{I},t)$이고, $m<0$일 때 $\mathcal{I}^m=\mathcal{O}_X$로 적기로 하면 

$$\mathcal{J}^m=\bigoplus_{k\geq0}\mathcal{I}^{m-k}t^k,\qquad\mathcal{J}^m/\mathcal{J}^{m+1}=\bigoplus_{k=0}^m(\mathcal{I}^{m-k}/\mathcal{I}^{m-k+1})t^k$$

이다. 즉 $t$의 $\mathcal{J}/\mathcal{J}^2$에서의 image를 $\z$로 적으면 $\bigoplus_m\mathcal{J}^m/\mathcal{J}^{m+1}=\bigl(\bigoplus_m\mathcal{I}^m/\mathcal{I}^{m+1}\bigr)[\z]$이고, 따라서 $\Bl_{W\times0}(X\times\mathbb{A}^1)$의 exceptional divisor는 $\mathbb{P}(C_{W/X}\oplus1)$이다. $X$의 irreducible component가 $W$에 포함되더라도 $X\times\mathbb{A}^1$의 irreducible component는 $W\times0$에 포함되지 않으므로, 이 blowup은 $\Bl_WX$와 달리 모든 component를 보존한다. 

::: 명제 8
Pure dimension $n$인 scheme $X$와 closed subscheme $W\subseteq X$에 대하여 다음이 성립한다. 

1. $C_{W/X}$는 공집합이거나 pure dimension $n$이다. 
2. $X$의 irreducible component를 $X_1,\ldots,X_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하면 $C_{W/X}$ 위의 cycle로서 $[C_{W/X}]=\sum_{i=1}^mm_i[C_{W\cap X_i/X_i}]$이고, $A_\ast(W)$에서 $s(W,X)=\sum_{i=1}^mm_is(W\cap X_i,X_i)$이다. 
:::
::: 증명
$\widetilde{M}=\Bl_{W\times0}(X\times\mathbb{A}^1)$과 그 exceptional divisor $E=\mathbb{P}(C_{W/X}\oplus1)$을 생각하자. $E$는 effective Cartier divisor이므로 $\widetilde{M}$의 어떠한 irreducible component도 포함하지 않는다. 따라서 $\widetilde{M}$의 irreducible component들은 $\widetilde{M}\setminus E=(X\times\mathbb{A}^1)\setminus(W\times0)$의 irreducible component들의 closure이다. $W\times0$은 $X\times\mathbb{A}^1$의 어떠한 irreducible component도 포함하지 않으므로, 이들은 $(X_i\times\mathbb{A}^1)\setminus(W\times0)$의 closure $\widetilde{M}_i$들이고 그 중복도는 $m_i$이며 차원은 모두 $n+1$이다. 

$\mathcal{J}$가 $\mathcal{O}_{X_i\times\mathbb{A}^1}$에서 생성하는 ideal sheaf를 $\mathcal{J}_i$라 하면 surjection $\bigoplus_m\mathcal{J}^m\rightarrow\bigoplus_m\mathcal{J}_i^m$은 closed embedding $\Bl_{(W\cap X_i)\times0}(X_i\times\mathbb{A}^1)\rightarrow\widetilde{M}$을 정의하고, 이 blowup은 variety이므로 $\widetilde{M}_i$와 같다. 이로부터 $E\cap\widetilde{M}_i$는 $\mathcal{J}_i$가 생성하는 ideal sheaf로 정의되고, 따라서 $\mathbb{P}(C_{W\cap X_i/X_i}\oplus1)$이다. 이제 [§Cycle과 rational equivalence, ⁋명제 9](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop9){: data-lid="eyxiq" }를 $\widetilde{M}$과 $E$에 적용하면 $E$는 공집합이거나 pure dimension $n$이고 

$$[\mathbb{P}(C_{W/X}\oplus1)]=\sum_{i=1}^mm_i[\mathbb{P}(C_{W\cap X_i/X_i}\oplus1)]$$

이다. $C_{W/X}$는 $E$의 open subset이므로 첫째 결과를 얻고, 위의 식을 $C_{W/X}$로 restrict하면 둘째 결과의 첫째 식을 얻는다. 또 위의 식에 $c_1(\mathcal{O}(1))$의 거듭제곱들을 적용하여 pushforward하면 둘째 식을 얻는다. 
:::

가령 [예시 5](#ex5){: data-lid="6z4xy" }의 $W\subseteq Y$에 대하여 $Y$의 두 component는 $W$와 $\x=0$으로 정의되는 직선 $L$이다. $s(W,W)=[W]$이고 $s(W\cap L,L)=s(0,L)=[0]$이므로, 이들의 합은 앞에서 cone을 직접 계산하여 얻은 것과 같다. 

## Birational invariance

Segre class의 가장 중요한 성질은 birational proper morphism에 의한 pushforward로 보존된다는 것이다. 

::: 정리 9
Pure dimensional scheme들 사이의 morphism $\varphi:X'\rightarrow X$와 closed subscheme $W\subseteq X$에 대하여, $W'=\varphi^{-1}(W)$라 하고 $\varphi$가 유도하는 morphism을 $g:W'\rightarrow W$라 하자. 

1. $\varphi$가 proper이고 $X$가 variety이며 $\varphi_\ast[X']=d[X]$가 cycle의 등식으로 성립하면 $A_\ast(W)$에서 $g_\ast s(W',X')=d\cdot s(W,X)$이다. 
2. $\varphi$가 relative dimension $n$의 flat morphism이면 $A_\ast(W')$에서 $s(W',X')=g^\ast s(W,X)$이다. 
:::
::: 증명
1. $X'$의 irreducible component를 $X'_1,\ldots,X'_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하고 $Y_i=\varphi(X'_i)$라 하자. $\varphi_\ast[X'_i]=d_i[Y_i]$라 하면 $d_i\geq0$이고 $\sum_im_id_i[Y_i]=d[X]$이므로, $Y_i\neq X$인 $i$에 대해서는 $d_i=0$이고 $\sum_im_id_i=d$이다. [명제 8](#prop8){: data-lid="ch3ox" }에 의하여 $s(W',X')=\sum_im_is(W'\cap X'_i,X'_i)$이므로, $X'_i\rightarrow Y_i$와 $W\cap Y_i$에 대하여 주장을 보이면 $Y_i\neq X$인 항은 $0$이 되고 나머지 항의 합은 $d\cdot s(W,X)$가 된다. 따라서 $X$와 $X'$이 모두 variety이고 $\varphi$가 전사라 해도 된다. 

    $\widetilde{M}=\Bl_{W\times0}(X\times\mathbb{A}^1)$, $\widetilde{M}'=\Bl_{W'\times0}(X'\times\mathbb{A}^1)$이라 하고 이들의 exceptional divisor를 각각 $E$, $E'$이라 하자. $W\times0$과 $W'\times0$의 ideal sheaf를 $\mathcal{J},\mathcal{J}'$이라 하면 $\mathcal{J}'=\mathcal{J}\cdot\mathcal{O}_{X'\times\mathbb{A}^1}$이므로, $\mathcal{J}^m$의 pullback에서 $\mathcal{J}'^m$으로의 surjection은 closed embedding $\widetilde{M}'\rightarrow\widetilde{M}\times_XX'$을 정의한다. 이를 $\widetilde{M}$으로의 projection과 합성하여 얻는 morphism $F:\widetilde{M}'\rightarrow\widetilde{M}$은 proper이고 $F^\ast\mathcal{O}(1)=\mathcal{O}(1)$이다. 또 $\mathcal{J}\cdot\mathcal{O}_{\widetilde{M}'}=\mathcal{J}'\cdot\mathcal{O}_{\widetilde{M}'}$이므로 $F^\ast E=E'$이다. 

    $\widetilde{M}$과 $\widetilde{M}'$은 variety이고 $F$는 $\varphi\times\id:X'\times\mathbb{A}^1\rightarrow X\times\mathbb{A}^1$과 공집합이 아닌 open subset 위에서 일치하므로 전사이다. $\dim X'=\dim X$이면 $F$가 유도하는 function field의 extension의 degree는 $[K(X')(t):K(X)(t)]=[K(X'):K(X)]=d$이고, $\dim X'>\dim X$이면 $d=0$이다. 즉 $F_\ast[\widetilde{M}']=d[\widetilde{M}]$이다. $F$의 restriction을 $G:E'\rightarrow E$라 하자. $E$와 $E'$은 각각 variety $\widetilde{M}$과 $\widetilde{M}'$의 effective Cartier divisor이므로 $E\cdot[\widetilde{M}]=[E]$이고 $F^\ast E\cdot[\widetilde{M}']=[E']$이며, 따라서 [§Divisor와의 교차, ⁋명제 4](/ko/math/intersection_theory/intersecting_with_divisors#prop4){: data-lid="4h6gd" }의 셋째 결과에 의하여 $A_\ast(E)$에서 

    $$G_\ast[E']=G_\ast(F^\ast E\cdot[\widetilde{M}'])=E\cdot F_\ast[\widetilde{M}']=d[E]$$

    이다. Projection을 $q:E\rightarrow W$, $q':E'\rightarrow W'$이라 하면 $g\circ q'=q\circ G$이므로 

    $$\begin{aligned}g_\ast s(W',X')&=q_\ast G_\ast\Bigl(\sum_{i\geq0}c_1(G^\ast\mathcal{O}(1))^i\cap[E']\Bigr)\\&=q_\ast\Bigl(\sum_{i\geq0}c_1(\mathcal{O}(1))^i\cap G_\ast[E']\Bigr)=d\cdot s(W,X)\end{aligned}$$

    이다. 
2. $W$와 $W'$의 ideal sheaf를 $\mathcal{I},\mathcal{I}'$이라 하자. $\varphi$가 flat이므로 $\varphi^\ast\mathcal{I}^m\rightarrow\mathcal{I}'^m$은 isomorphism이고, 따라서 $g^\ast(\mathcal{I}^m/\mathcal{I}^{m+1})\cong\mathcal{I}'^m/\mathcal{I}'^{m+1}$이다. 즉 다음의 식 

    $$C_{W'/X'}=C_{W/X}\times_WW',\qquad\mathbb{P}(C_{W'/X'}\oplus1)=\mathbb{P}(C_{W/X}\oplus1)\times_WW'$$

    이 성립하고, 둘째 식에서 두 $\mathcal{O}(1)$은 pullback에 의하여 대응된다. ([\[스킴\] §준연접층, ⁋명제 24](/ko/math/scheme_theory/quasicoherent_sheaves#prop24){: data-lid="6nqhk" }) $g$의 base change를 $G:\mathbb{P}(C_{W'/X'}\oplus1)\rightarrow\mathbb{P}(C_{W/X}\oplus1)$이라 하면, [명제 8](#prop8){: data-lid="36j8z" }에 의하여 $\mathbb{P}(C_{W/X}\oplus1)$은 pure dimensional이므로 [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="aik7b" }에 의하여 $G^\ast[\mathbb{P}(C_{W/X}\oplus1)]=[\mathbb{P}(C_{W'/X'}\oplus1)]$이다. 이제 [§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="kl2df" }과 [§Divisor와의 교차, ⁋명제 9](/ko/math/intersection_theory/intersecting_with_divisors#prop9){: data-lid="y3qsq" }에 의하여 

    $$g^\ast q_\ast\bigl(c_1(\mathcal{O}(1))^i\cap[\mathbb{P}(C_{W/X}\oplus1)]\bigr)=q'_\ast\bigl(c_1(\mathcal{O}(1))^i\cap[\mathbb{P}(C_{W'/X'}\oplus1)]\bigr)$$

    이고, 이를 $i$에 대하여 더하면 된다. 
:::

첫째 결과의 가정은 rational equivalence class의 등식으로 바꿀 수 없다. 가령 $W=X'$이 $X=\mathbb{A}^1$의 원점이고 $\varphi$가 inclusion이면 $A_0(\mathbb{A}^1)=0$이므로 $\varphi_\ast[X']$의 class는 $0$이지만, $s(W',X')=[W']$의 pushforward는 $A_0(W)$에서 $0$이 아니다. 한편 $X'\rightarrow X$가 birational이면 이 가정은 $d=1$에 대하여 성립하고, 따라서 $g_\ast s(W',X')=s(W,X)$이다. $W'$과 $W$의 normal cone은 일반적으로 전혀 다른 모양을 가지므로 이는 cone들 사이의 관계로부터는 보이지 않는 등식이다. 특히 $X'=\Bl_WX$로 택하면 $W'$은 effective Cartier divisor가 되고, Segre class의 계산은 line bundle의 first Chern class의 계산으로 바뀐다. 

::: 따름정리 10
Variety $X$의 closed subscheme $W\neq X$에 대하여, $\pi:\widetilde{X}=\Bl_WX\rightarrow X$의 exceptional divisor를 $E$, $\pi$의 restriction을 $g:E\rightarrow W$라 하자. $E$와의 교차를 거듭하여 얻은 class를 $E^1=[E]$, $E^{k+1}=E\cdot E^k\in A_{\dim X-k-1}(E)$로 적으면 다음의 식 

$$s(W,X)=\sum_{k\geq1}(-1)^{k-1}g_\ast(E^k)=g_\ast\Bigl(\sum_{i\geq0}c_1(\mathcal{O}(1))^i\cap[\mathbb{P}(C_{W/X})]\Bigr)$$

이 $A_\ast(W)$에서 성립한다. 
:::
::: 증명
$\pi$는 birational proper morphism이고 $\pi^{-1}(W)=E$이므로 [정리 9](#thm9){: data-lid="vvepq" }에 의하여 $s(W,X)=g_\ast s(E,\widetilde{X})$이다. $E$는 effective Cartier divisor이므로 

$$s(E,\widetilde{X})=\sum_{i\geq0}(-1)^ic_1(\mathcal{O}_{\widetilde{X}}(E)\vert_E)^i\cap[E]$$

이고, 여기서 $c_1(\mathcal{O}_{\widetilde{X}}(E)\vert_E)\cap E^k=E^{k+1}$이다. 둘째 등호는 $\mathcal{O}_{\widetilde{X}}(E)\vert_E=\mathcal{O}(-1)$로부터 얻어진다. 
:::

$X$가 variety이고 $W\neq X$이면 $C_{W/X}$의 irreducible component는 $\dim W<\dim X$이므로 zero section에 포함되지 않고, 둘째 등호는 [명제 4](#prop4){: data-lid="5ge94" }의 넷째 결과에서도 얻어진다. 

## 중복도

$s(W,X)$에서 차원이 가장 큰 항들은 $W$의 irreducible component들의 일차결합이다. 이제 그 계수가 가환대수학에서 정의한 중복도와 같다는 것을 보인다. 

Pure dimensional scheme $X$의 closed subscheme $W$와 $W$의 irreducible component $Z$를 생각하자. $\dim Z=k$라 하면 $Z$를 포함하는 $W$의 $(k+1)$차원 subvariety는 존재하지 않으므로, $A_k(W)$의 원소에 대하여 $[Z]$의 계수가 잘 정의된다. 

::: 정의 11
위의 상황에서 $s(W,X)$의 $k$차원 성분에서의 $[Z]$의 계수를 $X$의 $W$를 따른 $Z$에서의 *중복도<sub>multiplicity</sub>*라 부르고 $(e_WX)_Z$로 적는다. $W=Z$이면 이를 간단히 $e_ZX$로 적는다. 
:::

[정리 9](#thm9){: data-lid="tpg2z" }의 둘째 결과를 open embedding에 적용하면 $(e_WX)_Z$는 $Z$의 generic point의 열린 근방에서 계산할 수 있다. 이를 generic point에서의 local ring으로 나타내기 위하여 우선 다음을 보이자. 

::: 보조정리 12
$k$차원 variety $Z$와 $Z\times\mathbb{P}^r$의 $k+\delta$차원 subvariety $Y$가 주어지고 projection $q:Y\rightarrow Z$가 전사라 하자. $K=K(Z)$라 하고 $Y$의 generic fiber $Y_K\subseteq\mathbb{P}^r_K$의 homogeneous coordinate ring을 $R$이라 하자. 그럼 충분히 큰 $n$에 대하여 $\dim_KR_n$은 $n$에 대한 degree $\delta$의 polynomial이고, 그 leading coefficient를 $c$라 하면 $c>0$이며 $A_k(Z)$에서 다음의 식 

$$q_\ast\bigl(c_1(\mathcal{O}(1))^\delta\cap[Y]\bigr)=\delta!c\cdot[Z]$$

이 성립한다. 
:::
::: 증명
$Y_K$는 function field가 $L=K(Y)$인 $K$ 위의 integral scheme이고 $\dim Y_K=\trdeg_KL=\delta$이다. $R=K[\x_0,\ldots,\x_r]/\mathfrak{p}$이고 $\mathfrak{p}$는 $\x_0,\ldots,\x_r$을 모두 포함하지는 않는 homogeneous prime ideal이다. $\x_j\not\in\mathfrak{p}$인 $j$를 고정하면 $\x_j$는 $R$의 non-zerodivisor이다. $\delta$에 대한 귀납법을 사용한다. 

$\delta=0$이면 $Y_K=\Spec L$이고 $R_{(\x_j)}=L$이다. $\x_j$를 곱하는 것은 단사이므로 $R_n\x_j^{-n}$은 $L$의 증가하는 부분공간들이고 그 합집합은 $L$이다. $L$은 유한차원이므로 충분히 큰 $n$에 대하여 $\dim_KR_n=[L:K]$이고, $q_\ast[Y]=[L:K][Z]$이다. 

$\delta>0$이라 하자. $\x_j$는 $Y$에서 $0$이 아니므로 $Y$ 위의 $\mathcal{O}(1)$의 section $\x_j$의 zero scheme $D$는 effective Cartier divisor이고 $c_1(\mathcal{O}(1))\cap[Y]=[D]=\sum_ln_l[D_l]$이다. $D_l$은 모두 $k+\delta-1$차원이다. $q(D_l)\neq Z$이면 $A_k(q(D_l))=0$이므로 $q_\ast(c_1(\mathcal{O}(1))^{\delta-1}\cap[D_l])=0$이다. $q(D_l)=Z$인 $D_l$들의 generic fiber는 $\Proj(R/\x_jR)$의 irreducible component들이고, $n_l$은 그 중복도이다. 이들에 대응되는 homogeneous prime ideal을 $\mathfrak{p}_l$, homogeneous coordinate ring을 $R^{(l)}=R/\mathfrak{p}_l$, 귀납적 가정이 주는 leading coefficient를 $c_l$이라 하면 

$$q_\ast\bigl(c_1(\mathcal{O}(1))^\delta\cap[Y]\bigr)=(\delta-1)!\sum_{q(D_l)=Z}n_lc_l\cdot[Z]\tag{1}$$

이다. $\dim Y_K=\delta>0$이므로 $\Proj(R/\x_jR)$은 공집합이 아니고, 따라서 우변의 합은 양수이다. 

한편 $0$이 아닌 finitely generated graded $R$-module $N$에 대하여, $N$의 $0$이 아닌 homogeneous element들의 annihilator 가운데 maximal인 것은 homogeneous prime ideal이다. ([\[가환대수학\] §등급환의 국소화, ⁋보조정리 2](/ko/math/commutative_algebra/localization_of_graded_rings#lem2){: data-lid="1zfhs" }) 따라서 $N=R/\x_jR$은 각각의 quotient가 homogeneous prime ideal $\mathfrak{q}\supseteq\x_jR$에 대한 $R/\mathfrak{q}$를 degree만 옮긴 것인 유한한 filtration을 갖는다. $\mathfrak{p}_l$에서 localize하면 $\mathfrak{q}=\mathfrak{p}_l$인 quotient의 개수는 $\length(N_{\mathfrak{p}_l})$이고, 이는 $n_l$과 같다. 실제로 $\x_i\not\in\mathfrak{p}_l$이면 $R[1/\x_i]=R_{(\x_i)}[\x_i,\x_i^{-1}]$이므로 $N_{\mathfrak{p}_l}$은 $D_l$의 generic point에서의 $D$의 local ring 위에서 flat이고, maximal ideal로 나눈 것이 field이기 때문이다. 나머지 $\mathfrak{q}$에 대해서는 $\Proj(R/\mathfrak{q})$가 공집합이거나 $\delta-1$보다 작은 차원을 가지므로, 충분히 큰 $n$에 대하여 $\dim_K(R/\mathfrak{q})_n$은 $0$이거나 귀납적 가정에 의하여 degree가 $\delta-1$보다 작은 polynomial이다. 이상에서 $\dim_KN_n$은 충분히 큰 $n$에 대하여 leading coefficient가 $\sum_ln_lc_l$인 degree $\delta-1$의 polynomial이다. 

$\x_j$가 non-zerodivisor이므로 $\dim_KN_n=\dim_KR_n-\dim_KR_{n-1}$이다. 따라서 $\dim_KR_n$은 충분히 큰 $n$에 대하여 degree $\delta$의 polynomial이고 그 leading coefficient $c$는 $\delta c=\sum_ln_lc_l$을 만족한다. 이를 식 (1)에 대입하면 원하는 식을 얻는다. 
:::

귀납적 가정을 $\Proj(R/\mathfrak{q})$에 적용할 때에는 $\mathbb{P}^r_K$의 closed subvariety를 $Z\times\mathbb{P}^r$에서의 closure로 바꾸어 생각하면 된다. $Z$가 점인 경우 이 보조정리는 $\delta$차원 subvariety $Y\subseteq\mathbb{P}^r$의 degree가 Hilbert polynomial의 leading coefficient의 $\delta!$배라는 것이다. 

::: 정리 13
Pure dimensional scheme $X$의 closed subscheme $W$와 $W$의 irreducible component $Z$에 대하여, $A=\mathcal{O}_{X,Z}$라 하고 $W$의 ideal sheaf가 $A$에서 생성하는 ideal을 $\mathfrak{a}$라 하자. 그럼 $(e_WX)_Z=e(\mathfrak{a};A)$이다. 여기서 우변은 [\[가환대수학\] §힐베르트-사무엘 함수, ⁋정의 15](/ko/math/commutative_algebra/hilbert-samuel_function#def15){: data-lid="cdtvp" }의 중복도이다. 
:::
::: 증명
$k=\dim Z$, $d=\dim X-k$라 하자. $Z$는 $W$의 irreducible component이므로 $A/\mathfrak{a}$는 Artinian이고, $X$가 pure dimensional이므로 $\dim A=d$이다. $X$를 $Z$의 generic point의 열린 근방으로 바꾸어, $X$가 affine이고 $Z$가 $W$의 유일한 irreducible component라 해도 된다. 그럼 $\mathbb{P}=\mathbb{P}(C_{W/X}\oplus1)$은 어떤 $r$에 대하여 $W\times\mathbb{P}^r$의 closed subscheme이고, [명제 8](#prop8){: data-lid="7l1pc" }에 의하여 pure dimension $k+d$이다. $s(W,X)$의 $k$차원 성분은 $q_\ast(c_1(\mathcal{O}(1))^d\cap[\mathbb{P}])$이다. 

$\mathbb{P}$의 irreducible component를 $Y_1,\ldots,Y_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하면 이들은 $Z\times\mathbb{P}^r$의 subvariety이다. $q(Y_i)\neq Z$이면 $A_k(q(Y_i))=0$이고, $q(Y_i)=Z$이면 [보조정리 12](#lem12){: data-lid="zg4y2" }를 적용할 수 있다. 따라서 $Y_i$의 generic fiber의 homogeneous coordinate ring의 Hilbert polynomial의 leading coefficient를 $c_i$라 하면 

$$(e_WX)_Z=d!\sum_{q(Y_i)=Z}m_ic_i$$

이다. 

한편 $\mathbb{P}\times_W\Spec(A/\mathfrak{a})=\Proj S$이고, 여기서 $S=\bigl(\bigoplus_{l\geq0}\mathfrak{a}^l/\mathfrak{a}^{l+1}\bigr)[\z]$이다. $q(Y_i)=Z$인 $Y_i$들은 $\Proj S$의 irreducible component들에 대응되고, 그 중복도는 $m_i$이며 차원은 모두 $d$이다. $S$는 Artinian local ring $A/\mathfrak{a}$ 위의 finitely generated graded algebra이므로, [보조정리 12](#lem12){: data-lid="ww925" }의 증명에서와 같이 $S$는 homogeneous prime ideal $\mathfrak{q}$에 대한 $S/\mathfrak{q}$를 degree만 옮긴 것들을 quotient로 갖는 유한한 filtration을 갖는다. $\mathfrak{q}$는 $A/\mathfrak{a}$의 maximal ideal을 포함하므로 $S/\mathfrak{q}$는 $K(Z)$ 위의 graded algebra이다. 이 가운데 $Y_i$에 대응되는 것이 $m_i$번 나타나고, 나머지의 Hilbert polynomial은 $0$이거나 degree가 $d$보다 작다. 즉 충분히 큰 $n$에 대하여 $\length(S_n)$은 leading coefficient가 $\sum_{q(Y_i)=Z}m_ic_i$인 degree $d$의 polynomial이다. 그런데 

$$\length(S_n)=\sum_{l=0}^n\length(\mathfrak{a}^l/\mathfrak{a}^{l+1})=\length(A/\mathfrak{a}^{n+1})$$

이고, $e(\mathfrak{a};A)$의 정의에 의하여 우변은 leading coefficient가 $e(\mathfrak{a};A)/d!$인 degree $d$의 polynomial이다. 두 식을 비교하면 주장을 얻는다. 
:::

$X$의 closed point $P$에 대하여 $e_PX=e(\mathfrak{m}_P;\mathcal{O}_{X,P})$이다. $X$가 $P$에서 regular이면 이는 $1$이다. ([\[가환대수학\] §힐베르트-사무엘 함수, ⁋따름정리 18](/ko/math/commutative_algebra/hilbert-samuel_function#cor18){: data-lid="6tk81" }) $X$가 $d\geq1$차원 variety이면 [따름정리 10](#cor10){: data-lid="98p51" }에 의하여, $P$를 따른 blowup의 exceptional divisor $E=\mathbb{P}(C_{P/X})$에 대하여 

$$e_PX=\deg\bigl(c_1(\mathcal{O}(1))^{d-1}\cap[\mathbb{P}(C_{P/X})]\bigr)=(-1)^{d-1}\deg(E^d)$$

이다. 즉 $e_PX$는 projective tangent cone의 degree이다. 가령 hypersurface $X\subseteq\mathbb{A}^{d+1}$가 원점 $P$에서 order $m$으로 소멸하는 $f$로 정의되면, $C_{P/X}$는 $f$의 degree $m$ 성분으로 정의되므로 $e_PX=m$이다. 

이 hypersurface에서 $W=P$로 두면 $(e_WX)_P=m$이지만 $W$에서의 $P$의 중복도는 $1$이다. 이와 같이 $(e_WX)_Z$는 $W$에서의 $Z$의 중복도 $\length(A/\mathfrak{a})$와 일반적으로 다르며, $X$가 smooth인 경우에도 그러하다. 

::: 예시 14
$X=\mathbb{A}^2$이고 $P$를 원점이라 하자. $\x^2,\y^2$으로 생성되는 ideal $\mathfrak{a}$에 대하여 $\mathfrak{a}^l/\mathfrak{a}^{l+1}$은 [보조정리 6](#lem6){: data-lid="janyg" }에 의하여 rank $l+1$의 free $A/\mathfrak{a}$-module이고 $\length(A/\mathfrak{a})=4$이므로, $\length(A/\mathfrak{a}^n)=4\binom{n+1}{2}=2n^2+2n$이고 $e(\mathfrak{a};A)=4$이다. 한편 $\mathfrak{m}^2=(\x^2,\x\y,\y^2)$에 대해서는 $\length(A/\mathfrak{m}^{2n})=\binom{2n+1}{2}=2n^2+n$이므로 역시 $e(\mathfrak{m}^2;A)=4$이지만 $\length(A/\mathfrak{m}^2)=3$이다. 즉 $\mathfrak{a}$와 $\mathfrak{m}^2$이 정의하는 closed subscheme의 fundamental cycle은 $4[P]$와 $3[P]$로 다르지만, 두 Segre class는 모두 $4[P]$이다. 

반대로 length가 중복도보다 큰 경우도 있다. [§Divisor와의 교차, ⁋예시 7](/ko/math/intersection_theory/intersecting_with_divisors#ex7){: data-lid="wdz77" }의 surface $X=\Spec\mathbb{K}[\x^4,\x^3\y,\x\y^3,\y^4]$에서 $\x^4,\y^4$으로 정의되는 closed subscheme $W$를 생각하자. $W$의 support는 원점이고 그 length는 $5$이다. $\x^4,\y^4$을 coordinate로 하는 morphism $\varphi:X\rightarrow\mathbb{A}^2$는 finite이고 $W=\varphi^{-1}(0)$이다. $K(X)=\mathbb{K}(\x^4,\y/\x)$이고 $\y^4=\x^4(\y/\x)^4$이므로 $\varphi$의 degree는 $4$이다. 따라서 [정리 9](#thm9){: data-lid="lpau8" }에 의하여 

$$\deg s(W,X)=4\cdot\deg s(0,\mathbb{A}^2)=4$$

이고, $s(W,X)=4[0]$이다. 이는 앞에서 두 divisor의 교차로 계산한 $4[0]$과 같은 값이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
