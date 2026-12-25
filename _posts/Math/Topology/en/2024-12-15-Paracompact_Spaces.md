---
title: "Paracompact Spaces and Partitions of Unity"
description: "We define paracompact spaces, prove that paracompact Hausdorff spaces are normal, use the shrinking lemma to show that every open cover of such a space admits a subordinate partition of unity, and apply this to topological manifolds."
excerpt: "Open refinements, normality, the shrinking lemma, partitions of unity, and topological manifolds"

categories: [Math / Topology]
permalink: /en/math/topology/paracompact_spaces
sidebar:
    nav: "topology-en"

date: 2024-12-15
weight: 17

published: false
---

## Bridging Locality and Globality

The objects we wish to study on a topological space often come to us locally first: continuous functions defined near each point, sections obtained locally, constructions carried out on each coordinate patch. To patch such local data into a single global object, we need a device that makes each piece fade smoothly to zero inside its own domain while distributing the values over the whole space without overlap. The standard tool for this is the *partition of unity*, and the natural setting in which it exists is that of paracompact Hausdorff spaces, the subject of this post.

Compactness requires every open cover to have a finite subcover ([§Compact Spaces, ⁋Definition 1](/en/math/topology/compact_spaces#def1){: data-lid="bobvw" }), but most of the spaces we actually deal with are not compact. Paracompactness is a suitable weakening of compactness that asks for local finiteness instead of finiteness, and it lets us recover, locally, many arguments that work for compact spaces. We introduce this notion, show that paracompact Hausdorff spaces are normal, and use this to prove that every open cover admits a subordinate partition of unity.

## Paracompact Spaces

We first give a name to the operation of cutting an open cover into finer pieces, each lying entirely inside some piece of the original cover.

::: Definition 1
Let $(U_i)_{i\in I}$ and $(V_j)_{j\in J}$ be two covers of a topological space $X$. The latter is called a *refinement* of the former if for every $j\in J$ there exists $i\in I$ such that $V_j\subseteq U_i$. A refinement $(V_j)_{j\in J}$ all of whose members are open is called an *open refinement*.
:::

Refinements are much more flexible than subcovers. A subcover merely selects some of the original pieces as they are, whereas a refinement may cut the pieces up freely, as long as each new piece stays inside some original one. Combining this with local finiteness yields a new finiteness condition that can take the place of compactness. Recall that a family $(A_i)_{i\in I}$ is *locally finite* if every point has a neighborhood meeting only finitely many $A_i$. ([§Interior, Closure, and Boundary, ⁋Definition 3](/en/math/topology/other_concepts#def3){: data-lid="w1plj" })

::: Definition 2
A topological space $X$ is *paracompact* if every open cover of $X$ has a locally finite open refinement.
:::

In other words, every open cover must be refined by some locally finite open cover. Compactness requires that every open cover still cover the space after all but finitely many of its members are discarded. Since a cover by finitely many open sets is itself locally finite, paracompactness can be read as relaxing the finiteness required by compactness to finiteness near each point.

::: Proposition 3
Every compact space is paracompact.
:::
::: Proof
Let $X$ be a compact space and $(U_i)_{i\in I}$ an open cover of $X$. By compactness there exists a finite $J\subseteq I$ such that $(U_j)_{j\in J}$ still covers $X$. ([§Compact Spaces, ⁋Definition 1](/en/math/topology/compact_spaces#def1){: data-lid="f89sl" }) This finite subcover is an open refinement of the original cover, and a finite family is always locally finite ([§Interior, Closure, and Boundary, ⁋Definition 3](/en/math/topology/other_concepts#def3){: data-lid="lfvtq" }), so it is a locally finite open refinement of $(U_i)_{i\in I}$. Therefore $X$ is paracompact.
:::

To see that paracompactness is genuinely broader than compactness, we must look at noncompact spaces. The following is the typical case: even in Euclidean space, which has no finiteness at all, a locally finite refinement can be constructed explicitly.

::: Example 4
Euclidean space $\mathbb{R}^n$ is paracompact. Being unbounded, $\mathbb{R}^n$ is not compact, but we can obtain a locally finite refinement by exhausting the space with open balls of increasing radius centered at the origin.

Let $\mathcal{U}=(U_i)_{i\in I}$ be an arbitrary open cover. For each integer $k\geq 1$, let $B_k=\{x:\lVert x\rVert<k\}$ be the open ball of radius $k$, and set $B_0=B_{-1}=\emptyset$ by convention. Then the shells

$$A_k=\cl(B_k)\setminus B_{k-1}=\{x: k-1\leq\lVert x\rVert\leq k\}$$

are closed bounded subsets of $\mathbb{R}^n$ and hence compact by the Heine–Borel theorem, and their union is all of $\mathbb{R}^n$. Meanwhile,

$$O_k=B_{k+1}\setminus\cl(B_{k-2})$$

is an open set satisfying $A_k\subseteq O_k$. Here $O_k=\{x: k-2<\lVert x\rVert<k+1\}$ for $k\geq 3$, while for $k=1,2$ we have $B_{k-2}=\emptyset$, hence $\cl(B_{k-2})=\emptyset$ and $O_k=B_{k+1}$.

Now consider, for each $k$, the compact set $A_k$. Each $x\in A_k$ belongs to some $U_{i}$, so $x\in U_i\cap O_k$, and these open sets cover $A_k$. Since $A_k$ is compact, finitely many $i$ suffice, that is, there is a finite set $F_k\subseteq I$ such that $(U_i\cap O_k)_{i\in F_k}$ covers $A_k$. ([§Compact Spaces, ⁋Proposition 2](/en/math/topology/compact_spaces#prop2){: data-lid="qfxl6" }) Collecting these over all $k\geq 1$, we consider the family

$$\mathcal{V}=(U_i\cap O_k)_{k\geq 1,i\in F_k}$$

Each member is an open set contained in some $U_i$, so $\mathcal{V}$ is an open refinement of $\mathcal{U}$, and it covers $\mathbb{R}^n$ because the $A_k$ do. Finally, we check that $\mathcal{V}$ is locally finite. Given a point $x$, put $r=\lVert x\rVert$. The neighborhood $B_{r+1}=\{y:\lVert y\rVert<r+1\}$ meets $O_k$ only when $k-2<r+1$, that is, $k<r+3$, so it meets $O_k$ for only finitely many $k$. Each $k$ contributes only finitely many members to $\mathcal{V}$ ($\lvert F_k\rvert$ of them), so $B_{r+1}$ meets only finitely many members of $\mathcal{V}$. Therefore $\mathcal{V}$ is a locally finite open refinement, and $\mathbb{R}^n$ is paracompact.
:::

All that this argument uses about $\mathbb{R}^n$ is that the $B_k$ are open, that $\cl(B_k)$ is compact and contained in $B_{k+1}$, and that the union of the $B_k$ is $\mathbb{R}^n$. If an LCH space $X$ is the union of countably many compact subsets $K_1,K_2,\ldots$, then such open sets can be found in $X$ as well. By [§Locally Compact Spaces and One-Point Compactification, ⁋Proposition 2](/en/math/topology/locally_compact_spaces#prop2){: data-lid="vzl37" }, every point of $X$ has an open neighborhood with compact closure. Let $G_0=\emptyset$, and given $G_{k-1}$, cover the compact set $K_k\cup\cl(G_{k-1})$ by finitely many open sets with compact closure and let $G_k$ be their union. Then $\cl(G_k)$ is compact, being a finite union of compact sets, and $\cl(G_{k-1})\subseteq G_k$. Since $K_k\subseteq G_k$, the union of the $G_k$ is $X$. Replacing $B_k$ by $G_k$ in [Example 4](#ex4){: data-lid="1vwft" }, we conclude that $X$ is paracompact. Local finiteness follows in the same way, because if $x\in G_j$, then $G_j$ does not meet $O_k$ for $k\geq j+2$.

In particular, every second countable LCH space is paracompact. Indeed, by [§Compactness and Convergence of Filters, ⁋Proposition 12](/en/math/topology/filter_convergence#prop12){: data-lid="6ex13" }, such a space is covered by countably many open sets with compact closure, and is therefore a union of countably many compact subsets. This underlies the paracompactness of topological manifolds, which we discuss later.

## Normality of Paracompact Hausdorff Spaces

The power of paracompactness emerges only when it is combined with the Hausdorff condition. Compact Hausdorff spaces are normal ([§Compact Spaces, ⁋Proposition 7](/en/math/topology/compact_spaces#prop7){: data-lid="xjz82" }), and the goal of this section is to show that the same is true of paracompact Hausdorff spaces. Once we have normality, Urysohn's lemma provides an abundance of continuous functions, and these are the key ingredient in constructing partitions of unity. ([§Urysohn's Lemma and Tietze Extension Theorem, ⁋Theorem 2](/en/math/topology/urysohn_and_tietze#thm2))

The proof repeatedly uses the following property: for a locally finite family, the closure of the union equals the union of the closures, so taking closures commutes even with infinite unions.

::: Lemma 5
Let $(A_i)_{i\in I}$ be a locally finite family of subsets of a topological space $X$. Then

$$\cl\Bigl(\bigcup_{i\in I} A_i\Bigr)=\bigcup_{i\in I}\cl(A_i)$$

holds.
:::
::: Proof
For each $i$, since $A_i\subseteq\bigcup_j A_j$, we have $\cl(A_i)\subseteq\cl(\bigcup_j A_j)$, and therefore $\bigcup_i\cl(A_i)\subseteq\cl(\bigcup_j A_j)$.

For the reverse inclusion, it suffices to show that $\bigcup_i\cl(A_i)$ is closed, for then the closure of $\bigcup_i A_i\subseteq\bigcup_i\cl(A_i)$ is also contained in $\bigcup_i\cl(A_i)$. We first observe that the family $(\cl(A_i))_{i\in I}$ is locally finite. Any point $x$ has a neighborhood $V$ such that $V\cap A_i\neq\emptyset$ for only finitely many $i$, and we may take $V$ to be open. Then whenever $V\cap\cl(A_i)\neq\emptyset$, the set $V$ is a neighborhood of a point of $\cl(A_i)$, so $V\cap A_i\neq\emptyset$. Therefore $V$ meets only finitely many of the $\cl(A_i)$, and $(\cl(A_i))_{i\in I}$ is locally finite as well. Since this is a locally finite family of closed sets, its union $\bigcup_i\cl(A_i)$ is closed. ([§Interior, Closure, and Boundary, ⁋Proposition 4](/en/math/topology/other_concepts#prop4){: data-lid="8ddoq" })
:::

We first show that a paracompact Hausdorff space is regular. The argument runs as follows. To separate a point from a closed set, we use the Hausdorff property to find, for each point of the closed set, an open neighborhood whose closure does not contain the given point. These neighborhoods, together with the complement of the closed set, form an open cover. By paracompactness it has a locally finite refinement, whose closures we then control using [Lemma 5](#lem5){: data-lid="e932f" }.

::: Proposition 6
Every paracompact Hausdorff space is regular. ([§Hausdorff Spaces, ⁋Definition 3](/en/math/topology/Hausdorff_spaces#def3){: data-lid="pmsb1" })
:::
::: Proof
Let $X$ be a paracompact Hausdorff space, let $a\in X$, and let $B\subseteq X$ be a closed set not containing $a$. For each $b\in B$ we have $a\neq b$, so since $X$ is Hausdorff there exist disjoint open sets $P_b\ni a$ and $U_b\ni b$. Since $U_b\subseteq X\setminus P_b$ and $X\setminus P_b$ is closed, we have $\cl(U_b)\subseteq X\setminus P_b$, and in particular $a\notin\cl(U_b)$.

Adding the open set $X\setminus B$ to the family $(U_b)_{b\in B}$ yields an open cover of $X$. Since $X$ is paracompact, this cover has a locally finite open refinement $\mathcal{C}$. Let $\mathcal{D}=\{C\in\mathcal{C}\mid C\cap B\neq\emptyset\}$ consist of the members of $\mathcal{C}$ that meet $B$. Since $\mathcal{C}$ is a refinement, each $C$ in $\mathcal{D}$ is contained in $X\setminus B$ or in some $U_b$. As $C$ meets $B$, the former is impossible, so $C$ is contained in some $U_b$ and thus $a\notin\cl(C)$. Moreover, each point of $B$ lies in some member of $\mathcal{C}$, and that member meets $B$ and so belongs to $\mathcal{D}$. Thus $\mathcal{D}$ covers $B$.

Let $V=\bigcup\mathcal{D}$, an open set containing $B$. As a subfamily of the locally finite family $\mathcal{C}$, the family $\mathcal{D}$ is locally finite, so $\cl(V)=\bigcup_{C\in\mathcal{D}}\cl(C)$ by [Lemma 5](#lem5){: data-lid="58u70" }. None of the sets $\cl(C)$ contains $a$, so $a\notin\cl(V)$. Then $W=X\setminus\cl(V)$ is an open set containing $a$ and disjoint from $V\supseteq B$. Therefore $a$ and $B$ are separated by neighborhoods, and $X$ is regular.
:::

Running the same argument with a closed set $A$ in place of the point $a$ yields normality. This time we use the regularity just proved, rather than the Hausdorff property, to ensure that the closures of the open sets around the points of $B$ avoid $A$.

::: Theorem 7
Every paracompact Hausdorff space is normal. ([§Hausdorff Spaces, ⁋Definition 3](/en/math/topology/Hausdorff_spaces#def3){: data-lid="03po8" })
:::
::: Proof
Let $X$ be a paracompact Hausdorff space and let $A,B\subseteq X$ be disjoint closed sets. By [Proposition 6](#prop6){: data-lid="jp0bg" }, $X$ is regular. For each $b\in B$ we have $b\notin A$, so applying regularity to the point $b$ and the closed set $A$ yields disjoint open sets $U_b\ni b$ and $Q_b\supseteq A$. Since $U_b\subseteq X\setminus Q_b$ and $X\setminus Q_b$ is closed, we have $\cl(U_b)\subseteq X\setminus Q_b\subseteq X\setminus A$, that is, $\cl(U_b)\cap A=\emptyset$.

Adding the open set $X\setminus B$ to the family $(U_b)_{b\in B}$ gives an open cover, which by paracompactness has a locally finite open refinement $\mathcal{C}$. Let $\mathcal{D}=\{C\in\mathcal{C}\mid C\cap B\neq\emptyset\}$. As in the proof of [Proposition 6](#prop6){: data-lid="5em6x" }, each member of $\mathcal{D}$ is contained in some $U_b$ and thus satisfies $\cl(C)\cap A=\emptyset$, and $\mathcal{D}$ covers $B$.

The set $V=\bigcup\mathcal{D}$ is open and contains $B$. Since $\mathcal{D}$ is locally finite, [Lemma 5](#lem5){: data-lid="qe6og" } gives $\cl(V)=\bigcup_{C\in\mathcal{D}}\cl(C)$, which is disjoint from $A$. Therefore $W=X\setminus\cl(V)$ is an open set containing $A$ and disjoint from $V\supseteq B$. Thus $V$ and $W$ are disjoint open sets containing $B$ and $A$ respectively, and $X$ is normal.
:::

[Theorem 7](#thm7){: data-lid="jeqiu" } is a genuine generalization of the fact that compact Hausdorff spaces are normal. Indeed, compact spaces are paracompact by [Proposition 3](#prop3){: data-lid="jlj3w" }, so the compact case is recovered as a special case of [Theorem 7](#thm7){: data-lid="c7mdl" }. Now that we have normality, we can always find a continuous function separating two disjoint closed sets, and this is what makes the construction of partitions of unity in the next section possible.

Metric spaces are one of the richest sources of paracompact spaces. We already know that every metric space is normal ([§Urysohn's Lemma and Tietze Extension Theorem, ⁋Proposition 4](/en/math/topology/urysohn_and_tietze#prop4)), but in fact every metric space is paracompact as well. This is known as A. H. Stone's theorem.

::: Theorem 8
(Stone) Every metric space is paracompact.
:::
::: Proof
The following proof is due to M. E. Rudin. Let $X$ be a space with metric $d$ and let $(U_\alpha)_{\alpha\in J}$ be an open cover of $X$. Write $B(c,r)$ for the open ball of radius $r$ centered at $c$. Using the axiom of choice, we first fix a well-ordering on the index set $J$. Now, by induction on the integer $n\geq 1$, for each $\alpha\in J$ we define the open set $V_{n,\alpha}$ to be the union of the balls $B(c,2^{-n})$ over all points $c$ satisfying the following three conditions.

1. $\alpha$ is the smallest index with $c\in U_\alpha$.
2. $c\notin V_{j,\beta}$ for all $j<n$ and $\beta\in J$.
3. $B(c,3\cdot 2^{-n})\subseteq U_\alpha$.

By the third condition, $V_{n,\alpha}\subseteq U_\alpha$. Also, given any $x\in X$, choose the smallest $\alpha$ with $x\in U_\alpha$ and an $n$ with $B(x,3\cdot 2^{-n})\subseteq U_\alpha$; then either $x$ belongs to $V_{j,\beta}$ for some $j<n$, or $x$ satisfies all three conditions and belongs to $V_{n,\alpha}$. Therefore $(V_{n,\alpha})$ is an open refinement of $(U_\alpha)$.

We now show that $(V_{n,\alpha})$ is locally finite. Given a point $x\in X$, choose $n,\alpha$ with $x\in V_{n,\alpha}$ and an integer $j\geq 1$ with $B(x,2^{-j})\subseteq V_{n,\alpha}$. We show that the neighborhood $W=B(x,2^{-n-j})$ of $x$ meets no $V_{i,\beta}$ with $i\geq n+j$, and meets at most one $V_{i,\beta}$ for each $i<n+j$.

Let $i\geq n+j$. Since $i>n$, by the second condition the center $c$ of any ball constituting $V_{i,\beta}$ does not belong to $V_{n,\alpha}$, and hence $d(x,c)\geq 2^{-j}$. But $n+j$ and $i$ are both at least $j+1$, so $2^{-n-j}+2^{-i}\leq 2^{-j}$, and therefore $W$ and $B(c,2^{-i})$ are disjoint.

Let $i<n+j$, and let $p\in V_{i,\beta}$ and $q\in V_{i,\gamma}$ be given for some $\beta<\gamma$. If $c,c'$ are the centers of balls containing them, respectively, then $B(c,3\cdot 2^{-i})\subseteq U_\beta$ by the third condition and $c'\notin U_\beta$ by the first condition, so $d(c,c')\geq 3\cdot 2^{-i}$. Hence $d(p,q)>2^{-i}$. However, the distance between any two points of $W$ is less than $2\cdot 2^{-n-j}\leq 2^{-i}$, so $W$ cannot meet both $V_{i,\beta}$ and $V_{i,\gamma}$. It follows that $(V_{n,\alpha})$ is locally finite, and $X$ is paracompact.
:::

## Existence of Partitions of Unity

We now make precise the notion of a partition of unity, the tool for patching local data into a global object. The *support* of a continuous function $\phi:X\rightarrow[0,1]$ is defined as $\supp\phi=\cl(\{x\in X\mid\phi(x)\neq 0\})$, the smallest closed set containing the region where $\phi$ is not $0$.

::: Definition 9
A family $(\phi_i)_{i\in I}$ of continuous functions $\phi_i:X\rightarrow[0,1]$ on a topological space $X$ is called a *partition of unity* if it satisfies the following two conditions.

1. The family $(\supp\phi_i)_{i\in I}$ is locally finite.
2. For every $x\in X$, we have $\sum_{i\in I}\phi_i(x)=1$.

Furthermore, given an open cover $(U_i)_{i\in I}$ of $X$, a partition of unity $(\phi_i)_{i\in I}$ with the same index set is called *subordinate to* $(U_i)$ if $\supp\phi_i\subseteq U_i$ for all $i$.
:::

The local finiteness in the first condition ensures that the sum $\sum_i\phi_i(x)$ in the second reduces to a finite sum near each point, so that it makes sense. The subordination condition $\supp\phi_i\subseteq U_i$ means that $\phi_i$ vanishes not only outside $U_i$ but also near the boundary of $U_i$. Hence data defined only on $U_i$ can be multiplied by $\phi_i$ and the product extended continuously by $0$ to all of $X$. This is how a partition of unity globalizes local constructions.

For the existence proof, normality alone is not enough. The key is to *shrink* the cover twice in such a way that closed sets still cover the whole space, and we begin with a lemma for this purpose. A family $(U_i)_{i\in I}$ is *point-finite* if each point $x\in X$ belongs to only finitely many $U_i$. A locally finite family is always point-finite.

::: Lemma 10
(Shrinking lemma) Let $(U_\alpha)_{\alpha\in J}$ be a point-finite open cover of a normal space $X$. Then there exists an open cover $(V_\alpha)_{\alpha\in J}$ such that $\cl(V_\alpha)\subseteq U_\alpha$ for all $\alpha$.
:::
::: Proof
Using the axiom of choice, we fix a well-ordering on the index set $J$. We define an open set $V_\alpha$ for each $\alpha\in J$ by transfinite induction, maintaining the following invariant at every stage:

$$(\ast_\alpha)\qquad \{V_\beta\mid\beta<\alpha\}\cup\{U_\beta\mid\beta\geq\alpha\}\ \text{covers}\ X.$$

We first use point-finiteness to verify that $(\ast_\alpha)$ holds for every $\alpha$. Suppose that for each $\beta<\alpha$, the set $V_\beta$ has already been defined so that $\cl(V_\beta)\subseteq U_\beta$ and $\{V_\delta\mid\delta\leq\beta\}\cup\{U_\delta\mid\delta>\beta\}$ covers $X$. A given point $x\in X$ belongs to only finitely many $U_\gamma$. If $\gamma\geq\alpha$ for one of these, then $x$ is covered by $U_\gamma$. Otherwise, every $\gamma$ with $x\in U_\gamma$ is less than $\alpha$, and we let $\gamma_0$ be the largest such $\gamma$. Since $\gamma_0<\alpha$, the induction hypothesis says that $x$ is covered by some member of $\{V_\beta\mid\beta\leq\gamma_0\}\cup\{U_\beta\mid\beta>\gamma_0\}$. By the maximality of $\gamma_0$, we have $x\notin U_\beta$ whenever $\beta>\gamma_0$, so $x$ is covered by some $V_\beta$ with $\beta\leq\gamma_0<\alpha$. In either case $x$ is covered by the family in $(\ast_\alpha)$, so $(\ast_\alpha)$ holds.

Now, assuming that $V_\beta$ has been defined for $\beta<\alpha$, we define $V_\alpha$. The set

$$C_\alpha=X\setminus\Bigl(\bigcup_{\beta<\alpha}V_\beta\cup\bigcup_{\beta>\alpha}U_\beta\Bigr)$$

is closed. A point outside this union, that is, a point of $C_\alpha$, belongs to no $V_\beta$ with $\beta<\alpha$ and no $U_\beta$ with $\beta>\alpha$, so by $(\ast_\alpha)$ it must belong to $U_\alpha$. Thus $C_\alpha\subseteq U_\alpha$. Since $X$ is normal and the open set $U_\alpha$ contains the closed set $C_\alpha$, there exists an open set $V_\alpha$ such that $C_\alpha\subseteq V_\alpha\subseteq\cl(V_\alpha)\subseteq U_\alpha$. ([§Urysohn's Lemma and Tietze Extension Theorem, ⁋Lemma 1](/en/math/topology/urysohn_and_tietze#lem1)) Since $C_\alpha\subseteq V_\alpha$, the family $\{V_\beta\mid\beta\leq\alpha\}\cup\{U_\beta\mid\beta>\alpha\}$ covers $X$, and hence the induction hypothesis also holds at $\alpha$.

Finally, we show that the family $(V_\alpha)_{\alpha\in J}$ obtained in this way covers $X$. A point $x$ belongs to only finitely many $U_\gamma$, so let $\gamma_0$ be the largest of their indices. By the covering property that holds after stage $\gamma_0$ and the maximality of $\gamma_0$, it follows as before that $x$ is covered by some $V_\beta$ with $\beta\leq\gamma_0$. Therefore $(V_\alpha)_{\alpha\in J}$ is an open cover of $X$ satisfying $\cl(V_\alpha)\subseteq U_\alpha$ for each $\alpha$.
:::

Note that point-finiteness was crucial for preserving the covering property at the limit stages and at the final stage of the transfinite induction. With a well-ordering alone, some point might be left uncovered when infinitely many $U_\beta$ are replaced by $V_\beta$ all at once. Because each point belongs to only finitely many pieces, however, the stage at which it is covered is pinned down among finitely many. We are now ready to prove the main theorem.

::: Theorem 11
For any open cover $(U_\alpha)_{\alpha\in J}$ of a paracompact Hausdorff space $X$, there exists a partition of unity subordinate to $(U_\alpha)$.
:::
::: Proof
The proof consists of four steps. First, we replace the cover by a locally finite refinement with the same index set. We then shrink it twice to obtain a closed cover, construct a bump function for each piece using Urysohn's lemma, and finally normalize these functions.

**(1) Precise locally finite refinement.** Since $X$ is paracompact, there exists a locally finite open refinement $(W_\beta)_{\beta\in K}$ of $(U_\alpha)$. By the definition of a refinement, for each $\beta$ we can choose $\alpha(\beta)\in J$ such that $W_\beta\subseteq U_{\alpha(\beta)}$. Now for each $\alpha\in J$ define

$$V_\alpha=\bigcup\{W_\beta\mid\alpha(\beta)=\alpha\}$$

(if there is no such $\beta$, set $V_\alpha=\emptyset$). Then $V_\alpha$ is an open set with $V_\alpha\subseteq U_\alpha$, and $(V_\alpha)_{\alpha\in J}$ covers $X$ because the $W_\beta$ do. Moreover, a neighborhood of $x$ that meets only finitely many $W_\beta$ also meets only finitely many $V_\alpha$ (since a neighborhood meeting $V_\alpha$ must meet some $W_\beta$ with $\alpha(\beta)=\alpha$), so $(V_\alpha)_{\alpha\in J}$ is locally finite. We have thus obtained a locally finite open cover with the same index set $J$ satisfying $V_\alpha\subseteq U_\alpha$.

**(2) Shrinking twice.** The space $X$ is normal by [Theorem 7](#thm7){: data-lid="662w5" }, and the family $(V_\alpha)$, being locally finite, is point-finite. Applying [Lemma 10](#lem10){: data-lid="0i8as" } to $(V_\alpha)$, we obtain an open cover $(P_\alpha)_{\alpha\in J}$ with $\cl(P_\alpha)\subseteq V_\alpha$ for all $\alpha$. Since $P_\alpha\subseteq V_\alpha$, the cover $(P_\alpha)$ is also point-finite, so applying [Lemma 10](#lem10){: data-lid="la1kz" } once more yields an open cover $(Q_\alpha)_{\alpha\in J}$ with $\cl(Q_\alpha)\subseteq P_\alpha$ for all $\alpha$. Thus $(P_\alpha)$ and $(Q_\alpha)$ both cover $X$ and satisfy

$$\cl(Q_\alpha)\subseteq P_\alpha\subseteq\cl(P_\alpha)\subseteq V_\alpha\subseteq U_\alpha$$

for all $\alpha$.

**(3) Bump functions.** For each $\alpha$, the sets $\cl(Q_\alpha)$ and $X\setminus P_\alpha$ are closed and disjoint. Since $X$ is normal, by Urysohn's lemma there exists a continuous function $\psi_\alpha:X\rightarrow[0,1]$ taking the value $1$ on $\cl(Q_\alpha)$ and $0$ on $X\setminus P_\alpha$. ([§Urysohn's Lemma and Tietze Extension Theorem, ⁋Theorem 2](/en/math/topology/urysohn_and_tietze#thm2)) Then $\{x\mid\psi_\alpha(x)\neq 0\}\subseteq P_\alpha$, so

$$\supp\psi_\alpha=\cl(\{x\mid\psi_\alpha(x)\neq 0\})\subseteq\cl(P_\alpha)\subseteq V_\alpha\subseteq U_\alpha$$

In particular, $(\supp\psi_\alpha)_{\alpha\in J}$ is locally finite since $\supp\psi_\alpha\subseteq V_\alpha$ and $(V_\alpha)$ is locally finite.

**(4) Normalization.** Since the supports of the family $(\psi_\alpha)$ are locally finite, each point $x$ has a neighborhood on which only finitely many $\psi_\alpha$ are not $0$. On that neighborhood $\psi=\sum_{\alpha\in J}\psi_\alpha$ is a finite sum of continuous functions, hence continuous. Since continuity is a local property, $\psi:X\rightarrow\mathbb{R}$ is continuous. Moreover, since $(Q_\alpha)$ covers $X$, any $x$ belongs to some $Q_\alpha$. Then $x\in\cl(Q_\alpha)$, so $\psi_\alpha(x)=1$ and hence $\psi(x)\geq 1>0$. Therefore, if we define

$$\phi_\alpha=\frac{\psi_\alpha}{\psi}$$

then each $\phi_\alpha:X\rightarrow[0,1]$ is continuous, since $\psi$ is nowhere $0$. Since $\psi>0$, we have $\{x\mid\phi_\alpha(x)\neq 0\}=\{x\mid\psi_\alpha(x)\neq 0\}$, and thus $\supp\phi_\alpha=\supp\psi_\alpha\subseteq U_\alpha$ and $(\supp\phi_\alpha)$ is locally finite. Finally, for each $x$,

$$\sum_{\alpha\in J}\phi_\alpha(x)=\frac{1}{\psi(x)}\sum_{\alpha\in J}\psi_\alpha(x)=\frac{\psi(x)}{\psi(x)}=1$$

Therefore $(\phi_\alpha)_{\alpha\in J}$ is a partition of unity subordinate to $(U_\alpha)$.
:::

For example, when $X=[0,6]$ and the open cover consists of three intervals $U_1,U_2,U_3$, the functions $\psi_\alpha$ and $\phi_\alpha$ look as follows.

{% diagram Math/Topology/Paracompact_Spaces-1.svg width="22.63em" alt="The bump functions ψ_α and the partition of unity φ_α" %}

::: Remark 12
The converse of [Theorem 11](#thm11){: data-lid="xr18y" } also holds. Let $X$ be a space in which every open cover $(U_i)_{i\in I}$ has a subordinate partition of unity $(\phi_i)_{i\in I}$. The open sets $G_i=\{x\mid\phi_i(x)>0\}$ satisfy $G_i\subseteq\supp\phi_i\subseteq U_i$. They cover $X$, since $\sum_i\phi_i(x)=1$ implies that for each $x$ there is some $i$ with $\phi_i(x)>0$, so $(G_i)$ is an open refinement of $(U_i)$. It is locally finite because $(\supp\phi_i)$ is. Therefore $X$ is paracompact. Thus a Hausdorff space $X$ is paracompact if and only if every open cover of $X$ admits a subordinate partition of unity.
:::

## Globalizing Local Constructions

Partitions of unity give us a standard procedure for assembling locally defined data into a global object. In this section we illustrate the principle for continuous functions.

::: Example 13
Let $(U_\alpha)_{\alpha\in J}$ be an open cover of a paracompact Hausdorff space $X$, and for each $\alpha$ let $f_\alpha:U_\alpha\rightarrow\mathbb{R}$ be a continuous function defined only on $U_\alpha$. By [Theorem 11](#thm11){: data-lid="cfonq" }, choose a partition of unity $(\phi_\alpha)_{\alpha\in J}$ subordinate to $(U_\alpha)$. For each $\alpha$, the product $\phi_\alpha f_\alpha$ is continuous on $U_\alpha$. Since $\supp\phi_\alpha\subseteq U_\alpha$ is closed in $X$, setting this product to $0$ outside $U_\alpha$ extends it to a continuous function on all of $X$, which we again denote by $\phi_\alpha f_\alpha$. Since the family $(\supp\phi_\alpha)$ is locally finite,

$$f=\sum_{\alpha\in J}\phi_\alpha f_\alpha$$

reduces to a finite sum near each point and defines a continuous function on all of $X$. Here $f$ is the global function obtained by averaging the local data $(f_\alpha)$ with the weights given by the partition of unity. Conversely, any continuous function $g$ on $X$ satisfies $g=\sum_\alpha\phi_\alpha g$, so $g$ decomposes into the pieces $\phi_\alpha g$ on $U_\alpha$.
:::

This construction finds its most essential use on topological manifolds. We now define topological manifolds and verify that they always admit the partitions of unity of the previous section. The model is the familiar Euclidean space $\mathbb{R}^m$, and a topological manifold is a space that locally resembles this model.

## Topological Manifolds

::: Definition 14
A topological space $M$ is *locally Euclidean of dimension $m$* if every $x\in M$ has an open neighborhood $U$ that is homeomorphic to an open subset of $\mathbb{R}^m$.
:::

The locally Euclidean condition captures the local essence of a topological manifold, but by itself it is too weak, so we add two global conditions.

::: Definition 15
A space that is second countable, Hausdorff, and locally Euclidean of dimension $m$ is called a *topological manifold of dimension $m$*.
:::

The following theorem shows why we require the Hausdorff condition and second countability. It tells us that for locally Euclidean spaces, second countability is essentially the same condition as paracompactness, and thus confirms that topological manifolds fall exactly within the setting for partitions of unity prepared in the previous section.

::: Theorem 16
A Hausdorff and locally Euclidean topological space $M$ is second countable if and only if $M$ is paracompact and has countably many connected components. ([§Connected Spaces, ⁋Definition 7](/en/math/topology/connected_spaces#def7){: data-lid="do7nz" })
:::
::: Proof
Each point of $M$ has an open neighborhood homeomorphic to an open subset of $\mathbb{R}^m$ and therefore has a compact neighborhood, so $M$ is an LCH space. Moreover, open balls in $\mathbb{R}^m$ are connected, so $M$ is locally connected.

First, suppose that $M$ is second countable. Then $M$ is paracompact, as we saw after [Example 4](#ex4){: data-lid="32pol" }. By [§Connected Spaces, ⁋Proposition 10](/en/math/topology/connected_spaces#prop10){: data-lid="a2zus" }, the components of $M$ are open, so they form an open cover of $M$. By [§Compactness and Convergence of Filters, ⁋Proposition 12](/en/math/topology/filter_convergence#prop12){: data-lid="iwk9w" }, countably many of them already cover $M$. Since the components are nonempty and pairwise disjoint, these are all the components of $M$.

Conversely, suppose that $M$ is paracompact and has countably many components. For each point $x\in M$, choose an open neighborhood $U$ of $x$ homeomorphic to an open subset of $\mathbb{R}^m$. By [§Locally Compact Spaces and One-Point Compactification, ⁋Proposition 2](/en/math/topology/locally_compact_spaces#prop2){: data-lid="i0yx3" }, there is an open neighborhood $W$ of $x$ such that $\cl(W)$ is compact and contained in $U$. Let $\mathcal{W}$ be a locally finite open refinement of the open cover formed by these $W$, with the empty set removed from $\mathcal{W}$. Each member of $\mathcal{W}$ is homeomorphic to an open subset of $\mathbb{R}^m$, hence second countable, and its closure is compact.

Each member $V$ of $\mathcal{W}$ meets only finitely many members of $\mathcal{W}$. Indeed, each point of $\cl(V)$ has an open neighborhood meeting only finitely many members of $\mathcal{W}$, and since $\cl(V)$ is compact, finitely many of these neighborhoods cover $\cl(V)$. Now fix a component $C$ of $M$ and choose $V_0\in\mathcal{W}$ that meets $C$. Let $\mathcal{W}_0=\{V_0\}$, and let $\mathcal{W}_{n+1}$ be the collection of members of $\mathcal{W}$ that meet some member of $\mathcal{W}_n$. By induction each $\mathcal{W}_n$ is finite, so $\mathcal{W}'=\bigcup_{n\geq 0}\mathcal{W}_n$ is countable. A member of $\mathcal{W}$ not in $\mathcal{W}'$ meets no member of $\mathcal{W}'$, so $\bigcup\mathcal{W}'$ and $\bigcup(\mathcal{W}\setminus\mathcal{W}')$ are disjoint open sets whose union is $M$. Since $C$ is connected and meets $\bigcup\mathcal{W}'$, we have $C\subseteq\bigcup\mathcal{W}'$.

Thus each component of $M$ is covered by countably many members of $\mathcal{W}$. Since there are countably many components, $M$ is covered by countably many second countable open sets, and the union of their countable bases is a countable base for $M$. Therefore $M$ is second countable.
:::

It follows immediately from this theorem that every topological manifold $M$ is a paracompact Hausdorff space, and therefore by [Theorem 11](#thm11){: data-lid="fmw1e" } any cover of $M$ by coordinate patches admits a subordinate partition of unity. This makes it possible to take objects defined on each coordinate patch in the language of Euclidean space and patch them together over the whole manifold, which is why partitions of unity are an essential tool in manifold theory and bundle theory.

---

**References**

**[Mun]** J. R. Munkres, *Topology*, 2nd ed., Prentice Hall, 2000.

**[Wil]** S. Willard, *General Topology*, Addison-Wesley, 1970.

**[Lee]** J. M. Lee, *Introduction to Topological Manifolds*, 2nd ed., Springer, 2011.

