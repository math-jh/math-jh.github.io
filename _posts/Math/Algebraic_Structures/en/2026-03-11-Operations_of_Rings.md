---
title: "Products, Coproducts, and Tensor Products of Rings"
description: "We define products and coproducts of rings categorically and show that the category of rings is complete. We also construct products of rings from products of abelian groups and bilinear maps, and cover the definition and structure of tensor products."
excerpt: "Definitions of products, coproducts, and tensor products of rings"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/operations_of_rings
sidebar: 
    nav: "algebraic_structures-en"

date: 2024-08-10
weight: 103
translated_at: 2026-08-18T09:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-09T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define products and coproducts of rings.

## Products of Rings

Products of rings are easy to define. Let $(A_i)_{i\in I}$ be a family of rings. Then the product $\prod_{i\in I}A_i$ of the underlying abelian groups is well-defined. The map $\mu_i: A_i\otimes A_i \rightarrow A_i$ that gives the multiplication on $A_i$ is the same as a bilinear map $A_i\times A_i \rightarrow A_i$, and these bilinear maps define a function of sets

$$\left(\prod_{i\in I} A_i\right)\times\left(\prod_{i\in I} A_i\right) \cong \prod_{i\in I} (A_i\times A_i) \overset{\prod \mu_i}{\rightarrow} \prod_{i\in I}A_i$$

::: Proposition 1
The function defined above is a bilinear map from the abelian group $\left(\prod A_i\right)\times\left(\prod A_i\right)$ to $\prod A_i$, and therefore induces an abelian group homomorphism $\left(\prod A_i\right)\otimes\left(\prod A_i\right) \rightarrow \prod A_i$.
:::
::: Proof
The elements of $\prod A_i$ are tuples $(\alpha_i)_{i\in I}$, and the function above multiplies two elements $(\alpha_i)_{i\in I}, (\beta_i)_{i\in I}\in \prod A_i$ by the rule

$$(\alpha_i)_{i\in I}(\beta_i)_{i\in I}=(\alpha_i\beta_i)_{i\in I}$$

That is, it multiplies the two elements componentwise. Bilinearity can then also be checked componentwise.
:::

Thus $\prod A_i$ also carries a ring structure. Its additive identity is the element all of whose components are $0$, and its multiplicative identity is the element all of whose components are $1$. Next, for two ring homomorphisms $\phi,\psi:A \rightarrow B$, define

$$\Eq(\phi,\psi)=\{\alpha\in A\mid \phi(\alpha)=\psi(\alpha)\}$$

