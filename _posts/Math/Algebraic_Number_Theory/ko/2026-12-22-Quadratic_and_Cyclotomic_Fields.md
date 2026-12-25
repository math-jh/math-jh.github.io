---
title: "이차체와 원분체"
description: "Quadratic field와 cyclotomic field의 ring of integers와 discriminant를 계산하고, 각각에서 prime이 분해되는 방식을 결정한다. 모든 quadratic field가 cyclotomic field에 포함된다는 것을 보이고 두 분해 법칙을 비교한다."
excerpt: "Quadratic field와 cyclotomic field의 ring of integers, discriminant, prime의 분해"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 5

published: false
---

지금까지의 결과를 이용하여 가장 기본적인 두 종류의 number field를 살펴본다. 하나는 $\mathbb{Q}$ 위에서 degree가 가장 작은 quadratic field이고, 다른 하나는 root of unity를 추가하여 얻는 cyclotomic field이다. 두 경우 모두 ring of integers가 power basis를 가지므로 prime의 분해는 [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="j682b" }로 완전히 계산할 수 있고, 그 결과는 prime을 고정된 정수로 나눈 나머지에만 의존한다. 

## 이차체

$[\mathbb{K}:\mathbb{Q}]=2$인 number field $\mathbb{K}$를 *quadratic field*라 부른다. 이차방정식의 근의 공식에 의하여 quadratic field는 제곱인수를 갖지 않는 정수 $d\neq 1$에 대하여 $\mathbb{K}=\mathbb{Q}(\sqrt{d})$의 꼴이다. 이러한 $d$는 유일한데, $\sqrt{d'}=a+b\sqrt{d}$ ($a,b\in \mathbb{Q}$)라면 양변을 제곱하여 $ab=0$을 얻고, $\sqrt{d'}\not\in \mathbb{Q}$이므로 $a=0$, $d'=b^2d$이기 때문이다. $d>0$인 경우 $\mathbb{K}$를 *real quadratic field*, $d<0$인 경우 *imaginary quadratic field*라 부른다. 

::: 명제 1
제곱인수를 갖지 않는 정수 $d\neq 1$에 대하여 $\mathbb{K}=\mathbb{Q}(\sqrt{d})$라 하자. 그럼 다음이 성립한다. 

