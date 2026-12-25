---
title: "Axiom of Choice"
description: "We define the axiom of choice and choice functions, introduce equivalent statements, and prove Zermelo's theorem and the Tarski-Bourbaki lemma. We also treat Zorn's lemma and define the order relation between ordinals."
excerpt: "Equivalents of the axiom of choice, Zermelo's theorem, and Zorn's lemma"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/axiom_of_choice
sidebar: 
    nav: "set_theory-en"

date: 2021-08-23
weight: 21
translated_at: 2026-09-26T23:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-02T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we finally introduce the Axiom of Choice. After that, we define the order relation between the ordinal numbers discussed in the previous post.


## The Axiom of Choice and Its Equivalents

::: misc The Axiom of Choice. {#axiom-choice}
Every set has a choice function.
:::

Here, a choice function is a function defined on a collection $\mathcal{S}$ of non-empty sets such that $f(X)\in X$ holds for all $X\in\mathcal{S}$. That is, $f$ is a function that selects one element from each set $X$. This axiom is needed when we pick one element from each of infinitely many sets simultaneously; an example is the proof of [§Properties of Products, ⁋Proposition 2](/en/math/set_theory/property_of_products#prop2){: data-lid="f0vjj" }, where we picked an $x_i$ from each $A_i$. 

Next, we will prove that

> any well-ordered set is order isomorphic to some ordinal.

As we saw in [§Ordinals and Well-Ordered Sets, ⁋Example 3](/en/math/set_theory/ordinals#ex3){: data-lid="yg6uq" }, many ordered sets are not well-ordered, so the hypothesis of the above statement may seem very restrictive. In fact, however, a suitable use of the Axiom of Choice gives the following theorem.

::: Theorem 1 (Zermelo)
Every set $A$ can be endowed with a well-ordering.
:::

This theorem means that the set $A$ can be given a new order relation, whether it was already an ordered set or just a bare set with no further structure. For example, $(\mathbb{R},\leq)$ is not a well-ordered set, but we can still define a suitable order relation $\preceq$ that makes $\mathbb{R}$ a well-ordered set.

::: Lemma 2 (Tarski-Bourbaki)
Let $A$ be a set, let $\mathcal{S}\subseteq\mathcal{P}(A)$, and suppose that $p:\mathcal{S}\rightarrow A$ satisfies $p(X)\not\in X$. Then there exists a well-ordered subset $M\subseteq A$ satisfying the following conditions:

1. For every $x\in M$, $S_x\in\mathcal{S}$ and $p(S_x)=x$.
2. $M\not\in\mathcal{S}$.
:::

::: Proof
Let $\mathcal{M}$ be the collection of relations $G\subseteq A\times A$ satisfying the following conditions:

1. $G$ is a well-ordering on $U=\pr_1G$.
2. For each $x\in U$, $S_x\in\mathcal{S}$ and $p(S_x)=x$.

We will show that the sets $U=\pr_1G$, one for each element $G$ of $\mathcal{M}$, satisfy the condition of [§Properties of Well-Ordered Sets, ⁋Proposition 4](/en/math/set_theory/well_ordering#prop4){: data-lid="5049s" }. To this end, we show that for any $U$ and $U'$, either $U$ is a segment of $U'$ or vice versa.

Let $G$, $G'\in \mathcal{M}$ be arbitrary, and let $U$, $U'$ be their domains. Let $V$ be the set of all $x\in U\cap U'$ such that (1) the segment with endpoint $x$ is the same set in $U$ and in $U'$, and (2) the order on that segment is the same in $G$ and in $G'$. If $x\in V$ and $y\in U$ satisfies $y<x$, then $y\in S_x$ in both $U$ and $U'$. Moreover, any element smaller than $y$ in $U$ is also smaller than $y$ in $U'$. Therefore $y\in V$, and $V$ is a segment of $U$.

For $U$ and $U'$ to satisfy the desired condition, it now suffices to show that $U=V$ or $U'=V$. Suppose that $V\neq U$ and $V\neq U'$. Then the least elements $x$ and $x'$ of $U\setminus V$ and $U'\setminus V$ satisfy $V=S_x=S_{x'}$ in $U$ and $U'$, respectively. By the second condition $V\in\mathcal{S}$, so $x=p(S_x)=p(V)=p(S_{x'})=x'$, and thus $x\in V$. But $x$ is the least element of $U\setminus V$, so $x\not\in V$, a contradiction.

Applying [§Properties of Well-Ordered Sets, ⁋Proposition 4](/en/math/set_theory/well_ordering#prop4){: data-lid="dddqx" }, we now obtain the well-ordered set $M=\bigcup_{G\in\mathcal{M}}\pr_1G$. The well-ordering on $M$ is clearly an element of $\mathcal{M}$, so $M$ satisfies condition 1 of the lemma. If $M\in\mathcal{S}$, then $p(M)\not\in M$ by the condition on $\mathcal{S}$. Adding $a=p(M)$ to $M$ as a greatest element, we obtain another well-ordered set $M'=M\cup\{a\}$ ($S_a=M$). Since $S_a=M\in\mathcal{S}$ and $p(S_a)=a$, the well-ordering on $M'$ is an element of $\mathcal{M}$, contradicting the maximality of $M$. Therefore condition 2 of the lemma also holds.
:::

::: Proof (Theorem 1)
Let $\mathcal{S}=\mathcal{P}(A)\setminus\{A\}$, and define a function $p:\mathcal{S}\rightarrow A$ by letting $p(X)$ be some element of $A\setminus X$. (That is, $p$ is a choice function.) Then $p(X)\not\in X$. By the preceding lemma, there exists a well-ordered subset $M\subseteq A$ satisfying conditions 1 and 2 of that lemma. In particular $M\not\in\mathcal{S}$, and the only such $M$ is $A$.
:::

It is now time to introduce Zorn's lemma, the most widely used equivalent of the Axiom of Choice. We begin with a definition.

::: Definition 3
An ordered set $A$ is said to be *inductive* if every totally ordered subset has an upper bound.
:::

Some caution is needed here, since the term inductive set can mean something completely different depending on the author. A totally ordered subset is also called a *chain*. 

::: Theorem 4 (Zorn's lemma)
Every inductive set has a maximal element.
:::

Since every well-ordered set is also totally ordered, the above theorem is immediate once we prove the following proposition.

::: Proposition 5
An ordered set $A$ in which every well-ordered subset is bounded above has a maximal element.
:::

::: Proof
If $v$ is an upper bound of $X\subseteq A$ and $v\not\in X$, we call $v\in A$ a *strict upper bound* of $X$. 

Now let $\mathcal{S}$ be the set of subsets of $A$ that have a strict upper bound, and let $p:\mathcal{S}\rightarrow A$ be a function that picks out a strict upper bound. That is, $p(S)$ is a strict upper bound of $S$ for every $S$. Since $p(S)\not\in S$, [Lemma 2](#lem2){: data-lid="vd8zn" } gives a well-ordered subset $M$. Moreover, this well-ordering is the restriction of the order relation of $A$ to $M$. Indeed, $x<y$ in $M$ is equivalent to $x\in S_y$ ($S_y$ is the segment in $M$), and $p(S_y)=y$ means that $y$ is a strict upper bound of $S_y$. (Here $S_y$ is a subset of $M$, so it is not a segment, but simply as a subset it has the strict upper bound $y$.) In particular, $x\in S_y$ implies that $x<y$ holds in $A$ as well. Since $M$ is well-ordered, it has an upper bound $m$ by assumption. By definition, however, $M$ has no strict upper bound, so $m\in M$. If some $m'$ satisfies $m\leq m'$, then $m=m'$, since otherwise $m'$ would be a strict upper bound of $M$.
:::

For completeness, we briefly show that the Axiom of Choice, Zermelo's theorem, and Zorn's lemma are equivalent. We used the Axiom of Choice to prove Zermelo's theorem and Zorn's lemma, so it now suffices to construct a choice function from each of them. 

First, assume Zermelo's theorem. Then every set can be well-ordered, so every $S\in\mathcal{P}(A)\setminus \{\emptyset\}$ has a least element. If we define $p(S)$ to be the least element of $S$, then $p$ is the desired choice function.

Next, assume Zorn's lemma, and let us construct a choice function for a set $A$. Let $\mathcal{F}$ be the set of all choice functions defined on subsets of $\mathcal{P}(A)\setminus\{\emptyset\}$. The function defined on the empty set also belongs to $\mathcal{F}$, so $\mathcal{F}$ is non-empty. Since the elements of $\mathcal{F}$ are sets, they are ordered by $\subseteq$. 

Let $\mathcal{C}$ be a totally ordered subset of $\mathcal{F}$. For any two elements of $\mathcal{C}$, one extends the other, so $\bigcup_{G\in\mathcal{C}}G$ is a choice function defined on the union of the domains of the $G\in\mathcal{C}$, and hence an upper bound of $\mathcal{C}$. That is, $\mathcal{F}$ is inductive, so it has a maximal element by Zorn's lemma. Call it $F$, and let $\mathcal{D}$ be its domain. If some $S\in\mathcal{P}(A)\setminus\{\emptyset\}$ does not belong to $\mathcal{D}$, then choosing an element $x$ of $S$ and defining $\tilde{F}$ by

$$\tilde{F}(X)=\begin{cases}F(X)&\text{if }X\in\mathcal{D}\\ x&\text{if }X=S\end{cases}$$

we obtain a choice function $\tilde{F}$ extending $F$. This contradicts the maximality of $F$, so $\mathcal{D}=\mathcal{P}(A)\setminus\{\emptyset\}$; that is, $F$ is a choice function for $A$.

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. <i>Introduction to Set Theory</i>. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
