---
title: "Compact Spaces"
description: "We define compact spaces and compact sets through the existence of finite subcovers, give a criterion for a subspace to be compact, and prove that closed subsets of compact spaces are compact."
excerpt: "Compact sets and compact spaces, defined by finite subcovers of open covers"

categories: [Math / Topology]
permalink: /en/math/topology/compact_spaces
sidebar: 
    nav: "topology-en"

date: 2024-12-03
weight: 14
translated_at: 2026-06-03T07:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-09T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define the notion of compactness.

## Compact Sets

::: Definition 1
A topological space $X$ is *compact* if for every open covering $(U_i)_{i\in I}$ of $X$, there exists a finite subset $J\subseteq I$ such that $(U_j)_{j\in J}$ is still an open covering of $X$.
:::

It follows from the definition that a finite union of compact subspaces of a topological space is again compact. In this way, compactness is related to a suitable kind of finiteness.

Let $Y$ be a subspace of a topological space $X$. Since $Y$ is itself a topological space, we can ask whether it is compact. The following proposition shows that to check this, it suffices to consider coverings of $Y$ by open sets of $X$.

::: Proposition 2
Let $Y$ be a subspace of a topological space $X$. Then $Y$ is compact if and only if for every family $(U_i)_{i\in I}$ of open sets of $X$ satisfying $Y\subseteq\bigcup U_i$, there exists a finite subset $J\subseteq I$ such that the union of $(U_j)_{j\in J}$ still contains $Y$.
:::
::: Proof
First, assume that $Y$ is compact, and let $(U_i)_{i\in I}$ be a family of open sets of $X$ satisfying $Y\subseteq\bigcup U_i$. The sets $Y\cap U_i$ are open in $Y$, so $(U_i\cap Y)_{i\in I}$ is an open covering of $Y$. We can therefore choose a finite subset $J$ such that $(U_j\cap Y)_{j\in J}$ is still an open covering of $Y$, and the union of $(U_j)$ then clearly contains $Y$.

Conversely, assume that the given condition holds, and let $(V_i)_{i\in I}$ be an arbitrary open covering of $Y$. By the definition of the topology on $Y$, there are open sets $(U_i)$ of $X$ such that $V_i=U_i\cap Y$, and $\bigcup U_i$ contains $Y$. Hence there exists a finite subset $J$ such that the union of $(U_j)_{j\in J}$ contains $Y$, and $(V_j)_{j\in J}$ is the desired finite subcover of $(V_i)_{i\in I}$.
:::

