---
title: "Orientation"
description: "We define orientation on vector spaces and manifolds. We use the sign of the determinant to distinguish orderings of a basis, and characterize orientable manifolds by coordinate systems with positive Jacobian determinant and by non-vanishing differential forms of top degree."
excerpt: "The definition of orientation on vector spaces and manifolds"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/orientation
sidebar: 
    nav: "manifolds-en"

date: 2023-02-13
weight: 16
published: false
translated_at: 2026-06-01T11:30:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-06-01T11:30:04+00:00
---
## Orientation in Euclidean Space

Consider the standard basis $(e_1,e_2,e_3)$ of three-dimensional space. We know from calculus that the order of the basis vectors matters. For example, the basis above satisfies $e_1\times e_2=e_3$, but had the order been $(e_2,e_1,e_3)$, we would have had $e_2\times e_1=-e_3$.

There is no need to restrict this observation to the standard basis. For any orthonormal basis $(x_1,x_2,x_3)$ of $\mathbb{R}^3$, we can tell whether the basis is in the correct order by checking whether $x_1\times x_2$ equals $x_3$ or $-x_3$. In other words, the order is determined by whether

$$x_3\cdot(x_1\times x_2)$$

is $+1$ or $-1$. This expression can be rewritten as

$$x_3\cdot(x_1\times x_2)=\det[x_3\;x_1\;x_2]=\det[x_1\;x_2\;x_3]$$

so even for a general basis, not necessarily orthonormal, we can determine the order by checking whether this determinant is positive or negative.

Once the order of a basis of $\mathbb{R}^3$ is defined by the determinant in this way, the same idea naturally tells us whether a basis $(x_1,\ldots, x_m)$ of $\mathbb{R}^m$ is in the correct order or the opposite one. We simply look at the sign of the determinant

$$\det[x_1\;x_2\;\cdots\;x_m]$$

## Determinant and Orientation

