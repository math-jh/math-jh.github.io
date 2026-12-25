---
title: "Subspaces"
description: "We define the subspace topology on a subset of a topological space as an initial topology, and study open sets, closed sets, and continuous functions on subspaces."
excerpt: "Definition and properties of subspaces, the subspace topology and continuous functions"

categories: [Math / Topology]
permalink: /en/math/topology/subspaces
sidebar: 
    nav: "topology-en"

date: 2022-11-15
weight: 7
translated_at: 2026-06-03T04:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-08T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Subspaces

As with algebraic structures, once a set $X$ has been given a topology, it is natural to ask how this structure restricts to a subset $A\subseteq X$. The first idea that comes to mind is to take the open sets of $X$ that are contained in $A$ and declare these to be the open sets of the topological space $A$. This attempt is bound to fail, however: if $A$ is not open in $X$, then the whole set $A$ itself does not belong to this collection.

::: Definition 1
Let $(X,\mathcal{T})$ be a topological space and let $A$ be a subset of $X$. The initial topology on $A$ defined by $\iota:A\hookrightarrow X$ is called the *subspace topology on $A$*.
:::

For any open set $U$ of $X$, we have $\iota^{-1}(U)=U\cap A$. Moreover, for any family $(U_i)_{i\in I}$ of open sets,

$$\iota^{-1}\left(\bigcup_{i\in I} U_i\right)=\left(\bigcup_{i\in I} U_i\right)\cap A=\bigcup_{i\in I} (U_i\cap A)=\bigcup_{i\in I} \iota^{-1}(U_i)$$

and for any finite family $(U_i)_{i\in I}$ of open sets,

$$\iota^{-1}\left(\bigcap_{i\in I} U_i\right)=\left(\bigcap_{i\in I} U_i\right)\cap A=\bigcap_{i\in I} (U_i\cap A)=\bigcap_{i\in I} \iota^{-1}(U_i)$$

