---
title: "Filters, Ideals, and Galois Connections"
description: "We define filters and ideals in ordered sets and lattices using lower and upper sets, and examine the properties of principal filters, principal ideals, and prime ideals. We then turn to Galois connections and Galois correspondences."
excerpt: "Filters and ideals defined by lower and upper sets, and Galois connections"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/filter_and_ideal
sidebar: 
    nav: "set_theory-en"

date: 2022-05-01
weight: 18
translated_at: 2026-06-02T18:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-03T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
This post brings together topics that are scattered throughout **[Bou]** and some that are not covered there.

## Filter and ideal

First, we define the following two concepts.

::: Definition 1
For an ordered set $A$, a subset $X\subseteq A$ is a *lower set* (resp. *upper set*) if $y\in X$ whenever $y\in A$ satisfies $y\leq x$ (resp. $x\leq y$) for some $x\in X$.

A nonempty right directed lower set is called an *ideal*, and a nonempty left directed upper set is called a *filter*.
:::

If $A$ is nonempty, right directed, and left directed, then $A$ itself is both a filter and an ideal. Filters and ideals other than $A$ are called proper.

::: Example 2
Let $A$ be an ordered set. For any $x\in A$, the *downward closure*[^1] of $x$

$$\downarrow x=\{y\in A\mid y\leq x\}$$

is an ideal of $A$. Such an ideal is called a *principal ideal*.

Similarly, of course, the *upward closure* of $x$

$$\uparrow x=\{y\in A\mid y\geq x\}$$

is a filter of $A$, and such a filter is called a *principal filter*.
:::

The figure below marks $\downarrow\{a,b\}$ and $\uparrow\{c\}$ on the Hasse diagram of $\mathcal{P}(\{a,b,c\})$ ordered by $\subseteq$.

{% diagram Math/Set_Theory/Filter_and_Ideal-1.svg width="22.90em" alt="A principal ideal and a principal filter of P({a,b,c})" %}

