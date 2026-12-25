---
title: "Intersection multiplicity"
description: "교차의 차원이 기대한 값과 같은 component의 intersection multiplicity를 정의하고, Samuel multiplicity, Cohen–Macaulay일 때의 length, Koszul homology와의 관계를 증명한다. 이로부터 Serre의 Tor 공식을 얻고, multiplicity가 1인 교차를 local ring으로 판정한다."
excerpt: "Samuel multiplicity와 length, Serre의 Tor 공식, multiplicity가 1일 조건"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/intersection_multiplicities
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 16

published: false
---

Regular embedding $X\hookrightarrow Y$와 $V\rightarrow Y$의 intersection product는 distinguished variety들의 기여로 나누어지고, 이들 가운데 차원이 기대한 값과 같은 component $Z$의 기여는 $[Z]$의 정수배이다. 이 정수는 local ring $\mathcal{O}_{V,Z}$와 $X$가 정의하는 ideal만으로 결정된다. 교차 $W=X\cap V$의 scheme 구조가 주는 length가 그 첫 번째 후보이지만, 이 둘은 일반적으로 다르다. 이번 글에서는 이 차이를 Koszul homology와 $\Tor$로 나타내고, 이 정수가 $1$이 되는 조건을 구한다. 

## Proper component의 중복도

