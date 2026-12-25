---
title: "Flat pullback과 localization"
description: "Rational equivalence를 projective line 위의 family로 나타내고, 이를 이용하여 flat pullback이 Chow group 위에 정의됨을 증명한다. 이어서 base change, exterior product, localization sequence를 다루고 affine bundle의 pullback이 전사임을 보인다."
excerpt: "Flat pullback의 증명, base change와 exterior product, localization sequence, affine bundle"

categories: [Math / Intersection Theory]
permalink: /ko/math/intersection_theory/flat_pullback
sidebar: 
    nav: "intersection_theory-ko"

date: 2026-12-22
weight: 2

published: false
---

앞선 글에서 우리는 임의의 scheme 위에서 Chow group을 정의하고 proper pushforward가 rational equivalence를 보존한다는 것을 증명하였다. ([§Cycle과 rational equivalence, ⁋따름정리 12](/ko/math/intersection_theory/cycles_and_rational_equivalence#cor12){: data-lid="zkk51" }) 이번 글에서는 flat pullback에 대한 같은 결과를 증명한다. Flat morphism $\varphi:X\rightarrow Y$와 subvariety $W\subseteq Y$에 대하여 $\varphi^{-1}(W)$는 일반적으로 variety가 아니므로, $W$ 위의 유리함수를 pullback하여 이를 직접 확인하기 위해서는 $\varphi^{-1}(W)$의 여러 component와 그 중복도를 함께 다루어야 한다. 우리는 우선 rational equivalence를 $\mathbb{P}^1$ 위의 family로 바꾸어 이 문제를 effective Cartier divisor의 pullback에 대한 문제로 바꿀 것이다. 

## Projective line 위의 family

$\mathbb{P}^1$의 coordinate를 $t$라 하고, $0,\infty\in\mathbb{P}^1$을 각각 $t$와 $t^{-1}$의 zero라 하자. Scheme $X$와 subvariety $V\subseteq X\times\mathbb{P}^1$에 대하여 $V$에서 $\mathbb{P}^1$로의 projection $h$가 dominant라 하자. $\mathbb{P}^1$의 closed point $P$에서의 local equation을 $V$로 pullback한 것은 $0$이 아니고 $V$는 integral이므로, $h^{-1}(P)$는 공집합이거나 $V$의 effective Cartier divisor이다. $h^{-1}(P)$는 $X\times\{P\}\cong X$의 closed subscheme이므로 이를 $X$의 closed subscheme으로 본 것을 $V(P)$로 적는다. $\dim V=k+1$이면 $[V(P)]\in Z_k(X)$이다. 

::: 명제 1
Scheme $X$의 $k$-cycle $\alpha$가 rationally equivalent to $0$인 것은, $\mathbb{P}^1$로의 projection이 dominant인 $X\times\mathbb{P}^1$의 $(k+1)$차원 subvariety $V_1,\ldots,V_m$이 존재하여 다음의 식

$$\alpha=\sum_{i=1}^m\bigl([V_i(0)]-[V_i(\infty)]\bigr)$$

이 $Z_k(X)$에서 성립하는 것과 동치이다. 
:::
::: 증명
위와 같은 subvariety $V$와 projection $h:V\rightarrow\mathbb{P}^1$을 생각하고, $h$를 $V$ 위의 유리함수로 보자. $h$는 $h^{-1}(\mathbb{P}^1\setminus\{\infty\})$ 위에서 regular이고 $h^{-1}(0)$의 local equation이며, $1/h$은 $h^{-1}(\infty)$의 local equation이다. 따라서 $V$ 위에서 $\divisor(h)=[h^{-1}(0)]-[h^{-1}(\infty)]$이다. $\pr_1:X\times\mathbb{P}^1\rightarrow X$는 proper이고 $h^{-1}(P)$를 $V(P)$로 옮기는 isomorphism이므로 

$$\pr_{1\ast}\divisor(h)=[V(0)]-[V(\infty)]$$

이다. [§Cycle과 rational equivalence, ⁋따름정리 12](/ko/math/intersection_theory/cycles_and_rational_equivalence#cor12){: data-lid="lv1ru" }에 의하여 이는 rationally equivalent to $0$이다. 

거꾸로 $(k+1)$차원 subvariety $W\subseteq X$와 $r\in K(W)^\times$에 대하여 $\alpha=\divisor(r)$이라 하자. $r\in\mathbb{K}$이면 $\alpha=0$이므로 $r\not\in\mathbb{K}$라 해도 된다. $r$이 regular인 $W$의 공집합이 아닌 열린집합 $U$를 잡으면 $r$은 morphism $U\rightarrow\mathbb{A}^1\subseteq\mathbb{P}^1$을 정의한다. 그 graph의 $W\times\mathbb{P}^1$에서의 closure를 $V$라 하자. $V$는 $(k+1)$차원 subvariety이고, $\mathbb{K}$가 algebraically closed이므로 $r$은 $\mathbb{K}$ 위에서 transcendental이어서 $V$에서 $\mathbb{P}^1$로의 projection $h$는 dominant이다. Graph는 $U\times\mathbb{P}^1$의 닫힌집합이므로 $V\rightarrow W$는 $U$ 위에서 isomorphism이고, 따라서 birational인 전사 proper morphism이다. $K(V)=K(W)$에서 $h=r$이므로 [§Cycle과 rational equivalence, ⁋정리 11](/ko/math/intersection_theory/cycles_and_rational_equivalence#thm11){: data-lid="kjtac" }에 의하여 

$$\divisor(r)=\pr_{1\ast}\divisor(h)=[V(0)]-[V(\infty)]$$

이다. 
:::

즉 rational equivalence는 $\mathbb{P}^1$로 parametrize된 subscheme들의 family $V(P)$의 두 fiber를 같은 것으로 보는 관계이다. 

## Flat pullback

Flat morphism의 fiber의 차원은 source의 여러 component 위에서 서로 다를 수 있으므로, pullback이 cycle의 차원을 일정하게 옮기도록 하기 위해 다음을 정의한다. 

::: 정의 2
Flat morphism $\varphi:X\rightarrow Y$가 *relative dimension $n$*을 갖는다는 것은 임의의 $y\in Y$에 대하여 $\varphi^{-1}(y)$가 공집합이거나 pure dimension $n$인 것이다. 
:::

가령 open embedding은 relative dimension $0$이다. Pure dimension $n$인 scheme $Z$에 대하여 $Z\rightarrow\Spec\mathbb{K}$는 relative dimension $n$이고, 다음 보조정리에 의하여 projection $X\times Z\rightarrow X$ 또한 그러하다. 

::: 보조정리 3
Flat morphism $\varphi:X\rightarrow Y$가 relative dimension $n$을 갖는다 하자. 

1. 임의의 morphism $Y'\rightarrow Y$에 대하여 base change $X\times_YY'\rightarrow Y'$은 relative dimension $n$의 flat morphism이다. 
2. $Y$가 pure dimension $m$이면 $X$는 공집합이거나 pure dimension $m+n$이다. 또, $X$의 irreducible component의 generic point는 $\varphi$에 의하여 $Y$의 irreducible component의 generic point로 옮겨진다. 
3. $\psi:Y\rightarrow Z$가 relative dimension $m$의 flat morphism이면 $\psi\circ\varphi$는 relative dimension $m+n$의 flat morphism이다. 
:::
::: 증명
Flat morphism이 base change와 합성에 대하여 닫혀 있다는 것은 이미 알고 있으므로 ([\[스킴\] §평탄사상, ⁋명제 3](/ko/math/scheme_theory/flat_morphisms#prop3){: data-lid="xubx8" }) 차원에 대한 주장만 보이면 된다. 

1. $y'\in Y'$의 $Y$에서의 image를 $y$라 하면 $y'$ 위의 fiber는 $\varphi^{-1}(y)$를 field extension $\kappa(y')/\kappa(y)$를 따라 base change한 것이다. 따라서 field $k$ 위의 finite type scheme $T$가 pure dimension $n$일 때, 임의의 field extension $k'/k$에 대하여 $T_{k'}=T\times_{\Spec k}\Spec k'$ 또한 pure dimension $n$이라는 것을 보이면 된다. 

    $T_{k'}$의 irreducible component $C'$의 generic point를 $c'$, 그 $T$에서의 image를 $c$라 하자. $T_{k'}\rightarrow T$는 flat이므로, 만일 $c$가 자기 자신이 아닌 generization을 갖는다면 $c'$ 또한 그러하여 모순이다. ([\[스킴\] §평탄사상, ⁋명제 16](/ko/math/scheme_theory/flat_morphisms#prop16){: data-lid="th3f5" }) 따라서 $c$는 $T$의 irreducible component의 generic point이고, $c$를 포함하고 $T$의 다른 irreducible component와 만나지 않는 affine open subset에 reduced structure를 준 것을 $\Spec A$라 하면 $A$는 $n$차원의 finitely generated $k$-algebra인 integral domain이다. Nilpotent들은 base change의 underlying space를 바꾸지 않으므로 $C'$은 $\Spec(A\otimes_kk')$의 irreducible component의 closure이다. 

    Noether normalization에 의하여 $A$는 polynomial ring $P=k[\x_1,\ldots,\x_n]$ 위의 finitely generated module이고 torsion-free이다. ([\[스킴\] §차원, ⁋정리 9](/ko/math/scheme_theory/dimension#thm9){: data-lid="9gjju" }) $A$의 유한 개의 generator를 $\Frac(P)$-벡터공간 $A\otimes_P\Frac(P)$의 basis로 나타내어 분모를 통분하면 $A$는 어떤 free module $P^l$의 submodule이 된다. $k'$은 $k$ 위에서 flat이므로 $A\otimes_kk'$은 $(P\otimes_kk')^l$의 submodule이고, $P'=P\otimes_kk'=k'[\x_1,\ldots,\x_n]$의 $0$이 아닌 원소는 $A\otimes_kk'$에서 zero-divisor가 아니다. 한편 $A\otimes_kk'$의 minimal prime ideal $\mathfrak{q}$의 원소는 모두 zero-divisor이므로 ([\[가환대수학\] §동반소아이디얼, ⁋정리 7](/ko/math/commutative_algebra/associated_primes#thm7){: data-lid="5ndms" }) $\mathfrak{q}\cap P'=0$이다. 즉 $(A\otimes_kk')/\mathfrak{q}$는 $P'$을 포함하는 finite $P'$-algebra이고, 따라서 $n$차원이다. 
2. 셋째 결과를 증명할 때에도 사용하기 위하여, 이 결과는 $\mathbb{K}$ 대신 임의의 field $k$ 위의 finite type scheme들에 대해 증명한다. $X$의 irreducible component $W$의 generic point를 $w$라 하고 $y=\varphi(w)$라 하자. 앞에서와 마찬가지로 $y$는 $Y$의 irreducible component의 generic point이고, 따라서 $\trdeg_k\kappa(y)=m$이다. $w$는 $X$에서 자기 자신이 아닌 generization을 갖지 않으므로 $\varphi^{-1}(y)$에서도 그러하고, 가정에 의하여 $\trdeg_{\kappa(y)}\kappa(w)=n$이다. ([\[스킴\] §차원, ⁋명제 10](/ko/math/scheme_theory/dimension#prop10){: data-lid="yqdwv" }) 따라서 $\dim W=\trdeg_k\kappa(w)=m+n$이다. 
3. $z\in Z$에 대하여 $\psi^{-1}(z)$는 pure dimension $m$이다. $\varphi$가 유도하는 $(\psi\circ\varphi)^{-1}(z)\rightarrow\psi^{-1}(z)$는 $\varphi$의 base change이므로 flat이고, $y\in\psi^{-1}(z)$ 위의 fiber는 $\varphi^{-1}(y)$이므로 relative dimension $n$을 갖는다. 이제 $k=\kappa(z)$로 두고 둘째 결과를 적용하면 된다. 
:::

이제 relative dimension $n$의 flat morphism $\varphi:X\rightarrow Y$와 $k$차원 subvariety $V\subseteq Y$에 대하여 $\varphi^{-1}(V)=X\times_YV$는 $X$의 closed subscheme이고 공집합이거나 pure dimension $k+n$이다. 따라서 

$$\varphi^\ast[V]=[\varphi^{-1}(V)]\in Z_{k+n}(X)$$

로 두고 이를 linear하게 확장하면 *flat pullback* $\varphi^\ast:Z_k(Y)\rightarrow Z_{k+n}(X)$를 얻는다. 가령 open embedding $j:U\rightarrow X$의 pullback은 $j^\ast[V]=[V\cap U]$이다. 다음은 이 식이 subvariety가 아닌 closed subscheme에 대해서도 성립한다는 것을 보여준다. 

::: 보조정리 4
Relative dimension $n$의 flat morphism $\varphi:X\rightarrow Y$에 대하여 다음이 성립한다. 

1. Pure dimensional closed subscheme $Z\subseteq Y$에 대하여 $\varphi^\ast[Z]=[\varphi^{-1}(Z)]$이다. 
2. Relative dimension $m$의 flat morphism $\psi:Y\rightarrow Z$에 대하여 $(\psi\circ\varphi)^\ast=\varphi^\ast\circ\psi^\ast$이다. 
:::
::: 증명
1. $\varphi$ 대신 $\varphi^{-1}(Z)\rightarrow Z$를 생각하여 $Z=Y$라 해도 된다. [보조정리 3](#lem3){: data-lid="vjxmc" }에 의하여 $X$와, $Y$의 irreducible component $Y_i$에 대한 $\varphi^{-1}(Y_i)$는 모두 공집합이거나 pure dimension $\dim Y+n$이므로, 양변에 나타나는 subvariety는 모두 $X$의 irreducible component이다. $Y_i$의 generic point를 $\eta_i$, 중복도를 $m_i$라 하자. $X$의 irreducible component $W$의 generic point $w$는 [보조정리 3](#lem3){: data-lid="jhemu" }에 의하여 어떤 $\eta_i$로 옮겨진다. $j\neq i$이면 $W$는 $\varphi^{-1}(Y_j)$의 irreducible component가 아니므로, $\varphi^\ast[Y]$에서의 $[W]$의 계수는 $m_i$와 $[\varphi^{-1}(Y_i)]$에서의 $[W]$의 계수의 곱이다. 

    $A=\mathcal{O}_{Y,\eta_i}$, $B=\mathcal{O}_{X,w}$라 하자. 이들은 Artinian local ring이고 $B$는 flat $A$-module이다. $A$의 composition series는 길이가 $m_i$이고 각각의 quotient는 residue field $A/\mathfrak{m}_A$이므로, 여기에 $B$를 tensor하면 $B$의 filtration을 얻고 그 $m_i$개의 quotient는 모두 $B/\mathfrak{m}_AB$이다. 따라서 

    $$\length(B)=m_i\cdot\length(B/\mathfrak{m}_AB)$$

    이다. 그런데 $Y_i$는 reduced이므로 $B/\mathfrak{m}_AB$는 $\varphi^{-1}(Y_i)$의 $w$에서의 local ring이고, $\length(B)$는 $[X]$에서의 $[W]$의 계수이므로 원하는 결과를 얻는다. 
2. Subvariety $V\subseteq Z$에 대하여 첫째 결과를 $\psi^{-1}(V)$에 적용하면 $\varphi^\ast\psi^\ast[V]=\varphi^\ast[\psi^{-1}(V)]=[\varphi^{-1}(\psi^{-1}(V))]=(\psi\circ\varphi)^\ast[V]$이다. 
:::

::: 정리 5
Relative dimension $n$의 flat morphism $\varphi:X\rightarrow Y$에 대하여 $\varphi^\ast:Z_k(Y)\rightarrow Z_{k+n}(X)$는 group homomorphism $\varphi^\ast:A_k(Y)\rightarrow A_{k+n}(X)$를 유도한다. 
:::
::: 증명
$\alpha\in Z_k(Y)$가 rationally equivalent to $0$이라 하자. [명제 1](#prop1){: data-lid="v2f9n" }에 의하여, $\mathbb{P}^1$로의 projection이 dominant인 $(k+1)$차원 subvariety $V\subseteq Y\times\mathbb{P}^1$에 대하여 $\alpha=[V(0)]-[V(\infty)]$인 경우만 보이면 된다. 

$W=(\varphi\times\id)^{-1}(V)\subseteq X\times\mathbb{P}^1$이라 하자. $W\rightarrow V$는 $\varphi$의 base change이므로 relative dimension $n$의 flat morphism이고, 따라서 $W$는 공집합이거나 pure dimension $k+n+1$이다. $W$가 공집합이면 $\varphi^\ast\alpha=0$이므로 공집합이 아니라 하자. $W$의 irreducible component를 $W_1,\ldots,W_m$, 그 중복도를 $m_1,\ldots,m_m$이라 하자. $W_i$의 generic point는 $V$의 generic point로 옮겨지므로 $W_i$에서 $\mathbb{P}^1$로의 projection은 dominant이다. 

이제 합성 $W\rightarrow V\rightarrow\mathbb{P}^1$을 $g$라 하고 $P\in\{0,\infty\}$라 하자. $P$의 local equation은 $V$ 위에서 non-zerodivisor이고 $W\rightarrow V$가 flat이므로, 이를 $W$로 pullback한 것 또한 non-zerodivisor이다. ([\[가환대수학\] §평탄성, ⁋따름정리 3](/ko/math/commutative_algebra/flatness#cor3){: data-lid="eqkq5" }) 따라서 $g^{-1}(P)$는 공집합이거나 $W$의 effective Cartier divisor이고, [§Cycle과 rational equivalence, ⁋명제 9](/ko/math/intersection_theory/cycles_and_rational_equivalence#prop9){: data-lid="tafo6" }에 의하여 

$$[g^{-1}(P)]=\sum_{i=1}^mm_i[g^{-1}(P)\cap W_i]$$

이다. $X\times\{P\}$를 $X$와 identify하면 $g^{-1}(P)=\varphi^{-1}(V(P))$이고 $g^{-1}(P)\cap W_i=W_i(P)$이므로, [보조정리 4](#lem4){: data-lid="rfshg" }에 의하여 

$$\varphi^\ast\alpha=[\varphi^{-1}(V(0))]-[\varphi^{-1}(V(\infty))]=\sum_{i=1}^mm_i\bigl([W_i(0)]-[W_i(\infty)]\bigr)$$

이다. [명제 1](#prop1){: data-lid="aelk3" }에 의하여 이는 rationally equivalent to $0$이다. 
:::

이 증명에서 $W$의 각 component가 갖는 중복도 $m_i$는 $P$에 의존하지 않으므로, 두 fiber의 차이를 component별로 나누어 볼 수 있었다. 앞으로 flat pullback을 사용할 때에는 언제나 relative dimension이 정해져 있는 것으로 한다. 

## Base change

지금까지 정의한 두 연산은 다음의 의미에서 서로 교환한다. 

::: 명제 6
Cartesian diagram

{% diagram Math/Intersection_Theory/Flat_Pullback-1.svg width="8.14em" alt="proper pushforward와 flat pullback의 base change" %}

에서 $\varphi$가 proper이고 $\psi$가 relative dimension $n$의 flat morphism이라 하자. 그럼 임의의 $\alpha\in Z_k(X)$에 대하여 $\psi^\ast\varphi_\ast\alpha=\varphi'_\ast\psi'^\ast\alpha$가 $Z_{k+n}(Y')$에서 성립한다. 
:::
::: 증명
$\varphi'$은 proper이고 $\psi'$은 relative dimension $n$의 flat morphism이므로 양변은 모두 정의된다. 

우선 $\varphi$가 closed embedding인 경우를 생각하자. $V\subseteq X$에 대하여 $\psi^{-1}(V)$는 $V$를 $X$의 subvariety로 볼 때와 $Y$의 subvariety로 볼 때 같으므로 이 경우 주장은 정의로부터 자명하다. 이제 일반적인 경우 $\alpha=[V]$라 하면, 이 특수한 경우를 $V\rightarrow X$와 $\varphi(V)\rightarrow Y$에 적용하여 $X$와 $Y$를 각각 $V$와 $\varphi(V)$로 바꿀 수 있다. 즉 $X$와 $Y$가 variety이고 $\varphi$가 전사이며 $\alpha=[X]$라 해도 된다. 이 때 $\psi'^\ast[X]=[X']$이다. 

[보조정리 3](#lem3){: data-lid="7rhse" }에 의하여 $X'$과 $Y'$은 각각 공집합이거나 pure dimension $\dim X+n$, $\dim Y+n$이다. 만일 $\dim Y<\dim X$이면 $X'$의 모든 irreducible component의 image는 더 작은 차원을 가지므로 양변은 모두 $0$이다. 

$\dim Y=\dim X$라 하고 $K=K(Y)$, $L=K(X)$, $d=[L:K]$라 하자. 좌변은 $d[Y']$이고, 우변 또한 $Y'$의 irreducible component들의 일차결합이다. $Y'$의 irreducible component $T$의 generic point를 $\tau$라 하고 $A=\mathcal{O}_{Y',\tau}$라 하자. [보조정리 3](#lem3){: data-lid="g5y06" }에 의하여 $\tau$의 image는 $Y$의 generic point이므로 $\Spec A\rightarrow Y$는 $\Spec K$를 지나고, 따라서 

$$X'\times_{Y'}\Spec A\cong(X\times_Y\Spec K)\times_{\Spec K}\Spec A$$

이다. $X\times_Y\Spec K$는 $\varphi$의 generic fiber이므로 function field가 $L$인 integral scheme이고, $L/K$가 finite이므로 $0$차원이다. 따라서 이는 $\Spec L$이고, 위의 scheme은 $B=L\otimes_KA$의 spectrum이다. $\varphi'(x')=\tau$인 점 $x'\in X'$은 $B$의 maximal ideal $\mathfrak{n}$에 대응되고 $\mathcal{O}_{X',x'}=B_\mathfrak{n}$이다. $B$는 Artinian이므로 이러한 $x'$은 모두 $X'$의 irreducible component의 generic point이고, 우변에서의 $[T]$의 계수는 

$$\sum_\mathfrak{n}[\kappa(\mathfrak{n}):\kappa(\tau)]\cdot\length(B_\mathfrak{n})=\length_A(B)$$

이다. $B$는 rank $d$의 free $A$-module이므로 이는 $d\cdot\length(A)$이고, 좌변 $d[Y']$에서의 $[T]$의 계수와 같다. 
:::

## Exterior product

두 variety $V,W$의 곱 $V\times W$는 다시 variety이다. 이를 확인하기 위해 우선 $V=\Spec A$, $W=\Spec B$라 하고 $A\otimes_\mathbb{K}B$에서 $\bigl(\sum_ia_i\otimes b_i\bigr)\bigl(\sum_ja'_j\otimes b'_j\bigr)=0$이라 하자. $b_i$들과 $b'_j$들은 각각 $\mathbb{K}$ 위에서 일차독립이라 해도 된다. $V$의 closed point $x$에서의 residue field는 $\mathbb{K}$이므로 $x$에서의 evaluation을 취하면 $\bigl(\sum_ia_i(x)b_i\bigr)\bigl(\sum_ja'_j(x)b'_j\bigr)=0$이 $B$에서 성립하고, $B$가 integral domain이므로 모든 $a_i$가 $x$에서 $0$이거나 모든 $a'_j$가 $x$에서 $0$이다. Closed point들은 $V$의 임의의 닫힌집합에서 조밀하므로 ([\[스킴\] §차원, ⁋명제 11](/ko/math/scheme_theory/dimension#prop11){: data-lid="xu8uk" }) $V$는 $a_i$들의 zero set과 $a'_j$들의 zero set의 합집합이고, $V$가 irreducible이고 reduced이므로 모든 $a_i$가 $0$이거나 모든 $a'_j$가 $0$이다. 즉 $A\otimes_\mathbb{K}B$는 integral domain이다. 일반적인 경우 $V\times W$는 affine open subset들의 곱으로 덮이고, 이들은 모두 integral이며 둘씩 서로 만나므로 $V\times W$ 또한 integral이다. [보조정리 3](#lem3){: data-lid="8bnxz" }에 의하여 $\dim(V\times W)=\dim V+\dim W$이다. 

이제 scheme $X,Y$에 대하여 bilinear map

$$Z_k(X)\times Z_l(Y)\rightarrow Z_{k+l}(X\times Y);\qquad([V],[W])\mapsto[V]\times[W]=[V\times W]$$

을 정의하고, 이를 *exterior product*라 부른다. 

::: 명제 7
Exterior product에 대하여 다음이 성립한다. 

1. $\alpha$와 $\beta$ 가운데 하나가 rationally equivalent to $0$이면 $\alpha\times\beta$ 또한 그러하다. 따라서 $A_k(X)\otimes A_l(Y)\rightarrow A_{k+l}(X\times Y)$가 정의된다. 
2. Proper morphism $\varphi:X\rightarrow X'$, $\psi:Y\rightarrow Y'$에 대하여 $(\varphi\times\psi)_\ast(\alpha\times\beta)=\varphi_\ast\alpha\times\psi_\ast\beta$이다. 
3. Relative dimension이 각각 $m,n$인 flat morphism $\varphi:X'\rightarrow X$, $\psi:Y'\rightarrow Y$에 대하여 $(\varphi\times\psi)^\ast(\alpha\times\beta)=\varphi^\ast\alpha\times\psi^\ast\beta$이다. 
:::
::: 증명
Subvariety $W\subseteq Y$에 대하여 $p_X:X\times W\rightarrow X$를 projection, $i_X:X\times W\rightarrow X\times Y$를 closed embedding이라 하자. $p_X$는 relative dimension $\dim W$의 flat morphism이고 $p_X^{-1}(V)=V\times W$이므로 임의의 $\alpha\in Z_k(X)$에 대하여 

$$\alpha\times[W]=i_{X\ast}p_X^\ast\alpha$$

이다. 

1. $\alpha$가 rationally equivalent to $0$이라 하자. [정리 5](#thm5){: data-lid="3tta4" }와 [§Cycle과 rational equivalence, ⁋따름정리 12](/ko/math/intersection_theory/cycles_and_rational_equivalence#cor12){: data-lid="hmpe5" }에 의하여 위 식의 우변은 rationally equivalent to $0$이고, $\beta$는 $[W]$들의 일차결합이므로 주장이 성립한다. $\beta$에 대한 주장은 두 factor를 바꾸면 된다. 
2. $\varphi\times\psi=(\id\times\psi)\circ(\varphi\times\id)$이므로 두 factor 가운데 하나가 identity인 경우만 보이면 되고, 대칭성에 의하여 $\psi=\id_Y$라 해도 된다. $\beta=[W]$라 하면 [명제 6](#prop6){: data-lid="2i74a" }에 의하여 

    $$(\varphi\times\id_Y)_\ast i_{X\ast}p_X^\ast\alpha=i_{X'\ast}(\varphi\times\id_W)_\ast p_X^\ast\alpha=i_{X'\ast}p_{X'}^\ast\varphi_\ast\alpha$$

    이다. 
3. 마찬가지로 $\psi=\id_Y$, $\beta=[W]$라 해도 된다. [명제 6](#prop6){: data-lid="pgh5y" }과 [보조정리 4](#lem4){: data-lid="x2ap2" }에 의하여 

    $$(\varphi\times\id_Y)^\ast i_{X\ast}p_X^\ast\alpha=i_{X'\ast}(\varphi\times\id_W)^\ast p_X^\ast\alpha=i_{X'\ast}p_{X'}^\ast\varphi^\ast\alpha$$

    이다. 
:::

## Localization sequence

이제 closed subscheme과 그 여집합의 Chow group을 비교하자. Variety와 그 closed subvariety의 경우는 이미 살펴보았고 ([\[대수다양체\] §저우 군, ⁋명제 8](/ko/math/algebraic_varieties/chow_groups#prop8){: data-lid="4h539" }) scheme의 경우도 증명의 방법은 같다. 

::: 명제 8 (Localization sequence)
Scheme $X$의 closed subscheme $i:Z\rightarrow X$와 그 여집합의 open embedding $j:U\rightarrow X$에 대하여 다음의 sequence

$$A_k(Z)\overset{i_\ast}{\rightarrow}A_k(X)\overset{j^\ast}{\rightarrow}A_k(U)\rightarrow0$$

은 exact이다. 
:::
::: 증명
$X$의 $k$차원 subvariety는 $Z$에 포함되거나 $U$와 만나고, $U$와 만나는 것들은 $V\mapsto V\cap U$에 의하여 $U$의 $k$차원 subvariety와 일대일로 대응된다. 그 inverse는 $X$에서의 closure를 취하는 것이다. 따라서 cycle들의 sequence

$$0\rightarrow Z_k(Z)\overset{i_\ast}{\rightarrow}Z_k(X)\overset{j^\ast}{\rightarrow}Z_k(U)\rightarrow0$$

은 exact이고, 특히 $j^\ast i_\ast=0$이며 $j^\ast:A_k(X)\rightarrow A_k(U)$는 전사이다. 

$\alpha\in Z_k(X)$에 대하여 $j^\ast\alpha$가 rationally equivalent to $0$이라 하고, $U$의 $(k+1)$차원 subvariety $W_l$과 $r_l\in K(W_l)^\times$에 대하여 $j^\ast\alpha=\sum_l\divisor(r_l)$이라 하자. $W_l$의 $X$에서의 closure를 $\overline{W}_l$이라 하면 $K(\overline{W}_l)=K(W_l)$이므로 $r_l$은 $\overline{W}_l$ 위의 유리함수 $\overline{r}_l$로 볼 수 있다. $U$와 만나는 subvariety를 따른 order는 $U$ 위에서 계산할 수 있으므로 $j^\ast\divisor(\overline{r}_l)=\divisor(r_l)$이다. 따라서 $\alpha-\sum_l\divisor(\overline{r}_l)$은 $j^\ast$에 의하여 $0$으로 옮겨지고, 위의 exact sequence에 의하여 $i_\ast\beta$의 꼴이다. 즉 $A_k(X)$에서 $\alpha=i_\ast\beta$이다. 
:::

같은 논증으로 두 closed subscheme의 합집합에 대한 결과도 얻는다. 

::: 명제 9
Scheme $X$가 두 closed subscheme $X_1,X_2$의 합집합이라 하자. 그럼 다음의 sequence

$$A_k(X_1\cap X_2)\rightarrow A_k(X_1)\oplus A_k(X_2)\rightarrow A_k(X)\rightarrow0$$

은 exact이다. 여기서 첫 번째 morphism은 $\alpha\mapsto(\alpha,-\alpha)$이고 두 번째 morphism은 $(\alpha_1,\alpha_2)\mapsto\alpha_1+\alpha_2$이다. 
:::
::: 증명
$X$의 subvariety는 irreducible이므로 $X_1$ 또는 $X_2$에 포함된다. 따라서 두 번째 morphism은 전사이다. 두 morphism의 합성이 $0$인 것은 자명하다. 이제 $\alpha_1+\alpha_2$가 $X$에서 rationally equivalent to $0$이라 하고 $\alpha_1+\alpha_2=\sum_l\divisor(r_l)$, $r_l\in K(W_l)^\times$이라 하자. 각각의 $W_l$은 $X_1$ 또는 $X_2$에 포함되므로, $\alpha_1$과 $\alpha_2$에서 해당하는 $\divisor(r_l)$들을 빼면 이들의 class를 바꾸지 않고 cycle로서 $\alpha_1+\alpha_2=0$이라 할 수 있다. 그럼 $\alpha_1=-\alpha_2$에 나타나는 subvariety들은 $X_1$과 $X_2$에 모두 포함되므로 $(\alpha_1,\alpha_2)$는 $X_1\cap X_2$의 cycle $\alpha_1$의 image이다. 
:::

::: 예시 10
$\mathbb{P}^n$의 degree $d$ irreducible hypersurface $H$와 그 여집합 $U$를 생각하자. $H$는 $n-1$차원이므로 $A_{n-1}(H)=\mathbb{Z}[H]$이고, degree는 isomorphism $A_{n-1}(\mathbb{P}^n)=\Cl(\mathbb{P}^n)\cong\mathbb{Z}$를 준다. ([\[대수다양체\] §인자, ⁋예시 11](/ko/math/algebraic_varieties/divisors#ex11){: data-lid="twuct" }) 이 isomorphism에 의하여 $[H]$는 $d$로 옮겨지므로 [명제 8](#prop8){: data-lid="2rn8v" }에 의하여 

$$A_{n-1}(U)\cong\mathbb{Z}/d\mathbb{Z}$$

이고, 그 generator는 hyperplane의 $U$로의 restriction이다. 가령 $\mathbb{P}^2$에서 smooth conic $H$를 제외한 affine variety $U$에서는 직선 $\ell$에 대하여 $[\ell\cap U]\neq0$이지만 $2[\ell\cap U]=0$이다. 실제로 $H=Z(F)$, $\ell=Z(\x_0)$이라 하면 $\x_0^2/F$는 $U$ 위의 regular function이고 그 principal cycle은 $2[\ell\cap U]$이다. 
:::

[명제 8](#prop8){: data-lid="vs3a0" }의 $i_\ast$는 일반적으로 단사가 아니다. 가령 $\mathbb{P}^1$의 서로 다른 두 closed point로 이루어진 $Z$에 대하여 $A_0(Z)=\mathbb{Z}^2$이지만 $A_0(\mathbb{P}^1)=\mathbb{Z}$이고, 두 점의 차이는 $i_\ast$에 의하여 $0$으로 옮겨진다. 

## Affine bundle

Scheme $X$ 위의 *rank $n$ affine bundle*은 morphism $p:E\rightarrow X$로서, $X$의 각각의 점이 열린 근방 $U$를 가져 $U$ 위의 scheme으로서 $p^{-1}(U)\cong U\times\mathbb{A}^n$인 것이다. $p$는 relative dimension $n$의 flat morphism이고, rank $n$ vector bundle은 rank $n$ affine bundle이다. 

::: 정리 11
Rank $n$ affine bundle $p:E\rightarrow X$에 대하여 $p^\ast:A_k(X)\rightarrow A_{k+n}(E)$는 모든 $k$에 대하여 전사이다. 
:::
::: 증명
우선 문제를 $X$가 affine이고 $E=X\times\mathbb{A}^1$인 경우로 줄이자. $X$의 closed subscheme $i:Z\rightarrow X$와 그 여집합 $j:U\rightarrow X$에 대하여, $E$를 $Z$와 $U$로 제한한 $p_Z:E_Z\rightarrow Z$와 $p_U:E_U\rightarrow U$의 pullback이 전사라 하자. $E_Z\rightarrow E$를 $i'$, $E_U\rightarrow E$를 $j'$이라 하자. $\beta\in A_{k+n}(E)$에 대하여 $j'^\ast\beta=p_U^\ast\gamma$인 $\gamma\in A_k(U)$가 존재하고, [명제 8](#prop8){: data-lid="g7bik" }에 의하여 $\gamma=j^\ast\alpha$인 $\alpha\in A_k(X)$가 존재한다. 그럼 $j'^\ast(\beta-p^\ast\alpha)=0$이므로 다시 [명제 8](#prop8){: data-lid="i4y7q" }에 의하여 어떤 $\delta\in A_k(Z)$에 대하여 $\beta-p^\ast\alpha=i'_\ast p_Z^\ast\delta$이고, [명제 6](#prop6){: data-lid="61vzc" }에 의하여 이는 $p^\ast i_\ast\delta$와 같다. 즉 $p^\ast$는 전사이다. 

$X$는 Noetherian이므로 Noetherian induction에 의하여 집합으로서 $X$와 다른 모든 closed subscheme 위에서는 주장이 성립한다고 해도 된다. $U$를 $E$가 trivial이 되는 공집합이 아닌 affine open subset, $Z$를 그 여집합이라 하면 $U$에 대한 주장만 남으므로, $X$를 $U$로 바꾸어 $X$가 affine이고 $E=X\times\mathbb{A}^n$이라 해도 된다. $E\rightarrow X$는 $X\times\mathbb{A}^l\rightarrow X\times\mathbb{A}^{l-1}$ 꼴의 projection들의 합성이므로, [보조정리 4](#lem4){: data-lid="bwi9e" }에 의하여 $X=\Spec A$이고 $n=1$인 경우만 보이면 충분하다. 

이제 $(k+1)$차원 subvariety $V\subseteq X\times\mathbb{A}^1$에 대하여 $[V]$가 $p^\ast$의 image에 속함을 보이자. $p(V)$의 closure에 reduced structure를 준 것을 $i:X'\rightarrow X$라 하면, [명제 6](#prop6){: data-lid="wphm0" }에 의하여 $X'$에 대한 주장으로부터 $X$에 대한 주장을 얻으므로 $X$가 variety이고 $p(V)$가 $X$에서 조밀하다고 해도 된다. $V\subseteq X\times\mathbb{A}^1$이므로 $k\leq\dim X\leq k+1$이다. 

$\dim X=k$이면 $V=X\times\mathbb{A}^1$이므로 $[V]=p^\ast[X]$이다. 

$\dim X=k+1$이라 하자. $V$에 대응되는 prime ideal $\mathfrak{q}\subseteq A[t]$는 $\mathfrak{q}\cap A=0$을 만족하고, $V\neq X\times\mathbb{A}^1$이므로 $\mathfrak{q}\neq0$이다. $K=K(X)$라 하면 $\mathfrak{q}K[t]$는 principal ideal domain $K[t]$의 $0$이 아닌 prime ideal이므로, irreducible polynomial $r\in K[t]$에 대하여 $\mathfrak{q}K[t]=(r)$이다. $r$을 $X\times\mathbb{A}^1$ 위의 유리함수로 보고 그 principal cycle을 계산하자. $X$를 dominate하는 $(k+1)$차원 subvariety $V'\subseteq X\times\mathbb{A}^1$은 $K[t]$의 $0$이 아닌 prime ideal $\mathfrak{q}'$에 대응되고 그 generic point에서의 local ring은 $K[t]_{\mathfrak{q}'}$이다. 따라서 $\ord_V(r)=1$이고, $V'\neq V$이면 $r$은 $K[t]_{\mathfrak{q}'}$의 unit이므로 $\ord_{V'}(r)=0$이다. 즉 

$$\divisor(r)=[V]+\sum_im_i[V_i]$$

이고 여기서 $V_i$들은 $X$를 dominate하지 않는 $(k+1)$차원 subvariety이다. $p(V_i)$의 closure를 $W_i$라 하면 $\dim W_i\leq k$이고 $V_i\subseteq W_i\times\mathbb{A}^1$이므로, 차원을 비교하면 $\dim W_i=k$이고 $V_i=W_i\times\mathbb{A}^1=p^{-1}(W_i)$이다. 따라서 $A_{k+1}(X\times\mathbb{A}^1)$에서 $[V]=-\sum_im_ip^\ast[W_i]$이다. 
:::

이 정리를 $X=\Spec\mathbb{K}$에 적용하면 $\mathbb{A}^n$의 Chow group을 얻고, 여기에 [명제 8](#prop8){: data-lid="00ytz" }을 함께 사용하면 $\mathbb{A}^n$들로 분할되는 scheme의 Chow group의 generator를 얻는다. 

::: 따름정리 12
다음이 성립한다. 

1. $k\neq n$이면 $A_k(\mathbb{A}^n)=0$이고, $A_n(\mathbb{A}^n)=\mathbb{Z}[\mathbb{A}^n]$이다. 
2. Scheme $X$가 closed subset들의 sequence $\emptyset=X_{-1}\subseteq X_0\subseteq\cdots\subseteq X_m=X$를 갖고, 각각의 $X_i\setminus X_{i-1}$이 $\mathbb{A}^{n_{ij}}$와 isomorphic한 유한 개의 열린집합 $U_{ij}$의 분리합집합이라 하자. 그럼 $A_\ast(X)$는 closure들의 class $[\overline{U}_{ij}]$로 생성된다. 
:::
::: 증명
1. [정리 11](#thm11){: data-lid="ij3sc" }에 의하여 $A_{k-n}(\Spec\mathbb{K})\rightarrow A_k(\mathbb{A}^n)$은 전사이므로 첫째 주장이 성립한다. 둘째 주장은 $\mathbb{A}^n$이 $n$차원 variety이므로 성립한다. 
2. $i$에 대한 귀납법으로 $A_\ast(X_i)$가 $l\leq i$인 $[\overline{U}_{lj}]$들로 생성된다는 것을 보이자. 첫째 결과에 의하여 $A_\ast(X_i\setminus X_{i-1})$은 $[U_{ij}]$들로 생성되고, 이들은 $[\overline{U}_{ij}]\in A_\ast(X_i)$의 image이다. [명제 8](#prop8){: data-lid="4fmp3" }에 의하여 $A_\ast(X_i)$는 $[\overline{U}_{ij}]$들과 $A_\ast(X_{i-1})$의 image로 생성되므로 귀납적 가정으로부터 원하는 결과를 얻는다. 
:::

가령 $\mathbb{P}^n$의 linear subspace들의 sequence $L_0\subseteq L_1\subseteq\cdots\subseteq L_n=\mathbb{P}^n$에 대하여 $L_i\setminus L_{i-1}\cong\mathbb{A}^i$이므로 $A_k(\mathbb{P}^n)$은 $[L_k]$로 생성된다. $[L_k]$가 torsion이 아니라는 것은 다음 글에서 line bundle의 Chern class를 이용하여 증명한다. 또, vector bundle $p:E\rightarrow X$에 대해서는 $p^\ast$가 단사이기도 하다. 이는 projective bundle의 Chow group을 계산한 뒤에 증명할 것이다. 

---

**참고문헌**

**[Ful]** W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998.  
**[EH]** D. Eisenbud and J. Harris, *3264 and All That: A Second Course in Algebraic Geometry*, Cambridge University Press, 2016.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.
