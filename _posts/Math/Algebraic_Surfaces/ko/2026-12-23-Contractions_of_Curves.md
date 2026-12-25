---
title: "Negative definite인 curve의 contraction"
description: "곡면 위의 curve들을 한 점으로 contract할 수 있으려면 그 intersection matrix가 negative definite이어야 한다는 Mumford의 정리를 증명한다. Fundamental cycle과 rational singularity를 정의하고, 이 경우 contraction이 언제나 projective라는 Artin의 정리를 임의의 표수에서 보인 뒤, projective가 아닌 contraction의 예를 만든다."
excerpt: "Intersection matrix의 negative definite 조건과 rational singularity, projective가 아닌 contraction"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/contractions_of_curves
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 22

published: false
---

[§Castelnuovo의 contraction 정리, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm3){: data-lid="vcdto" }에서 우리는 $\mathbb{P}^1$과 isomorphic하고 self-intersection이 음수인 curve 하나를 normal projective surface의 한 점으로 contract하였다. 이번 글에서는 여러 개의 curve $C_1,\ldots,C_r$을 동시에 한 점으로 contract하는 문제를 다룬다. 이것이 가능하려면 intersection matrix $(C_i\cdot C_j)$가 negative definite이어야 하며, 우선 이를 증명한다. 

거꾸로 이 조건이 성립하면 $\mathbb{C}$ 위에서는 contraction이 언제나 존재하지만, 그 결과는 일반적으로 complex analytic space일 뿐 projective surface가 아니다. 반면 $C_i$들을 조합하여 얻는 curve들의 arithmetic genus가 모두 $0$ 이하이면 contraction이 projective이고, 이 때 생기는 singularity의 multiplicity와 embedding dimension까지 intersection number로 계산된다. 이 글의 대부분은 이 경우를 다루며, 마지막 절에서 projective가 아닌 contraction을 만든다. 

$\mathbb{K}$는 임의의 표수의 algebraically closed field이고, *surface*는 $\mathbb{K}$ 위의 smooth connected surface이다. 이 글에서는 projective가 아닌 surface도 생각하므로 projective라는 가정은 필요할 때마다 적는다. *Normal surface*는 $\mathbb{K}$ 위의 quasi-projective이고 integral, normal인 $2$차원 scheme이고, normal surface $X$의 *resolution*은 surface $Y$에서 $X$로의 projective birational morphism $f:Y\rightarrow X$이다. 모든 normal surface가 resolution을 갖는다는 것은 증명 없이 받아들인다. $X$를 projective closure의 normalization으로 바꾸고 $f$의 바깥에 새로 생긴 singular point들을 해소하면 $Y$는 smooth projective surface의 open subset이 된다. 따라서 $Y$에 포함된 projective curve들에 대해서는 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="hbaqg" }을 그대로 쓸 수 있다. 특히 projective curve $C\subset Y$와 $Y$의 divisor $D$에 대하여 $D\cdot C$는 $C$의 component마다 $\mathcal{O}_Y(D)$의 degree를 multiplicity와 함께 더한 것이고, $D$가 $C$의 근방에서 principal이면 $D\cdot C=0$이다. 

## Contraction의 필요조건

필요한 선형대수를 먼저 정리한다. 다음 보조정리의 둘째 결과는 뒤에서 curve들의 일차결합이 effective인지를 판정하는 데에 쓰인다. 

::: 보조정리 1
$S=(s_{ij})$를 $r\times r$ real symmetric matrix라 하고, $i\neq j$이면 $s_{ij}\geq0$이라 하자. 또 $1,\ldots,r$을 vertex로 하고 $s_{ij}\neq0$인 $i\neq j$를 edge로 이은 그래프가 connected라 하자. 

1. 양수 $m_1,\ldots,m_r$이 존재하여 모든 $j$에 대하여 $\sum_im_is_{ij}\leq0$이고 그 중 적어도 하나가 $0$이 아니면, $S$는 negative definite이다. 
2. $S$가 negative definite이고, $0$이 아닌 $z\in\mathbb{R}^r$이 모든 $j$에 대하여 $\sum_iz_is_{ij}\leq0$을 만족하면, 모든 $z_i$는 양수이다. 
:::
::: 증명
1. $t_j=m_j\sum_im_is_{ij}\leq0$이라 하자. $a\in\mathbb{R}^r$에 대하여 $b_i=a_i/m_i$라 하면

    $$\sum_{i,j}a_ia_js_{ij}=\sum_jt_jb_j^2-\frac{1}{2}\sum_{i\neq j}m_im_js_{ij}(b_i-b_j)^2\tag{1}$$

    이다. 실제로 우변의 둘째 항을 전개하면 $-\sum_jb_j^2\sum_{i\neq j}m_im_js_{ij}+\sum_{i\neq j}m_im_js_{ij}b_ib_j$이고, 여기에 $\sum_jt_jb_j^2=\sum_jb_j^2\sum_im_im_js_{ij}$를 더하면 좌변을 얻는다. (1)의 우변의 각 항은 $0$ 이하이다. 우변이 $0$이면 그래프가 connected이므로 모든 $b_i$가 같고, $t_j\neq0$인 $j$에 대하여 $b_j=0$이므로 $a=0$이다. 

2. $z=u-v$를 $z$의 양의 좌표와 음의 좌표가 이루는 부분으로 나눈 것이라 하자. $v$의 좌표는 $0$ 이상이므로 $\sum_{i,j}z_iv_js_{ij}\leq0$이다. $u$와 $v$는 $0$이 아닌 좌표가 겹치지 않으므로 $\sum u_iv_js_{ij}\geq0$이고, 따라서 $-\sum v_iv_js_{ij}\leq0$이다. $S$가 negative definite이므로 $v=0$이다. 만일 $z_j=0$인 $j$가 있으면, 그래프가 connected이고 $z\neq0$이므로 $z_j=0$이고 $z_i>0$, $s_{ij}>0$인 $i,j$가 존재한다. 그럼 $\sum_iz_is_{ij}>0$이 되어 모순이다. 
:::

