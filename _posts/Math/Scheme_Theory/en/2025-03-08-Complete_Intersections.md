---
title: "Complete Intersections"
description: "We define local complete intersections and determine their codimension. Using Koszul resolutions, we describe the conormal sheaf and compute Hilbert polynomials."
excerpt: "Local complete intersections and Koszul resolutions"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/complete_intersections
sidebar: 
    nav: "scheme_theory-en"

date: 2025-03-08
weight: 20
translated_at: 2026-08-10T22:05:29+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-29T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
An important example of a closed subscheme is the vanishing scheme defined in [§Closed Subschemes, ⁋Definition 7](/en/math/scheme_theory/closed_subschemes#def7){: data-lid="wyw5c" }. The motivation, of course, is the hypersurface $f=0$ in Euclidean space $\mathbb{R}^n$, defined as $f^{-1}(0)$ for a function $f: \mathbb{R}^n \rightarrow \mathbb{R}$.

More generally, given a (finite) family of global sections $s_1,\ldots, s_k\in \Gamma(X, \mathcal{O}_X)$, we are also interested in the vanishing scheme $Z(s_1,\ldots, s_k)$ they define. Intuitively, we first use the global section $s_1$ to form the vanishing scheme $\iota_1:Z(s_1)\hookrightarrow X$ in $X$, and then use the global section

$$s_2\vert_{Z(s_1)}=\iota_1^\sharp(X)(s_2)\in\bigl((\iota_1)_\ast \mathcal{O}_{Z(s_1)}\bigr)(X)=\Gamma(Z(s_1), \mathcal{O}_{Z(s_1)})$$

of $Z(s_1)$ to form the vanishing scheme of $s_2\vert_{Z(s_1)}$ in $Z(s_1)$, and so on. Of course, for this to make sense, the process must give the same scheme regardless of the order of $s_1, \ldots, s_k$.

The case $k=1$, that is, the case of a single equation, was already treated in [§Divisors and Linear Systems](/en/math/scheme_theory/divisors_and_linear_systems){: data-lid="dxvkj" } under the name of effective Cartier divisor. In this post we extend this to several equations, define local complete intersections, and show that their codimension is exactly the number of equations cutting them out. We then pass from the results of [\[Commutative Algebra\] §Koszul Complex](/en/math/commutative_algebra/koszul_complex){: data-lid="9hv09" } to associated sheaves to obtain a local free resolution of the structure sheaf, and deduce a property characteristic of local complete intersections, namely that the conormal sheaf $\mathcal{I}/\mathcal{I}^2$ is a locally free sheaf of rank $k$. Finally, when the subscheme is cut out globally in projective space, these resolutions glue to a single global resolution, so we can compute the Euler characteristic of [§Sheaf Cohomology of Schemes](/en/math/scheme_theory/sheaf_cohomology_of_schemes){: data-lid="qk59d" } and read off the Hilbert polynomial and the degree.

## Codimension and Complete Intersections

Let $X$ be a scheme and let $s_1,\ldots, s_k\in \Gamma(X, \mathcal{O}_X)$ be global sections. On each affine open set $U=\Spec A$, each $s_i$ restricts to an element $s_i\vert_U$ of $A$, and we can consider the closed subscheme of $U$ defined by the ideal $(s_1\vert_U,\ldots, s_k\vert_U)$. As $U$ varies, these are compatible with one another and define a closed subscheme of $X$, which we denote by $Z(s_1,\ldots, s_k)$ and call the *vanishing scheme* of $s_1,\ldots, s_k$. The defining ideal $(s_1,\ldots, s_k)$ does not depend on the order of the $s_i$, and hence neither does $Z(s_1,\ldots, s_k)$. The process of successively taking the vanishing scheme of $s_2$ in $Z(s_1)$, and so on, is then realized precisely by the scheme-theoretic intersection

$$Z(s_1,\ldots, s_k)=Z(s_1)\cap \cdots\cap Z(s_k)$$

because on each affine open subset we have $(s_1,\ldots, s_k)=\sum_{i=1}^k(s_i)$.

One of our expectations about a closed subscheme cut out in this way concerns its codimension: if a vanishing scheme is cut out by $k$ equations, it is natural to expect it to have codimension $k$. This does not hold in general, however. For example, $Z(\x\y, \x\z)$ in $\mathbb{A}^3_\mathbb{K}=\Spec\mathbb{K}[\x,\y,\z]$ is cut out by two equations, so one would expect it to have codimension $2$. In fact, it has two irreducible components $Z(\x)$ and $Z(\y,\z)$, of codimension $1$ and $2$, respectively.

Intuitively, the reason is as follows. The closed subscheme $Z(\x\y)$ cut out by the first equation $\x\y=0$ in $\mathbb{K}[\x,\y,\z]$ has two components, $Z(\x)$ and $Z(\y)$. On $Z(\x)$ the second equation $\x\z$ already vanishes identically, so there is nothing more to cut out, and $Z(\x,\x\z)$ is just $Z(\x)$. The second equation only has an effect on the other component $Z(\y)$, where we compute

$$Z(\y,\x\z)=Z(\y)\cap (Z(\x)\cup Z(\z))=Z(\x,\y)\cup Z(\y,\z)$$

Of these two, $Z(\x,\y)$ is already contained in the first component $Z(\x)$, so only $Z(\y,\z)$ contributes something new, and we obtain the description above. Algebraically, this corresponds to the fact that in the coordinate ring $\mathbb{K}[\x,\y,\z]/(\x\y)$ of the closed subscheme cut out by the first equation, we have $\y\neq 0$ but $\x\z\cdot\y=0$, that is, $\x\z$ is a zerodivisor. To avoid this, it suffices to require that each equation remain a non-zerodivisor modulo the preceding ones. ([\[Commutative Algebra\] §Regular Local Rings, ⁋Definition 2](/en/math/commutative_algebra/regular_local_rings#def2){: data-lid="ng9si" })

::: Definition 1
A closed embedding $\iota:Z\hookrightarrow X$ into a locally Noetherian scheme $X$ is called a *local complete intersection* of codimension $k$, or a *regular embedding* of codimension $k$, if $X$ has an affine open cover $\{U_i=\Spec A_i\}$ such that whenever $Z\cap U_i\neq\emptyset$, we have $Z\cap U_i=Z(s_{i,1},\ldots, s_{i,k})$ and $(s_{i,1},\ldots, s_{i,k})$ is an $A_i$-regular sequence.
:::

Recall that in general, whether a sequence is regular depends on the order in which its elements are listed. ([\[Commutative Algebra\] §Regular Local Rings, ⁋Definition 2](/en/math/commutative_algebra/regular_local_rings#def2){: data-lid="0x3f2" }) This dependence disappears in [Definition 1](#def1){: data-lid="yhn49" }, however. If $\mathfrak{p}$ is a prime ideal of $A_i$ containing $(s_{i,1},\ldots, s_{i,k})$, then since localization is exact, $(s_{i,1},\ldots, s_{i,k})$ is an $(A_i)_\mathfrak{p}$-regular sequence, and in a Noetherian local ring a regular sequence contained in the maximal ideal remains regular under any reordering. ([\[Commutative Algebra\] §Koszul Complex, ⁋Corollary 10](/en/math/commutative_algebra/koszul_complex#cor10){: data-lid="jzqli" }) The reordered sequence need not be regular over all of $A_i$, but the modules appearing at each stage have only finitely many associated primes, so we can choose $f\notin \mathfrak{p}$ such that $(A_i)_f$ avoids all of those not contained in $\mathfrak{p}$ at once, and then the reordered sequence is regular over $(A_i)_f$. Since [Definition 1](#def1){: data-lid="z34mk" } leaves us free to choose the cover, the cover refined in this way satisfies the condition.

Let us now justify the intuition that led to this definition. One direction holds unconditionally, because a minimal prime over an ideal generated by $k$ elements always has codimension at most $k$. ([\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="r3ow6" }) What we actually need to show, therefore, is that the codimension does not drop below $k$.

::: Proposition 2
Every irreducible component of a codimension $k$ local complete intersection $\iota:Z\hookrightarrow X$ has codimension $k$ in $X$.
:::
::: Proof
Fix an irreducible component $W$ of $Z$, and choose a member $U=\Spec A$ of the cover in [Definition 1](#def1){: data-lid="9s70l" } that meets $W$. Then $Z\cap U=Z(s_1,\ldots, s_k)$ for some $A$-regular sequence $s_1,\ldots, s_k$, and since $X$ is locally Noetherian, $A$ is a Noetherian ring. ([§The Topology of Schemes, ⁋Lemma 13](/en/math/scheme_theory/topology_of_schemes#lem13){: data-lid="bv59k" }) By the correspondence of [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="1x6uu" }, $W\cap U$ is an irreducible component of $Z\cap U$. The generic point of $W$ is dense in $W$, so it lies in the nonempty open set $W\cap U$ and is dense there as well; that is, it is also the generic point of $W\cap U$. Let $\mathfrak{p}$ be the prime ideal of $A$ corresponding to this point. Then $\mathfrak{p}$ is a minimal prime of $A/(s_1,\ldots, s_k)$, so

$$\dim A_\mathfrak{p}/(s_1,\ldots, s_k)=\dim\bigl(A/(s_1,\ldots, s_k)\bigr)_\mathfrak{p}=0$$

([\[Commutative Algebra\] §Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="wdgmw" }) 

By [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="157lu" } we have $\codim_X W=\dim A_\mathfrak{p}$, so we must prove that $\dim A_\mathfrak{p}$ equals $k$. We have just seen that $\dim A_\mathfrak{p}/(s_1,\ldots, s_k)=0$, so it suffices to show that cutting by each $s_i$ lowers the dimension by exactly $1$. First, since $\mathfrak{p}$ contains $(s_1,\ldots, s_k)$, the ideal $(s_1,\ldots, s_k)A_\mathfrak{p}$ is proper, and since localization is exact and hence preserves non-zerodivisors, $(s_1,\ldots, s_k)$ is an $A_\mathfrak{p}$-regular sequence. That is, if we set $R_i=A_\mathfrak{p}/(s_1,\ldots, s_i)$, then each $R_i$ is a nonzero Noetherian local ring, the image of $s_{i+1}$ is a non-zerodivisor in the maximal ideal of $R_i$, and $R_i/s_{i+1}R_i=R_{i+1}$.

The inequality $\dim R_{i+1}\geq \dim R_i-1$ follows immediately from [\[Commutative Algebra\] §System of Parameters, ⁋Corollary 7](/en/math/commutative_algebra/system_of_parameters#cor7){: data-lid="xsugg" }. The opposite inequality is where we use that $s_{i+1}$ is a non-zerodivisor. Since $s_{i+1}$ belongs to no associated prime of $R_i$, a prime ideal of $R_i$ containing $s_{i+1}$ is not minimal. ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="1rkcw" }) Given any chain of prime ideals of $R_{i+1}$, taking preimages under the quotient map $R_i \rightarrow R_{i+1}$ yields a chain of the same length consisting of prime ideals of $R_i$ containing $s_{i+1}$. ([\[Commutative Algebra\] §Basic Notions, ⁋Proposition 11](/en/math/commutative_algebra/basic_notions#prop11){: data-lid="qgedd" }) The smallest term $\mathfrak{q}$ of this chain contains $s_{i+1}$, so it is not minimal. We can therefore add a prime ideal $\mathfrak{q}'\subsetneq \mathfrak{q}$ of $R_i$ to the bottom of the chain and obtain a chain in $R_i$ that is longer by one. Hence $\dim R_{i+1}+1\leq \dim R_i$.

Thus $\dim R_{i+1}=\dim R_i-1$, and applying this successively for $i=0,1,\ldots, k-1$ yields 

$$0=\dim A_\mathfrak{p}/(s_1,\ldots, s_k)=\dim A_\mathfrak{p}-k$$

so $\dim A_\mathfrak{p}=k$, that is, $\codim_X W=k$.
:::

Let us look at some simple examples.

::: Example 3
1. Consider affine space $\mathbb{A}^n_\mathbb{K}=\Spec\mathbb{K}[\x_1,\ldots, \x_n]$ and a nonconstant polynomial $f$. Since $\mathbb{K}[\x_1,\ldots, \x_n]$ is an integral domain and $0\neq f$, $f$ is a non-zerodivisor, and thus the hypersurface $Z(f)\hookrightarrow\mathbb{A}^n_\mathbb{K}$ is an effective Cartier divisor, i.e., a local complete intersection of codimension $1$.

2. Consider the closed embedding $Z(\x_{n-k+1},\ldots, \x_n)\hookrightarrow \mathbb{A}^n_\mathbb{K}$. For each $i$,

	$$\mathbb{K}[\x_1,\ldots, \x_n]/(\x_{n-k+1},\ldots, \x_{n-k+i})\cong\mathbb{K}[\x_1,\ldots, \x_{n-k},\x_{n-k+i+1},\ldots, \x_n]$$

	is an integral domain, so $\x_{n-k+i+1}$ is a non-zerodivisor in this ring. That is, $(\x_{n-k+1},\ldots, \x_n)$ is a regular sequence, and $Z(\x_{n-k+1},\ldots, \x_n)$ is a local complete intersection of codimension $k$. In agreement with [Proposition 2](#prop2){: data-lid="eugp5" }, the codimension of this closed subscheme is exactly $k$.
:::

Conversely, a closed subscheme of codimension $k$ need not be a local complete intersection. For example, the union $Z(\x_1,\x_2)\cup Z(\x_3,\x_4)$ of two planes in $\mathbb{A}^4_\mathbb{K}$ meeting only at the origin has codimension $2$ but is not a local complete intersection. Each plane is cut out by two equations, but two are not enough near the origin, where the planes meet. We verify this in the discussion after [Proposition 5](#prop5){: data-lid="lfe53" }.

## Koszul Complex and Conormal Bundle

[Definition 1](#def1){: data-lid="a6hmb" } requires $Z$ to be cut out locally by a single regular sequence, and the tool for handling this condition is the Koszul complex. For elements $x_1,\ldots, x_n$ of a ring $A$, their *Koszul complex* $K(x_1,\ldots, x_n)$ is the complex

$$0 \rightarrow A^{\oplus\binom{n}{n}} \rightarrow A^{\oplus\binom{n}{n-1}} \rightarrow \cdots \rightarrow A^{\oplus\binom{n}{1}} \rightarrow A \rightarrow 0$$

whose $j$-th term is $A^{\oplus\binom{n}{j}}$. The $j$-th term has a basis consisting of the elements $e_{i_1}\wedge\cdots\wedge e_{i_j}$ for indices $i_1<\cdots<i_j$, and the differential of a basis element is the alternating sum

$$\dd{(e_{i_1}\wedge\cdots\wedge e_{i_j})}=\sum_{k=1}^j(-1)^{k-1}x_{i_k}e_{i_1}\wedge\cdots\wedge\widehat{e_{i_k}}\wedge\cdots\wedge e_{i_j}$$

obtained by deleting each $e_{i_k}$ in turn and multiplying by $x_{i_k}$. The homology of this complex contains everything we need, so we recall the basic results of [\[Commutative Algebra\] §Koszul Complex](/en/math/commutative_algebra/koszul_complex){: data-lid="x78n5" }.

First, the homology at the two ends of this complex is familiar: $H_0$ is the quotient $A/(x_1,\ldots, x_n)$, and $H_n$ is the set of elements annihilated by all the $x_i$. Also, Koszul homology is always annihilated by $(x_1,\ldots, x_n)$, so in the extreme case where the equations generate the unit ideal, all homology vanishes. Most importantly, if $x_1,\ldots, x_n$ is a regular sequence, then $H_i$ vanishes for all $i\geq 1$, and hence $K(x_1,\ldots, x_n)$ is a finite free resolution of $A/(x_1,\ldots, x_n)$. To get some intuition, consider the simplest case $n=1$. For the complex

$$0 \rightarrow A\overset{x_1}{\rightarrow}A \rightarrow 0$$

we have

$$H_1=\ker(A\overset{x_1}{\rightarrow}A)=\{a\in A\mid x_1a=0\}$$

so $H_1$ vanishes exactly when $x_1$ is a non-zerodivisor, and the Koszul complex extends this to all degrees and to sequences of arbitrary length. Passing to associated sheaves, we find that the structure sheaf of a local complete intersection has an explicit finite free resolution on each chart.

::: Proposition 4
Let $\iota:Z\hookrightarrow X$ be a codimension $k$ local complete intersection in a locally Noetherian scheme $X$, and let $U=\Spec A$ be an affine open subset meeting $Z$ nontrivially, with $Z\cap U=Z(s_1,\ldots, s_k)$ for an $A$-regular sequence $s_1,\ldots, s_k$. Then the sequence of $\mathcal{O}_U$-modules

$$0 \rightarrow \mathcal{O}_U^{\oplus\binom{k}{k}} \rightarrow \mathcal{O}_U^{\oplus\binom{k}{k-1}} \rightarrow \cdots \rightarrow \mathcal{O}_U^{\oplus\binom{k}{1}} \rightarrow \mathcal{O}_U \rightarrow (\iota_\ast\mathcal{O}_Z)\vert_U \rightarrow 0$$

is exact. Here $\mathcal{O}_U^{\oplus\binom{k}{j}}$ is the associated sheaf of the $j$-th term of the Koszul complex $K(s_1,\ldots, s_k)$, and the differentials are likewise induced by those of the complex.
:::
::: Proof
We saw above that if $s_1,\ldots, s_k$ is an $A$-regular sequence, then $K(s_1,\ldots, s_k)$ is a free resolution of $A/(s_1,\ldots, s_k)$. Since the associated sheaf functor is exact ([§Quasi-Coherent Sheaves, ⁋Proposition 6](/en/math/scheme_theory/quasicoherent_sheaves#prop6){: data-lid="vjv3c" }), exactness is preserved when we pass to associated sheaves, which gives the first part of the proposition. As for the last term, $Z\cap U=Z(s_1,\ldots, s_k)$ is $\Spec A/(s_1,\ldots, s_k)$, and the pushforward of its structure sheaf along the closed embedding is the associated sheaf, so $(\iota_\ast\mathcal{O}_Z)\vert_U\cong \widetilde{A/(s_1,\ldots, s_k)}$.
:::

Let $\mathcal{I}=\mathcal{I}_{Z/X}$ be the ideal sheaf of $Z$. Since $\mathcal{I}$ acts trivially on $\mathcal{I}/\mathcal{I}^2$, the $\mathcal{O}_X$-module structure on the latter factors through $\mathcal{O}_X/\mathcal{I}\cong\iota_\ast\mathcal{O}_Z$, and thus $\mathcal{I}/\mathcal{I}^2$ can be regarded as a quasi-coherent sheaf on $Z$. Geometrically this is the conormal sheaf of $Z$, and we will show that for a local complete intersection it is a locally free sheaf of rank $k$, hence a conormal *bundle*.

We first look at the fibers of this sheaf. For an arbitrary point $z\in Z$, take an affine open subset $\Spec A$ containing it, and let $\mathfrak{a}$ be the ideal corresponding to $\mathcal{I}$ and $\mathfrak{p}$ the prime corresponding to $z$. The stalk of $\mathcal{I}$ is $\mathfrak{a}_\mathfrak{p}$ and the maximal ideal of $\mathcal{O}_{Z,z}=A_\mathfrak{p}/\mathfrak{a}_\mathfrak{p}$ is $\mathfrak{p}A_\mathfrak{p}/\mathfrak{a}_\mathfrak{p}$, so the fiber at $z$ is

$$(\mathcal{I}/\mathcal{I}^2)\otimes\kappa(z)=\mathfrak{a}_\mathfrak{p}/(\mathfrak{a}_\mathfrak{p}^2+\mathfrak{p}\mathfrak{a}_\mathfrak{p})=\mathfrak{a}_\mathfrak{p}/\mathfrak{p}\mathfrak{a}_\mathfrak{p}$$

The last equality is purely algebraic: if $z\in Z$, then $\mathfrak{a}\subseteq \mathfrak{p}$, and hence $\mathfrak{a}_\mathfrak{p}^2\subseteq \mathfrak{p}\mathfrak{a}_\mathfrak{p}$. By the second result of [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="eyyyt" }, elements of $\mathfrak{a}_\mathfrak{p}$ generate this ideal if and only if their images span the $\kappa(z)$-vector space $\mathfrak{a}_\mathfrak{p}/\mathfrak{p}\mathfrak{a}_\mathfrak{p}$, so the dimension of the fiber equals the minimum number of elements needed to generate $\mathcal{I}_z$. The Jacobson radical condition in this lemma is automatically satisfied, since $J(A_\mathfrak{p})=\mathfrak{p}A_\mathfrak{p}$ in the local ring $A_\mathfrak{p}$.

So far this number has been measured at a single point $z$, but we can think of it as measured in a neighborhood of $z$. Indeed, since $X$ is locally Noetherian, $A$ is Noetherian and $\mathfrak{a}$ is finitely generated, so $\mathcal{I}$ is of finite type. As we saw in [§Quasi-Coherent Sheaves](/en/math/scheme_theory/quasicoherent_sheaves){: data-lid="mu11o" }, it follows that sections generating the stalk at a point generate the whole sheaf in some neighborhood of that point. That is, the dimension of the fiber is the minimum number of equations needed to cut out $Z$ in a neighborhood of $z$.

The main point is that for a local complete intersection, this number takes exactly one value. In one direction, [Definition 1](#def1){: data-lid="k4z3f" } says that $Z$ is locally cut out by $k$ equations, so the fiber dimension is at most $k$ at every point of $Z$. In the other direction, the number cannot drop below the codimension. To see this, take an irreducible component $W$ of $Z$ passing through $z$, and let $\mathfrak{q}$ be the prime of $A$ corresponding to its generic point. Then $\mathfrak{q}A_\mathfrak{p}$ is a minimal prime over $\mathfrak{a}_\mathfrak{p}$, and by [Proposition 2](#prop2){: data-lid="b7ehx" } and [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="f8m8c" } its codimension is $\codim_XW=k$, so by [\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="19yvf" } at least $k$ elements are needed to generate $\mathfrak{a}_\mathfrak{p}$. Thus every fiber of the conormal sheaf of a local complete intersection has dimension exactly $k$. Constant fiber dimension alone, however, does not make a sheaf locally free. For example, over $A=\mathbb{K}[\x]/(\x^2)$, the module $A/(\x)$ has a $1$-dimensional fiber at the unique point of $\Spec A$, but it is not a free $A$-module. This is where the regular sequence condition comes in. The vanishing of $H_1(K(s_1,\ldots, s_k))$ used in [Proposition 4](#prop4){: data-lid="lx6qk" } means that every relation $\sum_ia_is_i=0$ is a combination of the trivial relations $s_ie_j-s_je_i$. The $a_i$ appearing in such relations all lie in $\mathfrak{a}$, so no relations among the $s_i$ remain in $\mathfrak{a}/\mathfrak{a}^2$, and freeness is guaranteed.

Making this observation precise on each chart gives the following.

::: Proposition 5
Let $\iota:Z\hookrightarrow X$ be a codimension $k$ local complete intersection in a locally Noetherian scheme $X$, with ideal sheaf $\mathcal{I}=\mathcal{I}_{Z/X}$. Then $\mathcal{I}/\mathcal{I}^2$ is a locally free sheaf of rank $k$ on $Z$.
:::
::: Proof
The claim is local, so we may assume that $X=\Spec A$ and $\mathfrak{a}=\mathcal{I}(X)=(s_1,\ldots, s_k)$, where $s_1,\ldots, s_k$ is an $A$-regular sequence. In this case, $\mathcal{I}=\widetilde{\mathfrak{a}}$ and $\mathcal{I}^2=\widetilde{\mathfrak{a}^2}$, so we need to show that $\mathfrak{a}/\mathfrak{a}^2$ is a free $A/\mathfrak{a}$-module of rank $k$.

Define an $A/\mathfrak{a}$-linear map $\psi:(A/\mathfrak{a})^{\oplus k} \rightarrow \mathfrak{a}/\mathfrak{a}^2$ by $e_i\mapsto s_i+\mathfrak{a}^2$. Since $\mathfrak{a}$ is generated by the $s_i$, $\psi$ is surjective. To show injectivity, suppose $a_1,\ldots, a_k\in A$ satisfy $\sum_ia_is_i\in \mathfrak{a}^2$. Since $\mathfrak{a}^2$ is generated by the products $s_is_j$, there exist $b_{ij}\in A$ such that $\sum_ia_is_i=\sum_{i,j}b_{ij}s_is_j$, and setting $c_i=a_i-\sum_jb_{ij}s_j$ gives $\sum_ic_is_i=0$. As seen above, the vanishing of $H_1(K(s_1,\ldots, s_k))$ implies that $c_i\in \mathfrak{a}$ for all $i$, so $a_i=c_i+\sum_jb_{ij}s_j\in \mathfrak{a}$. Hence $\sum_ia_ie_i=0$ in $(A/\mathfrak{a})^{\oplus k}$, and $\psi$ is injective.
:::

Thus the $k$ equations cutting out $Z$ locally form a basis of the conormal sheaf, and the normal direction of $Z$ has exactly as many degrees of freedom as there are equations.

We can now also verify the claim deferred just after [Example 3](#ex3){: data-lid="jgjox" }. For $A=\mathbb{K}[\x_1,\ldots, \x_4]$, let $Z=Z(\x_1,\x_2)\cup Z(\x_3,\x_4)$ be the union of two planes in $\mathbb{A}^4_\mathbb{K}=\Spec A$ meeting only at the origin. If $Z$ were a local complete intersection of codimension $k$, then by [Proposition 2](#prop2){: data-lid="sfvi7" } both irreducible components would have codimension $k$, so $k=2$, and by [Proposition 5](#prop5){: data-lid="uvy4p" } the fiber of the conormal sheaf would have dimension $2$ at every point of $Z$. To show that $Z$ is not a local complete intersection, it is therefore enough to find a point where this dimension jumps. The ideal defining $Z$ is

$$\mathfrak{a}=(\x_1,\x_2)\cap(\x_3,\x_4)=(\x_1\x_3, \x_1\x_4, \x_2\x_3, \x_2\x_4)$$

Every point of $Z$ other than the origin lies in one of the four charts $D(\x_i)$. In $A_{\x_1}$, for instance, $\x_3=\x_1^{-1}(\x_1\x_3)$ and $\x_4=\x_1^{-1}(\x_1\x_4)$ both belong to $\mathfrak{a}A_{\x_1}$, and the remaining two generators $\x_2\x_3, \x_2\x_4$ lie in the ideal generated by these two, so $\mathfrak{a}A_{\x_1}=(\x_3,\x_4)A_{\x_1}$. Here $A_{\x_1}$ and $A_{\x_1}/(\x_3)$ are both integral domains, so $\x_3,\x_4$ is a regular sequence, and the same computation works for the other three coordinates. Thus away from the origin, $Z$ is a local complete intersection of codimension $2$, and by [Proposition 5](#prop5){: data-lid="phvcn" } the fiber dimension there is $2$.

The problem is at the origin. Let $\mathfrak{m}=(\x_1,\x_2,\x_3,\x_4)$ be the corresponding maximal ideal. The homogeneous elements of $\mathfrak{m}\mathfrak{a}$ all have degree at least $3$, whereas the four generators of $\mathfrak{a}$ all have degree $2$, so the only $\mathbb{K}$-linear combination of these generators belonging to $\mathfrak{m}\mathfrak{a}$ is $0$, and hence $\mathfrak{a}/\mathfrak{m}\mathfrak{a}$ is $4$-dimensional. This vector space is already annihilated by $\mathfrak{m}$, and elements of $A\setminus \mathfrak{m}$ act on it as elements of $\mathbb{K}^\times$, so localizing at $\mathfrak{m}$ does not change it. The fiber $\mathfrak{a}_\mathfrak{m}/\mathfrak{m}\mathfrak{a}_\mathfrak{m}$ at the origin is therefore also $4$-dimensional. Hence $Z$ is not a local complete intersection, and it is also an example in which $\mathcal{I}/\mathcal{I}^2$ is not locally free.

## Hilbert Polynomial and Degree

[Definition 1](#def1){: data-lid="xyf9o" } imposes a local condition, but when a subscheme of projective space is cut out globally by homogeneous polynomials forming a single regular sequence, the local resolutions by $\mathcal{O}_X$-modules in [Proposition 4](#prop4){: data-lid="r6v6p" } glue to a single global resolution. In this section the ambient scheme is always projective space, so we change notation: $X$, which has denoted the ambient scheme until now, will denote a closed subscheme of $\mathbb{P}^n$.

::: Proposition 6
Let $\mathbb{P}^n=\Proj S_\bullet$ ($S_\bullet=\mathbb{K}[\x_0,\ldots, \x_n]$) be projective space over a field $\mathbb{K}$, and let $f_1,\ldots, f_k$ be homogeneous polynomials of degrees $d_i>0$, respectively, that form an $S_\bullet$-regular sequence. Let $X=V_+(f_1,\ldots, f_k)$, with closed embedding $\iota:X\hookrightarrow \mathbb{P}^n$ ([§Closed Subschemes of Projective Space, ⁋Proposition 1](/en/math/scheme_theory/closed_subschemes_of_projective_spaces#prop1){: data-lid="4k8jb" }). Then the following hold.

1. $\iota$ is a local complete intersection of codimension $k$, and for the affine open cover in [Definition 1](#def1){: data-lid="ouxt0" } we may take the standard charts $\{D_+(\x_m)\}_{m=0}^n$.
2. Writing $d_J=\sum_{i\in J}d_i$ for $J\subseteq \{1,\ldots, k\}$, the sequence of $\mathcal{O}_{\mathbb{P}^n}$-modules

	$$0 \rightarrow \bigoplus_{\lvert J\rvert=k}\mathcal{O}(-d_J) \rightarrow \cdots \rightarrow \bigoplus_{\lvert J\rvert=1}\mathcal{O}(-d_J) \rightarrow \mathcal{O}_{\mathbb{P}^n} \rightarrow \iota_\ast\mathcal{O}_X \rightarrow 0$$

	is exact. Here the component from a summand with $\lvert J\rvert=j$ to a summand with $\lvert J'\rvert=j-1$ is multiplication by $f_i$ with the sign of the Koszul differential if $J'=J\setminus\{i\}$, and $0$ otherwise.
:::
::: Proof
Fix a chart $D_+(\x_m)=\Spec S_{(\x_m)}$ and set $g_i=f_i/\x_m^{d_i}\in S_{(\x_m)}$, so that $X\cap D_+(\x_m)=Z(g_1,\ldots, g_k)$. 

First, decomposing $S_{\x_m}$ by degree gives

$$S_{\x_m}=\bigoplus_{j\in\mathbb{Z}}\x_m^jS_{(\x_m)}$$

where each $\x_m^jS_{(\x_m)}$ is an $S_{(\x_m)}$-module isomorphic to $S_{(\x_m)}$. Since the $g_i$ have degree $0$, the ideal they generate is compatible with this decomposition, so for any $i$

$$S_{\x_m}/(g_1,\ldots, g_i)=\bigoplus_j\x_m^j\bigl(S_{(\x_m)}/(g_1,\ldots, g_i)\bigr)$$

and since $g_{i+1}$ has degree $0$, multiplication by $g_{i+1}$ preserves each component. Thus to check whether multiplication by $g_{i+1}$ is injective on $S_{\x_m}/(g_1,\ldots, g_i)$, it suffices to check whether it is injective on $S_{(\x_m)}/(g_1,\ldots, g_i)$. Moreover, the direct sum above vanishes if and only if each of its components does, so $(g_1,\ldots, g_i)S_{\x_m}$ is a proper ideal if and only if $(g_1,\ldots, g_i)S_{(\x_m)}$ is.

Suppose now that $X\cap D_+(\x_m)\neq\emptyset$. We show that $g_1,\ldots, g_k$ is an $S_{(\x_m)}$-regular sequence. ([\[Commutative Algebra\] §Regular Local Rings, ⁋Definition 2](/en/math/commutative_algebra/regular_local_rings#def2){: data-lid="sf3zi" }) Since $Z(g_1,\ldots, g_k)\neq \emptyset$, $(g_1,\ldots, g_k)$ is a proper ideal of $S_{(\x_m)}$, and by the degree decomposition above, $(g_1,\ldots, g_k)S_{\x_m}$ is also proper. On the other hand, $\x_m$ is a unit in $S_{\x_m}$, so for each $i$ we have $(f_1,\ldots, f_i)S_{\x_m}=(g_1,\ldots, g_i)S_{\x_m}$, and $f_{i+1}$ and $g_{i+1}$ differ only by a unit. In particular, $(f_1,\ldots, f_k)S_{\x_m}$ is a proper ideal. Since localization is exact, the hypothesis implies that $f_1,\ldots, f_k$ is also an $S_{\x_m}$-regular sequence, and hence so is $g_1,\ldots, g_k$. By the degree decomposition again, $g_1,\ldots, g_k$ is then an $S_{(\x_m)}$-regular sequence. The standard affine charts $\{D_+(\x_m)\}_{m=0}^n$ form an affine open cover of $\mathbb{P}^n$, and each $X\cap D_+(\x_m)$ is either empty or cut out by the regular sequence just obtained, which proves the first result.

For the second result, let $\lvert J\rvert=j$ and trivialize the corresponding summand $\mathcal{O}(-d_J)$ over the chart $D_+(\x_m)$ by the generating section $\x_m^{-d_J}$. Then the map $\mathcal{O}(-d_J) \rightarrow \mathcal{O}(-d_{J\setminus\{i\}})$ given by multiplication by $f_i$ becomes $\x_m^{-d_J}a\mapsto \x_m^{-d_{J\setminus\{i\}}}g_ia$, which on this chart is multiplication by $g_i$. That is, the restriction of the above sequence to $D_+(\x_m)$ is the associated sheaf of $K(g_1,\ldots, g_k)$ with $\widetilde{S_{(\x_m)}/(g_1,\ldots, g_k)}$ appended. On charts meeting $X$, this is exact by the regular sequence property just obtained and [Proposition 4](#prop4){: data-lid="nucsa" }, applied to the ambient scheme $D_+(\x_m)$ and its closed subscheme $X\cap D_+(\x_m)$. On charts not meeting $X$, $(g_1,\ldots, g_k)=S_{(\x_m)}$ is the unit ideal, so all Koszul homology vanishes. In particular $H_0=S_{(\x_m)}/(g_1,\ldots, g_k)=0$, so the last term is also $0$, and the sequence is again exact. Exactness can be checked on stalks, and these charts cover $\mathbb{P}^n$, so the above sequence is exact.
:::

In this situation, each term of the Koszul complex is a finite direct sum of line bundles on projective space. The alternating sum of Euler characteristics vanishes on a finite exact sequence, and the Euler characteristics of the twisting sheaves on projective space have already been computed explicitly. Hence this single resolution determines the Hilbert polynomial of $X$ solely from the degrees of the defining equations, and the dimension and degree follow. ([§Sheaf Cohomology of Schemes, ⁋Theorem 17](/en/math/scheme_theory/sheaf_cohomology_of_schemes#thm17){: data-lid="sbic5" })

::: Corollary 7
In the situation of [Proposition 6](#prop6){: data-lid="4t69n" }, assume $X\neq \emptyset$. Then $k\leq n$, and the Hilbert polynomial of $X$ is

$$P_{\mathcal{O}_X}(t)=\sum_{J\subseteq\{1,\ldots, k\}}(-1)^{\lvert J\rvert}\binom{n+t-d_J}{n}$$

Moreover, $\dim X=n-k$ and $\deg X=d_1\cdots d_k$.
:::
::: Proof
The exact sequence of [Proposition 6](#prop6){: data-lid="yrcgj" } stays exact after tensoring with the invertible sheaf $\mathcal{O}(t)$. For a closed embedding, we also have $(\iota_\ast\mathcal{O}_X)\otimes\mathcal{O}(t)\cong \iota_\ast(\mathcal{O}_X(t))$, and $\iota_\ast$ preserves cohomology. (See the observation just before [§Sheaf Cohomology of Schemes, ⁋Theorem 9](/en/math/scheme_theory/sheaf_cohomology_of_schemes#thm9){: data-lid="xboq3" }.) Hence $\rchi(X,\mathcal{O}_X(t))=\rchi(\mathbb{P}^n,\iota_\ast\mathcal{O}_X(t))$, and applying part 2 of [§Sheaf Cohomology of Schemes, ⁋Proposition 15](/en/math/scheme_theory/sheaf_cohomology_of_schemes#prop15){: data-lid="ijrzh" } to this finite exact sequence and computing each term by [§Sheaf Cohomology of Schemes, ⁋Corollary 16](/en/math/scheme_theory/sheaf_cohomology_of_schemes#cor16){: data-lid="pudw8" } yields

$$\rchi(X,\mathcal{O}_X(t))=\sum_{j=0}^k(-1)^j\sum_{\lvert J\rvert=j}\rchi\bigl(\mathbb{P}^n,\mathcal{O}(t-d_J)\bigr)=\sum_J(-1)^{\lvert J\rvert}\binom{n+t-d_J}{n}$$

By [§Sheaf Cohomology of Schemes, ⁋Theorem 17](/en/math/scheme_theory/sheaf_cohomology_of_schemes#thm17){: data-lid="9h7mb" }, the left-hand side is $P_{\mathcal{O}_X}(t)$.

It remains only to read off the degree and leading coefficient of this polynomial. If $p$ is a polynomial of degree $m\geq 1$ with leading coefficient $c\neq 0$ and $d>0$, one computes that $p(t)-p(t-d)$ has degree $m-1$ and leading coefficient $cmd$. If $p$ is constant, then $p(t)-p(t-d)=0$.

Now set $p_0(t)=\binom{n+t}{n}$ and define $p_i(t)=p_{i-1}(t)-p_{i-1}(t-d_i)$. By induction on $i$, one shows that

$$p_i(t)=\sum_{J\subseteq\{1,\ldots, i\}}(-1)^{\lvert J\rvert}\binom{n+t-d_J}{n}$$

so $p_k$ is the polynomial obtained above. Here $p_0$ has degree $n$ and leading coefficient $1/n!$. If $k>n$, then by the above observation $p_n$ is constant and $p_{n+1}=0$, so $p_k=0$, which has degree $-\infty$. But since $X\neq\emptyset$ we have $\mathcal{O}_X\neq 0$, so by [§Sheaf Cohomology of Schemes, ⁋Theorem 17](/en/math/scheme_theory/sheaf_cohomology_of_schemes#thm17){: data-lid="hahif" } the degree of $P_{\mathcal{O}_X}$ is $\dim X\geq 0$, a contradiction. Therefore $k\leq n$.

At each step $i=1,\ldots, k$, the degree $n-i+1$ of $p_{i-1}$ is then at least $1$, so the above observation applies, and $p_i$ has degree $n-i$ and leading coefficient

$$\frac{1}{n!}\cdot nd_1\cdot (n-1)d_2\cdots (n-i+1)d_i=\frac{d_1\cdots d_i}{(n-i)!}$$

Setting $r=n-k$, we see that $P_{\mathcal{O}_X}$ has degree $r$ and leading coefficient $d_1\cdots d_k/r!$. By [§Sheaf Cohomology of Schemes, ⁋Theorem 17](/en/math/scheme_theory/sheaf_cohomology_of_schemes#thm17){: data-lid="ww8b2" } again, we have $\dim X=r=n-k$, and by [§Sheaf Cohomology of Schemes, ⁋Definition 18](/en/math/scheme_theory/sheaf_cohomology_of_schemes#def18){: data-lid="ucs8g" } we obtain $\deg X=r!\cdot d_1\cdots d_k/r!=d_1\cdots d_k$.
:::

For $k=1$, [Corollary 7](#cor7){: data-lid="fflw6" } says that a hypersurface of degree $e$ has $\deg X=e$, which agrees with the direct computation after [§Sheaf Cohomology of Schemes, ⁋Definition 18](/en/math/scheme_theory/sheaf_cohomology_of_schemes#def18){: data-lid="h6b7o" }. For general $k$, it is the simplest form of Bézout's theorem: the degree of the subscheme cut out by equations forming a regular sequence is the product of the degrees of the equations.

::: Example 8
1. In $\mathbb{P}^3_\mathbb{K}=\Proj S_\bullet$, consider the subscheme $X=V_+(f_1,f_2)$ cut out by two quadrics $f_1,f_2$ forming an $S_\bullet$-regular sequence. Here $n=3$, $k=2$, and $d_1=d_2=2$, so by [Corollary 7](#cor7){: data-lid="wkk89" } we have

	$$P_{\mathcal{O}_X}(t)=\binom{3+t}{3}-2\binom{1+t}{3}+\binom{t-1}{3}=\frac{(t+3)(t+2)(t+1)-2(t+1)t(t-1)+(t-1)(t-2)(t-3)}{6}=4t$$

	That is, $\dim X=1$ and $\deg X=1!\cdot 4=4$, and the arithmetic genus is $p_a(X)=(-1)^1\bigl(P_{\mathcal{O}_X}(0)-1\bigr)=1$. ([§Sheaf Cohomology of Schemes, ⁋Definition 18](/en/math/scheme_theory/sheaf_cohomology_of_schemes#def18){: data-lid="svv5o" })

2. Consider the twisted cubic $C$ in $\mathbb{P}^3_\mathbb{K}=\Proj \mathbb{K}[\x_0,\x_1,\x_2,\x_3]$. It is given by the morphism $\varphi:\mathbb{P}^1 \rightarrow \mathbb{P}^3_\mathbb{K}$ defined by the invertible sheaf $\mathcal{O}_{\mathbb{P}^1}(3)$ on $\mathbb{P}^1=\Proj \mathbb{K}[\y_0,\y_1]$ and its globally generating sections $\y_0^3, \y_0^2\y_1, \y_0\y_1^2, \y_1^3$. On the standard affine chart $D_+(\x_j)$, the ring homomorphism corresponding to $\varphi$ is $\x_i/\x_j\mapsto \y_0^{3-i}\y_1^i/\y_0^{3-j}\y_1^j$. To show that $\varphi$ is a closed embedding, we first show that this ring homomorphism is surjective. For convenience, write $\t=\y_1/\y_0$.
  
	First, $\varphi^{-1}(D_+(\x_0))=D_+(\y_0)=\Spec\mathbb{K}[\t]$, and the coordinates $\s_1=\x_1/\x_0$, $\s_2=\x_2/\x_0$, $\s_3=\x_3/\x_0$ of $D_+(\x_0)$ map to $\t$, $\t^2$, $\t^3$, respectively. The corresponding ring homomorphism is therefore surjective, and the isomorphism
	
	$$\mathbb{K}[\s_1,\s_2,\s_3]/(\s_2-\s_1^2, \s_3-\s_1^3)\cong\mathbb{K}[\s_1]\cong \mathbb{K}[\t]$$
	
	defined by $\s_1\mapsto \t$ shows that its kernel is precisely $(\s_2-\s_1^2, \s_3-\s_1^3)$. Similarly, on
	
	$$\varphi^{-1}(D_+(\x_1))=D_+(\y_0\y_1)=\Spec\mathbb{K}[\t,\t^{-1}]$$
	
	the coordinates $\s_1'=\x_0/\x_1$, $\s_2'=\x_2/\x_1$, $\s_3'=\x_3/\x_1$ of $D_+(\x_1)$ map to $\t^{-1}$, $\t$, $\t^2$, respectively, so the ring homomorphism is surjective, and the isomorphism
	
	$$\mathbb{K}[\s_1',\s_2',\s_3']/(\s_3'-{\s_2'}^2, \s_1'\s_2'-1)\cong\mathbb{K}[\s_2',{\s_2'}^{-1}]\cong \mathbb{K}[\t,\t^{-1}]$$
	
	defined by $\s_2'\mapsto \t$ shows that its kernel is $(\s_3'-{\s_2'}^2, \s_1'\s_2'-1)$. For the remaining two charts, if we rename $\x_i'=\x_{3-i}$, $\y_0'=\y_1$, $\y_1'=\y_0$, $\t'=\t^{-1}$, then $\varphi$ takes the same form $\x_i'\mapsto {\y_0'}^{3-i}{\y_1'}^i$. Since $D_+(\x_0')=D_+(\x_3)$ and $D_+(\x_1')=D_+(\x_2)$, the two computations above carry over directly. The standard affine charts form an affine open cover of $\mathbb{P}^3_\mathbb{K}$, and the proof of [§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="i3zxo" } showed that it suffices to verify this condition on a single affine open cover, so $\varphi$ is a closed embedding. Therefore $C\cong\mathbb{P}^1$ and $\mathcal{O}_C(1)=\varphi^\ast\mathcal{O}(1)\cong \mathcal{O}_{\mathbb{P}^1}(3)$.

	Moreover, in both of the above computations the ambient ring is an integral domain, and so are the quotients $\mathbb{K}[\s_1,\s_3]$ and $\mathbb{K}[\s_1',\s_2']$ by the first generator, so the two generators of each kernel form a regular sequence. That is, $C$ is a local complete intersection of codimension $2$. Since

	$$P_{\mathcal{O}_C}(t)=\rchi\bigl(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(3t)\bigr)=\binom{1+3t}{1}=3t+1$$

	we have $\dim C=1$ and $\deg C=1!\cdot 3=3$. 
	
	We claim that $C$ is not of the form $C=V_+(f_1,f_2)$ for any two homogeneous polynomials $f_1,f_2$ forming an $S_\bullet$-regular sequence. If it were, then $d_1d_2=3$ by [Corollary 7](#cor7){: data-lid="4l38f" }, so one of the two would have degree $1$, and $C$ would be contained in a hyperplane $V_+(H)$. But pulling $H=\sum_ia_i\x_i$ back to $C\cong\mathbb{P}^1$ gives $\sum_ia_i\y_0^{3-i}\y_1^i$, and $\y_0^3,\y_0^2\y_1,\y_0\y_1^2,\y_1^3$ are linearly independent in $\Gamma(\mathbb{P}^1,\mathcal{O}_{\mathbb{P}^1}(3))$, so all $a_i$ must be $0$. Hence no such $H$ exists. In fact, the regular sequence assumption follows automatically once $C=V_+(f_1,f_2)$. Since $\dim C=1$, both $f_1,f_2$ have positive degree. If they had a nonconstant common factor, the hypersurface it defines would be contained in $C$, giving the wrong dimension, so the two are coprime. Since $S_\bullet$ is a UFD, $f_1\mid f_2g$ then implies $f_1\mid g$, so $f_2$ is a non-zerodivisor in $S_\bullet/(f_1)$. Thus $C$ is a local complete intersection of codimension $2$ that is nevertheless not cut out globally by the vanishing of two homogeneous polynomials.
:::

---

**References**

**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/). 
