---
title: "Dimension"
description: "We define the dimension of a scheme as its Krull dimension and relate it to dimension in commutative algebra. We also discuss properties of finite and integral morphisms."
excerpt: "The dimension of a scheme and the Noether normalization lemma"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/dimension
sidebar: 
    nav: "scheme_theory-en"

date: 2025-03-14
weight: 13
translated_at: 2026-09-06T11:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-29T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Dimension of Schemes

We now define the dimension of a scheme.

::: Definition 1
The *dimension* of a scheme $X$ is defined as the Krull dimension of the topological space $X$. ([\[Topology\] §Dimension, ⁋Definition 10](/en/math/topology/dimension#def10){: data-lid="r0l46" })
:::

By the Galois correspondence in [§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="b58df" }, the dimension of $\Spec A$ as a scheme equals the dimension of $A$ as a ring. ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 1](/en/math/commutative_algebra/Krull_dimension#def1){: data-lid="7aevr" }) Moreover, one can show from the definition that $\Spec A$ and $\Spec A/\mathfrak{N}(A)$ are homeomorphic, so $\dim A=\dim A/\mathfrak{N}(A)$. In other words, reducedness does not affect the dimension. 

The following holds for the same reason as [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="h5f9o" }.

::: Proposition 2
For any scheme $X$ and integer $n\geq 0$, we have $\dim X=n$ if and only if $X$ admits an affine open covering $(U_i)$ such that $\dim U_i\leq n$ for all $U_i$, with equality for at least one $i$. 
:::
::: Proof
Given any chain of irreducible closed subsets of $X$

$$Y_0\subsetneq Y_1\subsetneq\cdots\subsetneq Y_r$$

the generic point $\eta_0$ of the smallest term $Y_0$ is a point of $X$, so it lies in some member $U_i$ of the covering $(U_i)$. Then every term of the chain meets $U_i$, so under the inclusion-preserving bijection in [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="8z7ln" } the chain corresponds to a chain of the same length in $U_i$. Conversely, any chain in $U_i$ lifts to $X$ by taking closures, so $\dim X\geq\dim U_i$. Therefore $\dim X=\sup_i\dim U_i$, which is equivalent to the condition of the proposition.
:::

What the proof actually shows is that $\dim X=\sup_i\dim U_i$, and unless $\dim X$ is assumed to be finite, there may be no $i$ for which equality holds. For example, $X=\coprod_{d\geq 0}\mathbb{A}^d_\mathbb{K}$ is infinite-dimensional, but each affine open subset meets only finitely many components and is therefore finite-dimensional.

We saw in [§Properties of Scheme Morphisms, ⁋Proposition 15](/en/math/scheme_theory/properties_of_scheme_morphisms#prop15){: data-lid="bue64" } that a finite morphism is an integral morphism of finite type, and in [§Fiber Products, ⁋Proposition 15](/en/math/scheme_theory/fiber_products#prop15){: data-lid="j0mec" } that any finite morphism is quasi-finite. In general, however, there are integral morphisms that are not of finite type, so we cannot yet say anything about the fibers of an integral morphism.

::: Example 3
Consider the algebraic closure $\overline{\mathbb{Q}}$ of $\mathbb{Q}$. Every element of $\overline{\mathbb{Q}}$ is algebraic, hence integral, over $\mathbb{Q}$, so $\mathbb{Q} \rightarrow \overline{\mathbb{Q}}$ is an integral extension and the scheme morphism $\varphi:\Spec \overline{\mathbb{Q}} \rightarrow \Spec \mathbb{Q}$ is an integral morphism.

Base-changing $\varphi$ along $\Spec\overline{\mathbb{Q}}\rightarrow\Spec\mathbb{Q}$, we obtain the pullback diagram

{% diagram Math/Scheme_Theory/Dimension_Schemes-1.svg width="13.71em" alt="pullback" %}

where the left vertical map

$$\Spec(\overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}})\rightarrow \Spec \overline{\mathbb{Q}}$$

is also integral by [§Fiber Products, ⁋Proposition 16](/en/math/scheme_theory/fiber_products#prop16){: data-lid="vtlgc" }. 

To examine this map, we look at the ring homomorphism $\overline{\mathbb{Q}}\rightarrow \overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}}$. A section of the scheme morphism above is the same thing as a retraction of this homomorphism, and any $\sigma\in\Gal(\overline{\mathbb{Q}}/\mathbb{Q})$ gives one, namely the surjective ring homomorphism

