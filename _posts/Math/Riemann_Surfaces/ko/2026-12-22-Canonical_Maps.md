---
title: "Canonical map"
description: "Holomorphic 1-form들이 정의하는 canonical map을 hyperelliptic인 경우와 그렇지 않은 경우로 나누어 살펴본다. Geometric Riemann–Roch와 Clifford 정리를 증명하고, Weierstrass point의 개수를 세어 automorphism group의 유한성을 얻으며, genus가 4 이하인 algebraic curve를 분류한다."
excerpt: "Hyperelliptic curve와 canonical map, Clifford 정리, Weierstrass point, 낮은 genus의 분류"

categories: [Math / Riemann Surfaces]
permalink: /ko/math/riemann_surfaces/canonical_maps
sidebar: 
    nav: "riemann_surfaces-ko"

date: 2026-12-22
weight: 11

published: false

---

[§Linear system과 사영공간으로의 사상](/ko/math/riemann_surfaces/linear_systems){: data-lid="mw2iq" }에서는 basepoint-free인 divisor $D$마다 projective space로의 holomorphic map $\varphi_D$를 얻었다. 이 map은 $D$의 선택에 의존하지만, canonical divisor $K$의 linear equivalence class는 $X$만으로 결정되므로 $\varphi_K$는 $X$에 내재된 map이다. 이 글에서는 $\varphi_K$를 살펴보고, 이를 이용하여 genus가 작은 경우를 분류한다.

