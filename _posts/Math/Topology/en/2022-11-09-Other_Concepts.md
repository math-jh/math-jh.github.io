---
title: "Interior, Closure, and Boundary"
description: "We define closed sets, dense sets, and the interior, closure, and boundary of a set in a topological space. We also explain how closed sets determine the topology, and discuss locally finite collections."
excerpt: "Definition of closed sets, and the interior, closure, and boundary of a set, together with dense sets"

categories: [Math / Topology]
permalink: /en/math/topology/other_concepts
sidebar: 
    nav: "topology-en"

date: 2022-11-09
weight: 3
translated_at: 2026-08-19T21:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-08T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Before turning to continuous functions, sequences, and the like in earnest, we introduce the rest of the basic language of topology.

## Closed Sets

::: Definition 1
A set $A$ in a topological space $X$ is a *closed set* if its complement $A^c=X\setminus A$ is an open set.
:::

In any topology $\mathcal{T}$ on $X$, both $\emptyset$ and $X$ are at once open and closed, and in the discrete topology every subset is both open and closed. Closed and open are therefore not opposite concepts; they are closer to two ways of expressing the same thing. Indeed, a topology $\mathcal{T}$ can also be defined in terms of closed sets, as follows.

::: Proposition 2
Let $\mathcal{C}$ be a collection of subsets of a set $X$ satisfying the following conditions.

1. $\emptyset$, $X\in\mathcal{C}$
2. $\mathcal{C}$ is closed under arbitrary intersections.
3. $\mathcal{C}$ is closed under *finite* unions.

Then there exists a unique topology $\mathcal{T}$ whose open sets are precisely the complements of the elements of $\mathcal{C}$.
:::
::: Proof
By De Morgan's laws ([\[Set Theory\] §Union and Intersection, ⁋Proposition 8](/en/math/set_theory/union_and_intersection#prop8){: data-lid="zn8cs" })

$$\left(\bigcap A_i\right)^c=\bigcup A_i^c,\quad\left(\bigcup A_i\right)^c=\bigcap A_i^c$$

taking complements reverses inclusion and turns conditions 1, 2, and 3 into the three axioms for $\mathcal{T}=\{C^c\mid C\in\mathcal{C}\}$ to be a topology. Uniqueness also follows, since the collection of open sets is determined as this $\mathcal{T}$.
:::

The third condition of this proposition can be refined further.

::: Definition 3
Let $X$ be a topological space. A family $(A_i)_{i\in I}$ of subsets of $X$ is called *locally finite* if every $x\in X$ has a neighborhood $V$ such that $V\cap A_i\neq\emptyset$ for only finitely many $i$.
:::

Every finite family is obviously locally finite, so this definition generalizes finite families. The following holds.

::: Proposition 4
Let $X$ be a topological space. If $(A_i)_{i\in I}$ is a locally finite collection of closed sets, then $A=\bigcup A_i$ is a closed set.
:::
::: Proof
It suffices to show that $A^c$ is open. Let $x\in A^c$. Then $x\in A_i^c$ for all $i$. Since $(A_i)$ is locally finite, $x$ has a neighborhood $V$ such that $V\cap A_i\neq\emptyset$ for only finitely many $i$. Let $J$ be the subset of $I$ consisting of these $i$. Since $A_j^c$ is open for every $j\in J$, the set

$$V\cap\bigcap_{j\in J} A_j^c$$

is a neighborhood of $x$, and it is a subset of $A^c$. Therefore $A^c$ is open, and hence $A$ is closed.
:::

## Interior and Closure of a Set

Let $(X,\mathcal{T})$ be a topological space. For any subset $A$ of $X$, there always exist a closed set containing $A$ and an open set contained in $A$, namely $X$ and $\emptyset$. Since an arbitrary intersection of closed sets is closed and an arbitrary union of open sets is open, there exist a smallest closed set containing $A$ and a largest open set contained in $A$. We give them names as follows.

::: Definition 5
For any subset $A$ of a topological space $X$, the smallest closed set containing $A$ is called the *closure* of $A$, and the largest open set contained in $A$ is called the *interior* of $A$. We denote them by $\cl(A)$ and $\interior(A)$, respectively.
:::

It is clear from this definition that the two operators $\cl$ and $\interior$ preserve inclusion.

Let us prove the identity

$$\interior(A^c)=(\cl(A))^c$$

By definition, $\interior(A^c)$ is the largest open set contained in $A^c$, or equivalently, the largest open set disjoint from $A$. On the other hand, $\cl(A)$ is the smallest closed set containing $A$, so $(\cl(A))^c$ is also the largest open set disjoint from $A$. Hence the two are equal. We call this set the *exterior* of $A$.

This argument shows that any one of the interior, closure, and exterior determines the other two.

