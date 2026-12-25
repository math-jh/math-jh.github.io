---
title: "Hurwitz 수와 ELSV 공식"
description: "Projective line의 branched cover의 수를 symmetric group의 character와 cut-and-join equation으로 계산하고, genus 0의 Hurwitz 공식을 증명한다. ELSV 공식으로부터 Hodge class가 들어간 적분들과 λ_g formula, 그리고 ψ class의 intersection number의 점화식을 얻는다."
excerpt: "Hurwitz 수, cut-and-join equation, ELSV 공식과 λ_g formula"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/hurwitz_numbers
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 35

published: false
---

[§모듈라이 공간의 기약성](/ko/math/moduli_of_curves/irreducibility){: data-lid="wsck9" }에서 우리는 모든 곡선이 $\mathbb{P}^1$의 simple branched cover로 나타난다는 것과, 이러한 cover들이 symmetric group의 transposition들의 tuple로 분류된다는 것을 사용하여 $\mathcal{M}_g$의 irreducibility를 보였다. 이번 글에서는 이 cover들의 개수를 센다. Branch point를 고정하면 cover는 유한 개이고, 그 수는 symmetric group의 character로 계산된다. 한편 이 수는 Ekedahl, Lando, Shapiro, Vainshtein의 공식에 의하여 $\overline{\mathcal{M}}_{g,n}$ 위의 $\psi$ class와 $\lambda$ class의 적분과 같다. 따라서 cover를 세는 조합적인 식들은 moduli 위의 적분에 대한 식이 된다. 글 전체에서 base field는 $\mathbb{C}$이다. 

## Hurwitz 수의 정의

$\mu=(\mu_1,\ldots,\mu_n)$을 양의 정수들의 tuple이라 하고 

$$d=\sum_{i=1}^n\mu_i,\qquad k=2g-2+n+d\tag{1}$$

이라 하자. $\mathbb{C}\subseteq\mathbb{P}^1$의 서로 다른 $k$개의 점 $b_1,\ldots,b_k$를 고정한다. 

::: 정의 1
다음 조건을 만족하는 $(C;q_1,\ldots,q_n;f)$를 type $(g,\mu)$의 *simple Hurwitz cover*라 부르기로 한다. 

1. $C$는 connected이고 genus가 $g$인 compact Riemann surface, $f:C\rightarrow\mathbb{P}^1$은 degree $d$의 holomorphic map이다. 
2. $q_1,\ldots,q_n$은 $C$의 서로 다른 점이고 $f^{-1}(\infty)=\{q_1,\ldots,q_n\}$이며, $q_i$에서 $f$의 중복도는 $\mu_i$이다. 
3. 각 $b_j$ 위에는 중복도가 $2$인 점이 하나 있고 나머지 점의 중복도는 $1$이다. $f$는 $\infty,b_1,\ldots,b_k$ 바깥에서 unramified이다. 

