---
title: "0-cycle과 Mumford 정리"
description: "Smooth projective variety의 0-cycle의 Chow group을 Albanese variety와 비교하고, diagonal의 decomposition을 이용하여 holomorphic form이 존재하면 이 group이 유한차원 variety로 parametrize될 수 없다는 Mumford의 정리를 증명한다. 그 역에 해당하는 Bloch conjecture를 소개한다."
excerpt: "Albanese map, diagonal의 decomposition, Mumford 정리와 Bloch conjecture"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/zero_cycles
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 24

published: false
---

Smooth projective curve $C$에서 degree가 $0$인 $0$-cycle의 class들은 Jacobian $\Jac(C)$를 이루고, 따라서 이들은 유한차원인 variety로 parametrize된다. 더 높은 차원의 variety $X$의 $0$-cycle에 대해서도 Jacobian에 해당하는 복소토러스 $\operatorname{Alb}(X)$로의 map이 존재하지만, 이 map은 일반적으로 단사가 아니다. 뿐만 아니라 Mumford는 $X$가 $0$이 아닌 holomorphic $2$-form을 갖는 surface이면 $A_0(X)$가 어떠한 유한차원 variety로도 parametrize되지 않을 만큼 크다는 것을 증명하였다. 이번 글에서는 diagonal의 class를 분해하는 방법으로 이를 증명한다. 