Hence, by [§Initial and Final Topology, ⁋Proposition 2](/en/math/topology/initial_and_final_topology#prop2){: data-lid="8i8pq" }, the subspace topology $\mathcal{T}_A$ is given by

$$\mathcal{T}_A=\{U\cap A\mid U\in\mathcal{T}\}$$

Some books, such as **[Mun]**, take this as the definition of a subspace. It follows that if $A\subseteq B\subseteq X$, then we obtain the same space whether we regard $A$ as a subspace of $X$ or as a subspace of $B\subseteq X$ with its subspace topology.

One point requires care: a set that is open in $\mathcal{T}_A$ need not be open in $\mathcal{T}$.

{% diagram Math/Topology/Subspaces-1.svg width="27.94em" alt="open_in_subspace_but_not_in_whole" %}

This does not happen if $A$ is open.

::: Lemma 2
Let $A$ be a subspace of a topological space $X$. Every open set of $A$ is open in $X$ if and only if $A$ is open in $X$.
:::
::: Proof
Since $A$ is open in $A$, one direction is trivial.

For the converse, any open set of $A$ can be written as $U\cap A$ for some open set $U$ of $X$. Since $A$ is also open, so is $U\cap A$.
:::

It is not difficult to see that the closed sets of the subspace $A$ are precisely the sets of the form $A\cap C$ for a closed set $C$ of $X$. The same phenomenon as in the example above can occur for closed sets, and the remedy is just as simple.

::: Lemma 3
Let $A$ be a subspace of a topological space $X$. Every closed set of $A$ is closed in $X$ if and only if $A$ is closed in $X$.
:::
::: Proof
Since $A$ is closed in $A$, one direction is trivial.

For the converse, any closed set of $A$ can be written as $U\cap A$ for some closed set $U$ of $X$. Since $A$ is also closed, so is $U\cap A$.
:::

So far we have defined every topological property in terms of neighborhoods, and a statement like the lemmas above holds for neighborhoods as well.

::: Lemma 4
Let $A$ be a subspace of a topological space $X$, and let $x\in A$. Every neighborhood of $x$ in $A$ is a neighborhood of $x$ in $X$ if and only if $A$ is a neighborhood of $x$ in $X$.
:::
::: Proof
Since $A$ is a neighborhood of $x$ in $A$, one direction is trivial.

For the converse, let $U$ be an arbitrary neighborhood of $x$ in $A$. Then $U$ contains an open neighborhood $U'$ of $x$ (in $A$). If $A$ is a neighborhood of $x$ in $X$, then $A$ also contains an open neighborhood $V$ of $x$ (in $X$). Choose an open set $W$ of $X$ satisfying $U'=W\cap A$. Since $V\subseteq A$, the set $U'\cap V=W\cap A\cap V=W\cap V$ is open in $X$. Now $U'\cap V$ is nonempty, it satisfies $U'\cap V\subseteq U$, and $U'\cap V$ is an open neighborhood of $x$ in $X$, so $U$ is a neighborhood of $x$ in $X$.
:::

These lemmas allow us to restrict the concepts studied so far to subspaces.

::: Proposition 5
Consider a topological space $X$ and subsets $A\subseteq B\subseteq X$. Then the closure $\cl_BA$ of $A$ in $B$ is given by

$$\cl_BA=B\cap\cl_XA$$
:::
::: Proof
For any $x\in B$, every neighborhood of $x$ in $B$ has the form $V\cap B$ for a suitable neighborhood $V$ of $x$ in $X$. The desired result now follows from $V\cap A=(V\cap B)\cap A$ and [§Interior, Closure, and Boundary, ⁋Proposition 6](/en/math/topology/other_concepts#prop6){: data-lid="30tit" }.
:::

Therefore, for $A\subseteq B\subseteq X$, the subset $A$ is dense in $B$ if and only if

$$B=\cl_BA=B\cap\cl_XA$$

which in turn is equivalent to $B\subseteq\cl_XA$.

::: Proposition 6
Let $X$ be a topological space and let $(A_i)_{i\in I}$ be a family of subsets of $X$. Suppose that one of the following two conditions holds.

1. $X=\bigcup_{i\in I}\interior(A_i)$.
2. $(A_i)_{i\in I}$ is a locally finite closed covering of $X$.

Then a subset $B$ of $X$ is open (resp. closed) in $X$ if and only if $B\cap A_i$ is open (resp. closed) in $A_i$ for every $A_i$.
:::
::: Proof
By the identity

$$(X\setminus B)\cap A_i=A_i\setminus (B\cap A_i)$$

it suffices to prove the proposition for either open sets or closed sets. Moreover, if $B$ is open in $X$, then $B\cap A_i$ is open in $A_i$ by definition, so the heart of the proposition is the converse.

1. Suppose that $(A_i)$ satisfies the first condition and that each $B\cap A_i$ is open in $A_i$. Regarding $A_i$ as the whole space and $\interior A_i$ as a subspace of it, we see that $B\cap\interior A_i$ is open in $\interior A_i$. Since $\interior A_i$ is open, [Lemma 2](#lem2){: data-lid="ckhze" } shows that $B\cap\interior A_i$ is open in $X$. From
    
    $$B=B\cap X=B\cap\left(\bigcup_{i\in I} \interior A_i\right)=\bigcup_{i\in I}(B\cap\interior A_i)$$
    
    we conclude that $B$ is open.
2. Now suppose that $(A_i)$ satisfies the second condition. This time, assume that each $B\cap A_i$ is closed in $A_i$. Then $B\cap A_i$ is closed in $X$ by [Lemma 3](#lem3){: data-lid="bypay" }. Now $(B\cap A_i)$ is a locally finite collection of closed sets and $B=\bigcup (B\cap A_i)$, so $B$ is closed by [§Interior, Closure, and Boundary, ⁋Proposition 4](/en/math/topology/other_concepts#prop4){: data-lid="2iewu" }.
:::

## Subspaces and Continuous Functions

Let $X,Y$ be topological spaces and let $f:X\rightarrow Y$ be a continuous function. For any set $B$ with $f(X)\subseteq B\subseteq Y$, the function obtained by restricting the codomain of $f$ to $B$ is continuous. This is immediate from [Definition 1](#def1){: data-lid="gjyvh" } and [§Initial and Final Topology, ⁋Proposition 3](/en/math/topology/initial_and_final_topology#prop3){: data-lid="8cb8m" }.

In the same setting, let $A$ be a subset of $X$. Then the restriction $f\vert_A$ of $f:X\rightarrow Y$ to $A$ is equal to $f\circ\iota$, where $\iota:A\hookrightarrow X$ is the inclusion. As the composition of two continuous functions, $f\vert_A$ is also continuous. The converse, however, does not hold in general.

::: Example 7
Suppose that a function $f:X\rightarrow Y$ between two topological spaces is not continuous. For any $x\in X$, if we set $A=\{x\}$, then $f\vert_A$ is continuous, because $(f\vert_A)^{-1}(U)$ is either the empty set or $\{x\}$ for every open set $U$ of $Y$.
:::

If, however, the set $A$ is a neighborhood of $x$, then the continuity of $f\vert_A$ at the point $x\in X$ does imply that $f$ is continuous at $x$, because by [Lemma 4](#lem4){: data-lid="z1sia" } every neighborhood of $x$ in $A$ is also a neighborhood in $X$. To show by this argument that $f$ is continuous at every point, we would have to choose a neighborhood $N(x)$ of each $x\in X$ and prove that $f\vert_{N(x)}$ is continuous. The following proposition lets us prove the continuity of $f$ from weaker information.

::: Proposition 8
Let $X$ be a topological space and let $(A_i)_{i\in I}$ be a collection of subsets satisfying one of the conditions of [Proposition 6](#prop6){: data-lid="fysbg" }. Then a function $f:X\rightarrow Y$ to a topological space $Y$ is continuous if and only if every $f\vert_{A_i}$ is continuous.
:::
::: Proof
It suffices to assume that every $f\vert_{A_i}$ is continuous and show that $f$ is continuous. Let $B$ be an arbitrary closed set of $Y$, and let $A=f^{-1}(B)$. Since every $f\vert_{A_i}$ is continuous, each $(f\vert_{A_i})^{-1}(B)=A\cap A_i$ is closed in $A_i$. Hence $A$ is closed by [Proposition 6](#prop6){: data-lid="i9fpp" }, and therefore $f$ is continuous.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
