---
title: "Divisor와의 교차"
description: "Pseudo-divisor와 cycle의 교차를 정의하고, 두 divisor와의 교차가 순서에 의존하지 않는다는 것을 blowup을 이용하여 증명한다. 이로부터 line bundle의 first Chern class와 effective Cartier divisor의 Gysin map을 얻는다."
excerpt: "Pseudo-divisor, divisor와의 교차의 교환성, line bundle의 first Chern class, divisor의 Gysin map"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/intersecting_with_divisors
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 3

published: false
---

이번 글에서는 가장 간단한 교차인 divisor와 cycle의 교차를 정의한다. $D$가 scheme $X$ 위의 divisor이고 $V\subseteq X$가 $D$에 포함되지 않는 $k$차원 subvariety라면, $D$를 $V$로 제한하여 $V$ 위의 $(k-1)$-cycle을 얻는다. $V$가 $D$에 포함되는 경우에는 이러한 cycle을 바로 얻을 수 없지만, $D$가 정의하는 line bundle은 여전히 $V$로 제한할 수 있고 이로부터 $A_{k-1}(V)$의 원소를 얻는다. 이 두 경우를 한꺼번에 다루기 위해 우리는 divisor 대신 line bundle과 그 section을 생각한다. 

## Pseudo-divisor

::: 정의 1
Scheme $X$ 위의 *pseudo-divisor*는 line bundle $\mathcal{L}$, 닫힌집합 $Z\subseteq X$, 그리고 $X\setminus Z$ 위에서 정의되고 어디에서도 $0$이 되지 않는 $\mathcal{L}$의 section $s$로 이루어진 데이터 $D=(\mathcal{L},Z,s)$이다. $Z$를 $D$의 *support*라 부르고 $\lvert D\rvert$로 적으며, $\mathcal{L}$을 $\mathcal{O}_X(D)$로 적는다. 두 데이터 $(\mathcal{L},Z,s)$와 $(\mathcal{L}',Z',s')$은 $Z=Z'$이고, $X\setminus Z$ 위에서 $s$를 $s'$으로 옮기는 isomorphism $\mathcal{L}\cong\mathcal{L}'$이 존재할 때 같은 pseudo-divisor로 본다. 
:::

Pseudo-divisor의 장점은 임의의 morphism $\varphi:X'\rightarrow X$를 따라 pullback할 수 있다는 것이다. 즉 

$$\varphi^\ast D=(\varphi^\ast\mathcal{L},\varphi^{-1}(Z),\varphi^\ast s)$$

로 정의한다. 또 두 pseudo-divisor의 합과 $D$의 inverse를 

$$D+D'=(\mathcal{L}\otimes\mathcal{L}',Z\cup Z',s\otimes s'),\qquad -D=(\mathcal{L}^{-1},Z,s^{-1})$$

으로 정의한다. 

