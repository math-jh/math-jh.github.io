---
title: "Valuation Rings"
description: "We define separated and proper morphisms, and examine how they carry the Hausdorff and compactness conditions of topology over to algebraic geometry. We also discuss the structure of discrete valuation rings."
excerpt: "Valuative criteria for separatedness and properness"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/valuative_criteria
sidebar: 
    nav: "scheme_theory-en"

date: 2024-05-24
weight: 15
translated_at: 2026-07-27T19:45:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-27T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we define separated morphisms and proper morphisms. In earlier posts we defined open subschemes ([§Schemes, ⁋Definition 4](/en/math/scheme_theory/schemes#def4){: data-lid="vg435" }) and studied closed embeddings, the closed subschemes they give rise to, and ideal sheaves ([§Closed Subschemes, ⁋Definition 2](/en/math/scheme_theory/closed_subschemes#def2){: data-lid="8omth" }, [Closed Subschemes, ⁋Definition 5](/en/math/scheme_theory/closed_subschemes#def5){: data-lid="ol61e" }). To these, we add the following concepts.

::: Definition 1
Let a scheme morphism $\varphi: X \rightarrow Y$ be given.

1. If $\varphi$ induces an isomorphism between $X$ and an open subscheme of $Y$, we call $\varphi$ an *open embedding*.
2. We say $\varphi$ is *projective* if, for some $n$, it factors as a closed embedding followed by a projection, $X\hookrightarrow \mathbb{P}^n_Y \rightarrow Y$. ([§Projective Space and the Proj Construction](/en/math/scheme_theory/projective_schemes){: data-lid="upx9k" })
3. We say $\varphi$ is *quasi-projective* if it factors as an open embedding $X \rightarrow X'$ followed by a projective morphism $X' \rightarrow Y$.
:::

The first definition is self-explanatory, and the second and third are the relative versions, that is, the versions in $\Sch_{/Y}$, of [\[Algebraic Varieties\] §Projective Varieties, ⁋Definition 3](/en/math/algebraic_varieties/projective_varieties#def3){: data-lid="u6fm8" } and [\[Algebraic Varieties\] §Quasi-Projective Varieties, ⁋Definition 1](/en/math/algebraic_varieties/quasi_projective_varieties#def1){: data-lid="e5gu1" }.

Before starting the main discussion, it is worth looking at the following example.

::: Example 2
Let $A$ be a subring of a field $K$ that is a discrete valuation ring. That is, for any $x\in K^\times$ either $x\in A$ or $x^{-1}\in A$, and moreover $A$ is Noetherian with principal maximal ideal $\mathfrak{m}$. ([\[Commutative Algebra\] §Divisors, ⁋Definition 5](/en/math/commutative_algebra/divisors#def5){: data-lid="5yi44" }) Since any $x\in K^\times$ can be written as a ratio of elements of $A$ using $x$ or $x^{-1}$, we have $K=\Frac(A)$. Also, $A$ is a local ring with unique maximal ideal $\mathfrak{m}$ ([\[Commutative Algebra\] §Divisors, ⁋Proposition 6](/en/math/commutative_algebra/divisors#prop6){: data-lid="0zgoz" }). Once we choose a uniformizer $\pi$, any $f\in K^\times$ can be written uniquely as $f=\pi^nu$ for an integer $n$ and a unit $u$ ([\[Commutative Algebra\] §Divisors, ⁋Proposition 8](/en/math/commutative_algebra/divisors#prop8){: data-lid="pcvzo" }), so every nonzero ideal of $A$ is of the form $(\pi^n)$. In particular, $A$ is a principal ideal domain, and its only prime ideals are $(0)$ and $\mathfrak{m}=(\pi)$.

Therefore $\Spec A$ consists of the two points $(0)$ and $\mathfrak{m}$, and since

$$Z((0))=\{(0),\mathfrak{m}\},\quad Z(\mathfrak{m})=\{\mathfrak{m}\}$$

the only nontrivial open subset of $\Spec A$ is

$$D(\pi)=\Spec A\setminus Z(\mathfrak{m})=\{(0)\}$$

By [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="rg5e6" },

$$\mathcal{O}(D(\pi))\cong A_\pi\cong K$$

and of course $\mathcal{O}(\Spec A)\cong A$.

The two points of $\Spec A$ can also be examined geometrically through their residue fields. By [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="k291x" }, we have

$$\mathcal{O}_{(0)}\cong A_{(0)}\cong K,\qquad \mathcal{O}_\mathfrak{m}\cong A_\mathfrak{m}$$

and hence

$$\kappa((0))=K, \qquad \kappa(\mathfrak{m})=A_\mathfrak{m}/\mathfrak{m}A_\mathfrak{m}\cong A/\mathfrak{m}$$
:::

Let us look at this example a little more geometrically. Since $Z((0))=\Spec A$, the closure of $(0)$ is all of $\Spec A$, so $(0)$ is the generic point of this space. The picture is especially intuitive when the discrete valuation ring is $\mathcal{O}_{C,p}$ for a curve $C$ and a point $p$ on it. Concretely, the stalk

$$\mathcal{O}_{C,p}=\varinjlim_{U\ni p} \mathcal{O}(U)$$

can be viewed as consisting of germs at the point $p$, and it is the generic point $(0)$ of $\Spec \mathcal{O}_{C,p}$ that carries this data. The (unique) remaining point $\mathfrak{m}$ corresponds exactly to the point $p$, and the fact that it is a specialization of $(0)$ reflects the fact that, in defining a germ, we look at neighborhoods arbitrarily close to $p$.

In this picture, the role of $\Spec K$ becomes clear when we look at functions. The functions on $\Spec A$ are the elements of $A$ itself, that is, the germs regular at $p$, while the functions on the unique nontrivial open set $D(\pi)=\{(0)\}$, namely the elements of $K\cong A_\pi$, have the form $f=\pi^nu$ where the order $n$ is now allowed to be negative. ([\[Commutative Algebra\] §Divisors, ⁋Proposition 8](/en/math/commutative_algebra/divisors#prop8){: data-lid="6ebri" }, item 2) In other words, these are the functions that may have a pole at $p$, but only of finite order, so that they are regular on an entire neighborhood except at $p$ itself. Thus $\Spec K$ is the space obtained from this germ by removing its center $p$: it loses the information at $p$ and retains only the information near $p$, and the canonical morphism $\Spec K \rightarrow \Spec A$ is exactly the inclusion suggested by this picture.

A morphism $\Spec K \rightarrow X$ is then a germ of a curve in $X$ with a point missing, and extending it to $\Spec A \rightarrow X$ amounts to recovering the missing point inside $X$ and filling in the curve, that is, finding the limit of the curve. Separatedness says that there is at most one such extension, and properness says that there is exactly one; this is the content of the two criteria below. They are the algebro-geometric analogues of the topological facts that limits are unique in a Hausdorff space ([\[Topology\] §Hausdorff Spaces, ⁋Proposition 4](/en/math/topology/Hausdorff_spaces#prop4){: data-lid="s2kho" }) and always exist in a compact space ([\[Topology\] §Compactness and Convergence of Filters, ⁋Lemma 18](/en/math/topology/filter_convergence#lem18){: data-lid="ul5hp" }).

## Separated Morphisms

As we saw above, the idea of a separated morphism is that, given a germ of a curve, there is at most one way to fill in its center $p$. To make this precise, we need the following definition.

::: Definition 3
For a scheme morphism $\varphi:X \rightarrow Y$, the unique morphism induced by two copies of $\id_X$ through the universal property of the fiber product, namely the dashed arrow $\Delta: X \rightarrow X \times_Y X$ in the diagram

{% diagram Math/Scheme_Theory/Valuative_Criteria-1.svg width="13.68em" alt="diagonal_morphism" %}

is called the *diagonal morphism* of $\varphi$. ([§Fiber Products, ⁋Definition 1](/en/math/scheme_theory/fiber_products#def1){: data-lid="sp26e" }) If $\Delta$ is a closed embedding, we call $\varphi$ *separated* and say that $X$ is *separated* over $Y$. If $X$ is separated over $\Spec \mathbb{Z}$, we simply call $X$ a *separated* scheme.
:::

When we need to specify the morphism whose diagonal we are taking, we write $\Delta_{X/Y}$ instead of $\Delta$. It is clear from the definition that the two projections $\pi_1,\pi_2: X\times_YX \rightarrow X$ satisfy $\pi_1\circ\Delta=\pi_2\circ\Delta=\id_X$. Moreover, $\Delta$ is injective and the restriction of $\pi_1$ to $\Delta(X)$ is a continuous inverse, so $\Delta$ is always a homeomorphism onto $\Delta(X)$. Therefore, asking whether $\Delta$ is a closed embedding amounts to asking whether $\Delta(X)$ is closed and whether every function on $X$ is the restriction of a function on $X\times_YX$. ([§Closed Subschemes, ⁋Definition 2](/en/math/scheme_theory/closed_subschemes#def2){: data-lid="0cxe5" })

As explained above, in algebraic geometry we think of separatedness as the replacement for the Hausdorff property. Recalling that a topological space $T$ is Hausdorff if and only if the diagonal is closed in $T\times T$ ([\[Topology\] §Hausdorff Spaces, ⁋Lemma 5](/en/math/topology/Hausdorff_spaces#lem5){: data-lid="vh1dz" }), it is natural to expect the following proposition.

::: Proposition 4
A morphism $\varphi:X \rightarrow Y$ is separated if and only if the image of $X$ under the diagonal morphism $\Delta: X \rightarrow X\times_YX$ is a closed set.
:::
::: Proof
If $\varphi$ is separated, then $\Delta(X)$ is closed by definition. Conversely, assume that $\Delta(X)$ is closed; we must show that $\Delta$ is a closed embedding. As we saw earlier, $\Delta$ is always a homeomorphism onto $\Delta(X)$, so under our assumption the topological condition already holds, and we only need to show that $\mathcal{O}_{X\times_YX} \rightarrow \Delta_\ast \mathcal{O}_X$ is surjective. This can be checked on stalks.

First, there is nothing to check at points $q\notin \Delta(X)$. Since $\Delta(X)$ is closed by assumption, $q$ has an open neighborhood $W$ with $W\cap\Delta(X)=\emptyset$. Then $\Delta^{-1}(W)=\emptyset$, so

$$(\Delta_\ast\mathcal{O}_X)(W)=\mathcal{O}_X(\emptyset)=0$$

and thus $(\Delta_\ast\mathcal{O}_X)_q=0$. The open neighborhoods chosen below cannot cover points outside $\Delta(X)$, so this is precisely where the assumption is used.

Now consider points of the form $\Delta(p)$. For any $p\in X$, we can choose an open affine subset $U$ containing $p$ and, shrinking $U$ if necessary, assume that $\varphi(U)$ is contained in some open affine subset $V$ of $Y$. Then $U\times_VU$ is an open subset of $X\times_YX$ containing $\Delta(p)$, and since $\pi_1\circ\Delta=\pi_2\circ\Delta=\id_X$, we have $\Delta^{-1}(U\times_VU)=U$. Over this open set, $\Delta: U \rightarrow U\times_VU$ is a closed embedding by [Lemma 5](#lem5){: data-lid="6k7kg" } below, so $\mathcal{O}_{U\times_VU} \rightarrow \Delta_\ast\mathcal{O}_U$ is surjective, and in particular the morphism between stalks at $\Delta(p)$ is surjective.
:::

From this we obtain the following.

::: Lemma 5
Any morphism $\varphi:X \rightarrow Y$ between affine schemes is separated.
:::
::: Proof
If $X=\Spec A$ and $Y=\Spec B$, then $X\times_YX=\Spec(A\otimes_BA)$ ([§Fiber Products, ⁋Lemma 2](/en/math/scheme_theory/fiber_products#lem2){: data-lid="km0dh" }), and $\Delta$ is induced by the ring homomorphism

$$A\otimes_BA \rightarrow A;\quad a\otimes a'\mapsto aa'$$

This homomorphism sends $a\otimes 1$ to $a$, so it is surjective, and hence $\Delta$ is a closed embedding. ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="mk5eq" })
:::

An example of a non-separated scheme is the line with double origin constructed in [§Schemes, ⁋Example 10](/en/math/scheme_theory/schemes#ex10){: data-lid="vabl4" }. For convenience, call this scheme $X$ and let $X_1=\Spec\mathbb{K}[\x_1]$ and $X_2=\Spec\mathbb{K}[\x_2]$ be the two charts that make it up. These are glued along $D(\x_1)$ and $D(\x_2)$ by identifying $\x_1$ with $\x_2$, so their intersection is $X$ with the two origins removed,

$$X_1\cap X_2=X\setminus \{0_1,0_2\}=\Spec\mathbb{K}[t,1/t]$$

where $t$ is the common coordinate corresponding to $\x_1$ and $\x_2$ under this gluing. Since $X$ is a scheme over $\mathbb{K}$, the product to consider is $X\times_\mathbb{K}X$, and since a fiber product can be computed by restricting each factor to open subsets ([§Fiber Products, ⁋Lemma 4](/en/math/scheme_theory/fiber_products#lem4){: data-lid="7y891" }), it is obtained by gluing the four charts

$$X_a\times_\mathbb{K}X_b=\Spec\bigl(\mathbb{K}[\x_a]\otimes_\mathbb{K}\mathbb{K}[\x_b]\bigr)=\Spec\mathbb{K}[\x_a,\x_b]\cong \mathbb{A}^2_\mathbb{K}\qquad (a,b\in \{1,2\})$$

Under this gluing, a point with both coordinates nonzero is identified across all four charts and appears only once, a point with exactly one coordinate equal to $0$ appears twice, and the origin, where both coordinates are $0$, appears four times.

Since $\pi_1\circ\Delta=\pi_2\circ\Delta=\id_X$, we have $\Delta^{-1}(X_a\times_\mathbb{K}X_b)=X_a\cap X_b$. If $a=b$, this is all of $X_a$, and $\Delta$ is a closed embedding on it by [Lemma 5](#lem5){: data-lid="hs77d" }; in particular, of the four origins, the two origins of $X$ go to $(0_1,0_1)$ and $(0_2,0_2)$. If instead $a\neq b$, then $\Delta$ is the morphism on $X_1\cap X_2=\Spec\mathbb{K}[t,1/t]$ induced by the ring homomorphism

$$\mathbb{K}[\x_1,\x_2] \rightarrow \mathbb{K}[t,1/t];\qquad \x_1,\x_2\mapsto t$$

so within the chart $X_1\times_\mathbb{K}X_2\cong \mathbb{A}^2_\mathbb{K}$, the image $\Delta(X)$ is $Z(\x_1-\x_2)\cap D(\x_1)$, the diagonal with the origin removed. The closure of this set is the entire diagonal $Z(\x_1-\x_2)$, whose origin is exactly $(0_1,0_2)$, so $(0_1,0_2)$ lies in the closure of $\Delta(X)$ but not in $\Delta(X)$ itself. Therefore $\Delta(X)$ is not closed, and by [Proposition 4](#prop4){: data-lid="94env" }, $X$ is not separated. In topology, too, this space is a standard example of a non-Hausdorff space.

We now turn to the criterion for separatedness. Unlike in [Example 2](#ex2){: data-lid="6d5yq" }, the criterion must be tested on all valuation rings, not necessarily discrete, that is, on every subring $A$ of a field $K$ subject only to the condition that for any $x\in K^\times$, either $x\in A$ or $x^{-1}\in A$. ([\[Commutative Algebra\] §Divisors, ⁋Definition 5](/en/math/commutative_algebra/divisors#def5){: data-lid="385vf" }) Throughout what follows, $\iota:\Spec K \rightarrow \Spec A$ denotes the morphism induced by the inclusion $A\hookrightarrow K$.

::: Theorem 6
Let $X$ be a Noetherian scheme and $\varphi:X \rightarrow Y$ a scheme morphism. Then $\varphi$ is separated if and only if, for any valuation ring $A$ with quotient field $K=\Frac(A)$ and any scheme morphisms $\Spec A \rightarrow Y$ and $\Spec K \rightarrow X$ forming the outer square of the commutative diagram

{% diagram Math/Scheme_Theory/Valuative_Criteria-2.svg width="8.45em" alt="valuative_criterion" %}

there is at most one $\Spec A \rightarrow X$ making the whole diagram commute.
:::
::: Proof
An outer square consists of morphisms $\alpha:\Spec K \rightarrow X$ and $\beta: \Spec A \rightarrow Y$ satisfying $\varphi\circ \alpha=\beta\circ \iota$, and a lifting of this square is a morphism $\gamma:\Spec A \rightarrow X$ satisfying $\gamma\circ \iota=\alpha$ and $\varphi\circ \gamma=\beta$.

Throughout the proof we use two standard facts. The first is the existence theorem for valuation rings: given a field $K$ and a local subring $\mathcal{O}$ of $K$, there exists a valuation ring $A$ with $\Frac(A)=K$, $\mathcal{O}\subseteq A$, and $\mathfrak{m}_A\cap \mathcal{O}=\mathfrak{m}_\mathcal{O}$. In this case we say that $A$ *dominates* $\mathcal{O}$; the existence of such an $A$ is proved by applying Zorn's lemma to the collection of local subrings of $K$ dominating $\mathcal{O}$. The second is that, for a field $K$, morphisms $\Spec K \rightarrow X$ are in bijection with pairs consisting of a point $x\in X$ and a field homomorphism $\kappa(x) \rightarrow K$. When $X=\Spec B$, this holds because a ring homomorphism $B \rightarrow K$ determines the pair consisting of its kernel, a prime ideal $\mathfrak{p}$, and a homomorphism $\kappa(\mathfrak{p}) \rightarrow K$; in general, we choose an affine open neighborhood of $x$.

First assume that $\varphi$ is separated, and let $\gamma_1, \gamma_2$ be two liftings of the above square. Since $\varphi\circ \gamma_1=\varphi\circ \gamma_2=\beta$, by the universal property of the fiber product there exists a unique $\theta:\Spec A \rightarrow X\times_YX$ such that $\pi_1\circ \theta=\gamma_1$ and $\pi_2\circ \theta=\gamma_2$, where $\pi_1,\pi_2$ are the two projections. Since $\Delta$ is a closed embedding, its base change

$$Z=\Spec A\times_{X\times_YX}X \rightarrow \Spec A$$

is also a closed embedding. Indeed, closed embeddings are stable under base change because, affine-locally, the base change of $B \rightarrow B/\mathfrak{b}$ is $C \rightarrow C\otimes_B(B/\mathfrak{b})\cong C/\mathfrak{b}C$, which is still surjective. ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="fstql" })

On the other hand, $\pi_1\circ \theta\circ \iota=\gamma_1\circ \iota=\alpha$ and $\pi_2\circ \theta\circ \iota=\gamma_2\circ \iota=\alpha$, while $\pi_1\circ \Delta\circ \alpha=\alpha$ and $\pi_2\circ\Delta\circ \alpha=\alpha$, so the uniqueness in the universal property gives $\theta\circ \iota=\Delta\circ \alpha$. Therefore $\iota$ factors through the pullback $Z$, and in particular the image of $Z \rightarrow \Spec A$ is a closed set containing the image of $\iota$, which is the zero ideal $(0)$ of $A$. Since $A$ is a domain, $(0)$ is the generic point of $\Spec A$ ([§The Topology of Schemes, ⁋Example 5](/en/math/scheme_theory/topology_of_schemes#ex5){: data-lid="4yxw9" }), so the only closed subset of $\Spec A$ containing $(0)$ is $\Spec A$ itself. Now $Z$, being a closed subscheme of $\Spec A$, is of the form $\Spec(A/\mathfrak{a})$ for some ideal $\mathfrak{a}\subseteq A$ ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="2idz8" }), and since its image is all of $\Spec A$, the ideal $\mathfrak{a}$ is contained in every prime ideal of $A$, that is,

$$\mathfrak{a}\subseteq \mathfrak{N}(A)=(0)$$

where the last equality holds because $A$ is a domain. Therefore $Z \rightarrow \Spec A$ is an isomorphism, which means that $\theta$ factors through $\Delta$, that is, $\theta=\Delta\circ \gamma$ for some $\gamma:\Spec A \rightarrow X$. Then

$$\gamma_1=\pi_1\circ \theta=\pi_1\circ \Delta\circ \gamma=\gamma,\qquad \gamma_2=\pi_2\circ \theta=\pi_2\circ\Delta\circ \gamma=\gamma$$

so $\gamma_1=\gamma_2$. This direction does not use the assumption that $X$ is Noetherian.

Conversely, assume that every square has at most one lifting. By [Proposition 4](#prop4){: data-lid="e3n7c" }, it suffices to show that $\Delta(X)$ is a closed subset of $X\times_YX$.

First we observe that every point of $\cl(\Delta(X))$ is a specialization of some point of $\Delta(X)$. Since $X$ is a Noetherian scheme, it is also Noetherian as a topological space ([§The Topology of Schemes, ⁋Definition 14](/en/math/scheme_theory/topology_of_schemes#def14){: data-lid="w96fv" }), and thus has finitely many irreducible components $X_1,\ldots, X_r$. ([\[Topology\] §Dimension, ⁋Proposition 13](/en/math/topology/dimension#prop13){: data-lid="y6vhy" }) Since each $X_i$ is an irreducible closed subset, if we choose an affine open subset $U=\Spec C\subseteq X$ meeting $X_i$, then $X_i\cap U$ is an irreducible closed subset of $U$ and hence has a generic point $\eta_i$. ([§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="9tzoq" }) Since $X_i\cap U$ is dense in $X_i$, we have $\cl(\{\eta_i\})=X_i$, and therefore $X=\bigcup_{i=1}^r\cl(\{\eta_i\})$. By the continuity of $\Delta$, it follows that $\Delta(X)\subseteq \bigcup_{i=1}^r \cl(\{\Delta(\eta_i)\})$, where the right-hand side is closed, being a finite union of closed sets. Conversely, each $\Delta(\eta_i)$ belongs to $\Delta(X)$, so we obtain

$$\cl(\Delta(X))=\bigcup_{i=1}^r\cl(\{\Delta(\eta_i)\})$$

Thus any point of $\cl(\Delta(X))$ is a specialization of some $\Delta(\eta_i)\in \Delta(X)$. ([§The Topology of Schemes, ⁋Definition 2](/en/math/scheme_theory/topology_of_schemes#def2){: data-lid="2jflw" }) Therefore, once we show that $\Delta(X)$ is closed under specialization, we have $\Delta(X)=\cl(\Delta(X))$ and the proof is complete.

Let $\xi=\Delta(x)\in \Delta(X)$ and $\eta\in\cl(\{\xi\})$. If we give the closed set $T=\cl(\{\xi\})$ the reduced scheme structure ([§Closed Subschemes, ⁋Definition 14](/en/math/scheme_theory/closed_subschemes#def14){: data-lid="u2358" }), then $T$ is an integral scheme with generic point $\xi$. Choose an affine open subset $\Spec B\subseteq T$ containing $\eta$. Since the generic point belongs to every nonempty open set, $\Spec B$ also contains $\xi$. Moreover, $B$ is a domain and $\xi$ corresponds to its zero ideal, so

$$K:=\kappa(\xi)=\mathcal{O}_{T,\xi}=\Frac(B), \qquad \mathcal{O}:=\mathcal{O}_{T,\eta}=B_\mathfrak{q}\subseteq K$$

where $\mathfrak{q}$ is the prime ideal corresponding to $\eta$. In particular $\mathcal{O}$ is a local domain with $\Frac(\mathcal{O})=K$. By the existence theorem cited above, we can choose a valuation ring $A$ of $K$ dominating $\mathcal{O}$. The morphism induced by the local homomorphism $\mathcal{O} \rightarrow A$,

$$\chi:\Spec A \rightarrow \Spec \mathcal{O} \rightarrow T \hookrightarrow X\times_YX$$

sends the generic point $(0)$ of $\Spec A$ to $\xi$ and the closed point $\mathfrak{m}_A$ to $\eta$.

Now let $\gamma_1=\pi_1\circ \chi$ and $\gamma_2=\pi_2\circ \chi$, and consider $\omega=\varphi\circ \gamma_1=\varphi\circ \gamma_2:\Spec A \rightarrow Y$, which is well-defined because $\varphi\circ \pi_1=\varphi\circ \pi_2$. As we saw in the proof of [Proposition 4](#prop4){: data-lid="z4612" }, if we choose an affine open neighborhood $U$ of $x$ and an affine open subset $V$ of $Y$ containing $\varphi(U)$, then $U\times_VU$ is an open neighborhood of $\xi$ in $X\times_YX$ over which $\Delta$ is a closed embedding ([Lemma 5](#lem5){: data-lid="ibtdv" }). Hence the morphism between stalks $\mathcal{O}_{X\times_YX,\xi} \rightarrow \mathcal{O}_{X,x}$ is surjective, and so is $\kappa(\xi) \rightarrow \kappa(x)$. On the other hand, since $\pi_1\circ\Delta=\id_X$, the composition $\kappa(x) \rightarrow \kappa(\xi) \rightarrow \kappa(x)$ is the identity map, and therefore the two morphisms are mutually inverse isomorphisms. That is, $K=\kappa(\xi)\cong\kappa(x)$. Under this identification, let $\alpha:\Spec K \rightarrow X$ be the canonical morphism defined by the point $x$ and $\kappa(x)\cong K$. Then $\Delta\circ \alpha$ is the canonical morphism defined by the point $\xi$ and $\kappa(\xi)\cong K$, and this equals $\chi\circ \iota$, since $\chi\circ \iota$ has image $\xi$ and induces the identity map of $\kappa(\xi)=\Frac(\mathcal{O})=K$ on residue fields. Therefore

$$\gamma_1\circ \iota=\pi_1\circ \chi\circ \iota=\pi_1\circ \Delta\circ \alpha=\alpha,\qquad \gamma_2\circ \iota=\pi_2\circ \chi\circ \iota=\pi_2\circ\Delta\circ \alpha=\alpha$$

and $\varphi\circ \gamma_1=\varphi\circ \gamma_2=\omega$, so $\gamma_1$ and $\gamma_2$ are two liftings of the square given by $\alpha$ and $\omega$. By assumption $\gamma_1=\gamma_2$. Then $\Delta\circ \gamma_1$ and $\chi$ both give $\gamma_1$ and $\gamma_2=\gamma_1$ when composed with $\pi_1$ and $\pi_2$ respectively, so $\chi=\Delta\circ \gamma_1$ by the universal property of the fiber product. Therefore

$$\eta=\chi(\mathfrak{m}_A)=\Delta(\gamma_1(\mathfrak{m}_A))\in \Delta(X)$$

and $\Delta(X)$ is closed under specialization. Combined with the earlier observation, this gives $\Delta(X)=\cl(\Delta(X))$, so $\Delta(X)$ is a closed set, and by [Proposition 4](#prop4){: data-lid="w9o38" }, $\varphi$ is separated.
:::

Intuitively, $\Spec A$ consists of the generic point $(0)$ and the closed point $\mathfrak{m}_A$ to which it specializes, and the condition $\gamma\circ \iota=\alpha$ forces the generic point to go to the image $\xi$ of $\alpha$. Giving a lifting $\gamma:\Spec A \rightarrow X$ therefore means specifying a point $\eta=\gamma(\mathfrak{m}_A)$ with $\eta\in \cl(\{\xi\})$, that is, choosing a limit of the given germ inside $X$. Thus the uniqueness of liftings says that a single germ cannot have two different limits, and as the proof shows, this is precisely the topological condition that $\Delta(X)$ is closed under specialization. Conversely, it is the existence theorem for valuation rings used in the proof that realizes an arbitrary specialization inside $X$ as such a germ, and this is why the criterion is required for arbitrary valuation rings, not just discrete ones. The prime ideals of a general valuation ring can form longer chains, so its $\Spec$ departs from the two-point picture of [Example 2](#ex2){: data-lid="tkfvl" }. If $Y$ is Noetherian and $\varphi$ is a finite type morphism, however, it suffices to consider arbitrary discrete valuation rings in the theorem above, so that picture survives intact. We omit the proof of this fact, as it is out of reach with what we have so far.

Let us check this picture in a concrete example.

::: Example 7
We used [Proposition 4](#prop4){: data-lid="181gq" } above to check that the line with double origin $X$ is not separated, but with [Theorem 6](#thm6){: data-lid="x8rqr" } the same fact can be read directly in terms of limits of curves. The ring $A=\mathbb{K}[t]_{(t)}$ is a discrete valuation ring with uniformizer $t$ and quotient field $K=\Frac(A)=\mathbb{K}(t)$, and we set $Y=\Spec\mathbb{K}$. Consider the morphism $\alpha:\Spec K \rightarrow X$ defined by the ring homomorphism $\mathbb{K}[\x_1] \rightarrow K$, $\x_1\mapsto t$. Since $t$ is a unit of $K$, the image of $\alpha$ lies in the open set where the two charts overlap. Since everything is over $\mathbb{K}$, $\alpha$ and the structure morphism $\Spec A \rightarrow \Spec\mathbb{K}$ form an outer square.

As before, let the two charts be $X_1=\Spec\mathbb{K}[\x_1]$ and $X_2=\Spec\mathbb{K}[\x_2]$, and define two morphisms into them,

$$\gamma_1:\Spec A \rightarrow X_1\subseteq X,\qquad \gamma_2:\Spec A \rightarrow X_2\subseteq X$$

by $\x_1\mapsto t$ and $\x_2\mapsto t$ respectively; both are well-defined since $t\in A$. Since the two charts are glued by identifying $\x_1$ with $\x_2$ away from the origin, we have $\gamma_1\circ \iota=\gamma_2\circ \iota=\alpha$, so both are liftings of this square. However, $\gamma_1$ sends $\mathfrak{m}_A=(t)$ to the origin $0_1$ of the first chart, while $\gamma_2$ sends it to the origin $0_2$ of the second, so $\gamma_1\neq \gamma_2$. The germ of a curve with a point missing thus has two limits, and this is why $X$ is not separated.

{% diagram Math/Scheme_Theory/Valuative_Criteria-3.svg width="27.80em" alt="Two liftings to the line with double origin" %}
:::

We also obtain the following from [Theorem 6](#thm6){: data-lid="wqkn1" }.

::: Corollary 8
For Noetherian schemes,

1. Open embeddings and closed embeddings are both separated.
2. The composition of two separated morphisms is separated.
3. Separated morphisms are preserved under base change.
4. Separated morphisms are preserved under fiber products.
5. If $\varphi:X \rightarrow Y$ and $\psi:Y \rightarrow Z$ are scheme morphisms and $\psi\circ \varphi$ is separated, then so is $\varphi$.
:::
::: Proof
We check item 1 directly from the definition. If $\varphi$ is a closed embedding, then for each affine open subset $V=\Spec B$ of $Y$, we have $\varphi^{-1}(V)=\Spec A$ and $B \rightarrow A$ is surjective ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="5rcoh" }), and as $V$ ranges over all such subsets, the $\varphi^{-1}(V)\times_V\varphi^{-1}(V)$ cover $X\times_YX$. Over each of these, $\Delta$ is a closed embedding by the computation in [Lemma 5](#lem5){: data-lid="3kf0n" }, and since being a closed embedding is affine-local on the target, $\Delta$ itself is a closed embedding. If $\varphi$ is an open embedding, view $X$ as an open subscheme of $Y$, and consider affine open subsets $V=\Spec B$ of $Y$ together with the basic open subsets $\Spec B_b$ of $X$ contained in them. Then the $\Spec B_b\times_V\Spec B_{b'}$ cover $X\times_YX$, and since

$$B_b\otimes_BB_{b'}\cong B_{bb'}=\mathcal{O}(\Spec B_b\cap \Spec B_{b'})$$

$\Delta$ is an isomorphism over each of them, and in particular a closed embedding.

The remaining items follow from the criterion of [Theorem 6](#thm6){: data-lid="w0ats" }; we only need to check that the uniqueness of liftings is inherited.

For item 2, suppose we are given an outer square $\alpha:\Spec K \rightarrow X$, $\beta:\Spec A \rightarrow Z$ for $\psi\circ \varphi$ and two liftings $\gamma_1,\gamma_2:\Spec A \rightarrow X$. Then $\varphi\circ \gamma_1$ and $\varphi\circ \gamma_2$ are two liftings of the square for $\psi$ given by $\alpha' = \varphi\circ \alpha$ and $\beta$, so $\varphi\circ \gamma_1=\varphi\circ \gamma_2$. Hence $\gamma_1,\gamma_2$ are two liftings of the square for $\varphi$ given by $\alpha$ and $\varphi\circ \gamma_1$, so $\gamma_1=\gamma_2$.

For item 3, given $Y' \rightarrow Y$, let $X'=X\times_YY'$ and $\varphi':X' \rightarrow Y'$, and suppose we are given a square for $\varphi'$ and two liftings $\gamma_1',\gamma_2':\Spec A \rightarrow X'$. Their compositions with $X' \rightarrow X$ are two liftings of a square for $\varphi$ and are therefore equal, and their compositions to $Y'$ are both the morphism given by the square. By the uniqueness in the universal property of the fiber product, $\gamma_1'=\gamma_2'$.

For item 5, given a square for $\varphi$ and two liftings $\gamma_1,\gamma_2$, composing $\Spec A \rightarrow Y$ with $\psi$ yields a square for $\psi\circ \varphi$. Since $\gamma_1,\gamma_2$ are two liftings of this square, $\gamma_1=\gamma_2$.

Finally, for item 4, let $\varphi:X \rightarrow Y$ and $\varphi':X' \rightarrow Y'$ be separated morphisms between $S$-schemes. Then $\varphi\times \varphi'$ factors as the composition

$$X\times_SX' \rightarrow Y\times_SX' \rightarrow Y\times_SY'$$

and since the two morphisms are base changes of $\varphi$ and $\varphi'$ respectively, the claim follows from items 3 and 2.
:::

In particular, items 2 and 5 together show that when $Y$ is a separated scheme, a $Y$-scheme $X$ is a separated scheme if and only if its structure morphism $X \rightarrow Y$ is separated. Since an affine scheme is always separated by [Lemma 5](#lem5){: data-lid="5oqw5" }, the separatedness of a scheme over an affine scheme, for instance, can be determined from its structure morphism alone.

Separatedness is also used to determine when two morphisms are equal. Let $X$ be a reduced scheme, $Y$ a separated scheme, and $\varphi,\psi: X \rightarrow Y$ two morphisms that agree on a dense open subset $W$ of $X$. If $\theta: X \rightarrow Y\times_{\Spec \mathbb{Z}}Y$ is the morphism induced by $\varphi$ and $\psi$, then the locus where $\varphi$ and $\psi$ agree is given by the base change of $\Delta$ along $\theta$, and since the base change of a closed embedding is again a closed embedding (proof of [Theorem 6](#thm6){: data-lid="r5pq9" }), this locus is a closed subscheme of $X$. It contains $W$ and is therefore topologically all of $X$, so the ideal sheaf defining it is contained in $\mathfrak{N}(A)=0$ on each affine open subset $\Spec A$ of $X$ ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="4pwe3" }), and therefore $\varphi=\psi$. Applying this to [§Properties of Scheme Morphisms, ⁋Definition 22](/en/math/scheme_theory/properties_of_scheme_morphisms#def22){: data-lid="10i9t" }, we see that when $Y$ is separated and $X$ is reduced, the equivalence relation on rational maps becomes the condition that two representatives agree on all of $U\cap V$. In that post we verified this when $Y$ is affine; since affine schemes are always separated, that is a special case of the argument above.

## Proper Morphisms

We now turn to the property corresponding to compactness. In topology, we saw that compactness can be rephrased as the condition of being universally closed ([\[Topology\] §Proper Maps, ⁋Theorem 6](/en/math/topology/proper_maps#thm6){: data-lid="zoub8" }), and in algebraic geometry this condition, with products replaced by fiber products, is taken as the definition.

::: Definition 9
We say $\varphi:X \rightarrow Y$ is *universally closed* if $\varphi$ is a closed map and, for any $Y' \rightarrow Y$, the morphism $X\times_Y Y' \rightarrow Y'$ is also closed. A separated and universally closed morphism of finite type is called a *proper morphism*.
:::

The second condition includes the first, as we see by setting $Y'=Y$, so the only real condition is that every base change is a closed map. Since we work within the category of Noetherian schemes in this section, when checking universal closedness below we only consider base changes $Y' \rightarrow Y$ with $Y'$ Noetherian. The condition for arbitrary $Y'$ follows from this by a limit argument: we reduce to the case where $Y'$ is affine and write its coordinate ring as a filtered colimit of finitely generated subalgebras. This is beyond the scope of this post, so we omit it.

Since properness requires both separatedness and universal closedness, its criterion also splits into two pieces. [Theorem 6](#thm6){: data-lid="n623r" } tests separatedness by the uniqueness of liftings, so what remains is to show that the existence of liftings tests universal closedness.

::: Proposition 10
Let $\varphi:X \rightarrow Y$ be a finite type scheme morphism between Noetherian schemes. Then $\varphi$ is universally closed if and only if, for any valuation ring $A$ with quotient field $K=\Frac(A)$ and any scheme morphisms $\Spec A \rightarrow Y$ and $\Spec K \rightarrow X$ forming the outer square of the commutative diagram

{% diagram Math/Scheme_Theory/Valuative_Criteria-2.svg width="8.45em" alt="valuative_criterion" %}

there exists at least one $\Spec A \rightarrow X$ making the whole diagram commute.
:::
::: Proof
As in the proof of [Theorem 6](#thm6){: data-lid="aiq7l" }, write the outer square as $\alpha:\Spec K \rightarrow X$, $\beta:\Spec A \rightarrow Y$, $\iota:\Spec K \rightarrow \Spec A$, and continue to use the two standard facts cited in that proof: a local subring of a field $K$ is always dominated by a valuation ring $A$ with $\Frac(A)=K$, and a morphism $\Spec K \rightarrow X$ is the same as a pair consisting of a point $x\in X$ and a field homomorphism $\kappa(x) \rightarrow K$. To these we add the following maximality property of valuation rings. If a local subring $\mathcal{O}\subseteq K$ dominates a valuation ring $A$ of $K$, then $\mathcal{O}=A$. Indeed, suppose that $c\in\mathcal{O}$ is not $0$ and $c\notin A$. Then $c^{-1}\in A$ by the definition of a valuation ring, and since $c\notin A$, $c^{-1}$ is not a unit of $A$. Hence $c^{-1}\in\mathfrak{m}_A\subseteq \mathfrak{m}_\mathcal{O}$, but since $c\in\mathcal{O}$, $c^{-1}$ is a unit of $\mathcal{O}$, a contradiction. Therefore $\mathcal{O}\subseteq A$, and since $A\subseteq\mathcal{O}$ by the definition of domination, $\mathcal{O}=A$.

First, suppose that $\varphi$ is universally closed; we construct a lifting. Base change along $\beta$ gives $X_A=X\times_Y\Spec A$ and the projection $\pi:X_A \rightarrow \Spec A$, which is a closed map. ([Definition 9](#def9){: data-lid="lxunk" }) By the universal property of the fiber product, $\alpha$ and $\iota$ induce a morphism $\tilde{\alpha}:\Spec K \rightarrow X_A$ over $\Spec A$. If we find a section $\Spec A \rightarrow X_A$ of $\pi$ extending $\tilde{\alpha}$, then projecting it to $X$ gives the desired lifting.

Let $\xi\in X_A$ be the image of $\tilde{\alpha}$, and give $Z=\cl(\{\xi\})$ the reduced scheme structure. ([§Closed Subschemes, ⁋Definition 14](/en/math/scheme_theory/closed_subschemes#def14){: data-lid="digg0" }) Since $\pi\circ\tilde{\alpha}=\iota$, $\pi(\xi)$ is the generic point $(0)$ of $\Spec A$, and since $\pi$ is a closed map, $\pi(Z)$ is a closed set containing $(0)$, namely all of $\Spec A$. Therefore, there exists $z\in Z$ with $\pi(z)=\mathfrak{m}_A$.

Let us examine the residue fields. The morphism $\kappa((0))=K \rightarrow K$ induced by $\pi\circ \tilde{\alpha}=\iota$ at $(0)$ is the identity map. It is the composition of the morphism $K\rightarrow\kappa(\xi)$ induced by $\pi$ and the morphism $\kappa(\xi) \rightarrow K$ induced by $\tilde{\alpha}$, so these two are mutually inverse isomorphisms. That is, $\kappa(\xi)\cong K$. Since $Z$ is an integral scheme with generic point $\xi$, choosing an affine open subset containing $z$ as in the proof of [Theorem 6](#thm6){: data-lid="0skwb" } shows that

$$\mathcal{O}:=\mathcal{O}_{Z,z}\subseteq \kappa(\xi)=K,\qquad \Frac(\mathcal{O})=K$$

Moreover, the morphism $A=\mathcal{O}_{\Spec A,\mathfrak{m}_A} \rightarrow \mathcal{O}_{Z,z}$ induced by $\pi\vert_Z$ is a local homomorphism, and since it induces the identity $K \rightarrow \kappa(\xi)=K$ at the generic point, it is an inclusion between subrings of $K$. That is, $\mathcal{O}$ is a local subring of $K$ dominating $A$, and by the maximality above, $\mathcal{O}_{Z,z}=A$.

We thus obtain the canonical morphism $\Spec A=\Spec\mathcal{O}_{Z,z} \rightarrow Z \hookrightarrow X_A$, which is a section of $\pi$ because its composition with $\pi$ corresponds to the identity map of $A$ on the level of rings. The restriction of this section to $\Spec K$ has image $\xi$ and induces the identity map of $\kappa(\xi)=K$ on residue fields, so it equals $\tilde{\alpha}$. Therefore, projecting this section to $X$, we obtain $\gamma:\Spec A \rightarrow X$ satisfying $\gamma\circ \iota=\alpha$ and $\varphi\circ \gamma=\beta$.

Conversely, assume that the existence part holds. Following the convention stated after [Definition 9](#def9){: data-lid="sw2of" }, we only consider base changes $Y' \rightarrow Y$ by Noetherian schemes.

First, the existence part is stable under base change. Given $Y' \rightarrow Y$, let $X'=X\times_YY'$ and $\varphi':X' \rightarrow Y'$, and suppose that $\Spec K \rightarrow X'$ and $\Spec A \rightarrow Y'$ form an outer square for $\varphi'$. Composing these with $X' \rightarrow X$ and $Y' \rightarrow Y$ gives an outer square for $\varphi$, so there exists a lifting $\gamma:\Spec A \rightarrow X$, and by the universal property $\gamma$ and $\Spec A \rightarrow Y'$ determine a unique $\gamma':\Spec A \rightarrow X'$. The morphism $\gamma'\circ \iota$ agrees with the given $\Spec K \rightarrow X'$ after composition with each of $X' \rightarrow X$ and $X' \rightarrow Y'$, so the two are equal, and hence $\gamma'$ is a lifting for $\varphi'$. Moreover, finite type morphisms are stable under base change, and a scheme of finite type over a Noetherian scheme is again Noetherian, so $X'$ is Noetherian and $\varphi'$ is of finite type. It therefore suffices to show that if $X$ is a Noetherian scheme and a finite type morphism $\varphi:X \rightarrow Y$ satisfies the existence part of the criterion, then $\varphi$ is a closed map; applying this to every base change completes the proof.

To show this, choose a closed subset $T$ of $X$ and give it the reduced scheme structure. Since the closed embedding $T\hookrightarrow X$ is a finite morphism ([§Closed Subschemes, ⁋Proposition 4](/en/math/scheme_theory/closed_subschemes#prop4){: data-lid="alkct" }), it is of finite type, and hence $T$ is a Noetherian scheme and $\varphi\vert_T:T \rightarrow Y$ is also of finite type. Moreover, $\varphi\vert_T$ inherits the existence part of the criterion. Indeed, if $\Spec K \rightarrow T$ and $\Spec A \rightarrow Y$ form a square for $\varphi\vert_T$, applying the criterion to $\Spec K \rightarrow T\hookrightarrow X$ gives a lifting $\gamma_0:\Spec A \rightarrow X$. Every point of $\Spec A$ is a specialization of the generic point $(0)$ and morphisms preserve specialization, so $\gamma_0(\Spec A)\subseteq \cl(\{\gamma_0((0))\})\subseteq T$, and since $\Spec A$ is reduced, $\gamma_0$ factors through $T$. The last fact is proved as follows. Suppose that the image of a morphism $\psi:S \rightarrow X$ from a reduced scheme $S$ is contained in a closed set $T$, and choose an affine open subset $\Spec B$ of $X$ and an affine open subset $\Spec R$ of $\psi^{-1}(\Spec B)$. If $T\cap \Spec B=Z(\mathfrak{b})$ ($\mathfrak{b}$ a radical ideal), then the reduced structure of $T$ on it is $\Spec (B/\mathfrak{b})$, and the corresponding ring homomorphism $\phi:B \rightarrow R$ satisfies $\mathfrak{b}\subseteq \phi^{-1}(\mathfrak{p})$ for any prime ideal $\mathfrak{p}\subseteq R$, so

$$\phi(\mathfrak{b})\subseteq \bigcap_{\mathfrak{p}\in\Spec R}\mathfrak{p}=\mathfrak{N}(R)=(0)$$

Hence $\phi$ factors uniquely through $B/\mathfrak{b}$, and the local factorizations thus obtained glue by uniqueness.

Therefore, it suffices to show that $\varphi(T)=\varphi\vert_T(T)$ is a closed set. In other words, we only need to show that if a finite type morphism $\varphi:X \rightarrow Y$ (with $X$ Noetherian) satisfies the existence part of the criterion, then its image $\varphi(X)$ is closed.

We first show that $\varphi(X)$ is closed under specialization. Let $y_1=\varphi(x_1)\in \varphi(X)$ and $y_0\in\cl(\{y_1\})$. If we give $W=\cl(\{y_1\})$ the reduced scheme structure, then $W$ is an integral scheme with generic point $y_1$, and as before, $\mathcal{O}=\mathcal{O}_{W,y_0}$ is a local domain with $\Frac(\mathcal{O})=\kappa(y_1)$. Now let $K=\kappa(x_1)$, and view $\mathcal{O}$ as a local subring of $K$ via the field homomorphism $\kappa(y_1)\hookrightarrow K$ induced by $\varphi$. Then there exists a valuation ring $A$ of $K$ dominating $\mathcal{O}$, and from this we obtain two morphisms

$$\Spec A \rightarrow \Spec\mathcal{O} \rightarrow W\hookrightarrow Y,\qquad \alpha:\Spec K \rightarrow X$$

where $\alpha$ is the canonical morphism defined by the point $x_1$ and $\kappa(x_1)=K$. These two form an outer square, because both composite morphisms $\Spec K \rightarrow Y$ are the canonical morphism defined by the point $y_1$ and the field homomorphism $\kappa(y_1)\hookrightarrow K$. By the existence part of the criterion, there exists a lifting $\gamma_0:\Spec A \rightarrow X$, and since $\Spec A \rightarrow \Spec\mathcal{O}$ comes from a local homomorphism, $\mathfrak{m}_A$ maps to $\mathfrak{m}_\mathcal{O}$, that is, to $y_0$. Therefore $\varphi(\gamma_0(\mathfrak{m}_A))=y_0$, and so $y_0\in \varphi(X)$.

Finally, we repeat the topological observation from the proof of [Theorem 6](#thm6){: data-lid="o4z6c" }. If $\eta_1,\ldots,\eta_r$ are the generic points of the irreducible components $X_1,\ldots,X_r$ of $X$, then $X=\bigcup_{i=1}^r\cl(\{\eta_i\})$, so

$$\cl(\varphi(X))=\bigcup_{i=1}^r\cl(\{\varphi(\eta_i)\})$$

and therefore every point of $\cl(\varphi(X))$ is a specialization of a point of $\varphi(X)$. Since we showed above that $\varphi(X)$ is closed under specialization, $\varphi(X)=\cl(\varphi(X))$.
:::

Combining the two pieces, we obtain the criterion for properness.

::: Theorem 11
Let $\varphi:X \rightarrow Y$ be a finite type scheme morphism between Noetherian schemes. Then $\varphi$ is proper if and only if, for any valuation ring $A$ with quotient field $K=\Frac(A)$ and any scheme morphisms $\Spec A \rightarrow Y$ and $\Spec K \rightarrow X$ forming the outer square of the commutative diagram

{% diagram Math/Scheme_Theory/Valuative_Criteria-2.svg width="8.45em" alt="valuative_criterion" %}

there exists exactly one $\Spec A \rightarrow X$ making the whole diagram commute.
:::
::: Proof
Since $\varphi$ is assumed to be of finite type, by [Definition 9](#def9){: data-lid="y3pol" } it is proper if and only if it is separated and universally closed. By [Theorem 6](#thm6){: data-lid="pfj5u" }, $\varphi$ is separated if and only if every outer square has at most one lifting, and by [Proposition 10](#prop10){: data-lid="evq3p" }, $\varphi$ is universally closed if and only if every outer square has at least one lifting. The two conditions together say precisely that every square has exactly one lifting.
:::

It is worth seeing how the criterion can fail. In [Example 7](#ex7){: data-lid="9lx40" } uniqueness failed; in the following example, existence fails.

::: Example 12
The affine line $\mathbb{A}^1_\mathbb{K}=\Spec\mathbb{K}[\x]$ is not proper over $\Spec\mathbb{K}$. Choose $A=\mathbb{K}[t]_{(t)}$ and $K=\Frac(A)=\mathbb{K}(t)$, and consider the morphism $\alpha:\Spec K \rightarrow \mathbb{A}^1_\mathbb{K}$ defined by the ring homomorphism

$$\mathbb{K}[\x] \rightarrow K;\qquad \x\mapsto 1/t$$

Since everything is over $\mathbb{K}$, $\alpha$ and the structure morphism $\Spec A \rightarrow \Spec\mathbb{K}$ form an outer square. A lifting $\gamma:\Spec A \rightarrow \mathbb{A}^1_\mathbb{K}$, if it existed, would correspond to a ring homomorphism $\mathbb{K}[\x] \rightarrow A$, and the condition $\gamma\circ \iota=\alpha$ would mean that the composition of this homomorphism with $A\hookrightarrow K$ sends $\x$ to $1/t$. We would then have $1/t\in A$, which is impossible since $t$ is a uniformizer of $A$. Therefore no lifting exists, and by [Theorem 11](#thm11){: data-lid="a9w1f" }, $\mathbb{A}^1_\mathbb{K} \rightarrow \Spec\mathbb{K}$ is not proper.

Geometrically, this $\alpha$ is a germ of a curve escaping from the origin to infinity, and the criterion detects precisely that its limit does not exist in $\mathbb{A}^1_\mathbb{K}$. If we do the same calculation in $\mathbb{P}^1_\mathbb{K}$, then $1/t$ becomes $t$ in the chart at infinity, so a lifting exists; this is generalized in [Theorem 15](#thm15){: data-lid="jd08w" }.

{% diagram Math/Scheme_Theory/Valuative_Criteria-4.svg width="23.80em" alt="A limit that exists in P^1 but not in A^1" %}
:::

As in the separated case, we have the following corollary.

::: Corollary 13
For Noetherian schemes,

1. A closed embedding is proper.
2. The composition of proper morphisms is proper. 
3. Proper morphisms are preserved under base change.
4. Proper morphisms are preserved under fiber products.
5. If $\varphi:X \rightarrow Y$ and $\psi:Y \rightarrow Z$ are scheme morphisms, $\psi$ is separated, and $\psi\circ \varphi$ is proper, then $\varphi$ is also proper.
:::
::: Proof
For item 1, a closed embedding is separated by item 1 of [Corollary 8](#cor8){: data-lid="rgpb4" }, and since it is a finite morphism ([§Closed Subschemes, ⁋Proposition 4](/en/math/scheme_theory/closed_subschemes#prop4){: data-lid="zx1p0" }), it is of finite type. Also, a closed embedding is a closed map and is stable under base change (proof of [Theorem 6](#thm6){: data-lid="4vyh4" }), so it is universally closed.

For item 2, separatedness is item 2 of [Corollary 8](#cor8){: data-lid="mp4yr" }, and a composition of finite type morphisms is of finite type, so it suffices to show that the composition is universally closed. Given $Z' \rightarrow Z$, we have $X\times_ZZ'=X\times_Y(Y\times_ZZ')$, so the two morphisms in

$$X\times_ZZ' \rightarrow Y\times_ZZ' \rightarrow Z'$$

are base changes of $\varphi$ and $\psi$ respectively, and thus both are closed maps. Since a composition of closed maps is closed, $X\times_ZZ' \rightarrow Z'$ is also closed.

For item 3, separatedness is item 3 of [Corollary 8](#cor8){: data-lid="nkost" }, being of finite type is stable under base change, and universal closedness is immediate from the definition, since a base change of a base change is again a base change. Item 4 then follows from items 2 and 3 by the same factorization as in item 4 of [Corollary 8](#cor8){: data-lid="t17og" }.

Finally, for item 5, consider the graph morphism $\Gamma_\varphi:X \rightarrow X\times_ZY$ induced by $\id_X$ and $\varphi$; then $\varphi=\pi_2\circ\Gamma_\varphi$. The square formed by $\Gamma_\varphi$ and $\varphi\times\id_Y: X\times_ZY \rightarrow Y\times_ZY$ is a cartesian square with base $\Delta_{Y/Z}:Y \rightarrow Y\times_ZY$. Indeed, for any $T$, matching the two morphisms to $Y\times_ZY$ amounts to choosing a pair $\alpha:T \rightarrow X$, $\beta:T \rightarrow Y$ with $\varphi\circ \alpha=\beta$, and such a pair is determined by $\alpha$ alone. Since $\psi$ is separated by assumption, $\Delta_{Y/Z}$ is a closed embedding, so $\Gamma_\varphi$ is also a closed embedding and is proper by item 1. On the other hand, $\pi_2:X\times_ZY \rightarrow Y$ is the base change of $\psi\circ \varphi$ along $\psi$, so it is proper by item 3. Therefore, by item 2, $\varphi=\pi_2\circ\Gamma_\varphi$ is proper.
:::

Item 5 assumes that $\psi$ is separated because, in the proof, $\Gamma_\varphi$ is a closed embedding precisely on the grounds that $\Delta_{Y/Z}$ is one. Without this assumption, there is no guarantee that $\Gamma_\varphi$ is a closed embedding, and the argument breaks down. No such assumption was needed in item 5 of [Corollary 8](#cor8){: data-lid="oyrqc" }, so note that the two items differ in form.

The first of these results is used often, so it is useful to look at it a little more closely. A closed embedding is clearly a monomorphism, so by the first result of the corollary above, a closed embedding is a proper monomorphism. What matters is that the converse also holds: a proper monomorphism is a closed embedding. The proof requires Zariski's main theorem, however, so we omit it.

This first result can also be viewed as a special case of the following, which is the most typical example of how the criterion is used in practice: existence follows from the single fact that a valuation ring is integrally closed.

::: Corollary 14
A finite morphism between Noetherian schemes is proper.
:::
::: Proof
A finite morphism $\varphi:X \rightarrow Y$ is an affine morphism, so for any affine open subset $V\subseteq Y$, $\varphi^{-1}(V)$ is affine, and hence by [Lemma 5](#lem5){: data-lid="pvdpg" } and the affine-local criterion for closed embeddings ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="wadgf" }), $\varphi$ is separated. Also, a finite morphism is of finite type. ([§Properties of Scheme Morphisms, ⁋Proposition 15](/en/math/scheme_theory/properties_of_scheme_morphisms#prop15){: data-lid="jgfwg" }) Therefore, by [Theorem 11](#thm11){: data-lid="8wfql" }, it suffices to check the existence of liftings.

Suppose we are given an outer square $\alpha:\Spec K \rightarrow X$, $\beta:\Spec A \rightarrow Y$. Every point of $\Spec A$ is a specialization of the generic point $(0)$ and morphisms preserve specialization, so if we choose an affine open subset $V=\Spec B$ of $Y$ containing $\beta(\mathfrak{m}_A)$, then $V$ also contains $\beta((0))$ and hence $\beta$ factors through $V$. Then the image of $\alpha$ lies in $\varphi^{-1}(V)=\Spec C$, and $C$ is finitely generated as a $B$-module. The problem is now, given the ring homomorphisms

$$B \rightarrow A,\qquad C \rightarrow K$$

to construct a homomorphism $C \rightarrow A$ compatible with them.

Since any $c\in C$ is integral over $B$, it satisfies

$$c^n+b_{n-1}c^{n-1}+\cdots+b_0=0$$

for some $b_i\in B$. Applying $C \rightarrow K$ to this equation, we see that the image of $c$ is integral over the image of $B$, which lies in $A$, so the image of $c$ is integral over $A$. But a valuation ring is always integrally closed ([\[Commutative Algebra\] §Divisors, ⁋Proposition 6](/en/math/commutative_algebra/divisors#prop6){: data-lid="rxxtj" }, item 2), so the image of $c$ belongs to $A$. Hence $C \rightarrow K$ factors through $A$, and this gives the desired lifting.
:::

The same criterion gives a much stronger result. A projective morphism is by definition the composition of a closed embedding and a projection $\mathbb{P}^n_Y \rightarrow Y$ ([Definition 1](#def1){: data-lid="2nr2q" }), and closed embeddings are already covered by item 1 of [Corollary 13](#cor13){: data-lid="f125a" }, so all that remains is to check that projective space is proper over the base. By base change, this in turn reduces to the single case $\mathbb{P}^n_\mathbb{Z} \rightarrow \Spec\mathbb{Z}$.

::: Theorem 15
A projective morphism between Noetherian schemes is proper, and a quasi-projective morphism is separated and of finite type.
:::
::: Proof
The heart of the proof is that $\pi:\mathbb{P}^n_\mathbb{Z} \rightarrow \Spec\mathbb{Z}$ is proper, which we show by directly verifying the criterion of [Theorem 11](#thm11){: data-lid="cmkgi" }. First, $\mathbb{P}^n_\mathbb{Z}$ is obtained by gluing $n+1$ affine charts

$$U_i=\Spec \mathbb{Z}[\x_0/\x_i,\ldots,\x_n/\x_i]\qquad (i=0,\ldots,n)$$

along $U_i\cap U_j=D(\x_j/\x_i)\subseteq U_i$. Since $\x_i/\x_i=1$, each $U_i$ is the spectrum of a polynomial ring in $n$ variables over $\mathbb{Z}$. In particular, each $U_i$ is the spectrum of a Noetherian ring and there are finitely many charts, so $\mathbb{P}^n_\mathbb{Z}$ is a Noetherian scheme and $\pi$ is of finite type. ([§Properties of Scheme Morphisms, ⁋Definition 14](/en/math/scheme_theory/properties_of_scheme_morphisms#def14){: data-lid="ucjii" })

We check directly on charts that $\pi$ is separated. The product $\mathbb{P}^n_\mathbb{Z}\times_\mathbb{Z}\mathbb{P}^n_\mathbb{Z}$ is covered by the affine open subsets $U_i\times_\mathbb{Z}U_j$, and $\pi_1\circ\Delta=\pi_2\circ\Delta=\id$ gives $\Delta^{-1}(U_i\times_\mathbb{Z}U_j)=U_i\cap U_j$. In the ring homomorphism induced by $\Delta$ over this open set,

$$\mathbb{Z}[\x_0/\x_i,\ldots,\x_n/\x_i]\otimes_\mathbb{Z}\mathbb{Z}[\x_0/\x_j,\ldots,\x_n/\x_j] \rightarrow \mathcal{O}(U_i\cap U_j)=\mathbb{Z}[\x_0/\x_i,\ldots,\x_n/\x_i]_{\x_j/\x_i}$$

the right-hand side is generated over $\mathbb{Z}$ by the $\x_l/\x_i$ and $(\x_j/\x_i)^{-1}=\x_i/\x_j$; the former come from the first factor and the latter from the second, so this homomorphism is surjective. Therefore $\Delta$ is a closed embedding over each $U_i\times_\mathbb{Z}U_j$, and since being a closed embedding is affine-local on the target ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="4xuyx" }), $\Delta$ itself is a closed embedding.

Since $\Spec \mathbb{Z}$ is a terminal object in the category of schemes, giving an outer square for a valuation ring $A$ and $K=\Frac(A)$ is the same as giving a morphism $\Spec K \rightarrow \mathbb{P}^n_\mathbb{Z}$. Since $\pi$ is separated, [Theorem 6](#thm6){: data-lid="63wcp" } gives the uniqueness of liftings, so we only need to show existence. Since $\Spec K$ is a single point, the image of the given morphism lies in some chart $U_i$, and hence this morphism corresponds to a ring homomorphism

$$\mathbb{Z}[\x_0/\x_i,\ldots,\x_n/\x_i] \rightarrow K$$

Let $a_j\in K$ be the image of $\x_j/\x_i$; then $a_i=1$. Define a relation on $K^\times$ by declaring $s\preceq t$ if $t/s\in A$. By the definition of a valuation ring, either $s\preceq t$ or $t\preceq s$ for any $s,t$, and if $t/s\in A$ and $r/t\in A$, then $r/s=(r/t)(t/s)\in A$, so $\preceq$ is a total preorder on $K^\times$. Since $a_i=1\neq 0$, the finite set $\{a_j \mid a_j\neq 0\}$ is nonempty, so we can choose a least element $a_k$ of this set. Then for all $j$,

$$b_j:=a_j/a_k\in A$$

(If $a_j=0$ then $b_j=0\in A$.) In particular $b_k=1$, so the ring homomorphism

$$\mathbb{Z}[\x_0/\x_k,\ldots,\x_n/\x_k] \rightarrow A;\qquad \x_j/\x_k\mapsto b_j$$

is well-defined and gives a morphism $\Spec A \rightarrow U_k\subseteq\mathbb{P}^n_\mathbb{Z}$. To show that this is a lifting, it suffices to check that its composition with $A\hookrightarrow K$ equals the original morphism. Since $a_k\neq 0$, the original ring homomorphism sends $\x_k/\x_i$ to the unit $a_k$ of $K$, and hence the image of the original morphism lies in $D(\x_k/\x_i)=U_i\cap U_k$. On $U_k$, by the transition relation

$$\x_j/\x_k=(\x_j/\x_i)\cdot(\x_k/\x_i)^{-1}$$

this morphism is given by $\x_j/\x_k\mapsto a_j/a_k=b_j$, so it is exactly the restriction to $\Spec K$ of the morphism $\Spec A \rightarrow U_k$ constructed above. Thus the existence part of the criterion holds, and by [Theorem 11](#thm11){: data-lid="wmpbt" }, $\pi$ is proper.

For any Noetherian scheme $Y$, we have $\mathbb{P}^n_Y=\mathbb{P}^n_\mathbb{Z}\times_{\Spec\mathbb{Z}}Y$. Indeed, when $Y=\Spec B$, the chart $\Spec B[\x_0/\x_i,\ldots,\x_n/\x_i]$ of $\mathbb{P}^n_B$ coincides with $U_i\times_{\Spec\mathbb{Z}}\Spec B$, and for general $Y$ we glue these together. Therefore, by [Corollary 13](#cor13){: data-lid="71esr" }, $\mathbb{P}^n_Y \rightarrow Y$ is proper. In particular, it is of finite type, so $\mathbb{P}^n_Y$ is a Noetherian scheme.

Now if $\varphi:X \rightarrow Y$ is projective, then $\varphi$ is the composition of a closed embedding $X\hookrightarrow \mathbb{P}^n_Y$ and the projection $\mathbb{P}^n_Y \rightarrow Y$. ([Definition 1](#def1){: data-lid="4u0j5" }) A closed embedding is proper and the composition of two proper morphisms is proper ([Corollary 13](#cor13){: data-lid="6gk09" }), so $\varphi$ is proper.

Finally, let $\varphi:X \rightarrow Y$ be quasi-projective, and factor it as $\varphi=\psi\circ\lambda$, where $\lambda: X \rightarrow X'$ is an open embedding and $\psi:X' \rightarrow Y$ is a projective morphism. ([Definition 1](#def1){: data-lid="on8fx" }) By what we have just shown, $\psi$ is proper, hence separated and of finite type. Since an open embedding is separated and the composition of two separated morphisms is separated ([Corollary 8](#cor8){: data-lid="pi4hp" }), $\varphi$ is separated. Moreover, an open embedding is locally of finite type, and since $X$ is Noetherian, the preimage under $\lambda$ of any affine open subset of $X'$ is quasi-compact, being an open subset of a Noetherian space. Hence $\lambda$ is of finite type ([§Properties of Scheme Morphisms, ⁋Definition 14](/en/math/scheme_theory/properties_of_scheme_morphisms#def14){: data-lid="i1ubv" }), and since the composition of two finite type morphisms is of finite type, so is $\varphi$.
:::

We thus obtain a classical consequence of the criterion. Since a proper morphism is a closed map by definition, the image of a morphism out of a projective scheme is always closed.

::: Corollary 16
Let $X$ be a projective scheme over $\mathbb{K}$, $Z$ a separated $\mathbb{K}$-scheme of finite type, and $\varphi:X \rightarrow Z$ a $\mathbb{K}$-morphism. Then $\varphi(X)$ is a closed subset of $Z$.
:::
::: Proof
The structure morphism $X \rightarrow \Spec\mathbb{K}$ is projective, so by [Theorem 15](#thm15){: data-lid="tlmbe" } it is proper, and $Z \rightarrow \Spec\mathbb{K}$ is separated by assumption. Applying item 5 of [Corollary 13](#cor13){: data-lid="25sfw" } to $\varphi$ and $Z \rightarrow \Spec\mathbb{K}$, we see that $\varphi$ is proper. In particular, $\varphi$ is a closed map, and since $X$ is a closed subset of itself, $\varphi(X)$ is closed.
:::

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
