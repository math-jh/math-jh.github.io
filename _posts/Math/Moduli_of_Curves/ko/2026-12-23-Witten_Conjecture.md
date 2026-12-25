---
title: "ψ class의 교차수와 Witten 추정"
description: "Stable curve의 moduli stack 위의 ψ class의 intersection number를 정의하고 string equation과 dilaton equation, genus 0과 1의 generating function을 증명한다. Witten–Kontsevich 정리를 진술한 뒤 KdV 형식에서 Virasoro 형식을 유도하고, Kontsevich의 ribbon graph 공식을 작은 경우에 직접 확인한다."
excerpt: "String과 dilaton equation, KdV와 Virasoro 형식, ribbon graph 공식"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/witten_conjecture
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 34

published: false
---

$\overline{\mathcal{M}}_{g,n}$ 위의 $\psi$ class들의 곱을 적분하면 유리수들을 얻는다. Marked point를 잊는 morphism은 이들 사이에 두 개의 관계식을 주고, genus가 $0$과 $1$일 때에는 이것만으로 모든 값이 결정된다. Witten은 모든 genus의 값을 하나의 generating function으로 모으면 이것이 KdV hierarchy라 불리는 미분방정식들을 만족한다고 추정하였고, Kontsevich가 이를 증명하였다. 이번 글에서는 이 정리가 모든 intersection number를 어떻게 결정하는지를 살펴보고, 이를 Virasoro 형식으로 옮긴다. 마지막으로 Kontsevich의 증명의 출발점인 ribbon graph 공식을 소개한다. 

