---
title: "모듈라이 공간의 ample divisor"
description: "Hilbert stability로부터 stable curve의 family의 degree에 대한 부등식을 얻고, 이를 이용하여 stable curve의 moduli space 위의 divisor class가 ample일 필요충분조건을 증명한다."
excerpt: "Hodge class의 nefness, Cornalba–Harris 부등식과 ample divisor"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/ample_divisors
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 29

published: false
---

[§곡선의 Hilbert stability, ⁋따름정리 9](/ko/math/moduli_of_curves/stability_of_curves#cor9){: data-lid="hwr5e" }는 $\overline{M}_g$가 projective scheme임을 geometric invariant theory로 증명하지만, 어떤 divisor가 ample인지는 말해 주지 않는다. 이번 글에서는 $\lambda$와 $\delta$의 linear combination 가운데 ample인 것을 모두 찾는다. 필요한 조건은 [§Test curve와 Picard group](/ko/math/moduli_of_curves/test_curves){: data-lid="msjak" }의 family들로부터 얻는다. 충분하다는 것을 보이려면 임의의 family 위에서 성립하는 부등식이 필요하고, 우리는 이를 곡선의 Hilbert stability로부터 이끌어낸다. 

$g\geq2$이고 $\mathbb{K}$는 임의의 표수의 algebraically closed field이다. 표수에 대한 가정이 필요하면 따로 적는다. $\lambda$, $\delta_i$, $\delta$, $\psi_i$, $\kappa_1$은 모두 stack 위의 class이고, $\overline{\mathcal{M}}_{g,n}$에서 $\psi=\sum_i\psi_i$라 적는다. [§Test curve와 Picard group, ⁋보조정리 1](/ko/math/moduli_of_curves/test_curves#lem1){: data-lid="ybpb6" }에 의하여 $\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}$는 $\Pic(\overline{M}_g)\otimes\mathbb{Q}$와 같으므로, 전자의 원소가 ample이라거나 nef라는 것은 후자의 원소로서 그렇다는 뜻이다. 여기서 projective scheme $X$ 위의 $\mathbb{Q}$-line bundle $\mathcal{L}$이 *nef*라는 것은 $X$의 모든 integral curve $Z$에 대하여 $\deg\mathcal{L}\vert_Z\geq0$인 것이다. Ample class와 nef class의 합은 ample이다. (Kleiman) 

$\overline{M}_g$의 integral curve $Z$에 대하여, $\overline{\mathcal{M}}_g$가 proper이므로 smooth projective connected curve $B$와 morphism $B\rightarrow\overline{\mathcal{M}}_g$로서 그 $\overline{M}_g$로의 image가 $Z$인 것이 존재한다. 따라서 $D$가 nef인 것은 모든 test curve $B$에 대하여 $D\cdot B\geq0$인 것과 동치이고, $D$가 ample이면 $\overline{M}_g$로의 image가 한 점이 아닌 모든 test curve에 대하여 $D\cdot B>0$이다. $\overline{\mathcal{M}}_{g,n}$으로의 morphism $B\rightarrow\overline{\mathcal{M}}_{g,n}$에 대해서도 $D\cdot B$를 같은 방법으로 정의한다. 

## Hilbert stability가 주는 부등식

$B$ 위의 vector bundle $\mathcal{E}$와 $\mathcal{F}$ 사이의 generic하게 전사인 morphism만으로는 이들의 degree를 비교할 수 없다. 다음의 보조정리는 이 morphism이 semistable인 Hilbert point를 정의하면 비교할 수 있음을 말해 준다. 

::: 보조정리 1
$B$를 smooth projective connected curve, $\mathcal{E}$와 $\mathcal{F}$를 rank가 각각 $n$과 $P$인 $B$ 위의 vector bundle이라 하고, $\varphi:\Sym^m\mathcal{E}\rightarrow\mathcal{F}$를 generic하게 전사인 morphism이라 하자. 어떤 점 $b\in B$에서 $\varphi_b$가 전사이고, $\bigwedge^P\varphi_b$가 정의하는 $\mathbb{P}\bigl((\bigwedge^P\Sym^m\mathcal{E}_b)^\vee\bigr)$의 점이 $\SL(\mathcal{E}_b)$에 대하여 semistable이라 하자. 그럼 

$$\deg\mathcal{F}\geq\frac{mP}{n}\deg\mathcal{E}$$

이다. 
:::
::: 증명
$W=\mathcal{E}_b$라 하자. Semistable이라는 가정에 의하여 어떤 $k\geq1$과 $\SL(W)$-invariant인 원소 $s\in\Sym^k\bigl(\bigwedge^P\Sym^mW\bigr)$가 존재하여 $\Sym^k(\bigwedge^P\varphi_b)(s)\neq0$이다. $\GL(W)$의 원소는 scalar와 $\SL(W)$의 원소의 곱이고, scalar $\zeta$는 이 공간에 $\zeta^{kPm}$으로 act하므로 $s$가 생성하는 직선은 $\GL(W)$의 $1$차원 representation이다. 따라서 어떤 정수 $e$에 대하여 이 직선은 $(\det W)^{\otimes e}$이고, scalar의 action을 비교하면 $ne=kPm$이다. $s$는 $\GL(W)$-equivariant morphism 

$$(\det W)^{\otimes e}\rightarrow\Sym^k\bigl(\bigwedge\nolimits^P\Sym^mW\bigr)$$

을 정의하고, equivariant이므로 이는 vector bundle $\mathcal{E}$에 대한 morphism이 된다. 이를 $\Sym^k(\bigwedge^P\varphi)$와 합성하면 $b$에서 $0$이 아닌 morphism $(\det\mathcal{E})^{\otimes e}\rightarrow(\det\mathcal{F})^{\otimes k}$를 얻는다. 따라서 $e\deg\mathcal{E}\leq k\deg\mathcal{F}$이다. 
:::

이를 pluricanonical embedding에 적용하자. $\pi:S\rightarrow B$가 generic fiber가 smooth인 stable curve의 family이고 $\mathcal{L}=\omega_\pi^{\otimes r}$일 때, 곱셈이 정의하는 morphism $\Sym^m\pi_\ast\mathcal{L}\rightarrow\pi_\ast\mathcal{L}^{\otimes m}$의 smooth fiber에서의 값이 정의하는 점은 $\lvert\omega_C^{\otimes r}\rvert$로 embed된 $C$의 $m$th Hilbert point $[C]_m$이다. 

::: 명제 2
$B$를 generic fiber가 smooth인 genus $g$의 stable curve의 family라 하자. 임의의 표수에서 

$$\kappa_1\cdot B\geq2\lambda\cdot B,\qquad10\lambda\cdot B\geq\delta\cdot B\geq0$$

이다. 특히 $\lambda\cdot B\geq0$이다. 
:::
::: 증명
[§Test curve와 Picard group, ⁋명제 2](/ko/math/moduli_of_curves/test_curves#prop2){: data-lid="7i294" }에 의하여 $\delta\cdot B\geq0$이고 $\delta_1\cdot B\geq0$이다. $\kappa_1=12\lambda-\delta$이므로 ([§Mumford의 공식, ⁋따름정리 6](/ko/math/moduli_of_curves/mumford_formula#cor6){: data-lid="w5fpw" }) 두 부등식 $\kappa_1\cdot B\geq2\lambda\cdot B$와 $10\lambda\cdot B\geq\delta\cdot B$는 동치이다. $g=2$이면 $10\lambda=\delta_0+2\delta_1=\delta+\delta_1$에서 나온다. ([§Mumford의 공식, ⁋명제 11](/ko/math/moduli_of_curves/mumford_formula#prop11){: data-lid="dwsqf" }) 

$g\geq3$이라 하고 $r=2$라 하자. $\deg\omega_C^{\otimes2}=4g-4\geq2g+1$이므로 [§곡선의 Hilbert stability, ⁋정리 4](/ko/math/moduli_of_curves/stability_of_curves#thm4){: data-lid="nbe2t" }에 의하여 충분히 큰 모든 $m$에 대하여 smooth fiber의 $[C]_m$은 stable이고, $\Sym^m\pi_\ast\omega_\pi^{\otimes2}\rightarrow\pi_\ast\omega_\pi^{\otimes2m}$은 generic하게 전사이다. 두 vector bundle의 rank는 $3(g-1)$과 $(4m-1)(g-1)$이고, [§Mumford의 공식, ⁋따름정리 7](/ko/math/moduli_of_curves/mumford_formula#cor7){: data-lid="89nrd" }에 의하여 degree는 $(\lambda+\kappa_1)\cdot B$와 $(\lambda+m(2m-1)\kappa_1)\cdot B$이다. [보조정리 1](#lem1){: data-lid="0aily" }에 의하여 

$$\bigl(\lambda+m(2m-1)\kappa_1\bigr)\cdot B\geq\frac{m(4m-1)}{3}(\lambda+\kappa_1)\cdot B$$

이다. 양변을 $m^2$으로 나누고 $m\rightarrow\infty$로 보내면 $2\kappa_1\cdot B\geq\frac{4}{3}(\lambda+\kappa_1)\cdot B$, 즉 $\kappa_1\cdot B\geq2\lambda\cdot B$이다. 
:::

$10$이라는 상수는 $g=2$에서 가장 좋은 값이지만 $g\geq3$에서는 그렇지 않다. $r=1$을 쓸 수 있으면 더 강한 부등식을 얻으며, 이는 뒤에서 다룬다. $\lambda$의 nefness와 ample class의 결정에는 [명제 2](#prop2){: data-lid="uo9sd" }로 충분하다. 

## Hodge class의 nefness

[명제 2](#prop2){: data-lid="nqvaf" }는 generic fiber가 smooth인 경우만을 다룬다. 일반적인 test curve는 clutching morphism으로 pointed curve의 family들로 분해된다. 

::: 보조정리 3
$f:B\rightarrow\overline{\mathcal{M}}_g$를 test curve라 하자. $B$를 $B$의 어떤 finite cover로 바꾸면, stable graph $\Gamma$와 generic fiber가 smooth인 family $f_v:B\rightarrow\overline{\mathcal{M}}_{g_v,n_v}$ ($v\in V(\Gamma)$)가 존재하여 $f=\xi_\Gamma\circ(f_v)_v$이다. $f_v$에 대한 degree를 $B_v$로 나타내면 

$$\lambda\cdot B=\sum_v\lambda\cdot B_v,\qquad\delta\cdot B=\sum_v(\delta-\psi)\cdot B_v$$

이다. 
:::
::: 증명
$B$의 generic point에서의 dual graph를 $\Gamma$라 하면 $f(B)$는 $\overline{\mathcal{M}_\Gamma}$에 포함된다. $\xi_\Gamma$는 finite이고 그 image가 $\overline{\mathcal{M}_\Gamma}$이므로 ([§Boundary의 stratification, ⁋정리 6](/ko/math/moduli_of_curves/boundary_strata#thm6){: data-lid="5zya7" }) $B\times_{\overline{\mathcal{M}}_g}\overline{\mathcal{M}}_\Gamma$는 $B$로 전사인 component를 갖고, 그 normalization이 원하는 finite cover이다. Generic point에서 $\Gamma$는 더 degenerate하지 않으므로 $f_v$의 generic fiber는 smooth이다. 첫째 식은 [§Hodge bundle과 tautological class, ⁋따름정리 3](/ko/math/moduli_of_curves/hodge_bundle#cor3){: data-lid="gbpcc" }이다. [§Hodge bundle과 tautological class, ⁋명제 10](/ko/math/moduli_of_curves/hodge_bundle#prop10){: data-lid="joka9" }에 의하여 $\kappa_1\cdot B=\sum_v\kappa_1\cdot B_v$이고, 양변에 $\kappa_1=12\lambda-\delta+\psi$를 대입하면 둘째 식을 얻는다. 
:::

::: 정리 4
임의의 표수에서 $\lambda$는 $\overline{\mathcal{M}}_g$ 위에서 nef이고 ample이 아니다. 
:::
::: 증명
[보조정리 3](#lem3){: data-lid="w03v4" }에 의하여 generic fiber가 smooth인 $B\rightarrow\overline{\mathcal{M}}_{h,n}$에 대하여 $\lambda\cdot B\geq0$임을 보이면 된다. $h=0$이면 $\lambda=0$이다. $h=1$이면 $\lambda$는 $\overline{\mathcal{M}}_{1,1}$의 $\lambda=\frac{1}{12}\delta$의 pullback이고, generic fiber가 smooth이므로 그 degree는 $0$ 이상이다. ([§Mumford의 공식, ⁋예시 10](/ko/math/moduli_of_curves/mumford_formula#ex10){: data-lid="oippz" }) $h\geq2$이면 $\lambda$는 $\overline{\mathcal{M}}_h$에서의 pullback이므로 [명제 2](#prop2){: data-lid="zl9hz" }에서 나온다. 

[§Test curve와 Picard group, ⁋명제 5](/ko/math/moduli_of_curves/test_curves#prop5){: data-lid="4ivn2" }의 첫째 family $B_0$은 $\lambda\cdot B_0=0$이고 $\delta\cdot B_0=3-2g\neq0$이다. 따라서 $B_0$의 $\overline{M}_g$로의 image는 한 점이 아니고, $\lambda$는 ample이 아니다. 
:::

$\lambda$가 ample이 아닌 것은 $\mathbb{E}$의 class가 곡선을 붙이는 점의 위치에 의존하지 않기 때문이다. $B_0$과 $B_i$ 위에서 곡선의 normalization은 constant이고 붙이는 점만 움직이므로, [§Hodge bundle과 tautological class, ⁋명제 2](/ko/math/moduli_of_curves/hodge_bundle#prop2){: data-lid="22199" }에 의하여 $\mathbb{E}$는 trivial bundle들의 extension이다. 

## Hilbert scheme의 quotient가 주는 class

$r\geq5$라 하고 $n=(2r-1)(g-1)$, $P(m)=(2rm-1)(g-1)$이라 하자. [§곡선의 Hilbert stability, ⁋정리 8](/ko/math/moduli_of_curves/stability_of_curves#thm8){: data-lid="fpj4h" }에 의하여, 충분히 큰 $m$에 대하여 $\overline{M}_g$는 $m$th Hilbert point로 embed된 $X$의 GIT quotient이다. 그 증명은 Gieseker와 Mumford의 결과인 [§곡선의 Hilbert stability, ⁋정리 7](/ko/math/moduli_of_curves/stability_of_curves#thm7){: data-lid="kbskw" }에 의존한다. 

::: 명제 5
$r\geq5$이고 $m$이 충분히 크면 

$$\frac{r^2m}{2}\kappa_1-(2rm+2r-1)\lambda=\frac{r^2m}{2}\biggl(\Bigl(12-\frac{4}{r}-\frac{4r-2}{r^2m}\Bigr)\lambda-\delta\biggr)$$

은 $\overline{\mathcal{M}}_g$ 위에서 ample이다. 
:::
::: 증명
$\pi:\mathcal{C}\rightarrow\mathcal{K}$를 universal family라 하고 $V$를 $\mathcal{K}$의 곡선들이 놓인 $\mathbb{P}(V)$의 벡터공간이라 하자. $\mathcal{C}$ 위에서 $\mathcal{O}_\mathcal{C}(1)\cong\omega_\pi^{\otimes r}\otimes\pi^\ast\mathcal{Q}$인 $\mathcal{K}$ 위의 line bundle $\mathcal{Q}$가 존재한다. $V^\vee\otimes\mathcal{O}_\mathcal{K}\cong\pi_\ast\mathcal{O}_\mathcal{C}(1)\cong\pi_\ast\omega_\pi^{\otimes r}\otimes\mathcal{Q}$이므로 $\Pic(\mathcal{K})\otimes\mathbb{Q}$에서 $c_1(\mathcal{Q})=-\frac{1}{n}c_1(\pi_\ast\omega_\pi^{\otimes r})$이다. [§Hilbert scheme, ⁋명제 12](/ko/math/moduli_of_curves/hilbert_schemes#prop12){: data-lid="xmdx1" }에 의하여 $\mathcal{O}_X(1)\vert_\mathcal{K}=\det\pi_\ast\mathcal{O}_\mathcal{C}(m)$이고 $\pi_\ast\mathcal{O}_\mathcal{C}(m)\cong\pi_\ast\omega_\pi^{\otimes rm}\otimes\mathcal{Q}^{\otimes m}$의 rank는 $P(m)$이므로, 

$$c_1\bigl(\mathcal{O}_X(1)\vert_\mathcal{K}\bigr)=c_1(\pi_\ast\omega_\pi^{\otimes rm})-\frac{mP(m)}{n}c_1(\pi_\ast\omega_\pi^{\otimes r})\tag{1}$$

이다. [§Mumford의 공식, ⁋따름정리 7](/ko/math/moduli_of_curves/mumford_formula#cor7){: data-lid="ucni7" }을 대입하면 우변은 

$$\lambda+\frac{rm(rm-1)}{2}\kappa_1-\frac{m(2rm-1)}{2r-1}\Bigl(\lambda+\frac{r(r-1)}{2}\kappa_1\Bigr)=\frac{m-1}{2r-1}\Bigl(\frac{r^2m}{2}\kappa_1-(2rm+2r-1)\lambda\Bigr)$$

의 pullback이다. 한편 [§Geometric invariant theory, ⁋정리 8](/ko/math/moduli_of_curves/geometric_invariant_theory#thm8){: data-lid="fsxrl" }의 구성에 의하여, 어떤 $k\geq1$에 대하여 $\overline{M}_g$ 위의 ample line bundle로서 그 $\mathcal{K}$로의 pullback이 $\mathcal{O}_X(k)\vert_\mathcal{K}$인 것이 존재한다. $\Pic(\overline{\mathcal{M}}_g)\otimes\mathbb{Q}\rightarrow\Pic(\mathcal{K})\otimes\mathbb{Q}$는 단사이므로 ([§Genus 3 곡선의 moduli, ⁋보조정리 5](/ko/math/moduli_of_curves/genus_three_curves#lem5){: data-lid="ztt5l" }의 증명) 이 ample class는 위의 class의 양의 배수이다. 마지막으로 $\kappa_1=12\lambda-\delta$를 대입하면 된다. 
:::

괄호 안의 $\lambda$의 계수는 $r=5$이고 $m\rightarrow\infty$일 때 $11.2$로 가고, $r$이 커지면 $12$로 간다. [명제 5](#prop5){: data-lid="ui02b" }가 직접 주는 ample class는 이러한 것들뿐이고, 나머지는 여기에 nef인 class를 더하여 얻는다. 

## Ample class의 결정

[§Test curve와 Picard group, ⁋명제 5](/ko/math/moduli_of_curves/test_curves#prop5){: data-lid="vjn1l" }의 $B_\mathrm{ell}$에 대하여 $(a\lambda-b\delta)\cdot B_\mathrm{ell}=a-11b$이다. 따라서 $a\lambda-b\delta$가 nef이려면 $a\geq11b$이어야 한다. 이 경계의 class $11\lambda-\delta$가 실제로 nef임을 보이자. [보조정리 3](#lem3){: data-lid="y0xbx" }에 의하여 필요한 것은 pointed curve의 family에 대한 부등식이고, $\psi$ class의 degree에 대한 다음의 보조정리에서 나온다. 

::: 보조정리 6
$2h-2+n>0$이고 $B\rightarrow\overline{\mathcal{M}}_{h,n}$을 generic fiber가 smooth인 family라 하자. 임의의 표수에서 모든 $i$에 대하여 $\psi_i\cdot B\geq0$이다. $n=1$이고 $h\geq2$이면 $4h(h-1)\psi_1\cdot B\geq\kappa_1\cdot\overline{B}$이고, 여기서 $\overline{B}$는 marked point를 잊어 얻는 $\overline{\mathcal{M}}_h$로의 family이다. 
:::
::: 증명
$h=0$이면 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋명제 8](/ko/math/intersection_theory/pointed_rational_curves#prop8){: data-lid="blh98" }에 의하여 $\psi_i$는 boundary divisor들의 합이고 $B$는 이들에 포함되지 않으므로 $\psi_i\cdot B\geq0$이다. $h\geq1$이라 하자. [§Hodge bundle과 tautological class, ⁋명제 6](/ko/math/moduli_of_curves/hodge_bundle#prop6){: data-lid="1leo4" }에 의하여 $\overline{\mathcal{M}}_{h,n}$의 $\psi_i$는 $i$번째 점만을 남긴 $\overline{\mathcal{M}}_{h,1}$에서의 $\psi_1$의 pullback과 boundary divisor들의 합이므로 $n=1$이라 해도 된다. $h=1$이면 $\psi_1=\lambda=\frac{1}{12}\delta$이고 generic fiber가 smooth이므로 $\psi_1\cdot B\geq0$이다. 

$h\geq2$라 하자. $\overline{B}$를 $\pi:S\rightarrow B$, marked point를 $\sigma\subseteq S$라 하자. $\overline{\mathcal{M}}_{h,1}$은 $\overline{\mathcal{M}}_h$의 universal curve이고 $L_1$은 $\omega_\pi$에 대응하므로 ([§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="30s1w" }) $\psi_1\cdot B=\omega_\pi\cdot\sigma$이다. $\rho:\widetilde{S}\rightarrow S$를 resolution of singularities라 하자. $\sigma$는 node를 지날 수 있으므로 그 proper transform $\widetilde{\sigma}$를 생각한다. $S$의 singularity는 $xy=s^k$ 꼴이고 $\rho$를 minimal로 택하면 $\rho^\ast\omega_\pi=\omega_{\widetilde{S}/B}$이다. $\widetilde{\sigma}$는 $\widetilde{S}\rightarrow B$의 section이므로 adjunction formula에 의하여 $\widetilde{\sigma}^2=-\omega_{\widetilde{S}/B}\cdot\widetilde{\sigma}=-\psi_1\cdot B$이다. $F$를 fiber라 하고 

$$u=\rho^\ast\omega_\pi-(2h-2)\widetilde{\sigma}$$

라 하면 $u\cdot F=0$이고 $F^2=0$이며 $F$는 numerically trivial이 아니다. $\widetilde{S}$의 intersection form의 positive direction은 하나뿐이므로 ([\[대수다양체\] §곡면에서의 리만-로흐 정리, ⁋따름정리 11](/ko/math/algebraic_varieties/riemann_roch_surfaces#cor11){: data-lid="90tna" }) $u^2>0$이면 $u$의 orthogonal complement는 negative definite이다. $F$가 여기에 속하고 $F^2=0$이므로 이는 모순이다. 따라서 $x=\psi_1\cdot B$라 하면 

$$0\geq u^2=\kappa_1\cdot\overline{B}-2(2h-2)x-(2h-2)^2x=\kappa_1\cdot\overline{B}-4h(h-1)x$$

이다. [명제 2](#prop2){: data-lid="0oxzn" }에 의하여 $\kappa_1\cdot\overline{B}\geq2\lambda\cdot\overline{B}\geq0$이므로 $x\geq0$이다. 
:::

::: 명제 7
임의의 표수에서 $11\lambda-\delta$는 $\overline{\mathcal{M}}_g$ 위에서 nef이다. 
:::
::: 증명
$\overline{\mathcal{M}}_{h,n}$ 위에서 $P_{h,n}=11\lambda-\delta+\psi$라 하자. [보조정리 3](#lem3){: data-lid="2wbpy" }에 의하여, generic fiber가 smooth인 모든 $B\rightarrow\overline{\mathcal{M}}_{h,n}$에 대하여 $P_{h,n}\cdot B\geq0$임을 보이면 된다. $\kappa_1=\pi_{n+1}^\ast\kappa_1+\psi_{n+1}$이고 ([§Hodge bundle과 tautological class, ⁋명제 9](/ko/math/moduli_of_curves/hodge_bundle#prop9){: data-lid="qhzkt" }) $\lambda=\pi_{n+1}^\ast\lambda$이므로, $\kappa_1=12\lambda-\delta+\psi$로부터 

$$P_{h,n+1}=\pi_{n+1}^\ast P_{h,n}+\psi_{n+1}$$

을 얻는다. $n$을 줄여 가며 이를 반복하자. $j$번째 점까지만 남긴 family의 generic fiber도 smooth이므로, [보조정리 6](#lem6){: data-lid="808zy" }에 의하여 각 단계의 $\psi_j$의 degree는 $0$ 이상이다. 따라서 가장 작은 $n$에 대해서만 확인하면 된다. $h=0$이면 $\overline{\mathcal{M}}_{0,3}$은 한 점이다. $h=1$이면 $\overline{\mathcal{M}}_{1,1}$에서 $\delta=12\lambda$이고 $\psi=\lambda$이므로 $P_{1,1}=0$이다. $h\geq2$이면 $P_{h,0}=11\lambda-\delta$이고 [명제 2](#prop2){: data-lid="yels1" }에 의하여 $(11\lambda-\delta)\cdot B\geq\lambda\cdot B\geq0$이다. 
:::

::: 정리 8 (Cornalba–Harris)
$g\geq2$이고 $\mathbb{K}$가 임의의 표수의 algebraically closed field라 하자. $a,b\in\mathbb{Q}$에 대하여 $a\lambda-b\delta$가 $\overline{\mathcal{M}}_g$ 위에서 ample인 것은 

$$a>11b>0$$

인 것과 동치이다. Nef인 것은 $a\geq11b\geq0$인 것과 동치이다. 
:::
::: 증명
[§Test curve와 Picard group, ⁋명제 5](/ko/math/moduli_of_curves/test_curves#prop5){: data-lid="be1im" }에 의하여 

$$(a\lambda-b\delta)\cdot B_\mathrm{ell}=a-11b,\qquad(a\lambda-b\delta)\cdot B_0=(2g-3)b\tag{2}$$

이고, $B_\mathrm{ell}$과 $B_0$은 $\delta$의 degree가 $0$이 아니므로 그 $\overline{M}_g$로의 image는 한 점이 아니다. 따라서 두 조건은 필요하다. 

$a\geq11b\geq0$이면 $a\lambda-b\delta=b(11\lambda-\delta)+(a-11b)\lambda$는 [정리 4](#thm4){: data-lid="3ds4b" }와 [명제 7](#prop7){: data-lid="8teki" }에 의하여 nef이다. $a>11b>0$이라 하고 $b=1$이라 하자. [명제 5](#prop5){: data-lid="6850o" }에 의하여 $11<a'<12$이고 $a'\lambda-\delta$가 ample인 $a'$이 존재한다. $a\geq a'$이면 $a\lambda-\delta$는 $a'\lambda-\delta$와 nef인 $(a-a')\lambda$의 합이다. $11<a<a'$이면 $\theta=(a-11)/(a'-11)$에 대하여 $0<\theta<1$이고 

$$a\lambda-\delta=\theta(a'\lambda-\delta)+(1-\theta)(11\lambda-\delta)$$

이다. 두 경우 모두 ample class와 nef class의 합이므로 ample이다. 
:::

증명에서 projective scheme 위의 GIT를 사용한 곳은 $a'\lambda-\delta$ 하나가 ample이라는 것뿐이고, 나머지는 $\lambda$와 $11\lambda-\delta$의 nefness이다. 양의 표수에서는 $\overline{\mathcal{M}}_g$가 proper라는 것도 증명 없이 받아들인 [§Stable reduction 정리, ⁋정리 11](/ko/math/moduli_of_curves/stable_reduction#thm11){: data-lid="wnghu" }에 의존한다. 

::: 따름정리 9
임의의 표수에서 $\kappa_1$은 $\overline{\mathcal{M}}_g$ 위에서 ample이다. 특히 generic fiber가 smooth인 family $B$의 $\overline{M}_g$로의 image가 한 점이 아니면 $\lambda\cdot B>0$이다. 
:::
::: 증명
$\kappa_1=12\lambda-\delta$이고 $12>11$이므로 첫째 주장은 [정리 8](#thm8){: data-lid="vizt4" }이다. $B$가 둘째 주장의 가정을 만족하면 $12\lambda\cdot B=\kappa_1\cdot B+\delta\cdot B\geq\kappa_1\cdot B>0$이다. 
:::

따라서 어떤 $k\geq1$에 대하여 $\overline{M}_g$는 $\kappa_1$의 배수에 해당하는 line bundle의 section들의 ring의 $\Proj$이다. $\lambda$는 generic fiber가 smooth인 family 위에서는 양수이지만, [정리 4](#thm4){: data-lid="gwbsv" }의 증명에서와 같이 boundary에 포함되는 family 위에서는 $0$일 수 있다. 

## Cornalba–Harris 부등식

[명제 2](#prop2){: data-lid="f4euv" }의 증명은 $\omega_C^{\otimes2}$의 stability를 사용한다. $\omega_C$ 자체를 사용하면 상수를 $10$에서 $8+4/g$로 줄일 수 있다. $\deg\omega_C=2g-2<2g+1$이므로 [§곡선의 Hilbert stability, ⁋정리 4](/ko/math/moduli_of_curves/stability_of_curves#thm4){: data-lid="v9cg5" }를 그대로 적용할 수는 없고, hyperelliptic curve에서는 $\omega_C$가 embedding을 정의하지도 않는다. 

::: 보조정리 10
$g\geq3$이라 하자. 임의의 표수에서 $m_0$이 존재하여, hyperelliptic이 아닌 genus $g$의 모든 smooth curve $C$의 canonical embedding $C\subseteq\mathbb{P}^{g-1}$과 모든 $m\geq m_0$에 대하여 $[C]_m$은 $\SL(g;\mathbb{K})$에 대하여 stable이다. 
:::
::: 증명
$W=H^0(C,\omega_C)$, $N=g-1\geq2$, $d=2g-2$라 하고, $W$의 basis에 대하여 $W_j$, $D_j$, $e_j$를 [§곡선의 Hilbert stability, ⁋명제 2](/ko/math/moduli_of_curves/stability_of_curves#prop2){: data-lid="5tt2e" } 앞에서와 같이 정의하자. 우선 $0<j<N$에 대하여 $e_j<jd/N=2j$임을 보이자. $D_j=0$이면 자명하므로 $D_j\neq0$이라 하자. $M=\omega_C(-D_j)$는 $h^0(M)\geq g-j\geq2$이고, $h^1(M)=h^0(\mathcal{O}(D_j))\geq1$이다. $M$은 $\mathcal{O}_C$도 $\omega_C$도 아니고 $C$는 hyperelliptic이 아니므로, [\[리만 곡면\] §Canonical map, ⁋정리 6](/ko/math/riemann_surfaces/canonical_maps#thm6){: data-lid="qkqme" }에서 등호는 성립하지 않는다. 이 정리의 증명은 Riemann–Roch 정리와 linear system의 dimension만을 사용하므로 임의의 표수에서 성립한다. 따라서 $2(g-j-1)<\deg M=2g-2-e_j$이고 $e_j<2j$이다. 

$N\geq2$이므로 [§곡선의 Hilbert stability, ⁋보조정리 3](/ko/math/moduli_of_curves/stability_of_curves#lem3){: data-lid="c6a1l" }을 $(e_j)$에 적용할 수 있다. 이제 [§곡선의 Hilbert stability, ⁋정리 4](/ko/math/moduli_of_curves/stability_of_curves#thm4){: data-lid="zvfor" }의 증명을 $L=\omega_C$에 대하여 반복하자. 이 증명에서 $d\geq2g+1$은 $W$가 complete linear system이고 $e_j<jd/N$이라는 것과, 두 line bundle의 $H^1$이 $0$이라는 것에만 사용된다. 정수 $c$를 $C$에 의존하지 않고 $c\geq3$이도록 택하면 그 degree는 $(c-1)d\geq4g-4>2g-2$와 $cd>2g-2$ 이상이므로 $H^1$은 $0$이다. 나머지 계산은 그대로 성립한다. 
:::

Hyperelliptic curve의 family에서는 canonical map이 $\mathbb{P}^1$로의 double cover를 거치므로, branch point들의 family로부터 $\lambda$와 $\delta$를 직접 계산한다. 

::: 명제 11
$\operatorname{char}\mathbb{K}\neq2$이고 $B$를 generic fiber가 genus $g$의 smooth hyperelliptic curve인 stable curve의 family라 하자. 그럼 $0$ 이상의 유리수 $\xi_0,\ldots,\xi_{\lfloor(g-1)/2\rfloor}$이 존재하여 $\delta_0\cdot B=\xi_0+2\sum_{i\geq1}\xi_i$이고 

$$(8g+4)\lambda\cdot B=g\xi_0+\sum_{i=1}^{\lfloor(g-1)/2\rfloor}2(i+1)(g-i)\xi_i+\sum_{j=1}^{\lfloor g/2\rfloor}4j(g-j)\delta_j\cdot B\tag{3}$$

이다. 
:::
::: 증명
*Double cover의 구성.* 양변은 $B$의 finite cover의 degree만큼 곱해지므로 $B$를 finite cover로 바꾸어도 된다. 따라서 generic fiber $C_\eta$의 hyperelliptic involution에 의한 quotient가 $\mathbb{P}^1$이고 $n=2g+2$개의 branch point가 모두 $B$의 function field 위에서 정의된다고 하자. 이들은 $B\rightarrow\overline{\mathcal{M}}_{0,n}$을 정의하고, 이에 대응하는 family를 $\rho:R\rightarrow B$, 그 section들을 $\sigma_1,\ldots,\sigma_n$이라 하자. $R$의 node $e$를 $xy=t^{k_e}$으로 적자. $\operatorname{char}\mathbb{K}\neq2$이므로 유한 개의 점에서 ramification index가 짝수인 finite cover로 $B$를 한 번 더 바꿀 수 있고, 모든 $k_e$가 짝수라 해도 된다. $C_\eta\rightarrow\mathbb{P}^1_\eta$를 정의하는 function을 $f$라 하면, 같은 이유로 $R$의 fiber의 모든 component를 따른 $f$의 order도 짝수라 해도 된다. 

$X$를 $C_\eta$의 function field에서의 $R$의 normalization이라 하고 $\varphi:X\rightarrow R$라 하자. $f$의 order가 짝수이므로 $\varphi$는 fiber의 component를 따라 ramify하지 않는다. $R$의 node $e$에서 만나는 두 component를 $R_v$, $R_w$라 하고, $e$를 끊으면 marked point들이 $R_w$ 쪽의 $s$개와 $R_v$ 쪽의 $n-s$개로 나누어진다 하자. $R_v$는 $e$가 아닌 special point를 둘 이상 갖는다. 그 가운데 둘을 고르고, 각각에 대하여 그 점이 marked point이면 그 점을, node이면 그 너머에 놓인 marked point 하나를 택하여 $\sigma_a,\sigma_b$라 하자. $R_w$에서도 $\sigma_c,\sigma_d$를 같은 방법으로 택하자. $x$를 $\sigma_c,\sigma_b,\sigma_a$에서 값이 $0,1,\infty$인 $\mathbb{P}^1_\eta$의 좌표, $y'$을 $\sigma_a,\sigma_d,\sigma_c$에서 값이 $0,1,\infty$인 좌표라 하면 $xy'$은 $B$ 위의 함수 $\beta$이다. 세 marked point만을 남기고 나머지를 잊으면 $\overline{M}_{0,3}$은 한 점이므로, $x$와 $y'$은 morphism $R\rightarrow\mathbb{P}^1$로 연장되고 $e$를 지나는 fiber에서 각각 $R_v$와 $R_w$만을 남기고 나머지 component를 contract한다. ([§Universal curve와 stabilization, ⁋명제 4](/ko/math/moduli_of_curves/universal_curves#prop4){: data-lid="5ipfs" }) 특히 fiber 위에서 $x$와 $y'$은 $e$의 두 branch의 좌표이므로, $e$의 근방에서 $R$은 $xy'=\beta$로 주어지고 $\beta$는 unit과 $t^{k_e}$의 곱이다. $y=t^{k_e}/x$라 하자. $R_w$ 쪽의 marked point $\sigma_i$에서 $y'$의 값은 $t=0$에서 $0$이 아니므로 $x(\sigma_i)=\beta/y'(\sigma_i)$는 $\alpha_it^{k_e}$ 꼴이고, $R_v$ 쪽의 marked point에서 $x$의 값은 $t=0$에서 $0$이 아니다. $R_v$를 따른 $f$의 order가 짝수이므로, $f$를 square로 나누면 $e$의 근방에서 $f$는 unit과 

$$\prod_{i=1}^s(x-\alpha_it^{k_e})=x^s\prod_{i=1}^s(1-\alpha_iy)$$

의 곱, 즉 unit과 $x^s$의 곱이다. $s$가 짝수이면 $\varphi$는 $e$의 근방에서 étale이고, $e$ 위에는 $xy=t^{k_e}$ 꼴의 node가 둘 있다. $s$가 홀수이면 $z^2=x$로 적을 때 $w=t^{k_e/2}/z$는 $w^2=y$를 만족하고, $X$는 $zw=t^{k_e/2}$ 꼴의 node를 하나 갖는다. 그 밖의 점에서 $\varphi$는 étale이거나 $\sigma_i$를 따라 simple하게 ramify하므로 $X\rightarrow B$는 nodal curve의 family이다. 

$X$의 fiber의 component 가운데 stable이 아닌 것을 찾자. $R$의 component $R_v$의 special point 가운데 marked point이거나 $s$가 홀수인 node인 것이 $2p$개라 하자. $p=0$이면 $R_v$의 preimage는 두 개의 $\mathbb{P}^1$이고 각각 셋 이상의 node를 지난다. $p\geq2$이면 preimage의 genus는 $p-1\geq1$이다. $p=1$이면 preimage는 $\mathbb{P}^1$이고, $s$가 짝수인 node마다 두 점, $s$가 홀수인 node마다 한 점의 special point를 갖는다. $R_v$의 special point는 셋 이상이므로 special point가 셋보다 적은 경우는 $R_v$가 두 marked point와 하나의 node를 갖는 때뿐이다. 이 때 $s=2$이고 preimage는 두 node를 지난다. 이를 contract하면 $xy=t^{k_e}$ 꼴의 두 node가 $xy=t^{2k_e}$ 꼴의 한 node가 되므로 local equation의 exponent의 합은 변하지 않는다. 또 $X$의 relative dualizing sheaf는 contraction 뒤의 것의 pullback이다. Stable curve의 family의 유일성에 의하여 이 contraction이 원래의 family이고, 그 $\kappa_1$과 $\delta$의 degree는 각각 $X$에서의 $\deg c_1(\omega_{X/B})^2$과 node의 exponent의 합이다. 

*계산.* $\sigma=\sum_i\sigma_i$라 하자. $\varphi$는 유한 개의 점을 제외하면 $\sigma$를 따라서만 simple하게 ramify하고 $X$는 normal이므로 $\omega_{X/B}^{\otimes2}\cong\varphi^\ast\bigl(\omega_\rho^{\otimes2}(\sigma)\bigr)$이다. $\sigma_i$들은 서로 만나지 않고 $\sigma_i^2=-\omega_\rho\cdot\sigma_i=-\psi_i\cdot B$이므로, $\overline{\mathcal{M}}_{0,n}$ 위의 $\psi$의 degree를 $\psi$로 적으면 

$$\kappa_1\cdot B=\frac{2}{4}(2\omega_\rho+\sigma)^2=2\omega_\rho^2+\frac{3}{2}\psi$$

이다. Genus $0$에서 $\lambda=0$이므로 [§Mumford의 공식, ⁋따름정리 6](/ko/math/moduli_of_curves/mumford_formula#cor6){: data-lid="9ohhp" }에 의하여 $\omega_\rho^2=-\sum_ek_e$이다. 또 [\[교차이론\] §점을 찍은 유리곡선의 moduli, ⁋명제 8](/ko/math/intersection_theory/pointed_rational_curves#prop8){: data-lid="ulwld" }의 첫째 식을 모든 $b,c$에 대하여 평균하고 $i$에 대하여 더하면, 한쪽에 $s$개의 점을 갖는 boundary divisor의 계수는 

$$s\cdot\frac{(n-s)(n-s-1)}{(n-1)(n-2)}+(n-s)\cdot\frac{s(s-1)}{(n-1)(n-2)}=\frac{s(n-s)}{n-1}$$

이므로 $\psi=\sum_ek_es_e(n-s_e)/(n-1)$이다. 따라서 $12\lambda\cdot B=\kappa_1\cdot B+\delta\cdot B$에 대한 $e$의 기여는, $s$가 짝수이면 $\delta$에 대한 기여가 $2k_e$이고 홀수이면 $k_e/2$이므로 각각 

$$k_e\Bigl(\frac{3s(n-s)}{2(n-1)}-2\Bigr)+2k_e,\qquad k_e\Bigl(\frac{3s(n-s)}{2(n-1)}-2\Bigr)+\frac{k_e}{2}$$

이다. $n-1=2g+1$이므로 여기에 $(8g+4)/12=(2g+1)/3$을 곱하면 $(8g+4)\lambda\cdot B$에 대한 기여는 

$$\frac{s(n-s)}{2}k_e=2(i+1)(g-i)k_e\quad(s=2i+2),\qquad\frac{s(n-s)-(2g+1)}{2}k_e=2j(g-j)k_e\quad(s=2j+1)$$

이다. $s=2i+2$인 node 위의 두 node는 곡선을 disconnect하지 않고, 이는 $s=2$일 때 contraction 뒤에도 같다. $s=2j+1$인 node 위의 node는 곡선을 genus $j$와 $g-j$인 두 부분으로 나눈다. $\xi_0$을 $\{s,n-s\}=\{2,2g\}$인 $e$에 대한 $2k_e$의 합, $i\geq1$일 때 $\xi_i$를 $\{s,n-s\}=\{2i+2,2g-2i\}$인 $e$에 대한 $k_e$의 합이라 하면 원하는 식을 얻는다. 처음의 $B$에 대한 $\xi_i$는 이들을 cover의 degree로 나눈 것이다. 
:::

::: 정리 12 (Cornalba–Harris)
$g\geq2$라 하고 $B$를 generic fiber가 smooth인 genus $g$의 stable curve의 family라 하자. $\operatorname{char}\mathbb{K}\neq2$이거나, $g=2$이거나, generic fiber가 hyperelliptic이 아니면 

$$(8g+4)\lambda\cdot B\geq g\delta\cdot B$$

이다. $\operatorname{char}\mathbb{K}\neq2$이고 generic fiber가 hyperelliptic일 때, 등호가 성립하는 것은 (3)에서 $\xi_i=0$ ($1\leq i\leq\lfloor(g-1)/2\rfloor$)이고 $\delta_j\cdot B=0$ ($j\geq1$)인 것과 동치이다. 
:::
::: 증명
$g=2$이면 [명제 2](#prop2){: data-lid="mpjvt" }이다. $g\geq3$이고 generic fiber가 hyperelliptic이 아니라 하자. [보조정리 10](#lem10){: data-lid="xjot5" }에 의하여 [보조정리 1](#lem1){: data-lid="nxlmy" }을 $\Sym^m\mathbb{E}\rightarrow\pi_\ast\omega_\pi^{\otimes m}$에 적용할 수 있다. 두 vector bundle의 rank는 $g$와 $(2m-1)(g-1)$이므로 [§Mumford의 공식, ⁋따름정리 7](/ko/math/moduli_of_curves/mumford_formula#cor7){: data-lid="nucge" }에 의하여 

$$\Bigl((6m^2-6m+1)\lambda-\frac{m(m-1)}{2}\delta\Bigr)\cdot B\geq\frac{m(2m-1)(g-1)}{g}\lambda\cdot B$$

이다. $m^2$으로 나누고 $m\rightarrow\infty$로 보내면 $\bigl(6-2(g-1)/g\bigr)\lambda\cdot B\geq\frac{1}{2}\delta\cdot B$이고, 이는 원하는 부등식이다. 

$\operatorname{char}\mathbb{K}\neq2$이고 generic fiber가 hyperelliptic이라 하자. (3)으로부터 

$$(8g+4)\lambda\cdot B-g\delta\cdot B=\sum_{i\geq1}2i(g-1-i)\xi_i+\sum_{j\geq1}\bigl(4j(g-j)-g\bigr)\delta_j\cdot B$$

이다. $1\leq i\leq\lfloor(g-1)/2\rfloor$이면 $g\geq3$이고 $i(g-1-i)>0$이며, $1\leq j\leq\lfloor g/2\rfloor$이면 $4j(g-j)-g\geq3g-4>0$이다. 
:::

$\operatorname{char}\mathbb{K}=2$이고 generic fiber가 genus $3$ 이상의 hyperelliptic curve인 경우에도 같은 부등식이 성립한다는 것이 알려져 있다. (Yamaki) 우리는 이를 증명하지 않고 사용하지도 않는다. 위에서 [정리 8](#thm8){: data-lid="g5ghl" }의 증명은 [명제 2](#prop2){: data-lid="r4dhm" }만을 사용하였으므로 이 예외와 무관하다. 

::: 예시 13
$\mathbb{K}=\mathbb{C}$라 하고, $\mathbb{P}^1\times\mathbb{P}^1$에서 bidegree $(2g+2,2k)$, $k\geq1$인 일반적인 smooth curve를 branch locus로 갖는 double cover $\varphi:S\rightarrow\mathbb{P}^1\times\mathbb{P}^1$을 둘째 factor 위의 family로 보자. $\varphi_\ast\mathcal{O}_S=\mathcal{O}\oplus\mathcal{O}(-g-1,-k)$이므로 $R^1\pi_\ast\mathcal{O}_S\cong\mathcal{O}(-k)^{\oplus g}$이고 $\lambda\cdot B=gk$이다. Fiber가 singular인 것은 $2g+2$개의 branch point 가운데 둘이 만나는 것이고, $2g+2$차 binary form의 discriminant의 degree는 $4g+2$이므로 $\delta\cdot B=\delta_0\cdot B=2k(4g+2)$이다. 따라서 

$$\frac{\delta\cdot B}{\lambda\cdot B}=\frac{4k(2g+1)}{gk}=8+\frac{4}{g}$$

이고 [정리 12](#thm12){: data-lid="jx53x" }의 등호가 성립한다. $g=2$이면 이는 [§Genus 2 곡선의 moduli, ⁋예시 7](/ko/math/moduli_of_curves/genus_two_curves#ex7){: data-lid="uic51" }의 셋째 family이다. 
:::

## Effective divisor의 slope

이 절에서는 $\mathbb{K}=\mathbb{C}$이고 $g\geq3$이라 가정한다. $D$를 boundary divisor를 component로 포함하지 않는 $\overline{\mathcal{M}}_g$의 effective divisor라 하자. [§Test curve와 Picard group, ⁋정리 8](/ko/math/moduli_of_curves/test_curves#thm8){: data-lid="lk1px" }에 의하여 

$$[D]=a\lambda-\sum_{i=0}^{\lfloor g/2\rfloor}b_i\delta_i$$

로 유일하게 적을 수 있다. 

::: 정의 14
위의 $D$에 대하여 모든 $b_i$가 양수이면 $s(D)=a/\min_ib_i$라 하고, 그렇지 않으면 $s(D)=\infty$라 하자. 이를 $D$의 *slope*라 부른다. $s_g$를 $D\neq0$들의 slope의 infimum이라 하자. Generic fiber가 smooth이고 $\overline{M}_g$로의 image가 한 점이 아닌 test curve $B$에 대하여 $\delta\cdot B/\lambda\cdot B$를 $B$의 slope라 부른다. 
:::

[따름정리 9](#cor9){: data-lid="iuu9g" }에 의하여 $\lambda\cdot B>0$이므로 $B$의 slope는 정의된다. 두 slope는 다음의 부등식으로 연결된다. 

::: 명제 15
$B$를 generic fiber가 smooth이고 $\overline{M}_g$로의 image가 한 점이 아닌 test curve, $D$를 위와 같은 effective divisor라 하자. $B$의 image가 $D$에 포함되지 않으면 

$$s(D)\geq\frac{\delta\cdot B}{\lambda\cdot B}$$

이다. 특히 $s(D)<8+4/g$이면 $D$는 hyperelliptic locus $\mathcal{H}_g$를 포함한다. 
:::
::: 증명
$s(D)<\infty$라 하고 $b=\min_ib_i>0$이라 하자. $B$의 image가 $D$에 포함되지 않으므로 $D\cdot B\geq0$이고, 모든 $i$에 대하여 $\delta_i\cdot B\geq0$이므로 

$$a\lambda\cdot B\geq\sum_ib_i\delta_i\cdot B\geq b\delta\cdot B$$

이다. $D$가 $\mathcal{H}_g$를 포함하지 않는다 하자. $\mathbb{P}^1$의 임의의 $2g+2$차 binary form은 bidegree가 $(2g+2,2k)$인 form을 둘째 factor의 한 점에서 restrict하여 얻어지므로, [예시 13](#ex13){: data-lid="nhcp2" }의 family들은 $\mathcal{H}_g$의 dense subset을 덮는다. 따라서 그 가운데 image가 $D$에 포함되지 않는 것이 존재하고, $s(D)\geq8+4/g$이다. 
:::

일반적인 곡선을 지나는 family $B$가 있으면, 즉 같은 degree를 갖는 test curve들이 $\mathcal{M}_g$의 dense subset을 덮으면 그 slope는 $s_g$의 lower bound이다. $g=3,4$에서는 이 방법으로 $s_g$가 정해진다. 

::: 예시 16
1. $g=3$이라 하자. 일반적인 genus $3$의 곡선은 plane quartic이므로 plane quartic의 일반적인 pencil들은 $\mathcal{M}_3$의 dense subset을 덮고, [§Test curve와 Picard group, ⁋예시 4](/ko/math/moduli_of_curves/test_curves#ex4){: data-lid="w1k3s" }에 의하여 그 slope는 $27/3=9$이다. 따라서 모든 $D$에 대하여 $s(D)\geq9$이다. 한편 [§Genus 3 곡선의 moduli, ⁋정리 6](/ko/math/moduli_of_curves/genus_three_curves#thm6){: data-lid="o992z" }에 의하여 $[\overline{\mathcal{H}}_3]=9\lambda-\delta_0-3\delta_1$이므로 $s(\overline{\mathcal{H}}_3)=9$이고 $s_3=9$이다. $9<8+4/3$이므로 [명제 15](#prop15){: data-lid="wv8ua" }에 의하여 slope가 $9$인 divisor는 $\mathcal{H}_3$을 포함해야 하고, $\overline{\mathcal{H}}_3$은 실제로 그러하다. 

2. $g=4$라 하자. 일반적인 genus $4$의 곡선은 $\mathbb{P}^1\times\mathbb{P}^1$의 bidegree $(3,3)$인 곡선이므로 이들의 pencil은 $\mathcal{M}_4$의 dense subset을 덮고, 그 slope는 $34/4$이다. 따라서 모든 $D$에 대하여 $s(D)\geq17/2$이다. 이제 canonical curve가 singular quadric에 놓이는 곡선들의 closure $D$를 생각하자. [§Test curve와 Picard group, ⁋예시 10](/ko/math/moduli_of_curves/test_curves#ex10){: data-lid="c8de7" }와 그 뒤의 논의에 의하여 

    $$[D]=34\lambda-4\delta_0-b_1\delta_1-b_2\delta_2,\qquad b_1\geq14$$

    이다. $b_2$를 보기 위해, $\mathbb{P}^1\times\mathbb{P}^1$에서 bidegree $(2,3)$인 곡선들의 일반적인 pencil을 $12$개의 base point에서 blowup한 것을 생각하자. 두 곡선의 합집합이 되는 것들은 $\mathbb{P}^{11}$에서 $9$차원 이하의 subset에 포함되므로, [§Test curve와 Picard group, ⁋따름정리 3](/ko/math/moduli_of_curves/test_curves#cor3){: data-lid="se8ea" }에 의하여 이는 $\lambda$의 degree가 $2$, $\delta_0$의 degree가 $4+12+4=20$인 genus $2$의 family이고 exceptional curve는 self-intersection이 $-1$인 section이다. 고정된 genus $2$의 곡선을 이 section에 붙인 family $B$는 [§Boundary의 stratification, ⁋명제 10](/ko/math/moduli_of_curves/boundary_strata#prop10){: data-lid="rs933" }에 의하여 $\delta_2\cdot B=-1$을 만족한다. 이러한 $B$들은 $\Delta_2$의 dense subset을 덮고 $D$는 $\Delta_2$를 포함하지 않으므로, 그 가운데 $D$에 포함되지 않는 것에 대하여 

    $$0\leq D\cdot B=34\cdot2-4\cdot20+b_2$$

    이고 $b_2\geq12$이다. 따라서 $\min_ib_i=4$이고 $s_4=s(D)=17/2$이다. $17/2<9=8+4/4$이므로 $D$는 $\mathcal{H}_4$를 포함한다. 
:::

---

**참고문헌**

**[CH]** M. Cornalba, J. Harris, *Divisor classes associated to families of stable varieties, with applications to the moduli space of curves*, Annales scientifiques de l'École Normale Supérieure 21, 1988.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[ACG]** E. Arbarello, M. Cornalba, P. A. Griffiths, *Geometry of algebraic curves, Volume II*, Springer, 2011.  
**[Mum]** D. Mumford, *Stability of projective varieties*, L'Enseignement Mathématique 23, 1977.  
**[Yam]** K. Yamaki, *Cornalba–Harris equality for semistable hyperelliptic curves in positive characteristic*, Asian Journal of Mathematics 8, 2004.
