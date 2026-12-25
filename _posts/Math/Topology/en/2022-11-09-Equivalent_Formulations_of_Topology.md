---
title: "Other Definitions of Topological Spaces"
description: "The Kuratowski axioms for closure operators and the axioms for interior operators let us define a topological space without open sets, and the resulting topological structure is the same as the one defined by open sets."
excerpt: "Definitions of a topology via closed sets, the Kuratowski closure axioms, and neighborhood filters"

categories: [Math / Topology]
permalink: /en/math/topology/equivalent_formulations_of_topology
sidebar: 
    nav: "topology-en"

date: 2022-11-09
weight: 4
translated_at: 2026-06-03T02:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-07T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
So far we have covered the basics of topology. Historically, the definition of a topological space by a collection $\mathcal{T}$ of open sets is not all that old, and many other definitions have been in use. Some of these are still useful today, depending on the field. In this post, we use the concepts introduced so far to define topologies in other ways.

## Closed Sets

By [§Interior, Closure, and Boundary, ⁋Proposition 2](/en/math/topology/other_concepts#prop2){: data-lid="6rdoy" }, we can give a set $X$ a topological structure by defining a collection $\mathcal{C}$ of sets that specifies *which sets are closed*. This hardly differs from the original definition, but it is particularly useful for defining the Zariski topology in algebraic geometry.

## Closure Axiom

::: Definition 1 (Kuratowski closure axiom)
For an arbitrary *set* $X$, suppose a function $\cl:\mathcal{P}(X)\rightarrow\mathcal{P}(X)$ satisfies all of the following conditions.

- $$A\subseteq\cl(A)$$
- $$\cl(\cl(A))=\cl(A)$$
- $$\cl(A\cup B)=\cl(A)\cup\cl(B)$$
- $$\cl(\emptyset)=\emptyset$$

A function satisfying these conditions is called a *closure operator*. ([\[Set Theory\] §Filters, Ideals, and Galois Connections, ⁋Definition 8](/en/math/set_theory/filter_and_ideal#def8){: data-lid="rqkh0" })
:::

By the third condition, if $A\subseteq B$, then

$$\cl(A)\subseteq\cl(A)\cup\cl(B)=\cl(A\cup B)=\cl(B)$$

For any topological space $X$, the function $\cl:\mathcal{P}(X)\rightarrow\mathcal{P}(X)$ sending each subset $A$ of $X$ to its closure clearly satisfies these conditions.

Conversely, let $\cl:\mathcal{P}(X)\rightarrow\mathcal{P}(X)$ be a closure operator on an arbitrary set $X$, that is, a function satisfying the above conditions. Let $\mathcal{C}$ be the collection of all elements $C$ of $\mathcal{P}(X)$ satisfying $\cl(C)=C$. Then the following hold.

- Since $\cl(\emptyset)=\emptyset$, we have $\emptyset\in\mathcal{C}$. Since $X\subseteq\cl(X)$, we have $\cl(X)=X$, and therefore $X\in\mathcal{C}$.
- For any $A,B\in\mathcal{C}$, we have $A\cup B=\cl(A)\cup\cl(B)=\cl(A\cup B)$, so $A\cup B\in\mathcal{C}$.
- For any index set $I$ and $A_i\in\mathcal{C}$, we have $\bigcap A_i\subseteq\cl(\bigcap A_i)$. On the other hand, $\bigcap A_i\subseteq A_i$ implies

  $$\cl(\bigcap A_i)\subseteq\cl(A_i)=A_i$$

  and hence $\cl(\bigcap A_i)\subseteq\bigcap A_i$ as well.

This gives the following theorem.

::: Theorem 2
Let $\cl:\mathcal{P}(X)\rightarrow\mathcal{P}(X)$ be a function satisfying all the conditions of [Definition 1](#def1){: data-lid="es421" }, and let $\mathcal{C}$ be the collection of all $C$ satisfying $\cl(C)=C$. Then $\mathcal{C}$ satisfies all the conditions of [§Interior, Closure, and Boundary, ⁋Proposition 2](/en/math/topology/other_concepts#prop2){: data-lid="hnwpo" } and therefore defines a unique topological structure.
:::

Of course, it is just as easy to define a topological structure using the interior of a set. In this case, the interior operator $\interior$ must satisfy the following axioms.

::: misc Interior axiom. {#interior-axiom}
For an arbitrary set $X$, suppose a function $\interior:\mathcal{P}(X)\rightarrow\mathcal{P}(X)$ satisfies the following conditions.

- $$\interior(A)\subseteq A$$
- $$\interior(\interior(A))=\interior(A)$$
- $$\interior(A\cap B)=\interior(A)\cap\interior(B)$$
- $$\interior(X)=X$$

A function satisfying these conditions is called an *interior operator*.
:::

## Neighborhood Filter

We saw in [§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="pn9lb" } that specifying a *neighborhood filter* $\mathcal{N}(x)$ at each point $x$ also gives $X$ a topological structure in a unique way. Of the conditions on $\mathcal{N}(x)$ in that proposition, the first two are the conditions of a filter, and the third says that each element of $\mathcal{N}(x)$ contains $x$. We have already given the following definition as well, but we record it here for later reference.

::: Definition 3
A *filter* on a set $X$ is a subset $\mathcal{F}$ of $\mathcal{P}(X)$ satisfying the following three conditions.

1. Any subset of $X$ containing an element of $\mathcal{F}$ belongs to $\mathcal{F}$.
2. Any finite intersection of elements of $\mathcal{F}$ belongs to $\mathcal{F}$.
3. $\emptyset\not\in\mathcal{F}$.
:::

::: Example 4
For an infinite set $X$, the collection of all $A$ such that $X\setminus A$ is finite is a filter. In particular, when $X=\mathbb{N}$, this filter is called the *Fréchet filter*.
:::

For the ordered set $(\mathcal{P}(X),\subseteq)$, this definition is that of [\[Set Theory\] §Filters, Ideals, and Galois Connections, ⁋Definition 1](/en/math/set_theory/filter_and_ideal#def1){: data-lid="ufndh" } with the additional condition $\emptyset\not\in\mathcal{F}$. Similarly, by an *ultrafilter* on $X$ we mean a maximal filter not containing $\emptyset$.

The first three of the four conditions on $\mathcal{N}(x)$ can then be summarized by saying that for every $x$, $\mathcal{N}(x)$ is a filter all of whose elements contain $x$. The fourth condition has its own name.

::: misc Neighborhood axiom. {#neighborhood-axiom}
For each $z\in X$, let $\mathcal{N}(z)$ be a filter on $X$ all of whose elements contain $z$. Then for every $S\in\mathcal{N}(z)$, there exists $S'\in\mathcal{N}(z)$ such that $S\in\mathcal{N}(x)$ for every $x\in S'$.
:::

Moreover, by letting $\mathcal{N}(x)$ play the role of a local base, we were able to show that a topological space can also be defined by a base $\mathcal{B}$. ([§Bases of a Topological Space, ⁋Corollary 6](/en/math/topology/topological_bases#cor6){: data-lid="7k4j9" })

More generally, one can define a base for a filter. 

::: Definition 5
Suppose that a subset $\mathcal{B}$ of $\mathcal{P}(X)$ satisfies the following two conditions.

1. The intersection of any two elements of $\mathcal{B}$ contains some element of $\mathcal{B}$.
2. $\mathcal{B}$ contains at least one element, and $\emptyset\not\in \mathcal{B}$.

Then $\uparrow \mathcal{B}$ defines a filter on $X$, and in this case we call $\mathcal{B}$ a *filter base* for $\uparrow \mathcal{B}$. 
:::

It is not difficult to verify the following.

::: Proposition 6
A subset $\mathcal{B}$ of a filter $\mathcal{F}$ on $X$ is a filter base for $\mathcal{F}$ if and only if every element of $\mathcal{F}$ contains some element of $\mathcal{B}$. 
:::

The following also holds.

::: Proposition 7
Let $\mathcal{F}$ be a filter on $X$. Then for any function $f:X \rightarrow Y$, 

$$f(\mathcal{F})=\{f(F)\mid F\in \mathcal{F}\}$$

is a filter base on $Y$.
:::
::: Proof
This follows from $f(F_1\cap F_2)\subseteq f(F_1)\cap f(F_2)$ and $\emptyset\not\in\mathcal{F}\implies \emptyset\not\in f(\mathcal{F})$.
:::

For a filter $\mathcal{F}$ on a set $X$ and an arbitrary subset $A$, the set

$$\mathcal{F}\vert_A=\{F\cap A\mid F\in \mathcal{F}\}$$

is not in general a filter on $A$. The only obstruction is that $\mathcal{F}\vert_A$ may contain the empty set. That is, if no element of $\mathcal{F}$ is disjoint from $A$, then $\mathcal{F}\vert_A$ defines a filter on $A$. 

::: Definition 8
If $\mathcal{F}\vert_A$ defines a filter on $A$ in the above situation, we say that the filter $\mathcal{F}$ induces the filter $\mathcal{F}\vert_A$ on $A$. 
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
