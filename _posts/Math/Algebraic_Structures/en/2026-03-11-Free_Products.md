---
title: "Free Product"
description: "We prove the existence and universal property of the free product and explain its construction using free groups and adjoint functors. Free groups are defined by the left adjoint of the forgetful functor."
excerpt: "Definition of free groups and the universal property of free products"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/free_products
sidebar: 
    nav: "algebraic_structures-en"

date: 2022-12-07
weight: 9
translated_at: 2026-08-16T12:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-08T03:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Unlike in the case of abelian groups, the weak direct product defined in the previous post does not satisfy the universal property for general groups.

::: Example 1
Let $G$ be any nonabelian group, and let $a,b\in G$ satisfy $ab\neq ba$. Define group homomorphisms $f_1, f_2: (\mathbb{Z},+)\rightarrow (G,\cdot)$ by

$$f_1(1)=a, \qquad f_2(1)=b$$

Since the index set $I=\{1,2\}$ is finite, the weak direct product of two copies of $(\mathbb{Z},+)$ is equal to $\mathbb{Z}\times\mathbb{Z}$.

However, there is no $f:\mathbb{Z}\times\mathbb{Z}\rightarrow G$ making the following diagram

{% diagram Math/Algebraic_Structures/Free_Products-1.svg width="11.52em" alt="counterexample" %}

commute. Indeed, if such an $f$ existed, then we would have

$$\begin{aligned}ab&=f_1(1)f_2(1)=f(\iota_1(1))f(\iota_2(1))=f(\iota_1(1)+\iota_2(1))\\
&=f(\iota_2(1)+\iota_1(1))=f(\iota_2(1))f(\iota_1(1))=f_2(1)f_1(1)\\
&=ba\end{aligned}$$

which contradicts the choice of $a,b$.
:::

Therefore, to find an object that satisfies the universal property for general groups, as the direct sum does for abelian groups, we need a new method. For this, we must first define free groups.

## Free group

Any group $G$ can be thought of as a set equipped with a binary operation, an identity element, and inverses. Moreover, any group homomorphism can naturally be viewed as a function between sets. That is, there exists a forgetful functor $U: \Grp \rightarrow\Set$. In this section, we define the left adjoint $F:\Set \rightarrow\Grp$ of $U$. By the definition of a left adjoint functor, this is a functor with a natural isomorphism

$$\Hom_\Set(X, U(G))\cong\Hom_\Grp(F(X), G)$$

