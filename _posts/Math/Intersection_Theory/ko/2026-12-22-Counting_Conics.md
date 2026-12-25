---
title: "Conic의 수와 residue formula"
description: "평면을 기억하는 conic들의 parameter space를 Grassmannian 위의 projective bundle로 구성하고, quintic threefold에 포함되는 conic들을 rank 11 vector bundle의 zero scheme으로 기술한다. 일반적인 quintic threefold가 정확히 609250개의 conic을 포함한다는 것을 증명하고, 같은 수를 Bott residue formula로 계산한다."
excerpt: "Conic의 parameter space, quintic threefold의 609250개 conic, residue formula"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/counting_conics
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 34

published: false
---

[§Hypersurface 위의 직선, ⁋정리 9](/ko/math/intersection_theory/lines_on_hypersurfaces#thm9){: data-lid="glbip" }에서 우리는 일반적인 quintic threefold가 정확히 $2875$개의 직선을 포함한다는 것을 증명하였다. 이번 글에서는 같은 방법으로 conic을 센다. 직선의 경우와 다른 것은 parameter space이다. 직선들의 공간은 Grassmannian으로 이미 compact하지만, smooth conic들의 공간은 그렇지 않으므로 smooth conic이 degenerate한 것들을 더해야 하고, 더한 점들이 개수에 기여하는지를 따로 확인해야 한다. 

우리는 이 공간을 구성하고, 일반적인 quintic threefold $X$에 대하여 $X$에 포함되는 conic들의 scheme이 유한하고 reduced라는 것과 그 점이 모두 smooth conic이라는 것, 그리고 그 개수가 $609250$이라는 것을 임의의 표수에서 증명한다. 반면 이 공간이 Hilbert scheme이라는 것과, stable map들의 공간에서 같은 문제를 다룰 때 나타나는 multiple cover의 기여는 증명 없이 진술한다. 

$V=\mathbb{K}^5$라 하고 $\mathbb{P}^4=\mathbb{P}(V)$의 coordinate을 $\x_0,\ldots,\x_4$라 하자. $G=\Gr(3,5)$는 평면 $\Pi=\mathbb{P}(U)\subseteq\mathbb{P}^4$들의 공간이고, 그 차원은 $6$이다. $G$의 universal subbundle을 $\mathcal{S}$라 한다. 

## Conic의 parameter space

$\mathbb{P}^4$의 conic은 하나의 평면에 포함되고, 그 평면에서 이차식 하나로 정의된다. 따라서 다음을 정의한다. 

::: 정의 1
Rank $6$ vector bundle $\Sym^2\mathcal{S}^\vee$의 projective bundle 

$$\rho:M=\mathbb{P}(\Sym^2\mathcal{S}^\vee)\rightarrow G$$

의 점을 $\mathbb{P}^4$의 *conic*이라 부른다. 
:::

$M$은 $6+5=11$차원의 smooth projective variety이다. $M$의 점은 평면 $\Pi=\mathbb{P}(U)$와 $0$이 아닌 이차식 $q\in\Sym^2U^\vee$가 정의하는 $\mathbb{P}(\Sym^2U^\vee)$의 점 $[q]$의 쌍이고, 이에 대응되는 subscheme은 $C=\{q=0\}\subseteq\Pi$이다. $C$는 smooth이거나, 서로 다른 두 직선의 합이거나, 직선 위의 중복도 $2$인 구조이다. 셋째 경우 $C$는 $\Pi$를 결정한다. 직선 $L$을 포함하는 평면들은 $\mathbb{P}^2$를 이루고, 이들 각각에 대하여 $L$을 support로 갖는 서로 다른 $C$가 하나씩 있다. 한편 $C$의 Hilbert polynomial은 세 경우 모두 $2\t+1$이고, $M$은 이 polynomial을 갖는 $\mathbb{P}^4$의 closed subscheme들의 Hilbert scheme과 같다. 우리는 이 사실을 사용하지 않는다. 

$M$의 tautological line bundle은 $\mathcal{O}(-1)\subseteq\rho^\ast\Sym^2\mathcal{S}^\vee$이고 그 $(\Pi,[q])$에서의 fiber는 $q$가 생성하는 직선이다. $q$를 곱하는 $\Sym^3U^\vee\rightarrow\Sym^5U^\vee$는 단사이므로 $\mathcal{O}(-1)\otimes\Sym^3\mathcal{S}^\vee$는 $\Sym^5\mathcal{S}^\vee$의 rank $10$ subbundle이다. 여기서 $\rho$에 의한 pullback은 표기에서 생략하였다. 이제 $M$ 위의 vector bundle 

$$\mathcal{E}=\Sym^5\mathcal{S}^\vee\big/\bigl(\mathcal{O}(-1)\otimes\Sym^3\mathcal{S}^\vee\bigr)$$

을 생각하자. 이 vector bundle의 rank는 $21-10=11$이고, $H^1(\Pi,\mathcal{O}_\Pi(3))=0$이므로 $(\Pi,[q])$에서의 fiber는 $H^0(C,\mathcal{O}_C(5))$이다. $f\in\Sym^5V^\vee$를 $U$에 제한한 것은 $\Sym^5\mathcal{S}^\vee$의 section을 정의하고, 따라서 $\mathcal{E}$의 section $s_f$를 정의한다. 

$X=\{f=0\}\subseteq\mathbb{P}^4$에 대하여 $s_f$가 $(\Pi,[q])$에서 $0$인 것은 $f\vert_C=0$, 즉 $C\subseteq X$인 것과 동치이다. $Z(s_f)$의 scheme 구조 또한 Fano scheme의 경우와 같은 뜻을 갖는다. Morphism $T\rightarrow M$은 $V\otimes\mathcal{O}_T$의 rank $3$ subbundle $\mathcal{U}$와 $\Sym^2\mathcal{U}^\vee$의 line subbundle로 주어지고, 이는 conic들의 family $\mathcal{C}\subseteq\mathbb{P}(\mathcal{U})\subseteq T\times\mathbb{P}^4$를 정의한다. $\mathcal{E}$의 $T$로의 pullback은 $\mathcal{O}_\mathcal{C}(5)$의 pushforward이고 $s_f$의 pullback은 $f$가 정의하는 section이므로, $T\rightarrow M$이 $Z(s_f)$를 지나는 것은 $\mathcal{C}\subseteq T\times X$인 것과 동치이다. 

$\dim M=\rank\mathcal{E}=11$이므로 $Z(s_f)$의 기대되는 차원은 $0$이다. [§Refined Gysin homomorphism의 성질, ⁋명제 3](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop3){: data-lid="abiqf" }에 의하여, $\mathcal{E}$의 total space를 $E$라 하면 임의의 quintic $X$에 대하여 class 

$$0_E^![M]\in A_0(Z(s_f))$$

가 정의되고 그 degree는 $\deg(c_{11}(\mathcal{E})\cap[M])$이다. 이 수가 실제 conic의 개수가 되는 $X$를 알기 위해서는 $Z(s_f)$의 tangent space를 계산해야 한다. 

## Tangent space와 유한성

$C=(\Pi,[q])\in Z(s_f)$라 하고 $\Pi=\{\x_3=\x_4=0\}$이도록 coordinate을 택하자. $f\vert_\Pi$는 $q$로 나누어지므로 $A\in\Sym^3U^\vee$와 $B_3,B_4\in\Sym^4U^\vee$가 존재하여 

$$f\equiv qA+\x_3B_3+\x_4B_4\pmod{(\x_3,\x_4)^2}\tag{1}$$

이다. 여기서 $U^\vee$는 $\x_0,\x_1,\x_2$로 생성되는 vector space이다. 이로부터 정의되는 선형사상 

$$\delta_C:\Sym^2U^\vee/(q)\oplus U^\vee\oplus U^\vee\rightarrow\Sym^5U^\vee/(q\cdot\Sym^3U^\vee);\qquad(a,l_3,l_4)\mapsto-aA+l_3B_3+l_4B_4$$

을 생각하자. 양변의 차원은 각각 $5+3+3=11$과 $21-10=11$이다. 

::: 명제 2
$C\in Z(s_f)$에 대하여 다음이 성립한다. 

1. $Z(s_f)$의 $C$에서의 Zariski tangent space는 $\ker\delta_C$이다. 특히 $\delta_C$가 isomorphism이면 $C$는 $Z(s_f)$의 reduced인 isolated point이다. 
2. $C$가 smooth이고 $X$가 $C$의 모든 점에서 smooth이면 $\ker\delta_C\cong H^0(C,N_{C/X})$이고 $\coker\delta_C\cong H^1(C,N_{C/X})$이다. 
:::
::: 증명
1. $\Pi$의 근방에서 $G$의 점은 $\x_3=l_3$, $\x_4=l_4$인 평면들이고, $(l_3,l_4)\in U^\vee\oplus U^\vee$가 그 coordinate이다. $\Sym^2U^\vee$에서 $q$가 생성하는 직선의 complement $W$를 고정하면, $C$의 근방에서 $M$의 점은 $(l_3,l_4)$와 $a\in W$에 대하여 $q+a$가 정의하는 conic이다. 이 점에서 $s_f$의 값은 $f(\x_0,\x_1,\x_2,l_3,l_4)$가 $(q+a)\Sym^3U^\vee$를 법으로 정의하는 class이고, 식 (1)에 의하여 $(a,l_3,l_4)$에 대한 이차 이상의 항을 무시하면 

    $$qA+l_3B_3+l_4B_4=(q+a)A-aA+l_3B_3+l_4B_4$$

    이다. $q\cdot\Sym^3U^\vee$의 complement를 택하여 $\mathcal{E}$를 $C$의 근방에서 trivialize하자. 위의 class는 $a$, $l_3$, $l_4$에 대하여 상수항을 갖지 않으므로 그 일차항은 $\delta_C(a,l_3,l_4)$이고, 이것이 $Z(s_f)$를 정의하는 $11$개의 식의 미분이다. 
2. $C$는 $\Pi$ 위에서 $q$로 정의되므로 $N_{C/\mathbb{P}^4}=\mathcal{O}_C(2)\oplus\mathcal{O}_C(1)^{\oplus2}$이다. $C\cong\mathbb{P}^1$이고 $\mathcal{O}_C(1)$의 degree는 $2$이므로 $H^0(C,\mathcal{O}_C(2))=\Sym^2U^\vee/(q)$이고 $H^0(C,\mathcal{O}_C(1))=U^\vee$이며, $H^1(C,N_{C/\mathbb{P}^4})=0$이다. $X$가 $C$를 따라 smooth이므로 exact sequence 

    $$0\rightarrow N_{C/X}\rightarrow\mathcal{O}_C(2)\oplus\mathcal{O}_C(1)^{\oplus2}\overset{(A,B_3,B_4)}{\rightarrow}\mathcal{O}_C(5)\rightarrow0$$

    을 얻는다. 첫째 성분의 부호를 바꾸면 이 sequence의 가운데 morphism이 global section들에 유도하는 선형사상은 $\delta_C$이고, 주장은 long exact sequence이다. 
:::

직선의 경우와 같이, 일반적인 $X$에 대한 주장을 얻으려면 $\delta_C$가 isomorphism인 $C\subseteq X$를 하나 찾으면 된다. 

::: 보조정리 3
$q=\x_1^2-\x_0\x_2$이고 $f=q\x_0^3+\x_3\x_0\x_1\x_2^2+\x_4\x_2^4$이면, $C=\{q=\x_3=\x_4=0\}$에 대하여 $\delta_C$는 isomorphism이다. 
:::
::: 증명
$[t:u]\mapsto[t^2:tu:u^2]$에 의하여 $C\cong\mathbb{P}^1$이고, 이에 의한 $\Sym^mU^\vee/(q\cdot\Sym^{m-2}U^\vee)$의 image는 $t,u$에 대한 degree $2m$인 homogeneous polynomial 전체이다. $A=\x_0^3$, $B_3=\x_0\x_1\x_2^2$, $B_4=\x_2^4$은 각각 $t^6$, $t^3u^5$, $u^8$이 된다. $a$가 degree $4$인 monomial들을, $l_3$과 $l_4$가 degree $2$인 monomial들을 움직일 때 $aA$, $l_3B_3$, $l_4B_4$는 각각 

$$t^{10},\ldots,t^6u^4,\qquad t^5u^5,t^4u^6,t^3u^7,\qquad t^2u^8,tu^9,u^{10}$$

이고, 이들은 degree $10$인 $11$개의 monomial이다. 
:::

::: 정리 4
$\mathbb{P}^4$의 일반적인 quintic hypersurface $X$에 대하여, $X$에 포함되는 conic들의 scheme $Z(s_f)$는 유한하고 reduced이다. 그 점 $C$는 모두 smooth conic이고 $N_{C/X}\cong\mathcal{O}_{\mathbb{P}^1}(-1)\oplus\mathcal{O}_{\mathbb{P}^1}(-1)$이며, 그 개수는 $\deg(c_{11}(\mathcal{E})\cap[M])$이다. 
:::
::: 증명
$P=\mathbb{P}(\Sym^5V^\vee)=\mathbb{P}^{125}$라 하고 incidence variety 

$$I=\{(X,C)\mid C\subseteq X\}\subseteq P\times M$$

을 생각하자. $f\mapsto s_f$가 정의하는 $\Sym^5V^\vee\otimes\mathcal{O}_M\rightarrow\mathcal{E}$는 전사이므로 $I$는 그 kernel의 projective bundle이고, 따라서 smooth이고 irreducible이며 차원은 $114+11=125$이다. Projection $\varphi:I\rightarrow P$의 $X$ 위의 fiber는 $Z(s_f)$이다. 

$\varphi$가 étale이 아닌 점들의 집합 $R\subseteq I$는 closed subset이다. [보조정리 3](#lem3){: data-lid="mxqxg" }의 $(X,C)$에서는 [명제 2](#prop2){: data-lid="nmbem" }에 의하여 $\varphi$의 fiber의 tangent space가 $0$이므로 $\varphi$의 미분은 단사이고, $I$와 $P$는 같은 차원의 smooth variety이므로 $\varphi$는 이 점에서 étale이다. 즉 $R\neq I$이고 $\dim\varphi(R)<125$이다. 또 $D\subseteq M$을 singular conic들의 집합이라 하면 이는 $M$의 proper closed subset이므로, $D$ 위의 $I$의 차원은 $125$보다 작고 그 $\varphi$에 의한 image 또한 $P$의 proper closed subset이다. 이제 $X$를 smooth이고 이 두 closed subset에 속하지 않는 quintic이라 하자. $Z(s_f)$의 모든 점에서 $\varphi$는 étale이므로 $Z(s_f)$는 유한하고 reduced이며, 그 점은 모두 smooth conic이다. 

이러한 $X$와 $C\in Z(s_f)$에 대하여 $\ker\delta_C=0$이고, $\delta_C$의 양변의 차원이 같으므로 $\coker\delta_C=0$이다. [명제 2](#prop2){: data-lid="wb4z6" }에 의하여 $C\cong\mathbb{P}^1$ 위의 rank $2$ bundle $N_{C/X}$의 모든 cohomology는 $0$이고, 이러한 bundle은 $\mathcal{O}(-1)^{\oplus2}$뿐이다. 마지막으로 $M$은 smooth이고 $Z(s_f)$의 codimension은 $\mathcal{E}$의 rank와 같으므로 $s_f$는 regular section이고, [§Segre class와 Chern class, ⁋정리 11](/ko/math/intersection_theory/chern_classes#thm11){: data-lid="agtja" }에 의하여 $\deg(c_{11}(\mathcal{E})\cap[M])$은 $Z(s_f)$의 length이다. 
:::

특히 일반적인 $X$에서는 서로 만나는 두 직선이 없다. 서로 만나는 두 직선은 singular conic을 이루기 때문이다. 직선 위의 중복도 $2$인 conic도 없으며, 이는 $X$에 포함되는 직선 $L$에 대하여 $N_{L/X}\cong\mathcal{O}_L(-1)^{\oplus2}$인 것과 맞는다. 평면 안의 중복도 $2$인 구조는 $\mathcal{O}_L(1)$에서 $N_{L/X}$로의 $0$이 아닌 homomorphism을 주어야 하는데, 이러한 것은 존재하지 않는다. 

## Chern class의 계산

$x,y,z$를 $\mathcal{S}^\vee$의 Chern root, $\zeta=c_1(\mathcal{O}(1))$이라 하자. [§Segre class와 Chern class, ⁋명제 10](/ko/math/intersection_theory/chern_classes#prop10){: data-lid="iemvw" }과 [§Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="v8v7b" }에 의하여 

$$c(\mathcal{E})=\frac{\prod_{i+j+k=5}(1+ix+jy+kz)}{\prod_{i+j+k=3}(1-\zeta+ix+jy+kz)}\tag{2}$$

이다. $M$ 위의 적분은 두 단계로 계산한다. 먼저 $m\geq0$에 대하여 $\rho_\ast(\zeta^{5+m}\cap[M])=s_m(\Sym^2\mathcal{S}^\vee)\cap[G]$이고, $s(\Sym^2\mathcal{S}^\vee)$는 $c(\Sym^2\mathcal{S}^\vee)$의 inverse이다. 다음으로 $G$ 위에서는 degree $6$인 symmetric polynomial $g$에 대하여 

$$\deg\bigl(g(x,y,z)\cap[G]\bigr)=\text{$(x-y)(x-z)(y-z)g(x,y,z)$에서의 $x^4y^3z^2$의 계수}$$

이다. 이는 [§Hypersurface 위의 직선, ⁋명제 5](/ko/math/intersection_theory/lines_on_hypersurfaces#prop5){: data-lid="unc6q" }의 증명에서와 같이 양변을 Schur polynomial $s_\lambda$에 대해 비교하면 얻어지고, 양변은 $\lambda=(2,2,2)$일 때만 $1$이고 그 밖에는 $0$이다. 

::: 정리 5
일반적인 quintic threefold $X\subseteq\mathbb{P}^4$는 정확히 $609250$개의 conic을 포함한다. 
:::
::: 증명
$\mathcal{S}^\vee$의 Chern class를 $\sigma_1=x+y+z$, $\sigma_{11}=xy+xz+yz$, $\sigma_{111}=xyz$로 적자. 식 (2)의 degree $11$ 성분을 $\zeta$의 거듭제곱으로 전개하고 $\rho_\ast$를 취하면 

$$\begin{aligned}\rho_\ast\bigl(c_{11}(\mathcal{E})\cap[M]\bigr)=\bigl(&14400\sigma_1^6+54000\sigma_1^4\sigma_{11}+102100\sigma_1^3\sigma_{111}+51800\sigma_1^2\sigma_{11}^2\\&+44050\sigma_1\sigma_{11}\sigma_{111}+7200\sigma_{11}^3+118300\sigma_{111}^2\bigr)\cap[G]\end{aligned}$$

이다. 위의 계수 공식에 의하면 일곱 monomial $\sigma_1^6$, $\sigma_1^4\sigma_{11}$, $\sigma_1^3\sigma_{111}$, $\sigma_1^2\sigma_{11}^2$, $\sigma_1\sigma_{11}\sigma_{111}$, $\sigma_{11}^3$, $\sigma_{111}^2$의 degree는 차례로 $5,3,1,2,1,1,1$이므로, 구하는 수는 

$$72000+162000+102100+103600+44050+7200+118300=609250$$

이고 주장은 [정리 4](#thm4){: data-lid="qw2ci" }이다. 
:::

$X$가 일반적이지 않으면 $Z(s_f)$는 유한하지 않을 수 있고, 이 때 $609250$은 class $0_E^![M]$의 degree로서만 의미를 갖는다. Component가 smooth이면 그 기여는 excess bundle의 Chern class이다. 

::: 예시 6
$\Pi=\{\x_3=\x_4=0\}$이라 하고, $X$를 $\Pi$를 포함하는 일반적인 quintic이라 하자. $\Pi$의 모든 conic은 $X$에 포함되므로 $Z(s_f)$는 $\rho^{-1}(\Pi)\cong\mathbb{P}^5$를 포함한다. 식 (1)에서 $A=0$이고, $B_3$과 $B_4$는 일반적인 degree $4$ polynomial이다. 

먼저 $\Pi$의 임의의 conic $C=\{q=0\}$에 대하여 $l_3B_3+l_4B_4\in(q)$이면 $l_3=l_4=0$임을 보이자. $(l_3,l_4)\neq0$이라 하자. $q$가 irreducible이면 $C\cong\mathbb{P}^1$ 위에서 $l_i$와 $B_i$의 degree는 각각 $2$와 $8$이므로, $B_3\vert_C$와 $B_4\vert_C$는 degree $6$인 divisor 위에서 함께 $0$이 된다. 이러한 $(B_3,B_4)$는 $C$와 divisor가 주어졌을 때 codimension $12$를 이루고, $C$와 divisor의 선택은 $5+6=11$차원이다. $q$가 일차식 $m$으로 나누어지고 직선 $L=\{m=0\}$ 위에서 $l_3$과 $l_4$가 모두 $0$이 되지는 않는다면, $B_3\vert_L$과 $B_4\vert_L$은 degree $3$인 divisor 위에서 함께 $0$이 된다. 이는 codimension이 $6$인 조건이고 선택은 $2+3=5$차원이다. 남은 경우는 $q=mm'$이고 $l_i=b_im$, $b_i\in\mathbb{K}$인 것이고, 이 때 $b_3B_3+b_4B_4$는 $m'$으로 나누어진다. 이는 codimension이 $5$인 조건이고 선택은 $1+2=3$차원이다. 따라서 일반적인 $(B_3,B_4)$에 대해서는 어느 것도 일어나지 않는다. 

그럼 $\rho^{-1}(\Pi)$의 모든 점에서 $\ker\delta_C=\Sym^2U^\vee/(q)$의 차원은 $5$이고, [명제 2](#prop2){: data-lid="cuasv" }에 의하여 $\rho^{-1}(\Pi)$는 $Z(s_f)$의 open이고 closed인 subscheme이다. $\rho^{-1}(\Pi)=\mathbb{P}^5$의 $M$에서의 normal bundle은 $T_\Pi G\otimes\mathcal{O}$이므로 trivial이고, $\mathcal{E}\vert_{\mathbb{P}^5}$의 total Chern class는 $c(\mathcal{O}(-1)^{\oplus10})^{-1}=(1-\zeta)^{-10}$이다. 따라서 [§Regular embedding의 intersection product, ⁋명제 5](/ko/math/intersection_theory/intersection_products#prop5){: data-lid="0may6" }에 의하여 $\rho^{-1}(\Pi)$의 기여는 

$$\deg\bigl(c_5(\mathcal{E}\vert_{\mathbb{P}^5}/N)\cap[\mathbb{P}^5]\bigr)=\binom{14}{5}=2002$$

이다. 여기서 $N$은 위의 normal bundle이다. $609250$ 가운데 나머지 $607248$은 $\Pi$에 포함되지 않는 conic들의 기여이다. 
:::

## Residue formula에 의한 계산

[정리 5](#thm5){: data-lid="hkrp2" }의 증명에서 긴 계산은 식 (2)의 전개이다. [§Chow group의 localization, ⁋정리 8](/ko/math/intersection_theory/equivariant_localization#thm8){: data-lid="xhyqv" }을 사용하면 이를 유리수들의 합으로 대신할 수 있다. 

$T=\mathbb{G}_m$이 $V$의 $i$번째 coordinate 직선에 weight $w_it$로 작용한다고 하자. $w_0,\ldots,w_4$는 서로 다른 정수이다. $G$의 fixed point는 $\{0,\ldots,4\}$의 원소 $3$개로 이루어진 subset $I$에 대응하는 평면들이고, $I$ 위의 $M$의 fiber는 $\Sym^2$의 monomial $\x_a\x_b$ ($a,b\in I$)들을 basis로 갖는 vector space의 projective space이다. $\x_a\x_b$의 weight는 $-(w_a+w_b)t$이므로, 각각의 $I$에 대하여 여섯 정수 $w_a+w_b$가 서로 다르다고 가정하면 $M$의 fixed point는 $10\cdot6=60$개의 점 $(I,\x_a\x_b)$이다. 

이 점에서 $\mathcal{E}$의 fiber는 $\x_i$ ($i\in I$)들에 대한 degree $5$인 monomial 가운데 $\x_a\x_b$로 나누어지지 않는 $11$개로 생성된다. 또 tangent space의 weight는 $i\in I$, $j\notin I$에 대한 $w_j-w_i$와, $\{c,d\}\neq\{a,b\}$에 대한 $(w_a+w_b)-(w_c+w_d)$들에 $t$를 곱한 것이다. 따라서 

$$\deg\bigl(c_{11}(\mathcal{E})\cap[M]\bigr)=\sum_{I,\{a,b\}}\frac{\prod_\mu\bigl(-w(\mu)\bigr)}{\prod_{i\in I,j\notin I}(w_j-w_i)\prod_{\{c,d\}\neq\{a,b\}}(w_a+w_b-w_c-w_d)}\tag{3}$$

이다. 분자의 $\mu$는 위의 $11$개의 monomial이고, $\mu=\prod\x_i^{m_i}$에 대하여 $w(\mu)=\sum m_iw_i$이다. 

::: 예시 7
$(w_0,w_1,w_2,w_3,w_4)=(-9,-2,0,6,8)$로 두자. 각각의 $I$에서 여섯 정수 $w_a+w_b$는 서로 다르고, 분자의 weight 가운데 $0$이 있는 항을 빼면 식 (3)의 $60$개의 항 가운데 $13$개가 남는다. 가령 $2\in I$이면 $\x_2$의 weight가 $0$이므로 $\x_2^5$을 분자에서 없애는 $\x_2^2$만이 기여할 수 있다. 남는 항들을 $I$에 따라 적으면 

$$\begin{array}{lll}I&\x_a\x_b&\text{기여}\\\hline\{0,1,2\}&\x_2^2&85405/2\\\{0,1,3\}&\x_0^2,\x_0\x_3,\x_3^2&1/2,-51832,-1767/2\\\{0,1,4\}&\x_1^2,\x_1\x_4&187473/4,149017/4\\\{0,2,4\}&\x_2^2&96140\\\{0,3,4\}&\x_0^2,\x_0\x_3,\x_3^2&8303/4,97152,33649/4\\\{1,3,4\}&\x_1^2,\x_1\x_4&-260832,-40128\\\{2,3,4\}&\x_2^2&632320\end{array}$$

이고, 이들의 합은 $609250$이다. 각각의 항은 일반적으로 정수가 아니고 $w_i$의 선택에 따라 달라지지만 그 합은 [정리 5](#thm5){: data-lid="o8fjh" }의 수이다. 
:::

이 방법은 parameter space의 fixed point와 그 tangent space만 알면 적용할 수 있으므로, Chow ring을 알기 어려운 경우에 더 유용하다. Ellingsrud와 Strømme은 twisted cubic들의 Hilbert scheme의 component에 이를 적용하여, 일반적인 quintic threefold가 $317206375$개의 twisted cubic을 포함함을 확인하였다. 

$M$과 같은 구성은 다른 문제에도 쓰인다. 다음 예시에서는 $\mathbb{P}^3$의 conic을 센다. 

::: 예시 8
$\operatorname{char}\mathbb{K}=0$이라 하자. $\mathbb{P}^3$의 conic들은 $8$차원 variety $M_3=\mathbb{P}(\Sym^2\mathcal{S}^\vee)\rightarrow\Gr(3,4)$를 이룬다. 직선 $\ell=\mathbb{P}(W)$와 만나는 conic들의 집합 $D_\ell$은 irreducible divisor이다. 이는 점 $p\in\ell$과 $p$를 지나는 평면, 그 평면에서 $p$를 지나는 conic을 차례로 택하면 $1+2+4=7$차원의 irreducible variety를 얻기 때문이다. $\ell$을 포함하는 평면들은 $\Gr(3,4)$에서 codimension $2$이므로, 이들을 제외한 곳에서 $[D_\ell]$을 계산하면 된다. 이 곳에서 $\ell\cap\Pi$는 한 점이고, 이는 $\mathcal{S}\rightarrow V/W$의 kernel인 line bundle $\mathcal{L}$에 대응된다. $c_1(\mathcal{L})=c_1(\mathcal{S})=-\sigma_1$이고 $D_\ell$은 $\mathcal{O}(-1)\rightarrow\Sym^2\mathcal{S}^\vee\rightarrow\mathcal{L}^{-2}$의 zero scheme이므로 

$$[D_\ell]=\zeta+2\sigma_1$$

이다. [정리 5](#thm5){: data-lid="df4wr" }에서와 같이 계산하거나 $4\cdot6=24$개의 fixed point에 대한 residue를 더하면 

$$\deg(\zeta+2\sigma_1)^8=92$$

를 얻는다. 

이 수는 실제로 일반적인 여덟 직선 $\ell_1,\ldots,\ell_8$과 만나는 conic의 개수이다. $C\in M_3$과 $p_1,\ldots,p_8\in C$의 쌍들이 이루는 $16$차원 scheme을 $W_8$이라 하자. $(\mathbb{P}^3)^8$에는 $\PGL_4^8$이 transitive하게 작용하므로, generic smoothness에 의하여 일반적인 $\ell_i$들에 대하여 $W_8\rightarrow(\mathbb{P}^3)^8$에 의한 $\ell_1\times\cdots\times\ell_8$의 preimage는 $W_8$의 $16$보다 작은 차원의 closed subset들을 피하고, 유한하며 reduced이다. 특히 $C$는 모두 smooth이다. 또 $\ell_1,\ldots,\ell_7$과 만나는 conic들은 $1$차원 family를 이루고 이들의 평면에 포함되는 직선은 $3$차원 family를 이루므로, 일반적인 $\ell_8$은 $C$의 평면에 포함되지 않는다. 다른 $\ell_i$에 대해서도 같다. 그러므로 $p_i$는 $C$에 의해 결정되고, $C$의 근방에서 위의 preimage는 $\bigcap_iD_{\ell_i}$와 같은 scheme이다. 즉 여덟 divisor $D_{\ell_i}$는 유한 개의 점에서 transverse하게 만난다. 
:::

같은 수 $92$를 [\[그로모프-위튼 이론\] §Family 위에서 정의된 그로모프-위튼 불변량, ⁋예시 14](/ko/math/gromov-witten_theory/family_gw_invariants#ex14){: data-lid="2pi9k" }는 stable map들의 공간에서 재귀식으로 얻었다. [§Complete conic과 3264](/ko/math/intersection_theory/complete_conics){: data-lid="dpxqp" }에서 $\mathbb{P}^5$ 대신 blowup을 사용해야 했던 것은 주어진 conic에 접한다는 조건이 중복도 $2$인 직선 모두에서 성립하기 때문이었고, 직선과 만난다는 조건에는 이러한 문제가 없다. 

## Stable map과의 비교

$\mathbb{K}=\mathbb{C}$라 하자. $\mathbb{P}^4$의 conic은 degree $2$의 stable map으로도 다룰 수 있다. 두 parameter space $M$과 $\overline{\mathcal{M}}_{0,0}(\mathbb{P}^4,2)$는 모두 $11$차원이고 smooth conic들이 이루는 open subset을 공유하지만, 직선 위의 중복도 $2$인 conic을 다르게 채운다. $M$의 점은 직선 $L$과 $L$을 포함하는 평면을 기억하고, stable map은 $L$과 $L$ 위의 두 branch point를 기억한다. 

이 차이는 quintic threefold $X$에서 나타난다. 일반적인 $X$에 대하여 $Z(s_f)$는 smooth conic들로만 이루어진다. 반면 $\overline{\mathcal{M}}_{0,0}(X,2)$는 $609250$개의 점과 함께, $2875$개의 직선 각각에 대하여 그 double cover들의 $2$차원 component $\overline{\mathcal{M}}_{0,0}(\mathbb{P}^1,2)$를 갖는다. [\[그로모프-위튼 이론\] §Perfect obstruction theory, ⁋예시 16](/ko/math/gromov-witten_theory/perfect_obstruction_theory#ex16){: data-lid="5kvs2" }의 virtual class에 대한 이 component의 기여는 $1/8$이다. 더 일반적으로 normal bundle이 $\mathcal{O}(-1)^{\oplus2}$인 $\mathbb{P}^1$의 $d$중 cover들의 기여는 $1/d^3$이다. 따라서 이 virtual class의 degree는 

$$609250+\frac{2875}{8}=\frac{4876875}{8}$$

이다. 이는 $\overline{\mathcal{M}}_{0,0}(\mathbb{P}^4,2)$ 위의 rank $11$ vector bundle의 Euler class의 degree이므로, [정리 5](#thm5){: data-lid="zyu2e" }와는 다른 공간에서 residue formula로 계산할 수 있고 실제로 같은 값을 준다. 정수 $609250$은 $M$ 위의 계산에서는 직접 얻어지고, stable map의 계산에서는 직선의 double cover가 주는 기여를 빼야 얻어진다. 

---

**참고문헌**

**[Kat]** S. Katz, *On the finiteness of rational curves on quintic threefolds*, Compositio Math. 60 (1986), 151–162.  
**[ES]** G. Ellingsrud and S. A. Strømme, *Bott's formula and enumerative geometry*, J. Amer. Math. Soc. 9 (1996), 175–193.  
**[AM]** P. S. Aspinwall and D. R. Morrison, *Topological field theory and rational curves*, Comm. Math. Phys. 151 (1993), 245–262.  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.
