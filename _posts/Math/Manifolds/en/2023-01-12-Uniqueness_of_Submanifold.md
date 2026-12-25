---
title: "Uniqueness of Submanifolds"
description: "Defining submanifolds as injective immersions, we examine the smoothness of functions whose codomain is restricted to a submanifold, together with the topology of submanifolds. We then discuss equivalence of submanifolds and the uniqueness of their structure."
excerpt: "The topology of submanifolds and factorization of smooth functions"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/uniqueness_of_submanifold
sidebar: 
    nav: "manifolds-en"

date: 2023-01-12
weight: 8
translated_at: 2026-06-01T10:30:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-21T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
By definition, a submanifold of a manifold $M$ is an injective immersion $\Phi:P\rightarrow M$. The function $\bar{\Phi}:P\rightarrow \Phi(P)$ obtained by restricting the codomain of $\Phi$ is a bijection, so we can transfer the topology of $P$ to $\Phi(P)$. In this way, a submanifold of $M$ can also be regarded as the inclusion $\Phi(P)\hookrightarrow M$ of a subset. In this post, we examine this in a little more detail.

## Submanifolds and $C^\infty$ Functions

Fix a manifold $M$ and a submanifold $\Phi:P\rightarrow M$. If another $C^\infty$ function $F:N\rightarrow M$ satisfies $F(N)\subseteq\Phi(P)$, then using the function $\bar{\Phi}$ above, we can define a new function $F_0:N\rightarrow P$ by

$$F_0=\bar{\Phi}^{-1}\circ F$$

It is natural to ask whether $F_0$ is $C^\infty$.

If we view a submanifold simply as a subset of the ambient manifold, the question becomes whether a $C^\infty$ function $F:N\rightarrow M$ whose image satisfies $F(N)\subseteq P\subseteq M$ remains $C^\infty$ when its codomain is restricted to $P$. This is not as simple as it looks, and in fact it does not always hold.

::: Example 1
Let $N,P$ both be $\mathbb{R}$ with its natural manifold structure, and let $M=\mathbb{R}^2$, also with its natural manifold structure. Define two submanifolds $\Phi:N\rightarrow M$ and $\Psi:P\rightarrow M$ as in the two figures

{% diagram Math/Manifolds/Uniqueness_of_Submanifold-1.svg width="18.80em" alt="counterexample_1" %}

and

{% diagram Math/Manifolds/Uniqueness_of_Submanifold-2.svg width="18.80em" alt="counterexample_2" %}

Then $\Phi(N)=\Psi(P)$, so we have a well-defined bijection $\bar{\Psi}^{-1}\circ\Phi$ from $N$ to $P$.

Now take a sufficiently small open neighborhood $U$ of the origin in $N$ and consider its image under $\bar{\Psi}^{-1}\circ\Phi$. This image $(\bar{\Psi}^{-1}\circ\Phi)(U)$ is not an open set in $P$.

{% diagram Math/Manifolds/Uniqueness_of_Submanifold-3.svg width="19.88em" alt="counterexample_3" %}

That is, $(\bar{\Psi}^{-1}\circ\Phi)^{-1}$ is not continuous, so it is certainly not $C^\infty$.
:::

However, the following proposition shows that problems like the one in this example come only from the topology.

::: Proposition 2
Let $\Phi:P\rightarrow M$ be a submanifold of a manifold $M$, and let $F:N\rightarrow M$ be any $C^\infty$ function satisfying $F(N)\subseteq\Phi(P)$. For the function $F_0:N\rightarrow P$ defined by

$$F_0=\bar{\Phi}^{-1}\circ F$$

the following hold.

1. If $F_0$ is continuous, then $F_0$ is $C^\infty$.
2. If $\Phi$ is an embedding, then $F_0$ is continuous.
:::
::: Proof
The second claim is just the definition, so it suffices to prove the first.

Assume that $F_0$ is continuous. To show that $F_0$ is also $C^\infty$, we must show that for any $x\in N$ there is a coordinate system $(U,\varphi)$ centered at $x$ such that the restriction of $F_0$ to $U$ is $C^\infty$. Since $F_0$ is assumed to be continuous, it suffices to show that any $y\in P$ is contained in a coordinate system $(V,\psi)$ such that the restriction of $\psi\circ F_0$ to the *open set* $F_0^{-1}(V)$ is $C^\infty$.

