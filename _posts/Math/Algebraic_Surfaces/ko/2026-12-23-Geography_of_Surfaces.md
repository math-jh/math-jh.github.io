---
title: "Noether 부등식과 Bogomolov–Miyaoka–Yau 부등식"
description: "Minimal surface of general type의 canonical divisor의 self-intersection number와 structure sheaf의 Euler characteristic이 만족하는 부등식을 다룬다. Euler number가 음이 아니라는 것과 Noether 부등식을 증명하고, 등호가 성립하는 surface를 Hirzebruch surface의 double cover로 만든다. Bogomolov–Miyaoka–Yau 부등식을 진술하고 더 약한 부등식을 증명한 뒤, complete intersection과 double cover, ball quotient의 불변량을 비교한다."
excerpt: "Noether 부등식과 그 등호, Bogomolov–Miyaoka–Yau 부등식, 불변량의 분포"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/geography_of_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 21

published: false
---

Smooth projective curve의 불변량은 genus 하나이고, 모든 $g\geq0$이 실제로 나타난다. Surface $X$에서 이에 대응하는 것은 두 정수 $K_X^2$과 $\rchi(\mathcal{O}_X)$이다. Noether의 공식 $12\rchi(\mathcal{O}_X)=K_X^2+e(X)$에 의하여 ([\[대수다양체\] §Noether Formula, ⁋따름정리 4](/ko/math/algebraic_varieties/noether_formula#cor4){: data-lid="r8prx" }) 이 둘은 Euler number $e(X)$를 정하고, minimal surface of general type에서는 모든 plurigenera $P_m(X)$, $m\geq2$도 정한다. ([§General type 곡면과 pluricanonical map, ⁋따름정리 10](/ko/math/algebraic_surfaces/surfaces_of_general_type#cor10){: data-lid="7cvjg" }) 

그러나 임의의 정수의 쌍이 나타나는 것은 아니다. 이번 글에서는 minimal surface of general type의 $(\rchi(\mathcal{O}_X),K_X^2)$이 두 직선 사이의 영역에 놓인다는 것을 보고, 그 경계와 내부에 놓이는 surface들을 계산한다. 아래쪽의 경계는 canonical map에서, 위쪽의 경계는 cotangent bundle에서 나온다. 

이 글에서 surface는 $\mathbb{C}$ 위의 smooth projective connected surface이고, curve는 $0$이 아닌 effective divisor이다. 

## Euler characteristic의 부호

$X$가 minimal surface of general type이면 $K_X^2\geq1$이다. ([§General type 곡면과 pluricanonical map, ⁋명제 2](/ko/math/algebraic_surfaces/surfaces_of_general_type#prop2){: data-lid="m3qmk" }) $\rchi(\mathcal{O}_X)=1-q(X)+p_g(X)$에는 음의 항이 있으므로 그 부호는 분명하지 않고, 이를 정하는 것은 $e(X)$의 부호이다. Genus $b$인 curve 위의 geometrically ruled surface의 Euler number는 $4(1-b)$이므로 ([§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="mw93t" }) 음수가 될 수 있지만, $K_X$가 nef이면 그럴 수 없다. 

::: 명제 1 (Castelnuovo)
$X$를 surface라 하자. 

1. $K_X$가 nef이면 $e(X)\geq0$이다. 
2. $X$가 minimal surface of general type이면 $\rchi(\mathcal{O}_X)\geq1$이다. 따라서 $p_g(X)\geq q(X)$, $K_X^2\leq12\rchi(\mathcal{O}_X)$이고 $P_2(X)\geq2$이다. 
:::
::: 증명
1. $e(X)<0$이라 가정하자. $e(X)=2-4q(X)+b_2(X)$이므로 $b_1(X)=2q(X)>0$이고, $H_1(X,\mathbb{Z})$는 $\mathbb{Z}$를 quotient로 갖는다. 따라서 $X$는 degree $5$의 connected étale cover $p:X'\rightarrow X$를 갖는다. $K_{X'}\sim p^\ast K_X$는 nef이고 $e(X')=5e(X)\leq-5$이다. $b_2(X')\geq2p_g(X')+1$이므로

    $$2p_g(X')\leq b_2(X')-1=e(X')+4q(X')-3\leq4q(X')-8$$

    이고, $p_g(X')\leq2q(X')-4$이다. 특히 $q(X')\geq2$이므로, [§Albanese variety와 irregular surface, ⁋따름정리 11](/ko/math/algebraic_surfaces/albanese_varieties#cor11){: data-lid="a9bcl" }에 의하여 genus $b\geq2$인 curve $B$와 모든 fiber가 connected인 전사 morphism $X'\rightarrow B$가 존재한다. 그 fiber $F$의 genus를 $g$라 하면 $2g-2=K_{X'}\cdot F\geq0$이므로 $g\geq1$이고, [§곡선 위의 fibration, ⁋따름정리 17](/ko/math/algebraic_surfaces/fibrations#cor17){: data-lid="acezn" }에 의하여 $e(X')\geq4(b-1)(g-1)\geq0$이다. 이는 모순이다. 

2. $K_X$는 nef이고 $K_X^2\geq1$이므로 $12\rchi(\mathcal{O}_X)=K_X^2+e(X)\geq1$이다. 나머지는 $\rchi(\mathcal{O}_X)=1-q(X)+p_g(X)$와 Noether의 공식, 그리고 $P_2(X)=\rchi(\mathcal{O}_X)+K_X^2$에서 나온다. 
:::

증명에서 étale cover로 옮긴 것은, $X$ 위에서는 부족했던 부등식의 상수항을 cover의 degree로 없애기 위한 것이다. $K_X^2$, $e(X)$, $\rchi(\mathcal{O}_X)$는 모두 étale cover에서 degree만큼 곱해지지만 상수항은 그대로이다. 이 방법은 아래에서 다시 사용한다. 

## Noether 부등식

$K_X^2$의 하한은 canonical map $\varphi_K:X\dashrightarrow\mathbb{P}^{p_g(X)-1}$에서 나온다. $p_g(X)$가 크면 $\lvert K_X\rvert$의 원소가 많으므로, 두 원소의 intersection number도 커야 한다. 

::: 정리 2 (Noether)
$X$가 minimal surface of general type이면 $K_X^2\geq2p_g(X)-4$이다. 
:::
::: 증명
$K_X^2\geq1$이므로 $p_g=p_g(X)\geq3$이라 해도 된다. [§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="rqrbg" }에 의하여 점의 blowup들의 합성 $\varepsilon:X'\rightarrow X$가 존재하여 $\varphi_K\circ\varepsilon$은 morphism $\psi:X'\rightarrow\mathbb{P}^{p_g-1}$이다. 즉 effective divisor $Z'$과, base point를 갖지 않고 $\psi$를 정의하는 linear system $\lvert M'\rvert$이 존재하여

$$\varepsilon^\ast K_X\sim M'+Z',\qquad h^0(X',M')\geq p_g$$

이다. $\varepsilon^\ast K_X$와 $M'$은 nef이다. $\psi(X')$은 어떤 hyperplane에도 포함되지 않으므로 그 차원은 $1$이거나 $2$이다. 

**Image가 curve인 경우.** [§곡선 위의 fibration, ⁋명제 2](/ko/math/algebraic_surfaces/fibrations#prop2){: data-lid="fvfb9" }에 의하여 $\psi$는 어떤 fibration $\varphi:X'\rightarrow B$를 지나고, $B$ 위의 divisor $A$에 대하여 $M'\sim\varphi^\ast A$이다. $\varphi_\ast\mathcal{O}_{X'}=\mathcal{O}_B$이므로 $h^0(B,A)=h^0(X',M')\geq p_g$이고, 따라서 $a=\deg A\geq p_g-1$이다. $\varphi$의 일반적인 fiber $F'$은 irreducible이고 $\varepsilon$에 의해 contract되지 않는다. $F=\varepsilon(F')$이라 하면 서로 다른 두 fiber에서 얻은 $F$들은 numerically equivalent하고 서로 다른 irreducible curve이므로 $F^2\geq0$이다. $K_X$가 nef이므로

$$K_X^2=\varepsilon^\ast K_X\cdot(M'+Z')\geq\varepsilon^\ast K_X\cdot M'=a(K_X\cdot F)\geq(p_g-1)(K_X\cdot F)$$

이다. $K_X\cdot F\geq2$임을 보이자. $K_X\cdot F=0$이면 $F^2\geq0$이므로 Hodge index theorem에 의하여 $F\equiv0$이 되어 모순이다. $K_X\cdot F=1$이면 $F^2+K_X\cdot F$가 짝수이므로 $F^2\geq1$이고, Hodge index theorem에 의하여 $K_X^2F^2\leq1$, 곧 $K_X^2=1$이다. 그러나 위의 부등식에 의하여 $K_X^2\geq p_g-1\geq2$이므로 모순이다. 따라서 이 경우에는

$$K_X^2\geq2p_g-2$$

이다. 

**Image가 surface인 경우.** $M'^2>0$이고, Bertini의 정리에 의하여 $\lvert M'\rvert$의 일반적인 원소 $C$는 smooth이고 irreducible이다. $\varepsilon$이 점의 blowup들의 합성이므로 effective divisor $E'$에 대하여 $K_{X'}\sim\varepsilon^\ast K_X+E'$이고, $C$의 genus $g$는

$$2g-2=(K_{X'}+C)\cdot C\geq C^2=M'^2>0$$

을 만족하므로 $g\geq2$이다. $C$ 위의 divisor class $D=M'\vert_C$를 생각하자. $C\sim M'$이므로 $h^0(C,D)\geq h^0(X',M')-h^0(X',\mathcal{O}_{X'})\geq p_g-1\geq2$이다. 또 $K_C-D=K_{X'}\vert_C\sim(M'+Z'+E')\vert_C$이고 $C$를 $Z'+E'$의 component가 아니도록 택할 수 있으므로 $h^0(C,K_C-D)\geq1$이다. 그러므로 Clifford의 정리를 적용할 수 있고 ([\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="8iky5" }), 

$$M'^2=\deg D\geq2\bigl(h^0(C,D)-1\bigr)\geq2p_g-4$$

를 얻는다. 두 nef divisor와 effective divisor의 intersection number는 음이 아니므로

$$K_X^2=\varepsilon^\ast K_X\cdot(M'+Z')\geq\varepsilon^\ast K_X\cdot M'=M'^2+Z'\cdot M'\geq M'^2\geq2p_g-4\tag{1}$$

이다. 
:::

::: 따름정리 3
$X$를 minimal surface of general type이라 하자. 

1. $K_X^2\geq2\rchi(\mathcal{O}_X)-6$이다. 
2. $q(X)\geq1$이면 $K_X^2\geq2\rchi(\mathcal{O}_X)$이다. 
:::
::: 증명
1. $p_g(X)=\rchi(\mathcal{O}_X)-1+q(X)\geq\rchi(\mathcal{O}_X)-1$이므로 [정리 2](#thm2){: data-lid="q8c8o" }에서 나온다. 
2. $q(X)\geq1$이면 모든 $n\geq1$에 대하여 degree $n$의 connected étale cover $X_n\rightarrow X$가 존재한다. $K_{X_n}$은 nef이고 $K_{X_n}^2=nK_X^2>0$이므로 $X_n$은 minimal surface of general type이고, $\rchi(\mathcal{O}_{X_n})=n\rchi(\mathcal{O}_X)$이다. 1을 $X_n$에 적용하면 $nK_X^2\geq2n\rchi(\mathcal{O}_X)-6$이고, $n$으로 나누어 $n\rightarrow\infty$로 보내면 된다. 
:::

둘째 결과의 증명은 $X$가 degree가 얼마든지 큰 connected étale cover를 가지면 성립한다. 따라서 $K_X^2<2\rchi(\mathcal{O}_X)$이면 $q(X)=0$일 뿐만 아니라, $\pi_1(X)$의 finite index subgroup의 index는 $6/(2\rchi(\mathcal{O}_X)-K_X^2)$ 이하이다. 

[정리 2](#thm2){: data-lid="fqegy" }의 등호가 성립하면 증명에 나온 부등식이 모두 등식이어야 하고, 이는 $X$의 구조를 거의 결정한다. 

::: 명제 4
$X$를 $K_X^2=2p_g(X)-4$인 minimal surface of general type이라 하자. 그럼 $p_g(X)\geq3$이고, $\lvert K_X\rvert$는 base point를 갖지 않으며, $\varphi_K$는 degree가 $p_g(X)-2$인 surface $\Sigma\subset\mathbb{P}^{p_g(X)-1}$로의 degree $2$의 morphism이다. 
:::
::: 증명
$K_X^2\geq1$이므로 $p_g=p_g(X)\geq3$이다. [정리 2](#thm2){: data-lid="hu8sr" }의 증명에 의하여 image는 surface이고 식 (1)의 부등식은 모두 등식이다. 따라서 $\varepsilon^\ast K_X\cdot Z'=0$이고 $M'\cdot Z'=0$이며, $Z'^2=(\varepsilon^\ast K_X-M')\cdot Z'=0$이다. $(\varepsilon^\ast K_X)^2>0$이므로 Hodge index theorem에 의하여 $Z'\equiv0$이고, $Z'$은 effective이므로 $Z'=0$이다. 즉 $\varepsilon^\ast\lvert K_X\rvert$는 base point를 갖지 않고, $\lvert K_X\rvert$도 그러하다. 이제 $\varepsilon$을 항등사상이라 할 수 있다. 

$\Sigma=\varphi_K(X)$라 하면 $K_X^2=\deg\varphi_K\cdot\deg\Sigma$이다. $\Sigma$는 $\mathbb{P}^{p_g-1}$을 span하는 irreducible surface이므로 $\deg\Sigma\geq p_g-2$이고, 따라서 $\deg\varphi_K\leq2$이다. $\deg\varphi_K=1$이라 가정하자. 그럼 일반적인 $C\in\lvert K_X\rvert$에 대하여 $\varphi_K\vert_C$도 image로의 birational morphism이다. $D=K_X\vert_C$에서 Clifford의 정리의 등호가 성립하고, $\deg D>0$이고 $K_C\sim2D$이므로 $D\not\sim0$이고 $D\not\sim K_C$이다. 그럼 $C$는 hyperelliptic이고, degree $2$의 morphism $h:C\rightarrow\mathbb{P}^1$과 $r=h^0(C,D)-1$에 대하여 $D\sim rh^\ast(\infty)$이다. $h^0(\mathbb{P}^1,\mathcal{O}(r))=r+1=h^0(C,D)$이므로 $\lvert D\rvert$가 정의하는 morphism은 $h$를 지나고, $\varphi_K\vert_C$도 그러하다. 이는 모순이므로 $\deg\varphi_K=2$이고 $\deg\Sigma=p_g-2$이다. 
:::

$\mathbb{P}^N$을 span하는 irreducible surface의 degree는 $N-1$ 이상이므로, $\Sigma$는 가능한 가장 작은 degree를 갖는다. Rational normal scroll $S(a,b)$와 그 퇴화인 cone이 이러한 surface이고 ([§Hirzebruch surface와 elementary transformation, ⁋명제 2](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop2){: data-lid="bpfop" }), $\mathbb{P}^2$와 $\mathbb{P}^5$의 Veronese surface도 그러하다. 이들의 double cover로 등호를 실현하자. 

::: 예시 5 (Horikawa surface)
$n\geq0$이라 하고, $a\geq\max\{3n,2n+2\}$인 정수 $a$에 대하여 $\mathbb{F}_n$ 위의 divisor $L=3C_0+aF$를 생각하자. $a\geq3n$이고 $a\geq2$이므로 $\lvert2L\rvert$는 base point를 갖지 않고 ([§Hirzebruch surface와 elementary transformation, ⁋명제 3](/ko/math/algebraic_surfaces/hirzebruch_surfaces#prop3){: data-lid="syzdp" }), smooth인 $B\in\lvert2L\rvert$가 존재한다. $\theta:X\rightarrow\mathbb{F}_n$을 $B$를 branch curve로 갖는 double cover라 하자. ([§General type 곡면과 pluricanonical map, ⁋명제 5](/ko/math/algebraic_surfaces/surfaces_of_general_type#prop5){: data-lid="mxzee" }) $K_{\mathbb{F}_n}\sim-2C_0-(n+2)F$이므로, $c=a-n-2$라 하면

$$K_X\sim\theta^\ast(C_0+cF),\qquad K_X^2=2(C_0+cF)^2=4c-2n$$

이다. $a\geq2n+2$이므로 $c\geq n$이고, $C_0+cF$는 nef이다. $n\geq1$이면 $4c-2n\geq2n>0$이고 $n=0$이면 $a\geq3$일 때 $c\geq1$이다. 그러므로 $n=0$일 때 $a\geq3$이라 하면 $X$는 minimal surface of general type이다. 또 $p_g(\mathbb{F}_n)=0$이므로

$$p_g(X)=h^0(\mathbb{F}_n,C_0+cF)=(c+1)+(c-n+1)=2c-n+2$$

이고 $K_X^2=2p_g(X)-4$이다. $L$은 nef이고 $L^2=6a-9n>0$이므로 $q(X)=h^1(\mathbb{F}_n,-L)=0$이고 ([§General type 곡면과 pluricanonical map, ⁋정리 9](/ko/math/algebraic_surfaces/surfaces_of_general_type#thm9){: data-lid="nyxpy" }), $K_X^2=2\rchi(\mathcal{O}_X)-6$이다. 이 때 $\varphi_K$는 $\theta$와, $\lvert C_0+cF\rvert$가 정의하는 $\mathbb{F}_n\rightarrow\mathbb{P}^{2c-n+1}$의 합성이다. $L\cdot F=3$이므로 $\theta^{-1}(F)\rightarrow F$는 여섯 점에서 ramified되고, $X\rightarrow\mathbb{P}^1$의 일반적인 fiber는 genus $2$인 curve이다. 

$n=0$이면 $K_X^2=4(a-2)=4,8,12,\ldots$이고, $n=1$, $a\geq4$이면 $K_X^2=4a-14=2,6,10,\ldots$이다. 따라서 모든 양의 짝수가 $K_X^2$으로 나타나고, $\rchi\geq4$인 모든 정수 $\rchi$에 대하여 직선 $K^2=2\rchi-6$ 위의 점은 minimal surface of general type으로 실현된다. $n=1$, $a=4$이면 $C_0+F$는 $\mathbb{F}_1\rightarrow\mathbb{P}^2$를 정의한다. $B\cdot C_0=2$이므로 일반적인 $B$에 대하여 $\theta^{-1}(C_0)$은 $(-2)$-curve이고, 따라서 $K_X$는 ample이 아니다. 

$\mathbb{P}^2$의 smooth curve를 branch curve로 갖는 double cover 가운데에서는 degree가 $8$과 $10$인 것이 등호를 만족한다. 전자는 $K_X^2=2$, $p_g=3$이고, 후자는 $K_X\sim\theta^\ast(2H)$이므로 $K_X^2=8$, $p_g=6$이고 $\Sigma$는 Veronese surface이다. 
:::

직선 $K^2=2p_g-3$ 위에도 surface가 있다. $\mathbb{P}^3$의 smooth quintic은 $K_X^2=5$, $p_g=4$이고, [§General type 곡면과 pluricanonical map, ⁋예시 14](/ko/math/algebraic_surfaces/surfaces_of_general_type#ex14){: data-lid="4232b" }의 둘째 surface는 $K_X^2=1$, $p_g=2$이다. 

## Bogomolov–Miyaoka–Yau 부등식

[명제 1](#prop1){: data-lid="014uu" }의 $K_X^2\leq12\rchi(\mathcal{O}_X)$는 최선이 아니다. 정확한 상한은 다음과 같고, 우리는 이를 증명 없이 받아들인다. $\mathbb{B}^2=\{(z_1,z_2)\in\mathbb{C}^2\mid\lvert z_1\rvert^2+\lvert z_2\rvert^2<1\}$이라 하면 $\Aut(\mathbb{B}^2)\cong\operatorname{PU}(2,1)$이다. 

::: 정리 6 (Bogomolov–Miyaoka–Yau)
$X$가 minimal surface of general type이면

$$K_X^2\leq9\rchi(\mathcal{O}_X)$$

이고, 이는 $K_X^2\leq3e(X)$와 동치이다. 등호가 성립하는 것은 $\operatorname{PU}(2,1)$의 torsion-free discrete cocompact subgroup $\Gamma$에 대하여 $X\cong\mathbb{B}^2/\Gamma$인 것과 동치이다. 
:::

두 부등식이 동치라는 것은 $12\rchi(\mathcal{O}_X)=K_X^2+e(X)$에서 바로 나온다. 정리의 $\mathbb{B}^2/\Gamma$를 *ball quotient*라 부른다. 상수 $3$보다 약한 $4$에 대한 부등식은 [§General type 곡면과 pluricanonical map, ⁋정리 11](/ko/math/algebraic_surfaces/surfaces_of_general_type#thm11){: data-lid="mt86z" }로부터 증명할 수 있다. $K_X^2$이 크면 $\Omega_X^1$이 unstable이 되어 <em-ko>큰</em-ko> line bundle을 포함하게 되는데, holomorphic 1-form은 closed이므로 이는 불가능하다는 것이 증명의 요점이다. 

::: 정리 7 (Bogomolov)
$X$가 minimal surface of general type이면 $K_X^2\leq4e(X)$이다. 따라서 $e(X)\geq1$이고 $K_X^2\leq\frac{48}{5}\rchi(\mathcal{O}_X)$이다. 
:::
::: 증명
$K_X^2>4e(X)$라 가정하자. $c_1(\Omega_X^1)=K_X$이고 $c_2(\Omega_X^1)=e(X)$이므로 [§General type 곡면과 pluricanonical map, ⁋정리 11](/ko/math/algebraic_surfaces/surfaces_of_general_type#thm11){: data-lid="hy5zc" }에 의하여 divisor $M,N$이 존재하여 $\mathcal{O}_X(M)\subset\Omega_X^1$, $M+N\sim K_X$이고, $P=M-N$은 $P^2>0$과 모든 ample divisor $A$에 대하여 $P\cdot A>0$을 만족한다. $2M\sim K_X+P$이고 $K_X$는 nef이므로 $K_X\cdot P\geq0$이고

$$4M^2=K_X^2+2K_X\cdot P+P^2>0,\qquad2M\cdot A=K_X\cdot A+P\cdot A>0$$

이다. $H$를 very ample divisor라 하자. $k$가 충분히 크면 $(kM-H)^2>0$이고 $(kM-H)\cdot A>0$이므로, [§Curve의 cone과 ample cone, ⁋보조정리 1](/ko/math/algebraic_surfaces/cone_of_curves#lem1){: data-lid="wnsjc" }에 의하여 어떤 $l\geq1$과 effective divisor $G$에 대하여 $l(kM-H)\sim G$이다. $n=kl$이라 하면 $nM\sim lH+G$이다. $lH$는 very ample이므로 $u_1/u_0$과 $u_2/u_0$이 $\mathbb{C}$ 위에서 algebraically independent인 $u_0,u_1,u_2\in H^0(X,lH)$가 존재하고, 여기에 $G$를 정의하는 section을 곱하여 $s_0,s_1,s_2\in H^0(X,nM)$을 얻는다. 

[§General type 곡면과 pluricanonical map, ⁋보조정리 8](/ko/math/algebraic_surfaces/surfaces_of_general_type#lem8){: data-lid="41oaw" }에 의하여 generically finite이고 전사인 morphism $p:X'\rightarrow X$와 $t_i\in H^0(X',p^\ast\mathcal{O}_X(M))$, $t_i^n=p^\ast s_i$가 존재한다. $p$는 generically étale이므로 합성 $p^\ast\mathcal{O}_X(M)\rightarrow p^\ast\Omega_X^1\rightarrow\Omega_{X'}^1$은 $0$이 아니고, line bundle에서의 morphism이므로 단사이다. $t_i$의 image를 $\eta_i\in H^0(X',\Omega_{X'}^1)$이라 하고 $f=t_1/t_0$, $h=t_2/t_0$이라 하면

$$\eta_1=f\eta_0,\qquad\eta_2=h\eta_0,\qquad f^n=p^\ast(u_1/u_0),\quad h^n=p^\ast(u_2/u_0)$$

이고, $f,h$는 algebraically independent이다. Compact Kähler manifold 위의 holomorphic form은 closed이므로 $\dd{f}\wedge\eta_0=0$이고 $\dd{h}\wedge\eta_0=0$이다. $\eta_0\neq0$이므로 $X'$의 일반적인 점에서 $\dd{f}$와 $\dd{h}$는 모두 $\eta_0$의 배수이고 $\dd{f}\wedge\dd{h}=0$이다. 이는 $f,h$가 algebraically independent라는 것에 모순이다. 

따라서 $K_X^2\leq4e(X)$이고, $K_X^2\geq1$이므로 $e(X)\geq1$이다. 또 $12\rchi(\mathcal{O}_X)=K_X^2+e(X)\geq\frac{5}{4}K_X^2$이다. 
:::

## 불변량의 분포

$K_X^2/\rchi(\mathcal{O}_X)$는 étale cover로 바뀌지 않는다. 두 직선 $K^2=2\rchi-6$과 $K^2=9\rchi$ 사이에서 $K^2=8\rchi$는 특별한 의미를 갖는다. 

::: 명제 8
Surface $X$에 대하여 $K_X^2-8\rchi(\mathcal{O}_X)=2p_g(X)+2-h^{1,1}(X)$이다. 
:::
::: 증명
$e(X)=2-4q(X)+2p_g(X)+h^{1,1}(X)$와 Noether의 공식에 의하여

$$K_X^2-8\rchi(\mathcal{O}_X)=4\rchi(\mathcal{O}_X)-e(X)=4-4q(X)+4p_g(X)-2+4q(X)-2p_g(X)-h^{1,1}(X)$$

이고, 이를 정리하면 된다. 
:::

$H^2(X,\mathbb{R})$의 intersection form은 $2p_g(X)+1$차원의 subspace에서 positive definite이고 그 orthogonal complement에서 negative definite이므로, 우변은 그 signature $(b^+,b^-)$의 차 $b^+-b^-$이다. $C_1\times C_2$에서는 이 값이 $0$이다. Complete intersection은 항상 이 직선의 아래에 놓인다. 

::: 명제 9
$X\subset\mathbb{P}^{r+2}$를 degree가 $d_1,\ldots,d_r\geq2$인 hypersurface들의 smooth complete intersection이라 하고 $\delta=d_1\cdots d_r$이라 하자. 그럼 $q(X)=0$이고

$$K_X^2=\delta\Bigl(\sum_{i=1}^rd_i-r-3\Bigr)^2,\qquad8\rchi(\mathcal{O}_X)-K_X^2=\frac{\delta}{3}\Bigl(\sum_{i=1}^r(d_i^2-1)-3\Bigr)$$

이다. 특히 $X$가 surface of general type이면 $K_X^2<8\rchi(\mathcal{O}_X)$이다. 
:::
::: 증명
$q(X)=0$은 $\mathcal{O}_X$의 Koszul resolution과 $\mathbb{P}^{r+2}$의 line bundle의 cohomology에서 나온다. 첫째 식은 [§General type 곡면과 pluricanonical map, ⁋예시 3](/ko/math/algebraic_surfaces/surfaces_of_general_type#ex3){: data-lid="rcsc5" }의 $K_X$의 식과 $H^2=\delta$에서 나온다. 둘째 식을 보이기 위해 vector bundle $\mathcal{E}$에 대하여 $s(\mathcal{E})=c_1(\mathcal{E})^2-2c_2(\mathcal{E})$라 하면, $s$는 exact sequence에 대하여 additive이고 line bundle $\mathcal{O}_X(d)$에서 그 값은 $d^2\delta$이다. Euler sequence와 normal bundle sequence에 의하여

$$K_X^2-2e(X)=s(\mathcal{T}_X)=(r+3)\delta-\sum_{i=1}^rd_i^2\delta=-\delta\Bigl(\sum_{i=1}^r(d_i^2-1)-3\Bigr)$$

이다. Noether의 공식에 의하여 $8\rchi(\mathcal{O}_X)-K_X^2=-\frac{1}{3}(K_X^2-2e(X))$이므로 둘째 식을 얻는다. $X$가 surface of general type이면 $\sum_i(d_i-1)\geq4$이므로 $\sum_i(d_i^2-1)\geq3\sum_i(d_i-1)>3$이다. 
:::

$d_1=\cdots=d_r=d$로 두고 $d\rightarrow\infty$로 보내면 $K_X^2$과 $\rchi(\mathcal{O}_X)$는 각각 $r^2d^2\delta$와 $\frac{1}{8}(r^2+\frac{r}{3})d^2\delta$로 근사되므로

$$\frac{K_X^2}{\rchi(\mathcal{O}_X)}\rightarrow\frac{24r}{3r+1}$$

이다. $\mathbb{P}^3$의 surface에서 이 값은 $6$이고, $r$이 커지면 $8$에 가까워진다. 따라서 complete intersection의 비 $K_X^2/\rchi(\mathcal{O}_X)$의 supremum은 $8$이고, 이 값은 얻어지지 않는다. 

::: 예시 10
$x,y\geq1$이라 하고, $\mathbb{P}^1\times\mathbb{P}^1$에서 bidegree가 $(2x+4,2y+4)$인 smooth curve를 branch curve로 갖는 double cover를 $X$라 하자. $K_X$는 bidegree $(x,y)$인 divisor의 pullback이므로 ample이고

$$K_X^2=4xy,\qquad\rchi(\mathcal{O}_X)=(x+1)(y+1)+1$$

이다. 따라서

$$K_X^2-\bigl(2\rchi(\mathcal{O}_X)-6\bigr)=2(x-1)(y-1),\qquad4\rchi(\mathcal{O}_X)-K_X^2=4(x+y+2)$$

이고, [따름정리 3](#cor3){: data-lid="g8ck9" }의 첫째 부등식의 등호는 $x=1$이거나 $y=1$일 때, 곧 한 projection이 정의하는 fibration의 genus가 $2$일 때 성립한다. $x,y\rightarrow\infty$이면 비는 $4$에 가까워진다. 마찬가지로 $\mathbb{P}^2$의 degree $2k$인 smooth curve를 branch curve로 갖는 double cover에서는 $K_X^2=2(k-3)^2$, $\rchi(\mathcal{O}_X)=2+\frac{1}{2}k(k-3)$이므로 $4\rchi(\mathcal{O}_X)-K_X^2=6k-10$이고, 비는 $4$보다 작다. 

지금까지의 surface 가운데 몇 개의 불변량을 적으면 다음과 같다. 괄호는 complete intersection의 degree들이고, $C_1\times C_2$를 제외하면 모두 $q(X)=0$이다. 

| $X$ | $K_X^2$ | $p_g(X)$ | $\rchi(\mathcal{O}_X)$ | $K_X^2/\rchi(\mathcal{O}_X)$ |
|:---:|:---:|:---:|:---:|:---:|
| $(5)$ | $5$ | $4$ | $5$ | $1$ |
| $(2,4)$ | $8$ | $5$ | $6$ | $4/3$ |
| $(3,3)$ | $9$ | $5$ | $6$ | $3/2$ |
| $(2,2,3)$ | $12$ | $6$ | $7$ | $12/7$ |
| $(2,2,2,2)$ | $16$ | $7$ | $8$ | $2$ |
| $(6)$ | $24$ | $10$ | $11$ | $24/11$ |
| $\mathbb{P}^2$의 double cover, $k=4$ | $2$ | $3$ | $4$ | $1/2$ |
| $\mathbb{P}^2$의 double cover, $k=5$ | $8$ | $6$ | $7$ | $8/7$ |
| $\mathbb{P}^2$의 double cover, $k=6$ | $18$ | $10$ | $11$ | $18/11$ |
| Godeaux surface | $1$ | $0$ | $1$ | $1$ |
| $C_1\times C_2$, $g_1=g_2=2$ | $8$ | $4$ | $1$ | $8$ |

Godeaux surface는 $(5)$의 하나를 $\mathbb{Z}/5$의 자유로운 작용으로 나눈 것이므로 ([§Castelnuovo의 rationality 판정법, ⁋예시 4](/ko/math/algebraic_surfaces/castelnuovo_rationality#ex4){: data-lid="ekdpo" }) 둘의 비가 같다. 
:::

이들을 $(\rchi(\mathcal{O}_X),K_X^2)$ 평면에 나타내면 다음과 같다. 

{% diagram Math/Algebraic_Surfaces/Geography_of_Surfaces-1.svg width="32.15em" alt="minimal surface of general type의 불변량이 놓이는 영역과 예들의 위치" %}

색칠한 영역은 $\rchi\geq1$, $K^2\geq1$과 두 부등식 $2\rchi-6\leq K^2\leq9\rchi$를 만족하는 부분이다. 검은 점은 complete intersection, 속이 빈 점은 double cover, 사각형은 두 curve의 곱, 직선 $9\rchi$ 위의 점은 ball quotient이다. $(2,4)$는 $(3,3)$의 바로 아래에 있다. 

직선 $K^2=8\rchi$의 위쪽에 놓이는 surface를 만드는 것은 더 어렵다. 한 가지 방법은 smooth인 fibration을 쓰는 것이다. $\varphi:X\rightarrow B$를 genus $g\geq2$의 fibration이라 하고 그 모든 fiber가 smooth이며 $b=g(B)\geq2$라 하자. [§곡선 위의 fibration, ⁋명제 14](/ko/math/algebraic_surfaces/fibrations#prop14){: data-lid="7tfaa" }와 [§곡선 위의 fibration, ⁋따름정리 17](/ko/math/algebraic_surfaces/fibrations#cor17){: data-lid="7214d" }에 의하여 $\deg\varphi_\ast\omega_{X/B}=\rchi(\mathcal{O}_X)-(g-1)(b-1)$이고 $K_X^2-8(g-1)(b-1)=12\deg\varphi_\ast\omega_{X/B}$이므로

$$K_X^2-8\rchi(\mathcal{O}_X)=4\deg\varphi_\ast\omega_{X/B}$$

이다. $\deg\varphi_\ast\omega_{X/B}$는 항상 $0$ 이상이고 서로 isomorphic하지 않은 두 fiber가 있으면 양수라는 것이 알려져 있으며, Kodaira는 이러한 fibration을 실제로 구성하였다. 이 때 $K_X^2>8\rchi(\mathcal{O}_X)$이다. 

직선 $K^2=9\rchi$ 위의 surface는 [정리 6](#thm6){: data-lid="v58s3" }에 의하여 ball quotient이다. $\operatorname{PU}(2,1)$의 discrete cocompact subgroup은 산술적인 방법으로 구성할 수 있고, 이러한 subgroup은 항상 torsion-free인 finite index subgroup을 갖는다. 이 직선 위에서 $\rchi(\mathcal{O}_X)$가 가장 작은 것은 $\rchi(\mathcal{O}_X)=1$, $K_X^2=9$, $e(X)=3$인 surface이다. 그 가운데 $p_g(X)=q(X)=0$인 것은 $\mathbb{P}^2$와 Betti number가 모두 같은 surface of general type으로, *fake projective plane*이라 부른다. 첫 예는 Mumford가 구성하였고, Prasad와 Yeung, Cartwright와 Steger에 의하여 fake projective plane은 isomorphism을 무시하면 정확히 $100$개라는 것이 알려져 있다. Cartwright와 Steger는 이 분류에서 $q(X)=1$, $\rchi(\mathcal{O}_X)=1$, $K_X^2=9$인 ball quotient도 찾았다. $q(X)=1$이므로 이 surface는 모든 $n\geq1$에 대하여 degree $n$의 connected étale cover를 갖고, 따라서 직선 $K^2=9\rchi$의 $\rchi\geq1$인 모든 정수점은 ball quotient로 실현된다. 

두 직선 사이의 비에 대해서는, minimal surface of general type의 $K_X^2/\rchi(\mathcal{O}_X)$들이 구간 $[2,9]$에서 dense라는 것이 Sommese에 의해 알려져 있다. [따름정리 3](#cor3){: data-lid="7w55q" }에 의하면 $K_X^2/\rchi(\mathcal{O}_X)\geq2-6/\rchi(\mathcal{O}_X)$이므로, $2$보다 작은 값은 $2$로만 쌓일 수 있다. 

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Bea]** A. Beauville, *Complex algebraic surfaces*, 2nd ed., London Mathematical Society Student Texts 34, Cambridge University Press, 1996.  
**[CS]** D. I. Cartwright and T. Steger, Enumeration of the 50 fake projective planes, *Comptes Rendus Mathématique* 348 (2010), 11–13.  
**[Miy]** Y. Miyaoka, On the Chern numbers of surfaces of general type, *Inventiones Mathematicae* 42 (1977), 225–237.  
**[Per]** U. Persson, Chern invariants of surfaces of general type, *Compositio Mathematica* 43 (1981), 3–58.  
**[Som]** A. J. Sommese, On the density of ratios of Chern numbers of algebraic surfaces, *Mathematische Annalen* 268 (1984), 207–221.
