---
title: "Closed Subschemes"
description: "In defining closed subschemes of an affine scheme, we examine how the sheaf obtained by topological restriction differs from the sheaf obtained from a quotient ring, and illustrate the difference with a concrete example on the affine line."
excerpt: "Definitions of closed subschemes and vanishing schemes"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/closed_subschemes
sidebar: 
    nav: "scheme_theory-en"

date: 2025-02-18
weight: 10
translated_at: 2026-07-27T21:15:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-28T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Schemes, ⁋Lemma 2](/en/math/scheme_theory/schemes#lem2){: data-lid="3bsbj" }, we saw that for an affine scheme $\Spec A$, any element $f$ defines an open affine subscheme $D(f)\cong \Spec A_f$. To compare the two structure sheaves, we applied [\[Topology\] §Sheaves, ⁋Lemma 11](/en/math/topology/sheaves#lem11){: data-lid="04zq8" } to the morphism

$$(\Spec\epsilon)^\sharp: \mathcal{O}_{\Spec A} \rightarrow (\Spec \epsilon)_\ast \mathcal{O}_{\Spec A_f}$$

induced by $\epsilon: A \rightarrow A_f$. This gave

$$(\Spec\epsilon \vert^{D(f)})^\sharp: \mathcal{O}_{D(f)} \rightarrow (\Spec\epsilon\vert^{D(f)})_\ast \mathcal{O}_{\Spec A_f}$$

and since $\Spec A_f$ is isomorphic to the open subset $D(f)$ of $\Spec A$, we concluded that this is an isomorphism.

Now let $\Spec A$ be an affine scheme and $\mathfrak{a}$ an ideal of $A$. The $\Spec$ functor gives a morphism

$$\Spec\pi: \Spec A/\mathfrak{a}\rightarrow \Spec A$$

and by the second result of [§The Spectrum, ⁋Proposition 9](/en/math/scheme_theory/spectrums#prop9){: data-lid="yo2is" }, $\Spec\pi$ is injective with image the closed set $Z(\mathfrak{a})$. As above, we may consider the canonical decomposition

$$\Spec A/\mathfrak{a}\overset{\Spec\pi\vert^{Z(\mathfrak{a})}}{\rightarrow} Z(\mathfrak{a}) \overset{\iota}{\rightarrow}\Spec A$$

and construct from

$$(\Spec\pi)^\sharp: \mathcal{O}_{\Spec A} \rightarrow (\Spec\pi)_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$$

the morphism of sheaves on $Z(\mathfrak{a})$

$$\iota^{-1} \mathcal{O}_{\Spec A} \rightarrow (\Spec\pi\vert^{Z(\mathfrak{a})})_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$$

However, we have not even defined a scheme structure on $Z(\mathfrak{a})$, so we do not know how $\iota^{-1}\mathcal{O}_{\Spec A}$ is related to $\mathcal{O}_{Z(\mathfrak{a})}$, and there is no guarantee that this morphism is an isomorphism. In fact it is far more likely not to be one: $\iota^{-1}\mathcal{O}_{\Spec A}$ is defined from the structure sheaf of $\Spec A$ using only topological data about the closed set $Z(\mathfrak{a})$, whereas $(\Spec\pi)_\ast\mathcal{O}_{\Spec A/\mathfrak{a}}$ also carries algebraic information about the ring $A/\mathfrak{a}$.

::: Example 1
Fix a field $\mathbb{K}$ and consider the affine line $\mathbb{A}_\mathbb{K}^1=\Spec \mathbb{K}[\x]$. There are canonical surjections

$$\pi_1:\mathbb{K}[\x] \rightarrow \mathbb{K}[\x]/(\x)\cong \mathbb{K},\qquad \pi_2:\mathbb{K}[\x] \rightarrow \mathbb{K}[\x]/(\x^2)$$

given concretely by $\x\mapsto 0+(\x)$ and $\x\mapsto \x+(\x^2)$, respectively.

Since $\mathbb{K}[\x]/(\x)\cong \mathbb{K}$, the scheme $\Spec \mathbb{K}[\x]/(\x)$ has a single point $(0)$. The scheme $\Spec \mathbb{K}[\x]/(\x^2)$ also has only one point. Indeed, the prime ideals of $\mathbb{K}[\x]/(\x^2)$ correspond bijectively to the prime ideals of $\mathbb{K}[\x]$ containing $\x^2$. Since $\mathbb{K}[\x]$ is a principal ideal domain, we may write a prime ideal of $\mathbb{K}[\x]$ as $(p(\x))$, and for this ideal to contain $\x^2$, $p(\x)$ must divide $\x^2$, so necessarily $p(\x)=\x$.

Now consider the scheme morphisms

$$\Spec\pi_1:\Spec \mathbb{K}[\x]/(\x) \rightarrow \Spec \mathbb{K}[\x],\qquad \Spec\pi_2:\Spec \mathbb{K}[\x]/(\x^2) \rightarrow \Spec \mathbb{K}[\x]$$

that these define. As continuous maps, $\Spec\pi_1$ sends the unique point $(0)$ of $\Spec \mathbb{K}[\x]/(\x)$ to the point $(\x)$ of $\Spec \mathbb{K}[\x]$, and $\Spec\pi_2$ sends the unique point $(\x)$ of $\Spec \mathbb{K}[\x]/(\x^2)$ to the same point $(\x)$ of $\Spec \mathbb{K}[\x]$. Thus the two agree as continuous maps, but of course $\Spec \mathbb{K}[\x]/(\x)$ and $\Spec \mathbb{K}[\x]/(\x^2)$ are not isomorphic as schemes.
:::

Naturally, the structure sheaf we want is $(\Spec\pi)_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$, which contains the algebraic information. We examine its relationship with $\iota^{-1}\mathcal{O}_{\Spec A}$ at the end of this post.

## Closed Subschemes

As seen above, our model for a closed subscheme is the canonical projection $\pi: A \rightarrow A/\mathfrak{a}$ together with the scheme morphism

$$(\Spec \pi, (\Spec\pi)^\sharp): \Spec A/\mathfrak{a} \rightarrow\Spec A$$

arising from it. Here $\Spec\pi$ is an injective continuous map that gives a homeomorphism from $\Spec A/\mathfrak{a}$ onto a closed subset of $\Spec A$, and $\Spec\pi^\sharp: \mathcal{O}_{\Spec A} \rightarrow (\Spec\pi)_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$ is obtained from [§Affine Scheme, ⁋Proposition 9](/en/math/scheme_theory/affine_schemes#prop9){: data-lid="oz92r" }.

The most important property of the ring homomorphism $\pi: A \rightarrow A/\mathfrak{a}$ is that it is surjective. Indeed, for any surjective ring homomorphism $\phi: A \rightarrow B$, the first isomorphism theorem gives

$$B=\im\phi\cong A/\ker\phi$$

so this property characterizes $\pi$ precisely. By [\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="3kuvr" }, the surjectivity of $\pi$ can be checked on the localizations $\pi_\mathfrak{p}: A_\mathfrak{p} \rightarrow (A/\mathfrak{a})_{\mathfrak{p}}$ at arbitrary prime ideals $\mathfrak{p}$. Geometrically, this amounts to examining the stalk at an arbitrary point $\mathfrak{p}$ of the affine scheme $\Spec A$, so by [\[Topology\] §Sheaves, ⁋Proposition 15](/en/math/topology/sheaves#prop15){: data-lid="jedl9" } the surjectivity of $\pi$ is equivalent to that of $(\Spec\pi)^\sharp$.

::: Definition 2
A scheme morphism $\iota: Z \rightarrow X$ is called a *closed embedding* if, as a continuous map, $\iota$ is a homeomorphism from $Z$ onto a closed subset of $X$, and the sheaf morphism $\iota^\sharp: \mathcal{O}_X \rightarrow \iota_\ast \mathcal{O}_Z$ is surjective.

Two closed embeddings $\iota: Z \rightarrow X$ and $\iota': Z' \rightarrow X$ into $X$ are said to be equivalent if there exists an isomorphism $\theta: Z' \rightarrow Z$ such that $\iota'=\iota\circ \theta$, and an equivalence class of closed embeddings is called a *closed subscheme* of $X$.
:::

The condition on the continuous map $\iota$ is clear. The condition on $\iota^\sharp$ also has a geometric interpretation: functions on $Z$, or more precisely on $\iota(Z)$, must all be obtained by restricting functions on $X$ to $Z$. Put the other way around, any function on $Z$ must extend locally, in a neighborhood of each point, to a function on $X$. Surjectivity of a sheaf morphism is a condition on stalks, so it does not guarantee a global extension. For example, if $X=\mathbb{P}^1$ and $Z$ is the reduced closed subscheme consisting of two points of $X$, then the map from $\Gamma(X,\mathcal{O}_X)=\mathbb{K}$ to $\Gamma(Z,\mathcal{O}_Z)=\mathbb{K}\times \mathbb{K}$ is not surjective. It is worth contrasting this with the case where $\iota$ is an open embedding. In that case $\iota^\sharp:\mathcal{O}_X \rightarrow \iota_\ast\mathcal{O}_Z$ itself is not an isomorphism. For example, for $X=\mathbb{A}^1_k=\Spec k[t]$ and its open subset $Z=D(t)=\Spec k[t,t^{-1}]$, we have $(\iota_\ast\mathcal{O}_Z)(X)=k[t,t^{-1}]$, and $k[t] \rightarrow k[t,t^{-1}]$ is not surjective. The correct statement is that, since $\iota$ maps $Z$ onto an open set, $\iota^{-1}\mathcal{O}_X\cong\mathcal{O}_Z$, that is, $\iota$ induces isomorphisms between the stalks at each point of $\iota(Z)$.

This definition is natural, but it is somewhat different in flavor from the properties of scheme morphisms defined in the previous post. We therefore look at the following equivalent condition.

::: Proposition 3
For a scheme morphism $\varphi: X \rightarrow Y$, the following two conditions are equivalent.

1. $\varphi$ is a closed embedding.
2. $\varphi$ is an affine morphism, and for every affine open subset $V\cong \Spec B$ of $Y$, with preimage $\varphi^{-1}(V)\cong \Spec A$, the map $B \rightarrow A$ is surjective.
:::
::: Proof
We first assume the second condition and show that $\varphi$ is a closed embedding. Cover $Y$ by affine open subsets $\{V_i=\Spec B_i\}$. By assumption $\varphi^{-1}(V_i)\cong \Spec A_i$, and the corresponding $\beta_i: B_i \rightarrow A_i$ is surjective. Setting $\mathfrak{b}_i=\ker\beta_i$, we have $A_i\cong B_i/\mathfrak{b}_i$ by the first isomorphism theorem, so the restriction of $\varphi$ to $\varphi^{-1}(V_i)$ is the morphism $\Spec\pi$ defined by the canonical projection $\pi: B_i \rightarrow B_i/\mathfrak{b}_i$.

By [§The Spectrum, ⁋Proposition 9](/en/math/scheme_theory/spectrums#prop9){: data-lid="0xgvz" }, $\Spec\pi$ is injective, its image is the closed set $Z(\mathfrak{b}_i)$, and it is a homeomorphism onto this image. It follows first that $\varphi$ is injective. Indeed, if $\varphi(x)=\varphi(x')$, choose $V_i$ containing this point; then $x,x'\in \varphi^{-1}(V_i)$, and the restriction of $\varphi$ to $\varphi^{-1}(V_i)$ is injective. Next, for each $i$, $\varphi(X)\cap V_i=Z(\mathfrak{b}_i)$ is closed in $V_i$, and $\{V_i\}$ is an open cover of $Y$, so $\varphi(X)$ is closed in $Y$. Finally, for any open subset $U$ of $X$, the injectivity of $\varphi$ gives

$$\varphi(U)\cap V_i=\varphi(U\cap \varphi^{-1}(V_i))$$

and since the right-hand side is open in $\varphi(X)\cap V_i$, $\varphi(U)$ is open in $\varphi(X)$. Hence $\varphi$ is a homeomorphism from $X$ onto the closed subset $\varphi(X)$ of $Y$.

Next we show that $\varphi^\sharp$ is surjective. By [\[Topology\] §Sheaves, ⁋Proposition 15](/en/math/topology/sheaves#prop15){: data-lid="hjli1" }, it suffices to check the stalks at each $y\in Y$. If $y\not\in \varphi(X)$, then since $\varphi(X)$ is closed, $y$ has an open neighborhood $W$ disjoint from $\varphi(X)$. Then $(\varphi_\ast \mathcal{O}_X)(W)=\mathcal{O}_X(\emptyset)=0$, so $(\varphi_\ast \mathcal{O}_X)_y=0$ and there is nothing to check. Now let $y=\varphi(x)$. Since $\varphi$ is a homeomorphism onto its image, for any open subset $U$ of $X$ containing $x$ there exists an open subset $W\ni y$ of $Y$ such that $\varphi(U)=W\cap \varphi(X)$, and then $\varphi^{-1}(W)=U$. That is, the preimages of the open neighborhoods of $y$ are cofinal among the open neighborhoods of $x$, and therefore

$$(\varphi_\ast \mathcal{O}_X)_y=\varinjlim_{W\ni y}\mathcal{O}_X(\varphi^{-1}(W))\cong \mathcal{O}_{X,x}$$

Now choose $i$ with $y\in V_i$, and let $\mathfrak{q}$ be the prime ideal of $B_i$ corresponding to $y$ and $\mathfrak{p}=\mathfrak{q}/\mathfrak{b}_i$ the prime ideal of $A_i$ corresponding to $x$. By [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="a2e1c" }, the morphism between the stalks at $y$ is the localization of $\beta_i$

$$(B_i)_\mathfrak{q} \rightarrow (A_i)_\mathfrak{p}\cong (B_i/\mathfrak{b}_i)_\mathfrak{q}$$

Since localization is an exact functor ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="vkwsp" }), this morphism is surjective. Hence $\varphi^\sharp$ is surjective, and $\varphi$ is a closed embedding.

The converse is not formal. Assume that $\varphi$ is a closed embedding, fix an affine open subset $V=\Spec B$ of $Y$, and write $W=\varphi^{-1}(V)$. As in the previous argument, since $\varphi$ is a homeomorphism onto its image, we have $(\varphi_\ast \mathcal{O}_X)_\mathfrak{q}\cong \mathcal{O}_{X,x}$ for any $\mathfrak{q}=\varphi(x)\in \varphi(X)\cap V$, and $(\varphi_\ast \mathcal{O}_X)_\mathfrak{q}=0$ at points outside $\varphi(X)$. So we know the stalks of $\varphi_\ast \mathcal{O}_X$. This alone, however, does not tell us what sections $\varphi_\ast \mathcal{O}_X$ has over open subsets of $V$, and in particular it does not tell us whether $W$ is an affine scheme. What we need is the fact that for a closed embedding $\varphi$, both $\varphi_\ast \mathcal{O}_X$ and the ideal sheaf $\ker\varphi^\sharp$ are *quasi-coherent*, that is, for an affine open subset $\Spec B$ of $Y$ and any $f\in B$, the canonical morphism

$$\left((\varphi_\ast \mathcal{O}_X)(\Spec B)\right)_f \rightarrow (\varphi_\ast \mathcal{O}_X)(D(f))$$

is an isomorphism. This condition has exactly the same form as the localization condition required of ideals in [Proposition 6](#prop6){: data-lid="uj3n7" }, but at this point we do not even know whether $\varphi$ is an affine morphism, so we cannot obtain it with the tools at hand. We therefore assert this fact without proof, and complete the rest of the argument with the tools we already have. The fact is proved in [§Quasi-Coherent Sheaves, ⁋Proposition 18](/en/math/scheme_theory/quasicoherent_sheaves#prop18){: data-lid="7w8bu" }, as the quasi-coherence of $\varphi_\ast \mathcal{O}_X$.

Set $C=(\varphi_\ast \mathcal{O}_X)(V)=\Gamma(W, \mathcal{O}_W)$ and $\beta=\varphi^\sharp(V): B \rightarrow C$. Since the $D(f)$ form a base for $V$, the argument of [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="71hpo" } carries over verbatim, and the above fact gives, for any $\mathfrak{q}\in V$,

$$(\varphi_\ast \mathcal{O}_X)_\mathfrak{q}\cong C_\mathfrak{q}$$

Here $C_\mathfrak{q}$ is the localization of the $B$-module $C$ at $\mathfrak{q}$, and this isomorphism is induced by the restriction maps.

First, $\beta$ is surjective. Indeed, since $\varphi^\sharp$ is surjective, by [\[Topology\] §Sheaves, ⁋Proposition 15](/en/math/topology/sheaves#prop15){: data-lid="nvd0y" }, the morphism of stalks $B_\mathfrak{q} \rightarrow C_\mathfrak{q}$ is surjective at each $\mathfrak{q}$. Since this is the localization of the $B$-module homomorphism $\beta$, [\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="klth0" } shows that $\beta$ is surjective. Therefore, setting $\mathfrak{b}=\ker\beta$, we have $C\cong B/\mathfrak{b}$.

Second, $W$ is an affine scheme. We begin with the topology: a point $\mathfrak{q}\in V$ belongs to $\varphi(X)$ if and only if the stalk computed above is nonzero. Indeed, we have already seen that the stalk is $0$ at points outside $\varphi(X)$, and if $\mathfrak{q}=\varphi(x)$, the stalk is the local ring $\mathcal{O}_{X,x}$, which is nonzero. But $(\varphi_\ast \mathcal{O}_X)_\mathfrak{q}\cong (B/\mathfrak{b})_\mathfrak{q}$, and this is nonzero if and only if $\mathfrak{b}\subseteq \mathfrak{q}$, so

$$\varphi(X)\cap V=Z(\mathfrak{b})$$

Applying the adjunction of [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="gxxzz" } to the identity map $C \rightarrow \Gamma(W, \mathcal{O}_W)$, we obtain a canonical morphism $\sigma: W \rightarrow \Spec C$, and by the naturality of the adjunction we have $\Spec\beta\circ \sigma=\varphi\vert_W$. Now $\Spec\beta: \Spec B/\mathfrak{b} \rightarrow \Spec B$ is a homeomorphism onto $Z(\mathfrak{b})$ ([§The Spectrum, ⁋Proposition 9](/en/math/scheme_theory/spectrums#prop9){: data-lid="vjine" }), and $\varphi\vert_W$ is also a homeomorphism onto $\varphi(X)\cap V=Z(\mathfrak{b})$, so $\sigma$ is a homeomorphism. Moreover, for any $x\in W$ and $\mathfrak{q}=\varphi(x)$, the morphism induced by $\sigma$ on stalks is $C_\mathfrak{q} \rightarrow \mathcal{O}_{W,x}$ by [§Affine Scheme, ⁋Lemma 8](/en/math/scheme_theory/affine_schemes#lem8){: data-lid="caqza" }. This coincides with the morphism induced by the restriction maps, that is, with the isomorphism $C_\mathfrak{q}\cong (\varphi_\ast \mathcal{O}_X)_\mathfrak{q}\cong \mathcal{O}_{W,x}$ obtained above. Therefore $\sigma$ is a homeomorphism that is an isomorphism on all stalks, hence an isomorphism of locally ringed spaces.

Thus $W\cong \Spec C=\Spec B/\mathfrak{b}$ is an affine scheme and $B \rightarrow C$ is surjective. Since $V$ was an arbitrary affine open subset of $Y$, the morphism $\varphi$ is affine and the second condition holds.
:::

Hence every closed embedding can be thought of locally as coming from a suitable $\pi: A \rightarrow A/\mathfrak{a}$, as examined above. In particular, if $Y$ is the affine scheme $\Spec B$, the equivalence above shows that any closed embedding $\varphi: X \rightarrow Y$ into $Y$ corresponds exactly to some $B \rightarrow B/\mathfrak{b}$.

## Properties of Closed Embeddings

By [Proposition 3](#prop3){: data-lid="2ucex" }, the property of being a closed embedding is affine-local on the target, and closed embeddings are closed under composition. Moreover, the following holds.

::: Proposition 4
Every closed embedding is a finite morphism.
:::
::: Proof
Let $\varphi: X \rightarrow Y$ be a closed embedding. By [Proposition 3](#prop3){: data-lid="wq71j" }, $\varphi$ is an affine morphism, and for any affine open subset $V\cong \Spec B$ of $Y$, we have $\varphi^{-1}(V)\cong\Spec A$ and the corresponding ring homomorphism $\beta: B \rightarrow A$ is surjective. Then for any $a\in A$ there exists $b\in B$ such that $a=\beta(b)=b\cdot 1$, so $A$ is generated by $1$ as a $B$-module, and therefore $\beta$ is a finite ring homomorphism. (Fourth condition of [\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="e6reh" }) By [§Properties of Scheme Morphisms, ⁋Definition 10](/en/math/scheme_theory/properties_of_scheme_morphisms#def10){: data-lid="myc6q" }, $\varphi$ is a finite morphism.
:::

In light of the geometric intuition for (quasi-)finite morphisms developed in [§Properties of Scheme Morphisms, ⁋Example 16](/en/math/scheme_theory/properties_of_scheme_morphisms#ex16){: data-lid="w4jk6" }, it is obvious that closed embeddings should at least be quasi-finite, and one can go further and interpret geometrically the fact that they are also finite.

::: Definition 5
For a scheme $Z$, a subsheaf $\mathcal{I}$ of $\mathcal{O}_Z$ such that $\mathcal{I}(U)$ is an ideal of $\mathcal{O}_Z(U)$ for each open set $U$ is called an *ideal sheaf* of $Z$. In particular, for a closed embedding $\iota: Z \rightarrow X$, we call the subsheaf $\ker\iota^\sharp$ of $\mathcal{O}_X$ the ideal sheaf defined by $\iota$, and denote it by $\mathcal{I}_{Z/X}$.
:::

In other words, there is an exact sequence

$$0 \rightarrow \mathcal{I}_{Z/X} \rightarrow \mathcal{O}_X \rightarrow \iota_\ast \mathcal{O}_Z \rightarrow 0$$

Therefore, for any affine open subset $U=\Spec A$ of $X$, we have

$$0 \rightarrow \mathcal{I}_{Z/X}(U) \rightarrow \mathcal{O}_X(U)\cong A \rightarrow \iota_\ast \mathcal{O}_Z(U) \rightarrow 0$$

so $\mathcal{I}_{Z/X}(U)$ is an ideal of $A$, which justifies the name.

We saw right after [Proposition 3](#prop3){: data-lid="xpzrm" } that the closed subschemes of an affine scheme $Y=\Spec B$ correspond exactly to the ideals of $B$. Since any scheme is built by gluing affine schemes, if an ideal is given on each of these affine schemes and these ideals satisfy a suitable gluing condition, then they should define a closed subscheme of the original scheme.

::: Proposition 6
Let $X$ be a scheme, and suppose that an ideal $\mathcal{I}(A)\subseteq A$ is given for each affine open subset $\Spec A$ of $X$. If for each $f\in A$ the map $A \rightarrow A_f$ induces an isomorphism $\mathcal{I}(A_f)\cong \mathcal{I}(A)_f$, then these data induce a unique closed subscheme $Z\hookrightarrow X$ of $X$.
:::
::: Proof
First cover $X$ by affine open subsets $\{\Spec A_i\}$. We need to show that for any $i,j$, the closed subscheme of $\Spec A_i$ defined by the ideal $\mathcal{I}(A_i)$ and the closed subscheme of $\Spec A_j$ defined by the ideal $\mathcal{I}(A_j)$ define the same closed subscheme on the intersection of $\Spec A_i$ and $\Spec A_j$.


By [§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="c64ws" }, we can cover the intersection of $\Spec A_i$ and $\Spec A_j$ by principal open subsets

$$\Spec (A_i)_{f_i}\cong\Spec (A_j)_{f_j}$$

Restricting the closed subscheme of $\Spec A_i$ defined by $\mathcal{I}(A_i)$ to $D(f_i)\cong\Spec (A_i)_{f_i}$ gives the closed subscheme defined by the ideal $\mathcal{I}(A_i)_{f_i}$, and by assumption $\mathcal{I}(A_i)_{f_i}\cong \mathcal{I}((A_i)_{f_i})$. Here $\Spec (A_i)_{f_i}$ and $\Spec (A_j)_{f_j}$ are the *same* open subset of $X$, so through this isomorphism $\mathcal{I}((A_i)_{f_i})$ and $\mathcal{I}((A_j)_{f_j})$ denote the same ideal, and therefore the two closed subschemes agree on this open set.

These local closed subschemes glue together. Indeed, by the above argument, two overlapping pieces agree on principal open subsets covering the overlap. The identifications on these subsets all come from restriction maps, so they glue to a single morphism on the overlap ([\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="wvh21" }), and therefore the cocycle condition also holds automatically. Then by [§Schemes, ⁋Lemma 9](/en/math/scheme_theory/schemes#lem9){: data-lid="x8d0q" } they glue to a single scheme $Z$ with a closed embedding $Z \rightarrow X$. Uniqueness holds because, by [Proposition 3](#prop3){: data-lid="7j1t9" }, a closed subscheme of an affine open subset is completely determined by the corresponding ideal. That is, two closed subschemes realizing the given data agree on each piece of an affine open covering of $X$, and are therefore equivalent.
:::

Now let $X$ be an arbitrary scheme and $s\in \Gamma(X, \mathcal{O}_X)$ a global section. For each affine open subset $U\cong\Spec A$, the restriction $s\vert_U$ defines the ideal $\mathcal{I}(A)=(s\vert_U)$ of $A$, and since $(s\vert_U)A_f=(s\vert_{D(f)})$, the ideals $\mathcal{I}(A)$ defined in this way satisfy the condition of [Proposition 6](#prop6){: data-lid="sbr1j" }.

::: Definition 7
For a scheme $X$ and a global section $s\in \Gamma(X, \mathcal{O}_X)$ of $X$, the scheme $Z(s)$ defined as above is called the *vanishing scheme* of $s$.
:::

More generally, it is clear how $Z(S)$ should be defined for a set $S$ of global sections, and hence, in particular, how $Z(\mathfrak{a})$ should be defined when $X=\Spec A$ and $S=\mathfrak{a}$ is an ideal of $A$. It is obtained by transporting the structure sheaf of the affine scheme $\Spec A/\mathfrak{a}$ to the closed set $Z(\mathfrak{a})$ via $\Spec\pi$. Henceforth we always regard $Z(\mathfrak{a})$ as equipped with this scheme structure.

::: Definition 8
A scheme morphism $\varphi: X \rightarrow Y$ is called a *locally closed embedding* if there exists an open subscheme $\iota:Z\hookrightarrow Y$ of $Y$ such that in the canonical decomposition

$$X\overset{\varphi\vert^Z}{\rightarrow}Z\overset{\iota}{\rightarrow} Y$$

$\varphi\vert^Z$ is a closed embedding. 
:::

Every locally closed embedding is locally of finite type. To check this, fix an affine open subset $V=\Spec B$ of $Y$. First, $Z\cap V$ is covered by principal open subsets $D(f)\cong \Spec B_f$ of $\Spec B$ ([§The Spectrum, ⁋Lemma 11](/en/math/scheme_theory/spectrums#lem11){: data-lid="mt8ef" }), and $B \rightarrow B_f$ is of finite type since it adjoins only $1/f$. Also, since $\varphi\vert^Z$ is a closed embedding, by [Proposition 3](#prop3){: data-lid="ej40n" } the preimage of each $D(f)$ is affine and its coordinate ring is a quotient of $B_f$, so the composition $B \rightarrow B_f \rightarrow B_f/\mathfrak{b}$ is also of finite type. That is, $\varphi^{-1}(V)$ is covered by affine open subsets on which $B \rightarrow \mathcal{O}_X(-)$ is of finite type, and therefore by [§Properties of Scheme Morphisms, ⁋Lemma 13](/en/math/scheme_theory/properties_of_scheme_morphisms#lem13){: data-lid="d59qp" } the same holds for any affine open subset of $\varphi^{-1}(V)$. 

## Image of a Scheme Morphism

We now define the image of a scheme morphism. Given an arbitrary scheme morphism $\varphi: X \rightarrow Y$, we would naturally like its image $\im\varphi$ to carry a scheme structure as well. However, as a subset of the topological space $Y$, $\im\varphi$ may be neither open nor closed, so defining a structure sheaf on $\im\varphi$ from the structure sheaf of $Y$ seems out of reach. 

The solution is to define the *scheme-theoretic image* of $\varphi$ as the smallest closed subscheme containing the image of $\varphi$. For this we must first examine what it means for one closed subscheme of $X$ to be smaller than another.

::: Lemma 9
Let $\iota_1: Z_1 \rightarrow X$ and $\iota_2: Z_2 \rightarrow X$ be two closed embeddings. Then there exists a scheme morphism $\varphi: Z_1 \rightarrow Z_2$ satisfying $\iota_1=\iota_2\circ\varphi$ if and only if $\mathcal{I}_{Z_2/X}\subseteq \mathcal{I}_{Z_1/X}$. In this case, $\varphi$ is a closed embedding.
:::

::: Proof
First, suppose that $\iota_1=\iota_2\circ\varphi$ for some $\varphi$. Then $\iota_1^\sharp$ is the composition

$$\mathcal{O}_X\overset{\iota_2^\sharp}{\rightarrow}(\iota_2)_\ast \mathcal{O}_{Z_2}\overset{(\iota_2)_\ast \varphi^\sharp}{\rightarrow}(\iota_2)_\ast \varphi_\ast \mathcal{O}_{Z_1}=(\iota_1)_\ast \mathcal{O}_{Z_1}$$

so $\ker\iota_2^\sharp\subseteq \ker\iota_1^\sharp$, and hence $\mathcal{I}_{Z_2/X}\subseteq \mathcal{I}_{Z_1/X}$ by [Definition 5](#def5){: data-lid="t0x36" }.

Conversely, assume $\mathcal{I}_{Z_2/X}\subseteq \mathcal{I}_{Z_1/X}$. For an arbitrary affine open subset $U=\Spec A$ of $X$, $\iota_k^{-1}(U)$ is an affine open subset by [Proposition 3](#prop3){: data-lid="u5sf1" }, and the exact sequence right after [Definition 5](#def5){: data-lid="qa62s" } gives

$$\iota_k^{-1}(U)\cong \Spec A/\mathfrak{a}_k,\qquad \mathfrak{a}_k=\mathcal{I}_{Z_k/X}(U)$$

where the restriction of $\iota_k$ to $\iota_k^{-1}(U)$ corresponds to the canonical projection $A \rightarrow A/\mathfrak{a}_k$. By assumption $\mathfrak{a}_2\subseteq \mathfrak{a}_1$, so $A \rightarrow A/\mathfrak{a}_1$ factors uniquely through $A \rightarrow A/\mathfrak{a}_2$, and the resulting $\pi_U: A/\mathfrak{a}_2 \rightarrow A/\mathfrak{a}_1$ is surjective. Therefore, by the discussion right before [Definition 2](#def2){: data-lid="1we66" }, $\varphi_U=\Spec\pi_U: \iota_1^{-1}(U) \rightarrow \iota_2^{-1}(U)$ is a closed embedding, and by construction the restriction of $\iota_1$ to $\iota_1^{-1}(U)$ is the composition of $\varphi_U$ with the restriction of $\iota_2$.

It remains to show that for two affine open subsets $U=\Spec A$ and $U'$ of $X$, $\varphi_U$ and $\varphi_{U'}$ agree on the intersection. By [§The Topology of Schemes, ⁋Lemma 11](/en/math/scheme_theory/topology_of_schemes#lem11){: data-lid="r9lw6" }, we can cover $U\cap U'$ by open sets that are principal open sets in both $U$ and $U'$, and since localization is an exact functor ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="c767v" }), on such $D(f)\cong \Spec A_f$ we have $\mathcal{I}_{Z_k/X}(D(f))=\mathfrak{a}_kA_f$. Therefore, on $D(f)$, both $\varphi_U$ and $\varphi_{U'}$ correspond to the canonical projection $A_f/\mathfrak{a}_2A_f \rightarrow A_f/\mathfrak{a}_1A_f$ induced by $\mathfrak{a}_2A_f\subseteq \mathfrak{a}_1A_f$, so they agree. By [§Morphisms of Schemes, ⁋Proposition 1](/en/math/scheme_theory/morphism_of_schemes#prop1){: data-lid="j27o5" }, they glue to a scheme morphism $\varphi: Z_1 \rightarrow Z_2$, and by construction $\iota_1=\iota_2\circ\varphi$.

Finally, we show that *any* $\varphi$ satisfying $\iota_1=\iota_2\circ\varphi$ is a closed embedding. For an affine open subset $U$ of $X$, we have $\varphi^{-1}(\iota_2^{-1}(U))=\iota_1^{-1}(U)$, and the restriction of $\varphi$ to this open set corresponds to a ring homomorphism $A/\mathfrak{a}_2 \rightarrow A/\mathfrak{a}_1$. This homomorphism must commute with the two canonical projections from $A$, so it can only be the $\pi_U$ above. Since $\iota_2$ is an affine morphism, as $U$ runs over an affine open covering of $X$, the sets $\iota_2^{-1}(U)$ form an affine open covering of $Z_2$, and since being a closed embedding is affine-local on the target ([Proposition 3](#prop3){: data-lid="9y7q4" }), $\varphi$ is a closed embedding.
:::

For two closed subschemes $Z_1,Z_2$ of a scheme $X$, we regard $Z_1$ as a *smaller* closed subscheme than $Z_2$ if there exists a closed embedding $\varphi:Z_1 \rightarrow Z_2$.

::: Definition 10
Let $\varphi: X \rightarrow Y$ be an arbitrary scheme morphism. We say that the image of $\varphi$ is *contained* in a closed subscheme $\iota: Z \rightarrow Y$ if the composition

$$\mathcal{I}_{Z/Y} \rightarrow \mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$$

is $0$. The smallest closed subscheme of $Y$ containing the image of $\varphi$ is called the *scheme-theoretic image* of $\varphi$.
:::

If $Y$ is an affine scheme $\Spec B$ here, then a closed subscheme of $Y$ is completely determined by an ideal $\mathfrak{b}$ of $B$. In this case, therefore, the scheme-theoretic image of $\varphi$ will be the closed subscheme of $Y$ defined by the kernel of $\mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$. If, more specially, $X$ is also an affine scheme, then $\mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$ comes from a ring homomorphism $\phi$, and we can compute explicitly.

::: Example 11
We consider a slight variation of the closed embedding $\Spec\pi: \Spec \mathbb{K}[\x]/(\x^2) \rightarrow \Spec \mathbb{K}[\x]$ from [Example 1](#ex1){: data-lid="infzy" }. In this example, we write $\mathbb{K}[\epsilon]/(\epsilon^2)$ for $\mathbb{K}[\x]/(\x^2)$ to avoid confusion. 

By [\[Algebraic Structures\] §Algebras, ⁋Proposition 8](/en/math/algebraic_structures/algebras#prop8){: data-lid="yqxo4" }, a $\mathbb{K}$-algebra homomorphism $\phi:\mathbb{K}[\x_1,\ldots, \x_n] \rightarrow \mathbb{K}[\epsilon]/(\epsilon^2)$ is completely determined by its values on the $\x_i$. So let $\phi(\x_i)=a_i+b_i\epsilon$. If some $b_i$ is nonzero, we can show that $\phi$ is surjective, so $\Spec\phi$ is a closed embedding and its scheme-theoretic image is the closed subscheme defined by $\Spec\phi$ itself. Concretely, $\Spec\phi$ sends the unique prime ideal $(\epsilon)$ of $\mathbb{K}[\epsilon]/(\epsilon^2)$ to the maximal ideal

$$(\Spec\phi)((\epsilon))=\phi^{-1}((\epsilon))=(\x_1-a_1,\ldots, \x_n-a_n)$$

in $\Spec \mathbb{K}[\x_1,\ldots, \x_n]$. Indeed, since $\phi(\x_i-a_i)=b_i\epsilon\in(\epsilon)$, we have $(\x_1-a_1,\ldots, \x_n-a_n)\subseteq\phi^{-1}((\epsilon))$, and since the left-hand side is a maximal ideal and the right-hand side is a proper ideal, this inclusion is an equality. That is, as a continuous map, $\Spec\phi$ sends the one-point space $\Spec \mathbb{K}[\epsilon]/(\epsilon^2)$ to the point $(a_1,\ldots, a_n)$ of $\mathbb{A}^n$.

Geometrically, $\Spec\phi$ corresponds to the tangent vector $(b_1,\ldots, b_n)$ at the point $(a_1,\ldots, a_n)$ of $\mathbb{A}^n$. This can be seen from the fact that for any $f\in \mathbb{K}[\x_1,\ldots, \x_n]$,

$$\phi(f)=f(a)+\left(\sum_{i=1}^nb_i\frac{\partial f}{\partial \x_i}(a)\right)\epsilon$$

that is, the $\epsilon$-coefficient of $\phi(f)$ is precisely the directional derivative of $f$ at the point $(a_1,\ldots, a_n)$ in the direction of the vector $(b_1,\ldots, b_n)$. More generally, if we consider $\Spec \mathbb{K}[\epsilon]/(\epsilon^k)$ instead of $\Spec \mathbb{K}[\epsilon]/(\epsilon^2)$, the $\epsilon^j$-coefficients of $\phi(f)$ give the Taylor coefficients of $f$ of order $j$. In characteristic $0$ this amounts to looking at derivatives up to order $k-1$, but note that this is not the case in positive characteristic.
:::

Although we assumed in the above example that $X$ is an affine scheme, the morphism $\varphi^\sharp:\mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$ is in any case part of the data of the scheme morphism $\varphi$, so nothing new happens for general $X$. The difference appears when we allow $Y$ to be a general scheme. For any affine open subset $V=\Spec B$ of $Y$, the ideal

$$\mathcal{I}(V):=\ker(\varphi^\sharp(V))\subseteq B$$

defines a closed subscheme of $V$, but whether these can be glued into a single closed subscheme defined on all of $Y$ is a different problem. For this we will of course use [Proposition 6](#prop6){: data-lid="5bjn7" }, whose hypothesis is satisfied in particular when $X$ is a reduced scheme or $\varphi$ is quasi-compact.

::: Corollary 12
Let $\varphi: X \rightarrow Y$ be a scheme morphism. If $X$ is reduced or $\varphi$ is quasi-compact, then the ideal sheaf $\mathcal{I}$ defined above satisfies the condition of [Proposition 6](#prop6){: data-lid="lgb5j" }. Hence $\mathcal{I}$ defines a closed subscheme of $Y$, and this is the scheme-theoretic image of $\varphi$.
:::
::: Proof
Fix an affine open subset $V=\Spec B$ of $Y$ and $f\in B$, and let $U=\varphi^{-1}(V)$, $U'=\varphi^{-1}(D(f))$. What [Proposition 6](#prop6){: data-lid="xaoe3" } requires is that the canonical map $\mathcal{I}(V)_f \rightarrow \mathcal{I}(D(f))$ be an isomorphism. For convenience, denote the image of $f$ under $\varphi^\sharp(V): B \rightarrow \mathcal{O}_X(U)$ by $g$.

Since $\varphi$ is a morphism of locally ringed spaces, the map $\varphi^\sharp_x$ is a local homomorphism for each $x\in U$, and therefore $U'$ is precisely the set of points at which the germ of $g$ does *not* belong to the maximal ideal of $\mathcal{O}_{X,x}$. In particular, for any affine open subset $\Spec A$ of $U$ we have $U'\cap \Spec A=D(g\vert_{\Spec A})$, so the restriction of $g$ to $U'$ is a unit of $\mathcal{O}_X(U')$. By the universal property of [\[Commutative Algebra\] §Localization, ⁋Proposition 6](/en/math/commutative_algebra/localization#prop6){: data-lid="2y2z0" }, the restriction map $\mathcal{O}_X(U) \rightarrow \mathcal{O}_X(U')$ therefore induces a canonical map

$$\alpha: \mathcal{O}_X(U)_g \rightarrow \mathcal{O}_X(U')$$

Also, since $\varphi^\sharp$ is a sheaf morphism, $\varphi^\sharp(D(f)): B_f \rightarrow \mathcal{O}_X(U')$ is the composition of the localization $B_f \rightarrow \mathcal{O}_X(U)_g$ of $\varphi^\sharp(V)$ with $\alpha$. But localization is an exact functor ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="jn26d" }), so

$$\ker\bigl(B_f \rightarrow \mathcal{O}_X(U)_g\bigr)=\ker\bigl(\varphi^\sharp(V)\bigr)_f=\mathcal{I}(V)_f$$

Hence, once we know that $\alpha$ is injective, we have $\mathcal{I}(D(f))=\ker (\varphi^\sharp(D(f)))=\mathcal{I}(V)_f$, and the condition of [Proposition 6](#prop6){: data-lid="xr2jl" } holds. We now show that $\alpha$ is injective under each of the two assumptions.

First, suppose $\varphi$ is quasi-compact. Then $U$ is quasi-compact, so it is covered by finitely many affine open subsets $\Spec A_1,\ldots, \Spec A_n$. If $s\in \mathcal{O}_X(U)$ satisfies $s\vert_{U'}=0$, then for each $l$, the restriction of $s\vert_{\Spec A_l}\in A_l$ to $U'\cap \Spec A_l=D(g\vert_{\Spec A_l})$ is $0$, so $(g^{n_l}s)\vert_{\Spec A_l}=0$ for a suitable $n_l$. Since there are finitely many $l$, we can choose a common $N$ such that $g^Ns$ is $0$ on every $\Spec A_l$, and therefore $g^Ns=0$ by the first condition of [\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="ltp4e" }. That is, $s/g^m=0$ in $\mathcal{O}_X(U)_g$, so $\alpha$ is injective.

Now suppose $X$ is reduced. ([§Algebraic Structure of Schemes, ⁋Definition 1](/en/math/scheme_theory/algebra_of_schemes#def1){: data-lid="qgqty" }) Let $s\in \mathcal{O}_X(U)$ satisfy $s\vert_{U'}=0$, and consider $gs$. At points of $U'$ the germ of $s$ is $0$, so the germ of $gs$ is $0$, and at a point $x$ outside $U'$ the germ of $g$ belongs to the maximal ideal of $\mathcal{O}_{X,x}$. Therefore, for any affine open subset $\Spec A$ of $U$, $(gs)\vert_{\Spec A}$ belongs to every prime ideal of $A$, and from [\[Commutative Algebra\] §Properties of Localization, ⁋Corollary 8](/en/math/commutative_algebra/properties_of_localization#cor8){: data-lid="fo9ma" } and the fact that $A$ is a reduced ring we obtain $(gs)\vert_{\Spec A}=0$. Then again by the sheaf condition, $gs=0$, and therefore $s/g^m=(gs)/g^{m+1}=0$, so $\alpha$ is injective.

By [Proposition 6](#prop6){: data-lid="tckrz" }, $\mathcal{I}$ therefore induces a unique closed subscheme $\iota: Z \rightarrow Y$ of $Y$. It contains the image of $\varphi$ in the sense of [Definition 10](#def10){: data-lid="p2lul" }: for any affine open subset $V$ of $Y$ we have $\mathcal{I}_{Z/Y}(V)=\ker (\varphi^\sharp(V))$, so the composition $\mathcal{I}_{Z/Y}(V) \rightarrow \mathcal{O}_Y(V) \rightarrow (\varphi_\ast \mathcal{O}_X)(V)$ is $0$, and the affine open subsets form a base for $Y$. Conversely, for any closed subscheme $\iota': Z' \rightarrow Y$ of $Y$ containing the image of $\varphi$, the same composition is $0$, so $\mathcal{I}_{Z'/Y}(V)\subseteq \ker (\varphi^\sharp(V))=\mathcal{I}_{Z/Y}(V)$. Since both ideal sheaves are subsheaves of $\mathcal{O}_Y$, it follows that $\mathcal{I}_{Z'/Y}\subseteq \mathcal{I}_{Z/Y}$. By [Lemma 9](#lem9){: data-lid="v1z20" } there is then a closed embedding $Z \rightarrow Z'$, and hence $Z$ is the smallest closed subscheme containing the image of $\varphi$, that is, the scheme-theoretic image of $\varphi$.
:::

Under the above assumption, checking the image of $\varphi$ on each affine open subset shows that the scheme-theoretic image of $\varphi$ is the closure of the image of $\varphi$ (as a continuous map) equipped with a structure sheaf.

Without the assumption of [Corollary 12](#cor12){: data-lid="k2yoc" }, this does not happen.

::: Example 13
Define a scheme $X$ by

$$X=\coprod_{k\geq 1} \Spec \mathbb{K}[\epsilon]/(\epsilon^k)$$

and let $Y=\Spec \mathbb{K}[\x]$. We can define a scheme morphism $X \rightarrow Y$ by $\x\mapsto \epsilon$ on each component of $X$. By [Example 11](#ex11){: data-lid="f2733" }, the image of $X \rightarrow Y$ (as a continuous map) is the single point $0\in \mathbb{A}^1$. 

However, the scheme-theoretic image of the scheme morphism $\varphi:X \rightarrow Y$ is not $0$. To see this, consider the morphism $\varphi^\sharp:\mathcal{O}_Y \rightarrow \varphi_\ast \mathcal{O}_X$ between structure sheaves. For an element $f$ of $\mathcal{O}_Y$ to satisfy $\varphi^\sharp(f)=0$, the order-$k$ approximation of $f$ must be $0$ for every $k$, so necessarily $f=0$. That is, $\mathcal{I}_{Z/Y}$ must be $0$, and hence the scheme-theoretic image of $\varphi$ is all of $Y$.
:::

## Reduced Scheme Structure on a Closed Set

At the beginning of this post, we were able to define two structure sheaves on any closed set $Z(\mathfrak{a})$ of an affine scheme $\Spec A$, namely $(\Spec\pi)_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$ and $\iota^{-1} \mathcal{O}_{\Spec A}$. Of these, we decided to regard $(\Spec\pi)_\ast \mathcal{O}_{\Spec A/ \mathfrak{a}}$ as the correct scheme structure on $Z(\mathfrak{a})$. We now turn to $\iota^{-1} \mathcal{O}_{\Spec A}$.

More generally, consider an arbitrary scheme $Y$ and a closed subset $X$ of $Y$. For any affine open subset $\Spec B$ of $Y$, the closed subset $X\cap \Spec B$ of $\Spec B$ can be written in the form $Z(\mathfrak{b})$ for a radical ideal $\mathfrak{b}$ of $B$, by [§The Spectrum, ⁋Theorem 15](/en/math/scheme_theory/spectrums#thm15){: data-lid="trt0q" }. Moreover, $\mathfrak{b}$ is by definition the largest of the ideals $\mathfrak{b}'$ of $B$ such that $X\cap \Spec B= Z(\mathfrak{b}')$, so by [Lemma 9](#lem9){: data-lid="0ly4e" } it defines the smallest closed subscheme structure that can be given to $X\cap \Spec B$. Also, since the radical commutes with localization ($\sqrt{\mathfrak{b}}B_f=\sqrt{\mathfrak{b}B_f}$), these ideals satisfy the condition of [Proposition 6](#prop6){: data-lid="0brbv" }, and the resulting closed subschemes therefore glue into a single closed subscheme.

::: Definition 14
For an arbitrary closed subset $X$ of a scheme $Y$, the scheme structure on $X$ defined above is called the *reduced scheme structure*, and $X$ equipped with it is written $X^\red$. 
:::

In particular, when $X=Y$, writing $\Spec B=Z(0)$ for any affine open subset $\Spec B$ gives $\mathfrak{b}=\mathfrak{N}(B)$, and $B/\mathfrak{N}(B)$ is a reduced ring. Meanwhile, the sheaf morphism

$$\iota^{-1}\mathcal{O}_{\Spec A} \rightarrow (\Spec\pi\vert^{Z(\mathfrak{a})})_\ast \mathcal{O}_{\Spec A/\mathfrak{a}}$$

examined above is the canonical sheaf morphism induced by restriction, that is, by the adjunction $\iota^{-1}\dashv \iota_\ast$. It should not be confused with the scheme morphism given by [Lemma 9](#lem9){: data-lid="m2j7c" }, because $(Z(\mathfrak{a}),\iota^{-1}\mathcal{O}_{\Spec A})$ is generally not a scheme. For example, if $A=\mathbb{K}[\x]$ and $\mathfrak{a}=(\x)$, then $Z(\mathfrak{a})$ is a single point with stalk $\mathbb{K}[\x]_{(\x)}$. Since the ring of global sections of a one-point affine scheme must have only one prime ideal, this locally ringed space is not isomorphic to any scheme. The canonical morphism actually given by [Lemma 9](#lem9){: data-lid="w3o0x" } is the one from the reduced structure defined by the radical of $\mathfrak{a}$ to the given structure, that is, $\Spec (A/\sqrt{\mathfrak{a}}) \rightarrow \Spec (A/\mathfrak{a})$.

---
**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).

---
