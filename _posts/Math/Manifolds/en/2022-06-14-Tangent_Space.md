---
title: "Tangent Space"
description: "Starting from tangent vectors on a surface, we define tangent vectors as directional derivative operators and examine the algebraic structure of the tangent space through the sheaf of differentiable functions."
excerpt: "Tangent vectors and tangent spaces of manifolds, defined via directional derivatives"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/tangent_space
sidebar: 
    nav: "manifolds-en"

date: 2022-06-14
weight: 3
translated_at: 2026-06-01T05:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define tangent vectors on a manifold and the space they generate, the tangent space.

## Motivation

**[Lee]** spends a good part of the beginning of Chapter 3 justifying the definitions we are about to make, so let us first go over this briefly.

The simplest example of a manifold is $\mathbb{R}^m$, and a slightly more complicated one is a surface in $\mathbb{R}^m$. A tangent vector at a point $p$ of the surface is, literally, a vector tangent to the surface at $p$. For a two-dimensional surface in $\mathbb{R}^3$, these vectors together form exactly the tangent plane at $p$. However, it is not easy to turn this into a definition of tangent vectors on a general manifold. It relies essentially on an ambient space $\mathbb{R}^m$ containing the surface, whereas our definition of a manifold was purely intrinsic.

What we can observe instead is that, in the situation above, every tangent vector gives rise to a directional derivative. That is, a tangent vector $v$ determines, for each function $f$ defined near $p$, the directional derivative

$$\lim_{t\rightarrow 0}\frac{f(p+tv)-f(p)}{t}$$

in the direction of $v$. The idea is to define a tangent vector to be this *directional derivative* operator.

## Sheaf of Differentiable Functions

For an open set $U$, let $C^\infty(U)$ be the collection of $C^\infty$ functions defined on $U$, and for $V\subseteq U$ define the map $\rho_{UV}:C^\infty(U)\rightarrow C^\infty(V)$ by

$$\rho_{UV}:f\mapsto f\vert_V$$

