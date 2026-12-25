---
title: "Representation Theory of Finite Groups"
description: "We define representations of a finite group through its actions on vector spaces, and cover the basic notions of representation theory, such as invariant subspaces and irreducible representations. We also discuss Maschke's theorem and Schur orthogonality."
excerpt: "Definition of representations of finite groups, Maschke's theorem, and Schur orthogonality"

categories: [Math / Representation Theory]
permalink: /en/math/representation_theory/representations_of_finite_groups
sidebar: 
    nav: "representation_theory-en"

date: 2026-02-13
weight: 1
translated_at: 2026-07-14T01:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-25T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
When dealing with a mathematical object with a complicated structure, one good strategy in general is to see how it acts on simpler objects. In this category, we study representation theory, and in particular the representation theory of finite groups.

## Basic Notions of Representation Theory

We begin with the following definition.

::: Definition 1
For any finite group $G$, a *representation* of $G$ is a finite-dimensional vector space $V$ together with a function

$$\rho: G\times V \rightarrow V$$

satisfying the conditions of a group action, such that each $\rho(g,-)$ is a linear map.
:::

In general, the ground field $\mathbb{K}$ can be replaced by an arbitrary ring $A$ without difficulty, but $\mathbb{K}=\mathbb{C}$ suffices for our discussion, so we fix this choice. Keep in mind also that we mainly consider the case where the representation space $V$ is a *finite-dimensional* vector space. This too can be generalized to infinite-dimensional vector spaces, but doing so requires standard methods such as endowing $V$ with a topological vector space structure.

More concisely, the above definition amounts to giving a map $G\rightarrow\Aut(V)$. By a slight abuse of notation, we sometimes write $\rho(g,-): V\rightarrow V$ simply as $\rho(g)\in \Aut(V)$, and we abbreviate further by writing $g\cdot v$ for $\rho(g)v$. As this notation suggests, we think of $V$ as a $G$-module, and from this viewpoint (with scalar multiplication implicitly understood) we also simply call $V$ a representation of $G$.

Fix a finite group $G$, and let $V,W$ be two representations. A *morphism* from $V$ to $W$ is a linear map $L:V\rightarrow W$ that makes the diagram

{% diagram Math/Representation_Theory/Representations_of_Finite_Groups-1.svg width="10.16em" alt="G-equivariant_maps" %}

commute. As an equation, this is simply

$$L(g\cdot v)=g\cdot L(v)\qquad\text{for all $g\in G$ and $v\in V$}$$

Borrowing the language of linear algebra for $V$, we can make the following definitions.

::: Definition 2
For a representation $G\times V\rightarrow V$ of a group $G$, we define the following.

1. A subspace $W$ of $V$ is called *$G$-invariant* if $g\cdot w\in W$ for any $g\in G$ and any $w\in W$.
2. For any $G$-invariant subspace $W$, the representation $G\times W\rightarrow W$ is called a *subrepresentation* of $V$.
3. If $V$ is not the zero representation and the only subrepresentations of $V$ are the trivial ones, namely $V$ itself and $G\times\{0\}\rightarrow\{0\}$, then $V$ is called an *irreducible representation*.
:::

