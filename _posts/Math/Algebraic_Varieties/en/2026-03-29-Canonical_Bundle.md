---
title: "Canonical Line Bundle"
description: "We define the canonical line bundle as the top exterior power of the cotangent bundle. We cover the relationship between vector bundles and quasi-coherent sheaves, the Euler exact sequence, the adjunction formula, and blow-ups."
excerpt: "The canonical divisor and the adjunction formula"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/canonical_bundle
sidebar:
    nav: "algebraic_varieties-en"

date: 2026-03-29
weight: 12
translated_at: 2026-08-18T22:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-24T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Linear Systems](/en/math/algebraic_varieties/linear_systems){: data-lid="4ckfn" }, we saw how to embed a variety into projective space using a (basepoint-free) complete linear system of a line bundle, and we called the line bundle *very ample* when this defines a closed embedding. 

Although line bundles play such an important role in our geometry, we have not yet discussed a general way of defining a line bundle on an arbitrary variety. If $X$ is a *smooth* variety, then [§Line Bundles and Vector Bundles, ⁋Example 24](/en/math/algebraic_varieties/line_bundles#ex24){: data-lid="tg610" } gives us the cotangent bundle $\Omega_X^1$ on $X$, and its top exterior power is the *canonical bundle* $\omega_X$. The goal of this post is to study this bundle $\omega_X$. 

## Vector Bundles and Quasi-Coherent Sheaves

As mentioned above, the definition of $\omega_X$ starts from the cotangent bundle $\Omega_X^1$. We have already seen that this is the bundle of differential forms on $X$. Let us show that it agrees with differentials in the algebraic setting. ([\[Commutative Algebra\] §Differentials, ⁋Definition 3](/en/math/commutative_algebra/differentials#def3){: data-lid="ah91t" }) To do this, we need to see how an $A$-module $M$ is turned into a vector bundle on $X$, where $X$ is an arbitrary affine variety with coordinate ring $A$. 

The basic idea is that [§Affine Varieties](/en/math/algebraic_varieties/affine_varieties){: data-lid="tad82" } turns a homomorphism between coordinate *rings* into a morphism of varieties in the opposite direction, and that we can obtain a bundle on $X$ in this way. The problem is that $M$ is not a ring: there is no multiplication defined on $M$. However, [\[Multilinear Algebra\] §Tensor Algebra, ⁋Definition 5](/en/math/multilinear_algebra/tensor_algebras#def5){: data-lid="88str" } provides the symmetric algebra $\S(M)$, which forces a (commutative) multiplication on $M$. 

Still, we cannot apply this directly. Recall that we want to view $M$ as a vector bundle on $X$, which roughly means attaching a copy of $M$ over each point of $X$ in a nice way. According to [§Affine Varieties](/en/math/algebraic_varieties/affine_varieties){: data-lid="neoe7" }, if $M$ is to appear in the world of varieties (as a fiber), then the coordinate ring defining it should consist of the coordinate functions on it. We must therefore use $M^\vee$ instead of $M$, and consider $\S_A(M^\vee)$ rather than $\S_A(M)$. Since this is an $A$-algebra, we obtain a map $A\rightarrow \S_A(M^\vee)$ between coordinate rings, and applying [§Affine Varieties](/en/math/algebraic_varieties/affine_varieties){: data-lid="nvjjz" } to it gives a morphism from some variety $V(M)$ to $X$. 

Let us check that this morphism really gives a vector bundle on $X$. A point $x\in X$ corresponds to a maximal ideal $\mathfrak{m}_x$ of the coordinate ring $A$, so the points of the set-theoretic fiber $V(M)_x = \pi^{-1}(x)$ of $V(M) \rightarrow X$ over $x$ are the maximal ideals of $\S_A(M^\vee)$ containing $\mathfrak{m}_x\cdot \S_A(M^\vee)$. 

To obtain the coordinate ring of this fiber algebraically, we must first ask which functions are defined on it. Since every function in the maximal ideal $\mathfrak{m}_x$ defining $x\in X$ vanishes at $x$, it is reasonable to regard functions on this fiber as $A/\mathfrak{m}_x$-valued functions. We call the field $\kappa(x)=A/\mathfrak{m}_x$ the *residue field* at $x$; in general, $\kappa(x)$ is an algebraic extension of $\mathbb{K}$. ([\[Commutative Algebra\] §The Nullstellensatz, ⁋Theorem 4](/en/math/commutative_algebra/nullstellensatz#thm4){: data-lid="3f63u" }) Since we usually take $\mathbb{K}$ to be algebraically closed, we may simply think of $\kappa(x)$ as $\mathbb{K}$. 

The discussion above tells us to consider the collection $\S_A(M^\vee)\otimes_A\kappa(x)$ of $\kappa(x)$-valued functions of $\S_A(M^\vee)$. Since the symmetric algebra commutes with tensor products, we have

$$\S_A(M^\vee)\otimes_A\kappa(x)=\S_{\kappa(x)} (M^\vee\otimes_A\kappa(x))=\S_{\kappa(x)}(M_x^\vee)$$

where $M_x = M \otimes_A \kappa(x)$ on the right-hand side. As explained above, the tensor products appearing here roughly amount to viewing everything as a $\mathbb{K}$-vector space (more precisely, a $\kappa(x)$-vector space). 

Now $\S_{\kappa(x)}(M_x^\vee)$ is the polynomial algebra over $\kappa(x)$ whose degree 1 elements are the elements of $M_x^\vee$. The fiber $V(M)_x$ therefore consists of the points that have the elements of $M_x^\vee$ as coordinate functions, and these points can be thought of as forming the double dual of $M_x$. If $M$ is a finitely generated $A$-module, there is a canonical isomorphism $M_x\cong M_x^{\vee\vee}$, so we can identify each fiber $V(M)_x$ with the $\kappa(x)$-vector space $M_x$. 

If $M$ is a finitely generated projective, that is, locally free, $A$-module, then some further computation shows that this data is locally trivial, so that we may indeed regard it as a vector bundle on $X$. 

Showing that this vector bundle is locally trivial is essentially the same as describing it in the language of sheaves. We have so far made little use of this language, in favor of geometric intuition, but roughly it goes as follows. 

As above, let $X$ be an affine variety with coordinate ring $A$, and let $M$ be an $A$-module. We define a sheaf $\widetilde{M}$ on $X$ by setting, on a basic open set $U=D(f)$,

$$\widetilde{M}(U)=M\otimes_A \mathcal{O}_X(U)$$

This is in the same spirit as the introduction of $\kappa(x)$ above, and although we did not carry out the computation in detail, a proof of the local triviality of $V(M)$ would use exactly this kind of base change along the structure sheaf. In particular, on all of $X$ we have

$$\widetilde{M}(X)=M\otimes_A A=M$$

so $M$ is the space of global sections of $\widetilde{M}$. 

These two definitions merely express what is essentially the same object in different geometric languages. That is, for an affine variety $X$ with coordinate ring $A$ and a finitely generated projective $A$-module $M$, the total space corresponding to $\widetilde{M}$ is precisely $V(M)$, and the sheaf of sections of $V(M)$ is $\widetilde{M}$. 

The advantage of the language of sheaves over the concrete geometric language is that it applies in greater generality. For example, we make the following definition. ([\[Commutative Algebra\] §Basic Notions, ⁋Definition 8](/en/math/commutative_algebra/basic_notions#def8){: data-lid="esa3p" })

::: Definition 1
Let $X$ be a general variety. An $\mathcal{O}_X$-module $\mathcal{F}$ is called a *quasi-coherent sheaf* if there exist an affine open cover $\{U_i\}$ of $X$ and a module $M_i$ over each coordinate ring $A_i=\mathcal{O}_X(U_i)$ such that $\mathcal{F}\vert_{U_i}\cong \widetilde{M_i}$. If each $M_i$ is a finitely generated $A_i$-module, then $\mathcal{F}$ is called a *coherent sheaf*.
:::

For a general quasi-coherent sheaf, some care is needed, because a different $M$ may be attached to each member of the affine cover. In the affine case, however, $M\mapsto \widetilde{M}$ defines an equivalence of categories from $\lMod{A}$ to $\QCoh(X)$. To verify this, one checks that $\widetilde{\Gamma(X,\mathcal{F})}$ recovers $\mathcal{F}$ for any quasi-coherent sheaf $\mathcal{F}$. Our slogan is thus that, in the affine case, a quasi-coherent sheaf is an $A$-module and a coherent sheaf is a finitely generated $A$-module.

From this perspective, a vector bundle is a very special kind of (quasi-)coherent sheaf. Conversely, one may think of (quasi-)coherent sheaves as vector bundles in a very general sense. More concretely, coherent sheaves can be viewed as an enlargement of the category of (finite rank) vector bundles that makes it closed under the operations of an abelian category, such as kernels, images, and cokernels. Intuitively, a coherent sheaf is a vector bundle whose fiber dimension may vary from point to point. Quasi-coherent sheaves are what we get by dropping the finite rank condition as well.

Since the coordinate ring of a variety is Noetherian, [\[Commutative Algebra\] §Basic Notions, ⁋Proposition 9](/en/math/commutative_algebra/basic_notions#prop9){: data-lid="82j26" } shows that being coherent and being finitely generated are the same condition even on a singular variety, so the slogan above remains valid in geometric situations. One should be somewhat careful with the intuition above, however, since how close a coherent sheaf is to a vector bundle depends on the geometry of $X$. Every coherent sheaf on a smooth variety has a locally free resolution of finite length, but this fails on a singular variety.

## Canonical Bundle

We are now ready to define the canonical bundle. We first need the cotangent bundle of a variety. We already saw the following definition in [§Line Bundles and Vector Bundles, ⁋Example 24](/en/math/algebraic_varieties/line_bundles#ex24){: data-lid="smwlv" }, but we repeat it for completeness.

::: Definition 2
For a smooth variety $X$, the *cotangent bundle* $\Omega_X^1$ is the dual vector bundle of the tangent bundle $\mathcal{T}_X$.
:::

The construction in the previous section was carried out with the following result in mind.

::: Proposition 3
For a smooth affine variety $X$ with coordinate ring $A$, $\Omega_X^1$ is the vector bundle corresponding to $\widetilde{\Omega_{A/\mathbb{K}}}$. ([\[Commutative Algebra\] §Differentials, ⁋Definition 3](/en/math/commutative_algebra/differentials#def3){: data-lid="0m550" })
:::

::: Proof
It is convenient to rewrite the tangent bundle and the cotangent bundle, as defined earlier, in the language of sheaves. We first define the tangent sheaf $\mathcal{T}_X$. For an open subset $U$ of $X$, let $\mathcal{T}_X(U)$ be the collection $\Der_\mathbb{K}(\mathcal{O}_X(U),\mathcal{O}_X(U))$ of $\mathbb{K}$-derivations on $\mathcal{O}_X(U)$; the sheaf defined in this way is called the tangent sheaf.

Our main tool is the universal property of Kähler differentials ([\[Commutative Algebra\] §Differentials, ⁋Lemma 2](/en/math/commutative_algebra/differentials#lem2){: data-lid="0h4do" }), that is, the natural isomorphism

$$\Der_\mathbb{K}(A,N)\cong\Hom_A(\Omega_{A/\mathbb{K}},N)$$

for any $A$-module $N$. Since $\widetilde{(-)}$ is an equivalence of categories, this natural isomorphism gives

$$\Hom_{\mathcal{O}_X}(\widetilde{\Omega_{A/\mathbb{K}}},\widetilde{N})\cong\Hom_A(\Omega_{A/\mathbb{K}},N)\cong\Der_\mathbb{K}(A,N)$$

Moreover, in terms of the sheaf of derivations, the last term $\Der_\mathbb{K}(A,N)$ is $\Der_\mathbb{K}(\mathcal{O}_X, \widetilde{N})$, so

$$\Hom_{\mathcal{O}_X}(\widetilde{\Omega_{A/\mathbb{K}}}, \widetilde{N})\cong \Der_\mathbb{K}(\mathcal{O}_X, \widetilde{N})$$

In particular, taking $N=A$, that is, $\widetilde{N}=\mathcal{O}_X$, we get

$$\Hom_{\mathcal{O}_X}(\widetilde{\Omega_{A/\mathbb{K}}}, \mathcal{O}_X)\cong\Der_\mathbb{K}(\mathcal{O}_X, \mathcal{O}_X)\cong \mathcal{T}_X$$

Since $\Omega_{A/\mathbb{K}}$ is a finitely generated projective $A$-module, we also have $\widetilde{\Omega_{A/\mathbb{K}}^\vee}\cong \widetilde{\Omega_{A/\mathbb{K}}}^\vee$. Therefore

$$\widetilde{\Omega_{A/\mathbb{K}}}^\vee\cong \widetilde{\Omega_{A/\mathbb{K}}^\vee}\cong \widetilde{\Der_\mathbb{K}(A,A)}\cong \mathcal{T}_X$$

which proves the claim.
:::

This result shows that the cotangent bundle is given by differential $1$-forms, just as we would expect.

::: Example 4
The cotangent bundle of $\mathbb{A}^n$ is $\Omega_{\mathbb{A}^n}^1 \cong \mathcal{O}_{\mathbb{A}^n}^{\oplus n}$. This agrees well with our intuition: algebraically, if we fix the coordinate ring $\mathbb{K}[\x_1, \ldots, \x_n]$ of $\mathbb{A}^n$, the Kähler differentials of this $\mathbb{K}$-algebra form the free module $\bigoplus_{i=1}^n \mathbb{K}[\x_1, \ldots, \x_n]  \dd{\x_i}$.
:::

Now let $X$ be any smooth variety of dimension $n$ with cotangent bundle $\Omega_X^1$. Since each fiber of $\Omega_X^1$ is $n$-dimensional, its $n$-th exterior power is a line bundle. ([§Line Bundles and Vector Bundles, ⁋Example 24](/en/math/algebraic_varieties/line_bundles#ex24){: data-lid="pyexc" })

::: Definition 5
The *canonical line bundle* $\omega_X$ of a smooth variety $X$ of dimension $n$ is the top exterior power of the cotangent bundle

$$\omega_X = \bigwedge\nolimits^{n} \Omega_X^1$$
:::

We call a global section $s\in \Gamma(X, \omega_X)$ of the canonical bundle $\omega_X$ a *regular $n$-form* on $X$. If we choose a trivializing open set $U$ of $\omega_X$ and identify the bundle over it with the cotangent bundle over affine space as in [Example 4](#ex4){: data-lid="pq5kq" }, these are the $n$-forms that can be written as $f\dd{\x_1} \wedge \cdots \wedge \dd{\x_n}$ for a regular function $f$.

The correspondence between line bundles and divisor classes leads to the following definition.

::: Definition 6
The divisor class corresponding to the canonical bundle $\omega_X$ is called the *canonical divisor* and denoted by $K_X$. That is, $\omega_X \cong \mathcal{O}_X(K_X)$.
:::

Note that this definition relies on [§Line Bundles and Vector Bundles, ⁋Proposition 19](/en/math/algebraic_varieties/line_bundles#prop19){: data-lid="8w8vo" }, so $K_X$ is defined only as a divisor class.

## Canonical Bundle of $\mathbb{P}^n$

As in previous posts, the most familiar example is $\mathbb{P}^n$. Consider the quotient

$$\mathbb{P}^n=(\mathbb{A}^{n+1}\setminus\{0\})/\mathbb{K}^\times$$

defining $\mathbb{P}^n$. Intuitively, $\mathbb{K}^\times$ acts in the direction radiating from the origin, that is, the direction defined by the Euler vector field, and from the point of view of $\mathbb{P}^n$ this is just a trivial line bundle. The tangent space of $\mathbb{P}^n$ is then what remains of the directions of $\mathbb{A}^{n+1}$, that is, the linear forms, after taking the quotient by this trivial line bundle. In other words, there is a short exact sequence

$$0 \rightarrow \mathcal{O}_{\mathbb{P}^{n}}\rightarrow \mathcal{O}_{\mathbb{P}^n}(1)^{\oplus (n+1)}\rightarrow T_{\mathbb{P}^n}\rightarrow 0$$

for the tangent bundle, and dualizing it yields the following.

::: Proposition 7 (Euler Exact Sequence)
There exists an exact sequence of vector bundles on $\mathbb{P}^n$

$$0 \rightarrow \Omega_{\mathbb{P}^n}^1 \rightarrow \mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)} \rightarrow \mathcal{O}_{\mathbb{P}^n} \rightarrow 0$$
:::

To compute the canonical bundle of $\mathbb{P}^n$, we take the top exterior power of this exact sequence. More generally, suppose we are given a short exact sequence

$$0\rightarrow E\rightarrow F\rightarrow L\rightarrow 0$$

of vector bundles, where $E$ has rank $r$ and $L$ has rank $1$. Applying $\bigwedge\nolimits^{r+1}(-)$ to this sequence and using the compatibility of the determinant with tensor products, we get

$$\det(F)\cong \det(E)\otimes \det(L)$$

Let us apply this to the Euler exact sequence of [Proposition 7](#prop7){: data-lid="vns5o" }. Since $E=\Omega_{\mathbb{P}^n}^1$ has rank $n$, $F=\mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)}$ has rank $n+1$, and $L=\mathcal{O}_{\mathbb{P}^n}$ has rank $1$, we have

$$\det(\mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)})\cong \det(\Omega_{\mathbb{P}^n}^1)\otimes \det(\mathcal{O}_{\mathbb{P}^n})$$

Since $\det(\mathcal{O}_{\mathbb{P}^n})\cong \mathcal{O}_{\mathbb{P}^n}$ on the right-hand side and the left-hand side is $\mathcal{O}_{\mathbb{P}^n}(-1)^{\otimes(n+1)}\cong \mathcal{O}_{\mathbb{P}^n}(-n-1)$, we obtain

$$\omega_{\mathbb{P}^n}=\det(\Omega_{\mathbb{P}^n}^1)\cong \mathcal{O}_{\mathbb{P}^n}(-n-1)$$

The canonical divisor is thus $K_{\mathbb{P}^n}=-(n+1)H$. This computation and [§Line Bundles and Vector Bundles, ⁋Example 16](/en/math/algebraic_varieties/line_bundles#ex16){: data-lid="p1m10" } show that $\omega_{\mathbb{P}^n}$ has no regular sections.

::: Example 8
We can also check this computation using the transition functions of $n$-forms. On each set $U_i = \{\x_i \neq 0\}$ of the standard open cover of $\mathbb{P}^n$, take the affine coordinates $\y_j^{(i)} = \x_j / \x_i$ ($j \neq i$) and consider the $n$-form

$$\dd{\y_0}^{(i)} \wedge \cdots \wedge \widehat{\dd{\y_i}^{(i)}} \wedge \cdots \wedge \dd{\y_n}^{(i)}$$

on $U_i$. On $U_i \cap U_j$ we have $\y_k^{(j)} = \x_k / \x_j = (\x_k / \x_i) / (\x_j / \x_i) = \y_k^{(i)} / \y_j^{(i)}$. Writing $t = \y_j^{(i)}$ for convenience, we get, for $k \neq i, j$,

$$\dd{\y_k}^{(j)} = \dd{(\y_k^{(i)} / t)} = \frac{t \dd{\y_k}^{(i)} - \y_k^{(i)}  \dd{t}}{t^2}$$

This computation does not cover the case $k=i$, where $\y_i^{(j)} = \x_i / \x_j = 1/t$ and hence

$$\dd{\y_i}^{(j)} = -t^{-2}\dd{t}$$

Now consider the $n$-form $\bigwedge_{k \neq j} \dd{\y_k}^{(j)}$ on $U_j$. This exterior product contains the factor with $k=i$, which is a multiple of $\dd{t}$, so all the terms with $\dd{t}$ in the remaining factors vanish and only $t^{-1}\dd{\y_k}^{(i)}$ survives in each. The $n-1$ factors with $k \neq i, j$ thus contribute $t^{-(n-1)}$, and the factor with $k=i$ contributes $-t^{-2}\dd{t} = -t^{-2}\dd{\y_j}^{(i)}$. After rearranging, the $n$-form on $U_j$ becomes, on $U_i \cap U_j$,

$$\bigwedge_{k \neq j} \dd{\y_k}^{(j)} = (-1)^{i+j}(\y_j^{(i)})^{-(n+1)} \cdot \bigwedge_{k \neq i} \dd{\y_k}^{(i)}$$

The sign $(-1)^{i+j}$ comes from putting the factors back in order, together with the sign of the factor with $k=i$. It can be absorbed by multiplying the $n$-form on each $U_i$ by $(-1)^i$, so we may safely ignore it.

The $n$-forms on $U_i$ therefore have the frame $\alpha_i = \bigwedge_{k \neq i} \dd{\y_k}^{(i)}$, and the computation above says that the two frames are related by $\alpha_j = c_{ij}\alpha_i$ with $c_{ij} = (\y_j^{(i)})^{-(n+1)} = (\x_j / \x_i)^{-(n+1)}$. If we write a section as $s = f_i\alpha_i = f_j\alpha_j$, then $f_i = c_{ij}f_j$. In the convention of [§Line Bundles and Vector Bundles, ⁋Example 12](/en/math/algebraic_varieties/line_bundles#ex12){: data-lid="l0pfo" }, the transition function between the trivialized functions is therefore the inverse $g_{ij} = c_{ij}^{-1} = (\x_i / \x_j)^{-(n+1)}$. This agrees with the transition function of $\mathcal{O}_{\mathbb{P}^n}(-n-1)$.
:::

## Adjunction Formula

We are often interested in varieties cut out of $\mathbb{P}^n$ by a suitable number of polynomials. Intuitively, these are obtained by repeatedly passing to a smooth divisor $D$ of a smooth variety $X$. In this situation, the *adjunction formula* below tells us how to compute the canonical line bundle of $D$ from that of $X$.

For a smooth variety $X$ and a smooth divisor $D$, recall the ideal sheaf $\mathcal{I}_D=\mathcal{O}_X(-D)$, which fits into the short exact sequence

$$0\rightarrow \mathcal{I}_D\rightarrow \mathcal{O}_X\rightarrow \mathcal{O}_D\rightarrow 0$$

([§Line Bundles and Vector Bundles, ⁋Definition 17](/en/math/algebraic_varieties/line_bundles#def17){: data-lid="gc3ka" }) From this we can compute the first-order part of $\mathcal{I}_D$ as

$$\mathcal{I}_D/\mathcal{I}_D^2=\mathcal{I}_D\otimes_{\mathcal{O}_X}\mathcal{O}_D=\mathcal{O}_X(-D)\vert_D$$

Next, consider the tangent sheaves $\mathcal{T}_X=\Der(\mathcal{O}_X)$ and $\mathcal{T}_D=\Der(\mathcal{O}_D)$ of $X$ and $D$. There is a natural inclusion $\mathcal{T}_D\rightarrow \mathcal{T}_X\vert_D$, and we define the *normal sheaf* $\mathcal{N}_{D/X}$ to be its cokernel. That is, we have a short exact sequence

$$0\rightarrow \mathcal{T}_D\rightarrow \mathcal{T}_X\vert_D\rightarrow \mathcal{N}_{D/X}\rightarrow 0$$

One can check that the dual of this normal bundle $\mathcal{N}_{D/X}$ is precisely $\mathcal{I}_D/\mathcal{I}_D^2$, which is therefore called the *conormal sheaf*. Concretely, this follows by verifying the dual of the short exact sequence above,

$$0 \rightarrow \mathcal{I}_D/\mathcal{I}_D^2\rightarrow \Omega_X^1\vert_D\rightarrow \Omega_D^1\rightarrow 0$$

where the first arrow is given by $f\mapsto \dd{f}$. Taking the top exterior power of this short exact sequence yields the following.

::: Proposition 9
(Adjunction Formula) For a smooth divisor $D$ on a smooth variety $X$, we have

$$\omega_D \cong (\omega_X \otimes \mathcal{O}_X(D))\vert_D$$
:::

The corresponding statement for canonical divisors follows immediately. The proposition says that if we twist the canonical bundle $\omega_X$ of the ambient variety $X$ by the line bundle $\mathcal{O}_X(D)$ and then restrict to $D$, we obtain the canonical bundle $\omega_D$ of the subvariety $D$. Put simply, differential forms on $D$ are obtained from differential forms on the ambient space by adding information about the normal direction.

The following example is a concrete computation using this formula.

::: Example 10
Let $C \subseteq \mathbb{P}^2$ be a smooth curve of degree $d$. By the adjunction formula,

$$\omega_C \cong \omega_{\mathbb{P}^2}\vert_C \otimes \mathcal{O}_{\mathbb{P}^2}(C)\vert_C \cong \mathcal{O}_{\mathbb{P}^2}(-3)\vert_C \otimes \mathcal{O}_{\mathbb{P}^2}(d)\vert_C \cong \mathcal{O}_C(d-3)$$

Thus $K_C \sim (d-3)H\vert_C$, and since $H\vert_C$ has degree $d$, we have $\deg K_C = d(d-3)$.

It is well known in classical algebraic geometry that the genus of a plane curve (that is, a projective curve in $\mathbb{P}^2$) is determined by its degree through the formula

$$g=\frac{(d-1)(d-2)}{2}$$

([Degree-genus formula](https://en.wikipedia.org/wiki/Genus%E2%80%93degree_formula)) It follows that

$$\deg K_C=d(d-3)=(d-1)(d-2)-2=2g-2$$
:::

The degree-genus formula is in fact a special case of the Riemann-Roch theorem, which we will study in a later post. There we will derive both the identity $\deg K_C=2g-2$ found above and the degree-genus formula.

## Canonical Divisor of a Blow-up

In [§Rational Maps, ⁋Example 12](/en/math/algebraic_varieties/rational_maps#ex12){: data-lid="e0nn1" }, we examined the blow-up of $\mathbb{A}^2$ at a point $0$. We now generalize this example and study how the canonical divisor behaves in the general setting.

Let $X$ be a smooth variety and $Z$ a smooth subvariety of codimension $r$. The blow-up of $X$ along $Z$ is given by a birational morphism

$$\pi:\widetilde{X}\rightarrow X$$

which is an isomorphism away from the fiber over $Z$, and whose fiber over $Z$ is the *exceptional divisor*

$$E=\mathbb{P}(\mathcal{N}_{Z/X})$$

Here $\mathcal{N}_{Z/X}$ is the normal bundle of $Z$ in $X$, and $\mathbb{P}(\mathcal{N}_{Z/X})$ is the projective bundle obtained by projectivizing the vector space that is its fiber at each point of $Z$. This is the analogue of [§Rational Maps, ⁋Example 12](/en/math/algebraic_varieties/rational_maps#ex12){: data-lid="x78tn" }, where the exceptional divisor, the fiber over the point $0$, was attached by projectivizing the directions *coming into* this point from outside.

Now consider the restriction of $\pi:\widetilde{X}\rightarrow X$ to $E$,

$$\pi\vert_E: E\rightarrow Z$$

which we abbreviate as $\pi_E$. The tangent bundle of $E$ can be divided into the horizontal direction $(\pi\vert_E)^\ast T_Z$ coming from the base space $Z$ and the direction perpendicular to it, the relative tangent bundle $T_{E/Z}$. That is, we have a short exact sequence

$$0 \rightarrow T_{E/Z} \rightarrow T_E \rightarrow \pi_E^\ast T_Z \rightarrow 0\tag{$\ast$}$$

Since $Z$ has codimension $r$ by assumption, $\mathcal{N}_{Z/X}$ has rank $r$, and hence each fiber of $E$ is $\mathbb{P}^{r-1}$. Generalizing [Proposition 7](#prop7){: data-lid="2fx0h" }, we obtain the following.

::: Proposition 11 (Relative Euler sequence)
For any vector bundle $V\rightarrow B$ and its projectivization $\pi: \mathbb{P}(V)\rightarrow B$, there exists a short exact sequence

$$0\rightarrow \mathcal{O}\rightarrow \pi^\ast V\otimes \mathcal{O}(1)\rightarrow T_{\mathbb{P}(V)/B}\rightarrow 0$$
:::
::: Proof
By definition, each point $[v]\in \mathbb{P}(V)$ is a one-dimensional subspace of a fiber of $V$. Just as for $\mathbb{P}^n$, the line bundle $\mathcal{O}_{\mathbb{P}(V)}(-1)$ is the collection of these lines, which gives the tautological exact sequence

$$0\rightarrow \mathcal{O}(-1)\rightarrow \pi^\ast V\rightarrow \mathcal{Q}\rightarrow 0$$

Since tensoring with a line bundle preserves exactness, the sequence

$$0 \rightarrow \mathcal{O}\rightarrow \mathcal{O}(1)\otimes \pi^\ast V \rightarrow \mathcal{Q}\otimes\mathcal{O}(1)\rightarrow 0$$

is also exact. Now consider the term

$$\mathcal{Q}\otimes \mathcal{O}(1)\cong \Hom(\mathcal{O}(-1),\mathcal{Q})$$

We already saw in the proof of [Proposition 7](#prop7){: data-lid="h3lvg" } that the tangent space of $\mathbb{P}^n$ describes precisely how a line maps to the quotient, so here too we get

$$\Hom(\mathcal{O}(-1),\mathcal{Q})\cong T_{\mathbb{P}(V)/B}$$

and hence the *relative* Euler sequence

$$0\rightarrow \mathcal{O}\rightarrow \pi^\ast V\otimes \mathcal{O}(1)\rightarrow T_{\mathbb{P}(V)/B}\rightarrow 0$$
:::

Returning to our situation, we obtain the exact sequence

$$0\rightarrow \mathcal{O}_E\rightarrow (\pi\vert_E)^\ast \mathcal{N}_{Z/X}\otimes \mathcal{O}_E(1)\rightarrow T_{E/Z}\rightarrow 0\tag{$\ast\ast$}$$

::: Proposition 12 (Canonical bundle of a blow-up)
Let $\pi: \widetilde{X} \rightarrow X$ be the blow-up of a smooth variety $X$ along a smooth subvariety $Z$ of codimension $r$, and let $E$ be the exceptional divisor. Then

$$K_{\widetilde{X}} = \pi^\ast K_X + (r-1)E$$
:::

::: Proof
First, by the adjunction formula on $\widetilde{X}$, we have

$$K_E = (K_{\widetilde{X}} + E)\vert_E$$

Since $\widetilde{X} \setminus E$ and $X \setminus Z$ are isomorphic, $K_{\widetilde{X}}$ and $\pi^\ast K_X$ can differ only along $E$. Hence there is an integer $a$ such that

$$K_{\widetilde{X}} = \pi^\ast K_X + aE$$

and we must show that $a=r-1$. 

Restricting this identity to $E$ gives

$$K_{\widetilde{X}}\vert_E = (\pi^\ast K_X)\vert_E + aE\vert_E$$

Here $(\pi^\ast K_X)\vert_E = \pi_E^\ast(K_X\vert_Z)$, and the adjunction formula for $Z \subseteq X$ gives

$$K_X\vert_Z = K_Z \otimes \det(\mathcal{N}_{Z/X})^{-1}$$

so we obtain

$$(\pi^\ast K_X)\vert_E = \pi_E^\ast K_Z \otimes \pi_E^\ast \det(\mathcal{N}_{Z/X})^{-1}$$

Since $E\vert_E = \mathcal{O}_E(-1)$, we also have

$$K_{\widetilde{X}}\vert_E = \pi_E^\ast K_Z \otimes \pi_E^\ast \det(\mathcal{N}_{Z/X})^{-1} \otimes \mathcal{O}_E(-a)$$

and therefore

$$(K_{\widetilde{X}} + E)\vert_E = \pi_E^\ast K_Z \otimes \pi_E^\ast \det(\mathcal{N}_{Z/X})^{-1} \otimes \mathcal{O}_E(-a-1)$$

Meanwhile, taking determinants in ($\ast$) and ($\ast\ast$) gives the two identities

$$\det(T_E) = \det(T_{E/Z}) \otimes \pi_E^\ast \det(T_Z),\qquad \det(T_{E/Z}) = \pi_E^\ast \det(\mathcal{N}_{Z/X}) \otimes \mathcal{O}_E(r)$$

The second identity gives the relative canonical bundle explicitly as

$$\omega_{E/Z} = \det(T_{E/Z})^{-1} = \pi_E^\ast \det(\mathcal{N}_{Z/X})^{-1} \otimes \mathcal{O}_E(-r)$$

and substituting this into the first identity, we get

$$K_E = \det(T_E)^{-1} = \omega_{E/Z} \otimes \pi_E^\ast K_Z = \pi_E^\ast K_Z \otimes \pi_E^\ast \det(\mathcal{N}_{Z/X})^{-1} \otimes \mathcal{O}_E(-r)$$

Comparing the two expressions, we obtain $-a-1 = -r$, that is, $a = r-1$.
:::

Here is a concrete example.

::: Example 13 (Blow-up of $\mathbb{A}^2$ at a Point)
Consider the blow-up of $X = \mathbb{A}^2$ at the origin $Z = \{0\}$. Since $K_{\mathbb{A}^2} = 0$ and $Z$ has codimension $r = 2$, [Proposition 12](#prop12){: data-lid="i194y" } gives

$$K_{\widetilde{\mathbb{A}^2}} = E$$

That is, the exceptional divisor $E$ plays the role of the canonical divisor.
:::

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977. (II.8. Differentials; III.7. The Dualizing Sheaf)
