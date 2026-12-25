---
title: "Abelian Categories"
description: "We define additive and abelian categories and cover the basics of chain complexes and exact sequences. We then look at the Freyd-Mitchell embedding theorem."
excerpt: "Additive categories and the Freyd-Mitchell embedding theorem"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/abelian_categories
sidebar: 
    nav: "category_theory-en"

date: 2024-08-29
weight: 9
translated_at: 2026-08-19T17:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-03T16:29:53+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we define abelian categories, chain complexes, and exact sequences.

## Additive category

Before defining abelian categories, we must define additive categories.

::: Definition 1
A category $\mathcal{A}$ is called an *$\Ab$-category* if every $\Hom_\mathcal{A}(A,B)$ has the structure of an abelian group and $(\Hom_\mathcal{A}(A,B),+)$ satisfies the distributive law with respect to composition. That is, for any $g_1,g_2\in\Hom_\mathcal{A}(B,C)$ and any $f:A\rightarrow B$ or $h:C\rightarrow D$,

$$(g_1+g_2)\circ f=g_1\circ f+g_2\circ f,\qquad h\circ(g_1+g_2)=h\circ g_1+h\circ g_2$$

both hold. An $\Ab$-category that has a zero object $0$ and in which any two objects have a product is called an *additive category*.
:::

A functor $F:\mathcal{A}\rightarrow\mathcal{B}$ between two additive categories $\mathcal{A},\mathcal{B}$ is called an *additive functor* if it induces group homomorphisms from the abelian groups $\Hom_\mathcal{A}(A,B)$ to $\Hom_\mathcal{B}(F(A),F(B))$.

In an additive category, the *zero map* $0_{AB}:A\rightarrow B$ is defined for any $A,B\in\obj(\mathcal{A})$ as the composite $A\rightarrow 0\rightarrow B$. This zero map is of course the additive identity of the abelian group $\Hom_\mathcal{A}(A,B)$.

::: Proposition 2
For any additive category $\mathcal{A}$ and any two objects $A,B\in\obj(\mathcal{A})$, the zero map $0_{AB}$ defined above is the additive identity of $\Hom_\mathcal{A}(A,B)$.
:::
::: Proof
There is a unique morphism $0_{0B}$ from the zero object $0$ to $B$, so $0_{0B}+0_{0B}=0_{0B}$. The proposition now follows from

$$0_{AB}+0_{AB}=0_{0B}\circ0_{A0}+0_{0B}\circ0_{A0}=(0_{0B}+0_{0B})\circ 0_{A0}=0_{0B}\circ 0_{A0}=0_{AB}$$

Indeed, adding $-0_{AB}$ to both sides of this equation in the abelian group $\Hom_\mathcal{A}(A,B)$ shows that $0_{AB}$ is the additive identity.
:::

## Abelian category

The kernel of a morphism $f:A \rightarrow B$ in an additive category $\mathcal{A}$ is defined as its equalizer $\Eq(f,0)$ with $0:A \rightarrow B$, and similarly the cokernel of $f$ is defined as its coequalizer $\CoEq(f,0)$ with $0$.

We can now define abelian categories.

::: Definition 3
An additive category $\mathcal{A}$ is called an *abelian category* if it also satisfies the following conditions.

1. Every morphism has a kernel and a cokernel.
2. Every monomorphism $f$ is the kernel of $\coker f$.
3. Every epimorphism $f$ is the cokernel of $\ker f$.
:::

