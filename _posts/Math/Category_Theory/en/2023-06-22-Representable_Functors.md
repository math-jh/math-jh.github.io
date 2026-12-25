---
title: "Representable Functors"
description: "A representable functor is a functor naturally isomorphic to a Hom functor. The Yoneda lemma gives a one-to-one correspondence between natural transformations into an arbitrary functor and elements of that functor."
excerpt: "The definition of representable functors and the Yoneda lemma"

categories: [Math / Category Theory]
permalink: /en/math/category_theory/representable_functors
sidebar: 
    nav: "category_theory-en"

date: 2023-06-22
weight: 4
translated_at: 2026-08-19T16:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-03T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Yoneda lemma

Any object $A$ of a (locally small) category $\mathcal{A}$ defines two functors

$$\Hom_\mathcal{A}(A,-):\mathcal{A}\rightarrow\Set,\qquad \Hom_\mathcal{A}(-,A):\mathcal{A}\rightarrow\Set$$

of which the first is covariant and the second is contravariant. ([§Functor, ⁋Example 4](/en/math/category_theory/functors#ex4){: data-lid="4fnzo" })

::: Definition 1
Let a category $\mathcal{A}$ be given.

1. A covariant functor $F:\mathcal{A}\rightarrow\Set$ is called a *representable functor* if there exists an object $A\in\obj(\mathcal{A})$ such that $F$ and $\Hom_\mathcal{A}(A,-)$ are naturally isomorphic.
2. A contravariant functor $F:\mathcal{A}\rightarrow\Set$ is called a *representable functor* if there exists an object $A\in\obj(\mathcal{A})$ such that $F$ and $\Hom_\mathcal{A}(-,A)$ are naturally isomorphic.

For any functor $F$, a choice of an object $A\in\obj(\mathcal{A})$ and a natural isomorphism as above is called a *representation* of $F$.
:::

::: Example 2
For example, $\id_\Set:\Set \rightarrow \Set$ is representable. Indeed, for any singleton $\ast$ there is a natural isomorphism

$$\id_\Set\cong\Hom_\Set(\ast,-)$$

For any set $A$, the bijection

$$\id_\Set(A)=A\rightarrow\Hom_\Set(\ast,A)$$

sends an element $a$ of $A$ to the function $a:\ast\rightarrow A$ whose image is $a$. Conversely, the image of a function $\ast\rightarrow A$ determines an element of $A$. To see that this correspondence is natural, let $f:A \rightarrow B$ be any function, let $a\in A$, and set $b=f(a)$. The image of $b$ under $\id_\Set(B)\rightarrow\Hom_\Set(\ast,B)$ is the function $b:\ast \rightarrow B$, which is precisely the composite $\ast\overset{a}{\rightarrow}A\overset{f}{\rightarrow}B$.
:::

The most important theorem in this context is the following Yoneda lemma.

::: Theorem 3 (Yoneda)
For any functor $F:\mathcal{A}\rightarrow\Set$ and any $A\in\obj(\mathcal{A})$, there is a bijection of sets

$$\Phi:\{\text{natural transformations from $\Hom_\mathcal{A}(A,-)$ to $F$}\}\rightarrow F(A);\qquad \alpha\mapsto \alpha_A(\id_A)$$

:::
::: Proof
Let us first look briefly at how this function works. A natural transformation from $\Hom_\mathcal{A}(A,-)$ to $F$ consists of a function $\alpha_X$ from $\Hom_\mathcal{A}(A,X)$ to $F(X)$ for each object $X$. In particular, when $X=A$, $\alpha_A$ is a function from $\Hom_\mathcal{A}(A,A)$ to $F(A)$, and since $\id_A\in\Hom_\mathcal{A}(A,A)$, we have $\alpha_A(\id_A)\in F(A)$.

To show that this function is a bijection, it suffices to construct its inverse. That is, from each element $x\in F(A)$ we must produce a natural transformation $\Psi(x)$, which in turn consists of a function $\Psi(x)_X:\Hom_\mathcal{A}(A,X)\rightarrow F(X)$ for each object $X$ of $\mathcal{A}$. If $\Psi(x)$ is to be a natural transformation, the following diagram must commute.

{% diagram Math/Category_Theory/Representable_Functors-1.svg width="15.14em" alt="naturality" %}

Consider again $\id_A\in\Hom_\mathcal{A}(A,A)$. Its image along the upper-right path is $F(f)(\Psi(x)_A(\id_A))$, and its image along the lower-left path is $\Psi(x)_X(f)$. Hence

$$\Psi(x)_X(f)=F(f)(\Psi(x)_A(\id_A))$$

must hold. On the other hand, for $\Psi$ to be the inverse of $\Phi$ we need $(\Phi\circ\Psi)(x)=x$, and unwinding the definitions, this means that $\Psi(x)_A(\id_A)$ must be exactly $x$. We are therefore forced to define $\Psi(x)$ by the formula

$$\Psi(x)_X(f)=F(f)(x)$$

That $\Psi(x)$ defined in this way is indeed a natural transformation follows immediately from the functoriality of $F$. For any morphism $g:X\rightarrow Y$ and any $f\in\Hom_\mathcal{A}(A,X)$, we have

$$\Psi(x)_Y(g\circ f)=F(g\circ f)(x)=F(g)(F(f)(x))=F(g)(\Psi(x)_X(f))$$

and since $\Hom_\mathcal{A}(A,g)(f)=g\circ f$, the naturality square for $\Psi(x)$ commutes.

We now verify that $\Phi$ and $\Psi$ are inverses of each other. For any $x\in F(A)$, the definition of $\Psi$ and the identity $F(\id_A)=\id_{F(A)}$ give $\Phi(\Psi(x))=\Psi(x)_A(\id_A)=F(\id_A)(x)=x$, so $\Phi\circ\Psi=\id_{F(A)}$. Conversely, let $\alpha$ be any natural transformation from $\Hom_\mathcal{A}(A,-)$ to $F$. The computation above for $\Psi(x)$ used only naturality, so it applies equally to $\alpha$ and gives $\alpha_X(f)=F(f)(\alpha_A(\id_A))$. The right-hand side is equal to $\Psi(\Phi(\alpha))_X(f)$, and $X$ and $f$ were arbitrary, so $\alpha=\Psi(\Phi(\alpha))$. That is, $\Psi\circ\Phi$ is also the identity function.
:::

Moreover, if we regard both sides as functors from $\mathcal{A}\times\Fun(\mathcal{A},\Set)$ to $\Set$, this bijection is natural in both $\mathcal{A}$ and $\Fun(\mathcal{A},\Set)$. We only mention this fact in passing, since we will not use it right away, but its proof is no harder than the one above. By duality, there is also a Yoneda lemma for contravariant functors.

::: Theorem 4 (Yoneda)
For any contravariant functor $F:\mathcal{A}\rightarrow\Set$ and any $A\in\obj(\mathcal{A})$, there is a bijection of sets

$$\Phi:\{\text{natural transformations from $\Hom_\mathcal{A}(-,A)$ to $F$}\}\rightarrow F(A);\qquad \alpha\mapsto \alpha_A(\id_A)$$

:::

For ease of exposition, we treat only covariant functors in the rest of this post, but everything carries over to contravariant functors in the obvious way.

## Universal property

In [Definition 1](#def1){: data-lid="6kanm" }, we agreed to call the choice of an object $A$ together with a natural isomorphism $F\cong\Hom_\mathcal{A}(A,-)$ a *representation*. By [Theorem 3](#thm3){: data-lid="jgko5" }, however, choosing a natural isomorphism amounts to picking a suitable element of $F(A)$. We give this element a name.

::: Definition 5
Let $F:\mathcal{A}\rightarrow\Set$ be a representable functor. For a natural isomorphism $\alpha:\Hom_\mathcal{A}(A,-)\cong F$, the element $x=\alpha_A(\id_A)\in F(A)$ corresponding to it by [Theorem 3](#thm3){: data-lid="6irrk" } is called a *universal element*, and $A$ and $x$ together are called a *universal property*.
:::

The following example makes this more intuitive.

::: Example 6
Fix two $k$-vector spaces $V,W$, and define a functor $\operatorname{Bilin}(V,W;-)$ from the category $\Vect_k$ to $\Set$ by

$$\operatorname{Bilin}(V,W;U)=\{\text{bilinear maps from $V\times W$ to $U$}\}$$

It is well known that this functor is representable. That is, there exist a $k$-vector space $V\otimes W$ and a natural isomorphism

$$\Hom_{\Vect_k}(V\otimes W,-)\cong\operatorname{Bilin}(V,W;-)$$

By the Yoneda lemma, this natural isomorphism is determined by a single element of $\operatorname{Bilin}(V,W;V\otimes W)$, namely a bilinear map from $V\times W$ to $V\otimes W$.

In other words, the universal property of the tensor product consists of the object $V\otimes W$ and the universal element $V\times W\rightarrow V\otimes W$, and the natural isomorphism above says precisely that every bilinear map from $V\times W$ to $U$ (right-hand side) gives a unique $k$-linear map $V\otimes W\rightarrow U$ (left-hand side).
:::

This example shows how objects defined by universal properties in various fields are in fact of the above form. From the standpoint of category theory alone, however, we have so far no reason to call them universal properties, other than that [Definition 5](#def5){: data-lid="3ep3j" } gave them this name.  
To justify the name, we call an object $I$ of a category $\mathcal{A}$ an *initial object* if for every object $A$ there is a unique morphism $I\rightarrow A$. A *terminal object* is defined similarly. Then [Proposition 8](#prop8){: data-lid="w26fy" } provides the justification: all such objects can be regarded as initial (or terminal) objects of a suitable category. To explain this, we need the following definition.

::: Definition 7
The *category of elements* of a functor $F: \mathcal{A}\rightarrow \Set$ is the category $\int F$ consisting of the following data.

- The objects of $\int F$ are the pairs $(A,x)$ with $A\in \mathcal{A}$ and $x\in F(A)$.
- A morphism $(A_1,x_1) \rightarrow (A_2, x_2)$ in $\int F$ is a morphism $f$ in $\mathcal{A}$ satisfying $F(f)(x_1)=x_2$.
:::

For example, the category of elements of $\Hom_{\mathcal{A}}(A,-):\mathcal{A}\rightarrow\Set$ consists of the following data.

- The objects of $\int \Hom_\mathcal{A}(A,-)$ are the pairs $(X,\pi)$ with $X\in \mathcal{A}$ and $\pi\in \Hom_\mathcal{A}(A,X)$.
- A morphism $f:(X_1,\pi_1)\rightarrow(X_2,\pi_2)$ in $\int \Hom_\mathcal{A}(A,-)$ is a morphism in $\mathcal{A}$ satisfying $\pi_2=\Hom_\mathcal{A}(A,f)(\pi_1)=f\circ\pi_1$.

That is, $\int\Hom_\mathcal{A}(A,-)$ is the slice category ${}_{A/}\mathcal{A}$ under $A$.

We are now ready to prove the following proposition.

::: Proposition 8
A functor $F:\mathcal{A}\rightarrow\Set$ is representable if and only if $\int F$ has an initial object.
:::
::: Proof
If $F$ is representable, there exist an object $A$ and a natural isomorphism $\alpha$ giving $F\cong\Hom_\mathcal{A}(A,-)$. This yields an isomorphism $(X,x)\mapsto (X,\alpha_X(x))$ from $\int F$ to $\int\Hom_\mathcal{A}(A,-)$. But $\int\Hom_\mathcal{A}(A,-)={}_{A/}\mathcal{A}$ has the initial object $\id_A$.

Conversely, suppose that $\int F$ has an initial object $(A,x)$. We must construct a natural isomorphism $\Hom_\mathcal{A}(A,-)\Rightarrow F$. By [Theorem 3](#thm3){: data-lid="p9662" }, there is a bijection

$$\Phi:\{\text{natural transformations from $\Hom_\mathcal{A}(A,-)$ to $F$}\}\rightarrow F(A)$$

and in proving that it is a bijection we defined, for each $x\in F(A)$, a natural transformation $\Psi(x):\Hom_\mathcal{A}(A,-)\Rightarrow F$ by the formula

$$\Psi(x)_X(f)=F(f)(x)$$

Now $(A,x)$ being initial in $\int F$ means that for any $(X,y)\in\int F$ there is a unique morphism $f:A \rightarrow X$ in $\mathcal{A}$ such that $F(f)(x)=y\in F(X)$. By the formula above, $F(f)(x)=\Psi(x)_X(f)$. Since $y$ can be any element of $F(X)$ for fixed $X$, this says that for every $y\in F(X)$ there is a unique $f\in\Hom_\mathcal{A}(A,X)$ satisfying $y=\Psi(x)_X(f)$. Hence $\Psi(x)_X$ is an isomorphism, and since $X$ was also arbitrary, $\Psi(x)$ is a natural isomorphism from $\Hom_\mathcal{A}(A,-)$ to $F$.
:::

Since an initial object of any category is unique up to unique isomorphism, a universal property is also unique up to unique isomorphism.

---

**References**

**[Rie]** Emily Riehl. *Category Theory in Context*. Dover Publications, 2016.

---
