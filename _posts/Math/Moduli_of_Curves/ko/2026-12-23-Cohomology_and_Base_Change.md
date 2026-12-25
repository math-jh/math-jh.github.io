---
title: "Cohomology와 base change"
description: "Proper morphism 위의 flat coherent sheaf에 대하여 Grothendieck complex를 구성하고, 이로부터 semicontinuity와 base change 정리를 증명한다. 이를 곡선의 family에 적용하여 pushforward가 vector bundle이 되는 조건과 pluricanonical embedding을 얻는다."
excerpt: "Fiber의 cohomology를 재는 Grothendieck complex"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/cohomology_and_base_change
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 2

published: false
---

[§곡선의 family](/ko/math/moduli_of_curves/families_of_curves){: data-lid="e7ghi" }에서 우리는 곡선 $C$ 하나를 $H^0(C,\omega_C^{\otimes3})$이 정의하는 projective space에 넣었다. 이를 family $\pi:\mathcal{C}\rightarrow T$에서 하려면 fiber마다 있는 벡터공간 $H^0(\mathcal{C}_t,\omega_{\mathcal{C}_t}^{\otimes3})$들이 $T$ 위의 vector bundle 하나로 모여야 한다. 자연스러운 후보는 pushforward이지만, pushforward의 fiber가 fiber의 cohomology와 같다는 보장은 없다. 이번 글에서는 이 둘을 비교하는 일반적인 결과를 증명하고, 이를 곡선의 family에 적용한다. 

이 글에서 $T$는 locally Noetherian scheme이고, $\varphi:X\rightarrow T$는 proper morphism, $\mathcal{F}$는 $X$ 위의 coherent sheaf이다. 점 $t\in T$에 대하여 $X_t=X\times_T\Spec\kappa(t)$이고 $\mathcal{F}_t$는 $\mathcal{F}$의 $X_t$로의 pullback이며, $h^i(\mathcal{F}_t)=\dim_{\kappa(t)}H^i(X_t,\mathcal{F}_t)$로 적는다. 임의의 morphism $u:T'\rightarrow T$에 대한 cartesian diagram 

{% diagram Math/Moduli_of_Curves/Cohomology_and_Base_Change-1.svg width="7.13em" alt="base change of a proper morphism" %}

에서 $\mathcal{F}_{T'}=u'^\ast\mathcal{F}$라 하자. $X$의 open subset 위의 section을 $u'$으로 pullback하는 것으로부터 *base change map* 

$$\beta^i_u:u^\ast R^i\varphi_\ast\mathcal{F}\rightarrow R^i\varphi'_\ast\mathcal{F}_{T'}$$

을 얻으며, $u$가 $\Spec\kappa(t)\rightarrow T$인 경우 이를 $\beta^i_t:R^i\varphi_\ast\mathcal{F}\otimes\kappa(t)\rightarrow H^i(X_t,\mathcal{F}_t)$로 적는다. 모든 $u$에 대하여 $\beta^i_u$가 isomorphism일 때 $R^i\varphi_\ast\mathcal{F}$가 *base change와 교환된다*고 한다. 

## Coherence

