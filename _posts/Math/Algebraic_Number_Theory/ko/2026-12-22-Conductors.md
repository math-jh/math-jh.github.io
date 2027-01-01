---
title: "Conductor와 norm residue symbol"
description: "Abelian extension의 conductor를 상호법칙을 만족하는 가장 작은 modulus로 정의하고, 이를 나누는 place가 정확히 ramified place임을 보인다. Local reciprocity와 norm residue symbol을 도입하여 conductor를 completion에서 계산하고, conductor–discriminant 공식으로 quadratic field의 conductor와 구체적인 ray class field를 구한다."
excerpt: "Conductor, local reciprocity와 norm residue symbol, conductor–discriminant 공식, quadratic field의 conductor"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/conductors
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 15

published: false
---

Number field $\mathbb{K}$의 abelian extension $\mathbb{L}$이 어떤 modulus에 대한 상호법칙을 만족하면 그 배수에 대해서도 상호법칙을 만족한다. 따라서 $\mathbb{L}$에 대한 정보를 가장 효율적으로 담는 것은 가능한 한 작은 modulus이다. 이번 글에서는 이러한 modulus가 유일하게 존재한다는 것을 보인다. 그 finite part에는 ramified prime ideal들이 나타나는데, 각각의 지수는 $\mathbb{L}/\mathbb{K}$ 전체를 보지 않고 completion에서의 extension만으로 계산할 수 있다. 이를 위해 Artin 상호법칙의 local field에 대한 대응물을 살펴본다. 

이번 글에서도 abelian extension은 finite extension을 의미한다. 

## Conductor의 정의

두 modulus $\mathfrak{m},\mathfrak{n}$의 *최대공약수* $\gcd(\mathfrak{m},\mathfrak{n})$은 finite part가 $\mathfrak{m}_0$과 $\mathfrak{n}_0$의 최대공약수이고 real place들의 집합이 $\mathfrak{m}_\infty\cap \mathfrak{n}_\infty$인 modulus이다. 

