---
title: "Line Bundles and Vector Bundles"
description: "We define line bundles and vector bundles on a variety and explain the cocycle condition. We also discuss the correspondence between divisors and line bundles, pullbacks, and tautological bundles."
excerpt: "The cocycle condition for line bundles and their correspondence with divisors"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/line_bundles
sidebar:
    nav: "algebraic_varieties-en"


date: 2026-03-25
weight: 10
translated_at: 2026-08-18T22:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-24T07:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post we defined divisors on a variety $X$ and saw that their linear equivalence classes form $\Cl(X)$. However, not every divisor arises from the zeros and poles of a rational function. For instance, since $\Cl(\mathbb{P}^n) \cong \mathbb{Z}$ ([§Divisors, ⁋Example 11](/en/math/algebraic_varieties/divisors#ex11){: data-lid="2pye9" }), a general divisor $dH$ on $\mathbb{P}^n$ arises as the zero set of some homogeneous polynomial only when $d \ge 0$.

To overcome this restriction we introduce *line bundles*. A line bundle $\mathcal{L}$ is a geometric object that assigns a one-dimensional vector space to each point $p \in X$, and a section $s$ of $\mathcal{L}$ naturally defines a divisor $\divisor(s)$. From this viewpoint, we can construct for any divisor $D$ a line bundle $\mathcal{O}_X(D)$ whose nonzero sections correspond to the effective divisors linearly equivalent to $D$. In other words, line bundles free divisors from the constraint of being the zeros or poles of a function and let us treat them in their own right.

## Definition of Line Bundle

Line bundles, and more generally the vector bundles that we introduce later in this post, are defined in the same way as in differential geometry and other fields. ([\[Manifolds\] §Tangent and Cotangent Bundles, ⁋Definition 1](/en/math/manifolds/tangent_and_cotangent_bundles#def1){: data-lid="qrl56" } or [\[Algebraic Topology\] §Stiefel-Whitney Characteristic Classes, ⁋Definition 2](/en/math/algebraic_topology/stiefel_whitney_classes#def2){: data-lid="u3jt3" }, etc.)

::: Definition 1
A *line bundle* $\mathcal{L}$ on a variety $X$ consists of the following data.

1. A projection $\pi: \mathcal{L} \rightarrow X$.
2. An open cover $\{U_i\}$ of $X$ and, for each $i$, a *local trivialization* $\phi_i: \pi^{-1}(U_i) \overset{\sim}{\rightarrow} U_i \times \mathbb{A}^1$. The induced map
    
    $$\phi_j \circ \phi_i^{-1}: (U_i \cap U_j) \times \mathbb{A}^1 \rightarrow (U_i \cap U_j) \times \mathbb{A}^1$$

    is of the form $(p, t) \mapsto (p, g_{ij}(p)t)$ for a suitable *transition function* $g_{ij} \in \mathcal{O}_X(U_i \cap U_j)^\times$.
:::

A sheaf $\mathcal{F}$ is an *$\mathcal{O}_X$-module* if $\mathcal{F}(U)$ is an $\mathcal{O}_X(U)$-module for each open set $U$ and this multiplication is compatible with the restriction maps; in other words, sections can be multiplied by locally defined regular functions. A *morphism* between two $\mathcal{O}_X$-modules is a sheaf morphism that preserves this multiplication, that is, one that is an $\mathcal{O}_X(U)$-module homomorphism on each $U$.

A *morphism* $\varphi \colon \mathcal{L} \rightarrow \mathcal{M}$ between two line bundles $\mathcal{L}, \mathcal{M} \rightarrow X$ defines a $\mathbb{K}$-linear map $\varphi_p \colon \mathcal{L}_p \rightarrow \mathcal{M}_p$ of fibers at each point $p \in X$. Over a suitable open cover $\{U_k\}$, it can be expressed by $\mathcal{O}_X(U_k)$-module homomorphisms

$$\varphi_k \colon \mathcal{O}_{U_k} \rightarrow \mathcal{O}_{U_k}$$

satisfying

$$g^{\mathcal{M}}_{kl} \circ \varphi_k = \varphi_l \circ g^{\mathcal{L}}_{kl}$$

Since the fibers of a line bundle are one-dimensional, each $\varphi_k$ is multiplication $s \mapsto h_k s$ by some $h_k \in \mathcal{O}_X(U_k)$. When $\varphi$ is bijective on each fiber, we call it an *isomorphism* and write $\mathcal{L} \cong \mathcal{M}$. Because the fibers are one-dimensional, this amounts to giving a nonzero scalar at each point, that is, to choosing $h_k \in \mathcal{O}_X(U_k)^\ast$ compatibly.

The following proposition follows directly from the definition of transition functions.

::: Proposition 2 (Cocycle condition)
The transition functions $\{g_{ij}\}$ satisfy the following *cocycle condition*.

1. $g_{ii} = 1$ for all $i$.
2. $g_{ij} = g_{ji}^{-1}$ for all $i, j$.
3. $g_{ij} g_{jk} = g_{ik}$ on $U_i \cap U_j \cap U_k$ for all $i, j, k$.
:::

::: Example 3
The *trivial line bundle* $X \times \mathbb{A}^1$ is the line bundle all of whose transition functions are $g_{ij} = 1$. This is the simplest line bundle, with no twist. 
:::

Thus the second condition in [Definition 1](#def1){: data-lid="pmurg" } says that the line bundle $\mathcal{L}$ becomes isomorphic to the trivial line bundle when restricted to a suitable open set $U \subseteq X$.

[Proposition 2](#prop2){: data-lid="iwmvs" } is the familiar gluing condition, and it lets us think of a line bundle as a kind of sheaf. ([\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="gyqrv" }) Concretely, given a line bundle $\mathcal{L}$, we define its sheaf of sections by

$$U\mapsto \mathcal{O}_X(\mathcal{L})(U)=\{s: U \rightarrow \mathcal{L} \mid \pi \circ s = \id_U\}$$

That is, $\mathcal{O}_X(\mathcal{L})$ is the sheaf of sections of the surjection $\pi$. ([\[Topology\] §Sheaves, ⁋Example 9](/en/math/topology/sheaves#ex9){: data-lid="psa0m" })

The local trivialization $\phi_i: \pi^{-1}(U_i) \rightarrow U_i \times \mathbb{A}^1$ gives $\mathcal{O}_X(\mathcal{L})\vert_{U_i} \cong \mathcal{O}_{U_i}$, so over $U_i$ we can think of these sections as ordinary $\mathbb{K}$-valued functions.

This leads to the following definition.

::: Definition 4
An $\mathcal{O}_X$-module $\mathcal{F}$ is called *invertible* if each point $p \in X$ has a neighborhood $U$ such that $\mathcal{F}\vert_U \cong \mathcal{O}_U$ as $\mathcal{O}_U$-modules.
:::

We showed above that the sheaf of sections of a line bundle is invertible. The next proposition shows that the converse also holds. 

::: Proposition 5
The sheaf of sections $\mathcal{O}_X(\mathcal{L})$ of a line bundle $\mathcal{L}$ is an invertible sheaf. Conversely, every invertible sheaf comes from a line bundle that is unique up to isomorphism.
:::

::: Proof
Given an invertible sheaf $\mathcal{F}$, the local isomorphisms $\mathcal{F}\vert_{U_i} \cong \mathcal{O}_{U_i}$ define transition functions, from which the line bundle can be reconstructed.
:::

By this proposition, line bundles and invertible sheaves are the same concept. For this reason we denote a line bundle by $\mathcal{L}$ rather than by the plain letter $L$, which would denote a space.

## Operations on Line Bundles

In differential geometry it is natural to construct new bundles by applying the operations of linear algebra fiberwise. The same is true in algebraic geometry. Since for now we are dealing with line bundles, the relevant operations are $\otimes$ and $\Hom$, and in particular the dual $(-)^\vee$.

::: Proposition 6
The tensor product $\mathcal{L} \otimes \mathcal{M}$ of two line bundles $\mathcal{L}, \mathcal{M}$ is also a line bundle. Its transition functions are $\{g_{ij} h_{ij}\}$, where $\{g_{ij}\}, \{h_{ij}\}$ are the transition functions of $\mathcal{L}, \mathcal{M}$ respectively.
:::
::: Proof
The fiber of the tensor product is $\mathcal{L}_p \otimes_{\mathbb{K}} \mathcal{M}_p$, which is again one-dimensional since it is the tensor product of two one-dimensional vector spaces. The transition function is the product of $\phi_j \circ \phi_i^{-1}$ and $\psi_j \circ \psi_i^{-1}$, hence $g_{ij} h_{ij}$.
:::

For any line bundle $\mathcal{L}$, the dual bundle $\mathcal{L}^\vee$ of $\mathcal{L}$ is the bundle whose fibers are given by

$$\mathcal{L}_x^\vee=\Hom_\mathbb{K}(\mathcal{L}_x, \mathbb{K})$$

If we think of line bundles as (invertible) sheaves following [Proposition 5](#prop5){: data-lid="xaycw" }, then $\mathcal{L}^\vee$ is the line bundle corresponding to the sheaf Hom $\sHom_{\mathcal{O}_X}(\mathcal{L}, \mathcal{O}_X)$.

::: Proposition 7
The *dual bundle* $\mathcal{L}^\vee$ of a line bundle $\mathcal{L}$ is also a line bundle, and its transition functions are $\{g_{ij}^{-1}\}$.
:::

::: Proof
The fiber of the dual bundle is $\mathcal{L}_p^\vee = \Hom_{\mathbb{K}}(\mathcal{L}_p, \mathbb{K})$, which is again one-dimensional since it is the dual of a one-dimensional vector space. The transition function is the inverse of $g_{ij}$.
:::

The next proposition relates $\otimes$ and $(-)^\vee$, and this relation plays an important role in defining the Picard group.

::: Proposition 8
For any line bundle $\mathcal{L}$, we have $\mathcal{L} \otimes \mathcal{L}^\vee \cong \mathcal{O}_X$.
:::

::: Proof
The transition functions of $\mathcal{L} \otimes \mathcal{L}^\vee$ are $g_{ij} \cdot g_{ij}^{-1} = 1$, so it is the trivial bundle.
:::

As always, we can understand the structure of a line bundle by examining it over a sufficiently small affine open set. Given a line bundle $\mathcal{L}$, choose an affine open subset $U_i$ on which $\mathcal{L}$ is trivial. The projection map

$$\pi\vert_{\pi^{-1}(U_i)}:\pi^{-1}(U_i) \rightarrow U_i$$

is a map between affine varieties, and hence by [§Affine Varieties, ⁋Proposition 16](/en/math/algebraic_varieties/affine_varieties#prop16){: data-lid="pav90" } induces a ring homomorphism between coordinate rings. This ring homomorphism makes the coordinate ring of $\pi^{-1}(U_i)$ into an algebra over the coordinate ring $A$ of $U_i$. The $A$-module $\mathcal{O}_X(\mathcal{L})(U_i)$ formed by the sections of $\pi$ is identified with $A$ via the trivialization $\phi_i$, so it is a free module of rank $1$. Since $\mathcal{L}$ is trivial on every open subset of $U_i$ as well, we see that a line bundle is affine-locally an invertible module over the coordinate ring. ([\[Commutative Algebra\] §Fractional Ideals, ⁋Definition 1](/en/math/commutative_algebra/fractional_ideals#def1){: data-lid="o9gf5" }) The operations $\otimes$ and $\vee$ on line bundles come from the operations of [\[Commutative Algebra\] §Fractional Ideals, ⁋Theorem 3](/en/math/commutative_algebra/fractional_ideals#thm3){: data-lid="3dh2h" }, so the following name, in line with [\[Commutative Algebra\] §Fractional Ideals, ⁋Definition 5](/en/math/commutative_algebra/fractional_ideals#def5){: data-lid="c8t5o" }, is a natural one.

::: Definition 9
The *Picard group* $\Pic(X)$ of a variety $X$ is the set of isomorphism classes of line bundles on $X$, made into a group by the tensor product. The identity element is the trivial bundle $\mathcal{O}_X$, and the inverse of $\mathcal{L}$ is $\mathcal{L}^\vee$.
:::

That the trivial bundle is indeed the identity element follows directly from [Example 3](#ex3){: data-lid="7fv56" } and [Proposition 6](#prop6){: data-lid="qaum8" }. Moreover, the properties of the tensor product give the following.

::: Proposition 10
$\Pic(X)$ is an abelian group.
:::

::: Proof
By [Proposition 6](#prop6){: data-lid="y0mld" }, the tensor product is a binary operation on line bundles, and by [Proposition 8](#prop8){: data-lid="nq5mg" }, $\mathcal{O}_X$ is the identity element and $\mathcal{L}^\vee$ is the inverse of $\mathcal{L}$. The commutativity $\mathcal{L} \otimes \mathcal{M} \cong \mathcal{M} \otimes \mathcal{L}$ and associativity $(\mathcal{L} \otimes \mathcal{M}) \otimes \mathcal{N} \cong \mathcal{L} \otimes (\mathcal{M} \otimes \mathcal{N})$ of the tensor product follow directly at the level of transition functions from $g_{ij}h_{ij} = h_{ij}g_{ij}$ and $(g_{ij}h_{ij})k_{ij} = g_{ij}(h_{ij}k_{ij})$.
:::

As in the previous post, our toy examples are $\mathbb{A}^n$ and $\mathbb{P}^n$.

::: Example 11
The coordinate ring $R = \mathbb{K}[\x_1, \ldots, \x_n]$ of $\mathbb{A}^n$ is a Noetherian UFD, and by the discussion above, line bundles on $\mathbb{A}^n$ correspond to invertible modules over $R$. By [\[Commutative Algebra\] §Fractional Ideals, ⁋Theorem 4](/en/math/commutative_algebra/fractional_ideals#thm4){: data-lid="49qnz" }, invertible modules over a Noetherian UFD are free, so $\Pic(\mathbb{A}^n) = 0$.
:::

::: Example 12
We define the line bundle $\mathcal{O}_{\mathbb{P}^n}(d)$ on $\mathbb{P}^n$ as follows. First, the sets of the standard open cover

$$U_i = \{[x_0 : \cdots : x_n] \mid x_i \ne 0\}$$

are trivializing open sets of this bundle. On each of them we define the trivialization explicitly by

$$\phi_i\colon \mathcal{O}(d)\vert_{U_i} \xrightarrow{\sim} \mathcal{O}_{U_i}, \qquad \phi_i(s) = s \cdot \x_i^{-d}$$

The space of sections is therefore

$$\mathcal{O}(d)(U_i) = \x_i^d \cdot \mathcal{O}(U_i) = \x_i^d\mathbb{K}[\x_0/\x_i, \ldots, \widehat{\x_i/\x_i}, \ldots, \x_n/\x_i]$$

Comparing the two trivializations on $U_i \cap U_j$ now gives the transition function. That is, since the transition function $\phi_j \circ \phi_i^{-1}\colon \mathcal{O}_{U_i}\vert_{U_i \cap U_j} \rightarrow \mathcal{O}_{U_j}\vert_{U_i \cap U_j}$ is

$$\phi_j \circ \phi_i^{-1}(f) = (\x_i/\x_j)^d \cdot f$$

we obtain $g_{ij} = (\x_i/\x_j)^d$. More concretely, for each point $x \in U_i \cap U_j$ and each element $v \in \mathcal{O}_{\mathbb{P}^n}(d)_x \cong \mathbb{A}^1$ of the fiber at that point, it is given by

$$g_{ij}(x)\colon v \mapsto (\x_i/\x_j)^d(x) \cdot v$$

We can now define a group homomorphism

$$\mathbb{Z}\rightarrow \Pic(\mathbb{P}^n);\qquad d\mapsto [\mathcal{O}_{\mathbb{P}^n}(d)]$$

We claim that this is an isomorphism. First, let $\mathcal{L}$ be any line bundle. By [Example 11](#ex11){: data-lid="e7e82" }, $\mathcal{L}\vert_{U_i}$ is isomorphic to the trivial line bundle, so the transition functions $h_{ij}$ on the $U_i\cap U_j$ completely determine $\mathcal{L}$. By definition $h_{ij}\in \mathcal{O}_{\mathbb{P}^n}(U_i\cap U_j)^\ast$ on $U_i\cap U_j$, so $h_{ij}$ must be of the form $c_{ij}(\x_i/\x_j)^d$. Since a line bundle whose transition functions are multiplication by constants is trivial, the group homomorphism above is surjective. Similarly, supposing $\mathcal{O}_{\mathbb{P}^n}(d)\cong \mathcal{O}_{\mathbb{P}^n}(d')$ and comparing transition functions, we obtain

$$\mathcal{O}_{\mathbb{P}^n}(d-d')\cong \mathcal{O}_{\mathbb{P}^n}(d)\otimes \mathcal{O}_{\mathbb{P}^n}(-d')\cong \mathcal{O}_{\mathbb{P}^n}(d)\otimes \mathcal{O}_{\mathbb{P}^n}(d')^\vee\cong \mathcal{O}_{\mathbb{P}^n}$$

Now set $e:=d-d'$. An isomorphism $\mathcal{O}_{\mathbb{P}^n}(e)\cong \mathcal{O}_{\mathbb{P}^n}$ means that there exist $u_i\in \mathcal{O}(U_i)^\ast$ satisfying $(\x_i/\x_j)^e=u_i/u_j$. Since $U_i\cong \mathbb{A}^n$, we have $\mathcal{O}(U_i)^\ast=\mathbb{K}^\ast$, so $(\x_i/\x_j)^e$ must be constant, i.e., $e=0$. Hence the homomorphism is also injective.
:::

Intuitively, the integer $d$ in the line bundle $\mathcal{O}_{\mathbb{P}^n}(d)$ on $\mathbb{P}^n$ measures how many times the fiber twists as it moves along the base. For $d=0$ the bundle $\mathcal{O}(0)$ is trivial, so there is no twisting; for $d>0$ it twists $d$ times in one direction, and for $d<0$ it twists $\lvert d\rvert$ times in the opposite direction. The exponent $d$ in the transition function $g_{ij}(x) = (x_i/x_j)^d(x)$ thus directly records the amount of twisting. This intuition can be somewhat inaccurate, however, and we will refine it after [Example 16](#ex16){: data-lid="1vvn2" }.

Projective space $\mathbb{P}^n$ also carries a special line bundle that arises naturally from its very definition. This *tautological bundle* assigns to each point of $\mathbb{P}^n$ the line represented by that point, and it plays a fundamental role in understanding the geometry of projective space.

::: Definition 13
Consider the space obtained by attaching to each point $x = [x_0 : \cdots : x_n]$ of $\mathbb{P}^n$ the line $\ell_x = \{(\lambda x_0, \ldots, \lambda x_n) \mid \lambda \in \mathbb{K}\}$ through the origin of $\mathbb{A}^{n+1}$:

$$\mathcal{O}_{\mathbb{P}^n}(-1) = \{(x, v) \in \mathbb{P}^n \times \mathbb{A}^{n+1} \mid v \in \ell_x\}$$

The line bundle defined by the projection map $\pi=\pr_1$ from $\mathcal{O}_{\mathbb{P}^n}(-1)$ to $\mathbb{P}^n$ is called the *tautological line bundle* on $\mathbb{P}^n$.
:::

In this definition, each fiber $\mathcal{O}_{\mathbb{P}^n}(-1)_x$ is the very line represented by the point $x$. The next proposition justifies the notation. To avoid confusion, in this proposition only, $\mathcal{O}_{\mathbb{P}^n}(-1)$ denotes the bundle of [Definition 13](#def13){: data-lid="lp5ww" }, not that of [Example 12](#ex12){: data-lid="l2zmw" }.

::: Proposition 14
The tautological bundle $\mathcal{O}_{\mathbb{P}^n}(-1)$ is the dual of the bundle $\mathcal{O}_{\mathbb{P}^n}(1)$ defined in [Example 12](#ex12){: data-lid="cnyy2" }. That is, $\mathcal{O}_{\mathbb{P}^n}(-1) \cong \mathcal{O}_{\mathbb{P}^n}(1)^\vee$.
:::

::: Proof
We construct local trivializations of $\mathcal{O}_{\mathbb{P}^n}(-1)$ over the standard open cover $U_i = \{x \mid x_i \ne 0\}$. For any $(x, v) \in \mathcal{O}_{\mathbb{P}^n}(-1)$ we can write $v = \lambda x$ ($\lambda \in \mathbb{K}$), so defining $\phi_i(x, v) = (x, v_i)$ gives $\phi_i: \pi^{-1}(U_i) \rightarrow U_i \times \mathbb{A}^1$. The inverse map is $\phi_i^{-1}(x, t) = (x, (t/x_i)x)$. On $U_i \cap U_j$ we have $\phi_j \circ \phi_i^{-1}(x, t) = (x, t x_j / x_i)$, so the transition function is $g_{ij}(x) = x_j/x_i$. This is the inverse of the transition function $x_i/x_j$ of $\mathcal{O}_{\mathbb{P}^n}(1)$.
:::

The bundle $\mathcal{O}(-1)$ on $\mathbb{P}^1$, in particular, makes the meaning of the *twist* described above much clearer. We can think of forming $\mathbb{P}^1$ from $\mathbb{A}^2\setminus \{0\}$ in two steps: we first map $\mathbb{A}^2\setminus\{0\}$ onto the unit circle by radial projection and then identify antipodal points of the circle. In the process two vectors in opposite directions are identified, that is, the fibers become twisted. One way to see this twist is to look at the sections of a line bundle $\mathcal{L}$.

::: Definition 15
We denote the space of *global sections* of a line bundle $\mathcal{L}$ by $\Gamma(X, \mathcal{L})$. That is, $\Gamma(X, \mathcal{L})$ is the set of regular maps assigning to each point $x\in X$ an element of the fiber $\pi^{-1}(x)\subseteq \mathcal{L}$.
:::

Another common notation for the space of global sections is $H^0(X, \mathcal{L})$. This notation will be justified in [§Sheaf Cohomology, ⁋Definition 1](/en/math/algebraic_varieties/sheaf_cohomology#def1){: data-lid="49aji" }; until then we use $\Gamma(X, \mathcal{L})$.

::: Example 16
The only global section of $\mathcal{O}_{\mathbb{P}^n}(-1)$ is $0$. That is,

$$\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(-1)) = 0$$

To verify this, recall from [Example 12](#ex12){: data-lid="tupwz" } that $\mathcal{O}(-1)(U_i) = \x_i^{-1} \cdot \mathbb{K}[\x_0/\x_i, \ldots, \widehat{\x_i/\x_i}, \ldots, \x_n/\x_i]$, with trivialization $\phi_i(s) = s \cdot \x_i$. Thus the trivialized section satisfies $\phi_i(s) \in \mathcal{O}(U_i) = \mathbb{K}[\x_0/\x_i, \ldots, \x_n/\x_i]$, and on $U_i \cap U_j$ the cocycle condition requires

$$\phi_j(s) = (\x_j/\x_i)\phi_i(s)$$

However, since $\phi_i(s) \in \mathbb{K}[\x_0/\x_i, \ldots, \widehat{\x_i/\x_i}, \ldots, \x_n/\x_i]$ cannot contain a term $\x_i/\x_j$, for $(\x_j/\x_i)\phi_i(s)$ to lie in $\mathcal{O}(U_j) = \mathbb{K}[\x_0/\x_j, \ldots, \widehat{\x_j/\x_j}, \ldots, \x_n/\x_j]$ we must have $\phi_i(s) = 0$. Therefore $s = 0$.
:::

This computation shows the *twist* of the tautological bundle from the viewpoint of sections. For instance, $\Gamma(\mathbb{P}^1, \mathcal{O}(-1))=0$ means in particular that there is not even a *constant function* assigning to every $x\in \mathbb{P}^1$ the element 1 of its fiber. In terms of the geometric picture above, this is because after one trip around $\mathbb{P}^1$ the original 1 has become (for example) $-1$. For $\mathbb{K}=\mathbb{R}$, the following picture shows the trivial bundle and $\mathcal{O}(-1)$, together with a trip around $\mathbb{P}^1$ starting from 1 in the front fiber.

{% diagram Math/Algebraic_Varieties/Line_Bundles-1.svg width="35.81em" alt="The trivial bundle and O(-1) over the real numbers" %}

The computation in [Example 16](#ex16){: data-lid="hozyz" } extends to arbitrary $d$. For any $d<0$, the same argument shows that $\Gamma(\mathbb{P}^1, \mathcal{O}(d))=0$. For $d=0$, that is, for $\mathcal{O}_{\mathbb{P}^n}(0)=\mathcal{O}_{\mathbb{P}^n}$, the sections are homogeneous polynomials of degree $0$, i.e., constant functions, which recovers the computation in [§Quasi-Projective Varieties, ⁋Example 6](/en/math/algebraic_varieties/quasi_projective_varieties#ex6){: data-lid="nh4ro" }.

The case $d>0$ requires more care. Exactly the same computation as in [Example 16](#ex16){: data-lid="1kffz" } shows that the sections are the homogeneous polynomials of degree $d$. In particular, $\Gamma(\mathbb{P}^n, \mathcal{O}(d))\neq 0$, which shows that the intuition after [Example 12](#ex12){: data-lid="lijbn" } was somewhat oversimplified.

A more precise explanation is as follows. For convenience, let us work on $\mathbb{P}^1$. The sections of $\mathcal{O}(-1)$ are homogeneous of degree $-1$, so they have, for instance, the form

$$s([x_0:x_1])=\frac{a}{x_0}+\frac{b}{x_1}$$

and for this function to be defined on all of $\mathbb{P}^1$ we must have $a=b=0$. By contrast, the sections of $\mathcal{O}(1)$ are homogeneous polynomials of degree $1$, so they are functions of the form

$$s([x_0:x_1])=ax_0+bx_1$$

and this time there is no restriction on $a,b$. Intuitively, the sections of $\mathcal{O}(-1)$ cannot cross the zero section because of their denominators, so none of them can avoid the problem created by the twist, namely that *$1$ is glued to $-1$*. The twist creates the same problem for $\mathcal{O}(1)$: the *constant section* $s([x_0:x_1])=1$ is not a section of $\mathcal{O}(1)$ either. The sections of $\mathcal{O}(1)$, however, can cross the zero section, and so $\Gamma(\mathbb{P}^1, \mathcal{O}(1))\neq 0$. In terms of transition functions or trivializations, one can also think of it this way: $\mathcal{O}(d)$ multiplies by the degree $d$ polynomial $\x_i^d$, so this trivialization can cancel poles of order at most $d$.

## Divisor -- Line Bundle correspondence

We now establish the essential connection between divisors and line bundles. We first construct a line bundle from a Cartier divisor.

::: Definition 17
For a Cartier divisor $D = \{(U_i, f_i)\}$, we define the line bundle $\mathcal{O}_X(D)$ by the transition functions $g_{ij} = f_j/f_i$.
:::

That is, we take the trivial bundle over each $U_i$ and glue these over the overlaps using exactly the information contained in the Cartier divisor. If we regard $\mathcal{O}_X(D)$ as a sheaf, namely as the sheaf of sections of the line bundle above, then on each open set $U$, $\mathcal{O}_X(D)(U)$ consists of the functions satisfying

$$\divisor(f)+D\geq 0$$

Thus, if we view $D$ as a codimension $1$ subvariety of $X$, then $\mathcal{O}_X(D)$ is the sheaf of rational functions that are allowed a pole of order at most $1$ along $D$. In the other direction, when $D$ is effective, $\mathcal{O}_X(-D)$ is given by the condition

$$\divisor(f)-D\geq 0$$

and is precisely the sheaf of functions vanishing on $D$. That is,

$$\mathcal{O}_X(-D)(U)=\{f\in \mathcal{O}_X(U)\mid \text{$f$ vanishes on $D\cap U$}\}$$

and we obtain the short exact sequence

$$0\rightarrow \mathcal{O}_X(-D)\rightarrow \mathcal{O}_X\rightarrow \mathcal{O}_D\rightarrow 0$$

Thus $\mathcal{O}_X(-D)$ is the sheaf of ideals defining $D$, and for this reason we denote it by $\mathcal{I}_D$ and call it the *ideal sheaf*.

::: Proposition 18
The bundle in the definition above is well-defined. That is, equivalent Cartier divisors define isomorphic line bundles.
:::

::: Proof
If two Cartier divisors $\{(U_i, f_i)\}$ and $\{(V_j, g_j)\}$ are equivalent, then $f_i/g_j \in \mathcal{O}_X(U_i \cap V_j)^\ast$. We compare the two line bundles over the common refinement $\{U_i \cap V_j\}$ and set $u_{ij} := g_j/f_i \in \mathcal{O}_X(U_i \cap V_j)^\ast$. Then on $(U_i \cap V_j) \cap (U_k \cap V_l)$ the transition functions of the two line bundles are $f_k/f_i$ and

$$\frac{g_l}{g_j} = \frac{u_{kl} f_k}{u_{ij} f_i} = \frac{u_{kl}}{u_{ij}} \cdot \frac{f_k}{f_i}$$

respectively. They therefore differ only by the units $\{u_{ij}\}$, and the isomorphism defined by these units identifies the two line bundles.
:::

For example, any principal divisor $\divisor(f)$ has transition function $1$, so it gives the trivial bundle. We now summarize the relationship between line bundles and Cartier divisors.

::: Proposition 19
For any variety $X$, we have $\Pic(X) \cong \CaCl(X)$.
:::

::: Proof
First we verify that $D \mapsto \mathcal{O}_X(D)$ is a group homomorphism from $\CaDiv(X)$ to $\Pic(X)$. For a Cartier divisor $D = \{(U_i, f_i)\}$, the transition function of $\mathcal{O}_X(D)$ is $g_{ij} = f_j/f_i \in \mathcal{O}_X(U_i \cap U_j)^\times$, so it defines a line bundle. Moreover, writing two Cartier divisors $D = \{(U_i, f_i)\}$ and $D' = \{(U_i, f_i')\}$ with respect to the same cover, by passing to a common refinement, we have $D + D' = \{(U_i, f_i f_i')\}$, whose transition function is $(f_j f_j')/(f_i f_i') = g_{ij} g_{ij}'$, so by [Proposition 6](#prop6){: data-lid="u843x" } we obtain $\mathcal{O}_X(D + D') \cong \mathcal{O}_X(D) \otimes \mathcal{O}_X(D')$. That is, $D \mapsto \mathcal{O}_X(D)$ is additive. A principal divisor $\divisor(h)$ corresponds to the trivial bundle since its transition function is $1$, so we obtain a well-defined group homomorphism from $\CaCl(X) = \CaDiv(X)/\Prin(X)$ to $\Pic(X)$.

To show that this is an isomorphism, let $\mathcal{L}$ be an arbitrary line bundle. On a trivializing open set $U \subseteq X$ we have $\mathcal{L}\vert_U \cong \mathcal{O}_U$, so we can take the section $s \in \mathcal{L}(U)$ corresponding to the constant section $1$ of $\mathcal{O}_U$, and this $s$ is a nonzero rational section. Now let $\{U_i\}$ be a trivializing cover for $\mathcal{L}$. On each $U_i$, choose a trivialization $\psi_i\colon \mathcal{L}\vert_{U_i} \cong \mathcal{O}_{U_i}$, and define $f_i := \psi_i(s\vert_{U_i \cap U}) \in \mathcal{O}_X(U_i \cap U) \subseteq K(X)$. Then $f_j = g_{ij} f_i$ on $U_i \cap U_j \cap U$. Since $X$ is irreducible, $U_i \cap U_j \cap U$ is a dense open subset of $U_i \cap U_j$, so this relation holds on all of $U_i \cap U_j$. That is, $f_j/f_i = g_{ij} \in \mathcal{O}_X(U_i \cap U_j)^\times$, so $D = \{(U_i, f_i)\}$ is a Cartier divisor, and since the transition function of $\mathcal{O}_X(D)$ is $\{g_{ij}\}$, we have $\mathcal{O}_X(D) \cong \mathcal{L}$.

Finally, we show injectivity. Passing to a common refinement, write two Cartier divisors $D = \{(U_i, f_i)\}$ and $D' = \{(U_i, f_i')\}$ with respect to the same cover, and suppose that $\mathcal{O}_X(D) \cong \mathcal{O}_X(D')$. The transition functions of two isomorphic line bundles are related by suitable units $u_i \in \mathcal{O}_X(U_i)^\times$ via

$$\frac{f_j'}{f_i'} = \frac{u_j}{u_i} \cdot \frac{f_j}{f_i}$$

Rewriting this relation as $u_i f_i/f_i' = u_j f_j/f_j'$ on $U_i \cap U_j$, we see that $h := u_i f_i/f_i'$ is independent of the choice of $i$ and defines a single rational function $h \in K(X)^\times$. On each $U_i$, since $u_i$ is a unit, we have $\divisor(u_i) = 0$ and $\divisor(h) = \divisor(f_i) - \divisor(f_i')$, so $D - D' = \divisor(h)$, i.e., the two Cartier divisors are linearly equivalent.
:::

If $X$ is smooth, we already know that $\CaCl(X)\cong \Cl(X)$. 

## Pullback of Line Bundles

Given a morphism $\varphi: X \rightarrow Y$, there is a natural operation of *pulling back* a line bundle on $Y$ to $X$. For example, if we pull back a hypersurface in $Y$ to $X$ via $\varphi$, the corresponding line bundle should be pulled back with it. This operation induces a group homomorphism between Picard groups, and in the case of an embedding it can be understood as restricting a line bundle on the ambient space to the subvariety.

::: Proposition 20
For a morphism $\varphi: X \rightarrow Y$ and a line bundle $\mathcal{L}$ on $Y$, the *pullback* $\varphi^\ast \mathcal{L}$ is a line bundle on $X$. Its transition functions are $\{g_{ij} \circ \varphi\}$, where $\{g_{ij}\}$ are the transition functions of $\mathcal{L}$.
:::

::: Proof
Suppose the line bundle $\mathcal{L}$ is given on an open cover $\{U_i\}$ by transition functions $\{g_{ij}\}$. The pullback $\varphi^\ast \mathcal{L}$ is defined on the open cover $\{\varphi^{-1}(U_i)\}$ by transition functions $\{g_{ij} \circ \varphi\}$. To verify that $\varphi^\ast \mathcal{L}$ is a line bundle on $X$, it suffices to check that the transition functions satisfy the cocycle condition.

We check its three parts.

1. $g_{ii} \circ \varphi = 1 \circ \varphi = 1$ since $g_{ii} = 1$.
2. $(g_{ij} \circ \varphi)(g_{ji} \circ \varphi) = (g_{ij} g_{ji}) \circ \varphi = 1 \circ \varphi = 1$ since $g_{ij} g_{ji} = 1$.
3. $(g_{ij} \circ \varphi)(g_{jk} \circ \varphi) = (g_{ij} g_{jk}) \circ \varphi = g_{ik} \circ \varphi$ since $g_{ij} g_{jk} = g_{ik}$.

Therefore $\{g_{ij} \circ \varphi\}$ satisfies the cocycle condition.
:::

::: Proposition 21
Pullback induces a group homomorphism $\varphi^\ast: \operatorname{Pic}(Y) \rightarrow \operatorname{Pic}(X)$.
:::

::: Proof
Pullback is a group homomorphism because $\varphi^\ast(\mathcal{L} \otimes \mathcal{M}) \cong \varphi^\ast \mathcal{L} \otimes \varphi^\ast \mathcal{M}$ and $\varphi^\ast \mathcal{O}_Y \cong \mathcal{O}_X$.

We verify these isomorphisms using transition functions. Since the transition functions of $\mathcal{L} \otimes \mathcal{M}$ are $g_{ij}^{\mathcal{L}} g_{ij}^{\mathcal{M}}$, the transition functions of $\varphi^\ast(\mathcal{L} \otimes \mathcal{M})$ are $(g_{ij}^{\mathcal{L}} g_{ij}^{\mathcal{M}}) \circ \varphi = (g_{ij}^{\mathcal{L}} \circ \varphi)(g_{ij}^{\mathcal{M}} \circ \varphi)$. The two factors are the transition functions of $\varphi^\ast\mathcal{L}$ and $\varphi^\ast\mathcal{M}$, so we obtain $\varphi^\ast(\mathcal{L} \otimes \mathcal{M}) \cong \varphi^\ast\mathcal{L} \otimes \varphi^\ast\mathcal{M}$. Moreover, the transition functions of $\mathcal{O}_Y$ are all $1$, so the transition functions of $\varphi^\ast\mathcal{O}_Y$ are also $1$, i.e., $\varphi^\ast\mathcal{O}_Y \cong \mathcal{O}_X$.
:::

::: Example 22
Given an embedding $i: C \hookrightarrow \mathbb{P}^n$ of a curve $C$, the pullback $i^\ast \mathcal{O}_{\mathbb{P}^n}(1)$ is a line bundle on $C$. We call this the *hyperplane bundle* on $C$ and denote it by $\mathcal{O}_C(1)$. In general, $\mathcal{O}_C(1)$ is nontrivial. For example, when $C = \mathbb{P}^1$ is embedded as a line in $\mathbb{P}^n$, the bundle $\mathcal{O}_C(1) = \mathcal{O}_{\mathbb{P}^1}(1)$ is nontrivial, as we saw in [Example 12](#ex12){: data-lid="mza3m" }. It is called the *hyperplane bundle* because it is the pullback to $C$ of the line bundle $\mathcal{O}_{\mathbb{P}^n}(1)$, which corresponds to a hypersurface of degree $1$ in $\mathbb{P}^n$, that is, to a hyperplane $H$.
:::

## Vector Bundle

So far we have looked at line bundles, whose fibers are one-dimensional vector spaces. Generalizing this notion, we can define *vector bundles*, whose fibers are higher-dimensional vector spaces. Vector bundles capture structures that arise naturally in geometry, such as the tangent and normal spaces of a variety, and they are the algebro-geometric analogue of notions from differential geometry such as tangent bundles and vector fields. Line bundles are the special case of rank 1, and their properties become clearer from the perspective of vector bundle theory.

::: Definition 23
A *rank $r$ vector bundle* $\mathcal{E}$ on a variety $X$ consists of the following data.

1. A projection $\pi: \mathcal{E} \rightarrow X$.
2. An open cover $\{U_i\}$ of $X$ and, for each $i$, a *local trivialization* $\phi_i: \pi^{-1}(U_i) \overset{\sim}{\rightarrow} U_i \times \mathbb{A}^r$. The induced map

    $$\phi_j \circ \phi_i^{-1}: (U_i \cap U_j) \times \mathbb{A}^r \rightarrow (U_i \cap U_j) \times \mathbb{A}^r$$

    is of the form $(p, v) \mapsto (p, g_{ij}(p)v)$ for a suitable *transition function* $g_{ij} \in \GL_r(\mathcal{O}_X(U_i \cap U_j))$.
:::

The only difference from the definition of a line bundle is that the fiber is $\mathbb{A}^r$ instead of $\mathbb{A}^1$ and the transition functions take values in $\GL_r(\mathcal{O}_X(U_i \cap U_j))$ instead of $\mathcal{O}_X(U_i \cap U_j)^\times = \GL_1(\mathcal{O}_X(U_i \cap U_j))$. Therefore a line bundle is precisely a rank 1 vector bundle.

A cocycle condition like that of [Proposition 2](#prop2){: data-lid="3i7uw" } holds, but since the transition functions are matrix-valued, one must be careful about the order of multiplication.

::: Example 24
The simplest example comes from the line bundle $\mathcal{O}_X$. It is the *trivial vector bundle* $\mathcal{O}_X^{\oplus r}$ of rank $r$, the direct sum of $r$ copies of $\mathcal{O}_X$.

The geometrically important examples are the tangent bundle and the cotangent bundle. The *tangent bundle* $\mathcal{T}_X$ is the vector bundle whose fiber over each point $p \in X$ is the tangent space $T_p X$; if $X$ is an $n$-dimensional smooth variety, it has rank $n$, and in local coordinates $\x_1, \ldots, \x_n$ the vector fields $\partial/\partial \x_1, \ldots, \partial/\partial \x_n$ form a local frame. The *cotangent bundle* $\Omega_X^1 = \mathcal{T}_X^\vee$ is the dual of the tangent bundle, and in local coordinates it has the local frame $\dd{\x_1}, \ldots, \dd{\x_n}$.

Intuitively, $\Omega_X^1$ is the bundle of differential $1$-forms on $X$, so its $r$-th exterior power is the bundle of $r$-forms. The most interesting of these is the top exterior power $\omega_X = \bigwedge^n \Omega_X^1$, which is a rank $1$ vector bundle, i.e., a line bundle; in differential geometry one would think of it as the bundle of volume forms. We call it the *canonical line bundle*.
:::

Operations analogous to those for line bundles can be defined for vector bundles as well. The tensor product $\mathcal{E} \otimes \mathcal{F}$ of two vector bundles $\mathcal{E}, \mathcal{F}$ is defined fiberwise, and its transition functions are $g_{ij}^{\mathcal{E}} \otimes g_{ij}^{\mathcal{F}}$. The transition functions of the dual bundle $\mathcal{E}^\vee$ are $\left(g_{ij}^{\mathcal{E}}\right)^{-t}$ (inverse transpose). The direct sum $\mathcal{E} \oplus \mathcal{F}$ is also defined fiberwise, and its transition functions are the block diagonal matrices $\begin{pmatrix} g_{ij}^{\mathcal{E}} & 0 \\ 0 & g_{ij}^{\mathcal{F}} \end{pmatrix}$.

## Tautological Bundle on Grassmannian

The tautological bundle $\mathcal{O}_{\mathbb{P}^n}(-1)$ on $\mathbb{P}^n$ defined above generalizes naturally to Grassmannians. The Grassmannian $\Gr(k, n)$ is the space of $k$-dimensional subspaces of an $n$-dimensional vector space. In this generalization the tautological bundle is a rank $k$ vector bundle, and there is also a naturally defined *quotient bundle* dual to it.

::: Definition 25
We define the following two vector bundles on the Grassmannian $\Gr(k, n)$.

1. The *tautological bundle* $S$: the rank $k$ vector bundle that assigns to each point $[V] \in \Gr(k, n)$ (where $V \subseteq \mathbb{A}^n$ is a $k$-dimensional subspace) the subspace $V$ itself as its fiber.
   $$S = \{([V], v) \in \Gr(k, n) \times \mathbb{A}^n \mid v \in V\}$$

2. The *quotient bundle* $Q$: the rank $n-k$ vector bundle that assigns to each point $[V]$ the quotient space $\mathbb{A}^n / V$ as its fiber.
   $$Q = \{([V], [w]) \in (\Gr(k, n) \times \mathbb{A}^n) / S \mid [w] \in \mathbb{A}^n / V\}$$
:::

They fit into a natural short exact sequence.

$$0 \rightarrow S \rightarrow \mathcal{O}_{\Gr(k,n)}^{\oplus n} \rightarrow Q \rightarrow 0$$

The middle term is $\Gr(k, n) \times \mathbb{A}^n$, the trivial bundle of rank $n$. The first morphism is the inclusion sending $([V], v) \in S$ to $([V], v) \in \mathcal{O}^{\oplus n}$, and the second morphism is the quotient map sending $([V], w) \in \mathcal{O}^{\oplus n}$ to $([V], [w]) \in Q$.

::: Proposition 26
On $\Gr(1, n+1) = \mathbb{P}^n$, the tautological bundle $S$ is isomorphic to $\mathcal{O}_{\mathbb{P}^n}(-1)$.
:::

::: Proof
Each point of $\Gr(1, n+1)$ is a one-dimensional subspace of $\mathbb{A}^{n+1}$, that is, a line through the origin, which is exactly a point of $\mathbb{P}^n$. Since each fiber of the tautological bundle $S$ is this line itself, $S$ is the same as the bundle $\mathcal{O}_{\mathbb{P}^n}(-1)$ defined in [Definition 13](#def13){: data-lid="tb7w4" }.
:::

This proposition shows that the tautological bundle on a Grassmannian reduces to the familiar $\mathcal{O}(-1)$ on projective space. The quotient bundle $Q$ has rank $n$ on $\Gr(1, n+1) = \mathbb{P}^n$ and is closely related to the tangent bundle $\mathcal{T}_{\mathbb{P}^n}$. In fact, $\mathcal{T}_{\mathbb{P}^n} \cong \Hom(S, Q) \cong S^\vee \otimes Q$.

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.
