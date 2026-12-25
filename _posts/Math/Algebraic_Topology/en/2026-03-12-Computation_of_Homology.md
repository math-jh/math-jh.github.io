---
title: "Computing Homology"
description: "We define relative homology and the Eilenberg-Steenrod axioms as tools for computing homology, and study computational techniques based on long exact sequences, the excision theorem, and the Mayer-Vietoris sequence."
excerpt: "Practical computation of homology via relative homology and the Mayer-Vietoris sequence"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/computation_of_homology
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-08-05
weight: 5
translated_at: 2026-08-18T14:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-20T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now turn to tools for computing homology in practice. Computing the homology of an arbitrary space directly from the definition is nearly impossible, so we need a way to break a large space into smaller pieces and recover its homology from theirs. The most intuitive situation is that of [§Covering Spaces, ⁋Theorem 13](/en/math/algebraic_topology/covering_spaces#thm13){: data-lid="e74fn" }, where we saw that the functor $\pi_1:\Top_\ast \rightarrow \Grp$ preserves colimits. Now the abelianization functor $\ab:\Grp \rightarrow \Ab$ is left adjoint to the forgetful functor $U:\Ab \rightarrow \Grp$ ([\[Algebraic Structures\] §Abelian Groups, ⁋Proposition 7](/en/math/algebraic_structures/abelian_groups#prop7){: data-lid="6jy6j" }), left adjoints preserve colimits ([\[Category Theory\] §Adjoint Functors, ⁋Theorem 9](/en/math/category_theory/adjoints#thm9){: data-lid="hz9uj" }), and the first homology functor $H_1:\Top \rightarrow \Ab$ is the composite of these two functors. Indeed, there is a well-defined morphism $\pi_1(X)\rightarrow H_1(X)$ that regards a loop $\gamma$ as a singular $1$-simplex, and when $X$ is path-connected its kernel is exactly the commutator subgroup $[\pi_1(X),\pi_1(X)]$, so that $H_1(X)\cong\pi_1(X)^\ab$. Thus for pushouts of the kind given by [§Covering Spaces, ⁋Corollary 14](/en/math/algebraic_topology/covering_spaces#cor14){: data-lid="izwcq" }, we can expect a result of the same form for $H_1$ as well. In particular, suppose as in [§Covering Spaces, ⁋Corollary 14](/en/math/algebraic_topology/covering_spaces#cor14){: data-lid="xnziz" } that a topological space $X$ is the union of two connected open subsets $U,V$ whose intersection $U\cap V$ is also connected. In the category $\Ab$, the pushout of two abelian groups is obtained from their direct sum as a coequalizer, so if $f:H_1(U\cap V)\rightarrow H_1(U)$ and $g:H_1(U\cap V)\rightarrow H_1(V)$ are the maps induced by the two inclusions, we should have

$$H_1(X)=H_1(U\cup V)\cong \frac{H_1(U)\oplus H_1(V)}{\left\langle (f(x),-g(x))\mid x\in H_1(U\cap V)\right\rangle}\tag{1}$$

In this post we treat this in greater generality.

## Relative homology

To do so, we first need to generalize homology. For a space $X$ and any subspace $A$, we define the $k$-th relative chain group $C_k(X,A)$ as the quotient

$$C_k(X,A):=C_k(X)/C_k(A)$$

One easily checks that the boundary map $\partial_k:C_k(X) \rightarrow C_{k-1}(X)$ induces a map $C_k(X,A) \rightarrow C_{k-1}(X,A)$ between the quotient groups. This gives the chain complex

$$\cdots \rightarrow C_k(X,A)\overset{\partial}{\rightarrow} C_{k-1}(X,A)\rightarrow\cdots$$

::: Definition 1
The $k$-th homology $H_k(X,A)$ of the above chain complex is called the $k$-th *relative homology*.
:::

Now consider, in the category $\Ch_{\geq 0}(\Ab)$, the short exact sequence

$$0 \rightarrow C_\bullet(A) \rightarrow C_\bullet(X) \rightarrow C_\bullet(X,A) \rightarrow 0$$

By [\[Homological Algebra\] §Long Exact Sequences, ⁋Theorem 1](/en/math/homological_algebra/long_exact_sequence#thm1){: data-lid="y1cd6" }, it gives rise to a long exact sequence

$$\cdots \rightarrow H_k(A) \rightarrow H_k(X) \rightarrow H_k(X,A)\rightarrow H_{k-1}(A) \rightarrow \cdots$$

Here the connecting map $H_k(X,A) \rightarrow H_{k-1}(A)$ simply applies the boundary map to (any representative of) a cycle in $H_k(X,A)$. Moreover, if a continuous map $f:X \rightarrow Y$ satisfies $f(A)\subseteq B$, then besides the usual chain map $C_\bullet(X)\rightarrow C_\bullet(Y)$ it also induces $C_\bullet(A) \rightarrow C_\bullet(B)$, and since the diagram

{% diagram Math/Algebraic_Topology/Computation_of_Homology-1.svg width="12.76em" alt="relative_homology" %}

commutes, we also obtain a chain map $C_\bullet(X,A) \rightarrow C_\bullet(Y,B)$. Thus such an $f:(X,A) \rightarrow (Y,B)$ induces a map $H_k(f):H_k(X,A) \rightarrow H_k(Y,B)$ on relative homology as well. Now suppose that two maps $f,g:(X,A)\rightarrow (Y,B)$ are homotopic via a homotopy $F$ satisfying $F(A\times I)\subseteq B$. Then the $h_n$ constructed in the proof of [§Homotopy, ⁋Proposition 6](/en/math/algebraic_topology/homotopy#prop6){: data-lid="6oc2h" } sends $C_\bullet(A)$ into $C_\bullet(B)$, so it descends to a chain homotopy between the relative chain complexes, and hence the two maps induce the same map on homology.

## Excision theorem

The relative homology $H_\bullet(X,A)$ of $(X,A)$ is the homology of the chain complex $C_\bullet(X,A)$, the cokernel of the inclusion $C_\bullet(A)\hookrightarrow C_\bullet(X)$. Passing to this quotient discards the information about $C_\bullet(A)$, so it is intuitively plausible that removing a subset of $A$ from the whole space does not change the relative homology. This is true under the following mild condition.

::: Theorem 2 (Excision theorem)
Let $A$ be a subspace of a space $X$, and let $Z$ be a subspace of $A$ satisfying $\cl Z\subseteq \interior A$. Then the map

$$(X\setminus Z, A\setminus Z)\hookrightarrow (X,A)$$

given by inclusion induces an isomorphism

$$H_k(X\setminus Z, A\setminus Z)\rightarrow H_k(X,A)$$
:::

Although this theorem is intuitively obvious, its proof is somewhat technical, so we omit it here and refer to [Hat].

In geometric situations, there is another way to discard the information contained in $A$, namely to collapse $A$ to a single point and form the quotient space $X/A$. It is therefore reasonable to expect a relationship between the homology $H_k(X/A)$ and the relative homology $H_k(X,A)$. Of course, as with the theorem above, this requires that $A$ not be too pathological.

::: Definition 3
For a space $X$ and a nonempty subspace $A$, the pair $(X,A)$ is called a *good pair* if $A$ is closed and there exists an open subset $U$ of $X$ such that $A\subseteq U$ and $A$ is a strong deformation retract of $U$.
:::

Given a good pair $(X,A)$, let $U$ be an open subset as in [Definition 3](#def3){: data-lid="smv9z" }. In the diagram

{% diagram Math/Algebraic_Topology/Computation_of_Homology-2.svg width="27.32em" alt="3*3_diagram" %}

every row is exact and so are the first two columns, so by [\[Homological Algebra\] §Diagram chasing, ⁋Corollary 7](/en/math/homological_algebra/diagram_chasing#cor7){: data-lid="m7dch" } we obtain a short exact sequence of chain complexes

$$0\rightarrow C_\bullet(U,A)\rightarrow C_\bullet(X,A)\rightarrow C_\bullet(X,U)\rightarrow 0$$

and the resulting long exact sequence

$$\cdots \rightarrow H_k(U,A) \rightarrow H_k(X,A)\rightarrow H_k(X,U)\rightarrow H_{k-1}(U,A)\rightarrow \cdots$$

Since $A$ is a strong deformation retract of $U$, we have $H_k(U,A)=0$ for all $k$, and therefore $H_k(X,A)\cong H_k(X,U)$ for all $k$.

Next, for any closed subspace $A$, collapsing $A$ to a point yields a well-defined quotient space $X/A$, and the projection $X \rightarrow X/A$ sends $A$ to a single point $[A]$ and is a homeomorphism outside $A$. We apply the argument above to the inclusions

$$\{[A]\}\subseteq U/A\subseteq X/A$$

Since $U/A$ strongly deformation retracts onto the point $[A]$, we have $H_k(U/A,[A])=0$, and hence an isomorphism

$$H_k(X/A, [A])\cong H_k(X/A, U/A)$$

These isomorphisms fit into the following diagram induced by the quotient map

{% diagram Math/Algebraic_Topology/Computation_of_Homology-3.svg width="17.23em" alt="excision-1" %}

Since $(X,A)$ is a good pair, $A\subseteq U\subseteq X$ satisfies the condition $\cl A\subseteq \interior U$ of [Theorem 2](#thm2){: data-lid="a6rsg" }, so the inclusion

$$(X\setminus A, U\setminus A)\hookrightarrow (X,U)$$

induces an isomorphism $H_k(X\setminus A, U\setminus A)\rightarrow H_k(X,U)$. Similarly, applying [Theorem 2](#thm2){: data-lid="6fk3c" } to the inclusions $\{[A]\}\subseteq U/A\subseteq X/A$ shows that the map

$$H_k((X/A)\setminus [A], (U/A)\setminus [A])\rightarrow H_k(X/A,U/A)$$

is an isomorphism. These maps fit into the following diagram, again induced by the quotient map

{% diagram Math/Algebraic_Topology/Computation_of_Homology-4.svg width="24.55em" alt="excision-2" %}

in which the left vertical map $H_k(X\setminus A, U\setminus A)\rightarrow H_k((X/A)\setminus [A], (U/A)\setminus [A])$ is an isomorphism because the quotient map $p:X\rightarrow X/A$ is a homeomorphism outside $A$. Combining these results, we obtain an isomorphism

$$H_k(X,A)\cong H_k(X/A,[A])\tag{2}$$

Now let $X$ be any space and $x\in X$ a point. By [§Homology, ⁋Proposition 11](/en/math/algebraic_topology/homology#prop11){: data-lid="pnzm0" }, the long exact sequence

$$\begin{aligned}\cdots &\rightarrow H_k(x)\rightarrow H_k(X)\rightarrow H_k(X,x) \rightarrow H_{k-1}(x)\rightarrow\cdots \\\cdots&\rightarrow H_1(x)\rightarrow H_1(X) \rightarrow H_1(X,x) \rightarrow H_0(x) \rightarrow H_0(X)\rightarrow H_0(X,x)\rightarrow 0\end{aligned}$$

gives an isomorphism $H_k(X)\cong H_k(X,x)$ for all $k>1$. For $k=1$, the long exact sequence reads

$$0 \rightarrow H_1(X) \rightarrow H_1(X, x) \overset{\partial}{\rightarrow} H_{0}(x) \overset{\iota_\ast}{\rightarrow} H_{0}(X)$$

Here $\iota_\ast$ sends the generator of $H_0(x)$ to the path component of $X$ containing $x$, so it is injective. Hence $\partial$ is the zero map, and we again obtain an isomorphism $H_1(X)\cong H_1(X,x)$.

The injectivity of $\iota_\ast$ also gives the long exact sequence

$$0 \rightarrow H_0(x)\rightarrow H_0(X) \rightarrow H_0(X,x)\rightarrow 0$$

and hence an isomorphism $H_0(X,x)\cong H_0(X)/\mathbb{Z}$. Geometrically, this amounts to removing from $H_0(X)$ the path component containing $x$. To simplify the notation, for path-connected $X$ we fix $x\in X$ and define the *reduced homology* $\widetilde{H}_k(X)$ by

$$\widetilde{H}_k(X)=H_k(X,x)$$

We can then replace the right-hand side of the isomorphism (2) with $\widetilde{H}_k(X/A)$ and restate it as follows.

::: Proposition 4
For a good pair $(X,A)$, the quotient map $X \rightarrow X/A$ induces, for all $k$, an isomorphism

$$H_k(X,A)\cong \widetilde{H}_k(X/A)$$
:::

## Simplicial homology and singular homology

We defined relative homology by taking the cokernel of the monomorphism $C_\bullet(A)\rightarrow C_\bullet(X)$ in $\Ch_{\geq 0}(\Ab)$, and we can repeat this process for $C^\Delta_\bullet(A) \rightarrow C^\Delta_\bullet(X)$. The result is the simplicial version $H_n^\Delta(X,A)$ of relative homology. Since simplicial homology is built from chains that are *not singular*, the inclusion

$$C_\bullet^\Delta(X) \rightarrow C_\bullet(X)$$

induces a canonical homomorphism

$$H_\bullet^\Delta(X)\rightarrow H_\bullet(X)\tag{3}$$

and similarly there are canonical homomorphisms

$$H_\bullet^\Delta(A)\rightarrow H_\bullet(A),\qquad H_\bullet^\Delta(X,A)\rightarrow H_\bullet(X,A)$$

By [\[Homological Algebra\] §Long Exact Sequences, ⁋Proposition 2](/en/math/homological_algebra/long_exact_sequence#prop2){: data-lid="1r8ru" }, these define the commutative diagram

{% diagram Math/Algebraic_Topology/Computation_of_Homology-5.svg width="36.72em" alt="functoriality" %}

Using this diagram, we obtain the following.

::: Theorem 5
For any $\Delta$-complex $X$, the homomorphism in (3) is an isomorphism. 
:::
::: Proof
We sketch the argument. Consider the filtration

$$X^0\subseteq X^1\subseteq\cdots\subseteq X^l=X$$

defined by the $\Delta$-complex structure of $X$. We argue by induction, using the commutative diagram above and applying [\[Homological Algebra\] §Diagram chasing, ⁋Corollary 2](/en/math/homological_algebra/diagram_chasing#cor2){: data-lid="73rda" } to the diagram

{% diagram Math/Algebraic_Topology/Computation_of_Homology-6.svg width="56.86em" alt="induction" %}

For the induction, it suffices to show that for all $n$ and $k$, the homomorphism of relative homology groups

$$H_n^\Delta(X^k, X^{k-1})\rightarrow H_n(X^k, X^{k-1})$$

is an isomorphism. Indeed, assume this. For $k=1$, we have $H_n^\Delta(X^0)\cong H_n(X^0)$ for all $n$ by [§Homology, ⁋Proposition 11](/en/math/algebraic_topology/homology#prop11){: data-lid="xxhqa" }, so by [\[Homological Algebra\] §Diagram chasing, ⁋Corollary 2](/en/math/homological_algebra/diagram_chasing#cor2){: data-lid="ehd6h" } we can show that $H_n^\Delta(X^1)\cong H_n(X^1)$, and from this we inductively obtain the desired isomorphism for larger $k$.

First, by definition, $C_n^\Delta(X^k, X^{k-1})$ is nontrivial only when $n=k$. Therefore $H_n^\Delta(X^k, X^{k-1})$ is a nontrivial free abelian group (generated by the $k$-simplices) when $n=k$, and is trivial otherwise.
  
A similar result holds for singular homology. Specifically, $H_n(\Delta^k,\partial\Delta^k)$ is a free abelian group only when $n=k$, in which case it is generated by $\id:\Delta^k \rightarrow \Delta^k$. To verify this, let $\Lambda$ be the union of all but one of the $k-1$-dimensional faces of $\Delta^k$, and consider the long exact sequence of the triple $(\Delta^k, \partial\Delta^k, \Lambda)$

$$\cdots\rightarrow H_n(\Delta^k,\Lambda)\rightarrow H_n(\Delta^k, \partial\Delta^k)\rightarrow H_{n-1}(\partial\Delta^k, \Lambda)\rightarrow H_{n-1}(\Delta^k,\Lambda)\rightarrow \cdots$$

The groups $H_\bullet(\Delta^k,\Lambda)$ are $0$ because $\Delta^k$ deformation retracts onto $\Lambda$, and thus $H_k(\Delta^k, \partial\Delta^k)\cong H_{k-1}(\partial\Delta^k,\Lambda)$. Moreover, $(\partial\Delta^k,\Lambda)$ is a good pair whose quotient space $\partial\Delta^k/\Lambda$ is homeomorphic to $\Delta^{k-1}/\partial\Delta^{k-1}$, so we obtain

$$H_k(\Delta^k, \partial\Delta^{k})\cong H_{k-1}(\Delta^{k-1}, \partial\Delta^{k-1})$$

and the desired result follows by induction.
  
This argument also shows that the generator of $H_k(\Delta^k,\partial\Delta^k)$ (as singular homology) is exactly the $k$-simplex $\Delta^k$. Now $(X^k,X^{k-1})$ is a good pair whose quotient is the wedge sum $X^k/X^{k-1}\cong\bigvee_\alpha \Delta^k_\alpha/\partial\Delta^k_\alpha$, so by [Proposition 4](#prop4){: data-lid="pj1nq" } we have $H_n(X^k,X^{k-1})\cong\widetilde{H}_n(X^k/X^{k-1})$, and applying additivity for wedge sums gives the desired result. Finally, each chain involves only finitely many simplices, and each simplex has compact image, so every chain lies in some $X^k$. Taking the direct limit of the above results therefore yields the same conclusion for infinite-dimensional $\Delta$-complexes as well. 
:::

## Mayer-Vietoris sequence

Although we omitted its proof for reasons of length, [Theorem 2](#thm2){: data-lid="e3657" } is very useful in homology theory. For example, in the proof of [Theorem 5](#thm5){: data-lid="61hhn" }, we used the excision theorem to ignore simplices of dimension less than $k-1$. This allowed us to argue by induction, with the homology of a one-point space as the base case. This argument can be regarded as containing essentially all the properties that homology should satisfy, and turning them into axioms gives the following.

::: Definition 6 (Eilenberg-Steenrod axioms)
For functors $H_k$ from the category of pairs of topological spaces to the category of abelian groups and natural transformations between them

$$\partial:H_k(X,A)\rightarrow H_{k-1}(A,\emptyset):=H_{k-1}(A)$$

the *Eilenberg-Steenrod axioms* are the following.

- (Homotopy) Two homotopic maps $(X,A) \rightarrow (Y,B)$ induce the same homomorphism $H_k(X,A) \rightarrow H_k(Y,B)$.
- (Excision) For $(X,A,Z)$ satisfying the condition of [Theorem 2](#thm2){: data-lid="vcehs" }, the inclusion $(X\setminus Z, A\setminus Z)\hookrightarrow (X,A)$ induces an isomorphism.
- (Dimension) For a one-point space $\ast$, we have $H_k(\ast)=0$ for all $k>0$.
- (Additivity) If $X=\coprod X_\alpha$, then $H_k(X)\cong\bigoplus H_k(X_\alpha)$.
- (Exactness) For each pair $(X,A)$, the two inclusions $(A,\emptyset) \hookrightarrow (X,\emptyset)$ and $(X,\emptyset)\hookrightarrow (X,A)$ fit into a long exact sequence

    $$\cdots \rightarrow H_k(A)\rightarrow H_k(X) \rightarrow H_k(X,A) \rightarrow H_{k-1}(A)\rightarrow \cdots$$
:::

A result of Eilenberg and Steenrod shows that, once the *coefficient group* $H_0(\ast)$ is fixed, all homology theories defined in this way are naturally isomorphic on the category of CW pairs. For example, we proved above that simplicial homology and singular homology agree on $\Delta$-complexes, and going through the proof step by step, one finds that we essentially used only the axioms of [Definition 6](#def6){: data-lid="9lno4" }. For practical computations, it is useful to introduce *cellular homology*, which is defined on *CW complexes*. It too satisfies the above axioms, and therefore gives the same results as simplicial and singular homology.

In all of these homology theories the coefficient group is fixed to be $\mathbb{Z}$, but the axioms of [Definition 6](#def6){: data-lid="n169f" } all continue to hold if we replace it with an arbitrary abelian group $A$. Indeed, if in defining singular or simplicial homology we had taken the chain groups

$$C^\Delta_\bullet(X),\qquad C_\bullet(X)$$

to be not free abelian groups but direct sums of copies of $A$ indexed by the simplices

$$C^\Delta_\bullet(X;A):=C^\Delta_\bullet(X)\otimes_\mathbb{Z}A,\qquad C_\bullet(X;A):=C_\bullet(X)\otimes_\mathbb{Z}A$$

we would have obtained homology of this kind. ([\[Algebraic Structures\] §Abelian Groups, ⁋Definition 13](/en/math/algebraic_structures/abelian_groups#def13){: data-lid="pe49g" }) In particular, when the coefficient group $A$ is a commutative ring $R$, this is extension of scalars along the ring homomorphism $\mathbb{Z}\rightarrow R$ ([\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 6](/en/math/algebraic_structures/change_of_base_ring#prop6){: data-lid="z28av" }), and the resulting chain complex and homology carry natural $R$-module structures.

Most properties of homology follow from the axioms of [Definition 6](#def6){: data-lid="pw9te" }. For example, we can derive from them the generalization of equation (1) that is the goal of this post. Suppose that a topological space is a union $X=U\cup V$ of two open sets. Applying homology to the inclusions

{% diagram Math/Algebraic_Topology/Computation_of_Homology-7.svg width="7.65em" alt="inclusions" %}

gives, by exactness, a morphism of long exact sequences. The inclusion

$$(V,U\cap V)\rightarrow (X,U)$$

induces an isomorphism in homology by the excision axiom, so the corresponding components of this morphism are all isomorphisms. In other words, we obtain the morphism of long exact sequences

{% diagram Math/Algebraic_Topology/Computation_of_Homology-8.svg width="43.36em" alt="morphism_of_les" %}

where $i,j,k$ are the maps induced by the respective inclusions, the $\partial$'s are connecting maps, and the $p$'s are cokernel morphisms, with indices omitted for convenience. Let $\alpha$ denote this morphism of long exact sequences, and let $\Cone(\alpha)$ denote its mapping cone exact sequence, given by [\[Homological Algebra\] §Long Exact Sequences, ⁋Definition 8](/en/math/homological_algebra/long_exact_sequence#def8){: data-lid="t7m3a" }

$$\begin{aligned}\cdots &\overset{\overline{\partial}}{\rightarrow} H_{n+1}(V, U\cap V)\oplus H_{n+1}(X)\overset{\overline{\Phi}}{\rightarrow} H_n(U\cap V)\oplus H_{n+1}(X,U)\overset{\overline{\Psi}}{\rightarrow} H_n(V)\oplus H_n(U)\\ \phantom{\cdots}&\overset{\overline{\partial}}{\rightarrow} H_n(V, U\cap V)\oplus H_n(X)\rightarrow \cdots\end{aligned}$$

By the above consequence of the excision axiom, there is a long exact sequence

$$\cdots \rightarrow 0 \rightarrow H_{n+1}(V, U\cap V)\rightarrow H_{n+1}(X,U)\rightarrow 0 \rightarrow \cdots\tag{4}$$

The differential of $\Cone(\alpha)$ also sends elements of the first component into the second, so the two components do not simply split apart. After the change of basis defined by the excision isomorphisms, however, $\Cone(\alpha)$ can be written as the direct sum of this trivial long exact sequence and the long exact sequence

$$\cdots \rightarrow H_{n+1}(U)\oplus H_{n+1}(V)\rightarrow H_{n+1}(X)\rightarrow H_n(U\cap V)\rightarrow H_n(U)\oplus H_n(V)\rightarrow\cdots\tag{5}$$

Since the two long exact sequences connected by $\alpha$ are both exact, $\alpha$ is a quasi-isomorphism, and therefore by [\[Homological Algebra\] §Long Exact Sequences, ⁋Corollary 9](/en/math/homological_algebra/long_exact_sequence#cor9){: data-lid="5xmez" }, $\Cone(\alpha)$ is exact. As (4) is also exact, so is (5), and the differentials of (5) are obtained from the above change of basis. Computing them explicitly gives the following.

::: Proposition 7 (Mayer-Vietoris sequence)
Suppose that a topological space is a union $X=U\cup V$ of two open sets, and let $H$ be a homology theory defined on it. Then there exists a long exact sequence

$$\cdots \rightarrow H_{n+1}(U)\oplus H_{n+1}(V)\overset{\Psi}{\rightarrow} H_{n+1}(X)\overset{\partial}{\rightarrow} H_n(U\cap V)\overset{\Phi}{\rightarrow} H_n(U)\oplus H_n(V)\rightarrow\cdots$$

where the maps $\Psi, \Phi$ are given respectively by

$$\Psi(u,v)=u+v,\qquad \Phi(x)=(x,-x)$$
:::

In particular, the case $n=1$ gives (1), which we obtained at the very beginning by abelianizing the Seifert-van Kampen theorem. In this sense the Mayer-Vietoris sequence can be thought of as the homology version of the Seifert-van Kampen theorem.

---

**References**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2022.  
**[May]** J. P. May, *A concise course in algebraic topology*.

---