1. $d\equiv 2,3\pmod{4}$라면 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\sqrt{d}]$이고 $\Delta_\mathbb{K}=4d$이다. 
2. $d\equiv 1\pmod{4}$라면 $\mathcal{O}_\mathbb{K}=\mathbb{Z}\left[\frac{1+\sqrt{d}}{2}\right]$이고 $\Delta_\mathbb{K}=d$이다. 
:::
::: 증명
$\x^2-d$의 discriminant는 $4d$이다. 따라서 $d\equiv 2,3\pmod{4}$인 경우는 [§판별식, ⁋정리 12](/ko/math/algebraic_number_theory/discriminants#thm12){: data-lid="xphbs" } 직후의 논의에 의하여 $1,\sqrt{d}$가 integral basis이다. $d\equiv 1\pmod{4}$라면 $(1+\sqrt{d})/2$는 정수계수 polynomial 

$$\x^2-\x+\frac{1-d}{4}$$

의 해이고, 이 polynomial의 discriminant $d$는 제곱인수를 갖지 않으므로 [§판별식, ⁋명제 7](/ko/math/algebraic_number_theory/discriminants#prop7){: data-lid="7a7w7" }에 의하여 원하는 결과를 얻는다. 
:::

$d=-2$와 $d=-7$일 때 $\mathcal{O}_\mathbb{K}$를 $\mathbb{C}$의 lattice로 그리면 다음과 같고, 뒤의 경우 속이 빈 점들은 $\mathbb{Z}[\sqrt{-7}]$에 속하지 않는다. 

{% diagram Math/Algebraic_Number_Theory/Quadratic_and_Cyclotomic_Fields-1.svg width="34.52em" alt="imaginary quadratic field의 ring of integers의 두 모양" %}

두 경우를 함께 다룰 때에는 $\Delta=\Delta_\mathbb{K}$를 사용하는 것이 편하다. $\mathbb{K}=\mathbb{Q}(\sqrt{\Delta})$이고, 두 경우 모두 

$$\mathcal{O}_\mathbb{K}=\mathbb{Z}\left[\frac{\Delta+\sqrt{\Delta}}{2}\right]$$

이다. 이제 prime의 분해를 구하자. $n=efg=2$이므로 가능한 경우는 ramified, split completely, inert의 세 가지이다. 

::: 정리 2
Quadratic field $\mathbb{K}=\mathbb{Q}(\sqrt{d})$와 prime $p$에 대하여 다음이 성립한다. 

1. $p\mid \Delta_\mathbb{K}$라면 $p$는 $\mathbb{K}$에서 ramified이고, $p\mathcal{O}_\mathbb{K}=\mathfrak{p}^2$이다. 
2. $p$가 $\Delta_\mathbb{K}$를 나누지 않는 홀수 prime이라면, $d$가 법 $p$의 이차 잉여인 경우 $p$는 split completely하고, $d$가 법 $p$의 이차 비잉여인 경우 $p$는 inert이다. 
3. $2\nmid \Delta_\mathbb{K}$라면, $d\equiv 1\pmod{8}$인 경우 $2$는 split completely하고, $d\equiv 5\pmod{8}$인 경우 $2$는 inert이다. 
:::
::: 증명
1. 이는 [§Different와 분기, ⁋따름정리 12](/ko/math/algebraic_number_theory/different_and_ramification#cor12){: data-lid="694iw" }와 $efg=2$로부터 자명하다. 
2. $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\sqrt{d}]]$는 $1$ 또는 $2$이므로 $p$는 이를 나누지 않는다. 따라서 [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="rwb16" }를 $\x^2-d$에 적용할 수 있고, 이는 $\mathbb{F}_p[\x]$에서 $d$가 이차 잉여라면 서로 다른 두 일차식의 곱이고 이차 비잉여라면 irreducible이다. 
3. $2\nmid \Delta_\mathbb{K}$이므로 $d\equiv 1\pmod{4}$이다. $\x^2-\x+(1-d)/4$는 $(1-d)/4$가 짝수라면 $\mathbb{F}_2[\x]$에서 $\x(\x-1)$이고, 홀수라면 $\x^2+\x+1$이므로 irreducible이다. 
:::

증명으로부터 prime ideal들의 generator 또한 얻는다. 가령 $p$가 홀수이고 $a^2\equiv d\pmod{p}$인 $a\not\equiv 0\pmod{p}$가 존재한다면 

$$p\mathcal{O}_\mathbb{K}=(p,a+\sqrt{d})(p,a-\sqrt{d})$$

이고, $d\equiv 1\pmod{8}$이라면 $\omega=(1+\sqrt{d})/2$에 대하여 $2\mathcal{O}_\mathbb{K}=(2,\omega)(2,\omega-1)$이다. 

[정리 2](#thm2){: data-lid="1url7" }의 결과를 하나의 기호로 나타내기 위해 

$$\chi_\mathbb{K}(p)=\begin{cases}\phantom{-}1&\text{if $p$ splits completely in $\mathbb{K}$}\\-1&\text{if $p$ is inert in $\mathbb{K}$}\\\phantom{-}0&\text{if $p$ is ramified in $\mathbb{K}$}\end{cases}$$

이라 하자. $p$가 홀수라면 $\Delta_\mathbb{K}$는 $d$ 또는 $4d$이므로 $\chi_\mathbb{K}(p)$는 르장드르 기호 $(\Delta_\mathbb{K}/p)$와 같다. ([\[정수론\] §이차 잉여, ⁋정의 3](/ko/math/number_theory/quadratic_residues#def3){: data-lid="u6git" }) 이 표현만으로는 $\chi_\mathbb{K}(p)$를 $p$의 함수로 이해하기 어려운데, $p$마다 서로 다른 field $\mathbb{F}_p$에서 $\Delta_\mathbb{K}$가 제곱인지를 확인해야 하기 때문이다. 우리는 이 글의 마지막 절에서 $\chi_\mathbb{K}(p)$가 $p$를 $\Delta_\mathbb{K}$로 나눈 나머지에만 의존한다는 것을 보인다. 

## 원분체의 정수환

Primitive $n$-th root of unity $\zeta_n$에 대하여, $\mathbb{Q}(\zeta_n)$은 $\mathbb{Q}$의 Galois extension이고 그 Galois group은 $(\mathbb{Z}/n\mathbb{Z})^\times$이다. ([\[체론\] §원분확대, ⁋정리 7](/ko/math/field_theory/cyclotomic_extensions#thm7){: data-lid="j3wt9" }) $a\in(\mathbb{Z}/n\mathbb{Z})^\times$에 대응되는 automorphism, 즉 $\zeta_n\mapsto \zeta_n^a$로 결정되는 automorphism을 $\sigma_a$로 적자. $n$이 홀수라면 $-\zeta_n$은 primitive $2n$-th root of unity이므로 $\mathbb{Q}(\zeta_{2n})=\mathbb{Q}(\zeta_n)$이고, 따라서 필요한 경우 $n\not\equiv 2\pmod{4}$라 가정해도 된다. 

우선 $n$이 prime의 거듭제곱인 경우를 살펴보자. 

::: 명제 3
Prime $p$와 $r\geq 1$에 대하여 $q=p^r$이라 하고, $\zeta=\zeta_q$, $\mathbb{K}=\mathbb{Q}(\zeta)$라 하자. 그럼 다음이 성립한다. 

1. $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\zeta]$이다. 
2. $p\mathcal{O}_\mathbb{K}=(1-\zeta)^{\varphi(q)}$이고 $(1-\zeta)$는 residue degree $1$의 prime ideal이다. 즉 $p$는 $\mathbb{K}$에서 totally ramified이다. 
3. $\lvert\Delta_\mathbb{K}\rvert=p^{p^{r-1}(rp-r-1)}$이다. 
:::
::: 증명
$\zeta$의 minimal polynomial은 다음의 cyclotomic polynomial

$$\Phi_q(\x)=\frac{\x^q-1}{\x^{q/p}-1}=1+\x^{q/p}+\cdots+\x^{(p-1)q/p}$$

이고 ([\[체론\] §원분확대, ⁋따름정리 5](/ko/math/field_theory/cyclotomic_extensions#cor5){: data-lid="ps5me" }), $\Phi_q(1)=p$이다. 또 $\mathbb{F}_p[\x]$에서 $\x^q-1=(\x-1)^q$이므로 $\overline{\Phi_q}=(\x-1)^{\varphi(q)}$이다. 따라서 $\zeta-1$의 minimal polynomial $\Phi_q(\x+1)$은 $p$에 대한 Eisenstein polynomial이고, [§판별식, ⁋명제 9](/ko/math/algebraic_number_theory/discriminants#prop9){: data-lid="5y0xt" }에 의하여 $p$는 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\zeta]]$를 나누지 않는다. 

한편 $(\x^{q/p}-1)\Phi_q(\x)=\x^q-1$의 양변을 미분하고 $\zeta$를 대입하면 

$$(\zeta^{q/p}-1)\Phi_q'(\zeta)=q\zeta^{-1}\tag{1}$$

이다. 양변에 norm을 취하면 $N_{\mathbb{K}/\mathbb{Q}}(\Phi_q'(\zeta))$는 $N_{\mathbb{K}/\mathbb{Q}}(q)=q^{\varphi(q)}$의 약수이므로 부호를 제외하면 $p$의 거듭제곱이고 ($N_{\mathbb{K}/\mathbb{Q}}(\zeta)$는 $\mathbb{Z}$의 unit이다), [§판별식, ⁋명제 3](/ko/math/algebraic_number_theory/discriminants#prop3){: data-lid="3k1kv" }에 의하여 $\Delta(\Phi_q)$ 또한 그러하다. 따라서 $[\mathcal{O}_\mathbb{K}:\mathbb{Z}[\zeta]]$는 $p$의 거듭제곱이고, $p$로 나누어떨어지지 않으므로 $1$이다. 이로써 첫째 결과를 얻는다. 

둘째 결과는 [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="y2xwe" }를 $\overline{\Phi_q}=(\x-1)^{\varphi(q)}$에 적용한 것이다. 이 때 $p$ 위에 있는 prime ideal은 $(p,1-\zeta)$이고, $p=\Phi_q(1)=\prod_{a\in(\mathbb{Z}/q\mathbb{Z})^\times}(1-\zeta^a)$가 $1-\zeta$의 배수이므로 이는 $(1-\zeta)$와 같다. 

마지막으로 $\zeta^{q/p}$는 primitive $p$-th root of unity이므로 $N_{\mathbb{Q}(\zeta_p)/\mathbb{Q}}(1-\zeta^{q/p})=\Phi_p(1)=p$이고, $[\mathbb{K}:\mathbb{Q}(\zeta_p)]=q/p=p^{r-1}$이므로 $\lvert N_{\mathbb{K}/\mathbb{Q}}(\zeta^{q/p}-1)\rvert=p^{p^{r-1}}$이다. 따라서 식 (1)로부터 

$$\lvert\Delta_\mathbb{K}\rvert=\lvert N_{\mathbb{K}/\mathbb{Q}}(\Phi_q'(\zeta))\rvert=\frac{q^{\varphi(q)}}{p^{p^{r-1}}}=p^{rp^{r-1}(p-1)-p^{r-1}}$$

을 얻는다. 
:::

일반적인 $n$에 대해서는 prime의 거듭제곱에 대한 결과를 합치면 된다. 

::: 정리 4
$n\geq 3$에 대하여 $\mathbb{K}=\mathbb{Q}(\zeta_n)$의 ring of integers는 $\mathbb{Z}[\zeta_n]$이고, 그 discriminant는 

$$\Delta_\mathbb{K}=(-1)^{\varphi(n)/2}\frac{n^{\varphi(n)}}{\prod_{p\mid n}p^{\varphi(n)/(p-1)}}$$

이다. 
:::
::: 증명
우선 $n\geq 1$에 대하여 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\zeta_n]$이고 $\lvert\Delta_\mathbb{K}\rvert$가 주어진 식의 절댓값과 같다는 것을 $n$의 서로 다른 소인수의 개수에 대한 귀납법으로 보이자. $n=1$이면 자명하고, $n=p^r$인 경우는 [명제 3](#prop3){: data-lid="hyzrb" }이다. 이제 $q,m>1$이 서로소이고 $q$가 prime $p$의 거듭제곱이라 하고 $n=qm$이라 하자. $\zeta_n^m$과 $\zeta_n^q$는 각각 primitive $q$-th root of unity와 primitive $m$-th root of unity이고 $\zeta_n$은 이들의 거듭제곱의 곱이므로 $\mathbb{Q}(\zeta_n)$은 $\mathbb{Q}(\zeta_q)$와 $\mathbb{Q}(\zeta_m)$의 compositum이며, $\varphi(n)=\varphi(q)\varphi(m)$이다. 귀납적 가정에 의하여 $\lvert\Delta_{\mathbb{Q}(\zeta_q)}\rvert$는 $p$의 거듭제곱이고 $\Delta_{\mathbb{Q}(\zeta_m)}$의 소인수는 모두 $m$의 약수이므로 이들은 서로소이다. 따라서 [§판별식, ⁋명제 11](/ko/math/algebraic_number_theory/discriminants#prop11){: data-lid="kfkit" }에 의하여 $\mathcal{O}_\mathbb{K}$는 $\zeta_q^i\zeta_m^j$들로 생성되고, 이들은 모두 $\mathbb{Z}[\zeta_n]$의 원소이다. 또 $\lvert\Delta_\mathbb{K}\rvert=\lvert\Delta_{\mathbb{Q}(\zeta_q)}\rvert^{\varphi(m)}\lvert\Delta_{\mathbb{Q}(\zeta_m)}\rvert^{\varphi(q)}$이므로 주어진 식을 얻는다. 

$n\geq 3$이라면 $\mathbb{K}$의 $\mathbb{C}$로의 embedding은 $\zeta_n$을 실수가 아닌 복소수로 보내므로 모두 complex embedding이다. 즉 $r_2=\varphi(n)/2$이고, [§판별식, ⁋정리 12](/ko/math/algebraic_number_theory/discriminants#thm12){: data-lid="b09fb" }에 의하여 $\Delta_\mathbb{K}$의 부호는 $(-1)^{\varphi(n)/2}$이다. 
:::

가령 $\Delta_{\mathbb{Q}(\zeta_5)}=5^3=125$, $\Delta_{\mathbb{Q}(\zeta_8)}=2^8=256$, $\Delta_{\mathbb{Q}(\zeta_{12})}=2^4\cdot 3^2=144$이다. 

## 원분체에서의 소수의 분해

::: 정리 5
Prime $p$와 양의 정수 $n$에 대하여 $n=p^rm$, $p\nmid m$이라 하자. 그럼 $\mathbb{Q}(\zeta_n)$에서 $p$ 위에 있는 prime ideal들의 ramification index $e$, residue degree $f$, 개수 $g$는 다음과 같다. 

1. $e=\varphi(p^r)$이다. 
2. $f$는 $(\mathbb{Z}/m\mathbb{Z})^\times$에서의 $p$의 order, 즉 $p^f\equiv 1\pmod{m}$인 가장 작은 양의 정수이다. 
3. $g=\varphi(m)/f$이다. 
:::
::: 증명
우선 $r=0$, 즉 $n=m$인 경우를 생각하자. $m\leq 2$라면 $\mathbb{Q}(\zeta_m)=\mathbb{Q}$이므로 자명하고, $m\geq 3$이라 하자. $\Delta(\Phi_m)=\Delta_{\mathbb{Q}(\zeta_m)}$은 [정리 4](#thm4){: data-lid="s5m1i" }에 의하여 $p$로 나누어떨어지지 않으므로 $p$는 unramified이고, $\Phi_m$의 $\mathbb{F}_p[\x]$에서의 image는 중근을 갖지 않는다. 이제 $\mathbb{F}_p$의 algebraic closure에서 이 image의 해 $\overline{\zeta}$를 택하면, [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="6c0v0" }에 의하여 $f=[\mathbb{F}_p(\overline{\zeta}):\mathbb{F}_p]$이다. 

$\overline{\zeta}$의 order는 정확히 $m$이다. 실제로 $\overline{\zeta}^m=1$이고, 만일 $\overline{\zeta}$의 order가 $m$의 proper divisor $m'$이라면 $\overline{\zeta}$는 어떤 $d\mid m'$에 대한 $\overline{\Phi_d}$의 해이기도 하다. 그럼 $\overline{\zeta}$는 $\x^m-1=\prod_{d\mid m}\Phi_d(\x)$의 $\mathbb{F}_p[\x]$에서의 image의 중근이 되는데 ([\[체론\] §원분확대, ⁋명제 2](/ko/math/field_theory/cyclotomic_extensions#prop2){: data-lid="l6w2m" }), $p\nmid m$이므로 $\x^m-1$과 그 derivative $m\x^{m-1}$은 공통해를 갖지 않아 모순이다. 

$\mathbb{F}_p(\overline{\zeta})^\times$는 order $p^f-1$의 group이고 $\overline{\zeta}$를 포함하므로 $m\mid p^f-1$이다. 거꾸로 $p^k\equiv 1\pmod{m}$이라면 $\overline{\zeta}^{p^k}=\overline{\zeta}$이고, $x\mapsto x^{p^k}$는 $\mathbb{F}_p$를 고정하는 ring homomorphism이므로 ([\[체론\] §체, ⁋정리 10](/ko/math/field_theory/fields#thm10){: data-lid="e4n8j" }) $\mathbb{F}_p(\overline{\zeta})$의 $p^f$개의 원소는 모두 $\x^{p^k}-\x$의 해이다. 따라서 $f\leq k$이다. 이로써 둘째 결과를 얻고, 셋째 결과는 $efg=\varphi(m)$과 $e=1$에서 나온다. 

이제 일반적인 $n$을 생각하자. $\mathbb{Q}(\zeta_n)$은 $\mathbb{Q}(\zeta_{p^r})$과 $\mathbb{Q}(\zeta_m)$을 포함한다. [명제 3](#prop3){: data-lid="hiqmn" }에 의하여 $p$는 $\mathbb{Q}(\zeta_{p^r})$에서 ramification index $\varphi(p^r)$을 갖고, $f_m$과 $g_m$을 $\mathbb{Q}(\zeta_m)$에서의 residue degree와 prime ideal의 개수라 하면 [§소 아이디얼의 분해, ⁋명제 2](/ko/math/algebraic_number_theory/factorization_of_primes#prop2){: data-lid="jahho" }에 의하여 

$$e\geq \varphi(p^r),\qquad f\geq f_m,\qquad g\geq g_m$$

이다. 그런데 $efg=\varphi(n)=\varphi(p^r)\varphi(m)=\varphi(p^r)f_mg_m$이므로 모두 등호가 성립한다. 
:::

::: 따름정리 6
$n\not\equiv 2\pmod{4}$라 하자. Prime $p$가 $\mathbb{Q}(\zeta_n)$에서 ramified인 것과 $p\mid n$인 것이 동치이고, split completely하는 것과 $p\equiv 1\pmod{n}$인 것이 동치이다. 
:::
::: 증명
$\varphi(p^r)=1$인 것은 $r=0$이거나 $p^r=2$인 것과 동치이고, $n\not\equiv 2\pmod{4}$이므로 뒤의 경우는 일어나지 않는다. 따라서 첫째 주장을 얻는다. $p$가 split completely하는 것은 $e=f=1$인 것과 동치이고, 이는 $p\nmid n$이고 $p\equiv 1\pmod{n}$인 것과 동치이다. 
:::

::: 예시 7
$n=20=4\cdot 5$라 하면 $\varphi(20)=8$이다. $p=2$의 경우 $e=\varphi(4)=2$이고 $(\mathbb{Z}/5\mathbb{Z})^\times$에서 $2$의 order가 $4$이므로 $(e,f,g)=(2,4,1)$이다. $p=5$의 경우 $e=\varphi(5)=4$이고 $5\equiv 1\pmod{4}$이므로 $(e,f,g)=(4,1,2)$이다. $3$과 $7$은 $(\mathbb{Z}/20\mathbb{Z})^\times$에서 order가 $4$이므로 이들에 대해서는 $(e,f,g)=(1,4,2)$이다. 

$n=23$이라 하면 $2^{11}-1=2047=23\cdot 89$이고 $11$은 prime이므로 $(\mathbb{Z}/23\mathbb{Z})^\times$에서 $2$의 order는 $11$이다. 따라서 $2$는 $\mathbb{Q}(\zeta_{23})$에서 residue degree가 $11$인 두 prime ideal의 곱이다. 
:::

## 이차체와 원분체

마지막으로 두 종류의 number field를 비교하자. 홀수 prime $p$에 대하여 $p^\ast=(-1)^{(p-1)/2}p$라 하면 $p^\ast\equiv 1\pmod{4}$이다. 

::: 명제 8
다음이 성립한다. 

1. 홀수 prime $p$에 대하여, $\mathbb{Q}(\zeta_p)$에 포함된 quadratic field는 $\mathbb{Q}(\sqrt{p^\ast})$ 하나뿐이다. 
2. 임의의 quadratic field $\mathbb{K}$는 $\mathbb{Q}(\zeta_D)$, $D=\lvert\Delta_\mathbb{K}\rvert$에 포함된다. 
:::
::: 증명
1. $\Gal(\mathbb{Q}(\zeta_p)/\mathbb{Q})\cong \mathbb{F}_p^\times$는 order $p-1$의 cyclic group이므로 ([\[체론\] §거듭제곱근 가해성, ⁋보조정리 1](/ko/math/field_theory/solvability_by_radicals#lem1){: data-lid="ktyks" }) index $2$의 subgroup을 정확히 하나 갖고, [\[체론\] §갈루아 이론의 기본정리, ⁋정리 1](/ko/math/field_theory/fundamental_theorem_of_galois_theory#thm1){: data-lid="xi470" }에 의하여 $\mathbb{Q}(\zeta_p)$는 하나의 quadratic field $\mathbb{K}$를 포함한다. $\mathbb{K}$에서 ramified인 prime은 $\mathbb{Q}(\zeta_p)$에서도 ramified이므로 [따름정리 6](#cor6){: data-lid="if19t" }과 [§Different와 분기, ⁋따름정리 12](/ko/math/algebraic_number_theory/different_and_ramification#cor12){: data-lid="dalhe" }에 의하여 $\Delta_\mathbb{K}$의 소인수는 $p$뿐이다. 따라서 [명제 1](#prop1){: data-lid="nipe7" }에 의하여 $\mathbb{K}=\mathbb{Q}(\sqrt{d})$, $d\equiv 1\pmod{4}$이고 $d=\pm p$이므로 $d=p^\ast$이다. 
2. $\mathbb{K}=\mathbb{Q}(\sqrt{d})$라 하고, $d$의 홀수인 소인수들을 $p_1,\ldots, p_s$라 하자. 그럼 적당한 $u\in\{\pm 1,\pm 2\}$에 대하여 $d=up_1^\ast\cdots p_s^\ast$이고, 첫째 결과에 의하여 $\sqrt{p_1^\ast\cdots p_s^\ast}\in \mathbb{Q}(\zeta_{p_1\cdots p_s})$이다. $d\equiv 1\pmod{4}$라면 $u=1$이고 $D=p_1\cdots p_s$이므로 원하는 결과를 얻는다. $d\equiv 3\pmod{4}$라면 $u=-1$이고 $D=4p_1\cdots p_s$이며 $\sqrt{-1}\in \mathbb{Q}(\zeta_4)$이다. $d$가 짝수라면 $u=\pm 2$이고 $D=8p_1\cdots p_s$이며 $\sqrt{\pm 2}\in \mathbb{Q}(\zeta_8)$이다. 
:::

둘째 결과의 마지막 사실은 $\zeta_8+\zeta_8^{-1}$과 $\zeta_8-\zeta_8^{-1}$의 제곱이 각각 $2$와 $-2$라는 것으로부터 알 수 있다. 

이제 $D=\lvert\Delta_\mathbb{K}\rvert$라 하면 automorphism을 $\mathbb{K}$로 제한하는 것은 다음의 surjective homomorphism

$$\chi:(\mathbb{Z}/D\mathbb{Z})^\times\cong\Gal(\mathbb{Q}(\zeta_D)/\mathbb{Q})\rightarrow\Gal(\mathbb{K}/\mathbb{Q})\cong\{\pm 1\}$$

을 정의한다. 

::: 정리 9
Quadratic field $\mathbb{K}$와 $D=\lvert\Delta_\mathbb{K}\rvert$에 대하여, $D$를 나누지 않는 임의의 prime $p$는 $\chi_\mathbb{K}(p)=\chi(p\bmod D)$를 만족한다. 특히 $p$가 $\mathbb{K}$에서 split completely하는지는 $p$를 $D$로 나눈 나머지에만 의존한다. 
:::
::: 증명
$\mathbb{L}=\mathbb{Q}(\zeta_D)$라 하고 $\sigma=\sigma_p\in\Gal(\mathbb{L}/\mathbb{Q})$라 하자. [정리 4](#thm4){: data-lid="lq7dz" }에 의하여 $\mathcal{O}_\mathbb{L}$의 임의의 원소는 $x=\sum_ic_i\zeta_D^i$ ($c_i\in \mathbb{Z}$)의 꼴이고, 

$$x^p\equiv\sum_ic_i^p\zeta_D^{ip}\equiv\sum_ic_i\zeta_D^{ip}=\sigma(x)\pmod{p\mathcal{O}_\mathbb{L}}$$

이다. $x\in \mathcal{O}_\mathbb{K}$라면 $(x^p-\sigma(x))/p$는 $\mathbb{K}\cap \mathcal{O}_\mathbb{L}=\mathcal{O}_\mathbb{K}$의 원소이므로, 이 합동식은 $p\mathcal{O}_\mathbb{K}$를 법으로 해서도 성립한다. $p\nmid \Delta_\mathbb{K}$이므로 $p$는 $\mathbb{K}$에서 unramified이다. 

만일 $\sigma\vert_\mathbb{K}=\id_\mathbb{K}$라면, $p$ 위에 있는 $\mathcal{O}_\mathbb{K}$의 prime ideal $\mathfrak{p}$에 대하여 $\mathcal{O}_\mathbb{K}/\mathfrak{p}$의 모든 원소는 $\x^p-\x$의 해이다. 따라서 $\lvert \mathcal{O}_\mathbb{K}/\mathfrak{p}\rvert\leq p$, 즉 $f(\mathfrak{p}\mid p)=1$이고 $p$는 split completely한다. 

거꾸로 $p$가 split completely하여 $p\mathcal{O}_\mathbb{K}=\mathfrak{p}\mathfrak{p}'$, $\mathfrak{p}\neq \mathfrak{p}'$라 하자. 임의의 $x\in \mathfrak{p}$에 대하여 $\sigma(x)\equiv x^p\equiv 0\pmod{\mathfrak{p}}$이므로 $\sigma(\mathfrak{p})=\mathfrak{p}$이다. [§소 아이디얼의 분해, ⁋명제 4](/ko/math/algebraic_number_theory/factorization_of_primes#prop4){: data-lid="ddpdc" }에 의하여 $\Gal(\mathbb{K}/\mathbb{Q})$의 항등원이 아닌 원소는 $\mathfrak{p}$와 $\mathfrak{p}'$를 서로 바꾸므로, $\sigma\vert_\mathbb{K}=\id_\mathbb{K}$이다. 
:::

홀수 prime $q$에 대하여 $\mathbb{K}=\mathbb{Q}(\sqrt{q^\ast})$라 하면 $D=q$이고, $\chi$는 cyclic group $\mathbb{F}_q^\times$에서 $\{\pm 1\}$로의 유일한 surjective homomorphism이므로 르장드르 기호 $(-/q)$와 같다. 따라서 [정리 9](#thm9){: data-lid="z8mrl" }로부터 $q$와 다른 홀수 prime $p$에 대하여 $(q^\ast/p)=(p/q)$를 얻는다. 한편 [\[정수론\] §이차 잉여, ⁋따름정리 5](/ko/math/number_theory/quadratic_residues#cor5){: data-lid="9ftlr" }에 의하여 

$$\left(\frac{q^\ast}{p}\right)=\left(\frac{-1}{p}\right)^{(q-1)/2}\left(\frac{q}{p}\right)=(-1)^{\frac{p-1}{2}\cdot\frac{q-1}{2}}\left(\frac{q}{p}\right)$$

이므로, 이는 [\[정수론\] §이차 상호법칙, ⁋정리 1](/ko/math/number_theory/quadratic_reciprocity#thm1){: data-lid="ch4u2" }과 동치인 식이다. 

::: 예시 10
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$라 하면 $\Delta_\mathbb{K}=-20$이므로 $2$와 $5$가 ramified이다. [정리 9](#thm9){: data-lid="h9xib" }의 $\chi$의 kernel은 $(\mathbb{Z}/20\mathbb{Z})^\times$의 index $2$ subgroup이다. $-5\equiv 1\pmod{3}$이므로 $3$은 split completely하고, 따라서 $3$은 이 kernel에 속한다. $3$의 거듭제곱은 $3,9,7,1$이므로 kernel은 $\{1,3,7,9\}$이고, 

$$\chi_\mathbb{K}(p)=\begin{cases}\phantom{-}1&\text{if $p\equiv 1,3,7,9\pmod{20}$}\\-1&\text{if $p\equiv 11,13,17,19\pmod{20}$}\end{cases}$$

이다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{-23})$이라 하면 $\Delta_\mathbb{K}=-23$이고 $\mathbb{K}\subseteq \mathbb{Q}(\zeta_{23})$이다. $-23\equiv 1\pmod{8}$이므로 $2$는 $\mathbb{K}$에서 split completely하고, 이는 $2\equiv 5^2\pmod{23}$이라는 것과 일치한다. [예시 7](#ex7){: data-lid="kf6co" }에서 $2$는 $\mathbb{Q}(\zeta_{23})$에서도 두 개의 prime ideal로 분해되었으므로, $\mathbb{K}$에서 $2$ 위에 있는 두 prime ideal은 각각 $\mathbb{Q}(\zeta_{23})$에서 inert이다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.  
**[Was]** L. C. Washington, *Introduction to cyclotomic fields*, 2nd ed., Springer, 1997.