This is a subgroup of $A$ by [§Group Homomorphisms, ⁋Proposition 2](/en/math/algebraic_structures/group_homomorphisms#prop2){: data-lid="7bjkq" }. Moreover, for any $\alpha,\beta\in\Eq(\phi,\psi)$, we have

$$\phi(\alpha\beta)=\phi(\alpha)\phi(\beta)=\psi(\alpha)\psi(\beta)=\psi(\alpha\beta)$$

so $\alpha\beta\in\Eq(\phi,\psi)$, and since $\phi(1)=1=\psi(1)$, we also have $1\in\Eq(\phi,\psi)$. Thus $\Eq(\phi,\psi)$ is a subring of $A$, and it is the equalizer of $\phi$ and $\psi$ in $\Ring$. This gives the following.

::: Theorem 2
The category $\Ring$ is complete. 
:::

Another useful notion in $\Rng$ is the direct sum. Let $(A_i)_{i\in I}$ be a family of rings. The elements of the direct product $\prod_{i\in I}A_i$ that are $0$ in all but finitely many components, that is, the finitely supported families, are closed under addition and multiplication and form a subobject of $\prod A_i$ in $\Rng$. (The sum and product of two finitely supported families are again finitely supported.) This subobject has a name.

::: Definition 3
For a family of rings $(A_i)_{i\in I}$, the set of finitely supported elements of the direct product $\prod_{i\in I}A_i$ is called the *direct sum* of the rings and is denoted by $\bigoplus_{i\in I} A_i$.
:::

This is in exactly the same spirit as the direct sum defined for abelian groups in [§Abelian Groups, ⁋Definition 2](/en/math/algebraic_structures/abelian_groups#def2){: data-lid="qe9a0" }. However, if every $A_i$ is nonzero and the index set $I$ is infinite, then the direct sum $\bigoplus A_i$ does not contain the identity element $(1)_{i\in I}$, so it is not a (unital) ring, which is why this notion is mainly used in $\Rng$. When $I$ is finite, by contrast, the direct sum coincides with the direct product by definition.

For abelian groups, the direct sum is the coproduct ([§Abelian Groups, ⁋Theorem 1](/en/math/algebraic_structures/abelian_groups#thm1){: data-lid="hau6v" }), but this fails for rings, so the coproduct of rings must be defined separately.

## Coproducts of Rings

Defining the coproduct of rings takes a little more work. This is essentially because, as pointed out above, multiplication in a ring is not commutative; a similar problem arose when we defined the coproduct in $\Grp$. To overcome it, we had to define the free product in a rather tedious way in [§Free Product](/en/math/algebraic_structures/free_products){: data-lid="llylx" }. The coproduct of rings can be defined in the same manner, but the construction simply repeats that of the free product, so we omit it here.

::: Proposition 4
Every family of rings $(A_i)_{i\in I}$ has a coproduct.
:::

Now let $\phi,\psi:A \rightarrow B$ be two ring homomorphisms, and let $\mathfrak{b}$ be the two-sided ideal of $B$ generated by the elements $\phi(\alpha)-\psi(\alpha)$. Then $B/\mathfrak{b}$ is well-defined, and the same proof as in [§Group Isomorphisms, ⁋Proposition 8](/en/math/algebraic_structures/isomorphism_theorems#prop8){: data-lid="09u1c" } gives the following.

::: Proposition 5
In the situation above, $\CoEq(\phi,\psi)=B/\mathfrak{b}$ is the coequalizer of $\phi,\psi$.
:::

By [Proposition 4](#prop4){: data-lid="qk9ze" } and [Proposition 5](#prop5){: data-lid="fxj67" }, $\Ring$ has arbitrary coproducts and coequalizers, so it is cocomplete. Combining this with [Theorem 2](#thm2){: data-lid="qhmdg" }, we obtain the following.

::: Theorem 6
The category $\Ring$ is bicomplete.
:::

## Tensor Products of Rings

Finally, we define the tensor product $\otimes$ in $\Ring$. For this, it suffices to define, for any two rings $A,B$, a multiplication on the abelian group $A\otimes B$, that is, an abelian group homomorphism

$$(A\otimes B)\otimes(A\otimes B) \rightarrow A\otimes B$$

By the associativity and commutativity of the tensor product, we have

$$(A\otimes B)\otimes(A\otimes B)\cong (A\otimes A)\otimes (B\otimes B)$$

and therefore $\mu_A:A\otimes A \rightarrow A$ and $\mu_B: B\otimes B \rightarrow B$ define a multiplication on $A\otimes B$ by

$$(A\otimes B)\otimes(A\otimes B)\cong (A\otimes A)\otimes (B\otimes B)\overset{\mu_A\otimes\mu_B}{\rightarrow} A\otimes B$$

::: Definition 7
For any rings $A,B$, the ring $A\otimes B$ defined as above is called their *tensor product*. 
:::

One can verify that this makes the category $\Ring$ into a symmetric monoidal category $(\Ring,\otimes, \mathbb{Z})$. Explicitly, the multiplication on $A\otimes B$ is defined by

$$(\alpha\otimes \beta)(\alpha'\otimes \beta')=\alpha\alpha'\otimes \beta\beta'$$

Interestingly, $\otimes$ is the coproduct in $\cRing$. To verify this, it suffices to show that for any commutative rings $A,B$, the map

$$\iota_A: A \rightarrow A\otimes B;\quad \alpha\mapsto \alpha\otimes 1$$

and the similarly defined $\iota_B$ satisfy the universal property of the coproduct. Let $C$ be a commutative ring, and let $\phi_A: A \rightarrow C$, $\phi_B: B \rightarrow C$ be ring homomorphisms. If there exists $\phi: A\otimes B \rightarrow C$ satisfying the universal property of the coproduct, then it must satisfy

$$\phi(\alpha\otimes \beta)=\phi((\alpha\otimes 1)(1\otimes \beta))=\cdots=\phi_A(\alpha)\phi_B(\beta)$$

so it is unique. For existence, the function from $A\times B$ to $C$ given by $(\alpha,\beta)\mapsto \phi_A(\alpha)\phi_B(\beta)$ is bilinear, so by the universal property of the tensor product, there is an abelian group homomorphism $A\otimes B \rightarrow C$ satisfying $\alpha\otimes \beta\mapsto \phi_A(\alpha)\phi_B(\beta)$. Since $C$ is commutative, $\phi_B(\beta)$ and $\phi_A(\alpha')$ commute, so this function preserves multiplication. It also sends $1\otimes 1$ to $1$, so it is a ring homomorphism, and it is exactly $\phi$.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
