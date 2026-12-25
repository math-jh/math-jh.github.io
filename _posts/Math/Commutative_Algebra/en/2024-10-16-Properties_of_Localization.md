---
title: "Properties of Localization"
description: "We prove that the localization of rings and the localization of modules are closely related, study how localization interacts with Hom and tensor products, and show that the localization of a ring is a flat module."
excerpt: "Compatibility of localization with Hom and tensor, and local properties"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/properties_of_localization
sidebar: 
    nav: "commutative_algebra-en"

date: 2024-10-16
weight: 3
translated_at: 2026-05-30T17:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-04T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now study further properties of localization. Our first goal is to prove that the localization of modules and the localization of rings, both defined in the previous post, are closely related. Throughout this post, we fix a ring $A$, a multiplicative subset $S$ of $A$, and an $A$-module $M$. 

## Localization and Hom, Tensor

We begin with a lemma. The function $S^{-1}A\times M \rightarrow  S^{-1}M$ defined by $(r/u, x)\mapsto rx/u$ is $A$-bilinear, and therefore induces an $A$-linear map $S^{-1}A\otimes_A M \rightarrow S^{-1}M$. ([\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 5](/en/math/algebraic_structures/operations_of_modules#thm5){: data-lid="t8y44" }) 

::: Lemma 1
The $A$-linear map defined above is an isomorphism.
:::
::: Proof
It suffices to construct an inverse. We first define a function from $M\times S$ to $S^{-1}A\otimes_AM$ by

$$(x,s)\mapsto \frac{1}{s}\otimes x$$

This function induces a well-defined $A$-linear map from $S^{-1}M$ to $S^{-1}A\otimes_AM$. To see this, it suffices to show that it is compatible with the equivalence relation on $M\times S$. Suppose, then, that two elements of $M\times S$ satisfy $(x,s)\sim (x',s')$. There exists $t\in S$ such that $tsx'=ts'x$, and hence

$$\frac{1}{tss'}\otimes ts'x=\frac{1}{tss'}\otimes tsx'$$

Since $ts',ts\in A$, we can move $ts'$ on the left-hand side and $ts$ on the right-hand side across $\otimes$ to obtain

$$\frac{1}{s}\otimes x=\frac{1}{s'}\otimes x'$$

The resulting map is clearly $A$-linear and inverse to the map $S^{-1}A\otimes_A M \rightarrow S^{-1}M$ defined above.
:::

In particular, this lemma also gives the functoriality of the localization of modules. For any $u: M \rightarrow M'$, we define $S^{-1}M \rightarrow S^{-1}M'$ by identifying the source and target of

$$S^{-1}A\otimes_A u: S^{-1}A\otimes_AM \rightarrow S^{-1}A\otimes_AM'$$

with the localizations. The tensor product is only right exact in general, but here it is an exact functor.

::: Proposition 2
$S^{-1}A$ is a flat $A$-module. ([\[Multilinear Algebra\] §Projective, Injective, and Flat Modules, ⁋Definition 7](/en/math/multilinear_algebra/various_modules#def7){: data-lid="4i7jv" })
:::
::: Proof
Let $u:M \rightarrow M'$ be an injective $A$-linear map. We must show that $S^{-1}A\otimes_A u$ is injective, and by [Lemma 1](#lem1){: data-lid="pirbk" } it suffices to show that the linear map $S^{-1}M \rightarrow S^{-1}M'$ is injective. Suppose that the image $u(x)/s$ of some $x/s\in S^{-1}M$ is $0$ in $S^{-1}M'$. Since $u(x)/s=0/1$, there exists $t\in S$ such that 

$$tu(x)=u(tx)=0$$

and since $u$ is injective, we must have $tx=0$ in $M$. Then in $S^{-1}M$ we have

$$\frac{x}{s}=\frac{tx}{ts}=\frac{0}{ts}=0$$

which is the desired result. 
:::

## Properties Determined by Localization

By [Proposition 2](#prop2){: data-lid="432mt" } above and the right exactness of the tensor product, if $u:M \rightarrow M'$ is injective (resp. surjective, bijective), then so is the induced map $S^{-1}M \rightarrow S^{-1}M'$. [Proposition 4](#prop4){: data-lid="urbx0" } can be regarded as a kind of (strong) converse. To prove it, we first need the following lemma.

::: Lemma 3
Let $M$ be an $A$-module, and for each maximal ideal $\mathfrak{m}$ of $A$ consider the localization $\epsilon_\mathfrak{m}:M \rightarrow M_\mathfrak{m}$. Then an element $x$ of $M$ is $0$ if and only if $\epsilon_\mathfrak{m}(x)=0$ for *every* maximal ideal $\mathfrak{m}$ of $A$.
:::
::: Proof
One direction is obvious, so it suffices to prove the converse. For a fixed maximal ideal $\mathfrak{m}$, the condition $\epsilon_\mathfrak{m}(x)=0$ is equivalent to $\ann(x)$ not being contained in $\mathfrak{m}$. By assumption, then, $\ann(x)$ is an ideal not contained in *any* maximal ideal of $A$, and the only such ideal is $A$ itself. Thus $\ann(x)=A$, which completes the proof.
:::

This gives the following proposition.

::: Proposition 4
An $A$-linear map $u:M \rightarrow N$ is a monomorphism (resp. epimorphism, isomorphism) if and only if $u_\mathfrak{m}: M_\mathfrak{m} \rightarrow N_\mathfrak{m}$ is one for every maximal ideal $\mathfrak{m}$.
:::

To prove this, it suffices to apply [Lemma 3](#lem3){: data-lid="lsenz" } to the kernel and cokernel.

The following proposition will be used often, so its statement is worth remembering even if one skips the proof.

::: Proposition 5
Fix a ring $A$ and an $A$-algebra $E$. Then for any $A$-modules $M,N$, the $E$-module homomorphism

$$\alpha: E\otimes_A\Hom_A(M,N) \rightarrow\Hom_E(E\otimes_A M, E\otimes_AN);\qquad (1\otimes f)\mapsto \id_E\otimes_A f$$

is well-defined. In particular, if $E$ is a flat $A$-module and $M$ is finitely presented, then $\alpha$ is an isomorphism.
:::
::: Proof
It is obvious that $\alpha$ is well-defined. Now suppose that $E$ is a flat $A$-module. If $M=A$, then

$$\alpha: E\otimes_A\Hom_A(A, N) \rightarrow\Hom_E(E\otimes_AA, E\otimes_AN)$$

fits into the commutative diagram

{% diagram Math/Commutative_Algebra/Properties_of_Localization-1.svg width="24.80em" alt="simplest_case" %}

so the proposition holds. Here the vertical maps come from the isomorphisms

$$\Hom_A(A,N)\cong N,\qquad \Hom_E(E\otimes_AA,E\otimes_AN)\cong\Hom_E(E,E\otimes_AN)\cong E\otimes_AN$$

Since $\Hom$ and $\otimes$ commute with finite direct sums, the proposition also holds for a flat $A$-module $E$ and any finitely generated free $A$-module $M$. Finally, if $M$ is finitely presented, we choose a free presentation

$$F \rightarrow G \rightarrow M \rightarrow 0$$

with $F,G$ finitely generated free $A$-modules, and apply the four lemma to the commutative diagram

{% diagram Math/Commutative_Algebra/Properties_of_Localization-2.svg width="47.74em" alt="general_case" %}
:::

We now apply this to a short exact sequence

$$0 \rightarrow M \rightarrow L \rightarrow N \rightarrow 0$$

This sequence is split exact if and only if

$$0 \rightarrow \Hom_\rMod{A}(K,M) \rightarrow \Hom_\rMod{A}(K,L)\rightarrow \Hom_\rMod{A}(K,N) \rightarrow 0$$

is split exact for every $A$-module $K$. Moreover, the proof of [\[Multilinear Algebra\] §Hom and the Tensor Product, ⁋Proposition 1](/en/math/multilinear_algebra/hom_and_tensor#prop1){: data-lid="2lt05" } shows that it is enough for this sequence to be exact when $K=N$. That is, if

$$\Hom_\rMod{A}(N,L) \rightarrow \Hom_\rMod{A}(N,N) \rightarrow 0$$

is surjective, then the original exact sequence $0 \rightarrow M \rightarrow L \rightarrow N \rightarrow 0$ is split exact. Thus we obtain the following.

::: Corollary 6
Consider a short exact sequence

$$0 \rightarrow M \rightarrow L \rightarrow N \rightarrow 0$$

in which $N$ is finitely presented. If

$$0 \rightarrow M_\mathfrak{m} \rightarrow L_\mathfrak{m} \rightarrow N_\mathfrak{m} \rightarrow 0$$

is split exact for every maximal ideal $\mathfrak{m}$, then the original exact sequence splits.
:::

## Radical of an Ideal

Strictly speaking, the following result has nothing to do with localization, but we include it here because its statement uses a multiplicative subset.

::: Proposition 7
Let $A$ be a ring and $S$ a multiplicative subset, and suppose $\mathfrak{a}$ is maximal among the ideals disjoint from $S$. Then $\mathfrak{a}$ is a prime ideal.
:::
::: Proof
Since $1\in S$ and $\mathfrak{a}\cap S=\emptyset$, we have $1\not\in \mathfrak{a}$, that is, $\mathfrak{a}\neq A$. Now let $a_1,a_2$ be two elements of $A$. We show that if $a_1,a_2\not\in \mathfrak{a}$, then $a_1a_2\not\in \mathfrak{a}$. By the maximality of $\mathfrak{a}$, the two ideals $\mathfrak{a}+(a_1)$ and $\mathfrak{a}+(a_2)$ must meet $S$, so there are $b_1,b_2\in A$ and $x_1,x_2\in \mathfrak{a}$ such that $a_ib_i+x_i\in S$. Since $S$ is closed under multiplication, the element

$$(a_1b_1+x_1)(a_2b_2+x_2)=a_1a_2b_1b_2+a_1b_1x_2+a_2b_2x_1+x_1x_2$$

must also belong to $S$. If, contrary to the claim, $a_1a_2\in \mathfrak{a}$, then all four terms on the right-hand side belong to $\mathfrak{a}$, which contradicts the assumption that $\mathfrak{a}$ and $S$ are disjoint.
:::

In a similar vein, we obtain the following.

::: Corollary 8
For an ideal $\mathfrak{a}$ of a ring $A$, define the *radical* $\sqrt{\mathfrak{a}}$ of $\mathfrak{a}$ by

$$\sqrt{\mathfrak{a}}=\{a\mid a^k\in \mathfrak{a}\text{ for some $k\in \mathbb{N}$}\}$$

Then we have

$$\sqrt{\mathfrak{a}}=\bigcap_\text{\scriptsize$\mathfrak{p}$ prime containing $\mathfrak{a}$} \mathfrak{p}$$
:::
::: Proof
One inclusion is obvious. For the other, if $a\not\in \sqrt{\mathfrak{a}}$, it suffices to set $S=\{a^k\mid k\geq 0\}$ and apply [§Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="4pvsb" }.
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.

---
