---
title: "Dimension"
description: "We examine several equivalent ways to define dimension in algebraic geometry, from the dimension of a topological space to the Krull dimension of the coordinate ring of an affine variety."
excerpt: "Definition of the dimension of an algebraic variety and Krull dimension"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/dimension
sidebar: 
    nav: "algebraic_varieties-en"


date: 2026-03-22
weight: 5
translated_at: 2026-08-18T20:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-23T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Dimension is one of the most fundamental invariants in geometry. It is just as important in algebraic geometry, where there are several equivalent ways to define it. In this post, we examine various ways to define the dimension of a variety.

## Dimension as a Topological Space

Since an algebraic variety is already a topological space, we can use [\[Topology\] §Dimension, ⁋Definition 10](/en/math/topology/dimension#def10){: data-lid="nsmdr" } to define the dimension of $X$ as the supremum of the lengths of strictly descending chains of irreducible closed subsets.

::: Example 1
For an infinite field $\mathbb{K}$, the only closed subsets of $\mathbb{A}^1$ are $\mathbb{A}^1$ itself and the finite sets. Therefore, the longest chains are of the form $\mathbb{A}^1 \supsetneq \{p\}$, which has length $1$, so $\mathbb{A}^1$ is $1$-dimensional according to this definition.
:::

This definition has the advantage of being purely topological. However, it is not very efficient for actual computation, since one must know all chains of irreducible closed subsets.

## Dimension of an Affine Variety

We already know that an algebraic variety is very closely related to the functions defined on it. It should therefore come as no great surprise that the algebraic structure of these functions contains information about dimension. To take this point of view, it is best to look at *affine* varieties, whose coordinate ring $\mathbb{K}[X]$ has a clean description.

::: Proposition 2
The dimension of an affine variety $X$ over an algebraically closed field $\mathbb{K}$ is equal to the Krull dimension of its coordinate ring $\mathbb{K}[X]$. ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 1](/en/math/commutative_algebra/Krull_dimension#def1){: data-lid="2sksi" })
:::

::: Proof
By [§Affine Varieties, ⁋Proposition 12](/en/math/algebraic_varieties/affine_varieties#prop12){: data-lid="6kcrj" }, there is a one-to-one correspondence between the irreducible closed subsets of an affine variety and the prime ideals of $\mathbb{K}[X]$.
:::

::: Corollary 3
For an infinite field $\mathbb{K}$, $\dim \mathbb{A}^n = n$.
:::

::: Proof
[\[Commutative Algebra\] §System of Parameters, ⁋Corollary 11](/en/math/commutative_algebra/system_of_parameters#cor11){: data-lid="icc6f" }
:::

For any prime ideal $\mathfrak{p}\subseteq \mathbb{K}[\x_1,\ldots, \x_n]$, we know that

$$\dim \mathbb{K}[\x_1,\ldots, \x_n]/\mathfrak{p}+\codim \mathfrak{p}=\dim \mathbb{K}[\x_1,\ldots, \x_n]=n\tag{$\ast$}$$

by [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="8xxpv" }. Here, the codimension of $\mathfrak{p}$ is defined in [\[Commutative Algebra\] §Krull Dimension, ⁋Definition 2](/en/math/commutative_algebra/Krull_dimension#def2){: data-lid="hvv85" } as the supremum of the lengths of chains of prime ideals contained in $\mathfrak{p}$, and geometrically it is the supremum of the lengths of chains of closed subvarieties of $\mathbb{A}^n$ containing $X=Z(\mathfrak{p})$. Since $\dim \mathbb{K}[\x_1,\ldots, \x_n]/\mathfrak{p}$ is geometrically the dimension of $Z(\mathfrak{p})$, this gives a geometric meaning to ($\ast$).

## Dimension of a Projective Variety

Problems arise when we pass to projective varieties. Recall that the only global functions on $\mathbb{P}^n$ are the constant functions. The dimension of a projective variety $X\subseteq \mathbb{P}^n$ is already defined as the dimension of a topological space, so what remains is how to compute it. The first thing that comes to mind is to take an affine chart, that is, to choose an affine open chart $U_i$ of $\mathbb{P}^n$ and consider the dimension of $X_i=X\cap U_i$ as an affine variety. However, to justify this method, one must show that any open subset has the same dimension as the original variety, so we cannot use it yet. Instead, we use the *affine cone* $C(X)$ of $X$.

For a projective variety $X\subseteq \mathbb{P}^n$, the affine cone $C(X)\subseteq \mathbb{A}^{n+1}$ is the affine variety in $\mathbb{A}^{n+1}$ defined by the homogeneous ideal of $X$, viewed as an ideal of $\mathbb{K}[\x_0,\ldots, \x_n]$. That is, if $I(X)$ is the homogeneous ideal of $X$, then the ring $S(X)$ defined by

$$S(X)=\mathbb{K}[\x_0,\ldots, \x_n]/I(X)$$

is the coordinate ring of the affine cone. The key result for computing the dimension of a projective variety is the following.

::: Proposition 4
For a projective variety $X \subseteq \mathbb{P}^n$, $\dim X = \dim S(X) - 1$.
:::

This can be shown by a computation in graded rings. In particular, $\dim C(X) = \dim X + 1$, and from this we obtain the following.

::: Proposition 5
$\dim \mathbb{P}^n = n$.
:::

::: Proof
The cone of $\mathbb{P}^n$ is $\mathbb{A}^{n+1}$ and $\dim \mathbb{A}^{n+1} = n+1$, so $\dim \mathbb{P}^n = (n+1) - 1 = n$.
:::

## Dimension of a Hypersurface

A hypersurface is a variety defined as the zero set of a single polynomial. Intuitively, adding one equation amounts to imposing one constraint, so it should reduce the dimension by one.

::: Proposition 6
For an irreducible polynomial $f \in \mathbb{K}[\x_1, \ldots, \x_n]$ over an algebraically closed field $\mathbb{K}$, the irreducible hypersurface $Z(f) \subseteq \mathbb{A}^n$ has dimension $n - 1$.
:::

::: Proof
Since $f$ is irreducible, $(f)$ is a prime ideal, and thus the coordinate ring of $Z(f)$ is $\mathbb{K}[\x_1, \ldots, \x_n]/(f)$. We now show that $(f)$ has codimension 1 in $\mathbb{K}[\x_1, \ldots, \x_n]$. Since $(0) \subsetneq (f)$ is a chain of length 1, we have $\codim(f) \ge 1$. Conversely, let $\mathfrak{q}$ be a prime ideal such that $(0) \subsetneq \mathfrak{q} \subseteq (f)$. If we factor $0 \neq g \in \mathfrak{q}$ in the UFD $\mathbb{K}[\x_1, \ldots, \x_n]$, some irreducible factor $p$ belongs to $\mathfrak{q}$. From $(p) \subseteq (f)$ we have $f \mid p$, that is, $(f) = (p) \subseteq \mathfrak{q}$, so $\mathfrak{q} = (f)$. Thus there is no other prime ideal between $(0)$ and $(f)$. Therefore $\codim(f) = 1$, and

$$\dim \mathbb{K}[\x_1, \ldots, \x_n]/(f) = \dim \mathbb{K}[\x_1, \ldots, \x_n] - \codim(f) = n - 1$$

Here the first equality follows from [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="cjjne" }.
:::

## Dimension via Function Fields

Another way to define dimension is to use the function field. The function field $K(X)$ contains the information at the generic point of the variety, and it is also a birational invariant. The following proposition, too, is deduced from an algebraic fact. ([\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 3](/en/math/commutative_algebra/noether_normalization#thm3){: data-lid="5a9n3" })

::: Proposition 7
The dimension of a variety $X$ equals the transcendence degree of its function field $K(X)$ over $\mathbb{K}$.
:::

::: Example 8
The following are examples of dimension computations using function fields.

1. $K(\mathbb{A}^n) = \mathbb{K}(\x_1, \ldots, \x_n)$, and since $\x_1, \ldots, \x_n$ are algebraically independent over $\mathbb{K}$, we have $\dim \mathbb{A}^n = n$.
2. $K(V(\y - \x^2)) = \mathbb{K}(\x)$, and since $\x$ is algebraically independent over $\mathbb{K}$, we have $\dim V(\y - \x^2) = 1$. This agrees with the intuition that a parabola is a curve.
3. $K(\mathbb{P}^n) = \mathbb{K}(\x_1/\x_0, \ldots, \x_n/\x_0)$, and since $\x_1/\x_0, \ldots, \x_n/\x_0$ are algebraically independent over $\mathbb{K}$, we have $\dim \mathbb{P}^n = n$. This reflects the fact that projective space is birationally equivalent to affine space.
:::

## Basic Properties of Dimension

The most basic property of dimension is that a proper subset has smaller dimension, which is geometrically obvious.

::: Proposition 9
For a closed subvariety $Y \subsetneq X$ of a variety $X$, we have $\dim Y < \dim X$.
:::

::: Proof
Consider a maximal chain

$$Y = Y_0 \supsetneq Y_1 \supsetneq \cdots \supsetneq Y_n \neq \emptyset$$

of closed subvarieties of $Y$. Since $X$ is irreducible,

$$X \supsetneq Y = Y_0 \supsetneq Y_1 \supsetneq \cdots \supsetneq Y_n$$

is a chain of closed subvarieties of $X$ of length $n+1$.
:::

This can be thought of as a weak generalization of [Proposition 6](#prop6){: data-lid="6a5ru" }. Applied to a hypersurface $Z(f)\subsetneq \mathbb{A}^n$, it yields only $\dim Z(f)\leq n-1$, so it does not tell us that a single equation lowers the dimension by exactly one. We now examine the relationship between regular maps and dimension.

::: Proposition 10
For two varieties $X, Y$ and a regular map $\varphi: X \rightarrow Y$, the following hold.

1. $\dim \varphi(X) \le \dim X$.
2. If $\varphi$ is dominant, then $\dim Y \le \dim X$.  ([§Rational Maps, ⁋Definition 8](/en/math/algebraic_varieties/rational_maps#def8){: data-lid="veb7w" })
:::

::: Proof
We show the second result first. If $\varphi$ is dominant, the pullback $\varphi^\ast: K(Y)\rightarrow K(X)$ is injective, so the desired result follows from [Proposition 7](#prop7){: data-lid="umr3o" }.

The first result follows from this. Since $X$ is irreducible and $\varphi$ is continuous, $\varphi(X)$ is also irreducible, and therefore its closure $\overline{\varphi(X)}$ in $Y$ is a closed subvariety of $Y$. The regular map obtained by restricting the codomain of $\varphi$ to $\overline{\varphi(X)}$ is dominant by definition, so the second result gives $\dim \overline{\varphi(X)}\leq \dim X$. Now let

$$Z_0 \supsetneq Z_1 \supsetneq \cdots \supsetneq Z_n$$

be a chain of irreducible closed subsets of $\varphi(X)$. Since each $Z_i$ is closed in $\varphi(X)$, its closure $\overline{Z_i}$ in $Y$ satisfies $\overline{Z_i}\cap \varphi(X)=Z_i$. Thus strict inclusions are preserved, and

$$\overline{Z_0} \supsetneq \overline{Z_1} \supsetneq \cdots \supsetneq \overline{Z_n}$$

is a chain of irreducible closed subsets of $\overline{\varphi(X)}$. Hence $\dim \varphi(X)\leq \dim \overline{\varphi(X)}$, and we obtain the desired result.
:::

The first result supports our intuition that a geometric map cannot, in general, increase dimension. The second result shows, roughly speaking, that if $\varphi$ is surjective (up to birational equivalence), then the dimension of the target cannot exceed that of the domain.

::: Definition 11
A regular map $\varphi: X \rightarrow Y$ between irreducible varieties $X, Y$ is said to be *finite* if for every affine open $U \subseteq Y$, $\varphi^{-1}(U)$ is affine and $\mathbb{K}[\varphi^{-1}(U)]$ is a finitely generated module over $\mathbb{K}[U]$.
:::

One can show that a finite morphism has finite fibers. As for dimension, the following holds.

::: Proposition 12
For two varieties $X, Y$ and a finite surjective map $\varphi: X \rightarrow Y$, we have $\dim X = \dim Y$.
:::

::: Proof
Let $V$ be a nonempty affine open subset of $Y$, and let $U=\varphi^{-1}(V)$ be its preimage. Then $U$ is affine and $\mathbb{K}[U]$ is finitely generated as a $\mathbb{K}[V]$-module. Therefore, $K(X)=\Frac \mathbb{K}[U]$ is a finite extension of $K(Y)=\Frac \mathbb{K}[V]$, so the two have the same transcendence degree. That is, $\dim X = \dim Y$.
:::

::: Example 13
A $k$-dimensional linear subspace $L$ of $\mathbb{A}^n$ satisfies $\dim L = k$, because $L \cong \mathbb{A}^k$. Likewise, a $k$-dimensional linear subspace $L$ of $\mathbb{P}^n$ satisfies $\dim L = k$.
:::

::: Example 14
If two varieties $X, Y \subseteq \mathbb{A}^n$ satisfy $X \cap Y \neq \emptyset$, then in general

$$\dim(X \cap Y) \ge \dim X + \dim Y - n$$

This is called the *dimension inequality*. It is only an inequality because the expected equality may fail in extreme situations such as $X=Y$. When equality holds, the intersection is called a *proper intersection*.
:::

---

**References**

**[Har]** J. Harris, *Algebraic Geometry: A First Course*, Springer, 1992.  
**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.  
**[AM]** M. F. Atiyah and I. G. Macdonald, *Introduction to Commutative Algebra*, Addison-Wesley, 1969.