이 글에서 base는 $\mathbb{C}$이다. $\psi_i$는 [§Hodge bundle과 tautological class, ⁋정의 5](/ko/math/moduli_of_curves/hodge_bundle#def5){: data-lid="o883k" }의 class이다. 

## String equation과 dilaton equation

::: 정의 1
$2g-2+n>0$, $n\geq1$이고 $a_1,\ldots,a_n\geq0$이 정수일 때 

$$\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g=\int_{\overline{\mathcal{M}}_{g,n}}\psi_1^{a_1}\cdots\psi_n^{a_n}$$

으로 정의하고, 이를 $\psi$ class의 *intersection number<sub>교차수</sub>*라 부른다. $2g-2+n\leq0$이거나 어떤 $a_i$가 음수이면 이 값은 $0$으로 둔다. 
:::

$\overline{\mathcal{M}}_{g,n}$의 차원은 $3g-3+n$이므로, 이 값은 

$$\sum_{i=1}^n(a_i-1)=3g-3\tag{1}$$

일 때에만 $0$이 아닐 수 있다. 특히 $a_1,\ldots,a_n$이 주어지면 $0$이 아닌 값을 갖는 $g$는 많아야 하나이고, 혼동의 염려가 없으면 $g$를 생략한다. 또 marked point의 번호를 바꾸는 isomorphism에 의하여 이 값은 $a_1,\ldots,a_n$의 순서에 의존하지 않는다. 유한한 sequence $X=(x_1,\ldots,x_l)$에 대하여 $\tau_X=\tau_{x_1}\cdots\tau_{x_l}$로 적는다. 

::: 명제 2
$2g-2+n>0$, $n\geq1$이면 

$$\begin{aligned}
\langle\tau_0\tau_{a_1}\cdots\tau_{a_n}\rangle_g&=\sum_{j=1}^n\langle\tau_{a_1}\cdots\tau_{a_j-1}\cdots\tau_{a_n}\rangle_g,\\
\langle\tau_1\tau_{a_1}\cdots\tau_{a_n}\rangle_g&=(2g-2+n)\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g
\end{aligned}$$

이다. 이들을 각각 *string equation*, *dilaton equation*이라 부른다. 
:::
::: 증명
$\pi:\overline{\mathcal{M}}_{g,n+1}\rightarrow\overline{\mathcal{M}}_{g,n}$을 새로운 점을 잊는 morphism이라 하면 $\overline{\mathcal{M}}_{g,n+1}$ 위의 적분은 $\pi_\ast$를 취한 뒤 $\overline{\mathcal{M}}_{g,n}$ 위에서 적분한 것과 같다. [§Hodge bundle과 tautological class, ⁋명제 11](/ko/math/moduli_of_curves/hodge_bundle#prop11){: data-lid="jucph" }의 둘째 결과와, 첫째 결과에서 $b=0$인 경우를 적분하면 된다. 
:::

Genus $0$에서 첫째 식은 [\[그로모프-위튼 이론\] §Descendant 불변량, ⁋명제 6](/ko/math/gromov-witten_theory/descendant_invariants#prop6){: data-lid="zpqhq" }에서 target이 한 점인 경우이다. 

이 두 식으로 얼마나 많은 값이 결정되는지 보자. $g=0$이면 식 (1)에 의하여 $a_i$들의 합이 $n-3$이므로 어떤 $a_i$는 $0$이고, string equation을 반복하여 $\langle\tau_0^3\rangle_0=1$에 이른다. 그 결과는 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋정리 9](/ko/math/intersection_theory/pointed_rational_curves#thm9){: data-lid="z63mn" }에서 얻은 

$$\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_0=\frac{(n-3)!}{a_1!\cdots a_n!}\tag{2}$$

이다. $g=1$이면 $a_i$들의 합이 $n$이므로, 어떤 $a_i$가 $0$이거나 모든 $a_i$가 $1$이다. $n\geq2$이면 어느 경우에나 두 식 가운데 하나로 $n$을 줄일 수 있으므로, 모든 값은 [§Mumford의 공식, ⁋예시 10](/ko/math/moduli_of_curves/mumford_formula#ex10){: data-lid="2n1zy" }의 $\langle\tau_1\rangle_1=1/24$로부터 결정된다. $g\geq2$이면 두 식을 사용하여 모든 $a_i$가 $2$ 이상인 경우로 옮길 수 있고, 식 (1)에 의하여 이러한 $(a_1,\ldots,a_n)$은 $(a_1-1,\ldots,a_n-1)$을 $3g-3$의 partition으로 보면 유한 개이다. 이들은 [§Hodge bundle과 tautological class, ⁋따름정리 12](/ko/math/moduli_of_curves/hodge_bundle#cor12){: data-lid="hgs1o" }에 의하여 $\overline{\mathcal{M}}_g$ 위의 kappa class들의 적분으로 바뀐다. 

::: 예시 3
$g=2$이면 $3$의 partition이 셋이므로 $\langle\tau_4\rangle$, $\langle\tau_2\tau_3\rangle$, $\langle\tau_2^3\rangle$이 나머지를 모두 결정한다. [§Hodge bundle과 tautological class, ⁋따름정리 12](/ko/math/moduli_of_curves/hodge_bundle#cor12){: data-lid="0zkn4" }에 의하여 이들은 $\overline{\mathcal{M}}_2$ 위에서 각각 $\kappa_3$, $\kappa_1\kappa_2+\kappa_3$, $\kappa_1^3+3\kappa_1\kappa_2+2\kappa_3$의 적분이다. 첫째 값은 [§Mumford의 공식, ⁋예시 12](/ko/math/moduli_of_curves/mumford_formula#ex12){: data-lid="6ks95" }에서 계산한 $1/1152$이다. 

$\int\kappa_1^3$은 [§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="0w1xy" }의 $\kappa_1=2\lambda+\delta_1$로 계산할 수 있다. $\Delta_1$의 clutching morphism $\xi_1:\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}\rightarrow\overline{\mathcal{M}}_2$는 image 위에서 degree가 $2$이고, 각 factor의 $\psi_1$을 pullback한 것을 $u_1,u_2$라 하자. [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="banyo" }와 [§Hodge bundle과 tautological class, ⁋예시 4](/ko/math/moduli_of_curves/hodge_bundle#ex4){: data-lid="9gbms" }에 의하여 $\xi_1^\ast\lambda=u_1+u_2$이고, [§Boundary의 stratification, ⁋예시 11](/ko/math/moduli_of_curves/boundary_strata#ex11){: data-lid="4q48n" }에 의하여 $\xi_1^\ast\delta_1=-(u_1+u_2)$이다. $\int(u_1+u_2)^2=2/24^2=1/288$이므로 $\lambda^2\delta_1$, $\lambda\delta_1^2$, $\delta_1^3$의 적분은 각각 $\frac{1}{576}$, $-\frac{1}{576}$, $\frac{1}{576}$이고, $\int\lambda^3=1/2880$과 함께 

$$\langle\tau_2^3\rangle_2-3\langle\tau_2\tau_3\rangle_2+\langle\tau_4\rangle_2=\int_{\overline{\mathcal{M}}_2}\kappa_1^3=\frac{8}{2880}+\frac{12-6+1}{576}=\frac{43}{2880}\tag{3}$$

을 얻는다. 
:::

이제 모든 intersection number를 변수 $t_0,t_1,t_2,\ldots$에 대한 formal power series 

$$F(t_0,t_1,\ldots)=\sum_{g\geq0}F_g,\qquad F_g=\sum_{n\geq1}\frac{1}{n!}\sum_{a_1,\ldots,a_n\geq0}\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_gt_{a_1}\cdots t_{a_n}$$

으로 모으자. 각 monomial의 계수에는 하나의 genus만이 나타나므로 $F$는 잘 정의된다. $\partial_i=\partial/\partial t_i$로 적으면 $\partial_{b_1}\cdots\partial_{b_m}F$에서 $t_{a_1}\cdots t_{a_n}$에 해당하는 계수는 $\langle\tau_{b_1}\cdots\tau_{b_m}\tau_{a_1}\cdots\tau_{a_n}\rangle$이다. 따라서 [명제 2](#prop2){: data-lid="lg9nl" }는 $\langle\tau_0^3\rangle_0=1$, $\langle\tau_1\rangle_1=1/24$과 함께 

$$\partial_0F=\frac{t_0^2}{2}+\sum_{i\geq0}t_{i+1}\partial_iF,\qquad\partial_1F_g=(2g-2)F_g+\sum_{i\geq0}t_i\partial_iF_g+\frac{\delta_{g,1}}{24}\tag{4}$$

이라는 것과 같다. 앞으로 $\mathcal{S}=\partial_0-\sum_{i\geq0}t_{i+1}\partial_i$라 하자. 그럼 식 (4)의 첫째 식은 $\mathcal{S}F=t_0^2/2$이고, 이를 genus별로 나누면 $\mathcal{S}F_0=t_0^2/2$, $\mathcal{S}F_g=0$ ($g\geq1$)이다. $\mathcal{S}$는 $\partial_0$과 교환한다. 

::: 명제 4
상수항이 $0$인 formal power series $v$를 $v=\sum_{i\geq0}t_iv^i/i!$로 정의하자. 그럼 

$$\partial_0^2F_0=v,\qquad F_1=\frac{1}{24}\log\partial_0v$$

이다. 
:::
::: 증명
$\phi(z)=\sum_it_iz^i/i!$라 하자. $v=\phi(v)$의 양변의 각 degree를 비교하면 $v$는 유일하게 결정된다. 이를 $t_i$로 미분하면 $(1-\phi'(v))\partial_iv=v^i/i!$이고, $1-\phi'(v)$는 상수항이 $1$이므로 가역이다. 따라서 

$$\partial_0v=\frac{1}{1-\phi'(v)},\qquad\partial_iv=\frac{v^i}{i!}\partial_0v$$

이고, $\mathcal{S}v=\bigl(1-\sum_it_{i+1}v^i/i!\bigr)\partial_0v=\bigl(1-\phi'(v)\bigr)\partial_0v=1$이다. 

$U_0=\partial_0^2F_0$도 $\mathcal{S}U_0=\partial_0^2(t_0^2/2)=1$을 만족한다. 일반적으로 $\mathcal{S}W=1$은 $(1-t_1)\partial_0W=1+\sum_{i\geq1}t_{i+1}\partial_iW$이고 $1-t_1$은 가역이므로, $W$에서 $t_0^{k+1}$의 계수는 $t_0^k$의 계수로부터 결정된다. 여기서 계수들은 $t_1,t_2,\ldots$에 대한 power series이다. 따라서 $U_0$과 $v$는 $t_0=0$에서의 값이 같으면 일치한다. $t_0=0$이면 $v=0$은 $v=\phi(v)$의 해이다. 한편 $a_1,\ldots,a_n\geq1$일 때 $\langle\tau_0^2\tau_{a_1}\cdots\tau_{a_n}\rangle_0$이 $0$이 아니려면 $\sum a_i=n-1$이어야 하므로 $U_0$도 $t_0=0$에서 $0$이다. 

둘째 식을 보이자. $f=\frac{1}{24}\log\partial_0v$라 하면 $\mathcal{S}\partial_0v=\partial_0(1)=0$이므로 $\mathcal{S}f=0$이다. 또 

$$\Bigl(\partial_1-\sum_it_i\partial_i\Bigr)v=\bigl(v-\phi(v)\bigr)\partial_0v=0$$

이고, 이를 $t_0$으로 미분하면 $\bigl(\partial_1-\sum_it_i\partial_i\bigr)\partial_0v=\partial_0v$이므로 $\bigl(\partial_1-\sum_it_i\partial_i\bigr)f=1/24$이다. 즉 $f$는 식 (4)의 $g=1$인 경우를 만족한다. $t_i$의 weight를 $i-1$이라 하면 $v$는 weight $-1$의 homogeneous power series이고 $\partial_0v$의 weight는 $0$이므로, $f$에는 $\sum(a_i-1)=0$인 monomial만이 나타난다. 앞에서 본 것과 같이 이러한 계수들은 식 (4)로부터 결정되므로 $f=F_1$이다. 
:::

$v=t_0+t_0t_1+\cdots$에서 $\partial_0v=1+t_1+t_1^2+t_0t_2+\cdots$이므로 $F_1=\frac{1}{24}\bigl(t_1+\frac{1}{2}t_1^2+t_0t_2+\cdots\bigr)$이고, $\langle\tau_1^2\rangle_1=\langle\tau_0\tau_2\rangle_1=1/24$이다. 

## KdV hierarchy

$g\geq2$에서는 string equation과 dilaton equation만으로 부족하다. 다음 정리는 Witten이 추정하고 Kontsevich가 증명하였다. 우리는 이를 증명하지 않고 받아들인다. 

::: 정리 5 (Witten–Kontsevich)
$U=\partial_0^2F$라 하자. 모든 $n\geq1$에 대하여 

$$(2n+1)\partial_nU=(\partial_0\partial_{n-1}F)(\partial_0U)+2(\partial_0^2\partial_{n-1}F)U+\frac{1}{4}\partial_0^4\partial_{n-1}F$$

이다. 
:::

이 방정식들을 *KdV hierarchy*라 부른다. $n=1$이면 우변은 $3U\partial_0U+\frac{1}{4}\partial_0^3U$이므로 첫째 식은 

$$\partial_1U=U\partial_0U+\frac{1}{12}\partial_0^3U\tag{5}$$

이고, 이는 변수의 상수배를 제외하면 Korteweg–de Vries 방정식이다. $F$의 genus $0$인 부분만 남기면 마지막 항이 사라지고, 이 때 식 (5)는 [명제 4](#prop4){: data-lid="vhuf9" }의 증명에서 얻은 $\partial_1v=v\partial_0v$이다. KdV hierarchy를 다루는 문헌에서는 시간 변수를 홀수로 번호를 매긴 

$$T_{2i+1}=\frac{t_i}{(2i+1)!!},\qquad\frac{\partial}{\partial T_{2i+1}}=(2i+1)!!\partial_i$$

를 주로 사용한다. 여기서 $(2i+1)!!=1\cdot3\cdots(2i+1)$이고 $(-1)!!=1$이다. 이 변수에서 정리의 식은 $n$에 의존하는 계수를 갖지 않으며, 우변의 operator는 다음 절에서 다시 나타난다. 

식 (5)의 계수를 작은 경우에 확인해 보자. $t_3$의 계수를 비교하면 좌변은 $\langle\tau_0^2\tau_1\tau_3\rangle_1=3\langle\tau_0^2\tau_3\rangle_1=\frac{3}{24}$이고 우변은 $\langle\tau_0^2\tau_3\rangle_1\langle\tau_0^3\rangle_0+\frac{1}{12}\langle\tau_0^5\tau_3\rangle_0=\frac{1}{24}+\frac{1}{12}$이다. $t_6$의 계수를 비교하면 좌변은 $5\langle\tau_4\rangle_2$이고 우변은 $\langle\tau_4\rangle_2+\frac{1}{12}\langle\tau_1\rangle_1$이므로, [예시 3](#ex3){: data-lid="zocy2" }의 $\langle\tau_4\rangle_2=1/1152$과 일치한다. 이 계산은 다음과 같이 일반화된다. 

::: 정리 6
$\psi$ class의 intersection number는 모두 string equation, dilaton equation, $\langle\tau_0^3\rangle_0=1$, 그리고 식 (5)로부터 결정된다. 
:::
::: 증명
$g=0$인 경우는 이미 보았으므로 $g\geq1$이라 하고, genus가 $g$보다 작은 intersection number는 모두 알고 있다고 하자. $X=(x_1,\ldots,x_l)$이 $\sum x_i=3g-1+l$을 만족할 때 $N(X)=\langle\tau_0^2\tau_X\rangle_g$라 하자. 이 조건에 의하여 $l\geq1$이다. 식 (5)에서 $\tau_X$에 해당하는 계수를 비교하면 

$$\langle\tau_1\tau_0^2\tau_X\rangle_g=\sum_{I\sqcup J=X}\sum_{g_1+g_2=g}\langle\tau_0^2\tau_I\rangle_{g_1}\langle\tau_0^3\tau_J\rangle_{g_2}+\frac{1}{12}\langle\tau_0^5\tau_X\rangle_{g-1}\tag{6}$$

이다. Dilaton equation에 의하여 좌변은 $(2g+l)N(X)$이다. 우변에서 genus $g$의 intersection number를 포함하는 항은 $(g_1,g_2)=(g,0)$ 또는 $(0,g)$인 것이다. $(g,0)$이고 $J=\emptyset$이면 이는 $N(X)\langle\tau_0^3\rangle_0=N(X)$이고, $J\neq\emptyset$이면 $N(I)$의 상수배이며 $I$의 길이는 $l$보다 작다. $(0,g)$이면 $\langle\tau_0^2\rangle_0=0$이므로 $I\neq\emptyset$이고, string equation에 의하여 $\langle\tau_0^3\tau_J\rangle_g$는 길이가 $l$보다 작은 $X'$들에 대한 $N(X')$의 합이다. 따라서 식 (6)은 $(2g+l-1)N(X)$를 이미 아는 값과 길이가 더 작은 $X'$에 대한 $N(X')$으로 나타내고, $2g+l-1>0$이므로 $l$에 대한 귀납법에 의하여 모든 $N(X)$가 결정된다. 

이제 genus $g$의 임의의 $\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g$를 $N$으로 나타내자. $n$을 고정하고 $a_1$에 대한 내림차순의 귀납법을 사용한다. 식 (1)에 의하여 $a_1>3g-3+n$이면 값은 $0$이다. $N(a_1+2,a_2,\ldots,a_n)$에 string equation을 두 번 적용하면 $n$개의 index 가운데 하나를 $1$만큼 줄이는 것을 두 번 한 결과들의 합을 얻는다. 두 번 모두 첫째 index를 줄인 것은 구하는 $\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g$이고, 나머지 항들의 첫째 index는 $a_1+1$ 이상이므로 귀납적 가정에 의하여 이미 결정되어 있다. 
:::

이 논증은 $\langle\tau_1\rangle_1=1/24$를 가정하지 않으며, 이 값도 식 (5)의 결과로 얻는다. 

::: 따름정리 7
$g\geq1$이면 $\langle\tau_{3g-2}\rangle_g=\frac{1}{24^gg!}$이다. 
:::
::: 증명
식 (6)을 $X=(3g)$에 적용하자. String equation에 의하여 $N(X)=\langle\tau_{3g-2}\rangle_g$이다. $I=\emptyset$인 항은 $0$이므로 식 (6)은 $(2g+1)N(X)=N(X)+\frac{1}{12}\langle\tau_0^5\tau_{3g}\rangle_{g-1}$이 된다. 따라서 $\langle\tau_{3g-2}\rangle_g=\frac{1}{24g}\langle\tau_0^5\tau_{3g}\rangle_{g-1}$이다. $g=1$이면 $\langle\tau_0^5\tau_3\rangle_0=1$이고, $g\geq2$이면 string equation에 의하여 $\langle\tau_0^5\tau_{3g}\rangle_{g-1}=\langle\tau_{3(g-1)-2}\rangle_{g-1}$이다. 
:::

::: 예시 8
식 (6)을 $g=2$, $X=(5,2)$에 적용하자. $I=(5)$나 $I=(2)$인 항은 식 (1)에 의하여 $0$이므로 $5N(5,2)=\frac{1}{12}\langle\tau_0^5\tau_5\tau_2\rangle_1$이다. String equation을 다섯 번 적용하면 우변은 $\langle\tau_0\tau_2\rangle_1$, $\langle\tau_1^2\rangle_1$, $\langle\tau_2\tau_0\rangle_1$이 각각 $1$, $5$, $10$번 더해진 것이고, 이들은 모두 $\frac{1}{24}$이므로 $N(5,2)=\frac{1}{60}\cdot\frac{16}{24}=\frac{1}{90}$이다. 한편 string equation과 dilaton equation에 의하여 

$$N(5,2)=\langle\tau_3\tau_2\rangle_2+2\langle\tau_4\tau_1\rangle_2+\langle\tau_5\tau_0\rangle_2=\langle\tau_2\tau_3\rangle_2+7\langle\tau_4\rangle_2$$

이므로 $\langle\tau_2\tau_3\rangle_2=\frac{1}{90}-\frac{7}{1152}=\frac{29}{5760}$이다. 이를 식 (3)에 대입하면 

$$\langle\tau_2^3\rangle_2=\frac{43}{2880}+\frac{3\cdot29}{5760}-\frac{1}{1152}=\frac{7}{240}$$

이다. 
:::

## Virasoro 형식

KdV hierarchy는 $F$에 대한 nonlinear equation이지만, 같은 정보를 $Z=e^F$에 대한 linear equation들로 적을 수 있다. 식 (4)에 의하여 $Z$는 

$$\Bigl(-\partial_0+\sum_{i\geq0}t_{i+1}\partial_i+\frac{t_0^2}{2}\Bigr)Z=0,\qquad\Bigl(-\frac{3}{2}\partial_1+\sum_{i\geq0}\frac{2i+1}{2}t_i\partial_i+\frac{1}{16}\Bigr)Z=0\tag{7}$$

을 만족한다. 둘째 식은 식 (1)에 의하여 $\sum_i(2a_i+1)=3(2g-2+n)$이라는 것을 dilaton equation과 합친 것이고, 상수 $\frac{1}{16}$은 $\frac{3}{2}\langle\tau_1\rangle_1$이다. 

::: 정의 9
$n\geq-1$에 대하여 differential operator $\mathcal{L}_n$을 다음의 식으로 정의한다. 

$$\begin{aligned}
\mathcal{L}_n=&-\frac{(2n+3)!!}{2^{n+1}}\partial_{n+1}+\sum_{\substack{i\geq0\\i+n\geq0}}\frac{(2i+2n+1)!!}{(2i-1)!!2^{n+1}}t_i\partial_{i+n}\\
&+\frac{1}{2^{n+2}}\sum_{\substack{a+b=n-1\\a,b\geq0}}(2a+1)!!(2b+1)!!\partial_a\partial_b+\delta_{n,-1}\frac{t_0^2}{2}+\frac{\delta_{n,0}}{16}
\end{aligned}$$
:::

$\mathcal{L}_{-1}=-\mathcal{S}+t_0^2/2$이고, 식 (7)은 $\mathcal{L}_{-1}Z=\mathcal{L}_0Z=0$이다. $\mathcal{L}_n$은 무한합이지만 power series에 작용한 결과의 각 계수는 유한합이다. 

::: 명제 10
$m,n\geq-1$이면 $[\mathcal{L}_m,\mathcal{L}_n]=(m-n)\mathcal{L}_{m+n}$이다. 
:::
::: 증명
홀수 $k>0$에 대하여 $i=(k-1)/2$라 하고 

$$\alpha_k=k!!\partial_i,\qquad\alpha_{-k}=\frac{t_i}{(k-2)!!}-\delta_{k,3}$$

이라 하면 $[\alpha_k,\alpha_l]=k\delta_{k+l,0}$이다. $\mathcal{L}_n=2^{-n}M_n$으로 $M_n$을 정의하고 [정의 9](#def9){: data-lid="nv4rw" }에 이를 대입하면 

$$M_n=\frac{1}{4}\sum_{k+l=2n}\alpha_k\alpha_l\quad(n\neq0),\qquad M_0=\frac{1}{2}\sum_{k>0}\alpha_{-k}\alpha_k+\frac{1}{16}$$

이다. 여기서 $k,l$은 홀수인 정수이고, $n\neq0$이면 $k+l\neq0$이므로 $\alpha_k$와 $\alpha_l$은 교환한다. $[M_n,\alpha_l]$에는 $\alpha_{-l}$을 포함하는 두 항만이 기여하므로 $[M_n,\alpha_l]=-\frac{l}{2}\alpha_{l+2n}$이고, 이는 $n=0$일 때에도 옳다. 

$m\neq n$이고 $m+n\neq0$이라 하자. 양변은 $m,n$에 대하여 antisymmetric이므로 $n\neq0$이라 해도 된다. 그럼 

$$[M_m,M_n]=-\frac{1}{8}\sum_{k+l=2n}\bigl(k\alpha_{k+2m}\alpha_l+l\alpha_k\alpha_{l+2m}\bigr)=-\frac{1}{8}\sum_{k+l=2(m+n)}(k-2m+l-2m)\alpha_k\alpha_l$$

이고, $k+l-4m=2(n-m)$이므로 이는 $(m-n)M_{m+n}$이다. 남은 것은 $(m,n)=(1,-1)$인 경우이다. $M_{-1}=\frac{1}{4}\alpha_{-1}^2+\frac{1}{2}\sum_{k>0}\alpha_{-k-2}\alpha_k$이므로 

$$\begin{aligned}
[M_1,M_{-1}]&=\frac{1}{8}(\alpha_1\alpha_{-1}+\alpha_{-1}\alpha_1)+\frac{1}{4}\sum_{k>0}\bigl((k+2)\alpha_{-k}\alpha_k-k\alpha_{-k-2}\alpha_{k+2}\bigr)\\
&=\frac{1}{8}+\frac{1}{4}\alpha_{-1}\alpha_1+\frac{3}{4}\alpha_{-1}\alpha_1+\sum_{k\geq3}\frac{(k+2)-(k-2)}{4}\alpha_{-k}\alpha_k=2M_0
\end{aligned}$$

이다. $\mathcal{L}_n=2^{-n}M_n$이므로 원하는 식을 얻는다. 
:::

증명의 마지막 계산은 $\mathcal{L}_0$의 상수 $\frac{1}{16}$이 commutator에 의하여 정해진다는 것을 보여준다. $z$를 변수로 하는 vector field $-z^{n+1}\frac{\dd{}}{\dd{z}}$, $n\in\mathbb{Z}$들도 같은 commutator relation을 만족하며, 이들을 basis로 갖는 Lie algebra의 universal central extension을 *Virasoro algebra*라 부른다. $n\geq-1$인 부분에서는 central term이 나타나지 않는다. 

::: 정리 11 (Dijkgraaf–Verlinde–Verlinde, Fukuma–Kawai–Nakayama)
$F$를 $t_0,t_1,\ldots$에 대한 formal power series라 하고 $U=\partial_0^2F$라 하자. $F$가 $\mathcal{S}F=t_0^2/2$와 [정리 5](#thm5){: data-lid="vz9i4" }의 식들을 모두 만족하면, 모든 $n\geq-1$에 대하여 $\mathcal{L}_ne^F=0$이다. 
:::

이 정리는 power series에 대한 것이고, $F$가 intersection number로부터 온 것임을 가정하지 않는다. 가정과 결론은 $F$에 상수를 더하여도 바뀌지 않으므로 $F$의 상수항은 $0$이라 하고 $e^F$를 formal power series로 본다. 증명을 위해 몇 가지 기호를 도입하자. $\partial_0$에 의한 미분을 $'$으로 적고 

$$f_n=(2n+1)!!\partial_nF,\quad B_n=f_n'\quad(n\geq0),\qquad B_{-1}=1,\qquad\mathcal{R}=\frac{1}{4}\partial_0^3+2U\partial_0+U'$$

이라 하자. $U=B_0$이고, KdV hierarchy는 $n\geq0$에 대하여 $B_n'=\mathcal{R}B_{n-1}$이라는 것이다. $n=0$이면 이는 $U'=\mathcal{R}1$로 자명하다. 또 $\mathcal{E}=\sum_{i\geq1}t_{i+1}\partial_i$라 하자. $t_0$을 포함하지 않는 power series $G$에 대하여 $\mathcal{S}G=-\mathcal{E}G$이다. 

::: 보조정리 12
$G$가 $t_1,t_2,\ldots$에 대한 formal power series이고 $\mathcal{E}G=0$이면 $G$는 상수이다. 또 임의의 $G$에 대하여 $\mathcal{E}G$의 상수항과 $t_1$의 계수는 $0$이다. 
:::
::: 증명
둘째 주장은 $\mathcal{E}G$의 모든 항이 어떤 $t_{i+1}$, $i\geq1$을 인수로 갖는 것에서 나온다. $\mathcal{E}$는 degree를 보존하므로 첫째 주장은 $G$가 degree $d\geq1$의 homogeneous power series일 때 보이면 된다. $t_{i_1}\cdots t_{i_d}$를 $\frac{1}{d!}\sum_{\sigma\in S_d}x_{\sigma(1)}^{i_1}\cdots x_{\sigma(d)}^{i_d}$로 보내는 map은 이러한 $G$들의 공간에서 $\mathbb{Q}[[x_1,\ldots,x_d]]$로의 단사이고, 이 때 $\mathcal{E}$는 $x_1+\cdots+x_d$를 곱하는 것이 된다. $\mathbb{Q}[[x_1,\ldots,x_d]]$는 integral domain이므로 $\mathcal{E}G=0$이면 $G=0$이다. 
:::

위의 증명에서 $G$의 계수가 $\mathbb{Q}$가 아닌 다른 characteristic $0$의 field의 원소여도 상관없다. 

::: 보조정리 13
[정리 11](#thm11){: data-lid="5y2sp" }의 가정 아래에서, 모든 $n\geq-1$에 대하여 

$$\sum_{a+b=n}B_aB_b=\sum_{a+b=n-1}\Bigl(\frac{1}{2}B_a''B_b-\frac{1}{4}B_a'B_b'+2UB_aB_b\Bigr)$$

이다. 여기서 $a,b\geq-1$이다. 
:::
::: 증명
$B(z)=\sum_{a\geq-1}B_az^{-a-1}$이라 하면 KdV hierarchy는 $zB'=\mathcal{R}B$이다. 

$$Q(z)=(z-2U)B^2-\frac{1}{2}B''B+\frac{1}{4}(B')^2$$

이라 하면 $Q(z)=z+\sum_{n\geq-1}Q_nz^{-n-1}$이고, 보일 것은 모든 $Q_n$이 $0$이라는 것이다. 우선 

$$Q'=2zBB'-2U'B^2-4UBB'-\frac{1}{2}B'''B=2B(zB'-\mathcal{R}B)=0$$

이므로 $Q_n$은 $t_0$을 포함하지 않는다. 

이제 $\mathcal{S}$를 적용하자. $n\geq1$이면 $[\mathcal{S},\partial_n]=\partial_{n-1}$이고 $[\mathcal{S},\partial_0]=0$이므로, $\mathcal{S}F=t_0^2/2$로부터 $\mathcal{S}U=1$이고 $\mathcal{S}B_n=(2n+1)B_{n-1}$이 모든 $n\geq0$에 대하여 성립한다. $\mathcal{T}=\mathcal{S}+2\frac{\partial}{\partial z}$라 하면 이는 $\mathcal{T}B=z^{-1}B$라는 것과 같다. $\mathcal{T}$는 derivation이고 $\partial_0$과 교환하며 $\mathcal{T}(z-2U)=0$이므로 $\mathcal{T}Q=2z^{-1}Q$이다. $z^{-n-1}$의 계수를 비교하면 

$$\mathcal{S}Q_n=2(n+1)Q_{n-1}\quad(n\geq0)$$

이다. $Q_{-1}=2B_0-2U=0$이다. $Q_{n-1}=0$이라 하면 $\mathcal{E}Q_n=-\mathcal{S}Q_n=0$이므로 [보조정리 12](#lem12){: data-lid="f07bv" }에 의하여 $Q_n$은 상수이다. $2(n+2)Q_n=\mathcal{S}Q_{n+1}=-\mathcal{E}Q_{n+1}$의 상수항은 다시 [보조정리 12](#lem12){: data-lid="wlisl" }에 의하여 $0$이므로 $Q_n=0$이다. 
:::

::: 증명 (정리 11)
$\Phi_n=2^{n+1}e^{-F}\mathcal{L}_ne^F$라 하자. $s_i=t_i/(2i-1)!!$, $\tilde{\partial}_a=(2a+1)!!\partial_a$로 적으면 

$$\Phi_{-1}=-\mathcal{S}F+\frac{t_0^2}{2}=0,\qquad\Phi_n=-f_{n+1}+\sum_{i\geq0}s_if_{i+n}+\frac{1}{2}\sum_{\substack{a+b=n-1\\a,b\geq0}}(\tilde{\partial}_af_b+f_af_b)+\frac{\delta_{n,0}}{8}\quad(n\geq0)$$

이다. 첫째로, 모든 $n\geq-1$에 대하여 

$$\Phi_{n+1}''=\mathcal{R}(\Phi_n')\tag{8}$$

임을 보이자. $s_0'=1$이므로 $n\geq-1$에 대하여 

$$\Phi_n'=-B_{n+1}+\sum_{i\geq0}s_iB_{i+n}+\frac{1}{2}\sum_{\substack{a+b=n-1\\a,b\geq0}}\tilde{\partial}_aB_b+\sum_{\substack{a+b=n-1\\a\geq-1,b\geq0}}B_af_b$$

이다. 마지막 합의 $a=-1$인 항은 $s_0'f_n$이다. 이를 $n+1$에 대하여 적고 한 번 더 미분하면 

$$\Phi_{n+1}''=-B_{n+2}'+B_{n+1}+\sum_{i\geq0}s_iB_{i+n+1}'+\frac{1}{2}\sum_{\substack{a+b=n\\a,b\geq0}}\tilde{\partial}_aB_b'+\sum_{\substack{a+b=n\\a\geq-1,b\geq0}}(B_a'f_b+B_aB_b)$$

이다. 한편 $\tilde{\partial}_aU=f_a''=B_a'$이고 $\mathcal{R}B_a=B_{a+1}'$이므로 

$$\begin{aligned}
\mathcal{R}(s_0B_n)&=s_0B_{n+1}'+\frac{3}{4}B_n''+2UB_n,\\
\mathcal{R}(\tilde{\partial}_aB_b)&=\tilde{\partial}_aB_{b+1}'-2B_a'B_b'-B_a''B_b,\\
\mathcal{R}(B_af_b)&=B_{a+1}'f_b+\frac{3}{4}B_a''B_b+\frac{3}{4}B_a'B_b'+\frac{1}{4}B_aB_b''+2UB_aB_b
\end{aligned}$$

이다. 이들을 대입하면 $\Phi_{n+1}''-\mathcal{R}(\Phi_n')$에서 $\tilde{\partial}_aB_b'$ 꼴의 항은 $b=0$인 $\frac{1}{2}\tilde{\partial}_nB_0'=\frac{1}{2}B_n''$만 남고, $B_a'f_b$ 꼴의 항은 모두 약분된다. 남은 것은 

$$\begin{aligned}
B_{n+1}+\sum_{\substack{a+b=n\\a\geq-1,b\geq0}}B_aB_b&+\frac{1}{2}B_n''+\sum_{\substack{a+b=n-1\\a,b\geq0}}\Bigl(B_a'B_b'+\frac{1}{2}B_a''B_b\Bigr)-\frac{3}{4}B_n''-2UB_n\\
&-\sum_{\substack{a+b=n-1\\a\geq-1,b\geq0}}\Bigl(\frac{3}{4}B_a''B_b+\frac{3}{4}B_a'B_b'+\frac{1}{4}B_aB_b''+2UB_aB_b\Bigr)
\end{aligned}$$

이다. $B_{-1}=1$이므로 $B_{n+1}$은 첫째 합의 $b=-1$인 항, $\frac{3}{4}B_n''+2UB_n$은 마지막 합의 $b=-1$인 항, $\frac{1}{2}B_n''$은 가운데 합의 $b=-1$인 항으로 볼 수 있고, 가운데 합의 $a=-1$인 항은 $0$이다. 따라서 모든 합을 $a,b\geq-1$로 넓힐 수 있으며, $a$와 $b$의 대칭성에 의하여 이는 

$$\sum_{a+b=n}B_aB_b-\sum_{a+b=n-1}\Bigl(\frac{1}{2}B_a''B_b-\frac{1}{4}B_a'B_b'+2UB_aB_b\Bigr)$$

이다. [보조정리 13](#lem13){: data-lid="dxvmh" }에 의하여 이 값은 $0$이고 식 (8)을 얻는다. 

둘째로, $\mathcal{L}_{-1}e^F=0$이므로 임의의 power series $\Phi$에 대하여 $\mathcal{L}_{-1}(\Phi e^F)=-(\mathcal{S}\Phi)e^F$이다. 이를 $[\mathcal{L}_{-1},\mathcal{L}_n]=-(n+1)\mathcal{L}_{n-1}$에 적용하면 $n\geq0$에 대하여 

$$\mathcal{S}\Phi_n=2(n+1)\Phi_{n-1}\tag{9}$$

이다. 

이제 $n\geq0$이고 $\Phi_{n-1}=0$이라 하자. 식 (8)에 의하여 $\Phi_n''=0$이므로 $t_0$을 포함하지 않는 $\alpha,\beta$에 대하여 $\Phi_n=\alpha+t_0\beta$이다. $\mathcal{S}\Phi_n=0$을 $t_0$으로 미분하면 $\mathcal{E}\beta=-\mathcal{S}\beta=0$이므로 $\beta$는 상수이고, $\mathcal{S}\Phi_n=(1-t_1)\beta-\mathcal{E}\alpha=0$의 상수항을 비교하면 $\beta=0$이다. 따라서 $\mathcal{E}\alpha=0$이고 $\Phi_n=\alpha$는 상수 $c$이다. 다시 식 (8)에 의하여 $\Phi_{n+1}''=0$이므로 $\Phi_{n+1}=\alpha_1+t_0\beta_1$이라 하면, 식 (9)를 미분하여 같은 방법으로 $\beta_1$이 상수임을 얻고 

$$(1-t_1)\beta_1-\mathcal{E}\alpha_1=2(n+2)c$$

이다. [보조정리 12](#lem12){: data-lid="jg99m" }에 의하여 $\mathcal{E}\alpha_1$의 상수항과 $t_1$의 계수는 $0$이므로 $\beta_1=0$이고 $c=0$이다. 즉 $\Phi_n=0$이다. $\Phi_{-1}=0$에서 시작하여 모든 $n$에 대한 결론을 얻는다. 
:::

[정리 11](#thm11){: data-lid="z1880" }과 [정리 5](#thm5){: data-lid="u5skn" }를 합치면 intersection number의 generating function $F$는 모든 $n\geq-1$에 대하여 $\mathcal{L}_ne^F=0$을 만족한다. $k\geq0$에 대하여 $e^{-F}\mathcal{L}_ke^F=0$의 계수를 비교하면 다음의 점화식을 얻는다. 

::: 따름정리 14 (Dijkgraaf–Verlinde–Verlinde)
$k\geq1$이고 $A=(a_1,\ldots,a_n)$이면 

$$\begin{aligned}
\langle\tau_{k+1}\tau_A\rangle_g=\frac{1}{(2k+3)!!}\Biggl(&\sum_{j=1}^n\frac{(2k+2a_j+1)!!}{(2a_j-1)!!}\langle\tau_{a_1}\cdots\tau_{a_j+k}\cdots\tau_{a_n}\rangle_g\\
&+\frac{1}{2}\sum_{\substack{r+s=k-1\\r,s\geq0}}(2r+1)!!(2s+1)!!\Bigl(\langle\tau_r\tau_s\tau_A\rangle_{g-1}+\sum_{\substack{I\sqcup J=A\\g_1+g_2=g}}\langle\tau_r\tau_I\rangle_{g_1}\langle\tau_s\tau_J\rangle_{g_2}\Bigr)\Biggr)
\end{aligned}$$

이다. 
:::

우변에 나타나는 intersection number들은 모두 index의 합이 좌변보다 작다. 이로부터 두 형식의 관계가 분명해진다. 

::: 명제 15
상수항이 $0$이고 모든 $n\geq-1$에 대하여 $\mathcal{L}_ne^F=0$인 formal power series $F$는 많아야 하나이다. 
:::
::: 증명
$t_{a_1}\cdots t_{a_n}$의 weight를 $\sum a_i$라 하자. $e^{-F}\mathcal{L}_{-1}e^F=0$은 $t_0$을 포함하는 monomial의 계수를 weight가 하나 작은 monomial의 계수와 $t_0^2/2$로 나타낸다. $k\geq0$이면 $e^{-F}\mathcal{L}_ke^F=0$은 $t_{k+1}$을 포함하는 monomial의 계수를 weight가 하나 작은 monomial의 계수와, weight의 합이 둘만큼 작은 monomial들의 계수, 그리고 $k=0$일 때의 상수로 나타낸다. 상수가 아닌 모든 monomial은 어떤 $t_i$를 포함하므로 weight에 대한 귀납법에 의하여 모든 계수가 결정된다. 
:::

[정리 11](#thm11){: data-lid="04r5b" }은 string equation을 만족하는 KdV hierarchy의 해가 Virasoro 형식의 식들을 만족한다는 것이다. 거꾸로 Virasoro 형식의 식들을 만족하는 $F$가 KdV hierarchy를 만족한다는 것은, string equation과 KdV hierarchy를 모두 만족하는 power series가 적어도 하나 존재한다는 사실을 사용하면 [정리 11](#thm11){: data-lid="v7t3j" }과 [명제 15](#prop15){: data-lid="oddkj" }에서 나온다. 그 power series의 상수항을 $0$으로 두면 $F$와 같아야 하기 때문이다. 이 글에서는 이 존재를 [정리 5](#thm5){: data-lid="ju7jk" }로부터 얻으며, 이와 독립적으로 증명하지는 않았다. 

[정리 11](#thm11){: data-lid="ma4ky" }의 증명은 dilaton equation을 사용하지 않는다. $\mathcal{L}_0e^F=0$은 결론의 일부이므로, KdV hierarchy 전체와 string equation으로부터 $\langle\tau_1\rangle_1=1/24$과 dilaton equation이 따라 나온다. 식 (5) 하나만을 사용한 [정리 6](#thm6){: data-lid="7t0tv" }에서는 dilaton equation을 별도로 사용하였다. 

::: 예시 16
[따름정리 14](#cor14){: data-lid="7hc06" }로 [예시 8](#ex8){: data-lid="ttoro" }의 값을 다시 계산하자. $\langle\tau_4\rangle_2$에서는 $k=3$이고 

$$\langle\tau_4\rangle_2=\frac{1}{945}\cdot\frac{1}{2}\Bigl(2\cdot15\langle\tau_0\tau_2\rangle_1+9\bigl(\langle\tau_1^2\rangle_1+\langle\tau_1\rangle_1^2\bigr)\Bigr)=\frac{1}{1890}\Bigl(\frac{30}{24}+\frac{9\cdot25}{576}\Bigr)=\frac{1}{1152}$$

이다. $k=1$이면 $(2k+3)!!=15$이고 $r=s=0$이므로 

$$\begin{aligned}
\langle\tau_2\tau_3\rangle_2&=\frac{1}{15}\Bigl(\frac{9!!}{5!!}\langle\tau_4\rangle_2+\frac{1}{2}\langle\tau_0^2\tau_3\rangle_1\Bigr)=\frac{1}{15}\Bigl(\frac{63}{1152}+\frac{1}{48}\Bigr)=\frac{29}{5760},\\
\langle\tau_2^3\rangle_2&=\frac{1}{15}\Bigl(2\cdot\frac{7!!}{3!!}\langle\tau_2\tau_3\rangle_2+\frac{1}{2}\bigl(\langle\tau_0^2\tau_2^2\rangle_1+2\langle\tau_0\tau_2\rangle_1^2\bigr)\Bigr)=\frac{1}{15}\Bigl(\frac{2030}{5760}+\frac{1}{12}+\frac{1}{576}\Bigr)=\frac{7}{240}
\end{aligned}$$

이다. 이 값들은 [예시 3](#ex3){: data-lid="o86fp" }과 [예시 8](#ex8){: data-lid="d9yi1" }에서 얻은 것과 일치한다. 

$g=3$이면 $6$의 partition이 $11$개이므로 기본이 되는 값은 다음의 $11$개이다. 

$$\begin{aligned}
&\langle\tau_7\rangle=\frac{1}{82944},&&\langle\tau_2\tau_6\rangle=\frac{77}{414720},&&\langle\tau_3\tau_5\rangle=\frac{503}{1451520},&&\langle\tau_4^2\rangle=\frac{607}{1451520},\\
&\langle\tau_2^2\tau_5\rangle=\frac{17}{5760},&&\langle\tau_2\tau_3\tau_4\rangle=\frac{1121}{241920},&&\langle\tau_3^3\rangle=\frac{583}{96768},&&\langle\tau_2^3\tau_4\rangle=\frac{53}{1152},\\
&\langle\tau_2^2\tau_3^2\rangle=\frac{205}{3456},&&\langle\tau_2^4\tau_3\rangle=\frac{193}{288},&&\langle\tau_2^6\rangle=\frac{1225}{144}&&
\end{aligned}$$

첫째 값은 [따름정리 7](#cor7){: data-lid="fuq2k" }의 $1/(24^3\cdot3!)$이다. 이 표는 [따름정리 14](#cor14){: data-lid="pxgay" }로 계산한 것이고, [정리 6](#thm6){: data-lid="5t57f" }의 증명의 알고리즘으로 계산하여도 같은 값을 얻는다. 
:::

## Ribbon graph 공식

Kontsevich의 증명은 $\psi$ class의 intersection number를 ribbon graph의 합으로 나타내는 것에서 시작한다. [§Ribbon graph와 cell 분해](/ko/math/moduli_of_curves/ribbon_graphs){: data-lid="cra4p" }의 기호를 사용하자. 특히 $L_i$는 $i$번째 face의 둘레이고, 둘레가 $L=(L_1,\ldots,L_n)$인 metric들의 cell을 $P_G(L)$로 적는다. $\{1,\ldots,n\}$을 공집합이 아닌 두 subset $I,J$로 나누는 모든 방법에 대하여 $\sum_{i\in I}L_i\neq\sum_{j\in J}L_j$일 때 $L\in\mathbb{R}_{>0}^n$을 *generic*이라 하자. 

Generic인 $L$을 고정하면 [§Ribbon graph와 cell 분해, ⁋정리 10](/ko/math/moduli_of_curves/ribbon_graphs#thm10){: data-lid="md3j4" }에 의하여 $M_{g,n}$은 $P_G(L)$들을 $\Aut(G)$로 나눈 것들로 분해된다. [§Ribbon graph와 cell 분해, ⁋명제 11](/ko/math/moduli_of_curves/ribbon_graphs#prop11){: data-lid="kupi0" }의 증명과 같이 $\ell\mapsto(L_i)$가 전사가 아니면 $c_i=\pm c$, $c\neq0$인 관계 $\sum_ic_iL_i=0$이 있으므로 이러한 $G$의 $P_G(L)$은 공집합이다. 따라서 공집합이 아닌 $P_G(L)$의 차원은 $\lvert E(G)\rvert-n$이고, 이것이 최댓값 $6g-6+2n$인 것은 $G$가 trivalent일 때이다. 

Cell $P_G(L)$ 위에서 $\psi_i$를 나타내는 $2$-form을 찾자. $i$번째 face의 edge들을 반시계방향의 순서로 $e_1,\ldots,e_k$라 하고 $x_j=\ell(e_j)/L_i$라 하면 $\sum_jx_j=1$이다. [§Ribbon graph와 cell 분해, ⁋명제 11](/ko/math/moduli_of_curves/ribbon_graphs#prop11){: data-lid="xyx06" } 다음에서 본 것과 같이, $p_i$에서의 tangent direction들의 circle bundle은 이 다각형과 그 boundary의 점 $x$의 쌍들의 공간이다. $x$에서 $e_j$의 시작점까지의 거리를 $x$가 반시계방향으로 움직일 때 증가하도록 잰 뒤 $L_i$로 나눈 것을 $y_j\in\mathbb{R}/\mathbb{Z}$라 하자. 그럼 $y_j=y_1-\sum_{h<j}x_h$이고, $1$-form 

$$\eta=\sum_{j=1}^kx_j\dd{y_j},\qquad\dd{\eta}=\sum_{1\leq h<j\leq k}\dd{x_h}\wedge\dd{x_j}$$

은 $e_1$의 선택과 무관하며, 각 원 위에서의 적분이 $1$이고 원의 회전에 대하여 invariant이다. 따라서 $-\dd{\eta}$는 이 circle bundle, 즉 $L_i^\vee$의 first Chern class를 나타내고, $\psi_i$는 

$$\Theta_i=\sum_{1\leq h<j\leq k}\dd{\Bigl(\frac{\ell(e_h)}{L_i}\Bigr)}\wedge\dd{\Bigl(\frac{\ell(e_j)}{L_i}\Bigr)}$$

으로 나타내어진다. 같은 edge가 이 sequence에 두 번 나타나면 두 번 모두 센다. 이 계산은 열린 부분 $\mathcal{M}_{g,n}$ 위의 것이고, $\overline{\mathcal{M}}_{g,n}$ 위의 적분이 cell 위의 적분과 같다는 것은 boundary의 근방을 조사해야 알 수 있다. 다음 정리는 이를 포함하며, 우리는 증명하지 않고 받아들인다. $M_{g,n}$의 orientation은 복소구조가 정하는 것이다. 

::: 정리 17 (Kontsevich)
$n\geq1$, $2g-2+n>0$이고 $a_1+\cdots+a_n=3g-3+n$이라 하자. Generic인 $L\in\mathbb{R}_{>0}^n$에 대하여 

$$\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g=\sum_G\frac{1}{\lvert\Aut(G)\rvert}\int_{P_G(L)}\Theta_1^{a_1}\wedge\cdots\wedge\Theta_n^{a_n}$$

이다. 합은 type $(g,n)$의 trivalent ribbon graph의 isomorphism class 전체에 대한 것이다. 또 $\Theta=\sum_iL_i^2\Theta_i$라 하면, orientation을 맞추었을 때 각각의 cell $\mathbb{R}_{>0}^{E(G)}$ 위에서 

$$\frac{\Theta^{3g-3+n}}{(3g-3+n)!}\wedge\dd{L_1}\wedge\cdots\wedge\dd{L_n}=2^{5g-5+2n}\bigwedge_{e\in E(G)}\dd{\ell(e)}$$

이다. 
:::

여기서 $\Aut(G)$는 face의 번호를 보존하는 automorphism들의 group이고, $P_G(L)$ 위에 trivial하게 작용하는 원소도 센다. 이는 $\overline{\mathcal{M}}_{g,n}$ 위의 적분이 coarse space가 아니라 stack 위의 것이기 때문이다. $\Theta_i$는 $L_i$에 의존하지만 적분은 그렇지 않다. 

이 정리의 두 식을 합치면 $L$을 소거할 수 있다. $D=3g-3+n$이라 하면 첫째 식에 의하여 

$$\sum_G\frac{1}{\lvert\Aut(G)\rvert}\int_{P_G(L)}\frac{\Theta^D}{D!}=\sum_{a_1+\cdots+a_n=D}\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g\prod_{i=1}^n\frac{L_i^{2a_i}}{a_i!}\tag{10}$$

이다. 양수 $\lambda_1,\ldots,\lambda_n$에 대하여 양변에 $e^{-\sum_i\lambda_iL_i}$를 곱하고 $\mathbb{R}_{>0}^n$ 위에서 적분하자. Generic이 아닌 $L$들은 유한 개의 hyperplane에 놓이므로 적분에 기여하지 않는다. $\int_0^\infty L^{2a}e^{-\lambda L}\dd{L}=(2a)!/\lambda^{2a+1}$이고 $(2a)!/a!=2^a(2a-1)!!$이므로 우변은 $2^D\sum\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g\prod_i(2a_i-1)!!/\lambda_i^{2a_i+1}$이다. 좌변은 둘째 식에 의하여 각각의 $\mathbb{R}_{>0}^{E(G)}$ 위의 적분이 된다. Edge $e$의 양쪽에 있는 face의 번호를 $e^+,e^-$라 하면 $\sum_i\lambda_iL_i=\sum_e(\lambda_{e^+}+\lambda_{e^-})\ell(e)$이므로 이 적분은 edge마다의 적분의 곱이고, $(5g-5+2n)-D=2g-2+n$이므로 다음을 얻는다. 

::: 정리 18 (Kontsevich)
$n\geq1$이고 $2g-2+n>0$이면 $\lambda_1,\ldots,\lambda_n$에 대한 유리함수의 등식 

$$\sum_{a_1+\cdots+a_n=3g-3+n}\langle\tau_{a_1}\cdots\tau_{a_n}\rangle_g\prod_{i=1}^n\frac{(2a_i-1)!!}{\lambda_i^{2a_i+1}}=2^{2g-2+n}\sum_G\frac{1}{\lvert\Aut(G)\rvert}\prod_{e\in E(G)}\frac{1}{\lambda_{e^+}+\lambda_{e^-}}$$

이 성립한다. 합은 type $(g,n)$의 trivalent ribbon graph의 isomorphism class 전체에 대한 것이다. 
:::

이 절의 $\lambda_i$는 변수이고 Hodge bundle의 Chern class가 아니다. Trivalent이면 $\lvert E(G)\rvert=6g-6+3n$이고 $\lvert V(G)\rvert=4g-4+2n$이므로 $2^{2g-2+n}=2^{\lvert E(G)\rvert-\lvert V(G)\rvert}$이고, 우변은 $\sum_G\frac{2^{-\lvert V(G)\rvert}}{\lvert\Aut(G)\rvert}\prod_e\frac{2}{\lambda_{e^+}+\lambda_{e^-}}$로도 적는다. 우변의 각 항은 $\lambda_i+\lambda_j$를 분모로 갖지만 이들의 합은 그렇지 않다는 것이 이 등식의 특징이다. 작은 경우에 양변을 직접 계산하여 상수들을 확인하자. 

::: 예시 19
$(g,n)=(1,1)$이라 하자. [§Ribbon graph와 cell 분해, ⁋예시 4](/ko/math/moduli_of_curves/ribbon_graphs#ex4){: data-lid="xrp4x" }에 의하여 trivalent인 것은 정육각형의 마주보는 변을 붙인 $G_\theta$ 하나이고 $\lvert\Aut(G_\theta)\rvert=6$이다. 세 edge의 길이를 $\ell_1,\ell_2,\ell_3$이라 하면 둘레는 $L_1=2(\ell_1+\ell_2+\ell_3)$이고, 변의 순서는 $1,2,3,1,2,3$이다. $x_j=\ell_j/L_1$로 적으면 $h<j$인 두 변의 쌍 가운데 $(1,2)$가 셋, $(2,1)$이 하나이고 다른 두 쌍도 같으므로 

$$\Theta_1=2(\dd{x_1}\wedge\dd{x_2}+\dd{x_1}\wedge\dd{x_3}+\dd{x_2}\wedge\dd{x_3})=2\dd{x_1}\wedge\dd{x_2}$$

이다. 여기서 $\dd{x_3}=-\dd{x_1}-\dd{x_2}$를 사용하였다. $P_{G_\theta}(L_1)$은 $x_1,x_2>0$, $x_1+x_2<\frac{1}{2}$이고 그 넓이는 $\frac{1}{8}$이므로 [정리 17](#thm17){: data-lid="mfpnq" }의 우변은 $\frac{1}{6}\cdot\frac{2}{8}=\frac{1}{24}$이다. 이는 $\langle\tau_1\rangle_1$과 일치한다. 또 $L_1^2\Theta_1\wedge\dd{L_1}=2\dd{\ell_1}\wedge\dd{\ell_2}\wedge2\dd{\ell_3}$의 계수는 $4=2^{5-5+2}$이다. [정리 18](#thm18){: data-lid="976mw" }의 양변은 

$$\frac{1}{24}\cdot\frac{1}{\lambda_1^3}=2\cdot\frac{1}{6}\cdot\frac{1}{(2\lambda_1)^3}$$

이다. 
:::

::: 예시 20
$(g,n)=(0,3)$이면 trivalent ribbon graph는 두 vertex를 세 edge로 이은 것 하나와, 두 loop를 edge로 이은 것 셋이다. 뒤의 것은 이 edge의 양쪽에 놓인 face $i$로 정해진다. 

{% diagram Math/Moduli_of_Curves/Witten_Conjecture-1.svg width="29.37em" alt="Type (0,3)의 trivalent ribbon graph. 왼쪽은 세 edge가 두 vertex를 잇는 것, 오른쪽은 두 loop가 edge로 이어진 것이고 숫자는 face의 번호이다" %}

네 graph 모두 automorphism은 identity뿐이고, 이들의 개수는 [§Ribbon graph와 cell 분해, ⁋예시 17](/ko/math/moduli_of_curves/ribbon_graphs#ex17){: data-lid="tj1b9" }의 $\nu_3=4$이다. $M_{0,3}$이 한 점이므로 [정리 17](#thm17){: data-lid="k7npu" }의 첫째 식은 generic인 $L$에 대하여 $P_G(L)$이 공집합이 아닌 $G$가 하나라는 것이다. 실제로 셋째 face의 둘레가 $L_3>L_1+L_2$이면 이는 $i=3$인 loop의 graph이고, 세 삼각부등식이 모두 등호 없이 성립하면 첫째 graph이다. 둘째 식의 상수는 $2^{-5+6}=2$이다. 첫째 graph에서 $L_1=\ell_{12}+\ell_{13}$, $L_2=\ell_{12}+\ell_{23}$, $L_3=\ell_{13}+\ell_{23}$의 determinant의 절댓값은 $2$이고, $L_3=L_1+L_2+2\ell$인 둘째 graph에서도 그러하다. 

[정리 18](#thm18){: data-lid="d0ii8" }의 우변은 $\Pi=(\lambda_1+\lambda_2)(\lambda_2+\lambda_3)(\lambda_1+\lambda_3)$이라 할 때 

$$\frac{2}{\Pi}\biggl(1+\sum_{\{i,j,k\}=\{1,2,3\}}\frac{\lambda_j+\lambda_k}{2\lambda_i}\biggr)=\frac{2\lambda_1\lambda_2\lambda_3+\sum\lambda_j\lambda_k(\lambda_j+\lambda_k)}{\lambda_1\lambda_2\lambda_3\Pi}=\frac{1}{\lambda_1\lambda_2\lambda_3}$$

이다. 여기서 합은 $i=1,2,3$에 대한 것이고 $j,k$는 나머지 둘이다. $\Pi$를 전개하면 가운데 식의 분자가 되기 때문이다. 이는 [정리 18](#thm18){: data-lid="xysck" }의 좌변 $\langle\tau_0^3\rangle_0\prod_i\lambda_i^{-1}$과 같다. 
:::

::: 예시 21
$(g,n)=(1,2)$이면 edge가 $6$개이다. 양쪽의 face가 $\{1,1\}$, $\{2,2\}$, $\{1,2\}$인 edge의 개수에 따라 graph들을 모으고 $x=1/2\lambda_1$, $y=1/2\lambda_2$, $z=1/(\lambda_1+\lambda_2)$로 적으면 [정리 18](#thm18){: data-lid="yi6o3" }의 우변은 

$$4\Bigl(x^5z+\frac{x^4z^2}{2}+\frac{x^3z^3}{3}+\frac{x^2z^4}{4}+\frac{xyz^4}{2}+\frac{y^2z^4}{4}+\frac{y^3z^3}{3}+\frac{y^4z^2}{2}+y^5z\Bigr)$$

이고, 좌변은 $\langle\tau_0\tau_2\rangle_1=\langle\tau_1^2\rangle_1=\frac{1}{24}$에 의하여 

$$\frac{1}{8}\Bigl(\frac{1}{\lambda_1^5\lambda_2}+\frac{1}{\lambda_1\lambda_2^5}\Bigr)+\frac{1}{24\lambda_1^3\lambda_2^3}$$

이다. 통분하면 두 식은 같다. 괄호 안의 계수의 합 $\frac{14}{3}$은 [§Ribbon graph와 cell 분해, ⁋예시 17](/ko/math/moduli_of_curves/ribbon_graphs#ex17){: data-lid="k86ko" }의 $\nu_6$이고, 모든 $\lambda_i$에 $1$을 대입하면 양변은 $4\cdot\frac{14}{3}\cdot2^{-6}=\frac{7}{24}$이다. 

$(g,n)=(0,4)$이면 모든 automorphism group이 trivial이고 graph는 $64$개이다. 식 (2)에 의하여 좌변은 $\frac{1}{\lambda_1\lambda_2\lambda_3\lambda_4}\sum_i\frac{1}{\lambda_i^2}$이고, 모든 $\lambda_i$에 $1$을 대입하면 양변은 $4\cdot64\cdot2^{-6}=4$이다. $64$개의 graph를 모두 나열하면 이 경우에도 유리함수로서 양변이 같음을 확인할 수 있다. 
:::

$n=1$인 경우에는 모든 genus에서 우변을 계산할 수 있다. 모든 edge의 양쪽이 같은 face이므로 $\nu=\sum_G1/\lvert\Aut(G)\rvert$라 하면 [정리 18](#thm18){: data-lid="gp477" }은 

$$(6g-5)!!\langle\tau_{3g-2}\rangle_g=2^{2g-1}\cdot2^{-(6g-3)}\nu=2^{2-4g}\nu\tag{11}$$

이다. $\nu$는 [§Ribbon graph와 cell 분해, ⁋보조정리 20](/ko/math/moduli_of_curves/ribbon_graphs#lem20){: data-lid="3c3qm" }의 polynomial $Q_g(u)$의 최고차항 $u^{6g-3}$의 계수이다. [§Ribbon graph와 cell 분해, ⁋정리 21](/ko/math/moduli_of_curves/ribbon_graphs#thm21){: data-lid="r1sae" }의 증명에서 얻은 

$$Q_g\Bigl(\frac{s-1}{2}\Bigr)=\sum_{i=2g}^{3g-1}c_i\frac{(2i-1)!!}{4^i}\int_1^s(a^2-1)^{i-1}\dd{a}$$

에서 최고차항은 $i=3g-1$일 때 나오고, [§Ribbon graph와 cell 분해, ⁋따름정리 19](/ko/math/moduli_of_curves/ribbon_graphs#cor19){: data-lid="g0lre" }에 의하여 $H_g(x)=e^{2x}\sum_ic_ix^i$는 형식변수 $y$에 대하여 $\frac{1}{2x}\exp\bigl(2x+\frac{2x^3}{3}y+\frac{2x^5}{5}y^2+\cdots\bigr)$에서 $y^g$의 계수이다. 이 계수의 polynomial 부분에서 $x$의 degree가 가장 큰 것은 $y$의 일차항만을 $g$번 곱한 $\frac{1}{2x}\cdot\frac{1}{g!}\bigl(\frac{2x^3}{3}\bigr)^g$이므로 $c_{3g-1}=\frac{1}{2g!}\bigl(\frac{2}{3}\bigr)^g$이다. $s=2u+1$을 대입하면 

$$\nu=c_{3g-1}\frac{(6g-3)!!}{4^{3g-1}}\cdot\frac{2^{6g-3}}{6g-3}=\frac{(6g-5)!!}{4g!}\Bigl(\frac{2}{3}\Bigr)^g$$

이고, 이를 식 (11)에 대입하면 $\langle\tau_{3g-2}\rangle_g=2^{-4g}\bigl(\frac{2}{3}\bigr)^g\frac{1}{g!}=\frac{1}{24^gg!}$이다. 이는 KdV hierarchy로부터 얻은 [따름정리 7](#cor7){: data-lid="whwfe" }과 같다. $g=2$이면 $\nu=\frac{35}{6}$이고, 이는 [§Ribbon graph와 cell 분해, ⁋예시 17](/ko/math/moduli_of_curves/ribbon_graphs#ex17){: data-lid="awgxy" }의 마지막 식에 나타난 값이다. 

## 행렬적분

[정리 18](#thm18){: data-lid="fbq6k" }의 우변은 어떤 적분의 전개로 볼 수 있다. $\Lambda=\operatorname{diag}(\lambda_1,\ldots,\lambda_N)$을 양수들을 성분으로 갖는 diagonal matrix라 하고, $N\times N$ Hermitian matrix들의 real vector space $\mathcal{H}_N$ 위의 적분 

$$Z_N(\Lambda)=\frac{\int_{\mathcal{H}_N}\exp\Bigl(-\frac{1}{2}\tr(\Lambda X^2)+\frac{i}{6}\tr(X^3)\Bigr)\dd{X}}{\int_{\mathcal{H}_N}\exp\Bigl(-\frac{1}{2}\tr(\Lambda X^2)\Bigr)\dd{X}}$$

를 생각하자. $\tr(\Lambda X^2)=\sum_i\lambda_iX_{ii}^2+\sum_{i<j}(\lambda_i+\lambda_j)\lvert X_{ij}\rvert^2$이므로, 분모의 Gaussian measure에 대한 평균을 $\langle\cdot\rangle$으로 적으면 $\langle X_{ij}X_{ji}\rangle=\frac{2}{\lambda_i+\lambda_j}$이고 성분들의 나머지 쌍의 평균은 $0$이다. $\exp\bigl(\frac{i}{6}\tr(X^3)\bigr)$를 전개하여 항별로 평균을 취하면 $\lambda_i\rightarrow\infty$에서의 asymptotic expansion을 얻는다. Gaussian measure에서 성분들의 곱의 평균은 이들을 둘씩 짝짓는 모든 방법에 대하여 쌍의 평균들을 곱하여 더한 것이다. $\tr(X^3)=\sum X_{ij}X_{jk}X_{ki}$의 각 인수를 vertex에서 나가는 half-edge로 보고 짝지어진 half-edge들을 이으면 trivalent ribbon graph를 얻으며, index $i$는 face를 따라 일정하다. 이것이 이 적분의 Feynman 전개이다. $V$개의 $\frac{i}{6}\tr(X^3)$의 곱을 $V!$로 나눈 것에서 나오는 짝짓기들을 isomorphism class로 모으면, $\log Z_N(\Lambda)$는 connected graph들에 대한 합 

$$\log Z_N(\Lambda)=\sum_{n\geq1}\frac{1}{n!}\sum_g\sum_G\frac{1}{\lvert\Aut(G)\rvert}\Bigl(\frac{i}{2}\Bigr)^{\lvert V(G)\rvert}\sum_{c}\prod_{e\in E(G)}\frac{2}{\lambda_{c(e^+)}+\lambda_{c(e^-)}}$$

이 된다. 여기서 $G$는 type $(g,n)$의 trivalent ribbon graph이고 $c$는 함수 $\{1,\ldots,n\}\rightarrow\{1,\ldots,N\}$ 전체를 움직이며, $\frac{1}{n!}$은 $\Aut(G)$가 face의 번호를 보존하는 것들만을 세기 때문에 나타난다. $i^{\lvert V(G)\rvert}=(-1)^{2g-2+n}=(-1)^n$이므로 [정리 18](#thm18){: data-lid="rw4g6" }에 의하여 

$$\log Z_N(\Lambda)=F(t_0,t_1,\ldots),\qquad t_a=-(2a-1)!!\tr(\Lambda^{-2a-1})$$

이다. 가령 $N=1$이면 $Z_1$의 전개는 $1-\frac{1}{72}\langle X^6\rangle+\cdots=1-\frac{5}{24}\lambda^{-3}+\cdots$이고, $t_0=-\lambda^{-1}$, $t_1=-\lambda^{-3}$이므로 이에 대응하는 $F$의 항은 $\frac{t_0^3}{6}+\frac{t_1}{24}=-\frac{1}{6}\lambda^{-3}-\frac{1}{24}\lambda^{-3}=-\frac{5}{24}\lambda^{-3}$이다. $N$을 크게 하면 임의의 유한 개의 $t_a$들은 $\lambda_i$들의 함수로서 algebraically independent하므로, 이 등식들은 $F$를 완전히 결정한다. 

지수에 $X=Y-i\Lambda$를 대입하면 이차항이 사라지고 

$$-\frac{1}{2}\tr(\Lambda X^2)+\frac{i}{6}\tr(X^3)=\frac{i}{6}\tr(Y^3)+\frac{i}{2}\tr(\Lambda^2Y)+\frac{1}{3}\tr(\Lambda^3)$$

이 된다. $N=1$이면 $\int\exp\bigl(\frac{i}{6}Y^3+\frac{i}{2}\lambda^2Y\bigr)\dd{Y}$는 $\lambda^2$의 함수로서 Airy의 미분방정식 $a''(y)=\frac{y}{4}a(y)$를 만족하므로, 일반적인 $N$에 대한 적분을 *matrix Airy function*이라 부른다. Kontsevich는 이 적분을 $\lambda_i^2$에서의 Airy function과 그 도함수들의 determinant로 나타내고, 이로부터 $F$가 [정리 5](#thm5){: data-lid="bppzm" }의 KdV hierarchy를 만족한다는 결론을 얻었다. 

---

**참고문헌**

**[Wit]** E. Witten, *Two-dimensional gravity and intersection theory on moduli space*, Surveys in Differential Geometry 1 (1991), 243–310.  
**[Kon]** M. Kontsevich, *Intersection theory on the moduli space of curves and the matrix Airy function*, Communications in Mathematical Physics 147 (1992), 1–23.  
**[DVV]** R. Dijkgraaf, H. Verlinde, E. Verlinde, *Loop equations and Virasoro constraints in nonperturbative two-dimensional quantum gravity*, Nuclear Physics B 348 (1991), 435–456.  
**[FKN]** M. Fukuma, H. Kawai, R. Nakayama, *Continuum Schwinger–Dyson equations and universal structures in two-dimensional quantum gravity*, International Journal of Modern Physics A 6 (1991), 1385–1406.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.
