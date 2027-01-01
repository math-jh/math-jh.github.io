---
title: "분해군과 Frobenius"
description: "Number field의 Galois extension에서 place의 decomposition group과 inertia group을 정의하고, 이들을 completion의 Galois group과 비교한다. Unramified prime ideal의 Frobenius element와 Artin symbol을 정의하고, extension을 바꿀 때의 functoriality와 cyclotomic field와 quadratic field에서의 계산을 살펴본다."
excerpt: "Decomposition group과 inertia group, Frobenius element, Artin symbol의 functoriality"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/frobenius_elements
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 10

published: false
---

Number field의 Galois extension $\mathbb{L}/\mathbb{K}$에서 $\Gal(\mathbb{L}/\mathbb{K})$는 주어진 prime ideal $\mathfrak{p}$ 위에 있는 prime ideal들에 transitive하게 작용하고, 따라서 이들의 ramification index와 residue degree는 모두 같다. ([§소 아이디얼의 분해, ⁋명제 4](/ko/math/algebraic_number_theory/factorization_of_primes#prop4){: data-lid="aufl2" }) 이번 글에서는 이 action의 stabilizer로부터 $\mathfrak{p}$의 분해를 모두 읽어낼 수 있다는 것을 보인다. 특히 $\mathfrak{p}$가 unramified라면 이 stabilizer는 하나의 원소로 생성되는 cyclic group이고, 이 generator가 $\mathfrak{p}$를 $\Gal(\mathbb{L}/\mathbb{K})$의 원소와 연결해 준다. 

## Decomposition group

이번 글에서 $\mathbb{L}/\mathbb{K}$는 number field의 Galois extension이고 $G=\Gal(\mathbb{L}/\mathbb{K})$이다. $\sigma\in G$와 $\mathbb{L}$의 place $w$에 대하여, absolute value $x\mapsto\lvert\sigma^{-1}(x)\rvert_w$가 정의하는 place를 $\sigma w$로 적자. $w$가 $\mathfrak{P}$로 주어지는 finite place라면 $\sigma w$는 $\sigma(\mathfrak{P})$로 주어지고, $w$가 embedding $\tau$로 주어지는 infinite place라면 $\sigma w$는 $\tau\circ\sigma^{-1}$로 주어진다. $G$는 $\mathbb{K}$의 원소를 고정하므로, $w\mid v$라면 $\sigma w\mid v$이다. 

::: 정의 1
$\mathbb{K}$의 place $v$와 그 위에 있는 $\mathbb{L}$의 place $w$에 대하여, 다음의 subgroup

$$D(w\mid v)=\{\sigma\in G\mid \sigma w=w\}$$

을 $w$의 *decomposition group<sub>분해군</sub>*이라 부른다. $w,v$가 $\mathfrak{P},\mathfrak{p}$로 주어지는 finite place인 경우 이를 $D(\mathfrak{P}\mid \mathfrak{p})=\{\sigma\in G\mid \sigma(\mathfrak{P})=\mathfrak{P}\}$로도 적는다. 
:::

임의의 $\sigma\in D(w\mid v)$에 대하여, $\lvert\sigma^{-1}(-)\rvert_w$와 $\lvert-\rvert_w$는 equivalent이고 $\mathbb{K}$에서 같은 값을 가지므로 서로 같다. 즉 $\sigma$는 $\lvert-\rvert_w$를 보존하고, 따라서 completion $\mathbb{L}_w$의 automorphism으로 유일하게 확장된다. ([§Valuation과 완비화, ⁋명제 5](/ko/math/algebraic_number_theory/valuations_and_completions#prop5){: data-lid="cim16" }) 이는 $\mathbb{K}$의 closure인 $\mathbb{K}_v$를 고정한다. 

::: 정리 2
$\mathbb{K}$의 place $v$에 대하여 다음이 성립한다. 

1. $G$는 $v$ 위에 있는 $\mathbb{L}$의 place들의 집합에 transitive하게 작용하고, 임의의 $\sigma\in G$에 대하여 $D(\sigma w\mid v)=\sigma D(w\mid v)\sigma^{-1}$이다. 특히 $e(w\mid v)$와 $f(w\mid v)$는 $v$에만 의존하고, 이들을 $e,f$라 하면 $\lvert D(w\mid v)\rvert=ef$이다. 
2. $\mathbb{L}_w/\mathbb{K}_v$는 Galois extension이고, 위에서 정의한 $D(w\mid v)\rightarrow\Gal(\mathbb{L}_w/\mathbb{K}_v)$는 isomorphism이다. 
:::
::: 증명
$v$가 finite place라면 첫째 결과의 transitivity는 [§소 아이디얼의 분해, ⁋명제 4](/ko/math/algebraic_number_theory/factorization_of_primes#prop4){: data-lid="9hj7p" }이다. $v$가 embedding $\sigma_0:\mathbb{K}\rightarrow \mathbb{C}$로 주어지는 infinite place라 하고, $v$ 위에 있는 두 place를 정의하는 embedding $\tau,\tau':\mathbb{L}\rightarrow \mathbb{C}$를 택하자. 필요하다면 이들을 복소켤레로 바꾸어 $\tau\vert_\mathbb{K}=\tau'\vert_\mathbb{K}=\sigma_0$이라 해도 좋다. $\mathbb{L}/\mathbb{K}$는 Galois extension이므로 $\tau(\mathbb{L})=\tau'(\mathbb{L})$이고, $\sigma=\tau'^{-1}\circ\tau$는 $G$의 원소이며 $\tau'=\tau\circ\sigma^{-1}$이다. 

$D(\sigma w\mid v)=\sigma D(w\mid v)\sigma^{-1}$은 정의에서 바로 나온다. 또, $\sigma$는 $\mathbb{K}_v$를 고정하는 isomorphism $\mathbb{L}_w\cong \mathbb{L}_{\sigma w}$를 정의하고, finite place의 경우 이는 absolute value를 보존하므로 $e(\sigma w\mid v)=e(w\mid v)$, $f(\sigma w\mid v)=f(w\mid v)$이다. Infinite place의 경우에도 이는 정의로부터 자명하다. 이제 $v$ 위에 있는 place의 개수를 $g$라 하면, [§국소체의 확대, ⁋정리 3](/ko/math/algebraic_number_theory/extensions_of_local_fields#thm3){: data-lid="k1rer" }에 의하여 $\lvert G\rvert=[\mathbb{L}:\mathbb{K}]=g\cdot[\mathbb{L}_w:\mathbb{K}_v]=efg$이다. 한편 [\[대수적 구조\] §군의 작용, ⁋정리 14](/ko/math/algebraic_structures/group_actions#thm14){: data-lid="gu0n3" }에 의하여 $\lvert G\rvert=g\lvert D(w\mid v)\rvert$이므로 $\lvert D(w\mid v)\rvert=ef$이다. 

$\mathbb{L}\subseteq \mathbb{L}_w$이므로 $D(w\mid v)\rightarrow\Aut(\mathbb{L}_w/\mathbb{K}_v)$는 단사이다. 그런데 $\Aut(\mathbb{L}_w/\mathbb{K}_v)$의 order는 많아야 $[\mathbb{L}_w:\mathbb{K}_v]=ef$이므로 이는 isomorphism이고, 등호가 성립하므로 $\mathbb{L}_w/\mathbb{K}_v$는 Galois extension이다. 
:::

$v$가 $\mathfrak{p}$로 주어지고 $w$가 $\mathfrak{P}$로 주어지는 finite place라 하자. $\sigma\in D(\mathfrak{P}\mid \mathfrak{p})$는 $\mathcal{O}_\mathbb{L}$과 $\mathfrak{P}$를 보존하므로 residue field $\mathcal{O}_\mathbb{L}/\mathfrak{P}$의 automorphism을 정의하고, 이는 $\mathcal{O}_\mathbb{K}/\mathfrak{p}$를 고정한다. 

::: 정의 3
Finite place의 경우, 다음의 homomorphism

$$D(\mathfrak{P}\mid \mathfrak{p})\rightarrow\Gal\bigl((\mathcal{O}_\mathbb{L}/\mathfrak{P})/(\mathcal{O}_\mathbb{K}/\mathfrak{p})\bigr)$$

의 kernel을 $\mathfrak{P}$의 *inertia group<sub>관성군</sub>*이라 부르고 $I(\mathfrak{P}\mid \mathfrak{p})$로 적는다. 즉 $\sigma\in I(\mathfrak{P}\mid \mathfrak{p})$인 것은 모든 $x\in \mathcal{O}_\mathbb{L}$에 대하여 $\sigma(x)\equiv x\pmod{\mathfrak{P}}$인 것과 동치이다. Infinite place $w\mid v$에 대해서는 $I(w\mid v)=D(w\mid v)$로 정의한다. 
:::

$\mathfrak{P},\mathfrak{p}$로 주어지는 place $w,v$에 대해서도 $I(w\mid v)$로 적는다. $\sigma\in G$에 대하여 $I(\sigma w\mid v)=\sigma I(w\mid v)\sigma^{-1}$이다. 

::: 정리 4
[정의 3](#def3){: data-lid="zieai" }의 homomorphism은 전사이다. 따라서 임의의 place $w\mid v$에 대하여 $I(w\mid v)$는 $D(w\mid v)$의 normal subgroup이고, 그 order는 $e(w\mid v)$이며, $D(w\mid v)/I(w\mid v)$는 order $f(w\mid v)$의 cyclic group이다. 
:::
::: 증명
Infinite place의 경우 $\lvert D(w\mid v)\rvert=e(w\mid v)$이고 $f(w\mid v)=1$이므로 자명하다. 

Finite place의 경우 $f=f(\mathfrak{P}\mid \mathfrak{p})$라 하고, $\mathbb{K}_\mathfrak{p}$의 degree $f$ unramified extension을 $\mathbb{E}$라 하자. [§국소체의 확대, ⁋정리 8](/ko/math/algebraic_number_theory/extensions_of_local_fields#thm8){: data-lid="1myxk" }에 의하여 $\mathbb{E}\subseteq \mathbb{L}_\mathfrak{P}$이고, $\mathbb{E}$와 $\mathbb{L}_\mathfrak{P}$의 residue field는 같으며, $\mathbb{E}/\mathbb{K}_\mathfrak{p}$는 Galois extension이고 $\Gal(\mathbb{E}/\mathbb{K}_\mathfrak{p})$는 residue field의 Galois group과 isomorphic하다. 그럼 [정의 3](#def3){: data-lid="kj0ka" }의 homomorphism은 다음의 합성

$$D(\mathfrak{P}\mid \mathfrak{p})\cong\Gal(\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p})\rightarrow\Gal(\mathbb{E}/\mathbb{K}_\mathfrak{p})\cong\Gal\bigl((\mathcal{O}_\mathbb{L}/\mathfrak{P})/(\mathcal{O}_\mathbb{K}/\mathfrak{p})\bigr)$$

과 같고, 가운데의 restriction은 전사이다. 우변은 order $f$의 cyclic group이고 $\lvert D(\mathfrak{P}\mid \mathfrak{p})\rvert=ef$이므로 나머지 주장을 얻는다. 
:::

증명에서 $I(\mathfrak{P}\mid \mathfrak{p})$는 $\Gal(\mathbb{L}_\mathfrak{P}/\mathbb{E})$에 대응된다. 즉 $I(\mathfrak{P}\mid \mathfrak{p})$가 trivial인 것은 $\mathfrak{p}$가 unramified인 것과 동치이다. 

## Subextension에서의 분해

$\mathbb{L}/\mathbb{K}$의 subextension $\mathbb{M}/\mathbb{K}$에 대하여, $w$ 아래에 있는 $\mathbb{M}$의 place를 $w_\mathbb{M}$으로 적자. $\mathbb{L}/\mathbb{M}$은 항상 Galois extension이다. 

::: 명제 5
$w\mid v$와 $\mathbb{M}$이 위와 같고 $H=\Gal(\mathbb{L}/\mathbb{M})$이라 하자. 그럼 다음이 성립한다. 

1. $D(w\mid w_\mathbb{M})=D(w\mid v)\cap H$이고 $I(w\mid w_\mathbb{M})=I(w\mid v)\cap H$이다. 
2. $\mathbb{M}/\mathbb{K}$가 Galois extension이라면, restriction $G\rightarrow\Gal(\mathbb{M}/\mathbb{K})$는 $D(w\mid v)$와 $I(w\mid v)$를 각각 $D(w_\mathbb{M}\mid v)$와 $I(w_\mathbb{M}\mid v)$ 위로 보낸다. 
:::
::: 증명
첫째 결과는 정의에서 바로 나온다. 둘째 결과를 보이자. $D(w\mid v)$의 원소를 $\mathbb{M}$으로 제한한 것은 $w_\mathbb{M}$을 보존하고, finite place인 경우 $I(w\mid v)$의 원소를 제한한 것은 $w_\mathbb{M}$의 residue field를 고정하므로, image는 각각 $D(w_\mathbb{M}\mid v)$와 $I(w_\mathbb{M}\mid v)$에 포함된다. 첫째 결과에 의하여 두 homomorphism의 kernel은 $D(w\mid w_\mathbb{M})$과 $I(w\mid w_\mathbb{M})$이므로, image의 order는 각각 

$$\frac{e(w\mid v)f(w\mid v)}{e(w\mid w_\mathbb{M})f(w\mid w_\mathbb{M})}=e(w_\mathbb{M}\mid v)f(w_\mathbb{M}\mid v),\qquad \frac{e(w\mid v)}{e(w\mid w_\mathbb{M})}=e(w_\mathbb{M}\mid v)$$

이다. 이들은 $D(w_\mathbb{M}\mid v)$와 $I(w_\mathbb{M}\mid v)$의 order이므로 원하는 결과를 얻는다. 
:::

이제 $D=D(w\mid v)$, $I=I(w\mid v)$라 하고 이들의 fixed field $\mathbb{L}^D\subseteq \mathbb{L}^I$를 생각하자. $w$ 아래에 있는 이들의 place를 각각 $w_D,w_I$라 하면, [명제 5](#prop5){: data-lid="mqsoe" }에 의하여 $D(w\mid w_D)=D$, $I(w\mid w_D)=I$이고 $D(w\mid w_I)=I(w\mid w_I)=I$이다. 따라서 각 단계의 ramification index와 residue degree는 다음과 같다. 

{% diagram Math/Algebraic_Number_Theory/Frobenius_Elements-1.svg width="33.28em" alt="decomposition group과 inertia group의 fixed field에서의 분해" %}

또, $D(w\mid w_D)=\Gal(\mathbb{L}/\mathbb{L}^D)$이므로 $w$는 $w_D$ 위에 있는 유일한 place이다. 즉 $w_D$는 $\mathbb{L}$에서 더 이상 여러 place로 분해되지 않고, $\mathbb{L}^D$에서 $\mathbb{L}^I$까지는 residue field의 extension만이, $\mathbb{L}^I$에서 $\mathbb{L}$까지는 ramification만이 나타난다. 

::: 따름정리 6
$\mathbb{L}/\mathbb{K}$의 subextension $\mathbb{M}/\mathbb{K}$와 $w\mid v$에 대하여 다음이 성립한다. 

1. $e(w_\mathbb{M}\mid v)=1$인 것과 $\mathbb{M}\subseteq \mathbb{L}^I$인 것이 동치이고, $e(w_\mathbb{M}\mid v)=f(w_\mathbb{M}\mid v)=1$인 것과 $\mathbb{M}\subseteq \mathbb{L}^D$인 것이 동치이다. 
2. $v$가 $\mathbb{M}$에서 unramified인 것과 $\mathbb{M}$을 포함하는 가장 작은 $\mathbb{K}$의 Galois extension에서 unramified인 것이 동치이다. Split completely하는 것에 대해서도 마찬가지이다. 
3. $v$가 $\mathbb{K}$의 finite extension들 $\mathbb{M},\mathbb{M}'$에서 모두 split completely한다면 $\mathbb{M}\mathbb{M}'$에서도 split completely한다. 
:::
::: 증명
1. $H=\Gal(\mathbb{L}/\mathbb{M})$이라 하자. $e(w_\mathbb{M}\mid v)=1$인 것은 $\lvert I\cap H\rvert=e(w\mid w_\mathbb{M})=e(w\mid v)=\lvert I\rvert$, 즉 $I\subseteq H$인 것과 동치이고, 이는 $\mathbb{M}\subseteq \mathbb{L}^I$인 것과 동치이다. $D$에 대해서도 같다. 
2. 주어진 주장은 $\mathbb{L}$에 의존하지 않으므로 $\mathbb{L}$이 $\mathbb{M}$을 포함하는 가장 작은 $\mathbb{K}$의 Galois extension이라 하자. $v$가 $\mathbb{M}$에서 unramified라면, 첫째 결과를 $v$ 위에 있는 $\mathbb{L}$의 모든 place에 적용하여 모든 $\sigma\in G$에 대해 $\sigma I\sigma^{-1}\subseteq H$, 즉 $I\subseteq \bigcap_\sigma\sigma^{-1}H\sigma$를 얻는다. 우변은 $H$에 포함되는 $G$의 normal subgroup이므로 그 fixed field는 $\mathbb{M}$을 포함하는 $\mathbb{K}$의 Galois extension이고, $\mathbb{L}$의 선택에 의하여 $\mathbb{L}$이다. 따라서 $I=1$이다. 역은 자명하고, $D$에 대해서도 같은 논증이 성립한다. 
3. $\mathbb{M}\mathbb{M}'$을 포함하는 Galois extension $\mathbb{L}/\mathbb{K}$를 택하면, 첫째 결과에 의하여 $v$ 위에 있는 임의의 $w$에 대하여 $\mathbb{M},\mathbb{M}'\subseteq \mathbb{L}^{D(w\mid v)}$이고 따라서 $\mathbb{M}\mathbb{M}'\subseteq \mathbb{L}^{D(w\mid v)}$이다. 
:::

## Frobenius element

Finite field의 extension의 Galois group은 cyclic일 뿐 아니라 자연스러운 generator를 갖는다. $\mathcal{O}_\mathbb{K}/\mathfrak{p}$의 원소의 개수가 $\mathfrak{N}(\mathfrak{p})$이므로, [정의 3](#def3){: data-lid="am76e" }의 homomorphism의 우변은 $x\mapsto x^{\mathfrak{N}(\mathfrak{p})}$로 생성된다. $\mathfrak{p}$가 $\mathbb{L}$에서 unramified라면 $I(\mathfrak{P}\mid \mathfrak{p})$는 trivial이므로, [정리 4](#thm4){: data-lid="ef6oq" }에 의하여 이 generator는 $D(\mathfrak{P}\mid \mathfrak{p})$의 유일한 원소에서 온다. 

::: 정의 7
$\mathfrak{p}$가 $\mathbb{L}$에서 unramified이고 $\mathfrak{P}$가 $\mathfrak{p}$ 위에 있다 하자. 임의의 $x\in \mathcal{O}_\mathbb{L}$에 대하여 

$$\sigma(x)\equiv x^{\mathfrak{N}(\mathfrak{p})}\pmod{\mathfrak{P}}$$

을 만족하는 유일한 $\sigma\in D(\mathfrak{P}\mid \mathfrak{p})$를 $\mathfrak{P}$의 *Frobenius element*라 부르고 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$로 적는다. 
:::

위의 합동식을 만족하는 $\sigma\in G$는 자동으로 $D(\mathfrak{P}\mid \mathfrak{p})$에 속한다. $x\in \mathfrak{P}$라면 $\sigma(x)\in \mathfrak{P}$이기 때문이다. 따라서 $\sigma$가 Frobenius element인지 확인하기 위해서는 합동식만 확인하면 된다. 

::: 명제 8
$\mathfrak{p}$가 $\mathbb{L}$에서 unramified이고 $\mathfrak{P}$가 $\mathfrak{p}$ 위에 있다 하자. 그럼 다음이 성립한다. 

1. $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$의 order는 $f(\mathfrak{P}\mid \mathfrak{p})$이다. 특히 $\mathfrak{p}$가 split completely하는 것과 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)=1$인 것이 동치이다. 
2. 임의의 $\sigma\in G$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{K}}{\sigma(\mathfrak{P})}\right)=\sigma\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)\sigma^{-1}$이다. 
3. Subextension $\mathbb{M}/\mathbb{K}$가 Galois extension이고 $\mathfrak{P}_\mathbb{M}=\mathfrak{P}\cap \mathcal{O}_\mathbb{M}$이라면 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)\bigg\vert_\mathbb{M}=\left(\frac{\mathbb{M}/\mathbb{K}}{\mathfrak{P}_\mathbb{M}}\right)$이다. 
4. $\mathbb{E}/\mathbb{K}$가 임의의 finite extension이라 하자. $\mathbb{L}\mathbb{E}$의 prime ideal $\mathfrak{Q}$가 $\mathfrak{P}$ 위에 있고 $\mathfrak{q}=\mathfrak{Q}\cap \mathcal{O}_\mathbb{E}$라 하면, $\mathfrak{q}$는 $\mathbb{L}\mathbb{E}$에서 unramified이고 

    $$\left(\frac{\mathbb{L}\mathbb{E}/\mathbb{E}}{\mathfrak{Q}}\right)\bigg\vert_\mathbb{L}=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)^{f(\mathfrak{q}\mid \mathfrak{p})}$$

    이다. 특히 $\mathbb{E}\subseteq \mathbb{L}$이라면 $\left(\frac{\mathbb{L}/\mathbb{E}}{\mathfrak{P}}\right)=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)^{f(\mathfrak{q}\mid \mathfrak{p})}$이다. 
:::
::: 증명
$\varphi=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$라 하자. $\varphi$는 order $f(\mathfrak{P}\mid \mathfrak{p})$의 cyclic group $D(\mathfrak{P}\mid \mathfrak{p})$의 generator이므로 첫째 결과를 얻는다. 둘째 결과는 $\varphi(\sigma^{-1}(x))\equiv\sigma^{-1}(x)^{\mathfrak{N}(\mathfrak{p})}\pmod{\mathfrak{P}}$에 $\sigma$를 적용한 것이고, 셋째 결과는 $\varphi$의 합동식을 $x\in \mathcal{O}_\mathbb{M}$으로 제한하고 $\mathfrak{P}\cap \mathcal{O}_\mathbb{M}=\mathfrak{P}_\mathbb{M}$임을 이용한 것이다. 

넷째 결과를 보이자. $\mathbb{L}\mathbb{E}/\mathbb{E}$는 Galois extension이고, $\mathfrak{q}$가 unramified라는 것은 [§국소체의 확대, ⁋따름정리 9](/ko/math/algebraic_number_theory/extensions_of_local_fields#cor9){: data-lid="j9yng" }이다. $\psi=\left(\frac{\mathbb{L}\mathbb{E}/\mathbb{E}}{\mathfrak{Q}}\right)$라 하면 $\mathfrak{N}(\mathfrak{q})=\mathfrak{N}(\mathfrak{p})^{f(\mathfrak{q}\mid \mathfrak{p})}$이므로, 임의의 $x\in \mathcal{O}_\mathbb{L}$에 대하여 

$$\psi(x)\equiv x^{\mathfrak{N}(\mathfrak{p})^{f(\mathfrak{q}\mid \mathfrak{p})}}\equiv\varphi^{f(\mathfrak{q}\mid \mathfrak{p})}(x)\pmod{\mathfrak{P}}$$

이다. 여기서 첫째 합동식은 $\mathfrak{Q}\cap \mathcal{O}_\mathbb{L}=\mathfrak{P}$로부터, 둘째 합동식은 $\varphi$의 합동식을 반복하여 적용하여 얻는다. 따라서 $\psi\vert_\mathbb{L}$은 $\mathfrak{P}$를 보존하여 $D(\mathfrak{P}\mid \mathfrak{p})$에 속하고, $\varphi^{f(\mathfrak{q}\mid \mathfrak{p})}$와 residue field에 같은 방식으로 작용한다. $I(\mathfrak{P}\mid \mathfrak{p})$는 trivial이므로 둘은 같다. 
:::

둘째 결과에 의하여 $\mathfrak{p}$는 $G$의 원소 하나가 아니라 $G$의 conjugacy class 하나를 결정한다. $\mathbb{L}$에 포함되지만 Galois가 아닌 extension에서의 $\mathfrak{p}$의 분해도 이 conjugacy class로부터 읽어낼 수 있다. 

::: 명제 9
$\mathfrak{p}$가 $\mathbb{L}$에서 unramified이고 $\varphi=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$라 하자. Subextension $\mathbb{M}=\mathbb{K}(\theta)$에 대하여 $\theta$의 $\mathbb{K}$ 위에서의 conjugate들의 집합을 $X\subseteq \mathbb{L}$이라 하면, $\mathfrak{p}$ 위에 있는 $\mathcal{O}_\mathbb{M}$의 prime ideal들은 $\varphi$로 생성되는 group의 $X$로의 action의 orbit들과 일대일로 대응되고, 각각의 residue degree는 대응되는 orbit의 원소의 개수이다. 
:::
::: 증명
$\mathbb{M}_\mathfrak{q}$들은 $\theta$의 $\mathbb{K}$ 위에서의 minimal polynomial $h$를 $\mathbb{K}_\mathfrak{p}[\x]$에서 분해하였을 때의 monic irreducible factor들에 대응되고, $\mathfrak{p}$가 unramified이므로 factor의 degree는 $f(\mathfrak{q}\mid \mathfrak{p})$이다. ([§국소체의 확대, ⁋정리 3](/ko/math/algebraic_number_theory/extensions_of_local_fields#thm3){: data-lid="wdaxr" }) $h$의 해들의 집합은 $X\subseteq \mathbb{L}\subseteq \mathbb{L}_\mathfrak{P}$이고 $\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p}$는 Galois extension이므로, 각각의 irreducible factor의 해들은 $\Gal(\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p})$의 $X$로의 action의 orbit이다. [정리 2](#thm2){: data-lid="b895i" }에 의하여 이 group은 $D(\mathfrak{P}\mid \mathfrak{p})$이고, 이는 $\varphi$로 생성된다. 
:::

## Artin symbol

이제 $\mathbb{L}/\mathbb{K}$가 abelian extension, 즉 $G$가 abelian group이라 하자. 그럼 [명제 8](#prop8){: data-lid="nnjs6" }의 둘째 결과에 의하여 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{P}}\right)$는 $\mathfrak{p}$ 위에 있는 $\mathfrak{P}$의 선택에 의존하지 않으므로 이를 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}}\right)$로 적는다. $\mathfrak{p}$는 unramified이므로 $\mathfrak{p}\mathcal{O}_\mathbb{L}$은 $\mathfrak{p}$ 위에 있는 $\mathfrak{P}$들의 교집합이고, 따라서 이는 임의의 $x\in \mathcal{O}_\mathbb{L}$에 대하여 $\sigma(x)\equiv x^{\mathfrak{N}(\mathfrak{p})}\pmod{\mathfrak{p}\mathcal{O}_\mathbb{L}}$을 만족하는 유일한 $\sigma\in G$이다. 

::: 정의 10
$\mathbb{L}/\mathbb{K}$가 abelian extension이고, $S$가 $\mathbb{L}$에서 ramified인 prime ideal들을 모두 포함하는 $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal들의 finite set이라 하자. $S$에 속하지 않는 prime ideal들로 생성되는 $\mathcal{O}_\mathbb{K}$의 fractional ideal들의 group을 $\mathcal{I}_\mathbb{K}^S$라 하면, 다음의 식

$$\left(\frac{\mathbb{L}/\mathbb{K}}{-}\right):\mathcal{I}_\mathbb{K}^S\rightarrow\Gal(\mathbb{L}/\mathbb{K}),\qquad \prod_\mathfrak{p}\mathfrak{p}^{m_\mathfrak{p}}\mapsto\prod_\mathfrak{p}\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}}\right)^{m_\mathfrak{p}}$$

은 group homomorphism을 정의한다. $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{a}}\right)$를 $\mathfrak{a}$의 *Artin symbol*이라 부른다. 
:::

이 homomorphism이 전사인지, 또 그 kernel이 무엇인지는 정의로부터 바로 드러나지 않는다. 우선 [명제 8](#prop8){: data-lid="apfp2" }로부터 바로 얻을 수 있는 성질들은 다음과 같다. 

::: 명제 11
$\mathbb{L}/\mathbb{K}$와 $S$가 위와 같다 하자. 그럼 다음이 성립한다. 

1. Subextension $\mathbb{M}/\mathbb{K}$와 $\mathfrak{a}\in \mathcal{I}_\mathbb{K}^S$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{a}}\right)\bigg\vert_\mathbb{M}=\left(\frac{\mathbb{M}/\mathbb{K}}{\mathfrak{a}}\right)$이다. 
2. Finite extension $\mathbb{E}/\mathbb{K}$에 대하여, $S$의 원소 위에 있는 $\mathcal{O}_\mathbb{E}$의 prime ideal들의 집합을 $S_\mathbb{E}$라 하자. 그럼 $\mathbb{L}\mathbb{E}/\mathbb{E}$는 abelian extension이고, 임의의 $\mathfrak{b}\in \mathcal{I}_\mathbb{E}^{S_\mathbb{E}}$에 대하여 

    $$\left(\frac{\mathbb{L}\mathbb{E}/\mathbb{E}}{\mathfrak{b}}\right)\bigg\vert_\mathbb{L}=\left(\frac{\mathbb{L}/\mathbb{K}}{N_{\mathbb{E}/\mathbb{K}}(\mathfrak{b})}\right)$$

    이다. 
