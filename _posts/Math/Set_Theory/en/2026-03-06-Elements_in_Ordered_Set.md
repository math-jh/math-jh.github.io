---
title: "Elements of Ordered Sets"
description: "We introduce Hasse diagrams for ordered sets and define maximal and minimal elements and greatest and least elements. We prove that a least element is the unique minimal element, and also treat suprema and infima."
excerpt: "Greatest, least, maximal, and minimal elements of ordered sets"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/elements_in_ordered_set
sidebar: 
    nav: "set_theory-en"

date: 2021-08-22
weight: 16
translated_at: 2026-06-02T13:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-02T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Let the following diagram

{% diagram Math/Set_Theory/Elements_in_Ordered_Set-1.svg width="0.69em" alt="diagram_representing_single_ordering" %}

represent $b\leq a$. For example, the following diagram

{% diagram Math/Set_Theory/Elements_in_Ordered_Set-2.svg width="6.15em" alt="diagram_representing_two_orderings" %}

represents the situation where $b\leq a$ and $c\leq a$, but $b$ and $c$ are not related to each other in any particular way. Such a diagram is called a *Hasse diagram*.

## Maximal and Minimal Elements

::: Definition 1
An element $a$ of an ordered set $A$ is called a *minimal element* (resp. *maximal element*) of $A$ if for all $x\in A$, $x\leq a$ (resp. $x\geq a$) implies $x=a$.
:::

A minimal element need not be unique. For instance, in
    
{% diagram Math/Set_Theory/Elements_in_Ordered_Set-2.svg width="6.15em" alt="diagram_representing_two_orderings" %}

both $b$ and $c$ are minimal elements of the set $\{a,b,c\}$. Mathematicians usually hope that elements with such a property are unique, so this situation is not a particularly welcome one.

## Greatest and Least Elements

::: Definition 2
An element $a$ of an ordered set $A$ is called a *least element* (resp. *greatest element*) of $A$ if $a\leq x$ (resp. $x\leq a$) for all $x\in A$.
:::

In the preceding example, neither $b$ nor $c$ can be a least element, since neither $b\leq c$ nor $c\leq b$ holds. By definition, a least element is unique. Moreover, the following holds.

::: Proposition 3
If $A$ has a least element $a$, then $a$ is the unique minimal element of $A$.
:::

::: Proof
We have $a\leq x$ for every element $x$ of $A$. Thus, if $x\leq a$ holds for some $x\in A$, then $x=a$ by the antisymmetry of $\leq$. Hence $a$ is a minimal element of $A$.

