---
title: "Quasi-Coherent Sheaves"
description: "We define sheaves of modules and quasi-coherent sheaves on a scheme and prove the equivalence of categories on affine schemes. We also cover locally free sheaves, the projection formula, and ideal sheaves."
excerpt: "Sheaves of modules, associated sheaves, and the projection formula"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/quasicoherent_sheaves
sidebar: 
    nav: "scheme_theory-en"

date: 2026-06-21
weight: 16
translated_at: 2026-09-06T15:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-29T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The structure sheaf $\mathcal{O}_X$ of a scheme $X$ is a sheaf of rings, but we often need to work with sheaves of modules over $\mathcal{O}_X$ as well. For example, the objects of interest on an affine scheme $\Spec A$ are the $A$-modules $M$, and these connect naturally to geometry only once they are turned into sheaves on $\Spec A$. Ideal sheaves and line bundles are further examples. An arbitrary $\mathcal{O}_X$-module, however, is too wild to be reduced to algebraic data on affines. In this post, we define the sheaves on affine schemes that are built directly from modules, and use them to introduce the notion of a *quasi-coherent sheaf*.

## $\mathcal{O}_X$-modules

First, we define sheaves of modules on a general ringed space $(X, \mathcal{O}_X)$ ([§Affine Scheme, ⁋Definition 1](/en/math/scheme_theory/affine_schemes#def1){: data-lid="68v77" }).

::: Definition 1
A sheaf of abelian groups $\mathcal{F}$ on a ringed space $(X, \mathcal{O}_X)$ is an *$\mathcal{O}_X$-module* if $\mathcal{F}(U)$ has the structure of an $\mathcal{O}_X(U)$-module for every open set $U$, and these module structures are compatible with the restriction maps. That is, for $V\subseteq U$, $a\in \mathcal{O}_X(U)$, and $s\in \mathcal{F}(U)$, we have

$$(a\cdot s)\vert_V=(a\vert_V)\cdot (s\vert_V)$$

A *morphism* between two $\mathcal{O}_X$-modules $\mathcal{F}, \mathcal{G}$ is a morphism of sheaves $\varphi:\mathcal{F} \rightarrow \mathcal{G}$ such that for each $U$, the map $\varphi(U):\mathcal{F}(U) \rightarrow \mathcal{G}(U)$ is an $\mathcal{O}_X(U)$-module homomorphism.
:::

In other words, in an $\mathcal{O}_X$-module it makes no difference whether we multiply by a scalar and then restrict or restrict and then multiply, and a morphism of $\mathcal{O}_X$-modules is a morphism that preserves this scalar multiplication. The $\mathcal{O}_X$-modules and their morphisms form a category, which we denote by $\rMod{\mathcal{O}_X}$. The most basic example is $\mathcal{O}_X$ itself, where each $\mathcal{O}_X(U)$ is regarded as a free module of rank $1$ over itself. The module structure of an $\mathcal{O}_X$-module also passes to stalks: for any $x\in X$, the stalk $\mathcal{F}_x=\varinjlim\mathcal{F}(U)$ is a module over $\mathcal{O}_{X,x}=\varinjlim\mathcal{O}_X(U)$.

The usual linear-algebraic operations on modules carry over directly to $\mathcal{O}_X$-modules.

::: Definition 2
For two $\mathcal{O}_X$-modules $\mathcal{F}, \mathcal{G}$ and an integer $r\geq 0$,

1. The *direct sum* $\mathcal{F}\oplus \mathcal{G}$ is the $\mathcal{O}_X$-module given on each open set by $U\mapsto \mathcal{F}(U)\oplus \mathcal{G}(U)$.
2. The *tensor product* $\mathcal{F}\otimes_{\mathcal{O}_X}\mathcal{G}$ is the sheafification of the presheaf $U\mapsto \mathcal{F}(U)\otimes_{\mathcal{O}_X(U)}\mathcal{G}(U)$.
3. The *sheaf Hom* $\sHom_{\mathcal{O}_X}(\mathcal{F}, \mathcal{G})$ is the $\mathcal{O}_X$-module given on each open set by $U\mapsto \Hom_{\mathcal{O}_X\vert_U}(\mathcal{F}\vert_U, \mathcal{G}\vert_U)$.
4. The *exterior power* $\bigwedge^r\mathcal{F}$ is the sheafification of the presheaf $U\mapsto \bigwedge^r_{\mathcal{O}_X(U)}\bigl(\mathcal{F}(U)\bigr)$. ([\[Multilinear Algebra\] §Tensor Algebra, ⁋Definition 10](/en/math/multilinear_algebra/tensor_algebras#def10){: data-lid="ayo7m" })
:::

For the direct sum and the sheaf Hom, the assignment on open sets is already a sheaf. For the tensor product, however, the presheaf

$$U\mapsto \mathcal{F}(U)\otimes_{\mathcal{O}_X(U)}\mathcal{G}(U)$$

may fail to satisfy the sheaf condition, so we have to sheafify it. ([\[Topology\] §Presheaves, ⁋Definition 2](/en/math/topology/presheaves#def2){: data-lid="vlzbl" }) The exterior power requires sheafification for the same reason. The global sections of the sheaf Hom $\sHom_{\mathcal{O}_X}(\mathcal{F}, \mathcal{G})$ are $\Hom_{\mathcal{O}_X}(\mathcal{F}, \mathcal{G})$, and in particular $\sHom_{\mathcal{O}_X}(\mathcal{O}_X, \mathcal{F})\cong \mathcal{F}$.

[Definition 2](#def2){: data-lid="cs59a" } lists only the operations we will use later; any linear-algebraic construction on modules carries over in the same way. We apply the construction to the $\mathcal{O}_X(U)$-module over each open set, and sheafify the resulting presheaf if it is not already a sheaf. This gives, for example, the tensor powers $\mathcal{F}^{\otimes r}$ and symmetric powers $\Sym^r\mathcal{F}$, the tensor algebra $\T(\mathcal{F})$, symmetric algebra $\S(\mathcal{F})$, and exterior algebra $\bigwedge\mathcal{F}$ that collect all such powers ([\[Multilinear Algebra\] §Tensor Algebra, ⁋Definition 1](/en/math/multilinear_algebra/tensor_algebras#def1){: data-lid="2e0dw" }), and direct sums and direct products over arbitrary index sets. Thus $\mathcal{O}_X$-modules behave formally much like ordinary modules, but in full generality they cannot be reduced to algebraic data on affines. What we actually want to work with are the sheaves on affine schemes built directly from modules.

## Associated Sheaves on Affine Schemes

Now fix an affine scheme $\Spec A$ and an $A$-module $M$. We want to construct an $\mathcal{O}_{\Spec A}$-module on $\Spec A$ from $M$. The construction mirrors that of the structure sheaf $\mathcal{O}_{\Spec A}$: just as the structure sheaf was given on a principal open set $D(f)$ by the localization $A_f$, we glue the localizations $M_f=S_f^{-1}M$ of the module in the same way. ([§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="3ibnf" })

::: Lemma 3
For an $A$-module $M$, define

$$\widetilde{M}(D(f))=M_f$$

on the base $\{D(f)\}_{f\in A}$ of $\Spec A$, and for $D(f)\subseteq D(g)$ let the restriction map be the canonical localization map $M_g \rightarrow M_f$. Then these data satisfy the two conditions of [\[Topology\] §Sheaves, ⁋Proposition 8](/en/math/topology/sheaves#prop8){: data-lid="qyb4e" } and hence extend uniquely to a sheaf on $\Spec A$, which is an $\mathcal{O}_{\Spec A}$-module.
:::
::: Proof
First, we show that the restriction map is well-defined when $D(f)\subseteq D(g)$. By the same argument as in [§Affine Scheme, ⁋Lemma 5](/en/math/scheme_theory/affine_schemes#lem5){: data-lid="gihv6" }, we have $D(f)\subseteq D(g)$ if and only if the image of $g$ is a unit in $A_f$, so the universal property of $A_g$ uniquely determines the map $M_g=M\otimes_A A_g \rightarrow M\otimes_A A_f=M_f$. By the functoriality of localization, these maps clearly satisfy the restriction conditions of [\[Topology\] §Presheaves, ⁋Definition 2](/en/math/topology/presheaves#def2){: data-lid="gp0p7" }.

Next, we verify the two sheaf conditions of [\[Topology\] §Sheaves, ⁋Proposition 8](/en/math/topology/sheaves#prop8){: data-lid="fir4r" }. The proof is that of [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="4khv0" } with the ring $A$ replaced by the module $M$. Fix a cover $\Spec A=\bigcup_{i\in I}D(f_i)$. For separatedness, suppose that $s\in M$ maps to $0$ in every $M_{f_i}$. Then for each $i$ there exists $m_i$ with $f_i^{m_i}s=0$. Since $\Spec A=\bigcup D(f_i^{m_i})$, we can choose $a_i\in A$ with $1=\sum a_i f_i^{m_i}$, and then

$$s=\Bigl(\sum_i a_if_i^{m_i}\Bigr)s=\sum_i a_i(f_i^{m_i}s)=0$$

For gluing, suppose that sections $s_i=a_i/f_i^{m_i}\in M_{f_i}$ given on each $D(f_i)$ agree on the overlaps. As in the proof of [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="la9qc" }, we use a partition of unity of the form $1=\sum b_i f_i^{Nm_i+m_i}$ to check that $s=\sum b_i a_i f_i^{Nm_i}\in M$ restricts to $s_i$ on every $D(f_i)$. All the computations are the same, except that multiplication in $A$ is replaced by the scalar action on $M$.

Finally, each $\widetilde{M}(D(f))=M_f$ is a module over $\mathcal{O}_{\Spec A}(D(f))=A_f$, and the restriction maps are compatible with the scalar action, so $\widetilde{M}$ is an $\mathcal{O}_{\Spec A}$-module.
:::

::: Definition 4
For an $A$-module $M$, the $\mathcal{O}_{\Spec A}$-module $\widetilde{M}$ on $\Spec A$ defined by [Lemma 3](#lem3){: data-lid="n0xdu" } is called the *associated sheaf* of $M$.
:::

By definition, $\widetilde{A}=\mathcal{O}_{\Spec A}$, and the global sections of $\widetilde{M}$ are $\widetilde{M}(\Spec A)=\widetilde{M}(D(1))=M_1=M$. The following proposition, the module version of [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="dczg1" }, shows that the associated sheaf has the same local properties as the structure sheaf.

::: Proposition 5
For an $A$-module $M$, the following hold:

1. For any $\mathfrak{p}\in \Spec A$, the stalk satisfies $\widetilde{M}_\mathfrak{p}\cong M_\mathfrak{p}$.
2. For any $f\in A$, we have $\widetilde{M}\vert_{D(f)}\cong \widetilde{M_f}$, where the right-hand side is the associated sheaf on $\Spec A_f\cong D(f)$ of the $A_f$-module $M_f$.
:::
::: Proof
For the first claim, since the $D(f)$ form a base of $\Spec A$ ([\[Topology\] §Bases of a Topological Space, ⁋Proposition 5](/en/math/topology/topological_bases#prop5){: data-lid="mkl1s" }), we have

$$\widetilde{M}_\mathfrak{p}=\varinjlim_{D(f)\ni \mathfrak{p}}\widetilde{M}(D(f))=\varinjlim_{f\not\in \mathfrak{p}}M_f$$

Just as we showed $\varinjlim_{f\not\in \mathfrak{p}}A_f\cong A_\mathfrak{p}$ in the proof of [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="z3yy1" }, the universal properties of localization and direct limits give $\varinjlim_{f\not\in \mathfrak{p}}M_f\cong M_\mathfrak{p}$.

For the second claim, we have $D(f)\cong \Spec A_f$ by [§Schemes, ⁋Lemma 2](/en/math/scheme_theory/schemes#lem2){: data-lid="s54uk" }, and under this isomorphism the principal open sets of $\Spec A_f$ are those of the form $D(fg)$ for $g\in A$. Then

$$\widetilde{M}\vert_{D(f)}(D(fg))=\widetilde{M}(D(fg))=M_{fg}\cong (M_f)_g=\widetilde{M_f}(D(g))$$

and these isomorphisms are compatible with the restriction maps. Hence the two sheaves agree on the base, and thus $\widetilde{M}\vert_{D(f)}\cong \widetilde{M_f}$.
:::

In particular, the first claim says that the stalks of $\widetilde{M}$ are all localizations of $M$, so $\widetilde{M}$ carries all the local information of $M$. 

## Categorical equivalence

We now show that, on an affine scheme, passing from a module to its associated sheaf gives an equivalence between the category of modules and a suitable category of sheaves. We first check that this assignment is an exact functor.

::: Proposition 6
The assignment $M\mapsto \widetilde{M}$ defines an exact functor $\widetilde{(-)}:\rMod{A} \rightarrow \rMod{\mathcal{O}_{\Spec A}}$. That is, a short exact sequence of $A$-modules

$$0 \rightarrow M' \rightarrow M \rightarrow M'' \rightarrow 0$$

induces a short exact sequence of $\mathcal{O}_{\Spec A}$-modules

$$0 \rightarrow \widetilde{M'} \rightarrow \widetilde{M} \rightarrow \widetilde{M''} \rightarrow 0$$
:::
::: Proof
An $A$-module homomorphism $\phi:M \rightarrow N$ induces a localization $\phi_f:M_f \rightarrow N_f$ for each $f\in A$, and since these are compatible with the restriction maps, they define a morphism of sheaves $\widetilde{\phi}:\widetilde{M} \rightarrow \widetilde{N}$. This assignment clearly preserves composition and identities by the functoriality of localization, so $\widetilde{(-)}$ is a functor.

For exactness, we use the fact that a sequence of sheaves is exact if and only if it is exact on every stalk. By [Proposition 5](#prop5){: data-lid="c6vkm" }, taking stalks at an arbitrary $\mathfrak{p}$ turns the given sequence into

$$0 \rightarrow M'_\mathfrak{p} \rightarrow M_\mathfrak{p} \rightarrow M''_\mathfrak{p} \rightarrow 0$$

This is exact because localization is an exact functor ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="esryv" }). The sequence of sheaves is therefore exact on every stalk, and hence exact.
:::

The associated sheaf functor is also compatible with tensor products and localization. That is, $\widetilde{M\otimes_A N}\cong \widetilde{M}\otimes_{\mathcal{O}_{\Spec A}}\widetilde{N}$, and $\widetilde{M}\vert_{D(f)}\cong \widetilde{M_f}$ for any $f$, as we saw in [Proposition 5](#prop5){: data-lid="ysaqm" }. The first of these holds because both sides have the same stalks $(M\otimes_A N)_\mathfrak{p}\cong M_\mathfrak{p}\otimes_{A_\mathfrak{p}}N_\mathfrak{p}$.

For one direction of the equivalence of categories, the main result of this section, we need to know how an arbitrary $\mathcal{O}_{\Spec A}$-module is recovered from a module. The following theorem is the key.

::: Theorem 7
On an affine scheme $\Spec A$, there is a natural isomorphism

$$\Hom_{\mathcal{O}_{\Spec A}}(\widetilde{M}, \widetilde{N})\cong \Hom_A(M, N)$$

for any $A$-modules $M, N$. That is, the functor $\widetilde{(-)}:\rMod{A} \rightarrow \rMod{\mathcal{O}_{\Spec A}}$ is fully faithful.
:::
::: Proof
By [Proposition 6](#prop6){: data-lid="j1xjy" }, the assignment $\phi\mapsto \widetilde{\phi}$ gives a map $\Hom_A(M, N) \rightarrow \Hom_{\mathcal{O}_{\Spec A}}(\widetilde{M}, \widetilde{N})$. Conversely, given a morphism $\psi:\widetilde{M} \rightarrow \widetilde{N}$, taking global sections

$$\psi(\Spec A):\widetilde{M}(\Spec A)=M \rightarrow N=\widetilde{N}(\Spec A)$$

yields an $A$-module homomorphism $\phi=\psi(\Spec A)$. It suffices to show that these two assignments are inverse to each other.

If we start from $\phi\in \Hom_A(M, N)$, then $\widetilde{\phi}$ is by definition $\phi$ on global sections, so one direction is trivial. Conversely, given $\psi:\widetilde{M} \rightarrow \widetilde{N}$, let $\phi=\psi(\Spec A)$. We must show that $\widetilde{\phi}=\psi$, and it suffices to check this on the base $\{D(f)\}$. For any $f\in A$, since $\psi$ is a morphism of sheaves, the diagram

{% diagram Math/Scheme_Theory/Quasicoherent_Sheaves-1.svg width="6.71em" alt="localization square" %}

commutes, where the vertical morphisms are the localization maps. Since $\psi(D(f))$ is an $A_f$-module homomorphism, it is completely determined by its compatibility with $\phi$ in the top row together with $A_f$-linearity: for any $m/f^n\in M_f$,

$$\psi(D(f))\Bigl(\frac{m}{f^n}\Bigr)=\frac{1}{f^n}\psi(D(f))\Bigl(\frac{m}{1}\Bigr)=\frac{1}{f^n}\frac{\phi(m)}{1}=\frac{\phi(m)}{f^n}=\widetilde{\phi}(D(f))\Bigl(\frac{m}{f^n}\Bigr)$$

Therefore $\psi(D(f))=\widetilde{\phi}(D(f))$ for all $f$, and hence $\psi=\widetilde{\phi}$.
:::

[Theorem 7](#thm7){: data-lid="c8sis" } shows that the associated sheaf functor is fully faithful. However, not every $\mathcal{O}_{\Spec A}$-module is an associated sheaf, so to obtain the right equivalence of categories we have to restrict the category of sheaves suitably. 

::: Definition 8
An $\mathcal{O}_X$-module $\mathcal{F}$ on a scheme $X$ is a *quasi-coherent sheaf* if for every $x\in X$ there exists an affine open neighborhood $U\cong \Spec A$ of $x$ such that $\mathcal{F}\vert_U\cong \widetilde{M}$ for some $A$-module $M$.
:::

By definition, then, quasi-coherent sheaves are those that are locally associated sheaves. The quasi-coherent sheaves on $X$ and the morphisms between them form a full subcategory of $\rMod{\mathcal{O}_X}$, denoted by $\QCoh(X)$. With this subcategory, we can promote [Theorem 7](#thm7){: data-lid="t64n7" } to an equivalence on affine schemes.

::: Theorem 9
For an affine scheme $\Spec A$, the functor

$$\widetilde{(-)}:\rMod{A} \rightarrow \QCoh(\Spec A)$$

is an equivalence of categories.
:::
::: Proof
Since $\widetilde{(-)}$ is fully faithful by [Theorem 7](#thm7){: data-lid="192fa" }, it suffices to show that it is essentially surjective ([\[Category Theory\] §Natural Transformations, ⁋Theorem 5](/en/math/category_theory/natural_transformations#thm5){: data-lid="n18am" }). That is, we must show that any quasi-coherent sheaf $\mathcal{F}\in \QCoh(\Spec A)$ is isomorphic to the associated sheaf of some $A$-module.

Let $M=\mathcal{F}(\Spec A)$; we claim that $\mathcal{F}\cong \widetilde{M}$. For each $f\in A$ we have the restriction map $M=\mathcal{F}(\Spec A) \rightarrow \mathcal{F}(D(f))$, and since $f$ acts invertibly on the image, the universal property of $A_f$ determines an $A_f$-module homomorphism

$$\theta_f:M_f \rightarrow \mathcal{F}(D(f))$$

These define a morphism $\theta:\widetilde{M} \rightarrow \mathcal{F}$ on the base $\{D(f)\}$, so it suffices to show that $\theta$ is an isomorphism on each stalk.

For this we use the quasi-coherence of $\mathcal{F}$. For each point $\mathfrak{p}$, there exist some $g$ and some $A_g$-module $N$ such that $\mathfrak{p}\in D(g)$ and $\mathcal{F}\vert_{D(g)}\cong \widetilde{N}$. We may indeed shrink the affine open neighborhood in [Definition 8](#def8){: data-lid="eb3h3" } to a principal open set: as in the proof of [§Schemes, ⁋Lemma 3](/en/math/scheme_theory/schemes#lem3){: data-lid="d6690" }, it contains a smaller neighborhood that is a principal open set both of $\Spec A$ and of the original neighborhood, and on this smaller one we again have an associated sheaf by the second claim of [Proposition 5](#prop5){: data-lid="lawwh" }. Then $N=\mathcal{F}(D(g))$, and by [Proposition 5](#prop5){: data-lid="17pto" }, the restriction of $\theta$ to $D(g)$ is of the form $\widetilde{M_g} \rightarrow \widetilde{N}$. By [Theorem 7](#thm7){: data-lid="r1yy1" }, a morphism between two associated sheaves is determined by its map on global sections, so this restriction is an isomorphism if and only if the natural localization map $M_g=\mathcal{F}(\Spec A)_g \rightarrow \mathcal{F}(D(g))=N$ is. We now check that the latter is an isomorphism. Since $\Spec A$ is quasi-compact, we can cover $\Spec A$ by finitely many principal open sets $D(h_1),\ldots,D(h_m)$ on which $\mathcal{F}$ is an associated sheaf, and the sheaf condition gives the exact sequence

$$0 \rightarrow \mathcal{F}(\Spec A) \rightarrow \prod_i \mathcal{F}(D(h_i)) \rightarrow \prod_{i,j}\mathcal{F}(D(h_ih_j))$$

Since $\mathcal{F}$ is an associated sheaf on each $D(h_i)$ and $D(h_ih_j)$, its sections there are $A$-modules, and since the products are finite, the exact functor $(-)\otimes_A A_g$ not only preserves the exactness of this sequence but also commutes with the products. Localizing the sequence at $g$ therefore gives an exact sequence that is precisely the sheaf condition on $D(g)$ for the covering $\{D(h_ig)\}$, and we obtain $M_g\cong \mathcal{F}(D(g))=N$. The quasi-compactness of $\Spec A$ is essential here, as it guarantees a finite covering. Therefore $\theta$ is an isomorphism on each $D(g)$, and hence on every stalk, so $\theta:\widetilde{M} \rightarrow \mathcal{F}$ is an isomorphism of sheaves.
:::

[Theorem 9](#thm9){: data-lid="xcwb6" } tells us that working with quasi-coherent sheaves on an affine scheme is the same as working with modules. Every quasi-coherent sheaf on $\Spec A$ is completely recovered from its module of global sections $M=\Gamma(\Spec A, \mathcal{F})$, and through the exactness in [Proposition 6](#prop6){: data-lid="8uy2a" } and the compatibility with tensor products mentioned above, this correspondence identifies the algebra of modules with the algebra of sheaves.

## Affine-Local Property of Quasi-Coherence

[Definition 8](#def8){: data-lid="rwxy7" } only requires that each point have some affine open neighborhood on which the given sheaf is an associated sheaf. As the following theorem shows, however, this condition implies a much stronger property, namely that the sheaf is an associated sheaf on every affine open subset of $X$. In this sense, quasi-coherence is an affine-local property.

::: Theorem 10
For an $\mathcal{O}_X$-module $\mathcal{F}$ on a scheme $X$, the following are equivalent.

1. $\mathcal{F}$ is a quasi-coherent sheaf.
2. For every affine open subset $U\cong \Spec A$ of $X$, the associated sheaf of the $A$-module $M_U=\mathcal{F}(U)$ gives $\mathcal{F}\vert_U\cong \widetilde{M_U}$.
:::
::: Proof
The second condition trivially implies the first by [Definition 8](#def8){: data-lid="menzp" }, so we prove the converse. Suppose $\mathcal{F}$ is a quasi-coherent sheaf, and fix an arbitrary affine open subset $U=\Spec A$. If we show that $\mathcal{F}\vert_U$ is a quasi-coherent sheaf on $\Spec A$, then [Theorem 9](#thm9){: data-lid="h700n" } gives $\mathcal{F}\vert_U\cong \widetilde{M_U}$, where $M_U=\mathcal{F}(U)$.

By the quasi-coherence of $\mathcal{F}$, each point $x$ of $U$ has an affine open neighborhood $V\cong \Spec B$ in $X$ with $\mathcal{F}\vert_V\cong \widetilde{N}$ for some $B$-module $N$. As in the proof of [§Schemes, ⁋Lemma 3](/en/math/scheme_theory/schemes#lem3){: data-lid="3ttob" }, $U\cap V$ is covered by principal open sets $D(f)$ of $U$ ($f\in A$), and also by principal open sets $D(g)$ of $V$ ($g\in B$). Choosing these small enough to satisfy both conditions at once, we obtain an affine open subset $W=\Spec A_f=\Spec B_g$ that contains $x$ and is a principal open set of both $U$ and $V$.

Since $\mathcal{F}\vert_V\cong \widetilde{N}$, [Proposition 5](#prop5){: data-lid="t41yn" } gives $\mathcal{F}\vert_W\cong \widetilde{N}\vert_{D(g)}\cong \widetilde{N_g}$, and viewed on $W=\Spec A_f$, this is the associated sheaf of the $A_f$-module $N_g$. Thus each point of $U=\Spec A$ has a principal open neighborhood on which $\mathcal{F}\vert_U$ is an associated sheaf, and so $\mathcal{F}\vert_U$ is a quasi-coherent sheaf on $\Spec A$.
:::

To establish quasi-coherence, it is therefore enough to check that a sheaf is an associated sheaf on the members of a single affine cover, and it is then automatically an associated sheaf on every affine open subset. Thanks to this affine-locality, many statements about quasi-coherent sheaves can be proved by reducing them to statements about associated sheaves.

Among quasi-coherent sheaves, we single out those that correspond on affines to finitely generated or finitely presented modules. These notions work best under Noetherian hypotheses.

::: Definition 11
A quasi-coherent sheaf $\mathcal{F}$ on a scheme $X$ is said to be of *finite type* if each point has an affine open neighborhood $U\cong \Spec A$ such that $\mathcal{F}\vert_U\cong \widetilde{M}$ for a finitely generated $A$-module $M$. If, in addition, these affine open neighborhoods can be chosen so that $M$ is a finitely presented $A$-module on each of them, we call $\mathcal{F}$ a *coherent sheaf*.
:::

On a locally Noetherian scheme, finitely generated and finitely presented modules coincide, so in this case a coherent sheaf is simply a quasi-coherent sheaf of finite type. The coherent sheaves on $X$ form a full subcategory $\Coh(X)$ of $\QCoh(X)$. The simplest example is $\mathcal{O}_X$ itself: on an affine it is $\widetilde{A}$, and $A$ is a free module over itself, so $\mathcal{O}_X$ is coherent.

The finite type condition allows generation at a point to spread to a neighborhood of that point. Suppose that $\mathcal{F}$ is of finite type and that $\mathcal{F}\vert_U\cong\widetilde{M}$ on the affine open neighborhood $U=\Spec A$ given by [Definition 11](#def11){: data-lid="60ha4" }. Let $\mathfrak{p}$ be the prime corresponding to a point $x\in U$, and suppose that the images of $m_1,\ldots, m_r\in M$ generate the stalk $M_\mathfrak{p}$. Then $N=M/\sum_iAm_i$ is finitely generated and $N_\mathfrak{p}=0$, so each generator of $N$ is annihilated by some element outside $\mathfrak{p}$. Since $\mathfrak{p}$ is prime, the product $f$ of these elements is not in $\mathfrak{p}$ either, and $fN=0$ gives $N_f=0$. In other words, sections that generate the stalk at a point always generate all of $\mathcal{F}$ over some neighborhood $D(f)$ of that point.

## Locally Free Sheaves and Invertible Sheaves

Among quasi-coherent sheaves, those that locally correspond to free modules are especially important, as the algebro-geometric counterparts of vector bundles.

::: Definition 12
An $\mathcal{O}_X$-module $\mathcal{E}$ on a scheme $X$ is a *locally free sheaf of rank $r$* if each point $x\in X$ has an open neighborhood $U$ such that $\mathcal{E}\vert_U\cong \mathcal{O}_U^{\oplus r}$. A locally free sheaf of rank $1$ is called an *invertible sheaf*.
:::

A locally free sheaf is always quasi-coherent. Indeed, if we shrink the neighborhood of each point to an affine $\Spec A$, then $\mathcal{E}\vert_{\Spec A}\cong \mathcal{O}_{\Spec A}^{\oplus r}=\widetilde{A^{\oplus r}}$ is the associated sheaf of the free module $A^{\oplus r}$. If moreover the rank is finite, then $A^{\oplus r}$ is finitely presented, so the locally free sheaf is also coherent.

In [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Definition 23](/en/math/algebraic_varieties/line_bundles#def23){: data-lid="h4bsw" }, we defined a vector bundle of rank $r$ on a variety by the data of local trivializations, and we saw that in rank $1$ its sheaf of sections is an invertible sheaf. ([\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Proposition 5](/en/math/algebraic_varieties/line_bundles#prop5){: data-lid="9o7h9" }) In general rank, too, local trivializations identify the sheaf of sections on each $U_i$ with $\mathcal{O}_{U_i}^{\oplus r}$. Hence, in the language of schemes, locally free sheaves correspond precisely to the sheaves of sections of such vector bundles, and in particular invertible sheaves correspond to line bundles. ([\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Definition 1](/en/math/algebraic_varieties/line_bundles#def1){: data-lid="nlb9k" }) As its name suggests, an invertible sheaf has an inverse with respect to the tensor product.

The fiber of a vector bundle over a point also has a direct analogue in the language of sheaves. For an $\mathcal{O}_X$-module $\mathcal{F}$ and a point $x\in X$, using the residue field $\kappa(x)=\mathcal{O}_{X,x}/\mathfrak{m}_x$ defined in [§Schemes](/en/math/scheme_theory/schemes){: data-lid="30vq2" }, we define the *fiber* of $\mathcal{F}$ at $x$ to be

$$\mathcal{F}\otimes\kappa(x)=\mathcal{F}_x\otimes_{\mathcal{O}_{X,x}}\kappa(x)=\mathcal{F}_x/\mathfrak{m}_x\mathcal{F}_x$$

The fiber is different from the stalk. The stalk $\mathcal{F}_x$ is an $\mathcal{O}_{X,x}$-module that remembers all germs around $x$, whereas the fiber is the $\kappa(x)$-vector space obtained by reducing modulo the maximal ideal, which retains only the values at that point. For instance, the stalk of $\mathcal{O}_X$ is the entire local ring $\mathcal{O}_{X,x}$, but its fiber is $\kappa(x)$. If $\mathcal{E}$ is a locally free sheaf of rank $r$, then on a trivializing neighborhood the stalk is $\mathcal{O}_{X,x}^{\oplus r}$ and the fiber is $\kappa(x)^{\oplus r}$, which is exactly the fiber over $x$ of the corresponding vector bundle. For a general quasi-coherent sheaf, of course, the dimension of the fiber may vary from point to point; for finitely generated modules on affines, this dimension is upper semicontinuous by [§Flat Morphisms, ⁋Proposition 22](/en/math/scheme_theory/flat_morphisms#prop22){: data-lid="2nq2l" }.

::: Proposition 13
For an invertible sheaf $\mathcal{L}$, the sheaf $\mathcal{L}^\vee=\sHom_{\mathcal{O}_X}(\mathcal{L}, \mathcal{O}_X)$ is also invertible, and $\mathcal{L}\otimes_{\mathcal{O}_X}\mathcal{L}^\vee\cong \mathcal{O}_X$.
:::
::: Proof
Since the question is local, it suffices to check on an open set $U$ where $\mathcal{L}\vert_U\cong \mathcal{O}_U$. There we have

$$\mathcal{L}^\vee\vert_U=\sHom_{\mathcal{O}_U}(\mathcal{O}_U, \mathcal{O}_U)\cong \mathcal{O}_U$$

so $\mathcal{L}^\vee$ is an invertible sheaf. Also, on $U$ we have

$$(\mathcal{L}\otimes_{\mathcal{O}_X}\mathcal{L}^\vee)\vert_U\cong \mathcal{O}_U\otimes_{\mathcal{O}_U}\mathcal{O}_U\cong \mathcal{O}_U$$

and since these local isomorphisms come from the naturally defined evaluation morphism $\mathcal{L}\otimes_{\mathcal{O}_X}\mathcal{L}^\vee \rightarrow \mathcal{O}_X$ ($s\otimes \phi\mapsto \phi(s)$), they glue to a global isomorphism $\mathcal{L}\otimes_{\mathcal{O}_X}\mathcal{L}^\vee\cong \mathcal{O}_X$.
:::

Therefore, the invertible sheaves form a group under the tensor product, with identity $\mathcal{O}_X$ and with $\mathcal{L}^\vee$ as the inverse of $\mathcal{L}$. This is the scheme version of the Picard group $\Pic(X)$ defined in [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Definition 9](/en/math/algebraic_varieties/line_bundles#def9){: data-lid="ca1ku" }.

One of the most important ways to obtain an invertible sheaf is to take an exterior power of a locally free sheaf. Since exterior powers commute with base change ([\[Multilinear Algebra\] §Tensor Algebra, ⁋Proposition 14](/en/math/multilinear_algebra/tensor_algebras#prop14){: data-lid="65da7" }), we have $\bigl(\bigwedge^rM\bigr)_g\cong \bigwedge^r(M_g)$ for an $A$-module $M$ and $g\in A$. Thus if $\mathcal{F}\vert_U\cong \widetilde{M}$ on $U=\Spec A$, the local models are compatible with restriction, and [Proposition 5](#prop5){: data-lid="777jz" } gives

$$\bigl(\bigwedge\nolimits^r\mathcal{F}\bigr)\big\vert_U\cong \widetilde{\bigwedge\nolimits^rM}$$

Therefore, the exterior powers of a quasi-coherent sheaf are again quasi-coherent. 

In particular, let $\mathcal{E}$ be a locally free sheaf of rank $n$. On an open set $U$ where $\mathcal{E}\vert_U\cong \mathcal{O}_U^{\oplus n}$ with basis $e_1,\ldots, e_n$, the elements $e_J$ ($\lvert J\rvert=r$) formed from this basis are a basis of $\bigwedge^r\mathcal{E}\vert_U$ ([\[Multilinear Algebra\] §Tensor Algebra, ⁋Proposition 13](/en/math/multilinear_algebra/tensor_algebras#prop13){: data-lid="ehl0h" }), which is therefore a free sheaf of rank $\binom{n}{r}$. Thus $\bigwedge^r\mathcal{E}$ is again locally free, and when $r=n$ it has rank $1$, that is, it is an invertible sheaf. This last sheaf is called the *determinant* of $\mathcal{E}$, and we write $\det\mathcal{E}=\bigwedge^n\mathcal{E}$. A locally free sheaf of rank $n$ thus determines an element of $\Pic(X)$ via its determinant.

## Pullback and Pushforward

We now turn to two operations that transport quasi-coherent sheaves along a morphism of schemes. Given a morphism $\varphi:X \rightarrow Y$, we define the pullback, which pulls a sheaf on $Y$ back to $X$, and the pushforward, which pushes a sheaf on $X$ forward to $Y$.

::: Definition 14
Let $\varphi:X \rightarrow Y$ be a morphism of schemes.

1. For an $\mathcal{O}_X$-module $\mathcal{F}$ on $X$, the *pushforward* $\varphi_\ast \mathcal{F}$ is the $\mathcal{O}_Y$-module on $Y$ given on open sets by $V\mapsto \mathcal{F}(\varphi^{-1}(V))$ ([\[Topology\] §Presheaves, ⁋Example 8](/en/math/topology/presheaves#ex8){: data-lid="h8799" }). Its module structure comes from the sheaf morphism $\varphi^\sharp:\mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$ that is part of the morphism.
2. For an $\mathcal{O}_Y$-module $\mathcal{G}$ on $Y$, the *pullback* $\varphi^\ast \mathcal{G}$ is the $\mathcal{O}_X$-module on $X$ given by

    $$\varphi^\ast \mathcal{G}=\varphi^{-1}\mathcal{G}\otimes_{\varphi^{-1}\mathcal{O}_Y}\mathcal{O}_X$$

    Here, $\varphi^{-1}$ is the inverse image sheaf of [\[Topology\] §Sheaves, ⁋Definition 10](/en/math/topology/sheaves#def10){: data-lid="k52wd" }.
:::

On affines, both operations reduce to familiar operations on modules. If $\varphi$ is a morphism $\Spec B \rightarrow \Spec A$ between affine schemes, that is, if it comes from a ring homomorphism $\phi:A \rightarrow B$, then the pullback of an $A$-module $M$ is the extension of scalars $\widetilde{M\otimes_A B}$, and the pushforward of a $B$-module $N$ is the restriction of scalars $\widetilde{\phi^\ast N}$ ([\[Algebraic Structures\] §Change of Scalars, ⁋Definition 1](/en/math/algebraic_structures/change_of_base_ring#def1){: data-lid="maj81" }, [Change of Scalars, ⁋Definition 3](/en/math/algebraic_structures/change_of_base_ring#def3){: data-lid="84uvw" }). The adjunction $\phi_!\dashv \phi^\ast$ of [\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="bx23o" } then translates directly into $\varphi^\ast\dashv \varphi_\ast$.

It is natural to ask whether these two operations preserve quasi-coherence, and the answer is different for each. The pullback always preserves it, whereas the pushforward requires additional conditions. Intuitively, quasi-coherence on an affine chart takes the form of a presentation

$$\mathcal{O}^{(J)} \rightarrow \mathcal{O}^{(I)} \rightarrow \mathcal{F} \rightarrow 0$$

by free $\mathcal{O}_X$-modules. The left adjoint $\varphi^\ast$ preserves direct sums and cokernels and therefore carries such a presentation over directly, whereas the right adjoint $\varphi_\ast$ does not.

::: Proposition 15
For a morphism of schemes $\varphi:X \rightarrow Y$ and a quasi-coherent sheaf $\mathcal{G}$ on $Y$, the pullback $\varphi^\ast \mathcal{G}$ is a quasi-coherent sheaf on $X$.
:::
::: Proof
Since quasi-coherence is an affine-local property ([Theorem 10](#thm10){: data-lid="ydqrf" }), it suffices to treat the case where $X=\Spec B$ and $Y=\Spec A$. In this case, $\varphi$ comes from a ring homomorphism $\phi:A \rightarrow B$ ([§Affine Scheme, ⁋Proposition 11](/en/math/scheme_theory/affine_schemes#prop11){: data-lid="w5r4j" }), and there exists an $A$-module $M$ with $\mathcal{G}=\widetilde{M}$ ([Theorem 9](#thm9){: data-lid="s9cxf" }).

We claim that $\varphi^\ast \widetilde{M}\cong \widetilde{M\otimes_A B}$, and prove this by comparing stalks. Let $\mathfrak{q}\in \Spec B$ and $\mathfrak{p}=\phi^{-1}(\mathfrak{q})$. Since inverse images and tensor products are compatible with stalks, we have

$$(\varphi^\ast \widetilde{M})_\mathfrak{q}=(\varphi^{-1}\widetilde{M})_\mathfrak{q}\otimes_{(\varphi^{-1}\mathcal{O}_{\Spec A})_\mathfrak{q}}\mathcal{O}_{\Spec B,\mathfrak{q}}\cong \widetilde{M}_\mathfrak{p}\otimes_{A_\mathfrak{p}}B_\mathfrak{q}\cong M_\mathfrak{p}\otimes_{A_\mathfrak{p}}B_\mathfrak{q}$$

([Proposition 5](#prop5){: data-lid="pwm55" }), while the stalk of the base change module is

$$(\widetilde{M\otimes_A B})_\mathfrak{q}=(M\otimes_A B)_\mathfrak{q}\cong M\otimes_A B_\mathfrak{q}\cong M_\mathfrak{p}\otimes_{A_\mathfrak{p}}B_\mathfrak{q}$$

Since these isomorphisms are natural, we obtain an isomorphism of sheaves $\varphi^\ast \widetilde{M}\cong \widetilde{M\otimes_A B}$, and therefore $\varphi^\ast \mathcal{G}$ is an associated sheaf, and in particular quasi-coherent.
:::

For the pushforward to preserve quasi-coherence, the morphism must be quasi-compact and quasi-separated. This is because, when we compute $\varphi_\ast \mathcal{F}(V)=\mathcal{F}(\varphi^{-1}(V))$ over an affine, we obtain a module structure compatible with localization only if we can cover $\varphi^{-1}(V)$ by finitely many affines and also control their intersections.

::: Theorem 16
For a quasi-compact and quasi-separated morphism of schemes $\varphi:X \rightarrow Y$ and a quasi-coherent sheaf $\mathcal{F}$ on $X$, the pushforward $\varphi_\ast \mathcal{F}$ is a quasi-coherent sheaf on $Y$.
:::
::: Proof
Since quasi-coherence is an affine-local property ([Theorem 10](#thm10){: data-lid="udo8u" }), it suffices to treat the case $Y=\Spec A$. In this case, since $\varphi$ is quasi-compact, $X$ is covered by finitely many affine open subsets $U_i=\Spec B_i$ ($i=1,\ldots, n$). Moreover, since $\varphi$ is quasi-separated, each $U_i\cap U_j$ is also covered by finitely many affine open subsets $U_{ijk}=\Spec C_{ijk}$.

Let $M=\Gamma(X, \mathcal{F})=\varphi_\ast \mathcal{F}(\Spec A)$. We show that $\varphi_\ast \mathcal{F}\cong \widetilde{M}$, for which it suffices to check that $\varphi_\ast \mathcal{F}(D(g))\cong M_g$ for each $D(g)\subseteq \Spec A$. By definition, $\varphi_\ast \mathcal{F}(D(g))=\mathcal{F}(\varphi^{-1}(D(g)))$, and the sheaf condition (the sheaf axiom for general sheaves following [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="jyrem" }) gives the equalizer

$$\mathcal{F}(\varphi^{-1}(D(g)))=\ker\Bigl(\prod_i \mathcal{F}(U_i\cap \varphi^{-1}(D(g))) \rightrightarrows \prod_{i,j,k}\mathcal{F}(U_{ijk}\cap \varphi^{-1}(D(g)))\Bigr)$$

Now $U_i\cap \varphi^{-1}(D(g))=\Spec (B_i)_{g}$ is a principal open set and $\mathcal{F}\vert_{U_i}$ is quasi-coherent, so writing $\mathcal{F}(U_i)=N_i$, we have

$$\mathcal{F}(U_i\cap \varphi^{-1}(D(g)))=(N_i)_g\cong \mathcal{F}(U_i)\otimes_A A_g$$

by [Proposition 5](#prop5){: data-lid="rx24z" }, and the same identity holds for $U_{ijk}$. Since localization $(-)\otimes_A A_g$ is an exact functor ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="w0q0z" }), it commutes with the equalizer above, and since the products involved are finite, we obtain

$$\mathcal{F}(\varphi^{-1}(D(g)))\cong \ker\Bigl(\prod_i N_i \rightrightarrows \prod_{i,j,k}\mathcal{F}(U_{ijk})\Bigr)\otimes_A A_g=M\otimes_A A_g=M_g$$

Finiteness is essential here for the products to commute with localization, and this is why quasi-compactness and quasi-separatedness are needed. Therefore $\varphi_\ast \mathcal{F}(D(g))\cong M_g$ for all $g$, so $\varphi_\ast \mathcal{F}\cong \widetilde{M}$ is a quasi-coherent sheaf.
:::

The quasi-compactness and quasi-separatedness hypotheses in [Theorem 16](#thm16){: data-lid="kpbr7" } are essential. For instance, for a morphism that requires gluing infinitely many affines, computing sections over $\varphi^{-1}(D(g))$ involves infinite products, which may fail to commute with localization. However, morphisms between Noetherian schemes, and notably also morphisms between affine schemes, always satisfy these conditions, so the pushforward preserves quasi-coherence in the situations that usually arise in practice.

Finally, we consider how the pushforward interacts with the tensor product. In general, $\varphi_\ast$ does not preserve tensor products, but if one of the two factors is the pullback of a locally free sheaf on the base, that factor can be taken out of $\varphi_\ast$.

::: Proposition 17 (Projection formula)
For a morphism of schemes $\varphi:X \rightarrow Y$, a quasi-coherent sheaf $\mathcal{F}$ on $X$, and a locally free sheaf $\mathcal{L}$ of finite rank on $Y$ ([Definition 12](#def12){: data-lid="umb19" }), there is an isomorphism

$$\varphi_\ast(\mathcal{F}\otimes_{\mathcal{O}_X}\varphi^\ast \mathcal{L})\cong \varphi_\ast \mathcal{F}\otimes_{\mathcal{O}_Y}\mathcal{L}$$
:::
::: Proof
We first construct a natural morphism for an arbitrary $\mathcal{O}_Y$-module $\mathcal{L}$. The pullback in [Definition 14](#def14){: data-lid="ailpw" } is the composition of $\varphi^{-1}$ with base change to $\mathcal{O}_X$, so it commutes with tensor products. Combining this with the counit $\varepsilon:\varphi^\ast\varphi_\ast \mathcal{F} \rightarrow \mathcal{F}$ of the adjunction $\varphi^\ast\dashv \varphi_\ast$, we obtain

$$\varphi^\ast(\varphi_\ast \mathcal{F}\otimes \mathcal{L})\cong \varphi^\ast\varphi_\ast \mathcal{F}\otimes \varphi^\ast \mathcal{L}\xrightarrow{\varepsilon\otimes\id}\mathcal{F}\otimes \varphi^\ast \mathcal{L}$$

The adjoint of this morphism is the desired $\theta:\varphi_\ast \mathcal{F}\otimes \mathcal{L} \rightarrow \varphi_\ast(\mathcal{F}\otimes \varphi^\ast \mathcal{L})$, and it is natural in $\mathcal{L}$.

We now show that $\theta$ is an isomorphism when $\mathcal{L}$ is locally free of finite rank. The pushforward commutes with restriction to open subsets of the base, that is, $\varphi_\ast \mathcal{G}\vert_V$ is the pushforward along $\varphi^{-1}(V) \rightarrow V$, so it suffices to check that $\theta$ is an isomorphism on open subsets covering $Y$. By assumption, the open subsets $V$ with $\mathcal{L}\vert_V\cong \mathcal{O}_V^{\oplus r}$ cover $Y$, and on such $V$ we have $\varphi^\ast \mathcal{L}\cong \mathcal{O}^{\oplus r}$. The tensor product commutes with finite direct sums, and $\varphi_\ast$, being a right adjoint, commutes with finite products and hence also with finite direct sums. ([\[Category Theory\] §Adjoint Functors, ⁋Theorem 9](/en/math/category_theory/adjoints#thm9){: data-lid="39jwm" }) Thus both sides are $(\varphi_\ast \mathcal{F}\vert_V)^{\oplus r}$ on $V$, and by naturality $\theta$ is, under this identification, the direct sum of $r$ identity morphisms. Hence $\theta$ is an isomorphism on each $V$, and therefore an isomorphism.
:::

[Proposition 17](#prop17){: data-lid="blg2p" } says that $\varphi_\ast$ is not merely an operation on abelian sheaves, but respects the $\mathcal{O}_Y$-module structure. It is the algebro-geometric version of the identity

$$\pi_!(\pi^\ast\alpha\smile\beta)=\alpha\smile\pi_!\beta$$

given by the Gysin homomorphism $\pi_!$ in [\[Algebraic Topology\] §Characteristic Classes of Vector Bundles](/en/math/algebraic_topology/characteristic_classes){: data-lid="va1j4" }. Both come from the same idea, that whatever is pulled back from the base can be taken out of the pushforward.

## Ideal Sheaves and Closed Subschemes

The most important application of the fact that the pushforward preserves quasi-coherence is to the ideal sheaf determined by a closed subscheme. On an affine scheme $\Spec A$, an ideal $\mathfrak{a}\subseteq A$ is itself an $A$-module, and thus defines an associated sheaf $\widetilde{\mathfrak{a}}$, which is a subsheaf of $\mathcal{O}_{\Spec A}=\widetilde{A}$. For a general scheme $X$, the ideal sheaf $\mathcal{I}_{Z/X}=\ker\iota^\sharp$ defined by a closed embedding $\iota:Z \rightarrow X$ also gives an ideal on each affine open subset ([§Closed Subschemes, ⁋Definition 5](/en/math/scheme_theory/closed_subschemes#def5){: data-lid="muxab" }), but whether these ideals are compatible with localization and glue into a single associated sheaf is a separate question. The localization condition that [§Closed Subschemes, ⁋Proposition 6](/en/math/scheme_theory/closed_subschemes#prop6){: data-lid="wj861" } requires for gluing is precisely quasi-coherence, so what we have to check is that $\mathcal{I}_{Z/X}$ is quasi-coherent. This follows from [Theorem 16](#thm16){: data-lid="jwl92" }.

::: Proposition 18
For a closed embedding $\iota:Z \rightarrow X$ ([§Closed Subschemes, ⁋Definition 2](/en/math/scheme_theory/closed_subschemes#def2){: data-lid="5d28s" }), both $\iota_\ast \mathcal{O}_Z$ and the ideal sheaf $\mathcal{I}_{Z/X}$ are quasi-coherent sheaves on $X$.
:::
::: Proof
Of the three hypotheses of [Theorem 16](#thm16){: data-lid="kwy6g" }, the quasi-coherence of $\mathcal{O}_Z$ on $Z$ is immediate, since $\mathcal{O}_Z\vert_{\Spec B}=\widetilde{B}$ on each affine open subset $\Spec B\subseteq Z$. It therefore suffices to verify that $\iota$ is quasi-compact and quasi-separated. Fix an affine open subset $U\cong \Spec A$ of $X$, and let $W=\iota^{-1}(U)$. As a continuous map, $\iota$ is a homeomorphism from $Z$ onto a closed subset of $X$, so $W$ is homeomorphic to the closed subset $C=\iota(Z)\cap U$ of $U$. Affine schemes are quasi-compact ([§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="hmaku" }), and a closed subset of a quasi-compact space is quasi-compact, so $W$ is also quasi-compact. That is, $\iota$ is a quasi-compact morphism. ([§Properties of Scheme Morphisms, ⁋Definition 2](/en/math/scheme_theory/properties_of_scheme_morphisms#def2){: data-lid="j0qpp" })

Quasi-separatedness can also be checked from the topology of $C$ alone. Since $\{D(f)\}_{f\in A}$ is a base for $U$, any open subset of $C$ is a union of sets of the form $C\cap D(f)$, and each $C\cap D(f)$ is quasi-compact because it is a closed subset of the quasi-compact space $D(f)\cong \Spec A_f$. Therefore, any quasi-compact open subset of $C$ is a finite union of sets of the form $C\cap D(f)$, and the intersection of two such subsets is a finite union of sets of the form $C\cap D(f)\cap D(g)=C\cap D(fg)$, which is again quasi-compact. That is, $W$ is a quasi-separated scheme, and since $U$ was an arbitrary affine open subset, $\iota$ is a quasi-separated morphism. ([§Properties of Scheme Morphisms, ⁋Definition 5](/en/math/scheme_theory/properties_of_scheme_morphisms#def5){: data-lid="xbp2q" }) Now by [Theorem 16](#thm16){: data-lid="0tn51" }, $\iota_\ast \mathcal{O}_Z$ is a quasi-coherent sheaf on $X$.

It remains to consider $\mathcal{I}_{Z/X}=\ker\iota^\sharp$. Since quasi-coherence is affine-local ([Theorem 10](#thm10){: data-lid="p2dwv" }), it suffices to work on the affine open subset $U=\Spec A$ fixed above. Setting $N=(\iota_\ast \mathcal{O}_Z)(U)$, we have $(\iota_\ast \mathcal{O}_Z)\vert_U\cong \widetilde{N}$ by [Theorem 10](#thm10){: data-lid="6x9os" }. The restriction of $\iota^\sharp$ to $U$ is therefore a morphism of the form $\widetilde{A} \rightarrow \widetilde{N}$, which by [Theorem 7](#thm7){: data-lid="iifd4" } is $\widetilde{\phi}$ for some $A$-module homomorphism $\phi:A \rightarrow N$. Applying [Proposition 6](#prop6){: data-lid="3c4dz" } to the two short exact sequences

$$0 \rightarrow \ker\phi \rightarrow A \rightarrow \im\phi \rightarrow 0,\qquad 0 \rightarrow \im\phi \rightarrow N \rightarrow N/\im\phi \rightarrow 0$$

shows that $\widetilde{\im\phi} \rightarrow \widetilde{N}$ is injective and $\widetilde{\ker\phi}=\ker(\widetilde{A} \rightarrow \widetilde{\im\phi})$, and hence $\ker\widetilde{\phi}=\widetilde{\ker\phi}$. That is, $\mathcal{I}_{Z/X}\vert_U\cong \widetilde{\ker\phi}$ is an associated sheaf, and so $\mathcal{I}_{Z/X}$ is quasi-coherent.
:::

Thus the closed subschemes of $X$ correspond precisely to the quasi-coherent ideal sheaves of $\mathcal{O}_X$, that is, the quasi-coherent $\mathcal{O}_X$-submodules of $\mathcal{O}_X$. One direction is [Proposition 18](#prop18){: data-lid="24v29" }. Conversely, given such an $\mathcal{I}$, for each affine open subset $\Spec A$ the module $\mathcal{I}(\Spec A)$ is an ideal of $A$, and $\mathcal{I}(D(f))\cong \mathcal{I}(\Spec A)_f$ by [Theorem 10](#thm10){: data-lid="kiu0l" } and [Lemma 3](#lem3){: data-lid="gwkzp" }. Hence $\mathcal{I}$ induces a unique closed subscheme of $X$ by [§Closed Subschemes, ⁋Proposition 6](/en/math/scheme_theory/closed_subschemes#prop6){: data-lid="748jt" }. On affines, this is nothing other than the correspondence between an ideal $\mathfrak{a}\subseteq A$ and the quotient $A/\mathfrak{a}$. [Proposition 18](#prop18){: data-lid="2cmre" } is also the fact that we used without proof in the proof of [§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="sacst" }.

## Relative Spectrum and Relative Proj

A closed embedding is completely described by a particular sheaf, namely an ideal sheaf of $\mathcal{O}_X$, and we saw above that this ideal sheaf is quasi-coherent. Closed embeddings are not the only morphisms completely determined by a sheaf in this way: we will see that affine morphisms also admit such a description. ([§Properties of Scheme Morphisms, ⁋Definition 8](/en/math/scheme_theory/properties_of_scheme_morphisms#def8){: data-lid="jtbrp" }) The key fact is that to define an affine morphism $X\rightarrow S$, it suffices to glue the affine open subschemes of $X$, together with their maps to $S$. Since an affine subscheme is completely determined by its coordinate ring, we can instead solve the problem of gluing these rings. For an affine morphism $\varphi: X \rightarrow S$, each ring $\mathcal{O}_X(\varphi^{-1}(V))$ comes with a ring homomorphism from $\mathcal{O}_S(V)$ given by the structure morphism, and is thus an $\mathcal{O}_S(V)$-algebra. All of these data are therefore packaged into a single sheaf $\varphi_\ast\mathcal{O}_X$ on $S$ together with its algebra structure.

::: Definition 19
An $\mathcal{O}_S$-module $\mathcal{A}$ on a scheme $S$ is a *quasi-coherent $\mathcal{O}_S$-algebra* if $\mathcal{A}$ is a quasi-coherent sheaf ([Definition 8](#def8){: data-lid="bpt45" }), $\mathcal{A}(V)$ has the structure of a commutative $\mathcal{O}_S(V)$-algebra for each open set $V$, and the restriction maps are algebra homomorphisms.
:::

As explained above, every affine morphism defines a quasi-coherent $\mathcal{O}_S$-algebra in this way. Our claim is stronger: every quasi-coherent $\mathcal{O}_S$-algebra arises in this way.

::: Theorem 20
The following hold.

1. For an affine morphism $\varphi: X \rightarrow S$, the sheaf $\varphi_\ast \mathcal{O}_X$ is a quasi-coherent $\mathcal{O}_S$-algebra, and $\varphi^{-1}(V)\cong \Spec (\varphi_\ast \mathcal{O}_X)(V)$ for any affine open subset $V$ of $S$.
2. For any quasi-coherent $\mathcal{O}_S$-algebra $\mathcal{A}$, there exist an affine morphism $\varphi: X \rightarrow S$ and an isomorphism $\alpha:\mathcal{A}\xrightarrow{\sim} \varphi_\ast \mathcal{O}_X$ of $\mathcal{O}_S$-algebras. Such a triple $(X, \varphi, \alpha)$ is unique up to unique isomorphism compatible with $\alpha$.
3. For two affine morphisms $\varphi: X \rightarrow S$ and $\varphi': Z \rightarrow S$, giving a morphism $X \rightarrow Z$ over $S$ is equivalent to giving a morphism $(\varphi')_\ast \mathcal{O}_Z \rightarrow \varphi_\ast \mathcal{O}_X$ of $\mathcal{O}_S$-algebras.
:::
::: Proof
We begin with the first claim. For quasi-coherence, we again use [Theorem 16](#thm16){: data-lid="givcw" }. For an affine open subset $V$ of $S$, the preimage $\varphi^{-1}(V)\cong \Spec A$ is an affine scheme and hence quasi-compact ([§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="xg31e" }). It is also quasi-separated: since $\{D(f)\}$ is a base for $\Spec A$, every quasi-compact open set is a union of finitely many $D(f)$, and since $D(f)\cap D(g)=D(fg)$, the intersection of two such open sets is again a union of finitely many sets of the form $D(fg)$. Thus $\varphi$ is quasi-compact and quasi-separated, and [Theorem 16](#thm16){: data-lid="0rywz" } shows that $\varphi_\ast \mathcal{O}_X$ is a quasi-coherent sheaf on $S$. Its algebra structure is given by the morphism $\varphi^\sharp:\mathcal{O}_S \rightarrow \varphi_\ast\mathcal{O}_X$ of structure sheaves. Finally, if $V$ is an affine open subset, then $\varphi^{-1}(V)$ is itself an affine scheme, so [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="rac4q" } gives $\varphi^{-1}(V)\cong \Spec \mathcal{O}_X(\varphi^{-1}(V))=\Spec (\varphi_\ast \mathcal{O}_X)(V)$.

The heart of the theorem is the second claim. For existence, choose an affine open covering $\{V_i=\Spec B_i\}$ of $S$ and set $A_i=\mathcal{A}(V_i)$. Since $\mathcal{A}$ is quasi-coherent, we have $\mathcal{A}\vert_{V_i}\cong \widetilde{A_i}$ by [Theorem 10](#thm10){: data-lid="xz9ev" }. The $\mathcal{O}_S$-algebra structure of $\mathcal{A}$ gives a ring homomorphism $\phi_i:B_i \rightarrow A_i$, and setting $X_i=\Spec A_i$, we let $\varphi_i:X_i \rightarrow V_i$ be the morphism of schemes defined by $\phi_i$. We claim that the $X_{ij}=\varphi_i^{-1}(V_i\cap V_j)$ can be glued. To verify this, for any $x\in V_i\cap V_j$, choose an open subset $x\in W\subseteq V_i\cap V_j$ that is principal in both $V_i$ and $V_j$ ([§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="8cmq6" }). If $W$ is of the form $D(f)$ in $V_i$, then $\mathcal{A}\vert_{V_i}\cong \widetilde{A_i}$ gives $\mathcal{A}(W)\cong (A_i)_{\phi_i(f)}$, and $\varphi_i^{-1}(W)=D(\phi_i(f))$ by the definition of $W$, so we have

$$\varphi_i^{-1}(W)\cong \Spec (A_i)_{\phi_i(f)}\cong \Spec \mathcal{A}(W)\tag{$\ast$}$$

The same computation applies on the $V_j$ side, so we obtain a canonical isomorphism $\varphi_i^{-1}(W)\cong \varphi_j^{-1}(W)$. Since this isomorphism is determined by $\mathcal{A}(W)$ alone, these isomorphisms glue naturally over overlaps and satisfy the cocycle condition. The pieces therefore glue to a single scheme $X$ with a morphism $\varphi: X\rightarrow S$. Since each $\varphi^{-1}(V_i)=X_i$ is affine, $\varphi$ is an affine morphism by [§Properties of Scheme Morphisms, ⁋Proposition 9](/en/math/scheme_theory/properties_of_scheme_morphisms#prop9){: data-lid="d0dl1" }, and since the identifications $(\varphi_\ast\mathcal{O}_X)(V_i)=\Gamma(X_i,\mathcal{O}_{X_i})=A_i=\mathcal{A}(V_i)$ are compatible with the restriction maps, they yield an isomorphism $\alpha:\mathcal{A}\xrightarrow{\sim}\varphi_\ast\mathcal{O}_X$ of $\mathcal{O}_S$-algebras. Uniqueness also essentially follows from $(\ast)$: if two triples $(X,\varphi,\alpha)$ and $(X',\varphi',\alpha')$ satisfy the conditions, then for any affine open subset $V$ of $S$, this computation shows that we must have

$$\varphi^{-1}(V)\cong \Spec \mathcal{A}(V)\cong (\varphi')^{-1}(V)$$

For the last claim, let $\vartheta:X\rightarrow Z$ be a morphism over $S$. For each affine open subset $V$ of $S$, $\vartheta$ induces a morphism $\varphi^{-1}(V)\rightarrow (\varphi')^{-1}(V)$. Both are affine schemes by the first claim, so this corresponds to an $\mathcal{O}_S(V)$-algebra homomorphism $((\varphi')_\ast\mathcal{O}_Z)(V)\rightarrow (\varphi_\ast\mathcal{O}_X)(V)$. These are compatible with the restriction maps, so we obtain a morphism $(\varphi')_\ast\mathcal{O}_Z\rightarrow \varphi_\ast\mathcal{O}_X$ of $\mathcal{O}_S$-algebras. Conversely, given such a morphism, the same correspondence gives $\varphi^{-1}(V)\rightarrow (\varphi')^{-1}(V)$ on each affine open subset. Since these agree on overlaps, they glue to a morphism $X\rightarrow Z$ over $S$ by [§Morphisms of Schemes, ⁋Proposition 1](/en/math/scheme_theory/morphism_of_schemes#prop1){: data-lid="2niwd" }, and one checks on affines that these two constructions are inverse to each other.
:::

An affine morphism is thus precisely the same data as a quasi-coherent algebra on $S$, and the third claim of [Theorem 20](#thm20){: data-lid="mcnlf" } shows that this correspondence extends to morphisms. In other words, there is a contravariant equivalence between the category $\AffSch_{/S}$ of schemes affine over $S$ and the category of quasi-coherent $\mathcal{O}_S$-algebras. We now give a name to one direction of this correspondence.

::: Definition 21
For a quasi-coherent $\mathcal{O}_S$-algebra $\mathcal{A}$, the domain $X$ of the affine morphism $\varphi:X\rightarrow S$ given by the second claim of [Theorem 20](#thm20){: data-lid="hju6k" } is called the *relative spectrum* of $\mathcal{A}$ and denoted by $\rSpec_S(\mathcal{A})$.
:::

Intuitively, this is a relative version of $\Spec$ over a base. In particular, a closed embedding $\iota:Z\rightarrow S$ is an affine morphism ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="1k0t1" }), so the same construction applies to it. The resulting algebra is of course $\mathcal{O}_S/\mathcal{I}_{Z/S}$, so the correspondence with ideal sheaves discussed above is this special case of the relative spectrum.

The relative spectrum also behaves well under base change.

::: Proposition 22
For a morphism of schemes $\varphi:S'\rightarrow S$ and a quasi-coherent $\mathcal{O}_S$-algebra $\mathcal{A}$, the pullback $\varphi^\ast\mathcal{A}$ is a quasi-coherent $\mathcal{O}_{S'}$-algebra, and we have

$$\rSpec_{S'}(\varphi^\ast\mathcal{A})\cong \rSpec_S(\mathcal{A})\times_SS'$$
:::
::: Proof
The sheaf $\varphi^\ast\mathcal{A}$ is quasi-coherent by [Proposition 15](#prop15){: data-lid="gd9si" }, and since the pullback is compatible with tensor products, we can pull back the multiplication and identity of $\mathcal{A}$ to give it an $\mathcal{O}_{S'}$-algebra structure.

Now let $X=\rSpec_S(\mathcal{A})$ and consider the projection $p:X\times_SS'\rightarrow S'$. The pairs of affine open subsets $V'=\Spec B'\subseteq S'$ and $V=\Spec B\subseteq S$ with $\varphi(V')\subseteq V$ cover $S'$. For such a pair, let $\phi:B\rightarrow B'$ be the ring homomorphism corresponding to $\varphi\vert_{V'}:V'\rightarrow V$. By [§Fiber Products, ⁋Lemma 3](/en/math/scheme_theory/fiber_products#lem3){: data-lid="sqqze" } and the associativity of fiber products, for such $V'$ we have

$$p^{-1}(V')\cong X\times_SV'\cong (X\times_SV)\times_VV'$$

Again by [§Fiber Products, ⁋Lemma 3](/en/math/scheme_theory/fiber_products#lem3){: data-lid="ji6wl" }, $X\times_SV$ is the preimage of $V$, which is $\Spec \mathcal{A}(V)$ by the first claim of [Theorem 20](#thm20){: data-lid="miot9" }. Therefore [§Fiber Products, ⁋Lemma 2](/en/math/scheme_theory/fiber_products#lem2){: data-lid="71ucy" } gives

$$p^{-1}(V')\cong \Spec \mathcal{A}(V)\times_{\Spec B}\Spec B'\cong \Spec (\mathcal{A}(V)\otimes_BB')$$

On the other hand, we have $(\varphi^\ast\mathcal{A})\vert_{V'}\cong \widetilde{\mathcal{A}(V)\otimes_BB'}$ by the proof of [Proposition 15](#prop15){: data-lid="ubu4y" }, so by the first claim of [Theorem 20](#thm20){: data-lid="r284j" }, $\rSpec_{S'}(\varphi^\ast\mathcal{A})$ is also $\Spec (\mathcal{A}(V)\otimes_BB')$ over $V'$. Since all these isomorphisms are canonically determined by $\phi:B\rightarrow B'$ and the $B$-algebra structure of $\mathcal{A}(V)$, they agree on overlaps and glue to an isomorphism over $S'$.
:::

The $\Proj$ construction can be carried out over a base in the same way. When a direct sum $\mathcal{A}=\bigoplus_{n\geq0}\mathcal{A}_n$ of quasi-coherent $\mathcal{O}_S$-modules is an $\mathcal{O}_S$-algebra whose multiplication is compatible with the grading, we call it a quasi-coherent graded $\mathcal{O}_S$-algebra. For each affine open subset $V=\Spec B$ of $S$ we can then take the $\Proj$ of the graded ring $\mathcal{A}(V)$, and since $B$ maps into each degree $0$ localization of $\mathcal{A}(V)$, we obtain a morphism $\Proj\mathcal{A}(V)\rightarrow V$. Moreover, for $f\in B$ we have $\mathcal{A}(D(f))=\mathcal{A}(V)_f$, and on each piece $D_+(g)$ of [§Projective Space and the Proj Construction, ⁋Theorem 10](/en/math/scheme_theory/projective_schemes#thm10){: data-lid="nyeul" }, the degree $0$ localization of $\mathcal{A}(V)_f$ is that of $\mathcal{A}(V)$ further localized at $f$. Hence $\Proj\mathcal{A}(D(f))$ is the open subscheme of $\Proj\mathcal{A}(V)$ lying over $D(f)$, and these schemes glue in exactly the same way as the affine open subsets of $S$ do.

::: Definition 23
For a quasi-coherent graded $\mathcal{O}_S$-algebra $\mathcal{A}$, the scheme over $S$ obtained by gluing the $\Proj\mathcal{A}(V)$ over the affine open subsets $V$ of $S$ as above is called the *relative Proj* of $\mathcal{A}$ and denoted by $\rProj_S(\mathcal{A})$.
:::

Unlike the relative spectrum, $\rProj_S(\mathcal{A})\rightarrow S$ is in general not an affine morphism. Moreover, $\Proj$ is not functorial with respect to graded ring homomorphisms, and different graded algebras can give the same $\Proj$ (for instance, $\mathcal{A}$ and its Veronese subalgebra $\bigoplus_n\mathcal{A}_{dn}$), so there is no correspondence like the third claim of [Theorem 20](#thm20){: data-lid="5q7la" }. For base change, however, we have a property of the same form as [Proposition 22](#prop22){: data-lid="2q1bt" }.

::: Proposition 24
For a morphism of schemes $\varphi:S'\rightarrow S$ and a quasi-coherent graded $\mathcal{O}_S$-algebra $\mathcal{A}$, we have

$$\rProj_{S'}(\varphi^\ast\mathcal{A})\cong \rProj_S(\mathcal{A})\times_SS'$$
:::

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate Texts in Mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
