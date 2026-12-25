---
title: "Submanifolds and the Inverse Function Theorem"
description: "We define submanifolds, immersions, submersions, and embeddings, and use the subspace topology and illustrated examples to explain how submanifolds differ from embedded submanifolds. We then present the inverse function theorem and its corollary, the rank theorem."
excerpt: "Substructures of smooth manifolds, immersions and submersions, embeddings, and the rank theorem"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/submanifolds
sidebar: 
    nav: "manifolds-en"

date: 2022-06-17
weight: 7
translated_at: 2026-08-19T18:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-20T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Submanifolds

::: Definition 1
Let $M,N$ be manifolds and $F:N\rightarrow M$ a $C^\infty$ function.

1. $F$ is an *immersion* if $\dd{F_p}$ is injective for every $p\in N$. Similarly, $F$ is a *submersion* if $\dd{F_p}$ is surjective for every $p\in N$.
2. If $F$ is an immersion and is also injective as a function, we call $F$ a *submanifold* of $M$.
3. If $F$ is a submanifold of $M$ and in addition defines a homeomorphism between $N$ and $F(N)\subseteq M$ with the subspace topology, we call $F$ an *embedding* or, in line with 2, an *embedded submanifold*.
:::

To distinguish them more clearly from the embedded submanifolds of 3, the submanifolds of 2 are sometimes called *immersed submanifolds*. We follow the definition above: submanifold without a qualifier means immersed submanifold, and embedded submanifold is always written out in full.

Intuitively, if a function $F:N\rightarrow M$ is a submanifold, we can think of $F$ as playing the role of an inclusion $N\hookrightarrow M$. There are then two ways to topologize the image $F(N)\subseteq M$ of $F$. One is to transfer the topology of $N$ via the bijection $F:N\rightarrow F(N)$, and the other is to use the subspace topology coming from $M$. If these two topologies are the same, we call $F$ an *embedded* submanifold; otherwise, we simply call it a submanifold.

{% diagram Math/Manifolds/Submanifolds-1.svg width="30.02em" alt="Immersion, submanifold, embedded submanifold" %}

For example, in the figure above, where $N=\mathbb{R}$ and $M=\mathbb{R}^2$, (a) is an immersion but not a submanifold, (b) is a submanifold but not an embedded submanifold, and (c) is an embedded submanifold. In (b), let us say for convenience that the point $F(t)$ approaches as $t\rightarrow \infty$ is $F(0)$. Then $(-1,1)$ is an open set in $\mathbb{R}$, but $F\bigl((-1,1)\bigr)$ cannot be open in the subspace topology on $F(N)$.


