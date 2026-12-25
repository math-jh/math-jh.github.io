---
title: "Group Extensions"
description: "We define group extensions and discuss morphisms between extensions, trivial extensions, and semi-direct products of groups. We also explain the category of extensions between two given groups and equivalent conditions for an extension to be trivial."
excerpt: "Group extensions as short exact sequences, and semi-direct products"

categories: [Math / Group Theory]
permalink: /en/math/group_theory/extensions
sidebar: 
    nav: "group_theory-en"

date: 2025-03-29
weight: 2
translated_at: 2026-05-31T09:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-10T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we discuss extensions of groups.

## Group Extensions

::: Definition 1
For two groups $G, F$, an *extension* $\mathcal{E}$ of $G$ by $F$ is a pair

$$\mathcal{E}: F\overset{i}{\hookrightarrow}E\overset{p}{\twoheadrightarrow}G$$

satisfying $\ker p=\im i$.
:::

The example to keep in mind is the pair

$$\mathcal{E}_0: F \rightarrow F\oplus G \rightarrow G$$

which we call the *trivial extension*. In general, the first isomorphism theorem gives

$$G\cong E/\ker p=E/\im i$$

in the above situation, but one must be careful, because this does not imply

$$E\cong (E/i(F))\oplus i(F)$$

In any case, this computation shows that $E$ is an extension of $G$ by $F$ if and only if $E$ has a normal subgroup $F'$ such that $F'$ is isomorphic to $F$ and $E/F'$ is isomorphic to $G$.

For fixed $G$ and $F$, the extensions of $G$ by $F$ form a category, whose morphisms are given as follows.

::: Definition 2
For two extensions $\mathcal{E}_1: F \rightarrow E_1 \rightarrow G$ and $\mathcal{E}_2:F \rightarrow E_2 \rightarrow G$, a *morphism* from $\mathcal{E}_1$ to $\mathcal{E}_2$ is a map $u:E_1 \rightarrow E_2$ making the diagram

{% diagram Math/Group_Theory/Extensions-1.svg width="10.28em" alt="morphism_of_extensions" %}

commute.
:::

If $u:E_1 \rightarrow E_2$ is an isomorphism of groups, then its inverse $u^{-1}: E_2 \rightarrow E_1$ also satisfies the condition of [Definition 2](#def2){: data-lid="72k99" }, and therefore $u$ is an isomorphism of extensions as well.

We now extend the earlier definition of the trivial extension as follows.

::: Definition 3
If an extension $\mathcal{E}:F \rightarrow E \rightarrow G$ of $G$ by $F$ is isomorphic to the extension

$$\mathcal{E}_0:F \rightarrow F\oplus G \rightarrow G$$

then we call it a *trivial extension*.
:::

Then the following holds.

::: Proposition 4
For an extension $\mathcal{E}:F \rightarrow E \rightarrow G$, the following are equivalent.

1. $\mathcal{E}$ is a trivial extension.
2. There exists a retraction $r: E \rightarrow F$.
3. There exists a section $s: G \rightarrow E$ such that $s(G)$ is contained in the centralizer of $i(F)$.
:::

Of course, retractions and sections here are group homomorphisms, not merely functions. ([\[Set Theory\] §Retraction and Section, ⁋Definition 2](/en/math/set_theory/retraction_and_section#def2){: data-lid="2vuvt" })

::: Proof (Proposition 4)
First, assume the first condition and consider the following diagram.

{% diagram Math/Group_Theory/Extensions-2.svg width="12.03em" alt="retraction_and_section" %}

Then we can define the retraction $r:E \rightarrow F$ as $\pr_1\circ u$, and $s:G \rightarrow E$ as $u^{-1}\circ\iota_2$.

Conversely, assume that the second condition holds. Then $(r,p): E \rightarrow F\oplus G$ is an isomorphism between the given extension and $F \rightarrow F\oplus G \rightarrow G$. Similarly, assume the third condition. Since $s(G)$ is contained in the centralizer of $i(F)$, we can construct a morphism from $F\oplus G$ to $E$ that passes through the weak direct product of $F$ and $G$.
:::

If $i(F)$ is contained in the center $Z(E)$ of $E$, then we may ignore the relationship between $s(G)$ and $i(F)$ in the third condition. ([\[Algebraic Structures\] §Group Action, ⁋Definition 12](/en/math/algebraic_structures/group_actions#def12){: data-lid="ibty8" })

::: Definition 5
An extension $\mathcal{E}:F \rightarrow E \rightarrow G$ is called a *central extension* if the image of $F$ in $E$ is contained in the center of $E$.
:::

## Semidirect Products of Groups

Non-trivial extensions exist because, as we saw above, for an arbitrary normal subgroup $N$ of a group $G$, the relation

$$G\cong (G/N)\oplus N$$

does *not* always hold. However, the converse does not always hold either.

::: Definition 6
Let two groups $N,H$ and a group homomorphism $\tau:H \rightarrow \Aut(N)$ be given. The *semi-direct product* $N\rtimes_\tau H$ of $N$ and $H$ with respect to $\tau$ is the set $N\times H$ equipped with the operation

$$(x_1,y_1)(x_2,y_2)=(x_1\tau(y_1)(x_2), y_1y_2)$$
:::

One can show that $N\rtimes_\tau H$ is a group under the above operation. Its identity element is $(e_N, e_H)$, and the inverse of $(x,y)$ is $(\tau(y^{-1})(x^{-1}), y^{-1})$. Moreover, the following holds.

::: Proposition 7
Define two maps $i: N \rightarrow N\rtimes_\tau H$ and $p: N\rtimes_\tau H\rightarrow H$ by

$$i(x)=(x, e_H),\qquad p(x,y)=y$$

Then these maps are group homomorphisms, and the resulting sequence

$$\mathcal{E}_\tau: N \overset{i}{\rightarrow} N\rtimes_\tau H\overset{p}{\rightarrow} H$$

is an extension of $H$ by $N$. Moreover, if we define a map $s: H \rightarrow N\rtimes_\tau H$ by

$$s(y)=(e_N, y)$$

then $s$ is a section of $p$. In particular, if $\tau$ is the trivial homomorphism, then $s(H)$ is contained in the centralizer of $i(N)$, so $\mathcal{E}_\tau$ is a trivial extension by [Proposition 4](#prop4){: data-lid="2fna4" }.
:::

The proof is a straightforward computation.

Now suppose that the groups $N,H$ above are subgroups of a given group $G$. If $N$ is a *normal* subgroup of $G$, then the inner automorphism $\rho_h$ defined by each $h\in H$ is an automorphism of $N$, and this defines $\rho: H \rightarrow \Aut(N)$. ([\[Algebraic Structures\] §Group Action, ⁋Definition 10](/en/math/algebraic_structures/group_actions#def10){: data-lid="mg90k" }) The above proposition then gives the following.

::: Corollary 8
Let $G$ be a group, $N$ a normal subgroup of $G$, and $H$ a subgroup of $G$. If $N\cap H=\{e_G\}$ and $NH=G$, then the group homomorphism defined by

$$N\rtimes_\rho H \rightarrow G;\qquad (x,y)\mapsto xy$$

is an isomorphism.
:::
::: Proof
It suffices to construct an inverse. To do this, for an arbitrary element $g$ of $G$ we must find $x\in N$ and $y\in H$ satisfying $g=xy$. Such $x,y$ exist because $NH=G$, and they are unique because $N\cap H=\{e_G\}$. The rest is a straightforward computation.
:::

In this case we say that $G$ is the (internal) semi-direct product of $N$ and $H$. External and internal semi-direct products differ only in where we start, and the difference is not important.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
