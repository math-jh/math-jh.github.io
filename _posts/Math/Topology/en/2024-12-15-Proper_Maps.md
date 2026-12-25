---
title: "Proper Maps"
description: "We define proper maps and universally closed maps and discuss how they relate to compactness. For continuous injections, we prove the equivalence of being universally closed, being closed, and being a homeomorphism onto a closed image, and we examine how universally closed maps behave with respect to subsets and coverings."
excerpt: "Proper maps as universally closed maps, and their relation to compactness"

categories: [Math / Topology]
permalink: /en/math/topology/proper_maps
sidebar: 
    nav: "topology-en"

date: 2024-12-15
weight: 19
translated_at: 2026-06-03T10:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-11T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Universally Closed Maps

In general, even if continuous functions $f_1:X_1 \rightarrow Y_1$ and $f_2: X_2 \rightarrow Y_2$ are closed, their product $f_1\times f_2: X_1\times X_2 \rightarrow Y_1\times Y_2$ need not be closed.

::: Definition 1
A continuous function $f:X \rightarrow Y$ is *universally closed* if $f\times\id_Z: X\times Z \rightarrow Y\times Z$ is closed for every topological space $Z$.
:::

Taking $Z=\{\ast\}$ shows that every universally closed map is closed. The converse fails in general, but we do have the following.

::: Proposition 2
For a continuous injection $f:X \rightarrow Y$, the following are equivalent.

