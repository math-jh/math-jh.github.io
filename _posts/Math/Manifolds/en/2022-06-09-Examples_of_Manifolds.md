---
title: "Examples of Differentiable Manifolds"
description: "This post explores various examples of differentiable manifolds defined on different topological spaces. It examines the standard smooth structure on Euclidean space, manifold structures on vector and matrix spaces, and open submanifolds."
excerpt: "Various examples of differentiable manifolds"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/examples_of_manifolds
sidebar: 
    nav: "manifolds-en"

date: 2022-06-09
weight: 2
toc: false
translated_at: 2026-06-01T04:30:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post we saw two different ways of giving $\mathbb{R}$ a manifold structure. In this post we look at a variety of more general topological spaces equipped with manifold structures.

Since a manifold is locally modeled on $\mathbb{R}^m$, the simplest example is of course $\mathbb{R}^m$ itself.

::: Example 1
The *standard differentiable structure* on $\mathbb{R}^m$ with the standard topology is given by the atlas $\{(\mathbb{R}^m,\id_{\mathbb{R}^m})\}$. 
:::

As with $\mathbb{R}$ in the previous post, $\mathbb{R}^m$ can also be given other differentiable structures. 

::: Example 2
More generally, let $V$ be an $m$-dimensional $\mathbb{R}$-vector space. Choose a basis $\mathcal{B}$ of $V$ and consider the coordinate representation $\varphi_\mathcal{B}:v\mapsto [v]_{\mathcal{B}}$ with respect to $\mathcal{B}$. This linear map is an isomorphism, hence a bijection, so we can use it to transfer both the topology and the differentiable structure of $\mathbb{R}^m$ to $V$. Transferring the differentiable structure of $\mathbb{R}^m$ via $\varphi_\mathcal{B}$ amounts to defining a differentiable structure on $(V,\mathcal{B})$ by the single coordinate system $(V,\varphi_{\mathcal{B}})$. 

The maps $\varphi_\mathcal{B}$ themselves depend on the choice of basis, but the topology and the differentiable structure defined in this way do not.  

First, the norms on $V$ defined in this way are equivalent whatever basis we choose, so for two bases $\mathcal{B}$ and $\mathcal{C}$ the vector spaces $(V,\mathcal{B})$ and $(V,\mathcal{C})$ have the same topology. 
They also have the same differentiable structure. To see this, it suffices to show that the transition maps $\varphi_\mathcal{B}\circ\varphi_\mathcal{C}^{-1}$ and $\varphi_\mathcal{C}\circ\varphi_\mathcal{B}^{-1}$ between $(V,\varphi_\mathcal{B})$ and $(V,\varphi_\mathcal{C})$ are both $C^\infty$. But these are given by matrices, so they are polynomial maps and hence $C^\infty$.

As special cases, 

1. the set $\Mat_n(\mathbb{R})$ of $n\times n$ matrices is an $n^2$-dimensional vector space, so it carries a differentiable structure;
2. $\mathbb{C}^n$ can be regarded as a $2n$-dimensional $\mathbb{R}$-vector space, so it also carries a differentiable structure.
:::

For further examples, we first need the following definition.

::: Definition 3
Let $M$ be a manifold. If we equip an open subset $V$ of $M$ with

1. the subspace topology induced by the topology of $M$,
2. the differentiable structure induced by the differentiable structure $\mathcal{A}$ of $M$, 
    
    $$\mathcal{A}_V=\{(U_\alpha\cap V,\varphi_\alpha\vert_{U_\alpha\cap V})\mid(U_\alpha,\varphi_\alpha)\in\mathcal{A}\}$$

then $V$ becomes a manifold of the same dimension as $M$. With this manifold structure, $V$ is called an *open submanifold* of $M$. 
:::

For this to be well defined, the subspace topology must be locally Euclidean, second countable, and Hausdorff, and the elements of $\mathcal{A}_V$ must be pairwise $C^\infty$-compatible. The Hausdorff property and second countability both pass to subspaces, and $V$ is locally Euclidean because it is open. Moreover, the transition maps between elements of $\mathcal{A}_V$ are restrictions of $C^\infty$ functions, so they are also $C^\infty$.