$$\overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}}\rightarrow\overline{\mathbb{Q}},\qquad a\otimes b\mapsto a\sigma(b)$$

The kernel $\mathfrak{p}_\sigma$ of this ring homomorphism is a maximal ideal and hence defines a point of $\Spec(\overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}})$. If $\sigma\neq\tau$, choose $b\in\overline{\mathbb{Q}}$ such that $\sigma(b)\neq\tau(b)$. Then $1\otimes b-\sigma(b)\otimes 1$ lies in $\mathfrak{p}_\sigma$ but not in $\mathfrak{p}_\tau$, so $\mathfrak{p}_\sigma\neq\mathfrak{p}_\tau$. Therefore $\Spec(\overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}})$ has at least as many points as $\Gal(\overline{\mathbb{Q}}/\mathbb{Q})$ has elements, that is, infinitely many, and $\Spec(\overline{\mathbb{Q}}\otimes_\mathbb{Q}\overline{\mathbb{Q}})\rightarrow\Spec\overline{\mathbb{Q}}$ is not quasi-finite, hence not finite.
:::

For a simpler example, consider $\Spec \mathbb{C}\rightarrow \Spec \mathbb{R}$. Since $\mathbb{R}$ and $\mathbb{C}$ are both fields, $\Spec\mathbb{C}$ and $\Spec\mathbb{R}$ each consist of a single point, so this is just the trivial map from a point to a point. However, if we pull it back along $\Spec \mathbb{C}\rightarrow \Spec \mathbb{R}$ to form a map

$$\Spec(\mathbb{C}\otimes_\mathbb{R} \mathbb{C}) \rightarrow \Spec \mathbb{C}$$

similar to the one in the example above, then $\mathbb{C}\otimes_\mathbb{R}\mathbb{C}$ is no longer a field. Indeed, since $\Spec\mathbb{C}=\Spec\mathbb{R}[\x]/(\x^2+1)$, we have 

$$\mathbb{C}\otimes_\mathbb{R} \mathbb{C}\cong \mathbb{C}\otimes_\mathbb{R} \frac{\mathbb{R}[\x]}{(\x^2+1)}\cong \frac{\mathbb{C}[\x]}{(\x^2+1)}$$

and over $\mathbb{C}$ the polynomial $\x^2+1$ factors into linear polynomials as $\x^2+1=(\x-i)(\x+i)$. Since $(\x-i)$ and $(\x+i)$ are comaximal, by [\[Ring Theory\] §Chinese Remainder Theorem, ⁋Proposition 6](/en/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="8e4bd" } we have 

$$\frac{\mathbb{C}[\x]}{((\x-i)(\x+i))}\cong\frac{\mathbb{C}[\x]}{(\x-i)}\times\frac{\mathbb{C}[\x]}{(\x+i)}\cong\mathbb{C}\times\mathbb{C}$$

