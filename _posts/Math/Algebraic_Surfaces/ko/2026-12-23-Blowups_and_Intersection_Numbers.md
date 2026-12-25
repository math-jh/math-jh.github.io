---
title: "Blowup과 교차수"
description: "Smooth projective surface를 한 점에서 blowup했을 때 Picard group과 교차수, canonical divisor가 어떻게 바뀌는지 계산한다. 이를 이용하여 curve의 multiplicity와 arithmetic genus의 관계를 얻고, 곡면 위의 curve의 embedded resolution과 plurigenera의 birational 불변성을 증명한다."
excerpt: "점의 blowup의 Picard group과 교차수, 곡선의 embedded resolution"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/blowups_and_intersection_numbers
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 1

published: false
---

Smooth projective curve들 사이의 birational map은 언제나 isomorphism이다. 곡면에서는 그렇지 않아서, 한 점을 $\mathbb{P}^1$으로 바꾸는 blowup이 isomorphism이 아닌 birational morphism을 준다. 이 카테고리의 목표는 곡면들을 birational equivalence에 대하여, 또 그 각각의 birational class 안에서 분류하는 것이며, 이를 위해서는 먼저 점의 blowup이 곡면의 불변량들을 어떻게 바꾸는지를 알아야 한다. 

이번 글에서는 점의 blowup의 Picard group과 intersection number를 계산하고, 이를 곡면 위의 curve의 singular point에 적용한다. 핵심은 multiplicity가 $m$인 점에서 blowup할 때마다 curve의 arithmetic genus가 $m(m-1)/2$만큼 줄어든다는 것으로, 이로부터 singular point를 blowup만으로 없앨 수 있다는 것이 따라나온다. 

이 글에서 $\mathbb{K}$는 algebraically closed field이고 그 표수는 임의이다. *Surface*는 $\mathbb{K}$ 위의 smooth projective connected surface를 뜻하고, surface 위의 *curve*는 $0$이 아닌 effective divisor를 뜻한다. Curve는 그것이 정의하는 closed subscheme과 같은 것으로 보며, *irreducible curve*는 reduced이고 irreducible인 curve이다. $K_X$는 $X$의 canonical divisor이다. 

## 곡선의 교차수와 arithmetic genus

