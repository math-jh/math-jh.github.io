---
title: "Minkowski 이론과 class number"
description: "Number field의 ideal을 유클리드 공간의 lattice로 보고 Minkowski의 convex body theorem을 적용한다. 이를 통해 class group이 유한하다는 것을 증명하고, Minkowski bound를 이용하여 구체적인 number field의 class number를 계산한다."
excerpt: "Lattice와 convex body theorem, Minkowski bound, class group의 유한성과 계산"

categories: [Math / Algebraic Number Theory]
permalink: /ko/math/algebraic_number_theory/minkowski_theory
sidebar: 
    nav: "algebraic_number_theory-ko"

date: 2026-12-22
weight: 6

published: false
---

Number field $\mathbb{K}$에 대하여, $\mathcal{O}_\mathbb{K}$의 nonzero fractional ideal들의 group을 principal fractional ideal들의 subgroup으로 나눈 것을 $\mathbb{K}$의 *class group*이라 부르고 $\Cl(\mathbb{K})$로 적는다. 이는 $\mathcal{O}_\mathbb{K}$의 Picard group과 같고 ([\[가환대수학\] §분수아이디얼, ⁋따름정리 6](/ko/math/commutative_algebra/fractional_ideals#cor6){: data-lid="jo4nm" }), $\mathcal{O}_\mathbb{K}$가 PID인 것과 $\Cl(\mathbb{K})$가 자명한 것이 동치이다. 일반적인 Dedekind domain의 class group은 무한할 수 있지만, number field의 경우 이는 항상 유한하다. 이 글에서는 $\mathcal{O}_\mathbb{K}$의 ideal을 $\mathbb{R}^n$의 lattice로 보아 이를 증명한다. 증명은 각각의 ideal class를 대표하는 ideal의 absolute norm에 대한 구체적인 upper bound를 주므로, 이를 이용하면 $\Cl(\mathbb{K})$를 직접 계산할 수 있다. 

## Lattice

::: 정의 1
$\mathbb{R}^n$의 일차독립인 벡터들 $v_1,\ldots, v_m$으로 생성되는 subgroup $\Lambda=\mathbb{Z}v_1\oplus\cdots\oplus \mathbb{Z}v_m$을 $\mathbb{R}^n$의 *lattice<sub>격자</sub>*라 부른다. $m=n$일 때 $\Lambda$를 *full lattice*라 부른다. 
:::

일차독립이라는 조건은 필요하다. 가령 $1$과 $\sqrt{2}$로 생성되는 $\mathbb{R}$의 subgroup은 rank $2$의 free abelian group이지만 $\mathbb{R}$에서 dense하므로 lattice가 아니다. 이를 구별하는 것은 다음의 위상적인 조건이다. 

::: 명제 2
$\mathbb{R}^n$의 subgroup $\Lambda$에 대하여, $\Lambda$가 lattice인 것과 $\Lambda$가 discrete인 것이 동치이다. 또, 이 때 $\mathbb{R}^n$의 임의의 bounded subset은 $\Lambda$의 원소를 유한히 많이 포함한다. 
:::
::: 증명
$\Lambda$가 lattice라 하고 $v_1,\ldots, v_m$을 $\mathbb{R}^n$의 basis로 확장하면, 적당한 linear isomorphism $\mathbb{R}^n\rightarrow \mathbb{R}^n$이 $\Lambda$를 $\mathbb{Z}^m\times 0$으로 옮기므로 $\Lambda$는 discrete이다. 

거꾸로 $\Lambda$가 discrete라 하면 $U\cap \Lambda=\{0\}$인 $0$의 근방 $U$가 존재한다. 만일 어떤 bounded subset이 $\Lambda$의 원소를 무한히 많이 포함한다면, 이들로 이루어진 수렴하는 수열을 택할 수 있고, 따라서 서로 다른 두 원소의 차 중 $U$에 속하는 것이 존재하여 모순이다. 이로써 둘째 주장을 얻는다. 

이제 $\Lambda$가 생성하는 $\mathbb{R}$-벡터공간의 basis $v_1,\ldots, v_m$을 $\Lambda$에서 택하고 $\Lambda_0=\mathbb{Z}v_1\oplus\cdots\oplus \mathbb{Z}v_m$이라 하자. $\Lambda$의 임의의 원소는 $\Lambda_0$의 원소를 더하여 bounded subset $\{\sum t_iv_i\mid 0\leq t_i<1\}$의 원소로 옮길 수 있으므로 $N=[\Lambda:\Lambda_0]$은 유한하다. 따라서 $\Lambda_0\subseteq \Lambda\subseteq \frac{1}{N}\Lambda_0$이고, [§수체와 정수환, ⁋보조정리 7](/ko/math/algebraic_number_theory/number_fields#lem7){: data-lid="mfmr8" }에 의하여 $\Lambda$는 rank $m$의 free abelian group이다. $\Lambda$의 $\mathbb{Z}$-basis를 이루는 $m$개의 원소는 $m$차원 공간을 생성하므로 일차독립이다. 
:::

Full lattice $\Lambda$의 $\mathbb{Z}$-basis $v_1,\ldots, v_n$에 대하여 $P=\{\sum t_iv_i\mid 0\leq t_i<1\}$이라 하면, $\mathbb{R}^n$은 $\lambda\in \Lambda$에 대한 $P+\lambda$들의 분리합집합이다. $P$의 부피는 $v_1,\ldots, v_n$을 열로 갖는 행렬의 행렬식의 절댓값이고, $\Lambda$의 서로 다른 두 $\mathbb{Z}$-basis는 $\GL_n(\mathbb{Z})$의 원소로 옮겨지므로 이 값은 $\Lambda$에만 의존한다. 이를 $\Lambda$의 *covolume*이라 부르고 $\vol(\mathbb{R}^n/\Lambda)$로 적는다. Full lattice $\Lambda'\subseteq \Lambda$에 대하여는 [§판별식, ⁋보조정리 6](/ko/math/algebraic_number_theory/discriminants#lem6){: data-lid="mmww3" }에 의하여 

$$\vol(\mathbb{R}^n/\Lambda')=[\Lambda:\Lambda']\vol(\mathbb{R}^n/\Lambda)\tag{1}$$

이다. 다음 정리는 볼록한 집합이 충분히 크다면 lattice의 $0$이 아닌 원소를 포함한다는 것을 보여준다. 

::: 정리 3 (Minkowski)
$\mathbb{R}^n$의 full lattice $\Lambda$와, $X=-X$를 만족하는 볼록한 subset $X$에 대하여 

$$\vol(X)>2^n\vol(\mathbb{R}^n/\Lambda)$$

라면 $X$는 $\Lambda$의 $0$이 아닌 원소를 포함한다. $X$가 compact라면 $\vol(X)\geq 2^n\vol(\mathbb{R}^n/\Lambda)$만을 가정해도 같은 결론이 성립한다. 
:::
::: 증명
$\lambda\in \Lambda$에 대한 $\frac{1}{2}X+\lambda$들이 서로소라 가정하자. 그럼 

$$\vol(\mathbb{R}^n/\Lambda)=\vol(P)\geq \sum_{\lambda\in \Lambda}\vol\left(P\cap\left(\frac{1}{2}X+\lambda\right)\right)=\sum_{\lambda\in \Lambda}\vol\left((P-\lambda)\cap \frac{1}{2}X\right)=\vol\left(\frac{1}{2}X\right)=\frac{\vol(X)}{2^n}$$

이므로 가정에 모순이다. 따라서 서로 다른 $\lambda,\lambda'\in \Lambda$와 $x,x'\in X$가 존재하여 $\frac{1}{2}x+\lambda=\frac{1}{2}x'+\lambda'$이다. $-x\in X$이고 $X$가 볼록하므로 

$$0\neq\lambda-\lambda'=\frac{1}{2}x'+\frac{1}{2}(-x)\in X$$

이다. 

{% diagram Math/Algebraic_Number_Theory/Minkowski_Theory-1.svg width="36.23em" alt="겹치는 두 평행이동과 X에 속하는 lattice의 원소" %}

이제 $X$가 compact이고 $\vol(X)\geq 2^n\vol(\mathbb{R}^n/\Lambda)$라 하자. $k\geq 1$에 대하여 $(1+\frac{1}{k})X$는 위의 가정을 만족하므로 $\Lambda$의 $0$이 아닌 원소 $\lambda_k$를 포함한다. 이들은 모두 bounded subset $2X$에 속하므로 [명제 2](#prop2){: data-lid="ihyf4" }에 의하여 유한히 많은 값만을 갖고, 따라서 어떤 $\lambda\neq 0$이 무한히 많은 $k$에 대하여 $(1+\frac{1}{k})X$에 속한다. $X$는 닫힌집합이므로 $\lambda\in X$이다. 
:::

$X=(-1,1)^n$과 $\Lambda=\mathbb{Z}^n$에 대하여 $\vol(X)=2^n\vol(\mathbb{R}^n/\Lambda)$이지만 $X$는 $\Lambda$의 $0$이 아닌 원소를 포함하지 않으므로, 둘째 주장에서 $X$가 compact라는 가정은 생략할 수 없다. 

## Ideal의 covolume

Degree $n$의 number field $\mathbb{K}$의 real embedding들을 $\sigma_1,\ldots, \sigma_{r_1}$이라 하고, $r_2$개의 complex embedding의 쌍 $\{\sigma,\overline{\sigma}\}$에서 하나씩 택한 것을 $\sigma_{r_1+1},\ldots, \sigma_{r_1+r_2}$라 하자. 그럼 $n=r_1+2r_2$이고, 

$$\iota:\mathbb{K}\rightarrow \mathbb{R}^{r_1}\times \mathbb{C}^{r_2}\cong \mathbb{R}^n;\qquad \alpha\mapsto(\sigma_1(\alpha),\ldots, \sigma_{r_1+r_2}(\alpha))$$

는 injective ring homomorphism이다. 여기서 $\mathbb{C}\cong \mathbb{R}^2$는 $z\mapsto(\Real(z),\Img(z))$로 주어진다. 

::: 명제 4
$\mathcal{O}_\mathbb{K}$의 nonzero fractional ideal $\mathfrak{a}$에 대하여 $\iota(\mathfrak{a})$는 $\mathbb{R}^n$의 full lattice이고 

$$\vol(\mathbb{R}^n/\iota(\mathfrak{a}))=2^{-r_2}\sqrt{\lvert\Delta_\mathbb{K}\rvert}\mathfrak{N}(\mathfrak{a})$$

이다. 
:::
::: 증명
우선 $\mathfrak{a}=\mathcal{O}_\mathbb{K}$라 하고 integral basis $\alpha_1,\ldots, \alpha_n$을 택하자. $\iota(\alpha_j)$를 $j$번째 열로 갖는 행렬을 $M$이라 하면, $\Real(z)=(z+\overline{z})/2$와 $\Img(z)=(z-\overline{z})/2i$로부터 각각의 complex embedding에 해당하는 두 행을 $\sigma(\alpha_j)$와 $\overline{\sigma}(\alpha_j)$로 바꿀 때 행렬식의 절댓값은 $2$배가 된다. 따라서 

$$2^{r_2}\lvert\det M\rvert=\lvert\det(\sigma_i(\alpha_j))\rvert=\sqrt{\lvert\Delta_\mathbb{K}\rvert}$$

이고 ([§판별식, ⁋명제 2](/ko/math/algebraic_number_theory/discriminants#prop2){: data-lid="x6ajm" }), 우변은 $0$이 아니므로 $\iota(\mathcal{O}_\mathbb{K})$는 주어진 covolume을 갖는 full lattice이다. $\mathfrak{a}\subseteq \mathcal{O}_\mathbb{K}$라면 $[\mathcal{O}_\mathbb{K}:\mathfrak{a}]=\mathfrak{N}(\mathfrak{a})$이므로 식 (1)에 의하여 원하는 결과를 얻는다. 일반적인 $\mathfrak{a}$에 대해서는 $m\mathfrak{a}\subseteq \mathcal{O}_\mathbb{K}$인 양의 정수 $m$을 택하면 $\iota(m\mathfrak{a})=m\iota(\mathfrak{a})$이고, $\mathfrak{a}$를 $m\mathfrak{a}$로 바꿀 때 주어진 식의 양변은 모두 $m^n$배가 된다. 
:::

이제 [정리 3](#thm3){: data-lid="c6ukh" }을 적용할 집합을 고르자. 우리의 목표는 $\mathfrak{a}$에서 norm이 작은 원소를 찾는 것인데, norm의 절댓값이 일정한 값 이하라는 조건은 일반적으로 볼록한 집합을 정의하지 않는다. 대신 산술평균과 기하평균의 부등식을 이용하여 이 조건을 만족하는 볼록한 집합 

$$X_t=\left\{(x_1,\ldots, x_{r_1},z_1,\ldots, z_{r_2})\in \mathbb{R}^{r_1}\times \mathbb{C}^{r_2}\Bigm\vert\sum_{i=1}^{r_1}\lvert x_i\rvert+2\sum_{j=1}^{r_2}\lvert z_j\rvert\leq t\right\}$$

을 사용한다. $r_1=2$, $r_2=0$일 때 이는 영역 $\lvert x_1x_2\rvert\leq(t/2)^2$에 포함되는 다음의 마름모이다. 

{% diagram Math/Algebraic_Number_Theory/Minkowski_Theory-2.svg width="22.27em" alt="norm의 절댓값이 일정한 값 이하인 영역과 그 안의 볼록한 집합" %}

::: 보조정리 5
$t>0$에 대하여 $\vol(X_t)=2^{r_1}\left(\frac{\pi}{2}\right)^{r_2}\frac{t^n}{n!}$이다. 
:::
::: 증명
이 부피를 $V_{r_1,r_2}(t)$라 하고 $r_1+r_2$에 대한 귀납법을 사용하자. $r_1=r_2=0$일 때 $V_{0,0}(t)=1$로 둔다. 주어진 식이 $(r_1,r_2)$에 대하여 성립한다 하고 $n=r_1+2r_2$, $C=2^{r_1}(\pi/2)^{r_2}$라 하자. Real coordinate를 하나 추가하면 

$$V_{r_1+1,r_2}(t)=2\int_0^tV_{r_1,r_2}(t-x)\dd{x}=2C\int_0^t\frac{(t-x)^n}{n!}\dd{x}=2C\frac{t^{n+1}}{(n+1)!}$$

이다. Complex coordinate를 하나 추가하면, 극좌표를 사용한 후 $s=2\rho$로 치환하여 

$$V_{r_1,r_2+1}(t)=\int_0^{t/2}V_{r_1,r_2}(t-2\rho)2\pi\rho\dd{\rho}=\frac{\pi}{2}C\int_0^t\frac{(t-s)^n}{n!}s\dd{s}=\frac{\pi}{2}C\frac{t^{n+2}}{(n+2)!}$$

를 얻는다. 
:::

::: 명제 6
Degree $n$의 number field $\mathbb{K}$에 대하여 

$$M_\mathbb{K}=\frac{n!}{n^n}\left(\frac{4}{\pi}\right)^{r_2}\sqrt{\lvert\Delta_\mathbb{K}\rvert}$$

라 하자. $\mathcal{O}_\mathbb{K}$의 임의의 nonzero fractional ideal $\mathfrak{a}$는 $\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert\leq M_\mathbb{K}\mathfrak{N}(\mathfrak{a})$를 만족하는 $0$이 아닌 원소 $\alpha$를 포함한다. 
:::
::: 증명
$X_t$는 compact이고 볼록하며 $X_t=-X_t$이다. [보조정리 5](#lem5){: data-lid="yzd4u" }와 [명제 4](#prop4){: data-lid="5hpno" }에 의하여 $\vol(X_t)=2^n\vol(\mathbb{R}^n/\iota(\mathfrak{a}))$인 것은 

$$t^n=n!\left(\frac{4}{\pi}\right)^{r_2}\sqrt{\lvert\Delta_\mathbb{K}\rvert}\mathfrak{N}(\mathfrak{a})=n^nM_\mathbb{K}\mathfrak{N}(\mathfrak{a})$$

인 것과 동치이다. 이러한 $t$에 대하여 [정리 3](#thm3){: data-lid="j5bxj" }을 적용하면 $\iota(\alpha)\in X_t$인 $0$이 아닌 원소 $\alpha\in \mathfrak{a}$를 얻는다. 이제 산술평균과 기하평균의 부등식에 의하여 

$$\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert=\prod_{i=1}^{r_1}\lvert\sigma_i(\alpha)\rvert\prod_{j=r_1+1}^{r_1+r_2}\lvert\sigma_j(\alpha)\rvert^2\leq\left(\frac{1}{n}\left(\sum_{i=1}^{r_1}\lvert\sigma_i(\alpha)\rvert+2\sum_{j=r_1+1}^{r_1+r_2}\lvert\sigma_j(\alpha)\rvert\right)\right)^n\leq\frac{t^n}{n^n}$$

이므로 원하는 부등식을 얻는다. 
:::

$M_\mathbb{K}$를 $\mathbb{K}$의 *Minkowski bound*라 부른다. 

## Class group의 유한성

::: 정리 7
Number field $\mathbb{K}$의 임의의 ideal class는 $\mathfrak{N}(\mathfrak{a})\leq M_\mathbb{K}$를 만족하는 $\mathcal{O}_\mathbb{K}$의 ideal $\mathfrak{a}$를 포함한다. 특히 $\Cl(\mathbb{K})$는 $\mathfrak{N}(\mathfrak{p})\leq M_\mathbb{K}$를 만족하는 prime ideal $\mathfrak{p}$들의 class로 생성되는 finite group이다. 
:::
::: 증명
Ideal class $c$가 주어졌다 하고, $c^{-1}$에 속하는 fractional ideal $\mathfrak{b}$를 택하자. [명제 6](#prop6){: data-lid="ubrll" }에 의하여 $\lvert N_{\mathbb{K}/\mathbb{Q}}(\beta)\rvert\leq M_\mathbb{K}\mathfrak{N}(\mathfrak{b})$를 만족하는 $0$이 아닌 $\beta\in \mathfrak{b}$가 존재한다. $\mathfrak{a}=\beta \mathfrak{b}^{-1}$이라 하면 $\beta \mathcal{O}_\mathbb{K}\subseteq \mathfrak{b}$이므로 $\mathfrak{a}\subseteq \mathcal{O}_\mathbb{K}$이고, $\mathfrak{a}$는 $c$에 속하며, $\mathfrak{N}(\mathfrak{a})=\lvert N_{\mathbb{K}/\mathbb{Q}}(\beta)\rvert\mathfrak{N}(\mathfrak{b})^{-1}\leq M_\mathbb{K}$이다. 

$\mathfrak{a}$의 소인수의 absolute norm은 $\mathfrak{N}(\mathfrak{a})$ 이하이므로 $\Cl(\mathbb{K})$는 주어진 prime ideal들의 class로 생성된다. 한편 $\mathfrak{N}(\mathfrak{a})=N$이라면 order $N$의 group $\mathcal{O}_\mathbb{K}/\mathfrak{a}$에서 $N$을 곱하는 것은 $0$이므로 $N\in \mathfrak{a}$, 즉 $\mathfrak{a}$는 $N\mathcal{O}_\mathbb{K}$의 약수이다. 따라서 absolute norm이 $N$인 ideal은 유한히 많고, $\mathfrak{N}(\mathfrak{a})\leq M_\mathbb{K}$인 ideal 또한 유한히 많으므로 $\Cl(\mathbb{K})$는 유한하다. 
:::

$\Cl(\mathbb{K})$의 order를 $\mathbb{K}$의 *class number*라 부르고 $h_\mathbb{K}$로 적는다. $h_\mathbb{K}=1$인 것과 $\mathcal{O}_\mathbb{K}$가 PID인 것이 동치이다. 

[정리 7](#thm7){: data-lid="bqqbk" }을 이용하여 class number를 계산하는 과정은 다음과 같다. 우선 $M_\mathbb{K}$ 이하의 소수 $p$들을 $\mathcal{O}_\mathbb{K}$에서 분해하여 absolute norm이 $M_\mathbb{K}$ 이하인 prime ideal을 모두 구한다. 그 후 absolute norm이 작은 principal ideal들을 분해하여 이들의 class 사이의 관계식을 얻고, 방정식 $N_{\mathbb{K}/\mathbb{Q}}(\alpha)=\pm N$의 해가 존재하지 않는다는 것을 보여 어떤 ideal이 principal이 아님을 확인한다. 

::: 예시 8
$\mathbb{K}=\mathbb{Q}(\sqrt{-5})$라 하자. $n=2$, $r_2=1$, $\Delta_\mathbb{K}=-20$이므로 

$$M_\mathbb{K}=\frac{2}{4}\cdot\frac{4}{\pi}\sqrt{20}=\frac{2\sqrt{20}}{\pi}<2.85$$

이다. 따라서 $\Cl(\mathbb{K})$는 absolute norm이 $2$인 prime ideal의 class로 생성된다. [§수체와 정수환, ⁋예시 12](/ko/math/algebraic_number_theory/number_fields#ex12){: data-lid="wk9uk" }에 의하여 $2\mathcal{O}_\mathbb{K}=\mathfrak{p}^2$, $\mathfrak{p}=(2,1+\sqrt{-5})$이므로 $2$ 위에 있는 prime ideal은 $\mathfrak{p}$ 하나이고, $\mathfrak{p}$의 class의 order는 $2$의 약수이다. 만일 $\mathfrak{p}=(a+b\sqrt{-5})$라면 

$$a^2+5b^2=\mathfrak{N}(\mathfrak{p})=2$$

인데, 이를 만족하는 정수 $a,b$는 존재하지 않는다. 따라서 $\mathfrak{p}$는 principal이 아니고, $h_\mathbb{K}=2$, $\Cl(\mathbb{K})\cong \mathbb{Z}/2\mathbb{Z}$이다. 

이로부터 $\mathcal{O}_\mathbb{K}$의 임의의 prime ideal은 principal이거나 $\mathfrak{p}$와 같은 class에 속한다. 가령 $3$ 위에 있는 prime ideal $\mathfrak{q}=(3,1+\sqrt{-5})$는 $a^2+5b^2=3$이 정수해를 갖지 않으므로 뒤의 경우이고, 실제로 $\mathfrak{p}\mathfrak{q}=(1+\sqrt{-5})$이다. 
:::

::: 예시 9
$\mathbb{K}=\mathbb{Q}(\sqrt{-23})$이라 하고 $\omega=(1+\sqrt{-23})/2$라 하자. $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\omega]$이고 $\Delta_\mathbb{K}=-23$이며, $\omega$의 minimal polynomial은 $\x^2-\x+6$이다. 따라서 

$$N_{\mathbb{K}/\mathbb{Q}}(a+b\omega)=a^2+ab+6b^2,\qquad M_\mathbb{K}=\frac{2\sqrt{23}}{\pi}<3.06$$

이다. $\x^2-\x+6$은 $\mathbb{F}_2[\x]$와 $\mathbb{F}_3[\x]$에서 모두 $\x(\x-1)$이므로 [§소 아이디얼의 분해, ⁋정리 5](/ko/math/algebraic_number_theory/factorization_of_primes#thm5){: data-lid="i5f7r" }에 의하여 

$$\begin{aligned}
2\mathcal{O}_\mathbb{K}&=\mathfrak{p}_2\mathfrak{p}_2',&\mathfrak{p}_2&=(2,\omega),&\mathfrak{p}_2'&=(2,\omega-1),\\
3\mathcal{O}_\mathbb{K}&=\mathfrak{p}_3\mathfrak{p}_3',&\mathfrak{p}_3&=(3,\omega),&\mathfrak{p}_3'&=(3,\omega-1)
\end{aligned}$$

이고, $\Cl(\mathbb{K})$는 이들 네 prime ideal의 class로 생성된다. $\mathfrak{p}_2'$과 $\mathfrak{p}_3'$의 class는 각각 $\mathfrak{p}_2$와 $\mathfrak{p}_3$의 class의 역원이다. 또 $\omega$는 $\mathfrak{p}_2$와 $\mathfrak{p}_3$에 모두 속하고 $N_{\mathbb{K}/\mathbb{Q}}(\omega)=6$이므로 $(\omega)=\mathfrak{p}_2\mathfrak{p}_3$이다. 따라서 $\Cl(\mathbb{K})$는 $\mathfrak{p}_2$의 class로 생성되는 cyclic group이다. 

이제 $\mathfrak{p}_2$의 class의 order를 구하자. 만일 $\mathfrak{p}_2=(a+b\omega)$라면 $a^2+ab+6b^2=2$, 즉 

$$(2a+b)^2+23b^2=8$$

이므로 $b=0$이고 $4a^2=8$이 되어 모순이다. 따라서 $\mathfrak{p}_2$는 principal이 아니다. 한편 $1+\omega=2+(\omega-1)$은 $\mathfrak{p}_2'$에 속하고 $N_{\mathbb{K}/\mathbb{Q}}(1+\omega)=8$이다. $1+\omega$는 $2\mathcal{O}_\mathbb{K}=\mathfrak{p}_2\cap \mathfrak{p}_2'$의 원소가 아니므로 $\mathfrak{p}_2$에 속하지 않고, 따라서 

$$(1+\omega)=\mathfrak{p}_2'^3$$

이다. 즉 $\mathfrak{p}_2'$의 class의 order는 $3$이고, $h_\mathbb{K}=3$, $\Cl(\mathbb{K})\cong \mathbb{Z}/3\mathbb{Z}$이다. 
:::

::: 예시 10
$\mathbb{K}=\mathbb{Q}(\sqrt{10})$이라 하면 $\Delta_\mathbb{K}=40$, $r_2=0$이므로 $M_\mathbb{K}=\sqrt{40}/2<3.17$이다. $2$는 ramified이고 $2\mathcal{O}_\mathbb{K}=\mathfrak{p}_2^2$이며, $10\equiv 1\pmod{3}$이므로 $3\mathcal{O}_\mathbb{K}=\mathfrak{p}_3\mathfrak{p}_3'$이다. $N_{\mathbb{K}/\mathbb{Q}}(2+\sqrt{10})=-6$이므로 $\mathfrak{p}_3$과 $\mathfrak{p}_3'$ 중 하나와 $\mathfrak{p}_2$의 곱은 principal이고, $\mathfrak{p}_2$의 class의 order는 $2$의 약수이므로 $\mathfrak{p}_3$과 $\mathfrak{p}_3'$은 모두 $\mathfrak{p}_2$와 같은 class에 속한다. 만일 $\mathfrak{p}_2$가 principal이라면 $a^2-10b^2=\pm 2$가 정수해를 가져야 하지만, $\pm 2$는 modulo $5$의 이차 비잉여이므로 이는 불가능하다. 따라서 $h_\mathbb{K}=2$이다. 

$\mathbb{K}=\mathbb{Q}(\sqrt{-19})$라 하면 $M_\mathbb{K}=2\sqrt{19}/\pi<2.78$이고, $-19\equiv 5\pmod{8}$이므로 $2$는 inert이다. ([§이차체와 원분체, ⁋정리 2](/ko/math/algebraic_number_theory/quadratic_and_cyclotomic_fields#thm2){: data-lid="8k8op" }) 즉 absolute norm이 $2$인 ideal은 존재하지 않으므로 $h_\mathbb{K}=1$이다. 

$\x^5-\x-1$의 해 $\theta$에 대하여 $\mathbb{K}=\mathbb{Q}(\theta)$라 하면 $\mathcal{O}_\mathbb{K}=\mathbb{Z}[\theta]$이고 $\Delta_\mathbb{K}=2869$이다. ([§판별식, ⁋예시 8](/ko/math/algebraic_number_theory/discriminants#ex8){: data-lid="kf4z5" }) $\x^5-\x-1$은 하나의 실수해를 가지므로 $r_1=1$, $r_2=2$이고 

$$M_\mathbb{K}=\frac{5!}{5^5}\left(\frac{4}{\pi}\right)^2\sqrt{2869}<3.34$$

이다. 그런데 $\x^5-\x-1$은 $\mathbb{F}_2$와 $\mathbb{F}_3$에서 해를 갖지 않으므로 absolute norm이 $2$ 또는 $3$인 prime ideal은 존재하지 않는다. 따라서 $h_\mathbb{K}=1$이다. 
:::

## Discriminant의 lower bound

[명제 6](#prop6){: data-lid="8hz2l" }은 discriminant에 대한 정보 또한 준다. $\mathcal{O}_\mathbb{K}$의 ideal의 absolute norm은 $1$ 이상이므로 $M_\mathbb{K}\geq 1$이어야 하기 때문이다. 

::: 정리 11 (Minkowski)
$\mathbb{Q}$가 아닌 number field $\mathbb{K}$에 대하여 $\lvert\Delta_\mathbb{K}\rvert>1$이다. 따라서 $\mathbb{K}$에서 ramified인 prime이 적어도 하나 존재한다. 
:::
::: 증명
$n=[\mathbb{K}:\mathbb{Q}]\geq 2$라 하자. $M_\mathbb{K}\geq 1$과 $r_2\leq n/2$로부터 

$$\sqrt{\lvert\Delta_\mathbb{K}\rvert}\geq\left(\frac{\pi}{4}\right)^{r_2}\frac{n^n}{n!}\geq a_n,\qquad a_n=\left(\frac{\pi}{4}\right)^{n/2}\frac{n^n}{n!}\tag{2}$$

이다. $a_2=\pi/2>1$이고 

$$\frac{a_{n+1}}{a_n}=\left(\frac{\pi}{4}\right)^{1/2}\left(1+\frac{1}{n}\right)^n\geq 2\left(\frac{\pi}{4}\right)^{1/2}>1$$

이므로 $\lvert\Delta_\mathbb{K}\rvert>1$이다. 둘째 주장은 [§Different와 분기, ⁋따름정리 12](/ko/math/algebraic_number_theory/different_and_ramification#cor12){: data-lid="ekeus" }에서 나온다. 
:::

이는 $\mathbb{Q}$에 대한 특별한 성질이다. [§Different와 분기, ⁋예시 13](/ko/math/algebraic_number_theory/different_and_ramification#ex13){: data-lid="8krzr" }에서 살펴본 것과 같이 $\mathbb{Q}(\sqrt{-5})$는 모든 nonzero prime ideal이 unramified인 quadratic extension $\mathbb{Q}(\sqrt{-5},i)$를 갖는다. 

위의 증명에서 $a_n$은 무한대로 발산하므로, discriminant를 제한하면 degree 또한 제한된다. 이를 [정리 3](#thm3){: data-lid="xt3rq" }과 결합하면 다음 결과를 얻는다. 

::: 정리 12 (Hermite)
임의의 $C>0$에 대하여, $\lvert\Delta_\mathbb{K}\rvert\leq C$를 만족하는 $\mathbb{C}$의 subfield인 number field $\mathbb{K}$는 유한히 많다. 
:::
::: 증명
식 (2)에 의하여 $n=[\mathbb{K}:\mathbb{Q}]$는 유한히 많은 값만을 가지므로, $n\geq 2$와 $r_1,r_2$를 고정해도 좋다. $\alpha$에서의 값이 $\sigma_1(\alpha)$인 embedding이 $\sigma_1$뿐인 $\alpha\in \mathcal{O}_\mathbb{K}$를 찾으면 $\mathbb{K}=\mathbb{Q}(\alpha)$이므로, 이러한 $\alpha$를 conjugate들의 절댓값이 제한된 범위에서 찾는 것이 목표이다. $C$와 $n$에만 의존하는 상수 $C'\geq 1$을 충분히 크게 잡고, $\mathbb{R}^{r_1}\times \mathbb{C}^{r_2}$의 subset $X$를 다음과 같이 정의하자. 

1. $r_1>0$이라면 $\lvert x_1\rvert<C'$이고, $i\geq 2$에 대하여 $\lvert x_i\rvert<1$이며, 모든 $j$에 대하여 $\lvert z_j\rvert<1$인 점들의 집합
2. $r_1=0$이라면 $\lvert\Real(z_1)\rvert<1$, $\lvert\Img(z_1)\rvert<C'$이고, $j\geq 2$에 대하여 $\lvert z_j\rvert<1$인 점들의 집합

$X$는 볼록하고 $X=-X$이며, 그 부피는 $C'$에 비례한다. 따라서 $\vol(X)>2^n\cdot 2^{-r_2}\sqrt{C}$이도록 $C'$을 잡을 수 있고, [명제 4](#prop4){: data-lid="i144e" }와 [정리 3](#thm3){: data-lid="qpd2z" }에 의하여 $\iota(\alpha)\in X$인 $0$이 아닌 $\alpha\in \mathcal{O}_\mathbb{K}$가 존재한다. 

우리의 주장은 $\mathbb{K}=\mathbb{Q}(\alpha)$라는 것이다. $\lvert N_{\mathbb{K}/\mathbb{Q}}(\alpha)\rvert\geq 1$이고, $\sigma_1$과 $\overline{\sigma_1}$을 제외한 모든 embedding $\sigma$에 대하여 $\lvert\sigma(\alpha)\rvert<1$이므로 $\lvert\sigma_1(\alpha)\rvert\geq 1$이다. 따라서 이러한 $\sigma$에 대하여 $\sigma(\alpha)\neq \sigma_1(\alpha)$이다. $r_1=0$인 경우에는 $\lvert\Real(\sigma_1(\alpha))\rvert<1$이므로 $\Img(\sigma_1(\alpha))\neq 0$이고, $\overline{\sigma_1}(\alpha)\neq \sigma_1(\alpha)$ 또한 성립한다. 즉 $\sigma_1$은 $\alpha$에서의 값이 $\sigma_1(\alpha)$인 유일한 embedding이다. 그런데 $\mathbb{Q}(\alpha)$의 embedding은 정확히 $[\mathbb{K}:\mathbb{Q}(\alpha)]$개의 방법으로 $\mathbb{K}$로 확장되므로 $\mathbb{K}=\mathbb{Q}(\alpha)$이다. 

$\alpha$의 conjugate들의 절댓값은 모두 $C'+1$ 이하이므로, $\alpha$의 minimal polynomial의 계수들은 $C$와 $n$에만 의존하는 상수 이하의 절댓값을 갖는 정수이다. 이러한 polynomial은 유한히 많고, 각각은 $\mathbb{C}$에서 유한히 많은 해를 가지므로 가능한 $\mathbb{K}=\mathbb{Q}(\alpha)$ 또한 유한히 많다. 
:::

---

**참고문헌**

**[Jan]** G. J. Janusz, *Algebraic number fields*, 2nd ed., American Mathematical Society, 1996.  
**[Mar]** D. A. Marcus, *Number fields*, 2nd ed., Springer, 2018.  
**[Neu]** J. Neukirch, *Algebraic number theory*, Springer, 1999.
