---
title: "Algebraic Structures"
description: "We define a magma, the algebraic structure obtained by equipping a set with a binary operation, and study associativity and commutativity. We then turn to homomorphisms, substructures, and quotient structures."
excerpt: "Binary operations defined on a set"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/algebraic_structures
sidebar: 
    nav: "algebraic_structures-en"

date: 2021-09-02
weight: 1
translated_at: 2026-08-16T09:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-04T09:45:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the [Algebraic Structures](/en/algebraic_structures) category, we define groups and rings and explore their basic properties. Both are obtained by equipping a set with binary operations: one for a group, two for a ring. Adding an action of a ring to these gives modules and algebras. Other topics, such as Galois theory and tensor algebras, are treated in separate categories.

## Binary Operations

In this post, we examine the *magma*, an algebraic structure with a single binary operation. A magma carries so little information that we will have no use for it later, but whenever we define a new algebraic structure, we will come back to the notions defined in this post, such as substructures and quotient structures.

::: Definition 1
For a nonempty set $A$, a function $\star$ from $A\times A$ to $A$ is called a *binary operation*. A set equipped with a binary operation is called a *magma*.
:::

We write $x\star y$ for the value $\star(x,y)$ of a binary operation $\star$. Since a magma consists not only of the set $A$ but also of the operation defined on it, we specify both and write $(A,\star)$, except when the operation is clear from context.

::: Example 2
For any set $X$, both $(\mathcal{P}(X),\cup)$ and $(\mathcal{P}(X),\cap)$ are magmas.

The operation $x-y$ on $\mathbb{Z}$ is also a binary operation, so $(\mathbb{Z}, -)$ is a magma as well.
:::

In the two magmas $(\mathcal{P}(X),\cup)$ and $(\mathcal{P}(X),\cap)$, the equations

$$A\cup(B\cup C)=(A\cup B)\cup C,\qquad A\cap(B\cap C)=(A\cap B)\cap C$$

hold for all $A,B,C\in\mathcal{P}(X)$. By contrast,

$$4-(1-2)=5\neq 1=(4-1)-2$$

so this property does not hold in $(\mathbb{N},-)$.

::: Definition 3
Let $(A,\star)$ be a magma. If the equation

$$x\star(y\star z)=(x\star y)\star z$$

holds for all $x$, $y$, $z\in A$, then $\star$ is said to be *associative*, and the magma $A$ is called an *associative magma*.
:::

If $\star$ is associative, then the two ways of computing the expression $x\star y\star z$ agree:

$$(x\star y)\star z=x\star(y\star z)$$

Hence $x\star y\star z$ has an unambiguous meaning. In terms of diagrams, associativity means that the diagram

{% diagram Math/Algebraic_Structures/Algebraic_Structures-1.svg width="12.00em" alt="associativity" %}

commutes. The operations above differ in another respect as well.

::: Definition 4
Let $(A, \star)$ be a magma. If the equation

$$x\star y=y\star x$$

holds for all $x,y\in A$, then $\star$ is said to be *commutative*, and the magma $A$ is called a *commutative magma*.
:::

Commutativity means that the diagram

{% diagram Math/Algebraic_Structures/Algebraic_Structures-2.svg width="14.05em" alt="commutativity" %}

commutes. Here, $\sigma$ is the function defined by $(x,y)\mapsto (y,x)$.

In general, a commutative operation need not be associative, and conversely, an associative operation need not be commutative.

::: Example 5
Consider a family of magmas $(A_i, \star_i)_{i\in I}$. Then we have

$$\prod_{i\in I} (A_i\times A_i)\cong\left(\prod_{i\in I} A_i\right)\times\left(\prod_{i\in I}A_i\right)$$

