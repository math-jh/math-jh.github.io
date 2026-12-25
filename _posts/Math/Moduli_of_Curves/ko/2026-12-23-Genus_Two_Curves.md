---
title: "Genus 2 곡선의 moduli"
description: "표수가 2가 아닐 때 separating node가 없는 genus 2의 stable curve의 stack을 binary sextic들의 공간의 GL_2에 의한 quotient로 적는다. 이로부터 irreducibility와 Picard group을 얻고, discriminant의 vanishing order를 계산하여 Hodge class와 두 boundary divisor 사이의 관계식을 증명하며, stable curve의 moduli와 binary sextic의 GIT quotient를 비교한다."
excerpt: "Binary sextic과 discriminant, Hodge class와 boundary의 관계식, GIT quotient와의 비교"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/genus_two_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 17

published: false
---

Genus $2$의 smooth curve는 모두 $\mathbb{P}^1$의 double cover이고, 여섯 개의 branch point로 결정된다. 따라서 genus $2$인 곡선의 moduli는 binary sextic의 moduli이고, 후자는 [§Geometric invariant theory, ⁋정리 8](/ko/math/moduli_of_curves/geometric_invariant_theory#thm8){: data-lid="bltwm" }의 GIT quotient라는 compactification을 갖는다. 이번 글에서는 이 대응을 stable curve의 family에 대하여 세우고, discriminant의 vanishing order로부터 $\overline{\mathcal{M}}_2$ 위의 divisor class들의 관계식 $10\lambda=\delta_0+2\delta_1$을 얻는다. 또 두 compactification $\overline{M}_2$와 $\mathbb{P}(V_6)/\mkern-6mu/\SL_2$가 $\Delta_1$에서만 다르다는 것을 보인다. 

이번 글에서 $T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고 $\operatorname{char}\mathbb{K}\neq2$라 가정한다. 적분을 다룰 때에는 $\mathbb{K}=\mathbb{C}$로 둔다. 이 외의 표수에 대한 가정은 필요한 곳에서 따로 적는다. Genus $2$의 stable curve의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 rank $2$의 vector bundle $\pi_\ast\omega_\pi$를 $\mathbb{E}$로 적고 *Hodge bundle*이라 부른다. ([§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="7573b" }) 이는 base change와 교환되므로 $\overline{\mathcal{M}}_2$ 위의 vector bundle을 정의하고, $\lambda=c_1(\mathbb{E})=c_1(\det\mathbb{E})$라 한다. $\Delta_0$과 $\Delta_1$은 [§Boundary의 stratification, ⁋정의 8](/ko/math/moduli_of_curves/boundary_strata#def8){: data-lid="kuwjb" }의 boundary divisor이고, 곡선을 disconnect하는 node를 separating node라 부른다. 

## Canonical double cover

[§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="jf7vx" } 다음에서 보았듯이 separating node는 $\omega_C$의 base point이므로, $\omega_C$가 정의하는 morphism은 separating node를 갖는 곡선에서는 정의되지 않는다. Separating node를 갖는 genus $2$의 stable curve들의 locus는 $\Delta_1$이다. 그 complement를 

$$\mathcal{U}=\overline{\mathcal{M}}_2\setminus\Delta_1$$

로 적자. $\mathcal{U}$의 곡선에서는 $\omega_C$가 언제나 $\mathbb{P}^1$로의 double cover를 정의한다. 

::: 명제 1
$\pi:\mathcal{C}\rightarrow T$를 geometric fiber가 separating node를 갖지 않는 genus $2$의 stable curve의 family라 하고, $\rho:P=\mathbb{P}(\mathbb{E}^\vee)\rightarrow T$라 하자. 

1. $\pi^\ast\mathbb{E}\rightarrow\omega_\pi$는 전사이고, 이것이 정의하는 $\varphi:\mathcal{C}\rightarrow P$는 degree $2$의 finite flat morphism이며 $\varphi^\ast\mathcal{O}_P(1)\cong\omega_\pi$이다. 
2. $\mathcal{N}=\mathcal{O}_P(3)\otimes\rho^\ast(\det\mathbb{E})^\vee$이라 하면 $\varphi_\ast\mathcal{O}_\mathcal{C}\cong\mathcal{O}_P\oplus\mathcal{N}^\vee$이고, 그 algebra 구조는 section 
    
    $$f\in H^0(P,\mathcal{N}^{\otimes2})=H^0\bigl(T,\Sym^6\mathbb{E}\otimes(\det\mathbb{E})^{\otimes(-2)}\bigr)$$
    
    으로 주어진다. 각 geometric fiber에서 $f$는 $0$이 아니고 그 zero의 중복도는 $2$ 이하이다. 
3. $x_0,x_1$이 $\mathbb{E}$의 basis이고 $f=F(x_0,x_1)(x_0\wedge x_1)^{-2}$이면, $x_1\neq0$인 부분에서 $\mathcal{C}$는 $x=x_0/x_1$에 대하여 $\y^2=F(\x,1)$이고 $x_1=\pm\dd{x}/2y$, $x_0=\pm x\dd{x}/2y$이다. 
:::
::: 증명
$C$를 한 geometric fiber라 하고 먼저 $\omega_C$가 base point를 갖지 않음을 보이자. Smooth point $q$가 base point이면 $h^1(C,\mathcal{O}(q))=h^0(C,\omega_C(-q))=2$이므로 Riemann–Roch 정리에 의하여 $h^0(C,\mathcal{O}(q))=2$이고, 상수가 아닌 $s\in H^0(C,\mathcal{O}(q))$가 존재한다. $Y$를 $q$를 포함하는 component, $Z$를 나머지 component들의 합집합의 한 connected component라 하자. $s$는 $Z$에서 상수이고, separating node가 없으므로 $Z$는 $Y$와 두 점 이상에서 만난다. 따라서 $s$를 $Y$의 normalization $\widetilde{Y}$ 위의 함수로 보면, 이는 많아야 $q$에서 simple pole을 갖고, $Y\cap Z$의 두 점이나 $Y$의 한 node 위의 두 점에서 같은 값을 갖는다. $s$가 $\widetilde{Y}$에서 상수가 아니면 $\widetilde{Y}\cong\mathbb{P}^1$이고 $s$는 injective이므로 그러한 두 점은 없으며, 따라서 $C=Y\cong\mathbb{P}^1$이 되어 모순이다. $s$가 $\widetilde{Y}$에서 상수이면 $s$는 $C$ 전체에서 상수이고 역시 모순이다. 한편 node $q$가 base point이면, $q$에서만 $C$를 normalize한 곡선 $C'$에 대하여 $H^0(C,\omega_C)$의 모든 원소는 residue가 $0$이고 $H^0(C',\omega_{C'})$에 속한다. 그런데 $q$는 separating node가 아니므로 $C'$은 genus $1$의 connected curve이고, 이 공간은 $1$차원이다. 

따라서 $\pi^\ast\mathbb{E}\rightarrow\omega_\pi$는 전사이고 $\varphi$를 정의한다. $\omega_\pi=\varphi^\ast\mathcal{O}_P(1)$은 fiber에서 ample이므로 $\varphi$는 quasi-finite이고, proper이므로 finite이다. 각 fiber에서 $C$는 Cohen–Macaulay이고 $\mathbb{P}^1$은 regular이므로 $C\rightarrow\mathbb{P}^1$은 flat이고 degree는 $\deg\omega_C=2$이다. [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="007xj" }에 의하여 $\varphi$는 flat이다. 

$\varphi_\ast\mathcal{O}_\mathcal{C}$는 rank $2$의 vector bundle이고 $2$가 invertible이므로 trace에 의하여 $\mathcal{O}_P\oplus\mathcal{N}_1^\vee$로 분해된다. 여기에서 $\mathcal{N}_1^\vee$은 trace가 $0$인 부분이다. Trace가 $0$인 원소의 제곱은 $\mathcal{O}_P$에 속하므로 algebra 구조는 $(\mathcal{N}_1^\vee)^{\otimes2}\rightarrow\mathcal{O}_P$, 즉 $f\in H^0(P,\mathcal{N}_1^{\otimes2})$로 정해진다. Fiber에서 $-1=\rchi(\mathcal{O}_C)=1+(1-\deg\mathcal{N}_1)$이므로 $\deg\mathcal{N}_1=3$이고, $T$ 위의 어떤 line bundle $\mathcal{B}$에 대하여 $\mathcal{N}_1=\mathcal{O}_P(3)\otimes\rho^\ast\mathcal{B}$이다. $\varphi$의 relative dualizing sheaf는 $\sHom(\varphi_\ast\mathcal{O}_\mathcal{C},\mathcal{O}_P)$에 대응하고, 이는 $\mathcal{N}_1^\vee$로의 projection으로 생성되는 $\varphi^\ast\mathcal{N}_1$이다. $\omega_{P/T}\cong\mathcal{O}_P(-2)\otimes\rho^\ast\det\mathbb{E}$이므로 

$$\varphi^\ast\mathcal{O}_P(1)\cong\omega_\pi\cong\varphi^\ast(\omega_{P/T}\otimes\mathcal{N}_1)\cong\varphi^\ast\mathcal{O}_P(1)\otimes\pi^\ast(\det\mathbb{E}\otimes\mathcal{B})\tag{1}$$

이다. $\pi_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_T$이므로 canonical isomorphism $\mathcal{B}\cong(\det\mathbb{E})^\vee$을 얻고, $\mathcal{N}_1\cong\mathcal{N}$이다. $\rho_\ast\mathcal{O}_P(6)=\Sym^6\mathbb{E}$이므로 $f$는 진술과 같은 section이다. $\mathbb{P}^1$의 한 점에서의 local coordinate $z$에 대하여 $f$의 중복도가 $m$이면 $C$는 그 위에서 $y^2=z^m$이고, 이것이 smooth이거나 node인 것은 $m\leq2$인 것과 동치이다. $f$가 $0$인 fiber는 reduced가 아니므로 나타나지 않는다. 

셋째 주장을 보이자. $y$를 $\mathcal{N}$의 local generator $x_1^3(x_0\wedge x_1)^{-1}$의 dual이라 하면 $y^2=F(x,1)$이다. $y$를 $1$로, $1$을 $0$으로 보내는 $\varphi_\ast\mathcal{O}_\mathcal{C}\rightarrow\mathcal{O}_P$는 $\operatorname{tr}(-/2y)$이므로, 이에 대응하는 $\omega_\pi$의 원소는 $\dd{x}/2y$이다. $\omega_{P/T}\cong\mathcal{O}_P(-2)\otimes\rho^\ast\det\mathbb{E}$에서 $\dd{x}$는 부호를 무시하면 $x_1^{-2}(x_0\wedge x_1)$이고, 여기에 $x_1^3(x_0\wedge x_1)^{-1}$을 곱하면 $x_1$이다. 따라서 (1)에 의하여 $x_1=\pm\dd{x}/2y$이고 $x_0=xx_1$이다. 
:::

$V_6$을 $\x_0,\x_1$의 $6$차 homogeneous polynomial들의 $7$차원 공간이라 하고, [§Geometric invariant theory, ⁋명제 16](/ko/math/moduli_of_curves/geometric_invariant_theory#prop16){: data-lid="wqp0n" }의 $\SL_2$-action을 연장하여 $\GL_2$가 

$$(gF)(v)=\det(g)^2F(g^{-1}v)\tag{2}$$

으로 act하게 하자. $V_6^{\leq2}\subseteq V_6$을 $0$이 아니고 $\mathbb{P}^1$의 모든 점에서 중복도가 $2$ 이하인 sextic들의 open subset, $V_6^\circ\subseteq V_6^{\leq2}$을 중근을 갖지 않는 sextic들의 open subset이라 하자. 

::: 정리 2
$\operatorname{char}\mathbb{K}\neq2$라 하자. (2)의 action에 대하여 

$$\overline{\mathcal{M}}_2\setminus\Delta_1\cong[V_6^{\leq2}/\GL_2],\qquad\mathcal{M}_2\cong[V_6^\circ/\GL_2]$$

이고, $V_6^{\leq2}\rightarrow\overline{\mathcal{M}}_2\setminus\Delta_1$은 $\mathbb{E}$의 basis들의 torsor이다. 
:::
::: 증명
$\mathcal{U}$의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 $Q$를 $\mathbb{E}$의 basis $(x_0,x_1)$들의 torsor라 하고, $g\in\GL_2$가 이를 column vector로 보아 $(x_0,x_1)$을 $g(x_0,x_1)$로 옮긴다고 하자. [명제 1](#prop1){: data-lid="s9ao4" }의 $f$를 $f=F(x_0,x_1)(x_0\wedge x_1)^{-2}$으로 적으면 $F$는 morphism $Q\rightarrow V_6^{\leq2}$을 정의한다. $(x_0',x_1')=g(x_0,x_1)$에 대응하는 polynomial을 $F'$이라 하면 $x_0'\wedge x_1'=\det(g)(x_0\wedge x_1)$이므로 

$$F'(gv)\det(g)^{-2}=F(v)$$

이고 $F'=gF$이다. 즉 이 morphism은 equivariant이다. 

두 family 사이의 isomorphism은 $\mathbb{E}$ 사이의 isomorphism을 유도하고, [명제 1](#prop1){: data-lid="853ch" }의 구성이 canonical이므로 $f$를 보존한다. 거꾸로 $f$를 보존하는 $\mathbb{E}$ 사이의 isomorphism은 $P$와 $\mathcal{N}$, 따라서 $\mathcal{O}_P\oplus\mathcal{N}^\vee$의 isomorphism을 정하고, 이는 곡선 사이의 유일한 isomorphism을 준다. 따라서 functor는 fully faithful이다. 

이제 rank $2$의 vector bundle $\mathcal{E}$와, 각 geometric fiber에서 $0$이 아니고 중복도가 $2$ 이하인 $f\in H^0(T,\Sym^6\mathcal{E}\otimes(\det\mathcal{E})^{\otimes(-2)})$가 주어졌다 하자. $\rho:P=\mathbb{P}(\mathcal{E}^\vee)\rightarrow T$와 $\mathcal{N}=\mathcal{O}_P(3)\otimes\rho^\ast(\det\mathcal{E})^\vee$에 대하여 $f$가 정의하는 double cover를 $\varphi:\mathcal{C}\rightarrow P$라 하면 $\mathcal{C}$는 $T$ 위에서 flat이고 proper이며, fiber $C$는 nodal이고 $H^0(C,\mathcal{O}_C)=H^0(\mathbb{P}^1,\mathcal{O}\oplus\mathcal{O}(-3))=\mathbb{K}$이므로 connected이다. $\rchi(\mathcal{O}_C)=-1$이므로 genus는 $2$이다. (1)의 계산에 의하여 $\omega_\pi\cong\varphi^\ast\mathcal{O}_P(1)$이고, 이는 ample이므로 $C$는 stable이며, 또 base point를 갖지 않으므로 $C$는 separating node를 갖지 않는다. 마지막으로 

$$\pi_\ast\omega_\pi\cong\rho_\ast\bigl(\omega_{P/T}\otimes(\mathcal{O}_P\oplus\mathcal{N})\bigr)\cong\rho_\ast\omega_{P/T}\oplus\rho_\ast\mathcal{O}_P(1)=\mathcal{E}$$

이고 이로부터 [명제 1](#prop1){: data-lid="kex5e" }의 구성은 $f$를 다시 준다. $C$가 smooth인 것은 $f$가 중근을 갖지 않는 것과 동치이다. 
:::

$-1\in\GL_2$는 (2)에 의하여 $V_6$에 trivial하게 act하고, 이에 대응하는 곡선의 automorphism은 $\mathcal{N}^\vee$에 $-1$을 곱하는 hyperelliptic involution $\iota:(x,y)\mapsto(x,-y)$이다. 

[정리 2](#thm2){: data-lid="qlcus" }는 $\mathcal{M}_2$를 $7$차원 vector space의 open subset의 quotient로 적으므로 irreducibility를 바로 준다. 

::: 따름정리 3
$\operatorname{char}\mathbb{K}\neq2$이면 $\mathcal{M}_2$와 $\overline{\mathcal{M}}_2$는 차원이 $3$인 irreducible stack이다. 
:::
::: 증명
$V_6^\circ$은 $V_6$의 비어 있지 않은 open subset이므로 irreducible이고 $V_6^\circ\rightarrow\mathcal{M}_2$는 전사이다. [§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="i0hjb" }에 의하여 $\mathcal{M}_2$는 $\overline{\mathcal{M}}_2$에서 dense이고, 차원은 $3g-3=3$이다. 
:::

## Invariant와 line bundle

$R=\bigoplus_{d\geq0}R_d$를 $V_6$ 위의 $\SL_2$-invariant polynomial들의 graded ring이라 하자. $I\in R_d$에 대하여 $g=c\cdot h$ ($c\in\mathbb{K}^\times$, $h\in\SL_2$)로 적으면 $\det(g)=c^2$이고 (2)에 의하여 $I(gF)=I(c^{4-6}F)=c^{-2d}I(F)$이므로 

$$I(gF)=\det(g)^{-d}I(F)\tag{3}$$

이다. 따라서 $I(f):=I(F)(x_0\wedge x_1)^{\otimes d}$는 basis의 선택과 무관하고, $\mathcal{U}$ 위의 $(\det\mathbb{E})^{\otimes d}$의 section이다. 특히 sextic의 discriminant $\operatorname{disc}$는 $F=\prod_{i=1}^6(\beta_i\x_0-\alpha_i\x_1)$에 대하여 $\prod_{i<j}(\alpha_i\beta_j-\alpha_j\beta_i)^2$의 값을 갖는 $10$차 invariant이고, $(\det\mathbb{E})^{\otimes10}$의 section을 정의한다. 

::: 명제 4
$\operatorname{char}\mathbb{K}\neq2$라 하자. 

1. $k\geq0$이면 $H^0(\mathcal{U},(\det\mathbb{E})^{\otimes k})=R_k$이고, $k<0$이면 $H^0(\mathcal{U},(\det\mathbb{E})^{\otimes k})=0$이다. 
2. $\Pic(\mathcal{U})=\mathbb{Z}\lambda\cong\mathbb{Z}$이고, $\operatorname{disc}(f)$의 zero divisor는 $\Delta_0\cap\mathcal{U}$이다. 특히 $\mathcal{U}$에서 $10\lambda=\delta_0$이고 $\Delta_0$은 irreducible이다. 
3. $\Pic(\mathcal{M}_2)\cong\mathbb{Z}/10$이고 $\lambda$가 generator이다. 
:::
::: 증명
$l\in V_1$과 $G\in V_3$에 대하여 $l^3G$의 꼴인 sextic들의 집합은 $V_6$에서 차원이 $5$이므로 $V_6\setminus V_6^{\leq2}$의 codimension은 $2$이다. 따라서 $V_6^{\leq2}$ 위의 함수는 $V_6$ 위의 polynomial이고 unit은 상수뿐이며 $\Pic(V_6^{\leq2})=0$이다. ([\[가환대수학\] §정칙국소환, ⁋명제 7](/ko/math/commutative_algebra/regular_local_rings#prop7){: data-lid="8d0wt" }, [\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="yklha" }) $(\det\mathbb{E})^{\otimes k}$의 section은 $\Psi(gF)=\det(g)^{-k}\Psi(F)$인 polynomial $\Psi$이다. $g$가 scalar $c$이면 이는 $\Psi(c^{-2}F)=c^{-2k}\Psi(F)$이므로 $\Psi$는 $k$차 homogeneous이고, $g\in\SL_2$이면 $\Psi$는 invariant이다. 거꾸로는 (3)이다. 

$\mathcal{U}$ 위의 line bundle은 trivial line bundle에 $\GL_2$-action을 들어 올린 것이고, $\GL_2\times V_6^{\leq2}$ 위의 unit $c(g,F)$로서 $c(gg',F)=c(g,g'F)c(g',F)$인 것으로 주어진다. $\GL_2$ 위의 unit은 $\alpha\det^k$ ($\alpha\in\mathbb{K}^\times$)이므로 $c=\det(g)^k$이고, 모든 line bundle은 $\det\mathbb{E}$의 거듭제곱이다. $k>0$일 때 $(\det\mathbb{E})^{\otimes k}$가 trivial이면 첫째 결과에 의하여 $V_6^{\leq2}$에서 소멸하지 않는 $k$차 polynomial이 존재하여 모순이다. 

$\operatorname{disc}=0$인 집합은 $V_1\times V_4\rightarrow V_6$, $(l,G)\mapsto l^2G$의 image이므로 irreducible이다. $G$가 $\x_0=0$에서 소멸하지 않고 중근을 갖지 않는 quartic이면 

$$\operatorname{disc}\bigl((\x_0^2-s\x_1^2)G\bigr)=4s\operatorname{disc}(G)\operatorname{Res}(\x_0^2-s\x_1^2,G)^2$$

이고, $s=0$에서 $\operatorname{Res}$는 $0$이 아니므로 이는 $s=0$에서 order $1$로 소멸한다. 따라서 $\operatorname{disc}$는 irreducible polynomial이고 그 zero locus는 reduced이다. $V_6^{\leq2}\rightarrow\mathcal{U}$는 smooth이고 $\operatorname{disc}=0$인 점은 node를 갖는 곡선에 대응하므로, $\operatorname{disc}(f)$의 zero divisor는 $\Delta_0\cap\mathcal{U}$이고 irreducible이다. $\Delta_0$은 node 하나를 갖고 그 node가 separating node가 아닌 곡선들의 locus의 closure이고 이 locus는 $\mathcal{U}$에 포함되므로, $\Delta_0$도 irreducible이다. 

$\mathcal{M}_2$에 대해서도 $\GL_2\times V_6^\circ$ 위의 unit이 $\alpha\det(g)^k\operatorname{disc}(F)^m$이고, $c(1,F)=1$이므로 $\alpha=1$, $m=0$이다. 따라서 $\Pic(\mathcal{M}_2)$는 $\lambda$로 생성된다. $k\lambda=0$인 것은 $\alpha\operatorname{disc}^m$ 가운데 $(\det\mathbb{E})^{\otimes k}$의 section이 있는 것과 동치이고, 이는 $10\mid k$와 동치이다. 
:::

## Discriminant의 vanishing order

$\operatorname{disc}(f)$는 $\overline{\mathcal{M}}_2$에서 $(\det\mathbb{E})^{\otimes10}$의 rational section이고, $\mathcal{M}_2$에서 소멸하지 않으므로 그 divisor는 $\Delta_0$과 $\Delta_1$로 이루어진다. $\Delta_0$의 계수는 [명제 4](#prop4){: data-lid="u2hez" }에서 얻었고, $\Delta_1$의 계수를 얻으려면 $\Delta_1$에 transversal한 family 위에서 sextic과 $\mathbb{E}$의 basis를 함께 적어야 한다. Separating node가 생기는 것은 branch point 셋이 한 점으로 모일 때이다. 

{% diagram Math/Moduli_of_Curves/Genus_Two_Curves-1.svg width="39.99em" alt="세 branch point가 모이는 double cover: 왼쪽은 t가 0이 아닐 때, 가운데는 stable limit, 오른쪽은 triple root를 갖는 sextic의 double cover" %}

::: 보조정리 5
$\operatorname{char}\mathbb{K}\neq2$라 하자. $c(\x)=\x^3+c_1\x^2+c_2\x+c_3$과 $3$차 polynomial $g(\x)$가 모든 점에서 중복도가 $2$ 이하이고 $g(0)\neq0$이라 하고, 

$$F_t(\x)=t^6c(\x/t^2)g(\x)=(\x^3+c_1t^2\x^2+c_2t^4\x+c_3t^6)g(\x)$$

라 하자. 그럼 $\mathbb{A}^1_t$에서의 $0$의 open neighborhood $T$ 위에 genus $2$의 stable curve의 family $\mathcal{C}\rightarrow T$가 존재하여 다음이 성립한다. 

1. $T\setminus\{0\}$에서 $\mathcal{C}$는 $\y^2=F_t(\x)$가 정의하는 double cover이다. 
2. $\mathcal{C}_0$은 두 곡선 $E_1:\y^2=g(0)c(\x)$와 $E_2:\y^2=\x g(\x)$에서 $E_1$의 무한대의 점과 $E_2$의 $\x=0$인 점을 붙인 것이고, 이 node에서 $\mathcal{C}$의 étale local equation은 $vw=t$이다. 
3. $\eta_0=x\dd{x}/2y$와 $\eta_1=t\dd{x}/2y$는 $t=0$에서 $\mathbb{E}$의 basis로 확장된다. 

$\Delta_1$의 모든 점은 이러한 $\mathcal{C}_0$에 대응하고, $T\rightarrow\overline{\mathcal{M}}_2$에 의한 $\Delta_1$의 pullback은 $T$를 줄이면 divisor $\{t=0\}$이다. 
:::
::: 증명
$F_t$의 해는 $c$의 해의 $t^2$배와 $g$의 해이고 후자는 $0$이 아니므로, $T$를 작게 택하면 $t\neq0$일 때 $F_t$의 모든 zero의 중복도는 $2$ 이하이다. $B$를 $\mathbb{P}^1\times T$를 ideal $(x,t^2)$에서 blowup한 것이라 하자. $B$는 $x=0$ 위에서 $X=x/t^2$과 $t$를 좌표로 갖는 chart와, $m=t^2/x$에 대하여 $t^2=xm$으로 주어지는 chart로 덮인다. $B$의 $t=0$인 fiber는 $m=0$인 직선과 $x=0$인 직선으로 이루어진다. $e(x,m)=(1+c_1m+c_2m^2+c_3m^3)g(x)$라 하면 $F_t(x)=x^3e(x,m)$이다. 이제 $B$ 위의 double cover $\mathcal{C}$를 다음 세 chart에서 정의하자. 

$$\begin{aligned}
\text{$X$와 $t$의 chart에서}&\quad Y^2=c(X)g(t^2X),\\
\text{$x\neq0$에서}&\quad y^2=F_t(x),\\
\text{$x=m=0$의 근방에서}&\quad v^2=xe(x,m),\quad w^2=m/e(x,m),\quad vw=t
\end{aligned}$$

이들은 겹치는 곳에서 $x=t^2X$, $y=t^3Y=xv$, $w=t/v$로 붙는다. 셋째 chart는 $e(0,0)=g(0)\neq0$이므로 원점의 근방에서 $v,w$를 좌표로 갖는 smooth surface이고, 이 위에서 $xm=v^2w^2=t^2$이 성립한다. $\mathcal{C}\rightarrow B$는 finite이므로 $\mathcal{C}\rightarrow T$는 proper이고, 세 chart에서 모두 $T$ 위에서 flat이다. $t=0$에서 첫째 chart는 $E_1$의 affine 부분 $Y^2=g(0)c(X)$이고, 둘째 chart는 $v=y/x$에 대하여 $v^2=xg(x)$이다. 셋째 chart에서 $t=0$은 $vw=0$이고, $w=0$인 branch는 $v$를 좌표로 갖는 $E_2$, $v=0$인 branch는 $w=X/Y$를 좌표로 갖는 $E_1$이다. $c$와 $xg(x)$의 중복도가 $2$ 이하이므로 $E_1$과 $E_2$는 많아야 하나의 node를 갖는 arithmetic genus $1$의 irreducible curve이고, $\mathcal{C}_0$은 stable이다. 

첫째 chart에서 $\dd{x}/2y=t^{-1}\dd{X}/2Y$이므로 $\eta_1=\dd{X}/2Y$이고 $\eta_0=tX\dd{X}/2Y$이다. 둘째 chart에서 $\eta_0=\dd{x}/2v$이고 $\eta_1=t\dd{x}/2y$이다. $\dd{X}/2Y$, $\dd{x}/2y$, $\dd{x}/2v$는 각 chart에서 $\omega_\pi$의 section이므로, $\eta_0$과 $\eta_1$은 $\mathcal{C}$에서 separating node 한 점을 제외한 곳의 $\omega_\pi$의 section이다. $\mathcal{C}\rightarrow T$는 flat이고 fiber가 reduced curve이므로 $\mathcal{C}$의 depth는 이 점에서 $2$이고, 두 section은 $\mathcal{C}$ 전체로 확장된다. $t=0$에서 $\eta_1$은 $E_1$에서 $\dd{X}/2Y$이고 $E_2$에서 $0$이며, $\eta_0$은 $E_2$에서 $\dd{x}/2v$이고 $E_1$에서 $0$이다. 따라서 이들은 $2$차원 공간 $H^0(\mathcal{C}_0,\omega_{\mathcal{C}_0})=H^0(E_1,\omega_{E_1})\oplus H^0(E_2,\omega_{E_2})$의 basis이고, $t=0$의 근방에서 $\mathbb{E}$의 basis이다. 

$\Delta_1$의 곡선은 marked point를 하나 갖는 genus $1$의 stable curve $(E_1,q_1)$과 $(E_2,q_2)$를 붙인 것이다. $E_i$는 irreducible이고 $\omega_{E_i}\cong\mathcal{O}_{E_i}$이므로 $h^0(E_i,\mathcal{O}(q_i))=1$, $h^0(E_i,\mathcal{O}(2q_i))=2$이고, $\mathcal{O}(2q_i)$는 $q_i$에서 ramify하는 double cover $E_i\rightarrow\mathbb{P}^1$을 정의한다. $E_i$의 arithmetic genus가 $1$이므로 이는 중복도가 $2$ 이하인 quartic이 정의하는 double cover이고, $q_i$는 그 simple root 위의 점이다. $E_1$에서는 이 점을 $\infty$로, $E_2$에서는 $0$으로 옮기고 $\infty$가 $E_2$의 branch point가 아니도록 한 다음 상수배를 조절하면 $E_1$과 $E_2$는 진술의 꼴이다. 마지막으로 $\mathcal{C}_0$의 separating node에서의 local equation이 $vw=t$이므로, [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="pid4n" }에 의하여 이 node에 대응하는 $\Delta_1$의 방정식의 pullback은 $t$와 같은 ideal을 생성한다. $\mathcal{C}_0$의 separating node는 하나뿐이므로 이것이 $\Delta_1$의 pullback이다. 
:::

[보조정리 5](#lem5){: data-lid="9hziw" }에서 $F_t$는 $t^2$의 polynomial이지만 family는 $t$를 parameter로 가져야 한다. $s=t^2$을 parameter로 하면 $\y^2=F_t(\x)$는 $s=0$에서 cusp을 갖고, stable reduction은 [§Stable reduction의 계산, ⁋명제 7](/ko/math/moduli_of_curves/computing_stable_reductions#prop7){: data-lid="cnw1t" }에서와 같이 base change를 요구한다. 아래의 계산에서 $\delta_1$의 계수는 $t$에 대한 order이다. 

::: 정리 6
$\operatorname{char}\mathbb{K}\neq2$라 하자. $\Pic(\overline{\mathcal{M}}_2)$는 $\lambda$와 $\delta_1$을 basis로 갖는 free abelian group이고, 여기에서 

$$10\lambda=\delta_0+2\delta_1\tag{4}$$

이다. 
:::
::: 증명
$\overline{\mathcal{M}}_{1,1}$의 모든 곡선은 [보조정리 5](#lem5){: data-lid="3ahsb" }의 $E_1$의 꼴이고, 이는 $c$의 계수들의 공간 $\mathbb{A}^3$의 open subset으로 parametrize되므로 $\overline{\mathcal{M}}_{1,1}$은 irreducible이다. 같은 이유로 $\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}$도 irreducible이고, 그 clutching morphism에 의한 image $\Delta_1$도 irreducible이다. 따라서 $\operatorname{disc}(f)$의 divisor는 [명제 4](#prop4){: data-lid="yeduh" }에 의하여 어떤 정수 $k$에 대하여 $\Delta_0+k\Delta_1$이다. 

[보조정리 5](#lem5){: data-lid="itzty" }에서 $c$와 $g$가 중근을 갖지 않도록 택하자. $\mathcal{C}_0$은 $\Delta_0$에 속하지 않고 $\Delta_1$의 pullback은 $\{t=0\}$이므로, $k$는 $\operatorname{disc}(f)$의 이 family로의 pullback의 $t=0$에서의 order이다. $t\neq0$에서 $\mathbb{E}$의 basis $x_0=x\dd{x}/2y$, $x_1=\dd{x}/2y$에 대응하는 sextic은 [명제 1](#prop1){: data-lid="p27qu" }에 의하여 $F_t$이고, $x_0\wedge x_1=t^{-1}\eta_0\wedge\eta_1$이므로 pullback은 

$$\operatorname{disc}(F_t)(x_0\wedge x_1)^{\otimes10}=t^{-10}\operatorname{disc}(F_t)(\eta_0\wedge\eta_1)^{\otimes10}$$

이다. $F_t$의 여섯 해 가운데 $t\rightarrow0$일 때 서로 가까워지는 것은 $c$의 해 $r_1,r_2,r_3$에서 온 $t^2r_1,t^2r_2,t^2r_3$뿐이다. $F_t$의 최고차항의 계수는 $t$와 무관하므로 $\operatorname{disc}(F_t)$는 $t=0$에서 소멸하지 않는 함수와 

$$\prod_{1\leq i<j\leq3}(t^2r_i-t^2r_j)^2=t^{12}\prod_{1\leq i<j\leq3}(r_i-r_j)^2$$

의 곱이다. 따라서 $k=12-10=2$이다. 

$\overline{\mathcal{M}}_2$는 smooth이므로 $\mathcal{U}$ 위의 line bundle은 $\overline{\mathcal{M}}_2$로 확장되고, 두 확장은 $\mathcal{O}(\Delta_1)$의 거듭제곱만큼 다르다. [명제 4](#prop4){: data-lid="su9p8" }에 의하여 $\Pic(\overline{\mathcal{M}}_2)$는 $\lambda$와 $\delta_1$로 생성된다. $m\lambda+n\delta_1=0$이면 $\mathcal{U}$로 제한하여 $m=0$이다. 그럼 $\mathcal{O}(n\Delta_1)$의 canonical section은 $\mathcal{U}$에서 소멸하지 않는 함수이고 [명제 4](#prop4){: data-lid="q52lz" }에 의하여 상수이므로 $n=0$이다. 
:::

(4)의 계수 $2$는 stack 위의 divisor $\Delta_1$에 대한 것이다. $\operatorname{char}\mathbb{K}=0$이라 하고 $\varpi:\overline{\mathcal{M}}_2\rightarrow\overline{M}_2$를 coarse moduli space로의 morphism이라 하면, [§Boundary의 stratification, ⁋명제 12](/ko/math/moduli_of_curves/boundary_strata#prop12){: data-lid="4lolv" }에 의하여 $\varpi^\ast[\overline{\Delta}_0]=\delta_0$이고 $\varpi^\ast[\overline{\Delta}_1]=2\delta_1$이므로 (4)는 

$$10\lambda=\varpi^\ast\bigl([\overline{\Delta}_0]+[\overline{\Delta}_1]\bigr)$$

이다. 즉 $\delta_1$은 coarse space의 class로는 $[\overline{\Delta}_1]/2$에 해당한다. 

::: 예시 7
$\mathbb{K}=\mathbb{C}$라 하고 (4)를 서로 다른 family에서 확인하자. 

1. Clutching morphism $\xi_1:\overline{\mathcal{M}}_{1,1}\times\overline{\mathcal{M}}_{1,1}\rightarrow\overline{\mathcal{M}}_2$에 의한 $\mathbb{E}$의 pullback은 두 factor의 Hodge bundle의 direct sum이다. $\lambda_i$를 $i$번째 factor에서의 $\lambda$의 pullback이라 하면 $\xi_1^\ast\lambda=\lambda_1+\lambda_2$이다. $\overline{\mathcal{M}}_{1,1}$에서 $\psi_1=\lambda$이고 $\delta_0=12\lambda$이므로 ([§타원곡선의 moduli stack, ⁋정리 3](/ko/math/moduli_of_curves/elliptic_curves#thm3){: data-lid="xc2di" }), [§Boundary의 stratification, ⁋예시 11](/ko/math/moduli_of_curves/boundary_strata#ex11){: data-lid="7ux04" }에 의하여 

    $$\xi_1^\ast\delta_0=12(\lambda_1+\lambda_2),\qquad\xi_1^\ast\delta_1=-(\lambda_1+\lambda_2)$$
    
    이고, $10=12-2$이다. 

2. 타원곡선 $E$와 그 위의 점 $q_0$을 고정하고, $E$를 움직이는 점 $q\in E$와 $q_0$에서 붙이자. 이 family는 $E\times E$를 $(q_0,q_0)$에서 blowup한 surface에서 $\{q_0\}\times E$와 diagonal의 proper transform인 두 section을 붙인 것이다. 두 section의 self-intersection은 모두 $0-1=-1$이다. $q\neq q_0$인 곡선은 이 붙인 점 하나만을 node로 가지며, $q=q_0$에서는 exceptional curve의 두 점을 붙인 nodal rational curve가 $E$와 separating node에서 만난다. Blowup이 smooth이므로 separating node의 local equation은 $xy=s$이고 $\deg\delta_1=1$이다. $\delta_0$에 대해서는 [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="8r70e" }에 의하여 $\mathcal{O}(\Delta_0)$의 pullback이 두 section의 normal bundle의 tensor product이므로 $\deg\delta_0=-1-1=-2$이다. $\mathbb{E}$는 $H^0(E,\omega_E)\otimes\mathcal{O}$의 residue에 의한 $\mathcal{O}$의 extension이므로 ([§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="z1zgd" }) $\deg\lambda=0$이다. 따라서 (4)는 $0=-2+2$이다. 

3. $\mathbb{P}^1\times\mathbb{P}^1$에서 bidegree가 $(6,2k)$인 일반적인 smooth curve를 branch locus로 갖는 double cover $S$를 둘째 factor 위의 family로 보자. $\mathbb{E}=\mathcal{O}(k)^{\oplus2}$이므로 $\deg\lambda=2k$이다. $S$는 smooth이고 separating node를 갖는 fiber는 없으며, node를 갖는 fiber는 $\operatorname{disc}$의 해에 대응하므로 $10\cdot2k=20k$개이다. 따라서 (4)는 $20k=20k$이다. 

이 관계식은 $\overline{\mathcal{M}}_2$ 위의 적분도 준다. $\xi_0:\overline{\mathcal{M}}_{1,2}\rightarrow\overline{\mathcal{M}}_2$에 의한 $\mathbb{E}$의 pullback은 genus $1$의 Hodge bundle의 $\mathcal{O}$에 의한 extension이고, family $\pi$에서 둘째 점을 잊어 $\pi'$을 얻는 contraction을 $c$라 하면 $c_\ast\omega_\pi\cong\omega_{\pi'}$이므로 이 Hodge bundle은 $\overline{\mathcal{M}}_{1,1}$의 것의 pullback이다. ([§Universal curve와 stabilization, ⁋보조정리 2](/ko/math/moduli_of_curves/universal_curves#lem2){: data-lid="mg0x3" }) 따라서 $(\xi_0^\ast\lambda)^2=0$이다. $\xi_0$과 $\xi_1$은 각각 $\Delta_0$과 $\Delta_1$로의 degree $2$의 morphism이므로 ([§Boundary의 stratification, ⁋정리 6](/ko/math/moduli_of_curves/boundary_strata#thm6){: data-lid="38z9w" }), [§타원곡선의 moduli stack, ⁋따름정리 4](/ko/math/moduli_of_curves/elliptic_curves#cor4){: data-lid="z3eiz" }에 의하여 

$$10\int_{\overline{\mathcal{M}}_2}\lambda^3=\int_{\overline{\mathcal{M}}_2}\lambda^2(\delta_0+2\delta_1)=0+\int_{\overline{\mathcal{M}}_{1,1}^2}(\lambda_1+\lambda_2)^2=2\cdot\frac{1}{24^2}=\frac{1}{288}$$

이고, $\int_{\overline{\mathcal{M}}_2}\lambda^3=1/2880$이다. 
:::

## Binary sextic의 GIT quotient

[§Geometric invariant theory, ⁋명제 16](/ko/math/moduli_of_curves/geometric_invariant_theory#prop16){: data-lid="jw0kh" }에 의하여 sextic $F$가 stable인 것은 중복도가 모두 $2$ 이하인 것과, semistable인 것은 $3$ 이하인 것과 동치이다. 즉 $V_6^{\leq2}$는 stable인 sextic들의 집합이다. GIT quotient를 

$$Y=\mathbb{P}(V_6)/\mkern-6mu/\SL_2=\Proj R$$

로 적자. [§Geometric invariant theory, ⁋명제 16](/ko/math/moduli_of_curves/geometric_invariant_theory#prop16){: data-lid="rra5p" } 다음에서 보았듯이 triple root를 갖는 semistable sextic은 모두 $\x_0^3\x_1^3$과 같은 점으로 가고, 이 점을 $y_0\in Y$라 하자. 

::: 정리 8
$\operatorname{char}\mathbb{K}\neq2$라 하자. 

1. $Y\setminus\{y_0\}$은 $\overline{\mathcal{M}}_2\setminus\Delta_1$의 coarse moduli space이고, $M_2$는 $\operatorname{disc}\neq0$으로 주어지는 $Y$의 affine open subset이다. 특히 $M_2$는 affine이다. 
2. $I\in R_d$에 대하여 $I(f)$는 $\overline{\mathcal{M}}_2$ 위의 $(\det\mathbb{E})^{\otimes d}(d\Delta_1)$의 section으로 확장된다. 적당한 $d>0$에 대하여 이들은 공통의 영점을 갖지 않고 morphism 
    
    $$\Phi:\overline{\mathcal{M}}_2\rightarrow Y$$
    
    를 정의한다. $\Phi$는 $\overline{\mathcal{M}}_2\setminus\Delta_1$에서 첫째 결과의 morphism이고, 집합으로서 $\Phi^{-1}(y_0)=\Delta_1$이다. 
:::
::: 증명
$X=\mathbb{P}(V_6)$이라 하자. Stable이 아닌 semistable point들의 image는 $y_0$뿐이므로 [§Geometric invariant theory, ⁋정리 8](/ko/math/moduli_of_curves/geometric_invariant_theory#thm8){: data-lid="gxk8l" }의 $Y^\mathrm{s}$는 $Y\setminus\{y_0\}$이고, [§Geometric invariant theory, ⁋명제 15](/ko/math/moduli_of_curves/geometric_invariant_theory#prop15){: data-lid="ztq2t" }에 의하여 이는 $[X^\mathrm{s}/\SL_2]$의 coarse moduli space이다. Algebraic space $Z$로의 morphism $\mathcal{U}\rightarrow Z$는 $\GL_2$-invariant morphism $V_6^{\leq2}\rightarrow Z$와 같다. $c\in\mathbb{G}_m\subseteq\GL_2$는 $V_6$에 $c^{-2}$를 곱하는 것으로 act하고 $V_6\setminus\{0\}\rightarrow X$는 $\mathbb{G}_m$-torsor이므로, 이는 $\SL_2$-invariant morphism $X^\mathrm{s}\rightarrow Z$, 즉 $[X^\mathrm{s}/\SL_2]\rightarrow Z$와 같다. $\mathbb{K}$-point들의 isomorphism class도 두 stack에서 모두 $X^\mathrm{s}$의 $\SL_2$-orbit이므로 $Y\setminus\{y_0\}$은 $\mathcal{U}$의 coarse moduli space이다. 중근을 갖지 않는 sextic은 stable이고 $\operatorname{disc}\in R_{10}$이므로 $M_2$는 affine open subset $Y_{\operatorname{disc}}$이다. 

[보조정리 5](#lem5){: data-lid="b8813" }의 family에서 $I(f)$의 pullback은 

$$I(F_t)(x_0\wedge x_1)^{\otimes d}=t^{-d}I(F_t)(\eta_0\wedge\eta_1)^{\otimes d}\tag{5}$$

이고, $I(F_t)$는 $t^2$의 polynomial이다. $\Delta_1$의 모든 점은 이러한 family의 $\mathcal{C}_0$이므로, 이를 $\Delta_1$의 일반적인 점으로 택하면 $I(f)$의 $\Delta_1$에서의 order는 (5)의 $t=0$에서의 order와 같다. 따라서 $I(f)$는 $\Delta_1$에서 많아야 order $d$의 pole을 갖고, $(\det\mathbb{E})^{\otimes d}(d\Delta_1)$의 section으로 확장된다. 이 section이 $\mathcal{C}_0$에서 $0$이 아닌 것은 $I(F_0)\neq0$인 것과 동치이다. $F_0=\x^3g(\x)$는 중복도가 $3$ 이하이므로 semistable이고, [보조정리 5](#lem5){: data-lid="w8dkg" }에 의하여 $\Delta_1$의 모든 점은 이러한 $\mathcal{C}_0$이다. $\mathcal{U}$의 점에 대응하는 sextic도 semistable이므로, $\overline{\mathcal{M}}_2$의 각 점에서 $0$이 아닌 $I(f)$가 존재한다. $R$은 finitely generated이므로 $d$를 택하여 $\bigoplus_nR_{nd}$가 $R_d$로 생성되도록 할 수 있다. 그럼 $R_d$의 원소들이 정의하는 section들은 공통의 영점을 갖지 않고 $\overline{\mathcal{M}}_2\rightarrow\Proj\bigoplus_nR_{nd}=Y$를 정의한다. 이는 $\mathcal{U}$에서 $F$를 $Y$에서의 그 image로 보내고, (5)에 의하여 $\mathcal{C}_0$을 $F_0$의 image $y_0$으로 보낸다. 
:::

[정리 8](#thm8){: data-lid="ga98x" }에 의하여 $\Phi$가 유도하는 $\overline{M}_2\rightarrow Y$는 divisor $\overline{\Delta}_1$을 한 점으로 contract하고 그 밖에서 isomorphism이다. [보조정리 5](#lem5){: data-lid="szq7u" }의 family에서 $F_t$는 $t^2$에만 의존하므로 $y_0$에서 소멸하는 함수의 $\Phi$에 의한 pullback은 $\Delta_1$에서 order $2$ 이상으로 소멸하고, 따라서 scheme으로서의 $\Phi^{-1}(y_0)$은 $\Delta_1$보다 크다. $\Phi$는 $\lambda+\delta_1$의 양의 배수로 정의되고, 실제로 [예시 7](#ex7){: data-lid="jzxmy" }의 계산에 의하여 $\xi_1^\ast(\lambda+\delta_1)=0$이다. $\operatorname{disc}$를 $10(\lambda+\delta_1)$의 section으로 보았을 때의 divisor는 (4)에 의하여 $\Delta_0+12\Delta_1$이고, 계수 $12$는 [정리 6](#thm6){: data-lid="o332m" }의 증명에서 얻은 $\operatorname{disc}(F_t)$의 order이다. 

$M_2$가 affine이라는 것은 smooth curve만으로 이루어진 family를 크게 제한한다. $T$가 connected proper variety이고 $\mathcal{C}\rightarrow T$가 genus $2$의 smooth curve의 family이면 $T\rightarrow M_2$는 상수이므로 모든 geometric fiber가 서로 isomorphic이다. 

$Y$ 자체는 invariant ring으로 적을 수 있다. $\operatorname{char}\mathbb{K}\neq2,3,5$이면 $R$은 차수가 $2,4,6,10,15$인 원소 $I_2,I_4,I_6,I_{10},I_{15}$로 생성되고, 앞의 넷은 algebraically independent이며 $I_{15}^2\in\mathbb{K}[I_2,I_4,I_6,I_{10}]$이라는 것이 Clebsch와 Igusa의 고전적인 결과이고, 여기에서는 이를 증명 없이 사용한다. 

::: 따름정리 9
$\operatorname{char}\mathbb{K}\neq2,3,5$라 하자. 그럼 $I_{10}=\operatorname{disc}$로 택할 수 있고 

$$Y\cong\mathbb{P}(2,4,6,10)\cong\mathbb{P}(1,2,3,5),\qquad M_2\cong\mathbb{A}^3/\mu_5$$

이다. 여기에서 $\mu_5$는 $\mathbb{A}^3$에 weight $1,2,3$으로 act한다. $\mathbb{A}^3$의 원점은 곡선 $\y^2=\x(\x^5-1)$에 대응한다. 
:::
::: 증명
$F=\x_0^5\x_1-\x_1^6$을 생각하자. $\diag(u,u^{-1})$은 $\alpha\x_0^5\x_1+\beta\x_1^6$을 $u^{-4}\alpha\x_0^5\x_1+u^6\beta\x_1^6$으로 보낸다. 따라서 $I\in R_d$를 $\alpha,\beta$의 polynomial로 보면 $4i=6j$이고 $i+j=d$인 $\alpha^i\beta^j$만 나타나고, 이 때 $i=3d/5$이므로 $5\mid d$이다. 그러므로 $I_2(F)=I_4(F)=I_6(F)=0$이다. 한편 $\operatorname{char}\mathbb{K}\neq5$이므로 $F$는 중근을 갖지 않고 $\operatorname{disc}(F)\neq0$이다. $\operatorname{disc}\in R_{10}$은 $I_{10}$의 상수배와 $I_2,I_4,I_6$의 polynomial의 합이므로 그 상수는 $0$이 아니고, $I_{10}$을 $\operatorname{disc}$로 바꿀 수 있다. 

$R$의 짝수 차수 부분은 $\mathbb{K}[I_2,I_4,I_6,I_{10}]$이므로 $Y=\Proj R$은 $\mathbb{P}(2,4,6,10)$이고, 차수를 모두 $2$로 나누어 $\mathbb{P}(1,2,3,5)$를 얻는다. [정리 8](#thm8){: data-lid="pkh6x" }에 의하여 $M_2$는 weight $5$의 좌표가 $0$이 아닌 부분이고, 이 좌표를 $1$로 만들면 남는 group은 $\mu_5$이다. 원점은 $I_2=I_4=I_6=0$인 점이므로 $\y^2=\x^5-1$에 대응하고, $\x$를 $1/\x$로 바꾸고 상수배를 조절하면 이는 $\y^2=\x(\x^5-1)$이다. 
:::

이 원점은 [§Stable curve의 stack, ⁋예시 12](/ko/math/moduli_of_curves/stack_of_stable_curves#ex12){: data-lid="exhib" }에서 deformation으로부터 계산한 singular point이고, 거기에서 얻은 weight $1,2,3$이 여기에서는 invariant의 차수로 나타난다. $\mu_5$는 원점 밖에서 자유롭게 act하므로 $M_2$의 singular point는 이 점뿐이다. 

::: 예시 10
[§Stable curve, ⁋예시 12](/ko/math/moduli_of_curves/stable_curves#ex12){: data-lid="q6bsc" }의 일곱 graph를 sextic과 대응시키자. 중복도가 $2$ 이하인 sextic에서 double root는 그 위의 node 하나를 준다. Double root가 없으면 $\Gamma_1$, 하나이면 $\Gamma_2$, 둘이면 $\Gamma_4$이다. 셋이면 $F=G^2$이므로 곡선 $\y^2=G(\x)^2$은 $y=\pm G(x)$의 두 $\mathbb{P}^1$이 $G$의 세 해에서 만나는 것이고, 이는 $\Gamma_6$이다. 앞의 셋은 $F$가 제곱이 아니므로 irreducible이다. 

나머지 $\Gamma_3$, $\Gamma_5$, $\Gamma_7$은 separating node를 갖고, [보조정리 5](#lem5){: data-lid="tyeqr" }의 $c$와 $g$ 가운데 double root를 갖는 것이 각각 없거나, 하나이거나, 둘인 경우이다. 이에 대응하는 $F_0=\x^3g(\x)$는 $y_0$으로 간다. 즉 $c$와 $g$를 바꾸어 얻는 stable curve들은 $\overline{M}_2$에서 $2$차원의 locus를 이루지만 $Y$에서는 모두 한 점이 된다. $\y^2=\x^3g(\x)$는 $\x=0$에서 cusp을 갖는 곡선이고 이 cusp에서의 normalization은 $E_2$이므로, sextic $F_0$ 자체는 $E_2$를 결정하지만 $E_1$은 결정하지 않는다. 

$\operatorname{char}\mathbb{K}\neq2,3$이라 하고 $g$를 중근을 갖지 않도록 고정하자. $a,b$가 $a(0)=b(0)=0$이고 $4a^3+27b^2\neq0$인 $s$의 함수일 때, $\y^2=(\x^3+a(s)\x+b(s))g(\x)$의 $s\rightarrow0$에서의 극한은 $Y$에서는 언제나 $y_0$이다. 반면 $\overline{M}_2$에서의 극한은 $E_2$에 elliptic tail $E_1$을 붙인 곡선이고, $j(E_1)$은 [§Stable reduction의 계산, ⁋명제 7](/ko/math/moduli_of_curves/computing_stable_reductions#prop7){: data-lid="a4q89" }에 의하여 $1728\cdot4a^3/(4a^3+27b^2)$의 극한이므로 $\mathbb{P}^1$의 모든 값을 가질 수 있다. 
:::

---

**참고문헌**

**[Igu]** J. Igusa, *Arithmetic variety of moduli for genus two*, Annals of Mathematics, 1960.  
**[Vis]** A. Vistoli, *The Chow ring of $\mathcal{M}_2$*, Inventiones Mathematicae, 1998.  
**[Mum]** D. Mumford, *Towards an enumerative geometry of the moduli space of curves*, in *Arithmetic and geometry, Vol. II*, Birkhäuser, 1983.  
**[Has]** B. Hassett, *Classical and minimal models of the moduli space of curves of genus two*, in *Geometric methods in algebra and number theory*, Birkhäuser, 2005.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.