Let $y\in P$ be arbitrary, and choose a coordinate system $(W,z^1,\ldots, z^m)$ of $M$ containing $\Phi(y)$. By [§Submanifolds and the Inverse Function Theorem, ⁋Corollary 10](/en/math/manifolds/submanifolds#cor10){: data-lid="lv5fb" }, some subset of $\{z^k\circ\Phi\mid 1\leq k\leq m\}$, restricted to a suitable open neighborhood $V$, forms a coordinate system at $y\in P$.

Let this subset be $\{z^1\circ\Phi,\ldots,z^p\circ\Phi\}$. We may assume without loss of generality that $\gamma=(z^1,\ldots, z^m)$ is a surjection onto $\mathbb{R}^m$. In terms of the projection $\pi:\mathbb{R}^m\rightarrow\mathbb{R}^p$, the statement above then says that $(V,\pi\circ\gamma\circ\Phi)$ is a coordinate system at $y$. Now

$$(\pi\circ\gamma\circ\Phi)\circ F_0\vert_{F_0^{-1}(V)}=\pi\circ\gamma\circ F\vert_{F_0^{-1}(V)}$$

and the right-hand side is a composition of $C^\infty$ functions, hence $C^\infty$.
:::

## Equivalence of Submanifolds

::: Definition 3
Two submanifolds $\Phi_1:N_1\rightarrow M$, $\Phi_2:N_2\rightarrow M$ of a manifold $M$ are said to be *equivalent* if there exists a diffeomorphism $\theta:N_1\rightarrow N_2$ such that $\Phi_1=\Phi_2\circ\theta$.
:::

This defines an equivalence relation on the set of all submanifolds $(N,\Phi)$ of $M$, because the identity map, the inverse of a diffeomorphism, and the composition of two diffeomorphisms are all diffeomorphisms. Choose an arbitrary equivalence class $[(N,\Phi)]$. As at the beginning of this post, we may consider the pair

$$A=\Phi(N)\subseteq M, \qquad \iota:A\hookrightarrow M$$

Here $A$ is the manifold whose topology and differentiable structure are carried over from $N$ via the bijection $\bar{\Phi}:N\rightarrow A$. Then $\bar{\Phi}$ is a diffeomorphism between $N$ and $A$, and so is $\bar{\Phi}^{-1}$. Therefore the composition

$$\iota=\Phi\circ\bar{\Phi}^{-1}$$

is an immersion from $A$ into $M$. That is, $(A,\iota)$ is a submanifold of $M$. Moreover, this formula shows that $(N,\Phi)$ and $(A,\iota)$ are equivalent.

Conversely, if $A\subseteq M$ is a subset equipped with a manifold structure for which the inclusion $\iota:A\hookrightarrow M$ is an immersion, then $(A,\iota)$ is always a submanifold of $M$. In this case the differential $\dd{\iota_x}:T_xA\rightarrow T_xM$ is injective for any $x\in A$, so $\dd{\iota_x}$ induces a bijection between $T_xA$ and $\dd{\iota_x}(T_xA)$. With a slight abuse of notation, we may identify $T_xA$ with $\dd{\iota_x}(T_xA)$.

## Uniqueness of Submanifolds

The pair $(A,\iota)$ defined in the previous section is *uniquely* determined by the equivalence class $[(N,\Phi)]$. First, the map $\theta$ in [Definition 3](#def3){: data-lid="z8657" } is a diffeomorphism and in particular a bijection, so

$$\Phi_2(N_2)=\Phi_1(\theta^{-1}(N_2))=\Phi_1(N_1)$$

and $A$ is uniquely determined. Next, for this subset $A$ of $M$ with its inclusion $\iota:A\hookrightarrow M$ to belong to $[(N,\Phi)]$, there must exist a diffeomorphism $\theta$ satisfying $\iota=\Phi\circ\theta$. Composing both sides with $\bar{\Phi}^{-1}$ on the left gives $\theta=\bar{\Phi}^{-1}$, so the manifold structure on $A$ *must* be the one defined above.

By contrast, for an arbitrary subset $\iota:A\hookrightarrow M$ of a manifold $M$, the manifold structure on $A$ that makes $(A,\iota)$ a submanifold need not be unique. For instance, suppose that, as in [Example 1](#ex1){: data-lid="40m7n" }, two submanifolds $(N_1,\Phi_1),(N_2,\Phi_2)$ of $M$ are not equivalent but satisfy $\Phi_1(N_1)=\Phi_2(N_2)$. Then the two manifold structures on $(A,\iota)$ obtained from $[(N_1,\Phi_1)]$ and $[(N_2,\Phi_2)]$ by the process above must be different.

Nevertheless, if we impose further conditions on $(A,\iota)$, its submanifold structure may be uniquely determined. The theorems in the next post include this kind of uniqueness, and the following two propositions are useful there.

::: Proposition 4
Fix a subset $A$ of a manifold $M$ and a topology $\mathcal{T}$ on $A$. Then there is at most one differentiable structure making $(A,\iota)$ a submanifold of $M$.
:::
::: Proof
This is immediate from the first claim of [Proposition 2](#prop2){: data-lid="zv4if" }.
:::

::: Proposition 5
Let $A$ be a subset of a manifold $M$. If $A$, viewed as a subspace of $M$, has a differentiable structure making $(A,\iota)$ a submanifold of $M$, then this differentiable structure together with the subspace topology is the unique structure making $(A,\iota)$ a submanifold.
:::
::: Proof
Applying [Proposition 4](#prop4){: data-lid="k0mgi" } to the subspace topology $\mathcal{T}$, we see that the differentiable structure making $(A,\mathcal{T},\iota)$ a submanifold of $M$ is unique. Call it $\mathcal{A}$. Now suppose that a topology $\mathcal{T}'$ and a differentiable structure $\mathcal{A}'$ also make $(A,\iota)$ a submanifold of $M$, and consider the following diagram.

{% diagram Math/Manifolds/Uniqueness_of_Submanifold-4.svg width="13.10em" alt="uniqueness" %}

Here $\iota$ and $\iota'$ are both the inclusion $A\hookrightarrow M$, but we give them different names to tell them apart. By definition $(A,\mathcal{T},\mathcal{A})$ is an embedded submanifold of $M$, so the vertical map $\iota$ is an embedding, and therefore $\id$ is $C^\infty$ by [Proposition 2](#prop2){: data-lid="am0a8" }. Also, by the chain rule we have

$$\dd{\iota}'=\dd{\iota}\circ \dd{(\id)}$$

and since $\dd{\iota}'$ is injective at every point, so is $\dd{(\id)}$. Therefore it suffices to show that $\dd{(\id)}$ is surjective at every point.

Suppose for contradiction that $\dd{(\id)}$ is not surjective at some point $a$. Comparing the dimensions of the tangent spaces at this point, we get

$$\dim(A,\mathcal{T}',\mathcal{A}')<\dim(A,\mathcal{T},\mathcal{A})$$

Let $d$ be the dimension of $(A,\mathcal{T},\mathcal{A})$ and $d'$ the dimension of $(A,\mathcal{T}',\mathcal{A}')$.

Let $(U,\varphi)$ be a coordinate system of $(A,\mathcal{T},\mathcal{A})$. Without loss of generality, we may assume that the image of $\varphi$ is $\mathbb{R}^d$. Since $\id$ is surjective, the image of the composition $\varphi\circ\id$ is also $\mathbb{R}^d$.

On the other hand, since $(A,\mathcal{T}',\mathcal{A}')$ is a manifold, it can be covered by *countably many* coordinate systems $(V,\sigma)$ homeomorphic to $\mathbb{R}^{d'}$. The functions $\varphi\circ\id\circ\sigma^{-1}$ are $C^\infty$, and since $d'<d$, each of them, being $C^1$, maps $\mathbb{R}^{d'}$ to a set of measure zero in $\mathbb{R}^d$. This contradicts the fact that their images make up $\mathbb{R}^d$.
:::

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