1. $f$ is universally closed.
2. $f$ is closed.
3. $f$ is a homeomorphism between $X$ and $f(X)$, and $f(X)$ is a closed subset of $Y$.
:::
::: Proof
By the argument above, the first condition clearly implies the second. For the next implication, since $f$ is injective, its canonical decomposition shows that $f$ is a homeomorphism between $X$ and $f(X)$. ([§Open Mappings and Closed Mappings, ⁋Proposition 5](/en/math/topology/open_mappings_and_closed_mappings#prop5){: data-lid="4tdgb" }) Finally, suppose the third condition holds. For any $Z$, the map $f\times\id_Z$ is a homeomorphism from $X\times Z$ onto $f(X)\times Z$, which is closed in $Y\times Z$, and the desired result follows.
:::

In general, however, we have to check directly whether a function $f$ is universally closed. The second part of the following proposition shows that this can be done on the target $Y$.

::: Proposition 3
Let $f:X \rightarrow Y$ be a continuous function. Then the following hold.

1. If $f$ is universally closed, then for any subset $A$ of $Y$, the restriction $f\vert_{f^{-1}(A)}: f^{-1}(A) \rightarrow A$ is also universally closed.
2. Let $(A_i)_{i\in I}$ be a covering of $Y$ such that either (1) it is a locally finite closed covering, or (2) $(\interior A_i)_{i\in I}$ is an open covering of $Y$. If each $f\vert_{f^{-1}(A_i)}$ is universally closed, then so is $f$.
:::
::: Proof
For the first part, let $Z$ be an arbitrary topological space. Then for any subset $A$ of $Y$, we have

$$(f\vert_{f^{-1}(A)})\times \id_Z=(f\times\id_Z)\vert_{(f\times\id_Z)^{-1}(A\times Z)}$$

Since $f$ is universally closed, $f\times\id_Z$ is closed, and therefore $(f\times\id_Z)\vert_{(f\times\id_Z)^{-1}(A\times Z)}$ is also closed.

We now show the second part. If $(A_i)$ satisfies the given condition, then so does $(A_i\times Z)$. If the $f\vert_{f^{-1}(A_i)}$ are universally closed, then the functions

$$(f\times\id_Z)\vert_{(f\times\id_Z)^{-1}(A_i\times Z)}$$

are closed, and hence so is $f\times\id_Z$. ([§Open Mappings and Closed Mappings, ⁋Proposition 3](/en/math/topology/open_mappings_and_closed_mappings#prop3){: data-lid="zmwt8" })
:::

Universally closed maps also behave as follows under composition.

::: Proposition 4
For continuous functions $f:X \rightarrow Y$ and $g:Y \rightarrow Z$, the following hold.

1. If $f,g$ are both universally closed, then so is $g\circ f$.
2. If $g\circ f$ is universally closed and $f$ is surjective, then $g$ is universally closed.
3. If $g\circ f$ is universally closed and $g$ is injective, then $f$ is universally closed.
4. If $g\circ f$ is universally closed and $Y$ is Hausdorff, then $f$ is universally closed.
:::
::: Proof
The first three results are all immediate from the identity

$$(g\circ f)\times\id_Z=(g\times\id_Z)\circ(f\times\id_Z)$$

and the results of [§Open Mappings and Closed Mappings, ⁋Proposition 2](/en/math/topology/open_mappings_and_closed_mappings#prop2){: data-lid="8w1s5" }.

For the last result, define $\Gamma_f: X \rightarrow X\times Y$ and $\Gamma_g: Y \rightarrow Z\times Y$ by

$$\Gamma_f(x)=(x,f(x)),\qquad \Gamma_g(y)=(g(y), y)$$

Then one easily verifies the identity

$$((g\circ f)\times\id_Y)\circ\Gamma_f=\Gamma_g\circ f$$

Here $\Gamma_f$ and $\Gamma_g$ are homeomorphisms from $X, Y$ onto the graphs of $f,g$, respectively. ([§Product Spaces, ⁋Corollary 4](/en/math/topology/product_spaces#cor4){: data-lid="yfq31" }) Moreover, since $Y$ is Hausdorff, $\graph(f)\subseteq X\times Y$ is closed. ([§Hausdorff Spaces, ⁋Corollary 7](/en/math/topology/Hausdorff_spaces#cor7){: data-lid="arfjs" }) Hence $\Gamma_f$ is universally closed by [Proposition 2](#prop2){: data-lid="kxh1k" }. It is also not hard to show that a product of universally closed maps is universally closed. Combining this with [Proposition 4](#prop4){: data-lid="y1x71" }, we find that $(g\circ f)\times\id_Y$ is universally closed. Therefore the right-hand side $\Gamma_g\circ f$ of the identity above is also universally closed, and since $\Gamma_g$ is injective, $f$ is universally closed.
:::

## Compactness and Universally Closed Maps

So far it is not apparent what this definition has to do with compactness, and in this section we examine the relationship. We first need to say a little about filters, in order to use [§Compactness and Convergence of Filters, ⁋Lemma 18](/en/math/topology/filter_convergence#lem18){: data-lid="p9ofq" }.

Let $\mathcal{F}$ be an arbitrary filter on an arbitrary topological space $X$. Adjoin a point to $X$ to form the set $X'=X\cup \{\ast_X\}$, and consider the filter

$$\mathcal{F}'=\{F\cup\{\ast_X\}\mid F\in \mathcal{F}\}$$

on it. Set $\mathcal{N}(x)=\uparrow\{x\}$ for every $x\in X'$ other than $\ast_X$, and set $\mathcal{N}(\ast_X)=\mathcal{F}'$. These satisfy all four conditions of [§Open Sets, ⁋Proposition 6](/en/math/topology/open_sets#prop6){: data-lid="vqd5h" }, and thus define a topology on $X'$. In the resulting space $X'$, the point $\ast_X$ lies in the closure of $X$, and clearly $\mathcal{F}=\mathcal{F}'\vert_X=\mathcal{N}(\ast_X)\vert_X$.

We can now prove the following lemma.

::: Lemma 5
Let $X$ be a topological space for which $f: X \rightarrow \{\ast\}$ is universally closed. Then $X$ is compact.
:::
::: Proof
Given an arbitrary filter $\mathcal{F}$ on $X$, let $X'$ be the space constructed above. Define a subset $\Delta$ of $X\times X'$ by

$$\Delta=\{(x,x)\mid x\in X\}$$

and consider its closure $\cl\Delta$. Since $f$ is universally closed, the image of $\cl\Delta$ under $f\times\id_{X'}:X\times X'\rightarrow \{\ast\}\times X'\cong X'$ is closed. This image contains $X$, and $\ast_X$ lies in the closure of $X$, so there exists some $x\in X$ such that $(x,\ast_X)\in \cl\Delta$. Then $x$ is a cluster point of $\mathcal{F}$, and therefore, if we consider an ultrafilter containing $\mathcal{F}$, then $x$ is a limit point of that ultrafilter.
:::

The converse of this lemma also holds. More generally, we have the following.

::: Theorem 6
For a continuous function $f:X \rightarrow Y$, the following are equivalent.

1. $f$ is universally closed.
2. $f$ is closed, and for each $y\in Y$, $f^{-1}(y)$ is compact.
:::
::: Proof
If the first condition holds, then $f\vert_{f^{-1}(y)}$ is universally closed for any $y\in Y$, so $f^{-1}(y)$ is compact by the preceding lemma. To show the converse, let $Z$ be a topological space, let $C\subseteq X\times Z$ be closed, and let $(y,z)\not\in(f\times\id_Z)(C)$. For each $x\in f^{-1}(y)$ we have $(x,z)\not\in C$, so there exist an open neighborhood $U_x$ of $x$ and an open neighborhood $V_x$ of $z$ such that $(U_x\times V_x)\cap C=\emptyset$. Since $f^{-1}(y)$ is compact, finitely many of these, $U_{x_1},\ldots,U_{x_n}$, cover $f^{-1}(y)$. Setting $U=\bigcup_k U_{x_k}$ and $V=\bigcap_k V_{x_k}$, we have $f^{-1}(y)\subseteq U$ and $(U\times V)\cap C=\emptyset$. Since $f$ is closed, $W=Y\setminus f(X\setminus U)$ is an open neighborhood of $y$, and since $f(x')\in W$ implies $x'\in U$, we have $(W\times V)\cap(f\times\id_Z)(C)=\emptyset$. Therefore $(f\times\id_Z)(C)$ is closed.
:::

Thus we could also have defined a compact space by requiring that $f:X \rightarrow \{\ast\}$ be universally closed. In particular, we obtain the following.

::: Corollary 7
If a continuous function $f:X \rightarrow Y$ is universally closed, then $f^{-1}(C)$ is compact for every compact subset $C\subseteq Y$.
:::
::: Proof
Since $f$ is universally closed, so is $f\vert_{f^{-1}(C)}$. Since $C$ is compact, $C \rightarrow\{\ast\}$ is also universally closed. Therefore the composition $f^{-1}(C) \rightarrow C \rightarrow \{\ast\}$ is universally closed, and $f^{-1}(C)$ is compact.
:::

## Proper Maps

A function $f$ satisfying the conclusion of [Corollary 7](#cor7){: data-lid="6zfsl" } is called a *proper map*. The following proposition shows that the converse of the corollary also holds in a special case.

::: Proposition 8
Let $f:X \rightarrow Y$ be a continuous function between Hausdorff spaces, and assume in addition that $Y$ is locally compact. Then $f$ is universally closed if and only if $f$ is proper.
:::
::: Proof
As noted above, a universally closed $f$ is proper by [Corollary 7](#cor7){: data-lid="dv3da" }.

The heart of the proposition is therefore the converse. Since $Y$ is locally compact, it has an open covering $(U_i)$ by open sets each contained in some compact set. Then the $f^{-1}(\cl U_i)$ are compact in $X$, and each $f\vert_{f^{-1}(\cl U_i)}$ is universally closed. The desired result now follows from [Proposition 3](#prop3){: data-lid="d16fe" }.
:::

In particular, applying this to the one-point compactification discussed earlier yields the following result.

::: Corollary 9
Let $X_1,X_2$ be locally compact Hausdorff spaces with one-point compactifications $\overline{X}_i=X_i\cup \{\ast_i\}$. Then $f:X_1 \rightarrow X_2$ is universally closed if and only if the map $\overline{f}:\overline{X}_1 \rightarrow \overline{X}_2$ defined by

$$\overline{f}(x)=\begin{cases}\ast_2&\text{if $x=\ast_1$}\\f(x)&\text{otherwise}\end{cases}$$

is continuous.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
