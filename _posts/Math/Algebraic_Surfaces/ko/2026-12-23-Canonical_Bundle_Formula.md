---
title: "Canonical bundle 공식과 Kodaira dimension 1"
description: "Relatively minimal elliptic fibration의 canonical bundle을 base의 divisor와 multiple fiber로 나타내는 공식을 증명하고, 이로부터 Kodaira dimension과 plurigenus를 계산한다. Kodaira dimension 1인 minimal surface가 유일한 elliptic fibration을 갖는다는 것을 보인다."
excerpt: "Elliptic fibration의 canonical bundle과 plurigenus"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/canonical_bundle_formula
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 19

published: false
---

$\varphi:X\rightarrow B$가 relatively minimal elliptic fibration이면 $K_X$의 적당한 배수는 $B$ 위의 divisor의 pullback이다. ([§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="1e0nd" }) 이 글에서는 배수를 취하지 않고 $K_X$ 자체를 나타내는 공식을 증명한다. $K_X$는 $B$ 위의 divisor의 pullback에 multiple fiber들의 기여를 더한 것이고, 그 divisor의 degree는 $B$의 genus와 $\rchi(\mathcal{O}_X)$만으로 결정된다. 그 결과 $X$의 모든 plurigenus가 $B$ 위의 divisor의 $h^0$으로 계산되며, Kodaira dimension은 유리수 하나의 부호로 정해진다. 거꾸로 Kodaira dimension이 $1$인 minimal surface는 모두 이러한 fibration을 갖고, 그 fibration은 유일하다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이고, $B$는 smooth projective connected curve, $b=g(B)$이다. Elliptic fibration은 general fiber가 smooth인 genus $1$의 fibration이다. 

## Canonical bundle 공식