(1)에서 모든 $t_j$가 $0$인 경우는 [\[곡선의 모듈라이\] §Stable reduction 정리, ⁋명제 2](/ko/math/moduli_of_curves/stable_reduction#prop2){: data-lid="27org" }의 식이고, 이 때 $S$가 정의하는 quadratic form은 $m$에서 $0$이 된다. 따라서 fibration의 fiber 하나를 이루는 curve 전체의 intersection matrix는 negative semidefinite일 뿐이다. 반면 curve들이 한 점으로 contract되는 경우에는 그 점에서 소멸하는 함수의 divisor로부터 적어도 하나의 $t_j$가 음수인 $m$을 얻는다. 

::: 정리 2 (Mumford)
$X$를 normal surface, $f:Y\rightarrow X$를 resolution이라 하고, $x\in X$에 대하여 $f^{-1}(x)$가 한 점이 아니라 하자. $f^{-1}(x)$의 irreducible component들은 curve $C_1,\ldots,C_r$이고, $C_1\cup\cdots\cup C_r$은 connected이며, matrix $(C_i\cdot C_j)$는 negative definite이다. 
:::
::: 증명
$X$가 normal이므로 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이고, Zariski의 main theorem에 의하여 $f^{-1}(x)$는 connected이다. 따라서 $f^{-1}(x)$는 isolated point를 갖지 않고, 그 component는 모두 curve이다. 

$x$의 affine open neighborhood $V$와 $h(x)=0$인 $0$이 아닌 $h\in\mathcal{O}_X(V)$를 택하자. $f^{-1}(V)$ 위에서 $f^\ast h$의 divisor를

$$\divisor(f^\ast h)=M+G,\qquad M=\sum_im_iC_i$$

로 적고, $G$는 어떤 $C_i$도 component로 갖지 않는다고 하자. $f^\ast h$는 각각의 $C_i$에서 소멸하므로 $m_i>0$이다. 좌변은 principal이므로 $(M+G)\cdot C_j=0$이고, 따라서

$$M\cdot C_j=-G\cdot C_j\leq0$$

이다. 한편 $\{h=0\}$은 $x$를 지나는 irreducible curve $\Gamma\subset V$를 포함한다. $f$는 closed map이므로 $f^{-1}(\Gamma\setminus\{x\})$의 closure의 image는 $\Gamma$이고, 이 closure는 $f^{-1}(x)$와 만난다. 이 closure의 component들 가운데 $\Gamma$로 전사인 것은 $f^{-1}(x)$와 만나며 $G$의 component이므로, $G\cdot C_j>0$인 $j$가 존재한다. $i\neq j$이면 $C_i\cdot C_j\geq0$이고 $C_i\cap C_j\neq\emptyset$일 때 양수이므로, connected라는 것에 의하여 [보조정리 1](#lem1){: data-lid="qvp41" }의 첫째 결과를 $s_{ij}=C_i\cdot C_j$에 적용할 수 있다. 
:::

증명에서 $X$가 algebraic이라는 것은 $x$의 근방에 함수 $h$가 존재한다는 데에만 쓰였다. 따라서 $X$가 normal $2$차원 complex analytic space이고 $Y$가 complex manifold, $f$가 proper modification인 경우에도 같은 증명이 성립한다. 또 $f$가 contract하는 curve 전체를 생각하면, 서로 다른 점 위의 curve들은 만나지 않으므로 전체의 intersection matrix는 이러한 block들로 이루어지고 역시 negative definite이다. 

특히 한 점으로 contract되는 irreducible curve $C$는 $C^2<0$을 만족한다. 또 만나는 두 $(-1)$-curve $E,E'$은 $(E+E')^2=-2+2E\cdot E'\geq0$이므로 동시에 한 점으로 contract될 수 없다. 

## Grauert의 판정법

$\mathbb{C}$ 위에서는 [정리 2](#thm2){: data-lid="k17w8" }의 역이 성립한다. 다음 정리는 증명 없이 받아들인다. 

::: 정리 3 (Grauert)
$Y$를 connected인 $2$차원 complex manifold, $C\subset Y$를 connected이고 compact인 reduced analytic curve라 하고, $C_1,\ldots,C_r$을 그 irreducible component들이라 하자. 그럼 다음이 동치이다. 

1. Normal $2$차원 complex analytic space $X$와 점 $x\in X$, proper holomorphic map $f:Y\rightarrow X$가 존재하여 $f(C)=\{x\}$이고, $f$는 biholomorphism $Y\setminus C\cong X\setminus\{x\}$를 유도한다. 
2. Matrix $(C_i\cdot C_j)$가 negative definite이다. 
:::

이러한 $X$는 $Y$와 $C$에 의하여 결정된다. $X$가 normal이므로 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이고, $x$의 열린근방 위의 holomorphic function은 $C$의 열린근방 위의 holomorphic function과 같은 것이기 때문이다. 이 $f$를 $C$의 *contraction*이라 부르고, algebraic category에서도 같은 말을 쓴다. 

이 정리에서 $X$는 analytic space로 주어질 뿐이다. $Y$가 projective이면 $X$는 언제나 algebraic space라는 것이 Artin에 의해 알려져 있으나, scheme이 아닐 수 있으며 특히 projective가 아닐 수 있다. $X$가 projective일 필요충분조건은 [명제 12](#prop12){: data-lid="uap5u" }에서, projective가 아닌 예는 [예시 13](#ex13){: data-lid="v6gqp" }에서 다룬다. 그 전에 intersection matrix만으로 projective임이 보장되는 경우를 살펴본다. 

## Fundamental cycle

이 절과 다음 절에서는 surface $Y$ 위의 projective irreducible curve $C_1,\ldots,C_r$을 고정하고, $C_1\cup\cdots\cup C_r$이 connected이고 $(C_i\cdot C_j)$가 negative definite이라 가정한다. *Cycle*은 정수 계수의 일차결합 $D=\sum d_iC_i$이고, $D\neq0$이고 모든 $d_i\geq0$일 때 *positive cycle*이라 한다. Positive cycle은 curve이므로 그 arithmetic genus $p_a(D)=1-\rchi(\mathcal{O}_D)$가 정의된다. 두 cycle에 대하여 $D\leq D'$은 $D'-D$의 모든 계수가 $0$ 이상이라는 뜻이다. 

[보조정리 1](#lem1){: data-lid="y03mi" }의 둘째 결과에 의하여, $0$이 아닌 cycle $D$가 모든 $i$에 대하여 $D\cdot C_i\leq0$을 만족하면 $D$는 모든 $C_i$를 component로 갖는 positive cycle이다. [정리 2](#thm2){: data-lid="2tttn" }의 증명에서 보았듯이, $C_i$들이 한 점 $x$로 contract될 때 $x$에서 소멸하는 함수의 divisor에서 $C_i$들로 이루어진 부분은 언제나 이러한 cycle이다. 따라서 다음과 같이 이들 가운데 가장 작은 것을 생각한다. 

::: 정의 4
모든 $i$에 대하여 $D\cdot C_i\leq0$을 만족하는 positive cycle $D$들 가운데 가장 작은 것을 $C_1,\ldots,C_r$의 *fundamental cycle*이라 하고 $Z$로 적는다. 
:::

다음 명제는 $Z$가 존재하며, 하나의 curve에서 시작하여 조건이 깨진 곳의 curve를 하나씩 더하면 $Z$에 이른다는 것을 보여준다. 

::: 명제 5
1. $Z$는 존재한다. 
2. (Laufer) 임의의 $i_0$에 대하여 $Z_0=C_{i_0}$이라 하자. $Z_j\cdot C_i>0$인 $i$가 있으면 그 하나를 $i_{j+1}$로 택하여 $Z_{j+1}=Z_j+C_{i_{j+1}}$이라 하자. 이 과정은 유한 번 만에 $Z$에서 끝난다. 
3. 위의 모든 $Z_j$에 대하여 $h^0(\mathcal{O}_{Z_j})=1$이다. 특히 $p_a(Z)=h^1(\mathcal{O}_Z)\geq0$이다. 
:::
::: 증명
1. Matrix $(C_i\cdot C_j)$가 가역이므로 모든 $i$에 대하여 $D\cdot C_i=-1$인 유리수 계수의 일차결합 $D$가 존재하고, 여기에 양의 정수를 곱하면 조건을 만족하는 cycle을 얻는다. 이제 $D=\sum d_iC_i$와 $D'=\sum d_i'C_i$가 조건을 만족한다 하고 $D''=\sum\min(d_i,d_i')C_i$라 하자. $D''$의 $C_i$에서의 계수가 $d_i$라 하면 $D-D''$은 $C_i$를 component로 갖지 않는 effective divisor이므로

    $$D''\cdot C_i=D\cdot C_i-(D-D'')\cdot C_i\leq0$$

    이다. $D'$에서 온 경우도 같으므로 $D''$ 또한 조건을 만족한다. 조건을 만족하는 cycle의 계수는 모두 $1$ 이상이므로, 계수마다 최솟값을 취한 것이 $Z$이다. 

2. $Z_j\leq Z$임을 귀납법으로 보인다. $Z$의 계수는 모두 $1$ 이상이므로 $Z_0\leq Z$이다. $Z_j\leq Z$이고 $i=i_{j+1}$이라 하자. $Z_j$와 $Z$에서 $C_i$의 계수가 같으면 $(Z-Z_j)\cdot C_i\geq0$이므로 $Z\cdot C_i\geq Z_j\cdot C_i>0$이 되어 모순이다. 따라서 $Z_{j+1}\leq Z$이다. 계수의 합이 매번 커지므로 이 과정은 끝나고, 마지막 cycle은 $Z$ 이하이면서 [정의 4](#def4){: data-lid="bp90m" }의 조건을 만족하므로 $Z$이다. 

3. $C=C_{i_{j+1}}$이라 하면 exact sequence

    $$0\rightarrow\mathcal{O}_Y(-Z_j)\vert_C\rightarrow\mathcal{O}_{Z_{j+1}}\rightarrow\mathcal{O}_{Z_j}\rightarrow0\tag{2}$$

    가 있다. 왼쪽 항은 integral projective curve $C$ 위의 degree $-Z_j\cdot C<0$인 line bundle이므로 $H^0$이 $0$이고, 따라서 $h^0(\mathcal{O}_{Z_{j+1}})\leq h^0(\mathcal{O}_{Z_j})$이다. $h^0(\mathcal{O}_{Z_0})=1$이고 constant function이 있으므로 모두 $1$이다. 
:::

::: 예시 6
$C_1,\ldots,C_r$이 $\mathbb{P}^1$이고, $C_i$와 $C_{i+1}$이 한 점에서 transversal하게 만나며 그 밖의 교점이 없다고 하자. $C_i^2=-b_i$이고 모든 $b_i\geq2$이면, $m_i=1$로 하여 [보조정리 1](#lem1){: data-lid="bpbuw" }을 적용할 수 있으므로 intersection matrix는 negative definite이다. $D=C_1+\cdots+C_r$은 [정의 4](#def4){: data-lid="4r2pd" }의 조건을 만족하고 모든 계수가 $1$이므로 $Z=D$이다. 이 때 $\rchi(\mathcal{O}_Z)=r-(r-1)=1$이므로 $p_a(Z)=0$이고, 

$$-Z^2=\sum_ib_i-2(r-1)=2+\sum_i(b_i-2)$$

이다. 

이제 $\mathbb{P}^2$의 점 $p$와 $p$를 지나는 세 직선을 택하자. $p$를 blowup하고, 세 직선의 proper transform 위에서 exceptional curve에 속하지 않는 점을 각각 $2$, $3$, $7$개 blowup한다. $p$의 exceptional curve의 proper transform을 $C_0$, 세 직선의 proper transform을 $C_1,C_2,C_3$이라 하면

$$C_0^2=-1,\qquad C_1^2=-2,\qquad C_2^2=-3,\qquad C_3^2=-7$$

이고, $C_0$은 나머지 셋과 한 점씩에서 만나며 $C_1,C_2,C_3$은 서로 만나지 않는다. 

{% diagram Math/Algebraic_Surfaces/Contractions_of_Curves-1.svg width="22.55em" alt="예시 6의 dual graph. 괄호 안은 self-intersection, 그 앞은 Z의 계수" %}

$D=6C_0+3C_1+2C_2+C_3$은 $C_0,C_1,C_2$와의 intersection number가 $0$이고 $D\cdot C_3=6-7=-1$이므로, 다시 [보조정리 1](#lem1){: data-lid="0qr2h" }에 의하여 intersection matrix는 negative definite이다. [명제 5](#prop5){: data-lid="t9da2" }의 과정을 $C_0$에서 시작하면 $C_0+C_1+C_2+C_3$을 얻고, 이것과 $C_0$의 intersection number는 $-1+3=2$이다. 계속하면 $Z=D$에서 끝난다. $Z^2=-1$이고 $K_Y\cdot C_0=-1$, $K_Y\cdot C_1=0$, $K_Y\cdot C_2=1$, $K_Y\cdot C_3=5$이므로 $K_Y\cdot Z=-6+2+5=1$이고 $p_a(Z)=1$이다. 즉 모든 $C_i$가 $\mathbb{P}^1$이고 dual graph가 tree이더라도 $p_a(Z)$는 양수일 수 있다. 
:::

## Rational curve들의 contraction

한 curve를 contract하는 [§Castelnuovo의 contraction 정리, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm3){: data-lid="gqip5" }의 증명에서 $E\cong\mathbb{P}^1$이라는 가정은 degree가 $0$ 이상인 line bundle의 $H^1$이 소멸한다는 데에 쓰였다. 여러 curve를 contract하려면 $C_i$ 하나하나가 아니라 positive cycle 위의 line bundle에 대하여 같은 성질이 필요하다. 다음 보조정리에 의하면 이는 $p_a(Z)$ 하나로 판정된다. 

::: 보조정리 7
다음이 동치이다. 

1. 모든 positive cycle $D$에 대하여 $H^1(D,\mathcal{O}_D)=0$이다. 
2. 모든 positive cycle $D$에 대하여 $p_a(D)\leq0$이다. 
3. $p_a(Z)=0$이다. 

이 경우 모든 $C_i$는 $\mathbb{P}^1$이다. 또 positive cycle $D$와 $D$ 위의 line bundle $\mathcal{L}$에 대하여, $D$의 모든 component $C_i$에서 $\deg\mathcal{L}\vert_{C_i}\geq0$이면 $H^1(D,\mathcal{L})=0$이다. 만일 $D=Z$이면 이러한 $\mathcal{L}$은 globally generated이고, 특히 모든 $\deg\mathcal{L}\vert_{C_i}$가 $0$이면 $\mathcal{L}\cong\mathcal{O}_Z$이다. 
:::
::: 증명
1이 성립하면 $p_a(D)=1-h^0(\mathcal{O}_D)\leq0$이므로 2를 얻고, 2와 [명제 5](#prop5){: data-lid="xlwe8" }의 셋째 결과로부터 3을 얻는다. 

**3에서 1.** [명제 5](#prop5){: data-lid="58928" }의 $Z_0,Z_1,\ldots,Z_l=Z$를 생각하자. $H^0(\mathcal{O}_{Z_j})$는 constant function들로 이루어지므로 $H^0(\mathcal{O}_{Z_{j+1}})\rightarrow H^0(\mathcal{O}_{Z_j})$는 전사이고, (2)로부터

$$h^1(\mathcal{O}_Z)=h^1(\mathcal{O}_{C_{i_0}})+\sum_{j=0}^{l-1}h^1\bigl(C_{i_{j+1}},\mathcal{O}_Y(-Z_j)\vert_{C_{i_{j+1}}}\bigr)$$

이다. 좌변은 $p_a(Z)=0$이므로 우변의 모든 항이 $0$이다. $i_0$은 임의이므로 모든 $C_i$에 대하여 $p_a(C_i)=0$이고, 따라서 $C_i\cong\mathbb{P}^1$이다. $\mathbb{P}^1$ 위의 line bundle의 $H^1$이 $0$인 것은 degree가 $-1$ 이상인 것과 같으므로, 모든 $j$에 대하여

$$Z_j\cdot C_{i_{j+1}}=1\tag{3}$$

이다. 

$\mathcal{L}$을 모든 $C_i$에서 degree가 $0$ 이상인 $Z$ 위의 line bundle이라 하자. (2)에 $\mathcal{L}$을 tensor하면 (3)에 의하여 kernel은 $\mathbb{P}^1$ 위의 degree $-1$ 이상인 line bundle이다. 따라서 모든 $j$에 대하여

$$H^0(Z_{j+1},\mathcal{L}\vert_{Z_{j+1}})\rightarrow H^0(Z_j,\mathcal{L}\vert_{Z_j}),\qquad H^1(Z_{j+1},\mathcal{L}\vert_{Z_{j+1}})\rightarrow H^1(Z_j,\mathcal{L}\vert_{Z_j})$$

에서 앞의 것은 전사이고 뒤의 것은 단사이다. $H^1(C_{i_0},\mathcal{L}\vert_{C_{i_0}})=0$이므로 $H^1(Z,\mathcal{L})=0$이다. 또 $H^0(Z,\mathcal{L})\rightarrow H^0(C_{i_0},\mathcal{L}\vert_{C_{i_0}})$은 전사이고 $\mathcal{L}\vert_{C_{i_0}}$은 globally generated이다. $i_0$이 임의이므로 $\mathcal{L}$은 globally generated이다. 모든 degree가 $0$이면, $C_{i_0}$에서 $0$이 아닌 $\mathcal{L}$의 section $s$를 택하자. Degree가 $0$이므로 $s$는 $C_{i_0}$에서 소멸하지 않고, $C_{i_0}$과 만나는 $C_i$에서도 $0$이 아니므로 소멸하지 않는다. $\bigcup C_i$가 connected이므로 $s$는 $Z$의 어떤 점에서도 소멸하지 않고, $\mathcal{L}\cong\mathcal{O}_Z$이다. 

$n\geq1$에 대하여 $\mathcal{O}_Y(-nZ)$의 $C_i$에서의 degree는 $-nZ\cdot C_i\geq0$이므로, 방금 보인 것과 exact sequence

$$0\rightarrow\mathcal{O}_Y(-nZ)\vert_Z\rightarrow\mathcal{O}_{(n+1)Z}\rightarrow\mathcal{O}_{nZ}\rightarrow0$$

으로부터 모든 $n$에 대하여 $H^1(\mathcal{O}_{nZ})=0$이다. 임의의 positive cycle $D$는 충분히 큰 $n$에 대하여 $D\leq nZ$이고, $\mathcal{O}_{nZ}\rightarrow\mathcal{O}_D$는 전사이다. $nZ$는 $1$차원이므로 $H^1(\mathcal{O}_{nZ})\rightarrow H^1(\mathcal{O}_D)$ 또한 전사이고 $H^1(\mathcal{O}_D)=0$이다. 

**일반적인 $D$ 위의 line bundle.** $D=\sum d_iC_i$라 하고 $\sum d_i$에 대한 귀납법을 쓴다. $D=C_i$이면 $C_i\cong\mathbb{P}^1$이므로 분명하다. 2에 의하여 $(K_Y+D)\cdot D=2p_a(D)-2<0$이므로, $D$의 component $C_i$로서 $(K_Y+D)\cdot C_i\leq-1$인 것이 존재한다. Exact sequence

$$0\rightarrow\mathcal{L}\otimes\mathcal{O}_Y(-(D-C_i))\vert_{C_i}\rightarrow\mathcal{L}\rightarrow\mathcal{L}\vert_{D-C_i}\rightarrow0$$

에서 왼쪽 항의 degree는 $C_i^2=-2-K_Y\cdot C_i$에 의하여

$$\deg\mathcal{L}\vert_{C_i}-D\cdot C_i+C_i^2\geq-(K_Y+D)\cdot C_i-2\geq-1$$

이다. 따라서 왼쪽 항의 $H^1$은 $0$이고, 귀납법의 가정에 의하여 $H^1(D,\mathcal{L})=0$이다. 
:::

[명제 5](#prop5){: data-lid="w6g5q" }의 과정에서 (3)이 성립하고 모든 $C_i$가 $\mathbb{P}^1$이면 거꾸로 $h^1(\mathcal{O}_Z)=0$이므로, $Z$를 다 계산하기 전이라도 $Z_j\cdot C_i\geq2$가 나타나면 $p_a(Z)>0$임을 알 수 있다. [예시 6](#ex6){: data-lid="ka8j2" }의 둘째 경우에 실제로 그러하였다. 

::: 정리 8 (Artin)
$Y$를 projective surface라 하고, $C\subset Y$를 reduced curve, $C^{(1)},\ldots,C^{(k)}$를 그 connected component들이라 하자. 각각의 $C^{(l)}$에 대하여 그 component들의 intersection matrix가 negative definite이고 fundamental cycle $Z^{(l)}$이 $p_a(Z^{(l)})=0$을 만족한다고 하자. 그럼 normal projective surface $X$와 birational morphism $f:Y\rightarrow X$가 존재하여 다음이 성립한다. 

1. $f$는 $C^{(1)},\ldots,C^{(k)}$를 서로 다른 점 $x_1,\ldots,x_k$로 보내고, 집합으로서 $f^{-1}(x_l)=C^{(l)}$이며, isomorphism $Y\setminus C\cong X\setminus\{x_1,\ldots,x_k\}$를 유도한다. 또 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이다. 
2. $Y$ 위의 line bundle $\mathcal{M}$이 $C$의 모든 component $C_i$에서 $\deg\mathcal{M}\vert_{C_i}\geq0$을 만족하면 $R^1f_\ast\mathcal{M}=0$이다. 모든 $\deg\mathcal{M}\vert_{C_i}$가 $0$이면 $f_\ast\mathcal{M}$은 line bundle이고 $\mathcal{M}\cong f^\ast f_\ast\mathcal{M}$이다. 
3. $x=x_l$, $Z=Z^{(l)}$이라 하고 $\mathfrak{m}$을 $\mathcal{O}_{X,x}$의 maximal ideal이라 하자. 모든 $n\geq0$에 대하여 $\mathfrak{m}^n=(f_\ast\mathcal{O}_Y(-nZ))_x$이고

    $$\dim_\mathbb{K}\mathfrak{m}^n/\mathfrak{m}^{n+1}=1-nZ^2$$

    이다. 또 $C^{(l)}$의 근방에서 $\mathfrak{m}^n\cdot\mathcal{O}_Y=\mathcal{O}_Y(-nZ)$이다. 
:::
::: 증명
서로 다른 $C^{(l)}$들은 만나지 않으므로, 각각의 cycle에 대한 [보조정리 7](#lem7){: data-lid="ug79g" }의 결과는 $C$의 component들의 일차결합에 대해서도 성립한다. $Z=\sum_lZ^{(l)}$이라 하자. 

**Linear system의 구성.** 충분히 많이 배수를 취하여, very ample divisor $H$로서 모든 $j\geq1$에 대하여 $H^1(Y,\mathcal{O}_Y(jH))=0$인 것을 택하자 ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 10](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm10){: data-lid="u0f7o" }). Intersection matrix가 가역이므로 모든 $i$에 대하여 $A\cdot C_i=-H\cdot C_i<0$인 유리수 계수의 일차결합 $A=\sum a_iC_i$가 유일하게 존재하고, [보조정리 1](#lem1){: data-lid="sxbiw" }에 의하여 모든 $a_i$는 양수이다. $H$를 배수로 바꾸어 $a_i$들이 정수라 하자. $A$는 [정의 4](#def4){: data-lid="rie1s" }의 조건을 만족하므로 $A\geq Z$이다. $H'=H+A$라 하면 모든 $i$에 대하여 $H'\cdot C_i=0$이다. 

2의 첫째 조건을 만족하는 $\mathcal{M}$에 대하여, 충분히 큰 모든 $j$에서

$$H^1(Y,\mathcal{M}(jH'))=0\tag{4}$$

임을 보이자. Exact sequence

$$0\rightarrow\mathcal{M}(jH)\rightarrow\mathcal{M}(jH')\rightarrow\mathcal{M}(jH')\vert_{jA}\rightarrow0$$

에서 오른쪽 항의 $C_i$에서의 degree는 $\deg\mathcal{M}\vert_{C_i}\geq0$이므로 [보조정리 7](#lem7){: data-lid="e664o" }에 의하여 $H^1$이 $0$이고, 왼쪽 항의 $H^1$은 $j$가 충분히 크면 $0$이다. 같은 방법으로 $H^1(Y,\mathcal{O}_Y(H'-Z))=0$이다. $H'-Z=H+(A-Z)$이고, $A\neq Z$이면 $\mathcal{O}_Y(H'-Z)$의 cycle $A-Z$로의 restriction의 degree는 $-Z\cdot C_i\geq0$이기 때문이다. 

$\mathcal{O}_Y(H')\vert_Z$는 모든 $C_i$에서 degree가 $0$이므로 [보조정리 7](#lem7){: data-lid="7822o" }에 의하여 trivial이고, 방금 보인 것에 의하여

$$H^0(Y,\mathcal{O}_Y(H'))\rightarrow H^0(Z,\mathcal{O}_Z)$$

는 전사이다. 따라서 $\lvert H'\rvert$는 $C$ 위에 base point를 갖지 않는다. $A$를 정의하는 section $s_A$와 $s\in H^0(Y,\mathcal{O}_Y(H))$의 곱 $ss_A$들은 $Y\setminus C$에 공통의 zero를 갖지 않고, $Y\setminus C$에서 $\lvert H\rvert$가 정의하는 embedding을 준다. 그러므로 $\lvert H'\rvert$는 morphism $\varphi:Y\rightarrow\mathbb{P}^N$을 정의한다. $\varphi$는 각각의 $C^{(l)}$을 한 점으로 보낸다. $ss_A$들은 $C$에서 모두 소멸하고 $Y\setminus C$의 각 점에서는 그 중 소멸하지 않는 것이 있으므로 $\varphi^{-1}(\varphi(C))=C$이고, $\varphi$의 restriction $Y\setminus C\rightarrow\mathbb{P}^N\setminus\varphi(C)$는 closed embedding이다. 

**$X$의 구성.** 이 상황은 [§Castelnuovo의 contraction 정리, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm3){: data-lid="pvxcv" }의 증명에서 $E$를 $C$로 바꾼 것이다. 그 증명과 같이 $X=\rSpec_{\mathbb{P}^N}(\varphi_\ast\mathcal{O}_Y)$라 하면 $\varphi$는 $f:Y\rightarrow X$와 finite morphism $\psi:X\rightarrow\mathbb{P}^N$의 합성이고, $X$는 normal projective surface이며 $f_\ast\mathcal{O}_Y=\mathcal{O}_X$이다. $f$는 $Y\setminus C\cong X\setminus f(C)$를 유도하고, $f(C)$는 유한집합이다. $X$가 normal이므로 $f$의 fiber는 connected이고, 따라서 서로 다른 $C^{(l)}$은 서로 다른 점으로 간다. $\mathcal{A}=\psi^\ast\mathcal{O}(1)$은 ample이고 $f^\ast\mathcal{A}\cong\mathcal{O}_Y(H')$이다. 

**2의 증명.** $\mathcal{R}=R^1f_\ast\mathcal{M}$의 support는 유한집합이다. 충분히 큰 $j$에 대하여 Leray spectral sequence로부터 exact sequence

$$H^1(Y,\mathcal{M}(jH'))\rightarrow H^0(X,\mathcal{R}\otimes\mathcal{A}^{\otimes j})\rightarrow H^2(X,f_\ast\mathcal{M}\otimes\mathcal{A}^{\otimes j})$$

를 얻고, 왼쪽 항은 (4)에 의하여, 오른쪽 항은 $\mathcal{A}$가 ample이므로 $0$이다. 따라서 $\mathcal{R}=0$이다. 이제 모든 $\deg\mathcal{M}\vert_{C_i}$가 $0$이라 하자. $\mathcal{M}(-Z)$의 $C_i$에서의 degree는 $-Z\cdot C_i\geq0$이므로 $R^1f_\ast(\mathcal{M}(-Z))=0$이고

$$f_\ast\mathcal{M}\rightarrow H^0(Z,\mathcal{M}\vert_Z)\cong H^0(Z,\mathcal{O}_Z)$$

는 전사이다. 그러므로 각각의 $x_l$의 열린근방 $V$와, $C^{(l)}$의 어떤 점에서도 소멸하지 않는 $\mathcal{M}$의 $f^{-1}(V)$ 위의 section이 존재한다. $f$가 closed map이므로 $V$를 줄여 이 section이 $f^{-1}(V)$에서 소멸하지 않는다고 할 수 있고, 그럼 $\mathcal{M}\vert_{f^{-1}(V)}\cong\mathcal{O}_{f^{-1}(V)}$이다. 이로부터 원하는 결과를 얻는다. 

**3의 증명.** $x=x_l$의 근방에서 생각하고 $Z=Z^{(l)}$로 적자. $I_n=(f_\ast\mathcal{O}_Y(-nZ))_x$라 하면 $I_0=\mathcal{O}_{X,x}$이다. $h\in\mathfrak{m}$이 $0$이 아니면 [정리 2](#thm2){: data-lid="trrf9" }의 증명에서와 같이 $\divisor(f^\ast h)$의 $C^{(l)}$에 놓인 부분 $M$은 모든 $C_i\subseteq C^{(l)}$에 대하여 $M\cdot C_i\leq0$을 만족하므로 $M\geq Z$이다. 따라서 $\mathfrak{m}=I_1$이고, 일반적으로 $\mathfrak{m}^n\subseteq I_n$이다. 

$\mathcal{L}=\mathcal{O}_Y(-Z)$라 하자. 2에 의하여 $R^1f_\ast\mathcal{O}_Y(-2Z)=0$이므로 $I_1\rightarrow H^0(Z,\mathcal{L}\vert_Z)$는 전사이고, [보조정리 7](#lem7){: data-lid="hsuuf" }에 의하여 $\mathcal{L}\vert_Z$는 globally generated이다. $\mathbb{K}$가 무한하므로 어떤 $C_i$에서도 항등적으로 $0$이 아닌 section을 택하고, 다시 그 유한개의 zero에서 소멸하지 않는 section을 택할 수 있다. 이들을 lift하여 얻은 $u,v\in\mathfrak{m}$은 $C^{(l)}$의 근방에서 $\mathcal{L}$을 생성한다. 전사 $(u,v):\mathcal{O}_Y^{\oplus2}\rightarrow\mathcal{L}$의 kernel은 $\mathcal{L}^{-1}$이므로, 여기에 $\mathcal{L}^{\otimes n}$을 tensor하면 $n\geq1$에 대하여 $C^{(l)}$의 근방에서 exact sequence

$$0\rightarrow\mathcal{O}_Y(-(n-1)Z)\rightarrow\mathcal{O}_Y(-nZ)^{\oplus2}\xrightarrow{(u,v)}\mathcal{O}_Y(-(n+1)Z)\rightarrow0$$

을 얻는다. 2에 의하여 왼쪽 항의 $R^1f_\ast$가 $0$이므로 $I_{n+1}=uI_n+vI_n\subseteq\mathfrak{m}I_n$이고, 귀납적으로 $I_n=\mathfrak{m}^n$이다. $u,v$가 $\mathcal{L}$을 생성하므로 $\mathfrak{m}^n\cdot\mathcal{O}_Y=\mathcal{O}_Y(-nZ)$이다. 끝으로 $R^1f_\ast\mathcal{O}_Y(-(n+1)Z)=0$이므로

$$\mathfrak{m}^n/\mathfrak{m}^{n+1}\cong H^0(Z,\mathcal{O}_Y(-nZ)\vert_Z)$$

이고, 우변의 $H^1$은 $0$이므로 그 차원은 $\rchi(\mathcal{O}_Y(-nZ)\vert_Z)=\rchi(\mathcal{O}_Z)-nZ\cdot Z=1-nZ^2$이다. 
:::

[§Castelnuovo의 contraction 정리, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm3){: data-lid="0072e" }은 $C$가 하나의 $(-m)$-curve $E$인 경우이고, 이 때 $Z=E$이고 $Z^2=-m$이다. 일반적으로 셋째 결과의 $\mathfrak{m}\cdot\mathcal{O}_Y=\mathcal{O}_Y(-Z)$에 의하여 $x$ 위의 scheme-theoretic fiber는 closed subscheme $Z$이고, 이것이 reduced curve $C^{(l)}$과 같은 것은 $Z$의 모든 계수가 $1$일 때이다. 특히 하나의 $(-m)$-curve $E$의 contraction에서는 $E$가 곧 scheme-theoretic fiber이다. 

## Rational singularity

[정리 8](#thm8){: data-lid="ywnb9" }로 얻어지는 singularity는 contraction을 언급하지 않고도 특징지을 수 있다. 

::: 정의 9
$X$를 normal surface, $x\in X$라 하고 $f:Y\rightarrow X$를 resolution이라 하자. $(R^1f_\ast\mathcal{O}_Y)_x=0$이면 $x$를 $X$의 *rational singularity*라 부른다. 
:::

이 조건은 $f$의 선택에 의존하지 않는다. $X$의 projective closure의 normalization을 $\overline{X}$라 하면, 두 resolution은 $\overline{X}$로의 morphism을 갖는 두 projective surface $\overline{Y}_1,\overline{Y}_2$로 확장된다. [§Rational map의 해소, ⁋정리 9](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm9){: data-lid="mmbr4" }에 의하여 점의 blowup들의 합성 $g_i:Y'\rightarrow\overline{Y}_i$가 존재하고, 두 합성 $Y'\rightarrow\overline{X}$는 dense open subset에서 일치하므로 같다. [§Blowup과 교차수, ⁋보조정리 2](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#lem2){: data-lid="5j8fb" }에 의하여 점의 blowup $\pi$는 $\pi_\ast\mathcal{O}=\mathcal{O}$이고 $R^1\pi_\ast\mathcal{O}=0$이므로, $\overline{Y}_1$과 $\overline{Y}_2$에서 계산한 $R^1$은 모두 $Y'$에서 계산한 것과 같다. 특히 smooth point는 rational singularity이다. 

::: 정리 10 (Artin)
$X$를 normal surface, $f:Y\rightarrow X$를 resolution이라 하고, $f^{-1}(x)$가 한 점이 아니라 하자. $Z$를 $f^{-1}(x)$의 component $C_1,\ldots,C_r$의 fundamental cycle이라 하면, $x$가 rational singularity인 것은 $p_a(Z)=0$인 것과 동치이다. 이 경우 다음이 성립한다. 

1. $Y$ 위의 line bundle $\mathcal{M}$이 모든 $i$에 대하여 $\deg\mathcal{M}\vert_{C_i}\geq0$을 만족하면 $(R^1f_\ast\mathcal{M})_x=0$이다. 모든 $\deg\mathcal{M}\vert_{C_i}$가 $0$이면 $\mathcal{M}$은 $f^{-1}(x)$의 어떤 근방에서 trivial이다. 
2. 모든 $n\geq0$에 대하여 $\mathfrak{m}_x^n=(f_\ast\mathcal{O}_Y(-nZ))_x$이다. $\mathcal{O}_{X,x}$의 multiplicity는 $-Z^2$이고, embedding dimension은 $\dim\mathfrak{m}_x/\mathfrak{m}_x^2=1-Z^2$이다. 
3. $X$가 $x$에서 smooth한 것은 $Z^2=-1$인 것과 동치이다. 
:::
::: 증명
$x$가 rational singularity라 하자. $f$가 projective이므로 $f^{-1}(x)$의 근방에서 $Y$를 $V\times\mathbb{P}^N$의 closed subscheme으로 볼 수 있다. $f^{-1}(x)$가 $1$차원이므로 이와의 교집합이 서로 만나지 않는 두 hyperplane이 존재하고, $f$가 closed map이므로 affine open neighborhood $V$를 줄이면 $f^{-1}(V)$는 이 두 hyperplane의 여집합인 두 affine open subset으로 덮인다. 따라서 $f^{-1}(V)$ 위의 coherent sheaf의 $H^2$는 $0$이다 ([\[스킴\] §스킴의 층 코호몰로지, ⁋따름정리 5](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#cor5){: data-lid="dscoh" }). 또 $V$를 줄여 $H^1(f^{-1}(V),\mathcal{O}_Y)=0$이라 할 수 있다. 임의의 positive cycle $D$에 대하여 $\mathcal{O}_Y\rightarrow\mathcal{O}_D$는 전사이므로 $H^1(D,\mathcal{O}_D)=0$이고, [보조정리 7](#lem7){: data-lid="pvddp" }에 의하여 $p_a(Z)=0$이다. 

거꾸로 $p_a(Z)=0$이라 하자. $f$가 closed map이므로 $f^{-1}(x)$의 임의의 열린근방은 어떤 $f^{-1}(V)$를 포함하고, 따라서

$$\mathcal{O}_{X,x}=\varinjlim_U\mathcal{O}_Y(U),\qquad (R^1f_\ast\mathcal{M})_x=\varinjlim_UH^1(U,\mathcal{M})\tag{5}$$

이다. 여기서 $U$는 $Y$에서 $f^{-1}(x)$의 열린근방들이다. 우변은 $Y$와 $f^{-1}(x)$에 의해서만 결정된다. $Y$를 open subset으로 포함하는 projective surface $\overline{Y}$에 [정리 8](#thm8){: data-lid="wapku" }을 적용하여 $f^{-1}(x)$의 contraction $\bar{f}:\overline{Y}\rightarrow\overline{X}$를 얻으면, (5)에 의하여 $x$에서의 stalk들은 $\bar{f}$에 대하여 계산한 것과 같다. $Y$ 위의 line bundle은 divisor의 closure를 취하여 $\overline{Y}$로 확장되므로, $x$가 rational singularity라는 것과 1은 [정리 8](#thm8){: data-lid="hpbt5" }의 둘째 결과에서, 2의 첫째 식은 셋째 결과에서 나온다. 또 $n$이 커질 때

$$\dim\mathcal{O}_{X,x}/\mathfrak{m}_x^n=\sum_{k=0}^{n-1}(1-kZ^2)=n-\frac{n(n-1)}{2}Z^2$$

이므로 [\[가환대수학\] §힐베르트-사무엘 함수, ⁋정의 15](/ko/math/commutative_algebra/hilbert-samuel_function#def15){: data-lid="tg27t" }에 의하여 multiplicity는 $-Z^2$이다. $\mathcal{O}_{X,x}$는 $2$차원이므로 3은 $1-Z^2=2$라는 조건이다. 
:::

[예시 6](#ex6){: data-lid="7rr1g" }의 첫째 경우와 같이 self-intersection이 $-b_i\leq-2$인 $\mathbb{P}^1$들의 chain을 contract하면 multiplicity가 $2+\sum(b_i-2)$인 rational singularity를 얻는다. 가령 모든 $b_i$가 $2$이면 curve의 개수와 관계없이 multiplicity는 $2$이고 embedding dimension은 $3$이다. 반면 [예시 6](#ex6){: data-lid="ymkw1" }의 둘째 경우와 같이 $p_a(Z)=1$이고 $Z^2=-1$인 curve들이 normal surface의 한 점으로 contract되면, 그 점은 rational singularity가 아니다. Smooth point는 rational singularity이므로 이 점은 $Z^2=-1$임에도 smooth point가 아니며, 셋째 결과에서 $x$가 rational singularity라는 가정은 뺄 수 없다. 

## Projective가 아닌 contraction

$\mathbb{K}=\mathbb{C}$라 하자. $p_a(Z)>0$이면 [정리 3](#thm3){: data-lid="vw1uw" }의 $X$가 projective인지는 $C$의 근방의 모양만으로 알 수 없고, $Y$ 전체에서 $C$와 만나지 않는 curve가 충분히 많은지에 달려 있다. 이를 정확히 적기 위해 다음의 보조정리를 쓴다. 이는 임의의 $\mathbb{K}$에서 성립한다. 

::: 보조정리 11 (Zariski)
$X$를 normal projective surface, $G$를 $X$ 위의 effective Cartier divisor라 하고, $G$의 모든 component $\Gamma$에 대하여 $G\cdot\Gamma=\deg\mathcal{O}_X(G)\vert_\Gamma>0$이라 하자. 그럼 충분히 큰 $n$에 대하여 $\mathcal{O}_X(nG)$는 globally generated이다. 만일 $X$의 모든 irreducible curve $\Gamma$에 대하여 $G\cdot\Gamma>0$이면 $\mathcal{O}_X(G)$는 ample이다. 
:::
::: 증명
$G=0$이면 분명하므로 $G\neq0$이라 하자. Projective curve 위의 line bundle이 모든 component에서 양의 degree를 가지면 ample이므로, $\mathcal{O}_X(G)\vert_G$는 ample이다. 따라서 충분히 큰 모든 $n$에 대하여 $H^1(G,\mathcal{O}_X(nG)\vert_G)=0$이고 $\mathcal{O}_X(nG)\vert_G$는 globally generated이다. Exact sequence

$$0\rightarrow\mathcal{O}_X((n-1)G)\rightarrow\mathcal{O}_X(nG)\rightarrow\mathcal{O}_X(nG)\vert_G\rightarrow0$$

으로부터 $H^1(X,\mathcal{O}_X((n-1)G))\rightarrow H^1(X,\mathcal{O}_X(nG))$는 충분히 큰 모든 $n$에 대하여 전사이다. 이들은 유한차원이므로 $n$이 더 커지면 이 map은 isomorphism이고, 그럼 $H^0(X,\mathcal{O}_X(nG))\rightarrow H^0(G,\mathcal{O}_X(nG)\vert_G)$는 전사이다. 따라서 $\mathcal{O}_X(nG)$는 $G$의 모든 점에서 global section으로 생성되고, $G$의 바깥에서는 $G$를 정의하는 section의 $n$제곱이 소멸하지 않는다. 

둘째 가정이 성립하면 $\mathcal{O}_X(nG)$가 정의하는 morphism $\psi:X\rightarrow\mathbb{P}^N$은 어떤 curve도 contract하지 않으므로 finite이다. $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여 $H^i(X,\mathcal{F}\otimes\psi^\ast\mathcal{O}(j))=H^i(\mathbb{P}^N,\psi_\ast\mathcal{F}(j))$이므로, [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 13](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm13){: data-lid="w11h7" }에 의하여 $\mathcal{O}_X(nG)$는 ample이고 $\mathcal{O}_X(G)$도 ample이다. 
:::

$X$가 smooth이면 둘째 결과는 [§Curve의 cone과 ample cone, ⁋정리 3](/ko/math/algebraic_surfaces/cone_of_curves#thm3){: data-lid="fuo3u" }에 포함된다. 그러나 이를 curve들을 contract하여 얻은 singular surface에도 적용할 것이므로 normal projective surface에 대하여 적었다. 

::: 명제 12
$Y$를 $\mathbb{C}$ 위의 projective surface, $C\subset Y$를 intersection matrix가 negative definite인 connected reduced curve라 하고, $f:Y\rightarrow X$를 [정리 3](#thm3){: data-lid="kik2g" }의 contraction이라 하자. 그럼 $X$가 projective인 것은, curve $G\subset Y$로서 $G\cap C=\emptyset$이고 $C$에 포함되지 않는 모든 irreducible curve $\Gamma$에 대하여 $G\cdot\Gamma>0$인 것이 존재하는 것과 동치이다. 
:::
::: 증명
$X\subseteq\mathbb{P}^N$이라 하자. $f(C)=x$를 지나지 않는 hyperplane $L$에 대하여 $G=f^\ast L$은 $C$와 만나지 않고, [\[복소기하학\] §Kodaira 매장정리, ⁋정리 12](/ko/math/complex_geometry/kodaira_embedding_theorem#thm12){: data-lid="80x6r" }에 의하여 algebraic curve이다. $\Gamma\not\subseteq C$이면 $f(\Gamma)$는 curve이므로 $G\cdot\Gamma=\deg f^\ast\mathcal{O}(1)\vert_\Gamma>0$이다. 

거꾸로 이러한 $G$가 존재한다고 하자. $G$의 component는 $C$에 포함되지 않으므로 [보조정리 11](#lem11){: data-lid="nuqxt" }에 의하여 어떤 $n$에 대하여 $\lvert nG\rvert$는 base point를 갖지 않고, morphism $\varphi:Y\rightarrow\mathbb{P}^N$을 정의한다. $\varphi$가 contract하는 irreducible curve는 $G\cdot\Gamma=0$인 것, 곧 $C$의 component들이다. $X'=\rSpec_{\mathbb{P}^N}(\varphi_\ast\mathcal{O}_Y)$라 하면 $X'$은 $\mathbb{P}^N$ 위에서 finite이므로 projective이고 normal이며, 유도된 morphism $f':Y\rightarrow X'$은 $f'_\ast\mathcal{O}_Y=\mathcal{O}_{X'}$을 만족하고 connected fiber를 갖는다. $C$는 connected이므로 한 점으로 가고, 그 fiber는 $C$이며, 그 밖의 fiber는 모두 한 점이다. 따라서 $f'$은 $Y\setminus C$에서 자신의 image로의 isomorphism이고, $C$의 contraction이다. Contraction의 유일성에 의하여 $X\cong X'$이다. 
:::

이로부터 같은 intersection number를 갖는 두 curve의 contraction 가운데 하나는 projective이고 다른 하나는 그렇지 않은 예를 만들 수 있다. 

::: 예시 13
$\mathbb{K}=\mathbb{C}$, $D\subset\mathbb{P}^2$를 smooth cubic이라 하고, $D$ 위의 서로 다른 점 $p_1,\ldots,p_r$을 blowup하여 $\pi:Y\rightarrow\mathbb{P}^2$를 얻자. $H$를 직선의 pullback, $E_i$를 $p_i$의 exceptional curve라 하면 $D$의 proper transform $C\sim3H-\sum E_i$는 $D$와 isomorphic한 genus $1$의 curve이고

$$C^2=9-r$$

이다. $r\geq10$이면 $C^2<0$이므로 [정리 3](#thm3){: data-lid="0v6ol" }에 의하여 contraction $f:Y\rightarrow X$가 존재한다. 

**일반적인 점.** $D$의 flex $o$를 원점으로 하는 group structure를 생각하면 $\mathcal{O}_D(1)\cong\mathcal{O}_D(3o)$이다. 따라서 정수 $d,m_1,\ldots,m_r$에 대하여 $\mathcal{O}_D(d)\cong\mathcal{O}_D(\sum m_ip_i)$인 것은

$$3d=\sum_im_i,\qquad\sum_im_ip_i=0\in D$$

인 것과 동치이다. $m=(m_1,\ldots,m_r)\neq0$이면 $\sum m_ip_i=0$을 만족하는 $(p_1,\ldots,p_r)$들은 $D^r$의 proper closed subset을 이룬다. 이러한 $m$은 countably many이므로, 이 closed subset들 모두의 바깥에서 $(p_1,\ldots,p_r)$을 택할 수 있다. 그럼 위의 isomorphism은 $d=m_1=\cdots=m_r=0$일 때에만 성립한다. 

이 때 $C$와 만나지 않는 curve $G\subset Y$가 존재한다고 하자. $G\sim dH-\sum m_iE_i$라 하면 $\mathcal{O}_Y(G)\vert_C$는 trivial이고, 이를 $D$ 위의 line bundle로 보면 $\mathcal{O}_D(d)\otimes\mathcal{O}_D(-\sum m_ip_i)\cong\mathcal{O}_D$이다. 따라서 $d=m_i=0$이고 $G\sim0$인데, $G$는 $0$이 아닌 effective divisor이므로 이는 모순이다. 즉 $C$와 만나지 않는 curve는 하나도 없고, [명제 12](#prop12){: data-lid="o5ujr" }에 의하여 $X$는 projective가 아니다. 

더 나아가 $X$는 어떤 scheme의 analytification도 아니다. $X$가 그러하다고 하고 $x=f(C)$의 affine open neighborhood $V$를 택하자. $X\setminus V$가 유한집합이면 $X$가 normal이므로 $\mathcal{O}_X(V)=\mathcal{O}_X(X)=\mathbb{C}$가 되어, $V$가 $2$차원 affine scheme이라는 것에 모순이다. 따라서 $X\setminus V$는 $x$를 지나지 않는 curve를 포함하고, 그 preimage는 $C$와 만나지 않는 $Y$의 curve이다. 이는 방금 보인 것에 모순이다. 

**특수한 점.** 이번에는 $r=12$이고 $p_1,\ldots,p_{12}$가 $D=\{c=0\}$과 어떤 quartic $\{q=0\}$의 서로 다른 $12$개의 교점이라 하자. $C^2=-3$이다. $\mathcal{O}_D(4)\cong\mathcal{O}_D(\sum p_i)$이므로 위의 논증은 성립하지 않으며, 실제로 $\x c,\y c,\z c,q$는 $\lvert4H-\sum E_i\rvert$에 속하는 section들이다. 이들은 $p_i$에서만 동시에 소멸하고 $c,q$는 $p_i$에서 local parameter를 이루므로, $Y$ 위에서 base point 없는 linear system을 이루고 morphism

$$f:Y\rightarrow\mathbb{P}^3,\qquad[\x:\y:\z]\mapsto[\x c:\y c:\z c:q]$$

를 정의한다. 네 좌표를 $[\x:\y:\z:\w]$로 적으면 $c(\x c,\y c,\z c)=c^4$이고 $q(\x c,\y c,\z c)=c^4q$이므로, 그 image는 quartic surface

$$X=\{\w c(\x,\y,\z)=q(\x,\y,\z)\}$$

에 포함된다. $X$는 $c$와 $q$가 공통인자를 갖지 않으므로 irreducible이고, $x=[0:0:0:1]$에서의 projection이 $f$의 rational inverse를 주므로 $f:Y\rightarrow X$는 birational이다. $x$ 이외의 점에서 $X$가 singular이면 $c=q=0$이고 $\w\nabla c=\nabla q$이어야 하는데, 이는 두 curve가 $p_i$에서 transversal하게 만난다는 것에 모순이다. 따라서 $X$의 singular point는 $x$뿐이고, $X$는 isolated singularity를 갖는 hypersurface이므로 normal이다. $4H-\sum E_i\sim H+C$이고, $C$가 아닌 irreducible curve $\Gamma$에 대하여 $(H+C)\cdot\Gamma=0$이면 $H\cdot\Gamma=0$이므로 $\Gamma$는 어떤 $E_i$인데 $C\cdot E_i=1$이므로 모순이다. 한편 $(H+C)\cdot C=3-3=0$이다. 그러므로 $f$는 정확히 $C$를 한 점 $x$로 contract하고, $X$는 projective이다. $x$에서 $X$의 방정식은 $c-q=0$이므로 multiplicity는 $3=-C^2$이고, tangent cone은 $D$ 위의 cone $\{c=0\}$이다. 
:::

$r=12$일 때 두 경우의 $C$는 모두 $C^2=-3$인 genus $1$의 curve이므로, contraction이 projective인지는 intersection matrix와 $C_i$들의 genus로 결정되지 않는다. [정리 8](#thm8){: data-lid="yy8g2" }에 의하면 이러한 현상은 $p_a(Z)>0$일 때에만 일어난다. 또 이 예시에서 점들을 일반적으로 택하는 데에는 $\Pic(D)$의 degree $0$인 부분이 torsion group이 아니라는 것이 쓰였다. 유한체의 algebraic closure 위에서는 이것이 torsion group이므로 위와 같은 $p_1,\ldots,p_r$이 존재하지 않는다. 

---

**참고문헌**

**[Art]** M. Artin, On isolated rational singularities of surfaces, *American Journal of Mathematics* 88 (1966), 129–136.  
**[Bad]** L. Bădescu, *Algebraic surfaces*, Universitext, Springer, 2001.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Mum]** D. Mumford, The topology of normal singularities of an algebraic surface and a criterion for simplicity, *Publications Mathématiques de l'IHÉS* 9 (1961), 5–22.
