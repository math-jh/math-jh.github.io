---
title: "Stacks"
description: "Motivated by the fact that moduli problems take values in groupoids, we define stacks. We discuss fibered categories, descent over a site, and stackification."
excerpt: "The definition of a stack via groupoids and descent"

categories: [Math / Stacks]
permalink: /en/math/stacks/fibered_categories_and_stacks
sidebar: 
    nav: "stacks-en"

date: 2026-08-30
weight: 2
translated_at: 2026-09-02T06:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-05T19:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The stacks we will study come essentially from moduli problems. A typical example is the problem of classifying principal $G$-bundles, or vector bundles of rank $r$, over a topological space $X$, which we saw in [\[Algebraic Topology\] §Classifying Spaces, ⁋Theorem 8](/en/math/algebraic_topology/classifying_spaces#thm8){: data-lid="4ipsq" }. The main benefit of the functor of points introduced in [\[Schemes\] §Functor of Points](/en/math/scheme_theory/functor_of_points){: data-lid="86kzw" } is that, in the algebro-geometric form of this problem, we can regard a correspondence such as

$$F:\Sch^\op\rightarrow \Set;\qquad T\mapsto \{\text{principal $G$-bundles over $T$}\}$$

as a functor in its own right and then ask whether it is actually represented by a scheme. As written, however, this formula does not define a functor. To make the correspondence functorial, we must use the pullback $f^\ast P$ along a morphism $f:Y\rightarrow X$ to carry a bundle over $X$ to one over $Y$, but a pullback bundle is by its very nature determined only up to unique isomorphism.

In topology, the solution was simple. Instead of the naive correspondence above, we work entirely in $\hTop$, that is, we consider the correspondence

$$X\mapsto \{\text{principal $G$-bundles over $X$}\}/{\cong}$$

The key result of this theory was that there exists a universal bundle $\E G\rightarrow\B G$ over the classifying space $\B G$ of $G$, and that pulling it back gives a bijection

$$[X,\B G]\xrightarrow{\sim}\{\text{principal $G$-bundles over $X$}\}/{\cong};\qquad [f]\mapsto[f^\ast\E G]$$

What makes this work is that $\E G$ is contractible. If the pullbacks along two classifying maps are isomorphic, then the two $G$-equivariant maps from that bundle to $\E G$ are homotopic, and therefore so are the two classifying maps. In other words, the classification theorem says that two sets are equal: one obtained by killing bundle isomorphisms, and the other by killing homotopies between morphisms, each through an equivalence relation.

The problem is that the language of algebraic geometry is more rigid than that of topology and cannot accommodate homotopies in this way. The solution is not to kill the isomorphisms but to keep all of them, and the moduli functor $F$ then becomes $\Grpd$-valued rather than $\Set$-valued.

## Groupoids

We first recall the following definition.

::: Definition 1
A category $\mathcal{G}$ is a *groupoid* if every morphism of $\mathcal{G}$ is an isomorphism. ([\[Category Theory\] §Category, ⁋Definition 11](/en/math/category_theory/categories#def11){: data-lid="wf47x" })
:::

In [\[Category Theory\] §Category, ⁋Definition 10](/en/math/category_theory/categories#def10){: data-lid="mosoa" }, we defined a group as a category with a single object in which every morphism is an isomorphism. Thus, for an object $x$ of a groupoid $\mathcal{G}$, the set $\Aut_\mathcal{G}(x)=\Hom_\mathcal{G}(x, x)$ forms a group under composition, which we call the *automorphism group* of $x$. We write $\Grpd$ for the category whose objects are groupoids and whose morphisms are functors between them.

A groupoid can thus be viewed as a generalization of a group, but that is not the whole story. What will be useful to us is that it can also be viewed as a generalization of a set, since any set is a category whose only morphisms are identities. Like a set, a groupoid $\mathcal{G}$ has many objects, but it also records the isomorphisms between them.

In the example from the introduction, all principal $G$-bundles over a fixed space $X$ together form a groupoid. Taking isomorphism classes, and keeping only one representative of each, corresponds to choosing a skeleton $\sk\mathcal{G}$ of the groupoid $\mathcal{G}$. That is, $\sk \mathcal{G}$ is the same as the collection of isomorphism classes of $\mathcal{G}$. Since a skeleton is a full subcategory, it still preserves the automorphism group $\Aut_\mathcal{G}(x)$ of each representative $x$. Once we forget these automorphisms as well, we are left with a discrete groupoid, that is, a set.

::: Example 2
The following are the examples of groupoids that we will examine in detail.

1. For a fixed scheme $T$, the category whose objects are the line bundles over $T$ and whose morphisms are the isomorphisms of $\mathcal{O}_T$-modules between them is a groupoid, and the automorphism group of each object $\mathcal{L}$ is $\Aut(\mathcal{L})=\Gamma(T, \mathcal{O}_T)^\ast=\mathbb{G}_m(T)$. The set of isomorphism classes of this groupoid, taken as above, is precisely the Picard group $\Pic(T)$, and passing to it forgets the automorphism group $\mathbb{G}_m(T)$.
2. Another familiar example is the *fundamental groupoid* $\Pi_1(X)$ of a topological space $X$. ([\[Algebraic Topology\] §Homotopy, ⁋Definition 11](/en/math/algebraic_topology/homotopy#def11){: data-lid="aja10" }) This is the category whose objects are points and whose morphisms are homotopy classes of paths, and the automorphism group at a point is exactly the fundamental group $\pi_1(X,x)$.
3. A trivial example, from our point of view, is any functor $F:\mathcal{C}^\op \rightarrow \Set$, which is the special case where each $T$ is assigned a discrete groupoid $F(T)$. That is, a $\Set$-valued functor is a special case of a $\Grpd$-valued functor.
:::

The first example is the one we will mainly study. In general, $\Pic(T)$ may contain a nontrivial line bundle $\mathcal{L}$, but $\mathcal{L}$ is locally trivial by the definition of a line bundle. As we saw in [\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 11](/en/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="3qlfa" }, given trivial line bundles over the members of a covering, together with isomorphisms between them over the overlaps as a descent datum, effective descent yields a single global line bundle. The transition data for gluing the $\mathbb{G}_m$-torsors of [\[Schemes\] §Group Schemes, ⁋Example 15](/en/math/scheme_theory/group_schemes#ex15){: data-lid="z5w01" } are precisely these isomorphisms. Therefore, to distinguish line bundles that all look locally trivial, we must keep a record of these isomorphisms.

## Pseudofunctors

Let us return to the moduli functor $F$ of principal $G$-bundles from the introduction. Intuitively, the reason we had to pass from the sets it produced to isomorphism classes was the pullback, and making the functor $\Grpd$-valued does not by itself resolve this. To obtain functoriality of $F$ in the strict sense, we must properly define the pullback

$$f^\ast=F(f): F(V)\rightarrow F(U)$$

that provides it. In other words, for each morphism $f: U\rightarrow V$ and each object over $V$, we must make a *choice* that consistently picks out a representative of the pullback. However we make these choices, the pullback along a composite of two morphisms

$$U\overset{f}{\rightarrow}V\overset{g}{\rightarrow}W$$

is *no longer* equal to the composite of the two pullbacks, and we must settle for the existence of an isomorphism 

$$\varepsilon_{f, g}: f^\ast g^\ast P \xRightarrow{\sim} (g\circ f)^\ast P$$

between the two. The idea of a pseudofunctor is to take all of these as part of the data and to require that they be consistent with one another.

::: Definition 3
A *pseudofunctor* $F:\mathcal{C}^\op \rightarrow \Grpd$ on a category $\mathcal{C}$ consists of the following data.

1. For each object $U\in \mathcal{C}$, a groupoid $F(U)$,
2. for each morphism $f: U \rightarrow V$, a functor $f^\ast: F(V) \rightarrow F(U)$,
3. for each composable pair $U\overset{f}{\rightarrow}V\overset{g}{\rightarrow}W$, a natural isomorphism 
    
    $$\varepsilon_{f, g}: f^\ast\circ g^\ast \xRightarrow{\sim} (g\circ f)^\ast,$$

    and for each object $U$, a natural isomorphism

    $$\eta_U:\id_{F(U)}\xRightarrow{\sim}(\id_U)^\ast.$$

These must satisfy the following compatibility conditions. 

> For three morphisms $U\overset{f}{\rightarrow}V\overset{g}{\rightarrow}W\overset{h}{\rightarrow}Z$,
> 
> $$\varepsilon_{f, h\circ g}\circ(\id_{f^\ast}\ast \varepsilon_{g, h})=\varepsilon_{g\circ f, h}\circ(\varepsilon_{f, g}\ast \id_{h^\ast})$$
> 
> and for any morphism $f: U\rightarrow V$,
> 
> $$\varepsilon_{f, \id_V}\circ(\id_{f^\ast}\ast \eta_V)=\id_{f^\ast},\qquad \varepsilon_{\id_U, f}\circ(\eta_U\ast \id_{f^\ast})=\id_{f^\ast}$$
:::

The data and conditions of Definition 3 can be visualized as follows. First, the natural isomorphisms $\varepsilon_{f,g}$ and $\eta_U$ in item 3 are 2-morphisms between the two paths in each of the following diagrams, respectively.

{% diagram Math/Stacks/Fibered_Categories_and_Stacks-1.svg width="29.24em" alt="Composition isomorphisms and identity isomorphisms" %}

The symbol $\ast$ in the compatibility conditions denotes the horizontal composition of $2$-morphisms. For example, the first equation means that the diagram

{% diagram Math/Stacks/Fibered_Categories_and_Stacks-2.svg width="17.87em" alt="Associativity coherence" %}

commutes, and the second pair of equations means that the diagrams

{% diagram Math/Stacks/Fibered_Categories_and_Stacks-3.svg width="25.39em" alt="unit coherence" %}

commute. If all the $\varepsilon_{f, g}$ and $\eta_U$ are identities, then $F$ is not merely a pseudofunctor but an ordinary functor $\mathcal{C}^\op \rightarrow \Grpd$. In this case we call $F$ a *strict* functor. 

The definition is rather long and complicated, but the essential point, as we saw above, is that it includes as extra data a choice of a concrete pullback for each $f: U\rightarrow V$ and each object. Such a choice is called a *cleavage*. 

## Categories Fibered in Groupoids

Pseudofunctors are a familiar kind of object in that they generalize presheaves $\mathcal{C}^\op\rightarrow \Set$, but using them in serious computations already means keeping track of two kinds of isomorphisms. The categories fibered in groupoids that we treat in this section carry essentially the same data, but instead of recording each choice of isomorphism as above, they hide these choices inside Cartesian diagrams.

The basic idea is as follows. Instead of keeping a separate groupoid $F(U)$ for each object $U$, as we did earlier, we collect the objects of all the $F(U)$ into a single category $\mathcal{F}$. To recover the original $F(U)$, we then need a projection functor $P: \mathcal{F}\rightarrow \mathcal{C}$ that tells us which $U$ each object lies over. The key idea of this point of view is that the pullback $f^\ast$ enters as a *Cartesian morphism* in $\mathcal{F}$, and it is precisely the universal property of this Cartesian morphism that hides the choices of isomorphisms above.

::: Definition 4
Fix a functor $P:\mathcal{F}\rightarrow \mathcal{C}$. A morphism $\varphi: \xi\rightarrow \eta$ of $\mathcal{F}$ is a *lift* of a morphism $f: U\rightarrow V$ of $\mathcal{C}$ if $P(\varphi)=f$. A lift $\varphi$ of $f$ is called a *Cartesian morphism* (or *Cartesian lift*) if it satisfies the following universal property.

> Let $\zeta$ be any object of $\mathcal{F}$. For any morphisms $\psi:\zeta \rightarrow \eta$ and $h: P(\zeta)\rightarrow U$ satisfying $f\circ h=P(\psi)$, there exists a unique lift $\chi:\zeta \rightarrow \xi$ of $h$ such that $\varphi\circ \chi=\psi$.
:::

The following diagram gives a rough idea of why the name Cartesian morphism is justified.

{% diagram Math/Stacks/Fibered_Categories_and_Stacks-4.svg width="14.24em" alt="Universal property of a cartesian morphism" %}

By this universal property, an object $\xi$ satisfying the condition, if it exists, is determined up to unique isomorphism, and this is how $\varepsilon$ and $\eta$ are hidden. We write $f^\ast \eta$ for this $\xi$ and call it the *pullback* of $\eta$ along $f$. If we now require that every morphism decompose through such pullbacks and that each fiber be a groupoid, we obtain the notion of a *category fibered in groupoids*.

::: Definition 5
A functor $P:\mathcal{F} \rightarrow \mathcal{C}$ is a *category fibered in groupoids* if it satisfies the following two conditions.

1. For any morphism $f: U \rightarrow V$ and any object $\eta$ over $V$, there exists a Cartesian morphism $\varphi:\xi \rightarrow \eta$ with codomain $\eta$ that is a lift of $f$.
2. Every morphism of $\mathcal{F}$ is Cartesian.

In this case, for an object $U\in \mathcal{C}$, the subcategory of $\mathcal{F}$ consisting of the objects lying over $U$ and the morphisms that are lifts of $\id_U$ is called the *fiber* $\mathcal{F}(U)$ over $U$.
:::

A *cleavage* is a choice of one Cartesian lift $f^\ast\eta\rightarrow\eta$ for each morphism $f:U\rightarrow V$ and each object $\eta\in\mathcal{F}(V)$. By the universal property, pullbacks are unique only up to isomorphism, and a cleavage consistently picks actual representatives among them so that we can define a pullback functor.

::: Proposition 6
For a CFG $P:\mathcal{F} \rightarrow \mathcal{C}$, the following hold.

1. Each fiber $\mathcal{F}(U)$ is a groupoid.
2. A choice of cleavage defines a functor $f^\ast:\mathcal{F}(V) \rightarrow \mathcal{F}(U)$ for each morphism $f:U\rightarrow V$, and a different choice changes this functor only up to canonical natural isomorphism. Moreover, for composable $U\xrightarrow{f}V\xrightarrow{g}W$ there is a canonical natural isomorphism $f^\ast\circ g^\ast\cong(g\circ f)^\ast$.
:::
::: Proof
1. Let $\alpha:\xi \rightarrow \eta$ be a lift of $\id_U$. Since every morphism of $\mathcal{F}$ is Cartesian, so is $\alpha$. Applying its universal property to $\psi=\id_\eta$ and $h=\id_U$, we obtain a unique $\theta:\eta \rightarrow \xi$ satisfying $\alpha\circ \theta=\id_\eta$ and $P(\theta)=\id_U$, which is a right inverse of $\alpha$. In the same way, $\theta$ is also a Cartesian morphism, so its universal property gives $\theta':\xi \rightarrow \eta$ satisfying $\theta\circ \theta'=\id_\xi$ and $P(\theta')=\id_U$. Now $\alpha\circ \theta=\id_\eta$ gives

    $$\alpha=(\alpha\circ \theta)\circ \theta'=\theta'$$

    so $\alpha$ and $\theta$ are inverses of each other. That is, every morphism of $\mathcal{F}(U)$ is invertible, so $\mathcal{F}(U)$ is a groupoid.

2. Fix a cleavage. This gives a Cartesian lift $\varphi_\eta:f^\ast \eta\rightarrow\eta$ for each $\eta\in \mathcal{F}(V)$. Let $\beta:\eta \rightarrow \eta'$ be a morphism of $\mathcal{F}(V)$. Applying the universal property of the Cartesian morphism $\varphi_{\eta'}:f^\ast \eta' \rightarrow \eta'$ to the composite $\beta\circ \varphi_\eta:f^\ast \eta \rightarrow \eta'$ and $h=\id_U$, we obtain a unique $\theta:f^\ast \eta \rightarrow f^\ast \eta'$ satisfying $\varphi_{\eta'}\circ \theta=\beta\circ \varphi_\eta$ and $P(\theta)=\id_U$, and we define $f^\ast\beta$ to be this morphism. By uniqueness, it is easy to show that $f^\ast(\beta'\circ \beta)=f^\ast \beta'\circ f^\ast \beta$ and $f^\ast \id=\id$, so $f^\ast$ is a functor.

    If we had chosen a different cleavage $\widetilde{\varphi}_\eta:\widetilde{f^\ast \eta}\rightarrow\eta$ instead, the universal properties of the two Cartesian morphisms would give an isomorphism $\widetilde{f^\ast \eta}\cong f^\ast \eta$ natural in $\eta$.

    Finally, the composite $f^\ast g^\ast \eta \rightarrow g^\ast \eta \rightarrow \eta$ is a Cartesian morphism lying over $g\circ f$, and so is $(g\circ f)^\ast \eta \rightarrow \eta$. The universal property therefore gives an isomorphism $f^\ast g^\ast \eta\cong(g\circ f)^\ast \eta$.
:::

That is, a CFG together with a cleavage recovers a pseudofunctor, and a different cleavage changes this pseudofunctor only up to canonical natural isomorphism. We will show that, conversely, a pseudofunctor also gives a CFG and that the two constructions are inverse to each other, so the two descriptions carry essentially the same information.

To state this correspondence precisely, we must first determine what kind of object pseudofunctors and CFGs form when collected together, and for this we must look at what kind of object the target $\Grpd$ is. Since $\Grpd$ is a category of categories, the way to avoid losing information is to view it as a $2$-category. The most transparent example of why this is really necessary is the following. Let $\ast$ be the terminal groupoid and $\mathcal{G}$ an arbitrary groupoid. A functor $\ast\rightarrow \mathcal{G}$ is a choice of an object of $\mathcal{G}$, and a natural transformation between two such functors is the same as a morphism between the two objects. Therefore

$$\Fun(\ast,\mathcal{G})\simeq\mathcal{G}$$

If we view $\Grpd$ only as an ordinary category, however, $\Hom_{\Grpd}(\ast,\mathcal{G})$ retains only the set of objects of $\mathcal{G}$ and loses the isomorphisms and automorphisms between them, which defeats the purpose of passing from $\Set$ to $\Grpd$ in the first place.

We therefore view $\Grpd$ as a $2$-category, or more precisely as a $(2,1)$-category. It is then natural to view the pseudofunctors with target $\Grpd$ as a $2$-category too, with pseudonatural transformations as the $1$-morphisms and modifications between them as the $2$-morphisms. Indeed, it is because the target $\Grpd$ has such $2$-morphisms that the canonical natural isomorphisms $\varepsilon_{f,g}$ and $\eta_U$ of a pseudofunctor can be recorded as coherence data. For the same reason, our correspondence ([Theorem 8](#thm8){: data-lid="202jl" }) will be a $2$-equivalence between $2$-categories, and to state it we must first define $1$-morphisms and $2$-morphisms between CFGs.

::: Definition 7
A *morphism* between two CFGs $P:\mathcal{F} \rightarrow \mathcal{C}$ and $Q:\mathcal{G} \rightarrow \mathcal{C}$ is a functor $G:\mathcal{F} \rightarrow \mathcal{G}$ satisfying $Q\circ G=P$. A *2-morphism* between two morphisms $G, G':\mathcal{F} \rightarrow \mathcal{G}$ is a natural transformation $\alpha: G\Rightarrow G'$ each of whose components $\alpha_\xi$ lies over $\id_{P(\xi)}$.
:::

One can easily check that a morphism between CFGs sends Cartesian morphisms to Cartesian morphisms. With the definition above, CFGs form a 2-category. The condition that each component of a $2$-morphism lies over $\id$ means that it is a morphism inside some fiber $\mathcal{G}(U)$. Since $\mathcal{G}(U)$ is a groupoid by [Proposition 6](#prop6){: data-lid="pof0e" }, a $2$-morphism is always a natural isomorphism. The following then holds.

::: Theorem 8 (Grothendieck)
The 2-category of CFGs over a category $\mathcal{C}$ and the 2-category of pseudofunctors $\mathcal{C}^\op \rightarrow \Grpd$ are 2-equivalent.
:::

We omit the proof, but the *Grothendieck construction* $\int_\mathcal{C}F$ corresponding to a pseudofunctor $F$ is already familiar. ([\[Category Theory\] §Representable Functors, ⁋Definition 7](/en/math/category_theory/representable_functors#def7){: data-lid="7rb34" }) The objects of this category are pairs $(U, x)$ with $U\in \mathcal{C}$ and $x\in F(U)$. A morphism from $(U, x)$ to $(V, y)$ is a pair $(f, \alpha)$, where $f: U \rightarrow V$ is a morphism and $\alpha: x\xrightarrow{\sim}f^\ast y$ is an isomorphism in $F(U)$. The projection $(U, x)\mapsto U$ makes this category into a CFG.

In any case, [Theorem 8](#thm8){: data-lid="riaxf" } allows us to describe a *groupoid varying over a base category* either as a pseudofunctor or as a CFG. From now on we use whichever language suits the context. In particular, we state definitions cleanly in terms of CFGs, but carry out concrete computations with the pseudofunctor notation, such as the pullback $f^\ast$ and $x\vert_V$. The following examples are the main objects of this post.

::: Example 9
1. For a fixed object $X\in \mathcal{C}$, the slice category $\mathcal{C}_{/X}$ with the projection $P:(T \rightarrow X)\mapsto T$ is a CFG. By definition, its fiber $\mathcal{C}_{/X}(T)$ over $T$ is the set of morphisms $\Hom_\mathcal{C}(T, X)$ viewed as a discrete groupoid, and this is the CFG corresponding to the functor of points $h_X$.

2. Let $\mathcal{QCoh}$ be the category whose objects are pairs $(T, \mathcal{F})$ of a scheme $T$ and a quasi-coherent sheaf $\mathcal{F}$ on it. A morphism from $(T, \mathcal{F})$ to $(T', \mathcal{F}')$ is a pair $(f, \alpha)$ of a morphism $f: T \rightarrow T'$ and an isomorphism $\alpha: \mathcal{F}\xrightarrow{\sim}f^\ast \mathcal{F}'$ of quasi-coherent sheaves. With the projection $(T, \mathcal{F})\mapsto T$, this is a CFG, and its fiber $\mathcal{QCoh}(T)$ over $T$ is the groupoid $\QCoh(T)$ of quasi-coherent sheaves on $T$. Here $\QCoh(T)$ has only isomorphisms as morphisms.

3. As with the principal $G$-bundles of the introduction, we can consider the category whose objects are the $T$-families of some geometric object and whose morphisms are the isomorphisms between these families. With a projection as in the two cases above, this gives a CFG. Such a situation is called a *moduli problem*.
:::

## Descent

If we write a moduli problem as a set-valued presheaf $F$ as in the introduction, *solving* it means finding a geometric object $X$ whose functor of points $h_X$ is naturally isomorphic to $F$. By changing the target to $\Grpd$, we have obtained a language that remembers both the families and the isomorphisms between them, but this alone does not guarantee representability or local-to-global properties.

In this section we show that the question of representability is closely related to the moduli functor being a sheaf. To speak of the sheaf condition, we must first put a topology on the base category. None of the definitions so far used a topology, so there is no guarantee that compatible objects and isomorphisms over a covering glue to a global object. A stack is a $\Grpd$-valued sheaf, obtained by imposing on a CFG a descent condition for the coverings of [§Grothendieck Topologies, ⁋Definition 6](/en/math/stacks/grothendieck_topology#def6){: data-lid="memtv" }.

Throughout this section $(\mathcal{C}, \tau)$ is a site, and we describe its topology by a pretopology of covering families $\{U_i \rightarrow U\}$. ([§Grothendieck Topologies, ⁋Definition 4](/en/math/stacks/grothendieck_topology#def4){: data-lid="aqaxp" }) When working with a CFG $P:\mathcal{F} \rightarrow \mathcal{C}$, we also fix a cleavage, and use the pullback $f^\ast$ along $f: V\rightarrow U$ and the restriction $x\vert_V=f^\ast x$.

::: Definition 10
Let $P:\mathcal{F} \rightarrow \mathcal{C}$ be a CFG, $U\in \mathcal{C}$ an object, and $x, y\in \mathcal{F}(U)$ two objects. The *Isom presheaf* over $U$ is the presheaf defined by

$$\rIsom_U(x, y):(\mathcal{C}_{/U})^\op \rightarrow \Set;\qquad (f: V \rightarrow U)\mapsto \Hom_{\mathcal{F}(V)}(f^\ast x, f^\ast y)$$

on the slice site $\mathcal{C}_{/U}$.
:::

The restriction map of this presheaf for a morphism $g: W \rightarrow V$ of $\mathcal{C}_{/U}$ is induced by the pullback $g^\ast$ and the isomorphism $g^\ast f^\ast\cong(f\circ g)^\ast$. Concretely, restricting an isomorphism $\beta: f^\ast x\xrightarrow{\sim}f^\ast y$ over $V$ to $W$ yields

$$g^\ast\beta: g^\ast f^\ast x\rightarrow g^\ast f^\ast y$$

This is an isomorphism since $g^\ast$ is a functor, and identifying both ends via $g^\ast f^\ast\cong(f\circ g)^\ast$ makes it an element of $\rIsom_U(x,y)(W)$.

In the strategy explained earlier, a CFG plays the role of a $\Grpd$-valued presheaf. To make it into a $\Grpd$-valued sheaf, we must be able to glue the local fiber groupoids over a covering into a single global one. Since a groupoid consists of objects and the isomorphisms between them, this involves both the problem of gluing morphisms and the problem of gluing objects.

First consider the problem of gluing morphisms. For two fixed objects $x,y\in\mathcal{F}(U)$, $\rIsom_U(x,y)$ is the presheaf of local isomorphisms between their restrictions. Here the source and target of the local isomorphisms are already given as restrictions of the global objects $x,y$. To say that this presheaf is a sheaf means that local isomorphisms over a covering glue to a unique global isomorphism whenever they agree on the overlaps. This is descent for morphisms, and it corresponds to full faithfulness in the categorical equivalence of [\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 6](/en/math/scheme_theory/faithfully_flat_descent#thm6){: data-lid="a9deb" }.

In the problem of gluing objects, no global object is given in advance. We must therefore specify not only an object $x_i$ over each $U_i$, but also isomorphisms $\varphi_{ij}$ identifying these objects over the overlaps $U_{ij}$. The isomorphisms specify how to glue the $x_i$, and when they satisfy the cocycle condition we obtain a descent datum. Effective descent for objects asks whether this descent datum comes from restricting an actual global object, and it corresponds to essential surjectivity in the categorical equivalence above. Full faithfulness alone does not imply essential surjectivity, so being able to glue morphisms does not by itself mean that we can glue objects. This carries the descent datum of [\[Schemes\] §Faithfully Flat Descent, ⁋Definition 4](/en/math/scheme_theory/faithfully_flat_descent#def4){: data-lid="nqy0f" } over to an arbitrary CFG.

We first fix the notation for the next definition. Given a covering family $\{f_i: U_i \rightarrow U\}_{i\in I}$, we write

$$U_{ij}=U_i\times_U U_j,\qquad U_{ijk}=U_i\times_U U_j\times_U U_k$$

and so on, and denote the pullback along a projection such as $\pr: U_{ij} \rightarrow U_i$ by $\vert_{U_{ij}}$.

::: Definition 11
Let $P:\mathcal{F} \rightarrow \mathcal{C}$ be a CFG and $\{f_i: U_i \rightarrow U\}_{i\in I}$ a covering family. A *descent datum* for this covering consists of

1. an object $x_i\in \mathcal{F}(U_i)$ for each $i$, and
2. an isomorphism $\varphi_{ij}: x_j\vert_{U_{ij}}\xrightarrow{\sim}x_i\vert_{U_{ij}}$ in $\mathcal{F}(U_{ij})$ for each pair $(i, j)$,

satisfying the *cocycle condition* $\varphi_{ik}\vert_{U_{ijk}}=\varphi_{ij}\vert_{U_{ijk}}\circ \varphi_{jk}\vert_{U_{ijk}}$ over $U_{ijk}$.
:::

As with descent for schemes, a descent datum is called *effective* if there exist an object $x\in \mathcal{F}(U)$ and isomorphisms $\psi_i: x\vert_{U_i}\rightarrow x_i$ such that $\varphi_{ij}\circ(\psi_j\vert_{U_{ij}})=\psi_i\vert_{U_{ij}}$ over each $U_{ij}$. That is, gluing along the descent datum yields an actual object $x$. In faithfully flat descent, descent data for modules were always effective ([\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 6](/en/math/scheme_theory/faithfully_flat_descent#thm6){: data-lid="48acc" }), but for a general CFG, effectivity is a separate condition. Combining these two conditions, we define stacks as follows.

::: Definition 12
Let $P:\mathcal{F} \rightarrow \mathcal{C}$ be a CFG over a site $(\mathcal{C}, \tau)$.

1. $\mathcal{F}$ is a *prestack* if, for any $U$ and $x, y\in \mathcal{F}(U)$, the presheaf $\rIsom_U(x, y)$ is a sheaf on $\mathcal{C}_{/U}$. ([§Grothendieck Topologies, ⁋Definition 9](/en/math/stacks/grothendieck_topology#def9){: data-lid="tnyyr" })
2. $\mathcal{F}$ is a *stack* if it is a prestack and every descent datum for any covering family is effective.
:::

In terms of the pseudofunctor $F:\mathcal{C}^\op\rightarrow\Grpd$ corresponding to $\mathcal{F}$ by [Theorem 8](#thm8){: data-lid="d58tn" }, Definition 12 can be expressed as a single equivalence condition. Fix a covering $\mathcal{U}=\{U_i\rightarrow U\}$, and write $\Desc_F(\mathcal{U})$ for the groupoid whose objects are the descent data of [Definition 11](#def11){: data-lid="lbxrq" }. A morphism between two descent data $(x_i,\varphi_{ij})$ and $(y_i,\psi_{ij})$ is a family of local morphisms $\theta_i:x_i\rightarrow y_i$ satisfying $\psi_{ij}\circ\theta_j=\theta_i\circ\varphi_{ij}$ on each overlap.

Restricting a global object $x\in F(U)$ to each $U_i$ and using the canonical comparison isomorphisms of the pseudofunctor on double overlaps produces a descent datum. This defines a restriction functor

$$F(U)\rightarrow\Desc_F(\mathcal{U})$$

The stack condition of Definition 12 is equivalent to this functor being an equivalence of groupoids for every covering $\mathcal{U}$. Its full faithfulness is the prestack condition that local morphisms glue uniquely to a global morphism, and its essential surjectivity is the condition that every descent datum is effective.

In one sentence, then, a stack is a $\Grpd$-valued sheaf on a site, or more precisely, a sheaf in the 2-categorical sense. In particular, when the target is $\Set$, as for the earlier set-valued moduli functors, each fiber is a discrete groupoid, and the equivalence condition above reduces to the ordinary sheaf condition. The following proposition makes this precise.

::: Proposition 13
Let $P:\mathcal{F} \rightarrow \mathcal{C}$ be a CFG all of whose fibers $\mathcal{F}(U)$ are discrete groupoids. Then $\mathcal{F}$ corresponds to some presheaf $F:\mathcal{C}^\op \rightarrow \Set$. In this case, $\mathcal{F}$ is a prestack if and only if $F$ is a separated presheaf, and $\mathcal{F}$ is a stack if and only if $F$ is a sheaf.
:::
::: Proof
Since the fibers are discrete, the pseudofunctor of [Theorem 8](#thm8){: data-lid="f8f0r" } is a strict functor $F:\mathcal{C}^\op \rightarrow \Set$ (viewing $\Set$ as the category of discrete groupoids). For two objects $x, y\in \mathcal{F}(U)=F(U)$, the set $\Hom_{\mathcal{F}(V)}(x\vert_V, y\vert_V)$ is a one-element set if $x\vert_V=y\vert_V$ and empty otherwise. Hence $\rIsom_U(x, y)$ is a sheaf precisely when $x, y$ agree on $U$ as soon as they agree on each $U_i$ of a covering (the overlap condition holds vacuously). This is the uniqueness of amalgamations in $F$. ([§Grothendieck Topologies, ⁋Definition 9](/en/math/stacks/grothendieck_topology#def9){: data-lid="i58cr" })

Next, consider effective descent. In a discrete fiber, each isomorphism $\varphi_{ij}$ can only be the identity, so a descent datum is just a family $(x_i)$ satisfying $x_i\vert_{U_{ij}}=x_j\vert_{U_{ij}}$, that is, a matching family of $F$. It is effective if and only if an amalgamation $x\in F(U)$ exists. Hence every descent datum is effective if and only if every matching family of $F$ has an amalgamation, and together with the prestack condition this is exactly the sheaf condition. ([§Grothendieck Topologies, ⁋Proposition 10](/en/math/stacks/grothendieck_topology#prop10){: data-lid="2jffk" })
:::

This gives the following corollary, which is important for our purposes.

::: Corollary 14
Let $(\mathcal{C}, \tau)$ be a subcanonical site. Then for any object $X\in\mathcal{C}$, the functor of points $h_X$ is a sheaf, and the corresponding representable CFG $\mathcal{C}_{/X}$ is a stack.
:::
::: Proof
By definition, every representable presheaf $h_X$ on a subcanonical site is a sheaf. It therefore suffices to apply [Proposition 13](#prop13){: data-lid="3o3pm" } to the CFG $\mathcal{C}_{/X}$ of [Example 9](#ex9){: data-lid="0w65l" }.
:::

By [§Grothendieck Topologies, ⁋Theorem 14](/en/math/stacks/grothendieck_topology#thm14){: data-lid="fr57a" }, the corollary above applies in particular to the fpqc site. That is, the functor of points of any scheme is a sheaf, and the corresponding CFG is a stack. More generally, by [Proposition 13](#prop13){: data-lid="st33h" }, if a set-valued presheaf $F$ is a sheaf, then viewing each $F(U)$ as a discrete groupoid yields a stack. For moduli problems without automorphisms, then, the results so far apply almost for free.

## Examples of Stacks

We now construct concrete stacks. The most fundamental example is the CFG of quasi-coherent sheaves from [Example 9](#ex9){: data-lid="7umnk" }, and the fact that it is a stack is a direct translation of faithfully flat descent.

::: Theorem 15
Take the base site to be the fpqc site on $\Sch$ (or $\Sch_{/S}$). ([\[Schemes\] §Faithfully Flat Descent, ⁋Definition 9](/en/math/scheme_theory/faithfully_flat_descent#def9){: data-lid="atezg" }) Then the CFG $\mathcal{QCoh}$ of quasi-coherent sheaves from [Example 9](#ex9){: data-lid="apoj5" } is a stack.
:::
::: Proof
We reduce the prestack condition and effectivity in turn to faithfully flat descent. Both conditions concern fpqc coverings. Using quasi-compactness to choose a finite subcover and taking its disjoint union, we reduce to the case of a single affine faithfully flat morphism $\Spec B \rightarrow \Spec A$.

We first prove the prestack condition. For two quasi-coherent sheaves $\mathcal{F}, \mathcal{G}$ on $T=\Spec A$, that is, two $A$-modules $M, N$, we must show that the presheaf $\rIsom_T(\mathcal{F}, \mathcal{G})$ is a sheaf. It suffices to show that the homomorphism presheaf

$$(\Spec A' \rightarrow \Spec A)\mapsto \Hom_{A'}(M\otimes_A A', N\otimes_A A')$$

is a sheaf, because the isomorphisms form the subsheaf cut out by the condition that homomorphisms in the two directions compose to the identity. Since the faithfully flat descent functor $\rMod{A} \rightarrow \Desc(B/A)$ is a categorical equivalence ([\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 6](/en/math/scheme_theory/faithfully_flat_descent#thm6){: data-lid="tby9o" }), it is in particular fully faithful. ([\[Category Theory\] §Functor, ⁋Definition 10](/en/math/category_theory/functors#def10){: data-lid="5swb6" }) Full faithfulness says exactly that homomorphisms descend uniquely along the covering $\{\Spec B \rightarrow \Spec A\}$, which is the sheaf condition for the $\Hom$ presheaf.

We now turn to effectivity. A descent datum over a covering family $\{T_i \rightarrow T\}$ consists of a quasi-coherent sheaf $\mathcal{F}_i$ on each $T_i$ and cocycle isomorphisms $\varphi_{ij}$ over $T_{ij}$. This is precisely a descent datum for quasi-coherent sheaves. Since quasi-coherent sheaves have effective descent in the fpqc topology ([\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 11](/en/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="v91b0" }), it glues uniquely to a quasi-coherent sheaf $\mathcal{F}$ on $T$ together with isomorphisms $\mathcal{F}\vert_{T_i}\cong \mathcal{F}_i$. Therefore every descent datum is effective, and together with the prestack condition this shows that $\mathcal{QCoh}$ is a stack.
:::

[Theorem 15](#thm15){: data-lid="hr17k" } once again makes explicit the principle we saw above: the prestack condition reduces to the full faithfulness of [\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 6](/en/math/scheme_theory/faithfully_flat_descent#thm6){: data-lid="7viro" }, and effectivity reduces to the effective descent of [\[Schemes\] §Faithfully Flat Descent, ⁋Theorem 11](/en/math/scheme_theory/faithfully_flat_descent#thm11){: data-lid="ffz9a" }.

Not every CFG is a stack, however, so we need an operation that completes a prestack to a stack in a universal way. This is stackification, the analogue for stacks of the sheafification of [§Grothendieck Topologies, ⁋Theorem 12](/en/math/stacks/grothendieck_topology#thm12){: data-lid="rjuh9" }.

::: Theorem 16 (Stackification)
For any CFG $\mathcal{F}$ over a site $(\mathcal{C}, \tau)$, there exist a stack $\mathcal{F}^a$ and a morphism $\iota:\mathcal{F} \rightarrow \mathcal{F}^a$ with the following universal property: for any stack $\mathcal{G}$, composition with $\iota$

$$\Hom(\mathcal{F}^a, \mathcal{G})\xrightarrow{\ \sim\ }\Hom(\mathcal{F}, \mathcal{G})$$

is an equivalence of categories. In other words, the 2-category of stacks is a reflective subcategory of the 2-category of CFGs, with $\iota$ as the unit.
:::

As with the original [§Grothendieck Topologies, ⁋Theorem 12](/en/math/stacks/grothendieck_topology#thm12){: data-lid="yq9y2" }, the proof is quite long, so we omit it. This is the 2-categorical version of the sheafification adjunction. The key point is that, just as sheafification is the left adjoint sending presheaves to sheaves, stackification is the 2-categorical reflection sending CFGs to stacks. This operation lets us first write down a moduli problem freely as a CFG and then, if necessary, stackify it to obtain an object for which descent holds.

It is now time to finish the example from the introduction.

::: Definition 17
Let $(\mathcal{C}, \tau)$ be a site, $G$ a sheaf of groups on it, and $T\in \mathcal{C}$ an object. A *$G$-torsor* (or *principal $G$-bundle*) over $T$ is a sheaf $P$ on $\mathcal{C}_{/T}$ together with a left action $G\vert_T\times P \rightarrow P$ that admits, over some covering $\{T_i \rightarrow T\}$, a $G\vert_{T_i}$-equivariant isomorphism

$$P\vert_{T_i}\cong G\vert_{T_i}$$

Here $G\vert_{T_i}$ acts on the right-hand side by left translation. A morphism between two $G$-torsors is a $G$-equivariant sheaf morphism, and the $G$-torsors over $T$ form a groupoid $\bB G(T)$. The CFG defined by the correspondence $T\mapsto \bB G(T)$ is called the *classifying stack* and denoted by $\bB G$.
:::

Comparing the local trivializations $P\vert_{T_i}\cong G\vert_{T_i}$ yields $G$-valued transition data $g_{ij}\in G(T_{ij})$ over $T_{ij}$, which form a cocycle. The trivial torsor $G\vert_T$ is an object of $\bB G(T)$, and its automorphism group is $\Aut_{\bB G(T)}(G\vert_T)\cong G(T)$. In other words, $\bB G$ remembers the group $G$ as the automorphisms even of the trivial torsor, and the isomorphism classes of $\bB G(T)$ are classified by $H^1(T, G)$. The most important case is $G=\mathbb{G}_m$, which is the classification of line bundles anticipated in [Example 2](#ex2){: data-lid="6lgz6" }.

::: Theorem 18
On the fpqc site over $\Sch$ (or $\Sch_{/S}$), the classifying stack $\bB\mathbb{G}_m$ of $\mathbb{G}_m$-torsors is equivalent to the CFG whose fiber over $T$ is the groupoid $\mathcal{L}(T)$ of line bundles on $T$, and this CFG is a stack.
:::
::: Proof
We already saw the equivalence between $\mathbb{G}_m$-torsors and line bundles in [\[Schemes\] §Group Schemes, ⁋Example 15](/en/math/scheme_theory/group_schemes#ex15){: data-lid="5p6cn" }. Under the frame torsor construction, isomorphisms between line bundles correspond to $\mathbb{G}_m$-equivariant isomorphisms between their frame torsors, and this correspondence is compatible with base change. Therefore the groupoids $\bB\mathbb{G}_m(T)$ and $\mathcal{L}(T)$ are equivalent for each $T$, and so are the two CFGs.

We now show that the line bundle CFG $\mathcal{L}$ is a stack. It is the full sub-CFG of $\mathcal{QCoh}$ whose objects are the invertible sheaves. The Isom presheaf between two line bundles $\mathcal{E}, \mathcal{F}\in\mathcal{L}(T)$ is therefore equal to the presheaf $\rIsom_T(\mathcal{E}, \mathcal{F})$ computed in $\mathcal{QCoh}$. By [Theorem 15](#thm15){: data-lid="5ngpx" }, this presheaf is a sheaf, so $\mathcal{L}$ is a prestack.

Next, we check descent for objects. Suppose that line bundles $\mathcal{L}_i$ over a covering family $\{T_i \rightarrow T\}$ and isomorphisms $\varphi_{ij}$ over the overlaps form a descent datum. By [Theorem 15](#thm15){: data-lid="6drh8" }, there exist a quasi-coherent sheaf $\mathcal{F}$ realizing this datum and isomorphisms $\mathcal{F}\vert_{T_i}\cong \mathcal{L}_i$. By [\[Schemes\] §Faithfully Flat Descent, ⁋Proposition 7](/en/math/scheme_theory/faithfully_flat_descent#prop7){: data-lid="cay8q" }, the property of being locally free of rank $1$ descends along fpqc coverings, so $\mathcal{F}$ is also invertible. Therefore every descent datum is effective within $\mathcal{L}(T)$, and $\mathcal{L}\cong \bB\mathbb{G}_m$ is a stack.
:::

---

**References**

**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*. Mathematical Surveys and Monographs, American Mathematical Society, 2005.  
**[Stacks]** The Stacks Project Authors, *The Stacks Project*. Available [online](https://stacks.math.columbia.edu/).
