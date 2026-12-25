---
title: "Characteristic Classes of Vector Bundles"
description: "Starting from the Euler class of an oriented vector bundle, we define Chern and Pontryagin classes via the Thom isomorphism and the Gysin exact sequence. We also cover the Whitney sum formula."
excerpt: "Euler, Chern, and Pontryagin characteristic classes"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/characteristic_classes
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-10-07
weight: 14
translated_at: 2026-08-18T16:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-22T03:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Euler Class

So far we have avoided the issue of orientability by using $\mathbb{Z}/2$-coefficients. We now take orientations into account. Since $\mathbb{Z}/2$-coefficients do not distinguish signs, every fiber automatically had an *orientation*. With $\mathbb{Z}$-coefficients, however, $1$ and $-1$ are distinct elements, and the question becomes whether the fibers can be oriented consistently. When they can, a finer invariant appears, which lifts the top Stiefel-Whitney class $w_n$ to the integers. This is the Euler class.

::: Definition 1
An *orientation* of a rank $n$ vector bundle $p:E\rightarrow B$ is an assignment to each fiber $p^{-1}(x)$ of an orientation, that is, of a generator $u_x$ of $H^n(p^{-1}(x), p^{-1}(x)\setminus 0;\mathbb{Z})\cong\mathbb{Z}$, which is continuous in each local trivialization. A bundle admitting such an orientation is called an *oriented vector bundle*.
:::

There are three main ways to think about an orientation. First, given a vector bundle $E\rightarrow B$, we usually regard $B$ as sitting inside $E$ via the zero section $0:B\rightarrow E$. From this point of view, the relative cohomology $H^n(p^{-1}(x), p^{-1}(x)\setminus 0;\mathbb{Z})$ in the definition above simply attaches a sign, $+$ or $-$, to the origin of the fiber, that is, to the corresponding point of the base $B$.

In differential geometry and related areas, this is interpreted as follows. Since the fiber $p^{-1}(x)\cong\mathbb{R}^n$ with the origin removed deformation retracts onto the sphere $S^{n-1}$, the long exact sequence of the pair gives an isomorphism

$$H^n(p^{-1}(x), p^{-1}(x)\setminus 0;\mathbb{Z})\cong \widetilde{H}^{n-1}(S^{n-1};\mathbb{Z})\cong\mathbb{Z}$$

In differential geometry, the top-dimensional cohomology of a manifold contains the volume form, which is regarded as determining the orientation. We can therefore think of the vector bundle as being oriented by means of an orientation of the familiar space $S^{n-1}$.

