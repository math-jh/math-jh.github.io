---
title: "Fiber Products"
description: "We define the fiber product of schemes as the product in the category of S-schemes and discuss its universal property. We also prove the existence of fiber products of affine schemes."
excerpt: "Definition and existence of fiber products in the category of S-schemes"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/fiber_products
sidebar: 
    nav: "scheme_theory-en"

date: 2025-03-08
weight: 12
translated_at: 2026-09-26T19:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-30T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
One of the things we promised when introducing schemes was the fiber product. Since this is the product in $\Sch_{/S}$, we first had to define $S$-schemes (and scheme morphisms). With these preparations complete, we now define the fiber product. 

## Definition and Existence of Fiber Products

In [§Morphisms of Schemes, ⁋Definition 3](/en/math/scheme_theory/morphism_of_schemes#def3){: data-lid="rnkqe" }, we agreed to call a scheme morphism $X \rightarrow S$ an *$S$-scheme*. In this post, we will define the product in the category $\Sch_{/S}$. 

::: Definition 1
We denote the fiber product of two scheme morphisms $\varphi_X:X \rightarrow S$ and $\varphi_Y:Y \rightarrow S$ by $X\times_SY$. ([\[Category Theory\] §Limits, ⁋Example 8](/en/math/category_theory/limits#ex8){: data-lid="rrznl" })
:::

That is, $X\times_SY$ satisfies the following property:

> The diagram
> 
> {% diagram Math/Scheme_Theory/Fiber_Products-1.svg width="9.43em" alt="fiber_diagram" %}
> 
> commutes. Moreover, for any $\psi_X:Z \rightarrow X$ and $\psi_Y:Z \rightarrow Y$ satisfying $\varphi_Y\circ\psi_Y=\varphi_X\circ\psi_X$, there exists a unique $\psi:Z \rightarrow X\times_SY$ such that $\psi_X=\rho_X\circ\psi$ and $\psi_Y=\rho_Y\circ\psi$.
> 
> {% diagram Math/Scheme_Theory/Fiber_Products-2.svg width="13.83em" alt="universal_product" %}

There is therefore a canonical morphism from $X\times_SY$ to $S$, through which we can view $X\times_SY$ as an $S$-scheme. From this point of view, it is clear from the definition that $X\times_SY$ is also the product in $\Sch_{/S}$.

After [§Morphisms of Schemes, ⁋Example 4](/en/math/scheme_theory/morphism_of_schemes#ex4){: data-lid="qctzu" }, we saw that any scheme $X$ can be regarded as a $\mathbb{Z}$-scheme in a unique way. Therefore, if we assume that the fiber product $X\times_SY$ of [Definition 1](#def1){: data-lid="nz2tv" } always exists, then for any two schemes $X, Y$, the scheme $X\times_{\Spec \mathbb{Z}}Y$ is the product of $X$ and $Y$. 

[Definition 1](#def1){: data-lid="1nq1f" } says nothing about the existence of the fiber product $X\times_SY$, so for it to be a genuine definition, we must prove existence separately. ([Theorem 8](#thm8){: data-lid="lvxz7" }) In $\AffSch$, however, the existence of the fiber product is almost trivial, and this will be the starting point of our proof.

::: Lemma 2
For morphisms $\Spec A \rightarrow \Spec C$ and $\Spec B \rightarrow\Spec C$ of affine schemes, we have

$$\Spec A\times_{\Spec C}\Spec B\cong\Spec (A\otimes_C B)$$
:::
::: Proof
Using $\AffSch\cong\cRing^\op$, we translate $\Spec A \rightarrow \Spec C$ and $\Spec B \rightarrow \Spec C$ into $C \rightarrow A$ and $C \rightarrow B$, and then compare the universal property of [\[Algebraic Structures\] §Direct Product, Direct Sum, and Tensor Product of Algebras, ⁋Theorem 8](/en/math/algebraic_structures/operations_of_algebras#thm8){: data-lid="sje3o" } with the universal property of the fiber product. The comparison is valid not only for affine schemes but for an arbitrary scheme $T$ as test object, because $\Hom_\Sch(T, \Spec R)\cong \Hom_\cRing(R, \Gamma(T))$ for any ring $R$ by [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="y9wc9" }.
:::

To prove that fiber products exist for general schemes, it now suffices to show that the fiber products of affine schemes from [Lemma 2](#lem2){: data-lid="ophvg" } can be glued together properly. 

First, if we write an open subscheme $U$ of $Z$ as $\iota:U \rightarrow Z$ using the inclusion morphism, the following lemma is almost a tautology.

::: Lemma 3
Let $\varphi: Y \rightarrow Z$ be a scheme morphism and $\iota: U \rightarrow Z$ an open subscheme of $Z$. Then the diagram

{% diagram Math/Scheme_Theory/Fiber_Products-3.svg width="8.33em" alt="open_subscheme" %}

is a fiber diagram.
:::
::: Proof
$\varphi^{-1}(U)$ satisfies the universal property of the fiber product. 
:::

With a little more work, we can prove the following lemma. 

::: Lemma 4
Let $X, Y, Z$ be affine schemes and $Y'\hookrightarrow Y$ an open subscheme of $Y$. Then the fiber product $X\times_ZY'$ of $X\rightarrow Z$ and $Y'\hookrightarrow Y \rightarrow Z$ exists.
:::
::: Proof
By [Lemma 2](#lem2){: data-lid="qjfbm" }, there is a fiber diagram 

{% diagram Math/Scheme_Theory/Fiber_Products-4.svg width="9.50em" alt="open_fiber_product-1" %}

Now consider the following data.

{% diagram Math/Scheme_Theory/Fiber_Products-5.svg width="8.73em" alt="open_fiber_product-2" %}

[Lemma 3](#lem3){: data-lid="oi087" } shows that the open subscheme $\rho_Y^{-1}(Y')$ of $X\times_ZY$ is the fiber product of these data. In general, if the two small squares in the diagram

{% diagram Math/Scheme_Theory/Fiber_Products-6.svg width="8.73em" alt="magic_square" %}

are fiber diagrams, then the large outer rectangle is also a fiber diagram, so we obtain the desired result. 
:::

Using this, we can now show that the fiber product of an affine scheme and an arbitrary scheme exists.

::: Lemma 5
For affine schemes $X, Z$ and an arbitrary scheme $Y$, the fiber product $X\times_ZY$ of $X\rightarrow Z$ and $Y \rightarrow Z$ exists.
:::
::: Proof
Cover $Y$ by affine open subsets $Y_i$. By [Lemma 2](#lem2){: data-lid="7oosl" }, the $X\times_ZY_i$ exist. Also, since $Y_{ij}=Y_i\cap Y_j$ is an open subscheme of the affine scheme $Y_i$, $X\times_Z Y_{ij}$ exists by [Lemma 4](#lem4){: data-lid="rtja6" }. 

The proof of [Lemma 4](#lem4){: data-lid="2vf31" } shows that $X\times_ZY_{ij}$ is an open subscheme of both $X\times_ZY_i$ and $X\times_ZY_j$. It is easy to verify that these data satisfy the conditions of [§Schemes, ⁋Lemma 9](/en/math/scheme_theory/schemes#lem9){: data-lid="8yjcz" }, so we can glue them to construct a scheme $X\times_ZY$. We verify the universal property of the fiber product as follows. Let $W$ be a scheme with morphisms $\alpha: W \rightarrow X$ and $\beta: W \rightarrow Y$ that agree over $Z$, and let $W_i=\beta^{-1}(Y_i)$. Restricting $\beta$ to $W_i$ defines a morphism $W_i \rightarrow Y_i$, so the universal property of $X\times_ZY_i$ gives a unique morphism $\sigma_i: W_i \rightarrow X\times_ZY_i$. On $W_i\cap W_j=\beta^{-1}(Y_{ij})$, both $\sigma_i$ and $\sigma_j$ are equal to the unique morphism given by the universal property of $X\times_ZY_{ij}$, so they agree. By [§Morphisms of Schemes, ⁋Proposition 1](/en/math/scheme_theory/morphism_of_schemes#prop1){: data-lid="crwa5" }, they therefore glue to a unique morphism $\sigma: W \rightarrow X\times_ZY$. Note that we restrict the domain to $W_i$ rather than the codomain to $Y_i$, because there is no reason for the image of $\beta$ to be contained in $Y_i$. 
:::

In this lemma, the assumption that $X$ is affine was used only to show that $X\times_ZY_i$ exists. Now let $X,Y$ be arbitrary schemes and $Z$ an affine scheme, with scheme morphisms $X \rightarrow Z$ and $Y \rightarrow Z$. We can choose an affine open cover $\{Y_i\}$ of $Y$ and apply [Lemma 5](#lem5){: data-lid="8gdic" } with the roles of the two factors swapped. That is, since $Y_i$ and $Z$ are affine, $Y_i\times_ZX$ exists, and since the fiber product is symmetric in the two factors, $X\times_ZY_i$ exists. Moreover, since $Y_{ij}$ is an open subscheme of $Y_i$, the same argument as in the proof of [Lemma 4](#lem4){: data-lid="ufis7" } shows that $X\times_ZY_{ij}$ exists and is an open subscheme of both $X\times_ZY_i$ and $X\times_ZY_j$. Repeating the gluing argument in the proof of [Lemma 5](#lem5){: data-lid="rb3cb" } verbatim, we obtain the following.

::: Lemma 6
For an affine scheme $Z$, arbitrary schemes $X,Y$, and scheme morphisms $X \rightarrow Z$, $Y \rightarrow Z$, the fiber product $X\times_ZY$ exists. 
:::

Finally, we need to extend this to an arbitrary scheme $Z$. First, the following holds.

::: Lemma 7
Let $X,Y,Z$ be arbitrary schemes, and let $\varphi_X:X \rightarrow Z$, $\varphi_Y:Y \rightarrow Z$ be scheme morphisms and $\iota: Z \rightarrow Z'$ a monomorphism to an affine scheme $Z'$. For instance, $\iota$ may be an open embedding or a closed embedding. In the latter case, if two morphisms $\alpha,\beta: T \rightarrow Z$ satisfy $\iota\circ \alpha=\iota\circ \beta$, then $\alpha=\beta$ as continuous maps since $\iota$ is injective. Moreover, for each $t\in T$, $\iota^\sharp$ induces a surjection $\mathcal{O}_{Z',\iota(\alpha(t))} \rightarrow \mathcal{O}_{Z,\alpha(t)}$ between stalks ([§Closed Subschemes, ⁋Definition 2](/en/math/scheme_theory/closed_subschemes#def2){: data-lid="17l8f" }), so $\alpha^\sharp$ and $\beta^\sharp$ are determined by their compositions with it and are therefore equal. Then the fiber product $X\times_{Z'}Y$ of $\iota\circ\varphi_X$ and $\iota\circ\varphi_Y$ satisfies the universal property of $X\times_ZY$, and therefore $X\times_ZY$ exists.  
:::
::: Proof
Since $Z'$ is affine, $X\times_{Z'}Y$ exists. Now let $T$ be any scheme and $\alpha:T \rightarrow X$, $\beta:T \rightarrow Y$ any morphisms. The condition required in the universal property of $X\times_ZY$ is $\varphi_X\circ \alpha=\varphi_Y\circ \beta$, and the one for $X\times_{Z'}Y$ is $\iota\circ\varphi_X\circ \alpha=\iota\circ\varphi_Y\circ \beta$. Since $\iota$ is a monomorphism, these two conditions are equivalent. Therefore the two fiber products satisfy the same universal property, and by uniqueness $X\times_{Z'}Y$ serves as $X\times_ZY$.

This fails without the assumption on $\iota$. For example, take $\iota:Z \rightarrow \Spec k$ to be the structure morphism of a $k$-scheme, and let $X=Y=Z=\mathbb{A}^1_k$ with the identity morphisms. Then $X\times_ZY=\mathbb{A}^1_k$, but $X\times_{\Spec k}Y=\mathbb{A}^2_k$.
:::

Now let $X,Y,Z$ be arbitrary, with scheme morphisms $\varphi_X:X \rightarrow Z$ and $\varphi_Y: Y \rightarrow Z$. Choose an affine open cover $\{Z_i\}$ of $Z$ and write $X_i=\varphi_X^{-1}(Z_i)$ and $Y_i=\varphi_Y^{-1}(Z_i)$. By the lemmas above, the fiber product $X_i\times_{Z_i}Y_i$ of $\varphi_X\vert^{Z_i}:\varphi_X^{-1}(Z_i) \rightarrow Z_i$ and $\varphi_Y\vert^{Z_i}:\varphi_Y^{-1}(Z_i) \rightarrow Z_i$ exists. Since the intersection $Z_{ij}=Z_i\cap Z_j$ is an open subset of $Z_i$, the fiber product of $\varphi_X\vert^{Z_{ij}}$ and $\varphi_Y\vert^{Z_{ij}}$ also exists by [Lemma 7](#lem7){: data-lid="m4dv9" }, and it is an open subscheme of both $X_i\times_{Z_i}Y_i$ and $X_j\times_{Z_j}Y_j$. Therefore, as in the proof of [Lemma 5](#lem5){: data-lid="ky7tv" }, once we show that these data satisfy the conditions of [§Schemes, ⁋Lemma 9](/en/math/scheme_theory/schemes#lem9){: data-lid="avziv" }, we obtain the following theorem.

::: Theorem 8
For any schemes $X,Y,Z$ and scheme morphisms $X \rightarrow Z$, $Y \rightarrow Z$, the fiber product $X\times_ZY$ exists.
:::
::: Proof
For gluing, we need the open subsets of $X_i\times_{Z_i}Y_i$ and $X_j\times_{Z_j}Y_j$ corresponding to the fiber product over $Z_{ij}$ to be canonically identified, and these identifications to satisfy the cocycle condition on triple intersections. Both open subsets satisfy the universal property of the fiber product of $\varphi_X\vert^{Z_{ij}}$ and $\varphi_Y\vert^{Z_{ij}}$, so the identification between them is uniquely determined. The three identifications on a triple intersection are likewise the unique morphisms given by the universal property of the fiber product over $Z_{ijk}=Z_i\cap Z_j\cap Z_k$, so the composition of two of them equals the third and the cocycle condition holds. Therefore, by [§Schemes, ⁋Lemma 9](/en/math/scheme_theory/schemes#lem9){: data-lid="eabnf" }, the pieces glue to a single scheme.

The universal property of the resulting scheme is proved as in the proof of [Lemma 5](#lem5){: data-lid="vmve1" }. That is, if morphisms $\alpha: W \rightarrow X$ and $\beta: W \rightarrow Y$ agree over $Z$, we set $W_i=(\varphi_X\circ \alpha)^{-1}(Z_i)$ and obtain a unique morphism from each $W_i$ to $X_i\times_{Z_i}Y_i$. As above, these agree on overlaps by the uniqueness in the universal property, so we can glue them.
:::

## Interpretation of the Fiber Product

Just as there are several ways to interpret scheme morphisms, there are also several ways to understand fiber products. 

Earlier, we agreed to think of a scheme morphism $X \rightarrow S$ as a family parametrized by $S$ ([§Morphisms of Schemes, ⁋Example 10](/en/math/scheme_theory/morphism_of_schemes#ex10){: data-lid="i27fa" }), and from this perspective $S$ is the base of the family $X$. Given an arbitrary $S$-family $X \rightarrow S$ and a scheme morphism $S' \rightarrow S$, the fiber product gives a new $S'$-family $X\times_SS' \rightarrow S'$. For this reason, the fiber product is often called a *base change* as well.

::: Example 9
If we restrict our attention to affine schemes, saying that $\Spec B$ is a $C$-scheme means that a scheme morphism $\Spec B \rightarrow \Spec C$ is given. This is the same as giving a ring homomorphism $C \rightarrow B$, which in turn is the same as saying that $B$ is a $C$-algebra. 

Now suppose in addition that a scheme morphism $\Spec A \rightarrow \Spec C$ is given, and let us see what the above base change yields. By [Lemma 2](#lem2){: data-lid="uqgno" }, it is

$$\Spec A\times_{\Spec C}\Spec B=\Spec(A\otimes_CB) \rightarrow \Spec A$$

that is, the ring homomorphism $A \rightarrow A\otimes_CB$. Thus base change (in the case of affine schemes) is nothing other than [\[Algebraic Structures\] §Change of Scalars, ⁋Definition 3](/en/math/algebraic_structures/change_of_base_ring#def3){: data-lid="30e79" }. 
:::

In particular, for the $B$-algebra $B[\x_1,\ldots,\x_n]$ and any ring homomorphism $B \rightarrow A$, the isomorphism

$$A\otimes_BB[\x_1,\ldots,\x_n]\cong A[\x_1,\ldots, \x_n]$$

shows that the diagram

{% diagram Math/Scheme_Theory/Fiber_Products-7.svg width="20.78em" alt="adding_extra_variables" %}

is a fiber diagram. 

This perspective is important, but the geometric intuition behind it is not yet apparent. To bring it out, we consider the case where $S' \rightarrow S$ is an embedding. 

First, for an arbitrary $S$-family $X \rightarrow S$ and an open embedding $S' \rightarrow S$, [Lemma 3](#lem3){: data-lid="dzn7l" } shows that the $S'$-family $X\times_SS' \rightarrow S'$ is obtained simply by restricting the base of $X \rightarrow S$ to $S'$. If $X \rightarrow S$ is also an open embedding, then $X\times_SS'$ is the intersection (in $S$) of $X$ and $S'$. 

The same is true for closed embeddings. To see this, we need the following analogue of [Lemma 3](#lem3){: data-lid="ia3dt" }.

::: Lemma 10
For a ring homomorphism $\phi: B \rightarrow A$ and any ideal $\mathfrak{b}$ of $B$, there exists an isomorphism 

$$A/\phi(\mathfrak{b})A\cong A \otimes_B(B/\mathfrak{b})$$
:::
::: Proof
Applying $\otimes_BA$ to the exact sequence

$$\mathfrak{b} \rightarrow B \rightarrow B/\mathfrak{b} \rightarrow 0$$

obtained from the ideal $\mathfrak{b}$ yields the exact sequence

$$A\otimes_B \mathfrak{b} \rightarrow A\otimes_BB \rightarrow A\otimes_B (B/\mathfrak{b}) \rightarrow 0$$

and since the image of $A\otimes_B \mathfrak{b}$ in $A\otimes_BB\cong A$ is $\phi(\mathfrak{b})A$, we obtain the desired result.
:::

Since any closed embedding comes locally from some $B \rightarrow B/\mathfrak{b}$, the above discussion applies to closed embeddings in the same way. In particular, the intersection of two closed embeddings is well-defined.

::: Example 11
Consider the two closed subschemes

$$X=\Spec \mathbb{K}[\x,\y]/(\y)=\Spec \mathbb{K}[\x],\qquad Y=\Spec \mathbb{K}[\x,\y]/(\x)=\Spec \mathbb{K}[\y]$$

of $Z=\Spec\mathbb{K}[\x,\y]$. Then $X$ and $Y$ correspond to the $\x$-axis and the $\y$-axis of $Z=\mathbb{A}^2_\mathbb{K}$, respectively, and their closed embeddings are given by the projections

$$\mathbb{K}[\x,\y] \rightarrow \mathbb{K}[\x],\qquad \mathbb{K}[\x,\y] \rightarrow \mathbb{K}[\y]$$

By [Lemma 2](#lem2){: data-lid="ihx1v" }, $X\times_ZY$ is given by

$$\Spec\left(\frac{\mathbb{K}[\x,\y]}{(\y)}\otimes_{\mathbb{K}[\x,\y]} \frac{\mathbb{K}[\x,\y]}{(\x)}\right)\cong \Spec \mathbb{K}[\x,\y]/(\x,\y)\cong\Spec \mathbb{K}$$

which corresponds precisely to the origin, the intersection of the $\x$-axis and the $\y$-axis.

Now replace $Y$ in the above calculation with the closed subscheme

$$Y=\Spec \mathbb{K}[\x,\y]/(\y-\x^2)$$

The curve $\y=\x^2$ also meets the $\x$-axis only at the origin, but this time there is a multiple root, so the scheme structure should be different. Indeed, repeating the calculation shows that $X\times_ZY$ is

$$\Spec\left(\frac{\mathbb{K}[\x,\y]}{(\y)}\otimes_{\mathbb{K}[\x,\y]}\frac{\mathbb{K}[\x,\y]}{(\y-\x^2)}\right)\cong\Spec \mathbb{K}[\x,\y]/(\y,\y-\x^2)\cong\Spec \mathbb{K}[\x]/(\x^2)$$

:::

From this perspective, we can also see how to define the fiber $\varphi^{-1}(y_0)$ of a scheme morphism $\varphi:X \rightarrow Y$ at $y_0\in Y$. We construct a morphism to $Y$ from a scheme containing only $y_0$, and take the fiber product of this morphism with $\varphi$. Note that we cannot simply view the one-point set $\{y_0\}$ as a subspace of $Y$ and take an embedding, because if $y_0$ is not a closed point, $\{y_0\}$ is generally not even a locally closed subset of $Y$. This is the case, for example, for the generic point of $\mathbb{A}^2$.

To construct $\Spec\kappa(y) \rightarrow Y$, consider the residue field $\kappa(y)$ at $y$. Then $\Spec\kappa(y)$ is always a one-point set. Furthermore, if $V=\Spec B$ is an affine open subset of $Y$ containing $y$, and $y$ corresponds to the prime ideal $\mathfrak{q}_y$, then the canonical morphism

$$B \rightarrow B_{\mathfrak{q}_y} \rightarrow B_{\mathfrak{q}_y}/\mathfrak{q}_y B_{\mathfrak{q}_y} =\kappa(\mathfrak{q}_y)=\kappa(y)$$

defines $\Spec\kappa(y)\rightarrow \Spec B$, which maps the (unique) point $(0)$ of $\Spec \kappa(y)$ to $\mathfrak{q}_y$. We therefore make the following definition.

::: Definition 12
For a scheme morphism $\varphi: X \rightarrow Y$, we define the *fiber* at a point $y\in Y$ by

$$\varphi^{-1}(y)=X\times_Y\Spec \kappa(y)$$

If $Y$ is irreducible, the fiber at the generic point of $Y$ is called the *generic fiber*.
:::

This is the same notation as for the preimage under a continuous map, and in fact the two objects coincide as topological spaces.

::: Lemma 13
For a scheme morphism $\varphi: X \rightarrow Y$ and $y\in Y$, the projection $X\times_Y\Spec\kappa(y) \rightarrow X$ is a homeomorphism onto the set-theoretic preimage $\{x\in X\mid \varphi(x)=y\}$.
:::
::: Proof
By the same argument as in the proof of [Lemma 4](#lem4){: data-lid="f3kga" }, forming the fiber product is compatible with restricting $X$ and $Y$ to open subsets. So we may choose an affine open subset $V$ with $y\in V=\Spec B$ and cover $\varphi^{-1}(V)$ by affine open subsets $\Spec A$, and it suffices to treat the case $X=\Spec A$, $Y=\Spec B$. Let $\mathfrak{q}$ be the prime ideal corresponding to $y$, and let $\phi: B \rightarrow A$ be the ring homomorphism corresponding to $\varphi$.

By [Lemma 2](#lem2){: data-lid="rmh2e" }, $X\times_Y\Spec \kappa(\mathfrak{q})=\Spec (A\otimes_B\kappa(\mathfrak{q}))$. Since $\kappa(\mathfrak{q})=B_\mathfrak{q}/\mathfrak{q}B_\mathfrak{q}$, setting $S=\phi(B\setminus \mathfrak{q})$ we have

$$A\otimes_B\kappa(\mathfrak{q})\cong (S^{-1}A)/\mathfrak{q}(S^{-1}A)$$

Applying [§The Spectrum, ⁋Proposition 9](/en/math/scheme_theory/spectrums#prop9){: data-lid="vryc4" } twice, we see that $\Spec (A\otimes_B\kappa(\mathfrak{q})) \rightarrow \Spec A$ is a homeomorphism onto its image. The image consists of the prime ideals that do not meet $S$ and contain $\mathfrak{q}(S^{-1}A)$, that is, the $\mathfrak{p}\in \Spec A$ satisfying both $\phi^{-1}(\mathfrak{p})\subseteq \mathfrak{q}$ and $\mathfrak{q}\subseteq \phi^{-1}(\mathfrak{p})$. These are precisely the points with $(\Spec\phi)(\mathfrak{p})=\mathfrak{q}$.
:::

::: Example 14
Let $\mathbb{K}$ be an algebraically closed field with $\operatorname{char}\mathbb{K}\neq 2$. Define a ring homomorphism $\mathbb{K}[\x] \rightarrow \mathbb{K}[\y]$ by $\x \mapsto \y^2$, and consider the induced scheme morphism $\varphi: \Spec \mathbb{K}[\y] \rightarrow \Spec \mathbb{K}[\x]$. The residue field of $\Spec\mathbb{K}[\x]$ at any point $(\x-a)$ is

$$\Frac(\mathbb{K}[\x]/(\x-a))=\mathbb{K}[\x]/(\x-a)$$

For any $a\in \mathbb{K}$ we then have

$$\varphi^{-1}((\x-a))=\Spec \mathbb{K}[\y]\times_{\Spec \mathbb{K}[\x]}\Spec \mathbb{K}[\x]/(\x-a)\cong \Spec(\mathbb{K}[\y]\otimes_{\mathbb{K}[\x]}\mathbb{K}[\x]/(\x-a))=\Spec \mathbb{K}[\y]/(\y^2-a)$$

so if $a=0$, then $\varphi^{-1}((\x))\cong\Spec \mathbb{K}[\y]/(\y^2)$, and if $a\neq 0$, then since $\mathbb{K}$ is algebraically closed and $\operatorname{char}\mathbb{K}\neq 2$, we have

$$\Spec \mathbb{K}[\y]/(\y^2-a)\cong \Spec \mathbb{K}[\y]/(\y-\sqrt{a})\coprod \Spec \mathbb{K}[\y]/(\y+\sqrt{a})$$

For the generic point $(0)$ of $\mathbb{K}[\x]$, on the other hand, $\kappa((0))=\mathbb{K}(\x)$, so

$$\varphi^{-1}((0))=\Spec \mathbb{K}[\y]\times_{\Spec \mathbb{K}[\x]}\Spec \mathbb{K}(\x)\cong \Spec\mathbb{K}(\y)$$
:::

We already examined this example in [§Properties of Scheme Morphisms, ⁋Example 16](/en/math/scheme_theory/properties_of_scheme_morphisms#ex16){: data-lid="7b57a" }. There we claimed that a finite morphism is always quasi-finite, and we can now prove this.

::: Proposition 15
A finite morphism $\varphi: X \rightarrow Y$ is a quasi-finite morphism. 
:::
::: Proof
First, by [§Properties of Scheme Morphisms, ⁋Proposition 15](/en/math/scheme_theory/properties_of_scheme_morphisms#prop15){: data-lid="m36sx" }, a finite morphism is integral and locally of finite type. An integral morphism is affine and hence quasi-compact, so $\varphi$ is a morphism of finite type. Thus it suffices to show that the fibers are finite sets. By [Lemma 13](#lem13){: data-lid="sc18m" }, the points of the set $\varphi^{-1}(y)$ correspond bijectively to the points of the scheme $X\times_Y\Spec\kappa(y)$, so we may count the points of the latter. It then suffices to treat the affine case, that is, to show that for any finite ring homomorphism $\phi: B \rightarrow A$ and any prime ideal $\mathfrak{q}$ of $B$, $A\otimes_B\kappa(\mathfrak{q})$ has finitely many prime ideals. Since $\phi$ is finite, $A\otimes_B\kappa(\mathfrak{q})$ is a finite $\kappa(\mathfrak{q})$-algebra and hence Artinian. By [\[Commutative Algebra\] §The Jordan-Hölder Theorem, ⁋Corollary 6](/en/math/commutative_algebra/Jordan-Holder_theorem#cor6){: data-lid="vqwf6" }, $0$ is a product of finitely many maximal ideals, so any prime ideal is equal to one of them, which yields the desired result.
:::

The examples and propositions above lead to an important observation: a property of $X \rightarrow S$ often carries over to its base change $X\times_SS' \rightarrow S'$ along any $S' \rightarrow S$. Of course, this is not true of all properties. For instance, being dominant is not preserved: $\Spec \mathbb{K}(\t) \rightarrow \Spec \mathbb{K}[\t]$ is a dominant morphism onto the generic point, but its base change along $\t=0$ is a morphism from the empty set to a single point. However, most properties we are interested in are closed under base change.

::: Proposition 16
If a morphism of schemes $\varphi:X \rightarrow Z$ is quasi-compact (resp. quasi-separated, affine, finite, integral, locally of finite type, of finite type, locally of finite presentation, of finite presentation, quasi-finite, surjective), then for any morphism of schemes $Y \rightarrow Z$, the base change $X\times_ZY \rightarrow Y$ of $\varphi$ also has the same property.
:::
::: Proof
We begin with a reduction common to all the properties. Choose an affine open covering of $Z$ by open sets $\Spec A$, and for each $\Spec A$ cover its preimage under $Y \rightarrow Z$ by affine open subsets $\Spec C$. The $\Spec C$ obtained in this way form an affine open covering of $Y$. Now let $\rho_Y: X\times_ZY \rightarrow Y$ be the projection. By [Lemma 3](#lem3){: data-lid="hc8vx" } and the fact used in the proof of [Lemma 4](#lem4){: data-lid="1zq0j" } that "if the two small squares are fiber diagrams, then the large outer rectangle is also a fiber diagram," we obtain

$$\rho_Y^{-1}(\Spec C)\cong X\times_Z\Spec C\cong \varphi^{-1}(\Spec A)\times_{\Spec A}\Spec C$$

Therefore, writing $X_A=\varphi^{-1}(\Spec A)$ and $W=X_A\times_{\Spec A}\Spec C$, studying the base change $\rho_Y$ over $\Spec C$ is equivalent to studying the base change $W \rightarrow \Spec C$ of $X_A \rightarrow \Spec A$ along $\Spec C \rightarrow \Spec A$. Moreover, for the same reason and by [Lemma 2](#lem2){: data-lid="e1gzt" }, the preimage of any affine open subset $\Spec B$ of $X_A$ under the projection $\rho: W \rightarrow X_A$ satisfies

$$\rho^{-1}(\Spec B)\cong \Spec B\times_{\Spec A}\Spec C\cong \Spec (B\otimes_AC)$$

so for any affine open covering $\{\Spec B_i\}$ of $X_A$, $\{\Spec (B_i\otimes_AC)\}$ is an affine open covering of $W$. Thus every case reduces to a question about the ring homomorphism $C \rightarrow B\otimes_AC$. We now examine the properties one by one.

First, suppose that $\varphi$ is affine. Then $X_A$ is an affine scheme $\Spec B$, so $\rho_Y^{-1}(\Spec C)=W\cong\Spec (B\otimes_AC)$ is affine. Since the $\{\Spec C\}$ form an affine open covering of $Y$, $\rho_Y$ is affine by [§Properties of Scheme Morphisms, ⁋Proposition 9](/en/math/scheme_theory/properties_of_scheme_morphisms#prop9){: data-lid="zbsru" }.

Suppose that $\varphi$ is quasi-compact. Then $X_A$ is quasi-compact, so it is covered by finitely many affine open subsets $\Spec B_1,\ldots, \Spec B_n$. Hence $W$ is covered by the finitely many affine open subsets $\Spec (B_i\otimes_AC)$ and is quasi-compact. By the first result of [§Properties of Scheme Morphisms, ⁋Proposition 7](/en/math/scheme_theory/properties_of_scheme_morphisms#prop7){: data-lid="5om77" }, $\rho_Y$ is quasi-compact.

Suppose that $\varphi$ is quasi-separated. Then $X_A$ is a quasi-separated scheme. If we choose an affine open covering $\{\Spec B_i\}$ of $X_A$, then $\{W_i=\Spec (B_i\otimes_AC)\}$ is an affine open covering of $W$. Since $\Spec B_i\cap \Spec B_j$ is quasi-compact, we can write it as the union of finitely many principal open sets $D(h_1),\ldots, D(h_s)$ of $\Spec B_i$ ([§The Spectrum, ⁋Lemma 11](/en/math/scheme_theory/spectrums#lem11){: data-lid="ih6ij" }), so

$$W_i\cap W_j=\rho^{-1}(\Spec B_i\cap \Spec B_j)=\bigcup_{t=1}^s\Spec \bigl((B_i)_{h_t}\otimes_AC\bigr)$$

is a union of finitely many affine open subsets, hence quasi-compact. We now show in general that if a scheme $W$ has an affine open covering $\{W_i\}$ whose intersections $W_i\cap W_j$ are all quasi-compact, then $W$ is quasi-separated. Since any quasi-compact open subset of $W$ is a union of finitely many affine open subsets, it suffices to show that for any two affine open subsets $P,Q$ of $W$, the intersection $P\cap Q$ is quasi-compact. By [§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="7yezt" } and the quasi-compactness of $P,Q$, each of $P$ and $Q$ is covered by finitely many open sets, each of which is principal both in $P$ (resp. $Q$) and in some $W_i$. So it suffices to show that for a principal open set $D(f)$ of $W_i$ and a principal open set $D(g)$ of $W_j$, the intersection $D(f)\cap D(g)$ is quasi-compact. We have $D(f)\cap D(g)\subseteq W_i\cap W_j$, and since $W_i\cap W_j$ is quasi-compact, it can be written as the union of finitely many principal open sets $D(h_1),\ldots, D(h_s)$ of $W_i$. Therefore

$$D(f)\cap D(g)=\bigcup_{t=1}^s\bigl(D(fh_t)\cap D(g)\bigr)$$

Here each $D(fh_t)$ is an affine open subset contained in $W_i\cap W_j$. Viewing it as an affine open subset of $W_j$, we see that $D(fh_t)\cap D(g)$ is the principal open set defined on the affine scheme $D(fh_t)$ by the restriction of $g$ ([§The Spectrum, ⁋Proposition 8](/en/math/scheme_theory/spectrums#prop8){: data-lid="fj5jp" }), and is thus affine. That is, $D(f)\cap D(g)$ is a union of finitely many affine open subsets and hence quasi-compact. Thus $W$ is quasi-separated, and by the second result of [§Properties of Scheme Morphisms, ⁋Proposition 7](/en/math/scheme_theory/properties_of_scheme_morphisms#prop7){: data-lid="s6w4b" }, $\rho_Y$ is quasi-separated.

Suppose that $\varphi$ is integral (resp. finite). Then $\varphi$ is affine, so $X_A=\Spec B$ and $A \rightarrow B$ is integral (resp. finite). Therefore $\rho_Y^{-1}(\Spec C)=\Spec (B\otimes_AC)$, and by [\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 14](/en/math/commutative_algebra/integral_extension#prop14){: data-lid="g66ia" }, $C \rightarrow B\otimes_AC$ is also integral (resp. finite). We saw right after [§Properties of Scheme Morphisms, ⁋Definition 11](/en/math/scheme_theory/properties_of_scheme_morphisms#def11){: data-lid="1e1y0" } that these two properties are affine-local on the target, so it is enough to have checked them on the affine open covering $\{\Spec C\}$ of $Y$.

Suppose that $\varphi$ is locally of finite type. If we choose an affine open covering $\{\Spec B_i\}$ of $X_A$, then each $A \rightarrow B_i$ is of finite type. If $x_1,\ldots, x_n$ generate $B_i$ as an $A$-algebra, then $B_i\otimes_AC$ is generated as a $C$-algebra by $x_1\otimes 1,\ldots, x_n\otimes 1$, so $C \rightarrow B_i\otimes_AC$ is also of finite type. We need the same conclusion for *all* affine open subsets of $W$, and this follows by applying [§Properties of Scheme Morphisms, ⁋Lemma 13](/en/math/scheme_theory/properties_of_scheme_morphisms#lem13){: data-lid="rue4s" } to the affine open covering $\{\Spec (B_i\otimes_AC)\}$ we just constructed. That is, $\rho_Y$ is locally of finite type. Moreover, since a morphism of finite type is a morphism that is both quasi-compact and locally of finite type, combining this with the quasi-compact case above shows that being of finite type is also preserved under base change.

Suppose that $\varphi$ is locally of finite presentation. The condition of [§Properties of Scheme Morphisms, ⁋Definition 18](/en/math/scheme_theory/properties_of_scheme_morphisms#def18){: data-lid="qorha" } is a condition on *some* affine open covering of the preimage, so this case is actually simpler. By hypothesis, there exists an affine open covering $\{\Spec B_i\}$ of $X_A$ such that each $B_i$ is of the form

$$B_i\cong A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_m)$$

The isomorphism $C\otimes_AA[\x_1,\ldots, \x_n]\cong C[\x_1,\ldots, \x_n]$ observed after [Example 9](#ex9){: data-lid="55k7v" } and [Lemma 10](#lem10){: data-lid="rc4jf" } then give

$$B_i\otimes_AC\cong C[\x_1,\ldots, \x_n]/(\bar{f}_1,\ldots, \bar{f}_m)$$

(where $\bar{f}_k$ is obtained by sending the coefficients of $f_k$ into $C$), so $C \rightarrow B_i\otimes_AC$ is also finitely presented. That is, the affine open covering $\{\Spec (B_i\otimes_AC)\}$ of $W$ witnesses the required condition over $\Spec C$. That this property is affine-local on the target follows by applying [§The Topology of Schemes, ⁋Lemma 12](/en/math/scheme_theory/topology_of_schemes#lem12){: data-lid="nfdk0" } to the property "$\varphi^{-1}(\Spec B)$ has an affine open covering $\{\Spec R_i\}$ such that all $B \rightarrow R_i$ are finitely presented". Indeed, the first condition of [§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="oo009" } holds because $\varphi^{-1}(D(f))$ is covered by the $\Spec (R_i)_f$ and $(R_i)_f\cong R_i\otimes_BB_f$ is a base change of a finitely presented homomorphism. The second condition holds because $B \rightarrow B_f\cong B[\y]/(f\y-1)$ is finitely presented and a composition of finitely presented homomorphisms is again finitely presented. Finally, a morphism of finite presentation is a morphism that is quasi-compact, quasi-separated, and locally of finite presentation, so combining this with the preceding results shows that this property is also preserved under base change.

For the remaining two properties, we compute the fibers. Let $y\in Y$ with image $z\in Z$. Since $\mathcal{O}_{Z,z} \rightarrow \mathcal{O}_{Y,y}$ is a local homomorphism, $\Spec \kappa(y) \rightarrow Y \rightarrow Z$ factors through $\Spec\kappa(z) \rightarrow Z$. Hence, composing fiber diagrams as above, we obtain by [Definition 12](#def12){: data-lid="xzuvg" }

$$\rho_Y^{-1}(y)=(X\times_ZY)\times_Y\Spec \kappa(y)\cong X\times_Z\Spec \kappa(y)\cong \varphi^{-1}(z)\times_{\Spec \kappa(z)}\Spec \kappa(y)$$

Moreover, by [Lemma 3](#lem3){: data-lid="7gm6b" }, for each affine open subset $\Spec R$ of $\varphi^{-1}(z)$, $\Spec (R\otimes_{\kappa(z)}\kappa(y))$ is an open subset of $\rho_Y^{-1}(y)$, and these cover $\rho_Y^{-1}(y)$.

Suppose that $\varphi$ is surjective. First, we check that $\varphi^{-1}(z)$ is not empty. Choose $x\in X$ such that $\varphi(x)=z$, and choose an affine open subset $\Spec B\subseteq X$ containing $x$ that is mapped into $\Spec A$ by $\varphi$, with corresponding ring homomorphism $\phi:A \rightarrow B$. Let $\mathfrak{q}\subseteq B$ and $\mathfrak{p}\subseteq A$ be the prime ideals corresponding to $x$ and $z$, respectively. Then $\phi^{-1}(\mathfrak{q})=\mathfrak{p}$, and [Lemma 10](#lem10){: data-lid="xkfkk" } and the properties of localization give

$$B\otimes_A\kappa(\mathfrak{p})\cong (B/\mathfrak{p}B)_\mathfrak{p}$$

so $\mathfrak{q}$ defines a prime ideal of this ring. That is, $\varphi^{-1}(z)\neq\emptyset$. Now choose a nonempty affine open subset $\Spec R$ of $\varphi^{-1}(z)$. Then $R$ is a nonzero $\kappa(z)$-algebra, and since $\kappa(y)$ is a nonzero $\kappa(z)$-vector space, $R\otimes_{\kappa(z)}\kappa(y)\neq 0$. A nonzero ring always has a prime ideal, so $\Spec (R\otimes_{\kappa(z)}\kappa(y))\neq\emptyset$, and therefore $\rho_Y^{-1}(y)\neq\emptyset$. Since $y$ was arbitrary, $\rho_Y$ is surjective.

Finally, suppose that $\varphi$ is quasi-finite. Since $\varphi$ is of finite type, $\rho_Y$ is also of finite type as seen above, so it suffices to show that the fibers of $\rho_Y$ are all finite sets. Since $\varphi$ is quasi-compact, applying the preservation of quasi-compactness under base change to $\Spec \kappa(z) \rightarrow Z$ shows that $\varphi^{-1}(z)$ is quasi-compact, so it can be covered by finitely many affine open subsets $\Spec R_1,\ldots, \Spec R_n$. Likewise, since $\varphi$ is locally of finite type, each $R_l$ is a finite type $\kappa(z)$-algebra, and by hypothesis each $\Spec R_l$ is a finite set.

We now show that a finite type $\mathbb{K}$-algebra $R$ with only finitely many prime ideals is always a finite-dimensional $\mathbb{K}$-vector space. First, we show that every prime ideal $\mathfrak{p}$ of $R$ is maximal. If there were a prime ideal strictly containing $\mathfrak{p}$, then $d=\dim R/\mathfrak{p}\geq 1$, and by [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 1](/en/math/commutative_algebra/noether_normalization#thm1){: data-lid="mvmye" }, $R/\mathfrak{p}$ would contain the polynomial ring $\mathbb{K}[\x_1,\ldots, \x_d]$ as a subring and be a finitely generated module over it, in particular an integral extension. However, since $d\geq 1$, $\mathbb{K}[\x_1,\ldots, \x_d]$ has infinitely many prime ideals generated by distinct irreducible polynomials of $\mathbb{K}[\x_1]$, and by [\[Commutative Algebra\] §Integral Extensions and Ideals, ⁋Proposition 1](/en/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="msjgq" }, a prime ideal of $R/\mathfrak{p}$ lies over each of these, contradicting the hypothesis that $R$ has only finitely many prime ideals. Therefore all prime ideals of $R$ are maximal. Since $R$ is Noetherian by [\[Commutative Algebra\] §Basic Notions, ⁋Theorem 12](/en/math/commutative_algebra/basic_notions#thm12){: data-lid="9qiuu" }, it has finite length as an $R$-module by [\[Commutative Algebra\] §The Jordan-Hölder Theorem, ⁋Theorem 4](/en/math/commutative_algebra/Jordan-Holder_theorem#thm4){: data-lid="tzmqi" }. The composition factors are all of the form $R/\mathfrak{m}$, and since a field is a Jacobson ring, by [\[Commutative Algebra\] §The Nullstellensatz, ⁋Theorem 4](/en/math/commutative_algebra/nullstellensatz#thm4){: data-lid="v3wbe" }, $R/\mathfrak{m}$ is a finite extension of $\mathbb{K}$. Therefore $R$ is a finite-dimensional $\mathbb{K}$-vector space.

It follows that each $R_l$ is a finite-dimensional $\kappa(z)$-vector space, so $R_l\otimes_{\kappa(z)}\kappa(y)$ is a finite-dimensional $\kappa(y)$-vector space. It is therefore an Artinian ring and has only finitely many prime ideals for the same reason as above ([\[Commutative Algebra\] §The Jordan-Hölder Theorem, ⁋Corollary 6](/en/math/commutative_algebra/Jordan-Holder_theorem#cor6){: data-lid="tuefi" }). Since $\rho_Y^{-1}(y)$ is covered by the finitely many $\Spec (R_l\otimes_{\kappa(z)}\kappa(y))$, it is a finite set, and hence $\rho_Y$ is quasi-finite.
:::

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
