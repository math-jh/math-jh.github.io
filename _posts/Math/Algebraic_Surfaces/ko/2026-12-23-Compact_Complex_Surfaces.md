---
title: "Algebraic이 아닌 복소곡면과 Enriques–Kodaira 분류"
description: "Compact complex surface의 algebraic dimension을 정의하고, projective일 필요충분조건과 elliptic fibration의 존재를 증명한다. 첫째 Betti number의 홀짝과 Hodge number의 관계를 보이고, Hopf surface, Kodaira surface, Inoue surface를 구성한 뒤 Enriques–Kodaira 분류를 정리한다."
excerpt: "Algebraic dimension과 Hopf surface, Inoue surface, compact complex surface의 분류"

categories: [Math / Algebraic Surfaces]
permalink: /ko/math/algebraic_surfaces/compact_complex_surfaces
sidebar: 
    nav: "algebraic_surfaces-ko"

date: 2026-12-23
weight: 24

published: false
---

지금까지 우리는 K3 surface의 경우를 제외하면 projective surface만을 다루었다. Compact Riemann surface는 모두 projective이지만, $2$차원에서는 projective가 아닌 compact complex manifold가 존재한다. 이들 가운데에는 projective surface를 변형하여 얻어지는 것도 있고, 어떤 projective surface와도 homeomorphic하지 않은 것도 있다. 이번 글에서는 이러한 surface가 projective surface와 얼마나 다른지를 상수가 아닌 meromorphic function의 양으로 재고, 대표적인 예들을 만든 뒤, 이들까지 포함하는 Enriques–Kodaira 분류를 다룬다. 

