---
title: "Smooth and Étale Morphisms"
description: "We define smooth, unramified, and étale morphisms of schemes and use the local structure theorem to prove equivalent conditions for smoothness. We also treat the Jacobian criterion and the infinitesimal lifting criterion."
excerpt: "The local structure theorem and the Jacobian and infinitesimal lifting criteria"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/smooth_and_etale_morphisms
sidebar: 
    nav: "scheme_theory-en"

date: 2026-08-11
weight: 21
translated_at: 2026-08-28T00:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-30T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We have seen that the exact sequences coming from the cotangent sheaf are in general only *right* exact (the exact sequences following [§Differentials and Cotangent Sheaves, ⁋Proposition 6](/en/math/scheme_theory/sheaf_of_differentials#prop6){: data-lid="k4rt8" }). Preventing this loss of information requires a special condition on the morphism, and this is the motivation for smooth morphisms. At the opposite extreme, $\Omega_{X/S}$ vanishes entirely, and we then call the morphism *unramified*. Finally, we define an *étale* morphism to be a smooth unramified morphism.

Throughout this post, morphisms are assumed to be *locally of finite presentation*. Over a locally Noetherian base, which covers most cases of interest, this is the same as being locally of finite type, so there is no harm in thinking of it that way.

## Smooth Morphisms

A smooth morphism is a morphism whose fibers form a uniformly regular family over the base. The simplest way to define this is to require that for each point $s\in S$, the fiber $X_s=X\times_S\Spec\kappa(s)$ have no singular points. In other words, at no point may there be more tangent directions than the dimension of the fiber. In algebraic terms, if $(A, \mathfrak{m})$ is the Noetherian local ring at the point, then equality must hold in $\dim A\leq \dim_{A/\mathfrak{m}}\mathfrak{m}/\mathfrak{m}^2$, that is, $A$ must be a regular local ring. ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="54wmz" }) 

The problem is that a property of a family should behave well under base change, and in general this one does not: regularity at each point of the fiber $X_s$ can be lost after base change. It is known that this can be remedied by extending coefficients from the field $\kappa(s)$ to its algebraic closure $\overline{\kappa(s)}$ and considering the *geometric fiber* $X\times_S\Spec\overline{\kappa(s)}$ instead. The proof of this fact takes some work, however, so we use it only as motivation and go straight to the following definition.

::: Definition 1
A morphism of schemes $\varphi:X \rightarrow S$ locally of finite presentation is *smooth* if the following two conditions hold.

1. $\varphi$ is flat. ([§Flat Morphisms, ⁋Definition 1](/en/math/scheme_theory/flat_morphisms#def1){: data-lid="yfsab" })
2. For every $s\in S$, let $\overline{\kappa(s)}$ be the algebraic closure of the residue field $\kappa(s)$ and $\overline{s}:\Spec\overline{\kappa(s)} \rightarrow S$ the canonical morphism it induces. Then the geometric fiber

   $$X_{\overline{s}}=X\times_S\Spec\overline{\kappa(s)}$$

   is a *regular scheme*. That is, all of its local rings are regular local rings. ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="ok5fu" })
:::

