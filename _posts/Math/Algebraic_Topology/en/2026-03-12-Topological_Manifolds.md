---
title: "Topological Manifolds"
description: "We define topological manifolds as spaces that are second countable, Hausdorff, and locally Euclidean, and then discuss their properties and examples such as open submanifolds and product manifolds."
excerpt: "Definition and properties of topological manifolds as locally Euclidean spaces"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/topological_manifolds
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-07-05
weight: 1
translated_at: 2026-08-18T12:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-13T03:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this category, we discuss homology, cohomology, and related notions, which are essential in the study of geometry. These notions are defined for general topological spaces, but they behave well only when the space has additional properties, and the topological manifolds defined below are precisely the spaces that satisfy all of these conditions. In this post we examine the properties and examples of topological manifolds, and in the next post we see what homology is through rough examples. These two posts indicate the broad direction of the category; the main content begins with the third post.

## Definition of a Topological Manifold

A topological manifold is defined as follows.

::: Definition 1
A topological space $M$ is *locally Euclidean of dimension $m$* if every $x\in M$ has an open neighborhood $U$ that is homeomorphic to an open subset of $\mathbb{R}^m$.
:::

::: Definition 2
A space that is second countable, Hausdorff, and locally Euclidean of dimension $m$ is called a *topological manifold of dimension $m$*.
:::

For convenience, we call a topological manifold of dimension $m$ an *$m$-manifold*. [Definition 1](#def1){: data-lid="ja3bx" } does not cover this case, but we sometimes replace $\mathbb{R}^m$ in the definition above by the *half-space*

$$\mathbb{H}^m=\left\{(x_1,\ldots,x_m)\in \mathbb{R}^m\mid x_m\geq 0\right\}$$

and consider a *manifold with boundary*.

## Examples of Topological Manifolds

In topology we have already learned many ways to construct new spaces from given ones. It is therefore natural to ask whether these constructions, when applied to topological manifolds, again yield topological manifolds.

::: Example 3 (Open submanifold)
An open subspace $U$ of an $m$-manifold $M$ is again an $m$-manifold. First, if $\mathcal{B}$ is a base for $M$, then

$$\mathcal{B}_U=\left\{B\cap U\mid B\in \mathcal{B}\right\}$$

is a base for $U$, so $U$ is second countable. Next, a subspace of a Hausdorff space is always Hausdorff ([\[Topology\] §Hausdorff Spaces, §§Subspaces and Products of Hausdorff Spaces](/en/math/topology/Hausdorff_spaces#subspaces-and-products-of-hausdorff-spaces){: data-lid="1jng9" }). Finally, let $x\in U$. Since $M$ is locally Euclidean, we can choose an open neighborhood $V$ of $x$ in $M$ that is homeomorphic to an open subset of $\mathbb{R}^m$, and then $U\cap V$ is an open neighborhood of $x$ in $U$ homeomorphic to an open subset of $\mathbb{R}^m$.
:::

Similarly, the set in [\[Topology\] §Hausdorff Spaces, ⁋Corollary 7](/en/math/topology/Hausdorff_spaces#cor7){: data-lid="8q8tv" } provides an example of a topological manifold.

::: Example 4
For an open set $U\subseteq \mathbb{R}^n$ and a continuous function $f:U\rightarrow\mathbb{R}^k$, the graph of $f$

$$\graph(f)=\left\{(x,f(x))\mid x\in U\right\}\subseteq \mathbb{R}^n\times \mathbb{R}^k$$

is an $n$-manifold. Indeed, the two continuous functions

$$x\mapsto (x,f(x)),\qquad (x,f(x))\mapsto x$$

are inverses of each other, so $\graph(f)$ and $U$ are homeomorphic.
:::

By [\[Topology\] §Hausdorff Spaces, ⁋Corollary 7](/en/math/topology/Hausdorff_spaces#cor7){: data-lid="n5g6y" }, $\graph(f)$ is a closed subset of $U\times \mathbb{R}^k$. In particular, when $U=\mathbb{R}^n$, $\graph(f)$ is a closed subset of $\mathbb{R}^{n+k}$, so this example is somewhat different in nature from [Example 3](#ex3){: data-lid="y0hcz" }.

A similar statement holds for the product topology.

::: Example 5 (Product manifold)
Let $M_1$, $M_2$ be topological manifolds of dimensions $m_1,m_2$, respectively. Then $M_1\times M_2$ is an $(m_1+m_2)$-manifold. First, if $\mathcal{B}_i$ is a base for $M_i$, then

$$\mathcal{B}=\left\{B_1\times B_2\mid B_i\in \mathcal{B}_i\right\}$$

is a base for $M_1\times M_2$, so $M_1\times M_2$ is second countable. Next, a product of Hausdorff spaces is Hausdorff ([\[Topology\] §Hausdorff Spaces, ⁋Proposition 8](/en/math/topology/Hausdorff_spaces#prop8){: data-lid="e17km" }). Finally, for any $(x_1,x_2)\in M_1\times M_2$, if $U_i$ is a Euclidean neighborhood of $x_i$ in $M_i$, then $U_1\times U_2$ is a Euclidean neighborhood of $(x_1,x_2)$ in $M_1\times M_2$.
:::

The last general construction we examine is the quotient space. However, as we saw in [\[Topology\] §Hausdorff Spaces, §§Quotient Spaces of Hausdorff Spaces](/en/math/topology/Hausdorff_spaces#quotient-spaces-of-hausdorff-spaces){: data-lid="tdxr7" }, a quotient space of a Hausdorff space is not necessarily Hausdorff. Nor is a quotient space of a Euclidean space guaranteed to be Euclidean, so to show that a quotient space is a topological manifold, one must verify at least the Hausdorff and locally Euclidean conditions separately. Second countability, on the other hand, follows from the locally Euclidean condition.

::: Proposition 6
Let $\pi:X \rightarrow X/R$ be a quotient map, and suppose that $X$ is second countable and $X/R$ is locally Euclidean. Then $X/R$ is second countable.
:::
::: Proof
Since $X/R$ is locally Euclidean, we can cover $X/R$ by Euclidean neighborhoods $(U_i)_{i\in I}$; their preimages $(\pi^{-1}(U_i))_{i\in I}$ then cover $X$. Any second-countable space is Lindelöf ([\[Topology\] §Compactness and Convergence of Filters, ⁋Proposition 12](/en/math/topology/filter_convergence#prop12){: data-lid="tref7" }), so there exists a countable subset $J\subseteq I$ such that $(\pi^{-1}(U_i))_{i\in J}$ is a countable open cover of $X$, and hence the corresponding $(U_i)_{i\in J}$ form a countable cover of $X/R$. Each of these is a Euclidean neighborhood and therefore has a countable base. Since there are only countably many of them, the union of these bases is a countable base for $X/R$.
:::

For the purposes of this category alone, it would suffice to restrict our attention to topological manifolds. However, especially when we treat the multiplicative structure of cohomology, it is more convenient to think of integration on smooth manifolds.

---

**References**

**[Lee]** J. M. Lee, *Introduction to Topological Manifolds*, 2nd ed., Springer, 2011.  
**[Mun]** J. R. Munkres, *Topology*, 2nd ed., Prentice Hall, 2000.
