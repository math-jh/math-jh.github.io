---
title: "Local complete intersection morphism"
description: "Regular embedding과 smooth morphism의 합성으로 쓰이는 local complete intersection morphism의 pullback을 정의하고, 이것이 factorization에 의존하지 않음을 증명한다. 합성에 대한 functoriality와 다른 연산들과의 교환을 보이고, virtual tangent bundle과 excess intersection formula를 다룬다."
excerpt: "Lci morphism의 pullback, factorization과의 무관함, virtual tangent bundle, excess formula"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/local_complete_intersection_morphisms
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 12

published: false
---

앞에서 우리는 flat morphism의 pullback과 regular embedding의 Gysin homomorphism을 정의하였다. Smooth variety 사이의 morphism $\varphi:X\rightarrow Y$는 일반적으로 둘 중 어느 것도 아니지만, graph $X\rightarrow X\times Y$와 projection $X\times Y\rightarrow Y$의 합성으로 쓸 수 있다. 앞의 morphism은 regular embedding이고 뒤의 morphism은 smooth이므로, 이들의 pullback을 합성하여 $\varphi$의 pullback을 정의할 수 있다. 이번 글에서는 이러한 factorization을 갖는 morphism을 다룬다. 가장 먼저 필요한 것은 합성한 결과가 factorization에 의존하지 않는다는 것이다. 

## Factorization의 비교

이 과목에서 relative dimension $n$의 smooth morphism은 모든 점에서 relative dimension이 $n$인 것을 뜻한다. 그럼 이는 relative dimension $n$의 flat morphism이고, 이 조건은 base change에 의해 보존된다. Smooth morphism $p:P\rightarrow Y$의 relative tangent bundle을 $T_{P/Y}=\Omega_{P/Y}^\vee$로 적는다. 두 factorization을 비교하는 것은 다음의 상황으로 옮겨진다. 

::: 보조정리 1
Relative dimension $n$의 smooth morphism $q:Q\rightarrow P$와 closed embedding $i:X\rightarrow P$, $j:X\rightarrow Q$가 $i=q\circ j$를 만족한다 하자. 

1. $i$가 codimension $e$의 regular embedding인 것과 $j$가 codimension $e+n$의 regular embedding인 것은 동치이다. 특히 relative dimension $n$의 smooth morphism의 section은 codimension $n$의 regular embedding이다. 
2. 첫째 결과의 조건이 성립하면 $X$ 위의 vector bundle들의 exact sequence 

    $$0\rightarrow j^\ast T_{Q/P}\rightarrow N_{X/Q}\rightarrow N_{X/P}\rightarrow0$$

    이 존재한다. 
3. 첫째 결과의 조건이 성립한다 하자. Morphism $P'\rightarrow P$에 대하여 $X'=X\times_PP'$, $Q'=Q\times_PP'$이라 하고 $q':Q'\rightarrow P'$을 projection이라 하면, 임의의 $\alpha\in A_k(P')$에 대하여 $A_{k-e}(X')$에서 $j^!q'^\ast\alpha=i^!\alpha$이다. 
:::
::: 증명
$Q_X=X\times_PQ$라 하면 $j$는 projection $q_X:Q_X\rightarrow X$의 section $s:X\rightarrow Q_X$를 정의하고, $j$는 $s$와 projection $b:Q_X\rightarrow Q$의 합성이다. $x\in X$에 대하여 $A=\mathcal{O}_{P,i(x)}$, $B=\mathcal{O}_{Q,j(x)}$라 하고, $X$를 정의하는 ideal을 각각 $I\subseteq A$, $J\subseteq B$라 하자. $C=A/I=B/J$이고 $A\rightarrow B$는 flat local homomorphism이다. $B/IB$는 $Q_X$의 $s(x)$에서의 local ring이고, $s$는 $\overline{J}=J/IB$로 정의된다. 

우선 $\overline{J}/\overline{J}^2$이 rank $n$의 free $C$-module임을 보이자. $s$의 ideal sheaf를 $\mathcal{J}$라 하면 [\[스킴\] §미분과 여접층, ⁋명제 2](/ko/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="1laie" }에 의하여 $\mathcal{J}/\mathcal{J}^2\rightarrow s^\ast\Omega_{Q_X/X}\rightarrow\Omega_{X/X}=0$은 exact이다. $f\mapsto f-q_X^\ast s^\ast f$는 $\mathcal{O}_X$ 위의 derivation $\mathcal{O}_{Q_X}\rightarrow\mathcal{J}/\mathcal{J}^2$을 정의하고, 이것이 유도하는 $s^\ast\Omega_{Q_X/X}\rightarrow\mathcal{J}/\mathcal{J}^2$은 첫 번째 morphism의 left inverse이다. 따라서 $\mathcal{J}/\mathcal{J}^2\cong s^\ast\Omega_{Q_X/X}\cong j^\ast\Omega_{Q/P}$이고, 이는 rank $n$의 locally free sheaf이다. 

