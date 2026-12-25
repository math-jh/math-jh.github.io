---
title: "Compactness and Convergence of Filters"
description: "We define limit point compactness and sequential compactness and discuss how they relate to compactness. We then characterize compactness by convergence of filters, and explain the countability axioms and Tychonoff's theorem."
excerpt: "Characterization of compactness via convergence of filters, and Tychonoff's theorem"

categories: [Math / Topology]
permalink: /en/math/topology/filter_convergence
sidebar: 
    nav: "topology-en"

date: 2024-12-11
weight: 15
translated_at: 2026-06-27T01:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-10T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We begin with the following definition.

::: Definition 1
A topological space $X$ is called *limit point compact* if every infinite subset of $X$ has a limit point. ([§Interior, Closure, and Boundary, ⁋Definition 8](/en/math/topology/other_concepts#def8){: data-lid="hg2d1" })
:::

In general, the following holds.

::: Proposition 2
Every compact space is limit point compact.
:::
::: Proof
Suppose for contradiction that $X$ is a compact space that is not limit point compact. Then there is an infinite subset $A$ with no limit point, so by the argument following [§Interior, Closure, and Boundary, ⁋Definition 8](/en/math/topology/other_concepts#def8){: data-lid="kw5hd" }, we must have $\cl(A)\setminus A=\emptyset$. Thus $A$ is closed, and hence compact. ([§Compact Spaces, ⁋Lemma 3](/en/math/topology/compact_spaces#lem3){: data-lid="0ak2t" }) On the other hand, no $a\in A$ is a limit point of $A$ either, so each $a$ has an open neighborhood $U_a$ such that $A\cap U_a=\{a\}$. Then $(U_a)_{a\in A}$ is an open covering of $A$ with no finite subcover, a contradiction.
:::

The converse does not hold in general.

::: Example 3
Let $X$ be a two-point space with the trivial topology, and let $Y$ be an infinite set with the discrete topology. Then $X\times Y$ is limit point compact but not compact. Indeed, write $X=\{a,b\}$, and suppose that an infinite subset $S$ of $X\times Y$ contains $(a,y)$. The smallest open set containing $(b,y)$ is $X\times \{y\}$, which contains $(a,y)$, so $(b,y)$ is a limit point of $S$. The same argument works with the roles of $a$ and $b$ interchanged. On the other hand, $(X\times \{y\})_{y\in Y}$ is an open covering of $X\times Y$ with no finite subcover.
:::

We also introduce the following notion.

::: Definition 4
A topological space $X$ is called *sequentially compact* if every sequence in $X$ has a convergent subsequence.
:::

::: Proposition 5
Every sequentially compact space is limit point compact.
:::
::: Proof
Let $X$ be a sequentially compact space, and suppose that there is an infinite subset $A$ with no limit point. Choose a suitable countable subset $A'$ of $A$ and arrange it into a sequence $(x_n)_{n\geq 1}$. Since $X$ is sequentially compact, this sequence has a convergent subsequence. If the subsequence converges to $x$, then one can check that $x$ is a limit point of $A'$, and hence of $A$.
:::

## Convergence of Sequences

The converse of [Proposition 5](#prop5){: data-lid="xr3cw" } also fails. This may seem somewhat surprising. Given an arbitrary sequence $(x_n)$ in a limit point compact space, the set $A=\{x_n\mid n\geq 1\}$ is either finite, in which case there is trivially a convergent subsequence, or infinite, in which case it has a limit point. The problem is that there may be no subsequence converging to a limit point of $A$.

::: Example 6
The collection of subsets of $\mathbb{R}$

$$\mathcal{B}=\{(a,\infty)\mid a\in \mathbb{R}\}$$

satisfies the conditions of [§Bases of a Topological Space, ⁋Corollary 6](/en/math/topology/topological_bases#cor6){: data-lid="ipoaw" }, and thus defines a topology on $\mathbb{R}$.

In the resulting topological space $\mathbb{R}$, define a sequence $(x_n)_{n\geq 1}$ by

$$x_n=-n$$

Then $(x_n)$ has no convergent subsequence. On the other hand, $A=\{x_n\mid n\geq 1\}$ does have limit points. For instance, $-2$ is a limit point of $A$, because any open set containing $-2$ must also contain $-1\in A$.
:::

This example shows that convergence of sequences is not a very good tool for detecting limit points. By [§Interior, Closure, and Boundary, ⁋Proposition 6](/en/math/topology/other_concepts#prop6){: data-lid="1ie7y" }, any limit point of a set $A$ belongs to the closure of $A$.

::: Lemma 7
Let $X$ be a topological space and let $A\subseteq X$ be an arbitrary subset. If there is a sequence in $A$ converging to $x\in X$, then $x\in \cl(A)$.
:::
::: Proof
Let $U$ be an arbitrary open neighborhood of $x$, and let $(x_n)$ be a sequence in $A$ converging to $x$. Then there exists $N\in \mathbb{N}$ such that $x_n\in U$ whenever $n\geq N$. In particular $x_N\in U\cap A$, so $U\cap A\neq \emptyset$, and therefore $x\in \cl(A)$.
:::

Therefore, if we define the *sequential closure* $\scl(A)$ of a subset $A$ of a topological space $X$ by

$$\scl(A)=\{x\in X\mid \text{there exists a sequence in $A$ that converges to $x$}\}$$

then clearly $\scl(A)\subseteq \cl(A)$.

::: Example 8
Consider the uncountable product $\mathbb{R}^J$ of $\mathbb{R}$ with the usual topology, and define the set $A$ by

$$A=\{(x_j)\in \mathbb{R}^J\mid x_j=1\text{ for all but finitely many $j$}\}$$

The origin of $\mathbb{R}^J$ belongs to the closure of $A$. Indeed, every basic open set of $\mathbb{R}^J$ containing the origin has component $\mathbb{R}$ at all but finitely many indices, and the point whose components are $0$ at these finitely many indices and $1$ at all the others lies in the intersection of this basic open set with $A$. However, no sequence in $A$ converges to the origin. Given any sequence in $A$, the uncountability of $J$ can be used to show that there is some $j\in J$ for which the $j$th component of every term of the sequence is $1$. Then the open neighborhood of the origin whose $j$th component is $(-1,1)$ and whose remaining components are $\mathbb{R}$ contains no term of the sequence.
:::

Thus the converse of [Lemma 7](#lem7){: data-lid="7bwnr" } does not hold in general either. In the language above, a subset $A$ of a topological space $X$ may satisfy $\scl(A)\neq \cl(A)$. If $\scl(A)=\cl(A)$ for every subset $A$, then $X$ is called a *Fréchet–Urysohn space*.

The following proposition is slightly more general than its usual form, but still familiar.

::: Proposition 9
Let $f:X \rightarrow Y$ be a continuous function and let $(x_n)$ be an arbitrary sequence in $X$. If $(x_n)$ converges to $x\in X$, then $(f(x_n))$ converges to $f(x)$.
:::
::: Proof
Let $V$ be an arbitrary open neighborhood of $f(x)$. Since $f$ is continuous, $f^{-1}(V)$ is an open neighborhood of $x$. Hence there exists $N\in \mathbb{N}$ such that $x_n\in f^{-1}(V)$ whenever $n\geq N$. For such $n$ we have $f(x_n)\in V$, so $(f(x_n))$ converges to $f(x)$.
:::

If the converse of [Lemma 7](#lem7){: data-lid="4oyes" } holds in the space $X$, then we can use it together with the second condition of [§Continuous Functions, ⁋Theorem 4](/en/math/topology/continuous_functions#thm4){: data-lid="9lx73" } to prove the converse of [Proposition 9](#prop9){: data-lid="sj54x" } as well. That is, if $f(x_n)$ converges to $f(x)$ for every sequence $(x_n)$ converging to an arbitrary $x\in X$, then $f$ is continuous at $x$.

To see this, let $X$ be a space in which the converse of [Lemma 7](#lem7){: data-lid="i6oy0" } holds. For any $x\in \cl(A)$, we can choose a sequence $(x_n)$ in $A$ converging to $x$. The sequence $f(x_n)$ in $Y$ then converges to $f(x)$, so $f(x)\in \cl(f(A))$ by [Lemma 7](#lem7){: data-lid="y5ayz" }, and the desired result follows from [§Continuous Functions, ⁋Theorem 4](/en/math/topology/continuous_functions#thm4){: data-lid="38979" }.

## Countability Axioms

The discussion above shows that convergence of sequences is not the right notion for expressing the concepts we have studied so far. The proof of [Proposition 11](#prop11){: data-lid="73s9b" } suggests how it should be generalized.

::: Definition 10
For a topological space $X$, we make the following definitions.

1. $X$ is *first countable* if every point $x\in X$ has a countable local base. ([§Bases of a Topological Space, ⁋Definition 4](/en/math/topology/topological_bases#def4){: data-lid="1kuh9" })
2. $X$ is *second countable* if $X$ has a countable base. ([§Bases of a Topological Space, ⁋Definition 1](/en/math/topology/topological_bases#def1){: data-lid="ou5pu" })
:::

::: Proposition 11
If $X$ is first countable, $T_1$, and limit point compact, then $X$ is sequentially compact.
:::
::: Proof
As mentioned above, given an arbitrary sequence $(x_n)$, the set $A=\{x_n\mid n\geq 1\}$ is either finite, in which case there is trivially a convergent subsequence, or infinite, in which case it has a limit point $x$. If $x=x_n$ for infinitely many $n$, then again there is trivially a subsequence converging to $x$, so we may assume that $x_n=x$ for only finitely many $n$. Since these terms do not affect the convergence of the sequence, we may assume without loss of generality that $x_n\neq x$ for all $n$.

Since $X$ is first countable, $x$ has a countable local base $\mathcal{B}(x)$. Write its elements as $B_1,B_2,\ldots$. Replacing $B_n$ by $B_1\cap\cdots\cap B_n$, we may assume that $B_{n+1}\subseteq B_n$ for all $n$.

Now $B_1$ is an open set containing $x$, and $x$ is a limit point of $A$, so there exists $n_1$ such that $x_{n_1}\in B_1$. Since $X$ is $T_1$, there is an open set $U_2$ that contains $x$ but none of $x_1,\ldots,x_{n_1}$. Then $U_2\cap B_2$ is again an open set containing $x$, and since $x$ is a limit point of $A$, there exists $n_2$ such that $x_{n_2}\in U_2\cap B_2$. Repeating this process, we obtain a subsequence of $(x_n)$ converging to $x$.
:::

It is also easy to show that every first countable space is a Fréchet–Urysohn space.

::: Proposition 12
Every second countable space $X$ is *Lindelöf*. That is, every open cover of $X$ has a countable subcover.
:::
::: Proof
Fix a countable base $\mathcal{B}=\{B_1, B_2, \ldots\}$ of $X$, and let $(U_\alpha)_{\alpha\in A}$ be an arbitrary open cover of $X$. For each point $x\in X$, we have $x\in U_\alpha$ for some $\alpha$, and by the definition of a base, there is $B_n\in\mathcal{B}$ with $x\in B_n\subseteq U_\alpha$. Collecting all such $B_n$, we obtain a countable subcollection $\{B_{n_1}, B_{n_2}, \ldots\}$ of $\mathcal{B}$ that covers $X$. For each $k$, choose one $\alpha_k$ satisfying $B_{n_k}\subseteq U_{\alpha_k}$. Then $(U_{\alpha_k})_{k\geq 1}$ is a countable subcover of $(U_\alpha)_{\alpha\in A}$.
:::

## Convergence of Filters

The key point in the proof of [Proposition 11](#prop11){: data-lid="o924j" } was that $x$ has a decreasing sequence of open sets

$$B_1\supseteq B_2\supseteq\cdots$$

and that, by first countability, for any open neighborhood $U$ of $x$ we have $B_n\subseteq U$ for all sufficiently large $n$. In a sense, then, these open sets themselves can be regarded as converging to $x$. This observation leads to the following definition.

::: Definition 13
Let $\mathcal{F}$ be a filter on a topological space $X$. ([§Other Definitions of Topological Spaces, ⁋Definition 3](/en/math/topology/equivalent_formulations_of_topology#def3){: data-lid="55frh" }) We say that $\mathcal{F}$ *converges* to $x\in X$ if $\mathcal{N}(x)\subseteq \mathcal{F}$. ([§Open Sets, §§Neighborhood filter](/en/math/topology/open_sets#neighborhood-filter){: data-lid="twg84" }) In this case, $x$ is called a *limit point* of $\mathcal{F}$.
:::

[Definition 13](#def13){: data-lid="y6olx" } generalizes convergence of sequences. To verify this, we first need the following definition.

::: Definition 14
Let $\mathcal{F}$ be a filter on a set $X$, and let $Y$ be a topological space. For a function $f:X \rightarrow Y$, we call $y\in Y$ a *limit point* of $f$ with respect to $\mathcal{F}$ if $y$ is a limit point of the filter ${\uparrow}f(\mathcal{F})$. ([§Other Definitions of Topological Spaces, ⁋Proposition 7](/en/math/topology/equivalent_formulations_of_topology#prop7){: data-lid="jrvu7" })
:::

By definition, then, $y\in Y$ is a limit point of $f$ with respect to $\mathcal{F}$ if and only if for every neighborhood $V$ of $y$ there exists $F\in \mathcal{F}$ such that $f(F)\subseteq V$. In particular, the following holds.

::: Proposition 15
Let $(x_n)_{n\geq 1}$ be a sequence in a topological space $X$, and let $\mathcal{F}$ be the Fréchet filter on $\mathbb{N}$. Then $(x_n)_{n\geq 1}$ converges to $x\in X$ if and only if the filter generated by the image of $\mathcal{F}$ under $n\mapsto x_n$ converges to $x$. ([§Other Definitions of Topological Spaces, ⁋Example 4](/en/math/topology/equivalent_formulations_of_topology#ex4){: data-lid="3f216" })
:::

Thus convergence of filters generalizes convergence of sequences. Moreover, this notion allows us to prove the following proposition.

::: Proposition 16
Let $X$ be a topological space and let $A\subseteq X$ be an arbitrary subset. Then $x\in\cl(A)$ if and only if there exists a filter $\mathcal{F}$ on $A$ converging to $x$.
:::
::: Proof
First, suppose that there exists a filter $\mathcal{F}$ on $A$ converging to $x$. That is, every element of $\mathcal{F}$ meets $A$, and $\mathcal{N}(x)\subseteq \mathcal{F}$. Hence, by the definition of a filter, $U\cap A\neq\emptyset$ for every neighborhood $U\in \mathcal{N}(x)$.

Conversely, suppose that $x\in \cl(A)$. Since $U\cap A\neq\emptyset$ for every neighborhood $U$ of $x$, the collection

$$\mathcal{N}(x)\vert_A=\{U\cap A\mid U\in \mathcal{N}(x)\}$$

is a filter base. Taking $\mathcal{F}$ to be the filter defined by $\mathcal{N}(x)\vert_A$, we obtain the desired result.
:::

By the argument following [Lemma 7](#lem7){: data-lid="7930i" }, the following proposition is now also clear.

::: Proposition 17
A function $f:X \rightarrow Y$ between topological spaces is continuous at $x\in X$ if and only if for every filter $\mathcal{F}$ converging to $x$, the filter defined by the filter base $f(\mathcal{F})$ converges to $f(x)$.
:::

## Tychonoff theorem

An arbitrary product of compact spaces is again compact. For finite products this can be shown in a more intuitive way, but for infinite products we need the following lemma, which generalizes [Proposition 5](#prop5){: data-lid="yf0r0" } to the language of filters.

::: Lemma 18
A topological space $X$ is compact if and only if every ultrafilter converges.
:::
::: Proof
First, assume that $X$ is compact, and let $\mathcal{F}$ be an arbitrary ultrafilter. Suppose for contradiction that $\mathcal{F}$ has no limit point. That is, every $x\in X$ has an open neighborhood $U_x$ such that $U_x\not\in \mathcal{F}$. By the compactness of $X$, there is a finite subcover $U_{x_1},\ldots, U_{x_n}$ of $X$.

By [\[Set Theory\] §Filters, Ideals, and Galois Connections, ⁋Proposition 5](/en/math/set_theory/filter_and_ideal#prop5){: data-lid="p9nwn" }, $\mathcal{F}$ is prime. That is, for any subset $A\subseteq X$, exactly one of $A\in \mathcal{F}$ and $X\setminus A\in \mathcal{F}$ holds. Now for any $A\in \mathcal{F}$,

$$A=A\cap X=(A\cap U_{x_1})\cup \cdots\cup (A\cap U_{x_n})\in \mathcal{F}$$

Since $U_{x_i}\not\in \mathcal{F}$ by assumption, no $A\cap U_{x_i}$ belongs to $\mathcal{F}$ either, and since $\mathcal{F}$ is maximal, we must have $X\setminus (A\cap U_{x_i})\in \mathcal{F}$. Then the finite intersection

$$X\setminus A=(X\setminus (A\cap U_{x_1}))\cap\cdots\cap (X\setminus (A\cap U_{x_n}))$$

must also belong to $\mathcal{F}$, which contradicts the fact that exactly one of $A$ and $X\setminus A$ belongs to $\mathcal{F}$.

Conversely, suppose that every ultrafilter $\mathcal{F}$ has a limit point $x$, and let $\mathcal{A}$ be a family of closed sets of $X$ with the finite intersection property. Take an ultrafilter $\mathcal{F}$ containing the filter generated by $\mathcal{A}$. By assumption, $\mathcal{F}$ has a limit point $x$. That is, $\mathcal{N}(x)\subseteq \mathcal{F}$, and therefore $U\cap F\neq\emptyset$ for any $F\in \mathcal{F}$ and any neighborhood $U$ of $x$. In particular, $A\cap U\neq\emptyset$ for any $A\in \mathcal{A}$ and any neighborhood $U$ of $x$, so $x\in \cl(A)=A$ for every such $A$. Hence $x\in\bigcap_{A\in \mathcal{A}}A$, and the desired result follows from [§Compact Spaces, ⁋Proposition 11](/en/math/topology/compact_spaces#prop11){: data-lid="q3oy1" }.
:::

We can now prove the following.

::: Theorem 19 (Tychonoff)
The product $X=\prod_{i\in I} X_i$ of compact spaces $(X_i)_{i\in I}$ is compact. Conversely, if $X\neq\emptyset$ and the product space $X$ is compact, then each $X_i$ is compact.
:::
::: Proof
If $X$ is compact, then each $X_i$ is clearly compact by the continuity of $\pr_i$ and [§Compact Spaces, ⁋Proposition 8](/en/math/topology/compact_spaces#prop8){: data-lid="sr8n2" }.

For the other direction, let $\mathcal{F}$ be any ultrafilter on $X$. One checks that $\pr_i(\mathcal{F})$ defines an ultrafilter base on $X_i$. Since $X_i$ is compact, [Lemma 18](#lem18){: data-lid="qltnq" } gives a limit point $x_i$ of this ultrafilter. One can then show that $x=(x_i)_{i\in I}$ is a limit point of $\mathcal{F}$, and the result follows, again by [Lemma 18](#lem18){: data-lid="ydh22" }.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
