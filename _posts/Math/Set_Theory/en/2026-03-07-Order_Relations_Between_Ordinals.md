---
title: "Order Relations Between Ordinals"
description: "Using the properties of ordinals, we show that any well-ordered set can be viewed as an initial segment of some ordinal, introducing the axiom schema of replacement for this purpose. We then give a rigorous definition of cardinals."
excerpt: "Order relations between ordinals and the rigorous definition of cardinals"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/order_relations_between_ordinals
sidebar: 
    nav: "set_theory-en"

date: 2022-11-29
weight: 22
translated_at: 2026-06-02T22:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-05T15:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Order Relations Between Ordinals

By definition, every ordinal is a well-ordered set. In a sense, the converse holds as well.

::: Proposition 1
Let $A,B$ be two well-ordered sets. Then at least one of the following holds.
1. There exists an order isomorphism from $A$ to a segment of $B$, or
2. There exists an order isomorphism from $B$ to a segment of $A$.
:::
::: Proof
Let $\mathcal{F}$ be the set of isomorphisms from a segment of $A$ to a segment of $B$. First, we show that $\mathcal{F}$ is inductive.

Let $\mathcal{G}$ be a totally ordered subset of $\mathcal{F}$, and let $S$ be the union of the domains of all $u\in\mathcal{G}$. Being a union of segments of $A$, the set $S$ is again a segment of $A$. Next, let $\fun(A,B)$ be the collection of functions from subsets of $A$ to $B$. This collection is clearly inductive with respect to extension of functions. Since $\bigcup\mathcal{G}$ consists of functions from subsets of $A$ to subsets of $B$, let $v$ be the least upper bound of $\mathcal{G}$ in $\fun(A,B)$. Then $v(S)$ is the union of the images of all $u\in\mathcal{G}$, and hence a segment of $B$. Moreover, for any $x<y$, choosing $u\in \mathcal{G}$ whose domain contains both $x$ and $y$, we see from

$$v(x)=u(x) < u(y)=v(y)$$
  
that $v$ is an isomorphism from $S$ to $v(S)$. Therefore $\mathcal{F}$ is inductive.

