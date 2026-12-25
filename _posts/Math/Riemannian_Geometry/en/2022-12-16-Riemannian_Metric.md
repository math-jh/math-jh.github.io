---
title: "Riemannian Metrics"
description: "We define a Riemannian metric tensor, a positive-definite section that assigns an inner product to each tangent space of a smooth manifold. We also cover the generalization to pseudo-Riemannian metrics, the musical isomorphism, the length of curves, and normal bundles."
excerpt: "Riemannian metrics as positive-definite symmetric 2-tensors, the musical isomorphism, and the length of curves"

categories: [Math / Riemannian Geometry]
permalink: /en/math/riemannian_geometry/Riemannian_metric
sidebar: 
    nav: "riemannian_geometry-en"

date: 2022-12-16
weight: 1
translated_at: 2026-09-25T23:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-25T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Riemannian Metrics

In [\[Differentiable Manifolds\] §Differential Forms](/en/math/manifolds/differential_forms){: data-lid="7vv5q" }, we used the exterior algebra to define the exterior algebra bundle

$$\bigwedge\nolimits(T^\ast M)\cong\bigoplus_{k=0}^n\bigwedge\nolimits^k(T^\ast M)$$

and defined a differential form as a smooth section of this bundle. A similar construction works for the symmetric algebra, but here, unlike for the exterior algebra, it is the case $k=2$ that interests us, because the elements of $\mathcal{S}^2(T^\ast M)$ define symmetric bilinear forms on $TM$.

