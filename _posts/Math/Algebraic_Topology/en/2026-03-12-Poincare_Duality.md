---
title: "Poincaré Duality"
description: "We treat the Poincaré duality theorem, a geometric duality between the homology and cohomology of a connected topological manifold, and we define the orientation sheaf and examine its structure."
excerpt: "Duality between homology and cohomology via the orientation sheaf and fundamental class"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/Poincare_duality
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-09-23
weight: 12
translated_at: 2026-08-18T16:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-21T23:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we discuss Poincaré duality, a beautiful theorem of algebraic topology. As mentioned in the previous post, it is a duality between homology and cohomology. We have already seen one such result in [§Cohomology, ⁋Theorem 5](/en/math/algebraic_topology/cohomology#thm5){: data-lid="vfmu8" }, but that one was more or less to be expected once $C^\bullet(X;A)$ had been defined as the dual of $C_\bullet(X;A)$. Poincaré duality has a more geometric meaning.

## Orientation Sheaf

To define Poincaré duality, we must first define the notion of orientation. Orientation makes sense on a topological manifold ([§Topological Manifolds, ⁋Definition 2](/en/math/algebraic_topology/topological_manifolds#def2){: data-lid="p5dud" }). Throughout this post, every manifold is assumed to be *connected* unless stated otherwise.

Let $M$ be a topological manifold of dimension $m$. For open sets $U$ of $M$, the assignment

$$U\mapsto H_m(M, M\setminus U;\mathbb{Z})\tag{1}$$

comes with a natural restriction map

$$H_m(M, M\setminus V;\mathbb{Z})\rightarrow H_m(M,M\setminus U;\mathbb{Z})$$

for any $U\subseteq V$, and is therefore a presheaf.

::: Definition 1
The sheafification of the assignment (1) is called the *orientation sheaf* and is denoted by $\or_M$. ([\[Topology\] §Sheaves, ⁋Definition 5](/en/math/topology/sheaves#def5){: data-lid="45wns" })
:::

For any $x\in M$ and any open neighborhood $U$ of $x$, there is a canonical map

$$H_m(M,M\setminus U;\mathbb{Z})\rightarrow H_m(M,M\setminus\{x\};\mathbb{Z})$$

These maps are compatible with the restriction maps above, so the induced map from the direct limit

$$\or_{M,x}=\varinjlim_{x\in U} H_m(M,M\setminus U;\mathbb{Z})\rightarrow H_m(M,M\setminus \{x\};\mathbb{Z})$$

is well defined.

By definition, the elements of $H_m(M,M\setminus\{x\};\mathbb{Z})$ are those $m$-simplices $\sigma:\Delta^m \rightarrow M$ whose boundary does not meet $x$, so we can choose a neighborhood $U$ of $x$ small enough that this boundary does not meet $U$. Similarly, if two homology classes $\alpha_U\in H_m(M,M\setminus U;\mathbb{Z})$ and $\alpha_V\in H_m(M,M\setminus V;\mathbb{Z})$ become equal in $H_m(M,M\setminus \{x\};\mathbb{Z})$, we can find a sufficiently small open neighborhood $W$ of $x$ that meets neither of their boundaries, and then $\alpha_U$ and $\alpha_V$ must already be equal in $H_m(M,M\setminus W;\mathbb{Z})$. Hence the map above

$$\varinjlim_{x\in U}H_m(M,M\setminus U;\mathbb{Z})\rightarrow H_m(M,M\setminus \{x\};\mathbb{Z})$$

is an isomorphism. Moreover, by [§Computing Homology, ⁋Theorem 2](/en/math/algebraic_topology/computation_of_homology#thm2){: data-lid="zbzhj" }, we have

$$H_m(M,M\setminus\{x\};\mathbb{Z})\cong H_m(U,U\setminus\{x\};\mathbb{Z})\cong H_m(\mathbb{R}^m, \mathbb{R}^m\setminus\{0\};\mathbb{Z})$$

Since $\mathbb{R}^m\setminus\{0\}$ deformation retracts onto $S^{m-1}$, the long exact sequence of relative homology shows that the right-hand side is isomorphic to $\mathbb{Z}$. One can also verify that $\or_M$ is locally constant, that is, every $x\in M$ has an open neighborhood $U$ such that $\or_M\vert_U$ is a constant sheaf. ([\[Topology\] §Sheaves, ⁋Example 9](/en/math/topology/sheaves#ex9){: data-lid="k8z6a" })

::: Definition 2
The relative homology group $H_m(M, M\setminus \{x\};\mathbb{Z})$ is called the *local homology group* of $M$ at $x$. 
:::

## Constant Sheaves, Covering Spaces, and Orientation-Generator Sheaves

To study the orientation sheaf $\or_M$ in more detail, we need to look more closely at constant and locally constant sheaves. Let $A$ be an arbitrary abelian group, regarded as a topological space with the discrete topology. Then the projection $X\times A \rightarrow X$ is a trivial covering space, and the sheaf of sections of this covering map is precisely the constant sheaf $\underline{A}$. Conversely, given a constant sheaf $\underline{A}$, one can verify that its étalé space $\Spe(\underline{A})$ is the covering space $X\times A \rightarrow X$. ([\[Topology\] §Presheaves](/en/math/topology/presheaves){: data-lid="oiwxg" }) Thus a locally constant sheaf is nothing other than a sheaf whose étalé space is a covering space.

Intuitively, the isomorphism $H_m(M,M\setminus\{x\};\mathbb{Z})\cong \mathbb{Z}$ records how many times an $m$-simplex $\sigma:\Delta^m\rightarrow M$ containing $x$ in its interior covers $x$. The simplex $\Delta^m$ can be given a sign according to the ordering of its vertices. So when this isomorphism assigns integers of opposite sign to two such $m$-simplices, we can interpret the difference in either of two ways: their sources $\Delta^m$ carry opposite signs, or, once the sign of $\Delta^m$ is fixed, the two maps specify different directions. In other words, $H_m(M,M\setminus\{x\};\mathbb{Z})$ encodes information about the orientation at the point $x$. 

A natural question is then whether we can choose an orientation at every point $x\in M$ in such a way that these orientations patch together into a global orientation on $M$. For this, we first need a copy of $\mathbb{Z}$ to serve as a reference, so let us fix a constant sheaf $\underline{\mathbb{Z}}$ on $M$. ([\[Topology\] §Sheaves, ⁋Example 9](/en/math/topology/sheaves#ex9){: data-lid="f8yf7" }) We can think of the generator $1$ of the stalk $\underline{\mathbb{Z}}_x$ as having been chosen consistently for all $x\in M$, and thus choosing for each $x$ an isomorphism in

$$\Iso_\mathbb{Z}(H_m(M, M\setminus\{x\}), \underline{\mathbb{Z}}_x)$$

amounts to choosing, at each $x$, whether $M$ is positively or negatively oriented.

::: Definition 3
For a topological manifold $M$ of dimension $m$, a *local orientation* at a point $x$ is a choice of an element of $\Iso_\mathbb{Z}(H_m(M,M\setminus\{x\}), \underline{\mathbb{Z}}_x)$.
:::

What matters here is not to choose the local orientations arbitrarily at each point, but to choose them so that they fit together locally. To this end, for each open set $U$, define

$$\omega_M(U)=\{s\in \or_M(U)\mid s_x \text{ generates } \or_{M,x} \text{ for all } x\in U\}$$

with the restriction maps inherited from $\or_M$. At each $x\in M$, the stalk $\or_{M,x}$ is $H_m(M,M\setminus\{x\};\mathbb{Z})\cong\mathbb{Z}$, so choosing a generator of it is the same as choosing a local orientation in the sense of [Definition 3](#def3){: data-lid="a4om8" }, that is, an isomorphism $H_m(M,M\setminus\{x\};\mathbb{Z})\rightarrow \underline{\mathbb{Z}}_x$. Since being a generator is a condition on germs that is checked pointwise, sections of $\omega_M$ glue just as sections of $\or_M$ do, and therefore $\omega_M$ is a subsheaf of $\or_M$. Moreover, on an open neighborhood $U$ where $\or_M\vert_U$ is constant, sections of $\or_M$ are locally constant functions, so a germ that is a generator at $x$ remains a generator on a sufficiently small neighborhood of $x$. It follows that the stalk $\omega_{M,x}$ of $\omega_M$ at $x$ is the set of generators of $\or_{M,x}$, namely $\{\pm 1\}$. ([\[Topology\] §Presheaves, ⁋Definition 9](/en/math/topology/presheaves#def9){: data-lid="gvju9" })

The sheaf $\omega_M$ defined in this way is called the *orientation-generator sheaf* of $M$. Once we fix the generator $1$ of the constant sheaf $\underline{\mathbb{Z}}$, whose orientation is fixed, $\omega_M$ records whether the isomorphism $H_m(M,M\setminus\{x\};\mathbb{Z})\rightarrow\underline{\mathbb{Z}}_x$ at each $x$ sends $1$ to $1$ or to $-1$, with the requirement that this choice come from a local section of $\or_M$. On a neighborhood $U$ as above, $\omega_M\vert_U$ is the constant sheaf with value $\{\pm 1\}$, so $\omega_M$ is also locally constant. Therefore its étalé space $\Spe(\omega_M)$ is a covering space of $M$, each of whose fibers consists of two elements.

::: Definition 4
The étalé space $\Spe(\omega_M)$ defined above is called the *orientation double cover* of $M$, and a global section $M \rightarrow \Spe(\omega_M)$ is called a *global orientation*. We say that $M$ is *orientable* if a global orientation exists.
:::

As its name suggests, $\Spe(\omega_M)$ is a covering space of $M$. Moreover, if $U$ is a chart around a point $x\in M$, then the preimage $p^{-1}(U)$ of $U$ under the canonical projection $p:\Spe(\omega_M)\rightarrow M$ is a union of two disjoint open subsets, each homeomorphic to $U$.

::: Example 5
Consider the orientation double cover $p:\Spe(\omega_{S^1})\rightarrow S^1$ of $S^1$. For any point $x\in S^1$, the preimage $p^{-1}(x)$ consists of two points $(x,+)$ and $(x,-)$. The same holds over a chart $U$ containing $x$, so that $p^{-1}(U)$ splits into two open subsets $U^+,U^-$.

{% diagram Math/Algebraic_Topology/Poincare_Duality-1.svg width="45%" alt="Orientation_cover_of_S1" %}

If we cover $S^1$ with such charts and glue the pieces above them so that orientations match wherever the charts overlap, we obtain the following double cover with two components.

{% diagram Math/Algebraic_Topology/Poincare_Duality-2.svg width="45%" alt="Orientation_cover_of_S1_glued" %}

However, a double cover need not be trivial. For example, if we glue the upper and lower components of the above cover of $S^1$ crosswise, we obtain a double cover with a single component. A similar phenomenon occurs for the orientation double cover of a non-orientable manifold.

To see this, consider the orientation cover of the Möbius strip $M$. Just as for $S^1$, the preimage $p^{-1}(x)$ of any point $x\in M$ consists of two points $(x,+)$ and $(x,-)$, and this is true at every point of $M$.

{% interactive Math/Algebraic_Topology/Poincare_Duality-3 width="24em" alt="orientation_cover_of_M" %}

A problem arises, however, when we try to glue these together over all of $M$. If we glue the two sheets shown in this figure counterclockwise while respecting orientation, then $(x,+)$ and $(x,-)$ have been interchanged by the time we return to $x$, so the upper and lower components must be glued crosswise. The resulting double cover of $M$ is homeomorphic to a cylinder.
:::

By definition, $M$ is orientable if $\omega_M$ has a global section. This is equivalent to $\Spe(\omega_M)$ being a trivial covering space, which in turn is equivalent to $\omega_M$ being a constant sheaf. Applying [§Covering Spaces, ⁋Corollary 12 (Fundamental theorem of covering spaces, classical version)](/en/math/algebraic_topology/covering_spaces#cor12){: data-lid="8arzy" }, we obtain the following proposition.

::: Proposition 6
For a (connected) topological manifold $M$, the following are equivalent. 

1. $M$ is orientable.
2. $\Spe(\omega_M)$ has two components. 
3. The monodromy action of $\pi_1(M)$ on $\Spe(\omega_M)$ is trivial.
:::

In our treatment of homology and cohomology we have already passed from $\mathbb{Z}$-modules to general $A$-modules, and the above argument extends to general $A$-modules as well. To see this, first consider the relative homology version of [§Cohomology, ⁋Proposition 1](/en/math/algebraic_topology/cohomology#prop1){: data-lid="owsnq" }, which gives the following (non-canonical) isomorphism

$$H_k(M, M\setminus\{x\};A)\cong H_k(M,M\setminus\{x\})\otimes_\mathbb{Z}A\oplus\Tor_1^\mathbb{Z}(H_{k-1}(M, M\setminus\{x\}), A)$$

Since $H_k(M,M\setminus \{x\})$ is trivial whenever $k\neq m$, this isomorphism yields

$$H_m(M,M\setminus \{x\};A)\cong H_m(M,M\setminus\{x\})\otimes_\mathbb{Z}A\cong A$$

The above argument should therefore still make sense when every occurrence of $\mathbb{Z}$ is replaced by $A$. In particular, we obtain the presheaf of $A$-orientations

$$\omega_M^A(U)=\prod_{x\in U}\Iso_A(H_m(M,M\setminus\{x\};A), \underline{A}_x)$$

and the notion of a global $A$-orientation defined from it. The resulting $A$-orientation sheaf $\omega_M^A$ is nothing other than the subsheaf of $\or_M\otimes A$ consisting of $A^\times$ in each stalk.

To derive a result like [Proposition 6](#prop6){: data-lid="wv3lo" } from this definition, let us revisit [§Covering Spaces, ⁋Theorem 11](/en/math/algebraic_topology/covering_spaces#thm11){: data-lid="v37uy" }. For each covering space $p:E \rightarrow M$, we considered the $\pi_1(M,x)$-action on the fiber $p^{-1}(x)$ defined by the monodromy functor, or equivalently a group homomorphism $\pi_1(M,x)\rightarrow \Aut(p^{-1}(x))$. We must now see what the $\pi_1(M,x)$-action is for the covering space $p:\Spe(\omega_M)\rightarrow M$. Here the fiber $p^{-1}(x)$ is defined from the automorphisms of the stalk $\mathbb{Z}$,

$$\Iso_\mathbb{Z}(\mathbb{Z},\mathbb{Z})\cong \mathbb{Z}^\times\cong \{\pm 1\}$$

so the $\pi_1(M,x)$-action is precisely a group homomorphism $\pi_1(M,x)\rightarrow \mathbb{Z}^\times$. Over $A$, the $A$-module isomorphisms from $A$ to $A$ correspond exactly to the elements of the unit group $A^\times$ of $A$, so we end up with a group homomorphism $\pi_1(M,x)\rightarrow A^\times$. Thus [Proposition 6](#prop6){: data-lid="9zld7" } generalizes as follows.

::: Proposition 7
For a (connected) topological manifold $M$, the following are equivalent. 

1. $M$ is $A$-orientable.
2. $\Spe(\omega_M^A)$ is the trivial covering $M\times \lvert A^\times\rvert$. 
3. The monodromy representation $\pi_1(M)\rightarrow A^\times$ is trivial. 
:::

The most notable case of this generalization is $A=\mathbb{Z}/2$. The only unit of $A$ is then $-1=1$, so there is only one way to specify an orientation, and hence every manifold is $\mathbb{Z}/2$-orientable.

## Fundamental Class

We now turn to the existence of a global ($A$-)orientation. That is, given local orientations $s_x$ for all $x\in M$, we ask whether there exists a global section $s:M\rightarrow \Spe(\omega_M^A)$ such that $s(x)=(x,s_x)$. 

Through the canonical homomorphism

$$H_m(M; A)\rightarrow H_m(M,M\setminus\{x\};A)\tag{2}$$

any top homology class $\alpha\in H_m(M;A)$ defines an element $\alpha_x\in H_m(M,M\setminus\{x\};A)$ of the local homology group. Now suppose that we are given a local orientation $s_x$ for each $x\in M$, and that we view it as an element of $A^\times$ and hence of $H_m(M,M\setminus\{x\};A)$. A natural question is whether there exists a class $\alpha\in H_m(M;A)$ whose image in $H_m(M,M\setminus\{x\};A)$ is $s_x$ for all $x\in M$. 

The two paragraphs above illustrate what form Poincaré duality takes. A global section $s:M \rightarrow \Spe(\omega_M^A)$ is essentially a function defined on all of $M$, and thus corresponds to $0$th cohomology. On the other hand, $\alpha\in H_m(M;A)$ is an element of the $m$th homology. Poincaré duality shows that these two notions are equivalent and, more generally, gives a duality between the $k$th cohomology and the $m-k$th homology.

In the remainder of this post, we have two main tasks. 

1. Show that a lifting of the canonical homomorphism (2) defines a global orientation, and that the converse also holds.
2. Define the language of *sheaf cohomology*, which can express the existence of a global orientation $M \rightarrow \Spe(\omega_M^A)$.

The essential content of Poincaré duality is all contained in the first step, while the second is closer to learning a language in which to express it well. We therefore begin with the first step, which follows from the lemma below.

::: Lemma 8
Fix a topological manifold $M$ of dimension $m$. For any compact subset $C$ of $M$, the following hold.

1. Given any section $s:M \rightarrow \Spe(\omega_M^A)$, there exists a unique homology class
    
    $$\alpha_C\in H_m(M,M\setminus C;A)$$

    such that for every $x\in C$, the canonical homomorphism

    $$H_m(M,M\setminus C;A)\rightarrow H_m(M,M\setminus\{x\};A)$$

    sends $\alpha_C$ to $s_x$.
2. For all $i>m$, we have $H_i(M, M\setminus C;A)=0$.
:::
::: Proof
First, we show that if the statement holds for compact sets $C_1,C_2$ and their intersection $C_1\cap C_2$, then it also holds for $C_1\cup C_2$. Consider the Mayer–Vietoris sequence

$$\cdots \rightarrow H_k(M,M\setminus (C_1\cup C_2); A)\rightarrow H_k(M,M\setminus C_1;A)\oplus H_k(M,M\setminus C_2;A)\rightarrow H_k(M, M\setminus (C_1\cap C_2);A)\rightarrow\cdots\tag{3}$$

For $k>m$, the inductive hypothesis gives

$$H_k(M,M\setminus C_1;A)=H_k(M,M\setminus C_2;A)=H_k(M,M\setminus(C_1\cap C_2);A)=0$$

so $H_k(M,M\setminus (C_1\cup C_2);A)$ must also be $0$, which proves the second claim.

To prove the first claim, suppose a section $s:M \rightarrow \Spe(\omega_M^A)$ is given. By the inductive hypothesis, it can be lifted over $C_1,C_2,C_1\cap C_2$, and we must glue these liftings to produce a class $\alpha_{C_1\cup C_2}$ for $C_1\cup C_2$. By the uniqueness of $\alpha_{C_1},\alpha_{C_2},\alpha_{C_1\cap C_2}$, the classes $\alpha_{C_1}$ and $\alpha_{C_2}$ must both restrict to $\alpha_{C_1\cap C_2}$. Hence the element

$$(\alpha_{C_1},-\alpha_{C_2})\in H_m(M,M\setminus C_1;A)\oplus H_m(M,M\setminus C_2;A)$$

in (3) belongs to the kernel of $H_m(M,M\setminus C_1;A)\oplus H_m(M,M\setminus C_2;A)\rightarrow H_m(M, M\setminus (C_1\cap C_2);A)$, and therefore comes from an element of $H_m(M,M\setminus (C_1\cup C_2);A)$. Uniqueness follows from the injectivity in

$$0=H_{m+1}(M,M\setminus (C_1\cap C_2);A)\rightarrow H_m(M,M\setminus (C_1\cup C_2);A)\rightarrow H_m(M,M\setminus C_1;A)\oplus H_m(M,M\setminus C_2;A)$$

For the base case of the induction, it suffices to consider the case where $M=\mathbb{R}^m$ and $C$ is a convex compact subset. Indeed, by covering a compact subset of an arbitrary manifold $M$ with Euclidean charts and using compactness, we may assume $M=\mathbb{R}^m$, and inside $\mathbb{R}^m$ it is enough to look at the finite unions $K$ of closed balls that contain $C$. For the maps given by the inclusions $\mathbb{R}^m\setminus K\subseteq\mathbb{R}^m\setminus C$, we have

$$\varinjlim_{K\supseteq C}H_i(\mathbb{R}^m,\mathbb{R}^m\setminus K;A)\cong H_i(\mathbb{R}^m,\mathbb{R}^m\setminus C;A)$$

This map is assembled from the maps induced by the inclusions $\mathbb{R}^m\setminus K\hookrightarrow \mathbb{R}^m\setminus C$, that is, $C\hookrightarrow K$, so for it to be an isomorphism, the map induced by each $C\hookrightarrow K$ must be an isomorphism. This always holds, since singular chains are compact by definition. In this base case, both $\mathbb{R}^m\setminus C$ and $\mathbb{R}^m\setminus \{x\}$ deformation retract onto the same space $S^{m-1}$, so we obtain an isomorphism, and the proof is complete.
:::

In this proof, compactness is essential: it guarantees that the inductive construction of $\alpha$ by the Mayer–Vietoris sequence terminates in finitely many steps. In fact, without compactness Poincaré duality takes a somewhat different form, and the language of sheaf cohomology is what we need in order to express both forms in a single formula.

In any case, if $M$ is a compact topological manifold of dimension $m$, then setting $C=M$ in [Lemma 8](#lem8){: data-lid="2xq8l" } yields the following theorem.

::: Theorem 9
Let $M$ be a compact connected topological manifold of dimension $m$. Then for every global orientation $s:M \rightarrow \Spe(\omega_M^A)$, there exists a unique class $[M]\in H_m(M;A)$ whose image under the canonical homomorphism (2) is $s_x$.
:::

By [Lemma 8](#lem8){: data-lid="l3502" }, $H_m(M;A)$ is then a free $A$-module of rank 1 generated by $[M]$, and different choices of global orientation correspond to different choices of generator of $H_m(M;A)$.

::: Definition 10
The class $[M]$ of [Theorem 9](#thm9){: data-lid="uhv6t" } is called the *fundamental class* of $M$ defined by the global orientation $s$.
:::

Moreover, if there exists a homology class $[M]$ satisfying the condition of [Theorem 9](#thm9){: data-lid="z0i6n" }, then it determines a global section $s:M \rightarrow \Spe(\omega_M^A)$.

## Poincaré Duality

We can now prove Poincaré's theorem when the given manifold is $A$-orientable. To this end, consider the following cap product homomorphism:

$$-\frown -: H^p(M;A)\otimes_A H_m(M;A) \rightarrow H_{m-p}(M;A)$$

Since $H_m(M;A)\cong A$, we may regard this as an $A$-module homomorphism from $H^p(M;A)$ to $H_{m-p}(M;A)$. In particular, choosing a generator $[M]$ of $H_m(M;A)$, we obtain the following homomorphism:

$$-\frown [M]: H^p(M;A)\rightarrow H_{m-p}(M;A)$$

::: Theorem 11
Let $M$ be an $A$-orientable compact manifold of dimension $m$ with fundamental class $[M]$. Then the above homomorphism

$$-\frown [M]: H^p(M;A)\rightarrow H_{m-p}(M;A)$$

is an isomorphism.
:::

The proof again proceeds by induction using the Mayer–Vietoris sequence, as in the proof of [Lemma 8](#lem8){: data-lid="otst5" }. There is one difference, however. The assertion of [Lemma 8](#lem8){: data-lid="5n92y" } concerned a compact subset $C$, so we could make active use of compactness, whereas this time the assertion concerns $M$ itself. A chart $U$ of $M$, for instance, is not compact, so a simple induction does not work. We therefore make the following definition.

::: Definition 12
A cochain $\varphi\in C^p(M;A)$ is said to be *compactly supported* if there exists a compact set $K\subseteq M$ such that $\varphi(\sigma)=0$ for every simplex lying in $M\setminus K$. The $p$-th cohomology of the cochain complex of compactly supported cochains is called the $p$-th *compactly supported cohomology*, and is denoted by $H_c^p(M;A)$.
:::

We then have

$$H_c^p(M;A)\cong \varinjlim_{\text{\scriptsize$K$ compact}}H^p(M,M\setminus K;A)$$

Indeed, for each compact set $K$, there is a canonical map

$$H^p(M,M\setminus K;A)\rightarrow H_c^p(M;A)$$

compatible with the directed system on the right-hand side, so the homomorphism

$$\varinjlim_{\text{\scriptsize$K$ compact}}H^p(M,M\setminus K;A)\rightarrow H_c^p(M;A)$$

is well defined. That this is actually an isomorphism can be checked at the cochain level. Intuitively, the $K$'s are the supports of the cochains, and they form a directed system because a finite union of compact sets is again compact. Taking the direct limit over this system, that is, taking the union, is an exact functor, and so it commutes with taking cohomology. In particular, $H_c^p(M;A)\cong H^p(M;A)$ for any compact manifold $M$, and therefore the desired result follows from the next lemma.

::: Lemma 13
For any $A$-orientable $m$-manifold $M$, there is an isomorphism

$$H_c^p(M;A)\cong H_{m-p}(M;A)$$

for all $p$.
:::
::: Proof
We must first define the isomorphism. For any compact subset $K$, consider the cap product

$$H^p(M,M\setminus K;A)\times H_m(M,M\setminus K;A)\rightarrow H_{m-p}(M;A)$$

By [Lemma 8](#lem8){: data-lid="vc7yn" }, there is a homology class

$$s_K\in H_m(M,M\setminus K;A)$$

whose restriction to each point $x$ agrees with the orientation $s_x$ of $M$. We claim that the cap product homomorphisms

$$-\frown s_K: H^p(M,M\setminus K;A) \rightarrow H_{m-p}(M;A)$$

constructed from these $s_K$ are compatible with the direct system, and therefore define a homomorphism $H_c^p(M;A)\rightarrow H_{m-p}(M;A)$. To verify this, let $K'$ be another compact subset containing $K$, with inclusion $i:K\rightarrow K'$. Then for any $\alpha\in H^p(M,M\setminus K;A)$, we have

$$i^\ast\alpha\frown s_{K'}=\alpha\frown i_\ast s_{K'}$$

by [§Cup Product, ⁋Proposition 6](/en/math/algebraic_topology/cup_products#prop6){: data-lid="isiu7" }. Since $i_\ast s_{K'}=s_K$ by the uniqueness in [Lemma 8](#lem8){: data-lid="2luny" }, the homomorphism $H_c^p(M;A)\rightarrow H_{m-p}(M;A)$ is well defined.

We claim that this homomorphism $D_M:H_c^p(M;A)\rightarrow H_{m-p}(M;A)$ is an isomorphism. As in the proof of [Lemma 8](#lem8){: data-lid="zccfr" }, we use induction via the Mayer–Vietoris sequence.

The base step of the induction is the case $M=\mathbb{R}^m$. For any ball $B\subseteq \mathbb{R}^m$, the orientation $s_B$ of $B$ gives

$$H_m(\mathbb{R}^m, \mathbb{R}^m\setminus B;A)\cong A$$

and $H^m(\mathbb{R}^m,\mathbb{R}^m\setminus B;A)\cong A$ by [§Cohomology, ⁋Proposition 3](/en/math/algebraic_topology/cohomology#prop3){: data-lid="wg89y" }. The element $\alpha_B$ corresponding to the dual basis of the orientation of $B$ satisfies

$$\langle 1\smile \alpha_B, s_B\rangle=\langle 1,\alpha_B\frown s_B\rangle$$

so $\alpha_B\frown s_B$ corresponds to a generator of $H_0(\mathbb{R}^m)\cong A$, and therefore

$$H^p(\mathbb{R}^m,\mathbb{R}^m\setminus B;A)\cong H_{m-p}(\mathbb{R}^m;A)$$

holds for all $p$. (For $p\neq m$, the map is the zero map between zero modules, and hence an isomorphism.) Letting the radius of $B$ grow, we obtain a directed system covering all of $\mathbb{R}^m$, and it follows that $H_c^p(M)\rightarrow H_{m-p}(M)$ is an isomorphism.

For the next step, suppose that $M=U\cup V$ for two open subsets $U,V$ of $M$, and that the statement holds for $U,V,U\cap V$. For compact subsets $K\subseteq U$, $L\subseteq V$, consider the relative Mayer–Vietoris sequence

$$\cdots\rightarrow H^k(M,M\setminus(K\cap L);A)\rightarrow H^k(M,M\setminus K;A)\oplus H^k(M,M\setminus L;A)\rightarrow H^k(M,M\setminus(K\cup L);A)\rightarrow \cdots$$

Applying excision and taking the limit, we obtain the following diagram

{% diagram Math/Algebraic_Topology/Poincare_Duality-4.svg width="39.13em" alt="MVseq_duality" %}

The square involving the connecting homomorphism may be off by a sign, so this diagram commutes only up to sign. This does not matter for applying [\[Homological Algebra\] §Diagram chasing, ⁋Corollary 2 (The five lemma)](/en/math/homological_algebra/diagram_chasing#cor2){: data-lid="s99sb" }, and the induction is therefore complete.

However, since we have not assumed that $M$ is compact, some further argument is needed. First, suppose $M$ is the union of a nested family of open subsets

$$U_1\subseteq U_2\subseteq\cdots$$

and that the statement holds for each of them. Then any compact subset of $M$ must be contained in some $U_i$, from which we obtain the following isomorphisms

$$H_c^p(M)=\varinjlim_i H^p_c(U_i),\qquad H_{m-p}(M)=\varinjlim_i H_{m-p}(U_i)$$

Since every $H^p_c(U_i)\rightarrow H_{m-p}(U_i)$ is an isomorphism by assumption, we obtain the desired result.

Now consider the case where $M$ is an open subset of $\mathbb{R}^m$. We can cover $M$ by countably many convex open subsets $U_1,U_2,\ldots$ (namely, open balls) homeomorphic to $\mathbb{R}^m$. Since any convex open subset is homeomorphic to $\mathbb{R}^m$, the base step above shows that the isomorphism of the theorem holds for each of them. Moreover, the intersection of two convex sets is again convex, so by the induction above the conclusion holds for $U_1\cup U_2$ as well. Next, to show that the conclusion holds for $U_1\cup U_2\cup U_3$, we must show that the intersection

$$(U_1\cup U_2)\cap U_3=(U_1\cap U_3)\cup (U_2\cap U_3)$$

satisfies the given condition. Here $U_1\cap U_3$, $U_2\cap U_3$, and $U_1\cap U_2\cap U_3$ all satisfy it, being convex open subsets of $\mathbb{R}^m$. In the same way, each of

$$U_1,\quad U_1\cup U_2, \quad U_1\cup U_2\cup U_3,\quad \cdots$$

satisfies the conclusion. Therefore, applying the preceding (infinite) induction to the sequence of nested open subsets

$$U_1\subseteq U_1\cup U_2\subseteq U_1\cup U_2\cup U_3\cdots$$

yields the desired result.

Finally, if $M$ is an arbitrary manifold, we use second countability to cover $M$ by countably many Euclidean charts and repeat the argument above.
:::

In particular, if $M$ itself is compact, the duality map $D_M$ in the proof is precisely the cap product with the fundamental class $[M]$.

## Twisted Poincaré Duality

When $M$ is not $A$-orientable, the main reason that [Theorem 11](#thm11){: data-lid="kxxf7" } fails is that $\omega_M^A$ is not a constant sheaf but only a locally constant one. In the language of covering spaces, the monodromy action on the stalk $A$ is nontrivial, so after going *once around* the stalk $A$ is glued back with a twist. This twist is an automorphism of $A$, which is why it was enough for us to consider elements of the unit group $A^\times$ of $A$.

To take this twist into account in the duality, we define *homology with local coefficients*.

::: Definition 14
A locally constant sheaf $\mathcal{L}$ defined on $M$ is called a *local coefficient system*. 
:::

Let $L$ be the stalk of a local system $\mathcal{L}$. By [§Covering Spaces, ⁋Theorem 11](/en/math/algebraic_topology/covering_spaces#thm11){: data-lid="wpi26" }, every path $\alpha:[0,1]\rightarrow M$ gives rise to an isomorphism $\mathcal{L}_{\alpha(0)}\rightarrow \mathcal{L}_{\alpha(1)}$ between stalks. This is nothing other than the isomorphism obtained by lifting the path $\alpha$ to the covering space $\Spe(\mathcal{L})\rightarrow M$. We thus obtain the following functor

$$\Pi_1(M)\rightarrow \Ab; \qquad x\mapsto \mathcal{L}_x$$

Fixing the point $e_0=(1,0,\ldots,0)$ of $\Delta^k$, we define $C_\bullet(M,\mathcal{L})$ by

$$C_k(M,\mathcal{L})=\bigoplus_{\sigma:\Delta^k\rightarrow M}\mathcal{L}_{\sigma(e_0)}$$

Of course $\mathcal{L}_x\cong L$ for each $x$, but the key point of this definition is that the copies of $L$ at different points may differ by a nontrivial automorphism. The differential of this chain complex is defined, for a singular $k$-simplex $\sigma:\Delta^k \rightarrow M$ and a coefficient $a\in \mathcal{L}_{\sigma(e_0)}$, by

$$\partial_k(a\sigma)=\sum_{i=0}^k(-1)^i\mathcal{L}_{\sigma_i}(a) (\sigma\vert_{[v_0,\ldots, \hat{v}_i,\ldots,v_k]})$$

Here $\mathcal{L}_{\sigma_i}$ is obtained as follows: the edge joining the first vertex $\sigma(e_0)$ of the original simplex to the first vertex of the $i$-th face maps to a path in $M$, and we apply the functor $\Pi_1(M) \rightarrow \Ab$ to this path. In nice situations like ours, the same homology groups can also be computed from the chain complex

$$C(\widetilde{M})\otimes_{\mathbb{Z}[\pi_1(M)]} L$$

constructed from the universal cover $\widetilde{M}$ of $M$, the monodromy action on it (i.e., by Deck transformations), and the monodromy representation $\pi_1(M)\rightarrow \Aut(L)$.

This generalization may seem somewhat excessive, because to describe the non-orientable version of Poincaré duality we will take the local coefficient system $\mathcal{L}$ to be the constant sheaf $\underline{A}$ anyway. However, it allows us to generalize the cohomology side as well, and this makes Poincaré duality somewhat more transparent.

For any topological space $X$ and a sheaf $\mathcal{F}$ on it, the global section functor 

$$\Gamma(X,-):\Sh(X;\mathcal{A})\rightarrow \mathcal{A}$$

is left exact, so its right derived functors exist. To compute these directly, we use the Godement resolution, which is defined as follows.

Let $X$ be a topological space and $\mathcal{F}$ a sheaf on it, and consider the étalé space $\Spe(\mathcal{F})$. We know that $\mathcal{F}$ is precisely the sheaf of continuous sections of $\Spe(\mathcal{F})\rightarrow X$. Now for any open set $U$, define

$$\mathcal{G}_0(U)=\prod_{x\in U}\mathcal{F}_x$$

That is, $\mathcal{G}_0$ is the sheaf of (not necessarily continuous) set-theoretic sections of $\Spe(\mathcal{F})\rightarrow X$. In general, locally defined functions may fail to glue to a function. The idea is to use the sequence

$$0 \rightarrow \mathcal{F}\rightarrow \mathcal{G}_0 \rightarrow \mathcal{Q}\rightarrow 0$$

induced by the inclusion $\mathcal{F}\rightarrow \mathcal{G}_0$ to push all such failures into the quotient sheaf $\mathcal{Q}$. We can then do the same for the sheaf $\mathcal{Q}$, constructing the sheaf

$$\mathcal{G}_1(U)=\prod_{x\in U}\mathcal{Q}_x$$

and continuing in this way defines the following *Godement resolution*

$$0 \rightarrow \mathcal{F}\rightarrow \mathcal{G}_0 \rightarrow \mathcal{G}_1\rightarrow \cdots$$

Intuitively, we put whatever prevents $\Spe(\mathcal{F})$ from having a global section into $\mathcal{Q}$, then whatever prevents $\mathcal{Q}$ from having a global section into $\mathcal{Q}'$, and so on. The resolution $\mathcal{G}_\bullet$ is not an injective resolution, but each of its sheaves is flabby (flasque), so we can use it to compute the right derived functors $R^i\Gamma$ of the global section functor.

::: Definition 15
For a topological space $X$ and a sheaf $\mathcal{F}$ defined on it, the $k$-th cohomology of the sequence of global sections of the Godement resolution

$$0 \rightarrow \mathcal{G}_0(X)\rightarrow \mathcal{G}_1(X)\rightarrow \cdots$$

is denoted by

$$H^k(X; \mathcal{F})$$

and is called *sheaf cohomology*.
:::

This is treated in more detail in [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Definition 1](/en/math/algebraic_varieties/sheaf_cohomology#def1){: data-lid="loirx" }. If $M$ is compact, Poincaré duality now generalizes to the following isomorphism:

$$H^k(M;\mathcal{L})\cong H_{m-k}(M;\omega_M^A\otimes \mathcal{L})$$

To return to the original Poincaré duality, we first take $\mathcal{L}$ to be the constant sheaf $\underline{A}$. For nice spaces such as manifolds, it is known that the sheaf cohomology $H^k(M;\underline{A})$ and the singular cohomology $H^k(M;A)$ are isomorphic, so we obtain the following isomorphism:

$$H^k(M;A)\cong H_{m-k}(M;\omega_M^A)$$

If in addition $M$ is $A$-orientable, then $\omega_M^A$ is also a constant sheaf, and we recover the classical Poincaré duality:

$$H^k(M;A)\cong H_{m-k}(M;A)$$

## Poincaré Duality and Cup Product

So far we have freely used the cup product on the cohomology ring and the cap product defined from it. However, if someone were to ask *what* the cup product is, we would be hard pressed to reply. The answer is simple.

> The cup product is the Poincaré dual of intersection.

To explain rigorously what this means would take at least as much additional effort as we have invested so far. For an intuitive understanding, however, the following example will probably suffice.

::: Example 16
Consider the torus $T^2=S^1\times S^1$. By the Künneth formula, the cohomology of $T^2$ is

$$H^0(T^2;\mathbb{Z})\cong \mathbb{Z}, \quad H^1(T^2;\mathbb{Z})\cong \mathbb{Z}^2,\quad H^2(T^2;\mathbb{Z})\cong \mathbb{Z}$$

In this cohomology ring, the only non-trivial product is that of the two generators $\alpha,\beta$ of $H^1(T^2;\mathbb{Z})$. By [§Cohomology, ⁋Proposition 3](/en/math/algebraic_topology/cohomology#prop3){: data-lid="ebox7" }, these correspond to the duals of the two circles of $T^2$. Their cup product is a generator of $H^2(T^2;\mathbb{Z})$. This can be read off directly from the definition of the cup product, and it is also clear algebraically, since

$$H^2(T^2;\mathbb{Z})=H^1(S^1;\mathbb{Z})\otimes H^1(S^1;\mathbb{Z})\cong \mathbb{Z}\otimes \mathbb{Z}\cong \mathbb{Z}$$

is generated by $\alpha\otimes \beta$.

There is a geometric reason why their cup product is $\alpha\times \beta$ up to a factor of $\pm 1$, rather than some other constant multiple of it. If $a,b$ are the homology classes corresponding to $\alpha$ and $\beta$, then $a$ and $b$ meet at only one point, as shown in the following figure.

{% interactive Math/Algebraic_Topology/Poincare_Duality-5 width="17em" alt="Torus_intersection" %}

There are two ways in which the two curves can cross, and declaring one of them positive and the other negative is the same as giving an orientation of $T^2$.

How, then, does this geometric interpretation explain that $\alpha^2=0$? If we take the intersection $a\cap a$ literally, we get $a$ again. The computation breaks down because the two cycles (in this case, two copies of $a$) are not in *general position*. Roughly speaking, two lines in $\mathbb{R}^2$ generally meet at one point, except when they are parallel (including the case where they coincide), and the notion of general position generalizes this.

Now consider curves on $T^2$ of homology class $a$. Most likely they do not meet each other, and if they do (again excluding the case of tangency, which is not in general position), they meet as in the following figure

{% diagram Math/Algebraic_Topology/Poincare_Duality-6.svg width="40%" alt="intersections_on_torus" %}

At first glance there seem to be two intersection points, but the two intersections in the figure have opposite signs. For example, if we take the cross product with the line as the first vector and the curve as the second, we get a vector pointing outward at one point and a vector pointing inward at the other. The two intersection points thus cancel, so the intersection is $0$ and therefore $\alpha\smile\alpha=0$.
:::

--- 

**References**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2022.  
**[May]** J. P. May, *A concise course in algebraic topology*.

---
