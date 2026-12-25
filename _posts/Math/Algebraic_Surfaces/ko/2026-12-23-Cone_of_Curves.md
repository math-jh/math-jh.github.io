---
title: "Curve의 cone과 ample cone"
description: "Surface 위의 divisor가 ample인지를 교차수로 판정하는 Nakai–Moishezon 판정법과 Kleiman 판정법을 증명한다. 이어 curve들의 cone에서 canonical divisor와 음수로 만나는 extremal ray를 모두 분류하여 곡면의 cone 정리와 contraction 정리를 임의의 표수에서 증명하고, 몇 가지 surface의 cone을 계산한다."
excerpt: "Nakai–Moishezon과 Kleiman 판정법, cone 정리와 extremal ray의 contraction"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/cone_of_curves
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 5

published: false
---

앞선 글에서 minimal surface는 contract할 $(-1)$-curve가 없는 surface였고, canonical divisor $K_X$가 nef인지 아닌지에 따라 그 성질이 크게 달라졌다. $K_X$가 nef가 아니라는 것은 $K_X\cdot C<0$인 curve $C$가 있다는 것이지만, minimal surface에서 이러한 $C$는 $(-1)$-curve가 아니므로 앞선 글의 방법으로는 더 이상 할 수 있는 일이 없었다. 

이번 글에서는 curve를 하나씩 보는 대신 모든 curve의 numerical class가 생성하는 convex cone을 본다. 이 cone은 일반적으로 복잡하지만 $K_X$와 음수로 만나는 부분은 단순하여, 그 가장자리의 ray는 모두 $\mathbb{P}^1$의 class로 생성되고 각각에 대하여 그 ray에 속한 curve들만을 점으로 보내는 morphism이 존재한다. $(-1)$-curve의 contraction은 이러한 morphism의 한 종류이고, 나머지 종류가 $K_X$가 nef가 아닌 minimal surface를 설명한다. 

$\mathbb{K}$는 임의의 표수의 algebraically closed field이고, 표수에 대한 가정이 필요한 경우에는 따로 적는다. Surface는 $\mathbb{K}$ 위의 smooth projective connected surface이고, $K=K_X$로 적는다. 

## Nakai–Moishezon 판정법

$D$가 ample divisor이면 그 적당한 양의 배수는 very ample이므로, 모든 irreducible curve $C$에 대하여 $D\cdot C>0$이고 $D^2>0$이다. 이 section의 목표는 그 역을 증명하는 것이다. 우선 $D^2>0$이 section의 존재를 보장한다는 것을 확인한다. 

::: 보조정리 1
$X$를 surface, $D$를 $D^2>0$인 divisor라 하고, 어떤 ample divisor $A$에 대하여 $D\cdot A>0$이라 하자. 그럼 $n\rightarrow\infty$일 때 $h^0(X,nD)\rightarrow\infty$이다. 특히 $D$의 적당한 양의 배수는 curve와 linearly equivalent하다. 
:::
::: 증명
$n$이 충분히 크면 $(K-nD)\cdot A<0$이므로 $K-nD$는 effective divisor와 linearly equivalent하지 않고, Serre duality에 의하여 $h^2(X,nD)=h^0(X,K-nD)=0$이다. 따라서 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="piatr" }로부터

$$h^0(X,nD)\geq\rchi(\mathcal{O}_X(nD))=\frac{n^2D^2-nD\cdot K}{2}+\rchi(\mathcal{O}_X)$$

이고, $D^2>0$이므로 우변은 무한히 커진다. $h^0(X,nD)\geq2$이면 $nD$는 effective divisor와 linearly equivalent하고, $nD\cdot A>0$이므로 이는 $0$이 아니다. 
:::

이제 $D$를 curve로 보고, $\mathcal{O}_X(nD)$의 section을 $D$ 위에서 찾은 뒤 $X$로 확장하려 한다. $D$는 reducible이거나 nonreduced일 수 있으므로 다음의 보조정리가 필요하다. 

::: 보조정리 2
$C$를 surface $X$ 위의 curve, $C_1,\ldots,C_r$을 그 irreducible component들이라 하자. 그럼 $C$에만 의존하는 정수 $d_0$이 존재하여, $C$ 위의 line bundle $\mathcal{N}$의 각 $C_i$의 normalization으로의 pullback의 degree가 모두 $d_0$ 이상이면 $H^1(C,\mathcal{N})=0$이고 $\mathcal{N}$은 globally generated이다. 
:::
::: 증명
**$C$가 irreducible인 경우의 vanishing.** $\Gamma$를 irreducible curve, $\nu:\Gamma^\nu\rightarrow\Gamma$를 그 normalization이라 하고, $\mathfrak{c}\subseteq\mathcal{O}_\Gamma$를 $\nu_\ast\mathcal{O}_{\Gamma^\nu}/\mathcal{O}_\Gamma$의 annihilator라 하자. 이 quotient는 유한개의 점에서만 $0$이 아니므로 $\mathfrak{c}\neq0$이다. 또 $\mathfrak{c}$는 $\nu_\ast\mathcal{O}_{\Gamma^\nu}$의 ideal이기도 하므로, $\Gamma^\nu$ 위의 effective divisor $\Delta$에 대하여 $\mathfrak{c}=\nu_\ast\mathcal{O}_{\Gamma^\nu}(-\Delta)$이다. $\Gamma$ 위의 line bundle $\mathcal{M}$에 대하여 projection formula로부터

$$0\rightarrow\nu_\ast\bigl(\nu^\ast\mathcal{M}(-\Delta)\bigr)\rightarrow\mathcal{M}\rightarrow\mathcal{M}/\mathfrak{c}\mathcal{M}\rightarrow0$$

은 exact이고, 오른쪽 항은 유한개의 점에서만 $0$이 아니므로 $H^1$이 $0$이다. 따라서 $H^1(\Gamma^\nu,\nu^\ast\mathcal{M}(-\Delta))\rightarrow H^1(\Gamma,\mathcal{M})$은 전사이고, $\deg\nu^\ast\mathcal{M}>2g(\Gamma^\nu)-2+\deg\Delta$이면 $H^1(\Gamma,\mathcal{M})=0$이다. 

**일반적인 $C$의 vanishing.** $C=\Gamma_1+\cdots+\Gamma_m$이라 하자. 여기서 각각의 $\Gamma_j$는 $C_i$들 가운데 하나이고 같은 것이 반복될 수 있다. $D_0=0$, $D_j=\Gamma_1+\cdots+\Gamma_j$라 하면 exact sequence

$$0\rightarrow\mathcal{O}_{\Gamma_j}(-D_{j-1})\rightarrow\mathcal{O}_{D_j}\rightarrow\mathcal{O}_{D_{j-1}}\rightarrow0$$

이 존재한다. 여기에 $\mathcal{N}$을 tensor하면, $\mathcal{N}$의 $C_i$들에서의 degree가 충분히 클 때 각 $j$에 대하여 왼쪽 항의 $H^1$이 $0$이다. 따라서 $j$에 대한 귀납법으로 $H^1(D_j,\mathcal{N}\vert_{D_j})=0$이고, 특히 $H^1(C,\mathcal{N})=0$이다. 이를 위해 충분한 degree의 하한을 $d_1$이라 하자. 

**Global generation.** $X$ 위의 very ample divisor $A$를 고정하고 $x\in C$라 하자. 각 $C_i$에서 $x$가 아닌 점 $x_i$를 고르면, $\mathbb{K}$가 무한하므로 $x$를 지나면서 어떤 $x_i$도 지나지 않는 $\lvert A\rvert$의 원소가 존재한다. 이를 정의하는 section의 restriction $s\in H^0(C,\mathcal{O}_C(A))$는 $x$에서 소멸하고 어떤 $C_i$에서도 항등적으로 $0$이 아니다. $C$의 associated point는 $C_i$들의 generic point뿐이므로 $s$는 nonzerodivisor이고, $x$의 ideal sheaf $\mathcal{I}_x\subset\mathcal{O}_C$에 대하여

$$0\rightarrow\mathcal{O}_C(-A)\xrightarrow{s}\mathcal{I}_x\rightarrow\mathcal{Q}\rightarrow0$$

