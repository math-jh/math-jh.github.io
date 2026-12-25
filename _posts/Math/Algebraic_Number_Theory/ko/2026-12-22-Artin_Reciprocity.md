---
title: "Artin 상호법칙"
description: "Number field의 abelian extension에 대하여 Artin map을 정의하고 전사임을 증명한다. Artin 상호법칙을 진술한 뒤 cyclotomic field, quadratic field, unramified extension에서 modulus와 kernel을 직접 계산하고, ramified place의 정보만으로 이차 상호법칙을 유도한다."
excerpt: "Artin map의 전사성, Artin 상호법칙, cyclotomic field와 quadratic field에서의 계산, 이차 상호법칙"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/artin_reciprocity
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 13

published: false
---

Quadratic field $\mathbb{K}$에서 prime $p$가 split completely하는지는 $p$를 $\lvert\Delta_\mathbb{K}\rvert$로 나눈 나머지에만 의존한다. ([§이차체와 원분체, ⁋정리 9](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm9){: data-lid="gkhr4" }) 앞선 글의 언어로 표현하면, 이는 $p$의 분해가 $\mathbb{Q}$의 어떤 ray class group에서의 $(p)$의 class로 결정된다는 것이다. 이번 글에서 다룰 Artin 상호법칙은 임의의 number field $\mathbb{K}$와 그 abelian extension $\mathbb{L}$에 대하여 같은 결과가 성립한다는 것이며, 더 나아가 $\Gal(\mathbb{L}/\mathbb{K})$를 $\mathbb{K}$의 ray class group의 quotient로 나타내어 준다. 

## Artin map

$\mathbb{L}/\mathbb{K}$를 number field의 abelian extension이라 하자. $\mathbb{K}$의 modulus $\mathfrak{m}$에 대하여, $\mathbb{L}$에서 ramified인 $\mathcal{O}_\mathbb{K}$의 prime ideal이 모두 $\mathfrak{m}_0$을 나눈다면 [§분해군과 Frobenius, ⁋정의 10](/ko/math/algebraic_number_theory/frobenius_elements#def10){: data-lid="gew1e" }의 Artin symbol은 다음의 homomorphism

$$\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}:\mathcal{I}_\mathbb{K}^\mathfrak{m}\rightarrow\Gal(\mathbb{L}/\mathbb{K}),\qquad \mathfrak{a}\mapsto\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{a}}\right)$$

을 정의한다. 이를 $\mathfrak{m}$에 대한 $\mathbb{L}/\mathbb{K}$의 *Artin map*이라 부른다. $\mathfrak{m}_\infty$는 이 정의에 사용되지 않는다. 

::: 정리 1
$\mathbb{L}/\mathbb{K}$와 $\mathfrak{m}$이 위와 같다 하자. 그럼 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$은 전사이다. 
:::
::: 증명
$\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$의 image를 $H$라 하고 그 fixed field를 $\mathbb{E}=\mathbb{L}^H$라 하자. $\mathfrak{m}_0$을 나누지 않는 임의의 prime ideal $\mathfrak{p}$에 대하여, [§분해군과 Frobenius, ⁋명제 11](/ko/math/algebraic_number_theory/frobenius_elements#prop11){: data-lid="kl6eq" }의 첫째 결과에 의하여 

$$\left(\frac{\mathbb{E}/\mathbb{K}}{\mathfrak{p}}\right)=\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}}\right)\bigg\vert_\mathbb{E}=1$$

