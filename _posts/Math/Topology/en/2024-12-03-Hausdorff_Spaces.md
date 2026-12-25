---
title: "Hausdorff Spaces"
description: "We define convergence of sequences and the separation axioms for topological spaces, and use them to study Hausdorff spaces, in which limits are unique, together with their subspaces, products, and quotients."
excerpt: "Convergence of sequences and the Hausdorff separation axiom"

categories: [Math / Topology]
permalink: /en/math/topology/Hausdorff_spaces
sidebar: 
    nav: "topology-en"

date: 2024-12-03
weight: 13
translated_at: 2026-06-03T07:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-10T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we define Hausdorff spaces. We begin with a preliminary definition.

## Convergence of Sequences

::: Definition 1
For a topological space $X$, a function $\mathbb{N} \rightarrow X$ is called a *sequence* of points in $X$ and is denoted by $(x_n)_{n\geq 1}$. A sequence $(x_n)_{n\geq 1}$ *converges* to $x\in X$ if for every neighborhood $U$ of $x$, there exists $N\in \mathbb{N}$ such that the statement

$$n\geq N\implies x_n\in U$$

is true. 
:::

This differs from the $\epsilon$-$N$ definition of convergence familiar from calculus only in that an open set $U$, rather than an $\epsilon$-ball, is used to describe the points close to $x$. If a sequence $(x_n)$ converges to $x$, it is natural to want to denote $x$ by $\lim_{n \rightarrow\infty}x_n$, but the following example shows that this notation is not even well-defined.

::: Example 2
Equip an arbitrary set $X$ with the trivial topology. Then every sequence in $X$ converges to every point of $X$.
:::

## Separation Axioms

