---
title: "Ray class group"
description: "Number field의 modulus와 ray class group을 정의하고, class group과 unit group을 연결하는 exact sequence로부터 유한성과 order의 공식을 증명한다. Q의 경우 이를 Z/mZ의 unit group과 비교하고, real quadratic field에서 fundamental unit의 부호가 narrow class group을 결정하는 방식을 살펴본다."
excerpt: "Modulus, ray class group의 유한성과 order, narrow class group"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/ray_class_groups
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 12

published: false
---

$\mathbb{Q}(\zeta_n)/\mathbb{Q}$의 Artin symbol은 $n$과 서로소인 양의 정수 $a$에 대하여 $(a)$를 $\sigma_a$로 보낸다. ([§분해군과 Frobenius, ⁋명제 12](/ko/math/algebraic_number_theory/frobenius_elements#prop12){: data-lid="zq1ka" }) 따라서 그 kernel은 $a\equiv 1\pmod{n}$인 양의 유리수 $a$로 생성되는 fractional ideal들로 이루어지고, $n$과 서로소인 fractional ideal들의 group을 이 kernel로 나눈 것이 $(\mathbb{Z}/n\mathbb{Z})^\times$이다. 여기에는 modulo $n$에 대한 합동식과 부호라는 두 종류의 조건이 함께 나타난다. 이번 글에서는 임의의 number field에서 이러한 조건을 하나의 대상으로 다루고, 그에 따른 class group을 정의하여 그 order를 계산한다. 

## Modulus

::: 정의 1
Number field $\mathbb{K}$의 *modulus* $\mathfrak{m}$은 $\mathcal{O}_\mathbb{K}$의 nonzero ideal $\mathfrak{m}_0$과 $\mathbb{K}$의 real place들의 집합 $\mathfrak{m}_\infty$의 순서쌍이다. 
:::

$\mathfrak{m}_\infty=\{v_1,\ldots, v_k\}$일 때 이를 형식적인 곱 $\mathfrak{m}=\mathfrak{m}_0v_1\cdots v_k$로 적는다. $\mathfrak{m}_0=\mathcal{O}_\mathbb{K}$이면 $\mathfrak{m}_0$을 생략하고, $\mathfrak{m}_\infty$ 또한 공집합이면 $\mathfrak{m}=1$로 적는다. $\mathbb{K}=\mathbb{Q}$인 경우 유일한 real place는 $\infty$로 적는다. 두 modulus $\mathfrak{n},\mathfrak{m}$에 대하여 $\mathfrak{n}_0$이 $\mathfrak{m}_0$을 나누고 $\mathfrak{n}_\infty\subseteq \mathfrak{m}_\infty$일 때 $\mathfrak{n}\mid \mathfrak{m}$으로 적는다. Complex place는 modulus에 포함시키지 않는데, 이는 $\mathbb{C}^\times$에서 부호에 해당하는 조건이 존재하지 않기 때문이다. 

$\mathfrak{m}$이 주어졌을 때 $\mathbb{K}^\times$의 두 subgroup을 다음과 같이 정의하자. 

$$\begin{aligned}
\mathbb{K}^\mathfrak{m}&=\{\alpha\in \mathbb{K}^\times\mid\text{$v_\mathfrak{p}(\alpha)=0$ for all $\mathfrak{p}\mid \mathfrak{m}_0$}\},\\
\mathbb{K}^{\mathfrak{m},1}&=\{\alpha\in \mathbb{K}^\mathfrak{m}\mid\text{$v_\mathfrak{p}(\alpha-1)\geq v_\mathfrak{p}(\mathfrak{m}_0)$ for all $\mathfrak{p}\mid \mathfrak{m}_0$, and $\sigma_v(\alpha)>0$ for all $v\in \mathfrak{m}_\infty$}\}
\end{aligned}$$

여기서 $\sigma_v$는 $v$를 정의하는 real embedding이고, $v_\mathfrak{p}(0)=\infty$로 둔다. $m=v_\mathfrak{p}(\mathfrak{m}_0)$이라 하면 $\mathfrak{p}$에 대한 둘째 식의 조건은 $\alpha\in U_\mathfrak{p}^{(m)}$이라는 것이므로 $\mathbb{K}^{\mathfrak{m},1}$은 실제로 subgroup이다. $\alpha\in \mathbb{K}^{\mathfrak{m},1}$인 것을 $\alpha$가 $\mathfrak{m}$을 법으로 $1$과 합동이라는 것으로 생각할 수 있다. 

::: 명제 2
$\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여, 다음의 isomorphism

$$\mathbb{K}^\mathfrak{m}/\mathbb{K}^{\mathfrak{m},1}\cong(\mathcal{O}_\mathbb{K}/\mathfrak{m}_0)^\times\times\prod_{v\in \mathfrak{m}_\infty}\{\pm 1\}$$

이 존재한다. 또, $\varphi(\mathfrak{m}_0)=\lvert(\mathcal{O}_\mathbb{K}/\mathfrak{m}_0)^\times\rvert$라 하면 

$$\varphi(\mathfrak{m}_0)=\mathfrak{N}(\mathfrak{m}_0)\prod_{\mathfrak{p}\mid \mathfrak{m}_0}\left(1-\frac{1}{\mathfrak{N}(\mathfrak{p})}\right)$$

이다. 
:::
::: 증명
$\mathfrak{p}\mid \mathfrak{m}_0$에 대하여 $m_\mathfrak{p}=v_\mathfrak{p}(\mathfrak{m}_0)$이라 하고, 다음의 homomorphism

$$\mathbb{K}^\mathfrak{m}\rightarrow\prod_{\mathfrak{p}\mid \mathfrak{m}_0}\mathcal{O}_\mathfrak{p}^\times/U_\mathfrak{p}^{(m_\mathfrak{p})}\times\prod_{v\in \mathfrak{m}_\infty}\{\pm 1\},\qquad \alpha\mapsto\bigl((\alpha)_\mathfrak{p},(\sgn(\sigma_v(\alpha)))_v\bigr)$$

을 생각하자. 그 kernel은 정의에 의하여 $\mathbb{K}^{\mathfrak{m},1}$이다. 또, $\mathbb{K}$는 $\mathbb{K}_\mathfrak{p}$에서 dense이고 $U_\mathfrak{p}^{(m_\mathfrak{p})}$의 coset들은 열린집합이므로, [§Valuation과 완비화, ⁋정리 4](/ko/math/algebraic_number_theory/valuations_and_completions#thm4){: data-lid="tcq3x" }에 의하여 이 homomorphism은 전사이다. 한편 [§Valuation과 완비화, ⁋정의 10](/ko/math/algebraic_number_theory/valuations_and_completions#def10){: data-lid="nur81" } 이후의 식 (1)에 의하여 $\mathcal{O}_\mathbb{K}/\mathfrak{p}^{m_\mathfrak{p}}\cong \mathcal{O}_\mathfrak{p}/\mathfrak{p}^{m_\mathfrak{p}}\mathcal{O}_\mathfrak{p}$이고, $\mathcal{O}_\mathfrak{p}$는 local ring이므로 $\mathcal{O}_\mathfrak{p}^\times/U_\mathfrak{p}^{(m_\mathfrak{p})}\cong(\mathcal{O}_\mathbb{K}/\mathfrak{p}^{m_\mathfrak{p}})^\times$이다. 이제 [\[환론\] §중국인의 나머지정리, ⁋명제 6](/ko/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="apeqh" }에 의하여 첫째 주장을 얻는다. 

[§Valuation과 완비화, ⁋명제 11](/ko/math/algebraic_number_theory/valuations_and_completions#prop11){: data-lid="m8s2m" }에 의하여 $m\geq 1$에 대한 $\mathcal{O}_\mathfrak{p}^\times/U_\mathfrak{p}^{(m)}$의 order는 $(\mathfrak{N}(\mathfrak{p})-1)\mathfrak{N}(\mathfrak{p})^{m-1}$이므로 둘째 주장이 성립한다. 
:::

## Ray class group의 정의와 유한성

$\mathfrak{m}_0$을 나누는 prime ideal들의 집합을 $S$라 하고, [§분해군과 Frobenius, ⁋정의 10](/ko/math/algebraic_number_theory/frobenius_elements#def10){: data-lid="p4xmr" }의 $\mathcal{I}_\mathbb{K}^S$를 $\mathcal{I}_\mathbb{K}^\mathfrak{m}$으로 적자. 즉 이는 $\mathfrak{m}_0$과 서로소인 fractional ideal들의 group이다. $\alpha\in \mathbb{K}^\times$에 대하여 $\alpha \mathcal{O}_\mathbb{K}\in \mathcal{I}_\mathbb{K}^\mathfrak{m}$인 것과 $\alpha\in \mathbb{K}^\mathfrak{m}$인 것이 동치이다. 

::: 정의 3
$\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여 $\mathcal{P}_\mathbb{K}^\mathfrak{m}=\{\alpha \mathcal{O}_\mathbb{K}\mid \alpha\in \mathbb{K}^{\mathfrak{m},1}\}$이라 하고, 다음의 quotient group

$$\Cl_\mathfrak{m}(\mathbb{K})=\mathcal{I}_\mathbb{K}^\mathfrak{m}/\mathcal{P}_\mathbb{K}^\mathfrak{m}$$

을 $\mathfrak{m}$에 대한 $\mathbb{K}$의 *ray class group*이라 부른다. 그 order를 $h_\mathfrak{m}$으로 적는다. 
:::

$\mathfrak{m}=1$이라면 $\Cl_\mathfrak{m}(\mathbb{K})=\Cl(\mathbb{K})$이다. $\mathfrak{n}\mid \mathfrak{m}$이라면 $\mathcal{I}_\mathbb{K}^\mathfrak{m}\subseteq \mathcal{I}_\mathbb{K}^\mathfrak{n}$이고 $\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq \mathcal{P}_\mathbb{K}^\mathfrak{n}$이므로 homomorphism $\Cl_\mathfrak{m}(\mathbb{K})\rightarrow\Cl_\mathfrak{n}(\mathbb{K})$가 정의된다. $\Cl_\mathfrak{m}(\mathbb{K})$는 $\mathfrak{m}_0$과 서로소인 ideal만을 다루지만 이로 인해 잃는 것은 없다. 

::: 명제 4
$\mathfrak{n}\mid \mathfrak{m}$이라면 $\Cl_\mathfrak{m}(\mathbb{K})\rightarrow\Cl_\mathfrak{n}(\mathbb{K})$는 전사이다. 특히 $\Cl(\mathbb{K})$의 임의의 원소는 $\mathfrak{m}_0$과 서로소인 fractional ideal을 포함한다. 
:::
::: 증명
$\mathfrak{a}\in \mathcal{I}_\mathbb{K}^\mathfrak{n}$이라 하자. [§Valuation과 완비화, ⁋정리 4](/ko/math/algebraic_number_theory/valuations_and_completions#thm4){: data-lid="l0gjh" }에 의하여 다음의 세 조건

1. $\mathfrak{n}_0$을 나누지 않는 $\mathfrak{p}\mid \mathfrak{m}_0$에 대하여 $v_\mathfrak{p}(\alpha)=v_\mathfrak{p}(\mathfrak{a})$이다. 
2. $\mathfrak{p}\mid \mathfrak{n}_0$에 대하여 $v_\mathfrak{p}(\alpha-1)\geq v_\mathfrak{p}(\mathfrak{n}_0)$이다. 
3. $v\in \mathfrak{n}_\infty$에 대하여 $\sigma_v(\alpha)>0$이다. 

을 만족하는 $\alpha\in \mathbb{K}^\times$가 존재한다. 첫째 조건은 $v_\mathfrak{p}(\alpha_\mathfrak{p})=v_\mathfrak{p}(\mathfrak{a})$인 $\alpha_\mathfrak{p}\in \mathbb{K}$에 충분히 가까운 $\alpha$를 택하면 만족되기 때문이다. 둘째와 셋째 조건에 의하여 $\alpha\in \mathbb{K}^{\mathfrak{n},1}$이고, 따라서 $\alpha^{-1}\mathfrak{a}$는 $\mathfrak{a}$와 같은 class에 속한다. $\mathfrak{p}\mid \mathfrak{n}_0$이면 $v_\mathfrak{p}(\alpha^{-1}\mathfrak{a})=v_\mathfrak{p}(\mathfrak{a})=0$이므로, 첫째 조건과 함께 $\alpha^{-1}\mathfrak{a}\in \mathcal{I}_\mathbb{K}^\mathfrak{m}$이다. 둘째 주장은 $\mathfrak{n}=1$인 경우이다. 
:::

::: 정리 5
$\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여 $\mathcal{O}_\mathbb{K}^{\mathfrak{m},1}=\mathcal{O}_\mathbb{K}^\times\cap \mathbb{K}^{\mathfrak{m},1}$이라 하자. 그럼 다음의 exact sequence

$$1\rightarrow \mathcal{O}_\mathbb{K}^{\mathfrak{m},1}\rightarrow \mathcal{O}_\mathbb{K}^\times\rightarrow \mathbb{K}^\mathfrak{m}/\mathbb{K}^{\mathfrak{m},1}\rightarrow\Cl_\mathfrak{m}(\mathbb{K})\rightarrow\Cl(\mathbb{K})\rightarrow 1$$

이 존재한다. 따라서 $\Cl_\mathfrak{m}(\mathbb{K})$는 finite group이고, 그 order는 

$$h_\mathfrak{m}=\frac{h_\mathbb{K}\cdot 2^{\lvert \mathfrak{m}_\infty\rvert}\cdot\varphi(\mathfrak{m}_0)}{[\mathcal{O}_\mathbb{K}^\times:\mathcal{O}_\mathbb{K}^{\mathfrak{m},1}]}$$

이다. 
:::
::: 증명
$\mathcal{O}_\mathbb{K}^\times\subseteq \mathbb{K}^\mathfrak{m}$이고, $\mathcal{O}_\mathbb{K}^\times\rightarrow \mathbb{K}^\mathfrak{m}/\mathbb{K}^{\mathfrak{m},1}$의 kernel은 정의에 의하여 $\mathcal{O}_\mathbb{K}^{\mathfrak{m},1}$이다. $\mathbb{K}^\mathfrak{m}/\mathbb{K}^{\mathfrak{m},1}\rightarrow\Cl_\mathfrak{m}(\mathbb{K})$는 $\alpha$를 $\alpha \mathcal{O}_\mathbb{K}$의 class로 보내는 homomorphism이다. $\alpha\in \mathbb{K}^\mathfrak{m}$의 image가 자명한 것은 적당한 $\beta\in \mathbb{K}^{\mathfrak{m},1}$에 대하여 $\alpha \mathcal{O}_\mathbb{K}=\beta \mathcal{O}_\mathbb{K}$인 것, 즉 $\alpha\in \mathcal{O}_\mathbb{K}^\times \mathbb{K}^{\mathfrak{m},1}$인 것과 동치이다. $\Cl_\mathfrak{m}(\mathbb{K})\rightarrow\Cl(\mathbb{K})$의 kernel은 $\mathcal{I}_\mathbb{K}^\mathfrak{m}$에 속하는 principal fractional ideal들의 class로 이루어지고, 이들은 정확히 $\alpha\in \mathbb{K}^\mathfrak{m}$에 대한 $\alpha \mathcal{O}_\mathbb{K}$들이다. 마지막 homomorphism이 전사라는 것은 [명제 4](#prop4){: data-lid="d7so8" }이다. 

[명제 2](#prop2){: data-lid="lwb73" }에 의하여 $\mathbb{K}^\mathfrak{m}/\mathbb{K}^{\mathfrak{m},1}$은 order가 $2^{\lvert \mathfrak{m}_\infty\rvert}\varphi(\mathfrak{m}_0)$인 finite group이고, [§Minkowski 이론과 class number, ⁋정리 7](/ko/math/algebraic_number_theory/minkowski_theory#thm7){: data-lid="n6in5" }에 의하여 $\Cl(\mathbb{K})$ 또한 유한하다. 따라서 exact sequence로부터 나머지 주장을 얻는다. 
:::

즉 $\Cl_\mathfrak{m}(\mathbb{K})$는 $\Cl(\mathbb{K})$를 modulo $\mathfrak{m}$에 대한 합동식과 부호로 세분한 것이고, principal ideal의 generator가 unit만큼의 자유도를 가지므로 $\mathcal{O}_\mathbb{K}^\times$의 image만큼 그 크기가 줄어든다. 

::: 예시 6
$\mathbb{K}=\mathbb{Q}$라 하고 $m$을 양의 정수라 하자. $h_\mathbb{Q}=1$이므로 [정리 5](#thm5){: data-lid="3ci09" }에 의하여 $\Cl_\mathfrak{m}(\mathbb{Q})$는 $\mathbb{Q}^\mathfrak{m}/\mathbb{Q}^{\mathfrak{m},1}$을 $-1$의 image로 생성되는 subgroup으로 나눈 것이다. 

1. $\mathfrak{m}=(m)\infty$라 하면 $\mathbb{Q}^\mathfrak{m}/\mathbb{Q}^{\mathfrak{m},1}\cong(\mathbb{Z}/m\mathbb{Z})^\times\times\{\pm 1\}$이고 $-1$의 image는 $(-1,-1)$이다. 따라서 $(a,\epsilon)\mapsto \epsilon a$는 다음의 isomorphism

    $$\Cl_{(m)\infty}(\mathbb{Q})\cong(\mathbb{Z}/m\mathbb{Z})^\times$$

    을 정의한다. 이는 $m$과 서로소인 양의 정수 $a$에 대하여 $(a)$의 class를 $a$로 보낸다. 
2. $\mathfrak{m}=(m)$이라 하면 $\mathbb{Q}^\mathfrak{m}/\mathbb{Q}^{\mathfrak{m},1}\cong(\mathbb{Z}/m\mathbb{Z})^\times$이고 $\Cl_{(m)}(\mathbb{Q})\cong(\mathbb{Z}/m\mathbb{Z})^\times/\{\pm 1\}$이다. 이 경우 $(a)=(-a)$이므로 $a$와 $-a$를 구별할 수 없다. 

첫째 결과에 의하여 modulo $m$에 대한 Dirichlet character는 $\Cl_{(m)\infty}(\mathbb{Q})$에서 $\mathbb{C}^\times$로의 homomorphism과 같은 것이다. 
:::

::: 예시 7
Imaginary quadratic field에는 real place가 없으므로 $\mathfrak{m}=\mathfrak{m}_0$이고, unit group은 유한하다. 

1. $\mathbb{K}=\mathbb{Q}(i)$이고 $\mathfrak{m}=(1+i)^3$이라 하자. $\mathfrak{N}(\mathfrak{m})=8$이므로 $\varphi(\mathfrak{m})=4$이다. $1-(-1)=2$는 $(1+i)^3$으로 나누어떨어지지 않고 $1-(\pm i)$는 $(1+i)^2$으로도 나누어떨어지지 않으므로 $\mathcal{O}_\mathbb{K}^{\mathfrak{m},1}=1$이고, 따라서 $h_\mathfrak{m}=1\cdot 4/4=1$이다. 이는 $2$와 서로소인 $\mathbb{Z}[i]$의 임의의 ideal이 modulo $(1+i)^3$으로 $1$과 합동인 generator를 유일하게 갖는다는 것을 의미한다. 다음 그림에서 색칠한 점들이 modulo $(1+i)^3$으로 $1$과 합동인 원소들이고, $\alpha=3+2i$이다. 

    {% diagram Math/Algebraic_Number_Theory/Ray_Class_Groups-1.svg width="23.10em" alt="modulo (1+i)^3으로 1과 합동인 Gauss 정수" %}

2. $\mathbb{K}=\mathbb{Q}(\sqrt{-5})$이고 $\mathfrak{m}=(2)$라 하자. $2\mathcal{O}_\mathbb{K}=\mathfrak{p}_2^2$이므로 $\varphi(\mathfrak{m})=4\cdot\frac{1}{2}=2$이고, $(\mathcal{O}_\mathbb{K}/2\mathcal{O}_\mathbb{K})^\times$는 $1$과 $\sqrt{-5}$의 class로 이루어진다. $-1\equiv 1\pmod{2}$이므로 $\mathcal{O}_\mathbb{K}^{\mathfrak{m},1}=\mathcal{O}_\mathbb{K}^\times$이고 $h_\mathfrak{m}=2\cdot 2=4$이다. $\mathfrak{p}_3=(3,1+\sqrt{-5})$의 class의 order를 구하자. $2-\sqrt{-5}=3-(1+\sqrt{-5})$는 $\mathfrak{p}_3$의 원소이고 norm이 $9$이며 $3$으로 나누어떨어지지 않으므로 $\mathfrak{p}_3^2=(2-\sqrt{-5})$이다. 이 ideal의 generator는 $\pm(2-\sqrt{-5})$뿐이고 이들은 모두 modulo $2$로 $\sqrt{-5}$와 합동이므로, $\mathfrak{p}_3^2$의 class는 자명하지 않다. 따라서 $\Cl_\mathfrak{m}(\mathbb{K})$는 $\mathfrak{p}_3$의 class로 생성되는 order $4$의 cyclic group이다. 즉 [정리 5](#thm5){: data-lid="n6hsh" }에서 $\Cl_\mathfrak{m}(\mathbb{K})$는 일반적으로 $\Cl(\mathbb{K})$와 kernel의 곱으로 분해되지 않는다. 
:::

## Narrow class group

$\mathbb{K}$의 real place 전체의 집합을 $\mathfrak{m}_\infty$로 갖고 $\mathfrak{m}_0=\mathcal{O}_\mathbb{K}$인 modulus $\mathfrak{m}$에 대한 ray class group을 $\mathbb{K}$의 *narrow class group*이라 부르고 $\Cl^+(\mathbb{K})$로, 그 order를 $h_\mathbb{K}^+$로 적는다. 모든 real embedding에 의한 image가 양수인 $\alpha\in \mathbb{K}^\times$를 *totally positive*라 하면, $\Cl^+(\mathbb{K})$는 nonzero fractional ideal들의 group을 totally positive generator를 갖는 principal fractional ideal들의 subgroup으로 나눈 것이다. 

$\mathbb{K}$가 real quadratic field라 하자. $\Cl(\mathbb{K})$와 $\Cl^+(\mathbb{K})$의 차이는 $\mathbb{K}$의 fundamental unit $\varepsilon>1$의 norm에 의해 결정된다. 

::: 명제 8
Real quadratic field $\mathbb{K}=\mathbb{Q}(\sqrt{d})$와 그 fundamental unit $\varepsilon$에 대하여 다음이 성립한다. 

1. $N_{\mathbb{K}/\mathbb{Q}}(\varepsilon)=-1$이라면 $\Cl^+(\mathbb{K})\rightarrow\Cl(\mathbb{K})$는 isomorphism이다. 
2. $N_{\mathbb{K}/\mathbb{Q}}(\varepsilon)=1$이라면 $h_\mathbb{K}^+=2h_\mathbb{K}$이고, $\Cl^+(\mathbb{K})\rightarrow\Cl(\mathbb{K})$의 kernel은 $\sqrt{d}\mathcal{O}_\mathbb{K}$의 class로 생성된다. 
:::
::: 증명
$\mathbb{K}\subseteq \mathbb{R}$로 보고 $\mathbb{K}$의 항등함수가 아닌 automorphism을 $\alpha\mapsto \alpha'$으로 적으면, [명제 2](#prop2){: data-lid="jbqnr" }의 isomorphism은 $\alpha\in \mathbb{K}^\times$를 $(\sgn(\alpha),\sgn(\alpha'))$으로 보낸다. $\mathcal{O}_\mathbb{K}^\times$는 $-1$과 $\varepsilon$으로 생성되고, $-1$의 image는 $(-1,-1)$이다. $\varepsilon\varepsilon'=-1$이라면 $\varepsilon$의 image는 $(1,-1)$이므로 $\mathcal{O}_\mathbb{K}^\times\rightarrow\{\pm 1\}^2$은 전사이다. $\varepsilon\varepsilon'=1$이라면 $\varepsilon'>0$이므로 $\varepsilon$의 image는 $(1,1)$이고, $\mathcal{O}_\mathbb{K}^\times$의 image는 order $2$의 subgroup $\{(1,1),(-1,-1)\}$이다. $\sqrt{d}$의 image는 $(1,-1)$이므로 이 subgroup에 속하지 않는다. 이제 [정리 5](#thm5){: data-lid="6szyb" }의 exact sequence로부터 원하는 결과를 얻는다. 
:::

두 real place 중 하나 $v$만을 포함하는 modulus $\mathfrak{m}=v$에 대해서는 $-1$의 image가 이미 $\{\pm 1\}$을 생성하므로 항상 $\Cl_\mathfrak{m}(\mathbb{K})\cong\Cl(\mathbb{K})$이다. 

::: 예시 9
$\mathbb{Q}(\sqrt{2})$와 $\mathbb{Q}(\sqrt{3})$의 Minkowski bound는 각각 $\sqrt{8}/2$와 $\sqrt{12}/2$로 모두 $2$보다 작으므로 class number는 모두 $1$이다. Fundamental unit은 각각 $1+\sqrt{2}$와 $2+\sqrt{3}$이고 그 norm은 $-1$과 $1$이다. ([§Dirichlet 단원 정리, ⁋예시 11](/ko/math/algebraic_number_theory/unit_theorem#ex11){: data-lid="3hdab" }) 따라서 $\Cl^+(\mathbb{Q}(\sqrt{2}))$는 자명하지만 $\Cl^+(\mathbb{Q}(\sqrt{3}))\cong \mathbb{Z}/2\mathbb{Z}$이고, 그 nontrivial class는 $(\sqrt{3})$으로 대표된다. 실제로 $(\sqrt{3})$의 임의의 generator의 norm은 $-3$이므로 totally positive일 수 없다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{10})$이라 하면 $h_\mathbb{K}=2$이고 ([§Minkowski 이론과 class number, ⁋예시 10](/ko/math/algebraic_number_theory/minkowski_theory#ex10){: data-lid="6k2xk" }) $\varepsilon=3+\sqrt{10}$의 norm은 $-1$이므로 $h_\mathbb{K}^+=2$이다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{34})$라 하면 $\varepsilon=35+6\sqrt{34}$의 norm은 $1$이므로 ([§Dirichlet 단원 정리, ⁋예시 11](/ko/math/algebraic_number_theory/unit_theorem#ex11){: data-lid="mw9yk" }) $h_\mathbb{K}^+=2h_\mathbb{K}$이다. $M_\mathbb{K}=\sqrt{136}/2<5.84$이므로 $\Cl(\mathbb{K})$는 $2,3,5$ 위에 있는 prime ideal들의 class로 생성된다. $2$는 ramified이고 $N_{\mathbb{K}/\mathbb{Q}}(6+\sqrt{34})=2$이므로 $2$ 위에 있는 prime ideal은 principal이다. $34\equiv 1\pmod{3}$이고 $34\equiv 2^2\pmod{5}$이므로 $3$과 $5$는 모두 split completely하고, $N_{\mathbb{K}/\mathbb{Q}}(7+\sqrt{34})=15$이므로 $\Cl(\mathbb{K})$는 $3$ 위에 있는 prime ideal $\mathfrak{p}_3$의 class로 생성된다. $5+\sqrt{34}$는 norm이 $-9$이고 $3$으로 나누어떨어지지 않으므로, 필요하다면 $\mathfrak{p}_3$을 그 conjugate로 바꾸어 $\mathfrak{p}_3^2=(5+\sqrt{34})$라 할 수 있다. 모든 unit의 norm이 $1$이므로 $\mathfrak{p}_3^2$의 임의의 generator의 norm은 $-9$이고, 따라서 $\mathfrak{p}_3^2$은 $\Cl^+(\mathbb{K})$에서 자명하지 않다. 

만일 $\mathfrak{p}_3$이 principal이라면 $\mathfrak{p}_3=(\alpha)$에 대하여 $\mathfrak{p}_3^2=(\alpha^2)$이고 $\alpha^2$은 totally positive이므로 모순이다. 따라서 $\mathfrak{p}_3$은 principal이 아니고 $\mathfrak{p}_3^2$은 principal이므로 $h_\mathbb{K}=2$, $h_\mathbb{K}^+=4$이다. $\Cl^+(\mathbb{K})$에서 $\mathfrak{p}_3^2$의 class는 자명하지 않으므로, $\Cl^+(\mathbb{K})$는 $\mathfrak{p}_3$의 class로 생성되는 order $4$의 cyclic group이다. 
:::

Real quadratic field에서는 unit이 무한히 많으므로 $\mathfrak{m}_0\neq \mathcal{O}_\mathbb{K}$인 경우에도 $\varphi(\mathfrak{m}_0)$에 비해 $h_\mathfrak{m}$이 매우 작을 수 있다. 가령 $\mathbb{K}=\mathbb{Q}(\sqrt{2})$이고 $\mathfrak{m}=\mathfrak{p}=(3+\sqrt{2})$라 하면 $\mathfrak{N}(\mathfrak{p})=7$이고 $\sqrt{2}\equiv -3\equiv 4\pmod{\mathfrak{p}}$이므로, $\varepsilon=1+\sqrt{2}$의 $(\mathcal{O}_\mathbb{K}/\mathfrak{p})^\times\cong \mathbb{F}_7^\times$에서의 image는 $5$이다. $5$는 $\mathbb{F}_7^\times$의 generator이므로 $\varphi(\mathfrak{p})=6$이지만 $h_\mathfrak{m}=1$이다. 

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
