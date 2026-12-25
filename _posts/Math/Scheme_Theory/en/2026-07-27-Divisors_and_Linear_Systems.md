---
title: "Divisors and Linear Systems"
description: "We define and compare Cartier divisors and Weil divisors on schemes. We then establish the isomorphism with the Picard group and discuss linear systems and ample invertible sheaves."
excerpt: "Definitions of Cartier and Weil divisors on schemes"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/divisors_and_linear_systems
sidebar: 
    nav: "scheme_theory-en"

date: 2026-07-27
weight: 17
translated_at: 2026-07-30T08:15:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-30T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Having defined quasi-coherent sheaves and invertible sheaves in [§Quasi-Coherent Sheaves](/en/math/scheme_theory/quasicoherent_sheaves){: data-lid="o3wyy" }, we can now begin to carry out on schemes the calculations with divisors and line bundles that we did on varieties. The goal of this post is to translate the contents of [\[Algebraic Varieties\] §Divisors](/en/math/algebraic_varieties/divisors){: data-lid="tj0r1" }, [\[Algebraic Varieties\] §Line Bundles and Vector Bundles](/en/math/algebraic_varieties/line_bundles){: data-lid="uaeuj" }, and [\[Algebraic Varieties\] §Linear Systems](/en/math/algebraic_varieties/linear_systems){: data-lid="ixpqe" } into the language of schemes.

## Cartier Divisors

In [\[Algebraic Varieties\] §Divisors](/en/math/algebraic_varieties/divisors){: data-lid="cn9k7" }, we defined Weil divisors first and examined Cartier divisors afterward. This was because Cartier divisors, by adding the condition of being cut out locally by a single equation, can be defined on more general spaces, which gave us a divisor theory that works on singular varieties. Schemes are in many respects a more general setting than varieties, so instead of beginning with Weil divisors, we work from the start with Cartier divisors, the notion we will mainly use.

::: Definition 1
A closed embedding $\iota: Z \hookrightarrow X$ is called an *effective Cartier divisor* if there exists an affine open cover $\{U_i=\Spec A_i\}$ of $X$ such that for each of the closed embeddings

$$\iota\vert^{U_i}:\iota^{-1}(U_i) \rightarrow U_i$$

