---
title: "Covering Spaces"
description: "We prove equivalent conditions for simply connected spaces and define covering spaces, covering maps, and evenly covered sets. We then discuss the fundamental theorem of covering spaces and the Seifert-van Kampen theorem, which are used to compute fundamental groups."
excerpt: "Equivalent conditions for simple connectedness, the fundamental theorem of covering spaces, and the Seifert-van Kampen theorem"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/covering_spaces
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-07-27
weight: 4
translated_at: 2026-08-18T13:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-20T07:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined the fundamental group $\pi_1(X)$ and examined some of its basic properties. The following lemma is then almost immediate from the definitions.

::: Lemma 1
For a path-connected space $X$, the following are equivalent.

1. Any two paths $p,q$ with common endpoints are path homotopic.
2. Every loop $f:S^1 \rightarrow X$ is null-homotopic.
3. For every loop $f:S^1 \rightarrow X$, there exists a continuous map $\widetilde{f}:D^2 \rightarrow X$ such that the restriction of $\widetilde{f}$ to the boundary $S^1$ of its domain is $f$.
4. $\pi_1(X)=0$.
:::
::: Proof
The equivalence of the first, second, and last conditions is clear if we consider the loop $p\ast\bar{q}$ for two paths $p,q$. It therefore suffices to show that the third condition is equivalent to these.

First, assume the first condition. Then for any loop $f:S^1 \rightarrow X$ there exists a homotopy $(f_t)$ such that $f_1=f$ and $f_0$ is the constant map to a fixed point $x_0$, and the map

$$\widetilde{f}(\mathrm{x})=\begin{cases}f_{\lvert\mathrm{x}\rvert}(\mathrm{x}/\lvert\mathrm{x}\rvert)&\text{if $\lvert\mathrm{x}\rvert\neq 0$}\\ x_0&\text{if $\lvert\mathrm{x}\rvert=0$}\end{cases}$$

is the continuous function required by the third condition. Conversely, assume the third condition. For any loop $f$, setting $f_t(\mathrm{x})=\widetilde{f}(t\mathrm{x})$ defines a homotopy from $f_1=f$ to a constant map.
:::

