---
title: "Quasi-Projective Varieties"
description: "We introduce quasi-projective varieties, defined as open subsets of projective varieties, and show that all affine and projective varieties are quasi-projective. We also define regular functions and regular maps and examine their properties."
excerpt: "Definition of quasi-projective varieties, regular functions, and regular maps"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/quasi_projective_varieties
sidebar: 
    nav: "algebraic_varieties-en"

date: 2026-03-15
weight: 3
translated_at: 2026-08-18T19:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-23T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Affine Varieties](/en/math/algebraic_varieties/affine_varieties){: data-lid="f9iao" } and [§Projective Varieties](/en/math/algebraic_varieties/projective_varieties){: data-lid="xx9id" }, we examined geometric objects defined as subsets of affine space and projective space, respectively. However, the most natural objects in algebraic geometry belong to a larger class containing both. In this post, we define *quasi-projective varieties* and show that they include both affine and projective varieties. We also define morphisms between quasi-projective varieties and show that they agree with the existing notions.

## Definition of Quasi-projective Variety

Open subsets of projective space are natural geometric objects. For instance, the standard open set $U_0$ obtained by removing the line $\x_0=0$ from $\mathbb{P}^2$ is not a projective variety, but it is still an object defined by polynomials, and is in fact an affine variety.

::: Definition 1
An open subset $X \subseteq Y$ of a projective variety $Y \subseteq \mathbb{P}^n$ is called a *quasi-projective variety*.
:::

Of course, $X$ inherits the topology of $Y$, and this topology is also called the *Zariski topology*. It is obvious from the definition that every projective variety is quasi-projective. Our first proposition is that every affine variety is quasi-projective as well.

::: Proposition 2
Any affine variety is a quasi-projective variety.
:::
::: Proof
Let $X\subseteq \mathbb{A}^n$ be an arbitrary affine variety. We already know the embedding

$$i:\mathbb{A}^n\rightarrow \mathbb{P}^n;\qquad (x_1,\ldots, x_n)\mapsto [1:x_1:\cdots:x_n]$$