The two conditions in this definition control different directions. Flatness guarantees that the fibers vary continuously along the base without jumps in dimension ([§Flat Morphisms, ⁋Proposition 17](/en/math/scheme_theory/flat_morphisms#prop17){: data-lid="py8m6" }), while the regularity of the geometric fibers guarantees that each fiber itself has no singular points.

The canonical morphism in the definition is the composite

$$\Spec \overline{\kappa(s)}\rightarrow \Spec \kappa(s)\rightarrow S$$

and the condition above is stronger than the same condition on $X_s$ itself. Concretely, $X_{\overline{s}} \rightarrow X_s$ is the projection in the cartesian square

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-1.svg width="12.49em" alt="base change" %}

obtained by base changing $X_s$ along $\Spec\overline{\kappa(s)} \rightarrow \Spec\kappa(s)$. The fiber of this morphism over $x\in X_s$ is

$$\Spec\kappa(x)\times_{\Spec \kappa(s)}\Spec \overline{\kappa(s)}=\Spec\bigl(\kappa(x)\otimes_{\kappa(s)}\overline{\kappa(s)}\bigr)$$

Since $\kappa(x)$ and $\overline{\kappa(s)}$ are both nonzero vector spaces over $\kappa(s)$, their tensor product is also nonzero, so this fiber is nonempty. As a set, the fiber is the preimage of $x$ ([§Fiber Products, ⁋Lemma 13](/en/math/scheme_theory/fiber_products#lem13){: data-lid="spqqe" }), so $X_{\overline{s}}\rightarrow X_s$ is surjective. In other words, the geometric fiber loses none of the points of $X_s$ and merely enlarges the coefficients, so requiring regularity on it includes a requirement at every point of $X_s$.

Smooth morphisms can also be described by the local freeness of the cotangent sheaf, and this is their most important characterization. To state it, for a scheme $Y$ and a point $y\in Y$ we define the *local dimension* $\dim_yY$ at $y$ to be the supremum of the dimensions of the irreducible components containing $y$. By definition, the dimension of $Y$ is the supremum of its local dimensions. If $Y$ is irreducible, then every point lies in a unique irreducible component, so $\dim_yY=\dim Y$. More generally, the same is true of an *equidimensional* scheme, one whose irreducible components all have the same dimension. The notion is nothing new, only a language for situations such as the union of a plane and a line $Y=V(\x\z,\y\z)\subseteq\mathbb{A}^3_\mathbb{K}$, whose two components have different dimensions. If $Y$ is of finite type over a field, then at a closed point $z$ we have $\dim\mathcal{O}_{Y,z}=\dim_zY$ by [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="g0ezd" }.

Apart from flatness, the smoothness condition is stated on the geometric fiber, so to rewrite it as a condition on $X$ we must first see what can be transferred. By definition, the local ring $(\mathcal{O}_{X_{\overline{s}}, \overline{x}}, \mathfrak{m}_{\overline{x}})$ is regular if the equality

$$\dim_{\kappa(\overline{x})}\mathfrak{m}_{\overline{x}}/\mathfrak{m}_{\overline{x}}^2=\dim \mathcal{O}_{X_{\overline{s}},\overline{x}}\tag{$\ast$}$$

holds ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="oh2pg" }). Immediately after [§Differentials and Cotangent Sheaves, ⁋Definition 8](/en/math/scheme_theory/sheaf_of_differentials#def8){: data-lid="8wnw1" }, we saw that for a $\mathbb{K}$-point $\overline{x}$, the space $\mathfrak{m}/\mathfrak{m}^2$ on the left-hand side is $\Omega_{X_{\overline{s}}/\mathbb{K}}\otimes\kappa(\overline{x})$. In our situation $\mathbb{K}=\overline{\kappa(s)}$ is algebraically closed, so every closed point is a $\mathbb{K}$-point and this applies. We have also just seen that the right-hand side equals $\dim_{\overline{x}} X_{\overline{s}}$, so what we want is a statement of the following form.

::: Lemma 2
Let $\varphi:X \rightarrow S$ be a morphism locally of finite presentation and let $x\in X$, $s=\varphi(x)$. Put $\mathbb{K}=\overline{\kappa(s)}$ and consider the geometric fiber $X_{\overline{s}}$. Then for any point $\overline{x}\in X_{\overline{s}}$ lying over $x$, we have

$$\dim_{\kappa(\overline{x})}\bigl(\Omega_{X_{\overline{s}}/\mathbb{K}}\otimes \kappa(\overline{x})\bigr)=\dim_{\kappa(x)}\bigl(\Omega_{X/S}\otimes \kappa(x)\bigr),\qquad \dim_{\overline{x}}X_{\overline{s}}=\dim_xX_s$$
:::
::: Proof
Since the cotangent sheaf commutes with base change ([§Differentials and Cotangent Sheaves, ⁋Proposition 5](/en/math/scheme_theory/sheaf_of_differentials#prop5){: data-lid="52pus" }), in the pullback diagram

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-2.svg width="8.29em" alt="pullback" %}

given by the geometric fiber, $\Omega_{X_{\overline{s}}/\mathbb{K}}$ is the pullback $\pi^\ast\Omega_{X/S}$ along $\pi$. Taking the fiber at a point is pulling back along the canonical morphism defined by that point. The composite of $\overline{x}:\Spec\kappa(\overline{x}) \rightarrow X_{\overline{s}}$ with $\pi$ is the canonical morphism $\Spec\kappa(\overline{x}) \rightarrow \Spec\kappa(x) \rightarrow X$ defined by $x$ and the field extension $\kappa(x)\hookrightarrow \kappa(\overline{x})$, so by the functoriality of pullback,

$$\Omega_{X_{\overline{s}}/\mathbb{K}}\otimes \kappa(\overline{x})=\overline{x}^\ast\pi^\ast\Omega_{X/S}=\bigl(\Omega_{X/S}\otimes \kappa(x)\bigr)\otimes_{\kappa(x)}\kappa(\overline{x})$$

The right-hand side is just the $\kappa(x)$-vector space $\Omega_{X/S}\otimes \kappa(x)$ with scalars extended to $\kappa(\overline{x})$, so the two dimensions agree. This is the first equality.

For the second equality, note first that the morphism $\Spec\mathbb{K} \rightarrow \Spec\kappa(s)$ given by an algebraic extension is integral. Since integrality is preserved under base change, $X_{\overline{s}} \rightarrow X_s$ is an integral surjective morphism. A component of $X_{\overline{s}}$ containing $\overline{x}$ therefore maps to the closure of its image by a dominant integral morphism, so by [§Dimension, ⁋Proposition 5](/en/math/scheme_theory/dimension#prop5){: data-lid="i6uc7" } it has the same dimension as that closure. The closure is contained in some component containing $x$, so clearly $\dim_{\overline{x}}X_{\overline{s}}\leq\dim_xX_s$. For the reverse inequality, take a component $W$ of $X_s$ containing $x$, with its reduced structure. Then $\overline{x}$ belongs to the base change $W_\mathbb{K}=W\times_{\Spec\kappa(s)}\Spec\mathbb{K}$. Write $W=\Spec A$. Then $A$ is a domain and $A\otimes_{\kappa(s)}\mathbb{K}$ is a free $A$-module, so if a minimal prime $\mathfrak{q}$ of the latter satisfied $\mathfrak{q}\cap A\neq 0$, then by [\[Commutative Algebra\] §System of Parameters, ⁋Lemma 8](/en/math/commutative_algebra/system_of_parameters#lem8){: data-lid="6f1aw" } there would be a prime lying over $0$ inside $\mathfrak{q}$, contradicting minimality. Hence each component of $W_\mathbb{K}$ dominates $W$, and the resulting morphism is integral, so by [§Dimension, ⁋Proposition 5](/en/math/scheme_theory/dimension#prop5){: data-lid="kziub" } the component has the same dimension as $W$. A component of $W_\mathbb{K}$ containing $\overline{x}$ is in turn contained in some component of $X_{\overline{s}}$ containing $\overline{x}$, so $\dim_{\overline{x}}X_{\overline{s}}\geq \dim W$. Taking the supremum over all components of $X_s$ containing $x$ yields $\dim_{\overline{x}}X_{\overline{s}}\geq\dim_xX_s$, and therefore $\dim_{\overline{x}}X_{\overline{s}}=\dim_xX_s$.
:::

Under the same hypotheses, the equality ($\ast$) can thus be understood as the condition

$$\dim_{\kappa(x)}\bigl(\Omega_{X/S}\otimes \kappa(x)\bigr)=\dim_xX_s$$

on the point $x$ of $X$. If $\Omega_{X/S}$ is locally free, the fiber dimension above is its rank, so the condition says that the rank coincides with the local dimension of the fiber. The lemma thus lets us read off smoothness from the local freeness of the cotangent sheaf.

::: Proposition 3
Let $\varphi:X \rightarrow S$ be a flat morphism locally of finite presentation. Suppose $\Omega_{X/S}$ is a locally free sheaf whose rank at each $x\in X$ equals the local dimension $\dim_xX_s$ of the fiber over $s=\varphi(x)$. Then $\varphi$ is smooth.
:::
::: Proof
Since $\varphi$ is flat, it suffices to show that for each $s\in S$ the geometric fiber $X_{\overline{s}}$ is regular. Put $\mathbb{K}=\overline{\kappa(s)}$.

We first verify the claim at a closed point $z$ of $X_{\overline{s}}$. Since $X_{\overline{s}}$ is locally of finite presentation over the algebraically closed field $\mathbb{K}$ ([§Fiber Products, ⁋Proposition 16](/en/math/scheme_theory/fiber_products#prop16){: data-lid="cly3h" }), we can choose an affine open subset $\Spec\bigl(\mathbb{K}[\x_1,\ldots, \x_n]/\mathfrak{a}\bigr)$ containing $z$. The ideal corresponding to $z$ is maximal, so by [\[Commutative Algebra\] §The Nullstellensatz, ⁋Lemma 5](/en/math/commutative_algebra/nullstellensatz#lem5){: data-lid="va6kv" } it is the image of $(\x_1-a_1,\ldots, \x_n-a_n)$ for some $a\in \mathbb{K}^n$, and hence $\kappa(z)=\mathbb{K}$. That is, $z$ is a $\mathbb{K}$-point, and immediately after [§Differentials and Cotangent Sheaves, ⁋Definition 8](/en/math/scheme_theory/sheaf_of_differentials#def8){: data-lid="4490w" } we saw that for such a point,

$$\Omega_{X_{\overline{s}}/\mathbb{K}}\otimes\kappa(z)\cong\mathfrak{m}_z/\mathfrak{m}_z^2$$

Now let $x$ be the image of $z$ in $X_s$. Since $\Omega_{X/S}$ is locally free, its fiber dimension at $x$ equals its rank, which by assumption is $\dim_x X_s$. By [Lemma 2](#lem2){: data-lid="g15ei" }, the left-hand side has this same dimension, and $\dim_xX_s=\dim_zX_{\overline{s}}$. Moreover $\dim_zX_{\overline{s}}=\dim\mathcal{O}_{X_{\overline{s}},z}$ because $z$ is a closed point, so we obtain

$$\dim_{\kappa(z)}\mathfrak{m}_z/\mathfrak{m}_z^2=\dim \mathcal{O}_{X_{\overline{s}},z}$$

A regular local ring is a Noetherian local ring whose maximal ideal is generated by as many elements as its dimension ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="5qx67" }), and by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="ish3d" } this is equivalent to the equality above, so $\mathcal{O}_{X_{\overline{s}},z}$ is a regular local ring.

Now let $\overline{x}\in X_{\overline{s}}$ be an arbitrary point and choose a closed point $z$ in $\cl(\overline{x})$ (by [§Dimension, ⁋Proposition 11](/en/math/scheme_theory/dimension#prop11){: data-lid="jop3c" }, a nonempty locally closed subset always contains a closed point). Every open neighborhood of $z$ contains $\overline{x}$, so $\mathcal{O}_{X_{\overline{s}},\overline{x}}$ is a localization of $\mathcal{O}_{X_{\overline{s}},z}$. Since a localization of a regular local ring is regular ([\[Commutative Algebra\] §Homological Criterion for Regularity, ⁋Corollary 4](/en/math/commutative_algebra/homological_criterion_for_regularity#cor4){: data-lid="vzos9" }), $\mathcal{O}_{X_{\overline{s}},\overline{x}}$ is also a regular local ring, and hence $X_{\overline{s}}$ is a regular scheme.
:::

Under the conditions of [Proposition 3](#prop3){: data-lid="m4w93" }, the rank of $\Omega_{X/S}$ is called the *relative dimension* of $\varphi$. Intuitively, it measures the dimension of the tangent space of $\varphi$ in the fiber direction. Since the fiber of the relative tangent bundle $\Omega_{X/S}^\vee$ at $x$ is precisely the Zariski tangent space of $X_s$ at $x$ ([§Differentials and Cotangent Sheaves, ⁋Definition 8](/en/math/scheme_theory/sheaf_of_differentials#def8){: data-lid="5hqqz" }), saying that the relative dimension is $r$ means that this tangent space is $r$-dimensional at each point.

Any scheme morphism $\varphi: X \rightarrow S$ locally of finite presentation can be written locally in the form

$$\Spec\bigl(A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_r)\bigr)\rightarrow \Spec A$$

The next theorem shows that in this situation, if the rank of the Jacobian matrix at $x\in X$ matches the number $r$ of equations defining $X$, then $\varphi$ is a smooth morphism of relative dimension $n-r$ on some neighborhood of $x$.

::: Theorem 4 (Jacobian criterion)
Over $S=\Spec A$, let

$$X=\Spec\bigl(A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_r)\bigr)$$

and let $x\in X$ be a point. If the Jacobian matrix

$$J=\Bigl(\frac{\partial f_i}{\partial \x_j}\Bigr)_{\substack{1\leq i\leq r\\ 1\leq j\leq n}}$$

at $x$ has rank $r$ over $\kappa(x)$, then $\varphi:X \rightarrow S$ is a smooth morphism of relative dimension $n-r$ on some open neighborhood of $x$.
:::
::: Proof
By [Proposition 3](#prop3){: data-lid="qnrus" }, we must show that on some neighborhood of $x$, the morphism $\varphi$ is flat, $\Omega_{X/S}$ is a locally free sheaf of rank $n-r$, and the fiber has local dimension $n-r$ at each point. We first factor $\varphi$ as in the diagram

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-3.svg width="6.05em" alt="factorization" %}

Here $\mathbb{A}_S^n \rightarrow S$ is the canonical structure map, and the horizontal arrow $X\hookrightarrow \mathbb{A}_S^n$ is the closed embedding of $X$ as the closed subscheme defined by $(f_1,\ldots, f_r)$. Setting

$$B=A[\x_1,\ldots, \x_n],\qquad \mathfrak{a}=(f_1,\ldots, f_r), \qquad C=B/\mathfrak{a}$$

we have $\mathbb{A}^n_S=\Spec B$ and $X=\Spec C$. By [§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="bpuhc" } there is an exact sequence

$$\mathfrak{a}/\mathfrak{a}^2 \overset{\bar{d}}{\rightarrow} \Omega_{B/A}\otimes_BC \rightarrow \Omega_{C/A} \rightarrow 0$$

By [§Differentials and Cotangent Sheaves, ⁋Proposition 9](/en/math/scheme_theory/sheaf_of_differentials#prop9){: data-lid="78jjn" }, $\Omega_{B/A}$ is a free $B$-module of rank $n$ with basis $\dd{\x_1},\ldots, \dd{\x_n}$, so $\Omega_{B/A}\otimes_BC$ is a free $C$-module of rank $n$ with the same basis. In terms of this canonical basis, $\bar{d}$ is given by

$$\bar{d}: \mathfrak{a}/ \mathfrak{a}^2\rightarrow \Omega_{B/A}\otimes_BC;\qquad f_i+\mathfrak{a}^2\mapsto \dd{f_i}=\sum_j\frac{\partial f_i}{\partial \x_j}\dd{\x_j}$$

Composing $\bar{d}$ with the surjective $C$-module homomorphism

$$\pi: C^{\oplus r} \rightarrow \mathfrak{a}/\mathfrak{a}^2;\qquad e_i\mapsto f_i+\mathfrak{a}^2$$

we obtain the map

$$\bar{d}\circ\pi: C^{\oplus r}\rightarrow \mathfrak{a}/\mathfrak{a}^2\rightarrow \Omega_{B/A}\otimes_BC;\qquad e_i\mapsto \sum_j\frac{\partial f_i}{\partial \x_j}\dd{\x_j}$$

The Jacobian matrix in the statement is the transpose of the matrix representing this map with respect to the bases $e_i$ and $\dd{\x_j}$, and each of its entries is a function on $X$.

By hypothesis $J$ has full rank, so there exist indices $j_1,\ldots, j_r$ such that the $r\times r$ minor $\Delta_{j_1,\ldots,j_r}$ formed by those columns is nonzero at $x$. Let $\pr_{j_1,\ldots,j_r}$ be the projection from $\Omega_{B/A}\otimes_BC$ onto the submodule generated by the basis elements $\dd{\x_{j_k}}$. By the matrix representation above, the matrix representing

$$\pr_{j_1,\ldots,j_r}\circ\bar{d}\circ\pi: C^{\oplus r}\rightarrow\mathfrak{a}/\mathfrak{a}^2\rightarrow \Omega_{B/A}\otimes_BC\rightarrow C^{\oplus r}$$

with respect to the $e_i$ is the transpose of the $r\times r$ matrix defining $\Delta_{j_1,\ldots,j_r}$. Hence, once we adjoin the inverse of this minor $\Delta=\Delta_{j_1,\ldots,j_r}$, the map

$$(\pr_{j_1,\ldots,j_r}\circ\bar{d}\circ\pi)_\Delta: C_\Delta^{\oplus r}\rightarrow C_\Delta^{\oplus r}$$

becomes an automorphism ([\[Multilinear Algebra\] §Determinants, ⁋Corollary 3](/en/math/multilinear_algebra/determinants#cor3){: data-lid="aivf2" }). Therefore $\pi_\Delta$ must be injective. Since $\pi$ was surjective to begin with, $\pi_\Delta$ is an isomorphism of $C_\Delta$-modules, and so $(\mathfrak{a}/\mathfrak{a}^2)_\Delta$ is a free $C_\Delta$-module of rank $r$. Moreover,

$$\bigl((\pr_{j_1,\ldots,j_r}\circ\bar{d}\circ\pi)_\Delta^{-1}\circ \pr_{j_1,\ldots, j_r}\bigr)\circ(\bar{d}\circ\pi)_\Delta=\id_{C_\Delta^{\oplus r}}$$

so composing with $\pi_\Delta$ on the left and $\pi_\Delta^{-1}$ on the right, we get

$$\left(\pi_\Delta\circ (\pr_{j_1,\ldots,j_r}\circ\bar{d}\circ\pi)_\Delta^{-1}\circ \pr_{j_1,\ldots, j_r}\right)\circ\bar{d}_\Delta=\id_{(\mathfrak{a}/\mathfrak{a}^2)_\Delta}$$

which shows that $\bar{d}_\Delta$ is a split injection. In general, by [\[Multilinear Algebra\] §Exact Sequences, ⁋Proposition 10](/en/math/multilinear_algebra/exact_sequences#prop10){: data-lid="ouxg3" }, the cokernel of the split injection $\bar{d}_\Delta$ is given by the kernel of its retraction. Here $\pi_\Delta$ and $(\pr_{j_1,\ldots,j_r}\circ\bar{d}\circ\pi)_\Delta^{-1}$ are both isomorphisms, so this is precisely the kernel of $(\pr_{j_1,\ldots,j_r})_\Delta$, that is, the free submodule of rank $n-r$ generated by those $\dd{\x_j}$ with $j\notin\{j_1,\ldots, j_r\}$. Since the tensor product preserves cokernels, this kernel must be $\Omega_{C/A}\otimes_CC_\Delta$, and therefore $\Omega_{C/A}$ is a locally free sheaf of rank $n-r$ on $D(\Delta)=\Spec C_\Delta$.

To apply [Proposition 3](#prop3){: data-lid="p395b" }, it remains to show that $\varphi$ is flat on some open neighborhood of $x$ and that at each point of that neighborhood the fiber has local dimension $n-r$. We begin with flatness, and for this we first reduce to the case where $A$ is Noetherian. This is possible because the information we need is contained not in all of $A$ but in the $\mathbb{Z}$-subalgebra $A_0\subseteq A$ generated by the coefficients of $f_1,\ldots, f_r$. By [\[Commutative Algebra\] §Basic Notions, ⁋Corollary 13](/en/math/commutative_algebra/basic_notions#cor13){: data-lid="x9brn" }, $A_0$ is Noetherian, and setting $C_0=A_0[\x_1,\ldots, \x_n]/(f_1,\ldots, f_r)$ we have $C=C_0\otimes_{A_0}A$. By the definition of $A_0$, $J$ can also be regarded as a matrix over $C_0$, and hence so can its minor $\Delta$. Let $x_0$ be the image in $\Spec C_0$ of the point $x$ in question. The corresponding prime ideal is the preimage of the prime ideal corresponding to $x$, so $\Delta$ is still nonzero at $x_0$, and hence $J$ still has full rank $r$ at $x_0$. In other words, all the hypotheses carry over to $X_0$ and $S_0$. If we can show under these hypotheses that $\varphi_0: X_0\rightarrow S_0$ is flat, then the flatness of $\varphi$ follows, since flatness is preserved under base change.

We may therefore assume that $A$ is Noetherian from the start. Take an arbitrary point $x$ of $X$ and its image $s=\varphi(x)$, and regard $x$ as a point of $\mathbb{A}_S^n=\Spec B$. Let $\mathfrak{p}$ be the corresponding prime ideal of $B$ and $\mathfrak{q}$ the prime ideal of $A$ corresponding to $s$; then $\mathfrak{q}=\mathfrak{p}\cap A$ by the definition of the structure map. Our goal is to apply [\[Commutative Algebra\] §Flatness and Localization, ⁋Corollary 4](/en/math/commutative_algebra/local_criterion_for_flatness#cor4){: data-lid="huyie" } to the *Noetherian* local ring $(A_\mathfrak{q}, \mathfrak{q}A_\mathfrak{q})$, the local *Noetherian* algebra $(B_\mathfrak{p}, \mathfrak{p}B_\mathfrak{p})$ over it, and $B_\mathfrak{p}$ regarded as a module over itself together with the elements $f_1,\ldots, f_r$ of $\mathfrak{p}B_\mathfrak{p}$. Geometrically, the picture is as follows. The ring $A_\mathfrak{q}$ is the local ring $\mathcal{O}_{S, s}$ at $s=\varphi(x)$, and likewise $B_\mathfrak{p}$ is the local ring $\mathcal{O}_{\mathbb{A}_S^n, x}$ at $x\in X\subset \mathbb{A}_S^n$, whose maximal ideal $\mathfrak{p}B_\mathfrak{p}$ consists of the functions vanishing at $x$. The ideal $\mathfrak{q}B_\mathfrak{p}$ is generated by the pullbacks along $\varphi$ of the functions on $S$ vanishing at $s$, and the quotient $B_\mathfrak{p}/\mathfrak{q}B_\mathfrak{p}$ is the local ring at $x$ of the fiber over $s$. Since $x$ is a point of the zero set $X$ cut out by $f_1,\ldots, f_r$, all the $f_i$ belong to $\mathfrak{p}B_\mathfrak{p}$. The corollary then says the following: if $B_\mathfrak{p}$ is a flat $A_\mathfrak{q}$-module and the $f_i$ form a regular sequence in $B_\mathfrak{p}/\mathfrak{q}B_\mathfrak{p}$, then they already form a regular sequence in $B_\mathfrak{p}$, and the local ring at $x$ of the zero set they cut out is flat over $A_\mathfrak{q}$.

Since $B$ is a free $A$-module, it is immediate that $B_\mathfrak{p}$ is a flat $A_\mathfrak{q}$-module. Hence we only have to show that the images of $f_1,\ldots, f_r$ form a regular sequence in $R=B_\mathfrak{p}/\mathfrak{q}B_\mathfrak{p}$. We write $\mathfrak{m}$ for the maximal ideal of $R$.

In $B/\mathfrak{q}B=(A/\mathfrak{q})[\x_1,\ldots, \x_n]$ the nonzero elements of $A/\mathfrak{q}$ all lie outside $\mathfrak{p}$, so $R$ is the localization of $\kappa(\mathfrak{q})[\x_1,\ldots, \x_n]$ at the prime ideal induced by $\mathfrak{p}$. Since this polynomial ring is a regular ring by [\[Commutative Algebra\] §Homological Criterion for Regularity, ⁋Corollary 6](/en/math/commutative_algebra/homological_criterion_for_regularity#cor6){: data-lid="mpu9m" }, $R$ is a regular local ring with residue field $\kappa(\mathfrak{p})=\kappa(x)$ ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="07jas" }). Let $\bar{f}_i\in\mathfrak{m}$ denote the image of $f_i$ in $R$. Since $R$ is a regular local ring, $\mathfrak{m}$ is generated by $\dim R$ elements, and by [\[Commutative Algebra\] §Regular Local Rings, ⁋Corollary 3](/en/math/commutative_algebra/regular_local_rings#cor3){: data-lid="voa5e" } such generators form a regular sequence. We will therefore construct a regular system of parameters containing $\bar{f}_1,\ldots, \bar{f}_r$ and conclude from the fact that an initial segment of a regular sequence is again a regular sequence.

So we must produce $\dim R$ generators of $\mathfrak{m}$, and for this it suffices to find elements generating $\mathfrak{m}/\mathfrak{m}^2$ as a $\kappa(\mathfrak{p})$-vector space ([\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="861pv" }). Applying [§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="0vnss" } to the $\kappa(\mathfrak{q})$-algebra $R$ and its ideal $\mathfrak{m}$, we obtain the conormal exact sequence

$$\mathfrak{m}/\mathfrak{m}^2\rightarrow\Omega_{R/\kappa(\mathfrak{q})}\otimes_R\kappa(\mathfrak{p})\rightarrow \Omega_{\kappa(\mathfrak{p})/\kappa(\mathfrak{q})}\rightarrow 0$$

whose first morphism is given by $u+\mathfrak{m}^2\mapsto\dd{u}$. Since $R$ is a localization of $\kappa(\mathfrak{q})[\x_1,\ldots, \x_n]$, by [\[Commutative Algebra\] §Differentials, ⁋Proposition 7](/en/math/commutative_algebra/differentials#prop7){: data-lid="4y6rf" } and [§Differentials and Cotangent Sheaves, ⁋Proposition 9](/en/math/scheme_theory/sheaf_of_differentials#prop9){: data-lid="3zlnf" }, $\Omega_{R/\kappa(\mathfrak{q})}$ is a free $R$-module with basis $\dd{\x_1},\ldots, \dd{\x_n}$. Hence, writing $u(\mathfrak{p})$ for the image of $u\in R$ in $\kappa(\mathfrak{p})$, this morphism is the $\kappa(\mathfrak{p})$-linear map

$$\mathfrak{m}/\mathfrak{m}^2 \rightarrow \kappa(\mathfrak{p})^{\oplus n};\qquad u\mapsto \sum_j\frac{\partial u}{\partial \x_j}(\mathfrak{p})\dd{\x_j}$$

In particular, this map sends the class of $\bar{f}_i$ to the $i$-th row of $J$. By the Jacobian hypothesis these images are linearly independent, so the classes of the $\bar{f}_i$ are linearly independent as well. Completing them to a basis of $\mathfrak{m}/\mathfrak{m}^2$ yields the desired basis of $\mathfrak{m}$. By the preceding arguments, $f_1,\ldots, f_r$ then form a regular sequence in $B_\mathfrak{p}$, and the quotient $C_\mathfrak{p}=B_\mathfrak{p}/\mathfrak{a}B_\mathfrak{p}$ is flat over $A_\mathfrak{q}$. That is, $\varphi$ is flat at $x$ ([§Flat Morphisms, ⁋Definition 1](/en/math/scheme_theory/flat_morphisms#def1){: data-lid="monpj" }), and therefore, by [§Flat Morphisms, ⁋Theorem 20](/en/math/scheme_theory/flat_morphisms#thm20){: data-lid="1ueac" }, $\varphi$ is flat on some open neighborhood of $x$.

Let $U$ be the intersection of this open neighborhood with the $D(\Delta)$ obtained earlier. On $U$, $\varphi$ is flat and $\Omega_{C/A}$ is locally free of rank $n-r$. To apply [Proposition 3](#prop3){: data-lid="knnxx" }, the last thing we need is that the fiber has local dimension $n-r$ at each point of $U$, and this follows by repeating the fiber argument above at the other points of $U$. For a point $y$ of $U$ and $s'=\varphi(y)$, let $\eta$ be the generic point of a component of the fiber $X_{s'}$ passing through $y$. Then $\Delta$ is also invertible at $\eta$, so $J$ has rank $r$ there, and by the same argument the classes of $\bar{f}_1,\ldots, \bar{f}_r$ are linearly independent in $\mathfrak{m}_\eta/\mathfrak{m}_\eta^2$ for the regular local ring $\mathcal{O}_{\mathbb{A}^n_{\kappa(s')},\eta}$. Thus the codimension of that component, which is $\dim\mathcal{O}_{\mathbb{A}^n_{\kappa(s')},\eta}$, is at least $r$. Since $\eta$ is a minimal prime containing $(\bar{f}_1,\ldots, \bar{f}_r)$, [\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="8s64p" } gives the reverse inequality, so the codimension is exactly $r$. By the dimension formula ([\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="o2py6" }) the component then has dimension $n-r$. Hence at each point of $U$ the local dimension of the fiber coincides with the rank, and by [Proposition 3](#prop3){: data-lid="q7l6z" }, $\varphi$ is a smooth morphism of relative dimension $n-r$.
:::

The essential content of this proof is contained in the diagram

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-3.svg width="6.05em" alt="factorization" %}

and counting dimensions along it clarifies the role of each piece. We view $X\rightarrow S$ as the closed subscheme of the relative affine space $\mathbb{A}^n_S \rightarrow S$ cut out by the equations $f_1,\ldots, f_r$, and the hypothesis that the Jacobian has rank $r$ guarantees that these $r$ conditions do not overlap. The remaining number $n-r$ is then both the rank of $\Omega_{X/S}$, the quotient of the free module of rank $n$ generated by $\dd{\x_1},\ldots, \dd{\x_n}$ by the linearly independent elements $\dd{f_1},\ldots, \dd{f_r}$, and the dimension of the fiber, which is cut out in codimension $r$. The condition required by [Proposition 3](#prop3){: data-lid="g1otu" } is precisely that these two values agree.

The proof also showed along the way that $f_1,\ldots, f_r$ form a regular sequence in $\mathcal{O}_{\mathbb{A}^n_S,x}$, which means that $X\hookrightarrow \mathbb{A}^n_S$ is a complete intersection of codimension $r$ near $x$ ([§Complete Intersections, ⁋Definition 1](/en/math/scheme_theory/complete_intersections#def1){: data-lid="75ixy" }). In the next section we will show that every smooth morphism can be written locally in the form of [Theorem 4](#thm4){: data-lid="c33s8" } ([Theorem 6](#thm6){: data-lid="3r6te" }), from which it follows that a smooth morphism is always locally a complete intersection of this kind.

## Local Structure of Smooth Morphisms

[Theorem 4](#thm4){: data-lid="xsd1y" } gives smoothness once we have a presentation by equations satisfying the Jacobian condition. Conversely, we can show that every smooth morphism is locally of this form. We begin with the case where the base is a field. Here smoothness amounts to the regularity of the geometric fiber alone, so all that remains is to translate that regularity into the rank of a Jacobian.

::: Lemma 5
For a field $\mathbb{K}$, its algebraic closure $\overline{\mathbb{K}}$, and polynomials $g_1,\ldots, g_m\in \mathbb{K}[\x_1,\ldots, \x_n]$, let

$$X=\Spec\bigl(\mathbb{K}[\x_1,\ldots, \x_n]/(g_1,\ldots, g_m)\bigr)$$

and suppose that the base change $X_{\overline{\mathbb{K}}}=X\times_{\Spec\mathbb{K}}\Spec\overline{\mathbb{K}}$ is a regular scheme. Then for any $x\in X$, there exist $c=n-\dim_xX$ indices $i_1,\ldots, i_c$ and $h\in \mathbb{K}[\x_1,\ldots, \x_n]$ such that $x\in D(h)$, the scheme $X$ coincides over $D(h)$ with the closed subscheme of $\mathbb{A}^n_\mathbb{K}$ defined by $g_{i_1},\ldots, g_{i_c}$, and some $c\times c$ minor $\Delta$ of the Jacobian $(\partial g_{i_k}/\partial \x_j)$ is invertible over $D(h)$.
:::
::: Proof
As in the proof of [Theorem 4](#thm4){: data-lid="iu7es" }, write $\mathfrak{a}=(g_1,\ldots, g_m)$ and regard $X_{\overline{\mathbb{K}}}$ as the closed subscheme of $\mathbb{A}^n_{\overline{\mathbb{K}}}$ defined by $\mathfrak{a}\overline{\mathbb{K}}[\x_1,\ldots, \x_n]$. We saw in the proof of [Lemma 2](#lem2){: data-lid="e12vg" } that $X_{\overline{\mathbb{K}}} \rightarrow X$ is surjective, so for the given $x$ we may choose a point $\overline{x}\in X_{\overline{\mathbb{K}}}$ lying over it.

By assumption the local rings of $X_{\overline{\mathbb{K}}}$ are regular, and in particular domains ([\[Commutative Algebra\] §Regular Local Rings, ⁋Corollary 1](/en/math/commutative_algebra/regular_local_rings#cor1){: data-lid="kf250" }). Thus each point belongs to a unique irreducible component, and the local dimension at the point is the dimension of that component. Let $Z$ be the component containing $\overline{x}$, and let $d=\dim Z$ be its dimension. The closure $\cl(\overline{x})$ of $\overline{x}$ in $X_{\overline{\mathbb{K}}}$ is a closed subset contained in $Z$, and by the second result of [§Dimension, ⁋Proposition 11](/en/math/scheme_theory/dimension#prop11){: data-lid="mpmxy" } it contains a closed point $z$ of $X_{\overline{\mathbb{K}}}$. By [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="mia36" } we have $\dim\mathcal{O}_{X_{\overline{\mathbb{K}}},z}=d$. Also, since $\overline{\mathbb{K}}$ is algebraically closed, by [\[Commutative Algebra\] §The Nullstellensatz, ⁋Lemma 5](/en/math/commutative_algebra/nullstellensatz#lem5){: data-lid="jd260" } the maximal ideal corresponding to $z$ is the image of $(\x_1-a_1,\ldots, \x_n-a_n)$ for some $a\in \overline{\mathbb{K}}^n$; in particular $\kappa(z)=\overline{\mathbb{K}}$.

We now compute the rank of the Jacobian at $z$. In the conormal exact sequence of the closed embedding $X_{\overline{\mathbb{K}}}\hookrightarrow \mathbb{A}^n_{\overline{\mathbb{K}}}$, the middle term is a free module of rank $n$ with basis $\dd{\x_1},\ldots, \dd{\x_n}$. Since the defining ideal is generated by $g_1,\ldots, g_m$, the image of the first morphism $\bar{d}$ is generated by the elements $\dd{g_i}=\sum_j(\partial g_i/\partial \x_j)\dd{\x_j}$. Tensoring this sequence with $\kappa(z)$ yields

$$\Omega_{X_{\overline{\mathbb{K}}}/\overline{\mathbb{K}}}\otimes\kappa(z)\cong\coker\bigl(\kappa(z)^{\oplus m} \rightarrow \kappa(z)^{\oplus n}\bigr)$$

where the morphism on the right is the transpose of the Jacobian $J=(\partial g_i/\partial \x_j)$ at $z$. Since $z$ is a $\overline{\mathbb{K}}$-point, the left-hand side is $\mathfrak{m}_z/\mathfrak{m}_z^2$ (immediately after [§Differentials and Cotangent Sheaves, ⁋Definition 8](/en/math/scheme_theory/sheaf_of_differentials#def8){: data-lid="319sn" }), and since $\mathcal{O}_{X_{\overline{\mathbb{K}}},z}$ is a regular local ring, its dimension is $\dim\mathcal{O}_{X_{\overline{\mathbb{K}}},z}=d$ ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="k3if7" }). Hence $\rank J(z)=n-d$. Let $c$ denote this value. Then $J(z)$ has a nonzero $c\times c$ minor $\Delta\in \mathbb{K}[\x_1,\ldots, \x_n]$. Let $i_1,\ldots, i_c$ be the indices defining it, and set $f_k=g_{i_k}$. Let $\mathfrak{a}'=(f_1,\ldots, f_c)$ and $X'=\Spec\bigl(\mathbb{K}[\x_1,\ldots, \x_n]/\mathfrak{a}'\bigr)$. Since $\mathfrak{a}'\subseteq \mathfrak{a}$, $X$ is a closed subscheme of $X'$, and our claim is that this inclusion is an equality near $x$.

We first verify the claim in the local ring at $z$. Let $R=\mathcal{O}_{\mathbb{A}^n_{\overline{\mathbb{K}}},z}$ be the localization of $\overline{\mathbb{K}}[\x_1,\ldots, \x_n]$ at the maximal ideal corresponding to $z$, which is a regular local ring of dimension $n$ with residue field $\overline{\mathbb{K}}$. Since $X_{\overline{\mathbb{K}}}$ and $X'_{\overline{\mathbb{K}}}$ are the closed subschemes of $\mathbb{A}^n_{\overline{\mathbb{K}}}$ cut out by $\mathfrak{a}$ and $\mathfrak{a}'$ respectively, their local rings at $z$ are the quotients of $R$ by these two ideals

$$\mathcal{O}_{X_{\overline{\mathbb{K}}},z}=R/\mathfrak{a}R,\qquad R'=\mathcal{O}_{X'_{\overline{\mathbb{K}}},z}=R/\mathfrak{a}'R$$

and what we will show at $z$ is that the two ideals coincide, that is, $\mathfrak{a}R=\mathfrak{a}'R$. As in the proof of [Theorem 4](#thm4){: data-lid="irafs" }, the condition $\Delta(z)\neq 0$ implies that the classes of $f_1,\ldots, f_c$ are linearly independent in $\mathfrak{m}_R/\mathfrak{m}_R^2$, and hence $\mathfrak{m}_R$ is generated by these together with $n-c$ other elements. Then the maximal ideal of $R'$ is generated by $n-c$ elements, so by [\[Commutative Algebra\] §Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="8hzzm" } we have $\dim R'\leq n-c=d$. But $\mathcal{O}_{X_{\overline{\mathbb{K}}},z}$ is a quotient of $R'$ and has dimension $d$, so $\dim R'\geq d$, and therefore $\dim R'=d$. That is, the maximal ideal of $R'$ is generated by $\dim R'$ elements, so $R'$ is a regular local ring ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="6v35a" }), and in particular a domain. Now suppose, contrary to the claim, that the kernel $\mathfrak{b}=\mathfrak{a}R/\mathfrak{a}'R$ of the surjection $R' \rightarrow \mathcal{O}_{X_{\overline{\mathbb{K}}},z}$ is nonzero. The prime ideals of $R'/\mathfrak{b}$ are the prime ideals of $R'$ containing $\mathfrak{b}$, and all chains of these start at a minimal prime over $\mathfrak{b}$. Hence there is a minimal prime $\mathfrak{p}$ over $\mathfrak{b}$ with $\dim R'/\mathfrak{b}=\dim R'/\mathfrak{p}$. Since $\mathfrak{b}\subseteq\mathfrak{p}$ and $\mathfrak{b}\neq 0$ by assumption, we have $\mathfrak{p}\neq 0$. But $R'$ is a domain, so $0$ is also a prime ideal of $R'$, and we may prepend $0\subsetneq\mathfrak{p}$ to a chain of length $\dim R'/\mathfrak{p}$ in $R'/\mathfrak{p}$ to obtain $\dim R'\geq \dim R'/\mathfrak{p}+1$. This gives $\dim\mathcal{O}_{X_{\overline{\mathbb{K}}},z}<\dim R'=d$, a contradiction, so $\mathfrak{b}=0$ and the claim holds at $z$. Now $\mathfrak{b}$ is the stalk at $z$ of the ideal sheaf of $X_{\overline{\mathbb{K}}}\subseteq X'_{\overline{\mathbb{K}}}$. This sheaf is generated by the images of $g_1,\ldots, g_m$ and is therefore of finite type, so $\mathfrak{b}=0$ implies that it vanishes over some open neighborhood of $z$. Since $z\in \cl(\overline{x})$ by the choice of $z$, this neighborhood contains $\overline{x}$.

Finally we descend to $\mathbb{K}$. Let $\mathcal{J}$ be the ideal sheaf of $X\subseteq X'$. Since $\mathbb{K} \rightarrow \overline{\mathbb{K}}$ is flat, the base change of $\mathcal{J}$ to $\overline{\mathbb{K}}$ is the ideal sheaf of $X_{\overline{\mathbb{K}}}\subseteq X'_{\overline{\mathbb{K}}}$, and therefore $\mathcal{J}_x\otimes_{\mathcal{O}_{X',x}}\mathcal{O}_{X'_{\overline{\mathbb{K}}},\overline{x}}=0$. But $\mathcal{O}_{X',x} \rightarrow \mathcal{O}_{X'_{\overline{\mathbb{K}}},\overline{x}}$ is a flat local homomorphism, so by [§Flat Morphisms, ⁋Lemma 15](/en/math/scheme_theory/flat_morphisms#lem15){: data-lid="vssf9" } tensoring along it sends no nonzero module to zero, and hence $\mathcal{J}_x=0$. Since $\mathcal{J}$ is also of finite type, it vanishes over some principal open neighborhood of $x$. Moreover, $D(\Delta)$ is an open set containing $z$ and hence $\overline{x}$, and since $\kappa(x)\hookrightarrow\kappa(\overline{x})$ we have $\Delta(x)\neq 0$. Taking $D(h)$ to be the intersection of this principal open neighborhood with $D(\Delta)$, we obtain all the desired properties. Finally, applying [Lemma 2](#lem2){: data-lid="qqim3" } to $S=\Spec\mathbb{K}$ gives $d=\dim_{\overline{x}}X_{\overline{\mathbb{K}}}=\dim_xX$, so $c=n-\dim_xX$.
:::

When the base is a general scheme, we obtain this presentation over the fiber and then lift it in the direction of the base. This second step is where flatness is needed.

::: Theorem 6 (Local structure)
Let $\varphi:X \rightarrow S$ be a smooth morphism, and let $x\in X$ and $s=\varphi(x)$. Then there exist an affine open neighborhood $\Spec A$ of $s$ and an open neighborhood of $x$ lying over it that is isomorphic, as an $S$-scheme, to

$$\Spec\Bigl(\bigl(A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_c)\bigr)_g\Bigr)$$

Here some $c\times c$ minor of the Jacobian $(\partial f_i/\partial \x_j)$ is invertible in this ring, and $c=n-\dim_xX_s$.
:::
::: Proof
Since the problem is local, we may assume that $S=\Spec A$ and that $x$ lies in an affine open $\Spec C$. Since $\varphi$ is locally of finite presentation, we may also write $C=A[\x_1,\ldots, \x_n]/(u_1,\ldots, u_m)$. Set $\mathfrak{a}=(u_1,\ldots, u_m)$.

The fiber $X_s$ is the quotient of $\kappa(s)[\x_1,\ldots, \x_n]$ by the images $\overline{u}_i$ of the $u_i$, and since $\varphi$ is smooth, its base change $X_{\overline{s}}$ is regular. We can therefore apply [Lemma 5](#lem5){: data-lid="uztng" } to $\mathbb{K}=\kappa(s)$ and $\overline{u}_1,\ldots, \overline{u}_m$. This gives $c=n-\dim_xX_s$ indices $i_1,\ldots, i_c$ such that over some open neighborhood of $x$ the fiber $X_s$ coincides with the closed subscheme defined by $\overline{u}_{i_1},\ldots, \overline{u}_{i_c}$, and the $c\times c$ minor given by these indices is invertible over it. As in the construction in [Lemma 5](#lem5){: data-lid="vdbsw" }, set $f_k=u_{i_k}$ and let $\Delta$ be that minor computed in $A[\x_1,\ldots, \x_n]$. Since the reduction of $\Delta$ to $\kappa(s)$ is nonzero at $x$, we have $\Delta(x)\neq 0$. Now set $X'=\Spec\bigl(A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_c)\bigr)$. Since $(f_1,\ldots, f_c)\subseteq \mathfrak{a}$, $X$ is a closed subscheme of $X'$, and its ideal sheaf $\mathcal{I}$ is generated by the images of $u_1,\ldots, u_m$, hence of finite type. We show that $\mathcal{I}_x=0$.

Consider the exact sequence of $\mathcal{O}_{S,s}$-modules

$$0 \rightarrow \mathcal{I}_x \rightarrow \mathcal{O}_{X',x} \rightarrow \mathcal{O}_{X,x} \rightarrow 0$$

Since $\varphi$ is flat, $\mathcal{O}_{X,x}$ is a flat $\mathcal{O}_{S,s}$-module ([§Flat Morphisms, ⁋Definition 1](/en/math/scheme_theory/flat_morphisms#def1){: data-lid="i6qvo" }). In particular, $\mathfrak{m}_s\otimes_{\mathcal{O}_{S,s}}\mathcal{O}_{X,x} \rightarrow \mathcal{O}_{X,x}$ is injective, so by [\[Commutative Algebra\] §Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="dg84e" } we have $\Tor_1^{\mathcal{O}_{S,s}}(\kappa(s), \mathcal{O}_{X,x})=0$. Therefore the sequence above remains exact on the left after applying $-\otimes_{\mathcal{O}_{S,s}}\kappa(s)$, and in particular $\mathcal{I}_x/\mathfrak{m}_s\mathcal{I}_x$ is the kernel of $\mathcal{O}_{X'_s,x} \rightarrow \mathcal{O}_{X_s,x}$. But by [Lemma 5](#lem5){: data-lid="518wq" }, $X_s=X'_s$ near $x$, so this kernel is zero, and hence $\mathcal{I}_x=\mathfrak{m}_s\mathcal{I}_x$. Now since $\mathfrak{m}_s\mathcal{O}_{X',x}\subseteq\mathfrak{m}_x$ and $\mathcal{I}_x$ is finitely generated, by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="mjqyp" } we have $\mathcal{I}_x=0$. Since $\mathcal{I}$ is of finite type, it vanishes on some open neighborhood of $x$, and $X$ and $X'$ coincide on any principal open $D(g_1)$ chosen inside that neighborhood. Setting $g=\Delta g_1$ gives the desired presentation.
:::

The converse of [Proposition 3](#prop3){: data-lid="uvwcj" } now follows, which completes the characterization of smooth morphisms by the cotangent sheaf.

::: Theorem 7
For a morphism $\varphi:X \rightarrow S$ locally of finite presentation, the following are equivalent.

1. $\varphi$ is smooth.
2. $\varphi$ is flat, $\Omega_{X/S}$ is a locally free sheaf, and its rank at each $x\in X$ equals the local dimension $\dim_xX_s$ of the fiber over $s=\varphi(x)$.
:::
::: Proof
That the second condition implies the first is [Proposition 3](#prop3){: data-lid="dqp0c" }.

Conversely, suppose $\varphi$ is smooth. Flatness is already part of [Definition 1](#def1){: data-lid="ukorv" }. Fix a point $x\in X$ and let $s=\varphi(x)$. By [Theorem 6](#thm6){: data-lid="loxku" }, on some open neighborhood of $x$, $X$ is a localization of $A[\x_1,\ldots, \x_n]/(f_1,\ldots, f_c)$ on which some $c\times c$ minor of the Jacobian is invertible, where $c=n-\dim_xX_s$. The argument in the proof of [Theorem 4](#thm4){: data-lid="w7na9" } that deduced local freeness from the conormal exact sequence then applies verbatim, so on that neighborhood $\Omega_{X/S}$ is a locally free sheaf of rank $n-c$. That is, its rank is $\dim_xX_s$.
:::

What the proof of [Theorem 4](#thm4){: data-lid="d1fcl" } actually used was that the left morphism of the conormal exact sequence is not merely injective but a split injection. This property is not an accident of the chosen presentation by equations; it is equivalent to smoothness itself.

::: Proposition 8
Let $X\hookrightarrow \mathbb{A}^n_S$ be a closed embedding over $S=\Spec A$. Put $B=A[\x_1,\ldots, \x_n]$, let $\mathfrak{a}\subseteq B$ be the defining ideal, and set $C=B/\mathfrak{a}$. Then $\varphi:X \rightarrow S$ is smooth if and only if the conormal exact sequence ([§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="to93a" }) is exact on the left as well and splits, that is,

$$0 \rightarrow \mathfrak{a}/\mathfrak{a}^2 \overset{\bar{d}}{\rightarrow} \Omega_{B/A}\otimes_BC \rightarrow \Omega_{C/A} \rightarrow 0$$

is a split short exact sequence. In this case, $\mathfrak{a}/\mathfrak{a}^2$ and $\Omega_{C/A}$ are both finitely generated projective $C$-modules.
:::
::: Proof
First suppose $\varphi$ is smooth. By [Theorem 7](#thm7){: data-lid="u971p" }, $\Omega_{C/A}$ is locally free and finitely presented, hence a projective $C$-module, so the surjection on the right splits. What remains is to show that $\bar{d}$ is injective. The splitting above gives $\Omega_{B/A}\otimes_BC\cong \Omega_{C/A}\oplus \im\bar{d}$, so $\im\bar{d}$ is projective as a direct summand of a free module. Hence the surjection $\mathfrak{a}/\mathfrak{a}^2 \rightarrow \im\bar{d}$ also splits, and we have

$$\mathfrak{a}/\mathfrak{a}^2\cong\ker\bar{d}\oplus\im\bar{d}$$

Now fix a point $x\in X$ and let $s=\varphi(x)$ and $d=\dim_xX_s$. Let $\mathfrak{q}\subseteq C$ be the prime corresponding to $x$ and $\mathfrak{p}$ its preimage in $B$. By [Theorem 7](#thm7){: data-lid="iqxrx" }, the rank of $\Omega_{C/A}$ at $x$ is $d$, so the dimension of $\im\bar{d}\otimes_C\kappa(x)$ is $n-d$. Also, $\mathfrak{a}\subseteq\mathfrak{p}$ implies $\mathfrak{a}^2\subseteq\mathfrak{p}\mathfrak{a}$, so $(\mathfrak{a}/\mathfrak{a}^2)\otimes_C\kappa(x)=\mathfrak{a}\otimes_B\kappa(x)$. Tensoring the decomposition above with $\kappa(x)$ therefore yields

$$\dim_{\kappa(x)}\mathfrak{a}\otimes_B\kappa(x)=\dim_{\kappa(x)}\ker\bar{d}\otimes_C\kappa(x)+(n-d)$$

The left-hand side can be computed on the fiber. Since $\varphi$ is flat, $C$ is a flat $A$-module, so $\Tor_1^A(C, \kappa(s))=0$, and the sequence $0 \rightarrow \mathfrak{a} \rightarrow B \rightarrow C \rightarrow 0$ remains exact on the left after applying $-\otimes_A\kappa(s)$. Since $B$ is free over $A$, we have $B\otimes_A\kappa(s)=\kappa(s)[\x_1,\ldots, \x_n]$, so this means that $\mathfrak{a}\otimes_A\kappa(s)$ is the ideal $\overline{\mathfrak{a}}$ defining the fiber $X_s$ in this ring. Thus $\mathfrak{a}\otimes_B\kappa(x)=\overline{\mathfrak{a}}\otimes\kappa(x)$. As $\varphi$ is smooth, its geometric fibers are regular, so by [Lemma 5](#lem5){: data-lid="4q47t" }, $\overline{\mathfrak{a}}$ is generated near $x$ by $n-d$ elements. That is, the left-hand side is at most $n-d$, and by the equality above, $\ker\bar{d}\otimes_C\kappa(x)=0$. Since $\varphi$ is locally of finite presentation, $\mathfrak{a}$ is finitely generated, so $\ker\bar{d}$ is also finitely generated, and by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="o18um" }, $(\ker\bar{d})_\mathfrak{q}=0$. Since $x$ was arbitrary, $\bar{d}$ is injective.

Conversely, suppose the above sequence is split short exact. Then $\mathfrak{a}/\mathfrak{a}^2$ and $\Omega_{C/A}$ are both direct summands of the rank $n$ free module $\Omega_{B/A}\otimes_BC$, hence finitely generated projective. For a point $x\in X$, let $\mathfrak{q}\subseteq C$ be the corresponding prime, $\mathfrak{p}\subseteq B$ its preimage, and $c$ the rank of the free module $(\mathfrak{a}/\mathfrak{a}^2)_{\mathfrak{q}}$. If we choose a basis consisting of the classes of elements $f_1,\ldots, f_c$ of $\mathfrak{a}$, then $\mathfrak{a}_{\mathfrak{p}}=(f_1,\ldots, f_c)_{\mathfrak{p}}+\mathfrak{a}_{\mathfrak{p}}^2$, and since $\varphi$ is locally of finite presentation, $\mathfrak{a}$ is finitely generated, so by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="8t6f9" } we have $\mathfrak{a}_{\mathfrak{p}}=(f_1,\ldots, f_c)_{\mathfrak{p}}$. Then for some $g\notin\mathfrak{p}$ we have $\mathfrak{a}_g=(f_1,\ldots, f_c)_g$, so $X$ and $X'=\Spec\bigl(B/(f_1,\ldots, f_c)\bigr)$ coincide as open subschemes near $x$. A split injection remains injective after any base change, so $\bar{d}\otimes\kappa(x)$ is injective. The matrix representing it with respect to the bases $\bar{f}_1,\ldots, \bar{f}_c$ and $\dd{\x_1},\ldots, \dd{\x_n}$ is the transpose of the Jacobian $(\partial f_i/\partial \x_j)$ at $x$, so the rank of the Jacobian is $c$. Therefore, by [Theorem 4](#thm4){: data-lid="iit8e" }, $X' \rightarrow S$ is smooth on some neighborhood of $x$, and since $X$ and $X'$ coincide on that neighborhood, $\varphi$ is smooth at $x$. Since $x$ was arbitrary, $\varphi$ is smooth.
:::

In the affine case such a closed embedding can always be chosen, and smoothness is a local property, so the criterion above applies locally to an arbitrary $\varphi$. Injectivity of $\bar{d}$ alone, however, does not imply smoothness. For instance, take $C=\mathbb{K}[\x,\y]/(\x\y)$. The ideal $\mathfrak{a}=(\x\y)$ is generated by a nonzerodivisor, so $\mathfrak{a}/\mathfrak{a}^2$ is a free module of rank $1$. Any element killing $\bar{d}(\overline{\x\y})=\y \dd{\x}+\x \dd{\y}$ lies in $(\x)\cap(\y)=0$, so $\bar{d}$ is injective. At the origin, however, $\bar{d}$ becomes zero on passing to the residue field, so its image fails to be a direct summand, and indeed $X$ is singular at the origin.

Smoothness can thus fail in two ways: either $\bar{d}$ is not injective, or it is injective but its image is not a direct summand. The first failure is recorded by $H_1(\operatorname{NL}_{C/A})=\ker\bar{d}$, while the second appears as the failure of $\Omega_{C/A}$ to be projective. Extending $\Omega$ to the left so as to capture both conditions gives the naive cotangent complex, and extending this to all degrees gives the cotangent complex.

## Unramified Morphisms

In [Theorem 4](#thm4){: data-lid="kmqwn" }, the condition that the Jacobian has full rank means that the differential of the morphism $\mathbb{A}^n_S \rightarrow \mathbb{A}^r_S$ defined by $f_1,\ldots, f_r$ is surjective in the fiber direction. Recall from [\[Manifolds\] §Implicit Function Theorem, ⁋Corollary 4](/en/math/manifolds/implicit_function_theorem#cor4){: data-lid="o6lid" } that if a level set of a function consists of such points, then it is an embedded submanifold of codimension $r$. We can therefore think of [Theorem 4](#thm4){: data-lid="onwq6" } as a version of this fact parametrized by the base, and, intuitively, of a smooth morphism as the algebraic counterpart of a submersion. Similarly, there is an algebraic counterpart of an immersion, called an *unramified morphism*. In differential geometry an immersion is a smooth map whose differential is injective, and in algebraic language this translates into $\Omega_{X/S}$ being $0$. Thus an unramified morphism can be thought of as one with no infinitesimal directions in which to move along the fibers.

::: Definition 9
A morphism of schemes $\varphi:X \rightarrow S$ locally of finite presentation is *unramified* if $\Omega_{X/S}=0$.
:::

By definition, this condition can be checked directly on affine charts. ([§Differentials and Cotangent Sheaves, ⁋Definition 4](/en/math/scheme_theory/sheaf_of_differentials#def4){: data-lid="a1zcd" }) In particular, if $S=\Spec A$ and $X=\Spec B$, then $\Omega_{X/S}=\widetilde{\Omega_{B/A}}$, so $\varphi$ is unramified if and only if the Kähler differential module $\Omega_{B/A}$ vanishes. The standard example is a finite separable field extension ([\[Field Theory\] §Separable Extensions, ⁋Definition 8](/en/math/field_theory/separable_extensions#def8){: data-lid="lypgv" }) $\mathbb{K} \subseteq \mathbb{L}$: by definition $\Omega_{\mathbb{L}/\mathbb{K}}=0$, so $\Spec \mathbb{L} \rightarrow \Spec \mathbb{K}$ is unramified. The standard counterexample comes from the same setting: for the inseparable extension $\mathbb{L}=\mathbb{K}(\t^{1/p})$ over a field of characteristic $p$, we have $\Omega_{\mathbb{L}/\mathbb{K}}\neq 0$, so the morphism is not unramified. ([\[Field Theory\] §Separable Extensions, ⁋Example 4](/en/math/field_theory/separable_extensions#ex4){: data-lid="wixri" }) This example illustrates well the intuition for unramified morphisms explained above. For this inseparable extension, $\Spec\mathbb{L}$ is topologically a single point, but a nontrivial thickening remains after geometric base change. The infinitesimal directions therefore do not disappear, and the morphism fails to be unramified.

The condition can also be expressed without coordinates, through the diagonal morphism. Since the cotangent sheaf is itself defined as the conormal sheaf of the diagonal, its vanishing is directly tied to the diagonal being an open subscheme.

::: Proposition 10
For a morphism $\varphi:X \rightarrow S$ locally of finite presentation, the following are equivalent.

1. $\varphi$ is unramified.
2. The diagonal morphism $\Delta_\varphi:X \rightarrow X\times_SX$ is an open embedding.
:::
::: Proof

First suppose $\varphi$ is unramified. In general, $\Delta_\varphi$ is a closed embedding into some open subscheme, so $\Delta_\varphi$ is an open embedding if and only if this closed embedding part is an isomorphism, that is, the ideal sheaf $\mathcal{I}$ of its image is zero. Since the problem is affine-local, let $S=\Spec A$ and $X=\Spec B$. Then $X\times_SX=\Spec(B\otimes_AB)$, and $\Delta_\varphi$ comes from the multiplication $\mu:B\otimes_AB \rightarrow B$. Setting $\mathfrak{a}=\ker\mu$, we have $\mathfrak{a}/\mathfrak{a}^2\cong \Omega_{B/A}$ (proof of [§Differentials and Cotangent Sheaves, ⁋Proposition 6](/en/math/scheme_theory/sheaf_of_differentials#prop6){: data-lid="dm7bt" }), so $\mathfrak{a}=\mathfrak{a}^2$ under the unramified assumption. Since $B$ is of finite presentation over $A$, $\mathfrak{a}$ is finitely generated over $B\otimes_AB$, so by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="2pwsh" } the equality $\mathfrak{a}=\mathfrak{a}^2$ gives an element $e\in \mathfrak{a}$ such that $e^2=e$ and $\mathfrak{a}=(e)$. Then $1-e$ is an idempotent trivializing the image of $\mu$, and the image of $\Delta_\varphi$ is realized as a clopen subscheme on $D(1-e)$. Therefore $\Delta_\varphi$ is an open embedding.

Conversely, suppose $\Delta_\varphi$ is an open embedding. In the same affine situation, let $\mathfrak{P}$ be a prime containing $\mathfrak{a}$. The surjection $(B\otimes_AB)_\mathfrak{P} \rightarrow \bigl((B\otimes_AB)/\mathfrak{a}\bigr)_\mathfrak{P}$ given by the closed embedding is also the isomorphism given by the open embedding, so $\mathfrak{a}_\mathfrak{P}=0$. At a prime not containing $\mathfrak{a}$, the localization $\mathfrak{a}_\mathfrak{P}$ is the whole ring. In either case $(\mathfrak{a}/\mathfrak{a}^2)_\mathfrak{P}=0$. Therefore $\mathfrak{a}/\mathfrak{a}^2=0$, that is, $\Omega_{B/A}=0$, and $\varphi$ is unramified.
:::

For a point $x\in X$ and $s=\varphi(x)$, consider the fiber $X_s=X\times_S\Spec\kappa(s)$. Since the cotangent sheaf commutes with base change, $\Omega_{X_s/\kappa(s)}$ is the pullback of $\Omega_{X/S}$ to $X_s$, which is zero by the unramified assumption. Hence the fiber morphism $X_s\rightarrow\Spec\kappa(s)$ is also unramified. If a scheme is unramified and locally of finite presentation over a field, its points are isolated and have finite separable residue field extensions. Hence $x$ is an isolated point of the fiber, and its residue field $\kappa(x)$ is a finite separable extension of $\kappa(s)$.

## Étale Morphisms

In differential geometry, a submersion with discrete fibers, that is, a submersion of relative dimension $0$, is a local diffeomorphism. ([\[Manifolds\] §Submanifolds and the Inverse Function Theorem, ⁋Theorem 4](/en/math/manifolds/submanifolds#thm4){: data-lid="mtkav" }) Its algebraic counterpart is obtained by requiring a morphism to be both smooth and unramified.

::: Definition 11
A morphism $\varphi:X \rightarrow S$ locally of finite presentation is *étale* if $\varphi$ is smooth and unramified.
:::

For a smooth morphism, $\Omega_{X/S}$ is a locally free sheaf whose rank equals the relative dimension ([Theorem 7](#thm7){: data-lid="ixrfn" }), and for an unramified morphism, $\Omega_{X/S}=0$ ([Definition 9](#def9){: data-lid="8b8l5" }), so when both conditions hold, the relative dimension is $0$. Thus an étale morphism is a smooth morphism of relative dimension $0$. It can also be characterized as follows.

::: Proposition 12
For a morphism $\varphi:X \rightarrow S$ locally of finite presentation, the following are equivalent.

1. $\varphi$ is étale.
2. $\varphi$ is flat and unramified.
:::
::: Proof
The first condition clearly implies the second, so it suffices to prove the converse. Assume that $\varphi$ is flat and unramified. We show that its geometric fibers are regular.

Since $\varphi$ is unramified, $\Omega_{X/S}=0$, and hence, as we saw above, $\Omega_{X_{\overline{s}}/\mathbb{K}}=0$ on every geometric fiber $X_{\overline{s}}$. Now $X_{\overline{s}}$ is locally of finite presentation over the algebraically closed field $\mathbb{K}=\overline{\kappa(s)}$, so each of its closed points $z$ is a $\mathbb{K}$-point, and therefore $\mathfrak{m}_z/\mathfrak{m}_z^2\cong\Omega_{X_{\overline{s}}/\mathbb{K}}\otimes\kappa(z)=0$. By [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="75wgl" } we have $\mathfrak{m}_z=0$, so $\mathcal{O}_{X_{\overline{s}},z}=\mathbb{K}$ is a field. Choose an affine open neighborhood $U$ of $z$ in $X_{\overline{s}}$. Then $U$ is Noetherian, and since $\mathcal{O}_{U,z}$ is also a field, the only irreducible component containing $z$ is $\{z\}$. The other irreducible components of $U$ are finite in number, so $\{z\}$ is open in $U$, and hence in $X_{\overline{s}}$. Moreover, we saw in the proof of [Proposition 3](#prop3){: data-lid="ns5u1" } that every nonempty closed subset contains a closed point, so every point of the fiber must be closed. That is, $X_{\overline{s}}$ is a disjoint union of copies of $\Spec\mathbb{K}$, which is a reduced scheme of local dimension $0$ and hence regular. Therefore $\varphi$ is flat with regular geometric fibers, so it is smooth, and since $\Omega_{X/S}=0$ it is also unramified, hence étale.
:::

In the previous section we claimed that the fiber directions of an unramified morphism are $0$-dimensional, and the computation in this proof supports the claim. As in [Theorem 6](#thm6){: data-lid="1mvd7" }, étale morphisms also admit a standard form.

::: Theorem 13
A morphism $\varphi:X\rightarrow S$ locally of finite presentation is étale if and only if, for every $x\in X$, there are an affine open set of $X$ containing $x$ and an affine open set of $S$ containing $\varphi(x)$ over which $\varphi$ can be written as a *standard étale* morphism

$$\Spec\bigl((A[\t]/(f))_g\bigr)\rightarrow\Spec A$$

Here $f\in A[\t]$ is monic, $g\in A[\t]/(f)$, and the image of $f'$ is invertible in $(A[\t]/(f))_g$.
:::

Unlike the proof of [Theorem 6](#thm6){: data-lid="bvoww" }, however, the proof of this theorem is somewhat technical, so we omit it. Another important point is that the condition on the derivative expresses separability algebraically: it says that $f=0$ has no multiple roots. From this we can see that the inseparable example above is not étale.

::: Example 14
As we saw above, $\Spec\mathbb{L}\rightarrow\Spec\mathbb{K}$ is étale for a finite separable field extension $\mathbb{K}\subseteq\mathbb{L}$. Indeed, by the primitive element theorem we can write $\mathbb{L}=\mathbb{K}[\t]/(f)$, and since $f$ is separable, $f'$ is invertible in $\mathbb{L}$. ([\[Field Theory\] §Separable Extensions, ⁋Definition 8](/en/math/field_theory/separable_extensions#def8){: data-lid="g2l7t" }) By contrast, the inseparable extension given by $\mathbb{K}=\mathbb{F}_p(\t)$ and $\mathbb{L}=\mathbb{F}_p(\t^{1/p})$ does not define an étale morphism: the minimal polynomial of the adjoined element $u=\t^{1/p}$ is $\x^p-\t$, whose derivative is $0$ and hence cannot be invertible.

In both cases $\Spec \mathbb{L}\rightarrow \Spec \mathbb{K}$ is a morphism from one point to one point, but on geometric fibers the two are entirely different. In the first case, $f$ splits completely into a product of distinct linear factors, so the geometric fiber decomposes into these roots. In the second case, $f$ factors as $(\x-u)^p$ over the algebraic closure of $\mathbb{K}$, so the roots coalesce into a multiple root. This confirms our earlier intuition that the unramified condition fails because of a nontrivial thickening.
:::

## Infinitesimal Lifting Criterion

We now turn to the *infinitesimal lifting criterion* for these notions. Conceptually, it has the same structure as the valuative criterion for separatedness and properness treated in [§Valuation Rings](/en/math/scheme_theory/valuative_criteria){: data-lid="479rs" }. There, to test whether a morphism is separated or proper, we took as a test diagram the morphism $\Spec K\rightarrow\Spec A$ given by a discrete valuation ring $A$ and its fraction field $K$. Intuitively, $\Spec K$ is the germ of a curve that has lost its central point, while $\Spec A$ carries both this central point and the germ data. Extending $\Spec K\rightarrow X$ to $\Spec A\rightarrow X$ then amounted to filling in the missing center.

Smoothness and unramifiedness, and hence étaleness, have a characterization of the same type. The geometric intuition comes from [\[Manifolds\] §Implicit Function Theorem, ⁋Theorem 3](/en/math/manifolds/implicit_function_theorem#thm3){: data-lid="mp9im" }, which asserts that the zero set of $F:\mathbb{R}^{m-n}_s\times\mathbb{R}^n_r\rightarrow\mathbb{R}^n$ is, near a point where the Jacobian in the $r$ direction is invertible, locally diffeomorphic to the graph of $r=g(s)$. If we set $S=\mathbb{R}^{m-n}$ and $X=F^{-1}(0)$, then $X\rightarrow S$ is the projection from this graph to the first factor, and $X$ itself locally becomes a graph over $S$.

Intuitively, the implicit function theorem says that if we start from a solution $F(s_0,r_0)=0$ and perturb $s_0$ slightly to $s=s_0+\epsilon$, then $r$ can be corrected in a unique way so that $F(s,r)=0$ still holds, and this rule of correction is precisely the function $r=g(s)$. It helps to separate the two assumptions that make this work. That a corrected $r$ *exists* for every nearby $s$ means that the projection from the graph to the first factor is a submersion, and that this $r$ is *unique* means that the projection is an immersion. In our setting, smooth morphisms correspond to submersions and unramified morphisms to immersions, so the characterization will give, respectively, the existence and the uniqueness of a lifting defined using a suitable test scheme.

The test scheme should then be an object that carries such first-order deformations. When the defining ideal $\mathcal{J}$ of a closed embedding $T_0\hookrightarrow T$ satisfies $\mathcal{J}^2=0$, we call it a *square-zero extension*. The most basic example, for a field $\mathbb{K}$, is

$$\Spec\mathbb{K}\hookrightarrow\Spec\mathbb{K}[\epsilon]/(\epsilon^2)$$

At the ring level, this comes from the ring homomorphism defined by $a+b\epsilon\mapsto a$. Both schemes have a single point as underlying topological space, but the one on the right adds to $\mathbb{K}$ a first-order infinitesimal thickening in the $\varepsilon$ direction, and it carries only first-order information because $\epsilon^2=0$. In the general definition above, if we write $T=\Spec R$ and $T_0=\Spec R_0$, the condition likewise says that the kernel $\mathfrak{b}$ of the surjection $R\rightarrow R_0$ satisfies $\mathfrak{b}^2=0$. In particular, every second-order term obtained by multiplying two correction terms in $\mathfrak{b}$ vanishes.

For example, suppose $\ch \mathbb{K}\neq 2$, take the above $\Spec \mathbb{K}\hookrightarrow \Spec \mathbb{K}[\epsilon]/(\epsilon^2)$ as the test scheme $T_0\rightarrow T$, and let $X=\mathbb{A}^2_\mathbb{K}$ be given as a scheme over $S=\Spec \mathbb{K}[\y]$. The criterion we are about to introduce concerns diagrams of the form

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-4.svg width="14.78em" alt="concrete lifting" %}

Since every scheme here is affine, reversing the arrows shows that this diagram comes from the diagram of $\mathbb{K}$-algebra homomorphisms

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-5.svg width="12.01em" alt="ring level lifting" %}

and the scheme morphisms can be defined through these ring homomorphisms. The map $\mathbb{K}[\epsilon]/(\epsilon^2)\rightarrow \mathbb{K}$ is the one we saw above, and the others are defined by

$$\mathbb{K}[\y]\rightarrow \mathbb{K}[\x_1,\x_2];\quad \y\mapsto \x_1^2+\x_2^2,\qquad \mathbb{K}[\x_1,\x_2]\rightarrow \mathbb{K};\quad \x_i\mapsto a_i,\qquad \mathbb{K}[\y]\rightarrow \mathbb{K}[\epsilon]/(\epsilon^2); \quad \y\mapsto y_0+c\epsilon$$

For the diagram to commute, the constants $y_0, a_1, a_2$ must satisfy $y_0=a_1^2+a_2^2$.

Now, for this $\varphi:\mathbb{A}^2_\mathbb{K}\rightarrow\mathbb{A}^1_\mathbb{K}$, set

$$F(\y,\x_1,\x_2)=\x_1^2+\x_2^2-\y$$

The graph given by $(\id_X,\varphi)$ identifies $X$ with the zero set $Z(F)$ inside $\mathbb{A}^2_S=S\times_\mathbb{K} \mathbb{A}_\mathbb{K}^2$, and under this identification $\varphi$ becomes the projection $Z(F)\rightarrow S$ to the first factor. The form of the implicit function theorem we want then becomes the following: at a point $\varrho_0:\Spec \mathbb{K}\rightarrow Z(F)$, that is, $(y_0, a_1, a_2)$, we deform the first coordinate to first order as $y_0+c\epsilon$ and look for a rule that keeps the point in $Z(F)$. This is precisely the problem of finding a lifting $\varrho:T\rightarrow X$, and at the ring level it amounts to finding a map

$$\x_i\mapsto a_i+b_i\epsilon$$

Together with $\y\mapsto y_0+c\epsilon$ fixed earlier, this defines a $T$-point of the ambient space $\mathbb{A}^2_S$ over $S$. For it to be a lifting, it must factor through the closed subscheme $Z(F)\cong X$, which is exactly what the implicit function theorem required. This means that

$$F(y_0+c\epsilon,a_1+b_1\epsilon,a_2+b_2\epsilon)=0$$

Since $\epsilon^2=0$ and $y_0=a_1^2+a_2^2$, this is equivalent to

$$2a_1b_1+2a_2b_2=c$$

and wherever $a_1\neq 0$ or $a_2\neq 0$, we can solve this equation to find a lifting. At $(a_1,a_2)=(0,0)$, by contrast, the linear equation becomes $0=c$, so a change in the base with $c\neq0$ cannot be lifted. This reflects the fact that the fiber $\x_1^2+\x_2^2=0$ is singular at this point.

In the general setting, this discussion becomes the following criterion.

::: Theorem 15 (Infinitesimal lifting criterion)
Let $\varphi:X \rightarrow S$ be a morphism locally of finite presentation. For an affine $S$-scheme $T$, a square-zero closed subscheme $T_0\hookrightarrow T$, and an $S$-morphism $\varrho_0:T_0 \rightarrow X$, consider the diagram

{% diagram Math/Scheme_Theory/Smooth_and_Etale_Morphisms-6.svg width="6.16em" alt="lifting diagram" %}

1. $\varphi$ is smooth if and only if a lifting $\varrho$ exists for every such $(T_0, T, \varrho_0)$.
2. $\varphi$ is unramified if and only if there is at most one lifting $\varrho$ for every such $(T_0, T, \varrho_0)$.
3. $\varphi$ is étale if and only if there exists exactly one lifting $\varrho$ for every such $(T_0, T, \varrho_0)$.
:::
::: Proof
Let $T=\Spec R$ and $T_0=\Spec R_0$, let $q:R\rightarrow R_0$ be the quotient map, and let $\mathfrak{b}$ be its kernel. Since $T_0\hookrightarrow T$ is a square-zero extension, we have $\mathfrak{b}^2=0$. The problem is affine-local, so we may write $S=\Spec A$ and $X=\Spec C$, and then $\varrho_0$ corresponds to an $A$-algebra homomorphism $\rho_0: C \rightarrow R_0$. In terms of ring homomorphisms, $\varrho$ is a lifting of $\varrho_0$ when $\rho_0=q\circ\rho$. Therefore, if $\varrho$ and $\varrho'$ are two liftings of $\varrho_0$, we have

$$q\circ\rho=\rho_0=q\circ\rho'$$

and hence the image of $D=\rho-\rho'$ lies in $\ker q=\mathfrak{b}$. The map $D:C\rightarrow\mathfrak{b}$ is an $A$-derivation, since for arbitrary $c, c'\in C$,

$$D(cc')=\rho(c)\rho(c')-\rho'(c)\rho'(c')=\rho(c)D(c')+D(c)\rho'(c')\equiv \rho_0(c)D(c')+D(c)\rho_0(c')\pmod{\mathfrak{b}^2}$$

and since $\mathfrak{b}^2=0$, this is precisely the Leibniz rule. Therefore the differences of two liftings correspond bijectively to the elements of $\Der_A(C, \mathfrak{b})\cong \Hom_C(\Omega_{C/A}, \mathfrak{b})$.

If $\varphi$ is unramified, then $\Omega_{C/A}=0$, so $\Hom_C(\Omega_{C/A}, \mathfrak{b})=0$. The difference of two liftings is then always zero, and the lifting is unique. Conversely, suppose there is always at most one lifting, and consider the trivial extension $C\oplus\Omega_{C/A}$, in which $\Omega_{C/A}$ is a square-zero ideal. Its multiplication is given by

$$(c,\omega)(c',\omega')=(cc',c\omega'+c'\omega)$$

and one can check that $T_0=\Spec C\hookrightarrow T=\Spec(C\oplus\Omega_{C/A})$ is indeed a square-zero extension. The ring maps $c\mapsto(c,0)$ and $c\mapsto(c,\dd{c})$ both give liftings of $\id_X$. By assumption they coincide, so the universal derivation is zero. Hence $\Omega_{C/A}=0$, and $\varphi$ is unramified.

We now prove the statement about smoothness. As in the earlier proofs, write $C=B/\mathfrak{a}$ with $B=A[\x_1,\ldots,\x_n]$. By the universal property of [\[Algebraic Structures\] §Algebras, ⁋Proposition 8](/en/math/algebraic_structures/algebras#prop8){: data-lid="hvrme" }, we can choose an $A$-algebra homomorphism $\widetilde{\rho}:B\rightarrow R$ lifting $B\twoheadrightarrow C\overset{\rho_0}{\rightarrow}R_0$ along $q$. Then $(q\circ\widetilde{\rho})(\mathfrak{a})=0$, so $\widetilde{\rho}(\mathfrak{a})\subseteq\mathfrak{b}$. Moreover,

$$\widetilde{\rho}(\mathfrak{a}^2)=\widetilde{\rho}(\mathfrak{a})^2\subseteq \mathfrak{b}^2=0$$

so $\widetilde{\rho}$ induces a $C$-linear map

$$\delta:\mathfrak{a}/\mathfrak{a}^2\rightarrow\mathfrak{b}$$

The map $\widetilde{\rho}$ factors through $C=B/\mathfrak{a}$ if and only if $\widetilde{\rho}(\mathfrak{a})=0$, that is, $\delta=0$, so $\delta$ records the obstruction to this lift satisfying the defining equations of $X$. The problem of finding the desired lifting thus becomes that of correcting $\widetilde{\rho}$ by a $\mathfrak{b}$-valued derivation so as to eliminate $\delta$. By smoothness and [Proposition 8](#prop8){: data-lid="q3aid" }, the conormal sequence

$$0\rightarrow\mathfrak{a}/\mathfrak{a}^2\overset{\bar{d}}{\rightarrow}\Omega_{B/A}\otimes_BC\rightarrow\Omega_{C/A}\rightarrow0$$

is a split short exact sequence. Hence there exists a $C$-linear retraction $r:\Omega_{B/A}\otimes_BC\rightarrow\mathfrak{a}/\mathfrak{a}^2$ satisfying $r\circ\bar{d}=\id$. Setting $h=-\delta\circ r$, we obtain a map $h:\Omega_{B/A}\otimes_BC\rightarrow\mathfrak{b}$ satisfying $h\circ\bar{d}=-\delta$. By [\[Commutative Algebra\] §Differentials, ⁋Lemma 2](/en/math/commutative_algebra/differentials#lem2){: data-lid="7ixjx" }, $h$ corresponds to an $A$-derivation $d:B\rightarrow\mathfrak{b}$, and $\widetilde{\rho}+d:B\rightarrow R$ is again an $A$-algebra homomorphism. This map factors through $C$ because $\delta+h\circ\bar{d}=0$ on $\mathfrak{a}$, and the resulting $\rho:C\rightarrow R$ is a lifting of $\rho_0$.

Conversely, suppose liftings exist for every square-zero extension. The kernel of the quotient $\pi:B/\mathfrak{a}^2\twoheadrightarrow C$ is $\mathfrak{a}/\mathfrak{a}^2$, whose square is zero, so $T_0=X=\Spec C\hookrightarrow T=\Spec(B/\mathfrak{a}^2)$ is a square-zero extension. Applying the assumption to $\varrho_0=\id_X$, we obtain an $A$-algebra section $\sigma:C\rightarrow B/\mathfrak{a}^2$ of $\pi$ in the opposite direction. The difference of $B\twoheadrightarrow B/\mathfrak{a}^2$ and $B\twoheadrightarrow C\overset{\sigma}{\rightarrow}B/\mathfrak{a}^2$ is an $\mathfrak{a}/\mathfrak{a}^2$-valued $A$-derivation, and hence induces a $C$-linear map

$$r:\Omega_{B/A}\otimes_BC\rightarrow\mathfrak{a}/\mathfrak{a}^2$$

For $f\in\mathfrak{a}$, the value of this derivation is the class of $f$ in $\mathfrak{a}/\mathfrak{a}^2$, so $r\circ\bar{d}=\id_{\mathfrak{a}/\mathfrak{a}^2}$. That is, the left morphism of the conormal sequence is a split injection, and by [Proposition 8](#prop8){: data-lid="u716l" }, $\varphi$ is smooth.
:::

All three conditions are stable under base change and composition. A base change of a smooth morphism is again smooth, a composition of smooth morphisms is smooth, and the same holds for unramified and étale morphisms. This is because the lifting criterion above is expressed purely in terms of diagrams of morphisms, and is therefore preserved under base change and composition.

As the proof above shows, the cotangent sheaf directly measures the difference of two liftings, that is, uniqueness, whereas the existence of a lifting requires the conormal sequence to split. The object that systematically records such more general obstructions is the cotangent complex.

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate Texts in Mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