Suppose that $a'$ is another minimal element of $A$ and $a'\neq a$. Then the contrapositive of [Definition 1](#def1){: data-lid="2qjgc" } gives $a\not\leq a'$, which contradicts the fact that $a$ is a least element. Hence $a'=a$.
:::

Sometimes we need to consider a new element that is larger than every element of an ordered set, or one that is smaller than every element. Such hypothetical elements are usually written $\pm\infty$.

::: Proposition 4
Let $A$ be an ordered set and let $A'=A\sqcup\{+\infty\}$. Then there exists an order relation on $A'$ that extends the order relation on $A$ and has $+\infty$ as its greatest element.
:::

::: Proof
It suffices to add the elements of $\bigcup_{x\in A'}\left\{(x, +\infty)\right\}$ to the original order relation.
:::

## Suprema and Infima

::: Definition 5
Let $A$ be a preordered set and let $X$ be a subset of $A$. If $a\in A$ satisfies $a\leq x$ (resp. $a\geq x$) for all $x\in X$, then $a$ is called a *lower bound* (resp. *upper bound*) of $X$ in $A$.

A set having a lower bound (resp. upper bound) is called *bounded below* (resp. *bounded above*), and a set that is both bounded below and bounded above is simply called *bounded*.
:::

Consider the following ordered set $A=\{a,b,c,d,e\}$.

{% diagram Math/Set_Theory/Elements_in_Ordered_Set-3.svg width="6.88em" alt="upper_and_lower_bounds" %}

Then $a$ is an upper bound of the set $X=\left\{c,d,e\right\}$, but $b$ is not. For the set $X'=\left\{d,e\right\}$, on the other hand, both $a$ and $b$ are upper bounds. As the above example shows, a lower bound of the set $X$ need not belong to $X$, but if it does, then it is the least element of $X$.

::: Definition 6
Let $A$ be an ordered set and let $X\subseteq A$. An element $a$ of $A$ is called the *greatest lower bound* (or *infimum*) of $X$ if it is the greatest element among the lower bounds of $X$. The *least upper bound* (or *supremum*) is defined similarly.
:::

If the supremum of $X\subseteq A$ exists, it is denoted by $\sup_AX$; similarly, the infimum is denoted by $\inf_AX$. From the definition, one easily checks that if $X\subseteq A$ has a greatest element $a$, then $a=\sup_AX$.

::: Proposition 7
Let $A$ be an ordered set and suppose $X\subseteq A$ has both a supremum and an infimum.

1. If $X\neq\emptyset$, then $\inf_A X\leq\sup_A X$.
2. If $X=\emptyset$, then $\sup_AX$ and $\inf_AX$ are the least and greatest elements of $A$, respectively.
:::

::: Proof
1. If $X\neq\emptyset$, then $X$ has at least one element; call it $a$. By definition $\inf X\leq a$ and $a\leq\sup X$, so $\inf_AX \leq\sup_AX$ by transitivity. 
2. If $X=\emptyset$, then every element $a$ of $A$ satisfies $a\leq x$ and $x\leq a$ for all $x\in X$. Therefore, every element of $A$ is both a lower bound and an upper bound of $X$, so $\sup_AX$ and $\inf_AX$ are the least and greatest elements of $A$.
:::

## Suprema, Infima, and Set Operations

We now examine how suprema and infima interact with the set operations we have seen so far.

::: Proposition 8
Let $X,X'$ be two subsets of an ordered set $A$. If $\sup_AX,\sup_AX'$ are both defined and $X'\subseteq X$, then $\sup X'\leq\sup X$.
:::

::: Proof
Choose an arbitrary $x\in X'$. Since $X'\subseteq X$, we have $x\in X$. Moreover, $x\leq \sup X$ for every $x\in X$, so $\sup X$ is an upper bound of $X'$. By definition, then, $\sup X'\leq \sup X$. 
:::

::: Proposition 9
Let $A$ be an ordered set, and let $(x_i)_{i\in I}$, $(y_i)_{i\in I}$ be families in $A$ such that $x_i\leq y_i$ for all $i\in I$. If both have a supremum in $A$, then $\sup_{i\in I} x_i\leq \sup_{i\in I} y_i$.
:::

::: Proof
For any $i\in I$, we have $x_i\leq y_i$ and $y_i\leq \sup y_i$. Hence $x_i\leq \sup y_i$ for all $i$, and the minimality of $\sup x_i$ gives $\sup x_i\leq\sup y_i$.
:::

::: Proposition 10
Let $A$ be an ordered set, $I$ an index set, and $(J_k)_{k\in K}$ a covering of $I$, and suppose that each $(x_i)_{i\in J_k}$ has a supremum in $A$. Then $\sup_{i\in I} x_i$ exists if and only if $\sup_{k\in K}(\sup_{j\in J_k}x_j)$ exists, and the two values are equal.
:::

::: Proof
Write $b_k=\sup_{i\in J_k} x_i$. First suppose that $(x_i)_{i\in I}$ has a supremum $a$. Then $a\geq b_k$ for all $k$. Moreover, suppose that $c\geq b_k$ for all $k$. Given any $x_i$, an index $k'$ with $i\in J_{k'}$ satisfies $b_{k'}\geq x_i$, so $c\geq x_i$ for every $i$. By the minimality of $a$ we must have $c\geq a$. Therefore $a$ is the supremum, and $\sup_{i\in I}x_i=\sup_{k\in K}(\sup_{j\in J_k} x_j)$.  

Conversely, if $(b_k)_{k\in K}$ has a supremum $a'$, the proof can be completed in the same way.
:::

::: Proposition 11
Let $A=\prod A_i$ be the product of ordered sets $(A_i)_{i\in I}$, let $X$ be a subset of $A$, and let $X_i=\pr_i X$. Then $\sup_AX$ exists if and only if each $\sup_{A_i}X_i$ exists, and $\sup_AX=(\sup_{A_i}X_i)$.
:::
::: Proof
First suppose that $\sup_{A_i} X_i$ exists for each $i$. For any $x=(x_i)_{i\in I}\in X$, we have $x_i\in X_i$ and hence $x_i\leq\sup_{A_i}X_i$, so $(\sup_{A_i} X_i)_{i\in I}$ is an upper bound of $X$. If $(c_i)$ is another upper bound of $X$, then each $c_i$ is an upper bound of $X_i$, so $c_i\geq\sup X_i$ by the minimality of $\sup_{A_i}X_i$. Therefore $(c_i)\geq(\sup X_i)_{i\in I}$.  

Conversely, suppose that $\sup X=(a_i)$ exists. For every $i$, $a_i$ is an upper bound of $X_i$. Indeed, if $x_i\in X_i$, there is an element $x\in X$ whose $i$-th component is $x_i$, and this $x$ satisfies $x\leq (a_i)$. Now let $a_i'$ be any other upper bound, and define a new element $(c_i)$ by replacing the $i$-th component of $(a_i)$ with $a_i'$. Then $c\geq a$, and hence $a_i'\geq a_i$. 
:::

::: remark Remark {#rmk}
For an ordered set $A$ and $X'\subseteq X\subseteq A$, it may happen that only one of $\sup_AX'$ and $\sup_XX'$ exists, or that both exist but have different values. For example, consider $X'=\{x\in\mathbb{Q}\mid x < \sqrt{2}\}$ as a subset of various sets. 

1. As a subset of $X_1=\mathbb{Q}$, this set has no supremum, but it has one in $A=\mathbb{R}$. That is, even if $\sup_AX'$ exists, $\sup_{X_1}X'$ may not exist.
2. Next, consider the set $X_2=X'\cup \left\{2\right\}$. Then $X'\subseteq X_2\subseteq X_1$ and $\sup_{X_2}X'=2$, but $\sup_{X_1}X'$ does not exist.
3. Finally, for $X'\subseteq X_2\subseteq A$, both $\sup_{X_2}X'$ and $\sup_AX'$ exist, but the two values differ.   
:::

Nevertheless, we can prove the following.

::: Proposition 12
Let $A$ be an ordered set, and let $X'\subseteq X\subseteq A$. If both $\sup_AX'$ and $\sup_XX'$ exist, then $\sup_AX'\leq\sup_XX'$. If $\sup_AX'$ exists and belongs to $X$, then $\sup_XX'$ also exists and equals $\sup_AX'$.
:::
::: Proof
The set of upper bounds of $X'$ in $X$ is contained in the set of its upper bounds in $A$, so the supremum in $X$ is larger. If $\sup_AX'$ exists and belongs to $X$, then it is an upper bound of $X'$ in $X$. Since it is minimal among the upper bounds in $A$, it is also minimal among those in $X$, so it is the supremum of $X'$ in $X$.
:::




---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
