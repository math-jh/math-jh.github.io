---
title: "존재정리와 분류정리"
description: "Number field의 congruence subgroup과 class field를 정의하고, abelian extension의 inclusion, compositum, intersection이 congruence subgroup의 언어로 번역되는 방식을 증명한다. 존재정리를 진술한 뒤 ray class field를 정의하고, Kronecker–Weber 정리를 유도하며 Q와 quadratic field의 ray class field를 계산한다."
excerpt: "Congruence subgroup과 class field, 존재정리, ray class field, Kronecker–Weber 정리"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/existence_theorem
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 14

published: false
---

Number field $\mathbb{K}$의 abelian extension $\mathbb{L}$이 주어지면 적당한 modulus $\mathfrak{m}$에 대하여 $\Gal(\mathbb{L}/\mathbb{K})$는 $\mathcal{I}_\mathbb{K}^\mathfrak{m}$을 $\mathcal{P}_\mathbb{K}^\mathfrak{m}$을 포함하는 subgroup $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$으로 나눈 것이다. ([§Artin 상호법칙, ⁋정리 2](/ko/math/algebraic_number_theory/artin_reciprocity#thm2){: data-lid="ewb7l" }) 이 subgroup은 $\mathbb{K}$의 ideal들로만 이루어진 대상이다. 이번 글에서는 이로부터 $\mathbb{L}$을 복원할 수 있다는 것을 보이고, 거꾸로 $\mathcal{P}_\mathbb{K}^\mathfrak{m}$을 포함하는 모든 subgroup이 이러한 방식으로 얻어진다는 존재정리를 살펴본다. 그럼 $\mathbb{K}$의 abelian extension들은 모두 $\mathbb{K}$ 안의 정보로 분류된다. 

이번 글에서 $\mathbb{K}$의 algebraic closure $\overline{\mathbb{K}}$를 고정하고, abelian extension은 항상 $\overline{\mathbb{K}}$에 포함된 finite extension을 의미한다. 

## Congruence subgroup

::: 정의 1
Number field $\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여, 

$$\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq H\subseteq \mathcal{I}_\mathbb{K}^\mathfrak{m}$$

을 만족하는 subgroup $H$를 $\mathfrak{m}$에 대한 *congruence subgroup*이라 부른다. 
:::

$\mathfrak{m}$에 대한 congruence subgroup은 finite group $\Cl_\mathfrak{m}(\mathbb{K})$의 subgroup과 같은 것이므로 유한히 많고, $\mathcal{I}_\mathbb{K}^\mathfrak{m}/H$는 finite abelian group이다. $\mathbb{L}/\mathbb{K}$가 $\mathfrak{m}$에 대한 상호법칙을 만족한다면 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$은 $\mathfrak{m}$에 대한 congruence subgroup이다. 그런데 $\mathbb{L}/\mathbb{K}$는 $\mathfrak{m}\mid \mathfrak{l}$인 임의의 $\mathfrak{l}$에 대해서도 상호법칙을 만족하므로, 하나의 $\mathbb{L}$이 여러 modulus에 대한 congruence subgroup들을 정의한다. 이들 사이의 관계를 먼저 살펴보자. 

::: 명제 2
$\mathfrak{m}\mid \mathfrak{l}$이라 하자. 그럼 다음이 성립한다. 

1. $H$가 $\mathfrak{m}$에 대한 congruence subgroup이라면 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}$은 $\mathfrak{l}$에 대한 congruence subgroup이고, inclusion은 isomorphism $\mathcal{I}_\mathbb{K}^\mathfrak{l}/(H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l})\cong \mathcal{I}_\mathbb{K}^\mathfrak{m}/H$를 정의한다. 
2. 이 때 $H=(H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l})\mathcal{P}_\mathbb{K}^\mathfrak{m}$이다. 즉 $H$는 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}$에 의해 결정된다. 
3. $\mathfrak{l}$에 대한 congruence subgroup $H'$이 첫째 결과의 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}$의 꼴인 것은 $\mathcal{P}_\mathbb{K}^\mathfrak{m}\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}\subseteq H'$인 것과 동치이다. 
:::
::: 증명
[§Ray class group, ⁋명제 4](/ko/math/algebraic_number_theory/ray_class_groups#prop4){: data-lid="xkr95" }에 의하여 $\mathcal{I}_\mathbb{K}^\mathfrak{l}\rightarrow\Cl_\mathfrak{m}(\mathbb{K})$는 전사, 즉 $\mathcal{I}_\mathbb{K}^\mathfrak{m}=\mathcal{I}_\mathbb{K}^\mathfrak{l}\mathcal{P}_\mathbb{K}^\mathfrak{m}$이다. 

1. $\mathcal{P}_\mathbb{K}^\mathfrak{l}\subseteq \mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq H$이므로 첫째 주장은 자명하다. $\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq H$이므로 $\mathcal{I}_\mathbb{K}^\mathfrak{l}\rightarrow \mathcal{I}_\mathbb{K}^\mathfrak{m}/H$는 전사이고 그 kernel은 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}$이다. 
2. $\mathfrak{a}\in H$를 $\mathfrak{a}=\mathfrak{b}\mathfrak{c}$, $\mathfrak{b}\in \mathcal{I}_\mathbb{K}^\mathfrak{l}$, $\mathfrak{c}\in \mathcal{P}_\mathbb{K}^\mathfrak{m}$으로 쓰면 $\mathfrak{b}=\mathfrak{a}\mathfrak{c}^{-1}\in H$이다. 
3. $\mathcal{P}_\mathbb{K}^\mathfrak{m}\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}\subseteq H'$이라 하고 $H=H'\mathcal{P}_\mathbb{K}^\mathfrak{m}$이라 하자. $H'\subseteq \mathcal{I}_\mathbb{K}^\mathfrak{l}$이므로 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}=H'(\mathcal{P}_\mathbb{K}^\mathfrak{m}\cap \mathcal{I}_\mathbb{K}^\mathfrak{l})=H'$이다. 역은 자명하다. 
:::