$(C;q_i;f)$와 $(C';q'_i;f')$ 사이의 isomorphism은 $f'\circ\Phi=f$와 $\Phi(q_i)=q'_i$를 만족하는 biholomorphism $\Phi:C\rightarrow C'$이다. 이들의 isomorphism class에 대한 합 

$$H_{g,\mu}=\sum_{[C;q_i;f]}\frac{1}{\lvert\Aut(C;q_1,\ldots,q_n;f)\rvert}$$

을 *Hurwitz number<sub>Hurwitz 수</sub>*라 부른다. 
:::

조건을 만족하는 $f$에 대하여 $b_1,\ldots,b_k,\infty$에 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋따름정리 8](/ko/math/riemann_surfaces/monodromy#cor8){: data-lid="5m5d6" }을 적용하면 $2g-2=-2d+k+(d-n)$이고, 이것이 식 (1)이다. 정의에서 $\infty$ 위의 점들에는 번호가 붙어 있다. 번호를 잊고 $\mu$를 partition으로 보아 센 값은, 번호를 붙이는 방법이 $\lvert\Aut(\mu)\rvert$개이므로 $H_{g,\mu}/\lvert\Aut(\mu)\rvert$이다. 여기서 $\Aut(\mu)$는 $\mu_{\pi(i)}=\mu_i$를 만족하는 permutation $\pi\in S_n$들의 group이다. 문헌에서는 두 규약이 모두 쓰인다. 

::: 명제 2
$H_{g,\mu}$는 다음의 두 조건을 만족하는 transposition들의 tuple $(\sigma_1,\ldots,\sigma_k)\in S_d^k$의 개수에 $\lvert\Aut(\mu)\rvert/d!$를 곱한 것이다. 

1. $\sigma_1\cdots\sigma_k$의 cycle들의 길이는 $\mu_1,\ldots,\mu_n$이다. 
2. $\sigma_1,\ldots,\sigma_k$가 생성하는 subgroup은 $\{1,\ldots,d\}$에 transitive하게 act한다. 

특히 $H_{g,\mu}$는 $b_1,\ldots,b_k$의 선택과 무관하다. 
:::
::: 증명
번호 $q_i$를 잊은 cover $(C,f)$들을 먼저 세자. [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋따름정리 8](/ko/math/riemann_surfaces/monodromy#cor8){: data-lid="xol4q" }에 의하여 이들의 isomorphism class는 위의 두 조건을 만족하는 tuple들을 simultaneous conjugation으로 나눈 집합과 대응된다. $\infty$에 해당하는 permutation은 $(\sigma_1\cdots\sigma_k)^{-1}$이고, 이는 $\sigma_1\cdots\sigma_k$와 같은 cycle type을 갖는다. 한 tuple의 stabilizer는 이 tuple이 정의하는 $S_d$의 subgroup의 centralizer이고, 이는 branch point를 제외한 covering space의 automorphism들의 group, 즉 $\Aut(C,f)$와 같다. 따라서 orbit의 크기는 $d!/\lvert\Aut(C,f)\rvert$이고, tuple의 개수를 $d!$로 나눈 것은 $\sum_{[C,f]}1/\lvert\Aut(C,f)\rvert$이다. 

$(C,f)$를 고정하면 $\infty$ 위의 점들에 중복도가 맞도록 번호를 붙이는 방법은 $\lvert\Aut(\mu)\rvert$개이다. $\Aut(C,f)$는 이들의 집합에 act하고, 그 orbit들이 $(C;q_i;f)$의 isomorphism class이며 stabilizer가 $\Aut(C;q_i;f)$이다. 따라서 $\sum1/\lvert\Aut(C;q_i;f)\rvert=\lvert\Aut(\mu)\rvert/\lvert\Aut(C,f)\rvert$이고, 이를 $[C,f]$에 대하여 더하면 원하는 식을 얻는다. 
:::

::: 예시 3
$d=1$이면 transposition이 없으므로 $k=0$인 $H_{0,(1)}=1$을 제외하면 모두 $0$이다. $d=2$이면 $\sigma_j$는 모두 $(12)$이다. $\mu=(2)$이면 $k=2g+1$이고 tuple이 하나이므로 $H_{g,(2)}=1/2$이다. $\mu=(1,1)$이면 $k=2g+2$이고 $\lvert\Aut(\mu)\rvert=2$이므로 $H_{g,(1,1)}=1$이다. 어느 경우이든 $f$의 generic fiber의 두 점을 바꾸는 involution $\Phi$가 $f\circ\Phi=f$를 만족하지만, 뒤의 경우에는 $\Phi$가 $q_1,q_2$를 서로 바꾸므로 $\Aut(C;q_1,q_2;f)$는 자명하다. 

$d=3$, $g=0$인 경우를 계산하자. $\mu=(3)$이면 $k=2$이다. 두 transposition의 곱이 $3$-cycle인 것은 둘이 서로 다른 것이므로 tuple은 $6$개이고 $H_{0,(3)}=1$이다. $\mu=(2,1)$이면 $k=3$이다. 세 transposition의 곱은 항상 transposition이고 transitive가 아닌 것은 셋이 모두 같은 경우뿐이므로 tuple은 $27-3=24$개이고 $H_{0,(2,1)}=4$이다. $\mu=(1,1,1)$이면 $k=4$이고 tuple은 역시 $24$개이므로 $H_{0,(1,1,1)}=\frac{6}{6}\cdot24=24$이다. 마지막 값을 $\lvert\Aut(\mu)\rvert=6$으로 나눈 $4$는 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋예시 9](/ko/math/riemann_surfaces/monodromy#ex9){: data-lid="k7an8" }에서 센 것이다. 
:::

## Symmetric group의 character

우선 transitive라는 조건을 무시하고 tuple의 개수를 세자. $K_d\in\mathbb{C}[S_d]$를 모든 transposition의 합이라 하면, $K_d^k$에서 $\pi\in S_d$의 계수는 $\sigma_1\cdots\sigma_k=\pi$인 transposition들의 tuple의 개수이다. $K_d$는 $\mathbb{C}[S_d]$의 center에 속하므로 각각의 irreducible representation에 scalar로 작용한다. Partition $\nu\vdash d$에 대하여 $S^\nu$를 [\[대수적 조합론\] §대칭군의 표현, ⁋정의 2](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#def2){: data-lid="yr1wu" }의 Specht module, $\rchi^\nu$를 그 character, $f^\nu$를 그 차원이라 하자. $\nu$의 $i$번째 행, $j$번째 열의 칸 $(i,j)$에 대하여 $j-i$를 이 칸의 *content*라 부르고 

$$c(\nu)=\sum_{(i,j)\in\nu}(j-i)$$

로 적는다. 

::: 보조정리 4
$K_d$는 $S^\nu$에 $c(\nu)$를 곱하는 것으로 작용한다. 
:::
::: 증명
[\[대수적 조합론\] §대칭군의 표현, ⁋정리 7](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#thm7){: data-lid="wn1ip" }에 의하여 $S^\nu$는 irreducible이므로 $K_d$는 scalar로 작용한다. $\nu$의 numbering $t$를 하나 택하고, $v_t=\sum_{\alpha\in C_t}\sgn(\alpha)\{\alpha t\}$에 대하여 $K_dv_t$에서 tabloid $\{t\}$의 계수를 구하자. $v_t$에서 $\{t\}$의 계수는 $1$이므로 이 값이 그 scalar이다. $\{\sigma\alpha t\}=\{t\}$인 것은 $\sigma\alpha\in R_t$인 것과 같으므로 구하는 계수는 

$$\sum_{\alpha\in C_t}\sgn(\alpha)\cdot\bigl\lvert\{\sigma\mid\text{$\sigma$ is a transposition and $\sigma\alpha\in R_t$}\}\bigr\rvert$$

이다. $\alpha=\id$인 항은 $R_t$에 속하는 transposition의 개수이고, $\alpha=\sigma\in C_t$인 항들은 $C_t$에 속하는 transposition의 개수에 $-1$을 곱한 것이다. 

이밖에 다른 항은 없다. $\alpha\in C_t$와 $\beta=\sigma\alpha\in R_t$가 모두 $\id$가 아니라 하자. $\alpha$가 움직이는 숫자 $x$에 대하여 $\alpha(x)$는 $x$와 같은 열에 있으므로 $x$와 다른 행에 있고, $\beta(x)=\sigma(\alpha(x))$는 $x$와 같은 행에 있다. 따라서 $\sigma$는 $\alpha(x)$를 움직인다. $x$가 $\alpha$가 움직이는 숫자들을 모두 지나면 $\alpha(x)$도 그러하므로, $\alpha$가 움직이는 숫자는 모두 $\sigma$가 바꾸는 두 숫자에 속한다. 그럼 $\alpha=\sigma$이고 $\beta=\id$가 되어 모순이다. 

따라서 구하는 scalar는 $\sum_i\binom{\nu_i}{2}-\sum_j\binom{\nu'_j}{2}$이다. $\binom{\nu_i}{2}$는 $i$번째 행의 칸들에 대한 $j-1$의 합이고, $\binom{\nu'_j}{2}$는 $j$번째 열의 칸들에 대한 $i-1$의 합이므로 이 값은 $c(\nu)$이다. 
:::

Cycle type이 partition $\mu\vdash d$인 permutation은 $d!/z_\mu$개이다. ([\[대수적 조합론\] §대칭군의 표현, ⁋명제 1](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#prop1){: data-lid="7umq6" }) 

::: 명제 5
$\mu\vdash d$라 하고, $\sigma_1\cdots\sigma_k$의 cycle type이 $\mu$인 transposition들의 tuple $(\sigma_1,\ldots,\sigma_k)\in S_d^k$의 개수를 $N_k(\mu)$라 하자. 그럼 

$$N_k(\mu)=\frac{1}{z_\mu}\sum_{\nu\vdash d}f^\nu\rchi^\nu(\mu)c(\nu)^k$$

이다. 
:::
::: 증명
$\pi$를 cycle type이 $\mu$인 permutation이라 하고, $K_d^k$에서 $\pi$의 계수를 $a$라 하자. $\mathbb{C}[S_d]$ 위의 왼쪽 곱셈으로 주어지는 regular representation에서 $\id$의 trace는 $d!$이고 다른 permutation의 trace는 $0$이므로, $K_d^k\pi^{-1}$의 trace는 $d!a$이다. 한편 regular representation은 $\bigoplus_\nu(S^\nu)^{\oplus f^\nu}$와 isomorphic하고 $K_d^k$는 $S^\nu$에 $c(\nu)^k$로 작용하므로, 이 trace는 $\sum_\nu f^\nu c(\nu)^k\rchi^\nu(\pi^{-1})$이다. $\pi^{-1}$은 $\pi$와 conjugate이므로 $a=\frac{1}{d!}\sum_\nu f^\nu\rchi^\nu(\mu)c(\nu)^k$이고, $N_k(\mu)=(d!/z_\mu)a$이다. 
:::

$\mu=(d)$이면 $\sigma_1\cdots\sigma_k$가 길이 $d$의 cycle이므로 transitive라는 조건이 저절로 성립한다. 이 경우 위의 합을 끝까지 계산할 수 있다. 앞으로 

$$S(t)=\frac{\sinh(t/2)}{t/2}=1+\frac{t^2}{24}+\frac{t^4}{1920}+\cdots$$

으로 두고, power series $h(t)$에서 $t^m$의 계수를 $[t^m]h(t)$로 적는다. 

::: 명제 6
$d\geq1$이고 $k=2g-1+d$이면 

$$H_{g,(d)}=k!\cdot\frac{d^d}{d!}\cdot d^{2g-2}[t^{2g}]S(t)^{d-1}$$

이다. 특히 $H_{0,(d)}=d^{d-3}$이고 $H_{1,(d)}=(d^2-1)d^d/24$이다. 
:::
::: 증명
$z_{(d)}=d$이므로 [명제 2](#prop2){: data-lid="ttc5k" }와 [명제 5](#prop5){: data-lid="fgx53" }에 의하여 $H_{g,(d)}=\frac{1}{d\cdot d!}\sum_\nu f^\nu\rchi^\nu((d))c(\nu)^k$이다. [\[대수적 조합론\] §대칭군의 표현, ⁋따름정리 14](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#cor14){: data-lid="1nunx" }에 의하여 $\rchi^\nu((d))$는 $\nu$ 자신이 border strip일 때, 즉 $\nu=(d-r,1^r)$일 때에만 $0$이 아니고 그 값은 $(-1)^r$이다. 이 모양의 standard tableau는 첫 열에 놓일 $1$이 아닌 숫자 $r$개로 정해지므로 $f^\nu=\binom{d-1}{r}$이고, content의 합은 

$$c(\nu)=\frac{(d-r)(d-r-1)}{2}-\frac{r(r+1)}{2}=\frac{d(d-1-2r)}{2}$$

이다. 따라서 

$$\sum_{k\geq0}\frac{u^k}{k!}\sum_\nu f^\nu\rchi^\nu((d))c(\nu)^k=\sum_{r=0}^{d-1}(-1)^r\binom{d-1}{r}e^{ud(d-1-2r)/2}=\bigl(2\sinh(ud/2)\bigr)^{d-1}=(ud)^{d-1}S(ud)^{d-1}$$

이다. $k-(d-1)=2g$이므로 $u^k$의 계수는 $d^k[t^{2g}]S(t)^{d-1}$이고, $H_{g,(d)}=k!d^{k-1}[t^{2g}]S(t)^{d-1}/d!$이다. $k-1=d+2g-2$를 대입하면 원하는 식을 얻는다. $g=0$이면 $k!=(d-1)!$이고, $g=1$이면 $k!=(d+1)!$이고 $[t^2]S(t)^{d-1}=(d-1)/24$이다. 
:::

$H_{0,(d)}=d^{d-3}$은 $d$-cycle 하나를 $d-1$개의 transposition의 곱으로 나타내는 방법이 $d^{d-2}$개라는 것과 같다. $d$-cycle은 $(d-1)!$개이고 $(d-1)!d^{d-2}/d!=d^{d-3}$이기 때문이다. 

## Cut-and-join equation

$n\geq2$인 경우를 다루기 위하여 모든 $\mu$에 대한 Hurwitz 수를 generating function으로 모은다. $p_1,p_2,\ldots$를 변수라 하고 $p_\mu=p_{\mu_1}\cdots p_{\mu_n}$, $\partial_i=\partial/\partial p_i$로 적자. $\mathbb{Q}[p_1,p_2,\ldots]$는 $p_i$를 power sum으로 보면 symmetric function들의 ring이다. $\mathbb{C}[S_d]$에서 이 ring으로의 선형사상 $\Psi$를, cycle type이 $\mu$인 $\pi$에 대하여 $\Psi(\pi)=p_\mu$로 정의한다. 

::: 보조정리 7
미분연산자 

$$\mathcal{K}=\frac{1}{2}\sum_{i,j\geq1}\Bigl((i+j)p_ip_j\partial_{i+j}+ijp_{i+j}\partial_i\partial_j\Bigr)$$

에 대하여 $\Psi(K_dx)=\mathcal{K}\Psi(x)$가 성립한다. 
:::
::: 증명
$x=\pi\in S_d$에 대하여 보이면 충분하다. $(ab)\pi$의 cycle type은 $a,b$가 $\pi$의 같은 cycle에 속하면 이 cycle을 둘로 자른 것이고, 서로 다른 cycle에 속하면 두 cycle을 하나로 이은 것이다. 길이가 $m$인 cycle을 길이가 $i$와 $j$인 두 cycle로 자르는 $\{a,b\}$는 $i\neq j$이면 $m$개, $i=j$이면 $m/2$개이다. $i+j=m$인 순서쌍 $(i,j)$에 대한 합으로 적으면 이는 $\frac{1}{2}\sum_{i+j=m}m$이고, $\mathcal{K}$의 첫째 항이 된다. 길이가 $i$와 $j$인 서로 다른 두 cycle을 잇는 $\{a,b\}$는 $ij$개이고, $\partial_i\partial_jp_\mu$는 이러한 cycle들의 순서쌍을 세므로 둘째 항을 얻는다. 
:::

이제 $\mathbf{H}$를 connected cover의, $\mathbf{Z}$를 모든 tuple의 generating function이라 하자. 즉 

$$\mathbf{H}(t,p)=\sum_{g\geq0,n\geq1}\frac{1}{n!}\sum_{\mu\in\mathbb{Z}_{>0}^n}H_{g,\mu}\frac{t^k}{k!}p_\mu,\qquad\mathbf{Z}(t,p)=\sum_{d\geq0}\frac{1}{d!}\sum_{k\geq0}\frac{t^k}{k!}\Psi(K_d^k)$$

이고 첫째 식에서 $k$는 식 (1)의 수이다. 

::: 명제 8
$\mathbf{Z}=\exp(\mathbf{H})$이고, $\partial\mathbf{Z}/\partial t=\mathcal{K}\mathbf{Z}$이다. 또 

$$\mathbf{Z}=e^{t\mathcal{K}}e^{p_1}=\sum_\nu\frac{f^\nu}{\lvert\nu\rvert!}e^{tc(\nu)}s_\nu$$

이다. 여기서 $s_\nu$는 Schur function을 $p_i$들의 polynomial로 나타낸 것이다. 
:::
::: 증명
Tuple $(\sigma_1,\ldots,\sigma_k)\in S_d^k$가 생성하는 group의 orbit들을 $O_1,\ldots,O_r$이라 하자. 각각의 $\sigma_j$는 한 orbit 안의 두 숫자만을 바꾸므로, 이 tuple을 주는 것은 $\{1,\ldots,d\}$의 partition $O_1\sqcup\cdots\sqcup O_r$, 이에 맞추어 $\{1,\ldots,k\}$를 (공집합일 수도 있는) $r$개의 subset으로 나누는 것, 그리고 각 $O_i$ 위의 transitive한 tuple을 주는 것과 같다. $\Psi(\sigma_1\cdots\sigma_k)$는 각 orbit에서의 값의 곱이고, $\mathbf{Z}$는 $d$와 $k$에 대한 exponential generating function이므로, $\mathbf{Z}$는 transitive한 tuple들만을 모은 generating function의 exponential이다. Cycle type이 partition $\mu$인 transitive한 tuple의 개수를 $d!$로 나눈 것은 [명제 2](#prop2){: data-lid="404k8" }에 의하여 $H_{g,\mu}/\lvert\Aut(\mu)\rvert$이고, $\mu$를 재배열하여 얻는 tuple은 $n!/\lvert\Aut(\mu)\rvert$개이므로 이는 $\mathbf{H}$이다. 

[보조정리 7](#lem7){: data-lid="7p5cz" }에 의하여 $\Psi(K_d^k)=\mathcal{K}^k\Psi(\id)=\mathcal{K}^kp_1^d$이고, 이로부터 $\mathbf{Z}=e^{t\mathcal{K}}e^{p_1}$과 미분방정식을 얻는다. 마지막 등식은 [명제 5](#prop5){: data-lid="xierx" }와, [\[대수적 조합론\] §대칭군의 표현, §§Frobenius characteristic](/ko/math/algebraic_combinatorics/representations_of_symmetric_groups#frobenius-characteristic){: data-lid="nllpk" }의 식 $\rchi^\nu(\mu)=\langle s_\nu,p_\mu\rangle$에서 얻어지는 $s_\nu=\sum_\mu\rchi^\nu(\mu)p_\mu/z_\mu$에서 나온다. 
:::

::: 정리 9 (cut-and-join equation)
$\mathbf{H}$는 

$$\frac{\partial\mathbf{H}}{\partial t}=\frac{1}{2}\sum_{i,j\geq1}\Bigl((i+j)p_ip_j\partial_{i+j}\mathbf{H}+ijp_{i+j}\bigl(\partial_i\partial_j\mathbf{H}+\partial_i\mathbf{H}\cdot\partial_j\mathbf{H}\bigr)\Bigr)$$

를 만족한다. $h_g(\mu)=H_{g,\mu}/k!$로 두면 이는 $k=2g-2+n+d\geq1$인 모든 $(g,\mu)$에 대하여 

$$\begin{aligned}
k\cdot h_g(\mu)={}&\sum_{i<j}(\mu_i+\mu_j)h_g(\mu_i+\mu_j,\mu_{\widehat{ij}})\\
&+\frac{1}{2}\sum_{i=1}^n\sum_{a+b=\mu_i}ab\Bigl(h_{g-1}(a,b,\mu_{\widehat{i}})+\sum_{\substack{g_1+g_2=g\\I\sqcup J=\{1,\ldots,n\}\setminus\{i\}}}h_{g_1}(a,\mu_I)h_{g_2}(b,\mu_J)\Bigr)
\end{aligned}$$

이 성립한다는 것과 같다. 여기서 $\mu_I$는 $I$에 속하는 index의 성분들이고, $\mu_{\widehat{i}}$, $\mu_{\widehat{ij}}$는 표시된 index의 성분들을 뺀 것이며, $h_{-1}=0$이다. 
:::
::: 증명
첫째 식은 [명제 8](#prop8){: data-lid="lrsv2" }의 미분방정식에 $\mathbf{Z}=\exp(\mathbf{H})$를 대입하고 $\mathbf{Z}$로 나눈 것이다. 둘째 식은 첫째 식의 양변에 $\partial_{\mu_1}\cdots\partial_{\mu_n}$을 취하고 $p=0$을 대입한 뒤 $t^{k-1}$의 계수를 비교한 것이다. $\partial_{\mu_1}\cdots\partial_{\mu_n}\mathbf{H}$의 $p=0$에서의 값은 $\sum_gh_g(\mu)t^k$이다. 우변의 첫째 항에서는 $\partial_{\mu_i}$들 가운데 둘이 $p_ip_j$를, 둘째 항에서는 하나가 $p_{i+j}$를 미분하고, 나머지는 곱의 미분법에 따라 분배된다. 
:::

둘째 식의 우변에 나타나는 $h$들의 $k$는 좌변의 것보다 작으므로, 모든 Hurwitz 수는 $h_0((1))=1$로부터 귀납적으로 결정된다. 이 식은 branch point 하나를 움직여 $\infty$로 보낼 때 일어나는 일을 적은 것이다. $\infty$ 위의 두 점이 하나로 합쳐지거나, 한 점이 둘로 갈라지는데, 갈라진 뒤에 남은 cover는 connected이고 genus가 $1$만큼 작거나, 두 component로 나뉜다. 

Genus $0$에서는 이 점화식의 해를 구할 수 있다. 이를 위하여 다음의 두 사실을 사용한다. $\phi(m)=m^m/m!$, $\phi(0)=1$로 두자. 

첫째는 Lagrange inversion이다. $P(w)$가 상수항이 $0$인 power series이고 $x=we^{-P(w)}$이면, 임의의 power series $G(w)$를 $x$의 power series로 볼 때 

$$[x^m]\frac{G(w)}{1-wP'(w)}=[w^m]G(w)e^{mP(w)},\qquad[x^m]G(w)=\frac{1}{m}[w^{m-1}]G'(w)e^{mP(w)}\tag{2}$$

이다. 둘째 식에서는 $m\geq1$이다. 양변은 $P$와 $G$의 유한 개의 계수의 polynomial이므로 $P$와 $G$가 polynomial이라 해도 된다. $\dd{x}/x=(1-wP'(w))\dd{w}/w$이므로 첫째 식의 좌변은 

$$\frac{1}{2\pi\sqrt{-1}}\oint\frac{G(w)}{1-wP'(w)}\frac{\dd{x}}{x^{m+1}}=\frac{1}{2\pi\sqrt{-1}}\oint\frac{G(w)e^{mP(w)}}{w^{m+1}}\dd{w}$$

이고, 둘째 식은 $x\frac{d}{dx}G(w)=wG'(w)/(1-wP'(w))$에 첫째 식을 적용하고 $m$으로 나눈 것이다. 

둘째는 $T=xe^T$로 정의되는 power series $T(x)$에 관한 것이다. $D=x\frac{d}{dx}$라 하면 $P(w)=w$인 식 (2)로부터 

$$\frac{1}{1-T}=\sum_{m\geq0}\phi(m)x^m,\qquad T=\sum_{m\geq1}\frac{\phi(m)}{m}x^m,\qquad DT=\frac{T}{1-T}\tag{3}$$

을 얻는다. 

::: 보조정리 10
$l,m\geq1$이면 다음의 두 식이 성립한다. 

$$\sum_{\substack{i+j=m\\i,j\geq1}}\frac{\phi(i)\phi(j)}{i}=\Bigl(1-\frac{1}{m}\Bigr)\phi(m),\qquad l\phi(l)\sum_{j=0}^m\frac{\phi(m-j)\phi(j)}{j+l}=\sum_{r=l}^{m+l}\frac{l^rm^{m+l-r}}{r!(m+l-r)!}$$

:::
::: 증명
식 (3)에 의하여 $\sum_{i\geq1,j\geq0}\phi(i)\phi(j)x^{i+j}/i=T/(1-T)=1/(1-T)-1$이고, $x^m$의 계수는 $\phi(m)$이다. $j=0$인 항 $\phi(m)/m$을 빼면 첫째 식을 얻는다. 

둘째 식을 위하여 

$$l\phi(l)\sum_{j\geq0}\frac{\phi(j)}{j+l}x^{j+l}=e^{-lT}\sum_{r\geq l}\frac{(lT)^r}{r!}\tag{4}$$

임을 보이자. 양변은 상수항이 $0$이므로 $D$를 취한 것이 같으면 된다. 좌변에서는 $l\phi(l)x^l/(1-T)$를 얻는다. 우변을 $T$로 미분하면 합의 첫 항만 남아 $le^{-lT}(lT)^{l-1}/(l-1)!$이고, 여기에 $DT=T/(1-T)$를 곱하면 $l\phi(l)(Te^{-T})^l/(1-T)$이다. $Te^{-T}=x$이므로 둘은 같다. 

식 (4)에 $1/(1-T)$를 곱하고 $x^{m+l}$의 계수를 비교하자. 좌변은 보조정리의 좌변이 된다. 우변은 식 (2)의 첫째 식에 의하여 

$$[w^{m+l}]e^{(m+l)w}e^{-lw}\sum_{r\geq l}\frac{(lw)^r}{r!}=[w^{m+l}]e^{mw}\sum_{r\geq l}\frac{(lw)^r}{r!}$$

이고, 이는 보조정리의 우변이다. 
:::

::: 정리 11 (Hurwitz)
$\mu=(\mu_1,\ldots,\mu_n)$에 대하여 

$$H_{0,\mu}=(d+n-2)!d^{n-3}\prod_{i=1}^n\frac{\mu_i^{\mu_i}}{\mu_i!}$$

이다. 
:::
::: 증명
$\mu=(1)$이면 양변이 $1$이다. [정리 9](#thm9){: data-lid="iqki1" }의 점화식에서 $g=0$인 것은 $g=0$인 항들만을 포함하므로, $h_0(\mu)$를 $d^{n-3}\prod\phi(\mu_i)$로 바꾼 것이 $k=d+n-2\geq1$일 때 같은 점화식을 만족함을 보이면 된다. 변수 $x$를 더하여 

$$F=\sum_{n\geq1}\frac{1}{n!}\sum_{\mu\in\mathbb{Z}_{>0}^n}d^{n-3}\prod_{i=1}^n\phi(\mu_i)p_{\mu_i}\cdot x^d,\qquad D=x\frac{\partial}{\partial x},\qquad M=\sum_{i\geq1}p_i\partial_i$$

라 하면 보일 것은 

$$(M+D-2)F=\frac{1}{2}\sum_{i,j\geq1}\Bigl((i+j)p_ip_j\partial_{i+j}F+ijp_{i+j}\partial_iF\cdot\partial_jF\Bigr)\tag{5}$$

이다. $\mu=(1)$에 해당하는 항은 양변 모두 $0$이다. 

$P(w)=\sum_{i\geq1}\phi(i)p_iw^i$, $w=xe^{P(w)}$라 하자. $\frac{1}{n!}\sum_\mu\prod\phi(\mu_i)p_{\mu_i}$에서 $\sum\mu_i=d$인 항들의 합은 $[w^d]P(w)^n/n!$이므로, 식 (2)를 사용하면 

$$D^2F=\sum_{d\geq1}\frac{x^d}{d}[w^d]e^{dP(w)}=P(w),\qquad D\partial_iF=\phi(i)\sum_{d\geq i}\frac{x^d}{d}[w^{d-i}]e^{dP(w)}=\frac{\phi(i)w^i}{i}$$

이다. 실제로 $[x^d]P(w)=\frac{1}{d}[w^{d-1}]P'(w)e^{dP(w)}=\frac{1}{d^2}[w^{d-1}]\frac{d}{dw}e^{dP(w)}=\frac{1}{d}[w^d]e^{dP(w)}$이고 $[x^d]w^i=\frac{i}{d}[w^{d-i}]e^{dP(w)}$이다. $Dw=w/(1-wP'(w))$를 사용하여 양변에 $D$를 취해 보면 

$$DF=\sum_{i\geq1}\frac{\phi(i)p_iw^i}{i}-\frac{P(w)^2}{2},\qquad\partial_iF=\frac{\phi(i)}{i}\Bigl(\frac{w^i}{i}-\sum_{j\geq1}\frac{j\phi(j)p_jw^{i+j}}{i+j}\Bigr)$$

도 확인할 수 있다. 

식 (5)의 양변은 $x$에 대한 상수항이 $0$이므로 $D$를 취하여 비교하면 된다. 좌변은 $\sum_ip_iD\partial_iF+D^2F-2DF$이므로 

$$P(w)+P(w)^2-\sum_{i\geq1}\frac{\phi(i)p_iw^i}{i}$$

이다. 우변의 둘째 항에서 $D(\partial_iF\cdot\partial_jF)$의 두 항은 $i,j$를 바꾼 것이므로, 우변은 

$$\frac{1}{2}\sum_{i,j}\phi(i+j)p_ip_jw^{i+j}+\sum_{i,j}\frac{\phi(i)\phi(j)}{i}p_{i+j}w^{i+j}-\sum_{i,j,l}\frac{\phi(i)\phi(j)l\phi(l)}{i+l}p_{i+j}p_lw^{i+j+l}$$

이다. $p_m$에 대하여 일차인 항의 계수를 비교하면 [보조정리 10](#lem10){: data-lid="gfyfr" }의 첫째 식이 된다. 이차인 항을 비교하기 위하여 $B(m,l)=\sum_{i+j=m,i,j\geq1}\phi(i)\phi(j)/(i+l)$로 두면, 필요한 식은 모든 $m,l\geq1$에 대하여 

$$2\phi(m)\phi(l)=\phi(m+l)-l\phi(l)B(m,l)-m\phi(m)B(l,m)$$

이다. [보조정리 10](#lem10){: data-lid="vl8xc" }의 둘째 식의 좌변에서 $j=0$인 항과 $j=m$인 항을 떼어 내면 이는 $l\phi(l)B(m,l)+\phi(m)\phi(l)\bigl(1+\frac{l}{m+l}\bigr)$이다. 여기에 $m,l$을 바꾼 것을 더하면 $l\phi(l)B(m,l)+m\phi(m)B(l,m)+3\phi(m)\phi(l)$이 된다. 한편 둘째 식의 우변에 $m,l$을 바꾸고 $r$을 $m+l-r$로 바꾼 것을 더하면 이항정리의 모든 항이 나타나고 $r=l$인 항이 두 번 나타나므로 $\frac{(m+l)^{m+l}}{(m+l)!}+\frac{l^lm^m}{l!m!}=\phi(m+l)+\phi(m)\phi(l)$이다. 둘을 비교하면 원하는 식을 얻는다. 
:::

$d=3$이면 이 식은 $H_{0,(3)}=1$, $H_{0,(2,1)}=3!\cdot\frac{1}{3}\cdot2=4$, $H_{0,(1,1,1)}=4!=24$를 주고, 이는 [예시 3](#ex3){: data-lid="hwlhm" }의 값과 같다. 

## ELSV 공식

[정리 11](#thm11){: data-lid="o9pay" }의 우변에서 $\prod\mu_i^{\mu_i}/\mu_i!$와 $k!$를 제외하면 $n\geq3$일 때 $\mu_i$들의 polynomial $(\mu_1+\cdots+\mu_n)^{n-3}$이 남는다. [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋정리 9](/ko/math/intersection_theory/pointed_rational_curves#thm9){: data-lid="rb98f" }에 의하면 이 polynomial은 

$$(\mu_1+\cdots+\mu_n)^{n-3}=\sum_{a_1+\cdots+a_n=n-3}\frac{(n-3)!}{a_1!\cdots a_n!}\prod_{i=1}^n\mu_i^{a_i}=\int_{\overline{\mathcal{M}}_{0,n}}\frac{1}{(1-\mu_1\psi_1)\cdots(1-\mu_n\psi_n)}$$

이다. 여기서 분수는 $\prod_i\sum_{a\geq0}\mu_i^a\psi_i^a$를 뜻하고, 적분은 degree가 $\overline{\mathcal{M}}_{0,n}$의 차원과 같은 항만을 취한다. 임의의 genus에서는 [§Hodge bundle과 tautological class, ⁋정의 1](/ko/math/moduli_of_curves/hodge_bundle#def1){: data-lid="o4kxi" }의 $\lambda_j=c_j(\mathbb{E})$가 함께 나타난다. 

::: 정리 12 (Ekedahl–Lando–Shapiro–Vainshtein)
$2g-2+n>0$이고 $\mu_1,\ldots,\mu_n$이 양의 정수이면 

$$H_{g,\mu}=(2g-2+n+d)!\prod_{i=1}^n\frac{\mu_i^{\mu_i}}{\mu_i!}\int_{\overline{\mathcal{M}}_{g,n}}\frac{1-\lambda_1+\lambda_2-\cdots+(-1)^g\lambda_g}{(1-\mu_1\psi_1)\cdots(1-\mu_n\psi_n)}$$

이다. 
:::

적분은 stack $\overline{\mathcal{M}}_{g,n}$ 위의 것이고, 분자는 $\mathbb{E}^\vee$의 total Chern class이다. [정의 1](#def1){: data-lid="zojzu" }에서 $\infty$ 위의 점들에 번호를 붙이지 않았다면 우변을 $\lvert\Aut(\mu)\rvert$로 나누어야 한다. 이 정리는 증명하지 않고 사용한다. 정리의 가정에서 빠진 $(0,1)$과 $(0,2)$에서는 moduli stack이 정의되지 않지만, 우변의 적분을 각각 $\mu_1^{-2}$과 $(\mu_1+\mu_2)^{-1}$로 정하면 [정리 11](#thm11){: data-lid="xc0yj" }에 의하여 등식이 그대로 성립한다. 앞으로 $2g-2+n>0$일 때 

$$\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_j\rangle_g=\int_{\overline{\mathcal{M}}_{g,n}}\psi_1^{a_1}\cdots\psi_n^{a_n}\lambda_j$$

로 적는다. $\lambda_0=1$인 경우는 [§ψ class의 교차수와 Witten 추정, ⁋정의 1](/ko/math/moduli_of_curves/witten_conjecture#def1){: data-lid="em2n9" }의 intersection number이고, 이 값은 $\sum a_i+j=3g-3+n$일 때에만 $0$이 아닐 수 있다. 

::: 따름정리 13
$2g-2+n>0$이라 하자. $\mu_1,\ldots,\mu_n$에 대한 polynomial 

$$P_{g,n}(\mu)=\sum_{j=0}^g(-1)^j\sum_{a_1+\cdots+a_n=3g-3+n-j}\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_j\rangle_g\mu_1^{a_1}\cdots\mu_n^{a_n}$$

에 대하여 $H_{g,\mu}=(2g-2+n+d)!P_{g,n}(\mu)\prod_i\mu_i^{\mu_i}/\mu_i!$이다. $P_{g,n}$의 항들의 degree는 $2g-3+n$ 이상 $3g-3+n$ 이하이다. 
:::

따름정리는 [정리 12](#thm12){: data-lid="ayox9" }를 전개한 것이지만, 두 방향으로 쓰인다. 고정된 $(g,n)$에 대하여 유한 개의 Hurwitz 수를 알면 $P_{g,n}$이 결정되므로 모든 $\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_j\rangle_g$를 얻는다. $P_{g,n}$의 최고차항은 $\psi$ class만의 적분이고, 최저차항은 $\lambda_g$가 들어간 적분이다. $n=1$이면 Hurwitz 수를 [명제 6](#prop6){: data-lid="14yn5" }에서 이미 계산하였다. 

::: 정리 14
$g\geq1$이면 $d$에 대한 polynomial의 등식 

$$\sum_{j=0}^g(-1)^jd^{g-j}\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{3g-2-j}\lambda_j=[t^{2g}]S(t)^{d-1}$$

이 성립한다. 특히 $B_{2g}$를 Bernoulli number라 하면 

$$\begin{aligned}
\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{3g-2}&=\frac{1}{24^gg!},\\
\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{3g-3}\lambda_1&=\frac{1}{24^g(g-1)!}\Bigl(1+\frac{g-1}{5}\Bigr),\\
\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{2g-2}\lambda_g&=\frac{2^{2g-1}-1}{2^{2g-1}}\frac{\lvert B_{2g}\rvert}{(2g)!}
\end{aligned}$$

이다. 
:::
::: 증명
[따름정리 13](#cor13){: data-lid="ztkjq" }과 [명제 6](#prop6){: data-lid="t2lzu" }을 비교하고 $d^{2g-2}$로 나누면 모든 양의 정수 $d$에 대하여 첫째 식을 얻는다. $S(t)^{d-1}=\exp((d-1)\log S(t))$의 계수는 $d$의 polynomial이므로 이는 polynomial의 등식이다. 

$\log S(t)=\frac{t^2}{24}-\frac{t^4}{2880}+\cdots$이므로 $[t^{2g}]S(t)^{d-1}$은 $d$에 대하여 $g$차이고 최고차항의 계수는 $1/(24^gg!)$이다. $d^{g-1}$의 계수는 $\frac{(d-1)^g}{24^gg!}$에서 $-\frac{g}{24^gg!}$이, $\log S$의 둘째 항을 한 번 사용한 $\frac{(d-1)^{g-1}}{(g-2)!}\cdot\frac{1}{24^{g-2}}\cdot\bigl(-\frac{1}{2880}\bigr)$에서 $-\frac{1}{24^g(g-2)!}\cdot\frac{24^2}{2880}$이 나온다. $24^2/2880=1/5$이므로 부호를 바꾸면 둘째 값을 얻는다. $g=1$이면 뒤의 항은 없다. 

마지막으로 $d=0$을 대입하면 

$$(-1)^g\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{2g-2}\lambda_g=[t^{2g}]\frac{t/2}{\sinh(t/2)}$$

이다. $\frac{x}{\sinh x}=\frac{2x}{e^x-1}-\frac{2x}{e^{2x}-1}=-\sum_{m\geq0}\frac{2(2^{2m-1}-1)B_{2m}}{(2m)!}x^{2m}$에 $x=t/2$를 대입하고 $B_{2g}$의 부호가 $(-1)^{g+1}$임을 사용하면 셋째 값을 얻는다. 
:::

첫째 값은 [§ψ class의 교차수와 Witten 추정, ⁋따름정리 7](/ko/math/moduli_of_curves/witten_conjecture#cor7){: data-lid="w54lf" }에서 KdV equation으로부터 얻은 것과 같다. 여기서는 KdV equation을 사용하지 않았다. 앞으로 셋째 값을 

$$b_g=\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{2g-2}\lambda_g=\frac{2^{2g-1}-1}{2^{2g-1}}\frac{\lvert B_{2g}\rvert}{(2g)!}$$

로 적는다. $b_1=1/24$, $b_2=7/5760$, $b_3=31/967680$이다. 

::: 예시 15
$g=1$이면 [정리 14](#thm14){: data-lid="6cn89" }의 우변은 $(d-1)/24$이므로 $\int_{\overline{\mathcal{M}}_{1,1}}\psi_1=\int_{\overline{\mathcal{M}}_{1,1}}\lambda_1=1/24$이고, 이는 [§Mumford의 공식, ⁋예시 10](/ko/math/moduli_of_curves/mumford_formula#ex10){: data-lid="yapen" }의 값이다. $g=2$이면 

$$[t^4]S(t)^{d-1}=\frac{(d-1)^2}{1152}-\frac{d-1}{2880}=\frac{d^2}{1152}-\frac{d}{480}+\frac{7}{5760}$$

이므로 $\overline{\mathcal{M}}_{2,1}$에서 $\int\psi_1^4=1/1152$, $\int\psi_1^3\lambda_1=1/480$, $\int\psi_1^2\lambda_2=7/5760$이다. 

첫째 값은 [§Mumford의 공식, ⁋예시 12](/ko/math/moduli_of_curves/mumford_formula#ex12){: data-lid="2wyqe" }에서 Grothendieck–Riemann–Roch로 얻은 것과 같다. 나머지 둘도 ELSV 공식과 독립적으로 확인할 수 있다. [§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="c57fl" }의 $10\lambda_1=\delta_0+2\delta_1$을 $\overline{\mathcal{M}}_{2,1}$로 pullback하자. $\delta_0$ 위의 적분은 $\overline{\mathcal{M}}_{1,3}$ 위의 적분의 절반이고, $\delta_1$ 위의 적분은 $\overline{\mathcal{M}}_{1,2}\times\overline{\mathcal{M}}_{1,1}$ 위의 적분이다. $\psi_1^3$은 차원 $2$인 $\overline{\mathcal{M}}_{1,2}$에서 $0$이고 [§ψ class의 교차수와 Witten 추정, ⁋명제 2](/ko/math/moduli_of_curves/witten_conjecture#prop2){: data-lid="4ad3y" }의 string equation에 의하여 $\int_{\overline{\mathcal{M}}_{1,3}}\psi_1^3=1/24$이므로 $\int\psi_1^3\lambda_1=\frac{1}{10}\cdot\frac{1}{2}\cdot\frac{1}{24}=\frac{1}{480}$이다. 또 [§Mumford의 공식, ⁋따름정리 9](/ko/math/moduli_of_curves/mumford_formula#cor9){: data-lid="xxiro" }에 의하여 $\lambda_2=\lambda_1^2/2$이고, 남은 $\lambda_1$은 $\overline{\mathcal{M}}_{1,3}$에서 $\lambda_1$로, $\overline{\mathcal{M}}_{1,2}\times\overline{\mathcal{M}}_{1,1}$에서 두 성분의 $\lambda_1$의 합으로 pullback된다. $\overline{\mathcal{M}}_{1,3}$의 $\lambda_1$은 $\overline{\mathcal{M}}_{1,1}$에서의 pullback이므로 string equation과 같은 논증으로 $\int_{\overline{\mathcal{M}}_{1,3}}\psi_1^2\lambda_1=1/24$이고, 

$$\int_{\overline{\mathcal{M}}_{2,1}}\psi_1^2\lambda_2=\frac{1}{20}\Bigl(\frac{1}{2}\cdot\frac{1}{24}+2\cdot\frac{1}{24}\cdot\frac{1}{24}\Bigr)=\frac{1}{20}\cdot\frac{14}{576}=\frac{7}{5760}$$

이다. 
:::

$d=1$이면 [정리 14](#thm14){: data-lid="0jnfh" }의 우변은 $g\geq1$에서 $0$이다. 이는 degree $1$의 map이 isomorphism뿐이라는 사실이 주는 관계식이고, $g=2$에서는 $\frac{5-12+7}{5760}=0$이다. 

## 점의 개수에 대한 점화식

[정리 12](#thm12){: data-lid="o3r25" }를 사용하면 cut-and-join equation을 $\overline{\mathcal{M}}_{g,n}$ 위의 적분들 사이의 관계식으로 옮길 수 있다. 변수 $x_1,\ldots,x_n$에 대하여 

$$W_{g,n}(x_1,\ldots,x_n)=\sum_{\mu\in\mathbb{Z}_{>0}^n}h_g(\mu)x_1^{\mu_1}\cdots x_n^{\mu_n}$$

이라 하고, $D_i=x_i\partial/\partial x_i$, $T_i=T(x_i)$, $v_i=1/(1-T_i)$로 적자. $a\geq0$에 대하여 $\Phi_a(x)=\sum_{m\geq1}m^a\phi(m)x^m$이라 하면, [따름정리 13](#cor13){: data-lid="fq0ck" }에 의하여 $2g-2+n>0$일 때 

$$W_{g,n}=\sum_{j=0}^g(-1)^j\sum_{a_1+\cdots+a_n=3g-3+n-j}\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_j\rangle_g\Phi_{a_1}(x_1)\cdots\Phi_{a_n}(x_n)\tag{6}$$

이다. 

::: 보조정리 16
$v=1/(1-T(x))$라 하면 $Dv=v^2(v-1)$이다. $\Phi_0=v-1$이고, $a\geq1$이면 $\Phi_a$는 $v^{a+1},\ldots,v^{2a+1}$의 일차결합으로 $v^{2a+1}$의 계수는 $(2a-1)!!$, $v^{a+1}$의 계수는 $(-1)^aa!$이다. 
:::
::: 증명
식 (3)에 의하여 $\Phi_0=v-1$이고 $DT=T/(1-T)=v-1$이므로 $Dv=v^2DT=v^2(v-1)$이다. $\Phi_a=D^a\Phi_0$이고 $Dv^e=e(v^{e+2}-v^{e+1})$이므로, 나머지는 $a$에 대한 귀납법으로 얻어진다. 
:::

따라서 $2g-2+n>0$이면 $W_{g,n}$은 $v_1,\ldots,v_n$의 polynomial이다. $v_i$는 $v_i-1=x_i+\cdots$인 power series이므로 $v_1,\ldots,v_n$은 algebraically independent이고, 이 polynomial은 유일하게 정해진다. 

::: 명제 17
$2g-2+n>0$이고 $(g,n)\neq(0,3),(1,1)$이라 하자. $v_1,\ldots,v_n$의 polynomial로서 

$$\begin{aligned}
\Bigl(2g-2+n+\sum_{i=1}^nv_i(v_i-1)\frac{\partial}{\partial v_i}\Bigr)W_{g,n}={}&\sum_{i<j}\frac{(v_i-1)(v_j-1)}{v_i-v_j}\Bigl(v_i^4\frac{\partial W_{g,n-1}}{\partial v_i}(v_i,v_{\widehat{ij}})-v_j^4\frac{\partial W_{g,n-1}}{\partial v_j}(v_j,v_{\widehat{ij}})\Bigr)\\
&+\frac{1}{2}\sum_{i=1}^n\Bigl(D_aD_bW_{g-1,n+1}(v_a,v_b,v_{\widehat{i}})\Big\vert_{v_a=v_b=v_i}+\sum D_iW_{g_1,\lvert I\rvert+1}(v_i,v_I)D_iW_{g_2,\lvert J\rvert+1}(v_i,v_J)\Bigr)
\end{aligned}$$

이다. 여기서 $D_i=v_i^2(v_i-1)\partial/\partial v_i$이고, 마지막 합은 $g_1+g_2=g$, $I\sqcup J=\{1,\ldots,n\}\setminus\{i\}$이며 $2g_1-1+\lvert I\rvert>0$, $2g_2-1+\lvert J\rvert>0$인 것들에 대한 것이다. $n=1$이거나 $g=0$이어서 정의되지 않는 항은 $0$으로 둔다. 
:::
::: 증명
[정리 9](#thm9){: data-lid="y0fbo" }의 둘째 식에 $x^\mu$를 곱하여 더하자. $\sum_{a+b=m,a,b\geq1}x^ay^b=(x^my-xy^m)/(x-y)$이므로 

$$\begin{aligned}
\Bigl(2g-2+n+\sum_iD_i\Bigr)W_{g,n}={}&\sum_{i<j}\frac{x_jD_iW_{g,n-1}(x_i,x_{\widehat{ij}})-x_iD_jW_{g,n-1}(x_j,x_{\widehat{ij}})}{x_i-x_j}\\
&+\frac{1}{2}\sum_i\Bigl(D_aD_bW_{g-1,n+1}\Big\vert_{x_a=x_b=x_i}+\sum D_iW_{g_1,\lvert I\rvert+1}D_iW_{g_2,\lvert J\rvert+1}\Bigr)
\end{aligned}$$

이다. 이 마지막 합은 $(0,1)$과 $(0,2)$를 포함한 모든 항에 대한 것이고, $(g,n)$에 대한 가정에 의하여 이들은 $2g'-2+n'>0$인 $W_{g',n'}$과의 곱으로만 나타난다. 

[정리 11](#thm11){: data-lid="zhubo" }과 식 (3)에 의하여 $D_1W_{0,1}=\sum_m\phi(m)x_1^m/m=T_1$이다. 따라서 $(0,1)$이 나타나는 두 항은 합하여 $\sum_iT_iD_iW_{g,n}$이고, 이를 좌변으로 옮기면 $(1-T_i)D_i=v_i(v_i-1)\partial/\partial v_i$를 얻는다. 또 

$$W_{0,2}(x_1,x_2)=\sum_{a,b\geq1}\frac{\phi(a)\phi(b)}{a+b}x_1^ax_2^b=\log\frac{T_1-T_2}{x_1-x_2}-T_1-T_2$$

이다. 실제로 둘 다 상수항이 $0$이고, $T_1-T_2=(v_1-v_2)/v_1v_2$이므로 우변에 $D_1+D_2$를 취하면 $\frac{v_1-v_2}{T_1-T_2}-1-(v_1-1)-(v_2-1)=(v_1-1)(v_2-1)$이 되어 좌변에 $D_1+D_2$를 취한 $\Phi_0(x_1)\Phi_0(x_2)$와 같다. $D_1+D_2$는 $x_1^ax_2^b$에 $a+b$를 곱하므로 이로부터 등식이 나온다. 

이제 $\{i,j\}$를 고정하고 $D_iW_{g,n-1}(x_i,x_{\widehat{ij}})$의 계수를 모으자. 우변의 첫째 합에서 $x_j/(x_i-x_j)$가, $(0,2)$가 나타나는 항들에서 $D_iW_{0,2}(x_i,x_j)$가 나오므로 그 합은 

$$\frac{x_j}{x_i-x_j}+\frac{v_i-1}{T_i-T_j}-\frac{x_i}{x_i-x_j}-(v_i-1)=\frac{(v_i-1)v_iv_j}{v_i-v_j}-v_i=\frac{v_i^2(v_j-1)}{v_i-v_j}$$

이다. $D_iW_{g,n-1}=v_i^2(v_i-1)\partial W_{g,n-1}/\partial v_i$를 곱하고 $i,j$를 바꾼 것을 더하면 원하는 식을 얻는다. 
:::

이 식의 양변에서 degree가 가장 작은 부분과 가장 큰 부분을 비교하면 각각 $\lambda_g$가 들어간 적분과 $\psi$ class만의 적분에 대한 식을 얻는다. 먼저 작은 쪽을 보자. 다음의 정리는 Getzler와 Pandharipande가 추측하고 Faber와 Pandharipande가 증명한 것으로, *$\lambda_g$ formula*라 불린다. 여기서 싣는 증명은 Goulden, Jackson, Vakil의 것을 따른다. 

::: 정리 18 (Faber–Pandharipande)
$g\geq1$, $n\geq1$이고 $a_1+\cdots+a_n=2g-3+n$이면 

$$\int_{\overline{\mathcal{M}}_{g,n}}\psi_1^{a_1}\cdots\psi_n^{a_n}\lambda_g=\frac{(2g-3+n)!}{a_1!\cdots a_n!}\int_{\overline{\mathcal{M}}_{g,1}}\psi_1^{2g-2}\lambda_g$$

이다. 
:::
::: 증명
$v_1,\ldots,v_n$의 polynomial에서 $v_1\cdots v_n$으로 나누어지는 monomial들만 모은 것을 full part라 부르기로 하자. 식 (6)과 [보조정리 16](#lem16){: data-lid="q1fxx" }에 의하여, $\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_j\rangle_g$에 해당하는 항의 full part의 monomial은 $v_i$의 지수가 $a_i+1$ 이상이므로 degree가 $3g-3+2n-j$ 이상이다. 따라서 $W_{g,n}$의 full part의 degree는 $2g-3+2n$ 이상이고, degree가 $2g-3+2n$인 부분은 

$$L_{g,n}=(-1)^{3g-3+n}\sum_{a_1+\cdots+a_n=2g-3+n}\langle\tau_{a_1}\cdots\tau_{a_n}\lambda_g\rangle_g\prod_{i=1}^na_i!v_i^{a_i+1}$$

이다. 정리는 

$$L_{g,n}=(-1)^{3g-3+n}b_g(2g-3+n)!\sum_{\substack{e_1,\ldots,e_n\geq1\\e_1+\cdots+e_n=2g-3+2n}}v_1^{e_1}\cdots v_n^{e_n}\tag{7}$$

이라는 것과 같다. $n=1$이면 이는 $b_g$의 정의이다. 

$n\geq2$라 하고 [명제 17](#prop17){: data-lid="4gxm2" }의 양변의 full part에서 degree가 $2g-3+2n$인 부분을 비교하자. 좌변에서 $v_i^2\partial/\partial v_i$는 degree를 $1$만큼 올리므로 기여하지 않고, 나머지는 $L_{g,n}$에 $2g-2+n-(2g-3+2n)=-(n-1)$을 곱한 것이다. 우변의 첫째 합에서 $W_{g,n-1}$의 monomial이 $v_i$에 대하여 $v_i^e$이면 $e\geq1$이고 

$$\frac{v_i^4\cdot ev_i^{e-1}-v_j^4\cdot ev_j^{e-1}}{v_i-v_j}=e\sum_{\substack{p+q=e+2\\p,q\geq0}}v_i^pv_j^q$$

이다. $W_{g,n-1}$의 monomial이 나머지 변수들로 나누어져야 하므로 그 degree는 $2g-5+2n$ 이상이고, 위의 식은 degree를 $2$만큼 올린다. 따라서 $(v_i-1)(v_j-1)$에서는 $1$만이 기여하고, $L_{g,n-1}$에서 $p,q\geq1$인 항들이 남는다. 둘째 합의 항들은 degree가 더 크다. $D_aD_bW_{g-1,n+1}$에서 $D$는 상수를 없애므로 $v_a,v_b$의 지수는 양수이고, $D$가 degree를 적어도 $1$씩 올리므로 그 degree는 $2(g-1)-3+2(n+1)+2=2g-1+2n$ 이상이다. 마찬가지로 곱의 항의 degree는 $(2g_1-1+2\lvert I\rvert)+(2g_2-1+2\lvert J\rvert)+2=2g-2+2n$ 이상이다. 

따라서 $-(n-1)L_{g,n}$은 $L_{g,n-1}$의 각 monomial의 $v_i^e$를 $e\sum_{p+q=e+2,p,q\geq1}v_i^pv_j^q$로 바꾼 것을 $i<j$에 대하여 더한 것이다. 식 (7)이 $n-1$에서 성립한다고 하면, 이 합에서 $v_1^{e_1}\cdots v_n^{e_n}$의 계수는 

$$(-1)^{3g-4+n}b_g(2g-4+n)!\sum_{i<j}(e_i+e_j-2)=(-1)^{3g-4+n}b_g(2g-4+n)!(n-1)(2g-3+n)$$

이다. $e_i=e_j=1$인 $i,j$에서는 해당하는 항이 없지만 이 때 $e_i+e_j-2=0$이고, 등호는 $\sum_i(e_i-1)=2g-3+n$에서 나온다. $-(n-1)$로 나누면 $n$에서의 식 (7)을 얻는다. 
:::

식 (7)이 뜻하는 바는 $P_{g,n}$의 최저차 부분이 $(-1)^gb_g(\mu_1+\cdots+\mu_n)^{2g-3+n}$이라는 것이다. 이는 genus $0$의 $(\mu_1+\cdots+\mu_n)^{n-3}$과 같은 꼴이고, $b_0=1$로 두면 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋정리 9](/ko/math/intersection_theory/pointed_rational_curves#thm9){: data-lid="vm94b" }를 $g=0$인 경우로 포함한다. 

가장 큰 쪽에서는 $\psi$ class만의 적분이 나타난다. [§ψ class의 교차수와 Witten 추정, ⁋따름정리 14](/ko/math/moduli_of_curves/witten_conjecture#cor14){: data-lid="v4w0r" }의 점화식은 그 글에서 Witten–Kontsevich 정리로부터 얻은 것이지만, 여기서는 ELSV 공식에서 바로 나온다. 

::: 정리 19
$2g-2+(n+1)>0$, $(g,n+1)\neq(0,3),(1,1)$이고 $k\geq-1$이라 하자. $A=(a_1,\ldots,a_n)$에 대하여 

$$\begin{aligned}
(2k+3)!!\langle\tau_{k+1}\tau_A\rangle_g={}&\sum_{j=1}^n\frac{(2k+2a_j+1)!!}{(2a_j-1)!!}\langle\tau_{a_1}\cdots\tau_{a_j+k}\cdots\tau_{a_n}\rangle_g\\
&+\frac{1}{2}\sum_{\substack{r+s=k-1\\r,s\geq0}}(2r+1)!!(2s+1)!!\Bigl(\langle\tau_r\tau_s\tau_A\rangle_{g-1}+\sum_{\substack{I\sqcup J=A\\g_1+g_2=g}}\langle\tau_r\tau_I\rangle_{g_1}\langle\tau_s\tau_J\rangle_{g_2}\Bigr)
\end{aligned}$$

이다. 
:::
::: 증명
변수를 $v_0,v_1,\ldots,v_n$으로 적고 $v_0$을 $\tau_{k+1}$에 대응시킨다. $W_{g,m}$에서 $\langle\tau_{a_1}\cdots\tau_{a_m}\lambda_j\rangle_g$에 해당하는 항의 degree는 [보조정리 16](#lem16){: data-lid="5hnbg" }에 의하여 많아야 $\sum(2a_i+1)=6g-6+3m-2j$이므로, $W_{g,m}$에서 degree가 $6g-6+3m$인 부분은 

$$U_{g,m}=\sum_{a_1+\cdots+a_m=3g-3+m}\langle\tau_{a_1}\cdots\tau_{a_m}\rangle_g\prod_{i=1}^m(2a_i-1)!!v_i^{2a_i+1}$$

이다. [명제 17](#prop17){: data-lid="wmhkz" }의 양변에서 degree가 $6g-6+3(n+1)+1$인 부분을 비교하면 

$$\begin{aligned}
\sum_iv_i^2\frac{\partial U_{g,n+1}}{\partial v_i}={}&\sum_{i<j}\frac{v_iv_j}{v_i-v_j}\Bigl(v_i^4\frac{\partial U_{g,n}}{\partial v_i}(v_i,v_{\widehat{ij}})-v_j^4\frac{\partial U_{g,n}}{\partial v_j}(v_j,v_{\widehat{ij}})\Bigr)\\
&+\frac{1}{2}\sum_iv_i^6\Bigl(\frac{\partial^2U_{g-1,n+2}}{\partial v_a\partial v_b}\Big\vert_{v_a=v_b=v_i}+\sum\frac{\partial U_{g_1,\lvert I\rvert+1}}{\partial v_i}\frac{\partial U_{g_2,\lvert J\rvert+1}}{\partial v_i}\Bigr)
\end{aligned}$$

이다. $U$들은 각 변수에 대하여 홀수 차의 항만을 가지므로, 좌변의 $i$번째 항과 우변의 둘째 합의 $i$번째 항은 $v_i$에 대하여 짝수 차이고 나머지 변수에 대하여 홀수 차이다. 우변의 첫째 합에서 $U_{g,n}$의 $v_i^e$는 $ev_iv_j\sum_{p+q=e+2}v_i^pv_j^q$로 바뀌고, $e+2$가 홀수이므로 각 monomial은 $v_i,v_j$ 가운데 정확히 하나에 대하여 짝수 차이다. 따라서 $v_0$에 대하여 짝수 차인 항들만 모아도 등식이 성립한다. 

이 등식에서 $v_0^{2k+4}\prod_{j=1}^nv_j^{2a_j+1}$의 계수를 비교하자. 좌변에서는 $(2k+3)\cdot(2k+1)!!\prod_j(2a_j-1)!!\langle\tau_{k+1}\tau_A\rangle_g$를 얻는다. 우변의 첫째 합에서는 $p+1=2k+4$, $q+1=2a_j+1$이므로 $e=2(a_j+k)+1$이고, 그 계수는 $e(e-2)!!=(2a_j+2k+1)!!$에 나머지 변수들의 $(2a_i-1)!!$을 곱한 것이다. 둘째 합에서는 $v_a^{2r+1}v_b^{2s+1}$이 $(2r+1)!!(2s+1)!!v_0^{2r+2s+6}$이 되므로 $r+s=k-1$이다. 양변을 $\prod_j(2a_j-1)!!$로 나누면 원하는 식을 얻는다. 
:::

$k=-1$이면 우변의 둘째 줄은 없고 string equation을, $k=0$이면 차원에서 나오는 관계 $\sum_j(2a_j+1)=3(2g-2+n)$에 의하여 dilaton equation을 얻는다. 제외된 $\langle\tau_0^3\rangle_0=1$과 $\langle\tau_1\rangle_1=1/24$를 더하면 [정리 19](#thm19){: data-lid="9u7wh" }는 [§ψ class의 교차수와 Witten 추정, ⁋정의 9](/ko/math/moduli_of_curves/witten_conjecture#def9){: data-lid="s9qiq" }의 $\mathcal{L}_k$들에 대하여 $\mathcal{L}_ke^F=0$이 모든 $k\geq-1$에서 성립한다는 것과 같다. 즉 ELSV 공식과 cut-and-join equation은 $\psi$ class의 모든 intersection number를 결정한다. 

Hurwitz 수를 통하여 Witten–Kontsevich 정리에 이르는 길은 여럿이다. Okounkov와 Pandharipande는 $\mu_i$가 커질 때 Hurwitz 수의 점근적 거동을 조사하여 Kontsevich의 ribbon graph 공식을 얻었고, Kazarian과 Lando는 $\mathbf{Z}$가 KP hierarchy의 해라는 사실로부터 KdV equation을 바로 유도하였다. [정리 19](#thm19){: data-lid="jt43t" }와 같이 cut-and-join equation의 최고차 부분에서 점화식을 얻는 방법은 Chen, Li, Liu가 사용한 것이다. 이 방법으로 KdV hierarchy까지 얻으려면, [§ψ class의 교차수와 Witten 추정, ⁋명제 15](/ko/math/moduli_of_curves/witten_conjecture#prop15){: data-lid="bx0oj" } 다음에서 본 것과 같이 string equation과 KdV hierarchy를 함께 만족하는 power series가 존재한다는 사실이 더 필요하다. 

::: 예시 20
[정리 9](#thm9){: data-lid="zyxb5" }의 점화식으로 계산한 $H_{1,(1,1)}=1$, $H_{1,(2,1)}=40$, $H_{1,(3,1)}=1215$, $H_{1,(2,2)}=960$으로부터 $\overline{\mathcal{M}}_{1,2}$ 위의 적분들을 구하자. [따름정리 13](#cor13){: data-lid="mfghw" }의 $P_{1,2}(\mu)=H_{1,\mu}/\bigl((d+2)!\phi(\mu_1)\phi(\mu_2)\bigr)$는 

$$P_{1,2}(1,1)=\frac{1}{24},\qquad P_{1,2}(2,1)=\frac{40}{120\cdot2}=\frac{1}{6},\qquad P_{1,2}(3,1)=\frac{1215}{720\cdot\frac{9}{2}}=\frac{3}{8},\qquad P_{1,2}(2,2)=\frac{960}{720\cdot4}=\frac{1}{3}$$

이다. $P_{1,2}$는 symmetric이고 일차항과 이차항만을 가지므로 $P_{1,2}=\alpha(\mu_1^2+\mu_2^2)+\beta\mu_1\mu_2-\gamma(\mu_1+\mu_2)$로 놓을 수 있다. 앞의 세 값으로부터 $\alpha=\beta=\gamma=1/24$를 얻고, 넷째 값은 $\frac{8+4-4}{24}=\frac{1}{3}$로 이와 맞는다. 따라서 

$$\langle\tau_0\tau_2\rangle_1=\langle\tau_1^2\rangle_1=\frac{1}{24},\qquad\langle\tau_0\tau_1\lambda_1\rangle_1=\frac{1}{24}$$

이다. 셋째 값은 [정리 18](#thm18){: data-lid="1eobp" }의 $\binom{1}{0,1}b_1$이다. 
:::

---

**참고문헌**

**[Hur]** A. Hurwitz, *Ueber Riemann'sche Flächen mit gegebenen Verzweigungspunkten*, Mathematische Annalen, 1891.  
**[ELSV]** T. Ekedahl, S. Lando, M. Shapiro, A. Vainshtein, *Hurwitz numbers and intersections on moduli spaces of curves*, Inventiones Mathematicae, 2001.  
**[GJ]** I. P. Goulden, D. M. Jackson, *Transitive factorisations into transpositions and holomorphic mappings on the sphere*, Proceedings of the American Mathematical Society, 1997.  
**[GJV]** I. P. Goulden, D. M. Jackson, R. Vakil, *A short proof of the $\lambda_g$-conjecture without Gromov–Witten theory: Hurwitz theory and the moduli of curves*, Journal für die reine und angewandte Mathematik, 2009.  
**[FP]** C. Faber, R. Pandharipande, *Hodge integrals, partition matrices, and the $\lambda_g$ conjecture*, Annals of Mathematics, 2003.  
**[OP]** A. Okounkov, R. Pandharipande, *Gromov–Witten theory, Hurwitz numbers, and matrix models*, Algebraic Geometry (Seattle 2005), American Mathematical Society, 2009.  
**[KL]** M. E. Kazarian, S. K. Lando, *An algebro-geometric proof of Witten's conjecture*, Journal of the American Mathematical Society, 2007.  
**[CLL]** L. Chen, Y. Li, K. Liu, *Localization, Hurwitz numbers and the Witten conjecture*, Asian Journal of Mathematics, 2008.  