이 글에서 $X$는 $\mathbb{C}$ 위의 $n$차원 smooth projective variety이고 $n\geq1$이다. 또 degree가 $0$인 class들의 group을 $A_0(X)_{\mathrm{hom}}$으로 적는다. ([§Cycle의 동치관계, ⁋명제 7](/ko/math/intersection_theory/equivalence_relations_on_cycles#prop7){: data-lid="g9b9p" })

## Albanese map

Curve의 Jacobian은 holomorphic 1-form들을 path를 따라 적분하여 얻어진다. 같은 구성을 $X$에 적용하자. $\omega\in H^0(X,\Omega_X^1)$은 closed form이므로 $c\mapsto(\omega\mapsto\int_c\omega)$는 homomorphism $H_1(X,\mathbb{Z})\rightarrow H^0(X,\Omega_X^1)^\ast$를 정의한다. Hodge decomposition에 의하여 $\omega\mapsto[\operatorname{Re}\omega]$는 real vector space의 isomorphism $H^0(X,\Omega_X^1)\cong H^1(X,\mathbb{R})$이므로 ([\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="52jff" }), 위의 homomorphism의 image는 lattice이다. 

::: 정의 1
복소토러스 

$$\operatorname{Alb}(X)=H^0(X,\Omega_X^1)^\ast/H_1(X,\mathbb{Z})$$

를 $X$의 *Albanese variety*라 부른다. 여기서 우변의 $H_1(X,\mathbb{Z})$는 위의 image를 뜻한다. 
:::

두 점 $x,y\in X$에 대하여 $y$에서 $x$까지의 path를 따른 적분은 path의 선택에 의존하지 않는 $\operatorname{Alb}(X)$의 원소 $\int_y^x$를 정의한다. Degree가 $0$인 $0$-cycle $\sum_i([x_i]-[y_i])$에 대하여 

$$\operatorname{alb}_X\Bigl(\sum_i([x_i]-[y_i])\Bigr)=\sum_i\int_{y_i}^{x_i}\in\operatorname{Alb}(X)$$

라 하자. 이는 cycle을 나타내는 방법에 의존하지 않는다. $X$가 curve이면 $\operatorname{Alb}(X)=\Jac(X)$이고 $\operatorname{alb}_X$는 Abel–Jacobi map이다. 

::: 명제 2
$\operatorname{alb}_X$는 전사인 homomorphism $A_0(X)_{\mathrm{hom}}\rightarrow\operatorname{Alb}(X)$를 정의한다. 또 $n\geq2$일 때, $n-1$개의 일반적인 hyperplane section의 교집합인 smooth curve $j:C\rightarrow X$에 대하여 $j_\ast:\operatorname{Alb}(C)\rightarrow\operatorname{Alb}(X)$는 전사이다. 
:::
::: 증명
Smooth projective variety들 사이의 morphism $\nu:X'\rightarrow X$에 대하여, $\int_{\nu\circ\gamma}\omega=\int_\gamma\nu^\ast\omega$이므로 $\nu^\ast:H^0(X,\Omega_X^1)\rightarrow H^0(X',\Omega_{X'}^1)$의 dual은 $\nu_\ast:\operatorname{Alb}(X')\rightarrow\operatorname{Alb}(X)$를 정의하고 $\operatorname{alb}_X\circ\nu_\ast=\nu_\ast\circ\operatorname{alb}_{X'}$이다. 

Rationally equivalent to $0$인 $0$-cycle은 $[V(0)]-[V(\infty)]$들의 합이고, 여기서 $V\subseteq X\times\mathbb{P}^1$은 $\mathbb{P}^1$로의 projection이 dominant인 curve이다. ([§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="oqsfm" }) $V$의 normalization을 $T$라 하고 $X$와 $\mathbb{P}^1$로의 projection이 정의하는 morphism을 $\nu:T\rightarrow X$, $h:T\rightarrow\mathbb{P}^1$이라 하면 이 cycle은 $\nu_\ast\divisor(h)$이다. $T$의 genus가 $0$이면 $\operatorname{Alb}(T)=0$이고, 그렇지 않으면 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋명제 3](/ko/math/riemann_surfaces/abel_theorem#prop3){: data-lid="r0ty2" }에 의하여 $\operatorname{alb}_T(\divisor(h))=0$이다. 따라서 $\operatorname{alb}_X(\nu_\ast\divisor(h))=0$이다. 

$n=1$이라 하자. $X$의 genus가 $0$이면 $\operatorname{Alb}(X)=0$이므로 $\operatorname{alb}_X$는 전사이고, genus가 $1$ 이상일 때 전사라는 것은 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="hq267" }이다. $n\geq2$라 하자. $j_\ast j^\ast=c_1(\mathcal{O}_X(1))^{n-1}\cup-:H^1(X,\mathbb{C})\rightarrow H^{2n-1}(X,\mathbb{C})$는 Hard Lefschetz 정리에 의하여 단사이므로 ([\[복소기하학\] §Hodge 이론, ⁋정리 13](/ko/math/complex_geometry/hodge_theory#thm13){: data-lid="7i6u0" }) $j^\ast:H^0(X,\Omega_X^1)\rightarrow H^0(C,\Omega_C^1)$도 단사이다. 따라서 그 dual과 $j_\ast:\operatorname{Alb}(C)\rightarrow\operatorname{Alb}(X)$는 전사이고, $\operatorname{alb}_C$가 전사이므로 $\operatorname{alb}_X$도 그러하다. 
:::

## Representable한 경우

$\operatorname{alb}_X$가 isomorphism이면 $A_0(X)_{\mathrm{hom}}$은 유한차원 복소토러스로 parametrize된다. 이보다 약하게, $A_0(X)_{\mathrm{hom}}$의 모든 원소가 정해진 개수의 점들로 표현되는지를 생각하자. 

::: 정의 3
정수 $d\geq1$이 존재하여 $A_0(X)_{\mathrm{hom}}$의 모든 원소가 

$$\sum_{j=1}^d[p_j]-\sum_{j=1}^d[q_j],\qquad p_j,q_j\in X$$

의 꼴로 쓰이면 $A_0(X)_{\mathrm{hom}}$이 *representable*이라 한다. 
:::

즉 representable이라는 것은 $2dn$차원 variety $X^d\times X^d$에서 $A_0(X)_{\mathrm{hom}}$으로의 map이 전사인 $d$가 존재한다는 것이다. 

::: 명제 4
Smooth projective curve $T$와 morphism $\nu:T\rightarrow X$가 존재하여 $\nu_\ast:A_0(T)_{\mathrm{hom}}\rightarrow A_0(X)_{\mathrm{hom}}$이 전사이면 $A_0(X)_{\mathrm{hom}}$은 representable이다. 특히 $\operatorname{alb}_X$가 단사이면 $A_0(X)_{\mathrm{hom}}$은 representable이다. 
:::
::: 증명
$T$의 genus를 $g$라 하고 $d=\max\{g,1\}$이라 하자. $t_0\in T$와 $T$ 위의 degree $0$인 divisor $\delta$에 대하여 Riemann–Roch 정리에 의하여 $h^0(T,\mathcal{O}(\delta+dt_0))\geq d+1-g\geq1$이므로, $\delta+dt_0$은 effective divisor $\sum_{j=1}^d[p_j]$와 linearly equivalent하다. 따라서 $A_0(T)_{\mathrm{hom}}$의 모든 원소는 $\sum_j[p_j]-d[t_0]$의 꼴이고, 그 $X$로의 image들이 $A_0(X)_{\mathrm{hom}}$ 전체이다. 

$\operatorname{alb}_X$가 단사라 하자. $n=1$이면 $T=X$로 두면 된다. $n\geq2$이면 [명제 2](#prop2){: data-lid="v56lf" }의 $C$를 생각하자. $\alpha\in A_0(X)_{\mathrm{hom}}$에 대하여 $\operatorname{Alb}(C)\rightarrow\operatorname{Alb}(X)$와 $\operatorname{alb}_C$가 전사이므로 $\operatorname{alb}_X(\alpha)=\operatorname{alb}_X(j_\ast\delta)$인 $\delta\in A_0(C)_{\mathrm{hom}}$이 존재하고, $\operatorname{alb}_X$가 단사이므로 $\alpha=j_\ast\delta$이다. 
:::

거꾸로 $A_0(X)_{\mathrm{hom}}$이 representable이면 $\operatorname{alb}_X$가 isomorphism이라는 것은 다음 정리의 첫째 결과이다. 둘째 결과는 representable이라는 가정 없이 성립한다. 

::: 정리 5 (Roitman)
$X$에 대하여 다음이 성립한다. 

1. $A_0(X)_{\mathrm{hom}}$이 representable이면 $\operatorname{alb}_X:A_0(X)_{\mathrm{hom}}\rightarrow\operatorname{Alb}(X)$는 isomorphism이다. 
2. $\operatorname{alb}_X$는 $A_0(X)_{\mathrm{hom}}$과 $\operatorname{Alb}(X)$의 torsion subgroup들 사이의 isomorphism을 유도한다. 
:::

따라서 $\operatorname{alb}_X$의 kernel은 torsion을 갖지 않는다. 또 $A_0(X)_{\mathrm{hom}}$은 divisible이므로 ([§Cycle의 동치관계, ⁋명제 2](/ko/math/intersection_theory/equivalence_relations_on_cycles#prop2){: data-lid="7t8ou" }) 이 kernel은 $\mathbb{Q}$-벡터공간이다. 실제로 kernel의 원소 $\alpha$와 $m\geq1$에 대하여 $\alpha=m\beta$이면 $\operatorname{alb}_X(\beta)$는 torsion이므로, 둘째 결과에 의하여 $\operatorname{alb}_X(\tau)=-\operatorname{alb}_X(\beta)$인 torsion 원소 $\tau$가 존재한다. $\operatorname{alb}_X(m\tau)=0$이므로 다시 둘째 결과에 의하여 $m\tau=0$이고, $\beta+\tau$는 $m(\beta+\tau)=\alpha$를 만족하는 kernel의 원소이다. 우리가 보일 것은 이 벡터공간이 매우 클 수 있다는 것이다. 

## Diagonal의 decomposition

$R$로 parametrize된 $0$-cycle의 family $\Gamma$를 생각하자. 각각의 $r\in R$에 대하여 $\Gamma_r$이 rationally equivalent to $0$이라 해도, 이를 보이는 유리함수들은 $r$마다 따로 주어진 것이다. 다음의 보조정리는 $R$의 충분히 일반적인 한 점에서의 rational equivalence가 $R$의 open subset 위로 확장된다는 것을 말한다. 이를 위하여 충분히 일반적인 점의 의미를 정하자. 

$k\subseteq\mathbb{C}$를 algebraically closed subfield라 하자. $k$ 위의 scheme $Y_0$에 대하여 $Y=Y_0\times_k\mathbb{C}$로 적고, 이 때 $Y$가 $k$ 위에서 정의되었다고 한다. $Y_0$가 variety이면 $Y$도 variety이고, $Y_0$의 cycle은 $Y$의 cycle을 정의하며 이는 rational equivalence를 보존한다. $k$ 위의 variety $R_0$에 대하여 점 $r\in R$이 $R_0$의 어떠한 proper closed subset $Z_0$에 대해서도 $Z$에 속하지 않으면 $r$을 *$k$-generic*이라 하자. 이는 $r$이 정의하는 morphism $\Spec\mathbb{C}\rightarrow R_0$의 image가 $R_0$의 generic point라는 것과 같고, 따라서 $k$-generic point는 $k$ 위의 embedding $k(R_0)\rightarrow\mathbb{C}$에 대응된다. 

$k$가 countable이면 $k(R_0)$은 $k$ 위에서 transcendence degree가 유한한 countable field이고 $\mathbb{C}$의 $k$ 위에서의 transcendence degree는 무한하므로, $k$-generic point는 항상 존재한다. 또 $\mathbb{C}$ 위의 유한 개의 scheme, morphism, cycle은 유한 개의 polynomial로 주어지므로, 이들은 모두 어떤 countable algebraically closed subfield $k\subseteq\mathbb{C}$ 위에서 정의된다. 

::: 보조정리 6
$k\subseteq\mathbb{C}$를 algebraically closed subfield, $R_0$를 $k$ 위의 $m$차원 smooth variety, $Y_0$를 $k$ 위의 scheme이라 하고, $\Gamma$를 $k$ 위에서 정의된 $R\times Y$의 $m$-cycle이라 하자. $r\in R$에 대하여 $\iota_r:\{r\}\rightarrow R$이라 하고 $\Gamma_r=\iota_r^!\Gamma\in A_0(Y)$라 하자. 어떤 $k$-generic point $r$에 대하여 $\Gamma_r=0$이면, 정수 $N\geq1$과 공집합이 아닌 open subset $U\subseteq R$이 존재하여 $A_m(U\times Y)$에서 $N\Gamma\vert_{U\times Y}=0$이다. 
:::
::: 증명
$\Gamma$를 정의하는 $k$ 위의 cycle을 $\Gamma_0=\sum_jn_j[\mathcal{G}_j]$라 하자. $r$은 $R_0$의 공집합이 아닌 모든 open subset에 속하므로 $R_0$를 open subset으로 바꾸어도 된다. 따라서 $R_0$를 dominate하지 않는 $\mathcal{G}_j$는 없고, generic flatness에 의하여 모든 $\mathcal{G}_j$가 $R_0$ 위에서 flat이라 하자. 

$k$ 위의 smooth variety $B$와 morphism $\rho:B\rightarrow R_0$에 대하여 $\Gamma_B=\sum_jn_j[\mathcal{G}_j\times_{R_0}B]$를 $B\times Y_0$의 cycle이라 하자. $\mathcal{G}_j\times_{R_0}B$는 $B$ 위에서 flat이므로, smooth variety들 사이의 morphism $\sigma:B'\rightarrow B$에 대하여 [§Local complete intersection morphism, ⁋명제 6](/ko/math/intersection_theory/local_complete_intersection_morphisms#prop6){: data-lid="l95zu" }의 셋째 결과로부터 $\sigma^!\Gamma_B=\Gamma_{B'}$이다. 같은 이유로 $\Gamma_r$은 scheme-theoretic fiber들의 cycle $\sum_jn_j[(\mathcal{G}_j)_r]$이다. 

$K=k(R_0)$라 하고 $r$에 의하여 $K\subseteq\mathbb{C}$로 보자. $\Gamma_r=0$이므로 [§Flat pullback과 localization, ⁋명제 1](/ko/math/intersection_theory/flat_pullback#prop1){: data-lid="26xof" }에 의하여 $\mathbb{P}^1$로의 projection이 dominant인 curve $V_1,\ldots,V_l\subseteq Y\times\mathbb{P}^1$이 존재하여 cycle의 등식 

$$\sum_jn_j[(\mathcal{G}_j)_r]=\sum_{i=1}^l\bigl([V_i(0)]-[V_i(\infty)]\bigr)\tag{1}$$

이 성립한다. $V_i$들은 유한 개의 polynomial로 정의되므로, $K$를 포함하고 $k$ 위에서 finitely generated인 field $L\subseteq\mathbb{C}$와 $Y_0\times_kL\times\mathbb{P}^1$의 subvariety $V_{i,L}$이 존재하여 $V_i=V_{i,L}\times_L\mathbb{C}$이다. $L$ 위의 서로 다른 subvariety들의 $\mathbb{C}$로의 base change는 공통된 component를 갖지 않으므로, 식 (1)은 $Y_0\times_kL$의 cycle의 등식으로도 성립한다. 

$B$를 function field가 $L$인 $k$ 위의 smooth variety라 하자. $B$를 open subset으로 바꾸면 $K\subseteq L$은 dominant morphism $\rho:B\rightarrow R_0$를 정의한다. $V_{i,L}$의 $B\times Y_0\times\mathbb{P}^1$에서의 closure를 $\mathcal{V}_i$라 하자. $B$의 generic point 위에서 $B\times Y_0$의 두 cycle $\Gamma_B$와 $\sum_i([\mathcal{V}_i(0)]-[\mathcal{V}_i(\infty)])$는 식 (1)에 의하여 같으므로, 이들의 차의 component는 모두 $B$를 dominate하지 않는다. 따라서 $B$를 다시 open subset으로 바꾸면 두 cycle은 같고, $B\times Y_0$의 Chow group에서 $\Gamma_B=0$이다. 

$\rho$의 generic fiber의 closed point를 하나 잡아 그 $B$에서의 closure를 $B_1$이라 하면 $\rho_1=\rho\vert_{B_1}:B_1\rightarrow R_0$는 dominant이고 generically finite이다. 표수가 $0$이므로 $R_0$를 open subset으로, $B$와 $B_1$을 그 preimage로 바꾸면 $B_1$은 smooth이고 $\rho_1$은 어떤 degree $N$의 finite étale morphism이다. $\Gamma_{B_1}$은 $\Gamma_B$의 Gysin pullback이므로 $\Gamma_{B_1}=0$이고, 

$$N\Gamma_0=(\rho_1\times\id)_\ast(\rho_1\times\id)^\ast\Gamma_0=(\rho_1\times\id)_\ast\Gamma_{B_1}=0$$

이 $R_0\times Y_0$의 Chow group에서 성립한다. 이를 $\mathbb{C}$로 base change하면 원하는 결과를 얻는다. 
:::

이제 $R=X$이고 $\Gamma$가 diagonal인 경우를 생각하자. $\Gamma_x=[x]$이므로, 모든 점이 작은 차원의 closed subset 위의 $0$-cycle과 rationally equivalent하다면 diagonal 자체가 특별한 모양의 cycle로 바뀌게 된다. 

::: 정리 7 (Bloch–Srinivas)
Closed subset $W\subseteq X$에 대하여 $A_0(W)\rightarrow A_0(X)$가 전사라 하자. 그럼 정수 $N\geq1$과 proper closed subset $D\subsetneq X$, 그리고 $D\times X$에 support를 갖는 cycle $Z_1$과 $X\times W$에 support를 갖는 cycle $Z_2$가 존재하여 

$$N[\Delta_X]=Z_1+Z_2$$

가 $A_n(X\times X)$에서 성립한다. 
:::
::: 증명
$W=X$이면 $Z_1=0$, $Z_2=[\Delta_X]$로 두면 된다. $W\neq X$라 하고 $Y=X\setminus W$라 하면, [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="ul9dt" }에 의하여 $A_0(Y)=0$이다. $X$와 $W$가 정의되는 countable algebraically closed field $k\subseteq\mathbb{C}$를 잡고, $\Gamma$를 $[\Delta_X]$의 $X\times Y$로의 restriction이라 하자. $k$-generic point $x$에 대하여 $\Gamma_x\in A_0(Y)=0$이므로 [보조정리 6](#lem6){: data-lid="dcint" }에 의하여 $N\geq1$과 $U\subseteq X$가 존재하여 $N[\Delta_X]$의 $U\times Y$로의 restriction은 $0$이다. $D=X\setminus U$라 하면 $U\times Y$의 여집합은 $(D\times X)\cup(X\times W)$이므로 다시 [§Flat pullback과 localization, ⁋명제 8](/ko/math/intersection_theory/flat_pullback#prop8){: data-lid="5z0qs" }에 의하여 $N[\Delta_X]$는 이 여집합에 support를 갖는 cycle과 rationally equivalent하다. 그 각각의 component는 $D\times X$ 또는 $X\times W$에 포함된다. 
:::

## Mumford 정리

Diagonal의 decomposition으로부터 holomorphic form에 대한 정보를 얻기 위해, cycle을 cohomology 사이의 map으로 보자. $Y$를 $m$차원 smooth projective variety, $Z\in A_m(Y\times X)$라 하자. $\omega\in H^l(X,\mathbb{C})$에 대하여 $Z^\ast\omega\in H^l(Y,\mathbb{C})$를 

$$Z^\ast\omega\cap[Y]=\pr_{1\ast}\bigl(\pr_2^\ast\omega\cap\cl(Z)\bigr)$$

를 만족하는 유일한 원소로 정의한다. 이는 $Z$에 대하여 linear이고, [§Cycle class map, ⁋정리 5](/ko/math/intersection_theory/cycle_class_map#thm5){: data-lid="576vt" }에 의하여 rational equivalence class만으로 결정된다. Hodge decomposition에 의하여 holomorphic $l$-form들의 공간 $H^0(X,\Omega_X^l)$은 $H^l(X,\mathbb{C})$의 부분공간이다. 

::: 보조정리 8
$m$차원 subvariety $V\subseteq Y\times X$와 $\omega\in H^0(X,\Omega_X^l)$에 대하여 다음이 성립한다. 

1. $V$가 morphism $g:Y\rightarrow X$의 graph이면 $[V]^\ast\omega=g^\ast\omega$이다. 
2. $\pr_1(V)\neq Y$이면 $[V]^\ast\omega=0$이다. 
3. $\dim\pr_2(V)<l$이면 $[V]^\ast\omega=0$이다. 
:::
::: 증명
Smooth projective variety $\widetilde{V}$에서 $V$로의 birational morphism을 택하고, 이를 $Y$와 $X$로의 projection과 합성한 것을 $a:\widetilde{V}\rightarrow Y$, $b:\widetilde{V}\rightarrow X$라 하자. $\cl[V]$는 $[\widetilde{V}]$의 pushforward이므로 projection formula에 의하여 $[V]^\ast\omega\cap[Y]=a_\ast(b^\ast\omega\cap[\widetilde{V}])$이다. 

1. $\widetilde{V}=Y$, $a=\id$, $b=g$로 택할 수 있다. 
2. $Y$의 Poincaré duality에 의하여, type이 $(p,q)$이고 $p+q=2m-l$인 임의의 closed form $\eta$에 대하여 

    $$\int_Y[V]^\ast\omega\cup[\eta]=\int_{\widetilde{V}}b^\ast\omega\wedge a^\ast\eta$$

    가 $0$임을 보이면 된다. $\widetilde{V}$의 차원은 $m$이고 $b^\ast\omega\wedge a^\ast\eta$의 type은 $(l+p,q)$이므로 $q\neq m$이면 이는 $0$이다. $q=m$이라 하자. $a$의 image의 차원은 $m$보다 작으므로 $a$의 derivative의 complex rank는 모든 점에서 $m$보다 작고, 따라서 type이 $(p,m)$인 $\eta$에 대하여 $a^\ast\eta=0$이다. 
3. $b$의 image의 차원이 $l$보다 작으므로 $b$의 derivative의 complex rank는 모든 점에서 $l$보다 작고, 따라서 $b^\ast\omega=0$이다. 
:::

::: 정리 9
Closed subset $W\subseteq X$에 대하여 $A_0(W)\rightarrow A_0(X)$가 전사이면, 모든 $l>\dim W$에 대하여 $H^0(X,\Omega_X^l)=0$이다. 
:::
::: 증명
[정리 7](#thm7){: data-lid="o6l9g" }의 $N[\Delta_X]=Z_1+Z_2$를 생각하자. $\omega\in H^0(X,\Omega_X^l)$에 대하여 [보조정리 8](#lem8){: data-lid="3f4tf" }의 첫째 결과에 의하여 $N[\Delta_X]^\ast\omega=N\omega$이다. $Z_1$의 component는 $D\times X$에 포함되므로 둘째 결과에 의하여 $Z_1^\ast\omega=0$이고, $Z_2$의 component는 $X\times W$에 포함되고 $\dim W<l$이므로 셋째 결과에 의하여 $Z_2^\ast\omega=0$이다. 따라서 $\omega=0$이다. 
:::

가령 $A_0(X)_{\mathrm{hom}}=0$이면 $W$를 한 점으로 택할 수 있으므로, 모든 $l\geq1$에 대하여 $H^0(X,\Omega_X^l)=0$이다. 또 $H^0(X,\Omega_X^2)\neq0$이면 $A_0(X)$는 $X$에 포함되는 어떠한 curve의 $0$-cycle로도 생성되지 않는다. 이제 [보조정리 6](#lem6){: data-lid="epabp" }을 $X$의 점들의 순서쌍으로 parametrize된 family에 적용하면 $A_0(X)_{\mathrm{hom}}$이 representable이 아니라는 것까지 얻을 수 있다. 

::: 정리 10 (Mumford)
어떤 $l\geq2$에 대하여 $H^0(X,\Omega_X^l)\neq0$이면 $A_0(X)_{\mathrm{hom}}$은 representable이 아니다. 특히 surface $S$가 $p_g(S)=h^0(S,\omega_S)>0$을 만족하면 $A_0(S)_{\mathrm{hom}}$은 representable이 아니고, $\operatorname{alb}_S$는 단사가 아니다. 
:::
::: 증명
$A_0(X)_{\mathrm{hom}}$이 representable이라 하고 [정의 3](#def3){: data-lid="wfnv6" }의 $d$를 잡자. $m>2dn$인 정수 $m$을 고정한다. 점 $x_0\in X$를 고정하고, $X$와 $x_0$이 정의되는 countable algebraically closed field $k\subseteq\mathbb{C}$를 잡자. $k$ 위의 variety를 $X_0$라 하자. 

*Family의 구성.* $X^m$의 $k$-generic point $z=(z_1,\ldots,z_m)$에 대하여 

$$\sum_{i=1}^m[z_i]-m[x_0]=\sum_{j=1}^d[p_j]-\sum_{j=1}^d[q_j]\in A_0(X)\tag{2}$$

인 $p=(p_j),q=(q_j)\in X^d$가 존재한다. $(z,p,q)$가 정의하는 morphism $\Spec\mathbb{C}\rightarrow X_0^m\times X_0^d\times X_0^d$의 image의 closure를 $R_0'$이라 하면, 이는 $k$ 위의 projective variety이고 $(z,p,q)$는 그 $k$-generic point이다. $z$는 $X^m$의 $k$-generic point이므로 $R_0'\rightarrow X_0^m$은 전사이다. $R_0\rightarrow R_0'$을 smooth projective variety로부터의 birational morphism이라 하면, 이는 $R_0'$의 공집합이 아닌 open subset 위에서 isomorphism이므로 $(z,p,q)$는 $R$의 $k$-generic point $r$로 lift된다. $R$에서 $X$로의 projection들을 각각 $g_i$ $(1\leq i\leq m)$, $u_j,w_j$ $(1\leq j\leq d)$라 하고, morphism $g$의 graph를 $\Gamma_g$로 적어 다음의 cycle 

$$\Gamma=\sum_{i=1}^m[\Gamma_{g_i}]-m[R\times x_0]-\sum_{j=1}^d[\Gamma_{u_j}]+\sum_{j=1}^d[\Gamma_{w_j}]$$

을 생각하자. 식 (2)에 의하여 $\Gamma_r=0$이므로, [보조정리 6](#lem6){: data-lid="ytrq5" }에 의하여 $N\geq1$과 open subset $U\subseteq R$이 존재하여 $U\times X$ 위에서 $N\Gamma=0$이다. 따라서 $N\Gamma$는 $(R\setminus U)\times X$에 support를 갖는 cycle과 rationally equivalent하고, [보조정리 8](#lem8){: data-lid="9ll71" }의 둘째 결과에 의하여 $\Gamma^\ast\omega=0$이다. 여기서 $\omega$는 $H^0(X,\Omega_X^l)$의 $0$이 아닌 원소이다. $R\times x_0$은 상수인 morphism의 graph이므로 첫째 결과에 의하여 $R$ 위의 holomorphic $l$-form의 등식 

$$\sum_{i=1}^mg_i^\ast\omega=\sum_{j=1}^d\bigl(u_j^\ast\omega-w_j^\ast\omega\bigr)\tag{3}$$

을 얻는다. 

*Kernel의 비교.* 식 (3)의 form을 $\theta$라 하고, tangent vector $v$와의 contraction을 $\iota_v$로 적자. $R$의 점 $y$에서 $\iota_v\theta=0$인 $v\in T_yR$들의 부분공간을 $K_y$라 하자. 우변은 $(u_1,\ldots,u_d,w_1,\ldots,w_d):R\rightarrow X^{2d}$를 따른 pullback이므로 $K_y$는 이 morphism의 derivative의 kernel을 포함한다. 따라서 $K_y$의 $T_yR$에서의 codimension은 $2dn$ 이하이다. 

한편 $g=(g_1,\ldots,g_m):R\rightarrow X^m$은 전사이므로, 일반적인 $y$에서 $g$의 derivative는 전사이고 $g_i(y)$에서의 $\omega$의 값 $\omega_i$는 모두 $0$이 아니다. 좌변은 $X^m$ 위의 form $\sum_i\pr_i^\ast\omega$의 pullback이므로, $K_y$의 codimension은 $\bigoplus_iT_{g_i(y)}X$에서 $\sum_i\pr_i^\ast\omega_i$의 kernel의 codimension과 같다. $v=(v_1,\ldots,v_m)$이 이 kernel에 속하면 

$$\sum_{i=1}^m\pr_i^\ast(\iota_{v_i}\omega_i)=0$$

이다. $l-1\geq1$이므로 이 합의 항들은 $\bigwedge^{l-1}\bigl(\bigoplus_iT_{g_i(y)}^\ast X\bigr)$의 서로 다른 direct summand $\bigwedge^{l-1}T_{g_i(y)}^\ast X$에 속하고, 따라서 모든 $i$에 대하여 $\iota_{v_i}\omega_i=0$이다. $\omega_i\neq0$이므로 이러한 $v_i$들은 $T_{g_i(y)}X$의 proper subspace를 이루고, kernel의 codimension은 $m$ 이상이다. 그러나 $m>2dn$이므로 이는 모순이다. 

마지막 주장은 [명제 4](#prop4){: data-lid="77xpl" }로부터 얻는다. 
:::

증명에서 $l\geq2$라는 가정은 $\iota_{v_i}\omega_i$들이 서로 상쇄될 수 없다는 것에 사용되었다. $l=1$이면 이들은 모두 상수이므로 상쇄될 수 있고, 실제로 holomorphic 1-form을 갖는 curve의 $A_0$은 representable이다. 

$S\subseteq\mathbb{P}^3$가 smooth quartic surface이면 $S$는 K3 surface이므로 ([\[대수다양체\] §K3 Surfaces, ⁋예시 2](/ko/math/algebraic_varieties/k3_surfaces#ex2){: data-lid="tb7vl" }) $p_g(S)=1$이고 $H^1(S,\mathcal{O}_S)=0$이다. ([\[대수다양체\] §K3 Surfaces, ⁋정리 4](/ko/math/algebraic_varieties/k3_surfaces#thm4){: data-lid="5vj0k" }) 따라서 $\operatorname{Alb}(S)=0$이지만 $A_0(S)_{\mathrm{hom}}$은 representable이 아니다. 즉 이 group의 어떠한 원소도 degree와 $\operatorname{alb}_S$로는 $0$과 구별되지 않는다. Abelian surface의 경우에는 $\operatorname{alb}$의 kernel의 원소를 직접 적을 수 있다. 

::: 예시 11
$X$를 차원이 $2$ 이상인 abelian variety라 하면 $\Omega_X^1$은 trivial bundle이고 $\operatorname{Alb}(X)=X$이다. $a,b\in X$에 대하여 

$$z(a,b)=[a+b]-[a]-[b]+[0]\in A_0(X)_{\mathrm{hom}}$$

이라 하면 $\operatorname{alb}_X(z(a,b))=(a+b)-a-b=0$이다. 만일 모든 $a,b$에 대하여 $z(a,b)=0$이라면 $a\mapsto[a]-[0]$은 homomorphism $X\rightarrow A_0(X)_{\mathrm{hom}}$이다. $A_0(X)_{\mathrm{hom}}$은 $[a]-[0]$들로 생성되므로 이 homomorphism은 전사이고, $A_0(X)_{\mathrm{hom}}$의 모든 원소는 $[a]-[0]$의 꼴이다. 이는 $A_0(X)_{\mathrm{hom}}$이 representable이라는 것인데, $H^0(X,\Omega_X^2)\neq0$이므로 [정리 10](#thm10){: data-lid="wj0bz" }에 모순이다. 따라서 $z(a,b)\neq0$인 $a,b$가 존재한다. 

이와 달리 $X$가 elliptic curve이면 항상 $z(a,b)=0$이다. 실제로 이는 $\operatorname{alb}_X$가 단사라는 것의 한 경우이고, $z(a,b)=0$은 elliptic curve의 덧셈을 정의하는 linear equivalence이다. 
:::

## Bloch conjecture

Surface $S$에 대하여 [정리 10](#thm10){: data-lid="k03dp" }은 $\operatorname{alb}_S$가 isomorphism이면 $p_g(S)=0$이라는 것이다. Bloch는 그 역이 성립할 것으로 추정하였다. 

::: misc 추정 12 (Bloch) {#conj12}
Smooth projective surface $S$가 $p_g(S)=0$을 만족하면 $\operatorname{alb}_S:A_0(S)_{\mathrm{hom}}\rightarrow\operatorname{Alb}(S)$는 isomorphism이다. 
:::

[명제 2](#prop2){: data-lid="pm5yk" }에 의하여 이는 $\operatorname{alb}_S$가 단사라는 것과 같다. 가령 smooth projective curve $C$에 대하여 $S=C\times\mathbb{P}^1$이면 $p_g(S)=0$이다. [§사영다발과 벡터다발의 Chow group, ⁋정리 2](/ko/math/intersection_theory/projective_bundles#thm2){: data-lid="ybn92" }에 의하여 $\pr_1$은 isomorphism $A_0(S)\cong A_0(C)$를 유도하고, $\mathbb{P}^1$은 holomorphic 1-form을 갖지 않으므로 $\operatorname{Alb}(S)\cong\Jac(C)$이다. 따라서 이 경우 추정이 성립한다. 이 예시에서는 $S$가 rational curve들로 덮이므로 $0$-cycle을 $C\times0$ 위로 옮길 수 있었다. 

Bloch, Kas, Lieberman은 $S$의 Kodaira dimension이 $2$보다 작은 경우에 이 추정을 증명하였다. 특히 [§Cycle의 동치관계, ⁋예시 9](/ko/math/intersection_theory/equivalence_relations_on_cycles#ex9){: data-lid="mjpv2" }에서 구성한 $S$에 대하여 $A_0(S)=\mathbb{Z}$이다. Kodaira dimension이 $2$인 경우, 즉 general type의 surface에 대해서는 이 추정이 몇몇 종류의 surface에서만 확인되었다. 다음은 그 가운데 하나이다. 

::: 예시 13 (Godeaux surface)
$\zeta$를 $1$의 primitive 5th root라 하고, $G=\mathbb{Z}/5\mathbb{Z}$의 generator가 $\mathbb{P}^3$에 $\x_i\mapsto\zeta^i\x_i$ $(i=0,1,2,3)$로 작용한다 하자. Fermat quintic $S=\{\x_0^5+\x_1^5+\x_2^5+\x_3^5=0\}$은 $G$의 작용에 의해 보존된다. $\zeta^0,\ldots,\zeta^3$은 서로 다르므로 항등원이 아닌 $G$의 원소의 $\mathbb{P}^3$에서의 fixed point는 네 coordinate point뿐이고, 이들은 $S$에 속하지 않는다. 따라서 $\Sigma=S/G$는 smooth projective surface이다. $\omega_S=\mathcal{O}_S(1)$은 ample이므로 $S$와 $\Sigma$는 general type이다. 

$H^0(S,\omega_S)$는 $\x_0,\ldots,\x_3$에 대응되는 네 개의 $2$-form을 basis로 갖는다. $F$를 $S$의 방정식이라 하면 이들은 $\x_i\sum_j(-1)^j\x_j\dd{\x_0}\wedge\cdots\wedge\widehat{\dd{\x_j}}\wedge\cdots\wedge\dd{\x_3}/F$의 residue이므로, $\x_i$에 대응되는 form에 $G$의 generator는 $\zeta^{i+(0+1+2+3)}=\zeta^{i+1}$로 작용한다. $i=0,1,2,3$에 대하여 이는 $1$이 아니므로 $G$-invariant인 $2$-form은 $0$뿐이고, $p_g(\Sigma)=0$이다. $H^1(S,\mathcal{O}_S)=0$이므로 $H^1(\Sigma,\mathcal{O}_\Sigma)=0$이고 $\operatorname{Alb}(\Sigma)=0$이다. 따라서 이 경우 [추정 12](#conj12){: data-lid="d9ubu" }는 $\Sigma$의 임의의 두 점이 rationally equivalent하다는 것이고, 이는 Inose와 Mizukami에 의하여 증명되었다. 

반면 $p_g(S)=4$이므로 [정리 10](#thm10){: data-lid="4kjim" }에 의하여 $A_0(S)_{\mathrm{hom}}$은 representable이 아니다. 따라서 $S$의 모든 점들이 서로 rationally equivalent한 것은 아니지만, $S\rightarrow\Sigma$를 따라 옮기면 이들은 모두 같은 class가 된다. 
:::

---

**참고문헌**

**[Voi]** C. Voisin, *Hodge Theory and Complex Algebraic Geometry II*, Cambridge University Press, 2003.  
**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[Mum]** D. Mumford, Rational equivalence of $0$-cycles on surfaces, *Journal of Mathematics of Kyoto University* 9 (1969), 195–204.  
**[Roi]** A. A. Roitman, The torsion of the group of $0$-cycles modulo rational equivalence, *Annals of Mathematics* 111 (1980), 553–569.  
**[BS]** S. Bloch and V. Srinivas, Remarks on correspondences and algebraic cycles, *American Journal of Mathematics* 105 (1983), 1235–1253.  
**[BKL]** S. Bloch, A. Kas and D. Lieberman, Zero cycles on surfaces with $p_g=0$, *Compositio Mathematica* 33 (1976), 135–145.  
**[IM]** H. Inose and M. Mizukami, Rational equivalence of $0$-cycles on some surfaces of general type with $p_g=0$, *Mathematische Annalen* 244 (1979).
