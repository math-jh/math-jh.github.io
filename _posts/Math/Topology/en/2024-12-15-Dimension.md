---
title: "Dimension"
description: "We define the dimension of a topological space using the order of open coverings, and also its Krull dimension. We discuss the covering dimension of compact spaces, properties of finite-dimensional spaces, and Noetherian induction."
excerpt: "Covering dimension, and the Krull dimension used in algebraic geometry"

categories: [Math / Topology]
permalink: /en/math/topology/dimension
sidebar: 
    nav: "topology-en"

date: 2024-12-15
weight: 21
translated_at: 2026-09-06T23:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-10T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we define the dimension of a topological space. We first define the notion of dimension in general use, and then separately define the one that will be used in [Algebraic Varieties](/en/algebraic_varieties/). 

## Covering dimension

For convenience, we follow **[Mun]** and define the dimension only for compact spaces in this section. The basic idea is to measure how many times the points of $X$ are covered by open sets. Of course, $X$ is always covered by the single open set $X$, so the definition has to involve arbitrary open coverings. On the other hand, an arbitrary open covering can cover a single point by as many open sets as we like, so some kind of minimality has to be built in. 

We begin with the following definition.

::: Definition 1
A family $(U_i)_{i\in I}$ of subsets of $X$ is said to have *order* $m+1$ if no point of $X$ belongs to more than $m+1$ of the $U_i$, and some point of $X$ belongs to exactly $m+1$ of the $U_i$.
:::

The dimension of a space $X$ can now be defined as follows. 

::: Definition 2
A space $X$ is said to be *finite dimensional* if there exists $m$ such that every open covering $(U_i)_{i\in I}$ of $X$ has an open refinement $(V_j)_{j\in J}$ of order at most $m+1$. The smallest such $m$ is called the *dimension* of $X$ and is denoted by $\dim X$. 
:::

Note that a topological space can look rather odd, as in the following figure. In such a case, our definition makes the dimension of the space the larger of the dimensions of its two parts.

{% diagram Math/Topology/Dimension-1.svg width="11.38em" alt="A disk with a segment attached" %}

There are several properties we would expect of dimension, and some of them are as follows. 

::: Proposition 3
If $X$ is a finite-dimensional topological space and $Y$ is a closed subspace of $X$, then $Y$ is also finite-dimensional and $\dim Y\leq\dim X$.
:::
::: Proof
Let $X$ be a $d$-dimensional topological space, and let $\{V_j\}$ be an arbitrary open covering of $Y$. For each $V_j$ there is an open subset $U_j$ of $X$ such that $V_j=U_j\cap Y$. Then the $U_j$ together with $X\setminus Y$ cover $X$. This covering has a refinement of order $\leq d+1$, and intersecting its members with $Y$ yields a refinement of $\{V_j\}$ of order $\leq d+1$. 
:::