([\[Category Theory\] §Adjoint Functors, ⁋Definition 1](/en/math/category_theory/adjoints#def1){: data-lid="odb87" }). That is, the functor $F$ comes with a bijection, for any set $X$ and any group $G$, associating to each $f\in\Hom_\Set(X, U(G))$ a unique element of $\Hom_\Grp(F(X),G)$. We can restate this as follows.

::: Definition 2
For a set $X$, the *free group* $F(X)$ on $X$ is defined by the solution $(F(X), \eta_X\in\Hom_\Set(X,UF(X)))$ to the following universal mapping problem.

> For any group $G$ and any function $f:X\rightarrow U(G)$, there exists a unique group homomorphism $\hat{f}:F(X)\rightarrow G$ satisfying $U(\hat{f})\circ\eta_X=f$.
:::

Here, $\eta_X$ is simply the unit of the adjunction $F\dashv U$. Of course, we still have to construct $F(X)$.

We sketch the construction. First, consider a set $X^{-1}$ disjoint from $X$ and having the same cardinality. The set $X^{-1}$ need not be anything special, but we fix a bijection $X\rightarrow X^{-1}$ and denote the image of $x\in X$ in $X^{-1}$ by $x^{-1}$. We also choose a singleton disjoint from $X\cup X^{-1}$ and denote its element by $e$.

The elements of the group $F$ are then the *reduced words* defined by the set $X\cup X^{-1}\cup \{e\}$. Here, a *word* is simply a sequence of elements of the set $X\cup X^{-1}\cup \{e\}$. If the same element appears twice in a row as in $xx$, if two mutually inverse elements appear in a row as in $xx^{-1}$ or $x^{-1}x$, or if $e$ appears between two terms as in $xey$ or at either end of a word, then we can shorten these to $x^2$, $e$, and $xy$, respectively. However, if for example $y\neq x^{-1}$, there is no way to shorten $xyx$. A word shortened in this way is called a *reduced word*.

Every word can be shortened to a reduced word.[^1] We now define the operation on reduced words and its identity element. The identity element is of course the reduced word $e$. The product of two words is defined by concatenating them and then shortening the result to a reduced word. For example, the product of the words $x_1x_2$ and $x_3x_4$ is $x_1x_2x_3x_4$. Under this operation, $e$ can also be viewed as the *empty word*. Associativity follows from the fact that the reduced form of each word is unique, regardless of the order of cancellation. The inverse of an element is obtained by inverting each of its terms and then listing them in reverse order. For example, the inverse of the word

$$x_1x_2^{-1}x_3^2$$

is

$$x_3^{-2}x_2x_1^{-1}$$

and one can verify that the product of the two is indeed $e$.

This completes the construction of the group $F$. Identifying the words of length 1 given by elements of $X$ with the elements of $X$ themselves, we also obtain $\eta_X:X\rightarrow F$. One can easily show that these satisfy the universal property of [Definition 2](#def2){: data-lid="1p0bt" }. To do this, define $\hat{f}$ as the function that replaces every $x\in X$ appearing in an element of $F$ with $f(x)$, and check that it is a group homomorphism.

::: Corollary 3
Any group $G$ is a homomorphic image of a free group.
:::
::: Proof
Let $X$ be a set of generators of $G$, and consider the free group $F$ on $X$. The function $X\hookrightarrow G$ defines a group homomorphism from $F$ to $G$, and since the image of this homomorphism contains all of these generators of $G$, it is surjective.
:::

## Free product

The same idea lets us define the free product, which is the coproduct we have been looking for. As before, we only sketch the construction.

Let $(G_i)$ be a family of groups. For convenience, assume that they are pairwise disjoint, and let $X=\coprod G_i$. That is, for any element $x\in X$, there is a unique $i$ such that $x\in G_i$. Since the $G_i$ already contain inverses, it suffices to take $X\cup\{e\}$ as the collection of generators.

The *free product* $\prod^\ast  G_i$ of $(G_i)$ is the collection of reduced words formed from this set $X\cup\{e\}$. The general idea is the same as for the free group, but this time the elements of each $G_i$ can be multiplied with one another, so we must be a little more careful in defining reduced words. In the definition of the free product, a word formed from elements of the set $X\cup\{e\}$,

$$x_1x_2\cdots x_n$$

is called a reduced word if it satisfies the following three conditions.

1. If $n>1$, none of the $x_k$ is equal to $e$.
2. If $x_k\in X$, then $x_k$ is not the identity element in the group $G_i$ containing this element.
3. Two adjacent elements $x_k, x_{k+1}$ must belong to different groups.

It is easy to turn any word into a reduced word. Whenever adjacent elements belong to the same group, combine them into a single element using the operation of that group. If the identity element of some group appears in this process (or was there from the beginning), simply delete it.

As in the case of the free group, the operation on $\prod^\ast G_i$ is *concatenation*, and it is not difficult to verify that this gives the collection a group structure. Moreover, a situation like [Example 1](#ex1){: data-lid="fwxqr" } no longer occurs, because even if two nontrivial groups $G_1,G_2$ are abelian, their free product $G_1\ast G_2$ is not.

::: Example 4
Consider the same situation as in [Example 1](#ex1){: data-lid="zehug" }, but for notational convenience, let $G_1=\langle a\rangle\cong\mathbb{Z}$ and $G_2=\langle b\rangle\cong\mathbb{Z}$. Then $G_1\ast G_2$ consists of elements such as

$$ab, a^2b, a^{-1}ba^3, bab^2, \cdots$$

For example, multiplying the two elements $a^2b$ and $bab^2$ gives

$$(a^2b)(bab^2)=a^2bbab^2=a^2b^2ab^2$$

Here, $\langle a\rangle$ and $\langle b\rangle$ are cyclic subgroups of $G_1\ast G_2$, so the homomorphisms from $G_1$ and $G_2$ to $G_1\ast G_2$ defined by $a\mapsto a$ and $b\mapsto b$ are the natural inclusion maps $\iota_1$ and $\iota_2$.

Of course, the problem in [Example 1](#ex1){: data-lid="u7ml2" } does not occur either, because $\iota_1(a)\iota_2(b)=ab$ and $\iota_2(b)\iota_1(a)=ba$ are distinct elements of $\prod^\ast G_i$.
:::

::: Proposition 5
The free product $\prod^\ast G_i$ is the coproduct in $\Grp$.
:::
::: Proof
Let $H$ be an arbitrary group and let $f_i:G_i\rightarrow H$ be group homomorphisms. By the universal property of $X=\coprod U(G_i)$, there exists a unique function $f:X\rightarrow U(H)$ satisfying $U(f_i)=f\circ \iota_i$ for the inclusion maps $\iota_i:U(G_i)\rightarrow X$. The universal property of [Definition 2](#def2){: data-lid="2928x" } then gives a group homomorphism $\hat{f}:F(X)\rightarrow H$. Since the $f_i$ are group homomorphisms, $\hat{f}$ factors through the reduction process above and therefore defines a homomorphism $\prod^\ast G_i\rightarrow H$.
:::

For any group $G$, a group homomorphism $\mathbb{Z}\rightarrow G$ is uniquely determined by the image of $1\in \mathbb{Z}$ in $G$. That is, there is an isomorphism

$$\Hom_\Grp(\mathbb{Z},G)\cong U(G)$$

and an argument similar to [\[Category Theory\] §Representable Functors, ⁋Example 2](/en/math/category_theory/representable_functors#ex2){: data-lid="8ftw7" } shows that this isomorphism is a representation of $U$. Moreover, writing it as

$$\Hom_\Grp(\mathbb{Z},G)\cong \Hom_\Set(\ast, U(G))$$

we can interpret it as saying that $\mathbb{Z}=F(\ast)$. Therefore, for any set $X$, [\[Category Theory\] §Adjoint Functors, ⁋Theorem 9](/en/math/category_theory/adjoints#thm9){: data-lid="svp1x" } allows us to express the free group $F(X)$ as a free product of copies of $\mathbb{Z}$:

$$F(X)=F\left(\coprod_{x\in X} \{x\}\right)\cong \coprod_{x\in X} F(\ast)={\prod_{x\in X}}^\ast \mathbb{Z}$$

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---

[^1]: Reduced words are not strictly necessary for defining an operation on words, but it is better to introduce them so that each element has a unique expression.
