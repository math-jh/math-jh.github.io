---
title: "Properties of Scheme Morphisms"
description: "We define key properties of scheme morphisms, introduce the concepts and basic properties of quasi-compact and quasi-separated morphisms, and then define rational and birational maps."
excerpt: "Definitions of affine morphisms, finite morphisms, morphisms of finite type, and rational maps"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/properties_of_scheme_morphisms
sidebar: 
    nav: "scheme_theory-en"

date: 2025-02-21
weight: 9
translated_at: 2026-09-26T15:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-28T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we looked at several ways to understand scheme morphisms. In this post, we turn to the properties of scheme morphisms themselves. We begin by defining a feature that these properties share.

::: Definition 1
A property $P$ of scheme morphisms is said to be *local on the target* if the following two conditions hold:
1. If a scheme morphism $\varphi:X \rightarrow Y$ satisfies $P$, then for any open subscheme $V$ of $Y$, the scheme morphism $\varphi\vert_{\varphi^{-1}(V)}: \varphi^{-1}(V) \rightarrow V$ also satisfies $P$.
2. Given a scheme morphism $\varphi:X \rightarrow Y$, if $Y$ admits an open covering $\{V_j\}$ such that the scheme morphisms $\varphi\vert_{\varphi^{-1}(V_j)}: \varphi^{-1}(V_j) \rightarrow V_j$ all satisfy $P$, then so does $\varphi$.
:::

Schemes are built from affine schemes. If a property $P$ of scheme morphisms is local on the target, we may assume that the target $Y$ of a scheme morphism $\varphi:X \rightarrow Y$ is $\Spec B$. We can thus always reduce to the case of an affine target, where the adjunction

$$\Hom_\Sch(X, \Spec B)\cong \Hom_\cRing(B, \Gamma(X, \mathcal{O}_X))$$

is available.

## Quasi-compact and Quasi-separated Morphisms

::: Definition 2
A scheme morphism $\varphi: X \rightarrow Y$ is *quasi-compact* if for every affine open subset $V\subseteq Y$, the preimage $\varphi^{-1}(V)$ is quasi-compact.
:::

