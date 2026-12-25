---
title: "Cohomology"
description: "We define cohomology, the dual notion to homology, and show that its product structure can distinguish spaces with the same homology. We cover the universal coefficient theorem, de Rham cohomology, the Eilenberg-Zilber theorem, and the Künneth formula."
excerpt: "Definition of cohomology, the universal coefficient theorem, and de Rham cohomology"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/cohomology
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-09-07
weight: 9
translated_at: 2026-08-18T14:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-20T15:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
As its name suggests, cohomology is the notion dual to homology. However, if the $k$th cohomology $H^k(X)$ of a space $X$ were simply the dual of the $k$th homology $H_k(X)$, there would be no need to consider it separately.

In fact, cohomology is a finer invariant than homology. For instance, cohomology carries a natural product structure, and two spaces with the same homology are not homotopic if their product structures differ. In this post, we examine the definition and basic properties of cohomology. 

## The Universal Coefficient Theorem for Homology

Before turning to the main discussion, we first look at homology with coefficients, which we introduced after [§Computing Homology, ⁋Definition 6](/en/math/algebraic_topology/computation_of_homology#def6){: data-lid="071az" }. There we saw that in defining simplicial or singular homology, we may replace the chain groups $C_\bullet(X)$ or $C_\bullet^\Delta(X)$ by their tensor products with an abelian group $A$, obtaining the chain complexes

$$C_\bullet(X;A):=C_\bullet(X)\otimes_\mathbb{Z}A,\qquad C_\bullet^\Delta(X;A):=C_\bullet^\Delta(X)\otimes_\mathbb{Z}A$$

whose homology groups we denote by

$$H_k(X;A),\qquad H_k^\Delta(X;A)$$

To compute these in practice, we need to know whether, for example, $H_k(X;A)$ or $H_k^\Delta(X;A)$ is simply $H_k(X)\otimes_\mathbb{Z}A$ or $H_k^\Delta(X)\otimes_\mathbb{Z}A$. Since the tensor product is in general right exact but not left exact, this is too much to expect, and we will also have to measure the information lost by tensoring. 

To this end, let $C_\bullet$ be a chain complex of free abelian groups, and consider, in $\Ch_{\geq 0}(\Ab)$, the short exact sequence

$$0 \rightarrow Z_\bullet \rightarrow C_\bullet \rightarrow B_{\bullet-1}\rightarrow 0\tag{1}$$

where $Z_k=\ker(\partial:C_k \rightarrow C_{k-1})$ and $B_{k-1}=\im(\partial:C_k \rightarrow C_{k-1})$. The first map is the inclusion, and the second is the boundary map $\partial$. 

Now $Z_{k}$ and $B_{k-1}$ are subgroups of the free abelian groups $C_k,C_{k-1}$, respectively, and are therefore free. In particular, since the third term $B_{k-1}$ is free, choosing a preimage of each element of a basis gives a section $B_{k-1}\rightarrow C_k$. Thus this short exact sequence splits, and therefore for any abelian group $A$, the sequence

$$0 \rightarrow Z_\bullet\otimes_\mathbb{Z}A \rightarrow C_\bullet\otimes_\mathbb{Z}A \rightarrow B_{\bullet-1}\otimes_\mathbb{Z}A\rightarrow 0$$

is also a split short exact sequence. Indeed, the splitting gives a direct sum decomposition $C_\bullet\cong Z_\bullet\oplus B_{\bullet-1}$, and since the tensor product commutes with direct sums, this decomposition is preserved by $\otimes_\mathbb{Z}A$. Written out in full, the sequence is the commutative diagram 

{% diagram Math/Algebraic_Topology/Cohomology-1.svg width="31.20em" alt="snake_lemma" %}

so by [\[Homological Algebra\] §Long Exact Sequences, ⁋Theorem 1](/en/math/homological_algebra/long_exact_sequence#thm1){: data-lid="8v7n3" } we obtain the long exact sequence

$$\cdots \rightarrow B_k\otimes_\mathbb{Z}A\overset{\delta_k}{\rightarrow}Z_k\otimes_\mathbb{Z}A\rightarrow H_k(C\otimes A)\rightarrow B_{k-1}\otimes_\mathbb{Z}A\overset{\delta_{k-1}}{\rightarrow} Z_{k-1}\otimes_\mathbb{Z}A\rightarrow\cdots\tag{2}$$

To extract information from this exact sequence, we need to examine the connecting maps $\delta$. Unwinding the definition, we find that $\delta_k:B_k\otimes_\mathbb{Z}A\rightarrow Z_k\otimes_\mathbb{Z}A$ is exactly the result of applying $-\otimes \id_A$ to the inclusion homomorphism $i_k:B_k \rightarrow Z_k$. We therefore consider the short exact sequence

$$0 \rightarrow B_k\overset{i_k}{\rightarrow} Z_k \overset{p_k}{\rightarrow}H_k(C)\rightarrow 0$$

Since $B_k$, $Z_k$, and $0$ are all free abelian groups, this can be regarded as a free resolution of $H_k(C_\bullet)$, and hence by definition $\delta_k$ fits into the exact sequence

$$0 \rightarrow \Tor_1^\mathbb{Z}(H_k(C), A)\rightarrow B_k\otimes_\mathbb{Z}A\overset{\delta_k}{\rightarrow} Z_k\otimes_\mathbb{Z}A\rightarrow H_k(C)\otimes_\mathbb{Z}A\rightarrow 0$$

In other words, there are isomorphisms

$$\ker\delta_{k-1}\cong \Tor_1^\mathbb{Z}(H_{k-1}(C), A),\qquad \coker\delta_k\cong H_k(C)\otimes_\mathbb{Z} A$$

and substituting these into (2) yields the short exact sequence

$$0 \rightarrow H_k(C)\otimes_\mathbb{Z}A\rightarrow H_k(C;A)\rightarrow \Tor_1^\mathbb{Z}(H_{k-1}(C), A)\rightarrow 0$$

Moreover, since (1) is a split short exact sequence, we can choose a retraction $r_k:C_k \rightarrow Z_k$. ([\[Multilinear Algebra\] §Exact Sequences, ⁋Proposition 10](/en/math/multilinear_algebra/exact_sequences#prop10){: data-lid="p6arh" }) With this choice, $(p_k\circ r_k)\otimes \id_A$ induces a map $H_k(C;A)\rightarrow H_k(C)\otimes_\mathbb{Z} A$ on homology, which is a retraction of the map $H_k(C)\otimes_\mathbb{Z}A\rightarrow H_k(C;A)$ above. We thus obtain the following.

::: Proposition 1 (Universal coefficient theorem for homology)
For any topological space $X$ and abelian group $A$, there exists a short exact sequence

$$0 \rightarrow H_k(X)\otimes_\mathbb{Z}A\rightarrow H_k(X;A)\rightarrow \Tor_1^\mathbb{Z}(H_{k-1}(X), A)\rightarrow 0$$

Moreover, this sequence splits (non-canonically), and therefore gives a (non-canonical) isomorphism

$$H_k(X;A)\cong \left(H_k(X)\otimes_\mathbb{Z}A\right)\oplus \Tor_1^\mathbb{Z}(H_{k-1}(X), A)$$
:::


## Definition of Cohomology and the Universal Coefficient Theorem

Just as in [§Computing Homology, ⁋Definition 6](/en/math/algebraic_topology/computation_of_homology#def6){: data-lid="5a8ej" }, we can formulate the Eilenberg-Steenrod axioms for cohomology, and call any contravariant functors and connecting morphisms satisfying them a cohomology theory. Explicitly, the axioms are as follows.

::: Definition 2 (Eilenberg-Steenrod axioms)
For contravariant functors $H^k$ from the category of pairs of topological spaces to the category of abelian groups, and natural transformations between them

$$\delta: H^k(A) \rightarrow H^{k+1}(X,A)$$

the *Eilenberg-Steenrod axioms* are the following.

- (Homotopy) Two homotopic maps $(X,A) \rightarrow (Y,B)$ induce the same homomorphism $H^k(Y,B) \rightarrow H^k(X,A)$.
- (Excision) For $(X,A,Z)$ satisfying the condition of [§Computing Homology, ⁋Theorem 2](/en/math/algebraic_topology/computation_of_homology#thm2){: data-lid="opm3m" }, the inclusion $(X\setminus Z, A\setminus Z)\hookrightarrow (X,A)$ induces an isomorphism.
- (Dimension) For a one-point space $\ast$, we have $H^k(\ast)=0$ for all $k>0$.
- (Additivity) If $X=\coprod X_\alpha$, then $H^k(X)\cong\prod H^k(X_\alpha)$.
- (Exactness) For each pair $(X,A)$, the two inclusions $(A,\emptyset) \hookrightarrow (X,\emptyset)$ and $(X,\emptyset)\hookrightarrow (X,A)$ fit into a long exact sequence
    
    $$\cdots \rightarrow H^k(X,A)\rightarrow H^k(X) \rightarrow H^k(A) \rightarrow H^{k+1}(X,A)\rightarrow \cdots$$
:::

To show that a cohomology theory satisfying these axioms exists, we consider, just as in [§Homology](/en/math/algebraic_topology/homology){: data-lid="zp566" }, the singular chain complex of a topological space $X$

$$C_\bullet(X):\qquad\cdots \rightarrow C_{k+1}(X)\rightarrow C_k(X) \rightarrow C_{k-1}(X)\rightarrow \cdots$$

Fixing an abelian group $A$ as the coefficient group, we can form the dual of this chain complex, namely

$$(C^\vee)^\bullet(X;A):\qquad\cdots \leftarrow \Hom_\mathbb{Z}(C_{k+1}(X), A)\leftarrow\Hom_\mathbb{Z}(C_k(X),A)\leftarrow\Hom_\mathbb{Z}(C_{k-1}(X),A)\leftarrow\cdots$$

If $A$ is a commutative ring ([\[Algebraic Structures\] §Definition of a Ring, ⁋Definition 1](/en/math/algebraic_structures/rings#def1){: data-lid="8ua52" }), the adjunction of [\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="w1xzz" } for the ring homomorphism $\mathbb{Z}\rightarrow A$ gives an isomorphism $\Hom_A(M\otimes_\mathbb{Z}A,N)\cong\Hom_\mathbb{Z}(M,N)$ for any abelian group $M$ and $A$-module $N$. In this case, therefore, the above chain complex can be regarded as

$$\qquad \cdots\leftarrow\Hom_A(C_{k+1}(X;A),A)\leftarrow \Hom_A(C_k(X;A),A)\leftarrow \Hom_A(C_{k-1}(X;A),A)\leftarrow\cdots$$

and hence as the dual of the chain complex $C_\bullet(X;A)$. We write the $k$th homology of this chain complex $(C^\vee)^\bullet(X;A)$ as

$$H^k(X;A):=H_k(C^\vee)$$

and call it the *$k$th cohomology* of $X$. We write the indices of $H$ and $C^\vee$ as superscripts because, in contrast to homology, the long exact sequence runs in the direction of increasing index. From now on, when there is no danger of confusion, we write $C^\bullet(X;A)$ for $(C^\vee)^\bullet(X)$.

We must now examine how $H^k(X;A)$, defined in this way, is related to $H_k(X)$. As stated at the beginning of this post, it is not simply true that $H^k(X;A)\cong H_k(X)^\ast$. However, an argument similar to the proof of [Proposition 1](#prop1){: data-lid="p70te" } gives the following proposition.

::: Proposition 3 (Universal coefficient theorem for cohomology)
For any topological space $X$ and abelian group $A$, there exists a short exact sequence

$$0\rightarrow\Ext_\mathbb{Z}^1(H_{k-1}(X), A)\rightarrow H^k(X;A)\rightarrow \Hom_\mathbb{Z}(H_k(X),A)\rightarrow 0$$

Moreover, this sequence splits (non-canonically), and therefore gives a (non-canonical) isomorphism

$$H^k(X;A)\cong \Hom_\mathbb{Z}(H_k(X),A)\oplus \Ext^1_\mathbb{Z}(H_{k-1}(X),A)$$
:::

Roughly speaking, this can be thought of as the translation of [Proposition 1](#prop1){: data-lid="n6vt9" } via [\[Algebraic Structures\] §Abelian Groups, ⁋Theorem 15](/en/math/algebraic_structures/abelian_groups#thm15){: data-lid="qfrxz" }.

## de Rham Cohomology

Assigning the chain complex $C_\bullet(X)$ to a topological space $X$ can be viewed as translating information about the subspaces of $X$ into algebra. To define cohomology, we apply $\Hom_\mathbb{Z}(-,A)$ to $C_\bullet(X)$ and take the homology of the resulting cochain complex. An element of

$$C^k(X;A)=\Hom_\mathbb{Z}(C_k(X), A)$$

can be thought of as a function that assigns an element of $A$ to each element of $C_k(X)$ (that is, to each $k$-chain). In essence, then, cohomology studies functions defined on the space.

More concretely, for $c\in C_k(X)$ and $\varphi\in C^k(X;A)$ there is a canonical pairing

$$C_k(X)\times C^k(X;A)\rightarrow A;\qquad (c,\varphi)\mapsto \varphi(c)\in A$$

If we denote the boundary map of $C_\bullet(X)$ by $\partial$ and the resulting coboundary map of $C^\bullet(X;A)$ by $\delta$, then for any $c\in C_{k+1}(X)$ and $\varphi\in C^k(X;A)$ we have

$$\langle \partial c, \varphi\rangle=\langle c, \delta\varphi\rangle$$

and hence the pairing above induces a pairing

$$H_k(X)\times H^k(X;A)\rightarrow A$$

at the level of homology and cohomology.[^1]

As an example, we look at de Rham cohomology. Consider the $\mathbb{R}$-vector spaces of differential $k$-forms

$$\Omega^k(\mathbb{R}^n)=\{\text{$k$-forms on $\mathbb{R}^n$}\}$$

Here the coboundary map $\Omega^k(\mathbb{R}^n)\rightarrow \Omega^{k+1}(\mathbb{R}^n)$ is the exterior derivative, and a differential $k$-form assigns a number to each $k$-dimensional subset by integration. The closed $k$-forms form the kernel of this coboundary map, and the exact $k$-forms form its image.

For instance, consider on $\mathbb{R}^3$ the differential $2$-form

$$\omega=\dd{x}\wedge \dd{y}$$

A $2$-dimensional subset of $\mathbb{R}^3$ is given by a function from a (unit) rectangle in $\mathbb{R}^2$ to $\mathbb{R}^3$, and this tells us what it means to apply $\omega$ to a $2$-dimensional subset.

For example, consider the set

$$S = \{ (x, y, 0) \mid 0 \leq x \leq 1, 0 \leq y \leq 1 \}$$

The value of $\omega$ on this set is simply

$$\int_S \omega = \int_{x=0}^{1} \int_{y=0}^{1} 1\dd{y}\dd{x} = 1$$

As another example, consider the surface

$$\Sigma = \{ (x, y, z) \mid x^2 + y^2 + z^2 = 1,\ z \geq 0 \}$$

We first use spherical coordinates

$$x = \sin \phi \cos \theta,\qquad y = \sin \phi \sin \theta,\qquad z = \cos \phi$$

to parametrize it by a function from $[0,\pi/2]\times[0,2\pi]$ to $\Sigma$. Since $\dd{x} \wedge \dd{y} = \sin \phi \cos \phi\dd{\phi} \wedge \dd{\theta}$, the integral is computed as

$$\begin{align*}
\int_{\Sigma} \omega
&= \int_{0}^{2\pi} \int_{0}^{\pi/2} \sin \phi \cos \phi\dd{\phi} \dd{\theta} = \int_{0}^{2\pi} \dd{\theta} \int_{0}^{\pi/2} \sin \phi \cos \phi\dd{\phi} \\
&= 2\pi \times \frac{1}{2} \int_{0}^{\pi/2} \sin(2\phi) \dd{\phi} = 2\pi \times \frac{1}{2} \left[ -\frac{1}{2} \cos(2\phi) \right]_{0}^{\pi/2} \\
&= 2\pi \times \frac{1}{2} \left( -\frac{1}{2} [\cos(\pi) - \cos(0)] \right) = 2\pi \times \frac{1}{2} \left( -\frac{1}{2}(-1 - 1) \right) = 2\pi \times \frac{1}{2} \times 1 \\
&= \pi
\end{align*}$$

In this way, the differential $2$-form $\omega$ can be thought of as a function that takes a 2-dimensional subset such as $S$ or $\Sigma$ and returns a number.

By the Poincaré lemma, for any $k>0$, every closed $k$-form on $\mathbb{R}^n$ is the exterior derivative of some $k-1$-form. Hence for any $k>0$ we have

$$H^k_\dR(\mathbb{R}^n)=0$$

while for $k=0$, since the functions whose derivative is $0$ are precisely the constant functions, we have

$$H^0_\dR(\mathbb{R}^n)=\mathbb{R}$$

De Rham cohomology defined in this way also satisfies all the axioms of [Definition 2](#def2){: data-lid="0nylx" } on the category of pairs of smooth manifolds. Therefore, by the uniqueness of cohomology theories and the fact that any singular chain can be approximated by a smooth chain, de Rham cohomology coincides with singular cohomology with $\mathbb{R}$ coefficients. The computation above is then simply the computation of [§Homology, ⁋Proposition 11](/en/math/algebraic_topology/homology#prop11){: data-lid="3t7fb" } carried over to $\mathbb{R}$-valued cohomology via [Proposition 3](#prop3){: data-lid="c7afp" }.
 
## Coefficients of (Co)homology

The de Rham cohomology examined above is an example of a cohomology theory whose coefficient group is not $\mathbb{Z}$. Unlike singular or simplicial cohomology, de Rham cohomology has coefficient group $\mathbb{R}$ by its very definition.
  
Such cohomology theories have good properties. For instance, since $\mathbb{R}$ is a torsion-free abelian group, we have $\Tor_1^\mathbb{Z}(A,\mathbb{R})=0$ for any abelian group $A$, and hence [Proposition 1](#prop1){: data-lid="grazk" } gives an isomorphism

$$H_k(X;\mathbb{R})\cong H_k(X)\otimes_\mathbb{Z}\mathbb{R}$$

Furthermore, since $\mathbb{R}$ is an injective $\mathbb{Z}$-module, we have $\Ext_\mathbb{Z}^1(A,\mathbb{R})=0$ for any abelian group $A$, and this time [Proposition 3](#prop3){: data-lid="iqix3" } gives an isomorphism

$$H^k(X;\mathbb{R})\cong \Hom_\mathbb{Z}(H_k(X),\mathbb{R})$$

It is therefore also of interest to study homology and cohomology of this kind. Recall the chain complexes used to define $H_k(X;A)$ and $H^k(X;A)$. If $A$ is a ring, the two chain complexes

$$C_\bullet(X;A):=C_\bullet(X)\otimes_\mathbb{Z}A,\qquad C_\bullet^\Delta(X;A):=C_\bullet^\Delta(X)\otimes_\mathbb{Z}A$$

are chain complexes of $A$-modules, and so is $C^\bullet(X;A)$ defined earlier. Therefore their homology and cohomology are also $A$-modules.

Now if $A$ is a principal ideal domain, any submodule of a free $A$-module is again a free $A$-module. The proof of [Proposition 1](#prop1){: data-lid="9tm4t" } relied precisely on the fact that, since $\mathbb{Z}$ is a principal ideal domain, a submodule of a free $\mathbb{Z}$-module (that is, of a free abelian group) is again a free $\mathbb{Z}$-module. We can therefore generalize the preceding two propositions as follows.

::: Theorem 4 (Universal coefficient theorem for homology, general version)
For a principal ideal domain $A$, a chain complex $C_\bullet$ of free $A$-modules, and an arbitrary $A$-module $M$, there exists a short exact sequence

$$0 \rightarrow H_k(C)\otimes_AM\rightarrow H_k(C\otimes_AM)\rightarrow \Tor_1^A(H_{k-1}(C), M)\rightarrow 0$$

Moreover, this sequence splits (non-canonically), and therefore gives a (non-canonical) isomorphism

$$H_k(C\otimes_AM)\cong \left(H_k(C)\otimes_AM\right)\oplus \Tor_1^A(H_{k-1}(C), M)$$
:::

::: Theorem 5 (Universal coefficient theorem for cohomology, general version)
For a principal ideal domain $A$, a chain complex $C_\bullet$ of free $A$-modules, and an arbitrary $A$-module $M$, there exists a short exact sequence

$$0\rightarrow\Ext_A^1(H_{k-1}(C), M)\rightarrow H_k(\Hom_A(C,M))\rightarrow \Hom_A(H_k(C),M)\rightarrow 0$$

Moreover, this sequence splits (non-canonically), and therefore gives a (non-canonical) isomorphism

$$H_k(\Hom_A(C,M))\cong \Hom_A(H_k(C),M)\oplus \Ext^1_A(H_{k-1}(C),M)$$
:::

## The Mayer-Vietoris Sequence

Among the axioms of [Definition 2](#def2){: data-lid="k1d4c" }, the excision axiom allows us to compute the cohomology of a large space from that of smaller ones. The following proposition is the cohomology version of [\[Algebraic Topology\] §Computing Homology, ⁋Proposition 7](/en/math/algebraic_topology/computation_of_homology#prop7){: data-lid="8kgac" }, and is proved by repeating the passage from [\[Algebraic Topology\] §Computing Homology, ⁋Definition 6](/en/math/algebraic_topology/computation_of_homology#def6){: data-lid="dvoei" } to [\[Algebraic Topology\] §Computing Homology, ⁋Proposition 7](/en/math/algebraic_topology/computation_of_homology#prop7){: data-lid="jl7od" }, this time starting from [Definition 2](#def2){: data-lid="bw236" }.

::: Proposition 6 (Mayer-Vietoris sequence)
Suppose that a topological space is a union $X=U\cup V$ of two open sets, and let $H$ be a cohomology theory defined on it. Then there exists a long exact sequence

$$\cdots \rightarrow H^{n}(X) \xrightarrow{(i^\ast, j^\ast)} H^{n}(U) \oplus H^{n}(V) \xrightarrow{k^\ast - l^\ast} H^{n}(U \cap V) \xrightarrow{\delta} H^{n+1}(X) \rightarrow \cdots$$

where $i^\ast, j^\ast, k^\ast, l^\ast$ are the maps induced by the inclusions

$$i:U\rightarrow X,\quad j:V\rightarrow X,\quad k:U\cap V\rightarrow U,\quad l:U\cap V \rightarrow V$$

respectively.
:::

## Tensor Product of Chain Complexes

Using the Mayer-Vietoris sequence, we can compute the homology or cohomology of a large space from that of its smaller subspaces. We can also form a larger space $X\times Y$ as the product of two spaces $X,Y$, and the Künneth formula helps us compute the homology and cohomology of such product spaces. To state it, we must first define the tensor product of two chain complexes $C_\bullet$, $D_\bullet$.

::: Definition 7
Let $A$ be a ring and let $C_\bullet,D_\bullet$ be chain complexes of $A$-modules. Their *tensor product* $(C\otimes D)_\bullet$ is defined for each $k$ by

$$(C\otimes D)_k=\bigoplus_{p+q=k}C_p\otimes_A D_q$$

with the differential defined on homogeneous elements by

$$\partial(x\otimes y)=\partial^Cx\otimes y+(-1)^{\deg(x)}x\otimes\partial^Dy$$

and extended linearly.
:::

Thus $(C\otimes D)_\bullet$ can be regarded as the total complex of the double complex whose $(p,q)$-component is $C_p\otimes D_q$, with horizontal differential $\partial^C\otimes\id_D$ and vertical differential $\id_C\otimes \partial^D$. ([§Homology, ⁋Definition 5](/en/math/homological_algebra/homology#def5){: data-lid="rlunk" })

The algebraic content of the Künneth formula is contained in the following lemma.

::: Lemma 8
Let $A$ be a principal ideal domain, and let $C_\bullet$, $D_\bullet$ be chain complexes of $A$-modules, with $C_\bullet$ consisting of free $A$-modules. Then for any $k$, there exists a short exact sequence

$$0 \rightarrow \bigoplus_{p+q=k}H_p(C)\otimes_AH_q(D)\rightarrow H_k(C\otimes D)\rightarrow \bigoplus_{p+q=k-1}\Tor_1^A(H_p(C),H_q(D))\rightarrow 0$$

Moreover, this short exact sequence splits (non-canonically), and therefore there exists an isomorphism

$$H_k(C\otimes D)\cong \left( \bigoplus_{p+q=k}H_p(C)\otimes_AH_q(D)\right)\oplus \left(\bigoplus_{p+q=k-1}\Tor_1^A(H_p(C),H_q(D)) \right)$$
:::
::: Proof
First, consider the short exact sequence

$$0 \rightarrow Z_p(C) \rightarrow C_p\rightarrow B_{p-1}(C)\rightarrow 0$$

Since $B_{p-1}(C)$ and $Z_p(C)$ are submodules of the free $A$-modules $C_{p-1},C_p$, and $A$ is a principal ideal domain, they are again free $A$-modules. Therefore, tensoring with $D_q$ yields the short exact sequence

$$0\rightarrow Z_p(C)\otimes D_q \rightarrow C_p\otimes D_q \rightarrow B_{p-1}(C)\otimes D_q\rightarrow 0$$

By the definition of the chain complex $(C\otimes D)_\bullet$, taking the direct sum of these short exact sequences over all $(p,q)$ with $p+q=k$ gives the short exact sequence

$$0 \rightarrow (Z(C)\otimes D)_k \rightarrow (C\otimes D)_k \rightarrow (B(C)\otimes D)_{k-1}\rightarrow 0$$

The associated long exact sequence in homology is

$$\cdots \rightarrow H_{k}(B(C)\otimes D)\overset{\delta_k}{\rightarrow} H_{k}(Z(C)\otimes D)\rightarrow H_{k}(C\otimes D)\rightarrow H_{k-1}(B(C)\otimes D)\overset{\delta_{k-1}}{\rightarrow} H_{k-1}(Z(C)\otimes D)\rightarrow \cdots$$

In particular, around the term $H_k(C\otimes D)$ we obtain the short exact sequence

$$0 \rightarrow \coker\delta_k\rightarrow H_k(C\otimes D)\rightarrow \ker\delta_{k-1}\rightarrow 0 \tag{$\ast$}$$

To examine $\coker\delta_k$ and $\ker\delta_{k-1}$, consider the short exact sequence

$$0 \rightarrow B_\bullet(C)\rightarrow Z_\bullet(C)\rightarrow H_\bullet(C)\rightarrow 0$$

and the exact sequence obtained from it by tensoring with $H_\bullet(D)$

$$0 \rightarrow \Tor_1^A(H(C), H(D))_\bullet\rightarrow (B(C)\otimes H(D))_\bullet\rightarrow (Z(C) \otimes H(D))_\bullet \rightarrow (H(C)\otimes H(D))_\bullet \rightarrow 0$$

Here the leading $0$ comes from the fact that $Z_\bullet(C)$ consists of free modules. Moreover, since free modules are flat, tensoring with a free module commutes with taking homology, and hence in the above sequence we have

$$(B(C)\otimes H(D))_\bullet\cong H_\bullet(B(C)\otimes D)\qquad (Z(C)\otimes H(D))_\bullet \cong H_\bullet(Z(C)\otimes D)$$

The map $(B(C)\otimes H(D))_\bullet \rightarrow (Z(C)\otimes H(D))_\bullet$ is induced by the inclusion $B_\bullet(C)\rightarrow Z_\bullet(C)$, and under the above identifications it agrees with $\delta_\bullet$. Therefore we obtain

$$\coker \delta_k\cong (H(C)\otimes H(D))_k,\qquad \ker \delta_{k-1}\cong \Tor_1^A(H(C),H(D))_{k-1}$$

As for the splitting, since

$$0 \rightarrow Z_\bullet(C)\rightarrow C_\bullet \rightarrow B_{\bullet-1}(C) \rightarrow 0$$

is a split exact sequence, a section $B_{\bullet-1}(C)\rightarrow C_\bullet$ induces a splitting of ($\ast$).
:::

## The Eilenberg-Zilber Theorem and the Künneth Formula

With [Lemma 8](#lem8){: data-lid="k7evk" } in mind, it is clear what remains to be done. Given two topological spaces $X,Y$ and their chain complexes $C_\bullet(X),C_\bullet(Y)$, we must examine the relationship between the chain complex $C_\bullet(X\times Y)$ of the product space $X\times Y$ and the tensor product $(C(X)\otimes C(Y))_\bullet$ of the two chain complexes. The following theorem shows that these two algebraic objects are the same.

::: Theorem 9 (Eilenberg-Zilber)
Let $X,Y$ be topological spaces, with chain complexes $C_\bullet(X),C_\bullet(Y)$, and $C_\bullet(X\times Y)$. Then there exists a chain homotopy equivalence between $(C(X)\otimes C(Y))_\bullet$ and $C_\bullet(X\times Y)$, and therefore

$$H_\bullet(C(X\times Y))\cong H_\bullet(C(X)\otimes C(Y))$$
:::

This is usually proved using the [acyclic models theorem](https://en.wikipedia.org/wiki/Acyclic_model), but that theorem is really closer to a generalization of the Eilenberg-Zilber theorem, so invoking it here is somewhat excessive. On the other hand, proving the Eilenberg-Zilber theorem directly is rather tedious, so we will only examine the two maps

$$\AW:C_\bullet(X\times Y) \rightarrow (C(X)\otimes C(Y))_\bullet,\qquad \EZ:(C(X)\otimes C(Y))_\bullet \rightarrow C_\bullet(X\times Y)$$

that appear in the proof. To avoid interrupting the exposition, we prove the acyclic models theorem in a separate post.

First, the Alexander-Whitney map $\AW:C_\bullet(X\times Y) \rightarrow (C(X)\otimes C(Y))_\bullet$ sends a $k$-simplex $\sigma:\Delta^k \rightarrow X\times Y$ to 

$$\sum_p (\pi_X\circ \sigma\vert_{[v_0,\ldots,v_p]})\otimes (\pi_Y\circ \sigma\vert_{[v_p,\ldots v_k]})\in \bigoplus_{p+q=k}C_p(X)\otimes C_q(Y)$$

When $X=Y$, this map makes $C(X)$ into a (differential graded counital coassociative) coalgebra via $C(X)\rightarrow C(X)\otimes C(X)$, and for this reason it will reappear in the next post.

The Eilenberg-Zilber map $\EZ:(C(X)\otimes C(Y))_\bullet \rightarrow C_\bullet(X\times Y)$ is defined on simple tensors by the formula

$$\EZ(\sigma\otimes\tau)=\sum_{\substack{\alpha_1<\cdots <\alpha_p,\quad \beta_1<\cdots <\beta_q\\ \{\alpha_1,\ldots,\alpha_p\}\sqcup\{\beta_1,\ldots,\beta_q\}=\{0,1,\ldots,p+q-1\}}}\sgn(\alpha_1,\ldots,\alpha_p,\beta_1,\ldots,\beta_q)(\sigma\circ s_{\beta_q}\cdots s_{\beta_1})\times(\tau\circ s_{\alpha_p}\cdots s_{\alpha_1})$$

This formula looks complicated, but it merely expresses the function $h_n$ from the proof of [§Homotopy, ⁋Proposition 6](/en/math/algebraic_topology/homotopy#prop6){: data-lid="m90xp" }, that is, the way to decompose the prism $\Delta^p\times \Delta^q$ into simplices. [Theorem 9](#thm9){: data-lid="vkr16" } then follows from the two relations

$$\AW\circ\EZ=\id_{(C(X)\otimes C(Y))_\bullet},\qquad \EZ\circ \AW\simeq \id_{C_\bullet(X\times Y)}$$

Since the chain homotopy equivalence of [Theorem 9](#thm9){: data-lid="1r5ra" } is between free complexes, it is preserved by $\otimes_\mathbb{Z}A$, and we obtain $C_\bullet(X\times Y)\otimes_\mathbb{Z}A\simeq (C(X)\otimes C(Y))_\bullet\otimes_\mathbb{Z}A\cong C_\bullet(X;A)\otimes_AC_\bullet(Y;A)$. Therefore, combining [Lemma 8](#lem8){: data-lid="ztb2y" } with [Theorem 9](#thm9){: data-lid="27ctq" }, we obtain the following result.

::: Corollary 10 (Künneth)
Let $X,Y$ be topological spaces with product space $X\times Y$, and let $A$ be a principal ideal domain. Then there exists a short exact sequence

$$0 \rightarrow \bigoplus_{p+q=k}H_p(X;A)\otimes_AH_q(Y;A)\rightarrow H_k(X\times Y;A)\rightarrow \bigoplus_{p+q=k-1}\Tor_1^A(H_p(X;A),H_q(Y;A))\rightarrow 0$$

Moreover, this short exact sequence splits (non-canonically), and therefore there exists an isomorphism

$$H_k(X\times Y;A)\cong \left( \bigoplus_{p+q=k}H_p(X;A)\otimes_AH_q(Y;A)\right)\oplus \left(\bigoplus_{p+q=k-1}\Tor_1^A(H_p(X;A),H_q(Y;A)) \right)$$
:::

Of course, combining this result with [Theorem 5](#thm5){: data-lid="w18l1" } gives a cohomology version of the Künneth formula.

--- 

**References**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2022.  
**[May]** J. P. May, *A concise course in algebraic topology*.

---

[^1]: Of course, we would hope that this pairing gives an isomorphism from $H^k(X;A)$ to $\Hom(H_k(X),A)$, but the situation is not so simple. As we know from [Proposition 3](#prop3){: data-lid="7yee4" }, there must also be an $\Ext$ term, which carries hidden torsion.
