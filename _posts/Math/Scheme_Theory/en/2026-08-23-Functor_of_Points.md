---
title: "Functor of Points"
description: "We develop the viewpoint of regarding a scheme as its functor of points, in the language of the Yoneda lemma and representable functors, and examine key functors such as affine space, projective space, Grassmannians, and fiber products."
excerpt: "The Yoneda lemma and representability, fiber products of schemes"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/functor_of_points
sidebar: 
    nav: "scheme_theory-en"

date: 2026-08-23
weight: 26
translated_at: 2026-09-02T05:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-30T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now begin preparing to extend the language of schemes further. For this we need the functor of points perspective, which we encountered in [§Morphisms of Schemes, ⁋Definition 6](/en/math/scheme_theory/morphism_of_schemes#def6){: data-lid="uk09p" }. This was already defined in [§Morphisms of Schemes, ⁋Definition 9](/en/math/scheme_theory/morphism_of_schemes#def9){: data-lid="180o4" }: to study a scheme $X$, one looks at the $T$-points of $X$ for all possible test schemes $T$. That is, one considers the functor

$$h_X=\Hom_\Sch(-,X): \Sch^\op \rightarrow \Set$$

Our first goal is to confirm, via the Yoneda lemma, that this functor determines $X$ up to isomorphism, and to see how this functorial perspective provides a natural language for affine space, projective space, Grassmannians, fiber products, and the like.

Before starting in earnest, let us fix notation. For each scheme $T$, we write $X(T)$ for $h_X(T)=\Hom_\Sch(T,X)$, and for a scheme morphism $\tau: T' \rightarrow T$, the map $h_X(\tau): X(T) \rightarrow X(T')$ is given by composition, $h_X(\tau)(\psi)=\psi\circ \tau$. In particular, when $T=\Spec A$, we write $X(\Spec A)$ simply as $X(A)$, and as defined above, an element of the set $X(T)$ is also called a *$T$-valued point*. In these terms, $X(\tau)$ pulls back a $T$-point of $X$ along $\tau$ to a $T'$-point.

This construction is also functorial in $X$. Given a scheme morphism $\varphi: X\rightarrow Y$ and a fixed test scheme $T$, composition gives a well-defined map

$$h_\varphi(T): X(T) \rightarrow Y(T);\qquad \psi\mapsto \varphi\circ \psi$$

and for any $\tau: T' \rightarrow T$, we have $h_\varphi(T')\circ h_X(\tau)=h_Y(\tau)\circ h_\varphi(T)$. That is, $\varphi$ induces a natural transformation $h_\varphi: h_X \rightarrow h_Y$, so $X\mapsto h_X$ defines a functor

$$h_{(-)}:\Sch \rightarrow \Fun(\Sch^\op, \Set)$$

Everything here remains valid if we work with $\Sch_{/S}$ instead, but in this post we stay in $\Sch$ for convenience.

## The Yoneda Lemma and Representability

We now show that the functor of points $h_X$ defined by $X$ does carry enough scheme-theoretic information about $X$. This is essentially covered already in category theory, so we give only a brief review.

The categorical foundation of the functor of points perspective is, of course, the Yoneda lemma and representability. Applying [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="6fw8b" } with $\mathcal{A}=\Sch$, we see that the functor $h_{(-)}:\Sch \rightarrow \Fun(\Sch^\op, \Set)$ is fully faithful. This shows that a scheme $X$ is uniquely determined up to isomorphism by $h_X$, and that a scheme morphism is exactly the same data as a natural transformation between functors of points.

As we saw above, a scheme morphism $\varphi:X\rightarrow Y$ sends a $T$-point $\psi:T\rightarrow X$ to the composition $\varphi\circ\psi:T\rightarrow Y$. In this way, $\varphi$ gives maps $X(T)\rightarrow Y(T)$ that are compatible across all test schemes. The key observation is that this also works in reverse. Suppose we are given a collection of such compatible maps $\alpha_T:X(T)\rightarrow Y(T)$. The image $\alpha_X(\id_X)$ of the identity morphism $\id_X:X\rightarrow X$ under $\alpha_X$ is an $X$-point of $Y$, that is, a scheme morphism $f:X\rightarrow Y$. By naturality, for any $\psi:T\rightarrow X$ we have $\alpha_T(\psi)=f\circ\psi$, so the maps on all other $T$-points are forced to be composition with $f$. In other words, a natural transformation between functors of points is exactly the same data as a single scheme morphism.