이고, 따라서 $\mathfrak{p}$는 $\mathbb{E}$에서 split completely한다. ([§분해군과 Frobenius, ⁋명제 8](/ko/math/algebraic_number_theory/frobenius_elements#prop8){: data-lid="plwnl" }) 즉 $\mathbb{E}$에서 split completely하지 않는 prime ideal은 유한히 많으므로, [§Zeta 함수와 L-함수, ⁋따름정리 14](/ko/math/algebraic_number_theory/zeta_and_l_functions#cor14){: data-lid="ymne5" }에 의하여 $\mathbb{E}=\mathbb{K}$이고 $H=\Gal(\mathbb{L}/\mathbb{K})$이다. 
:::

따라서 $\Gal(\mathbb{L}/\mathbb{K})$는 $\mathcal{I}_\mathbb{K}^\mathfrak{m}$의 quotient이고, 남은 것은 $\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$의 kernel을 결정하는 것이다. $\mathfrak{m}_0\mathcal{O}_\mathbb{L}$과 서로소인 $\mathcal{O}_\mathbb{L}$의 fractional ideal들의 group을 $\mathcal{I}_\mathbb{L}^\mathfrak{m}$이라 하면, [§분해군과 Frobenius, ⁋명제 11](/ko/math/algebraic_number_theory/frobenius_elements#prop11){: data-lid="cca2q" }의 셋째 결과에 의하여 

$$N_{\mathbb{L}/\mathbb{K}}(\mathcal{I}_\mathbb{L}^\mathfrak{m})\subseteq\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}\tag{1}$$

이다. 그러나 이는 $\mathbb{L}$의 ideal을 통해 kernel의 일부를 기술할 뿐이고, 주어진 $\mathfrak{a}$가 kernel에 속하는지를 $\mathbb{K}$ 안에서 판정하게 해 주지는 않는다. 

## Kernel의 결정

::: 정리 2 (Artin 상호법칙)
Number field의 abelian extension $\mathbb{L}/\mathbb{K}$에 대하여 다음이 성립한다. 

1. $\mathbb{K}$의 modulus $\mathfrak{m}$이 존재하여, $\mathfrak{m}_0$을 나누는 prime ideal들은 정확히 $\mathbb{L}$에서 ramified인 prime ideal들이고, $\mathfrak{m}_\infty$는 정확히 $\mathbb{L}$에서 ramified인 real place들의 집합이며, $\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$이다. 
2. $\mathbb{L}$에서 ramified인 prime ideal이 모두 $\mathfrak{m}_0$을 나누고 $\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$인 임의의 modulus $\mathfrak{m}$에 대하여 

    $$\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}=\mathcal{P}_\mathbb{K}^\mathfrak{m}N_{\mathbb{L}/\mathbb{K}}(\mathcal{I}_\mathbb{L}^\mathfrak{m})$$

    이다. 따라서 Artin map은 다음의 isomorphism

    $$\mathcal{I}_\mathbb{K}^\mathfrak{m}/\mathcal{P}_\mathbb{K}^\mathfrak{m}N_{\mathbb{L}/\mathbb{K}}(\mathcal{I}_\mathbb{L}^\mathfrak{m})\cong\Gal(\mathbb{L}/\mathbb{K})$$

    을 정의한다. 
:::

둘째 결과의 가정이 성립할 때 $\mathbb{L}/\mathbb{K}$가 $\mathfrak{m}$에 대한 상호법칙을 만족한다고 말하자. 이 때 $\Gal(\mathbb{L}/\mathbb{K})$는 $\Cl_\mathfrak{m}(\mathbb{K})$의 quotient이고, 특히 $[\mathbb{L}:\mathbb{K}]$는 $h_\mathfrak{m}$의 약수이다. $\mathfrak{m}\mid \mathfrak{m}'$이라면 $\mathcal{P}_\mathbb{K}^{\mathfrak{m}'}\subseteq \mathcal{P}_\mathbb{K}^\mathfrak{m}$이므로, $\mathfrak{m}$에 대한 상호법칙을 만족하면 $\mathfrak{m}'$에 대해서도 그러하다. 반면 $\mathfrak{m}$이 ramified place를 모두 포함하는 것만으로는 부족하고, $\mathfrak{m}_0$에서의 지수가 충분히 커야 한다. 

