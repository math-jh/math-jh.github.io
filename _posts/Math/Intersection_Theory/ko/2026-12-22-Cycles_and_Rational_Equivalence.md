---
title: "Cycle과 rational equivalence"
description: "Field 위의 finite type scheme에서 cycle과 Chow group을 정의한다. Order를 length로 정의하고 normalization을 이용한 정의와 일치함을 보인 뒤, proper pushforward가 rational equivalence를 보존한다는 것을 증명한다."
excerpt: "Length로 정의한 order, scheme의 fundamental cycle, proper pushforward와 degree"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/cycles_and_rational_equivalence
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 1

published: false
---

우리는 [\[대수다양체\] §저우 군](/ko/math/algebraic_varieties/chow_groups){: data-lid="bj6z4" }에서 variety 위의 cycle들을 rational equivalence로 나누어 Chow group을 정의하였다. 그 글에서는 proper pushforward와 flat pullback이 Chow group 위에 정의된다는 것을 증명 없이 받아들였는데, 앞으로 우리가 다룰 정리들은 모두 이 두 연산에 의존하므로 우리는 이를 증명하는 것에서부터 시작한다. 또, subvariety들의 교차나 morphism의 fiber는 일반적으로 variety가 아니므로, 이들을 다루기 위해서는 Chow group을 임의의 scheme 위에서 정의해 두어야 한다. 

이제부터 $\mathbb{K}$는 algebraically closed field이고, 별다른 언급이 없는 한 scheme은 모두 $\mathbb{K}$ 위의 separated finite type scheme이다. *Variety*는 integral scheme을, scheme $X$의 *subvariety*는 $X$의 integral closed subscheme을 뜻하며, variety $X$의 function field를 $K(X)$로 적는다. Subvariety $V\subseteq X$의 generic point를 $\eta_V$라 할 때 $\mathcal{O}_{X,V}=\mathcal{O}_{X,\eta_V}$로 적는다. 

## Length로 정의한 order

