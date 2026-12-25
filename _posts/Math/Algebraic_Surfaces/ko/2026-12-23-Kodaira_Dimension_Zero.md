---
title: "Kodaira dimension 0인 곡면"
description: "Kodaira dimension이 0인 minimal surface의 geometric genus와 irregularity가 다섯 쌍뿐임을 Noether formula로부터 보이고, 그 가운데 하나가 나타나지 않는다는 것과 나머지가 각각 K3 surface, Enriques surface, abelian surface, bielliptic surface라는 것을 증명한다. 결과로 이러한 surface의 canonical divisor의 12배는 0과 linearly equivalent하다."
excerpt: "K3, Enriques, abelian, bielliptic surface로의 분류와 불변량의 표"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/kodaira_dimension_zero
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 14

published: false
---

Curve의 Kodaira dimension이 $0$인 것은 genus가 $1$인 것과 같고, 이 때 canonical divisor는 $0$과 linearly equivalent하다. 곡면에서는 $\kappa(X)=0$인 minimal surface가 한 종류가 아니며, $K_X\sim0$이라는 결론도 그대로는 성립하지 않는다. [§Kodaira dimension과 Enriques의 정리, ⁋예시 14](/ko/math/algebraic_surfaces/enriques_theorem#ex14){: data-lid="ss74z" }에서 $K_X$의 order가 $4$와 $6$인 surface를 이미 보았다. 이 글에서는 $\kappa(X)=0$인 minimal surface가 네 유형으로 나뉘고, 그 모두에서 $12K_X\sim0$임을 증명한다. 

증명은 $p_g(X)$와 $q(X)$가 가질 수 있는 값을 나열하는 것에서 시작한다. 남는 것은 다섯 쌍이고, 각각의 경우에 $X$의 구조를 결정하는 방법은 서로 다르다. $q(X)=0$이면 $K_X$의 order는 Riemann–Roch 정리로 결정되고, $q(X)>0$이면 order가 유한한 line bundle이나 Albanese map을 사용한다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이다. 증명에서 여러 번 사용할 사실은, effective divisor $D$가 $D\equiv0$을 만족하면 $D=0$이라는 것이다. Ample divisor $H$에 대하여 $D\cdot H=0$이기 때문이다. 따라서 divisor $L\equiv0$에 대하여 $h^0(X,L)\leq1$이고, 등호는 $L\sim0$일 때 그리고 그 때만 성립한다. 

## 가능한 불변량

::: 명제 1
$X$를 $\kappa(X)=0$인 minimal surface라 하자. 그럼 $K_X$는 nef이고 $K_X^2=0$이며, 모든 $n\geq1$에 대하여 $P_n(X)\leq1$이고 $P_{12}(X)=1$이다. 또 $(p_g(X),q(X))$는 다음 다섯 쌍 중 하나이고, 각 경우의 불변량은 다음과 같다. 

| $(p_g,q)$ | $\rchi(\mathcal{O}_X)$ | $e(X)$ | $b_1(X)$ | $b_2(X)$ |
|---|---|---|---|---|
| $(1,0)$ | $2$ | $24$ | $0$ | $22$ |
| $(0,0)$ | $1$ | $12$ | $0$ | $10$ |
| $(1,1)$ | $1$ | $12$ | $2$ | $14$ |
| $(1,2)$ | $0$ | $0$ | $4$ | $6$ |
| $(0,1)$ | $0$ | $0$ | $2$ | $2$ |

:::
::: 증명
[§Kodaira dimension과 Enriques의 정리, ⁋명제 1](/ko/math/algebraic_surfaces/enriques_theorem#prop1){: data-lid="6l3ql" }에 의하여 $\kappa(X)=0$인 것은 모든 $P_n(X)$가 $1$ 이하이고 그 가운데 적어도 하나가 $1$인 것과 같다. 따라서 [§Minimal surface, ⁋명제 5](/ko/math/algebraic_surfaces/minimal_surfaces#prop5){: data-lid="mogi6" }에 의하여 $K_X$는 nef이고, [§Kodaira dimension과 Enriques의 정리, ⁋정리 11](/ko/math/algebraic_surfaces/enriques_theorem#thm11){: data-lid="lhxd7" }에 의하여 $P_{12}(X)=1$이다. [§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="2qo58" }에 의하여 $K_X^2\geq0$인데, $K_X^2>0$이면 [§Kodaira dimension과 Enriques의 정리, ⁋명제 5](/ko/math/algebraic_surfaces/enriques_theorem#prop5){: data-lid="rzbvn" }에 의하여 $\kappa(X)=2$이므로 $K_X^2=0$이다. 

$p_g=p_g(X)=P_1(X)$는 $0$이거나 $1$이다. $q=q(X)$라 하면 [\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="nss0x" }와 Poincaré duality에 의하여 $b_1(X)=b_3(X)=2q$이다. [\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="50vkq" }에 의하여 $e(X)=12\rchi(\mathcal{O}_X)=12(1-q+p_g)$이므로

$$b_2(X)=e(X)-2+4q=10-8q+12p_g$$

이다. $H^2(X,\mathbb{C})$에서 $H^{2,0}$과 $H^{0,2}$의 차원은 $p_g$이고, ample divisor의 class는 $H^{1,1}$의 $0$이 아닌 원소이므로 $b_2(X)\geq2p_g+1$이다. 즉

$$8q\leq9+10p_g$$

이고, $p_g=0$이면 $q\leq1$, $p_g=1$이면 $q\leq2$이다. 나머지 값들은 위의 식에 대입하여 얻는다. 
:::

증명에서 $\rchi(\mathcal{O}_X)\geq0$을 따로 가정하지 않았고, 이는 결과에서 나온다. 한편 이 표의 수들만으로는 $\kappa(X)=0$인지 알 수 없다. [§Albanese variety와 irregular surface, ⁋예시 14](/ko/math/algebraic_surfaces/albanese_varieties#ex14){: data-lid="cdrrc" }에서 $b=1$이고 $C_2$의 genus가 $2$ 이상인 surface는 $K_X$가 nef이고 표의 마지막 줄과 같은 불변량을 갖지만, 모든 fiber가 $C_2$와 isomorphic한 Albanese fibration을 가지므로 그 Kodaira dimension은 $1$이다. ([§Kodaira dimension과 Enriques의 정리, §§Fiber의 genus가 2 이상인 경우](/ko/math/algebraic_surfaces/enriques_theorem#fiber의-genus가-2-이상인-경우){: data-lid="67hy3" })

[명제 1](#prop1){: data-lid="dl6z9" }로부터 $K_X\equiv0$이 곧바로 나오지는 않는다. $P_{12}(X)=1$이므로 $12K_X\sim D$인 effective divisor $D$가 하나 존재하고, $K_X$가 nef이고 $K_X^2=0$이므로 $D$의 모든 component $C$에 대하여 $K_X\cdot C=0$이다. 그러나 이는 fibration의 fiber들로 이루어진 divisor도 만족하는 조건이므로, $D=0$임을 보이려면 $D\neq0$일 때 $P_n(X)$가 커진다는 것을 보여야 한다. 아래에서 $q(X)=0$일 때에는 $-K_X$나 $-2K_X$의 section을 찾아서, $(p_g,q)=(1,2)$일 때에는 Albanese map으로부터 fibration을 만들어서, $(0,1)$일 때에는 [§Kodaira dimension과 Enriques의 정리, ⁋명제 8](/ko/math/algebraic_surfaces/enriques_theorem#prop8){: data-lid="6j623" }을 사용하여 이를 해결한다. 

## Irregularity가 0인 경우

::: 명제 2
$X$를 $\kappa(X)=0$이고 $q(X)=0$인 minimal surface라 하자. 

1. $p_g(X)=1$이면 $K_X\sim0$이다. 
2. $p_g(X)=0$이면 $K_X\not\sim0$이고 $2K_X\sim0$이다. 
:::
::: 증명
$K_X^2=0$이므로 [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋명제 4](/ko/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="y60jh" }와 Serre duality에 의하여 모든 정수 $n$에 대하여 $\rchi(\mathcal{O}_X(nK_X))=\rchi(\mathcal{O}_X)$이고, 따라서

$$h^0(nK_X)+h^0((1-n)K_X)\geq\rchi(\mathcal{O}_X)\tag{1}$$

이다. 또 $L$과 $-L$이 모두 effective divisor와 linearly equivalent하면 그 합은 $0$과 linearly equivalent한 effective divisor이므로 $0$이고, $L\sim0$이다. 

1. $\rchi(\mathcal{O}_X)=2$이고 $P_2(X)\leq1$이므로, 식 (1)에 $n=2$를 대입하면 $h^0(-K_X)\geq1$이다. $h^0(K_X)=1$이므로 $K_X\sim0$이다. 

2. $h^0(K_X)=0$이므로 $K_X\not\sim0$이다. $\rchi(\mathcal{O}_X)=1$이므로 [§Kodaira dimension과 Enriques의 정리, ⁋명제 5](/ko/math/algebraic_surfaces/enriques_theorem#prop5){: data-lid="z6xxi" }에 의하여 $P_2(X)=1$이다. $P_3(X)=0$임을 보이자. $P_3(X)=1$이라 가정하고 $D_2\in\lvert2K_X\rvert$, $D_3\in\lvert3K_X\rvert$를 택하자. $3D_2$와 $2D_3$은 모두 $\lvert6K_X\rvert$의 원소이고 $P_6(X)\leq1$이므로 $3D_2=2D_3$이다. 각 irreducible curve의 계수를 비교하면, effective divisor $D$가 존재하여 $D_2=2D$, $D_3=3D$이다. 그럼 $D=D_3-D_2\sim K_X$이므로 $p_g(X)=0$에 모순이다. 

    이제 식 (1)에 $n=3$을 대입하면 $h^0(-2K_X)\geq1$이다. $h^0(2K_X)=1$이므로 $2K_X\sim0$이다. 
:::

첫째 경우의 surface가 [\[대수다양체\] §K3 Surfaces, ⁋정의 1](/ko/math/algebraic_varieties/k3_surfaces#def1){: data-lid="mehz4" }의 K3 surface라는 것을 보이려면 $X$가 simply connected임을 확인해야 한다. $\pi_1(X)$가 유한하다면 이는 $\rchi(\mathcal{O}_X)$를 비교하여 알 수 있다. 유한하다는 것을 보이기 위해서는 다음의 정리가 필요하다. 

$X$를 compact complex manifold라 하고 Hermitian metric을 고정하자. $M\rightarrow X$를 universal cover, $\Gamma=\pi_1(X)$라 하고, $M$에는 $X$의 metric의 pullback을 주자. $\mathcal{H}^{0,i}_{(2)}(M)$을 $M$ 위의 square integrable $(0,i)$-form $\psi$로서 $\bar{\partial}\psi=0$, $\bar{\partial}^\ast\psi=0$인 것들의 Hilbert space라 하자. $\Gamma$가 여기에 작용하고, 이로부터 *von Neumann dimension*이라 부르는 유한한 실수 $\dim_\Gamma\mathcal{H}^{0,i}_{(2)}(M)\geq0$이 정의된다. 이것이 $0$인 것은 $\mathcal{H}^{0,i}_{(2)}(M)=0$인 것과 동치이다. Atiyah의 $L^2$ index 정리에 의하면

$$\sum_i(-1)^i\dim_\Gamma\mathcal{H}^{0,i}_{(2)}(M)=\rchi(\mathcal{O}_X)\tag{2}$$

이다. 우리는 이를 증명 없이 받아들인다. 

::: 정리 3
$X$를 $K_X\sim0$이고 $q(X)=0$인 surface라 하자. 그럼 $X$는 simply connected이다. 따라서 surface $X$가 K3 surface인 것은 $K_X\sim0$이고 $q(X)=0$인 것과 동치이다. 
:::
::: 증명
$p_g(X)=1$이므로 $\rchi(\mathcal{O}_X)=2$이다. 

**$\pi_1(X)$는 유한하다.** $\Gamma=\pi_1(X)$가 무한하다고 가정하자. 식 (2)의 좌변이 양수이므로 $\mathcal{H}^{0,0}_{(2)}(M)$과 $\mathcal{H}^{0,2}_{(2)}(M)$ 중 적어도 하나는 $0$이 아니다. 어느 경우에나 $M$ 위의 $0$이 아닌 square integrable holomorphic function $f$를 얻는다는 것을 보이자. 첫째 경우에는 $\bar{\partial}f=0$인 $f\in\mathcal{H}^{0,0}_{(2)}(M)$을 택하면 된다. 둘째 경우에 $0\neq\psi\in\mathcal{H}^{0,2}_{(2)}(M)$이라 하자. $\ast$를 $\mathbb{C}$-linear하게 확장한 Hodge star operator라 하자. 임의의 Hermitian metric에 대하여 $\bar{\partial}^\ast=-\ast\partial\ast$이고, 복소차원이 $2$이면 $(0,2)$-form은 $\ast\psi=\psi$를 만족하므로

$$0=\bar{\partial}^\ast\psi=-\ast\partial\ast\psi=-\ast\partial\psi$$

이고, $\bar{\psi}$는 $\bar{\partial}\bar{\psi}=0$인 $(2,0)$-form, 즉 holomorphic 2-form이다. $K_X\sim0$이므로 $X$에는 어디에서도 $0$이 되지 않는 holomorphic 2-form이 있다. 이를 $M$으로 당긴 것을 $\eta$라 하면 $\bar{\psi}=f\eta$인 holomorphic function $f\neq0$이 존재한다. $\lvert\eta\rvert$는 compact space $X$ 위의 양의 연속함수의 pullback이므로 양의 최솟값을 갖고, 따라서 $f$는 square integrable이다. 

$X$는 유한개의 coordinate polydisc로 덮이므로, 다음을 만족하는 상수 $C,R>0$을 택할 수 있다. 모든 $x\in M$에 대하여 $x$를 중심으로 하는 coordinate polydisc $\Delta_x$가 존재하여 $\Delta_x$의 모든 점은 $x$에서의 거리가 $R$ 이하이고, $\Delta_x$ 위의 임의의 holomorphic function $h$에 대하여

$$\lvert h(x)\rvert^2\leq C\int_{\Delta_x}\lvert h\rvert^2\dd{V}$$

이다. $M$은 complete이고 $f$는 square integrable이므로, 임의의 $\varepsilon>0$에 대하여 적당한 compact subset의 바깥에 있는 모든 $x$에서 $\lvert f(x)\rvert^2\leq C\varepsilon$이다. $\Gamma$가 무한하므로 $M$은 compact가 아니고, 따라서 $\lvert f\rvert$는 $M$의 어떤 점에서 양의 최댓값을 갖는다. $M$은 connected이므로 [\[복소해석학\] §영점과 일치정리, ⁋정리 5](/ko/math/complex_analysis/zeros_and_identity_theorem#thm5){: data-lid="d45x5" }를 그 점을 중심으로 하는 좌표에서 원점을 지나는 직선들에 적용하면 $f$는 그 점의 근방에서, 따라서 $M$ 전체에서 상수이다. 그럼 $\lvert f\rvert$가 임의로 작은 값을 갖는다는 것에 모순이다. 

**$\pi_1(X)$는 trivial이다.** $\Gamma$의 order를 $n$이라 하면 $M$은 compact이고, $X$ 위의 positive line bundle의 $M$으로의 pullback은 positive이므로 $M$은 surface이다. ([\[복소기하학\] §Kodaira 매장정리, ⁋정리 9](/ko/math/complex_geometry/kodaira_embedding_theorem#thm9){: data-lid="m3ww3" }) $K_M\sim0$이고 $e(M)=ne(X)=24n$이므로 Noether formula에 의하여 $\rchi(\mathcal{O}_M)=2n$이다. 그런데 $p_g(M)=1$에서 $\rchi(\mathcal{O}_M)=2-q(M)\leq2$이므로 $n=1$이다. 

거꾸로 K3 surface에서 $K_X\sim0$이고 $q(X)=0$이라는 것은 [\[대수다양체\] §K3 Surfaces, ⁋정리 4](/ko/math/algebraic_varieties/k3_surfaces#thm4){: data-lid="0akog" }이다. 
:::

[명제 2](#prop2){: data-lid="krp1k" }의 둘째 경우에는 $K_X$의 $\Pic(X)$에서의 order가 $2$이다. 일반적으로 $K_X$의 order가 유한하면, $K_X$가 trivial이 되는 étale cover를 만들 수 있다. 

::: 보조정리 4
$X$를 surface라 하고, $K_X$의 $\Pic(X)$에서의 order가 $d<\infty$라 하자. 그럼 surface $Y$와 degree $d$의 étale morphism $\theta:Y\rightarrow X$, order $d$인 $\sigma\in\Aut(Y)$가 존재하여 다음이 성립한다. 

1. $\langle\sigma\rangle$는 $Y$에 fixed point 없이 작용하고 $X=Y/\langle\sigma\rangle$이다. 
2. $K_Y\sim0$이고 $q(Y)=2-d\rchi(\mathcal{O}_X)$이다. 특히 $Y$는 $\kappa(Y)=0$인 minimal surface이다. 
3. $0\neq\eta\in H^0(Y,K_Y)$에 대하여 $\sigma^\ast\eta=\lambda\eta$이고, $\lambda$는 primitive $d$th root of unity이다. 
:::
::: 증명
Isomorphism $\mathcal{O}_X(-dK_X)\cong\mathcal{O}_X$를 하나 고정하면 $\mathcal{A}=\bigoplus_{j=0}^{d-1}\mathcal{O}_X(-jK_X)$는 $\mathcal{O}_X$-algebra가 된다. $Y=\rSpec_X\mathcal{A}$라 하고 ([\[스킴\] §준연접층, ⁋정의 21](/ko/math/scheme_theory/quasicoherent_sheaves#def21){: data-lid="00we8" }) $\theta:Y\rightarrow X$를 이에 해당하는 finite morphism이라 하자. 국소적으로 $\mathcal{A}$는 어디에서도 $0$이 되지 않는 함수 $u$에 대하여 $\mathcal{O}_X[t]/(t^d-u)$이므로 $\theta$는 étale이고, $Y$는 smooth projective이다. 각 $\mathcal{O}_X(-jK_X)$에 $e^{2\pi ij/d}$를 곱하는 $\mathcal{A}$의 automorphism이 정의하는 $Y$의 automorphism을 $\sigma$라 하자. $\sigma$는 국소적으로 $t$에 $e^{2\pi i/d}$를 곱하므로, $\langle\sigma\rangle$는 $\theta$의 각 fiber에 simply transitive하게 작용한다. 

$K_X$의 어떤 배수가 $0$과 linearly equivalent하므로 $K_X\equiv0$이다. 따라서 $0<j<d$이면 $h^0(-jK_X)=0$이고 $h^0(\mathcal{O}_Y)=\sum_jh^0(-jK_X)=1$이므로 $Y$는 connected이다. Riemann–Roch 정리에 의하여

$$\rchi(\mathcal{O}_Y)=\sum_{j=0}^{d-1}\rchi(\mathcal{O}_X(-jK_X))=d\rchi(\mathcal{O}_X)$$

이다. $\theta$가 étale이므로 $K_Y\sim\theta^\ast K_X$이고, $\theta_\ast\mathcal{O}_Y(\theta^\ast K_X)=\mathcal{A}\otimes\mathcal{O}_X(K_X)$는 $\mathcal{O}_X$를 direct summand로 가지므로 $h^0(Y,K_Y)\geq1$이다. $K_Y\equiv0$이므로 $K_Y\sim0$이다. 그럼 $p_g(Y)=1$이므로 $q(Y)=2-\rchi(\mathcal{O}_Y)$이고, $K_Y$는 nef이며 모든 $n$에 대하여 $P_n(Y)=1$이므로 2가 성립한다. 

$\sigma^d=\id$이므로 $\lambda^d=1$이다. $\theta$가 étale이므로 $H^0(X,nK_X)$는 $H^0(Y,nK_Y)=\mathbb{C}\eta^{\otimes n}$의 $\sigma$-invariant subspace와 같고, $P_n(X)=1$인 것은 $\lambda^n=1$인 것과 동치이다. 한편 $nK_X\equiv0$이므로 $P_n(X)=1$인 것은 $nK_X\sim0$, 곧 $d\mid n$인 것과 동치이다. 따라서 $\lambda$의 order는 $d$이다. 
:::

::: 정의 5
$q(X)=0$, $K_X\not\sim0$, $2K_X\sim0$인 surface $X$를 *Enriques surface*라 부른다. 
:::

$K_X\equiv0$이므로 $p_g(X)=0$은 정의의 조건에서 나온다. [명제 2](#prop2){: data-lid="na297" }에 의하여 $\kappa(X)=0$이고 $p_g(X)=q(X)=0$인 minimal surface는 Enriques surface이다. 

::: 명제 6
Surface $X$가 Enriques surface인 것은, K3 surface $Y$와 fixed point를 갖지 않는 involution $\iota:Y\rightarrow Y$가 존재하여 $X\cong Y/\iota$인 것과 동치이다. 이 때 $\pi_1(X)\cong\mathbb{Z}/2$이다. 
:::
::: 증명
$X$를 Enriques surface라 하자. $\rchi(\mathcal{O}_X)=1$이므로 [보조정리 4](#lem4){: data-lid="rou7n" }를 $d=2$일 때 적용하면 $K_Y\sim0$이고 $q(Y)=0$이다. [정리 3](#thm3){: data-lid="5mxab" }에 의하여 $Y$는 K3 surface이고 $\iota=\sigma$가 원하는 involution이다. $Y$가 simply connected이므로 $Y\rightarrow X$는 universal cover이고 $\pi_1(X)\cong\mathbb{Z}/2$이다. 

거꾸로 $X=Y/\iota$라 하고 $\theta:Y\rightarrow X$를 quotient map이라 하자. $K_Y\sim\theta^\ast K_X$이므로 $K_X^2=\frac{1}{2}K_Y^2=0$이고 $e(X)=\frac{1}{2}e(Y)=12$이다. Noether formula에 의하여 $\rchi(\mathcal{O}_X)=1$이고, $H^0(X,\Omega_X^1)\subseteq H^0(Y,\Omega_Y^1)=0$이므로 $q(X)=0$, $p_g(X)=0$이다. $H^0(Y,K_Y)=\mathbb{C}\eta$라 하면 $\iota^2=\id$에서 $\iota^\ast\eta=\pm\eta$이므로, $\eta^{\otimes2}$은 $\iota$-invariant이고 어디에서도 $0$이 되지 않는 $2K_X$의 section을 정의한다. 따라서 $2K_X\sim0$이고, $p_g(X)=0$이므로 $K_X\not\sim0$이다. 
:::

## 나타나지 않는 경우

[명제 1](#prop1){: data-lid="ec58i" }의 다섯 쌍 가운데 $(1,1)$은 Noether formula만으로는 배제되지 않는다. 이 경우에는 $\Pic(X)$에 torsion이 있다는 것을 사용한다. 

::: 명제 7
$\kappa(X)=0$이고 $p_g(X)=q(X)=1$인 minimal surface $X$는 존재하지 않는다. 
:::
::: 증명
그러한 $X$가 존재한다고 하자. Exponential sequence에 의하여 $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$의 kernel은 $H^1(X,\mathcal{O}_X)/H^1(X,\mathbb{Z})$이고, 이는 $q(X)=1$차원의 복소토러스이다. 따라서 이 kernel에 속하는 order $2$인 원소가 있다. 즉 $L\not\sim0$, $2L\sim0$인 divisor $L$이 존재하고, $L\equiv0$이다. 

$\rchi(\mathcal{O}_X)=1$이므로 Riemann–Roch 정리에 의하여 $\rchi(\mathcal{O}_X(L))=1$이고

$$h^0(L)+h^0(K_X-L)\geq1$$

이다. $L\equiv0$이고 $L\not\sim0$이므로 $h^0(L)=0$이고, effective divisor $D\sim K_X-L$이 존재한다. $p_g(X)=1$이므로 effective divisor $D'\sim K_X$도 존재한다. $2D\sim2K_X-2L\sim2K_X\sim2D'$이고 $P_2(X)\leq1$이므로 $2D=2D'$이다. 따라서 $D=D'$이고 $L\sim D'-D=0$이 되어 모순이다. 
:::

## Abelian surface

$2$차원 abelian variety $A$를 *abelian surface*라 부른다. $A$ 위의 holomorphic form들은 constant coefficient를 가지므로 $K_A\sim0$, $p_g(A)=1$, $q(A)=2$이다. $\kappa(X)=0$인 surface의 범위에서는 이 불변량들이 $A$를 특징짓는다. 

::: 명제 8
$X$를 $\kappa(X)=0$이고 $p_g(X)=1$, $q(X)=2$인 minimal surface라 하자. 그럼 Albanese map $\alpha:X\rightarrow\operatorname{Alb}(X)$는 isomorphism이고, 따라서 $X$는 abelian surface이다. 
:::
::: 증명
$A=\operatorname{Alb}(X)$라 하자. $A$는 $2$차원 abelian variety이다. ([§Albanese variety와 irregular surface, ⁋정리 1](/ko/math/algebraic_surfaces/albanese_varieties#thm1){: data-lid="26roz" }) [명제 1](#prop1){: data-lid="kkio7" }에 의하여 $K_X$는 nef이고 $K_X^2=0$, $\rchi(\mathcal{O}_X)=0$, $e(X)=0$이다. 

**$\alpha$는 전사이다.** $\alpha(X)$가 curve라고 가정하자. [§Albanese variety와 irregular surface, ⁋정리 7](/ko/math/algebraic_surfaces/albanese_varieties#thm7){: data-lid="h5tud" }에 의하여 $B=\alpha(X)$는 genus $2$인 smooth curve이고 $\alpha:X\rightarrow B$의 fiber는 모두 connected이므로, 이는 fibration이다. ([§곡선 위의 fibration, ⁋명제 4](/ko/math/algebraic_surfaces/fibrations#prop4){: data-lid="33bru" }) $g$를 그 genus라 하면 $2g-2=K_X\cdot F\geq0$이고, [§곡선 위의 fibration, ⁋따름정리 17](/ko/math/algebraic_surfaces/fibrations#cor17){: data-lid="us9sr" }에 의하여

$$0=e(X)\geq4(g(B)-1)(g-1)=4(g-1)$$

이므로 $g=1$이다. 그럼 [§곡선 위의 fibration, ⁋명제 14](/ko/math/algebraic_surfaces/fibrations#prop14){: data-lid="w0qc6" }에 의하여 $\alpha_\ast\omega_{X/B}$는 degree가 $\rchi(\mathcal{O}_X)=0$인 line bundle이고, $\mathcal{M}=\alpha_\ast\omega_X\cong\alpha_\ast\omega_{X/B}\otimes\omega_B$의 degree는 $2$이다. Section들의 곱이 정의하는 map $\mathcal{M}^{\otimes2}\rightarrow\alpha_\ast(\omega_X^{\otimes2})$는 $0$이 아니고 $\mathcal{M}^{\otimes2}$은 line bundle이므로 단사이다. 따라서

$$P_2(X)\geq h^0(B,\mathcal{M}^{\otimes2})\geq4+1-2=3$$

이고, 이는 $P_2(X)\leq1$에 모순이다. 

**$K_X$를 대표하는 divisor.** $\zeta_1,\zeta_2$를 $H^0(A,\Omega_A^1)$의 basis라 하자. $\alpha$가 전사이므로 $\eta=\alpha^\ast(\zeta_1\wedge\zeta_2)$는 $0$이 아닌 holomorphic 2-form이다. 그 divisor를

$$D=\sum_in_iC_i\sim K_X,\qquad n_i\geq1$$

이라 하자. $D$의 support는 $\alpha$의 미분이 isomorphism이 아닌 점들의 집합이다. $D=0$임을 보이면 된다. $K_X$가 nef이고 $\sum_in_i(K_X\cdot C_i)=K_X^2=0$이므로 모든 $i$에 대하여 $D\cdot C_i=K_X\cdot C_i=0$이고, 따라서

$$n_iC_i^2=-\sum_{j\neq i}n_j(C_j\cdot C_i)\leq0,\qquad2p_a(C_i)-2=C_i^2\tag{3}$$

이다. $C_i$들을 $\alpha(C_i)$가 점인 것과 curve인 것으로 나누자. $\alpha(C_i)$가 curve이면 [§Albanese variety와 irregular surface, ⁋명제 4](/ko/math/algebraic_surfaces/albanese_varieties#prop4){: data-lid="2qdnu" }에 의하여 $C_i$의 normalization의 genus는 $1$ 이상이다. 그럼 $p_a(C_i)\geq1$이므로 식 (3)에 의하여 $C_i^2=0$, $p_a(C_i)=1$이고, $C_i$는 genus $1$인 smooth curve이다. ([§Blowup과 교차수, ⁋명제 1](/ko/math/algebraic_surfaces/blowups_and_intersection_numbers#prop1){: data-lid="wxeko" }) 또 식 (3)의 첫째 식에서 $C_i$는 $D$의 다른 component와 만나지 않는다. 

$\alpha(C_i)$가 점인 component들의 부분을 $D'=\sum n_iC_i$라 하자. $D-D'$의 component들은 $D'$과 만나지 않으므로 $D'^2=D\cdot D'=K_X\cdot D'=0$이다. $H$를 $A$ 위의 ample divisor라 하면 $(\alpha^\ast H)^2>0$이고 $\alpha^\ast H\cdot D'=0$이므로, [\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="4xvo1" }에 의하여 $D'\equiv0$이고, 따라서 $D'=0$이다. 

**$D=0$이다.** $D\neq0$이라 가정하자. 위의 논의에 의하여 $D$는 $C^2=0$이고 $\alpha(C)$가 curve인 genus $1$의 smooth curve $C$를 component로 갖는다. $C$의 한 점을 원점으로 하여 이를 타원곡선으로 보면, $\alpha\vert_C$는 homomorphism과 translation의 합성이므로 ([§Albanese variety와 irregular surface, ⁋정리 2](/ko/math/algebraic_surfaces/albanese_varieties#thm2){: data-lid="cjwn4" }) $\alpha(C)$는 $1$차원 abelian subvariety $A_0\subset A$의 translate이다. 합성

$$\psi:X\xrightarrow{\alpha}A\rightarrow A/A_0$$

은 타원곡선 $A/A_0$으로의 전사 morphism이고 $C$를 한 점으로 보낸다. [§곡선 위의 fibration, ⁋명제 2](/ko/math/algebraic_surfaces/fibrations#prop2){: data-lid="yxdcg" }에 의하여 $\psi$는 어떤 fibration $\varphi:X\rightarrow B$와 finite morphism의 합성이고, $C$는 $\varphi$의 한 fiber $F_p$에 포함된다. $C^2=0$이므로 [§곡선 위의 fibration, ⁋정리 6](/ko/math/algebraic_surfaces/fibrations#thm6){: data-lid="0mtrg" }에 의하여 $F_p=mC$인 정수 $m\geq1$이 존재한다. $D\geq C$이므로 모든 $k\geq1$에 대하여 $kmD\geq kF_p=\varphi^\ast(kp)$이고

$$P_{km}(X)=h^0(X,kmD)\geq h^0(B,kp)\geq k+1-g(B)$$

이다. $k$가 크면 우변은 $1$보다 크므로 모순이다. 

**결론.** $D=0$이므로 $\alpha$의 미분은 모든 점에서 isomorphism이고, $X$가 compact이므로 $\alpha:X\rightarrow A$는 유한한 connected covering space이다. [§Albanese variety와 irregular surface, ⁋정리 2](/ko/math/algebraic_surfaces/albanese_varieties#thm2){: data-lid="nw2ww" }에 의하여 $H_1(X,\mathbb{Z})\rightarrow H_1(A,\mathbb{Z})=\pi_1(A)$는 전사이므로 $\alpha_\ast:\pi_1(X)\rightarrow\pi_1(A)$도 전사이다. 따라서 이 covering의 degree는 $1$이고 $\alpha$는 isomorphism이다. 
:::

## Bielliptic surface

남은 것은 $p_g(X)=0$, $q(X)=1$인 경우이다. 이 경우의 surface는 두 타원곡선의 곱의 quotient이다. 

::: 정의 9
$A_1$과 $A_2$를 타원곡선이라 하고, finite group $G$가 $A_1$에는 translation으로, $A_2$에는 $A_2/G\cong\mathbb{P}^1$이도록 작용하며 두 작용이 모두 faithful하다고 하자. $G$가 $\gamma(x_1,x_2)=(\gamma x_1,\gamma x_2)$로 작용할 때 $X\cong(A_1\times A_2)/G$인 surface $X$를 *bielliptic surface*라 부른다. 
:::

$G$의 identity가 아닌 원소는 $A_1$에서 fixed point를 갖지 않으므로 $A_1\times A_2\rightarrow X$는 étale이고 $X$는 실제로 surface이다. $G$는 $A_1$의 translation들의 group의 subgroup이므로 abelian이다. 두 projection은 각각 morphism $X\rightarrow A_1/G$와 $X\rightarrow A_2/G\cong\mathbb{P}^1$을 유도하고, 그 일반적인 fiber는 각각 $A_2$, $A_1$과 isomorphic하다. 이름은 이 두 elliptic fibration에서 온 것이며, 같은 surface를 hyperelliptic surface라 부르기도 한다. 

::: 명제 10
$X=(A_1\times A_2)/G$를 bielliptic surface라 하자. 그럼 $X$는 $\kappa(X)=0$인 minimal surface이고, $p_g(X)=0$, $q(X)=1$, $\rchi(\mathcal{O}_X)=e(X)=0$이다. 또 $K_X$의 $\Pic(X)$에서의 order는 $2,3,4,6$ 중 하나이다. 
:::
::: 증명
$z_1,z_2$를 $A_1,A_2$의 universal cover의 좌표라 하자. $\gamma\in G$는 $\dd{z_1}$을 보존하고, homomorphism $\chi:G\rightarrow\mathbb{C}^\times$에 대하여 $\gamma^\ast\dd{z_2}=\chi(\gamma)\dd{z_2}$이다. $\chi$가 trivial이면 $\dd{z_2}$는 $A_2$의 translation으로 작용하는 $G$에 의한 quotient $A_2/G$ 위의 holomorphic 1-form을 정의하는데, 이는 $A_2/G\cong\mathbb{P}^1$에 모순이다. 따라서 $\chi\neq1$이다. $X$ 위의 holomorphic form은 $A_1\times A_2$ 위의 $G$-invariant holomorphic form과 같으므로

$$H^0(X,\Omega_X^1)=\mathbb{C}\dd{z_1},\qquad H^0(X,nK_X)=\begin{cases}\mathbb{C}(\dd{z_1}\wedge\dd{z_2})^{\otimes n}&\chi^n=1\\0&\chi^n\neq1\end{cases}$$

이고, $q(X)=1$, $p_g(X)=0$이다. $\chi^n=1$이면 $(\dd{z_1}\wedge\dd{z_2})^{\otimes n}$은 어디에서도 $0$이 되지 않으므로 $nK_X\sim0$이다. 즉 $K_X$의 order는 $\chi$의 order $d$이다. 특히 $K_X\equiv0$이므로 $K_X$는 nef이고, [§Minimal surface, ⁋명제 5](/ko/math/algebraic_surfaces/minimal_surfaces#prop5){: data-lid="a03sv" }에 의하여 $X$는 minimal이다. $P_n(X)$는 $0$ 아니면 $1$이고 $P_d(X)=1$이므로 $\kappa(X)=0$이다. $e(X)=e(A_1\times A_2)/\lvert G\rvert=0$이고 $\rchi(\mathcal{O}_X)=1-1+0=0$이다. 

$\chi(G)$는 $\mathbb{C}^\times$의 finite subgroup이므로 cyclic이고, 그 order는 $d$이다. $\chi(\gamma)=\zeta$를 그 generator라 하고 $A_2=\mathbb{C}/\Lambda$라 하자. $\gamma$는 $z_2\mapsto\zeta z_2+c$의 꼴이므로 $\zeta\Lambda=\Lambda$이고, $\zeta$는 $\Lambda\cong\mathbb{Z}^2$의 automorphism의 characteristic polynomial의 root이다. 따라서 primitive $d$th root of unity $\zeta$의 $\mathbb{Q}$ 위에서의 degree $\phi(d)$는 $2$ 이하이고, $d$는 $1,2,3,4,6$ 중 하나이다. ($\phi$는 Euler의 totient function이다.) $\chi\neq1$이므로 $d\neq1$이다. 
:::

이제 역을 증명하자. $X$ 위에서 직접 $A_1$과 $A_2$를 찾는 대신, $K_X$를 trivial하게 하는 étale cover로 올라가면 [명제 8](#prop8){: data-lid="t39n0" }에 의하여 abelian surface를 얻는다. 그 위의 finite order automorphism을 분해하면 된다. 

::: 명제 11
$X$를 $\kappa(X)=0$이고 $p_g(X)=0$, $q(X)=1$인 minimal surface라 하자. 그럼 $X$는 bielliptic surface이다. 
:::
::: 증명
**$K_X$는 torsion이다.** $K_X$는 nef이므로 [§Kodaira dimension과 Enriques의 정리, ⁋명제 7](/ko/math/algebraic_surfaces/enriques_theorem#prop7){: data-lid="3vycs" }을 $X$에 적용할 수 있다. $\alpha:X\rightarrow B$를 Albanese fibration, $g\geq1$을 그 smooth fiber의 genus라 하자. $g\geq2$이면 [§Kodaira dimension과 Enriques의 정리, ⁋명제 10](/ko/math/algebraic_surfaces/enriques_theorem#prop10){: data-lid="c0cuo" } 뒤에서 본 것과 같이 $\kappa(X)=1$이므로 $g=1$이다. 그럼 [§Kodaira dimension과 Enriques의 정리, ⁋명제 8](/ko/math/algebraic_surfaces/enriques_theorem#prop8){: data-lid="tc3sk" }에 의하여 $\alpha$는 multiple fiber를 갖지 않고, $4M\sim0$이거나 $6M\sim0$인 $B$ 위의 divisor $M$에 대하여 $K_X\sim\alpha^\ast M$이다. 따라서 $K_X$의 order $d$는 유한하고, $p_g(X)=0$이므로 $d\geq2$이다. 

**Abelian surface로의 lift.** [보조정리 4](#lem4){: data-lid="tiiwo" }를 $X$에 적용하여 얻는 surface를 $A$, 그 automorphism을 $\sigma$라 하자. $\rchi(\mathcal{O}_X)=0$이므로 $p_g(A)=1$, $q(A)=2$이고, [명제 8](#prop8){: data-lid="esj06" }에 의하여 $A$는 abelian surface이다. $A=U/\Lambda$라 하자. [§Albanese variety와 irregular surface, ⁋정리 2](/ko/math/algebraic_surfaces/albanese_varieties#thm2){: data-lid="y6d7s" }에 의하여 homomorphism $T:A\rightarrow A$와 $t\in A$가 존재하여 $\sigma(x)=T(x)+t$이다. $T$의 미분을 $\dd{T}:U\rightarrow U$로 적자. $\sigma^\ast$는 $H^0(A,\Omega_A^1)=U^\ast$에 $\dd{T}$의 transpose로 작용하고, $\sigma^d=\id$이므로 $\dd{T}$는 diagonalizable이다. 

$X$ 위의 holomorphic 1-form은 $A$ 위의 $\sigma$-invariant 1-form과 같고 $q(X)=1$이므로, $\dd{T}$의 eigenvalue는 $1$과 어떤 $\lambda\neq1$이다. $\sigma^\ast$는 $H^0(A,K_A)$에 $\det(\dd{T})=\lambda$를 곱하는 것으로 작용하므로, [보조정리 4](#lem4){: data-lid="reb2v" }에 의하여 $\lambda$는 primitive $d$th root of unity이다. 

**$A$의 분해.** $A_1$을 $\ker(T-\id)$의 identity를 포함하는 connected component, $A_2$를 $T-\id$의 image라 하자. 이들은 $A$의 abelian subvariety이고, $0$에서의 tangent space는 각각 $\dd{T}$의 eigenvalue $1$과 $\lambda$에 대한 eigenspace이다. 따라서 $A_1$과 $A_2$는 타원곡선이고, 덧셈이 정의하는 homomorphism

$$u:A_1\times A_2\rightarrow A;\qquad(x_1,x_2)\mapsto x_1+x_2$$

의 미분은 isomorphism이다. 그러므로 $u$는 전사이고 étale이며 그 kernel $N$은 유한하다. $T$는 $A_1$에서 identity이고, $A_2$를 보존하면서 그 tangent space에 $\lambda$를 곱한다. $T\vert_{A_2}$를 $x_2\mapsto\lambda x_2$로 적자. $t=u(t_1,t_2)$인 $t_1\in A_1$, $t_2\in A_2$를 택하고

$$\widetilde{\sigma}:A_1\times A_2\rightarrow A_1\times A_2;\qquad(x_1,x_2)\mapsto(x_1+t_1,\lambda x_2+t_2)$$

라 하면 $u\circ\widetilde{\sigma}=\sigma\circ u$이다. $\widetilde{G}$를 $N$의 translation들과 $\widetilde{\sigma}$가 생성하는 group이라 하자. $\widetilde{G}$의 각 원소는 $\langle\sigma\rangle$의 한 원소를 lift한 것이고, 그 가운데 identity를 lift한 것은 $u\circ\gamma=u$인 automorphism $\gamma$이므로 $N$의 translation이다. 따라서 $\widetilde{G}$는 order가 $d\lvert N\rvert$인 finite group이고

$$(A_1\times A_2)/\widetilde{G}\cong A/\langle\sigma\rangle=X$$

이다. $\widetilde{G}$의 원소 $\gamma$가 fixed point를 가지면 $\gamma$가 lift하는 $\langle\sigma\rangle$의 원소도 그러하므로 이는 identity이다. 그럼 $\gamma$는 fixed point를 갖는 translation이고 $\gamma=\id$이다. 즉 $\widetilde{G}$의 작용은 fixed point를 갖지 않는다. 이상을 diagram으로 나타내면 다음과 같다. 

{% diagram Math/Algebraic_Surfaces/Kodaira_Dimension_Zero-1.svg width="15.67em" alt="Bielliptic surface X를 abelian surface A와 두 타원곡선의 곱의 quotient로 나타내는 commutative diagram" %}

**Faithful한 작용으로의 축소.** $\widetilde{G}$의 모든 원소는

$$(x_1,x_2)\mapsto(x_1+s_1,\lambda^kx_2+s_2)\tag{4}$$

의 꼴이므로 $\widetilde{G}$는 $A_1$과 $A_2$에 각각 작용하고, $A_1$에는 translation으로 작용한다. $N_1$과 $N_2$를 각각 $A_1$과 $A_2$에 trivial하게 작용하는 원소들로 이루어진 normal subgroup이라 하자. $N_1$의 원소는 식 (4)에서 $s_1=0$인 것이다. $\lambda^k\neq1$이면 $x_2\mapsto(1-\lambda^k)x_2$는 $A_2$에서 전사이므로 $x_2=\lambda^kx_2+s_2$의 해가 있고 이 원소는 fixed point를 갖는다. 따라서 $\lambda^k=1$이고, $N_1$은 $A_2$에 translation으로 작용한다. $N_2$는 $A_1$에 translation으로 작용한다. 그러므로 $A_1'=A_1/N_2$와 $A_2'=A_2/N_1$은 타원곡선이고, $G=\widetilde{G}/N_1N_2$에 대하여

$$X\cong(A_1'\times A_2')/G$$

이다. $G$는 $A_1'$에 translation으로 작용한다. $\gamma\in\widetilde{G}$가 $A_1'$에 trivial하게 작용하면 $A_1$ 위에서 $\gamma$는 $N_2$의 어떤 원소 $\gamma_2$와 같은 translation이고, $\gamma_2^{-1}\gamma\in N_1$이므로 $\gamma\in N_1N_2$이다. $\gamma$가 $A_2'$에 trivial하게 작용하면 $x_2\in A_2$마다 $\gamma x_2=\gamma_1x_2$인 $\gamma_1\in N_1$이 존재한다. $\gamma x_2-x_2$는 $x_2$에 연속적으로 의존하고 유한개의 값만을 가지므로 $\gamma_1$을 $x_2$에 의존하지 않게 택할 수 있고, $\gamma_1^{-1}\gamma\in N_2$이다. 따라서 $G$는 $A_1'$과 $A_2'$에 모두 faithful하게 작용한다. 

마지막으로 $\widetilde{\sigma}$는 $A_2'$ 위의 $0$이 아닌 holomorphic 1-form에 $\lambda\neq1$을 곱하므로 $G$-invariant인 holomorphic 1-form은 $0$뿐이다. $A_2'/G$ 위의 holomorphic 1-form을 $A_2'$으로 당기면 $G$-invariant이므로 $A_2'/G$의 genus는 $0$이고, $A_2'/G\cong\mathbb{P}^1$이다. 
:::

증명에서 $4M\sim0$이거나 $6M\sim0$이라는 것은 $K_X$의 order가 유한하다는 것에만 쓰였다. $K_X$의 order가 $2,3,4,6$ 중 하나라는 것은 [명제 10](#prop10){: data-lid="a45qj" }에서 $A_2$의 automorphism으로부터 다시 나온다. 

## 분류

지금까지의 결과를 모으면 다음을 얻는다. 

::: 정리 12
Surface $X$에 대하여 다음은 모두 동치이다. 

1. $X$는 $\kappa(X)=0$인 minimal surface이다. 
2. $X$는 K3 surface이거나 Enriques surface, abelian surface, bielliptic surface 중 하나이다. 
3. $12K_X\sim0$이다. 
4. $K_X\equiv0$이다. 

또 2의 네 유형은 $(p_g(X),q(X))$에 의하여 구별되고, 그 불변량은 다음과 같다. 

| 유형 | $p_g$ | $q$ | $\rchi(\mathcal{O}_X)$ | $e$ | $b_1$ | $b_2$ | $K_X$의 order | $\pi_1(X)$ |
|---|---|---|---|---|---|---|---|---|
| K3 surface | $1$ | $0$ | $2$ | $24$ | $0$ | $22$ | $1$ | trivial |
| Enriques surface | $0$ | $0$ | $1$ | $12$ | $0$ | $10$ | $2$ | $\mathbb{Z}/2$ |
| Abelian surface | $1$ | $2$ | $0$ | $0$ | $4$ | $6$ | $1$ | $\mathbb{Z}^4$ |
| Bielliptic surface | $0$ | $1$ | $0$ | $0$ | $2$ | $2$ | $2,3,4,6$ | $\mathbb{Z}^4$을 finite index로 포함 |

:::
::: 증명
1을 가정하자. [명제 1](#prop1){: data-lid="75lya" }과 [명제 7](#prop7){: data-lid="bx8n1" }에 의하여 $(p_g(X),q(X))$는 $(1,0),(0,0),(1,2),(0,1)$ 중 하나이다. $(1,0)$이면 [명제 2](#prop2){: data-lid="8gpna" }와 [정리 3](#thm3){: data-lid="itx5k" }에 의하여 $X$는 K3 surface이고, $(0,0)$이면 [명제 2](#prop2){: data-lid="lpb64" }에 의하여 Enriques surface이다. $(1,2)$이면 [명제 8](#prop8){: data-lid="gw5ht" }에 의하여 abelian surface, $(0,1)$이면 [명제 11](#prop11){: data-lid="1wp4d" }에 의하여 bielliptic surface이다. 이것이 2이다. 

네 유형에서 $K_X$의 order는 각각 $1$, $2$, $1$, 그리고 [명제 10](#prop10){: data-lid="w2a66" }에 의하여 $2,3,4,6$ 중 하나이고, 이들은 모두 $12$를 나누므로 2에서 3을 얻는다. $12K_X\sim0$이면 $K_X\equiv0$이다. $K_X\equiv0$이라 하자. $K_X$는 nef이므로 $X$는 minimal이고, [§Kodaira dimension과 Enriques의 정리, ⁋정리 11](/ko/math/algebraic_surfaces/enriques_theorem#thm11){: data-lid="jyruq" }에 의하여 $\kappa(X)\geq0$이다. 모든 $n$에 대하여 $nK_X\equiv0$이므로 $P_n(X)\leq1$이고, $\kappa(X)=0$이다. 

표의 수들은 [명제 1](#prop1){: data-lid="n8xim" }에서 나온다. K3 surface는 정의에 의하여 simply connected이고, abelian surface는 $2$차원 복소토러스이므로 $\pi_1(X)\cong\mathbb{Z}^4$이다. Enriques surface의 $\pi_1$은 [명제 6](#prop6){: data-lid="ps5vi" }에서 나온다. $X=(A_1\times A_2)/G$가 bielliptic surface이면 $\pi_1(A_1\times A_2)\cong\mathbb{Z}^4$은 $\pi_1(X)$의 index $\lvert G\rvert$인 subgroup이다. 
:::

$p_g$와 $q$는 birational 불변량이므로, minimal이 아닌 surface $X$에 대해서도 $\kappa(X)=0$이면 그 minimal model의 유형은 $(p_g(X),q(X))$로 결정된다. 또 $K_X$의 order로 $4$와 $6$이 모두 나타나므로 셋째 조건의 $12$는 더 작은 수로 바꿀 수 없다. 

[보조정리 4](#lem4){: data-lid="ig74g" }에 의하여 네 유형은 $K_X\sim0$인 두 유형으로부터 모두 얻어진다. 

::: 따름정리 13
Surface $X$가 $\kappa(X)=0$인 minimal surface인 것은, K3 surface이거나 abelian surface인 $Y$와 $Y$에 fixed point 없이 작용하는 finite group $G$가 존재하여 $X\cong Y/G$인 것과 동치이다. $Y$가 K3 surface이면 $\lvert G\rvert\leq2$이다. 
:::
::: 증명
$X$가 $\kappa(X)=0$인 minimal surface이면 [정리 12](#thm12){: data-lid="w9440" }에 의하여 $K_X$의 order는 유한하다. [보조정리 4](#lem4){: data-lid="sxien" }의 $Y$는 $\kappa(Y)=0$이고 $p_g(Y)=1$인 minimal surface이므로 다시 [정리 12](#thm12){: data-lid="nae1u" }에 의하여 K3 surface이거나 abelian surface이다. 거꾸로 $X=Y/G$이고 $\theta:Y\rightarrow X$를 quotient map이라 하자. $\theta$는 étale이므로 $\theta^\ast K_X\sim K_Y\sim0$이고, $X$ 위의 임의의 curve $C$에 대하여 $\lvert G\rvert(K_X\cdot C)=K_Y\cdot\theta^\ast C=0$이다. 따라서 $K_X\equiv0$이고 [정리 12](#thm12){: data-lid="yb80r" }를 적용할 수 있다. $Y$가 K3 surface이면 $K_X^2=0$이고 $e(X)=24/\lvert G\rvert$이므로 $\rchi(\mathcal{O}_X)=2/\lvert G\rvert$이고, 이것이 정수이므로 $\lvert G\rvert\leq2$이다. 
:::

K3 surface의 예로는 $\mathbb{P}^3$의 smooth quartic surface가 있고 ([\[대수다양체\] §K3 Surfaces, ⁋예시 2](/ko/math/algebraic_varieties/k3_surfaces#ex2){: data-lid="2xt4h" }), abelian surface의 예로는 두 타원곡선의 곱과 genus $2$인 curve의 Jacobian이 있다. 나머지 두 유형의 예는 이러한 surface의 quotient로 만들 수 있다. 

::: 예시 14
$\mathbb{P}^5$의 homogeneous coordinate를 $\z_0,\ldots,\z_5$라 하고, 세 식

$$\sum_{j=0}^5\z_j^2=\sum_{j=0}^5j\z_j^2=\sum_{j=0}^5j^2\z_j^2=0$$

이 정의하는 세 quadric의 교집합을 $Y$라 하자. 계수들의 행렬 $(j^i)_{0\leq i\leq2,0\leq j\leq5}$에서 임의의 세 열이 이루는 determinant는 Vandermonde determinant이므로 $0$이 아니다. $Y$의 점에서 $0$이 아닌 좌표가 셋 이하이면 그 제곱들이 만족하는 세 일차방정식으로부터 그 좌표들도 $0$이 된다. 따라서 $Y$의 모든 점은 $0$이 아닌 좌표를 넷 이상 갖고, 그 점에서 Jacobian matrix $(2j^iz_j)$의 rank는 $3$이므로 $Y$는 smooth surface이다. Adjunction formula에 의하여 $K_Y$는 $\mathcal{O}(-6+2+2+2)=\mathcal{O}$의 restriction이고, $Y$는 projective space의 $2$차원 complete intersection이므로 connected이고 $q(Y)=0$이다. 따라서 [정리 3](#thm3){: data-lid="6vi08" }에 의하여 $Y$는 K3 surface이다. 

Involution

$$\iota(z_0,z_1,z_2,z_3,z_4,z_5)=(z_0,z_1,z_2,-z_3,-z_4,-z_5)$$

은 $Y$를 보존한다. $\mathbb{P}^5$에서 $\iota$의 fixed point는 $z_3=z_4=z_5=0$이거나 $z_0=z_1=z_2=0$인 점이고, 이러한 점에서 $0$이 아닌 좌표는 셋 이하이다. 따라서 $\iota$는 $Y$에서 fixed point를 갖지 않고, [명제 6](#prop6){: data-lid="bsjrn" }에 의하여 $X=Y/\iota$는 Enriques surface이다. 

$e(Y)=24$는 직접 확인할 수도 있다. $(z_j)\mapsto(z_j^2)$은 $Y$에서 plane $\Pi\cong\mathbb{P}^2$으로의 morphism이고, 이는 좌표들의 부호를 바꾸는 order $32$인 group에 의한 quotient이다. $\Pi$에서 $z_j^2=0$이 정의하는 여섯 직선은, $Y$의 점이 $0$인 좌표를 많아야 둘 가지므로, 어느 셋도 한 점을 지나지 않고 따라서 $15$개의 점에서 둘씩 만난다. Fiber의 점의 개수는 이 직선들의 바깥에서 $32$, 한 직선 위에만 있는 점에서 $16$, 두 직선의 교점에서 $8$이다. 직선들의 합집합의 Euler number는 $6\cdot2-15=-3$이므로

$$e(Y)=32\cdot(3+3)+16\cdot6(2-5)+8\cdot15=192-288+120=24$$

이고, $e(X)=12$이다. 
:::

::: 예시 15
$\zeta$를 primitive $d$th root of unity라 하고 $d\in\{2,3,4,6\}$이라 하자. $d=2$이면 $A_2$를 임의의 타원곡선, $d=4$이면 $\mathbb{C}/\mathbb{Z}[i]$, $d=3$이나 $6$이면 $\mathbb{C}/\mathbb{Z}[e^{2\pi i/3}]$이라 하고, 타원곡선 $A_1$의 order $d$인 점 $a$를 택하자. $(x_1,x_2)\mapsto(x_1+a,\zeta x_2)$가 생성하는 group $\mathbb{Z}/d$에 의한 $A_1\times A_2$의 quotient는 bielliptic surface이고, [명제 10](#prop10){: data-lid="scxk0" }의 증명에 의하여 $K_X$의 order는 $d$이다. 따라서 네 값이 모두 나타난다. 

그러나 $K_X$의 order는 일반적으로 $\lvert G\rvert$와 다르다. $A_1$과 $A_2$를 임의의 타원곡선, $a,b$를 $A_1$의 $2$-torsion subgroup의 generator들이라 하고, $c\in A_2$를 order $2$인 점이라 하자. 두 automorphism

$$(x_1,x_2)\mapsto(x_1+a,-x_2),\qquad(x_1,x_2)\mapsto(x_1+b,x_2+c)$$

는 $-(x_2+c)=-x_2+c$이므로 서로 commute하고, $G\cong\mathbb{Z}/2\times\mathbb{Z}/2$를 생성한다. $G$는 $A_1$에 translation으로, $A_2$에 faithful하게 작용하고, $A_2/G$는 $A_2/\{\pm1\}\cong\mathbb{P}^1$의 quotient이므로 $\mathbb{P}^1$이다. 따라서 $X=(A_1\times A_2)/G$는 bielliptic surface이다. $\chi$는 첫째 automorphism에서 $-1$, 둘째 automorphism에서 $1$이므로 $\lvert G\rvert=4$이지만 $K_X$의 order는 $2$이다. [보조정리 4](#lem4){: data-lid="irfc0" }의 étale double cover는 $A_1\times A_2$를 $(b,c)$만큼의 translation으로 나눈 abelian surface이다. 
:::

---

**참고문헌**

**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Ati]** M. F. Atiyah, *Elliptic operators, discrete groups and von Neumann algebras*, Astérisque 32–33 (1976), 43–72.