::: Example 4
The set $\GL(n;\mathbb{R})$ of invertible matrices in $\Mat_{n}(\mathbb{R})$ consists of the $n\times n$ matrices satisfying $\det(A)\neq 0$. The determinant $\det$, regarded as a function from $\Mat_n(\mathbb{R})$ to $\mathbb{R}$, is a polynomial and hence continuous. Therefore $\GL(n;\mathbb{R})$, being the preimage of the open set $\mathbb{R}\setminus\{0\}$, is an open subset of $\Mat_n(\mathbb{R})$. Thus $\GL(n;\mathbb{R})$ is an $n^2$-dimensional manifold. 

However, $\GL(n;\mathbb{R})$ is not connected: it is the disjoint union of the set of matrices with $\det A>0$ and the set of matrices with $\det A<0$, and both of these are open for the same reason as above.
:::

::: Example 5
For an open set $U\subseteq\mathbb{R}^m$ and a $C^\infty$ function $f:U\rightarrow\mathbb{R}^n$, define the *graph* $\graph(f)$ of $f$ to be the set

$$\graph(f)=\{(x,y)\in\mathbb{R}^m\times\mathbb{R}^n\mid \text{$x\in U$, $y=f(x)$}\}$$

Then the map $\tilde{f}:U\rightarrow\graph(f)$, $\tilde{f}(x)=(x,f(x))$ and the projection $\pr:\graph(f)\rightarrow U$ onto the first $m$ coordinates are both continuous and are inverses of each other, so $\graph(f)$ and $U$ are homeomorphic. Therefore $\graph(f)$ is a topological manifold. Moreover, the projection $\pr:\graph(f)\rightarrow U$ gives an atlas $\{(\graph(f),\pr)\}$ consisting of a single chart, so $\graph(f)$ also carries a natural (differentiable) manifold structure. 
:::

In all the examples so far, the differentiable structure was given by an atlas with a single chart. This means that the manifold resembles $\mathbb{R}^m$ not only locally but also globally, which is not a particularly interesting situation.

::: Example 6
Consider the $n$-dimensional sphere $S^n$ in $\mathbb{R}^{n+1}$. With the subspace topology, $S^n$ is Hausdorff and second countable. However, since $S^n$ is not an open set, verifying that it is locally Euclidean takes more work than in the case of an open submanifold. 

Pick any $p\in S^n$. Since $0\not\in S^n$, some coordinate of $p$ must be nonzero. Without loss of generality, assume that this is the $n+1$-th coordinate and that it is positive. That is, $p$ is an element of the set

$$U_{n+1}^+=\{(x^1, x^2, \ldots, x^{n+1})\in S^n\mid x^{n+1}>0\}$$

From the picture, it is almost obvious that $U_{n+1}^+$ is homeomorphic to the open unit ball $D^n=\{x\in\mathbb{R}^n\mid\lvert x\rvert<1\}$.

{% diagram Math/Manifolds/Examples_of_Manifolds-1.svg width="15.54em" alt="sphere_chart" %}


To make this rigorous, define a function $f:D^n\rightarrow\mathbb{R}$ at each point $x=(x^1,\ldots, x^n)$ of $D^n$ by

$$f(x)=\sqrt{1-\lvert x\rvert^2}$$

Then $f$ is $C^\infty$ on $D^n$, and it defines a homeomorphism between $D^n$ and $\graph(f)=U_{n+1}^+$. Therefore $S^n$ is locally Euclidean. 

Furthermore, let $\varphi_i^\pm$ be the projection of $U_i^\pm$ onto the $n$ coordinates other than the $i$-th. Then the set

$$\mathcal{A}=\{(U_i^\pm, \varphi_i^\pm)\mid i=1,2,\ldots, n+1\}$$

