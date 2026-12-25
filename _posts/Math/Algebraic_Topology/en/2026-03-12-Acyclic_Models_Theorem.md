---
title: "Acyclic Models Theorem"
description: "We prove the acyclic models theorem, which guarantees the existence of natural transformations between functors that satisfy acyclicity and freeness conditions on a collection of models, and derive known results in cohomology theory as corollaries."
excerpt: "The acyclic models theorem for categories with models, and its applications"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/acyclic_models_theorem
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-09-17
weight: 10
translated_at: 2026-08-18T15:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-21T19:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
As mentioned in [§Cohomology](/en/math/algebraic_topology/cohomology){: data-lid="i1fc7" }, the acyclic models theorem is a generalization of the original proof of [§Cohomology, ⁋Theorem 9](/en/math/algebraic_topology/cohomology#thm9){: data-lid="owu2o" }, and it is useful not only for proving [§Cohomology, ⁋Theorem 9](/en/math/algebraic_topology/cohomology#thm9){: data-lid="s3j5w" } but in many other situations as well. In this post, we prove the acyclic models theorem and present several corollaries, including a proof of [§Cohomology, ⁋Theorem 9](/en/math/algebraic_topology/cohomology#thm9){: data-lid="e0tjj" }.

## Category with models

When developing homology theory, we usually work with $n$-simplices, which help us examine arbitrary objects of $\Top$. We can turn this into a definition as follows.

::: Definition 1
A *category with models* is a pair $(\mathcal{A},\mathcal{M})$ consisting of a category $\mathcal{A}$ and a collection $\mathcal{M}$ of objects of $\mathcal{A}$. The objects belonging to $\mathcal{M}$ are called *models*.
:::

This definition has little substance on its own. We now define the following.

::: Definition 2
Let $(\mathcal{A},\mathcal{M})$ be a category with models, and let $F_\bullet:\mathcal{A}\rightarrow \Ch_{\geq0}(\lMod{A})$ be a covariant functor.

1. The functor $F_\bullet$ is *acyclic on $\mathcal{M}$* if for each $M\in\mathcal{M}$, we have $H_i(F(M))=0$ for all $i>0$.
2. The functor $F_\bullet$ is *free on $\mathcal{M}$* if for each $n$ there exist a family of models $(M_j)_{j\in J_n}$ and a natural isomorphism
    
    $$F_n(-)\cong \bigoplus_{j\in J_n}A[\Hom_\mathcal{A}(M_j,-)]$$

    Here $A[S]$ denotes the free $A$-module on the set $S$, and each family $(M_j)_{j\in J_n}$ may contain the same model multiple times.
:::

For example, consider the category with models $(\Top, \mathcal{M})$, where the collection $\mathcal{M}$ of models consists of the standard $n$-simplices $\Delta^n$. The functor $C_\bullet:\Top \rightarrow \Ch_{\geq0}(\Ab)$ assigning to each $X\in \Top$ its singular chain complex $C_\bullet(X)$ is both acyclic on $\mathcal{M}$ and free on $\mathcal{M}$.

- $C_\bullet$ is acyclic on $\mathcal{M}$ because each model $\Delta^n$ is convex, hence contractible to a point, and the cone operator induced by the straight-line contraction directly contracts $C_\bullet(\Delta^n)$ in degrees $i>0$. This can be viewed as a generalization of [§Homology, ⁋Proposition 11](/en/math/algebraic_topology/homology#prop11){: data-lid="cabl2" }. Note that for a functor $F_\bullet$ to be acyclic on $\mathcal{M}$, we do *not require* the $0$th homology of $F_\bullet(X)$ to be $0$.
- $C_\bullet$ is free on $\mathcal{M}$ because each $C_n(X)$ is precisely the free abelian group on the singular $n$-simplices $\Delta^n \rightarrow X$, that is, $C_n(X)=\mathbb{Z}[\Hom_\Top(\Delta^n,X)]$. In this case, the family of models taken for each $n$ consists of the single model $\Delta^n$.

## Acyclic models theorem

The main theorem of this post is the following.

::: Theorem 3 (Acyclic models theorem)
Let $(\mathcal{A},\mathcal{M})$ be a category with models, and let $F_\bullet, G_\bullet:\mathcal{A}\rightarrow \Ch_{\geq0}(\lMod{A})$ be two functors such that $F_\bullet$ is free on $\mathcal{M}$ and $G_\bullet$ is acyclic on $\mathcal{M}$. Then for any natural transformation between the two functors

$$H_0(F(-)),H_0(G(-)): \mathcal{A}\rightarrow \lMod{A}$$

say

$$f(-)_0:H_0(F(-)) \Rightarrow H_0(G(-))$$

there exists a natural transformation

$$f_\bullet(-):F_\bullet(-) \rightarrow G_\bullet(-)$$

such that $H_0(f)=f(-)_0$, and such an $f$ is unique up to natural chain homotopy.
:::

In other words, starting from $f(X)_0: H_0(F(X))\rightarrow H_0(G(X))$ defined at the level of homology, we must construct a chain map $f_\bullet(X):F_\bullet(X)\rightarrow G_\bullet(X)$. We first define the $0$th component $f_0(X)$ of $f_\bullet(X)$. Since $F_0(X)$ is free, this amounts to specifying where each $u:M\rightarrow X$ is sent. In the commutative diagram

{% diagram Math/Algebraic_Topology/Acyclic_Models_Theorem-1.svg width="13.60em" alt="lifting" %}

we are given the composite $F_0(X)\rightarrow H_0(F(X))\rightarrow H_0(G(X))$, and since $p_G$ is surjective, it lifts to a map $F_0(X)\rightarrow G_0(X)$. However, if we choose a lift separately for each $X$, there is no guarantee that these lifts are natural in $X$. This is where the models $\mathcal{M}$ come in. For each model $M$, we choose only the image $f_0(M)(\id_M)$ of the element of $F_0(M)$ corresponding to $\id_M$, and for the remaining generators $u:M\rightarrow X$ we define $f_0(X)(u):=(G_0(u)\circ f_0(M))(\id_M)$. The $f_0$ defined in this way is natural by the functoriality of $G_0$, and it is still a lift of $f(X)_0$ by the naturality of $f(-)_0$.

Defining $f_\bullet(X)$ in higher degrees is less straightforward. Suppose inductively that the components up to $f_{n-1}(X)$ have been defined. To define $f_n(X)$, we must find a lift in the diagram

{% diagram Math/Algebraic_Topology/Acyclic_Models_Theorem-2.svg width="24.27em" alt="lifting_general" %}

but unlike in the previous case, the new $f_n(X)$ must also satisfy the commutativity condition

$$d_n^{G(X)}\circ f_n(X)=f_{n-1}(X)\circ d_n^{F(X)}$$

Moreover, it is not clear how $f_n(X)$ should be defined (even without this commutativity condition).

To resolve this, we use the assumption that $G$ is acyclic on $\mathcal{M}$. First, since the functor $F_n$ is free, it suffices to define $f_n$ only on the *models* $M$. Indeed, for any object $X$, the free module $F_n(X)$, and a generator $u:M \rightarrow X$, the diagram

{% diagram Math/Algebraic_Topology/Acyclic_Models_Theorem-3.svg width="11.58em" alt="reduction_to_models" %}

shows that the element of $F_n(M)$ corresponding to $\id_M$ is sent to $u$ in $F_n(X)$, so we need only send $u$ to $(G_n(u)\circ f_n(M))(\id_M)$. Having reduced the problem to the models, we must now find a lift in the earlier diagram

{% diagram Math/Algebraic_Topology/Acyclic_Models_Theorem-4.svg width="24.83em" alt="lifting_reduced" %}

If $n\geq2$, then for any $x_n\in F_n(M)$ we have

$$0=(f_{n-2}(M)\circ d_{n-1}^{F(M)}\circ d_n^{F(M)})(x_n)=(d_{n-1}^{G(M)}\circ f_{n-1}(M)\circ d_n^{F(M)})(x_n)$$

so the assumption that $G$ is acyclic on $\mathcal{M}$ gives

$$f_{n-1}(d_n^{F(M)}(x_n))\in \ker d_{n-1}^{G(M)}=\im d_n^{G(M)}$$

Therefore we can find $y_n$ satisfying $d_n^{G(M)}(y_n)=f_{n-1}(d_n^{F(M)}(x_n))$, and from this we can construct the $n$th component of the chain map $f_\bullet(M)$.

When $n=1$, for any $x_1\in F_1(M)$ the element $d_1^{F(M)}(x_1)$ is a boundary in $F(M)$, so its class in $H_0(F(M))$ is $0$. Since $f_0$ was chosen to lift $f(M)_0$, the class of $f_0(d_1^{F(M)}(x_1))$ in $H_0(G(M))$ is also $0$. In other words, $f_0(d_1^{F(M)}(x_1))\in \ker p_G=\im d_1^{G(M)}$, and thus we can find $y_1$ in the same way. Of course, the $f_\bullet$ obtained in this way depends on the choices of $y_n$ and is therefore not unique, but one can check that the difference between two choices is absorbed by a natural chain homotopy.

## Applications of the acyclic models theorem

The acyclic models theorem is used first of all to prove [§Cohomology, ⁋Corollary 10](/en/math/algebraic_topology/cohomology#cor10){: data-lid="nwwkc" }. Let $\Top^2$ be the category of pairs of topological spaces, and consider the two functors from it to $\Ch_{\geq 0}(\lMod{A})$

$$C_\bullet(-\times -;A),\qquad  C_\bullet(-;A)\otimes_A C_\bullet(-;A)$$

If we take the models $\mathcal{M}$ to be the collection of all

$$(\Delta^p, \Delta^q)\in\Top^2$$

then both functors are free on $\mathcal{M}$ and acyclic on $\mathcal{M}$. For $0$-simplices $\sigma,\tau$, sending $[\sigma]\otimes[\tau]$ to $[(\sigma,\tau)]$ determines a natural transformation

$$H_0(C_\bullet(X;A)\otimes_AC_\bullet(Y;A))\cong H_0(X;A)\otimes_AH_0(Y;A)\rightarrow H_0(X\times Y;A)$$

which is an isomorphism since $\pi_0(X\times Y)=\pi_0(X)\times\pi_0(Y)$. A lift of this isomorphism is the Eilenberg-Zilber map, and a lift of its inverse is the Alexander-Whitney map. Note, however, that at the chain level we cannot simply write $\sigma\times\tau$. The product of $\sigma:\Delta^p\rightarrow X$ and $\tau:\Delta^q\rightarrow Y$ is defined on the prism $\Delta^p\times\Delta^q$, not on $\Delta^{p+q}$, and decomposing this prism into simplices is precisely what the Eilenberg-Zilber map does.

For a similar example, consider the four functors from $\Top^2$ to $\Ch_{\geq 0}(\lMod{A})$

$$(X,Y)\mapsto C_\bullet(X\times Y;A),\quad (X,Y)\mapsto C_\bullet(Y\times X;A),\quad (X,Y)\mapsto C_\bullet(X;A)\otimes_AC_\bullet(Y;A),\quad (X,Y)\mapsto C_\bullet(Y;A)\otimes_AC_\bullet(X;A)$$

There are obvious maps between them, and lifting these using [Theorem 3](#thm3){: data-lid="mm53x" } yields a diagram in $\Ch_{\geq0}(\lMod{A})$

{% diagram Math/Algebraic_Topology/Acyclic_Models_Theorem-5.svg width="23.90em" alt="flip_map" %}

that commutes up to natural chain homotopy.


--- 

**References**

[The method of acyclic models](https://amathew.wordpress.com/2010/09/11/the-method-of-acyclic-models/)

---