Fix a point $p\in M$. The value $g_p$ of a smooth section $g\in\Gamma(\mathcal{S}^2(T^\ast M))$ is an element of $\mathcal{S}^2(T^\ast_pM)$. The same argument as the one following [\[Differentiable Manifolds\] §Differential Forms, ⁋Definition 1](/en/math/manifolds/differential_forms#def1){: data-lid="wo700" } shows that $\mathcal{S}^2(T^\ast_pM)\cong(\mathcal{S}^2(T_pM))^\ast$, and by [\[Multilinear Algebra\] §Tensor Algebra, ⁋Proposition 7](/en/math/multilinear_algebra/tensor_algebras#prop7){: data-lid="j7w90" }, we can view $g_p$ as a symmetric multilinear map from $T_pM\times T_pM$ to $\mathbb{R}$. Therefore, once we impose a suitable positive-definiteness condition on $g_p$, we can regard it as an inner product on $T_pM$. ([\[Linear Algebra\] §Inner Product Spaces, ⁋Definition 1](/en/math/linear_algebra/inner_product_spaces#def1){: data-lid="rwd4y" })

::: Definition 1
A *Riemannian metric* on a manifold $M$ is a smooth section $g\in\Gamma(\mathcal{S}^2(T^\ast M))$ that is positive-definite in the following sense:

> (Positive-definiteness) For every $p\in M$, we have $g_p(v,v)>0$ for all nonzero $v\in T_pM$.
:::

If the positive-definiteness condition in this definition is weakened to non-degeneracy, the smooth section $g \in \Gamma(\mathcal{S}^2(T^\ast M))$ is called a *pseudo-Riemannian metric*. In this case $g_p$ is no longer an inner product, but it still defines a non-degenerate symmetric bilinear form on $T_pM$.

As we saw above, if $g$ is a Riemannian metric, then $g_p(-,-)$ is an inner product on $T_pM$ at every point $p$, which we denote simply by $\langle -,-\rangle_g$. A manifold equipped with a Riemannian metric $g$ is written as a pair $(M,g)$ and called a *Riemannian manifold*.

In particular, if we choose a coordinate system $(U,(x^i))$ around a point $p$, then $g$ can be written in the form

$$g=\sum_{i,j=1}^ng_{ij}\dd{x}^i\otimes \dd{x}^j$$

and $g$ is a Riemannian metric if and only if the $n\times n$ matrix $(g_{ij})$ is symmetric and positive-definite.

Let $g$ and $g'$ be two inner products on a vector space $V$. Then the sum $g+g'$, defined by

$$(g+g')(v,w)=g(v,w)+g'(v,w)$$

is also an inner product, and so is the multiple $\alpha g$ of an inner product $g$ by a constant $\alpha$ with $\alpha>0$. Since Euclidean space has an inner product, on any manifold $M$ we can define an inner product over each coordinate chart $(U,\varphi)$, and summing all of these with a partition of unity gives a smooth section of $\mathcal{S}^2(T^\ast M)$. By the preceding observation, this section is a Riemannian metric. Hence every manifold admits a Riemannian metric.

## Musical isomorphism

Algebraically, one of the best features of a non-degenerate pairing is that it induces an isomorphism between $V$ and its dual space $V^\ast$. ([\[Linear Algebra\] §Bilinear Forms, §§Non-degenerate Bilinear Forms](/en/math/linear_algebra/bilinear_form#non-degenerate-bilinear-forms){: data-lid="5a3b6" }) Similarly, a Riemannian metric $g$ induces an isomorphism between the two bundles $TM$ and $T^\ast M$, given by

$$\tilde{g}:TM\rightarrow T^\ast M;\qquad(p,v)\mapsto (p,\langle v,-\rangle)\tag{1}$$

Every vector field $X$ is thereby sent to a smooth section $\tilde{g}(X)$ of $T^\ast M$.

To examine this in more detail, fix a coordinate chart $(x^i)$. For any two vector fields

$$X=\sum_{i=1}^n X^i\frac{\partial}{\partial x^i},\quad Y=\sum_{i=1}^n Y^i\frac{\partial}{\partial x^i}$$

we have

$$\tilde{g}(X)(Y)=\sum_{i,j=1}^ng_{ij}\dd{x}^i(X)\dd{x}^j(Y)=\sum_{i,j=1}^ng_{ij}X^iY^j$$

Substituting $\partial/\partial x^j$ for $Y$, we see that $\tilde{g}(X)$ is given by

$$\tilde{g}(X)=\sum_{i,j=1}^n g_{ij}X^i\dd{x}^j$$

The sum $\sum_{i=1}^ng_{ij}X^i$ is often abbreviated to $X_j$. The formula above then becomes $\tilde{g}(X)=\sum_{j=1}^nX_j \dd{x}^j$, so the index of $X^i$ appears to have been lowered. With this in mind, and with a little wordplay, we denote the covector field $\tilde{g}(X)$ by $X^\flat$.

Since (1) is an isomorphism, every covector field $\omega$ also has a corresponding vector field. This vector field is (naturally) denoted by $\omega^\sharp$, and the two maps together are called the *musical isomorphism*. They are, of course, inverses of each other.

## Length of Curves

A Riemannian metric finally allows us to do geometry on a manifold, that is, to measure distances, angles, and so on. Recall that an inner product on a vector space $V$ gives a distance on $V$ via $\lVert v\rVert:=\sqrt{\langle v,v\rangle}$.

::: Definition 2
Let $(M,g)$ be a Riemannian manifold, and let $\gamma:[a,b]\rightarrow M$ be a piecewise $C^\infty$ curve. The *length* $\length(\gamma)$ of $\gamma$ is defined by

$$\length(\gamma)=\int_a^b\lVert\dot{\gamma}(t)\rVert_g\dd{t}$$
:::

The length of a curve defined in this way does not depend on the parametrization. If $M$ is connected, this definition also makes $M$ into a metric space, with the distance function

$$d_g(p,q)=\inf_{\gamma\text{ connecting }p,q}\length(\gamma)$$

## Normal bundle

Finally, we define the *normal bundle*. Let $M$ be a Riemannian manifold and $S$ a submanifold. Restricting $g$ to $S$ gives a Riemannian metric $\iota^\ast g$ on $S$. By the inclusion

$$\dd{\iota}(T_pS)\subseteq T_pM$$

induced by $\iota$, we can view $T_pS$ as a subspace of $T_pM$, and hence as a direct summand of $T_pM$. In general there is no canonical choice of a complementary subspace of $T_pS$, but when $T_pM$ is an inner product space, as it is here, we can take $(T_pS)^\perp$. The vector bundle over $\iota(S)$ whose fiber at each point $p$ is this subspace $(T_pS)^\perp$ is called the *normal bundle* of $S$ and is denoted by $NS$.

---

**References**

**[Lee]** John M. Lee. *Introduction to Riemannian Manifolds*, Graduate texts in mathematics, Springer, 2019  

---
