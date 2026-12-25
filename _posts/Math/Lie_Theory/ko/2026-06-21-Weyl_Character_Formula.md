---
title: "Weyl character formula"
description: "유한차원 기약 표현의 형식 지표를 도입하고 Verma module 지표로 Weyl character formula를 증명한다. 이어 Weyl dimension formula를 유도한다."
excerpt: "Verma module의 형식 지표와 Weyl dimension formula"

categories: [Math / Lie Theory]
permalink: /ko/math/lie_theory/weyl_character_formula
sidebar: 
    nav: "lie_theory-ko"

date: 2026-06-21
weight: 13

published: false
---

최고 무게 정리는 유한차원 irreducible representation이 정확히 dominant integral weight $\lambda$에 대한 $L(\lambda)$들로 분류됨을 확립하였고, 이로써 표현론의 모든 질문은 각 $L(\lambda)$의 weight 구조, 곧 어떤 weight $\mu$가 어떤 multiplicity로 나타나는지를 계산하는 문제로 환원되었다 ([§최고 무게 가군, ⁋정리 12](/ko/math/lie_theory/highest_weight_modules#thm12){: data-lid="6m9im" }). $\sl_2$에서 이 정보는 단순하였다. Highest weight $m$의 irreducible representation은 $m, m-2, \ldots, -m$의 weight를 각각 중복도 $1$로 가졌다 ([§sl₂의 표현론, ⁋정의 5](/ko/math/lie_theory/representations_of_sl2#def5){: data-lid="fr0ch" }). 그러나 rank가 큰 semisimple Lie algebra에서는 weight 중복도가 더 이상 자명하지 않으며, 이를 닫힌 형태로 주는 것이 Weyl character formula이다.

이 글에서 우리는 representation $V$의 모든 weight 중복도를 한꺼번에 담는 *formal character*를 weight lattice의 group ring 안의 원소로 정의하고, Verma module $M(\mu)$의 formal character가 $e^\mu/\prod_{\alpha>0}(1-e^{-\alpha})$라는 명료한 닫힌 형태를 가짐을 본다. 그런 뒤 Casimir element의 고윳값을 이용하여 $\mathrm{ch}\,L(\lambda)$를 Verma module character들의 교대합으로 풀고, 이를 정리하면 dominant integral $\lambda$에 대하여

$$\mathrm{ch}\,L(\lambda)=\frac{\sum_{w\in W}(-1)^{\ell(w)}e^{w(\lambda+\rho)}}{\sum_{w\in W}(-1)^{\ell(w)}e^{w\rho}}$$

라는 Weyl character formula을 얻는다. 그 직접적 귀결로 차원 공식이 따라오며, $\sl_2$와 $\sl_3$에서 두 공식을 검산한다. 이 글 전체에서 $\mathfrak{g}$는 characteristic $0$의 algebraically closed field (편의상 $\mathbb{C}$) 위의 유한차원 semisimple Lie algebra이고, $\mathfrak{h}$는 그 Cartan subalgebra, $\Phi\subseteq\mathfrak{h}^\ast$는 root system, $\Phi^+$는 고정된 positive root들의 모임, $W$는 그 Weyl group이다 ([§근계, ⁋정의 17](/ko/math/lie_theory/root_systems#def17){: data-lid="j4vta" }).

## 형식 지표

Representation $V$의 weight multiplicity 전체를 하나의 대수적 대상으로 묶기 위해, weight들이 사는 lattice의 group ring을 도입한다. 우선 무대가 될 lattice를 정한다. Weight $\lambda\in\mathfrak{h}^\ast$이 모든 simple coroot $h_i$ 위에서 정숫값 $\lambda(h_i)\in\mathbb{Z}$을 가질 때 이를 integral weight이라 부르며, 그러한 weight들의 모임

$$P=\{\lambda\in\mathfrak{h}^\ast\mid\lambda(h_i)\in\mathbb{Z}\ \text{ for all simple roots }\alpha_i\}$$

은 $\mathfrak{h}^\ast$ 안의 lattice를 이룬다. 유한차원 representation의 모든 weight는 각 $\sl_{2,\alpha_i}$-방향에서 정수 고윳값을 가지므로 ([§최고 무게 가군, ⁋정리 12](/ko/math/lie_theory/highest_weight_modules#thm12){: data-lid="ixo59" }의 증명) $P$ 안에 놓이고, 따라서 $P$가 formal character의 자연스러운 무대가 된다. 이 lattice 위에 group ring을 얹는다.

::: 정의 1
Weight lattice $P$의 *group ring<sub>군환</sub>* $\mathbb{Z}[P]$는 형식기호 $\{e^\mu\mid\mu\in P\}$를 $\mathbb{Z}$-basis로 갖는 free module이며, 곱셈을

$$e^\mu\cdot e^\nu=e^{\mu+\nu},\qquad e^0=1$$

로 정한 commutative ring이다. 곧 $\mathbb{Z}[P]$의 일반적인 원소는 유한합 $\sum_\mu c_\mu e^\mu$ ($c_\mu\in\mathbb{Z}$, 유한 개를 빼고 $c_\mu=0$)이다.
:::

기호 $e^\mu$는 단지 lattice element $\mu$를 multiplicative group의 원소로 옮긴 형식적 지수일 뿐이며, $\mathbb{Z}[P]$는 추상적으로 Laurent polynomial ring $\mathbb{Z}[x_1^{\pm 1},\ldots,x_l^{\pm 1}]$과 동형이다. 여기에서 $x_i=e^{\varpi_i}$는 $\varpi_i(h_j)=\delta_{ij}$로 정해지는 *fundamental weight* $\varpi_i$들에 대응하며, $h_1,\ldots,h_l$이 $\mathfrak{h}$의 basis이므로 ([§최고 무게 가군, ⁋정의 11](/ko/math/lie_theory/highest_weight_modules#def11){: data-lid="ojv9n" } 이후의 논의) $\varpi_1,\ldots,\varpi_l$은 lattice $P$의 basis이다. Weyl group $W$는 $\mathfrak{h}^\ast$ 위에 작용하고 $P$를 보존하므로 $w\cdot e^\mu=e^{w\mu}$로 $\mathbb{Z}[P]$ 위에 ring automorphism으로 작용한다. 이 $W$-작용이 character 공식의 분자와 분모를 떠받치는 대칭이다.

::: 정의 2
유한차원 representation $V$의 weight decomposition $V=\bigoplus_{\mu}V_\mu$에 대하여, $V$의 *formal character<sub>형식 지표</sub>*는 $\mathbb{Z}[P]$의 원소

$$\mathrm{ch}\,V=\sum_{\mu\in P}(\dim V_\mu)\,e^\mu$$

이다. 곧 각 weight space의 차원을 그 weight의 형식기호에 계수로 단 것이다.
:::

Formal character는 $V$의 weight들과 그 중복도를 빠짐없이 기록하므로, $\mathrm{ch}\,V$를 안다는 것은 $V$의 weight 구조 전부를 안다는 것과 같다. 두 representation의 직합과 tensor product에 대하여 formal character는 ring 연산과 정확히 맞물린다. Weight space의 차원이 직합에서 더해지고 tensor product에서 곱해지므로

$$\mathrm{ch}(V\oplus W)=\mathrm{ch}\,V+\mathrm{ch}\,W,\qquad\mathrm{ch}(V\otimes W)=\mathrm{ch}\,V\cdot\mathrm{ch}\,W$$

가 성립한다. 또한 유한차원 representation의 weight 집합은 Weyl group 작용에 대해 불변이고 중복도가 보존되므로 ([§최고 무게 가군, ⁋정리 12](/ko/math/lie_theory/highest_weight_modules#thm12){: data-lid="u4b6w" }의 증명) $\mathrm{ch}\,V$는 $W$-불변, 곧 $w\cdot\mathrm{ch}\,V=\mathrm{ch}\,V$이다. 끝으로 $e^0=1$의 계수에 모든 weight space의 차원을 모으면 전체 차원을 읽을 수 있는데, 이는 모든 형식기호 $e^\mu$를 $1$로 평가하는 ring homomorphism $\varepsilon:\mathbb{Z}[P]\rightarrow\mathbb{Z}$, $e^\mu\mapsto 1$을 통해

$$\varepsilon(\mathrm{ch}\,V)=\sum_\mu\dim V_\mu=\dim V$$

로 표현된다. 차원 공식은 바로 이 평가를 character 공식에 적용하여 얻어질 것이다.

Infinite-dimensional highest weight module에서는 weight들이 highest weight에서 시작하여 아래로 무한히 이어지므로, 같은 식을 쓰면 무한합이 되어 $\mathbb{Z}[P]$에 머무르지 못한다. Verma module의 character를 다루기 위해 약간 더 넓은 ring이 필요하다.

::: 정의 3
$\mathbb{Z}[P]$의 *completion<sub>완비화</sub>* $\widehat{\mathbb{Z}[P]}$는 유한 개의 weight $\lambda_1,\ldots,\lambda_r$이 존재하여 그 support가 $\bigcup_i(\lambda_i-Q^+)$ 안에 들어가는 형식합 $\sum_\mu c_\mu e^\mu$들의 집합이다. 여기에서 $Q^+=\sum_{\alpha\in\Phi^+}\mathbb{Z}_{\geq 0}\,\alpha$는 positive root들의 음이 아닌 정수 결합으로 이루어진 cone이다.
:::

이 support 조건 아래에서는 곱셈 $\bigl(\sum_\mu c_\mu e^\mu\bigr)\bigl(\sum_\nu d_\nu e^\nu\bigr)=\sum_\xi\bigl(\sum_{\mu+\nu=\xi}c_\mu d_\nu\bigr)e^\xi$의 각 계수가 유한합으로 잘 정의되므로 $\widehat{\mathbb{Z}[P]}$는 commutative ring이 되고 $\mathbb{Z}[P]$를 subring으로 포함한다. 이제 weight들이 모두 $P$에 속하고 각 weight space가 유한차원이며 weight들의 집합이 위의 support 조건을 만족하는 weight module $V$에 대해서도, [정의 2](#def2){: data-lid="n35ec" }와 같은 식으로 그 formal character $\mathrm{ch} V\in\widehat{\mathbb{Z}[P]}$를 정의한다. Weight가 highest weight $\mu\in P$에서 positive root들을 빼서만 얻어지는 highest weight module의 formal character는 정확히 이 ring 안에서 닫힌 형태를 갖는다.

## Verma module의 형식 지표

Irreducible representation의 character를 직접 다루기는 어렵지만, 그것을 덮는 Verma module $M(\mu)$의 character는 PBW basis가 곧장 닫힌 형태로 내어준다. Verma module은 $U(\mathfrak{n}^-)$ 위의 free module이고 그 weight들이 $\mu$에서 positive root들을 빼서 얻어지므로 ([§최고 무게 가군, ⁋명제 7](/ko/math/lie_theory/highest_weight_modules#prop7){: data-lid="2qvsh" }), 각 weight space의 차원은 순수한 조합론적 양이 된다.

::: 정의 4
음이 아닌 정수에 값을 갖는 함수 $\mathcal{P}:Q^+\rightarrow\mathbb{Z}_{\geq 0}$을, $\nu\in Q^+$를 positive root들의 합 $\nu=\sum_{\alpha\in\Phi^+}k_\alpha\alpha$ ($k_\alpha\in\mathbb{Z}_{\geq 0}$)로 나타내는 방법의 수로 정의하고 이를 *Kostant partition function<sub>코스탄트 분할 함수</sub>*이라 부른다. $\nu\notin Q^+$이면 $\mathcal{P}(\nu)=0$으로 둔다.
:::

$\mathcal{P}(0)=1$이며 (빈 합), 각 $\nu$에 대해 $\mathcal{P}(\nu)$는 유한하다. 이 함수가 Verma module의 weight 중복도를 정확히 센다.

::: 명제 5
임의의 $\mu\in P$에 대하여 Verma module $M(\mu)$의 weight $\mu-\nu$의 weight space는 차원 $\mathcal{P}(\nu)$를 가지며, 따라서 그 formal character는 $\widehat{\mathbb{Z}[P]}$ 안에서

$$\mathrm{ch}\,M(\mu)=\frac{e^\mu}{\prod_{\alpha\in\Phi^+}(1-e^{-\alpha})}$$

이다.
:::
::: 증명
$\Phi^+=\{\beta_1,\ldots,\beta_N\}$이라 하고 각 $\beta_k$에 대해 $0\neq f_k\in\mathfrak{g}_{-\beta_k}$를 택하면, 단항식들 $f_1^{\,m_1}\cdots f_N^{\,m_N}\cdot v_\mu^+$ ($m_k\geq 0$)는 $M(\mu)$의 $\mathbb{C}$-basis를 이루고 각각 weight $\mu-\sum_k m_k\beta_k$를 갖는다 ([§최고 무게 가군, ⁋명제 7](/ko/math/lie_theory/highest_weight_modules#prop7){: data-lid="ekx02" }). 따라서 고정된 $\nu\in Q^+$에 대하여 weight $\mu-\nu$의 weight space의 차원은 $\sum_k m_k\beta_k=\nu$를 만족하는 지수 $(m_1,\ldots,m_N)$의 개수, 곧 $\nu$를 positive root들의 음이 아닌 정수 결합으로 쓰는 방법의 수 $\mathcal{P}(\nu)$이다. $\mu-\nu$가 이 꼴이 아니면 weight space는 $0$이다. 그러므로

$$\mathrm{ch}\,M(\mu)=\sum_{\nu\in Q^+}\mathcal{P}(\nu)\,e^{\mu-\nu}=e^\mu\sum_{\nu\in Q^+}\mathcal{P}(\nu)\,e^{-\nu}$$

이다. 한편 각 positive root $\alpha$에 대해 형식 등비급수

$$\frac{1}{1-e^{-\alpha}}=\sum_{k\geq 0}e^{-k\alpha}$$

가 $\widehat{\mathbb{Z}[P]}$ 안에서 성립하므로, 이를 모든 $\alpha\in\Phi^+$에 대해 곱하면

$$\prod_{\alpha\in\Phi^+}\frac{1}{1-e^{-\alpha}}=\prod_{\alpha\in\Phi^+}\Bigl(\sum_{k_\alpha\geq 0}e^{-k_\alpha\alpha}\Bigr)=\sum_{(k_\alpha)}e^{-\sum_\alpha k_\alpha\alpha}=\sum_{\nu\in Q^+}\mathcal{P}(\nu)\,e^{-\nu}$$

이다. 마지막 등호는 $\sum_\alpha k_\alpha\alpha=\nu$를 주는 계수족 $(k_\alpha)$의 수가 정의상 $\mathcal{P}(\nu)$이기 때문이다. 두 식을 합치면 $\mathrm{ch}\,M(\mu)=e^\mu\prod_{\alpha\in\Phi^+}(1-e^{-\alpha})^{-1}$을 얻는다.
:::

이 공식은 분모가 highest weight $\mu$에 의존하지 않는다는 점에서 본질적이다. 모든 Verma module이 같은 분모 $\prod_{\alpha>0}(1-e^{-\alpha})$를 공유하고 분자만이 $e^\mu$로 바뀌므로, 여러 Verma module character의 정수계수 결합은 그 공통 분모를 그대로 둔 채 분자 $e^\mu$들의 결합으로 계산된다. 이것이 다음 절에서 $\mathrm{ch}\,L(\lambda)$를 Verma character들의 교대합으로 풀 때 결정적으로 쓰인다.

Weyl group의 원소를 작용시킬 때 분모 $\prod_{\alpha>0}(1-e^{-\alpha})$는 간단한 꼴로 바뀌지 않지만, 여기에 적당한 $e^\rho$를 곱한 것은 부호만 바뀐다. 이 때 쓰이는 $\rho$가 다음의 Weyl vector이다.

::: 정의 6
Positive root들의 합의 절반

$$\rho=\frac{1}{2}\sum_{\alpha\in\Phi^+}\alpha$$

을 $\mathfrak{g}$의 *Weyl vector<sub>바일 벡터</sub>*라 부른다.
:::

Simple reflection $s_i$는 $\alpha_i$를 $-\alpha_i$로 보내고 나머지 positive root들을 자기들끼리 치환하므로 ([§Bruhat decomposition, ⁋정의 3](/ko/math/lie_theory/bruhat_decomposition#def3){: data-lid="s2rhd" } 이후의 논의) $s_i\rho=\rho-\alpha_i$이다. 이를 $s_i\rho=\rho-\rho(h_i)\alpha_i$와 비교하면 모든 $i$에 대해 $\rho(h_i)=1$이고, $h_i$들이 $\mathfrak{h}$의 basis이므로 $\rho$는 이 조건을 만족하는 유일한 weight이다. 모든 $i$에 대해 $\mu(h_i)>0$인 $\mu\in P$를 *strictly dominant*하다고 하면, $\rho$는 $P$의 원소이고 strictly dominant하다. Positive root 집합의 절반이라는 정의로부터 곧바로 분모를 $\rho$로 대칭화한 형태로 다시 쓸 수 있다. 이 때 개별 $\alpha/2$는 $P$의 원소가 아닐 수 있으므로, 다음 명제의 곱은 $P$를 포함하는 lattice $P/2=\{\mu/2\mid\mu\in P\}$의 group ring $\mathbb{Z}[P/2]$에서 계산한다. $W$는 $\mathbb{Z}[P/2]$에도 $w\cdot e^\mu=e^{w\mu}$로 작용한다.

::: 명제 7
$\mathbb{Z}[P/2]$의 원소인 *Weyl denominator<sub>바일 분모</sub>*

$$\Delta:=\prod_{\alpha\in\Phi^+}\bigl(e^{\alpha/2}-e^{-\alpha/2}\bigr)$$

에 대하여 다음이 성립한다.

$$\Delta=e^{\rho}\prod_{\alpha\in\Phi^+}\bigl(1-e^{-\alpha}\bigr)=\sum_{w\in W}(-1)^{\ell(w)}e^{w\rho}.$$

특히 $\Delta\in\mathbb{Z}[P]$이고, $\mu\in P$이면 Verma module의 character는 $\mathrm{ch}\,M(\mu)=e^{\mu+\rho}/\Delta$로 쓸 수 있다.
:::
::: 증명
첫 등호는 각 인자에서 $e^{\alpha/2}$를 묶어내면

$$e^{\alpha/2}-e^{-\alpha/2}=e^{\alpha/2}\bigl(1-e^{-\alpha}\bigr)$$

이고, 이를 모든 $\alpha\in\Phi^+$에 대해 곱하면 묶여 나온 인자들의 곱이 $\prod_{\alpha\in\Phi^+}e^{\alpha/2}=e^{\frac{1}{2}\sum_{\alpha>0}\alpha}=e^\rho$이므로 따라온다. 이로써 $\mathrm{ch}\,M(\mu)=e^\mu/\prod_{\alpha>0}(1-e^{-\alpha})=e^{\mu+\rho}/\Delta$도 [명제 5](#prop5){: data-lid="xlmqp" }에서 곧장 나온다.

둘째 등호를 본다. 먼저 $\Delta$가 Weyl group 작용에 대해 부호를 갖고 변함을 보인다. 곧 임의의 $w\in W$에 대하여 $w\Delta=(-1)^{\ell(w)}\Delta$이다. $W$가 simple reflection $s_i$들로 생성되고 $\ell(ws_i)=\ell(w)\pm 1$이어서 부호 $w\mapsto(-1)^{\ell(w)}$가 group homomorphism이므로 ([§Bruhat decomposition, ⁋정의 3](/ko/math/lie_theory/bruhat_decomposition#def3){: data-lid="dc2s5" } 이후의 논의) $w=s_i$인 경우만 보이면 충분하다. Simple reflection $s_i$는 positive root $\alpha_i$를 $-\alpha_i$로 보내고 나머지 positive root 전체를 자기들끼리 치환한다. 따라서 곱

$$s_i\Delta=\prod_{\alpha\in\Phi^+}\bigl(e^{s_i\alpha/2}-e^{-s_i\alpha/2}\bigr)$$

에서 $\alpha=\alpha_i$에 해당하는 인자만 $e^{-\alpha_i/2}-e^{\alpha_i/2}=-(e^{\alpha_i/2}-e^{-\alpha_i/2})$로 부호가 바뀌고 나머지 인자들은 순서만 뒤바뀌므로, $s_i\Delta=-\Delta=(-1)^{\ell(s_i)}\Delta$이다.

이제 $\Delta$를 전개한다. 각 인자에서 $e^{\alpha/2}$ 또는 $-e^{-\alpha/2}$를 고르는 모든 방식을 합하면, $\Phi^+$의 각 부분집합 $S$에 대해 부호 $(-1)^{\lvert S\rvert}$가 붙은 항 $e^{\rho-\sum_{\alpha\in S}\alpha}$가 나온다. 하나 이상의 positive root들의 합은 $0$이 아니므로 ([§최고 무게 가군, §§Simple root의 성질](/ko/math/lie_theory/highest_weight_modules#simple-root의-성질){: data-lid="do0tl" }) $e^\rho$는 $S=\emptyset$에서만 나타나고 그 계수는 $1$이다. $\Delta$가 $w\Delta=(-1)^{\ell(w)}\Delta$를 만족하므로, $\Delta$에서 $e^{w\mu}$의 계수는 $e^\mu$의 계수의 $(-1)^{\ell(w)}$배이다. 특히 $e^{w\rho}$의 계수는 $(-1)^{\ell(w)}$이다.

일반적으로 $\mu\in P$가 strictly dominant이면 $w\mu$ ($w\in W$)들은 서로 다르다. $w\mu=\mu$라 하고 $\alpha\in\Phi^+$라 하면, $W$의 작용이 $\mathfrak{h}^\ast$ 위의 내적을 보존하므로 $(\mu,w\alpha)=(w\mu,w\alpha)=(\mu,\alpha)>0$이고, 따라서 $w\alpha\in\Phi^+$이다. 곧 $w$는 어떤 positive root도 negative root로 보내지 않으므로 $\ell(w)=0$이고 ([§Bruhat decomposition, ⁋정의 3](/ko/math/lie_theory/bruhat_decomposition#def3){: data-lid="1a88c" } 이후의 논의) $w=e$이다. $\rho$에 이를 적용하면 $w\rho$들은 서로 다른 $\lvert W\rvert$개의 weight이다.

이제 $\Delta$에서 $e^\mu$의 계수가 $0$이 아니라 하자. $\mu\in P$이므로 $w\mu$가 dominant가 되는 $w\in W$가 있고 ([§최고 무게 가군, ⁋정의 11](/ko/math/lie_theory/highest_weight_modules#def11){: data-lid="i5xpp" } 이후의 논의), $e^{w\mu}$의 계수도 $0$이 아니다. 만일 $(w\mu)(h_i)=0$인 $i$가 있다면 $s_i$가 $w\mu$를 고정하므로 $e^{w\mu}$의 계수가 자기 자신의 $-1$배가 되어 모순이다. 따라서 $w\mu$는 strictly dominant이다. 한편 위의 전개에서 $w\mu=\rho-q$인 $q\in Q^+$가 있고, 모든 $i$에 대해 $(\rho-q)(h_i)\geq 1=\rho(h_i)$이므로 $-q$는 dominant이다. 그럼 $q$가 positive root들의 음이 아닌 정수계수 결합이라는 데에서 $(-q,q)\geq 0$이고, 따라서 $q=0$, 곧 $\mu=w^{-1}\rho$이다. 그러므로 $\Delta$에 남는 항은 $\sum_{w\in W}(-1)^{\ell(w)}e^{w\rho}$이다.
:::

따라서 highest weight $\mu$를 $\mu+\rho$로 옮긴 frame에서 모든 Verma module character는 공통 분모 $\Delta=\sum_w(-1)^{\ell(w)}e^{w\rho}$ 위의 분자 $e^{\mu+\rho}$ 하나로 적힌다. 이 $\rho$-이동된 좌표가 character 공식을 깔끔한 교대합으로 만든다.

## Weyl character formula

이제 irreducible representation의 character를 Verma module character들로 표현한다. 발상은 두 가지 사실을 결합하는 것이다. 첫째, 임의의 highest weight module은 Jordan–Hölder 인자가 모두 기약 highest weight module $L(\nu)$들이므로, formal character의 수준에서 $\mathrm{ch}\,M(\mu)=\sum_\nu[M(\mu):L(\nu)]\,\mathrm{ch}\,L(\nu)$이고, 이 관계는 $\mathrm{ch}\,L(\lambda)$를 $\mathrm{ch}\,M(\mu)$들의 정수계수 결합으로 거꾸로 푸는 것을 허용한다. 여기에서 $[M(\mu):L(\nu)]$는 $M(\mu)$의 composition series에 $L(\nu)$가 나타나는 횟수이고, $M(\mu)$가 유한한 길이의 composition series를 갖는다는 것은 [정리 9](#thm9){: data-lid="7zipd" }의 증명에서 보인다. 둘째, 그 결합에 어떤 $M(\mu)$가 실제로 들어올 수 있는지를 Casimir element의 고윳값이 강하게 제약한다. 이 절에서 Casimir element는 adjoint representation이 정하는 것을 쓴다. $\mathfrak{g}$가 semisimple이므로 $\ad$는 faithful이고 이에 대한 trace form은 Killing form $\kappa$이며, 따라서 [§Weyl 완전가약성 정리, ⁋정의 2](/ko/math/lie_theory/weyl_complete_reducibility#def2){: data-lid="sj0km" }를 $\rho=\ad$에 적용하여 $U(\mathfrak{g})$의 원소 $\Omega=c_{\ad}$를 얻는다.

::: 명제 8
$\mathfrak{g}$의 Casimir element $\Omega\in U(\mathfrak{g})$는 Verma module $M(\mu)$ 위에서 스칼라 $\langle\mu+\rho,\mu+\rho\rangle-\langle\rho,\rho\rangle$로 작용한다. 여기에서 $\langle-,-\rangle$은 Killing form이 $\mathfrak{h}^\ast$ 위에 유도하는 $W$-불변 내적이다. 특히 $\mu'+\rho$가 $\mu+\rho$의 Weyl group orbit 위에 놓이면 $M(\mu)$와 $M(\mu')$ 위의 $\Omega$의 고윳값이 같고, 거꾸로 두 고윳값이 같으면 $\langle\mu+\rho,\mu+\rho\rangle=\langle\mu'+\rho,\mu'+\rho\rangle$이다.
:::
::: 증명
[§Weyl 완전가약성 정리, ⁋명제 3](/ko/math/lie_theory/weyl_complete_reducibility#prop3){: data-lid="x22si" }의 증명에서 임의의 $x\in\mathfrak{g}$에 대해 $U(\mathfrak{g})$ 안에서 $[x,\Omega]=0$임을 보였고, $\mathfrak{g}$가 $U(\mathfrak{g})$를 생성하므로 $\Omega$는 $U(\mathfrak{g})$의 중심에 속한다. ($\sl_2$의 경우 $\Omega$는 [§보편 포락 대수, ⁋예시 12](/ko/math/lie_theory/universal_enveloping_algebra#ex12){: data-lid="z7pww" }의 원소의 $1/4$배이다.) 따라서 $\Omega$는 각 weight space를 보존하며 highest weight module 위에서는 스칼라로 작용한다. $\mathfrak{h}$의 기저 $(H_i)$와 Killing form $\kappa$에 대한 그 dual basis $(H^i)$를 잡고 각 $\alpha\in\Phi^+$에 대해 $\kappa(e_\alpha,f_\alpha)=1$이 되도록 $e_\alpha\in\mathfrak{g}_\alpha$, $f_\alpha\in\mathfrak{g}_{-\alpha}$를 택하면 $\Omega=\sum_iH_iH^i+\sum_{\alpha\in\Phi^+}(e_\alpha f_\alpha+f_\alpha e_\alpha)$이다. $[e_\alpha,f_\alpha]=t_\alpha$ ($t_\alpha\in\mathfrak{h}$는 $\kappa$가 $\alpha$에 대응시키는 원소)를 써서 $\mathfrak{n}^+$를 오른쪽으로 몰고 $\sum_{\alpha\in\Phi^+}t_\alpha=t_{2\rho}=2t_\rho$를 쓰면

$$\Omega=\sum_iH_iH^i+2t_\rho+2\sum_{\alpha\in\Phi^+}f_\alpha e_\alpha$$

가 된다. $M(\mu)$의 highest weight vector $v_\mu^+$에 작용시키면 오른쪽 끝이 $\mathfrak{n}^+$에 놓인 항은 모두 $v_\mu^+$를 소멸시키고 ([§최고 무게 가군, ⁋정의 4](/ko/math/lie_theory/highest_weight_modules#def4){: data-lid="yi474" }) $\mathfrak{h}$-부분만 남으므로, 고윳값은 $\langle\mu,\mu\rangle+2\langle\mu,\rho\rangle=\langle\mu+\rho,\mu+\rho\rangle-\langle\rho,\rho\rangle$이 된다. $\Omega$가 스칼라로 작용하므로 $M(\mu)$ 전체에서 이 값이다.

두 고윳값이 같음은 $\langle\mu+\rho,\mu+\rho\rangle=\langle\mu'+\rho,\mu'+\rho\rangle$, 곧 $\mu+\rho$와 $\mu'+\rho$가 같은 길이를 가짐과 동치이다. $W$가 이 형식을 보존하므로, $\mu'+\rho\in W(\mu+\rho)$이면 $M(\mu)$와 $M(\mu')$ 위의 $\Omega$의 고윳값이 같다. 역방향은 $\Omega$ 하나의 고윳값만으로는 성립하지 않는다. $\sl_3$의 두 fundamental weight $\varpi_1,\varpi_2$는 $\varpi_1+\rho$와 $\varpi_2+\rho$가 같은 길이를 가지면서 서로 다른 dominant weight이라 같은 $W$-orbit에 놓이지 않기 때문이다. 우리가 사용하는 것은 같은 길이라는 필요조건이며, 고정된 $\lambda$에 대하여 $\mu\leq\lambda$이면서 $\langle\mu+\rho,\mu+\rho\rangle=\langle\lambda+\rho,\lambda+\rho\rangle$인 $\mu$는 유한개이다. $q=\lambda-\mu\in Q^+$로 두면 이 등식은 $\langle q,q\rangle=2\langle\lambda+\rho,q\rangle$이 되어 Cauchy–Schwarz 부등식으로 $\lvert q\rvert\leq 2\lvert\lambda+\rho\rvert$를 주고, 이 크기 조건을 만족하는 $Q^+$의 원소는 유한개이기 때문이다.
:::

이제 $M(\lambda)$의 composition factor $L(\nu)$ 위에서 $\Omega$의 고윳값이 $M(\lambda)$ 위에서의 고윳값과 같아야 한다는 사실과 Verma character가 $\widehat{\mathbb{Z}[P]}$에서 가역 분모를 갖는다는 사실을 결합하여, character 공식을 끌어낸다.

::: 정리 9 (Weyl character formula)
Dominant integral weight $\lambda$에 대하여, irreducible representation $L(\lambda)$의 formal character는

$$\mathrm{ch}\,L(\lambda)=\frac{\sum_{w\in W}(-1)^{\ell(w)}\,e^{w(\lambda+\rho)}}{\sum_{w\in W}(-1)^{\ell(w)}\,e^{w\rho}}=\frac{\sum_{w\in W}(-1)^{\ell(w)}\,e^{w(\lambda+\rho)}}{\prod_{\alpha\in\Phi^+}\bigl(e^{\alpha/2}-e^{-\alpha/2}\bigr)}$$

이다.
:::
::: 증명
$M(\lambda)$의 임의의 irreducible 부분몫은 그 weight 가운데 maximal한 것 $\nu$의 벡터가 highest weight vector가 되어 $L(\nu)$와 isomorphic이고 ([§최고 무게 가군, ⁋명제 10](/ko/math/lie_theory/highest_weight_modules#prop10){: data-lid="1qea5" }), $\nu$가 $M(\lambda)$의 weight이므로 $\nu\leq\lambda$이다 ([§최고 무게 가군, ⁋명제 7](/ko/math/lie_theory/highest_weight_modules#prop7){: data-lid="ohbh3" }). 또한 $\Omega$가 $M(\lambda)$ 위에서 스칼라로 작용하므로 그 부분몫 위에서도 같은 스칼라로 작용하고, $L(\nu)$가 $M(\nu)$의 quotient이므로 [명제 8](#prop8){: data-lid="zf33y" }에 의하여 $\langle\nu+\rho,\nu+\rho\rangle=\langle\lambda+\rho,\lambda+\rho\rangle$이 성립한다. 곧 등장할 수 있는 highest weight는 유한집합

$$S=\{\nu\leq\lambda\mid\langle\nu+\rho,\nu+\rho\rangle=\langle\lambda+\rho,\lambda+\rho\rangle\}$$

안에 있다 ([명제 8](#prop8){: data-lid="tk9l1" }의 증명). 각 factor $L(\nu)$가 weight space $M(\lambda)_\nu$의 차원을 적어도 $1$만큼 소비하므로 $M(\lambda)$의 길이는 유한한 값 $\sum_{\nu\in S}\dim M(\lambda)_\nu$ 이하이고 ([§최고 무게 가군, ⁋명제 7](/ko/math/lie_theory/highest_weight_modules#prop7){: data-lid="reyk7" }), $M(\lambda)_\lambda$가 $1$차원이므로 $L(\lambda)$는 중복도 $1$로 한 번 나타난다. Formal character는 short exact sequence에 대해 가법적이므로

$$\mathrm{ch}\,M(\lambda)=\mathrm{ch}\,L(\lambda)+\sum_{\nu<\lambda}[M(\lambda):L(\nu)]\,\mathrm{ch}\,L(\nu)\tag{$\ast$}$$

이다. 여기에서 합에 등장하는 $\nu$는 모두 $S$의 원소이다.

같은 추론을 각 $\nu\in S$의 $M(\nu)$에 적용하면 그 composition factor의 highest weight도 $S$ 안에 머무르므로, 행렬 $\bigl([M(\nu):L(\nu')]\bigr)_{\nu,\nu'\in S}$은 순서 $\leq$에 대해 단위 대각을 갖는 삼각 행렬이 되어 가역이다. 그러므로 $(\ast)$를 거꾸로 풀면 정수계수 $c_\nu$들이 존재하여

$$\mathrm{ch}\,L(\lambda)=\sum_{\nu\in S}c_\nu\,\mathrm{ch}\,M(\nu),\qquad c_\lambda=1$$

로 쓰인다. [명제 7](#prop7){: data-lid="a9969" }에 의해 $\mathrm{ch}\,M(\nu)=e^{\nu+\rho}/\Delta$이므로

$$\Delta\cdot\mathrm{ch}\,L(\lambda)=\sum_{\nu\in S}c_\nu\,e^{\nu+\rho}\tag{$\ast\ast$}$$

이다. 좌변의 성질을 본다. $\mathrm{ch}\,L(\lambda)$는 $W$-불변이고 ([정의 2](#def2){: data-lid="pyopz" } 이후의 논의) $\Delta$는 $w\Delta=(-1)^{\ell(w)}\Delta$를 만족하므로 ([명제 7](#prop7){: data-lid="u3rus" }의 증명), 좌변 $\Delta\cdot\mathrm{ch}\,L(\lambda)$는 $W$-반대칭이다. 곧 임의의 $w\in W$에 대하여 $w\bigl(\Delta\cdot\mathrm{ch}\,L(\lambda)\bigr)=(-1)^{\ell(w)}\Delta\cdot\mathrm{ch}\,L(\lambda)$이다.

따라서 우변 $(\ast\ast)$도 $W$-반대칭이어야 한다. 곧 $c_\nu\neq 0$이고 $w\in W$이면 $w(\nu+\rho)=\nu'+\rho$인 $\nu'\in S$가 존재하여 $c_{\nu'}=(-1)^{\ell(w)}c_\nu$를 만족한다. 여기에서 $w$를 $w(\nu+\rho)$가 dominant가 되도록 고르면 ([§최고 무게 가군, ⁋정의 11](/ko/math/lie_theory/highest_weight_modules#def11){: data-lid="27ljp" } 이후의 논의) $\nu'+\rho$가 dominant이고, $q=\lambda-\nu'\in Q^+$에 대하여

$$0=\langle\lambda+\rho,\lambda+\rho\rangle-\langle\nu'+\rho,\nu'+\rho\rangle=\bigl\langle q,(\lambda+\rho)+(\nu'+\rho)\bigr\rangle$$

이 성립한다. $\lambda+\rho$는 strictly dominant이고 $\nu'+\rho$는 dominant이므로 그 합은 strictly dominant이며, $q\neq 0$이면 우변이 양수가 되어 모순이다. 따라서 $\nu'=\lambda$이고, $c_\nu\neq 0$인 $\nu$는 모두 $\nu+\rho\in W(\lambda+\rho)$를 만족한다. $\lambda+\rho$가 strictly dominant이므로 [명제 7](#prop7){: data-lid="obd97" }의 증명에서 보았듯 $w(\lambda+\rho)$들은 서로 다른 $\lvert W\rvert$개의 weight이고, $c_\lambda=1$과 위의 부호 관계로부터 $\nu=w(\lambda+\rho)-\rho$에서 $c_\nu=(-1)^{\ell(w)}$이다. 그러므로

$$\Delta\cdot\mathrm{ch}\,L(\lambda)=\sum_{w\in W}(-1)^{\ell(w)}e^{w(\lambda+\rho)}$$

이고, $\Delta=\sum_w(-1)^{\ell(w)}e^{w\rho}=\prod_{\alpha>0}(e^{\alpha/2}-e^{-\alpha/2})$로 양변을 나누면 주장한 공식을 얻는다.
:::

분자와 분모는 각각 $W$-반대칭인 $\widehat{\mathbb{Z}[P]}$의 원소이고, 그 quotient가 $W$-불변인 formal character를 준다는 점이 공식의 구조를 떠받친다. 분모를 $\rho$의 orbit 합으로, 분자를 $\lambda+\rho$의 orbit 합으로 적으면 두 교대합이 같은 꼴을 가지므로, 분자를 분모로 형식적으로 나누는 계산이 곧 weight 중복도를 산출한다. $\lambda=0$이면 분자와 분모가 같아 $\mathrm{ch}\,L(0)=1$, 곧 trivial representation을 정확히 회복한다.

## Weyl dimension formula

Character 공식의 양변을 차원으로 평가하면 닫힌 차원 공식이 따라온다. 차원은 모든 형식기호를 $1$로 보내는 평가 $\varepsilon$로 얻어지지만 ([정의 2](#def2){: data-lid="2e03c" } 이후의 논의), 분자와 분모가 $\varepsilon$에서 모두 $0$이 되므로 곧바로 대입할 수는 없다. 대신 $e^\mu\mapsto e^{t\langle\mu,\rho\rangle}$로 주어지는 일변수 변형을 거쳐 극한을 취하는 방식으로 부정형을 해소한다.

::: 따름정리 10 (Weyl dimension formula)
Dominant integral weight $\lambda$에 대하여

$$\dim L(\lambda)=\prod_{\alpha\in\Phi^+}\frac{\langle\lambda+\rho,\alpha\rangle}{\langle\rho,\alpha\rangle}$$

이 성립한다.
:::
::: 증명
$\rho$가 strictly dominant이므로 모든 positive root $\alpha$에 대해 $\langle\rho,\alpha\rangle>0$이다. 실수 $t$에 대해 ring homomorphism $F_t:\mathbb{Z}[P/2]\rightarrow\mathbb{R}$을 $F_t(e^\mu)=e^{t\langle\mu,\rho\rangle}$로 정의한다. $\operatorname{ch} L(\lambda)$는 유한합이므로 $F_t(\operatorname{ch} L(\lambda))$는 $t$에 대한 연속함수이고, $t\rightarrow 0$에서 $F_0(\operatorname{ch} L(\lambda))=\varepsilon(\operatorname{ch} L(\lambda))=\dim L(\lambda)$로 수렴한다. [정리 9](#thm9){: data-lid="iekrp" }의 증명에서 얻은 $\mathbb{Z}[P]$의 등식 $\Delta\cdot\operatorname{ch} L(\lambda)=\sum_{w}(-1)^{\ell(w)}e^{w(\lambda+\rho)}$에 $F_t$를 적용하자. $t\neq 0$이면 모든 positive root $\alpha$에 대해 $t\langle\alpha,\rho\rangle\neq 0$이어서 $F_t(\Delta)\neq 0$이므로, 양변을 $F_t(\Delta)$로 나누면

$$F_t(\operatorname{ch} L(\lambda))=\frac{\sum_{w}(-1)^{\ell(w)}e^{t\langle w(\lambda+\rho),\rho\rangle}}{\prod_{\alpha>0}\bigl(e^{t\langle\rho,\alpha\rangle/2}-e^{-t\langle\rho,\alpha\rangle/2}\bigr)}$$

이다. 한편 [명제 7](#prop7){: data-lid="v8klj" }의 등식의 양변에서 형식기호 $e^\nu$를 $e^{t\langle\lambda+\rho,\nu\rangle}$로 평가하면 다음의 식

$$\sum_{w\in W}(-1)^{\ell(w)}e^{t\langle\lambda+\rho,w\rho\rangle}=\prod_{\alpha\in\Phi^+}\bigl(e^{t\langle\lambda+\rho,\alpha\rangle/2}-e^{-t\langle\lambda+\rho,\alpha\rangle/2}\bigr)$$

을 얻는다. $\langle w(\lambda+\rho),\rho\rangle=\langle\lambda+\rho,w^{-1}\rho\rangle$이고 $\ell(w^{-1})=\ell(w)$이므로 이 식의 좌변은 위의 분자와 같다. 따라서

$$F_t(\operatorname{ch} L(\lambda))=\frac{\prod_{\alpha>0}\bigl(e^{t\langle\lambda+\rho,\alpha\rangle/2}-e^{-t\langle\lambda+\rho,\alpha\rangle/2}\bigr)}{\prod_{\alpha>0}\bigl(e^{t\langle\rho,\alpha\rangle/2}-e^{-t\langle\rho,\alpha\rangle/2}\bigr)}$$

이다. 각 인자에 $e^x-e^{-x}=2x+O(x^3)$을 적용하면 $t\rightarrow 0$에서

$$F_t(\operatorname{ch} L(\lambda))\rightarrow\prod_{\alpha\in\Phi^+}\frac{\langle\lambda+\rho,\alpha\rangle}{\langle\rho,\alpha\rangle}$$

이고, 좌변의 극한은 $\dim L(\lambda)$이므로 주장한 등식을 얻는다. 분자와 분모의 인자 수가 모두 $\lvert\Phi^+\rvert$로 같아 $t$의 거듭제곱이 상쇄되고 상수항만 남는다.
:::

차원 공식은 각 positive root $\alpha$가 비율 $\langle\lambda+\rho,\alpha\rangle/\langle\rho,\alpha\rangle$을 기여하고 그 곱이 차원이 된다는 명료한 그림을 준다. $\lambda=0$이면 모든 비율이 $1$이어서 $\dim L(0)=1$이 되고, $\lambda$가 한 fundamental weight 방향으로 커질수록 그 방향과 짝하는 root들의 기여가 선형으로 늘어 차원이 다항식적으로 증가한다. 이 공식은 weight multiplicity 전체를 알 필요 없이 차원만을 root 데이터에서 직접 읽게 해 준다.

## 예시

가장 작은 두 경우에서 두 공식을 검산한다. 먼저 $\sl_2$에서는 모든 양이 한 변수로 적힌다.

::: 예시 11
$\mathfrak{g}=\sl_2$에서 positive root는 $\alpha$ 하나뿐이고 Weyl group은 $W=\{e,s_\alpha\}$, $\ell(s_\alpha)=1$이다. Fundamental weight $\varpi$로 $\alpha=2\varpi$이고 $\rho=\alpha/2=\varpi$이다. Dominant integral weight를 $\lambda=m\varpi$ ($m\in\mathbb{Z}_{\geq 0}$)이라 하면 $\lambda+\rho=(m+1)\varpi$이다. 형식기호를 $x=e^{\varpi}$로 적으면 $e^{w(\lambda+\rho)}$는 $w=e$에서 $x^{m+1}$, $w=s_\alpha$에서 $x^{-(m+1)}$이고 마찬가지로 분모는 $x-x^{-1}$이다. [정리 9](#thm9){: data-lid="egd0p" }는

$$\mathrm{ch}\,L(m\varpi)=\frac{x^{m+1}-x^{-(m+1)}}{x-x^{-1}}=x^m+x^{m-2}+\cdots+x^{-m}$$

을 주며, 이는 weight $m,m-2,\ldots,-m$이 각각 중복도 $1$로 나타남을 뜻해 [§sl₂의 표현론, ⁋정의 5](/ko/math/lie_theory/representations_of_sl2#def5){: data-lid="nusfi" }의 $V(m)$과 정확히 일치한다. 차원 공식은 $\langle\lambda+\rho,\alpha\rangle/\langle\rho,\alpha\rangle=(m+1)/1=m+1$을 주어 $\dim L(m\varpi)=m+1$로, 같은 결론을 회복한다.
:::

$\sl_2$에서는 분자의 등비급수가 그대로 weight string을 내어주므로 character 공식이 곧 $\sl_2$ 분류의 재서술이 된다. 다음으로 $\sl_3$에서는 positive root가 셋이고 Weyl group이 $S_3$이어서 중복도가 비로소 자명하지 않게 된다.

::: 예시 12
$\mathfrak{g}=\sl_3$에서 simple root는 $\alpha_1,\alpha_2$이고 positive root는 $\alpha_1,\alpha_2,\alpha_1+\alpha_2$의 셋이다. Weyl group은 $W\cong S_3$으로 $\lvert W\rvert=6$이며, $\rho=\alpha_1+\alpha_2$ (곧 두 fundamental weight의 합 $\varpi_1+\varpi_2$)이다. 내적을 $\langle\alpha_i,\alpha_i\rangle=2$, $\langle\alpha_1,\alpha_2\rangle=-1$로 normalize한다.

Adjoint representation은 highest weight $\theta=\alpha_1+\alpha_2$ (최고 root)를 갖는 $L(\theta)$이다. 차원을 계산하면 $\theta+\rho=2(\alpha_1+\alpha_2)$이고

$$\langle\theta+\rho,\alpha_1\rangle=\langle 2\alpha_1+2\alpha_2,\alpha_1\rangle=2\cdot 2+2\cdot(-1)=2,$$

같은 계산으로 $\langle\theta+\rho,\alpha_2\rangle=2$이며, $\alpha_1+\alpha_2$에 대해서는 $\langle\theta+\rho,\alpha_1+\alpha_2\rangle=2+2=4$이다. 한편 분모는 $\langle\rho,\alpha_1\rangle=\langle\rho,\alpha_2\rangle=1$, $\langle\rho,\alpha_1+\alpha_2\rangle=2$이다. 따라서 [따름정리 10](#cor10){: data-lid="xiap4" }에 의해

$$\dim L(\theta)=\frac{2}{1}\cdot\frac{2}{1}\cdot\frac{4}{2}=8$$

로, $\sl_3$ 자신의 차원 $3^2-1=8$과 일치한다. 이 $8$차원 representation에서 weight $0$은 Cartan subalgebra에 대응하여 중복도 $2$로 나타난다. 이를 [정리 9](#thm9){: data-lid="93qka" }로 확인하자. [명제 5](#prop5){: data-lid="4q1h8" }와 [명제 7](#prop7){: data-lid="wbmyu" }에 의해 $1/\Delta=\sum_{\nu\in Q^+}\mathcal{P}(\nu)e^{-\rho-\nu}$이므로, $\operatorname{ch} L(\theta)$에서 $e^0$의 계수는

$$\sum_{w\in W}(-1)^{\ell(w)}\mathcal{P}\bigl(w(\theta+\rho)-\rho\bigr)$$

이다. $\theta+\rho=2\rho$이고, $w=e$이면 $w(2\rho)-\rho=\alpha_1+\alpha_2$로 $\mathcal{P}(\alpha_1+\alpha_2)=2$이다. $w\neq e$이면 $w\rho$는 $-\rho,\pm\alpha_1,\pm\alpha_2$ 중 하나이므로 $2w\rho-\rho$는 $\alpha_1$이나 $\alpha_2$의 계수가 음수이고, 그 항은 $0$이다. 따라서 $e^0$의 계수는 $2$이다. 이는 차원 합 $6\cdot 1+1\cdot 2=8$로도 맞아떨어진다 (영이 아닌 여섯 root weight가 각 중복도 $1$, weight $0$이 중복도 $2$).
:::

$\sl_3$의 adjoint representation은 weight $0$의 중복도가 $1$을 넘는 첫 예로, character 공식이 단순한 weight 나열을 넘어 중복도까지 정확히 산출함을 보여준다. 일반적으로 $\mathfrak{g}$의 rank가 커질수록 weight 중복도는 Kostant partition function이 정하는 복잡한 양이 되며, Weyl character formula의 분자를 분모로 나누는 형식 계산이 이 모든 중복도를 한꺼번에 결정한다. 차원 공식은 그 가운데 전체 차원이라는 한 정보만을 root 데이터에서 곧바로 읽어내는 specialization이다.

---

**참고문헌**

**[Hum]** J. E. Humphreys, *Introduction to Lie algebras and representation theory*, Graduate Texts in Mathematics, Springer, 1972.  
**[FH]** W. Fulton and J. Harris, *Representation theory: a first course*, Graduate Texts in Mathematics, Springer, 1991.  
**[Kna]** A. W. Knapp, *Lie groups beyond an introduction*, 2nd ed., Progress in Mathematics, Birkhäuser, 2002.