$\varphi:X\rightarrow B$를 relatively minimal elliptic fibration이라 하고, multiplicity가 $2$ 이상인 fiber들을 $F_{p_i}=m_iD_i$, $1\leq i\leq s$라 하자. 이러한 fiber는 유한개이고, $D_i$는 smooth curve이거나 어떤 $n\geq1$에 대한 type $\mathrm{I}_n$이다. ([§Elliptic fibration의 singular fiber, ⁋명제 3](/ko/math/algebraic_surfaces/singular_fibers#prop3){: data-lid="pbqmj" }) $\mathcal{L}=(R^1\varphi_\ast\mathcal{O}_X)^\vee$이라 하면 이는 $B$ 위의 line bundle이고

$$\varphi_\ast\omega_{X/B}\cong\mathcal{L},\qquad\deg\mathcal{L}=\rchi(\mathcal{O}_X)=\frac{1}{12}\sum_{p\in B}e(F_p)\geq0\tag{1}$$

이다. 앞의 두 식은 [§곡선 위의 fibration, ⁋명제 14](/ko/math/algebraic_surfaces/fibrations#prop14){: data-lid="pnlbn" }에서 $g=1$로 둔 것이고, 마지막 식은 [§Elliptic fibration의 singular fiber, §§Euler number와 component group](/ko/math/algebraic_surfaces/singular_fibers#euler-number와-component-group){: data-lid="wtgno" }의 식 (2)이다. $e(F_p)=0$인 것은 $F_p$가 smooth curve의 배수인 것과 같으므로, $\rchi(\mathcal{O}_X)=0$인 것은 모든 fiber가 smooth curve의 배수인 것과 동치이다. $\mathcal{L}$에 대응하는 $B$ 위의 divisor를 $L$이라 하자. 

::: 정리 1 (Kodaira)
위의 상황에서

$$K_X\sim\varphi^\ast(K_B+L)+\sum_{i=1}^s(m_i-1)D_i$$

이다. 특히 general fiber $F$에 대하여

$$K_X\equiv\delta F,\qquad\delta=2b-2+\rchi(\mathcal{O}_X)+\sum_{i=1}^s\Bigl(1-\frac{1}{m_i}\Bigr)$$

이다. 
:::
::: 증명
식 (1)의 isomorphism에 의하여 natural morphism $\varphi^\ast\varphi_\ast\omega_{X/B}\rightarrow\omega_{X/B}$는 $\varphi^\ast\mathcal{L}$에서 $\omega_{X/B}$로의 $0$이 아닌 morphism이다. 따라서 effective divisor $N$이 존재하여 $\omega_{X/B}\cong\varphi^\ast\mathcal{L}\otimes\mathcal{O}_X(N)$이다. 임의의 fiber의 component $C$에 대하여 [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="qgyi8" }에 의하여 $K_X\cdot C=0$이므로 $N\cdot C=0$이다. 특히 $N\cdot F=0$이고, fiber에 포함되지 않는 curve와 $F$의 intersection number는 양수이므로 $N$의 component는 모두 fiber에 포함된다. 이제 [§곡선 위의 fibration, ⁋따름정리 7](/ko/math/algebraic_surfaces/fibrations#cor7){: data-lid="fzlzt" }의 둘째 결과에 의하여 $N$ 가운데 $F_p=mD$에 놓인 부분은 $D$의 유리수배이다. $D$의 계수들의 최대공약수는 $1$이므로 이는 어떤 정수 $k\geq0$에 대하여 $kD$이다. 

$k<m$임을 보이자. Projection formula에 의하여 $\varphi_\ast\omega_{X/B}\cong\mathcal{L}\otimes\varphi_\ast\mathcal{O}_X(N)$이므로 $\varphi_\ast\mathcal{O}_X(N)$의 degree는 $0$이다. $k\geq m$이면 $N\geq F_p$이므로 이 line bundle은 $\mathcal{O}_B(p)$를 포함하고, degree가 $1$ 이상이 되어 모순이다. 특히 $m=1$이면 $k=0$이다. 

$m\geq2$라 하자. $D$로 제한하면 $\varphi^\ast$에서 온 line bundle과 $D$와 만나지 않는 divisor는 trivial이 되므로, $\mathcal{O}_X(K_X)\vert_D\cong\mathcal{O}_X(kD)\vert_D$이다. 한편 [§곡선 위의 fibration, ⁋명제 22](/ko/math/algebraic_surfaces/fibrations#prop22){: data-lid="um327" }에 의하여 이는 $\mathcal{O}_X((m-1)D)\vert_D$와 isomorphic하다. [§곡선 위의 fibration, ⁋정리 11](/ko/math/algebraic_surfaces/fibrations#thm11){: data-lid="jsdct" }에 의하여 $\mathcal{O}_X(D)\vert_D$의 order는 $m$이므로 $k\equiv m-1\pmod m$이고, $0\leq k<m$에서 $k=m-1$이다. 이것이 첫째 식이다. $D_i\equiv\frac{1}{m_i}F$이고 $\deg(K_B+L)=2b-2+\rchi(\mathcal{O}_X)$이므로 둘째 식을 얻는다. 
:::

이 증명에서 $\mathbb{C}$에 대한 가정은 $R^1\varphi_\ast\mathcal{O}_X$가 locally free라는 것과 $\mathcal{O}_X(D)\vert_D$의 order가 $m$이라는 것에만 쓰였으므로, 첫째 식은 표수 $0$인 임의의 algebraically closed field 위에서 성립한다. 표수가 $\ell>0$이면 두 가지가 모두 성립하지 않을 수 있다. $R^1\varphi_\ast\mathcal{O}_X\cong\mathcal{L}^{-1}\oplus\mathcal{T}$이고 $\mathcal{T}$의 length가 $\tau$라 하면, 다음의 식

$$K_X\equiv(2b-2+\rchi(\mathcal{O}_X)+\tau)F+\sum_{i=1}^sa_iD_i,\qquad0\leq a_i\leq m_i-1$$

이 성립하고, $p_i$가 $\mathcal{T}$의 support에 속하지 않으면 $a_i=m_i-1$이다. 이는 Bombieri와 Mumford의 결과이고 여기에서는 증명 없이 적는다. $\mathcal{T}$의 support 위의 fiber를 *wild fiber*라 부른다. 

## Plurigenus와 Kodaira dimension

[정리 1](#thm1){: data-lid="y0dxv" }의 공식에서 $D_i$들은 $B$ 위의 divisor의 pullback이 아니지만, 그 배수의 section은 $B$에서 계산된다. 

::: 명제 2
$\varphi:X\rightarrow B$를 위와 같은 relatively minimal elliptic fibration이라 하자. 임의의 $n\geq1$에 대하여

$$A_n=n(K_B+L)+\sum_{i=1}^s\Bigl\lfloor\frac{n(m_i-1)}{m_i}\Bigr\rfloor p_i$$

라 하면 $\varphi^\ast$는 $H^0(B,A_n)$에서 $H^0(X,nK_X)$로의 isomorphism을 유도한다. 특히 $P_n(X)=h^0(B,A_n)$이다. 
:::
::: 증명
[정리 1](#thm1){: data-lid="puf11" }에 의하여 $H^0(X,nK_X)$의 $0$이 아닌 원소는

$$\operatorname{div}(f)+n\varphi^\ast(K_B+L)+\sum_{i=1}^sn(m_i-1)D_i\geq0$$

인 $f\in\mathbb{C}(X)$와 같다. $f$는 유한개를 제외한 모든 fiber 위에서 pole을 갖지 않으므로 그 위에서 상수이고, $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$이므로 $f\in\mathbb{C}(B)$이다. $f$의 $p_i$에서의 order와 $n(K_B+L)$의 $p_i$에서의 계수의 합을 $k$라 하자. $D_i$의 각 component에서의 조건은 $m_ik+n(m_i-1)\geq0$, 곧 $k+\lfloor n(m_i-1)/m_i\rfloor\geq0$이고, 이는 $f$가 $A_n$의 section이기 위한 $p_i$에서의 조건이다. 다른 점에서의 조건은 양쪽에서 같다. 
:::

$n$이 모든 $m_i$의 배수이면 $\deg A_n=n\delta$이고, 일반적으로는

$$n\delta-s<\deg A_n\leq n\delta\tag{2}$$

이다. $s=0$이면 첫째 부등식은 등호로 바뀐다. 

::: 정리 3
$\varphi:X\rightarrow B$를 relatively minimal elliptic fibration이라 하고, $\delta$를 [정리 1](#thm1){: data-lid="eiwei" }의 유리수라 하자. 

1. $\delta<0$인 것은 $\kappa(X)=-\infty$인 것과 동치이다. 
2. $\delta=0$인 것은 $\kappa(X)=0$인 것과 동치이고, $K_X\equiv0$인 것과도 동치이다. 
3. $\delta>0$인 것은 $\kappa(X)=1$인 것과 동치이다. 
:::
::: 증명
세 경우에 각각 $\kappa(X)$가 $-\infty,0,1$임을 보이면 충분하다. $\delta<0$이면 식 (2)에 의하여 모든 $n\geq1$에 대하여 $\deg A_n<0$이고 $P_n(X)=0$이다. $\delta=0$이면 $K_X\equiv0$은 nef이므로 [§Kodaira dimension과 Enriques의 정리, ⁋정리 11](/ko/math/algebraic_surfaces/enriques_theorem#thm11){: data-lid="vb3bs" }에 의하여 $\kappa(X)\geq0$이다. $\deg A_n\leq0$이므로 모든 $n$에 대하여 $P_n(X)\leq1$이고, [§Kodaira dimension과 Enriques의 정리, ⁋명제 1](/ko/math/algebraic_surfaces/enriques_theorem#prop1){: data-lid="69qpn" }에 의하여 $\kappa(X)=0$이다. $\delta>0$이면 식 (2)와 Riemann–Roch 정리에 의하여

$$n\delta-s+1-b\leq P_n(X)\leq n\delta+1$$

이므로 $P_n(X)$는 bounded가 아니고 $n$의 일차식으로 bounded이다. 같은 명제에 의하여 $\kappa(X)=1$이다. 
:::

$\delta\geq0$이면 $K_X\equiv\delta F$가 nef이므로 $X$는 minimal이다. $\delta<0$이면 그렇지 않을 수 있다. 가령 $\mathbb{P}^2$ 위의 cubic의 pencil에서 얻는 surface는 relatively minimal elliptic fibration을 갖지만 minimal이 아니다. 

$\delta=0$인 경우는 모두 나열할 수 있다. $\rchi(\mathcal{O}_X)\geq0$이므로 $b\geq2$이면 언제나 $\delta>0$이다. $b=1$이면 $\delta\geq0$이고, 등호는 $\rchi(\mathcal{O}_X)=0$이고 multiple fiber가 없을 때, 곧 $\varphi$가 smooth일 때에만 성립한다. $b=0$이고 $\delta=0$이면 $\rchi(\mathcal{O}_X)+\sum_i(1-1/m_i)=2$이므로 다음 중 하나이다. 

- $\rchi(\mathcal{O}_X)=2$이고 multiple fiber가 없다. 
- $\rchi(\mathcal{O}_X)=1$이고 $(m_i)=(2,2)$이다. 
- $\rchi(\mathcal{O}_X)=0$이고 $(m_i)$는 $(2,2,2,2)$, $(3,3,3)$, $(2,4,4)$, $(2,3,6)$ 중 하나이다. 

[§Kodaira dimension 0인 곡면, ⁋정리 12](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm12){: data-lid="9nycv" }의 $\rchi(\mathcal{O}_X)$와 비교하면 첫째 경우의 $X$는 K3 surface이고 둘째 경우의 $X$는 Enriques surface이다. 셋째 경우에는 $\deg A_1=-2$이고 [명제 2](#prop2){: data-lid="ro2s9" }에 의하여 $p_g(X)=0$이므로, $X$는 abelian surface가 아니고 bielliptic surface이다. 

## Kodaira dimension 1인 surface

[정리 3](#thm3){: data-lid="h2pos" }의 역으로, $\kappa(X)=1$인 minimal surface는 언제나 elliptic fibration을 갖는다. 이 fibration은 $K_X$의 배수들의 linear system이 정하므로 $X$로부터 결정된다. 

::: 정리 4
$X$를 $\kappa(X)=1$인 minimal surface라 하자. 

1. $K_X$는 nef이고 $K_X^2=0$이다. 
2. Relatively minimal elliptic fibration $\varphi:X\rightarrow B$가 존재한다. 
3. $\varphi':X\rightarrow B'$이 genus $1$의 fibration이면 isomorphism $\psi:B'\rightarrow B$가 존재하여 $\varphi=\psi\circ\varphi'$이다. 
4. $n$이 $\varphi$의 multiple fiber들의 multiplicity의 공배수이고 $n\delta\geq2b+1$이면, $\varphi_{nK}$는 $X$ 전체에서 정의되고 $\varphi$와 $B$의 projective space로의 closed embedding의 합성이다. 
:::
::: 증명
1. 어떤 $n\geq1$에 대하여 $P_n(X)\geq1$이므로 [§Minimal surface, ⁋명제 5](/ko/math/algebraic_surfaces/minimal_surfaces#prop5){: data-lid="hz7qo" }에 의하여 $K_X$는 nef이고, 따라서 $K_X^2\geq0$이다. ([§Curve의 cone과 ample cone, ⁋명제 6](/ko/math/algebraic_surfaces/cone_of_curves#prop6){: data-lid="fveyd" }) $\kappa(X)\neq2$이므로 [§Kodaira dimension과 Enriques의 정리, ⁋명제 5](/ko/math/algebraic_surfaces/enriques_theorem#prop5){: data-lid="4tbuk" }에 의하여 $K_X^2=0$이다. 

2. $\kappa(X)=1$이므로 $P_n(X)\geq2$인 $n$이 존재한다. $nK_X$는 nef이고 $(nK_X)^2=0$이므로 [§곡선 위의 fibration, ⁋명제 8](/ko/math/algebraic_surfaces/fibrations#prop8){: data-lid="vnw4r" }에 의하여 $K_X\cdot F=0$인 fibration $\varphi:X\rightarrow B$가 존재한다. $F^2=0$이므로 $\varphi$의 genus는 $1$이다. $X$는 $(-1)$-curve를 갖지 않으므로 $\varphi$는 relatively minimal이다. 

3. $F'$을 $\varphi'$의 general fiber라 하면 $K_X\cdot F'=0$이다. $\kappa(X)=1$이므로 [정리 3](#thm3){: data-lid="wsexz" }에 의하여 $\delta>0$이고, [정리 1](#thm1){: data-lid="hbxs6" }에 의하여 $\delta F\cdot F'=K_X\cdot F'=0$이므로 $F\cdot F'=0$이다. $F'$은 irreducible이고 $\varphi\vert_{F'}$이 전사이면 $F\cdot F'>0$이므로, $\varphi$는 $F'$에서 상수이다. 따라서 $\varphi^\ast\mathbb{C}(B)$의 원소는 $\varphi'$의 general fiber에서 상수이고, $\varphi'_\ast\mathcal{O}_X=\mathcal{O}_{B'}$이므로 $\varphi^\ast\mathbb{C}(B)\subseteq\varphi'^\ast\mathbb{C}(B')$이다. $\varphi$와 $\varphi'$을 바꾸어 같은 논증을 적용하면 두 field가 같다는 것을 얻고, 이로부터 $\varphi=\psi\circ\varphi'$인 isomorphism $\psi:B'\rightarrow B$를 얻는다. 

4. $n$이 모든 $m_i$의 배수이므로 [정리 1](#thm1){: data-lid="xb709" }에 의하여 $nK_X\sim\varphi^\ast A_n$이고 $\deg A_n=n\delta\geq2b+1$이다. 따라서 $A_n$은 very ample이고, [명제 2](#prop2){: data-lid="gja9h" }에 의하여 $H^0(X,nK_X)=\varphi^\ast H^0(B,A_n)$이다. 
:::

셋째 결과에 의하여 $X$의 임의의 automorphism $\gamma$에 대하여 $\varphi\circ\gamma$는 $\varphi$와 $B$의 automorphism의 합성이다. 즉 $\Aut(X)$는 $\varphi$의 fiber들을 fiber로 보낸다. 셋째 결과의 증명에 쓰인 것은 $\delta\neq0$이라는 것이고, $\delta=0$이면 유일성은 성립하지 않는다. 가령 두 타원곡선의 곱은 두 projection을 모두 elliptic fibration으로 갖는다. 한편 $\kappa(X)=2$인 minimal surface는 [정리 3](#thm3){: data-lid="a5w5k" }에 의하여 elliptic fibration을 갖지 않는다. 

가장 간단한 예는 타원곡선 $A$와의 곱 $B\times A$이다. $\rchi(\mathcal{O}_X)=0$이고 multiple fiber가 없으므로 $\delta=2b-2$이고, $\kappa(X)$는 $b=0$, $b=1$, $b\geq2$일 때 각각 $-\infty,0,1$이다. $B=\mathbb{P}^1$이면 $\kappa(X)=1$이기 위해서는 $\rchi(\mathcal{O}_X)$나 multiple fiber의 기여가 필요하다. 먼저 multiple fiber만이 있는 경우를 보자. 

::: 예시 5
$C$를 smooth projective connected curve, $A$를 타원곡선이라 하고, finite group $G$가 $C$에는 faithful하게, $A$에는 faithful하게 translation으로 작용한다고 하자. $G$의 identity가 아닌 원소는 $A$에서 fixed point를 갖지 않으므로 $X=(C\times A)/G$는 surface이고 $C\times A\rightarrow X$는 étale이다. $\varphi:X\rightarrow C/G$는 첫째 projection이 유도하는 elliptic fibration이다. $x\in C$의 stabilizer $G_x$의 order가 $r$이면 $C\rightarrow C/G$는 $x$에서 ramification index가 $r$이므로, $x$의 image 위의 fiber는 $rD$이고 $D\cong A/G_x$는 smooth이다. 따라서 모든 fiber가 irreducible이고, $\varphi$는 relatively minimal이며 $\rchi(\mathcal{O}_X)=0$이다. $C\rightarrow C/G$의 branch point 위의 점의 stabilizer의 order를 $r_1,\ldots,r_s$라 하면 [\[리만 곡면\] §군의 작용과 몫, ⁋따름정리 4](/ko/math/riemann_surfaces/group_actions#cor4){: data-lid="w4n7d" }에 의하여

$$\delta=2g(C/G)-2+\sum_{i=1}^s\Bigl(1-\frac{1}{r_i}\Bigr)=\frac{2g(C)-2}{\lvert G\rvert}$$

이다. 즉 $\kappa(X)$는 $C$의 genus가 $0$, $1$, $2$ 이상인지에 따라 $-\infty,0,1$이고, 이는 étale cover $C\times A$의 Kodaira dimension과 같다. 

구체적으로 $d\geq2$에 대하여 $C$를 Fermat curve $\x_0^d+\x_1^d+\x_2^d=0$, $G$를 coordinate들에 $d$-th root of unity를 곱하는 automorphism들의 group이라 하자. $G\cong(\mathbb{Z}/d)^2$이고 이는 $A$의 $d$-torsion point들의 group과 isomorphic하므로 위와 같이 작용한다. $C/G\cong\mathbb{P}^1$이고 $C\rightarrow C/G$는 세 점에서 ramification index $d$로 branch한다. ([\[리만 곡면\] §군의 작용과 몫, ⁋예시 6](/ko/math/riemann_surfaces/group_actions#ex6){: data-lid="rgtu6" }) 따라서 $X$는 $\mathbb{P}^1$ 위에서 multiplicity가 $d$인 세 multiple fiber를 갖고

$$\delta=1-\frac{3}{d}$$

이다. $\lfloor n(d-1)/d\rfloor=n-\lceil n/d\rceil$이므로 $\deg A_n=n-3\lceil n/d\rceil$이고, [명제 2](#prop2){: data-lid="psp1c" }에 의하여

$$P_n(X)=\max\Bigl\{0,n+1-3\Bigl\lceil\frac{n}{d}\Bigr\rceil\Bigr\}$$

이다. $P_1(X)=0$이고 $\rchi(\mathcal{O}_X)=0$이므로 $q(X)=1$이다. $d=3$이면 $P_n(X)$는 $n$이 $3$의 배수일 때 $1$, 그렇지 않을 때 $0$이다. $d=4$이면 $P_1(X),\ldots,P_8(X)$는 차례로

$$0,0,1,2,0,1,2,3$$

이다. 이 값은 $C\times A$ 위의 $G$-invariant form을 직접 세어서도 얻을 수 있다. $H^0(C,nK_C)$는 $\x_0^i\x_1^j\x_2^k\omega^n$ ($i+j+k=n(d-3)$, $j<d$)들을 basis로 갖는다. 여기에서 $\omega$는 $G$가 $\x_0\x_1\x_2$와 같은 character로 작용하는 $\omega_C\otimes\mathcal{O}_C(3-d)$의 generator이다. 이 가운데 invariant인 것은 $i+n$, $j+n$, $k+n$이 모두 $d$의 배수인 것들이다. $d=4$, $n=3$이면 $\x_0\x_1\x_2\omega^3$ 하나뿐이다. 
:::

반대로 section을 가지면 multiple fiber가 없고, $\rchi(\mathcal{O}_X)$만이 $\delta$를 정한다. 

::: 예시 6
$B=\mathbb{P}^1$이라 하고 $d\geq1$에 대하여 $\mathcal{L}=\mathcal{O}(d)$라 하자. $a_4\in H^0(\mathbb{P}^1,\mathcal{O}(4d))$와 $a_6\in H^0(\mathbb{P}^1,\mathcal{O}(6d))$을 minimal Weierstrass model을 정의하도록 택하면, [§Elliptic fibration의 singular fiber, ⁋정리 9](/ko/math/algebraic_surfaces/singular_fibers#thm9){: data-lid="ipscz" }에 의하여 section을 갖는 relatively minimal elliptic fibration $\varphi:X\rightarrow\mathbb{P}^1$을 얻는다. $\rchi(\mathcal{O}_X)=d$이고 $K_X\sim(d-2)F$이므로 $\delta=d-2$이다. [명제 2](#prop2){: data-lid="zcoxd" }에 의하여 $P_n(X)=\max\{0,n(d-2)+1\}$이고, $p_g(X)=d-1$이므로 $q(X)=1+p_g(X)-\rchi(\mathcal{O}_X)=0$이다. 

- $d=1$이면 $\kappa(X)=-\infty$이다. $q(X)=P_2(X)=0$이므로 [§Castelnuovo의 rationality 판정법, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_rationality#thm3){: data-lid="ql4pp" }에 의하여 $X$는 rational이다. 
- $d=2$이면 $K_X\sim0$이고 $q(X)=0$이므로 $X$는 K3 surface이다. 
- $d\geq3$이면 $\kappa(X)=1$이다. 이 때 $e(X)=12d$이므로 $d$가 다른 surface들은 서로 homeomorphic하지 않다. 
:::

$B=\mathbb{P}^1$이고 $\rchi(\mathcal{O}_X)=1$이면 multiple fiber의 개수에 따라 $\kappa(X)$가 달라진다. Multiple fiber가 하나이면 $\delta=-1/m$이고 $K_X\sim-F+(m-1)D\sim-D$이다. $q(X)=p_g(X)=0$이고 $P_2(X)=0$이므로 $X$는 rational이다. 다음 예시는 임의의 $m\geq2$에 대하여 이러한 surface를 $\mathbb{P}^2$의 blowup으로 구성한다. 

::: 예시 7 (Halphen)
$D_0\subset\mathbb{P}^2$를 smooth cubic이라 하고 $m\geq2$라 하자. $D_0$ 위의 서로 다른 아홉 점 $x_1,\ldots,x_9$를 line bundle

$$\mathcal{N}=\mathcal{O}_{\mathbb{P}^2}(3)\vert_{D_0}\otimes\mathcal{O}_{D_0}(-x_1-\cdots-x_9)$$

의 order가 $m$이도록 택하자. Order가 $m$인 line bundle $\mathcal{N}$과 여덟 점 $x_1,\ldots,x_8$을 먼저 택하면 $x_9$는 이 식으로 결정되고, 여덟 점이 일반적이면 $x_9$는 이들과 다르므로 이러한 선택은 가능하다. $X$를 $\mathbb{P}^2$의 이 아홉 점에서의 blowup, $D$를 $D_0$의 proper transform이라 하면 $K_X\sim-D$이고 $\mathcal{O}_X(D)\vert_D\cong\mathcal{N}$이며 $D^2=0$이다. Exact sequence

$$0\rightarrow\mathcal{O}_X((k-1)D)\rightarrow\mathcal{O}_X(kD)\rightarrow\mathcal{N}^{\otimes k}\rightarrow0$$

에서 $1\leq k<m$이면 $\mathcal{N}^{\otimes k}$는 degree가 $0$이고 trivial이 아니므로 $h^0(\mathcal{N}^{\otimes k})=h^1(\mathcal{N}^{\otimes k})=0$이다. $h^0(\mathcal{O}_X)=1$, $h^1(\mathcal{O}_X)=0$에서 시작하면 $k<m$일 때 $h^0(kD)=1$, $h^1(kD)=0$이고, $\mathcal{N}^{\otimes m}\cong\mathcal{O}_D$이므로 $h^0(mD)=2$이다. 

$D$는 irreducible이고 $D^2=0$이므로 nef이고, [§곡선 위의 fibration, ⁋명제 8](/ko/math/algebraic_surfaces/fibrations#prop8){: data-lid="mo4oi" }을 $mD$에 적용하면 $D\cdot F=0$인 fibration $\varphi:X\rightarrow B$를 얻는다. $D$는 $\varphi$의 어떤 fiber에 포함되고 $D^2=0$이므로 그 fiber는 어떤 $c\geq1$에 대하여 $cD$이다. ([§곡선 위의 fibration, ⁋정리 6](/ko/math/algebraic_surfaces/fibrations#thm6){: data-lid="pyma2" }) [§곡선 위의 fibration, ⁋정리 11](/ko/math/algebraic_surfaces/fibrations#thm11){: data-lid="qbj9r" }에 의하여 $c$는 $\mathcal{O}_X(D)\vert_D\cong\mathcal{N}$의 order이므로 $c=m$이다. $K_X\cdot F=-D\cdot F=0$이므로 $\varphi$는 multiplicity가 $m$인 multiple fiber $mD$를 갖는 elliptic fibration이고, $K_X^2=0$이므로 relatively minimal이다. 이는 $\mathbb{P}^2$ 위에서 아홉 점 각각에서의 multiplicity가 $m$인 degree $3m$의 curve들의 pencil이다. 
:::

[§Castelnuovo의 rationality 판정법, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_rationality#thm3){: data-lid="5wuy8" }의 조건 $q(X)=P_2(X)=0$에서 $P_2$를 $p_g$로 바꿀 수 있는지는 multiple fiber가 둘인 경우에서 판정된다. $\rchi(\mathcal{O}_X)=1$이고 $(m_1,m_2)\neq(2,2)$이면 $\delta=1-1/m_1-1/m_2>0$이므로 $\kappa(X)=1$이지만, $\deg A_1=-1$이므로 $p_g(X)=q(X)=0$이다. 다음은 $m_1=m_2=3$인 예이다. 

::: 예시 8
$R$을 Hesse pencil $\x^3+\y^3+\z^3=3\lambda\x\y\z$의 아홉 base point를 blowup한 surface, $\varphi_R:R\rightarrow\mathbb{P}^1$을 $\lambda$가 정의하는 fibration이라 하자. Singular fiber는 $\lambda^3=1$과 $\lambda=\infty$ 위의 넷이고 모두 type $\mathrm{I}_3$이다. ([§곡선 위의 fibration, ⁋예시 18](/ko/math/algebraic_surfaces/fibrations#ex18){: data-lid="17g9a" }) $\omega=e^{2\pi i/3}$에 대하여 $\tau[\x:\y:\z]=[\x:\omega\y:\omega^2\z]$는 pencil의 모든 원소를 보존하므로 $R$의 $\mathbb{P}^1$ 위의 automorphism을 정의한다. $\tau$의 $\mathbb{P}^2$에서의 fixed point는 세 coordinate point뿐이고, 이들은 $\lambda=\infty$인 원소 위에만 있다. 따라서 $\tau$와 $\tau^2$은 $\lambda\neq\infty$인 fiber에서 fixed point를 갖지 않는다. 

$\lambda=0$과, $c\neq0,\infty$이고 $c^3\neq1$인 $\lambda=c$를 택하자. 이 두 fiber는 smooth이다. $u^3=\lambda/(\lambda-c)$가 정의하는 degree $3$의 cyclic cover $\mathbb{P}^1_u\rightarrow\mathbb{P}^1_\lambda$는 이 두 점에서만 branch하므로 $R'=R\times_{\mathbb{P}^1_\lambda}\mathbb{P}^1_u$는 smooth이다. $G=\mathbb{Z}/3$이 $R'$에 $(x,u)\mapsto(\tau(x),\omega u)$로 작용한다 하자. 이 작용의 fixed point는 $u=0$이나 $u=\infty$ 위에 있어야 하지만, 그 위의 fiber는 $\lambda=0$과 $\lambda=c$ 위의 fiber이고 $\tau$는 여기에서 fixed point를 갖지 않는다. 따라서 $R'\rightarrow Y=R'/G$는 étale이다. 

$\varphi_Y:Y\rightarrow\mathbb{P}^1_u/G=\mathbb{P}^1_\lambda$의 fiber는 $\lambda\neq0,c$일 때 $R$의 fiber와 같고, $\lambda=0$과 $\lambda=c$에서는 $R$의 fiber를 $\tau$로 나눈 smooth curve의 $3$배이다. 따라서 fiber의 component 가운데 self-intersection이 $-1$인 것은 없고 $\varphi_Y$는 relatively minimal이며, $e(Y)=4\cdot3=12$에서 $\rchi(\mathcal{O}_Y)=1$이다. [정리 1](#thm1){: data-lid="e8trc" }과 [명제 2](#prop2){: data-lid="bq93c" }에 의하여

$$\delta=-2+1+\frac{2}{3}+\frac{2}{3}=\frac{1}{3},\qquad P_n(Y)=\max\Bigl\{0,1-n+2\Bigl\lfloor\frac{2n}{3}\Bigr\rfloor\Bigr\}$$

이다. $p_g(Y)=q(Y)=0$이고 $P_2(Y)=1$, $P_3(Y)=2$이므로 $Y$는 $\kappa(Y)=1$인 minimal surface이고 rational이 아니다. $R'\rightarrow Y$는 connected인 degree $3$의 étale cover이므로 $\pi_1(Y)$는 $\mathbb{Z}/3$을 quotient로 갖는다. 
:::

이 예시의 $Y$는 fundamental group만으로도 rational surface와 구별된다. $m_1$과 $m_2$가 서로소이면 이러한 구별도 사라진다. 

::: 예시 9 (Dolgachev)
$\varphi:X\rightarrow\mathbb{P}^1$을 $\rchi(\mathcal{O}_X)=1$이고 multiple fiber가 $F_{p_1}=2D_1$과 $F_{p_2}=3D_2$의 둘인 relatively minimal elliptic fibration이라 하자. $2D_1\sim3D_2\sim F$이므로

$$K_X\sim-F+D_1+2D_2\sim D_1-D_2,\qquad6K_X\sim3F-2F=F$$

이다. 따라서 $\delta=1/6$이고 $\kappa(X)=1$이다. $\deg A_n=-n+\lfloor n/2\rfloor+\lfloor2n/3\rfloor$이므로 $P_1(X),\ldots,P_6(X)$은 차례로 $0,1,1,1,1,2$이고, $q(X)=0$이다. 

여기까지는 [정리 1](#thm1){: data-lid="9xxpx" }과 [명제 2](#prop2){: data-lid="5xpat" }의 결과이다. 이러한 $X$가 실제로 존재한다는 것과 다음의 사실들은 증명 없이 받아들인다. $R$을 $\mathbb{P}^2$ 위의 일반적인 cubic pencil의 아홉 base point를 blowup한 surface라 하자. $R\rightarrow\mathbb{P}^1$의 두 smooth fiber에 logarithmic transformation이라 불리는 analytic surgery를 하면 multiplicity가 $2$와 $3$인 multiple fiber가 생기고, 그 결과는 위의 가정을 만족하는 projective surface $X$이다. Dolgachev에 의하여 $X$는 simply connected이고, Freedman의 정리에 의하여 $X$와 $R$은 homeomorphic하다. 그러나 Donaldson에 의하여 $X$와 $R$은 diffeomorphic하지 않다. $\kappa(R)=-\infty$이고 $\kappa(X)=1$이므로, Kodaira dimension은 homeomorphism에 대하여 불변이 아니다. 
:::

---

**참고문헌**

**[Kod]** K. Kodaira, *On the structure of compact complex analytic surfaces I*, American Journal of Mathematics 86 (1964), 751–798.  
**[BM]** E. Bombieri and D. Mumford, *Enriques' classification of surfaces in char. p, II*, in *Complex analysis and algebraic geometry*, Iwanami Shoten and Cambridge University Press, 1977, 23–42.  
**[Dol]** I. Dolgachev, *Algebraic surfaces with $q=p_g=0$*, in *Algebraic surfaces* (CIME 1977), Liguori, Napoli, 1981, 97–215.  
**[Don]** S. K. Donaldson, *Irrationality and the h-cobordism conjecture*, Journal of Differential Geometry 26 (1987), 141–168.  
**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.
