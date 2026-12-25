---
title: "분모 없는 Riemann–Roch"
description: "Closed embedding을 따른 pushforward의 total Chern class를 정수계수로 계산하는 Riemann–Roch 정리를 증명한다. Structure sheaf의 Chern class와 codimension 2의 경우의 식을 구하고, K-group의 topological filtration과 Chow group을 정수계수로 비교한다."
excerpt: "Pushforward의 total Chern class, codimension 2의 계산, Chow group과 K-group의 정수계수 비교"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/riemann_roch_without_denominators
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 29

published: false
---

Closed embedding의 Riemann–Roch는 $i_!\mathcal{E}$의 Chern character를 $\mathcal{E}$와 normal bundle로 나타낸다. ([§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 4](/ko/math/intersection_theory/grothendieck_riemann_roch#thm4){: data-lid="xgxkg" }) 이로부터 $i_!\mathcal{E}$의 Chern class를 구할 수 있지만, Chern character는 분모를 가지므로 Chow group의 torsion에 대한 정보는 잃는다. 한편 Chern class 자체는 정수계수에서 정의되고, 앞 글의 deformation 논증은 total Chern class에 대해서도 성립하도록 서술되어 있다. 이번 글에서는 이로부터 정수계수의 식을 얻고 그 결과를 살펴본다. 

이 글에서도 모든 scheme은 quasi-projective이고, $K_0$와 $G_0$, regular embedding $i:X\rightarrow Y$에 대한 $i_!:K_0(X)\rightarrow K_0(Y)$는 앞 글과 같다. 

## Pushforward의 total Chern class

Zero section의 경우에 필요한 것은 $\lambda_{-1}(\mathcal{N}^\vee)\cdot[\mathcal{E}]$의 total Chern class이다. $\mathcal{N}$과 $\mathcal{E}$의 Chern root를 각각 $x_1,\ldots,x_d$, $y_1,\ldots,y_e$라 하면 $\bigwedge^p\mathcal{N}^\vee\otimes\mathcal{E}$의 Chern root는 $y_j-(x_{l_1}+\cdots+x_{l_p})$들이다. 이로부터 다음을 얻는다. 

::: 보조정리 1
양의 정수 $d,e$에 대하여, 다음의 식 

$$\prod_{I\subseteq\{1,\ldots,d\}}\prod_{j=1}^e\Bigl(1+y_j-\sum_{l\in I}x_l\Bigr)^{(-1)^{\lvert I\rvert}}=1+x_1\cdots x_d\cdot P(x,y)$$

을 만족하는 정수계수 power series $P$가 유일하게 존재하고, $P$는 $x_1,\ldots,x_d$에 대하여, 또 $y_1,\ldots,y_e$에 대하여 symmetric이다. 따라서 rank가 각각 $e$, $d$인 vector bundle $\mathcal{E}$, $\mathcal{N}$에 대하여 $\mathcal{E}$와 $\mathcal{N}$의 Chern class들의 정수계수 power series $P(\mathcal{E},\mathcal{N})$이 존재하여 

$$c\bigl(\lambda_{-1}(\mathcal{N}^\vee)\cdot[\mathcal{E}]\bigr)=1+c_d(\mathcal{N})P(\mathcal{E},\mathcal{N})$$

이다. 
:::
::: 증명
좌변을 $R$이라 하자. $R$은 상수항이 $1$인 정수계수 power series들의 곱과 역수들의 곱이므로 상수항이 $1$인 정수계수 power series이다. $x_d=0$을 대입하면 $d\notin I$인 $I$에 대응되는 인수와 $I\cup\{d\}$에 대응되는 인수는 서로 역수가 되므로 $R=1$이다. 즉 $R-1$에 나타나는 모든 monomial은 $x_d$로 나누어떨어진다. $R$은 $x_1,\ldots,x_d$에 대하여 symmetric이므로 이는 각각의 $x_l$에 대해서도 마찬가지이고, 따라서 $R-1$은 $x_1\cdots x_d$로 나누어떨어진다. $x_1\cdots x_d$는 non-zerodivisor이므로 $P$는 유일하고, $R$과 $x_1\cdots x_d$가 symmetric이므로 $P$도 그러하다. 나머지 주장은 splitting principle과 [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="vp5zr" }으로부터 얻어진다. 
:::

$P(\mathcal{E},\mathcal{N})$의 degree $q$ 성분을 $P_q(\mathcal{E},\mathcal{N})$으로 적자. 이는 $A_k(X)$를 $A_{k-q}(X)$로 보낸다. 

::: 정리 2 (분모 없는 Riemann–Roch)
$i:X\rightarrow Y$를 codimension $d\geq1$의 regular embedding, $N=N_{X/Y}$, $\mathcal{E}$를 $X$ 위의 vector bundle이라 하자. 그럼 임의의 $\alpha\in A_\ast(Y)$에 대하여 $A_\ast(Y)$에서 

$$c(i_!\mathcal{E})\cap\alpha=\alpha+i_\ast\bigl(P(\mathcal{E},N)\cap i^!\alpha\bigr)$$

이다. 특히 $Y$가 pure dimensional이고 $q\geq1$이면 $c_q(i_!\mathcal{E})\cap[Y]=i_\ast(P_{q-d}(\mathcal{E},N)\cap[X])$이다. 
:::
::: 증명
$q:\overline{N}=\mathbb{P}(N\oplus1)\rightarrow X$를 projection, $i_0:X\rightarrow\overline{N}$을 zero section, $\mathcal{Q}$를 $\overline{N}$의 universal quotient bundle이라 하자. [§Grothendieck–Riemann–Roch 정리의 증명, ⁋명제 3](/ko/math/intersection_theory/grothendieck_riemann_roch#prop3){: data-lid="53ta5" }의 첫째 결과에 의하여 $i_{0!}\mathcal{E}=\lambda_{-1}(\mathcal{Q}^\vee)\cdot[q^\ast\mathcal{E}]$이므로, [보조정리 1](#lem1){: data-lid="fl1gt" }에 의하여 $\Phi=c-1$에 대하여 

$$\Phi(i_{0!}\mathcal{E})=c_d(\mathcal{Q})P(q^\ast\mathcal{E},\mathcal{Q})$$

이다. 따라서 첫째 주장은 같은 명제의 둘째 결과이다. $i^![Y]=[X]$이므로 둘째 주장은 $\alpha=[Y]$로 두고 degree를 비교한 것이다. 
:::

$X$와 $Y$가 smooth이고 $d=1$이면 이는 [§Blowup의 Chow ring, ⁋명제 8](/ko/math/intersection_theory/chow_rings_of_blowups#prop8){: data-lid="kicxv" }에서 얻은 식이고, $P(\mathcal{E},N)$은 그 명제의 $P$와 같다. 

[정리 2](#thm2){: data-lid="ulen8" }에서 $q<d$이면 $P_{q-d}=0$이므로 $c_q(i_!\mathcal{E})\cap[Y]=0$이다. 처음으로 $0$이 아닌 $c_d$와, $d$가 작은 경우의 $P$는 다음과 같이 직접 구할 수 있다. 

::: 명제 3
Rank $e$ vector bundle $\mathcal{E}$와 rank $d$ vector bundle $\mathcal{N}$에 대하여 다음이 성립한다. 

1. $P_0(\mathcal{E},\mathcal{N})=(-1)^{d-1}(d-1)!e$이다. 
2. $d=1$이면 $P(\mathcal{O},\mathcal{N})=c(\mathcal{N}^\vee)^{-1}$이고, $d=2$이면 $P(\mathcal{O},\mathcal{N})=-c(\mathcal{N}^\vee)^{-1}$이다. 더 일반적으로, $d\leq2$이면 line bundle $\mathcal{L}$에 대하여 $P(\mathcal{L},\mathcal{N})=(-1)^{d-1}c(\mathcal{L}\otimes\mathcal{N}^\vee)^{-1}$이다. 
3. $d=3$이면 $P(\mathcal{O},\mathcal{N})=\bigl(2-c_1(\mathcal{N})\bigr)\bigl(1-c_1(\mathcal{N})\bigr)^{-1}c(\mathcal{N}^\vee)^{-1}$이다. 
:::
::: 증명
[보조정리 1](#lem1){: data-lid="gaymq" }의 식의 좌변을 $R$이라 하자. 

1. $R-1$은 degree $d$ 이상의 항만을 가지므로 $R-1$과 $\log R$의 degree $d$ 성분은 같다. $f(y)=\log(1+y)$라 하면 

    $$\log R=\sum_{j=1}^e\sum_I(-1)^{\lvert I\rvert}f\Bigl(y_j-\sum_{l\in I}x_l\Bigr)$$

    이다. $g(y)\mapsto g(y)-g(y-x_l)$은 $g$를 $x_lg'(y)$와 $x_l^2$의 배수의 합으로 옮기므로, 이를 $l=1,\ldots,d$에 대하여 차례로 적용하면 $I$에 대한 합은 $x_1\cdots x_df^{(d)}(y_j)$와 degree가 $d$보다 큰 항들의 합이다. $f^{(d)}(0)=(-1)^{d-1}(d-1)!$이므로 $R-1$의 degree $d$ 성분은 $(-1)^{d-1}(d-1)!e\cdot x_1\cdots x_d$이다. 
2. $d=1$, $e=1$이면 

    $$R-1=\frac{1+y}{1+y-x}-1=\frac{x}{1+y-x}$$

    이고, $d=2$, $e=1$이면 

    $$R-1=\frac{(1+y)(1+y-x_1-x_2)}{(1+y-x_1)(1+y-x_2)}-1=\frac{-x_1x_2}{(1+y-x_1)(1+y-x_2)}$$

    이다. 두 경우 모두 분모는 $c(\mathcal{L}\otimes\mathcal{N}^\vee)$이다. 
3. $s=x_1+x_2+x_3$이라 하면 $e=1$, $y=0$에서 

    $$R=\frac{(1-s+x_1)(1-s+x_2)(1-s+x_3)}{(1-x_1)(1-x_2)(1-x_3)(1-s)}$$

    이다. $e_2,e_3$을 $x_1,x_2,x_3$의 elementary symmetric polynomial이라 하면 분자는 $(1-s)^3+s(1-s)^2+e_2(1-s)+e_3$이고 분모는 $(1-s)(1-s+e_2-e_3)$이다. 분자의 처음 두 항의 합은 $(1-s)^2$이므로 이들의 차는 $e_3+e_3(1-s)=e_3(2-s)$이고, 이로부터 주장을 얻는다. 
:::

$d=1$인 경우를 확인해 보자. $D$가 smooth surface $Y$의 smooth curve이고 $\mathcal{L}$이 $D$ 위의 line bundle이면 $P(\mathcal{L},N)=c(\mathcal{L}\otimes N^\vee)^{-1}=1+c_1(N)-c_1(\mathcal{L})$이므로 $c_1(i_!\mathcal{L})\cap[Y]=[D]$이고 $c_2(i_!\mathcal{L})\cap[Y]$의 degree는 $D^2-\deg\mathcal{L}$이다. $\mathcal{L}=\mathcal{O}_Y(D)\vert_D$이면 이는 $0$인데, 이 경우 $i_!\mathcal{L}=[\mathcal{O}_Y(D)]-[\mathcal{O}_Y]$이므로 $c(i_!\mathcal{L})=1+c_1(\mathcal{O}_Y(D))$이 되어 맞는다. 

## Codimension 2의 subvariety

$i:X\rightarrow Y$를 codimension $2$의 regular embedding이라 하고 $Y$가 pure dimensional이라 하자. [명제 3](#prop3){: data-lid="1q11q" }의 둘째 결과에 의하여 

$$c(i_!\mathcal{O}_X)\cap[Y]=[Y]-i_\ast\bigl(c(N^\vee)^{-1}\cap[X]\bigr)$$

이고, $c(N^\vee)^{-1}=(1-c_1(N)+c_2(N))^{-1}$을 전개하면 

$$\begin{aligned}c_2(i_!\mathcal{O}_X)\cap[Y]&=-[X],\\c_3(i_!\mathcal{O}_X)\cap[Y]&=-i_\ast(c_1(N)\cap[X]),\\c_4(i_!\mathcal{O}_X)\cap[Y]&=-i_\ast\bigl((c_1(N)^2-c_2(N))\cap[X]\bigr)\end{aligned}$$

이다. 즉 $c_2$는 $X$의 class만을 기억하지만 $c_3$부터는 normal bundle이 나타난다. $X$가 $Y$ 위의 rank $2$ vector bundle $\mathcal{F}$의 regular section의 zero scheme이면 이 식은 Koszul complex로 직접 확인할 수 있다. 이 때 $i_!\mathcal{O}_X=1-[\mathcal{F}^\vee]+[\bigwedge^2\mathcal{F}^\vee]$이므로 

$$c(i_!\mathcal{O}_X)=\frac{1-c_1(\mathcal{F})}{1-c_1(\mathcal{F})+c_2(\mathcal{F})}=1-\frac{c_2(\mathcal{F})}{c(\mathcal{F}^\vee)}$$

이고, $c_2(\mathcal{F})\cap[Y]=i_\ast[X]$, $N=i^\ast\mathcal{F}$이므로 위의 식과 같다. 

일반적으로 $X$는 이러한 zero scheme이 아니다. $\mathbb{P}^3$의 curve에서 위의 식이 주는 조건을 살펴보자. 

::: 예시 4
$C\subseteq\mathbb{P}^3$을 degree $\delta$, genus $g$인 smooth curve라 하자. $c_1(N)=c_1(T_{\mathbb{P}^3}\vert_C)-c_1(T_C)$의 degree는 $4\delta+2g-2$이므로, $h=c_1(\mathcal{O}(1))$에 대하여 $A_\ast(\mathbb{P}^3)$에서 

$$c(i_!\mathcal{O}_C)=1-\delta h^2-(4\delta+2g-2)h^3$$

이다. Twisted cubic에서는 $\delta=3$, $g=0$이므로 이는 $1-3h^2-10h^3$이다. 실제로 resolution $0\rightarrow\mathcal{O}(-3)^{\oplus2}\rightarrow\mathcal{O}(-2)^{\oplus3}\rightarrow\mathcal{O}\rightarrow\mathcal{O}_C\rightarrow0$으로부터 

$$c(i_!\mathcal{O}_C)=\frac{(1-3h)^2}{(1-2h)^3}=(1-6h+9h^2)(1+6h+24h^2+80h^3)=1-3h^2-10h^3$$

이다. 

$C$가 $\mathbb{P}^3$ 위의 rank $2$ vector bundle $\mathcal{F}$의 regular section의 zero scheme이라 하고 $c_1(\mathcal{F})=ah$, $a\in\mathbb{Z}$라 하자. $N=\mathcal{F}\vert_C$이므로 $4\delta+2g-2=a\delta$, 즉 

$$2g-2=(a-4)\delta$$

이다. Twisted cubic에서는 $-2=3(a-4)$가 되어 이러한 정수 $a$가 존재하지 않는다. 따라서 twisted cubic은 $\mathbb{P}^3$ 위의 어떤 rank $2$ vector bundle의 regular section의 zero scheme도 아니다. 
:::

## Structure sheaf의 Chern class

[정리 2](#thm2){: data-lid="emw1k" }는 regular embedding에 대한 것이지만, structure sheaf의 처음 몇 개의 Chern class는 임의의 subvariety에 대하여 정해진다. $n$차원 smooth quasi-projective variety $Y$에서 $K_0(Y)\cong G_0(Y)$이므로 coherent sheaf의 class에도 $c$를 적용할 수 있다. $A^p(Y)=A_{n-p}(Y)$로 적자. 

::: 따름정리 5
$Y$를 smooth quasi-projective variety, $V\subseteq Y$를 codimension $d\geq1$의 subvariety라 하자. 그럼 $0<q<d$에 대하여 $c_q(\mathcal{O}_V)\cap[Y]=0$이고, $A^d(Y)$에서 

$$c_d(\mathcal{O}_V)\cap[Y]=(-1)^{d-1}(d-1)![V]$$

이다. 
:::
::: 증명
$V$의 singular locus를 $S$라 하고 $U=Y\setminus S$라 하자. $V\cap U$는 smooth이므로 $V\cap U\rightarrow U$는 regular embedding이고, [정리 2](#thm2){: data-lid="7fg9m" }와 [명제 3](#prop3){: data-lid="y99cn" }의 첫째 결과에 의하여 $U$에서 주장이 성립한다. $\dim S<n-d$이므로 $q\leq d$이면 $A_{n-q}(S)=0$이고, [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="xzgp8" }에 의하여 restriction $A^q(Y)\rightarrow A^q(U)$는 단사이다. 따라서 $Y$에서도 주장이 성립한다. 
:::

가령 $V$가 한 점 $x$이면 $c_n(\mathcal{O}_x)\cap[Y]=(-1)^{n-1}(n-1)![x]$이다. $Y$가 projective이면 이 인수를 Euler characteristic으로 설명할 수 있다. $\alpha\in K_0(Y)$의 Chern class가 $0<q<n$에서 모두 $0$이라 하자. 그럼 $\log c(\alpha)=\sum_{q\geq1}(-1)^{q-1}(q-1)!\operatorname{ch}_q(\alpha)$이므로 $\operatorname{ch}(\alpha)=\rank\alpha+\frac{(-1)^{n-1}}{(n-1)!}c_n(\alpha)$이고, [§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="gxtzr" }을 $Y\rightarrow\Spec\mathbb{K}$에 적용하면 

$$\rchi(Y,\alpha)=\rank\alpha\cdot\rchi(Y,\mathcal{O}_Y)+\frac{(-1)^{n-1}}{(n-1)!}\deg(c_n(\alpha)\cap[Y])$$

이다. 즉 이러한 $\alpha$에 대하여 $c_n(\alpha)\cap[Y]$의 degree는 항상 $(n-1)!$로 나누어떨어지고, 한 점의 structure sheaf는 $0$이 아닌 degree 중 절댓값이 가장 작은 것을 준다. 

## 정수계수에서의 K-group과 Chow group

앞 글에서 우리는 임의의 scheme $X$에 대하여 전사인 homomorphism $\psi_k:A_k(X)\rightarrow F_kG_0(X)/F_{k-1}G_0(X)$를 정의하고, $X$가 smooth일 때 이것이 유리수계수에서 isomorphism임을 보였다. ([§Grothendieck–Riemann–Roch 정리의 증명, ⁋명제 10](/ko/math/intersection_theory/grothendieck_riemann_roch#prop10){: data-lid="ojtu1" }, [§Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 11](/ko/math/intersection_theory/grothendieck_riemann_roch#thm11){: data-lid="2vpf8" }) [따름정리 5](#cor5){: data-lid="63gm3" }를 사용하면 정수계수에서 $\psi_k$의 kernel을 제한할 수 있다. $n$차원 smooth quasi-projective variety $Y$에 대하여 $F^pK_0(Y)=F_{n-p}G_0(Y)$로 적고, $\psi_{n-p}$를 $\psi^p:A^p(Y)\rightarrow F^pK_0(Y)/F^{p+1}K_0(Y)$로 적자. 

::: 정리 6
$Y$를 smooth quasi-projective variety, $p\geq1$이라 하자. 

1. $\alpha\in F^pK_0(Y)$이면 $0<q<p$에 대하여 $c_q(\alpha)\cap[Y]=0$이고, $\alpha\mapsto c_p(\alpha)\cap[Y]$는 homomorphism $c_p:F^pK_0(Y)/F^{p+1}K_0(Y)\rightarrow A^p(Y)$를 정의한다. 
2. $c_p\circ\psi^p$와 $\psi^p\circ c_p$는 모두 $(-1)^{p-1}(p-1)!$을 곱하는 것이다. 특히 $\ker\psi^p$의 모든 원소는 $(p-1)!$을 곱하면 $0$이 되고, $\psi^1$과 $\psi^2$는 isomorphism이다. 
:::
::: 증명
1. $F^pK_0(Y)$는 codimension이 $p$ 이상인 subvariety $V$들의 $[\mathcal{O}_V]$로 생성된다. [§Blowup의 Chow ring, ⁋명제 2](/ko/math/intersection_theory/chow_rings_of_blowups#prop2){: data-lid="fm27j" }의 셋째 결과에 의하여 $c_q(\mathcal{E})\cap-$는 $c_q(\mathcal{E})\cap[Y]$를 곱하는 것이므로, [따름정리 5](#cor5){: data-lid="75n24" }에 의하여 이들의 total Chern class는 $1$과 degree가 $p$ 이상인 성분들의 합이다. $c$는 $K_0(Y)$의 덧셈을 곱으로 옮기므로 $F^pK_0(Y)$의 모든 원소가 이러한 꼴의 total Chern class를 갖고, 이러한 두 total Chern class를 곱하면 degree $p$ 성분은 더해진다. 즉 $c_p$는 $F^pK_0(Y)$에서 homomorphism이다. 같은 이유로 $F^{p+1}K_0(Y)$의 원소의 $c_p$는 $0$이다. 
2. [따름정리 5](#cor5){: data-lid="17qmd" }에 의하여 $c_p(\psi^p[V])=(-1)^{p-1}(p-1)![V]$이다. 따라서 $\psi^p\circ c_p\circ\psi^p=(-1)^{p-1}(p-1)!\psi^p$이고, $\psi^p$가 전사이므로 $\psi^p\circ c_p$에 대한 주장도 성립한다. $p=1,2$이면 $(p-1)!=1$이므로 $\psi^p$는 isomorphism이다. 
:::

$p=0$이면 $F^0K_0(Y)/F^1K_0(Y)$는 rank에 의하여 $\mathbb{Z}\cong A^0(Y)$와 같다. 따라서 $Y$가 smooth surface이면 $F^3K_0(Y)=0$이므로 $K_0(Y)$의 filtration의 quotient들은 정수계수에서 $A^0(Y)$, $A^1(Y)$, $A^2(Y)$이고, $K_0(Y)$의 원소는 그 rank와 $c_1$, $c_2$에 의하여 결정된다. 

$K_0(Y)$를 알고 있는 경우에는 이로부터 Chow group의 정보를 얻는다. Rank가 isomorphism $K_0(Y)\cong\mathbb{Z}$를 정의한다면 $p\geq1$에 대하여 $F^pK_0(Y)=0$이므로, [정리 6](#thm6){: data-lid="4sz8z" }에 의하여 $A^p(Y)$의 모든 원소는 $(p-1)!$을 곱하면 $0$이 되고 특히 

$$A^1(Y)=A^2(Y)=0$$

이다. Simply connected semisimple algebraic group $G$가 이 조건을 만족한다는 것이 알려져 있다. $p=3$에서는 $2A^3(G)=0$만을 얻는데, 이는 더 좋아질 수 없다. Marlin의 계산에 의하면 $G$가 $G_2$ 형일 때 $A^3(G)\cong\mathbb{Z}/2$이다. 이 경우 $\psi^3$은 $\mathbb{Z}/2$에서 $0$으로의 homomorphism이므로 단사가 아니다. 즉 $p=3$일 때 [정리 6](#thm6){: data-lid="3qomr" }의 인수 $(p-1)!=2$는 없앨 수 없고, Chow group은 $K$-group의 topological filtration보다 많은 torsion을 가질 수 있다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Jou]** J.-P. Jouanolou, *Riemann–Roch sans dénominateurs*, Inventiones Mathematicae 11 (1970), 15–26.  
**[Mar]** R. Marlin, *Anneaux de Chow des groupes algébriques SU(n), Sp(n), SO(n), Spin(n), G₂, F₄; torsion*, Comptes Rendus de l'Académie des Sciences, Série A 279 (1974), 119–122.  
**[Pod]** O. B. Podkopaev, *On the Grothendieck group of simply connected semisimple algebraic groups*, Journal of Mathematical Sciences 140 (2007), 729–736.
