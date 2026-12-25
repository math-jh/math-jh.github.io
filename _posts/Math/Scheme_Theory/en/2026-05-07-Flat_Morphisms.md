---
title: "Flat Morphisms"
description: "We define flat morphisms and discuss a local criterion for flatness and the geometric properties of flat morphisms. We also cover generic flatness, Chevalley's theorem, and the openness of the flat locus."
excerpt: "The definition of flat morphisms, generic flatness, and Chevalley's theorem"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/flat_morphisms
sidebar: 
    nav: "scheme_theory-en"

date: 2025-02-21
weight: 14
translated_at: 2026-07-27T18:45:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-28T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We agreed to view a scheme morphism $\varphi: X \rightarrow S$ as a family parametrized by $S$ ([§Morphisms of Schemes, ⁋Example 10](/en/math/scheme_theory/morphism_of_schemes#ex10){: data-lid="5msto" }), and defined the member of this family at $s\in S$ to be the fiber $X_s=X\times_S\Spec \kappa(s)$. ([§Fiber Products, ⁋Definition 12](/en/math/scheme_theory/fiber_products#def12){: data-lid="zrldx" }) However, we do not yet have a way to tell how well this family behaves. 

Such a family can indeed behave badly. For instance, consider

$$\Spec \mathbb{K}[t,\x]/(t\x) \rightarrow \mathbb{A}^1_\mathbb{K}=\Spec \mathbb{K}[t]$$

as a family parametrized by the variable $t$. Over a fixed point $t_0\neq 0$, the equation $t_0\x=0$ forces the fiber to be the single point $\x=0$, whereas over $t=0$ this condition is vacuous and the fiber is the entire line $\mathbb{A}^1_\mathbb{K}$ in the $\x$-direction. The dimension of the fiber jumps from $0$ to $1$. 

Computing this fiber directly reveals what goes wrong algebraically. Set $A=\mathbb{K}[t]$ and $B=\mathbb{K}[t,\x]/(t\x)$. The point $t_0$ corresponds to the maximal ideal $(t-t_0)$ of $A$, and its embedding into $\Spec A$ is the morphism

$$\Spec \kappa(t_0)\rightarrow \Spec A$$

induced by the projection $A\rightarrow \kappa(t_0)$ to the residue field $\kappa(t_0)=A/(t-t_0)$. The fiber $X_{t_0}$ over $t_0$ is the pullback of this point along $\varphi$, as in the diagram

{% diagram Math/Scheme_Theory/Flat_Morphisms-1.svg width="11.75em" alt="fiber_as_pullback" %}

and by [§Fiber Products, ⁋Lemma 2](/en/math/scheme_theory/fiber_products#lem2){: data-lid="l6mp8" }, $X_{t_0}$ is the spectrum of the tensor product

$$B\otimes_A\kappa(t_0)=\mathbb{K}[t,\x]/(t\x, t-t_0)=\mathbb{K}[\x]/(t_0\x)$$

If $t_0\neq 0$, then $t_0$ is a unit, so this is $\mathbb{K}[\x]/(\x)=\mathbb{K}$ and the fiber is a single point. If $t_0=0$, we divide out by nothing, so this is $\mathbb{K}[\x]$ itself and the fiber is the entire line.

Let us examine more closely what happens at $t_0=0$, where the dimension jumps. We regard the residue field $\kappa(0)$ as the cokernel of $\times t: A\rightarrow A$. Since $A$ is an integral domain, there is an exact sequence

$$0 \rightarrow A \xrightarrow{\ \times t\ } A \rightarrow \kappa(0) \rightarrow 0$$

To obtain the fiber, we apply $-\otimes_AB$, which gives the diagram

{% diagram Math/Scheme_Theory/Flat_Morphisms-2.svg width="19.99em" alt="tensoring_kills_injectivity" %}

Since the tensor product is only right exact, the $0$ at the left end does not survive in the bottom row. The injectivity of $\times t$ on $B$ fails precisely because $\times t$ sends $\x\neq 0$ to $t\x=0$, and geometrically this is precisely what appeared as the entire affine line surviving at $t_0=0$. 

Taking a fiber is a base change, and base change in the affine case is a tensor product, so for general $X=\Spec B$ and $S=\Spec A$ the fiber at $s\in S$ is again $\Spec (B\otimes_A\kappa(s))$. More generally, moving a family along the base is always given by the functor $-\otimes_AB$, and as we have just seen, this functor need not be exact, so similar problems arise here as well. The first condition we want to impose on a family is therefore precisely that $-\otimes_AB$ be an exact functor, that is, flatness. 

The definition of a flat module and the basic criteria for flatness are essentially the machinery of [\[Multilinear Algebra\] §Projective, Injective, and Flat Modules, ⁋Definition 7](/en/math/multilinear_algebra/various_modules#def7){: data-lid="eqlba" } and [\[Commutative Algebra\] §Flatness](/en/math/commutative_algebra/flatness){: data-lid="0ep9e" }. As with much of algebraic geometry, what matters is not so much how this machinery is built as how it works in the language of schemes.

> The concept of flatness is a riddle that comes out of algebra, but which technically is the answer to many prayers. - Mumford

## Definition of Flat Morphisms

As pointed out above, the condition we want is the geometric counterpart of the flat modules of commutative algebra.

::: Definition 1
A morphism $\varphi: X \rightarrow Y$ is called *flat* if for every $x \in X$, the local ring $\mathcal{O}_{X,x}$ is flat as an $\mathcal{O}_{Y,\varphi(x)}$-module. If in addition the underlying map of topological spaces is surjective, $\varphi$ is called *faithfully flat*.
:::

This definition makes flatness a local condition at each point, but in the affine case it can be recast as a global condition.

::: Lemma 2
Let $\varphi: \Spec B \rightarrow \Spec A$ be the morphism induced by a ring homomorphism $\phi: A \rightarrow B$. Then $\varphi$ is flat if and only if $B$ is flat as an $A$-module.
:::
::: Proof
For convenience, given $\mathfrak{q}\in \Spec B$ we write $\mathfrak{p}=\phi^{-1}(\mathfrak{q})$.

First assume $B$ is $A$-flat. Since the localization $B \rightarrow B_\mathfrak{q}$ is flat ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="mkp30" }), the functor $-\otimes_AB_\mathfrak{q}$ is the composition of $-\otimes_AB$ and $-\otimes_BB_\mathfrak{q}$, hence exact. That is, $B_\mathfrak{q}$ is $A$-flat. Moreover, since $B_\mathfrak{q}$ is an $A_\mathfrak{p}$-algebra, we have $A_\mathfrak{p}\otimes_AB_\mathfrak{q}\cong B_\mathfrak{q}$, and therefore for any $A_\mathfrak{p}$-module $M$,

$$M\otimes_AB_\mathfrak{q}\cong M\otimes_{A_\mathfrak{p}}(A_\mathfrak{p}\otimes_AB_\mathfrak{q})\cong M\otimes_{A_\mathfrak{p}}B_\mathfrak{q}$$

An injection $M'\hookrightarrow M$ of $A_\mathfrak{p}$-modules is also an injection of $A$-modules, so $M'\otimes_AB_\mathfrak{q} \rightarrow M\otimes_AB_\mathfrak{q}$ is injective, and by the above isomorphism so is $M'\otimes_{A_\mathfrak{p}}B_\mathfrak{q} \rightarrow M\otimes_{A_\mathfrak{p}}B_\mathfrak{q}$. That is, $\mathcal{O}_{\Spec B,\mathfrak{q}}=B_\mathfrak{q}$ is $\mathcal{O}_{\Spec A,\mathfrak{p}}=A_\mathfrak{p}$-flat, and since $\mathfrak{q}$ was arbitrary, $\varphi$ is flat.

Conversely, suppose $\varphi$ is flat. For each $\mathfrak{q}$, $B_\mathfrak{q}$ is $A_\mathfrak{p}$-flat and $A \rightarrow A_\mathfrak{p}$ is flat, so by the same argument as above $B_\mathfrak{q}$ is $A$-flat. Now take an injection $M'\hookrightarrow M$ of $A$-modules and set

$$K=\ker(M'\otimes_AB \rightarrow M\otimes_AB)$$

Since localization is an exact functor, $K_\mathfrak{q}=\ker(M'\otimes_AB_\mathfrak{q} \rightarrow M\otimes_AB_\mathfrak{q})=0$ for every maximal ideal $\mathfrak{q}$ of $B$. Suppose there exists $0\neq \xi\in K$. Then $\ann(\xi)$ is a proper ideal of $B$ and thus is contained in some maximal ideal $\mathfrak{q}$. But since $K_\mathfrak{q}=0$, we have $s\xi=0$ for some $s\in B\setminus \mathfrak{q}$, so $\ann(\xi)\not\subseteq \mathfrak{q}$, a contradiction. Therefore $K=0$ and $B$ is $A$-flat.
:::

Thanks to this lemma, we can almost always use the tools of commutative algebra to check flatness. For instance, the stability of flatness under base change and composition is now a purely algebraic computation.

::: Proposition 3
Flat morphisms are stable under base change and composition. That is, the following hold.

1. If $\varphi: X \rightarrow Y$ is flat and $Z \rightarrow Y$ is any morphism, then the base change $X \times_Y Z \rightarrow Z$ is flat. ([§Fiber Products](/en/math/scheme_theory/fiber_products){: data-lid="ml859" })
2. If $\varphi: X \rightarrow Y$ and $\psi: Y \rightarrow Z$ are both flat, then the composition $\psi \circ \varphi: X \rightarrow Z$ is also flat.
:::
::: Proof
By [Lemma 2](#lem2){: data-lid="fsuw2" }, both reduce to the affine case.

(1) It suffices to show that if $A \rightarrow B$ is flat, then $C \rightarrow B\otimes_AC$ is flat for any $A$-algebra $C$. For any $C$-module $M$,

$$(B \otimes_A C) \otimes_C M \cong B \otimes_A (C \otimes_C M) \cong B \otimes_A M$$

so applying $-\otimes_C (B \otimes_A C)$ to an injection $M' \hookrightarrow M$ of $C$-modules yields the map $B \otimes_A M' \rightarrow B \otimes_A M$. Since $B$ is $A$-flat, this map is injective, and therefore $B \otimes_A C$ is $C$-flat.

(2) Let $A \rightarrow B$ and $B \rightarrow C$ both be flat. Since $N \otimes_A C \cong (N \otimes_A B) \otimes_B C$ for any $A$-module $N$, the functor $-\otimes_A C$ is the composition of $-\otimes_A B$ and $-\otimes_B C$. Both functors are exact, so their composition is also exact, and therefore $C$ is $A$-flat.
:::

## Flat family

We now examine some concrete situations.

::: Example 4
The following are the most basic examples of flat morphisms.

1. The inclusion morphism $U \hookrightarrow X$ of an open subscheme is flat, because it is locally a localization, and localizations are always flat. ([\[Commutative Algebra\] §Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="l8uqa" })
2. The projection $\mathbb{A}^{n+m}_\mathbb{K} \rightarrow \mathbb{A}^n_\mathbb{K}$ between affine spaces is flat, because the corresponding ring homomorphism $\mathbb{K}[\x_1,\ldots,\x_n] \rightarrow \mathbb{K}[\x_1,\ldots,\x_n,\y_1,\ldots,\y_m]$ gives a free module structure, and free modules are flat.
3. The constant family $C \times_\mathbb{K} S \rightarrow S$ is flat. Every module over a field is free, so $C \rightarrow \Spec \mathbb{K}$ is flat, and its pullback $C\times_\mathbb{K}S \rightarrow S$ is also flat by the base change part of [Proposition 3](#prop3){: data-lid="20em3" }.

On the other hand, a typical example of a non-flat morphism is the morphism

$$X=\Spec \mathbb{K}[t,\x]/(t\x) \rightarrow \mathbb{A}^1_\mathbb{K}$$

from the introduction. We have already seen that $\times t$ is not injective on $B=\mathbb{K}[t,\x]/(t\x)$, so its non-flatness is now a direct consequence of [Lemma 2](#lem2){: data-lid="c3yy7" }. Intuitively, $X$ is the union of the two coordinate axes in the plane, of which $\{\x=0\}$ surjects onto the base but $\{t=0\}$ maps to a single point of the base. That is, $X$ has a component that does not spread out along the base but lies entirely in a single fiber, and this is what inflates the fiber at $t=0$.
:::

In algebraic terms, what breaks flatness in this counterexample is that $B$ contains an element $\x\neq 0$ that kills the parameter $t$, that is, that $t$ is a zerodivisor in $B$. When the base is the spectrum of a PID, this phenomenon is exactly equivalent to the failure of flatness.

::: Proposition 5
Let $A$ be a PID and $B$ an $A$-algebra. Then $\Spec B \rightarrow \Spec A$ is flat if and only if no nonzero element of $A$ is a zerodivisor in $B$.
:::
::: Proof
By [Lemma 2](#lem2){: data-lid="4f7fk" }, the morphism is flat if and only if $B$ is $A$-flat. Since $A$ is a PID, it is in particular an integral domain, and therefore no nonzero element of $A$ is a zerodivisor in $A$. Now apply [\[Commutative Algebra\] §Flatness, ⁋Corollary 3](/en/math/commutative_algebra/flatness#cor3){: data-lid="eg97f" } to $M=B$.
:::

That is, a family over $\mathbb{K}[t]$ is flat if and only if its coordinate ring is torsion-free as a $\mathbb{K}[t]$-module. A torsion element is one killed by a single function on the base, and geometrically a component trapped in a single fiber gives rise to such an element.

To make this precise, we need the dominant morphisms of [§Properties of Scheme Morphisms, ⁋Definition 19](/en/math/scheme_theory/properties_of_scheme_morphisms#def19){: data-lid="poclo" }. Below, we say that an irreducible component $Z$ of $X$ dominates the base if, after giving $Z$ the reduced closed subscheme structure, the composition of the inclusion with $\varphi$ is dominant.

::: Corollary 6
Let $B$ be a Noetherian $\mathbb{K}[t]$-algebra such that $X=\Spec B$ is reduced. Then $X \rightarrow \mathbb{A}^1_\mathbb{K}$ is flat if and only if every irreducible component of $X$ dominates $\mathbb{A}^1_\mathbb{K}$.
:::
::: Proof
By [Proposition 5](#prop5){: data-lid="x048k" }, flatness is equivalent to the condition that no nonzero element of $\mathbb{K}[t]$ is a zerodivisor in $B$.

Since $B$ is Noetherian, the set of all zerodivisors of $B$ is the union of the elements of $\Ass B$. ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="i61hr" }) Since $B$ is also assumed to be reduced, this union is precisely the union of the minimal prime ideals $\mathfrak{p}_1,\ldots, \mathfrak{p}_k$ of $B$. Indeed, the first result of this theorem is that minimal primes always belong to $\Ass B$. Conversely, if $B$ is reduced, then

$$(0)=\mathfrak{N}(B)=\bigcap_{i=1}^k \mathfrak{p}_i$$

so if $a$ is a zerodivisor with $ab=0$ and $b\neq 0$, we can choose $i$ with $b\not\in \mathfrak{p}_i$, and then $ab=0\in \mathfrak{p}_i$ gives $a\in \mathfrak{p}_i$.

The $\mathfrak{p}_i$ correspond precisely to the generic points of the irreducible components $Z_i=V(\mathfrak{p}_i)$ of $X$. Thus $0\neq f\in \mathbb{K}[t]$ is a zerodivisor in $B$ if and only if $f\in \mathfrak{p}_i$ for some $i$, that is, $f$ vanishes identically on $Z_i$. If $f$ vanishes on $Z_i$, then the image of $Z_i$ is contained in the proper closed subset $Z(f)\subsetneq \mathbb{A}^1_\mathbb{K}$, so $Z_i$ does not dominate $\mathbb{A}^1_\mathbb{K}$. Conversely, if $Z_i$ does not dominate $\mathbb{A}^1_\mathbb{K}$, then the closure of its image is a proper closed subset, so there exists a nonzero $f\in \mathbb{K}[t]$ vanishing on it, and this $f$ belongs to $\mathfrak{p}_i$ and is therefore a zerodivisor. This proves the claim.
:::

The scheme $X=\Spec \mathbb{K}[t,\x]/(t\x)$ from the introduction is reduced and its component $\{t=0\}$ does not dominate the base, so [Corollary 6](#cor6){: data-lid="g08do" } immediately gives non-flatness.

Note, however, that flatness does not prevent a family from changing; it only prevents the family from collapsing. For instance, a flat family can have a singular fiber.

::: Example 7
In this example, we examine families of curves in which a specific fiber becomes singular. Recall that two curve singularities of particular importance were the cusp singularity and the nodal singularity. ([\[Algebraic Varieties\] §Tangent Spaces and Smoothness, ⁋Example 7](/en/math/algebraic_varieties/tangent_spaces_and_smoothness#ex7){: data-lid="yn5va" })

First, consider the family of curves

$$\Spec \mathbb{K}[t, \x, \y]/(\y^2 - \x^3 - t) \rightarrow \mathbb{A}^1_\mathbb{K}$$

Since the relation gives $t = \y^2 - \x^3$, the coordinate ring is isomorphic to $\mathbb{K}[\x,\y]$, and under this isomorphism the action of $\mathbb{K}[t]$ is given by $t \mapsto \y^2-\x^3$. Since $\y^2-\x^3$ is not constant, it is transcendental over $\mathbb{K}$, and therefore $\mathbb{K}[t] \rightarrow \mathbb{K}[\x,\y]$ is injective. Then nonzero elements of $\mathbb{K}[t]$ map to nonzero elements of an integral domain and cannot be zerodivisors, so this morphism is flat by [Proposition 5](#prop5){: data-lid="f71e0" }. Nevertheless, the fiber over $t=0$ is $\y^2=\x^3$, which has a cusp singularity.

{% interactive Math/Scheme_Theory/Flat_Morphisms-3 width="16em" alt="Fibers of a flat family acquiring a cusp at t=0" %}

The same holds for another family of curves,

$$\Spec \mathbb{K}[t, \x, \y]/(\x\y - t) \rightarrow \mathbb{A}^1_\mathbb{K}$$

Setting $t=\x\y$, the coordinate ring is isomorphic to the integral domain $\mathbb{K}[\x,\y]$, and since $\x\y$ is not constant either, the morphism is flat for the same reason. The fiber over $t\neq 0$ is the smooth hyperbola $\x\y=t$, but the fiber over $t=0$ is $\x\y=0$, which has a nodal singularity where two lines meet.

{% interactive Math/Scheme_Theory/Flat_Morphisms-4 width="16em" alt="Fibers of a flat family acquiring a node at t=0" %}

In short, what flatness controls is not whether the fibers become singular, but whether they vary without changing size.
:::

In the families we have seen so far, the fibers were all curves in $\mathbb{A}^2$, so the points at infinity were missing. To include them as well, it is natural to cut out the curves in $\mathbb{P}^2$. ([§Projective Space and the Proj Construction](/en/math/scheme_theory/projective_schemes){: data-lid="cwgzb" }) Then $X$ is no longer affine, so flatness must be checked on each affine chart.

::: Example 8
Consider the graded ring $A_\bullet=\mathbb{K}[t][\x,\y,\z]$ graded by the degree in $\x,\y,\z$. Here $t$ has degree $0$, so the base ring is $A_0=\mathbb{K}[t]$. On the charts, we have $A_{(\x)}=\mathbb{K}[t][\y/\x,\z/\x]$, so $D_+(\x)$ is $\mathbb{A}^2_{\mathbb{K}[t]}$, where $t$ survives the localization because it has degree $0$. Gluing the three charts identifies $\Proj A_\bullet$ with $\mathbb{P}^2\times_\mathbb{K}\mathbb{A}^1_\mathbb{K}$, and the inclusions $A_0\subseteq A_{(f)}$ for all $f$ glue to give the structure morphism $\Proj A_\bullet \rightarrow \mathbb{A}^1_\mathbb{K}$.

Now consider $\x\z-t\y^2$. Since $\x\z$ and $t\y^2$ both have degree $2$ in $\x,\y,\z$, this is a homogeneous element. Here again we use that $t$ has degree $0$. Therefore $(\x\z-t\y^2)$ is a homogeneous ideal, and by [§Closed Subschemes of Projective Space, ⁋Proposition 1](/en/math/scheme_theory/closed_subschemes_of_projective_spaces#prop1){: data-lid="6gvcj" },

$$X=\Proj A_\bullet/(\x\z-t\y^2)$$

is the closed subscheme $V_+(\x\z-t\y^2)$ of $\mathbb{P}^2\times_\mathbb{K}\mathbb{A}^1_\mathbb{K}$. That is, $X$ is a family of curves cut out in $\mathbb{P}^2$ by the equation $\x\z=t\y^2$, and the structure morphism above makes this a family over $\mathbb{A}^1_\mathbb{K}$.

We check that this morphism is flat on the three affine charts. On $D_+(\y)$, setting $u=\x/\y$ and $v=\z/\y$ and dividing the relation by $\y^2$ gives $uv=t$, so the coordinate ring is $\mathbb{K}[t][u,v]/(uv-t)$, which is isomorphic to the integral domain $\mathbb{K}[u,v]$ via $t=uv$. Since $uv$ is not constant either, the morphism is flat here by [Proposition 5](#prop5){: data-lid="abh4x" }, for the same reason as in [Example 7](#ex7){: data-lid="zf2kp" }. On $D_+(\x)$, setting $w=\y/\x$ and $s=\z/\x$ and dividing the relation by $\x^2$ gives $s=tw^2$, so the coordinate ring is $\mathbb{K}[t][w]$, which is a free $\mathbb{K}[t]$-module and hence flat. The case of $D_+(\z)$ is symmetric. Since these three charts cover $X$, the morphism $X \rightarrow \mathbb{A}^1_\mathbb{K}$ is flat.

As for the fibers, over $t=a\neq 0$ the fiber is the conic $\x\z=a\y^2$ in $\mathbb{P}^2$, which is smooth and isomorphic to $\mathbb{P}^1$. Over $t=0$, on the other hand, it is $\x\z=0$, that is, the curve formed by the two lines $\{\x=0\}$ and $\{\z=0\}$ meeting at the point $[0:1:0]$. This is thus a non-constant family of curves in which a smooth conic degenerates into two lines, yet every fiber remains $1$-dimensional.
:::

## Failure of Flatness

Let us now examine when a morphism fails to be flat. Intuitively, this happens when some part of $X$ fails, in one way or another, to spread out along the base and lies entirely in a single fiber. In the language of [Proposition 5](#prop5){: data-lid="yhr72" }, this manifests as an element killed by a function on the base, that is, as torsion. How this looks from the outside, however, depends on what is trapped, and there are three cases.

The first is $\Spec \mathbb{K}[t,\x]/(t\x)$ from the introduction, where the $\x$-axis lies entirely in the fiber over $t=0$ and the dimension of the fiber jumps from $0$ to $1$. This case, already treated in [Example 4](#ex4){: data-lid="rilx7" }, is the one where a positive-dimensional component is trapped in the fiber direction.

In the second example, what is trapped is $0$-dimensional. The dimension then does not change anywhere, and only the number of points in the fiber changes.

::: Example 9
Let $X$ be the affine line with one isolated point added above the origin. Its coordinate ring is

$$B=\mathbb{K}[t]\times \mathbb{K}$$

and the picture becomes clear if we write out the prime ideals of $B$ directly. Since $e=(0,1)$ satisfies $e(1-e)=0$, any prime ideal of $B$ contains exactly one of $e$ and $1-e$. Those containing $e$ correspond to prime ideals of $B/(0\times \mathbb{K})=\mathbb{K}[t]$, and those containing $1-e$ to prime ideals of $B/(\mathbb{K}[t]\times 0)=\mathbb{K}$. In the plane $\mathbb{A}^2_\mathbb{K}$, we can realize this as $X=Z(t\x, \x^2-\x)$.

Now define $\phi:\mathbb{K}[t] \rightarrow B$ by $t\mapsto (t,0)$. Then $\phi(f)=(f, f(0))$, so we have

$$\phi^{-1}(\mathfrak{p}\times \mathbb{K})=\mathfrak{p},\qquad \phi^{-1}(\mathbb{K}[t]\times 0)=(t)$$

Thus over every point other than the origin of the affine line, which is the target of $\Spec\phi$, the fiber consists of the same point of $X$ alone, but the fiber over the origin has two points, namely the origin of $X$ and the point above it. The dimension of the fiber is $0$ everywhere, but the number of points in the fiber jumps from $1$ to $2$.

This morphism is not flat because $(0,1)\neq 0$ and $t\cdot (0,1)=0$, so $t$ is a zerodivisor in $B$. ([Proposition 5](#prop5){: data-lid="35ij5" }) Since $X$ is reduced, we can also draw the same conclusion from [Corollary 6](#cor6){: data-lid="k7pfj" }, because one of the two components, the isolated point, does not dominate $\mathbb{A}^1_\mathbb{K}$.
:::

In the last example, what is trapped is an embedded point ([§Algebraic Structure of Schemes, ⁋Definition 9](/en/math/scheme_theory/algebra_of_schemes#def9){: data-lid="j7yhh" }). This time neither the dimension nor the number of points changes, but the length of the fiber does. ([\[Commutative Algebra\] §The Jordan-Hölder Theorem, ⁋Definition 2](/en/math/commutative_algebra/Jordan-Holder_theorem#def2){: data-lid="801tl" })

::: Example 10
Consider the scheme morphism

$$X=\Spec \mathbb{K}[t,\x]/(\x^2, t\x) \rightarrow \mathbb{A}^1_\mathbb{K}$$

Since the ideal decomposes as $(\x^2, t\x)=(\x)\cap (t,\x^2)$, $X$ is the $t$-axis, and the origin is an embedded point.

The fiber of this morphism over $t=a$ is $\mathbb{K}[\x]/(\x^2, a\x)$. If $a\neq 0$, then $a$ is a unit, so $\x=0$ is forced and the fiber is $\mathbb{K}$. If $a=0$, however, the fiber is $\mathbb{K}[\x]/(\x^2)$, which is a single point of length $2$. Topologically, $\Spec \mathbb{K}$ and $\Spec \mathbb{K}[\x]/(\x^2)$ are both a single point, so the dimension and the number of points of the fiber remain the same, yet the length still jumps from $1$ to $2$.

This morphism is indeed not flat by [Proposition 5](#prop5){: data-lid="4avxm" }, since $\x\neq 0$ while $t\x=0$. Note, however, that [Corollary 6](#cor6){: data-lid="au90n" }, the criterion derived from this proposition, does not apply here because $X$ is not reduced. Indeed, the reduced structure of $X$ is the $t$-axis, which is isomorphic to the base and hence flat, so the failure is visible only in the scheme structure.
:::

{% diagram Math/Scheme_Theory/Flat_Morphisms-5.svg width="38.19em" alt="The fibers of three families that are not flat" %}

Two things are interesting about these three cases. First, although we examined three different examples, the length in [Example 10](#ex10){: data-lid="8etoe" } essentially accounts for the failure in [Example 9](#ex9){: data-lid="objc9" } as well. Moreover, if we go one level up and use the Hilbert polynomial, we also cover the example from the introduction. ([\[Algebraic Varieties\] §Bézout's Theorem, ⁋Proposition 3](/en/math/algebraic_varieties/bezout_theorem#prop3)) That is, all three failures are jumps of a single polynomial, and indeed a projective family over a Noetherian integral scheme is flat if and only if the Hilbert polynomial of its fibers is constant. The other interesting point is the direction of the jump. In all three cases, the value is small on a general open set and grows as we move to the place where flatness breaks, and it never moves in the opposite direction. At the end of this post we will see that this is not a coincidence.

## Generic Flatness and Chevalley's Theorem

In the rest of this post we examine further geometric properties of flat morphisms. For this we need two preliminary results, to which this section is devoted. Both can be proved using [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 6](/en/math/commutative_algebra/noether_normalization#thm6){: data-lid="nhkv6" }.

::: Proposition 11 (Generic flatness)
Let $Y$ be a Noetherian integral scheme and $\varphi: X \rightarrow Y$ a finite type morphism. Then $Y$ has a dense open subset $U$ such that $\varphi\rvert^U: \varphi^{-1}(U) \rightarrow U$ is flat.
:::
::: Proof
Since $Y$ is irreducible, every nonempty open subset of $Y$ is dense. Therefore, it suffices to fix an affine open $V=\Spec A$ of $Y$ and find $U$ inside it. Since $Y$ is an integral scheme, $A=\mathcal{O}_Y(V)$ is an integral domain, and since an affine open of a Noetherian scheme is the spectrum of a Noetherian ring, $A$ is also a Noetherian ring. ([§The Topology of Schemes, ⁋Lemma 13](/en/math/scheme_theory/topology_of_schemes#lem13){: data-lid="qrlyj" })

Since $\varphi$ is of finite type, $\varphi^{-1}(V)$ is covered by finitely many affine opens $\Spec B_1,\ldots, \Spec B_k$ ([§Properties of Scheme Morphisms, ⁋Definition 14](/en/math/scheme_theory/properties_of_scheme_morphisms#def14){: data-lid="vgz16" }), and each $B_i$ is a finite type $A$-algebra. Applying [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 6](/en/math/commutative_algebra/noether_normalization#thm6){: data-lid="s9m4a" } to $M=B_i$, we obtain $0\neq a_i\in A$ such that $(B_i)_{a_i}$ is a free $A_{a_i}$-module. Set $a=a_1\cdots a_k$. Each $(B_i)_a$ is a localization of the free module $(B_i)_{a_i}$ and hence is still a free $A_a$-module. Since free modules are flat, by [Lemma 2](#lem2){: data-lid="avlrf" } the morphism

$$\Spec (B_i)_a \rightarrow \Spec A_a=D(a)$$

is flat. Flatness is a local condition on $X$ and the $\Spec (B_i)_a$ cover $\varphi^{-1}(D(a))$, so $\varphi^{-1}(D(a)) \rightarrow D(a)$ is flat. Since $A$ is an integral domain and $a\neq 0$, $D(a)$ is nonempty, so we may take $U=D(a)$.
:::

The second result concerns the shape of the image. The image of a morphism is in general neither open nor closed, but the image of a finite type morphism is always well behaved in the following sense.

::: Definition 12
A subset of a topological space $T$ is called *constructible* if it can be written as a finite union of locally closed subsets. ([\[Topology\] §Quotient Spaces, ⁋Definition 1](/en/math/topology/quotient_spaces#def1){: data-lid="w72ev" })
:::

Intuitively, constructible subsets are the sets that can be cut out using the zero loci of finitely many equations and their complements, pieces that match our idea of geometric objects. More precisely, a locally closed subset is the intersection $U\cap Z$ of an open set and a closed set, and its complement is again a union $(T\setminus U)\cup(T\setminus Z)$ of two locally closed subsets ([\[Topology\] §Quotient Spaces, ⁋Proposition 2](/en/math/topology/quotient_spaces#prop2){: data-lid="9nroh" }), so the collection of constructible subsets is closed under finite unions, finite intersections, and complements.

::: Theorem 13 (Chevalley)
Let $Y$ be a Noetherian scheme and $\varphi: X \rightarrow Y$ a finite type morphism. Then $\varphi(X)$ is a constructible subset of $Y$.
:::
::: Proof
Since $Y$ is Noetherian, it is covered by finitely many affine opens $V_j$, and since $\varphi$ is of finite type, each $\varphi^{-1}(V_j)$ is also covered by finitely many affine opens. Therefore, $\varphi(X)$ is the union of the images of finitely many morphisms of the form $\Spec B \rightarrow \Spec A$. A constructible subset of the open set $V_j$ is constructible in $Y$, and a finite union of constructible subsets is constructible, so it suffices to treat the case where $Y=\Spec A$, $X=\Spec B$, and $B$ is a finite type $A$-algebra via a ring homomorphism $\phi: A \rightarrow B$.

We prove this affine case by Noetherian induction on closed subsets of $Y$. For a closed subset $Z$ of $Y=\Spec A$, let $P(Z)$ be the following statement.

> The image of any finite type morphism of the form $\Spec C \rightarrow Z$ is a constructible subset of $Y$.

Since $A$ is Noetherian, $Y=\Spec A$ is a Noetherian space ([§The Topology of Schemes, ⁋Proposition 7](/en/math/scheme_theory/topology_of_schemes#prop7){: data-lid="oi1yb" }), so we can use Noetherian induction on it. ([\[Topology\] §Dimension, ⁋Proposition 14](/en/math/topology/dimension#prop14){: data-lid="0c05p" }) That is, it suffices to prove $P(Y)$ under the assumption that $P(Z)$ holds for every proper closed subset $Z\subsetneq Y$.

Let $\mathfrak{N}=\mathfrak{N}(A)$ be the nilradical of $A$. Since $\mathfrak{N}B$ is a nilpotent ideal of $B$, $\Spec B/\mathfrak{N}B$ and $\Spec B$ are the same topological space, and the same holds for $\Spec A/\mathfrak{N}$ and $\Spec A$. ([§Dimension, §§Dimension of Schemes](/en/math/scheme_theory/dimension#dimension-of-schemes){: data-lid="p5n6j" }) Therefore, replacing $A$ with $A/\mathfrak{N}$ and $B$ with $B/\mathfrak{N}B$ if necessary, we may assume that $A$ is reduced.

Let $\mathfrak{p}_1,\ldots, \mathfrak{p}_k$ be the minimal primes of $A$. Every prime ideal contains some minimal prime, so $Y=\bigcup_j V(\mathfrak{p}_j)$. If $k\geq 2$, each $V(\mathfrak{p}_j)$ is a proper closed subset of $Y$, and

$$\varphi(X)=\bigcup_{j=1}^k \varphi\big(X\times_Y V(\mathfrak{p}_j)\big)$$

Each base change $X\times_YV(\mathfrak{p}_j)=\Spec (B\otimes_AA/\mathfrak{p}_j) \rightarrow V(\mathfrak{p}_j)$ is still affine and of finite type, so each term is constructible by the induction hypothesis $P(V(\mathfrak{p}_j))$, and hence so is $\varphi(X)$. Therefore, it suffices to consider the case $k=1$, that is, the case where $A$ is an integral domain.

The case $B=0$ is trivial, so assume $B\neq 0$. Then by [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 6](/en/math/commutative_algebra/noether_normalization#thm6){: data-lid="1j4fc" }, there exists $0\neq a\in A$ such that $B_a$ is a free $A_a$-module. The case where $a$ is a unit is likewise trivial, so assume $a$ is a non-unit. In this case, since $A$ is an integral domain, $V(a)$ is a proper closed subset of $Y$.

First suppose $B_a=0$. Then $\phi(a)$ is nilpotent in $B$ and hence belongs to every prime ideal of $B$. Therefore $\varphi(X)\subseteq V(a)$, and since $\varphi(X)$ equals the image of the base change $X\times_YV(a) \rightarrow V(a)$, it is constructible by the induction hypothesis $P(V(a))$.

Finally, suppose $B_a\neq 0$, so that $B_a$ is a nonzero free $A_a$-module, and let $r$ be its rank. For any $\mathfrak{p}\in D(a)$,

$$B_a\otimes_{A_a}\kappa(\mathfrak{p})\cong \kappa(\mathfrak{p})^{\oplus r}\neq 0$$

so the fiber over $\mathfrak{p}$ is nonempty, and therefore $D(a)\subseteq \varphi(X)$. Then

$$\varphi(X)=D(a)\cup \big(\varphi(X)\cap V(a)\big)$$

and since $\varphi(X)\cap V(a)$ is the image of the base change $X\times_YV(a) \rightarrow V(a)$, it is constructible by the induction hypothesis $P(V(a))$. The open set $D(a)$ is also constructible, and therefore so is $\varphi(X)$.
:::

Finally, we also record when a constructible set is open.

::: Lemma 14
Let $E$ be a constructible subset of a Noetherian scheme $Y$. If $E$ is closed under generization, that is, if $y'\in E$ whenever $y\in E$ and $y\in \overline{\{y'\}}$, then $E$ is an open subset of $Y$.
:::
::: Proof
The complement $F=Y\setminus E$ is constructible and closed under specialization. Using this, we show that $F$ is closed. The case $F=\emptyset$ is trivial, so assume $F\neq \emptyset$, and let $Z_1,\ldots, Z_k$ be the irreducible components of $Z=\overline{F}$, which are finite in number because $Y$ is Noetherian.

We first show that $\overline{F\cap Z_j}=Z_j$ for each $j$. If $W=\overline{F\cap Z_j}\subsetneq Z_j$, then $F\subseteq W\cup \bigcup_{i\neq j}Z_i$, and since the right-hand side is closed, $Z=\overline{F}\subseteq W\cup \bigcup_{i\neq j}Z_i$, which contradicts the fact that $Z_j$ is an irreducible component of $Z$.

Now write $F$ as a finite union of locally closed subsets $F=\bigcup_{i=1}^n (U_i\cap C_i)$. Since $Z_j$ is irreducible and

$$Z_j=\overline{F\cap Z_j}=\bigcup_{i=1}^n \overline{U_i\cap C_i\cap Z_j}$$

we have $\overline{U_i\cap C_i\cap Z_j}=Z_j$ for some $i$. Then $U_i\cap C_i\cap Z_j\subseteq C_i$ and $C_i$ is closed, so $Z_j\subseteq C_i$, and therefore

$$U_i\cap Z_j\subseteq U_i\cap C_i\subseteq F$$

Moreover, $U_i\cap Z_j$ is an open subset of $Z_j$, and it is nonempty because its closure is $Z_j$. Since $Z_j$ is an irreducible closed subset of $Y$, it has a generic point $\zeta_j$, and every nonempty open subset of $Z_j$ contains $\zeta_j$, so $\zeta_j\in F$.

Since $F$ is closed under specialization, $Z_j=\overline{\{\zeta_j\}}\subseteq F$. This holds for all $j$, so $Z=\bigcup_j Z_j\subseteq F$. The inclusion $F\subseteq Z$ is obvious, so $F=Z$ is closed.
:::

## Geometric Properties of Flat Morphisms

With all the preparations complete, we now examine the geometric meaning of flatness. The point of flatness is that it controls how the fibers fit together, and we start from the observation that a flat local homomorphism is automatically faithfully flat.

::: Lemma 15
Suppose that a local homomorphism $\phi: (A,\mathfrak{m}) \rightarrow (B,\mathfrak{n})$ between local rings makes $B$ a flat $A$-module. Then $M\otimes_AB\neq 0$ for any nonzero $A$-module $M$, and in particular $\Spec B \rightarrow \Spec A$ is surjective.
:::
::: Proof
Choose $0\neq \xi\in M$. Since $\ann(\xi)$ is a proper ideal of $A$, we have $\ann(\xi)\subseteq \mathfrak{m}$, and $A/\ann(\xi)\cong A\xi$ is a submodule of $M$. Applying the exact functor $-\otimes_AB$, we obtain an injection

$$B/\ann(\xi)B\cong (A/\ann(\xi))\otimes_AB\hookrightarrow M\otimes_AB$$

Since $\phi$ is a local homomorphism, $\ann(\xi)B\subseteq \mathfrak{m}B\subseteq \mathfrak{n}\subsetneq B$, so $B/\ann(\xi)B\neq 0$ and hence $M\otimes_AB\neq 0$.

Now let $\mathfrak{p}\in \Spec A$ and set $M=\kappa(\mathfrak{p})$. Since $\kappa(\mathfrak{p})\neq 0$, the ring

$$B\otimes_A\kappa(\mathfrak{p})$$

of the fiber is nonzero, and therefore has a prime ideal. The point of $\Spec B$ corresponding to such a prime ideal lies over $\mathfrak{p}$, so $\Spec B \rightarrow \Spec A$ is surjective.
:::

From this we obtain the *going-down* property, namely that flat morphisms lift generizations. ([\[Commutative Algebra\] §System of Parameters, ⁋Lemma 8](/en/math/commutative_algebra/system_of_parameters#lem8){: data-lid="0jneo" })

::: Proposition 16
Let $\varphi: X \rightarrow Y$ be a flat morphism, let $x \in X$ and $y=\varphi(x)$, and let $y'$ be a generization of $y$, that is, a point such that $y \in \overline{\{y'\}}$. Then there exists a generization $x'$ of $x$ such that $\varphi(x')=y'$.
:::
::: Proof
Choose an affine open neighborhood $V=\Spec A$ of $y$, and then an affine open neighborhood $U=\Spec B$ of $x$ inside $\varphi^{-1}(V)$. Since $y'$ is a generization of $y$, we have $y'\in V$. Therefore, we may assume that $X=\Spec B$ and $Y=\Spec A$. Let $\phi: A \rightarrow B$ be the ring homomorphism corresponding to $\varphi$, and write $x=\mathfrak{q}$, $y=\mathfrak{p}=\phi^{-1}(\mathfrak{q})$, and $y'=\mathfrak{p}'\subseteq \mathfrak{p}$.

By [Lemma 2](#lem2){: data-lid="lp3la" }, $A_\mathfrak{p} \rightarrow B_\mathfrak{q}$ is a flat local homomorphism, so $\Spec B_\mathfrak{q} \rightarrow \Spec A_\mathfrak{p}$ is surjective by [Lemma 15](#lem15){: data-lid="xwpq1" }. In particular, there is a point of $\Spec B_\mathfrak{q}$ lying over $\mathfrak{p}'A_\mathfrak{p}\in \Spec A_\mathfrak{p}$, and the corresponding prime ideal $\mathfrak{q}'$ of $B$ satisfies $\mathfrak{q}'\subseteq \mathfrak{q}$ and $\phi^{-1}(\mathfrak{q}')=\mathfrak{p}'$. Since $\mathfrak{q}'\subseteq \mathfrak{q}$ means that $x\in \overline{\{x'\}}$ for $x'=\mathfrak{q}'$, this $x'$ is the desired point.
:::

That is, generizations in the base always lift along a flat morphism. In particular, if $Y$ is irreducible with generic point $y$, then any point of $X$ is a specialization of some point of the generic fiber $X_y$, and therefore no component of $X$ can be trapped in a single fiber. What we observed in [Corollary 6](#cor6){: data-lid="hfg9v" } for families over a curve thus holds in general.

The first consequence of going-down is an exact formula for dimensions. For a flat morphism, the local dimension of $X$ is exactly the sum of the local dimension of the base and that of the fiber.

::: Proposition 17
Let $\varphi: X \rightarrow Y$ be a flat morphism between locally Noetherian schemes, and let $x\in X$ and $y=\varphi(x)$. Then

$$\dim \mathcal{O}_{X,x}=\dim \mathcal{O}_{Y,y}+\dim \mathcal{O}_{X_y,x}$$

where $X_y=\varphi^{-1}(y)$ is the fiber at $y$.
:::
::: Proof
We first identify the local ring of the fiber. We localize to the affine situation $X=\Spec B$, $Y=\Spec A$, let $\phi: A \rightarrow B$ be the ring homomorphism corresponding to $\varphi$, and set $x=\mathfrak{q}$, $y=\mathfrak{p}=\phi^{-1}(\mathfrak{q})$. By definition, $X_y=\Spec (B\otimes_A\kappa(\mathfrak{p}))$, and the local ring at the point corresponding to $x$ is

$$\mathcal{O}_{X_y,x}=(B\otimes_A\kappa(\mathfrak{p}))_\mathfrak{q}\cong B_\mathfrak{q}\otimes_{A_\mathfrak{p}}\kappa(\mathfrak{p})\cong B_\mathfrak{q}/\mathfrak{p}B_\mathfrak{q}=\mathcal{O}_{X,x}/\mathfrak{m}_y\mathcal{O}_{X,x}$$

That is, the local ring of the fiber is the quotient of $\mathcal{O}_{X,x}$ by the maximal ideal of $\mathcal{O}_{Y,y}$.

Since $X$ and $Y$ are locally Noetherian, $\mathcal{O}_{X,x}$ and $\mathcal{O}_{Y,y}$ are Noetherian local rings, and $\mathcal{O}_{Y,y} \rightarrow \mathcal{O}_{X,x}$ is a flat local homomorphism by [Lemma 2](#lem2){: data-lid="0xbu2" }. Therefore applying [\[Commutative Algebra\] §System of Parameters, ⁋Theorem 9](/en/math/commutative_algebra/system_of_parameters#thm9){: data-lid="jw98o" } gives the desired equality.
:::

If $X$ and $Y$ are integral schemes of finite type over a field $\mathbb{K}$, then $\dim \mathcal{O}_{X,x}=\dim X$ at closed points, so for a closed point $y$ in the image of $\varphi$, [Proposition 17](#prop17){: data-lid="nluh4" } takes the familiar form

$$\dim X_y=\dim X-\dim Y$$

This equality gives another explanation of the non-flatness of the example from the introduction. Let $x$ be the origin of $X=\Spec \mathbb{K}[t,\x]/(t\x)$ in that example. By [§Dimension, ⁋Proposition 8](/en/math/scheme_theory/dimension#prop8){: data-lid="8jd47" }, the dimension of the local ring at $x$ is the maximal length of a chain of irreducible closed subsets going up from the origin. The problem is that once we go up to one of the two irreducible closed subsets containing the origin (namely the $t$-axis and the $\x$-axis), no larger irreducible closed subset contains it, so $\dim \mathcal{O}_{X,x}=1$. For the origin $y$ of $Y=\mathbb{A}_\mathbb{K}^1$, on the other hand, we have $\dim \mathcal{O}_{Y,y}=1$ for the same reason, and the local ring at the origin of the fiber $X_y=\mathbb{A}^1_\mathbb{K}$ also has dimension $1$. Since $1\neq 1+1$, this morphism is not flat. In the language of [Proposition 16](#prop16){: data-lid="o8bl5" }, the $\x$-axis, a component passing through $x$, is trapped entirely in the fiber over $t=0$ and cannot extend in the base direction, and this shows up as $\dim \mathcal{O}_{X,x}=1\neq 2$. Such a trapped component contributes its dimension $1$ in the fiber direction to the right-hand side, but it has no base direction, and this breaks the equality.

Another geometric property of flat morphisms is that they send open sets to open sets, which is a consequence of [Theorem 13](#thm13){: data-lid="yx0nc" } and [Lemma 14](#lem14){: data-lid="urmag" }.

::: Proposition 18
Let $Y$ be a Noetherian scheme and $\varphi: X \rightarrow Y$ a flat morphism of finite type. Then $\varphi$ is an open map. That is, $\varphi(U)$ is an open subset of $Y$ for any open set $U\subseteq X$.
:::
::: Proof
Since $Y$ is Noetherian and $\varphi$ is of finite type, each affine open in a covering of $X$ is the spectrum of a finite type algebra over a Noetherian ring and hence is Noetherian by [\[Commutative Algebra\] §Basic Notions, ⁋Theorem 12](/en/math/commutative_algebra/basic_notions#thm12){: data-lid="53gy8" }. Since $\varphi$ is quasi-compact, $X$ is also quasi-compact. That is, $X$ is a Noetherian scheme in the sense of [§The Topology of Schemes, ⁋Definition 14](/en/math/scheme_theory/topology_of_schemes#def14){: data-lid="46br4" }, and in particular is Noetherian as a topological space. Then an open set $U\subseteq X$ is again Noetherian by [\[Topology\] §Dimension, ⁋Proposition 13](/en/math/topology/dimension#prop13){: data-lid="o2drc" }, and hence quasi-compact by [\[Topology\] §Dimension, ⁋Proposition 12](/en/math/topology/dimension#prop12){: data-lid="7u86q" }. Since the inclusion of an open subscheme is flat ([Example 4](#ex4){: data-lid="1f6oq" }), the composition $\varphi\vert_U: U \rightarrow Y$ is also flat by [Proposition 3](#prop3){: data-lid="173sv" }, and it is of finite type. Therefore it suffices to treat the case $U=X$, that is, to show that $\varphi(X)$ is open.

By [Theorem 13](#thm13){: data-lid="kab2j" }, $\varphi(X)$ is constructible. Given $y\in \varphi(X)$ and a generization $y'$ of $y$, choose $x$ with $\varphi(x)=y$. Then [Proposition 16](#prop16){: data-lid="m9ihh" } gives $x'$ with $\varphi(x')=y'$, so $y'\in \varphi(X)$. That is, $\varphi(X)$ is closed under generization. By [Lemma 14](#lem14){: data-lid="j29sj" }, $\varphi(X)$ is open.
:::

## Local Criterion for Flatness

Finally, we record a criterion for checking flatness at each point. Algebraically, the failure of $\otimes$ to be left exact is measured by its left derived functor, namely $\Tor$. In particular, flatness was characterized by the vanishing of $\Tor_1^A(A/\mathfrak{a}, M)$ for all finitely generated ideals $\mathfrak{a}$ ([\[Commutative Algebra\] §Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="6353w" }), and translating this into the language of geometry gives the following.

::: Proposition 19
Let $Y$ be a locally Noetherian scheme, $\varphi: X \rightarrow Y$ a morphism locally of finite type, and let $x\in X$ and $y=\varphi(x)$. Then $\mathcal{O}_{X,x}$ is $\mathcal{O}_{Y,y}$-flat if and only if

$$\Tor_1^{\mathcal{O}_{Y,y}}(\kappa(y), \mathcal{O}_{X,x})=0$$

:::
::: Proof
Since $Y$ is locally Noetherian, $A=\mathcal{O}_{Y,y}$ is a Noetherian local ring, and since $\varphi$ is locally of finite type, $X$ is also locally Noetherian, so $E=\mathcal{O}_{X,x}$ is also a Noetherian local ring. The map $A \rightarrow E$ induced by $\varphi$ is a local homomorphism, so $\mathfrak{m}_yE\subseteq \mathfrak{m}_x$. Now set $M=E$, which is a finitely generated $E$-module. Then all hypotheses of [\[Commutative Algebra\] §Flatness and Localization, ⁋Theorem 1](/en/math/commutative_algebra/local_criterion_for_flatness#thm1){: data-lid="9qlvl" } are satisfied, and its conclusion is precisely the claimed equivalence.
:::

Flatness is essentially a notion about how a family *moves*, so knowing only that a morphism is flat at a single point has little geometric meaning. The following theorem resolves this.

::: Theorem 20 (Openness of the flat locus)
Let $Y$ be a locally Noetherian scheme and $\varphi: X \rightarrow Y$ a morphism locally of finite type. Then the set of points $x\in X$ where $\mathcal{O}_{X,x}$ is $\mathcal{O}_{Y,\varphi(x)}$-flat is an open subset of $X$. 
:::

More generally, this theorem holds without any Noetherian condition on $Y$, provided that $\varphi$ is locally of finite presentation. With some effort, the proof could to some extent be carried out with what we know, but we omit it to keep this post from becoming too long.

By [Theorem 20](#thm20){: data-lid="7kv1v" }, once we verify the vanishing of $\Tor$ at a point via [Proposition 19](#prop19){: data-lid="2gl4f" }, $\varphi\vert_U$ is flat on some open neighborhood $U$ of that point, so we can apply results that require flatness of the entire morphism, such as [Proposition 3](#prop3){: data-lid="enpfc" } or [Proposition 18](#prop18){: data-lid="nojje" }. In other words, the points where flatness fails form a closed set, and are confined to special places where components collide or get trapped in fibers, like the origin in the example from the introduction.

## Flatness and Semicontinuity

We observed earlier that when flatness fails, the jump is always upward. To state this precisely, we first need language for how an integer-valued invariant varies over a space.

::: Definition 21
A function $f: X \rightarrow \mathbb{Z}$ on a topological space $X$ is *upper semicontinuous* if for every $i\in \mathbb{Z}$, the set

$$\{x\in X\mid f(x)\leq i\}$$

is an open subset of $X$. Likewise, $f$ is *lower semicontinuous* if for every $i\in \mathbb{Z}$, the set $\{x\in X\mid f(x)\geq i\}$ is an open subset of $X$.
:::

In [Example 9](#ex9){: data-lid="wmplh" } and [Example 10](#ex10){: data-lid="r401d" }, as well as in the example from the introduction, we saw that certain quantities measuring the failure of flatness only grow as we move to a point where flatness breaks, and never move in the opposite direction. Upper semicontinuity is precisely the rigorous formulation of this. The following proposition gives a representative example of such a quantity.

::: Proposition 22
Let $A$ be a ring and $M$ a finitely generated $A$-module. Then the function $\mu:\Spec A \rightarrow \mathbb{Z}$ defined by

$$\mu(\mathfrak{p})=\dim_{\kappa(\mathfrak{p})}M\otimes_A\kappa(\mathfrak{p})$$

is upper semicontinuous.
:::
::: Proof
Since $M\otimes_A\kappa(\mathfrak{p})=M_\mathfrak{p}/\mathfrak{p}M_\mathfrak{p}$ and $\mathfrak{p}A_\mathfrak{p}$ is the Jacobson radical of $A_\mathfrak{p}$, by [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="bp2cl" }, $\mu(\mathfrak{p})$ equals the minimum number of generators of $M_\mathfrak{p}$.

Fix $\mathfrak{p}\in \Spec A$ and let $r=\mu(\mathfrak{p})$. Clearing the denominators of $r$ elements generating $M_\mathfrak{p}$ gives elements $m_1,\ldots, m_r$ of $M$ whose images generate $M_\mathfrak{p}$. Let $N$ be the cokernel of the map $\psi: A^r \rightarrow M$ defined by these elements. Then $N$ is finitely generated because it is a quotient of $M$, and $N_\mathfrak{p}=0$ because $\psi_\mathfrak{p}$ is surjective.

Let $n_1,\ldots, n_k$ be generators of $N$. For each $j$ there exists $s_j\notin \mathfrak{p}$ with $s_jn_j=0$, and since $\mathfrak{p}$ is prime, $f=s_1\cdots s_k$ does not belong to $\mathfrak{p}$ either. Then $fN=0$, so $N_\mathfrak{q}=0$ for any $\mathfrak{q}\in D(f)$, and hence the images of $m_1,\ldots, m_r$ generate $M_\mathfrak{q}$ and $\mu(\mathfrak{q})\leq r$. Therefore, any $\mathfrak{p}$ with $\mu(\mathfrak{p})\leq i$ satisfies $\mathfrak{p}\in D(f)\subseteq \{\mu\leq r\}\subseteq \{\mu\leq i\}$, so $\{\mu\leq i\}$ is open.
:::

What $\mu$ measures becomes clear in the language of families. Suppose the morphism $\Spec B \rightarrow \Spec A$ is finite, and set $M=B$. Then $\mu(\mathfrak{p})$ is the dimension of the coordinate ring $B\otimes_A\kappa(\mathfrak{p})$ of the fiber as a vector space over $\kappa(\mathfrak{p})$. This algebra is Artinian, so it decomposes into a product of local rings, and the composition factors of each of these local rings are copies of its residue field, so we have

$$\mu(\mathfrak{p})=\sum_{x\in X_\mathfrak{p}}\length(\mathcal{O}_{X_\mathfrak{p},x})\cdot[\kappa(x):\kappa(\mathfrak{p})]$$

In other words, $\mu$ measures the length of the fiber weighted by the degrees of the residue fields, and if all points of the fiber are $\kappa(\mathfrak{p})$-points, it is the length itself. The failures of flatness in [Example 9](#ex9){: data-lid="kuzjj" } and [Example 10](#ex10){: data-lid="gq6r8" } are thus both instances of [Proposition 22](#prop22){: data-lid="2puz4" }. If we go up to the Hilbert polynomial, the example from the introduction can also be explained in this framework, but we have not yet treated sheaf cohomology for schemes, so we pass over this for now.

Turning [Proposition 22](#prop22){: data-lid="0w1z1" } around gives lower semicontinuity. If $A$ is Noetherian, then $M$ has a finite presentation

$$A^m\overset{\psi}{\rightarrow}A^n \rightarrow M \rightarrow 0$$

and since the tensor product is right exact, $\mu(\mathfrak{p})=n-\rank(\psi\otimes\kappa(\mathfrak{p}))$. Thus [Proposition 22](#prop22){: data-lid="47fsk" } amounts to saying that the rank of the matrix $\psi$ is lower semicontinuous. That is, the closed set where $\mu$ jumps up is given explicitly as the locus where the minors of $\psi$ vanish, and the ideal generated by these minors is the Fitting ideal of [\[Commutative Algebra\] §Fitting Ideals, ⁋Definition 2](/en/math/commutative_algebra/fitting_ideals#def2){: data-lid="bcwi1" }.

---

**References**

**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