The following proposition gives a precise mathematical form to the remark made after [Definition 2](#def2){: data-lid="9zpin" }.

::: Proposition 4
If a compact space $X$ is the union $X=Y\cup Z$ of two finite-dimensional closed subspaces $Y,Z$, then $\dim X=\max(\dim Y,\dim Z)$. 
:::
::: Proof
Since $Y,Z$ are closed subspaces, by [Proposition 3](#prop3){: data-lid="5vrs2" } we have $\max(\dim Y,\dim Z)\leq \dim X$. Therefore, setting $m=\max(\dim Y,\dim Z)$, it suffices to show that $\dim X\leq m$.

We begin with an observation. Let $T$ be a topological space with $\dim T\leq m$, and let $(V_1,\ldots,V_k)$ be a finite open covering of $T$. Then there exists an open covering $(W_1,\ldots,W_k)$ of order at most $m+1$ such that $W_i\subseteq V_i$ for each $i$. Here some of the $W_i$ may be empty. Indeed, by the definition of dimension, $(V_i)$ has an open refinement $(O_j)_{j\in J}$ of order $\leq m+1$. For each $j$, pick an index $i(j)$ such that $O_j\subseteq V_{i(j)}$, and set

$$W_i=\bigcup_{i(j)=i}O_j$$

Clearly $(W_i)$ is an open covering that is a shrinking of $(V_i)$. If a point $x$ belongs to distinct $W_{i_1},\ldots,W_{i_r}$, then $x$ must belong to distinct $O_{j_1},\ldots,O_{j_r}$ with $i(j_1)=i_1,\ldots,i(j_r)=i_r$, and hence $r\leq m+1$.

Now consider an arbitrary open covering of $X$. Since $X$ is compact, we can choose a finite subcovering $(U_1,\ldots,U_k)$, and it suffices to find an open refinement of this subcovering of order $\leq m+1$.

The first step deals with $Y$. Since $(U_i\cap Y)$ is a finite open covering of $Y$ and $\dim Y\leq m$, the observation above gives a family $(B_i)$ of open subsets of $Y$ that covers $Y$, has order $\leq m+1$, and satisfies $B_i\subseteq U_i\cap Y$. For each $i$, choose an open subset $\tilde{B}_i$ of $X$ such that $\tilde{B}_i\cap Y=B_i$. Intersecting with $U_i$ if necessary, we may assume that $\tilde{B}_i\subseteq U_i$. If we now define

$$W_i=\tilde{B}_i\cup (U_i\setminus Y)$$

then, since $Y$ is closed, the $W_i$ are open, and $W_i\subseteq U_i$. Each point of $Y$ belongs to some $B_i$ and each point outside $Y$ belongs to some $U_i\setminus Y$, so $(W_i)$ is an open covering of $X$. Finally, since $W_i\cap Y=\tilde{B}_i\cap Y=B_i$, a point $y\in Y$ belongs to exactly as many of the $W_i$ as of the $B_i$, that is, to at most $m+1$ of them.

In the second step, we apply the same construction to $Z$ and the covering $(W_i)$. That is, applying the observation above to $(W_i\cap Z)$, we obtain a family $(C_i)$ of open subsets of $Z$ that covers $Z$, has order $\leq m+1$, and satisfies $C_i\subseteq W_i\cap Z$. We choose open sets $\tilde{C}_i$ of $X$ such that $\tilde{C}_i\subseteq W_i$ and $\tilde{C}_i\cap Z=C_i$, and define

$$V_i=\tilde{C}_i\cup(W_i\setminus Z)$$

As in the first step, $(V_i)$ is an open covering of $X$ with $V_i\subseteq W_i\subseteq U_i$, and each point of $Z$ belongs to at most $m+1$ of the $V_i$. For a point $y$ of $Y$, we have $y\in W_i$ whenever $y\in V_i$, so the number of $V_i$ containing $y$ is at most the number of $W_i$ containing $y$, which by the first step is at most $m+1$. Since $X=Y\cup Z$, $(V_i)$ is an open refinement of the given covering of order $\leq m+1$, and therefore $\dim X\leq m$.
:::

Of course, we would also like the dimension of $\mathbb{R}^n$ to be $n$. This is not easy to show, essentially because at this point it is hard for us even to show that $\mathbb{R}^n$ and $\mathbb{R}^m$ are not homeomorphic. The following weaker statement, however, follows easily from the definition.

::: Proposition 5
Every compact subspace of $\mathbb{R}^n$ has dimension at most $n$.
:::
::: Proof
Let $A\subseteq\mathbb{R}^n$ be a compact subspace, and consider an arbitrary open covering of $A$. By compactness, we can choose a finite subcovering $(U_1,\ldots,U_k)$.

We first show that there exists $\delta>0$ such that every subset of $A$ of diameter less than $\delta$ is contained in some $U_i$. For each $x\in A$, choose an index $i(x)$ such that $x\in U_{i(x)}$, and choose $r_x>0$ such that the open ball in $A$ satisfies $B(x,2r_x)\subseteq U_{i(x)}$. Then $(B(x,r_x))_{x\in A}$ is an open covering of $A$, so finitely many balls $B(x_1,r_{x_1}),\ldots,B(x_l,r_{x_l})$ cover $A$, and we may take $\delta=\min(r_{x_1},\ldots,r_{x_l})$. Indeed, if $S$ is a set of diameter $<\delta$ and one of its points $y$ belongs to $B(x_j,r_{x_j})$, then $S\subseteq B(x_j,2r_{x_j})\subseteq U_{i(x_j)}$ by the triangle inequality.

Next, we construct an open covering of all of $\mathbb{R}^n$ that has order at most $n+1$ and whose members have diameter bounded by a fixed constant. Consider the unit grid with vertices at the integer points. Here a *face* is a product in which each component is either a unit interval $[k_i,k_i+1]$ or a single point $\{k_i\}$ ($k_i\in\mathbb{Z}$), and the dimension of a face is the number of components that are intervals. Let $\mathcal{F}_d$ be the collection of $d$-dimensional faces, and let $\sk_d$ be the union of the faces of dimension at most $d$. Then $\sk_n=\mathbb{R}^n$. For each $d=0,1,\ldots,n$, set $r_d=8^{-(d+1)}$, and for each $F\in\mathcal{F}_d$, define

$$U_F=\left\{x\in\mathbb{R}^n\middle\vert \operatorname{dist}(x,F)<2r_d,\quad \operatorname{dist}(x,\sk_{d-1})>r_{d-1}\right\}$$

When $d=0$, the second condition is omitted. Since the distance functions are continuous, the sets $U_F$ are open.

We show that these sets cover $\mathbb{R}^n$. For any $x$, let $d$ be the smallest index satisfying $\operatorname{dist}(x,\sk_d)\leq r_d$, which exists because $\operatorname{dist}(x,\sk_n)=0\leq r_n$. By the minimality of $d$, we have $\operatorname{dist}(x,\sk_{d-1})>r_{d-1}$ if $d>0$. Since $\operatorname{dist}(x,\sk_d)\leq r_d<2r_d$, there exists $F\in\mathcal{F}_d$ such that $\operatorname{dist}(x,F)<2r_d$. That is, $x\in U_F$.

Next, we show that $U_F\cap U_{F'}=\emptyset$ for two distinct faces $F\neq F'\in\mathcal{F}_d$ of the same dimension. If there exists $x\in U_F\cap U_{F'}$, then there exist $y\in F$ and $y'\in F'$ such that $\lvert x-y\rvert<2r_d$ and $\lvert x-y'\rvert<2r_d$, and in particular $\lvert y-y'\rvert<4r_d\leq 1/2$. We first note that $F\cap F'\neq\emptyset$. Otherwise the intervals of the two faces would be disjoint in some component, and since disjoint intervals with integer endpoints are at distance at least $1$, we would have $\lvert y-y'\rvert\geq 1$, a contradiction. In particular, this already gives a contradiction when $d=0$, so assume $d>0$. The intersection $F\cap F'$ is a face, given by the componentwise intersections. If its dimension were $d$, the unit intervals of the two faces would coincide in the $d$ components that are intervals, and the points would coincide in the remaining components, so that $F=F'$. Hence the dimension of $F\cap F'$ is at most $d-1$, that is, $F\cap F'\subseteq\sk_{d-1}$.

Now, in each component, let $z_i$ be the point of $F_i'$ closest to $y_i$. If $y_i\in F_i'$, then $z_i=y_i\in F_i\cap F_i'$. Otherwise $z_i$ is an endpoint of $F_i'$, and any point of $F_i\cap F_i'$ lies beyond $z_i$ as seen from $y_i$. Since the interval $F_i$ contains both $y_i$ and that point, we have $z_i\in F_i\cap F_i'$. Also, since $y_i'\in F_i'$, we have $\lvert z_i-y_i\rvert=\operatorname{dist}(y_i,F_i')\leq\lvert y_i-y_i'\rvert$. Therefore $z=(z_i)\in F\cap F'\subseteq \sk_{d-1}$ and $\lvert y-z\rvert\leq\lvert y-y'\rvert$, so

$$\operatorname{dist}(x,\sk_{d-1})\leq \lvert x-y\rvert+\lvert y-z\rvert\leq \lvert x-y\rvert+\lvert y-y'\rvert<2r_d+4r_d=6r_d<8r_d=r_{d-1}$$

which contradicts the second condition for $x\in U_F$.

Therefore, for each dimension $d$, each point belongs to at most one $U_F$ ($F\in\mathcal{F}_d$), and since the dimensions range from $0$ to $n$, the order of $(U_F)$ is at most $n+1$. Moreover, each $U_F$ consists of points at distance less than $2r_d$ from $F$, so its diameter is at most $\operatorname{diam}F+4r_d\leq\sqrt{n}+1/2$.

Finally, we rescale. Set $\lambda=\delta/(\sqrt{n}+1)$. Transporting the covering constructed above along the homeomorphism $x\mapsto\lambda x$, we obtain an open covering $\mathcal{W}$ of $\mathbb{R}^n$ of order $\leq n+1$ whose members all have diameter bounded by $\lambda(\sqrt{n}+1/2)<\delta$. Then $(W\cap A)_{W\in\mathcal{W}}$ is an open covering of $A$ whose order is still at most $n+1$. Each of its members has diameter $<\delta$, and is therefore contained in some $U_i$ by the property of the Lebesgue number found in the first step. Thus it is an open refinement of the given covering of order $\leq n+1$, and therefore $\dim A\leq n$.
:::

## Krull dimension

We now define the notion of dimension used in algebraic geometry. The spaces of interest there carry topologies different from the ones we usually think of, so the definition is somewhat counterintuitive. In particular, $\mathbb{R}^n$ with the usual topology is always $0$-dimensional. Still, the definition can be stated in the language of topology, so we record it here as well.

::: Definition 6
A topological space $X$ is said to be *irreducible* if $X$ is nonempty and there are no proper closed subsets $A,B$ of $X$ such that $X=A\cup B$.
:::

Irreducibility can be characterized in several ways.

::: Proposition 7
For a nonempty topological space $X$, the following are equivalent.

1. $X$ is irreducible.
2. For any nonempty open subsets $U,V$ of $X$, we have $U\cap V\neq\emptyset$.
3. For any nonempty open subset $U$ of $X$, we have $\cl U=X$.
4. Every open subset of $X$ is connected.
:::
::: Proof
The equivalence of the first and second conditions is clear by considering complements, and the equivalence of the second and third conditions is clear by considering $X\setminus \cl U$ and $U$. Finally, the second and fourth conditions are equivalent by definition.
:::

In particular, an irreducible space with at least two points is not Hausdorff. Because of the last equivalence in the proposition above, an irreducible space is also called a *hyperconnected space*. In a similar vein, the following holds. (cf. [§Connected Spaces, ⁋Proposition 3](/en/math/topology/connected_spaces#prop3){: data-lid="q6ps1" })

::: Proposition 8
Suppose that a nonempty $X$ is a union of irreducible open subsets

$$X=\bigcup_{i\in I} U_i$$

and $U_i\cap U_j\neq \emptyset$ holds for all $i,j$. Then $X$ is irreducible.
:::
::: Proof
Let $V, W$ be two arbitrary open sets. We show that $V\cap W\neq\emptyset$. By hypothesis, there exist $i,j$ such that $U_i\cap V\neq\emptyset$ and $U_j\cap W\neq\emptyset$. Since $U_i$ is irreducible, its two nonempty subsets $U_i\cap V$ and $U_i\cap U_j$ must have a nonempty intersection. That is,

$$(U_i\cap V)\cap (U_i\cap U_j)=U_i\cap U_j\cap V\neq\emptyset$$

and, viewing $U_i\cap U_j\cap V$ as a nonempty subset of $U_j$, the irreducibility of $U_j$ likewise gives

$$(U_i\cap U_j\cap V)\cap (U_j\cap W)=U_i\cap U_j\cap V\cap W\neq\emptyset$$

In particular $V\cap W\neq\emptyset$.
:::

In analogy with connected components, we make the following definition.

::: Definition 9
For a subset $A$ of a topological space $X$, an *irreducible component* containing $A$ is a maximal element, with respect to inclusion, among the irreducible subsets containing $A$.
:::

Given a nonempty totally ordered collection of irreducible subsets containing $A$, their union $Y$ is also irreducible. To see this, suppose that two nonempty open subsets of $Y$ meet members $Y_1, Y_2$ of the collection respectively, with $Y_1\subseteq Y_2$. Then the intersections of the two open sets with $Y_2$ are nonempty open subsets of $Y_2$, so they meet each other by the second condition of [Proposition 7](#prop7){: data-lid="m2izd" }. If $A$ is irreducible, then the empty totally ordered subset also has an upper bound, namely $A$ itself, and thus by [\[Set Theory\] §Axiom of Choice, ⁋Theorem 4](/en/math/set_theory/axiom_of_choice#thm4){: data-lid="0ap49" } there exists an irreducible component containing $A$. Unlike in the case of connected components, however, there is no reason for a maximal one to be unique, so there may be several irreducible components containing $A$. By an argument similar to that of [§Connected Spaces, ⁋Proposition 2](/en/math/topology/connected_spaces#prop2){: data-lid="gmwbo" }, one can show that the closure of an irreducible set is irreducible, so irreducible components are necessarily closed.

::: Definition 10
For a topological space $X$, we define the *length* of a strictly descending chain

$$A_n\supsetneq\cdots\supsetneq A_0$$

of irreducible closed subsets of $X$ to be $n$. We then define the *Krull dimension* of $X$ by

$$\dim X=\sup\{\text{length of strictly descending chains of irreducible closed subsets}\}$$

If there exists a strictly descending chain of infinite length, we set $\dim X=\infty$, and if $X=\emptyset$, we set $\dim X=-\infty$.
:::

In a Hausdorff space, the only irreducible subsets are singletons, so the Krull dimension of a nonempty Hausdorff space is always $0$. The spaces studied in algebraic geometry, on the other hand, often satisfy the following finiteness condition.

::: Definition 11
A topological space $X$ is *Noetherian* if for every chain of closed subsets

$$A_1\supseteq A_2\supseteq\cdots$$

there exists some $n$ such that $A_n=A_{n+1}=\cdots$.
:::

This condition does not go so far as to guarantee that the Krull dimension is finite. For example, if we endow $X=\mathbb{N}$ with the topology whose closed sets are $\emptyset$, $X$, and the finite initial segments $\{1,\ldots,n\}$, then $n$ must decrease in any strictly descending chain of closed subsets, so $X$ is Noetherian. However, each $\{1,\ldots,n\}$ is the closure of $\{n\}$ and thus irreducible, and therefore $\{1\}\subsetneq\{1,2\}\subsetneq\cdots$ gives an arbitrarily long chain, so $\dim X=\infty$.

Moreover, if $X$ is Noetherian, then every nonempty collection $\mathcal{S}$ of closed subsets of $X$ has a minimal element with respect to inclusion. Otherwise, for each $A\in\mathcal{S}$ we could choose $A'\in\mathcal{S}$ with $A\supsetneq A'$, and repeating this would yield a descending chain of closed subsets that does not stabilize.

The Noetherian condition is a strong finiteness condition. For instance, we have the following.

::: Proposition 12
A Noetherian space is compact.
:::
::: Proof
Let $X$ be a Noetherian space and $\{U_i\}_{i\in I}$ an open covering of $X$. Define

$$\mathcal{C}=\left\{\bigcup_{j\in J} U_j\mid\text{$J$ finite subset of $I$}\right\}$$

Now let $\mathcal{D}$ be an arbitrary totally ordered subset of $\mathcal{C}$. If $\mathcal{D}$ is empty, then $\emptyset\in\mathcal{C}$, which corresponds to $J=\emptyset$, is an upper bound of $\mathcal{D}$. Otherwise, the complements of the members of $\mathcal{D}$ form a nonempty collection of closed subsets of $X$, which has a minimal element as seen above. Since $\mathcal{D}$ is totally ordered, the complement of this minimal element is the largest member of $\mathcal{D}$, and in particular an upper bound of $\mathcal{D}$. Thus every totally ordered subset of $\mathcal{C}$ has an upper bound, so by [\[Set Theory\] §Axiom of Choice, ⁋Theorem 4](/en/math/set_theory/axiom_of_choice#thm4){: data-lid="5651z" }, $\mathcal{C}$ has a maximal element $U\in \mathcal{C}$. If $X\neq U$, we can choose some $U_j$ containing a point $x\in X\setminus U$. Then $U\cup U_j$ is a member of $\mathcal{C}$ strictly containing $U$, which contradicts the maximality of $U$. Therefore $U=X$, and we obtain the desired result.
:::

Noetherian spaces also have the following properties.

::: Proposition 13
For a Noetherian topological space $X$, the following hold.

1. Every subspace of $X$ is Noetherian.
2. $X$ has finitely many irreducible components.
3. Each irreducible component of $X$ contains a nonempty open subset of $X$.
:::
::: Proof
1. Let $Y$ be an arbitrary subspace of $X$, and let
    
    $$A_1\supseteq A_2\supseteq \cdots$$

    be a descending chain of closed subsets of $Y$. Then there exist closed subsets $A_i'$ of $X$ satisfying $A_i=A_i' \cap Y$. If we set $B_i=A_1'\cap\cdots\cap A_i'$, then $B_i\cap Y=A_i$, and the $B_i$ form a descending chain of closed subsets of $X$.
2. Let $\mathcal{C}$ be the collection of closed subsets of $X$ that cannot be expressed as a union of finitely many irreducible closed subsets. It suffices to show that $\mathcal{C}=\emptyset$. Suppose, toward a contradiction, that $\mathcal{C}$ is nonempty. By the existence of minimal elements seen above, $\mathcal{C}$ has a minimal element $A$. Since the empty set is the union of the empty collection, $A\neq\emptyset$. Nor is $A$ irreducible, since otherwise $A$ would be the union of the single set $A$. Therefore, by [Definition 6](#def6){: data-lid="i7gju" }, there exist proper closed subsets $B_1,B_2$ of $A$ such that $A=B_1\cup B_2$. By the minimality of $A$ we have $B_1,B_2\not\in\mathcal{C}$, so each of them is a union of finitely many irreducible closed subsets. Combining the two, $A$ is also such a union, which is a contradiction. Thus $\mathcal{C}=\emptyset$, and in particular there exist irreducible closed subsets $A_1,\ldots,A_n$ of $X$ such that $X=A_1\cup\cdots\cup A_n$. If some $A_i$ is contained in another $A_j$, we may discard it, so we may assume from the beginning that there are no inclusions among the $A_i$. For any irreducible closed subset $B$ of $X$, the equality $B=\bigcup_i (B\cap A_i)$ expresses $B$ as a finite union of closed subsets of $B$, so applying [Definition 6](#def6){: data-lid="hvrhp" } repeatedly, we find an $i$ such that $B\subseteq A_i$. Now an irreducible component of $X$ is by [Definition 9](#def9){: data-lid="heo9f" } a maximal irreducible subset, and it is closed as seen earlier, so it is contained in some $A_i$. Since $A_i$ itself is irreducible, maximality implies that the component equals $A_i$. Therefore $X$ has at most $n$ irreducible components.
3. Choose the decomposition $X=A_1\cup\cdots\cup A_n$ obtained in (2) so that there are no inclusions among the $A_i$. If $A_1\subseteq A_2\cup\cdots\cup A_n$, then $A_1=\bigcup_{j\geq 2}(A_1\cap A_j)$, so as above there exists $j\geq 2$ such that $A_1\subseteq A_j$, contradicting the absence of inclusions. Therefore $X\setminus (A_2\cup\cdots\cup A_n)$ is a nonempty open subset of $X$ contained in $A_1$. Since each irreducible component is equal to some $A_i$, it remains only to apply the same argument to every $i$.
:::

Thus, if $X$ is Noetherian, it has an irreducible decomposition

$$X=\bigcup_{i=1}^r X_i$$

in which every $X_i$ is closed. However, distinct irreducible components can meet each other, so $X\setminus X_i$ may be smaller than $\bigcup_{j\neq i}X_j$, and there is no reason for $X_i$ to be open. In fact, if $X_i$ is open and meets another component $X_j$, then $X_i\cap X_j$ is a nonempty open subset of $X_j$, so it is dense in $X_j$ by the third condition of [Proposition 7](#prop7){: data-lid="br321" }. Since $X_i$ is closed, we have $X_j\subseteq X_i$, and the maximality of $X_j$ gives $X_i=X_j$. That is, $X_i$ is open only when it does not meet any other component.

If we formulate the fact above, that every nonempty collection of closed subsets has a minimal element, as an induction principle, we obtain a standard tool for proving properties of closed subsets of a Noetherian space.

::: Proposition 14 (Noetherian induction)
Let $X$ be a Noetherian topological space and $P$ a property of closed subsets of $X$. Suppose that for every closed subset $Z\subseteq X$, if $P(Z')$ holds for all proper closed subsets $Z'\subsetneq Z$, then $P(Z)$ also holds. Then $P$ holds for all closed subsets of $X$.
:::
::: Proof
Let $\mathcal{S}$ be the collection of closed subsets for which $P$ does not hold, and suppose, toward a contradiction, that $\mathcal{S}\neq\emptyset$. As seen above, $\mathcal{S}$ has a minimal element $Z_0$. By minimality, no proper closed subset $Z'\subsetneq Z_0$ belongs to $\mathcal{S}$, so $P(Z')$ holds for all of them, and therefore $P(Z_0)$ holds by hypothesis. This contradicts $Z_0\in\mathcal{S}$, so $\mathcal{S}=\emptyset$, that is, $P$ holds for all closed subsets of $X$.
:::

This is a topological analogue of strong induction on the natural numbers, and what makes the induction possible is the Noetherian condition, that is, the descending chain condition on closed subsets. In practice, for an arbitrary closed subset $Z$, one assumes that the property holds for all proper closed subsets of $Z$ and shows that it holds for $Z$. The conclusion includes in particular the case $Z=X$.

::: Proposition 15
For a topological space $X$ and an open subset $U$, there is a one-to-one correspondence between the irreducible closed subsets of $X$ meeting $U$ and the irreducible closed subsets of $U$.
:::
::: Proof
First, let $Z$ be an irreducible subspace of $X$ satisfying $U\cap Z\neq\emptyset$. We must show that no two nonempty open subsets of $Z\cap U$ are disjoint. Any two open subsets of $Z\cap U$ have the form $V_1\cap U$, $V_2\cap U$ for open subsets $V_1, V_2$ of $Z$, and

$$(V_1\cap U)\cap (V_2\cap U)=(V_1\cap V_2)\cap U$$

If $V_1\cap U$ and $V_2\cap U$ are nonempty, then since $Z$ is irreducible, $V_1\cap V_2$ and $Z\cap U$ are nonempty open subsets of $Z$. Using the irreducibility of $Z$ once more, we obtain $(V_1\cap V_2)\cap U\neq\emptyset$. 

Conversely, given an irreducible closed subset $Y\subseteq U$ of $U$, its closure is also irreducible, so $\cl_X(Y)$ is an irreducible subset of $X$ meeting $U$. We thus obtain two maps

$$\{\text{irreducible closed subset of $X$ meeting $U$}\}\rightarrow \{\text{irreducible closed subset of $U$}\};\qquad Z\mapsto Z\cap U$$

and 

$$\{\text{irreducible closed subset of $U$}\} \rightarrow \{\text{irreducible closed subset of $X$ meeting $U$}\};\qquad Y\mapsto \cl_X(Y)$$

and one can verify that they are mutually inverse bijections.
:::

Moreover, the two maps in the proof preserve inclusions, so there is a one-to-one correspondence between the irreducible components of $X$ meeting $U$ and the irreducible components of $U$.

The following proposition is now immediate.

::: Proposition 16
If a topological space $X$ is the union $X=Y\cup Z$ of two finite-dimensional closed subspaces $Y,Z$, then their Krull dimensions also satisfy $\dim X=\max(\dim Y,\dim Z)$.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
