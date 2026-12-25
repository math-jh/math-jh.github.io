---
title: "Hilbert scheme"
description: "Hilbert polynomial이 고정된 closed subscheme들의 regularity에 균일한 bound가 있음을 보이고, flattening stratification을 써서 projective scheme의 Hilbert scheme을 Grassmannian의 closed subscheme으로 구성한다. 이로부터 Hom scheme과 Isom scheme을 얻는다."
excerpt: "Castelnuovo–Mumford regularity와 flattening stratification으로 구성하는 Hilbert scheme"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/hilbert_schemes
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 4

published: false
---

[§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="rps74" }에 의하여 genus $g\geq2$인 smooth curve의 family $\pi:\mathcal{C}\rightarrow T$는 $T$ 위의 projective bundle에 $\omega_\pi^{\otimes3}$으로 embed된다. 따라서 곡선의 family를 모두 모으는 문제는 우선 고정된 projective space 안의 closed subscheme들의 family를 모으는 문제로 바뀐다. 이번 글에서는 후자의 답인 Hilbert scheme을 구성한다. 

이 글의 scheme은 모두 locally Noetherian이다. $\kappa$는 임의의 field이고, $N\geq0$에 대하여 $W$는 $\mathbb{P}^N$의 linear form들의 공간 $H^0(\mathbb{P}^N,\mathcal{O}(1))$이다. $\mathbb{P}^N_T$ 위의 coherent sheaf $\mathcal{F}$에 대하여 $\mathcal{F}(n)=\mathcal{F}\otimes\mathcal{O}(n)$이고, $\mathcal{F}$의 $t\in T$에서의 Hilbert polynomial이란 $\mathbb{P}^N_{\kappa(t)}$ 위의 coherent sheaf $\mathcal{F}_t$의 Hilbert polynomial $n\mapsto\rchi(\mathcal{F}_t(n))$이다. ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 17](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm17){: data-lid="pcd93" }) Closed subscheme $Z\subseteq\mathbb{P}^N_T$의 Hilbert polynomial은 $\mathcal{O}_Z$의 것이다. 

## Castelnuovo–Mumford regularity

$\mathbb{P}^N_\kappa$의 closed subscheme $Z$는 충분히 큰 $m$에 대하여 $m$차 homogeneous polynomial들의 부분공간 $H^0(\mathbb{P}^N_\kappa,\mathcal{I}_Z(m))\subseteq\Sym^mW$로 결정된다. 이것으로 $Z$를 Grassmannian의 점으로 바꾸려면 $m$이 $Z$에 의존하지 않아야 한다. 이를 재는 것이 다음 개념이다. 

::: 정의 1
$\mathbb{P}^N_\kappa$ 위의 coherent sheaf $\mathcal{F}$와 정수 $m$에 대하여, 모든 $i>0$에서 $H^i(\mathbb{P}^N_\kappa,\mathcal{F}(m-i))=0$이면 $\mathcal{F}$가 *$m$-regular*라 한다. 
:::