([\[Set Theory\] §Properties of Products, ⁋Proposition 3](/en/math/set_theory/property_of_products#prop3){: data-lid="cjhzv" }), so the function

$$\prod_{i\in I}\star_i:\prod_{i\in I} (A_i\times A_i) \rightarrow \prod_{i\in I} A_i$$

can be regarded as a function from $\left(\prod_{i\in I} A_i\right)\times\left(\prod_{i\in I}A_i\right)$ to $\prod_{i\in I}A_i$. ([\[Set Theory\] §Properties of Products, ⁋Definition 4](/en/math/set_theory/property_of_products#def4){: data-lid="l7gaw" }) Therefore, $\prod A_i$ has a magma structure with respect to $\star=\prod\star_i$. The magma $(\prod A_i, \star)$ obtained in this way is called the *product magma*.

Taking the product of each of the two diagrams above over all $i\in I$, we see that if the $\star_i$ are all commutative, or all associative, then so is $\star$.
:::

## Homomorphisms and Substructures

Let $A$ and $A'$ be magmas. Viewing them as sets, we have functions $f:A\rightarrow A'$ between them, but since magmas are not merely sets but algebraic structures equipped with a binary operation, it is natural to require these functions to preserve the operation as well.

::: Definition 6
Let $(A,\star)$ and $(A',\star')$ be magmas. If a function $f:A\rightarrow A'$ satisfies

$$f(x\star y)=f(x)\star'f(y)$$

for all $x$, $y\in A$, then $f$ is called a *homomorphism*, or a *magma homomorphism* when emphasis is needed. If there exists another homomorphism $g:A'\rightarrow A$ such that

$$g\circ f=\id_A,\qquad f\circ g=\id_{A'}$$

then $f$ and $g$ are called *inverses* of each other, and $f$ and $g$ are called *isomorphisms*. In this case, $A$ and $A'$ are said to be *isomorphic*, and we write $A\cong A'$.
:::

It is not difficult to see that a bijective magma homomorphism is a magma isomorphism. Moreover, the following holds.

::: Proposition 7
For magma homomorphisms $f:A_1\rightarrow A_2$, $g:A_2\rightarrow A_3$, the composition $g\circ f$ is a magma homomorphism.
:::
::: Proof
For any $x,y\in A_1$, we have

$$(g\circ f)(x\star_1 y)=g(f(x\star_1y))=g(f(x)\star_2f(y))=g(f(x))\star_3g(f(y))=(g\circ f)(x)\star_3(g\circ f)(y)$$
:::

Therefore, there exists a cartesian monoidal category $\Magma$ whose objects are magmas and whose morphisms are magma homomorphisms. ([\[Category Theory\] §Monoidal Categories, ⁋Definition 3](/en/math/category_theory/monoidal_categories#def3){: data-lid="f5u1i" })

In algebra, the image of $f$ is usually written $\im f$ rather than $f(A)$. Let $w,z\in\im f$ be arbitrary. Then there exist $x,y\in A$ such that $w=f(x)$ and $z=f(y)$. Now

$$w\star'z=f(x)\star'f(y)=f(x\star y)$$

and since $x\star y\in A$, we have $w\star'z\in\im f$.

Subsets of a magma that are closed under the operation in this way are given the following name.

::: Definition 8
Let $(A,\star)$ be a magma. If a subset $S$ of $A$ is closed under $\star$, then $S$ is called a *submagma* of $A$.
:::

For a magma $(A,\star)$ and a family of submagmas $(S_i)_{i\in I}$, the intersection $S=\bigcap S_i$ is clearly also a submagma. Indeed, if $a,b\in S$, then for every $i$ we have $a,b\in S_i$ and hence $a\star b\in S_i$, and therefore $a\star b\in S$.

## Quotient Structures

Since equivalence relations exist on sets, we can define equivalence relations on magmas as well. However, as with functions, not every equivalence relation is of interest to us.

Let $R$ be an equivalence relation on a magma $A$, and suppose that $x\equiv x'\pmod{R}$ and $y\equiv y'\pmod{R}$. Since $R$ identifies $x$ with $x'$ and $y$ with $y'$, it is reasonable to expect

$$x\star y\equiv x'\star y'\pmod{R}$$

to hold. But if no condition is imposed on $R$, there is no reason for this to be true. We therefore introduce the following additional condition.

::: Definition 9
Let $R$ be an equivalence relation on a magma $(A,\star)$. If

$$x\equiv x'\implies a\star x\equiv a\star x'$$

holds for all $a\in A$, then $R$ is said to be *left compatible* with $\star$. Similarly, if

$$x\equiv x'\implies x\star a\equiv x'\star a$$

holds for all $a$, then $R$ is said to be *right compatible* with $\star$. An equivalence relation that is both left compatible and right compatible is simply called *compatible*.
:::

Here, of course, $\equiv$ always refers to the relation $R$.

We have already seen in set theory that if $R$ is an equivalence relation, the *quotient set* $A/R$ is well-defined as a set. ([\[Set Theory\] §Equivalence Relations, ⁋Definition 4](/en/math/set_theory/equivalence_relations#def4){: data-lid="wr8kj" }) The most natural attempt to define an operation $\tiny\char"2606$ on the set $A/R$ is

$$[x]\mathbin{\tiny\char"2606}[y]=[x\star y]$$

However, for this to make sense, the value of $[x]\mathbin{\tiny\char"2606}[y]$ must not change when we choose $x'$ instead of $x$ as the representative of the equivalence class $[x]$. That is, the equation

$$[x\star y]=[x]\mathbin{\tiny\char"2606}[y]=[x'\star y]$$

must hold. This equation can be rewritten as

$$x'\star y\equiv x\star y\pmod{R}$$

which, by the definition above, means precisely that $R$ must be *right* compatible with the operation. By the same reasoning, the value of the operation $\mathbin{\tiny\char"2606}$ must not depend on the choice of representative of $[y]$ either, so $R$ must also be *left* compatible with the operation.

This leads to the following definition.

::: Definition 10
Let $R$ be an equivalence relation on a magma $(A,\star)$ that is compatible with $\star$. The magma $(A/R,\mathbin{\tiny\char"2606})$ obtained as above is called a *quotient magma*.
:::

It is easy to check that if $\star$ is associative or commutative, then so is $\mathbin{\tiny\char"2606}$. In the construction above, we used the different symbols $\star$ and $\mathbin{\tiny\char"2606}$ to tell the two operations apart, but since the context makes clear which is meant, the operation on the quotient magma is usually written $\star$ as well.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