In the same spirit, for arbitrary representations $V,W$, we can define $V\oplus W$, $V\otimes W$, and so on, using the corresponding operations on vector spaces. In the next definition, some care is needed: unlike in [Definition 2](#def2){: data-lid="clc16" }, there may be no *natural* $G$-action on spaces such as $V\otimes W$. For this reason, we specify the $G$-action on each vector space explicitly.

::: Definition 3
For $G$-representations $V, W$, we define new $G$-representations by the following $G$-actions.

1. The direct sum $V\oplus W$, with $G$-action $g\cdot(v,w)=(g\cdot v,g\cdot w)$
2. The tensor product $V\otimes W$, with $G$-action $g\cdot(v\otimes w)=(g\cdot v)\otimes (g\cdot w)$, together with the exterior power $\bigwedge^k V$ and symmetric power $\Sym^k V$ obtained from it and the $G$-actions on them
3. $\Hom_\mathbb{C}(V,W)$, with $G$-action $(g\cdot f)(v)=g\cdot f(g^{-1}\cdot v)$
4. The *dual representation* $V^\ast$, obtained by taking $W=\mathbb{C}$ in 3 to be the trivial representation
5. The *conjugate representation* $\overline{V}$, obtained by replacing scalar multiplication with its conjugate (with the same $G$-action)
:::

## Category $\lMod{\mathbb{C}[G]}$

The definitions of the tensor product and $\Hom$ in [Definition 3](#def3){: data-lid="qebu2" } may seem somewhat artificial, and the language of group algebras is useful for exploring this. ([\[Algebraic Structures\] §Algebras, ⁋Definition 5](/en/math/algebraic_structures/algebras#def5){: data-lid="8vat6" }) To review briefly, $\mathbb{C}[G]$ is, as a set, the collection of functions from $G$ to $\mathbb{C}$. For each $x\in G$, define $\delta_x:G\rightarrow \mathbb{C}$ by

$$\delta_x(y)=\begin{cases}1&\text{if $y=x$}\\0&\text{otherwise}\end{cases}$$

Then any $\phi\in\mathbb{C}[G]$ can be written as

$$\phi=\sum_{x\in G}\phi(x)\delta_x$$

so the $\delta_x$ form a basis of $\mathbb{C}[G]$. What distinguishes our $\mathbb{C}[G]$ from the ring of functions from $G$ to $\mathbb{C}$ is its multiplication. Instead of defining the product of two functions $\phi,\psi$ by

$$(\phi\psi)(x)=\phi(x)\psi(x), \qquad \text{for all $x\in G$}$$

we take the convolution product

$$(\phi\ast \psi)(x)=\sum_{y\in G}\phi(y)\psi(y^{-1}x)$$

as the multiplication. If we identify the delta function $\delta_x$ with $x\in G$, the equation

$$\left(\sum_{x\in G}\phi(x)\cdot x\right)\left(\sum_{y\in G} \psi(y)\cdot y\right)=\sum_{x,y\in G} \phi(x)\psi(y) \cdot(xy)=\sum_{z\in G}\left(\sum_{x\in G} \phi(x)\psi(x^{-1}z)\right)\cdot z$$

holds, so this multiplication is a natural choice. For example, for $x\neq y$, the product of $\delta_x$ and $\delta_y$ is $0$, whereas their convolution is $\delta_{xy}$. This choice is therefore forced on us if equations required of a group action, such as

$$(\delta_x\ast \delta_y)\cdot v=\delta_x\cdot(\delta_y\cdot v)$$

are to make sense.

For any $G$-representation $\rho:G\rightarrow \Aut(V)$, the equation

$$\widetilde{\rho}\left(\sum_{x\in G} \phi_x x, v\right)= \sum_{x\in G} \phi_x\rho(x)v$$

gives $V$ a $\mathbb{C}[G]$-module structure. Conversely, any $\mathbb{C}[G]$-module $V$ gives a $G$-representation through the action of each $x\in G$ on $V$.

::: Proposition 4
The above correspondences yield a categorical equivalence

$$\Rep_\mathbb{C}(G)\cong \lMod{\mathbb{C}[G]}$$
:::

Strictly speaking, then, what we called a $G$-module is a $\mathbb{C}[G]$-module of which we only look at the action of $G\hookrightarrow \mathbb{C}[G]$.

Indeed, most of what we discussed above can be explained by this categorical equivalence. For example, a subrepresentation of a $G$-representation $V$ is a $G$-submodule of $V$ (more precisely, a $\mathbb{C}[G]$-submodule). The tensor product of [Definition 3](#def3){: data-lid="3w66x" } also makes sense from this viewpoint. In general, for a $\mathbb{K}$-algebra $A$ equipped with a coproduct $\Delta:A\rightarrow A\otimes A$, the tensor product of two $A$-modules $M,N$ has to be defined using $\Delta$, via

$$A\otimes (M\otimes N)\rightarrow (A\otimes A)\otimes (M\otimes N)\rightarrow (A\otimes M)\otimes (A\otimes N)\rightarrow M\otimes N$$

and in the case of $\mathbb{C}[G]$, the coproduct $A\rightarrow A\otimes A$ used here is

$$\mathbb{C}[G]\rightarrow \mathbb{C}[G]\otimes \mathbb{C}[G];\qquad g\mapsto g\otimes g$$

Similarly, the $\Hom$ defined in [Definition 3](#def3){: data-lid="lkxfx" } is adjoint to this $\otimes$. This is why the somewhat artificial-looking $G$-actions of [Definition 3](#def3){: data-lid="2oqok" } appear.

In particular, since subrepresentations of $G$ and $\mathbb{C}[G]$-submodules are the same thing, $V$ is an irreducible representation if and only if it is a *simple* $\mathbb{C}[G]$-module.

## Maschke's Theorem

We have now roughly surveyed the basic notions needed for representations of finite groups. Before beginning the main discussion, consider the following subspace of an arbitrary representation $V$.

$$V^G=\{v\in V\mid g\cdot v=v\text{ for all $g\in G$}\}$$

This is the space of vectors fixed by the $G$-action. It is also a $G$-invariant space, but what interests us more is that there is an obvious projection map

$$p: V\rightarrow V^G;\qquad v\mapsto \frac{1}{\lvert G\rvert}\sum_{g\in G}g\cdot v$$

The idea behind this projection map, namely summing over all the actions of $G$ and averaging to obtain a $G$-invariant object, will play an important role.

::: Definition 5
A Hermitian inner product $\langle-,-\rangle$ on a $G$-representation $V$ is called *$G$-invariant* if

$$\langle g\cdot u,g\cdot v\rangle=\langle u,v\rangle$$

for any $g\in G$ and $u,v\in V$. A representation with a $G$-invariant inner product is called a *unitary representation*.
:::

Given such a $G$-invariant inner product $\langle -,-\rangle$, the operator $\rho(g)\in \Aut(V)$ is unitary for any $g\in G$. This is because, for any $g\in G$,

$$\langle v,w\rangle=\langle \rho(g) v,\rho(g) w\rangle=\langle \rho(g)^\dagger \rho(g)v,w\rangle$$

holds for *all* $v,w\in V$.

Moreover, any finite-dimensional $G$-module $V$ admits a $G$-invariant inner product. This can be proved using the averaging idea above.

::: Proposition 6
Any representation $V$ admits a $G$-invariant inner product. That is, every representation is a unitary representation.
:::
::: Proof
Take any Hermitian inner product $\langle -,- \rangle$ on $V$, and define a new inner product $\langle\kern-1.5pt\langle-,-\rangle\kern-1.5pt\rangle$ by

$$\langle\kern-1.5pt\langle u,v\rangle\kern-1.5pt\rangle = \frac{1}{\lvert G\rvert }\sum_{g \in G} \langle g\cdot u, g\cdot v \rangle$$

Then for any $h\in G$,

$$\langle\kern-1.5pt\langle h\cdot u, h\cdot v\rangle\kern-1.5pt\rangle = \frac{1}{\lvert G\rvert }\sum_{g \in G} \langle gh\cdot u, gh\cdot v \rangle = \langle\kern-1.5pt\langle u, v\rangle\kern-1.5pt\rangle$$

so this inner product is $G$-invariant.
:::

The central theorem of this section follows from the above proposition.

::: Corollary 7 (Maschke)
For any finite-dimensional $G$-representation $V$ and any $G$-invariant subspace $W$, there exists a $G$-invariant subspace $W'$ such that $V = W \oplus W'$. Therefore, by induction, any finite-dimensional $G$-representation decomposes into a direct sum of irreducible representations.
:::
::: Proof
If we take $W'$ to be the orthogonal complement of $W$, then $W'$ is also a $G$-invariant subspace and $V = W \oplus W'$.
:::

Under the categorical equivalence

$$\Rep_\mathbb{C}(G)\cong \lMod{\mathbb{C}[G]}$$

that we saw earlier, [Corollary 7](#cor7){: data-lid="jp86p" } asserts that any finite-dimensional $G$-representation $V$ is a *semisimple* $\mathbb{C}[G]$-module ([\[Ring Theory\] §Semisimple Modules, ⁋Definition 2](/en/math/ring_theory/semisimple_modules#def2){: data-lid="5meml" }). In particular, $\mathbb{C}[G]$ itself, viewed as the regular representation, is a semisimple module by [Corollary 7](#cor7){: data-lid="vrt42" }, so it is an Artinian semisimple ring. By [\[Ring Theory\] §Artin-Wedderburn Theorem, ⁋Theorem 11](/en/math/ring_theory/artin_wedderburn#thm11){: data-lid="fblol" }, it therefore has a decomposition into a product of simple algebras

$$\mathbb{C}[G]\cong \bigoplus_{i=1}^r \Mat_{n_i}(\mathbb{C})\tag{1}$$

## Schur Orthogonality

In the next post we will give a representation-theoretic meaning to the decomposition (1). In preparation, we prove the following lemma.

::: Lemma 8 (Schur)
Let $G$ be a finite group and let $V,W$ be irreducible $G$-modules. Then the following hold.

1. Any $G$-map $V\rightarrow W$ is either the zero map or an isomorphism.
2. Any $G$-automorphism $f\in \Aut_G(V)$ is of the form $f(v)=\lambda v$.
3. The collection of $G$-maps $\Hom_G(V,W)$ is either $\mathbb{C}$ or $0$.
:::
::: Proof
1. A $G$-map is a $\mathbb{C}[G]$-module homomorphism, and an irreducible $G$-module is a simple $\mathbb{C}[G]$-module, so this is a special case of [\[Ring Theory\] §Division Rings, ⁋Lemma 10](/en/math/ring_theory/division_rings#lem10){: data-lid="w3u04" }.
2. The given $f$ is in particular a $\mathbb{C}$-linear map, so it has an eigenvalue $\lambda$. Let $V_\lambda$ be the corresponding eigenspace. For any $w\in V_\lambda$ and $g\in G$ we have $f(g\cdot w)=g\cdot f(w)=\lambda(g\cdot w)$, so $V_\lambda$ is a nonzero $G$-submodule of $V$. Since $V$ is irreducible, $V_\lambda=V$, and thus $f=\lambda\id_V$.
3. If $V\not\cong W$, then $\Hom_G(V,W)=0$ by 1. If $V\cong W$, then $\Hom_G(V,W)\cong\End_G(V)$, and since any nonzero $f\in\End_G(V)$ is of the form $\lambda\id_V$ by 2, we have $\End_G(V)=\mathbb{C}\id_V\cong\mathbb{C}$.
:::

Using this, we obtain the following proposition.

::: Proposition 9
For any finite-dimensional $G$-representation $V$, the map

$$d=\bigoplus_{W\in\Irr(G, \mathbb{C})} d_W:\bigoplus_{W\in \Irr(G, \mathbb{C})}\Hom_G(W,V)\otimes_\mathbb{C}W\rightarrow V$$

is an isomorphism.
:::
::: Proof
By [Corollary 7](#cor7){: data-lid="jq7oo" } there exists an irreducible decomposition $V=\bigoplus_j V_j$, and thus we obtain

$$\Hom_G(W, V)=\Hom_G\left(W, \bigoplus V_j\right)\cong \bigoplus \Hom_G(W, V_j) $$

By [Lemma 8](#lem8){: data-lid="quask" }, each term is $1$-dimensional if $V_j\cong W$ and $0$ otherwise. Hence, if we choose an isomorphism $u_j:W\rightarrow V_j$ for each $j$ with $V_j\cong W$, these form a basis of $\Hom_G(W,V)$. Then $d_W$ is the direct sum of the isomorphisms sending each $\mathbb{C}u_j\otimes_\mathbb{C}W$ onto $V_j$ via $u_j$, so it is an isomorphism onto $\bigoplus_{V_j\cong W}V_j$. Taking the direct sum over all isomorphism classes gives all of $\bigoplus_jV_j=V$, so $d$ is an isomorphism.
:::

Although it looks complicated, the map $d$ simply counts how many copies of (the isomorphism class of) each irreducible $G$-module $W$ are contained in $V$. The following definition is therefore natural.

::: Definition 10
For $W\in\Irr(G, \mathbb{C})$, the image of $\Hom_G(W, V)\otimes_\mathbb{C}W$ under the above map $d_W$ is called the *$W$-isotypical summand* of $V$, and $\dim_\mathbb{C}\Hom_G(W, V)$ is called the *multiplicity* of $W$.
:::

This definition agrees with the general theory. The image of $d_W$ is the subspace generated by the simple submodules of $V$ isomorphic to $W$, so it is precisely the $W$-isotypic component of [\[Ring Theory\] §Semisimple Modules, ⁋Definition 8](/en/math/ring_theory/semisimple_modules#def8){: data-lid="fgneo" }, and by [\[Ring Theory\] §Semisimple Modules, ⁋Proposition 9](/en/math/ring_theory/semisimple_modules#prop9){: data-lid="cbnum" } this decomposition is canonical, independent of the choice of irreducible decomposition.

The uniqueness of representations now also follows from [\[Ring Theory\] §Semisimple Modules, ⁋Proposition 10](/en/math/ring_theory/semisimple_modules#prop10){: data-lid="9hfdt" }. That is, any representation $V$ has a decomposition

$$V=V_1^{\oplus r_1}\oplus\cdots\oplus V_k^{\oplus r_k}$$

in which the isomorphism classes and multiplicities of the factors are uniquely determined.

---

**References**

**[FH]** W. Fulton and J. Harris, *Representation theory: a first course*, Springer, 1991.
