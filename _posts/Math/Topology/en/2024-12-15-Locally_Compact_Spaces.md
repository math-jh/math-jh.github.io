---
title: "Locally Compact Spaces and One-Point Compactification"
description: "We define locally compact spaces and study their properties, construct the one-point compactification, and prove its Hausdorff criterion and universal property. We also show that every locally compact Hausdorff space is completely regular."
excerpt: "One-point compactification of locally compact spaces, its Hausdorff criterion, and complete regularity"

categories: [Math / Topology]
permalink: /en/math/topology/locally_compact_spaces
sidebar:
    nav: "topology-en"

date: 2024-12-15
weight: 16
---

## Locally Compact Spaces

Compactness is among the strongest properties a topological space can have, yet many of the spaces we actually work with are not compact. Euclidean space $\mathbb{R}^n$ is not compact because it is unbounded, and topological manifolds, which we will discuss later, resemble Euclidean space only locally and need not be compact as a whole. Nevertheless, near each point these spaces behave like compact spaces. We isolate this local property so that arguments for compact spaces can be recovered locally even without global compactness. We will also see that adding a single point to such a space is enough to obtain a compact space.

We formalize this local condition, compactness near each point, as follows.

::: Definition 1
A topological space $X$ is *locally compact* at a point $x\in X$ if there exists a compact neighborhood of $x$ in $X$. When $X$ is locally compact at every point, we call $X$ a *locally compact space*. A locally compact Hausdorff space is called an *LCH space* for short.
:::

Here, a neighborhood of $x$ means a subset containing an open set that contains $x$, so a compact neighborhood need not be open. For example, in $\mathbb{R}$ the closed interval $[-1,1]$ is a compact neighborhood of $0$ but is not open. The definition is thus a weak one, asking only for a single compact neighborhood, but in a Hausdorff space it can be restated in a form that is much easier to work with.

::: Proposition 2
For a point $x$ in a Hausdorff space $X$, the following two conditions are equivalent.

1. $X$ is locally compact at $x$.
2. For any open neighborhood $V$ of $x$, there exists an open set $W$ such that $x\in W$, $\cl(W)\subseteq V$, and $\cl(W)$ is compact.
:::
::: Proof
Suppose the second condition holds. Taking $V=X$, we obtain an open set $W$ containing $x$ whose closure $\cl(W)$ is compact, and this closure is a compact neighborhood of $x$. Thus the second condition implies the first.

Conversely, suppose $X$ is locally compact at $x$, and let $V$ be an open neighborhood of $x$. Take a compact neighborhood $K$ of $x$ and let $U=\interior(K)$; then $U$ is an open set containing $x$ with $U\subseteq K$. Replacing $V$ by $V\cap U$, we may assume from the outset that $V\subseteq U\subseteq K$, since the conclusion for a smaller $V$ implies the conclusion for the original $V$.