::: Definition 2
A path-connected space $X$ satisfying the equivalent conditions of [Lemma 1](#lem1){: data-lid="173qe" } is called a *simply connected space*.
:::

## Covering Spaces

For the rest of this post, we consider only path-connected spaces for convenience. Computing the fundamental group of a space that is not simply connected requires various methods, and one of the most basic and essential is the use of covering spaces.

::: Definition 3
Let $p:E \rightarrow B$ be a continuous map. An open subset $U$ of $B$ is said to be *evenly covered* by $p$ if $p^{-1}(U)$ can be written as a disjoint union $\coprod_j V_j$ of open subsets of $E$ such that each $p\vert_{V_j}:V_j\rightarrow U$ is a homeomorphism. If every $x\in B$ has an open neighborhood $U$ that is evenly covered by $p$, then we call $p$ a *covering map* and $E$ a *covering space*.
:::

The definition is somewhat involved, but in essence it is enough to keep the following picture in mind.

{% diagram Math/Algebraic_Topology/Covering_Spaces-1.svg width="26em" alt="S1_covering" %}

This depicts the covering map

$$p:\mathbb{R}\rightarrow S^1;\quad t\mapsto (\cos 2\pi t, \sin 2\pi t)$$

which satisfies the condition of [Definition 3](#def3){: data-lid="k6hcl" }. In general, one can easily prove that covering maps behave well with respect to subspaces and products, as follows.

::: Proposition 4
The following hold.

1. If $p:E \rightarrow B$ is a covering map and $A$ is a subspace of $B$, then $p\vert_{p^{-1}(A)}:p^{-1}(A) \rightarrow A$ is a covering map.
2. If $p_1:E_1 \rightarrow B_1$ and $p_2:E_2\rightarrow B_2$ are covering maps, then $p_1\times p_2:E_1\times E_2 \rightarrow B_1\times B_2$ is a covering map.
:::
::: Proof
1. For any $x\in A$, choose an open neighborhood $U\subseteq B$ of $x$ that is evenly covered by $p$, and write $p^{-1}(U)=\coprod_j V_j$. Then $U\cap A$ is open in $A$, and we have

    $$p^{-1}(U\cap A)=\coprod_j \left(V_j\cap p^{-1}(A)\right)$$

    Each $V_j\cap p^{-1}(A) \rightarrow U\cap A$ is the restriction of the homeomorphism $p\vert_{V_j}$ to a subspace, and hence is again a homeomorphism.
2. Similarly, for any $(x_1,x_2)\in B_1\times B_2$, choose evenly covered open neighborhoods $U_1,U_2$ and write $p_i^{-1}(U_i)=\coprod_j V^i_j$. Then we have

    $$(p_1\times p_2)^{-1}(U_1\times U_2)=\coprod_{j,k}V^1_j\times V^2_k$$

    The restriction of $p_1\times p_2$ to each $V^1_j\times V^2_k$ is a product of two homeomorphisms, and hence is again a homeomorphism.
:::

## Fundamental Theorem of Covering Spaces

By the functoriality of the fundamental groupoid $\Pi_1:\Top \rightarrow \Grpd$, any continuous map $p:E \rightarrow B$ defines a groupoid homomorphism

$$\Pi_1(p):\Pi_1(E) \rightarrow \Pi_1(B)$$

In particular, for any $y_0, y_1\in E$, we have a well-defined map

$$\Hom_{\Pi_1(E)}(y_0, y_1)\rightarrow \Hom_{\Pi_1(B)}(p(y_0), p(y_1))\tag{$\ast$}$$

If $p(y_0)=p(y_1)=x$, then the codomain of ($\ast$) is the fundamental group $\pi_1(B,x)$. When moreover $y_0=y_1$, ($\ast$) is a group homomorphism $\pi_1(E,y_0)\rightarrow \pi_1(B,x)$.

::: Definition 5
Fix a continuous map $p:E\rightarrow B$. A *lifting* of a continuous map $f:X \rightarrow B$ with respect to $p$ is a map $\widetilde{f}:X\rightarrow E$ satisfying $p\circ\widetilde{f}=f$.
:::

The motivation for this definition is, of course, the case $X=I$, where $f$ is a path in $B$. If a lifting of $f$ with respect to $p$ exists, it belongs to the preimage of $f$ under the homomorphism ($\ast$). Our claim is that if $p$ is a covering map, such a lifting always exists.

::: Lemma 6
Let $p:E \rightarrow B$ be a covering map and let $y_0$ be a point of $E$. Then every path $\alpha:I \rightarrow B$ starting at $x_0=p(y_0)$ has a unique lifting $\widetilde{\alpha}:I \rightarrow E$ starting at $y_0$. 
:::
::: Proof
Since $p$ is a covering map, there exists an open covering $(U_i)$ of $B$ such that each $U_i$ is evenly covered by $p$. Then $(\alpha^{-1}(U_i))$ is an open covering of $I$, so it has a finite subcover. By the Lebesgue number lemma, we can find a subdivision of $I$ 

$$0=s_0<s_1<\cdots<s_n=1$$

such that $\alpha([s_i,s_{i+1}])$ is contained in $U$. We now define $\widetilde{\alpha}$ inductively, starting from $\widetilde{\alpha}(0)=y_0$. Assume that $\widetilde{\alpha}$ is defined for $0\leq s\leq s_i$, and let us define it on $[s_i,s_{i+1}]$. By the choice of the $s_i$, $\alpha([s_i,s_{i+1}])$ is contained in an open set $U$ evenly covered by $p$, so we can write $p^{-1}(U)$ as a disjoint union $\coprod_{j\in J}V_j$ of open sets homeomorphic to $U$. For the $V_j$ with $\widetilde{\alpha}(s_i)\in V_j$, it then suffices to define $\widetilde{\alpha}$ by

$$\widetilde{\alpha}(s)=(p\vert_{V_j})^{-1}(\alpha(s))$$

Uniqueness is clear, since $[s_i,s_{i+1}]$ is connected and the component containing $\widetilde{\alpha}(s_i)$ is determined inductively, one step at a time. 
:::

The proof may look somewhat technical, but the key idea is as follows. Any path starting at $x_0\in B$ stays, at least for a short time, in an open neighborhood $U$ of $x_0$ that is evenly covered by $p$. By definition, $p^{-1}(U)$ is a union of disjoint open subsets of $E$ homeomorphic to $U$, so once we know which of these contains the starting point, connectedness determines the component in which the path stays during this short time. The Lebesgue number lemma is used only to show that this process is finite.

For the covering map $p:\mathbb{R}\rightarrow S^1$ drawn above, this looks as follows.

{% interactive Math/Algebraic_Topology/Covering_Spaces-2 width="26em" alt="The lifting of α starting at y_0" %}

Let us return to the groupoid homomorphism ($\ast$). Let $p:E \rightarrow B$ be a covering space, and let $\alpha$ be a path with endpoints $x_0,x_1\in B$. By [Lemma 6](#lem6){: data-lid="dmqxr" }, a choice of $y_0\in p^{-1}(x_0)$ determines $y_1\in p^{-1}(x_1)$ and $\widetilde{\alpha}\in \Hom_{\Pi_1(E)}(y_0,y_1)$. It is then natural to ask whether, for a path $\alpha'$ path homotopic to $\alpha$, the same choice of $y_0$ gives the same $y_1$ and the same homotopy type. If $p$ is a covering map, the answer is again affirmative. 

::: Lemma 7
Let $p:E \rightarrow B$ be a covering map, let $y_0$ be a point of $E$, and let $p(y_0)=x_0$. Then every continuous function $F:I\times I \rightarrow B$ satisfying $F(0,0)=x_0$ has a unique lifting $\widetilde{F}:I\times I \rightarrow E$ satisfying $\widetilde{F}(0,0)=y_0$. Furthermore, if $F$ is a path homotopy, then so is $\widetilde{F}$.  
:::

The proof is essentially the same as that of [Lemma 6](#lem6){: data-lid="n5mor" }, so we omit it. The important point is the consequence for path homotopies: given a covering space $p:E \rightarrow B$ and a path class $[\alpha]\in\Hom_{\Pi_1(B)}(x_0,x_1)$, a choice of $y_0\in p^{-1}(x_0)$ uniquely determines a path class $[\widetilde{\alpha}]\in \Hom_{\Pi_1(E)}(y_0,y_1)$ of $E$. 

Now consider the fundamental groupoid $\Pi_1(B)$ again and fix a covering map $p:E \rightarrow B$. By the evenly covered condition, $p^{-1}(x)$ is a discrete set for each $x\in B$. Given a path class $[\alpha]\in\Hom_{\Pi_1(B)}(x_0,x_1)$ and a point $y_0\in p^{-1}(x_0)$, [Lemma 7](#lem7){: data-lid="sifjg" } defines a unique path class $[\widetilde{\alpha}]$ and hence a point $y_1\in p^{-1}(x_1)$. That is, $[\alpha]$ defines a function $p^{-1}(x_0)\rightarrow p^{-1}(x_1)$.

::: Definition 8
In the situation above, we call the function $p^{-1}(x_0)\rightarrow p^{-1}(x_1)$ the *transport map* and denote it by $T_{[\alpha]}$. 
:::

The transport map is bijective. Indeed, given any $y_1\in p^{-1}(x_1)$, we can use the path class $[\overline{\alpha}]\in\Hom_{\Pi_1(B)}(x_1,x_0)$ to find a path starting at $y_1$ and ending at some element $y_0$ of $p^{-1}(x_0)$, and this process is unique by [Lemma 7](#lem7){: data-lid="il848" }. Similarly, the uniqueness of liftings shows that this correspondence respects concatenation of paths. That is, the assignment sending $x\in \Pi_1(B)$ to $p^{-1}(x)$ and $[\alpha]\in\Hom_{\Pi_1(B)}(x_0,x_1)$ to $T_{[\alpha]}:p^{-1}(x_0)\rightarrow p^{-1}(x_1)$ is functorial. 

::: Definition 9
We call the functor $\Pi_1(B) \rightarrow \Set$ defined above the *monodromy functor* defined by $p$ and denote it by $M_p$. 
:::

For a fixed base space $B$, we define the category $\Cov(B)$ of covering spaces of $B$ in the obvious way. Explicitly, its objects are covering maps $p:E\rightarrow B$, and a morphism between them is a commutative diagram

{% diagram Math/Algebraic_Topology/Covering_Spaces-3.svg width="6.86em" alt="morphism_of_covering_spaces" %}

Assigning to each $p\in \Cov(B)$ its monodromy functor $M_p$ then defines a functor

$$M:\Cov(B) \rightarrow \Fun(\Pi_1(B),\Set)$$

and the main result of this post is that this is an equivalence of categories. There is much to verify, beginning with the functoriality of the correspondence above, but the essential part is to construct a covering space $E \rightarrow B$ from an arbitrary functor $\Pi_1(B)\rightarrow \Set$. Suppose, then, that we are given a functor $F:\Pi_1(B) \rightarrow \Set$. If we trace the construction of the monodromy functor backward, it is clear how to construct $p:E\rightarrow B$ *as a function between sets*: for each $x\in \Pi_1(B)$, $F(x)$ should be the fiber of $p$ at $x$, so we take the projection

$$p:E=\coprod_{x\in B}F(x) \rightarrow B$$

The problem is to endow $E$ with a topology that makes this a covering space. If such a topology exists, then $x$ must have an open neighborhood $U$ for which there is a homeomorphism between $p^{-1}(U)$ and $U\times F(x)$. This is intuitively clear if we think of the familiar example $\mathbb{R}\rightarrow S^1$: $p^{-1}(U)$ is a disjoint union of sets homeomorphic to $U$, so an element of $p^{-1}(U)$ is determined by which of these sets it lies in ($F(x)$) and which point of that set it is ($U$). We proceed in the opposite direction, constructing a bijection $\phi:p^{-1}(U) \rightarrow U\times F(x)$ and using it to define a topology on $p^{-1}(U)$. It is then routine to show that these $\phi$ define the same function on overlaps, and hence that these bijections give $E$ a suitable topology with the desired properties. The heart of the proof lies in defining $\phi$. 

By the definition of $p$ above, $p^{-1}(U)$ is the collection of the $F(x')$ for $x'\in U$. For $e\in F(x')$, the first coordinate of $\phi(e)$ should of course be $x'$ itself, and the second coordinate, in view of the transport map, should be the element of $F(x)$ connected to $x'$ by a path. For this to make sense, however, the information must be contained in $\Pi_1(B)$. This means that

1. $U$ must be path-connected, so that there is always a path class $[\alpha]\in \Hom_{\Pi_1(B)}(x,x')$ connecting $x$ and $x'$, and
2. such a path class must be uniquely determined. 

The first condition just says that $B$ is locally path-connected. The second is a little more subtle: two paths in $U$ sharing endpoints need only define the same path class *in $B$*. This is weaker than being locally simply connected.

::: Definition 10
A topological space $X$ is *semi-locally simply connected* if every $x\in X$ has an open neighborhood $U$ such that every loop in $U$ is contractible in $X$.
:::

For the argument above to work, then, the space $B$ must be locally path-connected and semi-locally simply connected, in addition to being path-connected as we already assumed. Putting the discussion above together, we obtain the following result.

::: Theorem 11 (Fundamental theorem of covering spaces)
For a path-connected, locally path-connected, semi-locally simply connected space $B$, there exists an equivalence of categories

$$M:\Cov(B) \rightarrow \Fun(\Pi_1(B), \Set)$$

:::

For example, every path-connected topological manifold satisfies these conditions.

We now need to understand what $\Fun(\Pi_1(B), \Set)$ is. More generally, let us consider what a functor $\mathcal{G}\rightarrow \Set$ is for an arbitrary groupoid $\mathcal{G}$. By definition, it consists of

- a set $S_G$ for each object $G\in \mathcal{G}$, and
- a bijection $S_G \rightarrow S_H$ for each (iso)morphism $G \rightarrow H$ of $\mathcal{G}$.

This alone does not yet tell us what a functor $\mathcal{G}\rightarrow \Set$ really is, so let us look at the special case where $\mathcal{G}$ has only one object $\ast$, and hence every morphism of $\mathcal{G}$ is an automorphism of $\ast$. In other words, $\mathcal{G}$ is a group. Under this assumption, a functor $\mathcal{G}\rightarrow \Set$ consists of the following data.

- A set $S$ corresponding to the unique object of $\mathcal{G}$.
- A bijection $g\cdot-: S\rightarrow S$ corresponding to each automorphism $g:\ast \rightarrow \ast$.

As the notation suggests, this is precisely an action of the group $\mathcal{G}$. Thus $\Fun(\mathcal{G},\Set)$ consists precisely of the $\mathcal{G}$-sets, and the morphisms between them are the $\mathcal{G}$-equivariant maps. For a general groupoid $\mathcal{G}$, we simply have several groups acting separately on several sets, except that two isomorphic objects $G,H$ of $\mathcal{G}$ must act in the same way on their respective (isomorphic) sets $S_G$ and $S_H$.

Since the space $B$ is path-connected, the fundamental groupoid $\Pi_1(B)$ is a connected groupoid, and therefore $\Pi_1(B)$ is equivalent as a category to the group $\pi_1(B,x)$ for any $x\in B$. That is, a groupoid action of $\Pi_1(B)$ is nothing more than a group action of $\pi_1(B,x)$ replicated along the isomorphisms in the groupoid $\Pi_1(B)$. The information in [Theorem 11](#thm11){: data-lid="1wvxb" } above is therefore essentially contained in the skeleton, so let us consider
  
$$\sk(M):\sk(\Cov(B))\rightarrow \sk(\Fun(\Pi_1(B), \Set))$$

This is an equivalence that takes an isomorphism class of covering spaces to the monodromy functor $M_p$ up to natural isomorphism, that is, to a $\Pi_1(B)$-set up to isomorphism. In general, we have

$$\sk(\Fun(\Pi_1(B),\Set))\simeq\Fun(\sk(\Pi_1(B)), \Set)$$

Using once more that $B$ is path-connected, we obtain a categorical equivalence that takes an isomorphism class of covering spaces to a $\pi_1(B,x)$-set.

By [\[Algebraic Structures\] §Group Action, ⁋Theorem 14](/en/math/algebraic_structures/group_actions#thm14){: data-lid="fvy1a" } and its proof, any $G$-set $E$ decomposes into $G$-orbits. The $G$-action restricted to each orbit is transitive, and each orbit is isomorphic to $G/H$ with its canonical $G$-action, for some subgroup $H$ of $G$. By the definition of the monodromy functor, restricting to transitive group actions thus amounts to considering only *connected* covers. That is, there is an equivalence

$$\left\{\text{isomorphism classes of connected covering spaces of $B$}\right\}\simeq \left\{\text{transitive $\pi_1(B,x)$-sets}\right\}$$

Passing once more to the skeleton, which classifies transitive $\pi_1(B,x)$-sets up to isomorphism, we finally obtain the equivalence

$$\left\{\text{isomorphism classes of connected covering spaces of $B$}\right\}\simeq \left\{\text{conjugacy classes of subgroups of $\pi_1(B,x)$}\right\}$$

If we now order each side by the existence of a morphism from one element to another, both sides are simply partially ordered sets ([\[Category Theory\] §Category, ⁋Example 3](/en/math/category_theory/categories#ex3){: data-lid="9pgag" }), and this equivalence is an isomorphism of posets. We thus obtain the following result.

::: Corollary 12 (Fundamental theorem of covering spaces, classical version)
For a path-connected, locally path-connected, semi-locally simply connected space $B$, there exists a Galois correspondence between the set of isomorphism classes of connected covering spaces and the set of conjugacy classes of subgroups of $\pi_1(B)$. 
:::

Explicitly, a covering space $p:E \rightarrow B$ defines a subgroup via $\pi_1(p):\pi_1(E)\rightarrow \pi_1(B)$, and the result above follows because two transitive $G$-sets $X\cong G/H$ and $Y\cong G/K$ are isomorphic if and only if $H$ and $K$ are conjugate. If, instead of conjugacy classes of subgroups of $\pi_1(B,x)$, we consider the subgroups themselves, this amounts to choosing one of the isomorphic covering spaces. This is precisely the same as fixing a base point of $B$ and considering *pointed* covering maps $p:(E, y)\rightarrow (B,x)$, so that the elements of these isomorphism classes are viewed separately. That is, there is a Galois correspondence

$$\left\{\text{isomorphism classes of connected \textit{pointed} covering spaces of $B$}\right\}\simeq \left\{\text{subgroups of $\pi_1(B,x)$}\right\}$$

To put this in a slightly more familiar form, for any $H\leq \pi_1(B,x)$ we can construct the corresponding covering space $E_H$, and its automorphism group $\Aut(E_H/B)$ satisfies

$$\Aut(E_H/B)\cong N_{\pi_1(B,x)}(H)/H$$

We call this the *Deck transformation group* of $E_H$, and its elements *Deck transformations*.

The poset of (conjugacy classes of) subgroups of $\pi_1(B,x)$ has a minimal element $\left\{e\right\}$. By the Galois correspondence above, there is a corresponding covering space, the *universal cover* $\widetilde{B}$. Its Deck transformation group is isomorphic to $\pi_1(B,x)$, and $\widetilde{B}$ is simply connected.

## Seifert–van Kampen Theorem

For the nice spaces we know, we can sometimes compute the fundamental group or homology from the definition, but in most cases such a computation is excessively complicated or nearly impossible. Our idea is to compute the fundamental group of a large space by expressing it in terms of smaller spaces. 

The simplest case is when a space $X$ is the union $X=U\cup V$ of two open sets. Then by [\[Topology\] §Presheaves, ⁋Lemma 1](/en/math/topology/presheaves#lem1){: data-lid="txq8n" }, the diagram 

{% diagram Math/Algebraic_Topology/Covering_Spaces-4.svg width="7.65em" alt="union_as_colimit" %}

is a colimit diagram. Our goal in this case is to apply the fundamental groupoid functor $\Pi_1$ to this diagram and express $\Pi_1(X)$ in terms of $\Pi_1(U)$, $\Pi_1(V)$, and $\Pi_1(U\cap V)$. More generally, by [\[Topology\] §Presheaves, ⁋Lemma 1](/en/math/topology/presheaves#lem1){: data-lid="chsfk" }, for any open covering $(U_i)$ the diagram 
  
{% diagram Math/Algebraic_Topology/Covering_Spaces-5.svg width="17.41em" alt="general_union_colimit" %}

is a colimit diagram. Our claim is that if the fundamental groupoids of the $(U_i)$ and of their finite intersections are all known, then we can compute the fundamental groupoid $\Pi_1(X)$ from them.

::: Theorem 13 (Seifert–van Kampen)
Let $\mathcal{O}=(U_i)$ be an open cover of a topological space $X$, and assume that every finite intersection of elements of $\mathcal{O}$ again belongs to $\mathcal{O}$. Then the colimit of the $\mathcal{O}$-shaped diagram $\Pi_1:\mathcal{O}\rightarrow\Grpd$ exists and is isomorphic to $\Pi_1(X)$. 
:::
::: Proof
We must show that for any groupoid $\mathcal{G}\in\Grpd$ and any cocone $\lambda:\Pi_1\vert_\mathcal{O}\Rightarrow \mathcal{G}$, there exists a unique $\widetilde{\lambda}:\Pi_1(X)\rightarrow \mathcal{G}$ such that $\widetilde{\lambda}$ agrees with $\lambda_U$ for each $U\in \mathcal{O}$. On objects the definition is clear: for each $x\in X$, choose $U$ with $x\in U$; since $\lambda_U$ is defined on $U$, we can set $\widetilde{\lambda}(x)$ to be the value $\lambda_U(x)$. Morphisms can be treated similarly. For a path $f$ completely contained in some $U\in \mathcal{O}$, the value is well-defined for the same reason as above, and the only remaining question is how to define $\widetilde{\lambda}$ on a path that is not contained in a single $U\in \mathcal{O}$. In that case we can simply use concatenation of paths, and it suffices to show that this is always possible and well-defined. 
:::

As in the derivation of [Corollary 12](#cor12){: data-lid="owd7a" } above, we now apply this theorem at a single object, which replaces $\Grpd$ by $\Grp$. Since pushouts in $\Grp$ are amalgamated free products, we obtain the following result. 

::: Corollary 14 (Seifert–van Kampen theorem, classical version)
Suppose that a topological space $X$ is the union of two path-connected open subsets $U,V$, and that $U\cap V$ is nonempty and path-connected. Then the diagram

{% diagram Math/Algebraic_Topology/Covering_Spaces-6.svg width="19.00em" alt="van_Kampen" %}

is a pushout diagram, and the resulting map $\pi_1(U)\ast_{\pi_1(U\cap V)}\pi_1(V)\rightarrow \pi_1(X)$ is an isomorphism. 
:::

--- 

**References**

**[Hat]** A. Hatcher, *Algebraic Topology*. Cambridge University Press, 2022.  
**[May]** J. P. May, *A concise course in algebraic topology*.  
**[Mun]** James Munkres, *Topology*. Prentice Hall, 2000.  
**[Tao]** Terence Tao, [van Kampen's theorem via covering spaces](https://terrytao.wordpress.com/2012/10/28/van-kampens-theorem-via-covering-spaces/).

---
