---
title: "Category"
description: "We define a category in terms of objects, morphisms, and composition, and examine the associativity and identity conditions. Concrete examples, including the category of sets, show how various mathematical structures are described in the language of categories."
excerpt: "The definition of a category and basic concepts"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/categories
sidebar: 
    nav: "category_theory-en"

date: 2023-05-22
weight: 1
translated_at: 2026-08-19T13:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-02T03:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Certain notions are present in essentially every branch of mathematics: the *objects* under study and the *morphisms* between them. Since category theory studies this structure in the abstract, specific theorems from each field can serve as examples in category theory. This does not mean that one must study all of these fields in order to learn category theory. Our aim is to treat category theory as dryly as possible and to leave most of the examples to the study of the corresponding fields.

## Definition and Examples of Categories

::: Definition 1
A *category* $\mathcal{A}$ consists of the following data.

- a collection $\obj(\mathcal{A})$ of *objects*,
- for a *domain* $A_1\in\obj(\mathcal{A})$ and a *codomain* $A_2\in\obj(\mathcal{A})$, a collection $\Hom_\mathcal{A}(A_1,A_2)$ of *morphisms* from the former to the latter,
- the *composition* of two morphisms $f\in\Hom_\mathcal{A}(A_1,A_2)$, $g\in\Hom_\mathcal{A}(A_2,A_3)$

  $$\circ:\Hom_\mathcal{A}(A_1,A_2)\times\Hom_\mathcal{A}(A_2,A_3)\rightarrow\Hom_\mathcal{A}(A_1,A_3);\qquad (f,g)\mapsto g\circ f$$

These data are required to satisfy the following conditions.

- Composition of morphisms is associative. That is, $(f\circ g)\circ h=f\circ(g\circ h)$.
- For each $A\in\obj(\mathcal{A})$, there exists $\id_A\in\Hom_\mathcal{A}(A,A)$ such that
  
  $$f\circ{\id_A}=f,\qquad {\id_A}\circ g=g$$

  for all $f\in\Hom_\mathcal{A}(A,A_1)$ and all $g\in\Hom_\mathcal{A}(A_2,A)$.
:::

Much of what we already know can be expressed in this language. For example, the category $\Set$ of sets consists of the following data.

