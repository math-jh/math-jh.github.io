---
title: "Hilbert scheme의 국소적 성질"
description: "Hilbert scheme의 tangent space를 normal sheaf의 section으로 계산하고, regular embedding에 대하여 obstruction과 차원의 하한을 얻는다. Nonspecial embedding을 갖는 nodal curve에서 Hilbert scheme이 smooth임을 증명하고, twisted cubic의 Hilbert scheme과 Mumford의 예를 계산한다."
excerpt: "Normal sheaf로 계산하는 Hilbert scheme의 tangent space와 obstruction"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/tangent_spaces_of_hilbert_schemes
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 5

published: false
---

[§Hilbert scheme, ⁋정리 11](/ko/math/moduli_of_curves/hilbert_schemes#thm11){: data-lid="2qzdk" }은 Hilbert scheme의 존재를 말해 줄 뿐, 그 차원이나 singularity에 대해서는 아무 것도 말해 주지 않는다. 그러나 Hilbert scheme은 functor를 represent하므로, 한 점 근방의 구조는 그 점이 나타내는 subscheme의 infinitesimal deformation으로 읽을 수 있다. 이번 글에서는 이를 normal sheaf의 cohomology로 계산하고, 곡선의 경우에 적용한다. 

이 글에서 $\mathbb{K}$는 임의의 표수의 algebraically closed field이고, $X$는 quasi-projective $\mathbb{K}$-scheme, $Z\subseteq X$는 projective인 closed subscheme이다. $Z$의 Hilbert polynomial을 $P$라 하고 $H=\operatorname{Hilb}^P(X)$라 하면 $Z$는 $H$의 $\mathbb{K}$-point $[Z]$를 정한다. $Z$의 ideal sheaf를 $\mathcal{I}$라 하고, $\mathcal{N}_{Z/X}=\sHom(\mathcal{I}/\mathcal{I}^2,\mathcal{O}_Z)$를 $Z$의 *normal sheaf*라 한다. 

## Tangent space

$H$의 $[Z]$에서의 tangent space $T_{[Z]}H$는 closed point를 $[Z]$로 보내는 morphism $\Spec\mathbb{K}[\epsilon]\rightarrow H$들의 집합이다. $H$의 정의에 의하여 이는 $Z$를 closed fiber로 갖고 $\mathbb{K}[\epsilon]$ 위에서 flat인 closed subscheme $Z'\subseteq X\times\Spec\mathbb{K}[\epsilon]$들의 집합이다. 

::: 명제 1
$T_{[Z]}H\cong H^0(Z,\mathcal{N}_{Z/X})$이다. 
:::
::: 증명
$X$의 affine open subset $\Spec B$ 위에서 $Z$의 ideal을 $\mathfrak{a}$라 하자. $Z'$은 ideal $\mathfrak{a}'\subseteq B[\epsilon]$으로 주어지고, 그 $B$로의 image는 $\mathfrak{a}$이다. $C'=B[\epsilon]/\mathfrak{a}'$이 $\mathbb{K}[\epsilon]$ 위에서 flat인 것은 $C'$에서 $\epsilon x=0$이면 $x\in\epsilon C'$인 것과 동치이다. $f\in\mathfrak{a}$에 대하여 $f+\epsilon g\in\mathfrak{a}'$인 $g\in B$를 택하자. 다른 $g_1$을 택하면 $\epsilon(g-g_1)\in\mathfrak{a}'$이므로 flatness에 의하여 $g-g_1\in\mathfrak{a}$이고, 따라서 $f\mapsto g\bmod\mathfrak{a}$는 잘 정의된 $B$-linear map $\phi:\mathfrak{a}\rightarrow B/\mathfrak{a}$이다. 역으로 $\phi$가 주어지면

$$\mathfrak{a}'=\{f+\epsilon g\mid f\in\mathfrak{a},\quad g\bmod\mathfrak{a}=\phi(f)\}$$

은 $B[\epsilon]$의 ideal이고 $C'$은 flat이다. $\Hom_B(\mathfrak{a},B/\mathfrak{a})=\Hom_{B/\mathfrak{a}}(\mathfrak{a}/\mathfrak{a}^2,B/\mathfrak{a})$이고 이 대응은 localization과 교환되므로, affine open subset들 위의 대응을 붙이면 원하는 bijection을 얻는다. $\mathbb{K}[\epsilon]$ 위의 두 deformation의 합과 스칼라배는 $\phi$의 합과 스칼라배에 대응되므로 이는 linear map이다. 
:::

가령 $X=\mathbb{P}^N$이고 $Z$가 degree $d$의 hypersurface이면 $\mathcal{N}_{Z/X}=\mathcal{O}_Z(d)$이다. $N\geq2$이면 $H^1(\mathbb{P}^N,\mathcal{O})=0$이므로 $h^0(\mathcal{N}_{Z/X})=\binom{N+d}{N}-1$이고, 이는 [§Hilbert scheme, ⁋예시 13](/ko/math/moduli_of_curves/hilbert_schemes#ex13){: data-lid="7tyfx" }의 $\mathbb{P}(\Sym^dW)$의 차원과 같다. 

## Obstruction과 차원의 하한

First-order deformation을 더 높은 order로 연장할 수 있는지를 보자. $A$와 $A'$이 residue field가 $\mathbb{K}$인 local Artinian $\mathbb{K}$-algebra이고, 전사 $A'\rightarrow A$의 kernel $J$가 $\mathfrak{m}_{A'}J=0$을 만족한다 하자. 이러한 $A'\rightarrow A$를 *small extension*이라 부른다. $J$는 유한차원 $\mathbb{K}$-벡터공간이다. $Z_A\subseteq X\times\Spec A$가 $A$ 위에서 flat이고 closed fiber가 $Z$인 closed subscheme일 때, 다음 diagram의 점선을 채우는 $Z_{A'}$을 찾고자 한다. 

{% diagram Math/Moduli_of_Curves/Tangent_Spaces_of_Hilbert_Schemes-1.svg width="15.06em" alt="extending an embedded deformation" %}

여기서 $Z_{A'}$은 $A'$ 위에서 flat이고 $Z_{A'}\times_{\Spec A'}\Spec A=Z_A$여야 한다. 이를 $Z_A$의 lift라 부르자. 

::: 보조정리 2
$Z\subseteq X$가 regular embedding이라 하고, $U=\Spec B$를 $X$의 affine open subset으로서 그 위에서 $\mathcal{I}$가 $B$-regular sequence $f_1,\ldots,f_c$로 생성되는 것이라 하자. Small extension $A'\rightarrow A$와 $Z_A$에 대하여 다음이 성립한다. 

1. $U$ 위에서 $Z_A$의 lift가 존재한다. 
2. $U$ 위의 $Z_A$의 lift들의 집합은 $H^0(U\cap Z,\mathcal{N}_{Z/X})\otimes_\mathbb{K}J$의 torsor이다. 
:::
::: 증명
$B_A=B\otimes A$, $B_{A'}=B\otimes A'$이라 하고, $U$에서 $Z$와 $Z_A$의 ideal을 $\mathfrak{a}\subseteq B$와 $\mathfrak{a}_A\subseteq B_A$라 하자. $B_A/\mathfrak{a}_A$가 flat이므로 $\mathfrak{a}_A\otimes_A\mathbb{K}=\mathfrak{a}$이고, $f_i$의 lift $F_i\in\mathfrak{a}_A$들은 Nakayama 보조정리에 의하여 $\mathfrak{a}_A$를 생성한다. 

우선 다음을 확인하자. $M$이 flat $A'$-module이고 $\theta:M\rightarrow M$이 $\theta\otimes\mathbb{K}$가 단사인 $A'$-linear map이면, $\theta$는 단사이고 $\coker\theta$는 flat이다. 실제로 $M\otimes\mathbb{K}\rightarrow\im\theta\otimes\mathbb{K}$는 전사이고 $M\otimes\mathbb{K}\rightarrow\im\theta\otimes\mathbb{K}\rightarrow M\otimes\mathbb{K}$는 단사이므로 $\im\theta\otimes\mathbb{K}\rightarrow M\otimes\mathbb{K}$는 단사이고, $\Tor_1^{A'}(\coker\theta,\mathbb{K})=0$이다. $\mathfrak{m}_{A'}$이 nilpotent이므로 임의의 $A'$-module은 $\mathbb{K}$-벡터공간을 quotient로 갖는 유한한 filtration을 갖고, 따라서 $\coker\theta$는 flat이다. 그럼 $\im\theta$도 flat이고 $\ker\theta\otimes\mathbb{K}=0$이므로 $\ker\theta=\mathfrak{m}_{A'}\ker\theta=0$이다. 

1을 보이자. $F_i$의 임의의 lift $F_i'\in B_{A'}$을 택하자. $f_i$는 $B/(f_1,\ldots,f_{i-1})$에서 non-zerodivisor이므로, 위의 관찰을 $B_{A'}/(F_1',\ldots,F'_{i-1})$ 위의 $F_i'$의 곱셈에 차례로 적용하면 $B_{A'}/(F_1',\ldots,F_c')$은 flat이다. 이는 $Z_A$의 lift를 정의한다. 

2를 보이자. $\mathfrak{a}'$과 $\mathfrak{a}''$이 두 lift의 ideal이라 하자. $f\in\mathfrak{a}$에 대하여 그 lift $F\in\mathfrak{a}_A$와, $F$의 lift $F'\in\mathfrak{a}'$, $F''\in\mathfrak{a}''$을 택하면 $F'-F''\in J\otimes B$이다. 그 $J\otimes B/\mathfrak{a}$에서의 image를 $\delta(f)$라 하자. $B_{A'}/\mathfrak{a}'$이 flat이므로 $J\otimes B/\mathfrak{a}\rightarrow B_{A'}/\mathfrak{a}'$은 단사이고, $\mathfrak{a}'\cap(J\otimes B)=J\otimes\mathfrak{a}$이다. $\mathfrak{a}''$에 대해서도 같으므로 $\delta(f)$는 $F',F''$의 선택에 의존하지 않는다. $F$를 바꾸면 그 차이는 $\mathfrak{a}_A\cap\mathfrak{m}_AB_A=\mathfrak{m}_A\mathfrak{a}_A$의 원소 $\sum_ka_kG_k$이고, $a_k$의 lift $a_k'\in\mathfrak{m}_{A'}$과 $G_k$의 lift $G_k'\in\mathfrak{a}'$, $G_k''\in\mathfrak{a}''$에 대하여 $\sum_ka_k'(G_k'-G_k'')\in\mathfrak{m}_{A'}J\otimes B=0$이므로 $\delta(f)$는 바뀌지 않는다. 따라서 $\delta$는 $\Hom_B(\mathfrak{a},J\otimes B/\mathfrak{a})=H^0(U\cap Z,\mathcal{N}_{Z/X})\otimes J$의 원소이다. $\delta=0$이면 $\mathfrak{a}'\subseteq\mathfrak{a}''+J\otimes\mathfrak{a}=\mathfrak{a}''$이고, 둘의 역할을 바꾸면 $\mathfrak{a}''\subseteq\mathfrak{a}'$이므로 $\mathfrak{a}'=\mathfrak{a}''$이다. 역으로 $\mathfrak{a}''$과 $\delta$가 주어지면, $F_i''\in\mathfrak{a}''$에 $\delta(f_i)$의 lift를 더한 원소들은 $F_i$의 lift이므로 1에 의하여 $Z_A$의 lift를 정의하고, 이것과 $\mathfrak{a}''$의 차이는 $\delta$이다. 
:::

::: 명제 3
$Z\subseteq X$가 regular embedding이라 하자. Small extension $A'\rightarrow A$와 $Z_A$에 대하여 다음을 만족하는 원소 $\operatorname{ob}(Z_A)\in H^1(Z,\mathcal{N}_{Z/X})\otimes J$가 존재한다. 

1. $Z_A$의 lift가 존재하는 것은 $\operatorname{ob}(Z_A)=0$인 것과 동치이다. 이 때 lift들의 집합은 $H^0(Z,\mathcal{N}_{Z/X})\otimes J$의 torsor이다. 
2. $J_1\subseteq J$가 부분공간이면, $A'/J_1\rightarrow A$에 대한 obstruction은 $\operatorname{ob}(Z_A)$의 $H^1(Z,\mathcal{N}_{Z/X})\otimes J/J_1$에서의 image이다. 
:::
::: 증명
$Z$를 덮는 $X$의 affine open subset $U_i$들을 [보조정리 2](#lem2){: data-lid="lgp0d" }와 같이 택하고, $U_i$ 위의 lift $Z_i$를 하나씩 택하자. $U_i\cap U_j$ 위에서 $Z_i$와 $Z_j$의 차이는 $\delta_{ij}\in H^0(U_i\cap U_j\cap Z,\mathcal{N}_{Z/X})\otimes J$이고, $\delta_{ij}+\delta_{jk}=\delta_{ik}$이다. $Z_i$를 다른 lift로 바꾸면 $\delta_{ij}$는 coboundary만큼 바뀌므로 cohomology class $\operatorname{ob}(Z_A)=[(\delta_{ij})]$는 선택에 의존하지 않는다. 이것이 $0$인 것은 $Z_i$들을 다시 택하여 모든 $\delta_{ij}$를 $0$으로 만들 수 있다는 것, 즉 $Z_i$들이 붙는다는 것과 동치이다. Lift가 존재하면 두 lift의 차이는 $U_i$마다의 차이를 붙인 global section이다. 2는 $Z_i$를 $A'/J_1$로 제한하면 분명하다. 
:::

이로부터 $H$의 local ring을 묘사할 수 있다. 

::: 정리 4
$Z\subseteq X$가 regular embedding이라 하고 $a=h^0(Z,\mathcal{N}_{Z/X})$, $b=h^1(Z,\mathcal{N}_{Z/X})$라 하자. $H$의 $[Z]$에서의 complete local ring은 많아야 $b$개의 원소로 생성되는 ideal $\mathfrak{q}$에 대하여 $\mathbb{K}[[x_1,\ldots,x_a]]/\mathfrak{q}$와 isomorphic하다. 따라서

$$h^0(Z,\mathcal{N}_{Z/X})-h^1(Z,\mathcal{N}_{Z/X})\leq\dim_{[Z]}H\leq h^0(Z,\mathcal{N}_{Z/X})$$

이고, $H^1(Z,\mathcal{N}_{Z/X})=0$이면 $H$는 $[Z]$에서 smooth이고 차원은 $h^0(Z,\mathcal{N}_{Z/X})$이다. 
:::
::: 증명
$[Z]$에서의 complete local ring을 $R$이라 하자. [명제 1](#prop1){: data-lid="c2rpu" }에 의하여 tangent space의 차원이 $a$이므로, $S=\mathbb{K}[[x_1,\ldots,x_a]]$와 그 maximal ideal $\mathfrak{m}$에 대하여 $R=S/\mathfrak{q}$, $\mathfrak{q}\subseteq\mathfrak{m}^2$으로 쓸 수 있다. Artin–Rees 보조정리에 의하여 $n\geq2$이 충분히 크면 $\mathfrak{q}\cap\mathfrak{m}^n\subseteq\mathfrak{m}\mathfrak{q}$이다. Small extension

$$A'=S/(\mathfrak{m}\mathfrak{q}+\mathfrak{m}^n)\rightarrow A=S/(\mathfrak{q}+\mathfrak{m}^n)=R/\mathfrak{m}^nR$$

을 생각하면 그 kernel은 $J=\mathfrak{q}/(\mathfrak{q}\cap(\mathfrak{m}\mathfrak{q}+\mathfrak{m}^n))=\mathfrak{q}/\mathfrak{m}\mathfrak{q}$이다. 자연스러운 $\Spec A\rightarrow H$가 정하는 $Z_A$에 대하여, $H^1(Z,\mathcal{N}_{Z/X})$의 basis $e_1,\ldots,e_b$를 써서

$$\operatorname{ob}(Z_A)=\sum_{j=1}^be_j\otimes\bar{q}_j,\qquad q_j\in\mathfrak{q}$$

로 적자. $\mathfrak{q}'=(q_1,\ldots,q_b)+\mathfrak{m}\mathfrak{q}+\mathfrak{m}^n$이라 하면 [명제 3](#prop3){: data-lid="r570j" }의 둘째 결과에 의하여 $S/\mathfrak{q}'\rightarrow A$에 대한 obstruction은 $0$이다. 즉 $\Spec A\rightarrow H$는 $\Spec S/\mathfrak{q}'\rightarrow H$로 확장되고, 이는 $R\rightarrow A$의 lift인 local homomorphism $R\rightarrow S/\mathfrak{q}'$을 준다. 

$S\rightarrow R\rightarrow S/\mathfrak{q}'$을 $\phi$라 하면 $\phi(x_i)=x_i+\delta_i$이고 $\delta_i$는 $(\mathfrak{q}+\mathfrak{m}^n)/\mathfrak{q}'$에 속한다. $f\in\mathfrak{q}$라 하면 $f\in\mathfrak{m}^2$이므로 $\phi(f)=f(x+\delta)$와 $f$의 차이는 $\mathfrak{m}(\delta_1,\ldots,\delta_a)$에 속하고, $\mathfrak{m}(\mathfrak{q}+\mathfrak{m}^n)\subseteq\mathfrak{q}'$이므로 이는 $S/\mathfrak{q}'$에서 $0$이다. 한편 $\phi(f)=0$이므로 $f\in\mathfrak{q}'$이다. 따라서 $\mathfrak{q}\subseteq\mathfrak{q}'$이고, $(q_1,\ldots,q_b)+\mathfrak{m}\mathfrak{q}\subseteq\mathfrak{q}$이므로

$$\mathfrak{q}=(q_1,\ldots,q_b)+\mathfrak{m}\mathfrak{q}+(\mathfrak{q}\cap\mathfrak{m}^n)=(q_1,\ldots,q_b)+\mathfrak{m}\mathfrak{q}$$

이다. Nakayama 보조정리에 의하여 $\mathfrak{q}=(q_1,\ldots,q_b)$이다. 

$H$의 $[Z]$에서의 local ring과 $R$은 차원이 같고, Krull의 정리에 의하여 $a-b\leq\dim R\leq a$이다. $b=0$이면 $R$은 power series ring이므로 $[Z]$는 $H$의 regular point이고, $\mathbb{K}$가 algebraically closed이므로 smooth point이다. 
:::

하한 $h^0-h^1$은 $H^1(Z,\mathcal{N}_{Z/X})$가 $0$이 아닐 때에도 유효하다. $Z$가 $\mathbb{P}^3$ 안의 degree $d$의 smooth curve이면 $\deg\mathcal{N}_{Z/\mathbb{P}^3}=4d+2g-2$이므로 이 하한은 리만-로흐 정리에 의하여 $4d$이고, $g$에 의존하지 않는다. 

## Nonspecial embedding을 갖는 곡선

이제 $X=\mathbb{P}^N$이고 $Z=C$가 nodal curve인 경우를 보자. 우선 [정리 4](#thm4){: data-lid="r1m89" }를 적용할 수 있음을 확인한다. 

::: 보조정리 5
$C\subseteq\mathbb{P}^N$이 projective nodal curve이면 이는 codimension $N-1$의 regular embedding이다. 
:::
::: 증명
$N=1$이면 $C=\mathbb{P}^1$이므로 $N\geq2$라 하자. $p\in C$라 하고, $\mathbb{P}^N$의 $p$에서의 local ring을 $(\mathcal{O},\mathfrak{m})$, $C$의 ideal을 $I\subseteq\mathcal{O}$라 하자. $C$의 $p$에서의 tangent space는 $2$차원 이하이므로 $(I+\mathfrak{m}^2)/\mathfrak{m}^2$의 차원은 $N-2$ 이상이다. 따라서 $\mathfrak{m}/\mathfrak{m}^2$에서 일차독립인 $h_1,\ldots,h_{N-2}\in I$를 택할 수 있고, $\mathcal{O}'=\mathcal{O}/(h_1,\ldots,h_{N-2})$는 $2$차원 regular local ring이다. $C$는 reduced이고 pure dimension $1$이므로 $I\mathcal{O}'$은 height $1$인 prime ideal들의 교집합이고, $\mathcal{O}'$이 UFD이므로 $0$이 아닌 원소 하나로 생성된다. 이 generator의 lift를 $h_{N-1}\in I$라 하면 $I$는 regular sequence $h_1,\ldots,h_{N-1}$로 생성된다. 
:::

증명에서 쓴 것은 $C$가 reduced이고 pure dimension $1$이며 각 점에서의 tangent space가 $2$차원 이하라는 것뿐이다. 따라서 이는 cusp와 같은 planar singularity를 갖는 곡선에 대해서도 성립한다. 

::: 정리 6
$C\subseteq\mathbb{P}^N$이 reduced이고 pure dimension $1$인 projective scheme이고 그 embedding이 regular라 하자. $H^1(C,\mathcal{O}_C(1))=0$이면 다음이 성립한다. 

1. $H^1(C,\mathcal{N}_{C/\mathbb{P}^N})=0$이고, $H$는 $[C]$에서 smooth이다. 
2. $H^0(C,\mathcal{N}_{C/\mathbb{P}^N})\rightarrow\Ext^1_C(\Omega_{C/\mathbb{K}},\mathcal{O}_C)$는 전사이다. 즉 $C$의 모든 first-order deformation은 $\mathbb{P}^N$ 안의 deformation에서 온다. 
3. $C$가 degree $d$, genus $g$의 connected nodal curve이면 
    
    $$\dim_{[C]}H=(N+1)d-(N-3)(g-1)$$
    
    이다. 
:::
::: 증명
[\[스킴\] §미분과 여접층, ⁋정리 10](/ko/math/scheme_theory/sheaf_of_differentials#thm10){: data-lid="w9yxi" }의 dual을 $C$로 제한하면 exact sequence

$$0\rightarrow\mathcal{O}_C\rightarrow\mathcal{O}_C(1)^{\oplus(N+1)}\rightarrow\mathcal{T}_{\mathbb{P}^N}\vert_C\rightarrow0\tag{$1$}$$

을 얻는다. $C$ 위의 $H^2$는 $0$이므로 $H^1(C,\mathcal{T}_{\mathbb{P}^N}\vert_C)=0$이다. 다음으로 conormal sequence

$$0\rightarrow\mathcal{I}/\mathcal{I}^2\rightarrow\Omega_{\mathbb{P}^N}\vert_C\rightarrow\Omega_{C/\mathbb{K}}\rightarrow0\tag{$2$}$$

은 왼쪽에서도 exact이다. 실제로 $C$는 reduced이므로 조밀한 open subset 위에서 smooth이고, 그 위에서 첫째 map은 단사이다. ([\[스킴\] §매끄러운 사상과 에탈 사상, ⁋명제 8](/ko/math/scheme_theory/smooth_and_etale_morphisms#prop8){: data-lid="l7ucb" }) $\mathcal{I}/\mathcal{I}^2$은 locally free이고 ([\[스킴\] §완전교차, ⁋명제 5](/ko/math/scheme_theory/complete_intersections#prop5){: data-lid="6muai" }) $C$는 embedded point를 갖지 않으므로, support가 유한집합인 $\mathcal{I}/\mathcal{I}^2$의 subsheaf는 $0$이다. 

식 ($2$)에 $\sHom(-,\mathcal{O}_C)$를 취하면 exact sequence

$$0\rightarrow\mathcal{T}_C\rightarrow\mathcal{T}_{\mathbb{P}^N}\vert_C\rightarrow\mathcal{N}_{C/\mathbb{P}^N}\rightarrow\sExt^1(\Omega_{C/\mathbb{K}},\mathcal{O}_C)\rightarrow0\tag{$3$}$$

을 얻는다. $\mathcal{T}_{\mathbb{P}^N}\vert_C$의 $\mathcal{N}_{C/\mathbb{P}^N}$에서의 image를 $\mathcal{N}'$이라 하면 $H^1(C,\mathcal{N}')$은 $H^1(C,\mathcal{T}_{\mathbb{P}^N}\vert_C)=0$의 quotient이므로 $0$이다. $\sExt^1(\Omega_{C/\mathbb{K}},\mathcal{O}_C)$의 support는 $C$의 singular point들이므로 그 $H^1$도 $0$이고, 따라서 $H^1(C,\mathcal{N}_{C/\mathbb{P}^N})=0$이다. 이제 [정리 4](#thm4){: data-lid="wbzpf" }에서 1을 얻는다. 

식 ($2$)에 $\Hom_C(-,\mathcal{O}_C)$를 취하면 exact sequence

$$H^0(C,\mathcal{N}_{C/\mathbb{P}^N})\rightarrow\Ext^1_C(\Omega_{C/\mathbb{K}},\mathcal{O}_C)\rightarrow\Ext^1_C(\Omega_{\mathbb{P}^N}\vert_C,\mathcal{O}_C)=H^1(C,\mathcal{T}_{\mathbb{P}^N}\vert_C)=0$$

을 얻는다. $\mathbb{K}[\epsilon]$ 위의 embedded deformation에서 embedding을 잊는 것이 첫째 map이라는 것은 affine open subset마다 [\[스킴\] §변형이론과 여접 복합체, ⁋정리 5](/ko/math/scheme_theory/deformation_theory#thm5){: data-lid="lt08j" }의 내용이다. 이것이 2이다. 

3을 위하여 $C$가 $\delta$개의 node와 $c$개의 irreducible component를 갖고, normalization의 component $\widetilde{C}_j$의 genus가 $g_j$이며 node의 preimage를 $m_j$개 포함한다 하자. $\sum_jm_j=2\delta$이고 $g=\sum_jg_j+\delta-c+1$이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 2](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop2){: data-lid="cutyt" }) $\mathcal{T}_C\cong\nu_\ast(\mathcal{T}_{\widetilde{C}}(-D))$이므로 ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 4](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop4){: data-lid="rq1g6" })

$$\rchi(\mathcal{T}_C)=\sum_{j=1}^c\bigl((2-2g_j-m_j)+1-g_j\bigr)=3c-3\sum_{j=1}^cg_j-2\delta=3-3g+\delta$$

이다. $\sExt^1(\Omega_{C/\mathbb{K}},\mathcal{O}_C)$는 node마다 $1$차원이다. ([\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 3](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop3){: data-lid="rw7k7" }) 식 ($1$)과 식 ($3$)에서

$$\begin{aligned}h^0(\mathcal{N}_{C/\mathbb{P}^N})&=\rchi(\mathcal{T}_{\mathbb{P}^N}\vert_C)-\rchi(\mathcal{T}_C)+\delta\\&=(N+1)(d+1-g)-(1-g)+3g-3\\&=(N+1)d-(N-3)(g-1)\end{aligned}$$

을 얻는다. 
:::

$C$가 genus $g\geq2$의 smooth curve이고 $N=d-g$라 하면 이 차원은

$$(N+1)d-(N-3)(g-1)=\bigl((N+1)^2-1\bigr)+g+(3g-3)$$

으로 쓸 수 있다. 첫째 항은 $\PGL(N+1;\mathbb{K})$의 차원이고, $g=h^1(C,\mathcal{O}_C)$는 $C$를 고정하고 line bundle $\mathcal{O}_C(1)$만을 변형하는 방향의 개수이며, $3g-3$은 $C$ 자체의 deformation의 개수이다. 

[정리 6](#thm6){: data-lid="f5exr" }의 둘째 결과는 $\mathbb{K}[\epsilon]$ 위의 deformation에 대한 것이지만, 같은 가정에서 더 높은 order의 deformation에 대해서도 다음이 성립한다. 

::: 명제 7
$A'\rightarrow A$가 kernel이 $J$인 small extension이고, $C_{A'}\rightarrow\Spec A'$이 flat projective morphism, $C_A=C_{A'}\times_{\Spec A'}\Spec A$라 하자. Closed fiber $C$가 pure dimension $1$이고, closed embedding $\iota_A:C_A\rightarrow\mathbb{P}^N_A$에 대하여 $H^1(C,\mathcal{O}_C(1))=0$이라 하자. 그럼 $\iota_A$는 closed embedding $C_{A'}\rightarrow\mathbb{P}^N_{A'}$으로 확장된다. 
:::
::: 증명
$\mathcal{L}_A=\iota_A^\ast\mathcal{O}(1)$이라 하자. $C_{A'}$은 $A'$ 위에서 flat이고 $J$는 $\mathfrak{m}_{A'}$에 의하여 소멸하므로 $J\mathcal{O}_{C_{A'}}\cong J\otimes_\mathbb{K}\mathcal{O}_C$이고, $J^2=0$이므로 exact sequence

$$1\rightarrow J\otimes_\mathbb{K}\mathcal{O}_C\overset{j\mapsto1+j}{\rightarrow}\mathcal{O}_{C_{A'}}^\times\rightarrow\mathcal{O}_{C_A}^\times\rightarrow1$$

을 얻는다. $H^2(C,\mathcal{O}_C)=0$이므로 $\mathcal{L}_A$는 $C_{A'}$ 위의 line bundle $\mathcal{L}_{A'}$으로 확장된다. 다시 exact sequence $0\rightarrow J\otimes_\mathbb{K}\mathcal{O}_C(1)\rightarrow\mathcal{L}_{A'}\rightarrow\mathcal{L}_A\rightarrow0$과 $H^1(C,\mathcal{O}_C(1))=0$에 의하여, $\iota_A$를 정의하는 section $s_0,\ldots,s_N$은 $\mathcal{L}_{A'}$의 section으로 확장된다. Nakayama 보조정리에 의하여 이들은 $\mathcal{L}_{A'}$을 생성하므로 $\iota_A$의 확장 $\iota_{A'}:C_{A'}\rightarrow\mathbb{P}^N_{A'}$을 정의한다. $\iota_{A'}$은 위상공간으로서는 $C\rightarrow\mathbb{P}^N$과 같고, $\mathcal{O}_{\mathbb{P}^N_{A'}}\rightarrow\iota_{A'\ast}\mathcal{O}_{C_{A'}}$은 nilpotent ideal $\mathfrak{m}_{A'}$을 법으로 전사이므로 전사이다. 
:::

::: 따름정리 8
$C\subseteq\mathbb{P}^N$이 connected projective nodal curve이고 $H^1(C,\mathcal{O}_C(1))=0$이면, $[C]$는 connected smooth curve를 나타내는 $H$의 점들의 closure에 속한다. 
:::
::: 증명
Node $p$에서의 first-order local deformation의 공간을 $T_p^1$이라 하자. [정리 6](#thm6){: data-lid="65kmg" }의 전사와 [\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋정리 5](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#thm5){: data-lid="6g7ib" }의 전사 $\Ext^1_C(\Omega_{C/\mathbb{K}},\mathcal{O}_C)\rightarrow\bigoplus_pT_p^1$을 합성하여, 모든 $T_p^1$에서의 image가 $0$이 아닌 $v\in H^0(C,\mathcal{N}_{C/\mathbb{P}^N})$을 택하자. $H$가 $[C]$에서 smooth이므로, $[C]$를 지나고 그 점에서의 tangent vector가 $v$인 smooth curve $B\subseteq H$가 존재한다. $B$의 $[C]$에서의 local parameter를 $t$, universal family의 $B$로의 restriction을 $\mathcal{C}_B\rightarrow B$라 하자. 

[\[그로모프-위튼 이론\] §마디 곡선의 변형, ⁋명제 10](/ko/math/gromov-witten_theory/deformations_of_nodal_curves#prop10){: data-lid="4notd" }의 versal family를 pull back하면, $\mathcal{C}_B$의 node $p$에서의 complete local ring은 적당한 $s\in t\mathbb{K}[[t]]$에 대하여 $\mathbb{K}[[t,x,y]]/(xy-s)$이다. $v$의 $T_p^1$에서의 image가 $0$이 아니므로 $s$는 $t$에 unit을 곱한 것이고, 이 ring은 $\mathbb{K}[[x,y]]$이다. $\mathcal{C}_B\rightarrow B$가 smooth가 아닌 locus는 이 ring에서 ideal $(x,y)$로 정의되므로 $p$는 그 locus의 isolated point이다. $C$의 다른 점들에서 $\mathcal{C}_B\rightarrow B$는 smooth이다. $\mathcal{C}_B\rightarrow B$가 proper이므로 $B$를 줄이면 smooth가 아닌 점은 $C$의 node들뿐이고, $[C]$가 아닌 $b\in B$ 위의 fiber는 smooth이다. $h^0(C,\mathcal{O}_C)=1$이므로 semicontinuity에 의하여 $B$를 더 줄이면 이 fiber들은 connected이다. ([§Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="maoug" })
:::

## Twisted cubic의 Hilbert scheme

Hilbert scheme은 irreducible일 필요도, 여러 component의 차원이 같을 필요도 없다. Twisted cubic의 Hilbert polynomial $3n+1$에 대하여 $H=\operatorname{Hilb}^{3n+1}(\mathbb{P}^3)$이라 하자. Smooth plane cubic $E$와 $E$ 밖의 점 $p$의 disjoint union도 Hilbert polynomial이 $3n+1$이므로 $H$에 속한다. $\mathbb{P}^3$의 좌표를 $\x,\y,\z,\w$로 적는다. 

::: 명제 9
$H=\operatorname{Hilb}^{3n+1}(\mathbb{P}^3)$에서 twisted cubic들의 locus의 closure를 $H_1$, smooth plane cubic과 그 밖의 한 점의 disjoint union들의 locus의 closure를 $H_2$라 하자. 

1. $H_1$은 $H$의 $12$차원 irreducible component이고, $H$는 twisted cubic을 나타내는 모든 점에서 smooth이다. 
2. $H_2$는 $H$의 $15$차원 irreducible component이고, $H$는 $E\sqcup p$를 나타내는 모든 점에서 smooth이다. 
3. $f=\y^2\w-\x^3-\x^2\w$이고 $Z_0$이 ideal $(\x\z,\y\z,\z^2,f)$로 정의된다 하자. 그럼 $[Z_0]\in H_1\cap H_2$이고 $\dim T_{[Z_0]}H=16$이다. 
:::
::: 증명
1을 보이자. Twisted cubic $C\cong\mathbb{P}^1$에 대하여 $H^1(C,\mathcal{O}_C(1))=H^1(\mathbb{P}^1,\mathcal{O}(3))=0$이므로, [정리 6](#thm6){: data-lid="3i1ia" }에 의하여 $H$는 $[C]$에서 smooth이고 차원은 $4\cdot3-0=12$이다. Twisted cubic들은 모두 projectively equivalent이므로 그 locus는 $\PGL(4;\mathbb{K})$의 orbit이고, stabilizer가 $\Aut(\mathbb{P}^1)=\PGL(2;\mathbb{K})$이므로 이 locus는 irreducible이고 차원은 $15-3=12$이다. 따라서 $H_1$은 component이다. 

2를 보이자. 평면의 선택이 $3$차원, 그 안의 cubic의 선택이 $9$차원, 점의 선택이 $3$차원이므로 이 locus는 irreducible이고 차원은 $15$이다. $Z=E\sqcup p$에서 $E$는 degree $1$과 degree $3$의 hypersurface의 complete intersection이고 genus는 $1$이므로

$$h^0(\mathcal{N}_{Z/\mathbb{P}^3})=h^0(\mathcal{O}_E(1))+h^0(\mathcal{O}_E(3))+\dim T_p\mathbb{P}^3=3+9+3=15$$

이다. $15\leq\dim_{[Z]}H\leq\dim T_{[Z]}H=15$이므로 $H$는 $[Z]$에서 smooth이고 $H_2$는 component이다. 

3을 보이자. 우선 $Z_0$의 Hilbert polynomial을 구한다. $Q=\mathbb{K}[\x,\y,\w]/(f)$라 하면 $f\in(\x,\y)$이므로, $R=\mathbb{K}[\x,\y,\z,\w]/(\x\z,\y\z,\z^2,f)$의 $n$차 성분은 

$$R_n=Q_n\oplus\mathbb{K}\cdot\z\w^{n-1}\qquad(n\geq1)$$

이고 차원은 $3n+1$이다. 이제 $a\neq0$에 대하여 $\mathbb{P}^1$의 좌표 $[s:u]$의 cubic form들이 주는 embedding

$$[s:u]\mapsto[(s^2-u^2)u:s(s^2-u^2):asu^2:u^3]$$

의 image를 $C_a$라 하자. 네 cubic form은 일차독립이므로 $C_a$는 twisted cubic이다. $C_a$ 위에서는

$$\x\z=a\y\w,\qquad\y\z=a\x(\x+\w),\qquad\z^2=a^2\w(\x+\w),\qquad f=0$$

이 성립한다. $C_a$들의 family의 $a\rightarrow0$에서의 flat limit의 ideal은 $\x\z,\y\z,\z^2,f$를 포함하므로, 이 limit은 $Z_0$의 closed subscheme이다. 둘의 Hilbert polynomial이 모두 $3n+1$이므로 limit은 $Z_0$이고 $[Z_0]\in H_1$이다. 또 평면 $\{\z=0\}$ 안의 smooth cubic $E_a$들을 singular point $[0:0:1]$을 갖는 cubic $E_0=\{\z=f=0\}$으로 가져가면 $E_0\sqcup p$는 $H_2$에 속한다. $a\neq0$에 대하여 $p_a=[0:0:a:1]$이라 하면 $E_0\sqcup p_a$의 ideal은 $\x\z,\y\z,\z(\z-a\w)$와, $f\in(\x,\y)$이므로 $f$를 포함한다. 따라서 $a\rightarrow0$의 limit은 같은 논증에 의하여 $Z_0$이고 $[Z_0]\in H_2$이다. 

마지막으로 $T_{[Z_0]}H=\Hom(\mathcal{I}_{Z_0},\mathcal{O}_{Z_0})$을 계산한다. $E_0\subseteq Z_0$의 ideal sheaf는 점 $[0:0:0:1]$에 support를 갖는 길이 $1$의 sheaf이고 $n\geq1$이면 $Q_n\cong H^0(\mathcal{O}_{E_0}(n))$이므로 $R_n\cong H^0(\mathcal{O}_{Z_0}(n))$이다. $f=\x\alpha+\y\beta$, $\alpha=-\x^2-\x\w$, $\beta=\y\w$로 적자. $f$가 $\z$로 나누어지지 않으므로, 네 generator 사이의 relation들은

$$\y(\x\z)-\x(\y\z),\quad\z(\x\z)-\x(\z^2),\quad\z(\y\z)-\y(\z^2),\quad\z f-\alpha(\x\z)-\beta(\y\z)$$

로 생성된다. 따라서 $T_{[Z_0]}H$는 $\x\z,\y\z,\z^2,f$의 image $A_1,A_2,A_3\in R_2$와 $A_4\in R_3$ 가운데

$$\y A_1=\x A_2,\qquad\z A_1=\x A_3,\qquad\z A_2=\y A_3,\qquad\z A_4=\alpha A_1+\beta A_2$$

를 만족하는 것들의 공간이다. $A_i=A_i^\circ+c_i\z\w$ ($i\leq3$), $A_4=A_4^\circ+c_4\z\w^2$, $A_i^\circ\in Q$로 적자. $R$에서 $\x\z=\y\z=\z^2=0$이므로 $c_1,\ldots,c_4$는 임의이고, $q\in Q$에 대하여 $\z q$는 $q$의 $[0:0:1]$에서의 값과 $\z$, $\w$의 거듭제곱의 곱이다. 첫째 식은 $\y A_1^\circ-\x A_2^\circ=\lambda f$인 $\lambda\in\mathbb{K}$가 존재한다는 것이고, 이를 풀면

$$A_1^\circ=\lambda\beta+\x\ell,\qquad A_2^\circ=-\lambda\alpha+\y\ell$$

인 $\x,\y,\w$의 linear form $\ell$이 유일하게 존재한다. $\alpha,\beta$는 $[0:0:1]$에서 $0$이므로 $\z A_1=\z A_2=0$이고, $f$가 irreducible이므로 $\x A_3^\circ=\y A_3^\circ=0$에서 $A_3^\circ=0$이다. 또 $\alpha A_1+\beta A_2=\ell f=0$이므로 마지막 식은 $A_4^\circ$이 $[0:0:1]$에서 $0$이라는 것이다. $Q_3$은 $9$차원이므로 이러한 $A_4^\circ$은 $8$차원을 이룬다. $\lambda$가 $1$차원, $\ell$이 $3$차원, $c_1,\ldots,c_4$가 $4$차원이므로 전체의 차원은 $1+3+4+8=16$이다. 
:::

$Z_0$은 singular plane cubic $E_0$에 그 singular point $[0:0:0:1]$의 $\mathbb{P}^3$에서의 first-order neighborhood를 더한 것이다. 실제로 $\mathfrak{m}$을 이 점의 ideal이라 하면 $f\in\mathfrak{m}^2$이므로, $\z g+fh\in\mathfrak{m}^2$인 것은 이 점에서 $g\in\mathfrak{m}$인 것과 같고 따라서 $Z_0$의 ideal은 $(\z,f)\cap\mathfrak{m}^2$이다. Singular plane cubic마다 이렇게 얻는 subscheme들은 평면의 선택 $3$차원과 singular plane cubic의 선택 $8$차원으로 parametrize되므로 $H_1\cap H_2$는 $11$차원의 locus를 포함한다. $12+15-11=16$이므로, tangent space의 차원 $16$은 두 component가 이 locus에서 transversal하게 만난다는 것과 맞는다. 실제로 이것이 전부이다. 

::: 정리 10 (Piene–Schlessinger)
$\mathbb{K}$의 표수가 $2$와 $3$이 아니라 하자. $\operatorname{Hilb}^{3n+1}(\mathbb{P}^3)=H_1\cup H_2$이고, $H_1$과 $H_2$는 각각 $12$차원과 $15$차원의 smooth rational variety이다. 둘은 transversal하게 만나고, $H_1\cap H_2$는 $11$차원의 smooth rational variety이다. 
:::

## Mumford의 예

[정리 4](#thm4){: data-lid="5ojxb" }의 하한과 상한 사이의 차이는 실제로 나타난다. 더 나쁜 것은, smooth curve만을 보더라도 Hilbert scheme의 component 전체가 non-reduced일 수 있다는 것이다. $S\subseteq\mathbb{P}^3$를 smooth cubic surface, $L\subseteq S$를 직선, $h$를 $S$의 hyperplane class라 하고, linear system $\lvert4h+2L\rvert$의 smooth curve $C$를 생각하자. 

::: 명제 11
$\lvert4h+2L\rvert$의 일반적인 원소 $C$는 degree $14$, genus $24$의 smooth connected curve이다. $S$, $L$과 $C$를 모두 움직여 얻는 이러한 smooth curve들의 locus $\mathcal{W}\subseteq\operatorname{Hilb}^{14n-23}(\mathbb{P}^3)$은 irreducible이고 차원이 $56$이지만, 모든 $[C]\in\mathcal{W}$에서 tangent space의 차원은 $57$이다. 
:::
::: 증명
$S$ 위에서 $K_S=-h$, $h^2=3$, $h\cdot L=1$, $L^2=-1$이다. Exact sequence

$$0\rightarrow\mathcal{O}_S(h)\rightarrow\mathcal{O}_S(h+L)\rightarrow\mathcal{O}_L(h+L)\cong\mathcal{O}_L\rightarrow0$$

과 $H^1(S,\mathcal{O}_S(h))=0$에 의하여 $\mathcal{O}_S(h+L)$은 $L$ 위에서 $0$이 되지 않는 section을 갖고, $L$ 밖에서는 $\lvert h\rvert+L$이 base point를 갖지 않으므로 $\lvert h+L\rvert$은 base point를 갖지 않는다. 따라서 $4h+2L=2h+2(h+L)$은 very ample이고, 일반적인 원소는 smooth하고 connected이다. $C\cdot h=12+2=14$이고

$$C^2=16\cdot3+16-4=60,\qquad2g-2=C\cdot(C+K_S)=60-14=46$$

이므로 $g=24$이다. 

$\deg\mathcal{O}_C(C)=60>46$이므로 $h^0(\mathcal{O}_C(C))=60-23=37$이고 $H^1(\mathcal{O}_C(C))=0$이다. $H^1(S,\mathcal{O}_S)=0$이므로 exact sequence $0\rightarrow\mathcal{O}_S\rightarrow\mathcal{O}_S(C)\rightarrow\mathcal{O}_C(C)\rightarrow0$에서 $h^0(\mathcal{O}_S(C))=38$이고 $\lvert C\rvert\cong\mathbb{P}^{37}$이다. $14>9$이므로 $C$는 서로 다른 두 irreducible cubic surface의 교집합에 포함될 수 없고, $S$는 $C$로 결정된다. $S$ 위의 직선은 유한개이므로 $\mathcal{W}$의 차원은 cubic surface의 차원 $19$와 $37$의 합인 $56$이다. 직선 $L$을 포함하는 cubic surface들은 projective space를 이루므로 짝 $(S,L)$들의 공간은 irreducible이고, $\mathcal{W}$도 irreducible이다. 

$\mathcal{N}_{S/\mathbb{P}^3}\vert_C=\mathcal{O}_C(3)$이므로 exact sequence

$$0\rightarrow\mathcal{O}_C(C)\rightarrow\mathcal{N}_{C/\mathbb{P}^3}\rightarrow\mathcal{O}_C(3)\rightarrow0$$

에서 $h^0(\mathcal{N}_{C/\mathbb{P}^3})=37+h^0(\mathcal{O}_C(3))$이다. Adjunction에 의하여 $\omega_C=\mathcal{O}_C(C+K_S)=\mathcal{O}_C(3h+2L)$이므로 $h^1(\mathcal{O}_C(3))=h^0(\omega_C(-3))=h^0(\mathcal{O}_C(2L))$이다. $\mathcal{O}_S(2L-C)=\mathcal{O}_S(-4h)$의 $H^0$과 $H^1$은 모두 $0$이므로 $h^0(\mathcal{O}_C(2L))=h^0(\mathcal{O}_S(2L))$이고, $L^2<0$이므로 이는 $1$이다. 따라서 $h^0(\mathcal{O}_C(3))=42-23+1=20$이고 $h^0(\mathcal{N}_{C/\mathbb{P}^3})=57$이다. 
:::

$56=4\cdot14$는 [정리 4](#thm4){: data-lid="9dk8m" }의 하한과 같으므로, 이 계산만으로는 $\mathcal{W}$의 closure가 $57$차원의 component에 포함될 가능성이 남는다. 이를 배제하는 것이 Mumford의 정리이다. 

::: 정리 12 (Mumford)
$\mathbb{K}$의 표수가 $0$이라 하자. $\mathcal{W}$의 closure는 $\operatorname{Hilb}^{14n-23}(\mathbb{P}^3)$의 irreducible component이다. 따라서 이 component의 모든 점에서 Hilbert scheme은 reduced가 아니다. 
:::

마지막 문장은 [명제 11](#prop11){: data-lid="rd04p" }에서 나온다. $\mathcal{W}$의 일반적인 점 근방에서 Hilbert scheme이 reduced라면 smooth인 점이 조밀하여야 하는데, 차원은 $56$이고 tangent space는 $57$차원이기 때문이다. Component라는 주장의 핵심은 다음의 차원 계산이다. $\mathcal{W}$의 closure가 component가 아니라면 이를 포함하는 더 큰 irreducible family가 있고, 그 차원은 $57$ 이상이고, 그 일반적인 원소 $C'$은 cubic surface에 포함되지 않는다. $h^0(\mathcal{I}_{C'}(3))=1$이라면 이 cubic surface는 $S$로 specialize되므로 smooth이고, 그러한 $C'$들의 차원은 위의 계산과 같이 $56$이기 때문이다. $\deg\mathcal{O}_{C'}(4)=56>46$이므로 $h^0(\mathcal{O}_{C'}(4))=33$이고, $h^0(\mathcal{O}_{\mathbb{P}^3}(4))=35$이므로 $C'$은 서로 다른 두 irreducible quartic surface에 포함된다. 이 두 quartic의 complete intersection에서 $C'$을 뺀 나머지는 degree $2$, arithmetic genus $0$의 plane conic $Q$이다. $Q$의 선택은 $8$차원이고, $Q$를 포함하는 quartic들의 $26$차원 공간에서 $2$차원 부분공간의 선택은 $2\cdot24=48$차원이며, 이들이 $C'$을 결정하므로 $C'$들의 차원은 $56$ 이하이다. 이는 모순이다. 

---

**참고문헌**

**[Har]** R. Hartshorne, *Deformation theory*, Springer, 2010.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Mum]** D. Mumford, *Further pathologies in algebraic geometry*, American Journal of Mathematics **84** (1962), 642–648.  
**[PS]** R. Piene, M. Schlessinger, *On the Hilbert scheme compactification of the space of twisted cubics*, American Journal of Mathematics **107** (1985), 761–774.