It follows that a presheaf $F:\Sch^\op\rightarrow\Set$ arises as the functor of points of some scheme precisely when $F$ is a representable functor. ([\[Category Theory\] §Representable Functors, ⁋Definition 1](/en/math/category_theory/representable_functors#def1){: data-lid="1t27g" }) An isomorphism $F\cong h_X$ provides a universal element on $X$, corresponding to $\id_X$ in $h_X(X)$, and any scheme morphism $f:T\rightarrow X$ pulls this back to $T$ to give an element of $F(T)$. This is the same mechanism as in [\[Algebraic Topology\] §Classifying Spaces, ⁋Theorem 8](/en/math/algebraic_topology/classifying_spaces#thm8){: data-lid="xkuvx" }, where a classifying map $f:B\rightarrow \B G$ pulls back the universal bundle to give a principal $G$-bundle on $B$. The difference is that here we have the scheme morphism $f:T\rightarrow X$ itself instead of a homotopy class.

## Affine Space and Projective Space as Functors

We now examine geometric objects we already know from this perspective. The starting point is, of course, affine space and projective space.

::: Proposition 1
For the affine line $\mathbb{A}^1=\Spec \mathbb{Z}[\x]$ over $\mathbb{Z}$ and an arbitrary scheme $T$, the set of $T$-points of $\mathbb{A}^1$ is given by

$$\mathbb{A}^1(T)\cong \Gamma(T, \mathcal{O}_T)=\mathcal{O}_T(T)$$

and this correspondence is natural in $T$.
:::
::: Proof
In the adjunction

$$\Hom_\Sch(T, \Spec A)\cong \Hom_\cRing(A, \Gamma(T, \mathcal{O}_T))$$

which we saw in [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="ywqn7" }, set $A=\mathbb{Z}[\x]$. Since the ring $\mathbb{Z}[\x]$ is a free object in $\cRing$, giving a ring homomorphism $\mathbb{Z}[\x] \rightarrow \Gamma(T, \mathcal{O}_T)$ amounts to freely choosing the image $\x\mapsto a$ of the generator $\x$, that is, to choosing an element $a\in \Gamma(T, \mathcal{O}_T)$. Therefore

$$\mathbb{A}^1(T)=\Hom_\Sch(T, \Spec \mathbb{Z}[\x])\cong \Hom_\cRing(\mathbb{Z}[\x], \Gamma(T, \mathcal{O}_T))\cong \Gamma(T, \mathcal{O}_T)$$

Naturality means that for any $\tau: T' \rightarrow T$, the restriction map $\Gamma(T, \mathcal{O}_T) \rightarrow \Gamma(T', \mathcal{O}_{T'})$ commutes with the correspondence above, and this follows from the naturality of the adjunction.
:::

In the language of the previous section, $\mathbb{A}^1$ represents the global section functor $T\mapsto\Gamma(T,\mathcal{O}_T)$. The universal element corresponds to the identity morphism $\id_{\mathbb{A}^1}$ in $h_{\mathbb{A}^1}(\mathbb{A}^1)=\Hom_\Sch(\mathbb{A}^1,\mathbb{A}^1)$, and following the correspondence of [Proposition 1](#prop1){: data-lid="ylmcb" }, we see that it corresponds to $\x$ in $\Gamma(\mathbb{A}^1,\mathcal{O}_{\mathbb{A}^1})=\mathbb{Z}[\x]$.

Now any scheme morphism $f:T\rightarrow\mathbb{A}^1$ defines a (global) regular function $f^\ast \x$ on $T$ via the pullback map $f^\ast:\Gamma(\mathbb{A}^1,\mathcal{O}_{\mathbb{A}^1})\rightarrow\Gamma(T,\mathcal{O}_T)$. Conversely, given any global regular function $a\in\Gamma(T,\mathcal{O}_T)$, the assignment $\x\mapsto a$ determines a ring homomorphism $\mathbb{Z}[\x]\rightarrow\Gamma(T,\mathcal{O}_T)$, which in turn gives a unique scheme morphism $f:T\rightarrow\mathbb{A}^1$, and this $f$ satisfies $f^\ast\x=a$. Generalizing this to $n$ generators, we obtain the following.

::: Proposition 2
For the affine $n$-space $\mathbb{A}^n=\Spec \mathbb{Z}[\x_1,\ldots, \x_n]$ over $\mathbb{Z}$, there exists a natural bijection

$$\mathbb{A}^n(T)\cong \Gamma(T, \mathcal{O}_T)^n$$

That is, a $T$-point of $\mathbb{A}^n$ is an ordered tuple of $n$ regular functions on $T$.
:::
::: Proof
Just as in the proof of [Proposition 1](#prop1){: data-lid="sdmh0" }, giving a ring homomorphism out of the free ring $\mathbb{Z}[\x_1,\ldots, \x_n]$ amounts to freely choosing the image $a_i\in \Gamma(T, \mathcal{O}_T)$ of each generator $\x_i$, so we obtain

$$\mathbb{A}^n(T)\cong \Hom_\cRing(\mathbb{Z}[\x_1,\ldots, \x_n], \Gamma(T, \mathcal{O}_T))\cong \Gamma(T, \mathcal{O}_T)^n$$

:::

In particular, when $T=\Spec A$, we have $\mathbb{A}^n(A)\cong A^n$, which agrees exactly with classical intuition: an $A$-point of affine $n$-space is given by $n$ coordinates in $A$. More generally, if $T$ is not affine, $\Gamma(T,\mathcal{O}_T)$ can be richer, so $\mathbb{A}^n(T)$ also carries more information than classical coordinates. If we take only the units in the global section functor, we obtain the following functor.

::: Proposition 3
For $\mathbb{G}_m=\Spec \mathbb{Z}[\t, \t^{-1}]$, there exists a natural bijection

$$\mathbb{G}_m(T)\cong \Gamma(T, \mathcal{O}_T)^\times$$

Here $\Gamma(T, \mathcal{O}_T)^\times$ is the group of units of the ring $\Gamma(T, \mathcal{O}_T)$.
:::
::: Proof
Since $\mathbb{Z}[\t, \t^{-1}]=\mathbb{Z}[\t]_\t$, ring homomorphisms $\mathbb{Z}[\t, \t^{-1}] \rightarrow \Gamma(T, \mathcal{O}_T)$ are in bijection with those for which the image $a$ of $\t$ is invertible. Indeed, by the universal property of localization, ring homomorphisms out of $\mathbb{Z}[\t]_\t$ correspond exactly to the ring homomorphisms $\mathbb{Z}[\t] \rightarrow \Gamma(T, \mathcal{O}_T)$ that send $\t$ to an invertible element, and as we saw in [Proposition 1](#prop1){: data-lid="92m37" }, this amounts to choosing a unit $a\in \Gamma(T, \mathcal{O}_T)^\times$.
:::

Using this, one can obtain projective space from affine space. Let $U$ be the open subscheme of $\mathbb{A}^{n+1}$ obtained by removing the origin. First, define the scheme morphism

$$\mu:\mathbb{G}_m\times\mathbb{A}^{n+1}\rightarrow\mathbb{A}^{n+1}$$

by

$$\mathbb{Z}[\x_0,\ldots,\x_n]\rightarrow\mathbb{Z}[\t,\t^{-1},\x_0,\ldots,\x_n];\qquad \x_i\mapsto\t\x_i$$

This is the scalar multiplication action of $\mathbb{G}_m$, and it restricts to $U$. Classically, projective space was thought of as the quotient $U/\mathbb{G}_m$ by this action.

Since $\mathbb{G}_m(T)=\Gamma(T,\mathcal{O}_T)^\times$ by [Proposition 3](#prop3){: data-lid="aajmy" }, on $T$-points this action can be thought of as an invertible function $u$ acting on a tuple $(a_0,\ldots,a_n)\in U(T)$ by

$$u\cdot(a_0,\ldots,a_n)=(ua_0,\ldots,ua_n)$$

Here the $a_i$ are functions on $T$ such that the tuple $(a_0(t),\ldots, a_n(t))$ is not the zero vector at any point $t$ of $T$.

One would naturally expect that $\mathbb{P}^n(T)=U(T)/\mathbb{G}_m(T)$, but this does not hold. For such a tuple $(a_0,\ldots, a_n)\in U(T)$, the loci

$$T_i=\{t\in T\mid \text{$a_i(t)$ invertible}\}$$

are open subschemes of $T$, and the ratios $a_j/a_i$ are always defined on $T_i$, so we can define morphisms $T_i\rightarrow D_+(\x_i)$ by

$$\mathbb{Z}[\x_0/\x_i,\ldots, \x_n/\x_i]\rightarrow \Gamma(T_i, \mathcal{O}_T);\qquad \x_j/\x_i\mapsto a_j/a_i$$

These agree on overlaps and glue into a single morphism $T\rightarrow\mathbb{P}^n$. Moreover, since the $\mathbb{G}_m(T)$-action does not change the ratios $a_j/a_i$, it is natural that we obtain a correspondence $U(T)/\mathbb{G}_m(T)\rightarrow\mathbb{P}^n(T)$.

The problem is that this correspondence is not surjective in general, because when the image of $\psi: T \rightarrow \mathbb{P}^n$ meets several charts of $\mathbb{P}^n$, the choice of homogeneous coordinates may differ from chart to chart. Concretely, given a morphism $\psi:T\rightarrow\mathbb{P}^n$, the $V_i=\psi^{-1}(D_+(\x_i))$ form an open cover of $T$, and on each $V_i$ we have the tuple normalized so that the $i$-th coordinate is $1$,

$$a^{(i)}=(\psi^\ast(\x_0/\x_i),\ldots, \psi^\ast(\x_n/\x_i))\in U(V_i)$$

and the transition relation between two different charts is given by

$$a^{(i)}=\psi^\ast(\x_j/\x_i)\cdot a^{(j)}$$

Here the factor $\psi^\ast(\x_j/\x_i)$ is an invertible function defined only on $V_i\cap V_j$, whereas the factor considered above when gluing the $T_i$ came from $\mathbb{G}_m(T)$, that is, it was a global scaling factor. Simply setting $\mathbb{P}^n(T)=U(T)/\mathbb{G}_m(T)$ therefore misses such $T$-points.

Fortunately, we already have a familiar device for recording scaling factors locally, namely a line bundle on $T$. In the line bundle $\mathcal{L}$ obtained in this way, the coordinates of the local tuples combine into $n+1$ global sections $s_0,\ldots, s_n\in \Gamma(T, \mathcal{L})$, and the fact that the $i$-th coordinate of $a^{(i)}$ was $1$ means that $s_i$ generates $\mathcal{L}$ on $V_i$. For these ratios to be well-defined, we must require the following condition.

::: Definition 4
Let $\mathcal{L}$ be a line bundle on a scheme $T$. Sections $s_0,\ldots, s_n\in \Gamma(T, \mathcal{L})$ are called *globally generating sections* of $\mathcal{L}$ if at each point $t\in T$, the stalk $\mathcal{L}_t$ is generated by the germs $(s_0)_t,\ldots, (s_n)_t$ as an $\mathcal{O}_{T,t}$-module. Two such data $(\mathcal{L}, s_0,\ldots, s_n)$ and $(\mathcal{L}', s_0',\ldots, s_n')$ are said to be *isomorphic* if there exists an $\mathcal{O}_T$-module isomorphism $\theta:\mathcal{L} \rightarrow \mathcal{L}'$ such that $\theta(s_i)=s_i'$ for each $i$.
:::

This isomorphism condition records the scaling of homogeneous coordinates. In particular, when $\mathcal{L}=\mathcal{O}_T$, the only automorphisms of $\mathcal{O}_T$ are multiplications by invertible functions $u\in\Gamma(T,\mathcal{O}_T)^\times$. Hence $(\mathcal{O}_T,s_0,\ldots,s_n)$ and $(\mathcal{O}_T,us_0,\ldots,us_n)$ are isomorphic data.

With this definition, the functor of points of $\mathbb{P}^n$ has the following clean description.

::: Theorem 5
For the projective space $\mathbb{P}^n=\Proj \mathbb{Z}[\x_0,\ldots, \x_n]$ over $\mathbb{Z}$, $\mathbb{P}^n(T)$ is naturally in bijection with the isomorphism classes of data $(\mathcal{L}, s_0,\ldots, s_n)$ consisting of a line bundle $\mathcal{L}$ on $T$ and its globally generating sections $s_0,\ldots, s_n\in \Gamma(T, \mathcal{L})$.
:::
::: Proof
Suppose a morphism $\psi: T \rightarrow \mathbb{P}^n$ is given. The twisting sheaf $\mathcal{O}_{\mathbb{P}^n}(1)$ on $\mathbb{P}^n$ is a line bundle, and its global sections $\x_0,\ldots, \x_n$ are globally generating sections, so by pulling back we obtain a line bundle $\mathcal{L}=\psi^\ast \mathcal{O}_{\mathbb{P}^n}(1)$ on $T$ and sections $s_i=\psi^\ast \x_i$. Since pullback preserves the property of being globally generating sections, $(\mathcal{L}, s_0,\ldots, s_n)$ is a datum of the above form.

Conversely, suppose a line bundle $\mathcal{L}$ on $T$ and its globally generating sections $s_0,\ldots, s_n$ are given. For each $i$, the locus $T_{s_i}=\{t\in T\mid (s_i)_t \text{ generates } \mathcal{L}_t\}$ where the section $s_i$ generates $\mathcal{L}$ is open, and since the sections globally generate $\mathcal{L}$, the collection $\{T_{s_i}\}_{i=0}^n$ forms an open cover of $T$. On $T_{s_i}$, the section $s_i$ gives a trivialization of $\mathcal{L}\vert_{T_{s_i}}$, so for each $j$, the element $s_j/s_i\in \Gamma(T_{s_i}, \mathcal{O}_T)$ is well-defined. We can thus define $T_{s_i} \rightarrow D_+(\x_i)$ in the same manner as in [§Morphisms of Schemes, ⁋Example 5](/en/math/scheme_theory/morphism_of_schemes#ex5){: data-lid="teunl" }, and checking the gluing conditions on intersections, we obtain a morphism $\psi: T \rightarrow \mathbb{P}^n$.

That these two constructions are inverse to each other and that isomorphic data give the same morphism follows from the fact that transporting $(\mathcal{L}, s_0,\ldots, s_n)$ as a whole by an $\mathcal{O}_T$-module isomorphism does not change the $s_j/s_i$ and therefore gives the same gluing data. Naturality means that for $\tau: T' \rightarrow T$, pulling back the above data coincides with composing the morphism.
:::

For a concrete example, let us use this language to revisit the $\mathbb{K}[\epsilon]/(\epsilon^2)$-points of $\mathbb{P}^n_\mathbb{K}$ from [§From Varieties to Schemes, ⁋Example 5](/en/math/scheme_theory/from_varieties_to_schemes#ex5){: data-lid="3hqj1" }. The test scheme is a one-point space, so the only line bundle on it is the trivial one. Once we fix a trivialization, we have $\Gamma(T,\mathcal{L})\cong\Gamma(T,\mathcal{O}_T)=A$, so choosing a section of the line bundle amounts to choosing an element of $A$. Since the stalk at the unique point of $\Spec A$ is $A$ itself, the sections are globally generating if and only if some $a_i$ is invertible, which is precisely the condition $(a_0,\ldots, a_n)\in U(A)$.

To see how [Theorem 5](#thm5){: data-lid="gpxh3" } works here, let us examine the isomorphism classes. Since the automorphisms of $\mathcal{O}_T$ are now just multiplications by elements of $A^\times$, two tuples give the same $A$-point if and only if they differ by a factor in $A^\times$. Therefore

$$\mathbb{P}^n(A)=U(A)/A^\times$$

where $U(A)$ consists of the $(n+1)$-tuples $(a_0, \ldots, a_n)$ with coordinates in $A$, at least one of which is invertible, and $A^\times$ acts by multiplying all components by an element of $A^\times$.

Now let $V=\mathbb{K}^{n+1}$, and write an element of $U(A)$ in the form $a=b+\epsilon c$. Consider the map

$$\widetilde{\rho}: U(A)\rightarrow \mathbb{P}^n(\mathbb{K});\qquad b+\epsilon c\mapsto [b]$$

Intuitively, this map forgets the direction of the tangent vector and remembers only its base point. For $u=\lambda+\epsilon\mu\in A^\times$ with $\lambda\in\mathbb{K}^\times$, $\mu\in\mathbb{K}$, the $A^\times$-action on $U(A)$ is

$$u(b+\epsilon c)=\lambda b+\epsilon(\lambda c+\mu b)$$

so $\widetilde{\rho}$ descends to $\rho: \mathbb{P}^n(A)\rightarrow \mathbb{P}^n(\mathbb{K})$.

This $\rho$ is in fact the map induced functorially from the ring homomorphism

$$q:A\rightarrow\mathbb{K};\qquad \epsilon\mapsto0$$

That is, if $\iota:\Spec\mathbb{K}\rightarrow\Spec A$ is the morphism corresponding to this ring homomorphism, one can check that the induced map, which sends an $A$-point $\psi:\Spec A\rightarrow\mathbb{P}^n$ to the composition $\psi\circ\iota$, agrees exactly with the $\rho$ defined above.

Therefore $\rho^{-1}(\ell)$ is the set of $A$-points that become $\ell$ when restricted along $\Spec\mathbb{K}\rightarrow\Spec A$. Let us compute this directly. Given a class $[b+\epsilon c]\in\rho^{-1}(\ell)$, we have $\ell=\mathbb{K}b\subseteq V$, and from this $A$-point we can define the $\mathbb{K}$-linear map

$$\phi:\ell\rightarrow V/\ell,\qquad \phi(b)=c+\ell$$

This does not depend on the choice of representative. Indeed, by the earlier computation, any element in the same class as $b+\epsilon c$ is of the form $\lambda b+\epsilon(\lambda c+\mu b)$, and the map $\phi$ defined from it sends $\lambda b$ to

$$(\lambda c+\mu b)+\ell=\lambda(c+\ell)$$

Conversely, suppose we are given a one-dimensional subspace $\ell\subseteq V$ and a linear map $\phi:\ell\rightarrow V/\ell$. Choosing a nonzero $b\in\ell$ and a lift $c\in V$ of $\phi(b)$, we obtain $b+\epsilon c\in U(A)$. First, its class does not depend on the lift of $b$: if we choose another lift $c'=c+\mu b$, then

$$b+\epsilon c'=(1+\epsilon\mu)(b+\epsilon c)$$

which belongs to the same $A^\times$-class. Similarly, if we choose another basis $b'=\lambda b$ and its lift $c'=\lambda c+\mu b$, then

$$b'+\epsilon c'=(\lambda+\epsilon\mu)(b+\epsilon c)$$

so we obtain an $A^\times$-class that does not depend on any choices. One can check that this is inverse to the construction above, and therefore we obtain the isomorphism

$$\mathbb{P}^n(A)\cong\{(\ell,\phi)\mid \ell\in \mathbb{P}^n(\mathbb{K}),\ \phi\in \Hom_\mathbb{K}(\ell, V/\ell)\}$$

That is, $\mathbb{P}^n(A)$ is the collection of tangent vectors at all points of $\mathbb{P}^n$, and since $\rho$ keeps only the base point, $\rho^{-1}(\ell)$ is the tangent space $T_\ell\mathbb{P}^n$ of $\mathbb{P}^n$ at $\ell$. More generally, for an arbitrary $\mathbb{K}$-scheme $X$, the set $X(A)$ collects the tangent spaces at all $\mathbb{K}$-points.

::: Example 6
We now take a concrete look at the functor defined by projective space. First, the line bundle $\mathcal{L}$ and the globally generating sections $s_0,\ldots, s_n$ representing an element of $\mathbb{P}^n(T)$ can be rewritten as a surjection

$$\mathcal{O}_T^{\oplus n+1}\twoheadrightarrow \mathcal{L};\qquad e_i\mapsto s_i$$

We define an isomorphism between such surjections by the diagram

{% diagram Math/Scheme_Theory/Functor_of_Points-1.svg width="11.53em" alt="isomorphic_surjections" %}

and consider the functor $F_{n+1}$ that assigns to $T\in\Sch$ the set of these isomorphism classes. On morphisms, the functor is given by pulling back the surjection along $\tau:T'\rightarrow T$ to

$$\mathcal{O}_{T'}^{\oplus n+1}\twoheadrightarrow\tau^\ast\mathcal{L}$$

This defines a contravariant functor

$$F_{n+1}:\Sch^\op\rightarrow\Set$$

From this perspective, [Theorem 5](#thm5){: data-lid="3kjbs" } states that for every scheme $T$, there exists a natural bijection

$$\mathbb{P}^n(T)\cong F_{n+1}(T)$$

so projective space $\mathbb{P}^n$ represents this functor. By [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="9iuch" }, the universal element corresponding to $\id_{\mathbb{P}^n}$ is the quotient bundle on $\mathbb{P}^n$

$$\mathcal{O}_{\mathbb{P}^n}^{\oplus n+1}\twoheadrightarrow\mathcal{O}_{\mathbb{P}^n}(1)$$

and any $T$-point pulls this universal quotient back to $T$ to give a rank $1$ quotient.

The Grassmannian is obtained by replacing the rank $1$ target in the above functor with a rank $k$ target. That is, for integers $0<k<n$, we associate to a scheme $T$ the set

$$F_{k,n}(T)=\left\{\mathcal{O}_T^n\twoheadrightarrow\mathcal{Q}\mid \mathcal{Q}\text{ is locally free of rank }k\right\}\big/\cong$$

and to a morphism $\tau:T'\rightarrow T$ we associate the pullback. The scheme representing this contravariant functor is denoted by $\Gr(k,n)$, so for every scheme $T$ there exists a natural bijection

$$\Gr(k,n)(T)\cong F_{k,n}(T)$$

When $T=\Spec\mathbb{K}$, an element of $F_{k,n}(T)$ is a rank $k$ quotient space $\mathbb{K}^n\twoheadrightarrow Q$. This is uniquely determined by its kernel, an $(n-k)$-dimensional subspace $\bar{S}\subseteq\mathbb{K}^n$, so $\Gr(k,n)(\mathbb{K})$ coincides with the set of such subspaces. In the convention of [\[Algebraic Varieties\] §Grassmann Varieties, ⁋Definition 1](/en/math/algebraic_varieties/grassmannians#def1){: data-lid="9ni8t" }, which classifies subspaces directly, this set is denoted $\Gr(n-k,n)$. In particular, when $k=1$, the functor classifies rank $1$ quotients, so we recover the $\mathbb{P}^{n-1}$ of [Theorem 5](#thm5){: data-lid="hdz1p" }.

:::

Showing that a functor defined in this way is representable is the starting point of moduli theory. For the Grassmannian, one can construct the representing scheme and the universal quotient using the fact that the quotient bundle is given by matrix data over the standard affine charts.

## Fiber Products from the Functorial Perspective

The functor of points perspective fits well with the fiber product defined in [§Fiber Products, ⁋Definition 1](/en/math/scheme_theory/fiber_products#def1){: data-lid="gyhpj" }. The universal property of the fiber product $X\times_S Y$ tells us directly, at the level of functors, how its $T$-points are determined for any test scheme $T$.

::: Proposition 7
Let $X \rightarrow S$ and $Y \rightarrow S$ be scheme morphisms. Then for any scheme $T$, there exists a natural bijection

$$(X\times_S Y)(T)\cong X(T)\times_{S(T)} Y(T)$$

Here the right-hand side is the fiber product in $\Set$, that is, the set of pairs in $X(T)\times Y(T)$ whose images under $X(T) \rightarrow S(T)$ and $Y(T) \rightarrow S(T)$ agree.
:::
::: Proof
The universal property of [§Fiber Products, ⁋Definition 1](/en/math/scheme_theory/fiber_products#def1){: data-lid="dbcz8" } means that a morphism from $T$ to $X\times_S Y$ corresponds uniquely to a pair consisting of $\psi_X: T \rightarrow X$ and $\psi_Y: T \rightarrow Y$ whose compositions to $S$ agree, that is, such that $\psi_X$ and $\psi_Y$ map to the same $S$-point under $X(T) \rightarrow S(T)$ and $Y(T) \rightarrow S(T)$. In the language of sets,

$$(X\times_S Y)(T)\cong \{(\psi_X, \psi_Y)\in X(T)\times Y(T)\mid \psi_X, \psi_Y \text{ map to the same element of } S(T)\}=X(T)\times_{S(T)} Y(T)$$

Naturality means that the pullbacks of both sides along $\tau: T' \rightarrow T$ agree, and this follows from the naturality of the universal property.
:::

[Proposition 7](#prop7){: data-lid="p5afj" } lets us interpret the fiber product as the operation of taking fiber products *pointwise* at the level of functors. From this perspective, the existence proof of [§Fiber Products, ⁋Theorem 8](/en/math/scheme_theory/fiber_products#thm8){: data-lid="z780l" } amounts to showing that the functor $T\mapsto X(T)\times_{S(T)} Y(T)$, which is trivially defined pointwise, is representable. In particular, for the product $X\times Y=X\times_{\Spec \mathbb{Z}} Y$, one simply has $(X\times Y)(T)\cong X(T)\times Y(T)$.

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).  

---