Variety $X$ 위의 Cartier divisor $D=\{(U_i,f_i)\}$에 대하여, $f_i$가 $\mathcal{O}_{X,x}$의 unit이 아닌 점 $x\in U_i$들의 집합을 $\lvert D\rvert$로 적자. $\mathcal{O}_X(D)$는 $U_i$ 위에서 $f_i^{-1}$로 생성되므로 ([\[스킴\] §인자와 선형계, ⁋명제 9](/ko/math/scheme_theory/divisors_and_linear_systems#prop9){: data-lid="xog9h" }) 유리함수 $1=f_i\cdot f_i^{-1}$은 $X\setminus\lvert D\rvert$ 위에서 $\mathcal{O}_X(D)$의 어디에서도 $0$이 되지 않는 section이다. 이를 $s_D$로 적으면 $D$는 pseudo-divisor $(\mathcal{O}_X(D),\lvert D\rvert,s_D)$를 정의한다. 일반적으로, $\lvert D\rvert\subseteq Z$이고 $X\setminus Z$ 위에서 $s_D$를 $s$로 옮기는 isomorphism $\mathcal{O}_X(D)\cong\mathcal{L}$이 존재할 때 Cartier divisor $D$가 pseudo-divisor $(\mathcal{L},Z,s)$를 *represent*한다고 한다. 

::: 보조정리 2
Variety $X$ 위의 pseudo-divisor $(\mathcal{L},Z,s)$에 대하여 다음이 성립한다. 

1. $(\mathcal{L},Z,s)$를 represent하는 Cartier divisor가 존재한다. 
2. $Z\neq X$이면 이러한 Cartier divisor는 유일하다. 
3. $Z=X$이면 이러한 Cartier divisor는 linear equivalence를 무시하면 유일하다. 
:::
::: 증명
$\mathcal{L}\cong\mathcal{O}_X(D_0)$인 Cartier divisor $D_0=\{(U_i,f_i)\}$를 잡자. ([\[스킴\] §인자와 선형계, ⁋정리 10](/ko/math/scheme_theory/divisors_and_linear_systems#thm10){: data-lid="1fyjg" }) $Z=X$이면 $s$에 대한 조건은 없으므로, $\mathcal{L}\cong\mathcal{O}_X(D)$인 모든 Cartier divisor $D$가 $(\mathcal{L},Z,s)$를 represent하고 이들은 모두 $D_0$와 linearly equivalent이다. 

$Z\neq X$이고 $U=X\setminus Z$라 하자. $s$에 대응되는 $\mathcal{O}_X(D_0)$의 $U$ 위의 section은 유리함수 $g\in K(X)^\times$이고, $s$가 어디에서도 $0$이 되지 않으므로 $gf_i$는 $U\cap U_i$ 위에서 $\mathcal{O}_X^\times$의 section이다. $D=\{(U_i,gf_i)\}$로 두면 $\lvert D\rvert\subseteq Z$이고, $h\mapsto gh$는 $1$을 $g$로 옮기는 isomorphism $\mathcal{O}_X(D)\rightarrow\mathcal{O}_X(D_0)$를 정의한다. 따라서 $D$는 주어진 pseudo-divisor를 represent한다. 또 다른 Cartier divisor $D'$이 이를 represent한다면 $U$ 위에서 $1$을 $1$로 옮기는 isomorphism $\mathcal{O}_X(D)\cong\mathcal{O}_X(D')$이 존재한다. 이는 generic point에서 $K(X)$의 $K(X)$-linear automorphism을 주고 $1$을 고정하므로 identity이다. 즉 $\mathcal{O}_X(D)$와 $\mathcal{O}_X(D')$은 $K(X)$의 같은 subsheaf이고, 이들의 local generator의 비는 unit이므로 $D=D'$이다. 
:::

## Divisor와 cycle의 교차

$n$차원 variety $X$ 위의 Cartier divisor $D$와 $n-1$차원 subvariety $V$에 대하여, $D$의 $V$ 근방에서의 local equation $f$를 잡고 $\ord_V(D)=\ord_V(f)$로 정의하자. $f$는 unit을 무시하면 유일하므로 이는 잘 정의되고, $V\not\subseteq\lvert D\rvert$이면 $\ord_V(D)=0$이다. 따라서 다음의 식

$$[D]=\sum_V\ord_V(D)[V]\in Z_{n-1}(\lvert D\rvert)$$

으로 $D$의 *Weil divisor*를 정의할 수 있다. $D$가 effective이면 이는 $D$에 대응되는 closed subscheme의 fundamental cycle과 같다. Order가 homomorphism이므로 $[D+D']=[D]+[D']$이다. 

$k$-cycle $\alpha=\sum n_V[V]$에 대하여 $n_V\neq0$인 $V$들의 합집합을 $\alpha$의 support라 부르고 $\lvert\alpha\rvert$로 적는다. 앞으로 $X$의 닫힌집합 위의 Chow group을 생각할 때에는 여기에 reduced structure를 준다. 

::: 정의 3
Scheme $X$ 위의 pseudo-divisor $D$와 $k$차원 subvariety $j:V\rightarrow X$에 대하여, $j^\ast D$를 represent하는 $V$ 위의 Cartier divisor를 $D_V$라 하고 

$$D\cdot[V]=[D_V]\in A_{k-1}(\lvert D\rvert\cap V)$$

로 정의한다. $k$-cycle $\alpha=\sum n_V[V]$에 대해서는 $D\cdot\alpha=\sum n_V(D\cdot[V])\in A_{k-1}(\lvert D\rvert\cap\lvert\alpha\rvert)$로 정의한다. 
:::

$V\not\subseteq\lvert D\rvert$이면 [보조정리 2](#lem2){: data-lid="wjozd" }에 의하여 $D_V$는 유일하고, 이 때 $D\cdot[V]$는 $Z_{k-1}(\lvert D\rvert\cap V)$에서 이미 정의된다. $V\subseteq\lvert D\rvert$이면 $D_V$는 linear equivalence를 무시하면 유일하고, linearly equivalent한 두 Cartier divisor의 Weil divisor의 차이는 principal cycle이므로 $D\cdot[V]$는 $A_{k-1}(V)$의 원소로서 잘 정의된다. 

이 정의에서 $D\cdot\alpha$는 $A_{k-1}(X)$가 아니라 $A_{k-1}(\lvert D\rvert\cap\lvert\alpha\rvert)$의 원소이다. 즉 교차의 결과는 두 대상이 실제로 만나는 곳 위에 정의되며, 우리는 앞으로의 등식들을 가능한 한 작은 닫힌집합 위에서 증명할 것이다. 표기를 간단히 하기 위하여, 닫힌집합 $Y\subseteq Y'$에 대하여 $A_k(Y)$의 원소의 $A_k(Y')$에서의 image는 같은 기호로 적는다. 

::: 명제 4
Scheme $X$ 위의 pseudo-divisor $D,D'$과 $\alpha,\alpha'\in Z_k(X)$에 대하여 다음이 성립한다. 

1. $A_{k-1}(\lvert D\rvert\cap(\lvert\alpha\rvert\cup\lvert\alpha'\rvert))$에서 $D\cdot(\alpha+\alpha')=D\cdot\alpha+D\cdot\alpha'$이다. 
2. $A_{k-1}((\lvert D\rvert\cup\lvert D'\rvert)\cap\lvert\alpha\rvert)$에서 $(D+D')\cdot\alpha=D\cdot\alpha+D'\cdot\alpha$이다. 
3. (Projection formula) Proper morphism $\varphi:X'\rightarrow X$와 $\beta\in Z_k(X')$에 대하여, $\varphi$가 유도하는 $\varphi^{-1}(\lvert D\rvert)\cap\lvert\beta\rvert\rightarrow\lvert D\rvert\cap\varphi(\lvert\beta\rvert)$의 pushforward를 $\varphi_\ast$로 적으면 $\varphi_\ast(\varphi^\ast D\cdot\beta)=D\cdot\varphi_\ast\beta$이다. 
4. Relative dimension $n$의 flat morphism $\varphi:X'\rightarrow X$에 대하여, $\varphi$가 유도하는 $\varphi^{-1}(\lvert D\rvert\cap\lvert\alpha\rvert)\rightarrow\lvert D\rvert\cap\lvert\alpha\rvert$의 pullback을 $\varphi^\ast$로 적으면 $\varphi^\ast D\cdot\varphi^\ast\alpha=\varphi^\ast(D\cdot\alpha)$이다. 
5. $\mathcal{O}_X(D)$의 $\lvert\alpha\rvert$로의 restriction이 trivial line bundle이라면 $A_{k-1}(\lvert\alpha\rvert)$에서 $D\cdot\alpha=0$이다. 
:::
::: 증명
1. 정의로부터 자명하다. 따라서 나머지 결과의 양변은 모두 cycle에 대하여 linear하므로 cycle이 하나의 subvariety인 경우만 보이면 된다. 
2. $\alpha=[V]$라 하자. $D_V$와 $D'_V$가 각각 $D$와 $D'$의 $V$로의 pullback을 represent하면 $D_V+D'_V$는 $D+D'$의 pullback을 represent하므로 $[D_V+D'_V]=[D_V]+[D'_V]$로부터 주장을 얻는다. 
3. $\beta=[V]$라 하자. 양변은 $D$를 $\varphi(V)$로 pullback한 것에만 의존하므로 $X'=V$, $X=\varphi(V)$라 해도 된다. 즉 $\varphi$는 variety들 사이의 전사 proper morphism이다. $D$를 represent하는 $X$ 위의 Cartier divisor를 다시 $D=\{(U_i,f_i)\}$로 적자. $K(X)\subseteq K(X')$이므로 $\{(\varphi^{-1}(U_i),\varphi^\ast f_i)\}$는 $X'$ 위의 Cartier divisor이고 pseudo-divisor $\varphi^\ast D$를 represent한다. 따라서 $\varphi^\ast D\cdot[X']$은 이 Cartier divisor의 Weil divisor이고, 다음의 식

    $$\varphi_\ast[\varphi^\ast D]=\begin{cases}[K(X'):K(X)]\cdot[D]&\text{if $\dim X=\dim X'$}\\0&\text{if $\dim X<\dim X'$}\end{cases}$$

    을 cycle의 등식으로 증명하면 충분하다. 각각의 subvariety의 계수는 그 generic point의 열린 근방에서 계산할 수 있으므로 $D=\divisor(f)$, $f\in K(X)^\times$이라 해도 된다. $\dim X<\dim X'$이면 [§Cycle과 rational equivalence, ⁋정리 11](/ko/math/intersection_theory/cycles_and_rational_equivalence#thm11){: data-lid="ermxa" }에 의하여 $\varphi_\ast\divisor(\varphi^\ast f)=0$이다. 차원이 같다면 $d=[K(X'):K(X)]$에 대하여 $f$의 norm은 $f^d$이므로, 같은 정리에 의하여 $\varphi_\ast\divisor(\varphi^\ast f)=\divisor(f^d)=d\divisor(f)$이다. 
4. $\alpha=[V]$라 하면 앞에서와 같이 $X=V$라 해도 된다. $D$를 represent하는 $X$ 위의 Cartier divisor를 다시 $D$로 적고, $X'$의 irreducible component를 $X'_1,\ldots,X'_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하자. [§Flat pullback과 localization, ⁋보조정리 3](/ko/math/intersection_theory/flat_pullback#lem3){: data-lid="f26iz" }에 의하여 각각의 $\varphi_i:X'_i\rightarrow X$는 dominant이므로 Cartier divisor의 pullback $\varphi_i^\ast D$가 정의되고, 다음의 식

    $$\sum_{i=1}^mm_i[\varphi_i^\ast D]=\varphi^\ast[D]$$

    를 cycle의 등식으로 증명하면 된다. 이 식 또한 $X$ 위에서 국소적으로 확인할 수 있고 양변은 $D$에 대하여 additive이므로, $X=\Spec A$이고 $D$가 $0\neq a\in A$로 정의되는 effective Cartier divisor라 해도 된다. $\varphi$가 flat이므로 $a$의 $X'$으로의 pullback은 non-zerodivisor이고 ([\[가환대수학\] §평탄성, ⁋따름정리 3](/ko/math/commutative_algebra/flatness#cor3){: data-lid="mt33e" }) $\varphi^{-1}(D)$는 공집합이거나 $X'$의 effective Cartier divisor이다. [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="pek77" }와 [§Cycle과 rational equivalence, ⁋명제 9](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop9){: data-lid="2ovf8" }에 의하여 

    $$\varphi^\ast[D]=[\varphi^{-1}(D)]=\sum_{i=1}^mm_i[\varphi^{-1}(D)\cap X'_i]$$

    이고, $\varphi^{-1}(D)\cap X'_i$는 $\varphi_i^\ast D$에 대응되는 closed subscheme이다. 
5. $\alpha=[V]$이면 $D_V$는 $\mathcal{O}_V(D_V)\cong\mathcal{O}_V$를 만족하므로 principal이고 ([\[스킴\] §인자와 선형계, ⁋명제 9](/ko/math/scheme_theory/divisors_and_linear_systems#prop9){: data-lid="ymbq1" }) $[D_V]$는 principal cycle이다. 
:::

## 교차의 교환성

$D\cdot\alpha$가 $\alpha$의 rational equivalence class에만 의존한다는 것은 정의로부터 분명하지 않다. $\alpha$가 $(k+1)$차원 subvariety $V$ 위의 principal cycle $\divisor(r)$이라 하면 $D\cdot\alpha$는 $V$ 위에서 principal Cartier divisor $\divisor(r)$의 Weil divisor에 $D$를 교차시킨 것이다. 만일 이 순서를 바꾸어 $D$의 Weil divisor에 $\divisor(r)$을 교차시킬 수 있다면, $\divisor(r)$의 line bundle은 trivial이므로 [명제 4](#prop4){: data-lid="01a8o" }의 다섯째 결과에 의하여 $0$을 얻는다. 따라서 다음 정리가 필요하다. 

::: 정리 5
$n$차원 variety $X$ 위의 두 Cartier divisor $D,D'$에 대하여 $D\cdot[D']=D'\cdot[D]$가 $A_{n-2}(\lvert D\rvert\cap\lvert D'\rvert)$에서 성립한다. 
:::

$D$와 $D'$이 effective이고 공통된 component를 갖지 않는다면 양변은 모두 cycle이므로 계수를 비교하면 된다. 일반적인 경우는 blowup을 통해 공통된 component를 분리하여 이 경우로 옮긴다. 증명에 앞서 blowup에 대해 필요한 사실을 정리하자. 

Variety $X$의 $0$이 아닌 coherent ideal sheaf $\mathcal{J}$에 대하여, $\mathcal{J}$를 따른 *blowup*은 $\pi:\widetilde{X}=\rProj_X\bigl(\bigoplus_{m\geq0}\mathcal{J}^m\bigr)\rightarrow X$이다. ([\[스킴\] §준연접층, ⁋정의 23](/ko/math/scheme_theory/quasicoherent_sheaves#def23){: data-lid="6cxiv" }) Affine open subset $U=\Spec A$에서 $\mathcal{J}$가 $0$이 아닌 원소 $b_0,\ldots,b_m$으로 생성되는 ideal에 대응된다 하면, $\pi^{-1}(U)$는 $U\times\mathbb{P}^m$의 closed subscheme이고 $K(X)$의 subring들의 spectrum 

$$\Spec A[b_0/b_i,\ldots,b_m/b_i],\qquad i=0,\ldots,m$$

들로 덮인다. 따라서 $\widetilde{X}$는 variety이고 $\pi$는 birational인 전사 proper morphism이며, $i$번째 affine open subset에서 $\mathcal{J}$가 생성하는 ideal은 $b_i$로 생성된다. 즉 $\mathcal{J}\cdot\mathcal{O}_{\widetilde{X}}$는 어떠한 effective Cartier divisor $E$의 ideal sheaf이고, $\lvert E\rvert$는 $\mathcal{J}$가 정의하는 closed subscheme의 preimage이다. $\pi$는 birational이므로 $\pi_\ast[\widetilde{X}]=[X]$이고, [명제 4](#prop4){: data-lid="s5m0k" }의 셋째 결과의 증명에 의하여 $X$ 위의 Cartier divisor $D$에 대하여 $\pi_\ast[\pi^\ast D]=[D]$이다. 

::: 증명 (정리 5)
**첫째 경우.** $D$와 $D'$이 모두 effective이고, 이들에 동시에 포함되는 $n-1$차원 subvariety가 존재하지 않는다 하자. 그럼 $D\cdot[D']$과 $D'\cdot[D]$는 모두 $Z_{n-2}(\lvert D\rvert\cap\lvert D'\rvert)$의 원소로 정의되고, 우리는 이들이 cycle로서 같음을 보인다. $n-2$차원 subvariety $W\subseteq\lvert D\rvert\cap\lvert D'\rvert$를 고정하고 $A=\mathcal{O}_{X,W}$라 하자. $A$는 $2$차원 Noetherian local domain이다. $D$와 $D'$의 local equation을 각각 $a,a'\in A$라 하자. 

$W$를 포함하는 $D'$의 component $V$들은 $a'$을 포함하는 $A$의 codimension $1$ prime ideal $\mathfrak{p}$들에 대응되고, $\ord_V(D')=\length(A_\mathfrak{p}/a'A_\mathfrak{p})$이다. 또 $V\not\subseteq\lvert D\rvert$이고 $\mathcal{O}_{V,W}=A/\mathfrak{p}$이므로 $D\cdot[V]$에서의 $[W]$의 계수는 $\length(A/(\mathfrak{p}+aA))$이다. 따라서 $D\cdot[D']$에서의 $[W]$의 계수는 

$$\sum_{\mathfrak{p}\ni a'}\length(A_\mathfrak{p}/a'A_\mathfrak{p})\cdot\length(A/(\mathfrak{p}+aA))$$

이다. 이제 $\overline{A}=A/a'A$라 하면 이는 $1$차원 Noetherian local ring이고, maximal ideal이 아닌 $\overline{A}$의 prime ideal들은 위의 $\mathfrak{p}$들에 대응되며, 가정에 의하여 $a$는 이들에 속하지 않는다. 따라서 [§Cycle과 rational equivalence, ⁋보조정리 1](/ko/math/intersection_theory/cycles_and_rational_equivalence#lem1){: data-lid="k2m9f" }에 의하여 위의 합은 

$$e_{\overline{A}}(a,\overline{A})=\length(A/(a,a'))-\length(\ker(a:A/a'A\rightarrow A/a'A))$$

와 같다. $D'\cdot[D]$에서의 $[W]$의 계수는 이 식에서 $a$와 $a'$을 바꾼 것이므로, 두 $A$-module 

$$\ker(a:A/a'A\rightarrow A/a'A),\qquad\ker(a':A/aA\rightarrow A/aA)$$

가 isomorphic한 것을 보이면 된다. $x\in A$가 $ax\in a'A$를 만족하면 $A$가 integral domain이므로 $ax=a'y$인 $y\in A$가 유일하게 존재하고, $y$는 $a'y\in aA$를 만족한다. $x$를 $x+a'z$로 바꾸면 $y$는 $y+az$로 바뀌므로 $x\mapsto y$는 첫 번째 module에서 두 번째 module로의 homomorphism을 정의하고, $a$와 $a'$의 역할을 바꾼 것이 그 inverse이다. 

**둘째 경우.** $D$와 $D'$이 모두 effective라 하자. 음이 아닌 정수 

$$\varepsilon(D,D')=\max_V\ord_V(D)\ord_V(D')$$

에 대한 귀납법을 사용한다. 여기서 $V$는 $X$의 $n-1$차원 subvariety들을 움직이며, $\ord_V(D)\ord_V(D')\neq0$인 $V$는 유한히 많다. $\varepsilon(D,D')=0$이면 첫째 경우이다. 이제 $\varepsilon(D,D')>0$이라 하고, 임의의 $n$차원 variety 위의 effective Cartier divisor들의 쌍 가운데 $\varepsilon$의 값이 더 작은 것들에 대해서는 정리가 성립한다고 가정하자. 

$D$와 $D'$의 ideal sheaf의 합 $\mathcal{J}$는 $D\cap D'$의 ideal sheaf이다. $\mathcal{J}$를 따른 blowup $\pi:\widetilde{X}\rightarrow X$와, ideal sheaf가 $\mathcal{J}\cdot\mathcal{O}_{\widetilde{X}}$인 effective Cartier divisor $E$를 생각하고 

$$\pi^\ast D=E+C,\qquad\pi^\ast D'=E+C'$$

이라 하자. $U=\Spec A$ 위에서 $D$와 $D'$의 local equation을 $a,a'\in A$라 하면 $\pi^{-1}(U)$는 $\Spec A[a'/a]$와 $\Spec A[a/a']$으로 덮인다. $\Spec A[a'/a]$에서 $E$의 local equation은 $a$이므로 $C$와 $C'$의 local equation은 각각 $1$과 $a'/a$이고, $\Spec A[a/a']$에서는 각각 $a/a'$과 $1$이다. 따라서 $C$와 $C'$은 effective이고 $\lvert C\rvert\cap\lvert C'\rvert=\emptyset$이다. 

다음으로 $\varepsilon(C,E)<\varepsilon(D,D')$임을 보이자. $c=\ord_{\widetilde{V}}(C)$와 $e=\ord_{\widetilde{V}}(E)$가 모두 양수인 $\widetilde{X}$의 $n-1$차원 subvariety $\widetilde{V}$를 생각하면 된다. 이러한 $\widetilde{V}$가 없다면 $\varepsilon(C,E)=0$이므로 주장은 자명하다. $\pi^{-1}(U)\subseteq U\times\mathbb{P}^1$에서 $C$는 $a/a'=0$으로 정의되므로 $U$와 $\mathbb{P}^1$의 한 점의 곱에 포함되고, 따라서 $\pi$의 $C$로의 restriction은 closed embedding이다. 그러므로 $V=\pi(\widetilde{V})$는 $n-1$차원이다. $\pi_\ast[\pi^\ast D]=[D]$에서 $[V]$의 계수를 비교하면, $\pi^\ast D$가 effective이므로 

$$\ord_V(D)\geq\ord_{\widetilde{V}}(\pi^\ast D)=e+c$$

이고, 마찬가지로 $\ord_V(D')\geq\ord_{\widetilde{V}}(\pi^\ast D')\geq e$이다. 따라서 $\varepsilon(D,D')\geq(e+c)e>ce$이고, $\widetilde{V}$에 대한 maximum을 취하면 원하는 부등식을 얻는다. $C$와 $C'$의 역할을 바꾸면 $\varepsilon(C',E)<\varepsilon(D,D')$이다. 

이제 귀납적 가정에 의하여 $C\cdot[E]=E\cdot[C]$와 $C'\cdot[E]=E\cdot[C']$이 각각 $A_{n-2}(\lvert C\rvert\cap\lvert E\rvert)$와 $A_{n-2}(\lvert C'\rvert\cap\lvert E\rvert)$에서 성립한다. 또 $\lvert C\rvert\cap\lvert C'\rvert=\emptyset$이므로 $C\cdot[C']=0=C'\cdot[C]$이다. $\lvert E\rvert=\pi^{-1}(\lvert D\rvert\cap\lvert D'\rvert)$이므로 [명제 4](#prop4){: data-lid="vyk2q" }의 첫째와 둘째 결과에 의하여 $A_{n-2}(\pi^{-1}(\lvert D\rvert\cap\lvert D'\rvert))$에서 

$$\begin{aligned}\pi^\ast D\cdot[\pi^\ast D']&=E\cdot[E]+E\cdot[C']+C\cdot[E]+C\cdot[C']\\&=E\cdot[E]+C'\cdot[E]+E\cdot[C]+C'\cdot[C]=\pi^\ast D'\cdot[\pi^\ast D]\end{aligned}$$

가 성립한다. 양변에 $\pi_\ast$를 취하고 [명제 4](#prop4){: data-lid="m55d7" }의 셋째 결과를 적용하면 $D\cdot[D']=D'\cdot[D]$를 얻는다. 

**셋째 경우.** $D'$이 effective이고 $D$는 임의의 Cartier divisor라 하자. $D$의 local equation $f$에 대하여 $\{a\in\mathcal{O}_X\mid af\in\mathcal{O}_X\}$로 정의되는 ideal은 $f$의 선택에 의존하지 않고 localization과 교환하므로 coherent ideal sheaf $\mathcal{J}$를 정의한다. $\mathcal{J}\neq0$이고, $f$가 unit인 곳에서 $\mathcal{J}=\mathcal{O}_X$이므로 $\mathcal{J}$가 정의하는 closed subscheme은 $\lvert D\rvert$에 포함된다. $\mathcal{J}$를 따른 blowup $\pi:\widetilde{X}\rightarrow X$와, 앞에서와 같이 $\mathcal{J}\cdot\mathcal{O}_{\widetilde{X}}$가 정의하는 effective Cartier divisor $E$에 대하여 $C=\pi^\ast D+E$라 하자. $E$의 local equation은 $\mathcal{J}$의 원소 $b$로 잡을 수 있고 이 때 $C$의 local equation은 $bf\in\mathcal{O}_X$의 pullback이므로 $C$는 effective이다. 즉 $\pi^\ast D=C-E$이고 $C,E$는 모두 effective이며, $\lvert C\rvert$와 $\lvert E\rvert$는 $\pi^{-1}(\lvert D\rvert)$에 포함된다. 둘째 경우에 의하여 $C\cdot[\pi^\ast D']=\pi^\ast D'\cdot[C]$이고 $E\cdot[\pi^\ast D']=\pi^\ast D'\cdot[E]$이므로, 이들을 빼면 $A_{n-2}(\pi^{-1}(\lvert D\rvert\cap\lvert D'\rvert))$에서 

$$\pi^\ast D\cdot[\pi^\ast D']=\pi^\ast D'\cdot[\pi^\ast D]$$

이다. 둘째 경우에서와 같이 $\pi_\ast$를 취하면 원하는 식을 얻는다. 

**넷째 경우.** $D$와 $D'$이 모두 임의의 Cartier divisor라 하자. 셋째 경우의 $\pi$와 $\pi^\ast D=C-E$를 그대로 생각하면, $C$와 $E$가 effective이므로 이번에는 셋째 경우에 의하여 $C\cdot[\pi^\ast D']=\pi^\ast D'\cdot[C]$와 $E\cdot[\pi^\ast D']=\pi^\ast D'\cdot[E]$가 성립한다. 이들을 빼고 $\pi_\ast$를 취하면 된다. 
:::

::: 따름정리 6
Scheme $X$ 위의 pseudo-divisor $D,D'$에 대하여 다음이 성립한다. 

1. $\alpha\in Z_k(X)$가 rationally equivalent to $0$이면 $A_{k-1}(\lvert D\rvert)$에서 $D\cdot\alpha=0$이다. 따라서 임의의 closed subscheme $Y\subseteq X$에 대하여 $\alpha\mapsto D\cdot\alpha$는 homomorphism $A_k(Y)\rightarrow A_{k-1}(\lvert D\rvert\cap Y)$를 정의한다. 
2. $\alpha\in Z_k(X)$에 대하여 $D\cdot(D'\cdot\alpha)=D'\cdot(D\cdot\alpha)$가 $A_{k-2}(\lvert D\rvert\cap\lvert D'\rvert\cap\lvert\alpha\rvert)$에서 성립한다. 
:::
::: 증명
1. $(k+1)$차원 subvariety $V\subseteq X$와 $r\in K(V)^\times$에 대하여 $\alpha=\divisor(r)$인 경우를 보이면 된다. $X=V$라 하고 $D$를 represent하는 Cartier divisor를 다시 $D$로 적자. $r$이 정의하는 principal Cartier divisor를 $R$이라 하면 $\alpha=[R]$이므로, [정리 5](#thm5){: data-lid="faena" }에 의하여 $D\cdot\alpha=D\cdot[R]=R\cdot[D]$이다. $\mathcal{O}_X(R)$은 trivial이므로 [명제 4](#prop4){: data-lid="cxrbq" }의 다섯째 결과에 의하여 이는 $A_{k-1}(\lvert D\rvert)$에서 $0$이다. 둘째 주장은 $D$를 $Y$로 pullback하여 이 결과를 적용하면 된다. 
2. $\alpha=[V]$라 해도 된다. $D$와 $D'$의 $V$로의 pullback을 represent하는 Cartier divisor를 각각 $D_V$, $D'_V$라 하면 $D\cdot(D'\cdot\alpha)=D_V\cdot[D'_V]$이고 $D'\cdot(D\cdot\alpha)=D'_V\cdot[D_V]$이므로 [정리 5](#thm5){: data-lid="0bqpn" }로부터 주장을 얻는다. 
:::

둘째 결과에 의하여 pseudo-divisor $D_1,\ldots,D_m$과 $\alpha\in A_k(X)$에 대하여 $D_1\cdot D_2\cdots D_m\cdot\alpha$를 순서에 상관없이 정의할 수 있고, 이는 $A_{k-m}(\lvert D_1\rvert\cap\cdots\cap\lvert D_m\rvert)$의 원소이다. 

[정리 5](#thm5){: data-lid="huykd" }의 증명의 첫째 경우에서, $D\cdot[D']$의 계수는 $\length(A/(a,a'))$이 아니라 여기에서 $\ker(a:A/a'A\rightarrow A/a'A)$의 length를 뺀 것이었다. 다음 예시에서 이 차이가 실제로 나타난다. 

::: 예시 7
$\mathbb{A}^4$의 surface $X=\Spec A$, $A=\mathbb{K}[\x^4,\x^3\y,\x\y^3,\y^4]$와 원점 $0\in X$를 생각하고, $D$와 $D'$을 각각 $\x^4$과 $\y^4$으로 정의되는 effective Cartier divisor라 하자. 

$D'$의 component는 $\y$를 인수로 갖는 monomial들로 생성되는 prime ideal $\mathfrak{p}$에 대응되는 subvariety $V$ 하나뿐이고, $A/\mathfrak{p}=\mathbb{K}[\x^4]$이다. $\x^4$을 invert하면 $A[1/\x^4]=\mathbb{K}[\x^4,\x^{-4},\y/\x]$이므로 $\y/\x$는 $A_\mathfrak{p}$의 maximal ideal을 생성하고, $\y^4=\x^4(\y/\x)^4$으로부터 $\ord_V(D')=4$이다. $\x^4$의 $V$로의 restriction은 원점에서 order $1$을 가지므로 

$$D\cdot[D']=4[0]$$

이다. 한편 $A/(\x^4,\y^4)$은 $1,\x^3\y,\x\y^3,\x^6\y^2,\x^2\y^6$의 image를 basis로 가지므로, scheme $D\cap D'$은 length가 $5$이다. $\x^2\y^2\not\in A$이므로 $\x^2\y^6$의 $A/(\y^4)$에서의 image는 $0$이 아니지만, $\x^4\cdot\x^2\y^6=\y^4\cdot\x^6\y^2$이므로 이는 $\ker(\x^4:A/(\y^4)\rightarrow A/(\y^4))$의 원소이다. 이 kernel은 이 원소로 생성되는 $1$차원 벡터공간이고, $5-1=4$가 되어 위의 계산과 맞는다. 
:::

## Line bundle의 first Chern class

Pseudo-divisor의 support가 $X$ 전체이면 section에 대한 조건이 사라지므로 line bundle만이 남는다. 

::: 정의 8
Scheme $X$ 위의 line bundle $\mathcal{L}$에 대하여, pseudo-divisor $(\mathcal{L},X,s)$와의 교차가 정의하는 homomorphism을 

$$c_1(\mathcal{L})\cap-:A_k(X)\rightarrow A_{k-1}(X)$$

로 적고 $c_1(\mathcal{L})$을 $\mathcal{L}$의 *first Chern class*라 부른다. 여기서 $s$는 공집합 위의 유일한 section이다. 
:::

즉 $k$차원 subvariety $V$에 대하여 $\mathcal{L}\vert_V\cong\mathcal{O}_V(C)$인 Cartier divisor $C$를 잡으면 $c_1(\mathcal{L})\cap[V]=[C]$이다. 특히 $\mathcal{L}$의 section $t$의 $V$로의 restriction이 $0$이 아니라면 $c_1(\mathcal{L})\cap[V]$는 그 zero scheme $Z(t\vert_V)$의 fundamental cycle이 정의하는 class이다. 또 임의의 pseudo-divisor $D$에 대하여 $D\cdot\alpha$의 $A_{k-1}(X)$에서의 image는 $c_1(\mathcal{O}_X(D))\cap\alpha$이다. 앞에서 증명한 결과들을 이 경우에 적으면 다음과 같다. 

::: 명제 9
Scheme $X$ 위의 line bundle $\mathcal{L},\mathcal{L}'$과 $\alpha\in A_k(X)$에 대하여 다음이 성립한다. 

1. $c_1(\mathcal{L}\otimes\mathcal{L}')\cap\alpha=c_1(\mathcal{L})\cap\alpha+c_1(\mathcal{L}')\cap\alpha$이고 $c_1(\mathcal{L}^\vee)\cap\alpha=-c_1(\mathcal{L})\cap\alpha$이다. 
2. $c_1(\mathcal{L})\cap(c_1(\mathcal{L}')\cap\alpha)=c_1(\mathcal{L}')\cap(c_1(\mathcal{L})\cap\alpha)$이다. 
3. Proper morphism $\varphi:X'\rightarrow X$와 $\beta\in A_k(X')$에 대하여 $\varphi_\ast(c_1(\varphi^\ast\mathcal{L})\cap\beta)=c_1(\mathcal{L})\cap\varphi_\ast\beta$이다. 
4. Relative dimension $n$의 flat morphism $\varphi:X'\rightarrow X$에 대하여 $\varphi^\ast(c_1(\mathcal{L})\cap\alpha)=c_1(\varphi^\ast\mathcal{L})\cap\varphi^\ast\alpha$이다. 
:::
::: 증명
둘째 결과는 [따름정리 6](#cor6){: data-lid="fguh4" }의 둘째 결과이고, 첫째 결과의 앞의 식과 셋째, 넷째 결과는 [명제 4](#prop4){: data-lid="ixnqc" }의 해당하는 결과이다. 첫째 결과의 뒤의 식은 앞의 식에서 $\mathcal{L}'=\mathcal{L}^\vee$으로 두면 [명제 4](#prop4){: data-lid="imibi" }의 다섯째 결과에 의하여 $c_1(\mathcal{O}_X)\cap\alpha=0$인 것으로부터 얻는다. 
:::

이를 이용하면 $\mathbb{P}^n$의 Chow group이 완전히 결정된다. $\mathbb{P}^n$의 $k$차원 linear subspace를 $L_k$로 적자. 앞선 글에서 우리는 $A_k(\mathbb{P}^n)$이 $[L_k]$로 생성된다는 것을 보였다. ([§Flat pullback과 localization, ⁋따름정리 12](/ko/math/intersection_theory/flat_pullback#cor12){: data-lid="ftbde" }) 

::: 명제 10
$0\leq k\leq n$에 대하여 다음의 homomorphism 

$$A_k(\mathbb{P}^n)\rightarrow\mathbb{Z};\qquad\alpha\mapsto\deg(c_1(\mathcal{O}(1))^k\cap\alpha)$$

은 $[L_k]$를 $1$로 옮기는 isomorphism이다. 
:::
::: 증명
$k>0$이라 하고 $L_{k-1}\subseteq L_k$인 linear subspace를 고정하자. $L_k$ 위에서 $L_{k-1}$은 하나의 일차식으로 정의되고, 이 일차식을 $\mathbb{P}^n$ 위의 일차식으로 확장하면 $\mathcal{O}(1)$의 section을 얻는다. 이 section의 $L_k$로의 restriction의 zero scheme이 $L_{k-1}$이므로 $c_1(\mathcal{O}(1))\cap[L_k]=[L_{k-1}]$이다. 이를 반복하면 주어진 homomorphism은 $[L_k]$를 $\deg[L_0]=1$로 옮긴다. $A_k(\mathbb{P}^n)$은 $[L_k]$로 생성되므로 이는 isomorphism이다. 
:::

$k$차원 subvariety $V\subseteq\mathbb{P}^n$에 대하여 $\deg V=\deg(c_1(\mathcal{O}(1))^k\cap[V])$를 $V$의 *degree*라 하면 $A_k(\mathbb{P}^n)$에서 $[V]=(\deg V)[L_k]$이다. 이는 [\[대수다양체\] §저우 군](/ko/math/algebraic_varieties/chow_groups){: data-lid="5ezub" }에서 증명 없이 사용한 사실이다. Degree $d$ hypersurface $H$에 대해서는 $\mathcal{O}(H)\cong\mathcal{O}(d)$이므로 $\deg H=d$이다. 더 일반적으로 degree가 $d_1,\ldots,d_n$인 $\mathbb{P}^n$의 hypersurface $H_1,\ldots,H_n$에 대하여 [명제 9](#prop9){: data-lid="k2gc1" }의 첫째 결과를 반복하여 적용하면 

$$\deg(H_1\cdots H_n\cdot[\mathbb{P}^n])=d_1\cdots d_n$$

이다. 이 식의 좌변은 $H_1\cap\cdots\cap H_n$이 유한집합이 아닐 때에도 정의되며, $A_0(H_1\cap\cdots\cap H_n)$의 원소의 degree이다. 

## Divisor의 Gysin map

이제 effective Cartier divisor $D\subseteq X$를 생각하고 inclusion을 $i:D\rightarrow X$, ideal sheaf를 $\mathcal{I}$라 하자. $\mathcal{I}$는 invertible이므로 ([\[스킴\] §인자와 선형계, ⁋명제 2](/ko/math/scheme_theory/divisors_and_linear_systems#prop2){: data-lid="nlus4" }) $\mathcal{O}_X(D)=\mathcal{I}^\vee$로 두면 $\mathcal{I}\hookrightarrow\mathcal{O}_X$는 $\mathcal{O}_X(D)$의 section $s_D$를 정의하고, 이는 $D$ 밖에서 $0$이 되지 않는다. 따라서 $D$는 pseudo-divisor $(\mathcal{O}_X(D),D,s_D)$를 정의한다. 여기서 $X$는 variety일 필요가 없다. $D$의 normal bundle은 $N_{D/X}=(\mathcal{I}/\mathcal{I}^2)^\vee=\mathcal{O}_X(D)\vert_D$이다. 

::: 정의 11
Scheme $X$의 effective Cartier divisor $i:D\rightarrow X$에 대하여, 다음의 homomorphism 

$$i^!:A_k(X)\rightarrow A_{k-1}(D);\qquad\alpha\mapsto D\cdot\alpha$$

를 $i$의 *Gysin map<sub>귀진 사상</sub>*이라 부른다. 
:::

[따름정리 6](#cor6){: data-lid="v8j6s" }에 의하여 이는 잘 정의된다. Closed subscheme $W$와 그 ideal sheaf $\mathcal{J}$를 갖는 scheme $V$에 대하여, $W$의 $V$에서의 normal cone $C_{W/V}$는 $\rSpec_W\bigl(\bigoplus_{m\geq0}\mathcal{J}^m/\mathcal{J}^{m+1}\bigr)$이다. 

::: 명제 12
Scheme $X$의 effective Cartier divisor $i:D\rightarrow X$와 $N=N_{D/X}$에 대하여 다음이 성립한다. 

1. $\alpha\in A_k(X)$에 대하여 $i_\ast i^!\alpha=c_1(\mathcal{O}_X(D))\cap\alpha$이다. 
2. $\beta\in A_k(D)$에 대하여 $i^!i_\ast\beta=c_1(N)\cap\beta$이다. 
3. $X$가 pure dimension $n$이면 $i^![X]=[D]$이다. 
4. $X$ 위의 line bundle $\mathcal{L}$과 $\alpha\in A_k(X)$에 대하여 $i^!(c_1(\mathcal{L})\cap\alpha)=c_1(i^\ast\mathcal{L})\cap i^!\alpha$이다. 
5. $N$의 total space의 projection을 $p:N\rightarrow D$라 하면, $k$차원 subvariety $V\subseteq X$에 대하여 $p^\ast i^![V]=[C_{V\cap D/V}]$가 $A_k(N)$에서 성립한다. 
:::
::: 증명
1. $D\cdot\alpha$를 $A_{k-1}(X)$의 원소로 볼 때 support에 대한 정보만 사라지므로 [정의 8](#def8){: data-lid="m3hjb" }로부터 자명하다. 
2. $D$의 subvariety $V$에 대하여 $V\subseteq\lvert D\rvert$이므로, $D\cdot[V]$는 $\mathcal{O}_X(D)\vert_V=N\vert_V$를 line bundle로 갖는 Cartier divisor의 Weil divisor이다. 
3. $X$의 irreducible component를 $X_1,\ldots,X_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하자. $D\cap X_i$는 공집합이거나 $X_i$의 effective Cartier divisor이므로 $D\cdot[X_i]=[D\cap X_i]$이고, [§Cycle과 rational equivalence, ⁋명제 9](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop9){: data-lid="nn3ki" }에 의하여 $\sum_im_i[D\cap X_i]=[D]$이다. 
4. Pseudo-divisor $D$와 $(\mathcal{L},X,s)$에 [따름정리 6](#cor6){: data-lid="ctv89" }의 둘째 결과를 적용하면 된다. 
5. $V\not\subseteq D$라 하자. $V\cap D$는 공집합이거나 $V$의 effective Cartier divisor이고, 그 ideal sheaf $\mathcal{J}$는 $\mathcal{I}\vert_V$와 isomorphic한 invertible sheaf이다. 따라서 $\mathcal{J}^m/\mathcal{J}^{m+1}\cong(\mathcal{I}/\mathcal{I}^2)^{\otimes m}\vert_{V\cap D}$이고 $C_{V\cap D/V}=p^{-1}(V\cap D)$이다. $i^![V]=[V\cap D]$이므로 주장은 [§Flat pullback과 localization, ⁋보조정리 4](/ko/math/intersection_theory/flat_pullback#lem4){: data-lid="ngpgd" }이다. 

    $V\subseteq D$라 하자. 이 때 $V\cap D=V$이고 $C_{V\cap D/V}=V$는 $N$의 zero section의 $V$로의 restriction이다. $p^{-1}(V)$ 위에서 $p^\ast N$은 tautological section을 가지며, $N$의 local trivialization을 잡으면 이 section은 fiber의 coordinate이므로 그 zero scheme은 zero section $V$이다. 따라서 둘째 결과와 [명제 9](#prop9){: data-lid="gfp7t" }의 넷째 결과에 의하여 

    $$p^\ast i^![V]=p^\ast(c_1(N)\cap[V])=c_1(p^\ast N)\cap[p^{-1}(V)]=[V]$$

    이다. 
:::

마지막 결과의 우변은 $V$를 normal cone으로 specialize한 class이다. 즉 [정의 11](#def11){: data-lid="q4477" }의 $i^!$은 일반적인 regular embedding에 대하여 specialization과 $p^\ast$의 inverse를 합성하여 정의한 Gysin map과 $D$가 effective Cartier divisor인 경우에 같다. ([\[그로모프-위튼 이론\] §Refined Gysin morphism, ⁋정의 1](/ko/math/gromov-witten_theory/intersection_theory_of_virtual_classes#def1){: data-lid="zr5dx" }) 

::: 예시 13
$\mathbb{A}^2$의 원점을 따른 blowup $\pi:\widetilde{X}\rightarrow\mathbb{A}^2$와 $E=\pi^{-1}(0)\cong\mathbb{P}^1$, 그리고 $i:E\rightarrow\widetilde{X}$를 생각하자. $E$는 $\lvert E\rvert$에 포함되므로 $E\cdot[E]$는 cycle로서 직접 주어지지 않는다. $\mathbb{A}^2$의 coordinate $\x$를 pullback한 $\pi^\ast\x$의 principal Cartier divisor는, 직선 $\x=0$의 원점 밖에서의 preimage의 closure를 $\ell$이라 할 때 $E+\ell$이다. 실제로 $\Spec\mathbb{K}[\x/\y,\y]$에서 $\x=\y\cdot(\x/\y)$이고, $E$는 $\y$로, $\ell$은 $\x/\y$로 정의된다. 또 나머지 affine open subset $\Spec\mathbb{K}[\x,\y/\x]$에서 $E$는 $\x$로 정의되고 $\ell$과 만나지 않는다. 따라서 [명제 4](#prop4){: data-lid="702wv" }의 다섯째 결과에 의하여 $A_0(E)$에서 $(E+\ell)\cdot[E]=0$이고, $E$와 $\ell$은 $\y=\x/\y=0$으로 정의되는 한 점 $q$에서 만나므로 

$$i^!i_\ast[E]=E\cdot[E]=-\ell\cdot[E]=-[q]$$

이다. 즉 $c_1(N_{E/\widetilde{X}})\cap[E]$의 degree는 $-1$이고, $N_{E/\widetilde{X}}\cong\mathcal{O}_{\mathbb{P}^1}(-1)$이다. 
:::

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.