Let $V,W$ be $n$-dimensional $\mathbb{R}$-vector spaces and let $L:V\rightarrow W$ be a linear map. Then, by the universal property in [\[Multilinear Algebra\] §Tensor Algebra, ⁋Proposition 11](/en/math/multilinear_algebra/tensor_algebras#prop11){: data-lid="9t16q" }, we have a well-defined linear map

$$\bigwedge\nolimits^n(L):\bigwedge\nolimits^n(V)\rightarrow\bigwedge\nolimits^n(W)$$

Since $V$ and $W$ are both $n$-dimensional, $\bigwedge\nolimits^n(V)$ and $\bigwedge\nolimits^n(W)$ are both one-dimensional, so this linear map is uniquely determined by the image of any one nonzero vector. In particular, if $V=W$, then every nonzero vector in $\bigwedge\nolimits^n(V)$ is sent to a scalar multiple of itself, and this scalar is the determinant of $L$. For this reason, $\bigwedge\nolimits^n(L)$ is sometimes called the *determinant map*, and if $E$ is a vector bundle of rank $n$ over a manifold $M$, then $\bigwedge\nolimits^n(E)$ is sometimes called the *determinant bundle* of $E$.

In particular, for an $m$-dimensional manifold $M$, we write the determinant bundle $\bigwedge\nolimits^m(T^\ast M)$ of $E=T^\ast M$ simply as $\bigwedge\nolimits^m(M)$. If we choose a nonzero element $\omega_p\in\bigwedge\nolimits^m(T_p^\ast M)$ at a point $p$, then the ordered bases $(v_1,\ldots,v_m)$ of $T_pM$ fall into two classes according to the sign of $\omega_p(v_1,\ldots,v_m)$, and this division does not change when $\omega_p$ is multiplied by a positive number. That is, fixing the order of bases of $T_pM$ amounts to choosing one of the two components of $\bigwedge\nolimits^m(T_p^\ast M)\setminus\{0\}$. To make this choice continuously over all points, we write $\bigwedge\nolimits^m(M)\setminus\{0\}$ for $\bigwedge\nolimits^m(M)$ with the zero vector of every fiber removed, and make the following definition.

::: Definition 1
Let $M$ be an $m$-dimensional connected manifold. Then $M$ is *orientable* if $\bigwedge\nolimits^m(M)\setminus\{0\}$ has two components, and a choice of one of these two components is called an *orientation* of $M$.
:::

{% diagram Math/Manifolds/Orientation-1.svg width="25.60em" alt="The line bundle restricted to a loop in M with the zero section removed: gluing the two ends the same way gives two components, while gluing them flipped gives a Möbius band with one component" %}

When $M$ is not connected, we say that $M$ is orientable if every component of $M$ is orientable, and an orientation of $M$ is a choice of an orientation on each component.

::: Proposition 2
Let $M$ be an $m$-dimensional connected manifold. Then the following are equivalent.

1. $M$ is orientable.
2. There exists a collection of coordinate systems covering $M$ such that the determinant of the Jacobian is always positive on their overlaps.
3. There exists a non-vanishing $m$-form on $M$.
:::
::: Proof
For convenience, we assume that all coordinate systems of $M$ are connected. This is always possible, since we may restrict any chart to open balls inside its coordinate neighborhood. For each coordinate system $(U,x)$, consider the non-vanishing $m$-form

$$\omega_U=\dd{x}^1\wedge\cdots\wedge \dd{x}^m$$

on $U$. Recall that where two coordinate systems $(U,x)$, $(V,y)$ overlap, we have the transformation formula

$$\dd{y}^1\wedge\cdots\wedge \dd{y}^m=\det\left(\frac{\partial y^i}{\partial x^j}\right)\dd{x}^1\wedge\cdots\wedge \dd{x}^m$$

**(3)$\implies$(2)** Let $\omega$ be a non-vanishing $m$-form. If we write $\omega=f\omega_U$ on a connected coordinate system $(U,x)$, then $f$ is a non-vanishing continuous function, and since $U$ is connected, either $f>0$ or $f<0$. In the latter case, interchanging $x^1$ and $x^2$ (or replacing $x^1$ by $-x^1$ when $m=1$) changes the sign of $\omega_U$, so we can choose the coordinate systems covering $M$ so that $f>0$ for all of them. Then on overlaps we have $\omega=f\omega_U=g\omega_V$ ($f,g>0$), and by the transformation formula the determinant of the Jacobian is $f/g>0$.

**(2)$\implies$(1)** Let $(U_\alpha,x_\alpha)$ be a collection of coordinate systems satisfying the condition. Write $\Lambda=\bigwedge\nolimits^m(M)$, and consider the two sets

$$\Lambda^+=\left\{t\omega_{U_\alpha}(p)\mid \text{$p\in U_\alpha$, $t>0$}\right\},\qquad \Lambda^-=\left\{t\omega_{U_\alpha}(p)\mid \text{$p\in U_\alpha$, $t<0$}\right\}$$

On overlaps the $\omega_{U_\alpha}$ are positive multiples of one another (by the assumption $\det>0$), so these two sets are disjoint, and since each fiber is a one-dimensional vector space spanned by $\omega_{U_\alpha}(p)$, we have $\Lambda^+\sqcup\Lambda^-=\Lambda\setminus\{0\}$. By the vector bundle chart

$$\Lambda\vert_{U_\alpha}\cong U_\alpha\times \mathbb{R};\qquad t\omega_{U_\alpha}(p)\mapsto (p,t)$$

the set $\Lambda^+\cap \Lambda\vert_{U_\alpha}\cong U_\alpha\times(0,\infty)$ is open and connected. Thus $\Lambda^+$ is a union of such connected open sets. Since $M$ is connected, any two of the $U_\alpha$ are joined by a finite chain of successively overlapping charts, and along this chain the sets of the form $U_\alpha\times(0,\infty)$ meet one after another, so $\Lambda^+$ is connected. For the same reason, $\Lambda^-$ is also a connected open set. That is, $\Lambda\setminus\{0\}$ is the union of two nonempty disjoint connected open sets, and therefore has exactly two components.

**(1)$\implies$(2)** Suppose that $\Lambda\setminus\{0\}$ has exactly two components $\Lambda_1,\Lambda_2$. First, for any nonzero $v\in\Lambda\setminus\{0\}$, the ray $\{tv\mid t>0\}$ is connected and hence contained in a single component. Scalar multiplication $\mu:v\mapsto -v$ is a homeomorphism of $\Lambda\setminus\{0\}$, so it sends components to components.

We now show that at any point $p$ the two rays of the fiber belong to different components. Suppose, to the contrary, that both rays of some fiber belong to one component. For a connected coordinate system $(U,x)$, the two pieces $U\times(0,\infty)$ and $U\times(-\infty,0)$ of $\Lambda\vert_U\setminus\{0\}\cong U\times(\mathbb{R}\setminus\{0\})$ are each connected, so each is contained in a single component. But if at some $p\in U$ the two rays belong to the same component $\Lambda_1$, then both pieces meet $\Lambda_1$, and hence $\Lambda\vert_U\setminus\{0\}\subseteq\Lambda_1$. Thus the set of points at which the two rays of the fiber belong to the same component is open, and so is its complement. Since $M$ is connected, our assumption implies that the two rays belong to the same component at every point. Applying the argument above to chains of charts covering $M$, we then find that all of $\Lambda\setminus\{0\}$ is a single component, contradicting the assumption that there are two.

Therefore each fiber meets each of the two components in exactly one ray. Now choose one component and call it $\Lambda^+$. For any connected coordinate system $(U,x)$, the set $\omega_U(U)$ is connected and hence contained in a single component. If this is not $\Lambda^+$, we can interchange coordinates as in (3)$\implies$(2) so that $\omega_U(U)\subseteq \Lambda^+$. For coordinate systems chosen in this way, at any point $p$ of an overlap $\omega_{U}(p)$ and $\omega_{V}(p)$ lie in the same fiber and both belong to $\Lambda^+$, so they belong to the same ray, that is, they are positive multiples of each other. Therefore, by the transformation formula, the determinant of the Jacobian is always greater than $0$.

**(2)$\implies$(3)** Let $(U_\alpha,x_\alpha)$ be a collection of coordinate systems satisfying the condition. Since a manifold is paracompact Hausdorff, there exists a partition of unity subordinate to the open cover $(U_\alpha)$ ([\[Topology\] §Paracompact Spaces and Partitions of Unity, ⁋Theorem 11](/en/math/topology/paracompact_spaces#thm11){: data-lid="0eb9z" }), and as we saw in [§Smooth Manifolds, §§Smooth partition of unity](/en/math/manifolds/smooth_manifolds#smooth-partition-of-unity){: data-lid="5yfek" }, it can be chosen to be $C^\infty$. Denote this partition of unity by $(\phi_i)_{i\in I}$, with $\supp\phi_i\subseteq U_{\alpha(i)}$ for each $i$. If we define

$$\omega=\sum_{i\in I}\phi_i\omega_{U_{\alpha(i)}}$$

then each term extends to a $C^\infty$ $m$-form defined on all of $M$ (by $0$ outside $\supp\phi_i$), and since the sum is locally finite, $\omega$ is a $C^\infty$ $m$-form on $M$. At any point $p$ we have $\sum\phi_i(p)=1$, so $\phi_i(p)>0$ for some $i$. For all such $i$, the $\omega_{U_{\alpha(i)}}(p)$ are positive multiples of one another, so $\omega(p)$ is a positive multiple of one of them and hence is not $0$. That is, $\omega$ is a non-vanishing $m$-form.

Altogether, we have (3)$\implies$(2)$\implies$(1)$\implies$(2)$\implies$(3), so the three conditions are equivalent.
:::

::: Example 3
Any Lie group is orientable. Indeed, choose any basis $\omega_1,\ldots,\omega_n$ of the space $\Omega_\text{l.inv}^1(G)$ of [\[Lie Theory\] §Lie Groups, ⁋Definition 13](/en/math/lie_theory/Lie_groups#def13){: data-lid="xfh4p" }. Then the wedge product $\omega_1\wedge\cdots\wedge\omega_n$ is a non-vanishing $n$-form on $G$, so [Proposition 2](#prop2){: data-lid="uz7rl" } applies to each component of $G$.
:::

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