은 exact이고 $\mathcal{Q}$는 유한개의 점에서만 $0$이 아니다. $d_0=d_1+\max_iA\cdot C_i$라 하자. $\mathcal{N}$의 degree들이 $d_0$ 이상이면 $H^1(C,\mathcal{N}(-A))=0$이므로 $H^1(C,\mathcal{I}_x\otimes\mathcal{N})=0$이고, 따라서 $H^0(C,\mathcal{N})\rightarrow\mathcal{N}\otimes\kappa(x)$는 전사이다. $d_0$은 $x$에 의존하지 않으므로 $\mathcal{N}$은 globally generated이다. 
:::

::: 정리 3 (Nakai–Moishezon)
Surface $X$ 위의 divisor $D$가 ample인 것은, $D^2>0$이고 모든 irreducible curve $C$에 대하여 $D\cdot C>0$인 것과 동치이다. 
:::
::: 증명
한 방향은 이미 보았으므로 $D$가 두 조건을 만족한다고 하자. $X$ 위의 very ample divisor $A$를 curve로 택하면 $D\cdot A>0$이므로, [보조정리 1](#lem1){: data-lid="7phuy" }에 의하여 $D$의 적당한 양의 배수는 curve와 linearly equivalent하다. $D$를 이 배수로 바꾸어도 가정과 결론이 변하지 않으므로 ([\[스킴\] §인자와 선형계, ⁋명제 19](/ko/math/scheme_theory/divisors_and_linear_systems#prop19){: data-lid="rovuf" }) $D$ 자신이 curve라 가정하자. 

$n\geq1$에 대하여 exact sequence

$$0\rightarrow\mathcal{O}_X((n-1)D)\rightarrow\mathcal{O}_X(nD)\rightarrow\mathcal{O}_D(nD)\rightarrow0$$

을 생각하자. $D$의 각 component $C_i$에서 $\mathcal{O}_D(nD)$의 degree는 $nD\cdot C_i$이고 이는 $n$과 함께 무한히 커진다. 따라서 [보조정리 2](#lem2){: data-lid="4sux0" }에 의하여 충분히 큰 모든 $n$에 대하여 $H^1(D,\mathcal{O}_D(nD))=0$이고 $\mathcal{O}_D(nD)$는 globally generated이다. 그럼 이러한 $n$에 대하여 $H^1(X,(n-1)D)\rightarrow H^1(X,nD)$는 전사이므로 $h^1(X,nD)$는 $n$에 대하여 감소하고, 이는 음이 아닌 정수이므로 언젠가 일정해진다. 그 뒤로는 위의 전사가 isomorphism이고, 따라서

$$H^0(X,\mathcal{O}_X(nD))\rightarrow H^0(D,\mathcal{O}_D(nD))$$

가 전사이다. 우변이 $\mathcal{O}_D(nD)$를 생성하므로 $\lvert nD\rvert$는 $D$ 위에 base point를 갖지 않는다. $D$를 정의하는 section의 $n$제곱은 $D$ 밖에서 소멸하지 않으므로 $\lvert nD\rvert$는 basepoint-free이고, $\psi^\ast\mathcal{O}(1)\cong\mathcal{O}_X(nD)$인 morphism $\psi:X\rightarrow\mathbb{P}^N$을 정의한다. 

$\psi$가 irreducible curve $C$를 한 점으로 보내면 $nD\cdot C=\deg\psi^\ast\mathcal{O}(1)\vert_C=0$이므로 가정에 모순이다. 따라서 $\psi$의 모든 fiber는 유한하고, $\psi$는 proper이므로 finite이다. $X$ 위의 coherent sheaf $\mathcal{F}$에 대하여 [\[스킴\] §스킴의 층 코호몰로지, ⁋따름정리 4](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#cor4){: data-lid="3z6op" }와 projection formula로부터

$$H^i(X,\mathcal{F}\otimes\mathcal{O}_X(knD))\cong H^i(\mathbb{P}^N,(\psi_\ast\mathcal{F})(k))$$

이고, $i>0$이고 $k$가 충분히 크면 우변은 $0$이다. ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 10](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm10){: data-lid="32p3t" }) 그러므로 [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 13](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm13){: data-lid="rthum" }에 의하여 $nD$는 ample이고, $D$도 ample이다. 
:::

특히 divisor가 ample인지는 그 numerical equivalence class에만 의존한다. 

## Curve의 cone과 nef cone

Surface에서는 divisor와 curve가 같은 차원의 대상이므로 둘을 같은 공간에 놓을 수 있다. $N^1(X)=\Num(X)\otimes\mathbb{R}$이라 하자. 이는 $\rho(X)$차원의 real vector space이고, 그 위의 intersection form은 nondegenerate하며 signature는 $(1,\rho(X)-1)$이다. ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="6aqr6" }) Irreducible curve $C$의 class를 $[C]$로, $z,w\in N^1(X)$의 intersection number를 $z\cdot w$로 적는다. 

::: 정의 4
Surface $X$에 대하여 $N^1(X)$의 다음 convex cone들을 정의한다. 

1. $\operatorname{NE}(X)$는 irreducible curve들의 class의 음이 아닌 real coefficient를 갖는 linear combination들의 집합이고, $\overline{\operatorname{NE}}(X)$는 그 closure이다. 이를 $X$의 *cone of curves*라 부른다. 
2. *Nef cone* $\operatorname{Nef}(X)$는 모든 irreducible curve $C$에 대하여 $D\cdot C\geq0$인 $D\in N^1(X)$들의 집합이다. 
3. *Ample cone* $\operatorname{Amp}(X)$는 ample divisor들의 class의 양의 real coefficient를 갖는 linear combination들의 집합이다. 
:::