3. 임의의 $\mathfrak{A}\in \mathcal{I}_\mathbb{L}^{S_\mathbb{L}}$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{K}}{N_{\mathbb{L}/\mathbb{K}}(\mathfrak{A})}\right)=1$이다. 
:::
::: 증명
첫째 결과는 [명제 8](#prop8){: data-lid="9j6g9" }의 셋째 결과이다. 둘째 결과에서 restriction $\Gal(\mathbb{L}\mathbb{E}/\mathbb{E})\rightarrow\Gal(\mathbb{L}/\mathbb{K})$는 단사이므로 $\mathbb{L}\mathbb{E}/\mathbb{E}$는 abelian extension이고, 양변이 모두 $\mathfrak{b}$에 대한 homomorphism이므로 $\mathfrak{b}=\mathfrak{q}$가 prime ideal인 경우만 보이면 된다. 이 경우 $\mathfrak{q}$ 아래에 있는 prime ideal $\mathfrak{p}$에 대하여 $N_{\mathbb{E}/\mathbb{K}}(\mathfrak{q})=\mathfrak{p}^{f(\mathfrak{q}\mid \mathfrak{p})}$이므로 이는 [명제 8](#prop8){: data-lid="hiqop" }의 넷째 결과이다. 셋째 결과는 둘째 결과에서 $\mathbb{E}=\mathbb{L}$로 둔 것이다. 
:::

## 원분체와 이차체

$\mathbb{L}$이 cyclotomic field이고 $\mathbb{K}=\mathbb{Q}$인 경우 위의 대상들은 모두 구체적으로 계산할 수 있다. $a\in(\mathbb{Z}/n\mathbb{Z})^\times$에 대응되는 $\Gal(\mathbb{Q}(\zeta_n)/\mathbb{Q})$의 원소를 $\sigma_a$라 하자. 즉 $\sigma_a(\zeta_n)=\zeta_n^a$이다. 

::: 명제 12
$\mathbb{L}=\mathbb{Q}(\zeta_n)$이라 하고 $\Gal(\mathbb{L}/\mathbb{Q})$를 $(\mathbb{Z}/n\mathbb{Z})^\times$와 같은 것으로 보자. 그럼 다음이 성립한다. 

1. $p\nmid n$인 소수 $p$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{Q}}{(p)}\right)=\sigma_p$이다. 따라서 $n$과 서로소인 양의 정수 $a$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{Q}}{(a)}\right)=\sigma_a$이다. 
2. $n=p^rm$, $p\nmid m$이라 하고 $\mathfrak{P}$가 $p$ 위에 있는 prime ideal이라 하자. $I(\mathfrak{P}\mid p)$는 $(\mathbb{Z}/n\mathbb{Z})^\times\rightarrow(\mathbb{Z}/m\mathbb{Z})^\times$의 kernel이고, $D(\mathfrak{P}\mid p)$는 $p$로 생성되는 $(\mathbb{Z}/m\mathbb{Z})^\times$의 subgroup의 preimage이다. 
3. $n\geq 3$이라면 $\mathbb{L}$의 임의의 infinite place의 decomposition group은 $\{1,\sigma_{-1}\}$이다. 
:::
::: 증명
1. $p\nmid n$이므로 $p$는 $\mathbb{L}$에서 unramified이다. ([§이차체와 원분체, ⁋정리 5](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm5){: data-lid="vin2y" }) $\mathcal{O}_\mathbb{L}=\mathbb{Z}[\zeta_n]$의 임의의 원소 $x=\sum_ic_i\zeta_n^i$에 대하여 $x^p\equiv\sum_ic_i\zeta_n^{ip}=\sigma_p(x)\pmod{p\mathcal{O}_\mathbb{L}}$이므로 $\sigma_p$는 Artin symbol의 합동식을 만족한다. 둘째 주장은 $a$를 소인수분해하여 얻는다. 
2. $H=\Gal(\mathbb{L}/\mathbb{Q}(\zeta_m))$이라 하면 이는 $(\mathbb{Z}/n\mathbb{Z})^\times\rightarrow(\mathbb{Z}/m\mathbb{Z})^\times$의 kernel이다. $p$는 $\mathbb{Q}(\zeta_m)$에서 unramified이므로 [따름정리 6](#cor6){: data-lid="tqzxu" }에 의하여 $I(\mathfrak{P}\mid p)\subseteq H$이고, 양쪽의 order가 모두 $\varphi(p^r)$이므로 등호가 성립한다. 이제 [명제 5](#prop5){: data-lid="0tnct" }에 의하여 $D(\mathfrak{P}\mid p)$의 $\Gal(\mathbb{Q}(\zeta_m)/\mathbb{Q})$에서의 image는 $\sigma_p$로 생성되고, $D(\mathfrak{P}\mid p)$는 restriction의 kernel $H=I(\mathfrak{P}\mid p)$를 포함하므로 이 image의 preimage이다. 
3. $n\geq 3$이므로 $\mathbb{L}$의 infinite place는 모두 complex place이고, 이를 정의하는 embedding $\tau:\mathbb{L}\rightarrow \mathbb{C}$에 대하여 $\overline{\tau(\zeta_n)}=\tau(\zeta_n^{-1})$이므로 $\overline{\tau}=\tau\circ\sigma_{-1}$이다. 따라서 $\sigma_{-1}$은 decomposition group에 속하고, 이 group의 order는 $[\mathbb{C}:\mathbb{R}]=2$이다. 
:::

$n\geq 3$일 때 첫째 결과에서 $a$가 양수라는 가정은 필요하다. $(a)$와 $(-a)$는 같은 ideal이지만 $\sigma_a\neq\sigma_{-a}$이므로, ideal의 양수인 generator를 택하지 않으면 식이 성립하지 않는다. 즉 $S$가 $n$의 소인수들의 집합일 때 Artin symbol의 kernel은 $a\equiv 1\pmod{n}$인 양의 유리수 $a$로 생성되는 fractional ideal들로 이루어지며, 여기서 유리수의 합동식은 분모와 분자가 $n$과 서로소일 때 $(\mathbb{Z}/n\mathbb{Z})^\times$에서 생각한 것이다. 

$n=20$인 경우를 보면, $2$ 위에 있는 prime ideal의 inertia group은 $\{1,11\}$이고 $2$는 $(\mathbb{Z}/5\mathbb{Z})^\times$를 생성하므로 decomposition group은 $(\mathbb{Z}/20\mathbb{Z})^\times$ 전체이다. $5$ 위에 있는 prime ideal의 경우 $5\equiv 1\pmod{4}$이므로 inertia group과 decomposition group은 모두 $\{1,9,13,17\}$이다. 이들의 order로부터 [§이차체와 원분체, ⁋예시 7](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#ex7){: data-lid="so41h" }에서의 $(e,f,g)$를 다시 얻는다. 

Quadratic field $\mathbb{K}$에 대해서는 $\Gal(\mathbb{K}/\mathbb{Q})\cong\{\pm 1\}$이고, $p\nmid \Delta_\mathbb{K}$라면 $\left(\frac{\mathbb{K}/\mathbb{Q}}{(p)}\right)$는 $p$가 split completely할 때 $1$, inert일 때 $-1$이다. 즉 이는 $\chi_\mathbb{K}(p)$이다. $D=\lvert\Delta_\mathbb{K}\rvert$에 대하여 $\mathbb{K}\subseteq \mathbb{Q}(\zeta_D)$이므로, [명제 11](#prop11){: data-lid="o16bd" }의 첫째 결과를 [명제 12](#prop12){: data-lid="iy2x8" }에 적용하면 $\chi_\mathbb{K}(p)$는 $\sigma_p$를 $\mathbb{K}$로 제한한 것이고, 이것이 [§이차체와 원분체, ⁋정리 9](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm9){: data-lid="gfwge" }의 내용이다. 

::: 예시 13
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$와 $\mathbb{L}=\mathbb{K}(i)$를 생각하자. $\mathbb{K}$의 모든 place는 $\mathbb{L}$에서 unramified이다. ([§국소체의 확대, ⁋예시 17](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex17){: data-lid="ujega" }) $\Gal(\mathbb{L}/\mathbb{K})$를 $\{\pm 1\}$과 같은 것으로 보고 Artin symbol을 계산하자. 

$\mathbb{L}=\mathbb{K}\cdot \mathbb{Q}(i)$이므로 [명제 11](#prop11){: data-lid="sl61d" }의 둘째 결과를 $\mathbb{Q}(i)/\mathbb{Q}$와 $\mathbb{E}=\mathbb{K}$에 적용할 수 있다. $2$ 위에 있지 않은 $\mathcal{O}_\mathbb{K}$의 ideal $\mathfrak{b}$에 대하여 $N_{\mathbb{K}/\mathbb{Q}}(\mathfrak{b})=(\mathfrak{N}(\mathfrak{b}))$이므로, 

$$\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{b}}\right)=\left(\frac{\mathbb{Q}(i)/\mathbb{Q}}{(\mathfrak{N}(\mathfrak{b}))}\right)=\begin{cases}\phantom{-}1&\text{if $\mathfrak{N}(\mathfrak{b})\equiv 1\pmod{4}$}\\-1&\text{if $\mathfrak{N}(\mathfrak{b})\equiv 3\pmod{4}$}\end{cases}$$

이다. $2$ 위에 있는 유일한 prime ideal $\mathfrak{p}_2=(2,1+\sqrt{-5})$에 대해서는 $\mathbb{L}=\mathbb{K}\cdot \mathbb{Q}(\sqrt{5})$임을 이용하자. $f(\mathfrak{p}_2\mid 2)=1$이고, $5\equiv 1\pmod{4}$이지만 $5\not\equiv 1\pmod{8}$이므로 $2$는 $\mathbb{Q}(\sqrt{5})$에서 inert이다. ([§이차체와 원분체, ⁋정리 2](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm2){: data-lid="fhmlh" }) 따라서 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}_2}\right)=-1$이다. 

