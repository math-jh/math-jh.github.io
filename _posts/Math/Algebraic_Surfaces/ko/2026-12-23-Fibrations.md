---
title: "곡선 위의 fibration"
description: "Surface에서 곡선으로의 fibration을 정의하고 Stein factorization과 fiber의 connectedness를 증명한다. Zariski의 보조정리로 fiber의 component들의 intersection form을 계산하고, multiple fiber의 normal bundle의 order, relative canonical bundle, Euler number의 공식, relatively minimal fibration의 존재와 유일성, irregularity의 범위를 다룬다."
excerpt: "Fiber의 intersection form과 multiple fiber, Euler number의 공식"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/fibrations
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 13

published: false
---

Surface $X$에서 곡선 $B$로의 전사인 morphism이 있으면 $X$를 $B$의 점들을 parameter로 갖는 곡선들의 family로 볼 수 있다. 모든 fiber가 같은 곡선이고 $X=B\times F$이면 $X$의 불변량은 $B$와 $F$의 불변량으로 계산된다. 일반적으로는 smooth fiber들도 서로 isomorphic하지 않고, singular하거나 reducible이거나 nonreduced인 fiber가 나타난다. $\mathbb{C}$ 위에서 이러한 fiber는 유한개이고, $X$의 Euler number와 product의 Euler number의 차이는 모두 여기에서 나온다. 

이번 글에서는 이 차이를 재는 데에 필요한 일반적인 결과들을 증명한다. 중심이 되는 것은 한 fiber의 component들 사이의 intersection form이 negative semidefinite이라는 Zariski의 보조정리이다. 이로부터 multiple fiber의 구조를 얻고, 그 결과는 다시 fiber의 Euler number를 비교하는 데에 쓰인다. 

이 글에서 $\mathbb{K}$는 algebraically closed field이고, 표수에 대한 가정은 필요할 때마다 적는다. Surface는 $\mathbb{K}$ 위의 smooth projective connected surface이고, $B$는 smooth projective connected curve, $b=g(B)$는 그 genus이다. 

## Fibration과 fiber의 connectedness

$\varphi:X\rightarrow B$를 surface에서 $B$로의 전사인 morphism이라 하자. 점 $p\in B$의 scheme-theoretic fiber $F_p=\varphi^{-1}(p)$는 $p$에서의 uniformizer의 pullback으로 정의되는 effective divisor이고, divisor로서 $F_p=\varphi^\ast p$이다. $X$가 integral이고 $\varphi$가 dominant이므로 이 pullback은 nonzerodivisor이며, 따라서 $\varphi$는 flat이다. 

$B$ 위의 divisor $A$와 irreducible curve $C\subset X$에 대하여 $\varphi^\ast A\cdot C$는 $(\varphi\vert_C)^\ast\mathcal{O}_B(A)$를 $C$의 normalization으로 당긴 것의 degree이다 ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="b2j8y" }). 이는 $\deg A$에 $\varphi\vert_C$의 degree를 곱한 것이고, $\varphi(C)$가 점이면 $0$이다. 따라서 모든 $F_p$는 서로 numerically equivalent하다. 그 class를 $F$로 적으면 $\varphi^\ast A\equiv(\deg A)F$이고, 서로 다른 두 fiber는 만나지 않으므로

$$F^2=0,\qquad F_p\cdot C=0\quad(\text{$C$가 어떤 fiber의 component일 때})\tag{1}$$

이다. Ample divisor $H$에 대하여 $H\cdot F>0$이므로 $F\not\equiv0$이다. 

::: 정의 1
Surface $X$에서 $B$로의 morphism $\varphi:X\rightarrow B$가 $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$를 만족하면 $\varphi$를 $B$ 위의 *fibration*이라 부른다. 이 때 $g=p_a(F_p)=1+\frac{1}{2}K_X\cdot F$를 $\varphi$의 *genus*라 부른다. 
:::