from [§Projective Varieties, ⁋Proposition 9](/en/math/algebraic_varieties/projective_varieties#prop9){: data-lid="faji3" }. Consider the image $i(X)$ of $X$ in $\mathbb{P}^n$ and its closure $\overline{i(X)}$ in $\mathbb{P}^n$. Then $\overline{i(X)}$ is a projective variety, and since

$$i(X)=\overline{i(X)}\cap U_0$$

$i(X)$ is an open subset of it. This completes the proof.
:::

From the proof above, one easily sees that the Zariski topology on an affine variety regarded as a quasi-projective variety coincides with the Zariski topology defined earlier, and the same holds for projective varieties.

In both the affine and projective cases, an open subset of a given variety more often than not failed to be an affine or projective variety. Quasi-projective varieties form a much broader class, and the following holds.

::: Proposition 3
An open subset of a quasi-projective variety $X$ is a quasi-projective variety. Also, an irreducible closed subset of $X$ is a quasi-projective variety.
:::
::: Proof
Suppose $X$ is an open subset of a projective variety $Y\subseteq \mathbb{P}^n$. Any open subset of $X$ is also an open subset of $Y$, so it is obviously a quasi-projective variety. Thus it suffices to show that any irreducible closed subset of $X$ is quasi-projective. To this end, write

$$X=Y\cap U,\qquad \text{$U$ open in $\mathbb{P}^n$}$$

and let $Z$ be an arbitrary irreducible closed subset of $X$. Since $Z$ is irreducible, its closure $\overline{Z}$ in $\mathbb{P}^n$ is also an irreducible closed set. Moreover, since $Z\subseteq X\subseteq Y$ and $Y$ is closed in $\mathbb{P}^n$, we have $\overline{Z}\subseteq Y$, and therefore $\overline{Z}$ is itself a projective variety. On the other hand, since $Z$ is closed in $X$, there is a closed subset $C$ of $\mathbb{P}^n$ such that $Z=X\cap C$. Then from $Z\subseteq X\cap \overline{Z}\subseteq X\cap C=Z$ we obtain

$$Z=X\cap \overline{Z}=(Y\cap U)\cap \overline{Z}=\overline{Z}\cap U$$

Hence $Z$ is an open subset of the projective variety $\overline{Z}$.
:::

## Regular Functions and Regular Maps

From now on, unless stated otherwise, a variety always means a quasi-projective variety. Our geometric intuition is that every point of a variety $X$ has an affine open neighborhood. Since we have already proved this in the affine and projective cases, we need only extend it to the quasi-projective case.

::: Proposition 4
For any variety $X$ and any $x\in X$, there exists an open covering of $X$ consisting of affine varieties.
:::
::: Proof
Since $X$ is quasi-projective, there exists a projective variety $Y\subseteq \mathbb{P}^n$ such that $X$ is an open subset of $Y$. Using the standard affine charts, we can cover $X$ by the sets $X\cap U_i$, and each $X\cap U_i$ is an open subset of the affine variety $Y\cap U_i$. ([§Projective Varieties, ⁋Proposition 10](/en/math/algebraic_varieties/projective_varieties#prop10){: data-lid="kccmw" }) By [§Affine Varieties, ⁋Proposition 6](/en/math/algebraic_varieties/affine_varieties#prop6){: data-lid="035xy" }, any open subset of an affine variety can be covered by principal open sets, and these are affine by [§Affine Varieties, ⁋Proposition 7](/en/math/algebraic_varieties/affine_varieties#prop7){: data-lid="71pyk" }, which completes the proof.
:::

The above proposition allows us to make the following definition.

::: Definition 5
A function $f: X \rightarrow \mathbb{K}$ on a quasi-projective variety $X$ is called *regular* if there exists an open affine cover $\{U_i\}$ of $X$ such that for each $i$, the restriction

$$f\vert_{U_i}:U_i\rightarrow\mathbb{K}$$

is an element of the coordinate ring $\mathbb{K}[U_i]$ of the affine variety $U_i$. The sheaf of all regular functions on $X$ is denoted $\mathcal{O}_X$, or more simply $\mathcal{O}$. ([\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="wwznu" })
:::

The following are examples of regular functions.

::: Example 6
Let us look at some regular functions.

1. For an affine variety $X$, we have $\mathcal{O}(X) = \mathbb{K}[X]$. In [Definition 5](#def5){: data-lid="7f7h7" }, we can take $X$ itself as an open affine cover, so $\mathbb{K}[X]\subseteq \mathcal{O}(X)$. The reverse inclusion says that a function that can be written as a rational expression near each point is again an element of the coordinate ring, which is exactly the equivalence of [§Affine Varieties, ⁋Definition 11](/en/math/algebraic_varieties/affine_varieties#def11){: data-lid="aypyx" } and [§Affine Varieties, ⁋Definition 14](/en/math/algebraic_varieties/affine_varieties#def14){: data-lid="czvav" }.
2. For $\mathbb{P}^n$, we have $\mathcal{O}(\mathbb{P}^n) = \mathbb{K}$. To verify this, consider the standard open cover $U_i = \{x_i \ne 0\}$. In particular, a regular function on $U_0$ is an element of $\mathbb{K}[\x_1/\x_0, \ldots, \x_n/\x_0]$, and a regular function on $U_1$ is an element of $\mathbb{K}[\x_0/\x_1, \x_2/\x_1, \ldots, \x_n/\x_1]$. Thus, if a function $f$ is regular on all of $\mathbb{P}^n$, then it is a polynomial in the $\mathrm{s}_i=\x_i/\x_0$ on $U_0$, and a polynomial in the $\mathrm{t}_i=\x_i/\x_1$ on $U_1$. On $U_0\cap U_1$, these coordinate functions satisfy
    
    $$\mathrm{t}_0=\frac{1}{\mathrm{s}_1},\qquad \mathrm{t}_j=\frac{\mathrm{s}_j}{\mathrm{s}_1}\quad (j=2,\ldots, n)$$

    Therefore, if

    $$f\vert_{U_0}=p(\mathrm{s}_1, \ldots, \mathrm{s}_n),\qquad f\vert_{U_1}=q(\mathrm{t}_0,\mathrm{t}_2,\ldots, \mathrm{t}_n)$$

    then, since these must define the same function on $U_0\cap U_1$, the above equations give

    $$p(\mathrm{s}_1,\ldots, \mathrm{s}_n)=q\left(\frac{1}{\mathrm{s}_1},\frac{\mathrm{s}_2}{\mathrm{s}_1}, \ldots,\frac{\mathrm{s}_n}{\mathrm{s}_1}\right)$$

    For the right-hand side to be a polynomial, the $\mathrm{s}_1$ in the denominators must disappear, which forces $q$ to be constant. Hence both $p$ and $q$ are constant functions. Applying the same argument to all pairs of charts $U_i,U_j$ yields the desired result.
:::

We now define morphisms between varieties, that is, regular maps. There are several ways to do this. For now, we always assume that a variety comes with a projective space containing it, and since we have already defined morphisms between projective varieties, we can use the same definition here. ([§Projective Varieties, ⁋Definition 15](/en/math/algebraic_varieties/projective_varieties#def15){: data-lid="suj19" })

::: Definition 7
A function $\varphi:X \rightarrow Y$ between two varieties $X \subseteq \mathbb{P}^n$ and $Y \subseteq \mathbb{P}^m$ is called a *morphism* (or *regular map*) if for every $x\in X$ there exist an open neighborhood $U \subseteq X$ of $x$ and homogeneous polynomials $F_0, \ldots, F_m$ of the same degree such that

$$\varphi(q) = [F_0(q) : \cdots : F_m(q)] \in \mathbb{P}^m$$

for all $q \in U$.
:::

So far, whenever we discussed varieties, we assumed an embedding into affine or projective space, and the above definition continues in this vein. This allows us to do concrete computations, but the definition can hardly be called intrinsic. The following proposition shows that it has a natural interpretation in terms of regular functions.

::: Proposition 8
A continuous map $\varphi: X \rightarrow Y$ is a morphism if and only if for every affine open subset $V$ of $Y$ and every regular function $f \in \mathcal{O}_Y(V)$, the composition $f \circ \varphi: \varphi^{-1}(V) \rightarrow \mathbb{K}$ is a regular function.
:::

The key point of the proof is that a morphism is locally given by homogeneous polynomials, and that a regular function on $Y$ can be written (via dehomogenization) in the form $F/G$ for homogeneous polynomials $F,G$ of the same degree $d$, so their composition must also be a regular function. Using this, we can show the following.

::: Proposition 9
The regular maps between affine varieties are exactly the regular maps between them when they are regarded as quasi-projective varieties.
:::

This is essentially a consequence of [§Affine Varieties, ⁋Definition 15](/en/math/algebraic_varieties/affine_varieties#def15){: data-lid="dgen6" }.

## Properties of Regular Maps

::: Proposition 10
A regular map $\varphi: X \rightarrow Y$ is continuous.
:::

::: Proof
Let $C \subseteq Y$ be a closed set. Then there exist homogeneous polynomials $G_1, \ldots, G_r$ in $\mathbb{K}[\x_0, \ldots, \x_m]$ such that $C = Y \cap Z(G_1, \ldots, G_r)$, and since the image of $\varphi$ is contained in $Y$, we have $\varphi^{-1}(C) = \varphi^{-1}(Z(G_1, \ldots, G_r))$.

For any $x \in X$, choose an open neighborhood $U \subseteq X$ and homogeneous polynomials $F_0, \ldots, F_m$ of the same degree as in [Definition 7](#def7){: data-lid="f48kz" }. Since $\varphi = [F_0 : \cdots : F_m]$ on $U$, we have

$$\varphi^{-1}(C) \cap U = \{q \in U \mid G_1(F_0(q), \ldots, F_m(q)) = \cdots = G_r(F_0(q), \ldots, F_m(q)) = 0\}$$

Each $G_k(F_0, \ldots, F_m)$ is again a homogeneous polynomial in $\x_0, \ldots, \x_n$, so the right-hand side is the intersection of $U$ with a closed subset of $\mathbb{P}^n$. That is, $\varphi^{-1}(C) \cap U$ is closed in $U$, and since such sets $U$ cover $X$, $\varphi^{-1}(C)$ is closed in $X$.
:::

::: Proposition 11
The composition of regular maps is a regular map. The identity map is a regular map.
:::

::: Proof
Let $\varphi: X \rightarrow Y$ and $\psi: Y \rightarrow Z$ be regular maps. If $W \subseteq Z$ is an open set and $f \in \mathcal{O}(W)$, then since $\psi$ is regular, $f \circ \psi \in \mathcal{O}(\psi^{-1}(W))$. Now since $\varphi$ is regular, $(f \circ \psi) \circ \varphi \in \mathcal{O}(\varphi^{-1}(\psi^{-1}(W)))$. That is,

$$f \circ (\psi \circ \varphi) \in \mathcal{O}((\psi \circ \varphi)^{-1}(W))$$

so $\psi \circ \varphi$ is a regular map.

The identity map $\id_X: X \rightarrow X$ is trivially a regular map, since $f \circ \id_X = f$.
:::

Thus quasi-projective varieties and regular maps form a category.

::: Proposition 12
The restriction of a regular map to a closed subset is a regular map. The restriction of a regular map to an open subset is also a regular map.
:::

::: Proof
Let $\varphi: X \rightarrow Y$ be a regular map and let $Z \subseteq Y$ be a closed subset. Consider $\psi = \varphi\vert_{\varphi^{-1}(Z)}: \varphi^{-1}(Z) \rightarrow Z$. Since $\varphi$ is continuous by [Proposition 10](#prop10){: data-lid="zxqcm" }, $\psi$ is also continuous. If $f$ is a regular function on an open subset $V$ of $Z$, then near each point of $V$, $f$ extends to a regular function on an open subset of $Y$. Specifically, choose an affine open subset $W$ of $Y$ containing a given point of $V$. Then $W\cap Z$ is a closed subset of the affine variety $W$, so regular functions on it are restrictions of elements of $\mathbb{K}[W]$ ([Example 6](#ex6){: data-lid="n06eg" }). Since $f$ can be written near that point as a quotient of such functions, it suffices to lift the numerator and denominator to $\mathbb{K}[W]$. Then $f \circ \psi = (f \circ \varphi)\vert_{\varphi^{-1}(Z)}$, and since regularity is a local condition, the regularity of $f \circ \varphi$ on these neighborhoods implies that $f\circ\psi$ is also regular.

The case of an open subset is simpler. If $U \subseteq Y$ is open and $f$ is regular on $V \subseteq U$, then $f \circ \varphi$ is regular on $\varphi^{-1}(V)$.
:::

::: Definition 13
A morphism $\varphi: X \rightarrow Y$ is an *isomorphism* if it has an inverse map $\psi: Y \rightarrow X$ and $\psi$ is also a morphism.
:::

Geometrically, an isomorphism between two varieties means that they are the same. That is, isomorphic varieties cannot be distinguished from the perspective of regular functions.

::: Example 14
We have already examined morphisms between projective varieties and between affine varieties separately, so what is new here are the maps that relate projective and affine varieties. For instance, the canonical surjection

$$\mathbb{A}^{n+1}\setminus\{(0,\ldots, 0)\}\rightarrow \mathbb{P}^n;\qquad (x_0,\ldots, x_n)\mapsto [x_0:\cdots:x_n]$$

is a morphism between quasi-projective varieties. The canonical inclusion

$$\iota_i:\mathbb{A}^n\hookrightarrow \mathbb{P}^n$$

is also a morphism between quasi-projective varieties.
:::

---

**References**

**[Har]** J. Harris, *Algebraic Geometry: A First Course*, Springer, 1992.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.
