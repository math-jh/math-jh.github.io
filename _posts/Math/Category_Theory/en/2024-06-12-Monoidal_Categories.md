---
title: "Monoidal Categories"
description: "We review the algebraic definition of a monoid and translate it into the language of category theory, expressing associativity and the identity element as commutative diagrams. This leads to the notions of monoidal categories and monoid objects."
excerpt: "The definition and coherence conditions of monoidal categories"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/monoidal_categories
sidebar: 
    nav: "category_theory-en"

date: 2024-06-12
weight: 6
translated_at: 2026-08-19T16:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-03T07:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The posts on category theory are designed to require only the posts in the [\[Set Theory\]](/en/set_theory/) category as background. The monoidal categories covered in this post could be treated in that way too, but to aid understanding, the first part of this post draws on the [\[Algebraic Structures\]](/en/algebraic_structures) category.

In this post and the next, we study monoidal categories and the monoid objects defined in them. Roughly speaking, a monoid object is an object of some category with properties similar to those of an algebraically defined monoid. For this to make sense, the category must be a monoidal category. We therefore first briefly recall what a monoid is in algebra, and then consider how to rewrite the definition in the language of categories.

## Monoid

Recall that an associative unital magma is called a *monoid*. ([\[Algebraic Structures\] §Semigroups, Monoids, and Groups, ⁋Definition 3](/en/math/algebraic_structures/groups#def3){: data-lid="lv0oq" }) Spelled out, $M$ being a monoid means the following.

> There exist a binary operation $\mu:M\times M \rightarrow M$ on $M$ and an element $e\in M$ such that
>
> 1. (Associativity) $\mu(\mu(a,b),c)=\mu(a,\mu(b, c))$ for any $a,b,c\in M$.
> 2. (Unit element) $e\in M$ satisfies $a\cdot e=e\cdot a=a$ for any $a\in M$.

Each of these conditions can be expressed as a commutative diagram. Associativity means that the following diagram commutes.

{% diagram Math/Category_Theory/Monoidal_Categories-1.svg width="13.61em" alt="Associativity" %}

To see this, take any element $(a,b,c)$ of the set in the upper left. Going around in the $\llcorner$ direction gives

$$\mu(\mu(a,b),c)=\mu(a\cdot b,c)=(a\cdot b)\cdot c$$

and going around in the $\urcorner$ direction gives

$$\mu(a,\mu(b,c))=\mu(a,b\cdot c)=a\cdot(b\cdot c)$$

The diagram commutes precisely when these two elements of $M$ are equal.

Similarly, using the set $I=\{e\}$ and the inclusion $i:I\hookrightarrow M$, the condition on the identity element $e$ can be expressed by saying that the following diagram

{% diagram Math/Category_Theory/Monoidal_Categories-2.svg width="17.14em" alt="Unit_element" %}

commutes.

In category theory, we cannot pick elements out of an object, so the definition of a monoid given at the start is not suited to a categorical treatment. Once everything is expressed in terms of diagrams as above, however, it can be carried over to the language of category theory. To do this, we must first define what the product $M\times M$, which we used without comment, actually is.[^1] 

## Monoidal Category

In short, a monoidal category is a category equipped with a monoid operation on its objects, that is, an associative operation with an identity element. For example, we will soon see that the product $\times$ used in the definition of a monoid at the start makes $\Set$ a monoidal category. 

Before giving the definition, recall that in the definition of a monoid, $M\times(M\times M)$ and $(M\times M)\times M$ are different sets, and so are $M$, $I\times M$, and $M\times I$. These sets are certainly different, and there are merely natural isomorphisms between them.

::: Definition 1 (Monoidal category)
A *monoidal category* consists of data $(\mathcal{A},\otimes, I)$, where $\mathcal{A}$ is a category, $I\in\obj(\mathcal{A})$, and $\otimes:\mathcal{A}\times \mathcal{A}\rightarrow \mathcal{A}$ is a bifunctor, satisfying the following conditions. 

1. There is a natural isomorphism between the two functors $-\otimes(-\otimes-)$ and $(-\otimes-)\otimes-$ from $\mathcal{A}\times \mathcal{A}\times \mathcal{A}$ to $\mathcal{A}$
    
    $$\alpha_{A,B,C}:A\otimes(B\otimes C)\rightarrow (A\otimes B)\otimes C$$

    This is called the *associator*.
2. There are natural isomorphisms between the three functors $I\otimes-$, $-\otimes I$, and $\id_\mathcal{A}$ from $\mathcal{A}$ to $\mathcal{A}$

    $$\lambda_A:I\otimes A\rightarrow A,\qquad \rho_A:A\otimes I\rightarrow A$$

    $\lambda$ and $\rho$ are called the *left unitor* and *right unitor*, respectively.
3. (Coherence condition) The following two diagrams both commute.

- (Associator)
  {% diagram Math/Category_Theory/Monoidal_Categories-3.svg width="33.16em" alt="Pentagon_identity" %}
- (Unitor)
  {% diagram Math/Category_Theory/Monoidal_Categories-4.svg width="21.92em" alt="unitor_diagram" %}

If the operation $\otimes$ of a monoidal category $(\mathcal{A},\otimes,I)$ is in addition symmetric, we call it a *symmetric monoidal category*. Symmetry is expressed by a natural isomorphism (*symmetor*) $\gamma_{A,B}:A\otimes B \rightarrow B\otimes A$ and the following additional coherence conditions:

- (Associativity coherence)
  {% diagram Math/Category_Theory/Monoidal_Categories-5.svg width="26.81em" alt="associativity_coherence" %}
- (Unit coherence)
  {% diagram Math/Category_Theory/Monoidal_Categories-6.svg width="13.54em" alt="symmetor" %}
- (Inverse law)
  {% diagram Math/Category_Theory/Monoidal_Categories-7.svg width="16.40em" alt="inverse" %}

:::

Suppose that a monoidal category $(\mathcal{A},\otimes,I)$ and a natural isomorphism $\gamma_{A,B}:A\otimes B\rightarrow B\otimes A$ satisfy (Associativity coherence) above together with the hexagon

$$\gamma_{A,B\otimes C}=\alpha_{B,C,A}\circ(\id_B\otimes\gamma_{A,C})\circ\alpha_{B,A,C}^{-1}\circ(\gamma_{A,B}\otimes\id_C)\circ\alpha_{A,B,C}$$

which decomposes $\gamma_{A,B\otimes C}$ into $\gamma_{A,B}$ and $\gamma_{A,C}$. These data are then called a *braided monoidal category*. The two hexagons are independent conditions in general, so neither implies the other, but each follows from the other when the inverse law holds. This is why [Definition 1](#def1){: data-lid="9qded" } requires only one hexagon for a symmetric monoidal category, and a symmetric monoidal category is therefore a braided monoidal category satisfying the inverse law.

The coherence conditions for the associator and unitors are used in the proof of Mac Lane's coherence theorem. Roughly speaking, this theorem states that a product $A_1\otimes\cdots\otimes A_n$ of $n$ objects may be computed in any order and, in a symmetric monoidal category, with the factors rearranged in any order. The results are all naturally isomorphic, and the isomorphism is expressed uniquely as a composition of associators, unitors, and (in a symmetric monoidal category) symmetors. In a symmetric monoidal category, however, uniqueness holds only among compositions inducing the same permutation of the objects. For example, when $A_1=A_2=A$, both $\id_{A\otimes A}$ and $\gamma_{A,A}$ arise as compositions from $A\otimes A$ to itself. 

In any case, the coherence theorem tells us that the monoidal product does not depend on the order of computation or the order in which the factors are listed, so from now on we need not worry so much about these natural isomorphisms.

::: Example 2
The following are all examples of monoidal categories.

- $\Set$ is a symmetric monoidal category with the usual product ([§Limits, ⁋Example 6](/en/math/category_theory/limits#ex6){: data-lid="5zxyg" }) and any singleton as $I$.
- $\Grp$ is a symmetric monoidal category with the usual product and the trivial group $\{e\}$ as $I$.
- $\Top$ is a symmetric monoidal category with the product given by the product topology and any singleton as $I$.
- For any commutative ring $R$, the category $\lMod{R}$ of $R$-modules is a symmetric monoidal category with respect to the tensor product $\otimes$.
- In particular, taking $R=k$ in the previous example shows that $\Vect_k$ is a symmetric monoidal category, and taking $R=\mathbb{Z}$ shows that $\Ab$ is one as well.
:::

The first two cases of [Example 2](#ex2){: data-lid="nnn49" } can be generalized. We first make the following definition.

::: Definition 3
A category $\mathcal{A}$ is called a *cartesian category* if every finite family of objects of the category has a categorical product.
:::

Thus $\Set$ and $\Grp$ in the preceding examples are cartesian categories, as are $\Top$, $\Man^\infty$, and so on.

::: Proposition 4
Every cartesian category has the structure of a monoidal category.
:::

A full proof of this proposition takes many words, but in essence one only needs to recall how the isomorphisms $(A\times B)\times C\cong A\times(B\times C)$ and $I\times M\cong M\cong M\times I$ arose and repeat the computations. A monoidal category whose monoidal product is given by the product in this way is called a *cartesian monoidal category*.

One respect in which a cartesian monoidal category differs from a general monoidal category is that certain natural morphisms are well-defined. Examples are the diagonal morphism $\Delta_X:X \rightarrow X\times X$ and the augmentation morphism $\epsilon_X:X \rightarrow I$, which are not well-defined in a general monoidal category. The morphism $\epsilon_X$ is naturally defined because $I$ is a terminal object, and $\Delta_X$ is obtained from the following diagram.

{% diagram Math/Category_Theory/Monoidal_Categories-8.svg width="12.57em" alt="diagonal_morphism" %}

These morphisms will be used in the next post when we deal with group objects.

---

**References**

**[nLab]** nLab. *Monoidal category*. ([Link](https://ncatlab.org/nlab/show/monoidal+category))  
**[Rie]** Emily Riehl. *Category Theory in Context*. Dover Publications, 2016.

---

[^1]: The product of two objects in a category was already defined as a limit in [§Limits, ⁋Example 6](/en/math/category_theory/limits#ex6){: data-lid="lpqzx" }, but the $\otimes$ of a monoidal category defined below need not be such a categorical product.