$\varphi$가 상수이면 $\varphi_\ast\mathcal{O}_X$는 한 점에서만 nonzero이므로, fibration은 언제나 전사이다. 식 (1)에 의하여 $2p_a(F_p)-2=F_p^2+K_X\cdot F_p=K_X\cdot F$이므로 $g$는 $p$에 의존하지 않는다. 임의의 전사 morphism은 다음과 같이 fibration과 곡선 사이의 finite morphism으로 나뉜다. $\mathbb{C}$ 위에서 그 존재는 [§Albanese variety와 irregular surface, ⁋보조정리 6](/ko/math/algebraic_surfaces/albanese_varieties#lem6){: data-lid="j9w97" }에서 보았고, 여기에서는 표수에 대한 가정 없이 유일성까지 보인다. 

::: 명제 2 (Stein factorization)
$\psi:X\rightarrow C$를 surface에서 smooth projective connected curve로의 전사인 morphism이라 하자. 그럼 fibration $\varphi:X\rightarrow B$와 finite morphism $\nu:B\rightarrow C$가 존재하여 $\psi=\nu\circ\varphi$이고, 이러한 $(\varphi,\nu)$는 $B$의 isomorphism을 무시하면 유일하다. 또 $\varphi^\ast$에 의하여 $\mathbb{K}(B)$를 $\mathbb{K}(X)$의 subfield로 보면, $\mathbb{K}(B)$는 $\mathbb{K}(X)$의 원소 가운데 $\mathbb{K}(C)$ 위에서 algebraic인 것 전체이다. 
:::
::: 증명
$\psi$는 proper이므로 $\psi_\ast\mathcal{O}_X$는 coherent이다 ([\[곡선의 모듈라이\] §Cohomology와 base change, ⁋정리 1](/ko/math/moduli_of_curves/cohomology_and_base_change#thm1){: data-lid="yo5ax" }). $B=\rSpec_C(\psi_\ast\mathcal{O}_X)$라 하고 ([\[스킴\] §준연접층, ⁋정의 21](/ko/math/scheme_theory/quasicoherent_sheaves#def21){: data-lid="sq0zm" }) $\nu$와 $\varphi$를 이에 딸린 morphism이라 하자. $C$의 nonempty affine open subset $W$에 대하여 $\nu^{-1}(W)$의 coordinate ring은 $\mathcal{O}_X(\psi^{-1}(W))$이다. 이는 $\mathcal{O}_C(W)$ 위에서 finite인 domain이고, $X$가 normal이므로 normal이다. 따라서 $B$는 smooth curve이고, $\nu$가 finite이므로 projective이다. $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$는 $B$의 정의에서 나온다. $(\varphi',\nu')$이 같은 성질을 가지면 $\nu'_\ast\mathcal{O}_{B'}=\nu'_\ast\varphi'_\ast\mathcal{O}_X=\psi_\ast\mathcal{O}_X$이므로 $B'\cong B$이고 이 isomorphism은 $\varphi'$과 $\varphi$를 옮긴다. 

$\nu$가 finite이므로 $\mathbb{K}(B)$의 원소는 $\mathbb{K}(C)$ 위에서 algebraic이다. 거꾸로 $u\in\mathbb{K}(X)$가 $\mathbb{K}(C)$ 위에서 algebraic이면, 적당한 $W$에 대하여 $u$의 monic minimal polynomial의 계수들은 $\mathcal{O}_C(W)$에 속한다. 그럼 $u$는 $\mathcal{O}_X(\psi^{-1}(W))$ 위에서 integral이고 $X$가 normal이므로, $u\in\mathcal{O}_X(\psi^{-1}(W))\subseteq\mathbb{K}(B)$이다. 
:::

$\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$는 fiber들 근방에서 정의된 함수에 대한 조건이고, 이를 fiber 하나에 대한 조건으로 바꾼 것이 다음 정리이다. $k\geq1$에 대하여 effective divisor $kF_p$는 $p$에서의 uniformizer $t$에 대하여 $t^k$으로 정의되는 closed subscheme이다. 

::: 정리 3
$\varphi:X\rightarrow B$를 fibration이라 하고 $p\in B$라 하자. $\mathbb{K}$의 표수는 임의이다. 

1. 충분히 큰 모든 $k$에 대하여, restriction $H^0(\mathcal{O}_{kF_p})\rightarrow H^0(\mathcal{O}_{F_p})$의 image는 상수함수들의 공간 $\mathbb{K}$이다. 
2. $F_p$는 connected이다. 
:::
::: 증명
1. $R=\mathcal{O}_{B,p}$라 하고 $t$를 그 uniformizer, $X_R=X\times_B\Spec R$이라 하자. $\Spec R\rightarrow B$는 flat이므로 $H^0(X_R,\mathcal{O})=(\varphi_\ast\mathcal{O}_X)_p=R$이고, $H^1(X_R,\mathcal{O})=(R^1\varphi_\ast\mathcal{O}_X)_p$는 finitely generated $R$-module이다. 따라서 $N$이 존재하여 $H^1(X_R,\mathcal{O})$의 모든 torsion element가 $t^N$에 의해 소멸된다. 이제 $k\geq N+1$이라 하고 commutative diagram을 이루는 두 exact sequence

    $$\begin{aligned}
    &0\rightarrow\mathcal{O}_{X_R}\xrightarrow{t^k}\mathcal{O}_{X_R}\rightarrow\mathcal{O}_{kF_p}\rightarrow0\\
    &0\rightarrow\mathcal{O}_{X_R}\xrightarrow{t}\mathcal{O}_{X_R}\rightarrow\mathcal{O}_{F_p}\rightarrow0
    \end{aligned}$$

    을 생각하자. 첫 줄에서 둘째 줄로 가는 map은 왼쪽 항에서 $t^{k-1}$을 곱하는 것이고, 가운데 항에서 identity, 오른쪽 항에서 restriction이다. 두 connecting homomorphism을 $\partial_k$와 $\partial_1$이라 하면 $s\in H^0(\mathcal{O}_{kF_p})$에 대하여 $\partial_1(s\vert_{F_p})=t^{k-1}\partial_k(s)$이다. $\partial_k(s)$는 $t^k$에 의해 소멸되므로 torsion이고, $k-1\geq N$이므로 우변은 $0$이다. 따라서 $s\vert_{F_p}$는 $H^0(X_R,\mathcal{O})=R$의 원소의 restriction이고, 이는 상수이다. 

2. $F_p$가 connected가 아니라 하고, $F_p$를 서로 만나지 않는 nonempty open and closed subset 둘로 나누자. $kF_p$는 $F_p$와 같은 underlying space를 가지므로, 그 중 하나에서 $1$이고 다른 하나에서 $0$인 함수는 모든 $k$에 대하여 $H^0(\mathcal{O}_{kF_p})$의 원소를 정의한다. 이를 $F_p$로 제한한 것은 상수가 아니므로 1에 모순이다. 
:::

$\mathbb{K}$의 표수가 $0$이면 fibration의 조건은 fiber의 connectedness와 같고, 유한개를 제외한 fiber는 smooth이다. 

::: 명제 4
$\operatorname{char}\mathbb{K}=0$이라 하자. 

1. $\varphi:X\rightarrow B$가 genus $g$의 fibration이면, 유한개의 점을 제외한 모든 $p\in B$에 대하여 $F_p$는 genus $g$인 smooth irreducible curve이다. 
2. $\psi:X\rightarrow C$가 surface에서 smooth projective connected curve로의 전사인 morphism이고, 유한개의 점을 제외한 모든 $p\in C$에 대하여 $\psi^{-1}(p)$가 connected이면, $\psi$는 fibration이다. 
:::
::: 증명
1. $Z\subseteq X$를 $\varphi$의 미분이 $0$인 점들의 집합이라 하면 이는 closed subset이다. $\varphi$가 $Z$에 포함되는 irreducible curve $C$에서 상수가 아니라 하자. $C$의 normalization에서 $B$로의 합성은 상수가 아니고 그 미분은 모든 점에서 $0$이다. 그러나 표수 $0$에서 곡선 사이의 상수가 아닌 morphism은 separable이므로 이는 모순이다. 따라서 $Z$의 각 irreducible component는 한 fiber에 포함되고 $\varphi(Z)$는 유한집합이다. $p\not\in\varphi(Z)$이면 $F_p$의 local equation $\varphi^\ast t$는 $F_p$의 각 점에서 $0$이 아닌 미분을 가지므로 $F_p$는 smooth이다. [정리 3](#thm3){: data-lid="qessi" }에 의하여 $F_p$는 connected이므로 irreducible이고, 그 genus는 $p_a(F_p)=g$이다. 

2. [명제 2](#prop2){: data-lid="pptb0" }와 같이 $\psi=\nu\circ\varphi$라 하자. $\nu$의 degree를 $n$이라 하면, 표수가 $0$이므로 일반적인 $p\in C$에 대하여 $\nu^{-1}(p)$는 서로 다른 $n$개의 점이고 $\psi^{-1}(p)$는 서로 만나지 않는 $n$개의 nonempty closed subset의 합집합이다. 따라서 $n=1$이고, $\nu$는 smooth curve 사이의 degree $1$인 finite morphism이므로 isomorphism이다. 
:::

표수가 $0$일 때, 유한개를 제외한 fiber를 가리켜 *general fiber*라 하고 이 또한 $F$로 적는다. 아래의 그림에서 $F_p$는 general fiber이고, 나머지 셋은 각각 singular point를 갖는 irreducible fiber, reducible fiber, 그리고 뒤에서 정의할 multiple fiber이다. 

{% diagram Math/Algebraic_Surfaces/Fibrations-1.svg width="29.63em" alt="곡선 B 위의 fibration의 smooth fiber와 세 가지 singular fiber" %}

표수가 양수이면 [명제 4](#prop4){: data-lid="ua89g" }의 두 결과는 모두 거짓이다. 

::: 예시 5
$\operatorname{char}\mathbb{K}=\ell>0$이라 하자. 

1. $\varphi:X\rightarrow B$를 fibration, $\operatorname{Fr}:B\rightarrow B'$을 $\mathbb{K}(B')=\mathbb{K}(B)^\ell$인 smooth projective curve로의 morphism이라 하자. $\operatorname{Fr}$은 bijective이므로 $\operatorname{Fr}\circ\varphi$의 모든 fiber는 connected이지만, $(\operatorname{Fr}\circ\varphi)_\ast\mathcal{O}_X=\operatorname{Fr}_\ast\mathcal{O}_B$는 rank가 $\ell$이므로 이는 fibration이 아니다. 

2. $\ell$이 $2$나 $3$이라 하고, $\mathbb{P}^2$ 위의 cubic curve들의 pencil $\y^2\z-\x^3=\lambda\z^3$을 생각하자. 그 indeterminacy를 해소하면 surface $X$와 $\mathbb{P}^1$로의 morphism을 얻고 ([§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="7qak2" }), $\mathbb{A}^2\subset X$에서 이는 $\lambda=\y^2-\x^3$이다. 이 morphism은 fibration이다. $\mathbb{K}(X)$의 원소 가운데 $\mathbb{K}(\lambda)$ 위에서 algebraic인 것들의 field를 $L$이라 하면, $\mathbb{K}(X)=\mathbb{K}(\lambda,\x)(\y)$이고 $\y^2=\x^3+\lambda$이므로 $[L:\mathbb{K}(\lambda)]=[L(\x):\mathbb{K}(\lambda,\x)]$는 $2$ 이하이다. 이것이 $2$이면 $\y\in L(\x)$이지만, $\x^3+\lambda$는 $\x$에 대한 degree가 홀수이므로 $L(\x)$의 제곱이 아니다. 따라서 $L=\mathbb{K}(\lambda)$이고 [명제 2](#prop2){: data-lid="f2qo2" }에서 $\nu$는 isomorphism이다. 

    한편 $\dd{\lambda}=2\y\dd{\y}-3\x^2\dd{\x}$이므로 $\ell=3$이면 $\dd{\lambda}$는 직선 $\y=0$에서, $\ell=2$이면 직선 $\x=0$에서 소멸한다. 이 직선은 $\lambda=-\x^3$ 또는 $\lambda=\y^2$에 의하여 $\mathbb{A}^1$ 위로 전사이므로, 모든 $\lambda\in\mathbb{A}^1$에 대하여 fiber는 이 직선 위의 점에서 singular하다. 
:::

## Zariski의 보조정리

$F_p$가 reducible이고 $C$가 multiplicity $n$으로 나타나는 component라 하자. $F_p$가 connected이므로 $C$는 나머지 component들과 만나고, $C\cdot F_p=0$이므로 $nC^2=-C\cdot(F_p-nC)<0$이다. 이를 component들의 모든 일차결합에 대하여 말하는 것이 다음 정리이다. 

::: 정리 6 (Zariski)
$\varphi:X\rightarrow B$를 fibration이라 하고 $F_p=\sum_{i=1}^rm_iC_i$라 하자. 여기에서 $C_i$들은 서로 다른 irreducible curve이고 $m_i\geq1$이다. $\mathbb{K}$의 표수는 임의이다. $D=\sum_ia_iC_i$, $a_i\in\mathbb{Q}$이면

$$D^2=-\frac{1}{2}\sum_{i\neq j}m_im_j(C_i\cdot C_j)\left(\frac{a_i}{m_i}-\frac{a_j}{m_j}\right)^2$$

이다. 특히 $D^2\leq0$이고, 등호가 성립하는 것은 $D$가 $F_p$의 유리수배인 것과 동치이다. 
:::
::: 증명
$c_{ij}=m_im_j(C_i\cdot C_j)$, $\beta_i=a_i/m_i$라 하면 $D^2=\sum_{i,j}\beta_i\beta_jc_{ij}$이다. 식 (1)에 의하여 모든 $i$에 대하여 $\sum_jc_{ij}=m_iC_i\cdot F_p=0$이므로

$$-\frac{1}{2}\sum_{i\neq j}c_{ij}(\beta_i-\beta_j)^2=-\sum_i\beta_i^2\sum_{j\neq i}c_{ij}+\sum_{i\neq j}\beta_i\beta_jc_{ij}=\sum_i\beta_i^2c_{ii}+\sum_{i\neq j}\beta_i\beta_jc_{ij}=D^2$$

이다. $i\neq j$이면 $c_{ij}\geq0$이므로 $D^2\leq0$이다. $D^2=0$이면 $C_i\cap C_j\neq\emptyset$일 때마다 $\beta_i=\beta_j$이고, [정리 3](#thm3){: data-lid="yp8g3" }에 의하여 $F_p$가 connected이므로 모든 $\beta_i$가 같다. 이는 $D$가 $F_p$의 유리수배라는 것이다. 역은 $F^2=0$에서 나온다. 
:::

이 계산은 [\[곡선의 모듈라이\] §Stable reduction 정리, ⁋명제 2](/ko/math/moduli_of_curves/stable_reduction#prop2){: data-lid="2sh5m" }에서 discrete valuation ring 위의 regular scheme의 special fiber에 대하여 한 것과 같은 형태이지만, 대상은 서로 다르다. 그곳의 ambient scheme은 projective surface가 아니므로 fiber에 놓인 divisor들 사이의 pairing만이 정의되고 generic fiber가 smooth라고 가정한다. 여기에서 $C_i\cdot C_j$는 $X$ 위의 intersection number이고, $\varphi$가 smooth fiber를 갖는다는 가정은 쓰이지 않는다. 

::: 따름정리 7
$\varphi:X\rightarrow B$를 fibration이라 하자. $\mathbb{K}$의 표수는 임의이다. 

1. $F_p$의 component들 가운데 일부만을 택하면 그 intersection matrix는 negative definite이다. 특히 $F_p$가 reducible이면 그 모든 component $C$에 대하여 $C^2<0$이다. 
2. 어떤 fiber의 모든 component와의 intersection number가 $0$이고 support가 그 fiber에 포함되는 divisor는 그 fiber의 유리수배이다. 
3. $F_p$의 irreducible component의 개수를 $r_p$라 하면 $\rho(X)\geq2+\sum_{p\in B}(r_p-1)$이다. 특히 reducible fiber는 유한개이다. 
:::
::: 증명
1은 $F_p$의 $0$이 아닌 유리수배에는 모든 component가 나타난다는 것에서, 2는 이러한 divisor $D$가 $D^2=0$을 만족한다는 것에서 나온다. 

3을 보이자. Reducible fiber들 중 임의의 유한개를 택하고, 그 각각에서 하나의 component를 제외한 나머지를 모두 모으자. 이들의 class와 $F$, 그리고 ample divisor $H$의 class가 $\Num(X)\otimes\mathbb{Q}$에서 linearly independent임을 보이면 충분하다. $D_p$를 $F_p$에서 택한 component들의 $\mathbb{Q}$-계수 일차결합이라 하고

$$\sum_pD_p+aF+cH\equiv0,\qquad a,c\in\mathbb{Q}$$

이라 하자. $F$와의 intersection number는 $c(H\cdot F)=0$이므로 $c=0$이다. 서로 다른 fiber는 만나지 않으므로 $D_p$와의 intersection number는 $D_p^2=0$이고, 1에 의하여 $D_p=0$이다. 이제 $aF\equiv0$이므로 $a=0$이다. 
:::

[정리 6](#thm6){: data-lid="692lv" }은 어떤 divisor가 fiber들로 이루어졌는지를 판정하는 데에도 쓰인다. 다음은 fibration을 linear system으로부터 얻는 기본적인 방법이다. 

::: 명제 8
$X$를 surface라 하고, $D$를 $D^2=0$과 $h^0(X,\mathcal{O}_X(D))\geq2$를 만족하는 nef divisor라 하자 ([§Minimal surface, ⁋정의 4](/ko/math/algebraic_surfaces/minimal_surfaces#def4){: data-lid="9brwg" }). $Z\geq0$을 $\lvert D\rvert$의 모든 원소에 공통으로 들어가는 가장 큰 effective divisor라 하고 $M=D-Z$라 하자. $\mathbb{K}$의 표수는 임의이다. 

1. $\lvert M\rvert$은 base point를 갖지 않고 $M^2=0$이다. 
2. Fibration $\varphi:X\rightarrow B$와 $B$ 위의 degree가 양수인 divisor $A$가 존재하여 $M\sim\varphi^\ast A$이고 $D\cdot F=0$이다. 
3. 유한개의 점 $p$와 유리수 $c_p>0$에 대하여 $Z=\sum_pc_pF_p$이다. 
:::
::: 증명
1. $\lvert M\rvert$의 원소들은 공통의 component를 갖지 않으므로, 임의의 irreducible curve $C$에 대하여 $C$를 포함하지 않는 원소를 택하여 $M\cdot C\geq0$을 얻는다. 따라서 $0=D^2=D\cdot M+D\cdot Z$의 두 항은 모두 $0$이고, $0=D\cdot M=M^2+M\cdot Z$의 두 항도 모두 $0$이다. [§Rational map의 해소, ⁋명제 1](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#prop1){: data-lid="gidfp" }에 의하여 $\lvert M\rvert$에는 공통의 component를 갖지 않는 두 원소가 있고, 그 intersection number가 $M^2=0$이므로 둘은 만나지 않는다. 

2. $\lvert M\rvert$이 정의하는 morphism $X\rightarrow\mathbb{P}^N$은 상수가 아니고, $M^2=0$이므로 그 image는 curve $\Gamma$이다. $X$가 normal이므로 이 morphism은 $\Gamma$의 normalization을 지난다. 여기에 [명제 2](#prop2){: data-lid="mdzsv" }를 적용하여 얻는 fibration을 $\varphi$라 하면, $M$은 $\Gamma$의 hyperplane section을 $B$로 당긴 것 $A$에 대하여 $\varphi^\ast A$와 linearly equivalent하다. $M\equiv(\deg A)F$이고 $D\cdot M=0$이므로 $D\cdot F=0$이다. 

3. $M\cdot Z=0$이므로 $F\cdot Z=0$이고, $Z$의 모든 component는 $\varphi$의 fiber에 포함된다. $Z=\sum_pZ_p$를 fiber마다 나눈 것이라 하면 $\sum_pZ_p^2=Z^2=(D-M)^2=0$이다. [정리 6](#thm6){: data-lid="x6m8d" }에 의하여 각 항은 $0$ 이하이므로 모두 $0$이고, $Z_p$는 $F_p$의 유리수배이다. 
:::

## Multiple fiber

::: 정의 9
Fibration $\varphi:X\rightarrow B$의 fiber $F_p=\sum_im_iC_i$에 대하여 $m=\gcd(m_1,\ldots,m_r)$을 $F_p$의 *multiplicity*라 부른다. $m\geq2$이면 $F_p$를 *multiple fiber*라 하고, $D=\sum_i(m_i/m)C_i$라 하여 $F_p=mD$로 적는다. 
:::

$m=1$이면 $D=F_p$이다. 이 경우에도 $F_p$가 reduced일 필요는 없다. 가령 $F_p=2C_1+3C_2$의 multiplicity는 $1$이다. $D$의 성질들은 다음과 같이 [정리 6](#thm6){: data-lid="2b7e4" }에서 나온다. 

::: 보조정리 10
$\varphi$를 genus $g$의 fibration, $F_p=mD$를 multiplicity가 $m$인 fiber라 하자. $\mathbb{K}$의 표수는 임의이다. 

1. $0<D_1<D$인 effective divisor $D_1$에 대하여 $D_1\cdot(D-D_1)\geq1$이다. 
2. $\mathcal{M}$을 $D$ 위의 line bundle이라 하고, $D$의 모든 irreducible component에서 $\mathcal{M}$의 degree가 $0$이라 하자. 그럼 $\mathcal{M}$의 $0$이 아닌 global section은 어떤 점에서도 소멸하지 않는다. 따라서 $h^0(D,\mathcal{M})\leq1$이고, 등호는 $\mathcal{M}\cong\mathcal{O}_D$일 때 그리고 그 때만 성립한다. 
3. $g-1=m(p_a(D)-1)$이다. 특히 $m$은 $g-1$을 나눈다. 
:::
::: 증명
1. 식 (1)에 의하여 $D\cdot D_1=0$이므로 $D_1\cdot(D-D_1)=-D_1^2\geq0$이다. 등호가 성립하면 [정리 6](#thm6){: data-lid="1tlbv" }에 의하여 $D_1=cD$, $0<c<1$이고, 모든 $i$에 대하여 $cm_i/m$은 정수이다. $m_i/m$들의 최대공약수가 $1$이므로 $c$는 정수가 되어 모순이다. 

2. $s\neq0$을 $\mathcal{M}$의 global section이라 하고, $D_1$을 $0\leq D_1<D$이고 $s\vert_{D_1}=0$인 divisor들 가운데 maximal인 것이라 하자. $D_2=D-D_1$이라 하면 $\mathcal{O}_D\rightarrow\mathcal{O}_{D_1}$의 kernel은 $\mathcal{O}_X(-D_1)\vert_{D_2}$이므로, $s$는 $D_2$ 위의 line bundle $\mathcal{M}\otimes\mathcal{O}_X(-D_1)\vert_{D_2}$의 section이다. $D_1$의 선택에 의하여 이 section은 $D_2$의 어떤 component에서도 항등적으로 $0$이 아니다. 따라서 $D_2$의 각 component $C$에서 이 line bundle의 degree는 $0$ 이상이고, 이는 $-D_1\cdot C$이다. $D_2$에서의 multiplicity를 곱하여 더하면 $-D_1\cdot D_2\geq0$이므로 1에 의하여 $D_1=0$이다. 즉 $s$는 각 component $C$에서 degree $0$인 line bundle의 $0$이 아닌 section을 정의하므로 $C$의 어떤 점에서도 소멸하지 않는다. 

    $h^0(D,\mathcal{M})\geq2$이면 한 점에서 소멸하는 $0$이 아닌 section이 존재하므로 모순이다. $h^0(D,\mathcal{M})=1$이면 어디에서도 소멸하지 않는 section이 isomorphism $\mathcal{O}_D\cong\mathcal{M}$을 주고, 거꾸로 $h^0(D,\mathcal{O}_D)\geq1$이다. 

3. $D^2=0$이므로 $2g-2=K_X\cdot F=mK_X\cdot D=m(2p_a(D)-2)$이다. 
:::

따라서 $h^0(D,\mathcal{O}_D)=1$이고, genus가 $0$이나 $2$인 fibration은 multiple fiber를 갖지 않는다. Genus $1$에서는 셋째 결과가 $m$에 아무런 제약도 주지 않는다. 

$F_p$의 근방에서 $\mathcal{O}_X(F_p)=\varphi^\ast\mathcal{O}_B(p)$는 trivial이므로, $D$의 normal bundle $\mathcal{O}_X(D)\vert_D$는 $m$제곱이 trivial인 line bundle이다. 그 order는 다음과 같다. 

::: 정리 11
$F_p=mD$를 fibration $\varphi:X\rightarrow B$의 multiplicity가 $m$인 fiber라 하고, $d$를 $\Pic(D)$에서 $\mathcal{O}_X(D)\vert_D$의 order라 하자. 그럼 $d$는 $m$을 나눈다. 또 $\operatorname{char}\mathbb{K}=0$이면 $d=m$이고, $\operatorname{char}\mathbb{K}=\ell>0$이면 $m/d$는 $\ell$의 거듭제곱이다. 
:::
::: 증명
$\mathcal{L}=\mathcal{O}_X(D)$라 하자. 모든 $k\geq1$에 대하여 $\mathcal{L}^{\otimes m}\vert_{kD}$는 trivial이다. 특히 $d$는 $m$을 나눈다. [정리 3](#thm3){: data-lid="vxadl" }에 의하여 $k>m$을 $m$의 배수로 택하여 $H^0(\mathcal{O}_{kD})\rightarrow H^0(\mathcal{O}_{mD})$의 image가 $\mathbb{K}$이도록 하고, $e$를 $\Pic(kD)$에서 $\mathcal{L}\vert_{kD}$의 order라 하자. $d$는 $e$를, $e$는 $m$을 나눈다. 

먼저 $e=m$임을 보이자. $e<m$이라 가정하고 isomorphism $\mathcal{O}_{kD}\cong\mathcal{L}^{\otimes(-e)}\vert_{kD}$를 하나 택하자. 이를 $\mathcal{L}^{\otimes(-e)}=\mathcal{O}_X(-eD)\hookrightarrow\mathcal{O}_X$의 $kD$로의 restriction과 합성하면, ideal $\mathcal{O}_X(-eD)/\mathcal{O}_X(-kD)$를 생성하는 $s\in H^0(\mathcal{O}_{kD})$를 얻는다. $s\vert_{mD}$는 $D$의 모든 점에서 소멸하고, 이것이 상수이므로 $s\vert_{mD}=0$이다. 그러나 $s\vert_{mD}$가 생성하는 ideal $\mathcal{O}_X(-eD)/\mathcal{O}_X(-mD)$는 $0$이 아니므로 모순이다. 

이제 $d$와 $e$를 비교하자. $2\leq j\leq k$에 대하여 exact sequence

$$0\rightarrow\mathcal{O}_X(-(j-1)D)\vert_D\xrightarrow{u\mapsto1+u}\mathcal{O}_{jD}^\times\rightarrow\mathcal{O}_{(j-1)D}^\times\rightarrow1$$

로부터 $\Pic(jD)\rightarrow\Pic((j-1)D)$의 kernel은 $V/G$이다. 여기에서 $V=H^1(D,\mathcal{O}_X(-(j-1)D)\vert_D)$는 $\mathbb{K}$-벡터공간이고, $G$는 $R=H^0(\mathcal{O}_{(j-1)D})$에 대하여 connecting homomorphism $R^\times\rightarrow V$의 image이다. 

$\operatorname{char}\mathbb{K}=\ell>0$이면 $V/G$는 $\ell$에 의해 소멸된다. $\mathcal{L}^{\otimes d}\vert_D$가 trivial이므로 $j=2,\ldots,k$에 대하여 차례로 $\mathcal{L}^{\otimes d\ell^{j-1}}\vert_{jD}$가 trivial이고, $m=e$는 $d\ell^{k-1}$을 나눈다. 따라서 $m/d$는 $\ell$의 거듭제곱이다. 

$\operatorname{char}\mathbb{K}=0$이라 하자. $D$가 connected이므로 유한차원 $\mathbb{K}$-algebra $R$은 local ring이다. 그 maximal ideal을 $\mathfrak{n}$이라 하면 $R^\times=\mathbb{K}^\times\cdot(1+\mathfrak{n})$이고, $\mathbb{K}^\times$의 원소는 $\mathcal{O}_{jD}^\times$의 global section으로 lift되므로 $G$는 $1+\mathfrak{n}$의 image이다. $\mathfrak{n}$의 원소는 nilpotent이므로 $1+\mathfrak{n}$의 원소는 binomial series에 의하여 임의의 양의 정수 $n$에 대한 $n$제곱근을 $1+\mathfrak{n}$에서 갖는다. 즉 $G$는 divisible group이다. $v\in V$와 $n\geq1$에 대하여 $nv\in G$이면 $nv=nw$인 $w\in G$가 존재하고, $V$는 torsion-free이므로 $v=w\in G$이다. 따라서 $V/G$는 torsion-free이다. $\mathcal{L}^{\otimes d}\vert_{jD}$는 torsion이고 $\mathcal{L}^{\otimes d}\vert_D$는 trivial이므로, $j$에 대한 귀납법에 의하여 $\mathcal{L}^{\otimes d}\vert_{kD}$도 trivial이다. 그러므로 $m=e$는 $d$를 나누고 $d=m$이다. 
:::

표수가 $0$이면 normal bundle의 order가 가장 큰 값을 가지므로, multiple fiber 위의 함수도 상수뿐이다. 

::: 따름정리 12
$\operatorname{char}\mathbb{K}=0$이고 $\varphi:X\rightarrow B$가 genus $g$의 fibration이라 하자. 그럼 모든 $p\in B$에 대하여 $h^0(\mathcal{O}_{F_p})=1$, $h^1(\mathcal{O}_{F_p})=g$이다. 또 $R^1\varphi_\ast\mathcal{O}_X$는 rank $g$의 locally free sheaf이고, 그 formation은 base change와 교환된다. $\operatorname{char}\mathbb{K}=\ell>0$이면 모든 fiber의 multiplicity가 $\ell$과 서로소일 때 같은 결론이 성립한다. 
:::
::: 증명
$F_p=mD$라 하자. [정리 11](#thm11){: data-lid="zddnm" }에 의하여 어느 경우에나 $\mathcal{O}_X(D)\vert_D$의 order는 $m$이다. $1\leq j<m$이면 $\mathcal{O}_X(-jD)\vert_D$는 각 component에서 degree가 $0$이고 trivial이 아니므로 [보조정리 10](#lem10){: data-lid="yffvd" }에 의하여 $h^0(\mathcal{O}_X(-jD)\vert_D)=0$이다. 따라서 exact sequence

$$0\rightarrow\mathcal{O}_X(-jD)\vert_D\rightarrow\mathcal{O}_{(j+1)D}\rightarrow\mathcal{O}_{jD}\rightarrow0$$

으로부터 $h^0(\mathcal{O}_{mD})\leq\cdots\leq h^0(\mathcal{O}_D)=1$이다. $\rchi(\mathcal{O}_{F_p})=1-p_a(F_p)=1-g$이므로 $h^1(\mathcal{O}_{F_p})=g$이고, 나머지는 [\[곡선의 모듈라이\] §Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="gpin3" }에서 나온다. 
:::

::: 예시 13
$C_1$과 $C_2$를 smooth projective connected curve라 하고, cyclic group $G=\mathbb{Z}/m$이 $C_1$에는 faithful하게, $C_2$에는 $0$이 아닌 모든 원소가 fixed point를 갖지 않도록 작용한다고 하자. 그럼 $G$의 $0$이 아닌 원소는 $C_1\times C_2$에서도 fixed point를 갖지 않으므로, $X=(C_1\times C_2)/G$는 surface이고 $C_1\times C_2\rightarrow X$는 étale이다. $\varphi:X\rightarrow C_1/G=B$를 첫째 projection이 유도하는 morphism이라 하자. $C_2$ 위의 regular function은 상수뿐이므로, $C_1$의 $G$-invariant open subset $U$에 대하여 $(U\times C_2)/G$ 위의 regular function은 $U$ 위의 $G$-invariant regular function과 같다. 따라서 $\varphi$는 fibration이고, 일반적인 fiber가 $C_2$이므로 그 genus는 $g(C_2)$이다. 

$x\in C_1$이 $G$ 전체에 의해 고정된다 하고 $p\in B$를 그 image라 하자. $C_1\rightarrow B$는 $x$에서 ramification index가 $m$이므로, $F_p$의 $C_1\times C_2$로의 pullback은 $m(\{x\}\times C_2)$이고 $F_p=mD$, $D\cong C_2/G$이다. Riemann–Hurwitz 공식 $g(C_2)-1=m(g(D)-1)$은 [보조정리 10](#lem10){: data-lid="7hn6c" }의 셋째 결과이다. $D$의 normal bundle은 $T_xC_1\times C_2$를 $G$로 나눈 것이다. $G$가 $T_xC_1$에 작용하는 character를 $\chi$라 하면, 이 line bundle의 $k$제곱의 nowhere vanishing section은 $h(\gamma y)=\chi(\gamma)^kh(y)$를 만족하고 $0$을 값으로 갖지 않는 함수 $h$와 같다. $h$는 상수이므로 이러한 $h$가 존재하는 것은 $\chi^k=1$인 것과 같고, normal bundle의 order는 $\chi$의 order이다. 

$m$이 $\mathbb{K}$에서 가역이면 $\chi$는 단사이다. $\chi(\gamma)=1$이라 하고 $x$에서의 uniformizer $t$를 택하면, $\gamma^\ast t-t\in\mathfrak{m}_x^2$이므로 $t'=\frac{1}{m}\sum_{i=0}^{m-1}(\gamma^i)^\ast t$는 $t'-t\in\mathfrak{m}_x^2$을 만족하는 $\gamma$-invariant uniformizer이다. 그럼 $\gamma$는 $\widehat{\mathcal{O}}_{C_1,x}=\mathbb{K}[[t']]$에 trivial하게 작용하고, $G$의 작용이 faithful이므로 $\gamma=0$이다. 따라서 normal bundle의 order는 $m$이고, 이는 [정리 11](#thm11){: data-lid="4p0d7" }과 맞는다. 한편 $\operatorname{char}\mathbb{K}=\ell>0$이고 $m=\ell$이라 하자. $C_1=\mathbb{P}^1$에 $G$가 $\x\mapsto\x+1$로 작용하고, $C_2$는 order가 $\ell$인 점 $a$를 갖는 타원곡선이고 $G$가 $a$만큼의 translation으로 작용한다고 하자. $\infty\in\mathbb{P}^1$은 $G$에 의해 고정된다. $\mathbb{K}^\times$는 order가 $\ell$인 원소를 갖지 않으므로 $\chi=1$이고, multiplicity가 $\ell$인 fiber $F_p=\ell D$에서 $\mathcal{O}_X(D)\vert_D$는 trivial이다. 이 때 $\mathcal{O}_X(-(\ell-1)D)\vert_D\cong\mathcal{O}_D$는 $\mathcal{O}_{F_p}$의 subsheaf이고 그 section은 nilpotent이므로 $h^0(\mathcal{O}_{F_p})\geq2$이다. 즉 [따름정리 12](#cor12){: data-lid="t783v" }의 결론도 성립하지 않는다. 
:::

## Relative canonical bundle

Fibration $\varphi:X\rightarrow B$에 대하여

$$K_{X/B}=K_X-\varphi^\ast K_B,\qquad\omega_{X/B}=\mathcal{O}_X(K_{X/B})$$

를 각각 $\varphi$의 *relative canonical divisor*와 *relative canonical bundle*이라 부르자. $\varphi$가 smooth인 곳에서 이는 fiber들의 canonical bundle을 모은 것이다. Effective divisor $D>0$에 대하여 $\omega_D=\mathcal{O}_X(K_X+D)\vert_D$로 적는다. $D$가 smooth curve이면 adjunction formula에 의하여 이는 $D$의 canonical bundle이다. 

::: 명제 14
$\varphi:X\rightarrow B$를 genus $g$의 fibration이라 하자. 

1. 임의의 표수에서, 모든 $p\in B$에 대하여 $\omega_{X/B}\vert_{F_p}\cong\omega_{F_p}$이고

    $$K_{X/B}\cdot F=2g-2,\qquad K_{X/B}^2=K_X^2-8(g-1)(b-1)$$

    이다. 
2. $\operatorname{char}\mathbb{K}=0$이면 $\varphi_\ast\omega_{X/B}\cong(R^1\varphi_\ast\mathcal{O}_X)^\vee$는 rank $g$의 vector bundle이고

    $$\deg\varphi_\ast\omega_{X/B}=\rchi(\mathcal{O}_X)-(g-1)(b-1)$$

    이다. 
:::
::: 증명
1. $\varphi^\ast K_B$와 $\varphi^\ast p$가 정의하는 line bundle은 $F_p$의 근방에서 trivial이므로 첫째 주장이 성립한다. $\varphi^\ast K_B\equiv(2b-2)F$이고 $K_X\cdot F=2g-2$, $F^2=0$이므로 $K_{X/B}^2=K_X^2-2(2b-2)(2g-2)$이다. 

2. $\mathcal{R}=R^1\varphi_\ast\mathcal{O}_X$라 하면 [따름정리 12](#cor12){: data-lid="09vwv" }에 의하여 이는 rank $g$의 vector bundle이다. Fiber의 차원이 $1$이므로 $i\geq2$이면 $R^i\varphi_\ast=0$이고, $B$ 위의 line bundle $\mathcal{A}$에 대하여 Leray spectral sequence는 $H^2(X,\varphi^\ast\mathcal{A}^{-1})\cong H^1(B,\mathcal{R}\otimes\mathcal{A}^{-1})$을 준다 ([\[대수다양체\] §층 코호몰로지, ⁋명제 19](/ko/math/algebraic_varieties/sheaf_cohomology#prop19){: data-lid="fer31" }). 여기에 $X$와 $B$에서의 Serre duality를 적용하면 ([\[스킴\] §미분과 여접층, ⁋정리 14](/ko/math/scheme_theory/sheaf_of_differentials#thm14){: data-lid="yo9xh" })

    $$\begin{aligned}
    H^0(B,\varphi_\ast\omega_{X/B}\otimes\omega_B\otimes\mathcal{A})&=H^0(X,\omega_X\otimes\varphi^\ast\mathcal{A})\cong H^2(X,\varphi^\ast\mathcal{A}^{-1})^\ast\\
    &\cong H^1(B,\mathcal{R}\otimes\mathcal{A}^{-1})^\ast\cong H^0(B,\mathcal{R}^\vee\otimes\omega_B\otimes\mathcal{A})
    \end{aligned}$$

    를 얻는다. 이 isomorphism들이 $\mathcal{A}$에 대하여 natural임을 확인하자. $s\in H^0(B,\mathcal{A}^{-1}\otimes\mathcal{A}')$를 곱하는 것은 두 map $\mathcal{A}\rightarrow\mathcal{A}'$과 $\mathcal{A}'^{-1}\rightarrow\mathcal{A}^{-1}$을 정의한다. Leray spectral sequence와 isomorphism $R^1\varphi_\ast(\varphi^\ast\mathcal{A}^{-1})\cong\mathcal{R}\otimes\mathcal{A}^{-1}$은 natural이므로 가운데의 isomorphism은 $s$를 곱하는 map과 교환된다. 한편 Serre duality의 isomorphism은 cup product와 trace map으로 정의되는 perfect pairing $\langle a,c\rangle=\tr(a\smile c)$에서 나온다 ([\[대수다양체\] §세르 쌍대성, §§사영공간에서의 세르 쌍대성](/ko/math/algebraic_varieties/serre_duality#사영공간에서의-세르-쌍대성){: data-lid="a7d54" }). $a\in H^0(X,\omega_X\otimes\varphi^\ast\mathcal{A})$와 $c\in H^2(X,\varphi^\ast\mathcal{A}'^{-1})$에 대하여 $(sa)\smile c$와 $a\smile(sc)$는 $H^2(X,\omega_X)$의 같은 원소이므로 $\langle sa,c\rangle=\langle a,sc\rangle$이다. 즉 $H^0$에서 $s$를 곱하는 map은 $H^2$에서 $s$를 곱하는 map의 transpose에 대응한다. $B$에서의 Serre duality도 마찬가지이다. 

    이제 $\mathcal{O}_B(1)$을 $B$ 위의 very ample line bundle이라 하고, 모든 $n\in\mathbb{Z}$에 대하여 $\mathcal{A}=\mathcal{O}_B(n)$을 대입하자. 위의 결과에 의하여 $\mathcal{G}_1=\varphi_\ast\omega_{X/B}\otimes\omega_B$와 $\mathcal{G}_2=\mathcal{R}^\vee\otimes\omega_B$의 graded module $\bigoplus_nH^0(B,\mathcal{G}_i\otimes\mathcal{O}_B(n))$들은 graded ring $\bigoplus_{n\geq0}H^0(B,\mathcal{O}_B(n))$ 위에서 isomorphic하다. $s\in H^0(B,\mathcal{O}_B(1))$이 $0$이 아닌 점들의 집합 $B_s$에 대하여 $\mathcal{G}_i(B_s)$는 이 graded module을 $s$에서 localize한 것의 degree $0$인 부분이고 (이는 [\[스킴\] §스킴의 층 코호몰로지, ⁋보조정리 8](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#lem8){: data-lid="vsi8l" }의 증명에서 보였다), $B_s$들은 $B$를 덮는다. 따라서 $\mathcal{G}_1\cong\mathcal{G}_2$이고, 양변에 $\omega_B^{-1}$을 tensor하여 첫째 주장을 얻는다. 

    다시 Leray spectral sequence에 의하여 $\rchi(\mathcal{O}_X)=\rchi(\mathcal{O}_B)-\rchi(\mathcal{R})$이고, [\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋정리 2](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#thm2){: data-lid="hyhg9" }에 의하여 $\rchi(\mathcal{R})=\deg\mathcal{R}+g(1-b)$이다. 그러므로 $-\deg\mathcal{R}=\rchi(\mathcal{O}_X)-(1-b)(1-g)$이다. 
:::

$X=B\times F$이면 $K_{X/B}=\pr_2^\ast K_F$이므로 $K_{X/B}^2=0$이고, $\varphi_\ast\omega_{X/B}$는 $H^0(F,\omega_F)$를 fiber로 갖는 trivial bundle이므로 그 degree는 $0$이다. 즉 두 수는 $X$가 product와 얼마나 다른지를 재는 양이다. 

## Euler number

$\mathbb{K}=\mathbb{C}$라 하자. Product와의 차이를 재는 또 하나의 양은 $e(X)$이고, 이는 각 fiber의 기여로 나뉜다. $e(F_p)$는 $F_p$의 underlying topological space의 Euler number이다. 

::: 정리 15
$\varphi:X\rightarrow B$를 $\mathbb{C}$ 위의 genus $g$의 fibration, $F$를 general fiber라 하자. 그럼

$$e(X)=e(B)e(F)+\sum_{p\in B}\bigl(e(F_p)-e(F)\bigr)$$

이다. 여기에서 $e(B)e(F)=4(b-1)(g-1)$이고, 유한개의 $p$를 제외하면 $e(F_p)=e(F)$이다. 
:::
::: 증명
[명제 4](#prop4){: data-lid="27l65" }에 의하여 유한개의 점 $p_1,\ldots,p_s$를 제외하면 $F_p$는 smooth이다. 서로 만나지 않는 closed disk $\Delta_i\ni p_i$를 택하고, $B_0$을 $B$에서 이들의 interior를 뺀 것, $X_0=\varphi^{-1}(B_0)$, $X_i=\varphi^{-1}(\Delta_i)$라 하자. $B\setminus\{p_1,\ldots,p_s\}$ 위에서 $\varphi$는 proper submersion이므로 Ehresmann의 정리에 의하여 $F$를 fiber로 갖는 fiber bundle이다. 따라서 $e(X_0)=e(B_0)e(F)$이고 $e(\varphi^{-1}(\partial\Delta_i))=e(S^1)e(F)=0$이다. 마찬가지로 $e(B)=e(B_0)+s$이므로 Mayer–Vietoris sequence로부터

$$e(X)=e(X_0)+\sum_{i=1}^se(X_i)=e(B)e(F)+\sum_{i=1}^s\bigl(e(X_i)-e(F)\bigr)$$

이다. 

이제 $e(X_i)=e(F_{p_i})$를 보이면 된다. $\Delta'\subseteq\Delta_i$를 중심이 $p_i$인 더 작은 disk라 하면, $\Delta_i\setminus\{p_i\}$ 위에서 $\varphi$가 fiber bundle이므로 $\Delta_i$를 $\Delta'$으로 줄이는 radial deformation은 $X_i$로 lift되고, 따라서 inclusion $\varphi^{-1}(\Delta')\hookrightarrow X_i$는 homotopy equivalence이다. 한편 $\varphi$가 proper이므로 [\[층론\] §고유 받음과 여섯 함자, ⁋정리 2](/ko/math/sheaf_theory/six_functors#thm2){: data-lid="oo9xc" }에 의하여

$$H^k(F_{p_i},\mathbb{Q})\cong(R^k\varphi_\ast\mathbb{Q})_{p_i}=\varinjlim_{\Delta'}H^k(\varphi^{-1}(\Delta'),\mathbb{Q})$$

이고, 우변의 모든 map이 isomorphism이므로 이는 $H^k(X_i,\mathbb{Q})$이다. 
:::

우변의 각 항은 음수가 되지 않는다. $F_p$의 support를 reduced curve로 본 것을 $Z$라 하자. $x\in Z$에 대하여 $\delta_x$를 [§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="ddcuk" }에서와 같이 normalization $\nu:Z^\nu\rightarrow Z$에 대한 $\nu_\ast\mathcal{O}_{Z^\nu}/\mathcal{O}_Z$의 $x$에서의 length, $r_x$를 $\nu^{-1}(x)$의 점의 개수라 하고

$$\mu_x=2\delta_x-r_x+1$$

이라 하자. $\nu_\ast\mathcal{O}_{Z^\nu}$의 $x$에서의 stalk는 $\nu^{-1}(x)$의 점들에서의 값에 의하여 $\mathbb{C}^{r_x}$ 위로 전사이고 이 때 $\mathcal{O}_{Z,x}$의 image는 diagonal $\mathbb{C}$이므로 $\delta_x\geq r_x-1$이다. 따라서 $\mu_x\geq\delta_x\geq0$이고, $\mu_x=0$인 것은 $Z$가 $x$에서 smooth한 것과 동치이다. 

::: 명제 16
$\varphi:X\rightarrow B$를 $\mathbb{C}$ 위의 genus $g$의 fibration이라 하고, $F_p$를 임의의 fiber, $Z$를 $F_p$의 support를 reduced curve로 본 것이라 하자. 그럼

$$e(F_p)-e(F)=2\bigl(g-p_a(Z)\bigr)+\sum_{x\in Z}\mu_x,\qquad p_a(Z)\leq g$$

이다. 따라서 $e(F_p)\geq e(F)$이다. 등호가 성립할 조건은 다음과 같다. 

1. $g\neq1$이면, 등호는 $F_p$가 smooth일 때 그리고 그 때만 성립한다. 
2. $g=1$이면, 등호는 $F_p=mC$이고 $C$가 genus $1$인 smooth curve일 때 그리고 그 때만 성립한다. 여기에서 $m\geq1$은 임의이다. 
:::
::: 증명
$\nu$는 유한개의 점을 붙이는 quotient map이므로 $e(Z)=e(Z^\nu)-\sum_x(r_x-1)$이다. 또 $e(Z^\nu)=2\rchi(\mathcal{O}_{Z^\nu})$이고 $\rchi(\mathcal{O}_{Z^\nu})=\rchi(\mathcal{O}_Z)+\sum_x\delta_x$이므로

$$e(F_p)=e(Z)=2\rchi(\mathcal{O}_Z)+\sum_x(2\delta_x-r_x+1)=2-2p_a(Z)+\sum_x\mu_x$$

이다. $e(F)=2-2g$를 빼면 첫째 식을 얻는다. $Z$는 connected이고 reduced이므로 $h^0(\mathcal{O}_Z)=1$이고 $p_a(Z)=h^1(\mathcal{O}_Z)$이다. $Z$는 $1$차원이므로 전사 $\mathcal{O}_{F_p}\rightarrow\mathcal{O}_Z$는 $H^1$에서도 전사이고, [따름정리 12](#cor12){: data-lid="i6eic" }에 의하여 $p_a(Z)\leq h^1(\mathcal{O}_{F_p})=g$이다. 

등호가 성립하는 것은 모든 $\mu_x$가 $0$이고 $p_a(Z)=g$인 것과 같다. 첫째 조건은 $Z$가 smooth라는 것이고, $Z$는 connected이므로 이 때 $Z$는 irreducible이고 $F_p=mZ$이다. [보조정리 10](#lem10){: data-lid="t712m" }에 의하여 $g-1=m(p_a(Z)-1)$이므로, 둘째 조건은 $(m-1)(g-1)=0$과 같다. $g\neq1$이면 이는 $m=1$, 곧 $F_p=Z$가 smooth라는 것이고, $g=1$이면 항상 성립한다. 
:::

증명에서 $p_a(Z)\leq g$는 nonreduced fiber까지 포함하여 $h^0(\mathcal{O}_{F_p})=1$이라는 것에 의존한다. $F_p$가 reduced이면 $Z=F_p$이므로 $e(F_p)-e(F)=\sum_x\mu_x$이고, node는 $\delta_x=1$, $r_x=2$이므로 $1$을, cusp는 $\delta_x=r_x=1$이므로 $2$를 기여한다. 

::: 따름정리 17
$\varphi:X\rightarrow B$를 $\mathbb{C}$ 위의 genus $g$의 fibration이라 하자. 

1. $e(X)\geq4(b-1)(g-1)$이다. $g\neq1$이면 등호는 모든 fiber가 smooth인 것과 동치이고, $g=1$이면 등호는 모든 fiber가 genus $1$인 smooth curve의 양의 정수배인 것과 동치이다. 
2. $12\deg\varphi_\ast\omega_{X/B}=K_{X/B}^2+\sum_{p\in B}\bigl(e(F_p)-e(F)\bigr)$이다. 
:::
::: 증명
1은 [정리 15](#thm15){: data-lid="43xlp" }와 [명제 16](#prop16){: data-lid="h4a3n" }에서 나온다. 2를 보이기 위해 [명제 14](#prop14){: data-lid="t2010" }의 두 식과 [정리 15](#thm15){: data-lid="tl2xg" }를 쓰면

$$12\deg\varphi_\ast\omega_{X/B}-K_{X/B}^2-\sum_p\bigl(e(F_p)-e(F)\bigr)=12\rchi(\mathcal{O}_X)-K_X^2-e(X)$$

이다. $(b-1)(g-1)$의 계수가 $-12+8+4=0$이기 때문이다. 우변은 [\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="dzhy4" }에 의하여 $0$이다. 
:::

::: 예시 18
$\mathbb{P}^2$ 위의 degree $d$인 두 smooth curve가 서로 다른 $d^2$개의 점에서 만난다고 하자. 이들이 생성하는 pencil의 base point $d^2$개를 blowup하면 morphism $\varphi:X\rightarrow\mathbb{P}^1$을 얻는다. 일반적인 fiber는 pencil의 원소인 smooth plane curve와 isomorphic하므로 connected이고, [명제 4](#prop4){: data-lid="8vq7i" }에 의하여 $\varphi$는 genus $g=(d-1)(d-2)/2$인 fibration이다. $e(X)=3+d^2$이고 $e(F)=2-2g=3d-d^2$이므로

$$\sum_{p\in\mathbb{P}^1}\bigl(e(F_p)-e(F)\bigr)=3+d^2-2(3d-d^2)=3(d-1)^2$$

이다. 특히 모든 singular fiber가 node 하나만을 singular point로 갖는 reduced curve이면 그 개수는 $3(d-1)^2$이다. 

$d=3$일 때 Hesse pencil $\x^3+\y^3+\z^3=3\lambda\x\y\z$에서 직접 세어 보자. $\lambda\neq\infty$이면 $\z=0$ 위에는 singular point가 없다. 그러한 점에서는 $\x^2=\lambda\y\z=0$이고 $\y^2=\lambda\x\z=0$이어야 하기 때문이다. $\z=1$에서 $\x^2=\lambda\y$, $\y^2=\lambda\x$, $\x^3+\y^3+1=3\lambda\x\y$를 풀면 singular member는 $\lambda^3=1$과 $\lambda=\infty$에서만 나타난다. $\lambda=\infty$의 fiber는 $\x\y\z=0$이고, $\lambda^3=1$인 세 fiber도 각각 한 점에서 만나지 않는 세 직선의 합집합이다. 즉 네 singular fiber는 각각 node 셋을 가지므로 합은 $4\cdot3=12=3(3-1)^2$이다. 
:::

## Relatively minimal fibration

$X$의 점을 blowup하면 $\varphi$와의 합성은 다시 fibration이고, 새로운 exceptional curve는 fiber에 포함되는 $(-1)$-curve이다 ([§Castelnuovo의 contraction 정리, ⁋정의 1](/ko/math/algebraic_surfaces/castelnuovo_contraction#def1){: data-lid="0zvph" }). 이러한 curve를 없애는 것이 minimal model을 $B$ 위에서 상대적으로 생각한 것이다. 

::: 정의 19
Fibration $\varphi:X\rightarrow B$의 어떤 fiber도 $(-1)$-curve를 포함하지 않으면 $\varphi$를 *relatively minimal fibration*이라 부른다. 
:::

::: 명제 20
$\varphi:X\rightarrow B$를 genus $g$의 fibration이라 하자. $\mathbb{K}$의 표수는 임의이다. 

1. $g\geq1$이면, $\varphi$가 relatively minimal인 것은 fiber에 포함되는 모든 curve $C$에 대하여 $K_X\cdot C\geq0$인 것과 동치이다. 
2. $g=0$이면, $\varphi$가 relatively minimal인 것은 모든 $F_p$가 $\mathbb{P}^1$과 isomorphic한 것과 동치이다. 
:::
::: 증명
$(-1)$-curve $E$는 $K_X\cdot E=-1$을 만족하므로 1의 한 방향은 분명하다. 이제 fiber $F_p=\sum_im_iC_i$의 component $C=C_i$가 $K_X\cdot C<0$을 만족한다고 하자. $F_p$가 reducible이면 [따름정리 7](#cor7){: data-lid="22phb" }에 의하여 $C^2<0$이고, [§Castelnuovo의 contraction 정리, ⁋명제 2](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop2){: data-lid="ksnds" }에 의하여 $C$는 $(-1)$-curve이다. $F_p=mC$이면 $K_X\cdot C=(2g-2)/m$이므로 $g=0$이다. 이로부터 1을 얻는다. 

$g=0$이고 $\varphi$가 relatively minimal이라 하자. $K_X\cdot F=-2$이므로 모든 fiber에 위와 같은 $C$가 존재하고, 따라서 모든 fiber는 $F_p=mC$ 꼴이다. [보조정리 10](#lem10){: data-lid="fabc2" }에 의하여 $m=1$이고 $p_a(C)=0$이므로 $F_p=C\cong\mathbb{P}^1$이다 ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="v9vr2" }). 거꾸로 모든 fiber가 $\mathbb{P}^1$이면 fiber에 포함되는 irreducible curve의 self-intersection은 $0$이다. 
:::

둘째 결과의 조건은 $\varphi$가 geometrically ruled surface라는 것이다 ([§Ruled surface와 Noether–Enriques 정리, ⁋정의 1](/ko/math/algebraic_surfaces/ruled_surfaces#def1){: data-lid="wmg15" }). 

::: 정리 21
$\mathbb{K}$의 표수는 임의라 하자. 

1. 임의의 fibration $\varphi:Y\rightarrow B$에 대하여, relatively minimal fibration $\varphi_0:X\rightarrow B$와 birational morphism $f:Y\rightarrow X$가 존재하여 $\varphi=\varphi_0\circ f$이다. 
2. $\varphi:X\rightarrow B$와 $\varphi':X'\rightarrow B$를 genus가 $1$ 이상인 두 relatively minimal fibration이라 하자. Birational map $h:X\dashrightarrow X'$이 $\varphi'\circ h=\varphi$를 만족하면 $h$는 isomorphism이다. 
:::
::: 증명
1. $\varphi$의 fiber가 $(-1)$-curve $E$를 포함하면 $E$의 contraction $f_1:Y\rightarrow Y_1$이 존재한다 ([§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="sifhw" }). $\varphi$는 $E$를 한 점으로 보내므로 [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="2fogt" }에 의하여 $\varphi=\varphi_1\circ f_1$인 morphism $\varphi_1:Y_1\rightarrow B$가 존재하고, $(\varphi_1)_\ast\mathcal{O}_{Y_1}=(\varphi_1)_\ast(f_1)_\ast\mathcal{O}_Y=\mathcal{O}_B$이다. $\rho(Y_1)=\rho(Y)-1$이므로 이 과정은 유한 번 만에 끝난다. 

2. [§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="w50i6" }에 의하여 점의 blowup들의 합성 $f:Y\rightarrow X$가 존재하여 $f'=h\circ f$가 morphism이다. 

    {% diagram Math/Algebraic_Surfaces/Fibrations-2.svg width="13.01em" alt="relatively minimal fibration 사이의 birational map을 해소하는 commutative diagram" %}

    $\varphi\circ f$와 $\varphi'\circ f'$은 nonempty open subset에서 일치하므로 서로 같다. $f$를 이루는 blowup의 횟수 $n$이 가장 작은 것을 택하고, $n\geq1$이라 가정하자. 마지막 blowup의 exceptional curve를 $E\subset Y$라 하면 $E$는 $(-1)$-curve이다. $f'$이 $E$를 한 점으로 보내면 [§Castelnuovo의 contraction 정리, ⁋명제 6](/ko/math/algebraic_surfaces/castelnuovo_contraction#prop6){: data-lid="btzdv" }에 의하여 $f'$은 마지막 blowup을 지나고, 이는 $n$의 선택에 모순이다. 따라서 $C'=f'(E)$는 curve이고, $\varphi'(C')=\varphi(f(E))$는 점이므로 $C'$은 $\varphi'$의 fiber에 포함된다. 

    [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="jqddr" }에 의하여 $f'$도 점의 blowup들과 isomorphism의 합성이므로, [§Blowup과 교차수, ⁋정리 6](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm6){: data-lid="acs18" }을 반복하면 $f'$이 contract하는 curve들로 이루어진 effective divisor $A$에 대하여 $K_Y\sim f'^\ast K_{X'}+A$이다. $E$는 $A$의 component가 아니므로 $A\cdot E\geq0$이고, $E\rightarrow C'$의 degree를 $c\geq1$이라 하면 [명제 20](#prop20){: data-lid="bjady" }에 의하여 $f'^\ast K_{X'}\cdot E=c(K_{X'}\cdot C')\geq0$이다. 그럼 $-1=K_Y\cdot E\geq0$이 되어 모순이다. 

    그러므로 $n=0$이고 $h$는 birational morphism이다. $h$가 isomorphism이 아니면 [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="5zhi1" }에 의하여 $X$는 $h$가 contract하는 $(-1)$-curve를 포함한다. $\varphi=\varphi'\circ h$이므로 이 curve는 $\varphi$의 fiber에 포함되고, 이는 $\varphi$가 relatively minimal이라는 것에 모순이다. 
:::

따라서 $g\geq1$이면 1에서 얻는 $\varphi_0:X\rightarrow B$는 $\varphi$에 의하여 유일하게 결정되며, contract하는 순서에 의존하지 않는다. 또 이 때 $\varphi_0$과 교환되는 $X$의 birational automorphism은 모두 automorphism이다. [§Minimal surface, ⁋따름정리 8](/ko/math/algebraic_surfaces/minimal_surfaces#cor8){: data-lid="oz4nc" }은 $K_X$가 nef라고 가정하지만, 여기에서는 $B$ 위의 birational map만을 생각하는 대신 fiber에 포함되는 curve와의 intersection number에 대한 조건으로 충분하다. 점의 blowup에서 $K_X\cdot F$는 변하지 않으므로 $\varphi$와 $\varphi_0$의 genus는 같다. 

Genus $1$인 경우에는 [명제 20](#prop20){: data-lid="yeh9j" }의 조건이 $K_X$ 자신에 대한 조건으로 바뀐다. 

::: 명제 22
$\varphi:X\rightarrow B$를 genus $1$의 fibration이라 하자. $\mathbb{K}$의 표수는 임의이다. 다음이 동치이다. 

1. $\varphi$는 relatively minimal이다. 
2. Fiber에 포함되는 모든 curve $C$에 대하여 $K_X\cdot C=0$이다. 
3. 적당한 $n\geq1$과 $B$ 위의 divisor $A$에 대하여 $nK_X\sim\varphi^\ast A$이다. 
4. $K_X^2=0$이다. 

이 조건이 성립하고 $F_p=mD$가 multiplicity가 $m$인 fiber이면, $\omega_D\cong\mathcal{O}_D$이고 $\mathcal{O}_X(K_X)\vert_D\cong\mathcal{O}_X((m-1)D)\vert_D$이다. 
:::
::: 증명
1을 가정하고 $F_p=\sum_im_iC_i$라 하자. $\sum_im_iK_X\cdot C_i=K_X\cdot F=0$이고 각 항은 [명제 20](#prop20){: data-lid="62xsf" }에 의하여 $0$ 이상이므로 모두 $0$이다. 이것이 2이다. 

2를 가정하자. $B$ 위의 degree가 양수인 divisor $A_0$에 대하여 $h^0(-\varphi^\ast A_0)=0$이고, [\[대수다양체\] §층 코호몰로지, ⁋따름정리 20](/ko/math/algebraic_varieties/sheaf_cohomology#cor20){: data-lid="nv476" }에 의하여 $h^1(X,-\varphi^\ast A_0)\geq h^1(B,-A_0)=\deg A_0+b-1$이다. 한편 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="o98zi" }와 $F^2=K_X\cdot F=0$에 의하여 $\rchi(-\varphi^\ast A_0)=\rchi(\mathcal{O}_X)$이다. 따라서 Serre duality로부터

$$h^0(K_X+\varphi^\ast A_0)=h^2(-\varphi^\ast A_0)\geq\rchi(\mathcal{O}_X)+\deg A_0+b-1$$

이고, $\deg A_0$이 충분히 크면 effective divisor $N\sim K_X+\varphi^\ast A_0$이 존재한다. $N\cdot F=0$이므로 $N$의 component들은 모두 fiber에 포함된다. 또 가정에 의하여 fiber의 모든 component $C$에 대하여 $N\cdot C=0$이므로, [따름정리 7](#cor7){: data-lid="2qdbz" }에 의하여 $N$은 유한개의 fiber의 유리수 계수 일차결합이다. 분모를 없애면 3을 얻는다. 

3에서 4는 $F^2=0$에서 나온다. 4를 가정하고 [정리 21](#thm21){: data-lid="3iwwx" }과 같이 $f:X\rightarrow X_0$을 relatively minimal fibration으로의 birational morphism이라 하자. 앞에서 보인 것에 의하여 $K_{X_0}^2=0$이고, $f$가 contract하는 curve의 개수는 $K_{X_0}^2-K_X^2=0$이다 ([§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="jqml4" }). 따라서 $f$는 isomorphism이고 1이 성립한다. 

마지막 주장을 보이자. 2와 식 (1)에 의하여 $\omega_D=\mathcal{O}_X(K_X+D)\vert_D$는 $D$의 각 component에서 degree가 $0$이다. Exact sequence $0\rightarrow\mathcal{O}_X(K_X)\rightarrow\mathcal{O}_X(K_X+D)\rightarrow\omega_D\rightarrow0$과 Serre duality로부터 $\rchi(\omega_D)=\rchi(\mathcal{O}_X(-D))-\rchi(\mathcal{O}_X)=p_a(D)-1$이고, [보조정리 10](#lem10){: data-lid="53i7j" }에 의하여 이는 $0$이다. 또 $h^2(K_X)=1$이고 $h^2(K_X+D)=h^0(-D)=0$이므로 $h^1(\omega_D)\geq1$이다. 따라서 $h^0(\omega_D)\geq1$이고, 다시 [보조정리 10](#lem10){: data-lid="gv5fi" }에 의하여 $\omega_D\cong\mathcal{O}_D$이다. $\mathcal{O}_X(mD)\vert_D$가 trivial이므로 $\mathcal{O}_X(K_X)\vert_D\cong\mathcal{O}_X(-D)\vert_D\cong\mathcal{O}_X((m-1)D)\vert_D$이다. 
:::

$\mathbb{K}=\mathbb{C}$이면 [명제 22](#prop22){: data-lid="6nqyz" }와 Noether formula에 의하여 relatively minimal인 genus $1$ fibration에서 $12\rchi(\mathcal{O}_X)=e(X)$이고, $e(B)e(F)=0$이므로 $e(X)=\sum_pe(F_p)\geq0$이다. 

Relatively minimal이라는 것은 $\varphi$에 대한 조건이고, $X$가 minimal이라는 것, 곧 $X$가 $(-1)$-curve를 하나도 포함하지 않는다는 것보다 약하다 ([§Minimal surface, ⁋명제 2](/ko/math/algebraic_surfaces/minimal_surfaces#prop2){: data-lid="umses" }). $b\geq1$이면 두 조건은 같다. 이 때 $\mathbb{P}^1$에서 $B$로의 morphism은 상수이므로 ([§Ruled surface와 Noether–Enriques 정리, ⁋보조정리 7](/ko/math/algebraic_surfaces/ruled_surfaces#lem7){: data-lid="h0s7r" }) $X$의 모든 $(-1)$-curve가 fiber에 포함되기 때문이다. $b=0$이면 그렇지 않으며, $g=0$이면 유일성도 성립하지 않는다. 

::: 예시 23
1. [예시 18](#ex18){: data-lid="98x0p" }에서 $d=3$인 $\varphi:X\rightarrow\mathbb{P}^1$을 생각하자. $H$를 직선의 pullback, $E_1,\ldots,E_9$를 exceptional curve라 하면 $K_X=-3H+\sum_iE_i$이고 $F=3H-\sum_iE_i$이므로 $K_X\sim-F$이다. $K_X^2=0$이므로 [명제 22](#prop22){: data-lid="usa0w" }에 의하여 $\varphi$는 relatively minimal이다. 그러나 $X$는 minimal이 아니다. $E_i\cdot F=1$이므로 $(-1)$-curve $E_i$들은 fiber에 포함되지 않고, $\varphi$의 section을 정의한다. 

2. $X=\mathbb{P}^1\times\mathbb{P}^1$과 $\varphi=\pr_1$을 생각하고, 점 $q\in X$에서의 elementary transformation $X\dashrightarrow X'=\operatorname{elm}_q(X)$를 택하자 ([§Hirzebruch surface와 elementary transformation, ⁋정의 5](/ko/math/algebraic_surfaces/hirzebruch_surfaces#def5){: data-lid="chq3s" }). 이는 $\mathbb{P}^1$로의 morphism과 교환되고, $X$와 $X'$은 모두 geometrically ruled surface이므로 relatively minimal이다. 그러나 이는 $q$를 지나는 fiber를 contract하므로 isomorphism이 아니다. 또 $q$를 지나는 section $C=\mathbb{P}^1\times\{c\}$의 $X'$에서의 image $C'$은 $C'^2=C^2-1=-1$을 만족하고 ([§Hirzebruch surface와 elementary transformation, ⁋명제 6](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop6){: data-lid="0zqf5" }), $X$ 위의 curve의 self-intersection은 $0$ 이상이므로 $X'\not\cong X$이다. 따라서 [정리 21](#thm21){: data-lid="i6o8k" }의 둘째 결과에서 genus에 대한 가정은 뺄 수 없다. 
:::

## Irregularity

마지막으로 $q(X)$를 $B$와 fiber의 genus와 비교하자. 

::: 명제 24
$\varphi:X\rightarrow B$를 genus $g$의 fibration이라 하자. 

1. 임의의 표수에서 $q(X)=b+h^0(B,R^1\varphi_\ast\mathcal{O}_X)$이다. 특히 $q(X)\geq b$이다. 
2. $\mathbb{K}=\mathbb{C}$이고 $F$가 smooth fiber이면, $\varphi^\ast:H^0(B,\Omega_B^1)\rightarrow H^0(X,\Omega_X^1)$은 단사이고 그 image는 restriction $H^0(X,\Omega_X^1)\rightarrow H^0(F,\Omega_F^1)$의 kernel이다. 따라서

    $$b\leq q(X)\leq b+g$$

    이다. 
:::
::: 증명
1. $H^2(B,\mathcal{O}_B)=0$이므로 [\[대수다양체\] §층 코호몰로지, ⁋따름정리 20](/ko/math/algebraic_varieties/sheaf_cohomology#cor20){: data-lid="miexm" }은 exact sequence

    $$0\rightarrow H^1(B,\mathcal{O}_B)\rightarrow H^1(X,\mathcal{O}_X)\rightarrow H^0(B,R^1\varphi_\ast\mathcal{O}_X)\rightarrow0$$

    을 준다. 

2. $\varphi$의 미분은 nonempty open subset에서 $0$이 아니므로 $\varphi^\ast$는 단사이고, 그 image가 kernel에 포함되는 것은 분명하다. 거꾸로 $\eta\in H^0(X,\Omega_X^1)$이 $\eta\vert_F=0$을 만족한다고 하자. $B_0\subseteq B$를 그 위의 fiber가 smooth인 점들의 집합이라 하면 이는 $B$에서 유한개의 점을 뺀 것이고, $\varphi^{-1}(B_0)\rightarrow B_0$은 fiber bundle이다. $X$는 compact Kähler manifold이므로 $\eta$는 closed form이고 ([\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="txple" }), $p\in B_0$에 대하여 $\eta\vert_{F_p}$의 class는 $H^1(X,\mathbb{C})$의 원소를 제한한 것이므로 local system $R^1\varphi_\ast\mathbb{C}\vert_{B_0}$의 global section을 정의한다. 이 section은 한 점에서 $0$이고 $B_0$은 connected이므로 모든 점에서 $0$이다. 즉 $\eta\vert_{F_p}=\dd{h}$인 함수 $h$가 존재하고, $\eta\vert_{F_p}$가 holomorphic이므로 $h$도 holomorphic이어서 상수이다. 따라서 모든 $p\in B_0$에 대하여 $\eta\vert_{F_p}=0$이다. 

    $\varphi^{-1}(B_0)$의 각 점의 근방에서 $t$를 $B$의 좌표로 하고 $\varphi$가 $(t,y)\mapsto t$인 좌표를 택하면 $\eta=u\dd{t}$ 꼴이다. $\dd{\eta}=0$이므로 $\partial u/\partial y=0$이고, fiber가 connected이므로 $u$는 $t$만의 함수이다. 따라서 $B_0$ 위의 holomorphic 1-form $\theta$에 대하여 $\eta=\varphi^\ast\theta$이다. $\theta$가 $p\in B\setminus B_0$으로 확장되는 것을 보이자. $C$를 $F_p$의 multiplicity가 $m$인 component라 하고, $F_p$의 support가 smooth인 점 $x\in C$를 택하자. $x$의 근방에 $\varphi^\ast t=w^m$인 좌표 $(w,y)$가 존재한다. $\theta=u(t)\dd{t}$라 하면 $\eta=mw^{m-1}u(w^m)\dd{w}$이고 이것이 holomorphic이므로 $\lvert t\rvert^{(m-1)/m}\lvert u(t)\rvert$는 $t=0$의 근방에서 bounded이다. 따라서 $tu(t)$는 $t\rightarrow0$일 때 $0$으로 수렴하고, $u$는 $t=0$에서 removable singularity를 갖는다. 

    그러므로 kernel의 차원은 $b$이고, $\dim H^0(X,\Omega_X^1)-b\leq\dim H^0(F,\Omega_F^1)=g$이다. 같은 정리의 Hodge symmetry에 의하여 $\dim H^0(X,\Omega_X^1)=q(X)$이다. 
:::

특히 general fiber가 $\mathbb{P}^1$이면 $q(X)=b$이다. Product $B\times F$에서는 $q=b+g$이지만, 등호가 성립한다고 해서 $X$가 product와 birational인 것은 아니다. 

::: 예시 25
$\mathbb{K}=\mathbb{C}$라 하고, [예시 13](#ex13){: data-lid="uqo0i" }에서 $m=2$, $C_1$과 $C_2$를 타원곡선, 두 작용을 각각 $z_1\mapsto-z_1$과 order가 $2$인 점 $a$에 의한 translation $z_2\mapsto z_2+a$라 하자. $\varphi:X\rightarrow C_1/\pm1\cong\mathbb{P}^1$은 genus $1$의 fibration이고, $C_1$의 네 $2$-torsion point $x_0=0,x_1,x_2,x_3$에 대응하는 네 multiple fiber $2D_0,\ldots,2D_3$을 갖는다. $D_i\cong C_2/\langle a\rangle$이다. 나머지 fiber는 모두 $C_2$와 isomorphic하므로 [정리 15](#thm15){: data-lid="ubh1u" }에서 모든 항이 $0$이고 $e(X)=0$이다. 이는 $e(C_1\times C_2)/2=0$과 맞는다. 

$X$ 위의 holomorphic form은 $C_1\times C_2$ 위의 invariant form과 같다. $\dd{z_1}$은 부호가 바뀌고 $\dd{z_2}$는 invariant이므로 $q(X)=1=b+g$이고, $\dd{z_1}\wedge\dd{z_2}$는 invariant가 아니므로 $p_g(X)=0$이다. $C_1\times C_2$ 위의 $(\dd{z_1}\wedge\dd{z_2})^{\otimes2}$은 invariant이므로 $2K_X\sim0$이고 $h^0(X,2K_X)=1$이다. 한편 $B\times F=\mathbb{P}^1\times C_2$에서 $2K$는 $\mathbb{P}^1$의 $\mathcal{O}(-4)$의 pullback이므로 $h^0(2K)=0$이다. $h^0(2K)$는 birational 불변량이므로 ([§Blowup과 교차수, ⁋정리 12](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#thm12){: data-lid="im0sk" }) $X$는 $B\times F$와 birational이 아니다. 

$K_X$를 fiber들로 직접 나타내자. $\wp$를 $C_1$의 Weierstrass function이라 하면 meromorphic form $\dd{\wp(z_1)}\wedge\dd{z_2}$는 invariant이다. $\wp'$은 $x_1,x_2,x_3$에서 order $1$의 zero를, $x_0$에서 order $3$의 pole을 갖고 $C_1\times C_2\rightarrow X$는 étale이므로

$$K_X\sim D_1+D_2+D_3-3D_0\sim-2F+D_0+D_1+D_2+D_3$$

이다. 여기에서 $2D_0\sim F$를 두 번 썼다. $D_i\equiv\frac{1}{2}F$이므로 우변은 $0$과 numerically equivalent하고, 이를 $D_i$로 제한하면 [명제 22](#prop22){: data-lid="2wl3m" }에서와 같이 $\mathcal{O}_X(K_X)\vert_{D_i}\cong\mathcal{O}_X(D_i)\vert_{D_i}$를 얻는다. [정리 11](#thm11){: data-lid="4s6my" }에 의하여 이는 order가 $2$인 line bundle이므로 $K_X\not\sim0$이라는 것이 다시 확인된다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[BM]** E. Bombieri and D. Mumford, *Enriques' classification of surfaces in char. p, II*, Complex analysis and algebraic geometry, Iwanami Shoten and Cambridge University Press, 1977, pp. 23–42.  
