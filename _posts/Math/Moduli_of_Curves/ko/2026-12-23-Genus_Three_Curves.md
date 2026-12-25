---
title: "Genus 3 곡선의 moduli"
description: "Genus 3의 smooth curve를 plane quartic과 hyperelliptic curve로 나누고, hyperelliptic locus가 smooth divisor임을 보인다. Canonical ring의 곱셈이 정의하는 determinant의 vanishing order를 계산하여 그 closure의 class를 Hodge class와 boundary divisor로 나타내며, theta characteristic의 parity로부터 plane quartic의 bitangent가 28개임을 증명한다."
excerpt: "Plane quartic과 hyperelliptic divisor, 관계식 9λ=δ₀+3δ₁+[H], theta characteristic과 28개의 bitangent"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/genus_three_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 18

published: false
---

Genus $2$의 곡선은 모두 hyperelliptic이었지만, genus $3$의 일반적인 곡선은 plane quartic이고 hyperelliptic curve는 $\mathcal{M}_3$에서 codimension $1$의 locus를 이룬다. 이번 글에서는 이 두 종류의 곡선이 하나의 family 안에서 어떻게 이어지는지 본다. 이로부터 hyperelliptic locus의 closure의 class를 $\overline{\mathcal{M}}_3$에서 계산하고, 두 종류의 곡선의 theta characteristic을 비교하여 smooth plane quartic이 $28$개의 bitangent를 갖는다는 것을 증명한다. 

