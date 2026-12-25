---
title: "Differential Modules"
description: "Starting from derivations on graded algebras over a commutative ring, we define differential modules and discuss the functoriality of derivations. We then treat tensor algebras and derivations, the universal property, and the related exact sequences."
excerpt: "Differential modules, derivations on graded algebras, and the universal property"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/differential_modules
sidebar: 
    nav: "multilinear_algebra-en"

date: 2025-04-18
weight: 15
translated_at: 2026-06-01T19:30:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-24T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define differential modules. This requires a simple lemma, for which we place ourselves in the second of the two cases considered after [§Derivations, ⁋Definition 2](/en/math/multilinear_algebra/derivations#def2){: data-lid="tonzh" }. That is, we consider a commutative ring $A$, a $\Delta$-graded $A$-algebra $E$, a graded $A$-module $F$, and an $\varepsilon$-derivation $d:E \rightarrow F$. 

## Functoriality of Derivations

In addition to the above assumptions, we assume that every algebra in this section is unital and associative, and that all algebra homomorphisms are unital. 

::: Proposition 1
Let $E,F$ be two associative unital graded $A$-algebras, let $M$ be a graded $(E,E)$-bimodule, and let $N$ be a graded $(F,F)$-bimodule. Suppose that we are given a graded $A$-algebra homomorphism $\rho: E \rightarrow F$ and a graded $E$-homomorphism $\theta: M \rightarrow N$ of degree $0$ between $E$-bimodules, where $N$ is an $E$-bimodule via $\rho$. Then the following hold.

1. For any $\varepsilon$-derivation $d': F \rightarrow N$, $d'\circ\rho: E \rightarrow \rho^\ast N$ is also an $\varepsilon$-derivation of the same degree. 
2. For any $\varepsilon$-derivation $d: E \rightarrow M$, $\theta\circ d: E \rightarrow \rho^\ast N$ is also an $\varepsilon$-derivation of the same degree.
:::

This is immediate from the definition of $\rho^\ast$. In this situation $F$ also carries an $(E,E)$-bimodule structure, so it is natural to ask when $d':F \rightarrow N$ is also (left/right) $E$-linear. 

::: Proposition 2
In the situation of [Proposition 1](#prop1){: data-lid="u3lh3" }, let $d': F \rightarrow N$ be an $\varepsilon$-derivation. Then $d'$ is left (resp. right) $E$-linear if and only if $d'$ is identically $0$ on the subalgebra $\rho(E)$ of $F$. Here, if $d'$ has degree $\delta$, we say that $d'$ is left $E$-linear if $d'(\rho(e)x)=\varepsilon(\delta,\deg(e))\rho(e)d'(x)$.
:::

Now let $\Der_A(F, N)$ denote the collection of $A$-derivations from $F$ to $N$. By [Proposition 2](#prop2){: data-lid="l73b2" }, the $E$-linear derivations are exactly the derivations that vanish identically on $\rho(E)$, so they form an $A$-submodule of $\Der_A(F, N)$. We denote it by $\Der_E(F,N)$. 

Suppose further that we are given three graded $A$-algebras $E,F,G$ and graded $A$-algebra homomorphisms $\rho: E \rightarrow F$, $\sigma: F \rightarrow G$. Then for any graded $(G,G)$-bimodule $H$ and the three $A$-modules

$$\Der_E(F, \sigma^\ast H),\qquad \Der_F(G,H),\qquad\Der_E(G, H)$$

it is clear that the sequence

$$0 \rightarrow \Der_F(G, H) \rightarrow \Der_E(G,H) \rightarrow \Der_E(F, \sigma^\ast H)$$

is exact. 

For any $\Delta$-graded $A$-module $M$ and $\delta\in \Delta$, define $M[\delta]$ by

$$(M[\delta])_\mu=M_{\delta+\mu}$$

We can then form the $\Delta$-graded $A$-module $E\oplus M[\delta]$, and the formula

$$(x,y)(x',y')=(xx', yx'+\varepsilon(\delta, \deg x)xy')$$

for elements $(x,y), (x',y')$ of $E\oplus M[\delta]$ with $x\in E$ homogeneous gives $E\oplus M[\delta]$ a graded $A$-algebra structure. We call the projection map $\epsilon: E\oplus M[\delta] \rightarrow E$ the *augmentation map*; it is a graded $A$-algebra homomorphism. 

If a graded $A$-linear map $g:E \rightarrow E\oplus M[\delta]$ of degree $0$ satisfies $\epsilon\circ g=\id_E$, then by definition it must be of the form $x\mapsto (x,f(x))$ for some graded $A$-linear map $f:E \rightarrow M$ of degree $\delta$. Conversely, any $A$-linear map $f$ of degree $\delta$ defines a map $g$ satisfying the above condition. 

The following proposition is then also a simple calculation.

::: Proposition 3
A graded $A$-linear map $f: E \rightarrow M$ of degree $\delta$ is an $\varepsilon$-derivation if and only if the map $x \mapsto (x, f(x))$ from $E$ to $E \oplus M[\delta]$ is a graded $A$-algebra homomorphism.
:::

For the next section, we also need to know when the graded $A$-algebra $E\oplus M[\delta]$ defined above is associative and unital.

::: Proposition 4
In the above situation, $E \oplus M[\delta]$ is an associative unital algebra if and only if $E$ is associative and unital and the two maps $(a, x) \mapsto a \cdot x$ and $(a, x) \mapsto x \cdot a$ define an $(E, E)$-bimodule structure on $M$. In this case, $(1, 0)$ is the unity of $E \oplus M[\delta]$.
:::

## Tensor Algebra and Derivations

The exterior algebra, which was an important example in the previous post, arises in the following more general setting.

::: Proposition 5
Let $A$ be a commutative ring and $M$ an $A$-module, let $B=\T(M)$, $\S(M)$, or $\bigwedge(M)$, and let $E$ be a $(B,B)$-bimodule. Suppose that a derivation $d_0: A \rightarrow E$ and an abelian group homomorphism $d_1: M \rightarrow E$ satisfy the condition

$$d_1(ax)=ad_1(x)+d_0(a)x$$

If $B=\S(M)$, we additionally assume the condition

$$xd_1(y)+d_1(x)y=yd_1(x)+d_1(y)x$$

and if $B=\bigwedge(M)$, the condition

$$xd_1(x)+d_1(x)x=0$$

Then, regarding $B$ as a $\mathbb{Z}$-algebra, there exists a unique derivation $d$ from $B$ to $E$ such that $d\vert_A = d_0$ and $d\vert_M = d_1$.
:::
::: Proof
First, define a multiplication on the abelian group $B \oplus E$ by

$$(b, t)(b', t') = (bb', bt' + tb')$$

and regard $B \oplus E$ as an associative $\mathbb{Z}$-algebra. Via the canonical injection $t\mapsto (0,t)$, we can identify $E$ with a two-sided ideal of this $\mathbb{Z}$-algebra, and then $E^2=0$.

Define $h_0: A \rightarrow B \oplus E$ by $h_0(a) = (a, d_0(a))$. This is a (unital) ring homomorphism by [Proposition 3](#prop3){: data-lid="lmyod" }, and it makes $B \oplus E$ an $A$-algebra. With this $A$-module structure on $B\oplus E$, consider the function $h_1: M \rightarrow B\oplus E$ defined by $h_1(x) = (x, d_1(x))$. By the given condition,

$$h_1(ax) = h_0(a) h_1(x)$$

holds, so $h_1$ is an $A$-linear map from $M$ to $B\oplus E$. Therefore, by the given assumptions and the universal property of $\T(M)$, $\S(M)$, or $\bigwedge(M)$, we obtain a unique $A$-algebra homomorphism $h:B \rightarrow B\oplus E$ satisfying $h\vert_M=h_1$. One easily checks that composing $h$ with the augmentation map $B\oplus E \rightarrow B$ yields $\id_B$. Hence, again by [Proposition 3](#prop3){: data-lid="azrty" }, there exists a unique derivation $d:B \rightarrow E$ such that $h(b)=(b,\dd{(b)})$, and the desired result follows.
:::

## Universal property

In this section, every algebra is assumed to be associative and unital, and all algebra homomorphisms are assumed to be unital.

For any $A$-algebra $E$, $E\otimes_AE$ has an $(E,E)$-bimodule structure, given by multiplying by elements of $E$ on either side. The multiplication map of $E$

$$m: E\otimes_AE \rightarrow E$$

clearly preserves this $(E,E)$-bimodule structure. We can therefore consider the kernel $\mathfrak{I}$ of $m$, which is a sub-$(E,E)$-bimodule of $E\otimes_AE$. The following lemma is a simple calculation.

::: Lemma 6
The map $\delta_E: x \mapsto x \otimes 1 - 1 \otimes x$ from $E$ to $\mathfrak{I}$ is an $A$-derivation. Moreover, $\mathfrak{I}$ is generated as a left $E$-module by the image of $\delta_E$.
:::
::: Proof
The first claim follows from the calculation

$$(xy)\otimes 1-1\otimes(xy)=(x\otimes 1-1\otimes x)y+x(y\otimes 1-1\otimes y)$$

Now let $\sum_i x_i\otimes y_i$ be an arbitrary element of $\mathfrak{I}$, so that $\sum_i x_iy_i=0$. Then

$$\sum_i x_i\otimes y_i=\sum_i \left(x_i(1\otimes y_i)-(x_iy_i)\otimes 1\right)=\sum_i x_i(1\otimes y_i-y_i\otimes 1)$$

and the second claim is also immediate.
:::

From this we obtain the following universal property.

::: Proposition 7
The map $\delta_E$ of [Lemma 6](#lem6){: data-lid="ogpuq" } satisfies the following universal property. 

> For every $(E,E)$-bimodule $M$ and every $A$-derivation $d: E \rightarrow M$, there exists a unique $(E,E)$-bimodule homomorphism $f: \mathfrak{I} \rightarrow M$ such that $d=f\circ\delta_E$. 
:::
::: Proof
By [Proposition 1](#prop1){: data-lid="ntesk" }, $f \circ \delta_E$ is an $A$-derivation from $E$ to $M$ for every $(E, E)$-bimodule homomorphism $f: \mathfrak{I} \rightarrow M$.

For uniqueness, the definition of $\delta_E$ shows that

$$f(x \otimes 1 - 1 \otimes x) = \dd{x}$$

must hold. Since $\mathfrak{I}$ is uniquely generated by the image of $\delta_E$ by [Lemma 6](#lem6){: data-lid="ip4fi" }, an $f$ satisfying the given condition is unique if it exists. Moreover, by the calculation in the preceding lemma, the formula

$$f\left( \sum_i x_i \otimes y_i \right) = \sum_i x_i  f(1 \otimes y_i - y_i \otimes 1) = - \sum_i x_i  \dd{y_i}$$

must hold for any $\sum x_i \otimes y_i\in \mathfrak{I}$. To prove existence, we must therefore show that this formula gives an $(E,E)$-bimodule homomorphism. Since $(x, y) \mapsto -x \cdot \dd{y}$ is an $A$-bilinear map from $E\times E$ to $M$, it defines an $A$-linear map $g: E \otimes E \rightarrow M$ by $g(x \otimes y) = -x \cdot \dd{y}$. It then suffices to show that the restriction of $g$ is $f$ and that it preserves the $E$-bimodule structure, which is a simple calculation. 
:::

By the above proposition, we obtain a canonical $A$-module isomorphism 

$$\Hom_{(E, E)}(\mathfrak{I}, M) \rightarrow \Der_A(E, M)$$

That is, we can think of the $(E,E)$-bimodule $\mathfrak{I}$ as representing the $A$-derivations from $E$ to $M$.

If, in addition, $E$ is a *commutative* $A$-algebra, then the derivations from $E$ to $M$ are represented by an object of $\lMod{E}$. 

First consider $E\otimes_AE$. In the preceding argument, the $(E,E)$-bimodule structure on $E\otimes_AE$ was given by the formula

$$x(u\otimes v)y=(xu)\otimes(vy)$$

If $E$ is commutative, as we now assume, then $E\otimes_AE$ is a (commutative) ring, and the formula

$$x(u\otimes v)y=(xu)\otimes(vy)=(x\otimes y)(u\otimes v)$$

shows that this bimodule structure is in fact the same as the ring structure of $E\otimes_AE$. Therefore $\mathfrak{I}$ is an ideal of $E\otimes_AE$. 

Let us now assume a better situation, namely that $E$ is a *commutative* $A$-algebra. Then any $E$-module $M$ can be viewed as an $(E,E)$-bimodule. The above $(E,E)$-bimodule structure on $E\otimes_AE$ is in this case given by the multiplication of $E\otimes_AE$, so $\mathfrak{I}$, which was a sub-$(E,E)$-bimodule of $E\otimes_AE$, is now an ideal of $E\otimes_AE$. Furthermore, since the multiplication map $m$ of a ring is surjective, we obtain the canonical isomorphism

$$(E\otimes_AE)/\mathfrak{I}\cong E$$

Any $E$-module $M$ can be regarded as an $(E,E)$-bimodule by viewing its action as both a left action and a right action. We can also view the $E$-module $M$ as an $E\otimes_AE$-module via the multiplication map $m:E\otimes_AE \rightarrow E$. Then the adjunction

$$\Hom_{(E,E)}(\mathfrak{I}, M) \rightarrow \Hom_{E\otimes_AE}(\mathfrak{I}, M)$$

yields the isomorphisms

$$\Hom_{E\otimes_AE}(\mathfrak{I}, M)\cong \Hom_{(E,E)}(\mathfrak{I}, M)\cong\Der_A(E, M)$$

We now show that, furthermore, 

$$\Hom_E(\mathfrak{I}/\mathfrak{I}^2, M)\cong \Hom_{E\otimes_AE}(\mathfrak{I}, M)\cong \Hom_{(E,E)}(\mathfrak{I}, M)\cong\Der_A(E, M)$$

View $M$ as an $E\otimes_AE$-module as above. For any $z\in M$ and any generator $1\otimes x-x\otimes1$ of $\mathfrak{I}$, the commutativity of $E$ gives

$$(1\otimes x-x\otimes1)z=0$$

so $\mathfrak{I}M=0$. Therefore $\mathfrak{I}$ is contained in the annihilator of the $E\otimes_AE$-module $M$, and hence $M$ can be treated as an $(E\otimes_AE)/\mathfrak{I}$-module. If we accordingly replace the $E\otimes_AE$-module $\mathfrak{I}$ using

$$((E\otimes_AE)/\mathfrak{I})\otimes_{E\otimes_AE}\mathfrak{I}\cong\mathfrak{I}/\mathfrak{I}^2$$

we obtain the desired claim. That is, the following holds.

::: Proposition 8
Let $E$ be a commutative $A$-algebra, $m:E\otimes_AE \rightarrow E$ the multiplication map, and $\mathfrak{I}$ the kernel of $m$. Give $\mathfrak{I}/\mathfrak{I}^2$ an $E$-module structure via the canonical isomorphism

$$(E\otimes_AE)/\mathfrak{I}\cong E$$

If we define $\delta_{E/A}: E \rightarrow \mathfrak{I}/\mathfrak{I}^2$ by the formula

$$x\mapsto (x\otimes 1-1\otimes x)+\mathfrak{I}^2$$

then $\delta_{E/A}$ is an $A$-derivation and satisfies the following universal property. 

> For any $E$-module $M$ and any $A$-derivation $D:E \rightarrow M$, there exists a unique $E$-linear map $g:\mathfrak{I}/\mathfrak{I}^2 \rightarrow M$ such that $D=g\circ\delta_{E/A}$. 
:::

::: Definition 9
The $E$-module $\mathfrak{I}/\mathfrak{I}^2$ is called the ($E$-)module of *$A$-differentials*, and is denoted by $\Omega_{A}(E)$ or $\Omega_{E/A}$. We also write $d_{E/A}(x)$ for $\delta_{E/A}(x)$, or simply $\dd{x}$ when there is no danger of confusion. For each $x \in E$, we call $d_{E/A}(x)$ the *differential* of $x$.
:::

We thus obtain the canonical isomorphism

$$\Hom_E(\Omega_{E/A}, N)\cong\Der_A(E, N)$$

::: Example 10
Let $A$ be a commutative ring and $M$ an $A$-module. Then the symmetric algebra $\S(M)$ is a commutative $A$-algebra. Therefore, for any $\S(M)$-module $N$ and any $A$-derivation $D:\S(M)\rightarrow N$, there exists a unique $\S(M)$-linear map $g:\Omega_{\S(M)/A}\rightarrow N$ such that

$$D=g\circ d_{\S(M)/A}$$

Now let $D:\S(M)\rightarrow L$ be any $A$-derivation. Its restriction $D\vert_M$ to $M$ is an $A$-module homomorphism from $M$ to $L$, and [Proposition 5](#prop5){: data-lid="lt3ji" } shows that the correspondence $D\mapsto D\vert_M$ is in fact an $\S(M)$-module isomorphism. Moreover, since $L$ is an $\S(M)$-module, by [\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="pg8g9" } we have 

$$\Hom_{\S(M)}(M\otimes_A\S(M),L)\cong\Hom_A(M,L)$$

Combining these, let $D_0$ be the $A$-derivation obtained by extending the canonical homomorphism

$$M\rightarrow M\otimes_A\S(M);\qquad x\mapsto x\otimes1$$

Then any $A$-derivation $D:\S(M)\rightarrow L$ can be written as $D=h\circ D_0$ for a suitable $h\in \Hom_{\S(M)}(M\otimes_A\S(M),L)$. 

A simple calculation shows that the $\S(M)$-linear map $\Omega_{\S(M)/A}\rightarrow M\otimes_A\S(M)$ obtained from the first construction with $N=M\otimes_A\S(M)$ and the map $h$ obtained from the second with $L=\Omega_{\S(M)/A}$ are inverses of each other. Hence we have an isomorphism

$$\Omega_{\S(M)/A}\cong M\otimes_A\S(M)$$

and if we write it as $\omega:M\otimes_A\S(M)\rightarrow\Omega_{\S(M)/A}$, then $\omega(x\otimes1)=d_{\S(M)/A}(x)=\dd{x}$ for any $x\in M$. 

In particular, if $M$ is a free $A$-module of finite rank $n$, then $\S(M)$ can be identified with the polynomial algebra $A[\x_1,\ldots, \x_n]$. Under this identification the $\dd{\x_i}$ are *really* the images of the $\x_i$ under $d=d_{\S(M)/A}$, and if we express the image under $d$ of a polynomial $p\in A[\x_1,\ldots, \x_n]$ as a linear combination of the basis elements $\dd{\x_i}$ of $\Omega_{\S(M)/A}$, then the coefficients are precisely the $i$-th partial derivatives $\partial p/\partial \x_i$ of $p$. 
:::

We now prove some properties of $\Omega_{E/A}$. From now on, every ring is commutative, every algebra is associative, commutative, and unital, and every algebra homomorphism is unital.

::: Proposition 11
Suppose that we are given the commutative diagram

{% diagram Math/Multilinear_Algebra/Differential_Modules-1.svg width="6.46em" alt="change_of_base_ring-1" %}

and regard $E,E'$ as $A,A'$-algebras, respectively, via the vertical maps. Then there exists a unique $E$-linear map

$$\nu: \Omega_{E/A} \rightarrow \Omega_{E'/A'}$$

making the following diagram commute.

{% diagram Math/Multilinear_Algebra/Differential_Modules-2.svg width="11.65em" alt="change_of_base_ring-2" %}
:::
::: Proof
This is merely an appropriate use of the other universal properties that appeared in the proof of [Proposition 8](#prop8){: data-lid="5h9gb" }.
:::

It follows that $\Omega$, regarded as the correspondence taking an $A$-algebra $A \rightarrow E$ to its module of differentials $\Omega_{E/A}$, is also functorial.

Since $\Omega_{E'/A'}$ is an $E'$-module, by [\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="fznhe" } we obtain from [Proposition 11](#prop11){: data-lid="0d3dl" } the $E'$-linear map

$$\Omega_0(u):\Omega_{E/A}\otimes_E E'\rightarrow\Omega_{E'/A'}$$

and $\Omega(u)=\Omega_0(u)\circ i_E$, where $i_E$ is the canonical morphism $\Omega_{E/A}\rightarrow \Omega_{E/A}\otimes_EE'$.

Using the isomorphism

$$\Hom_E(\Omega_{E/A}, M)\cong\Der_A(E, M)$$

given by the universal property of [Proposition 8](#prop8){: data-lid="w5u4e" }, we obtain the following commutative diagram.

{% diagram Math/Multilinear_Algebra/Differential_Modules-3.svg width="29.52em" alt="change_of_base_ring-3" %}

Here the vertical map on the right is the composite of the isomorphism of [\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="mrxt7" } and the above isomorphism,

$$\Hom_{E'}(\Omega_{E/A}\otimes_EE', N) \rightarrow \Hom_E(\Omega_{E/A}, N)\rightarrow\Der_A(E, N)$$

and the horizontal map at the bottom is the map obtained from the functoriality of $\Der$:

$$\Der_{A'}(E', N) \rightarrow \Der_A(E, N);\qquad D\mapsto D\circ u$$

which we write as $C(u)$.

::: Proposition 12
Let $E' = E \otimes_AA'$, and let $\eta' : A' \rightarrow E'$ and $u : E \rightarrow E'$ be the canonical morphisms. Then the $E'$-linear map

$$\Omega_0(u) : \Omega_{E/A}\otimes_EE'\rightarrow\Omega_{E'/A'}$$

is an isomorphism.
:::
::: Proof
The vertical maps are all isomorphisms, so if we show that $C(u)$ is an isomorphism, then

$$\Hom_{E'}(\Omega_{E'/A'} , N) \rightarrow \Hom_{E'}(\Omega_{E/A}\otimes_EE',N)$$

is an isomorphism for any $N$. That is, the sequence

$$0\rightarrow\Hom_{E'}(\Omega_{E'/A'} , N) \rightarrow \Hom_{E'}(\Omega_{E/A}\otimes_EE',N)\rightarrow 0$$

is exact for any $N$. Since $\Hom$ is a left exact functor ([§Projective, Injective, and Flat Modules, ⁋Proposition 2](/en/math/multilinear_algebra/various_modules#prop2){: data-lid="mvd8r" }), exactness of this sequence for all $N$ is equivalent to exactness of the sequence

$$0 \rightarrow\Omega_{E/A}\otimes_EE'\rightarrow\Omega_{E'/A'}\rightarrow 0$$

Therefore, to prove the claim it suffices to show that $C(u)$ is bijective.

First,

$$\Hom(u, \id_N):\Hom_{A'}(E\otimes_AA', N) \rightarrow \Hom_A(E, N)$$

is an isomorphism, and since $C(u)$ is nothing but its restriction to $\Der_{A'}(E', N)$, it is clearly injective. It is not hard to prove that $C(u)$ is also surjective.
:::

In particular, consider the case where $A=A'$ and $\rho:A \rightarrow A'$ is $\id_A$, so that $u:E\rightarrow E'$ is an $A$-algebra homomorphism. Then $u$ induces, as above, an $E'$-linear homomorphism

$$\Omega_0(u): \Omega_{E/A}\otimes_EE'\rightarrow\Omega_{E'/A}$$

If we regard $E'$ as an $E$-algebra via $E\rightarrow E'$, then the resulting derivation $d_{E'/E}: E' \rightarrow\Omega_{E'/E}$ is also an $A$-derivation, so by the universal property of $\Omega_{E'/A}$ it factors as

$$E'\overset{d_{E'/A}}{\rightarrow}\Omega_{E'/A}\overset{\Omega_u}{\rightarrow}\Omega_{E'/E}$$

Again by the universal property, we have the following commutative diagram.

{% diagram Math/Multilinear_Algebra/Differential_Modules-4.svg width="25.24em" alt="change_of_base_ring-4" %}

We now introduce two frequently used exact sequences.

::: Proposition 13
The sequence of $E'$-modules

$$\Omega_{E/A}\otimes_EE'\overset{\Omega_0(u)}{\rightarrow}\Omega_{E'/A}\overset{\Omega_u}{\rightarrow}\Omega_{E'/E}\rightarrow0$$

is exact.
:::
::: Proof
Again, since $\Hom$ is a left exact functor ([§Projective, Injective, and Flat Modules, ⁋Proposition 2](/en/math/multilinear_algebra/various_modules#prop2){: data-lid="54shr" }), it suffices to show that the sequence

$$0 \rightarrow \Hom_{E'}(\Omega_{E'/E},N) \rightarrow \Hom_{E'}(\Omega_{E'/A}, N) \rightarrow \Hom_{E'}(\Omega_{E/A}\otimes_EE',N)$$

is exact for any $E'$-module $N$. By the commutative diagrams before and after [Proposition 12](#prop12){: data-lid="gergw" }, we can convert this into the sequence of modules of derivations

$$0 \rightarrow \Der_E(E', N) \rightarrow \Der_A(E', N) \rightarrow \Der_A(E, N)$$

and we showed immediately after [Proposition 2](#prop2){: data-lid="psha7" } that this is exact.
:::

Now consider the case where $u:E \rightarrow E'$ is surjective, so that $E'\cong E/\mathfrak{I}$ for $\mathfrak{I}=\ker u$. Let $d'$ be the restriction of the canonical derivation $d=d_{E/A}$ to $\mathfrak{I}$

$$\mathfrak{I}\overset{d\vert_{\mathfrak{I}}}{\rightarrow}\Omega_{E/A}\overset{i_E}{\rightarrow}\Omega_{E/A}\otimes_EE'$$

Then for any $x,y\in \mathfrak{I}$ we have

$$d'(xy)=\dd{(xy)}\otimes1=\dd{y}\otimes u(x)+\dd{x}\otimes u(y)=0$$

so the $E$-linear map

$$\overline{d}:\mathfrak{I}/\mathfrak{I}^2\rightarrow\Omega_{E/A}\otimes_EE'$$

is well defined. Moreover, since $\mathfrak{I}$ annihilates $\mathfrak{I}/\mathfrak{I}^2$, $\overline{d}$ is an $E'=E/\mathfrak{I}$-linear map.

::: Proposition 14
In the above situation, the sequence of $E'$-linear maps

$$\mathfrak{I}/\mathfrak{I}^2\overset{\overline{d}}{\rightarrow}\Omega_{E/A}\otimes_EE'\overset{\Omega_0(u)}{\rightarrow}\Omega_{E'/A}\rightarrow0$$

is exact.
:::
::: Proof
In the notation of the preceding argument, we can identify $\Omega_{E/A}\otimes_EE'$ with $\Omega_{E/A}/\mathfrak{I}\Omega_{E/A}$. Under this identification, the image of $\overline{d}$ is the image of $\dd{(\mathfrak{I})}\subseteq\Omega_{E/A}$ in the quotient module $\Omega_{E/A}/\mathfrak{I}\Omega_{E/A}$. Therefore, letting $I$ be the $A$-submodule of $\Omega_{E/A}$ generated by $\mathfrak{I}\Omega_{E/A}$ and $\dd{(\mathfrak{I})}$, we obtain the isomorphism

$$\frac{\Omega_{E/A}\otimes_EE'}{\im(\overline{d})}\cong\frac{\Omega_{E/A}}{I}$$

For any $E'$-module $N$, $\Der_A(E',N)$ consists of the elements of $\Der_A(E,N)$ that vanish on $\mathfrak{I}$. These correspond to the elements of $\Hom_E(\Omega_{E/A},N)$ that send $I$ to $0$, that is, to the elements of $\Hom_{E'}(\Omega_{E/A}/I,N)$. Hence the map $\Omega_{E/A}/I\rightarrow\Omega_{E'/A}$ induced by $\Omega_0(u)$ is an isomorphism, and the desired result follows.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