이 결과를 $\Cl(\mathbb{K})\cong \mathbb{Z}/2\mathbb{Z}$와 비교하자. ([§Minkowski 이론과 class number, ⁋예시 8](/ko/math/algebraic_number_theory/minkowski_theory#ex8){: data-lid="ix46l" }) $\mathfrak{b}=(a+b\sqrt{-5})$가 principal ideal이고 $2$와 서로소라면 $\mathfrak{N}(\mathfrak{b})=a^2+5b^2$은 홀수이고, 이는 $a,b$ 중 하나만이 홀수라는 뜻이므로 modulo $4$에 대하여 $1$과 합동이다. 따라서 $\mathfrak{b}$의 Artin symbol은 $1$이다. 한편 $\mathfrak{p}_3=(3,1+\sqrt{-5})$는 principal이 아니고 $\mathfrak{N}(\mathfrak{p}_3)=3$이므로 그 Artin symbol은 $-1$이다. $2$ 위에 있지 않은 임의의 non-principal prime ideal $\mathfrak{q}$에 대하여 $\mathfrak{q}\mathfrak{p}_3$은 principal ideal이므로 $\mathfrak{q}$의 Artin symbol은 $-1$이다. $\mathfrak{p}_2$ 또한 principal이 아니므로, $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal이 $\mathbb{L}$에서 split completely하는 것과 principal인 것이 동치이다. 
:::

마지막으로 Galois group이 abelian이 아닌 경우를 살펴보자. 

::: 예시 14
$h=\x^3-\x-1$의 해 $\theta$에 대하여 $\mathbb{M}=\mathbb{Q}(\theta)$라 하고, $h$의 $\mathbb{Q}$ 위에서의 splitting field를 $\mathbb{L}$이라 하자. $h$는 $\mathbb{Q}$에서 해를 갖지 않는 삼차식이므로 irreducible이다. $h$의 discriminant는 $-23$이고 이는 $\mathbb{Q}$에서 제곱이 아니므로 $\Gal(\mathbb{L}/\mathbb{Q})\cong S_3$이고, $\mathbb{L}$은 $\mathbb{Q}(\sqrt{-23})$을 포함한다. $\mathcal{O}_\mathbb{M}=\mathbb{Z}[\theta]$이므로 ([§판별식, ⁋예시 8](/ko/math/algebraic_number_theory/discriminants#ex8){: data-lid="oen93" }) $\mathbb{M}$에서 ramified인 prime은 $23$뿐이고, $\mathbb{L}$은 $\mathbb{M}$을 포함하는 가장 작은 $\mathbb{Q}$의 Galois extension이므로 [따름정리 6](#cor6){: data-lid="aogfk" }에 의하여 $\mathbb{L}$에서 ramified인 prime 또한 $23$뿐이다. 

$p\neq 23$이라 하자. [명제 9](#prop9){: data-lid="gqra4" }와 [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="3j0ps" }에 의하여, $\mathbb{F}_p[\x]$에서 $\overline{h}$의 irreducible factor들의 degree는 $p$ 위에 있는 prime ideal의 Frobenius element를 $h$의 세 해의 permutation으로 보았을 때의 cycle들의 길이이다. $\overline{h}$는 $\mathbb{F}_2[\x]$와 $\mathbb{F}_3[\x]$에서 irreducible이므로 $2$와 $3$의 Frobenius element는 order가 $3$이다. $\mathbb{F}_5[\x]$에서는 

$$\x^3-\x-1=(\x-2)(\x^2+2\x-2)$$

이고 이차식은 irreducible이므로 $5$의 Frobenius element는 transposition이다. $\mathbb{F}_{59}[\x]$에서는 $\x^3-\x-1=(\x-4)(\x-13)(\x-42)$이므로 $59$는 $\mathbb{L}$에서 split completely한다. $\Gal(\mathbb{L}/\mathbb{Q}(\sqrt{-23}))$은 $S_3$의 유일한 order $3$ subgroup이므로, transposition을 $\mathbb{Q}(\sqrt{-23})$으로 제한하면 항등함수가 아니고 order가 $1$이나 $3$인 원소를 제한하면 항등함수이다. 따라서, $\overline{h}$가 $\mathbb{F}_p[\x]$에서 일차식과 irreducible 이차식의 곱인 것은 $p$가 $\mathbb{Q}(\sqrt{-23})$에서 inert인 것과 동치이다. 

이제 $23$ 위에 있는 $\mathbb{L}$의 prime ideal $\mathfrak{P}$를 생각하자. $\mathbb{F}_{23}[\x]$에서 $\x^3-\x-1=(\x-3)(\x-10)^2$이므로 $\mathbb{M}$에는 $23$ 위에 있는 두 prime ideal이 있고, 그 중 하나의 ramification index는 $2$이다. 따라서 $e(\mathfrak{P}\mid 23)$은 짝수이고, $\mathbb{L}$에서 $23$ 위에 있는 prime ideal은 둘 이상이므로 $\lvert D(\mathfrak{P}\mid 23)\rvert\leq 3$이다. 그럼 $D(\mathfrak{P}\mid 23)=I(\mathfrak{P}\mid 23)$은 order $2$의 group이고 $e(\mathfrak{P}\mid 23)=2$이다. $23$은 $\mathbb{Q}(\sqrt{-23})$에서 이미 ramified이므로 $\mathfrak{P}$는 $\mathbb{Q}(\sqrt{-23})$ 위에서 unramified이고, 결국 $\mathbb{L}/\mathbb{Q}(\sqrt{-23})$은 $\mathbb{Q}(\sqrt{-23})$의 모든 place가 unramified인 degree $3$의 cyclic extension이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *Local fields*, Springer, 1979.