이는 [\[대수다양체\] §사영공간의 코호몰로지, ⁋정의 9](/ko/math/algebraic_varieties/cohomology_of_projective_spaces#def9){: data-lid="k1i08" }의 조건을 임의의 field 위의 $\mathbb{P}^N$과 임의의 coherent sheaf에 대하여 쓴 것이다. 아래에서는 reduced가 아닌 subscheme의 ideal sheaf에도 이를 적용하므로, 필요한 성질을 이 범위에서 증명한다. 

::: 명제 2 (Castelnuovo–Mumford)
$\mathbb{P}^N_\kappa$ 위의 coherent sheaf $\mathcal{F}$가 $m$-regular라 하자. 

1. 모든 $i>0$과 $k\geq m-i$에 대하여 $H^i(\mathcal{F}(k))=0$이다. 특히 $\mathcal{F}$는 모든 $k\geq m$에 대하여 $k$-regular이다. 
2. $k\geq m$이면 multiplication map $\mu:H^0(\mathcal{F}(k))\otimes W\rightarrow H^0(\mathcal{F}(k+1))$은 전사이다. 
3. $k\geq m$이면 $\mathcal{F}(k)$는 globally generated이다. 
:::
::: 증명
Field extension은 flat이므로 cohomology와 교환되고, 세 주장은 $\kappa$를 더 큰 field로 바꾸어 확인해도 된다. 따라서 $\kappa$가 무한하다 하자. 1과 2를 $N$에 대한 귀납법으로 보인다. $N=0$이면 $\mathbb{P}^0_\kappa$는 한 점이므로 분명하다. $N\geq1$이라 하자. $\mathcal{F}$의 associated point는 유한개이고, 각각의 점에서 $0$이 되는 linear form들은 $W$의 proper subspace를 이룬다. $\kappa$가 무한하므로 이들의 합집합은 $W$ 전체가 아니고, 따라서 $\mathcal{F}$의 어떤 associated point에서도 $0$이 아닌 $h\in W$가 존재한다. $h$가 정의하는 hyperplane을 $\Pi\cong\mathbb{P}^{N-1}_\kappa$, $\mathcal{F}_\Pi=\mathcal{F}\otimes\mathcal{O}_\Pi$라 하면 모든 $k$에 대하여 exact sequence

$$0\rightarrow\mathcal{F}(k-1)\overset{h}{\rightarrow}\mathcal{F}(k)\rightarrow\mathcal{F}_\Pi(k)\rightarrow0\tag{$1$}$$

을 얻는다. $i>0$에 대하여 $k=m-i$로 두면 $H^i(\mathcal{F}_\Pi(m-i))$는 $H^i(\mathcal{F}(m-i))=0$과 $H^{i+1}(\mathcal{F}(m-i-1))=0$의 사이에 있으므로 $\mathcal{F}_\Pi$는 $m$-regular이다. 귀납 가정에 의하여 $k\geq m-i$이면 $H^i(\mathcal{F}_\Pi(k))=0$이고, 식 ($1$)에서 $H^i(\mathcal{F}(k-1))\rightarrow H^i(\mathcal{F}(k))$가 전사이다. $H^i(\mathcal{F}(m-i))=0$에서 시작하여 $k$를 하나씩 늘리면 1을 얻는다. 

2를 위하여 $k\geq m$이라 하고 다음 diagram을 생각하자. 

{% diagram Math/Moduli_of_Curves/Hilbert_Schemes-1.svg width="31.13em" alt="multiplication by linear forms and restriction to a hyperplane" %}

아래 행은 exact이다. 1에 의하여 $H^1(\mathcal{F}(k-1))=0$이므로 $H^0(\mathcal{F}(k))\rightarrow H^0(\mathcal{F}_\Pi(k))$는 전사이고, $W\rightarrow H^0(\mathcal{O}_\Pi(1))$도 전사이므로 위 행의 map은 전사이다. 귀납 가정에 의하여 $\mu_\Pi$도 전사이다. 따라서 임의의 $s\in H^0(\mathcal{F}(k+1))$에 대하여, 적당한 $u\in H^0(\mathcal{F}(k))\otimes W$를 택하면 $s-\mu(u)$의 $\Pi$로의 restriction이 $0$이다. 그럼 $s-\mu(u)=hs'$인 $s'\in H^0(\mathcal{F}(k))$이 존재하고, $s=\mu(u+s'\otimes h)$이다. 

3을 보이자. $H^0(\mathcal{F}(k))$가 생성하는 $\mathcal{F}(k)$의 subsheaf를 $\mathcal{G}$라 하자. $j$가 충분히 크면 $\mathcal{F}(k+j)$는 globally generated이고, 2에 의하여 그 global section들은 모두 $H^0(\mathcal{F}(k))\otimes\Sym^jW$의 image에 속하므로 $\mathcal{G}(j)\subseteq\mathcal{F}(k+j)$의 section이다. 따라서 $\mathcal{G}(j)=\mathcal{F}(k+j)$이고 $\mathcal{G}=\mathcal{F}(k)$이다. 
:::

이제 균일한 bound를 증명한다. 정수 값을 갖는 polynomial $P$에 대하여 $\Delta P(n)=P(n)-P(n-1)$이라 하고, 정수 $m_0(N,P)\geq1$을 다음의 식

$$m_0(0,P)=1,\qquad m_0(N,P)=m_1+\max\{P(m_1-1),0\},\quad m_1=m_0(N-1,\Delta P)$$

으로 정의하자. 

::: 정리 3
임의의 field $\kappa$와, Hilbert polynomial이 $P$인 임의의 closed subscheme $Z\subseteq\mathbb{P}^N_\kappa$에 대하여, ideal sheaf $\mathcal{I}_Z$는 $m_0(N,P)$-regular이다. 
:::
::: 증명
Hilbert polynomial은 field extension으로 바뀌지 않으므로 $\kappa$가 무한하다 해도 된다. $N$에 대한 귀납법을 쓴다. $N=0$이면 분명하다. $N\geq1$이라 하고 $\mathcal{I}=\mathcal{I}_Z$라 하자. 앞의 증명과 같이 $\mathcal{O}_Z$의 associated point를 모두 피하는 hyperplane $\Pi$를 택하면 $\Pi$의 식은 $\mathcal{O}_Z$에서 non-zerodivisor이므로, $\mathcal{I}_\Pi=\mathcal{I}\otimes\mathcal{O}_\Pi$는 $\mathcal{O}_\Pi$의 subsheaf이고 $Z\cap\Pi$의 ideal sheaf이다. $\mathcal{I}\subseteq\mathcal{O}$이므로 $\Pi$의 식은 $\mathcal{I}$에서도 non-zerodivisor이고, exact sequence

$$0\rightarrow\mathcal{I}(k-1)\rightarrow\mathcal{I}(k)\rightarrow\mathcal{I}_\Pi(k)\rightarrow0$$

이 성립한다. $Z\cap\Pi$의 Hilbert polynomial은 $\Delta P$이므로 귀납 가정에 의하여 $\mathcal{I}_\Pi$는 $m_1$-regular이다. 

$i\geq2$이고 $k\geq m_1-i+1$이면 $H^{i-1}(\mathcal{I}_\Pi(k))=H^i(\mathcal{I}_\Pi(k))=0$이므로 $H^i(\mathcal{I}(k-1))\cong H^i(\mathcal{I}(k))$이다. $k$가 크면 이는 $0$이므로, $i\geq2$이고 $k\geq m_1-i$이면 $H^i(\mathcal{I}(k))=0$이다. 

남은 것은 $H^1$이다. $k\geq m_1$이라 하면 $H^1(\mathcal{I}_\Pi(k))=0$이므로 exact sequence

$$H^0(\mathcal{I}(k))\rightarrow H^0(\mathcal{I}_\Pi(k))\rightarrow H^1(\mathcal{I}(k-1))\rightarrow H^1(\mathcal{I}(k))\rightarrow0$$

을 얻고, $h^1(\mathcal{I}(k))\leq h^1(\mathcal{I}(k-1))$이다. 등호가 성립하는 것은 $H^0(\mathcal{I}(k))\rightarrow H^0(\mathcal{I}_\Pi(k))$가 전사인 것과 동치이다. $\mathcal{I}_\Pi$는 $m_1$-regular이므로 [명제 2](#prop2){: data-lid="s53i5" }에 의하여 $H^0(\mathcal{I}_\Pi(k))\otimes W\rightarrow H^0(\mathcal{I}_\Pi(k+1))$은 전사이고, 따라서 어떤 $k$에서 등호가 성립하면 $k+1$에서도 성립한다. 즉 그 뒤의 모든 $k$에서 등호가 성립하는데, $k$가 크면 $h^1(\mathcal{I}(k))=0$이므로 이는 $h^1(\mathcal{I}(k-1))=0$인 경우이다. 결국 $h^1(\mathcal{I}(k))$는 $k=m_1-1$에서 시작하여 $0$이 될 때까지 순감소하고, 

$$k\geq m_1-1+h^1(\mathcal{I}(m_1-1))\implies H^1(\mathcal{I}(k))=0$$

이다. 한편 $i\geq2$이면 $H^i(\mathcal{I}(m_1-1))=0$이고, $m_1-1\geq0$이므로 $\rchi(\mathcal{O}(m_1-1))=h^0(\mathcal{O}(m_1-1))$이다. 따라서

$$h^1(\mathcal{I}(m_1-1))=h^0(\mathcal{I}(m_1-1))-\rchi(\mathcal{O}(m_1-1))+P(m_1-1)\leq P(m_1-1)$$

이다. $m_0=m_0(N,P)$라 하면 $m_0-1\geq m_1-1+h^1(\mathcal{I}(m_1-1))$이므로 $H^1(\mathcal{I}(m_0-1))=0$이고, $i\geq2$이면 $m_0-i\geq m_1-i$이므로 $H^i(\mathcal{I}(m_0-i))=0$이다. 
:::

Hilbert scheme의 구성과 그 뒤의 응용에서 쓰는 것은 다음의 형태이다. 

::: 따름정리 4
$m\geq m_0(N,P)$라 하자. 임의의 field $\kappa$와, Hilbert polynomial이 $P$인 임의의 closed subscheme $Z\subseteq\mathbb{P}^N_\kappa$에 대하여 다음이 성립한다. 

1. $i>0$이면 $H^i(Z,\mathcal{O}_Z(m))=0$이고 $H^i(\mathbb{P}^N_\kappa,\mathcal{I}_Z(m))=0$이다. 특히 $h^0(Z,\mathcal{O}_Z(m))=P(m)$이다. 
2. Restriction map $\Sym^mW\otimes\kappa\rightarrow H^0(Z,\mathcal{O}_Z(m))$은 전사이다. 
3. 이 map의 kernel $H^0(\mathbb{P}^N_\kappa,\mathcal{I}_Z(m))$은 $\mathcal{I}_Z(m)$을 생성한다. 특히 이 kernel이 $Z$를 결정한다. 
:::
::: 증명
[정리 3](#thm3){: data-lid="pnqzt" }과 [명제 2](#prop2){: data-lid="op4wa" }에 의하여 $\mathcal{I}_Z$는 $m$-regular이고, $i>0$이면 $H^i(\mathcal{I}_Z(m))=0$이다. $m\geq1$이므로 $i>0$이면 $H^i(\mathcal{O}(m))=0$이다. ([\[스킴\] §스킴의 층 코호몰로지, ⁋정리 7](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#thm7){: data-lid="d0cy9" }) Exact sequence $0\rightarrow\mathcal{I}_Z(m)\rightarrow\mathcal{O}(m)\rightarrow\mathcal{O}_Z(m)\rightarrow0$의 long exact sequence에서 1과 2를 얻는다. 3은 [명제 2](#prop2){: data-lid="f3mqi" }의 셋째 주장이다. 
:::

::: 예시 5
$N\geq2$이고 $P(n)=dn+1-g$, $d\geq1$이라 하자. $\Delta P=d$이고 $\Delta^2P=0$이다. $m_0(j,0)=1$이므로 $m_0(j,d)=1+d$이고 ($j\geq1$), 따라서

$$m_0(N,P)=1+d+\max\{P(d),0\}$$

이다. $P(d)<0$이면 위의 증명에서 $h^1\leq P(m_1-1)=P(d)<0$이 되므로 이러한 $Z$는 없다. 즉 $\mathbb{P}^N$ 안의 degree $d$, arithmetic genus $g$인 모든 곡선에 대하여, 그리고 같은 Hilbert polynomial을 갖는 다른 모든 closed subscheme에 대하여, $m\geq d^2+d+2-g$이면 [따름정리 4](#cor4){: data-lid="jshrm" }가 성립한다. 이 bound는 $N$에 의존하지 않지만 최선의 값보다는 훨씬 크다. 가령 $d=3$, $g=0$이면 bound는 $14$이지만, twisted cubic $Z\subseteq\mathbb{P}^3$의 ideal sheaf는 이미 $2$-regular이다. 실제로 $\mathcal{O}_Z(k)\cong\mathcal{O}_{\mathbb{P}^1}(3k)$이므로 $H^2(\mathcal{I}_Z(0))=H^1(\mathcal{O}_Z)=0$이고 $H^3(\mathcal{I}_Z(-1))=H^3(\mathcal{O}(-1))=0$이며, $W\rightarrow H^0(\mathbb{P}^1,\mathcal{O}(3))$이 isomorphism이므로 $H^1(\mathcal{I}_Z(1))=0$이다. 
:::

## Flattening stratification

Flat이 아닌 coherent sheaf가 주어졌을 때, base의 어느 부분 위에서 flat이 되는지를 scheme으로 나타내고자 한다. $N=0$인 경우, 즉 $T$ 위의 coherent sheaf에 대해서는 Fitting ideal이 답을 준다. 

::: 보조정리 6
$T$ 위의 coherent sheaf $\mathcal{E}$와 정수 $r\geq0$에 대하여 locally closed subscheme $T_r(\mathcal{E})\subseteq T$가 존재하여, morphism $u:T'\rightarrow T$가 $T_r(\mathcal{E})$를 지나는 것은 $u^\ast\mathcal{E}$가 rank $r$의 locally free sheaf인 것과 동치이다. $T_r(\mathcal{E})$의 underlying set은 $\dim_{\kappa(t)}\mathcal{E}\otimes\kappa(t)=r$인 점들의 집합이다. 
:::
::: 증명
Fitting ideal은 localization과 교환되므로 ideal sheaf $\operatorname{Fitt}_i(\mathcal{E})\subseteq\mathcal{O}_T$를 정의한다. $\operatorname{Fitt}_{-1}(\mathcal{E})=0$으로 두고, $\operatorname{Fitt}_r(\mathcal{E})$가 정의하는 closed subscheme의 여집합 안에서 $\operatorname{Fitt}_{r-1}(\mathcal{E})$가 정의하는 closed subscheme을 $T_r(\mathcal{E})$라 하자. $u$가 $T_r(\mathcal{E})$를 지나는 것은 $\operatorname{Fitt}_{r-1}(\mathcal{E})\mathcal{O}_{T'}=0$이고 $\operatorname{Fitt}_r(\mathcal{E})\mathcal{O}_{T'}=\mathcal{O}_{T'}$인 것이고, [\[가환대수학\] §Fitting 아이디얼, ⁋명제 5](/ko/math/commutative_algebra/fitting_ideals#prop5){: data-lid="cxg8j" }에 의하여 이는 $\operatorname{Fitt}_{r-1}(u^\ast\mathcal{E})=0$, $\operatorname{Fitt}_r(u^\ast\mathcal{E})=\mathcal{O}_{T'}$과 같다. $r\geq1$이면 $T'$의 local ring마다 [\[가환대수학\] §Fitting 아이디얼, ⁋정리 8](/ko/math/commutative_algebra/fitting_ideals#thm8){: data-lid="pfejy" }을 적용하고, $r=0$이면 $\operatorname{Fitt}_0(M)=A$가 $M=0$과 동치라는 [\[가환대수학\] §Fitting 아이디얼, ⁋명제 7](/ko/math/commutative_algebra/fitting_ideals#prop7){: data-lid="zjjxa" }을 적용한다. 마지막 주장은 $T'=\Spec\kappa(t)$인 경우이다. 
:::

일반적인 $\mathbb{P}^N_T$의 경우는 pushforward들을 통해 이 경우로 옮긴다. 

::: 정리 7 (Flattening stratification)
$T$가 Noetherian scheme이고 $\mathcal{F}$가 $\mathbb{P}^N_T$ 위의 coherent sheaf라 하자. $\mathcal{F}$의 $t\in T$에서의 Hilbert polynomial을 $P_t$라 하면 $\{P_t\mid t\in T\}$는 유한집합이다. 또 각 polynomial $P$에 대하여 $\{t\in T\mid P_t=P\}$를 underlying set으로 하는 locally closed subscheme $T_P\subseteq T$가 존재하여, morphism $u:T'\rightarrow T$가 $T_P$를 지나는 것은 $\mathcal{F}_{T'}$이 $T'$ 위에서 flat이고 모든 점에서 Hilbert polynomial이 $P$인 것과 동치이다. 
:::
::: 증명
$\varphi:\mathbb{P}^N_T\rightarrow T$를 projection이라 하자. 

**첫째 단계.** $T$의 irreducible component 하나에서 다른 component들을 제거한 open subset에 reduced structure를 주고 [\[가환대수학\] §뇌터 정규화, ⁋정리 6](/ko/math/commutative_algebra/noether_normalization#thm6){: data-lid="3fgh9" }을 $\mathbb{P}^N$의 affine chart들에 적용하면, 그 nonempty open subset 위에서 $\mathcal{F}$의 pullback은 flat이다. 이를 여집합에 반복하면, Noetherian induction에 의하여 $T$는 집합으로서 유한개의 reduced locally closed subscheme $T_1,\ldots,T_l$의 disjoint union이고 각각의 $\mathcal{F}_{T_j}$는 $T_j$ 위에서 flat이다. [§Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="z9nbn" }를 $\mathcal{F}_{T_j}(n)$에 적용하면 $P_t$는 $T_j$ 위에서 locally constant이므로 $P_t$는 유한개이다. 

이제 다음을 만족하는 $n_0$이 존재함을 보인다. 모든 $n\geq n_0$과 모든 $t\in T$에 대하여

$$H^i(\mathcal{F}_t(n))=0\quad(i>0),\qquad\varphi_\ast\mathcal{F}(n)\otimes\kappa(t)\cong H^0(\mathcal{F}_t(n))\tag{$2$}$$

이다. $T$를 유한개의 affine open subset으로 덮고 $T_j$를 잘게 나누어, $T_j$가 affine scheme $\Spec A$의 closed subscheme $\Spec A/\mathfrak{a}$라 해도 된다. $\varphi_j:\mathbb{P}^N_{T_j}\rightarrow T_j$를 projection이라 하자. $n$이 크면 모든 $i>0$에 대하여 $R^i\varphi_{j\ast}\mathcal{F}_{T_j}(n)=0$이다. $i>N$이면 $H^i(\mathcal{F}_t(n))=0$이므로 $\beta^i_t$는 전사이고, $R^i\varphi_{j\ast}\mathcal{F}_{T_j}(n)=0$은 locally free이므로 [§Cohomology와 base change, ⁋정리 7](/ko/math/moduli_of_curves/cohomology_and_base_change#thm7){: data-lid="4hemq" }의 둘째 결과에 의하여 $\beta^{i-1}_t$도 전사이다. 이를 반복하면 모든 $i\geq0$에 대하여 $\beta^i_t$는 전사이고, 첫째 결과에 의하여 isomorphism이다. 따라서 $t\in T_j$이고 $i>0$이면 $H^i(\mathcal{F}_t(n))=0$이고, $\varphi_{j\ast}\mathcal{F}_{T_j}(n)\otimes\kappa(t)\cong H^0(\mathcal{F}_t(n))$이다. 다음으로 $\mathfrak{a}$의 generator $a$개를 택하면 exact sequence

$$0\rightarrow\mathcal{K}\rightarrow\mathcal{F}^{\oplus a}\rightarrow\mathfrak{a}\mathcal{F}\rightarrow0,\qquad0\rightarrow\mathfrak{a}\mathcal{F}\rightarrow\mathcal{F}\rightarrow\mathcal{F}_{T_j}\rightarrow0$$

을 얻는다. $n$이 크면 $H^1(\mathcal{K}(n))=H^1(\mathfrak{a}\mathcal{F}(n))=0$이므로 $H^0(\mathcal{F}(n))^{\oplus a}\rightarrow H^0(\mathcal{F}(n))\rightarrow H^0(\mathcal{F}_{T_j}(n))\rightarrow0$은 exact이고, $\varphi_\ast\mathcal{F}(n)\otimes\mathcal{O}_{T_j}\cong\varphi_{j\ast}\mathcal{F}_{T_j}(n)$이다. $j$는 유한개이므로 식 ($2$)를 만족하는 $n_0$이 존재한다. 

**둘째 단계.** $P$가 어떤 $P_t$와도 같지 않으면 $T_P=\emptyset$이다. 따라서 $P$가 어떤 $P_t$와 같다 하자. 그럼 $P$의 degree는 $N$ 이하이고, 식 ($2$)에 의하여 $n\geq n_0$이면 $P(n)\geq0$이다. $\mathcal{E}_n=\varphi_\ast\mathcal{F}(n)$이라 하고, 임의의 $u:T'\rightarrow T$에 대하여 다음 두 조건이 동치임을 보인다. 

1. $\mathcal{F}_{T'}$은 $T'$ 위에서 flat이고 모든 점에서 Hilbert polynomial이 $P$이다. 
2. 모든 $n\geq n_0$에 대하여 $u^\ast\mathcal{E}_n$은 rank $P(n)$의 locally free sheaf이다. 

먼저 1을 가정하고 $\varphi':\mathbb{P}^N_{T'}\rightarrow T'$을 projection이라 하자. $t'\in T'$에서의 $\mathcal{F}_{T'}$의 fiber는 $\mathcal{F}_{u(t')}$의 field extension이므로, $n\geq n_0$이면 식 ($2$)와 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="tck8h" }에 의하여 $\varphi'_\ast\mathcal{F}_{T'}(n)$은 rank $P(n)$의 locally free sheaf이고 base change와 교환된다. 자연스러운 morphism $u^\ast\mathcal{E}_n\rightarrow\varphi'_\ast\mathcal{F}_{T'}(n)$에 $\kappa(t')$을 tensor하면 식 ($2$)에 의하여 양변이 모두 $H^0(\mathcal{F}_{t'}(n))$이 되어 isomorphism이다. 따라서 Nakayama 보조정리에 의하여 이는 전사이고, target이 locally free이므로 그 kernel에 $\kappa(t')$을 tensor한 것은 $0$이다. 다시 Nakayama 보조정리에 의하여 kernel은 $0$이고 2가 성립한다. 

역으로 2를 가정하자. $T=\Spec A$, $T'=\Spec B$라 해도 된다. $M=\bigoplus_{n\geq n_0}H^0(\mathcal{F}(n))$이라 하면 $\mathcal{F}$는 graded module $M$에 대응되는 sheaf이고, $\mathcal{F}_{T'}$은 $M\otimes_AB$에 대응되는 sheaf이다. 가정에 의하여 $M\otimes_AB$의 각 degree의 성분은 projective $B$-module이므로 $M\otimes_AB$는 flat $B$-module이다. 좌표 $x_i$에 대한 affine chart 위에서 $\mathcal{F}_{T'}$은 $(M\otimes_AB)_{x_i}$의 degree $0$ 성분이고, 이는 flat module의 direct summand이므로 flat이다. 또 $n\geq n_0$이면 식 ($2$)에 의하여 $\rchi(\mathcal{F}_{t'}(n))=\dim\mathcal{E}_n\otimes\kappa(t')=P(n)$이므로 Hilbert polynomial은 $P$이다. 

**셋째 단계.** 둘째 단계에 의하여 $T_P$는 모든 $n\geq n_0$에 대한 $T_{P(n)}(\mathcal{E}_n)$의 교집합이어야 한다. 이것이 유한한 교집합임을 보이면 된다. ([보조정리 6](#lem6){: data-lid="2106v" }) 식 ($2$)에 의하여 $\dim\mathcal{E}_n\otimes\kappa(t)=P_t(n)$이고 $P_t$와 $P$의 degree는 모두 $N$ 이하이므로, $n=n_0,\ldots,n_0+N$에서 $P_t(n)=P(n)$이면 $P_t=P$이다. 따라서 

$$Y_0=\bigcap_{n=n_0}^{n_0+N}T_{P(n)}(\mathcal{E}_n)$$

의 underlying set은 $\{t\mid P_t=P\}$이고, 모든 $n\geq n_0$에 대하여 $T_{P(n)}(\mathcal{E}_n)$의 underlying set에 포함된다. 그럼 $Y_0\cap T_{P(n)}(\mathcal{E}_n)$은 $\operatorname{Fitt}_{P(n)-1}(\mathcal{E}_n)$이 정의하는 $Y_0$의 closed subscheme이다. $Y_0$은 Noetherian이므로 $n$을 늘리면서 이들을 차례로 교집합한 closed subscheme들의 감소열은 안정화되고, 그 마지막 항이 $T_P$이다. 
:::

## Hilbert scheme의 구성

::: 정의 8
$S$가 Noetherian scheme이고 $X$가 $\mathbb{P}^N_S$의 locally closed subscheme이라 하자. Polynomial $P$에 대하여, $S$-scheme $T$에 $X_T=X\times_ST$의 closed subscheme $Z$ 가운데 $T$ 위에서 flat이고 proper이며 모든 $t\in T$에서 $\mathcal{O}(1)$에 대한 Hilbert polynomial이 $P$인 것들의 집합을 대응시키는 functor를 $X$의 *Hilbert functor*라 부른다. 이를 represent하는 $S$-scheme을 $\operatorname{Hilb}^P(X/S)$로 적고 *Hilbert scheme*이라 부른다. $S=\Spec\kappa$이면 이를 $\operatorname{Hilb}^P(X)$로 적는다. 
:::

$u:T'\rightarrow T$에 대한 functor의 map은 $Z\mapsto Z\times_TT'$이다. Flat이고 proper인 성질과 fiber의 Hilbert polynomial은 base change로 보존되므로 이는 잘 정의된다. 또 $S'\rightarrow S$에 대하여 $\operatorname{Hilb}^P(X_{S'}/S')\cong\operatorname{Hilb}^P(X/S)\times_SS'$이다. 

$\Sym^mW$의 rank $r$ quotient를 parametrize하는 $\mathbb{Z}$ 위의 Grassmannian을 $\Gr(r,\Sym^mW)$로 적자. ([\[스킴\] §점함자, ⁋예시 6](/ko/math/scheme_theory/functor_of_points#ex6){: data-lid="a57mr" }) 즉 $T$-point는 rank $r$의 locally free sheaf로의 전사 $\Sym^mW\otimes\mathcal{O}_T\rightarrow\mathcal{Q}$이다. 

::: 보조정리 9
$E$가 rank가 유한한 free $\mathbb{Z}$-module이라 하자. Quotient $E\otimes\mathcal{O}_T\rightarrow\mathcal{Q}$를 $\bigwedge^rE\otimes\mathcal{O}_T\rightarrow\bigwedge^r\mathcal{Q}$로 보내는 morphism $\Gr(r,E)\rightarrow\mathbb{P}\bigl((\bigwedge^rE)^\vee\bigr)$은 closed embedding이다. 특히 $\Gr(r,E)$는 $\mathbb{Z}$ 위에서 projective이다. 
:::
::: 증명
$E$의 basis $e_1,\ldots,e_n$을 택하고, 크기 $r$인 $I\subseteq\{1,\ldots,n\}$에 대하여 $e_I$를 해당하는 wedge라 하자. $e_I$의 image가 $\bigwedge^r\mathcal{Q}$를 생성하는 것은 $\{e_i\}_{i\in I}$의 image가 $\mathcal{Q}$의 basis인 것과 동치이다. 따라서 target에서 좌표 $e_I$가 $0$이 아닌 affine open subset의 preimage는 $\Gr(r,E)$의 chart $U_I$이고, $U_I$는 $I$에 해당하는 부분이 identity인 $r\times n$ 행렬들의 affine space이다. 이 행렬의 $I$ 바깥의 $(i,j)$ 성분은, $I$에서 $i$를 $j$로 바꾼 $J$에 대하여 $e_J/e_I$에 부호를 곱한 것이다. 따라서 target의 affine open subset의 coordinate ring에서 $U_I$의 coordinate ring으로의 map은 전사이다. 
:::

::: 정리 10 (Grothendieck)
$\mathbb{P}^N_\mathbb{Z}$의 Hilbert functor는 projective $\mathbb{Z}$-scheme $\operatorname{Hilb}^P(\mathbb{P}^N_\mathbb{Z}/\mathbb{Z})$로 represent된다. 더 정확히, $m\geq m_0(N,P)$이면 $Z\subseteq\mathbb{P}^N_T$를 quotient $\Sym^mW\otimes\mathcal{O}_T\rightarrow p_\ast\mathcal{O}_Z(m)$으로 보내는 것은 closed embedding

$$\operatorname{Hilb}^P(\mathbb{P}^N_\mathbb{Z}/\mathbb{Z})\rightarrow\Gr(P(m),\Sym^mW)$$

을 정의한다. 여기서 $p:\mathbb{P}^N_T\rightarrow T$는 projection이다. 
:::
::: 증명
[따름정리 4](#cor4){: data-lid="mw6kh" }에 의하여 $P(m)<0$이면 Hilbert functor는 empty scheme으로 represent되므로, $P(m)\geq0$이라 하고 $G=\Gr(P(m),\Sym^mW)$라 하자. 

**Grassmannian으로의 morphism.** $Z\subseteq\mathbb{P}^N_T$가 Hilbert functor의 $T$-point라 하자. $\mathcal{O}_Z$가 $T$ 위에서 flat이므로 $\mathcal{I}_Z$도 flat이고, $\mathcal{I}_Z$의 $t$에서의 fiber는 $Z_t$의 ideal sheaf이다. [따름정리 4](#cor4){: data-lid="a8gwk" }의 첫째 결과와 [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="usm2w" }에 의하여 $p_\ast\mathcal{I}_Z(m)$과 $p_\ast\mathcal{O}_Z(m)$은 locally free이고 base change와 교환되며 $R^1p_\ast\mathcal{I}_Z(m)=0$이다. 따라서 exact sequence

$$0\rightarrow p_\ast\mathcal{I}_Z(m)\rightarrow\Sym^mW\otimes\mathcal{O}_T\rightarrow p_\ast\mathcal{O}_Z(m)\rightarrow0\tag{$3$}$$

을 얻고, 마지막 항의 rank는 $P(m)$이다. 이는 $T$에 대하여 functorial하므로 Hilbert functor에서 $G$로의 morphism $\Phi$를 정의한다. 

**Image의 결정.** $G$ 위의 universal quotient의 kernel을 $\mathcal{K}\subseteq\Sym^mW\otimes\mathcal{O}_G$라 하자. $p^\ast\mathcal{K}(-m)\rightarrow\mathcal{O}_{\mathbb{P}^N_G}$의 cokernel $\mathcal{F}$는 $\mathcal{K}$에 속하는 polynomial들이 정의하는 closed subscheme의 structure sheaf이고, $G$는 Noetherian이므로 [정리 7](#thm7){: data-lid="4fpqt" }의 $G_P\subseteq G$가 존재한다. $T\rightarrow G$가 $G_P$를 지나면 $\mathcal{F}_T$는 Hilbert functor의 $T$-point인 closed subscheme의 structure sheaf이므로, $G_P$에서 Hilbert functor로의 morphism $\Psi$를 얻는다. $\Phi$가 $G_P$를 지나고 $\Psi$의 inverse임을 보이면 된다. 

$Z$가 Hilbert functor의 $T$-point라 하자. $p^\ast p_\ast\mathcal{I}_Z(m)\rightarrow\mathcal{I}_Z(m)$을 $t$ 위의 fiber로 제한하면 $H^0(\mathcal{I}_{Z_t}(m))\otimes\mathcal{O}\rightarrow\mathcal{I}_{Z_t}(m)$이고, 이는 [따름정리 4](#cor4){: data-lid="ap47a" }의 셋째 결과에 의하여 전사이다. Nakayama 보조정리에 의하여 원래의 morphism도 전사이다. 즉 $\Phi(Z):T\rightarrow G$에 대하여 $\mathcal{F}_T=\mathcal{O}_Z$이므로, $\Phi(Z)$는 $G_P$를 지나고 $\Psi(\Phi(Z))=Z$이다. 

역으로 $T\rightarrow G_P$가 subsheaf $\mathcal{K}_T\subseteq\Sym^mW\otimes\mathcal{O}_T$로 주어지고 $Z$가 그 $\Psi$에 의한 image라 하자. 정의에 의하여 $\mathcal{K}_T\subseteq p_\ast\mathcal{I}_Z(m)$이므로 전사

$$(\Sym^mW\otimes\mathcal{O}_T)/\mathcal{K}_T\rightarrow p_\ast\mathcal{O}_Z(m)$$

을 얻는다. 양변은 모두 rank $P(m)$의 locally free sheaf이므로 이는 isomorphism이고, $\mathcal{K}_T=p_\ast\mathcal{I}_Z(m)$이다. 따라서 $\Phi(\Psi(\mathcal{K}_T))=\mathcal{K}_T$이다. 

**$G_P$는 closed이다.** $G_P$는 locally closed이므로 그 underlying set이 specialization에 대하여 닫혀 있음을 보이면 된다. $x\in G_P$이고 $y\in\cl(\{x\})$, $y\neq x$라 하자. $\cl(\{x\})$의 $y$에서의 local ring은 field가 아닌 Noetherian local domain이므로 어떤 discrete valuation ring $R$에 의하여 dominate되고, 이로부터 generic point를 $x$로, closed point를 $y$로 보내는 morphism $\Spec R\rightarrow G$를 얻는다. $K=\Frac(R)$이라 하면 $\Spec K\rightarrow G$는 $G_P$를 지나므로 closed subscheme $Z_K\subseteq\mathbb{P}^N_K$를 준다. $Z_K$의 $\mathbb{P}^N_R$에서의 scheme-theoretic closure를 $Z$라 하면 $\mathcal{O}_Z$는 $\mathcal{O}_{Z_K}$의 pushforward의 subsheaf이므로 $R$-torsion이 없고, 따라서 $R$ 위에서 flat이다. Hilbert polynomial은 flat family에서 locally constant이므로 $Z$는 Hilbert functor의 $R$-point이다. $\Phi(Z)$와 주어진 $\Spec R\rightarrow G$는 $\Spec K$ 위에서 같고, $G$가 separated이고 $\Spec R$이 reduced이므로 둘은 같다. 따라서 $y\in G_P$이다. [보조정리 9](#lem9){: data-lid="ft163" }에 의하여 $G$가 projective이므로 $G_P$도 projective이다. 
:::

증명의 마지막 단계에서 $Z_K$의 closure는 $Z_K$가 smooth curve이더라도 smooth하거나 reduced일 필요가 없다. 모든 closed subscheme을 허용하였기 때문에 극한이 언제나 존재하는 것이다. 

::: 정리 11
$S$가 Noetherian scheme이라 하자. 

1. $X$가 $\mathbb{P}^N_S$의 closed subscheme이면 $\operatorname{Hilb}^P(X/S)$는 $\operatorname{Hilb}^P(\mathbb{P}^N_S/S)$의 closed subscheme으로 존재한다. 특히 $S$ 위에서 projective이다. 
2. $X$가 $\mathbb{P}^N_S$의 locally closed subscheme이고 $\overline{X}$가 그 scheme-theoretic closure이면 $\operatorname{Hilb}^P(X/S)$는 $\operatorname{Hilb}^P(\overline{X}/S)$의 open subscheme으로 존재한다. 특히 $S$ 위에서 quasi-projective이다. 

따라서 두 경우 모두 $\operatorname{Hilb}^P(X/S)$는 $S$ 위에서 finite type이다. 
:::
::: 증명
$H=\operatorname{Hilb}^P(\mathbb{P}^N_\mathbb{Z}/\mathbb{Z})\times S$라 하면 이는 $\operatorname{Hilb}^P(\mathbb{P}^N_S/S)$이다. $\mathcal{Z}\subseteq\mathbb{P}^N_H$를 그 universal family, $p:\mathbb{P}^N_H\rightarrow H$를 projection이라 하자. 

1을 보이자. 주장은 $S$에 대하여 local하므로 $S$가 affine이라 하자. $n\geq m_0(N,P)$을 충분히 크게 잡으면 $X$의 ideal sheaf를 $n$만큼 twist한 $\mathcal{I}_X(n)$은 유한개의 global section $f_1,\ldots,f_a\in H^0(\mathbb{P}^N_S,\mathcal{O}(n))$으로 생성된다. $\mathcal{E}=p_\ast\mathcal{O}_\mathcal{Z}(n)$은 locally free이고 base change와 교환되며, $f_j$는 $\mathcal{E}$의 section $\bar{f}_j$를 정의한다. 이제 $u:T\rightarrow H$에 대응되는 $Z\subseteq\mathbb{P}^N_T$가 $X_T$에 포함되는 것은 모든 $f_j$의 $\mathcal{O}_Z(n)$에서의 image가 $0$인 것과 동치이고, 이는 $u^\ast\mathcal{E}$에서 $u^\ast\bar{f}_j=0$인 것과 동치이다. 따라서 이 조건은 $\bar{f}_1,\ldots,\bar{f}_a$의 zero locus인 $H$의 closed subscheme을 정의한다. 

2를 보이자. $X$는 $\overline{X}$의 open subscheme이다. $D=\overline{X}\setminus X$라 하자. $Z\subseteq X_T$가 closed이고 $T$ 위에서 proper이면 $Z\rightarrow\overline{X}_T$는 proper이므로 $Z$는 $\overline{X}_T$에서도 closed이다. 따라서 $X$의 Hilbert functor의 $T$-point는 $\overline{X}$의 Hilbert functor의 $T$-point $Z$ 가운데 $Z\cap D_T=\emptyset$인 것이다. $\overline{H}=\operatorname{Hilb}^P(\overline{X}/S)$의 universal family를 $\overline{\mathcal{Z}}\subseteq\overline{X}\times_S\overline{H}$라 하면, 이는 $T\rightarrow\overline{H}$의 image가 $\overline{\mathcal{Z}}\cap(D\times_S\overline{H})$의 $\overline{H}$에서의 image와 만나지 않는다는 것이다. $\overline{\mathcal{Z}}\rightarrow\overline{H}$가 proper이므로 후자는 closed이고, 그 여집합이 원하는 open subscheme이다. 
:::

같은 논증을 $\mathcal{O}_X$ 대신 고정된 coherent sheaf의 quotient들에 적용하면 Grothendieck의 *Quot scheme*을 얻는다. 우리에게 필요한 것은 structure sheaf의 quotient뿐이므로 Quot scheme은 쓰지 않는다. 

이제 $\mathbb{K}$ 위의 projective space로 돌아가, [정리 10](#thm10){: data-lid="flyc8" }의 embedding을 projective space로의 embedding으로 바꾸자. $N+1$차원 $\mathbb{K}$-벡터공간 $V$에 대하여 $\mathbb{P}(V)$를 $V$의 $1$차원 부분공간들의 공간, $W=V^\vee=H^0(\mathbb{P}(V),\mathcal{O}(1))$이라 하고, $H=\operatorname{Hilb}^P(\mathbb{P}(V))$라 하자. $\GL(V)$는 $\mathbb{P}(V)$에 작용하므로 $H$에도 $(g,Z)\mapsto gZ$로 작용한다. 

::: 명제 12
$P(m)\geq1$인 $m\geq m_0(N,P)$에 대하여 $U_m=\bigl(\bigwedge^{P(m)}\Sym^mW\bigr)^\vee$이라 하자. 

1. $H$는 projective $\mathbb{K}$-scheme이고, 특히 finite type이다. 
2. $H$의 점 $Z$에 대하여 $1$차원 quotient
    
    $$\bigwedge\nolimits^{P(m)}\Sym^mW\rightarrow\bigwedge\nolimits^{P(m)}H^0(Z,\mathcal{O}_Z(m))$$
    
    이 정하는 $\mathbb{P}(U_m)$의 점을 $[Z]_m$이라 하면, $Z\mapsto[Z]_m$은 closed embedding $H\rightarrow\mathbb{P}(U_m)$을 정의한다. 
3. 이 embedding은 $\GL(V)$-equivariant이다. 특히 $\SL(V)$-equivariant이고, $\mathcal{O}_{\mathbb{P}(U_m)}(1)$의 $H$로의 pullback은 $\det p_\ast\mathcal{O}_\mathcal{Z}(m)$이다. 
:::
::: 증명
1과 2는 [정리 10](#thm10){: data-lid="lg6kd" }과 [보조정리 9](#lem9){: data-lid="7fncm" }의 두 closed embedding을 합성한 것이고, $\mathcal{O}(1)$의 pullback이 universal quotient의 determinant인 것도 [보조정리 9](#lem9){: data-lid="ersm4" }의 정의에서 나온다. 3을 보이기 위하여 $\mathbb{K}$-scheme $T$와 $g\in\GL(V)(T)$, $H$의 $T$-point $Z$가 주어졌다 하자. $g:\mathbb{P}(V)_T\rightarrow\mathbb{P}(V)_T$에 의한 pullback은 $\Sym^mW\otimes\mathcal{O}_T$의 automorphism $g^\ast$와 isomorphism $p_\ast\mathcal{O}_{gZ}(m)\cong p_\ast\mathcal{O}_Z(m)$을 유도하고, 이들은 restriction map과 교환된다. 따라서 $gZ$에 대응되는 quotient는 $Z$에 대응되는 quotient $q_Z$에 $g^\ast$를 합성한 $q_Z\circ g^\ast$와 같다. $g\in\GL(V)$의 $W$에서의 작용은 $(g^{-1})^\ast$이므로 $U_m$ 위의 dual action은 linear form $\lambda$를 $\lambda\circ\bigwedge^{P(m)}\Sym^m(g^\ast)$로 보낸다. 즉 $[gZ]_m=g[Z]_m$이다. 
:::

$[Z]_m$을 $Z$의 *$m$th Hilbert point*라 부른다. $m$은 $N$과 $P$에만 의존하는 bound를 넘기만 하면 되므로, $H$의 모든 점에 대하여 하나의 $m$을 쓸 수 있다. 

## 예시

::: 예시 13
$N\geq1$, $d\geq1$이라 하고 $P(n)=\binom{n+N}{N}-\binom{n+N-d}{N}$이라 하자. 이는 $\mathbb{P}^N$의 degree $d$ hypersurface의 Hilbert polynomial이다. 이 때

$$\operatorname{Hilb}^P(\mathbb{P}^N)\cong\mathbb{P}(\Sym^dW)$$

이다. 이를 보이기 위하여 우선 $\mathbb{P}^N_\kappa$의 closed subscheme $Z$의 Hilbert polynomial이 $P$라 하자. $P$의 degree가 $N-1$이므로 $\dim Z=N-1$이다. $\mathcal{I}_Z$의 primary decomposition에서 codimension $1$인 성분들만의 교집합이 정의하는 $Z'\subseteq Z$는 $\mathbb{P}^N_\kappa$의 local ring들이 UFD이므로 hypersurface이다. 그 degree를 $e$라 하면 $\ker(\mathcal{O}_Z\rightarrow\mathcal{O}_{Z'})$의 support의 차원은 $N-2$ 이하이므로 두 Hilbert polynomial의 $n^{N-1}$의 계수를 비교하여 $e=d$를 얻는다. 그럼 이 kernel의 Hilbert polynomial은 $0$이고, 따라서 kernel이 $0$이며 $Z=Z'$이다. 

이제 $Z\subseteq\mathbb{P}^N_T$가 Hilbert functor의 $T$-point라 하자. $\mathcal{I}_Z$는 $T$ 위에서 flat이고 모든 fiber가 $\mathcal{O}(-d)$와 isomorphic하므로 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="qehy7" }에 의하여 line bundle이다. [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="13nuy" }에 의하여 $\mathcal{M}=p_\ast\mathcal{I}_Z(d)$는 $T$ 위의 line bundle이고 base change와 교환되며, $p^\ast\mathcal{M}\rightarrow\mathcal{I}_Z(d)$는 fiber마다 전사이므로 isomorphism이다. 각 fiber에서 $\mathcal{M}\otimes\kappa(t)\rightarrow\Sym^dW\otimes\kappa(t)$가 단사이므로 $\mathcal{M}$은 $\mathbb{P}(\Sym^dW)$의 $T$-point를 정의한다. 역으로 $\Sym^dW\otimes\mathcal{O}_T$의 line subbundle $\mathcal{M}$이 주어지면 $p^\ast\mathcal{M}(-d)\rightarrow\mathcal{O}$는 모든 fiber에서 단사이다. 따라서 그 cokernel $\mathcal{O}_Z$에 대하여 $\Tor_1^{\mathcal{O}_{T,t}}(\kappa(t),\mathcal{O}_Z)=0$이고, $Z$는 $T$ 위에서 flat이다. ([\[스킴\] §평탄사상, ⁋명제 19](/ko/math/scheme_theory/flat_morphisms#prop19){: data-lid="wle55" })
:::

Hypersurface에 대해서는 Hilbert polynomial이 subscheme의 모양을 결정한다. Codimension이 커지면 그렇지 않고, 다음과 같이 서로 다른 모양의 subscheme이 같은 Hilbert scheme에 속한다. 

::: 예시 14
$\mathbb{P}^3$의 좌표를 $\x,\y,\z,\w$라 하고, $\mathbb{A}^1=\Spec\mathbb{K}[t]$ 위에서 두 직선

$$L=\{\x=\y=0\},\qquad L'_t=\{\z=\x-t\w=0\}$$

을 생각하자. $t\neq0$이면 둘은 만나지 않고, $t=0$이면 $[0:0:0:1]$에서 만난다. $t\neq0$일 때 $Z_t=L\cup L'_t$의 Hilbert polynomial은 $2(n+1)=2n+2$이지만, $t=0$에서 두 직선의 합집합은 plane conic이고 그 Hilbert polynomial은 $2n+1$이다. 따라서 $L\cup L'_0$은 $Z_t$의 극한이 아니다. 

극한을 구하기 위하여 $\mathbb{K}[t][\x,\y,\z,\w]$의 ideal

$$I=(\x\z,\quad\y\z,\quad\x^2-t\x\w,\quad\x\y-t\y\w)$$

을 생각하자. 네 generator는 $(\x,\y)$의 generator와 $(\z,\x-t\w)$의 generator의 곱이다. $I$를 법으로 모든 $n$차 monomial은 다음의 $2n+2$개의 $\mathbb{K}[t]$-일차결합이다. ($n\geq1$)

$$\y^a\w^{n-a}\quad(0\leq a\leq n),\qquad\z^a\w^{n-a}\quad(1\leq a\leq n),\qquad\x\w^{n-1}$$

$t\neq0$일 때 quotient는 $H^0(Z_t,\mathcal{O}(n))$으로 전사이고 후자의 차원이 $2n+2$이므로 이들은 $\mathbb{K}[t]$ 위에서 일차독립이다. 즉 quotient는 $1$차 이상에서 free $\mathbb{K}[t]$-module이고, $I$가 정의하는 subscheme은 $\mathbb{A}^1$ 위에서 flat이며 $t\neq0$에서의 fiber는 $Z_t$이다. $t=0$에서의 fiber $Z_0$의 ideal은

$$(\x\z,\y\z,\x^2,\x\y)=(\x,\y)\cap(\x,\z)\cap(\x^2,\y,\z)$$

이다. 이는 $L\cup L'_0$에 점 $[0:0:0:1]$에 놓인 embedded point를 더한 것이고, $\x$가 그 점에만 support를 갖는 $\mathcal{O}_{Z_0}(1)$의 section이다. $L\cup L'_0$은 평면 $\{\x=0\}$에 포함되지만 $\x\neq0$이므로 $Z_0$은 어떤 평면에도 포함되지 않는다. 
:::

## Hom scheme과 Isom scheme

두 scheme 사이의 morphism은 그 graph로 결정되므로, morphism들의 공간은 graph들의 Hilbert scheme 안에 있다. 어떤 closed subscheme이 graph인지는 projection이 isomorphism인지로 판정한다. 

::: 보조정리 15
$Z$와 $X$가 $T$ 위에서 proper이고 $Z$가 $T$ 위에서 flat이라 하자. $T$-morphism $\rho:Z\rightarrow X$에 대하여 $\rho_t:Z_t\rightarrow X_t$가 isomorphism인 $t$들의 집합 $T_0$은 $T$에서 open이다. 또 $u:T'\rightarrow T$가 $T_0$을 지나는 것은 $\rho_{T'}:Z_{T'}\rightarrow X_{T'}$이 isomorphism인 것과 동치이다. 
:::
::: 증명
$t\in T_0$이라 하자. $\Omega_{Z/X}$는 coherent이므로 $\Omega_{Z/X}\otimes\kappa(z)\neq0$인 점 $z\in Z$들의 집합은 closed이고 ([\[스킴\] §평탄사상, ⁋명제 22](/ko/math/scheme_theory/flat_morphisms#prop22){: data-lid="946ma" }) $\rho$가 proper이므로 그 image도 closed이다. $x\in X_t$ 위의 $\rho$의 fiber는 $\rho_t$의 fiber인 $\Spec\kappa(x)$이므로 이 image는 $X_t$와 만나지 않는다. 따라서 $X_t$의 어떤 open neighborhood 위에서는 $\rho$의 모든 fiber에서 relative differential이 $0$이고, 이러한 fiber는 유한집합이므로 $\rho$는 fiber가 유한한 proper morphism, 즉 finite morphism이다. 이 neighborhood에서 $\theta:\mathcal{O}_X\rightarrow\rho_\ast\mathcal{O}_Z$를 생각하자. $\rho_\ast\mathcal{O}_Z$는 coherent이고 base change와 교환되므로 $\theta\otimes\kappa(t)$는 $\rho_t$에 대응되는 isomorphism이다. Nakayama 보조정리에 의하여 $\theta$는 $X_t$의 점들에서 전사이고, $\rho_\ast\mathcal{O}_Z$가 $T$ 위에서 flat이므로 $\ker\theta\otimes\kappa(t)=0$이며, 다시 Nakayama 보조정리에 의하여 $\theta$는 $X_t$의 점들에서 단사이다. 따라서 $\rho$는 $X_t$의 어떤 open neighborhood $U$ 위에서 isomorphism이다. $X\rightarrow T$가 proper이므로 $X\setminus U$의 image는 $t$를 포함하지 않는 closed subset이고, 그 여집합 위에서 $\rho$는 isomorphism이다. 이로부터 $T_0$이 open이고 $T_0$ 위에서 $\rho$가 isomorphism임을 얻는다. 

$\rho_{T'}$이 isomorphism이라 하면 임의의 $t'\in T'$에 대하여 $\rho_{u(t')}$을 $\kappa(t')$으로 base change한 것이 isomorphism이고, field extension은 faithfully flat이므로 $\rho_{u(t')}$도 isomorphism이다. 즉 $u(t')\in T_0$이다. 
:::

::: 정리 16
$S$가 Noetherian scheme이고, $X\subseteq\mathbb{P}^N_S$가 $S$ 위에서 flat인 closed subscheme, $Y\subseteq\mathbb{P}^{N'}_S$가 locally closed subscheme이라 하자. $X\times_SY$를 Segre embedding에 의하여 projective space의 locally closed subscheme으로 본다. 

1. $T\mapsto\Hom_T(X_T,Y_T)$는 $S$-scheme $\operatorname{Hom}_S(X,Y)$로 represent된다. 이는 $\coprod_P\operatorname{Hilb}^P(X\times_SY/S)$의 open subscheme이다. 
2. $Y$도 closed이고 $S$ 위에서 flat이면, $T$에 $T$-isomorphism $X_T\rightarrow Y_T$들의 집합을 대응시키는 functor는 $S$-scheme $\operatorname{Isom}_S(X,Y)$로 represent된다. 이는 $\coprod_P\operatorname{Hilb}^P(X\times_SY/S)$의 open subscheme이다. 

특히 두 scheme은 모두 $S$ 위에서 separated이고 locally of finite type이며, 고정된 $P$에 해당하는 부분은 quasi-projective이다. 
:::
::: 증명
$T$-morphism $\psi:X_T\rightarrow Y_T$의 graph $\Gamma_\psi\subseteq X_T\times_TY_T$는 $Y_T\rightarrow T$가 separated이므로 closed이고, $X_T$와 isomorphic하므로 $T$ 위에서 flat이고 proper이다. 그 fiber들의 Hilbert polynomial은 $T$ 위에서 locally constant이므로 $\Gamma_\psi$는 $\coprod_P\operatorname{Hilb}^P(X\times_SY/S)$의 $T$-point이다. 역으로 이 Hilbert scheme의 $T$-point $Z$가 어떤 $\psi$의 graph인 것은 $\pr_1:Z\rightarrow X_T$가 isomorphism인 것과 동치이고, 이 때 $\psi=\pr_2\circ\pr_1^{-1}$로 유일하게 결정된다. Universal family에 [보조정리 15](#lem15){: data-lid="443pr" }를 적용하면 이는 open condition이다. 2에서는 $\pr_2:Z\rightarrow Y_T$도 isomorphism일 것을 요구하면 된다. 마지막 주장은 [정리 11](#thm11){: data-lid="rex9c" }에서 나온다. 
:::

$\operatorname{Isom}_S(X,Y)$는 일반적으로 무한히 많은 Hilbert polynomial에 걸쳐 있다. 가령 타원곡선 $E$에 대하여 $E\times E$의 automorphism group은 $\GL(2;\mathbb{Z})$를 포함하므로 $\operatorname{Isom}(E\times E,E\times E)$는 무한히 많은 connected component를 갖고 finite type이 아니다. Isomorphism이 주어진 embedding의 $\mathcal{O}(1)$을 보존하면 이러한 일은 일어나지 않는다. 

::: 따름정리 17
[정리 16](#thm16){: data-lid="py131" }의 2의 상황에서, $S$의 임의의 geometric point $\bar{s}$와 임의의 isomorphism $\psi:X_{\bar{s}}\rightarrow Y_{\bar{s}}$에 대하여 $\psi^\ast\mathcal{O}_{Y_{\bar{s}}}(1)\cong\mathcal{O}_{X_{\bar{s}}}(1)$이라 하자. 그럼 $\operatorname{Isom}_S(X,Y)$는 $S$ 위에서 quasi-projective이다. 
:::
::: 증명
$\psi$의 graph를 $X_{\bar{s}}$와 identify하면 Segre embedding의 $\mathcal{O}(1)$은 $\mathcal{O}_{X_{\bar{s}}}(1)\otimes\psi^\ast\mathcal{O}_{Y_{\bar{s}}}(1)\cong\mathcal{O}_{X_{\bar{s}}}(2)$로 제한된다. 따라서 graph의 Hilbert polynomial은 $n\mapsto P_{\bar{s}}(2n)$이고, 여기서 $P_{\bar{s}}$는 $X_{\bar{s}}$의 Hilbert polynomial이다. $X$가 $S$ 위에서 flat이고 $S$가 Noetherian이므로 $P_{\bar{s}}$는 유한개이다. 즉 $\operatorname{Isom}_S(X,Y)$는 유한개의 $\operatorname{Hilb}^P(X\times_SY/S)$의 disjoint union의 open subscheme이다. 
:::

이를 곡선에 적용하자. $\pi:\mathcal{C}\rightarrow S$와 $\pi':\mathcal{C}'\rightarrow S$가 genus $g\geq2$인 nodal curve의 family이고, 어떤 $n\geq1$에 대하여 $\omega_\pi^{\otimes n}$과 $\omega_{\pi'}^{\otimes n}$이 $S$에서 local하게 $\mathcal{C}$와 $\mathcal{C}'$의 projective space로의 closed embedding을 정의한다 하자. Smooth curve의 family에서는 [§Cohomology와 base change, ⁋정리 13](/ko/math/moduli_of_curves/cohomology_and_base_change#thm13){: data-lid="uqmlm" }에 의하여, stable curve의 family에서는 [§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="7lwnk" }에 의하여 $n=3$이면 된다. 임의의 isomorphism은 relative dualizing sheaf를 보존하므로 [따름정리 17](#cor17){: data-lid="ysxpi" }의 가정이 만족된다. Isomorphism들의 functor는 $S$ 위에서 local하게 정의되므로, 각각의 open subset 위에서 얻은 scheme을 붙여 $S$ 위에서 separated이고 finite type인 $\operatorname{Isom}_S(\mathcal{C},\mathcal{C}')$을 얻는다. 특히 곡선 $C$ 하나에 대하여 automorphism들의 functor는 finite type인 group scheme $\rAut(C)$로 represent된다. 

---

**참고문헌**

**[Har]** R. Hartshorne, *Algebraic geometry*, Springer, 1977.  
**[Mum]** D. Mumford, *Lectures on curves on an algebraic surface*, Princeton University Press, 1966.  
**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*, American Mathematical Society, 2005.
