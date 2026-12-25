---
title: "Algebraic Stacks"
description: "We define algebraic stacks (Artin and Deligne–Mumford) using representable morphisms and smooth atlases, and construct the quotient stack of a group action."
excerpt: "Definitions of Deligne–Mumford stacks and quotient stacks"

categories: [Math / Stacks]
permalink: /en/math/stacks/algebraic_stacks
sidebar: 
    nav: "stacks-en"

date: 2026-08-31
weight: 3
translated_at: 2026-09-02T08:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-06T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we refined the naive moduli problem into a $\Grpd$-valued functor, assigning to each object $T$ the groupoid $\mathcal{X}(T)$ of $T$-families and isomorphisms between them. As in [\[Schemes\] §Morphisms of Schemes, ⁋Definition 9](/en/math/scheme_theory/morphism_of_schemes#def9){: data-lid="xxqcz" }, we think of $\mathcal{X}(T)$ as the collection of $T$-points of $\mathcal{X}$, but a few problems had to be resolved first. One of them was that the pullback along a morphism $u: T'\rightarrow T$ is determined only up to unique isomorphism, so writing down an actual pullback functor $u^\ast: \mathcal{X}(T)\rightarrow \mathcal{X}(T')$ requires choosing a representative for each pullback, that is, a cleavage. As a result, for composable morphisms $T''\overset{v}{\rightarrow}T'\overset{u}{\rightarrow}T$, the two ways of pulling back could differ. To account for this, we had to record as additional data the canonical isomorphisms

$$v^\ast u^\ast x\xrightarrow{\sim}(u\circ v)^\ast x$$

together with the coherence conditions they must satisfy, and the resulting object was a *pseudofunctor* $\mathcal{X}:\mathcal{C}^\op\rightarrow\Grpd$. ([§Stacks, ⁋Definition 3](/en/math/stacks/fibered_categories_and_stacks#def3){: data-lid="l11ja" }) Conceptually, such a pseudofunctor should be determined by its $T$-points $\mathcal{X}(T)$ together with the extra data above. Knowing the groupoid $\mathcal{X}(T)\in \Grpd$ for every $T\in \mathcal{C}$, along with the auxiliary data, therefore captures all the information the pseudofunctor is meant to carry, and this viewpoint led us to define a CFG $\mathcal{F}\rightarrow \mathcal{C}$. ([§Stacks, ⁋Definition 5](/en/math/stacks/fibered_categories_and_stacks#def5){: data-lid="qybww" }) Passing between the two viewpoints is justified by [§Stacks, ⁋Theorem 8](/en/math/stacks/fibered_categories_and_stacks#thm8){: data-lid="01lgv" }, where we showed that pseudofunctors and CFGs each form a $2$-category and that these two $2$-categories are $2$-equivalent.

To obtain stacks, we equip the category $\mathcal{C}$ with a topology, making it a site, and consider the objects that glue via the descent defined by this topology, more precisely descent in the $2$-categorical sense. That is, a stack must allow morphisms to be glued uniquely along coverings and compatible local objects to be glued as well, and in this sense we defined a stack as a $\Grpd$-valued (2-categorical) sheaf on a site. ([§Stacks, ⁋Definition 12](/en/math/stacks/fibered_categories_and_stacks#def12){: data-lid="ar1t4" })

From this viewpoint, a morphism $f:\mathcal{X}\rightarrow\mathcal{Y}$ of stacks is a pseudonatural transformation between pseudofunctors. It consists of a functor $f_T:\mathcal{X}(T)\rightarrow\mathcal{Y}(T)$ for each $T$ and, for each $u:T'\rightarrow T$, a natural isomorphism

$$f_{T'}(u^\ast x)\xrightarrow{\sim}u^\ast f_T(x)$$

expressing compatibility with pullback. A 2-morphism between two stack morphisms is a natural transformation between these functors that is compatible with the pullback coherence. In the language of CFGs, these are a functor over the base and a natural transformation, respectively. ([§Stacks, ⁋Definition 7](/en/math/stacks/fibered_categories_and_stacks#def7){: data-lid="55se2" })

The descent condition for a stack guarantees that local data can be glued into a global object, but it does not provide a local model such as a scheme or an algebraic space. Hence we cannot yet discuss notions such as dimension, tangent space, or smoothness in the familiar language of algebraic geometry. The goal of this post is to single out the stacks that do carry such geometry, namely algebraic stacks.

## Fiber Products of Stacks

The first thing we need in order to discuss the geometry of stacks is the fiber product. For schemes, we regarded properties that behave well under base change as the good geometric properties, so we need a notion of base change for morphisms between stacks as well. The problem is that, unlike $\Sch$ or $\Sch_{/S}$, $\Stk$ is a $2$-category, so fiber products in it must be defined as $2$-fiber products.

Let us examine what data this requires. Let $f: \mathcal{X}\rightarrow \mathcal{Z}$ and $g:\mathcal{Y}\rightarrow \mathcal{Z}$ be two stack morphisms. In view of [\[Schemes\] §Functor of Points, ⁋Proposition 7](/en/math/scheme_theory/functor_of_points#prop7){: data-lid="xo82q" }, to define their fiber product it suffices to define, for each $T$, the fiber product

$$\mathcal{X}(T)\times_{\mathcal{Z}(T)}\mathcal{Y}(T)$$

For schemes, we took $X(T)\times_{Z(T)}Y(T)$ to consist of the pairs satisfying $f_T(x)=g_T(y)$ in the *set* $Z(T)$, but now that $\mathcal{Z}(T)$ is a groupoid, this equality must be relaxed to an isomorphism. This is exactly the situation we examined right after [§Stacks, ⁋Proposition 6](/en/math/stacks/fibered_categories_and_stacks#prop6){: data-lid="w7g1z" }: if we regard a point $x\in \mathcal{X}(T)$ as a functor $x:\ast\rightarrow \mathcal{X}(T)$ between groupoids, then $f_T(x)$ and $g_T(y)$ become functors

$$f(x),g(y): \ast\rightarrow \mathcal{Z}(T)$$

between groupoids. A $2$-morphism between these two functors is then a morphism $f(x)\rightarrow g(y)$ in $\mathcal{Z}(T)$, and in fact an isomorphism, since $\mathcal{Z}(T)$ is a groupoid.

In general, the appropriate notion of commutativity in a $2$-category is usually $2$-commutativity. For example, consider the following triangle.

{% diagram Math/Stacks/Algebraic_Stacks-1.svg width="12.16em" alt="2-commutative triangle" %}

To say that this triangle is $2$-commutative means that, in addition to the three $1$-morphisms $p,q,r$, we are given an invertible $2$-morphism

$$\alpha:q\circ p\Rightarrow r$$

from the composite $q\circ p$ to $r$. Thus the data of this diagram is the quadruple $(p,q,r,\alpha)$. In the present situation, we obtain the following diagram.

{% diagram Math/Stacks/Algebraic_Stacks-2.svg width="15.00em" alt="2-commutative cone of a stack" %}

The $\alpha$ in the middle of the diagram lies between $\mathcal{X}(T)$ and $\mathcal{Y}(T)$ and represents a $2$-morphism between the composites $f\circ x,g\circ y:\ast\rightarrow\mathcal{Z}(T)$ along the two paths. In terms of morphisms in $\mathcal{Z}(T)$, as above, the data of this cone is a triple

$$(x,y,\alpha),\qquad \alpha:f(x)\xrightarrow{\sim}g(y)$$

In other words, we must explicitly remember the isomorphism from $f(x)$ to $g(y)$. This leads to the following definition.

::: Definition 1
Let $f:\mathcal{X}\rightarrow\mathcal{Z}$ and $g:\mathcal{Y}\rightarrow\mathcal{Z}$ be morphisms of CFGs over a site $\mathcal{C}$. Their *2-fiber product* $\mathcal{X}\times_\mathcal{Z}\mathcal{Y}$ is the following category. An object is a triple $(x,y,\alpha)$ consisting of $x\in\mathcal{X}(T)$ and $y\in\mathcal{Y}(T)$ for some $T\in\mathcal{C}$, together with an isomorphism

$$\alpha: f(x)\xrightarrow{\ \sim\ }g(y)$$

in $\mathcal{Z}(T)$. A morphism from $(x,y,\alpha)$ over $T$ to $(x',y',\alpha')$ over $T'$ is a pair of morphisms $(a:x\rightarrow x',b:y\rightarrow y')$ lying over the same morphism $h:T\rightarrow T'$ and satisfying

$$\alpha'\circ f(a)=g(b)\circ\alpha$$

in $\mathcal{Z}$. Identity morphisms and composition are defined componentwise.
:::

The projections $(x,y,\alpha)\mapsto T$ and $(a,b)\mapsto h$ define a functor $\mathcal{X}\times_\mathcal{Z}\mathcal{Y}\rightarrow\mathcal{C}$. If we choose cartesian lifts in $\mathcal{X}$ and $\mathcal{Y}$ componentwise, the compatibility condition above determines the pullback of $\alpha$ along with them, so this projection makes $\mathcal{X}\times_\mathcal{Z}\mathcal{Y}$ a CFG. It comes with two projection functors $\pr_\mathcal{X}:(x,y,\alpha)\mapsto x$ and $\pr_\mathcal{Y}:(x,y,\alpha)\mapsto y$, and with the natural isomorphism $f\circ\pr_\mathcal{X}\cong g\circ\pr_\mathcal{Y}$ given by $\alpha$. In general, for an arbitrary CFG $\mathcal{T}$, giving a morphism $\mathcal{T}\rightarrow\mathcal{X}\times_\mathcal{Z}\mathcal{Y}$ is equivalent to giving morphisms $a:\mathcal{T}\rightarrow\mathcal{X}$ and $b:\mathcal{T}\rightarrow\mathcal{Y}$ together with a 2-isomorphism $\beta:f\circ a\cong g\circ b$. This is the 2-categorical universal property of the 2-fiber product.

The definition above only gives the 2-fiber product as a CFG, so a separate argument is needed to show that it exists in the 2-category of stacks. The argument consists of gluing the descent data in each component.

::: Proposition 2
For stack morphisms $f:\mathcal{X}\rightarrow\mathcal{Z}$ and $g:\mathcal{Y}\rightarrow\mathcal{Z}$ over a site $(\mathcal{C},\tau)$, the 2-fiber product $\mathcal{X}\times_\mathcal{Z}\mathcal{Y}$ is a stack.
:::

From now on we simply call $\mathcal{X}\times_\mathcal{Z}\mathcal{Y}$ the *fiber product* of stacks, and commutative diagrams between stacks are always understood to be filled with a $2$-isomorphism.

## Algebraic Spaces

As announced, we now endow stacks with algebro-geometric properties. As we have already seen for schemes, this can be done by assigning such properties to stack morphisms. Our strategy is to use fiber products, which is why the first definition of this post was the fiber product of stacks.

Most properties $P$ of scheme morphisms are closed under base change. That is, if $f:X\rightarrow Y$ has property $P$, then so does the base change $f_T:X\times_YT\rightarrow T$ for any scheme $T$ and morphism $T\rightarrow Y$. Conversely, if $f_T$ has property $P$ for *every* scheme $T$ and morphism $T\rightarrow Y$, then taking $T=Y$ and $T\rightarrow Y$ to be $\id_Y$ shows that $f_T=f$ has property $P$.

With this in mind, we define properties of a stack morphism $f:\mathcal{X}\rightarrow \mathcal{Y}$ in terms of properties of scheme morphisms and base change. The idea is to say that $f$ has $P$ as a *property of stack morphisms* if, for any scheme $T$ and morphism $T\rightarrow \mathcal{Y}$, the base change $f_T:\mathcal{X}\times_\mathcal{Y}T\rightarrow T$ is a scheme morphism and has $P$ as a *property of scheme morphisms*.

The problem is that requiring the source $\mathcal{X}\times_\mathcal{Y}T$ of the base change to be a scheme is far too restrictive. If we allow arbitrary stacks, however, $f_T$ can no longer be controlled in the language of scheme morphisms, and the strategy breaks down. We therefore require $\mathcal{X}\times_\mathcal{Y}T$ to belong to a class only slightly larger than that of schemes, to which scheme-theoretic geometry still applies. These objects are precisely the *algebraic spaces*.

::: Definition 3
A sheaf $F:\Sch^\op \rightarrow \Set$ on the site $(\Sch, \et)$ ([§Grothendieck Topologies, ⁋Example 8](/en/math/stacks/grothendieck_topology#ex8){: data-lid="55zg5" }) is an *algebraic space* if it satisfies the following two conditions.

1. (Representability) The diagonal morphism $F \rightarrow F\times F$ is representable by schemes. That is, for any scheme $T$ and $T \rightarrow F\times F$, $F\times_{F\times F}T$ is a scheme.
2. (Étale atlas) There exist a scheme $U$ and a representable étale morphism $U \rightarrow F$, and this morphism is an epimorphism of sheaves.
:::

The first condition is close to the idea explained above. With this terminology, our strategy will be to consider only those stack morphisms that are representable by algebraic spaces.

We call the morphism $U\rightarrow F$ in the second condition an *étale atlas* of $F$. Intuitively, the scheme $U$ covers all of $F$, and taking the quotient of $U$ by the equivalence relation recording the overlaps recovers $F$. To make this more concrete, let $R, U$ be two schemes and let $f,g:R\rightarrow U$ be two morphisms. If for every scheme $T$ the map

$$(f,g): R(T)\rightarrow U(T)\times U(T)$$

is injective and its image defines an equivalence relation on $U(T)$, we call the data $R\rightrightarrows U$ an *equivalence relation* of schemes.

An étale atlas $p: U\rightarrow F$ gives rise to an equivalence relation as follows. Take the fiber product $R=U\times_F U$ of two copies of $p: U\rightarrow F$, which is a scheme by the first condition of [Definition 3](#def3){: data-lid="dekbe" }. Explicitly,

$$(U\times_FU)(T)=\{(x,y)\in U(T)\times U(T)\mid p(x)=p(y)\}$$

This is the equivalence relation that identifies the elements of $U(T)$ having the same image under $p$, and it is a subset of $U(T)\times U(T)$ via the obvious inclusion $R(T)\hookrightarrow U(T)\times U(T)$. Hence $R(T)$ defines an equivalence relation of schemes. Intuitively, then, $U$ provides a scheme chart covering $F$, and $R$ records how the overlaps of this chart must be identified, so that $F$ is recovered as the sheaf quotient $U/R$. Locally, for any scheme $T$ and point $x\in F(T)$, base change of $U\rightarrow F$ along $x:T\rightarrow F$ yields an étale surjection $U\times_F T\rightarrow T$. Hence there exists an étale covering $\{T_i\rightarrow T\}$ of $F$ over which each $x\vert_{T_i}$ lifts to a point of $U(T_i)$.

By definition every scheme is an algebraic space, so algebraic spaces generalize schemes, and the two often coincide under assumptions such as quasi-projectivity. Rather than developing the theory in detail, we simply keep in mind that algebraic spaces are a mild generalization of schemes and return to our original goal.

## Representable Morphisms

To endow a stack morphism $f:\mathcal{X}\rightarrow\mathcal{Y}$ with a property of scheme morphisms, we first need its base change

$$f_T: \mathcal{X}\times_\mathcal{Y}T\rightarrow T$$

along an arbitrary scheme-valued point $y: T\rightarrow \mathcal{Y}$ to be a morphism of algebraic spaces, as explained above. The *representability* of the stack morphism $f$ is precisely the requirement that the source $\mathcal{X}\times_\mathcal{Y}T$ be an algebraic space for all $y$.

Since algebraic spaces are a mild generalization of schemes, most properties $P$ of scheme morphisms carry over to algebraic spaces. To extend such a property $P$ to stacks, we need the following two conditions.

1. The property $P$ is closed under arbitrary base change.
2. The property $P$ is fppf-local on the target.

The first condition is clearly necessary, and the second is needed because the objects of interest are described fppf-locally. From now on, unless otherwise specified, a *stack* means a stack over the fppf site ([§Grothendieck Topologies, ⁋Example 8](/en/math/stacks/grothendieck_topology#ex8){: data-lid="4vddy" }) $(\Sch, \fppf)$. Since any scheme $S$ can be regarded as a stack, it makes sense to say that a stack $\mathcal{X}$ is an $S$-stack, and notions such as morphisms of $S$-stacks and the product $\mathcal{X}\times_S \mathcal{Y}$ of two $S$-stacks are well-defined. By definition, an $S$-stack is the same thing as a stack over the fppf site $(\Sch_{/S}, \fppf)$.

The need for the $\fppf$ site was already foreshadowed to some extent at the level of schemes. For example, in [\[Schemes\] §Group Schemes, ⁋Example 15](/en/math/scheme_theory/group_schemes#ex15){: data-lid="nux38" }, $\mathbb{G}_m$-torsors were Zariski-locally trivial, but we remarked there that this is a special phenomenon due to Hilbert's Theorem 90. Indeed, the first torsor in that example, the $\mathbb{Z}/2$-torsor $\Spec\mathbb{C}\rightarrow\Spec\mathbb{R}$, was fppf-locally trivial but not Zariski-locally trivial. If we therefore agree to define stacks over the $\fppf$ site, then $P$ must be fppf-local on the target in order for us to trivialize an object of a stack over an fppf covering, check the property of $f_T$ there, and descend the result to $T$.

::: Definition 4
Let $P$ be a property of morphisms of algebraic spaces satisfying the above conditions. We say that a representable stack morphism $f:\mathcal{X}\rightarrow\mathcal{Y}$ *has property $P$* if, for every scheme $T$ and every morphism $y:T\rightarrow\mathcal{Y}$, the base change $f_T:\mathcal{X}\times_\mathcal{Y}T\rightarrow T$ has $P$ as a morphism of algebraic spaces.
:::

The following properties can be taken as $P$.

> open embedding, closed embedding, quasi-compact, quasi-separated, affine, finite, integral, locally of finite type, finite type, quasi-finite, locally of finite presentation, finite presentation, flat, smooth, unramified, étale, surjective, separated, proper, ...

Projectivity and quasi-projectivity are important exceptions. They are closed under base change and are also defined for morphisms of algebraic spaces, but they are not even Zariski-local on the target. They therefore cannot be extended to stack morphisms by the fppf descent method above and must be defined separately, for instance through the existence of a relatively ample line bundle or an immersion into a projective bundle.

In the definition of an algebraic space, representability of the diagonal morphism allowed us to treat the locus where two points agree as a scheme. For stacks, the diagonal morphism likewise allows us to treat isomorphisms between two objects geometrically. Base change of the diagonal morphism $\Delta:X\rightarrow X\times_S X$ of a scheme along two morphisms $a,b:T\rightarrow X$ yields the locus $\Eq(a,b)$ where the two agree. A stack remembers isomorphisms rather than equality, so $\rIsom$ appears in its place.

::: Proposition 5
For an $S$-stack $\mathcal{X}$, an $S$-scheme $T$, and two objects $x_1,x_2\in\mathcal{X}(T)$, there is a natural equivalence between the discrete CFG $\rIsom_T(x_1,x_2)$ and the fiber product defined by the diagonal morphism $\Delta: \mathcal{X}\rightarrow\mathcal{X}\times_S\mathcal{X}$:

$$\mathcal{X}\times_{\mathcal{X}\times_S \mathcal{X}}T\simeq \rIsom_T(x_1,x_2)$$

In particular, the following three conditions are equivalent.

1. $\Delta:\mathcal{X}\rightarrow\mathcal{X}\times_S\mathcal{X}$ is representable.
2. For every $S$-scheme $T$ and $x_1,x_2\in\mathcal{X}(T)$, $\rIsom_T(x_1,x_2)$ is an algebraic space.
3. For every $S$-scheme $T$ and $x\in\mathcal{X}(T)$, the morphism $x:T\rightarrow\mathcal{X}$ is representable.
:::
::: Proof
By [Definition 1](#def1){: data-lid="kuwvc" }, a $T'$-object of $\mathcal{X}\times_{\mathcal{X}\times_S\mathcal{X}}T$ consists of $S$-morphisms

$$t: T' \rightarrow T, \qquad x: T'\rightarrow \mathcal{X}$$

and an isomorphism $\alpha: \Delta\circ x\rightarrow (x_1, x_2)\circ t$ in $\mathcal{X}\times_S\mathcal{X}$. Since the base of the fiber product is $\mathcal{X}\times_S\mathcal{X}$, we can write $\alpha$ more explicitly as $\alpha=(a,b)$ for two isomorphisms

$$a: x\rightarrow x_1\circ t=x_1\vert_{T'}, \qquad b:x\rightarrow x_2\circ t=x_2\vert_{T'}$$

Sending $(t,x,a,b)$ to $b\circ a^{-1}:x_1\vert_{T'}\xrightarrow{\sim}x_2\vert_{T'}$ then defines a functor

$$\mathcal{X}\times_{\mathcal{X}\times_S \mathcal{X}}T\rightarrow \rIsom_T(x_1,x_2)$$

We claim that this functor is a natural equivalence. First suppose that two objects $(t,x,a,b)$ and $(t',x',a',b')$ of $\mathcal{X}\times_{\mathcal{X}\times_S \mathcal{X}}T$ are sent to the same object of $\rIsom_T(x_1,x_2)$. Since this CFG is discrete, $t=t'$ and

$$b\circ a^{-1}=b'\circ(a')^{-1}$$

For the isomorphism

$$c=(a')^{-1}\circ a:x\xrightarrow{\sim}x'$$

we have $a'\circ c=a$, and the equation above gives

$$b'\circ c=b'\circ(a')^{-1}\circ a=b\circ a^{-1}\circ a=b$$

Therefore $c$, together with $\id_t$, satisfies the compatibility condition of the fiber product and defines a morphism from $(t,x,a,b)$ to $(t,x',a',b')$. Conversely, any such morphism must satisfy $a'\circ c=a$, so $c=(a')^{-1}\circ a$ and the morphism is unique. Thus the functor is fully faithful. It is also essentially surjective, since any $\beta:x_1\vert_{T'}\xrightarrow{\sim}x_2\vert_{T'}$ comes from $(t,x,a,b)=(t,x_1\vert_{T'},\id,\beta)$. Since the construction is compatible with pullback, we obtain the natural equivalence above.

The equivalence of the first and second conditions is clear from this natural equivalence. Next, assume the first condition, and let $x:T\rightarrow\mathcal{X}$ and $y:T'\rightarrow\mathcal{X}$ be two morphisms from $S$-schemes. In the isomorphism

$$T\times_\mathcal{X}T'\cong(T\times_S T')\times_{\mathcal{X}\times_S\mathcal{X},\Delta}\mathcal{X}$$

the right-hand side is a base change of $\Delta$, hence an algebraic space. Therefore $x:T\rightarrow\mathcal{X}$ is representable, and the third condition holds.

Finally, assume the third condition and let $x_1,x_2\in\mathcal{X}(T)$ be arbitrary. Since $x_1:T\rightarrow\mathcal{X}$ is representable, $T\times_{x_1,\mathcal{X},x_2}T$ is an algebraic space. The two morphisms from this fiber product to $T$ may differ, but base change along the diagonal morphism $\Delta_T:T\rightarrow T\times_S T$ forces them to be equal. Hence we obtain a natural isomorphism

$$\rIsom_T(x_1,x_2)\cong(T\times_{x_1,\mathcal{X},x_2}T)\times_{T\times_S T,\Delta_T}T$$

The right-hand side is a base change of an algebraic space, hence an algebraic space, so the second condition holds.
:::

When $x_1=x_2=x$ for an object $x\in\mathcal{X}(T)$, the isomorphism sheaf $\rIsom_T(x_1, x_2)$ becomes a group sheaf $\rAut_T(x)=\rIsom_T(x,x)$, called the *stabilizer* of $x$. Collecting these stabilizers over $\mathcal{X}$ gives the *inertia stack*, defined as the $2$-fiber product

$$\mathcal{I}_\mathcal{X}:=\mathcal{X}\times_{\mathcal{X}\times_S\mathcal{X}}\mathcal{X}$$

That is, a $T$-object of the inertia stack is a pair $(x,\alpha)$ with $x\in\mathcal{X}(T)$ and $\alpha\in\rAut_T(x)$, and the fiber of the projection $\mathcal{I}_\mathcal{X}\rightarrow\mathcal{X}$ over $x$ is precisely $\rAut_T(x)$.

## Algebraic Stacks and Deligne–Mumford Stacks

In [Definition 3](#def3){: data-lid="knmed" }, we defined an algebraic space to be a set-valued sheaf $F$ on $(\Sch, \et)$ whose diagonal is representable by schemes and which admits an étale surjective atlas $U\rightarrow F$ from a scheme. We now raise this definition one level and consider a groupoid-valued stack $\mathcal{X}$ on the fppf site. Requiring, as announced, that the diagonal be representable by algebraic spaces instead of schemes gives the definition of a *Deligne–Mumford stack*.

::: Definition 6
A stack $\mathcal{X}$ on the site $(\Sch_{/S}, \fppf)$ (over a base scheme $S$) is a *Deligne–Mumford stack* (or simply a *DM stack*) if it satisfies the following two conditions.

1. (Representability) The diagonal morphism $\Delta:\mathcal{X} \rightarrow \mathcal{X}\times_S \mathcal{X}$ is representable by algebraic spaces.
2. (Étale atlas) There exist a scheme $U$ and a representable étale morphism $\pi: U \rightarrow \mathcal{X}$, and this morphism is an epimorphism of sheaves (i.e. surjective). This $\pi$ is called an *atlas* (or *presentation*) of $\mathcal{X}$.

More generally, a stack satisfying these conditions with a smooth morphism allowed in place of the étale morphism in condition 2 is called an *algebraic stack* or an *Artin stack*. ([\[Schemes\] §Smooth and Étale Morphisms, ⁋Definition 11](/en/math/scheme_theory/smooth_and_etale_morphisms#def11){: data-lid="7k2uu" })
:::

As for algebraic spaces, an atlas is a way of covering the stack $\mathcal{X}$ by a scheme $U$. A DM stack has an étale atlas, whose geometric fibers are discrete and whose relative dimension is $0$. An Artin stack is only required to have a smooth atlas, which covers $\mathcal{X}$ by a thicker scheme in the sense that the smooth fibers may have positive dimension.

If an atlas $\pi:U\rightarrow\mathcal{X}$ has relative dimension $d$, we define $\dim\mathcal{X}=\dim U-d$, which does not depend on the choice of atlas. For a DM stack, $d=0$ and the stabilizers are unramified, so automorphisms have no infinitesimal directions. For an Artin stack, $d>0$ is possible, and the positive-dimensional fibers of the atlas may also contain automorphism directions coming from the positive-dimensional stabilizers of points. In this sense, DM stacks allow points to be folded by discrete stabilizers, while Artin stacks also allow folding along positive-dimensional families of automorphisms.

More precisely, for an algebraic stack $\mathcal{X}$, the following three conditions are equivalent.

1. $\mathcal{X}$ is a DM stack.
2. The diagonal morphism $\Delta:\mathcal{X} \rightarrow \mathcal{X}\times_S \mathcal{X}$ is unramified. ([\[Schemes\] §Smooth and Étale Morphisms, ⁋Definition 9](/en/math/scheme_theory/smooth_and_etale_morphisms#def9){: data-lid="uwrq2" })
3. For every geometric point $x:\Spec\mathbb{K}\rightarrow\mathcal{X}$, the stabilizer $\rAut_\mathbb{K}(x)$ is unramified over $\mathbb{K}$.

In the usual finite-type, quasi-separated situation, these stabilizers are of finite type and quasi-compact, so under the DM condition they are finite étale group schemes. In characteristic $0$, moreover, every finite group scheme is étale, so having finite stabilizers already implies the DM condition.

## Quotient stack

In [Definition 6](#def6){: data-lid="mdfvw" } of the previous section, we defined DM stacks and emphasized what they have in common with algebraic spaces. We have not yet said enough about the crucial difference that makes them stacks, namely that they are $\Grpd$-valued functors. This difference is most clearly visible in the étale atlas. By definition, an atlas of an algebraic space or a DM stack is a surjective morphism onto it from a scheme $U$. If we treat the points of $U$ identified by this morphism as the same and take the quotient of $U$, we should therefore recover the algebraic space or DM stack.

The difference lies in what is meant by *treating as the same*. An algebraic space is a $\Set$-valued functor, so two points are the same only if they are literally equal, whereas a DM stack is a $\Grpd$-valued functor and also remembers the isomorphisms between two points. More explicitly, we saw right after [Definition 3](#def3){: data-lid="2o0oq" } that for an algebraic space, the $R$ defined by

$$R(T)=(U\times_FU)(T)=\{(f,g)\in U(T)\times_{S(T)}U(T)\mid p\circ f=p\circ g\}$$

is a scheme with an *inclusion* into $U(T)\times_{S(T)}U(T)$. For an atlas $p:U\rightarrow\mathcal{X}$ of a DM stack, by contrast, the set

$$R(T)=(U\times_\mathcal{X}U)(T)=U(T)\times_{\mathcal{X}(T)}U(T)=\{(f,g,\alpha)\mid \alpha: p\circ f\overset{\sim}{\rightarrow} p\circ g\}$$

admits a map to $U(T)\times_{S(T)}U(T)$ in the same way, but this map need not be injective. It sends the triple $(f,g,\alpha)$ to the pair $(f,g)$, and its fiber over $(f,g)$ is the set of isomorphisms $\rIsom_{\mathcal{X}(T)}(p\circ f,p\circ g)$. In particular, when $f=g$, this fiber is the stabilizer $\rAut_T(p\circ f)$, so intuitively a DM stack is a space in which each point carries its stabilizer as additional information.

::: Definition 7
The fiber of the *quotient stack* $[U/G]$ over $T\in\Sch_{/S}$ is the following groupoid. Its objects are pairs $(P,\varphi)$ satisfying the following two conditions.

1. $P\rightarrow T$ is a $G$-torsor ([§Stacks, ⁋Definition 17](/en/math/stacks/fibered_categories_and_stacks#def17){: data-lid="w2hv2" }), and
2. $\varphi:P\rightarrow U$ is a $G$-equivariant morphism; that is, $\varphi(g\cdot p)=g\cdot\varphi(p)$ holds.

A morphism from $(P,\varphi)$ to $(P',\varphi')$ is a $G$-torsor morphism $\psi:P\rightarrow P'$ such that $\varphi'\circ\psi=\varphi$.
:::

Any such $\psi$ is automatically an isomorphism, since a $G$-equivariant morphism of $G$-torsors is essentially just a translation. In particular, each fiber is a groupoid. Moreover, pulling back torsors and equivariant morphisms under base change provides cartesian morphisms, so these fiber groupoids form a CFG over $\Sch_{/S}$. As a special case, when $G$ acts trivially on the base $U=S$, $[S/G]$ is the classifying stack $\bB G$ of [§Stacks, ⁋Definition 17](/en/math/stacks/fibered_categories_and_stacks#def17){: data-lid="u47sy" }.

Intuitively, giving a $T$-point $(P,\varphi)$ of $[U/G]$ amounts to giving a section of $P\times^G U\rightarrow T$, the space over $T$ with fiber $U$ twisted by the $G$-torsor $P$. ([\[Algebraic Topology\] §Classifying Spaces, ⁋Definition 3](/en/math/algebraic_topology/classifying_spaces#def3){: data-lid="b97p8" }) If the torsor is trivial, so that $P=G\times_ST$, then $\varphi(g,t)=g\cdot\varphi(e,t)$, and $\varphi$ is uniquely determined by its value $a=\varphi\circ e:T\rightarrow U$ on the identity section $e:T\rightarrow G\times_ST$. Over the trivial torsor, we thus recover the same information as a point of $U(T)$.

As in the descent argument for $\bB\mathbb{G}_m$ in [§Stacks, ⁋Theorem 18](/en/math/stacks/fibered_categories_and_stacks#thm18){: data-lid="qr2cu" }, torsors and equivariant morphisms satisfy effective descent for fppf coverings, and the componentwise descent argument of [Proposition 2](#prop2){: data-lid="ejx4j" } applies verbatim, so $[U/G]$ is a stack. To show that this stack is algebraic, we construct an atlas.

::: Proposition 8
Let $U$ be an $S$-scheme and $G$ a group $S$-scheme acting on it. The map $\pi$ that sends each $T$-point $u\in U(T)$ of $U$, for an $S$-scheme $T$, to the trivial torsor together with the equivariant morphism defined by $u$,

$$\pi(u)=\bigl(G\times_S T,\varphi_u\bigr),\qquad \varphi_u(g,t)=g\cdot u(t),$$

is a stack morphism and an epimorphism.
:::
::: Proof
The functoriality of $\pi$ holds because the base change of $u$ is compatible with the base change of the trivial torsor. To show that $\pi$ is an epimorphism, we must show that any $(P,\varphi)\in [U/G](T)$ is locally of this form. Since any $G$-torsor is fppf-locally trivial ([§Stacks, ⁋Definition 17](/en/math/stacks/fibered_categories_and_stacks#def17){: data-lid="fby0l" }), we can choose a trivializing fppf covering $\{T_i\rightarrow T\}$ and a section $s_i\in P(T_i)$ over each $T_i$. The restriction $(P,\varphi)\vert_{T_i}$ is then isomorphic to $\pi(u_i)$ for $u_i=\varphi(s_i)\in U(T_i)$, and therefore $\pi$ is an epimorphism.
:::

The morphism $\pi$ of [Proposition 8](#prop8){: data-lid="qws4n" } attaches the trivial torsor to a point of $U$ and sends it to the quotient by the $G$-action. It is therefore the very quotient map considered above, and since it is an epimorphism, it is a natural candidate for an atlas. It remains to show that $\pi$ is representable and smooth. We first compute the base change of $\pi$ along itself, in which the action groupoid recording the identifications made in the quotient appears again.

::: Proposition 9
For the morphism $\pi:U\rightarrow[U/G]$ of [Proposition 8](#prop8){: data-lid="aa4lj" }, the following diagram

{% diagram Math/Stacks/Algebraic_Stacks-3.svg width="10.21em" alt="base change of an atlas" %}

is a 2-fiber product diagram.
:::
::: Proof
We must show that there exists a canonical isomorphism

$$U\times_{[U/G]}U\cong G\times_SU$$

under which the two projections $\pr_1,\pr_2:U\times_{[U/G]}U\rightarrow U$ correspond to the group action $\rho:(g,u)\mapsto g\cdot u$ and the projection $(g,u)\mapsto u$, respectively.

We can write this isomorphism out explicitly. An object of $(U\times_{[U/G]}U)(T)$ is a triple

$$(u_1,u_2,\psi),\qquad u_1,u_2\in U(T),\quad \psi:\pi(u_1)\xrightarrow{\sim}\pi(u_2)$$

By the definition of $\pi$ in [Proposition 8](#prop8){: data-lid="tyd1d" }, we have

$$\pi(u_1)=(G\times_ST,\varphi_{u_1}), \qquad \pi(u_2)=(G\times_ST,\varphi_{u_2})$$

and since $\psi$ was a $2$-isomorphism in the original data, $\varphi_{u_2}\circ\psi=\varphi_{u_1}$. In other words, $\psi$ induces $G$-equivariant automorphisms between the $G$-torsors. Conversely, the translation defined by any $g\in G$ is a $G$-equivariant automorphism, so this process can be reversed.

We now show that the given diagram is $2$-commutative. For $(g,u)\in(G\times_SU)(T)$, the two paths give $\pi(\rho(g,u))=\pi(g\cdot u)$ and $\pi(\pr_2(g,u))=\pi(u)$, respectively, and by [Definition 7](#def7){: data-lid="f9uha" }, a morphism between them is a $G$-equivariant automorphism $\psi$ of the trivial torsor $G\times_ST$ satisfying $\varphi_u\circ\psi=\varphi_{g\cdot u}$. The right translation $\psi_g:(h,t)\mapsto(hg,t)$ defined by $g$ satisfies

$$\varphi_u(\psi_g(h,t))=(hg)\cdot u(t)=h\cdot\bigl(g\cdot u(t)\bigr)=\varphi_{g\cdot u}(h,t)$$

and hence is such a morphism. This correspondence is natural in $(g,u)$ and compatible with base change, so it defines a $2$-isomorphism $\alpha:\pi\circ\rho\Rightarrow\pi\circ\pr_2$, and the given diagram is $2$-commutative. By the universal property of the $2$-fiber product discussed right after [Definition 1](#def1){: data-lid="aie9e" }, the data $(\rho,\pr_2,\alpha)$ induces a morphism

$$\Phi:G\times_SU\rightarrow U\times_{[U/G]}U,\qquad \Phi(g,u)=(g\cdot u,u,\psi_g)$$

It remains to show that $\Phi$ is an isomorphism.

Let $(a,b)$ be a morphism between two objects $(u_1,u_2,\psi)$ and $(u_1',u_2',\psi')$ over $T$, in the sense of [Definition 1](#def1){: data-lid="9mmkz" }. Since $U$ is $\Set$-valued, $a$ and $b$ must be identity morphisms, so $u_1=u_1'$ and $u_2=u_2'$, and the condition $\psi'\circ\pi(a)=\pi(b)\circ\psi$ forces $\psi=\psi'$. Thus $(U\times_{[U/G]}U)(T)$ is a discrete groupoid, and $\Phi$ is an isomorphism if and only if the map on objects $\Phi_T$ is a bijection for each $T$.

The map $\Phi_T$ is injective because the second component of $\Phi_T(g,u)$ recovers $u$, and the value of the third component at $(e,t)$ recovers $g$. To show surjectivity, let $(u_1,u_2,\psi)$ be an arbitrary object. Since $\psi$ is a morphism over $T$, there is a unique $\gamma\in G(T)$ such that $\psi(e,t)=(\gamma(t),t)$, and by the $G$-equivariance of $\psi$,

$$\psi(h,t)=h\cdot\psi(e,t)=(h\gamma(t),t)$$

so $\psi=\psi_\gamma$. That is, the $G$-equivariant automorphisms of the trivial torsor are precisely the right translations. ([§Stacks, ⁋Definition 17](/en/math/stacks/fibered_categories_and_stacks#def17){: data-lid="0ezbz" }) The remaining condition $\varphi_{u_2}\circ\psi_\gamma=\varphi_{u_1}$ requires

$$h\cdot\bigl(\gamma(t)\cdot u_2(t)\bigr)=\varphi_{u_2}(h\gamma(t),t)=\varphi_{u_1}(h,t)=h\cdot u_1(t)$$

for all $(h,t)$. This is equivalent to $u_1=\gamma\cdot u_2$: substituting $h=e$ gives one direction, and conversely, if $u_1=\gamma\cdot u_2$, then the equality above holds for all $(h,t)$. Therefore $(u_1,u_2,\psi)=\Phi_T(\gamma,u_2)$.

All of these correspondences are compatible with base change, so $\Phi_T$ is functorial in $T$, and therefore $\Phi$ is an isomorphism. By construction $\pr_1\circ\Phi=\rho$ and $\pr_2\circ\Phi=\pr_2$, so under this isomorphism $\pr_1$ corresponds to the action $\rho:(g,u)\mapsto g\cdot u$ and $\pr_2$ to the projection $(g,u)\mapsto u$.
:::

In short, [Proposition 9](#prop9){: data-lid="kkrgc" } says that $[U/G]$ is the stack quotient of the *action groupoid* $G\times_SU\rightrightarrows U$. More generally, a groupoid object $R\rightrightarrows U$ with smooth source and target gives rise to an algebraic stack $[U/R]$, and the quotient stack is the special case $R=G\times_SU$.

We now show that, under suitable conditions, the quotient stack defined in this way is a DM stack, as the intuition at the beginning of this section suggests.

::: Theorem 10
Let $U$ be an $S$-scheme with an action of a smooth group $S$-scheme $G$. Then the quotient stack $[U/G]$ is an algebraic stack, and the morphism $\pi:U\rightarrow[U/G]$ of [Proposition 8](#prop8){: data-lid="bi7io" } is a smooth atlas. Furthermore, the base change of the diagonal $\Delta:[U/G]\rightarrow[U/G]\times_S[U/G]$ along $\pi\times\pi$ is the action morphism

$$a=(\rho,\pr_2):G\times_SU\rightarrow U\times_SU,\qquad (g,u)\mapsto(g\cdot u,u)$$

defined by the two projections in [Proposition 9](#prop9){: data-lid="36ck6" }, and consequently the following hold.

1. If $G$ is separated over $S$, then $\Delta$ is separated. Moreover, $[U/G]$ is separated (that is, $\Delta$ is proper) if and only if $a$ is proper.
2. If the stabilizers of all geometric points are unramified, then $[U/G]$ is a DM stack. In particular, if $G$ is étale over $S$, then $\pi$ itself is an étale atlas.
:::
::: Proof
We begin with the general claims. To show that $[U/G]$ is an algebraic stack, we must verify representability of the diagonal and the existence of a smooth atlas. ([Definition 6](#def6){: data-lid="ppm4x" })

For the diagonal, by [Proposition 5](#prop5){: data-lid="u672r" } it suffices to show that $\rIsom_T((P,\varphi),(P',\varphi'))$ is an algebraic space for any $S$-scheme $T$ and $(P,\varphi),(P',\varphi')\in[U/G](T)$. Choose an fppf covering $\{T_i\rightarrow T\}$ trivializing both torsors. As in the proof of [Proposition 8](#prop8){: data-lid="jyd9h" }, over each $T_i$ the two objects are of the form $\pi(u_i),\pi(u_i')$, and by the computation of [Proposition 9](#prop9){: data-lid="vohd7" }, for any $V\rightarrow T_i$,

$$\rIsom_{T_i}(\pi(u_i),\pi(u_i'))(V)=\{g\in G(V)\mid g\cdot u_i'\vert_V=u_i\vert_V\}$$

That is, this sheaf is represented by the fiber product of the morphism $(g\mapsto(g\cdot u_i',u_i)):G_{T_i}\rightarrow U\times_SU$ and the diagonal $\Delta_{U/S}:U\rightarrow U\times_SU$, and these local presentations glue along the descent datum to form an algebraic space.

Next, we show that $\pi$ is a smooth atlas. If $T\rightarrow[U/G]$ is given by an object $(P,\varphi)$, the canonical isomorphism $U\times_{[U/G]}T\cong P$ shows that the base change of $\pi$ is the $G$-torsor $P\rightarrow T$. Since a torsor is fppf-locally $G\times_ST$, $P$ is an algebraic space, and since $G$ is smooth, so is $P\rightarrow T$. We showed in [Proposition 8](#prop8){: data-lid="239as" } that $\pi$ is an epimorphism, so $\pi$ is a smooth atlas, and therefore $[U/G]$ is an algebraic stack.

The last of the general claims is the computation of the base change of the diagonal. Applying [Proposition 5](#prop5){: data-lid="8iz8z" } to $T=U\times_SU$ and the two objects $\pi\circ\pr_1$, $\pi\circ\pr_2$ shows that the base change of $\Delta$ along $\pi\times\pi$ is $U\times_{[U/G]}U$. By [Proposition 9](#prop9){: data-lid="d1gro" }, this is $G\times_SU$, and its morphism to $U\times_SU$ is $(\rho,\pr_2)=a$, given by the two projections. Since $\pi$ is a smooth epimorphism, so is $\pi\times\pi$. The properties of being separated, proper, and unramified are all closed under base change and fppf-local on the target ([Definition 4](#def4){: data-lid="8nms3" }), so $\Delta$ has any one of them if and only if $a$ does.

We now prove the individual claims.

1. We have $\pr_2\circ a=\pr_2$, and $\pr_2:G\times_SU\rightarrow U$ is the base change of $G\rightarrow S$, so this composite is separated if $G$ is separated. If a composite $X\rightarrow Y\rightarrow Z$ is separated, then so is $X\rightarrow Y$. Hence $a$ is separated, and therefore so is $\Delta$. Moreover, a stack is separated when $\Delta$ is proper, which by the above criterion is equivalent to $a$ being proper.

2. By the equivalent conditions stated right after [Definition 6](#def6){: data-lid="pq45j" }, $[U/G]$ is a DM stack if and only if $\Delta$ is unramified, which by the above criterion is equivalent to $a$ being unramified. The fiber of $a$ over a geometric point $(u_1,u_2)\in(U\times_SU)(\mathbb{K})$ is
    
    $$\{g\in G_\mathbb{K}\mid g\cdot u_2=u_1\}$$
    
    so it is empty if the two points lie in different orbits, and otherwise it is a torsor under the stabilizer $\rAut_\mathbb{K}(u_2)$. Since $\pr_2\circ a=\pr_2$ is smooth, it is locally of finite type. When a composite is locally of finite type, so is the first morphism, and hence $a$ is locally of finite type. Such a morphism is unramified exactly when its cotangent sheaf vanishes. By [\[Schemes\] §Differentials and Cotangent Sheaves, ⁋Proposition 5](/en/math/scheme_theory/sheaf_of_differentials#prop5){: data-lid="kr6oy" }, the cotangent sheaf commutes with base change, so the restriction of $\Omega_a$ to a fiber is the cotangent sheaf of that fiber. Since $\Omega_a$ is of finite type, by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="7n9rp" } its vanishing at each point implies the vanishing of its stalks. Therefore, if all stabilizers are unramified, then $a$ is unramified. Finally, if $G$ is étale, the base change $P\rightarrow T$ above is étale, so $\pi$ itself is an étale atlas in the sense of [Definition 6](#def6){: data-lid="su3hc" }.
:::

This completes the line of thought that motivated this section, namely the claim that quotient stacks are DM stacks (under suitable finiteness conditions). Conversely, it is known that every DM stack is locally a quotient stack. That is, for a finite-type point $x$ of a quasi-separated DM stack $\mathcal{X}$ with geometric stabilizer $G_x$, there is a stabilizer-preserving étale morphism $[\Spec A/G_x]\rightarrow\mathcal{X}$ from a quotient stack where $G_x$ acts on an affine scheme $\Spec A$. The proof is beyond the scope of this post, but we mention the fact because it is very helpful for our geometric motivation.

Let us now apply [Theorem 10](#thm10){: data-lid="s5aj6" } to the case $U=S$ considered right after [Definition 7](#def7){: data-lid="55vpi" }, namely the classifying stack, and read off the atlas and stabilizers directly.

::: Example 11 ($\bB\mathbb{G}_m$ and $\bB(\mathbb{Z}/n)$)
Take a field $\mathbb{K}$ as the base scheme.

1. $\bB\mathbb{G}_m=[\Spec\mathbb{K}/\mathbb{G}_m]$ is an algebraic stack. Since $\mathbb{G}_m$ is affine and smooth ([\[Schemes\] §Group Schemes, §§Group Schemes](/en/math/scheme_theory/group_schemes#group-schemes){: data-lid="1x7hf" }), [Theorem 10](#thm10){: data-lid="r6won" } applies. The atlas is $\Spec\mathbb{K}\rightarrow\bB\mathbb{G}_m$, and its base change is $\mathbb{G}_m\rightrightarrows\Spec\mathbb{K}$. The fiber $\bB\mathbb{G}_m(T)$ is the groupoid of line bundles on $T$ ([§Stacks, ⁋Theorem 18](/en/math/stacks/fibered_categories_and_stacks#thm18){: data-lid="lv37p" }), and the stabilizer of a point is $\mathbb{G}_m$. Since the stabilizer is $1$-dimensional, $\bB\mathbb{G}_m$ is not a DM stack but an Artin stack, and its dimension is $\dim\Spec\mathbb{K}-\dim\mathbb{G}_m=0-1=-1$.

2. Viewing $\mathbb{Z}/n$ as a constant group scheme, $\bB(\mathbb{Z}/n)=[\Spec\mathbb{K}/(\mathbb{Z}/n)]$ is a DM stack. The constant group scheme $\mathbb{Z}/n$ is the disjoint union $\coprod_{i=1}^n\Spec\mathbb{K}$, hence finite étale. Therefore the atlas $\Spec\mathbb{K}\rightarrow\bB(\mathbb{Z}/n)$ is an étale epimorphism, and its base change is $\mathbb{Z}/n\times\Spec\mathbb{K}\rightrightarrows\Spec\mathbb{K}$. The fiber $\bB(\mathbb{Z}/n)(T)$ is the groupoid of $\mathbb{Z}/n$-torsors on $T$, that is, finite étale coverings on whose fibers $\mathbb{Z}/n$ acts simply transitively, and the stabilizer of the trivial torsor is $\mathbb{Z}/n$.
:::

In this example, the group acted on a single point, so the computation was intuitive. We now consider a standard action whose stabilizer varies from point to point.

::: Example 12 ($[\mathbb{A}^1/\mathbb{G}_m]$)
Over an algebraically closed field $\mathbb{K}$, let $\mathbb{G}_m$ act on the affine line $\mathbb{A}^1$ by scalar multiplication $t\cdot x=tx$. The origin $\{0\}$ is a fixed point, and its complement $\mathbb{A}^1\setminus\{0\}=\mathbb{G}_m$ is an open orbit on which $\mathbb{G}_m$ acts simply transitively. The quotient stack $[\mathbb{A}^1/\mathbb{G}_m]$ remembers the distinct stabilizers of these two orbits.

1. The action on the open orbit $\mathbb{G}_m\hookrightarrow\mathbb{A}^1$ is free, so $[\mathbb{G}_m/\mathbb{G}_m]\cong\Spec\mathbb{K}$, which is an open point with trivial stabilizer.

2. The origin $\{0\}=\Spec\mathbb{K}$ is a fixed point on which $\mathbb{G}_m$ acts trivially, so $[\{0\}/\mathbb{G}_m]=\bB\mathbb{G}_m$, which is a closed point with stabilizer $\mathbb{G}_m$. ([Example 11](#ex11){: data-lid="emx80" })

The stack $[\mathbb{A}^1/\mathbb{G}_m]$ has dimension $1-1=0$, but its closed point has the positive-dimensional stabilizer $\mathbb{G}_m$. It is therefore an Artin stack but not a DM stack, and it preserves automorphism information that a scheme or an algebraic space cannot retain.
:::

---

**References**

**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*. Mathematical Surveys and Monographs, American Mathematical Society, 2005.  
**[Stacks]** The Stacks Project Authors, *The Stacks Project*. Available [online](https://stacks.math.columbia.edu/).
