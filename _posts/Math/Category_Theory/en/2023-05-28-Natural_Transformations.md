---
title: "Natural Transformations"
description: "We define natural transformations, which are morphisms between functors, and natural isomorphisms. We then use them to define functor categories and introduce the notion of equivalence of categories."
excerpt: "Natural transformations, functor categories, and equivalence of categories"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/natural_transformations
sidebar: 
    nav: "category_theory-en"

date: 2023-05-28
weight: 3
translated_at: 2026-08-19T14:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-02T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Natural Transformations

We have already seen that there is a category of categories. If we keep to the belief that everything is a category, it is also plausible that, for two categories $\mathcal{A},\mathcal{B}$, there is a category $\Fun(\mathcal{A},\mathcal{B})$ of functors from $\mathcal{A}$ to $\mathcal{B}$. What remains is to say what a morphism from $F$ to $G$ should be for two functors $F,G:\mathcal{A}\rightarrow \mathcal{B}$. The answer is the natural transformation, which we define in this post.

::: Definition 1
Let $\mathcal{A},\mathcal{B}$ be two categories, and let $F,G$ be two functors from $\mathcal{A}$ to $\mathcal{B}$. If a family of morphisms

$$\bigl(\alpha_A:F(A)\rightarrow G(A)\bigr)_{A\in\obj(\mathcal{A})}$$

indexed by $\obj(\mathcal{A})$ makes the diagram

{% diagram Math/Category_Theory/Natural_Transformations-1.svg width="10.39em" alt="natural_transformation" %}

commute for all $A_1,A_2\in\obj(\mathcal{A})$ and all $f\in\Hom_\mathcal{A}(A_1,A_2)$, then $\alpha=(\alpha_A)_{A\in\obj(\mathcal{A})}$ is called a *natural transformation* and is denoted by $\alpha:F\Rightarrow G$.

If every $\alpha_A$ is an isomorphism, then $\alpha$ is called a *natural isomorphism*, and the two functors $F,G$ are said to be *naturally equivalent*. We write this as $F\simeq G$.
:::

We can now define the *functor category* $\Fun(\mathcal{A},\mathcal{B})$ from a category $\mathcal{A}$ to a category $\mathcal{B}$. Its objects are the functors from $\mathcal{A}$ to $\mathcal{B}$, and its morphisms are the natural transformations between them. Composition is defined componentwise by $(\beta\circ\alpha)_A=\beta_A\circ\alpha_A$, and the identity morphism of a functor $F$ is given by $(\id_F)_A=\id_{F(A)}$. The isomorphisms in this category are the natural isomorphisms.

## Equivalent Categories

The notion of *equivalence* commonly used for categories is not isomorphism in $\Cat$. ([§Functor, ⁋Definition 9](/en/math/category_theory/functors#def9){: data-lid="234ka" }) Isomorphism of categories is too strong a condition: it treats even categories that look sufficiently similar as different.

::: Definition 2
A functor $F$ from a category $\mathcal{A}$ to a category $\mathcal{B}$ is called an *equivalence of categories* if there exists a functor $G:\mathcal{B}\rightarrow \mathcal{A}$ such that $\id_\mathcal{A}\simeq G\circ F$ and $\id_\mathcal{B}\simeq F\circ G$. If there exists an equivalence from $\mathcal{A}$ to $\mathcal{B}$, we say that the two categories are *equivalent* and write $\mathcal{A}\simeq\mathcal{B}$.
:::

Let us see in what sense equivalence of categories is a good enough notion of *sameness*. We first need the following definition.

::: Definition 3
A category $\mathcal{A}$ is a *skeletal category* if, for any $A\in\obj(\mathcal{A})$, the only object of $\mathcal{A}$ isomorphic to $A$ is $A$ itself.
:::

Let $\mathcal{A}$ be a small category. Identifying isomorphic objects in the set $\obj(\mathcal{A})$ and picking one representative from each class, we obtain a subset $\mathcal{S}$ of $\obj(\mathcal{A})$. For any $S_1,S_2\in\mathcal{S}$, set $\Hom_\mathcal{S}(S_1,S_2)=\Hom_\mathcal{A}(S_1,S_2)$. By definition, $\mathcal{S}$ is a subcategory of $\mathcal{A}$, and the obvious inclusion functor $\mathcal{S}\hookrightarrow\mathcal{A}$ is faithful. ([§Category, ⁋Definition 5](/en/math/category_theory/categories#def5){: data-lid="iz7hy" }) If this functor is also full, we call $\mathcal{S}$ a *full subcategory*. ([§Functor, ⁋Definition 10](/en/math/category_theory/functors#def10){: data-lid="ark4w" })

When we construct a subcategory $\mathcal{S}$ from a small category $\mathcal{A}$ in this way, it is natural to ask whether $\mathcal{S}$ retains enough information to describe $\mathcal{A}$. Suppose, for instance, that $\mathcal{A}$ has a morphism $f:A_1\rightarrow A_2$, but that for some objects $A_1',A_2'$ isomorphic to $A_1,A_2$ there is no morphism $A_1'\rightarrow A_2'$. Then $\mathcal{S}$ could be said to have lost information contained in $\mathcal{A}$. A moment's thought shows, however, that this never happens: given a morphism $f:A_1\rightarrow A_2$, we can compose $f$ with the isomorphisms $A_1'\rightarrow A_1$, $A_2\rightarrow A_2'$ to obtain a morphism $A_1'\rightarrow A_2'$.

From this point of view, the category $\mathcal{S}$ constructed above contains essentially all the information in $\mathcal{A}$. Of course, $\mathcal{S}$ itself depends on which of the isomorphic objects we pick, but it is easy to prove that any other choice yields a category isomorphic to $\mathcal{S}$.

::: Definition 4
A *skeleton* of a category $\mathcal{A}$ is a full subcategory of $\mathcal{A}$ that is skeletal and has the property that every $A\in\obj(\mathcal{A})$ is isomorphic to some object of the subcategory. We denote it by $\sk(\mathcal{A})$.
:::

The proof of the following theorem is long and tedious, so we do not write it out. A moment's thought shows, however, that it requires no special idea and is in fact fairly obvious. This characterization is often taken as the definition of an equivalence.

::: Theorem 5
A functor $F:\mathcal{A}\rightarrow\mathcal{B}$ is an equivalence of categories if and only if $F$ is fully faithful and *essentially surjective* in the following sense.

> For every $B\in\obj(\mathcal{B})$, there exists some $A\in\obj(\mathcal{A})$ such that $F(A)\cong B$.
:::

Consider a skeleton of $\mathcal{A}$. The inclusion functor $\sk(\mathcal{A})\hookrightarrow\mathcal{A}$ is fully faithful because it is the inclusion of a full subcategory, and the last condition in [Definition 4](#def4){: data-lid="a37tm" } says precisely that it is essentially surjective. Therefore, by [Theorem 5](#thm5){: data-lid="mrj0j" }, this inclusion is an equivalence, and hence $\mathcal{A}\simeq\sk(\mathcal{A})$. From this we obtain the following.

::: Corollary 6
Two small categories $\mathcal{A}$ and $\mathcal{B}$ are equivalent if and only if their skeletal subcategories $\sk(\mathcal{A})$ and $\sk(\mathcal{B})$ are isomorphic.
:::

---

**References**

**[Rie]** Emily Riehl. *Category Theory in Context*. Dover Publications, 2016.

---
