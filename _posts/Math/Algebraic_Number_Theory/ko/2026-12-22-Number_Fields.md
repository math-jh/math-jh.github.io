---
title: "수체와 정수환"
description: "Number field와 그 ring of integers를 정의하고, trace form이 non-degenerate인 것과 extension이 separable인 것이 동치임을 보인다. 이로부터 integral basis의 존재와 ring of integers가 Dedekind domain임을 증명한다."
excerpt: "Trace form의 non-degeneracy, integral basis, ring of integers가 Dedekind domain이라는 사실"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/number_fields
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 1

published: false
---

양의 정수가 두 제곱수의 합인지를 판정하는 문제는 $\mathbb{Z}$ 안에서 직접 다루는 것보다 $\mathbb{Q}(i)$의 subring $\mathbb{Z}[i]$에서의 인수분해로 옮겨 다루는 것이 편하다. ([\[정수론\] §가우스 정수와 두 제곱수의 합, ⁋정리 9](/ko/math/number_theory/gaussian_integers#thm9){: data-lid="ej6ry" }) 이 방법을 $\mathbb{Q}$의 다른 finite extension $\mathbb{K}$로 확장하려면 우선 $\mathbb{K}$ 안에서 $\mathbb{Z}$의 역할을 할 subring을 정해야 한다. 

가장 단순한 시도는 $\mathbb{K}=\mathbb{Q}(\theta)$로 쓰고 $\mathbb{Z}[\theta]$를 택하는 것이지만, 이 ring은 $\theta$의 선택에 의존한다. 가령 $\mathbb{Q}(\sqrt{5})=\mathbb{Q}(2\sqrt{5})$이지만 $\mathbb{Z}[2\sqrt{5}]\subsetneq \mathbb{Z}[\sqrt{5}]$이다. 뿐만 아니라 $\mathbb{Z}[\sqrt{5}]$ 또한 충분히 크지 않은데, $(1+\sqrt{5})/2$는 $\mathbb{Z}[\sqrt{5}]$의 field of fraction에 속하고 monic polynomial $\x^2-\x-1$의 해이지만 $\mathbb{Z}[\sqrt{5}]$에는 속하지 않으므로 $\mathbb{Z}[\sqrt{5}]$는 normal domain이 아니다. Ideal들이 prime ideal들의 곱으로 유일하게 분해되는 것을 보장해주는 것은 Dedekind domain의 조건이고 ([\[가환대수학\] §인자, ⁋따름정리 4](/ko/math/commutative_algebra/divisors#cor4){: data-lid="ofekv" }), 여기에는 normal이라는 조건이 들어있으므로 우리는 처음부터 $\mathbb{Z}$에 대해 integral인 원소를 모두 모은 것을 생각한다.

## 수체와 정수환

::: 정의 1
$\mathbb{Q}$의 finite extension $\mathbb{K}$를 *number field<sub>수체</sub>*라 부른다. Number field $\mathbb{K}$의 원소 중 $\mathbb{Z}$에 대해 integral인 것을 *algebraic integer<sub>대수적 정수</sub>*라 부르고, 이들을 모두 모은 것, 즉 $\mathbb{K}$에서의 $\mathbb{Z}$의 integral closure를 $\mathbb{K}$의 *ring of integers*라 부르고 $\mathcal{O}_\mathbb{K}$로 적는다. 
:::

$\mathcal{O}_\mathbb{K}$가 실제로 $\mathbb{K}$의 subring인 것은 [\[가환대수학\] §정수적 확장, ⁋정리 6](/ko/math/commutative_algebra/integral_extension#thm6){: data-lid="diqrp" }의 결과이다. 

이 글의 결과들은 대부분 $\mathbb{Z}$와 $\mathbb{Q}$ 대신 normal domain과 그 field of fraction에 대해서도 성립하고, 이렇게 일반화된 형태는 뒤에서 $\mathbb{Z}$의 localization이나 completion을 다룰 때에도 쓰인다. 따라서 이 글에서는 normal domain $A$와 그 field of fraction $\mathbb{K}=\Frac(A)$, degree $n$의 finite extension $\mathbb{L}/\mathbb{K}$를 고정하고, $\mathbb{L}$에서의 $A$의 integral closure를 $B$로 적는다. $\mathbb{Z}$는 PID이므로 UFD이고 ([\[환론\] §정역, ⁋정리 19](/ko/math/ring_theory/integral_domains#thm19){: data-lid="j4x01" }), 따라서 normal domain이다. ([\[가환대수학\] §정수적 확장, ⁋명제 9](/ko/math/commutative_algebra/integral_extension#prop9){: data-lid="615eh" }) 즉 $A=\mathbb{Z}$로 두면 number field $\mathbb{L}$과 $B=\mathcal{O}_\mathbb{L}$을 얻는다.

::: 명제 2
위에서 고정한 $A,\mathbb{K},\mathbb{L},B$에 대하여 다음이 성립한다. 

1. 임의의 $\alpha\in \mathbb{L}$에 대하여, $a\alpha\in B$이도록 하는 $0$이 아닌 $a\in A$가 존재한다. 특히 $\mathbb{L}=\Frac(B)$이다.
2. $B\cap \mathbb{K}=A$이고, $B$는 normal domain이다. 
3. $\alpha\in \mathbb{L}$의 $\mathbb{K}$ 위에서의 minimal polynomial을 $f$라 하자. 그럼 $\alpha\in B$인 것과 $f\in A[\x]$인 것이 동치이다. 또, 이 때 $\chi_{\mathbb{L}/\mathbb{K},\alpha}\in A[\x]$이고, 특히 $\tr_{\mathbb{L}/\mathbb{K}}(\alpha)$와 $N_{\mathbb{L}/\mathbb{K}}(\alpha)$는 $A$의 원소이다. 
:::
::: 증명
1. $\alpha$는 $\mathbb{K}$에 대해 algebraic이므로 $\alpha^m+c_{m-1}\alpha^{m-1}+\cdots+c_0=0$이도록 하는 $c_i\in \mathbb{K}$가 존재한다. $c_i$들의 공통분모 $a\in A$를 택하고 양변에 $a^m$을 곱하면 

    $$(a\alpha)^m+(ac_{m-1})(a\alpha)^{m-1}+\cdots+(a^{m-1}c_1)(a\alpha)+a^mc_0=0$$

    이고, 이 식의 계수들은 모두 $A$에 속하므로 $a\alpha\in B$이다. 
2. $B\cap \mathbb{K}$는 $\mathbb{K}$에서의 $A$의 integral closure이고 $A$가 normal domain이므로 $B\cap \mathbb{K}=A$이다. 이제 $\beta\in \mathbb{L}$이 $B$에 대해 integral이라 하고, $\beta$를 해로 갖는 monic polynomial의 계수들을 $b_0,\ldots, b_{m-1}\in B$라 하자. $A'=A[b_0,\ldots, b_{m-1}]$은 유한히 많은 integral element로 생성되므로 [\[가환대수학\] §정수적 확장, ⁋보조정리 4](/ko/math/commutative_algebra/integral_extension#lem4){: data-lid="s9dre" }에 의하여 finitely generated $A$-module이고, 같은 이유로 $A'[\beta]$는 finitely generated $A'$-module이다. 따라서 $A'[\beta]$는 finitely generated $A$-module이고, 다시 같은 보조정리에 의하여 $\beta$는 $A$에 대해 integral이므로 $\beta\in B$이다. 
3. $f\in A[\x]$라면 $f$가 monic이므로 $\alpha\in B$이다. 거꾸로 $\alpha\in B$라면 [\[가환대수학\] §정수적 확장과 아이디얼, ⁋보조정리 5](/ko/math/commutative_algebra/lying_over_and_going_up#lem5){: data-lid="4nfhd" }의 첫째 결과에 의하여 $f\in A[\x]$이다. 한편 $\alpha$를 곱하는 $\mathbb{K}$-linear map을 $\mathbb{K}(\alpha)$ 위에서 생각하면, 그 특성다항식은 $\alpha$를 해로 갖고 degree가 $[\mathbb{K}(\alpha):\mathbb{K}]=\deg f$인 monic polynomial이므로 $f$와 같다. ([\[체론\] §대수적 확장, ⁋정리 15](/ko/math/field_theory/algebraic_extensions#thm15){: data-lid="h4m7q" }) 이제 $r=[\mathbb{L}:\mathbb{K}(\alpha)]$라 하면 $\mathbb{L}$은 $\mathbb{K}(\alpha)$-벡터공간으로서 $\mathbb{K}(\alpha)^r$과 isomorphic하므로

    $$\chi_{\mathbb{L}/\mathbb{K},\alpha}=f^r\in A[\x]$$

    이고, $\tr_{\mathbb{L}/\mathbb{K}}(\alpha)$와 $N_{\mathbb{L}/\mathbb{K}}(\alpha)$는 부호를 제외하면 이 polynomial의 계수이다. 
:::

셋째 결과는 주어진 원소가 algebraic integer인지를 계산으로 판정할 수 있게 해 준다. 

::: 예시 3
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$라 하자. $\alpha=a+b\sqrt{-5}$ ($a,b\in \mathbb{Q}$)가 algebraic integer라면 [명제 2](#prop2){: data-lid="g2aub" }의 셋째 결과에 의하여 

$$\tr_{\mathbb{K}/\mathbb{Q}}(\alpha)=2a,\qquad N_{\mathbb{K}/\mathbb{Q}}(\alpha)=a^2+5b^2$$

이 모두 정수이다. $s=2a$, $t=2b$라 하면 $5t^2=4N_{\mathbb{K}/\mathbb{Q}}(\alpha)-s^2$은 정수이고, $5$는 제곱인수를 갖지 않으므로 $t$ 또한 정수이다. 그럼 $s^2+5t^2\equiv 0\pmod{4}$로부터 $s^2+t^2\equiv 0\pmod{4}$이고, 제곱수를 $4$로 나눈 나머지는 $0$ 또는 $1$이므로 $s$와 $t$는 모두 짝수이다. 즉 $a,b\in \mathbb{Z}$이고, 거꾸로 $\mathbb{Z}[\sqrt{-5}]$의 원소는 모두 algebraic integer이므로 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt{-5}]$이다. 

그런데 $\mathbb{Z}[\sqrt{-5}]$는 UFD가 아니다. 실제로 [\[환론\] §정역, ⁋예시 13](/ko/math/ring_theory/integral_domains#ex13){: data-lid="396yh" }에서 $3$은 $\mathbb{Z}[\sqrt{-5}]$의 irreducible element이지만 prime element가 아님을 보았다. 
:::

## Trace form

$B$의 module 구조를 살펴보기 위해서는 $B$의 원소의 coordinate를 $A$의 원소로 읽어낼 방법이 필요하고, [명제 2](#prop2){: data-lid="k1guc" }의 셋째 결과에 의하여 trace가 이 역할을 할 수 있다. 우선 $\mathbb{L}/\mathbb{K}$가 separable일 때 trace와 norm을 $\mathbb{L}$의 embedding들로 나타내자. 이 경우 $\mathbb{L}$은 étale $\mathbb{K}$-algebra이므로 [\[체론\] §에탈대수, ⁋명제 8](/ko/math/field_theory/etale_algebras#prop8){: data-lid="ua6yw" }과 [\[체론\] §에탈대수, ⁋따름정리 7](/ko/math/field_theory/etale_algebras#cor7){: data-lid="mywlf" }에 의하여 $\mathbb{K}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$는 정확히 $n=[\mathbb{L}:\mathbb{K}]$개 존재한다. 

::: 명제 4
$\mathbb{L}/\mathbb{K}$가 degree $n$의 finite separable extension이라 하고, $\mathbb{K}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$들을 $\sigma_1,\ldots, \sigma_n$이라 하자. 그럼 다음이 성립한다. 

1. 임의의 $\alpha\in \mathbb{L}$에 대하여 다음의 식

    $$\chi_{\mathbb{L}/\mathbb{K},\alpha}(\x)=\prod_{i=1}^n(\x-\sigma_i(\alpha)),\qquad \tr_{\mathbb{L}/\mathbb{K}}(\alpha)=\sum_{i=1}^n\sigma_i(\alpha),\qquad N_{\mathbb{L}/\mathbb{K}}(\alpha)=\prod_{i=1}^n\sigma_i(\alpha)$$

    이 성립한다. 
2. $\mathbb{L}/\mathbb{K}$의 subextension $\mathbb{M}/\mathbb{K}$에 대하여 $\tr_{\mathbb{L}/\mathbb{K}}=\tr_{\mathbb{M}/\mathbb{K}}\circ\tr_{\mathbb{L}/\mathbb{M}}$이고 $N_{\mathbb{L}/\mathbb{K}}=N_{\mathbb{M}/\mathbb{K}}\circ N_{\mathbb{L}/\mathbb{M}}$이다. 
:::
::: 증명
1. [\[체론\] §에탈대수, ⁋따름정리 7](/ko/math/field_theory/etale_algebras#cor7){: data-lid="sigy3" }에 의하여 $\sigma_1,\ldots, \sigma_n$은 $\overline{\mathbb{K}}$-벡터공간 $\Hom_\mathbb{K}(\mathbb{L}, \overline{\mathbb{K}})\cong(\overline{\mathbb{K}}\otimes_\mathbb{K}\mathbb{L})^\ast$의 basis이고, 따라서 다음의 $\overline{\mathbb{K}}$-algebra homomorphism

    $$\overline{\mathbb{K}}\otimes_\mathbb{K}\mathbb{L}\rightarrow \overline{\mathbb{K}}^n;\qquad \lambda\otimes x\mapsto (\lambda\sigma_1(x),\ldots,\lambda\sigma_n(x))$$

    은 isomorphism이다. 이 isomorphism을 통해 $1\otimes\alpha$를 곱하는 것은 대각성분이 $\sigma_1(\alpha),\ldots, \sigma_n(\alpha)$인 대각행렬을 곱하는 것이 된다. 한편 $\chi_{\mathbb{L}/\mathbb{K},\alpha}$는 [\[다중선형대수학\] §노름과 대각합, ⁋정의 1](/ko/math/multilinear_algebra/norms_and_traces#def1){: data-lid="0dn1n" } 이후의 논의에 의하여 base change로 변하지 않으므로 첫째 식을 얻고, 나머지는 이 식의 계수를 비교한 것이다. 
2. $\overline{\mathbb{K}}$를 $\mathbb{L}$을 포함하도록 택하고, $\mathbb{M}\hookrightarrow \overline{\mathbb{K}}$를 inclusion으로 보아 $\mathbb{M}$의 algebraic closure로도 생각하자. $\mathbb{K}$-homomorphism $\mathbb{M}\rightarrow \overline{\mathbb{K}}$들을 $\tau_1,\ldots, \tau_m$, $\mathbb{M}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$들을 $\rho_1,\ldots, \rho_r$이라 하면 [\[체론\] §분리가능확대체, ⁋명제 15](/ko/math/field_theory/separable_extensions#prop15){: data-lid="fr1e5" }에 의하여 $\mathbb{L}/\mathbb{M}$과 $\mathbb{M}/\mathbb{K}$는 모두 separable이므로 $m=[\mathbb{M}:\mathbb{K}]$, $r=[\mathbb{L}:\mathbb{M}]$이다. [\[체론\] §갈루아 확장, ⁋명제 1](/ko/math/field_theory/galois_extension#prop1){: data-lid="oo3j1" }을 이용하여 각각의 $\tau_j$를 $\overline{\mathbb{K}}$의 $\mathbb{K}$-automorphism $\widetilde{\tau}_j$로 확장하자. 그럼 $mr=n$개의 $\mathbb{K}$-homomorphism $\widetilde{\tau}_j\circ\rho_k:\mathbb{L}\rightarrow \overline{\mathbb{K}}$는 서로 다르다. 실제로 이를 $\mathbb{M}$으로 제한하면 $\tau_j$가 되어 $j$가 결정되고, $\widetilde{\tau}_j$가 단사이므로 $\rho_k$ 또한 결정된다. 따라서 이들은 $\sigma_1,\ldots, \sigma_n$ 전체이고 첫째 결과로부터 

    $$\tr_{\mathbb{L}/\mathbb{K}}(\alpha)=\sum_{j=1}^m\widetilde{\tau}_j\left(\sum_{k=1}^r\rho_k(\alpha)\right)=\sum_{j=1}^m\tau_j\bigl(\tr_{\mathbb{L}/\mathbb{M}}(\alpha)\bigr)=\tr_{\mathbb{M}/\mathbb{K}}\bigl(\tr_{\mathbb{L}/\mathbb{M}}(\alpha)\bigr)$$

    을 얻는다. 합을 곱으로 바꾸면 norm에 대한 식을 얻는다. 
:::

::: 정의 5
Finite extension $\mathbb{L}/\mathbb{K}$에 대하여, $\mathbb{K}$-벡터공간 $\mathbb{L}$ 위에 정의된 다음의 symmetric bilinear form

$$\mathbb{L}\times \mathbb{L}\rightarrow \mathbb{K};\qquad (x,y)\mapsto \tr_{\mathbb{L}/\mathbb{K}}(xy)$$

을 $\mathbb{L}/\mathbb{K}$의 *trace form*이라 부른다. 
:::

Trace form을 이용하여 coordinate를 읽어내기 위해서는 이것이 non-degenerate여야 한다. 이는 항상 성립하는 것은 아니다. 가령 $\mathbb{K}=\mathbb{F}_p(t)$와 $\mathbb{L}=\mathbb{K}(t^{1/p})$를 생각하면, $1\leq i\leq p-1$에 대해 $t^{i/p}$의 minimal polynomial은 $\x^p-t^i$이므로 그 trace는 $0$이고, $\tr_{\mathbb{L}/\mathbb{K}}(1)=p=0$이다. 즉 $\mathbb{L}/\mathbb{K}$의 trace form은 항등적으로 $0$이다. 일반적으로는 다음이 성립한다. 

::: 명제 6
Finite extension $\mathbb{L}/\mathbb{K}$에 대하여, trace form이 non-degenerate인 것과 $\mathbb{L}/\mathbb{K}$가 separable인 것이 동치이다. 
:::
::: 증명
우선 $\mathbb{L}/\mathbb{K}$가 separable이라 하고, $\mathbb{L}$의 $0$이 아닌 원소 $x$가 모든 $y\in \mathbb{L}$에 대하여 $\tr_{\mathbb{L}/\mathbb{K}}(xy)=0$을 만족한다 하자. 그럼 $y$가 $\mathbb{L}$ 전체를 움직일 때 $xy$ 또한 $\mathbb{L}$ 전체를 움직이므로 $\tr_{\mathbb{L}/\mathbb{K}}=0$이다. 그런데 [명제 4](#prop4){: data-lid="7whxv" }에 의하여 $\tr_{\mathbb{L}/\mathbb{K}}=\sigma_1+\cdots+\sigma_n$이고, $\sigma_1,\ldots, \sigma_n$은 [\[체론\] §에탈대수, ⁋따름정리 3](/ko/math/field_theory/etale_algebras#cor3){: data-lid="ocf3g" }에 의하여 $\overline{\mathbb{K}}$ 위에서 일차독립이므로 이는 모순이다. 

거꾸로 $\mathbb{L}/\mathbb{K}$가 separable이 아니라 하자. 그럼 $\mathbb{L}$은 étale $\mathbb{K}$-algebra가 아니고, $\overline{\mathbb{K}}$는 perfect이므로 [\[체론\] §분리가능확대체, ⁋정리 7](/ko/math/field_theory/separable_extensions#thm7){: data-lid="87lqx" }에 의하여 $\overline{\mathbb{K}}\otimes_\mathbb{K}\mathbb{L}$은 reduced가 아니다. 이제 $z$를 이 ring의 $0$이 아닌 nilpotent element라 하면, 임의의 $w\in \overline{\mathbb{K}}\otimes_\mathbb{K}\mathbb{L}$에 대하여 $zw$ 또한 nilpotent이고, 따라서 $zw$를 곱하는 $\overline{\mathbb{K}}$-linear map은 nilpotent이므로 그 trace는 $0$이다. 즉 trace form을 $\overline{\mathbb{K}}$로 base change하여 얻어지는 bilinear form은 non-degenerate가 아니다. 그런데 $\mathbb{L}$의 $\mathbb{K}$-basis $(e_i)$에 대하여 이 두 form은 같은 행렬 $(\tr_{\mathbb{L}/\mathbb{K}}(e_ie_j))$로 주어지고, non-degenerate인 것은 이 행렬의 행렬식이 $0$이 아닌 것과 동치이므로, trace form 또한 non-degenerate가 아니다. 
:::

$\mathbb{Q}$는 characteristic $0$이므로 perfect이고, 따라서 number field 사이의 extension은 항상 separable이다. ([\[체론\] §분리가능확대체, ⁋명제 9](/ko/math/field_theory/separable_extensions#prop9){: data-lid="hxekv" }) 

## 정수환의 구조

이제 trace form을 이용하여 $B$를 두 free $A$-module 사이에 가둘 수 있다. $A$가 PID인 경우에는 다음 보조정리에 의해 $B$ 또한 free가 된다. 

::: 보조정리 7
PID $A$에 대하여, rank $n$의 free $A$-module의 임의의 submodule은 rank $n$ 이하의 free $A$-module이다. 
:::
::: 증명
$M\subseteq A^n$이라 하고 $n$에 대한 귀납법을 사용하자. $n=0$이면 자명하다. $n\geq 1$이라 하고, 마지막 성분으로의 projection $\pr_n:A^n\rightarrow A$를 생각하면 $\pr_n(M)$은 $A$의 ideal이므로 적당한 $a\in A$에 대하여 $\pr_n(M)=(a)$이다. $M'=M\cap\ker\pr_n$은 $A^{n-1}$의 submodule이므로 귀납적 가정에 의하여 rank $n-1$ 이하의 free $A$-module이다. 만일 $a=0$이라면 $M=M'$이고, 그렇지 않다면 $\pr_n(m)=a$인 $m\in M$을 택했을 때 임의의 $x\in M$에 대하여 $\pr_n(x)=ca$인 $c\in A$가 유일하게 존재하여 $x-cm\in M'$이므로 $M=M'\oplus Am$이고 $Am\cong A$이다. 
:::

::: 정리 8
$A$가 Noetherian normal domain이고 $\mathbb{L}/\mathbb{K}$가 degree $n$의 finite separable extension이라 하자. 그럼 $B$는 finitely generated $A$-module이다. 만일 $A$가 PID라면 $B$는 rank $n$의 free $A$-module이다. 
:::
::: 증명
$\mathbb{L}$의 $\mathbb{K}$-basis를 하나 택하고, [명제 2](#prop2){: data-lid="2gbs4" }의 첫째 결과를 이용하여 각각의 원소에 $A$의 적당한 원소를 곱하면 $B$의 원소들로 이루어진 basis $e_1,\ldots, e_n$을 얻는다. [명제 6](#prop6){: data-lid="rvqbj" }에 의하여 trace form은 non-degenerate이므로 [\[선형대수학\] §쌍선형형식, ⁋따름정리 3](/ko/math/linear_algebra/bilinear_form#cor3){: data-lid="snfn3" }에 의하여 다음의 식

$$\tr_{\mathbb{L}/\mathbb{K}}(e_ie_j^\ast)=\delta_{ij}$$

을 만족하는 $\mathbb{L}$의 원소 $e_1^\ast,\ldots, e_n^\ast$가 유일하게 존재하며, 이들은 $\mathbb{L}$의 $\mathbb{K}$-basis이다. 이제 $x\in B$를 $x=\sum_j a_je_j^\ast$ ($a_j\in \mathbb{K}$)로 쓰면 $a_i=\tr_{\mathbb{L}/\mathbb{K}}(e_ix)$이고, $e_ix\in B$이므로 [명제 2](#prop2){: data-lid="hc5ih" }의 셋째 결과에 의하여 $a_i\in A$이다. 즉 다음의 inclusion들

$$\bigoplus_{i=1}^n Ae_i\subseteq B\subseteq \bigoplus_{i=1}^n Ae_i^\ast\tag{$\ast$}$$

이 성립한다. $A$가 Noetherian이므로 ($\ast$)의 우변은 Noetherian $A$-module이고 ([\[가환대수학\] §기본 개념들, ⁋따름정리 6](/ko/math/commutative_algebra/basic_notions#cor6){: data-lid="0g6ke" }), 따라서 그 submodule $B$는 finitely generated이다. ([\[가환대수학\] §기본 개념들, ⁋정리 3](/ko/math/commutative_algebra/basic_notions#thm3){: data-lid="axdcm" }) 

만일 $A$가 PID라면 [보조정리 7](#lem7){: data-lid="471rk" }에 의하여 $B$는 rank $n$ 이하의 free $A$-module이고, $\mathbb{K}$ 위에서 일차독립인 $n$개의 원소 $e_1,\ldots, e_n$을 포함하므로 그 rank는 $n$이다. 
:::

::: 정리 9
$A$가 Dedekind domain이고 $\mathbb{L}/\mathbb{K}$가 finite separable extension이라 하자. 그럼 $B$ 또한 Dedekind domain이다. 
:::
::: 증명
[\[가환대수학\] §인자, ⁋정의 3](/ko/math/commutative_algebra/divisors#def3){: data-lid="qghmr" }의 조건을 확인하면 된다. [정리 8](#thm8){: data-lid="sco6v" }에 의하여 $B$는 finitely generated $A$-module이고 $A$가 Noetherian이므로 $B$의 임의의 ideal은 $A$-module로서 finitely generated이며, 따라서 $B$는 Noetherian ring이다. $B$가 normal domain인 것은 [명제 2](#prop2){: data-lid="13aox" }의 둘째 결과이다. 마지막으로 $A\hookrightarrow B$는 integral이므로 [\[가환대수학\] §차원, ⁋명제 4](/ko/math/commutative_algebra/Krull_dimension#prop4){: data-lid="uv5di" }를 $B$의 zero ideal에 적용하면 $\dim B=\dim A=1$이다. 
:::

이를 $A=\mathbb{Z}$에 적용하면 다음을 얻는다. $\mathbb{Z}$가 Dedekind domain인 것은 PID이고 field가 아니라는 것으로부터 자명하다. 

::: 따름정리 10
Degree $n$의 number field $\mathbb{K}$에 대하여 다음이 성립한다. 

1. $\mathcal{O}_\mathbb{K}$는 Dedekind domain이다. 
2. $\mathcal{O}_\mathbb{K}$의 임의의 nonzero ideal $\mathfrak{a}$는 rank $n$의 free abelian group이고, $\mathcal{O}_\mathbb{K}/\mathfrak{a}$는 유한집합이다. 
:::
::: 증명
첫째 결과는 [정리 9](#thm9){: data-lid="dinqd" }이고, $\mathcal{O}_\mathbb{K}$가 rank $n$의 free abelian group인 것은 [정리 8](#thm8){: data-lid="e7v7h" }이다. 이제 nonzero ideal $\mathfrak{a}$에 대하여, [\[가환대수학\] §정수적 확장과 아이디얼, ⁋보조정리 2](/ko/math/commutative_algebra/lying_over_and_going_up#lem2){: data-lid="s4k32" }에 의하여 $\mathfrak{a}\cap \mathbb{Z}$는 $0$이 아닌 정수 $m$을 포함한다. 그럼 $m\mathcal{O}_\mathbb{K}\subseteq \mathfrak{a}\subseteq \mathcal{O}_\mathbb{K}$이고 양 끝의 rank가 모두 $n$이므로 [보조정리 7](#lem7){: data-lid="0rn8u" }에 의하여 $\mathfrak{a}$는 rank $n$의 free abelian group이다. 또, $\mathcal{O}_\mathbb{K}/\mathfrak{a}$는 $\mathcal{O}_\mathbb{K}/m\mathcal{O}_\mathbb{K}\cong(\mathbb{Z}/m\mathbb{Z})^n$의 quotient이므로 유한집합이다. 
:::

특히 $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal $\mathfrak{p}$의 residue field $\mathcal{O}_\mathbb{K}/\mathfrak{p}$는 항상 finite field이다. 또, $\mathcal{O}_\mathbb{K}$의 nonzero fractional ideal은 $0$이 아닌 원소를 곱하여 nonzero ideal로 옮길 수 있으므로 역시 rank $n$의 free abelian group이다. 

::: 정의 11
Number field $\mathbb{K}$에 대하여, $\mathcal{O}_\mathbb{K}$의 $\mathbb{Z}$-basis를 $\mathbb{K}$의 *integral basis*라 부른다. 
:::

[명제 2](#prop2){: data-lid="fvm9s" }의 첫째 결과에 의하여 integral basis는 $\mathbb{K}$의 $\mathbb{Q}$-basis이기도 하다. 가령 [예시 3](#ex3){: data-lid="s26kk" }에 의하여 $1,\sqrt{-5}$는 $\mathbb{Q}(\sqrt{-5})$의 integral basis이다. [정리 8](#thm8){: data-lid="zo9q0" }의 증명은 integral basis가 존재한다는 것을 보여주지만 $n$개의 algebraic integer가 주어졌을 때 이들이 integral basis인지를 알려주지는 않으며, 이를 판정하는 것이 다음 글의 주제이다. 

한편 [따름정리 10](#cor10){: data-lid="mtazy" }과 [\[가환대수학\] §인자, ⁋따름정리 4](/ko/math/commutative_algebra/divisors#cor4){: data-lid="e37nc" }에 의하여, $\mathcal{O}_\mathbb{K}$가 UFD가 아니더라도 그 nonzero ideal은 항상 prime ideal들의 곱으로 유일하게 분해된다. 

::: 예시 12
$\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt{-5}]$에서 원소 $6$은 다음의 두 분해

$$6=2\cdot 3=(1+\sqrt{-5})(1-\sqrt{-5})$$

를 갖는다. 이제 다음의 세 ideal

$$\mathfrak{p}=(2,1+\sqrt{-5}),\qquad \mathfrak{q}=(3,1+\sqrt{-5}),\qquad \mathfrak{q}'=(3,1-\sqrt{-5})$$

을 생각하자. $\mathbb{Z}[\sqrt{-5}]\cong \mathbb{Z}[\x]/(\x^2+5)$이고, $\x=\pm 1$을 $\x^2+5$에 대입한 값 $6$은 $2$와 $3$으로 모두 나누어떨어지므로 

$$\mathcal{O}_\mathbb{K}/\mathfrak{p}\cong \mathbb{F}_2,\qquad \mathcal{O}_\mathbb{K}/\mathfrak{q}\cong \mathcal{O}_\mathbb{K}/\mathfrak{q}'\cong \mathbb{F}_3$$

이고, 따라서 이들은 모두 prime ideal이다. 한편

$$\mathfrak{p}^2=(4,2+2\sqrt{-5},-4+2\sqrt{-5})$$

의 generator들은 모두 $2$의 배수이고 $(2+2\sqrt{-5})-(-4+2\sqrt{-5})-4=2$이므로 $\mathfrak{p}^2=(2)$이다. 비슷하게 

$$\mathfrak{q}\mathfrak{q}'=(9,3+3\sqrt{-5},3-3\sqrt{-5},6)$$

의 generator들은 모두 $3$의 배수이고 $9-6=3$이므로 $\mathfrak{q}\mathfrak{q}'=(3)$이다. 또 

$$\mathfrak{p}\mathfrak{q}=(6,2(1+\sqrt{-5}),3(1+\sqrt{-5}),(1+\sqrt{-5})^2)$$

의 generator들은 모두 $1+\sqrt{-5}$의 배수이고 셋째 원소에서 둘째 원소를 빼면 $1+\sqrt{-5}$이므로 $\mathfrak{p}\mathfrak{q}=(1+\sqrt{-5})$이며, $\mathfrak{p}=(2,1-\sqrt{-5})$이기도 하므로 같은 계산으로 $\mathfrak{p}\mathfrak{q}'=(1-\sqrt{-5})$이다. 즉 원소 $6$의 서로 다른 두 분해는 ideal의 단일한 분해

$$(6)=\mathfrak{p}^2\mathfrak{q}\mathfrak{q}'$$

를 두 가지 방식으로 묶은 것이다. 

{% diagram Math/Algebraic_Number_Theory/Number_Fields-1.svg width="14.52em" alt="6의 두 분해를 이루는 prime ideal의 묶음" %}

[\[환론\] §정역, ⁋예시 15](/ko/math/ring_theory/integral_domains#ex15){: data-lid="q5yoe" }에서 $\mathfrak{q}$가 principal ideal이 아님을 보았으므로, $\mathbb{Z}[\sqrt{-5}]$의 class group은 trivial이 아니다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