Intuitively, the phenomenon in [Example 2](#ex2){: data-lid="xys2v" } occurs because the topology on $X$ is not strong enough to separate the points of $X$. We can define various *separation axioms* according to the degree to which a topological space separates its points, and classify the spaces satisfying each of them. To this end, we fix some terminology.

- Two points $x,y$ of a topological space $X$ are distinct if $x\neq y$.
- Two points $x,y$ of a topological space $X$ are *topologically distinguishable* if $\mathcal{N}(x)\neq \mathcal{N}(y)$.[^1] ([§Open Sets, §§Neighborhood filter](/en/math/topology/open_sets#neighborhood-filter){: data-lid="2wcja" })
- Two subsets $A,B$ of a topological space $X$ are *separated* if each of $A,B$ has a neighborhood disjoint from the other.
- Two subsets $A,B$ of a topological space $X$ are *separated by neighborhoods* if they have disjoint neighborhoods.
- Two subsets $A,B$ of a topological space $X$ are *separated by closed neighborhoods* if they have disjoint closed neighborhoods.
- Two subsets $A,B$ of a topological space $X$ are *separated by continuous functions* if there exists a continuous function $f:X \rightarrow \mathbb{R}$ such that $A\subseteq f^{-1}(\{0\})$ and $B\subseteq f^{-1}(\{1\})$.
- Two subsets $A,B$ of a topological space $X$ are *precisely separated by continuous functions* if there exists a continuous function $f:X \rightarrow \mathbb{R}$ such that $A= f^{-1}(\{0\})$ and $B= f^{-1}(\{1\})$.

The conditions above are listed in order of strength. That is, two subsets precisely separated by continuous functions are separated by continuous functions; two subsets separated by continuous functions are separated by closed neighborhoods; two subsets separated by closed neighborhoods are separated by neighborhoods; two subsets separated by neighborhoods are separated; two separated points are topologically distinguishable; and topologically distinguishable points are distinct.

We can now state the separation axioms.

::: Definition 3
For a topological space $X$, we make the following definitions.

1. $X$ is a *$T_0$-space*, or a *Kolmogorov space*, if any two distinct points $x,y$ are topologically distinguishable.
2. $X$ is an *$R_0$-space* if any two topologically distinguishable points are separated.
3. $X$ is a *$T_1$-space*, or a *Fréchet space*, if any two distinct points are separated. Thus, $X$ is $T_1$ if and only if $X$ is $T_0$ and $R_0$.
4. $X$ is an *$R_1$-space* if any two topologically distinguishable points are separated by neighborhoods. Hence every $R_1$-space is an $R_0$-space.
5. $X$ is a *$T_2$-space*, or a *Hausdorff space*, if any two distinct points are separated by neighborhoods. Thus, $X$ is $T_2$ if and only if $X$ is $T_0$ and $R_1$, and every $T_2$-space is $T_1$. 
6. $X$ is a *$T_{2\frac{1}{2}}$-space*, or a *Urysohn space*, if any two distinct points are separated by closed neighborhoods. Hence every $T_{2\frac{1}{2}}$-space is $T_2$. 
7. $X$ is a *completely $T_2$-space*, or a *completely Hausdorff space*, if any two distinct points are separated by continuous functions. Hence every completely $T_2$-space is $T_{2\frac{1}{2}}$.
8. $X$ is a *regular space* if any point $x\in X$ and any closed set $A\subseteq X$ not containing $x$ are separated by neighborhoods.
9. $X$ is a *$T_3$-space*, or a *regular Hausdorff space*, if $X$ is $T_0$ and regular. Every $T_3$-space is $T_{2\frac{1}{2}}$. 
10. $X$ is a *completely regular space* if any point $x\in X$ and any closed set $A\subseteq X$ not containing $x$ are separated by continuous functions. Hence every completely regular space is regular.
11. $X$ is a *completely $T_3$-space*, or a *Tychonoff space*, if $X$ is $T_0$ and completely regular. A completely $T_3$-space is then both completely Hausdorff and regular Hausdorff, and is therefore also called a *completely regular Hausdorff space*.
12. $X$ is a *normal space* if any two disjoint closed subsets are separated by neighborhoods. 
13. $X$ is a *normal regular space* if $X$ is normal and $R_0$. Hence every normal regular space is completely regular.
14. $X$ is a *$T_4$-space*, or a *normal Hausdorff space*, if $X$ is $T_1$ and normal. Every $T_1$-space is $R_0$, so every $T_4$-space is normal regular, and hence completely regular. Since every $T_1$-space is also a $T_0$-space, it follows that every $T_4$-space is completely $T_3$.
15. $X$ is a *completely normal space* if any two separated subsets are separated by neighborhoods. Hence every completely normal space is normal.
16. $X$ is a *completely $T_4$-space* if $X$ is completely normal and $T_1$. Hence every completely $T_4$-space is $T_4$.
17. $X$ is a *perfectly normal space* if any two disjoint closed subsets are precisely separated by continuous functions. Every perfectly normal space is completely normal and $R_0$.
18. $X$ is a *perfectly $T_4$-space* if $X$ is perfectly normal and $T_0$. Since perfectly normal spaces are $R_0$, every perfectly $T_4$-space is $T_1$, and hence completely $T_4$.
:::

The implications among these separation axioms are shown in the following diagram.

{% diagram Math/Topology/Hausdorff_Spaces-1.svg width="33.70em" alt="Implications between the separation axioms" %}

## Hausdorff Spaces

Among the spaces in [Definition 3](#def3){: data-lid="sjled" }, Hausdorff spaces are particularly important. In these spaces our intuition works well.

::: Proposition 4
A sequence $(x_n)$ in a Hausdorff space $X$ converges to at most one point.
:::
::: Proof
Suppose for contradiction that $(x_n)$ converges to two points $x,y$. Choose disjoint open neighborhoods $U,V$ of $x$ and $y$, respectively. Since $(x_n)$ converges to both $x$ and $y$, there exist $M,N$ such that

$$m\geq M \implies x_m\in U,\qquad n\geq N\implies x_n\in V$$

If $K=\max(M,N)$, then $x_K$ must belong to both $U$ and $V$, a contradiction.
:::

The following lemma is also useful for showing that $X$ is Hausdorff.

::: Lemma 5
A topological space $X$ is a Hausdorff space if and only if the subset

$$\Delta_X=\{(x,x)\mid x\in X\}$$

of $X\times X$ is closed.
:::
::: Proof
First, assume that $X$ is Hausdorff. If $(x,y)\not\in\Delta_X$, then $x\neq y$, so we can choose disjoint open neighborhoods $U,V$ of $x$ and $y$. Then $U\times V$ is an open set containing $(x,y)$ and disjoint from $\Delta_X$.

{% diagram Math/Topology/Hausdorff_Spaces-2.svg width="13.78em" alt="The diagonal of X×X and U×V" %}

Conversely, suppose that $\Delta_X$ is closed in $X\times X$. For any $x,y\in X$ with $x\neq y$, we have $(x,y)\not\in\Delta_X$, so $(x,y)$ has an open neighborhood disjoint from $\Delta_X$. By the description of the base of the product topology, this neighborhood contains an open set of the form $U\times V$.
:::

More generally, the same argument shows that $X$ is Hausdorff if and only if, for every index set $I$, the diagonal

$$\Delta_X=\{(x_i)_{i\in I}\mid\text{$x_i=x$ for all $i$, where $x\in X$}\}$$

is closed in $X^I=\prod_{i\in I}X$. [Lemma 5](#lem5){: data-lid="tqzuv" } has the following consequences.

::: Corollary 6
Let $f,g:X \rightarrow Y$ be continuous functions. If $Y$ is Hausdorff, then the set

$$E=\{x\in X\mid f(x)=g(x)\}$$

is closed in $X$.
:::
::: Proof
The given set is the preimage of the closed set $\Delta_Y$ of $Y\times Y$ under the continuous function $x\mapsto (f(x), g(x))$ from $X$ to $Y\times Y$.
:::

::: Corollary 7
Let $f:X \rightarrow Y$ be a continuous function. If $Y$ is Hausdorff, then the set

$$\graph(f)=\{(x,f(x))\mid x\in X\}$$

is closed in $X\times Y$.
:::
::: Proof
Apply [Corollary 6](#cor6){: data-lid="9tl6q" } to the two continuous functions

$$(x,y)\mapsto f(x),\quad (x,y)\mapsto y$$

from $X\times Y$ to $Y$.
:::

## Subspaces and Products of Hausdorff Spaces

It is easy to check that any subspace $A$ of a Hausdorff space $X$ is also Hausdorff. Indeed, given distinct $x,y\in A$, if $U,V$ are disjoint open neighborhoods of them in $X$, then $U\cap A, V\cap A$ are disjoint open neighborhoods of $x,y$ in $A$. Products of Hausdorff spaces are also Hausdorff.

::: Proposition 8
For nonempty $X_i$, the product $X=\prod_{i\in I}X_i$ is Hausdorff if and only if each $X_i$ is Hausdorff.
:::
::: Proof
First, suppose that the $X_i$ are Hausdorff, and let $x,y\in X$ be distinct. Then $x_i\neq y_i$ for some $i$, and we can choose open neighborhoods $U,V$ separating $x_i$ and $y_i$ in this $X_i$. The basic open sets of $X=\prod X_i$ whose $i$th components are $U,V$ respectively, and whose remaining $j$th components are $X_j$, then separate $x,y$.

Conversely, suppose that $X$ is Hausdorff, and choose arbitrary elements $x_j$ of $X_j$. Define $\prod A_j$ by

$$\prod_{j\in I} A_j,\qquad A_j=\begin{cases}X_i&i=j\\\{x_j\}&\text{otherwise}\end{cases}$$

This is a subset of $X$ homeomorphic to $X_i$.
:::

## Quotient Spaces of Hausdorff Spaces

A quotient space $X/R$ of a Hausdorff space $X$ need not be Hausdorff. It is also easy to find a necessary and sufficient condition for $X/R$ to be Hausdorff. Since the open sets of $X/R$ correspond bijectively to the $R$-saturated open sets of $X$, the space $X/R$ is Hausdorff if and only if any $x,y\in X$ belonging to different equivalence classes are separated by two disjoint $R$-saturated open sets. In particular, the following holds.

::: Proposition 9
Let $f:X \rightarrow Y$ be a continuous function. If $Y$ is Hausdorff, then for the equivalence relation

$$x\sim y\iff f(x)=f(y)$$

the quotient space $X/{\sim}$ is Hausdorff.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.

---

[^1]: Equivalently, the collection of open sets containing $x$ differs from the collection of open sets containing $y$.