By this proposition, to prove that $Y$ is compact, it suffices to cover $Y$ by open sets of the ambient space $X$ and show that these satisfy the condition of [Definition 1](#def1){: data-lid="8ix8i" }. By a slight abuse of terminology, we therefore call open sets $U_i$ of $X$ satisfying $Y\subseteq \bigcup U_i$ an open cover of $Y$, and make the distinction explicit only when confusion could arise.

::: Lemma 3
A closed subset of a compact space is compact.
:::
::: Proof
Let $Y$ be a closed subset of a compact space $X$, and let $(U_i)$ be an open covering of $Y$. Then $X\setminus Y$ is open, and adding it to the open covering $(U_i)$ of $Y$ yields an open covering of $X$. Since $X$ is compact, this new covering has a finite subcover. Removing $X\setminus Y$ from it still leaves a covering of $Y$, which is a finite subcover of the original $(U_i)$.
:::

## Compact Hausdorff Spaces

The Hausdorff spaces defined in the previous post have even better properties when they are also compact. To see this, we first prove the following lemma.

::: Lemma 4
Let $X$ be a Hausdorff space, let $x$ be a point of $X$, and let $Y$ be a compact subspace of $X$ not containing $x$. Then the two sets $\{x\}$ and $Y$ can be separated by neighborhoods.
:::
::: Proof
Since $X$ is Hausdorff, for each $y\in Y$ there exist an open neighborhood $U_{xy}$ of $x$ and an open neighborhood $V_y$ of $y$ such that $U_{xy}\cap V_y=\emptyset$. By [Proposition 2](#prop2){: data-lid="0vonz" }, $(V_y)_{y\in Y}$ has a finite subcover $V_{y_1},\ldots,V_{y_n}$, for which

$$Y\subseteq V_{y_1}\cup\cdots\cup V_{y_n}$$

still holds. Then

$$U_{xy_1}\cap \cdots\cap U_{xy_n}$$

is an open neighborhood of $\{x\}$ disjoint from $\bigcup_{i=1}^n V_{y_i}$.

{% diagram Math/Topology/Compact_Spaces-1.svg width="19.28em" alt="Separating a point x from a compact subspace Y" %}
:::

In particular, the following holds.

::: Corollary 5
A compact subset $Y$ of a Hausdorff space $X$ is closed.
:::
::: Proof
With the notation of the proof of [Lemma 4](#lem4){: data-lid="3pxrl" }, if we set

$$U_x=U_{xy_1}\cap \cdots\cap U_{xy_n}$$

then $X\setminus Y=\bigcup_{x\not\in Y} U_x$.
:::

As mentioned above, compact Hausdorff spaces satisfy the following additional separation axiom. ([§Hausdorff Spaces, ⁋Definition 3](/en/math/topology/Hausdorff_spaces#def3){: data-lid="unkff" })

::: Lemma 6
A compact Hausdorff space is regular.
:::
::: Proof
Fix a compact Hausdorff space $X$, and let $x\in X$ be a point and $Y$ a closed subset of $X$ not containing $x$. Then $Y$ is compact by [Lemma 3](#lem3){: data-lid="svb53" }, so the desired result is immediate from [Lemma 4](#lem4){: data-lid="mrfyt" }.
:::

Applying the same idea once more yields the following proposition.

::: Proposition 7
A compact Hausdorff space is normal.
:::
::: Proof
Let $A,B$ be two disjoint closed subsets of a compact Hausdorff space. For each $a\in A$, [Lemma 6](#lem6){: data-lid="40yv7" } gives an open neighborhood $U_a$ of $a$ and an open neighborhood $V_{a}$ of $B$ such that $U_a\cap V_a=\emptyset$. We now argue as in [Lemma 4](#lem4){: data-lid="aexi2" }. Since $(U_a)_{a\in A}$ is an open covering of $A$, by [Lemma 3](#lem3){: data-lid="xa9oq" } we can choose a finite subcover $U_{a_1},\ldots, U_{a_n}$ of $(U_a)$, and the two open sets

$$U_{a_1}\cup\cdots \cup U_{a_n},\qquad V_{a_1}\cap\cdots\cap V_{a_n}$$

are open neighborhoods separating the two closed subsets $A,B$.
:::

## Compact Spaces and Continuous Functions

Compactness also behaves well with respect to continuous functions.

::: Proposition 8
If $f:X \rightarrow Y$ is a continuous function and $A$ is a compact subspace of $X$, then $f(A)$ is also compact.
:::
::: Proof
For any open covering $(U_i)$ of $f(A)$, the family $(f^{-1}(U_i))$ is a covering of $A$, which has a finite subcover because $A$ is compact. The corresponding $U_i$ form a finite open subcover of $f(A)$.
:::

We have seen that a continuous bijection $f:X \rightarrow Y$ need not be a homeomorphism. It is one, however, if $X$ is compact and $Y$ is Hausdorff.

::: Proposition 9
If $X$ is compact and $Y$ is Hausdorff, then any continuous bijection $f:X \rightarrow Y$ is a homeomorphism.
:::
::: Proof
We must show that $f^{-1}$ is continuous. By the third condition of [§Continuous Functions, ⁋Theorem 4](/en/math/topology/continuous_functions#thm4){: data-lid="44eko" }, this amounts to showing that $f$ is a closed mapping. Given a closed subset $A$ of $X$, it suffices to apply [Lemma 3](#lem3){: data-lid="m5ssk" }, [Proposition 8](#prop8){: data-lid="sdibz" }, and [Corollary 5](#cor5){: data-lid="d5sv9" } in order.
:::

## Finite Intersection Property

::: Definition 10
A family $\mathcal{A}$ of subsets of a set $X$ has the *finite intersection property* if for any finitely many elements $A_1,\ldots, A_n$ of $\mathcal{A}$,

$$A_1\cap\cdots\cap A_n$$

is nonempty.
:::

In particular, $\emptyset\not\in \mathcal{A}$. Moreover, given a family $\mathcal{A}$ with this property, we obtain a filter base $\mathcal{B}$ on $X$ by adding all finite intersections of elements of $\mathcal{A}$. ([§Other Definitions of Topological Spaces, ⁋Definition 5](/en/math/topology/equivalent_formulations_of_topology#def5){: data-lid="83o2l" }) For this reason, $\mathcal{A}$ is also called a *subbase* of $\uparrow \mathcal{B}$.

The following proposition reformulates compactness in these terms.

::: Proposition 11
A topological space $X$ is compact if and only if $\bigcap \mathcal{A}\neq\emptyset$ for every family $\mathcal{A}$ of closed sets with the finite intersection property.
:::
::: Proof
It suffices to take complements.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