이번 글에서 $T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이다. 표수에 대한 가정은 필요한 곳에서 따로 적는다. Stable curve의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 [§Genus 2 곡선의 moduli](/ko/math/moduli_of_curves/genus_two_curves){: data-lid="tctoq" }에서와 같이 $\mathbb{E}=\pi_\ast\omega_\pi$라 하고 이를 Hodge bundle이라 부른다. 이는 rank $g$의 vector bundle이고 base change와 교환되므로 ([§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="ukm1l" }) $\overline{\mathcal{M}}_g$ 위의 vector bundle을 정의한다. $\lambda=c_1(\mathbb{E})$라 하고, boundary divisor $\Delta_0,\Delta_1$과 그 class $\delta_0,\delta_1$은 [§Boundary의 stratification, ⁋정의 8](/ko/math/moduli_of_curves/boundary_strata#def8){: data-lid="15vdy" }의 것이다. 

## Plane quartic과 hyperelliptic curve

Genus $g\geq2$의 smooth curve $C$가 *hyperelliptic*이라는 것은 degree $2$의 morphism $f:C\rightarrow\mathbb{P}^1$이 존재하는 것이다. Genus $3$에서 $C$가 hyperelliptic이 아니면 [§곡선의 family, §§3g-3의 계산](/ko/math/moduli_of_curves/families_of_curves#3g-3의-계산){: data-lid="gk1yu" }에서 본 것과 같이 $\omega_C$는 very ample이고 $C$는 smooth plane quartic이다. 두 경우는 다음의 linear map으로 구별된다. 

::: 보조정리 1
$C$를 genus $3$의 smooth curve라 하자. $H^0(C,\omega_C)$의 두 원소의 곱이 정의하는 $6$차원 벡터공간들 사이의 linear map

$$\mu_C:\Sym^2H^0(C,\omega_C)\rightarrow H^0(C,\omega_C^{\otimes2})$$

이 isomorphism인 것은 $C$가 hyperelliptic이 아닌 것과 동치이다. $C$가 hyperelliptic이면 $\ker\mu_C$는 rank $3$인 quadratic form 하나로 생성된다. 
:::
::: 증명
$\Sym^2$의 차원은 $6$이고 $h^0(C,\omega_C^{\otimes2})=3g-3=6$이다. $C$가 hyperelliptic이 아니면 $\ker\mu_C$의 원소는 irreducible인 plane quartic $C\subseteq\mathbb{P}^2$에서 $0$인 $2$차 polynomial이고, 그러한 것은 $0$뿐이다. 

$f:C\rightarrow\mathbb{P}^1$이 degree $2$라 하고 $\mathcal{P}=f^\ast\mathcal{O}(1)$, $u,v\in H^0(C,\mathcal{P})$를 $\mathbb{P}^1$의 좌표의 pullback이라 하자. $u/v$는 상수가 아니므로 $u,v$의 $0$이 아닌 homogeneous polynomial은 $C$에서 $0$이 아니다. 따라서 $h^0(C,\mathcal{P}^{\otimes2})\geq3$이고, $\deg\mathcal{P}^{\otimes2}=4$이므로 Riemann–Roch 정리에 의하여 

$$h^0(C,\omega_C\otimes\mathcal{P}^{\otimes(-2)})=h^0(C,\mathcal{P}^{\otimes2})-(4+1-3)\geq1$$

이다. 좌변은 degree $0$의 line bundle의 section들의 공간이므로 $\omega_C\cong\mathcal{P}^{\otimes2}$이고, $H^0(C,\omega_C)$는 $u^2,uv,v^2$을 basis로 갖는다. $\mu_C$의 image는 $u,v$의 $4$차 homogeneous polynomial들이 이루는 $5$차원 공간이므로 $\ker\mu_C$는 $1$차원이고, 이는 $u^2\cdot v^2-(uv)^2$으로 생성된다. 
:::

증명에서 $C$가 hyperelliptic이면 $\omega_C$가 정의하는 morphism $C\rightarrow\mathbb{P}^2$는 $f$와 conic $\mathbb{P}^1\hookrightarrow\mathbb{P}^2$의 합성이고, $\ker\mu_C$는 이 conic의 방정식이다. 

$\pi:\mathcal{C}\rightarrow T$가 genus $3$의 stable curve의 family이면 $\pi_\ast\omega_\pi^{\otimes2}$는 rank $6$의 vector bundle이고 base change와 교환된다. ([§Stable curve, ⁋명제 6](/ko/math/moduli_of_curves/stable_curves#prop6){: data-lid="h54an" }) 따라서 곱셈은 $\overline{\mathcal{M}}_3$ 위의 rank $6$의 vector bundle들 사이의 morphism

$$\mu:\Sym^2\mathbb{E}\rightarrow\pi_\ast\omega_\pi^{\otimes2}\tag{1}$$

과 line bundle $(\det\Sym^2\mathbb{E})^\vee\otimes\det\pi_\ast\omega_\pi^{\otimes2}$의 section $\det\mu$를 정의한다. $\mathcal{M}_3$에서 $\det\mu$의 zero scheme을 $\mathcal{H}_3\subseteq\mathcal{M}_3$으로 적자. [보조정리 1](#lem1){: data-lid="rns3a" }에 의하여 그 점들은 정확히 hyperelliptic curve들이다. 

::: 명제 2
$\operatorname{char}\mathbb{K}\neq2$라 하자. $\mathcal{H}_3$은 $\mathcal{M}_3$의 smooth divisor이다. 즉 $\mathcal{H}_3$은 차원이 $5$인 smooth closed substack이고, $\det\mu$는 $\mathcal{H}_3$의 모든 점에서 order $1$로 소멸한다. 
:::
::: 증명
$C$를 genus $3$의 hyperelliptic curve라 하면 $C$는 중근을 갖지 않는 binary octic $h$에 대하여 $w^2=h(u,v)$로 주어진다. $\x\mapsto u^2$, $\y\mapsto uv$, $\z\mapsto v^2$은 $\x,\y,\z$의 $4$차 polynomial들에서 binary octic들로의 전사를 정의하므로, $h(u,v)=-F(u^2,uv,v^2)$인 $4$차 polynomial $F$를 택할 수 있다. $q=\x\z-\y^2$이라 하고 weight가 $1,1,1,2$인 좌표 $\x,\y,\z,\w$에 대하여 

$$\mathcal{C}=\{q=s\w,\quad\w^2+F=0\}\subseteq\mathbb{P}(1,1,1,2)\times\mathbb{A}^1_s\tag{2}$$

이라 하자. 둘째 식에 의하여 $\mathcal{C}$는 $\x=\y=\z=0$인 점을 지나지 않는다. $s=0$에서의 fiber는 conic $q=0$ 위의 double cover $\w^2=h(u,v)$이므로 $C$이고, $s\neq0$에서의 fiber는 $\w=q/s$를 대입한 plane quartic $q^2+s^2F=0$이다. $C$는 두 방정식이 정의하는 smooth complete intersection이므로, $\mathbb{A}^1$에서의 $0$의 어떤 open neighborhood $B$ 위에서 $\mathcal{C}$는 genus $3$의 smooth curve의 family이다. 

$\mathcal{O}_\mathcal{C}(1)$은 fiber에서 degree $4$이고 linearly independent한 세 section $x,y,z$를 가지므로, [보조정리 1](#lem1){: data-lid="ln5u4" }의 증명에서와 같이 Riemann–Roch 정리에 의하여 각 fiber에서 $\omega$와 isomorphic하다. [§Cohomology와 base change, ⁋따름정리 15](/ko/math/moduli_of_curves/cohomology_and_base_change#cor15){: data-lid="760ja" }에 의하여 $B$를 줄이면 $\mathcal{O}_\mathcal{C}(1)\cong\omega_\pi$이고, $x,y,z$는 $\mathbb{E}$의 basis이다. $s=0$에서 $H^0(C,\omega_C^{\otimes2})$는 $u,v$의 $4$차 polynomial들과 $w$로 생성되므로 [보조정리 1](#lem1){: data-lid="i2yhe" }의 차원 계산에 의하여 $x^2,xy,xz,yz,z^2,w$를 basis로 갖는다. 이들은 $0$의 근방에서 $\pi_\ast\omega_\pi^{\otimes2}$의 basis이고, $\Sym^2\mathbb{E}$의 basis $x^2,xy,xz,yz,z^2,y^2$에 대하여 $\mu$는 앞의 다섯 원소를 보존하며 

$$\mu(y^2)=xz-sw$$

이다. 따라서 $\det\mu=-s$이다. 

$V\rightarrow\mathcal{M}_3$을 étale atlas, $v\in V$를 $C$에 대응하는 점이라 하자. (2)의 family는 $s=0$의 étale neighborhood에서 $V$로의 morphism을 주고, 이를 따른 $\det\mu$의 pullback은 $s=0$에서 order $1$로 소멸한다. 따라서 $v$에서 $\det\mu$의 differential은 $0$이 아니고, $V$는 차원이 $6$인 smooth scheme이므로 원하는 결과를 얻는다. 
:::

(2)의 family에서 plane quartic $q^2+s^2F=0$은 $s\rightarrow0$일 때 중복된 conic $q^2=0$으로 가지만, moduli에서의 극한은 이 conic의 double cover이고 그 branch point는 $q=F=0$인 여덟 점이다. 이는 [§Stable reduction의 계산, ⁋예시 11](/ko/math/moduli_of_curves/computing_stable_reductions#ex11){: data-lid="66bda" }에서 $q^2+tF=0$에 base change $t=s^2$을 취하여 얻은 것이다. [명제 2](#prop2){: data-lid="kkfao" }는 $\mathcal{H}_3$에 transversal한 parameter가 $t$가 아니라 $s$임을 말해 준다. $s\mapsto-s$는 (2)에서 $w\mapsto-w$로 들어올려지고, $s=0$에서 이는 hyperelliptic involution이다. 

$\mathcal{H}_3$의 complement는 quartic들의 공간의 quotient이다. $U\subseteq\mathbb{P}^{14}$를 smooth plane quartic들의 open subset이라 하자. 

::: 명제 3
임의의 표수에서 $\mathcal{M}_3\setminus\mathcal{H}_3\cong[U/\PGL_3]$이고, 그 coarse moduli space는 affine이다. 특히 $\mathcal{M}_3\setminus\mathcal{H}_3$의 차원은 $14-8=6$이다. 
:::
::: 증명
$\pi:\mathcal{C}\rightarrow T$를 fiber가 hyperelliptic이 아닌 genus $3$의 smooth curve의 family라 하자. 각 fiber에서 $\omega_C$는 very ample이므로 [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="2s0du" }에 의하여 $\mathcal{C}\rightarrow\mathbb{P}(\mathbb{E}^\vee)$은 closed embedding이고, 그 image는 fiber마다 smooth plane quartic인 relative Cartier divisor이다. $P_\mathcal{C}$를 $T$-isomorphism $\mathbb{P}(\mathbb{E}^\vee)\rightarrow\mathbb{P}^2_T$들이 이루는 $\PGL_3$-torsor라 하면, $\iota$에 $\iota(\mathcal{C})$를 대응시키는 equivariant morphism $P_\mathcal{C}\rightarrow U$를 얻는다. 거꾸로 $U$ 위의 universal quartic $\pi:\mathcal{C}_U\rightarrow U$에서는 adjunction formula에 의하여 $\omega_\pi\cong\mathcal{O}(1)\otimes\pi^\ast\mathcal{O}_U(1)$이고, $U$에서 온 line bundle을 곱하는 것은 projective bundle을 바꾸지 않으므로 $\mathbb{P}(\mathbb{E}^\vee)\cong\mathbb{P}^2_U$이다. 이로부터 [§Stable curve의 stack, ⁋정리 6](/ko/math/moduli_of_curves/stack_of_stable_curves#thm6){: data-lid="11qlx" }의 증명에서와 같이 두 대응은 서로 역이다. 여기에서 필요한 것은 두 family 사이의 isomorphism이 $\mathbb{P}(\mathbb{E}^\vee)$들 사이의 유일한 isomorphism으로 확장된다는 것인데, 이는 isomorphism이 $\omega_\pi$를 보존하고 $C$가 $\mathbb{P}^2$의 어떤 직선에도 포함되지 않는 것에서 나온다. 

$U$는 quartic의 discriminant가 $0$이 아닌 부분이고, discriminant는 $\SL_3$-invariant인 $27$차 homogeneous polynomial이다. $\SL_3$의 center는 $\mathbb{P}^{14}$ 위의 $\mathcal{O}(3)$에 trivial하게 act하므로 $\mathcal{O}(3)$은 $\PGL_3$-linearization을 갖고, discriminant는 $\mathcal{O}(3)^{\otimes9}$의 $\PGL_3$-invariant section이다. $U$의 점의 stabilizer는 quartic $C$의 automorphism group의 subgroup이므로 유한하다. 따라서 모든 orbit은 같은 차원을 갖고 $U$에서 closed이며, $U$의 점은 모두 stable이다. [§Geometric invariant theory, ⁋명제 15](/ko/math/moduli_of_curves/geometric_invariant_theory#prop15){: data-lid="jbxx5" }에 의하여 coarse moduli space는 GIT quotient의 affine open subset $\{\operatorname{disc}\neq0\}$이다. 
:::

$\mathcal{H}_3$의 곡선은 중근을 갖지 않는 binary octic으로 결정되므로 역시 affine인 공간으로 parametrize된다. 이로부터 다음을 얻는다. 

::: 따름정리 4
$\operatorname{char}\mathbb{K}\neq2$라 하자. $T$가 proper variety이고 $\pi:\mathcal{C}\rightarrow T$가 genus $3$의 smooth curve의 family라 하자. 각각의 곡선 $C$에 대하여 $\mathcal{C}_t\cong C$인 closed point $t$가 유한개이면 $\dim T\leq1$이다. 
:::
::: 증명
먼저 $T$가 connected reduced proper scheme이고 모든 fiber가 hyperelliptic이면 모든 fiber가 서로 isomorphic함을 보이자. $\mu$의 rank는 $5$로 일정하므로 $\ker\mu$는 $\Sym^2\mathbb{E}$의 line subbundle이고, $\mathbb{P}(\mathbb{E}^\vee)$에서 smooth conic의 family $\mathcal{Q}\rightarrow T$를 정의한다. $\mathcal{C}\rightarrow\mathcal{Q}$는 degree $2$의 finite flat morphism이고 그 branch divisor는 fiber에서 서로 다른 여덟 점이다. $\mathcal{Q}$는 étale-local하게 $\mathbb{P}^1\times T$이고 이 trivialization은 $\PGL_2$의 원소를 제외하고 유일하므로, branch divisor는 $T$에서 $\mathbb{P}(V_8)/\mkern-6mu/\SL_2$의 affine open subset $\{\operatorname{disc}\neq0\}$으로의 morphism을 정의한다. $T$는 connected이고 proper이므로 이는 상수이다. 이 open subset의 점은 여덟 점의 집합의 $\PGL_2$-orbit이고, 이는 double cover를 결정한다. 

일반적인 경우에 $D\subseteq T$를 $\det\mu$의 zero locus라 하자. $D=\emptyset$이면 $T$에서 [명제 3](#prop3){: data-lid="nfcv0" }의 affine scheme으로의 morphism은 상수이므로 가정에 의하여 $\dim T=0$이다. $D\neq\emptyset$이면 $D$의 모든 component는 차원이 $\dim T-1$ 이상이고, 앞의 결과와 가정에 의하여 유한집합이다. 따라서 $\dim T\leq1$이다. 
:::

## Hyperelliptic divisor의 class

$\overline{\mathcal{H}}_3$을 $\mathcal{H}_3$의 $\overline{\mathcal{M}}_3$에서의 closure라 하자. $\det\mu$는 $\overline{\mathcal{M}}_3$ 전체에서 정의되므로, 이것이 section인 line bundle의 class와 boundary에서의 vanishing order를 알면 $[\overline{\mathcal{H}}_3]$을 계산할 수 있다. 먼저 line bundle의 class를 구하자. 아래에서 line bundle과 그 $c_1$을 구별하지 않고, $\delta=[\Delta]$는 boundary 전체의 class이다. 

::: 보조정리 5
$g\geq2$라 하자. 임의의 표수에서, $\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$의 등식

$$c_1(\pi_\ast\omega_\pi^{\otimes2})=13\lambda-\delta$$

이 성립한다. 
:::
::: 증명
[§Stable curve의 stack, ⁋정리 6](/ko/math/moduli_of_curves/stack_of_stable_curves#thm6){: data-lid="qyj03" }의 isomorphism $\overline{\mathcal{M}}_g\cong[\mathcal{K}/\PGL_{N+1}]$을 생각하자. $\mathcal{K}$는 $\overline{\mathcal{M}}_g$ 위에서 smooth인 smooth quasi-projective scheme이고, $\overline{\mathcal{M}}_g$가 irreducible이므로 ([§모듈라이 공간의 기약성, ⁋정리 15](/ko/math/moduli_of_curves/irreducibility#thm15){: data-lid="2zkgb" }) $\mathcal{K}$도 irreducible이다. 우선 pullback $\Pic(\overline{\mathcal{M}}_g)\rightarrow\Pic(\mathcal{K})$가 단사임을 보이자. Kernel의 원소는 trivial line bundle 위의 $\PGL_{N+1}$-action이고, 이는 $\PGL_{N+1}\times\mathcal{K}$ 위의 unit $c(\alpha,x)$로 주어지며 $c(1,x)=1$이다. $\SL_{N+1}$은 $\mathbb{G}_a$와 isomorphic한 subgroup들로 생성되고 $\mathbb{A}^1$ 위의 unit은 상수이므로, $\SL_{N+1}$ 위의 unit은 상수이다. 따라서 $c(\alpha,x)=c(1,x)=1$이다. 이제 원하는 등식을 $\Pic(\mathcal{K})\otimes\mathbb{Q}=A^1(\mathcal{K})_\mathbb{Q}$에서 보이면 된다. 

$\pi:\mathcal{C}\rightarrow\mathcal{K}$를 universal family, $\mathcal{Z}\subseteq\mathcal{C}$를 그 singular locus라 하자. [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="c1z8l" }에 의하여 node에서의 local equation $xy=t_j$의 $t_j$는 $\mathcal{K}$의 regular system of parameters의 일부이므로, $\mathcal{C}$는 smooth이고 $\mathcal{Z}$는 codimension $2$의 smooth closed subscheme이다. 또 $\mathcal{Z}\rightarrow\mathcal{K}$는 finite이고 boundary의 generic point에서 isomorphism이므로 $\pi_\ast[\mathcal{Z}]=\delta$이다. $\mathcal{K}$의 generic fiber가 smooth이므로 [§Nodal curve와 dualizing sheaf, ⁋명제 12](/ko/math/moduli_of_curves/nodal_curves#prop12){: data-lid="tz0bn" }와 differential의 exact sequence는 

$$0\rightarrow\pi^\ast\Omega_\mathcal{K}\rightarrow\Omega_\mathcal{C}\rightarrow\Omega_{\mathcal{C}/\mathcal{K}}\rightarrow0,\qquad0\rightarrow\Omega_{\mathcal{C}/\mathcal{K}}\rightarrow\omega_\pi\rightarrow\omega_\pi\vert_\mathcal{Z}\rightarrow0$$

이다. $K=c_1(\omega_\pi)$라 하면, [\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 4](/ko/math/intersection_theory/grothendieck_riemann_roch#thm4){: data-lid="40unc" }에 의하여 $\operatorname{ch}(\omega_\pi\vert_\mathcal{Z})$는 $[\mathcal{Z}]$와 codimension이 $3$ 이상인 항들의 합이므로 

$$\operatorname{ch}(\Omega_\mathcal{C})-\pi^\ast\operatorname{ch}(\Omega_\mathcal{K})=1+K+\Bigl(\frac{K^2}{2}-[\mathcal{Z}]\Bigr)+\cdots$$

이다. 따라서 $T_\pi=T_\mathcal{C}-\pi^\ast T_\mathcal{K}\in K_0(\mathcal{C})$는 $c_1(T_\pi)=-K$와 $c_2(T_\pi)=\frac{1}{2}(c_1^2-2\operatorname{ch}_2)=[\mathcal{Z}]$를 만족하고, 

$$\operatorname{td}(T_\pi)=1-\frac{K}{2}+\frac{K^2+[\mathcal{Z}]}{12}+\cdots$$

이다. $\pi$에 [\[교차이론\] §Grothendieck–Riemann–Roch 정리의 증명, ⁋정리 8](/ko/math/intersection_theory/grothendieck_riemann_roch#thm8){: data-lid="6gs5k" }을 적용하고 projection formula로 $\operatorname{td}(T_\mathcal{K})$를 옮기면 $\operatorname{ch}(\pi_!\omega_\pi^{\otimes n})=\pi_\ast(\operatorname{ch}(\omega_\pi^{\otimes n})\operatorname{td}(T_\pi))$이고, 그 codimension $1$ 부분은 

$$c_1(\pi_!\omega_\pi^{\otimes n})=\pi_\ast\Bigl(\frac{n^2K^2}{2}-\frac{nK^2}{2}+\frac{K^2+[\mathcal{Z}]}{12}\Bigr)=\frac{6n^2-6n+1}{12}\pi_\ast(K^2)+\frac{\delta}{12}\tag{3}$$

이다. $n=1$이면 $R^1\pi_\ast\omega_\pi\cong\mathcal{O}_\mathcal{K}$이므로 좌변은 $\lambda$이고, $\pi_\ast(K^2)=12\lambda-\delta$를 얻는다. $n=2$이면 $R^1\pi_\ast\omega_\pi^{\otimes2}=0$이므로 $c_1(\pi_\ast\omega_\pi^{\otimes2})=\frac{13}{12}(12\lambda-\delta)+\frac{1}{12}\delta=13\lambda-\delta$이다. 
:::

$\mathbb{E}$의 rank가 $3$이므로 $c_1(\Sym^2\mathbb{E})=4\lambda$이다. 따라서 $\overline{\mathcal{M}}_3$에서 $\det\mu$의 divisor의 class는 

$$(13\lambda-\delta_0-\delta_1)-4\lambda=9\lambda-\delta_0-\delta_1\tag{4}$$

이다. 이제 boundary에서의 vanishing order만 남는다. $\Delta_0$의 일반적인 곡선은 smooth curve와 같이 irreducible plane quartic이지만, $\Delta_1$에서는 $\mu$의 rank가 떨어진다. 

::: 정리 6
$\operatorname{char}\mathbb{K}\neq2$라 하자. $\det\mu$의 divisor는 $\overline{\mathcal{H}}_3+2\Delta_1$이고, $\Pic(\overline{\mathcal{M}}_3)\otimes\mathbb{Q}$에서 

$$9\lambda=\delta_0+3\delta_1+[\overline{\mathcal{H}}_3]\tag{5}$$

이다. 
:::
::: 증명
[§모듈라이 공간의 기약성, ⁋따름정리 17](/ko/math/moduli_of_curves/irreducibility#cor17){: data-lid="apf1k" }에 의하여 $\Delta_0$과 $\Delta_1$은 irreducible이고, [명제 2](#prop2){: data-lid="iwajm" }에 의하여 $\mathcal{M}_3$에서의 divisor는 $\mathcal{H}_3$이다. 따라서 $\det\mu$의 divisor는 음이 아닌 정수 $a_0,a_1$에 대하여 $\overline{\mathcal{H}}_3+a_0\Delta_0+a_1\Delta_1$이다. 

$a_0=0$임을 보이려면 $\Delta_0$의 한 곡선 $C$에서 $\mu_C$가 isomorphism임을 보이면 된다. $C'$을 genus $2$의 smooth curve, $\iota$를 그 hyperelliptic involution이라 하고, $q\neq p,\iota(p)$인 두 점 $p,q\in C'$을 붙인 곡선을 $C$라 하자. $\omega_C$의 pullback은 $\mathcal{L}=\omega_{C'}(p+q)$이고, residue theorem에 의하여 $H^0(C,\omega_C)=H^0(C',\mathcal{L})$이다. $x\in C'$에 대하여 $\deg\mathcal{L}(-x)=3$이므로 $h^0(C',\mathcal{L}(-x))=2$이고, $\mathcal{L}$은 $\varphi:C'\rightarrow\mathbb{P}^2$를 정의한다. $\varphi$가 $x+y$를 분리하지 않는 것은 $h^0(C',\mathcal{L}(-x-y))=2$인 것이고, 이 line bundle은 degree가 $2$이므로 이는 $\mathcal{L}(-x-y)\cong\omega_{C'}$, 즉 $x+y\sim p+q$인 것과 동치이다. $q\neq\iota(p)$이면 $h^0(C',\mathcal{O}(p+q))=1$이므로 $\{x,y\}=\{p,q\}$이다. 그러므로 $\varphi$는 image로의 birational morphism이고, image는 irreducible plane quartic이다. 이는 conic에 포함되지 않으므로 $\mu_C$는 단사이고, 양변의 차원은 $6$으로 같다. 

$a_1$을 계산하자. $\Delta_1$의 일반적인 곡선은 genus $1$의 smooth curve $E$와 genus $2$의 smooth curve $C'$을 한 점 $p$에서 붙인 $C$이다. Separating node에서 $\omega_C$의 section의 residue는 $0$이므로 $H^0(C,\omega_C)=H^0(E,\omega_E)\oplus H^0(C',\omega_{C'})$이다. 첫 summand의 basis를 $\bar{\eta}$, 둘째 summand의 basis를 $\bar{\alpha},\bar{\beta}$라 하면 $\bar{\eta}$는 $C'$에서, $\bar{\alpha}$와 $\bar{\beta}$는 $E$에서 $0$이므로 $\mu_C(\bar{\eta}\bar{\alpha})=\mu_C(\bar{\eta}\bar{\beta})=0$이다. 따라서 $\Delta_1$의 generic point에서 $\mu$의 rank는 $4$ 이하이고, 이 점의 local ring은 discrete valuation ring이므로 $a_1\geq2$이다. 

이제 $\Delta_1$에 transversal한 family $\pi:\mathcal{C}\rightarrow\Spec\mathbb{K}[[t]]$를 $\mathcal{C}_0=C$이고 node에서의 local equation이 $xy=t$이도록 택하자. 이 family에서 $\det\mu$의 order는 $a_1$ 이상이므로, 이것이 $2$인 $C$가 존재함을 보이면 $a_1=2$이다. $x$를 $C'$의, $y$를 $E$의 $p$에서의 좌표라 하면 $\mathcal{C}$의 node에서의 complete local ring은 $\mathbb{K}[[x,y]]$이고 $t=xy$이다. $\omega_\pi$의 generator $e=\dd{x}/x=-\dd{y}/y$에 대하여, $\bar{\eta},\bar{\alpha},\bar{\beta}$를 $\pi_\ast\omega_\pi$의 원소 $\eta,\alpha,\beta$로 들어올리고 node에서 $\eta=f_\eta e$ 등으로 적자. $\bar{\eta}$는 $y=0$인 branch $C'$에서 $0$이고 $\bar{\alpha}$는 $x=0$인 branch $E$에서 $0$이므로 $f_\eta$는 $y$로, $f_\alpha$와 $f_\beta$는 $x$로 나누어떨어진다. 이들을 

$$f_\eta=y(e_0+e_1x+\cdots),\qquad f_\alpha=x(a_0+a_1x+\cdots),\qquad f_\beta=x(b_0+b_1x+\cdots)$$

로 적자. 생략한 항들은 $y$로 나누어떨어지거나 $x$에 대하여 $2$차 이상이다. $\bar{\eta}$는 $E$에서 소멸하지 않으므로 $e_0\neq0$이고, $\bar{\alpha}$와 $\bar{\beta}$는 $p$의 근방에서 각각 $(a_0+a_1x+\cdots)\dd{x}$와 $(b_0+b_1x+\cdots)\dd{x}$이다. $\eta\alpha$와 $\eta\beta$는 $t=0$에서 $0$이므로 $\eta\alpha/t$와 $\eta\beta/t$는 $\pi_\ast\omega_\pi^{\otimes2}$의 원소이고, $f_\eta f_\alpha/t=(e_0+e_1x+\cdots)(a_0+a_1x+\cdots)$이므로 $t=0$에서의 $C'$으로의 restriction은 

$$\frac{\eta\alpha}{t}=\bigl(e_0a_0+(e_0a_1+e_1a_0)x+\cdots\bigr)e^2,\qquad\frac{\eta\beta}{t}=\bigl(e_0b_0+(e_0b_1+e_1b_0)x+\cdots\bigr)e^2\tag{6}$$

이다. 

$\rho:H^0(C,\omega_C^{\otimes2})\rightarrow\mathbb{K}^2$를 section의 $C'$으로의 restriction을 $(c_0+c_1x+\cdots)e^2$으로 적었을 때의 $(c_0,c_1)$을 대응시키는 map이라 하자. $\rho(\xi)=0$이면 $\xi$는 $C'$에서 $H^0(C',\omega_{C'}^{\otimes2})$의 원소이고, $E$에서는 $H^0(E,\omega_E^{\otimes2}(2p))$의 원소 가운데 $p$에서 $0$인 것이므로 $\ker\rho$의 차원은 $3+h^0(E,\mathcal{O}(p))=4$이다. 한편 $\bar{\eta}^2,\bar{\alpha}^2,\bar{\alpha}\bar{\beta},\bar{\beta}^2$은 $\ker\rho$에 속하고, $\bar{\alpha}/\bar{\beta}$가 상수가 아니므로 linearly independent이다. 따라서 이들은 $\ker\rho$의 basis이고 $\rho$는 전사이다. 그러므로 $\eta^2,\alpha^2,\alpha\beta,\beta^2,\eta\alpha/t,\eta\beta/t$가 $\pi_\ast\omega_\pi^{\otimes2}$의 basis인 것은 (6)에서 얻는 determinant

$$\det\begin{pmatrix}e_0a_0&e_0a_1+e_1a_0\\e_0b_0&e_0b_1+e_1b_0\end{pmatrix}=e_0^2(a_0b_1-a_1b_0)$$

이 $0$이 아닌 것과 동치이고, 이 경우 $\det\mu$의 order는 $2$이다. $a_0b_1-a_1b_0=0$인 것은 $\bar{\alpha},\bar{\beta}$가 정의하는 canonical morphism $C'\rightarrow\mathbb{P}^1$이 $p$에서 ramify하는 것과 동치이다. $\operatorname{char}\mathbb{K}\neq2$이므로 이러한 $p$는 $C'$의 여섯 점뿐이고, 나머지 $p$에 대하여 order는 $2$이다. 따라서 $a_1=2$이고 (4)로부터 $9\lambda-\delta_0-\delta_1=[\overline{\mathcal{H}}_3]+2\delta_1$을 얻는다. 
:::

증명에 의하면 $E$와 $C'$을 $p$에서 붙인 곡선이 $\overline{\mathcal{H}}_3$에 속하려면 $p$가 $C'\rightarrow\mathbb{P}^1$의 ramification point이어야 한다. $p$가 그 여섯 점 가운데 하나가 아니면 $\det\mu$를 $\Delta_1$의 방정식의 제곱으로 나눈 것이 $C$에서 $0$이 아니기 때문이다. $E$가 node를 하나 갖는 genus $1$의 irreducible curve이고 $p$가 $E$의 smooth point인 경우에도 $\omega_E\cong\mathcal{O}_E$이고 $h^0(E,\mathcal{O}(p))=1$이므로 $\ker\rho$의 차원은 여전히 $4$이고, 같은 결론이 성립한다. 

(5)는 stack 위의 관계식이다. $\operatorname{char}\mathbb{K}=0$이라 하고 $\varpi:\overline{\mathcal{M}}_3\rightarrow\overline{M}_3$을 coarse moduli space, $\overline{H}_3$을 $\overline{\mathcal{H}}_3$의 image라 하자. $\mathcal{H}_3$의 일반적인 곡선의 automorphism group은 hyperelliptic involution $\iota$로 생성되고, $\iota$는 $\mathcal{H}_3$에 접하는 방향에는 trivial하게, normal direction에는 [명제 2](#prop2){: data-lid="j5p67" } 다음에서 본 것과 같이 $-1$로 act한다. 따라서 [§Stable curve의 stack, ⁋명제 11](/ko/math/moduli_of_curves/stack_of_stable_curves#prop11){: data-lid="v3v7g" }에 의하여 $\overline{H}_3$의 local equation의 pullback은 $\mathcal{H}_3$의 방정식의 제곱이고 $\varpi^\ast[\overline{H}_3]=2[\overline{\mathcal{H}}_3]$이다. [§Boundary의 stratification, ⁋명제 12](/ko/math/moduli_of_curves/boundary_strata#prop12){: data-lid="kwmq7" }와 합치면 (5)는 $18\lambda=\varpi^\ast(2[\overline{\Delta}_0]+3[\overline{\Delta}_1]+[\overline{H}_3])$이다. 

::: 예시 7
$\mathbb{K}=\mathbb{C}$라 하고 (5)를 네 family에서 확인하자. $E$는 genus $1$의, $C'$은 genus $2$의 smooth curve이고, $C'$ 위의 고정된 점은 일반적으로 택한다. 

1. 일반적인 plane quartic 둘이 생성하는 pencil $\mathcal{C}\subseteq\mathbb{P}^2\times\mathbb{P}^1$은 bidegree가 $(4,1)$인 smooth surface이고, 그 fiber는 모두 irreducible이며 많아야 하나의 node를 갖는다. $\omega_\pi=\mathcal{O}(1,1)\vert_\mathcal{C}$이므로 $\mathbb{E}\cong\mathcal{O}(1)^{\oplus3}$이고 $\deg\lambda=3$이다. $\mathcal{C}$는 $\mathbb{P}^2$를 $16$개의 점에서 blowup한 것이므로 Euler characteristic은 $19$이고, smooth fiber의 것은 $-4$, node를 하나 갖는 fiber의 것은 $-3$이므로 node를 갖는 fiber는 $19+8=27$개이다. 모든 fiber는 irreducible plane quartic이므로 $\overline{\mathcal{H}}_3$과 만나지 않고, (5)는 $9\cdot3=27$이다. 

2. $(C',p)$를 고정하고, [§타원곡선의 moduli stack, ⁋예시 5](/ko/math/moduli_of_curves/elliptic_curves#ex5){: data-lid="o98u7" }의 plane cubic의 pencil을 그 section과 $p$에서 붙이자. $\deg\lambda=1$이고 $\deg\delta_0=12$이며, [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="cfdr6" }에 의하여 $\deg\delta_1$은 section의 self-intersection $-1$이다. $p$가 ramification point가 아니므로 이 family는 $\overline{\mathcal{H}}_3$과 만나지 않고, (5)는 $9=12-3$이다. 

3. $E$와 그 위의 점, 그리고 $C'$을 고정하고 붙이는 점 $p\in C'$을 움직이자. $\mathbb{E}$는 trivial이고 $\deg\delta_0=0$이며, $\deg\delta_1$은 $C'\times C'$의 diagonal의 self-intersection $-2$이다. 따라서 (5)로부터 $\deg[\overline{\mathcal{H}}_3]=6$이고, 이는 $C'\rightarrow\mathbb{P}^1$의 ramification point의 개수이다. 

4. $C'$의 점 $p$를 고정하고 움직이는 점 $q\in C'$과 붙이자. 이 family는 $C'\times C'$을 $(p,p)$에서 blowup한 surface에서 self-intersection이 각각 $-1$과 $-3$인 두 section을 붙인 것이므로 $\deg\delta_0=-4$이고, $q=p$에서 separating node가 하나 생기므로 $\deg\delta_1=1$이다. $\mathbb{E}$는 trivial bundle의 $\mathcal{O}$에 의한 extension이므로 $\deg\lambda=0$이다. (5)에 의하여 $\deg[\overline{\mathcal{H}}_3]=4-3=1$이고, $\overline{\mathcal{H}}_3$과 만나는 fiber는 $q=\iota(p)$인 것 하나이다. 

거꾸로 $a\lambda=b\delta_0+c\delta_1+[\overline{\mathcal{H}}_3]$ 꼴의 관계식이 존재한다는 것을 알고 있으면 처음 세 family가 주는 식 $3a=27b$, $a=12b-c$, $0=-2c+6$으로부터 $(a,b,c)=(9,1,3)$을 얻는다. 
:::

$g=2$에서의 관계식 $10\lambda=\delta_0+2\delta_1$에 의하면 $\lambda$는 $\mathcal{M}_2$에서 torsion이다. (5)를 $\mathcal{M}_3$으로 제한하면 $9\lambda=[\mathcal{H}_3]$이고, $\lambda$는 $\mathcal{H}_3$을 제외한 $\mathcal{M}_3\setminus\mathcal{H}_3$에서 torsion이 된다. 

## Theta characteristic의 parity

Smooth plane quartic $C$의 직선 $\ell$이 $C$와 두 점에서 접하면 $\ell\cap C=2p+2q$이고, $\omega_C\cong\mathcal{O}_C(1)$이므로 $\mathcal{O}(p+q)$의 제곱은 $\omega_C$이다. 이러한 line bundle을 모든 genus에서 생각하자. 이 절에서는 $\operatorname{char}\mathbb{K}\neq2$라 가정한다. 

::: 정의 8
Smooth curve $C$ 위의 line bundle $\mathcal{L}$이 $\mathcal{L}^{\otimes2}\cong\omega_C$를 만족하면 $\mathcal{L}$을 $C$의 *theta characteristic*이라 부른다. $h^0(C,\mathcal{L})$이 짝수이면 *even*, 홀수이면 *odd*라 한다. 
:::

$J(C)$에서 $2$를 곱하는 morphism은 $\operatorname{char}\mathbb{K}\neq2$이면 degree $2^{2g}$의 finite étale morphism이다. $\mathbb{K}=\mathbb{C}$이면 이는 [\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 8](/ko/math/riemann_surfaces/abel_theorem#thm8){: data-lid="qbdnn" }이 주는 isomorphism $J(C)\cong(\mathbb{R}/\mathbb{Z})^{2g}$에서 나오고, 일반적인 $\mathbb{K}$에서는 abelian variety에 대한 이 사실을 증명 없이 받아들인다. $\omega_C$의 degree는 $2g-2$로 짝수이고 이 morphism은 전사이므로 theta characteristic은 언제나 존재한다. 두 theta characteristic의 차이는 $J(C)$의 $2$-torsion point이므로 theta characteristic은 정확히 $2^{2g}$개이다. 더 일반적으로 genus $g\geq2$의 smooth curve의 family $\pi:\mathcal{C}\rightarrow T$에 대하여 

$$\mathcal{S}_\pi=\Pic^{g-1}(\mathcal{C}/T)\times_{\Pic^{2g-2}(\mathcal{C}/T)}T\rightarrow T$$

라 하면 이는 degree $2^{2g}$의 finite étale morphism이고, 그 점은 fiber의 theta characteristic이다. 여기에서 $\Pic^{g-1}(\mathcal{C}/T)\rightarrow\Pic^{2g-2}(\mathcal{C}/T)$는 제곱이고 $T\rightarrow\Pic^{2g-2}(\mathcal{C}/T)$는 $\omega_\pi$가 정의하는 section이다. ([§Picard scheme과 Jacobian의 family, ⁋정리 6](/ko/math/moduli_of_curves/picard_schemes#thm6){: data-lid="sfpr8" }) 

$h^0$은 일반적으로 family에서 상수가 아니지만, theta characteristic에서는 그 parity가 변하지 않는다. 이는 다음의 linear algebra로 설명된다. $V$를 nondegenerate symmetric bilinear form을 갖는 $2n$차원 벡터공간이라 할 때, form이 $0$이 되는 $n$차원 부분공간을 maximal isotropic이라 부르자. $H^0(C,\mathcal{L})$은 이러한 두 부분공간의 교집합으로 나타난다. 

::: 정리 9 (Mumford)
$\pi:\mathcal{C}\rightarrow T$가 smooth curve의 family이고, $\mathcal{C}$ 위의 line bundle $\mathcal{L}$과 $T$ 위의 line bundle $\mathcal{B}$에 대하여 $\mathcal{L}^{\otimes2}\cong\omega_\pi\otimes\pi^\ast\mathcal{B}$라 하자. 그럼 $t\mapsto h^0(\mathcal{C}_t,\mathcal{L}_t)$의 parity는 locally constant이다. 
:::
::: 증명
주장은 $T$에서 étale-local하므로 $\mathcal{B}$가 trivial이고 $\pi$가 section $\sigma$를 갖는다 하자. $n\geq g$인 정수 $n$에 대하여 $D=n\sigma(T)$라 하고 

$$V=\pi_\ast\bigl(\mathcal{L}(D)/\mathcal{L}(-D)\bigr),\qquad W_1=\pi_\ast\mathcal{L}(D),\qquad W_2=\pi_\ast\bigl(\mathcal{L}/\mathcal{L}(-D)\bigr)$$

라 하자. $V$는 rank $2n$의 vector bundle이고 $W_2$는 rank $n$의 subbundle이다. Fiber에서 $\deg\mathcal{L}_t(D)=g-1+n\geq2g-1$이므로 $W_1$은 rank $n$의 vector bundle이고 base change와 교환되며, $\deg\mathcal{L}_t(-D)<0$이므로 $W_1\rightarrow V$는 모든 fiber에서 단사이다. 즉 $W_1$도 $V$의 subbundle이다. $\mathcal{L}_t(D)$의 section이 $V_t$에서 $W_{2,t}$에 속하는 것은 $\mathcal{L}_t$의 section인 것과 같으므로 

$$W_{1,t}\cap W_{2,t}=H^0(\mathcal{C}_t,\mathcal{L}_t)\tag{7}$$

이다. 

$a,b\in V$를 $\mathcal{L}(D)$의 local section으로 들어올리면 $ab$는 $\omega_\pi(2D)$의 section이고, 다른 lift를 택하면 $ab$는 $\omega_\pi$의 section만큼 바뀐다. 따라서 $\langle a,b\rangle=\operatorname{Res}_\sigma(ab)$는 $V$ 위의 symmetric bilinear form을 정의한다. $\sigma$에서의 fiber의 좌표 $z$와 $\ell^2=\dd{z}$인 $\mathcal{L}$의 local generator $\ell$에 대하여 $V$는 $z^i\ell$ ($-n\leq i<n$)을 basis로 갖고 $\langle z^i\ell,z^j\ell\rangle$은 $i+j=-1$일 때 $1$, 그 외에 $0$이므로 이 form은 nondegenerate이다. 이러한 $\ell$은 $2$가 invertible이므로 étale-local하게 존재한다. $W_1$의 두 원소의 곱은 $\sigma$에서만 pole을 갖는 $\omega_\pi(2D)$의 global section이므로 residue가 $0$이고, $W_2$의 두 원소의 곱은 $\omega_\pi$의 section이므로 역시 residue가 $0$이다. 즉 $W_1$과 $W_2$는 모든 fiber에서 maximal isotropic이다. 

$t_0\in T$를 고정하자. 위의 basis를 쓰면 $V$와 $W_2$는 $t_0$의 근방에서 form과 함께 trivial하므로 이들을 상수로 볼 수 있다. $t_0$에서 $K=W_{1,t_0}\cap W_2$라 하고 $W_{1,t_0}=K\oplus A$, $W_2=K\oplus B$로 적자. $K^\perp=W_{1,t_0}+W_2=K\oplus A\oplus B$이므로 form은 $A\oplus B$에서 nondegenerate이고 $A$와 $B$의 perfect pairing을 준다. $(A\oplus B)^\perp$에서 $K$와 쌍대인 isotropic subspace $K'$을 택하면 $V=(K\oplus A)\oplus(K'\oplus B)$이고, $M=K'\oplus B$는 maximal isotropic이며 $W_{1,t_0}$의 complement이다. 따라서 $t_0$의 근방에서 $W_{1,t}$는 어떤 $\varphi_t:K\oplus A\rightarrow M\cong(K\oplus A)^\ast$의 graph이고, isotropic이라는 조건은 $\varphi_t$가 정의하는 bilinear form이 alternating이라는 것이다. $W_2=K\oplus B$이므로 $a\in K\oplus A$에 대하여 $a+\varphi_t(a)\in W_2$인 것은 $a\in K$이고 $\varphi_t(a)$의 $K'$-성분이 $0$인 것과 동치이다. 즉 

$$W_{1,t}\cap W_2\cong\ker\bigl(K\rightarrow K'\cong K^\ast\bigr)$$

이고, 우변의 map은 $\varphi_t$의 $K$로의 restriction이므로 alternating이다. Alternating form의 rank는 짝수이므로 $\dim(W_{1,t}\cap W_2)\equiv\dim K\pmod2$이고, (7)에 의하여 원하는 결과를 얻는다. 
:::

[정리 9](#thm9){: data-lid="eyisk" }에 의하여 $\mathcal{S}_\pi$는 even인 부분과 odd인 부분의 disjoint union이고, 각각은 $T$ 위에서 finite étale이다. 따라서 $T$가 connected이면 even theta characteristic의 개수와 odd theta characteristic의 개수는 모든 fiber에서 같다. $\mathcal{M}_g$는 irreducible이므로 ([§모듈라이 공간의 기약성, ⁋정리 15](/ko/math/moduli_of_curves/irreducibility#thm15){: data-lid="w1w50" }) 이 개수는 $g$에만 의존하고, 한 곡선에서 세면 충분하다. Hyperelliptic curve에서는 모든 theta characteristic을 branch point로 적을 수 있다. 

::: 명제 10
$C$를 genus $3$의 hyperelliptic curve, $f:C\rightarrow\mathbb{P}^1$을 degree $2$의 morphism, $p_1,\ldots,p_8\in C$를 그 ramification point라 하고, $P$를 $f$의 fiber의 divisor class라 하자. $C$의 theta characteristic들은 다음의 $64$개이다. 

1. $P$. 이 때 $h^0=2$이다. 
2. $i<j$에 대하여 $p_i+p_j$. 이는 $28$개이고 $h^0=1$이다. 
3. $\{1,\ldots,8\}$의 원소가 넷인 subset $J$에 대하여 $\sum_{i\in J}p_i-P$. $J$와 그 complement는 같은 class를 정의하므로 이는 $35$개이고 $h^0=0$이다. 
:::
::: 증명
$J\subseteq\{1,\ldots,8\}$에 대하여 $p_J=\sum_{i\in J}p_i$라 하자. $2p_i\sim P$이고, $f$가 $w^2=h$로 주어질 때 $w$의 divisor를 생각하면 $p_1+\cdots+p_8\sim4P$이다. 또 [보조정리 1](#lem1){: data-lid="f1nzg" }의 증명에 의하여 $\omega_C\cong\mathcal{O}(2P)$이다. 

$\#J=2m$이고 $1\leq m\leq3$이면 $p_J\not\sim mP$이다. 실제로 $m\leq3$이면 Riemann–Roch 정리와 [보조정리 1](#lem1){: data-lid="6429r" }의 증명에 의하여 $h^0(C,\mathcal{O}(mP))=m+1$이므로, $\lvert mP\rvert$의 모든 원소는 $f$의 $m$개의 fiber의 합이다. $p_i$를 포함하는 fiber는 $2p_i$이므로 $p_J$는 이러한 합이 아니다. 

$\#J$가 짝수일 때 $\theta_J=p_J-(\frac{1}{2}\#J-1)P$는 $2\theta_J\sim2P$를 만족하므로 theta characteristic이다. $\theta_J\sim\theta_{J'}$이면 $J$와 $J'$의 symmetric difference $J''$에 대하여 $p_{J''}\sim\frac{1}{2}\#J''P$이고, 앞의 결과에 의하여 $J''$은 공집합이거나 전체이다. 따라서 서로 다른 $\theta_J$는 짝수개의 원소를 갖는 subset을 complement와 묶은 $2^7/2=64$개이고, 이것이 전부이다. $\#J$가 $0$, $2$, $4$인 경우가 진술의 세 경우이다. 

$h^0(C,\mathcal{O}(P))=2$이다. $p_i+p_j$는 effective이고, $h^0(C,\mathcal{O}(p_i+p_j))=h^0(C,\omega_C(-p_i-p_j))$가 $2$이면 canonical morphism이 $p_i$와 $p_j$를 분리하지 않으므로 $f(p_i)=f(p_j)$가 되어 모순이다. 마지막으로 $\#J=4$이고 $\theta_J\sim D$인 effective divisor $D$가 존재한다 하자. $2D\sim2P$이므로 $2D$는 $f$의 두 fiber의 합이고, $D$는 $f$의 fiber이거나 $i\neq j$에 대하여 $p_i+p_j$이다. 즉 $D\sim\theta_{J'}$이고 $\#J'$은 $0$이거나 $2$이므로 앞의 결과에 모순이다. 
:::

따라서 genus $3$의 모든 smooth curve는 $28$개의 odd theta characteristic과 $36$개의 even theta characteristic을 갖는다. 같은 방법으로 임의의 genus $g$에서 odd theta characteristic은 $2^{g-1}(2^g-1)$개, even theta characteristic은 $2^{g-1}(2^g+1)$개임을 얻는다. 

## Bitangent

Plane quartic $C$에 대하여 직선 $\ell$이 *bitangent*라는 것은 어떤 $p,q\in C$에 대하여 $\ell\cap C=2p+2q$인 것이다. $p=q$인 경우를 허용하고, 이 경우 $p$를 *hyperflex*라 부른다. 

::: 정리 11
$\operatorname{char}\mathbb{K}\neq2$이고 $C\subseteq\mathbb{P}^2$가 smooth plane quartic이라 하자. $\ell\cap C=2p+2q$일 때 $\ell$에 $\mathcal{O}(p+q)$를 대응시키는 것은 $C$의 bitangent들과 odd theta characteristic들 사이의 일대일 대응이다. 특히 $C$는 정확히 $28$개의 bitangent를 갖는다. 또 $C$의 even theta characteristic은 모두 $h^0=0$을 만족한다. 
:::
::: 증명
$C$는 hyperelliptic이 아니므로 degree $2$의 line bundle $\mathcal{L}$은 $h^0(C,\mathcal{L})\leq1$을 만족한다. 따라서 odd theta characteristic은 $h^0=1$인 theta characteristic이고, 유일한 effective divisor $p+q$에 대하여 $\mathcal{O}(p+q)$로 적힌다. $\omega_C\cong\mathcal{O}_C(1)$이고 $H^0(\mathbb{P}^2,\mathcal{O}(1))\cong H^0(C,\omega_C)$이므로 $2p+2q\in\lvert\omega_C\rvert$는 유일한 직선 $\ell$에 대하여 $\ell\cap C=2p+2q$인 것과 같다. 거꾸로 bitangent $\ell$은 $h^0(C,\mathcal{O}(p+q))=1$인 theta characteristic을 정의한다. 개수는 [명제 10](#prop10){: data-lid="ya432" }과 [정리 9](#thm9){: data-lid="ndrb1" }에서 나온다. 
:::

$h^0(C,\mathcal{L})\geq2$인 theta characteristic $\mathcal{L}$이 존재하는 것은 $C$가 hyperelliptic인 것과 동치이다. 즉 $\mathcal{H}_3$은 $36$개의 even theta characteristic 가운데 하나가 section을 갖게 되는 locus이다. 

[명제 2](#prop2){: data-lid="bljqw" }의 family (2)는 $28$개의 bitangent를 모두 눈에 보이게 한다. $s=0$에서의 odd theta characteristic $p_i+p_j$에 대응하는 직선은 conic $q=0$ 위의 두 branch point를 잇는 직선이다. 

::: 따름정리 12
$\operatorname{char}\mathbb{K}\neq2$라 하고, $q=0$이 smooth conic, $F$가 이 conic과 서로 다른 여덟 점 $b_1,\ldots,b_8$에서 만나는 plane quartic이라 하자. $s=0$의 한 étale neighborhood 위에서 plane quartic $q^2+s^2F=0$의 $28$개의 bitangent는 직선의 family $\ell_{ij}(s)$ ($i<j$)로 확장되고, $\ell_{ij}(0)$은 $b_i$와 $b_j$를 잇는 직선이다. 
:::
::: 증명
좌표를 바꾸어 $q=\x\z-\y^2$이라 하고 (2)의 family를 $\pi:\mathcal{C}\rightarrow B$라 하자. $B$를 étale neighborhood로 바꾸면 odd theta characteristic들의 finite étale cover는 $28$개의 section의 disjoint union이고, 각 section은 $\mathcal{L}^{\otimes2}\cong\omega_\pi$인 $\mathcal{C}$ 위의 line bundle $\mathcal{L}$로 주어진다. [명제 10](#prop10){: data-lid="l92ub" }과 [정리 11](#thm11){: data-lid="2e8rs" }에 의하여 모든 fiber에서 $h^0(\mathcal{L}_s)=1$이므로, [§Cohomology와 base change, ⁋따름정리 9](/ko/math/moduli_of_curves/cohomology_and_base_change#cor9){: data-lid="r46rn" }에 의하여 $\pi_\ast\mathcal{L}$은 line bundle이고 base change와 교환된다. 그 generator의 제곱은 $\mathbb{E}$의 section, 즉 $x,y,z$의 linear form이고 모든 fiber에서 $0$이 아니므로 직선의 family $\ell(s)$를 정의한다. $s\neq0$에서 이는 $\mathcal{L}_s$에 대응하는 bitangent이다. $s=0$에서 이 linear form은 $\mathcal{C}_0$에서 divisor $2p_i+2p_j$를 가지므로, conic으로의 image를 생각하면 $\ell(0)$은 conic과 $b_i$, $b_j$에서 만난다. 
:::

{% diagram Math/Moduli_of_Curves/Genus_Three_Curves-1.svg width="33.27em" alt="왼쪽은 네 oval로 이루어진 smooth plane quartic과 그 bitangent 넷, 오른쪽은 s=0에서의 conic과 여덟 branch point, 그리고 bitangent의 극한인 네 직선" %}

그림의 quartic은 $(\x^2+\y^2-1)^2+s^2(\x^2-1/4)(\y^2-1/4)=0$이고, 여덟 점은 원 위의 $(\pm1/2,\pm\sqrt{3}/2)$와 $(\pm\sqrt{3}/2,\pm1/2)$이다. $b_i$들이 모두 실수점이고 $s$가 $0$에 가까운 실수이면 $\ell_{ij}(s)$는 자신의 complex conjugate와 같은 극한을 가지므로 실수 직선이고, 이 quartic의 $28$개의 bitangent는 모두 실수 위에서 정의된다. 이들 가운데 하나의 oval에 두 번 접하는 것이 $4$개이고, 서로 다른 두 oval에 접하는 것이 여섯 쌍마다 $4$개씩 $24$개이다. 

::: 예시 13
$\operatorname{char}\mathbb{K}\neq2$라 하고 Fermat quartic $C:\x^4+\y^4+\z^4=0$을 생각하자. $\zeta^4=-1$이면 직선 $\y=\zeta\z$에서 방정식은 $\x^4=0$이므로 이 직선은 $[0:\zeta:1]$을 hyperflex로 갖는 bitangent이다. 좌표를 바꾸면 이러한 직선은 $3\cdot4=12$개이다. 한편 항등식 

$$\x^4+\y^4+(\x+\y)^4=2(\x^2+\x\y+\y^2)^2$$

에 의하여, $a^4=b^4=1$일 때 직선 $\z=a\x+b\y$에서 방정식은 $2(a^2\x^2+ab\x\y+b^2\y^2)^2$이다. 따라서 이 직선도 bitangent이고, 이러한 직선은 $4\cdot4=16$개이다. $12+16=28$이므로 [정리 11](#thm11){: data-lid="3vsx9" }에 의하여 이들이 bitangent의 전부이다. 

$\operatorname{char}\mathbb{K}\neq3$이면 $a^2\x^2+ab\x\y+b^2\y^2$은 서로 다른 두 해를 가지므로 뒤의 $16$개는 서로 다른 두 점에서 $C$에 접한다. $\operatorname{char}\mathbb{K}=3$이면 $\x^2+\x\y+\y^2=(\x-\y)^2$이므로 $28$개의 bitangent가 모두 hyperflex에서의 접선이 된다. 
:::

---

**참고문헌**

**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
**[Mum]** D. Mumford, *Theta characteristics of an algebraic curve*, Annales scientifiques de l'École Normale Supérieure, 1971.  
**[Est]** E. Esteves, *The stable hyperelliptic locus in genus 3: an application of Porteous formula*, Journal of Pure and Applied Algebra, 2016.  
**[Dol]** I. Dolgachev, *Classical algebraic geometry: a modern view*, Cambridge University Press, 2012.