::: Example 2
For an open submanifold $U$ of a manifold $M$, the inclusion $\iota:U\hookrightarrow M$ is an embedded submanifold of $M$. By [§Differentials, ⁋Proposition 8](/en/math/manifolds/differentials#prop8){: data-lid="1knle" }, $\dd{\iota_p}$ is an isomorphism between $T_pU$ and $T_{\iota(p)}M$, so it is certainly injective for every $p\in U$. Moreover, $\iota(U)$ has the subspace topology by the definition of an open submanifold.
:::

::: Example 3
Consider two manifolds $M,N$ and their product $M\times N$. For any $q\in N$, the subset $M\times\{q\}$ is an embedded submanifold of $M\times N$ diffeomorphic to $M$. Similarly, for any $p\in M$, the subset $\{p\}\times N$ is an embedded submanifold diffeomorphic to $N$. The embeddings are given by $x\mapsto (x,q)$ and $y\mapsto (p,y)$ respectively.

More generally, let $M,N$ be manifolds and let $f:U\rightarrow N$ be a $C^\infty$ function defined on an open submanifold $U\subseteq M$. Then the graph of $f$,

$$\graph(f)=\{(x,y)\in M\times N\mid x\in U, y=f(x)\}$$

is also an embedded submanifold, with the obvious embedding $x\mapsto (x,f(x))$.
:::


## Inverse Function Theorem and Its Consequences

We now carry the inverse function theorem and the implicit function theorem over from Euclidean space to manifolds. In Euclidean space, the inverse function theorem is as follows.

::: Theorem 4 (Inverse function theorem)
Let $U\subseteq\mathbb{R}^m$ be an open set, let $f:U\rightarrow\mathbb{R}^m$ be a $C^\infty$ function, and let $p_0\in U$ be any point. If the Jacobian matrix

$$\begin{pmatrix}\partial(r^1\circ f)/\partial r^1&\partial(r^1\circ f)/\partial r^2&\cdots&\partial(r^1\circ f)/\partial r^m\\\partial(r^2\circ f)/\partial r^1&\partial(r^2\circ f)/\partial r^2&\cdots&\partial(r^2\circ f)/\partial r^m\\\vdots&\vdots&\ddots&\vdots\\\partial(r^m\circ f)/\partial r^1&\partial(r^m\circ f)/\partial r^2&\cdots&\partial(r^m\circ f)/\partial r^m\end{pmatrix}$$

is nonsingular at $p_0$, then there exists an open set $V$ with $p_0\in V\subseteq U$ such that $f\vert_V$ defines a diffeomorphism between $V$ and $f(V)$.
:::

This lets us prove theorems about functions between general manifolds. 

::: Corollary 5
Let $F:M\rightarrow N$ be a $C^\infty$ function between manifolds and let $p\in M$. If $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$ is an isomorphism, then there exists an open set $U\subseteq M$ containing $p$ such that $F\vert_U:U\rightarrow F(U)$ is a diffeomorphism between $U$ and $F(U)$.
:::
::: Proof
Since $\dd{F_p}$ is an isomorphism, we have $\dim M=\dim T_pM=\dim T_{F(p)}N=\dim N$. Take a coordinate system $(W,\tau)$ containing $F(p)$ and a coordinate system $(V,\varphi)$ containing $p$ such that $F(V)\subseteq W$. Then $(\tau\circ F\circ\varphi^{-1})\vert_{\varphi(V)}$ is a function between Euclidean spaces of the same dimension, and its Jacobian matrix at $\varphi(p)$ is nonsingular because $\dd{F_p}$ is an isomorphism. 

Therefore, by the inverse function theorem, there exists an open set $U'$ with $\varphi(p)\in U'\subseteq\varphi(V)$ such that $(\tau\circ F\circ\varphi^{-1})\vert_{U'}$ defines a diffeomorphism between $U'$ and $\tau\circ F\circ\varphi^{-1}(U')$. If we take $U=\varphi^{-1}(U')$, then the function

$$\tau^{-1}\circ\bigl((\tau\circ F\circ\varphi^{-1})\vert_{U'}\bigr)\circ\varphi$$

defines a diffeomorphism between $U$ and $F(U)$. 
:::

Let $M$ be a manifold and $p\in M$. If the differentials $\dd{y}^i$ of elements $y^1, \ldots, y^k$ of $\mathcal{C}_{M,p}^\infty$ form a linearly independent subset of $T_p^\ast M$, we call them *independent functions* at $p$. 

::: Corollary 6
Let $M$ be an $m$-dimensional manifold. If $y^1, \ldots, y^m$ are independent at a point $p_0\in M$, then $(y^1, \ldots, y^m)$ is a coordinate system near $p_0$.
:::
::: Proof
Comparing with the dimension of $T_{p_0}^\ast M$, we see that the differentials of the given functions form a basis of $T_{p_0}^\ast M$.

Suppose that the $m$ functions $y^i$ are all defined on an open neighborhood $U$ of $p_0$.[^1] If we define $\varphi:U\rightarrow\mathbb{R}^m$, as in the statement, by

$$\varphi(p)=(y^1(p),\ldots, y^m(p))$$

then $\varphi$ is $C^\infty$, since each component function $y^i$ is. Now consider $(\dd{\varphi_{p_0}})^\ast:T_{\varphi(p_0)}^\ast\mathbb{R}^m\rightarrow T_{p_0}^\ast M$. Applying $(\dd{\varphi_{p_0}})^\ast$ to $\dd{r}^i\vert_{\varphi(p_0)}$, we have

$$\left(\dd{\varphi_{p_0}}\right)^\ast\left(\dd{r}^i\vert_{\varphi(p_0)}\right)=\left(\dd{r}^i\vert_{\varphi(p_0)}\right)\circ\left(\dd{\varphi_{p_0}}\right)=\dd{(r^i\circ\varphi)_{p_0}}=\dd{y}^i\vert_{p_0}$$

so the basis $\dd{r}^i\vert_{\varphi(p_0)}$ of $T_{\varphi(p_0)}^\ast\mathbb{R}^m$ is mapped to the basis of $T_{p_0}^\ast M$, and $(\dd{\varphi_{p_0}})^\ast$ is an isomorphism. Hence $\dd{\varphi_{p_0}}$ is also an isomorphism, and [Corollary 5](#cor5){: data-lid="mpnrb" } gives an open set $V$ with $p_0\in V\subseteq U$ such that $\varphi\vert_V:V\rightarrow\varphi(V)$ is a coordinate system.
:::

Deducing the next two corollaries from this one is essentially undergraduate linear algebra.

::: Corollary 7
Let $M$ be an $m$-dimensional manifold, $p_0\in M$, and $0<k<m$ an integer, and let $y^1,\ldots, y^k$ be elements of $\mathcal{C}_{M,p_0}^\infty$ that are independent functions at $p_0$. Then there exist functions $x^{k+1},\ldots, x^{m}$ such that $(y^1,\ldots, y^k, x^{k+1}, \ldots, x^m)$ defines a coordinate system near $p_0$.
:::
::: Proof
Take a coordinate system $(U,\varphi)$, $\varphi=(x^i)_{i=1}^{m}$, about $p_0$. Then the $\dd{x}^i$ form a basis of $T_{p_0}^\ast M$. Now, just as in the proof of [\[Linear Algebra\] §Dimension of Vector Spaces, ⁋Lemma 2](/en/math/linear_algebra/dimension#lem2){: data-lid="5ywiv" }, we insert the $\dd{y}^i$ and remove the $\dd{x}^j$ one at a time, relabeling the indices as needed.
:::

::: Corollary 8
Let $M$ be an $m$-dimensional manifold, $p_0\in M$ a point, and $y^1,\ldots, y^k$ elements of $\mathcal{C}_{M,p_0}^\infty$. If the $\dd{y}^i$ span $T_{p_0}^\ast M$, then some subset of $\{y^1,\ldots, y^k\}$ forms a coordinate system near $p_0$.
:::
::: Proof
Choose a subset of $\{\dd{y}^1,\ldots, \dd{y}^k\}$ that is a basis of $T_{p_0}^\ast M$. It must consist of $m$ elements, so we can apply [Corollary 6](#cor6){: data-lid="77ij8" }.
:::

We will often use the following two corollaries under the name *rank theorem*.

::: Corollary 9 (Rank theorem, Submersion case)
Let $M$ be an $m$-dimensional manifold, $N$ an $n$-dimensional manifold, $F:M\rightarrow N$ a $C^\infty$ function, and $p\in M$ a point such that $\dd{F_p}$ is surjective. Then for any coordinate system $\psi=(y^j)_{j=1}^n$ defined near $F(p)$, there exist functions $x^{n+1},\ldots, x^m$ such that the functions

$$x^1=y^1\circ F,\quad x^2=y^2\circ F,\quad\ldots,\quad x^n=y^n\circ F,\qquad x^{n+1},\quad \ldots,\quad x^m$$

form a coordinate system near $p$.
:::
::: Proof
Since $\dd{F_p}$ is surjective, its dual $(\dd{F_p})^\ast:T_{F(p)}^\ast N\rightarrow T_p^\ast M$ is injective. That is, the elements

$$(\dd{F_p})^\ast(\dd{y}^j\vert_{F(p)})=\dd{y}^j\vert_{F(p)}\circ \dd{F_p}=\dd{(y^j\circ F)_p}=\dd{x}^j\vert_p$$

are linearly independent in $T_p^\ast M$. The result now follows from [Corollary 7](#cor7){: data-lid="69qwd" }.
:::

::: Corollary 10 (Rank theorem, Immersion case)
Let $M$ be a manifold, $N$ an $n$-dimensional manifold, $F:M\rightarrow N$ a $C^\infty$ function, and $p\in M$ a point such that $\dd{F_p}$ is injective. Then for any coordinate system $\psi=(y^j)_{j=1}^n$ defined near $F(p)$, some subset of

$$\{x^j=y^j\circ F\mid j=1,\ldots, n\}$$

forms a coordinate system of $M$ near $p$.
:::
::: Proof
Since $\dd{F_p}$ is injective, its dual $(\dd{F_p})^\ast:T_{F(p)}^\ast N\rightarrow T_p^\ast M$ is surjective. That is, the elements

$$(\dd{F_p})^\ast(\dd{y}^j\vert_{F(p)})=\dd{y}^j\vert_{F(p)}\circ \dd{F_p}=\dd{(y^j\circ F)_p}=\dd{x}^j\vert_p$$

must span $T_p^\ast M$. Therefore, by [Corollary 8](#cor8){: data-lid="hrbko" }, some subset of the given set forms a coordinate system of $M$ near $p$.
:::


---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---

[^1]: This is possible because there are only finitely many $y^i$. If each $y^i$ is defined on $U^i$, we can take $U=\bigcap U^i$.
