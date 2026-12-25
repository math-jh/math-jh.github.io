---
title: "Projective, Injective, and Flat Modules"
description: "We define projective, injective, and flat modules and study their properties. We examine kernels, cokernels, direct products, and direct sums of modules through the adjunction between the Hom functor and the tensor product functor."
excerpt: "Definitions and equivalent conditions for projective, injective, and flat modules"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/various_modules
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-08-21
weight: 2
translated_at: 2026-06-01T15:00:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-23T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [\[Algebraic Structures\]](/en/algebraic_structures/), we defined $A$-modules over an arbitrary ring $A$ and examined their basic properties. We now study (left) $A$-modules further.

## Kernel and Cokernel

An $A$-linear map $u:M \rightarrow N$ is injective if and only if $\ker u=0$, and surjective if and only if $\coker u=0$. Moreover, the category $\lMod{A}$ is bicomplete, with the product of a family of $A$-modules given by the direct product and the coproduct by the direct sum. ([\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 1](/en/math/algebraic_structures/operations_of_modules#thm1){: data-lid="143lh" }) Therefore, by [\[Category Theory\] §Limits, ⁋Proposition 10](/en/math/category_theory/limits#prop10){: data-lid="0cs6t" }, we have

$$\ker \prod u_i=\prod \ker u_i,\qquad \coker \bigoplus u_i=\bigoplus \coker u_i $$

and restating [\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Proposition 2](/en/math/algebraic_structures/operations_of_modules#prop2){: data-lid="i5v2c" } in terms of the discussion above, we also obtain

$$\ker \bigoplus u_i=\bigoplus \ker u_i,\qquad \coker \prod u_i=\prod \coker u_i$$

In a similar vein, we can revisit the properties of the $\Hom$ and $\otimes$ functors, this time using the adjoints of $\Hom$ and $\otimes$. ([\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 6](/en/math/algebraic_structures/operations_of_modules#thm6){: data-lid="h0wor" } and [\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 9](/en/math/algebraic_structures/operations_of_modules#thm9){: data-lid="yc3xx" })

## Direct Products and Direct Sums

To see how the above adjunction is used, we consider the most basic example. We first examine how $\Hom$ interacts with $\bigoplus$ and $\prod$. Fix left $A$-modules $M,N$ and families of left $A$-modules $(M_i)_{i\in I}$, $(N_j)_{j\in J}$. Since $\Hom$ is a right adjoint, it preserves limits. ([\[Category Theory\] §Adjoint Functors, ⁋Theorem 9](/en/math/category_theory/adjoints#thm9){: data-lid="p4a1u" }) Therefore, by [\[Category Theory\] §Limits, ⁋Theorem 9](/en/math/category_theory/limits#thm9){: data-lid="ejjiz" }, we obtain isomorphisms of abelian groups

$$\Hom_{\lMod{A}}\left(M, \prod_{j\in J} N_j \right)\cong\prod_{j\in J} \Hom_{\lMod{A}}(M, N_j),\qquad \Hom_{\lMod{A}}\left(\bigoplus_{i\in I} M_i, N\right)\cong\prod_{i\in I}\Hom_{\lMod{A}}(M_i, N)$$

Applying [\[Category Theory\] §Limits, ⁋Proposition 10](/en/math/category_theory/limits#prop10){: data-lid="8s0di" } to these then yields

$$\Hom_{\lMod{A}}\left(\bigoplus_{i\in I} M_i, \prod_{j\in J} N_j\right)\cong\prod_{(i,j)\in I\times J}\Hom_{\lMod{A}}(M_i, N_j)\tag{1}$$

Next, let us similarly examine the relationship between $\otimes$ and $\bigoplus$. This time, consider a right $A$-module $M$, a family of right $A$-modules $(M_i)_{i\in I}$, a left $A$-module $N$, and a family of left $A$-modules $(N_j)_{j\in J}$. Since $\otimes$ preserves colimits, we obtain isomorphisms of abelian groups

$$M\otimes_A \left(\bigoplus_{j\in J}N_j\right)\cong\bigoplus_{j\in J} (M\otimes_AN_j),\qquad \left(\bigoplus_{i\in I} M_i\right)\otimes_A N\cong \bigoplus_{i\in I} (M_i\otimes_AN)$$

and combining these, we obtain

$$\left(\bigoplus_{i\in I} M_i\right)\otimes_A\left(\bigoplus_{j\in J} N_j\right)\cong\bigoplus_{(i,j)\in I\times J}M_i\otimes_AN_j$$

If $A$ is a commutative ring, we can use [\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 9](/en/math/algebraic_structures/operations_of_modules#thm9){: data-lid="rb8jh" } instead of [\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 6](/en/math/algebraic_structures/operations_of_modules#thm6){: data-lid="93303" } to obtain the isomorphisms above as isomorphisms of $A$-modules.

## Projective and Injective Modules

Now let $u:M \rightarrow M'$ be an arbitrary $A$-linear map and let $N$ be an $A$-module. Since $\Hom$ is a right adjoint, the abelian group homomorphism

$$\Hom_{\lMod{A}}(u,N):\Hom_{\lMod{A}}(M', N) \rightarrow \Hom_{\lMod{A}}(M,N)$$

satisfies

$$\ker(\Hom_{\lMod{A}}(u,N))\cong\Hom_{\lMod{A}}(\coker u, N)\tag{2}$$

Similarly, for the abelian group homomorphism

$$\Hom_{\lMod{A}}(N, u):\Hom_{\lMod{A}}(N, M) \rightarrow\Hom_{\lMod{A}}(N, M')$$

we have

$$\ker(\Hom_{\lMod{A}}(N, u))\cong\Hom_{\lMod{A}}(N, \ker u)\tag{3}$$

This gives the following.

::: Proposition 1
Let $u:M \rightarrow M'$ be an $A$-linear map.

1. $u$ is injective if and only if $\Hom(N, u)$ is injective for every $A$-module $N$.
2. $u$ is surjective if and only if $\Hom(u, N)$ is injective for every $A$-module $N$.
:::

In general, however, $\Hom(u, N)$ need not be surjective even if $u$ is surjective, and $\Hom(N, u)$ need not be surjective even if $u$ is injective.

Since $\lMod{A}$ is an abelian category, the isomorphism (2) amounts to saying that for any exact sequence

$$M_1 \rightarrow M_2 \rightarrow M_3 \rightarrow 0$$

applying the (contravariant) additive functor $\Hom_{\lMod{A}}(-, N):\lMod{A} \rightarrow\lMod{\mathbb{Z}}$ yields an exact sequence

$$0 \rightarrow \Hom_\lMod{A}(M_3, N) \rightarrow \Hom_\lMod{A}(M_2, N)\rightarrow\Hom_\lMod{A}(M_1,N)$$

Similarly, the isomorphism (3) amounts to saying that for any exact sequence

$$0 \rightarrow M_1 \rightarrow M_2 \rightarrow M_3$$

applying the additive functor $\Hom_\lMod{A}(N,-):\lMod{A} \rightarrow \lMod{\mathbb{Z}}$ yields an exact sequence

$$0 \rightarrow \Hom_\lMod{A}(N, M_1)\rightarrow\Hom_\lMod{A}(N, M_2) \rightarrow\Hom_\lMod{A}(N, M_3)$$

That is, the following holds.

::: Proposition 2
For any $N\in\lMod{A}$, $\Hom_\lMod{A}(-,N)$ and $\Hom_\lMod{A}(N,-)$ are left exact functors.
:::

In general, however, $\Hom_\lMod{A}(-,N)$ and $\Hom_{\lMod{A}}(N,-)$ need not be right exact. We give names to the $A$-modules for which they are.

::: Definition 3
We define the following.

1. If $\Hom(-, I)$ is right exact, we call $I$ an *injective module*.
2. If $\Hom(P, -)$ is right exact, we call $P$ a *projective module*.
:::

It then follows from (1) that a direct product of modules is injective if and only if each factor is injective, and that a direct sum of modules is projective if and only if each summand is projective. In particular, under the natural isomorphism $\Hom_{\lMod{A}}(A, M)\cong M$, the homomorphism

$$\Hom(A, u):\Hom_{\lMod{A}}(A, M) \rightarrow \Hom_{\lMod{A}}(A, M')$$

is identified with $u$, so $A$ itself is projective, and hence every free module is projective.

::: Proposition 4
A left $A$-module $P$ is projective if and only if $P$ is a direct summand of a free $A$-module.
:::
::: Proof
It is clear from the argument above that any direct summand of a free module is projective. Conversely, assume that $P$ is projective. By [§Bases, ⁋Proposition 2](/en/math/multilinear_algebra/basis_of_free_modules#prop2){: data-lid="e0rww" }, we can choose a free $A$-module $F$ and a surjection $p:F \rightarrow P$. Since $P$ is projective, the map

$$\Hom_{\lMod{A}}(P, p):\Hom_{\lMod{A}}(P,F) \rightarrow \Hom_{\lMod{A}}(P,P)$$

is surjective, so there exists $i\in \Hom_{\lMod{A}}(P,F)$ such that

$$\id_P=\Hom_{\lMod{A}}(P,p)(i)=p\circ i$$

This equation shows that $i$ is injective, so we may identify $P$ with $\im i$, and one can then check that $F\cong\ker p\oplus\im i$.
:::

## Flat Modules

Now let $M$ be a right $A$-module and let $v:N \rightarrow N'$ be an $A$-linear map between left $A$-modules. Then there is an abelian group homomorphism

$$M\otimes_A v:M\otimes_AN \rightarrow M\otimes_AN'$$

Since $\otimes$ is a left adjoint, it preserves colimits, and we therefore have an isomorphism of abelian groups

$$\coker(M\otimes_Av)\cong M\otimes_A(\coker v)$$

Similarly, for an $A$-linear map $u:M \rightarrow M'$ between right $A$-modules and a fixed left $A$-module $N$, we have an isomorphism

$$\coker(u\otimes_AN)\cong (\coker u)\otimes_A N$$

::: Proposition 5
The following hold.

1. A linear map $u:M \rightarrow M'$ between right $A$-modules is surjective if and only if $u\otimes_A N$ is surjective for every left $A$-module $N$.
2. A linear map $v:N \rightarrow N'$ between left $A$-modules is surjective if and only if $M\otimes_A v$ is surjective for every right $A$-module $M$.
:::

As before, we can rephrase this property as saying that for any exact sequence of right $A$-modules

$$M_1 \rightarrow M_2 \rightarrow M_3 \rightarrow 0$$

and any left $A$-module $N$, the sequence

$$M_1\otimes_AN \rightarrow M_2\otimes_AN \rightarrow M_3\otimes_AN \rightarrow 0$$

is also exact. Similarly, for any exact sequence of left $A$-modules

$$N_1 \rightarrow N_2 \rightarrow N_3 \rightarrow 0$$

and any right $A$-module $M$, the sequence

$$M\otimes_AN_1 \rightarrow M\otimes_AN_2 \rightarrow M\otimes_AN_3 \rightarrow 0$$

is also exact. That is, the following holds.

::: Proposition 6
For any $M\in\rMod{A}$ and $N\in \lMod{A}$, $-\otimes_AN$ and $M\otimes_A-$ are right exact functors.
:::

In the same spirit as [Definition 3](#def3){: data-lid="fxj4j" }, we can now make the following definition.

::: Definition 7
A left $A$-module $N$ is called a *flat module* if $u\otimes_A N$ is injective for every injective $A$-linear map $u:M \rightarrow M'$ between right $A$-modules. Flat right $A$-modules are defined similarly.
:::

Any free module is flat. Moreover, a direct sum of modules is clearly flat if and only if each summand is flat. Therefore, by [Proposition 4](#prop4){: data-lid="twtgh" }, every projective module is flat. The converse, however, does not hold in general.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
