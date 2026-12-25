---
title: "Blowup의 Chow ring"
description: "Smooth variety의 Chow group에 diagonal의 Gysin homomorphism으로 곱을 정의하고, smooth center를 따른 blowup의 Chow ring의 곱을 계산한다. Center로의 restriction이 전사일 때의 presentation과 P^3의 curve를 따른 blowup의 intersection number를 구하고, blowup의 Chern class에 대한 공식을 증명한다."
excerpt: "Smooth center를 따른 blowup의 ring 구조, 점과 곡선을 따른 blowup, blowup의 Chern class"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/chow_rings_of_blowups
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 14

published: false
---

앞선 글에서 우리는 blowup의 Chow group이 $X$와 center $W$의 Chow group으로부터 결정됨을 보았다. $X$와 $W$가 smooth variety이면 $\widetilde{X}$도 그러하고, 이들의 Chow group은 intersection product에 의하여 ring이 된다. 이번 글에서는 $A^\ast(\widetilde{X})$의 곱을 $A^\ast(X)$, $A^\ast(W)$의 곱과 normal bundle의 Chern class로 나타내고, 이어서 $\widetilde{X}$의 tangent bundle의 Chern class를 계산한다. 

## Smooth variety 위의 곱

$X$를 $n$차원 smooth variety라 하자. Diagonal $\Delta_X:X\rightarrow X\times X$는 relative dimension $n$의 smooth morphism $\pr_1$의 section이므로 codimension $n$의 regular embedding이다. ([§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="c99vv" }) 따라서 두 class의 exterior product를 diagonal로 제한할 수 있다. 

::: 정의 1
$n$차원 smooth variety $X$ 위의 $\alpha\in A_k(X)$와 $\beta\in A_l(X)$에 대하여 

$$\alpha\cdot\beta=\Delta_X^!(\alpha\times\beta)\in A_{k+l-n}(X)$$

를 $\alpha$와 $\beta$의 *intersection product*라 부른다. 
:::

$A^k(X)=A_{n-k}(X)$로 적으면 이는 $A^k(X)\times A^l(X)\rightarrow A^{k+l}(X)$이다. [\[대수다양체\] §교차곱](/ko/math/algebraic_varieties/intersection_product){: data-lid="f6wy1" }에서는 smooth quasi-projective variety 위의 두 cycle을 properly intersect하도록 움직여 곱을 정의하였지만, 위의 정의에는 cycle을 움직이는 과정이 필요하지 않다. 이 글에서 $A^\ast(X)$의 곱은 언제나 위의 정의를 뜻한다. Blowup의 계산에 필요한 성질들은 모두 Gysin homomorphism의 성질로부터 얻어진다. 

::: 명제 2
Smooth variety에 대하여 다음이 성립한다. 

