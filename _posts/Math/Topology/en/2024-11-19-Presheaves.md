---
title: "Presheaves"
description: "We define presheaves as contravariant functors on the open sets of a topological space, and use the gluing lemma to prove when continuous functions can be extended. We then discuss examples of presheaves, stalks, and presheaf morphisms."
excerpt: "The gluing lemma and the definition of a presheaf"

categories: [Math / Topology]
permalink: /en/math/topology/presheaves
sidebar: 
    nav: "topology-en"

date: 2024-11-19
weight: 8
translated_at: 2026-06-03T06:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-09T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Gluing lemma

By [§Subspaces, ⁋Proposition 8](/en/math/topology/subspaces#prop8){: data-lid="o5hv3" }, if $f:X \rightarrow Y$ is a continuous function, then its restrictions to a family of subsets satisfying one of the two conditions in [§Subspaces, ⁋Proposition 6](/en/math/topology/subspaces#prop6){: data-lid="ifhee" } are continuous. In particular, this applies in the following two cases.

1. $(A_i)$ is an open covering of $X$.
2. $(A_i)$ is a locally finite closed covering of $X$.

Conversely, given such a family $(A_i)$ and continuous functions $f_i$ defined on its members, we may ask whether they determine a continuous function on $X=\bigcup A_i$.

::: Lemma 1
Let $X$ be a topological space, and let $(A_i)$ be a family of subsets satisfying one of the two conditions in [§Subspaces, ⁋Proposition 6](/en/math/topology/subspaces#prop6){: data-lid="btg09" }. If a family $(f_i: A_i \rightarrow Y)$ of continuous functions satisfies the condition

$$f_i\vert_{A_i\cap A_j}=f_j\vert_{A_i\cap A_j}\qquad\text{for all $i,j$}$$

then the function $f:X \rightarrow Y$ obtained by extending them is continuous.
:::
::: Proof
The function $f$ exists by [\[Set Theory\] §Sum of Sets, ⁋Proposition 2](/en/math/set_theory/sum_of_sets#prop2){: data-lid="jm8pb" }, and its continuity follows from [§Subspaces, ⁋Proposition 8](/en/math/topology/subspaces#prop8){: data-lid="xv91t" }.
:::

## Presheaves of continuous functions

In much of mathematics, and especially in geometry, the structures of interest are topological spaces equipped with additional data. To study them, we need tools for handling the process above.

Let $\Open(X)$ denote the ordered set $(\mathcal{T}, \subseteq)$ viewed as a category. Its objects are the open sets, and there is a unique arrow $U\hookrightarrow V$ whenever $U\subseteq V$.

::: Definition 2
For a topological space $X$, a contravariant functor $\mathcal{F}:\Open(X) \rightarrow \Set$ is called a *presheaf* of sets on $X$.
:::

Presheaves are commonly denoted by $\mathcal{F}$ or $\mathcal{F}$, and of the two the calligraphic $\mathcal{F}$ is slightly more natural. Since we already use this typeface for topologies, however, we use the script typeface within the topology category.

Since $\mathcal{F}$ is contravariant, each inclusion $U\hookrightarrow V$ of open sets gives a morphism $\rho_{VU}: \mathcal{F}(V)\rightarrow \mathcal{F}(U)$. Since $\mathcal{F}$ preserves composition, we must have $\rho_{WU}=\rho_{VU}\circ\rho_{WV}$ for any $U\hookrightarrow V\hookrightarrow W$.

::: Example 3
Let $X, Y$ be topological spaces, and define $\mathcal{F}$ as follows.

- For any open set $U$, $\mathcal{F}(U)=\Hom_\Top(U, Y)$.
- For open sets $U\subseteq V$, $\rho_{VU}:\mathcal{F}(V) \rightarrow \mathcal{F}(U)$ is the restriction map, which restricts continuous functions on $V$ to $U$.

Then $\mathcal{F}$ is a presheaf.
:::

As a variant, given a projection $p:Y \rightarrow X$, we can consider the presheaf $\mathcal{F}$ that assigns to each open set $U$ the collection of continuous sections of $p$ over $U$ ([\[Set Theory\] §Retraction and Section, ⁋Definition 2](/en/math/set_theory/retraction_and_section#def2){: data-lid="vr0o9" }). Generalizing this, we make the following definition.

::: Definition 4
Let $\mathcal{F}$ be a presheaf on a topological space $X$.

- For any open set $U\subseteq X$, the elements of $\mathcal{F}(U)$ are called *sections* over $U$. In particular, the elements of $\mathcal{F}(X)$ are called *global sections*.
- For open sets $U\subseteq V$, the map $\rho_{VU}:\mathcal{F}(V) \rightarrow \mathcal{F}(U)$ is called the *restriction map* from $V$ to $U$. 
- For open sets $U\subseteq V$ and $s\in \mathcal{F}(V)$, we write $\rho_{VU}(s)\in \mathcal{F}(U)$ simply as $s\vert_U$.
:::

In [Definition 2](#def2){: data-lid="yvxpx" }, $\Set$ can also be replaced by another suitable category, such as $\Ab$. For instance, if $Y=\mathbb{R}$ in [Example 3](#ex3){: data-lid="tjnzz" }, then the addition on $\mathbb{R}$ allows us to add continuous functions, and $\mathcal{F}(U)$ becomes an abelian group. In such a case, $\mathcal{F}$ is called a presheaf of abelian groups on $X$. For convenience, we call a presheaf $\mathcal{F}: \Open(X)^\op \rightarrow \mathcal{A}$ an $\mathcal{A}$-valued presheaf. Presheaves satisfying the gluing condition of [Lemma 1](#lem1){: data-lid="9yqhp" } are called sheaves, which we define in the next post.

## Examples of presheaves

We now look at several examples of presheaves.

::: Example 5 (Skyscraper sheaf)
Fix a topological space $X$, a point $i_x:\{x\}\hookrightarrow X$, and an object $A\in \mathcal{A}$. The formula

$$(i_x)_\ast A(U)=\begin{cases}A&\text{if $x\in U$,}\\T&\text{if $x\not\in U$,}\end{cases}\qquad \text{$T$ a terminal object in $\mathcal{A}$}$$

together with the restriction maps given by $\id_A$ or by the terminal object $T$, defines a presheaf. This is called the *skyscraper sheaf*.
:::

::: Example 6 (Constant presheaf)
Again fix a topological space $X$ and an object $A\in \mathcal{A}$. Assigning $A$ to every open set and taking every restriction map to be $\id_A$ defines a presheaf, called the *constant presheaf*.
:::

The following examples show how to obtain new presheaves from an arbitrary presheaf.

::: Example 7
Let $\mathcal{F}$ be a presheaf on $X$. For any open set $U$, we can define $\mathcal{F}\vert_U$ by

$$\mathcal{F}\vert_U(V)=\mathcal{F}(V)\quad\text{for all open $V\subseteq U$}$$

Then $\mathcal{F}\vert_U$ is a presheaf. ([§Subspaces, ⁋Lemma 2](/en/math/topology/subspaces#lem2){: data-lid="9cnyb" }) 
:::

::: Example 8 (Pushforward)
Fix a continuous function $f:X \rightarrow Y$, and let $\mathcal{F}$ be a presheaf on $X$. The *pushforward* $f_\ast \mathcal{F}$ of $\mathcal{F}$ along $f$ is defined by

$$f_\ast \mathcal{F}(U)=\mathcal{F}(f^{-1}(U))$$
:::

## Stalks

A function on $X$ is of course determined by its values at the points $x\in X$. The difference from a function on the mere set $X$ is that the topology on $X$ also lets us examine what happens near the point $x$. This intuition leads to the following definition.

::: Definition 9
Let $\mathcal{F}$ be a presheaf on a topological space $X$. For any point $x\in X$, the *stalk* $\mathcal{F}_x$ at $x$ is defined by

$$\mathcal{F}_x=\varinjlim_{x\in U}\mathcal{F}(U)$$

The elements of $\mathcal{F}_x$ are called *germs* at $x$.
:::

In particular, if $\mathcal{F}$ takes values in a cocomplete category, then $\mathcal{F}_x$ is always well-defined. In a concrete category, writing out the colimit explicitly gives

$$\mathcal{F}_x=\{(s,U)\mid x\in U\in\mathcal{T},s\in\mathcal{F}(U)\}/\mathnormal{\sim}$$

where the equivalence relation $\sim$ is defined by

$$(s,U)\sim(t,V)\iff\text{$\exists$ open neighborhood $W\subseteq U\cap V$ of $x$ satisfying $\rho_{UW}(s)=\rho_{VW}(t)$}$$

Intuitively, an element $(s,U)$ of $\mathcal{F}_x$ carries the value $s(x)$ at $x$ together with local information[^1] about $s$ near $x$. For convenience, for any $s\in \mathcal{F}(U)$, we write $s_x$ for the image of $s$ under $\mathcal{F}(U) \rightarrow \mathcal{F}_x$.

So far a presheaf is less a geometric object than a way of attaching algebraic information, but it can also be turned into a geometric object. Let $\mathcal{F}$ be a presheaf on a topological space $X$, and consider the set

$$\Spe(\mathcal{F})=\coprod_{x\in X} \mathcal{F}_x=\{(x,\xi)\mid x\in X, \xi\in \mathcal{F}_x\}$$

Any open set $U\subseteq X$ and any $s\in \mathcal{F}(U)$ determine a function
 
$$\tilde{s}:U \rightarrow \Spe(\mathcal{F}); \quad x\mapsto (x,s_x)$$

We endow $\Spe(\mathcal{F})$ with the final topology defined by the family of these functions ([§Initial and Final Topology, ⁋Definition 4](/en/math/topology/initial_and_final_topology#def4){: data-lid="ywi2i" }), and call the resulting space the *étalé space* of $\mathcal{F}$.

## Morphisms of presheaves

::: Definition 10
A *presheaf morphism* between two presheaves $\mathcal{F}, \mathcal{G}:\Open(X) \rightarrow \mathcal{A}$ on a fixed topological space $X$ is a natural transformation between them.
:::

In other words, the category of $\mathcal{A}$-valued presheaves on $X$ is the functor category $[\Open(X)^\op, \mathcal{A}]$. We denote it by $\PSh(X; \mathcal{A})$, or simply by $\PSh(X)$ when no confusion can arise. Incidentally, the $f_\ast$ of [Example 8](#ex8){: data-lid="9024c" } is a functor $\PSh(X; \mathcal{A})\rightarrow \PSh(Y; \mathcal{A})$.

With [Example 3](#ex3){: data-lid="sr494" } as our guide, the map $\phi(U):\mathcal{F}(U) \rightarrow \mathcal{G}(U)$ for an open set $U$ can be thought of as the restriction of $\phi:\mathcal{F}\rightarrow \mathcal{G}$ to $U$. For this reason we often write $\phi\vert_U$ instead of $\phi(U)$.

The universal property of the colimit cone yields the following proposition.

::: Proposition 11
Let $\phi:\mathcal{F}\rightarrow\mathcal{G}$ be a morphism of presheaves on a topological space $X$. Then for any $x\in X$, $\phi$ naturally induces a morphism $\phi_x:\mathcal{F}_x\rightarrow\mathcal{G}_x$ of stalks.
:::

The following examples belong under [Examples of presheaves](#examples-of-presheaves){: data-lid="mjdmf" } above, but were postponed because presheaf morphisms had not yet been defined.

::: Example 12 (Sheaf Hom)
For two fixed presheaves $\mathcal{F}, \mathcal{G}$ and any $U$, define

$$\sHom(\mathcal{F},\mathcal{G})(U)=\Hom_{\PSh(U)}(\mathcal{F}\vert_U, \mathcal{G}\vert_U)$$
:::

::: Example 13 (Product)
The product $\prod_{i\in I} \mathcal{F}_i$ of a family $(\mathcal{F}_i:\Open(X) \rightarrow \Set)_{i\in I}$ of presheaves on a topological space $X$ can be defined by

$$\left(\prod_{i\in I} \mathcal{F}_i\right)(U)=\prod_{i\in I} \mathcal{F}_i(U)$$
:::

Definitions of this kind transfer structures on the category $\mathcal{A}$, such as products, coproducts, limits, colimits, and monoidal products, to $\PSh(X; \mathcal{A})$. In particular, $\PSh(X; \Ab)$ inherits the monoidal structure $(\Ab,\otimes, \mathbb{Z})$ on $\Ab$, and its category of monoid objects is $\PSh(X; \Ring)$. The following example can be understood in the same way.

::: Example 14
For a $\Ring$-valued presheaf $\mathcal{O}_X$ on a topological space $X$, a left $\mathcal{O}_X$-module object $\mathcal{F}\in\PSh(X;\Ab)$ is simply called an $\mathcal{O}_X$-module.
:::

## Abelian presheaves

So far we have paid no attention to the category in which a presheaf takes its values. We now turn specifically to presheaves with values in the category $\Ab$.

::: Definition 15
For a topological space $X$, a contravariant functor $\Open(X)\rightarrow\Ab$ is called an *abelian presheaf*.
:::

::: Definition 16
Let $\phi:\mathcal{F}\rightarrow\mathcal{G}$ be a morphism of abelian presheaves on a topological space $X$. The *presheaf kernel* $\ker\phi$ of $\phi$ consists of the following data.

- For each open set $U\subseteq X$, the assignment $U\mapsto \ker(\phi(U))$.
- For each pair of open sets $U\subseteq V$, the restriction map $\rho_{VU}:\ker(\phi(V))\rightarrow\ker(\phi(U))$ uniquely determined by the following diagram.
  
  {% diagram Math/Topology/Presheaves-1.svg width="20.50em" alt="presheaf_kernel-1" %}
:::

Here $\rho_{VU}$ is uniquely determined by the universal property of $\ker(\phi(U))$.

::: Lemma 17
The $\ker\phi$ defined above is an (abelian) presheaf on $X$.
:::
::: Proof
Let $U\subseteq V\subseteq W$ be open sets. By the diagram

{% diagram Math/Topology/Presheaves-2.svg width="21.41em" alt="presheaf_kernel-2" %}

and the universal property of the kernel, both $\rho_{VU}\circ\rho_{WV}$ and $\rho_{WU}$ factor the composite $\ker\phi(W) \rightarrow \mathcal{F}(W) \rightarrow \mathcal{F}(U)$ through $\ker\phi(U)$, so they are equal by uniqueness.
:::

In the same way, one can define the *presheaf cokernel*, *presheaf image*, *presheaf coimage*, *presheaf quotient*, and so on. Addition is defined on each open set, and the morphism from the coimage to the image is likewise an isomorphism on each open set. Hence the category $\PSh(X;\Ab)$ of abelian presheaves on a topological space $X$ is an abelian category.
  
---
**References**

**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/). 

---

[^1]: For example, if $X=\mathbb{R}$, then to define the derivative at a point $x$ of $\mathbb{R}$ it suffices to know the values of $f$ on a very small neighborhood of $x$. In this sense, $f'(x)$ is one piece of the local information carried by $x$.
