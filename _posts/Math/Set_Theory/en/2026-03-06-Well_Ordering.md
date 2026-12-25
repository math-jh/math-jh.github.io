---
title: "Properties of Well-Ordered Sets"
description: "We analyze the segments of well-ordered sets and give von Neumann's rigorous definition of ordinals. We study properties of ordinals from the natural numbers to the general case, prove that the successor of an ordinal is an ordinal, and treat transfinite induction."
excerpt: "Von Neumann's definition of ordinals and transfinite induction"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/well_ordering
sidebar: 
    nav: "set_theory-en"

date: 2021-08-23
weight: 20
translated_at: 2026-06-02T16:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-02T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## The Rigorous Definition of Ordinals

In the previous post, we briefly introduced ordinals but postponed their definition until we had defined well-ordered sets. We are now ready to define ordinal numbers rigorously.

::: Proposition 1
For a well-ordered set $A$, let $A^\ast$ be the set of all segments of $A$. Then $(A^\ast,\subseteq)$ is also a well-ordered set, and the function $x\mapsto S_x$ is an order isomorphism between $A$ and $A^\ast\setminus\{A\}$.
:::
::: Proof
We use [§Directed Sets, ⁋Proposition 6](/en/math/set_theory/directed_set#prop6){: data-lid="0gfvz" }. We show that $s\colon x\mapsto S_x$ is strictly increasing and that $s(A)=A^\ast\setminus\{A\}$.

Clearly $s$ is an increasing function: if $x\leq y$ and $a\in S_x$, then $a < x\leq y$, so $a\in S_y$. Moreover, the inclusion is strict, since if $x < y$, then $x\not< x$ and $x < y$, so $x\not\in S_x$ but $x\in S_y$. Hence $s$ is an isomorphism between $A$ and its image, and by [§Ordinals and Well-Ordered Sets, ⁋Proposition 5](/en/math/set_theory/ordinals#prop5){: data-lid="zd4js" } we have $s(A)=A^\ast\setminus\{A\}$.

Finally, we show that $A^\ast$ is well-ordered. Since $s(A)$ is well-ordered, adding the greatest element $A$ to $s(A)=A^\ast\setminus\{A\}$ ([§Elements of Ordered Sets, ⁋Proposition 4](/en/math/set_theory/elements_in_ordered_set#prop4){: data-lid="uda3l" }) yields $A^\ast$, and the set obtained in this way is again well-ordered.
:::

Via the isomorphism in the above proposition, we may think of well-ordered sets as follows.

> Each well-ordered set is the set of well-ordered sets smaller than itself, ordered by the inclusion $\subseteq$.

::: Definition 2 (von Neumann)
A set $S$ is an *ordinal* if the elements of $S$ are strictly well-ordered by $\in$, and each element of $S$ is also a subset of $S$.
:::

$\emptyset$ is vacuously an ordinal, and all natural numbers are also ordinals. Indeed, the set representing a natural number is obviously well-ordered, since it is finite and totally ordered. Moreover, for example, $2\in 3=\{0,1,2\}$, and $2=\{0,1\}$ is also a subset of $3$. It is customary to denote general ordinals by lowercase Greek letters.

More generally, the following holds.

::: Proposition 3
If $\alpha$ is an ordinal number, then its successor $S(\alpha)=\alpha\cup\{\alpha\}$ is also an ordinal.
:::
::: Proof
First, every element of $S(\alpha)=\alpha\cup\{\alpha\}$ is a subset of $S(\alpha)$. Whatever was contained in the set $\alpha$ is also contained in $S(\alpha)$, which contains $\alpha$, and the newly added *element* $\alpha$ is by definition also a subset of $S(\alpha)$. Moreover, since $x\in\alpha$ for all $x\in\alpha$, $\alpha$ is the greatest element of $S(\alpha)$ with respect to $\in$, and therefore $S(\alpha)$ is also strictly well-ordered by $\in$.
:::

The next proposition gives a way to construct *larger* ordinals that is even more general than using the successor function $S$ in this way.

::: Proposition 4
Let $(A_i)_{i\in I}$ be a family of well-ordered sets, and suppose that for any $i,j\in I$, one of $A_i$ and $A_j$ is a segment of the other. Then there exists a unique order relation on the set $A=\bigcup_{i\in I}A_i$ that extends the order relation of each $A_i$. This is a well-ordering, any segment of $A_i$ is a segment of $A$, and every segment of $A$ other than $A$ itself is a segment of some $A_i$.
:::

Rather than directly proving the existence and uniqueness of the desired order relation, we prove a more general result under a weaker condition.

::: Lemma 5
Let $(A_i)_{i\in I}$ be a family of ordered sets that is right directed under inclusion, and suppose that whenever $A_i\subseteq A_j$, the relation obtained by restricting the order relation of $A_j$ to $A_i$ coincides with the given order relation on $A_i$. Then there exists a unique order relation on $A=\bigcup_{i\in I} A_i$ extending all of the given order relations.
:::
::: Proof
For each $A_i$, let $R_i$ be its order relation. If there is an ordering $R$ on $A$ extending each of these order relations, then $R_i\subseteq R$. Conversely, suppose $(x,y)\in R$. Then $x$ and $y$ are contained in some $A_i,A_j$, so there exists some $A_k$ containing both $x$ and $y$. Since $(x,y)\in R_k$, we have $(x,y)\in\bigcup_{i\in I}R_i$. Therefore, if such a relation exists, it is unique and must be $\bigcup_{i\in I}R_i$.

It remains to show that $R=\bigcup_{i\in I}R_i$ actually satisfies these conditions. By definition $R$ clearly extends every $R_i$, so we show that $R$ is an order relation. For any $x\in A$, if $x\in A_i$, then $(x,x)\in R_i\subseteq R$, so $(x,x)\in R$. Similarly, if $(x,y)\in R$ and $(y,x)\in R$, there exists some $A_k$ containing both $x$ and $y$. The condition on the order relations gives $(x,y),(y,x)\in R_k$, so $x=y$ by the antisymmetry of $R_k$. For transitivity, assume $(x,y)\in R$ and $(y,z)\in R$; it suffices to find a set $A_l$ containing all of $x$, $y$, and $z$ and conclude that $(x,z)\in R_l$.
:::

It now suffices to show that the order relation defined in this way has all the stated properties.

::: Proof (Proposition 4)
First, we show that every $A_i$ and its segments are segments of $A$. Let $x\in A_i$ for an arbitrary $A_i$, and let $y\in A$. Then $y\in A_j$ for some $A_j$. Suppose that $y\leq x$. By assumption, either $A_i$ is a segment of $A_j$ or $A_j$ is a segment of $A_i$. If $A_i$ is a segment of $A_j$, then $y\leq x$ as elements of $A_j$ implies $y\in A_i$. If instead $A_j$ is a segment of $A_i$, then $A_j\subseteq A_i$, and in particular $y\in A_i$. In either case $y\in A_i$, and therefore $A_i$ is a segment of $A$. One shows similarly that segments of $A_i$ are also segments of $A$.

Next, we show that $A$ is well-ordered. Let $X$ be an arbitrary nonempty subset of $A$. Then $X\cap A_i\neq\emptyset$ for some $A_i$. As a subset of the well-ordered set $A_i$, $A_i\cap X$ has a least element; call it $a$. We claim that $a$ is the least element of $X$. Any $x\in X$ belongs to some $A_j$, which either is a segment of $A_i$ or contains $A_i$ as a segment. If $A_j$ is a segment of $A_i$, then $x\in A_i$, so $x\in A_i\cap X$ and $a\leq x$ (minimality of $a$). If instead $A_i$ is a segment of $A_j$, then $x<a$ is impossible, since it would give $x\in A_i$, contradicting the minimality of $a$. In either case $a\leq x$ for any $x\in X$, so $a$ is the least element of $X$.

Finally, any segment $S$ is of the form $(-\infty, x)$, so if we choose $A_i$ with $x\in A_i$, then $(-\infty, x)$ is a segment of $A_i$.
:::

The main reason induction works for the natural numbers is that they are defined one after another using the successor function $S$. Extending this idea to general ordinals, however, is not entirely straightforward. If we look at the order structure of the ordinal $\omega+1$,

$$0,1,2,\cdots; \omega$$

we see that infinitely many natural numbers must be passed through before reaching $\omega$, so induction cannot be applied step by step. This is due to a particular property of $\omega$. Namely, the $0,1,2,\cdots$ that come before $\omega$ are the elements of $\omega$, and they have no maximal element. We first give this situation a name.

::: Definition 6
Let $\alpha$ be an arbitrary ordinal. If $\alpha$ has a maximal element $\beta$, we call $\alpha$ a *successor ordinal*; otherwise, we call $\alpha$ a *limit ordinal*.
:::

The name comes from the fact that if $\alpha$ is a successor ordinal and $\beta$ is the maximal element of $\alpha$, then $\alpha=S(\beta)=\beta+1$.  

Despite the existence of limit ordinals, something resembling induction can be used for ordinals as well. 

::: Lemma 7 (Transfinite induction)
Let $A$ be a well-ordered set, and let $\mathcal{S}$ be a collection of segments satisfying the following conditions.

1. $\mathcal{S}$ is closed under arbitrary unions (including the union of the empty family, that is, $\emptyset\in\mathcal{S}$).
2. If $S_a\in\mathcal{S}$, then $S_a\cup\{a\}\in\mathcal{S}$.

Then every segment of $A$ belongs to $\mathcal{S}$.
:::

::: Proof
Suppose for contradiction that the conclusion fails. Since $\mathcal{S}\subseteq A^\ast$, $A^\ast\setminus\mathcal{S}$ has a least element $S$. If $S$ has no greatest element, then $S=\bigcup_{x\in S}S_x$, and by minimality each $S_x$ is an element of $\mathcal{S}$, so $S\in\mathcal{S}$ by 1. If $S$ has a greatest element $a$, then $S=S_a\cup\{a\}$, and again $S_a\in\mathcal{S}$ by minimality. Then $S=S_a\cup\{a\}\in\mathcal{S}$ by 2. This is a contradiction, so $A^\ast\setminus\mathcal{S}$ has no least element, and therefore $\mathcal{S}=A^\ast$.
:::

Here $A$ is some large ordinal, whether a limit ordinal or a successor ordinal, so this lemma removes the difficulty that limit ordinals posed for generalizing induction. What makes this possible is condition 1. For example, $\omega$ can be formed as the infinite union of $1,2,\ldots$.

In a similar way, we can formulate a transfinite recursion theorem for ordinals and use it to define operations on them. However, since in most cases we are interested in the order relation on a collection of ordinals, we will not cover this.

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. <i>Introduction to Set Theory</i>. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
