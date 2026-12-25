---
title: "Bases"
description: "We extend the notions of linear independence and basis from vector spaces to modules, and show that every module is isomorphic to a quotient of a free module. We also cover free families, generation, linear dependence, the invariant basis number, and bases of algebras."
excerpt: "Bases of free modules, free families, the invariant basis number, and bases of algebras"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/basis_of_free_modules
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-08-18
weight: 3
translated_at: 2026-08-01T13:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-23T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We have seen that the free $A$-module on a set $X$ is given by

$$F(X)=\bigoplus_{x\in X} A$$

([\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Proposition 3](/en/math/algebraic_structures/operations_of_modules#prop3){: data-lid="jlthr" }). In this post, we examine the properties of free $A$-modules in more detail. 

## Basis

Let $M$ be an arbitrary $A$-module and let $(x_i)_{i\in I}$ be a family of elements of $M$. If we define a function $e:I \rightarrow M$ by $e(i)=x_i$, then the adjunction $F\dashv U$ yields a unique $A$-linear map $\varepsilon:F(I) \rightarrow M$. If $(x_i)_{i\in I}$ is a generating set of $M$, then $\varepsilon$ must be surjective, and the converse also holds. In the same spirit, we make the following definition.

::: Definition 1
Let $(x_i)_{i\in I}$ be a family of elements of an $A$-module $M$, and let $\varepsilon:F(I) \rightarrow M$ be the $A$-linear map defined above.

1. The family $(x_i)_{i\in I}$ is a *free family* if $\varepsilon$ is injective.
2. The family $(x_i)_{i\in I}$ *generates* $M$ if $\varepsilon$ is surjective.
3. The family $(x_i)_{i\in I}$ is a *basis* of $M$ if $\varepsilon$ is bijective.

A family that is not a free family is called a *related family*.
:::

The notion of a free family generalizes linear independence in vector spaces. That is, if $A$ is a field and $M$ is a vector space over $A$, then a family $(x_i)_{i\in I}$ of elements of $M$ is a free family if and only if the $x_i$ are linearly independent. ([\[Linear Algebra\] §Basis of a Vector Space, ⁋Definition 5](/en/math/linear_algebra/basis#def5){: data-lid="r39qs" }) From this perspective, the elements of a related family are called *linearly dependent*. 

Every $A$-module $M$ has a spanning set, since at the very least the set of all elements of $M$ generates $M$. From this we obtain the following.

::: Proposition 2
Any $A$-module $M$ is isomorphic to a quotient of a suitable free $A$-module.
:::
::: Proof
Let $X$ be a spanning set of an $A$-module $M$. Then there exists a surjective $A$-linear map $\varepsilon:F(X) \rightarrow M$. Since the kernel of $\varepsilon$ is a submodule of $F(X)$, we have $M\cong F(X)/\ker\varepsilon$. 
:::

An $A$-module $M$ is finitely generated if and only if such a family can be chosen to be finite, in which case the free $A$-module in the above proof can also be chosen to have a finite basis. As a more special case, we define the following.

::: Definition 3
An $A$-module $M$ is *monogenous* if it is generated as an $A$-module by a single element $x$.
:::

Note that $x$ need not be a free element, that is, an element for which the one-element family $(x)$ is a free family. In other words, there may exist some $\alpha\neq 0$ such that $\alpha x=0$, in contrast to the situation in [\[Linear Algebra\]](/en/linear_algebra/). 

## Invariant Basis Number

We first prove the following general proposition.

::: Proposition 4
Let $M=\bigoplus_{i\in I} N_i$, where $I$ is an infinite set and $N_i\neq 0$. Then $\card X\geq \card I$ for any generating set $X$ of $M$.
:::
::: Proof
For each $x\in X$, let $S(x)\subseteq I$ be the set of indices at which $x$, viewed as an element of the direct sum, has a nonzero component. By the definition of the direct sum, each $S(x)$ is a finite set.

First we show that $I=\bigcup_{x\in X}S(x)$. If some $i_0\in I$ did not belong to any $S(x)$, then every element of $X$ would have $i_0$-th component $0$, and hence so would any linear combination of elements of $X$. However, since $N_{i_0}\neq 0$, there is an element of $M$ whose $i_0$-th component is not $0$, which contradicts the assumption that $X$ generates $M$.

Next, $X$ must be an infinite set. Otherwise, $I=\bigcup_{x\in X}S(x)$ would be a finite union of finite sets and hence finite, contradicting the assumption that $I$ is infinite.

Finally we show $\card I\leq\card X$. For each $i\in I$, choose some $x(i)\in X$ with $i\in S(x(i))$, and for each $x\in X$, choose an injection $\nu_x$ from the finite set $S(x)$ to $\mathbb{N}$. Then the function

$$I \rightarrow X\times\mathbb{N};\qquad i\mapsto \bigl(x(i),\nu_{x(i)}(i)\bigr)$$

is an injection. Indeed, if $\bigl(x(i),\nu_{x(i)}(i)\bigr)=\bigl(x(j),\nu_{x(j)}(j)\bigr)$, then $x(i)=x(j)$; writing $x$ for this common element, we get $i=j$ from $\nu_x(i)=\nu_x(j)$ and the injectivity of $\nu_x$. Therefore

$$\card I\leq \card(X\times\mathbb{N})=\card X\cdot\aleph_0\leq \card X$$

where the last inequality follows from the fact that $X$ is an infinite set and [\[Set Theory\] §Natural Numbers and Infinite Sets, ⁋Corollary 16](/en/math/set_theory/natural_numbers#cor16){: data-lid="vlgu3" }.
:::

In the situation of [Definition 3](#def3){: data-lid="510ho" }, any element of $M$ can be written in the form $\alpha x$ for some $\alpha\in A$, so in this case we also denote $M$ by $Ax$. In this notation, for any $A$-module $M$ and any family $(x_i)_{i\in I}$ of its elements,

- $(x_i)_{i\in I}$ is a generating family of $M$ if and only if $M=\sum_{i\in I}Ax_i$.
- $(x_i)_{i\in I}$ is a basis of $M$ if and only if $M$ is equal to the direct sum $\bigoplus_{i\in I}Ax_i$ and each $x_i$ is a free element.

Applying [Proposition 4](#prop4){: data-lid="7d7ro" } in the case where each $N_i$ is a monogenous module generated by a free element, we see that when $A\neq 0$, all bases of a free $A$-module $M$ with an infinite basis have the same cardinality. For finite bases, however, this is not always true.

::: Definition 5
A ring $A$ is said to satisfy the *invariant basis number property* if $A^m\cong A^n$ is always equivalent to $m=n$.
:::

For example, $A=0$ does not satisfy this property, since $0^m\cong 0^n$ for any $m,n$.

By [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Lemma 2](/en/math/linear_algebra/dimension#lem2){: data-lid="7yywy" }, any field has the invariant basis number property. Using this, we can show the following more general proposition.

::: Proposition 6
Let $A$ be a ring, and suppose there exist a field $\mathbb{K}$ and a homomorphism $\phi: A \rightarrow \mathbb{K}$. Then $A$ has the IBN property.
:::
::: Proof
Let $M$ be an arbitrary free $A$-module. Then there exists an isomorphism

$$M\cong \bigoplus_{i\in I} Ax_i$$

where each $x_i$ is a free element. Since $\phi_!:\lMod{A} \rightarrow \lMod{\mathbb{K}}$ is a left adjoint, we have

$$\phi_! M\cong\phi_!\left(\bigoplus_{i\in I} Ax_i\right)\cong \bigoplus_{i\in I}\phi_! Ax_i$$

([\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="80vls" }) Moreover, $Ax_i\cong A$ because $x_i$ is a free element, and $\phi_! A\cong \mathbb{K}$, so we get $\phi_! M\cong \bigoplus_{i\in I}\mathbb{K}$. Now applying [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Lemma 2](/en/math/linear_algebra/dimension#lem2){: data-lid="n24z4" } gives the desired result.
:::

The proof of [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Lemma 2](/en/math/linear_algebra/dimension#lem2){: data-lid="3oc7q" } does not use the commutativity of $\mathbb{K}$, but only the fact that scalars other than $0$ are invertible, so the above proposition holds more generally with $\mathbb{K}$ replaced by a division ring $D$. Moreover, any commutative ring $A$ other than $0$ has a maximal ideal $\mathfrak{m}$ by [\[Algebraic Structures\] §Definition of a Ring, ⁋Theorem 10](/en/math/algebraic_structures/rings#thm10){: data-lid="cbekv" }, so there exists a homomorphism $A \rightarrow A/\mathfrak{m}$ to a field, and hence it has the IBN property.

::: Definition 7
Suppose a ring $A$ satisfies IBN. Then for any free $A$-module $M$, the size of a basis of $M$ is called the *rank* of $M$.
:::

For convenience, given a basis $(x_i)_{i\in I}$ of $M$, we denote the resulting free module $F(I)$ by $A^{\oplus I}$, and also by $A^m$ if $I$ is a finite set. These notations are problematic unless $A$ is known to have the IBN property, but we allow ourselves this slight abuse of notation.

One of the important properties of a basis is that a linear map is completely determined by its values on the basis elements. To verify this, fix a free $A$-module $M$, and let $(x_i)_{i\in I}$ be a basis of $M$. That is, the function $e: i\mapsto x_i$ between sets induces an $A$-module isomorphism $\varepsilon:F(I)\cong M$. Given another $A$-module $N$ and a family $(y_i)_{i\in I}$ of elements of $N$, the function $e': i\mapsto y_i$ induces $\varepsilon': F(I) \rightarrow N$. Then there exists a unique $A$-linear map $u:M \rightarrow N$ satisfying $u(x_i)=y_i$, given explicitly by $u=\varepsilon'\circ\varepsilon^{-1}$.

## Basis of an Algebra

We now turn to bases of algebras. Although our main interest in the [\[Multilinear Algebra\]](/en/multilinear_algebra/) category is $A$-modules, $A$-algebras come into play when we examine the endomorphism algebra of a fixed $A$-module.

Recall that when we discussed $A$-algebras earlier, we always assumed that $A$ is commutative.

::: Definition 8
For any $A$-algebra $E$, a basis of $E$ means a basis of $E$ regarded as an $A$-module.
:::

Note that while a basis of $E$ is minimal for generating $E$ as an $A$-module, a smaller set may suffice to generate it as an $A$-algebra. For example, the elements $1,\x,\x^2,\cdots$ are all needed to generate the polynomial algebra $A[\x]$ as an $A$-module, but $1$ and $\x$ alone suffice to generate it as an $A$-algebra.

In any case, a basis $(e_i)_{i\in I}$ of $E$ still contains all the information about $E$; in particular, the multiplication on $E$ can be described using the basis. For any $i,j\in I$, the product $e_ie_j$ is also an element of $E$, so it can be written as a sum

$$e_ie_j=\sum_{k\in I} \gamma_{ij}^k e_k$$

Here $(\gamma_{ij}^k)_{i,j,k\in I}$ has the property that for fixed $i,j$, there are only finitely many $k$ with $\gamma_{ij}^k\neq 0$.

::: Definition 9
The family $(\gamma_{ij}^k)_{i,j,k\in I}$ defined above is called the *structure constants* of $E$.
:::

If we write arbitrary $x,y\in E$ in terms of the basis $(e_i)$ as

$$x=\sum_{i\in I} x_i e_i,\qquad y=\sum_{j\in I} y_j e_j$$

then

$$xy=\sum_{i,j\in I} x_i y_j e_ie_j=\sum_{i,j,k\in I} x_i y_j \gamma_{ij}^k e_k$$

Conversely, any family $(\gamma_{ij}^k)_{i,j,k\in I}$ satisfying the finiteness condition described above defines an $A$-algebra structure on a free $A$-module $E$ with basis $(e_i)_{i\in I}$.

The conditions for the multiplication of $E$ to be associative or commutative can also be expressed using the basis. Writing $x,y,z$ in terms of the basis as above and expanding $(xy)z$ and $x(yz)$, we have

$$(xy)z=\sum_{i,j,k\in I}x_i y_jz_k(e_ie_j)e_k,\qquad x(yz)=\sum_{i,j,k\in I} x_i y_j z_k e_i(e_je_k)$$

so to prove associativity it suffices to verify it for basis elements. For the same reason, to prove that the multiplication of $E$ is commutative, it suffices to verify commutativity for basis elements.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