$\mathfrak{m}$과 $\mathfrak{n}$의 *최소공배수* $\lcm(\mathfrak{m},\mathfrak{n})$은 finite part가 $\mathfrak{m}_0$과 $\mathfrak{n}_0$의 최소공배수이고 real place들의 집합이 $\mathfrak{m}_\infty\cup \mathfrak{n}_\infty$인 modulus이다. 

::: 정의 3
$H$와 $H'$이 각각 $\mathfrak{m}$과 $\mathfrak{m}'$에 대한 congruence subgroup이라 하자. $\mathfrak{m}$과 $\mathfrak{m}'$이 모두 나누는 modulus $\mathfrak{l}$이 존재하여 $H\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}=H'\cap \mathcal{I}_\mathbb{K}^\mathfrak{l}$일 때, $H$와 $H'$이 *equivalent*라 한다. 
:::

이 조건은 $\mathfrak{l}$의 선택에 의존하지 않는다. $\mathfrak{l}'$ 또한 $\mathfrak{m}$과 $\mathfrak{m}'$이 모두 나누는 modulus라 하고 $\mathfrak{l}''=\lcm(\mathfrak{l},\mathfrak{l}')$이라 하면, $H\cap \mathcal{I}_\mathbb{K}^{\mathfrak{l}'}$과 $H'\cap \mathcal{I}_\mathbb{K}^{\mathfrak{l}'}$은 $\mathcal{I}_\mathbb{K}^{\mathfrak{l}''}$과의 교집합이 같으므로 [명제 2](#prop2){: data-lid="79kp5" }의 둘째 결과에 의하여 같기 때문이다. 따라서 이는 동치관계이다. 또, 같은 modulus에 대한 두 congruence subgroup이 equivalent이면 이들은 같다. 

서로 다른 modulus에 대한 equivalent인 congruence subgroup의 예는 $\mathbb{K}=\mathbb{Q}$에서도 쉽게 찾을 수 있다. $\Cl_{(3)}(\mathbb{Q})\cong(\mathbb{Z}/3\mathbb{Z})^\times/\{\pm 1\}$은 자명하므로 $\mathcal{P}_\mathbb{Q}^{(3)}=\mathcal{I}_\mathbb{Q}^{(3)}$이고, 이는 $\mathfrak{m}=1$에 대한 congruence subgroup $\mathcal{I}_\mathbb{Q}^1$과 equivalent이다. 

## Class field

$\mathbb{L}/\mathbb{K}$가 $\mathfrak{m}$과 $\mathfrak{m}'$에 대한 상호법칙을 모두 만족한다면, $\mathfrak{l}=\lcm(\mathfrak{m},\mathfrak{m}')$에 대하여 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$과 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}'}$의 $\mathcal{I}_\mathbb{K}^\mathfrak{l}$과의 교집합은 모두 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{l}}$이다. 따라서 $\mathbb{L}$은 congruence subgroup의 equivalence class 하나를 정의한다. 

::: 정의 4
$\mathfrak{m}$에 대한 congruence subgroup $H$에 대하여, $\mathbb{K}$의 abelian extension $\mathbb{L}$이 $\mathfrak{m}$에 대한 상호법칙을 만족하고 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}=H$일 때 $\mathbb{L}$을 $H$의 *class field<sub>유체</sub>*라 부른다. 
:::

