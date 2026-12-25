---
title: "Bases of a Topological Space"
description: "We define bases and subbases of a topological space and prove that a base is characterized by three conditions. We also see how to construct a topology on an arbitrary set from a base."
excerpt: "Bases, subbases, and local bases of a topological space"

categories: [Math / Topology]
permalink: /en/math/topology/topological_bases
sidebar: 
    nav: "topology-en"

date: 2022-11-08
weight: 2
translated_at: 2026-06-03T01:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-07T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Bases and Subbases of a Topological Space

The most direct way to describe a topological space is to list all of its open sets and thereby give the topological structure $\mathcal{T}$, but we do not need all of $\mathcal{T}$ for this. For instance, if an open set can be written as $U=\bigcup U_i$, where $U\neq U_i$ and $U_i\in\mathcal{T}$ is already known for all $i$, then the information that $U\in\mathcal{T}$ is redundant.

::: Definition 1
Let $(X,\mathcal{T})$ be a topological space. A subset $\mathcal{B}$ of $\mathcal{T}$ is a *base* for $\mathcal{T}$ if for every $U\in\mathcal{T}$ there exists a family $(B_i)_{i\in I}$ of elements of $\mathcal{B}$ such that $U=\bigcup_{i\in I} B_i$.
:::

In particular, since $X\in\mathcal{T}$, $\mathcal{B}$ is also a covering of $X$. ([\[Set Theory\] §Sum of Sets, ⁋Definition 1](/en/math/set_theory/sum_of_sets#def1){: data-lid="y9yup" }) Since the elements of $\mathcal{B}$ are open sets by definition, it is appropriate to say that $\mathcal{B}$ is an *open covering* of $X$.

::: Proposition 2
For a topological space $(X,\mathcal{T})$, $\mathcal{B}$ is a base for $\mathcal{T}$ if and only if it satisfies the following three conditions.

1. For each $x\in X$, there exists at least one $B\in \mathcal{B}$ such that $x\in B$.
2. For any two elements $B_1$, $B_2$ of $\mathcal{B}$ containing $x$, there exists another $B_3\in\mathcal{B}$ such that $x\in B_3$ and $B_3\subseteq B_1\cap B_2$.
3. For each $U\in\mathcal{T}$ and $x\in U$, there exists $B\in\mathcal{B}$ such that $x\in B\subseteq U$.
:::
::: Proof
First, assume that $\mathcal{B}$ is a base for $\mathcal{T}$. Since $\mathcal{B}$ is an open covering of $X$, condition 1 is immediate.

If $B_1$, $B_2$ are given as in condition 2, then $B_1\cap B_2$ is also open, so there exists a family $(B_i)_{i\in I}$ of elements of $\mathcal{B}$ such that $B_1\cap B_2=\bigcup_{i\in I} B_i$. Since $(B_i)_{i\in I}$ is an open covering of $B_1\cap B_2$, condition 2 follows immediately, just as condition 1 did. Replacing $B_1\cap B_2$ here by an arbitrary open set $U$ yields condition 3.

Conversely, assume that the three conditions hold, and let $U$ be an arbitrary open set. For each $x\in U$, condition 3 gives some $B_x\in\mathcal{B}$ with $x\in B_x\subseteq U$. Then $U=\bigcup_{x\in U} B_x$, which completes the proof.  
:::

This proposition naturally leads to the following question.

> Let $X$ be an arbitrary *set*, and let $\mathcal{B}$ be a subset of $\mathcal{P}(X)$ satisfying the preceding conditions. Can we give $X$ a topology $\mathcal{T}$ so that $(X,\mathcal{T})$ is a topological space with base $\mathcal{B}$?

The answer is affirmative. **[Mun]** proves this directly, but we will give a simpler proof after defining local bases.

We can also refine [Definition 1](#def1){: data-lid="v70fw" } further and define a *subbase* as follows.

::: Definition 3
A *subbase* $\mathcal{S}$ of a topological space $(X,\mathcal{T})$ is an open covering of $X$ such that the collection of finite intersections of elements of $\mathcal{S}$ is a base for $\mathcal{T}$.
:::

Given such a covering $\mathcal{S}$, we can collect the finite intersections of its elements into a new collection $\mathcal{B}$. To check that this collection is a base, only condition 2 needs to be verified. But the elements of $\mathcal{B}$ are finite intersections of elements of $\mathcal{S}$, so $B_1\cap B_2$ is again a finite intersection of elements of $\mathcal{S}$, and hence $\mathcal{B}$ is a base.

## Local Bases of a Topological Space

[§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="11lvo" } shows that if we can describe the neighborhood filter $\mathcal{N}(x)$ at each point $x$ of a topological space $X$, then we can completely recover the topological structure of $X$. However, $\mathcal{N}(x)$ satisfies the conditions of [§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="lengf" }, in particular the first, so we do not need all of its elements in order to describe it.

::: Definition 4
For a topological space $X$ and a subset $A$, a *local base* at $A$ is a coinitial subset of $(\mathcal{N}(A),\subseteq)$ consisting of open sets. ([\[Set Theory\] §Directed Sets](/en/math/set_theory/directed_set){: data-lid="unpzc" })
:::

As in [§Open Sets, ⁋Definition 4](/en/math/topology/open_sets#def4){: data-lid="3m9t1" }, when $A$ is a singleton $\{x\}$, a local base at $A$ is called a local base at the point $x$. Local bases are related to bases as follows.

::: Proposition 5
Let $(X,\mathcal{T})$ be a topological space. A subset $\mathcal{B}$ of $\mathcal{T}$ is a base for $\mathcal{T}$ if and only if for each $x\in X$, the elements of $\mathcal{B}$ containing $x$ form a local base at $x$.
:::
::: Proof
For convenience, let $\mathcal{B}(x)$ denote the collection of all elements of $\mathcal{B}$ containing $x$.

First, suppose that $\mathcal{B}$ is a base for $\mathcal{T}$, and let $V$ be a neighborhood of an arbitrary point $x\in X$. Then there exists an open set $U$ such that $x\in U\subseteq V$. Since $\mathcal{B}$ is a base for $\mathcal{T}$, there exist elements $U_i\in\mathcal{B}$ such that $U=\bigcup U_i$. Since $x\in U$, we have $x\in U_i$ for some $i$, and therefore $U_i\in\mathcal{B}(x)$ and $U_i\subseteq U\subseteq V$.

Conversely, suppose that $\mathcal{B}$ satisfies the given condition, and let $U$ be an arbitrary open set. For any $x\in U$ we have $U\in\mathcal{N}(x)$, so by assumption there exists $V(x)\in\mathcal{B}(x)$ such that $x\in V(x)\subseteq U$. Then $U=\bigcup V(x)$, which is the desired result.
:::

Earlier we asked whether, for any collection satisfying the first and second conditions of [Proposition 2](#prop2){: data-lid="5uxv2" }, there is a topology on $X$ having it as a base. The answer is now an easy corollary of the proposition above.

::: Corollary 6
Let $X$ be a set, and suppose that a subset $\mathcal{B}$ of $\mathcal{P}(X)$ satisfies the following two conditions.

1. For each $x$, there exists at least one $B\in\mathcal{B}$ such that $x\in B$.
2. For any $B_1,B_2\in\mathcal{B}$ containing $x$, there exists another $B_3\in\mathcal{B}$ such that $x\in B_3\subseteq B_1\cap B_2$.

Then there exists a unique topology $\mathcal{T}$ on $X$ for which $\mathcal{B}$ is a base.
:::
::: Proof
As in the proof of the previous proposition, let $\mathcal{B}(x)$ be the collection of elements of $\mathcal{B}$ containing $x$, and define

$$\mathcal{N}(x)=\mathop{\uparrow}\mathcal{B}(x):=\bigcup_{B\in\mathcal{B}(x)}\mathop{\uparrow}B$$

That is, for a given $x\in X$, the collection $\mathcal{N}(x)$ consists of all elements of $\mathcal{B}$ containing $x$, together with all elements of $\mathcal{P}(X)$ larger than one of these. ([\[Set Theory\] §Filters, Ideals, and Galois Connections, ⁋Example 2](/en/math/set_theory/filter_and_ideal#ex2){: data-lid="nd1nv" })

- Let $V\in\mathcal{N}(x)$ and $V\subseteq V'$. By the definition of $\mathcal{N}(x)$, there exists $U\in\mathcal{B}(x)$ such that $U\subseteq V$. Then $U\subseteq V'$, so $V'\in\mathcal{N}(x)$.
- Let $V_1,\ldots, V_n$ be elements of $\mathcal{N}(x)$. Then there exist $U_i\in\mathcal{B}(x)$ such that $U_i\subseteq V_i$. By induction using the second assumption, there exists $U\in\mathcal{B}(x)$ such that $U\subseteq U_1\cap\cdots\cap U_n$. In particular, $U\subseteq V_1\cap\cdots\cap V_n$, so $V_1\cap\cdots\cap V_n\in\mathcal{N}(x)$.
- For any element $V$ of $\mathcal{N}(x)$, there exists $W\in\mathcal{B}(x)$ such that $W\subseteq V$, and hence $x\in V$.
- For any element $V$ of $\mathcal{N}(x)$, choose $W\in\mathcal{B}(x)$ such that $W\subseteq V$. Then $W\in\mathcal{B}$, so $W\in\mathcal{B}(y)$ for any $y\in W$. Since $W\subseteq V$, it follows that $V\in\mathcal{N}(y)$ for all $y\in W$.

We can now apply [§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="tytud" } to obtain a topology $\mathcal{T}$. In this topological space $\mathcal{B}(x)$ is a local base at $x$, so $\mathcal{B}$ is a base for $\mathcal{T}$ by [Proposition 5](#prop5){: data-lid="r8rkd" }.
:::

The topology obtained from $\mathcal{B}$ in this way is called the topology generated by $\mathcal{B}$. Similarly, we can form a base from a subbase $\mathcal{S}$, and the topology generated by this base is called the topology obtained from $\mathcal{S}$.

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.  
**[Mun]** J.R. Munkres, <i>Topology</i>. Featured Titles for Topology. Prentice Hall, Incorporated, 2000.

---