기존의 정의에서 principal cycle의 계수는 normalization 위의 valuation으로 주어졌다. ([\[대수다양체\] §저우 군, ⁋정의 2](/ko/math/algebraic_varieties/chow_groups#def2){: data-lid="zvfgr" }) 반면 scheme의 component가 갖는 중복도는 local ring의 length로 주어지므로, 이 둘을 함께 다루기 위해서는 order 또한 length로 나타내는 것이 편리하다. 우선 다음 보조정리를 증명하자. 

::: 보조정리 1
$1$차원 이하의 Noetherian local ring $(A,\mathfrak{m})$과, $\mathfrak{m}$이 아닌 어떠한 prime ideal에도 속하지 않는 $a\in A$를 고정하자. 그럼 임의의 finitely generated $A$-module $M$에 대하여 $M/aM$과 $\ker(a:M\rightarrow M)$은 모두 유한한 length를 갖는다. 이제 

$$e_A(a,M)=\length(M/aM)-\length(\ker(a:M\rightarrow M))$$

으로 정의하면 다음이 성립한다. 

1. Short exact sequence $0\rightarrow M'\rightarrow M\rightarrow M''\rightarrow 0$에 대하여 $e_A(a,M)=e_A(a,M')+e_A(a,M'')$이다. 
2. $M$이 유한한 length를 갖는다면 $e_A(a,M)=0$이다.
3. $b\in A$ 또한 $\mathfrak{m}$이 아닌 어떠한 prime ideal에도 속하지 않는다면 $e_A(ab,M)=e_A(a,M)+e_A(b,M)$이다.
4. 다음의 식

    $$e_A(a,M)=\sum_{\mathfrak{p}\neq\mathfrak{m}}\length_{A_\mathfrak{p}}(M_\mathfrak{p})\cdot\length(A/(\mathfrak{p}+aA))$$

    이 성립한다. 여기서 합은 $\mathfrak{m}$이 아닌 $A$의 prime ideal들에 대한 것이다. 
:::
::: 증명
$M/aM$과 $\ker(a:M\rightarrow M)$은 모두 $a$에 의하여 annihilate되고, $a$를 포함하는 prime ideal은 $\mathfrak{m}$뿐이므로 이들은 유한한 length를 갖는다. ([\[가환대수학\] §조르당-횔더 정리, ⁋따름정리 6](/ko/math/commutative_algebra/Jordan-Holder_theorem#cor6){: data-lid="6nrxe" }) 

1. 주어진 short exact sequence에서 자기 자신으로의, $a$를 곱하는 morphism에 snake lemma를 적용하면 ([\[호몰로지 대수학\] §Diagram chasing, ⁋정리 6](/ko/math/homological_algebra/diagram_chasing#thm6){: data-lid="usp5j" }) 세 module의 kernel들과 cokernel들을 잇는 exact sequence를 얻는다. $M'\rightarrow M$이 단사이고 $M\rightarrow M''$이 전사이므로 이 sequence는 양 끝에 $0$을 붙여도 exact이고, exact sequence에서 length의 alternating sum은 $0$이므로 원하는 식을 얻는다. 
2. Exact sequence 

    $$0\rightarrow\ker(a:M\rightarrow M)\rightarrow M\overset{a}{\rightarrow}M\rightarrow M/aM\rightarrow0$$

    에서 가운데의 두 항이 같은 length를 가지므로 나머지 두 항의 length도 같다. 
3. 다음의 sequence

    $$0\rightarrow\ker(a)\rightarrow\ker(ab)\overset{a}{\rightarrow}\ker(b)\rightarrow M/aM\overset{b}{\rightarrow}M/abM\rightarrow M/bM\rightarrow0$$

    을 생각하자. 여기서 kernel은 모두 $M$ 위에서의 곱셈의 kernel이고, 가운데의 $\ker(b)\rightarrow M/aM$은 inclusion과 quotient의 합성이다. $\ker(b)$의 원소 가운데 $aM$에 속하는 것은 $bax=0$을 만족하는 $x$에 대한 $ax$들이므로 이 sequence는 $\ker(b)$에서 exact이고, $bx\in abM$인 것은 $x\in aM+\ker(b)$인 것과 동치이므로 $M/aM$에서도 exact이다. 나머지 위치에서 exact인 것은 정의에서 바로 나온다. 이제 length의 alternating sum을 취하면 된다. 
4. $M$의 filtration $0=M_0\subseteq M_1\subseteq\cdots\subseteq M_n=M$을 $M_k/M_{k-1}\cong A/\mathfrak{p}_k$이고 각각의 $\mathfrak{p}_k$가 prime ideal이도록 잡자. ([\[가환대수학\] §동반소아이디얼, ⁋보조정리 6](/ko/math/commutative_algebra/associated_primes#lem6){: data-lid="b3225" }) 첫째 결과에 의하여 $e_A(a,M)=\sum_ke_A(a,A/\mathfrak{p}_k)$이다. $\mathfrak{p}_k=\mathfrak{m}$인 항은 둘째 결과에 의하여 $0$이고, $\mathfrak{p}_k\neq\mathfrak{m}$이면 $a\not\in\mathfrak{p}_k$이므로 integral domain $A/\mathfrak{p}_k$ 위에서 $a$를 곱하는 morphism은 단사이고 $e_A(a,A/\mathfrak{p}_k)=\length(A/(\mathfrak{p}_k+aA))$이다. 

    남은 것은 $\mathfrak{p}\neq\mathfrak{m}$에 대하여 $\mathfrak{p}_k=\mathfrak{p}$인 $k$의 개수가 $\length_{A_\mathfrak{p}}(M_\mathfrak{p})$인 것이다. $A$가 $1$차원 이하이므로 $\mathfrak{m}$이 아닌 서로 다른 두 prime ideal은 한쪽이 다른 쪽에 포함되지 않고, $\mathfrak{m}$ 또한 $\mathfrak{p}$에 포함되지 않는다. 따라서 $\mathfrak{p}_k\neq\mathfrak{p}$이면 $(A/\mathfrak{p}_k)_\mathfrak{p}=0$이다. 한편 $(A/\mathfrak{p})_\mathfrak{p}$는 $A_\mathfrak{p}$의 residue field이므로 length가 $1$이다. 위의 filtration을 $\mathfrak{p}$에서 localize하면 원하는 개수를 얻는다. 
:::

$1$차원 Noetherian local domain $A$에서는 $0$이 아닌 모든 원소가 보조정리의 조건을 만족하고, $a\neq 0$에 대하여 $e_A(a,A)=\length(A/aA)$이다. 셋째 결과에 의하여 이는 곱을 합으로 보내므로, $\Frac(A)$의 $0$이 아닌 원소 $a/b$에 대하여 

$$\ord_A(a/b)=\length(A/aA)-\length(A/bA)$$

으로 정의하면 이는 분수의 표현에 의존하지 않고, group homomorphism $\ord_A:\Frac(A)^\times\rightarrow\mathbb{Z}$가 된다. 

::: 정의 2
Variety $W$와 $\dim V=\dim W-1$인 subvariety $V\subseteq W$에 대하여, 유리함수 $r\in K(W)^\times$의 $V$를 따른 *order*를 $\ord_V(r)=\ord_{\mathcal{O}_{W,V}}(r)$로 정의한다. 
:::

$\dim V=\dim W-1$인 것은 $\mathcal{O}_{W,V}$가 $1$차원인 것과 같으므로 ([\[가환대수학\] §뇌터 정규화, ⁋정리 4](/ko/math/commutative_algebra/noether_normalization#thm4){: data-lid="6djfl" }) 이 정의는 의미를 갖는다. 고정된 $r$에 대하여 $\ord_V(r)\neq0$인 $V$는 유한히 많다. $W$를 유한 개의 affine open subset들로 덮으면, 그 가운데 하나인 $U=\Spec C$ 위에서 $r=a/b$로 적었을 때 $U$와 만나면서 $\ord_V(r)\neq 0$인 $V$는 $ab$를 포함하는 $C$의 codimension $1$ prime ideal에 대응되고, 이는 $(ab)$를 포함하는 prime ideal들 가운데 minimal한 것이기 때문이다. 

이제 이 정의가 기존의 정의와 일치한다는 것을 증명하자. 기존의 정의는 $W$의 normalization을 사용하므로 우선 다음이 필요하다. 

::: 보조정리 3
Integral domain $A$가 finitely generated $\mathbb{K}$-algebra이고 $L$이 $K=\Frac(A)$의 finite extension이라 하자. 그럼 $L$에서의 $A$의 integral closure는 finitely generated $A$-module이다. 
:::
::: 증명
Noether normalization에 의하여 $A$는 어떠한 polynomial ring $P=\mathbb{K}[\x_1,\ldots,\x_d]$를 subring으로 포함하고 finitely generated $P$-module이다. ([\[스킴\] §차원, ⁋정리 9](/ko/math/scheme_theory/dimension#thm9){: data-lid="5c4xi" }) $A$가 $P$ 위에서 integral이므로 $L$에서의 $A$의 integral closure와 $P$의 integral closure는 같고, $L$은 $F=\Frac(P)$의 finite extension이다. 따라서 $A=P$, $K=F$인 경우만 보이면 충분하다. $P$는 unique factorization domain이므로 normal이고, $L/F$가 separable이라면 주장은 [\[대수적 정수론\] §수체와 정수환, ⁋정리 8](/ko/math/algebraic_number_theory/number_fields#thm8){: data-lid="m50t6" }이다. 

문제가 되는 것은 $\operatorname{char}\mathbb{K}=p>0$이고 $L/F$가 separable이 아닌 경우이다. $F$의 algebraic closure $\overline{F}$ 안에서 $L$을 포함하는 finite quasi-Galois extension $L'/F$를 잡고, $F$를 고정하는 $L'$의 automorphism들의 group을 $\Gamma$, $\Gamma$에 의해 고정되는 원소들의 field를 $F'$이라 하자. $P$가 Noetherian이므로 $L$ 대신 $L'$에서의 integral closure가 finitely generated인 것을 보이면 충분하다. $L'/F'$은 separable이다. ([\[체론\] §갈루아 확장, ⁋정리 8](/ko/math/field_theory/galois_extension#thm8){: data-lid="r15ke" }) 

이제 $F'/F$를 살펴보자. $F'$의 원소 $x$의 $F$ 위에서의 conjugate은 $\Gamma$에 의한 $x$의 image들이므로 ([\[체론\] §갈루아 확장, ⁋따름정리 6](/ko/math/field_theory/galois_extension#cor6){: data-lid="1x67a" }) $x$ 자신뿐이고, 따라서 $x$의 minimal polynomial은 하나의 해만을 갖는다. Irreducible polynomial은 separable irreducible polynomial $g$에 대하여 $g(\x^{p^e})$의 꼴이므로 $g$는 일차식이고, $x^{p^e}\in F$이다. $F'$은 $F$ 위에서 유한 개의 원소로 생성되므로 $p$의 적당한 거듭제곱 $q$가 존재하여 $F'$의 모든 원소의 $q$제곱이 $F$에 속한다. $\mathbb{K}$는 algebraically closed이므로 $P$의 원소의 $q$제곱근은 $P'=\mathbb{K}[\x_1^{1/q},\ldots,\x_d^{1/q}]$에 속하고, 따라서 $F'\subseteq\Frac(P')$이다. $P'$은 polynomial ring이므로 normal이고, $F'$의 원소 가운데 $P$ 위에서 integral인 것은 모두 $P'$에 속한다. $P'$은 rank $q^d$의 free $P$-module이고 $P$는 Noetherian이므로, $F'$에서의 $P$의 integral closure $P''$은 finitely generated $P$-module이다. 

$P''$은 fraction field가 $F'$인 Noetherian normal domain이고 $L'/F'$은 finite separable extension이므로, 앞의 경우에서와 같이 $L'$에서의 $P''$의 integral closure는 finitely generated $P''$-module이다. 이는 $L'$에서의 $P$의 integral closure와 같고, $P''$이 finitely generated $P$-module이므로 원하는 결과를 얻는다. 
:::

두 정의를 비교하기 위해서는 normalization의 valuation을 $A$ 위에서의 length로 나타내야 한다. 이를 위해, $1$차원 Noetherian local domain $A$와 $K=\Frac(A)$ 위의 유한차원 벡터공간 $E$에 대하여, $E$를 $K$ 위에서 생성하는 finitely generated $A$-submodule $M\subseteq E$를 $E$의 *lattice*라 부르자. 

::: 보조정리 4
$1$차원 Noetherian local domain $A$의 fraction field $K$가 무한집합이라 하고, $E$를 유한차원 $K$-벡터공간이라 하자. $E$의 두 lattice $M,M'$에 대하여 $M/(M\cap M')$과 $M'/(M\cap M')$은 유한한 length를 갖는다. 이제 

$$\ell(M,M')=\length(M/(M\cap M'))-\length(M'/(M\cap M'))$$

으로 정의하면, 임의의 lattice $M$과 $g\in\GL(E)$에 대하여 

$$\ell(M,gM)=\ord_A(\det g)$$

가 성립한다. 
:::
::: 증명
$M'$이 $E$를 생성하고 $M$이 finitely generated이므로 $aM\subseteq M'$인 $0\neq a\in A$가 존재한다. 그럼 $M/(M\cap M')$은 $M/aM$의 quotient이므로 [보조정리 1](#lem1){: data-lid="p4zpq" }에 의하여 유한한 length를 갖는다. 또 $M\cap M'$은 $aM$을 포함하고 finitely generated이므로 다시 $E$의 lattice이다. 

$M\cap M'$에 포함되는 임의의 lattice $N$에 대하여 $\ell(M,M')=\length(M/N)-\length(M'/N)$이다. 세 lattice $M,M',M''$이 주어졌을 때 이들의 교집합을 $N$으로 두면 $\ell(M,M')+\ell(M',M'')=\ell(M,M'')$을 얻는다. 또 $g$는 $A$-module의 isomorphism $M\cong gM$을 주므로 $\ell(gM,gM')=\ell(M,M')$이다. 이제 

$$\ell(M',gM')=\ell(M',M)+\ell(M,gM)+\ell(gM,gM')=\ell(M,gM)$$

이므로 $\ell(M,gM)$은 $M$에 의존하지 않고, 이를 $\delta(g)$로 적으면 

$$\delta(gh)=\ell(M,gM)+\ell(gM,ghM)=\delta(g)+\delta(h)$$

이므로 $\delta:\GL(E)\rightarrow\mathbb{Z}$는 group homomorphism이다. $E=K^n$이라 하자. $\GL(E)$는 하나의 성분을 제외하고는 $1$인 대각행렬들과, $1\leq i\neq j\leq n$과 $c\in K$에 대하여 $j$번째 행의 $c$배를 $i$번째 행에 더하는 기본행렬 $e_{ij}(c)$들로 생성되므로, 이들에 대해서만 주장을 확인하면 된다. $M=A^n$으로 두고 대각행렬의 $1$이 아닐 수 있는 성분을 $a\in A$라 하면 $M/gM\cong A/aA$이므로 $\delta(g)=\ord_A(a)$이고, 이러한 행렬들의 inverse를 곱하여 일반적인 대각행렬에 대한 주장을 얻는다. 한편 $i$번째 성분이 $u$이고 나머지가 $1$인 대각행렬을 $d$라 하면 

$$d\cdot e_{ij}(c)\cdot d^{-1}\cdot e_{ij}(c)^{-1}=e_{ij}((u-1)c)$$

이다. $K$가 무한집합이므로 $u\neq0,1$인 $u\in K$가 존재하고, 따라서 모든 기본행렬은 이러한 commutator이다. $\mathbb{Z}$가 abelian이므로 $\delta(e_{ij}(c))=0=\ord_A(1)$이다. 
:::

이제 두 정의의 비교는 다음 명제의 특수한 경우로 얻어진다. 

::: 명제 5
Variety $W$와 $\dim V=\dim W-1$인 subvariety $V$에 대하여 $A=\mathcal{O}_{W,V}$, $K=K(W)$라 하고, degree가 유한한 extension $L/K$에서의 $A$의 integral closure를 $B$라 하자. 그럼 $B$의 maximal ideal $\mathfrak{q}$는 유한히 많고 각각의 $B_\mathfrak{q}$는 discrete valuation ring이다. 뿐만 아니라, 그 valuation을 $v_\mathfrak{q}$라 하면 임의의 $r\in L^\times$에 대하여 다음의 식

$$\sum_\mathfrak{q}[\kappa(\mathfrak{q}):\kappa(V)]\cdot v_\mathfrak{q}(r)=\ord_V(N_{L/K}(r))$$

이 성립한다. 여기서 $\kappa(V)=K(V)$는 $A$의 residue field이고, $N_{L/K}(r)$은 $r$을 곱하는 $K$-linear map $L\rightarrow L$의 행렬식이다. ([\[다중선형대수학\] §노름과 대각합, ⁋정의 1](/ko/math/multilinear_algebra/norms_and_traces#def1){: data-lid="seykx" })
:::
::: 증명
$A$는 finitely generated $\mathbb{K}$-algebra인 integral domain의 localization이고 integral closure는 localization과 교환하므로 ([\[가환대수학\] §정수적 확장, ⁋명제 12](/ko/math/commutative_algebra/integral_extension#prop12){: data-lid="npgtu" }) [보조정리 3](#lem3){: data-lid="g8olm" }에 의하여 $B$는 finitely generated $A$-module이다. $B$의 maximal ideal들은 정확히 $A$의 maximal ideal $\mathfrak{m}$ 위에 놓이는 prime ideal들이고 ([\[가환대수학\] §정수적 확장과 아이디얼, ⁋따름정리 3](/ko/math/commutative_algebra/lying_over_and_going_up#cor3){: data-lid="vsc6k" }) 이들은 Artinian ring $B/\mathfrak{m}B$의 prime ideal들에 대응되므로 유한히 많다. $B$는 $1$차원 Noetherian normal domain이므로 각각의 $B_\mathfrak{q}$는 discrete valuation ring이다. ([\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="lec7q" }) 

이제 식을 증명하자. $L^\times$의 모든 원소는 $B$의 $0$이 아닌 두 원소의 비로 나타나고 양변은 모두 $r$에 대한 group homomorphism이므로, $0\neq r\in B$인 경우만 보이면 된다. $L$의 모든 원소가 $K$ 위에서 algebraic이므로 $B$는 $L$을 $K$ 위에서 생성하고, 따라서 $B$는 $K$-벡터공간 $L$의 lattice이다. $r$을 곱하는 $L$의 automorphism에 [보조정리 4](#lem4){: data-lid="tjioj" }를 적용하면 우변은 $\ell(B,rB)=\length_A(B/rB)$이다. 

한편 $B/rB$는 유한한 length를 갖는 $B$-module이므로 $B/rB\cong\bigoplus_\mathfrak{q}B_\mathfrak{q}/rB_\mathfrak{q}$이다. ([\[가환대수학\] §조르당-횔더 정리, ⁋정리 3](/ko/math/commutative_algebra/Jordan-Holder_theorem#thm3){: data-lid="3lua3" }) $B_\mathfrak{q}$의 maximal ideal의 거듭제곱들이 만드는 $B_\mathfrak{q}/rB_\mathfrak{q}$의 filtration은 길이가 $v_\mathfrak{q}(r)$이고 그 quotient는 모두 $\kappa(\mathfrak{q})$이다. $\kappa(\mathfrak{q})$의 $A$-module로서의 length는 $[\kappa(\mathfrak{q}):\kappa(V)]$이므로 좌변 또한 $\length_A(B/rB)$이다. 
:::

$L=K$인 경우를 생각하면 $B$는 $W$의 normalization을 $V$ 위에서 localize한 것이고 $N_{L/K}(r)=r$이므로, 위의 명제는 [정의 2](#def2){: data-lid="hgo4w" }의 $\ord_V(r)$이 [\[대수다양체\] §저우 군](/ko/math/algebraic_varieties/chow_groups){: data-lid="81wif" }의 $v_V(r)$과 같다는 것을 말해준다. 다음 두 예시에서 이를 직접 확인할 수 있다. 

::: 예시 6
1. Cuspidal curve $W=\Spec\mathbb{K}[t^2,t^3]$과 원점 $V$를 생각하자. $A=\mathcal{O}_{W,V}$의 normalization은 $\mathbb{K}[t]_{(t)}$이고, $t=t^3/t^2$의 $t=0$에서의 valuation은 $1$이다. 한편 $\mathbb{K}[t^2,t^3]$은 $1,t^2,t^3,t^4,\ldots$를 basis로 가지므로 $A/t^3A$는 $1,t^2,t^4$를, $A/t^2A$는 $1,t^3$의 image를 basis로 갖는다. 따라서 

    $$\ord_V(t)=\length(A/t^3A)-\length(A/t^2A)=3-2=1$$

    이다. 
2. $\operatorname{char}\mathbb{K}\neq2$라 하고 nodal curve $W=\Spec\mathbb{K}[\x,\y]/(\y^2-\x^3-\x^2)$과 원점 $V$를 생각하자. $t=\y/\x$라 하면 $\x=t^2-1$, $\y=t(t^2-1)$이고 normalization은 $\Spec\mathbb{K}[t]$이며, 원점 위의 두 점은 $t=1$과 $t=-1$이다. 유리함수 $t-1=(\y-\x)/\x$의 valuation은 이 두 점에서 각각 $1$과 $0$이므로 그 합은 $1$이다. 한편 $A=\mathcal{O}_{W,V}$에서 $A/\x A\cong\mathbb{K}[\y]/(\y^2)$이고, $\y=\x$를 대입하면 $A/(\y-\x)A\cong\mathbb{K}[\x]/(\x^3)$이다. 따라서 

    $$\ord_V(t-1)=\length(A/(\y-\x)A)-\length(A/\x A)=3-2=1$$

    이다. 이 때 $t-1$은 $A$의 원소가 아니지만 그 order는 양수이다. 
:::

## Scheme의 cycle

이제 임의의 scheme 위에서 Chow group을 정의한다. Cycle과 principal cycle은 모두 subvariety들만으로 정의되므로 정의는 variety의 경우와 다르지 않다. 

::: 정의 7
Scheme $X$에 대하여, $X$의 $k$차원 subvariety들로 생성된 free abelian group을 $Z_k(X)$라 하고 그 원소를 *$k$-cycle*이라 부른다. $(k+1)$차원 subvariety $W\subseteq X$와 $r\in K(W)^\times$에 대하여 

$$\divisor(r)=\sum_V\ord_V(r)[V]\in Z_k(X)$$

라 하자. 여기서 합은 $W$의 $k$차원 subvariety들에 대한 것이다. 이러한 $\divisor(r)$들의 유한합인 cycle은 *rationally equivalent to $0$*이라 하고, 이들이 이루는 subgroup으로 $Z_k(X)$를 나눈 group을 $A_k(X)$로 적는다. $Z_\ast(X)=\bigoplus_kZ_k(X)$, $A_\ast(X)=\bigoplus_kA_k(X)$로 적는다. 
:::

$\divisor(r)$들의 정수계수 일차결합이 아니라 합만을 생각해도 되는 것은 $-\divisor(r)=\divisor(r^{-1})$이기 때문이다. [명제 5](#prop5){: data-lid="zhkci" }에 의하여 $X$가 variety라면 이는 기존의 Chow group과 같다. 

$X$의 subvariety들은 모두 reduced이므로 $X$의 subvariety와 $X_\red$의 subvariety는 같고, 따라서 $A_k(X)=A_k(X_\red)$이다. 즉 $X$의 nilpotent들은 Chow group 자체에는 영향을 주지 않으며, 다음의 정의를 통해 $X$가 결정하는 특정한 원소에 반영된다. 

::: 정의 8
Scheme $X$의 irreducible component들에 reduced structure를 준 것을 $X_1,\ldots,X_m$이라 하고 $X_i$의 generic point를 $\xi_i$라 하자. Artinian ring $\mathcal{O}_{X,\xi_i}$의 length $m_i=\length(\mathcal{O}_{X,\xi_i})$를 $X_i$의 $X$에서의 *중복도<sub>multiplicity</sub>*라 부르고, 다음의 식

$$[X]=\sum_{i=1}^mm_i[X_i]\in Z_\ast(X)$$

으로 정의된 cycle을 $X$의 *fundamental cycle<sub>기본 순환</sub>*이라 부른다. Closed subscheme $Y\subseteq X$에 대해서는 $[Y]$를 $Z_\ast(X)$의 원소로 본다. 
:::

$\dim X=n$이면 $X$는 $(n+1)$차원 subvariety를 갖지 않으므로 $A_n(X)=Z_n(X)$이고, 이는 $X$의 $n$차원 irreducible component들로 생성된 free abelian group이다. 

모든 irreducible component가 $n$차원인 scheme을 *pure dimension $n$*이라 하자. 다음 명제는 effective Cartier divisor의 fundamental cycle이 component별로 계산된다는 것으로, flat pullback과 divisor와의 교차를 다룰 때 거듭 사용한다. 

::: 명제 9
Pure dimension $n$인 scheme $X$의 irreducible component $X_1,\ldots,X_m$과 이들의 중복도 $m_1,\ldots,m_m$, 그리고 $X$의 effective Cartier divisor $D$가 주어졌다 하자. 그럼 각각의 $D\cap X_i$는 공집합이거나 variety $X_i$의 effective Cartier divisor이고, 다음의 식

$$[D]=\sum_{i=1}^mm_i[D\cap X_i]$$

이 $Z_{n-1}(X)$에서 성립한다. 
:::
::: 증명
$D$의 local equation $a$는 non-zerodivisor이므로 어떠한 minimal prime에도 속하지 않는다. ([\[가환대수학\] §동반소아이디얼, ⁋정리 7](/ko/math/commutative_algebra/associated_primes#thm7){: data-lid="ge9sb" }) 따라서 $a$의 $X_i$로의 restriction은 $0$이 아니고, $X_i$가 integral이므로 이는 다시 non-zerodivisor이다. 이로부터 첫째 주장을 얻는다. 

이제 $D$의 irreducible component $V$와 $A=\mathcal{O}_{X,V}$를 생각하자. $D$의 모든 irreducible component는 $X$에서 codimension $1$을 가지므로 ([\[스킴\] §인자와 선형계, ⁋명제 3](/ko/math/scheme_theory/divisors_and_linear_systems#prop3){: data-lid="mvuri" }) $A$는 $1$차원이다. $V$를 포함하는 어떤 $X_i$에 대하여 $V$는 $X_i$에서 codimension $1$이고, 따라서 $\dim V=n-1$이다. 즉 양변은 모두 $Z_{n-1}(X)$에 속한다. $V$가 $D$의 irreducible component이므로 $A$에서 $a$를 포함하는 prime ideal은 $\mathfrak{m}$뿐이고, 좌변에서의 $[V]$의 계수는 [보조정리 1](#lem1){: data-lid="akl23" }에 의하여 

$$\length(A/aA)=e_A(a,A)=\sum_{\mathfrak{p}\neq\mathfrak{m}}\length(A_\mathfrak{p})\cdot\length(A/(\mathfrak{p}+aA))$$

이다. $A$의 $\mathfrak{m}$이 아닌 prime ideal $\mathfrak{p}$들은 $V$를 포함하는 irreducible component $X_i$들에 대응되며, 이 때 $\length(A_\mathfrak{p})=m_i$이고 $A/\mathfrak{p}=\mathcal{O}_{X_i,V}$이므로 $\length(A/(\mathfrak{p}+aA))$는 $[D\cap X_i]$에서의 $[V]$의 계수이다. 거꾸로 $D\cap X_i$의 irreducible component는 모두 $n-1$차원이고 $\dim D=n-1$이므로 $D$의 irreducible component이다. 따라서 두 cycle의 계수가 모두 같다. 
:::

Variety $W$ 위에서 regular function $a\neq0$이 주어지면, 정의에 의하여 $Z(a)$의 fundamental cycle은 $\divisor(a)$이다. 즉 [명제 9](#prop9){: data-lid="ocgw6" }는 $X$가 variety가 아닐 때 $\divisor(a)$의 역할을 하는 cycle을 계산하는 식이다. 

## Proper pushforward

Proper morphism $\varphi:X\rightarrow Y$와 subvariety $V\subseteq X$에 대하여 $\varphi(V)$는 $Y$의 닫힌집합이고, reduced structure를 주면 $Y$의 subvariety이다. 기존 글에서와 같이 

$$\varphi_\ast[V]=\begin{cases}[K(V):K(\varphi(V))]\cdot[\varphi(V)]&\text{if $\dim\varphi(V)=\dim V$}\\0&\text{if $\dim\varphi(V)<\dim V$}\end{cases}$$

으로 두고 이를 linear하게 확장하여 $\varphi_\ast:Z_k(X)\rightarrow Z_k(Y)$를 정의한다. Extension degree의 곱셈성에 의하여, 또 다른 proper morphism $\psi:Y\rightarrow Z$에 대하여 $(\psi\circ\varphi)_\ast=\psi_\ast\circ\varphi_\ast$이다. 

이것이 Chow group 위에 정의되기 위해서는 $\varphi_\ast\divisor(r)$이 rationally equivalent to $0$이어야 하는데, 우리는 이 cycle을 직접 계산할 것이다. $\varphi$가 finite morphism이라면 이는 [명제 5](#prop5){: data-lid="c5wrr" }에서 곧바로 따라오지만 일반적인 proper morphism은 양의 차원의 fiber를 가질 수 있으므로, 우리는 local ring들의 integral closure 대신 $K(X)$의 discrete valuation ring들을 비교한다. 이를 위해 두 local ring $A\subseteq R$에 대하여 $\mathfrak{m}_R\cap A=\mathfrak{m}_A$이면 $R$이 $A$를 *dominate*한다고 하자. 

::: 보조정리 10
Variety들 사이의 전사 proper morphism $\varphi:X\rightarrow Y$와 점 $y\in Y$에 대하여 다음의 둘 중 하나가 성립한다 하자. 

- $\dim X=\dim Y$이고 $y$의 closure가 $Y$에서 codimension $1$이다.
- $\dim X=\dim Y+1$이고 $y$가 $Y$의 generic point이다. 

$\mathcal{O}_{Y,y}$를 dominate하고 fraction field가 $L=K(X)$인 discrete valuation ring들의 집합을 $\mathcal{R}_y$라 하고, $R\in\mathcal{R}_y$의 residue field와 valuation을 각각 $\kappa(R)$과 $v_R$이라 하자. 그럼 임의의 $r\in L^\times$에 대하여, $\varphi_\ast\divisor(r)$에서의 $[\overline{\{y\}}]$의 계수는 

$$\sum_{R\in\mathcal{R}_y}[\kappa(R):\kappa(y)]\cdot v_R(r)$$

이다. 
:::
::: 증명
$n=\dim X$라 하자. 두 경우 모두 $\overline{\{y\}}$는 $n-1$차원이다. $X$의 $n-1$차원 subvariety $V$ 가운데 $\varphi(V)=\overline{\{y\}}$인 것들은 $\varphi(x)=y$이고 $\mathcal{O}_{X,x}$가 $1$차원인 점 $x\in X$에 대응되므로, 구하는 계수는 이러한 $x$들에 대한 합 $\sum_x[\kappa(x):\kappa(y)]\ord_x(r)$이다. $L$에서의 $\mathcal{O}_{X,x}$의 integral closure를 $B_x$라 하면, trivial extension $L/L$에 [명제 5](#prop5){: data-lid="u12av" }를 적용하여 이 합은 

$$\sum_x\sum_{\mathfrak{q}\subseteq B_x}[\kappa(\mathfrak{q}):\kappa(y)]\cdot v_\mathfrak{q}(r)$$

이 된다. 따라서 $(x,\mathfrak{q})\mapsto(B_x)_\mathfrak{q}$가 이러한 쌍들의 집합에서 $\mathcal{R}_y$로의 전단사함수임을 보이면 충분하다. 

우선 $(B_x)_\mathfrak{q}$는 $\mathcal{O}_{X,x}$를 dominate하고, $\varphi(x)=y$이므로 $\mathcal{O}_{X,x}$는 $\mathcal{O}_{Y,y}$를 dominate한다. 따라서 $(B_x)_\mathfrak{q}\in\mathcal{R}_y$이다. 

이제 $R\in\mathcal{R}_y$가 주어졌다 하자. $L=K(X)$이므로 generic point의 inclusion $\Spec L\rightarrow X$와 $\Spec R\rightarrow\Spec\mathcal{O}_{Y,y}\rightarrow Y$가 있고, $\varphi$가 proper이므로 이들을 확장하는 $\Spec R\rightarrow X$가 유일하게 존재한다. ([\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="pifpe" }) $\Spec R$의 closed point의 image를 $x$라 하면 $\varphi(x)=y$이고 $R$은 $\mathcal{O}_{X,x}$를 dominate한다. 거꾸로 $\varphi(x)=y$이고 $R$이 $\mathcal{O}_{X,x}$를 dominate하는 점 $x$는 이러한 확장을 정의하므로, $x$는 $R$로부터 유일하게 결정된다. 만일 $x$가 $X$의 generic point라면 $L=\mathcal{O}_{X,x}\subseteq R$이 되어 모순이므로 $\overline{\{x\}}$는 $n-1$차원 이하이고, $\varphi(\overline{\{x\}})=\overline{\{y\}}$이므로 정확히 $n-1$차원이다. 즉 $\mathcal{O}_{X,x}$는 $1$차원이다. 

$R$은 normal이고 $\mathcal{O}_{X,x}$를 포함하므로 $B_x\subseteq R$이다. $\mathfrak{q}=\mathfrak{m}_R\cap B_x$는 $\mathcal{O}_{X,x}$의 maximal ideal 위에 놓이므로 $B_x$의 maximal ideal이고, $(B_x)_\mathfrak{q}\subseteq R$이다. 그런데 discrete valuation ring $(B_x)_\mathfrak{q}$의 uniformizing parameter를 $m$이라 하면, $(B_x)_\mathfrak{q}$에 속하지 않는 $L$의 원소는 unit $u$와 $k>0$에 대하여 $um^{-k}$의 꼴이므로 ([\[가환대수학\] §정칙국소환, ⁋명제 5](/ko/math/commutative_algebra/regular_local_rings#prop5){: data-lid="ixg4g" }) 이를 포함하는 $L$의 subring은 $m^{-1}$을 포함하여 $L$ 전체가 된다. $R\neq L$이므로 $R=(B_x)_\mathfrak{q}$이다. 이로부터 전사성을 얻는다. 또 $R$이 $x$를 결정하고 $\mathfrak{q}=\mathfrak{m}_R\cap B_x$이므로 위의 함수는 단사이다. 
:::

::: 정리 11
Variety들 사이의 전사 proper morphism $\varphi:X\rightarrow Y$와 $r\in K(X)^\times$에 대하여 다음이 성립한다. 

1. $\dim Y<\dim X$이면 $\varphi_\ast\divisor(r)=0$이다. 
2. $\dim Y=\dim X$이면 $\varphi_\ast\divisor(r)=\divisor(N_{K(X)/K(Y)}(r))$이다. 
:::
::: 증명
$n=\dim X$, $L=K(X)$라 하자. $\varphi_\ast\divisor(r)$은 $(n-1)$-cycle이므로 $\dim Y<n-1$이면 $0$이다. 따라서 $\dim Y$가 $n$ 또는 $n-1$이라 해도 된다. 

우선 둘째 주장을 보이자. $Y$의 $n-1$차원 subvariety의 generic point $y$에 대하여 $A=\mathcal{O}_{Y,y}$라 하고, $K(Y)$의 finite extension $L$에서의 $A$의 integral closure를 $B$라 하자. [보조정리 10](#lem10){: data-lid="tvz57" }과 [명제 5](#prop5){: data-lid="pj3ax" }에 의하여, $B$의 maximal ideal $\mathfrak{q}$에 대한 $B_\mathfrak{q}$들의 집합이 $\mathcal{R}_y$와 같다는 것을 보이면 충분하다. 각각의 $B_\mathfrak{q}$는 $A$를 dominate하므로 $\mathcal{R}_y$에 속한다. 거꾸로 $R\in\mathcal{R}_y$는 normal이고 $A$를 포함하므로 $B$를 포함하고, $\mathfrak{q}=\mathfrak{m}_R\cap B$는 $A$의 maximal ideal 위에 놓이는 maximal ideal이며, [보조정리 10](#lem10){: data-lid="0d52l" }의 증명의 마지막 문단에서와 같은 이유로 $R=B_\mathfrak{q}$이다. 

이제 $\dim Y=n-1$이라 하자. $Y$의 $n-1$차원 subvariety는 $Y$ 자신뿐이므로 $Y$의 generic point $\eta$에 대한 계수만 계산하면 된다. $k=\mathcal{O}_{Y,\eta}=K(Y)$라 하면 $L/k$는 transcendence degree $1$의 finitely generated extension이고, $\mathcal{R}_\eta$는 fraction field가 $L$이고 $k$를 포함하는 discrete valuation ring들의 집합이다. 

만일 $r$이 $k$ 위에서 algebraic이라면 $r$과 $r^{-1}$은 모두 $k$ 위에서 integral이므로 모든 $R\in\mathcal{R}_\eta$에 속하고, 따라서 $v_R(r)=0$이다. 이 경우 계수는 $0$이다. 

$r$이 $k$ 위에서 transcendental이라 하자. 그럼 $L/k(r)$은 finite extension이고, 그 degree를 $d$라 하자. Variety $Y\times\mathbb{A}^1$의 function field를, $\mathbb{A}^1$의 coordinate를 $r$로 보내어 $k(r)$과 identify하면 subvariety $Y\times\{0\}$에서의 local ring은 $A_0=k[r]_{(r)}$이고 그 residue field는 $k$이다. $v_R(r)>0$인 $R\in\mathcal{R}_\eta$는 $k[r]$을 포함하고 $\mathfrak{m}_R\cap k[r]=(r)$이므로 $A_0$를 dominate한다. 거꾸로 $A_0$를 dominate하고 fraction field가 $L$인 discrete valuation ring은 $k$를 포함하고 $v_R(r)>0$을 만족한다. 둘째 주장의 증명에서와 같이 이러한 $R$들은 $L$에서의 $A_0$의 integral closure를 그 maximal ideal에서 localize한 것들이므로, [명제 5](#prop5){: data-lid="glbkx" }에 의하여 

$$\sum_{v_R(r)>0}[\kappa(R):k]\cdot v_R(r)=\ord_{A_0}(N_{L/k(r)}(r))=\ord_{A_0}(r^d)=d$$

이다. $k(r)=k(r^{-1})$이므로 $r$ 대신 $r^{-1}$에 같은 식을 적용하면 

$$\sum_{v_R(r)<0}[\kappa(R):k]\cdot v_R(r)=-d$$

이고, 이 둘을 더하면 [보조정리 10](#lem10){: data-lid="8ugx8" }에 의하여 구하는 계수는 $0$이다. 
:::

::: 따름정리 12
Proper morphism $\varphi:X\rightarrow Y$에 대하여 $\varphi_\ast:Z_k(X)\rightarrow Z_k(Y)$는 group homomorphism $\varphi_\ast:A_k(X)\rightarrow A_k(Y)$를 유도하고, proper morphism $\psi:Y\rightarrow Z$에 대하여 $(\psi\circ\varphi)_\ast=\psi_\ast\circ\varphi_\ast$이다. 
:::
::: 증명
$X$의 $(k+1)$차원 subvariety $W$와 $r\in K(W)^\times$에 대하여 $\varphi_\ast\divisor(r)$이 rationally equivalent to $0$인 것을 보이면 된다. $\varphi(W)$에 reduced structure를 준 것을 $W'$이라 하자. 합성 $W\rightarrow X\rightarrow Y$는 proper이고 $W'\rightarrow Y$는 separated이므로 $\varphi$가 유도하는 $W\rightarrow W'$은 전사 proper morphism이다. ([\[스킴\] §값매김환, ⁋따름정리 13](/ko/math/scheme_theory/valuative_criteria#cor13){: data-lid="o4reh" }) 여기에 [정리 11](#thm11){: data-lid="hi44f" }을 적용하면 $\varphi_\ast\divisor(r)$은 $0$이거나 $W'$ 위의 유리함수 $N_{K(W)/K(W')}(r)$의 principal cycle이다. 
:::

특히 closed embedding $i:Z\rightarrow X$에 대하여 $i_\ast$는 $Z$의 cycle을 $X$의 cycle로 보는 함수이다. 또 $\varphi:X\rightarrow Y$가 variety들 사이의 birational proper morphism이라면 임의의 $r\in K(Y)^\times=K(X)^\times$에 대하여 $X$에서의 $\divisor(r)$을 pushforward하여 $Y$에서의 $\divisor(r)$을 얻는다. $\varphi$가 normalization인 경우 이는 principal cycle의 기존 정의와 같다. 

## Degree

$\Spec\mathbb{K}$의 cycle은 한 점의 정수배뿐이므로 $A_0(\Spec\mathbb{K})=\mathbb{Z}$이고 $k>0$에 대하여 $A_k(\Spec\mathbb{K})=0$이다. 

::: 정의 13
$\Spec\mathbb{K}$ 위에서 proper인 scheme $X$에 대하여, $\varepsilon:X\rightarrow\Spec\mathbb{K}$의 pushforward 

$$\deg=\varepsilon_\ast:A_0(X)\rightarrow A_0(\Spec\mathbb{K})=\mathbb{Z}$$

를 $0$-cycle의 *degree<sub>차수</sub>*라 부른다. $k>0$이면 $A_k(X)$의 원소의 degree는 $0$으로 둔다. 
:::

$\mathbb{K}$가 algebraically closed이므로 $X$의 closed point의 residue field는 $\mathbb{K}$이고, 따라서 $\deg(\sum n_i[x_i])=\sum n_i$이다. [따름정리 12](#cor12){: data-lid="j3c75" }에 의하여 이는 rational equivalence에 의존하지 않고, proper scheme들 사이의 morphism $\varphi:X\rightarrow Y$에 대하여 $\deg\varphi_\ast\alpha=\deg\alpha$이다. 

$X$가 proper라는 조건은 생략할 수 없다. 가령 $\mathbb{A}^1$ 위의 coordinate $t$에 대하여 $\divisor(t)=[0]$이므로 $A_0(\mathbb{A}^1)$에서 $[0]=0$이고, 따라서 점의 개수를 세는 함수 $Z_0(\mathbb{A}^1)\rightarrow\mathbb{Z}$는 Chow group 위에 정의되지 않는다. $\mathbb{P}^1$에서는 $\divisor(t)=[0]-[\infty]$가 되어 이러한 일이 생기지 않는다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.