우리는 [정리 2](#thm2){: data-lid="9bbpt" }를 증명하지 않고 사용한다. 그 핵심은 첫째 결과의 $\mathcal{P}_\mathbb{K}^\mathfrak{m}\subseteq\ker\psi_{\mathbb{L}/\mathbb{K},\mathfrak{m}}$이다. $\alpha\in \mathbb{K}^{\mathfrak{m},1}$에 대하여 $\alpha \mathcal{O}_\mathbb{K}$는 $\mathfrak{m}_0$을 나누지 않는 여러 prime ideal들의 거듭제곱의 곱이고, 이는 서로 다른 prime ideal에서 각각 정의된 Frobenius element들을 같은 지수로 곱한 것이 항상 $1$이라는 것을 의미한다. 

::: 따름정리 3
$\mathbb{L}/\mathbb{K}$가 $\mathfrak{m}$에 대한 상호법칙을 만족한다 하고, $\mathfrak{p}$를 $\mathfrak{m}_0$을 나누지 않는 $\mathcal{O}_\mathbb{K}$의 nonzero prime ideal이라 하자. 그럼 $\mathfrak{p}$ 위에 있는 $\mathcal{O}_\mathbb{L}$의 prime ideal의 residue degree는 $\mathcal{I}_\mathbb{K}^\mathfrak{m}/\mathcal{P}_\mathbb{K}^\mathfrak{m}N_{\mathbb{L}/\mathbb{K}}(\mathcal{I}_\mathbb{L}^\mathfrak{m})$에서의 $\mathfrak{p}$의 order이다. 특히 $\mathfrak{p}$가 $\mathbb{L}$에서 분해되는 방식은 $\Cl_\mathfrak{m}(\mathbb{K})$에서의 $\mathfrak{p}$의 class에만 의존한다. 
:::
::: 증명
$\mathfrak{p}$는 $\mathbb{L}$에서 unramified이고, 구하는 residue degree는 $\left(\frac{\mathbb{L}/\mathbb{K}}{\mathfrak{p}}\right)$의 order이므로 ([§분해군과 Frobenius, ⁋명제 8](/ko/math/algebraic_number_theory/frobenius_elements#prop8){: data-lid="betz0" }) [정리 2](#thm2){: data-lid="z07lz" }로부터 원하는 결과를 얻는다. 
:::

이제 구체적인 extension에서 [정리 2](#thm2){: data-lid="7uscz" }의 $\mathfrak{m}$과 kernel을 계산하자. 

::: 예시 4
$n\geq 3$이 $n\not\equiv 2\pmod{4}$를 만족한다 하고 $\mathbb{K}=\mathbb{Q}$, $\mathbb{L}=\mathbb{Q}(\zeta_n)$이라 하자. $\mathbb{L}$에서 ramified인 place는 $n$의 소인수들과 $\infty$이다. $\mathfrak{m}=(n)\infty$라 하면 $n$과 서로소인 양의 정수 $a$에 대하여 $\psi_{\mathbb{L}/\mathbb{Q},\mathfrak{m}}((a))=\sigma_a$이므로 ([§분해군과 Frobenius, ⁋명제 12](/ko/math/algebraic_number_theory/frobenius_elements#prop12){: data-lid="rsr8l" }), [§Ray class group, ⁋예시 6](/ko/math/algebraic_number_theory/ray_class_groups#ex6){: data-lid="knrgh" }에 의하여 Artin map은 다음의 합성

$$\mathcal{I}_\mathbb{Q}^\mathfrak{m}\rightarrow\Cl_{(n)\infty}(\mathbb{Q})\cong(\mathbb{Z}/n\mathbb{Z})^\times\cong\Gal(\mathbb{L}/\mathbb{Q})$$

과 같다. 즉 $\ker\psi_{\mathbb{L}/\mathbb{Q},\mathfrak{m}}=\mathcal{P}_\mathbb{Q}^\mathfrak{m}$이다. 식 (1)에 의하면 $N_{\mathbb{L}/\mathbb{Q}}(\mathcal{I}_\mathbb{L}^\mathfrak{m})\subseteq \mathcal{P}_\mathbb{Q}^\mathfrak{m}$이어야 하는데, 실제로 $p\nmid n$ 위에 있는 prime ideal의 residue degree를 $f$라 하면 그 absolute norm은 $p^f\equiv 1\pmod{n}$이다. 

$\mathfrak{m}$에서 $\infty$를 뺄 수는 없다. $(n-1)=(1-n)$은 $\mathcal{P}_\mathbb{Q}^{(n)}$에 속하지만 그 Artin symbol은 $\sigma_{-1}\neq 1$이기 때문이다. 

$\mathfrak{m}_0$의 지수에 대한 조건도 생략할 수 없다. $\mathbb{Q}(\zeta_9)$에서 $\{\sigma_1,\sigma_{-1}\}$의 fixed field $\mathbb{E}$는 $\mathbb{Q}$의 degree $3$ cyclic extension이고, $\mathbb{E}$에서 ramified인 prime은 $3$뿐이다. 그런데 $\Cl_{(3)\infty}(\mathbb{Q})\cong(\mathbb{Z}/3\mathbb{Z})^\times$의 order는 $2$이므로 $\mathbb{E}/\mathbb{Q}$는 $(3)\infty$에 대한 상호법칙을 만족할 수 없다. 반면 $\sigma_{-1}$은 $\mathbb{E}$를 고정하므로 $\mathfrak{m}=(9)$에 대해서는 상호법칙을 만족하고, $\Cl_{(9)}(\mathbb{Q})\cong(\mathbb{Z}/9\mathbb{Z})^\times/\{\pm 1\}\cong\Gal(\mathbb{E}/\mathbb{Q})$이다. 따라서 $p\neq 3$이 $\mathbb{E}$에서 split completely하는 것은 $p\equiv\pm 1\pmod{9}$인 것과 동치이다. 
:::

::: 예시 5
Quadratic field $\mathbb{L}$에 대하여 $D=\lvert\Delta_\mathbb{L}\rvert$라 하자. $\Gal(\mathbb{L}/\mathbb{Q})$를 $\{\pm 1\}$과 같은 것으로 보면 $D$와 서로소인 양의 정수 $a$에 대하여 $\left(\frac{\mathbb{L}/\mathbb{Q}}{(a)}\right)=\chi_\mathbb{L}(a)$이고, 여기서 $\chi_\mathbb{L}$은 $\sigma_a\in\Gal(\mathbb{Q}(\zeta_D)/\mathbb{Q})$를 $\mathbb{L}$로 제한하여 얻는 $(\mathbb{Z}/D\mathbb{Z})^\times$에서의 homomorphism이다. ([§이차체와 원분체, ⁋정리 9](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm9){: data-lid="hny4q" }) 따라서 $\mathbb{L}/\mathbb{Q}$는 $(D)\infty$에 대한 상호법칙을 만족한다. 한편 $\mathbb{Q}(\zeta_D)$의 임의의 embedding에서 $\sigma_{-1}$은 복소켤레에 대응되므로, $\chi_\mathbb{L}(-1)$은 $\mathbb{L}$이 real quadratic field이면 $1$이고 imaginary quadratic field이면 $-1$이다. 앞의 경우 $\infty$는 $\mathbb{L}$에서 unramified이고 $\mathbb{L}/\mathbb{Q}$는 $(D)$에 대해서도 상호법칙을 만족하며, 뒤의 경우에는 그렇지 않다. 

1. $\mathbb{L}=\mathbb{Q}(\sqrt{5})$라 하면 $\Delta_\mathbb{L}=5$이고 $\Cl_{(5)}(\mathbb{Q})\cong(\mathbb{Z}/5\mathbb{Z})^\times/\{\pm 1\}$의 order는 $2$이다. 따라서 Artin map은 isomorphism $\Cl_{(5)}(\mathbb{Q})\cong\Gal(\mathbb{L}/\mathbb{Q})$를 정의하고, $p\neq 5$가 split completely하는 것은 $p\equiv\pm 1\pmod{5}$인 것과 동치이다. 
2. $\mathbb{L}=\mathbb{Q}(\sqrt{-5})$라 하고 $\mathfrak{m}=(20)\infty$라 하면, Artin map의 kernel의 $\Cl_\mathfrak{m}(\mathbb{Q})\cong(\mathbb{Z}/20\mathbb{Z})^\times$에서의 image는 $\{1,3,7,9\}$이다. ([§이차체와 원분체, ⁋예시 10](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#ex10){: data-lid="yd6dr" }) [정리 2](#thm2){: data-lid="sv14a" }에 의하면 이는 $20$과 서로소인 $\mathcal{O}_\mathbb{L}$의 ideal들의 absolute norm이 생성하는 subgroup이다. 실제로 $3$과 $7$은 split completely하므로 그 위에 있는 prime ideal의 absolute norm은 $3$과 $7$이고, 이들은 $\{1,3,7,9\}$를 생성한다. 한편 $11$과 같이 inert인 prime에서는 absolute norm이 $11^2\equiv 1\pmod{20}$이므로 새로운 class가 나타나지 않는다. 
:::

$\mathbb{K}=\mathbb{Q}$인 위의 두 예시에서는 [정리 2](#thm2){: data-lid="ajmvt" }의 결과를 cyclotomic field에서의 계산으로 직접 확인할 수 있었다. 이제 $\mathbb{K}\neq \mathbb{Q}$인 경우를 살펴보자. 

::: 예시 6
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$, $\mathbb{L}=\mathbb{K}(i)$라 하자. $\mathbb{K}$의 모든 place는 $\mathbb{L}$에서 unramified이므로 ([§국소체의 확대, ⁋예시 17](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex17){: data-lid="50sjb" }) [정리 2](#thm2){: data-lid="m0h49" }의 첫째 결과에서 $\mathfrak{m}=1$이고, Artin map은 surjective homomorphism 

$$\Cl(\mathbb{K})\rightarrow\Gal(\mathbb{L}/\mathbb{K})$$

를 정의한다. $h_\mathbb{K}=2$이므로 이는 isomorphism이다. 즉 $\mathfrak{a}$의 Artin symbol이 $1$인 것과 $\mathfrak{a}$가 principal인 것이 동치이고, 특히 $\mathfrak{p}$가 $\mathbb{L}$에서 split completely하는 것과 $\mathfrak{p}$가 principal인 것이 동치이다. [§분해군과 Frobenius, ⁋예시 13](/ko/math/algebraic_number_theory/frobenius_elements#ex13){: data-lid="sw86m" }에서는 이를 얻기 위해 $2$와 서로소인 ideal의 Artin symbol을 $\mathfrak{N}(\mathfrak{a})\bmod 4$로 계산하고 $2$ 위에 있는 prime ideal을 따로 다루어야 했지만, 여기에서는 ramification에 대한 정보와 $h_\mathbb{K}$만을 사용하였다. 

두 계산을 비교해 보자. $29=3^2+5\cdot 2^2$이므로 $29$ 위에 있는 prime ideal $(3+2\sqrt{-5})$는 principal이고, $29\equiv 1\pmod{4}$이다. $7$은 $\mathbb{K}$에서 split completely하고 $a^2+5b^2=7$은 정수해를 갖지 않으므로 $7$ 위에 있는 prime ideal $\mathfrak{p}_7$은 principal이 아니며, $7\equiv 3\pmod{4}$이다. 이 때 $\mathfrak{p}_7$은 $\mathbb{L}$에서 inert이므로 그 위에 있는 prime ideal의 norm은 $\mathfrak{p}_7^2$이고, 식 (1)에 의하여 이는 principal이어야 한다. 실제로 $2^2+5\cdot 3^2=49$이고 $2+3\sqrt{-5}$는 $7$로 나누어떨어지지 않으므로, $\mathfrak{p}_7^2$은 $2+3\sqrt{-5}$와 $2-3\sqrt{-5}$ 중 하나로 생성된다. 
:::

::: 예시 7
$\mathbb{K}=\mathbb{Q}(\sqrt{3})$, $\mathbb{L}=\mathbb{K}(i)$라 하자. $\mathbb{K}$의 모든 finite place는 $\mathbb{L}$에서 unramified이고 두 real place $v_1,v_2$는 모두 ramified이다. ([§국소체의 확대, ⁋예시 17](/ko/math/algebraic_number_theory/extensions_of_local_fields#ex17){: data-lid="r80bl" }) 따라서 [정리 2](#thm2){: data-lid="uhiqc" }의 첫째 결과에서 $\mathfrak{m}=v_1v_2$이고, Artin map은 surjective homomorphism $\Cl^+(\mathbb{K})\rightarrow\Gal(\mathbb{L}/\mathbb{K})$를 정의한다. $h_\mathbb{K}^+=2$이므로 ([§Ray class group, ⁋예시 9](/ko/math/algebraic_number_theory/ray_class_groups#ex9){: data-lid="tryfk" }) 이는 isomorphism이다. 반면 $h_\mathbb{K}=1$이므로 $\mathbb{L}/\mathbb{K}$는 $\mathfrak{m}=1$에 대한 상호법칙을 만족할 수 없고, 이는 real place 하나만을 포함하는 modulus에 대해서도 마찬가지이다. 

$\mathcal{O}_\mathbb{K}$의 임의의 nonzero ideal은 $(\alpha)$의 꼴이고, $\alpha$나 $-\alpha$가 totally positive인 것은 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)>0$인 것과 동치이다. $\mathcal{O}_\mathbb{K}$의 모든 unit의 norm은 $1$이므로, $(\alpha)$의 Artin symbol은 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)$의 부호이다. 이를 직접 확인해 보자. $\alpha=a+b\sqrt{3}$의 norm이 홀수라면, [§분해군과 Frobenius, ⁋명제 11](/ko/math/algebraic_number_theory/frobenius_elements#prop11){: data-lid="jkyab" }의 둘째 결과를 $\mathbb{Q}(i)/\mathbb{Q}$와 $\mathbb{E}=\mathbb{K}$에 적용하여 $(\alpha)$의 Artin symbol이 $1$인 것과 $\mathfrak{N}((\alpha))\equiv 1\pmod{4}$인 것이 동치임을 안다. 그런데 $a,b$ 중 정확히 하나가 홀수이므로 

$$N_{\mathbb{K}/\mathbb{Q}}(\alpha)=a^2-3b^2\equiv a^2+b^2\equiv 1\pmod{4}$$

이고, $\mathfrak{N}((\alpha))=\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert$를 $4$로 나눈 나머지는 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)$가 양수일 때 $1$, 음수일 때 $3$이다. 가령 $4+\sqrt{3}$의 norm은 $13$이므로 $(4+\sqrt{3})$은 $\mathbb{L}$에서 split completely하고, $1+2\sqrt{3}$의 norm은 $-11$이므로 $(1+2\sqrt{3})$은 inert이다. 
:::

위의 두 예시에서 사용한 논증을 일반적으로 정리하면 다음과 같다. 

::: 따름정리 8
$\mathbb{L}/\mathbb{K}$가 number field의 abelian extension이라 하자. 

1. $\mathbb{K}$의 모든 place가 $\mathbb{L}$에서 unramified라면 $\Gal(\mathbb{L}/\mathbb{K})$는 $\Cl(\mathbb{K})$의 quotient이다. 특히 $h_\mathbb{K}=1$이라면 $\mathbb{L}=\mathbb{K}$이다. 
2. $\mathbb{K}$의 모든 finite place가 $\mathbb{L}$에서 unramified라면 $\Gal(\mathbb{L}/\mathbb{K})$는 $\Cl^+(\mathbb{K})$의 quotient이다. 
:::
::: 증명
첫째 경우 [정리 2](#thm2){: data-lid="o4ujl" }의 첫째 결과의 $\mathfrak{m}$은 $1$이고, 둘째 경우 $\mathfrak{m}$은 real place들로만 이루어지므로 $\Cl_\mathfrak{m}(\mathbb{K})$는 $\Cl^+(\mathbb{K})$의 quotient이다. ([§Ray class group, ⁋명제 4](/ko/math/algebraic_number_theory/ray_class_groups#prop4){: data-lid="d0jjo" }) 
:::

$\mathbb{Q}(\sqrt{-19})$의 class number는 $1$이므로 ([§Minkowski 이론과 class number, ⁋예시 10](/ko/math/algebraic_number_theory/minkowski_theory#ex10){: data-lid="lmhbm" }) 이는 모든 place가 unramified인 nontrivial abelian extension을 갖지 않는다. $\mathbb{K}=\mathbb{Q}(\sqrt{-23})$의 경우 $h_\mathbb{K}=3$이므로 이러한 extension의 degree는 $1$ 또는 $3$이고, $\x^3-\x-1$의 splitting field가 degree $3$인 예를 준다. ([§분해군과 Frobenius, ⁋예시 14](/ko/math/algebraic_number_theory/frobenius_elements#ex14){: data-lid="58uum" }) 

## 이차 상호법칙

[§이차체와 원분체, ⁋정리 9](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm9){: data-lid="c7rcp" } 이후에서 우리는 $\mathbb{Q}(\sqrt{q^\ast})$이 $\mathbb{Q}(\zeta_q)$에 포함된다는 것으로부터 이차 상호법칙을 얻었다. [정리 2](#thm2){: data-lid="jc73r" }를 사용하면 $\mathbb{Q}(\sqrt{q^\ast})$에서 ramified인 place가 무엇인지만으로 같은 결과를 얻는다. 

$q$가 홀수 prime이고 $q^\ast=(-1)^{(q-1)/2}q$라 하자. $\mathbb{L}=\mathbb{Q}(\sqrt{q^\ast})$의 discriminant는 $q^\ast$이므로 $\mathbb{L}$에서 ramified인 prime은 $q$뿐이고, [정리 2](#thm2){: data-lid="tny3o" }에 의하여 적당한 $k\geq 1$에 대하여 $\mathbb{L}/\mathbb{Q}$는 $(q^k)\infty$에 대한 상호법칙을 만족한다. 따라서 Artin map은 surjective homomorphism

$$(\mathbb{Z}/q^k\mathbb{Z})^\times\cong\Cl_{(q^k)\infty}(\mathbb{Q})\rightarrow\{\pm 1\}$$

을 정의하고, 이는 $q$와 다른 홀수 prime $p$를 $\chi_\mathbb{L}(p)=(q^\ast/p)$로 보낸다. 그런데 $(\mathbb{Z}/q^k\mathbb{Z})^\times$는 cyclic group이므로 ([\[정수론\] §원시근, ⁋정리 11](/ko/math/number_theory/primitive_roots#thm11){: data-lid="ltprx" }) $\{\pm 1\}$로의 surjective homomorphism은 하나뿐이고, $a\mapsto(a/q)$가 그러한 homomorphism이다. 따라서 

$$\left(\frac{q^\ast}{p}\right)=\left(\frac{p}{q}\right)$$

이고, 이는 [\[정수론\] §이차 상호법칙, ⁋정리 1](/ko/math/number_theory/quadratic_reciprocity#thm1){: data-lid="67wzt" }과 동치이다. 이 논증에서는 $k$의 값을 알 필요가 없다. 

같은 방법으로 $2$에 대한 결과도 얻을 수 있다. $\mathbb{L}=\mathbb{Q}(\sqrt{2})$의 discriminant는 $8$이고 $\infty$는 $\mathbb{L}$에서 unramified이므로, 적당한 $k\geq 3$에 대하여 $\mathbb{L}/\mathbb{Q}$는 $(2^k)$에 대한 상호법칙을 만족하고, Artin map은 surjective homomorphism 

$$(\mathbb{Z}/2^k\mathbb{Z})^\times/\{\pm 1\}\cong\Cl_{(2^k)}(\mathbb{Q})\rightarrow\{\pm 1\}$$

을 정의한다. 임의의 $j\geq 0$에 대하여 $5^{2^j}-1$을 나누는 $2$의 가장 큰 거듭제곱은 $2^{j+2}$이므로 $5$의 $(\mathbb{Z}/2^k\mathbb{Z})^\times$에서의 order는 $2^{k-2}$이고, $5$의 거듭제곱은 법 $4$로 $1$과 합동이므로 $-1$과 같을 수 없다. 따라서 $(\mathbb{Z}/2^k\mathbb{Z})^\times/\{\pm 1\}$은 $5$로 생성되는 order $2^{k-2}$의 cyclic group이고, index $2$의 subgroup을 정확히 하나 갖는다. 법 $8$로 $\pm 1$과 합동인 원소들이 그러한 subgroup을 이루므로, 홀수 prime $p$에 대하여 $(2/p)=1$인 것은 $p\equiv\pm 1\pmod{8}$인 것과 동치이다. ([\[정수론\] §이차 잉여, ⁋정리 9](/ko/math/number_theory/quadratic_residues#thm9){: data-lid="z3mr8" }) 이 경우에는 $\infty$가 unramified라는 정보가 필요하다. $(\mathbb{Z}/2^k\mathbb{Z})^\times$는 $\{\pm 1\}$로의 surjective homomorphism을 세 개 갖고, 이들은 각각 $\mathbb{Q}(\sqrt{-1})$, $\mathbb{Q}(\sqrt{2})$, $\mathbb{Q}(\sqrt{-2})$에 대응되기 때문이다. 

---

**참고문헌**

**[Cox]** D. A. Cox, *Primes of the form $x^2+ny^2$*, 2nd ed., Wiley, 2013.  
**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Lan]** S. Lang, *Algebraic number theory*, 2nd ed., Springer, 1994.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