우선 필요한 유한성을 확인한다. [\[스킴\] §스킴의 층 코호몰로지, ⁋정리 9](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm9){: data-lid="16use" }는 field 위의 projective scheme에 대한 것이므로, 이를 Noetherian base 위의 proper morphism으로 확장해야 한다. $T=\Spec A$가 affine이면 $X$는 separated이고 유한개의 affine open subset들로 덮이므로, $H^i(X,\mathcal{F})$는 이 cover의 Čech complex로 계산된다. ([\[스킴\] §스킴의 층 코호몰로지, ⁋따름정리 5](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#cor5){: data-lid="wq738" }) $A$의 localization은 flat이므로 이 complex의 cohomology와 교환되고, 따라서 $R^i\varphi_\ast\mathcal{F}$는 $A$-module $H^i(X,\mathcal{F})$에 대응되는 quasi-coherent sheaf이다. 

::: 정리 1 (Grothendieck)
$\varphi:X\rightarrow T$가 proper이고 $\mathcal{F}$가 coherent이면, 모든 $i$에 대하여 $R^i\varphi_\ast\mathcal{F}$는 coherent이다. 
:::
::: 증명
주장은 $T$에 대하여 local하므로 $T=\Spec A$이고 $A$가 Noetherian ring이라 하자. 

먼저 $X$가 $\mathbb{P}^N_A$의 closed subscheme인 경우를 생각하자. $\mathcal{F}$를 $\mathbb{P}^N_A$로의 pushforward로 바꾸어 $X=\mathbb{P}^N_A$라 해도 된다. $i>N$이면 $H^i(\mathbb{P}^N_A,\mathcal{F})=0$이다. $\mathcal{O}(1)$을 충분히 많이 곱하면 $\mathcal{F}$가 globally generated가 된다는 [\[스킴\] §스킴의 층 코호몰로지, ⁋보조정리 8](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#lem8){: data-lid="kds1w" }의 증명은 계수가 field라는 것을 쓰지 않으므로, 어떤 $d$에 대하여 coherent sheaf들의 exact sequence

$$0\rightarrow\mathcal{K}\rightarrow\mathcal{O}(-d)^{\oplus r}\rightarrow\mathcal{F}\rightarrow0$$

이 존재한다. $H^i(\mathbb{P}^N_A,\mathcal{O}(-d))$는 finitely generated $A$-module이므로 ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 7](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm7){: data-lid="80nm4" }), long exact sequence와 $i$에 대한 내림차순 귀납법에 의하여 모든 $H^i(\mathbb{P}^N_A,\mathcal{F})$는 finitely generated이다. 같은 sequence에 $\mathcal{O}(n)$을 곱하고 같은 귀납법을 쓰면, $n$이 충분히 크면 모든 $i>0$에 대하여 $H^i(\mathbb{P}^N_A,\mathcal{F}(n))=0$이라는 것도 얻는다. 

일반적인 경우를 위하여, 모든 $R^i\varphi_\ast\mathcal{F}$가 coherent인 $X$ 위의 coherent sheaf $\mathcal{F}$들의 모임을 $\mathfrak{K}$라 하자. Long exact sequence에 의하여, coherent sheaf들의 short exact sequence에서 두 항이 $\mathfrak{K}$에 속하면 나머지 하나도 $\mathfrak{K}$에 속한다. $X$의 closed subset에 대한 Noetherian induction에 의하여, closed subset $Z\subseteq X$에 대하여 support가 $Z$의 proper closed subset에 포함되는 coherent sheaf들이 모두 $\mathfrak{K}$에 속한다고 가정하고, support가 $Z$에 포함되는 $\mathcal{F}$가 $\mathfrak{K}$에 속함을 보이면 된다. $Z$에 reduced scheme structure를 주고 그 ideal sheaf를 $\mathcal{I}$라 하면, $\mathcal{I}^n\mathcal{F}=0$인 $n$이 존재하므로 filtration $\mathcal{I}^k\mathcal{F}$와 이 성질에 의하여 $\mathcal{F}$가 $\mathcal{O}_Z$-module이라 해도 된다. 

$Z$가 공집합이 아닌 closed subset들의 합집합 $Z_1\cup Z_2$이고 $Z_1,Z_2\neq Z$라면, $\mathcal{F}\rightarrow\mathcal{F}\vert_{Z_1}\oplus\mathcal{F}\vert_{Z_2}$의 target은 $\mathfrak{K}$에 속하고 kernel과 cokernel의 support는 $Z_1\cap Z_2$에 포함되므로 $\mathcal{F}\in\mathfrak{K}$이다. 이제 $Z$가 integral이라 하자. Chow의 보조정리에 의하여 integral scheme $Z'$과 surjective morphism $\psi:Z'\rightarrow Z$, 그리고 $T$ 위의 closed embedding $j:Z'\rightarrow\mathbb{P}^N_T$가 존재하여, $\psi$는 $Z$의 어떤 nonempty open subset 위에서 isomorphism이다. $\mathbb{P}^N_T\times_TZ\rightarrow\mathbb{P}^N_T$가 separated이므로 $(j,\psi):Z'\rightarrow\mathbb{P}^N_Z$ 또한 closed embedding이다. $\mathcal{L}=j^\ast\mathcal{O}(1)$이라 하고 앞의 결과를 $Z$의 유한개의 affine open subset들 위에서 $\psi$에 적용하면, 충분히 큰 $n$에 대하여 $\mathcal{G}=\psi_\ast\mathcal{L}^{\otimes n}$은 coherent이고 $q>0$에 대하여 $R^q\psi_\ast\mathcal{L}^{\otimes n}=0$이다. 따라서

$$R^i\varphi_\ast\mathcal{G}\cong R^i(\varphi\circ\psi)_\ast\mathcal{L}^{\otimes n}$$

이고, $Z'$이 $\mathbb{P}^N_T$의 closed subscheme이므로 우변은 coherent이다. 즉 $\mathcal{G}\in\mathfrak{K}$이고, $\mathcal{G}$의 $Z$의 generic point에서의 rank는 $1$이다. 

$\mathcal{F}$의 generic rank를 $r$이라 하면, $Z$의 nonempty open subset $W$와 isomorphism $\mathcal{G}^{\oplus r}\vert_W\cong\mathcal{F}\vert_W$가 존재한다. $\mathcal{H}$를 $\mathcal{G}^{\oplus r}\oplus\mathcal{F}$의 local section들 가운데 $W$로의 restriction이 이 isomorphism의 graph에 속하는 것들의 sheaf라 하면, $\mathcal{H}$는 coherent이고 두 projection $\mathcal{H}\rightarrow\mathcal{G}^{\oplus r}$과 $\mathcal{H}\rightarrow\mathcal{F}$는 $W$ 위에서 isomorphism이다. 이들의 kernel과 cokernel은 support가 $Z\setminus W$에 포함되어 $\mathfrak{K}$에 속하므로, 같은 성질을 반복하여 적용하면 $\mathcal{G}^{\oplus r}\in\mathfrak{K}$에서 $\mathcal{H}\in\mathfrak{K}$를, 다시 $\mathcal{F}\in\mathfrak{K}$를 얻는다. 
:::

## Grothendieck complex

이제 $\mathcal{F}$가 $T$ 위에서 flat이라 하자. $T=\Spec A$일 때, $X$의 유한한 affine open cover에 대한 $\mathcal{F}$의 Čech complex $C^\bullet$의 항들은 flat $A$-module이고, 임의의 $A$-algebra $B$에 대하여 $C^\bullet\otimes_AB$는 $X_B=X\times_T\Spec B$ 위의 $\mathcal{F}_B$의 Čech complex이다. 따라서

$$H^i(X_B,\mathcal{F}_B)\cong H^i(C^\bullet\otimes_AB)$$

이다. 즉 $C^\bullet$ 하나가 모든 base change의 cohomology를 계산한다. 문제는 $C^\bullet$의 항들이 finitely generated가 아니라는 것인데, 다음 보조정리에 의하여 이를 유한한 complex로 바꿀 수 있다. 

::: 보조정리 2
$A$가 Noetherian ring이고, $C^\bullet$이 flat $A$-module들의 complex로서 $0\leq i\leq n$ 바깥에서 $C^i=0$이고 모든 $H^i(C^\bullet)$이 finitely generated라 하자. 그럼 $0\leq i\leq n$ 바깥에서 $K^i=0$인 finitely generated projective $A$-module들의 complex $K^\bullet$과 morphism $K^\bullet\rightarrow C^\bullet$이 존재하여, 모든 $A$-module $M$에 대하여 $K^\bullet\otimes_AM\rightarrow C^\bullet\otimes_AM$은 quasi-isomorphism이다. 
:::
::: 증명
$i>n$에서 $K^i=0$으로 두고, $K^i$와 $\theta^i:K^i\rightarrow C^i$를 $i$에 대한 내림차순 귀납법으로 정의한다. $i>m$에서 finitely generated free module $K^i$들이 정의되어, $\theta$가 $i>m+1$에서 $H^i$ 사이의 isomorphism을 유도하고 $\ker(d_K^{m+1})\rightarrow H^{m+1}(C^\bullet)$이 전사라 하자. 이 전사의 kernel을 $N\subseteq K^{m+1}$이라 하면, $A$가 Noetherian이므로 $N$은 finitely generated이다. Finitely generated free module $K'$과 $K''$, 그리고 전사 $K'\rightarrow N$과 $K''\rightarrow H^m(C^\bullet)$을 택하고, $K^m=K'\oplus K''$이라 하자. $d_K^m$은 $K'$에서 $K'\rightarrow N\subseteq K^{m+1}$이고 $K''$에서 $0$이다. $\theta^{m+1}(N)$은 $C^{m+1}$의 coboundary들에 포함되므로 $\theta^m\vert_{K'}$을 $d_C^m\circ\theta^m=\theta^{m+1}\circ d_K^m$이도록 정할 수 있고, $\theta^m\vert_{K''}$은 $K''\rightarrow H^m(C^\bullet)$의 $\ker(d_C^m)$으로의 lift로 정한다. 그럼 $H^{m+1}$은 isomorphism이 되고 $\ker(d_K^m)\rightarrow H^m(C^\bullet)$은 전사이다. 