is an atlas. To show this, we must check that these charts are all $C^\infty$-compatible. Since $U_i^+$ and $U_i^-$ are disjoint, they are trivially $C^\infty$-compatible. Now take two charts $(U_i^\pm, \varphi_i^\pm)$ and $(U_j^\pm,\varphi_j^\pm)$ with distinct indices $i,j$, and assume without loss of generality that $j<i$. First, $(\varphi_i^\pm)^{-1}$ is given by

$$(x^1, x^2, \ldots, x^n)\mapsto (x^1, x^2, \ldots, x^{i-1}, \pm \sqrt{1-\lvert x\rvert^2}, x^i, \ldots, x^n)$$

and then $\varphi_j^\pm$ by

$$(x^1, x^2, \ldots, x^{i-1}, \pm \sqrt{1-\lvert x\rvert^2}, x^i, \ldots, x^n)\mapsto (x^1, x^2, \ldots, \hat{x}^j, \ldots, x^{i-1},  \pm \sqrt{1-\lvert x\rvert^2}, x^i, \ldots, x^n)$$

Here $\hat{x}^j$ means that the $j$-th component is omitted. Each component on the right-hand side is a $C^\infty$ function of the $x^i$, so $(\varphi_j^{\pm})\circ(\varphi_i^\pm)^{-1}$ is $C^\infty$, and one checks similarly that $(\varphi_i^{\pm})\circ(\varphi_j^\pm)^{-1}$ is $C^\infty$. Therefore $\mathcal{A}$ defines a differentiable structure on $S^n$.
:::

The sphere $S^n$ with this differentiable structure is a typical example of a manifold. The next example gives $S^n$ the (same) differentiable structure in a different way. Once we have defined the differential, this example can be generalized further to produce manifold structures. 

::: Example 7
Let $U$ be an open subset of $\mathbb{R}^n$, let $F:U\rightarrow\mathbb{R}$ be a $C^\infty$ function on $U$, and let $c\in\mathbb{R}$. Then the *level set* $M=F^{-1}(c)$ is well-defined. Suppose in addition that the *Jacobian matrix* 

$$\begin{pmatrix}\frac{\partial F}{\partial x^1}&\frac{\partial F}{\partial x^2}&\cdots&\frac{\partial F}{\partial x^n}\end{pmatrix}$$

is nowhere zero. That is, for each point $a\in M$ there is some $i$ such that $\frac{\partial F}{\partial x^i}$ is not $0$. Then by the implicit function theorem, there is a function $f$ such that, on a suitable open neighborhood $V$ of $a$, $M$ is the graph of 

$$x^i=f(x^1,\ldots, \hat{x}^i,\ldots, x^n)$$