As a compact Hausdorff space, $K$ is regular. ([§Compact Spaces, ⁋Lemma 6](/en/math/topology/compact_spaces#lem6){: data-lid="b7wxx" }) Since $V\subseteq K$ is open in $X$, it is also open in the subspace $K$, so $K\setminus V$ is a closed subset of $K$ not containing $x$. Applying the regularity of $K$ to the point $x$ and the closed set $K\setminus V$, we obtain disjoint sets $P\ni x$ and $Q\supseteq K\setminus V$, both open in $K$. Since $P\subseteq K\setminus Q\subseteq V$ and $K\setminus Q$ is closed in $K$, we have $\cl_K(P)\subseteq K\setminus Q\subseteq V$.

Now let $W=P\cap U$. Since $P$ is open in $K$ and $U$ is an open subset of $X$ with $U\subseteq K$, the set $W$ is open in $X$, and $x\in W$. Since $W\subseteq U\subseteq K$ and $K$ is closed in $X$ ([§Compact Spaces, ⁋Corollary 5](/en/math/topology/compact_spaces#cor5){: data-lid="avhph" }), we have $\cl(W)\subseteq K$. Therefore $\cl(W)=\cl(W)\cap K=\cl_K(W)\subseteq\cl_K(P)\subseteq V$. Finally, $\cl(W)$ is a closed subset of the compact set $K$ and hence is compact. ([§Compact Spaces, ⁋Lemma 3](/en/math/topology/compact_spaces#lem3){: data-lid="1zr12" }) Thus the second condition holds.
:::

The second condition of [Proposition 2](#prop2){: data-lid="fm34z" } says that in an LCH space, each point has a neighborhood basis consisting of open sets with compact closure. We will use this repeatedly in local arguments, and it also plays a key role in determining when the one-point compactification is Hausdorff. It also follows immediately that every LCH space is regular: given a point $x$ and a closed set $C$ not containing $x$, apply the second condition to $V=X\setminus C$; the resulting $W$ and $X\setminus\cl(W)$ separate $x$ and $C$.

The most basic example of an LCH space is Euclidean space $\mathbb{R}^n$. For any point $x$, the closed ball $\{y:\lVert y-x\rVert\leq 1\}$ is compact by the Heine–Borel theorem and contains an open ball around $x$, so it is a compact neighborhood of $x$, and we already know that $\mathbb{R}^n$ is Hausdorff. Similarly, every discrete space is LCH: for each point $x$, the singleton $\{x\}$ is open and finite, hence a compact neighborhood, and discrete spaces are Hausdorff. Topological manifolds give a slightly less obvious example.

::: Example 3
A Hausdorff space in which each point has an open neighborhood homeomorphic to an open subset of $\mathbb{R}^n$ is an LCH space. Topological manifolds, which we will define later, are spaces of exactly this kind. Indeed, given a point $x$ of such a space $M$, take an open neighborhood $U$ of it that is homeomorphic to an open subset of $\mathbb{R}^n$. The point corresponding to $x$ under this homeomorphism has a compact neighborhood in $\mathbb{R}^n$ (because $\mathbb{R}^n$ is LCH), and pulling this neighborhood back to $U$ gives a compact neighborhood of $x$.
:::

Local compactness may look like a very weak condition at first glance, but it is by no means automatic. The following is a standard example of a space that is not locally compact.

::: Example 4
The space $\mathbb{Q}$ of rational numbers, as a subspace of $\mathbb{R}$, is not locally compact at any point. By symmetry, it suffices to show this at $0$. Suppose for contradiction that $0$ has a compact neighborhood $K\subseteq\mathbb{Q}$. Then $K$ contains an open set containing $0$, so there is some $\delta>0$ with $\mathbb{Q}\cap(-\delta,\delta)\subseteq K$. Fix $0<r<\delta$; then $\mathbb{Q}\cap[-r,r]\subseteq K$.

Compactness is an intrinsic property that does not depend on the ambient space, so $K$ is also compact as a subspace of $\mathbb{R}$, and since $\mathbb{R}$ is Hausdorff, $K$ is closed in $\mathbb{R}$. ([§Compact Spaces, ⁋Corollary 5](/en/math/topology/compact_spaces#cor5){: data-lid="6my3h" }) However, the closure of $\mathbb{Q}\cap[-r,r]$ in $\mathbb{R}$ is the entire interval $[-r,r]$. Since $K$ is closed and contains $\mathbb{Q}\cap[-r,r]$, it follows that $[-r,r]\subseteq K$. This is a contradiction, since $K\subseteq\mathbb{Q}$ while $[-r,r]$ contains irrational numbers.
:::

Local compactness does not pass to arbitrary subspaces, but only to those that are open or closed.

::: Proposition 5
Open subspaces and closed subspaces of an LCH space $X$ are LCH spaces.
:::
::: Proof
Since subspaces of a Hausdorff space are again Hausdorff, we only need to verify local compactness.

First suppose $A\subseteq X$ is open, and let $x\in A$. Since $A$ is an open neighborhood of $x$ in $X$, the second condition of [Proposition 2](#prop2){: data-lid="mhkki" } gives an open set $W$ of $X$ such that $x\in W$, $\cl_X(W)\subseteq A$, and $\cl_X(W)$ is compact. Since $\cl_X(W)\subseteq A$, the closure $\cl_A(W)$ in $A$ equals $\cl_X(W)$. This set is compact and contains $W$, which is open in $A$, so it is a compact neighborhood of $x$ in $A$.

Now suppose $A\subseteq X$ is closed, and let $x\in A$. Take a compact neighborhood $K$ of $x$ in $X$, and choose an open set $U\subseteq K$ of $X$ containing $x$. Then $K\cap A$ is a closed subset of the compact set $K$ and hence is compact ([§Compact Spaces, ⁋Lemma 3](/en/math/topology/compact_spaces#lem3){: data-lid="8taec" }). Moreover, $U\cap A$ is open in $A$, contains $x$, and is contained in $K\cap A$, so $K\cap A$ is a compact neighborhood of $x$ in $A$.
:::

## Construction of the One-Point Compactification

The most economical way to make a non-compact space compact is to fill in what is missing with a single point. Intuitively, this is like gathering the points that escape toward the two ends of $\mathbb{R}$ into a single point at infinity, forming a circle. We give an explicit construction of this compactification for an arbitrary topological space, show that the result is compact, and then determine when it is Hausdorff.

::: Definition 6
Let $X$ be a topological space. Let $\infty$ denote a new point not belonging to $X$, and consider the set $X^+=X\cup\{\infty\}$. We declare the following two kinds of subsets of $X^+$ to be open: first, the open sets $U$ of $X$; second, the sets $X^+\setminus C$, where $C$ is a compact closed subset of $X$. The resulting topological space $X^+$ is called the *one-point compactification*, or the *Alexandroff compactification*, of $X$.
:::

We must verify that these sets actually satisfy the axioms of a topology in [§Open Sets, ⁋Definition 1](/en/math/topology/open_sets#def1){: data-lid="mjpgx" }. The empty set is open in $X$, so it is of the first kind. It is also compact and closed, so $X^+=X^+\setminus\emptyset$ is of the second kind. For the intersection of two open sets, there are three cases. The intersection of two sets of the first kind is open in $X$. The intersection of two sets of the second kind is $(X^+\setminus C)\cap(X^+\setminus D)=X^+\setminus(C\cup D)$, which is again of the second kind because $C\cup D$ is compact and closed. The intersection of two sets of different kinds is $U\cap(X^+\setminus C)=U\cap(X\setminus C)$; since $C$ is closed, $X\setminus C$ is open, so this intersection is open in $X$, that is, of the first kind. Arbitrary unions are handled similarly. A union of sets of the first kind is open. A union of sets of the second kind is $\bigcup_\alpha(X^+\setminus C_\alpha)=X^+\setminus\bigcap_\alpha C_\alpha$, and since $\bigcap_\alpha C_\alpha$ is a closed subset of some $C_\alpha$ and hence compact ([§Compact Spaces, ⁋Lemma 3](/en/math/topology/compact_spaces#lem3){: data-lid="4b8hi" }), it is of the second kind. Finally, a mixed union is $U\cup(X^+\setminus C)=X^+\setminus(C\cap(X\setminus U))$, where $C\cap(X\setminus U)$ is compact and closed, so it is also of the second kind.

We first describe how $X$ sits inside $X^+$ under this topology.

::: Proposition 7
The inclusion map $X\hookrightarrow X^+$ is an open embedding, that is, a homeomorphism from $X$ onto an open subspace of $X^+$. Moreover, $X$ is dense in $X^+$ if and only if $X$ is not compact.
:::
::: Proof
Since $X$ is an open set of $X$, it is open in $X^+$ as a set of the first kind in [Definition 6](#def6){: data-lid="xlppn" }. Now intersect the open sets of $X^+$ with $X$. For a set $U$ of the first kind we have $U\cap X=U$, and for a set $X^+\setminus C$ of the second kind we have $(X^+\setminus C)\cap X=X\setminus C$; both are open in $X$. Conversely, every open set of $X$ is open in $X^+$ as a set of the first kind. Therefore the subspace topology on $X$ coincides with the original topology, and the inclusion map is a homeomorphism onto an open subspace.

Since $\{\infty\}=X^+\setminus X$ is the complement of the open set $X$, it is closed. The subspace $X$ is dense if and only if $\infty\in\cl(X)$, that is, if and only if every open neighborhood of $\infty$ meets $X$. An open set containing $\infty$ must be a set $X^+\setminus C$ of the second kind, and it meets $X$ if and only if $X\setminus C\neq\emptyset$, that is, $C\neq X$. Therefore $X$ fails to be dense if and only if $C=X$ for some compact closed set $C$, that is, if and only if $X$ itself is compact.
:::

When $X$ is compact, it is a compact closed subset of itself, so $\{\infty\}=X^+\setminus X$ is open and $\infty$ is an isolated point. In this case $X^+$ is nothing more than $X$ with an isolated point attached, which is not interesting. The one-point compactification plays its intended role when $X$ is not compact; then $\infty$ serves as the limit point for every direction that escapes from $X$.

::: Theorem 8
For any topological space $X$, the space $X^+$ is compact.
:::
::: Proof
Let $(O_i)_{i\in I}$ be an arbitrary open covering of $X^+$. At least one open set $O_j$ contains $\infty$, and it must be of the second kind, so we can write $O_j=X^+\setminus C$ for some compact closed subset $C$ of $X$. The remaining sets $(O_i)_{i\neq j}$ must cover $C\subseteq X^+\setminus O_j$, and each $O_i\cap X$ is open in $X$, so $(O_i\cap X)_{i\neq j}$ is an open covering of $C$ in $X$. Since $C$ is compact, we can choose a finite subset $J\subseteq I\setminus\{j\}$ such that $C\subseteq\bigcup_{i\in J}(O_i\cap X)\subseteq\bigcup_{i\in J}O_i$. ([§Compact Spaces, ⁋Proposition 2](/en/math/topology/compact_spaces#prop2){: data-lid="fmtre" }) Then $(O_i)_{i\in J\cup\{j\}}$ is a finite subcover of $X^+$.
:::

## Hausdorff Criterion and Universality

The one-point compactification of any space is compact, but whether it is also Hausdorff is a separate question. For example, $\mathbb{Q}^+$ is compact but not Hausdorff. The following theorem shows that the condition for $X^+$ to be Hausdorff is exactly the local compactness defined above.

::: Theorem 9
Let $X$ be a topological space. Then $X^+$ is a Hausdorff space if and only if $X$ is an LCH space.
:::
::: Proof
First suppose $X^+$ is Hausdorff. Then $X$ is Hausdorff, being a subspace of a Hausdorff space. To show local compactness, fix $x\in X$. Since $X^+$ is Hausdorff, there exist disjoint open sets $U\ni x$ and $W\ni\infty$ separating $x$ and $\infty$. Since $W$ contains $\infty$, it is of the second kind, so $W=X^+\setminus C$ for some compact closed subset $C$ of $X$. From $U\cap W=\emptyset$ we get $U\subseteq C$, and since $U$ does not contain $\infty$, it is an open set contained in $X$. Therefore $C$ is a compact set containing the open neighborhood $U$ of $x$, that is, a compact neighborhood of $x$, so $X$ is locally compact at $x$.

Conversely, suppose $X$ is LCH. We must separate any two distinct points of $X^+$. If both points lie in $X$, then since $X$ is Hausdorff, they are separated by disjoint open sets of $X$, and these are also open in $X^+$ as sets of the first kind in [Definition 6](#def6){: data-lid="8yt7b" }. In the remaining case, one point is $x\in X$ and the other is $\infty$. Since $X$ is LCH, by [Proposition 2](#prop2){: data-lid="qvpzb" } there exists an open neighborhood $U$ of $x$ such that $K=\cl(U)$ is compact. Since $X$ is Hausdorff, $K$ is closed ([§Compact Spaces, ⁋Corollary 5](/en/math/topology/compact_spaces#cor5){: data-lid="msmlm" }), and therefore $X^+\setminus K$ is an open set of the second kind containing $\infty$. Since $U\subseteq K$, the sets $U$ and $X^+\setminus K$ are disjoint and separate $x$ and $\infty$.
:::

By [Theorem 8](#thm8){: data-lid="dvof7" } and [Theorem 9](#thm9){: data-lid="z7utw" }, if $X$ is an LCH space, then $X^+$ is a compact Hausdorff space, in which $X$ is embedded as an open subspace by [Proposition 7](#prop7){: data-lid="iicbe" }. In particular, if $X$ is not compact, this embedding is dense. This is the existence part of Alexandroff's theorem: every LCH space can be embedded as a dense open subspace of some compact Hausdorff space. What remains is the essential uniqueness of such a compactification, which is made precise by the following universal property.

::: Theorem 10
Let $X$ be an LCH space, $Y$ a compact Hausdorff space, $p\in Y$ a point, and $\varphi:X\rightarrow Y\setminus\{p\}$ a homeomorphism. Then there exists a unique homeomorphism $h:X^+\rightarrow Y$ such that $h=\varphi$ on $X$ and $h(\infty)=p$.
:::
::: Proof
Identifying $X$ and $Y\setminus\{p\}$ via $\varphi$, we regard $X$ as a subset of $Y$. Since $Y$ is Hausdorff, $\{p\}$ is a closed set of $Y$, and therefore $X=Y\setminus\{p\}$ is an open subspace of $Y$. That is, the topology of $X$ coincides with the subspace topology induced from $Y$.

We now show that the open sets of $Y$ correspond exactly to the open sets of $X^+$. If an open set $O$ of $Y$ does not contain $p$, then $O\subseteq X$, and since $X$ is an open subspace of $Y$, the set $O$ is open in $X$, that is, of the first kind in [Definition 6](#def6){: data-lid="mcw78" }. Conversely, every open set of $X$ is open in $Y$, since $X$ is open in $Y$. If instead an open set $O$ of $Y$ contains $p$, then $Y\setminus O$ is a closed subset of the compact space $Y$ and hence is compact ([§Compact Spaces, ⁋Lemma 3](/en/math/topology/compact_spaces#lem3){: data-lid="xnfi5" }), and since $Y\setminus O\subseteq X$ is closed in $Y$, it is also closed in $X$. Therefore $O=X^+\setminus(Y\setminus O)$ is the complement of a compact closed subset of $X$, that is, of the second kind. Conversely, let $C$ be a compact closed subset of $X$. Then $C$ is also compact in $Y$, and since $Y$ is Hausdorff, it is closed in $Y$ ([§Compact Spaces, ⁋Corollary 5](/en/math/topology/compact_spaces#cor5){: data-lid="6b2ws" }), so $Y\setminus C$ is an open set of $Y$ containing $p$.

Therefore the map $h:X^+\rightarrow Y$ obtained by identifying $p$ with $\infty$ is a bijection under which open sets correspond to open sets in both directions, so it is a homeomorphism. Since $h$ must agree with $\varphi$ on $X$ and send $\infty$ to $p$, it is unique.
:::

[Theorem 10](#thm10){: data-lid="e1xis" } says that, up to homeomorphism, there is only one way to add a point to an LCH space $X$ to obtain a compact Hausdorff space. This is the uniqueness part of Alexandroff's theorem, stated as a universal property. Because of this uniqueness, we can work with $X^+$ without reference to its explicit construction, and in actual computations we may choose any convenient compact Hausdorff model and identify it with $X^+$.

{% diagram Math/Topology/Locally_Compact_Spaces-1.svg width="6.34em" alt="Universality of the one-point compactification" %}

::: Remark 11
The one-point compactification is characterized as the smallest Hausdorff compactification. A *Hausdorff compactification* of a non-compact LCH space $X$ is a compact Hausdorff space containing $X$ as a dense subspace. Given any such compactification, collapsing all the points outside $X$ to a single point yields a unique continuous surjection onto $X^+$. The proof uses the observation that an LCH space densely embedded in a Hausdorff space is always an open subspace; for the details, we refer to the standard literature. **[Mun]** At the opposite extreme is the *Stone–Čech compactification*, the largest Hausdorff compactification of a completely regular space, but it requires a separate construction, so we mention it here only by name.
:::

## Examples of One-Point Compactifications

The most familiar example is Euclidean space, whose one-point compactification is a sphere.

::: Example 12
Consider the north pole $N=(0,\ldots,0,1)$ of the $n$-sphere $S^n=\{x\in\mathbb{R}^{n+1}:\lVert x\rVert=1\}$. The stereographic projection

$$\sigma:S^n\setminus\{N\}\rightarrow\mathbb{R}^n,\qquad \sigma(x_1,\ldots,x_{n+1})=\frac{1}{1-x_{n+1}}(x_1,\ldots,x_n)$$

is well known to be a homeomorphism between $S^n\setminus\{N\}$ and $\mathbb{R}^n$. Since $S^n$ is a closed bounded subset of $\mathbb{R}^{n+1}$, it is compact by the Heine–Borel theorem, and it is Hausdorff as a subspace. Thus $S^n$ is a compact Hausdorff space that becomes homeomorphic to $\mathbb{R}^n$ once the single point $N$ is removed, so by [Theorem 10](#thm10){: data-lid="k3lmx" } there is a unique homeomorphism

$$(\mathbb{R}^n)^+\cong S^n$$

under which the point at infinity $\infty$ corresponds to the north pole $N$. In particular, $(\mathbb{R})^+$ is the circle $S^1$. In this case $\sigma(x)$ is the point where the line through $N$ and $x$ meets $\mathbb{R}$, and for the compact set $[-R,R]$ the open set $(\mathbb{R})^+\setminus[-R,R]$ corresponds to an open arc of $S^1$ containing $N$, as shown below.

{% interactive Math/Topology/Locally_Compact_Spaces-2 width="24em" alt="Stereographic projection of S^1 and a neighborhood of ∞" %}
:::

The one-point compactification of a discrete space gives a very concrete picture of a convergent sequence.

::: Example 13
Endow the set of natural numbers $\mathbb{N}=\{1,2,3,\ldots\}$ with the discrete topology. Being discrete, it is LCH, so $\mathbb{N}^+$ is a compact Hausdorff space by [Theorem 9](#thm9){: data-lid="sren2" }. The only compact subsets of a discrete space are the finite sets, so the open neighborhoods of $\infty$ in $\mathbb{N}^+$ are the complements of finite sets, that is, the cofinite sets containing $\infty$. This means precisely that a sequence in $\mathbb{N}$ converges to $\infty$ if and only if it eventually leaves every finite set.

This space can be realized as a familiar subset of the real numbers. Consider the function

$$f:\mathbb{N}^+\rightarrow\mathbb{R},\qquad f(n)=\frac{1}{n}\quad(n\in\mathbb{N}),\qquad f(\infty)=0$$

Then $f$ is a bijection between $\mathbb{N}^+$ and $\{0\}\cup\{1/n\mid n\geq 1\}$. Each $n\in\mathbb{N}$ is an isolated point of $\mathbb{N}^+$, its image $1/n$ is an isolated point of $\{0\}\cup\{1/n\}$, and the cofinite neighborhoods of $\infty$ map to neighborhoods of $0$, so $f$ is continuous. Since the domain is compact and the codomain is Hausdorff, by [§Compact Spaces, ⁋Proposition 9](/en/math/topology/compact_spaces#prop9){: data-lid="4jx6s" } $f$ is a homeomorphism. Thus $\mathbb{N}^+$ is homeomorphic to a convergent sequence together with its limit point.
:::

## Complete Regularity

The one-point compactification is not merely a tool for existence results; it is also useful for studying the intrinsic properties of LCH spaces. A compact Hausdorff space is normal ([§Compact Spaces, ⁋Proposition 7](/en/math/topology/compact_spaces#prop7){: data-lid="bpdpm" }), so by Urysohn's lemma it has an abundance of continuous functions. We show that LCH spaces inherit this property as open subspaces.

::: Corollary 14
Every LCH space is completely regular, and hence is a Tychonoff space. ([§Hausdorff Spaces, ⁋Definition 3](/en/math/topology/Hausdorff_spaces#def3){: data-lid="ojwzr" })
:::
::: Proof
We first show that every compact Hausdorff space $Y$ is completely regular. Let $p\in Y$ be a point and $C\subseteq Y$ a closed set not containing it. Since $Y$ is Hausdorff, it is $T_1$, so $\{p\}$ is closed, and $\{p\}$ and $C$ are disjoint closed sets. Since $Y$ is normal ([§Compact Spaces, ⁋Proposition 7](/en/math/topology/compact_spaces#prop7){: data-lid="4yqxj" }), by Urysohn's lemma there exists a continuous function $g:Y\rightarrow[0,1]$ taking the value $0$ on $\{p\}$ and $1$ on $C$. ([§Urysohn's Lemma and Tietze Extension Theorem, ⁋Theorem 2](/en/math/topology/urysohn_and_tietze#thm2){: data-lid="1ags1" }) This means precisely that $p$ and $C$ can be separated by a continuous function, so $Y$ is completely regular.

Now let $X$ be LCH. By [Theorem 8](#thm8){: data-lid="xljmn" } and [Theorem 9](#thm9){: data-lid="sro5y" }, $X^+$ is a compact Hausdorff space and hence completely regular as shown above. By [Proposition 7](#prop7){: data-lid="n3m36" }, $X$ is a subspace of $X^+$. It remains to show that complete regularity is inherited by subspaces. Let $x\in X$, and let $C$ be a closed set of $X$ not containing $x$. By the description of closed sets in a subspace, there exists a closed set $C'$ of $X^+$ such that $C=C'\cap X$. Since $x\in X$ and $x\notin C$, we have $x\notin C'$, and since $X^+$ is completely regular, there exists a continuous function $g:X^+\rightarrow[0,1]$ such that $g(x)=0$ and $g$ takes the value $1$ on $C'$. The restriction $g\vert_X$ to $X$ is a continuous function separating $x$ and $C\subseteq C'$, so $X$ is completely regular. Finally, $X$ is Hausdorff and hence $T_0$, so $X$ is a Tychonoff space.
:::

[Corollary 14](#cor14){: data-lid="6fz90" } guarantees that on an LCH space there is always a continuous function separating two distinct points, or a point and a closed set. This basic fact shows how well behaved locally compact spaces are from the viewpoint of analysis, and it is the starting point for various constructions that use continuous functions to patch locally defined data together globally.

---

**References**

**[Mun]** J. R. Munkres, *Topology*, 2nd ed., Prentice Hall, 2000.

**[Wil]** S. Willard, *General Topology*, Addison-Wesley, 1970.

**[Kel]** J. L. Kelley, *General Topology*, Springer, 1975.

