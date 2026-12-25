---
title: "Cup Product"
description: "We define the cup product on cohomology and cover its basic properties and the projection formula. We examine how to construct the cohomology ring from this multiplicative structure, which exists because cohomology is a contravariant functor."
excerpt: "The cross product and cup product in cohomology, the cohomology ring, and the projection formula"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/cup_products
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-09-12
weight: 11
translated_at: 2026-08-18T15:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-21T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
When we introduced cohomology, we said that one of its greatest advantages is the multiplicative structure naturally defined on it. It is then reasonable to wonder why this structure did not appear in homology. Once we define it in this post, it will become clear that the reason is essentially that cohomology is a contravariant functor.

## The Cross Product in Cohomology

Fix a commutative ring $A$, and let $C_\bullet,D_\bullet$ be chain complexes of $A$-modules. For their dual sequences

$$(C^\vee)^\bullet=\Hom_A(C_\bullet,A),\qquad (D^\vee)^\bullet=\Hom_A(D_\bullet,A)$$

and 

$$((C\otimes D)^\vee)^\bullet=\Hom_A((C\otimes D)_\bullet,A)$$

([\[Algebraic Structures\] §Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Proposition 8](/en/math/algebraic_structures/operations_of_modules#prop8){: data-lid="7nh4b" }), we first define 

$$\times:(C^\vee\otimes D^\vee)^\bullet\rightarrow ((C\otimes D)^\vee)^\bullet$$

To do this, it suffices to assign to each simple tensor $\phi\otimes \psi$ on the left-hand side a function from $(C\otimes D)_\bullet$ to $A$, which in turn is determined by its values on the simple tensors of $(C\otimes D)_\bullet$. If $\phi\in (C^\vee)^p,\psi\in (D^\vee)^q$, we define this function on simple tensors $\alpha\otimes \beta$ belonging to $C_p\otimes D_q$ by

$$(\phi\times\psi):(C\otimes D)_\bullet \rightarrow A;\qquad (\alpha\otimes \beta)\mapsto (-1)^{\deg(\alpha)\deg(\beta)}\phi(\alpha)\psi(\beta)$$

and set it equal to $0$ on all others. One easily checks that this is a morphism of cochain complexes, and therefore $\times$ defines a map on cohomology

$$\bar{\times}: (H(C^\vee)\otimes H(D^\vee))^\bullet\rightarrow H^\bullet(C^\vee\otimes D^\vee)\rightarrow H^\bullet((C\otimes D)^\vee)$$

Now let $X,Y$ be two topological spaces, and consider their $A$-valued chains

$$C_\bullet(X;A),\qquad C_\bullet(Y;A)$$

Setting $C_\bullet=C_\bullet(X;A), D_\bullet=C_\bullet(Y;A)$ in the above and composing with the map induced by the Alexander-Whitney map $\AW$ from [§Cohomology](/en/math/algebraic_topology/cohomology){: data-lid="aqy4b" }, we obtain the cochain map

$$(C^\vee(X;A)\otimes C^\vee(Y;A))^\bullet \overset{\times}{\rightarrow} \Hom_A(C_\bullet(X;A)\otimes C_\bullet(Y;A),A)\overset{\Hom(\AW,A)}{\rightarrow} \Hom_A(C_\bullet(X\times Y;A),A)=(C^\vee)^\bullet(X\times Y)$$

Passing to cohomology, we obtain for each $(p,q)$ an $A$-module homomorphism

$${\AW^\ast}\circ{(-\mathbin{\bar{\times}}-)}:H^p(X;A)\otimes_A H^q(Y;A)\rightarrow H^{p+q}(X\times Y;A)$$

When there is no risk of confusion, we simply write this as $\times$.

## Definition and Basic Properties of the Cup Product

We can now define the cup product.

::: Definition 1
For a commutative ring $A$ and a topological space $X$, the composition

$${\smile}:H^\bullet(X;A)\otimes_A H^\bullet(X;A)\overset{\AW^\ast\circ\bar{\times}}{\rightarrow}H^\bullet(X\times X;A)\overset{\Delta^\ast}{\rightarrow} H^\bullet(X;A)$$

is called the *cup product* on $H^\bullet(X;A)$.
:::

At this point it becomes apparent why the cup product did not appear explicitly in homology. Using the Eilenberg-Zilber map, we can get as far as

$$H_p(X;A)\otimes_A H_q(X;A)\rightarrow H_{p+q}(X\times X;A)$$

but the homology functor is covariant, so applying it to the diagonal map $\Delta:X\rightarrow X\times X$ gives a map in the wrong direction.

Explicitly, let $\alpha\in H^p(X;A)$ and $\beta\in H^q(X;A)$ be represented by $\overline{\alpha}\in C^p(X;A)$ and $\overline{\beta}\in C^q(X;A)$. Then $\alpha\smile\beta\in H^{p+q}(X;A)$ is given on any singular simplex $\sigma:\Delta^{p+q}\rightarrow X$ by the formula

$$(\overline{\alpha}\smile\overline{\beta})(\sigma)=(\Delta^\ast\AW^\ast(\overline{\alpha}\times\overline{\beta}))(\sigma)=(\overline{\alpha}\times\overline{\beta})(\AW(\Delta(\sigma)))=(-1)^{pq}\overline{\alpha}(\text{front face of $\sigma$})\overline{\beta}(\text{back face of $\sigma$})$$

As this explicit computation shows, the cup product in de Rham cohomology is a very familiar operation, namely the wedge product of differential forms.

As its name suggests, the cup product defines the multiplication of the cohomology ring. However, since $H^\bullet(X;A)$ is also graded, commutativity of this multiplication must be understood with some care, as follows.

::: Proposition 2
Fix a topological space $X$ and a commutative ring $A$. Then

$$(H^\bullet(X;A), {\smile}, 1)$$

is a graded-commutative, $\mathbb{N}$-graded $A$-algebra. Here $1\in H^0(X;A)$ is the cocycle that sends every singular 0-simplex of $X$ to $1\in A$.
:::

In other words, for homogeneous classes $\alpha\in H^p(X;A),\beta\in H^q(X;A),\gamma\in H^r(X;A)$, the following hold.

- (Unit) $1\smile\alpha=\alpha\smile 1=\alpha$
- (Associativity) $(\alpha\smile\beta)\smile\gamma=\alpha\smile(\beta\smile\gamma)$
- (Grade-commutativity) $\alpha\smile\beta=(-1)^{pq}\beta\smile\alpha$

To prove these, we of course apply [§Acyclic Models Theorem, ⁋Theorem 3](/en/math/algebraic_topology/acyclic_models_theorem#thm3){: data-lid="vears" } to the functors from $\Top^2$ (or $\Top^3$) to $\Ch_{\geq 0}(\lMod{A})$.

## Functorial Properties of the Cup Product

The properties proved above show that $H^\bullet(-;A)$, although originally defined as a functor to $\lMod{A}$, actually takes objects to objects of $\gr_{\mathbb{N}}\Alg{A}$. It is then natural to ask whether $H^\bullet(-;A)$ is a functor from $\Top$ to $\gr_\mathbb{N}\Alg{A}$.

To address this, we must first decide how to regard the domain $H^\bullet(X;A)\otimes_A H^\bullet(Y;A)$ of $\times$ as an $A$-algebra. We equip it with the multiplication of the graded tensor product, defined for homogeneous classes $\alpha_1,\alpha_2\in H^\bullet(X;A)$ and $\beta_1,\beta_2\in H^\bullet(Y;A)$ by

$$(\alpha_1\otimes\beta_1)(\alpha_2\otimes\beta_2)=(-1)^{\lvert\beta_1\rvert\lvert\alpha_2\rvert}(\alpha_1\smile\alpha_2)\otimes(\beta_1\smile\beta_2)$$

::: Proposition 3
For any topological spaces $X,Y$ and commutative ring $A$, the map

$$\times: H^\bullet(X;A)\otimes_A H^\bullet(Y;A) \rightarrow H^\bullet(X\times Y;A)$$

is a graded $A$-algebra homomorphism.
:::
::: Proof
We must show that the diagram

{% diagram Math/Algebraic_Topology/Cup_Products-1.svg width="41.21em" alt="functoriality_of_cup_products" %}

commutes, where the left vertical arrow ${\smile}\otimes{\smile}$ denotes the multiplication of the graded tensor product defined above. In terms of elements, this amounts to showing that for any homogeneous classes $\alpha_1,\alpha_2\in H^\bullet(X;A)$ and $\beta_1,\beta_2\in H^\bullet(Y;A)$ we have

$$(\alpha_1\times\beta_1)(\alpha_2\times\beta_2)=\Delta_{X\times Y}^\ast (\alpha_1\times\beta_1\times\alpha_2\times\beta_2)=(-1)^{\lvert\beta_1\rvert\lvert\alpha_2\rvert}(\alpha_1\smile\alpha_2)\times(\beta_1\smile\beta_2)$$

For the second equality, consider the homeomorphism $T:X\times X\times Y\times Y\rightarrow X\times Y\times X\times Y$ that swaps the two middle factors. Since $\Delta_{X\times Y}=T\circ(\Delta_X\times\Delta_Y)$, the middle term equals $(\Delta_X\times\Delta_Y)^\ast T^\ast(\alpha_1\times\beta_1\times\alpha_2\times\beta_2)$. Now let $\tau:X\times Y\rightarrow Y\times X$ be the homeomorphism that swaps the two factors. The same acyclic models argument as in [Proposition 2](#prop2){: data-lid="6ict5" } gives the formula $\tau^\ast(\beta\times\alpha)=(-1)^{\lvert\alpha\rvert\lvert\beta\rvert}\alpha\times\beta$, and applying it to $T=\id_X\times\tau\times\id_Y$, we obtain

$$T^\ast(\alpha_1\times\beta_1\times\alpha_2\times\beta_2)=(-1)^{\lvert\beta_1\rvert\lvert\alpha_2\rvert}\alpha_1\times\alpha_2\times\beta_1\times\beta_2$$

Finally, since $\AW$ and $\Hom_A(-,A)$ are functorial at the cochain level, $\times$ satisfies the naturality $(f\times g)^\ast(\mu\times\nu)=(f^\ast\mu)\times(g^\ast\nu)$. Applying this to $\Delta_X\times\Delta_Y$ and using $\Delta_X^\ast(\alpha_1\times\alpha_2)=\alpha_1\smile\alpha_2$ and $\Delta_Y^\ast(\beta_1\times\beta_2)=\beta_1\smile\beta_2$, we obtain the desired formula. The homomorphism is graded because $\times$ sends $H^p(X;A)\otimes_A H^q(Y;A)$ to $H^{p+q}(X\times Y;A)$, and it preserves $1$ because $\AW$ sends any singular 0-simplex of $X\times Y$ to the tensor of its two projections.
:::

Using this, we can also show that the cup product is functorial.

::: Proposition 4
For a continuous map $f:X \rightarrow Y$, the map $f^\ast=H^\bullet(f;A):H^\bullet(Y;A)\rightarrow H^\bullet(X;A)$ induced by the cohomology functor is a morphism of graded $A$-algebras. That is, we have

$$f^\ast(\alpha\smile\beta)=(f^\ast\alpha)\smile(f^\ast\beta)$$
:::

By the naturality $(f\times f)^\ast(\alpha\times\beta)=(f^\ast\alpha)\times(f^\ast\beta)$ of $\times$ used in the previous proof, the diagram with horizontal arrows $\times$ and vertical arrows $f^\ast\otimes f^\ast$ and $(f\times f)^\ast$

{% diagram Math/Algebraic_Topology/Cup_Products-2.svg width="21.33em" alt="functoriality_1" %}

commutes. It then remains only to apply the cohomology functor to the diagram

{% diagram Math/Algebraic_Topology/Cup_Products-3.svg width="8.83em" alt="diagonals_and_f" %}

## Cap product

In the rest of this post, we prepare for the duality between homology and cohomology. We have already seen one form of this duality in [§Cohomology, ⁋Proposition 3](/en/math/algebraic_topology/cohomology#prop3){: data-lid="an0yw" }, but the one we have in mind here is somewhat more subtle.

Our goal is to define an action of the graded ring $H^\bullet(X;A)$ on the homology module $H_\bullet(X;A)$. Writing this action as

$${\frown}:H^\bullet(X;A)\otimes_A H_\bullet(X;A) \rightarrow H_\bullet(X;A)$$

we require $\frown$ to satisfy the *adjunction formula*

$$\langle \alpha\smile\beta,\sigma\rangle=\langle \alpha,\beta\frown \sigma\rangle$$

through which $H_\bullet(X;A)$ acquires an $H^\bullet(X;A)$-module structure. Here $\langle-,-\rangle$ is the pairing induced by the Kronecker pairing

$$\langle-,-\rangle: C^\bullet(X;A)\times C_\bullet(X;A) \rightarrow A$$

For the adjunction formula to hold, we must have

$$\langle\alpha,\beta\frown \sigma\rangle=\langle\alpha\smile \beta,\sigma\rangle=\sum_i(-1)^{\lvert\beta\rvert\lvert\sigma_i\rvert}\alpha(\sigma_i)\beta(\tau_i)$$

Here $\sigma_i$ and $\tau_i$ are the chains that appear when $\sigma$ is written as $\sum \sigma_i\otimes\tau_i$ via the Alexander-Whitney map. Since this equation must hold for all $\alpha$, we are forced to define

$$\beta\frown \sigma=\sum_i(-1)^{\lvert\beta\rvert\lvert\sigma_i\rvert}\beta(\tau_i)\sigma_i$$

::: Definition 5
The map defined above

$${\frown}:H^p(X;A)\otimes H_{p+q}(X;A) \rightarrow H_q(X;A)$$

is called the *cap product*.
:::

In other words, $\frown$ takes a homology chain of degree $p+q$ and a cohomology chain of degree $p$, pairs the degree $p$ part of the homology chain with the cohomology chain via the Kronecker pairing, and multiplies the remaining degree $q$ homology chain by the resulting scalar. This definition may look somewhat artificial, but by the uniqueness in [§Acyclic Models Theorem, ⁋Theorem 3](/en/math/algebraic_topology/acyclic_models_theorem#thm3){: data-lid="5gix8" } it is the only one that makes sense. Moreover, this expression shows that the cap product corresponds precisely to the interior product.

Since the Alexander-Whitney map sends chains of a subspace $X_0\subseteq X$ to tensors of chains of $X_0$, the above construction works equally well for pairs. Indeed, if $\beta$ vanishes on $C_p(X_0)$, then for a chain $\sigma$ of $X_0$ the $\beta(\tau_i)$ are all $0$, so that $\beta\frown\sigma=0$. Hence $\frown$ descends to relative chains. The *relative cap product* obtained in this way

$${\frown}:H^p(X,X_0;A)\otimes H_{p+q}(X,X_0;A) \rightarrow H_q(X;A)$$

will also be denoted by the same symbol in what follows, and the case $X_0=\emptyset$ is [Definition 5](#def5){: data-lid="pofnt" }. It satisfies the following.

::: Proposition 6 (Projection formula)
For a continuous map of pairs $f:(X,X_0) \rightarrow (Y,Y_0)$, $\beta\in H^q(Y,Y_0;A)$, and $\sigma\in H_{p+q}(X,X_0;A)$, we have

$$f_\ast(f^\ast\beta\frown\sigma)=\beta\frown f_\ast\sigma$$
:::
::: Proof
Apply the Alexander-Whitney map to a relative cycle representing $\sigma$, and write $\AW(\sigma)=\sum_i\sigma_i\otimes\tau_i$. Since $(f^\ast\beta)(\tau_i)=\beta(C_\bullet(f)(\tau_i))$, the explicit formula leading to [Definition 5](#def5){: data-lid="pho4o" } gives

$$C_\bullet(f)(f^\ast\beta\frown\sigma)=\sum_i(-1)^{\lvert\beta\rvert\lvert\sigma_i\rvert}\beta(C_\bullet(f)(\tau_i))C_\bullet(f)(\sigma_i)$$

On the other hand, since $\AW$ is natural, we have $\AW(C_\bullet(f)(\sigma))=\sum_i C_\bullet(f)(\sigma_i)\otimes C_\bullet(f)(\tau_i)$. As $C_\bullet(f)$ preserves degree, applying the same formula to $\beta$ and $C_\bullet(f)(\sigma)$ yields the same expression for $\beta\frown C_\bullet(f)(\sigma)$. Finally, since $f$ sends $X_0$ into $Y_0$, the map $C_\bullet(f)$ sends $C_\bullet(X_0)$ to $C_\bullet(Y_0)$, and therefore if $\beta$ vanishes on $C_\bullet(Y_0)$, then $f^\ast\beta$ vanishes on $C_\bullet(X_0)$. Thus the cap products on both sides make sense on relative classes, and passing to homology gives the desired identity.
:::

---

**References**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2022.

---