By [§Axiom of Choice, ⁋Theorem 4](/en/math/set_theory/axiom_of_choice#thm4){: data-lid="ahhe6" }, $\mathcal{F}$ now has a maximal element. Call it $u_0$, and let $S_0$ be its domain. We must show that either $S_0=A$ or $u_0(S_0)=B$.

If neither holds, then by [§Ordinals and Well-Ordered Sets, ⁋Proposition 5](/en/math/set_theory/ordinals#prop5){: data-lid="hz792" } there exist $a\in A$ and $b\in B$ such that $S_0=(-\infty, a)$ and $u_0(S_0)=(-\infty, b)$. Adding $(a,b)$ to $u_0$ then gives a new function that strictly extends $u_0$, which contradicts the maximality of $u_0$. Hence either $S_0=A$ or $u_0(S_0)=B$.
:::

As mentioned above, every ordinal is a well-ordered set, so this proposition opens the way to viewing any well-ordered set, up to order isomorphism, as an initial segment of some ordinal. For this, however, we must introduce the following new axiom.

::: misc The Axiom schema of Replacement. {#axiom-replacement}
Let $P(x,y)$ be a property such that

> for any $x$, there exists a unique $y$ for which $P(x,y)$ holds.

Then for any set $A$, there exists another set $B$ such that

> for each $x\in A$, there exists a suitable $y\in B$ for which $P(x,y)$ holds.
:::

Given $P$ satisfying the above condition, we can also think of it as a function $F$ that takes $x$ as input and returns $y$. However, our definition of a function requires the target to be specified, whereas the correspondence given by the condition $P$ carries no information at all about the target. This is why an axiom schema is needed rather than a single axiom. In any case, the replacement schema allows us to define the target $B$ properly, and by applying the comprehension schema to $B$ with the condition

> $(x,y)\in F$ for some $x$

we can define the *image* of $A$ under $F$ in the same way as before.

::: Theorem 2
Every well-ordered set is order isomorphic to a unique ordinal.
:::
::: Proof
Let $A$ be a well-ordered set, and let $X$ be the set of all $x\in A$ such that

> $S_x$ is order isomorphic to some ordinal.

Since no ordinal is order isomorphic to any ordinal other than itself, we can assign to each $x\in A$ belonging to $X$ a unique ordinal $\alpha_x$. Our goal is to show that the set $B$ of all these ordinals is an ordinal order isomorphic to $A$, but we must first show that this set exists.

To this end, define the property $P(x,y)$ as follows.

> (i) $x\in X$ and $y$ is an ordinal order isomorphic to $S_x$, or
> (ii) $x\not\in X$ and $y=\emptyset$.

As noted above, this property specifies either a unique ordinal $y$ or the (likewise unique) empty set $\emptyset$, so we can apply the axiom schema of replacement. It follows that the set $F(A)$ exists for the function $F$ defined by $P$. Call this set $B$.

1. Since $B$ is a set of ordinals, it is well-ordered by $\in$.
2. Let $\alpha_x\in B$ be arbitrary and let $\gamma\in\alpha_x$. We can consider the inverse image $\varphi^{-1}(\gamma)\in S_x$ under the order isomorphism $\varphi$ between $\alpha_x$ and $S_x$. Call it $c$. The restriction of $\varphi$ to $S_c$ is an order isomorphism between $S_c$ and $\gamma$, so $\gamma\in B$ by the definition of $B$.

Hence $B$ is an ordinal number. Moreover, the same argument as in 2 shows that for any $x\in X$, if $y<x$ then $y\in X$. That is, $X$ is a segment of $A$, and thus either $X=S_x$ or $X=A$. ([§Ordinals and Well-Ordered Sets, ⁋Proposition 5](/en/math/set_theory/ordinals#prop5){: data-lid="vu5x3" })

We now show that $X=A$ by contradiction. Define $f:X\rightarrow B$ by $f(x)=\alpha_x$; one can verify that $f$ is an order isomorphism between $B$ and $X$. If $X=S_x$, then $S_x$ is isomorphic to $B$, which is an ordinal, so by definition $x\in X$. This is a contradiction, so $X=A$.
:::

## Definition of Cardinal Numbers

We now introduce the rigorous definition of cardinality. Our main treatment of cardinals, however, will come in the next post, which uses a non-rigorous definition; the focus here is solely on *defining the size of a set rigorously*. For example, operations on cardinals will be defined using the non-rigorous definition of the next post. For a rigorous definition of these operations, see Chapters 7 and 9 of **[HJJ]**.

The definition of cardinality in the next post defines the size of a set by means of bijections between sets. For example, there is a bijection between any two sets with two elements, so we regard them as having the same size. In a sense, this definition does not fit well with ordinals. For example, $\omega$ and $\omega+1$ are clearly different sets as ordinals, yet there is a bijection between them (ignoring order). To reconcile the two, we make the following definition.

::: Definition 3
For any set $A$, the smallest ordinal number that admits no bijection with any subset of $A$ is called the *Hartogs number* of $A$ and is denoted by $h(A)$.
:::

An infinite successor ordinal admits a bijection with the *preceding* ordinal, so it cannot be the Hartogs number of any set. Restricting to limit ordinals does not settle the matter either, since $\omega$ and $\omega\cdot 2$ should have the same size. We therefore define the following new concept.

::: Definition 4
An ordinal $\alpha$ is called an *initial ordinal* if there is no bijection between $\beta$ and $\alpha$ for any $\beta$ with $\beta<\alpha$.
:::

The size of any set can then be expressed as the size of an initial ordinal. Given a set $X$, we use [§Axiom of Choice, ⁋Theorem 1](/en/math/set_theory/axiom_of_choice#thm1){: data-lid="5t6u4" } to equip it with a well-ordering and obtain an ordinal $\alpha$, and then take the smallest among all ordinals of the same size (by well-ordering).

We can now define cardinal numbers using ordinal numbers. Collect all infinite initial ordinals and number them in order as the $0, 1, \ldots$-th. That is, $\omega_0$ is the 0th initial ordinal, which is $\omega$, and after it come $\omega_1,\omega_2,\ldots$, whose sizes as sets strictly increase. As cardinals, these are usually written $\aleph_\alpha$, rather than with $\omega$, the letter used to define ordinals.

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978. 

---