Now, just as in [Example 6](#ex6){: data-lid="6r0bl" }, if we give $M$ the subspace topology and construct charts from the pairs $(V, f)$ just obtained, we can verify that $M$ becomes an $(n-1)$-dimensional manifold.
:::

In the setting of [Example 7](#ex7){: data-lid="gkahj" }, $S^n$ is the zero set of the function

$$F(x^1,\ldots, x^{n+1})=(x^1)^2+(x^2)^2+\cdots+(x^{n+1})^2-1$$

on $\mathbb{R}^{n+1}$, so [Example 6](#ex6){: data-lid="l4dsp" } can be seen as a special case of that example.

::: Example 8
Consider the relation on the set $\mathbb{R}^{n+1}\setminus\{0\}$ defined by $x\sim y\iff \exists\lambda\in\mathbb{R}\setminus\{0\}(x=\lambda y)$. It is not hard to check that $\sim$ is an equivalence relation. We give the quotient set $\RP^n=(\mathbb{R}^{n+1}\setminus\{0\})/\sim$ the quotient topology defined by the canonical projection $\pi:\mathbb{R}^{n+1}\setminus\{0\}\rightarrow \RP^n$, and write $[x]$ for the equivalence class of $x\in\mathbb{R}^{n+1}\setminus\{0\}$. 

For each $i=1,\ldots, n+1$, consider the open subset

$$\tilde{U}_i=\{(x^1,\ldots, x^{n+1})\mid x^i\neq 0\}$$

of $\mathbb{R}^{n+1}\setminus\{0\}$. Since $\tilde{U}_i$ is a saturated open set, [\[Topology\] §Quotient Spaces, ⁋Proposition 7](/en/math/topology/quotient_spaces#prop7){: data-lid="h9ulk" } shows that the quotient map $\pi$ restricts to a quotient map on $\tilde{U}_i$. Therefore, if we set $U_i=\pi(\tilde{U}_i)$ and define the function $\varphi_i:U_i\rightarrow\mathbb{R}^n$ by

$$\varphi_i[x^1,\ldots, x^{n+1}]=\left(\frac{x^1}{x^i},\ldots,\frac{x^{i-1}}{x^i},\frac{x^{i+1}}{x^i},\ldots, \frac{x^{n+1}}{x^i}\right)$$

then[^1] the function $\varphi_i\circ\pi\vert_{\tilde{U}_i}$ is continuous, and hence by [\[Topology\] §Quotient Spaces, ⁋Proposition 4](/en/math/topology/quotient_spaces#prop4){: data-lid="3wmw5" } $\varphi_i$ is also continuous. 

{% diagram Math/Manifolds/Examples_of_Manifolds-2.svg width="7.57em" alt="quotient_map" %}

Moreover, the continuous function

$$\psi_i:(u^1, \ldots, u^n)\mapsto [u^1, \ldots, u^{i-1}, 1, u^i,\ldots, u^n]$$

is easily seen to be the inverse of $\varphi_i$, so each $U_i$ is homeomorphic to $\mathbb{R}^n$. That is, $\RP^n$ is locally Euclidean of dimension $n$. It follows from properties of the quotient topology that $\RP^n$ is Hausdorff and second countable, so $\RP^n$ is a topological manifold.

Now consider the transition maps between the charts $(U_i,\varphi_i),(U_j,\varphi_j)$. First, $\varphi_j^{-1}$ is given by

$$(u^1, \ldots, u^n)\mapsto [u^1, \ldots, u^{j-1}, 1, u^j,\ldots, u^n]$$

and the result of then applying $\varphi_i$ depends on which of $i$ and $j$ is larger. If $i<j$, we have

$$[u^1, \ldots, u^{j-1}, 1, u^j,\ldots, u^n]\mapsto \left(\frac{u^1}{u^i},\ldots,\frac{u^{i-1}}{u^i},\frac{u^{i+1}}{u^i},\ldots,\frac{u^{j-1}}{u^i}, \frac{1}{u^i}, \frac{u^j}{u^i},\ldots, \frac{u^n}{u^i}\right)$$

and if $i>j$, we have

$$[u^1, \ldots, u^{j-1}, 1, u^j,\ldots, u^n]\mapsto \left(\frac{u^1}{u^{i-1}},\ldots,\frac{u^{j-1}}{u^{i-1}}, \frac{1}{u^{i-1}}, \frac{u^j}{u^{i-1}},\ldots, \frac{u^{i-2}}{u^{i-1}},\frac{u^i}{u^{i-1}},\ldots, \frac{u^n}{u^{i-1}}\right)$$

so the charts are $C^\infty$-compatible in either case.
:::

Finally, let us look at a slightly more general example.

::: Example 9
Let $(M,\mathcal{A}_M),(N,\mathcal{A}_N)$ be manifolds of dimensions $m,n$ respectively. Their *product manifold* is $M\times N$ with the product topology and the differentiable structure defined by

$$\mathcal{A}=\{(U_\alpha\times V_\beta,\varphi_\alpha\times\psi_\beta)\mid (U_\alpha,\varphi_\alpha)\in\mathcal{A}_M,(V_\beta,\psi_\beta)\in\mathcal{A}_N\}$$
:::


---

**References**

**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012  
**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013

---

[^1]: Strictly speaking, since this is a function from a subset of $\RP^n$ to $\mathbb{R}^n$, we must show that the right-hand side does not depend on the choice of representative. That is, choosing $(\lambda x^1,\ldots, \lambda x^{n+1})$ as the representative must give the same result, and this is clear from the formula.