두 divisor의 intersection number $C\cdot D$는 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋정의 1](/ko/math/algebraic_varieties/riemann_roch_surfaces#def1){: data-lid="ej1oa" }에서 Euler characteristic으로 정의하였고, 이는 symmetric이고 bilinear하며 linear equivalence에 의해서만 결정된다 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 2](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop2){: data-lid="lsaj5" }). 또 $C$와 $D$가 공통의 component를 갖지 않는 curve이면

$$C\cdot D=\rchi(\mathcal{O}_{C\cap D})=\sum_{p\in C\cap D}(C\cdot D)_p,\qquad (C\cdot D)_p=\dim_\mathbb{K}\mathcal{O}_{X,p}/(f,g)\tag{1}$$

이다. 여기서 $f$와 $g$는 각각 $C$와 $D$의 $p$에서의 local equation이다. 우리는 singular curve를 다루어야 하므로, smooth curve에 대하여 알려진 성질들을 먼저 임의의 curve로 옮겨 둔다. Curve $C$의 *arithmetic genus<sub>산술종수</sub>*는 $p_a(C)=1-\rchi(\mathcal{O}_C)$이다 ([\[스킴\] §스킴의 층 코호몰로지, ⁋정의 18](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#def18){: data-lid="yjx1u" }).

::: 명제 1
Surface $X$ 위의 curve $C$와 divisor $D$에 대하여 다음이 성립한다. 

1. $D\cdot C=\rchi(\mathcal{O}_C)-\rchi(\mathcal{O}_X(-D)\vert_C)$이다. $C$가 irreducible이고 $\nu:C^\nu\rightarrow C$가 normalization이면 $D\cdot C=\deg\nu^\ast(\mathcal{O}_X(D)\vert_C)$이다. 
2. $2p_a(C)-2=C^2+K_X\cdot C$이다. 
3. $C$가 irreducible이면 $p_a(C)=h^1(C,\mathcal{O}_C)=g(C^\nu)+\sum_{p\in C}\delta_p$이다. 여기서 $\delta_p$는 $\nu_\ast\mathcal{O}_{C^\nu}/\mathcal{O}_C$의 $p$에서의 length이다. 특히 $p_a(C)\geq0$이고, 등호는 $C\cong\mathbb{P}^1$일 때 그리고 그 때만 성립한다. 
4. $C$가 irreducible이고 $C^2\geq0$이면, 임의의 curve $D$에 대하여 $C\cdot D\geq0$이다. 
:::
::: 증명
1. Bilinearity에 의하여 $D\cdot C=(-D)\cdot(-C)$이고, 정의에 의하여 이는

    $$\bigl(\rchi(\mathcal{O}_X)-\rchi(\mathcal{O}_X(-C))\bigr)-\bigl(\rchi(\mathcal{O}_X(-D))-\rchi(\mathcal{O}_X(-D-C))\bigr)$$

    이다. Exact sequence $0\rightarrow\mathcal{O}_X(-C)\rightarrow\mathcal{O}_X\rightarrow\mathcal{O}_C\rightarrow0$과 여기에 $\mathcal{O}_X(-D)$를 tensor한 것으로부터 첫 번째 괄호는 $\rchi(\mathcal{O}_C)$, 두 번째 괄호는 $\rchi(\mathcal{O}_X(-D)\vert_C)$이다. 

    이제 $C$가 irreducible이라 하고 $\mathcal{L}=\mathcal{O}_X(D)\vert_C$라 하자. $\mathcal{S}=\nu_\ast\mathcal{O}_{C^\nu}/\mathcal{O}_C$는 유한개의 점에서만 nonzero이므로 line bundle을 tensor해도 그 length $\delta$가 변하지 않는다. $\nu$는 finite이므로 [\[스킴\] §스킴의 층 코호몰로지, ⁋따름정리 4](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#cor4){: data-lid="95fjz" }와 projection formula로부터

    $$\rchi(\mathcal{O}_C)=\rchi(\mathcal{O}_{C^\nu})-\delta,\qquad \rchi(\mathcal{L}^{-1})=\rchi(\nu^\ast\mathcal{L}^{-1})-\delta$$

    이다. 두 식을 빼고 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋명제 3](/ko/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="fvtnr" }을 $C^\nu$에 적용하면 $D\cdot C=\rchi(\mathcal{O}_{C^\nu})-\rchi(\nu^\ast\mathcal{L}^{-1})=\deg\nu^\ast\mathcal{L}$을 얻는다. 

2. [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="c3eyl" }를 divisor $-C$에 적용하면

    $$\rchi(\mathcal{O}_C)=\rchi(\mathcal{O}_X)-\rchi(\mathcal{O}_X(-C))=-\frac{1}{2}(-C)\cdot(-C-K_X)=-\frac{1}{2}(C^2+K_X\cdot C)$$

    이다. 

3. $C$가 integral projective scheme이고 $\mathbb{K}$가 algebraically closed이므로 $h^0(\mathcal{O}_C)=1$이고, 따라서 $p_a(C)=h^1(\mathcal{O}_C)$이다. 1의 증명에서 $\rchi(\mathcal{O}_C)=1-g(C^\nu)-\sum_p\delta_p$이므로 원하는 식을 얻는다. $p_a(C)=0$이면 모든 $\delta_p$가 $0$이므로 $\nu$는 isomorphism이고, $C$는 genus $0$인 smooth curve이므로 $\mathbb{P}^1$이다. 

4. $C$를 component로 갖지 않는 effective divisor $D'$와 $a\geq0$에 대하여 $D=aC+D'$이라 적자. $D'\neq0$이면 식 (1)에 의하여 $C\cdot D'\geq0$이므로 $C\cdot D=aC^2+C\cdot D'\geq0$이다. 
:::

둘째 결과는 smooth irreducible curve에 대한 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋보조정리 3](/ko/math/algebraic_varieties/riemann_roch_surfaces#lem3){: data-lid="8o66a" }에서 genus를 arithmetic genus로 바꾼 것이다. 좌변이 짝수이므로 모든 curve에 대하여 $C^2+K_X\cdot C$는 짝수이다. 

## 점의 blowup

Surface $X$의 점 $p$를 고정하자. $p$의 충분히 작은 affine open neighborhood $U=\Spec A$를 택하면, $p$에 해당하는 $A$의 maximal ideal은 두 원소로 생성된다. 이를 $\mathfrak{m}=(x,y)$로 적는다. $\mathcal{I}_p\subset\mathcal{O}_X$를 $p$의 ideal sheaf라 할 때, $X$의 $p$에서의 *blowup*은

$$\pi:\widetilde{X}=\Bl_pX=\rProj_X\Bigl(\bigoplus_{n\geq0}\mathcal{I}_p^n\Bigr)\rightarrow X$$

이다 ([\[스킴\] §준연접층, ⁋정의 23](/ko/math/scheme_theory/quasicoherent_sheaves#def23){: data-lid="wahqr" }). $X\setminus\{p\}$에서는 $\mathcal{I}_p=\mathcal{O}_X$이므로 $\pi$는 그 위에서 isomorphism이다. $U$ 위에서는 degree $1$의 원소 $x,y$에 해당하는 두 affine open subset

$$U_x=\Spec A\Bigl[\frac{y}{x}\Bigr],\qquad U_y=\Spec A\Bigl[\frac{x}{y}\Bigr]$$

이 $\pi^{-1}(U)$를 덮는다. 여기서 $A[y/x]$와 $A[x/y]$는 $A$의 fraction field의 subring이다. $X=\mathbb{A}^2$인 경우 이는 [\[대수다양체\] §유리사상, ⁋예시 12](/ko/math/algebraic_varieties/rational_maps#ex12){: data-lid="vyycl" }의 blowup이다. 

::: 보조정리 2
점의 blowup $\pi:\widetilde{X}\rightarrow X$에 대하여 다음이 성립한다. 

1. $A[t]/(y-xt)\cong A[y/x]$이고, $\widetilde{X}$는 surface이다. 
2. Ideal sheaf $\mathcal{I}_p\cdot\mathcal{O}_{\widetilde{X}}$는 invertible이다. 이를 $\mathcal{O}_{\widetilde{X}}(-E)$로 적으면 $E=\pi^{-1}(p)\cong\mathbb{P}^1$이고, $\mathcal{O}_{\widetilde{X}}(-E)\vert_E\cong\mathcal{O}_{\mathbb{P}^1}(1)$이며 $x,y$의 image가 $H^0(\mathbb{P}^1,\mathcal{O}(1))$의 basis를 이룬다. 특히 $E^2=-1$이다. 
3. $f\in A$가 $f\in\mathfrak{m}^k\setminus\mathfrak{m}^{k+1}$을 만족하면 $E$를 따른 $\pi^\ast f$의 order는 $k$이다. 
4. $m\geq0$에 대하여 $\pi_\ast\mathcal{O}_{\widetilde{X}}(mE)=\mathcal{O}_X$, $\pi_\ast\mathcal{O}_{\widetilde{X}}(-mE)=\mathcal{I}_p^m$이고, $i>0$이면 $R^i\pi_\ast\mathcal{O}_{\widetilde{X}}=0$이다. 
5. $X$ 위의 임의의 line bundle $\mathcal{L}$과 $i$에 대하여 $H^i(\widetilde{X},\pi^\ast\mathcal{L})\cong H^i(X,\mathcal{L})$이다. 
:::
::: 증명
1. $B=A[t]/(y-xt)$라 하자. $q\in\Spec B$를 closed point라 하자. $q$가 $p$ 위에 있지 않으면 $x$는 $q$에서 가역이다. 실제로 $x$가 $q$에서 $0$이면 $y=xt$도 $0$이 되어 $q$가 $p=V(x,y)$ 위에 놓이기 때문이다. $q$가 $p$ 위의 점 $t=c$이면 $\Spec A[t]$의 $q$에서의 maximal ideal은 $\mathfrak{n}=(x,y,t-c)$이고 이들의 image는 $\mathfrak{n}/\mathfrak{n}^2$의 basis이다. 그런데

    $$y-xt=(y-cx)-x(t-c)\equiv y-cx\not\equiv0\pmod{\mathfrak{n}^2}$$

    이므로 $B_q$는 $2$차원 regular local ring이고, 특히 domain이다. $B/xB=\mathbb{K}[t]$이므로 $B_q/xB_q$는 $1$차원이고, 따라서 $x\neq0$은 $B_q$의 nonzerodivisor이다. 두 경우를 합치면 $x$는 $B$의 nonzerodivisor이므로 $B\rightarrow B[x^{-1}]=A[x^{-1}]$은 단사이고, 그 image가 $A[y/x]$이다. 

    $q$가 $p$ 위에 있지 않을 때에는 $\pi$가 local isomorphism이므로 $\widetilde{X}$는 모든 점에서 smooth이고 $2$차원이다. 두 chart는 integral이고 서로 만나므로 $\widetilde{X}$는 connected이다. $X$ 위의 very ample line bundle $\mathcal{O}_X(1)$에 대하여 충분히 큰 $d$를 택하면 $\mathcal{I}_p(d)$가 유한개의 global section으로 생성되고, 이는 전사 $\mathcal{O}_X(-d)^{N+1}\rightarrow\mathcal{I}_p$를 준다. 이것이 유도하는 graded algebra의 전사 $\operatorname{Sym}(\mathcal{O}_X(-d)^{N+1})\rightarrow\bigoplus\mathcal{I}_p^n$으로부터 closed embedding $\widetilde{X}\hookrightarrow X\times\mathbb{P}^N$을 얻으므로 $\widetilde{X}$는 projective이다. 

2. $U_x$에서 $y=x\cdot(y/x)$이므로 $\mathcal{I}_p\cdot\mathcal{O}_{\widetilde{X}}$는 $x$로 생성되고, 비슷하게 $U_y$에서는 $y$로 생성된다. 따라서 이는 invertible이고, 대응되는 effective divisor $E$는 $U_x$에서 $\Spec B/xB=\Spec\mathbb{K}[t]$, $U_y$에서 $\Spec\mathbb{K}[t^{-1}]$이다. 이들을 붙이면 $E\cong\mathbb{P}^1$을 얻는다. $\mathcal{O}_{\widetilde{X}}(-E)\vert_E$는 $U_x\cap E$에서 $x$로, $U_y\cap E$에서 $y$로 생성되고 $y=tx$이므로, 그 global section $x$는 $t^{-1}=0$인 점에서만 order $1$로 소멸한다. 따라서 이 line bundle은 $\mathcal{O}(1)$이고, 서로 다른 점에서 소멸하는 section $x,y$는 $2$차원 공간 $H^0(\mathbb{P}^1,\mathcal{O}(1))$의 basis이다. [명제 1](#prop1){: data-lid="nv1fa" }에 의하여 $E^2=\deg\mathcal{O}_{\widetilde{X}}(E)\vert_E=-1$이다. 

3. $A_\mathfrak{m}$이 regular이고 $A/\mathfrak{m}^j\cong A_\mathfrak{m}/\mathfrak{m}^jA_\mathfrak{m}$이므로, $\bigoplus\mathfrak{m}^j/\mathfrak{m}^{j+1}$은 $x$와 $y$의 class를 변수로 하는 polynomial ring이다 ([\[가환대수학\] §힐베르트-사무엘 함수, ⁋명제 17](/ko/math/commutative_algebra/hilbert-samuel_function#prop17){: data-lid="4wzin" }). 따라서 $0$이 아닌 $k$차 homogeneous polynomial $f_k\in\mathbb{K}[\x,\y]$와 $f'\in\mathfrak{m}^{k+1}$이 존재하여 $f=f_k(x,y)+f'$이다. $\mathfrak{m}^{k+1}\subset x^{k+1}A[t]$이므로, $U_x$에서 적당한 $h\in A[t]$에 대하여

    $$\pi^\ast f=x^k\bigl(f_k(1,t)+xh\bigr)\tag{2}$$

    이다. $E$ 위에서, 곧 $B/xB=\mathbb{K}[t]$에서 $f_k(1,t)\neq0$이므로 괄호 안의 함수는 $E$에서 항등적으로 소멸하지 않는다. 

4. $V\subseteq X$를 open subset이라 하자. $\mathcal{O}_{\widetilde{X}}(mE)$의 $\pi^{-1}(V)$ 위의 section은 $V\setminus\{p\}$에서 regular인 유리함수이다. $X$는 normal이므로 nonzero principal ideal의 associated prime은 모두 codimension $1$이고 ([\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="yrvdw" }), 따라서 [\[가환대수학\] §정칙국소환, ⁋명제 7](/ko/math/commutative_algebra/regular_local_rings#prop7){: data-lid="ezczm" }에 의하여 이 함수는 $V$ 전체에서 regular이다. 거꾸로 $V$에서 regular인 함수의 pullback은 $\mathcal{O}_{\widetilde{X}}(mE)$의 section이므로 첫째 식을 얻는다. $\mathcal{O}_{\widetilde{X}}(-mE)$의 section은 이들 가운데 $E$를 따른 order가 $m$ 이상인 것이므로 3에 의하여 둘째 식이 성립한다. 

    셋째 주장은 $U$ 위에서만 확인하면 된다. $\pi^{-1}(U)$는 두 affine open subset $U_x,U_y$로 덮이므로 [\[스킴\] §스킴의 층 코호몰로지, ⁋따름정리 5](/ko/math/scheme_theory/sheaf_cohomology_of_schemes#cor5){: data-lid="378mi" }에 의하여 $i\geq2$이면 $H^i(\pi^{-1}(U),\mathcal{O})=0$이고, $H^1$은 $A[t,t^{-1}]$을 $A[t]+A[t^{-1}]$로 나눈 것이다. 여기서 $t=y/x$이고 모든 ring은 fraction field의 subring이다. $A[t,t^{-1}]$의 원소는 $\sum a_it^i$ 꼴이므로 이 quotient는 $0$이다. 

5. Projection formula와 4에 의하여 $\pi_\ast\pi^\ast\mathcal{L}=\mathcal{L}$이고 $i>0$이면 $R^i\pi_\ast\pi^\ast\mathcal{L}=0$이다. 이제 Leray spectral sequence를 적용하면 된다 ([\[대수다양체\] §층 코호몰로지, ⁋명제 19](/ko/math/algebraic_varieties/sheaf_cohomology#prop19){: data-lid="cjcat" }). 
:::

$E$를 $\pi$의 *exceptional curve*라 부른다. $E^2<0$이라는 것은 $E$가 $\widetilde{X}$ 안에서 움직이지 않는다는 것을 뜻한다. $E$와 linearly equivalent한 curve $D\neq E$가 있다고 하자. $E$가 $D$의 component가 아니면 식 (1)에 의하여 $E^2=E\cdot D\geq0$이 되어 모순이고, $E$가 $D$의 component이면 $D-E$는 $0$과 linearly equivalent한 nonzero effective divisor가 되는데 projective surface에는 이러한 divisor가 없다. 

## Proper transform과 multiplicity

::: 정의 3
Surface $X$ 위의 curve $C$와 점 $p$에 대하여, $C$의 $p$에서의 local equation을 $f\in\mathcal{O}_{X,p}$라 하자. $f\in\mathfrak{m}_p^m$인 가장 큰 정수 $m$을 $C$의 $p$에서의 *multiplicity<sub>중복도</sub>*라 하고 $\mult_p(C)$로 적는다. $\pi:\widetilde{X}\rightarrow X$를 $p$의 blowup이라 하자. Irreducible curve $C$의 *proper transform* $\widetilde{C}$는 $\pi^{-1}(C\setminus\{p\})$의 $\widetilde{X}$에서의 closure이며, 일반적인 curve $C=\sum n_iC_i$에 대해서는 $\widetilde{C}=\sum n_i\widetilde{C}_i$로 정의한다. 
:::

$p\in C$인 것은 $\mult_p(C)\geq1$인 것과 같고, $C$가 $p$에서 smooth한 것은 $f\not\in\mathfrak{m}_p^2$, 곧 $\mult_p(C)=1$인 것과 같다. $\mult_p(C)=m$일 때 $f$의 $\mathfrak{m}_p^m/\mathfrak{m}_p^{m+1}$에서의 image $f_m(x,y)$를 $f$의 *leading form*이라 부르자. 이것은 [\[대수다양체\] §접공간과 매끄러움, ⁋정의 13](/ko/math/algebraic_varieties/tangent_spaces_and_smoothness#def13){: data-lid="hlauj" }의 tangent cone을 정의하는 식이다. $\mathbb{K}$가 algebraically closed이므로 $f_m$은 $m$개의 일차식의 곱이며, 그 각각을 $C$의 $p$에서의 접선으로 생각할 수 있다. $E$의 점들은 $p$를 지나는 방향들에 대응하므로, 다음 명제는 proper transform이 정확히 이 접선 방향들에서 $E$와 만난다는 것을 말해 준다. 

::: 명제 4
$m=\mult_p(C)$라 하자. 그럼 $\pi^\ast C=\widetilde{C}+mE$이고, $\widetilde{C}$와 $E\cong\mathbb{P}^1$의 scheme-theoretic intersection은 leading form $f_m$의 zero scheme이다. 특히 $\widetilde{C}\cdot E=m$이다. 또 $\pi$의 restriction $\widetilde{C}\rightarrow C$는 finite morphism이다. 
:::
::: 증명
[보조정리 2](#lem2){: data-lid="s8lom" }의 3에 의하여 $E$는 $\pi^\ast C$에 정확히 coefficient $m$으로 나타난다. $\pi$는 $E$의 바깥에서 isomorphism이므로 $\pi^\ast C-mE$는 $\widetilde{C}$와 $E$의 바깥에서 일치하고, 두 divisor 모두 $E$를 component로 갖지 않으므로 서로 같다. 식 (2)에 의하여 $\widetilde{C}$의 $U_x$에서의 방정식은 $f_m(1,t)+xh=0$이므로 $E\cap U_x$로의 restriction은 $f_m(1,t)=0$이고, 비슷하게 $U_y$에서는 $f_m(t^{-1},1)=0$이다. 이들은 $\mathbb{P}^1$에서 $m$차 form $f_m$의 zero scheme을 정의하고, 그 length는 $m$이다. 

마지막 주장은 $p$의 근방에서만 확인하면 된다. $m=0$이면 자명하므로 $m\geq1$이라 하자. $f\in\mathfrak{m}^m$이므로 $c_j\in A$가 존재하여 $f=\sum_{j=0}^mc_jx^{m-j}y^j$이고, $f_m(x,y)=\sum c_j(p)x^{m-j}y^j$이다. $\mathbb{K}$는 무한하므로 $x,y$를 linear하게 바꾸어 $c_m(p)=f_m(0,1)\neq0$이라 할 수 있고, $U$를 줄여 $c_m$이 $A$에서 가역이라 할 수 있다. 그럼 $U_y$에서 $s=t^{-1}$로 적을 때 $\widetilde{C}$의 방정식은 $\sum c_js^{m-j}=0$이므로 $\widetilde{C}$는 $s=0$과 만나지 않고, 따라서 $U$ 위에서 $U_x$에 포함된다. $U_x$에서 $\widetilde{C}$의 방정식은 $\sum c_jt^j=0$이고 최고차항의 계수 $c_m$이 가역이므로 $t$는 $A$ 위에서 integral이다. 즉 $\widetilde{C}$의 coordinate ring은 $A$-module로서 $1,t,\ldots,t^{m-1}$로 생성된다. 
:::

::: 예시 5
$\operatorname{char}\mathbb{K}\neq2$라 하고, $\mathbb{A}^2$에서 node를 갖는 cubic $C:\y^2=\x^2(\x+1)$을 원점 $p$에서 blowup하자. $\y=\x t$를 대입하면 $\x^2t^2=\x^2(\x+1)$이므로 proper transform은

$$t^2=\x+1$$

이다. 이는 $t$를 좌표로 하는 smooth curve이고 $E=\{\x=0\}$과 서로 다른 두 점 $t=\pm1$에서 만난다. 이 두 값은 원점에서의 두 접선 $\y=\pm\x$의 기울기이다. 다음 그림은 이를 $\mathbb{R}$ 위에서 나타낸 것이다. 

![평면 위의 nodal cubic과, 나선 모양의 blowup에서 exceptional curve와 두 점에서 만나는 proper transform](/assets/images/Math/Algebraic_Surfaces/Node_Blowup.png){: .align-center width="310px"}

위의 그림에서는 $\mathbb{R}^2$의 두 좌표축을 $p$를 중심으로 회전시켜 그렸다. 곡면 위의 가는 선들은 $p$를 지나는 직선들의 proper transform이고, 그 높이는 직선이 놓인 방향의 각에 비례한다. 맨 위와 맨 아래의 두 초록 직선은 모두 원판에 초록으로 표시한 직선의 proper transform이므로 표시된 방향을 맞추어 동일시한다. $C$의 두 가지는 $p$에서 만나지만, $\widetilde{C}$에서는 $E$의 서로 다른 두 점을 지난다. 

한편 cusp $\y^2=\x^3$의 proper transform은 $t^2=\x$이다. 이것 또한 smooth이지만 $E$와는 한 점 $t=0$에서 만나고, 그 점에서의 intersection multiplicity는 $2$이다. 두 경우 모두 $\widetilde{C}\cdot E=2$는 원점에서의 multiplicity와 같다. 
:::

## Picard group과 교차수

::: 정리 6
$\pi:\widetilde{X}\rightarrow X$를 점 $p$의 blowup이라 하고 $E$를 그 exceptional curve라 하자. 

1. $\Pic(\widetilde{X})=\pi^\ast\Pic(X)\oplus\mathbb{Z}E$이고 $\pi^\ast$는 단사이다. 
2. $X$ 위의 divisor $C,D$에 대하여 $\pi^\ast C\cdot\pi^\ast D=C\cdot D$이고 $\pi^\ast C\cdot E=0$이다. 
3. $\Num(\widetilde{X})=\pi^\ast\Num(X)\oplus\mathbb{Z}E$이다. 
4. $K_{\widetilde{X}}\sim\pi^\ast K_X+E$이고, $K_{\widetilde{X}}^2=K_X^2-1$이다. 
5. $X$ 위의 curve $C,D$의 $p$에서의 multiplicity를 $m,m'$이라 하면

    $$\widetilde{C}\cdot\widetilde{D}=C\cdot D-mm',\qquad K_{\widetilde{X}}\cdot\widetilde{C}=K_X\cdot C+m,\qquad p_a(\widetilde{C})=p_a(C)-\frac{m(m-1)}{2}$$

    이다. 
:::
::: 증명
1. $\widetilde{X}\setminus E\cong X\setminus\{p\}$이고 한 점은 codimension $2$이므로, [\[대수다양체\] §인자, ⁋명제 14](/ko/math/algebraic_varieties/divisors#prop14){: data-lid="kvyw1" }에 의하여 restriction map $\Pic(X)\rightarrow\Pic(X\setminus\{p\})$는 isomorphism이다. 그럼 restriction map

    $$r:\Pic(\widetilde{X})\rightarrow\Pic(\widetilde{X}\setminus E)\cong\Pic(X)$$

    은 $r\circ\pi^\ast=\id$를 만족하므로 $\pi^\ast$는 단사이고 $\Pic(\widetilde{X})=\pi^\ast\Pic(X)\oplus\ker r$이다. $\ker r$은 $\widetilde{X}\setminus E$에서 principal인 divisor의 class들로 이루어지므로 $E$로 생성되고, $nE\sim0$이면 $0=nE\cdot E=-n$이므로 $\ker r=\mathbb{Z}E$이다. 

2. 첫째 식은 intersection number의 정의에 [보조정리 2](#lem2){: data-lid="bww4u" }의 5를 적용한 것이다. $\mathcal{O}_X(C)$는 $p$의 근방에서 trivial이므로 $\pi^\ast\mathcal{O}_X(C)\vert_E\cong\mathcal{O}_E$이고, [명제 1](#prop1){: data-lid="97x4c" }에 의하여 $\pi^\ast C\cdot E=0$이다. 

3. 1과 2에 의하여 $\widetilde{X}$의 divisor $\pi^\ast D+aE$가 $0$과 numerically equivalent한 것은 $D\equiv0$이고 $a=0$인 것과 같다. 

4. $K_{\widetilde{X}}$와 $\pi^\ast K_X$는 $E$의 바깥에서 일치하므로 1에 의하여 적당한 $a\in\mathbb{Z}$에 대하여 $K_{\widetilde{X}}\sim\pi^\ast K_X+aE$이다. $E\cong\mathbb{P}^1$에 [명제 1](#prop1){: data-lid="ha8et" }의 2를 적용하면 $-2=E^2+K_{\widetilde{X}}\cdot E=-1-a$이므로 $a=1$이고, $K_{\widetilde{X}}^2=K_X^2+E^2=K_X^2-1$이다. 

5. [명제 4](#prop4){: data-lid="r8s1q" }에 의하여 $\widetilde{C}\sim\pi^\ast C-mE$, $\widetilde{D}\sim\pi^\ast D-m'E$이므로 앞의 두 식은 2와 4에서 바로 나온다. 이로부터

    $$2p_a(\widetilde{C})-2=\widetilde{C}^2+K_{\widetilde{X}}\cdot\widetilde{C}=C^2+K_X\cdot C-m^2+m=2p_a(C)-2-m(m-1)$$

    이므로 마지막 식을 얻는다. 
:::

4는 chart에서도 직접 확인할 수 있다. $\dd{x}\wedge\dd{y}=\dd{x}\wedge\dd{(xt)}=x\dd{x}\wedge\dd{t}$이므로 $X$의 nowhere vanishing $2$-form의 pullback은 $E$를 따라 order $1$로 소멸한다. 이는 [\[대수다양체\] §표준선다발, ⁋명제 12](/ko/math/algebraic_varieties/canonical_bundle#prop12){: data-lid="v2d64" }에서 codimension이 $2$인 경우이다. 

## 곡선의 특이점의 해소

[정리 6](#thm6){: data-lid="awpxr" }의 마지막 식에서 $m\geq2$이면 arithmetic genus가 줄어든다. Irreducible curve의 arithmetic genus는 음수가 될 수 없으므로 singular point에서 blowup하는 것을 무한히 반복할 수 없다. 이를 component가 여럿인 경우까지 정리하면 다음을 얻는다. 

::: 정리 7
$C$를 surface $X$ 위의 reduced curve라 하고 $\nu:C^\nu\rightarrow C$를 그 normalization이라 하자. $X_0=X$, $C_0=C$에서 시작하여, $C_{i-1}$이 singular point $p_i$를 가지면 $\pi_i:X_i\rightarrow X_{i-1}$을 $p_i$의 blowup, $C_i$를 $C_{i-1}$의 proper transform이라 하자. 그럼 이 과정은 유한 번 만에 끝난다. 마지막 $C_n$은 smooth이고, $C_n\rightarrow C$는 normalization이며, $m_i=\mult_{p_i}(C_{i-1})$이라 하면

$$\sum_{p\in C}\delta_p=\sum_{i=1}^n\frac{m_i(m_i-1)}{2}$$

이다. 특히 $C$가 irreducible이면 $p_a(C)=g(C^\nu)+\sum_i m_i(m_i-1)/2$이다. 
:::
::: 증명
[명제 4](#prop4){: data-lid="fkmrg" }에 의하여 $\pi_i$의 restriction $\psi_i:C_i\rightarrow C_{i-1}$은 finite morphism이고, $p_i$의 바깥에서는 isomorphism이다. $C_{i-1}$이 reduced이므로 $\mathcal{O}_{C_{i-1}}\rightarrow(\psi_i)_\ast\mathcal{O}_{C_i}$는 단사이며, 그 cokernel의 length는 [정리 6](#thm6){: data-lid="gd5h8" }에 의하여

$$\rchi(\mathcal{O}_{C_i})-\rchi(\mathcal{O}_{C_{i-1}})=p_a(C_{i-1})-p_a(C_i)=\frac{m_i(m_i-1)}{2}\geq1$$

이다. 합성 $C_i\rightarrow C$는 finite이고 유한개의 점 밖에서 isomorphism이므로 $C_i$의 normalization은 $C^\nu$이고, $\mathcal{O}_C\subseteq\mathcal{O}_{C_i}\subseteq\mathcal{O}_{C^\nu}$를 $C$ 위의 sheaf들로 볼 수 있다. $\mathcal{O}_{C^\nu}/\mathcal{O}_C$의 length는 유한하고, 한 번의 blowup마다 $\mathcal{O}_{C_i}$가 진짜로 커지므로 이 과정은 유한 번 만에 끝난다. 끝났을 때 $C_n$은 singular point가 없으므로 $C_n=C^\nu$이고, 각 단계의 length를 모두 더하면 원하는 식을 얻는다. 마지막 주장은 [명제 1](#prop1){: data-lid="mfk9a" }의 3이다. 
:::

이 과정에서 $p$ 위에 차례로 나타나는 점들을 이름 붙여 두면 여러 local 불변량을 한꺼번에 적을 수 있다. $p$ 자신을 $0$번째 근방의 점이라 하고, $k$번째 근방의 점 $q$에 대하여 $q$를 blowup했을 때의 exceptional curve 위의 점들을 $k+1$번째 근방의 점이라 하자. 이렇게 얻어지는 점들을 모두 $p$에 *infinitely near*한 점이라 부른다. 이러한 점 $q$는 그에 이르는 유한 번의 blowup으로 얻은 surface 위의 점이며, 그 surface에서의 $C$의 proper transform의 $q$에서의 multiplicity를 $m_q(C)$로 적는다. $m_p(C)=\mult_p(C)$이다. 

::: 명제 8 (Noether)
Surface $X$ 위의 두 curve $C,D$가 $p$를 지나는 공통의 component를 갖지 않는다 하자. 그럼

$$(C\cdot D)_p=\sum_q m_q(C)m_q(D)$$

이다. 또 $C$가 reduced이면 $\delta_p=\sum_q m_q(C)(m_q(C)-1)/2$이다. 두 합은 모두 $p$에 infinitely near한 점 $q$에 대한 것이고, 유한개의 항만이 $0$이 아니다. 
:::
::: 증명
$p$를 지나지 않는 component는 두 식의 양변에 영향을 주지 않으므로 $C$와 $D$가 공통의 component를 갖지 않는다고 가정해도 좋다. $p$의 blowup에서 $\widetilde{C}\cdot\widetilde{D}=C\cdot D-m_p(C)m_p(D)$이고, $\pi$는 $E$의 바깥에서 isomorphism이므로 양변을 식 (1)과 같이 local intersection multiplicity의 합으로 적고 $p$와 $E$의 바깥에 있는 항들을 지우면

$$(C\cdot D)_p=m_p(C)m_p(D)+\sum_{q\in E}(\widetilde{C}\cdot\widetilde{D})_q\tag{3}$$

을 얻는다. 우변의 각 항에 같은 식을 다시 적용한다. $q$가 $C$와 $D$의 proper transform에 모두 속하면 $m_q(C)m_q(D)\geq1$이므로, 남아 있는 local intersection multiplicity의 합은 매번 진짜로 줄어들고 유한 번 만에 $0$이 된다. 이 때 얻는 식이 원하는 것이다. 

둘째 식은 $p$ 위의 점들만 blowup하면서 [정리 7](#thm7){: data-lid="9anbq" }의 증명을 반복한 것이다. $C$의 proper transform이 smooth한 점 $q$에서는 $m_q(C)=1$이므로 해당하는 항이 $0$이고, 그 위의 점들에서도 그러하다. 
:::

::: 예시 9
$\mathbb{A}^2$의 두 curve $C=\{\y^2=\x^3\}$, $D=\{\y^2=\x^5\}$의 원점에서의 intersection multiplicity를 계산하자. $C$와 $D$의 multiplicity는 모두 $2$이고 leading form은 모두 $\y^2$이다. $\y=\x t$로 blowup하면 proper transform은 각각 $t^2=\x$와 $t^2=\x^3$이므로, 이들은 $E$ 위의 점 $t=0$에서만 만나고 그 점에서의 multiplicity는 $1$과 $2$이다. 여기에서 leading form은 $\x$와 $t^2$으로 공통인자를 갖지 않으므로, 한 번 더 blowup하면 두 curve는 더 이상 만나지 않는다. 따라서 [명제 8](#prop8){: data-lid="2fkia" }에 의하여 구하는 값은 $2\cdot2+1\cdot2=6$이다. 이는 $C$에서 $\y^2-\x^5$를 제한한 것과 맞는다. $C$의 normalization $s\mapsto(s^2,s^3)$에서 $\y^2-\x^5=s^6-s^{10}$의 order가 $6$이기 때문이다. 

또 $k\geq1$에 대하여 $\y^2=\x^{2k+1}$의 proper transform은 $t^2=\x^{2k-1}$이므로, 이 curve의 multiplicity는 원점과 그 위의 점들에서 $2$가 $k$번 나타난 뒤 $1$이 된다. 따라서 $\delta_0=k$이고, 이는 $\mathbb{K}[s^2,s^{2k+1}]\subset\mathbb{K}[s]$에서 빠진 홀수 차수의 monomial $s,s^3,\ldots,s^{2k-1}$의 개수와 같다. 
:::

[정리 7](#thm7){: data-lid="hhqrj" }은 curve만을 smooth하게 만든다. 그러나 [예시 5](#ex5){: data-lid="rwjt3" }의 cusp에서처럼 proper transform이 $E$와 접하면 total transform $\pi^\ast C$의 모양은 여전히 복잡하다. Surface $X$ 위의 reduced curve $B$가 *simple normal crossing*을 갖는다는 것은, $B$의 모든 component가 smooth이고, 어떤 세 component도 한 점을 공유하지 않으며, 두 component가 만나는 점에서는 언제나 transversal하게 만나는 것이다. 

::: 정리 10 (Embedded resolution)
$C$를 surface $X$ 위의 curve라 하자. 그럼 유한 번의 점의 blowup의 합성 $\varepsilon:X'\rightarrow X$가 존재하여, $\varepsilon^\ast C$의 support가 simple normal crossing을 갖는다. 
:::
::: 증명
$C$를 reduced라 가정해도 좋다. [정리 7](#thm7){: data-lid="b2qtz" }에 의하여 유한 번의 blowup 후에 $C$의 proper transform은 smooth해진다. Exceptional curve들은 $\mathbb{P}^1$이고, smooth curve의 proper transform은 [정리 6](#thm6){: data-lid="c4jxi" }의 식에서 $m\leq1$인 경우이므로 원래의 curve와 isomorphic하다. 따라서 이 때 $C$의 total transform의 support $B$는 모든 component가 smooth이며, 이 성질은 $B$의 점을 더 blowup하더라도 유지된다. 

이제 $B$의 점 $q$에서 simple normal crossing 조건이 성립하지 않으면 $q$를 나쁜 점이라 부르고

$$\beta(q)=\max_{i\neq j}(B_i\cdot B_j)_q$$

라 하자. 여기서 $B_i$들은 $q$를 지나는 $B$의 component들이다. $q$가 나쁜 점이면 $q$를 지나는 component가 둘 이상이고, 따라서 $\beta(q)\geq1$이다. 나쁜 점은 서로 다른 두 component의 교점이므로 유한개이다. 나쁜 점 $q$에서 blowup하면 새로운 curve의 component는 $B_i$들의 proper transform과 $E$이다. $\widetilde{B}_i\cdot E=1$이므로 $\widetilde{B}_i$와 $E$는 한 점에서 transversal하게 만나고, 식 (3)에 의하여

$$\sum_{r\in E}(\widetilde{B}_i\cdot\widetilde{B}_j)_r=(B_i\cdot B_j)_q-1$$

이다. 만일 $\beta(q)=1$이면 $\widetilde{B}_i$들은 $E$ 위에서 서로 만나지 않으므로 $E$ 위에는 나쁜 점이 없다. 만일 $\beta(q)\geq2$이면 $E$ 위의 나쁜 점 $r$에서 $\beta(r)\leq\max(1,\beta(q)-1)=\beta(q)-1$이다. 

따라서 $\beta$의 값이 최대인 나쁜 점을 blowup할 때마다, $\beta$의 최댓값과 그 값을 갖는 나쁜 점의 개수의 짝이 lexicographic order에서 줄어든다. 이 짝은 무한히 줄어들 수 없으므로 유한 번 만에 나쁜 점이 없어진다. 
:::

::: 예시 11
Cusp $C=\{\y^2=\x^3\}$에 [정리 10](#thm10){: data-lid="no04x" }의 과정을 적용하자. 첫 번째 blowup 후 $C$는 $t^2=\x$가 되어 $E_1=\{\x=0\}$에 접한다. 이 접점을 blowup하면 $C$, $E_1$과 새로운 exceptional curve $E_2$가 한 점에서 만나고, 그 점에서 셋은 둘씩 transversal하다. 마지막으로 이 점을 blowup하면 $E_3$이 나머지 세 curve와 서로 다른 점에서 만난다. 각 단계에서 $C$의 proper transform의 multiplicity는 $2,1,1$이다. 

{% diagram Math/Algebraic_Surfaces/Blowups_and_Intersection_Numbers-1.svg width="32.06em" alt="원점의 cusp를 세 번 blowup하여 얻는 embedded resolution" %}

위의 그림에서 굵은 점은 그 다음에 blowup할 점이다. 두 번째 점은 $E_1$에 속하고 세 번째 점은 $E_1$과 $E_2$에 모두 속하므로, 마지막 surface에서

$$E_1^2=-1-1-1=-3,\qquad E_2^2=-1-1=-2,\qquad E_3^2=-1$$

이고 $E_1\cdot E_2=0$, $E_1\cdot E_3=E_2\cdot E_3=\widetilde{C}\cdot E_3=1$이다. Total transform에서 $E_i$의 coefficient는 단계마다 blowup하는 점의 multiplicity이다. 첫 번째 점에서는 $2$, 두 번째 점은 $\widetilde{C}+2E_1$ 위에 있으므로 $1+2=3$, 세 번째 점은 $\widetilde{C}+2E_1+3E_2$ 위에 있으므로 $1+2+3=6$이다. 곧

$$\varepsilon^\ast C=\widetilde{C}+2E_1+3E_2+6E_3$$

이다. [정리 6](#thm6){: data-lid="n5eac" }에 의하여 이 divisor와 각 $E_i$의 intersection number는 $0$이어야 하고, 실제로 $2\cdot(-3)+6=0$, $3\cdot(-2)+6=0$, $1+2+3-6=0$이다. 
:::

## Birational 불변량

[정리 6](#thm6){: data-lid="4ajo8" }에서 $K_X^2$과 $\rho(X)=\rank\Num(X)$은 blowup에 의해 변한다. 반면 $K_X$의 배수들의 section의 개수는 임의의 birational map에 대하여 변하지 않는다. Surface $X$에 대하여

$$q(X)=h^1(X,\mathcal{O}_X),\qquad p_g(X)=h^2(X,\mathcal{O}_X),\qquad P_n(X)=h^0(X,nK_X)\quad(n\geq1)$$

이라 하고, 이들을 각각 $X$의 *irregularity*, *geometric genus*, *plurigenera*라 부른다. Serre duality에 의하여 $p_g(X)=P_1(X)$이고, $\rchi(\mathcal{O}_X)=1-q(X)+p_g(X)$이다. $\mathbb{K}=\mathbb{C}$일 때 $X$의 topological Euler number는 $e(X)$로, $i$번째 Betti number는 $b_i(X)$로 적는다. $\Num(X)$가 finitely generated라는 것은 표준적인 사실로 받아들인다. $\mathbb{K}=\mathbb{C}$인 경우 이는 [\[교차이론\] §Cycle의 동치관계, ⁋정리 8](/ko/math/intersection_theory/equivalence_relations_on_cycles#thm8){: data-lid="7f1as" }에서 나온다. 

::: 정리 12
다음이 성립한다. 

1. 두 surface $X,X'$이 birational이면 모든 $n\geq1$에 대하여 $P_n(X)=P_n(X')$이고, 특히 $p_g(X)=p_g(X')$이다. 
2. $\pi:\widetilde{X}\rightarrow X$가 한 점의 blowup이면

    $$q(\widetilde{X})=q(X),\quad \rchi(\mathcal{O}_{\widetilde{X}})=\rchi(\mathcal{O}_X),\quad K_{\widetilde{X}}^2=K_X^2-1,\quad \rho(\widetilde{X})=\rho(X)+1$$

    이다. $\mathbb{K}=\mathbb{C}$이면 $b_2(\widetilde{X})=b_2(X)+1$이고 $i\neq2$일 때 $b_i(\widetilde{X})=b_i(X)$이며, 따라서 $e(\widetilde{X})=e(X)+1$이다. 
:::
::: 증명
1. $\varphi:X\dashrightarrow X'$을 birational map이라 하고 $V\subseteq X$를 $\varphi$가 정의되는 가장 큰 open subset이라 하자. $X$의 irreducible curve $\Gamma$의 generic point에서 local ring $\mathcal{O}_{X,\Gamma}$는 discrete valuation ring이고 $X'$은 proper이므로, valuative criterion에 의하여 ([\[스킴\] §값매김환, ⁋정리 11](/ko/math/scheme_theory/valuative_criteria#thm11){: data-lid="vzpxg" }) $\varphi$는 $\Gamma$의 generic point의 근방으로 확장된다. 따라서 $X\setminus V$는 curve를 포함하지 않고, 유한집합이다. 

    $n$-fold $2$-form의 pullback은 linear map

    $$\varphi^\ast:H^0(X',nK_{X'})\rightarrow H^0(V,nK_X)=H^0(X,nK_X)$$

    을 준다. 뒤의 등식은 normal surface에서 line bundle의 section이 유한개의 점 위로 확장되기 때문이다. $\varphi$는 $X$와 $X'$의 적당한 nonempty open subset 사이의 isomorphism이므로 ([\[대수다양체\] §유리사상, ⁋명제 10](/ko/math/algebraic_varieties/rational_maps#prop10){: data-lid="804sr" }), $\varphi^\ast s=0$이면 $s$는 nonempty open subset에서 $0$이고 $s=0$이다. 즉 $\varphi^\ast$는 단사이고 $P_n(X')\leq P_n(X)$이다. $\varphi^{-1}$에 같은 논증을 적용하면 반대 부등식을 얻는다. 

2. $\mathcal{O}_X$에 [보조정리 2](#lem2){: data-lid="af0ia" }의 5를 적용하면 앞의 두 식을 얻고, 뒤의 두 식은 [정리 6](#thm6){: data-lid="s4wxf" }이다. $\mathbb{K}=\mathbb{C}$라 하자. $\widetilde{X}$에서 $E$를 한 점으로 모은 quotient space는 $X$와 homeomorphic하다. $\pi$가 유도하는 연속인 bijection이 compact space에서 Hausdorff space로 가기 때문이다. $E$는 closed submanifold이므로 적당한 열린근방의 deformation retract이고, 따라서 $H^i(\widetilde{X},E;\mathbb{Z})\cong H^i(X,\{p\};\mathbb{Z})$이다. 이를 pair $(\widetilde{X},E)$의 long exact sequence에 대입하면 $E\cong S^2$이므로 $b_1(\widetilde{X})=b_1(X)$이고

    $$0\rightarrow H^2(X;\mathbb{Z})\rightarrow H^2(\widetilde{X};\mathbb{Z})\rightarrow H^2(E;\mathbb{Z})\rightarrow H^3(X;\mathbb{Z})\rightarrow H^3(\widetilde{X};\mathbb{Z})\rightarrow0$$

    이 exact이다. $\mathcal{O}_{\widetilde{X}}(-E)$의 first Chern class는 $E$에서 degree $1$이므로 가운데 map $H^2(\widetilde{X};\mathbb{Z})\rightarrow H^2(E;\mathbb{Z})\cong\mathbb{Z}$는 전사이다. 따라서 $b_2$는 $1$만큼 커지고 $b_3$은 변하지 않는다. 
:::

$\mathbb{C}$ 위에서 $K_X^2+e(X)$가 blowup에 의해 변하지 않는다는 것은 Noether formula $12\rchi(\mathcal{O}_X)=K_X^2+e(X)$와 맞는다 ([\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="0tzzf" }). 또 1과 2의 차이에 주의해야 한다. 1은 임의의 birational map에 대한 것이지만 2는 점의 blowup에 대한 것이므로, 이것만으로는 $q$가 birational 불변량이라고 할 수 없다. 

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics 52, Springer, 1977.  