In terms of the Galois groups of the example above, this happens because the two factors $\mathbb{C}[\x]/(\x-i)$ and $\mathbb{C}[\x]/(\x+i)$ of the decomposition correspond precisely to the automorphisms $\mathbb{C}\rightarrow \mathbb{C}$ fixing $\mathbb{R}$, that is, to the two elements of $\Gal(\mathbb{C}/\mathbb{R})$. The same thing happens for $\mathbb{Q}\rightarrow \overline{\mathbb{Q}}$ in [Example 3](#ex3){: data-lid="6kaq6" }. The only difference is that $\Gal(\overline{\mathbb{Q}}/\mathbb{Q})$ is infinite, so the fiber has infinitely many points rather than two. 

Nevertheless, this example hints at some kind of finiteness for the fibers of an integral morphism. For instance, $\Gal(\overline{\mathbb{Q}}/\mathbb{Q})$ is a profinite group ([\[Field Theory\] §Properties of Galois Groups, ⁋Proposition 5](/en/math/field_theory/properties_of_galois_extensions#prop5){: data-lid="bqbsr" }), so it is $0$-dimensional. The analogous statement holds for any integral morphism.

::: Proposition 4
Every non-empty fiber of an integral morphism $\varphi: X \rightarrow Y$ is $0$-dimensional. 
:::
::: Proof
By definition, the fiber over a point $y$ of $Y$ is the base change of $\varphi$ along the inclusion map $\Spec \kappa(y) \rightarrow Y$ of the residue field $\kappa(y)$ ([§Schemes, ⁋Definition 5](/en/math/scheme_theory/schemes#def5){: data-lid="djw3z" })

$$\varphi^{-1}(y)=X\times_Y\Spec \kappa(y)$$

and since integral morphisms are stable under base change ([§Fiber Products, ⁋Proposition 16](/en/math/scheme_theory/fiber_products#prop16){: data-lid="4ygbt" }),

$$\varphi^{-1}(y)=X\times_Y\Spec \kappa(y) \rightarrow \Spec \kappa(y)$$

is an integral morphism. Integral morphisms are affine by definition, so it suffices to show that $\dim \Spec B=\dim B=0$ for an integral morphism $\Spec B \rightarrow \Spec \kappa(y)$. That is, we must show that for any integral extension $\kappa(y) \rightarrow B$, there is no chain of prime ideals of $B$

$$\mathfrak{q}_1\subsetneq \mathfrak{q}_2$$

This follows from [\[Commutative Algebra\] §Integral Extensions and Ideals, ⁋Corollary 4](/en/math/commutative_algebra/lying_over_and_going_up#cor4){: data-lid="lhpo6" }. 
:::

Geometrically, this proposition says that no fiber of an integral morphism has positive dimension. 

[\[Commutative Algebra\] §Integral Extensions and Ideals, ⁋Corollary 4](/en/math/commutative_algebra/lying_over_and_going_up#cor4){: data-lid="69k4e" }, used in the proof above, holds for any integral extension $A\hookrightarrow B$. It shows that a strict chain of prime ideals of $B$ remains strict when contracted to $A$, so $\dim B\leq\dim A$. Conversely, by lying over and going up from [\[Commutative Algebra\] §Integral Extensions and Ideals, ⁋Proposition 1](/en/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="rlmvg" }, a chain of prime ideals of $A$ lifts to $B$, so $\dim A\leq\dim B$. This gives the following more general result.

::: Proposition 5
For any integral extension $\phi:A \hookrightarrow B$, we have

$$\dim\Spec A=\dim\Spec B$$

:::

In particular, if $A$ is an integral domain with normalization $\tilde{A}$, then the extension $A\hookrightarrow\tilde{A}$ is integral, so $\dim\Spec\tilde{A}=\dim\Spec A$ by [Proposition 5](#prop5){: data-lid="4tltr" }. Here, the normalization $\tilde{A}$ is the extension of $A$ that makes it integrally closed in its field of fractions $\Frac(A)$, that is, the extension obtained by adjoining to $A$ all elements of $\Frac(A)$ that are integral over $A$ ([\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="t1a2o" }). By definition, $A\subseteq\tilde{A}\subseteq\Frac(A)$, so $\Frac(\tilde{A})=\Frac(A)$; that is, normalization preserves the function field of $A$.

::: Example 6
We have just seen that normalization preserves the function field. Geometrically, when $A$ is the coordinate ring of an affine variety over $\mathbb{K}$, this means that the variety and its normalization are birational ([\[Algebraic Varieties\] §Rational Maps, ⁋Proposition 10](/en/math/algebraic_varieties/rational_maps#prop10){: data-lid="4cms5" }). That is, the normalization agrees with the original space outside a negligible locus. 

The normalization actually differs from the original space along the locus where $A$ is not integrally closed, namely the non-normal locus. This is contained in the singular locus, but the two are not equal in general. For example, the quadric cone $\mathbb{K}[\x,\y,\z]/(\x\y-\z^2)$ is a $2$-dimensional domain singular at the origin, but it is normal, so the normalization is the identity map and the singular point remains. For curves, however, that is, in dimension $1$, the normal local rings are precisely the regular local rings, so the non-normal locus coincides with the singular locus. As a typical example, consider the cusp in [\[Algebraic Varieties\] §Tangent Spaces and Smoothness, ⁋Example 7](/en/math/algebraic_varieties/tangent_spaces_and_smoothness#ex7){: data-lid="11crn" }:

$$A=\mathbb{K}[\x,\y]/(\y^2-\x^3)\cong\mathbb{K}[t^2,t^3]$$

Since $t=\y/\x$, the field of fractions of $A$ is $\Frac(A)=\mathbb{K}(t)$, and the element $t\in\Frac(A)$ is integral over $A$ because $t^2=\x\in A$. Therefore the extension obtained by adjoining $t$,

$$A[t]=\mathbb{K}[t^2,t^3,t]=\mathbb{K}[t]$$

is an integral extension of $A$. Since $A[t]$ is a UFD, it is integrally closed by [\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 9](/en/math/commutative_algebra/integral_extension#prop9){: data-lid="xm209" }, so it is precisely the normalization $\tilde{A}$. 

To see what this means geometrically, we examine the map of spaces induced by the integral extension $A\rightarrow A[t]$:

$$\Spec A[t]\rightarrow \Spec A$$

First consider the singular point of the curve $\Spec A$, namely the origin $\mathfrak{m}=(t^2,t^3)\in\Spec A$. The fiber of the map over this point is given by the pullback diagram

{% diagram Math/Scheme_Theory/Dimension_Schemes-2.svg width="17.46em" alt="cusp-fiber" %}

that is, by the scheme

$$\Spec(A[t]\otimes_A A/\mathfrak{m})=\Spec(A[t]/(t^2,t^3))=\Spec(A[t]/(t^2))$$

The fiber is thus a single point, but its scheme structure is non-reduced. The origin of $\Spec A$, on the other hand, is $\Spec A/\mathfrak{m}$, which is a reduced point because it is the spectrum of a field, so the fiber cannot be equal to this point. In contrast, on the open set $D(\x)$, the complement of the origin, $\x=t^2$ becomes invertible, so the ring now contains $t=t^3\cdot(t^2)^{-1}$. This gives

$$A[\x^{-1}]=\tilde{A}[\x^{-1}]$$

and the two schemes are identical away from the origin. 

{% diagram Math/Scheme_Theory/Dimension_Schemes-3.svg width="29.79em" alt="The normalization of the cusp" %}

To examine what happens at the origin more algebraically, let us look at the local rings. By definition, the preimage of the origin $\mathfrak{m}$ of $\Spec A$ is a prime ideal of $A[t]$ containing $\mathfrak{m}$, and the prime ideal containing $\mathfrak{m}A[t]=(t^2)$ is the radical $(t)$ of this ideal. One then verifies that the local ring of $A[t]$ at the origin $(t)$ is

$$A[t]_{(t)}=\mathbb{K}[t]_{(t)}$$

whereas the local ring of the original curve $\Spec A$ at the origin is

$$A_{\mathfrak{m}}=\mathbb{K}[t^2,t^3]_{(t^2, t^3)}$$

Comparing the two reveals algebraically what normalization does at the origin. Although $A_{\mathfrak{m}}$ is a $1$-dimensional local ring, its maximal ideal cannot be generated by a single element and requires both $t^2$ and $t^3$, so it is not a regular local ring ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="16qha" }). Indeed, $\mathfrak{m}/\mathfrak{m}^2$ is a $2$-dimensional vector space spanned by the images of $t^2$ and $t^3$. This is the same phenomenon as in [\[Algebraic Varieties\] §Tangent Spaces and Smoothness, ⁋Example 7](/en/math/algebraic_varieties/tangent_spaces_and_smoothness#ex7){: data-lid="v3ama" }, where the tangent space at the origin of the cusp was computed to be $2$-dimensional, greater than the dimension of the curve. By contrast, the local ring $A[t]_{(t)}=\mathbb{K}[t]_{(t)}$ of the normalization is a regular local ring whose maximal ideal is generated by the single element $t$. In other words, normalization straightens out the cusp by replacing the singular local ring $A_{\mathfrak{m}}$ with the regular local ring $A[t]_{(t)}$.
:::

The normalization of any integral scheme $X$ can be defined in the same way. Cover $X$ by affine opens $\Spec A_i$. Since $X$ is integral, it has a unique generic point $\xi$, which corresponds in each $\Spec A_i$ to the minimal prime $(0)$ of the domain $A_i$, and its stalk there is $\Frac(A_i)$. Since the stalk $\mathcal{O}_{X,\xi}$ does not depend on the affine open used to compute it, the $\Frac(A_i)$ all coincide with a single function field $K(X)$ ([§Properties of Scheme Morphisms, §§Rational Maps](/en/math/scheme_theory/properties_of_scheme_morphisms#rational-maps){: data-lid="7gsdk" }), and on each piece we can take the normalization $\tilde{A}_i$ of $A_i$ in $K(X)$. Since normalization commutes with localization ([\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 12](/en/math/commutative_algebra/integral_extension#prop12){: data-lid="qd8d8" }), the restrictions of the $\Spec\tilde{A}_i$ to the overlaps $\Spec A_i\cap\Spec A_j$ agree, so they glue to a single scheme $\tilde{X}$ and define the normalization morphism $\tilde{X}\rightarrow X$. This morphism is integral, since affine-locally it is given by the integral extensions $A_i\hookrightarrow\tilde{A}_i$. Moreover, $\dim\Spec\tilde{A}_i=\dim\Spec A_i$ on each piece by [Proposition 5](#prop5){: data-lid="bhqc2" }, so the proof of [Proposition 2](#prop2){: data-lid="qsq30" } gives $\dim\tilde{X}=\dim X$. 

We now define codimension.

::: Definition 7
For an irreducible subset $Y$ of a topological space $X$, the *codimension* $\codim_XY$ of $Y$ in $X$ is defined to be the supremum of the lengths of strictly descending chains of irreducible closed subsets of $X$ of the form

$$Z_n\supsetneq Z_{n-1}\supsetneq\cdots\supsetneq Z_0=\cl_X(Y)$$

:::

The codimension of a prime ideal $\mathfrak{p}$ of a ring $A$ is then equal to the codimension of the point $\mathfrak{p}$ in $\Spec A$ ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 2](/en/math/commutative_algebra/Krull_dimension#def2){: data-lid="vye3z" }).

::: Proposition 8
Let $Y$ be an irreducible closed subset of $X$ with generic point $\eta$. Then $\codim_X Y=\dim \mathcal{O}_{X,\eta}$.
:::
::: Proof
Since $\eta$ is the generic point of $Y$, we have $\codim_XY=\codim_X\{\eta\}$ by definition. Choose an affine open neighborhood $U\cong\Spec A$ of $\eta$, and let $\mathfrak{p}_\eta\in \Spec A$ be the point corresponding to $\eta\in U$ under this isomorphism. By [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="22oot" }, the irreducible closed subsets of $X$ that meet $U$ are in one-to-one correspondence with the irreducible closed subsets of $U$, so $\codim_X\{\eta\}=\codim_U \mathfrak{p}_\eta$. The desired result now follows from [§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="u5hgu" }. 
:::

More generally, after defining codimension in [\[Commutative Algebra\] §Krull Dimension, ⁋Definition 2](/en/math/commutative_algebra/Krull_dimension#def2){: data-lid="j5g6p" }, we proved the inequality

$$\dim \mathfrak{a}+\codim \mathfrak{a}\leq \dim A$$

If we replace [\[Commutative Algebra\] §Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="xn7ku" } in that proof by [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="ipfh6" }, we obtain the inequality

$$\dim Y+\codim_XY\leq \dim X$$

for a scheme $X$ and an irreducible closed subset $Y$ of $X$. As before, equality does not hold in general. 

## Noether Normalization

We now prove the following important result.

::: Theorem 9 (Noether normalization lemma)
Let $\mathbb{K}$ be a field and $A$ a finitely generated $\mathbb{K}$-algebra. If $A$ is an integral domain and 

$$\trdeg_\mathbb{K}\Frac(A)=n$$

then there exist algebraically independent elements $x_1,\ldots, x_n$ of $A$ such that $A$ is a finite $\mathbb{K}[x_1,\ldots, x_n]$-module. 
:::
::: Proof
Since $A$ is a finitely generated $\mathbb{K}$-algebra, we can write

$$A=\mathbb{K}[y_1,\ldots, y_m]/\mathfrak{p}$$

The images of $y_1,\ldots, y_m$ in $\Frac(A)$ generate $\Frac(A)$ as a field extension of $\mathbb{K}$, so we must have $m\geq n$. 

If $m=n$, the images of the $y_i$ form a transcendence basis of $\Frac(A)$ and in particular are algebraically independent, so $\mathfrak{p}=0$, that is, $A=\mathbb{K}[y_1,\ldots, y_n]$. Indeed, any nonzero element of $\mathfrak{p}$ would give a nontrivial algebraic relation among the $y_i$, making the transcendence degree strictly less than $n$. In this case the $y_i$ themselves are the desired elements, and there is nothing further to prove. Now suppose $m>n$, and assume that the theorem holds for every $k$ with $n\leq k< m$. Since $m>n$, the elements $y_1,\ldots, y_m$ are algebraically dependent. That is, the equation

$$f(y_1,\ldots, y_m)=0$$

is satisfied by some polynomial over $\mathbb{K}$ in $m$ variables,

$$f(\x_1,\ldots, \x_m)=\sum \alpha_{d_1d_2\cdots d_m}\x_1^{d_1}\cdots\x_m^{d_m}\in \mathbb{K}[\x_1,\ldots, \x_m]\tag{$\ast$}$$

For integers $r_1,\ldots, r_{m-1}$, define elements $z_1,\ldots, z_{m-1}$ by

$$z_1=y_1-y_m^{r_1},\quad z_2=y_2-y_m^{r_2},\quad\ldots\quad,\quad z_{m-1}=y_{m-1}-y_m^{r_{m-1}}$$

Then by definition

$$f(z_1+y_m^{r_1},\ldots, z_{m-1}+y_m^{r_{m-1}}, y_m)=0\tag{$\ast\ast$}$$

If we substitute

$$\x_1=z_1+y_m^{r_1},\quad \ldots\quad,\quad \x_{m-1}=z_{m-1}+y_m^{r_{m-1}},\quad \x_m=y_m$$

into each monomial $\alpha_{d_1d_2\cdots d_m}\x_1^{d_1}\cdots\x_m^{d_m}$ of $f$ in ($\ast$) and expand, the result is a power of $y_m$ with constant coefficient,

$$\alpha_{d_1d_2\cdots d_m}y_m^{r_1d_1+\cdots+r_{m-1}d_{m-1}+d_m}$$

together with other terms involving the $z_k$. Now choose an integer $r$ greater than all the exponents $d_j$ that actually appear in $f$, and set $r_i=r^i$. By the uniqueness of base-$r$ expansions, the exponent

$$r_1d_1+\cdots+r_{m-1}d_{m-1}+d_m=d_m+d_1r+\cdots+d_{m-1}r^{m-1}$$

takes different values for different monomials of $f$, so exactly one of the terms of this form survives as the highest-degree term. Its coefficient is a nonzero element of $\mathbb{K}$, so we can divide both sides by it, and ($\ast\ast$) then shows that $y_m$ is integral over $z_1,\ldots, z_{m-1}$.

Let $A'$ be the $\mathbb{K}$-subalgebra of $A$ generated by $z_1,\ldots, z_{m-1}$, that is, the $\mathbb{K}$-subalgebra in which the coefficients of ($\ast\ast$) lie when it is viewed as a polynomial in the single variable $y_m$. By the argument above, $A$ is a finite $A'$-module, so $\Frac(A)$ is an algebraic extension of $\Frac(A')$ and hence $\trdeg_\mathbb{K}\Frac(A')=n$. Since $A'$ is an integral domain generated by $m-1$ elements, the induction hypothesis gives $x_1,\ldots, x_n\in A'$ satisfying the desired conditions, and since $A'$ is a finite $\mathbb{K}[x_1,\ldots, x_n]$-module, so is $A$.
:::

Geometrically, writing $A=\mathbb{K}[y_1,\ldots, y_m]/\mathfrak{p}$ amounts to saying that $\Spec A$ is an integral closed subscheme of the affine space $\mathbb{A}^m_\mathbb{K}$, so obtaining the finite ring homomorphism $\mathbb{K}[x_1,\ldots, x_n] \rightarrow \mathbb{K}[y_1,\ldots, y_m]/\mathfrak{p}$ from the theorem amounts to finding a finite scheme morphism $\Spec A \rightarrow \Spec \mathbb{K}[x_1,\ldots, x_n]$. Since the finite extension $\mathbb{K}[x_1,\ldots, x_n] \rightarrow A$ is integral, [Proposition 5](#prop5){: data-lid="2ielx" } gives $\dim A=\dim \mathbb{K}[x_1,\ldots, x_n]$, and by [\[Commutative Algebra\] §System of Parameters, ⁋Corollary 11](/en/math/commutative_algebra/system_of_parameters#cor11){: data-lid="1zmnz" } we obtain the following result.

::: Proposition 10
Let $\mathbb{K}$ be a field and $A$ a finitely generated $\mathbb{K}$-algebra. If $A$ is an integral domain, then $\dim\Spec A=\trdeg_\mathbb{K} \Frac(A)$. 
:::

Translated into the language of points, [Proposition 10](#prop10){: data-lid="1i981" } tells us which points of a scheme locally of finite type over $\mathbb{K}$ are closed, and how many such points there are.

::: Proposition 11
Let $X$ be a scheme locally of finite type over a field $\mathbb{K}$. Then the following hold.

1. A point $x\in X$ is a closed point if and only if $\kappa(x)$ is a finite extension of $\mathbb{K}$.
2. Any non-empty locally closed subset of $X$ contains a closed point of $X$, and hence the closed points are dense in it.
:::
::: Proof
First, observe that for any affine open subset $\Spec S$ of $X$, the ring $S$ is a finitely generated $\mathbb{K}$-algebra. ([§Properties of Scheme Morphisms, ⁋Lemma 13](/en/math/scheme_theory/properties_of_scheme_morphisms#lem13){: data-lid="qssbk" })

For one direction of the first claim, suppose that $\kappa(x)$ is a finite extension of $\mathbb{K}$, and choose an affine open subset $\Spec S$ containing $x$, with $\mathfrak{q}$ the prime ideal corresponding to $x$. Then $S/\mathfrak{q}$ is a finitely generated $\mathbb{K}$-algebra and a domain with fraction field $\kappa(x)$, so $\dim S/\mathfrak{q}=\trdeg_\mathbb{K}\kappa(x)=0$ by [Proposition 10](#prop10){: data-lid="xpw4l" }. Since a domain of dimension $0$ is a field, $\mathfrak{q}$ is a maximal ideal, that is, $x$ is a closed point of $\Spec S$. Now let $y\in\cl(\{x\})$. Any affine open subset containing $y$ also contains $x$, so applying the above argument to one such subset yields $y=x$, and thus $x$ is a closed point of $X$. Conversely, if $x$ is a closed point of $X$, then $\{x\}$ is also closed in any affine open subset $\Spec S$ containing $x$, so the corresponding prime ideal is maximal. A field is a Jacobson ring because its unique prime ideal $(0)$ is maximal, so $\kappa(x)$ is a finite extension of $\mathbb{K}$ by [\[Commutative Algebra\] §The Nullstellensatz, ⁋Theorem 4](/en/math/commutative_algebra/nullstellensatz#thm4){: data-lid="t9bax" }.

For the second claim, write the given non-empty locally closed subset as $U\cap C$. Choose an affine open subset $\Spec S$ contained in $U$ and containing a point of this set. Then $C$ is still closed in $\Spec S$, so $(U\cap C)\cap \Spec S$ is of the form $V(I)$ for some ideal $I$, and since it is non-empty, there is a maximal ideal $\mathfrak{m}$ containing $I$. The point given by $\mathfrak{m}$ belongs to $U\cap C$, and since its residue field is a finite extension of $\mathbb{K}$ ([\[Commutative Algebra\] §The Nullstellensatz, ⁋Theorem 4](/en/math/commutative_algebra/nullstellensatz#thm4){: data-lid="sywev" }), it is a closed point of $X$ by the first claim. Finally, any non-empty relatively open subset of $U\cap C$ is again a locally closed subset of $X$, so the same argument yields a closed point in it, and therefore the closed points are dense in $U\cap C$.
:::

The most important results used above are, of course, those of [\[Commutative Algebra\] §Integral Extensions and Ideals](/en/math/commutative_algebra/lying_over_and_going_up){: data-lid="seour" }. If we also use the dimension formula [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="o9o7x" }, we obtain the following.

::: Proposition 12
Let $\mathbb{K}$ be a field and $A$ a finitely generated $\mathbb{K}$-algebra. If $A$ is an integral domain and $f\in A$ is a nonzero non-unit, then $\dim A/(f)=\dim A-1$.
:::
::: Proof
Choose a prime $\mathfrak{p}$ of $A$ minimal over $(f)$. By [\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 6](/en/math/commutative_algebra/Krull_dimension#thm6){: data-lid="e9pao" }, $\operatorname{ht}\mathfrak{p}\leq 1$, and since $A$ is a domain and $f\neq 0$, we have $(0)\subsetneq\mathfrak{p}$ and hence $\operatorname{ht}\mathfrak{p}\geq 1$. Thus $\operatorname{ht}\mathfrak{p}=1$, and $\dim A/\mathfrak{p}=\dim A-1$ by the dimension formula ([\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="lqrmn" }). Now $\dim A/(f)$ is the maximum of $\dim A/\mathfrak{p}$ over the minimal primes $\mathfrak{p}$ of $(f)$. As shown above, every such prime has height $1$, so these values are all $\dim A-1$, and therefore $\dim A/(f)=\dim A-1$.
:::

## Principal ideal theorem

We have seen that if $X=\Spec A$ is an affine integral $\mathbb{K}$-scheme of finite type and $f$ is a nonzero non-unit of $A$, then the closed subscheme $Z(f)$ defined by $f$ has dimension one less than that of $X$. This is certainly a useful result, but it also has a version in the following more general setting.

::: Proposition 13
Let $X$ be a locally Noetherian scheme and $f$ a function on $X$. Then every irreducible component of $Z(f)$ has codimension $0$ or $1$.
:::
::: Proof
Let $W$ be an irreducible component of $Z(f)$, and let $w$ be the generic point of $W$. Choose an affine open subset $U\cong\Spec A$ containing $w$. Since $X$ is locally Noetherian, we may take $A$ to be a Noetherian ring. Let $\mathfrak{p}\in\Spec A$ be the point corresponding to $w$ under this isomorphism. By the correspondence in [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="ngio1" }, $W\cap U$ is an irreducible component of $Z(f\vert_U)$, so $\mathfrak{p}$ is a prime ideal minimal over the principal ideal generated by $f\vert_U\in A$. Therefore $\codim\mathfrak{p}\leq 1$ by [\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 6](/en/math/commutative_algebra/Krull_dimension#thm6){: data-lid="9mi6i" }.

Since the stalk depends only on open neighborhoods of $w$, we have $\mathcal{O}_{U,w}=\mathcal{O}_{X,w}$, and since $W$ and $W\cap U$ are irreducible closed subsets of $X$ and $U$ respectively, both having $w$ as their generic point, applying [Proposition 8](#prop8){: data-lid="j5i5j" } twice yields

$$\codim_XW=\dim\mathcal{O}_{X,w}=\dim\mathcal{O}_{U,w}=\codim_U(W\cap U)$$

The codimension of the point $\mathfrak{p}$ in $\Spec A$ equals $\codim\mathfrak{p}$ in the ring $A$ ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 2](/en/math/commutative_algebra/Krull_dimension#def2){: data-lid="rdy5u" }), so $\codim_XW=\codim\mathfrak{p}\leq 1$.
:::

The condition $\codim_XW=0$ means that $W$ is an irreducible component of $X$ itself, that is, that $f$ vanishes identically on that component. Therefore, if $f$ does not vanish identically on any irreducible component of $X$, every component of $Z(f)$ has codimension exactly $1$. This is the role played in [Proposition 12](#prop12){: data-lid="rkm1x" } by the assumptions that $A$ is an integral domain and $f$ is nonzero.

---

**References**

**[AM]** M. F. Atiyah and I. G. Macdonald, *Introduction to commutative algebra*, Addison-Wesley, 1969.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
