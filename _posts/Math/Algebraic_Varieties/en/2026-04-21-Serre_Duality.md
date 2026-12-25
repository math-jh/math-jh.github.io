---
title: "Serre Duality"
description: "We construct Serre duality for line bundles and their cohomology on projective space using the cup product. We then look at relative Serre duality and Grothendieck duality."
excerpt: "Serre duality on projective space and Grothendieck duality"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/serre_duality
sidebar: 
    nav: "algebraic_varieties-en"

date: 2026-04-21
weight: 15
translated_at: 2026-08-19T00:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-27T19:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In geometrically nice cases, there is a natural duality between cohomology in dimension $k$ and cohomology in codimension $k$. To prove this we used the perfect pairing

$$H^k(M;R)\times H^{n-k}(M;R)\rightarrow R$$

which gave results such as [\[Algebraic Topology\] §Poincaré Duality, ⁋Theorem 11](/en/math/algebraic_topology/Poincare_duality#thm11){: data-lid="c1nny" }. More concretely, this pairing is constructed from the cap product and the fundamental class $[M] \in H_n(M;R)$, so the source of duality in topology can be said to be the orientation class $[M]$.

In this post we examine Serre duality, the version of this duality in algebraic geometry.

## Serre Duality on Projective Space

We begin with the case $X=\mathbb{P}^n$, which is the only one we treat rigorously. We know that every line bundle on $\mathbb{P}^n$ is of the form $\mathcal{O}(d)$, and we saw in [§Canonical Line Bundle, §§Canonical Bundle of $\mathbb{P}^n$](/en/math/algebraic_varieties/canonical_bundle#canonical-bundle-of-mathbbpn){: data-lid="0hq5l" } that the canonical bundle is $\mathcal{O}(-n-1)$. Then from [§Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="relbx" } we obtain the following.

::: Proposition 1
For the canonical line bundle $\omega_X$ on projective space $X=\mathbb{P}^n$, there exists an isomorphism

$$H^n(X, \omega_X)\cong \mathbb{K}$$

:::

This is usually understood as the explicit isomorphism that takes $\x_0^{-1}\cdots\x_n^{-1}$ as a basis, but it is uniquely determined only up to scalar multiplication. Choosing such a normalization amounts to choosing a *trace map* $\tr:H^n(\mathbb{P}^n, \omega_{\mathbb{P}^n}) \rightarrow \mathbb{K}$.

To obtain the duality pairing we now need the cup product. For convenience, we work at the level of Čech cohomology. Let $X$ be any topological space, $\mathcal{U}$ an open cover of $X$, and $\mathcal{F}$, $\mathcal{G}$ sheaves on $X$. The cup product of two Čech cochains $\alpha \in \check{C}^p(\mathcal{U}, \mathcal{F})$, $\beta \in \check{C}^q(\mathcal{U}, \mathcal{G})$ is defined by

$$(\alpha \smile \beta)_{i_0, \ldots, i_{p+q}} = \alpha_{i_0,\ldots,i_p}\big\vert_{U_{i_0,\ldots,i_{p+q}}} \otimes \beta_{i_p,\ldots,i_{p+q}}\big\vert_{U_{i_0,\ldots,i_{p+q}}}\in \check{C}^{p+q}(\mathcal{U}, \mathcal{F}\otimes\mathcal{G})$$

An explicit computation shows that this descends to cohomology, giving a map

$${\smile}:\check{H}^p(\mathcal{U}, \mathcal{F}) \times \check{H}^q(\mathcal{U}, \mathcal{G}) \rightarrow \check{H}^{p+q}(\mathcal{U}, \mathcal{F} \otimes \mathcal{G})$$

The cup product can also be defined at the level of sheaf cohomology, by taking flat resolutions $\mathcal{I}^\bullet$, $\mathcal{J}^\bullet$ of $\mathcal{F}$ and $\mathcal{G}$, respectively, and using their tensor product complex (that is, the total complex of the double complex with components $\mathcal{I}^p\otimes \mathcal{J}^q$).

In any case, for an arbitrary locally free sheaf $\mathcal{E}$, the cup product of cocycles of $\mathcal{E}$ and $\omega_{\mathbb{P}^n}\otimes \mathcal{E}^\vee$ gives a bilinear map

$$H^k(\mathbb{P}^n, \mathcal{E})\times H^{n-k}(\mathbb{P}^n, \omega_{\mathbb{P}^n}\otimes \mathcal{E}^\vee)\rightarrow H^n(\mathbb{P}^n, \mathcal{E}\otimes \omega_{\mathbb{P}^n}\otimes \mathcal{E}^\vee)$$

Composing this with the evaluation map $\mathcal{E}\otimes \mathcal{E}^\vee\rightarrow \mathcal{O}_{\mathbb{P}^n}$ and the trace map above, we obtain a bilinear form

$$H^k(\mathbb{P}^n, \mathcal{E})\times H^{n-k}(\mathbb{P}^n, \omega_{\mathbb{P}^n}\otimes\mathcal{E}^\vee)\rightarrow \mathbb{K}$$

For $\mathcal{O}(d)$, the non-degeneracy of this form can be shown by direct computation using [§Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="yhtau" }, and the syzygy theorem then extends it to a general locally free sheaf $\mathcal{E}$.

The discussion so far gives the following.

::: Proposition 2 (Serre duality pairing, projective case)
For a locally free sheaf $\mathcal{E}$ on $\mathbb{P}^n$, the bilinear form

$$H^k(\mathbb{P}^n, \mathcal{E}) \times H^{n-k}(\mathbb{P}^n, \omega_{\mathbb{P}^n} \otimes \mathcal{E}^\vee) \rightarrow \mathbb{K};\quad (\alpha, \beta) \mapsto \tr(\alpha \smile \beta)$$

is a perfect pairing.
:::

More explicitly, the term Serre duality usually refers to the resulting isomorphism

$$H^k(\mathbb{P}^n, \mathcal{E})\cong H^{n-k}(\mathbb{P}^n, \omega_{\mathbb{P}^n}\otimes\mathcal{E}^\vee)^\ast$$

More generally, by the Noether normalization theorem, any $n$-dimensional smooth projective variety $X$ admits a finite surjective morphism $f: X \rightarrow \mathbb{P}^n$. The Serre duality proved on $\mathbb{P}^n$ can be transferred to $X$ along $f$, and in this setting Serre duality is the isomorphism

$$H^i(X, \mathcal{E}) \cong H^{n-i}(X, \omega_X \otimes \mathcal{E}^\vee)^\ast$$

::: Example 3
Let us make [Proposition 2](#prop2){: data-lid="yyn3c" } concrete on $\mathbb{P}^2$. Here $\omega_{\mathbb{P}^2} \cong \mathcal{O}(-3)$, so Serre duality asserts that $H^k(\mathbb{P}^2, \mathcal{O}(d)) \cong H^{2-k}(\mathbb{P}^2, \mathcal{O}(-d-3))^\ast$.

First, for $d=0$, by [§Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="zktc0" } we have

$$H^0(\mathbb{P}^2, \mathcal{O}) = \mathbb{K},\qquad H^1(\mathbb{P}^2, \mathcal{O}) = 0, \qquad H^2(\mathbb{P}^2, \mathcal{O}) = 0$$

and the cohomology of $\mathcal{O}(-3)$ is

$$H^0(\mathbb{P}^2, \mathcal{O}(-3)) = 0, \qquad H^1(\mathbb{P}^2, \mathcal{O}(-3)) = 0,\qquad H^2(\mathbb{P}^2, \mathcal{O}(-3)) = \mathbb{K}$$

so Serre duality holds. Similarly, for $d=1$, the only nonzero cohomology is

$$H^0(\mathbb{P}^2, \mathcal{O}(1)) = \mathbb{K}^3$$

By Serre duality we must have $H^0(\mathcal{O}(1)) \cong H^2(\mathcal{O}(-4))^\ast$, and hence $\dim H^2(\mathcal{O}(-4)) = 3$. Indeed, applying [§Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="7jkzc" } again, we see that $H^2$ of $\mathcal{O}(-4)$ has dimension

$$\binom{2+(-4)}{2}=\binom{-2}{2} = 3$$

as expected.
:::

## Generalizations of Serre Duality

We now generalize the discussion so far. The first step is to pass from a locally free sheaf $\mathcal{E}$ to an arbitrary coherent sheaf $\mathcal{E}$. This is less difficult than it might seem. On a smooth variety, every coherent sheaf has a locally free resolution of finite length, so Serre duality, which holds for each term, can be carried along the resolution by induction. ([§Canonical Line Bundle](/en/math/algebraic_varieties/canonical_bundle){: data-lid="iptvt" }) However, the resulting statement is not a duality between $H^i(X,\mathcal{E})$ and $H^{n-i}(X,\omega_X\otimes\mathcal{E}^\vee)$, but one formulated in terms of $\Ext$, as we shall see below.

The next step is to drop the assumption that $X$ is smooth. This raises two main problems. The obvious one is that $X$ no longer has a canonical line bundle. The other is more subtle. In deriving the explicit isomorphism from the perfect pairing, we implicitly used the isomorphism

$$\mathcal{H}om(\mathcal{E}, \mathcal{F})\cong \mathcal{E}^\vee\otimes \mathcal{F}$$

This is available only because $\mathcal{E}$ is locally free. For a coherent sheaf $\mathcal{E}$ that is not locally free, it fails in general, even if $X$ is smooth. For example, the skyscraper sheaf $\mathcal{E}=\mathcal{O}_X/\mathfrak{m}_0$ at the origin of $X=\mathbb{A}^1$ satisfies $\mathcal{E}^\vee=0$, but $\mathcal{H}om(\mathcal{E},\mathcal{E})\cong\mathcal{E}$ is not $0$. If $X$ is singular, we cannot even use the earlier argument of moving along a locally free resolution of finite length. We therefore turn to derived functors once again. A sheaf $\omega_X$ on $X$ is called a *dualizing sheaf* of $X$ if

$$\Ext^i_X(\mathcal{F},\omega_X)\cong H^{n-i}(X,\mathcal{F})^\ast$$

for every coherent sheaf $\mathcal{F}$ on $X$ and every $i$. Such a sheaf is guaranteed to exist for Cohen-Macaulay varieties of pure dimension $n$. We will not define the Cohen-Macaulay condition, but intuitively it can be thought of as allowing those singular varieties that cause no trouble with dimension.

A somewhat less intuitive generalization is relative Serre duality. So far we have paid no attention to the underlying field $\mathbb{K}$ of a variety, but in this context it helps to make its role explicit.

To say that an affine variety $X$ is defined over $\mathbb{K}$ means that its coordinate ring $A$ is a $\mathbb{K}$-algebra, and this structure is encoded in a ring homomorphism $\mathbb{K}\rightarrow A$. If we view it as a homomorphism from the coordinate ring of the point $\Spec\mathbb{K}$ to that of $X$, then geometrically the structure morphism is $X\rightarrow \Spec\mathbb{K}$, that is, the morphism to a point.

Relative Serre duality generalizes this setting by replacing the target point $\Spec\mathbb{K}$ with another variety. For arbitrary varieties $X,Y$, we call a morphism $f:X\rightarrow Y$ a *smooth projective morphism* if it is flat and proper and the fiber $f^{-1}(y)$ over each $y\in Y$ is a smooth projective variety. In this case each fiber $f^{-1}(y)$, being a smooth projective variety, has a canonical line bundle $\omega_{X_y}$, and these fit together into a *relative dualizing sheaf* $\omega_{X/Y}$ on $X$. That is, $\omega_{X/Y}$ is a sheaf satisfying $\omega_{X/Y}\vert_{X_y}\cong\omega_{X_y}$ for each $y$. The generalization is then as follows.

::: Proposition 4 (Relative Serre duality)
Let $f \colon X \rightarrow Y$ be a smooth projective morphism, let $n = \dim X - \dim Y$, and assume that $R^j f_\ast \mathcal{O}_X$ is locally free for all $j$.[^1] Then for all $i$ there exists an isomorphism

$$R^i f_\ast \omega_{X/Y} \cong (R^{n-i} f_\ast \mathcal{O}_X)^\vee$$

In particular, each fiber is a variety and hence connected, so $f_\ast \mathcal{O}_X \cong \mathcal{O}_Y$, and for $i = n$ we have $R^n f_\ast \omega_{X/Y} \cong \mathcal{O}_Y$.
:::

## Grothendieck duality

Let us retrace the steps by which we generalized Serre duality. We first proved Serre duality on $\mathbb{P}^n$ using the trace map and the cup product ([Proposition 2](#prop2){: data-lid="dp6qq" }), and extended it to arbitrary smooth projective varieties via a finite morphism. We then extended it to coherent sheaves by induction along locally free resolutions, and to singular varieties by introducing the dualizing sheaf. Finally, [Proposition 4](#prop4){: data-lid="rotdz" } generalized the target from a point to an arbitrary variety.

The most modern interpretation of Serre duality is Grothendieck duality, which is formulated in the language of derived categories. ([\[Homological Algebra\] §Derived Categories, ⁋Definition 2](/en/math/homological_algebra/derived_categories#def2){: data-lid="8eaod" }) Heavy as the language is, the motivation for this generalization is quite convincing. We already needed injective resolutions to define sheaf cohomology, and locally free resolutions to generalize Serre duality to arbitrary coherent sheaves, so we know that the derived category is where everything actually happens. The key point is that the perfect pairing in Serre duality carries the same information as the choice of a concrete isomorphism

$$H^n(X, \omega_X) \cong \mathbb{K}$$

and that, when lifted to the derived category, it becomes a special case of the adjunction between the derived pushforward $R f_\ast$ and its right adjoint. Concretely, the Serre duality isomorphism

$$H^i(X, \mathcal{E}) \cong H^{n-i}(X, \omega_X \otimes \mathcal{E}^\vee)^\ast$$

follows from the adjunction isomorphism

$$\operatorname{Hom}_{D(X)}(\mathcal{F}, f^! \mathcal{G}) \cong \operatorname{Hom}_{D(Y)}(R f_\ast \mathcal{F}, \mathcal{G})$$

in the derived category. Here the *exceptional inverse image* $f^!$ is the functor defined as the right adjoint of $R f_\ast$ in the derived category, and it can be properly defined only in that setting.

As mentioned earlier, Grothendieck duality includes relative Serre duality. To see this, consider a smooth morphism $f:X\rightarrow Y$. Then $f^! \mathcal{O}_Y \cong \omega_{X/Y}[n]$, so $f^!\mathcal{O}_Y$ is precisely $\omega_{X/Y}$ placed in the correct dimension.

::: Proposition 5 (Grothendieck Duality)
For a proper morphism $f \colon X \rightarrow Y$ and a coherent sheaf $\mathcal{F}$ on $X$, there is an isomorphism in the derived category

$$R f_\ast R\mathcal{H}om_{\mathcal{O}_X}(\mathcal{F}, f^! \mathcal{G}) \cong R\mathcal{H}om_{\mathcal{O}_Y}(R f_\ast \mathcal{F}, \mathcal{G})$$

Here $R\mathcal{H}om$ is the derived Hom ([\[Homological Algebra\] §Derived Categories, ⁋Proposition 11](/en/math/homological_algebra/derived_categories#prop11){: data-lid="24lhg" }), and $\mathcal{G}$ is a bounded complex of coherent sheaves on $Y$.
:::

Intuitively, this theorem says that taking Hom after pushforward is the same as taking pushforward after Hom. That is, computing the Hom from $\mathcal{F}$ to $f^! \mathcal{G}$ on $X$ and then pushing it down to $Y$ gives the same result as first pushing $\mathcal{F}$ down to $Y$ and then computing the Hom to $\mathcal{G}$.

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Ser]** J.-P. Serre, *Faisceaux algébriques cohérents*, Annals of Mathematics, 1955.

---

[^1]: If $\operatorname{char}\mathbb{K}=0$, this condition always holds, by the degeneration of the Hodge-de Rham spectral sequence. It can fail in characteristic $p$.
