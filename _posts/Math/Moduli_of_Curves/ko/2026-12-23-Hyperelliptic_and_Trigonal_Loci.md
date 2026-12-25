---
title: "특수한 linear series를 갖는 곡선"
description: "Hyperelliptic locus가 차원 2g-1의 smooth irreducible closed substack임을 보이고, 사영직선으로의 degree k의 morphism을 갖는 곡선들의 locus의 차원이 2g+2k-5임을 증명한다. Trigonal curve를 rational normal scroll 위의 divisor로 나타내어 Maroni invariant에 따라 나누고, genus가 6 이하인 곡선의 moduli가 unirational임을 plane sextic으로 증명한다."
excerpt: "Hyperelliptic locus, gonality stratum의 차원, trigonal curve와 scroll, 낮은 genus에서의 unirationality"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/hyperelliptic_and_trigonal_loci
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 19

published: false
---

Genus $g\geq3$의 일반적인 곡선은 $\mathbb{P}^1$의 double cover가 아니다. Smooth curve $C$에서 $\mathbb{P}^1$로의 상수가 아닌 morphism의 degree의 최솟값을 $C$의 *gonality*라 부르면, gonality가 작은 곡선들은 $\mathcal{M}_g$에서 작은 차원의 locus를 이룬다. 이번 글에서는 이 locus들의 차원을 계산하고, gonality가 $2$와 $3$인 경우에는 곡선을 방정식으로 적어 더 자세히 본다. 곡선을 방정식으로 적을 수 있으면 moduli를 rational variety로 덮을 수도 있는데, 마지막 절에서는 $g\leq6$에서 $\mathcal{M}_g$ 전체에 대하여 이를 증명한다. 

$\mathcal{M}_g$의 locus의 차원은 언제나 stack의 차원이다. 일반적인 점의 automorphism group이 유한하므로 이는 coarse moduli space $M_g$에서의 image의 차원과 같다. 

## Hyperelliptic locus