The most familiar way to orient a vector space, however, is to fix a reference ordered basis and declare another ordered basis to be negatively oriented if the change of basis to the reference basis has negative determinant. The trouble is that this definition carries far more information than necessary, since all we actually use is the sign of the $\det$ of the change of basis. This viewpoint is closely related to the Čech cohomology discussed in [§Stiefel-Whitney Characteristic Classes, §§Čech Cohomology](/en/math/algebraic_topology/stiefel_whitney_classes#čech-cohomology){: data-lid="mrsqo" }. There we described an arbitrary vector bundle by a trivializing open cover $\{U_i\}$ and transition functions $g_{ij}: U_{ij}\rightarrow \GL(n;\mathbb{R})$ on $U_{ij}$, and choosing one of the signs of $\det$ amounts to reducing the structure group from $\GL(n;\mathbb{R})$ to $\GL^+(n;\mathbb{R})$. In other words, a transition function from one chart to another is no longer allowed to have negative determinant, that is, to reverse orientation, and this restriction rules out the non-orientable vector bundles.

The isomorphism $\pi_0(\GL(n;\mathbb{R}))\cong \mathbb{Z}/2$ seen earlier tells us when this is possible. The only orientation data left in each transition function is the sign $\varepsilon_{ij}=\operatorname{sgn}\det g_{ij}:U_{ij}\rightarrow \{\pm 1\}$ of $\det g_{ij}$, and the class $[\varepsilon_{ij}]\in H^1(B;\mathbb{Z}/2)$ obtained by gluing these signs together is the obstruction to reducing the structure group to $\GL^+$. This class is precisely $w_1(E)$ ([§Stiefel-Whitney Characteristic Classes, ⁋Definition 5](/en/math/algebraic_topology/stiefel_whitney_classes#def5){: data-lid="9eowy" }), and can be thought of as the rank $n$ version of the way $H^1(M;\mathbb{Z}/2)$ recorded the orientation data of covering spaces. In particular, $E$ is orientable if and only if $w_1(E)=0$.

From now on, all bundles in this section are assumed to be oriented. Once an orientation is given, the generators $u_x$ scattered over the individual fibers are assembled into a single cohomology class.

::: Theorem 2 (Thom isomorphism)
For an oriented rank $n$ vector bundle $p:E\rightarrow B$, let $E_0=E\setminus 0(B)$ be the subspace with the zero section removed. Then there exists a unique *Thom class* $u\in H^n(E, E_0;\mathbb{Z})$ such that for each $x\in B$, the restriction of $u$ to $(p^{-1}(x), p^{-1}(x)\setminus 0)$ is $u_x$. Moreover, the composite of cup product and pullback

$$H^k(B;\mathbb{Z})\xrightarrow{\ \cong\ }H^{k+n}(E, E_0;\mathbb{Z}),\qquad \alpha\mapsto p^\ast\alpha\smile u$$

is an isomorphism for every $k$.
:::

::: Proof
We give only the main idea. If $E$ is the trivial bundle $B\times\mathbb{R}^n$, then the pair is $(E, E_0)=(B\times\mathbb{R}^n, B\times(\mathbb{R}^n\setminus 0))$, and the relative version of the Künneth formula gives

$$H^{k+n}(B\times\mathbb{R}^n, B\times(\mathbb{R}^n\setminus 0))\cong H^k(B)\otimes H^n(\mathbb{R}^n,\mathbb{R}^n\setminus 0)$$

The second factor on the right is $\mathbb{Z}$, generated by the orientation $u_x$ of the fiber, so in this case we may take $u=1\otimes u_x$. In general, we take a trivializing open cover and glue these isomorphisms together via Mayer-Vietoris. We leave the detailed proof to Chapter 10 of [MS].
:::

The Thom class can be understood as a cohomology class in the fiber direction concentrated near the zero section of the vector bundle $E$. The map above stretches a cohomology class $\alpha$ on $B$ along the fibers of $E$ and multiplies it by $u$, and the theorem says that this is an isomorphism. Alternatively, from the viewpoint of [§Poincaré Duality, ⁋Example 16](/en/math/algebraic_topology/Poincare_duality#ex16){: data-lid="2vvq4" }, $u$ is the (relative) Poincaré dual of the zero section. The isomorphism then stretches the homology class defined by $\alpha$ along the fibers and multiplies the result by the zero section, which brings us back to the original class (now living in the homology of the total space).

Pulling the Thom class back to the base yields the Euler class.

::: Definition 3
For an oriented rank $n$ vector bundle $E\rightarrow B$, the *Euler class* $e(E)\in H^n(B;\mathbb{Z})$ is defined by

$$e(E)=0^\ast\bigl(j^\ast u\bigr)$$

where $0:B\rightarrow E$ is the zero section and $u$ is the Thom class of [Theorem 2](#thm2){: data-lid="smfoh" }. Here $j^\ast:H^n(E, E_0)\rightarrow H^n(E)$ is the restriction from the pair to all of $E$.
:::

Note that $0^\ast:H^n(E)\rightarrow H^n(B)$ is an isomorphism, since $p$ is a homotopy equivalence.

We explained above that the Thom class is the Poincaré dual of the zero section. The Euler class $e(E)$ is its restriction back to the zero section. In terms of Poincaré duals, this means pushing the zero section slightly to a generic section and intersecting it with the original zero section. The result is the self-intersection of the zero section, which can be thought of as the vanishing locus of a generic section. This intuition is made precise as follows.

::: Proposition 4
The Euler class satisfies the following.

1. (Naturality) For any $f:B'\rightarrow B$, $e(f^\ast E)=f^\ast e(E)$.
2. (Whitney) For two oriented bundles, $e(E\oplus F)=e(E)\smile e(F)$.
3. (Vanishing) If $E$ has a section that is nowhere $0$, then $e(E)=0$. In particular, $e=0$ for a trivial bundle.
4. (Mod 2 reduction) The reduction of $e(E)$ to $\mathbb{Z}/2$ is the top Stiefel-Whitney class $w_n(E)$ of [§Stiefel-Whitney Characteristic Classes, ⁋Definition 5](/en/math/algebraic_topology/stiefel_whitney_classes#def5){: data-lid="rurfa" }.
5. (Orientation reversal) Reversing the orientation changes the sign of $e(E)$. Hence if $n$ is odd, $2e(E)=0$.
:::
::: Proof
(1) follows from the compatibility of the Thom class with pullback, and (2) from the fact that the external product of the Thom classes of two bundles is the Thom class of their Whitney sum ([MS] §9–10).

For (3), suppose there is a section $s':B\rightarrow E_0$ that is nowhere $0$. The straight-line homotopy $t\mapsto t\cdot s'$ connects the zero section $0$ to $s'$ in $E$, so $0^\ast=s'^\ast:H^n(E)\rightarrow H^n(B)$. Moreover, $s'$ factors through $i:E_0\hookrightarrow E$, and in the long exact sequence of the pair the composite $H^n(E, E_0)\xrightarrow{j^\ast}H^n(E)\xrightarrow{i^\ast}H^n(E_0)$ is $0$, so $i^\ast(j^\ast u)=0$, that is, $j^\ast u$ vanishes on $E_0$. Since $s'$ factors through $E_0$, we have $s'^\ast(j^\ast u)=0$, and therefore $e(E)=0^\ast(j^\ast u)=s'^\ast(j^\ast u)=0$.

For (4), the $\mathbb{Z}/2$-reduction of the Thom class is precisely the Thom class used to define the Stiefel-Whitney class ([MS] §8), and restriction commutes with reduction, so $e(E)\bmod 2=w_n(E)$. For (5), reversing the orientation of every fiber flips the sign of every $u_x$, so $u\mapsto -u$ and hence $e\mapsto -e$. When $n$ is odd, the reflection $v\mapsto -v$ on each fiber has determinant $(-1)^n=-1$ and so defines an orientation-reversing bundle automorphism. This forces $e=-e$, and hence $2e(E)=0$.
:::

All five properties in [Proposition 4](#prop4){: data-lid="9zugb" } can be read off from the picture above, in which $e(E)$ is the Poincaré dual recording the zero locus of a generic section together with signs. The first two are somewhat formal, while the other three concern signs and obstructions.

For instance, the third says that if some section is nowhere $0$, then a generic section can also be chosen without zeros, so that there is no self-intersection and $e(E)=0$. An instructive picture is the trivial line bundle over $S^1$ obtained by twisting twice. A generic section of this bundle meets the zero section twice, but in opposite directions, so the two intersections cancel to give $0$.

As for the fourth, over $\mathbb{Z}$ we count the zeros of a generic section with signs, whereas reducing to $\mathbb{Z}/2$ forgets the signs. The unsigned count of zeros is precisely the top Stiefel-Whitney class $w_n$. Thus $e(E)$ is a lift of $w_n$ to the integers that remembers the signs, and reducing mod $2$ undoes this.

As for the fifth, reversing the orientation flips the signs of all the zeros at once, giving $e\mapsto -e$. In particular, when $n$ is odd, the fiberwise reflection $v\mapsto -v$ is a bundle automorphism that reverses orientation, having determinant $(-1)^n=-1$. This forces $e=-e$ and thus $2e(E)=0$, so the Euler class of an oriented bundle of odd rank is always 2-torsion.

The Euler class is named after the quantity it measures. If $M$ is a closed oriented $n$-manifold and $E=TM$ is its tangent bundle, then evaluating $e(TM)$ on the fundamental class $[M]$ of [§Poincaré Duality, ⁋Definition 10](/en/math/algebraic_topology/Poincare_duality#def10){: data-lid="5wd9e" } gives precisely the Euler characteristic

$$\rchi(M)=\int_{[M]} e(TM)$$

That is, the Euler class is an obstruction that measures whether a bundle admits a nonvanishing section and, if not, how far it is from admitting one. For the tangent bundle, the answer is the topological invariant $\rchi(M)$.

Let us verify this concretely on $S^2$. By [§Mapping Degree and Brouwer–Lefschetz Fixed-Point Theorem, ⁋Theorem 8](/en/math/algebraic_topology/degree_and_fixed_point_theorems#thm8){: data-lid="uo5kt" }, every section of $TS^2$ vanishes somewhere. For example, embed $S^2$ in $\mathbb{R}^3$ by the equation

$$S^2=\{(x,y,z)\mid x^2+y^2+z^2=1\}$$

and consider the height function $z$ on it. Its gradient vector $\nabla z$ is the section of the tangent bundle given by

$$(\nabla z)_{(x,y,z)}=(-xz,-yz,x^2+y^2)$$

which indeed vanishes at the points $(x,y,z)=(0,0,\pm 1)$. One can check that this section meets the zero section transversely and that both intersections are positive, so the Euler class must be $2\in H^2(S^2; \mathbb{Z})$. The familiar computation of the Euler characteristic gives $\rchi(S^2)=2$, which confirms our intuition.

## Chern Classes

The Stiefel-Whitney and Euler classes discussed so far are invariants of real vector bundles. We now turn to complex vector bundles. Of course, any complex vector space can be viewed as a real vector space by separating real and imaginary parts. However, the natural morphisms between complex vector spaces form $\GL(n;\mathbb{C})$ rather than $\GL(2n;\mathbb{R})$, and this difference changes many things.

For example, $\GL(2n;\mathbb{R})$ is not connected, whereas $\GL(n;\mathbb{C})$ is, so every complex vector bundle is orientable. To see this intuitively, it is enough to look at a single fiber $V\cong\mathbb{C}^n$. If we choose a (complex) basis

$$v_1,\ldots,v_n$$

of this fiber, the isomorphism $\mathbb{C}^n\cong \mathbb{R}^{2n}$ naturally yields the real basis

$$v_1,iv_1,\ldots,v_n,iv_n$$

We claim that choosing a different complex basis gives the same orientation. Indeed, when the matrix $A\in\GL(n;\mathbb{C})$ relating the two bases is viewed as a real linear map, its real determinant is

$$\det\nolimits_{\mathbb{R}}(A)=\lvert\det\nolimits_{\mathbb{C}}(A)\rvert^2>0$$

For instance, in the simplest case $n=1$, multiplication by $z=a+bi$ is given by the real matrix

$$\begin{pmatrix}a&-b\\ b&a\end{pmatrix}$$

whose determinant is $a^2+b^2>0$, and the determinant of a general $A$ is positive for the same reason. Thus a change of basis in a complex vector space always preserves orientation, so $V$ carries a canonical orientation (as a real vector space). What we have computed above is precisely the statement that $\GL(n;\mathbb{C})\subseteq \GL^+(2n; \mathbb{R})$.

In particular, every complex vector bundle has a canonically defined Euler class. There are also further invariants in the complex setting. For example, a complex vector bundle $E$ and its conjugate $\bar{E}$ have the same underlying real vector bundle but are in general different as complex vector bundles, and the *Chern classes* we are about to define can distinguish them.

Since the top Chern class satisfies $c_n=e(E_\mathbb{R})$, Chern classes can be thought of as characteristic classes extending the Euler class. There are several ways to define them. In differential geometry, they are derived from the curvature of a connection via Chern–Weil theory. One can also take an axiomatic approach, as we did for Stiefel-Whitney classes. (Of course, existence must then be proved as a separate proposition.) Following [MS], we define Chern classes by descending step by step from the Euler class, that is, from the top Chern class. The tool we need for this is the *Gysin exact sequence* of [Theorem 5](#thm5){: data-lid="kr8al" }.

To state it, we first need some definitions. If the base $B$ is paracompact, then a partition of unity gives a fiber metric on $E$, that is, an inner product on each fiber, and the set of vectors of length $1$

$$S(E)=\{v\in E:\lvert v\rvert=1\}$$

is a fiber bundle with fiber $S^{n-1}$. This is called the *sphere bundle* of $E$. Similarly,

$$D(E)=\{v\in E:\lvert v\rvert\leq 1\}$$

has the disk $D^n$ as its fiber and is called the *disk bundle*. We used a metric for convenience, but it is not essential. What matters is that the pair $(D(E), S(E))$ is homotopy equivalent to $(E, E_0)$, where $E_0=E\setminus 0(B)$ is the space with the zero section removed. To see this, we first excise the exterior of $D(E)$ using [§Computing Homology, ⁋Theorem 2](/en/math/algebraic_topology/computation_of_homology#thm2){: data-lid="orq20" } to obtain

$$H^\ast(E, E_0)\cong H^\ast\bigl(D(E), D(E)\setminus 0(B)\bigr)$$

and then apply a radial retraction to obtain

$$(E, E_0)\simeq (D(E), S(E))$$

This leads to the following.

::: Theorem 5 (Gysin exact sequence)
Let $E\rightarrow B$ be an oriented rank $n$ vector bundle over a paracompact base space $B$, with sphere bundle $\pi:S(E)\rightarrow B$. Then there is a long exact sequence

$$\cdots\rightarrow H^{k-n}(B)\xrightarrow{\ {\smile}e\ }H^k(B)\xrightarrow{\ \pi^\ast\ }H^k(S(E))\xrightarrow{\ \pi_!\ }H^{k-n+1}(B)\rightarrow H^{k+1}(B)\rightarrow\cdots$$

Here $e=e(E)$ is the Euler class, $\pi^\ast$ is the pullback, and $\pi_!$ is integration along the fiber.
:::

::: Proof
Consider the long exact sequence in cohomology of the pair $(D(E), S(E))$

$$\cdots\rightarrow H^k(D(E), S(E))\rightarrow H^k(D(E))\rightarrow H^k(S(E))\xrightarrow{\ \delta\ }H^{k+1}(D(E), S(E))\rightarrow\cdots$$

By [Theorem 2](#thm2){: data-lid="48aa1" }, the first term is

$$H^k(D(E), S(E))\cong H^k(E, E_0)\cong H^{k-n}(B)$$

and the retraction identifies the second term as $H^k(D(E))\cong H^k(B)$. These identifications give the following commutative diagram

{% diagram Math/Algebraic_Topology/Characteristic_Classes-1.svg width="40.98em" alt="pair cohomology exact sequence and Gysin exact sequence" %}

where the maps in the second sequence are obtained by transporting those in the upper exact sequence along the vertical isomorphisms. Let us trace the first morphism $H^{k-n}(B)\rightarrow H^k(B)$ explicitly. Lifting $\alpha\in H^{k-n}(B)$ to $H^k(E, E_0)$ by the Thom isomorphism $\Phi:\alpha\mapsto p^\ast\alpha\smile u$ and then applying the first morphism $j^\ast$ of the upper row yields

$$j^\ast\Phi(\alpha)=j^\ast(p^\ast\alpha\smile u)=p^\ast\alpha\smile j^\ast u$$

Here the second equality uses the fact that $j^\ast:H^\ast(E, E_0)\rightarrow H^\ast(E)$ is an $H^\ast(E)$-module homomorphism, which is intuitively clear since $p^\ast\alpha$ already lives in $H^\ast(E)$. It remains to bring this back down through the vertical identification $H^k(E)\cong H^k(B)$. This identification is given by the zero section $0:B\hookrightarrow E$ ($p\circ 0=\id$), so we get

$$0^\ast(p^\ast\alpha\smile j^\ast u)=0^\ast p^\ast\alpha\smile 0^\ast j^\ast u=\alpha\smile e(E)$$

([Definition 3](#def3){: data-lid="tpvtf" }) Similarly, the second map $H^k(D(E))=H^k(B)\rightarrow H^k(S(E))$ is the restriction, namely $\pi^\ast$, and the Gysin map $\pi_!$ is the connecting homomorphism $\delta$ transported via the Thom isomorphism $H^{k+1}(D(E), S(E))\cong H^{k-n+1}(B)$.
:::

The third morphism $\pi_!:H^k(S(E))\rightarrow H^{k-n+1}(B)$ is somewhat special. The natural morphism that a continuous map $\pi:S(E)\rightarrow B$ induces on cohomology is usually the pullback $\pi^\ast:H^\ast(B)\rightarrow H^\ast(S(E))$, which goes in the direction opposite to $\pi$ and preserves degree. By contrast, $\pi_!$ goes in the same direction as $\pi$ and lowers degree by $(n-1)$. A morphism of this kind, which goes against the direction a continuous function would be expected to induce, is conventionally called a *wrong way map* and denoted with the subscript $!$.

The intuition for this morphism comes from reversing [Theorem 2](#thm2){: data-lid="ucgpa" }. The Thom isomorphism $\alpha\mapsto p^\ast\alpha\smile u$ is a lift in the fiber direction. It copies the base class $\alpha$ to each point of the fiber via $p^\ast\alpha$ and then multiplies by the fiber-direction class $u$ to raise the degree. We can think of $\pi_!$ as its inverse. If we view a class on $S(E)$ as having a base component and a fiber component, then $\pi_!$ integrates out the fiber component along each fiber $S^{n-1}$ and returns the remaining base class unchanged, so the degree drops by the fiber dimension $n-1$. The rigorous statement of this property is the *projection formula*

$$\pi_!(\pi^\ast\alpha\smile\beta)=\alpha\smile\pi_!\beta,\qquad \alpha\in H^\ast(B), \quad\beta\in H^\ast(S(E))$$

To see the Gysin sequence in use, consider again the tangent bundle $TS^2$ of $S^2$. The map in the sequence

$${\smile}e:H^0(S^2)\rightarrow H^2(S^2)$$

is the $\times 2$ map, and its cokernel $\mathbb{Z}/2$ appears as torsion in $H^2$ of the sphere bundle $S(TS^2)$. Had we started with the trivial bundle $E$ over $S^2$, this part would have been $\mathbb{Z}$. This torsion is thus the trace of the Euler class pushing the sphere bundle away from the product.

We now use this to define the Chern classes. The key fact is that if $k<n-1$, then

$$H^{k-n}(B)=H^{k-n+1}(B)=0$$

so $\pi^\ast:H^k(B)\rightarrow H^k(S(E))$ is an isomorphism. That is, the cohomology of the sphere bundle agrees with that of the base in low degrees, and beyond that range the Euler class makes a contribution in addition to what comes from the base.

From now on, let $E\rightarrow B$ be a *complex* rank $n$ vector bundle, and consider the deleted total space $E_0=E\setminus 0(B)$ as before. A point of $E_0$ is a pair consisting of a point $x\in B$ of the base and a *nonzero* vector $v\in E_x$ in the fiber $E_x$ of $E$ over it. We define the *tautological bundle* $\pi_0^\ast E$ over $E_0$ to be the pullback of the vector bundle $E\rightarrow B$ along the projection $\pi_0:E_0\rightarrow B$. Its fiber at each point $(x,v)\in E_0$ is $(\pi_0^\ast E)_{(x,v)}= E_x$. Thus $v$ is itself an element of the fiber at $(x,v)$, and since it is nonzero, it spans a 1-dimensional subspace $\langle v\rangle$ there. These lines, one at each point of $E_0$, form a line bundle $L\rightarrow E_0$ inside $\pi_0^\ast E$, and we can consider the quotient $(\pi_0^\ast E)/L\rightarrow E_0$. This is a canonical complex bundle of rank $(n-1)$ over $E_0$ whose fiber at $(x,v)$ is $E_x/\langle v\rangle$. If each fiber is given a Hermitian inner product, it is also realized as the orthogonal complement $v^\perp\subseteq E_x$ of $v$. ([\[Linear Algebra\] §Complex Inner Product Spaces, ⁋Proposition 4](/en/math/linear_algebra/complex_inner_product_spaces#prop4){: data-lid="hb22d" }) Since the two realizations are canonically isomorphic, we will write $L^\perp$ for this rank $(n-1)$ bundle.

Let $E_\mathbb{R}$ denote $E$ viewed as an (oriented) real vector bundle. Since $E$ has complex dimension $n$, $E_\mathbb{R}$ has real dimension $2n$. As $E_0$ is homotopy equivalent to the sphere bundle $S(E_{\mathbb{R}})$ of $E_{\mathbb{R}}$, [Theorem 5](#thm5){: data-lid="c70pi" } gives the exact sequence

$$\cdots\rightarrow H^{k-2n}(B)\xrightarrow{\ {\smile}e\ }H^k(B)\xrightarrow{\ \pi_0^\ast\ }H^k(E_0)\rightarrow H^{k-2n+1}(B)\rightarrow\cdots$$

As above, if $k\leq 2n-2$, then the outer terms $H^{k-2n}(B)$ and $H^{k-2n+1}(B)$ both have negative degree and hence are $0$, so $\pi_0^\ast:H^k(B)\rightarrow H^k(E_0)$ is an isomorphism.

::: Definition 6
For a complex rank $n$ vector bundle $E\rightarrow B$, we define the *Chern class* $c_i(E)\in H^{2i}(B;\mathbb{Z})$ by induction on the rank $n$ as follows.

First, we set $c_0(E)=1$, $c_i(E)=0$ for $i>n$, and

$$c_n(E)=e(E_{\mathbb{R}})\in H^{2n}(B;\mathbb{Z})$$

Now let $0<i<n$. The bundle $L^\perp$ above has rank $(n-1)$, so its Chern classes are already defined by the inductive hypothesis. Transporting them via the isomorphism $\pi_0^\ast:H^{2i}(B)\rightarrow H^{2i}(E_0)$, we define the $i$-th Chern class of $E$ to be the (unique) $c_i(E)\in H^{2i}(B)$ satisfying

$$\pi_0^\ast c_i(E)=c_i(L^\perp)$$

The sum $c(E)=1+c_1(E)+\cdots+c_n(E)\in H^\bullet(B;\mathbb{Z})$ of all these classes is called the *total Chern class*.
:::

As usual, the characteristic properties of Chern classes are as important as the definition.

::: Proposition 7
The Chern class satisfies the following.

1. (Naturality) For any $f:B'\rightarrow B$, we have $c(f^\ast E)=f^\ast c(E)$.
2. $c_0(E)=1$, and if $i>\rank_{\mathbb{C}}E$, then $c_i(E)=0$.
3. (Top degree) $c_n(E)=e(E_{\mathbb{R}})$, and hence if $E$ has a nonzero section then $c_n(E)=0$.
:::

::: Proof
The second and third conditions follow immediately from the definition, using the third condition of [Proposition 4](#prop4){: data-lid="vx48s" } for the vanishing of $c_n=e(E_{\mathbb{R}})$.

We prove the first condition by induction on $n$. The naturality of $c_n$ follows from that of the Euler class. (First condition of [Proposition 4](#prop4){: data-lid="j4k6t" }) For $0<i<n$, $f$ induces a bundle map $E_0'\rightarrow E_0$ compatible with the deleted spaces, the complement bundles, and the entire Gysin sequence, and over it $f^\ast(L^\perp)\cong(f^\ast L)^\perp$. The naturality of $c_i$ then follows from the inductive hypothesis and the naturality of $\pi_0^\ast$.
:::

Thus Chern classes satisfy axiomatic properties similar to those of Stiefel-Whitney classes. ([§Stiefel-Whitney Characteristic Classes, ⁋Definition 5](/en/math/algebraic_topology/stiefel_whitney_classes#def5){: data-lid="d4x9w" }) To show the existence of Stiefel-Whitney classes, we pulled back cohomology classes of the real infinite Grassmannian $\Gr(k,\mathbb{R}^\infty)$ to the original space and showed that they satisfy the axioms. A similar construction is possible for Chern classes.

::: Example 8
As the complex analogue of the real tautological line bundle in [§Stiefel-Whitney Characteristic Classes, ⁋Example 3](/en/math/algebraic_topology/stiefel_whitney_classes#ex3){: data-lid="blesd" }, consider the tautological complex line bundle $\gamma$ over $\CP^\infty=\Gr(1,\mathbb{C}^\infty)$. The sphere bundle of $\gamma$ is the unit sphere $S^\infty$ in $\mathbb{C}^\infty$, which is contractible,[^1] so $H^k(S^\infty)=0$ for all $k>0$. By [Theorem 5](#thm5){: data-lid="xoj3o" }, we therefore have $H^1(\CP^\infty)=0$, and the map

$${\smile}c_1(\gamma):H^{k-2}(\CP^\infty)\rightarrow H^k(\CP^\infty)$$

is an isomorphism for $k\geq 2$. Starting from $H^0(\CP^\infty)=\mathbb{Z}$, we find that $c_1(\gamma)$ is a generator of $H^2(\CP^\infty;\mathbb{Z})\cong\mathbb{Z}$, and that

$$H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[c_1(\gamma)]$$

Just as we saw for real bundles in [§Stiefel-Whitney Characteristic Classes, §§Grassmannians](/en/math/algebraic_topology/stiefel_whitney_classes#grassmannians){: data-lid="eev15" }, this $\gamma$ is the *universal family* of complex line bundles. That is, every complex line bundle arises uniquely as a pullback of $\gamma$, so the first Chern class gives a one-to-one correspondence

$$\{\text{complex line bundles over }B\}/\cong\ \xrightarrow{\ c_1\ }\ H^2(B;\mathbb{Z})$$

which is a group isomorphism sending tensor products to sums. Thus all information about a complex line bundle is contained in $c_1$ alone.
:::

More generally, the complex Grassmannian $\Gr(k,\mathbb{C}^\infty)$ takes the place of the real Grassmannian, and its cohomology ring

$$H^\bullet(\Gr(k,\mathbb{C}^\infty);\mathbb{Z})=\mathbb{Z}[c_1,\ldots,c_k]$$

is the polynomial ring generated by the Chern classes of the universal bundle. We will return to this kind of computation before long.

Since Stiefel-Whitney classes satisfy the Whitney sum formula, it is natural to expect the same formula for Chern classes. The key step in the proof is [§Projective Bundles and the Leray–Hirsch Theorem, ⁋Theorem 5](/en/math/algebraic_topology/projective_bundles#thm5){: data-lid="d5jyq" }. What we have developed so far is already enough to prove that theorem, but we postpone it to the next post solely for the sake of exposition.

::: Theorem 9 (Whitney sum formula)
For two complex vector bundles $E,E'\rightarrow B$ over a paracompact base space $B$, we have

$$c(E\oplus E')=c(E)\smile c(E')$$

That is, for every $k$,

$$c_k(E\oplus E')=\sum_{i+j=k}c_i(E)\smile c_j(E')$$
:::

::: Proof
By [§Projective Bundles and the Leray–Hirsch Theorem, ⁋Theorem 5](/en/math/algebraic_topology/projective_bundles#thm5){: data-lid="p0esh" }, there exists a continuous map $\rho:F(E)\rightarrow B$ such that the pullback $\rho^\ast:H^\bullet(B)\hookrightarrow H^\bullet(F(E))$ is injective and $\rho^\ast E$ splits as a Whitney sum $L_1\oplus\cdots\oplus L_n$ of complex line bundles. By naturality and the injectivity of $\rho^\ast$, it suffices to prove the formula when every bundle is a sum of line bundles.

It is therefore enough to show that

$$c(L_1\oplus\cdots\oplus L_n)=\prod_{i=1}^n\bigl(1+c_1(L_i)\bigr)$$

for a sum of line bundles. The key is the pair of identities

$$c_1(L\oplus L')=c_1(L)+c_1(L'),\qquad c_2(L\oplus L')=c_1(L)\smile c_1(L')$$

for two line bundles $L,L'$. The second holds immediately over an arbitrary base. Indeed, by [Definition 6](#def6){: data-lid="n2cbu" }, the top class of a rank $2$ bundle is

$$c_2(L\oplus L')=e\bigl((L\oplus L')_{\mathbb{R}}\bigr)$$

and by the second result of [Proposition 4](#prop4){: data-lid="88k6n" }, this equals $e(L_{\mathbb{R}})\smile e(L'_{\mathbb{R}})=c_1(L)\smile c_1(L')$.

For the first identity, we begin by showing that

$$c(E\oplus\varepsilon^1)=c(E)$$

for any rank $n$ complex vector bundle $E$ and the trivial line bundle $\varepsilon^1$. Let $E'=E\oplus\varepsilon^1$. The section $s(x)=(0,1)$, which is constantly $1$ in the trivial component, is nowhere $0$, so it gives a section $s:B\rightarrow E'_0$ with $\pi_0\circ s=\id$. At each point, the orthogonal complement of $(0,1)$ is precisely the fiber of $E$, so $s^\ast(E'^\perp)\cong E$. Hence, for $0<i\leq n$, applying $s^\ast$ to the formula $\pi_0^\ast c_i(E')=c_i(E'^\perp)$ from [Definition 6](#def6){: data-lid="fy0xo" } and using the naturality in [Proposition 7](#prop7){: data-lid="37vfh" }, we obtain

$$c_i(E')=s^\ast\pi_0^\ast c_i(E')=s^\ast c_i(E'^\perp)=c_i(s^\ast E'^\perp)=c_i(E)$$

The top class $c_{n+1}(E')=e(E'_{\mathbb{R}})$ is $0$ by (3) of [Proposition 4](#prop4){: data-lid="n35pd" }, since there is a section that is nowhere $0$, and this agrees with $c_{n+1}(E)=0$.

Now, as we saw in [Example 8](#ex8){: data-lid="yvcgd" }, $\gamma$ is the universal family of complex line bundles. Hence two line bundles $L,L'$ over an arbitrary base $B$ are the pullbacks $f_1^\ast\gamma$, $f_2^\ast\gamma$ along maps $f_1,f_2:B\rightarrow\CP^\infty$ of the base. Setting

$$f=(f_1, f_2): B\rightarrow \CP^\infty\times\CP^\infty$$

we obtain the following commutative diagram of base spaces

{% diagram Math/Algebraic_Topology/Characteristic_Classes-2.svg width="20.73em" alt="Decomposition of classifying maps" %}

By the first result of [Proposition 7](#prop7){: data-lid="980z9" }, proving the identity for $L, L'$ over $B$

$$c_1(L\oplus L')=c_1(L)+c_1(L')$$

that is,

$$c_1(f^\ast(\pi_1^\ast\gamma \oplus \pi_2^\ast\gamma))=c_1(f_1^\ast\gamma)+c_1(f_2^\ast\gamma)$$

therefore amounts to proving

$$c_1(\pi_1^\ast\gamma\oplus \pi_2^\ast\gamma)=c_1(\pi_1^\ast\gamma)+c_1(\pi_2^\ast\gamma)$$

In other words, it suffices to prove the formula for the two line bundles $L_1=\pi_1^\ast\gamma$, $L_2=\pi_2^\ast\gamma$ over $\CP^\infty\times\CP^\infty$.

To this end, note first that [§Cohomology, ⁋Corollary 10](/en/math/algebraic_topology/cohomology#cor10){: data-lid="cmqc8" } and [§Cohomology, ⁋Theorem 5](/en/math/algebraic_topology/cohomology#thm5){: data-lid="5b4q5" } give

$$H^2(\CP^\infty\times\CP^\infty;\mathbb{Z})\cong H^2(\CP^\infty;\mathbb{Z})\oplus H^2(\CP^\infty;\mathbb{Z})$$

The restriction maps $j_1^\ast$, $j_2^\ast$ along the inclusions $j_1:z\mapsto(z,q)$, $j_2:z\mapsto(q,z)$ read off the respective components. We showed above that the desired formula holds for trivial line bundles, and $j_1^\ast L_2$ and $j_2^\ast L_1$ are trivial, so

$$j_1^\ast c_1(L_1\oplus L_2)=c_1(\gamma\oplus\varepsilon^1)=c_1(\gamma)=j_1^\ast\bigl(c_1(L_1)+c_1(L_2)\bigr)$$

and similarly for $j_2^\ast$. Therefore

$$c_1(L_1\oplus L_2)=c_1(L_1)+c_1(L_2)$$

and, as explained above, naturality extends this to arbitrary $L,L'$.

Once we have the sum formula for an arbitrary vector bundle and a line bundle, we can argue by induction. For $X=(\CP^\infty)^n$ and the projections $\pi_i:X\rightarrow\CP^\infty$, let $L_i=\pi_i^\ast\gamma$ and $x_i=c_1(L_i)$. One can compute that $H^\bullet(X;\mathbb{Z})=\mathbb{Z}[x_1,\ldots,x_n]$, and by the same argument as above it suffices to prove the formula over this space. Consider the inclusion $\iota_j:(\CP^\infty)^{n-1}\rightarrow X$ obtained by fixing the $j$-th coordinate at an arbitrary point. Since $\iota_j^\ast L_j$ is trivial, we have $\iota_j^\ast x_j=0$. Combining the identity $c(E\oplus\varepsilon^1)=c(E)$ shown above with the inductive hypothesis for $n-1$, we obtain

$$\iota_j^\ast\left(c(L_1\oplus\cdots\oplus L_n)-\prod_{i=1}^n(1+x_i)\right)=0$$

Since $\iota_j^\ast$ leaves the remaining $x_i$ unchanged, its kernel is the ideal $(x_j)$, so the difference inside $\iota_j^\ast$ must be a multiple of $x_j$. The same argument applies to every $j$, so this difference is a multiple of $x_1\cdots x_n$, and in view of the rank of $L_1\oplus\cdots L_n$, it must be exactly an integer multiple of $x_1\cdots x_n$. In the top degree, however, $c(L_1\oplus\cdots \oplus L_n)$ must equal the Euler class, which is $x_1\cdots x_n$, and expanding the product on the right shows that this integer is $0$. That is, $c(L_1\oplus\cdots\oplus L_n)=\prod_{i=1}^n(1+x_i)$.
:::

We said earlier that Chern classes can distinguish a complex vector bundle $E$ from its conjugate $\bar{E}$, that is, the bundle with the same underlying real bundle but with scalar multiplication twisted by $z\cdot v=\bar{z}v$. We can now make this claim precise.

::: Proposition 10
Let $E\rightarrow B$ be a complex vector bundle and $\bar{E}$ its conjugate. Then for all $i$,

$$c_i(\bar{E})=(-1)^ic_i(E)$$
:::
::: Proof
Consider first the case of a line bundle $L$. By [Definition 6](#def6){: data-lid="og5oh" }, $c_1(L)=e(L_{\mathbb{R}})$, and $L$ and $\bar{L}$ have the same underlying real bundle but opposite standard orientations. Indeed, for a nonzero vector $v$ in the fiber, the standard orientation of $L$ is given by the ordered basis $(v,iv)$. In $\bar{L}$, on the other hand, $i$ sends $v$ to $-iv$, so the standard orientation is given by $(v,-iv)$, and the change of basis between the two has determinant $-1$. Therefore, by (5) of [Proposition 4](#prop4){: data-lid="3yqkg" }, $c_1(\bar{L})=-c_1(L)$.

The general case follows from the splitting principle, just as in the proof above.
:::

For instance, for the tautological bundle $\gamma$ of [Example 8](#ex8){: data-lid="uf9ox" }, $c_1(\gamma)$ is a generator of $H^2(\CP^\infty;\mathbb{Z})\cong\mathbb{Z}$, so $c_1(\bar{\gamma})=-c_1(\gamma)\neq c_1(\gamma)$, and therefore $\gamma\not\cong\bar{\gamma}$. Of course, this method has its limits. If the odd Chern classes of a bundle are all $2$-torsion or $0$, Chern classes alone cannot distinguish it from its conjugate. Still, this shows that Chern classes carry richer information than the real bundle does.

Since all our examples so far have been line bundles, let us look at one that shows how [Theorem 9](#thm9){: data-lid="jqjbq" } is used in actual computations with bundles of higher rank.

::: Example 11
We compute the total Chern class of the tangent bundle of the finite-dimensional complex projective space $\CP^n=\Gr(1,\mathbb{C}^{n+1})$.

We begin with the tautological line bundle $\gamma\subseteq\CP^n\times\mathbb{C}^{n+1}$ over this space. This is the restriction of the universal line bundle $\gamma$ of [Example 8](#ex8){: data-lid="orko4" } along $\CP^n\hookrightarrow\CP^\infty$, and since the cell structure has cells only in even dimensions, the restriction $H^k(\CP^\infty;\mathbb{Z})\rightarrow H^k(\CP^n;\mathbb{Z})$ is an isomorphism for $k\leq 2n$. Therefore, setting $\x=c_1(\bar{\gamma})=-c_1(\gamma)$ as in [Proposition 10](#prop10){: data-lid="3550c" }, we have

$$H^\bullet(\CP^n;\mathbb{Z})=\mathbb{Z}[\x]/(\x^{n+1})$$

Now consider the tangent bundle. A point $\ell\in\CP^n$ is a line $\ell\subseteq\mathbb{C}^{n+1}$, and once we fix a Hermitian inner product, each line near $\ell$ is uniquely represented as the graph of a linear map $\ell\rightarrow\ell^\perp$. Thus, writing $\Hom$ for the bundle of fiberwise $\mathbb{C}$-linear maps, we have

$$T\CP^n\cong\Hom(\gamma,\gamma^\perp)$$

Taking the Whitney sum with the trivial line bundle $\Hom(\gamma,\gamma)$ gives

$$T\CP^n\oplus\Hom(\gamma,\gamma)\cong\Hom(\gamma,\gamma^\perp\oplus\gamma)\cong\Hom(\gamma,\varepsilon^{n+1})\cong\Hom(\gamma,\varepsilon^1)^{\oplus(n+1)}$$

where $\varepsilon^{n+1}$ is the rank $n+1$ trivial bundle. Identifying $\Hom(\gamma, \varepsilon^1)$ on the right-hand side with $\overline{\gamma}$, we obtain from [Theorem 9](#thm9){: data-lid="4aidv" }

$$c(T\CP^n)=c\bigl(T\CP^n\oplus\Hom(\gamma,\gamma)\bigr)=c(\bar{\gamma})^{n+1}=(1+\x)^{n+1}$$

Since $H^\bullet(\CP^n)=\mathbb{Z}[\x]/(\x^{n+1})$, expanding this gives

$$c(T\CP^n)=(n+1)\x^n+\cdots +1$$
:::

## Pontryagin Classes

Chern classes also give rise to invariants of real vector bundles with $\mathbb{Z}$-coefficients.

::: Definition 12
For a real vector bundle $E\rightarrow B$, the *Pontryagin class* $p_i(E)\in H^{4i}(B;\mathbb{Z})$ is defined in terms of the Chern classes of the complexification $E\otimes_{\mathbb{R}}\mathbb{C}$ by

$$p_i(E)=(-1)^i c_{2i}(E\otimes_{\mathbb{R}}\mathbb{C})$$
:::

The complexification $E\otimes_{\mathbb{R}}\mathbb{C}$ is isomorphic to its conjugate $\overline{E\otimes\mathbb{C}}$ via $v\otimes z\mapsto v\otimes\bar{z}$. By [Proposition 10](#prop10){: data-lid="1gczf" }, we then have $c_{2i+1}(E\otimes\mathbb{C})=-c_{2i+1}(E\otimes\mathbb{C})$. That is, the odd Chern classes are all $2$-torsion ($2c_{2i+1}=0$) and carry essentially no meaningful information. For this reason, we define the $i$-th class using only the even Chern classes (with signs). Since the degree of a Chern class is twice its index, the Pontryagin class $p_i$ lives in $H^{4i}(B;\mathbb{Z})$. Intuitively, Pontryagin classes do with $\mathbb{Z}$-coefficients what Stiefel-Whitney classes did over $\mathbb{Z}/2$ (without passing to complex vector bundles), and they do for real vector bundles what Chern classes did for complex ones.

The basic properties also carry over from Chern classes via complexification. We write the total Pontryagin class as $p(E)=1+p_1(E)+p_2(E)+\cdots$.

::: Proposition 13
For real vector bundles $E,F\rightarrow B$, the following hold.

1. (Naturality) For any $f:B'\rightarrow B$, $p(f^\ast E)=f^\ast p(E)$.
2. (Whitney) $2\bigl(p(E\oplus F)-p(E)\smile p(F)\bigr)=0$. In particular, if $H^\bullet(B;\mathbb{Z})$ has no $2$-torsion, then $p(E\oplus F)=p(E)\smile p(F)$.
3. For a complex vector bundle $E$, $E_{\mathbb{R}}\otimes_{\mathbb{R}}\mathbb{C}\cong E\oplus\bar{E}$, and therefore $p_i(E_{\mathbb{R}})$ is a polynomial in the Chern classes of $E$. For instance, $p_1(E_{\mathbb{R}})=c_1(E)^2-2c_2(E)$.
:::
::: Proof
(1) is immediate, since complexification commutes with pullbacks and Chern classes are natural by [Proposition 7](#prop7){: data-lid="36fag" }. For (2), we apply [Theorem 9](#thm9){: data-lid="wciyz" } to $(E\oplus F)\otimes\mathbb{C}\cong(E\otimes\mathbb{C})\oplus(F\otimes\mathbb{C})$. As observed below [Definition 12](#def12){: data-lid="yz9y7" }, the odd Chern classes are all $2$-torsion, so the terms involving them vanish upon multiplication by $2$, and the remaining even terms give $p(E)\smile p(F)$.

Only (3) requires a small computation. When we complexify $E_{\mathbb{R}}$ to $E_{\mathbb{R}}\otimes\mathbb{C}$, the complex structure of $E$ appears as $J\in \End(E_{\mathbb{R}})$. Extending $J$ $\mathbb{C}$-linearly, its decomposition into $\pm i$ eigenspaces gives $E_{\mathbb{R}}\otimes\mathbb{C}\cong E\oplus\bar{E}$. By [Theorem 9](#thm9){: data-lid="em16x" } and [Proposition 10](#prop10){: data-lid="82co8" }, we have $c_2(E_{\mathbb{R}}\otimes\mathbb{C})=c_2(E\oplus\bar{E})=2c_2(E)-c_1(E)^2$, and translating this into the Pontryagin class gives the desired result.
:::

---

**References**

**[MS]** J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Annals of Mathematics Studies 76, Princeton University Press, 1974.  
**[BT]** R. Bott and L. W. Tu, *Differential Forms in Algebraic Topology*, Springer, 1982.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.

---
[^1]: View $S^\infty$ as the unit sphere in $\mathbb{C}^\infty=\bigcup_n\mathbb{C}^n$. Let $T(x_1,x_2,\ldots)=(0,x_1,x_2,\ldots)$ be the shift morphism, and consider the two straight-line homotopies $x\mapsto\bigl((1-t)x+tT(x)\bigr)/\lvert(1-t)x+tT(x)\rvert$ and $x\mapsto\bigl((1-t)T(x)+te_1\bigr)/\lvert(1-t)T(x)+te_1\rvert$, with vectors normalized by $v\mapsto v/\lvert v\rvert$. The first connects the identity map to $T$, and the second connects $T$ to the constant map $x\mapsto e_1=(1,0,\ldots)$. Neither denominator is ever $0$. In the first, the coordinates of $x$ and $T(x)$ are offset by one position, so $(1-t)x+tT(x)=0$ forces $x=0$. In the second, the first coordinate of the sum is $t$, so the sum can be $0$ only if $t=0$, in which case $T(x)=0$, that is, $x=0$. Concatenating the two homotopies contracts $S^\infty$ to a point.