We are mostly interested in the case where $A$ is a lattice. In this case, ([§Directed Sets, ⁋Definition 4](/en/math/set_theory/directed_set#def4){: data-lid="hmj9a" })

- A nonempty lower set $I$ is an ideal if and only if $x\vee y\in I$ for all $x,y\in I$.
- A nonempty upper set $F$ is a filter if and only if $x\wedge y\in F$ for all $x,y\in F$.

::: Example 3
Let $A$ be a set. With the natural order relation $\subseteq$, the power set $\mathcal{P}(A)$ is a lattice, and in particular

$$X\vee Y=X\cup Y,\qquad X\wedge Y=X\cap Y$$

for any $X,Y\in\mathcal{P}(A)$. In $\mathcal{P}(A)$, the two operations $\vee$ and $\wedge$ also satisfy the distributive laws

$$X\vee(Y\wedge Z)=(X\vee Y)\wedge(X\vee Z),\qquad X\wedge(Y\vee Z)=(X\wedge Y)\vee(X\wedge Z)$$
:::

::: Definition 4
Let $A$ be a lattice, and let $I$ and $F$ be a proper ideal and a proper filter of $A$, respectively. We call $I$ a *prime ideal* if for any $x,y\in A$, $x\wedge y\in I$ implies $x\in I$ or $y\in I$. Similarly, we call $F$ a *prime filter* if for any $x,y\in A$, $x\vee y\in F$ implies $x\in F$ or $y\in F$. ([\[Algebraic Structures\] §Field of Fractions, ⁋Proposition 9](/en/math/algebraic_structures/field_of_fractions#prop9){: data-lid="545p8" })
:::

Equivalently, one may define $I$ to be a prime ideal by requiring that $A\setminus I$ be a filter.

::: Proposition 5
Let $A$ be a lattice in which the distributive laws between the two operations $\vee$ and $\wedge$ hold. Then every maximal ideal is a prime ideal, and every maximal filter is a prime filter.
:::
::: Proof
Let $I$ be a maximal ideal, and let $x\wedge y\in I$. Suppose for contradiction that $x,y\not\in I$, and let $J$ be the set of all $z$ such that $x\wedge z\in I$.

1. If $z_1,z_2\in J$, then $x\wedge (z_1\vee z_2)=(x\wedge z_1)\vee(x\wedge z_2)\in I$, so $z_1\vee z_2\in J$.
2. If $z\in J$ and $z'\leq z$, then $z'\in J$. Indeed, $(x\wedge z')\vee (x\wedge z)=x\wedge (z'\vee z)=x\wedge z$ gives $x\wedge z'\leq x\wedge z$, and since $x\wedge z\in I$, $x\wedge z'$ must also belong to $I$.
3. For any $z\in I$, we have $x\wedge z\leq z$ and $I$ is a lower set, so $x\wedge z\in I$, that is, $z\in J$. Therefore $I\subseteq J$. In particular, it is clear that $x\not\in J$ and $y\in J$.

Therefore $J$ is a proper ideal strictly containing $I$, which contradicts the maximality of $I$. One shows similarly that every maximal filter is prime.
:::


A maximal filter is also called an *ultrafilter*.


Let $f:A\rightarrow B$ be an increasing function between two ordered sets $A,B$. Let $Y$ be any lower set of $B$, and let $X=f^{-1}(Y)$. If $y\in A$ satisfies $y\leq x$ for some $x\in X$, then $f(y)\leq f(x)$, and since $Y$ is a lower set, $f(y)\in Y$, so $y\in X$. That is, the preimage $X$ of a lower set is also a lower set.

## Galois connection

As the name suggests, the Galois connections we now introduce originate in the Galois theory of field extensions. They can, however, be abstracted as a relation between two ordered sets, and this abstraction is useful in many areas.

::: Definition 6
Let $A,B$ be two ordered sets. 

1. Suppose two increasing functions $F:A\rightarrow B$ and $G:B\rightarrow A$ satisfy, for any $a\in A$ and $b\in B$, the condition

    $$F(a)\leq b\iff a\leq G(b)$$

    Then $F$ is called the *lower adjoint* of $G$, $G$ is called the *upper adjoint* of $F$, and the pair $(F,G)$ is called a *monotone Galois connection* between $A$ and $B$.
2. Suppose two decreasing functions $F:A\rightarrow B$ and $G:B\rightarrow A$ satisfy, for any $a\in A$ and $b\in B$, the condition

    $$b\leq F(a)\iff a\leq G(b)$$

    Then $F$ and $G$ are each called a *polarity* of the other, and the pair $(F,G)$ is called an *antitone Galois connection* between $A$ and $B$.
:::

In either case, the function $G\circ F:A\rightarrow A$ always satisfies $a\leq G(F(a))$. For a monotone Galois connection,

$$a\leq G(F(a))\iff F(a)\leq F(a)$$

and the latter is always true; the antitone case is the same. For $F\circ G$, however, the monotone and antitone cases differ. For a monotone Galois connection,

$$F(G(b))\leq b\iff G(b)\leq G(b)$$

and the latter is always true, so $F(G(b))\leq b$ holds. For an antitone Galois connection,

$$b\leq F(G(b))\iff G(b)\leq G(b)$$

so $b\leq F(G(b))$ always holds. 

In either case, $G\circ F$ and $F\circ G$ are compositions of two increasing functions or of two decreasing functions, so they are increasing.

For the rest of this post, we abbreviate $G\circ F$ and $F\circ G$ as $GF$ and $FG$, respectively.

::: Proposition 7
Let $A,B$ be two ordered sets, and let $F:A\rightarrow B$, $G:B\rightarrow A$ be a monotone Galois connection between them. Then $GFG(y)=G(y)$ for any $y\in B$. 

If instead they form an antitone Galois connection, then both $GFG(y)=G(y)$ and $FGF(x)=F(x)$ hold for any $x\in A$ and $y\in B$.
:::
::: Proof
Substituting $a=G(y)$ into $a\leq GF(a)$ yields $G(y)\leq GFG(y)$. We have also shown that $FG(b)\leq b$ for any $b\in B$, and since $G$ is increasing, $GFG(y)\leq G(y)$. Therefore $GFG(y)=G(y)$.

If the pair $(F,G)$ is an antitone Galois connection, then $G(y)\leq GFG(y)$ is shown in the same way as above. Moreover, $b\leq FG(b)$ for any $b\in B$ and $G$ is decreasing, so again $G(y)\geq GFG(y)$, and hence $GFG(y)=G(y)$. Interchanging the roles of $F$ and $G$ easily gives $FGF(x)=F(x)$.
:::

The following definition is as important in lattice theory as it is in topology.

::: Definition 8
For an ordered set $A$, a function $f:A\rightarrow A$ is a *closure operator* if all three of the following conditions are satisfied:

1. For all $x\in A$, $x\leq f(x)$.
2. For all $x\in A$, $f(x)=f(f(x))$.
3. If $x\leq y$, then $f(x)\leq f(y)$.

In this case, $x$ is *closed* if $f(x)=x$.
:::

Fix an antitone Galois connection. For any $x\in A$, substituting $y=F(x)$ into the identity $GFG(y)=G(y)$ of [Proposition 7](#prop7){: data-lid="fyrn5" } gives

$$GFGF(x)=GF(x)$$

Thus the function $GF$ satisfies all the conditions above and is therefore a closure operator. Similarly, for an antitone Galois connection, $FG$ is also a closure operator.

By definition, $x$ and $y$ are closed with respect to $GF$ and $FG$, respectively, if $GF(x)=x$ and $FG(y)=y$. By [Proposition 7](#prop7){: data-lid="3b7ns" }, all elements in the images of $F$ and $G$ are closed. Conversely, if an element $x$ is closed with respect to $GF$, then $GF(x)=x$ shows that $x$ belongs to the image of $G$, and the statement for $FG$ is proved similarly.

In this way, a Galois connection between ordered sets $A,B$ gives rise to the collections $A'\subseteq A$, $B'\subseteq B$ of closed elements, and the restrictions of $F$ and $G$ to these collections are well defined. Moreover, $F\vert_{A'}$ and $G\vert_{B'}$ are bijections and in fact *anti-isomorphisms*. These are called *Galois correspondences*.


---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.  
**[Wikipedia]** [Galois connection](https://en.wikipedia.org/wiki/Galois_connection)

---

[^1]: An upper set is also called an *upward closed set*, and a lower set is also called a *downward closed set*.