$\overline{J}/\overline{J}^2$의 basis의 lift $t_1,\ldots,t_n\in J$를 잡으면 Nakayama lemma에 의하여 $J=IB+(t_1,\ldots,t_n)$이다. $A$의 maximal ideal을 $\mathfrak{m}$이라 하자. $B/\mathfrak{m}B$는 $q$의 fiber의 local ring이고, $B$의 maximal ideal은 $\mathfrak{m}B+J$이므로 $B/\mathfrak{m}B$의 maximal ideal은 $t_1,\ldots,t_n$의 image로 생성된다. 또 그 residue field는 $A$의 residue field와 같으므로 $j(x)$는 fiber의 closed point이고, fiber가 pure dimension $n$이므로 $\dim B/\mathfrak{m}B=n$이다. 따라서 $B/\mathfrak{m}B$는 regular local ring이고 $t_1,\ldots,t_n$의 image는 regular sequence이다. ([\[가환대수학\] §정칙국소환, ⁋따름정리 3](/ko/math/commutative_algebra/regular_local_rings#cor3){: data-lid="me08w" }) 이제 [\[가환대수학\] §평탄성과 국소화, ⁋따름정리 4](/ko/math/commutative_algebra/local_criterion_for_flatness#cor4){: data-lid="158fo" }에 의하여 $t_1,\ldots,t_n$은 $B$의 regular sequence이고 $B'=B/(t_1,\ldots,t_n)$은 flat $A$-algebra이다. $A\rightarrow B'$은 local homomorphism이므로 faithfully flat이고 ([\[스킴\] §평탄사상, ⁋보조정리 15](/ko/math/scheme_theory/flat_morphisms#lem15){: data-lid="7cfzx" }), $J/(t_1,\ldots,t_n)=IB'$이다. 

1. $I$가 regular sequence $a_1,\ldots,a_e$로 생성된다 하자. 이들은 flat $A$-algebra $B'$에서도 regular sequence이므로 $t_1,\ldots,t_n,a_1,\ldots,a_e$는 $B$의 regular sequence이고 $J$를 생성한다. 

    거꾸로 $J$가 길이 $e+n$의 regular sequence로 생성된다 하자. 그럼 $J/J^2$은 rank $e+n$의 free module이므로 $J$의 minimal generator의 개수는 $e+n$이다. $t_1,\ldots,t_n$은 $\overline{J}/\overline{J}^2$의 basis이므로 이들의 $J\otimes_B\kappa(x)$에서의 image는 일차독립이고, $J=IB+(t_1,\ldots,t_n)$이므로 적당한 $a_1,\ldots,a_e\in I$를 더하여 $J$의 minimal generator를 얻는다. 두 minimal generator의 모임은 invertible matrix로 서로 옮겨지므로 이들의 Koszul complex는 isomorphic하고, [\[가환대수학\] §코쥴 복합체, ⁋정리 9](/ko/math/commutative_algebra/koszul_complex#thm9){: data-lid="0cp6f" }에 의하여 $t_1,\ldots,t_n,a_1,\ldots,a_e$ 또한 regular sequence이다. 따라서 $a_1,\ldots,a_e$는 $B'$의 regular sequence이고 $IB'$을 생성한다. $A\rightarrow B'$은 faithfully flat이므로 [\[스킴\] §충실평탄하강, ⁋명제 2](/ko/math/scheme_theory/faithfully_flat_descent#prop2){: data-lid="rewa9" }에 의하여 $a_1,\ldots,a_e$는 $A$의 regular sequence이고 $I$를 생성한다. 

    두 조건은 모두 $X$의 각 점의 local ring에서 확인할 수 있으므로 원하는 동치를 얻는다. 마지막 주장은 $P=X$이고 $i=\id_X$인 경우이다. 
2. $X$의 $P$, $Q$에서의 ideal sheaf를 $\mathcal{I}_P$, $\mathcal{I}_Q$라 하자. $\overline{J}=J/IB$로부터 exact sequence $\mathcal{I}_P/\mathcal{I}_P^2\rightarrow\mathcal{I}_Q/\mathcal{I}_Q^2\rightarrow j^\ast\Omega_{Q/P}\rightarrow0$을 얻는다. 세 항은 각각 rank $e$, $e+n$, $n$의 locally free sheaf이므로 둘째 morphism의 kernel은 rank $e$의 locally free sheaf이고, 첫째 morphism은 $\mathcal{I}_P/\mathcal{I}_P^2$에서 이 kernel로의 surjection이므로 injective이다. 여기에 dual을 취하면 된다. 
3. $b$는 flat morphism $q$를 따른 $i$의 base change이므로 codimension $e$의 regular embedding이고, 첫째 결과에 의하여 $s$는 codimension $n$의 regular embedding이다. $q_{X'}:Q_X\times_XX'\rightarrow X'$을 projection이라 하자. [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="3r4dn" }와 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="xta2p" }의 첫째 결과, 그리고 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="1izps" }에 의하여 

    $$j^!q'^\ast\alpha=s^!b^!q'^\ast\alpha=s^!i^!q'^\ast\alpha=s^!q_{X'}^\ast i^!\alpha$$

    이다. 따라서 subvariety $V\subseteq X'$에 대하여 $s^!q_{X'}^\ast[V]=[V]$임을 보이면 된다. $s$의 base change $V\rightarrow Q_X\times_XV$는 smooth morphism $Q_X\times_XV\rightarrow V$의 section이므로 codimension $n$의 regular embedding이고, $q_{X'}^\ast[V]=[Q_X\times_XV]$이므로 이는 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="ccy1g" }의 첫째 결과이다. 
:::

## Lci morphism의 pullback

::: 정의 2
Scheme morphism $\varphi:X\rightarrow Y$가 codimension $e$의 regular embedding $i:X\rightarrow P$와 relative dimension $n$의 smooth morphism $p:P\rightarrow Y$의 합성 $\varphi=p\circ i$로 쓰일 때, $\varphi$를 codimension $d=e-n$의 *local complete intersection morphism* 혹은 간단히 *lci morphism*이라 부른다. 
:::

여기서 $d$는 음수일 수 있다. Codimension $d$의 regular embedding은 codimension $d$의 lci morphism이고, relative dimension $n$의 smooth morphism은 codimension $-n$의 lci morphism이다. 

::: 명제 3
Codimension $d$의 lci morphism $\varphi:X\rightarrow Y$가 closed embedding $i:X\rightarrow P$와 relative dimension $n$의 smooth morphism $p:P\rightarrow Y$에 대하여 $\varphi=p\circ i$를 만족한다 하자. 

1. $i$는 codimension $d+n$의 regular embedding이다. 
2. 다음의 cartesian diagram 

    {% diagram Math/Intersection_Theory/Local_Complete_Intersection_Morphisms-1.svg width="13.91em" alt="lci morphism의 factorization과 base change" %}

    과 $\alpha\in A_k(Y')$에 대하여 $i^!(p'^\ast\alpha)\in A_{k-d}(X')$은 $i$와 $p$의 선택에 의존하지 않는다. 
:::
::: 증명
정의에 의하여 $\varphi=p_1\circ i_1$을 만족하는 codimension $d+n_1$의 regular embedding $i_1:X\rightarrow P_1$과 relative dimension $n_1$의 smooth morphism $p_1:P_1\rightarrow Y$가 존재한다. $Q=P\times_YP_1$이라 하고 projection을 $q:Q\rightarrow P$, $q_1:Q\rightarrow P_1$이라 하자. $q$와 $q_1$은 각각 relative dimension $n_1$, $n$의 smooth morphism이다. $j=(i,i_1):X\rightarrow Q$는 $i_1$의 graph $X\rightarrow X\times_YP_1$과 $i$의 base change $X\times_YP_1\rightarrow Q$의 합성이므로 closed embedding이고, $q\circ j=i$, $q_1\circ j=i_1$이다. 

$i_1$이 codimension $d+n_1$의 regular embedding이므로 [보조정리 1](#lem1){: data-lid="i7zr5" }에 의하여 $j$는 codimension $d+n_1+n$의 regular embedding이고, 다시 [보조정리 1](#lem1){: data-lid="iwpaj" }에 의하여 $i$는 codimension $d+n$의 regular embedding이다. 또 $q$, $q_1$의 base change를 $q'$, $q_1'$이라 하면 $p'\circ q'=p_1'\circ q_1'$이므로, 보조정리의 셋째 결과로부터 

$$i^!p'^\ast\alpha=j^!q'^\ast p'^\ast\alpha=j^!q_1'^\ast p_1'^\ast\alpha=i_1^!p_1'^\ast\alpha$$

이다. 
:::

첫째 결과에 의하여 $\varphi$가 lci morphism인지는 하나의 factorization에서 확인하면 된다. 가령 $X$가 pure dimensional smooth scheme $S$의 closed subscheme이면 임의의 $\varphi:X\rightarrow Y$는 closed embedding $X\rightarrow Y\times S$와 $\pr_1:Y\times S\rightarrow Y$의 합성이므로, $\varphi$가 lci morphism인 것은 $X\rightarrow Y\times S$가 regular embedding인 것과 동치이다. Quasi-projective scheme은 projective space의 어떤 open subset의 closed subscheme이므로 이 경우에 속한다. 

::: 정의 4
Codimension $d$의 lci morphism $\varphi:X\rightarrow Y$와 morphism $\psi:Y'\rightarrow Y$에 대하여, [명제 3](#prop3){: data-lid="gbb5i" }의 homomorphism 

$$\varphi^!:A_k(Y')\rightarrow A_{k-d}(X');\qquad\alpha\mapsto i^!(p'^\ast\alpha)$$

을 $\varphi$의 *refined Gysin homomorphism*이라 부른다. $Y'=Y$일 때의 $\varphi^!:A_k(Y)\rightarrow A_{k-d}(X)$를 $\varphi$의 *Gysin homomorphism*이라 부른다. 
:::

$X$와 $Y$가 차원이 각각 $m$, $n$인 smooth variety이면 임의의 morphism $\varphi:X\rightarrow Y$는 lci morphism이다. 실제로 graph $X\rightarrow X\times Y$는 relative dimension $n$의 smooth morphism $\pr_1:X\times Y\rightarrow X$의 section이므로 [보조정리 1](#lem1){: data-lid="olaf2" }에 의하여 codimension $n$의 regular embedding이고, $\pr_2:X\times Y\rightarrow Y$는 relative dimension $m$의 smooth morphism이다. 따라서 $\varphi$의 codimension은 $n-m$이고 $\varphi^!:A_k(Y)\rightarrow A_{k+m-n}(X)$가 정의된다. 반면 singular scheme으로의 morphism은 그렇지 않을 수 있다. 

::: 예시 5
Cuspidal curve $C=\{\y^2=\x^3\}\subseteq\mathbb{A}^2$와 normalization $\nu:\mathbb{A}^1\rightarrow C$, $\nu(t)=(t^2,t^3)$을 생각하자. $\mathbb{A}^1$과 $C$는 모두 $\Spec\mathbb{K}$ 위에서 lci이다. $\nu$가 lci morphism이라 하면 [명제 3](#prop3){: data-lid="jgicp" }에 의하여 graph $\mathbb{A}^1\rightarrow C\times\mathbb{A}^1$은 regular embedding이고, 두 scheme의 차원이 $1$과 $2$이므로 그 codimension은 $1$이다. 즉 graph의 ideal은 원점에서 하나의 원소로 생성된다. 

$C$의 coordinate ring을 $\mathbb{K}[s^2,s^3]$으로 보면 $C\times\mathbb{A}^1$의 coordinate ring은 $R=\mathbb{K}[s^2,s^3,t]$이고, graph의 ideal은 $I=(s^2-t^2,s^3-t^3)$이다. $s$와 $t$의 degree를 $1$로 두면 $R$은 graded ring이고 $I$는 homogeneous ideal이다. $\mathfrak{m}=(s^2,s^3,t)$라 하면, $\mathfrak{m}I$의 degree $2$ 성분은 $0$이고 degree $3$ 성분은 $t(s^2-t^2)$으로 생성된다. 따라서 $s^2-t^2$과 $s^3-t^3$은 $I/\mathfrak{m}I$에서 일차독립이고, $I$는 원점의 근방에서 하나의 원소로 생성되지 않는다. 즉 $\nu$는 lci morphism이 아니다. 
:::

$\varphi^!$의 성질은 flat pullback과 regular embedding의 Gysin homomorphism의 성질로부터 얻어진다. 

::: 명제 6
Codimension $d$의 lci morphism $\varphi:X\rightarrow Y$에 대하여 다음이 성립한다. 

1. $\varphi^!$은 proper pushforward, flat pullback과 교환한다. 즉 [§Refined Gysin homomorphism의 성질, ⁋정리 1](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm1){: data-lid="s0v1v" }의 첫째와 둘째 결과가 $i$ 대신 $\varphi$에 대하여 성립한다. 또 $Y'$ 위의 vector bundle $\mathcal{F}$와 $\varphi$의 base change $\varphi':X'\rightarrow Y'$에 대하여 $\varphi^!(c_m(\mathcal{F})\cap\alpha)=c_m(\varphi'^\ast\mathcal{F})\cap\varphi^!\alpha$이다. 
2. 두 lci morphism $\varphi:X\rightarrow Y$, $\varphi_1:X_1\rightarrow Y_1$과 morphism $Y'\rightarrow Y$, $Y'\rightarrow Y_1$에 대하여 $\varphi^!\varphi_1^!\alpha=\varphi_1^!\varphi^!\alpha$이다. 
3. $\varphi$의 base change $\varphi':X'\rightarrow Y'$ 또한 codimension $d$의 lci morphism이면 $A_k(Y')$에서 $\varphi^!=\varphi'^!$이고, $Y'$이 pure dimensional이면 $\varphi^![Y']=[X']$이다. 
4. $\varphi$가 flat이면 $\varphi$의 relative dimension은 $-d$이고, 임의의 $\alpha\in A_k(Y')$에 대하여 $\varphi^!\alpha=\varphi'^\ast\alpha$이다. 
:::
::: 증명
$\varphi=p\circ i$를 [명제 3](#prop3){: data-lid="p4ukt" }과 같은 factorization이라 하자. 

1. $p'^\ast$는 proper pushforward, flat pullback, Chern class와 교환하고 ([§Flat pullback과 localization, ⁋명제 6](/ko/math/intersection_theory/flat_pullback#prop6){: data-lid="qwvxs" }, [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="96izm" }, [§Segre class와 Chern class, ⁋명제 5](/ko/math/intersection_theory/chern_classes#prop5){: data-lid="rx6l9" }), $i^!$도 그러하다. 
2. $\varphi_1$의 factorization을 $\varphi_1=p_1\circ i_1$이라 하자. Smooth morphism의 pullback들은 서로 교환하고, 이들은 첫째 결과의 flat pullback과의 교환에 의하여 $i^!$, $i_1^!$과도 교환한다. $i^!$과 $i_1^!$은 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 7](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop7){: data-lid="buu2r" }에 의하여 교환한다. 
3. $\varphi'=p'\circ i'$이므로 [명제 3](#prop3){: data-lid="jmspt" }에 의하여 $i'$은 $i$와 같은 codimension의 regular embedding이다. 따라서 [§Refined Gysin homomorphism의 성질, ⁋명제 2](/ko/math/intersection_theory/refined_gysin_homomorphisms#prop2){: data-lid="vxokq" }에 의하여 $i^!=i'^!$이고, $Y'$이 pure dimensional이면 $\varphi^![Y']=i^![P']=[X']$이다. 
4. 먼저 임의의 $Y'\rightarrow Y$에 대하여 $i':X'\rightarrow P'$이 $i$와 같은 codimension $e$의 regular embedding임을 보이자. $x\in X$와 $y=\varphi(x)$에 대하여 $X$의 $\mathcal{O}_{P,x}$에서의 ideal이 regular sequence $a_1,\ldots,a_e$로 생성된다 하자. $\mathcal{O}_{P,x}$와 $\mathcal{O}_{X,x}$는 모두 flat $\mathcal{O}_{Y,y}$-module이므로, Koszul complex가 주는 resolution $K(a)\rightarrow\mathcal{O}_{X,x}$는 임의의 $\mathcal{O}_{Y,y}$-module을 tensor한 뒤에도 exact이다. $\mathcal{O}_{P',x'}$은 $\mathcal{O}_{P,x}$와 $Y'$의 local ring의 tensor product의 localization이므로, $x$ 위의 점 $x'\in X'$에 대하여 $a_1,\ldots,a_e$의 $\mathcal{O}_{P',x'}$에서의 image의 Koszul complex는 양의 degree의 homology를 갖지 않고, 이들은 regular sequence이다. ([\[가환대수학\] §코쥴 복합체, ⁋정리 9](/ko/math/commutative_algebra/koszul_complex#thm9){: data-lid="n0pfz" }) 

    같은 논증을 $y\in Y$ 위의 fiber에 적용하면 $\varphi^{-1}(y)$는 pure dimension $n$인 $p^{-1}(y)$에 codimension $e$로 regular하게 embed되므로 pure dimension $n-e=-d$이다. ([\[스킴\] §완전교차, ⁋명제 2](/ko/math/scheme_theory/complete_intersections#prop2){: data-lid="oq9cg" }) 이제 $\alpha=[V]$라 하고 첫째 결과에 의하여 $Y'=V$라 해도 된다. 셋째 결과에 의하여 $\varphi^![V]=[X']$이고, 이는 $\varphi'^\ast[V]$의 정의이다. 
:::

특히 smooth morphism은 factorization $i=\id_X$를 가지므로 $\varphi^!=\varphi'^\ast$라는 것이 정의로부터 분명하다. 넷째 결과는 flat morphism이 lci이기만 하면 이것이 성립함을 말한다. 

이제 합성에 대한 functoriality를 보이자. 이를 위해서는 두 morphism의 factorization을 동시에 확장해야 하므로, 앞에서 살펴본 것과 같이 $X$가 smooth scheme에 embed된다고 가정한다. 

::: 정리 7
$\varphi:X\rightarrow Y$와 $\psi:Y\rightarrow Z$를 각각 codimension $d$, $d'$의 lci morphism이라 하고, $X$가 pure dimensional smooth scheme $S$의 closed subscheme이라 하자. 그럼 $\psi\circ\varphi$는 codimension $d+d'$의 lci morphism이고, 임의의 $Z'\rightarrow Z$와 $\alpha\in A_k(Z')$에 대하여 $(\psi\circ\varphi)^!\alpha=\varphi^!(\psi^!\alpha)$이다. 
:::
::: 증명
$\psi=q\circ j$를 regular embedding $j:Y\rightarrow Q$와 smooth morphism $q:Q\rightarrow Z$로의 factorization이라 하고, $i:X\rightarrow Y\times S$를 $\varphi$와 $X\hookrightarrow S$가 정의하는 closed embedding이라 하자. 그럼 다음의 commutative diagram 

{% diagram Math/Intersection_Theory/Local_Complete_Intersection_Morphisms-2.svg width="16.78em" alt="lci morphism의 합성의 factorization" %}

을 얻고, 가운데의 square는 cartesian이다. $m=\dim S$라 하면 [명제 3](#prop3){: data-lid="74cew" }에 의하여 $i$는 codimension $d+m$의 regular embedding이다. $j\times\id_S$는 flat morphism $\pr_1:Q\times S\rightarrow Q$를 따른 $j$의 base change이므로 $j$와 같은 codimension의 regular embedding이다. 따라서 $(j\times\id_S)\circ i$는 regular embedding이고 ([§Refined Gysin homomorphism의 성질, ⁋보조정리 4](/ko/math/intersection_theory/refined_gysin_homomorphisms#lem4){: data-lid="a773p" }), $q\circ\pr_1:Q\times S\rightarrow Z$는 smooth이다. 즉 $\psi\circ\varphi$는 lci morphism이고, 그 codimension은 $d+d'$이다. 

$Z'\rightarrow Z$를 따른 $q$의 base change를 $q'$이라 하고, $S$와의 곱의 projection의 base change를 모두 $\pr_1$로 적자. [§Refined Gysin homomorphism의 성질, ⁋정리 5](/ko/math/intersection_theory/refined_gysin_homomorphisms#thm5){: data-lid="uqq3c" }와 $(j\times\id_S)^!=j^!$, 그리고 flat pullback과의 교환에 의하여 

$$(\psi\circ\varphi)^!\alpha=i^!(j\times\id_S)^!\pr_1^\ast q'^\ast\alpha=i^!\pr_1^\ast j^!q'^\ast\alpha=\varphi^!(\psi^!\alpha)$$

이다. 
:::

## Virtual tangent bundle

Lci morphism $\varphi:X\rightarrow Y$의 factorization $\varphi=p\circ i$, $i:X\rightarrow P$, $p:P\rightarrow Y$에 대하여, $p$의 relative tangent bundle의 pullback $i^\ast T_{P/Y}$와 $i$의 normal bundle $N_{X/P}$는 각각 factorization에 의존한다. 의존하지 않는 것은 이들의 차이이다. Scheme $X$ 위의 vector bundle들의 Grothendieck group을 $K_0(X)$로 적자. ([\[K-이론\] §대수적 K-이론, ⁋정의 1](/ko/math/k-theory/algebraic_k_theory#def1){: data-lid="tq7cq" }) 

::: 정의 8
Lci morphism $\varphi:X\rightarrow Y$의 factorization $\varphi=p\circ i$, $i:X\rightarrow P$, $p:P\rightarrow Y$에 대하여 

$$T_\varphi=[i^\ast T_{P/Y}]-[N_{X/P}]\in K_0(X)$$

를 $\varphi$의 *virtual tangent bundle*이라 부른다. 
:::

$\varphi$의 codimension이 $d$이면 $T_\varphi$의 rank는 $-d$이다. Smooth morphism에 대하여 $T_\varphi=[T_{X/Y}]$이고, regular embedding에 대하여 $T_\varphi=-[N_{X/Y}]$이다. 

::: 명제 9
Virtual tangent bundle에 대하여 다음이 성립한다. 

1. $T_\varphi$는 factorization의 선택에 의존하지 않는다. 
2. [정리 7](#thm7){: data-lid="p3u2h" }의 상황에서 $T_{\psi\circ\varphi}=T_\varphi+\varphi^\ast T_\psi$이다. 
3. Smooth variety 사이의 morphism $\varphi:X\rightarrow Y$에 대하여 $T_\varphi=[T_X]-[\varphi^\ast T_Y]$이다. 
:::
::: 증명
Relative dimension이 상수인 smooth morphism $q:Q\rightarrow P$와 $p:P\rightarrow Y$에 대하여 $q^\ast\Omega_{P/Y}\rightarrow\Omega_{Q/Y}\rightarrow\Omega_{Q/P}\rightarrow0$은 exact이고 ([\[스킴\] §미분과 여접층, ⁋명제 1](/ko/math/scheme_theory/sheaf_of_differentials#prop1){: data-lid="xc4kb" }), 세 항은 locally free sheaf이며 그 rank는 additive하다. 따라서 [보조정리 1](#lem1){: data-lid="ubsab" }의 둘째 결과의 증명과 같이 첫째 morphism은 injective이고 $[T_{Q/Y}]=[T_{Q/P}]+[q^\ast T_{P/Y}]$이다. 같은 방식으로, regular embedding $X\rightarrow Y\rightarrow Z$에 대하여 $[N_{X/Z}]=[N_{X/Y}]+[N_{Y/Z}\vert_X]$이다. 

1. [명제 3](#prop3){: data-lid="tdoz8" }의 증명과 같이 두 factorization을 fiber product를 거쳐 비교하면, $i=q\circ j$인 $q:Q\rightarrow P$와 $j:X\rightarrow Q$에 대하여 $\varphi=p\circ i$와 $\varphi=(p\circ q)\circ j$가 같은 class를 준다는 것을 보이면 된다. [보조정리 1](#lem1){: data-lid="c2vh0" }에 의하여 $[N_{X/Q}]=[N_{X/P}]+[j^\ast T_{Q/P}]$이므로 

    $$[j^\ast T_{Q/Y}]-[N_{X/Q}]=[j^\ast T_{Q/P}]+[i^\ast T_{P/Y}]-[N_{X/P}]-[j^\ast T_{Q/P}]=[i^\ast T_{P/Y}]-[N_{X/P}]$$

    이다. 
2. [정리 7](#thm7){: data-lid="75gsp" }의 증명의 factorization을 사용하자. $X$로의 pullback을 생략하여 적으면 $[T_{Q\times S/Z}]=[T_{Q/Z}]+[T_S]$이고, $N_{Y\times S/Q\times S}$는 $N_{Y/Q}$의 pullback이므로 $[N_{X/Q\times S}]=[N_{X/Y\times S}]+[N_{Y/Q}]$이다. 따라서 

    $$T_{\psi\circ\varphi}=\bigl([T_S]-[N_{X/Y\times S}]\bigr)+\bigl([T_{Q/Z}]-[N_{Y/Q}]\bigr)=T_\varphi+\varphi^\ast T_\psi$$

    이다. 
3. Graph $\gamma:X\rightarrow X\times Y$에 대하여 $\gamma^\ast T_{X\times Y/Y}=T_X$이고, $\gamma$는 $\pr_1$의 section이므로 [보조정리 1](#lem1){: data-lid="r52wg" }의 둘째 결과를 $i=\id_X$에 적용하면 $N_{X/X\times Y}\cong\gamma^\ast T_{X\times Y/X}=\varphi^\ast T_Y$이다. 
:::

Chern class의 Whitney formula에 의하여 total Chern class는 $K_0(X)$로 확장되므로 $c(T_\varphi)$가 정의된다. 셋째 결과의 상황에서 이는 $c(T_X)c(\varphi^\ast T_Y)^{-1}$이다. 

## Excess intersection formula

Lci morphism $\varphi$의 base change $\varphi'$이 다시 lci morphism이라 하자. 두 morphism의 codimension이 같으면 [명제 6](#prop6){: data-lid="bbs9d" }에 의하여 $\varphi^!=\varphi'^!$이다. 일반적으로 이 둘은 excess bundle의 top Chern class만큼 다르고, excess bundle은 두 virtual tangent bundle의 차이이다. 

::: 정리 10 (Excess intersection formula)
[명제 3](#prop3){: data-lid="xjqna" }의 diagram에서 $\varphi$와 $\varphi'=p'\circ i'$이 각각 codimension $d$, $d'$의 lci morphism이라 하자. 

1. $N_{X'/P'}$은 $g^\ast N_{X/P}$의 subbundle이고, rank $d-d'$의 vector bundle $\mathcal{E}'=g^\ast N_{X/P}/N_{X'/P'}$은 isomorphism을 제외하고 factorization의 선택에 의존하지 않는다. 또 $K_0(X')$에서 $[\mathcal{E}']=T_{\varphi'}-g^\ast T_\varphi$이다. 
2. 임의의 $\alpha\in A_k(Y')$에 대하여 $A_{k-d}(X')$에서 $\varphi^!\alpha=c_{d-d'}(\mathcal{E}')\cap\varphi'^!\alpha$이다. 
:::
::: 증명
$p$의 relative dimension을 $n$이라 하면 [명제 3](#prop3){: data-lid="k3aqi" }에 의하여 $i$와 $i'$은 각각 codimension $d+n$, $d'+n$의 regular embedding이다. 

1. 첫째 주장은 [§Regular embedding의 intersection product, ⁋명제 3](/ko/math/intersection_theory/intersection_products#prop3){: data-lid="reisi" }의 셋째 결과의 증명과 같고, 이로부터 $\mathcal{E}'$은 rank $d-d'$의 vector bundle이다. Factorization과 무관함은 [명제 9](#prop9){: data-lid="2wj0s" }의 증명과 같이 $i=q\circ j$인 경우에 보이면 된다. $Q'=Q\times_PP'$이라 하면 [보조정리 1](#lem1){: data-lid="qyik2" }의 exact sequence들은 다음의 두 행 

    $$\begin{aligned}0\rightarrow j'^\ast T_{Q'/P'}&\rightarrow N_{X'/Q'}\rightarrow N_{X'/P'}\rightarrow0,\\0\rightarrow g^\ast j^\ast T_{Q/P}&\rightarrow g^\ast N_{X/Q}\rightarrow g^\ast N_{X/P}\rightarrow0\end{aligned}$$

    을 준다. 첫째 행에서 둘째 행으로의 morphism들은 이 sequence들과 commute하고, $T_{Q'/P'}$은 $T_{Q/P}$의 pullback이므로 왼쪽의 morphism은 isomorphism이다. 따라서 나머지 두 morphism의 cokernel은 서로 isomorphic하다. 마지막 주장은 $T_{P'/Y'}$이 $T_{P/Y}$의 pullback이라는 것으로부터 

    $$T_{\varphi'}-g^\ast T_\varphi=-[N_{X'/P'}]+[g^\ast N_{X/P}]=[\mathcal{E}']$$

    이기 때문이다. 
2. $\mathcal{E}'$은 $i$와 $i'$에 대한 excess bundle이므로 [\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋명제 5](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#prop5){: data-lid="0jd20" }에 의하여 

    $$\varphi^!\alpha=i^!p'^\ast\alpha=c_{d-d'}(\mathcal{E}')\cap i'^!p'^\ast\alpha=c_{d-d'}(\mathcal{E}')\cap\varphi'^!\alpha$$

    이다. 
:::

$X,X',Y,Y'$이 모두 smooth variety이면 $\varphi$와 $\varphi'$은 언제나 lci morphism이므로 이 정리를 적용할 수 있고, $c(\mathcal{E}')$은 네 tangent bundle의 Chern class로 계산된다. 

::: 예시 11
$\mathbb{P}^3$의 homogeneous coordinate을 $\x_0,\ldots,\x_3$이라 하고 직선 $L=\{\x_0=\x_1=0\}$을 따른 blowup 

$$\widetilde{Y}=\{([x_0:\cdots:x_3],[y_0:y_1])\mid x_0y_1=x_1y_0\}\subseteq\mathbb{P}^3\times\mathbb{P}^1$$

을 생각하자. $\pi:\widetilde{Y}\rightarrow\mathbb{P}^3$와 $\widetilde{Y}\rightarrow\mathbb{P}^1$을 두 projection이라 하자. $\widetilde{Y}$는 $\mathbb{P}^1$ 위의 $\mathbb{P}^2$-bundle이므로 smooth variety이고, 따라서 $\pi$는 codimension $0$의 lci morphism이다. $L$의 preimage는 exceptional divisor $E=L\times\mathbb{P}^1$이고, $g=\pi\vert_E:E\rightarrow L$은 relative dimension $1$의 smooth morphism, 즉 codimension $-1$의 lci morphism이다. 따라서 excess bundle $\mathcal{E}'$은 line bundle이다. 

[명제 9](#prop9){: data-lid="psybw" }에 의하여 $T_\pi=[T_{\widetilde{Y}}]-[\pi^\ast T_{\mathbb{P}^3}]$이다. $N=N_{L/\mathbb{P}^3}=\mathcal{O}(1)\oplus\mathcal{O}(1)$이라 하면 $E$로의 restriction은 각각 $[T_E]+[\mathcal{O}_E(E)]$와 $[g^\ast T_L]+[g^\ast N]$이고, $[T_E]-[g^\ast T_L]=[T_{E/L}]=T_g$이므로 

$$[\mathcal{E}']=T_g-T_\pi\vert_E=[g^\ast N]-[\mathcal{O}_E(E)]$$

이다. $E$에서 $g$의 fiber의 class를 $\mathfrak{f}$, $L\times\{\mathrm{pt}\}$의 class를 $\mathfrak{h}$라 하자. $\mathcal{O}_E(E)$는 $g^\ast N$의 tautological line bundle이므로 $\mathcal{O}(1)\boxtimes\mathcal{O}(-1)$이고, 따라서 $c_1(\mathcal{E}')\cap[E]=2\mathfrak{f}-(\mathfrak{f}-\mathfrak{h})=\mathfrak{f}+\mathfrak{h}$이다. $g^![L]=[E]$이므로 [정리 10](#thm10){: data-lid="o6g2u" }에 의하여 

$$\pi^![L]=c_1(\mathcal{E}')\cap[E]=\mathfrak{f}+\mathfrak{h}$$

이다. $\pi^{-1}(L)$은 $2$차원이지만 $\pi^![L]$은 $1$차원의 class이다. 

이를 $L$을 움직여 확인하자. $L$과 만나지 않는 직선 $L'$에 대하여 $A_1(\mathbb{P}^3)$에서 $[L]=[L']$이고, $\pi$는 $L'$의 근방에서 isomorphism이므로 $\pi^![L]=\pi^![L']=[\pi^{-1}(L')]$이다. $\widetilde{Y}$ 위의 두 divisor class를 $H=\pi^\ast c_1(\mathcal{O}(1))$과 $F$라 하고, 여기서 $F$는 $\mathbb{P}^1$의 한 점의 preimage라 하자. $H$, $F$와의 교차의 degree는 $\mathfrak{f}$에 대하여 $(0,1)$, $\mathfrak{h}$에 대하여 $(1,0)$이다. 한편 $L$로부터의 projection $L'\rightarrow\mathbb{P}^1$은 isomorphism이므로 $[\pi^{-1}(L')]$에 대해서는 $(1,1)$이고, 이는 $\mathfrak{f}+\mathfrak{h}$의 값과 같다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