$\mathbb{L}$이 $H$의 class field라면 $\Gal(\mathbb{L}/\mathbb{K})\cong \mathcal{I}_\mathbb{K}^\mathfrak{m}/H$이고, $\mathfrak{m}_0$을 나누지 않는 prime ideal $\mathfrak{p}$가 $\mathbb{L}$에서 split completely하는 것은 $\mathfrak{p}\in H$인 것과 동치이다. ([§Artin 상호법칙, ⁋따름정리 3](/ko/math/algebraic_number_theory/artin_reciprocity#cor3){: data-lid="p0sgt" }) $\mathbb{L}$이 클수록 여기에서 split completely하는 prime ideal은 적으므로, $H$와 $\mathbb{L}$ 사이의 대응은 inclusion의 방향을 뒤집는다. 

::: 정리 5
$\mathbb{K}$의 abelian extension $\mathbb{L}_1,\mathbb{L}_2$가 모두 $\mathfrak{m}$에 대한 상호법칙을 만족한다 하고 $H_i=\ker\psi_{\mathbb{L}_i/\mathbb{K},\mathfrak{m}}$이라 하자. 그럼 다음이 성립한다. 

1. $\mathbb{L}_1\mathbb{L}_2$는 $H_1\cap H_2$의 class field이다. 
2. $\mathbb{L}_1\subseteq \mathbb{L}_2$인 것과 $H_1\supseteq H_2$인 것이 동치이다. 특히 $H_1=H_2$라면 $\mathbb{L}_1=\mathbb{L}_2$이다. 
3. $\mathbb{L}_1\cap \mathbb{L}_2$는 $H_1H_2$의 class field이다. 
4. $H\supseteq H_1$인 임의의 congruence subgroup $H$는 class field를 갖고, 이는 $\psi_{\mathbb{L}_1/\mathbb{K},\mathfrak{m}}(H)$의 fixed field이다. 
:::
::: 증명
$\psi_i=\psi_{\mathbb{L}_i/\mathbb{K},\mathfrak{m}}$이라 하자. 임의의 subextension으로의 restriction은 Artin symbol을 보존한다. ([§분해군과 Frobenius, ⁋명제 11](/ko/math/algebraic_number_theory/frobenius_elements#prop11){: data-lid="hsbjv" })

1. $\mathbb{L}=\mathbb{L}_1\mathbb{L}_2$라 하면 restriction은 injective homomorphism $\Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{L}_1/\mathbb{K})\times\Gal(\mathbb{L}_2/\mathbb{K})$를 정의하므로 $\mathbb{L}/\mathbb{K}$는 abelian extension이다. $\mathbb{L}$에서 ramified인 prime ideal은 $\mathbb{L}_1$이나 $\mathbb{L}_2$에서 ramified이므로 ([§국소체의 확대, ⁋따름정리 9](/ko/math/algebraic_number_theory/extensions_of_local_fields#cor9){: data-lid="7kj7w" }) $\mathfrak{m}_0$을 나누고, $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(\mathfrak{a})=1$인 것은 $\psi_1(\mathfrak{a})=1$이고 $\psi_2(\mathfrak{a})=1$인 것과 동치이다. 즉 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}=H_1\cap H_2\supseteq \mathcal{P}_\mathbb{K}^\mathfrak{m}$이다. 
2. $\mathbb{L}_1\subseteq \mathbb{L}_2$라면 $\psi_1$은 $\psi_2$와 restriction의 합성이므로 $H_2\subseteq H_1$이다. 거꾸로 $H_2\subseteq H_1$이라 하자. 첫째 결과에 의하여 $\mathbb{L}_1\mathbb{L}_2$는 $H_1\cap H_2=H_2$의 class field이므로 

    $$[\mathbb{L}_1\mathbb{L}_2:\mathbb{K}]=[\mathcal{I}_\mathbb{K}^\mathfrak{m}:H_2]=[\mathbb{L}_2:\mathbb{K}]$$

    이고, 따라서 $\mathbb{L}_1\subseteq \mathbb{L}_2$이다. 
3. $\mathbb{L}=\mathbb{L}_1\mathbb{L}_2$라 하면 $\Gal(\mathbb{L}/\mathbb{L}_i)$는 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(H_i)$이다. $\mathbb{L}_1\cap \mathbb{L}_2$는 두 subgroup $\Gal(\mathbb{L}/\mathbb{L}_1)$과 $\Gal(\mathbb{L}/\mathbb{L}_2)$가 생성하는 group $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(H_1H_2)$의 fixed field이므로, $\mathbb{L}_1\cap \mathbb{L}_2$로의 restriction이 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(\mathfrak{a})$를 $1$로 보내는 것은 $\mathfrak{a}\in H_1H_2(H_1\cap H_2)=H_1H_2$인 것과 동치이다. $\mathbb{L}_1\cap \mathbb{L}_2$에서 ramified인 prime ideal은 $\mathbb{L}_1$에서도 ramified이므로 $\mathfrak{m}_0$을 나눈다. 
4. $\mathbb{E}$를 주어진 fixed field라 하면 셋째 결과의 증명과 같은 이유로 $\ker\psi_{\mathbb{E}/\mathbb{K},\mathfrak{m}}=HH_1=H$이다. 
:::

임의의 두 abelian extension은 공통의 modulus $\mathfrak{m}$에 대한 상호법칙을 만족한다. 각각이 상호법칙을 만족하는 modulus들의 최소공배수를 택하면 되기 때문이다. 따라서 [정리 5](#thm5){: data-lid="qu1bt" }는 임의의 두 abelian extension을 비교하는 데에 사용할 수 있다. 

::: 예시 6
$\mathbb{K}=\mathbb{Q}$이고 $\mathfrak{m}=(12)\infty$라 하자. $\mathbb{Q}(\zeta_{12})$는 $\mathcal{P}_\mathbb{Q}^\mathfrak{m}$의 class field이고 ([§Artin 상호법칙, ⁋예시 4](/ko/math/algebraic_number_theory/artin_reciprocity#ex4){: data-lid="u09x1" }), $\Cl_\mathfrak{m}(\mathbb{Q})\cong(\mathbb{Z}/12\mathbb{Z})^\times=\{1,5,7,11\}$의 order $2$인 세 subgroup은 [정리 5](#thm5){: data-lid="5u7pw" }의 넷째 결과에 의하여 $\mathbb{Q}(\zeta_{12})=\mathbb{Q}(i,\sqrt{3})$의 세 quadratic subfield에 대응된다. $2^2\equiv -1\pmod{5}$, $2^2\equiv -3\pmod{7}$, $5^2\equiv 3\pmod{11}$이므로 $5$는 $\mathbb{Q}(i)$에서, $7$은 $\mathbb{Q}(\sqrt{-3})$에서, $11$은 $\mathbb{Q}(\sqrt{3})$에서 split completely한다. 따라서 대응은 

$$\{1,5\}\leftrightarrow \mathbb{Q}(i),\qquad \{1,7\}\leftrightarrow \mathbb{Q}(\sqrt{-3}),\qquad \{1,11\}\leftrightarrow \mathbb{Q}(\sqrt{3})$$

이다. 임의의 두 subgroup의 교집합은 자명하고 곱은 전체이므로, 이는 임의의 두 quadratic subfield의 compositum이 $\mathbb{Q}(\zeta_{12})$이고 intersection이 $\mathbb{Q}$라는 것과 일치한다. 

{% diagram Math/Algebraic_Number_Theory/Existence_Theorem-1.svg width="34.84em" alt="modulo 12에 대한 congruence subgroup과 class field의 대응" %}

$\mathfrak{m}$ 대신 $(12)$를 사용하면 $-1$로 대표되는 원소 $11$이 모든 congruence subgroup에 포함되어야 하므로, $\mathbb{Q}$와 $\mathbb{Q}(\sqrt{3})$만이 $(12)$에 대한 상호법칙을 만족한다. 
:::

## 존재정리와 분류정리

[정리 5](#thm5){: data-lid="otc5o" }에 의하여 하나의 modulus $\mathfrak{m}$에 대한 상호법칙을 만족하는 abelian extension은 유한히 많고, 이들은 congruence subgroup에 의해 구별된다. 남은 것은 모든 congruence subgroup이 class field를 갖는지의 여부이고, 다음 정리가 이를 보장한다. 

::: 정리 7 (존재정리)
Number field $\mathbb{K}$의 임의의 modulus $\mathfrak{m}$과 $\mathfrak{m}$에 대한 임의의 congruence subgroup $H$에 대하여, $H$의 class field $\mathbb{L}$이 유일하게 존재한다. 또, $\mathbb{L}$에서 ramified인 $\mathbb{K}$의 real place는 모두 $\mathfrak{m}_\infty$에 속한다. 
:::

유일성은 [정리 5](#thm5){: data-lid="mtrt2" }의 둘째 결과이고, class field의 존재와 real place에 대한 주장은 증명하지 않고 사용한다. $\mathcal{P}_\mathbb{K}^\mathfrak{m}$의 class field가 존재한다면 [정리 5](#thm5){: data-lid="dae3x" }의 넷째 결과에 의하여 나머지 $H$의 class field는 그 subextension으로 얻어지므로, 정리의 핵심은 $H=\mathcal{P}_\mathbb{K}^\mathfrak{m}$인 경우이다. 

이 결과를 modulus의 선택과 무관하게 적으면 다음과 같다. 

::: 정리 8 (분류정리)
$\mathbb{K}$의 abelian extension $\mathbb{L}$을 $\mathbb{L}$이 정의하는 congruence subgroup의 equivalence class로 보내는 것은, $\mathbb{K}$의 abelian extension들과 congruence subgroup의 equivalence class들 사이의 일대일대응이다. 또, $\mathbb{L}$이 $H$의 class field이고 $\mathfrak{m}'$에 대한 congruence subgroup $H'$이 $H$와 equivalent라면 $\mathbb{L}$은 $H'$의 class field이기도 하다. 
:::
::: 증명
[§Artin 상호법칙, ⁋정리 2](/ko/math/algebraic_number_theory/artin_reciprocity#thm2){: data-lid="kfpla" }에 의하여 임의의 abelian extension은 어떤 modulus에 대한 상호법칙을 만족하므로, 주어진 대응은 잘 정의된다. $\mathbb{L}_1$과 $\mathbb{L}_2$가 같은 equivalence class를 정의한다면, 두 extension이 모두 상호법칙을 만족하는 modulus $\mathfrak{l}$에 대하여 $\ker\psi_{\mathbb{L}_1/\mathbb{K},\mathfrak{l}}$과 $\ker\psi_{\mathbb{L}_2/\mathbb{K},\mathfrak{l}}$은 equivalent이므로 같고, [정리 5](#thm5){: data-lid="1wqb1" }에 의하여 $\mathbb{L}_1=\mathbb{L}_2$이다. 주어진 대응이 전사라는 것은 [정리 7](#thm7){: data-lid="z3p2p" }이다. 

이제 $\mathbb{L}$이 $H$의 class field이고 $H'$이 $H$와 equivalent라 하자. [정리 7](#thm7){: data-lid="jvcok" }에 의하여 $H'$의 class field $\mathbb{L}'$이 존재하고, 이는 $\mathbb{L}$과 같은 equivalence class를 정의하므로 $\mathbb{L}=\mathbb{L}'$이다. 
:::

둘째 주장은 정의로부터 자명한 것이 아니다. $\mathbb{L}$에서 ramified인 prime ideal이 $\mathfrak{m}$을 나눈다는 것은 $\mathbb{L}$이 $\mathfrak{m}$에 대한 상호법칙을 만족한다는 것에 포함되어 있지만, 이들이 $\mathfrak{m}'$ 또한 나눈다는 것은 존재정리의 결과이기 때문이다. 

## Ray class field

::: 정의 9
$\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여, $\mathcal{P}_\mathbb{K}^\mathfrak{m}$의 class field를 $\mathfrak{m}$에 대한 $\mathbb{K}$의 *ray class field*라 부르고 $\mathbb{K}(\mathfrak{m})$으로 적는다. 
:::

즉 Artin map은 isomorphism $\Cl_\mathfrak{m}(\mathbb{K})\cong\Gal(\mathbb{K}(\mathfrak{m})/\mathbb{K})$를 정의하고, 특히 $[\mathbb{K}(\mathfrak{m}):\mathbb{K}]=h_\mathfrak{m}$이다. 

::: 명제 10
$\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여 다음이 성립한다. 

1. $\mathbb{K}$의 abelian extension $\mathbb{L}$이 $\mathfrak{m}$에 대한 상호법칙을 만족하는 것과 $\mathbb{L}\subseteq \mathbb{K}(\mathfrak{m})$인 것이 동치이다. 특히 $\mathfrak{n}\mid \mathfrak{m}$이라면 $\mathbb{K}(\mathfrak{n})\subseteq \mathbb{K}(\mathfrak{m})$이다. 
2. $\mathfrak{m}_0$을 나누지 않는 prime ideal $\mathfrak{p}$가 $\mathbb{K}(\mathfrak{m})$에서 split completely하는 것은, $\mathfrak{p}$가 $\mathbb{K}^{\mathfrak{m},1}$의 원소로 생성되는 것과 동치이다. 
:::
::: 증명
$\mathbb{L}$이 $\mathfrak{m}$에 대한 상호법칙을 만족한다면 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}\supseteq \mathcal{P}_\mathbb{K}^\mathfrak{m}$이므로 [정리 5](#thm5){: data-lid="oxbme" }에 의하여 $\mathbb{L}\subseteq \mathbb{K}(\mathfrak{m})$이다. 거꾸로 $\mathbb{L}\subseteq \mathbb{K}(\mathfrak{m})$이라면 $\mathbb{L}$에서 ramified인 prime ideal은 $\mathbb{K}(\mathfrak{m})$에서도 ramified이므로 $\mathfrak{m}_0$을 나누고, $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}\supseteq\ker\psi_{\mathbb{K}(\mathfrak{m})/\mathbb{K},\mathfrak{m}}=\mathcal{P}_\mathbb{K}^\mathfrak{m}$이다. $\mathfrak{n}\mid \mathfrak{m}$이라면 $\mathbb{K}(\mathfrak{n})$은 $\mathfrak{n}$에 대한, 따라서 $\mathfrak{m}$에 대한 상호법칙을 만족하므로 나머지 주장을 얻는다. 둘째 결과는 [§Artin 상호법칙, ⁋따름정리 3](/ko/math/algebraic_number_theory/artin_reciprocity#cor3){: data-lid="u104a" }이다. 
:::

임의의 abelian extension은 어떤 modulus에 대한 상호법칙을 만족하므로, $\mathbb{K}$의 모든 abelian extension은 적당한 ray class field에 포함된다. $\mathbb{K}=\mathbb{Q}$인 경우 ray class field는 존재정리를 사용하지 않고도 구할 수 있다. 

::: 예시 11
양의 정수 $m$에 대하여 $\mathbb{Q}(\zeta_m)$에서 ramified인 prime은 모두 $m$을 나누고, $m$과 서로소인 양의 정수 $a$에 대하여 $(a)$의 Artin symbol은 $\sigma_a$이다. ([§분해군과 Frobenius, ⁋명제 12](/ko/math/algebraic_number_theory/frobenius_elements#prop12){: data-lid="y68by" }) $\Cl_{(m)\infty}(\mathbb{Q})\cong(\mathbb{Z}/m\mathbb{Z})^\times$는 $(a)$를 $a$로 보내므로 ([§Ray class group, ⁋예시 6](/ko/math/algebraic_number_theory/ray_class_groups#ex6){: data-lid="tiuvn" }), $\psi_{\mathbb{Q}(\zeta_m)/\mathbb{Q},(m)\infty}$의 kernel은 $\mathcal{P}_\mathbb{Q}^{(m)\infty}$이다. 즉 $\mathbb{Q}((m)\infty)=\mathbb{Q}(\zeta_m)$이다. 

$\mathcal{P}_\mathbb{Q}^{(m)}$은 $a\equiv\pm 1\pmod{m}$인 양의 유리수 $a$로 생성되는 ideal들로 이루어지고, 이는 $\mathcal{P}_\mathbb{Q}^{(m)\infty}$을 포함한다. 따라서 [정리 5](#thm5){: data-lid="stdz7" }의 넷째 결과에 의하여 $\mathbb{Q}((m))$은 $\{1,\sigma_{-1}\}$의 fixed field이고, 이는 $\mathbb{Q}(\zeta_m+\zeta_m^{-1})$이다. $m\geq 3$일 때 $\mathbb{Q}(\zeta_m)$은 $\mathbb{Q}(\zeta_m+\zeta_m^{-1})$에 $\x^2-(\zeta_m+\zeta_m^{-1})\x+1$의 해를 추가한 것이므로 degree가 많아야 $2$이고, $\sigma_{-1}$은 $\zeta_m+\zeta_m^{-1}$을 고정하기 때문이다. 
:::

[정리 5](#thm5){: data-lid="2wbdn" }와 [예시 11](#ex11){: data-lid="1gkrh" }의 계산으로부터 곧바로 다음을 얻는다. 

::: 따름정리 12 (Kronecker–Weber)
$\mathbb{Q}$의 임의의 abelian extension $\mathbb{L}$은 적당한 $m$에 대하여 $\mathbb{Q}(\zeta_m)$에 포함된다. 
:::
::: 증명
[§Artin 상호법칙, ⁋정리 2](/ko/math/algebraic_number_theory/artin_reciprocity#thm2){: data-lid="rgo2i" }에 의하여 $\mathbb{L}/\mathbb{Q}$는 어떤 modulus에 대한 상호법칙을 만족하고, 필요하다면 $\infty$를 추가하여 이를 $(m)\infty$의 꼴이라 할 수 있다. 그럼 $\ker\psi_{\mathbb{L}/\mathbb{Q},(m)\infty}\supseteq \mathcal{P}_\mathbb{Q}^{(m)\infty}=\ker\psi_{\mathbb{Q}(\zeta_m)/\mathbb{Q},(m)\infty}$이므로 [정리 5](#thm5){: data-lid="fwbll" }에 의하여 $\mathbb{L}\subseteq \mathbb{Q}(\zeta_m)$이다. 
:::

이 증명은 존재정리를 사용하지 않는다. $\mathbb{Q}$의 경우 $\zeta_m$이 이미 class field를 만들어 주기 때문이다. 이는 [§이차체와 원분체, ⁋명제 8](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#prop8){: data-lid="xkja6" }을 모든 abelian extension으로 일반화한 것이다. 

Ray class field들의 compositum은 최소공배수에 대한 ray class field와 일치하지 않을 수 있다. 가령 $\mathbb{Q}((3))=\mathbb{Q}((4))=\mathbb{Q}$이지만 [예시 6](#ex6){: data-lid="jf70d" }에서 살펴본 것과 같이 $\mathbb{Q}((12))=\mathbb{Q}(\sqrt{3})$이다. 

일반적인 $\mathbb{K}$에서도 $\zeta_m$은 $\mathbb{K}$의 ray class field의 일부를 만든다. $\mathfrak{m}_0=m\mathcal{O}_\mathbb{K}$이고 $\mathfrak{m}_\infty$가 $\mathbb{K}$의 모든 real place들의 집합이라 하자. $\alpha\in \mathbb{K}^{\mathfrak{m},1}$이라면 $\alpha$의 conjugate들도 모두 modulo $m$으로 $1$과 합동이므로 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)\equiv 1\pmod{m}$이고, $N_{\mathbb{K}/\mathbb{Q}}(\alpha)>0$이다. 따라서 [§분해군과 Frobenius, ⁋명제 11](/ko/math/algebraic_number_theory/frobenius_elements#prop11){: data-lid="5uiwa" }의 둘째 결과에 의하여 $\mathbb{K}(\zeta_m)/\mathbb{K}$에 대한 $\alpha \mathcal{O}_\mathbb{K}$의 Artin symbol은 $1$이고, $\mathbb{K}(\zeta_m)\subseteq \mathbb{K}(\mathfrak{m})$이다. 

::: 예시 13
$\mathbb{K}=\mathbb{Q}(i)$라 하자. $\mathcal{O}_\mathbb{K}=\mathbb{Z}[i]$는 PID이고 unit은 $\pm 1,\pm i$이다. 서로 다른 두 unit의 차의 absolute norm은 $2$ 또는 $4$이므로, $\mathfrak{N}(\mathfrak{m})>4$라면 이들은 modulo $\mathfrak{m}$으로 서로 다르고 [§Ray class group, ⁋정리 5](/ko/math/algebraic_number_theory/ray_class_groups#thm5){: data-lid="txphu" }에 의하여 $h_\mathfrak{m}=\varphi(\mathfrak{m})/4$이다. 

1. $\mathfrak{m}=(3)$이라 하자. $3$은 $\mathbb{K}$에서 inert이므로 $\varphi(\mathfrak{m})=8$이고 $h_\mathfrak{m}=2$이다. 위의 논의에 의하여 $\mathbb{K}(\zeta_3)\subseteq \mathbb{K}(\mathfrak{m})$이고 $[\mathbb{K}(\zeta_3):\mathbb{K}]=2$이므로 $\mathbb{K}((3))=\mathbb{K}(\zeta_3)=\mathbb{Q}(\zeta_{12})$이다. 
2. $\mathfrak{m}=(4)$라 하면 $\varphi(\mathfrak{m})=8$이고 $h_\mathfrak{m}=2$이다. 그런데 $\zeta_4\in \mathbb{K}$이므로 위의 논의만으로는 $\mathbb{K}(\mathfrak{m})$을 얻을 수 없다. $\alpha=1+4\beta$, $\beta\in \mathbb{Z}[i]$라 하면 $\tr_{\mathbb{K}/\mathbb{Q}}(\beta)$는 짝수이므로 

    $$N_{\mathbb{K}/\mathbb{Q}}(\alpha)=1+4\tr_{\mathbb{K}/\mathbb{Q}}(\beta)+16N_{\mathbb{K}/\mathbb{Q}}(\beta)\equiv 1\pmod{8}$$

    이다. $\mathbb{K}^{\mathfrak{m},1}$의 원소의 분모와 분자에 적당한 $\mathbb{Z}[i]$의 원소를 곱하면 분모, 따라서 분자 또한 modulo $4$로 $1$과 합동이도록 할 수 있으므로, 이는 이러한 $\alpha$들의 비이다. 따라서 $\mathbb{K}(\zeta_8)/\mathbb{K}$에 대한 $\mathcal{P}_\mathbb{K}^\mathfrak{m}$의 원소의 Artin symbol은 모두 $1$이고, $\mathbb{K}((4))=\mathbb{Q}(\zeta_8)$이다. 
:::

위의 두 예시에서 $\mathbb{K}(\mathfrak{m})$은 $\mathbb{Q}$의 abelian extension이고, 따라서 여기에서의 분해는 $\mathbb{Q}$ 위의 합동식으로 결정된다. 일반적으로는 그렇지 않다. 

::: 예시 14
$\omega=\zeta_3$에 대하여 $\mathbb{K}=\mathbb{Q}(\omega)$이고 $\mathfrak{m}=(6)$이라 하자. $M_\mathbb{K}=2\sqrt{3}/\pi<2$이므로 $h_\mathbb{K}=1$이고 ([§Minkowski 이론과 class number, ⁋정리 7](/ko/math/algebraic_number_theory/minkowski_theory#thm7){: data-lid="9p8yv" }), unit은 여섯 개의 $\pm\omega^i$이다. $\lambda=1-\omega$라 하면 $(3)=(\lambda)^2$이고 $2$는 inert이므로 $\varphi(\mathfrak{m})=3\cdot 6=18$이다. 서로 다른 두 unit의 차의 absolute norm은 $1,3,4$ 중 하나이고 $\mathfrak{N}(\mathfrak{m})=36$이므로 unit들은 modulo $6$으로 모두 다르고, $h_\mathfrak{m}=18/6=3$이다. 즉 $\mathbb{K}((6))$은 $\mathbb{K}$의 degree $3$ cyclic extension이다. 우리의 주장은 다음의 식

$$\mathbb{K}((6))=\mathbb{K}(\sqrt[3]{2})$$

이 성립한다는 것이다. 

$\omega\in \mathbb{K}$이므로 적당한 $a\in \mathbb{K}^\times$에 대하여 $\mathbb{K}((6))=\mathbb{K}(\sqrt[3]{a})$이다. ([\[체론\] §거듭제곱근 가해성, ⁋명제 5](/ko/math/field_theory/solvability_by_radicals#prop5){: data-lid="3vr2h" }) $6$을 나누지 않는 prime ideal $\mathfrak{p}$는 $\mathbb{K}((6))$에서 unramified이므로 [§국소체의 확대, ⁋정리 13](/ko/math/algebraic_number_theory/extensions_of_local_fields#thm13){: data-lid="osxnt" }의 첫째 결과에 의하여 $3\mid v_\mathfrak{p}(a)$이다. $\mathcal{O}_\mathbb{K}$는 PID이고 $-1=(-1)^3$이므로, $a$에 적당한 세제곱을 곱하여 

$$a=\omega^i\lambda^j2^k,\qquad i,j,k\in\{0,1,2\}$$

라 할 수 있다. 이제 $\alpha\equiv 1\pmod{6}$인 prime element $\alpha$에 대하여, $(\alpha)$는 $\mathbb{K}((6))$에서 split completely하므로 [§국소체의 확대, ⁋정리 13](/ko/math/algebraic_number_theory/extensions_of_local_fields#thm13){: data-lid="0fqzs" }의 둘째 결과에 의하여 $a$는 modulo $\alpha$로 세제곱이다. 

$\alpha=1+6\omega$라 하면 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)=1-6+36=31$이고 $\mathcal{O}_\mathbb{K}/(\alpha)\cong \mathbb{F}_{31}$에서 $\omega=5$, $\lambda=-4$이다. $x\in \mathbb{F}_{31}^\times$가 세제곱인 것은 $x^{10}=1$인 것과 동치이다. $2^{10}=1024=33\cdot 31+1$이므로 $2$와 $\lambda=-2^2$은 세제곱이고, $5^3=125=4\cdot 31+1$로부터 $5^{10}=5\neq 1$이므로 $\omega$는 세제곱이 아니다. 따라서 $i=0$이다. 

$\alpha=-5$라 하면 이는 modulo $6$으로 $1$과 합동이고, $5$는 $\mathbb{K}$에서 inert이므로 $\mathcal{O}_\mathbb{K}/(\alpha)\cong \mathbb{F}_{25}$이다. $x\in \mathbb{F}_{25}^\times$가 세제곱인 것은 $x^8=1$인 것과 동치이다. $2^8=16^2=1$이므로 $2$는 세제곱이다. 한편 $\lambda^2=1-2\omega+\omega^2=-3\omega$이므로 $\lambda^8=81\omega^4=\omega\neq 1$이고 $\lambda$는 세제곱이 아니다. 따라서 $j=0$이다. 그럼 $k\neq 0$이고, $\mathbb{K}(\sqrt[3]{4})=\mathbb{K}(\sqrt[3]{2})$이므로 원하는 결과를 얻는다. 
:::

이제 [명제 10](#prop10){: data-lid="a1lbt" }의 둘째 결과를 적용하면 소수에 대한 구체적인 판정을 얻는다. 소수 $p$가 $p\equiv 1\pmod{3}$을 만족한다 하면 $p$는 $\mathbb{Q}(\omega)$에서 두 prime ideal의 곱 $\mathfrak{p}\mathfrak{p}'$이고 $\mathcal{O}_\mathbb{K}/\mathfrak{p}\cong \mathbb{F}_p$이다. $2$가 modulo $p$로 세제곱인 것은 $\mathfrak{p}$가 $\mathbb{K}(\sqrt[3]{2})$에서 split completely하는 것과 동치이고, [예시 14](#ex14){: data-lid="fmfbu" }에 의하여 이는 $\mathfrak{p}=(\alpha)$, $\alpha\equiv 1\pmod{6}$인 $\alpha$가 존재하는 것과 동치이다. $\alpha=a+6c\omega$, $a\equiv 1\pmod{6}$이라 하면 

$$p=N_{\mathbb{K}/\mathbb{Q}}(\alpha)=a^2-6ac+36c^2=(a-3c)^2+27c^2$$

이다. 거꾸로 $p=x^2+27y^2$이라면 $\alpha=x+3y\sqrt{-3}=(x+3y)+6y\omega$의 norm은 $p$이고, $p$가 홀수이며 $3$으로 나누어떨어지지 않으므로 $x+3y$는 $6$과 서로소이다. 즉 $\alpha$와 $-\alpha$ 중 하나가 modulo $6$으로 $1$과 합동이다. 필요하다면 $\mathfrak{p}$와 $\mathfrak{p}'$을 바꾸어 다음의 동치

$$\text{$2$ is a cube modulo $p$}\iff p=x^2+27y^2\text{ for some $x,y\in \mathbb{Z}$}$$

를 얻는다. $250$ 이하에서 이를 만족하는 $p\equiv 1\pmod{3}$은 $31,43,109,127,157,223,229$이다. 가령 $31=2^2+27$이고 실제로 $4^3=64\equiv 2\pmod{31}$이다. 반면 $7$은 이러한 꼴이 아니고, $\mathbb{F}_7^\times$의 세제곱은 $\pm 1$뿐이다. 

---

**참고문헌**

**[Cox]** D. A. Cox, *Primes of the form $x^2+ny^2$*, 2nd ed., Wiley, 2013.  
**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