이 과정을 $m=0$까지 계속한 뒤, $K^0$을 $K^0/(\ker d_K^0\cap\ker\theta^0)$으로 바꾼다. 이는 $d_K^0$의 image를 바꾸지 않으므로 $H^1$에 영향을 주지 않고, 이제 $\ker d_K^0\rightarrow H^0(C^\bullet)=\ker d_C^0$은 전사이면서 단사이다. 따라서 $\theta$는 quasi-isomorphism이다. $\theta$의 mapping cone은 exact sequence

$$0\rightarrow K^0\rightarrow K^1\oplus C^0\rightarrow K^2\oplus C^1\rightarrow\cdots\rightarrow C^n\rightarrow0$$

이고, $K^0$을 제외한 모든 항이 flat이다. 전사인 flat module들 사이의 map의 kernel은 flat이므로 오른쪽부터 차례로 kernel을 취하면 $K^0$ 또한 flat이고, Noetherian ring 위의 finitely generated flat module이므로 projective이다. 또 이 sequence는 flat module들로 이루어진 bounded exact complex이므로 $M$을 tensor하여도 exact이고, 이는 $K^\bullet\otimes_AM\rightarrow C^\bullet\otimes_AM$이 quasi-isomorphism이라는 것과 같다. 
:::

[정리 1](#thm1){: data-lid="rivlz" }에 의하여 Čech complex는 이 보조정리의 가정을 만족하므로 다음을 얻는다. 

::: 정리 3
$T=\Spec A$가 Noetherian affine scheme이고, $\varphi:X\rightarrow T$가 proper, $\mathcal{F}$가 $T$ 위에서 flat인 $X$ 위의 coherent sheaf라 하자. 그럼 $i\geq0$에 놓인 finitely generated projective $A$-module들의 bounded complex $K^\bullet$이 존재하여, 임의의 $A$-algebra $B$에 대하여 $B$에 대하여 functorial한 isomorphism

$$H^i(X_B,\mathcal{F}_B)\cong H^i(K^\bullet\otimes_AB)$$

이 성립한다. 
:::

$K^\bullet$을 $\mathcal{F}$의 *Grothendieck complex*라 부른다. 이 isomorphism 아래에서 base change map $\beta^i$는 자연스러운 map $H^i(K^\bullet)\otimes_AB\rightarrow H^i(K^\bullet\otimes_AB)$이다. 특히 $B$가 flat이면 이는 isomorphism이고, 이 경우에는 Čech complex $C^\bullet$에 대하여도 $H^i(C^\bullet)\otimes_AB\cong H^i(C^\bullet\otimes_AB)$이므로 $\mathcal{F}$가 $T$ 위에서 flat일 필요도 없다. 즉 임의의 coherent sheaf $\mathcal{F}$에 대하여 $R^i\varphi_\ast\mathcal{F}$는 flat base change와 교환된다. 또 field extension $\kappa(t)\subseteq\mathbb{L}$에 대하여 $h^i(\mathcal{F}_t)$는 $X_t$를 $\mathbb{L}$로 base change하여 계산해도 같다. 

## Semicontinuity

Grothendieck complex를 얻고 나면 fiber의 cohomology는 행렬의 rank를 세는 문제가 된다. $t$의 작은 neighborhood에서 $K^i$를 rank $k_i$의 free module로 잡으면 $d^i:K^i\rightarrow K^{i+1}$은 함수들을 성분으로 갖는 행렬이고, $d^i\otimes\kappa(t)$의 rank를 $\rho_i(t)$라 하면

$$h^i(\mathcal{F}_t)=k_i-\rho_i(t)-\rho_{i-1}(t)\tag{$1$}$$

이다. $\rho_i(t)\geq r$은 $d^i$의 $r\times r$ minor 가운데 $t$에서 $0$이 아닌 것이 있다는 것이므로 open condition이다. 

::: 정리 4 (Semicontinuity)
$\varphi:X\rightarrow T$가 proper이고 $\mathcal{F}$가 $T$ 위에서 flat인 coherent sheaf라 하자. 

1. 모든 $i$에 대하여 $t\mapsto h^i(\mathcal{F}_t)$는 $T$ 위의 upper semicontinuous function이다. 
2. $t\mapsto\rchi(\mathcal{F}_t)=\sum_i(-1)^ih^i(\mathcal{F}_t)$는 locally constant이다. 
:::
::: 증명
첫째 주장은 $\rho_i$와 $\rho_{i-1}$이 lower semicontinuous이므로 식 ($1$)에서 나온다. 식 ($1$)의 교대합을 취하면 $\rho_i$들이 모두 상쇄되어 $\rchi(\mathcal{F}_t)=\sum_i(-1)^ik_i$이다. 
:::

$h^i(\mathcal{F}_t)$가 특별한 점에서 뛰어오르는 것은 드문 일이 아니며, 이 때 $R^i\varphi_\ast\mathcal{F}$의 fiber는 $H^i(X_t,\mathcal{F}_t)$와 달라진다. 

::: 예시 5
타원곡선 $(E,0)$에 대하여 $T=E$, $\varphi=\pr_2:E\times E\rightarrow E$라 하고, diagonal $\Delta$에 대하여 $\mathcal{F}=\mathcal{O}(\Delta-\{0\}\times E)$라 하자. $\mathcal{F}_t=\mathcal{O}_E(t-0)$은 degree $0$의 line bundle이고, 이것이 trivial한 것은 $t=0$일 때뿐이다. 따라서

$$h^0(\mathcal{F}_t)=h^1(\mathcal{F}_t)=\begin{cases}1&t=0\\0&t\neq0\end{cases}$$

이다. $\varphi_\ast\mathcal{F}$는 torsion-free이고 generic rank가 $0$이므로 $0$이다. $R^1\varphi_\ast\mathcal{F}$를 계산하기 위하여 exact sequence

$$0\rightarrow\mathcal{O}(-\{0\}\times E)\rightarrow\mathcal{F}\rightarrow\mathcal{F}\vert_\Delta\rightarrow0$$

을 생각하자. $\Delta\cong E$로 보면 $\mathcal{O}(\Delta)\vert_\Delta\cong\mathcal{T}_E\cong\mathcal{O}_E$이고 $\{0\}\times E$는 $\Delta$와 $(0,0)$에서 transverse하게 만나므로 $\mathcal{F}\vert_\Delta\cong\mathcal{O}_E(-0)$이다. 또 $h^0(E,\mathcal{O}_E(-0))=0$이고 $h^1(E,\mathcal{O}_E(-0))=1$이므로, 이를 pushforward하면 exact sequence

$$0\rightarrow\varphi_\ast\mathcal{F}\rightarrow\mathcal{O}_E(-0)\rightarrow\mathcal{O}_E\rightarrow R^1\varphi_\ast\mathcal{F}\rightarrow0$$

을 얻는다. $\varphi_\ast\mathcal{F}=0$이므로 가운데 map은 degree $1$의 effective divisor의 inclusion이고, $R^1\varphi_\ast\mathcal{F}$는 길이 $1$의 skyscraper sheaf이다. 그 support는 $h^1(\mathcal{F}_t)\neq0$인 점이므로 $R^1\varphi_\ast\mathcal{F}\cong\kappa(0)$이다. 

즉 $0$의 근방에서 $\mathcal{F}$의 Grothendieck complex는 $0$에서의 uniformizer $\tau$에 대한

$$\mathcal{O}_E\overset{\tau}{\rightarrow}\mathcal{O}_E$$

로 택할 수 있다. 이는 단사이므로 $H^0$은 $0$이지만, $\kappa(0)$을 tensor하면 $0$ map이 되어 $H^0$과 $H^1$이 모두 $1$차원이 된다. $\beta^0_0:0\rightarrow H^0(E,\mathcal{O}_E)$는 전사가 아니고, $\beta^1_0$은 isomorphism이다. 
:::

## Base change 정리

위의 예시에서 $\beta^0_0$이 전사가 되지 못한 것은 $\kappa(0)$ 위에서의 cocycle이 $A$ 위의 cocycle로 lift되지 않았기 때문이고, 이는 $\coker(\tau)$가 free가 아니라는 것과 같은 현상이다. 이를 일반적으로 적으면 다음과 같다. 

::: 보조정리 6
$(A,\mathfrak{m},\kappa)$가 Noetherian local ring이고 $K^\bullet$이 finitely generated free $A$-module들의 complex라 하자. 다음이 동치이다. 

1. $\beta:H^i(K^\bullet)\otimes\kappa\rightarrow H^i(K^\bullet\otimes\kappa)$가 전사이다. 
2. $\coker(d^i:K^i\rightarrow K^{i+1})$은 free $A$-module이다. 

이 때 $\im d^i$와 $\ker d^i$는 각각 $K^{i+1}$과 $K^i$의 direct summand이고, 모든 $A$-module $M$에 대하여 $H^i(K^\bullet)\otimes M\rightarrow H^i(K^\bullet\otimes M)$은 isomorphism이다. 
:::
::: 증명
$\coker d^i$가 free라 하자. 그럼 $K^{i+1}\rightarrow\coker d^i$가 split되므로 $\im d^i$는 $K^{i+1}$의 direct summand이고, 따라서 free이다. 그럼 $K^i\rightarrow\im d^i$도 split되어 $\ker d^i$는 $K^i$의 direct summand이고, 임의의 $A$-module $M$에 대하여 $\ker(d^i\otimes M)=\ker(d^i)\otimes M$이다. $H^i(K^\bullet)=\coker(K^{i-1}\rightarrow\ker d^i)$이고 tensor product는 right exact이므로 

$$H^i(K^\bullet)\otimes M\cong\coker\bigl(K^{i-1}\otimes M\rightarrow\ker(d^i)\otimes M\bigr)=H^i(K^\bullet\otimes M)$$

이다. 이로써 둘째 조건에서 첫째 조건과 마지막 주장들이 나온다. 

거꾸로 $\beta$가 전사라 하자. $\im(d^{i-1}\otimes\kappa)$는 $\im d^{i-1}\subseteq\ker d^i$의 image이므로, $\ker d^i\rightarrow\ker(d^i\otimes\kappa)$ 또한 전사이다. $\ker d^i$의 원소 $z_1,\ldots,z_a$를 이들의 image가 $\ker(d^i\otimes\kappa)$의 basis가 되도록 택하고, $y_1,\ldots,y_b\in K^i$를 $z_j$와 $y_j$들의 image가 $K^i\otimes\kappa$의 basis가 되도록 택하자. 그럼 Nakayama lemma에 의하여 $z_j$와 $y_j$들은 $K^i$의 basis이다. $d^i(y_1),\ldots,d^i(y_b)$의 $K^{i+1}\otimes\kappa$에서의 image는 linearly independent이므로, 이들은 $K^{i+1}$의 basis의 일부이다. 그런데 $d^i(z_j)=0$이므로 $\im d^i$는 $d^i(y_1),\ldots,d^i(y_b)$로 생성되고, 따라서 $\coker d^i$는 free이다. 
:::

::: 정리 7 (Cohomology and base change)
$T$가 locally Noetherian scheme이고, $\varphi:X\rightarrow T$가 proper, $\mathcal{F}$가 $T$ 위에서 flat인 $X$ 위의 coherent sheaf라 하자. 점 $t\in T$와 정수 $i$에 대하여 $\beta^i_t$가 전사라 하면 다음이 성립한다. 

1. $t$의 open neighborhood $U$가 존재하여, 모든 morphism $u:T'\rightarrow U$에 대하여 $\beta^i_u$는 isomorphism이다. 특히 모든 $t'\in U$에 대하여 $\beta^i_{t'}$은 isomorphism이다. 
2. $\beta^{i-1}_t$가 전사인 것은 $R^i\varphi_\ast\mathcal{F}$가 $t$의 어떤 neighborhood에서 locally free인 것과 동치이다. 
:::
::: 증명
$T=\Spec A$이고 Grothendieck complex $K^\bullet$이 free module들로 이루어졌다고 해도 된다. [보조정리 6](#lem6){: data-lid="vuiax" }을 $\mathcal{O}_{T,t}$ 위에서 적용하면 $\coker d^i$는 $t$에서 free이고, $\coker d^i$는 finitely generated이므로 $t$의 affine open neighborhood $U$에서 locally free이다. 그럼 $U$ 위에서 $\im d^i$와 $\ker d^i$는 locally free이고 $K^{i+1}$과 $K^i$의 direct summand이므로, [보조정리 6](#lem6){: data-lid="9lgmz" }의 증명의 첫째 문단을 $U$ 위의 임의의 algebra $M=B$에 적용하여 첫째 주장을 얻는다. 

둘째 주장을 보이자. $U$ 위에서 exact sequence

$$0\rightarrow H^i(K^\bullet)\rightarrow\coker d^{i-1}\rightarrow\im d^i\rightarrow0$$

을 생각하면, $\im d^i$가 locally free이므로 이는 $U$의 affine open subset들 위에서 split된다. 따라서 $H^i(K^\bullet)$이 $t$에서 free인 것은 $\coker d^{i-1}$이 $t$에서 free인 것과 같고, [보조정리 6](#lem6){: data-lid="nr3in" }에 의하여 이는 $\beta^{i-1}_t$가 전사인 것과 같다. 
:::

$i<0$이면 두 cohomology가 모두 $0$이므로 $\beta^i_t$는 언제나 전사이다. 특히 $\beta^0_t$가 전사이면 $\varphi_\ast\mathcal{F}$는 $t$ 근방에서 locally free이고 base change와 교환된다. $\beta^i_t$의 전사성을 확인하는 가장 흔한 방법은 다음과 같이 degree가 하나 높은 cohomology가 소멸하는 것을 보는 것이다. 

::: 따름정리 8
[정리 7](#thm7){: data-lid="hvhun" }의 상황에서 다음이 성립한다. 

1. $H^{i+1}(X_t,\mathcal{F}_t)=0$이면, $t$의 open neighborhood $U$ 위에서 $R^{i+1}\varphi_\ast\mathcal{F}=0$이고 $R^i\varphi_\ast\mathcal{F}$는 base change와 교환된다. 
2. 모든 $t\in T$와 모든 $i>0$에 대하여 $H^i(X_t,\mathcal{F}_t)=0$이면, 모든 $i>0$에 대하여 $R^i\varphi_\ast\mathcal{F}=0$이고 $\varphi_\ast\mathcal{F}$는 rank $h^0(\mathcal{F}_t)=\rchi(\mathcal{F}_t)$의 locally free sheaf이며 base change와 교환된다. 
:::
::: 증명
첫째 주장의 가정에서 $\beta^{i+1}_t$는 target이 $0$이므로 전사이고, [정리 7](#thm7){: data-lid="javba" }에 의하여 isomorphism이다. 즉 $R^{i+1}\varphi_\ast\mathcal{F}\otimes\kappa(t)=0$이므로 [정리 1](#thm1){: data-lid="uaced" }과 Nakayama lemma에 의하여 $R^{i+1}\varphi_\ast\mathcal{F}$는 $t$의 neighborhood에서 $0$이고, 특히 locally free이다. 다시 [정리 7](#thm7){: data-lid="4xd62" }의 둘째 주장에 의하여 $\beta^i_t$는 전사이고, 첫째 주장에 의하여 $R^i\varphi_\ast\mathcal{F}$는 $t$ 근방에서 base change와 교환된다. 둘째 주장은 첫째 주장을 모든 $i\geq0$에 적용하고, $i=0$에 대하여 $\beta^0_t$와 $\beta^{-1}_t$가 전사임을 쓴 것이다. 
:::

$T$가 reduced이면 cohomology의 차원이 일정하다는 것만으로 충분하다. 

::: 따름정리 9 (Grauert)
[정리 7](#thm7){: data-lid="wxiuq" }의 상황에서 $T$가 reduced이고, 어떤 $i$에 대하여 $t\mapsto h^i(\mathcal{F}_t)$가 locally constant라 하자. 그럼 $R^i\varphi_\ast\mathcal{F}$는 rank $h^i(\mathcal{F}_t)$의 locally free sheaf이고, $R^i\varphi_\ast\mathcal{F}$와 $R^{i-1}\varphi_\ast\mathcal{F}$는 모두 base change와 교환된다. 
:::
::: 증명
식 ($1$)에 의하여 $\rho_i+\rho_{i-1}$은 locally constant이다. $\rho_i$와 $\rho_{i-1}$이 모두 lower semicontinuous이므로 이들은 각각 locally constant이고, 따라서 $N=\coker d^i$와 $N=\coker d^{i-1}$ 모두에 대하여 $\dim_{\kappa(t)}N\otimes\kappa(t)$는 locally constant이다. 이로부터 $N$이 locally free임을 보이자. $t$에서 $N$의 minimal generator $e_1,\ldots,e_r$을 택하면 이들은 $t$의 어떤 neighborhood에서 $N$을 생성하고, 이 neighborhood의 모든 점 $t'$에서 $\dim N\otimes\kappa(t')=r$이므로 $N\otimes\kappa(t')$의 basis이다. 따라서 relation $\sum_ja_je_j=0$이 있다면 모든 $a_j$는 이 neighborhood의 모든 점에서 $0$이고, $T$가 reduced이므로 $a_j=0$이다. 

이제 [보조정리 6](#lem6){: data-lid="cxuw6" }에 의하여 모든 $t$에 대하여 $\beta^i_t$와 $\beta^{i-1}_t$는 전사이고, [정리 7](#thm7){: data-lid="j7dib" }에서 주장을 얻는다. 
:::

$T$가 reduced라는 가정은 뺄 수 없다. 

::: 예시 10
$T=\Spec\mathbb{K}[\epsilon]$이라 하고, 타원곡선 $E$의 affine open cover $\{U_1,U_2\}$와 $H^1(E,\mathcal{O}_E)\cong\mathbb{K}$의 $0$이 아닌 class를 나타내는 $\eta\in\mathcal{O}_E(U_1\cap U_2)$를 택하자. $E[\epsilon]=E\times T$ 위의 line bundle $\mathcal{L}$을 $U_1$과 $U_2$ 위의 trivial line bundle들을 $1+\epsilon\eta$로 붙여 정의하면, $T$의 유일한 점 위에서 $\mathcal{L}_t=\mathcal{O}_E$이므로 $h^0(\mathcal{L}_t)=h^1(\mathcal{L}_t)=1$이다. $\mathcal{L}$의 global section은 $U_1\cap U_2$에서 

$$a_1+\epsilon b_1=(1+\epsilon\eta)(a_2+\epsilon b_2)$$

를 만족하는 $a_i,b_i\in\mathcal{O}_E(U_i)$이다. 이는 $a_1=a_2$가 상수 $a$이고 $b_1-b_2=a\eta$라는 것인데, $\eta$가 coboundary가 아니므로 $a=0$이고 $b_1=b_2$는 상수이다. 따라서 $H^0(E[\epsilon],\mathcal{L})=\epsilon\mathbb{K}$이고, 이는 $\mathbb{K}[\epsilon]$-module로서 free가 아니며 $\beta^0_t$는 $0$ map이다. 이 경우의 Grothendieck complex는 $\mathbb{K}[\epsilon]\overset{\epsilon}{\rightarrow}\mathbb{K}[\epsilon]$이다. 
:::

이 예시는 [예시 5](#ex5){: data-lid="8obgp" }의 family를 $T=E$의 원점의 first-order neighborhood로 제한한 것이기도 하다. 실제로 uniformizer $\tau$를 적당히 잡아 $\mathcal{O}_{E,0}/\tau^2\cong\mathbb{K}[\epsilon]$으로 보면 두 line bundle은 isomorphic하고, 두 complex가 일치한다. 

## 곡선의 family

이제 위의 결과들을 곡선의 family에 적용한다. Fiber가 $1$차원이면 $H^i$는 $i\geq2$에서 소멸하므로 $R^1$은 항상 base change와 교환되고, 남는 것은 $\pi_\ast$이다. 다음 명제는 singular한 곡선의 family에도 쓸 것이므로 smoothness를 가정하지 않고 적는다. 

::: 명제 11
$\pi:\mathcal{C}\rightarrow T$가 flat proper morphism이고, 그 모든 geometric fiber가 connected reduced이고 pure dimension $1$이라 하자. 

1. $T$ 위에서 flat인 $\mathcal{C}$ 위의 임의의 coherent sheaf $\mathcal{F}$에 대하여, $i\geq2$이면 $R^i\pi_\ast\mathcal{F}=0$이고 $R^1\pi_\ast\mathcal{F}$는 base change와 교환된다. 
2. $\mathcal{O}_T\rightarrow\pi_\ast\mathcal{O}_\mathcal{C}$는 isomorphism이고, 이는 임의의 base change 뒤에도 성립한다. 
3. $R^1\pi_\ast\mathcal{O}_\mathcal{C}$는 locally free이고 base change와 교환된다. 특히 $t\mapsto h^1(\mathcal{C}_t,\mathcal{O}_{\mathcal{C}_t})$는 locally constant이다. 
:::
::: 증명
$\mathcal{C}_t$는 $1$차원 proper scheme이므로 $i\geq2$에 대하여 $H^i(\mathcal{C}_t,\mathcal{F}_t)=0$이다. 따라서 첫째 주장은 [따름정리 8](#cor8){: data-lid="wg306" }에서 나온다. 

둘째 주장을 보이자. $\mathcal{C}_{\bar{t}}$는 algebraically closed field 위의 connected reduced proper scheme이므로 그 global function은 상수뿐이고, 따라서 $\kappa(t)\rightarrow H^0(\mathcal{C}_t,\mathcal{O}_{\mathcal{C}_t})$는 $\overline{\kappa(t)}$를 tensor하면 isomorphism이 되므로 isomorphism이다. $\beta^0_t$는 $1$을 $1$로 보내므로 전사이고, [정리 7](#thm7){: data-lid="irzd3" }에 의하여 $\pi_\ast\mathcal{O}_\mathcal{C}$는 rank $1$의 locally free sheaf이며 $\beta^0_t$는 isomorphism이다. $\mathcal{O}_T\rightarrow\pi_\ast\mathcal{O}_\mathcal{C}$는 두 line bundle 사이의 morphism으로서 모든 점 $t$에서 fiber 사이의 isomorphism을 유도하므로 isomorphism이다. 가정이 base change에 대하여 유지되므로 임의의 base change 뒤에도 같다. 

$\beta^1_t$와 $\beta^0_t$가 모두 전사이므로 셋째 주장은 [정리 7](#thm7){: data-lid="clnaw" }의 둘째 주장이다. 
:::

이하에서는 fiber에서 확인한 성질을 family 전체로 올리는 다음의 두 가지 사실이 필요하다. 

::: 보조정리 12
$X$와 $Y$를 $T$ 위의 finite type scheme이라 하자. 

1. $\psi:X\rightarrow Y$가 $T$-morphism이고 $Y$가 $T$ 위에서 flat이라 하자. $X$ 위의 coherent sheaf $\mathcal{F}$가 $T$ 위에서 flat이고 모든 $t\in T$에 대하여 $\mathcal{F}_t$가 $Y_t$ 위에서 flat이면, $\mathcal{F}$는 $Y$ 위에서 flat이다. 특히 $X$가 $T$ 위에서 flat이고 $\mathcal{F}$가 $T$ 위에서 flat이며 모든 $\mathcal{F}_t$가 rank $r$의 locally free sheaf이면, $\mathcal{F}$는 rank $r$의 locally free sheaf이다. 
2. $X$와 $Y$가 $T$ 위에서 proper이고 $\psi:X\rightarrow Y$가 $T$-morphism이라 하자. 모든 $t\in T$에 대하여 $\psi_t:X_t\rightarrow Y_t$가 closed embedding이면 $\psi$는 closed embedding이다. 만일 추가로 $X$가 $T$ 위에서 flat이고 모든 $\psi_t$가 isomorphism이면 $\psi$는 isomorphism이다. 
:::
::: 증명
1. $x\in X$의 $Y$와 $T$에서의 image를 $y,t$라 하고, 이들의 local ring을 $E=\mathcal{O}_{X,x}$, $B=\mathcal{O}_{Y,y}$, $A=\mathcal{O}_{T,t}$, $M=\mathcal{F}_x$라 하자. [\[가환대수학\] §평탄성과 국소화, ⁋정리 1](/ko/math/commutative_algebra/local_criterion_for_flatness#thm1){: data-lid="j9smp" }에 의하여 $\Tor_1^B(\kappa(y),M)=0$을 보이면 충분하다. $F_\bullet\rightarrow M$을 $B$-module로서의 free resolution이라 하자. $F_\bullet$과 $M$은 모두 $A$ 위에서 flat이므로 $F_\bullet\otimes_A\kappa(t)$는 $B\otimes_A\kappa(t)$ 위에서의 $M\otimes_A\kappa(t)$의 free resolution이고, 따라서
    
    $$\Tor_1^B(\kappa(y),M)\cong\Tor_1^{B\otimes_A\kappa(t)}\bigl(\kappa(y),M\otimes_A\kappa(t)\bigr)$$
    
    이다. 가정에 의하여 우변은 $0$이다. 마지막 주장은 $X=Y$인 경우로, 이 때 $\mathcal{F}$는 coherent flat sheaf이므로 locally free이고 그 rank는 fiber에서 읽을 수 있다. 
2. $\psi$는 proper이고, $y\in Y_t$ 위의 $\psi$의 fiber는 $\psi_t$의 fiber이므로 많아야 한 점이다. Proper이고 quasi-finite인 morphism은 finite이므로 $\psi_\ast\mathcal{O}_X$는 coherent $\mathcal{O}_Y$-module이다. $\psi_t$가 closed embedding이므로 모든 $y$에 대하여 $\kappa(y)\rightarrow\psi_\ast\mathcal{O}_X\otimes\kappa(y)$는 전사이고, Nakayama lemma에 의하여 $\mathcal{O}_Y\rightarrow\psi_\ast\mathcal{O}_X$는 전사이다. 즉 $\psi$는 closed embedding이다. 그 ideal sheaf를 $\mathcal{J}$라 하자. $X$가 $T$ 위에서 flat이면
    
    $$0\rightarrow\mathcal{J}\otimes\kappa(t)\rightarrow\mathcal{O}_{Y_t}\rightarrow\mathcal{O}_{X_t}\rightarrow0$$
    
    은 exact이므로, 모든 $\psi_t$가 isomorphism이면 $\mathcal{J}\otimes\kappa(t)=0$이고 다시 Nakayama lemma에 의하여 $\mathcal{J}=0$이다. 
:::

Smooth curve의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 $\omega_\pi=\Omega_{\mathcal{C}/T}$라 적자. 이는 line bundle이고, 그 $\mathcal{C}_t$로의 restriction은 $\omega_{\mathcal{C}_t}$이다. 아래에서 vector bundle $\mathcal{E}$에 대하여 $\mathbb{P}(\mathcal{E})$는 $\mathcal{E}$의 fiber들의 직선들의 공간이며, 따라서 전사 $\pi^\ast\mathcal{E}\rightarrow\mathcal{L}$은 $T$-morphism $\mathcal{C}\rightarrow\mathbb{P}(\mathcal{E}^\vee)$를 정의한다. ([\[스킴\] §점함자, ⁋정리 5](/ko/math/scheme_theory/functor_of_points#thm5){: data-lid="h4nhh" }) 

::: 정리 13
$\pi:\mathcal{C}\rightarrow T$가 genus $g$의 smooth curve의 family이고 $\mathcal{L}$이 $\mathcal{C}$ 위의 line bundle이라 하자. 그럼 $t\mapsto\deg\mathcal{L}_t$는 locally constant이다. 이제 이 값이 상수 $d$라 하자. 

1. $d\geq2g-1$이면 $R^1\pi_\ast\mathcal{L}=0$이고, $\pi_\ast\mathcal{L}$은 rank $d+1-g$의 vector bundle이며 base change와 교환된다. 
2. $d\geq2g$이면 $\pi^\ast\pi_\ast\mathcal{L}\rightarrow\mathcal{L}$은 전사이다. 
3. $d\geq2g+1$이면 이 전사가 정의하는 $T$-morphism $\mathcal{C}\rightarrow\mathbb{P}\bigl((\pi_\ast\mathcal{L})^\vee\bigr)$은 closed embedding이다. 

특히 $g\geq2$이고 $n\geq2$이면 $\pi_\ast\omega_\pi^{\otimes n}$은 rank $(2n-1)(g-1)$의 vector bundle이고 base change와 교환되며, $n\geq3$이면 $\mathcal{C}\rightarrow\mathbb{P}\bigl((\pi_\ast\omega_\pi^{\otimes n})^\vee\bigr)$은 closed embedding이다. 
:::
::: 증명
$\rchi(\mathcal{L}_t)=\deg\mathcal{L}_t+1-g$이므로 첫 주장은 [정리 4](#thm4){: data-lid="qayxs" }에서 나온다. $h^i(\mathcal{L}_t)$는 $\mathcal{C}_{\bar{t}}$에서 계산할 수 있으므로, $d\geq2g-1$이면 [§곡선의 family, ⁋보조정리 3](/ko/math/moduli_of_curves/families_of_curves#lem3){: data-lid="hhzzv" }에 의하여 $H^1(\mathcal{C}_t,\mathcal{L}_t)=0$이고 [따름정리 8](#cor8){: data-lid="58qpu" }에서 첫째 결과를 얻는다. 

$d\geq2g$이면 $\mathcal{L}_{\bar{t}}$는 globally generated이고, 따라서 $\mathcal{L}_t$도 그러하다. $\pi_\ast\mathcal{L}\otimes\kappa(t)\cong H^0(\mathcal{C}_t,\mathcal{L}_t)$이므로 $x\in\mathcal{C}_t$에 대하여 $\pi^\ast\pi_\ast\mathcal{L}\rightarrow\mathcal{L}\otimes\kappa(x)$는 전사이고, Nakayama lemma에서 둘째 결과를 얻는다. $d\geq2g+1$이면 셋째 결과의 morphism을 $\mathcal{C}_{\bar{t}}$로 제한한 것은 complete linear system $\lvert\mathcal{L}_{\bar{t}}\rvert$가 정의하는 closed embedding이다. Closed embedding인지의 여부는 field extension 뒤에 확인할 수 있으므로 $\mathcal{C}_t$로 제한한 것도 closed embedding이고, [보조정리 12](#lem12){: data-lid="qyyq0" }의 둘째 결과를 적용하면 된다. 

$g\geq2$이면 $\deg\omega_{\mathcal{C}_t}^{\otimes n}=n(2g-2)$이다. 이는 $n\geq2$이면 $2g-1$ 이상이고 $n\geq3$이면 $2g+1$ 이상이며, $n(2g-2)+1-g=(2n-1)(g-1)$이다. 
:::

따라서 $g\geq2$인 smooth curve의 family는 $T$에서 local하게 항상 projective morphism이며, 그 embedding은 family 자신으로부터 canonical하게 정해진다. $n=2$이면 $\pi_\ast\omega_\pi^{\otimes2}$는 rank $3g-3$의 vector bundle이고, [§곡선의 family, ⁋명제 7](/ko/math/moduli_of_curves/families_of_curves#prop7){: data-lid="6j7tl" }에 의하여 그 $t$에서의 fiber는 $H^1(\mathcal{C}_t,\mathcal{T}_{\mathcal{C}_t})$의 dual이다. 

한편 $\omega_\pi$ 자체에는 이 정리를 쓸 수 없다. $h^1(\omega_{\mathcal{C}_t})=1$이기 때문이다. $h^0(\omega_{\mathcal{C}_t})=g$가 일정하므로 $T$가 reduced이면 [따름정리 9](#cor9){: data-lid="cfprg" }에 의하여 $\pi_\ast\omega_\pi$는 rank $g$의 vector bundle이지만, [예시 10](#ex10){: data-lid="j8ydl" }에서 본 것과 같이 일반적인 $T$에서는 별도의 논증이 필요하다. 이는 다음 글에서 duality를 통해 해결한다. 

[정리 13](#thm13){: data-lid="tazki" }은 genus $0$의 family에도 적용된다. [§곡선의 family, ⁋예시 2](/ko/math/moduli_of_curves/families_of_curves#ex2){: data-lid="luze6" }의 family가 projective bundle이 아니었던 것은 section이 없었기 때문이다. 

::: 명제 14
$\pi:\mathcal{C}\rightarrow T$가 genus $0$의 smooth curve의 family이고 section $\sigma:T\rightarrow\mathcal{C}$를 갖는다 하자. 그럼 $\sigma(T)$는 $\mathcal{C}$의 effective Cartier divisor이고, $\mathcal{E}=\pi_\ast\mathcal{O}_\mathcal{C}(\sigma(T))$는 rank $2$의 vector bundle이며 $\mathcal{C}\cong\mathbb{P}(\mathcal{E}^\vee)$이다. 특히 genus $0$의 임의의 family는 $T$에서 étale-local하게 $\mathbb{P}^1\times T$와 isomorphic하다. 
:::
::: 증명
$\pi$가 separated이므로 $\sigma$는 closed embedding이고, exact sequence

$$0\rightarrow\mathcal{I}\rightarrow\mathcal{O}_\mathcal{C}\rightarrow\sigma_\ast\mathcal{O}_T\rightarrow0$$

에서 뒤의 두 항이 $T$ 위에서 flat이므로 $\mathcal{I}$도 flat이고, $\mathcal{I}_t$는 $\mathcal{C}_t$의 $\kappa(t)$-rational point $\sigma(t)$의 ideal sheaf이다. $\mathcal{C}_t$가 regular curve이므로 $\mathcal{I}_t$는 line bundle이고, [보조정리 12](#lem12){: data-lid="3crbb" }에 의하여 $\mathcal{I}$는 line bundle이다. 따라서 $\sigma(T)$는 effective Cartier divisor이고 $\mathcal{L}=\mathcal{I}^\vee=\mathcal{O}_\mathcal{C}(\sigma(T))$의 fiber에서의 degree는 $1$이다. $g=0$이므로 [정리 13](#thm13){: data-lid="03sjr" }에 의하여 $\mathcal{E}=\pi_\ast\mathcal{L}$은 rank $2$의 vector bundle이고 $\mathcal{C}\rightarrow\mathbb{P}(\mathcal{E}^\vee)$는 closed embedding이다. 각 fiber에서 이는 $1$차원 integral scheme들 사이의 closed embedding이므로 isomorphism이고, [보조정리 12](#lem12){: data-lid="9hft5" }에 의하여 전체에서도 isomorphism이다. 

마지막 주장을 위해서는 $\pi$가 $T$에서 étale-local하게 section을 갖는다는 것을 보이면 충분하다. $t\in T$와 $\mathcal{C}_t$의 한 점의 근방에서 $\pi$는 étale morphism $\psi:W\rightarrow\mathbb{A}^1_T$와 projection의 합성이다. $\psi(W)$는 $\mathbb{A}^1_T$의 open subset이고 $\kappa(t)$는 $\mathbb{K}$를 포함하므로 무한하다. 따라서 $\psi(W)\cap\mathbb{A}^1_{\kappa(t)}$에 속하는 $\kappa(t)$-rational point가 존재하고, 그 좌표를 $\mathcal{O}_{T,t}$로 lift하여 $t$의 neighborhood 위의 section $T_0\rightarrow\mathbb{A}^1_T$를 얻는다. 이를 따라 $\psi$를 당긴 $T'=W\times_{\mathbb{A}^1_T}T_0\rightarrow T_0$은 étale이고 image가 $t$를 포함하며, projection $T'\rightarrow W\subseteq\mathcal{C}$는 $\mathcal{C}\times_TT'\rightarrow T'$의 section을 정의한다. 
:::

위의 증명에서 section $\sigma(T)$가 effective Cartier divisor임을 보인 논증은 genus와 무관하며, $\sigma$의 image가 $\pi$의 smooth locus에 들어있기만 하면 성립한다. 

마지막으로, fiber마다 trivial한 line bundle은 다음과 같이 다룬다. 

::: 따름정리 15
$\pi:\mathcal{C}\rightarrow T$가 [명제 11](#prop11){: data-lid="9akcr" }의 가정을 만족하고 $T$가 reduced라 하자. $\mathcal{C}$ 위의 line bundle $\mathcal{L}$이 모든 $t\in T$에 대하여 $\mathcal{L}_t\cong\mathcal{O}_{\mathcal{C}_t}$를 만족하면, $\pi_\ast\mathcal{L}$은 line bundle이고 $\pi^\ast\pi_\ast\mathcal{L}\rightarrow\mathcal{L}$은 isomorphism이다. 
:::
::: 증명
[명제 11](#prop11){: data-lid="x2yzd" }에 의하여 모든 $t$에 대하여 $h^0(\mathcal{L}_t)=1$이므로, [따름정리 9](#cor9){: data-lid="q0187" }에 의하여 $\pi_\ast\mathcal{L}$은 line bundle이고 base change와 교환된다. $\pi^\ast\pi_\ast\mathcal{L}\rightarrow\mathcal{L}$을 $\mathcal{C}_t$로 제한한 것은 $H^0(\mathcal{C}_t,\mathcal{L}_t)\otimes\mathcal{O}_{\mathcal{C}_t}\rightarrow\mathcal{L}_t$이고, 이는 isomorphism이다. 따라서 이는 line bundle들 사이의 전사이고, isomorphism이다. 
:::

$T$가 reduced가 아니면 [예시 10](#ex10){: data-lid="ryj80" }의 $\mathcal{L}$이 반례이다. $\mathcal{L}$은 $T$의 유일한 점 위에서 trivial하지만 $\pi_\ast\mathcal{L}$은 line bundle이 아니다. 

---

**참고문헌**

**[Har]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.  
**[Mum]** D. Mumford, *Abelian varieties*, Oxford University Press, 1970.  
**[EGA]** A. Grothendieck, J. Dieudonné, *Éléments de géométrie algébrique III*, Publications Mathématiques de l'IHÉS, 1961–1963.