In particular, given an exact sequence, in the sense of [Definition 5](#def5){: data-lid="j2a7z" } below, of the form

$$0 \rightarrow A \rightarrow B \rightarrow C$$

we may identify $A$ with the kernel of $B \rightarrow C$, and given an exact sequence

$$A \rightarrow B \rightarrow C \rightarrow 0$$

we may identify $C$ with the cokernel of $A \rightarrow B$. In an abelian category, every morphism $f:A\rightarrow B$ has a kernel $i:\ker f\rightarrow A$ and a cokernel $p:B\rightarrow \coker f$.

In any abelian category $\mathcal{A}$, the *image* of $f$ is defined as the morphism

$$\ker(\coker f)\rightarrow B$$

Similarly, the *coimage* of $f$ is defined as the morphism

$$\coim(f)=\coker(\ker(f))$$

Since $f\circ i=0$, $f$ factors through the cokernel $A\rightarrow\coim f$ of $i$. Since $p\circ f=0$ and a cokernel is an epimorphism, the composite of the resulting morphism $\coim f\rightarrow B$ with $p$ is also $0$. Hence this morphism factors in turn through the kernel $\im f=\ker(\coker f)$ of $p$, and we obtain the following diagram.

{% diagram Math/Category_Theory/Abelian_Categories-1.svg width="24.24em" alt="The kernel, coimage, image and cokernel of f" %}

For a monomorphism $f:A\rightarrow B$ in a general abelian category, we call $\coker f$ a *quotient object* and denote it by $B\rightarrow B/A$, or more simply by $B/A$.

## Chain complex

::: Definition 4
Consider the following data in an additive category $\mathcal{A}$:

- a collection of objects $(A_n)_{n\in \mathbb{Z}}$,
- a collection of morphisms $(d_n:A_n \rightarrow A_{n-1})_{n\in \mathbb{Z}}$.

If these data satisfy $d_n\circ d_{n+1}=0$, they are called a *chain complex*, denoted by $A_\bullet$.
:::

A morphism between chain complexes $A_\bullet$ and $B_\bullet$ is called a *chain map*. It is a collection of morphisms $(f_n: A_n \rightarrow B_n)_{n\in \mathbb{Z}}$ satisfying $d_n^B\circ f_n=f_{n-1}\circ d_n^A$. This allows us to define the category $\Ch(\mathcal{A})$ of chain complexes.

If $\mathcal{A}$ is an abelian category, we can say more. We first fix the names and notation commonly used for chain complexes in this setting. Each $d_n$ is called a *differential* or a *boundary map*, depending on the context.

We denote the kernels and images of these maps by

$$Z_n=\ker(d_n),\qquad B_n=\im(d_{n+1})$$

and call their elements *$n$-cycles* and *$n$-boundaries*, respectively. An element of $A_n$ is called an *$n$-chain*. It is not difficult to verify that there are monomorphisms

$$B_n \hookrightarrow Z_n \hookrightarrow A_n$$

The cokernel $Z_n/B_n$ is called the *$n$-th homology* of $A_\bullet$ and is denoted by $H_n(A_\bullet)$, or simply by $H_n(A)$.

A chain complex in $\mathcal{A}^\op$ is called a *cochain complex*.

::: Definition 5
A chain complex $A_\bullet$

$$\cdots \rightarrow A_{n+1}\overset{d_{n+1}}{\rightarrow}A_n\overset{d_n}{\rightarrow}A_{n-1}\rightarrow\cdots$$

is said to be *exact* at $A_n$ if the monomorphism $B_n \rightarrow Z_n$ above is an isomorphism. A chain complex that is exact everywhere is called an *exact sequence*.
:::

::: Example 6
An exact sequence of the form

$$\cdots 0 \rightarrow 0 \rightarrow A \rightarrow B \rightarrow C \rightarrow 0 \rightarrow 0 \rightarrow \cdots$$

is called a *short exact sequence* and is written simply as

$$0 \rightarrow A \rightarrow B \rightarrow C \rightarrow 0$$
:::

Let $F:\mathcal{A}\rightarrow \mathcal{B}$ be an additive functor. For any chain complex $A_\bullet$ in $\mathcal{A}$, one easily verifies that

$$\cdots \rightarrow F(A_{n+1}) \overset{F(d_{n+1})}{\rightarrow} F(A_n) \overset{F(d_n)}{\rightarrow} F(A_{n-1})\rightarrow\cdots$$

is a chain complex. That is, the additive functor $F$ induces a functor $\Ch(\mathcal{A})\rightarrow \Ch(\mathcal{B})$. For a general additive functor, however, the exactness of the original chain complex $A_\bullet$ does not guarantee that the new complex $F(A_\bullet)$ is exact.

::: Definition 7
An additive functor $F: \mathcal{A} \rightarrow \mathcal{B}$ is *left exact* if for any short exact sequence

$$0 \rightarrow A \rightarrow B \rightarrow C \rightarrow 0$$

the sequence

$$0 \rightarrow F(A) \rightarrow F(B) \rightarrow F(C)$$

is exact. Similarly, $F$ is *right exact* if, given any short exact sequence as above, the sequence

$$F(A) \rightarrow F(B) \rightarrow F(C) \rightarrow 0$$

is exact. A functor that is both left exact and right exact is called an *exact functor*.
:::

In other words, a left exact functor is an additive functor that preserves kernels, and a right exact functor is one that preserves cokernels. In particular, one can verify that left adjoint functors are right exact and right adjoint functors are left exact.

Left and right exactness can be defined in the same way when $F$ is contravariant.

## Freyd-Mitchell embedding theorem

As we have seen, kernels, cokernels, images, quotients, and so on are all defined in an abelian category. This allows us to transfer theorems about $\lMod{A}$ to an arbitrary abelian category. For example, the first isomorphism theorem can be stated in the language of abelian categories as follows.

> Let $f:A\rightarrow B$ be a morphism in an abelian category $\mathcal{A}$. Then $A/\ker f\cong \im f$.

Here the left-hand side is the quotient object obtained from $i:\ker f\rightarrow A$. Theorems of this kind can all be lifted to abelian categories. They can also be proved using only tools such as the universal properties of kernels and cokernels, but the proofs are somewhat complicated.

For this reason, instead of proving such theorems one by one, one generally uses the following theorem.

::: Theorem 8 (Freyd-Mitchell embedding theorem)
For any small abelian category $\mathcal{A}$, there exist a ring $A$ and a fully faithful, exact functor $F:\mathcal{A}\rightarrow\lMod{A}$.
:::

Therefore, in computations we may safely regard the objects of any small abelian category as $A$-modules and its morphisms as $A$-linear maps.

---

**References**

**[Wei]** C.A. Weibel. *An Introduction to Homological Algebra*. Cambridge Studies in Advanced Mathematics. Cambridge University Press, 1995.  
**[Vak]** R. Vakil, *The rising sea: foundations of algebraic geometry*. 2015. Preprint. [링크](http://math.stanford.edu/~vakil/216blog/FOAGnov1817public.pdf)