[명제 1](#prop1){: data-lid="0ms78" }을 제외하면 이 글 전체에서 $X$는 genus가 $g$인 algebraic curve이다. [§Algebraic curve와 Laurent tail, ⁋정리 3](/ko/math/riemann_surfaces/algebraic_curves#thm3){: data-lid="aii8r" }을 받아들이면 이는 임의의 compact Riemann surface이다.

## 사영직선의 degree $2$ branched cover

Genus가 $2$ 이상인 $X$가 *hyperelliptic*이라는 것은 degree가 $2$인 holomorphic map $X\rightarrow\mathbb{P}^1$이 존재하는 것이다. ([\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋예시 6](/ko/math/algebraic_varieties/riemann_roch_theorem#ex6){: data-lid="86zb6" } 이후의 정의) $\y^2=h(\x)$가 정의하는 compact Riemann surface가 그 예시인데, 사실 다른 예시는 존재하지 않는다.

::: 명제 1
Genus가 $g\geq 1$인 compact Riemann surface $X$와 degree $2$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$이 주어졌다 하자. 그럼 $F$는 정확히 $2g+2$개의 branch point를 갖는다. 또, multiple root를 갖지 않는 degree $2g+1$ 혹은 $2g+2$의 polynomial $h(\x)$가 존재하여, $\y^2=h(\x)$가 정의하는 compact Riemann surface $Y$와 $\pi:Y\rightarrow\mathbb{P}^1$에 대하여 $\pi\circ\Phi=F$를 만족하는 biholomorphism $\Phi:X\rightarrow Y$가 존재한다.
:::
::: 증명
$\deg F=2$이므로 branch point 위에는 중복도가 $2$인 점 하나만이 존재한다. 따라서 [§정칙사상과 Riemann–Hurwitz 공식, ⁋정리 11](/ko/math/riemann_surfaces/holomorphic_maps#thm11){: data-lid="a9o6h" }에 의하여 branch point들의 집합을 $B$라 하면 $2g-2=-4+\lvert B\rvert$이고 $\lvert B\rvert=2g+2$이다. 이제 $h(\x)=\prod_{b\in B\setminus\{\infty\}}(\x-b)$라 하자. $h$의 degree는 $\infty\in B$일 때 $2g+1$, 그렇지 않을 때 $2g+2$이고, [§정칙사상과 Riemann–Hurwitz 공식, ⁋예시 13](/ko/math/riemann_surfaces/holomorphic_maps#ex13){: data-lid="240cj" }에 의하여 $\pi:Y\rightarrow\mathbb{P}^1$은 branch point들의 집합이 $B$인 degree $2$의 holomorphic map이다.

점 $q_0\in\mathbb{P}^1\setminus B$를 고정하고 두 monodromy representation $\rho_F,\rho_\pi:\pi_1(\mathbb{P}^1\setminus B,q_0)\rightarrow S_2$를 비교하자. [§Monodromy와 분기 덮개, ⁋명제 6](/ko/math/riemann_surfaces/monodromy#prop6){: data-lid="kkvbq" }에 의하여 두 homomorphism은 모두 각각의 $b\in B$를 도는 loop를 $S_2$의 transposition으로 보낸다. [§Monodromy와 분기 덮개, ⁋명제 7](/ko/math/riemann_surfaces/monodromy#prop7){: data-lid="zz6gf" }에 의하여 이러한 loop들이 $\pi_1(\mathbb{P}^1\setminus B,q_0)$을 생성하므로 $\rho_F=\rho_\pi$이고, [§Monodromy와 분기 덮개, ⁋정리 5](/ko/math/riemann_surfaces/monodromy#thm5){: data-lid="h9jiw" }에 의하여 $F$와 $\pi$는 isomorphic하다.
:::

특히 $X$에는 $\pi$의 hyperelliptic involution에 대응하는 biholomorphism $\sigma:X\rightarrow X$가 존재하고, $F$의 fiber는 $\sigma$에 의해 서로 옮겨지는 점들로 이루어진다.

## Canonical map

$g\geq 2$라 하자. $\ell(K)=g\geq 2$이고, 만일 $\lvert K\rvert$가 basepoint-free라면 $\Omega^1(X)$의 basis $\omega_1,\ldots,\omega_g$에 대하여

$$\varphi_K=[\omega_1:\cdots:\omega_g]:X\rightarrow\mathbb{P}^{g-1}$$

이 정의된다. 여기서 우변은 $0$이 아닌 meromorphic 1-form $\omega_0$에 대하여 $\omega_i=f_i\omega_0$으로 적었을 때의 $[f_1:\cdots:f_g]$이고, 이는 $\omega_0$의 선택에 의존하지 않는다. Local coordinate $z$에 대하여 $\omega_i=f_i(z)\dd{z}$로 적으면 $\varphi_K$는 $[f_1(z):\cdots:f_g(z)]$이다. 이를 $X$의 *canonical map*이라 부른다. 다음 정리는 이 map이 항상 존재하며, 이것이 embedding이 아닌 것은 hyperelliptic인 경우뿐이라는 것을 보여준다.

::: 정리 2
$g\geq 2$라 하자.

1. $\lvert K\rvert$는 basepoint-free이다.
2. $\varphi_K$가 embedding인 것과 $X$가 hyperelliptic이 아닌 것이 동치이다.
3. $X$가 hyperelliptic이고 $F:X\rightarrow\mathbb{P}^1$이 degree $2$의 holomorphic map이라 하자. 이에 해당하는 유리형함수를 $x$라 하면, $\Omega^1(X)$의 적당한 basis에 대하여 $\varphi_K=[1:x:\cdots:x^{g-1}]$이다. 또, 이러한 $F$는 $\mathbb{P}^1$의 biholomorphism을 합성하는 것을 제외하고 유일하고 $K\sim(g-1)F^\ast(\infty)$이다.
:::
::: 증명
1. $X\not\cong\mathbb{P}^1$이므로 임의의 $p\in X$에 대하여 $\ell(p)=1$이다. 따라서 [§Riemann–Roch 정리, ⁋정리 6](/ko/math/riemann_surfaces/riemann_roch_theorem#thm6){: data-lid="l5jcw" }에 의하여 $\ell(K-p)=\ell(p)-(2-g)=g-1=\ell(K)-1$이고, [§Linear system과 사영공간으로의 사상, ⁋명제 7](/ko/math/riemann_surfaces/linear_systems#prop7){: data-lid="1i5xr" }을 적용하면 된다.

2. 임의의 $p,q\in X$에 대하여 $\ell(K-p-q)=\ell(p+q)-(3-g)=g-3+\ell(p+q)$이다. 따라서 [§Linear system과 사영공간으로의 사상, ⁋정리 12](/ko/math/riemann_surfaces/linear_systems#thm12){: data-lid="ud8ol" }에 의하여 $\varphi_K$가 embedding인 것은 모든 $p,q$에 대하여 $\ell(p+q)=1$인 것과 동치이다. 만일 $\ell(p+q)\geq 2$라면 상수가 아닌 $f\in L(p+q)$가 존재하고, $F_f$의 degree는 $1$ 또는 $2$인데 $X\not\cong\mathbb{P}^1$이므로 $2$이다. 거꾸로 degree $2$의 holomorphic map $F_f$가 존재한다면 $F_f^\ast(\infty)=p+q$로 적었을 때 $1,f\in L(p+q)$이므로 $\ell(p+q)\geq 2$이다.

3. [명제 1](#prop1){: data-lid="01e8m" }에 의하여 $X$는 $\y^2=h(\x)$가 정의하는 compact Riemann surface이고 $F$는 $x$에 대응하는 map이라 가정할 수 있다. [§미분형식과 유수정리, ⁋따름정리 13](/ko/math/riemann_surfaces/differential_forms#cor13){: data-lid="d59cf" }에 의하여 $x^i\dd{x}/y$ ($0\leq i\leq g-1$)들이 $\Omega^1(X)$의 basis이므로 첫째 주장이 성립하고, $K\sim(g-1)F^\ast(\infty)$는 [§리만 곡면의 divisor, ⁋예시 12](/ko/math/riemann_surfaces/divisors#ex12){: data-lid="lkzw8" }에서 살펴보았다.

    $v:\mathbb{P}^1\rightarrow\mathbb{P}^{g-1}$을 $v(t)=[1:t:\cdots:t^{g-1}]$로 정의하면 $\varphi_K=v\circ F$이다. $g\geq 2$이므로 $v$는 단사이고, 따라서 $F(p)=F(q)$인 것은 $\varphi_K(p)=\varphi_K(q)$인 것과 동치이다. 이 조건은 $F$와 무관하므로, 또 다른 degree $2$의 holomorphic map $F':X\rightarrow\mathbb{P}^1$의 fiber는 $F$의 fiber와 같고 $F'=\tau\circ F$를 만족하는 전단사함수 $\tau:\mathbb{P}^1\rightarrow\mathbb{P}^1$이 존재한다. $F$는 전사인 open map이므로 $\tau$는 연속이고, $F$의 branch point가 아닌 점의 근방에서는 $F$의 local inverse를 사용하여 $\tau$를 holomorphic map의 합성으로 적을 수 있다. 따라서 [\[복소해석학\] §고립특이점과 Laurent 급수, ⁋정리 5](/ko/math/complex_analysis/isolated_singularities#thm5){: data-lid="9k8gy" }에 의하여 $\tau$는 $\mathbb{P}^1$ 전체에서 holomorphic이고, 전단사이므로 biholomorphism이다.
:::

$X$가 hyperelliptic이 아닐 때 $\varphi_K(X)\subseteq\mathbb{P}^{g-1}$을 *canonical curve*라 부르고, 그 hyperplane divisor의 degree는 $2g-2$이다. $X$의 임의의 biholomorphism은 $\Omega^1(X)$에 선형으로 act하므로, canonical curve의 biholomorphism은 모두 $\mathbb{P}^{g-1}$의 projective linear transformation에서 온다. Hyperelliptic인 경우 $\varphi_K$ 자체는 embedding이 아니지만 $F$의 유일성으로부터 다음의 분류를 얻는다.

::: 따름정리 3
$g\geq 2$에 대하여, hyperelliptic인 genus $g$의 algebraic curve를 $F:X\rightarrow\mathbb{P}^1$의 branch point들의 집합으로 보내는 것은 다음 두 집합 사이의 일대일 대응을 정의한다.

1. Hyperelliptic인 genus $g$의 algebraic curve들의 biholomorphism class들
2. 원소가 $2g+2$개인 $\mathbb{P}^1$의 subset들을 $\Aut(\mathbb{P}^1)$의 action으로 나눈 것
:::
::: 증명
$X\cong X'$이라면 [정리 2](#thm2){: data-lid="2kuht" }의 유일성에 의하여 두 branch point의 집합은 $\mathbb{P}^1$의 biholomorphism으로 옮겨지므로 이 대응은 잘 정의된다. 거꾸로 두 집합이 $\tau\in\Aut(\mathbb{P}^1)$로 옮겨진다면 $F$를 $\tau\circ F$로 바꾸어 두 집합이 같다고 할 수 있고, [명제 1](#prop1){: data-lid="pi0td" }의 증명에서 $Y$는 $B$만으로 결정되므로 $X\cong X'$이다. 전사인 것은 $\y^2=\prod_{b\in B\setminus\{\infty\}}(\x-b)$를 생각하면 된다.
:::

$\mathbb{P}^1$의 biholomorphism으로 세 점을 $0,1,\infty$로 옮길 수 있으므로, genus $g$의 hyperelliptic curve는 $2g-1$개의 complex parameter로 기술된다.

## Geometric Riemann–Roch와 Clifford 정리

Riemann–Roch 정리의 $\ell(K-D)$는 canonical map을 사용하면 기하적으로 해석된다. $g\geq 2$라 하고, $X$ 위의 effective divisor $D$에 대하여 $\varphi_K^\ast H\geq D$를 만족하는 hyperplane $H\subseteq\mathbb{P}^{g-1}$들의 교집합을 $\langle D\rangle$로 적자. 이러한 $H$가 존재하지 않는다면 $\langle D\rangle=\mathbb{P}^{g-1}$이다. $D=p_1+\cdots+p_n$이고 $p_i$들이 서로 다르다면 $\langle D\rangle$는 $\varphi_K(p_1),\ldots,\varphi_K(p_n)$을 포함하는 가장 작은 linear subspace이고, 같은 점이 여러 번 나타난다면 $H$가 그 점에서 해당하는 order만큼 $\varphi_K$와 접할 것을 요구하는 것이다.

::: 명제 4 (Geometric Riemann–Roch)
$g\geq 2$라 하자. $X$ 위의 effective divisor $D$에 대하여

$$\dim\lvert D\rvert=\deg D-1-\dim\langle D\rangle$$

이다. 여기서 $\dim\emptyset=-1$로 둔다.
:::
::: 증명
$\varphi_K$의 hyperplane divisor들은 $\lvert K\rvert$의 원소들이고, $\varphi_K^\ast H\geq D$인 $H$들은 $L(K-D)$의 $0$이 아닌 원소들을 상수배로 나눈 것과 대응된다. 즉 $\langle D\rangle$는 $\mathbb{C}^g$에서 일차독립인 $\ell(K-D)$개의 일차식이 정의하는 linear subspace이므로 $\dim\langle D\rangle=g-1-\ell(K-D)$이다. 이를 Riemann–Roch 정리에 대입하면

$$\dim\lvert D\rvert=\ell(D)-1=\deg D-g+\ell(K-D)=\deg D-1-\dim\langle D\rangle$$

이다.
:::

$n\leq g$개의 점은 일반적으로 $n-1$차원의 linear subspace를 결정하므로, $\dim\lvert D\rvert$는 $D$의 점들의 image가 만족하는 일차관계식의 개수를 센다. 가령 $X$가 hyperelliptic이 아닐 때 degree $3$의 effective divisor $D$가 $\ell(D)\geq 2$를 만족하는 것은, 중복을 고려한 $D$의 세 점의 image가 $\mathbb{P}^{g-1}$의 한 직선 위에 놓이는 것과 같다. 다음 그림은 $g=3$이고 $D=p_1+p_2+p_3$인 경우이다.

{% diagram Math/Riemann_Surfaces/Canonical_Maps-1.svg width="34.97em" alt="genus 3인 canonical curve 위의 세 점: 한 직선 위에 있지 않으면 이들을 포함하는 linear subspace는 평면 전체이고, 한 직선 위에 있으면 그 직선이다" %}

이제 $\ell(D)$의 상한을 살펴보자. $\deg D>2g-2$라면 $\ell(D)$는 $\deg D$로 결정되므로, $\ell(D)$와 $\ell(K-D)$가 모두 $0$이 아닌 경우만이 문제가 된다. 우선 다음의 보조정리가 필요하다.

::: 보조정리 5
$X$ 위의 divisor $D,E$가 $\ell(D)\geq 1$, $\ell(E)\geq 1$을 만족한다면 $\ell(D)+\ell(E)\leq\ell(D+E)+1$이다.
:::
::: 증명
$a=\ell(D)-1$, $b=\ell(E)-1$이라 하고, 결론을 부정하여 $\ell(D+E)\leq a+b$라 하자. $L(A)\neq 0$인 divisor $A$에 대하여 $\lvert A\rvert$의 원소 하나에 속하지 않는 점 $p$를 택하면 $\ell(A-p)=\ell(A)-1$이다. 이를 $A=D+E$에서 시작하여 반복하면, $\ell(D+E-p_1-\cdots-p_{a+b})=0$을 만족하는 점 $p_1,\ldots,p_{a+b}$를 찾을 수 있다. 한편 점을 하나 뺄 때 $\ell$은 많아야 $1$ 감소하므로 $0$이 아닌 $f\in L(D-p_1-\cdots-p_a)$와 $h\in L(E-p_{a+1}-\cdots-p_{a+b})$가 존재하고, $fh$는 $L(D+E-p_1-\cdots-p_{a+b})$의 $0$이 아닌 원소이다. 이는 모순이다.
:::

::: 정리 6 (Clifford)
$g\geq 2$이고, $X$ 위의 divisor $D$가 $\ell(D)\geq 1$과 $\ell(K-D)\geq 1$을 만족한다 하자. 그럼

$$2(\ell(D)-1)\leq\deg D$$

이다. 등호가 성립하는 것은 $D\sim 0$이거나, $D\sim K$이거나, 혹은 $X$가 hyperelliptic이고 degree $2$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$과 정수 $0\leq r\leq g-1$에 대하여 $D\sim rF^\ast(\infty)$인 것과 동치이다.
:::
::: 증명
[보조정리 5](#lem5){: data-lid="hh3xn" }에 의하여 $\ell(D)+\ell(K-D)\leq\ell(K)+1=g+1$이다. 여기에 Riemann–Roch 정리의 식 $\ell(D)-\ell(K-D)=\deg D+1-g$를 더하면 $2\ell(D)\leq\deg D+2$이다. 또한 등호가 성립하는 것은

$$\ell(D)+\ell(K-D)=g+1\tag{1}$$

인 것과 동치이다. $D\sim 0$이거나 $D\sim K$라면 식 (1)은 자명하다. $X$가 hyperelliptic이고 $D\sim rF^\ast(\infty)$, $0\leq r\leq g-1$이라면, $F$에 대응하는 유리형함수 $x$에 대하여 $1,x,\ldots,x^r\in L(rF^\ast(\infty))$이므로 $\ell(D)\geq r+1$이고, 이미 보인 부등식에 의하여 등호가 성립한다.

거꾸로 $D\not\sim 0$, $D\not\sim K$이고 식 (1)이 성립한다 하자. 우선 $X$가 hyperelliptic임을 $\deg D$에 대한 귀납법으로 보인다. $\deg D=2(\ell(D)-1)$은 짝수이고, $D\not\sim 0$이므로 $\deg D\geq 2$이다. $\deg D=2$라면 $\ell(D)=2$이고, $D$와 linearly equivalent한 effective divisor를 $p+q$로 적으면 $\ell(p+q)=2$이므로 [정리 2](#thm2){: data-lid="ecmtf" }의 증명에 의하여 $X$는 hyperelliptic이다. $\deg D\geq 4$라 하면 $\ell(D)\geq 3$이다. $\ell(K-D)\geq 1$이고 $D\not\sim K$이므로 $0$이 아닌 effective divisor $E\in\lvert K-D\rvert$가 존재한다. 이를 이용하여 식 (1)을 만족하고 $0<\deg D''<\deg D$인 divisor $D''$을 만든 뒤 귀납적 가정을 적용하자. $E(p)\geq 1$인 점 $p$와 $E(q)=0$인 점 $q$를 택하자. $\ell(D-p-q)\geq 1$이므로 $D'(p)\geq 1$, $D'(q)\geq 1$인 $D'\in\lvert D\rvert$가 존재한다. 이제

$$D''=\sum_{s\in X}\min(D'(s),E(s))\cdot s,\qquad S=\sum_{s\in X}\max(D'(s),E(s))\cdot s$$

라 하면 $D''+S=D'+E\sim K$이고, 정의에 의하여 $L(D')\cap L(E)=L(D'')$, $L(D')+L(E)\subseteq L(S)$이다. 따라서

$$g+1=\ell(D')+\ell(E)\leq\ell(D'')+\ell(S)=\ell(D'')+\ell(K-D'')$$

이다. $D''$과 $S$는 모두 effective이므로 [보조정리 5](#lem5){: data-lid="1cp38" }에 의하여 우변은 $g+1$ 이하이고, 따라서 $D''$에 대하여 식 (1)이 성립한다. $D''(p)\geq 1$이므로 $\deg D''>0$이고, $D'(q)>D''(q)=0$이므로 $\deg D''<\deg D<2g-2$이다. 즉 $D''\not\sim 0$이고 $D''\not\sim K$이므로 귀납적 가정에 의하여 $X$는 hyperelliptic이다.

이제 $r=\ell(D)-1$이라 하면 $\deg D=2r$이고 $1\leq r\leq g-2$이다. $P=F^\ast(\infty)$라 하면 $\ell((g-1-r)P)=g-r$이므로, [보조정리 5](#lem5){: data-lid="mcdd3" }에 의하여 $\ell(D+(g-1-r)P)\geq(r+1)+(g-r)-1=g$이다. 이 divisor의 degree는 $2g-2$이므로 [§Riemann–Roch 정리, ⁋명제 7](/ko/math/riemann_surfaces/riemann_roch_theorem#prop7){: data-lid="kyc60" }에 의하여 이는 $K$와 linearly equivalent하다. [정리 2](#thm2){: data-lid="3lyds" }에 의하여 $K\sim(g-1)P$이므로 $D\sim rP$이다.
:::

가령 [§Linear system과 사영공간으로의 사상, ⁋예시 5](/ko/math/riemann_surfaces/linear_systems#ex5){: data-lid="28s3s" }의 점 $p$에 대하여 $2p\sim F^\ast(\infty)$이고, $0\leq r\leq g-1$일 때 $\ell(2rp)=r+1$이므로 [정리 6](#thm6){: data-lid="1v8r7" }의 등호가 성립한다.

## Weierstrass point

$p\in X$에서만 극을 갖는 유리형함수를 생각하자. $p$에서의 극의 order가 정확히 $n$이고 다른 극을 갖지 않는 유리형함수가 존재하지 않는 양의 정수 $n$을 $p$의 *gap*이라 부른다. 이는 $\ell(np)=\ell((n-1)p)$인 것과 같다.

::: 명제 7
$g\geq 1$이라 하고 $p\in X$라 하자. 양의 정수 $n$이 $p$의 gap인 것은 $\ord_p(\omega)=n-1$인 $\omega\in\Omega^1(X)$가 존재하는 것과 동치이다. 또, $p$의 gap은 정확히 $g$개이고, 이들을 $n_1<\cdots<n_g$라 하면 $n_1=1$, $n_g\leq 2g-1$이다.
:::
::: 증명
Riemann–Roch 정리를 $np$와 $(n-1)p$에 적용하고 빼면

$$\bigl(\ell(np)-\ell((n-1)p)\bigr)+\bigl(\ell(K-(n-1)p)-\ell(K-np)\bigr)=1$$

이다. 따라서 $n$이 gap인 것은 둘째 항이 $1$인 것과 같은데, $\ell(K-kp)$는 $p$에서의 order가 $k$ 이상인 holomorphic 1-form들의 공간의 차원이므로 이는 order가 정확히 $n-1$인 것이 존재한다는 뜻이다. 위의 둘째 항을 모든 $n\geq 1$에 대하여 더하면 $\ell(K)=g$이므로 gap은 $g$개이다. $0$이 아닌 holomorphic 1-form의 zero의 order는 $2g-2$ 이하이므로 $n_g\leq 2g-1$이다. 마지막으로 $X\not\cong\mathbb{P}^1$이므로 $1$은 gap이다.
:::

가령 [§Riemann–Roch 정리, ⁋예시 9](/ko/math/riemann_surfaces/riemann_roch_theorem#ex9){: data-lid="y9fbx" }의 점 $p$의 gap은 $1,2,5$이고, [§미분형식과 유수정리, ⁋예시 9](/ko/math/riemann_surfaces/differential_forms#ex9){: data-lid="ftqki" }의 점 $p$의 gap은 $1,3,\ldots,2g-1$이다. 우리는 곧 유한 개의 점을 제외하면 gap이 $1,2,\ldots,g$라는 것을 볼 것이다. 이와 다른 점에 이름을 붙이자.

::: 정의 8
$g\geq 2$라 하자. 점 $p\in X$의 gap들 $n_1<\cdots<n_g$에 대하여, 정수

$$w(p)=\sum_{i=1}^g(n_i-i)\geq 0$$

을 $p$의 *weight*라 부르고, $w(p)>0$인 점 $p$를 $X$의 *Weierstrass point*라 부른다.
:::

$w(p)>0$인 것은 $n_g>g$인 것과 같고, 이는 $1\leq n\leq g$ 중 gap이 아닌 것이 존재한다는 것, 즉 $\ell(gp)\geq 2$인 것과 같다. 또 [명제 7](#prop7){: data-lid="8xj1f" }에 의하여 이는 $\ord_p(\omega)\geq g$를 만족하는 $0$이 아닌 $\omega\in\Omega^1(X)$가 존재하는 것과도 같다. $g=2$라면 이 조건은 $2p\sim K$이고, 이 경우의 정의는 [\[대수다양체\] §곡선에서의 리만-로흐 정리, ⁋예시 6](/ko/math/algebraic_varieties/riemann_roch_theorem#ex6){: data-lid="nun9f" }의 것과 일치한다.

::: 정리 9
$g\geq 2$에 대하여 $\sum_{p\in X}w(p)=g(g^2-1)$이다. 특히 Weierstrass point는 존재하며, 그 개수는 $g(g^2-1)$ 이하이다.
:::
::: 증명
$\Omega^1(X)$의 basis $\omega_1,\ldots,\omega_g$를 고정하고, local coordinate $z$에 대하여 $\omega_i=f_i(z)\dd{z}$라 할 때 holomorphic function

$$W_z=\det\bigl(f_i^{(j-1)}(z)\bigr)_{1\leq i,j\leq g}$$

를 생각하자. $\omega=\sum_ic_i\omega_i$가 $\ord_p(\omega)\geq g$를 만족하는 것은 $1\leq j\leq g$에 대하여 $\sum_ic_if_i^{(j-1)}$이 $p$에서 $0$인 것과 같으므로, $0$이 아닌 이러한 $\omega$가 존재하는 것, 즉 $p$가 Weierstrass point인 것은 $W_z$가 $p$에서 $0$인 것과 동치이다. 우선 더 정확히 $\ord_p(W_z)=w(p)$임을 보이자. Basis를 바꾸면 $W_z$에는 $0$이 아닌 상수가 곱해지므로, [명제 7](#prop7){: data-lid="5hu1p" }에 의하여 $a_i=n_i-1$에 대하여 $\ord_p(\omega_i)=a_i$라 가정할 수 있다. $z(p)=0$이고 $f_i=z^{a_i}+\cdots$라 하면, $W_z$의 $(i,j)$ 성분은 $a_i(a_i-1)\cdots(a_i-j+2)z^{a_i-j+1}$에 order가 더 큰 항들을 더한 것이다. 따라서

$$W_z=\det\bigl(a_i(a_i-1)\cdots(a_i-j+2)\bigr)_{i,j}\cdot z^{\sum_ia_i-g(g-1)/2}+\cdots$$

이다. 우변의 행렬의 $j$번째 열은 $a_i$에 대한 degree $j-1$의 monic polynomial의 값이므로, 그 행렬식은 Vandermonde 행렬식 $\prod_{i<k}(a_k-a_i)$와 같고 이는 $0$이 아니다. 즉

$$\ord_p(W_z)=\sum_{i=1}^g(n_i-1)-\frac{g(g-1)}{2}=\sum_{i=1}^gn_i-\frac{g(g+1)}{2}=w(p)$$

이다.

이제 $z=T(w)$를 만족하는 또 다른 local coordinate $w$를 생각하자. $w$에 대하여 $\omega_i$는 $\widetilde{f}_i(w)\dd{w}$, $\widetilde{f}_i=(f_i\circ T)T'$으로 나타난다. $\widetilde{f}_i$의 $(j-1)$번째 derivative는 $(f_i^{(j-1)}\circ T)(T')^j$에, $i$에 의존하지 않는 함수들을 계수로 하는 $f_i\circ T,\ldots,f_i^{(j-2)}\circ T$의 일차결합을 더한 것이다. 따라서 행렬식을 계산하면

$$W_w=(W_z\circ T)\cdot(T')^{1+2+\cdots+g}=(W_z\circ T)\cdot(T')^{g(g+1)/2}$$

이다. $0$이 아닌 meromorphic 1-form $\omega_0$을 $\omega_0=h(z)\dd{z}$로 적으면 $h$를 $w$에 대하여 나타낸 함수는 $(h\circ T)T'$이므로, $W_z/h^{g(g+1)/2}$는 local coordinate의 선택에 의존하지 않는 $X$ 위의 유리형함수를 정의한다. 앞의 계산에 의하여 이는 $0$이 아니고, 그 order들의 합은 $0$이므로

$$\sum_{p\in X}w(p)=\frac{g(g+1)}{2}\sum_{p\in X}\ord_p(\omega_0)=\frac{g(g+1)}{2}(2g-2)=g(g^2-1)$$

이다.
:::

반대방향으로, 한 점의 weight가 클 수 없다는 것으로부터 Weierstrass point의 개수의 하한을 얻는다. 여기에서 Clifford 정리가 사용된다.

::: 정리 10
$g\geq 2$라 하자. 임의의 $p\in X$에 대하여 $w(p)\leq\frac{g(g-1)}{2}$이고, $X$가 hyperelliptic이 아니라면 이는 항상 진부등식이다. 따라서 Weierstrass point의 개수는 $2g+2$ 이상이고, 정확히 $2g+2$개인 것은 $X$가 hyperelliptic인 것과 동치이다. 이 경우 Weierstrass point들은 degree $2$의 holomorphic map $F:X\rightarrow\mathbb{P}^1$의 ramification point들이다.
:::
::: 증명
$p$의 gap은 $g$개이고 모두 $2g-1$ 이하이므로, $1,\ldots,2g$ 중 gap이 아닌 것도 $g$개이다. 이들을 $m_1<\cdots<m_g=2g$라 하자. $\ell(kp)$는 $k$ 이하의 양의 정수 중 gap이 아닌 것의 개수에 $1$을 더한 것이므로 $\ell(m_ip)=i+1$이다. $1\leq i\leq g-1$에 대하여 $m_i\geq 2i$임을 보이자. $\ell(K-m_ip)\geq 1$이라면 이는 [정리 6](#thm6){: data-lid="loj4y" }의 결과이고, $\ell(K-m_ip)=0$이라면 Riemann–Roch 정리에 의하여 $i+1=m_i+1-g$이므로 $m_i=g+i>2i$이다. 이제

$$w(p)=\left(\sum_{k=1}^{2g}k-\sum_{i=1}^gm_i\right)-\frac{g(g+1)}{2}\leq g(2g+1)-2g-g(g-1)-\frac{g(g+1)}{2}=\frac{g(g-1)}{2}$$

이다.

$X$가 hyperelliptic이 아니라 하자. 만일 $m_1=2$라면 $p$에서만 극을 갖고 그 order가 $2$인 유리형함수가 존재하고, 이는 degree $2$의 holomorphic map $X\rightarrow\mathbb{P}^1$을 정의하므로 모순이다. 즉 $m_1>2$이고, $g\geq 2$이므로 $m_1\geq 2$는 위에서 사용한 부등식 중 하나이다. 따라서 위의 부등식은 진부등식이다.

[정리 9](#thm9){: data-lid="t10w0" }와 함께 생각하면 Weierstrass point의 개수는

$$\frac{g(g^2-1)}{g(g-1)/2}=2g+2$$

이상이고, $X$가 hyperelliptic이 아니라면 이보다 크다. $X$가 hyperelliptic이라 하고 $p$를 $F$의 ramification point라 하면 $2p\sim F^\ast(\infty)$이므로 $\ell(2p)=2$이고 $2$는 gap이 아니다. 그럼 극의 order가 $2$인 유리형함수의 거듭제곱을 생각하면 짝수는 모두 gap이 아니므로, $2g-1$ 이하의 $g$개의 gap은 $1,3,\ldots,2g-1$이고

$$w(p)=\sum_{i=1}^g(2i-1-i)=\frac{g(g-1)}{2}$$

이다. [명제 1](#prop1){: data-lid="q9d0d" }에 의하여 이러한 점은 $2g+2$개이고 이들의 weight의 합은 이미 $g(g^2-1)$이므로, 다른 Weierstrass point는 존재하지 않는다.
:::

Weierstrass point들의 집합은 $X$만으로 정의되므로 $X$의 biholomorphism들은 이 유한집합을 보존한다. 이로부터 다음을 얻는다.

::: 따름정리 11
$g\geq 2$라면 $\Aut(X)$는 유한하고, 따라서 $\lvert\Aut(X)\rvert\leq 84(g-1)$이다.
:::
::: 증명
$X$가 hyperelliptic이 아니라 하자. 우선 항등함수가 아닌 $\sigma\in\Aut(X)$가 고정하는 점은 많아야 $2g+2$개임을 보이자. $\sigma(p)\neq p$인 점 $p$를 택하면, [§Riemann–Roch 정리, ⁋정리 6](/ko/math/riemann_surfaces/riemann_roch_theorem#thm6){: data-lid="qkicq" }에 의하여 $\ell((g+1)p)\geq 2$이므로 $p$에서만 극을 갖고 그 order가 $g+1$ 이하인 상수가 아닌 유리형함수 $f$가 존재한다. $f\circ\sigma$는 $\sigma^{-1}(p)\neq p$에서만 극을 가지므로 $f-f\circ\sigma$는 $0$이 아니고, 그 극들의 order의 합은 $2g+2$ 이하이다. $\sigma$가 고정하는 점은 $p$도 $\sigma^{-1}(p)$도 아니므로 모두 $f-f\circ\sigma$의 zero이고, 그 개수는 $2g+2$ 이하이다. [정리 10](#thm10){: data-lid="zal5l" }에 의하여 Weierstrass point는 $2g+2$개보다 많으므로, 모든 Weierstrass point를 고정하는 $\sigma$는 항등함수뿐이다. 즉 $\Aut(X)$는 Weierstrass point들의 permutation group의 subgroup과 isomorphic하다.

$X$가 hyperelliptic이라 하고 $F:X\rightarrow\mathbb{P}^1$을 degree $2$의 holomorphic map이라 하자. $\sigma\in\Aut(X)$에 대하여 $F\circ\sigma$ 또한 degree $2$이므로 [정리 2](#thm2){: data-lid="czeyo" }에 의하여 $F\circ\sigma=\tau_\sigma\circ F$를 만족하는 $\tau_\sigma\in\Aut(\mathbb{P}^1)$이 유일하게 존재하고, $\sigma\mapsto\tau_\sigma$는 group homomorphism이다. $\tau_\sigma$는 $F$의 $2g+2$개의 branch point의 집합을 보존한다. $\mathbb{P}^1$의 biholomorphism은 세 점에서의 값으로 결정되고 $2g+2\geq 3$이므로 이 homomorphism의 image는 유한하다. $\sigma$가 kernel에 속한다면 $F\circ\sigma=F$이다. Ramification point가 아닌 점 $p$를 택하면 $\sigma(p)$는 $p$이거나 같은 fiber의 다른 점이고, 후자의 경우 hyperelliptic involution을 합성하여 $\sigma(p)=p$라 할 수 있다. $F$는 $p$의 근방에서 단사이므로 $\sigma$는 $p$의 근방에서 항등함수이고, 따라서 $X$ 전체에서 항등함수이다. 즉 kernel의 order는 $2$이다.

마지막 주장은 [§군의 작용과 몫, ⁋정리 8](/ko/math/riemann_surfaces/group_actions#thm8){: data-lid="a6m3o" }을 $G=\Aut(X)$에 적용한 것이다.
:::

$g\geq 2$라는 가정은 생략할 수 없다. $\Aut(\mathbb{P}^1)$은 모든 Möbius transformation을, 복소토러스 $X$의 $\Aut(X)$는 모든 translation을 포함하므로 이들은 유한하지 않다.

::: 예시 12
Degree $4$의 nonsingular projective plane curve $X\subseteq\mathbb{P}^2$를 생각하자. $X$의 genus는 $3$이다. [§리만 곡면의 divisor, ⁋따름정리 15](/ko/math/riemann_surfaces/divisors#cor15){: data-lid="hf3rj" }에 의하여 $X$의 holomorphic 1-form의 divisor는 직선의 intersection divisor이고, $\varphi_K$는 inclusion $X\rightarrow\mathbb{P}^2$이다. 따라서 [정리 2](#thm2){: data-lid="c4s9o" }에 의하여 $X$는 hyperelliptic이 아니다.

$p\in X$에서 직선들의 intersection divisor의 계수로 가능한 값은 $p$를 지나지 않는 직선의 $0$, 접선이 아닌 직선의 $1$, 그리고 접선에서 얻어지는 $k\in\{2,3,4\}$이다. [명제 7](#prop7){: data-lid="r6rp4" }에 의하여 $p$의 gap은 $1,2,k+1$이고 $w(p)=k-2$이다. 즉 $X$의 Weierstrass point는 접선이 $X$와 order $3$ 이상으로 만나는 점이고, [정리 9](#thm9){: data-lid="xq3wx" }에 의하여 이러한 점들을 weight를 고려하여 세면 $24$개이다.

Fermat curve $\x_0^4+\x_1^4+\x_2^4=0$에서는 $\zeta^4=-1$인 $\zeta$에 대하여 점 $[1:\zeta:0]$에서의 접선 $x_1=\zeta x_0$이 $k=4$를 주므로 그 weight는 $2$이다. Coordinate들의 permutation을 생각하면 이러한 점은 $4\cdot 3=12$개이고 weight의 합은 $24$이므로, 이들이 Weierstrass point의 전부이다. 상한 $g(g^2-1)=24$개보다는 적고 hyperelliptic인 경우의 $2g+2=8$개보다는 많다.
:::

## 낮은 genus의 분류

Genus가 $0$인 algebraic curve는 $\mathbb{P}^1$뿐이다. ([§Riemann–Roch 정리, ⁋따름정리 8](/ko/math/riemann_surfaces/riemann_roch_theorem#cor8){: data-lid="ltybl" }) 이제 $g$가 $1,2,3,4$인 경우를 살펴보자. $g=1$과 $g=3$에서는 $\mathbb{P}^2$로의 embedding을 얻으므로, 그 image가 nonsingular projective plane curve라는 것을 먼저 확인한다.

::: 보조정리 13
Compact Riemann surface $X$의 embedding $\varphi:X\rightarrow\mathbb{P}^2$에 대하여, $\varphi(X)$를 포함하지 않는 직선 $L$의 $\varphi^\ast L$의 degree를 $d$라 하자. 그럼 nonsingular인 degree $d$의 homogeneous polynomial $F$가 존재하여 $\varphi(X)=\{F=0\}$이다.
:::
::: 증명
$\varphi(X)$는 $\mathbb{P}^2$의 복소차원 $1$의 부분다양체이므로 $\varphi(X)$에 속하지 않는 점 $O$가 존재한다. Coordinate를 바꾸어 $O=[0:0:1]$이라 하고 $\varphi=[\varphi_0:\varphi_1:\varphi_2]$라 하자. $\varphi(X)$가 $O$를 지나는 직선 $L$에 포함된다면 $\varphi:X\rightarrow L$은 상수가 아니므로 전사가 되어 $O\in\varphi(X)$이다. 따라서 이러한 직선은 존재하지 않고, $\pi=[\varphi_0:\varphi_1]:X\rightarrow\mathbb{P}^1$은 상수가 아닌 holomorphic map이다. $\pi$의 점 $t$ 위의 fiber는 $O$를 지나는 직선 $L_t$에 속하는 점들이고 $\pi^\ast t=\varphi^\ast L_t$이므로 $\deg\pi=d$이다.

$y=\varphi_2/\varphi_0$은 $X\setminus\pi^{-1}(\infty)$에서 holomorphic이다. $x\in\mathbb{C}$에 대하여 $\pi^{-1}(x)$의 점들을 중복도만큼 반복하여 $p_1(x),\ldots,p_d(x)$라 하고

$$f(x,\y)=\prod_{i=1}^d(\y-y(p_i(x)))=\y^d+s_1(x)\y^{d-1}+\cdots+s_d(x)$$

라 하자. $\pi$의 branch point 바깥에서는 $\pi$의 local inverse들을 사용하여 $s_i$가 holomorphic임을 알 수 있고, branch point의 근방에서 $s_i$는 bounded이고 연속이므로 $s_i$는 $\mathbb{C}$ 전체에서 holomorphic이다. 또 $\varphi_2/\varphi_1=y/x$는 $\pi^{-1}(\infty)$의 근방에서 holomorphic이므로 $\lvert x\rvert$가 클 때 $\lvert s_i(x)\rvert\leq c\lvert x\rvert^i$인 상수 $c$가 존재한다. 따라서 $s_i$는 degree가 $i$ 이하인 polynomial이고, $f$는 degree $d$의 polynomial이다. $F(\x_0,\x_1,\x_2)=\x_0^df(\x_1/\x_0,\x_2/\x_0)$이라 하자. 정의에 의하여 $F(1,x,\y)=\prod_i(\y-y(p_i(x)))$이고, $u\neq 0$에 대하여

$$F(u,1,\y)=u^df(1/u,\y/u)=\prod_{i=1}^d\left(\y-\frac{\varphi_2}{\varphi_1}(p_i(1/u))\right)$$

이며, 양변이 $u$에 대하여 연속이므로 이 식은 $u=0$에서도 성립한다. 즉 $F$를 $L_t$로 제한하면 $O$에서 $0$이 아니고, 그 zero는 정확히 $p\in\pi^{-1}(t)$에 대한 $\varphi(p)$들이며 각각의 multiplicity는 $\varphi$가 단사이므로 $\mult_p(\pi)$이다. 특히 $\varphi(X)=\{F=0\}$이다. 또 $F$는 상수가 아닌 polynomial의 제곱으로 나누어떨어지지 않는다. 상수가 아닌 $G$에 대하여 $G^2$이 $F$를 나눈다면 $G(O)\neq 0$이므로 $G$는 모든 $L_t$에서 zero를 갖는데, $t$가 $\pi$의 branch point가 아니라면 $F$를 $L_t$로 제한한 것은 서로 다른 $d$개의 zero를 갖기 때문이다.

이제 임의의 $p\in X$에 대하여 $F$의 편미분 중 하나가 $\varphi(p)$에서 $0$이 아님을 보이자. $\varphi$의 $p$에서의 derivative가 $0$이 아니므로 $\varphi(p)$를 지나는 직선 중 $\varphi^\ast L$의 $p$에서의 계수가 $1$이 아닌 것은 접선 하나뿐이다. 접선이 아닌 직선 $L$을 택하면 $\varphi(X)\not\subseteq L$이므로 $L\cap\varphi(X)$는 유한하고, $\varphi(X)$에 속하지 않는 $O'\in L$이 존재한다. $O'$을 사용하여 위와 같이 만든 polynomial을 $F'$이라 하면, $F'$을 $L$로 제한한 것은 $\varphi(p)$에서 multiplicity가 $1$인 zero를 가지므로 $F'$의 편미분 중 하나는 $\varphi(p)$에서 $0$이 아니다. 그런데 $F$와 $F'$의 zero set은 $\varphi(X)$로 같고 둘은 모두 제곱인 인수를 갖지 않으므로, [\[대수다양체\] §아핀다양체, ⁋정리 10](/ko/math/algebraic_varieties/affine_varieties#thm10){: data-lid="lxfcy" }에 의하여 이들이 생성하는 ideal은 같고 $F'$은 $F$의 상수배이다.
:::

::: 정리 14
$X$를 genus가 $g$인 algebraic curve라 하자.

1. $g=1$이라면 $X$는 degree $3$의 nonsingular projective plane curve와 biholomorphic하다.
2. $g=2$라면 $X$는 hyperelliptic이다. 즉 multiple root를 갖지 않는 degree $5$ 혹은 $6$의 polynomial $h(\x)$에 대하여 $\y^2=h(\x)$가 정의하는 compact Riemann surface와 biholomorphic하다.
3. $g=3$이라면 $X$는 hyperelliptic이거나 degree $4$의 nonsingular projective plane curve와 biholomorphic하고, 이 두 경우는 동시에 일어나지 않는다.
4. $g=4$이고 $X$가 hyperelliptic이 아니라면, irreducible인 degree $2$의 homogeneous polynomial $P_2$와 $P_2$로 나누어떨어지지 않는 degree $3$의 homogeneous polynomial $P_3$이 존재하여 $\varphi_K(X)=\{P_2=P_3=0\}\subseteq\mathbb{P}^3$이다. $P_2$는 상수배를 제외하고 유일하다.
:::
::: 증명
1. $\deg D=3$인 divisor $D$를 택하면 [§Riemann–Roch 정리, ⁋명제 7](/ko/math/riemann_surfaces/riemann_roch_theorem#prop7){: data-lid="1sz8i" }에 의하여 $D$는 very ample이고 $\ell(D)=3$이다. $\varphi_D:X\rightarrow\mathbb{P}^2$에 [보조정리 13](#lem13){: data-lid="a9thr" }을 적용하면 된다.

2. $\deg K=2$이므로 [정리 2](#thm2){: data-lid="j8el0" }의 $\varphi_K:X\rightarrow\mathbb{P}^1$은 degree $2$이다. 나머지는 [명제 1](#prop1){: data-lid="c5qzy" }이다.

3. $X$가 hyperelliptic이 아니라면 $\varphi_K:X\rightarrow\mathbb{P}^2$는 embedding이고 $\deg K=4$이므로 [보조정리 13](#lem13){: data-lid="f0519" }을 적용하면 된다. 거꾸로 degree $4$의 nonsingular projective plane curve는 [예시 12](#ex12){: data-lid="doxwb" }에 의하여 hyperelliptic이 아니다.

4. $\varphi_K=[f_0:\cdots:f_3]$이고 $f_i\in L(K)$라 하자. Degree $k$의 homogeneous polynomial $P$를 $P(f_0,\ldots,f_3)$으로 보내는 것은 $L(kK)$로의 선형사상을 정의하고, 그 kernel은 $\varphi_K(X)$에서 $0$인 polynomial들이다. $k=2$라면 정의역의 차원은 $10$이고 $\ell(2K)=12+1-4=9$이므로, $\varphi_K(X)$에서 $0$이고 $0$이 아닌 $P_2$가 존재한다. $P_2$가 두 일차식의 곱이라면 $\mathcal{M}(X)$가 field이므로 둘 중 하나는 $\varphi_K(X)$에서 $0$인데, $f_i$들은 일차독립이므로 이는 불가능하다. 즉 $P_2$는 irreducible이다. $k=3$이라면 정의역의 차원은 $20$이고 $\ell(3K)=18+1-4=15$이므로 kernel의 차원은 $5$ 이상이다. $P_2$의 배수인 degree $3$의 polynomial들의 공간의 차원은 $4$이므로, $P_2$로 나누어떨어지지 않으면서 $\varphi_K(X)$에서 $0$인 $P_3$이 존재한다.

    남은 것은 $P_2$의 유일성과 $\{P_2=P_3=0\}\subseteq\varphi_K(X)$이다. 이들은 $\varphi_K(X)$에서 $0$인 degree $e$의 polynomial $P$에 대하여 $\{P_2=P=0\}$을 평면으로 자른 점의 개수를 $2e$와 비교하여 얻어지며, 전자는 $e=2$, 후자는 $e=3$인 경우이다. 이제 $P_2$의 배수가 아닌 degree $e$의 homogeneous polynomial $P$에 대하여 $V=\{P_2=P=0\}$이 $\varphi_K(X)$를 포함한다고 하고, 점 $v\in\mathbb{P}^3\setminus\varphi_K(X)$를 고정하자. 다음 두 조건을 만족하는 평면 $H\ni v$가 존재함을 보인다.

    - $\varphi_K^\ast H$는 서로 다른 $6$개의 점의 합이다.
    - $H\cap V$는 유한집합이다.

    $P_2$가 irreducible이므로 $\{P_2=0\}$은 $\mathbb{P}^3$의 proper subvariety이다. 만일 $P$가 $\{P_2=0\}$ 전체에서 $0$이라면 [\[대수다양체\] §아핀다양체, ⁋정리 10](/ko/math/algebraic_varieties/affine_varieties#thm10){: data-lid="a4lz3" }에 의하여 $P_2$가 $P$를 나누어 가정에 모순이므로, $V$는 다시 $\{P_2=0\}$의 proper closed subset이다. $V$를 유한 개의 irreducible closed subset의 합집합으로 나타내면, [\[대수다양체\] §차원, ⁋명제 9](/ko/math/algebraic_varieties/dimension#prop9){: data-lid="u9np0" }에 의하여 이들의 차원은 $1$ 이하이다. $1$차원인 성분마다 $v$와 다른 점을 하나씩 택하고, $v$를 지나고 이 점들을 지나지 않는 평면 $H_1$을 택하자. $\varphi_K(X)\not\subseteq H_1$이므로 $\varphi_K(X)\cap H_1$은 유한하고, 이 점들을 지나지 않으면서 $v$를 지나는 평면 $H_2$를 택할 수 있다. $H_1,H_2$를 정의하는 일차식을 $\lambda_1,\lambda_2$라 하면 $[\lambda_1:\lambda_2]\circ\varphi_K:X\rightarrow\mathbb{P}^1$은 degree $6$의 holomorphic map이고, 그 fiber들은 $a_1\lambda_1+a_2\lambda_2=0$이 정의하는 평면 $H$에 대한 $\varphi_K^\ast H$이다. Branch point는 유한 개이므로 유한 개의 $H$를 제외하면 첫째 조건이 성립한다. 또 $H_1$이 지나지 않는 각각의 점을 지나는 $H$는 하나뿐이므로, 유한 개의 $H$를 더 제외하면 $H$는 $V$의 $1$차원인 성분을 포함하지 않는다. 이 때 같은 명제에 의하여 $H\cap V$는 유한하다.

    이러한 $H\cong\mathbb{P}^2$에서 $P_2$와 $P$가 정의하는 두 곡선은 유한 개의 점에서만 만나므로, [\[대수다양체\] §베주 정리, ⁋명제 1](/ko/math/algebraic_varieties/bezout_theorem#prop1){: data-lid="6lqqo" }에 의하여 $H\cap V$는 많아야 $2e$개의 점으로 이루어진다. 한편 $\varphi_K$는 단사이므로 $H\cap V$는 $\varphi_K(X)$의 점 $6$개를 포함한다. 따라서 $e=2$일 수 없고, 이는 $P_2$의 유일성이다. $P=P_3$이라면 $2e=6$이므로 $H\cap V\subseteq\varphi_K(X)$이고, 특히 $v\not\in V$이다. $v$는 $\varphi_K(X)$에 속하지 않는 임의의 점이었으므로 $V=\varphi_K(X)$이다.
:::

Genus가 $3$인 경우, degree $4$의 두 nonsingular projective plane curve가 biholomorphic한 것은 이들이 $\mathbb{P}^2$의 projective linear transformation으로 옮겨지는 것과 동치이다. 두 곡선의 inclusion이 모두 canonical map이기 때문이다. 이와 달리 genus가 $1$인 경우에는 [정리 14](#thm14){: data-lid="y4qmy" }의 embedding이 divisor $D$의 선택에 의존하며, canonical map은 한 점으로의 상수함수이므로 아무 정보도 주지 않는다.

---

**참고문헌**

**[Mir]** R. Miranda, *Algebraic Curves and Riemann Surfaces*, Graduate Studies in Mathematics 5, American Mathematical Society, 1995.  
**[FK]** H. M. Farkas and I. Kra, *Riemann Surfaces*, 2nd ed., Graduate Texts in Mathematics 71, Springer, 1992.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics 52, Springer, 1977.
