---
title: "Regular embedding의 intersection product"
description: "Regular embedding X→Y와 pure dimensional scheme V→Y의 intersection product X·V를 normal cone과 zero section의 Gysin map으로 정의하고, 이를 normal bundle의 Chern class와 Segre class로 나타내는 공식을 증명한다. Normal cone의 irreducible component들이 주는 canonical decomposition과 distinguished variety의 기여를 계산한다."
excerpt: "Normal cone과 zero section으로 정의한 X·V, Segre class 공식, distinguished variety의 기여"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/intersection_products
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 10

published: false
---

Scheme $Y$의 subscheme $X$와 $V$의 교차 $X\cap V$는 기대한 차원보다 클 수 있다. 가령 $X\subseteq V$이면 교차는 $X$ 전체이다. 이러한 경우에도 기대한 차원의 class를 $X\cap V$ 위에 정의하려면, $V$를 움직이는 대신 $X$ 근방에서의 $V$의 모양인 normal cone $C_{X\cap V/V}$를 사용할 수 있다. $X\hookrightarrow Y$가 regular embedding이면 이 cone은 normal bundle $N_{X/Y}$의 restriction에 포함되고, vector bundle에서는 zero section과의 교차가 언제나 정의되기 때문이다. ([§사영다발과 벡터다발의 Chow group, ⁋정의 7](/ko/math/intersection_theory/projective_bundles#def7){: data-lid="iuf10" }) 이번 글에서는 이렇게 얻은 class를 Segre class로 계산하고, 이를 normal cone의 irreducible component들의 기여로 분해한다. 

## Intersection product의 정의

Codimension $d$의 regular embedding $i:X\rightarrow Y$와 pure dimension $k$인 scheme $V$, 그리고 morphism $\varphi:V\rightarrow Y$가 주어졌다 하자. $W=\varphi^{-1}(X)$라 하면 다음의 cartesian diagram 

{% diagram Math/Intersection_Theory/Intersection_Products-1.svg width="7.61em" alt="intersection product를 정의하는 cartesian diagram" %}

을 얻는다. $N=N_{X/Y}$는 $X$ 위의 rank $d$ vector bundle이고 그 total space는 $C_{X/Y}$이다. ([§Cone과 Segre class, ⁋보조정리 6](/ko/math/intersection_theory/cones_and_segre_classes#lem6){: data-lid="7w8va" }) 따라서 [§Normal cone으로의 deformation, ⁋명제 3](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop3){: data-lid="bwvn0" }의 첫째 결과에 의하여 $C_{W/V}$는 $g^\ast N$의 closed subscheme이다. $C_{W/V}$는 공집합이거나 pure dimension $k$이므로 ([§Cone과 Segre class, ⁋명제 8](/ko/math/intersection_theory/cones_and_segre_classes#prop8){: data-lid="l1x19" }) $[C_{W/V}]\in A_k(g^\ast N)$이 정의된다. 

::: 정의 1
위의 상황에서 $g^\ast N$의 zero section의 Gysin map $0_{g^\ast N}^!:A_k(g^\ast N)\rightarrow A_{k-d}(W)$에 대하여 

$$X\cdot V=0_{g^\ast N}^![C_{W/V}]\in A_{k-d}(W)$$

를 $X$와 $V$의 *intersection product*라 부른다. 
:::

즉 $X\cdot V$는 projection $p:g^\ast N\rightarrow W$에 대하여 $p^\ast(X\cdot V)=[C_{W/V}]$를 만족하는 유일한 class이다. 기호에 드러나지 않지만 $X\cdot V$는 $Y$와 $i$, $\varphi$에 의존한다. 이 class는 $W$ 위에 놓여 있으며, 필요하면 closed embedding $W\rightarrow V$를 따른 pushforward나, $\varphi$가 proper일 때 $W\rightarrow X$를 따른 pushforward도 같은 기호로 적는다. 

이는 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋정의 3](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#def3){: data-lid="ac1un" }의 $i^!:A_k(V)\rightarrow A_{k-d}(W)$를 fundamental class에 적용한 것이다. 이 homomorphism은 $W\hookrightarrow V$의 specialization $\sigma:A_k(V)\rightarrow A_k(C_{W/V})$와 pushforward $A_k(C_{W/V})\rightarrow A_k(g^\ast N)$, 그리고 $0_{g^\ast N}^!$의 합성이고, [§Normal cone으로의 deformation, ⁋명제 5](/ko/math/intersection_theory/deformation_to_the_normal_cone#prop5){: data-lid="cwd43" }의 둘째 결과에 의하여 $\sigma[V]=[C_{W/V}]$이기 때문이다. 즉 $i^![V]=X\cdot V$이고, 임의의 $\alpha=\sum n_l[V_l]\in A_k(V)$에 대하여 $i^!\alpha=\sum n_l(X\cdot V_l)$이다. 이 글에서는 $\alpha=[V]$인 경우의 계산에 집중한다. 

Zero section의 Gysin map은 projective completion 위의 Chern class로 계산되고, cone의 projective completion은 Segre class를 정의한다. 이 둘을 비교하면 $X\cdot V$를 $s(W,V)$로 나타낼 수 있다. $c(g^\ast N)\cap s(W,V)$의 $m$차원 성분을 $\{c(g^\ast N)\cap s(W,V)\}_m$으로 적자. 

::: 정리 2
위의 상황에서 $C=C_{W/V}$라 하자. 

1. $q:\mathbb{P}(g^\ast N\oplus1)\rightarrow W$의 universal quotient bundle을 $\mathcal{Q}$라 하면 $X\cdot V=q_\ast(c_d(\mathcal{Q})\cap[\mathbb{P}(C\oplus1)])$이다. 
2. 다음의 식 

    $$X\cdot V=\{c(g^\ast N)\cap s(W,V)\}_{k-d}$$

    이 성립하고, $m<k-d$이면 $\{c(g^\ast N)\cap s(W,V)\}_m=0$이다. 
3. $d\geq1$이고 $W$가 $V$의 irreducible component를 포함하지 않는다 하자. $\pi:\mathbb{P}(g^\ast N)\rightarrow W$의 universal quotient bundle을 $\mathcal{Q}'$이라 하면 $X\cdot V=\pi_\ast(c_{d-1}(\mathcal{Q}')\cap[\mathbb{P}(C)])$이다. 
:::
::: 증명
1. $C$는 $g^\ast N$의 closed subcone이므로 $\mathbb{P}(C\oplus1)$은 $\mathbb{P}(g^\ast N\oplus1)$의 closed subscheme이고, 그 $g^\ast N$으로의 restriction은 $C$이다. ([§Cone과 Segre class, ⁋명제 2](/ko/math/intersection_theory/cones_and_segre_classes#prop2){: data-lid="qn1sa" }) 따라서 [§사영다발과 벡터다발의 Chow group, §§Zero section의 Gysin map](/ko/math/intersection_theory/projective_bundles#zero-section의-gysin-map){: data-lid="rb81d" }의 식 (1)을 $\beta=[C]$와 $\overline{\beta}=[\mathbb{P}(C\oplus1)]$에 적용하면 된다. 
2. $\zeta=c_1(\mathcal{O}(1))$이라 하자. Exact sequence $0\rightarrow\mathcal{O}(-1)\rightarrow q^\ast(g^\ast N\oplus\mathcal{O}_W)\rightarrow\mathcal{Q}\rightarrow0$과 [§Segre class와 Chern class, ⁋정리 9](/ko/math/intersection_theory/chern_classes#thm9){: data-lid="q2iu3" }에 의하여 $c(\mathcal{Q})(1-\zeta)=c(q^\ast g^\ast N)$이고, 따라서 $c(\mathcal{Q})=c(q^\ast g^\ast N)\sum_{l\geq0}\zeta^l$이다. $\mathcal{O}(1)$의 $\mathbb{P}(C\oplus1)$로의 restriction은 $\mathbb{P}(C\oplus1)$ 위의 $\mathcal{O}(1)$이므로 projection formula에 의하여 

    $$q_\ast\bigl(c(\mathcal{Q})\cap[\mathbb{P}(C\oplus1)]\bigr)=c(g^\ast N)\cap q_\ast\Bigl(\sum_{l\geq0}\zeta^l\cap[\mathbb{P}(C\oplus1)]\Bigr)=c(g^\ast N)\cap s(W,V)$$

    이다. $\mathbb{P}(C\oplus1)$은 pure dimension $k$이므로 양변의 $k-m$차원 성분은 $q_\ast(c_m(\mathcal{Q})\cap[\mathbb{P}(C\oplus1)])$이다. $m=d$일 때 이는 첫째 결과에 의하여 $X\cdot V$이고, $\mathcal{Q}$의 rank가 $d$이므로 $m>d$이면 $0$이다. 
3. Zero section에 포함되는 $C$의 irreducible component는 $W$의 $k$차원 subvariety이고, $V$가 pure dimension $k$이므로 이는 $V$의 irreducible component이다. 가정에 의하여 이러한 component는 없으므로 [§Cone과 Segre class, ⁋명제 4](/ko/math/intersection_theory/cones_and_segre_classes#prop4){: data-lid="2zjcg" }의 넷째 결과에 의하여 $s(W,V)=\pi_\ast(\sum_{l\geq0}\zeta^l\cap[\mathbb{P}(C)])$이다. 둘째 결과의 증명과 같이 $c(\mathcal{Q}')=c(\pi^\ast g^\ast N)\sum_{l\geq0}\zeta^l$이므로 $\pi_\ast(c(\mathcal{Q}')\cap[\mathbb{P}(C)])=c(g^\ast N)\cap s(W,V)$이다. $\mathbb{P}(C)$는 공집합이거나 pure dimension $k-1$이므로, 양변의 $k-d$차원 성분을 비교하면 된다. 
:::

둘째 결과에서 $s(W,V)$는 $V$에서의 $W$에만 의존하고 $c(g^\ast N)$은 $N$과 $g:W\rightarrow X$에만 의존한다. 따라서 같은 $W\subseteq V$를 주는 서로 다른 $X\hookrightarrow Y$에 대한 intersection product의 차이는 bundle $g^\ast N$에만 있다. Segre class의 계산이 끝나면 $X\cdot V$는 Chern class의 곱셈으로 얻어진다. 

::: 명제 3
위의 상황에서 다음이 성립한다. 

1. $V$의 irreducible component를 $V_1,\ldots,V_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하면 $A_{k-d}(W)$에서 $X\cdot V=\sum_{l=1}^mm_l(X\cdot V_l)$이다. 
2. $U\subseteq V$가 open subset이면 $X\cdot V$의 $W\cap U$로의 restriction은 $X\cdot U$이다. 
3. $W\hookrightarrow V$가 codimension $d'$의 regular embedding이고 그 normal bundle이 $N'$이면 $N'$은 $g^\ast N$의 subbundle이고 $X\cdot V=c_{d-d'}(g^\ast N/N')\cap[W]$이다. 특히 $d'=d$이면 $X\cdot V=[W]$이고, $W=V$이면 $X\cdot V=c_d(g^\ast N)\cap[V]$이다. 
4. $d=1$이면 $X\cdot V$는 effective Cartier divisor $X$가 정의하는 pseudo-divisor에 대하여 $\varphi^\ast X\cdot[V]$와 같다. 
:::
::: 증명
1. [§Cone과 Segre class, ⁋명제 8](/ko/math/intersection_theory/cones_and_segre_classes#prop8){: data-lid="nrgua" }에 의하여 $[C_{W/V}]=\sum_lm_l[C_{W\cap V_l/V_l}]$이고, zero section의 Gysin map은 closed embedding $W\cap V_l\rightarrow W$를 따른 pushforward와 교환한다. ([§사영다발과 벡터다발의 Chow group, ⁋명제 8](/ko/math/intersection_theory/projective_bundles#prop8){: data-lid="x280r" }) 
2. Normal cone과 zero section의 Gysin map은 모두 open subset으로의 restriction과 교환한다. 
3. $X$와 $W$의 ideal sheaf를 각각 $\mathcal{I}$, $\mathcal{I}'$이라 하면, $C_{W/V}=N'$을 $g^\ast N$에 넣는 morphism은 locally free sheaf 사이의 surjection $g^\ast(\mathcal{I}/\mathcal{I}^2)\rightarrow\mathcal{I}'/\mathcal{I}'^2$으로 주어진다. 이 surjection의 kernel은 locally free이므로 dual을 취하면 $N'$은 $g^\ast N$의 subbundle이다. $N'$은 pure dimension $k$이므로 $W$는 pure dimension $k-d'$이고, $s(W,V)=c(N')^{-1}\cap[W]$이다. 따라서 [정리 2](#thm2){: data-lid="wqejt" }와 Whitney formula에 의하여 $X\cdot V$는 $c(g^\ast N)c(N')^{-1}\cap[W]=c(g^\ast N/N')\cap[W]$의 $k-d$차원 성분이다. $W=V$이면 $d'=0$이고 $N'=0$이다. 
4. 양변은 모두 $V$의 component들에 대한 합이므로 $V$가 variety라 해도 된다. $W=V$이면 양변은 모두 $c_1(g^\ast N)\cap[V]$이다. $W\neq V$이면 $W$는 $X$의 local equation의 pullback으로 정의되고, $V$가 variety이므로 이는 non-zerodivisor이다. 즉 $W$는 $V$의 effective Cartier divisor이고 양변은 모두 $[W]$이다. 
:::

셋째 결과의 $g^\ast N/N'$은 $W$의 차원이 기대한 것보다 큰 정도를 재는 bundle이다. 이를 $i^!$의 등식으로 쓴 것이 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 5](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop5){: data-lid="e81zh" }이다. 일반적으로는 $W$의 component마다 차원이 다르고 $W\hookrightarrow V$가 regular embedding도 아니므로, $X\cdot V$를 여러 class의 합으로 나누어 볼 필요가 있다. 

## Canonical decomposition

$X\cdot V$는 cycle $[C_{W/V}]$로부터 얻어지므로, $C_{W/V}$를 irreducible component로 나누면 $X\cdot V$도 나누어진다. 

::: 정의 4
[정의 1](#def1){: data-lid="pl2zu" }의 상황에서 $C=C_{W/V}$의 irreducible component를 $C_1,\ldots,C_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하자. $C_i$의 $W$로의 image인 subvariety $Z_i\subseteq W$들을 $X$와 $V$의 교차의 *distinguished variety*라 부른다. $N_i=g^\ast N\vert_{Z_i}$라 하고 $\alpha_i=0_{N_i}^![C_i]\in A_{k-d}(Z_i)$라 하면, $A_{k-d}(W)$에서의 등식 

$$X\cdot V=\sum_{i=1}^mm_i\alpha_i$$

를 $X\cdot V$의 *canonical decomposition*이라 부른다. 또 subvariety $Z\subseteq W$에 대하여 $\sum_{Z_i=Z}m_i\alpha_i\in A_{k-d}(Z)$를 $Z$의 *기여*라 부른다. 
:::

위의 등식은 zero section의 Gysin map이 closed embedding $Z_i\rightarrow W$를 따른 pushforward와 교환한다는 것으로부터 얻어진다. $Z_i$가 $W$의 subvariety이고 $C_i$가 그 위의 cone이라는 것은 [§Cone과 Segre class, ⁋명제 2](/ko/math/intersection_theory/cones_and_segre_classes#prop2){: data-lid="4sqml" }이다. 서로 다른 $C_i$가 같은 $Z_i$를 가질 수도 있고, $Z_i$가 $Z_j$에 포함될 수도 있다. 

::: 명제 5
[정의 4](#def4){: data-lid="oj47f" }의 상황에서 다음이 성립한다. 

1. $\alpha_i=\{c(N_i)\cap s(C_i)\}_{k-d}$이다. 
2. $k-d\leq\dim Z_i\leq k$이고, $W$의 모든 irreducible component는 distinguished variety이다. 
3. $\dim Z_i=k-d$이면 $C_i=N_i$이고 $\alpha_i=[Z_i]$이다. 
4. $Z$가 $W$의 irreducible component이고 $\dim Z=k-d$이면 $Z$의 기여는 $(e_WV)_Z[Z]$이다. 
5. $W$의 open이고 closed인 subset $S$에 대하여, $S$에 포함되는 distinguished variety들의 기여의 합은 $X\cdot V$의 $S$로의 restriction이다. 이는 $W\cap U=S$인 open subset $U\subseteq V$에 대하여 $X\cdot U$와 같고, 특히 $S\hookrightarrow V$가 codimension $d'$의 regular embedding이면 $c_{d-d'}(g^\ast N\vert_S/N_{S/V})\cap[S]$이다. 
:::
::: 증명
1. $C_i$는 $N_i$의 $k$차원 closed subcone이므로, [정리 2](#thm2){: data-lid="kydbs" }의 첫째와 둘째 결과의 증명을 $C$와 $g^\ast N$ 대신 $C_i$와 $N_i$에 적용하면 된다. 
2. $C_i\subseteq N_i$로부터 $k=\dim C_i\leq\dim Z_i+d$이고, $Z_i$는 zero section을 통해 $C_i$에 포함되므로 $\dim Z_i\leq k$이다. $C\rightarrow W$는 zero section을 가지므로 전사이고 따라서 $W=\bigcup_iZ_i$이다. $W$의 irreducible component $Z$는 유한히 많은 closed subset $Z_i$들 가운데 하나에 포함되고, $Z_i$는 irreducible이므로 $Z=Z_i$이다. 
3. $N_i$는 $k$차원 variety이므로 그 $k$차원 closed subvariety $C_i$는 $N_i$ 전체이고, $\alpha_i=0_{N_i}^!p^\ast[Z_i]=[Z_i]$이다. 
4. 셋째 결과에 의하여 $Z_i=Z$인 $i$는 유일하고 $Z$의 기여는 $m_i[Z]$이다. 한편 [§Cone과 Segre class, ⁋명제 4](/ko/math/intersection_theory/cones_and_segre_classes#prop4){: data-lid="jhzih" }에 의하여 $s(W,V)=\sum_jm_js(C_j)$이다. $Z$는 $W$의 irreducible component이므로 $j\neq i$이면 $Z\not\subseteq Z_j$이고, $s(C_j)$는 $Z_j$ 위의 class이므로 $[Z]$의 계수에 기여하지 않는다. $s(C_i)=c(N_i)^{-1}\cap[Z]$의 $k-d$차원 성분은 $[Z]$이므로 $s(W,V)$에서의 $[Z]$의 계수는 $m_i$이고, 이것이 $(e_WV)_Z$의 정의이다. ([§Cone과 Segre class, ⁋정의 11](/ko/math/intersection_theory/cones_and_segre_classes#def11){: data-lid="t3kyi" }) 
5. 각각의 $Z_i$는 irreducible이므로 $S$에 포함되거나 $S$와 만나지 않는다. 이로부터 첫째 주장을 얻고, 나머지는 [명제 3](#prop3){: data-lid="bqs82" }의 둘째와 셋째 결과이다. 
:::

따라서 $W$가 공집합이거나 pure dimension $k-d$이면 $W$의 component들만이 distinguished variety이고, 

$$X\cdot V=\sum_Z(e_WV)_Z[Z]$$

이다. 여기서 $Z$는 $W$의 irreducible component들을 움직인다. 이 때 $A_{k-d}(W)$는 이들 component를 basis로 갖는 free abelian group이므로 $X\cdot V$는 cycle로서 정해진다. 반면 $\dim Z>k-d$인 distinguished variety의 기여는 $Z$ 위의 class일 뿐이고, 그 degree는 음수일 수도 있다. 가령 $\mathbb{P}^2$의 한 점을 따른 blowup $Y$의 exceptional divisor $X=V=E$에 대하여 $X\cdot V=c_1(\mathcal{O}_E(-1))\cap[E]$의 degree는 $-1$이다. 

$W$의 component가 아닌 subvariety도 distinguished variety가 될 수 있고, 이는 $X$와 $V$의 역할에 따라 달라진다. 

::: 예시 6
$Y=\mathbb{P}^2$의 homogeneous coordinate을 $\x,\y,\z$라 하고 두 곡선 $D=\{\x\y=0\}$과 $L=\{\x=0\}$을 생각하자. $L\subseteq D$이므로 $W=D\cap L=L$이다. $P=[0:0:1]$이라 하자. 

1. $X=D$, $V=L$이면 $W=V$이고 $C_{W/V}$는 zero section $L$이다. 따라서 $L$만이 distinguished variety이고, 그 기여는 $c_1(\mathcal{O}(2)\vert_L)\cap[L]$이며 degree는 $2$이다. 
2. $X=L$, $V=D$라 하자. $\z\neq0$에서 $V$의 coordinate ring은 $A=\mathbb{K}[\x,\y]/(\x\y)$이고 $W$의 ideal은 $I=(\x)$이다. $I^m=\bigoplus_{l\geq m}\mathbb{K}\x^l$이므로 $m\geq1$일 때 $I^m/I^{m+1}$은 $\x^m$의 image를 basis로 갖는 $1$차원 벡터공간이고, $\x$의 $I/I^2$에서의 image를 $T$라 하면 

    $$\bigoplus_{m\geq0}I^m/I^{m+1}\cong\mathbb{K}[\y,T]/(\y T)$$

    이다. 즉 $C_{W/V}$는 $T=0$으로 정의되는 zero section $L$과, $\y=0$으로 정의되는 $P$ 위의 fiber의 합이고, 이들의 중복도는 모두 $1$이다. $P$가 아닌 $L$의 점의 근방에서는 $W=V$이므로 $C_{W/V}$는 zero section이다. 따라서 $L$과 $P$가 distinguished variety이고, 이들의 기여는 각각 $c_1(\mathcal{O}(1)\vert_L)\cap[L]$과 $[P]$이다. 

두 경우 모두 $X\cdot V$의 degree는 $2$이지만, 둘째 경우에는 이것이 $1+1$로 나누어진다. 둘째 경우의 $V$를 $L$과 $L'=\{\y=0\}$으로 나누면 [명제 3](#prop3){: data-lid="lrl1a" }에 의하여 $X\cdot V=L\cdot L+L\cdot L'$이고, $L\cdot L'=[P]$는 위의 $P$의 기여와 같다. 
:::

Component가 아닌 distinguished variety의 기여는 $W$의 모양만 보아서는 예상하기 어려울 수 있다. 다음 예시에서는 embedded point의 기여가 남은 곡선들의 그 점에서의 intersection multiplicity보다 크다. 

::: 예시 7
$\mathbb{P}^2$에서 한 점 $P$를 지나는 smooth conic $D=\{f=0\}$과, $P$에서 만나는 서로 다른 두 직선 $A=\{a=0\}$, $B=\{b=0\}$을 생각하자. 두 cubic $D_1=A+D$와 $D_2=B+D$에 대하여 $X=D_1\times D_2\subseteq Y=\mathbb{P}^2\times\mathbb{P}^2$이라 하고 $V=\mathbb{P}^2$을 diagonal이라 하자. $X\hookrightarrow Y$는 codimension $2$의 regular embedding이고, $W=D_1\cap D_2$의 ideal은 $(af,bf)=f\cdot(a,b)$이므로 $W$는 $D$에 embedded point $P$를 더한 것이다. 또 $g^\ast N=\mathcal{O}(3)\vert_W\oplus\mathcal{O}(3)\vert_W$이다. 

$\mathcal{O}(-D)$는 invertible sheaf이므로 $W$를 따른 $V$의 blowup은 $P$를 따른 blowup $\pi:\widetilde{V}\rightarrow\mathbb{P}^2$와 같다. $P$ 위의 exceptional divisor를 $E$, $D$의 strict transform을 $\widetilde{D}$라 하면 $D$는 $P$에서 smooth이므로 $\pi^\ast D=\widetilde{D}+E$이고, 따라서 

$$\mathbb{P}(C_{W/V})=\pi^\ast D+E=\widetilde{D}+2E$$

이다. $W$는 $V$를 포함하지 않으므로 $C_{W/V}$의 zero section에 포함되는 component는 없고, $C_{W/V}$는 $\widetilde{D}$ 위의 중복도 $1$의 component $C_1$과 $E$ 위의 중복도 $2$의 component $C_2$를 갖는다. 즉 distinguished variety는 $D$와 $P$이다. 

$\dim P=0=k-d$이므로 [명제 5](#prop5){: data-lid="5x9hy" }에 의하여 $P$의 기여는 $2[P]$이다. 한편 $\widetilde{D}\rightarrow D$는 isomorphism이므로 $C_1$은 $g^\ast N\vert_D$의 line subbundle이고, 이는 tautological line bundle의 restriction $\mathcal{O}(-1)\vert_{\widetilde{D}}=\mathcal{O}_{\widetilde{V}}(\widetilde{D}+2E)\vert_{\widetilde{D}}$이다. $\deg(\widetilde{D}\cdot[\widetilde{D}])=4-1=3$이고 $\deg(E\cdot[\widetilde{D}])=1$이므로 그 degree는 $3+2=5$이다. 따라서 [명제 5](#prop5){: data-lid="ig0ix" }에 의하여 $D$의 기여의 degree는 

$$\deg\bigl(c_1(g^\ast N\vert_D/C_1)\cap[D]\bigr)=(6+6)-5=7$$

이다. 두 기여의 합은 $9=3\cdot3$이다. 

$\mathbb{K}=\mathbb{C}$일 때 이 분해는 두 cubic을 움직여 확인할 수 있다. 일반적인 cubic form $u,v$에 대하여 $af+tu=0$과 $bf+tv=0$은 충분히 작은 $t\neq0$에 대하여 서로 다른 $9$개의 점에서 만난다. 이들은 모두 $P$를 지나는 quartic $bu-av=0$ 위에 있으므로, $t\rightarrow0$일 때 그 극한은 이 quartic과 $D$의 교점 $8$개 가운데 하나이다. $P$의 근방에서 $f$의 일차항을 $\ell$이라 하면 두 식의 주요항은 $a\ell=-tu(P)$, $b\ell=-tv(P)$를 준다. 따라서 $a,b$의 비가 $u(P):v(P)$이고 크기가 $\lvert t\rvert^{1/2}$에 비례하는 두 해가 $P$로 수렴하고, 나머지 $7$개는 각각 $P$가 아닌 $7$개의 교점으로 수렴한다. $D$의 component를 제외하고 남는 두 직선 $A,B$는 $P$에서 한 번만 만나지만, $P$의 기여는 $P$를 지나는 $D$ 때문에 $2$가 된다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