Consider the interior of a set $A$. To say that $x\in\interior(A)$ is to say that there exists an open set $U$ that contains $x$ and is contained in $A$, that is, that $A$ is a neighborhood of $x$. Therefore, for any two sets $A,B$, we have $x\in\interior(A\cap B)$ if and only if $x\in\interior(A)\cap\interior(B)$. (This is the second condition of [§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="k6cox" }.) Translating this into a statement about closures as above, we obtain

$$\cl(A\cup B)=\cl(A)\cup\cl(B)$$

::: Proposition 6
For a topological space $X$ and a subset $A$, the following two conditions are equivalent.

1. $x\in\cl A$.
2. Every neighborhood $U$ of $x$ meets $A$.
:::
::: Proof
It is convenient to prove the contrapositives. Suppose $x\not\in\cl A$. Then $(\cl A)^c=\ext A$ is an open set that contains $x$ and is disjoint from $\cl A$, and hence from $A$ as well. That is, $x$ has a neighborhood disjoint from $A$.

Conversely, suppose that $x$ has a neighborhood disjoint from $A$. Then an open neighborhood $U$ of $x$ contained in this neighborhood does not meet $A$ either, so $U\cap A=\emptyset$. Now $U^c\cap A=A$, so $U^c$ is a closed set containing $A$, and by the minimality of the closure, $U^c$ also contains $\cl A$. Since $x\not\in U^c$, it follows that $x\not\in\cl A$, which proves the other direction.  
:::

::: Corollary 7
Let $X$ be a topological space. For an open set $A$ and an arbitrary set $B$, we have

$$A\cap\cl(B)\subseteq\cl(A\cap B)$$
:::
::: Proof
Let $x\in A\cap\cl(B)$. Since $A$ is an open neighborhood of $x$, for any neighborhood $V$ of $x$ the intersection $V\cap A$ is also a neighborhood of $x$. Since $x\in\cl(B)$, [Proposition 6](#prop6){: data-lid="wqi0e" } gives $(V\cap A)\cap B\neq\emptyset$. This also says that $V$ meets $A\cap B$, and since $V$ is an arbitrary neighborhood of $x$, applying [Proposition 6](#prop6){: data-lid="l47zu" } again we obtain $x\in\cl(A\cap B)$.
:::

::: Definition 8
Let $A$ be any subset of a topological space $X$. A point $x\in X$ is a *limit point* of $A$ if every neighborhood of $x$ meets $A$ at a point other than $x$ itself.
:::

The closure $\cl(A)$ is then the union of $A$ and the set of limit points of $A$. If $x\in\cl(A)\setminus A$, then $x$ must be a limit point of $A$ by [Proposition 6](#prop6){: data-lid="dt0j8" }. Conversely, every neighborhood of a limit point of $A$ meets $A$, so the limit point belongs to $\cl(A)$, again by [Proposition 6](#prop6){: data-lid="o8n4l" }. A point $x\in A$, on the other hand, need not be a limit point of $A$. If a point $x\in A$ has a neighborhood $V$ such that $V\cap A=\{x\}$, we call $x$ an *isolated point* of $A$. A closed set with no isolated points is called a *perfect set*.

## Boundary of a Set

::: Definition 9
For any subset $A$ of a topological space $X$, the *boundary* of $A$ is the set $\partial A$ defined by

$$\partial A=\cl A\setminus\interior A$$
:::

Thus $\partial A$ is a closed set.

For example, let $A$ be the subset of $\mathbb{R}^2$ obtained from an open disk by removing one point and adding a part of the circle bounding the disk and one point outside the disk. Then, as shown below, the removed point, the whole circle, and the point outside the disk, which is an isolated point of $A$, all belong to $\partial A$.

{% diagram Math/Topology/Other_Concepts-1.svg width="12.93em" alt="The interior and boundary of a set A" %}

## Dense Sets

::: Definition 10
A subset $A$ of a topological space $X$ is called a *dense subset* if $\cl(A)=X$.
:::

By [Proposition 6](#prop6){: data-lid="yleva" }, $A$ is dense in $X$ if and only if every nonempty open subset of $X$ meets $A$. Intuitively, once we have a dense subset of $X$, a slight perturbation is enough to recover all of $X$. In more everyday language, a dense subset of $X$ can be thought of as containing *almost all* of $X$.

In topology, there is also a notion of size given by the cardinality of a base, which rests on the following proposition.

::: Proposition 11
For a base $\mathcal{B}$ of a topological space $X$, there exists a dense subset $D$ of $X$ such that $\card(D)\leq\card(\mathcal{B})$.
:::
::: Proof
For each nonempty $U\in\mathcal{B}$, choose an element $x_U\in U$, and let $D$ be the collection of these elements. To see that $D$ is dense, let $V$ be any nonempty open set. We can write $V$ as a union of elements of $\mathcal{B}$, and this union must contain some $x_U$, so $V\cap D\neq\emptyset$.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