이 글에서 *complex surface*는 $2$차원 compact connected complex manifold이고, projective라는 가정은 필요할 때마다 적는다. Curve는 $0$이 아닌 effective divisor이고, line bundle $L,L'$에 대하여 $L\cdot L'$은 $c_1(L)$과 $c_1(L')$의 cup product의 값이다. [§K3 surface의 lattice와 period](/ko/math/algebraic_surfaces/k3_lattices_and_periods){: data-lid="8q53b" }에서와 같이 complex surface에 대한 Serre duality와 line bundle에 대한 Riemann–Roch 정리, Noether formula를 받아들인다. Irreducible curve $C$에 대하여 $C\cdot L$은 $L$을 $C$의 normalization으로 당긴 것의 degree이다. 또 임의의 curve $C$에 대하여 $p_a(C)=1-\rchi(\mathcal{O}_C)$라 하면, Riemann–Roch 정리를 $\mathcal{O}_X$와 $\mathcal{O}_X(-C)$에 적용하여 $2p_a(C)-2=C^2+K_X\cdot C$를 얻는다. 점의 blowup에 대한 intersection number의 계산도 blowup의 근방에서만 이루어지므로 그대로 성립한다. $h^{p,q}(X)=\dim H^q(X,\Omega_X^p)$이라 적고, 특히 $q(X)=h^{0,1}(X)$, $p_g(X)=h^{2,0}(X)=h^{0,2}(X)$이다. 

## Algebraic dimension

Complex surface $X$ 위의 meromorphic function들의 field를 $\mathcal{M}(X)$로 적는다. $X$가 projective이면 meromorphic function은 모두 유리함수이고, $\mathcal{M}(X)$의 $\mathbb{C}$ 위에서의 transcendence degree는 $2$이다. 

::: 정의 1
Complex surface $X$에 대하여 $\mathcal{M}(X)$의 $\mathbb{C}$ 위에서의 transcendence degree를 $X$의 *algebraic dimension*이라 부르고 $a(X)$로 적는다. 
:::

점의 blowup은 $\mathcal{M}(X)$를 바꾸지 않으므로 $a(X)$는 bimeromorphic 불변량이다. 우선 $a(X)\leq2$임을 보이자. 다음 명제의 증명은 section이 여러 점에서 높은 order로 소멸하면 $0$이라는 것을 Schwarz의 보조정리로 보이는 것이다. 

::: 명제 2 (Siegel)
$X$가 complex surface이고 $L$이 $X$ 위의 line bundle이면, 상수 $c$가 존재하여 모든 $n\geq1$에 대하여 $h^0(X,nL)\leq cn^2$이다. 또 $a(X)\leq2$이다. 
:::
::: 증명
$X$는 compact이므로, 유한개의 점 $x_1,\ldots,x_N$과 $x_i$를 원점으로 하는 좌표를 택하여 closed ball $B_i=\{\lvert z\rvert\leq1\}$의 근방에서 $L$이 trivial이고, $B_i'=\{\lvert z\rvert\leq e^{-1}\}$들이 $X$를 덮도록 할 수 있다. $L$의 transition function $g_{ij}$는 compact set $B_i\cap B_j$ 위에서 $\lvert g_{ij}\rvert\leq e^\mu$를 만족한다고 하자. $s\in H^0(X,nL)$이 $B_i$ 위에서 함수 $s_i$로 나타나고, 각각의 $x_i$에서 $m$ 이상의 order로 소멸한다고 하자. $M=\max_i\sup_{B_i}\lvert s_i\rvert$이 $x\in B_i$에서 얻어지고 $x\in B_j'$이라 하면, Schwarz의 보조정리에 의하여 $\lvert s_j(x)\rvert\leq e^{-m}M$이므로

$$M=\lvert s_i(x)\rvert=\lvert g_{ij}(x)\rvert^n\lvert s_j(x)\rvert\leq e^{n\mu-m}M$$

이다. 따라서 $m>n\mu$이면 $s=0$이다. $m$을 $n\mu$보다 큰 가장 작은 정수라 하면 $s$는 $x_1,\ldots,x_N$에서의 $m$차 미만의 Taylor 계수들로 결정되므로 $h^0(X,nL)\leq Nm(m+1)/2$이고, 첫째 주장을 얻는다. 

$f_1,f_2,f_3\in\mathcal{M}(X)$가 algebraically independent라 하고, $D$를 세 함수의 pole들의 divisor를 더한 것이라 하자. $f_1,f_2,f_3$의 $n$차 이하의 monomial들은 $H^0(X,\mathcal{O}_X(nD))$에서 linearly independent이므로 $h^0(X,\mathcal{O}_X(nD))\geq\binom{n+3}{3}$이다. 이는 첫째 주장에 모순이다. 
:::

Line bundle $L$과 부분공간 $V\subseteq H^0(X,L)$, $\dim V\geq2$에 대하여, $V$의 모든 원소가 공통으로 소멸하는 curve가 없다고 하자. [§Rational map의 해소, ⁋명제 1](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#prop1){: data-lid="xveph" }에서와 같이 $V$의 두 원소로서 그 divisor가 공통의 component를 갖지 않는 것이 존재하므로 $L^2\geq0$이다. 특히 $L^2=0$이면 이 두 divisor는 서로 만나지 않으므로 $V$는 base point를 갖지 않는다. $L^2>0$이면 base point를 blowup할 때마다 $L^2$이 감소하므로, [§Rational map의 해소, ⁋정리 2](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm2){: data-lid="2y5qb" }의 증명에 의하여 유한 번의 blowup 후에 $V$는 base point가 없는 linear system이 되고, projective space로의 holomorphic map을 정의한다. 이 논증들은 $X$가 projective라는 것을 쓰지 않는다. 또 우리는 proper holomorphic map의 image가 analytic subset이라는 Remmert의 정리와, proper holomorphic map이 fiber가 connected인 map과 finite map의 합성이라는 Stein factorization, 그리고 normal projective surface가 projective인 resolution을 갖는다는 것을 증명 없이 사용한다. 

::: 보조정리 3
$X$를 $a(X)=1$인 complex surface라 하자. 그럼 유한 번의 점의 blowup의 합성 $\varepsilon:X'\rightarrow X$와 compact Riemann surface $B$, 전사이고 모든 fiber가 connected인 holomorphic map $\varphi:X'\rightarrow B$가 존재하여 $\mathcal{M}(X)=\varphi^\ast\mathcal{M}(B)$이다. 또 $X$ 위의 임의의 effective divisor $D$에 대하여 상수 $c$가 존재하여 모든 $n\geq1$에 대하여 $h^0(X,\mathcal{O}_X(nD))\leq cn$이다. 
:::
::: 증명
상수가 아닌 $f\in\mathcal{M}(X)$를 택하자. $f$의 pole들의 divisor가 정의하는 line bundle의 두 section의 비로 $f$를 나타내고 공통의 zero divisor를 없애면, $f=s_1/s_0$이고 $s_0,s_1\in H^0(X,L)$이 공통으로 소멸하는 curve가 없도록 할 수 있다. 위의 논의에 의하여 유한 번의 blowup $\varepsilon:X'\rightarrow X$ 후에 $f$는 holomorphic map $X'\rightarrow\mathbb{P}^1$을 정의하고, 그 Stein factorization을 $X'\rightarrow B\rightarrow\mathbb{P}^1$이라 하자. $B$는 normal이고 $1$차원이므로 compact Riemann surface이다. 

$g\in\mathcal{M}(X)$라 하자. $a(X)=1$이므로 $P(f,g)=0$인 irreducible polynomial $P$가 존재하고, 유한개를 제외한 $t\in\mathbb{C}$에 대하여 $P(t,\cdot)$은 $0$이 아닌 polynomial이다. General fiber $F$는 smooth이고 connected이며 $f\vert_F$는 상수이므로 $g\vert_F$도 상수이다. $g$의 pole들의 divisor에 $B$로 전사인 component가 있다면 general fiber $F$는 그 component와 $g$의 indeterminacy point가 아닌 점에서 만나고, $g\vert_F$는 그 점에서 pole을 가지므로 모순이다. 따라서 $g$는 유한개의 fiber의 바깥에서 holomorphic이고 fiber마다 상수이므로 $B$의 유한개의 점의 바깥에서 정의된 holomorphic function $\bar{g}$의 pullback이다. 제외한 점의 local coordinate의 충분히 큰 거듭제곱을 $g$에 곱하면 holomorphic이 되므로 $\bar{g}$는 이 점들에서 meromorphic이다. 

$D'=\varepsilon^\ast D$라 하자. $H^0(X,\mathcal{O}_X(nD))$의 원소는 $\operatorname{div}(\varphi^\ast\bar{g})+nD'\geq0$인 $\bar{g}\in\mathcal{M}(B)$와 같다. $p\in B$에 대하여 $a_p$를 $\varphi^{-1}(p)$의 component들의 $D'$에서의 multiplicity의 최댓값이라 하면, $\bar{g}$의 $p$에서의 pole의 order는 $na_p$ 이하이다. $A=\sum_pa_pp$는 $B$ 위의 divisor이므로 $h^0(X,\mathcal{O}_X(nD))\leq h^0(B,\mathcal{O}_B(nA))\leq1+n\deg A$이다. 
:::

$a(X)=0$이면 effective divisor $D$에 대하여 $h^0(X,\mathcal{O}_X(D))=1$이다. 두 section의 비는 meromorphic function이기 때문이다. 이제 projective인 경우를 다음과 같이 특징지을 수 있다. 

::: 정리 4
Complex surface $X$에 대하여 다음은 서로 동치이다. 

1. $X$는 projective이다. 
2. $a(X)=2$이다. 
3. $L^2>0$인 line bundle $L$이 존재한다. 
:::
::: 증명
$X$가 projective이면 ample line bundle이 3의 조건을 만족한다. 

3을 가정하자. Riemann–Roch 정리와 Serre duality에 의하여, $0$이 아닌 정수 $n$에 대하여

$$h^0(X,nL)+h^0(X,K_X-nL)\geq\frac{n^2}{2}L^2-\frac{n}{2}(K_X\cdot L)+\rchi(\mathcal{O}_X)\tag{1}$$

이다. 모든 정수 $n\neq0$에 대하여 $h^0(X,nL)=0$이라 하자. 그럼 식 (1)을 $n$과 $-n$에 적용하여, 충분히 큰 $n$에 대하여 $h^0(X,K_X-nL)$과 $h^0(X,K_X+nL)$이 모두 $n^2L^2/3$ 이상임을 안다. $K_X+nL$의 $0$이 아닌 section을 곱하는 것은 단사 $H^0(X,K_X-nL)\rightarrow H^0(X,2K_X)$를 주므로 $h^0(X,2K_X)\geq n^2L^2/3$이 큰 $n$마다 성립하고, 이는 모순이다. 따라서 $L$을 그 배수로 바꾸어 $L=\mathcal{O}_X(D)$, $D$는 effective라 할 수 있다. 이 때 $n\geq1$이면 $h^0(X,K_X-nL)\leq p_g(X)$이므로, 식 (1)에 의하여 충분히 큰 $n$에 대하여 $h^0(X,\mathcal{O}_X(nD))\geq n^2D^2/3$이다. [보조정리 3](#lem3){: data-lid="o96ue" }과 그 뒤의 관찰에 의하여 $a(X)\geq2$이고, [명제 2](#prop2){: data-lid="3y3rm" }에 의하여 $a(X)=2$이다. 

2를 가정하고 algebraically independent인 $f_1,f_2\in\mathcal{M}(X)$를 택하자. $f_1=s_1/s_0$, $f_2=s_2/s_0$이고 $s_0,s_1,s_2$가 공통으로 소멸하는 curve가 없도록 할 수 있으므로, 유한 번의 blowup $\varepsilon:X'\rightarrow X$ 후에 $(s_0:s_1:s_2)$는 holomorphic map $\psi:X'\rightarrow\mathbb{P}^2$를 정의한다. 그 image는 [\[복소기하학\] §Kodaira 매장정리, ⁋정리 12](/ko/math/complex_geometry/kodaira_embedding_theorem#thm12){: data-lid="barfh" }에 의하여 algebraic subset이고, $f_1,f_2$가 algebraically independent이므로 $\mathbb{P}^2$ 전체이다. $\psi$의 Stein factorization을 $X'\rightarrow Z\rightarrow\mathbb{P}^2$이라 하자. $Z$는 normal이고 $\mathbb{P}^2$ 위의 finite analytic space이므로 $\mathbb{P}^2$ 위의 coherent analytic sheaf of algebras에 대응하고, GAGA에 의하여 $Z$는 projective surface이다. $X'\rightarrow Z$는 유한개의 점의 바깥에서 fiber가 한 점이고 $Z$가 normal이므로, 그 바깥에서 biholomorphic이다. 

$Y\rightarrow Z$를 projective resolution이라 하고 $Y\subset\mathbb{P}^N$이라 하자. $Y$의 유리함수는 $Z$의 유리함수이고, 이를 $X'$으로 당기면 meromorphic function이므로 bimeromorphic map $X'\dashrightarrow Y\subset\mathbb{P}^N$을 얻는다. 다시 유한 번의 blowup $X''\rightarrow X'$ 후에 이는 holomorphic map $h:X''\rightarrow Y$가 된다. $h$는 bimeromorphic이고 $Y$는 normal이므로 Stein factorization에 의하여 $h$의 모든 fiber는 connected이고, fiber가 한 점인 점의 근방에서 $h$는 biholomorphic이다. 즉 $h$에 대해서도 [§Rational map의 해소, ⁋보조정리 5](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#lem5){: data-lid="aap8d" }의 결론이 성립한다. [§Rational map의 해소, ⁋정리 7](/ko/math/algebraic_surfaces/rational_maps_of_surfaces#thm7){: data-lid="7gcwp" }의 증명의 나머지 부분은 smooth인 점의 local ring이 UFD라는 것과 projective surface로의 map의 해소만을 사용하므로 $h$에 대해서도 성립한다. 따라서 $X''$은 projective surface $Y$에서 유한 번의 blowup으로 얻어지고, 따라서 projective이다. 

한편 $X''$은 $X$에서 유한 번의 blowup으로 얻어진다. 그러므로 $\pi:\widetilde{X}\rightarrow X$가 점 $p$의 blowup이고 $\widetilde{X}$가 projective일 때 $X$가 projective임을 보이면 충분하다. Exceptional curve $E\subset\widetilde{X}$에 [§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="96te7" }를 적용하여 얻은 smooth projective surface로의 contraction을 $f:\widetilde{X}\rightarrow X_1$이라 하자. $X\setminus\{p\}\cong\widetilde{X}\setminus E\cong X_1\setminus\{f(E)\}$는 homeomorphism $X\cong X_1$로 확장되고, Hartogs의 정리에 의하여 이는 biholomorphism이다. 
:::

3에서 1로 가는 방향은 차원이 $2$라는 것에 의존한다. $3$차원에서는 algebraic dimension이 $3$이지만 projective가 아닌 compact complex manifold가 존재한다. [정리 4](#thm4){: data-lid="yko0a" }에 의하여, projective가 아닌 complex surface 위의 모든 line bundle $L$은 $L^2\leq0$을 만족한다. 이 부등식 하나로부터 $a(X)=1$인 surface의 구조를 얻는다. 

::: 정리 5
$X$를 $a(X)=1$인 complex surface라 하자. 

1. 전사이고 모든 fiber가 connected인 holomorphic map $\varphi:X\rightarrow B$가 존재하여 $B$는 compact Riemann surface이고 $\mathcal{M}(X)=\varphi^\ast\mathcal{M}(B)$이며, general fiber는 genus $1$인 smooth curve이다. 
2. $X$의 모든 irreducible curve는 $\varphi$의 어떤 fiber에 포함된다. 
:::
::: 증명
1. [보조정리 3](#lem3){: data-lid="epkms" }의 증명의 $L$은 $L^2\geq0$을 만족하고, [정리 4](#thm4){: data-lid="bvfc7" }에 의하여 $L^2\leq0$이다. 따라서 $L^2=0$이고 $s_0,s_1$은 base point를 갖지 않으므로 $X'=X$이다. $\varphi$의 critical point들은 analytic subset을 이루고 그 각각의 connected component에서 $\varphi$는 상수이므로, 유한개를 제외한 fiber는 smooth이고 connected이다. $F$를 그 가운데 하나라 하면 $F^2=0$이다. 모든 $n$에 대하여

   $$(\pm K_X+nF)^2=K_X^2\pm2n(K_X\cdot F)\leq0$$

   이므로 $K_X\cdot F=0$이다. 따라서 $2g(F)-2=0$이다. 

2. Irreducible curve $C$가 어떤 fiber에도 포함되지 않으면 $C\cdot F>0$이고, 충분히 큰 $n$에 대하여 $(C+nF)^2=C^2+2n(C\cdot F)>0$이므로 [정리 4](#thm4){: data-lid="32863" }에 모순이다. 
:::

이와 같이 general fiber가 genus $1$인 smooth curve이고 모든 fiber가 connected인 전사 holomorphic map을 이 글에서도 *elliptic fibration*이라 부른다. Projective surface도 elliptic fibration을 가질 수 있지만, 그 때에는 fiber에 포함되지 않는 curve도 있다. $a(X)=0$이면 상수가 아닌 meromorphic function이 없고, 이 때 $X$는 유한개의 curve만을 갖는다. 

::: 명제 6
$X$가 $a(X)=0$인 complex surface이면 $X$의 irreducible curve의 개수는 $h^{1,1}(X)+2$ 이하이다. 
:::
::: 증명
$X$ 위의 meromorphic $1$-form들의 공간의 차원이 $2$ 이하임을 먼저 보인다. $\psi_1\wedge\psi_2\neq0$인 $\psi_1,\psi_2$가 있으면, 임의의 meromorphic $1$-form $\psi$는 $\psi=h_1\psi_1+h_2\psi_2$로 적히고 $h_1,h_2$는 $\psi\wedge\psi_2$나 $\psi_1\wedge\psi$를 $\psi_1\wedge\psi_2$로 나눈 것이므로 meromorphic function, 곧 상수이다. 모든 두 원소의 wedge product가 $0$이면 두 원소의 비가 상수이므로 이 공간은 $1$차원 이하이다. 

$C_1,\ldots,C_n$을 서로 다른 irreducible curve라 하고, open cover $\{U_\alpha\}$ 위에서 $C_i$의 local equation을 $f_\alpha^i$, $g_{\alpha\beta}^i=f_\alpha^i/f_\beta^i$라 하자. $\operatorname{dlog}g_{\alpha\beta}^i$는 $H^1(X,\Omega_X^1)$의 원소 $\gamma_i$를 정의한다. $c=(c_1,\ldots,c_n)\in\mathbb{C}^n$이 $\sum_ic_i\gamma_i=0$을 만족하면, 필요하면 cover를 세분하여 $\sum_ic_i\operatorname{dlog}g_{\alpha\beta}^i=\theta_\beta-\theta_\alpha$인 $\theta_\alpha\in\Omega_X^1(U_\alpha)$가 존재한다. 이 때

$$\psi_c=\sum_ic_i\operatorname{dlog}f_\alpha^i+\theta_\alpha$$

는 $X$ 전체에서 정의된 meromorphic $1$-form이고, $C_i$의 general point의 근방에서 $C_i$를 따른 residue는 $c_i$이다. 따라서 이러한 $c$들의 공간의 basis를 택하면 해당하는 $\psi_c$들은 linearly independent이고, 그 차원은 $2$ 이하이다. $c\mapsto\sum_ic_i\gamma_i$의 image의 차원은 $h^{1,1}(X)$ 이하이므로 $n\leq h^{1,1}(X)+2$이다. 
:::

## 첫째 Betti number와 Hodge number

$X$가 Kähler이면 [\[복소기하학\] §Hodge 이론, ⁋정리 9](/ko/math/complex_geometry/hodge_theory#thm9){: data-lid="ifuiz" }에 의하여 $b_1(X)=2h^{0,1}(X)$이다. Kähler가 아닌 compact complex manifold에서 cohomology와 $H^q(X,\Omega_X^p)$를 비교하는 것은 holomorphic de Rham complex의 resolution $0\rightarrow\mathbb{C}\rightarrow\mathcal{O}_X\rightarrow\Omega_X^1\rightarrow\Omega_X^2\rightarrow0$이 주는 *Fröhlicher spectral sequence*

$$E_1^{p,q}=H^q(X,\Omega_X^p)\quad\Rightarrow\quad H^{p+q}(X,\mathbb{C})$$

이다. 일반적으로 이는 $E_1$에서 퇴화하지 않으며, holomorphic form이 closed일 필요도 없다. 그러나 complex surface에서는 Kähler가 아니어도 이 spectral sequence가 $E_1$에서 퇴화하고, Hodge symmetry가 어긋나는 정도도 많아야 $1$이다. 이를 보이는 데에는 Noether formula와 함께 Hirzebruch의 signature 정리를 사용한다. $H^2(X,\mathbb{R})$의 intersection form의 signature를 $(b^+,b^-)$라 하면 이는 $K_X^2-2e(X)=3(b^+-b^-)$이다. ([\[복소기하학\] §거의 복소구조](/ko/math/complex_geometry/almost_complex_structures){: data-lid="5nd4j" })

::: 정리 7
$X$를 complex surface라 하자. 

1. $X$ 위의 모든 holomorphic $1$-form은 closed이고, $H^0(X,\Omega_X^1)\oplus\overline{H^0(X,\Omega_X^1)}\rightarrow H^1(X,\mathbb{C})$는 단사이다. 
2. $b_1(X)=h^{1,0}(X)+h^{0,1}(X)$이고, 다음 중 정확히 하나가 성립한다. 
   - $b_1(X)$는 짝수이고 $h^{0,1}(X)=h^{1,0}(X)$, $b^+=2p_g(X)+1$이다. 
   - $b_1(X)$는 홀수이고 $h^{0,1}(X)=h^{1,0}(X)+1$, $b^+=2p_g(X)$이다. 
3. Fröhlicher spectral sequence는 $E_1$에서 퇴화한다. 즉 모든 $k$에 대하여 $b_k(X)=\sum_{p+q=k}h^{p,q}(X)$이다. 
:::
::: 증명
1. $\eta$가 holomorphic $1$-form이면 $\dd{\eta}$는 holomorphic $2$-form이고, Stokes의 정리에 의하여

   $$\int_X\dd{\eta}\wedge\overline{\dd{\eta}}=\int_X\dd{(\eta\wedge\overline{\dd{\eta}})}=0$$

   이다. Holomorphic $2$-form $\zeta$에 대하여 $\zeta\wedge\bar{\zeta}$는 $0$ 이상의 volume form이고 $\zeta$의 zero에서만 $0$이므로 $\dd{\eta}=0$이다. $\eta,\zeta$가 holomorphic $1$-form이고 $\eta+\bar{\zeta}=\dd{f}$라 하자. 그럼 $\partial f=\eta$이므로 $\bar{\partial}\partial f=0$이고, $f$의 실수부와 허수부는 pluriharmonic function이다. $X$는 compact이므로 maximum principle에 의하여 $f$는 상수이고 $\eta=\zeta=0$이다. 

2. $h^{1,0}=h^{1,0}(X)$, $h^{0,1}=h^{0,1}(X)$, $p_g=p_g(X)$로 적자. Closed인 holomorphic $1$-form들의 sheaf를 $\mathcal{Z}$라 하면 $0\rightarrow\mathbb{C}\rightarrow\mathcal{O}_X\rightarrow\mathcal{Z}\rightarrow0$은 exact이고, 1에 의하여 $H^0(X,\mathcal{Z})=H^0(X,\Omega_X^1)$이다. 따라서 exact sequence

   $$0\rightarrow H^0(X,\Omega_X^1)\rightarrow H^1(X,\mathbb{C})\rightarrow H^1(X,\mathcal{O}_X)$$

   를 얻는다. 이로부터 $b_1\leq h^{1,0}+h^{0,1}$이고, 1로부터 $2h^{1,0}\leq b_1$이므로

   $$2h^{1,0}\leq b_1\leq h^{1,0}+h^{0,1}\leq2h^{0,1}\tag{2}$$

   이다. Noether formula $12\rchi(\mathcal{O}_X)=K_X^2+e(X)$와 signature 정리에서 $K_X^2$을 소거하고 $e(X)=2-2b_1+b^++b^-$를 대입하면 $4(1-h^{0,1}+p_g)=2b^++2-2b_1$이고, 이를 정리하면

   $$(b^+-2p_g)+(2h^{0,1}-b_1)=1\tag{3}$$

   이다. $0\neq\zeta\in H^0(X,K_X)$에 대하여 $(\zeta+\bar{\zeta})^2=2\int_X\zeta\wedge\bar{\zeta}>0$이므로 $\zeta\mapsto[\zeta+\bar{\zeta}]$의 image는 $H^2(X,\mathbb{R})$의 $2p_g$차원 positive definite subspace이고, $b^+\geq2p_g$이다. 따라서 식 (3)의 두 항은 모두 $0$ 이상의 정수이고, 하나는 $0$, 다른 하나는 $1$이다. $b_1=2h^{0,1}$이면 식 (2)의 부등식들이 모두 등식이므로 $h^{1,0}=h^{0,1}$이다. $b_1=2h^{0,1}-1$이면 식 (2)의 첫째 부등식으로부터 $h^{1,0}\leq h^{0,1}-1$, 둘째 부등식으로부터 $h^{1,0}\geq h^{0,1}-1$이다. 어느 경우에나 $b_1=h^{1,0}+h^{0,1}$이다. 

3. $k=0,4$일 때에는 자명하고, $k=1$일 때는 2에서 보았다. Serre duality에 의하여 $h^{2,1}=h^{0,1}$, $h^{1,2}=h^{1,0}$이므로 $k=3$일 때도 성립한다. Spectral sequence의 각 단계에서 Euler characteristic은 보존되므로 $e(X)=\sum_{p,q}(-1)^{p+q}h^{p,q}$이고, 따라서 $k=2$일 때도 성립한다. $E_\infty$의 차원이 $E_1$의 차원과 같으므로 모든 differential은 $0$이다. 
:::

이로부터 $q(X)=h^{0,1}(X)$와 $p_g(X)$는 $b_1(X)$와 $b^+$로 결정된다. 특히 이들은 orientation을 준 $4$-manifold로서의 $X$의 불변량이다. $b_1(X)$가 짝수이면 $X$의 Hodge number는 Kähler surface의 Hodge number가 만족하는 관계를 모두 만족한다. 이 경우 실제로 Kähler metric이 존재한다. 

::: 정리 8 (Siu, Buchdahl, Lamari)
Complex surface $X$가 Kähler metric을 갖는 것은 $b_1(X)$가 짝수인 것과 동치이다. 
:::

$X$가 Kähler이면 $b_1(X)$가 짝수라는 것은 위에서 보았다. 반대 방향은 증명 없이 받아들인다. 처음의 증명은 분류를 거친 것으로, elliptic surface에 대한 Miyaoka의 결과와 모든 K3 surface가 Kähler라는 Siu의 정리로 완성되었다. 이후 Buchdahl과 Lamari가 분류를 사용하지 않는 증명을 각각 주었다. 아래에서 분류에 대해 증명하는 것들은 이 정리를 사용하지 않는다. 

::: 따름정리 9
$X$를 complex surface라 하자. 

1. $b_1(X)$가 짝수이고 $p_g(X)=0$이면 $X$는 projective이다. 
2. $b_1(X)$가 홀수이면 $X$ 위의 모든 line bundle $L$은 $L^2\leq0$을 만족하고, $L^2=0$인 것은 $c_1(L)$이 torsion인 것과 동치이다. 특히 $X$는 projective가 아니다. 
:::
::: 증명
1. [정리 7](#thm7){: data-lid="5g844" }에 의하여 $b^+=1$이다. $H^2(X,\mathbb{Q})$는 $H^2(X,\mathbb{R})$에서 dense하므로 $x^2>0$인 $x\in H^2(X,\mathbb{Z})$가 존재한다. $H^2(X,\mathcal{O}_X)=0$이므로 exponential sequence에 의하여 $x=c_1(L)$인 line bundle $L$이 존재하고, [정리 4](#thm4){: data-lid="w7kyd" }를 적용하면 된다. 

2. $L$ 위의 Hermitian metric의 curvature는 $(1,1)$-form이므로 $c_1(L)$의 $H^2(X,\mathbb{R})$에서의 image는 $\zeta\in H^0(X,K_X)$에 대한 $[\zeta+\bar{\zeta}]$들과 orthogonal이다. [정리 7](#thm7){: data-lid="lcnjg" }에 의하여 이들은 $b^+$차원의 positive definite subspace를 이루므로, 그 orthogonal complement는 negative definite이다. 
:::

$X$가 $h^{0,1}(X)=0$과 $P_2(X)=h^0(X,2K_X)=0$을 만족하면 $b_1(X)=0$이고 $p_g(X)=0$이므로 [따름정리 9](#cor9){: data-lid="bf5i1" }에 의하여 $X$는 projective이다. 즉 [§Castelnuovo의 rationality 판정법, ⁋정리 3](/ko/math/algebraic_surfaces/castelnuovo_rationality#thm3){: data-lid="2xbgr" }에서 projective라는 가정은 뺄 수 있다. 

Complex surface $X$ 위의 $(-1)$-curve는 blowup의 exceptional curve로서 contract할 수 있고 그 결과는 다시 complex surface이다. 이는 Grauert의 결과로, [§Castelnuovo의 contraction 정리, ⁋정리 5](/ko/math/algebraic_surfaces/castelnuovo_contraction#thm5){: data-lid="bdszh" }를 projective가 아닌 경우로 확장한 것이며 우리는 이를 받아들인다. Contraction마다 $b_2$가 $1$만큼 작아지므로 모든 complex surface는 $(-1)$-curve를 갖지 않는 surface에서 유한 번의 blowup으로 얻어진다. $(-1)$-curve를 갖지 않는 complex surface를 *minimal*이라 한다. Kodaira dimension $\kappa(X)$는 $P_n(X)=h^0(X,nK_X)$로부터 projective인 경우와 같이 정의하며, 이는 bimeromorphic 불변량이다. $P_m(X)\geq1$인 $m$이 있으면 $mK_X\sim D$인 effective divisor $D$가 있고, $P_n(X)\geq1$인 $n$에 대하여 $P_n(X)\leq P_{nm}(X)=h^0(X,\mathcal{O}_X(nD))$이다. 따라서 [명제 2](#prop2){: data-lid="gry82" }와 [보조정리 3](#lem3){: data-lid="esqkn" }에 의하여

$$\kappa(X)\leq a(X)\tag{4}$$

이다. 특히 $\kappa(X)=2$인 complex surface는 projective이다. 

::: 명제 10
$X$를 projective가 아닌 minimal complex surface라 하자. 

1. 모든 irreducible curve $C\subset X$에 대하여 $K_X\cdot C\geq0$이다. 
2. $\kappa(X)\geq0$이면 $K_X^2=0$이다. 또 $mK_X\sim D$, $m\geq1$이고 $D$가 effective이면 $D$의 모든 component $C$에 대하여 $K_X\cdot C=0$이다. 
3. $a(X)=1$이면 모든 curve $C$에 대하여 $K_X\cdot C=0$이고, $K_X^2=0$, $e(X)=12\rchi(\mathcal{O}_X)\geq0$이다. 
:::
::: 증명
1. [정리 4](#thm4){: data-lid="09fhu" }에 의하여 $C^2\leq0$이다. $K_X\cdot C<0$이면 $-2\leq2p_a(C)-2=C^2+K_X\cdot C<0$이므로 $p_a(C)=0$이고 $C\cong\mathbb{P}^1$이며, $(C^2,K_X\cdot C)$는 $(-1,-1)$이거나 $(0,-2)$이다. 앞의 경우는 $X$가 minimal이라는 것에 모순이다. 뒤의 경우 $(nC-K_X)^2=4n+K_X^2$은 큰 $n$에 대하여 양수이므로 [정리 4](#thm4){: data-lid="f7tl5" }에 모순이다. 

2. $D=\sum_ia_iC_i$라 하면 1에 의하여 $mK_X^2=\sum_ia_i(K_X\cdot C_i)\geq0$이고, [정리 4](#thm4){: data-lid="l4iw8" }에 의하여 $K_X^2\leq0$이다. 따라서 모든 $K_X\cdot C_i$는 $0$이다. 

3. [정리 5](#thm5){: data-lid="thck9" }의 $\varphi:X\rightarrow B$를 택하자. General fiber $F$에 대하여 $K_X\cdot F=0$이므로, 각각의 fiber $\sum_im_iC_i$에 대하여 $\sum_im_i(K_X\cdot C_i)=0$이고 1에 의하여 모든 $K_X\cdot C_i=0$이다. [정리 5](#thm5){: data-lid="gz9uo" }의 둘째 결과에 의하여 이는 모든 curve에 대하여 성립한다. $\varphi_\ast\mathcal{O}_X(K_X)$는 $B$ 위의 coherent sheaf이고 그 rank는 $h^0(F,K_F)=1$이므로, 충분히 큰 degree의 divisor $A$에 대하여 $K_X+\varphi^\ast A$는 어떤 effective divisor $G$와 linearly equivalent하다. $K_X\cdot G=K_X\cdot\varphi^\ast A=0$이므로 $K_X^2=0$이고, Noether formula에 의하여 $e(X)=12\rchi(\mathcal{O}_X)$이다. 

   [§곡선 위의 fibration, ⁋정리 15](/ko/math/algebraic_surfaces/fibrations#thm15){: data-lid="ilpab" }의 증명은 위상적인 것이므로 $e(X)=\sum_pe(F_p)$이다. $Z$를 $F_p$의 support라 하면 [§곡선 위의 fibration, ⁋명제 16](/ko/math/algebraic_surfaces/fibrations#prop16){: data-lid="9x4sk" }의 증명의 첫째 계산에 의하여 $e(F_p)\geq2-2p_a(Z)$이다. $K_X\cdot Z=0$이고 [정리 4](#thm4){: data-lid="1zcj5" }에 의하여 $Z^2\leq0$이므로 $2p_a(Z)-2=Z^2\leq0$이다. 따라서 $e(F_p)\geq0$이고 $e(X)\geq0$이다. 
:::

## Hopf surface

이제 $b_1(X)$가 홀수인 예들을 만든다. 가장 간단한 것은 $\mathbb{C}^2\setminus\{0\}$을 원점으로 수축하는 automorphism이 생성하는 group으로 나누는 것이다. 

::: 정의 11
Universal covering space가 $\mathbb{C}^2\setminus\{0\}$과 biholomorphic한 complex surface를 *Hopf surface*라 부른다. $\pi_1(X)\cong\mathbb{Z}$인 것을 *primary Hopf surface*라 한다. 
:::

$0<\lvert\alpha\rvert\leq\lvert\beta\rvert<1$인 $\alpha,\beta\in\mathbb{C}$에 대하여 $\gamma(z_1,z_2)=(\alpha z_1,\beta z_2)$라 하고 $X_{\alpha,\beta}=(\mathbb{C}^2\setminus\{0\})/\langle\gamma\rangle$이라 하자. $\langle\gamma\rangle$의 작용은 자유롭고 properly discontinuous이며 quotient는 아래에서 보듯 compact이므로 $X_{\alpha,\beta}$는 primary Hopf surface이다. 증명 없이 말하자면, 모든 primary Hopf surface는 $X_{\alpha,\beta}$이거나 $\gamma$ 대신 $m\geq1$, $\lambda\neq0$에 대한 $(z_1,z_2)\mapsto(\beta^mz_1+\lambda z_2^m,\beta z_2)$를 사용한 것이라는 것이 Kodaira에 의하여 알려져 있다. 

::: 명제 12
$X=X_{\alpha,\beta}$라 하자. 

1. $X$는 $S^1\times S^3$과 diffeomorphic하다. 특히 $b_1(X)=1$, $b_2(X)=0$, $e(X)=0$이고 $X$는 Kähler metric을 갖지 않는다. 
2. $h^{0,1}(X)=1$이고 $h^{1,0}(X)=p_g(X)=h^{1,1}(X)=0$이며, $K_X^2=0$이다. 
3. 모든 $n\geq1$에 대하여 $P_n(X)=0$이다. 즉 $\kappa(X)=-\infty$이다. 
:::
::: 증명
1. $e^a=\alpha$, $e^b=\beta$인 $a,b\in\mathbb{C}$를 택하고 $\gamma^s(z_1,z_2)=(e^{sa}z_1,e^{sb}z_2)$, $s\in\mathbb{R}$이라 하자. $a,b$의 실수부는 음수이므로, 각각의 $z\neq0$에 대하여 $\lvert\gamma^s(z)\rvert$는 $s$에 대하여 감소하고 그 미분은 음수이며 $\infty$에서 $0$까지의 모든 값을 취한다. 따라서 $\mathbb{R}\times S^3\rightarrow\mathbb{C}^2\setminus\{0\}$, $(s,z)\mapsto\gamma^s(z)$는 diffeomorphism이고, 이를 통하여 $\gamma$는 $(s,z)\mapsto(s+1,z)$가 된다. Kähler form $\omega$가 있다면 $H^2(X,\mathbb{R})=0$이므로 $\omega=\dd{\theta}$이고 $\int_X\omega\wedge\omega=\int_X\dd{(\theta\wedge\omega)}=0$이 되어 모순이다. 

2. $b_1(X)=1$이므로 [정리 7](#thm7){: data-lid="q7qgi" }에 의하여 $h^{0,1}(X)=1$, $h^{1,0}(X)=0$이다. $2p_g(X)=b^+\leq b_2(X)=0$이고 $h^{1,1}(X)=b_2(X)-2p_g(X)=0$이다. $H^2(X,\mathbb{R})=0$이므로 $K_X^2=0$이다. 

3. $nK_X$의 section은 $\mathbb{C}^2\setminus\{0\}$ 위의 $g(z)(\dd{z_1}\wedge\dd{z_2})^{\otimes n}$ 가운데 $\gamma$-invariant인 것이다. Hartogs의 정리에 의하여 $g$는 $\mathbb{C}^2$ 전체에서 holomorphic이고, $\gamma$-invariant라는 것은 $(\alpha\beta)^ng(\alpha z_1,\beta z_2)=g(z_1,z_2)$라는 것이다. $z_1^iz_2^j$의 계수에는 $\alpha^{i+n}\beta^{j+n}\neq1$이 곱해지므로 $g=0$이다. 
:::

$X_{\alpha,\beta}$의 curve와 meromorphic function은 $\alpha^k=\beta^l$ 꼴의 관계에 의하여 결정된다. $R=\{(k,l)\in\mathbb{Z}^2\mid\alpha^k=\beta^l\}$이라 하자. $(k,l)\in R$이면 $k\log\lvert\alpha\rvert=l\log\lvert\beta\rvert$이고 두 $\log$는 모두 음수이므로, $R$은 $0$이거나 $k,l\geq1$인 원소 $(k,l)$ 하나로 생성된다. $k$와 $l$은 서로소가 아닐 수 있다. 가령 $\alpha=1/2$, $\beta=-1/2$이면 $R$은 $(2,2)$로 생성된다. 

::: 정리 13
$X=X_{\alpha,\beta}$라 하고, $z_1=0$과 $z_2=0$의 image를 각각 $C_1,C_2$라 하자. $C_1$과 $C_2$는 서로 만나지 않는 smooth 타원곡선이다. 

1. $R=0$이면 $X$의 irreducible curve는 $C_1$과 $C_2$뿐이고 $a(X)=0$이다. 
2. $R$이 $(k,l)$, $k,l\geq1$로 생성되면 $\varphi=(z_1^k:z_2^l):X\rightarrow\mathbb{P}^1$은 elliptic fibration이고 $\mathcal{M}(X)=\mathbb{C}(z_1^k/z_2^l)$이다. 특히 $a(X)=1$이다. $\varphi$의 fiber 가운데 $\varphi^\ast(0)=kC_1$, $\varphi^\ast(\infty)=lC_2$이고, 나머지 fiber는 모두 smooth 타원곡선이다. 
:::
::: 증명
$C_1\cong\mathbb{C}^\times/\langle\beta\rangle$, $C_2\cong\mathbb{C}^\times/\langle\alpha\rangle$이므로 이들은 타원곡선이다. $p:\mathbb{C}^2\setminus\{0\}\rightarrow X$를 quotient map이라 하자. 

**Divisor의 방정식.** $D$를 $X$ 위의 effective divisor라 하자. Remmert–Stein 정리에 의하여 $p^\ast D$의 closure는 $\mathbb{C}^2$ 위의 effective divisor이고, $\mathbb{C}^2$ 위의 divisor는 principal이므로 이는 어떤 holomorphic function $f$의 divisor이다. $p^\ast D$가 $\gamma$-invariant이므로 $f\circ\gamma=uf$이고 $u$는 $\mathbb{C}^2$에서 $0$이 되지 않는 holomorphic function이다. $u=c_0e^h$, $h(0)=0$으로 적자. $z$가 compact set에 속할 때 $h(\gamma^n(z))=O(\lvert\beta\rvert^n)$이므로 $g=-\sum_{n\geq0}h\circ\gamma^n$은 수렴하고 $g\circ\gamma-g=h$를 만족한다. $f$를 $fe^{-g}$로 바꾸면

$$f\circ\gamma=c_0f\tag{5}$$

라 할 수 있다. $f=\sum a_{ij}z_1^iz_2^j$로 전개하면 $a_{ij}\neq0$인 $(i,j)$는 $\alpha^i\beta^j=c_0$을 만족한다. 이러한 $(i,j)$ 두 개의 차이는 $(k,l)\in R$에 대한 $(k,-l)$ 꼴이다. 

**Meromorphic function.** $0\neq h\in\mathcal{M}(X)$라 하고, $h$의 zero divisor와 pole divisor에 대하여 식 (5)를 만족하는 함수를 각각 $f_0,f_\infty$, 그 상수를 $c_0,c_\infty$라 하자. $v=(h\circ p)f_\infty/f_0$은 $\mathbb{C}^2\setminus\{0\}$에서 $0$이 되지 않는 holomorphic function이고, Hartogs의 정리에 의하여 $\mathbb{C}^2$로 확장되며 $v(0)\neq0$이다. $v\circ\gamma=(c_\infty/c_0)v$이므로 원점에서의 값을 비교하면 $c_0=c_\infty$이고, $v(z)=v(\gamma^n(z))\rightarrow v(0)$이므로 $v$는 상수이다. 즉 $h\circ p$는 $f_0/f_\infty$의 상수배이다. 

1. $R=0$이면 식 (5)를 만족하는 $f$는 monomial 하나의 상수배이므로 $D$는 $C_1$과 $C_2$의 일차결합이다. 또 $c_0=c_\infty$이면 $f_0$과 $f_\infty$는 같은 monomial의 상수배이므로 $h$는 상수이다. 

2. $\alpha^i\beta^j=c_0$, $i,j\geq0$인 $(i,j)$들은 어떤 $(i_0,j_0)$과 $N\geq0$에 대하여 $(i_0+mk,j_0+(N-m)l)$, $0\leq m\leq N$ 전체이다. 따라서 식 (5)를 만족하는 $f$는 $z_1^{i_0}z_2^{j_0}$과, $z_1^k$과 $z_2^l$의 $N$차 homogeneous polynomial의 곱이다. $f_0$과 $f_\infty$에서 $(i_0,j_0)$과 $N$이 같으므로 $h\circ p$는 $z_1^k/z_2^l$의 유리함수이고, 거꾸로 $z_1^k/z_2^l$은 $\gamma$-invariant이다. 

   $\varphi$는 $X$ 전체에서 정의되고, $\varphi^\ast(0)$과 $\varphi^\ast(\infty)$는 진술과 같다. $c\neq0,\infty$일 때 $\{z_1^k=cz_2^l\}$은 $\mathbb{C}^2\setminus\{0\}$의 smooth curve이다. $d=\gcd(k,l)$, $k=dk'$, $l=dl'$이라 하고 $w=z_1^{k'}/z_2^{l'}$이라 하면 이 curve는 $w^d=c$인 $w$의 값마다 하나씩 $d$개의 component를 갖고, 각각은 $t\mapsto(a_1t^{l'},a_2t^{k'})$에 의하여 $\mathbb{C}^\times$와 isomorphic하다. $\gamma$는 $w$에 $\xi=\alpha^{k'}\beta^{-l'}$을 곱하고, $R$이 $(k,l)$로 생성되므로 $\xi$는 $1$의 primitive $d$-th root이다. 따라서 $\gamma$는 component들을 transitive하게 옮기고, fiber는 한 component를 $\gamma^d$로 나눈 것이다. $\gamma^d$는 $t$에 절댓값이 $1$보다 작은 상수를 곱하므로 fiber는 smooth 타원곡선이다. 
:::

$X_{\alpha,\beta}$ 위의 $2$-form $\dd{z_1}\wedge\dd{z_2}/(z_1z_2)$은 $\gamma$-invariant이므로 $K_X\sim-C_1-C_2$이다. $R$이 $(k,l)$로 생성되면 $kC_1$과 $lC_2$는 fiber이므로 이는 $K_X\sim\varphi^\ast K_{\mathbb{P}^1}+(k-1)C_1+(l-1)C_2$로도 적을 수 있다. 이는 [§Canonical bundle 공식과 Kodaira dimension 1, ⁋정리 1](/ko/math/algebraic_surfaces/canonical_bundle_formula#thm1){: data-lid="6e0kv" }에서 $\rchi(\mathcal{O}_X)=0$이고 multiple fiber의 multiplicity가 $k,l$인 경우의 식과 같은 꼴이다. $R\neq0$인 $(\alpha,\beta)$들과 $R=0$인 $(\alpha,\beta)$들은 모두 dense하므로, algebraic dimension은 surface의 family 안에서 연속적으로 변하지 않는다. 

## 타원곡선 bundle과 Kodaira surface

$X_{\alpha,\alpha}$는 $(z_1:z_2)$에 의하여 $\mathbb{P}^1$ 위의 fiber bundle이고, $\mathbb{C}^2\setminus\{0\}$은 $\mathcal{O}_{\mathbb{P}^1}(-1)$에서 zero section을 제외한 것이다. 같은 구성을 임의의 compact Riemann surface 위에서 할 수 있다. 

::: 명제 14
$B$를 genus $g$인 compact Riemann surface, $L$을 degree가 $0$이 아닌 $B$ 위의 line bundle, $0<\lvert\alpha\rvert<1$이라 하자. $L$의 total space에서 zero section을 뺀 $L^\times$를 $v\mapsto\alpha v$가 생성하는 group으로 나눈 것을 $X$라 하자. 그럼 $X$는 complex surface이고, projection $\varphi:X\rightarrow B$는 $\mathbb{C}^\times/\langle\alpha\rangle$을 fiber로 갖는 fiber bundle이며 다음이 성립한다. 

1. $K_X\cong\varphi^\ast K_B$이고, 모든 $n\geq1$에 대하여 $P_n(X)=P_n(B)$, 따라서 $\kappa(X)=\kappa(B)$이다. 
2. $b_1(X)=2g+1$, $b_2(X)=4g$, $e(X)=0$이고 $h^{1,0}(X)=p_g(X)=g$, $h^{0,1}(X)=g+1$이다. 
3. $X$는 Kähler가 아니고 $a(X)=1$이다. 
:::
::: 증명
$X$가 fiber bundle이라는 것은 $L$의 local trivialization에서 자명하고, base와 fiber가 compact이므로 $X$도 compact이다. 

1. Local trivialization에서의 fiber의 좌표를 $v_i$라 하면 $v_i=g_{ij}v_j$이고 $\dd{v_i}/v_i=\dd{v_j}/v_j+\dd{g_{ij}}/g_{ij}$이다. $g_{ij}$는 $B$ 위의 함수이므로, $B$의 local coordinate $t$에 대하여 $\dd{t}\wedge\dd{v_i}/v_i$는 trivialization에 의존하지 않고, $v\mapsto\alpha v$에 의하여 보존된다. 이는 isomorphism $\varphi^\ast K_B\cong K_X$를 준다. $\varphi_\ast\mathcal{O}_X=\mathcal{O}_B$이므로 $H^0(X,nK_X)=H^0(B,nK_B)$이다. 

2. $L$ 위의 Hermitian metric을 택하고 $S\subset L$을 길이가 $1$인 벡터들의 $S^1$-bundle이라 하자. $e^a=\alpha$라 하면 $(s,v)\mapsto e^{sa}v$는 diffeomorphism $\mathbb{R}\times S\cong L^\times$를 주고, 따라서 $X$는 $S^1\times S$와 diffeomorphic하다. $\deg L\neq0$이므로 Gysin sequence에 의하여 $b_1(S)=b_1(B)=2g$이고, $b_1(X)=2g+1$이다. $e(X)=0$이므로 $b_2(X)=2b_1(X)-2=4g$이다. 1에 의하여 $p_g(X)=g$이고, 나머지는 [정리 7](#thm7){: data-lid="zgqwu" }에서 나온다. 

3. $b_1(X)$가 홀수이므로 $X$는 Kähler가 아니다. [따름정리 9](#cor9){: data-lid="wwm0o" }와 [정리 4](#thm4){: data-lid="dfeuy" }에 의하여 $a(X)\leq1$이고, $B$ 위의 meromorphic function의 pullback이 있으므로 $a(X)=1$이다. 
:::

$b_1(X)$가 홀수이므로 [따름정리 9](#cor9){: data-lid="47bhh" }에 의하여 $\varphi$의 fiber의 class는 $H^2(X,\mathbb{Z})$에서 torsion이다. Projective surface에서 curve의 class는 결코 torsion이 아니다. $g=0$이면 $X$는 Hopf surface이고 $g\geq2$이면 $\kappa(X)=1$이다. $g=1$이면 $\kappa(X)=0$이지만, $b_1(X)=3$이므로 이는 [§Kodaira dimension 0인 곡면, ⁋정리 12](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm12){: data-lid="clfkh" }의 어느 유형과도 homeomorphic하지 않다. 

타원곡선을 fiber로 갖는 타원곡선 위의 holomorphic fiber bundle이고 $b_1(X)=3$인 complex surface를 *primary Kodaira surface*라 부르고, primary Kodaira surface를 finite unramified covering으로 갖지만 스스로는 primary Kodaira surface가 아닌 complex surface를 *secondary Kodaira surface*라 부른다. 

::: 예시 15
$(a,b)\in\mathbb{C}^2$에 대하여 $g_{a,b}(z_1,z_2)=(z_1+a,z_2+\bar{a}z_1+b)$라 하면

$$g_{a,b}\circ g_{a',b'}=g_{a+a',b+b'+\bar{a}a'}$$

이다. 따라서 $\Gamma=\{g_{a,b}\mid a,b\in\mathbb{Z}[i]\}$는 group이고, $\mathbb{C}^2$에 자유롭고 properly discontinuous하게 작용한다. $X=\mathbb{C}^2/\Gamma$라 하면 $z_1$은 $\mathbb{C}/\mathbb{Z}[i]$를 fiber로 갖는 fiber bundle $X\rightarrow\mathbb{C}/\mathbb{Z}[i]$를 정의한다. 

$[g_{a,b},g_{a',b'}]=g_{0,\bar{a}a'-a\bar{a'}}$이고 $\bar{a}a'-a\bar{a'}$은 $2i\mathbb{Z}$의 모든 값을 취하므로, $H_1(X,\mathbb{Z})=\Gamma/[\Gamma,\Gamma]\cong\mathbb{Z}^3\oplus\mathbb{Z}/2$이다. 즉 $b_1(X)=3$이고 $X$는 primary Kodaira surface이다. $\dd{z_1}\wedge\dd{z_2}$는 $\Gamma$-invariant이므로 $K_X$는 trivial이고 $p_g(X)=1$, $h^{0,1}(X)=2$, $h^{1,0}(X)=1$이다. $e(X)=0$이므로 $b_2(X)=4$이고 $h^{1,1}(X)=2$이다. 

$\sigma(z_1,z_2)=(-z_1,z_2+i/2)$라 하자. $\sigma g_{a,b}\sigma^{-1}=g_{-a,b}$이고 $\sigma^2=g_{0,i}\in\Gamma$이므로 $\sigma$는 $X$의 involution을 정의한다. $\sigma g_{a,b}$가 fixed point를 가지면 $z_1=-a/2$이고 $b=(\lvert a\rvert^2-i)/2$인데, 이 수의 허수부는 $-1/2$이므로 $\mathbb{Z}[i]$에 속하지 않는다. 따라서 $\sigma$는 $X$에 fixed point 없이 작용하고, $X'=X/\langle\sigma\rangle$은 complex surface이다. $\Gamma$-invariant인 $1$-form $\dd{z_2}-\bar{z}_1\dd{z_1}$을 $\theta$라 하면 $\dd{\theta}=\dd{z_1}\wedge\dd{\bar{z}_1}$은 순허수이므로 $\theta$의 실수부는 closed이고, $H^1(X,\mathbb{R})$은 $\dd{z_1}$의 실수부와 허수부, $\theta$의 실수부로 생성된다. $\sigma^\ast$는 이들에 각각 $-1,-1,1$로 작용하므로 $b_1(X')=1$이다. $\sigma^\ast(\dd{z_1}\wedge\dd{z_2})=-\dd{z_1}\wedge\dd{z_2}$이므로 $P_n(X')$은 $n$이 짝수일 때 $1$, 홀수일 때 $0$이고 $K_{X'}$의 order는 $2$이다. $X'$은 secondary Kodaira surface이고, $e(X')=0$이므로 $b_2(X')=0$이다. 
:::

$X'$과 Hopf surface는 모두 $b_1=1$, $b_2=0$이고 $h^{p,q}$들이 같지만, $\kappa(X')=0$이다. 이 둘은 $P_2$로 구별된다. 

## Inoue surface

[정리 13](#thm13){: data-lid="34srb" }의 Hopf surface는 $a(X)=0$인 경우에도 두 개의 타원곡선을 갖는다. Inoue는 $b_1=1$, $b_2=0$이고 curve를 전혀 갖지 않는 surface들을 만들었다. 이들의 universal covering space는 upper half-plane $\mathbb{H}$와 $\mathbb{C}$의 곱이다. 

$M=(m_{ij})\in\SL(3,\mathbb{Z})$가 하나의 실수 eigenvalue $\alpha>1$과 실수가 아닌 두 eigenvalue $\beta,\bar{\beta}$를 갖는다고 하자. $\alpha\lvert\beta\rvert^2=1$이다. $\alpha$에 대한 real eigenvector를 $(a_1,a_2,a_3)$, $\beta$에 대한 eigenvector를 $(b_1,b_2,b_3)$이라 하고, $\mathbb{H}\times\mathbb{C}$의 automorphism

$$g_0(w,z)=(\alpha w,\beta z),\qquad g_i(w,z)=(w+a_i,z+b_i)\quad(i=1,2,3)$$

이 생성하는 group을 $G_M$이라 하자. $X_M=(\mathbb{H}\times\mathbb{C})/G_M$이 *Inoue surface* 가운데 첫째 종류이고, 흔히 $S_M$으로 적는 것이다. 가령

$$M=\begin{pmatrix}0&1&0\\0&0&1\\1&1&0\end{pmatrix}$$

의 characteristic polynomial은 $\x^3-\x-1$이고, 그 해는 $\alpha=1.3247\ldots$과 실수가 아닌 켤레인 두 수이다. 각각의 해 $\lambda$에 대하여 $(1,\lambda,\lambda^2)$이 eigenvector이다. 

::: 정리 16 (Inoue)
위의 상황에서 다음이 성립한다. 

1. $X_M$은 complex surface이고 $S^1$ 위의 $(S^1)^3$-bundle이다. $b_1(X_M)=1$, $b_2(X_M)=0$이고 $X_M$은 Kähler가 아니다. 
2. 모든 $n\geq1$에 대하여 $P_n(X_M)=0$이다. 
3. $X_M$은 curve를 갖지 않는다. 특히 $a(X_M)=0$이다. 
:::
::: 증명
1. $(a_1,a_2,a_3)$과 $(b_1,b_2,b_3)$, $(\bar{b}_1,\bar{b}_2,\bar{b}_3)$은 서로 다른 eigenvalue에 대한 eigenvector이므로 linearly independent이고, 따라서 $(a_i,b_i)$, $i=1,2,3$은 $\mathbb{R}\times\mathbb{C}\cong\mathbb{R}^3$의 basis이다. 이들이 생성하는 lattice를 $\Lambda$라 하자. $\alpha a_i=\sum_jm_{ij}a_j$, $\beta b_i=\sum_jm_{ij}b_j$이므로 $g_0g_ig_0^{-1}=\prod_jg_j^{m_{ij}}$이고 $G_M=\Lambda\rtimes\langle g_0\rangle$이다. $y$를 $w$의 허수부라 하면 $\mathbb{H}\times\mathbb{C}=\mathbb{R}_{>0}\times(\mathbb{R}\times\mathbb{C})$이고, $\Lambda$는 $y$를 고정하며 둘째 성분에 translation으로 작용하고 $g_0$은 $y$에 $\alpha$를 곱한다. 따라서 $G_M$의 작용은 자유롭고 properly discontinuous이며, $\log y$는 fiber bundle $X_M\rightarrow\mathbb{R}/(\log\alpha)\mathbb{Z}$를 정의하고 그 fiber는 $(\mathbb{R}\times\mathbb{C})/\Lambda\cong(S^1)^3$이다. 

   $H_1(X_M,\mathbb{Z})\cong\mathbb{Z}\oplus\operatorname{coker}(M-I)$이고 $\det(M-I)=(\alpha-1)\lvert\beta-1\rvert^2\neq0$이므로 둘째 성분은 유한하다. 따라서 $b_1(X_M)=1$이고, $e(X_M)=0$이므로 $b_2(X_M)=0$이다. $b_2(X_M)=0$이므로 [명제 12](#prop12){: data-lid="9k8kx" }의 증명에서와 같이 $X_M$은 Kähler가 아니다. 

2. $nK_{X_M}$의 section을 $h(w,z)(\dd{w}\wedge\dd{z})^{\otimes n}$으로 적으면 $h$는 $\Lambda$-invariant인 holomorphic function이고 $(\alpha\beta)^nh\circ g_0=h$이다. $w$를 고정하자. $\{\operatorname{Im}w=y\}\times\mathbb{C}$를 $\Lambda$로 나눈 것은 compact이므로 $z\mapsto h(w,z)$는 bounded이고, Liouville의 정리에 의하여 상수이다. 즉 $h$는 $w$만의 함수이고 $h(w+a_i)=h(w)$이다. 

   $M$의 characteristic polynomial이 $\mathbb{Q}$ 위에서 reducible이면 rational root를 갖고, 이는 상수항이 $-1$인 monic integer polynomial의 해이므로 $\pm1$이다. $M$의 유일한 real eigenvalue는 $\alpha>1$이므로 이는 불가능하다. $\{r\in\mathbb{Q}^3\mid\sum_ir_ia_i=0\}$은 $\mathbb{Q}^3$ 전체가 아니고 $M$의 transpose로 보존되므로 $0$이다. 따라서 $a_1,a_2,a_3$은 $\mathbb{Q}$ 위에서 linearly independent이고, 이들이 생성하는 $\mathbb{R}$의 subgroup은 dense하다. 그러므로 $h$는 모든 real translation에 의하여 보존되고, holomorphic이므로 상수이다. $\lvert\alpha\beta\rvert=\sqrt{\alpha}>1$이므로 $(\alpha\beta)^nh=h$에서 $h=0$이다. 

3. $C\subset X_M$을 irreducible curve라 하자. $g_0$은 $\dd{\bar{w}}$와 $\operatorname{Im}w$에 모두 $\alpha$를 곱하고 $g_1,g_2,g_3$은 이들을 보존한다. 따라서 $\dd{\bar{w}}/\operatorname{Im}w$는 $X_M$ 위의 $1$-form이고, 직접 계산하면

   $$\dd{\left(\frac{2\dd{\bar{w}}}{\operatorname{Im}w}\right)}=\frac{i\dd{w}\wedge\dd{\bar{w}}}{(\operatorname{Im}w)^2}\tag{6}$$

   이다. 우변을 $\omega_0$이라 하면 이는 exact이므로 $C$의 normalization 위에서 적분하면 $0$이다. 한편 $\omega_0$을 holomorphic curve로 당긴 것은 $0$ 이상이고 $\dd{w}$의 pullback이 $0$인 점에서만 $0$이다. 따라서 $\dd{w}$의 $C$로의 pullback은 $0$이고, $C$의 $\mathbb{H}\times\mathbb{C}$에서의 preimage $\widetilde{C}$의 각각의 component는 어떤 $w_0$에 대한 $\{w_0\}\times\mathbb{C}$이다. $\widetilde{C}$는 $\Lambda$로 보존되고 closed이므로, 2에서 본 dense하다는 성질에 의하여 $\{\operatorname{Im}w=\operatorname{Im}w_0\}\times\mathbb{C}$를 포함한다. 이는 실수 차원이 $3$이므로 $\widetilde{C}$가 $1$차원 analytic subset이라는 것에 모순이다. 

   상수가 아닌 meromorphic function이 있으면 그 pole들의 divisor는 $0$이 아니다. Curve가 없으므로 이는 불가능하고 $a(X_M)=0$이다. 
:::

Inoue는 이와 함께 $\mathbb{H}\times\mathbb{C}$를 다른 affine transformation들의 group으로 나눈 두 family $S^{(+)}$와 $S^{(-)}$를 만들었다. 이들도 $b_1=1$, $b_2=0$이고 curve를 갖지 않으며, $X_M$과 함께 *Inoue surface*라 불린다. 

## Projective가 아닌 복소토러스와 K3 surface

지금까지의 예는 모두 $b_1$이 홀수였다. $b_1$이 짝수이면서 projective가 아닌 surface는 projective surface를 변형하여 얻을 수 있다. $2$차원 복소토러스 가운데 projective가 아닌 것이 있다는 것은 [\[복소기하학\] §Kodaira 매장정리, ⁋예시 14](/ko/math/complex_geometry/kodaira_embedding_theorem#ex14){: data-lid="sty4n" }에서 보았고, 여기에서는 algebraic dimension까지 계산한다. $\operatorname{NS}(X)$는 $c_1:\Pic(X)\rightarrow H^2(X,\mathbb{Z})$의 image이다. 

::: 예시 17
$\tau=(\tau_{jk})$를 $\det(\operatorname{Im}\tau)\neq0$인 $2\times2$ matrix, $\Lambda\subset\mathbb{C}^2$를 두 표준단위벡터와 $\tau$의 두 열이 생성하는 lattice라 하고, $T=\mathbb{C}^2/\Lambda$라 하자. $x_1,\ldots,x_4$를 이 basis에 대한 $\mathbb{R}$-linear coordinate라 하면 $\dd{z_j}=\dd{x_j}+\tau_{j1}\dd{x_3}+\tau_{j2}\dd{x_4}$이므로, $\dd{x_i}\wedge\dd{x_j}$를 $\dd{x_{ij}}$로 적으면

$$\dd{z_1}\wedge\dd{z_2}=\dd{x_{12}}+\tau_{21}\dd{x_{13}}+\tau_{22}\dd{x_{14}}-\tau_{11}\dd{x_{23}}-\tau_{12}\dd{x_{24}}+(\det\tau)\dd{x_{34}}$$

이다. $\operatorname{NS}(T)$는 $H^2(T,\mathbb{Z})\cong\mathbb{Z}^6$에서 이 class와 orthogonal인 원소들의 집합이므로, $\operatorname{NS}(T)$의 rank는 $6$에서 여섯 수 $1,\tau_{11},\tau_{12},\tau_{21},\tau_{22},\det\tau$가 생성하는 $\mathbb{Q}$-벡터공간의 차원을 뺀 것이다. 

네 $\tau_{jk}$가 $\mathbb{Q}$ 위에서 algebraically independent이면 여섯 수는 $\mathbb{Q}$ 위에서 linearly independent이고 $\operatorname{NS}(T)=0$이다. $T$는 Kähler이므로 ([\[복소기하학\] §Kähler manifold, ⁋예시 7](/ko/math/complex_geometry/kahler_manifolds#ex7){: data-lid="fe04f" }) curve $C$의 class는 Kähler class와 양수로 만나고, 따라서 $0$이 아니다. 그러므로 $T$는 curve를 갖지 않고 $a(T)=0$이다. 

$\tau_{21}=0$이고 나머지 셋이 algebraically independent이면 $z_2$는 $T$에서 타원곡선 $\mathbb{C}/(\mathbb{Z}+\mathbb{Z}\tau_{22})$로의 전사 homomorphism을 정의하므로 $a(T)\geq1$이다. 여섯 수가 생성하는 공간은 $1,\tau_{11},\tau_{12},\tau_{22},\tau_{11}\tau_{22}$를 basis로 가지므로 $\operatorname{NS}(T)$의 rank는 $1$이고, 이 homomorphism의 fiber $F$의 class의 유리수배로 이루어진다. $F^2=0$이므로 모든 line bundle $L$은 $L^2=0$을 만족하고, [정리 4](#thm4){: data-lid="qlguh" }에 의하여 $a(T)=1$이다. 이 때 모든 curve는 $F$의 translation들의 합집합이다. 
:::

::: 예시 18
[§K3 surface의 lattice와 period, ⁋정리 15](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm15){: data-lid="z1tum" }에 의하여 $\operatorname{NS}(X)=0$인 K3 surface $X$가 존재한다. $X$는 Kähler이므로 curve를 갖지 않고 $a(X)=0$이다. 

$a(X)=1$인 K3 surface도 존재한다. K3 lattice $\Lambda$의 primitive element $u\neq0$, $u^2=0$을 택하고, period domain $\Omega$의 점 가운데 $w\cdot u=0$인 $[w]$들의 집합을 $\Omega_u$라 하자. $u$의 orthogonal complement $u^\perp\otimes\mathbb{R}$은 $2$차원 positive definite subspace를 포함하므로 $\Omega_u$는 공집합이 아니고, $\mathbb{P}(u^\perp\otimes\mathbb{C})\cong\mathbb{P}^{20}$ 안의 rank $20$인 irreducible quadric의 open subset이다. $x\in\Lambda$가 $u$의 배수가 아니면 $x$는 $u^\perp$ 전체와 orthogonal이지 않으므로 $\{[w]\in\Omega_u\mid w\cdot x=0\}$은 interior가 없는 closed subset이다. 이러한 $x$는 countable개이므로, Baire category 정리에 의하여 $w^\perp\cap\Lambda=\mathbb{Z}u$인 $[w]\in\Omega_u$가 존재한다. [§K3 surface의 lattice와 period, ⁋정리 13](/ko/math/algebraic_surfaces/k3_lattices_and_periods#thm13){: data-lid="gv918" }에 의하여 이를 period point로 갖는 K3 surface $X$가 존재하고, $\operatorname{NS}(X)=\mathbb{Z}u$이다. 

모든 line bundle $L$이 $L^2=0$을 만족하므로 $a(X)\leq1$이다. $u=c_1(L)$이라 하면 Riemann–Roch 정리에 의하여 $h^0(X,L)+h^0(X,L^\vee)\geq2$이다. $L$이 trivial이 아니므로 둘 중 하나는 $0$이고, 다른 하나는 $2$ 이상이다. 두 section의 비는 상수가 아닌 meromorphic function이므로 $a(X)=1$이다. [정리 5](#thm5){: data-lid="xasot" }에 의하여 $X$는 elliptic fibration을 갖고 모든 curve는 그 fiber의 component이다. 
:::

## Enriques–Kodaira 분류

이제 projective가 아닌 minimal complex surface를 Kodaira dimension에 따라 나눈다. 식 (4)에 의하여 $\kappa(X)\leq1$이고, $\kappa(X)=1$이면 $a(X)=1$이므로 [정리 5](#thm5){: data-lid="9cwmm" }에 의하여 $X$는 elliptic fibration을 갖는다. 남은 것은 $\kappa(X)$가 $-\infty$이거나 $0$인 경우이다. 이를 위하여 unramified double cover에서 불변량이 어떻게 변하는지를 먼저 본다. $b_1(X)>0$이면 전사 homomorphism $\pi_1(X)\rightarrow\mathbb{Z}/2$가 존재하므로 connected unramified double cover $X'\rightarrow X$가 존재한다. 

::: 보조정리 19
$\theta:X'\rightarrow X$를 complex surface의 connected unramified double cover라 하자. 

1. $a(X')=a(X)$이고 $b_1(X')\geq b_1(X)$이며, $K^2$, $e$, $\rchi(\mathcal{O})$의 값은 모두 두 배가 된다. 
2. $\kappa(X)=-\infty$이면 $\kappa(X')=-\infty$이고, $\kappa(X)=0$이면 $\kappa(X')=0$이다. 
:::
::: 증명
$\sigma$를 $\theta$의 deck transformation이라 하자. 

1. $h\in\mathcal{M}(X')$은 $\mathcal{M}(X)$의 원소 $h+\sigma^\ast h$, $h\sigma^\ast h$를 계수로 갖는 이차방정식의 해이므로 $\mathcal{M}(X')$은 $\mathcal{M}(X)$ 위에서 algebraic이다. $\theta^\ast:H^1(X,\mathbb{Q})\rightarrow H^1(X',\mathbb{Q})$는 단사이다. $K^2$과 $e$가 두 배가 되므로 Noether formula에 의하여 $\rchi(\mathcal{O})$도 그러하다. 

2. $0\neq s\in H^0(X',nK_{X'})$이면 $s\cdot\sigma^\ast s$는 $\sigma$-invariant이므로 $2nK_X$의 $0$이 아닌 section의 pullback이다. 따라서 $\kappa(X)=-\infty$이면 $\kappa(X')=-\infty$이다. $\kappa(X)=0$이라 하자. $P_n(X')\geq P_n(X)$이므로 $\kappa(X')\geq0$이다. $s,t\in H^0(X',nK_{X'})$이 linearly independent이면, 모든 $\lambda\in\mathbb{C}$에 대하여 $(s+\lambda t)\sigma^\ast(s+\lambda t)$는 $1$차원 공간 $\theta^\ast H^0(X,2nK_X)$의 $0$이 아닌 원소이므로 그 divisor $G$는 $\lambda$에 의존하지 않는다. $s+\lambda t$의 divisor는 $G$ 이하이므로 유한개의 가능성만이 있지만, 서로 다른 $\lambda$에 대하여 이들은 서로 다르므로 모순이다. 따라서 모든 $n$에 대하여 $P_n(X')\leq1$이다. 
:::

::: 정리 20
$X$를 $\kappa(X)=-\infty$이고 projective가 아닌 complex surface라 하자. 그럼 $b_1(X)=1$이고 $h^{0,1}(X)=1$, $h^{1,0}(X)=p_g(X)=0$이다. 또 $e(X)=b_2(X)$, $K_X^2=-b_2(X)$이고 intersection form은 negative definite이다. $X$가 minimal이고 $b_2(X)>0$이면 $a(X)=0$이다. 
:::
::: 증명
$p_g(X)=P_1(X)=0$이므로 [따름정리 9](#cor9){: data-lid="wuh9j" }에 의하여 $b_1(X)$는 홀수이다. $r=h^{1,0}(X)$라 하면 [정리 7](#thm7){: data-lid="rlhz7" }에 의하여 $h^{0,1}(X)=r+1$, $b_1(X)=2r+1$, $\rchi(\mathcal{O}_X)=-r$이다. $r=0$임을 보이자. 

$r\geq1$이라 하자. $r=1$이면 $X$를 connected unramified double cover $X'$으로 바꾼다. [보조정리 19](#lem19){: data-lid="qnch7" }와 [정리 4](#thm4){: data-lid="zo5lc" }에 의하여 $X'$도 projective가 아니고 $\kappa(X')=-\infty$이며, $\rchi(\mathcal{O}_{X'})=-2$이므로 $h^{1,0}(X')=2$이다. 따라서 $r\geq2$라 해도 좋다. Linearly independent인 $\eta_1,\eta_2\in H^0(X,\Omega_X^1)$에 대하여 $\eta_1\wedge\eta_2\in H^0(X,K_X)=0$이므로 $\eta_1=f\eta_2$인 $f\in\mathcal{M}(X)$가 존재하고, $f$는 상수가 아니다. 따라서 $a(X)=1$이다. $X$의 minimal model $X_0$은 $a(X_0)=1$이고 $\rchi(\mathcal{O}_{X_0})=-r<0$인데, 이는 [명제 10](#prop10){: data-lid="a6ds6" }의 셋째 결과에 모순이다. 

$b_1(X)=1$이면 $e(X)=b_2(X)$이고 $\rchi(\mathcal{O}_X)=0$이므로 Noether formula에 의하여 $K_X^2=-b_2(X)$이다. $b^+=2p_g(X)=0$이므로 intersection form은 negative definite이다. $X$가 minimal이고 $a(X)=1$이면 [명제 10](#prop10){: data-lid="wjaio" }에 의하여 $K_X^2=0$이므로 $b_2(X)=0$이다. 
:::

$\kappa(X)=-\infty$이고 $b_1(X)=1$인 complex surface를 *class VII surface*라 부른다. [명제 12](#prop12){: data-lid="mnlcu" }와 [정리 16](#thm16){: data-lid="h7wvj" }의 surface들은 $b_2=0$인 class VII surface이다. $\kappa(X)=0$이고 $b_1(X)$가 짝수인 경우도 완전히 결정할 수 있다. 

::: 정리 21
$X$가 projective가 아닌 minimal complex surface이고 $\kappa(X)=0$이며 $b_1(X)$가 짝수라 하자. 그럼 $X$는 K3 surface이거나 $2$차원 복소토러스이다. 
:::
::: 증명
$\kappa(X)=0$이므로 $p_g(X)\leq1$이고, [따름정리 9](#cor9){: data-lid="syjec" }에 의하여 $p_g(X)=1$이다. $h=h^{0,1}(X)$라 하면 $b_1(X)=2h$, $\rchi(\mathcal{O}_X)=2-h$이다. [명제 10](#prop10){: data-lid="6wzm3" }에 의하여 $K_X^2=0$이므로 $e(X)=24-12h$이고, 따라서 $b_2(X)=22-8h$이다. [정리 7](#thm7){: data-lid="trfmt" }에 의하여 $b_2(X)\geq b^+=3$이므로 $h\leq2$이다. 

**$h=1$인 경우.** $b_1(X)=2$이므로 connected unramified double cover $X'$이 존재한다. $\rchi(\mathcal{O}_{X'})=2$이지만, $p_g(X')\leq1$이고 $h^{0,1}(X')\geq b_1(X')/2\geq1$이므로 $\rchi(\mathcal{O}_{X'})\leq1$이 되어 모순이다. 

**$h=0$인 경우.** Riemann–Roch 정리에 의하여 $h^0(X,2K_X)+h^0(X,-K_X)\geq2$이고 $h^0(X,2K_X)\leq1$이므로 $h^0(X,-K_X)\geq1$이다. $h^0(X,K_X)=1$이므로 $K_X$는 trivial이고, $X$는 [§K3 surface의 lattice와 period, ⁋정의 1](/ko/math/algebraic_surfaces/k3_lattices_and_periods#def1){: data-lid="8nd7q" }의 K3 surface이다. 

**$h=2$인 경우.** $\eta_1,\eta_2$를 $H^0(X,\Omega_X^1)$의 basis라 하자. $\eta_1\wedge\eta_2=0$이면 $\eta_1=f\eta_2$이고 $f$는 상수가 아니므로 $a(X)=1$이다. $\varphi:X\rightarrow B$를 [정리 5](#thm5){: data-lid="pc3ox" }의 fibration이라 하면 $f$는 $B$ 위의 함수의 pullback이다. $\eta_1$과 $\eta_2$는 closed이므로 $\dd{f}\wedge\eta_2=0$이고, 따라서 $\eta_1$과 $\eta_2$를 general fiber에 제한하면 $0$이다. Fiber마다 $0$으로 제한되는 closed form은 $B$ 위의 $1$-form의 pullback이고, 이는 $\varphi$가 smooth인 곳에서 holomorphic이다. $B$의 나머지 점 $p$에서는, $\varphi^{-1}(p)$의 component의 general point의 근방에서 $\varphi$가 $u\mapsto t=u^m$ 꼴이고 $a(t)\dd{t}$의 pullback은 $mu^{m-1}a(u^m)\dd{u}$이다. $a$의 Laurent series에서 $t^{-j}$의 항은 $u^{m-1-mj}$의 항을 주고 이들의 지수는 서로 다르므로, pullback이 holomorphic이면 $j\geq1$인 항은 없다. 따라서 $\eta_1,\eta_2$는 $B$ 위의 holomorphic $1$-form의 pullback이고 $g(B)\geq2$이다. $B$의 connected unramified double cover $B'$에 대하여 $X'=X\times_BB'$은 $\varphi$의 fiber들이 connected이므로 $X$의 connected unramified double cover이다. $h^{0,1}(X')\geq h^{1,0}(X')\geq g(B')=2g(B)-1\geq3$이지만, $\rchi(\mathcal{O}_{X'})=0$이고 $p_g(X')\leq1$이므로 $h^{0,1}(X')\leq2$이다. 이는 모순이다. 

따라서 $\eta_1\wedge\eta_2\neq0$이고, 그 divisor를 $D$라 하면 $K_X\sim D$이다. [정리 7](#thm7){: data-lid="00qg4" }의 첫째 결과와 $b_1(X)=4$에 의하여 $\eta_1,\eta_2$의 실수부와 허수부는 $H^1(X,\mathbb{R})$의 basis이므로, $H_1(X,\mathbb{Z})$에서의 주기들의 집합 $\Lambda=\{(\int_c\eta_1,\int_c\eta_2)\}$는 $\mathbb{C}^2$의 lattice이다. $T=\mathbb{C}^2/\Lambda$라 하면 적분은 holomorphic map $\alpha:X\rightarrow T$를 정의하고 $\alpha^\ast\dd{z_j}=\eta_j$이다. $D=0$이면 $\alpha$는 local biholomorphism이고, $X$가 compact이므로 finite covering map이다. 이 때 $X$는 $\mathbb{C}^2$를 $\Lambda$의 finite index subgroup으로 나눈 것이므로 복소토러스이다. 

$D\neq0$이라 하자. [명제 10](#prop10){: data-lid="bls2v" }에 의하여 $D$의 모든 component $C$에 대하여 $D\cdot C=0$이고, 특히 $D^2=0$이다. $a(X)=1$이면 [정리 5](#thm5){: data-lid="pgyki" }에 의하여 $D$의 component들은 모두 fiber에 포함된다. $D$를 fiber별로 나누어 적으면 [§곡선 위의 fibration, ⁋정리 6](/ko/math/algebraic_surfaces/fibrations#thm6){: data-lid="39brl" }에 의하여 각 부분의 self-intersection은 $0$ 이하이고, 합이 $0$이므로 모두 $0$이며, 다시 같은 정리에 의하여 각 부분은 fiber의 유리수배이다. 이 정리의 증명은 intersection number만을 사용하므로 $X$에서도 성립한다. 그럼 어떤 $m\geq1$에 대하여 $mD$는 $B$ 위의 $0$이 아닌 effective divisor의 pullback이고, $P_{mn}(X)$는 $n$이 커짐에 따라 무한히 커진다. 이는 $\kappa(X)=0$에 모순이다. 

$a(X)=0$이라 하자. $\alpha$는 $D$의 바깥에서 local biholomorphism이므로 전사이고, $a(T)=0$이다. [명제 6](#prop6){: data-lid="e8djc" }에 의하여 $T$의 irreducible curve는 유한개이므로, connected인 $T$의 translation은 각각의 curve를 보존한다. Translation은 $T$에 transitive하게 작용하므로 이는 $T$가 curve를 갖지 않는다는 것을 뜻한다. 따라서 $\alpha(D)$는 유한집합이고, $\alpha$의 Stein factorization $X\rightarrow Z\rightarrow T$에서 $X\rightarrow Z$는 $D$의 모든 component를 점으로 보내며 유한개의 점의 바깥에서 biholomorphic이다. [§Negative definite인 curve의 contraction, ⁋정리 3](/ko/math/algebraic_surfaces/contractions_of_curves#thm3){: data-lid="j441s" }에 의하여 $D$의 component들의 intersection matrix는 negative definite이므로 $D^2<0$이고, 이는 모순이다. 
:::

이제 모든 minimal complex surface를 열 부류로 나누는 정리를 적을 수 있다. $\kappa(X)=1$인 minimal complex surface를 *properly elliptic surface*라 부른다. 

::: 정리 22 (Enriques, Kodaira)
모든 minimal complex surface는 다음 열 부류 가운데 정확히 하나에 속하고, 각 부류의 불변량은 표와 같다. 

| $\kappa(X)$ | 부류 | $a(X)$ | $b_1(X)$ | $e(X)$ | $K_X^2$ |
|---|---|---|---|---|---|
| $-\infty$ | Minimal rational surface | $2$ | $0$ | $3$ 또는 $4$ | $9$ 또는 $8$ |
| $-\infty$ | Genus $g\geq1$인 curve 위의 geometrically ruled surface | $2$ | $2g$ | $4(1-g)$ | $8(1-g)$ |
| $-\infty$ | Minimal class VII surface | $0,1$ | $1$ | $b_2(X)$ | $-b_2(X)$ |
| $0$ | K3 surface | $0,1,2$ | $0$ | $24$ | $0$ |
| $0$ | $2$차원 복소토러스 | $0,1,2$ | $4$ | $0$ | $0$ |
| $0$ | Enriques surface | $2$ | $0$ | $12$ | $0$ |
| $0$ | Bielliptic surface | $2$ | $2$ | $0$ | $0$ |
| $0$ | Kodaira surface | $1$ | $1,3$ | $0$ | $0$ |
| $1$ | Minimal properly elliptic surface | $1,2$ | $0$ 이상 | $0$ 이상 | $0$ |
| $2$ | Minimal surface of general type | $2$ | 짝수 | 양수 | 양수 |

:::

이 정리의 대부분은 앞의 결과들로부터 나온다. $X$가 projective라 하자. $\kappa(X)=-\infty$이면 [§Kodaira dimension과 Enriques의 정리, ⁋따름정리 13](/ko/math/algebraic_surfaces/enriques_theorem#cor13){: data-lid="lrdjb" }에 의하여 $X$는 첫째 또는 둘째 부류에 속하고, 그 불변량은 [§Ruled surface와 Noether–Enriques 정리, ⁋정리 6](/ko/math/algebraic_surfaces/ruled_surfaces#thm6){: data-lid="2fp5b" }에서 계산하였다. $\kappa(X)=0$이면 [§Kodaira dimension 0인 곡면, ⁋정리 12](/ko/math/algebraic_surfaces/kodaira_dimension_zero#thm12){: data-lid="hv4ny" }에 의하여 $X$는 K3 surface, abelian surface, Enriques surface, bielliptic surface 중 하나이고, 이들은 [§K3 surface의 lattice와 period](/ko/math/algebraic_surfaces/k3_lattices_and_periods){: data-lid="82eyn" }와 [§Enriques surface](/ko/math/algebraic_surfaces/enriques_surfaces){: data-lid="x75qm" }, [§Abelian surface와 bielliptic surface](/ko/math/algebraic_surfaces/abelian_and_bielliptic_surfaces){: data-lid="cl1iy" }에서 다루었다. $\kappa(X)=1$이면 [§Canonical bundle 공식과 Kodaira dimension 1, ⁋정리 4](/ko/math/algebraic_surfaces/canonical_bundle_formula#thm4){: data-lid="3w143" }에 의하여 $K_X^2=0$이고 $X$는 elliptic fibration을 가지며, 그 $e(X)$는 음수가 아니다. $\kappa(X)=2$이면 [§General type 곡면과 pluricanonical map, ⁋명제 2](/ko/math/algebraic_surfaces/surfaces_of_general_type#prop2){: data-lid="j7kiw" }에 의하여 $K_X^2>0$이고, [§Noether 부등식과 Bogomolov–Miyaoka–Yau 부등식, ⁋정리 7](/ko/math/algebraic_surfaces/geography_of_surfaces#thm7){: data-lid="c0z4y" }에 의하여 $e(X)>0$이다. 

$X$가 projective가 아니면 $\kappa(X)\leq1$이다. $\kappa(X)=1$이면 $a(X)=1$이고 나머지는 [명제 10](#prop10){: data-lid="h55ab" }에서 나온다. $\kappa(X)=-\infty$인 경우는 [정리 20](#thm20){: data-lid="e0ext" }이고, $\kappa(X)=0$이고 $b_1(X)$가 짝수인 경우는 [정리 21](#thm21){: data-lid="9myb5" }이다. 증명하지 않고 받아들이는 것은 $\kappa(X)=0$이고 $b_1(X)$가 홀수인 minimal complex surface가 Kodaira surface이고 그 불변량이 표와 같다는 Kodaira의 결과이다. 표의 $a(X)$의 값들이 모두 실제로 나타난다는 것은 [정리 13](#thm13){: data-lid="tnn45" }, [명제 14](#prop14){: data-lid="11sdi" }와 [예시 15](#ex15){: data-lid="28uvw" }, [예시 17](#ex17){: data-lid="mxfr9" }, [예시 18](#ex18){: data-lid="5oe8v" }에서 보았다. 

Class VII surface는 $\kappa$와 $b_1$의 값으로 정의되었을 뿐이고, minimal이고 $b_2>0$인 것은 elliptic fibration도 pluricanonical map도 갖지 않으므로 표는 그러한 surface가 어떤 것들인지를 말해주지 않는다. $b_2=0$인 경우는 다음의 정리로 완전히 알려져 있다. 

::: 정리 23 (Bogomolov, Li–Yau–Zheng, Teleman)
$b_2(X)=0$인 class VII surface $X$는 Hopf surface이거나 Inoue surface이다. 
:::

우리는 이 정리도 증명 없이 받아들인다. $X$가 curve를 가지면 Hopf surface라는 것은 Kodaira의 결과이고, curve가 없고 어떤 line bundle $L$에 대하여 $H^0(X,T_X\otimes L)\neq0$이면 $X$가 Inoue surface라는 것은 Inoue의 결과이다. 남은 경우가 일어나지 않는다는 것을 Bogomolov가 1976년에 발표하였고, 이후 Li, Yau, Zheng이 $T_X$ 위의 Hermitian–Einstein connection을 이용한 짧은 논증을 제시하였으며, Teleman이 그 논증의 빈틈을 지적하고 같은 방법으로 완전한 증명을 주었다. 

$b_2(X)>0$인 minimal class VII surface는 [정리 20](#thm20){: data-lid="gin2l" }에 의하여 $a(X)=0$이고, [명제 6](#prop6){: data-lid="wx98j" }에 의하여 유한개의 curve만을 갖는다. 알려진 예는 모두 Kato가 도입한 다음 구조를 갖는다. 

::: 정의 24
$S^3\subset\mathbb{C}^2$의 어떤 열린근방 $U$와 complex surface $X$의 open subset $\Sigma$ 사이의 biholomorphism이 존재하고 $X\setminus\Sigma$가 connected일 때, $\Sigma$를 $X$의 *global spherical shell*이라 부른다. $b_2(X)>0$이고 global spherical shell을 갖는 minimal class VII surface를 *Kato surface*라 부른다. 
:::

Primary Hopf surface $X_{\alpha,\beta}$는 $S^3$의 충분히 작은 근방의 image를 global spherical shell로 갖는다. Kato surface는 이를 다음과 같이 고쳐 얻는다. Unit ball $\mathbb{B}\subset\mathbb{C}^2$에서 원점을 blowup하고, 이어서 매번 마지막에 생긴 exceptional curve 위의 한 점을 blowup하여 $n\geq1$번의 blowup의 합성 $\Pi:\widehat{\mathbb{B}}\rightarrow\mathbb{B}$를 만든다. $\overline{\mathbb{B}}$의 근방에서 정의된 open embedding $\sigma$가 $0$을 마지막 exceptional curve 위의 점으로 보내고 $\sigma(\overline{\mathbb{B}})\subset\widehat{\mathbb{B}}$라 하자. $\widehat{\mathbb{B}}$에서 $\sigma(\mathbb{B})$를 제외하면 두 개의 boundary component가 남고, $\sigma\circ\Pi$로 이 둘을 붙이면 $b_2=n$인 complex surface를 얻는다. $n=0$이면 이는 $\sigma$를 contraction으로 갖는 Hopf surface의 구성이다. 

::: misc 추정 25 (Global spherical shell) {#conj25}
$b_2(X)>0$인 모든 minimal class VII surface $X$는 Kato surface이다. 
:::

Kato surface는 모두 위의 구성으로 얻어지므로, 이 추정이 참이면 class VII surface의 분류는 원리적으로 완성된다. Kato surface는 singular한 것까지 세어 정확히 $b_2(X)$개의 rational curve를 갖고, 거꾸로 Dloussky, Oeljeklaus, Toma는 $b_2(X)>0$이고 $b_2(X)$개의 rational curve를 갖는 minimal class VII surface가 Kato surface임을 증명하였다. 따라서 문제는 curve가 충분히 많이 존재한다는 것을 보이는 것이다. Teleman은 $X$ 위의 instanton의 moduli space를 이용하여 $b_2(X)=1$인 경우에 추정을 증명하였고, $b_2(X)=2$인 경우에는 rational curve들의 cycle이 존재한다는 것을 증명하였으며, $b_2(X)=3$인 경우에도 cycle이 존재한다는 결과를 발표하였다. Cycle이 존재하면 Nakamura의 결과에 의하여 $X$는 primary Hopf surface를 $b_2(X)$번 blowup한 surface들의 one-parameter family의 degeneration이고 이들과 diffeomorphic하지만, 이로부터 $X$가 Kato surface라는 것이 바로 나오지는 않는다. 2026년 10월에는 모든 $b_2(X)>0$에 대하여 추정을 증명하였다고 주장하는 OpenAI의 preprint가 공개되었고, 같은 해 12월에는 Li가 그 논증의 세부를 채우고 재구성한 preprint를 공개하였다. 이 글을 쓰는 2026년 12월 현재 둘은 모두 preprint이고 그 증명이 널리 검증되었다고 할 수 없으므로, 우리는 위의 진술을 추정으로 적었다. 

---

**참고문헌**

**[BHPV]** W. P. Barth, K. Hulek, C. A. M. Peters, and A. Van de Ven, *Compact complex surfaces*, 2nd ed., Springer, 2004.  
**[Buc]** N. Buchdahl, *On compact Kähler surfaces*, Annales de l'Institut Fourier 49 (1999), 287–302.  
**[DOT]** G. Dloussky, K. Oeljeklaus, and M. Toma, *Class $\mathrm{VII}_0$ surfaces with $b_2$ curves*, Tohoku Mathematical Journal 55 (2003), 283–309.  
**[Ino]** M. Inoue, *On surfaces of class $\mathrm{VII}_0$*, Inventiones mathematicae 24 (1974), 269–310.  
**[Lam]** A. Lamari, *Courants kählériens et surfaces compactes*, Annales de l'Institut Fourier 49 (1999), 263–285.  
**[Li]** X. Li, *On classification of class VII surfaces*, preprint, arXiv:2612.13323, 2026.  
**[LYZ]** J. Li, S.-T. Yau, and F. Zheng, *A simple proof of Bogomolov's theorem on class $\mathrm{VII}_0$ surfaces with $b_2=0$*, Illinois Journal of Mathematics 34 (1990), 217–220.  
**[Ope]** OpenAI, *Global spherical shells on minimal surfaces of class VII*, preprint, 2026.  
**[Tel1]** A. Teleman, *Projectively flat surfaces and Bogomolov's theorem on class $\mathrm{VII}_0$ surfaces*, International Journal of Mathematics 5 (1994), 253–264.  
**[Tel2]** A. Teleman, *Donaldson theory on non-Kählerian surfaces and class VII surfaces with $b_2=1$*, Inventiones mathematicae 162 (2005), 493–521.  
**[Tel3]** A. Teleman, *Instantons and curves on class VII surfaces*, Annals of Mathematics 172 (2010), 1749–1804.  
**[Tel4]** A. Teleman, *Donaldson theory in non-Kählerian geometry*, Modern geometry: a celebration of the work of Simon Donaldson, Proceedings of Symposia in Pure Mathematics 99, American Mathematical Society, 2018, 363–392.