::: 보조정리 1
$\mathbb{K}$의 modulus $\mathfrak{m},\mathfrak{n}$과 $\mathfrak{g}=\gcd(\mathfrak{m},\mathfrak{n})$에 대하여 $\mathbb{K}^{\mathfrak{g},1}=\mathbb{K}^{\mathfrak{m},1}\mathbb{K}^{\mathfrak{n},1}$이다. 따라서 $\mathcal{P}_\mathbb{K}^\mathfrak{g}=\mathcal{P}_\mathbb{K}^\mathfrak{m}\mathcal{P}_\mathbb{K}^\mathfrak{n}$이다. 
:::
::: 증명
우변이 좌변에 포함되는 것은 자명하다. $\alpha\in \mathbb{K}^{\mathfrak{g},1}$이라 하자. [§Valuation과 완비화, ⁋정리 4](/ko/math/algebraic_number_theory/valuations_and_completions#thm4){: data-lid="55qxu" }에 의하여 다음의 조건들

1. $\mathfrak{p}\mid \mathfrak{m}_0\mathfrak{n}_0$이고 $v_\mathfrak{p}(\mathfrak{m}_0)\leq v_\mathfrak{p}(\mathfrak{n}_0)$이면 $\gamma\in U_\mathfrak{p}^{(v_\mathfrak{p}(\mathfrak{n}_0))}$이다. 
2. $\mathfrak{p}\mid \mathfrak{m}_0\mathfrak{n}_0$이고 $v_\mathfrak{p}(\mathfrak{m}_0)>v_\mathfrak{p}(\mathfrak{n}_0)$이면 $\alpha/\gamma\in U_\mathfrak{p}^{(v_\mathfrak{p}(\mathfrak{m}_0))}$이다. 
3. $v\in \mathfrak{n}_\infty$이면 $\sigma_v(\gamma)>0$이고, $v\in \mathfrak{m}_\infty\setminus \mathfrak{n}_\infty$이면 $\sigma_v(\alpha/\gamma)>0$이다. 

을 만족하는 $\gamma\in \mathbb{K}^\times$가 존재한다. $\gamma\in \mathbb{K}^{\mathfrak{n},1}$과 $\beta=\alpha/\gamma\in \mathbb{K}^{\mathfrak{m},1}$을 보이면 충분하다. 

우선 $\mathfrak{p}$가 첫째 조건을 만족한다 하자. $v_\mathfrak{p}(\mathfrak{m}_0)=0$이면 $\beta$에 대한 조건은 없고, 그렇지 않으면 $v_\mathfrak{p}(\mathfrak{g}_0)=v_\mathfrak{p}(\mathfrak{m}_0)$이므로 $\alpha$와 $\gamma$는 모두 $U_\mathfrak{p}^{(v_\mathfrak{p}(\mathfrak{m}_0))}$에 속하고 $\beta$ 또한 그러하다. $\mathfrak{p}$가 둘째 조건을 만족하는 경우에도 $v_\mathfrak{p}(\mathfrak{g}_0)=v_\mathfrak{p}(\mathfrak{n}_0)$이고, $\beta$와 $\gamma$의 역할을 바꾸어 같은 논증으로 $\gamma$에 대한 조건을 얻는다. Real place에 대해서는 $v\in \mathfrak{m}_\infty\cap \mathfrak{n}_\infty$인 경우만 확인하면 되고, 이 경우 $\sigma_v(\alpha)>0$이고 $\sigma_v(\gamma)>0$이므로 $\sigma_v(\beta)>0$이다. 
:::

::: 명제 2
$\mathbb{K}$의 abelian extension $\mathbb{L}$에 대하여, 다음의 조건

$$\text{$\mathbb{L}/\mathbb{K}$ satisfies the reciprocity law for $\mathfrak{m}$}\iff \mathfrak{f}\mid \mathfrak{m}$$

을 모든 modulus $\mathfrak{m}$에 대하여 만족하는 $\mathbb{K}$의 modulus $\mathfrak{f}$가 유일하게 존재한다. 
:::
::: 증명
$\mathbb{L}/\mathbb{K}$가 상호법칙을 만족하는 modulus들의 집합을 $X$라 하자. $X$는 공집합이 아니고, $X$의 원소의 배수는 다시 $X$에 속한다. 따라서 $X$가 최대공약수에 대하여 닫혀있음을 보이면 충분하다. 그럼 $X$의 원소 중 finite part의 absolute norm이 가장 작고, 그 중 real place의 개수가 가장 작은 $\mathfrak{f}$를 택할 때 임의의 $\mathfrak{m}\in X$에 대하여 $\gcd(\mathfrak{f},\mathfrak{m})=\mathfrak{f}$이기 때문이다. 

$\mathfrak{m},\mathfrak{n}\in X$라 하고 $\mathfrak{g}=\gcd(\mathfrak{m},\mathfrak{n})$이라 하자. $\mathbb{L}$에서 ramified인 prime ideal은 $\mathfrak{m}_0$과 $\mathfrak{n}_0$을 모두 나누므로 $\mathfrak{g}_0$을 나눈다. $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{g}}$를 $\mathcal{I}_\mathbb{K}^\mathfrak{m}$과 $\mathcal{I}_\mathbb{K}^\mathfrak{n}$으로 제한한 것은 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$과 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{n}}$이므로, $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{g}}$는 $\mathcal{P}_\mathbb{K}^\mathfrak{m}$과 $\mathcal{P}_\mathbb{K}^\mathfrak{n}$을 모두 포함한다. 따라서 [보조정리 1](#lem1){: data-lid="b21vt" }에 의하여 이는 $\mathcal{P}_\mathbb{K}^\mathfrak{g}$를 포함하고, $\mathfrak{g}\in X$이다. 
:::

::: 정의 3
[명제 2](#prop2){: data-lid="kdyn2" }의 $\mathfrak{f}$를 $\mathbb{L}/\mathbb{K}$의 *conductor*라 부르고 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$로 적는다. 
:::

[§존재정리와 분류정리, ⁋명제 10](/ko/math/algebraic_number_theory/existence_theorem#prop10){: data-lid="m15tr" }에 의하여 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}\mid \mathfrak{m}$인 것은 $\mathbb{L}\subseteq \mathbb{K}(\mathfrak{m})$인 것과 동치이다. 즉 conductor는 $\mathbb{L}$을 포함하는 ray class field를 모두 알려준다. $\mathbb{L}\subseteq \mathbb{K}(\mathfrak{m})\cap \mathbb{K}(\mathfrak{n})$인 것은 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$가 $\mathfrak{m}$과 $\mathfrak{n}$을 모두 나누는 것과 동치이므로 

$$\mathbb{K}(\mathfrak{m})\cap \mathbb{K}(\mathfrak{n})=\mathbb{K}(\gcd(\mathfrak{m},\mathfrak{n}))\tag{1}$$

이고, $\mathbb{L}_1\mathbb{L}_2\subseteq \mathbb{K}(\mathfrak{m})$인 것은 $\mathbb{L}_1,\mathbb{L}_2\subseteq \mathbb{K}(\mathfrak{m})$인 것과 동치이므로 $\mathfrak{f}_{\mathbb{L}_1\mathbb{L}_2/\mathbb{K}}=\lcm(\mathfrak{f}_{\mathbb{L}_1/\mathbb{K}},\mathfrak{f}_{\mathbb{L}_2/\mathbb{K}})$이다. 

::: 정리 4
$\mathbb{K}$의 finite place 또는 real place $v$가 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$를 나누는 것은, $v$가 $\mathbb{L}$에서 ramified인 것과 동치이다. 
:::
::: 증명
[§Artin 상호법칙, ⁋정리 2](/ko/math/algebraic_number_theory/artin_reciprocity#thm2){: data-lid="p42od" }의 첫째 결과에 의하여, 정확히 $\mathbb{L}$에서 ramified인 place들로 나누어지는 modulus $\mathfrak{m}$에 대하여 $\mathbb{L}/\mathbb{K}$가 상호법칙을 만족한다. $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}\mid \mathfrak{m}$이므로 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$를 나누는 place는 ramified이다. 

거꾸로 $\mathfrak{f}=\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$라 하면 $\mathbb{L}/\mathbb{K}$는 $\mathfrak{f}$에 대한 상호법칙을 만족하므로, 정의에 의하여 ramified prime ideal은 $\mathfrak{f}_0$을 나눈다. 또 $\mathbb{L}$은 $\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{f}}$의 class field이므로, [§존재정리와 분류정리, ⁋정리 7](/ko/math/algebraic_number_theory/existence_theorem#thm7){: data-lid="zw62l" }에 의하여 ramified real place는 $\mathfrak{f}_\infty$에 속한다. 
:::

::: 예시 5
$n\geq 3$이 $n\not\equiv 2\pmod{4}$를 만족한다 하고 $\mathbb{L}=\mathbb{Q}(\zeta_n)$이라 하자. $\mathbb{Q}((m)\infty)=\mathbb{Q}(\zeta_m)$이므로 ([§존재정리와 분류정리, ⁋예시 11](/ko/math/algebraic_number_theory/existence_theorem#ex11){: data-lid="defzq" }) $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}$는 $(n)\infty$를 나눈다. $\infty$는 $\mathbb{L}$에서 ramified이므로 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}=(m)\infty$, $m\mid n$이고, $\mathbb{L}\subseteq \mathbb{Q}(\zeta_m)$으로부터 $\varphi(m)=\varphi(n)$이다. $m\mid n$이고 $m\neq n$이면서 $\varphi(m)=\varphi(n)$인 것은 $m$이 홀수이고 $n=2m$인 경우뿐이므로 $m=n$이다. 즉 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}=(n)\infty$이다. 

$\mathbb{E}$가 $\mathbb{Q}(\zeta_9)$에서의 $\{\sigma_1,\sigma_{-1}\}$의 fixed field라 하면, $\mathbb{E}/\mathbb{Q}$는 $(9)$에 대한 상호법칙을 만족하지만 $(3)\infty$에 대한 상호법칙은 만족하지 않는다. ([§Artin 상호법칙, ⁋예시 4](/ko/math/algebraic_number_theory/artin_reciprocity#ex4){: data-lid="eckim" }) 따라서 $\mathfrak{f}_{\mathbb{E}/\mathbb{Q}}=(9)$이다. 
:::

일반적으로 $\mathbb{L}/\mathbb{Q}$가 abelian extension이고 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}$의 finite part가 $(f)$라면, $\mathbb{L}\subseteq \mathbb{Q}(\zeta_m)$인 것과 $f\mid m$인 것이 동치이다. 즉 $f$는 [§존재정리와 분류정리, ⁋따름정리 12](/ko/math/algebraic_number_theory/existence_theorem#cor12){: data-lid="n2fww" }에서 택할 수 있는 $m$의 최솟값이고, 가능한 $m$은 모두 그 배수이다. 

## Norm residue symbol

$\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$의 $\mathfrak{p}$에서의 지수를 계산하기 위해서는 $\mathfrak{p}$가 ramified인 경우에도 $\mathfrak{p}$에서의 정보를 담는 대상이 필요하다. Artin symbol은 이러한 $\mathfrak{p}$에서 정의되지 않지만, ideal 대신 $\mathbb{K}_\mathfrak{p}^\times$의 원소를 사용하면 이를 대신할 homomorphism을 얻는다. 

::: 정리 6 (Local reciprocity)
Number field $\mathbb{K}$의 finite place $\mathfrak{p}$와 $\mathbb{K}_\mathfrak{p}$의 algebraic closure를 고정하자. $\mathbb{K}_\mathfrak{p}$의 각각의 abelian extension $\mathbb{E}$에 대하여 surjective homomorphism

$$(-,\mathbb{E}/\mathbb{K}_\mathfrak{p}):\mathbb{K}_\mathfrak{p}^\times\rightarrow\Gal(\mathbb{E}/\mathbb{K}_\mathfrak{p})$$

를 다음의 세 조건을 만족하도록 정의하는 유일한 방법이 존재한다. 

1. $(-,\mathbb{E}/\mathbb{K}_\mathfrak{p})$의 kernel은 $N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(\mathbb{E}^\times)$이다. 
2. $\mathbb{E}\subseteq \mathbb{E}'$이라면 $(a,\mathbb{E}'/\mathbb{K}_\mathfrak{p})\vert_\mathbb{E}=(a,\mathbb{E}/\mathbb{K}_\mathfrak{p})$이다. 
3. $\mathbb{E}/\mathbb{K}_\mathfrak{p}$가 unramified이고 $\varphi\in\Gal(\mathbb{E}/\mathbb{K}_\mathfrak{p})$가 residue field에 $x\mapsto x^{\mathfrak{N}(\mathfrak{p})}$로 작용하는 원소라면 $(a,\mathbb{E}/\mathbb{K}_\mathfrak{p})=\varphi^{v_\mathfrak{p}(a)}$이다. 
:::

우리는 이 정리를 증명하지 않고 사용한다. $(a,\mathbb{E}/\mathbb{K}_\mathfrak{p})$를 *norm residue symbol*이라 부른다. 첫째 조건에 의하여 이는 다음의 isomorphism

$$\mathbb{K}_\mathfrak{p}^\times/N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(\mathbb{E}^\times)\cong\Gal(\mathbb{E}/\mathbb{K}_\mathfrak{p})$$

을 정의한다. [§Artin 상호법칙, ⁋정리 2](/ko/math/algebraic_number_theory/artin_reciprocity#thm2){: data-lid="53d52" }와 비교하면 ideal들의 group이 $\mathbb{K}_\mathfrak{p}^\times$로, norm들의 group이 $N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(\mathbb{E}^\times)$로 바뀌었고, modulus에 대한 조건은 나타나지 않는다. 

Real place $v$에 대해서는 $N_{\mathbb{C}/\mathbb{R}}(\mathbb{C}^\times)=\mathbb{R}_{>0}$이므로, $a<0$일 때 $(a,\mathbb{C}/\mathbb{R})$을 복소켤레로, $a>0$일 때 항등함수로 정의하면 같은 isomorphism을 얻는다. $\mathbb{E}=\mathbb{K}_v$인 경우에는 $(-,\mathbb{E}/\mathbb{K}_v)=1$이다. 

이제 $\mathbb{L}/\mathbb{K}$를 number field의 abelian extension이라 하자. $\mathbb{K}$의 place $v$와 그 위에 있는 $w$에 대하여 $\Gal(\mathbb{L}_w/\mathbb{K}_v)$는 $D(w\mid v)$와 같은 것이므로 ([§분해군과 Frobenius, ⁋정리 2](/ko/math/algebraic_number_theory/frobenius_elements#thm2){: data-lid="ya3vp" }), $\alpha\in \mathbb{K}^\times$에 대하여 

$$(\alpha,\mathbb{L}/\mathbb{K})_v=(\alpha,\mathbb{L}_w/\mathbb{K}_v)\in D(w\mid v)\subseteq\Gal(\mathbb{L}/\mathbb{K})$$

로 정의한다. 여기서 $(-,\mathbb{L}_w/\mathbb{K}_v)$는 $\mathbb{L}_w$에서 $\mathbb{K}_v$의 algebraic closure로의 $\mathbb{K}_v$-embedding의 image $\mathbb{E}$에 대한 norm residue symbol을 옮긴 것이고, $\Gal(\mathbb{E}/\mathbb{K}_v)$가 abelian group이므로 embedding의 선택에 의존하지 않는다. $\mathbb{L}_{\sigma w}$의 image 또한 $\mathbb{E}$이므로, $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$가 정의하는 isomorphism $\mathbb{L}_w\cong \mathbb{L}_{\sigma w}$는 norm residue symbol을 $\sigma$에 의한 conjugation으로 옮기고 $\Gal(\mathbb{L}/\mathbb{K})$는 abelian group이므로, 이는 $w$의 선택에 의존하지 않는다. $v$가 $\mathbb{L}$에서 unramified인 prime ideal $\mathfrak{p}$로 주어진다면, [정리 6](#thm6){: data-lid="4oeyc" }의 셋째 조건에 의하여 

$$(\alpha,\mathbb{L}/\mathbb{K})_\mathfrak{p}=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}}\right)^{v_\mathfrak{p}(\alpha)}\tag{2}$$

이다. 특히 $\alpha$를 고정하면 유한 개를 제외한 모든 $v$에 대하여 $(\alpha,\mathbb{L}/\mathbb{K})_v=1$이다. 

::: 정리 7 (Product formula)
Number field의 abelian extension $\mathbb{L}/\mathbb{K}$와 $\alpha\in \mathbb{K}^\times$에 대하여 

$$\prod_v(\alpha,\mathbb{L}/\mathbb{K})_v=1$$

이다. 
:::

[§Valuation과 완비화, ⁋정리 14](/ko/math/algebraic_number_theory/valuations_and_completions#thm14){: data-lid="mqi81" }와 마찬가지로, 이는 서로 다른 completion에서 얻은 값들 사이의 관계식이다. 이 정리 또한 증명하지 않고 사용한다. $\mathbb{L}$에서 ramified인 prime ideal이 모두 $\mathfrak{m}_0$을 나눈다 하고 $\alpha\in \mathbb{K}^\mathfrak{m}$이라 하자. 식 (2)에 의하여 $\mathfrak{m}_0$을 나누지 않는 prime ideal들에 대한 곱은 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(\alpha \mathcal{O}_\mathbb{K})$이므로, [정리 7](#thm7){: data-lid="n3k2v" }은 다음의 식

$$\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(\alpha \mathcal{O}_\mathbb{K})=\prod_{\mathfrak{p}\mid \mathfrak{m}_0}(\alpha,\mathbb{L}/\mathbb{K})_\mathfrak{p}^{-1}\prod_{v\mid\infty}(\alpha,\mathbb{L}/\mathbb{K})_v^{-1}\tag{3}$$

과 같다. 즉 $\alpha \mathcal{O}_\mathbb{K}$의 Artin symbol은 $\mathfrak{m}_0$을 나누는 prime ideal과 infinite place에서의 $\alpha$에 의해 결정된다. $\alpha$가 이들 각각의 place에서 norm이기만 하면 우변은 $1$이다. $m=[\mathbb{L}_w:\mathbb{K}_\mathfrak{p}]$이라 하면 $\mathbb{K}_\mathfrak{p}^\times$의 원소의 $m$제곱은 norm이고, $1$에 충분히 가까운 $\mathbb{K}_\mathfrak{p}$의 원소는 $m$제곱이다. ([§Valuation과 완비화, ⁋명제 11](/ko/math/algebraic_number_theory/valuations_and_completions#prop11){: data-lid="6tsm7" }) 따라서 $\mathfrak{m}_0$의 지수들을 충분히 크게 잡고 ramified인 real place를 모두 $\mathfrak{m}_\infty$에 넣으면 $\alpha\in \mathbb{K}^{\mathfrak{m},1}$이 이를 보장해 준다. 이것이 Artin 상호법칙에서 modulus가 필요한 이유이다. 

::: 예시 8
$p^r\geq 3$이라 하고 $\mathbb{L}=\mathbb{Q}(\zeta_{p^r})$이라 하자. $\mathbb{L}$에서 ramified인 place는 $p$와 $\infty$뿐이고, $p$는 totally ramified이므로 $\Gal(\mathbb{Q}_p(\zeta_{p^r})/\mathbb{Q}_p)$는 $\Gal(\mathbb{L}/\mathbb{Q})\cong(\mathbb{Z}/p^r\mathbb{Z})^\times$ 전체이다. 

$u$가 $p$와 서로소인 양의 정수라면 $\infty$에서의 norm residue symbol은 $1$이고 $\psi_{\mathbb{L}/\mathbb{Q},(p)}((u))=\sigma_u$이므로, 식 (3)으로부터 $(u,\mathbb{L}/\mathbb{Q})_p=\sigma_u^{-1}$이다. $\alpha=p$에 [정리 7](#thm7){: data-lid="pqyuj" }을 적용하면 $p$를 제외한 모든 place에서의 값이 $1$이므로 $(p,\mathbb{L}/\mathbb{Q})_p=1$이다. [§Valuation과 완비화, ⁋명제 11](/ko/math/algebraic_number_theory/valuations_and_completions#prop11){: data-lid="f1gb2" }에 의하여 충분히 큰 $N$에 대한 $U_p^{(N)}$의 원소는 모두 $[\mathbb{L}:\mathbb{Q}]$제곱이고, 이들은 norm이다. 따라서 $\mathbb{Z}_p^\times$의 임의의 원소의 norm residue symbol은 modulo $p^N$으로 합동인 양의 정수의 것과 같고, 임의의 $k\in \mathbb{Z}$와 $u\in \mathbb{Z}_p^\times$에 대하여 

$$(p^ku,\mathbb{Q}_p(\zeta_{p^r})/\mathbb{Q}_p)=\sigma_{u^{-1}}$$

이다. 여기서 우변은 $u^{-1}$의 $(\mathbb{Z}/p^r\mathbb{Z})^\times$에서의 image에 대응되는 원소이다. 그럼 [정리 6](#thm6){: data-lid="he3n2" }의 첫째 조건에 의하여 $\mathbb{Q}_p(\zeta_{p^r})$에서의 norm들의 group은 $p^\mathbb{Z}\times U_p^{(r)}$이다. 실제로 $p=N_{\mathbb{Q}_p(\zeta_{p^r})/\mathbb{Q}_p}(1-\zeta_{p^r})$이다. 
:::

이 예시에서 $\mathbb{Q}_p(\zeta_{p^r})/\mathbb{Q}_p$의 norm들의 group이 포함하는 $U_p^{(n)}$ 중 가장 큰 것은 $U_p^{(r)}$이고, $r$은 $\mathfrak{f}_{\mathbb{Q}(\zeta_{p^r})/\mathbb{Q}}=(p^r)\infty$에서의 $p$의 지수이다. 

## Local conductor

::: 정의 9
$\mathbb{K}_\mathfrak{p}$의 abelian extension $\mathbb{E}$에 대하여, $U_\mathfrak{p}^{(n)}\subseteq N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(\mathbb{E}^\times)$인 가장 작은 정수 $n\geq 0$을 $\mathbb{E}/\mathbb{K}_\mathfrak{p}$의 *conductor exponent*라 부르고, $\mathfrak{f}_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}=\mathfrak{p}^n$을 $\mathbb{E}/\mathbb{K}_\mathfrak{p}$의 *conductor*라 부른다. 
:::

이러한 $n$은 존재한다. $m=[\mathbb{E}:\mathbb{K}_\mathfrak{p}]$이라 하면 $b\in \mathbb{K}_\mathfrak{p}^\times$에 대하여 $N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(b)=b^m$이고, [§Valuation과 완비화, ⁋명제 11](/ko/math/algebraic_number_theory/valuations_and_completions#prop11){: data-lid="b30g1" }에 의하여 충분히 큰 $n$에 대한 $U_\mathfrak{p}^{(n)}$의 원소는 모두 $m$제곱이기 때문이다. 

::: 명제 10
$\mathbb{K}_\mathfrak{p}$의 abelian extension $\mathbb{E}$의 conductor exponent를 $n$이라 하자. 그럼 $n=0$인 것과 $\mathbb{E}/\mathbb{K}_\mathfrak{p}$가 unramified인 것이 동치이고, $n\leq 1$인 것과 $\mathbb{E}/\mathbb{K}_\mathfrak{p}$가 tamely ramified인 것이 동치이다. 
:::
::: 증명
$e,f$를 $\mathbb{E}/\mathbb{K}_\mathfrak{p}$의 ramification index와 residue degree, $\mathcal{N}=N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(\mathbb{E}^\times)$라 하자. [정리 6](#thm6){: data-lid="r738i" }에 의하여 $[\mathbb{K}_\mathfrak{p}^\times:\mathcal{N}]=ef$이다. $\mathfrak{P}$가 $\mathbb{E}$의 valuation ring의 maximal ideal이라면 $x\in \mathbb{E}^\times$에 대하여 $v_\mathfrak{p}(N_{\mathbb{E}/\mathbb{K}_\mathfrak{p}}(x))=f\cdot v_\mathfrak{P}(x)$이므로 ([§Different와 분기, ⁋명제 3](/ko/math/algebraic_number_theory/different_and_ramification#prop3){: data-lid="s457h" }), $v_\mathfrak{p}$는 $\mathbb{K}_\mathfrak{p}^\times/\mathcal{N}$에서 $\mathbb{Z}/f\mathbb{Z}$로의 surjective homomorphism을 정의한다. 그 kernel은 $\mathcal{O}_\mathfrak{p}^\times/(\mathcal{O}_\mathfrak{p}^\times\cap \mathcal{N})$이므로 

$$[\mathcal{O}_\mathfrak{p}^\times:\mathcal{O}_\mathfrak{p}^\times\cap \mathcal{N}]=e$$

이다. 첫째 주장은 이로부터 자명하다. 

$\mathcal{O}_\mathbb{K}/\mathfrak{p}$의 characteristic을 $p$라 하자. $n\leq 1$이라면 $e$는 $[\mathcal{O}_\mathfrak{p}^\times:U_\mathfrak{p}^{(1)}]=\mathfrak{N}(\mathfrak{p})-1$의 약수이므로 $p\nmid e$이다. 거꾸로 $p\nmid e$라 하자. $n\geq 1$이라 해도 좋고, 그럼 $U_\mathfrak{p}^{(1)}$의 $\mathcal{O}_\mathfrak{p}^\times/(\mathcal{O}_\mathfrak{p}^\times\cap \mathcal{N})$에서의 image는 $U_\mathfrak{p}^{(1)}/U_\mathfrak{p}^{(n)}$의 quotient이다. 이 group의 order는 $p$의 거듭제곱이고 ([§Valuation과 완비화, ⁋명제 11](/ko/math/algebraic_number_theory/valuations_and_completions#prop11){: data-lid="i8mh8" }) $e$와 서로소이므로 image는 자명하다. 즉 $U_\mathfrak{p}^{(1)}\subseteq \mathcal{N}$이고 $n\leq 1$이다. 
:::

이제 $\mathbb{L}/\mathbb{K}$의 conductor를 local conductor들로부터 복원하자. 

::: 정리 11
Number field의 abelian extension $\mathbb{L}/\mathbb{K}$에 대하여, $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$의 finite part는 

$$\prod_\mathfrak{p}\mathfrak{f}_{\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p}}$$

이다. 여기서 $\mathfrak{P}$는 $\mathfrak{p}$ 위에 있는 임의의 prime ideal이다. 
:::
::: 증명
$\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p}$의 conductor exponent를 $n_\mathfrak{p}$라 하자. [명제 10](#prop10){: data-lid="rcuop" }에 의하여 $n_\mathfrak{p}>0$인 것과 $\mathfrak{p}$가 $\mathbb{L}$에서 ramified인 것이 동치이므로 주어진 곱은 잘 정의된다. 

$\mathfrak{m}_0=\prod_\mathfrak{p}\mathfrak{p}^{n_\mathfrak{p}}$이고 $\mathfrak{m}_\infty$가 $\mathbb{L}$에서 ramified인 real place들의 집합인 modulus $\mathfrak{m}$을 생각하고, $\alpha\in \mathbb{K}^{\mathfrak{m},1}$이라 하자. $\mathfrak{p}\mid \mathfrak{m}_0$이면 $\alpha\in U_\mathfrak{p}^{(n_\mathfrak{p})}$이므로 $(\alpha,\mathbb{L}/\mathbb{K})_\mathfrak{p}=1$이다. $v\in \mathfrak{m}_\infty$이면 $\sigma_v(\alpha)>0$이고, 나머지 infinite place는 unramified이므로 모든 $v\mid\infty$에 대하여 $(\alpha,\mathbb{L}/\mathbb{K})_v=1$이다. 따라서 식 (3)에 의하여 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}(\alpha \mathcal{O}_\mathbb{K})=1$이고, $\mathbb{L}/\mathbb{K}$는 $\mathfrak{m}$에 대한 상호법칙을 만족한다. 즉 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}\mid \mathfrak{m}$이다. 

거꾸로 $\mathfrak{f}=\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$라 하고 $n=v_\mathfrak{p}(\mathfrak{f}_0)$이라 하자. $n_\mathfrak{p}\leq n$을 보이면 된다. $n=0$이면 $\mathfrak{p}$는 unramified이므로 $n_\mathfrak{p}=0$이다. $n\geq 1$이라 하고 $u\in U_\mathfrak{p}^{(n)}$이라 하자. 충분히 큰 $N\geq n$에 대하여 $U_\mathfrak{p}^{(N)}$과, $\mathfrak{f}_0$을 나누는 다른 prime ideal $\mathfrak{q}$에 대한 $U_\mathfrak{q}^{(N)}$의 원소는 모두 $\mathbb{L}$의 대응되는 completion에서의 norm이다. 필요하다면 $N$을 더 크게 하여 $N\geq v_\mathfrak{q}(\mathfrak{f}_0)$이라 하자. [§Valuation과 완비화, ⁋정리 4](/ko/math/algebraic_number_theory/valuations_and_completions#thm4){: data-lid="n7hwm" }에 의하여 $\alpha/u\in U_\mathfrak{p}^{(N)}$이고, 각각의 $\mathfrak{q}$에 대하여 $\alpha\in U_\mathfrak{q}^{(N)}$이며, 모든 real embedding에서 양수인 $\alpha\in \mathbb{K}^\times$가 존재한다. 그럼 $\alpha\in \mathbb{K}^{\mathfrak{f},1}$이므로 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{f}}(\alpha \mathcal{O}_\mathbb{K})=1$이고, $\mathfrak{q}$와 infinite place에서의 $\alpha$의 norm residue symbol은 모두 $1$이다. 따라서 식 (3)에 의하여 

$$(u,\mathbb{L}_\mathfrak{P}/\mathbb{K}_\mathfrak{p})=(\alpha,\mathbb{L}/\mathbb{K})_\mathfrak{p}=1$$

이고, $u$는 norm이다. 즉 $U_\mathfrak{p}^{(n)}$의 모든 원소는 norm이므로 $n_\mathfrak{p}\leq n$이다. 
:::

따라서 $v_\mathfrak{p}(\mathfrak{f}_{\mathbb{L}/\mathbb{K}})=1$인 것은 $\mathfrak{p}$가 $\mathbb{L}$에서 ramified이고 tamely ramified인 것과 동치이고, 지수가 $2$ 이상인 것은 wildly ramified인 것과 동치이다. 

::: 예시 12
$\mathbb{L}=\mathbb{Q}(\sqrt{-5})$라 하자. $\mathbb{L}$에서 ramified인 place는 $2,5,\infty$이다. $5$는 tamely ramified이므로 지수는 $1$이다. $\mathbb{E}=\mathbb{Q}_2(\sqrt{-5})$에서의 norm은 $x^2+5y^2$ ($x,y\in \mathbb{Q}_2$)의 꼴이다. [명제 10](#prop10){: data-lid="5ohn7" }의 증명에 의하여 $\mathbb{Z}_2^\times$에 속하는 norm들의 group $\mathcal{N}_0$은 $\mathbb{Z}_2^\times$의 index $2$ subgroup이고, 이는 $U_2^{(3)}=(\mathbb{Z}_2^\times)^2$을 포함하므로 modulo $8$로 결정된다. $1^2+5\cdot 2^2=21\equiv 5\pmod{8}$이므로 $\mathcal{N}_0=\{u\mid u\equiv 1,5\pmod{8}\}=U_2^{(2)}$이고, 지수는 $2$이다. 따라서 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}=(2^2\cdot 5)\infty=(20)\infty$이다. 

같은 방법으로 $\mathbb{Q}_2$의 ramified quadratic extension의 conductor를 모두 구할 수 있다. 각각의 $d$에 대하여 $\mathbb{Q}_2(\sqrt{d})$에서의 norm $x^2-dy^2$ 중 하나를 찾으면 

$$\begin{array}{ccccccc}d&-1&-5&2&10&-2&-10\\\hline \text{a unit norm}&5&21&-1&-9&3&11\\\text{unit norms mod $8$}&\{1,5\}&\{1,5\}&\{1,7\}&\{1,7\}&\{1,3\}&\{1,3\}\\\text{conductor exponent}&2&2&3&3&3&3\end{array}$$

이다. 뒤의 네 경우 $5$는 norm이 아니므로 $U_2^{(2)}$는 norm들의 group에 포함되지 않는다. 이 지수들은 [§국소체의 확대, ⁋예시 16](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex16){: data-lid="zjrnc" }에서의 discriminant의 $2$의 지수와 같다. 
:::

## Conductor–discriminant 공식

[예시 12](#ex12){: data-lid="0rbas" }의 마지막 관찰은 일반적으로 성립하는 다음 공식의 특수한 경우이다. $\mathbb{L}/\mathbb{K}$가 abelian extension이고 $G=\Gal(\mathbb{L}/\mathbb{K})$라 하자. $\chi\in\widehat{G}$, 즉 homomorphism $\chi:G\rightarrow \mathbb{C}^\times$에 대하여 $\ker\chi$의 fixed field를 $\mathbb{L}_\chi$로 적고, $\mathbb{L}_\chi/\mathbb{K}$의 conductor의 finite part를 $\mathfrak{f}(\chi)$로 적자. 

::: 정리 13 (Conductor–discriminant 공식)
Number field의 abelian extension $\mathbb{L}/\mathbb{K}$와 $G=\Gal(\mathbb{L}/\mathbb{K})$에 대하여 

$$\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=\prod_{\chi\in\widehat{G}}\mathfrak{f}(\chi)$$

이다. 
:::

이 공식은 증명하지 않고 사용한다. 항상 $1$인 character에 대해서는 $\mathbb{L}_\chi=\mathbb{K}$이므로 $\mathfrak{f}(\chi)=\mathcal{O}_\mathbb{K}$이다. $[\mathbb{L}:\mathbb{K}]$가 소수 $\ell$이라면 나머지 $\ell-1$개의 character는 모두 $\mathbb{L}_\chi=\mathbb{L}$을 만족하므로, $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$의 finite part를 $\mathfrak{f}_0$이라 하면 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=\mathfrak{f}_0^{\ell-1}$이다. $\ell=2$이고 $\mathbb{K}=\mathbb{Q}$인 경우 이는 다음과 같다. 

::: 따름정리 14
Quadratic field $\mathbb{L}$에 대하여 $D=\lvert\Delta_\mathbb{L}\rvert$라 하자. $\mathbb{L}$이 real quadratic field이면 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}=(D)$이고, imaginary quadratic field이면 $\mathfrak{f}_{\mathbb{L}/\mathbb{Q}}=(D)\infty$이다. 
:::
::: 증명
$\mathfrak{d}_{\mathbb{L}/\mathbb{Q}}=(\Delta_\mathbb{L})$이므로 finite part는 위의 논의에서 나온다. $\infty$가 $\mathbb{L}$에서 ramified인 것은 $\mathbb{L}$이 imaginary quadratic field인 것과 동치이므로 나머지는 [정리 4](#thm4){: data-lid="52e5m" }이다. 
:::

따라서 [§이차체와 원분체, ⁋명제 8](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#prop8){: data-lid="9zh8n" }에서 $\mathbb{L}\subseteq \mathbb{Q}(\zeta_D)$라 한 것은 최선의 결과이고, $\mathbb{L}\subseteq \mathbb{Q}(\zeta_m)$인 것은 $D\mid m$인 것과 동치이다. 가령 $\mathbb{Q}(\sqrt{5})\subseteq \mathbb{Q}(\zeta_5)$이지만, $\mathbb{Q}(\sqrt{3})$을 포함하는 가장 작은 cyclotomic field는 $\mathbb{Q}(\zeta_{12})$이고 $\mathbb{Q}(\sqrt{-2})$를 포함하는 가장 작은 cyclotomic field는 $\mathbb{Q}(\zeta_8)$이다. 

::: 예시 15
$\mathbb{L}=\mathbb{Q}(\zeta_9)$라 하자. $(\mathbb{Z}/9\mathbb{Z})^\times$의 여섯 character 중 $(\mathbb{Z}/3\mathbb{Z})^\times$를 지나는 것은 항상 $1$인 것과 $\mathbb{L}_\chi=\mathbb{Q}(\sqrt{-3})$인 것의 두 개이고, 이들에 대한 $\mathfrak{f}(\chi)$는 $(1)$과 $(3)$이다. 나머지 네 개의 $\mathbb{L}_\chi$는 $\mathbb{Q}(\zeta_3)$에 포함되지 않으므로 $\mathfrak{f}(\chi)=(9)$이다. 따라서 [정리 13](#thm13){: data-lid="5jl31" }의 우변은 $(3\cdot 9^4)=(3^9)$이고, 이는 [§이차체와 원분체, ⁋명제 3](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#prop3){: data-lid="nrapv" }의 $\lvert\Delta_{\mathbb{Q}(\zeta_9)}\rvert=3^{3(2\cdot 3-2-1)}=3^9$과 일치한다. [예시 5](#ex5){: data-lid="s0c7r" }의 $\mathbb{E}$에 대해서는 $\lvert\Delta_\mathbb{E}\rvert=9^2=81$이다. 

$\mathbb{K}=\mathbb{Q}(\zeta_3)$, $\mathbb{L}=\mathbb{K}(\sqrt[3]{2})$라 하자. $\mathbb{L}=\mathbb{K}((6))$이므로 ([§존재정리와 분류정리, ⁋예시 14](/ko/math/algebraic_number_theory/existence_theorem#ex14){: data-lid="0v26b" }) $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$는 $(6)=(2)(\lambda)^2$의 약수이다. $2\lambda$의 absolute norm은 $12$이고 $\mathcal{O}_\mathbb{K}$의 서로 다른 두 unit의 차의 absolute norm은 $4$ 이하이므로, unit들은 modulo $2\lambda$로 모두 다르고 $h_{(2\lambda)}=\varphi((2\lambda))/6=3\cdot 2/6=1$이다. 같은 방식으로 $h_{(3)}=6/6=1$이다. 즉 $\mathbb{K}((2\lambda))=\mathbb{K}((3))=\mathbb{K}$이므로 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$는 $(2\lambda)$나 $(3)$을 나눌 수 없다. $(6)$이 아닌 $(6)$의 약수는 모두 이들 중 하나를 나누므로 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}=(6)$이고, [정리 13](#thm13){: data-lid="j63sl" }에 의하여 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=(36)$이다. [§Different와 분기, ⁋따름정리 12](/ko/math/algebraic_number_theory/different_and_ramification#cor12){: data-lid="r5p34" }를 사용하면 $\lvert\Delta_\mathbb{L}\rvert=3^3\cdot 36^2=2^4\cdot 3^7$을 얻는다. 
:::

거꾸로 discriminant를 알면 conductor의 상한을 얻을 수 있고, 이는 주어진 field가 ray class field라는 것을 보이는 데에 유용하다. 

::: 예시 16
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$이고 $\mathfrak{m}=(2)$라 하자. $\Cl_\mathfrak{m}(\mathbb{K})$는 order $4$의 cyclic group이므로 ([§Ray class group, ⁋예시 7](/ko/math/algebraic_number_theory/ray_class_groups#ex7){: data-lid="ww4nv" }) $\mathbb{K}((2))$는 $\mathbb{K}$의 degree $4$ cyclic extension이다. $\varepsilon=(1+\sqrt{5})/2$에 대하여 

$$\mathbb{K}((2))=\mathbb{Q}(i,\sqrt{\varepsilon})$$

임을 보이자. 

$\mathbb{E}=\mathbb{K}(i)=\mathbb{Q}(i,\sqrt{5})$라 하고 $\mathbb{L}=\mathbb{E}(\sqrt{\varepsilon})$이라 하자. $\Gal(\mathbb{E}/\mathbb{K})$의 generator $\tau$는 $i$와 $\sqrt{5}$를 각각 $-i$와 $-\sqrt{5}$로 보내므로 $\tau(\varepsilon)=-\varepsilon^{-1}=(i/\sqrt{\varepsilon})^2$이다. 따라서 $\mathbb{L}/\mathbb{K}$는 Galois extension이고, $\tau$의 $\mathbb{L}$로의 임의의 extension $\widetilde{\tau}$는 $s\in\{\pm 1\}$에 대하여 $\widetilde{\tau}(\sqrt{\varepsilon})=si/\sqrt{\varepsilon}$을 만족한다. 그럼 $s$의 값에 관계없이 

$$\widetilde{\tau}^2(\sqrt{\varepsilon})=\frac{s\tau(i)}{\widetilde{\tau}(\sqrt{\varepsilon})}=\frac{-si\sqrt{\varepsilon}}{si}=-\sqrt{\varepsilon}$$

이다. 즉 $\widetilde{\tau}$의 order는 $4$이고, $[\mathbb{L}:\mathbb{K}]\leq 4$이므로 $\mathbb{L}/\mathbb{K}$는 $\widetilde{\tau}$로 생성되는 degree $4$ cyclic extension이다. 

이제 $\mathfrak{d}_{\mathbb{L}/\mathbb{E}}\mid(2)$임을 보이자. $\sqrt{\varepsilon}$의 minimal polynomial $\x^2-\varepsilon$의 discriminant는 $4\varepsilon$이므로 이를 위해서는 다른 원소가 필요하다. $(\varepsilon^2+\sqrt{\varepsilon})/(1-i)$의 minimal polynomial은 $\mathcal{O}_\mathbb{E}[\x]$의 polynomial 

$$g=\x^2-(1+i)\varepsilon^2\x+i\varepsilon^2$$

이다. $g$의 discriminant는, $\varepsilon^2=\varepsilon+1$과 $\varepsilon^2-2=\varepsilon-1=\varepsilon^{-1}$을 이용하면 

$$(1+i)^2\varepsilon^4-4i\varepsilon^2=2i\varepsilon^2(\varepsilon^2-2)=2i\varepsilon=(1+i)^2\varepsilon$$

이다. 따라서 $g$의 해는 $\mathbb{L}$을 생성하고, $\mathfrak{d}_{\mathbb{L}/\mathbb{E}}$는 $2i\varepsilon \mathcal{O}_\mathbb{E}=2\mathcal{O}_\mathbb{E}$를 나눈다. $\mathfrak{d}_{\mathbb{E}/\mathbb{K}}=\mathcal{O}_\mathbb{K}$이므로 ([§Different와 분기, ⁋예시 13](/ko/math/algebraic_number_theory/different_and_ramification#ex13){: data-lid="i2j6b" }) [§Different와 분기, ⁋따름정리 12](/ko/math/algebraic_number_theory/different_and_ramification#cor12){: data-lid="g7q9a" }에 의하여 $\mathfrak{d}_{\mathbb{L}/\mathbb{K}}=N_{\mathbb{E}/\mathbb{K}}(\mathfrak{d}_{\mathbb{L}/\mathbb{E}})$는 $N_{\mathbb{E}/\mathbb{K}}(2\mathcal{O}_\mathbb{E})=(4)$를 나눈다. 한편 $\Gal(\mathbb{L}/\mathbb{K})$의 네 character 중 항상 $1$인 것과 order가 $2$인 것에 대한 $\mathbb{L}_\chi$는 $\mathbb{K}$와 $\mathbb{E}$이고 이들은 모두 $\mathfrak{f}(\chi)=\mathcal{O}_\mathbb{K}$를 만족하며, order가 $4$인 두 character에 대해서는 $\mathbb{L}_\chi=\mathbb{L}$이다. 따라서 [정리 13](#thm13){: data-lid="ajn0s" }에 의하여 

$$\mathfrak{f}_{\mathbb{L}/\mathbb{K}}^2=\mathfrak{d}_{\mathbb{L}/\mathbb{K}}\mid(4)$$

이고 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}\mid(2)$이다. 여기서 $\mathbb{K}$는 real place를 갖지 않으므로 $\mathfrak{f}_{\mathbb{L}/\mathbb{K}}$는 ideal이다. 그럼 $\mathbb{L}\subseteq \mathbb{K}((2))$이고 양쪽의 degree가 모두 $4$이므로 $\mathbb{L}=\mathbb{K}((2))$이다. 

$\mathfrak{p}$가 $2$ 위에 있지 않은 $\mathcal{O}_\mathbb{K}$의 prime ideal이라 하자. $\mathfrak{p}$가 $\mathbb{L}$에서 split completely하는 것은 $\mathfrak{p}=(a+b\sqrt{-5})$이고 $a$가 홀수, $b$가 짝수인 $a,b\in \mathbb{Z}$가 존재하는 것과 동치이다. 따라서 $2,5$가 아닌 소수 $p$가 $x^2+20y^2$의 꼴인 것은 $p$ 위에 있는 $\mathcal{O}_\mathbb{K}$의 prime ideal이 residue degree $1$이고 $\mathbb{L}$에서 split completely하는 것과 동치이고, 이는 $p$가 $\mathbb{Q}(i)$와 $\mathbb{Q}(\sqrt{5})$에서 split completely하며 $\varepsilon$의 $\mathbb{F}_p$에서의 image가 제곱인 것과 동치이다. 앞의 조건은 $p\equiv 1,9\pmod{20}$이라는 것이다. $29=3^2+20$의 경우 $\mathbb{F}_{29}$에서 $\sqrt{5}=11$로 두면 $\varepsilon=6=8^2$이다. 반면 $41=6^2+5\cdot 1^2$은 $x^2+20y^2$의 꼴이 아니고, $\mathbb{F}_{41}$에서 $\sqrt{5}=13$으로 두면 $\varepsilon=7$은 제곱이 아니다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Ser]** J.-P. Serre, *Local fields*, Springer, 1979.
