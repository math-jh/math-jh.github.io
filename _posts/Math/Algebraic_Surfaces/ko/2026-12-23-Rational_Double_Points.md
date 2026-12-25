---
title: "Rational double point와 canonical model"
description: "Multiplicity가 2인 rational singularity를 다룬다. 그 minimal resolution의 exceptional curve가 모두 (-2)-curve이고 dual graph가 ADE type임을 보이며, SL(2,C)의 finite subgroup에 의한 quotient와 방정식을 계산한다. K가 nef이고 K²>0인 surface의 canonical model은 이들만을 singularity로 갖는다."
excerpt: "Rational double point의 ADE 분류와 canonical model"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/rational_double_points
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 23

published: false
---

Surface $Y$의 canonical divisor $K_Y$가 nef이고 $K_Y^2>0$이라 하자. $K_Y$와의 intersection number가 $0$인 curve들이 있으면 $K_Y$는 ample이 아니다. 이 curve들은 모두 $(-2)$-curve이고, 이들을 contract하면 canonical divisor가 ample인 normal surface를 얻는다. 이번 글에서는 이 때 생기는 singularity를 분류하고, 이로부터 canonical model을 만든다. 

이 singularity들은 [§Negative definite인 curve의 contraction, ⁋정의 9](/ko/math/algebraic_surfaces/contractions_of_curves#def9){: data-lid="32brn" }의 rational singularity 가운데 multiplicity가 $2$인 것이다. $\mathbb{C}$ 위에서 이들은 $\SL(2,\mathbb{C})$의 finite subgroup에 의한 $\mathbb{C}^2$의 quotient와 completion이 같고, type $A_n,D_n,E_6,E_7,E_8$의 Dynkin diagram과 대응된다. 

[§Negative definite인 curve의 contraction](/ko/math/algebraic_surfaces/contractions_of_curves){: data-lid="2co31" }의 가정과 용어를 그대로 쓴다. $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, surface는 smooth connected이며, normal surface는 quasi-projective이고 resolution을 갖는다. 표수에 대한 가정은 필요할 때마다 적는다. 

## Minimal resolution

$X$를 normal surface, $x\in X$라 하자. Resolution $f:Y\rightarrow X$에 대하여 $f^{-1}(x)$가 $(-1)$-curve를 포함하지 않으면 $f$가 $x$ 위에서 *minimal*이라 하고, 모든 $x$에 대하여 그러하면 $f$를 *minimal resolution*이라 부른다. 

::: 명제 1
임의의 normal surface $X$는 minimal resolution을 가지며, 이는 $X$ 위의 isomorphism을 무시하면 유일하다. 
:::
::: 증명
Resolution $f:Y\rightarrow X$의 fiber에 $(-1)$-curve $E$가 있다고 하자. [§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="uhtqm" }를 $Y$를 포함하는 projective surface에 적용하여 얻은 contraction을 $p:Y\rightarrow Y_1$이라 하자. $Y_1$은 smooth이고, $f$는 $E$에서 constant이고 $p_\ast\mathcal{O}_Y=\mathcal{O}_{Y_1}$이므로 $f$는 $p$를 지나 factor하고, $Y_1\rightarrow X$ 또한 resolution이다. $f$가 contract하는 curve의 개수가 하나 줄어들므로 이 과정은 minimal resolution에서 끝난다. 

두 minimal resolution $f_1:Y_1\rightarrow X$와 $f_2:Y_2\rightarrow X$를 택하자. $X$의 projective closure의 normalization 위의 두 projective surface로 $f_1$과 $f_2$를 확장하여 [§Rational map의 해소, ⁋정리 9](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm9){: data-lid="w6ti4" }를 적용하고 $X$ 위로 제한하면, 점의 blowup들의 합성 $g_i:Y'\rightarrow Y_i$로서 $f_1g_1=f_2g_2$인 것이 존재한다. Blowup의 개수가 가장 적은 $Y'$을 택하자. $g_1$이 isomorphism이 아니라 하고, $g_1$의 마지막 blowup의 exceptional curve를 $E\subset Y'$이라 하자. $E$는 $(-1)$-curve이다. $g_2$가 $E$를 contract한다면 $g_1$과 $g_2$는 모두 $E$의 contraction을 지나 factor하므로 $Y'$의 선택에 모순이다. 따라서 $C=g_2(E)$는 $f_2$가 contract하는 curve이고, [§Negative definite인 curve의 contraction, ⁋정리 2](/ko/math/algebraic_surfaces/contractions_of_curves#thm2){: data-lid="6j7ib" }에 의하여 $C^2<0$이다. $K_{Y'}=g_2^\ast K_{Y_2}+R$에서 $R$은 $E$를 component로 갖지 않는 effective divisor이므로

$$K_{Y_2}\cdot C=(K_{Y'}-R)\cdot E\leq-1$$

이다. [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="fnyrs" }에 의하여 $C$는 $(-1)$-curve이고, 이는 $f_2$가 minimal이라는 것에 모순이다. 그러므로 $g_1$은 isomorphism이고, 같은 이유로 $g_2$도 isomorphism이다. 
:::

특히 $X$가 $x$에서 smooth이면 minimal resolution은 $x$의 근방에서 isomorphism이다. 따라서 $f:Y\rightarrow X$가 minimal resolution이고 $f^{-1}(x)$가 한 점이 아니면 $x$는 singular point이다. 

## Rational double point

::: 정의 2
Normal surface $X$의 rational singularity $x$에 대하여 $\mathcal{O}_{X,x}$의 multiplicity가 $2$이면 $x$를 *rational double point*라 부른다. 
:::

[§Negative definite인 curve의 contraction, ⁋정리 10](/ko/math/algebraic_surfaces/contractions_of_curves#thm10){: data-lid="pcx3b" }에 의하여 이는 resolution의 fundamental cycle $Z$가 $p_a(Z)=0$과 $Z^2=-2$를 만족하는 것과 동치이다. 다음 명제는 이를 canonical divisor의 조건으로 바꾼다. 

::: 명제 3
$X$를 normal surface, $x$를 $X$의 singular point, $f:Y\rightarrow X$를 minimal resolution이라 하고, $C_1,\ldots,C_r$을 $f^{-1}(x)$의 irreducible component들이라 하자. 다음이 동치이다. 

1. $x$는 rational double point이다. 
2. 모든 $C_i$가 $(-2)$-curve이다. 
3. 모든 $i$에 대하여 $K_Y\cdot C_i=0$이다. 
4. $x$는 rational singularity이고, $x$의 근방에서 $K_X$는 Cartier이며 $K_Y=f^\ast K_X$이다. 

이 경우 $\mathcal{O}_{X,x}$의 embedding dimension은 $3$이고, 그 completion은 multiplicity가 $2$인 멱급수 $g$에 대하여 $\mathbb{K}[[x,y,z]]/(g)$와 isomorphic하다. 
:::
::: 증명
$C_i^2<0$이고 $C_i$는 $(-1)$-curve가 아니므로, [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="g5eqw" }에 의하여 $K_Y\cdot C_i\geq0$이다. 

**1에서 3.** $K_Y\cdot Z=2p_a(Z)-2-Z^2=0$이다. $Z$의 모든 계수는 양수이고 $K_Y\cdot C_i\geq0$이므로 $K_Y\cdot C_i=0$이다. 

**3에서 2.** $2p_a(C_i)-2=C_i^2<0$이므로 $p_a(C_i)=0$이고 $C_i\cong\mathbb{P}^1$, $C_i^2=-2$이다. 

**2에서 1과 4.** $K_Y\cdot C_i=0$이므로 임의의 positive cycle $D$에 대하여 $2p_a(D)-2=D^2<0$이고, 따라서 $p_a(D)\leq0$이다. [§Negative definite인 curve의 contraction, ⁋보조정리 7](/ko/math/algebraic_surfaces/contractions_of_curves#lem7){: data-lid="sbp68" }에 의하여 $p_a(Z)=0$이고 $Z^2=2p_a(Z)-2=-2$이므로 $x$는 rational double point이다. $\omega_Y$는 모든 $C_i$에서 degree가 $0$이므로 [§Negative definite인 curve의 contraction, ⁋정리 10](/ko/math/algebraic_surfaces/contractions_of_curves#thm10){: data-lid="b4ojs" }에 의하여 $f^{-1}(x)$의 근방에서 trivial이다. 이를 생성하는 $2$-form은 $x$의 근방에서 $x$를 제외한 곳의 $\omega_X$를 생성하고, $X$가 normal이므로 $K_X$는 $x$의 근방에서 principal이며 $K_Y=f^\ast K_X$이다. 

**4에서 3.** $K_Y\cdot C_i=f^\ast K_X\cdot C_i=0$이다. 

Embedding dimension은 $1-Z^2=3$이므로 전사 $\mathbb{K}[[x,y,z]]\rightarrow\widehat{\mathcal{O}}_{X,x}$가 존재한다. $\mathcal{O}_{X,x}$는 $2$차원 normal이므로 Cohen-Macaulay이고, completion도 그러하다. 따라서 Auslander-Buchsbaum 공식에 의하여 $\widehat{\mathcal{O}}_{X,x}$의 projective dimension은 $1$이고, 위의 전사의 kernel은 free이므로 principal ideal $(g)$이다. $g$의 multiplicity는 $\widehat{\mathcal{O}}_{X,x}$의 multiplicity $2$와 같다. 
:::

$K_Y=f^\ast K_X$를 만족하는 resolution을 *crepant*라 한다. 넷째 조건에 의하여, rational singularity 가운데 crepant resolution을 갖는 singular point는 정확히 rational double point이다. 실제로 crepant resolution에서는 모든 $K_Y\cdot C_i$가 $0$이므로 $(-1)$-curve가 없고 이는 minimal resolution이다. 

이 조건과 intersection matrix가 negative definite이라는 것으로부터 $C_i$들이 만나는 방식을 모두 나열할 수 있다. 

::: 정리 4
$x$를 rational double point, $C_1,\ldots,C_r$을 minimal resolution에서 $x$ 위의 curve들이라 하자. 

1. $i\neq j$이면 $C_i$와 $C_j$는 만나지 않거나 한 점에서 transversal하게 만나고, 세 curve가 한 점을 지나는 경우는 없다. $C_i$들의 dual graph는 type $A_r$, $D_r$, $E_6$, $E_7$, $E_8$의 Dynkin diagram 가운데 하나이다. 
2. $D^2=-2$인 cycle $D$들은 이 Dynkin diagram의 root system을 이루고, $C_1,\ldots,C_r$이 그 simple root이다. Fundamental cycle $Z$는 $D^2=-2$인 모든 positive cycle $D$에 대하여 $D\leq Z$를 만족하는 root이다. 
:::
::: 증명
1. $C_i^2=-2$이므로 $D=\sum d_iC_i$에 대하여

    $$-\frac{1}{2}D^2=\sum_id_i^2-\sum_{i<j}(C_i\cdot C_j)d_id_j$$

    이다. 이는 $i$와 $j$를 $C_i\cdot C_j$개의 edge로 이은 connected 그래프의 Tits form이고, positive definite이다. 따라서 [\[표현론\] §Gabriel 정리, ⁋명제 2](/ko/math/representation_theory/gabriel_theorem#prop2){: data-lid="ib6uj" }에 의하여 이 그래프는 주어진 Dynkin diagram 가운데 하나이다. 이들 그래프에는 multiple edge가 없으므로 $C_i\cdot C_j\leq1$이고, $C_i\cdot C_j=1$이면 두 curve는 한 점에서 transversal하게 만난다. 또 이들은 tree이므로 서로 만나는 세 curve는 없다. 

2. 첫째 문장은 [\[표현론\] §Gabriel 정리, ⁋명제 2](/ko/math/representation_theory/gabriel_theorem#prop2){: data-lid="ne3d9" }의 뒷부분이다. $D$를 $D^2=-2$인 positive cycle이라 하자. $D\cdot C_i>0$이면

    $$(D+C_i)^2=-4+2D\cdot C_i<0$$

    이므로 $D\cdot C_i=1$이고 $(D+C_i)^2=-2$이다. $D$를 $D+C_i$로 바꾸는 과정은 $D^2=-2$인 cycle이 유한개이므로 끝나고, 모든 $i$에 대하여 $D'\cdot C_i\leq0$이고 $D'^2=-2$인 $D'\geq D$를 얻는다. $Z$의 정의에 의하여 $D'\geq Z$이다. $D'-Z$는 $0$이거나 positive cycle이므로 $Z\cdot(D'-Z)\leq0$, 곧 $Z\cdot D'\leq Z^2=-2$이고

    $$(D'-Z)^2=-4-2Z\cdot D'\geq0$$

    이다. Intersection matrix가 negative definite이므로 $D'=Z$이고 $D\leq Z$이다. 
:::

[정리 4](#thm4){: data-lid="wmnnd" }의 Dynkin diagram을 $x$의 *type*이라 부른다. $Z$는 이 root system의 highest root이다. 모든 $i$에 대하여 $Z\cdot C_i\leq0$이고 $Z^2=-2$라는 조건으로부터 그 계수를 직접 확인할 수 있으며, 다음 그림에서 각 vertex 옆의 숫자가 이것이다. 

{% diagram Math/Algebraic_Surfaces/Rational_Double_Points-1.svg width="43.52em" alt="Rational double point의 dual graph와 fundamental cycle의 계수" %}

Dynkin diagram과 ADE type의 분류에 대해서는 [\[리 이론\] §Borel subgroup, ⁋정리 6](/ko/math/lie_theory/borel_subgroup#thm6){: data-lid="zjrt5" }을 참고할 수 있다. $D^2=-2$인 positive cycle은 이 root system의 positive root이므로 그 개수는 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$에 대하여 각각

$$\frac{n(n+1)}{2},\quad n(n-1),\quad36,\quad63,\quad120$$

이다. 이들은 $p_a(D)=0$인 positive cycle과 같은 것이다. Dual graph의 edge에 임의의 방향을 주어 quiver로 보면, [\[표현론\] §Gabriel 정리, ⁋정리 5](/ko/math/representation_theory/gabriel_theorem#thm5){: data-lid="kp4dn" }에 의하여 이 cycle들은 그 quiver의 indecomposable representation들과 일대일로 대응되고, $D$의 계수가 dimension vector이다. 

## 점의 blowup으로 얻는 resolution

Rational double point의 minimal resolution은 singular point를 blowup하는 과정을 반복하여 얻을 수 있다. 일반적인 normal surface에서는 singular point의 blowup이 normal이 아닐 수 있으나, 여기에서는 그러한 일이 일어나지 않는다. 

::: 명제 5
$x$를 normal surface $X$의 rational double point, $f:Y\rightarrow X$를 minimal resolution, $X_1$을 $X$의 $x$에서의 blowup이라 하자. 

1. $X_1$은 $x$ 위에서 normal이고, $f$는 morphism $g:Y\rightarrow X_1$을 지나 factor한다. $g$는 $f^{-1}(x)$의 component들 가운데 $Z\cdot C_i=0$인 것들만을 contract한다. 
2. $X_1$의 $x$ 위의 singular point는 모두 rational double point이고, $g$는 이 점들 위에서 minimal이다. 
3. Singular point를 blowup하는 과정을 $x$ 위에서 반복하면 유한 번 만에 $x$ 위에서 $Y$를 얻는다. 
4. $x$의 type은 $\widehat{\mathcal{O}}_{X,x}$에 의하여 결정된다. 
:::
::: 증명
1. $X$를 $x$의 affine open neighborhood로 줄여 $f$가 $X\setminus\{x\}$ 위에서 isomorphism이라 하자. [§Negative definite인 curve의 contraction, ⁋정리 10](/ko/math/algebraic_surfaces/contractions_of_curves#thm10){: data-lid="wvyzj" }에 의하여 $\mathfrak{m}_x^n=f_\ast\mathcal{O}_Y(-nZ)$이므로

    $$X_1=\Proj\bigoplus_{n\geq0}H^0(Y,\mathcal{O}_Y(-nZ))$$

    이다. 우변의 graded ring은 line bundle $\mathcal{O}_Y(Z)$의 total space 위의 함수들의 ring이고, 이 total space는 smooth이므로 graded ring은 integrally closed이다. 따라서 $X_1$은 normal이다. 또 $\mathcal{O}_Y(-Z)$는 [§Negative definite인 curve의 contraction, ⁋보조정리 7](/ko/math/algebraic_surfaces/contractions_of_curves#lem7){: data-lid="q0mf9" }과 [§Negative definite인 curve의 contraction, ⁋정리 10](/ko/math/algebraic_surfaces/contractions_of_curves#thm10){: data-lid="orv85" }에 의하여 $f^{-1}(x)$의 모든 점에서 $\mathfrak{m}_x$의 원소로 생성되므로 $\mathfrak{m}_x\cdot\mathcal{O}_Y=\mathcal{O}_Y(-Z)$이고, blowup의 universal property에 의하여 $g:Y\rightarrow X_1$이 존재하여 $g^\ast\mathcal{O}_{X_1}(1)\cong\mathcal{O}_Y(-Z)$이다. $\mathcal{O}_{X_1}(1)$은 $X$에 대하여 relatively ample이므로, $g$가 $C_i$를 contract하는 것은 $-Z\cdot C_i=0$인 것과 동치이다. 

2. $y\in X_1$을 $x$ 위의 점이라 하자. $g^{-1}(y)$가 한 점이면 $g$는 birational이고 $y$의 근방에서 finite이며 $X_1$이 normal이므로 $y$의 근방에서 isomorphism이고, $y$는 smooth point이다. 그렇지 않으면 $g^{-1}(y)$는 $(-2)$-curve들로 이루어지므로 $g$는 $y$ 위에서 minimal이고, $y$는 singular point이며, [명제 3](#prop3){: data-lid="9fn0a" }에 의하여 rational double point이다. 

3. $Z^2<0$이므로 $Z\cdot C_i<0$인 $i$가 존재한다. 따라서 $g$가 contract하는 curve의 개수는 $f$가 contract하는 것보다 적고, 귀납법으로 결과를 얻는다. 

4. Blowup은 flat base change와 commute하므로, $X_1\times_X\Spec\widehat{\mathcal{O}}_{X,x}$는 $\Spec\widehat{\mathcal{O}}_{X,x}$의 closed point에서의 blowup이다. $\widehat{\mathcal{O}}_{X,x}$와 $\mathcal{O}_{X,x}$는 $\mathfrak{m}_x^n$에 의한 quotient가 모든 $n$에 대하여 같으므로, 이 scheme과 $X_1$은 $x$ 위의 closed point들이 같고 각각의 점에서의 completion도 같다. Local ring이 regular인지는 그 completion으로 판정되므로 $x$ 위의 singular point도 같다. 3에 의하여 이를 유한 번 반복하면 $Y\times_X\Spec\widehat{\mathcal{O}}_{X,x}$를 얻고, 이는 $\widehat{\mathcal{O}}_{X,x}$만으로 결정된다. 그 closed fiber의 component들이 $C_i$이고 $C_i\cdot C_j$는 $\mathcal{O}(C_i)\vert_{C_j}$의 degree이므로 intersection matrix도 결정된다. 
:::

Hypersurface의 double point를 blowup할 때에는 다음 보조정리로 canonical divisor를 추적할 수 있다. $\mathbb{A}^3$의 surface $\{F=0\}$의 smooth point들 위에는

$$\dd{F}\wedge\tilde\eta=\dd{x}\wedge\dd{y}\wedge\dd{z}$$

를 만족하는 $2$-form $\tilde\eta$의 restriction으로 주어지는 $2$-form $\eta_F$가 유일하게 존재한다. $F_x\neq0$인 곳에서 $\eta_F=F_x^{-1}\dd{y}\wedge\dd{z}$이고 $y,z$가 local coordinate이므로, $\eta_F$는 이 위에서 소멸하지 않는다. $F_y\neq0$이나 $F_z\neq0$인 곳에서도 같다. 

::: 보조정리 6
$F\in\mathbb{K}[x,y,z]$가 원점에서 multiplicity $2$이고 $\{F=0\}$이 reduced라 하자. $\{F=0\}$의 원점에서의 blowup은 chart $x=x_1z$, $y=y_1z$에서 $F(x_1z,y_1z,z)=z^2F_1(x_1,y_1,z)$로 정의되는 $\{F_1=0\}$이고, 이 위에서 $\eta_F$의 pullback은 $\eta_{F_1}$이다. 다른 두 chart에서도 부호를 제외하면 같은 결과가 성립한다. 
:::
::: 증명
Blowup의 방정식은 $\mathbb{A}^3$의 원점에서의 blowup에서 $\{F=0\}$의 proper transform의 방정식이다. $\{F_1=0\}$ 위에서 $\dd{F}=z^2\dd{F_1}$이고 $\dd{x}\wedge\dd{y}\wedge\dd{z}=z^2\dd{x_1}\wedge\dd{y_1}\wedge\dd{z}$이므로, $z\neq0$인 곳에서 $\dd{F_1}\wedge\tilde\eta=\dd{x_1}\wedge\dd{y_1}\wedge\dd{z}$이다. 따라서 두 rational $2$-form $\eta_F$와 $\eta_{F_1}$은 같다. 
:::

그러므로 multiplicity $2$인 점들만을 유한 번 blowup하여 smooth surface $Y$를 얻으면, $\eta_F$는 $Y$ 위의 어디에서도 소멸하지 않는 $2$-form이 되고 $K_Y=0$이다. 이 때 [명제 3](#prop3){: data-lid="k5242" }에 의하여 exceptional curve는 모두 $(-2)$-curve이고 singular point는 rational double point이다. 다음의 두 계산은 임의의 표수에서 성립한다. 

::: 명제 7
$n\geq1$이라 하고 $X=\{uv=w^{n+1}\}\subset\mathbb{A}^3$이라 하자. 원점은 $X$의 유일한 singular point이고 type $A_n$의 rational double point이다. Minimal resolution의 curve들을 $C_1,\ldots,C_n$이 순서대로 만나는 chain이 되도록 적으면, $\{v=w=0\}$의 proper transform은 $C_i$들 가운데 $C_1$과만, $\{u=w=0\}$의 proper transform은 $C_n$과만 만나고, 각각 한 점에서 transversal하게 만난다. 두 proper transform은 서로 만나지 않는다. 
:::
::: 증명
Singular point에서는 $u=v=0$이고 방정식으로부터 $w=0$이다. $X$는 isolated singularity를 갖는 hypersurface이므로 normal이다. 원점의 blowup은 다음의 세 chart로 덮인다. 

- $u=u_1w$, $v=v_1w$인 chart에서 방정식은 $u_1v_1=w^{n-1}$이고, exceptional curve는 $\{w=0\}$이다. 
- $v=v_1u$, $w=w_1u$인 chart에서 방정식은 $v_1=w_1^{n+1}u^{n-1}$이다. 이는 $(u,w_1)$을 좌표로 갖는 smooth surface이고, exceptional curve는 $\{u=0\}$이다. 
- $u=u_1v$, $w=w_1v$인 chart는 둘째 chart에서 $u$와 $v$를 바꾼 것이다. 

$\{v=w=0\}$과 $\{u=w=0\}$의 proper transform은 exceptional curve와 각각 $[u:v:w]=[1:0:0]$과 $[0:1:0]$에서 만나므로 서로 만나지 않는다. $n=1$이면 blowup은 smooth이고 exceptional curve는 conic $\{uv=w^2\}\subset\mathbb{P}^2$ 하나이다. $\{v=w=0\}$의 proper transform은 둘째 chart에서 $\{w_1=0\}$이므로 $\{u=0\}$과 한 점에서 transversal하게 만나고, $\{u=w=0\}$도 셋째 chart에서 그러하다. 

$n\geq2$라 하자. Exceptional curve는 두 직선 $C_1$과 $C_n$이고, 첫째 chart에서 각각 $\{v_1=w=0\}$과 $\{u_1=w=0\}$이다. 이들은 첫째 chart의 원점에서만 만난다. $\{v=w=0\}$의 proper transform은 둘째 chart에서 $\{w_1=0\}$이고, 이 chart에서 $\{u=0\}$은 $C_1$이므로 앞에서와 같이 $C_1$과만 transversal하게 만난다. $\{u=w=0\}$과 $C_n$도 마찬가지이다. $n=2$이면 첫째 chart는 $w=u_1v_1$로 주어진 smooth surface이고 $C_1$과 $C_2$는 원점에서 transversal하게 만난다. $n\geq3$이면 첫째 chart는 $n$이 $n-2$로 바뀐 surface이고, $C_1,C_n$은 거기에서 명제의 두 curve이다. 귀납법의 가정에 의하여 그 minimal resolution의 curve들은 chain $C_2,\ldots,C_{n-1}$을 이루고 $C_1$은 $C_2$와만, $C_n$은 $C_{n-1}$과만 transversal하게 만나며, $C_1$과 $C_n$은 더 이상 만나지 않는다. 따라서 전체는 chain $C_1,\ldots,C_n$이다. 

Blowup한 점들은 모두 $uv=w^{m+1}$ 꼴의 multiplicity $2$인 점이므로 [보조정리 6](#lem6){: data-lid="w3ysx" }과 [명제 3](#prop3){: data-lid="6tiz5" }에 의하여 모든 $C_i$는 $(-2)$-curve이고 원점은 rational double point이다. 
:::

증명은 $u,v,w$에 대한 멱급수 ring에서, 또 $\mathbb{C}$ 위에서는 원점의 analytic neighborhood에서도 그대로 성립한다. 따라서 아래에서는 한 점의 근방에서 이 꼴의 방정식을 얻으면 [명제 7](#prop7){: data-lid="mtbdu" }을 바로 적용한다. 

::: 예시 8
**Type $D_4$.** $X=\{x^2+yz(y+z)=0\}\subset\mathbb{A}^3$이라 하자. 원점의 tangent cone은 $x^2=0$이므로 $x=x_1y$, $z=z_1y$와 $x=x_1z$, $y=y_1z$의 두 chart가 blowup의 exceptional curve $C_0\cong\mathbb{P}^1$을 덮는다. 첫째 chart의 방정식은

$$x_1^2+yz_1(1+z_1)=0$$

이고 $C_0=\{x_1=y=0\}$이다. $C_0$ 위의 singular point는 $z_1=0$과 $z_1=-1$이며, 그 근방에서 $u=-y$, $v=z_1(1+z_1)$, $w=x_1$이라 하면 방정식은 $uv=w^2$이고 $C_0=\{u=w=0\}$이다. 둘째 chart는 $y$와 $z$를 바꾼 것이고, 여기에서 새로 나타나는 singular point는 $y_1=0$이다. 따라서 $C_0$은 세 개의 type $A_1$의 점을 지나고, [명제 7](#prop7){: data-lid="dj9xh" }에 의하여 이들을 blowup하여 얻는 curve $C_1,C_2,C_3$은 $C_0$과 한 점씩에서 transversal하게 만난다. 즉 원점은 type $D_4$의 rational double point이다. 

**Type $E_8$.** 이번에는 $X=\{x^2+y^3+z^5=0\}$이라 하자. 아래의 각 단계에서 tangent cone은 $x^2=0$이므로 exceptional curve는 직선 하나이고, 두 chart로 덮인다. 새로운 좌표도 다시 $x,y,z$로 적는다. 

1. 원점을 blowup하자. $(x,y,z)$를 $(xz,yz,z)$로 바꾼 chart의 방정식은

    $$x^2+y^3z+z^3=0$$

    이고 exceptional curve는 $C_1=\{x=z=0\}$이다. $C_1$ 위에서 $z$에 대한 partial derivative는 $y^3$이므로 singular point는 원점뿐이다. $(xy,y,zy)$로 바꾼 chart의 방정식은 $x^2+y+y^3z^5=0$이고 $\{y=0\}$에서 smooth이다. 

2. 1의 원점을 blowup하자. $(xy,y,zy)$로 바꾼 chart의 방정식은

    $$x^2+y^2z+yz^3=0$$

    이고 exceptional curve는 $C_2=\{x=y=0\}$, $C_1$의 proper transform은 $\{x=z=0\}$이다. $C_2$ 위에서 $y$에 대한 partial derivative는 $z^3$이므로 singular point는 원점뿐이다. $(xz,yz,z)$로 바꾼 chart의 방정식은 $x^2+y^3z^2+z=0$이고 $\{z=0\}$에서 smooth이다. 

3. 2의 원점을 blowup하고 exceptional curve를 $C_3$이라 하자. $(xy,y,zy)$로 바꾼 chart의 방정식은

    $$x^2+yz(1+yz^2)=0$$

    이고 $C_3=\{x=y=0\}$, $C_1=\{x=z=0\}$이다. 이 chart에서 $C_3$ 위의 singular point는 원점뿐이고, 이는 $C_1$과 $C_3$이 [명제 7](#prop7){: data-lid="u6a11" }의 두 curve인 type $A_1$의 점이다. $(xz,yz,z)$로 바꾼 chart의 방정식은

    $$x^2+yz(y+z)=0$$

    이고 $C_3=\{x=z=0\}$, $C_2=\{x=y=0\}$이다. 이 원점은 앞에서 계산한 type $D_4$의 점이다. $C_1$과 $C_2$는 더 이상 만나지 않는다. 

4. Type $A_1$의 점을 blowup하여 얻은 curve를 $C_4$라 하면, $C_4$는 $C_1$과 $C_3$에 각각 한 점에서 transversal하게 만나고 $C_1$과 $C_3$은 서로 떨어진다. 

5. Type $D_4$의 점을 blowup하여 얻은 curve를 $C_5$라 하자. $C_5$는 $y=0$, $z=0$, $y+z=0$의 방향에 대응되는 세 개의 type $A_1$의 점을 지난다. $C_2$는 $y=0$의 방향이므로 첫째 점을, $C_3$은 $z=0$의 방향이므로 둘째 점을 지나며, 각각의 점에서 $C_5$와 함께 [명제 7](#prop7){: data-lid="eejmj" }의 두 curve이다. 세 점을 blowup하여 얻은 curve를 차례로 $C_6,C_7,C_8$이라 하면, $C_6$은 $C_2$와 $C_5$, $C_7$은 $C_3$과 $C_5$, $C_8$은 $C_5$와 만난다. 

{% diagram Math/Algebraic_Surfaces/Rational_Double_Points-2.svg width="21.91em" alt="Type E_8의 rational double point를 해소하여 얻는 curve들의 dual graph" %}

모든 단계에서 multiplicity $2$인 점을 blowup하였으므로 [보조정리 6](#lem6){: data-lid="86fs1" }과 [명제 3](#prop3){: data-lid="t9icv" }에 의하여 이들은 $(-2)$-curve이다. 따라서 원점은 type $E_8$의 rational double point이다. 1의 방정식에서 시작하면 $C_1$이 빠지고, 2의 방정식에서 시작하면 $C_1$과 $C_2$가 빠지므로, $x^2+y^3z+z^3=0$과 $x^2+y^2z+yz^3=0$의 원점은 각각 type $E_7$과 $D_6$의 rational double point이다. 

이 결과를 함수 $z$의 divisor로 확인하자. $C_1$의 일반적인 점에서 1의 방정식은 $z=-x^2/(y^3+z^2)$이므로 $x$가 local parameter이고, $z$의 $C_1$에서의 order는 $2$이다. 이는 $Z$에서 가장 긴 가지의 끝에 놓인 curve의 계수와 같다. 또 1의 둘째 chart는 $(x,z)$를 좌표로 갖고 여기에서 $C_1=\{x=0\}$이며, curve $\{z=x^2+y^3=0\}$의 proper transform $\Gamma$는 $\{z=0\}$이므로 $C_1$과만 한 점에서 transversal하게 만난다. $\divisor(f^\ast z)-\Gamma$는 각각의 $C_i$와의 intersection number가 $-\Gamma\cdot C_i$인 cycle이다. 앞의 그림의 $Z$는 $Z\cdot C_1=-1$이고 $i\geq2$에 대하여 $Z\cdot C_i=0$을 만족하므로 $\divisor(f^\ast z)=Z+\Gamma$이다. 
:::

## $\SL(2,\mathbb{C})$의 finite subgroup에 의한 몫

이제 $\mathbb{K}=\mathbb{C}$라 하자. Finite subgroup $G\subset\SL(2,\mathbb{C})$에 대하여 $\mathbb{C}^2/G=\Spec\mathbb{C}[a,b]^G$는 normal affine surface이다. $1$이 아닌 $g\in G$는 diagonalizable이고 determinant가 $1$이므로 $1$을 eigenvalue로 갖지 않는다. 즉 $G$는 $\mathbb{C}^2\setminus\{0\}$에 free하게 act하고, $\mathbb{C}^2/G$는 원점의 image $x$를 제외하면 smooth이다. 

$\overline{G}$를 $G$의 $\PGL(2,\mathbb{C})$에서의 image라 하자. $\overline{G}$가 cyclic이면 $G$는 $G\cap\{\pm1\}$에 의한 cyclic group의 central extension이므로 abelian이고, 따라서 동시에 diagonalize되어 cyclic이다. $\overline{G}$가 cyclic이 아니면 [\[리만 곡면\] §군의 작용과 몫, ⁋명제 7](/ko/math/riemann_surfaces/group_actions#prop7){: data-lid="h2472" }에 의하여 $\mathbb{P}^1\rightarrow\mathbb{P}^1/\overline{G}\cong\mathbb{P}^1$은 정확히 세 점 위에서 ramify하고, 그 위의 점의 stabilizer의 order는

$$(2,2,m),\quad(2,3,3),\quad(2,3,4),\quad(2,3,5)$$

이며 $\lvert\overline{G}\rvert$는 각각 $2m,12,24,60$이다. 여기서 $m\geq2$이다. 이 경우 $\lvert G\rvert$는 짝수이고, $\SL(2,\mathbb{C})$에서 order가 $2$인 원소는 $-1$뿐이므로 $-1\in G$이고 $\lvert G\rvert=2\lvert\overline{G}\rvert$이다. 

::: 정리 9
$G\subset\SL(2,\mathbb{C})$를 nontrivial finite subgroup이라 하자. $\mathbb{C}^2/G$의 점 $x$는 rational double point이고, 그 type은 다음과 같다. 

| $G$ | $\overline{G}$의 stabilizer의 order | $\lvert G\rvert$ | type |
|:---:|:---:|:---:|:---:|
| cyclic | | $n+1$ | $A_n$ |
| binary dihedral | $(2,2,m)$ | $4m$ | $D_{m+2}$ |
| binary tetrahedral | $(2,3,3)$ | $24$ | $E_6$ |
| binary octahedral | $(2,3,4)$ | $48$ | $E_7$ |
| binary icosahedral | $(2,3,5)$ | $120$ | $E_8$ |

:::
::: 증명
$G$가 order $n+1$의 cyclic group이면 적당한 좌표에서 $\diag(\zeta,\zeta^{-1})$로 생성되고, 여기서 $\zeta$는 primitive $(n+1)$-th root of unity이다. Invariant ring은 $u=a^{n+1}$, $v=b^{n+1}$, $w=ab$로 생성되고 관계식은 $uv=w^{n+1}$이므로 [명제 7](#prop7){: data-lid="91u6g" }에서 결과를 얻는다. 

$G$가 cyclic이 아니라 하자. $W$를 $\mathbb{C}^2$의 원점에서의 blowup이라 하고, $W'=W/\{\pm1\}$이라 하자. $t=b/a$인 chart $(a,t)$에서 $-1$은 $(a,t)\mapsto(-a,t)$로 act하므로 $W'$은 $(s,t)$, $s=a^2$을 좌표로 갖는다. 따라서 $W'$은 smooth이고, $W$의 exceptional curve의 image $E=\{s=0\}$은 $\mathbb{P}^1$과 isomorphic하다. 또

$$\dd{a}\wedge\dd{b}=a\dd{a}\wedge\dd{t}=\frac{1}{2}\dd{s}\wedge\dd{t}$$

이고 다른 chart에서도 같으므로, $\dd{a}\wedge\dd{b}$는 $W'$ 위의 어디에서도 소멸하지 않는 $2$-form $\eta'$을 정의한다. 

$\overline{G}$는 $W'$에 act하고 $\eta'$을 보존하며, $W'\setminus E$에서 free하다. $E$에서의 action은 $\overline{G}$의 $\mathbb{P}^1$에서의 action이다. $p\in E$의 stabilizer는 order $k$의 cyclic group이고, 그 generator $g$는 $T_pE$에 primitive $k$-th root of unity $\xi$의 곱으로 act한다. $\eta'$이 보존되므로 $T_pW'/T_pE$에는 $\xi^{-1}$로 act한다. Stabilizer에 대한 평균을 취하면 $p$에서의 local coordinate $t',s'$으로서 $E=\{s'=0\}$이고 $g$가 eigenfunction으로 act하는 것을 얻는다. $t',s'$의 eigenvalue는 서로 역수이므로, $p$의 image의 analytic neighborhood에서 $V=W'/\overline{G}$는

$$u=t'^k,\qquad v=s'^k,\qquad w=t's'$$

으로 주어진 $\{uv=w^k\}$이고, $E$의 image는 $\{v=w=0\}$이다. 즉 $V$는 $E/\overline{G}\cong\mathbb{P}^1$ 위에 세 개의 singular point를 갖고, stabilizer의 order가 $(k_1,k_2,k_3)$이면 이들은 type $A_{k_1-1}$, $A_{k_2-1}$, $A_{k_3-1}$의 rational double point이다. 

$Y\rightarrow V$를 minimal resolution이라 하고 $C_0$을 $E/\overline{G}$의 proper transform이라 하자. 

{% diagram Math/Algebraic_Surfaces/Rational_Double_Points-3.svg width="20.01em" alt="Blowup과 두 번의 몫으로 얻는 resolution" %}

$V=W/G\rightarrow\mathbb{C}^2/G$는 $x$의 바깥에서 isomorphism이므로 합성 $f:Y\rightarrow\mathbb{C}^2/G$는 resolution이다. $f^{-1}(x)$의 component는 $C_0$과 세 singular point 위의 chain들이고, [명제 7](#prop7){: data-lid="uhuoe" }에 의하여 $C_0$은 각각의 chain의 한쪽 끝에 놓인 curve와만 한 점에서 transversal하게 만난다. 그러므로 dual graph는 $C_0$을 중심으로 길이가 $k_1-1$, $k_2-1$, $k_3-1$인 세 chain을 붙인 것이다. $(2,2,m)$일 때 이는 vertex가 $m+2$개인 $D_{m+2}$이고, 나머지 세 경우는 각각 $E_6$, $E_7$, $E_8$이다. 

$\eta'$은 $\overline{G}$-invariant이므로 $V$의 smooth point들 위의 $2$-form $\eta$를 정의하고, $\eta$는 소멸하지 않는다. 위의 singular point의 근방에서 $\eta'$은 소멸하지 않는 invariant 함수와 $\dd{t'}\wedge\dd{s'}$의 곱이고

$$\frac{\dd{u}\wedge\dd{w}}{u}=k\dd{t'}\wedge\dd{s'}$$

이다. 좌변은 $F=uv-w^k$에 대한 $\eta_F$와 부호를 제외하면 같으므로, [보조정리 6](#lem6){: data-lid="wuo3b" }에 의하여 $\eta$는 $Y$ 위의 어디에서도 소멸하지 않는 $2$-form으로 확장된다. 따라서 $K_Y=0$이고, [명제 3](#prop3){: data-lid="zt2t5" }에 의하여 $x$는 rational double point이다. 
:::

Cyclic이 아닌 경우에도 invariant ring을 계산하여 방정식을 얻을 수 있다. $m\geq2$에 대하여 $\zeta=e^{\pi i/m}$이라 하고

$$\diag(\zeta,\zeta^{-1}),\qquad(a,b)\mapsto(b,-a)$$

로 생성되는 group은 order $4m$의 binary dihedral group이다. 또 $\varepsilon=e^{\pi i/4}$이라 하고

$$\diag(\varepsilon,\varepsilon^{-1}),\qquad(a,b)\mapsto\left(\frac{a+b}{\sqrt{2}},\frac{b-a}{\sqrt{2}}\right)$$

로 생성되는 group을 $G_O$라 하자. $a/b$를 좌표로 하는 Riemann sphere에서 이들은 $0,\infty$를 지나는 축과 $\pm i$를 지나는 축에 대한 $90^\circ$ 회전이고, 두 회전은 $0,\infty,\pm1,\pm i$를 vertex로 하는 정팔면체의 rotation group을 생성한다. 따라서 $G_O$는 order $48$의 binary octahedral group이다. 

::: 명제 10
다음의 invariant들은 각각의 group의 invariant ring을 생성하고, 주어진 식이 유일한 관계식이다. 

1. 위의 binary dihedral group에 대하여 $z=a^2b^2$, $y=a^{2m}+b^{2m}$, $x=ab(a^{2m}-b^{2m})$이라 하면

    $$x^2=y^2z-4z^{m+1}$$

    이다. 
2. $G_O$에 대하여

    $$t=ab(a^4-b^4),\quad h=a^8+14a^4b^4+b^8,\quad k=a^{12}-33a^8b^4-33a^4b^8+b^{12}$$

    이라 하자. $G_O$의 각 원소는 $h$를 보존하고 $t,k$에는 같은 부호를 곱한다. 이 부호가 $1$인 원소들의 subgroup $G_T$는 order $24$의 binary tetrahedral group이고, 그 invariant ring은 $t,h,k$로 생성되며

    $$k^2=h^3-108t^4$$

    이다. $G_O$의 invariant ring은 $y=t^2$, $h$, $x=tk$로 생성되며

    $$x^2=yh^3-108y^3$$

    이다. 
3. 어떤 binary icosahedral group $G_I$의 invariant ring은

    $$\begin{aligned}f_{12}&=ab(a^{10}+11a^5b^5-b^{10}),\\ h_{20}&=-(a^{20}+b^{20})+228(a^{15}b^5-a^5b^{15})-494a^{10}b^{10},\\ t_{30}&=a^{30}+b^{30}+522(a^{25}b^5-a^5b^{25})-10005(a^{20}b^{10}+a^{10}b^{20})\end{aligned}$$

    으로 생성되며

    $$t_{30}^2+h_{20}^3=1728f_{12}^5$$

    이다. 
:::
::: 증명
관계식들은 전개하여 확인할 수 있다. 우선 다음을 보이자. $G$에 대하여 homogeneous invariant $p,q,r$이 있고, $p,q$가 원점에서만 동시에 소멸하며 $\deg p\cdot\deg q=2\lvert G\rvert$이고, 관계식 $F=r^2-P(p,q)=0$이 정의하는 $\mathbb{A}^3$의 surface가 원점만을 singular point로 갖는다고 하자. 그럼 $\mathbb{C}[p,q,r]/(F)\cong\mathbb{C}[a,b]^G$이다. 실제로 $\mathbb{C}[a,b]$는 $\mathbb{C}[p,q]$ 위에서 rank $\deg p\cdot\deg q$인 finite module이므로 $\mathbb{C}[a,b]^G$의 rank는 $2$이다. $\{F=0\}$은 원점 이외에서 smooth인 $\mathbb{A}^3$의 hypersurface이므로 normal이고, $F$는 weighted homogeneous이므로 $\{F=0\}$은 connected이다. 따라서 $\mathbb{C}[p,q,r]/(F)$는 $\mathbb{C}[p,q]$ 위의 rank $2$의 normal domain이고 $\mathbb{C}[a,b]^G$로 단사로 들어간다. 두 ring은 fraction field가 같고 $\mathbb{C}[a,b]^G$는 $\mathbb{C}[p,q,r]/(F)$ 위에서 integral이므로 같다. 

세 경우에 이 조건을 확인한다. 식들의 singular point가 원점뿐이라는 것은 partial derivative에서 바로 나온다. 

1. $\diag(\zeta,\zeta^{-1})$은 $ab$와 $a^{2m},b^{2m}$을 보존하고, $(a,b)\mapsto(b,-a)$는 $ab$와 $a^{2m}-b^{2m}$의 부호를 모두 바꾼다. $z$와 $y$는 원점에서만 동시에 소멸하고 degree의 곱은 $4\cdot2m=2\cdot4m$이다. 

2. $\varepsilon^4=-1$이므로 $\diag(\varepsilon,\varepsilon^{-1})$은 $h$를 보존하고 $t,k$의 부호를 바꾸며, 둘째 generator도 그러하다는 것을 대입하여 확인할 수 있다. 따라서 $G_T$는 index $2$의 subgroup이고, $G_T/\{\pm1\}$은 정팔면체의 rotation group $S_4$의 index $2$ subgroup $A_4$이다. $A_4$는 order $6$의 원소를 갖지 않으므로 $(2,2,6)$이 아니라 $(2,3,3)$의 경우이다. $t=0$이면 $ab=0$이거나 $a^4=b^4$이고 이 때 $h$는 원점에서만 소멸한다. Degree의 곱은 $G_T$에 대하여 $6\cdot8=2\cdot24$이고, $G_O$에 대하여 $\deg y\cdot\deg h=12\cdot8=2\cdot48$이다. 

3. $f_{12}$의 zero는 $a/b=0,\infty$와 $(a/b)^5=(-11\pm5\sqrt{5})/2$를 만족하는 $10$개의 점이다. $\phi=(1+\sqrt{5})/2$라 하면 $\phi^5=(11+5\sqrt{5})/2$이므로 이 $10$개의 점은 $\phi^{-1}e^{2\pi ij/5}$과 $-\phi e^{2\pi ij/5}$이다. Unit sphere에서 이들의 높이는 $\mp1/\sqrt{5}$이고, 두 정오각형은 서로 $36^\circ$ 돌아가 있다. 따라서 $12$개의 점은 정이십면체의 vertex이고, 그 rotation group의 $\SL(2,\mathbb{C})$에서의 preimage를 $G_I$라 하자. $g\in G_I$는 $f_{12}$의 zero를 보존하므로 $f_{12}$에 constant $c(g)$를 곱한다. $c(-1)=1$이므로 $c$는 $A_5$의 $\mathbb{C}^\ast$로의 homomorphism이고, $A_5$는 perfect group이므로 $c=1$이다. $h_{20}$은 $f_{12}$의 Hessian determinant를 $121$로 나눈 것이고 $t_{30}$은 $f_{12},h_{20}$의 Jacobian determinant를 $20$으로 나눈 것이다. $G_I$의 원소의 determinant가 $1$이므로 이들도 invariant이다. $a/b=0$에서 $h_{20}\neq0$이고 rotation group은 $12$개의 vertex에 transitive하게 act하므로, $h_{20}$은 $f_{12}$의 어떤 zero에서도 소멸하지 않는다. Degree의 곱은 $12\cdot20=2\cdot120$이다. 
:::

이제 $\mathbb{C}$ 위의 rational double point의 completion이 type만으로 결정된다는 것을 보일 수 있다. 

::: 정리 11
$x$를 $\mathbb{C}$ 위의 normal surface $X$의 rational double point라 하고 그 type을 $\Delta$라 하자. 그럼 $\widehat{\mathcal{O}}_{X,x}\cong\mathbb{C}[[x,y,z]]/(g_\Delta)$이다. 여기서

$$\begin{aligned}g_{A_n}&=x^2+y^2+z^{n+1}\qquad(n\geq1),\\ g_{D_n}&=x^2+y^2z+z^{n-1}\qquad(n\geq4),\\ g_{E_6}&=x^2+y^3+z^4,\\ g_{E_7}&=x^2+y^3+yz^3,\\ g_{E_8}&=x^2+y^3+z^5\end{aligned}$$

이다. 특히 $x$의 completion은 type이 $\Delta$인 $G$에 대한 $\mathbb{C}^2/G$의 원점에서의 completion과 isomorphic하다. 
:::
::: 증명
[명제 3](#prop3){: data-lid="oozsj" }에 의하여 completion은 multiplicity $2$인 $g$에 대하여 $\mathbb{C}[[x,y,z]]/(g)$이다. Weierstrass 준비정리와 제곱의 완성에 의하여 $g=x^2+h(y,z)$라 할 수 있다. $x$가 isolated singular point이므로 $h$는 $0$이 아니고 multiple factor를 갖지 않으며, multiplicity는 $2$ 이상이다. $h$에 unit $e$를 곱한 것은 $x$를 $e^{1/2}$배 하여 없앨 수 있으므로, $h$는 unit의 곱을 무시하고 생각해도 된다. $h_j$를 $h$의 degree $j$인 부분이라 하자. 

**$h_2\neq0$인 경우.** 좌표를 바꾸어 $h=y^2+\beta(z)$라 할 수 있고, $\beta\neq0$이다. $\beta$의 order를 $n+1$이라 하고 unit을 $z$에 흡수시키면 $g_{A_n}$을 얻는다. 

**$h_2=0$이고 $h_3$이 $0$도 아니고 어떤 일차식의 세제곱도 아닌 경우.** $h_3$은 multiplicity가 $1$인 일차 인수를 가지며, 이를 $z$라 하자. $h(y,yt)=y^3(h_3(1,t)+y(\cdots))$이고 $t=0$은 $h_3(1,t)$의 simple zero이므로, implicit function theorem에 의하여 $h(y,y\tau(y))=0$인 멱급수 $\tau$, $\tau(0)=0$이 존재한다. $z-y\tau(y)$를 새로운 $z$로 택하면 $h=zh'$이고, $h'$의 degree $2$인 부분은 $z$로 나누어지지 않는다. 따라서 $h'$은 $y$에 대한 Weierstrass 준비정리와 제곱의 완성에 의하여 unit을 제외하면 $y^2+\beta(z)$이고, $\beta$의 order $m$은 $2$ 이상이다. $\beta=z^mu(z)$라 하고 $z'=zu^{1/(m+1)}$, $y'=yu^{-1/(2m+2)}$으로 두면

$$z(y^2+z^mu)=y'^2z'+z'^{m+1}$$

이고, 이는 $g_{D_{m+2}}$이다. 

**$h_2=0$이고 $h_3$이 일차식의 세제곱인 경우.** $h_3=y^3$이라 하면 Weierstrass 준비정리와 세제곱의 완성에 의하여

$$h=y^3+\alpha(z)y+\beta(z),\qquad\ord\alpha\geq3,\quad\ord\beta\geq4$$

이라 할 수 있다. 다음의 사실을 사용하자. $y,z$에 양의 정수 weight $\lambda,\mu$를 주었을 때 $h^0(y,z)$가 weight $d$의 weighted homogeneous polynomial이고, weight가 $d$보다 큰 모든 monomial이 ideal $(h^0_y,h^0_z)$에 속한다고 하자. $h$가 $h^0$에 weight가 $d$보다 큰 항들을 더한 것이면, 좌표변환으로 $h$를 $h^0$으로 바꿀 수 있다. 실제로 $h-h^0$의 가장 낮은 weight $e$의 부분을 $Ph^0_y+Qh^0_z$로 적으면 $P,Q$는 weight $e-d+\lambda$와 $e-d+\mu$로 택할 수 있고, $y,z$를 $y-P,z-Q$로 바꾸면 weight $e$ 이하의 부분에서 $h-h^0$이 사라진다. 이 좌표변환은 weight가 더 높은 항을 더하는 것이므로 가역이고, 이를 반복한 합성은 수렴한다. 

- $\ord\beta=4$이면 $z$를 scalar배 하여 $h^0=y^3+z^4$, weight $(4,3)$, $d=12$라 할 수 있다. $\alpha y$의 weight는 $13$ 이상이다. $(y^2,z^3)$에 속하지 않는 monomial의 weight는 $yz^2$의 $10$ 이하이므로 $g_{E_6}$을 얻는다. 
- $\ord\beta\geq5$이고 $\ord\alpha=3$이면 $h^0=y^3+yz^3$, weight $(3,2)$, $d=9$라 할 수 있다. $\beta$의 weight는 $10$ 이상이다. $(3y^2+z^3,yz^2)$에 의한 quotient는 $1,z,z^2,z^3,z^4,y,yz$로 생성되고 이들의 weight는 $8$ 이하이므로 $g_{E_7}$을 얻는다. 
- $\ord\alpha\geq4$이고 $\ord\beta=5$이면 $h^0=y^3+z^5$, weight $(5,3)$, $d=15$라 할 수 있다. $\alpha y$의 weight는 $17$ 이상이다. $(y^2,z^4)$에 속하지 않는 monomial의 weight는 $yz^3$의 $14$ 이하이므로 $g_{E_8}$을 얻는다. 

**나머지 경우.** $h$의 multiplicity가 $4$ 이상이거나, 위의 셋째 경우에 $\ord\alpha\geq4$이고 $\ord\beta\geq6$이라 하자. 이 때 $x$가 rational double point가 아님을 보이자. [명제 5](#prop5){: data-lid="e1viz" }의 증명에서 보았듯이 $x$의 blowup의 점들에서의 completion은 $\Spec\widehat{\mathcal{O}}_{X,x}$의 blowup에서 계산해도 된다. $h$의 multiplicity가 $4$ 이상이면 blowup의 chart $x=x_1z$, $y=y_1z$의 방정식은 $x_1^2+z^2(\cdots)=0$이고, 이는 exceptional curve $\{x_1=z=0\}$의 모든 점에서 singular이다. [명제 5](#prop5){: data-lid="w3ld7" }에 의하여 rational double point의 blowup은 normal이므로 이는 모순이다. 둘째 경우에 같은 chart의 방정식은

$$x_1^2+y_1^3z+\frac{\alpha(z)}{z}y_1+\frac{\beta(z)}{z^2}=0$$

이고, $x_1^2$을 제외한 항들의 multiplicity는 모두 $4$ 이상이다. 따라서 이 원점은 singular이고 방금 보인 것에 의하여 rational double point가 아니다. 이는 다시 [명제 5](#prop5){: data-lid="3v8u1" }에 모순이다. 

그러므로 $\widehat{\mathcal{O}}_{X,x}$는 어떤 $\Delta'$에 대한 $\mathbb{C}[[x,y,z]]/(g_{\Delta'})$이다. [정리 9](#thm9){: data-lid="ndz28" }와 [명제 10](#prop10){: data-lid="ab11o" }에 의하여, 이는 좌표를 scalar배 하면 type이 $\Delta'$인 $G$에 대한 $\mathbb{C}^2/G$의 completion이다. [명제 5](#prop5){: data-lid="ekjdq" }에 의하여 type은 completion으로 결정되므로 $\Delta'=\Delta$이다. 
:::

[예시 8](#ex8){: data-lid="xgrjv" }에서 얻은 type도 이와 일치한다. 가령 $x^2+yz(y+z)$에서 $h_3$은 서로 다른 세 일차식의 곱이고 $\beta$의 order가 $2$이므로 type은 $D_4$이다. 표수가 $2,3,5$이면 completion이 type으로 결정되지 않는 경우가 있다. 가령 표수 $5$에서

$$x^2+y^3+z^5=0,\qquad x^2+y^3+z^5+yz^4=0$$

은 모두 type $E_8$이지만 두 completion은 isomorphic하지 않다는 것이 Artin에 의해 알려져 있다. 위의 증명에서 weight의 조건을 확인할 때, 표수 $5$에서는 $z^5$의 derivative가 $0$이므로 $z^4$이 ideal에 속한다는 것을 쓸 수 없다. 

## Canonical model

다시 $\mathbb{K}$를 임의의 표수의 algebraically closed field라 하자. Projective surface $Y'$이 어떤 $m\geq1$에 대하여 $P_m(Y')\geq1$을 만족하면 그 minimal model $Y$는 isomorphism을 무시하면 유일하고, $K_Y$는 nef이다 ([§Minimal surface, ⁋명제 5](/ko/math/algebraic_surfaces/minimal_surfaces#prop5){: data-lid="2pa10" }, [§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="yb3t7" }). 이 때 $K_Y^2\geq0$이며 ([§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="xfr6e" }), 다음 정리는 $K_Y^2>0$인 경우에 대한 것이다. 

::: 정리 12
$Y$를 projective surface라 하고, $K_Y$가 nef이고 $K_Y^2>0$이라 하자. 

1. $K_Y\cdot C=0$인 irreducible curve $C$는 $(-2)$-curve이고, 그 개수는 $\rho(Y)-1$ 이하이다. 이들의 합집합의 각 connected component는 type $A_n$, $D_n$, $E_6$, $E_7$, $E_8$의 dual graph를 갖는다. 
2. 이 curve들 전체의 contraction $f:Y\rightarrow X$가 존재한다. $X$는 normal projective surface이고, 그 singular point는 모두 rational double point이다. 
3. $K_X$는 ample Cartier divisor이고 $K_Y=f^\ast K_X$이다. 
4. Graded ring $R(Y)=\bigoplus_{n\geq0}H^0(Y,\mathcal{O}_Y(nK_Y))$는 $\mathbb{K}$ 위에서 finitely generated이고 $X\cong\Proj R(Y)$이다. 
:::
::: 증명
1. $\Num(Y)\otimes\mathbb{R}$의 intersection form의 signature는 $(1,\rho(Y)-1)$이므로 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="3d9uy" }), $K_Y^2>0$으로부터 $K_Y$의 orthogonal complement에서 intersection form은 negative definite이다. $K_Y\cdot C=0$이고 $C$는 numerically trivial이 아니므로 $C^2<0$이다. $2p_a(C)-2=C^2<0$이므로 $C\cong\mathbb{P}^1$이고 $C^2=-2$이다. 

    이러한 서로 다른 curve $C_1,\ldots,C_r$의 일차결합 $D$가 numerically trivial이라 하자. $D=P-N$을 양의 계수와 음의 계수로 이루어진 부분으로 나누면 $P$는 $N$과 numerically equivalent이고 $P$와 $N$은 공통의 component를 갖지 않으므로 $P^2=P\cdot N\geq0$이다. $K_Y\cdot P=0$이므로 $P$는 numerically trivial이고, effective이므로 $P=0$이다. $N$도 같으므로 $D=0$이다. 따라서 $C_i$들은 $\Num(Y)\otimes\mathbb{R}$에서 linearly independent이고 $K_Y$의 orthogonal complement에 속하므로, $r\leq\rho(Y)-1$이고 $(C_i\cdot C_j)$는 negative definite이다. 

2. Positive cycle $D$에 대하여 $2p_a(D)-2=D^2<0$이므로 $p_a(D)\leq0$이다. 따라서 [§Negative definite인 curve의 contraction, ⁋보조정리 7](/ko/math/algebraic_surfaces/contractions_of_curves#lem7){: data-lid="59f2d" }에 의하여 각 connected component의 fundamental cycle의 arithmetic genus는 $0$이고, [§Negative definite인 curve의 contraction, ⁋정리 8](/ko/math/algebraic_surfaces/contractions_of_curves#thm8){: data-lid="ovjxg" }에 의하여 contraction $f:Y\rightarrow X$가 존재하며 $X$는 projective이다. $f$의 fiber에 놓인 curve는 모두 $(-2)$-curve이므로 $f$는 minimal resolution이고, [명제 3](#prop3){: data-lid="bzg8x" }에 의하여 $X$의 singular point는 rational double point이다. 1의 dual graph에 대한 결과는 [정리 4](#thm4){: data-lid="bpfej" }에서 나온다. 

3. [명제 3](#prop3){: data-lid="6qmt9" }에 의하여 $K_X$는 Cartier이고 $K_Y=f^\ast K_X$이다. [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="pq747" }와 Serre duality에 의하여

    $$h^0(Y,\mathcal{O}_Y(mK_Y))+h^0(Y,\mathcal{O}_Y((1-m)K_Y))\geq\rchi(\mathcal{O}_Y)+\frac{m(m-1)}{2}K_Y^2$$

    이다. $m\geq2$이면 $(1-m)K_Y\cdot K_Y<0$이고 $K_Y$는 nef이므로 $(1-m)K_Y$는 effective divisor와 linearly equivalent일 수 없다. 따라서 충분히 큰 $m$에 대하여 $H^0(X,\mathcal{O}_X(mK_X))=H^0(Y,\mathcal{O}_Y(mK_Y))\neq0$이고, effective Cartier divisor $G\in\lvert mK_X\rvert$가 존재한다. $X$의 임의의 irreducible curve $\Gamma$의 proper transform을 $\widetilde{\Gamma}$라 하면, $\widetilde{\Gamma}$는 contract되지 않으므로 $G\cdot\Gamma=mK_Y\cdot\widetilde{\Gamma}>0$이다. [§Negative definite인 curve의 contraction, ⁋보조정리 11](/ko/math/algebraic_surfaces/contractions_of_curves#lem11){: data-lid="joud0" }에 의하여 $K_X$는 ample이다. 

4. $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이므로 $R(Y)=\bigoplus_nH^0(X,\mathcal{O}_X(nK_X))$이다. $dK_X$가 very ample이도록 $d\geq1$을 택하고, 이로부터 얻는 embedding을 $X\subseteq\mathbb{P}^N$이라 하자. $0\leq r<d$에 대하여 $M_r=\bigoplus_{n\geq0}H^0(X,\mathcal{O}_X((nd+r)K_X))$는 $\mathbb{P}^N$ 위의 coherent sheaf $\mathcal{O}_X(rK_X)$를 $n\geq0$번 twist한 것들의 global section의 direct sum이므로, $\mathbb{P}^N$의 homogeneous coordinate ring 위의 finitely generated module이다. $R(Y)=\bigoplus_rM_r$이므로 $R(Y)$는 finitely generated $\mathbb{K}$-algebra이다. 또 $\Proj R(Y)=\Proj M_0$이고, $M_0$은 충분히 큰 degree에서 $X\subseteq\mathbb{P}^N$의 homogeneous coordinate ring과 같으므로 $\Proj M_0\cong X$이다. 
:::

[정리 12](#thm12){: data-lid="bb6e0" }의 $X$를 $Y$의 *canonical model*이라 부르고 $X_{\mathrm{can}}$으로 적는다. $\mathbb{K}=\mathbb{C}$이고 $Y$가 minimal surface of general type이면 이는 [§General type 곡면과 pluricanonical map, §§Bombieri의 정리와 automorphism](/ko/math/algebraic_surfaces/surfaces_of_general_type#bombieri의-정리와-automorphism){: data-lid="d8cf5" }에서 $\varphi_{5K}(Y)$의 normalization으로 정의한 $X_{\mathrm{can}}$과 같다. 두 surface 모두 normal이고 projective이며, $Y$에서 이들로의 morphism은 $(-2)$-curve들의 합집합의 각 connected component를 한 점으로 보내고 그 밖에서는 isomorphism이기 때문이다. $K_Y$가 ample인 것은 $Y$가 $(-2)$-curve를 갖지 않는 것, 곧 $Y=X_{\mathrm{can}}$인 것과 동치이다. 넷째 결과의 finite generation은 $K_Y$가 nef이고 $K_Y^2>0$이라는 가정 아래에서 $K_X$의 ampleness로부터 얻은 것이다. $Y'$이 $Y$를 minimal model로 갖는 surface이면 birational morphism $Y'\rightarrow Y$에 의한 pullback이 isomorphism $R(Y)\cong R(Y')$을 주므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="isvtk" }), $R(Y')$ 또한 finitely generated이고 $\Proj R(Y')\cong X_{\mathrm{can}}$이다. 즉 $X_{\mathrm{can}}$은 birational equivalence class만으로 결정된다. 

::: 예시 13
$\mathbb{K}=\mathbb{C}$라 하고

$$X=\{\x^2\w^3+\y^3\w^2+\z^5+\x^5+\y^5=0\}\subset\mathbb{P}^3$$

이라 하자. Singular point에서는 $\z$에 대한 partial derivative로부터 $\z=0$이다. $\w=0$이면 $\x,\y$에 대한 partial derivative로부터 $\x=\y=0$이므로 불가능하다. $\w=1$이라 하면 $\x,\y,\w$에 대한 partial derivative로부터

$$x(2+5x^3)=0,\qquad y^2(3+5y^2)=0,\qquad3x^2+2y^3=0$$

을 얻는다. $x=0$과 $y=0$은 셋째 식에 의하여 동치이다. 둘 다 $0$이 아니라면 $x^3=-2/5$, $y^2=-3/5$이고, 셋째 식을 세제곱한 $27x^6=-8y^9$을 다시 제곱하면

$$\left(27\cdot\frac{4}{25}\right)^2=64\left(-\frac{3}{5}\right)^9$$

이 되어 모순이다. 따라서 $X$의 singular point는 $[0:0:0:1]$뿐이다. 이 점의 근방에서 $X$의 방정식은

$$x^2(1+x^3)+y^3(1+y^2)+z^5=0$$

이고, $x(1+x^3)^{1/2}$과 $y(1+y^2)^{1/3}$을 새로운 좌표로 택하면 completion은 $g_{E_8}$로 주어진다. [예시 8](#ex8){: data-lid="9uwmo" }의 blowup은 completion에서 계산해도 같으므로, $X$는 type $E_8$의 rational double point 하나만을 singularity로 갖는다. 

$f:Y\rightarrow X$를 minimal resolution이라 하자. Adjunction formula에 의하여 $\omega_X\cong\mathcal{O}_X(5-4)=\mathcal{O}_X(1)$이고, [명제 3](#prop3){: data-lid="a6kyq" }에 의하여 $K_Y=f^\ast K_X$이다. 따라서 $K_Y$는 nef이고 $K_Y^2=5$이다. $\mathcal{O}_X(1)$은 ample이므로 $K_Y\cdot C=0$인 curve는 $f$가 contract하는 $8$개의 $(-2)$-curve뿐이고, $X$는 $Y$의 canonical model이다. 
:::

---

**참고문헌**

**[Art1]** M. Artin, On isolated rational singularities of surfaces, *American Journal of Mathematics* 88 (1966), 129–136.  
**[Art2]** M. Artin, Coverings of the rational double points in characteristic $p$, in *Complex analysis and algebraic geometry*, Cambridge University Press, 1977, 11–22.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Dur]** A. H. Durfee, Fifteen characterizations of rational double points and simple critical points, *L'Enseignement Mathématique* 25 (1979), 131–163.