::: Proposition 3
A scheme morphism $\varphi: X \rightarrow Y$ is quasi-compact if and only if the preimage of every quasi-compact open subset of $Y$ is quasi-compact.
:::
::: Proof
Since every affine scheme is quasi-compact ([§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="1w4g6" }), the given condition clearly implies that of [Definition 2](#def2){: data-lid="3nvmf" }.

Conversely, let $\varphi: X \rightarrow Y$ be a quasi-compact morphism, and let $V$ be a quasi-compact open subset of $Y$. Then $V$ has a finite covering $\{V_j\}$ by affine open subsets, and the preimages $\varphi^{-1}(V_j)$ are all quasi-compact. Since

$$\varphi^{-1}(V)=\varphi^{-1}\left(\bigcup_{j\in J} V_j\right)=\bigcup_{j\in J}\varphi^{-1}(V_j)$$

and a finite union of quasi-compact sets is again quasi-compact, we obtain the desired result.
:::

From the equivalence in [Proposition 3](#prop3){: data-lid="vyu1o" }, we see that any composition of quasi-compact morphisms is again quasi-compact. Moreover, the following holds.

::: Proposition 4
If $X$ is a Noetherian scheme, every scheme morphism $\varphi: X \rightarrow Y$ is quasi-compact.
:::
::: Proof
Given an arbitrary affine open subset $V\subseteq Y$, we must show that $\varphi^{-1}(V)$ is quasi-compact. This follows since, by [\[Topology\] §Dimension, ⁋Proposition 12](/en/math/topology/dimension#prop12){: data-lid="zqr2y" } and the first result of [\[Topology\] §Dimension, ⁋Proposition 13](/en/math/topology/dimension#prop13){: data-lid="beu8u" }, any subspace of a Noetherian topological space is quasi-compact.
:::

We define quasi-separated morphisms similarly. For this, we first need to define quasi-separated schemes.

::: Definition 5
A scheme $X$ is *quasi-separated* if the intersection of any two quasi-compact open subsets of $X$ is again quasi-compact. A scheme morphism $\varphi: X \rightarrow Y$ is *quasi-separated* if $\varphi^{-1}(V)$ is quasi-separated for every affine open set $V\subseteq Y$.
:::

The following holds.

::: Proposition 6
Every locally Noetherian scheme is quasi-separated. 
:::
::: Proof
Let $X$ be a locally Noetherian scheme, and let $V_1=\Spec B_1, V_2=\Spec B_2$ be any two affine open subsets of $X$. We must show that $V_1\cap V_2$ is quasi-compact. 

Since $X$ is locally Noetherian, we can cover $X$ by spectra $U_i=\Spec A_i$ of Noetherian rings. For each $i$, by [§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="rqpr9" }, we can cover $U_i\cap V_1$ by spectra $\Spec (A_i)_g$ of Noetherian rings. Together these cover $V_1$ by spectra of Noetherian rings, and by [§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="eo0c4" }, finitely many of them suffice to cover $V_1=\Spec B_1$. Therefore, by [§The Topology of Schemes, ⁋Lemma 13](/en/math/scheme_theory/topology_of_schemes#lem13){: data-lid="4rbw5" }, $B_1$ is a Noetherian ring, and hence $V_1=\Spec B_1$ is Noetherian. Again, any subspace of a Noetherian topological space is quasi-compact by [\[Topology\] §Dimension, ⁋Proposition 12](/en/math/topology/dimension#prop12){: data-lid="zeqj2" } and the first result of [\[Topology\] §Dimension, ⁋Proposition 13](/en/math/topology/dimension#prop13){: data-lid="8ywui" }, so in particular $V_1\cap V_2$ is quasi-compact. By the same reasoning, every affine open subset of $X$ is Noetherian, and hence so is every quasi-compact open subset, being a finite union of affine open subsets. Since a subspace of a Noetherian topological space is quasi-compact, the intersection of any two quasi-compact open subsets is also quasi-compact, and thus $X$ is quasi-separated by [Definition 5](#def5){: data-lid="wigyz" }. 
:::

Quasi-compactness and quasi-separatedness not only satisfy the conditions of [Definition 1](#def1){: data-lid="j4zin" }, but are also *affine-local on the target*, as the following proposition shows. ([§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="uoptb" })

::: Proposition 7
For a scheme morphism $\varphi: X \rightarrow Y$, the following hold.

1. If $Y$ has an affine open covering $\{V_j\}$ such that each $\varphi^{-1}(V_j)$ is quasi-compact, then $\varphi$ is quasi-compact. 
2. If $Y$ has an affine open covering $\{V_j\}$ such that each $\varphi^{-1}(V_j)$ is quasi-separated, then $\varphi$ is quasi-separated. 
:::
::: Proof
1. Let $V$ be an arbitrary affine open subset of $Y$. By [§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="uriva" }, we can cover $V\cap V_j$ by open sets that are principal in both $V$ and $V_j$. Doing this for all $j$ and using the quasi-compactness of $V$, we can choose finitely many such sets that cover $V$, say $V=\bigcup W_l$.   
    For each $l$, choose $V_{j(l)}$ containing $W_l$ as a principal open subset. Since $\varphi^{-1}(V_{j(l)})$ is quasi-compact, we can cover it by finitely many affine open subsets $U_{j(l)k}$. By [§The Spectrum, ⁋Proposition 8](/en/math/scheme_theory/spectrums#prop8){: data-lid="gjph5" }, $\varphi^{-1}(W_l)\cap U_{j(l)k}$ is a principal open set of $U_{j(l)k}$, so each $\varphi^{-1}(W_l)$ is a finite union of affine open sets, and hence so is $\varphi^{-1}(V)$. Since a finite union of quasi-compact spaces is quasi-compact, we obtain the desired result.
2. First, a scheme $Z$ is quasi-separated if and only if the intersection of any two affine open subsets of $Z$ is quasi-compact. One direction is trivial since affine schemes are quasi-compact. Conversely, any quasi-compact open subset of $Z$ is a union of finitely many affine open subsets, so the intersection of two quasi-compact open subsets is a finite union of intersections of two affine open subsets, and is therefore quasi-compact.     
    Now, as in the proof of the first result, choose a finite covering $V=\bigcup_{l=1}^n W_l$ of $V$ such that each $W_l$ is a principal open subset both of $V$ and of a suitable $V_{j(l)}$. For any two affine open subsets $U_1,U_2$ of $\varphi^{-1}(V)$, we have
    
    $$U_1\cap U_2=\bigcup_{l=1}^n\left(U_1\cap \varphi^{-1}(W_l)\right)\cap\left(U_2\cap \varphi^{-1}(W_l)\right)$$
    
    Since $W_l$ is a principal open subset of $V$, $U_1\cap \varphi^{-1}(W_l)$ is the principal open set of the affine scheme $U_1$ defined by the pullback of the function defining $W_l$ ([§The Spectrum, ⁋Proposition 8](/en/math/scheme_theory/spectrums#prop8){: data-lid="j2t1s" }), and hence is affine. The same holds for $U_2$. These are all affine open subsets of $\varphi^{-1}(W_l)\subseteq \varphi^{-1}(V_{j(l)})$, and $\varphi^{-1}(V_{j(l)})$ is quasi-separated, so each intersection is quasi-compact by the criterion above. Thus $U_1\cap U_2$ is a finite union of quasi-compact sets and hence quasi-compact, and again by the criterion above, $\varphi^{-1}(V)$ is quasi-separated. 
:::

## Affine Morphisms

From the adjunction

$$\Hom_\Sch(X, \Spec B)\cong\Hom_\cRing (B, \Gamma(X, \mathcal{O}_X))$$

we obtain, in the special case $X=\Spec A$,

$$\Hom_\Sch(\Spec A,\Spec B)\cong\Hom_\cRing (B, A)$$

([§Affine Scheme, ⁋Proposition 11](/en/math/scheme_theory/affine_schemes#prop11){: data-lid="dx7qq" }). When studying a property of scheme morphisms that is affine-local on the target, as above, it would therefore be convenient if for any affine open subset $V\cong\Spec B$ of $Y$, the preimage $U=\varphi^{-1}(V)$ were also an affine open subscheme $U\cong \Spec A$ of $X$. Then $\varphi\vert_U: U \rightarrow V$ would be a morphism between affine schemes, and we could read off the property from the ring homomorphism 

$$(\varphi\vert_U)^\sharp(V): \mathcal{O}_V(V) \rightarrow \mathcal{O}_U(U)$$

Of course, for an arbitrary scheme morphism $\varphi: X \rightarrow Y$, the preimage of an affine open subset of $Y$ need not be affine. ([§Schemes, ⁋Example 8](/en/math/scheme_theory/schemes#ex8){: data-lid="poxcb" })

::: Definition 8
A scheme morphism $\varphi: X \rightarrow Y$ is an *affine morphism* if $\varphi^{-1}(V)$ is an affine open subset of $X$ for any affine open subset $V$ of $Y$. 
:::

It is clear that a composition of affine morphisms is affine. This property also satisfies the conditions of [Definition 1](#def1){: data-lid="nbmuc" }, as we prove in the next proposition.

::: Proposition 9
Let $\varphi:X \rightarrow Y$ be a scheme morphism. If there exists an affine open covering $\{V_j\}$ of $Y$ such that each $\varphi^{-1}(V_j)$ is affine, then $\varphi$ is affine. 
:::
::: Proof
For an affine open subset $\Spec B$ of $Y$, let $P$ be the property "$\varphi^{-1}(\Spec B)$ is an affine open subset of $X$". Then $\varphi$ is affine if and only if every affine open subset of $Y$ satisfies $P$, while our assumption is that some affine open covering of $Y$ satisfies $P$. Thus, by the equivalence between the second and third conditions of [§The Topology of Schemes, ⁋Lemma 12](/en/math/scheme_theory/topology_of_schemes#lem12){: data-lid="chi4h" }, it suffices to show that $P$ is an affine-local property in the sense of [§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="sxsxy" }. In what follows, we write the component of the sheaf morphism $\varphi^\sharp: \mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$ on an open set $V$ as $\varphi^\sharp(V): \mathcal{O}_Y(V) \rightarrow \mathcal{O}_X(\varphi^{-1}(V))$.

We first verify the first condition of [§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="wvr3n" }. If $\varphi^{-1}(\Spec B)$ is an affine open subset $\Spec A$, then by [§Affine Scheme, ⁋Proposition 11](/en/math/scheme_theory/affine_schemes#prop11){: data-lid="1u4l4" }, $\Spec A \rightarrow \Spec B$ is of the form $\Spec\phi$ for some ring homomorphism $\phi: B \rightarrow A$. By the formula

$$(\Spec\phi)^{-1}(D(f))=D(\phi(f))$$

obtained in the proof of [§The Spectrum, ⁋Proposition 8](/en/math/scheme_theory/spectrums#prop8){: data-lid="1flwg" }, for any $f\in B$ we have $\varphi^{-1}(\Spec B_f)=D(\phi(f))\cong\Spec A_{\phi(f)}$, so $\Spec B_f$ also satisfies $P$.

It remains to check the second condition. That is, assuming that $B=(f_1,\ldots, f_r)$ and that each $U_i=\varphi^{-1}(D(f_i))$ is affine, we must show that $U=\varphi^{-1}(\Spec B)$ is affine. For convenience, let $R=\Gamma(U, \mathcal{O}_X)$, and let $g_i\in R$ be the image of $f_i$ under $\varphi^\sharp(\Spec B): B \rightarrow R$. For $g\in \Gamma(U, \mathcal{O}_X)$, let $U_g$ denote the set of points $x$ at which the germ of $g$ does *not* belong to the maximal ideal of $\mathcal{O}_{X,x}$. For any affine open subset $\Spec A$ of $U$, it is clear by definition that $U_g\cap \Spec A=D(g\vert_{\Spec A})$, and in particular $U_g$ is open. 

We make the following three observations. First, since $B=(f_1,\ldots, f_r)$, we have $\Spec B=\bigcup_{i=1}^rD(f_i)$, and hence $\{U_i\}_{i=1}^r$ is a finite affine open covering of $U$. Furthermore, writing $1=\sum_{i=1}^rb_if_i$ with $b_i\in B$ and applying $\varphi^\sharp(\Spec B)$, we see that $g_1,\ldots, g_r$ generate the unit ideal of $R$. Second, since $\varphi$ is a morphism of locally ringed spaces, the map $\varphi^\sharp_x:\mathcal{O}_{Y,\varphi(x)} \rightarrow \mathcal{O}_{X,x}$ is a local homomorphism at each $x\in U$. Hence $\varphi(x)\in D(f_i)$ if and only if $x\in U_{g_i}$, so $U_i=U_{g_i}$. Third, write $U_i\cong \Spec A_i$, and let $\phi_i$ be the ring homomorphism corresponding to $\Spec A_i \rightarrow \Spec B_{f_i}$. Since $D(f_j)\cap D(f_i)$ is a principal open set of $\Spec B_{f_i}$, applying [§The Spectrum, ⁋Proposition 8](/en/math/scheme_theory/spectrums#prop8){: data-lid="dyn9e" } as above shows that $U_i\cap U_j$ is a principal open set of $\Spec A_i$, and in particular affine.

We now show that for each $i$, the canonical map $R_{g_i} \rightarrow \Gamma(U_{g_i}, \mathcal{O}_X)$ is an isomorphism. For the open covering $\{U_j\}_{j=1}^r$ of $U$, the two conditions of [\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="t4ykt" } amount to the existence of the exact sequence

$$0 \rightarrow R \rightarrow \bigoplus_{j=1}^r \mathcal{O}_X(U_j) \rightarrow \bigoplus_{j,k=1}^r \mathcal{O}_X(U_j\cap U_k)$$

where the second map is $(s_j)_j\mapsto (s_j\vert_{U_j\cap U_k}-s_k\vert_{U_j\cap U_k})_{j,k}$. This is an exact sequence of $R$-modules and the direct sums are finite, so by [\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="uyj08" } it remains exact after localizing at $g_i$, and we obtain the exact sequence

$$0 \rightarrow R_{g_i} \rightarrow \bigoplus_{j=1}^r \mathcal{O}_X(U_j)_{g_i} \rightarrow \bigoplus_{j,k=1}^r \mathcal{O}_X(U_j\cap U_k)_{g_i}$$

(Here, the localization of $\mathcal{O}_X(U_j)$ means localization at the restriction of $g_i$ to $U_j$.) On the other hand, both $U_j$ and $U_j\cap U_k$ are affine, and for an affine scheme $\Spec A$ and $a\in A$ we have $\mathcal{O}_{\Spec A}(D(a))=A_a$ ([§Schemes, ⁋Lemma 2](/en/math/scheme_theory/schemes#lem2){: data-lid="t0i9x" }), so from the observation $U_g\cap \Spec A=D(g\vert_{\Spec A})$ above, we obtain

$$\mathcal{O}_X(U_j)_{g_i}=\mathcal{O}_X(U_j\cap U_{g_i}),\qquad \mathcal{O}_X(U_j\cap U_k)_{g_i}=\mathcal{O}_X(U_j\cap U_k\cap U_{g_i})$$

The localized exact sequence is therefore precisely the one given by the sheaf condition for the open covering $\{U_j\cap U_{g_i}\}_{j=1}^r$ of $U_{g_i}$. Thus $R_{g_i}$ and $\Gamma(U_{g_i}, \mathcal{O}_X)$ are both the kernel of the same map, and the canonical map $R_{g_i} \rightarrow \Gamma(U_{g_i}, \mathcal{O}_X)$ is an isomorphism.

Finally, let $\psi: U \rightarrow \Spec R$ be the scheme morphism corresponding to $\id_R$ under the adjunction of [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="3h3ot" }

$$\Hom_\Sch(U, \Spec R)\cong \Hom_\cRing(R, \Gamma(U, \mathcal{O}_X))$$

Since $\psi$ is also a morphism of locally ringed spaces, $\psi^\sharp_x$ is a local homomorphism at each $x\in U$. The composition $R \rightarrow \mathcal{O}_{\Spec R, \psi(x)} \rightarrow \mathcal{O}_{X,x}$ is the canonical map $R=\Gamma(U, \mathcal{O}_X) \rightarrow \mathcal{O}_{X,x}$, so $\psi(x)$ is the preimage of the maximal ideal of $\mathcal{O}_{X,x}$ under this canonical map. Therefore,

$$\psi^{-1}(D(g_i))=U_{g_i}=U_i$$

and since $\psi\vert_{U_i}: U_i \rightarrow D(g_i)\cong \Spec R_{g_i}$ is the morphism between affine schemes corresponding to the isomorphism $R_{g_i}\cong \Gamma(U_i, \mathcal{O}_X)$ just obtained, it is an isomorphism by [§Affine Scheme, ⁋Proposition 11](/en/math/scheme_theory/affine_schemes#prop11){: data-lid="jkb7q" }. Since the $g_i$ generate the unit ideal of $R$, $\{D(g_i)\}$ covers $\Spec R$, and $\{U_i\}$ covers $U$, so $\psi$ is an isomorphism. That is, $U\cong\Spec R$ is affine. 
:::

## Finite Morphisms, Integral Morphisms, and Morphisms of Finite Type

::: Definition 10
A scheme morphism $\varphi:X \rightarrow Y$ is *finite* if $\varphi$ is affine, and for every affine open subset $V$ of $Y$, the ring homomorphism

$$(\varphi\vert_{\varphi^{-1}(V)})^\sharp(V): \mathcal{O}_V(V) \rightarrow \mathcal{O}_{\varphi^{-1}(V)}(\varphi^{-1}(V))$$

is a finite ring homomorphism. ([\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="jkjaj" })
:::

To unpack this definition, write an affine open subset $V\subseteq Y$ as $\Spec B$. Since $\varphi$ is affine, $U=\varphi^{-1}(V)$ is an affine open subset of $X$, and thus $U\cong\Spec A$ for some $A$. Under this identification, the scheme morphism $\varphi\vert_U: U \rightarrow V$ is a morphism of spectra $\Spec A \rightarrow \Spec B$, and $\varphi$ being finite means that the corresponding ring homomorphism $B \rightarrow A$ is finite. We define integral morphisms similarly.

::: Definition 11
A scheme morphism $\varphi:X \rightarrow Y$ is *integral* if $\varphi$ is affine, and for every affine open subset $V$ of $Y$, the ring homomorphism

$$(\varphi\vert_{\varphi^{-1}(V)})^\sharp(V): \mathcal{O}_V(V) \rightarrow \mathcal{O}_{\varphi^{-1}(V)}(\varphi^{-1}(V))$$

is an integral ring homomorphism. ([\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="1vftw" }) 
:::

The definitions show that finite morphisms and integral morphisms are closed under composition. Moreover, by [Proposition 9](#prop9){: data-lid="1e5fl" }, [\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 14](/en/math/commutative_algebra/integral_extension#prop14){: data-lid="arb1f" }, and [\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 15](/en/math/commutative_algebra/integral_extension#prop15){: data-lid="igqsg" }, they satisfy the conditions for an affine-local property in [§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="fepvg" }, so both are affine-local on the target. 

By [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 4](/en/math/commutative_algebra/integral_extension#lem4){: data-lid="7bzin" }, every finite morphism is integral. To state this lemma in full in the language of algebraic geometry, we must define morphisms of finite type. 

::: Definition 12
A scheme morphism $\varphi:X \rightarrow Y$ is *locally of finite type* if for every affine open subset $V$ of $Y$ and every affine open subset $U$ of $\varphi^{-1}(V)$, 

$$(\varphi\vert_{U})^\sharp(V): \mathcal{O}_V(V) \rightarrow \mathcal{O}_U(U)$$

is of finite type. ([\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="d2pdc" }) 
:::

As above, let $V\cong \Spec B$ and $U\cong\Spec A\subseteq \varphi^{-1}(V)$. Then we can view the scheme morphism $\varphi\vert_U: U \rightarrow V$ as a morphism $\Spec A \rightarrow \Spec B$, and the definition requires that the corresponding ring homomorphism $B \rightarrow A$ be of finite type.

Since [Definition 12](#def12){: data-lid="fvpao" } quantifies over *all* affine open subsets of $\varphi^{-1}(V)$, it must be shown separately that checking a single affine open covering is enough. This is the content of the following lemma.

::: Lemma 13
Let $\varphi: W \rightarrow \Spec B$ be a scheme morphism, and suppose that $W$ has an affine open covering $\{\Spec A_i\}$ such that each $B \rightarrow A_i$ is of finite type. Then $B \rightarrow \mathcal{O}_W(U)$ is also of finite type for *any* affine open subset $U$ of $W$. 
:::
::: Proof
For an affine open subset $\Spec R$ of $W$, define the property $Q$ by 

> $B \rightarrow R$ is of finite type.

We show that $Q$ is an affine-local property in the sense of [§The Topology of Schemes, ⁋Definition 9](/en/math/scheme_theory/topology_of_schemes#def9){: data-lid="g7qki" }. Since the given covering $\{\Spec A_i\}$ satisfies $Q$, the desired result then follows from the second condition of [§The Topology of Schemes, ⁋Lemma 12](/en/math/scheme_theory/topology_of_schemes#lem12){: data-lid="9anst" }.

The first condition is clear, because if $B \rightarrow R$ is of finite type, then the generators of $R$ together with $1/h$ generate $R_h$ as a $B$-algebra. For the second condition, suppose that $R=(h_1,\ldots, h_m)$ and that each $B \rightarrow R_{h_t}$ is of finite type. For each $t$, choosing a finite generating set of $R_{h_t}$ as a $B$-algebra and clearing denominators, we find elements $x_{t1},\ldots, x_{tn_t}$ of $R$ such that $R_{h_t}$ is generated as a $B$-algebra by the $x_{tk}/1$ and $1/h_t$. Also, write $1=\sum_{t=1}^ma_th_t$ with $a_t\in R$. Let $R'$ be the $B$-subalgebra of $R$ generated by the finite set $\{h_t\}\cup\{a_t\}\cup\{x_{tk}\}$. Since $R'$ is a finite type $B$-algebra, it suffices to show that $R'=R$. For any $x\in R$, the element $x/1$ of $R_{h_t}$ is a polynomial in the $x_{tk}/1$ and $1/h_t$ with coefficients in $B$, so $x/1=r_t/h_t^{n_t}$ for some $r_t\in R'$ and $n_t\geq 0$. Thus for some $N_t$ we have $h_t^{N_t}(h_t^{n_t}x-r_t)=0$ in $R$, that is, $h_t^{N_t+n_t}x=h_t^{N_t}r_t\in R'$. Since there are only finitely many $t$, we can choose a common $M$ such that $h_t^Mx\in R'$ for all $t$. Now since $a_t,h_t\in R'$, the equation $1=\sum_ta_th_t$ shows that $h_1,\ldots, h_m$ generate the unit ideal of $R'$, and raising both sides to a sufficiently high power, we see that $h_1^M,\ldots, h_m^M$ also generate the unit ideal of $R'$. That is, $1=\sum_tc_th_t^M$ for some $c_t\in R'$, and therefore

$$x=\sum_{t=1}^mc_t(h_t^Mx)\in R'$$
:::

Morphisms of finite type are now defined as follows.

::: Definition 14
A scheme morphism $\varphi:X \rightarrow Y$ is a *morphism of finite type* if $\varphi$ is a quasi-compact morphism locally of finite type. 
:::

It is clear from the definition that being locally of finite type is affine-local on the target. Since quasi-compactness is affine-local on the target by [Proposition 7](#prop7){: data-lid="ghf3q" }, being of finite type is affine-local on the target as well. 

By [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 4](/en/math/commutative_algebra/integral_extension#lem4){: data-lid="u5il1" }, the following holds.

::: Proposition 15
A scheme morphism $\varphi:X \rightarrow Y$ is finite if and only if $\varphi$ is an integral morphism (locally) of finite type. 
:::
::: Proof
First, suppose that $\varphi$ is finite. For any affine open subset $V=\Spec B\subseteq Y$, we have $\varphi^{-1}(V)=\Spec A$ and $B \rightarrow A$ is finite, so by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 4](/en/math/commutative_algebra/integral_extension#lem4){: data-lid="3ahg6" }, this homomorphism is integral and in particular of finite type. That is, $\varphi$ is integral, and applying [Lemma 13](#lem13){: data-lid="pxsgj" } with $\{\varphi^{-1}(V)\}$ itself as the affine open covering, we see that $B \rightarrow \mathcal{O}_X(U)$ is of finite type for *every* affine open subset $U$ of $\varphi^{-1}(V)$ as well, so $\varphi$ is locally of finite type. For the converse, since $\varphi$ is integral, $\varphi^{-1}(V)$ is an affine open subset of $X$ for any affine open subset $V\subseteq Y$, and it suffices to apply [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 4](/en/math/commutative_algebra/integral_extension#lem4){: data-lid="xytg7" } to the resulting ring map. 
:::

In the proposition above, $\varphi$ is integral, hence affine, and hence quasi-compact ([§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="gyplv" }). It therefore makes no difference whether we assume $\varphi$ to be of finite type or locally of finite type.

::: Example 16
Let us look at examples of the morphisms introduced in this section. In the world of affine schemes, these are nothing more than examples of [\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="l5qy6" }. Our purpose here is to give them geometric intuition.

Let $\mathbb{K}$ be an algebraically closed field, and consider the ring map $\iota:\mathbb{K}[\x] \rightarrow \mathbb{K}[\x,\y]$. As a $\mathbb{K}[\x]$-algebra, $\mathbb{K}[\x,\y]$ is generated by the single element $\y$, so $\iota$ is of finite type. As a $\mathbb{K}[\x]$-module, however, it is not finitely generated, so $\iota$ is not finite. 

Now consider the corresponding scheme morphism $\Spec\iota: \Spec \mathbb{K}[\x,\y] \rightarrow\Spec \mathbb{K}[\x]$. It sends a prime ideal $\mathfrak{p}\subseteq \mathbb{K}[\x,\y]$ to the prime ideal $\mathfrak{p}\cap \mathbb{K}[\x]$ of $\mathbb{K}[\x]$. Geometrically, this is the map sending a point $(x,y)$ of the affine plane $\mathbb{A}^2_\mathbb{K}$ to the point $x$ of the affine line $\mathbb{A}^1_\mathbb{K}$. 

{% diagram Math/Scheme_Theory/Properties_of_Scheme_Morphisms-1.svg width="28.15em" alt="finite_type_morphism" %}

A related example of a finite morphism is obtained by composing the ring homomorphism $\iota:\mathbb{K}[\x]\rightarrow \mathbb{K}[\x,\y]$ above with the projection map $\pi:\mathbb{K}[\x,\y] \rightarrow \mathbb{K}[\x,\y]/(\x-\y^2)$. Then $\mathbb{K}[\x,\y]/(\x-\y^2)$ is generated by $1$ and $\y$ as a $\mathbb{K}[\x]$-module, so $\phi:\mathbb{K}[\x] \rightarrow \mathbb{K}[\x,\y]/(\x-\y^2)$ is a finite ring homomorphism. 

Geometrically, a ring homomorphism $\pi:A \rightarrow A/\mathfrak{a}$ corresponds to the inclusion of the closed subset defined by $\mathfrak{a}$. The composition

$$\phi: \mathbb{K}[\x] \rightarrow \mathbb{K}[\x,\y] \rightarrow \mathbb{K}[\x,\y]/(\x-\y^2)$$

therefore defines a scheme morphism

$$\Spec\phi: \Spec \frac{\mathbb{K}[\x,\y]}{(\x-\y^2)}\rightarrow \Spec \mathbb{K}[\x,\y] \rightarrow \Spec\mathbb{K}[\x]$$

which can be viewed geometrically as the projection from the zero set $Z(\x-\y^2)$ of $\x=\y^2$ to the $x$-axis.

{% interactive Math/Scheme_Theory/Properties_of_Scheme_Morphisms-2 width="28em" alt="The projection of a parabola onto the x-axis and its fiber" %}

The geometric difference between these two examples is quite clear. In the first example the fiber over a point of the target is infinite, whereas in the second it is finite. Algebraically, take any point $\mathfrak{p}=(\x-a)$ of the target $\mathbb{A}_\mathbb{K}^1$. In the first example, every $\mathfrak{q}_b=(\x-a, \y-b)\in \mathbb{A}_\mathbb{K}^2$ satisfies $(\Spec\iota)(\mathfrak{q}_b)=\mathfrak{p}$. In the second, $\y^2=\x$ must hold, so only those $b$ with $b^2=a$ are possible, and thus at most two points satisfy $(\Spec\phi)(\mathfrak{q})=\mathfrak{p}$, namely $\mathfrak{q}_+=(\x-a, \y-\sqrt{a})$ and $\mathfrak{q}_-=(\x-a, \y+\sqrt{a})$. These are distinct exactly when $\operatorname{char}\mathbb{K}\neq 2$ and $a\neq 0$. Indeed, if $a=0$ the two points coincide, and if $\operatorname{char}\mathbb{K}=2$, then $\y^2-a=(\y-\sqrt{a})^2$ and the fiber is a single point for every $a$. 

Geometrically, then, being of finite type is related to the fibers being finite-dimensional, and being finite is related to the fibers being finite sets. 
:::

For now, the only way to compute the fibers of a scheme morphism in situations like [Example 16](#ex16){: data-lid="5vwhy" } is by direct calculation, case by case, but once we can compute fiber products, a more systematic approach will be available. With this in mind, we make the following definition.

::: Definition 17
A scheme morphism $\varphi: X \rightarrow Y$ is *quasi-finite* if $\varphi$ is a morphism of finite type and the set $\varphi^{-1}(y)$ is finite for every $y\in Y$. 
:::

The geometric intuition about finite morphisms in [Example 16](#ex16){: data-lid="38q0a" } is always correct. That is, every finite morphism is quasi-finite. We could prove this right now, but we postpone the proof until after we define the fiber product. 

Finally, we make the following definition.

::: Definition 18
A scheme morphism $\varphi: X \rightarrow Y$ is *locally of finite presentation* if for every affine open subset $V\cong \Spec B$ of $Y$, there exists a covering $\varphi^{-1}(V)=\bigcup \Spec A_i$ such that each $B \rightarrow A_i$ is finitely presented. If a scheme morphism $\varphi:X \rightarrow Y$ is quasi-compact, quasi-separated, and locally of finite presentation, then $\varphi$ is called a *morphism of finite presentation*. 
:::

In most cases we will assume that all schemes are locally Noetherian, and then this notion is nothing new. Indeed, if $B$ is a Noetherian ring and $B \rightarrow A$ is of finite type, then we can write $A\cong B[\x_1,\ldots, \x_n]/\mathfrak{a}$, and since $B[\x_1,\ldots, \x_n]$ is Noetherian by [\[Commutative Algebra\] §Basic Notions, ⁋Theorem 12](/en/math/commutative_algebra/basic_notions#thm12){: data-lid="my4y7" }, $\mathfrak{a}$ is finitely generated and thus $B \rightarrow A$ is finitely presented. Furthermore, since locally Noetherian schemes are quasi-separated ([Proposition 6](#prop6){: data-lid="oid3b" }), there is also no difference between requiring a morphism to be of finite presentation and requiring it to be of finite type. 

## Rational Maps

In [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="b6u0x" }, we defined a rational function on a scheme $X$ as an equivalence class of pairs consisting of a domain $U$ and a function $f\in \Gamma(U, \mathcal{O}_X)$ on it. Viewing $U$ as a locally ringed space in its own right, we obtain from the adjunction of [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="bq75h" }

$$\Hom_\LRS(U, \Spec \mathbb{Z}[\x])\cong \Hom_{\cRing}(\mathbb{Z}[\x], \Gamma(U,\mathcal{O}_X))$$

A ring homomorphism $\mathbb{Z}[\x]\rightarrow \Gamma(U, \mathcal{O}_X)$ on the right-hand side is determined precisely by the image of $\x$, so we have a further isomorphism

$$\Hom_{\cRing}(\mathbb{Z}[\x], \Gamma(U,\mathcal{O}_X))\cong \Gamma(U, \mathcal{O}_X)$$

That is, a function $f$ on $U$ is the same data as a scheme morphism $U \rightarrow \Spec \mathbb{Z}[\x]=\mathbb{A}^1_\mathbb{Z}$. 

Now that we have defined scheme morphisms, we may also take a general $\Spec A$ as the base scheme instead of $\Spec \mathbb{Z}$, and repeating this argument, we can think of a rational function as a morphism defined on $U$ with target $\Spec A[\x]$. To make this precise, we must specify which open sets are allowed as domains, and when two morphisms on different domains are to be regarded as the same. We first give a name to morphisms whose image is not trapped inside a small closed subset of the target.

::: Definition 19
A scheme morphism $\varphi: X \rightarrow Y$ is *dominant* if the image of $\varphi$ is dense in $Y$, that is, $\cl(\varphi(X))=Y$. 
:::

A surjective morphism is always dominant, but the converse does not hold. For instance, if $A$ is an integral domain that is not a field, the image of $\Spec \Frac A \rightarrow \Spec A$ consists only of the generic point $(0)$. But as we saw immediately after [§The Spectrum, ⁋Definition 7](/en/math/scheme_theory/spectrums#def7){: data-lid="uhwfh" }, the only closed subset of $\Spec A$ containing $(0)$ is $\Spec A$ itself, so this morphism is dominant. For morphisms between affine schemes, dominance has the following purely algebraic interpretation.

::: Proposition 20
For a ring homomorphism $\phi: B \rightarrow A$ and the corresponding scheme morphism $\varphi=\Spec \phi:\Spec A \rightarrow \Spec B$, we have

$$\cl\left(\varphi(\Spec A)\right)=Z(\ker\phi)$$

Therefore, $\varphi$ is dominant if and only if $\ker\phi\subseteq \mathfrak{N}(B)$.
:::
::: Proof
By the second result of [§The Spectrum, ⁋Proposition 14](/en/math/scheme_theory/spectrums#prop14){: data-lid="smxep" }, for any $T\subseteq \Spec B$ we have $\cl(T)=Z(I(T))$, so it suffices to compute $I(T)$ for $T=\varphi(\Spec A)$. Since the elements of $T$ are precisely those of the form $\phi^{-1}(\mathfrak{q})$, we obtain

$$I(T)=\bigcap_{\mathfrak{q}\in \Spec A}\phi^{-1}(\mathfrak{q})=\phi^{-1}\left(\bigcap_{\mathfrak{q}\in \Spec A}\mathfrak{q}\right)$$

Applying the first result of [§The Spectrum, ⁋Proposition 14](/en/math/scheme_theory/spectrums#prop14){: data-lid="0tk0p" } to $S=\{0\}$, we see that the intersection of all prime ideals of $A$ is $\sqrt{(0)}=\mathfrak{N}(A)$. For any $b\in B$, $\phi(b)$ is nilpotent if and only if $b^n\in\ker\phi$ for some $n$, so

$$I(T)=\phi^{-1}(\mathfrak{N}(A))=\sqrt{\ker\phi}$$

Applying the first result of [§The Spectrum, ⁋Proposition 14](/en/math/scheme_theory/spectrums#prop14){: data-lid="vi43a" } again to the identity $Z(I(Z(S)))=Z(S)$, we have $Z(\sqrt{\ker\phi})=Z(\ker\phi)$, which yields the desired formula.

The last assertion holds because $Z(\ker\phi)=\Spec B$ if and only if $\ker\phi$ is contained in every prime ideal of $B$, which, for the same reason as above, is equivalent to $\ker\phi\subseteq \mathfrak{N}(B)$.
:::

In particular, if $B$ is a reduced ring, then $\Spec\phi$ is dominant if and only if $\phi$ is injective. For example, the map $\iota: \mathbb{K}[\x] \rightarrow \mathbb{K}[\x,\y]$ from [Example 16](#ex16){: data-lid="gg9nf" } is injective, so $\Spec\iota$ is dominant. For an ideal $\mathfrak{a}\subseteq B$, the morphism $\Spec B/\mathfrak{a} \rightarrow \Spec B$ defined by the quotient map is dominant if and only if $\mathfrak{a}\subseteq \mathfrak{N}(B)$, that is, if and only if the closed set defined by $\mathfrak{a}$ is all of $\Spec B$.

We now decide which open subsets will serve as domains. As with rational functions, the domain must be sufficiently large in $X$, and density is the topological formulation of this requirement. As the argument above suggests, on a reduced scheme this condition alone is enough to preserve the information carried by a function.

::: Lemma 21
For a reduced scheme $X$ and a dense open subset $U$, the restriction map $\Gamma(X, \mathcal{O}_X) \rightarrow \Gamma(U, \mathcal{O}_X)$ is injective. 
:::
::: Proof
Suppose that $s\in \Gamma(X, \mathcal{O}_X)$ satisfies $s\vert_U=0$. Let $\Spec A$ be any affine open subset of $X$, and for convenience denote the restriction of $s$ to $\Spec A$ again by $s\in A$. Since $X$ is reduced, $A$ is a reduced ring ([§Algebraic Structure of Schemes, ⁋Definition 1](/en/math/scheme_theory/algebra_of_schemes#def1){: data-lid="hfa23" }), and since any nonempty open subset of $\Spec A$ is also open in $X$ and thus meets $U$, the subset $U\cap \Spec A$ is dense in $\Spec A$. 

For any $\mathfrak{p}\in U\cap \Spec A$, the germ of $s$ in the stalk $\mathcal{O}_{X,\mathfrak{p}}=A_\mathfrak{p}$ is $0$, so $ts=0$ for some $t\in A\setminus \mathfrak{p}$, and since $\mathfrak{p}$ is a prime ideal, this yields $s\in \mathfrak{p}$. That is, $U\cap \Spec A\subseteq Z(s)$. Since $Z(s)$ is closed and $U\cap \Spec A$ is dense, we have $Z(s)=\Spec A$, which means that $s$ belongs to every prime ideal of $A$. Therefore $s\in \mathfrak{N}(A)=0$ by the first result of [§The Spectrum, ⁋Proposition 14](/en/math/scheme_theory/spectrums#prop14){: data-lid="2z242" }. Since this holds for any affine open subset of $X$, we obtain $s=0$. 
:::

The reducedness assumption in this lemma cannot be dropped. For $X=\Spec \mathbb{K}[\x_1,\x_2]/(\x_2^2,\x_1\x_2)$ in [§Algebraic Structure of Schemes, ⁋Example 11](/en/math/scheme_theory/algebra_of_schemes#ex11){: data-lid="0kdfs" }, the nilradical is the prime ideal $(\x_2)$, so $X$ is irreducible ([§Algebraic Structure of Schemes, ⁋Lemma 3](/en/math/scheme_theory/algebra_of_schemes#lem3){: data-lid="oamsz" }), and therefore the nonempty open subset $D(\x_1)$ is dense. However, since $\x_1\x_2=0$, inverting $\x_1$ gives $\x_2\vert_{D(\x_1)}=0$, so a function that is not $0$ vanishes on a dense open subset. This is precisely what [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="hdduv" } was meant to prevent by requiring the domain of a rational function to contain *all* associated points.

There are essentially two conditions we could impose on the domain $U$ of a rational map. One is to take $U$ to be a dense open subset, as in classical algebraic geometry ([\[Algebraic Varieties\] §Rational Maps, ⁋Definition 5](/en/math/algebraic_varieties/rational_maps#def5){: data-lid="gfgtb" }), and the other is to view a rational map as a generalization of [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="z9q6s" } and require $U$ to contain all associated points. As we saw above, for a non-reduced scheme, being a dense open subset is in general weaker than containing all associated points. For a locally Noetherian reduced scheme, however, the two conditions coincide. To verify this, one first shows that every irreducible component $C$ of $X$ has a generic point (apply [§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="t7163" } to an affine open subset $\Spec A$ meeting $C$, and take the closure in $X$ of the resulting point), and deduces that an open subset of $X$ is dense if and only if it contains the generic point of every irreducible component of $X$. For a reduced ring $A$, the associated points of $\Spec A$ are always minimal prime ideals, that is, generic points of irreducible components. Conversely, we already verified in [§Algebraic Structure of Schemes, §§Associated Primes](/en/math/scheme_theory/algebra_of_schemes#associated-primes){: data-lid="70q0l" } that the minimal prime ideals of a Noetherian ring are always associated prime ideals, so the two conditions coincide.

::: Definition 22
A *rational map* from a scheme $X$ to a scheme $Y$ is an equivalence class of pairs $(U,\alpha)$, where $U$ is a dense open subset of $X$ and $\alpha: U \rightarrow Y$ is a scheme morphism. Here, two pairs $(U,\alpha)$ and $(V,\beta)$ are equivalent if there exists an open subset $W$ contained in $U\cap V$ and dense in $X$ such that $\alpha\vert_W=\beta\vert_W$. 
:::

A rational map is written with a dashed arrow as $\varphi: X \dashrightarrow Y$, indicating that $\varphi$ may not be defined at every point of $X$. The relation above is indeed an equivalence relation because the intersection of two dense open subsets is again a dense open subset. It is a weaker condition than the classical requirement that two representatives agree on all of $U\cap V$ ([\[Algebraic Varieties\] §Rational Maps, ⁋Definition 5](/en/math/algebraic_varieties/rational_maps#def5){: data-lid="ts2qm" }), but the two coincide if $X$ is reduced and $Y=\Spec B$ is affine. Indeed, by [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="ntsan" }, two morphisms $\alpha,\beta: U\cap V \rightarrow Y$ correspond to ring homomorphisms $B \rightarrow \Gamma(U\cap V, \mathcal{O}_X)$, and since $U\cap V$ is a reduced scheme in which $W$ is dense, $\Gamma(U\cap V, \mathcal{O}_X) \rightarrow \Gamma(W, \mathcal{O}_X)$ is injective by [Lemma 21](#lem21){: data-lid="xv4yz" }.

A rational map $\varphi: X \dashrightarrow Y$ is *dominant* if its representative $(U,\alpha)$ is a dominant morphism in the sense of [Definition 19](#def19){: data-lid="n41f7" }. This does not depend on the choice of representative, because if $W\subseteq U$ is an open subset dense in $X$, then $W$ is also dense in $U$, and $\cl(\alpha(U))=\cl(\alpha(W))$ since $\alpha$ is continuous. The importance of dominant rational maps becomes apparent when we compose two rational maps $\varphi: X\dashrightarrow Y$ and $\psi: Y \dashrightarrow Z$. Choose representatives $(U,\alpha)$ and $(V,\beta)$ of them. The actual domain of the composition $\beta\circ \alpha$ is the part that $\alpha$ maps into the domain of the second map, namely $\alpha^{-1}(V)$, so for the composition to define a rational map, $\alpha^{-1}(V)$ must be dense in $X$. A natural condition to impose is that $\alpha$ be dominant, since then $\alpha(U)$ necessarily meets $V$ and $\alpha^{-1}(V)$ is nonempty. In the world of schemes, however, even this condition is not quite sufficient. For example, let $X$ be the disjoint union of $\mathbb{A}^1_\mathbb{K}$ and $\Spec\mathbb{K}$, let $Y=\mathbb{A}^1_\mathbb{K}$, and let $\alpha$ be the morphism that is the identity on the first component and sends the second component to a closed point $p$. Then $\alpha$ is dominant, but for $V=Y\setminus \{p\}$, the preimage $\alpha^{-1}(V)$ is just $\mathbb{A}^1_\mathbb{K}\setminus\{p\}$ in the first component, and it does not meet the second component, which is a nonempty open subset of $X$. This problem arises because $X$ is split into several pieces. If $X$ is irreducible, every nonempty open subset is dense, so the problem disappears. Moreover, we have already seen from the counterexample immediately following [Lemma 21](#lem21){: data-lid="4tgvc" } that $X$ needs to be reduced, so for convenience we restrict to the case where $X,Y$ are both integral schemes. ([§Algebraic Structure of Schemes, ⁋Proposition 4](/en/math/scheme_theory/algebra_of_schemes#prop4){: data-lid="kelfx" }) In this case, the composition $\psi\circ\varphi$ of a dominant rational map $\varphi: X\dashrightarrow Y$ and an arbitrary rational map $\psi: Y \dashrightarrow Z$ is well-defined, with representative $(\alpha^{-1}(V), \beta\circ \alpha)$, and it is not difficult to show that it does not depend on the choice of representatives.

::: Definition 23
A dominant rational map $\varphi: X \dashrightarrow Y$ between integral schemes $X, Y$ is a *birational map* if there exists a dominant rational map $\psi: Y \dashrightarrow X$ such that $\psi\circ\varphi$ and $\varphi\circ\psi$ are equal to the rational maps defined by $\id_X$ and $\id_Y$, respectively. Two integral schemes $X, Y$ are *birationally equivalent* if there exists such a birational map $\varphi: X\dashrightarrow Y$. 
:::

While an isomorphism means that two schemes have exactly the same structure, birational equivalence means that they have the same structure on dense open subsets. The following proposition makes this precise.

::: Proposition 24
For a dominant rational map $\varphi: X \dashrightarrow Y$ between integral schemes $X, Y$, the following two conditions are equivalent.

1. $\varphi$ is a birational map. 
2. There exist a nonempty open subset $\widetilde{U}$ of $X$ and a nonempty open subset $\widetilde{V}$ of $Y$ such that an isomorphism $\widetilde{U} \rightarrow \widetilde{V}$ is a representative of $\varphi$. 
:::
::: Proof
First, suppose that $\varphi$ is a birational map with inverse $\psi$ as in the definition, and choose representatives $(U,\alpha)$ of $\varphi$ and $(V,\beta)$ of $\psi$. Since $\psi\circ\varphi=\id_X$, there exists a nonempty open subset $W_1\subseteq \alpha^{-1}(V)$ of $X$ such that $(\beta\circ \alpha)\vert_{W_1}=\id_{W_1}$, and since $\varphi\circ\psi=\id_Y$, there exists a nonempty open subset $W_2\subseteq \beta^{-1}(U)$ of $Y$ such that $(\alpha\circ \beta)\vert_{W_2}=\id_{W_2}$. Now set

$$\widetilde{U}=W_1\cap \alpha^{-1}(W_2),\qquad \widetilde{V}=W_2\cap \beta^{-1}(W_1)$$

Since $W_1$ is dense in $U$ and $\varphi$ is dominant, $\cl(\alpha(W_1))=\cl(\alpha(U))=Y$. The nonempty open subset $W_2$ therefore meets $\alpha(W_1)$, so $\widetilde{U}\neq\emptyset$. 

For any point $x$ of $\widetilde{U}$, we have $\alpha(x)\in W_2$, and since $x\in W_1$, it follows that $\beta(\alpha(x))=x\in W_1$, that is, $\alpha(x)\in \beta^{-1}(W_1)$. Thus $\alpha(\widetilde{U})\subseteq \widetilde{V}$. Similarly, for any point $y$ of $\widetilde{V}$, we have $\beta(y)\in W_1$ and $\alpha(\beta(y))=y\in W_2$, so $\beta(\widetilde{V})\subseteq \widetilde{U}$. Since $\widetilde{U}\subseteq W_1$ and $\widetilde{V}\subseteq W_2$, the two compositions of the resulting morphisms $\alpha\vert_{\widetilde{U}}: \widetilde{U} \rightarrow \widetilde{V}$ and $\beta\vert_{\widetilde{V}}: \widetilde{V} \rightarrow \widetilde{U}$ are the identity maps, so $\alpha\vert_{\widetilde{U}}$ is an isomorphism. Since $\widetilde{U}$ is dense in $X$, $(\widetilde{U}, \alpha\vert_{\widetilde{U}})$ is a representative of $\varphi$. 

Conversely, suppose that an isomorphism $\alpha: \widetilde{U} \rightarrow \widetilde{V}$ is a representative of $\varphi$, and let $\beta: \widetilde{V} \rightarrow \widetilde{U}$ be its inverse. Since $\widetilde{V}$ is dense in $Y$, the composition of $\beta$ with the inclusion $\widetilde{U} \hookrightarrow X$ of the open subset defines a rational map $\psi: Y \dashrightarrow X$, and since $\beta$ is surjective, $\psi$ is dominant. Moreover, $\psi\circ\varphi$ is $\beta\circ \alpha=\id_{\widetilde{U}}$ on $\widetilde{U}$, and $\varphi\circ\psi$ is $\alpha\circ \beta=\id_{\widetilde{V}}$ on $\widetilde{V}$, so they are equal to the rational maps defined by $\id_X$ and $\id_Y$, respectively. 
:::

If an integral scheme $X$ is locally Noetherian, the domains of rational functions in [§Algebraic Structure of Schemes, ⁋Definition 12](/en/math/scheme_theory/algebra_of_schemes#def12){: data-lid="4mrs1" } are precisely the nonempty open subsets of $X$. Indeed, for any nonempty affine open subset $\Spec A$ of $X$, $A$ is an integral domain ([§Algebraic Structure of Schemes, ⁋Definition 1](/en/math/scheme_theory/algebra_of_schemes#def1){: data-lid="8a95s" }), so the annihilator of an element other than $0$ is always $(0)$, and therefore the only associated point of $\Spec A$ is $(0)$. In other words, the only associated point of $X$ is the generic point $\eta$, so requiring the domain to contain all associated points is the same as requiring it to be nonempty. We have already seen that the collection $K(X)$ of the resulting rational functions coincides with $\mathcal{O}_{X,\eta}\cong\Frac A$ and is therefore a field ([§Algebraic Structure of Schemes, §§Rational Functions](/en/math/scheme_theory/algebra_of_schemes#rational-functions){: data-lid="xindv" }). We call it the *function field* of $X$.

::: Corollary 25
For two birationally equivalent integral locally Noetherian schemes $X, Y$, we have $K(X)\cong K(Y)$. 
:::
::: Proof
By [Proposition 24](#prop24){: data-lid="uarkc" }, there exists a birational map represented by an isomorphism $\alpha: \widetilde{U} \rightarrow \widetilde{V}$. The generic point $\eta_X$ of $X$ belongs to the nonempty open subset $\widetilde{U}$, and stalks do not change under restriction to an open subscheme, so $K(X)=\mathcal{O}_{X,\eta_X}=\mathcal{O}_{\widetilde{U}, \eta_X}$. For the same reason, $K(Y)=\mathcal{O}_{\widetilde{V}, \eta_Y}$. Since $\widetilde{V}$ is a nonempty open subset of $Y$, its generic point is $\eta_Y$, and since $\alpha$ is an isomorphism, $\alpha(\eta_X)=\eta_Y$. Therefore, the isomorphism between stalks induced by $\alpha$ gives $K(X)\cong K(Y)$. 
:::

That is, birational equivalence preserves function fields. In the case of varieties, we verified in [\[Algebraic Varieties\] §Rational Maps, ⁋Proposition 10](/en/math/algebraic_varieties/rational_maps#prop10){: data-lid="rn1qn" } that the converse also holds. 

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