Codimension $d$의 regular embedding $i:X\rightarrow Y$와 pure dimension $k$인 scheme $V$, morphism $\varphi:V\rightarrow Y$에 대하여 $W=\varphi^{-1}(X)$라 하자. [§Regular embedding의 intersection product, ⁋명제 5](/ko/math/intersection_theory/intersection_products#prop5){: data-lid="7v89r" }에 의하여 $W$의 모든 irreducible component의 차원은 $k-d$ 이상이고, 차원이 $k-d$인 component $Z$의 기여는 $(e_WV)_Z[Z]$이다. 

::: 정의 1
위의 상황에서 $\dim Z=k-d$인 $W$의 irreducible component $Z$를 $X$와 $V$의 교차의 *proper component*라 부른다. 이 때 $X\cdot V$에 대한 $Z$의 기여에서의 $[Z]$의 계수를 $Z$에서의 $X$와 $V$의 *intersection multiplicity<sub>교차 중복도</sub>*라 부르고 $i_Z(X,V)$로 적는다. 
:::

$i_Z(X,V)$는 $Z$의 generic point의 근방에서 결정된다. 이제 $Z$의 generic point를 $\zeta$라 하고 

$$A=\mathcal{O}_{V,Z},\qquad B=\mathcal{O}_{Y,\varphi(\zeta)}$$

라 하자. $V$가 pure dimension $k$이므로 $A$는 $d$차원 Noetherian local ring이다. ([\[가환대수학\] §뇌터 정규화, ⁋정리 4](/ko/math/commutative_algebra/noether_normalization#thm4){: data-lid="j3zc7" }) $B$에서 $X$의 ideal은 regular sequence $b_1,\ldots,b_d$로 생성된다. 이들의 $A$에서의 image를 $a_1,\ldots,a_d$라 하고 $\mathfrak{a}=(a_1,\ldots,a_d)$라 하면 $A/\mathfrak{a}=\mathcal{O}_{W,Z}$이고, $Z$가 $W$의 component이므로 이는 유한한 length를 갖는다. 즉 $a_1,\ldots,a_d$는 $A$의 system of parameters이다. 이 글에서 $A,B,\mathfrak{a}$와 $a_l,b_l$은 언제나 이러한 것들을 뜻한다. 

::: 명제 2
$X$와 $V$의 교차의 proper component $Z$에 대하여 다음이 성립한다. 

1. $i_Z(X,V)=(e_WV)_Z=e(\mathfrak{a};A)$이다. 
2. $1\leq i_Z(X,V)\leq\length(A/\mathfrak{a})$이다. 
3. $i_Z(X,V)=\length(A/\mathfrak{a})$인 것과, $a_1,\ldots,a_d$가 $A$-regular sequence인 것, $A$가 Cohen–Macaulay인 것이 모두 동치이다. 
4. $Z$를 포함하는 $V$의 irreducible component를 $V_1,\ldots,V_r$, 그 중복도를 $m_1,\ldots,m_r$이라 하면 $i_Z(X,V)=\sum_{l=1}^rm_li_Z(X,V_l)$이다. 
:::
::: 증명
1. 앞의 등식은 [§Regular embedding의 intersection product, ⁋명제 5](/ko/math/intersection_theory/intersection_products#prop5){: data-lid="n5vx5" }이고 뒤의 등식은 [§Cone과 Segre class, ⁋정리 13](/ko/math/intersection_theory/cones_and_segre_classes#thm13){: data-lid="h7xj2" }이다. 
2. $S=(A/\mathfrak{a})[T_1,\ldots,T_d]$라 하고, $T_l$을 $a_l$의 $\mathfrak{a}/\mathfrak{a}^2$에서의 image로 옮기는 surjection $S\rightarrow\gr_\mathfrak{a}A$의 kernel을 $Q$라 하자. $d=0$이면 $\mathfrak{a}=0$이고 $e(\mathfrak{a};A)=\length(A)$이므로 $d\geq1$이라 하자. $\length(A/\mathfrak{a}^n)$은 큰 $n$에서 최고차항이 $(e(\mathfrak{a};A)/d!)n^d$인 polynomial이므로 $\length(\mathfrak{a}^n/\mathfrak{a}^{n+1})$은 최고차항이 $(e(\mathfrak{a};A)/(d-1)!)n^{d-1}$인 polynomial이다. 한편 $S$의 degree $n$ 성분의 length는 $\length(A/\mathfrak{a})\binom{n+d-1}{d-1}$이므로 $e(\mathfrak{a};A)\leq\length(A/\mathfrak{a})$이다. 중복도는 양의 정수이므로 첫째 부등식도 성립한다. 
3. $a_1,\ldots,a_d$는 system of parameters이므로 뒤의 두 조건은 [\[가환대수학\] §Cohen-Macaulay 환, ⁋정리 4](/ko/math/commutative_algebra/cohen_macaulay_rings#thm4){: data-lid="fjgco" }에 의하여 동치이고, 이 때 첫째 조건은 [\[가환대수학\] §Cohen-Macaulay 환, ⁋따름정리 13](/ko/math/commutative_algebra/cohen_macaulay_rings#cor13){: data-lid="c4z3o" }이다. 

    거꾸로 $e(\mathfrak{a};A)=\length(A/\mathfrak{a})$라 하자. $d=0$이면 증명할 것이 없으므로 $d\geq1$이라 하고, 우선 $Q=0$임을 보이자. $Q\neq0$이면 $0$이 아닌 homogeneous $f\in Q$를 잡을 수 있다. $A/\mathfrak{a}$는 Artinian local ring이므로 $f$에 그 원소를 곱하여 $f\neq0$이고 $\mathfrak{m}f=0$이라 해도 된다. 여기서 $\mathfrak{m}$은 $A$의 maximal ideal이다. $\kappa=A/\mathfrak{m}$이라 하면 $f$의 계수들은 $\kappa$-벡터공간 $\{u\in A/\mathfrak{a}\mid\mathfrak{m}u=0\}$에 속한다. 이 공간의 basis $u_1,\ldots,u_s$에 대하여 $f=\sum_tf_tu_t$, $f_t\in\kappa[T_1,\ldots,T_d]$로 적으면 $g\in\kappa[T_1,\ldots,T_d]$에 대하여 $gf=\sum_t(gf_t)u_t$이므로, $gf=0$이면 $g=0$이다. 따라서 $m=\deg f$라 할 때 $Q$의 degree $n$ 성분의 length는 $\binom{n-m+d-1}{d-1}$ 이상이고, 둘째 결과의 계산으로부터 $e(\mathfrak{a};A)\leq\length(A/\mathfrak{a})-1$을 얻어 모순이다. 

    이제 $\gr_\mathfrak{a}A\cong S$로부터 $a_1,\ldots,a_d$가 $A$-regular sequence임을 $d$에 대한 귀납법으로 보이자. $T_1$은 $S$의 non-zerodivisor이고 [\[가환대수학\] §부풀림 대수, ⁋따름정리 8](/ko/math/commutative_algebra/blowup_algebra#cor8){: data-lid="jhqsh" }에 의하여 $\bigcap_n\mathfrak{a}^n=0$이므로, $a_1x\in\mathfrak{a}^n$이면 $x\in\mathfrak{a}^{n-1}$이다. 특히 $a_1$은 $A$의 non-zerodivisor이고 $a_1A\cap\mathfrak{a}^n=a_1\mathfrak{a}^{n-1}$이다. 따라서 $A'=A/a_1A$와 $\mathfrak{a}'=\mathfrak{a}A'$에 대하여 $\gr_{\mathfrak{a}'}A'\cong S/T_1S$이고, 귀납적 가정에 의하여 $a_2,\ldots,a_d$의 image는 $A'$-regular sequence이다. 
4. $V$를 $Z$와 만나는 open subset으로 바꾸어 $Z$가 $W$의 유일한 irreducible component이고 $V_1,\ldots,V_r$이 $V$의 모든 component라 해도 된다. 그럼 $Z$는 $X$와 각각의 $V_l$의 교차의 proper component이고, $A_{k-d}(W)=\mathbb{Z}[Z]$이므로 [§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="yv79e" }의 첫째 결과에서 $[Z]$의 계수를 비교하면 된다. 
:::

가령 $V$가 $Z$의 generic point에서 smooth이면 $A$는 regular local ring이므로 intersection multiplicity는 length와 같다. ([\[가환대수학\] §Cohen-Macaulay 환, ⁋따름정리 5](/ko/math/commutative_algebra/cohen_macaulay_rings#cor5){: data-lid="w06l3" }) $V$가 variety라는 것만으로는 충분하지 않다. [§Cone과 Segre class, ⁋예시 14](/ko/math/intersection_theory/cones_and_segre_classes#ex14){: data-lid="xjaqj" }의 surface $V=\Spec\mathbb{K}[\x^4,\x^3\y,\x\y^3,\y^4]\subseteq\mathbb{A}^4$와 $\x^4$, $\y^4$에 대응되는 두 coordinate로 정의되는 평면 $X$는 원점에서만 만나고, 교차의 length는 $5$이지만 intersection multiplicity는 $4$이다. 

## Koszul homology와 중복도

Length와 중복도의 차이는 $a_1,\ldots,a_d$의 Koszul complex의 homology로 나타난다. 우선 이를 일반적인 module에 대하여 증명하자. Noetherian local ring $(A,\mathfrak{m})$의 원소 $a_1,\ldots,a_d\in\mathfrak{m}$과 finitely generated $A$-module $M$에 대하여, $H_l(a;M)$을 [\[가환대수학\] §코쥴 복합체, ⁋정의 1](/ko/math/commutative_algebra/koszul_complex#def1){: data-lid="1w727" }의 Koszul homology라 하자. 

::: 정리 3 (Serre)
Noetherian local ring $(A,\mathfrak{m})$의 원소 $a_1,\ldots,a_d\in\mathfrak{m}$이 생성하는 ideal을 $\mathfrak{a}$라 하고, $0$이 아닌 finitely generated $A$-module $M$에 대하여 $M/\mathfrak{a}M$이 유한한 length를 갖는다고 하자. 그럼 $\dim M\leq d$이고, 모든 $H_l(a;M)$은 유한한 length를 가지며 

$$\sum_{l=0}^d(-1)^l\length H_l(a;M)=\begin{cases}e(\mathfrak{a};M)&\text{if $\dim M=d$}\\0&\text{if $\dim M<d$}\end{cases}$$

이 성립한다. 
:::
::: 증명
첫째 주장은 [\[가환대수학\] §힐베르트-사무엘 함수, ⁋정리 8](/ko/math/commutative_algebra/hilbert-samuel_function#thm8){: data-lid="a7s55" }과 [\[가환대수학\] §힐베르트-사무엘 함수, ⁋정리 13](/ko/math/commutative_algebra/hilbert-samuel_function#thm13){: data-lid="2iuk4" }이다. $H_l(a;M)$은 finitely generated이고 [\[가환대수학\] §코쥴 복합체, ⁋명제 3](/ko/math/commutative_algebra/koszul_complex#prop3){: data-lid="0jog2" }에 의하여 $\mathfrak{a}+\ann M$에 의하여 소멸한다. $A/(\mathfrak{a}+\ann M)$은 유한한 length를 가지므로 둘째 주장도 성립한다. 

$K_l=K_l(a;M)$이라 하면 이는 $M$의 $\binom{d}{l}$개의 direct sum이다. Differential의 성분은 $\pm a_t$이므로, 음이 아닌 정수 $n$에 대하여 

$$K_l^{(n)}=\mathfrak{a}^{n-l}K_l$$

은 $K_\bullet$의 subcomplex $K_\bullet^{(n)}$을 정의한다. 여기서 $m\leq0$이면 $\mathfrak{a}^m=A$로 둔다. 우리는 $n$이 충분히 크면 $K_\bullet^{(n)}$이 exact임을 보인다. 

$S=(A/\mathfrak{a})[T_1,\ldots,T_d]$라 하면 $\gr_\mathfrak{a}M=\bigoplus_n\mathfrak{a}^nM/\mathfrak{a}^{n+1}M$은 finitely generated graded $S$-module이다. $K_l^{(n)}/K_l^{(n+1)}$은 $\mathfrak{a}^{n-l}M/\mathfrak{a}^{n-l+1}M$의 $\binom{d}{l}$개의 direct sum이고 ($n<l$이면 $0$으로 본다), 이들을 모든 $n$에 대하여 더한 complex는 $T_1,\ldots,T_d$에 대한 $\gr_\mathfrak{a}M$의 Koszul complex이다. 그 homology는 finitely generated graded $S$-module이며, 다시 [\[가환대수학\] §코쥴 복합체, ⁋명제 3](/ko/math/commutative_algebra/koszul_complex#prop3){: data-lid="vrivw" }에 의하여 $T_1,\ldots,T_d$에 의하여 소멸하므로 finitely generated $A/\mathfrak{a}$-module이다. 따라서 이는 유한개의 degree에서만 $0$이 아니다. 즉 $n_0\geq d$가 존재하여 $n\geq n_0$이면 $K_\bullet^{(n)}/K_\bullet^{(n+1)}$은 exact이고, inclusion은 isomorphism $H_l(K_\bullet^{(n+1)})\cong H_l(K_\bullet^{(n)})$을 유도한다. 

$n\geq n_0$이라 하고 cycle $z\in K_l^{(n)}$을 생각하자. 임의의 $m\geq n$에 대하여 $z$는 $K_l^{(m)}$의 어떤 cycle과 $K_\bullet^{(n)}$에서 homologous하고, $n\geq d\geq l$이므로 $K_l^{(m)}=\mathfrak{a}^{m-n}K_l^{(n)}$이다. 따라서 $K_l^{(n)}$에서 $K_{l+1}^{(n)}$의 image를 나눈 finitely generated module $\overline{K}$에서의 $z$의 image는 $\bigcap_m\mathfrak{a}^{m-n}\overline{K}$에 속하고, 이는 [\[가환대수학\] §부풀림 대수, ⁋따름정리 8](/ko/math/commutative_algebra/blowup_algebra#cor8){: data-lid="0sr53" }에 의하여 $0$이다. 즉 $z$는 $K_\bullet^{(n)}$의 boundary이고 $K_\bullet^{(n)}$은 exact이다. 

그러므로 $n\geq n_0$이면 $H_l(a;M)\cong H_l(K_\bullet/K_\bullet^{(n)})$이다. $K_l/K_l^{(n)}$은 $M/\mathfrak{a}^{n-l}M$의 $\binom{d}{l}$개의 direct sum이고 유한한 length를 가지므로, $n$이 충분히 클 때 Hilbert–Samuel polynomial $P=P_{\mathfrak{a},M}$에 대하여 

$$\sum_{l=0}^d(-1)^l\length H_l(a;M)=\sum_{l=0}^d(-1)^l\binom{d}{l}P(n-l)$$

이다. 우변은 $P$에 $P(n)\mapsto P(n)-P(n-1)$을 $d$번 적용한 것이고, $\deg P=\dim M\leq d$이므로 이는 $P$의 $n^d$의 계수의 $d!$배이다. 중복도의 정의에 의하여 이 값은 $\dim M=d$이면 $e(\mathfrak{a};M)$이고 $\dim M<d$이면 $0$이다. 
:::

$l=0$인 항은 $\length(M/\mathfrak{a}M)$이므로, 이 정리는 length와 중복도의 차이가 높은 degree의 Koszul homology에서 온다는 것을 말해준다. $b_1,\ldots,b_d$는 $B$-regular sequence이므로 이 homology는 $B$ 위의 $\Tor$이기도 하다. 

::: 따름정리 4
$X$와 $V$의 교차의 proper component $Z$에 대하여 다음의 식 

$$i_Z(X,V)=\sum_{l=0}^d(-1)^l\length H_l(a_1,\ldots,a_d;A)=\sum_{l\geq0}(-1)^l\length_A\Tor_l^B(B/(b_1,\ldots,b_d),A)$$

이 성립한다. 
:::
::: 증명
$\dim A=d$이므로 첫째 등식은 [명제 2](#prop2){: data-lid="1isc6" }와 [정리 3](#thm3){: data-lid="zrnyz" }이다. $A$를 $B$-module로 보면 $K(a_1,\ldots,a_d;A)=K(b_1,\ldots,b_d;A)$이고, [\[가환대수학\] §코쥴 복합체, ⁋따름정리 8](/ko/math/commutative_algebra/koszul_complex#cor8){: data-lid="l05gi" }에 의하여 그 homology는 $\Tor_l^B(B/(b_1,\ldots,b_d),A)$이다. 
:::

::: 예시 5
$\mathbb{A}^4$의 coordinate를 $\x_1,\ldots,\x_4$라 하고, 원점에서만 만나는 두 평면 $V_1=\{\x_1=\x_2=0\}$, $V_2=\{\x_3=\x_4=0\}$의 합집합을 $V$, $\x_1=\x_3$, $\x_2=\x_4$로 정의되는 평면을 $X$라 하자. $V$의 ideal은 $(\x_1\x_3,\x_1\x_4,\x_2\x_3,\x_2\x_4)$이고, $X$는 $V_1$, $V_2$와 각각 원점 $P$에서 transversal하게 만난다. 따라서 [명제 2](#prop2){: data-lid="bindb" }에 의하여 $i_P(X,V)=1+1=2$이다. 한편 

$$\mathcal{O}_{X\cap V,P}=\mathbb{K}[\x_1,\x_2]/(\x_1^2,\x_1\x_2,\x_2^2)$$

의 length는 $3$이다. 

이 차이를 Koszul homology로 확인하자. $A=\mathcal{O}_{V,P}$와 $a_1=\x_1-\x_3$, $a_2=\x_2-\x_4$를 생각하자. $a_1$은 $V_1$과 $V_2$ 위에서 모두 $0$이 아니고 $A$는 reduced이므로 $a_1$은 non-zerodivisor이다. 따라서 $H_2(a;A)=0$이고, [따름정리 4](#cor4){: data-lid="m4ib3" }에 의하여 $\length H_1(a;A)=3-2=1$이다. 그 generator는 $A$에서의 관계식 

$$\x_1a_2-\x_2a_1=\x_1\x_2-\x_2\x_1=0$$

에서 온다. 이 관계식의 두 계수 $(\x_1,-\x_2)$는 $V_1$ 위에서 $(0,0)$이고 $V_2$ 위에서 $(a_1,-a_2)$이다. 따라서 이것이 자명한 관계식 $a_1a_2-a_2a_1=0$의 배수라면 $V_1$ 위에서 $0$이고 $V_2$ 위에서 $1$인 $A$의 원소가 있어야 하지만, 두 평면은 $P$에서 만나므로 그러한 원소는 없다. 
:::

## Smooth variety에서의 Tor 공식

[따름정리 4](#cor4){: data-lid="kzann" }의 우변은 $X$가 regular sequence로 정의되지 않아도 의미를 갖는다. $Y$가 smooth variety이면 임의의 두 closed subscheme의 교차를 diagonal과의 교차로 바꿀 수 있으므로, 이 경우에도 같은 식이 성립할 것으로 예상할 수 있다. 

$Y$를 $n$차원 smooth variety라 하면 diagonal $\Delta_Y:Y\rightarrow Y\times Y$는 codimension $n$의 regular embedding이다. 각각 pure dimension $k,m$인 closed subscheme $V,W\subseteq Y$에 대하여 $V\times W$는 pure dimension $k+m$이고 $\Delta_Y^{-1}(V\times W)=V\cap W$이다. 따라서 $V\cap W$의 모든 irreducible component의 차원은 $k+m-n$ 이상이다. 

::: 정의 6
위의 상황에서 $\dim Z=k+m-n$인 $V\cap W$의 irreducible component $Z$를 $V$와 $W$의 교차의 *proper component*라 부르고, $Z$에서의 $V$와 $W$의 *intersection multiplicity*를 $i_Z(V,W)=i_Z(\Delta_Y,V\times W)$로 정의한다. 
:::

두 factor를 바꾸는 $Y\times Y$의 isomorphism은 diagonal을 보존하므로 $i_Z(V,W)=i_Z(W,V)$이다. 

::: 정리 7 (Serre의 Tor 공식)
Smooth variety $Y$의 pure dimensional closed subscheme $V,W$와 그 교차의 proper component $Z$에 대하여 다음의 식 

$$i_Z(V,W)=\sum_{l\geq0}(-1)^l\length\Tor_l^{\mathcal{O}_{Y,Z}}(\mathcal{O}_{V,Z},\mathcal{O}_{W,Z})$$

이 성립한다. 
:::
::: 증명
$Z$와 만나는 $Y$의 affine open subset을 잡아 $Y=\Spec R$, $V=\Spec R/I$, $W=\Spec R/J$라 해도 된다. $R/I$와 $R/J$의 free resolution을 각각 $P_\bullet\rightarrow R/I$, $Q_\bullet\rightarrow R/J$라 하자. $\mathbb{K}$ 위의 tensor product는 exact이므로 $P_\bullet\otimes_\mathbb{K}Q_\bullet$은 $R/I\otimes_\mathbb{K}R/J$의 resolution이고, 각 항은 free $R\otimes_\mathbb{K}R$-module이다. $R$을 $x\otimes y\mapsto xy$에 의한 $R\otimes_\mathbb{K}R$-module로 보면 

$$(P_\bullet\otimes_\mathbb{K}Q_\bullet)\otimes_{R\otimes_\mathbb{K}R}R\cong P_\bullet\otimes_RQ_\bullet$$

이다. 각각의 $P_t$는 free이므로 우변의 homology는 $P_\bullet\otimes_RR/J$의 homology와 같다. 따라서 $R$-module의 isomorphism 

$$\Tor_l^{R\otimes_\mathbb{K}R}(R,R/I\otimes_\mathbb{K}R/J)\cong\Tor_l^R(R/I,R/J)$$

을 얻는다. $\Tor$는 localization과 교환하므로, 이를 $Z$의 generic point에서 localize하면 좌변은 $\Delta_Y$와 $V\times W$에 대한 [따름정리 4](#cor4){: data-lid="9bxqc" }의 우변에 나타나는 $\Tor$가 되고, 우변은 정리의 $\Tor$가 된다. 
:::

$V$가 $Y$에 regular하게 embed되어 있다면 [정의 1](#def1){: data-lid="xq5hi" }에서도 $i_Z(V,W)$가 정의된다. [따름정리 4](#cor4){: data-lid="6nfy1" }와 [정리 7](#thm7){: data-lid="kzvat" }이 같은 식을 주므로 두 정의는 일치한다. 

$l=0$인 항은 $\length\mathcal{O}_{V\cap W,Z}$이다. [명제 2](#prop2){: data-lid="125z2" }에 의하여 

$$1\leq i_Z(V,W)\leq\length\mathcal{O}_{V\cap W,Z}$$

이므로 나머지 항들의 합은 $0$ 이하이고, [예시 5](#ex5){: data-lid="uzxav" }에서는 $\length\Tor_1=1$이 그 차이이다. 나머지 항들이 모두 사라지는 충분조건은 다음과 같다. 

::: 명제 8
[정리 7](#thm7){: data-lid="vxzh8" }의 상황에서 $\mathcal{O}_{V,Z}$와 $\mathcal{O}_{W,Z}$가 모두 Cohen–Macaulay이면 $l\geq1$에 대하여 $\Tor_l^{\mathcal{O}_{Y,Z}}(\mathcal{O}_{V,Z},\mathcal{O}_{W,Z})=0$이고, 따라서 $i_Z(V,W)=\length\mathcal{O}_{V\cap W,Z}$이다. 
:::
::: 증명
$R=\mathcal{O}_{Y,Z}$, $M=\mathcal{O}_{V,Z}$, $N=\mathcal{O}_{W,Z}$라 하자. $Y$는 smooth이므로 $R$은 regular local ring이고, 

$$\dim M+\dim N=(k-\dim Z)+(m-\dim Z)=n-\dim Z=\dim R$$

이다. [\[가환대수학\] §Auslander-Buchsbaum 공식, ⁋따름정리 5](/ko/math/commutative_algebra/auslander_buchsbaum_formula#cor5){: data-lid="c4dp9" }에 의하여 $\pd_RM=\dim R-\dim M=\dim N$이므로 $M$은 길이가 $s=\dim N$인 finite free resolution $F_\bullet$을 갖는다. $s=0$이면 $M$이 free이므로 자명하고, $s\geq1$이라 하자. $F_\bullet\otimes_RN$의 $0$이 아닌 각 항은 $N$의 direct sum이므로 그 depth는 $s$이고, homology $\Tor_t^R(M,N)$은 $\mathcal{O}_{V\cap W,Z}$ 위의 finitely generated module이므로 유한한 length를 갖는다. 즉 이는 $0$이거나 depth가 $0$이다. 따라서 [\[가환대수학\] §Buchsbaum-Eisenbud 판정법, ⁋보조정리 9](/ko/math/commutative_algebra/buchsbaum_eisenbud_criterion#lem9){: data-lid="x89n6" }에 의하여 $t\geq1$이면 $\Tor_t^R(M,N)=0$이다. 
:::

특히 두 smooth subvariety나, 두 effective Cartier divisor의 intersection multiplicity는 length이다. 

## 중복도가 1인 교차

$i_Z(X,V)=1$이면 $V$와 $X$는 $Z$를 따라 가장 단순하게 만난다. $\length(A/\mathfrak{a})=1$이면 [명제 2](#prop2){: data-lid="u5nf9" }에 의하여 $i_Z(X,V)=1$이지만, length가 $1$보다 크면서 중복도가 $1$일 수 있는지는 분명하지 않다. $V$가 variety이면 그러한 일은 일어나지 않는다. 

::: 정리 9
$X$와 $V$의 교차의 proper component $Z$에 대하여, $V$가 variety이면 다음이 동치이다. 

1. $i_Z(X,V)=1$이다. 
2. $\mathfrak{a}$는 $A=\mathcal{O}_{V,Z}$의 maximal ideal이다. 

이 때 $A$는 regular local ring이다. 
:::
::: 증명
$A$의 maximal ideal을 $\mathfrak{m}$이라 하자. $\mathfrak{a}=\mathfrak{m}$이면 $\mathfrak{m}$은 $d=\dim A$개의 원소로 생성되므로 $A$는 regular이고, $\length(A/\mathfrak{a})=1$이므로 [명제 2](#prop2){: data-lid="jys82" }에 의하여 $i_Z(X,V)=1$이다. 

거꾸로 $i_Z(X,V)=1$이라 하고 $\mathfrak{a}=\mathfrak{m}$임을 $d$에 대한 귀납법으로 보이자. $d=0$이면 $A$는 $0$차원 integral domain이므로 field이고 $\mathfrak{a}=0=\mathfrak{m}$이다. $d\geq1$이라 하자. 조건들은 모두 $Z$의 generic point의 근방에서 결정되므로, $Y$가 affine이고 $X$의 ideal이 $\mathcal{O}_Y(Y)$의 regular sequence $b_1,\ldots,b_d$로 생성되며 $Z$가 $W$의 유일한 irreducible component라 해도 된다. 

**첫째 경우.** $A$가 normal이라 하자. $b_1$로 정의되는 $Y$의 effective Cartier divisor를 $j:X'\rightarrow Y$라 하면 $i$는 codimension $d-1$의 regular embedding $i_1:X\rightarrow X'$과 $j$의 합성이다. $W'=\varphi^{-1}(X')$이라 하자. $W'=V$라면 $\varphi$는 $X'$을 지나므로 $\dim Z\geq k-(d-1)$이 되어 가정에 모순이다. 따라서 $W'$은 variety $V$의 effective Cartier divisor이고 $j^![V]=[W']$이다. $W'$의 irreducible component를 $W_1',\ldots,W_r'$, 그 중복도를 $m_1,\ldots,m_r$이라 하면 [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="10esa" }에 의하여 $A_{k-d}(W)=\mathbb{Z}[Z]$에서 

$$[Z]=i^![V]=i_1^![W']=\sum_{l=1}^rm_l(X\cdot W_l')$$

이다. 여기서 $X\cdot W_l'$은 $i_1$에 대한 intersection product이다. $\dim W_l'=k-1$이므로 $X$와 $W_l'$의 교차는 공집합이거나 차원이 $k-d$ 이상인 $Z$의 closed subset, 즉 $Z$이고, 뒤의 경우에 $X\cdot W_l'=i_Z(X,W_l')[Z]$의 계수는 $1$ 이상이다. 따라서 $Z$를 포함하는 $W_l'$은 하나뿐이고, 이를 $W_1'$이라 하면 $m_1=1$, $i_Z(X,W_1')=1$이다. 

$W_1'$에 대응되는 $A$의 prime ideal을 $\mathfrak{p}$라 하자. 앞의 결과는 $a_1A$를 포함하는 minimal prime ideal이 $\mathfrak{p}$뿐이고 $a_1A_\mathfrak{p}=\mathfrak{p}A_\mathfrak{p}$라는 것이다. $A$는 normal이므로 [\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="ezjmm" }에 의하여 $a_1A$의 associated prime ideal은 모두 codimension $1$이고, 따라서 $\mathfrak{p}$뿐이다. 즉 $a_1A$는 $\mathfrak{p}$-primary이고 

$$a_1A=a_1A_\mathfrak{p}\cap A=\mathfrak{p}A_\mathfrak{p}\cap A=\mathfrak{p}$$

이다. 그러므로 $A/a_1A=\mathcal{O}_{W_1',Z}$이고, $W_1'$은 variety이므로 귀납적 가정에 의하여 그 maximal ideal은 $a_2,\ldots,a_d$의 image로 생성된다. 따라서 $\mathfrak{m}=(a_1,\ldots,a_d)=\mathfrak{a}$이다. 

**둘째 경우.** 일반적인 $A$에 대하여, $V$의 normalization을 $\nu:\widetilde{V}\rightarrow V$라 하자. $\nu$는 finite이고 ([§Cycle과 rational equivalence, ⁋보조정리 3](/ko/math/intersection_theory/cycles_and_rational_equivalence#lem3){: data-lid="1w6qf" }) $\nu_\ast[\widetilde{V}]=[V]$이다. $\nu^{-1}(W)$의 irreducible component를 $\widetilde{Z}_1,\ldots,\widetilde{Z}_r$이라 하면, 이들의 차원은 $k-d$ 이상이고 $\nu$가 finite이므로 모두 $k-d$차원이며 $Z$로 전사된다. [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="c5635" }의 첫째 결과에 의하여 $i^![V]$는 $i^![\widetilde{V}]$의 pushforward이므로 

$$1=i_Z(X,V)=\sum_{l=1}^r[K(\widetilde{Z}_l):K(Z)]\cdot i_{\widetilde{Z}_l}(X,\widetilde{V})$$

이다. 따라서 $r=1$이고 $K(\widetilde{Z}_1)=K(Z)$, $i_{\widetilde{Z}_1}(X,\widetilde{V})=1$이다. 

$Z$의 generic point 위의 $\widetilde{V}$의 점들은 $\widetilde{Z}_l$들의 generic point이므로, $A$의 integral closure $\widetilde{A}$는 local ring $\mathcal{O}_{\widetilde{V},\widetilde{Z}_1}$이다. 첫째 경우에 의하여 그 maximal ideal은 $\mathfrak{a}\widetilde{A}$이고, 특히 $\mathfrak{m}\widetilde{A}$와 같다. $\widetilde{A}/\mathfrak{m}\widetilde{A}=K(\widetilde{Z}_1)=K(Z)=A/\mathfrak{m}$이므로 $\widetilde{A}=A+\mathfrak{m}\widetilde{A}$이고, $\widetilde{A}$는 finitely generated $A$-module이므로 [\[가환대수학\] §정수적 확장, ⁋보조정리 8](/ko/math/commutative_algebra/integral_extension#lem8){: data-lid="sjlz4" }에 의하여 $\widetilde{A}=A$이다. 즉 $A$는 normal이고 첫째 경우에 속한다. 
:::

$V$가 variety가 아니더라도 $A$가 embedded prime을 갖지 않으면 같은 결론이 성립한다. $i_Z(X,V)=1$이면 [명제 2](#prop2){: data-lid="bke0z" }의 넷째 결과에 의하여 $Z$를 포함하는 $V$의 component는 하나뿐이고 그 중복도는 $1$이다. 즉 $A$의 minimal prime ideal $\mathfrak{p}$는 유일하고 $\mathfrak{p}A_\mathfrak{p}=0$이다. $A$의 associated prime이 $\mathfrak{p}$뿐이면 $A\rightarrow A_\mathfrak{p}$는 단사이므로 $\mathfrak{p}=0$이고, $A$는 integral domain이다. Embedded prime이 있으면 이 논증은 실패한다. 

::: 예시 10
$Y=\mathbb{A}^2$에서 $\y=0$으로 정의되는 직선 $X$와 $(\x^2,\x\y)$로 정의되는 closed subscheme $V$를 생각하자. $V$는 직선 $V_1=\{\x=0\}$에 원점 $P$를 embedded point로 더한 것이고, $V_1$의 generic point에서 $\y$는 unit이므로 $V_1$의 중복도는 $1$이다. $X$와 $V_1$은 $P$에서 transversal하게 만나므로 $i_P(X,V)=i_P(X,V_1)=1$이다. 그러나 $A=\mathcal{O}_{V,P}$는 integral domain이 아니고, 

$$\mathcal{O}_{X\cap V,P}=\mathbb{K}[\x]/(\x^2)$$

의 length는 $2$이다. $\y$가 소멸시키는 $A$의 원소는 $\x$의 상수배이므로 $\length H_1(\y;A)=1$이고, [따름정리 4](#cor4){: data-lid="02hli" }의 식은 $2-1=1$이 된다. 
:::

Smooth variety의 두 subvariety에 대해서는 다음을 얻는다. 

::: 명제 11
Smooth variety $Y$의 subvariety $V,W$와 그 교차의 proper component $Z$에 대하여, $\mathcal{O}_{Y,Z}$의 maximal ideal을 $\mathfrak{m}$, $V$와 $W$에 대응되는 prime ideal을 $\mathfrak{p}$, $\mathfrak{q}$라 하자. 그럼 $i_Z(V,W)=1$인 것은 $\mathfrak{p}+\mathfrak{q}=\mathfrak{m}$인 것과 동치이고, 이 때 $\mathcal{O}_{V,Z}$와 $\mathcal{O}_{W,Z}$는 모두 regular local ring이다. 
:::
::: 증명
$\Delta_Y$와 $V\times W$의 교차에 대하여 $A=\mathcal{O}_{V\times W,Z}$이고 $A/\mathfrak{a}=\mathcal{O}_{V\cap W,Z}=\mathcal{O}_{Y,Z}/(\mathfrak{p}+\mathfrak{q})$이다. $V\times W$는 variety이므로 [정리 9](#thm9){: data-lid="w3ruo" }에 의하여 $i_Z(V,W)=1$인 것은 $A/\mathfrak{a}$가 field인 것, 즉 $\mathfrak{p}+\mathfrak{q}=\mathfrak{m}$인 것과 동치이다. 

이제 $\mathfrak{p}+\mathfrak{q}=\mathfrak{m}$이라 하고 $\kappa=\mathcal{O}_{Y,Z}/\mathfrak{m}$, $c=\dim\mathcal{O}_{Y,Z}=n-\dim Z$라 하자. $\mathcal{O}_{V,Z}$의 maximal ideal $\mathfrak{m}_V$에 대하여 $\mathfrak{m}_V/\mathfrak{m}_V^2=\mathfrak{m}/(\mathfrak{p}+\mathfrak{m}^2)$이므로 

$$\dim_\kappa\frac{\mathfrak{p}+\mathfrak{m}^2}{\mathfrak{m}^2}=c-\dim_\kappa\frac{\mathfrak{m}_V}{\mathfrak{m}_V^2}\leq c-\dim\mathcal{O}_{V,Z}=n-\dim V$$

이고, 등호는 $\mathcal{O}_{V,Z}$가 regular일 때에만 성립한다. $W$에 대해서도 마찬가지이다. 한편 $\mathfrak{p}$와 $\mathfrak{q}$의 image는 $c$차원 $\kappa$-벡터공간 $\mathfrak{m}/\mathfrak{m}^2$을 생성하고, $Z$가 proper component이므로 $c=(n-\dim V)+(n-\dim W)$이다. 따라서 두 부등식은 모두 등식이다. 
:::

$Z$가 closed point $P$이면 $(\mathfrak{p}+\mathfrak{m}^2)/\mathfrak{m}^2$은 $T_PV\subseteq T_PY$에서 $0$이 되는 cotangent vector들의 공간이다. 따라서 $i_P(V,W)=1$인 것은 $V$와 $W$가 $P$에서 smooth이고 $T_PY=T_PV\oplus T_PW$인 것과 동치이다. 즉 이는 두 subvariety가 $P$에서 transversal하게 만난다는 것이다. ([\[대수다양체\] §교차곱, ⁋정의 3](/ko/math/algebraic_varieties/intersection_product#def3){: data-lid="ptj2g" }) $\dim Z>0$이면 $i_Z(V,W)=1$은 $Z$의 일반적인 점에서 $V$와 $W$가 smooth이고 transversal하게 만난다는 조건이다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Ser]** J.-P. Serre, *Local Algebra*, Springer, 2000.  
