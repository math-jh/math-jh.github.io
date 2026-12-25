---
title: "Directed Sets"
description: "We define directed sets and study their properties. We define right directed and left directed preordered sets, show that a maximal element of a directed set is a greatest element, and prove that a family of directed sets is also a directed set."
excerpt: "Directed sets, lattices, and totally ordered sets"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/directed_set
sidebar: 
    nav: "set_theory-en"

date: 2022-11-27
weight: 17
translated_at: 2026-06-02T21:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-04T23:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
For a preordered set $A$, a subset $X\subseteq A$ is *cofinal* (resp. *coinitial*) in $A$ if for any $x\in A$ there exists $y\in X$ such that $x\leq y$ (resp. $y\leq x$). For example, in the following diagram

{% diagram Math/Set_Theory/Directed_Set-1.svg width="20.86em" alt="cofinal_sequence" %}

the sets $\left\{a_{2n}\right\}_{n\in\mathbb{N}}$, $\left\{a_{1000+n}\right\}_{n\in\mathbb{N}}$, and so on are all cofinal.

## Directed Set

In Hasse diagrams it is conventional to place larger elements toward the top, but larger elements are sometimes placed toward the right, as in the diagram above.

::: Definition 1
 A preordered set $A$ is *right directed* if every two-element subset of $A$ is bounded above. Similarly, a preordered set $A$ is *left directed* if every two-element subset of $A$ is bounded below.
:::

For example, for any set $A$, the ordered set $(\mathcal{P}(A),\subseteq)$ is right directed, since for any $X, Y\in\mathcal{P}(A)$, the union $X\cup Y$ is an element of $\mathcal{P}(A)$ and an upper bound of $X$ and $Y$. The following diagram illustrates this.

{% diagram Math/Set_Theory/Directed_Set-2.svg width="22.12em" alt="directed_system" %}

::: Proposition 2
 If an ordered set $A$ is right directed, then a maximal element of $A$ is also a greatest element.
:::

::: Proof
Let $a$ be a maximal element. Since $A$ is right directed, the set $\{x,a\}$ has an upper bound $y$ for any $x\in A$. By the maximality of $a$, we must have $a=y$, so $x\leq a$.
:::

::: Proposition 3
If $(A_i)$ is a family of right directed sets, then $\prod A_i$ is also right directed.
:::
::: Proof
Let $(x_i),(y_i)\in\prod A_i$. For each $i$, we have $x_i,y_i\in A_i$ and $A_i$ is right directed, so there exists $z_i\in A_i$ such that $x_i,y_i\leq z_i$. Then $(x_i),(y_i)\leq(z_i)$, so $\prod A_i$ is also right directed.
:::

A subset of a right directed set is, of course, not right directed in general. However, one can easily verify that a cofinal subset is right directed.

::: Definition 4
An ordered set $A$ is a *lattice* if every two-element subset of $A$ has a supremum and an infimum. In this case, the two elements $\sup\{x,y\}$ and $\inf\{x,y\}$ are called the *join* and *meet* of $x,y$, respectively, and are written $x\vee y$ and $x\wedge y$.
:::

Any *nonempty finite* subset of a lattice $A$ has a supremum and an infimum. If *every* subset of $A$ has a supremum and an infimum, then $A$ is called a *complete lattice*.

## Totally Ordered Set

::: Definition 5
Two elements $x$ and $y$ of a preordered set $A$ are *comparable* if $x\leq y$ or $y\leq x$ holds. If any two elements of an ordered set $A$ are comparable, it is called a *totally ordered set*.
:::

If $A$ is a totally ordered set, then trichotomy holds: for any $x, y\in A$, exactly one of

$$x=y,\qquad x < y,\qquad x > y$$

holds. In this case, the negation of $x\leq y$ is $x > y$. This does not hold in general if the set is not totally ordered. ([§Definition of Order Relations, ⁋Remark 11](/en/math/set_theory/order_relations#rmk11){: data-lid="mlqdv" })

::: Proposition 6
Every strictly monotone function $f$ from a totally ordered set $A$ to an ordered set $B$ is injective. If $f$ is strictly increasing, then $f$ is an isomorphism from $A$ onto $f(A)$.
:::
::: Proof
Let $f$ be a strictly monotone function. For any $x\neq y$, we have $x > y$ or $x < y$, so $f(x) > f(y)$ or $f(x) < f(y)$. Thus $f(x)\neq f(y)$, and $f$ is injective. In particular, if $f$ is strictly increasing, we must show that $f(x)\leq f(y)\implies x\leq y$, and the contrapositive of this is obvious.
:::

This proposition, too, fails for general ordered sets, as we have seen. ([§Monotone Functions, ⁋Remark](/en/math/set_theory/monotone_functions#rmk-strict){: data-lid="5iy57" })

::: Proposition 7
Let $A$ be a totally ordered set and let $X$ be a subset of $A$. Then $b\in A$ is the supremum of $X$ if and only if $b$ is an upper bound of $X$ and, for every $c\in A$ with $c < b$, there exists $x\in X$ such that $c < x\leq b$.
:::

::: Proof
Obvious.
:::

Let $A$ be an ordered set, and suppose $a\leq b$. The subset $X\subseteq A$ consisting of all $x$ with $a\leq x\leq b$ is called a *closed interval* and is denoted by $[a,b]$. The interval $(a,b)$, called an *open interval*, is the set of all $x$ with $a < x < b$.  
In addition, the subset consisting of all $x$ with $x\leq a$ is called an *unbounded* closed interval and is denoted by $(-\infty, a]$. The intervals $[a,\infty)$, $(-\infty, a)$, and $(a, \infty)$ are defined similarly.


::: Proposition 8
In a lattice, the intersection of two intervals is also an interval.
:::

---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