there exists a non-zerodivisor $s_i\in A_i=\Gamma(U_i, \mathcal{O}_X)$ for which $\iota\vert^{U_i}$ is isomorphic, as a closed embedding, to the vanishing scheme $Z(s_i)\hookrightarrow U_i$ of $s_i$. ([§Closed Subschemes, ⁋Definition 7](/en/math/scheme_theory/closed_subschemes#def7){: data-lid="l0cle" })
:::

The definition requires only that $s_i$ be a non-zerodivisor, so $Z$ can be non-reduced. A closed subvariety of an algebraic variety is always reduced, so to capture multiplicity we had to attach integer coefficients by hand, using formal sums as in [\[Algebraic Varieties\] §Divisors, ⁋Definition 1](/en/math/algebraic_varieties/divisors#def1){: data-lid="bss27" }. Now $Z$ itself carries multiplicity, so no such coefficients are needed in the effective case. For example, let $X=\Spec \mathbb{K}[\x]$ and $s=\x^2$. Since $\x^2$ is a non-zerodivisor, $Z(s)=\Spec \mathbb{K}[\x]/(\x^2)$ is an effective Cartier divisor; it is a non-reduced scheme supported at the origin, with multiplicity $2$.

The above definition is essentially a condition on each open set of a cover and so depends on the cover, but it is easily rephrased as a property of the ideal sheaf defining the closed subscheme. ([§Closed Subschemes, ⁋Definition 5](/en/math/scheme_theory/closed_subschemes#def5){: data-lid="q21yk" })

::: Proposition 2
A closed embedding $\iota: Z\hookrightarrow X$ is an effective Cartier divisor if and only if its ideal sheaf $\mathcal{I}_{Z/X}$ is an invertible sheaf. ([§Quasi-Coherent Sheaves, ⁋Definition 12](/en/math/scheme_theory/quasicoherent_sheaves#def12){: data-lid="1mq58" })
:::
::: Proof
Over an affine open subset $U=\Spec A$, the restriction of $\iota$ on the codomain is the closed embedding $Z(\mathfrak{a})\hookrightarrow U$ defined by the ideal $\mathfrak{a}=\mathcal{I}_{Z/X}(U)$, and distinct ideals define distinct closed subschemes. ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="m90t8" }) Hence $\iota\vert^U$ is isomorphic to $Z(s)\hookrightarrow U$ if and only if $\mathfrak{a}=(s)$.

For $s\in A$, consider the map $A \rightarrow (s)$, $a\mapsto as$. It is always surjective with kernel $\ann(s)$, so it is an isomorphism if and only if $s$ is a non-zerodivisor. Now suppose $\iota$ is an effective Cartier divisor and take the affine open cover $\{U_i=\Spec A_i\}$ from [Definition 1](#def1){: data-lid="zavux" }. Then $\mathcal{I}_{Z/X}(U_i)=(s_i)\cong A_i$. Moreover, $\mathcal{I}_{Z/X}$ is a quasi-coherent sheaf ([§Quasi-Coherent Sheaves, ⁋Proposition 18](/en/math/scheme_theory/quasicoherent_sheaves#prop18){: data-lid="r3n2t" }) and quasi-coherence is affine-local, so by [§Quasi-Coherent Sheaves, ⁋Theorem 10](/en/math/scheme_theory/quasicoherent_sheaves#thm10){: data-lid="ltclw" } we have $\mathcal{I}_{Z/X}\vert_{U_i}\cong \widetilde{\mathcal{I}_{Z/X}(U_i)}$. Therefore the isomorphism above yields

$$\mathcal{I}_{Z/X}\vert_{U_i}\cong \widetilde{(s_i)}\cong \widetilde{A_i}=\mathcal{O}_{U_i}$$

so $\mathcal{I}_{Z/X}$ is a locally free sheaf of rank $1$.

Conversely, suppose $\mathcal{I}_{Z/X}$ is an invertible sheaf. Given any point $x$, choose an open neighborhood $V$ with $\mathcal{I}_{Z/X}\vert_V\cong \mathcal{O}_V$, and then an affine open subset $U=\Spec A$ of $V$ containing $x$, so that $\mathcal{I}_{Z/X}(U)\cong A$. If $s$ is the image of $1\in A$ under this isomorphism, then $\mathcal{I}_{Z/X}(U)=(s)$ and $\ann(s)=0$, so $s$ is a non-zerodivisor. Such $U$ cover $X$, so the condition of [Definition 1](#def1){: data-lid="dvvn9" } is satisfied.
:::

The map $A\rightarrow \mathcal{I}_{Z/X}(U)$ used in the proof cleanly separates the two requirements of [Definition 1](#def1){: data-lid="lfc44" }. Surjectivity requires that the ideal $\mathcal{I}_{Z/X}(U)$ be generated by a single $s$, that is, that $Z$ be cut out by a single equation on $U$. The non-zerodivisor condition then says that $\ann(s)=0$, which makes the map injective and yields $\mathcal{I}_{Z/X}\vert_U\cong \mathcal{O}_U$. If we drop the non-zerodivisor condition, allowing each $s_i$ to be an arbitrary element of $A_i$, the resulting condition is called *locally principal*. Thus an effective Cartier divisor is a locally principal closed subscheme whose local equations can be chosen to be non-zerodivisors.

The most basic property of an effective Cartier divisor is that it always has codimension $1$.

::: Proposition 3
For an effective Cartier divisor $\iota:Z\hookrightarrow X$ on a locally Noetherian scheme $X$, every irreducible component of $Z$ has codimension $1$ in $X$.
:::
::: Proof
Codimension is computed locally, so it suffices to work on one member of the affine open cover $\{U_i=\Spec A_i\}$ in [Definition 1](#def1){: data-lid="z1p7n" }, where $Z\cap U_i=Z(s_i)$ with $s_i\in A_i$ a non-zerodivisor. If an irreducible component $W$ of $Z$ meets $U_i$, then $W\cap U_i$ is an irreducible component of $Z(s_i)$. By [§Dimension, ⁋Proposition 13](/en/math/scheme_theory/dimension#prop13){: data-lid="plfq0" }, every component of $Z(s_i)$ has codimension $0$ or $1$ in $U_i$; a component of codimension $0$ corresponds to an irreducible component of $U_i$ itself, i.e., to a minimal prime ideal $\mathfrak{p}$ of $A_i$. If $W\cap U_i$ were such a component, then $s_i$ would vanish on it, so $s_i\in \mathfrak{p}$. But in a Noetherian ring a non-zerodivisor belongs to no minimal prime ideal ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="k7grl" }), contradicting the assumption that $s_i$ is a non-zerodivisor. Hence $W\cap U_i$ has codimension $1$, and by [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="x72h2" } $W$ also has codimension $1$ in $X$.
:::

The proof used the requirement that $s_i$ be a non-zerodivisor only to ensure that $s_i$ belongs to no minimal prime ideal of $A_i$. Geometrically, this means that $s_i$ does not vanish identically on any irreducible component of $X$. If we remove this requirement from [Definition 1](#def1){: data-lid="3u7vz" }, the equation $s_i$ can swallow an entire component instead of cutting it, in which case $Z$ is itself a component of $X$ rather than a subscheme of codimension $1$. The following example shows how this happens.

::: Example 4
Let $X=\Spec \mathbb{K}[\x,\y]/(\x\y)$ be the union of the two coordinate axes in the plane, and let $Z=Z(\x)$. Since this is the vanishing scheme of the single global section $\x$, taking $X$ itself as a cover shows that $Z\hookrightarrow X$ is locally principal.

However, this is not an effective Cartier divisor. Since $\mathbb{K}[\x,\y]/(\x\y,\x)\cong\mathbb{K}[\y]$, $Z$ is the $\y$-axis, one of the two irreducible components of $X$, so it has codimension $0$ in $X$. But by [Proposition 3](#prop3){: data-lid="yij5e" }, an irreducible component of an effective Cartier divisor must have codimension $1$.

Algebraically, [Proposition 2](#prop2){: data-lid="9wme8" } tells us the same thing. Any affine open subset $U=\Spec A$ containing the origin meets both coordinate axes, so $\y$ is nonzero in $A$, and the generator $\x$ of $\mathcal{I}_{Z/X}(U)$ is a zerodivisor killing it. Hence this ideal can never be a free module.
:::

Codimension failed to behave as expected in this example because $\x$ was contained in a minimal prime ideal. Requiring an element to be a non-zerodivisor avoids not only such minimal prime ideals but all associated prime ideals. For example, consider the scheme defined by

$$A=\mathbb{K}[\x,\y]/(\x^2,\x\y)$$

Since $(\x^2,\x\y)=(\x)\cap(\x^2,\y)$, we have $\Ass(A)=\{(\x),(\x,\y)\}$, so this scheme is the $\y$-axis with an embedded point at the origin. Here $\y$ does not belong to the unique minimal prime ideal $(\x)$, so $Z(\y)$ swallows no component and has codimension $1$; but since $\x\y=0$ and $\x\neq 0$, $\y$ is a zerodivisor with $\ann(\y)=(\x)$. Therefore $Z(\y)\hookrightarrow \Spec A$ has codimension $1$ but is not an effective Cartier divisor, which also shows that the converse of [Proposition 3](#prop3){: data-lid="gybkf" } fails in general.

In both examples, the problem was that the local ring at the point in question was not even a domain. If we exclude this situation, the converse of [Proposition 3](#prop3){: data-lid="8x03f" } holds.

::: Proposition 5
Let $X$ be a locally Noetherian integral scheme that is factorial. ([§Algebraic Structure of Schemes, ⁋Definition 7](/en/math/scheme_theory/algebra_of_schemes#def7){: data-lid="u85mp" }) Then any integral closed subscheme $\iota:Z\hookrightarrow X$ of codimension $1$ is an effective Cartier divisor.
:::
::: Proof
Since $X$ is integral, for any affine open subset $U=\Spec A$ the ring $A$ is a Noetherian domain, and in particular every element of $A$ other than $0$ is a non-zerodivisor.

There is nothing to check at points outside $Z$. Since $Z$ is closed, such a point has an affine open neighborhood disjoint from $Z$, on which $Z$ is $Z(1)=\emptyset$, so the condition of [Definition 1](#def1){: data-lid="5t9k7" } is satisfied with $s=1$.

Now let $z\in Z$, and take an affine open subset $U=\Spec A$ containing $z$. Since $Z$ is integral, $\mathfrak{p}=\mathcal{I}_{Z/X}(U)$ is a prime ideal, and by [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="yoa91" }, to say that $Z$ has codimension $1$ is to say that $\mathfrak{p}$ has codimension $1$. Let $\mathfrak{q}\supseteq \mathfrak{p}$ be the prime ideal corresponding to $z$. Since $X$ is factorial, $A_\mathfrak{q}=\mathcal{O}_{X,z}$ is a Noetherian local UFD, and $\mathfrak{p}A_\mathfrak{q}$ is a prime ideal of codimension $1$. By part 1 of [\[Commutative Algebra\] §Homological Criterion for Regularity, ⁋Lemma 8](/en/math/commutative_algebra/homological_criterion_for_regularity#lem8){: data-lid="oekvy" }, $\mathfrak{p}A_\mathfrak{q}$ is principal.

Write $\mathfrak{p}A_\mathfrak{q}=(t)$. Since elements outside $\mathfrak{q}$ are units in $A_\mathfrak{q}$, we may choose $f\in A$ so that $t=f/1$. Since $\mathfrak{p}A_\mathfrak{q}\cap A=\mathfrak{p}$, we have $f\in \mathfrak{p}$. As $A$ is Noetherian, $\mathfrak{p}$ is generated by finitely many elements $p_1,\ldots, p_n$, and since each $p_i/1$ belongs to $(f)A_\mathfrak{q}$, there exists $g_i\notin \mathfrak{q}$ such that $g_ip_i\in (f)$. Set $g=g_1\cdots g_n$. Then $g\notin\mathfrak{q}$ because $\mathfrak{q}$ is prime, and $\mathfrak{p}A_g=(f)$ in $A_g$.

Thus $D(g)$ is an affine open neighborhood of $z$ on which $Z$ is $Z(f)$, and since $A_g$ is a domain and $f\neq 0$, $f$ is a non-zerodivisor. The open sets obtained in this way cover $X$, so by [Definition 1](#def1){: data-lid="y2exg" }, $\iota$ is an effective Cartier divisor.
:::

Thus, under the above hypotheses, the topological condition of having codimension $1$ is enough by itself to recover a single equation. It is known that a scheme all of whose local rings are regular local rings is factorial, so this result holds in particular for regular schemes. In general we cannot expect such a recovery, so we take the data of local equations themselves as our objects and collect them together. The individual equations need not be functions on $U_i$; only their ratios on overlaps are controlled. Below, $K(U)$ denotes the total quotient ring of [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="h3mv2" }.

::: Definition 6
A *Cartier divisor* on a locally Noetherian scheme $X$ is a collection of data $\{(U_i,f_i)\}$, consisting of an affine open cover $\{U_i\}$ of $X$ and elements $f_i\in K(U_i)^\times$, such that for any $i,j$, $f_i/f_j$ is a section of $\mathcal{O}_X^\times$ on $U_i\cap U_j$. Two such collections $\{(U_i,f_i)\}$ and $\{(V_j,g_j)\}$ are regarded as the same Cartier divisor if for any $i,j$, $f_i/g_j$ is a section of $\mathcal{O}_X^\times$ on $U_i\cap V_j$. Cartier divisors form a group under the addition

$$\{(U_i,f_i)\}+\{(V_j,g_j)\}=\{(W, (f_ig_j)\vert_W)\}$$

where $W$ ranges over the affine open subsets contained in each $U_i\cap V_j$. We denote this group by $\CaDiv(X)$.
:::

This is the same definition as in [\[Algebraic Varieties\] §Divisors, ⁋Definition 12](/en/math/algebraic_varieties/divisors#def12){: data-lid="njfvd" }, except that each $f_i$ comes from $K(U_i)^\times$, which varies with $U_i$, rather than from a single function field. The associated points of an open subset $W\subseteq U$ are precisely the associated points of $U$ lying in $W$ ([§Algebraic Structure of Schemes, ⁋Definition 8](/en/math/scheme_theory/algebra_of_schemes#def8){: data-lid="72n58" }), so there is a restriction $K(U)^\times\rightarrow K(W)^\times$, which lets us pass to refinements. Hence below we interpret data given on non-affine covers in the same way.

A Cartier divisor for which every $f_i$ lies in $\Gamma(U_i,\mathcal{O}_X)$ is called *effective*, and one easily checks that this is compatible with the above equivalence relation. Indeed, if $f_i$ lies in $\Gamma(U_i,\mathcal{O}_X)$ and $f_i/g_j$ is an invertible section on $U_i\cap V_j$, then $g_j=f_i\cdot(f_i/g_j)^{-1}$ is also a section of $\mathcal{O}_X$ there, and since the sets $U_i\cap V_j$ cover $V_j$, $g_j$ lies in $\Gamma(V_j,\mathcal{O}_X)$. Our first result about $\CaDiv(X)$ is that this algebraically defined notion coincides with the one in [Definition 1](#def1){: data-lid="4r0j5" }.

::: Proposition 7
For a locally Noetherian scheme $X$, effective Cartier divisors $\iota:Z\hookrightarrow X$ and effective elements of $\CaDiv(X)$ are in one-to-one correspondence.
:::
::: Proof
Let $D=\{(U_i,f_i)\}$ be effective. That $f_i\in \Gamma(U_i,\mathcal{O}_X)$ is an element of $K(U_i)^\times$ means that $f_i$ is a non-zerodivisor. Consider the ideal $(f_i)$ on each $U_i$. Since $f_i/f_j$ is a unit on overlaps, these ideals define the same ideal sheaf there, and hence, by [§Closed Subschemes, ⁋Proposition 6](/en/math/scheme_theory/closed_subschemes#prop6){: data-lid="l08fk" }, they glue to a single closed subscheme $Z$ of $X$. This $Z$ satisfies the condition of [Definition 1](#def1){: data-lid="t5hog" } by construction.

Conversely, suppose an effective Cartier divisor $\iota:Z\hookrightarrow X$ and the data $\{(U_i,s_i)\}$ of [Definition 1](#def1){: data-lid="yyacd" } are given. Since $s_i$ is a non-zerodivisor, we have $s_i\in K(U_i)^\times$. On overlaps, $\mathcal{I}_{Z/X}$ is generated by $s_i$ and also by $s_j$, so at each point we have $s_i=us_j$ for a local unit $u$. Since $s_i$ and $s_j$ are non-zerodivisors, this $u$ is uniquely determined, so these units glue to a section over the entire overlap. Thus $\{(U_i,s_i)\}$ is an effective Cartier divisor. The two constructions are immediately seen to be mutually inverse, since both simply pass along the elements that locally generate $\mathcal{I}_{Z/X}$.
:::

In view of this, we do not distinguish between effective Cartier divisors and effective elements of $\CaDiv(X)$. For a general Cartier divisor, we can write $f_i$ on each $U_i$ as a ratio of two non-zerodivisors, so locally it is the difference of two effective Cartier divisors; in this sense, $\CaDiv(X)$ is locally generated by the closed subschemes of [Definition 1](#def1){: data-lid="viz71" }.

A Cartier divisor of the form $\{(X,f)\}$, defined by a single $f\in K(X)^\times$, is denoted by $\divisor(f)$ and called a *principal divisor*. By definition a Cartier divisor is always given locally by a single function, so the issue here is whether these local data can be assembled into a single global function. The principal divisors form a subgroup, which we denote by $\Prin(X)$. This defines the quotient group

$$\CaCl(X)=\CaDiv(X)/\Prin(X)$$

and we call two Cartier divisors *linearly equivalent* if their difference is principal.

## $\mathcal{O}_X(D)$ and the Picard Group

The data $\{(U_i,f_i)\}$ of a Cartier divisor specify a function on each piece and control only the ratios of these functions on overlaps. This is precisely how an invertible sheaf is described by local trivializations and transition functions, so we can associate an invertible sheaf to a divisor. Throughout this section, let $X$ be an *integral* Noetherian scheme. Then $K(X)$, the local ring at the generic point, is a field, and it contains $\Gamma(V,\mathcal{O}_X)$ as a subring for any non-empty open set, so below we can treat rational functions as elements of a single $K(X)$.

::: Definition 8
For an integral Noetherian scheme $X$ and a Cartier divisor $D=\{(U_i,f_i)\}$, we define the $\mathcal{O}_X$-module $\mathcal{O}_X(D)$ on $X$ by setting, for each non-empty open subset $V$,

$$\Gamma(V,\mathcal{O}_X(D))=\{g\in K(X)\mid gf_i\in \Gamma(V\cap U_i,\mathcal{O}_X)\text{ for all $i$}\}$$

and setting $\Gamma(\emptyset,\mathcal{O}_X(D))=0$. Here the restriction maps between non-empty open subsets send each element of $K(X)$ to itself.
:::

We already met this in [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Definition 17](/en/math/algebraic_varieties/line_bundles#def17){: data-lid="d3tpy" }: we constructed a line bundle using $f_i/f_j$ as transition functions and then verified that its sections are the rational functions satisfying $\divisor(g)+D\geq 0$. [Definition 8](#def8){: data-lid="ocao8" } defines the sheaf $\mathcal{O}_X(D)$ in the same way: $\Gamma(V,\mathcal{O}_X(D))$ is the collection of rational functions whose poles are no worse than $D$ allows.

Since the condition in the definition can be checked in a neighborhood of each point, $\mathcal{O}_X(D)$ is indeed a sheaf, closed under multiplication by $\mathcal{O}_X$. Moreover, this sheaf is independent of the choice of data representing $D$. If other data $\{(V_j,g_j)\}$ give the same Cartier divisor, then $f_i/g_j$ is an invertible section on the overlap, so on each $V\cap U_i\cap V_j$, $gf_i$ is a section of $\mathcal{O}_X$ if and only if $gg_j$ is. If $D$ is effective, then $\mathcal{O}_X\subseteq \mathcal{O}_X(D)$, whereas the sheaf associated to $-D$ is the sheaf of functions vanishing on $D$, that is, the ideal sheaf of the closed subscheme given by [Proposition 7](#prop7){: data-lid="e1jz2" }.

::: Proposition 9
For an integral Noetherian scheme $X$ and Cartier divisors $D,D'$, the following hold.

1. $\mathcal{O}_X(D)$ is an invertible sheaf, and $\mathcal{O}_X(D)\vert_{U_i}$ is generated by $f_i^{-1}$.
2. Multiplication inside $K(X)$ gives an isomorphism $\mathcal{O}_X(D)\otimes_{\mathcal{O}_X}\mathcal{O}_X(D')\cong \mathcal{O}_X(D+D')$.
3. $\mathcal{O}_X(D)\cong \mathcal{O}_X$ if and only if $D$ is principal.
:::
::: Proof
For (1), let $V\subseteq U_i$ be an open subset. Since $f_j=f_i\cdot(f_j/f_i)$ and $f_j/f_i$ is an invertible section on $U_i\cap U_j$, the condition $gf_i\in \Gamma(V,\mathcal{O}_X)$ automatically implies $gf_j\in\Gamma(V\cap U_j,\mathcal{O}_X)$. Hence

$$\Gamma(V,\mathcal{O}_X(D))=f_i^{-1}\Gamma(V,\mathcal{O}_X)$$

and since $f_i\in K(X)^\times$, the map $g\mapsto gf_i$ is an isomorphism $\mathcal{O}_X(D)\vert_{U_i} \rightarrow \mathcal{O}_{U_i}$. Thus $\mathcal{O}_X(D)$ is a locally free sheaf of rank $1$.

For (2), let $D'=\{(V_j,g_j)\}$ and represent $D+D'$ by $\{(U_i\cap V_j, f_ig_j)\}$. By (1), the three sheaves are free modules on $U_i\cap V_j$ generated by $f_i^{-1}$, $g_j^{-1}$, and $(f_ig_j)^{-1}$, respectively. The multiplication map $\mathcal{O}_X(D)\otimes \mathcal{O}_X(D') \rightarrow \mathcal{O}_X(D+D')$ sends a generator to a generator, so it is an isomorphism on each piece and therefore an isomorphism globally.

For (3), if $D=\divisor(h)$, then $\mathcal{O}_X(D)=h^{-1}\mathcal{O}_X\cong \mathcal{O}_X$. Conversely, suppose an isomorphism $\psi:\mathcal{O}_X \rightarrow \mathcal{O}_X(D)$ is given, and let $h=\psi(1)\in \Gamma(X,\mathcal{O}_X(D))\subseteq K(X)$. Then $h$ generates $\mathcal{O}_X(D)$ on each $U_i$, so comparison with (1) shows that $h$ and $f_i^{-1}$ differ by a section of $\mathcal{O}_X^\times$, i.e., that $f_i/h^{-1}=hf_i$ is an invertible section on $U_i$. Hence by the equivalence relation of [Definition 6](#def6){: data-lid="a2few" }, $\{(U_i,f_i)\}$ and $\{(X,h^{-1})\}$ define the same Cartier divisor, so $D=\divisor(h^{-1})$.
:::

By this proposition, $D\mapsto \mathcal{O}_X(D)$ defines a group homomorphism $\CaDiv(X)\rightarrow\Pic(X)$ whose kernel is precisely $\Prin(X)$, so its image is isomorphic to $\CaCl(X)=\CaDiv(X)/\Prin(X)$. The following theorem completes this result by showing that the homomorphism is surjective and hence gives a canonical isomorphism $\CaCl(X)\cong \Pic(X)$.

::: Theorem 10
For an integral Noetherian scheme $X$, the map $D\mapsto \mathcal{O}_X(D)$ induces an isomorphism $\CaCl(X)\cong\Pic(X)$.
:::
::: Proof
By [Proposition 9](#prop9){: data-lid="5x1a4" } the induced homomorphism is injective, so it suffices to show surjectivity. Let $\mathcal{L}$ be an invertible sheaf with trivializations $\psi_i:\mathcal{O}_{U_i} \rightarrow \mathcal{L}\vert_{U_i}$. Trivializations restrict to open subsets, so by covering each $U_i$ with affine open subsets and refining, we may assume from the outset that $\{U_i\}$ is an affine open cover. Now let $t_i=\psi_i(1)$ be the generating section of $\mathcal{L}$ over $U_i$. On overlaps there are unique sections $g_{ij}\in \Gamma(U_i\cap U_j,\mathcal{O}_X)^\times$ such that $t_j=g_{ij}t_i$, and these satisfy $g_{ij}g_{jk}=g_{ik}$.

Observe first that $g_{ii}=1$ and $g_{ji}=g_{ij}^{-1}$. Fix a non-empty $U_{i_0}$ and set $f_i=g_{ii_0}\in \Gamma(U_i\cap U_{i_0},\mathcal{O}_X)^\times$. Since $X$ is integral, this is an element of $K(X)^\times$, and by the cocycle condition, $f_i/f_j=g_{ii_0}g_{i_0j}=g_{ij}$ on $U_i\cap U_j\cap U_{i_0}$. Since $X$ is irreducible, this open set is dense in $U_i\cap U_j$, and since $\Gamma(U_i\cap U_j,\mathcal{O}_X)$ embeds into $K(X)$, the equality holds on all of $U_i\cap U_j$. In particular, $f_i/f_j$ is an invertible section on overlaps, so $D=\{(U_i,f_i)\}$ is a Cartier divisor.

We now show that $\mathcal{O}_X(D)\cong \mathcal{L}$. By [Proposition 9](#prop9){: data-lid="16615" }, $\mathcal{O}_X(D)\vert_{U_i}$ is generated by $f_i^{-1}$, so sections over $V\subseteq U_i$ satisfy $gf_i\in \Gamma(V,\mathcal{O}_X)$, and

$$\varphi_i:\mathcal{O}_X(D)\vert_{U_i} \rightarrow \mathcal{L}\vert_{U_i};\qquad g\mapsto (gf_i)\cdot t_i$$

is an isomorphism. On overlaps, $t_i=g_{ji}t_j$ and $g_{ji}=f_j/f_i$, so

$$\varphi_i(g)=(gf_i)\cdot\frac{f_j}{f_i}t_j=(gf_j)\cdot t_j=\varphi_j(g)$$

and the $\varphi_i$ glue to a single isomorphism $\mathcal{O}_X(D)\cong\mathcal{L}$.
:::

Thus, on an integral Noetherian scheme, working with invertible sheaves is the same as working with Cartier divisors up to linear equivalence. The same correspondence for varieties is [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Proposition 19](/en/math/algebraic_varieties/line_bundles#prop19){: data-lid="r4lfs" }.

## Weil Divisors

Before turning to linear systems, we take a brief look at Weil divisors. As mentioned above, Weil divisors were defined only on better spaces than Cartier divisors, and our first task is to carry this over to the language of schemes. To define Weil divisors, we must be able to define the orders of the zeros and poles of a rational function along each codimension $1$ part, and for this the local ring at the corresponding point must be a discrete valuation ring. It is not very clear what this condition means in practice, however, so we assume normality instead. ([§Algebraic Structure of Schemes, ⁋Definition 6](/en/math/scheme_theory/algebra_of_schemes#def6){: data-lid="m16bz" }) In [Lemma 11](#lem11){: data-lid="hnya7" } we will verify that under this assumption the local rings at codimension $1$ parts are DVRs.

So let $X$ be a normal integral Noetherian scheme. Since $X$ is integral, any affine open subset is the spectrum of a domain, so the only associated point of $X$ is the generic point $\xi$. The total quotient ring of [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="6ism9" } is then the function field

$$K(X)=\mathcal{O}_{X,\xi}$$

defined in [§Properties of Scheme Morphisms, §§Rational Maps](/en/math/scheme_theory/properties_of_scheme_morphisms#rational-maps){: data-lid="h2w86" }, and for any non-empty open subset $V$, we can view $\Gamma(V,\mathcal{O}_X)$ as a subring of $K(X)$. In particular, the local ring $\mathcal{O}_{X,x}$ at any point $x$ is also a subring of $K(X)$, with fraction field $K(X)$. Since these embeddings are compatible with restricting and taking germs, one easily checks that the equality

$$\Gamma(V,\mathcal{O}_X)=\bigcap_{x\in V}\mathcal{O}_{X,x}$$

holds inside $K(X)$. Thus whether a rational function is regular on an open set can be decided from the local rings at its points.

::: Lemma 11
For a normal integral Noetherian scheme $X$, the following hold.

1. If $Y$ is a codimension $1$ irreducible closed subset of $X$ with generic point $\eta$, then $\mathcal{O}_{X,\eta}$ is a discrete valuation ring.
2. For any $f\in K(X)^\times$, there are only finitely many codimension $1$ irreducible closed subsets $Y$ for which the valuation of $f$ in $\mathcal{O}_{X,\eta}$ is not $0$.
:::
::: Proof
For (1), $R=\mathcal{O}_{X,\eta}$ is a normal domain since $X$ is normal, and it is Noetherian since $X$ is locally Noetherian. Also, by [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="0ut8h" } we have $\dim R=\codim_X Y=1$, so the maximal ideal of $R$ is a prime ideal of codimension $1$. Applying [\[Commutative Algebra\] §Regular Local Rings, ⁋Theorem 10](/en/math/commutative_algebra/regular_local_rings#thm10){: data-lid="4odxe" } to the normal domain $R$ itself gives the (R1) condition, i.e., that the localization at any codimension $1$ prime ideal is a discrete valuation ring. Apply this to the maximal ideal of $R$; since $R$ is a local ring, $R$ itself is a discrete valuation ring.

For (2), since $X$ is Noetherian, it is covered by finitely many affine open subsets $U_1,\ldots, U_r$. Each $Y$ meets some $U_k$, and then $Y\cap U_k$ is a codimension $1$ irreducible closed subset of $U_k$ with the same generic point $\eta$, so it suffices to fix a single $U=\Spec A$ and prove finiteness on it. Here $A$ is a Noetherian domain and $\Frac(A)=K(X)$, so we can write $f=a/b$ with $a,b\in A\setminus\{0\}$. Let $\mathfrak{p}$ be the codimension $1$ prime ideal corresponding to $Y\cap U$, so that $\mathcal{O}_{X,\eta}=A_\mathfrak{p}$. If $a,b\notin \mathfrak{p}$, then both $a$ and $b$ are units in $A_\mathfrak{p}$, so the valuation of $f$ is $0$. Therefore, if the valuation is not $0$, then $\mathfrak{p}$ contains $(a)$ or $(b)$, and since it has codimension $1$, it is a minimal prime ideal containing $(a)$ or $(b)$. But for an ideal $\mathfrak{a}$ of the Noetherian ring $A$, we have $\mathfrak{a}=\ann(A/\mathfrak{a})$, so all minimal prime ideals containing $\mathfrak{a}$ belong to $\Ass(A/\mathfrak{a})$, and this set is finite. ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="y74eg" }, part 1) Hence there are only finitely many such $\mathfrak{p}$.
:::

Let $Y$ and its generic point $\eta$ be as in part 1 of [Lemma 11](#lem11){: data-lid="o67lo" }. If we choose a uniformizer $\pi$ of the DVR $\mathcal{O}_{X, \eta}$, any $f\in K(X)^\times$ can be written uniquely as

$$f=\pi^nu,\qquad u\in \mathcal{O}_{X,\eta}^\times$$

and the integer $n$ is independent of the choice of $\pi$. We denote it by $\ord_Y(f)$. Since exponents add when two elements are multiplied, $\ord_Y:K(X)^\times \rightarrow \mathbb{Z}$ is a group homomorphism; it is precisely the discrete valuation of $\mathcal{O}_{X,\eta}$.

::: Definition 12
A codimension $1$ irreducible closed subset of a normal integral Noetherian scheme $X$ is called a *prime divisor*, and an element of the free abelian group $\Div(X)$ generated by the prime divisors is called a *Weil divisor* on $X$. A Weil divisor $D=\sum_Y n_YY$ is called *effective* if all $n_Y$ are non-negative, and we then write $D\geq 0$.
:::

That is, a Weil divisor is a formal sum of codimension $1$ closed sets with integer coefficients, where each coefficient records the order of the zero or pole of a function along the corresponding prime divisor. This translates the Weil divisors of [\[Algebraic Varieties\] §Divisors, ⁋Definition 1](/en/math/algebraic_varieties/divisors#def1){: data-lid="blauc" } into the language of schemes, and the following definition is what actually records these orders.

::: Definition 13
For a normal integral Noetherian scheme $X$ and $f\in K(X)^\times$, we again call

$$\divisor(f)=\sum_Y \ord_Y(f)\cdot Y\in \Div(X)$$

the principal divisor of $f$. Two Weil divisors $D_1,D_2$ are linearly equivalent if $D_1-D_2=\divisor(f)$ for some $f\in K(X)^\times$, and the quotient group

$$\Cl(X)=\Div(X)/\{\divisor(f)\mid f\in K(X)^\times\}$$

is called the *divisor class group* of $X$.
:::

Part 2 of [Lemma 11](#lem11){: data-lid="xivpg" } guarantees that this sum is finite. Since each $\ord_Y$ is a group homomorphism, so is $\divisor:K(X)^\times \rightarrow \Div(X)$, and therefore the principal divisors form a subgroup of $\Div(X)$ and $\Cl(X)$ is well-defined.

As mentioned at the beginning of this post, in [\[Algebraic Varieties\] §Divisors](/en/math/algebraic_varieties/divisors){: data-lid="opt9e" } Weil divisors and Cartier divisors were basically the same thing, differing only in that Cartier divisors are defined by a slightly stronger condition and hence make sense on worse spaces. That these two notions are *basically the same* is the content of [\[Algebraic Varieties\] §Divisors, ⁋Proposition 14](/en/math/algebraic_varieties/divisors#prop14){: data-lid="zb7j3" }, and the scheme version of this proposition is as follows.

::: Proposition 14
Let $X$ be a normal integral Noetherian scheme, and for each Cartier divisor $\{(U_i, f_i)\}$ and prime divisor $Y$, choose $i$ so that $Y\cap U_i\neq\emptyset$. Then the formula

$$\{(U_i,f_i)\}\mapsto \sum_Y \ord_Y(f_i)\cdot Y$$

defines an injective group homomorphism $\CaDiv(X) \rightarrow \Div(X)$ sending principal divisors to principal divisors. If $X$ is factorial, this is an isomorphism, and hence $\CaCl(X)\cong \Cl(X)$.
:::
::: Proof
First, the above formula is independent of the choice of $i$. If $Y$ meets both $U_i$ and $U_j$, then $Y\cap U_i$ and $Y\cap U_j$ are two non-empty open subsets of the irreducible space $Y$, so they intersect, and since the generic point $\eta$ belongs to every non-empty open subset of $Y$, we have $\eta\in U_i\cap U_j$. Since $f_i/f_j$ is a section of $\mathcal{O}_X^\times$ on this overlap, it is a unit in $\mathcal{O}_{X,\eta}$, and hence $\ord_Y(f_i)=\ord_Y(f_j)$. That the sum is finite follows from part 2 of [Lemma 11](#lem11){: data-lid="227wl" } and the fact that $X$ is covered by finitely many $U_i$. Since adding Cartier divisors multiplies the $f_i$ and each $\ord_Y$ is a group homomorphism, this correspondence is a group homomorphism. That $\divisor(f)=\{(X,f)\}$ is sent to the $\divisor(f)$ of [Definition 13](#def13){: data-lid="qamdv" } is immediate from the definition.

We now show injectivity. If the image of $D=\{(U_i,f_i)\}$ is $0$, then for each $i$ we have $\ord_Y(f_i)=0$ for every prime divisor $Y$ meeting $U_i$. We show that $f_i$ is an invertible section on $U_i$. Applying the equality $\Gamma(V,\mathcal{O}_X)=\bigcap_{x\in V}\mathcal{O}_{X,x}$ from the beginning of this section to $f_i$ and $f_i^{-1}$, we see that it suffices to show $f_i\in \mathcal{O}_{X,x}^\times$ for each $x\in U_i$.

The ring $R=\mathcal{O}_{X,x}$ is a Noetherian normal local domain, and a codimension $1$ prime ideal $\mathfrak{p}$ of $R$ corresponds to a prime divisor $Y$ passing through $x$ and hence meeting $U_i$, with $R_\mathfrak{p}=\mathcal{O}_{X,\eta_Y}$. By the (S2) condition of [\[Commutative Algebra\] §Regular Local Rings, ⁋Theorem 10](/en/math/commutative_algebra/regular_local_rings#thm10){: data-lid="f5pss" }, the associated primes of a principal ideal generated by a non-zerodivisor of $R$ all have codimension $1$, so the right-hand side of the equality

$$R=\bigcap_{\text{\scriptsize $\mathfrak{p}$ associated to a non-zerodivisor}}R_\mathfrak{p}$$

given by [\[Commutative Algebra\] §Regular Local Rings, ⁋Proposition 7](/en/math/commutative_algebra/regular_local_rings#prop7){: data-lid="mmbxe" } contains the intersection over the codimension $1$ primes $\mathfrak{p}$. By assumption $\ord_Y(f_i)=0$, so $f_i$ and $f_i^{-1}$ belong to the localization at every codimension $1$ prime ideal. Hence both are elements of $R$, and $f_i\in R^\times$. Thus every $f_i$ is an invertible section on $U_i$, and by the equivalence relation of [Definition 6](#def6){: data-lid="7e6ps" }, $D$ is the same Cartier divisor as $\{(U_i,1)\}$, the identity element of $\CaDiv(X)$.

Now suppose $X$ is factorial; we show surjectivity. Let $D=\sum_Y n_YY$ be a Weil divisor and fix a point $x\in X$. Since $D$ is a finite sum, only finitely many $Y$ passing through $x$ have $n_Y\neq0$, and each corresponds to a codimension $1$ prime ideal $\mathfrak{p}_Y$ of $\mathcal{O}_{X,x}$. Since $X$ is factorial, $\mathcal{O}_{X,x}$ is a UFD, and by part 1 of [\[Commutative Algebra\] §Homological Criterion for Regularity, ⁋Lemma 8](/en/math/commutative_algebra/homological_criterion_for_regularity#lem8){: data-lid="1yd3m" }, $\mathfrak{p}_Y=(g_Y)$ is principal.

Set $f_x=\prod_Y g_Y^{n_Y}\in K(X)^\times$. The product is over these finitely many $Y$ passing through $x$. Then $E=\divisor(f_x)-D$ involves only finitely many prime divisors, and by construction none of them passes through $x$. Indeed, for a prime divisor $Y'$ passing through $x$, $\ord_{Y'}(g_Y)$ is $1$ if $Y'=Y$ and $0$ otherwise, because the prime element $g_Y$ of $\mathcal{O}_{X,x}$ belongs to $\mathfrak{p}_{Y'}$ if and only if $\mathfrak{p}_{Y'}=\mathfrak{p}_Y$. Therefore the union of the prime divisors appearing in $E$ is a closed set not containing $x$, and $\divisor(f_x)$ and $D$ agree on its complement $U_x$.

Shrinking these open sets to affine ones, we obtain an affine open cover $\{U_x\}$ of $X$. Since $\divisor(f_x)$ and $\divisor(f_{x'})$ both agree with $D$ on $U_x\cap U_{x'}$, the quotient $f_x/f_{x'}$ has $\ord$ equal to $0$ along every prime divisor meeting the overlap, and applying the injectivity argument above to the open set $U_x\cap U_{x'}$ shows that it is a section of $\mathcal{O}_X^\times$. Thus $\{(U_x,f_x)\}$ is a Cartier divisor whose image is $D$. Finally, since principal divisors correspond to principal divisors, we obtain an induced isomorphism of quotients $\CaCl(X)\cong\Cl(X)$.
:::

The final claim of [Proposition 14](#prop14){: data-lid="i6dq8" } is that the two theories of divisors agree on a factorial scheme; this extends [Proposition 5](#prop5){: data-lid="zglcf" }, which covered the effective case, to arbitrary coefficients. Combining this with [Theorem 10](#thm10){: data-lid="wdumy" }, in the factorial case we obtain $\Cl(X)\cong\CaCl(X)\cong\Pic(X)$. On a general normal scheme, the image of $\CaDiv(X)$ can be a proper subgroup of $\Div(X)$, and the difference measures the extent to which the singularities of $X$ prevent codimension $1$ parts from being cut out locally by a single equation.

## Linear Systems

We now quickly review the content of [\[Algebraic Varieties\] §Linear Systems](/en/math/algebraic_varieties/linear_systems){: data-lid="a7yj9" }. Given a divisor $D$, the natural question is which effective divisors lie in its linear equivalence class, and [Definition 8](#def8){: data-lid="7lxzt" } turns this into a question about global sections of $\mathcal{O}_X(D)$.

::: Proposition 15
Let $X$ be an integral Noetherian scheme and $D$ a Cartier divisor. For each $0\neq s\in \Gamma(X,\mathcal{O}_X(D))$, $D+\divisor(s)$ is an effective Cartier divisor, and this correspondence is a surjection onto the set of all effective Cartier divisors linearly equivalent to $D$. Moreover, two sections $s,s'$ give the same divisor if and only if $s'/s\in \Gamma(X,\mathcal{O}_X)^\times$.
:::
::: Proof
Let $D=\{(U_i,f_i)\}$. The condition $s\in\Gamma(X,\mathcal{O}_X(D))$ means that $sf_i\in \Gamma(U_i,\mathcal{O}_X)$ for all $i$, and since $D+\divisor(s)=\{(U_i,sf_i)\}$, this says precisely that $D+\divisor(s)$ is effective. Conversely, if $D'$ is effective and $D'-D=\divisor(h)$, then $D'=\{(U_i,hf_i)\}$, so $hf_i\in\Gamma(U_i,\mathcal{O}_X)$. Hence $h\in \Gamma(X,\mathcal{O}_X(D))$, and its image is $D'$.

Finally, $D+\divisor(s)=D+\divisor(s')$ is equivalent to $\divisor(s'/s)=0$, and by the equivalence relation of [Definition 6](#def6){: data-lid="4i7sk" }, this means that $s'/s$ is a section of $\mathcal{O}_X^\times$ on each $U_i$, that is, $s'/s\in \Gamma(X,\mathcal{O}_X)^\times$.
:::

Therefore, the effective divisors linearly equivalent to $D$ are in one-to-one correspondence with the elements of $\Gamma(X,\mathcal{O}_X(D))$ other than $0$, modulo the action of $\Gamma(X,\mathcal{O}_X)^\times$. When $X$ is a scheme over a field $\mathbb{K}$ and $\Gamma(X,\mathcal{O}_X)=\mathbb{K}$, this quotient is the projectivization of a vector space, recovering [\[Algebraic Varieties\] §Linear Systems, ⁋Definition 2](/en/math/algebraic_varieties/linear_systems#def2){: data-lid="tsnz6" }.

::: Definition 16
Let $X$ be an integral scheme over a field $\mathbb{K}$ satisfying $\Gamma(X,\mathcal{O}_X)=\mathbb{K}$. The *complete linear system* of an invertible sheaf $\mathcal{L}$ is

$$\lvert \mathcal{L}\rvert=\mathbb{P}(\Gamma(X,\mathcal{L}))$$

and a *linear system* of $\mathcal{L}$ is the subset $\mathbb{P}(V)\subseteq \lvert\mathcal{L}\rvert$ defined by a subspace $V\subseteq \Gamma(X,\mathcal{L})$.
:::

By [Proposition 15](#prop15){: data-lid="ol2ws" }, when $\mathcal{L}=\mathcal{O}_X(D)$, $\lvert\mathcal{L}\rvert$ is identified with the set of effective divisors linearly equivalent to $D$, and in this case we also denote it by $\lvert D\rvert$. For a linear system $\mathbb{P}(V)$, the set of points where all sections in $V$ vanish is called its *base locus*, and we saw that a linear system with empty base locus gives a morphism to projective space. ([\[Algebraic Varieties\] §Linear Systems, ⁋Definition 5](/en/math/algebraic_varieties/linear_systems#def5){: data-lid="oe4s1" }) This is the subject of our final section.

## Ample invertible sheaf

An $\mathcal{O}_X$-module $\mathcal{F}$ is called *globally generated* if at each point $x$, the stalk $\mathcal{F}_x$ is generated as an $\mathcal{O}_{X,x}$-module by the germs of global sections. This carries over to schemes the condition that the evaluation map be surjective in [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Definition 4](/en/math/algebraic_varieties/cohomology_of_projective_spaces#def4){: data-lid="3zs54" }, and for an invertible sheaf $\mathcal{L}$, a linear system $\mathbb{P}(V)$ has empty base locus if and only if the sections in $V$ globally generate $\mathcal{L}$.

Generating sections determine a morphism to projective space. Let $X$ be a scheme over a ring $A$, $\mathcal{L}$ an invertible sheaf, and $s_0,\ldots, s_n\in \Gamma(X,\mathcal{L})$ sections globally generating it. For each $i$,

$$X_{s_i}=\{x\in X\mid \text{$(s_i)_x$ generates $\mathcal{L}_x$}\}$$

is an open set, because on a trivializing open set of $\mathcal{L}$, $s_i$ corresponds to a single function, and the points where a function is a unit form an open set. Since the $s_i$ globally generate $\mathcal{L}$, $\{X_{s_i}\}$ is an open cover of $X$, and since $s_i$ gives a trivialization of $\mathcal{L}$ on $X_{s_i}$, the function $s_j/s_i\in \Gamma(X_{s_i},\mathcal{O}_X)$ is well-defined for each $j$. Now $D_+(\x_i)$ is isomorphic to $\Spec A[\x_0,\ldots,\x_n]_{(\x_i)}$ ([§Projective Space and the Proj Construction, ⁋Theorem 10](/en/math/scheme_theory/projective_schemes#thm10){: data-lid="lunk6" }), so the ring homomorphism

$$A[\x_0,\ldots, \x_n]_{(\x_i)} \rightarrow \Gamma(X_{s_i},\mathcal{O}_X);\qquad \frac{\x_j}{\x_i}\mapsto \frac{s_j}{s_i}$$

gives a morphism $X_{s_i} \rightarrow D_+(\x_i)$ by [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="cidwz" }. These morphisms agree on intersections because $s_k/s_i=(s_k/s_j)(s_j/s_i)$, so applying [§Morphisms of Schemes, ⁋Proposition 1](/en/math/scheme_theory/morphism_of_schemes#prop1){: data-lid="v87x4" } to the affine open cover of $X$ obtained by covering each $X_{s_i}$ with affine open subsets, we see that they define a single morphism

$$\varphi:X \rightarrow \mathbb{P}^n_A$$

Thus to choose generating sections of $\mathcal{L}$ is to choose a way of representing $X$ inside projective space.

Moreover, $\mathcal{L}$ itself is recovered from $\varphi$: we have $\mathcal{L}\cong \varphi^\ast\mathcal{O}(1)$, and this isomorphism sends $s_i$ to $\varphi^\ast\x_i$. Indeed, $\x_i$ generates $\mathcal{O}(1)$ on $D_+(\x_i)$, and $\varphi$ sends $X_{s_i}$ into $D_+(\x_i)$, so $\varphi^\ast\x_i$ trivializes $\varphi^\ast\mathcal{O}(1)$ on $X_{s_i}$, while $s_i$ trivializes $\mathcal{L}$ on the same open set. On the overlap $X_{s_i}\cap X_{s_j}$, the transition functions of the two trivializations are $s_j/s_i$ and $\varphi^\ast(\x_j/\x_i)$, respectively. These are equal by the construction of $\varphi$, so the isomorphisms on the $X_{s_i}$ given by $s_i\mapsto \varphi^\ast\x_i$ agree on overlaps and glue to an isomorphism on all of $X$.

::: Definition 17
Let $A$ be a Noetherian ring and $X$ a finite type $A$-scheme. An invertible sheaf $\mathcal{L}$ on $X$ is called *very ample* if there exist finitely many sections $s_0,\ldots, s_n\in \Gamma(X,\mathcal{L})$ globally generating $\mathcal{L}$ such that the morphism $\varphi:X \rightarrow \mathbb{P}^n_A$ they define is a locally closed embedding. ([§Closed Subschemes, ⁋Definition 8](/en/math/scheme_theory/closed_subschemes#def8){: data-lid="11qus" })
:::

Thus a very ample invertible sheaf is data realizing $X$ as a subspace of projective space, and it lets us assign coordinates to $X$ even when $X$ does not itself come embedded in projective space.

In general, however, being globally generated is a strong condition on $\mathcal{L}$. For example, if its sections fail to globally generate $\mathcal{L}$, then $\varphi$ is not even defined. Our way around this problem was to tensor $\mathcal{L}$ with itself several times. The multiplication map $\Gamma(X,\mathcal{L})^{\otimes m} \rightarrow \Gamma(X,\mathcal{L}^{\otimes m})$ produces sections of $\mathcal{L}^{\otimes m}$ from sections of $\mathcal{L}$, and in general there are also sections outside its image, so we have more sections to work with as $m$ grows. For example, on $\mathbb{P}^n$, $\Gamma(\mathcal{O}(1))$ is the $n+1$-dimensional space of linear forms, while $\Gamma(\mathcal{O}(m))$ is the $\binom{n+m}{n}$-dimensional space of homogeneous polynomials of degree $m$.

We can then ask whether $\mathcal{L}^{\otimes m}$ is very ample for some $m>0$, and [\[Algebraic Varieties\] §Linear Systems, ⁋Definition 10](/en/math/algebraic_varieties/linear_systems#def10){: data-lid="6esw5" } in fact took this as the definition of ampleness. However, this description goes through an ambient projective space, so it cannot be used unless $X$ is a finite type scheme over a Noetherian ring. We instead choose a definition that works on arbitrary Noetherian schemes, imposing a condition only on how well twisting spreads out a sheaf.

::: Definition 18
An invertible sheaf $\mathcal{L}$ on a Noetherian scheme $X$ is called *ample* if for every coherent sheaf $\mathcal{F}$ ([§Quasi-Coherent Sheaves, ⁋Definition 11](/en/math/scheme_theory/quasicoherent_sheaves#def11){: data-lid="34vt8" }) there exists $n_0$ such that for all $n\geq n_0$, $\mathcal{F}\otimes_{\mathcal{O}_X}\mathcal{L}^{\otimes n}$ is globally generated.
:::

This definition asks only for the existence of sections and does not directly mention a morphism to projective space. It is essential to impose the condition on all coherent sheaves: if we imposed it only for $\mathcal{F}=\mathcal{O}_X$, that is, if we required only that $\mathcal{L}^{\otimes n}$ be globally generated, it would carry no information about $X$ at all. Imposing it for arbitrary $\mathcal{F}$, by contrast, asks whether twisting by $\mathcal{L}$ lifts all local data on $X$ to global sections, and this is strong enough to replace the existence of an embedding. The following properties are immediate from the definition.

::: Proposition 19
For an invertible sheaf $\mathcal{L}$ on a Noetherian scheme $X$, the following hold.

1. If $X$ is affine, then $\mathcal{L}$ is always ample.
2. For $m\geq 1$, $\mathcal{L}$ is ample if and only if $\mathcal{L}^{\otimes m}$ is ample.
3. If $\mathcal{L}$ is ample and an invertible sheaf $\mathcal{M}$ is globally generated, then $\mathcal{L}\otimes_{\mathcal{O}_X}\mathcal{M}$ is also ample.
:::
::: Proof
For (1), let $X=\Spec A$ and let $\mathcal{F}$ be a coherent sheaf. Since $\mathcal{L}$ is an invertible sheaf, $\mathcal{L}^{\otimes n}$ is isomorphic to $\mathcal{O}_X$ on an open neighborhood of each point, and so $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is isomorphic to $\mathcal{F}$ on that neighborhood. Since quasi-coherence is a local condition, it follows that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is quasi-coherent, and hence is the sheaf $\widetilde{M}$ associated to some $A$-module $M$. ([§Quasi-Coherent Sheaves, ⁋Theorem 10](/en/math/scheme_theory/quasicoherent_sheaves#thm10){: data-lid="cs38j" }) The stalks of $\widetilde{M}$ are the $M_\mathfrak{p}$ ([§Quasi-Coherent Sheaves, ⁋Proposition 5](/en/math/scheme_theory/quasicoherent_sheaves#prop5){: data-lid="5aeut" }), and these are generated by the image of the module $M$ of global sections, so $\widetilde{M}$ is globally generated. Hence we can take $n_0=0$.

For (2), suppose $\mathcal{L}$ is ample. Given a coherent sheaf $\mathcal{F}$, choose $n_0$ such that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is globally generated for every $n\geq n_0$. If $k\geq n_0$, then $mk\geq n_0$, so $\mathcal{F}\otimes(\mathcal{L}^{\otimes m})^{\otimes k}$ is globally generated. Conversely, suppose $\mathcal{L}^{\otimes m}$ is ample. For each $j=0,1,\ldots, m-1$, the sheaf $\mathcal{F}\otimes\mathcal{L}^{\otimes j}$ is also coherent, so there exists $k_j$ such that $\mathcal{F}\otimes\mathcal{L}^{\otimes j}\otimes(\mathcal{L}^{\otimes m})^{\otimes k}$ is globally generated for every $k\geq k_j$. Set $k_\ast=\max_jk_j$. Any $n\geq mk_\ast$ can be written as $n=mk+j$ ($k\geq k_\ast$, $0\leq j<m$), so $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is globally generated.

For (3), first observe that the tensor product of two globally generated $\mathcal{O}_X$-modules $\mathcal{F},\mathcal{G}$ is again globally generated, because the stalk $(\mathcal{F}\otimes\mathcal{G})_x\cong \mathcal{F}_x\otimes_{\mathcal{O}_{X,x}}\mathcal{G}_x$ is generated by tensors of generators of $\mathcal{F}_x$ and $\mathcal{G}_x$, and these are tensors of germs of global sections. Now, given a coherent sheaf $\mathcal{F}$, take the $n_0$ provided by the ampleness of $\mathcal{L}$. For $n\geq n_0$ we have

$$\mathcal{F}\otimes(\mathcal{L}\otimes\mathcal{M})^{\otimes n}\cong(\mathcal{F}\otimes\mathcal{L}^{\otimes n})\otimes\mathcal{M}^{\otimes n}$$

where the first factor is globally generated, and so is the second, being a tensor power of a globally generated sheaf. Therefore the left-hand side is also globally generated.
:::

By part 1 of [Proposition 19](#prop19){: data-lid="sdzx1" }, every invertible sheaf on an affine scheme is ample, so the condition excludes nothing when $X$ is affine. Ampleness becomes a genuine restriction only when $X$ is not affine; in particular, when $X$ is projective over a Noetherian ring $A$, $\mathcal{L}$ is ample if and only if $\mathcal{L}^{\otimes m}$ is very ample for some $m>0$.

---

**References**

**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