1. $A^\ast(X)$는 $[X]$를 unit으로 갖는 commutative graded ring이다. 
2. Smooth variety 사이의 morphism $\varphi:X\rightarrow Y$에 대하여 $\varphi^!:A^\ast(Y)\rightarrow A^\ast(X)$는 graded ring homomorphism이다. 
3. $X$ 위의 vector bundle $\mathcal{E}$와 $\alpha,\beta\in A^\ast(X)$에 대하여 $c_m(\mathcal{E})\cap(\alpha\cdot\beta)=(c_m(\mathcal{E})\cap\alpha)\cdot\beta$이다. 특히 $c_m(\mathcal{E})\cap\beta=(c_m(\mathcal{E})\cap[X])\cdot\beta$이다. 
4. (Projection formula) Smooth variety 사이의 proper morphism $\varphi:X\rightarrow Y$와 $\alpha\in A^\ast(Y)$, $\beta\in A^\ast(X)$에 대하여 $\varphi_\ast(\varphi^!\alpha\cdot\beta)=\alpha\cdot\varphi_\ast\beta$이다. 
:::
::: 증명
1. $\alpha\times\beta$는 $\alpha$, $\beta$에 대하여 additive이므로 곱은 distributive하다. $X\times X$의 두 factor를 바꾸는 isomorphism을 $\tau$라 하면 $\tau$에 의한 diagonal의 preimage는 diagonal이므로, [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="f4e8j" }과 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="7etau" }에 의하여 $\Delta_X^!\tau_\ast=\Delta_X^!$이다. $\tau_\ast(\alpha\times\beta)=\beta\times\alpha$이므로 곱은 commutative이다. $\Delta_X$는 $\pr_2$의 section이므로 [§Local complete intersection morphism, ⁋보조정리 1](/ko/math/intersection_theory/local_complete_intersection_morphisms#lem1){: data-lid="f9gno" }의 셋째 결과를 $i=\id_X$에 적용하면 $[X]\cdot\beta=\Delta_X^!\pr_2^\ast\beta=\beta$이다. 

    [§Refined Gysin homomorphism의 성질, ⁋명제 6](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop6){: data-lid="wll53" }의 둘째 결과와 [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="36bqy" }에 의하여 

    $$(\alpha\cdot\beta)\cdot\gamma=\Delta_X^!(\Delta_X\times\id_X)^!(\alpha\times\beta\times\gamma)=\bigl((\Delta_X\times\id_X)\circ\Delta_X\bigr)^!(\alpha\times\beta\times\gamma)$$

    이다. 같은 방식으로 $\alpha\cdot(\beta\cdot\gamma)$는 $(\id_X\times\Delta_X)\circ\Delta_X$의 Gysin homomorphism으로 주어지고, 두 합성은 모두 $x\mapsto(x,x,x)$이다. 
2. $\varphi^![Y]=[X]$이다. ([§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="uj51d" }) $\varphi$를 regular embedding과 smooth morphism의 합성으로 쓰면, 이들 각각의 pullback이 exterior product와 교환하므로 $(\varphi\times\varphi)^!(\alpha\times\beta)=\varphi^!\alpha\times\varphi^!\beta$이다. $\Delta_Y\circ\varphi=(\varphi\times\varphi)\circ\Delta_X$이고 $X$는 그 자신이 smooth이므로, [§Local complete intersection morphism, ⁋정리 7](/ko/math/intersection_theory/local_complete_intersection_morphisms#thm7){: data-lid="8ugtr" }에 의하여 

    $$\varphi^!(\alpha\cdot\beta)=\varphi^!\Delta_Y^!(\alpha\times\beta)=\Delta_X^!(\varphi\times\varphi)^!(\alpha\times\beta)=\varphi^!\alpha\cdot\varphi^!\beta$$

    이다. 
3. $\beta=[V]$라 하고 $p:X\times V\rightarrow X$를 projection이라 하면, $\alpha\times[V]$는 $p^\ast\alpha$의 closed embedding $X\times V\rightarrow X\times X$를 따른 pushforward이다. Chern class는 flat pullback, proper pushforward와 교환하므로 $c_m(\pr_1^\ast\mathcal{E})\cap(\alpha\times\beta)=(c_m(\mathcal{E})\cap\alpha)\times\beta$이고, 여기에 $\Delta_X^!$을 취하면 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="zadq2" }의 셋째 결과로부터 첫째 식을 얻는다. 둘째 식은 $\alpha=[X]$인 경우이다. 
4. $\gamma=(\varphi,\id_X):X\rightarrow Y\times X$라 하자. $\gamma=(\varphi\times\id_X)\circ\Delta_X$이므로 $\gamma^!(\alpha\times\beta)=\Delta_X^!(\varphi^!\alpha\times\beta)=\varphi^!\alpha\cdot\beta$이다. 한편 $\id_Y\times\varphi:Y\times X\rightarrow Y\times Y$에 의한 diagonal의 preimage는 $\gamma$의 image이고, $\gamma$는 relative dimension $\dim Y$의 smooth morphism $Y\times X\rightarrow X$의 section이므로 $\Delta_Y$와 같은 codimension의 regular embedding이다. 따라서 $A_\ast(Y\times X)$에서 $\Delta_Y^!=\gamma^!$이고, [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="y6f7n" }의 첫째 결과에 의하여 

    $$\alpha\cdot\varphi_\ast\beta=\Delta_Y^!(\id_Y\times\varphi)_\ast(\alpha\times\beta)=\varphi_\ast\gamma^!(\alpha\times\beta)=\varphi_\ast(\varphi^!\alpha\cdot\beta)$$

    이다. 
:::

셋째 결과에 의하여 $c_m(\mathcal{E})\cap[X]\in A^m(X)$를 간단히 $c_m(\mathcal{E})$로 적고, $\cap$과 곱을 구별하지 않아도 된다. 

## Blowup의 곱

이제부터 $X$를 $n$차원 smooth quasi-projective variety, $i:W\rightarrow X$를 codimension $d\geq1$의 smooth closed subvariety라 하자. $W$의 각 점에서 $X$와 $W$의 local ring은 regular이므로 $W$의 ideal은 regular system of parameters의 일부로 생성되고, $i$는 regular embedding이다. 앞선 글과 같이 $N=N_{W/X}$, $\pi:\widetilde{X}=\Bl_WX\rightarrow X$라 하고, $E=\mathbb{P}(N)$의 embedding과 projection을 $j:E\rightarrow\widetilde{X}$, $g:E\rightarrow W$, universal quotient bundle을 $\mathcal{Q}$라 하며 $\zeta=c_1(\mathcal{O}(1))$이라 하자. 

::: 보조정리 3
위의 상황에서 $\widetilde{X}$와 $E$는 smooth variety이고, 다음의 sequence 

$$0\rightarrow\pi^\ast\Omega_X\rightarrow\Omega_{\widetilde{X}}\rightarrow j_\ast\Omega_{E/W}\rightarrow0$$

은 exact이다. 
:::
::: 증명
$W\neq X$이므로 $\widetilde{X}$는 variety이고, $E$는 $W$ 위의 projective bundle이므로 smooth variety이다. $\widetilde{X}\setminus E\cong X\setminus W$는 smooth이다. $y\in E$에서 $E$의 local equation을 $a$라 하면 $a$는 $\mathcal{O}_{\widetilde{X},y}$의 non-zerodivisor이고 $\mathcal{O}_{\widetilde{X},y}/(a)=\mathcal{O}_{E,y}$는 regular local ring이다. 그 maximal ideal은 $\dim\mathcal{O}_{\widetilde{X},y}-1$개의 원소로 생성되므로, 여기에 $a$를 더하면 $\mathcal{O}_{\widetilde{X},y}$의 maximal ideal이 $\dim\mathcal{O}_{\widetilde{X},y}$개의 원소로 생성된다. 즉 $\widetilde{X}$는 regular이고, $\mathbb{K}$가 algebraically closed이므로 smooth이다. 

[\[스킴\] §미분과 여접층, ⁋명제 1](/ko/math/scheme_theory/sheaf_of_differentials#prop1){: data-lid="9w1eh" }에 의하여 $\pi^\ast\Omega_X\rightarrow\Omega_{\widetilde{X}}\rightarrow\Omega_{\widetilde{X}/X}\rightarrow0$은 exact이다. 처음의 두 항은 모두 rank $n$의 locally free sheaf이고 첫째 morphism은 dense open subset $\widetilde{X}\setminus E$ 위에서 isomorphism이므로 injective이다. [§Blowup의 Chow group, ⁋보조정리 1](/ko/math/intersection_theory/blowups#lem1){: data-lid="01jao" }의 local ring의 표현에서 $\Omega_{\widetilde{X}/X}$는 $\dd{t_2},\ldots,\dd{t_d}$로 생성되고 관계식은 $a_1\dd{t_l}=0$이며, $a_1$은 $E$의 local equation이다. 따라서 $\Omega_{\widetilde{X}/X}$는 $E$의 ideal sheaf에 의하여 소멸하고, $\Omega_{\widetilde{X}/X}\cong j_\ast j^\ast\Omega_{\widetilde{X}/X}$이다. $E=\pi^{-1}(W)$이므로 [\[스킴\] §미분과 여접층, ⁋명제 5](/ko/math/scheme_theory/sheaf_of_differentials#prop5){: data-lid="o4g64" }에 의하여 $j^\ast\Omega_{\widetilde{X}/X}\cong\Omega_{E/W}$이다. 
:::

따라서 $A^\ast(\widetilde{X})$와 $A^\ast(E)$는 ring이다. [§Blowup의 Chow group, ⁋정리 4](/ko/math/intersection_theory/blowups#thm4){: data-lid="uwrav" }에 의하여 $A^\ast(\widetilde{X})$의 모든 원소는 $\pi^!\alpha+j_\ast\beta$의 꼴이므로, ring 구조는 이러한 원소들의 곱으로 결정된다. 

::: 정리 4
$\alpha,\alpha'\in A^\ast(X)$와 $\beta,\beta'\in A^\ast(E)$에 대하여 $A^\ast(\widetilde{X})$에서 다음이 성립한다. 

1. $\pi^!\alpha\cdot\pi^!\alpha'=\pi^!(\alpha\cdot\alpha')$
2. $\pi^!\alpha\cdot j_\ast\beta=j_\ast(g^\ast i^!\alpha\cdot\beta)$
3. $j_\ast\beta\cdot j_\ast\beta'=-j_\ast(\zeta\cdot\beta\cdot\beta')$
:::
::: 증명
첫째 결과는 [명제 2](#prop2){: data-lid="3skxi" }의 둘째 결과이다. $j$에 대한 projection formula와 [§Blowup의 Chow group, ⁋명제 3](/ko/math/intersection_theory/blowups#prop3){: data-lid="b2b42" }에 의하여 

$$\pi^!\alpha\cdot j_\ast\beta=j_\ast(j^!\pi^!\alpha\cdot\beta)=j_\ast(g^\ast i^!\alpha\cdot\beta)$$

이고 $j_\ast\beta\cdot j_\ast\beta'=j_\ast(j^!j_\ast\beta\cdot\beta')=-j_\ast(\zeta\cdot\beta\cdot\beta')$이다. 
:::

Exceptional divisor의 class를 $\epsilon=[E]=j_\ast[E]\in A^1(\widetilde{X})$로 적자. 셋째 결과를 반복하면 $l\geq1$에 대하여 

$$\epsilon^l=(-1)^{l-1}j_\ast(\zeta^{l-1})\tag{1}$$

이다. 특히 $X$가 projective이고 $W$가 한 점이면 $\deg\epsilon^n=(-1)^{n-1}$이고, 양의 codimension을 갖는 $\alpha\in A^\ast(X)$에 대하여 $\pi^!\alpha\cdot\epsilon=0$이다. 가령 $\mathbb{P}^n$의 한 점에서 중복도가 $m$ 이상인 degree $a$ hypersurface의 pullback은 $m$배의 $E$를 포함하고, 이를 뺀 나머지의 class는 $a\pi^!h-m\epsilon$이다. 이러한 $n$개의 class의 곱의 degree는 

$$\deg(a\pi^!h-m\epsilon)^n=a^n+(-m)^n(-1)^{n-1}=a^n-m^n$$

이다. 

$W$가 양의 차원을 가질 때에도 $i^!$이 전사이면 새로운 generator는 $\epsilon$ 하나로 충분하다. 

::: 정리 5
$i^!:A^\ast(X)\rightarrow A^\ast(W)$가 전사라 하자. $a_0=[X]$라 하고 $1\leq m\leq d-1$에 대하여 $i^!a_m=c_m(N)$인 $a_m\in A^m(X)$를 고르자. 그럼 $t\mapsto-\epsilon$은 graded ring의 isomorphism 

$$A^\ast(X)[t]\big/\bigl(t\cdot\ker i^!,t^d+a_1t^{d-1}+\cdots+a_{d-1}t+[W]\bigr)\cong A^\ast(\widetilde{X})$$

을 정의한다. 
:::
::: 증명
$A^\ast(\widetilde{X})$를 $\pi^!$에 의한 $A^\ast(X)$-algebra로 보고 $t\mapsto-\epsilon$이 정의하는 homomorphism을 $\psi:A^\ast(X)[t]\rightarrow A^\ast(\widetilde{X})$라 하자. [정리 4](#thm4){: data-lid="yk4zr" }와 식 (1)에 의하여 $\alpha\in A^\ast(X)$와 $l\geq1$에 대하여 

$$\psi(\alpha t^l)=(-1)^l\pi^!\alpha\cdot\epsilon^l=-j_\ast(\zeta^{l-1}\cdot g^\ast i^!\alpha)\tag{2}$$

이다. 따라서 $i^!\alpha=0$이면 $\psi(\alpha t)=0$이다. 또 $c_{d-1}(\mathcal{Q})=\sum_{l=0}^{d-1}\zeta^lc_{d-1-l}(g^\ast N)$이므로 [§Blowup의 Chow group, ⁋정리 2](/ko/math/intersection_theory/blowups#thm2){: data-lid="puhc6" }를 $\alpha=[W]$에 적용하면 

$$\pi^![W]=j_\ast c_{d-1}(\mathcal{Q})=\sum_{l=0}^{d-1}j_\ast(\zeta^l\cdot g^\ast i^!a_{d-1-l})=-\sum_{l=0}^{d-1}\psi(a_{d-1-l}t^{l+1})$$

이다. 즉 좌변의 ideal의 두 generator는 모두 $\ker\psi$에 속하고, $\psi$는 좌변의 quotient ring $R$에서 $A^\ast(\widetilde{X})$로의 homomorphism $\overline{\psi}$를 정의한다. 

$R$의 둘째 관계식은 $t$에 대하여 monic이므로 $R$의 모든 원소는 $\alpha_0+\sum_{l=1}^{d-1}\alpha_lt^l$로 쓸 수 있고, 첫째 관계식에 의하여 $l\geq1$일 때 $\alpha_lt^l$은 $i^!\alpha_l$에만 의존한다. $i^!$이 전사이므로 이로부터 전사인 homomorphism 

$$A^\ast(X)\oplus\bigoplus_{l=1}^{d-1}A^\ast(W)\rightarrow R$$

을 얻는다. 식 (2)에 의하여 이것과 $\overline{\psi}$의 합성은 [§Blowup의 Chow group, ⁋따름정리 5](/ko/math/intersection_theory/blowups#cor5){: data-lid="ofam7" }의 isomorphism에서 $A^\ast(W)$의 원소의 부호를 바꾼 것이다. 따라서 $\overline{\psi}$는 isomorphism이다. 
:::

::: 예시 6
$\mathbb{P}^n$의 $r$차원 linear subspace $\Lambda$를 따른 blowup $\widetilde{X}$를 생각하자. $0\leq r\leq n-2$라 하고 $d=n-r$이라 하면 $N=\mathcal{O}(1)^{\oplus d}$이므로 $a_m=\binom{d}{m}h^m$으로 잡을 수 있다. 또 $[\Lambda]=h^d$이고 $\ker i^!$은 $h^{r+1}$로 생성되므로, [정리 5](#thm5){: data-lid="1m2al" }의 둘째 관계식은 $\sum_{m=0}^d\binom{d}{m}h^mt^{d-m}=(h+t)^d$이다. 따라서 $F=h+t$라 하면 

$$A^\ast(\widetilde{X})\cong\mathbb{Z}[h,F]\big/\bigl(F^d,h^{r+1}(h-F)\bigr)$$

이다. 이 때 $h^{n+1}=h^{r+1}F^d=0$이므로 $h^{n+1}$을 따로 적을 필요가 없다. 

이를 projective bundle로 확인하자. $\mathbb{P}^n=\mathbb{P}(V)$라 하고 $\Lambda$에 대응되는 부분공간을 $V_0\subseteq V$라 하자. $\widetilde{X}$는 $\Lambda$로부터의 projection $\mathbb{P}^n\setminus\Lambda\rightarrow\mathbb{P}(V/V_0)=\mathbb{P}^{d-1}$의 graph의 $\mathbb{P}^n\times\mathbb{P}^{d-1}$에서의 closure이다. $\mathcal{O}(-1)\subseteq(V/V_0)\otimes\mathcal{O}$의 preimage를 $\mathcal{E}\subseteq V\otimes\mathcal{O}$라 하면, $\mathbb{P}^{d-1}$ 위의 projective bundle $\mathbb{P}(\mathcal{E})\subseteq\mathbb{P}^n\times\mathbb{P}^{d-1}$은 $\mathbb{P}^n\setminus\Lambda$ 위에서 이 graph와 같은 variety이므로 $\widetilde{X}=\mathbb{P}(\mathcal{E})$이다. $\mathcal{E}$의 rank는 $r+2$이고, $\mathbb{P}^{d-1}$의 hyperplane class를 $F$라 하면 $c(\mathcal{E})=1-F$이다. $\mathcal{O}_{\mathbb{P}(\mathcal{E})}(1)$은 $\mathcal{O}_{\mathbb{P}^n}(1)$의 pullback이므로 [§사영다발과 벡터다발의 Chow group, ⁋명제 3](/ko/math/intersection_theory/projective_bundles#prop3){: data-lid="dvf8l" }의 관계식은 $h^{r+2}-Fh^{r+1}=0$이고, $F^d=0$과 함께 위의 두 관계식과 같다. 또 $E=\mathbb{P}(V_0\otimes\mathcal{O})$이므로 [§사영다발과 벡터다발의 Chow group, ⁋명제 4](/ko/math/intersection_theory/projective_bundles#prop4){: data-lid="hucyq" }에 의하여 $\epsilon=c_1(\mathcal{O}(-1)\otimes\mathcal{O}_{\mathbb{P}(\mathcal{E})}(1))=h-F$이고, 이는 $F=h+t=h-\epsilon$과 맞는다. 
:::

$i^!$이 전사가 아니면 [정리 5](#thm5){: data-lid="h1a96" }를 적용할 수 없다. $\mathbb{P}^3$의 genus $1$ 이상의 curve를 따른 blowup에서 $A_1(\widetilde{X})$는 finitely generated가 아닐 수 있고, 이 경우에는 [정리 4](#thm4){: data-lid="xy03l" }를 직접 사용한다. 

::: 예시 7
$C\subseteq\mathbb{P}^3$를 degree $\delta$, genus $g(C)=\gamma$의 smooth projective curve라 하고, $\widetilde{X}$를 $C$를 따른 blowup이라 하자. $H=\pi^!h$라 하자. $\deg c_1(N)=4\delta+2\gamma-2$이므로 식 (1)과 [정리 4](#thm4){: data-lid="lod4y" }에 의하여 

$$\begin{aligned}\deg H^3&=1,&\deg(H^2\cdot\epsilon)&=0,\\\deg(H\cdot\epsilon^2)&=-\deg(\zeta\cdot g^\ast i^!h)=-\delta,&\deg\epsilon^3&=\deg\zeta^2=\deg s_1(N)=-(4\delta+2\gamma-2)\end{aligned}$$

이다. 이로부터 임의의 $a$에 대하여 

$$\deg(aH-\epsilon)^3=a^3-3a\delta+4\delta+2\gamma-2$$

를 얻는다. $C$를 포함하는 degree $a$ surface들의 linear system의 base scheme이 $C$이면 이 수는 그러한 일반적인 세 surface가 $C$ 밖에서 만나는 점의 수를 중복도까지 고려하여 센 것이다. 가령 twisted cubic에 대하여 이는 $a^3-9a+10$이고, [§Segre class의 계산, ⁋예시 3](/ko/math/intersection_theory/computing_segre_classes#ex3){: data-lid="tz603" }의 값과 같다. 

이제 $M$을 $\mathbb{P}^3$ 위의 일반적인 linear form들을 성분으로 갖는 $4\times3$ matrix라 하고, 그 $3\times3$ minor들이 정의하는 $C$를 생각하자. $C$는 smooth curve이고 그 ideal sheaf는 resolution $0\rightarrow\mathcal{O}(-4)^{\oplus3}\rightarrow\mathcal{O}(-3)^{\oplus4}\rightarrow\mathcal{I}_C\rightarrow0$을 가지므로, 그 Hilbert polynomial은 

$$\binom{\x+3}{3}-4\binom{\x}{3}+3\binom{\x-1}{3}=6\x-2$$

이다. 즉 $\delta=6$이고 $\gamma=3$이다. 네 minor가 정의하는 $\widetilde{X}\rightarrow\mathbb{P}^3$에 의한 $\mathcal{O}(1)$의 pullback의 class는 $H'=3H-\epsilon$이고 

$$\deg H'^3=27-54+24+4=1$$

이므로 네 cubic이 정의하는 $\mathbb{P}^3\dashrightarrow\mathbb{P}^3$는 birational이다. 이는 직접 확인할 수 있다. 부호를 붙인 minor들이 이루는 vector를 $y$라 하면 $y^{\mathsf{T}}M(x)=0$이고, 일반적인 $y$를 고정하면 이는 $x$에 대한 세 개의 일차방정식이므로 $x$를 하나로 결정한다. 
:::

위의 resolution과 $C$의 smoothness는 일반적인 determinantal curve에 대한 표준적인 사실이다. 이 예시에서 $x$를 $y$로부터 얻는 과정 또한 세 linear form의 $3\times3$ minor로 주어지므로, 역방향의 birational map도 네 개의 cubic으로 정의된다. 

## Blowup의 Chern class

[보조정리 3](#lem3){: data-lid="ioh87" }에 의하여 $\widetilde{X}$의 cotangent bundle은 $\pi^\ast\Omega_X$와 divisor $E$ 위에 놓인 sheaf $j_\ast\Omega_{E/W}$로 이루어진다. 따라서 그 Chern class를 계산하려면 divisor 위의 vector bundle의 pushforward의 Chern class를 알아야 한다. 

Smooth quasi-projective variety $Y$ 위의 coherent sheaf는 vector bundle들로 이루어진 유한 길이의 resolution을 갖고 $K_0(Y)\cong G_0(Y)$이므로 ([\[K-이론\] §대수적 K-이론, ⁋정리 4](/ko/math/k-theory/algebraic_k_theory#thm4){: data-lid="ppvdm" }), coherent sheaf에 대해서도 total Chern class가 정의된다. $j:D\rightarrow Y$를 codimension $1$의 smooth closed subvariety라 하고, exact functor $j_\ast$가 유도하는 homomorphism을 $j_\ast:K_0(D)\rightarrow K_0(Y)$로 적자. $\mathcal{L}=N_{D/Y}=\mathcal{O}_Y(D)\vert_D$라 하자. 

$D$ 위의 $\mathcal{F}$가 $Y$ 위의 vector bundle $\widetilde{\mathcal{F}}$의 restriction이라면 $0\rightarrow\widetilde{\mathcal{F}}\otimes\mathcal{O}_Y(-D)\rightarrow\widetilde{\mathcal{F}}\rightarrow j_\ast\mathcal{F}\rightarrow0$으로부터 $c(j_\ast\mathcal{F})=c(\widetilde{\mathcal{F}})/c(\widetilde{\mathcal{F}}\otimes\mathcal{O}_Y(-D))$이다. 이 식을 $D$ 위의 데이터만으로 적기 위해 rank가 각각 $r,r'$인 $D$ 위의 vector bundle $\mathcal{F}_1,\mathcal{F}_2$에 대하여 $\mathcal{F}=[\mathcal{F}_1]-[\mathcal{F}_2]$라 하고, 변수 $x_1,\ldots,x_r$, $y_1,\ldots,y_{r'}$, $z$의 formal power series 

$$\prod_{l=1}^r\frac{1+x_l}{1+x_l-z}\prod_{l=1}^{r'}\frac{1+y_l-z}{1+y_l}=1+zP(x,y,z)\tag{3}$$

를 생각하자. $z=0$일 때 좌변은 $1$이므로 이러한 $P$가 유일하게 존재하고, $P$는 $x$들과 $y$들에 대하여 각각 symmetric이다. $x$와 $y$에 $\mathcal{F}_1$과 $\mathcal{F}_2$의 Chern root를, $z$에 $c_1(\mathcal{L})$을 대입한 것을 $P(\mathcal{F},\mathcal{L})$로 적자. 이는 $\mathcal{F}_1$, $\mathcal{F}_2$, $\mathcal{L}$의 Chern class들의 polynomial이고, $1+c_1(\mathcal{L})P(\mathcal{F},\mathcal{L})=c(\mathcal{F})/c(\mathcal{F}\otimes\mathcal{L}^\vee)$을 만족한다. 

::: 명제 8
위의 상황에서 $A^\ast(Y)$에서 다음의 식 

$$c(j_\ast\mathcal{F})=1+j_\ast P(\mathcal{F},\mathcal{L})$$

이 성립한다. 
:::
::: 증명
$B=\Bl_{D\times0}(Y\times\mathbb{A}^1)$과 $\rho:B\rightarrow\mathbb{A}^1$을 생각하자. [보조정리 3](#lem3){: data-lid="jzyp4" }에 의하여 $B$는 smooth quasi-projective variety이고, [§Normal cone으로의 deformation, ⁋정리 1](/ko/math/intersection_theory/deformation_to_the_normal_cone#thm1){: data-lid="lqxep" }에 의하여 $D\times\mathbb{A}^1\subseteq Y\times\mathbb{A}^1$은 closed embedding $J:D\times\mathbb{A}^1\rightarrow B$로 lift된다. $\pr:D\times\mathbb{A}^1\rightarrow D$를 projection이라 하고 $u=J_\ast\pr^\ast\mathcal{F}\in K_0(B)$라 하자. $u$의 $J$의 image의 여집합으로의 restriction은 $0$이므로 $c(u)-1$의 restriction도 $0$이다. $\pr^\ast:A_\ast(D)\rightarrow A_\ast(D\times\mathbb{A}^1)$은 전사이므로 ([§Flat pullback과 localization, ⁋정리 11](/ko/math/intersection_theory/flat_pullback#thm11){: data-lid="zt7e6" }) 어떤 $\theta\in A_\ast(D)$에 대하여 

$$c(u)\cap[B]=[B]+J_\ast\pr^\ast\theta\tag{4}$$

이다. 이 식을 $\rho$의 두 fiber로 제한하자. 

우선 $1\in\mathbb{A}^1$ 위의 fiber를 $k_1:Y\rightarrow B$라 하자. $k_1(Y)$는 effective Cartier divisor이고, 그 $J$에 의한 preimage는 $D\times1$이다. 그 local equation $\rho-1$은 $J_\ast\pr^\ast\mathcal{F}_1$, $J_\ast\pr^\ast\mathcal{F}_2$의 non-zerodivisor이므로 이들의 locally free resolution을 $k_1(Y)$로 제한한 것은 다시 resolution이고, 따라서 $k_1^\ast u=j_\ast\mathcal{F}$이다. 식 (4)에 $k_1^!$을 취하면 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="wztpp" }에 의하여 좌변은 $c(j_\ast\mathcal{F})\cap[Y]$이다. 우변의 $k_1^!J_\ast\pr^\ast\theta$는 $j_\ast$를 embedding $D\times1\rightarrow D\times\mathbb{A}^1$의 $\pr^\ast\theta$에 대한 Gysin homomorphism의 값에 적용한 것이고, 이 embedding은 $\pr$의 section이므로 그 값은 $\theta$이다. 즉 

$$c(j_\ast\mathcal{F})=1+j_\ast\theta$$

이다. 

이제 $\theta$를 구하자. $B$의 exceptional divisor $G=\mathbb{P}(\mathcal{L}\oplus1)$의 embedding을 $k_0$이라 하고 $q:G\rightarrow D$를 projection, $\sigma:D\rightarrow G$를 $\mathcal{L}\subseteq G$의 zero section이라 하자. 같은 정리에 의하여 $J$의 image는 $\rho^{-1}(0)$의 다른 component와 만나지 않으므로 $J^{-1}(G)=D\times0$이고, $J$의 $D\times0$으로의 restriction은 $\sigma$이다. 따라서 같은 논증으로 $k_0^\ast u=\sigma_\ast\mathcal{F}$이고 $c(\sigma_\ast\mathcal{F})\cap[G]=[G]+\sigma_\ast\theta$이다. $q\circ\sigma=\id_D$이므로 $\theta=q_\ast(c(\sigma_\ast\mathcal{F})\cap[G]-[G])$이다. 

$\sigma(D)$는 $G$의 effective Cartier divisor이고 $\mathcal{L}'=\mathcal{O}_G(\sigma(D))$라 하면 $\sigma^\ast\mathcal{L}'=N_{D/G}=\mathcal{L}$이다. 또 $\mathcal{F}=\sigma^\ast q^\ast\mathcal{F}$이므로 명제의 앞에서 본 것과 같이 

$$c(\sigma_\ast\mathcal{F})=\frac{c(q^\ast\mathcal{F})}{c(q^\ast\mathcal{F}\otimes\mathcal{L}'^\vee)}=1+c_1(\mathcal{L}')P(q^\ast\mathcal{F},\mathcal{L}')$$

이다. $c_1(\mathcal{L}')\cap[G]=\sigma_\ast[D]$이므로 projection formula에 의하여 $c(\sigma_\ast\mathcal{F})\cap[G]-[G]=\sigma_\ast(P(\mathcal{F},\mathcal{L})\cap[D])$이고, 여기에 $q_\ast$를 취하면 $\theta=P(\mathcal{F},\mathcal{L})\cap[D]$이다. 
:::

이제 blowup으로 돌아오자. $\mathcal{F}=[\Omega_{E/W}]$, $\mathcal{L}=\mathcal{O}(-1)$에 이 명제를 적용하면 다음을 얻는다. 

::: 정리 9
$A^\ast(\widetilde{X})$에서 다음의 식 

$$c(T_{\widetilde{X}})=\pi^!c(T_X)+j_\ast\bigl(g^\ast c(T_W)\cdot\alpha\bigr),\qquad\alpha=\frac{1}{\zeta}\Bigl(\sum_{m=0}^dc_m(g^\ast N)-(1-\zeta)\sum_{m=0}^d(1+\zeta)^{d-m}c_m(g^\ast N)\Bigr)$$

이 성립한다. 여기서 $\alpha$는 괄호 안을 $\zeta$와 $c_m(g^\ast N)$의 polynomial로 전개하고 $\zeta$로 나눈 것이다. 
:::
::: 증명
$N$의 Chern root를 $\lambda_1,\ldots,\lambda_d$라 하고 $g^\ast$를 생략하자. [\[대수다양체\] §표준선다발, ⁋명제 11](/ko/math/algebraic_varieties/canonical_bundle#prop11){: data-lid="esx7w" }의 dual인 exact sequence 

$$0\rightarrow\Omega_{E/W}\rightarrow g^\ast N^\vee\otimes\mathcal{O}(-1)\rightarrow\mathcal{O}_E\rightarrow0$$

으로부터 $\mathcal{F}=[\Omega_{E/W}]=[g^\ast N^\vee\otimes\mathcal{O}(-1)]-[\mathcal{O}_E]$이고 $\mathcal{F}\otimes\mathcal{L}^\vee=[g^\ast N^\vee]-[\mathcal{O}(1)]$이다. $c_1(\mathcal{L})=-\zeta$이므로 $P=P(\mathcal{F},\mathcal{L})$은 

$$1-\zeta P=\frac{(1+\zeta)\prod_l(1-\lambda_l-\zeta)}{\prod_l(1-\lambda_l)}$$

로 주어진다. [보조정리 3](#lem3){: data-lid="c07c0" }과 [명제 8](#prop8){: data-lid="ifro4" }, [정리 4](#thm4){: data-lid="klvpr" }에 의하여 

$$c(\Omega_{\widetilde{X}})=\pi^!c(\Omega_X)\cdot(1+j_\ast P)=\pi^!c(\Omega_X)+j_\ast\bigl(g^\ast i^!c(\Omega_X)\cdot P\bigr)$$

이다. $0\rightarrow N^\vee\rightarrow\Omega_X\vert_W\rightarrow\Omega_W\rightarrow0$에 의하여 $i^!c(\Omega_X)=c(\Omega_W)c(N^\vee)$이므로 

$$c(\Omega_{\widetilde{X}})=\pi^!c(\Omega_X)+j_\ast\bigl(g^\ast c(\Omega_W)\cdot\alpha'\bigr),\qquad\alpha'=\frac{1}{\zeta}\Bigl(\prod_l(1-\lambda_l)-(1+\zeta)\prod_l(1-\lambda_l-\zeta)\Bigr)$$

를 얻는다. 이제 양변의 codimension $m$ 성분에 $(-1)^m$을 곱하자. 좌변과 $\pi^!c(\Omega_X)$는 각각 $c(T_{\widetilde{X}})$, $\pi^!c(T_X)$가 된다. $j_\ast$는 codimension을 $1$만큼 올리므로 마지막 항에서는 $c(\Omega_W)$가 $c(T_W)$로, $\alpha'$은 $\lambda_l,\zeta$를 $-\lambda_l,-\zeta$로 바꾸고 $-1$을 곱한 것으로 바뀐다. 후자는 

$$\frac{1}{\zeta}\Bigl(\prod_l(1+\lambda_l)-(1-\zeta)\prod_l(1+\lambda_l+\zeta)\Bigr)$$

이고, $\prod_l(1+\lambda_l+\zeta)=\sum_m(1+\zeta)^{d-m}c_m(N)$이므로 이는 $\alpha$이다. 
:::

$d=1$이면 $\zeta=-c_1(N)$이므로 $\alpha=c_1(N)+\zeta=0$이고, $\widetilde{X}=X$인 것과 맞는다. $d=2$이면 괄호 안을 전개하고 관계식 $\zeta^2+c_1(N)\zeta+c_2(N)=0$을 사용하여 $\alpha=\zeta-1$을 얻는다. 

::: 따름정리 10
다음이 성립한다. 

1. $c_1(T_{\widetilde{X}})=\pi^!c_1(T_X)-(d-1)\epsilon$이다. 
2. $W$가 한 점이면 $c(T_{\widetilde{X}})=\pi^!c(T_X)+(1+\epsilon)(1-\epsilon)^n-1$이다. 
3. $X$가 projective이면 $\deg c_n(T_{\widetilde{X}})=\deg c_n(T_X)+(d-1)\deg c_{n-d}(T_W)$이다. 
:::
::: 증명
1. 괄호 안의 식의 degree $1$ 부분은 $c_1(N)-(d\zeta+c_1(N))+\zeta=-(d-1)\zeta$이므로 $\alpha$의 상수항은 $1-d$이다. 
2. 이 때 $d=n$이고 $c(N)=1$, $c(T_W)=1$이므로 $\alpha=(1-(1-\zeta)(1+\zeta)^n)/\zeta$이다. 식 (1)에 의하여 $j_\ast(\zeta^l)=(-1)^l\epsilon^{l+1}$이므로 $j_\ast\alpha$는 $\alpha$의 $\zeta$에 $-\epsilon$을 대입하고 $\epsilon$을 곱한 것이다. 
3. $\alpha$의 degree $p$ 부분을 $\alpha_p$라 하자. 괄호 안의 식의 degree는 $d+1$ 이하이므로 $p\leq d$이고, $\alpha_d=\sum_m\zeta^{d-m}c_m(N)=0$이다. 또 괄호 안의 식의 degree $d$ 부분은 

    $$c_d(N)-\sum_{m=0}^d\zeta^{d-m}c_m(N)+\zeta\sum_{m=0}^d(d-m)\zeta^{d-m-1}c_m(N)=\sum_{m=0}^{d-1}(d-m-1)\zeta^{d-m}c_m(N)$$

    이므로 $\alpha_{d-1}=\sum_{m=0}^{d-1}(d-1-m)\zeta^{d-1-m}c_m(N)$이다. $l<d-1$이면 $g_\ast(\zeta^l\cdot g^\ast\beta)=0$이므로 $p<d-1$일 때 $g_\ast\alpha_p=0$이고, $\alpha_{d-1}$에서는 $m=0$인 항만 남아 $g_\ast\alpha_{d-1}=d-1$이다. 따라서 [정리 9](#thm9){: data-lid="ymnxl" }의 마지막 항의 degree는 

    $$\deg\bigl(c(T_W)\cdot g_\ast\alpha\bigr)=(d-1)\deg c_{n-d}(T_W)$$

    이다. 
:::

$\mathbb{K}=\mathbb{C}$이면 smooth projective variety의 top Chern class의 degree는 topological Euler characteristic과 같고, 셋째 결과는 $W$의 각 점이 $\mathbb{P}^{d-1}$로 바뀌면서 Euler characteristic이 $(d-1)\chi(W)$만큼 늘어난다는 것과 맞는다. 

::: 예시 11
[예시 7](#ex7){: data-lid="f3iv5" }의 blowup $\widetilde{X}\rightarrow\mathbb{P}^3$에 대하여 $c(T_{\mathbb{P}^3})=1+4h+6h^2+4h^3$이고 $\deg c_1(T_C)=2-2\gamma$이다. $d=2$이므로 $\alpha=\zeta-1$이고, 식 (1)로부터 $j_\ast\zeta=-\epsilon^2$이므로 

$$c_1(T_{\widetilde{X}})=4H-\epsilon,\qquad c_2(T_{\widetilde{X}})=6H^2-\epsilon^2-v,\qquad v=j_\ast g^\ast c_1(T_C)$$

이다. $v$는 $E\rightarrow C$의 fiber의 class들의 일차결합이고, [§Blowup의 Chow group, ⁋예시 6](/ko/math/intersection_theory/blowups#ex6){: data-lid="0rfgj" }에 의하여 $\gamma\geq1$이면 이 class들은 $C$의 점에 따라 다르다. Projection formula에 의하여 $H\cdot v=j_\ast g^\ast(i^!h\cdot c_1(T_C))=0$이고 $\deg(\epsilon\cdot v)=-\deg(\zeta\cdot g^\ast c_1(T_C))=-(2-2\gamma)$이다. 또 $\deg c_3(T_{\widetilde{X}})=4+(2-2\gamma)$이다. $3$차원 smooth projective variety의 Todd class의 $3$차 성분은 $c_1c_2/24$이므로 [\[대수다양체\] §Hirzebruch-Riemann-Roch, ⁋정리 2](/ko/math/algebraic_varieties/hirzebruch_riemann_roch#thm2){: data-lid="ez38e" }에 의하여 $\deg(c_1\cdot c_2)=24\chi(\mathcal{O})$이다. 위의 식과 [예시 7](#ex7){: data-lid="px9z4" }의 값으로 이를 계산하면 

$$\begin{aligned}\deg\bigl(c_1(T_{\widetilde{X}})\cdot c_2(T_{\widetilde{X}})\bigr)&=24\deg H^3-4\deg(H\cdot\epsilon^2)+\deg\epsilon^3+\deg(\epsilon\cdot v)\\&=24+4\delta-(4\delta+2\gamma-2)-(2-2\gamma)=24\end{aligned}$$

이다. 이 값은 $\delta$와 $\gamma$에 의존하지 않고 $\mathbb{P}^3$의 값과 같으며, 이는 $\chi(\mathcal{O}_{\widetilde{X}})=\chi(\mathcal{O}_{\mathbb{P}^3})=1$이라는 것과 맞는다. 반면 $\deg c_1(T_{\widetilde{X}})^3=62-8\delta+2\gamma$는 $C$에 의존한다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