이 절에서는 $\operatorname{char}\mathbb{K}\neq2$라 가정한다. $C$가 genus $g\geq2$의 hyperelliptic curve이고 $f:C\rightarrow\mathbb{P}^1$이 degree $2$의 morphism, $\mathcal{P}=f^\ast\mathcal{O}(1)$이라 하자. [§Genus 3 곡선의 moduli, ⁋보조정리 1](/ko/math/moduli_of_curves/genus_three_curves#lem1){: data-lid="jk3ke" }의 증명에서와 같이 $h^0(C,\mathcal{P}^{\otimes(g-1)})\geq g$이므로 $\omega_C\cong\mathcal{P}^{\otimes(g-1)}$이고, $\omega_C$가 정의하는 morphism은 $f$와 $\mathbb{P}^1$의 rational normal curve로서의 embedding의 합성이다. 따라서 $f$는 $\PGL_2$의 원소를 합성하는 것을 제외하고 유일하고, $f\circ\iota=f$인 nontrivial automorphism $\iota$도 유일하다. $\iota$를 *hyperelliptic involution*이라 부른다. 

::: 정리 1
$\operatorname{char}\mathbb{K}\neq2$이고 $g\geq2$라 하자. Hyperelliptic curve들은 $\mathcal{M}_g$의 closed substack $\mathcal{H}_g$를 이루고, $\mathcal{H}_g$는 smooth이고 irreducible이며 차원은 $2g-1$이다. $\mathcal{H}_g(T)$의 대상은 각 geometric fiber에서 hyperelliptic involution인 automorphism $\iota$를 갖는 family $\mathcal{C}\rightarrow T$이다. 
:::
::: 증명
$\mathcal{H}'$을 진술과 같은 짝 $(\mathcal{C}\rightarrow T,\iota)$들의 stack이라 하자. [§Stable reduction 정리, ⁋따름정리 9](/ko/math/moduli_of_curves/stable_reduction#cor9){: data-lid="0ag5r" }에 의하여 $I=\operatorname{Isom}_T(\mathcal{C},\mathcal{C})\rightarrow T$는 finite이고 unramified이다. $\iota^2=\id$는 $I$에서 closed condition이고, unramified이므로 $\iota\neq\id$는 open and closed condition이다. 이러한 $\iota$에 대하여, $2$가 invertible이므로 $\iota$의 fixed point들의 scheme은 $T$ 위에서 finite étale이고 그 degree $r$은 locally constant이다. $C/\iota$의 genus가 $h$이면 Riemann–Hurwitz 공식에 의하여 $2g-2=2(2h-2)+r$이므로, $\iota$가 hyperelliptic involution인 것은 $r=2g+2$인 것과 동치이고 역시 open and closed condition이다. 따라서 $\mathcal{H}'\rightarrow\mathcal{M}_g$는 representable이고 finite unramified이다. Hyperelliptic involution은 유일하므로 그 geometric fiber는 공집합이거나 한 점이고, unramified이므로 이 점은 reduced이다. 이러한 finite morphism은 Nakayama lemma에 의하여 closed embedding이다. 그 image를 $\mathcal{H}_g$라 한다. 

$(C,\iota)$의 deformation을 보자. $A'\rightarrow A$가 kernel이 $J$인 small extension이고 $A$ 위의 deformation $(C_A,\iota_A)$가 주어졌다 하자. $C_A$를 $A'$으로 확장하는 deformation들의 집합은 비어 있지 않은 $H^1(C,\mathcal{T}_C)\otimes J$-torsor이고, $\iota$는 이 위에 affine transformation으로 act한다. $2$가 invertible이므로 한 원소와 그 $\iota$에 의한 image의 중점은 $\iota$로 고정되고, 이는 $\iota_A$가 확장되는 deformation $C_{A'}$이다. $H^0(C,\mathcal{T}_C)=0$이므로 확장 $\iota_{A'}$은 유일하고, 따라서 $\iota_{A'}^2=\id$이다. 그러므로 $\mathcal{H}_g$는 smooth이고 그 tangent space는 $H^1(C,\mathcal{T}_C)$의 $\iota$에 대한 invariant subspace이다. [§곡선의 family, ⁋예시 8](/ko/math/moduli_of_curves/families_of_curves#ex8){: data-lid="gcoop" }에 의하여 이 차원은 $2g-1$이다. 

중근을 갖지 않는 $2g+2$차 binary form $h$들의 공간 $W$는 벡터공간의 비어 있지 않은 open subset이므로 irreducible이다. $\w^2=h(\x_0,\x_1)$은 $W$ 위의 hyperelliptic curve의 family를 정의하고, $\operatorname{char}\mathbb{K}\neq2$이므로 모든 hyperelliptic curve가 여기에 나타난다. 따라서 $W\rightarrow\mathcal{H}_g$는 전사이고 $\mathcal{H}_g$는 irreducible이다. 
:::

$\mathcal{H}_g$의 $\mathcal{M}_g$에서의 codimension은 $(3g-3)-(2g-1)=g-2$이고, normal space는 $H^1(C,\mathcal{T}_C)$의 anti-invariant subspace이다. $g=2$이면 $\mathcal{H}_2=\mathcal{M}_2$이고, $g=3$이면 $\mathcal{H}_3$은 [§Genus 3 곡선의 moduli, ⁋명제 2](/ko/math/moduli_of_curves/genus_three_curves#prop2){: data-lid="zj2ll" }의 smooth divisor와 점이 같은 reduced closed substack이므로 이와 일치한다. 

$\mathcal{H}_g$의 $\overline{\mathcal{M}}_g$에서의 closure가 어떤 곡선을 포함하는지는 branch point들을 모아 보면 알 수 있다. 

::: 예시 2
$g\geq2$라 하고, 중근을 갖지 않는 $k$차 monic polynomial $c(\x)$와 $2g+2-k$차 polynomial $h(\x)$를 택하자. $\x h(\x)$도 중근을 갖지 않는다 하고, $2\leq k\leq2g-1$이라 하자. $r\rightarrow0$일 때 곡선 $\y^2=r^kc(\x/r)h(\x)$의 $k$개의 branch point가 $0$으로 모인다. 

$k=2j+1$이면 $r=t^2$이라 하자. $x=t^2X$, $y=t^kY$로 적으면 방정식은 $Y^2=c(X)h(t^2X)$이고, $t=0$에서 이는 genus $j$의 곡선 $C_1:Y^2=h(0)c(X)$이다. 한편 $x\neq0$에서 $y=x^jv$로 적으면 $t=0$에서 $v^2=xh(x)$이고, 이는 genus $g-j$의 곡선 $C_2$이다. [§Genus 2 곡선의 moduli, ⁋보조정리 5](/ko/math/moduli_of_curves/genus_two_curves#lem5){: data-lid="ukimv" }와 같은 계산으로, stable limit은 $C_1$의 무한대의 점과 $C_2$의 $x=0$인 점을 붙인 것이다. 두 점은 모두 hyperelliptic involution의 fixed point이다. 

$k=2j+2$이면 $r=t$라 하고 $x=tX$, $y=t^{j+1}Y$로 적자. $t=0$에서 한쪽 component는 genus $j$의 곡선 $Y^2=h(0)c(X)$이고, 다른 쪽은 $y=x^{j+1}v$에 대하여 $v^2=h(x)$로 주어지는 genus $g-j-1$의 곡선이다. 이들은 각각 무한대의 두 점과 $x=0$ 위의 두 점, 즉 hyperelliptic involution이 바꾸는 두 점에서 만난다. $j=0$이면 첫째 component는 $\mathbb{P}^1$이고, 이를 contract하면 genus $g-1$의 hyperelliptic curve에서 involution이 바꾸는 두 점을 붙인 곡선을 얻는다. 

$g=3$이고 $k=3$인 경우의 극한은 genus $1$과 $2$의 곡선을 ramification point에서 붙인 것으로, [§Genus 3 곡선의 moduli, ⁋정리 6](/ko/math/moduli_of_curves/genus_three_curves#thm6){: data-lid="dbrts" }의 증명에서 얻은 $\overline{\mathcal{H}}_3\cap\Delta_1$에 대한 조건과 일치한다. 
:::

## Gonality stratum의 차원

이제 $\mathbb{K}=\mathbb{C}$라 가정한다. $k\geq2$에 대하여 degree $k$의 morphism $C\rightarrow\mathbb{P}^1$을 갖는 곡선들의 locus의 $\mathcal{M}_g$에서의 closure를 $\mathcal{G}_{g,k}$로 적자. 짝 $(C,f)$는 $f$의 $2g-2+2k$개의 branch point에 의하여 유한한 선택을 제외하고 결정되고, $f$에 $\PGL_2$의 원소를 합성하여도 $C$는 바뀌지 않으므로 $\mathcal{G}_{g,k}$의 차원은 

$$(2g-2+2k)-3=2g+2k-5$$

일 것이다. 이 계산이 옳으려면 한 곡선 위에서 $f$가 $\PGL_2$의 action 이외의 방향으로 움직이지 않아야 한다. 이 수는 $k>(g+2)/2$이면 $\dim\mathcal{M}_g=3g-3$보다 크므로 그러한 경우에는 실제로 옳지 않다. $f$의 deformation은 $H^0(C,f^\ast\mathcal{T}_{\mathbb{P}^1})=H^0(C,f^\ast\mathcal{O}(2))$로 주어지므로, 필요한 것은 이 공간이 가능한 한 작은 짝 $(C,f)$이다. 이를 $\mathbb{P}^1$의 점들을 붙인 nodal curve에서 만든 다음 smooth curve로 변형하자. 

$V\rightarrow\overline{\mathcal{M}}_g$를 étale atlas, $\mathcal{C}_V\rightarrow V$를 이에 대응하는 stable curve의 family라 하고, fiber에서 $\mathbb{P}^1$로의 degree $k$의 morphism들을 parametrize하는 scheme을 $\mathcal{F}_k\subseteq\operatorname{Hom}_V(\mathcal{C}_V,\mathbb{P}^1_V)$로 적자. ([§Hilbert scheme, ⁋정리 16](/ko/math/moduli_of_curves/hilbert_schemes#thm16){: data-lid="zpcvc" }) $\mathcal{F}_k$의 점은 $V$의 점 $v$와 $f:\mathcal{C}_v\rightarrow\mathbb{P}^1$의 짝이다. 

::: 보조정리 3
$X$가 genus $g\geq2$의 irreducible stable curve이고, $f:X\rightarrow\mathbb{P}^1$이 degree $k$의 morphism으로서 node 위의 normalization의 두 점에서 모두 unramified라 하자. 

1. $\mathcal{F}_k$는 $(X,f)$에서 smooth이고 차원이 $2g+2k-2$이다. $\mathcal{F}_k\rightarrow V$의 fiber의 $(X,f)$에서의 tangent space는 $H^0(X,f^\ast\mathcal{O}(2))$이다. 
2. $(X,f)$의 임의의 neighborhood는 $C$가 smooth인 $(C,f')$을 포함한다. 
:::
::: 증명
Node에서 두 branch는 $f$에 의하여 $\mathbb{P}^1$로 étale하게 가므로, $\mathbb{P}^1$의 좌표 $z$에 대하여 $X$의 complete local ring은 $\mathbb{C}[[z]]^2$의 원소 가운데 $z=0$에서의 두 값이 같은 것들의 ring이고, 이는 $x=(0,z)$에 대하여 $\mathbb{C}[[z,x]]/(x(x-z))$이다. 따라서 node에서 $\Omega_{X/\mathbb{P}^1}\cong\mathcal{O}_X/(2x-z)$이고, $2x-z=(-z,z)$는 non-zerodivisor이다. Smooth point에서 $\Omega_X$는 line bundle이고 $f^\ast\Omega_{\mathbb{P}^1}\rightarrow\Omega_X$는 단사이다. 그러므로 $\Omega_{X/\mathbb{P}^1}$은 support가 유한하고 locally하게 $\mathcal{O}_X$ 두 개로 이루어진 길이 $1$의 resolution을 가지며, $i\neq1$이면 $\Ext^i(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)=0$이고 

$$\Ext^1(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)=H^0\bigl(X,\sExt^1(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)\bigr)$$

이다. $X$는 stable이므로 $\Hom(\Omega_X,\mathcal{O}_X)=0$이고 ([§Stable curve, ⁋정리 8](/ko/math/moduli_of_curves/stable_curves#thm8){: data-lid="esokl" }), $0\rightarrow f^\ast\Omega_{\mathbb{P}^1}\rightarrow\Omega_X\rightarrow\Omega_{X/\mathbb{P}^1}\rightarrow0$으로부터 exact sequence

$$0\rightarrow H^0(X,f^\ast\mathcal{O}(2))\rightarrow\Ext^1(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)\rightarrow\Ext^1(\Omega_X,\mathcal{O}_X)\overset{\partial}{\rightarrow}H^1(X,f^\ast\mathcal{O}(2))\rightarrow0\tag{1}$$

을 얻는다. $\Ext^1(\Omega_X,\mathcal{O}_X)$는 $V$의 tangent space이고 차원은 $3g-3$이다. 

$A'\rightarrow A$를 kernel이 $J$인 small extension, $(X_A,f_A)$를 $\mathcal{F}_k$의 $A$-point라 하자. $V$는 smooth이므로 $X_A$는 $A'$ 위의 $X'$으로 확장되고, 이러한 확장들은 $\Ext^1(\Omega_X,\mathcal{O}_X)\otimes J$-torsor를 이룬다. $\mathbb{P}^1$이 smooth이므로 $f_A$는 $X'$의 각각의 affine open subset으로 확장되고, 두 확장의 차이는 $f^\ast\mathcal{T}_{\mathbb{P}^1}\otimes J$의 section이다. 따라서 $f_A$를 $X'$으로 확장하는 데 대한 obstruction은 $H^1(X,f^\ast\mathcal{O}(2))\otimes J$에 놓인다. $X'$을 $\xi$만큼 바꾸면 obstruction은 $\partial\xi$만큼 바뀌고 $\partial$은 전사이므로, obstruction이 $0$인 $X'$이 존재한다. 즉 $\mathcal{F}_k$는 $(X,f)$에서 smooth이다. $A=\mathbb{C}$, $A'=\mathbb{C}[\epsilon]$일 때 같은 논증은 tangent space가 $\ker\partial$의 $H^0(X,f^\ast\mathcal{O}(2))$에 의한 extension임을 보여 주고, 이는 (1)의 $\Ext^1(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)$이다. 그 차원은 

$$(3g-3)+\rchi(X,f^\ast\mathcal{O}(2))=(3g-3)+(2k+1-g)=2g+2k-2$$

이다. 

둘째 결과를 보이자. $q_1,\ldots,q_m$을 $X$의 node라 하고 $t_1,\ldots,t_m$을 [§Boundary의 stratification, ⁋보조정리 1](/ko/math/moduli_of_curves/boundary_strata#lem1){: data-lid="v2au8" }의 $V$ 위의 함수라 하자. $V$의 tangent vector를 $\Ext^1(\Omega_X,\mathcal{O}_X)$의 원소로 보면 $(\dd{t_1},\ldots,\dd{t_m})$은 $\Ext^1(\Omega_X,\mathcal{O}_X)\rightarrow H^0(X,\sExt^1(\Omega_X,\mathcal{O}_X))\cong\mathbb{C}^m$이다. $f^\ast\Omega_{\mathbb{P}^1}$은 line bundle이므로 $\sExt^1(f^\ast\Omega_{\mathbb{P}^1},\mathcal{O}_X)=0$이고 $\sExt^1(\Omega_{X/\mathbb{P}^1},\mathcal{O}_X)\rightarrow\sExt^1(\Omega_X,\mathcal{O}_X)$는 전사이다. 두 sheaf의 support가 유한하므로 이는 global section에서도 전사이다. 따라서 $t_1,\ldots,t_m$의 $\mathcal{F}_k$로의 pullback은 $(X,f)$에서 linearly independent한 differential을 갖고, $(X,f)$의 임의의 neighborhood에는 이들이 모두 $0$이 아닌 점이 존재한다. 그러한 점에 대응하는 곡선은 smooth이다. 
:::

$h^0(C,f^\ast\mathcal{O}(2))$는 언제나 $3$ 이상이고, Riemann–Roch 정리에 의하여 $2k+1-g$ 이상이다. 

::: 보조정리 4
$k\geq2$이고 $g\geq2$라 하자. Genus $g$의 smooth curve $C$와 degree $k$의 morphism $f:C\rightarrow\mathbb{P}^1$로서 

$$h^0(C,f^\ast\mathcal{O}(2))=\max(3,2k+1-g)$$

인 것이 존재한다. 
:::
::: 증명
Degree $k$의 morphism $f_0:\mathbb{P}^1\rightarrow\mathbb{P}^1$을 택하자. $f_0$이 ramify하지 않는 서로 다른 $m$개의 fiber에서 각각 서로 다른 두 점 $p_i,q_i$를 택하고 이들을 붙인 곡선을 $X_m$이라 하면, $X_m$은 $m$개의 node를 갖는 genus $m$의 irreducible nodal curve이고 $f_0$은 $f:X_m\rightarrow\mathbb{P}^1$을 유도한다. $f_0^\ast\mathcal{O}(2)$의 $p_i$와 $q_i$에서의 fiber는 모두 $\mathcal{O}(2)$의 $f_0(p_i)$에서의 fiber이므로 

$$H^0(X_m,f^\ast\mathcal{O}(2))=\{s\in H^0(\mathbb{P}^1,\mathcal{O}(2k))\mid\text{$s(p_i)=s(q_i)$ for all $i$}\}\tag{2}$$

이다. $m=0$이면 이 차원은 $2k+1$이다. 

(2)의 차원이 $3$보다 크면 $f_0^\ast H^0(\mathbb{P}^1,\mathcal{O}(2))$에 속하지 않는 $s$가 존재한다. $s$가 $f_0$의 유한개를 제외한 모든 fiber에서 상수이면, $\mathcal{O}(2)$의 $0$이 아닌 section $\sigma$에 대하여 $s/f_0^\ast\sigma$는 $\mathbb{P}^1$의 rational function의 pullback이고 $s$는 $\mathcal{O}(2)$의 rational section의 pullback이다. $s$가 regular하고 $f_0$이 전사이므로 이 rational section도 regular하고, 이는 $s$의 선택에 모순이다. 따라서 앞에서 쓰지 않은 fiber에서 $s(p)\neq s(q)$인 두 점을 택할 수 있고, 이들을 붙이면 (2)의 차원은 정확히 $1$ 줄어든다. 이를 반복하면 $m$번째 단계의 차원이 $\max(3,2k+1-m)$이 되도록 할 수 있다. 차원이 $3$이 된 다음에는 임의의 두 점을 붙인다. 

$m=g$일 때의 $X_g$는 [보조정리 3](#lem3){: data-lid="9x8gw" }의 가정을 만족한다. [§Cohomology와 base change, ⁋정리 4](/ko/math/moduli_of_curves/cohomology_and_base_change#thm4){: data-lid="212qg" }에 의하여 $(X_g,f)$의 근방에서 $h^0(f^\ast\mathcal{O}(2))$는 $\max(3,2k+1-g)$ 이하이고, 이는 언제나 이 값 이상이므로 근방의 smooth인 $(C,f')$이 원하는 것이다. 
:::

::: 정리 5
$g\geq2$이고 $k\geq2$라 하자. 

1. $\mathcal{G}_{g,k}$는 irreducible이고 차원은 $\min(2g+2k-5,3g-3)$이다. 
2. Genus $g$의 모든 smooth curve의 gonality는 $\lfloor(g+3)/2\rfloor$ 이하이다. 
3. $k\leq\lfloor(g+3)/2\rfloor$이면 $\mathcal{G}_{g,k}$의 일반적인 곡선의 gonality는 $k$이다. 
:::
::: 증명
$\mathcal{F}_k^\circ\subseteq\mathcal{F}_k$를 곡선이 smooth인 부분이라 하자. [보조정리 3](#lem3){: data-lid="xyhsx" }에 의하여 이는 smooth이고 모든 component의 차원은 $b=2g+2k-2$이다. $f$의 branch divisor는 degree $b$의 divisor이므로 $\operatorname{br}:\mathcal{F}_k^\circ\rightarrow\Sym^b\mathbb{P}^1=\mathbb{P}^b$를 정의한다. Branch point들의 집합을 고정하면 [\[리만 곡면\] §Monodromy와 분기 덮개, ⁋정리 5](/ko/math/riemann_surfaces/monodromy#thm5){: data-lid="1l6hf" }에 의하여 degree $k$의 $f$는 isomorphism을 제외하고 유한개이고, $V\rightarrow\overline{\mathcal{M}}_g$는 quasi-finite이며 곡선의 automorphism group은 유한하므로 $\operatorname{br}$의 fiber는 유한집합이다. 두 공간의 차원이 같으므로 $\operatorname{br}$은 $\mathcal{F}_k^\circ$의 각 component에서 dominant이고, 따라서 일반적인 $f$의 branch divisor는 reduced이다. 즉 $f$는 simple branched cover이다. 그러므로 $\mathcal{G}_{g,k}$는 degree $k$의 simple branched cover를 갖는 곡선들의 locus의 closure이고, [§모듈라이 공간의 기약성, ⁋정리 10](/ko/math/moduli_of_curves/irreducibility#thm10){: data-lid="gwpax" }에 의하여 irreducible이다. 

차원을 계산하자. $f$는 전사이므로 $\PGL_2$는 $\mathcal{F}_k^\circ$에 자유롭게 act하고, $\mathcal{F}_k^\circ\rightarrow V$의 fiber의 모든 component는 $3$차원 이상이다. 따라서 $\mathcal{G}_{g,k}$의 차원은 $b-3=2g+2k-5$ 이하이고, 물론 $3g-3$ 이하이다. 한편 [보조정리 4](#lem4){: data-lid="7hajr" }의 $(C,f)$에서 fiber의 tangent space는 $\max(3,2k+1-g)$차원이므로, $(C,f)$를 포함하는 component의 image의 차원은 

$$b-\max(3,2k+1-g)=\min(2g+2k-5,3g-3)$$

이상이다. 

$k=\lfloor(g+3)/2\rfloor$이면 $2k\geq g+2$이고 $2g+2k-5\geq3g-3$이므로 $\dim\mathcal{G}_{g,k}=3g-3$이다. $\mathcal{M}_g$는 차원이 $3g-3$이고 irreducible이므로 ([§모듈라이 공간의 기약성, ⁋정리 12](/ko/math/moduli_of_curves/irreducibility#thm12){: data-lid="q6lm0" }) $\mathcal{G}_{g,k}=\mathcal{M}_g$이다. $V$를 smooth curve에 대응하는 부분으로 줄이면, $\Pic^k(\mathcal{C}_V/V)$에서 $h^0\geq2$인 line bundle들의 locus는 closed이고 $\Pic^k(\mathcal{C}_V/V)\rightarrow V$는 proper이므로 ([§Picard scheme과 Jacobian의 family, ⁋정리 6](/ko/math/moduli_of_curves/picard_schemes#thm6){: data-lid="9uvcu" }) 그 image는 closed이다. 이는 dense이므로 $V$ 전체이다. 즉 genus $g$의 모든 곡선 위에 $h^0\geq2$인 degree $k$의 line bundle이 존재하고, 두 section의 공통된 zero를 빼면 degree $k$ 이하의 상수가 아닌 morphism을 얻는다. 

$k\leq\lfloor(g+3)/2\rfloor$이고 $2\leq k'<k$이면 $2k'\leq g+1$이므로 $\dim\mathcal{G}_{g,k'}=2g+2k'-5$는 $\dim\mathcal{G}_{g,k}$보다 작다. 따라서 $\mathcal{G}_{g,k}$의 일반적인 곡선은 이러한 $\mathcal{G}_{g,k'}$에 속하지 않는다. 
:::

차원에 대한 주장은 표수 $0$의 algebraically closed field 위에서도 성립한다. [§모듈라이 공간의 기약성, ⁋정리 12](/ko/math/moduli_of_curves/irreducibility#thm12){: data-lid="p0ic5" }의 증명에서와 같이, 이 locus들의 차원과 irreducibility는 algebraically closed field의 extension으로 바뀌지 않기 때문이다. $k=2$이면 $\dim\mathcal{G}_{g,2}=2g-1$로 [정리 1](#thm1){: data-lid="g26s3" }과 일치한다. $g\geq2k-2$인 범위에서 $\mathcal{G}_{g,k}$의 codimension은 $g+2-2k$이고, 이 범위에서 $k$가 $1$ 커지면 차원은 $2$ 커진다. $k=\lfloor(g+3)/2\rfloor$이면 $\mathcal{G}_{g,k}$는 $\mathcal{M}_g$ 전체이다. $g$가 짝수이면 마지막 단계의 차원 $2g+2k-5$는 정확히 $3g-3$이고, 일반적인 곡선 위에서 degree가 $(g+2)/2$인 morphism은 $\PGL_2$를 제외하면 유한개이다. 

## Trigonal curve

Gonality가 $3$인 곡선을 *trigonal curve*라 부른다. [정리 5](#thm5){: data-lid="lpkhx" }에 의하여 $g\geq4$이면 이들의 locus의 차원은 $2g+1$이다. Trigonal curve는 $\mathbb{P}^1$ 위의 $\mathbb{P}^1$-bundle에 놓이고, 이로부터 이 차원을 다시 계산할 수 있다. 

$C$를 trigonal curve, $f:C\rightarrow\mathbb{P}^1$을 degree $3$의 morphism이라 하고 $C\subseteq\mathbb{P}^{g-1}$을 canonical embedding이라 하자. $f$의 fiber $D$는 $h^0(C,\mathcal{O}(D))=2$이므로 Riemann–Roch 정리에 의하여 $D$를 포함하는 $\mathbb{P}^{g-1}$의 hyperplane들은 codimension $2$의 부분공간을 이룬다. 즉 $D$의 세 점은 한 직선 위에 놓인다. 이 직선들이 휩쓰는 surface는 다음과 같이 적힌다. $a\leq b$인 정수에 대하여 $\mathcal{E}=\mathcal{O}_{\mathbb{P}^1}(a)\oplus\mathcal{O}_{\mathbb{P}^1}(b)$라 하고 

$$p:S_{a,b}=\mathbb{P}(\mathcal{E}^\vee)\rightarrow\mathbb{P}^1$$

이라 하자. $H$를 $p_\ast\mathcal{O}(H)=\mathcal{E}$인 $\mathcal{O}(1)$의 divisor class, $F$를 $p$의 fiber의 class라 하면 $H^2=a+b$, $H\cdot F=1$, $F^2=0$이다. $a\geq1$이면 $H$는 very ample이고, $S_{a,b}\subseteq\mathbb{P}^{a+b+1}$은 degree $a$와 $b$의 rational normal curve의 대응하는 점들을 잇는 직선들의 합집합이다. 이를 *rational normal scroll*이라 부른다. 

::: 명제 6 (Maroni)
$g\geq4$라 하자. 

1. $C$가 genus $g$의 trigonal curve이고 $f:C\rightarrow\mathbb{P}^1$이 degree $3$의 morphism이면 
    
    $$f_\ast\omega_C\cong\mathcal{O}(-2)\oplus\mathcal{O}(a)\oplus\mathcal{O}(b),\qquad a+b=g-2,\qquad\frac{g-4}{3}\leq a\leq b\tag{3}$$
    
    인 정수 $a,b$가 유일하게 존재한다. $C$는 $S=S_{a,b}$에 $\mathbb{P}^1$ 위의 closed subscheme으로 embed되고, $H\vert_C=K_C$이며 $C$의 class는 $3H-(g-4)F$이다. 
2. 거꾸로 $a,b$가 (3)의 조건을 만족하는 정수이면, $S_{a,b}$에서 $\lvert3H-(g-4)F\rvert$의 일반적인 원소는 genus $g$의 smooth trigonal curve이고 $p$의 restriction에 대하여 (3)을 만족한다. 
:::
::: 증명
$f$는 finite flat이고 trace에 의하여 $f_\ast\mathcal{O}_C\cong\mathcal{O}\oplus\mathcal{E}_1^\vee$이다. Duality에 의하여 $f_\ast\omega_C\cong\sHom(f_\ast\mathcal{O}_C,\omega_{\mathbb{P}^1})\cong\mathcal{O}(-2)\oplus\mathcal{E}_1(-2)$이고, $\mathcal{E}=\mathcal{E}_1(-2)$를 $\mathcal{O}(a)\oplus\mathcal{O}(b)$로 적자. $h^1(C,\omega_C)=1=h^1(\mathbb{P}^1,\mathcal{O}(-2))$이므로 $h^1(\mathbb{P}^1,\mathcal{E})=0$이고, $g=h^0(\mathbb{P}^1,\mathcal{E})=a+b+2$이다. 

$C$는 hyperelliptic이 아니므로 $\omega_C$는 very ample이고, $H^0(C,\omega_C)=H^0(\mathbb{P}^1,\mathcal{E})$이므로 $f^\ast\mathcal{E}\rightarrow\omega_C$는 전사이다. 이는 $\psi^\ast\mathcal{O}(H)\cong\omega_C$인 $\mathbb{P}^1$-morphism $\psi:C\rightarrow S$를 정의한다. $H^0(S,\mathcal{O}(H))\rightarrow H^0(C,\omega_C)$는 isomorphism이므로, $\omega_C$의 section들이 분리하는 두 점이나 tangent vector는 $\psi$에 의하여도 분리된다. 따라서 $\psi$는 closed embedding이다. $\Pic S=\mathbb{Z}H\oplus\mathbb{Z}F$에서 $C\cdot F=3$이므로 $C\sim3H+mF$이고, $2g-2=C\cdot H=3(g-2)+m$으로부터 $m=4-g$이다. 

$a=b$이면 $a=(g-2)/2>(g-4)/3$이다. $a<b$이면 $\mathcal{O}(b)\subseteq\mathcal{E}$는 $\lvert H-bF\rvert$의 유일한 원소 $B$를 정의하고, $B$는 quotient $\mathcal{E}\rightarrow\mathcal{O}(a)$에 대응하는 $p$의 section이다. $C$는 irreducible이고 $B$와 다르므로 

$$0\leq C\cdot B=\bigl(3H-(g-4)F\bigr)\cdot(H-bF)=3(g-2)-3b-(g-4)=3a-(g-4)$$

이다. 

둘째 결과를 보이자. $c=3a-(g-4)\geq0$이라 하고 $H_0=H-aF$라 하면 $3H-(g-4)F=3H_0+cF$이다. $\mathcal{E}(-a)=\mathcal{O}\oplus\mathcal{O}(b-a)$는 globally generated이므로 $H_0$은 basepoint-free이다. $c>0$이면 $H_0+F$는 very ample이고 $3H_0+cF$는 이것과 basepoint-free인 $2H_0+(c-1)F$의 합이므로 very ample이다. [\[대수다양체\] §선형계, ⁋명제 11](/ko/math/algebraic_varieties/linear_systems#prop11){: data-lid="ulph3" }에 의하여 일반적인 원소는 smooth이고 irreducible이다. $c=0$이면 $g=3a+4$이고 $b-a=a+2>0$이므로, $\lvert3H_0\rvert$는 $B$를 한 점으로 contract하고 $S\setminus B$를 embed하는 morphism을 정의한다. 그 image는 이 점을 제외하고 smooth인 surface이고, 일반적인 hyperplane section은 이 점을 지나지 않으므로 다시 smooth이고 irreducible이다. 

$C$를 이러한 원소라 하자. $K_S=-2H+(g-4)F$이므로 adjunction formula에 의하여 $\omega_C\cong\mathcal{O}(K_S+C)\vert_C=\mathcal{O}(H)\vert_C$이고, $\deg\omega_C=3(g-2)-(g-4)=2g-2$이다. Exact sequence $0\rightarrow\mathcal{O}(K_S)\rightarrow\mathcal{O}(H)\rightarrow\omega_C\rightarrow0$의 $p$에 의한 pushforward는 

$$0\rightarrow\mathcal{E}\rightarrow f_\ast\omega_C\rightarrow R^1p_\ast\mathcal{O}(K_S)=\mathcal{O}(-2)\rightarrow0$$

이고, $\Ext^1(\mathcal{O}(-2),\mathcal{E})=H^1(\mathbb{P}^1,\mathcal{E}(2))=0$이므로 이는 split한다. $a\geq1$이면 $H$는 very ample이다. $a=0$이면 $g=4$이고 $c=0$이므로 $C$는 $B$와 만나지 않고, $H=H_0$은 $S\setminus B$를 embed한다. 두 경우 모두 $\omega_C$는 very ample이므로 $C$는 hyperelliptic이 아니고, $p\vert_C$의 degree는 $3$이므로 $C$는 trigonal이다. 
:::

(3)의 $a$를 $f$의 *Maroni invariant*라 부른다. $n=b-a$는 $S_{a,b}$를 Hirzebruch surface $\mathbb{F}_n$으로 보았을 때의 $n$이고, $n\equiv g\pmod2$이다. 

::: 따름정리 7
$g\geq5$라 하자. Genus $g$의 trigonal curve $C$에서 $\mathbb{P}^1$로의 degree $3$의 morphism은 $\PGL_2$의 원소를 합성하는 것을 제외하고 유일하다. (3)을 만족하는 $a,b$에 대하여 $n=b-a$라 하면, $f_\ast\omega_C\cong\mathcal{O}(-2)\oplus\mathcal{O}(a)\oplus\mathcal{O}(b)$인 trigonal curve들의 locus는 irreducible이고 rational variety로부터의 dominant morphism을 가지며, 그 차원은 

$$2g+1\quad(n=0),\qquad2g+2-n\quad(n\geq1)$$

이다. 
:::
::: 증명
$f_1,f_2:C\rightarrow\mathbb{P}^1$이 degree $3$이고 $\PGL_2$의 원소만큼 다르지 않다 하자. $(f_1,f_2):C\rightarrow\mathbb{P}^1\times\mathbb{P}^1$에서 $C$의 image로의 degree는 $3$을 나누고, 이것이 $3$이면 image는 두 projection에 대하여 모두 degree $1$이므로 $f_1$과 $f_2$는 $\PGL_2$의 원소만큼 다르다. 따라서 $C$는 bidegree $(3,3)$인 곡선으로 birational하게 가고, 그 arithmetic genus는 $4$이므로 $g\leq4$이다. 

그러므로 $a,b$와 $S=S_{a,b}$, 그리고 embedding $C\subseteq S$는 $C$에 의하여 $\Aut(S)$의 원소를 제외하고 결정된다. $L=3H-(g-4)F$라 하면 

$$p_\ast\mathcal{O}(L)=\Sym^3\mathcal{E}\otimes\mathcal{O}(4-g)=\bigoplus_{i=0}^3\mathcal{O}\bigl((3-i)a+ib-(g-4)\bigr)$$

이고 각각의 degree는 $3a-(g-4)\geq0$ 이상이므로 

$$h^0(S,\mathcal{O}(L))=6(a+b)-4(g-4)+4=2g+8$$

이다. 따라서 $\lvert L\rvert$은 $2g+7$차원이고, smooth curve들은 그 open subset $U_{a,b}$를 이룬다. $U_{a,b}\rightarrow M_g$의 fiber는 $L$의 class를 보존하는 $S$의 automorphism들의 group의 orbit이고, 이 group은 $\Aut(S)$의 finite index subgroup이므로 $\Aut(S)$와 차원이 같다. $C\in U_{a,b}$를 보존하는 $S$의 automorphism은 $C$의 automorphism을 정의하고, $C$의 모든 점을 고정하는 것은 $C$가 span하는 $\mathbb{P}^{g-1}$에서 identity이므로 stabilizer는 유한하다. $\dim\Aut(\mathbb{F}_0)=6$이고 $n\geq1$이면 $\dim\Aut(\mathbb{F}_n)=n+5$이므로 원하는 차원을 얻는다. 
:::

$n=0$이거나 $n=1$일 때 차원은 최댓값 $2g+1$이고, 이는 [정리 5](#thm5){: data-lid="4bpbf" }에서 $k=3$으로 얻은 값과 일치한다. 일반적인 trigonal curve의 $n$은 $g$가 짝수이면 $0$, 홀수이면 $1$이고, $n\geq2$인 곡선들은 trigonal locus에서 codimension $n-1$의 locus를 이룬다. 특히 trigonal locus는 unirational이다. 

::: 예시 8
$g=4$이면 $(a,b)$는 $(1,1)$이거나 $(0,2)$이고 $C$는 $\lvert3H\rvert$의 원소이다. $S_{1,1}$은 $\mathbb{P}^3$의 smooth quadric이고, $S_{0,2}$의 $\mathbb{P}^3$으로의 image는 quadric cone이다. 즉 $C$는 quadric과 cubic의 complete intersection이다. $S_{1,1}\cong\mathbb{P}^1\times\mathbb{P}^1$에서 $C$는 bidegree $(3,3)$이고 두 projection은 서로 다른 degree $3$의 morphism을 정의하므로, [따름정리 7](#cor7){: data-lid="xp9rd" }의 유일성은 $g=4$에서 성립하지 않는다. $S_{0,2}$인 경우에는 그러한 morphism이 하나뿐이다. 

$g=5$이면 $(a,b)=(1,2)$뿐이다. $S_{1,2}\cong\mathbb{F}_1$은 $\mathbb{P}^2$를 한 점에서 blowup한 것이고, 직선의 pullback $\ell$과 exceptional divisor $E$에 대하여 $F=\ell-E$, $B=E=H-2F$이므로 $H=2\ell-E$이고 

$$3H-F=5\ell-2E$$

이다. 따라서 genus $5$의 trigonal curve는 double point를 하나 갖는 plane quintic의 normalization이다. 이러한 quintic들은 $20-3+2=19$차원을 이루고 $19-8=11=2g+1$이다. 한편 genus $5$의 일반적인 곡선은 [정리 5](#thm5){: data-lid="8g49g" }에 의하여 gonality가 $4$이다. 
:::

## 낮은 genus에서의 unirationality

이 절에서도 $\mathbb{K}=\mathbb{C}$이다. Variety $Y$가 *unirational*이라는 것은 rational variety로부터 $Y$로의 dominant rational map이 존재하는 것이다. 가령 rational variety $T$ 위의 genus $g$의 smooth curve의 family로서 $T\rightarrow M_g$가 dominant인 것이 존재하면 $M_g$는 unirational이다. 이는 일반적인 곡선의 방정식을 자유롭게 움직이는 계수들로 적을 수 있다는 뜻이다. 

$g=2$와 $g=3$에서는 binary sextic과 plane quartic의 family가 이를 준다. ([§Genus 2 곡선의 moduli, ⁋정리 2](/ko/math/moduli_of_curves/genus_two_curves#thm2){: data-lid="mrfhj" }, [§Genus 3 곡선의 moduli, ⁋명제 3](/ko/math/moduli_of_curves/genus_three_curves#prop3){: data-lid="z774p" }) $g=4,5,6$에서는 $10-g$개의 node를 갖는 plane sextic을 쓰자. 

::: 명제 9
$g$가 $4$, $5$, $6$ 가운데 하나이고 $\delta=10-g$라 하자. $\mathbb{P}^2$의 일반적인 $\delta$개의 점 $p_1,\ldots,p_\delta$에서 $\mathbb{P}^2$를 blowup한 surface를 $S$, exceptional divisor를 $E_1,\ldots,E_\delta$, 직선의 pullback을 $\ell$이라 하자. 

1. $\lvert6\ell-2\sum_iE_i\rvert$의 일반적인 원소 $C$는 genus $g$의 smooth curve이고, 그 $\mathbb{P}^2$로의 image는 $p_1,\ldots,p_\delta$에서 node를 갖고 다른 singular point를 갖지 않는 sextic이다. 
2. $\varphi:C\rightarrow\mathbb{P}^2$를 이 morphism이라 하면 $H^1(C,\varphi^\ast\mathcal{T}_{\mathbb{P}^2})=0$이다. 
:::
::: 증명
$D=6\ell-2\sum_iE_i$라 하고, $E_{ijkl}=E_i+E_j+E_k+E_l$로 적자. 일반적인 네 점을 지나는 conic들은 정확히 이 네 점에서 transversal하게 만나는 pencil을 이루므로 $\lvert2\ell-E_{ijkl}\rvert$은 basepoint-free이다. $\lvert\ell-E_i\rvert$도 basepoint-free이다. 따라서 

$$\begin{aligned}
\delta=4:\quad&D=2(2\ell-E_{1234})+2\ell,\\
\delta=5:\quad&D=(2\ell-E_{1234})+(2\ell-E_{1235})+(\ell-E_4)+(\ell-E_5),\\
\delta=6:\quad&D=(2\ell-E_{1234})+(2\ell-E_{1256})+(2\ell-E_{3456})
\end{aligned}$$

에 의하여 $\lvert D\rvert$는 세 경우 모두 basepoint-free이다. 표수가 $0$이므로 그 일반적인 원소 $C$는 smooth이고, 같은 이유로 $C$와 $E_i$는 $D\cdot E_i=2$개의 서로 다른 점에서 만난다. $S\setminus\bigcup E_i\cong\mathbb{P}^2\setminus\{p_1,\ldots,p_\delta\}$이므로 $C$의 image의 singular point는 $p_i$들뿐이고, $C$와 $E_i$가 만나는 두 점은 $p_i$에서의 서로 다른 두 tangent direction이므로 $p_i$는 node이다. 

$K_S=-3\ell+\sum_iE_i$이므로 $K_S+D=3\ell-\sum_iE_i$이고, 일반적인 $\delta\leq6$개의 점은 cubic들에 독립인 조건을 주므로 $h^0(S,\mathcal{O}(K_S+D))=10-\delta=g$이다. $H^1(S,\mathcal{O}(3\ell))=0$이고 $H^0(S,\mathcal{O}(3\ell))\rightarrow\bigoplus_iH^0(E_i,\mathcal{O}_{E_i})$가 전사이므로 $H^1(S,\mathcal{O}(K_S+D))=0$이다. Serre duality에 의하여 $H^1(S,\mathcal{O}(-D))=0$이고, 따라서 $H^0(C,\mathcal{O}_C)=\mathbb{C}$이며 $C$는 connected이다. $H^0(S,\omega_S)=H^1(S,\omega_S)=0$이므로 adjunction formula에 의하여 

$$H^0(S,\mathcal{O}(3\ell-\sum_iE_i))\cong H^0(C,\omega_C)\tag{4}$$

이고 $C$의 genus는 $g$이다. 

$\mathcal{L}=\varphi^\ast\mathcal{O}(1)=\mathcal{O}(\ell)\vert_C$라 하자. 같은 방법으로, exact sequence

$$0\rightarrow\mathcal{O}(K_S-\ell)\rightarrow\mathcal{O}(2\ell-\sum_iE_i)\rightarrow\omega_C\otimes\mathcal{L}^\vee\rightarrow0$$

과 $H^0(S,\mathcal{O}(K_S-\ell))=0$, $H^1(S,\mathcal{O}(K_S-\ell))\cong H^1(S,\mathcal{O}(\ell))^\ast=0$에 의하여 $H^0(C,\omega_C\otimes\mathcal{L}^\vee)$는 $p_1,\ldots,p_\delta$를 지나는 conic의 방정식들의 공간이고, 그 차원은 $6-\delta=g-4$이다. Riemann–Roch 정리에 의하여 $h^0(C,\mathcal{L})=(6+1-g)+(g-4)=3$이므로 $H^0(C,\mathcal{L})$은 linear form들의 공간이다. 

Euler sequence $0\rightarrow\mathcal{O}_C\rightarrow H^0(C,\mathcal{L})^\ast\otimes\mathcal{L}\rightarrow\varphi^\ast\mathcal{T}_{\mathbb{P}^2}\rightarrow0$에 Serre duality를 적용하면 $H^1(C,\varphi^\ast\mathcal{T}_{\mathbb{P}^2})$의 dual은 곱이 정의하는 linear map

$$H^0(C,\mathcal{L})\otimes H^0(C,\omega_C\otimes\mathcal{L}^\vee)\rightarrow H^0(C,\omega_C)$$

의 kernel이다. (4)에 의하여 이는 linear form과 $p_i$들을 지나는 conic의 곱을 cubic으로 보는 map이다. $g=4$이면 둘째 factor가 $0$이고, $g=5$이면 $1$차원이므로 단사이다. $g=6$이면 둘째 factor는 네 점을 지나는 conic의 pencil이고 그 basis $q_1,q_2$는 공통인수를 갖지 않는다. $l_1q_1+l_2q_2=0$이면 $q_1$이 $l_2$를 나누어야 하므로 $l_1=l_2=0$이다. 따라서 세 경우 모두 kernel은 $0$이다. 
:::

[명제 9](#prop9){: data-lid="g2kpy" }의 둘째 결과는 $C$를 어떻게 변형하더라도 $\varphi$가 따라 변형된다는 것을 뜻한다. 이로부터 일반적인 곡선이 이러한 sextic으로 나타난다. 

::: 정리 10
$2\leq g\leq6$이면 $M_g$는 unirational이다. 
:::
::: 증명
$g=4,5,6$인 경우를 보이면 된다. $\delta=10-g$개의 점의 순서쌍 $(p_1,\ldots,p_\delta)$ 가운데 [명제 9](#prop9){: data-lid="9crdj" }의 증명에서 필요한 조건들을 만족하는 것들의 open subset $Q\subseteq(\mathbb{P}^2)^\delta$를 택하자. $Q$를 줄이면 $\lvert6\ell-2\sum_iE_i\rvert$들은 $Q$ 위의 projective bundle을 이루고, [명제 9](#prop9){: data-lid="zmfcx" }의 조건을 만족하는 $C$들은 그 open subset $R$을 이룬다. $R$은 rational variety이고 그 위에는 genus $g$의 smooth curve의 family가 있다. 

$R\rightarrow\mathcal{M}_g$가 dominant임을 보이자. $V\rightarrow\mathcal{M}_g$를 étale atlas라 하고, $\mathcal{C}_V$의 fiber에서 $\mathbb{P}^2$로의 degree $6$의 morphism들을 parametrize하는 $V$-scheme을 $\mathcal{F}$라 하자. $R$의 한 점에 대응하는 $(C,\varphi)\in\mathcal{F}$를 택하자. $A'\rightarrow A$가 kernel이 $J$인 small extension일 때, $A$ 위의 morphism을 $A'$ 위의 주어진 곡선으로 확장하는 데 대한 obstruction은 $H^1(C,\varphi^\ast\mathcal{T}_{\mathbb{P}^2})\otimes J=0$에 놓이므로, $\mathcal{F}\rightarrow V$는 $(C,\varphi)$에서 smooth이고 따라서 open이다. 또 $(C,\varphi)$의 근방의 $(C',\varphi')$에서 image의 singular point는 역시 $\delta$개의 node뿐이고 이들은 $Q$의 점을 정의한다. 실제로 $\varphi$는 unramified이므로 $C\times C$에서 같은 image를 갖는 두 점의 순서쌍들의 locus는 diagonal과 diagonal에서 떨어진 proper scheme $Y$의 disjoint union이고, $\varphi$의 image의 두 branch가 각 node에서 transversal하므로 $Y$는 $2\delta$개의 reduced point이다. $\mathcal{F}$ 위의 family에서 $Y$에 해당하는 scheme은 $\mathcal{F}$ 위에서 relative dimension $2$인 smooth scheme $\mathcal{C}_\mathcal{F}\times_\mathcal{F}\mathcal{C}_\mathcal{F}$에서 local하게 두 방정식으로 정의되고 proper이므로, $(C,\varphi)$의 근방에서 $\mathcal{F}$ 위에서 finite étale이고 따라서 $\varphi'$에 대해서도 $2\delta$개의 reduced point로 이루어진다. 이러한 $(C',\varphi')$에 대하여 $C'$은 node에서 $\mathbb{P}^2$를 blowup한 surface의 $\lvert6\ell-2\sum_iE_i\rvert$의 smooth한 원소이므로 $R$의 점에 대응한다. 그러므로 $R$의 $\mathcal{M}_g$에서의 image는 비어 있지 않은 open subset을 포함하고, $\mathcal{M}_g$는 irreducible이므로 ([§모듈라이 공간의 기약성, ⁋정리 15](/ko/math/moduli_of_curves/irreducibility#thm15){: data-lid="wrbwy" }) dense이다. 
:::

차원을 비교하면 이 parametrization의 fiber를 알 수 있다. $R$의 차원은 $2\delta+(27-3\delta)=g+17$이고, $\PGL_3$을 빼면 $g+9$이다. 여기에서 $3g-3$을 뺀 $12-2g$는 일반적인 곡선 위의 $h^0\geq3$인 degree $6$의 line bundle들의 차원이다. $g=6$이면 이 값이 $0$이고, 일반적인 네 점은 $\PGL_3$에 의하여 고정된 네 점으로 옮길 수 있으므로 $15$차원 projective space $\lvert6\ell-2E_{1234}\rvert$에서 $15$차원의 $M_6$으로의 dominant이고 generically finite인 rational map을 얻는다. 

$M_g$에 대하여는 더 많은 것이 알려져 있다. $2\leq g\leq6$에서 $M_g$는 실제로 rational이다. $g=2$는 Igusa, $g=3,5$는 Katsylo, $g=4,6$은 Shepherd-Barron의 결과이다. Node를 갖는 plane curve를 쓰는 위의 방법은 Severi의 것이고, 더 높은 차수의 곡선을 써서 $g\leq10$까지 unirationality를 준다. 이후 $g=12$는 Sernesi가, $g=11,13$은 Chang과 Ran이, $g=14$는 Verra가 unirational임을 보였고, Bruno와 Verra는 $\overline{M}_{15}$가 rationally connected임을 보였다. 반면 Harris, Mumford, Eisenbud는 $g\geq24$이면 $\overline{M}_g$가 general type임을 증명하였고, Farkas, Jensen, Payne은 이를 $g=22,23$으로 확장하였다. General type인 variety는 양의 차원에서 unirational일 수 없으므로, genus가 큰 일반적인 곡선은 자유롭게 움직이는 계수를 갖는 방정식으로 적을 수 없다. 그 사이의 genus 가운데 $g=16$에서는 Farkas와 Verra가 2026년의 preprint에서 $\overline{M}_{16}$의 일반적인 점을 지나는 rational curve가 존재함을, 즉 $\overline{M}_{16}$이 uniruled임을 보였다. $17\leq g\leq21$에서 $\overline{M}_g$의 Kodaira dimension은 알려져 있지 않다. 

---

**참고문헌**

**[ACGH]** E. Arbarello, M. Cornalba, P. A. Griffiths, J. Harris, *Geometry of algebraic curves, Volume I*, Springer, 1985.  
**[AC]** E. Arbarello, M. Cornalba, *Footnotes to a paper of Beniamino Segre*, Mathematische Annalen, 1981.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.  
**[Mar]** A. Maroni, *Le serie lineari speciali sulle curve trigonali*, Annali di Matematica Pura ed Applicata, 1946.  
**[Ver]** A. Verra, *Rational parametrizations of moduli spaces of curves*, in *Handbook of moduli, Vol. III*, International Press, 2013.  
**[FJP]** G. Farkas, D. Jensen, S. Payne, *The Kodaira dimension of $\overline{\mathcal{M}}_{22}$ and $\overline{\mathcal{M}}_{23}$*, Cambridge Journal of Mathematics, 2025.  
**[FV]** G. Farkas, A. Verra, *The moduli space of curves of genus 16 is uniruled*, arXiv:2610.12364, 2026.