$\operatorname{Nef}(X)$는 정의에 의하여 $\overline{\operatorname{NE}}(X)$의 모든 원소와 음이 아닌 수로 만나는 class들의 cone, 곧 $\overline{\operatorname{NE}}(X)$의 dual cone이고, 특히 closed이다. $\operatorname{NE}(X)$는 closed일 필요가 없으므로 closure를 취해야 하며, 이것이 필요하다는 것은 뒤의 [예시 8](#ex8){: data-lid="fcvwk" }에서 볼 것이다. 

::: 보조정리 5
Surface $X$에 대하여 다음이 성립한다. 

1. $\operatorname{Amp}(X)$는 $N^1(X)$의 open subset이다. 
2. $A\in\operatorname{Amp}(X)$이고 $0\neq z\in\overline{\operatorname{NE}}(X)$이면 $A\cdot z>0$이다. 
3. $A\in\operatorname{Amp}(X)$이고 $c>0$이면 $\{z\in\overline{\operatorname{NE}}(X)\mid A\cdot z\leq c\}$는 compact이다. 특히 $\overline{\operatorname{NE}}(X)$는 직선을 포함하지 않는다. 
:::
::: 증명
1. $\Num(X)\otimes\mathbb{Q}$의 basis를 이루는 divisor $D_1,\ldots,D_\rho$를 고정하자. $A$가 ample divisor이면 충분히 큰 정수 $m$에 대하여 $mA\pm D_j$는 모두 ample이고 ([\[대수다양체\] §사영공간의 코호몰로지, ⁋명제 13](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#prop13){: data-lid="f13oq" }), 따라서 $A\pm\frac{1}{m}D_j\in\operatorname{Amp}(X)$이다. 이들의 convex hull은 $A$의 근방을 포함하고 $\operatorname{Amp}(X)$는 convex이므로 $A$는 interior point이다. 일반적인 원소 $\sum a_iA_i$에 대해서는 $a_1A_1$의 근방을 $\sum_{i\geq2}a_iA_i$만큼 평행이동하면 된다. 

2. $A\cdot z\geq0$은 분명하다. $A\cdot z=0$이라 하자. Intersection form은 nondegenerate이므로 $D\cdot z<0$인 $D\in N^1(X)$가 존재한다. 1에 의하여 충분히 작은 $\varepsilon>0$에 대하여 $A+\varepsilon D\in\operatorname{Amp}(X)$이지만 $(A+\varepsilon D)\cdot z<0$이므로 모순이다. 

3. 1에 의하여 $A\pm\varepsilon D_j\in\operatorname{Amp}(X)$인 $\varepsilon>0$이 존재한다. 그럼 주어진 집합의 원소 $z$에 대하여 $\lvert D_j\cdot z\rvert\leq(A\cdot z)/\varepsilon\leq c/\varepsilon$이다. $z\mapsto(D_j\cdot z)_j$는 $N^1(X)$의 좌표를 정의하므로 이 집합은 bounded이고, closed이므로 compact이다. $z$와 $-z$가 모두 $\overline{\operatorname{NE}}(X)$에 속하면 2에 의하여 $z=0$이다. 
:::

$A$를 ample divisor라 하고

$$\operatorname{Pos}(X)=\{z\in N^1(X)\mid z^2>0,z\cdot A>0\}$$

이라 하자. $z,w\in\operatorname{Pos}(X)$를 $z=aA+z'$, $w=bA+w'$으로 적고 $z',w'$은 $A$와 orthogonal하다고 하면, $a,b>0$이고 $-z'^2<a^2A^2$, $-w'^2<b^2A^2$이다. $A$의 orthogonal complement에서 intersection form은 negative definite이므로 Cauchy–Schwarz inequality에 의하여

$$z\cdot w=abA^2+z'\cdot w'\geq abA^2-\sqrt{z'^2w'^2}>0\tag{1}$$

이다. 따라서 $\operatorname{Pos}(X)$는 convex cone이고 $A$의 선택에 의존하지 않으며, 그 closure는 $z^2\geq0$이고 $z\cdot A\geq0$인 $z$들의 집합이다. 또 negative definite인 부분공간의 차원이 $\rho(X)-1$이므로 $N^1(X)$는 intersection form이 항등적으로 $0$인 $2$차원 부분공간을 갖지 않는다. 즉

$$z^2=w^2=z\cdot w=0\implies\text{$z$와 $w$는 linearly dependent}\tag{2}$$

이다. 

::: 명제 6
Surface $X$에 대하여 $\operatorname{Pos}(X)\subseteq\operatorname{NE}(X)$이고, 모든 $D\in\operatorname{Nef}(X)$는 $D^2\geq0$을 만족한다. 따라서

$$\operatorname{Amp}(X)\subseteq\operatorname{Nef}(X)\subseteq\overline{\operatorname{Pos}(X)}\subseteq\overline{\operatorname{NE}}(X)$$

이다. 
:::
::: 증명
$\operatorname{Pos}(X)$는 open이므로 그 임의의 원소는 $\operatorname{Pos}(X)$에 속하는 rational class들의 양의 real coefficient를 갖는 linear combination이다. Rational class $z\in\operatorname{Pos}(X)$의 적당한 양의 배수는 $D^2>0$이고 $D\cdot A>0$인 divisor $D$의 class이므로, [보조정리 1](#lem1){: data-lid="lqj26" }에 의하여 $z\in\operatorname{NE}(X)$이다. 이로부터 첫째 주장을 얻는다. 

둘째 주장을 우선 nef divisor $D$에 대하여 보이자. $A$를 ample divisor라 하고, 결론에 반하여 $D^2<0$이라 하자. 이차식

$$P(t)=(D+tA)^2=D^2+2tD\cdot A+t^2A^2$$

은 $P(0)<0$이므로 $P(t_0)=0$인 $t_0>0$이 정확히 하나 존재한다. $t>t_0$이 rational이면 $P(t)>0$이고 모든 irreducible curve $C$에 대하여 $(D+tA)\cdot C\geq tA\cdot C>0$이므로, [정리 3](#thm3){: data-lid="h3g5s" }에 의하여 $D+tA$의 적당한 양의 배수는 ample divisor이다. 이 배수를 다시 키우면 curve와 linearly equivalent하므로 $D\cdot(D+tA)\geq0$이고, $t\rightarrow t_0$을 취하면 $D\cdot(D+t_0A)\geq0$이다. 그럼

$$0=P(t_0)=D\cdot(D+t_0A)+t_0A\cdot(D+t_0A)\geq t_0^2A^2>0$$

이므로 모순이다. 

이제 $D\in\operatorname{Nef}(X)$를 임의의 원소라 하자. $t>0$에 대하여 $D+tA$의 근방 $D+t\operatorname{Amp}(X)$는 $\operatorname{Nef}(X)$에 포함되므로, $D+tA$는 $\operatorname{Nef}(X)$에 속하는 rational class들의 극한이다. 따라서 $(D+tA)^2\geq0$이고, $t\rightarrow0$을 취하면 $D^2\geq0$이다. $D\cdot A\geq0$이므로 $D\in\overline{\operatorname{Pos}(X)}$이다. 나머지 두 포함은 각각 정의와 첫째 주장에서 나온다. 
:::

이로부터 앞선 글의 minimal surface에 대하여 한 가지 사실을 바로 얻는다. $K_X$가 nef이면 $K_X^2\geq0$이다. 

::: 정리 7 (Kleiman)
Surface $X$에 대하여 다음이 성립한다. 

1. $z\in N^1(X)$가 $\overline{\operatorname{NE}}(X)$에 속하는 것은 모든 $D\in\operatorname{Nef}(X)$에 대하여 $D\cdot z\geq0$인 것과 동치이다. 
2. $\operatorname{Amp}(X)$는 $\operatorname{Nef}(X)$의 interior이고, $\operatorname{Nef}(X)$는 $\operatorname{Amp}(X)$의 closure이다. 
3. $D\in N^1(X)$가 $\operatorname{Amp}(X)$에 속하는 것은 모든 $0\neq z\in\overline{\operatorname{NE}}(X)$에 대하여 $D\cdot z>0$인 것과 동치이다. $D$가 divisor의 class이면 이는 $D$가 ample인 것과도 동치이다. 
:::
::: 증명
1. $\operatorname{Nef}(X)$는 $\overline{\operatorname{NE}}(X)$의 dual cone이고, 유한차원 real vector space에서 closed convex cone은 그 dual cone의 dual cone과 같다. 

2. $\operatorname{Amp}(X)$는 $\operatorname{Nef}(X)$에 포함되는 open subset이므로 interior에 포함된다. 거꾸로 $D$가 $\operatorname{Nef}(X)$의 interior에 속한다고 하자. $D$는 interior에 속하는 rational class들의 양의 linear combination이므로 $D$가 rational이라 가정해도 좋다. Ample divisor $A$에 대하여 충분히 작은 rational number $\delta>0$을 택하면 $D-\delta A$는 nef이다. 그럼 모든 irreducible curve $C$에 대하여 $D\cdot C\geq\delta A\cdot C>0$이고, [명제 6](#prop6){: data-lid="5duua" }에 의하여

    $$D^2=(D-\delta A)^2+2\delta(D-\delta A)\cdot A+\delta^2A^2\geq\delta^2A^2>0$$

    이다. 따라서 [정리 3](#thm3){: data-lid="fzw2q" }에 의하여 $D$의 적당한 양의 배수는 ample이고 $D\in\operatorname{Amp}(X)$이다. 또 $D\in\operatorname{Nef}(X)$이면 $t>0$에 대하여 $D+tA$는 $\operatorname{Nef}(X)$의 interior에 속하므로 $\operatorname{Amp}(X)$에 속하고, $D$는 이들의 극한이다. 

3. $D\in\operatorname{Amp}(X)$이면 [보조정리 5](#lem5){: data-lid="r19rq" }에 의하여 조건이 성립한다. 거꾸로 조건이 성립한다고 하고 ample divisor $A$를 택하자. $D$는 compact set $\{z\in\overline{\operatorname{NE}}(X)\mid A\cdot z=1\}$에서 양의 최솟값을 가지므로, 충분히 작은 $\varepsilon>0$에 대하여 $D-\varepsilon A$는 이 집합에서 음이 아니고 따라서 nef이다. 그럼 $D=(D-\varepsilon A)+\varepsilon A$는 $\operatorname{Nef}(X)$의 interior에 속하고, 2에 의하여 $D\in\operatorname{Amp}(X)$이다. $D$가 $\operatorname{Amp}(X)$에 속하는 divisor의 class이면 $D^2>0$이고 모든 irreducible curve와 양수로 만나므로 [정리 3](#thm3){: data-lid="09tyl" }에 의하여 ample이다. 
:::

셋째 결과에서 $\overline{\operatorname{NE}}(X)$ 대신 irreducible curve들에 대한 조건 $D\cdot C>0$만을 요구해서는 충분하지 않다. 

::: 예시 8
$B$를 타원곡선이라 하고 $X=B\times B$라 하자. $X$는 commutative algebraic group이고 $K_X\sim0$이다. $u\in X$에 의한 translation을 $\tau_u:X\rightarrow X$라 하자. Divisor $C,D$에 대하여 $D\cdot\tau_u^\ast C$는 $u$에 의존하지 않는다. [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋정의 1](/ko/math/algebraic_varieties/riemann_roch_surfaces#def1){: data-lid="1af0c" }의 네 항은 각각 $X\times X$ 위의 한 line bundle을 $X\times\{u\}$로 제한한 것의 Euler characteristic이고, $X$가 connected이므로 이는 $u$에 대하여 일정하기 때문이다. ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="uv5i2" }) 즉 $\tau_u^\ast C\equiv C$이다. $C$가 irreducible curve이면 $C$의 한 점을 $C$ 밖의 점으로 옮기는 translation이 존재하므로, 적당한 $u$에 대하여 $\tau_u^\ast C\neq C$이고

$$C^2=C\cdot\tau_u^\ast C\geq0$$

이다. 따라서 모든 irreducible curve의 class는 $\overline{\operatorname{Pos}(X)}$에 속하고, [명제 6](#prop6){: data-lid="3swze" }에 의하여 $\overline{\operatorname{NE}}(X)=\overline{\operatorname{Pos}(X)}$이다. (1)에 의하여 $\overline{\operatorname{Pos}(X)}$의 두 원소의 intersection number는 음이 아니므로, 다시 [명제 6](#prop6){: data-lid="w92yn" }으로부터

$$\overline{\operatorname{NE}}(X)=\operatorname{Nef}(X)=\overline{\operatorname{Pos}(X)}$$

을 얻는다. 이는 부등식 $z^2\geq0$으로 정의되는 둥근 cone이다. 

두 projection의 fiber의 class를 $f_1,f_2$, diagonal의 class를 $\Delta$라 하자. 이 세 curve의 self-intersection number는 $0$이고 서로 다른 둘의 intersection number는 $1$이므로, intersection matrix

$$\begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}$$

의 행렬식은 $2$이다. 따라서 이들은 linearly independent이고 $\rho(X)\geq3$이다. $z=z_1+z_2$이고 $z^2=0$, $z_1,z_2\in\overline{\operatorname{Pos}(X)}$이면 $z_1^2+2z_1\cdot z_2+z_2^2=0$의 각 항이 음이 아니므로 모두 $0$이고, (2)에 의하여 $z_1,z_2$는 $z$의 배수이다. 즉 $z^2=0$을 만족하는 ray는 어느 것도 다른 원소들의 합으로 얻을 수 없고, $\rho(X)\geq3$이면 이러한 ray는 무한히 많다. 그러므로 $\overline{\operatorname{NE}}(X)$는 유한개의 원소로 생성되지 않는다. 

이제

$$z=f_1+\sqrt{2}f_2+(\sqrt{2}-2)\Delta$$

라 하자. $z^2=2\bigl(\sqrt{2}+(\sqrt{2}-2)(1+\sqrt{2})\bigr)=0$이고 $z\cdot(f_1+f_2)=3\sqrt{2}-3>0$이므로 $z\in\operatorname{Nef}(X)$이다. Irreducible curve $C$가 $z\cdot C=0$을 만족한다고 하자. $C^2>0$이면 $C$의 orthogonal complement는 negative definite이므로 $z^2=0$에 모순이다. 따라서 $C^2=0$이고, (2)에 의하여 $[C]$는 $z$의 배수이다. 그러나 $z$의 계수 $1$과 $\sqrt{2}$의 비가 rational이 아니므로 $z$의 $0$이 아닌 배수는 rational class일 수 없다. 따라서 $z$는 모든 irreducible curve와 양수로 만나지만, $z\in\overline{\operatorname{NE}}(X)$이고 $z\cdot z=0$이므로 $\operatorname{Amp}(X)$에 속하지 않는다. 
:::

## Extremal ray

$\overline{\operatorname{NE}}(X)$는 직선을 포함하지 않는 closed convex cone이므로, 그 모양은 가장자리의 ray들로 결정된다. 

::: 정의 9
$V$를 유한차원 real vector space, $\mathcal{C}\subseteq V$를 closed convex cone이라 하자. $0\neq z\in\mathcal{C}$에 대하여 ray $R=\mathbb{R}_{\geq0}z$가 조건

$$z_1,z_2\in\mathcal{C},\quad z_1+z_2\in R\implies z_1,z_2\in R$$

을 만족하면 $R$을 $\mathcal{C}$의 *extremal ray*라 부른다. 
:::

$A$를 ample divisor라 하면 [보조정리 5](#lem5){: data-lid="gnn5w" }에 의하여 $\{z\in\overline{\operatorname{NE}}(X)\mid A\cdot z=1\}$은 compact convex set이고, 그 extreme point들이 정확히 $\overline{\operatorname{NE}}(X)$의 extremal ray들에 대응한다. 유한차원에서 compact convex set은 그 extreme point들의 convex hull이므로, $\overline{\operatorname{NE}}(X)$의 모든 원소는 유한개의 extremal ray의 원소들의 합이다. 

Extremal ray는 closure의 원소일 뿐이므로 curve의 class를 포함한다는 보장이 없다. [예시 8](#ex8){: data-lid="a5syn" }의 $z$는 어떤 curve의 class도 포함하지 않는 extremal ray를 생성한다. 다음 보조정리는 curve의 class를 찾는 방법을 준다. 

::: 보조정리 10
$C$를 surface $X$ 위의 irreducible curve라 하자. 

1. 임의의 $z\in\overline{\operatorname{NE}}(X)$는 $a\geq0$과 $w\cdot C\geq0$인 $w\in\overline{\operatorname{NE}}(X)$에 대하여 $z=a[C]+w$로 적을 수 있다. 
2. $z$가 $\overline{\operatorname{NE}}(X)$의 extremal ray $R$을 생성하고 $z\cdot C<0$이면, $R=\mathbb{R}_{\geq0}[C]$이고 $C^2<0$이다. 
3. $C^2<0$이면 $\mathbb{R}_{\geq0}[C]$는 $\overline{\operatorname{NE}}(X)$의 extremal ray이다. 
:::
::: 증명
1. $z$로 수렴하는 $\operatorname{NE}(X)$의 수열 $z_n$을 택하고, $z_n=a_n[C]+w_n$으로 적자. 여기서 $a_n\geq0$이고 $w_n$은 $C$가 아닌 irreducible curve들의 음이 아닌 linear combination이므로 $w_n\cdot C\geq0$이다. Ample divisor $A$에 대하여 $a_nA\cdot C\leq A\cdot z_n$이므로 $a_n$은 bounded이고, 부분수열을 택하여 $a_n\rightarrow a$라 할 수 있다. 그럼 $w=z-a[C]$는 $w_n$의 극한이므로 원하는 성질을 갖는다. 

2. 1과 같이 $z=a[C]+w$로 적으면 $0>z\cdot C=aC^2+w\cdot C\geq aC^2$이므로 $a>0$이고 $C^2<0$이다. $R$이 extremal이므로 $a[C]\in R$이다. 

3. $z_1,z_2\in\overline{\operatorname{NE}}(X)$이고 $z_1+z_2=c[C]$, $c\geq0$이라 하자. 1과 같이 $z_i=a_i[C]+w_i$로 적으면 $w_1+w_2=c'[C]$, $c'=c-a_1-a_2$이다. $C$와의 intersection number를 취하면 $c'C^2\geq0$이므로 $c'\leq0$이고, ample divisor와의 intersection number를 취하면 $c'\geq0$이다. 따라서 $c'=0$이고 $w_1+w_2=0$이므로, [보조정리 5](#lem5){: data-lid="fwygr" }에 의하여 $w_1=w_2=0$이다. 
:::

이제 $K$와 음수로 만나는 extremal ray를 모두 찾는다. 증명에서 가장 미묘한 부분은 $z^2=0$인 경우에 ray가 rational class를 포함한다는 것이다. 이 경우 $z$의 배수를 $\Num(X)$의 원소로 근사하면, 그 원소는 Riemann–Roch 정리에 의하여 effective이면서 $z$와 음수로 만나게 할 수 있어 모순이 생긴다. 

::: 정리 11
$X$를 surface, $R$을 $K\cdot R<0$인 $\overline{\operatorname{NE}}(X)$의 extremal ray라 하자. 그럼 다음 중 정확히 하나가 성립한다. 

1. $(-1)$-curve $C$가 존재하여 $R=\mathbb{R}_{\geq0}[C]$이다. 
2. $C\cong\mathbb{P}^1$이고 $C^2=0$, $K\cdot C=-2$인 curve $C$가 존재하여 $R=\mathbb{R}_{\geq0}[C]$이다. 
3. $\rho(X)=1$이고 $-K$는 ample이다. 
:::
::: 증명
$R=\mathbb{R}_{\geq0}z$인 $z$를 고정하자. 세 경우에 $z^2$은 각각 음수, $0$, 양수이므로 많아야 하나만이 성립한다. $z^2$의 부호에 따라 나누어 생각한다. 

**$z^2>0$인 경우.** Ample divisor $A$에 대하여 $z\cdot A>0$이므로 $z\in\operatorname{Pos}(X)$이고, [명제 6](#prop6){: data-lid="6ob47" }에 의하여 $z$는 $\overline{\operatorname{NE}}(X)$의 interior에 속한다. 임의의 $w\in N^1(X)$와 충분히 작은 $\varepsilon>0$에 대하여 $z\pm\varepsilon w\in\overline{\operatorname{NE}}(X)$이고 이들의 합은 $2z\in R$이므로 $w$는 $z$의 배수이다. 따라서 $\rho(X)=1$이다. $K\cdot z<0$이므로 $-K$는 $A$의 양의 배수와 numerically equivalent하고, [정리 3](#thm3){: data-lid="wxekt" }에 의하여 ample이다. 

**$z^2<0$인 경우.** $z$는 effective curve들의 class의 음이 아닌 linear combination $z_n$들의 극한이고 $z\cdot z_n\rightarrow z^2<0$이므로, $z\cdot C<0$인 irreducible curve $C$가 존재한다. [보조정리 10](#lem10){: data-lid="w9gm1" }에 의하여 $R=\mathbb{R}_{\geq0}[C]$이고 $C^2<0$이다. $K\cdot C<0$이므로 [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="o1h2s" }에 의하여 $C$는 $(-1)$-curve이다. 

**$z^2=0$인 경우의 rationality.** $z\cdot C<0$인 irreducible curve $C$가 있으면 [보조정리 10](#lem10){: data-lid="2sf7n" }에 의하여 $z^2<0$이 되므로, $z$는 nef이다. $a=-K\cdot z>0$이라 하자. 다음을 먼저 보인다. $\Num(X)$의 원소의 열 $N_i$와 정수의 열 $m_i\rightarrow\infty$에 대하여 $\eta_i=N_i-m_iz$가 bounded이면

$$\text{충분히 큰 모든 $i$에 대하여}\quad\eta_i\cdot z\geq0\quad\text{또는}\quad\eta_i\cdot z<-\frac{a}{4}\tag{3}$$

이다. 실제로 $z^2=0$이므로

$$N_i\cdot(N_i-K)=m_i(a+2\eta_i\cdot z)+\eta_i\cdot(\eta_i-K)$$

이고, $\eta_i\cdot z\geq-a/4$이면 이는 $m_ia/2$에 bounded인 항을 더한 것 이상이다. 따라서 $i$가 충분히 크면 Riemann–Roch 정리에 의하여 $N_i$를 class로 갖는 divisor $D_i$에 대하여 $\rchi(\mathcal{O}_X(D_i))>0$이다. 한편 $(K-D_i)\cdot z=-a-\eta_i\cdot z\leq-3a/4<0$이고 $z$는 nef이므로 $h^2(X,D_i)=h^0(X,K-D_i)=0$이다. 그러므로 $h^0(X,D_i)>0$이고, 다시 $z$가 nef이므로 $0\leq D_i\cdot z=\eta_i\cdot z$이다. 

$N^1(X)/\Num(X)$는 compact이므로 $z,2z,3z,\ldots$의 image는 수렴하는 부분수열을 갖는다. 그 항들의 차를 취하면 $m_i\rightarrow\infty$이고 $\eta_i=N_i-m_iz\rightarrow0$인 $N_i\in\Num(X)$와 정수 $m_i$를 얻는다. (3)에 의하여 충분히 큰 $i$에 대하여 $\eta_i\cdot z\geq0$이다. 만일 $0<\eta_i\cdot z<a/4$인 $i$가 임의로 큰 곳에 존재한다면, 그러한 $i$를 충분히 크게 하나 고정하고 $j\rightarrow\infty$에 대하여 $N_j-N_i=(m_j-m_i)z+(\eta_j-\eta_i)$를 생각하자. $j$가 충분히 크면

$$-\frac{a}{4}<-\eta_i\cdot z\leq(\eta_j-\eta_i)\cdot z<0$$

이므로 (3)에 모순이다. 따라서 충분히 큰 모든 $i$에 대하여 $\eta_i\cdot z=0$이고, $N_i\cdot z=0$, $N_i^2=\eta_i^2\rightarrow0$이다. $N_i^2$은 정수이므로 충분히 큰 $i$에 대하여 $N_i^2=0$이고, (2)에 의하여 $N_i$는 $z$의 배수이다. $m_i\rightarrow\infty$이고 $\eta_i\rightarrow0$이므로 이는 양의 배수이다. 즉 $R$은 어떤 divisor $L$의 class를 포함하고, $L$은 nef이며 $L^2=0$, $K\cdot L<0$이다. 

**$z^2=0$인 경우의 curve.** $(K-nL)\cdot L=K\cdot L<0$이고 $L$은 nef이므로 모든 $n\geq1$에 대하여 $h^2(X,nL)=h^0(X,K-nL)=0$이고

$$h^0(X,nL)\geq\rchi(\mathcal{O}_X(nL))=-\frac{n}{2}K\cdot L+\rchi(\mathcal{O}_X)$$

이다. 따라서 $h^0(X,nL)\geq2$인 $n$이 존재한다. $\lvert nL\rvert$의 fixed component들의 합을 $Z\geq0$이라 하고, 이를 뺀 linear system을 $\mathfrak{d}$라 하자. $M\in\mathfrak{d}$라 하면 $[M]+[Z]=n[L]\in R$이므로 $[M]\in R$이고 $M^2=0$이다. $\mathfrak{d}$는 fixed component를 갖지 않으므로 [§Rational map의 해소, ⁋명제 1](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#prop1){: data-lid="ylygb" }에 의하여 공통의 component를 갖지 않는 두 원소 $M_0,M_1\in\mathfrak{d}$가 존재한다. $M_0\cdot M_1=0$이므로 이들은 만나지 않고, morphism

$$\psi:X\rightarrow\mathbb{P}^1,\qquad\psi^\ast\mathcal{O}(1)\cong\mathcal{O}_X(M_0)\tag{4}$$

을 정의한다. $C$를 $M_0$의 임의의 component라 하자. $[M_0]\in R$이고 $R$이 extremal이므로 $[C]\in R$이고, 따라서 $R=\mathbb{R}_{\geq0}[C]$, $C^2=0$, $K\cdot C<0$이다. $2p_a(C)-2=C^2+K\cdot C<0$이므로 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="8y6oz" }에 의하여 $C\cong\mathbb{P}^1$이고 $K\cdot C=-2$이다. 
:::

## Cone 정리와 rationality 정리

[정리 11](#thm11){: data-lid="4uljl" }에 의하여 $K$와 음수로 만나는 extremal ray는 모두 curve의 class로 생성된다. 이 class들은 intersection number가 작은 정수로 제한되어 있으므로 discrete하게 분포하고, 이로부터 $\overline{\operatorname{NE}}(X)$의 이 부분의 모양을 알 수 있다. $\rho(X)=1$이면 $\overline{\operatorname{NE}}(X)$는 하나의 ray이므로 $\rho(X)\geq2$인 경우만 생각한다. $D\in N^1(X)$에 대하여 $\overline{\operatorname{NE}}(X)_{D\geq0}=\{z\in\overline{\operatorname{NE}}(X)\mid D\cdot z\geq0\}$으로 적는다. 

::: 정리 12 (곡면의 cone 정리)
$X$를 $\rho(X)\geq2$인 surface라 하자. 그럼 많아야 가산개의 curve $C_i\cong\mathbb{P}^1$이 존재하여 $K\cdot C_i\in\{-1,-2\}$이고, 다음이 성립한다. 

1. $\mathbb{R}_{\geq0}[C_i]$들은 $K$와 음수로 만나는 $\overline{\operatorname{NE}}(X)$의 서로 다른 extremal ray 전부이고

    $$\overline{\operatorname{NE}}(X)=\overline{\operatorname{NE}}(X)_{K\geq0}+\sum_i\mathbb{R}_{\geq0}[C_i]$$

    이다. 
2. 임의의 ample divisor $A$와 $\varepsilon>0$에 대하여 $(K+\varepsilon A)\cdot C_i<0$인 $i$는 유한개이다. 
:::
::: 증명
1. $\overline{\operatorname{NE}}(X)$의 임의의 원소는 유한개의 extremal ray의 원소들의 합이다. 그 가운데 $K$와의 intersection number가 $0$ 이상인 것들의 합은 $\overline{\operatorname{NE}}(X)_{K\geq0}$에 속하고, 나머지 각각은 [정리 11](#thm11){: data-lid="rejgt" }에 의하여 1 또는 2의 curve의 class로 생성되는 ray에 속한다. 각각의 ray마다 이러한 curve를 하나씩 택하면 된다. $\Num(X)$가 가산이므로 이들은 많아야 가산개이다. 

2. $(K+\varepsilon A)\cdot C_i<0$이면 $A\cdot C_i<-K\cdot C_i/\varepsilon\leq2/\varepsilon$이고, $C_i^2\in\{-1,0\}$이다. 따라서 임의의 $c>0$에 대하여

    $$\{z\in\Num(X)\mid0\leq A\cdot z\leq c,z^2\geq-1\}$$

    이 유한집합임을 보이면 된다. $z=\frac{A\cdot z}{A^2}A+z'$, $z'\cdot A=0$으로 적으면 $-z'^2=(A\cdot z)^2/A^2-z^2\leq c^2/A^2+1$이고, $A$의 orthogonal complement에서 intersection form은 negative definite이므로 이러한 $z$들은 $N^1(X)$의 bounded subset에 속한다. $\Num(X)$는 $N^1(X)$의 lattice이므로 그 가운데 $\Num(X)$에 속하는 것은 유한개이다. 
:::

둘째 결과는 $\overline{\operatorname{NE}}(X)$의 $K<0$인 쪽의 extremal ray들이 hyperplane $K^\perp$에만 쌓일 수 있다는 것을 뜻한다. 다음은 $\rho(X)=3$일 때 $\overline{\operatorname{NE}}(X)$를 ample divisor와의 intersection number가 일정한 평면으로 자른 단면이 가질 수 있는 모양이다. 

{% diagram Math/Algebraic_Surfaces/Cone_of_Curves-1.svg width="13.08em" alt="cone 정리에서 K와 음수로 만나는 extremal ray들이 K의 orthogonal complement에만 쌓이는 모양" %}

$K\geq0$인 쪽에 대해서는 이 정리가 아무것도 말해 주지 않는다. [예시 8](#ex8){: data-lid="egutk" }의 $X$는 $K\equiv0$이므로 $\overline{\operatorname{NE}}(X)$ 전체가 이 쪽에 놓인다. 

$A$를 ample divisor라 하고 $K$가 nef가 아니라 하자. $A+tK$는 충분히 작은 $t\geq0$에 대하여 ample이고 충분히 큰 $t$에 대하여 nef가 아니다. 경계가 되는 값에서 일어나는 일은 다음과 같다. 

::: 따름정리 13 (Rationality 정리)
$X$를 $K$가 nef가 아닌 surface, $A$를 ample divisor라 하고

$$\tau=\sup\{t\geq0\mid A+tK\in\operatorname{Nef}(X)\}$$

라 하자. 그럼 $\tau$는 양의 rational number이고, irreducible curve $C$가 존재하여 $\mathbb{R}_{\geq0}[C]$는 extremal ray이고 $K\cdot C<0$, $(A+\tau K)\cdot C=0$이다. $\rho(X)\geq2$이면 $2\tau$는 정수이다. 
:::
::: 증명
$\rho(X)=1$이면 $K\cdot C<0$인 irreducible curve $C$의 class가 $\overline{\operatorname{NE}}(X)$를 생성하므로 $\tau=(A\cdot C)/(-K\cdot C)$이고 모든 주장이 성립한다. $\rho(X)\geq2$라 하고 [정리 12](#thm12){: data-lid="km1zv" }의 $C_i$들을 택하자. $K$가 nef가 아니므로 이들은 적어도 하나 존재한다. $t\geq0$이면 $A+tK$는 $\overline{\operatorname{NE}}(X)_{K\geq0}$에서 음이 아니므로, $A+tK$가 nef인 것은 모든 $i$에 대하여 $(A+tK)\cdot C_i\geq0$인 것과 같다. 따라서

$$\tau=\inf_i\frac{A\cdot C_i}{-K\cdot C_i}$$

이다. $-K\cdot C_i\in\{1,2\}$이므로 우변의 각 항은 $\frac{1}{2}\mathbb{Z}$에 속하는 양수이고, 따라서 이 하한은 어떤 $C_i$에서 실제로 얻어지며 $2\tau$는 양의 정수이다. 
:::

$t<\tau$이면 $A+tK$는 $A$와 nef class의 양의 linear combination이므로 ample이다. 즉 $\tau$는 $A+tK$가 ample이기를 멈추는 순간이고, $A+\tau K$는 어떤 extremal ray를 $0$으로 보내는 nef class이다. 

## Extremal ray의 contraction

$K$와 음수로 만나는 extremal ray $R$이 있으면, 정확히 $R$에 속하는 curve들만을 점으로 보내는 morphism이 존재한다. 

::: 정리 14 (Contraction 정리)
$X$를 surface, $R$을 $K\cdot R<0$인 $\overline{\operatorname{NE}}(X)$의 extremal ray라 하자. 그럼 smooth projective variety $Z$와 morphism $f:X\rightarrow Z$가 존재하여, $f_\ast\mathcal{O}_X=\mathcal{O}_Z$이고 irreducible curve $C$가 한 점으로 가는 것은 $[C]\in R$인 것과 동치이다. 이러한 $f$는 $Z$의 isomorphism을 무시하면 유일하고, [정리 11](#thm11){: data-lid="q1k01" }의 세 경우에 각각 다음과 같다. 

1. $Z$는 surface이고 $f$는 $(-1)$-curve의 contraction이다. 이 때 $\rho(Z)=\rho(X)-1$이다. 
2. $Z$는 smooth projective curve이고 $f$의 모든 fiber는 $\mathbb{P}^1$과 isomorphic하다. 이 때 $\rho(X)=2$이다. 
3. $Z$는 한 점이다. 이 때 $\rho(X)=1$이다. 
:::
::: 증명
**첫째 경우.** $R=\mathbb{R}_{\geq0}[E]$이고 $E$가 $(-1)$-curve라 하자. $f$를 [§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="0z1pn" }의 contraction이라 하면 $f_\ast\mathcal{O}_X=\mathcal{O}_Z$이고, $f$가 점으로 보내는 irreducible curve는 $E$뿐이다. $[C]\in R$인 irreducible curve $C$는 $C\cdot E<0$을 만족하므로 $C=E$이다. 

**둘째 경우.** (4)의 morphism $\psi:X\rightarrow\mathbb{P}^1$을 택하고 $Z=\rSpec_{\mathbb{P}^1}(\psi_\ast\mathcal{O}_X)$라 하자. $\psi$는 $f:X\rightarrow Z$와 finite morphism $Z\rightarrow\mathbb{P}^1$의 합성이고 $f_\ast\mathcal{O}_X=\mathcal{O}_Z$이다. $X$가 integral이고 normal이므로 $Z$도 그러하고, 따라서 $Z$는 smooth projective curve이다. $f$는 전사이고 $X$는 integral, $Z$의 local ring은 field이거나 discrete valuation ring이므로 $f$는 flat이다. 

$F_b$를 closed point $b\in Z$ 위의 fiber라 하면 이는 $X$ 위의 curve이다. $F_b$의 component는 $\psi$의 fiber의 component이고, $\psi$의 fiber는 $M_0$과 linearly equivalent하므로 그 class가 $R$에 속한다. $R$이 extremal이므로 $F_b$의 모든 component $C$는 $[C]\in R$을 만족하고, [정리 11](#thm11){: data-lid="0zbzk" }의 증명에서와 같이 $C\cong\mathbb{P}^1$, $C^2=0$이다. 서로 다른 두 component의 intersection number는 $0$이므로 이들은 만나지 않는다. 즉 $F_b$는 $n_jC_j$ 꼴의 scheme들의 disjoint union이다. $C\cong\mathbb{P}^1$이고 $C^2=0$일 때 $\mathcal{O}_C(-jC)\cong\mathcal{O}_{\mathbb{P}^1}$이므로, exact sequence

$$0\rightarrow\mathcal{O}_C(-jC)\rightarrow\mathcal{O}_{(j+1)C}\rightarrow\mathcal{O}_{jC}\rightarrow0$$

과 $j$에 대한 귀납법으로 $h^0(\mathcal{O}_{nC})=n$, $h^1(\mathcal{O}_{nC})=0$을 얻는다. 따라서 $H^1(F_b,\mathcal{O}_{F_b})=0$이고 $h^0(F_b,\mathcal{O}_{F_b})=\sum_jn_j$이다. [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="xylaf" }에 의하여 $f_\ast\mathcal{O}_X$는 base change와 교환되므로

$$1=\dim\bigl(f_\ast\mathcal{O}_X\otimes\kappa(b)\bigr)=h^0(F_b,\mathcal{O}_{F_b})=\sum_jn_j$$

이고, $F_b$는 $\mathbb{P}^1$과 isomorphic한 하나의 curve이다. 특히 $F_b$는 irreducible이고 $F_b^2=0$이다. $[C]\in R$인 irreducible curve $C$는 모든 $b$에 대하여 $C\cdot F_b=0$을 만족하므로 어떤 fiber와 만나면 그 fiber와 같고, 따라서 $C$는 $f$의 fiber이다. 

$\rho(X)=2$임을 보이자. Divisor $D$가 $D\cdot F_b=0$을 만족하면 $\mathcal{O}_X(D)$는 모든 fiber 위에서 trivial이므로, 다시 [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="t4j10" }에 의하여 $\mathcal{G}=f_\ast\mathcal{O}_X(D)$는 line bundle이고 $f^\ast\mathcal{G}\rightarrow\mathcal{O}_X(D)$는 isomorphism이다. 따라서 $D$의 class는 $F_b$의 class의 배수이다. 즉 $N^1(X)$에서 $F_b$의 orthogonal complement는 $1$차원이고 $\rho(X)=2$이다. 

**셋째 경우.** $\overline{\operatorname{NE}}(X)=R$이므로 $Z$를 한 점으로 두면 된다. 

**유일성.** $f:X\rightarrow Z$와 $f':X\rightarrow Z'$이 모두 정리의 조건을 만족한다고 하자. 위에서 만든 $f$의 각 fiber는 한 점이거나, 하나의 irreducible curve이거나, $X$ 전체이다. $f'$은 $f$가 점으로 보내는 모든 irreducible curve를 점으로 보내고, fiber가 $X$ 전체인 경우에는 $\rho(X)=1$이므로 임의의 두 irreducible curve가 서로 만난다. 따라서 $f'$은 $f$의 각 fiber에서 constant이다. $c\in Z$에 대하여 점 $f'(f^{-1}(c))$의 affine open neighborhood $W$를 택하면, $f$는 closed map이므로 $V=Z\setminus f(X\setminus f'^{-1}(W))$는 $c$의 열린근방이고 $f^{-1}(V)\subseteq f'^{-1}(W)$이다. 그럼

$$\mathcal{O}_{Z'}(W)\rightarrow\mathcal{O}_X(f^{-1}(V))=\mathcal{O}_Z(V)$$

이 morphism $V\rightarrow W$를 정의하고, $f$가 전사이고 $f_\ast\mathcal{O}_X=\mathcal{O}_Z$이므로 이들은 유일하게 결정되어 $f'=g\circ f$인 morphism $g:Z\rightarrow Z'$을 준다. $g$가 irreducible curve $\Gamma\subseteq Z$를 한 점으로 보낸다면, $f(C)=\Gamma$인 irreducible curve $C\subset X$는 $f'$에 의하여 점으로 가지만 $f$에 의해서는 그렇지 않으므로 모순이다. 따라서 $g$의 fiber는 유한하고 $g$는 proper이므로 finite이다. $g_\ast\mathcal{O}_Z=g_\ast f_\ast\mathcal{O}_X=f'_\ast\mathcal{O}_X=\mathcal{O}_{Z'}$이므로 $g$는 isomorphism이다. 
:::

이 $f$를 $R$의 *contraction*이라 부른다. 둘째 경우에 $f$는 flat이고 모든 fiber가 $\mathbb{P}^1$이므로 smooth morphism이다. 여기에서는 $X$가 curve 위의 rank $2$ vector bundle의 projectivization이라는 것까지는 주장하지 않는다. 셋째 경우에는 $\mathbb{K}=\mathbb{C}$일 때 $X$가 하나로 결정된다. 

::: 명제 15
$\mathbb{K}=\mathbb{C}$이고 surface $X$가 $\rho(X)=1$을 만족하며 $-K$가 ample이라 하자. 그럼 $X\cong\mathbb{P}^2$이다. 
:::
::: 증명
[\[대수다양체\] §고다이라 소멸정리, ⁋명제 1](/ko/math/algebraic_varieties/kodaira_vanishing#prop1){: data-lid="btfuv" }을 ample line bundle $\mathcal{O}_X(-K)$에 적용하면 $i>0$일 때 $H^i(X,\mathcal{O}_X)=0$이고, 따라서 $\rchi(\mathcal{O}_X)=1$이다. Exponential sequence $0\rightarrow\mathbb{Z}\rightarrow\mathcal{O}\rightarrow\mathcal{O}^\times\rightarrow0$의 long exact sequence로부터 $H^1(X;\mathbb{Z})=0$이고 $c_1:\Pic(X)\rightarrow H^2(X;\mathbb{Z})$는 isomorphism이다. Intersection number는 $c_1$ 아래에서 cup product에 대응하므로, Poincaré duality에 의하여 $\Num(X)$는 $H^2(X;\mathbb{Z})$를 torsion으로 나눈 것이고 그 위의 intersection form은 unimodular이다. $\rho(X)=1$이므로 $b_2(X)=1$이고 $e(X)=3$이며, Noether formula $12\rchi(\mathcal{O}_X)=K^2+e(X)$로부터 $K^2=9$이다. ([\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="dxhcm" }) 

$\Num(X)$의 generator 가운데 ample인 것을 class로 갖는 divisor를 $H$라 하자. Unimodularity에 의하여 $H^2=1$이고, $-K$가 ample이고 $K^2=9$이므로 $K\equiv-3H$이다. $h^2(X,H)=h^0(X,K-H)=0$이므로

$$h^0(X,H)\geq\rchi(\mathcal{O}_X(H))=\frac{H\cdot(H-K)}{2}+1=\frac{1+3}{2}+1=3$$

이다. $C\in\lvert H\rvert$를 택하면 $H$는 ample이고 $H\cdot C=1$이므로 $C$는 irreducible curve이고, $2p_a(C)-2=C^2+K\cdot C=-2$이므로 $C\cong\mathbb{P}^1$이다. $\mathcal{O}_C(H)$의 degree는 $1$이고 $H^1(X,\mathcal{O}_X)=0$이므로, exact sequence

$$0\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_X(H)\rightarrow\mathcal{O}_C(H)\rightarrow0$$

에서 $H^0(X,\mathcal{O}_X(H))\rightarrow H^0(\mathbb{P}^1,\mathcal{O}(1))$은 전사이다. 따라서 $h^0(X,H)=3$이고 $\lvert H\rvert$는 $C$ 위에 base point를 갖지 않는다. $C$를 정의하는 section은 $C$ 밖에서 소멸하지 않으므로 $\lvert H\rvert$는 basepoint-free이고 morphism $\psi:X\rightarrow\mathbb{P}^2$를 정의한다. $H$가 ample이므로 $\psi$는 어떤 curve도 contract하지 않고, 따라서 finite이고 전사이며 그 degree는 $H^2=1$이다. 즉 $\psi$는 contract하는 curve가 없는 birational morphism이므로, [§Rational map의 해소, ⁋보조정리 5](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#lem5){: data-lid="e7r9i" }에 의하여 isomorphism이다. 
:::

이제 앞선 글의 과정을 cone의 언어로 다시 적을 수 있다. $K_X$가 nef가 아니면 [따름정리 13](#cor13){: data-lid="pjdon" }에 의하여 $K_X$와 음수로 만나는 extremal ray가 존재한다. 그 가운데 $(-1)$-curve의 class로 생성되는 것이 있으면 이를 contract하여 Picard number가 하나 작은 surface를 얻고, 이를 반복한다. Minimal surface에서 이 과정이 멈추었을 때 남는 가능성은 다음과 같다. 

::: 따름정리 16
$X$를 minimal surface라 하고 $K_X$가 nef가 아니라 하자. 그럼 다음 중 정확히 하나가 성립한다. 

1. $\rho(X)=2$이고, smooth projective curve $B$와 morphism $\varphi:X\rightarrow B$가 존재하여 모든 fiber가 $\mathbb{P}^1$과 isomorphic하다. 
2. $\rho(X)=1$이고 $-K_X$는 ample이다. $\mathbb{K}=\mathbb{C}$이면 $X\cong\mathbb{P}^2$이다. 
:::
::: 증명
$K_X$와 음수로 만나는 extremal ray를 택하자. $X$는 $(-1)$-curve를 갖지 않으므로 ([§Minimal surface, ⁋명제 2](/ko/math/algebraic_surfaces/minimal_surfaces#prop2){: data-lid="hp15e" }) 이 ray는 [정리 11](#thm11){: data-lid="u34y6" }의 둘째 또는 셋째 경우에 해당하고, [정리 14](#thm14){: data-lid="pwz02" }와 [명제 15](#prop15){: data-lid="vkbfd" }를 적용하면 된다. 
:::

$-K$가 ample인 surface에서는 [정리 12](#thm12){: data-lid="0vj5o" }가 cone 전체를 결정한다. 

::: 따름정리 17
$X$를 $-K$가 ample인 surface라 하자. $\rho(X)\geq2$이면 $\overline{\operatorname{NE}}(X)$는 [정리 12](#thm12){: data-lid="2a7ei" }의 $C_i$들 유한개의 class로 생성된다. $\rho(X)\geq3$이면 이들은 모두 $(-1)$-curve이고, 특히 $X$의 $(-1)$-curve는 유한개이며 그 class들이 $\overline{\operatorname{NE}}(X)$를 생성한다. 
:::
::: 증명
$0\neq z\in\overline{\operatorname{NE}}(X)$이면 $K\cdot z<0$이므로 $\overline{\operatorname{NE}}(X)_{K\geq0}=0$이다. $A$를 ample divisor라 하면 [보조정리 5](#lem5){: data-lid="78n87" }에 의하여 충분히 작은 $\varepsilon>0$에 대하여 $-K-\varepsilon A\in\operatorname{Amp}(X)$이고, 따라서 모든 $i$에 대하여 $(K+\varepsilon A)\cdot C_i<0$이다. [정리 12](#thm12){: data-lid="9xonj" }에 의하여 $C_i$는 유한개이다. $\rho(X)\geq3$이면 [정리 14](#thm14){: data-lid="y8o0d" }에 의하여 $C_i^2=0$인 경우는 일어나지 않는다. $(-1)$-curve의 class는 [보조정리 10](#lem10){: data-lid="6qv06" }에 의하여 언제나 extremal ray를 생성하고, 서로 다른 두 $(-1)$-curve는 intersection number가 음이 아니므로 같은 ray를 생성하지 않는다. 따라서 $X$의 $(-1)$-curve는 $C_i$들뿐이다. 
:::

## Cone의 계산

::: 예시 18
$\mathbb{P}^1\times\mathbb{P}^1$에서 모든 curve의 class는 음이 아닌 정수 $a,b$에 대하여 $aH_1+bH_2$이므로

$$\overline{\operatorname{NE}}=\mathbb{R}_{\geq0}H_1+\mathbb{R}_{\geq0}H_2=\operatorname{Nef}$$

이다. $K=-2H_1-2H_2$이므로 두 ray 모두 [정리 11](#thm11){: data-lid="i7x3m" }의 둘째 경우이고, 이들의 contraction은 두 projection이다. 

$\mathbb{P}^2$를 한 점에서 blowup한 surface $X$에서 $H$를 직선의 pullback, $E$를 exceptional curve라 하고 $F=H-E$라 하자. $F$는 그 점을 지나는 직선들의 proper transform의 class이고 $F^2=0$, $F\cdot E=1$이다. $C$를 $E$가 아닌 irreducible curve라 하면 $C\sim dH-mE$에서 $m=C\cdot E\geq0$이고, $F$는 self-intersection number가 $0$인 irreducible curve의 class이므로 nef이며 $d-m=C\cdot F\geq0$이다. $dH-mE=dF+(d-m)E$이므로

$$\overline{\operatorname{NE}}(X)=\mathbb{R}_{\geq0}E+\mathbb{R}_{\geq0}F$$

이고, 그 dual cone은 $\operatorname{Nef}(X)=\mathbb{R}_{\geq0}H+\mathbb{R}_{\geq0}F$이다. $K=-3H+E$이므로 $K\cdot E=-1$, $K\cdot F=-2$이고, 두 ray의 contraction은 각각 $X\rightarrow\mathbb{P}^2$와 $\lvert F\rvert$가 정의하는 $X\rightarrow\mathbb{P}^1$이다. 

이 두 ray는 [따름정리 13](#cor13){: data-lid="1602j" }에서 $\tau$의 값에도 나타난다. $a>b>0$인 정수에 대하여 $A=aH-bE$는 ample이고, $A\cdot E=b$, $A\cdot F=a-b$이므로

$$\tau=\min\Bigl\{b,\frac{a-b}{2}\Bigr\}$$

이다. $A=2H-E$이면 $\tau=\frac{1}{2}$이므로 분모 $2$는 실제로 나타난다. $\rho(X)=1$인 $\mathbb{P}^2$에서는 $A=H$에 대하여 $\tau=\frac{1}{3}$이다. 
:::

::: 예시 19
$X$를 $\mathbb{P}^2$의 서로 다른 두 점의 blowup, $E_1,E_2$를 exceptional curve라 하고, $L=H-E_1-E_2$를 두 점을 지나는 직선의 proper transform이라 하자. $E_1,E_2,L$은 모두 $(-1)$-curve이다. $C\sim dH-m_1E_1-m_2E_2$를 이 셋이 아닌 irreducible curve라 하면 $m_i=C\cdot E_i\geq0$이고 $C\cdot L=d-m_1-m_2\geq0$이다. 그런데

$$dH-m_1E_1-m_2E_2=dL+(d-m_1)E_1+(d-m_2)E_2$$

이고 우변의 계수는 모두 음이 아니므로

$$\overline{\operatorname{NE}}(X)=\mathbb{R}_{\geq0}E_1+\mathbb{R}_{\geq0}E_2+\mathbb{R}_{\geq0}L$$

이다. $N^1(X)$의 두 basis $\{H,H-E_1,H-E_2\}$와 $\{L,E_1,E_2\}$ 사이에는

$$\begin{aligned}H\cdot L&=1,&H\cdot E_1&=0,&H\cdot E_2&=0,\\(H-E_1)\cdot L&=0,&(H-E_1)\cdot E_1&=1,&(H-E_1)\cdot E_2&=0,\\(H-E_2)\cdot L&=0,&(H-E_2)\cdot E_1&=0,&(H-E_2)\cdot E_2&=1\end{aligned}$$

이 성립하므로 $\operatorname{Nef}(X)=\mathbb{R}_{\geq0}H+\mathbb{R}_{\geq0}(H-E_1)+\mathbb{R}_{\geq0}(H-E_2)$이다. 다음은 이 cone들을 평면 $-K\cdot z=1$로 자른 단면이다. 

{% diagram Math/Algebraic_Surfaces/Cone_of_Curves-2.svg width="15.9em" alt="평면의 두 점의 blowup의 cone of curves와 nef cone과 positive cone의 단면" %}

바깥의 삼각형이 $\overline{\operatorname{NE}}(X)$, 안쪽의 삼각형이 $\operatorname{Nef}(X)$, 그 사이의 타원이 $z^2=0$이다. $E_1$이나 $E_2$의 contraction은 $\mathbb{P}^2$의 한 점의 blowup이고, $L$의 contraction은 $\mathbb{P}^1\times\mathbb{P}^1$이다. ([§Rational map의 해소, ⁋예시 11](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#ex11){: data-lid="g64bf" }) $H-E_1$의 $L$과 $E_2$와의 intersection number는 $0$이므로 $\lvert H-E_1\rvert$이 정의하는 morphism $X\rightarrow\mathbb{P}^1$은 이 두 curve를 모두 점으로 보낸다. 이는 $L+E_2$를 fiber로 갖는 morphism이고, 하나의 extremal ray의 contraction이 아니라 두 contraction의 합성이다. 
:::

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Fri]** R. Friedman, *Algebraic surfaces and holomorphic vector bundles*, Universitext, Springer, 1998.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
**[KM]** J. Kollár and S. Mori, *Birational geometry of algebraic varieties*, Cambridge Tracts in Mathematics 134, Cambridge University Press, 1998.
