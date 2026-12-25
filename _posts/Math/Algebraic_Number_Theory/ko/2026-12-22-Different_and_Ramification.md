---
title: "Different와 분기"
description: "Dedekind domain의 finite separable extension에서 ideal의 norm과 different를 정의하고, different를 나누는 prime ideal이 정확히 ramified prime ideal임을 증명한다. 이로부터 discriminant가 ramification을 결정한다는 것을 보인다."
excerpt: "Ideal의 norm, different의 정의와 계산, tame ramification과 discriminant"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/different_and_ramification
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 4

published: false
---

앞선 글에서 우리는 minimal polynomial의 discriminant를 나누지 않는 prime ideal은 항상 unramified라는 것을 보였다. ([§소 아이디얼의 분해, ⁋따름정리 6](/ko/math/algebraic_number_theory/factorization_of_primes#cor6){: data-lid="57wbv" }) 그러나 그 역은 성립하지 않는다. 가령 $f=\x^3+\x^2-2\x+8$의 discriminant는 $2$로 나누어떨어지지만 $2$는 $f$의 해를 추가한 number field에서 split completely한다. ([§소 아이디얼의 분해, ⁋예시 9](/ko/math/algebraic_number_theory/factorization_of_primes#ex9){: data-lid="6tddn" }) 이 차이는 $\theta$의 선택에서 오는 것이므로, ramification을 정확히 읽어내려면 $\theta$가 아니라 ring of integers 전체를 사용하여 정의된 양이 필요하다. Number field의 discriminant $\Delta_\mathbb{K}$가 그러한 양이지만, 이는 $\mathbb{Z}$의 원소이므로 $p$ 위에 있는 여러 prime ideal들 중 어떤 것이 ramified인지는 알려주지 않는다. 이번 글에서는 $\Delta_\mathbb{K}$보다 세밀한 $\mathcal{O}_\mathbb{K}$의 ideal을 정의하고, 이것이 ramified prime ideal들을 정확히 골라낸다는 것을 보인다. 

앞선 글에서와 같이 Dedekind domain $A$와 $\mathbb{K}=\Frac(A)$, degree $n$의 finite separable extension $\mathbb{L}/\mathbb{K}$, 그리고 $\mathbb{L}$에서의 $A$의 integral closure $B$를 고정한다. $A$의 nonzero fractional ideal $\mathfrak{a}$와 nonzero prime ideal $\mathfrak{p}$에 대하여, $\mathfrak{a}$를 prime ideal들의 곱으로 나타냈을 때의 $\mathfrak{p}$의 지수를 $v_\mathfrak{p}(\mathfrak{a})$로 적고 ([\[가환대수학\] §인자, ⁋따름정리 4](/ko/math/commutative_algebra/divisors#cor4){: data-lid="dh1c4" }), $\mathbb{K}$의 $0$이 아닌 원소 $a$에 대하여 $v_\mathfrak{p}(a)=v_\mathfrak{p}(aA)$로 적는다. $A_\mathfrak{p}$는 DVR이고 $v_\mathfrak{p}(\mathfrak{a})$는 $\mathfrak{a}A_\mathfrak{p}=\mathfrak{p}^vA_\mathfrak{p}$를 만족하는 정수 $v$이므로, 두 fractional ideal이 같은 것은 모든 $\mathfrak{p}$에서 localize한 것이 같은 것과 동치이다. 

## Ideal의 norm

$\mathbb{L}$의 원소의 norm은 $\mathbb{K}$의 원소이다. 이에 대응하는 연산을 fractional ideal에 대해 정의하자. Fractional ideal들의 group은 prime ideal들로 생성되는 free abelian group이므로 prime ideal에서의 값만 정하면 된다. 

::: 정의 1
$B$의 nonzero prime ideal $\mathfrak{P}$가 $A$의 prime ideal $\mathfrak{p}$ 위에 있을 때

$$N_{\mathbb{L}/\mathbb{K}}(\mathfrak{P})=\mathfrak{p}^{f(\mathfrak{P}\mid \mathfrak{p})}$$

로 정의하고, 이를 확장하여 얻어지는 group homomorphism

$$N_{\mathbb{L}/\mathbb{K}}:\CaDiv(B)\rightarrow \CaDiv(A)$$

를 생각하자. $B$의 nonzero fractional ideal $\mathfrak{A}$에 대하여 $N_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})$를 $\mathfrak{A}$의 *norm*이라 부른다. 
:::

이 정의가 원소의 norm과 양립하는지를 확인하기 위해서는 행렬식과 length를 비교해야 한다. 

::: 보조정리 2
$R$이 DVR이고 $v$가 그 valuation이라 하자. $C\in\Mat_n(R)$가 $\det C\neq 0$을 만족한다면, $C$의 행벡터들이 생성하는 $R^n$의 submodule $M$에 대하여 $\length_R(R^n/M)=v(\det C)$이다. 
:::
::: 증명
$n$에 대한 귀납법을 사용하자. $n=0$이면 자명하다. $n\geq 1$이라 하자. $C$의 두 행을 바꾸거나 한 행의 배수를 다른 행에 더하는 것은 $M$과 $v(\det C)$를 바꾸지 않는다. 첫째 열의 성분 중 valuation이 가장 작은 것은 $\det C\neq 0$이므로 $0$이 아니고, 첫째 열의 다른 성분들을 모두 나눈다. 따라서 이 성분이 있는 행을 첫째 행으로 옮긴 후 그 배수를 다른 행에서 빼면 $C$를 다음의 꼴

$$\begin{pmatrix}d&\ast\\0&C'\end{pmatrix},\qquad d\neq 0,\quad C'\in\Mat_{n-1}(R)$$

로 바꿀 수 있다. 첫째 성분으로의 projection $\pr_1:R^n\rightarrow R$에 대하여 $\pr_1(M)=(d)$이고, $d\neq 0$이므로 $M\cap\ker\pr_1$은 $C'$의 행벡터들이 생성하는 $R^{n-1}$의 submodule $M'$이다. 따라서 다음의 exact sequence

$$0\rightarrow R^{n-1}/M'\rightarrow R^n/M\rightarrow R/(d)\rightarrow 0$$

를 얻고, 귀납적 가정에 의하여 $\length_R(R^n/M)=v(\det C')+v(d)=v(\det C)$이다. 
:::

::: 명제 3
다음이 성립한다. 

1. $A$의 nonzero fractional ideal $\mathfrak{a}$에 대하여 $N_{\mathbb{L}/\mathbb{K}}(\mathfrak{a}B)=\mathfrak{a}^n$이다. 
2. $\mathbb{L}$의 $0$이 아닌 원소 $\beta$에 대하여 $N_{\mathbb{L}/\mathbb{K}}(\beta B)=N_{\mathbb{L}/\mathbb{K}}(\beta)A$이다. 
3. $\mathbb{L}/\mathbb{K}$의 subextension $\mathbb{M}/\mathbb{K}$에 대하여 $N_{\mathbb{L}/\mathbb{K}}=N_{\mathbb{M}/\mathbb{K}}\circ N_{\mathbb{L}/\mathbb{M}}$이다. 
4. $\mathbb{L}/\mathbb{K}$가 Galois extension이라면 $N_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})B=\prod_{\sigma\in\Gal(\mathbb{L}/\mathbb{K})}\sigma(\mathfrak{A})$이다. 
:::
::: 증명
둘째 식을 제외한 나머지 식들의 양변은 모두 곱을 보존하므로 prime ideal에 대해서만 확인하면 된다. 

1. $\mathfrak{p}B=\prod_i \mathfrak{P}_i^{e_i}$이고 $f_i=f(\mathfrak{P}_i\mid \mathfrak{p})$라 하면 [§소 아이디얼의 분해, ⁋정리 3](/ko/math/algebraic_number_theory/factorization_of_primes#thm3){: data-lid="dzpsn" }에 의하여 $N_{\mathbb{L}/\mathbb{K}}(\mathfrak{p}B)=\mathfrak{p}^{\sum e_if_i}=\mathfrak{p}^n$이다. 
2. 양변이 $\beta$에 대해 곱을 보존하고 $\mathbb{L}=\Frac(B)$이므로 $\beta\in B$라 해도 좋다. $A$의 nonzero prime ideal $\mathfrak{p}$를 고정하고 양변의 $v_\mathfrak{p}$를 비교하자. $B_\mathfrak{p}$는 rank $n$의 free $A_\mathfrak{p}$-module이므로 ([§수체와 정수환, ⁋정리 8](/ko/math/algebraic_number_theory/number_fields#thm8){: data-lid="t6x9x" }), $\beta$를 곱하는 $A_\mathfrak{p}$-linear map의 행렬에 [보조정리 2](#lem2){: data-lid="ove4o" }를 적용하면 

    $$v_\mathfrak{p}\bigl(N_{\mathbb{L}/\mathbb{K}}(\beta)\bigr)=\length_{A_\mathfrak{p}}(B_\mathfrak{p}/\beta B_\mathfrak{p})$$

    이다. 한편 $\beta B=\prod_\mathfrak{P}\mathfrak{P}^{m_\mathfrak{P}}$라 하면 $B_\mathfrak{p}/\beta B_\mathfrak{p}\cong \prod_{\mathfrak{P}\mid \mathfrak{p}}B_\mathfrak{p}/\mathfrak{P}^{m_\mathfrak{P}}B_\mathfrak{p}$이고, [§소 아이디얼의 분해, ⁋정리 3](/ko/math/algebraic_number_theory/factorization_of_primes#thm3){: data-lid="qa4zx" }의 증명에서와 같이 $\mathfrak{P}^j/\mathfrak{P}^{j+1}\cong B/\mathfrak{P}$는 $A/\mathfrak{p}$ 위에서 $f(\mathfrak{P}\mid \mathfrak{p})$차원이므로 위 식의 우변은 $\sum_{\mathfrak{P}\mid \mathfrak{p}}m_\mathfrak{P}f(\mathfrak{P}\mid \mathfrak{p})=v_\mathfrak{p}(N_{\mathbb{L}/\mathbb{K}}(\beta B))$이다. 
3. 이는 [§소 아이디얼의 분해, ⁋명제 2](/ko/math/algebraic_number_theory/factorization_of_primes#prop2){: data-lid="05bmu" }의 residue degree에 대한 식이다. 
4. $\mathfrak{P}$가 $\mathfrak{p}$ 위에 있고 $\mathfrak{p}$ 위에 있는 prime ideal 전체가 $\mathfrak{P}_1,\ldots, \mathfrak{P}_g$라 하자. [§소 아이디얼의 분해, ⁋명제 4](/ko/math/algebraic_number_theory/factorization_of_primes#prop4){: data-lid="7gccy" }에 의하여 $\Gal(\mathbb{L}/\mathbb{K})$는 이들에 transitive하게 작용하므로, $\sigma$가 $\Gal(\mathbb{L}/\mathbb{K})$ 전체를 움직일 때 $\sigma(\mathfrak{P})$는 각각의 $\mathfrak{P}_i$를 $n/g=ef$번씩 지난다. 따라서

    $$\prod_\sigma\sigma(\mathfrak{P})=(\mathfrak{P}_1\cdots \mathfrak{P}_g)^{ef}=(\mathfrak{p}B)^f=N_{\mathbb{L}/\mathbb{K}}(\mathfrak{P})B$$

    이다. 
:::

$A=\mathbb{Z}$인 경우 ideal의 norm은 양의 정수 하나로 나타낼 수 있다. Number field $\mathbb{K}$와 $\mathcal{O}_\mathbb{K}$의 nonzero ideal $\mathfrak{a}$에 대하여, $\mathfrak{a}$의 *absolute norm*을 다음의 식

$$\mathfrak{N}(\mathfrak{a})=\lvert \mathcal{O}_\mathbb{K}/\mathfrak{a}\rvert$$

으로 정의하자. 이는 유한하고 ([§수체와 정수환, ⁋따름정리 10](/ko/math/algebraic_number_theory/number_fields#cor10){: data-lid="dbf09" }), 중국인의 나머지 정리와 $\mathfrak{p}^j/\mathfrak{p}^{j+1}\cong \mathcal{O}_\mathbb{K}/\mathfrak{p}$로부터 $\mathfrak{N}(\prod \mathfrak{p}^{m_\mathfrak{p}})=\prod \mathfrak{N}(\mathfrak{p})^{m_\mathfrak{p}}$이다. $\mathfrak{p}$가 prime $p$ 위에 있다면 $\mathfrak{N}(\mathfrak{p})=p^{f(\mathfrak{p}\mid p)}$이므로, $N_{\mathbb{K}/\mathbb{Q}}(\mathfrak{a})$는 $\mathfrak{N}(\mathfrak{a})$로 생성되는 $\mathbb{Z}$의 ideal이다. 특히 $\mathfrak{N}$은 곱을 보존하고, [명제 3](#prop3){: data-lid="g4z8z" }의 둘째 결과에 의하여 $0$이 아닌 $\alpha\in \mathcal{O}_\mathbb{K}$에 대하여 $\mathfrak{N}(\alpha \mathcal{O}_\mathbb{K})=\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert$이다. $\mathfrak{N}$ 또한 곱을 보존하도록 $\mathcal{O}_\mathbb{K}$의 nonzero fractional ideal 전체로 확장한다. 

## Different

Discriminant $\Delta_\mathbb{K}$는 $\mathcal{O}_\mathbb{K}$의 integral basis $e_1,\ldots, e_n$에 대한 행렬 $(\tr_{\mathbb{K}/\mathbb{Q}}(e_ie_j))$의 행렬식이다. Trace form에 대한 dual basis를 $e_1^\ast,\ldots, e_n^\ast$라 하면 $e_i=\sum_j\tr_{\mathbb{K}/\mathbb{Q}}(e_ie_j)e_j^\ast$이므로, $\lvert\Delta_\mathbb{K}\rvert$는 $\mathcal{O}_\mathbb{K}$의 $\bigoplus_j\mathbb{Z}e_j^\ast$에서의 index이다. 이 index 대신 $\bigoplus_j\mathbb{Z}e_j^\ast$ 자체를 생각하면 prime ideal마다의 정보를 얻을 수 있다. 이를 일반적인 $A$와 $B$에 대하여 정의하자. $\mathbb{L}$의 $A$-submodule $M$에 대하여 

$$M^\vee=\{x\in \mathbb{L}\mid \tr_{\mathbb{L}/\mathbb{K}}(xM)\subseteq A\}$$

이라 하면, 이는 $\mathbb{L}$의 $A$-submodule이고 $M\subseteq M'$이면 $M'^\vee\subseteq M^\vee$이다. 만일 $M$이 $\mathbb{L}$의 $\mathbb{K}$-basis $e_1,\ldots, e_n$에 대하여 $M=\bigoplus_i Ae_i$의 꼴이라면, trace form에 대한 dual basis $e_1^\ast,\ldots, e_n^\ast$에 대하여 $M^\vee=\bigoplus_iAe_i^\ast$이다. 

$B$의 원소의 trace는 $A$에 속하므로 $B\subseteq B^\vee$이고, $B^\vee$는 $B$-module이다. 또, $B$의 원소로 이루어진 $\mathbb{L}$의 $\mathbb{K}$-basis $e_1,\ldots, e_n$을 택하면 $B^\vee\subseteq \bigoplus_i Ae_i^\ast$이고 $A$가 Noetherian이므로 $B^\vee$는 finitely generated이다. 즉 $B^\vee$는 $B$를 포함하는 $B$의 fractional ideal이고, 따라서 그 역원은 $B$에 포함된다. 

::: 정의 4
$B$의 ideal $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}=(B^\vee)^{-1}$을 $\mathbb{L}/\mathbb{K}$의 *different*라 부른다. 
:::

$\mathfrak{D}_{\mathbb{L}/\mathbb{K}}$는 $\mathbb{L}/\mathbb{K}$뿐만 아니라 $A$에도 의존하지만, number field의 경우 항상 $A=\mathcal{O}_\mathbb{K}$로 둔다. 다음 명제의 첫째 결과는 different를 trace에 대한 조건으로 바꾸어 주며, 이후의 논증은 모두 이를 이용한다. 

::: 명제 5
다음이 성립한다. 

1. $A$의 nonzero fractional ideal $\mathfrak{a}$와 $B$의 nonzero fractional ideal $\mathfrak{A}$에 대하여, $\tr_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})\subseteq \mathfrak{a}$인 것과 $\mathfrak{A}\subseteq \mathfrak{a}\mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}$인 것이 동치이다. 
2. $A$의 multiplicative subset $S\not\ni 0$에 대하여, $S^{-1}A$가 field가 아니라면 $S^{-1}B/S^{-1}A$로부터 정의되는 different는 $S^{-1}\mathfrak{D}_{\mathbb{L}/\mathbb{K}}$이다. 
3. Finite separable extension $\mathbb{M}/\mathbb{L}$과 $\mathbb{M}$에서의 $A$의 integral closure $C$에 대하여, $\mathfrak{D}_{\mathbb{M}/\mathbb{K}}=\mathfrak{D}_{\mathbb{M}/\mathbb{L}}\cdot(\mathfrak{D}_{\mathbb{L}/\mathbb{K}}C)$이다. 
:::
::: 증명
1. $\tr_{\mathbb{L}/\mathbb{K}}$는 $\mathbb{K}$-linear이므로 $\tr_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})\subseteq \mathfrak{a}$인 것은 $\tr_{\mathbb{L}/\mathbb{K}}(\mathfrak{a}^{-1}\mathfrak{A})\subseteq A$인 것과 동치이다. $\mathfrak{a}^{-1}\mathfrak{A}$는 $B$-module이므로 이는 $\mathfrak{a}^{-1}\mathfrak{A}\subseteq B^\vee=\mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}$인 것과 동치이다. 
2. $S^{-1}B$는 $\mathbb{L}$에서의 $S^{-1}A$의 integral closure이므로 ([\[가환대수학\] §정수적 확장, ⁋명제 12](/ko/math/commutative_algebra/integral_extension#prop12){: data-lid="hp8gd" }) $(S^{-1}B)^\vee=S^{-1}(B^\vee)$를 보이면 충분하다. 우변이 좌변에 포함되는 것은 자명하다. 거꾸로 $x\in(S^{-1}B)^\vee$라 하고 $B$의 $A$-module로서의 generator $b_1,\ldots, b_m$을 택하면, $\tr_{\mathbb{L}/\mathbb{K}}(xb_i)$들의 공통분모 $s\in S$에 대하여 $sx\in B^\vee$이다. 
3. $C$의 nonzero fractional ideal $\mathfrak{C}$에 대하여 $\tr_{\mathbb{M}/\mathbb{L}}(\mathfrak{C})$는 $B$의 fractional ideal이고, $\tr_{\mathbb{M}/\mathbb{K}}=\tr_{\mathbb{L}/\mathbb{K}}\circ\tr_{\mathbb{M}/\mathbb{L}}$이므로 ([§수체와 정수환, ⁋명제 4](/ko/math/algebraic_number_theory/number_fields#prop4){: data-lid="x3vc9" }) 첫째 결과를 세 번 적용하면 

    $$\begin{aligned}
    \mathfrak{C}\subseteq \mathfrak{D}_{\mathbb{M}/\mathbb{K}}^{-1}&\iff \tr_{\mathbb{L}/\mathbb{K}}\bigl(\tr_{\mathbb{M}/\mathbb{L}}(\mathfrak{C})\bigr)\subseteq A\\
    &\iff \tr_{\mathbb{M}/\mathbb{L}}(\mathfrak{C})\subseteq \mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}\\
    &\iff \mathfrak{C}\subseteq \mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}\mathfrak{D}_{\mathbb{M}/\mathbb{L}}^{-1}
    \end{aligned}$$

    을 얻는다. 여기서 trace form이 non-degenerate이므로 $\tr_{\mathbb{M}/\mathbb{L}}(\mathfrak{C})\neq 0$이다. 이것이 임의의 $\mathfrak{C}$에 대하여 성립하므로 원하는 식을 얻는다. 
:::

Different는 다음과 같이 minimal polynomial의 derivative를 이용하여 계산할 수 있다. 

::: 정리 6
$\theta\in B$가 $\mathbb{L}=\mathbb{K}(\theta)$를 만족한다 하고, $\theta$의 minimal polynomial을 $f\in A[\x]$라 하자. 그럼 $f'(\theta)\in \mathfrak{D}_{\mathbb{L}/\mathbb{K}}$이다. 만일 $B=A[\theta]$라면 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}=f'(\theta)B$이다. 
:::
::: 증명
$f=\x^n+a_{n-1}\x^{n-1}+\cdots+a_0$이라 하고, $\mathbb{K}$-homomorphism $\mathbb{L}\rightarrow \overline{\mathbb{K}}$들을 $\sigma_1,\ldots, \sigma_n$, $\theta_i=\sigma_i(\theta)$라 하자. $\theta$는 $f$의 해이므로 적당한 $b_j\in A[\theta]$에 대하여 

$$\frac{f(\x)}{\x-\theta}=b_0+b_1\x+\cdots+b_{n-1}\x^{n-1}$$

이고, $f=(\x-\theta)(b_0+\cdots+b_{n-1}\x^{n-1})$의 계수를 비교하면 $b_{n-1}=1$이고 $b_{j-1}=a_j+\theta b_j$이다. 즉 $b_{n-1-i}$는 $\theta$에 대한 degree $i$의 monic polynomial이므로 

$$Ab_0+\cdots+Ab_{n-1}=A[\theta]$$

이다. 

이제 $0\leq r\leq n-1$에 대하여 다음의 polynomial

$$\sum_{i=1}^n\frac{f(\x)}{\x-\theta_i}\frac{\theta_i^r}{f'(\theta_i)}-\x^r$$

을 생각하면, 이는 degree가 $n-1$ 이하이고 $\frac{f(\x)}{\x-\theta_i}$에 $\x=\theta_i$를 대입한 값이 $f'(\theta_i)$이므로 서로 다른 $n$개의 해 $\theta_1,\ldots, \theta_n$을 갖는다. 따라서 이는 $0$이다. 양변의 $\x^j$의 계수를 비교하면 다음의 식

$$\tr_{\mathbb{L}/\mathbb{K}}\left(\theta^r\cdot\frac{b_j}{f'(\theta)}\right)=\delta_{rj}$$

을 얻으므로 $b_j/f'(\theta)$들은 $1,\theta,\ldots, \theta^{n-1}$의 dual basis이고, 

$$A[\theta]^\vee=\bigoplus_{j=0}^{n-1}A\frac{b_j}{f'(\theta)}=\frac{1}{f'(\theta)}A[\theta]$$

이다. $A[\theta]\subseteq B$이므로 $B^\vee\subseteq A[\theta]^\vee\subseteq f'(\theta)^{-1}B$이고, 양변의 역원을 취하면 $f'(\theta)B\subseteq \mathfrak{D}_{\mathbb{L}/\mathbb{K}}$이다. 만일 $B=A[\theta]$라면 이 inclusion들은 모두 등식이다. 
:::

일반적으로는 $B=A[\theta]$를 만족하는 $\theta$가 존재하지 않을 수도 있지만, [명제 5](#prop5){: data-lid="g9g8j" }의 둘째 결과에 의하여 $B_\mathfrak{p}=A_\mathfrak{p}[\theta]$이기만 하면 $\mathfrak{p}$ 위에 있는 prime ideal $\mathfrak{P}$에 대하여 $v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})=v_\mathfrak{P}(f'(\theta))$이다. 

## Ramification과 different

이제 different가 ramification을 결정한다는 것을 보이자. 핵심은 $B$의 원소의 trace를 $\mathfrak{p}$로 나눈 나머지가 $k=A/\mathfrak{p}$ 위의 algebra $B/\mathfrak{p}B$에서의 trace라는 것이다. 실제로 $B_\mathfrak{p}$는 free $A_\mathfrak{p}$-module이고 $B/\mathfrak{p}B\cong B_\mathfrak{p}/\mathfrak{p}B_\mathfrak{p}$이므로, trace가 base change로 변하지 않는다는 것으로부터 ([\[다중선형대수학\] §노름과 대각합, ⁋정의 1](/ko/math/multilinear_algebra/norms_and_traces#def1){: data-lid="4hryz" }) 임의의 $x\in B$에 대하여 다음의 식

$$\tr_{\mathbb{L}/\mathbb{K}}(x)\bmod \mathfrak{p}=\tr_{(B/\mathfrak{p}B)/k}(\overline{x})\tag{1}$$

이 성립한다. 

::: 정리 7
$A$의 nonzero prime ideal $\mathfrak{p}$와 그 위에 있는 $B$의 prime ideal $\mathfrak{P}$에 대하여 $e=e(\mathfrak{P}\mid \mathfrak{p})$라 하자. 그럼 

$$v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})\geq e-1$$

이다. 또, 등호가 성립하는 것은 $B/\mathfrak{P}$가 $A/\mathfrak{p}$의 separable extension이고 $e$가 $A/\mathfrak{p}$에서 $0$이 아닌 것과 동치이다. 
:::
::: 증명
$k=A/\mathfrak{p}$라 하자. 우선 $\mathfrak{p}B=\mathfrak{P}^{e-1}\mathfrak{A}$라 하면 $\mathfrak{A}$는 $\mathfrak{p}$ 위에 있는 모든 prime ideal로 나누어떨어진다. 따라서 임의의 $x\in \mathfrak{A}$의 $B/\mathfrak{p}B$에서의 image는 nilpotent이고, 이를 곱하는 $k$-linear map 또한 nilpotent이므로 그 trace는 $0$이다. 그럼 식 (1)에 의하여 $\tr_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})\subseteq \mathfrak{p}$이고, [명제 5](#prop5){: data-lid="pdlyl" }의 첫째 결과에 의하여 $\mathfrak{A}\subseteq \mathfrak{p}\mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}$, 즉 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}\subseteq \mathfrak{p}\mathfrak{A}^{-1}=\mathfrak{P}^{e-1}$이다. 

이제 $v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})\geq e$일 조건을 구하자. $\mathfrak{p}B=\mathfrak{P}^e\mathfrak{B}$라 하면 $\mathfrak{B}$는 $\mathfrak{P}$로 나누어떨어지지 않고, 위와 같은 이유로 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}\subseteq \mathfrak{P}^e$인 것은 $\tr_{\mathbb{L}/\mathbb{K}}(\mathfrak{B})\subseteq \mathfrak{p}$인 것과 동치이다. $\mathfrak{P}^e$와 $\mathfrak{B}$는 comaximal이므로 

$$B/\mathfrak{p}B\cong B/\mathfrak{P}^e\times B/\mathfrak{B}$$

이고 $\mathfrak{B}$의 image는 $B/\mathfrak{P}^e\times 0$이다. 따라서 식 (1)에 의하여 이 조건은 임의의 $x\in B/\mathfrak{P}^e$에 대하여 $\tr_{(B/\mathfrak{P}^e)/k}(x)=0$인 것과 동치이다. 그런데 filtration $B/\mathfrak{P}^e\supseteq \mathfrak{P}/\mathfrak{P}^e\supseteq\cdots\supseteq 0$의 각각의 quotient $\mathfrak{P}^j/\mathfrak{P}^{j+1}$은 $B$-module로서 $B/\mathfrak{P}$와 isomorphic하므로, [\[다중선형대수학\] §노름과 대각합, ⁋명제 2](/ko/math/multilinear_algebra/norms_and_traces#prop2){: data-lid="uenpf" }에 의하여 

$$\tr_{(B/\mathfrak{P}^e)/k}(x)=e\cdot\tr_{(B/\mathfrak{P})/k}(\overline{x})$$

이다. 이것이 모든 $x$에 대하여 $0$인 것은 $e$가 $k$에서 $0$이거나 $\tr_{(B/\mathfrak{P})/k}=0$인 것과 동치이고, [§수체와 정수환, ⁋명제 6](/ko/math/algebraic_number_theory/number_fields#prop6){: data-lid="gq8z6" }에 의하여 뒤의 조건은 $B/\mathfrak{P}$가 $k$의 separable extension이 아닌 것과 동치이다. 
:::

등호가 성립하는 경우, 즉 $B/\mathfrak{P}$가 $A/\mathfrak{p}$의 separable extension이고 $A/\mathfrak{p}$의 characteristic이 $e(\mathfrak{P}\mid \mathfrak{p})$를 나누지 않는 경우 $\mathfrak{P}$가 $\mathfrak{p}$ 위에서 *tamely ramified*라 하고, 그렇지 않은 경우 *wildly ramified*라 한다. 이 정의에 의하여 unramified prime ideal은 tamely ramified이다. 

::: 따름정리 8
$B$의 nonzero prime ideal $\mathfrak{P}$가 $A$ 위에서 ramified인 것과 $\mathfrak{P}$가 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}$를 나누는 것이 동치이다. 
:::
::: 증명
$\mathfrak{P}$가 unramified라면 $e=1$이고 $B/\mathfrak{P}$는 $A/\mathfrak{p}$의 separable extension이므로 [정리 7](#thm7){: data-lid="1bwxf" }에 의하여 $v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})=0$이다. $\mathfrak{P}$가 ramified라면 $e\geq 2$이거나, $e=1$이고 $B/\mathfrak{P}$가 $A/\mathfrak{p}$의 separable extension이 아니다. 첫째 경우 [정리 7](#thm7){: data-lid="galsn" }의 부등식에 의하여, 둘째 경우 등호가 성립하지 않는다는 것에 의하여 $v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})\geq 1$이다. 
:::

::: 예시 9
$\mathbb{K}=\mathbb{Q}(\theta)$, $\theta=\sqrt[3]{2}$라 하자. $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\theta]$이고 ([§판별식, ⁋예시 10](/ko/math/algebraic_number_theory/discriminants#ex10){: data-lid="si8dt" }), [§소 아이디얼의 분해, ⁋예시 7](/ko/math/algebraic_number_theory/factorization_of_primes#ex7){: data-lid="un0fy" }에 의하여 $(2)=(\theta)^3$과 $(3)=\mathfrak{q}^3$, $\mathfrak{q}=(3,\theta+1)$이 성립한다. 따라서 [정리 6](#thm6){: data-lid="jhtg4" }에 의하여 

$$\mathfrak{D}_{\mathbb{K}/\mathbb{Q}}=(3\theta^2)=(\theta)^2\mathfrak{q}^3$$

이다. $(\theta)$에서는 $e=3$이 $\mathbb{F}_2$에서 $0$이 아니므로 지수가 정확히 $e-1=2$이고, $\mathfrak{q}$에서는 $e=3$이 $\mathbb{F}_3$에서 $0$이므로 지수가 $e-1$보다 크다. 즉 $(\theta)$는 tamely ramified, $\mathfrak{q}$는 wildly ramified이다. 

$\x^3-\x-1$의 해 $\theta$에 대하여 $\mathbb{K}=\mathbb{Q}(\theta)$라 하면 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\theta]$이고 ([§판별식, ⁋예시 8](/ko/math/algebraic_number_theory/discriminants#ex8){: data-lid="ihkf6" }), $(23)=\mathfrak{P}_1\mathfrak{P}_2^2$이다. $\mathfrak{D}_{\mathbb{K}/\mathbb{Q}}=(3\theta^2-1)$이고 [§판별식, ⁋명제 3](/ko/math/algebraic_number_theory/discriminants#prop3){: data-lid="samfw" }에 의하여 $\mathfrak{N}(3\theta^2-1)=\lvert\Delta(f)\rvert=23$이므로 $\mathfrak{D}_{\mathbb{K}/\mathbb{Q}}$는 $23$ 위에 있는 prime ideal이고, [따름정리 8](#cor8){: data-lid="al9n5" }에 의하여 이는 $\mathfrak{P}_2$이다. 
:::

## Ramification과 discriminant

마지막으로 different를 discriminant와 비교하자. 일반적인 $B$는 free $A$-module이 아닐 수 있으므로, number field의 discriminant에 대응하는 대상은 원소가 아니라 ideal로 정의해야 한다. 

::: 정의 10
임의의 $\alpha_1,\ldots, \alpha_n\in B$에 대한 discriminant $\Delta_{\mathbb{L}/\mathbb{K}}(\alpha_1,\ldots, \alpha_n)$들로 생성되는 $A$의 ideal을 $\mathbb{L}/\mathbb{K}$의 *relative discriminant*라 부르고 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}$로 적는다. 
:::

$B$가 free $A$-module이고 $\beta_1,\ldots, \beta_n$이 그 basis라면, [§판별식, ⁋명제 2](/ko/math/algebraic_number_theory/discriminants#prop2){: data-lid="be4zc" }의 첫째 결과에 의하여 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}$는 $\Delta_{\mathbb{L}/\mathbb{K}}(\beta_1,\ldots, \beta_n)$으로 생성되는 principal ideal이다. 특히 number field $\mathbb{K}$에 대하여 $\mathfrak{d}_{\mathbb{K}/\mathbb{Q}}=(\Delta_\mathbb{K})$이다. 

::: 정리 11
$\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=N_{\mathbb{L}/\mathbb{K}}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})$이다. 특히 number field $\mathbb{K}$에 대하여 $\lvert\Delta_\mathbb{K}\rvert=\mathfrak{N}(\mathfrak{D}_{\mathbb{K}/\mathbb{Q}})$이다. 
:::
::: 증명
$A$의 nonzero prime ideal $\mathfrak{p}$를 고정하고 $B_\mathfrak{p}$의 $A_\mathfrak{p}$-basis $\beta_1,\ldots, \beta_n$을 택하자. $B_\mathfrak{p}$의 원소에 $A\setminus \mathfrak{p}$의 적당한 원소를 곱하면 $B$의 원소가 되므로, $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}A_\mathfrak{p}$는 $B_\mathfrak{p}$의 원소들의 discriminant로 생성되고, 따라서 $\Delta=\Delta_{\mathbb{L}/\mathbb{K}}(\beta_1,\ldots, \beta_n)$으로 생성된다. 이제 $\beta_i=\sum_j\tr_{\mathbb{L}/\mathbb{K}}(\beta_i\beta_j)\beta_j^\ast$이고 $B_\mathfrak{p}^\vee=\bigoplus_jA_\mathfrak{p}\beta_j^\ast$이므로, [보조정리 2](#lem2){: data-lid="axxi2" }를 행렬 $(\tr_{\mathbb{L}/\mathbb{K}}(\beta_i\beta_j))$에 적용하면 

$$v_\mathfrak{p}(\mathfrak{d}_{\mathbb{L}/\mathbb{K}})=v_\mathfrak{p}(\Delta)=\length_{A_\mathfrak{p}}(B_\mathfrak{p}^\vee/B_\mathfrak{p})$$

이다. 한편 [명제 5](#prop5){: data-lid="8227c" }에 의하여 $B_\mathfrak{p}^\vee=\mathfrak{D}_{\mathbb{L}/\mathbb{K}}^{-1}B_\mathfrak{p}$이고, fractional ideal에 대해서도 $\mathfrak{P}^{j}/\mathfrak{P}^{j+1}\cong B/\mathfrak{P}$이므로 [명제 3](#prop3){: data-lid="34nhd" }의 증명에서와 같이 우변은 

$$\sum_{\mathfrak{P}\mid \mathfrak{p}}v_\mathfrak{P}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})f(\mathfrak{P}\mid \mathfrak{p})=v_\mathfrak{p}\bigl(N_{\mathbb{L}/\mathbb{K}}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})\bigr)$$

이다. 
:::

::: 따름정리 12
다음이 성립한다. 

1. $A$의 nonzero prime ideal $\mathfrak{p}$가 $\mathbb{L}$에서 ramified인 것과 $\mathfrak{p}$가 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}$를 나누는 것이 동치이다. 특히 prime $p$가 number field $\mathbb{K}$에서 ramified인 것과 $p\mid \Delta_\mathbb{K}$인 것이 동치이다. 
2. $\mathfrak{p}$ 위에 있는 prime ideal들 $\mathfrak{P}_1,\ldots, \mathfrak{P}_g$의 residue degree를 $f_1,\ldots, f_g$라 하면 $v_\mathfrak{p}(\mathfrak{d}_{\mathbb{L}/\mathbb{K}})\geq n-\sum_{i=1}^gf_i$이고, 등호가 성립하는 것은 모든 $\mathfrak{P}_i$가 tamely ramified인 것과 동치이다. 
3. Finite separable extension $\mathbb{M}/\mathbb{L}$에 대하여 $\mathfrak{d}_{\mathbb{M}/\mathbb{K}}=\mathfrak{d}_{\mathbb{L}/\mathbb{K}}^{[\mathbb{M}:\mathbb{L}]}N_{\mathbb{L}/\mathbb{K}}(\mathfrak{d}_{\mathbb{M}/\mathbb{L}})$이다. 특히 number field들 $\mathbb{K}\subseteq \mathbb{L}$에 대하여 $\Delta_\mathbb{K}^{[\mathbb{L}:\mathbb{K}]}$는 $\Delta_\mathbb{L}$을 나눈다. 
:::
::: 증명
[정리 11](#thm11){: data-lid="vyihm" }에 의하여 $v_\mathfrak{p}(\mathfrak{d}_{\mathbb{L}/\mathbb{K}})=\sum_iv_{\mathfrak{P}_i}(\mathfrak{D}_{\mathbb{L}/\mathbb{K}})f_i$이다. 따라서 첫째 결과는 [따름정리 8](#cor8){: data-lid="i4u26" }이고, 둘째 결과는 [정리 7](#thm7){: data-lid="1jp17" }과 $\sum_i(e_i-1)f_i=n-\sum_if_i$에서 나온다. 셋째 결과는 [명제 5](#prop5){: data-lid="ktrwq" }의 셋째 식에 $N_{\mathbb{M}/\mathbb{K}}=N_{\mathbb{L}/\mathbb{K}}\circ N_{\mathbb{M}/\mathbb{L}}$을 적용한 후 [명제 3](#prop3){: data-lid="ktgdv" }의 첫째 결과를 사용하면 된다. 
:::

::: 예시 13
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$와 $\mathbb{L}=\mathbb{K}(i)=\mathbb{Q}(i,\sqrt{5})$를 생각하자. $\mathbb{Q}(i)$의 ring of integers는 $\mathbb{Z}[i]$이므로 그 discriminant는 $-4$이고, $\Delta_{\mathbb{Q}(\sqrt{5})}=5$이다. ([§판별식, ⁋예시 13](/ko/math/algebraic_number_theory/discriminants#ex13){: data-lid="ibvqb" }) 이들은 서로소이고 $[\mathbb{L}:\mathbb{Q}]=4$이므로 [§판별식, ⁋명제 11](/ko/math/algebraic_number_theory/discriminants#prop11){: data-lid="v14v7" }에 의하여 

$$\Delta_\mathbb{L}=(-4)^2\cdot 5^2=400$$

이다. 한편 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt{-5}]$로부터 $\Delta_\mathbb{K}=-20$이므로 $\Delta_\mathbb{K}^2=\Delta_\mathbb{L}$이고, [따름정리 12](#cor12){: data-lid="wsdmt" }의 셋째 결과에 의하여 $N_{\mathbb{K}/\mathbb{Q}}(\mathfrak{d}_{\mathbb{L}/\mathbb{K}})=(1)$, 즉 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=\mathcal{O}_\mathbb{K}$이다. 따라서 $\mathcal{O}_\mathbb{K}$의 모든 nonzero prime ideal은 $\mathbb{L}$에서 unramified이다. 각각의 extension에서 ramified인 prime ideal들이 어떤 prime 위에 있는지를 같은 방법으로 구하여 적으면 다음과 같다. 

{% diagram Math/Algebraic_Number_Theory/Different_and_Ramification-1.svg width="23.03em" alt="이차체의 합성에서 각 단계의 ramified prime" %}

이 결론을 $\mathbb{L}=\mathbb{K}(i)$라는 표현 하나만으로 얻을 수는 없다. $i$의 minimal polynomial $\x^2+1$에 [정리 6](#thm6){: data-lid="v1b8q" }을 적용하면 $2i\in \mathfrak{D}_{\mathbb{L}/\mathbb{K}}$를 얻고, 이는 $2$ 위에 있지 않은 prime ideal이 unramified라는 것만을 보여준다. $2$ 위에 있는 prime ideal에 대해서는 $\mathbb{L}=\mathbb{K}((1+\sqrt{5})/2)$로 쓰고 minimal polynomial $\x^2-\x-1$에 [정리 6](#thm6){: data-lid="aisa8" }을 적용하면 $\sqrt{5}\in \mathfrak{D}_{\mathbb{L}/\mathbb{K}}$를 얻는다. $2i$와 $\sqrt{5}$가 생성하는 ideal은 서로소인 두 정수 $4$와 $5$를 포함하므로 $\mathfrak{D}_{\mathbb{L}/\mathbb{K}}=\mathcal{O}_\mathbb{L}$이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *Local fields*, Springer, 1979.