- The objects of $\Set$ are sets.
- For two objects $A_1,A_2\in\obj(\Set)$, a morphism from $A_1$ to $A_2$ is a function from the set $A_1$ to the set $A_2$. ([\[Set Theory\] §Functions, ⁋Definition 1](/en/math/set_theory/functions#def1){: data-lid="j3ihb" })
- Composition of morphisms is composition of functions. ([\[Set Theory\] §Operations on Functions, ⁋Proposition 1](/en/math/set_theory/operation_of_functions#prop1){: data-lid="9d7ii" }) We saw that this composition is associative in [\[Set Theory\] §Operations on Binary Relations, ⁋Proposition 5](/en/math/set_theory/operation_of_binary_relations#prop5){: data-lid="d00qf" }.
- For any object $A\in\obj(\Set)$, $\id_A\in\Hom_\Set(A,A)$ is the identity function $\id_A$. ([\[Set Theory\] §Functions, ⁋Definition 2](/en/math/set_theory/functions#def2){: data-lid="n6oo8" }) We saw that the identity function satisfies the two conditions of [Definition 1](#def1){: data-lid="p6r8k" } above following [\[Set Theory\] §Operations on Binary Relations, ⁋Definition 9](/en/math/set_theory/operation_of_binary_relations#def9){: data-lid="ckraj" }.

Note that the definition of a function cited above requires the domain to be nonempty. As it stands, $\Hom_\Set(\emptyset,B)$ would be empty for any set $B$, and $\id_\emptyset$ would not exist. From now on we adopt the convention that, for any $B$, the triple $(\emptyset,\emptyset,B)$ is also a function from $\emptyset$ to $B$. It is then the unique function from $\emptyset$ to $B$, and we obtain $\id_\emptyset$.

Similarly, one can check that the following are all categories.

::: Example 2 (Concrete categories)
The following are all examples of categories.

- The category $\Set$ of sets and functions
- The category $\Mon$ of monoids and monoid homomorphisms
- The category $\Grp$ of groups and group homomorphisms
- The category $\Ab$ of abelian groups and group homomorphisms
- The category $\Ring$ of rings and ring homomorphisms
- The category $\Field$ of fields and field homomorphisms
- The categories $\lset{G},\rset{G}$ of left and right $G$-sets and $G$-set homomorphisms
- The categories $\lMod{R},\rMod{R}$ of left and right $R$-modules and $R$-module homomorphisms
- The category $\Vect_k$ of $k$-vector spaces and linear maps
- The category $\FVect_k$ of finite-dimensional $k$-vector spaces and linear maps
- The category $\Top$ of topological spaces and continuous functions
- The category $\Man^k$ of $C^k$-manifolds and $C^k$-maps
- The category $\Ch(R)$ of chain complexes of $R$-modules and chain maps
- The category $\Set_\ast$ of pointed sets and pointed functions
- The category $\Top_\ast$ of pointed topological spaces and pointed continuous maps

Here, a pointed set is a pair $(S,x)$ consisting of a set $S$ and a fixed element $x$ of $S$, and a pointed function from $(S,x)$ to $(S',x')$ is a function $f:S \rightarrow S'$ satisfying $f(x)=x'$. Pointed topological spaces and pointed continuous maps are defined similarly.
:::

In every category in the example above, the objects are sets endowed with additional structure. A category of this form is called a *concrete category*. There are also many categories that are not concrete.

::: Example 3
Any preordered set $(S,\preceq)$ can be regarded as a category as follows. ([\[Set Theory\] §Definition of Order Relations, ⁋Definition 7](/en/math/set_theory/order_relations#def7){: data-lid="viu7c" })

- $\obj(S)=S$.
- For any $x,y\in S$, there is a unique morphism $x \rightarrow y$ if $x\preceq y$, and $\Hom_S(x,y)$ is empty otherwise.

The composition of two morphisms $x \rightarrow y$ and $y \rightarrow z$ is the morphism $x \rightarrow z$, which exists by the transitivity of $\preceq$. The identity

$$((x \rightarrow y) \rightarrow z)\rightarrow w=x \rightarrow y \rightarrow z \rightarrow w=x \rightarrow (y \rightarrow (z \rightarrow w))$$

then gives associativity. Moreover, by the reflexivity of $\preceq$, for any $x\in S$ the collection $\Hom_S(x,x)$ contains a unique morphism $x \rightarrow x$, and one can check that it plays the role of $\id_x$.
:::

In the definition above we called $\obj(\mathcal{A})$ a *collection* of objects rather than a *set* because it may fail to be a set. Such a collection is usually called a *class*. Every set is a class, but some classes are not sets.

::: Definition 4
Let a category $\mathcal{A}$ be given.

- $\mathcal{A}$ is a *small category* if the collection $\Hom(\mathcal{A})$ of all morphisms of $\mathcal{A}$ is a set.
- $\mathcal{A}$ is a *locally small category* if $\Hom_\mathcal{A}(A_1,A_2)$ is a set for any fixed objects $A_1,A_2\in\mathcal{A}$.
:::

By definition, every small category is locally small. Moreover, if $\mathcal{A}$ is small, then $\obj(\mathcal{A})$ is necessarily a set: for any $A\in\obj(\mathcal{A})$, $\id_A$ is a morphism of $\mathcal{A}$, so we can regard $\obj(\mathcal{A})$ as a subset of the set $\Hom(\mathcal{A})$.

We ignored this point when introducing examples, and we will continue to do so. To be safe, however, we assume that all categories appearing from now on are locally small.

::: Definition 5
A *subcategory* of a category $\mathcal{C}$ consists of subcollections of the objects and morphisms of $\mathcal{C}$ that themselves form a category under the composition and identities inherited from $\mathcal{C}$.
:::

## Isomorphisms

Whenever we introduce a kind of mathematical object, we usually ask when two such objects can be regarded as the same.

::: Definition 6
Let $\mathcal{A}$ be a category, and let $A_1,A_2\in\obj(\mathcal{A})$. We say that $A_1$ and $A_2$ are *isomorphic* if there exist $f\in\Hom_\mathcal{A}(A_1,A_2)$ and $g\in\Hom_\mathcal{A}(A_2,A_1)$ such that the two conditions

$$f\circ g=\id_{A_2},\qquad g\circ f=\id_{A_1}$$

hold. In this case, $f$ and $g$ are called *isomorphisms*, and each is called the *inverse* of the other.
:::

In the situation of the above definition, suppose that the two conditions

$$f\circ g'=\id_{A_2},\qquad g'\circ f=\id_{A_1}$$

also hold for another $g'\in\Hom_\mathcal{A}(A_2,A_1)$. Then the computation

$$g=g\circ\id_{A_2}=g\circ(f\circ g')=(g\circ f)\circ g'=\id_{A_1}\circ g'=g'$$

shows that $g=g'$. Therefore, given $f\in\Hom_\mathcal{A}(A_1,A_2)$, a morphism $g\in\Hom_\mathcal{A}(A_2,A_1)$ satisfying the two conditions of [Definition 6](#def6){: data-lid="pndn6" } is unique if it exists, and we may write $g=f^{-1}$.

In many examples, isomorphisms are the same as bijective morphisms, but this is not always the case. ([\[Topology\] §Continuous Functions, ⁋Example 5](/en/math/topology/continuous_functions#ex5){: data-lid="v4oeg" }) In fact, morphisms in an arbitrary category need not be functions, so it does not even make sense to say that a morphism is a bijection. Instead, we make the following definition.

::: Definition 7
Consider a category $\mathcal{A}$ and a morphism $f:A_1\rightarrow A_2$.

- $f$ is a *monomorphism* if for any two morphisms $g_1,g_2:A_0\rightarrow A_1$, $f\circ g_1=f\circ g_2$ implies $g_1=g_2$.
- $f$ is an *epimorphism* if for any two morphisms $h_1,h_2:A_2\rightarrow A_3$, $h_1\circ f=h_2\circ f$ implies $h_1=h_2$.
- $f$ is a *bimorphism* if it is both a monomorphism and an epimorphism.
:::

::: Proposition 8
Every isomorphism is a bimorphism.
:::
::: Proof
Let $f:A_1\rightarrow A_2$ be an isomorphism. If $g_1,g_2:A_0\rightarrow A_1$ satisfy $f\circ g_1=f\circ g_2$, then

$$g_1=\id_{A_1}\circ g_1=(f^{-1}\circ f)\circ g_1=f^{-1}\circ(f\circ g_1)=f^{-1}\circ(f\circ g_2)=\id_{A_1}\circ g_2=g_2$$

and hence $f$ is a monomorphism. By the same argument, $f$ is also an epimorphism, and therefore a bimorphism.
:::

## $\End(A)$ and $\Aut(A)$

Let $\mathcal{A}$ be a category. For two morphisms $f\in\Hom_\mathcal{A}(A_1,A_2)$ and $g\in\Hom_\mathcal{A}(A_3,A_4)$, the composition $g\circ f$ is well-defined only if $A_2=A_3$. Thus two arbitrary morphisms in a category $\mathcal{A}$ are not always composable.

By contrast, for a fixed $A\in\obj(\mathcal{A})$, the elements of $\Hom_\mathcal{A}(A,A)$ all have domain and codomain $A$, so they can be composed freely. We call these elements *endomorphisms*, and an endomorphism that is also an isomorphism is called an *automorphism*. Hence $\Hom_\mathcal{A}(A,A)$ is not merely a set, but can be regarded as an algebraic structure with the operation $\circ$.

::: Definition 9
Fix a category $\mathcal{A}$ and an object $A\in\obj(\mathcal{A})$.

- The *endomorphism monoid* of $A$ consists of the set $\End_\mathcal{A}(A)=\Hom_\mathcal{A}(A,A)$ together with the composition $\circ$.
- The *automorphism group* of $A$ consists of the set of all isomorphisms in $\End_\mathcal{A}(A)$, denoted by $\Aut_\mathcal{A}(A)$, together with the composition $\circ$.
:::

It is not difficult to see that $\End(A)$ and $\Aut(A)$ satisfy the algebraic definitions of a monoid and a group, respectively. ([\[Algebraic Structures\] §Semigroups, Monoids, and Groups, ⁋Definition 3](/en/math/algebraic_structures/groups#def3){: data-lid="rxsjf" } and [§Semigroups, Monoids, and Groups, ⁋Definition 11](/en/math/algebraic_structures/groups#def11){: data-lid="31qa5" }) In category theory, monoids and groups can be defined as follows.

::: Definition 10
A category with only one object is called a *monoid*. A monoid in which every morphism is an isomorphism is called a *group*.
:::

More generally, we have the following definition.

::: Definition 11
A category in which every morphism is an isomorphism is called a *groupoid*.
:::

In other words, a groupoid has all the properties of a group, except that the group operation need only be defined for certain pairs of elements rather than for all of them.

## Examples of Categories

We now look at ways of constructing new categories from existing ones.

::: Example 12
Let $\mathcal{A},\mathcal{B}$ be two categories. Their *product category* $\mathcal{A}\times \mathcal{B}$ consists of the following data.

- The objects in $\obj(\mathcal{A}\times \mathcal{B})$ are the pairs $(A,B)$ with $A\in\obj(\mathcal{A}),B\in\obj(\mathcal{B})$.
- For any $(A_1,B_1),(A_2,B_2)\in\obj(\mathcal{A}\times \mathcal{B})$, the elements of $\Hom_{\mathcal{A}\times \mathcal{B}}((A_1,B_1),(A_2,B_2))$ are the pairs $(f,g)$ with $f\in\Hom_\mathcal{A}(A_1,A_2),g\in\Hom_\mathcal{B}(B_1,B_2)$.
- For any $(A,B)\in\obj(\mathcal{A}\times \mathcal{B})$, the identity at $(A,B)$ is $(\id_A,\id_B)$.
- The composition of $(f_1,g_1):(A_1,B_1)\rightarrow(A_2,B_2)$ and $(f_2,g_2):(A_2,B_2)\rightarrow(A_3,B_3)$ is $(f_2\circ f_1,g_2\circ g_1)\in\Hom((A_1,B_1),(A_3,B_3))$.
:::

::: Example 13
Let a category $\mathcal{A}$ be given, and fix $A\in\obj(\mathcal{A})$.

- The *slice category over $A$* of $\mathcal{A}$, denoted by $\mathcal{A}_{/A}$, consists of the following data.
  - The objects of $\mathcal{A}_{/A}$ are the morphisms of $\mathcal{A}$ of the form $f:A_1\rightarrow A$.
  - For any $(A_1\overset{f_1}{\rightarrow}A)\in\obj(\mathcal{A}_{/A})$ and $(A_2\overset{f_2}{\rightarrow}A)\in\obj(\mathcal{A}_{/A})$, a morphism from $f_1$ to $f_2$ is a morphism $g:A_1\rightarrow A_2$ satisfying $f_1=f_2\circ g$.
- The *slice category under $A$* of $\mathcal{A}$, denoted by ${}_{A/}\mathcal{A}$, consists of the following data.
  - The objects of ${}_{A/}\mathcal{A}$ are the morphisms of $\mathcal{A}$ of the form $f:A\rightarrow A_1$.
  - For any $(A\overset{f_1}{\rightarrow}A_1)\in\obj({}_{A/}\mathcal{A})$ and $(A\overset{f_2}{\rightarrow}A_2)\in\obj({}_{A/}\mathcal{A})$, a morphism from $f_1$ to $f_2$ is a morphism $g:A_1\rightarrow A_2$ satisfying $f_2=g\circ f_1$.
:::

---

**References**

**[Rie]** Emily Riehl. *Category Theory in Context*. Dover Publications, 2016.

---