This gives a sheaf of rings $\mathcal{C}^\infty_M$ on $M$. ([\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="be9pk" }) The stalk of $\mathcal{C}^\infty$ at $p\in M$ is written $\mathcal{C}^\infty_{M,p}$, or $\mathcal{C}^\infty_p$ when there is no danger of confusion. ([\[Topology\] §Presheaves, ⁋Definition 9](/en/math/topology/presheaves#def9){: data-lid="jyq1k" })

::: Proposition 1
For any manifold $M$ and any point $p\in M$, $\mathcal{C}^\infty_p$ has the structure of an $\mathbb{R}$-algebra.
:::
::: Proof
It suffices to define the operations on $\mathcal{C}^\infty_p$. Let $\mathbf{f},\mathbf{g}$ be two elements of $\mathcal{C}^\infty_p$. Then there are open neighborhoods $U,V$ of $p$ such that $\mathbf{f}$ and $\mathbf{g}$ are the germs of some $(f,U)$ and $(g,V)$, respectively. Define $\mathbf{f}+\mathbf{g}$ to be the equivalence class of the function

$$(f\vert_{U\cap V}+g\vert_{U\cap V}, U\cap V)$$

In other words, to add two germs $\mathbf{f}$ and $\mathbf{g}$, we find an open neighborhood of $p$ on which $f,g$ are both defined and add $f$ and $g$ there. It is easy to show that this does not depend on the choice of representatives.

Multiplication of functions and scalar multiplication are defined similarly.
:::

Scalar multiplication on $\mathcal{C}^\infty_p$ is just multiplication by a constant function, so there is no harm in regarding $\mathcal{C}^\infty_p$ as a ring rather than an algebra. In other words, $(M,\mathcal{C}^\infty_M)$ is a ringed space. The next proposition shows that it is a *locally ringed space*.

::: Proposition 2
The ring $\mathcal{C}^\infty_p$ is a local ring, and its maximal ideal is

$$\mathfrak{m}_p=\{\mathbf{f}\in \mathcal{C}^\infty_p\mid \mathbf{f}(p)=0\}$$
:::
::: Proof
First, the condition $\mathbf{f}(p)=0$ is well-defined, because all functions belonging to $\mathbf{f}$ have the same value at $p$. It is not difficult to see that $\mathfrak{m}_p$ is indeed an ideal.

To see that $\mathfrak{m}_p$ is maximal, define the *evaluation map* $\ev_p:\mathcal{C}^\infty_p\rightarrow\mathbb{R}$ by $\mathbf{f}\mapsto\mathbf{f}(p)$. Then the sequence

$$0\rightarrow \mathfrak{m}_p\rightarrow \mathcal{C}^\infty_p\overset{\ev_p}{\rightarrow}\mathbb{R}\rightarrow 0$$

is exact, so $\mathcal{C}^\infty_p/\mathfrak{m}_p$ is the field $\mathbb{R}$. Finally, suppose $\mathbf{f}\notin\mathfrak{m}_p$. Then $\mathbf{f}(p)\neq 0$, so by continuity a function $f$ belonging to $\mathbf{f}$ does not take the value $0$ on a suitable open neighborhood of $p$. Since $1/f$ is a $C^\infty$ function on that neighborhood, $\mathbf{f}$ is a unit of $\mathcal{C}^\infty_p$. Therefore $\mathfrak{m}_p$ is the unique maximal ideal of $\mathcal{C}^\infty_p$.
:::

## Tangent Vectors

Without the language of sheaves, the discussion so far can be summarized as follows.

We decided to define a tangent vector at $p$ as a *directional derivative at $p$*. Such a directional derivative is of course well-defined for any function that is differentiable on all of $M$. But differentiability is essentially a local property, so we can also define the directional derivative of a function that is defined only on some open neighborhood $U$ of $p$.[^1]

Moreover, if two functions $f,g$ agree on some open neighborhood $U$ of $p$, then their derivatives at $p$ also agree, so they may be treated as the same as far as directional derivatives are concerned. Thus the objects we are interested in are no longer functions but equivalence classes of functions. Explicitly, they are the elements of

$$\mathcal{C}^\infty_p=\{(f,U)\mid p\in U\text{ open}, f\in C^\infty(U)\}\big/{\sim},\qquad (f,U)\sim (g,V)\iff f\vert_W=g\vert_W\text{ for some open $W\subseteq U\cap V$ with $p\in W$}$$

We write $\mathbf{f}$ for the equivalence class of $f$. The content of [Proposition 1](#prop1){: data-lid="r1jog" } is that scalar multiplication and addition, and even multiplication, are well-defined on $\mathcal{C}^\infty_p$, so that expressions such as $\mathbf{f}\mathbf{g},\mathbf{f}+\mathbf{g}$ make sense.

A tangent vector is now a directional derivative that assigns a real number to each element of $\mathcal{C}^\infty_p$. Here a derivative is defined to be a linear map satisfying the Leibniz rule.

::: Definition 3
Let $M$ be a manifold and $p\in M$ a point. An $\mathbb{R}$-linear map $v:\mathcal{C}^\infty_p\rightarrow\mathbb{R}$ satisfying the Leibniz rule

$$v(\mathbf{f}\mathbf{g})=\mathbf{f}(p)v(\mathbf{g})+\mathbf{g}(p)v(\mathbf{f})$$

is called a *tangent vector* of $M$ at $p$. The collection of tangent vectors of $M$ at $p$ is called the *tangent space* of $M$ at $p$ and is written $T_pM$.
:::

The next proposition is what the name already suggests.

::: Proposition 4
The tangent space $T_pM$ defined in [Definition 3](#def3){: data-lid="jci0j" } is an $\mathbb{R}$-vector space.
:::
::: Proof
Since $\mathcal{C}^\infty_p$ and $\mathbb{R}$ are both $\mathbb{R}$-vector spaces, so is $\Hom_\mathbb{R}(\mathcal{C}^\infty_p,\mathbb{R})$. Therefore, to show that the tangent space $T_pM$ is an $\mathbb{R}$-vector space, as its name suggests, it suffices to show that $T_pM$ is closed under addition and scalar multiplication. For addition, $v+w$ is the linear map defined by

$$(v+w)(\mathbf{f})=v(\mathbf{f})+w(\mathbf{f})$$

so we compute

$$\begin{aligned}(v+w)(\mathbf{fg})&=v(\mathbf{fg})+w(\mathbf{fg})=\mathbf{f}(p)v(\mathbf{g})+\mathbf{g}(p)v(\mathbf{f})+\mathbf{f}(p)w(\mathbf{g})+\mathbf{g}(p)w(\mathbf{f})\\
&=\mathbf{f}(p)(v+w)(\mathbf{g})+\mathbf{g}(p)(v+w)(\mathbf{f})\end{aligned}$$

and see that $v+w$ is also an element of $T_pM$. For scalar multiplication, the computation $(cv)(\mathbf{fg})=cv(\mathbf{fg})=\mathbf{f}(p)(cv)(\mathbf{g})+\mathbf{g}(p)(cv)(\mathbf{f})$ shows that $cv\in T_pM$.
:::

Moreover, $v(\mathbf{c})=0$ for any tangent vector $v$ and any constant function $\mathbf{c}$ with value $c$. If $\mathbf{1}$ denotes the constant function with value $1$, then $\mathbf{c}=c\cdot\mathbf{1}$, so it suffices to show the following.

::: Lemma 5
For any tangent vector $v$, $v(\mathbf{1})=0$.
:::
::: Proof
$$v(\mathbf{1})=v(\mathbf{1}\cdot\mathbf{1})=\mathbf{1}(p)v(\mathbf{1})+\mathbf{1}(p)v(\mathbf{1})=v(\mathbf{1})+v(\mathbf{1})=2v(\mathbf{1}).$$
:::

We still do not know what kind of space $T_pM$ is, however. In particular, we do not yet know its dimension, which is the subject of the next post.

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---

[^1]: Even if a function is defined only on $U$, a partition of unity gives a $C^\infty$ function on all of $M$ that agrees with it on a smaller open neighborhood of $p$, so in the present situation we do not need to distinguish the two.
