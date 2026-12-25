---
title: "Examples of Differentials"
description: "We define curves and velocity vectors on a manifold and see in concrete examples how the differential of a function transforms tangent vectors. We show that in Euclidean space this notion agrees with ordinary differentiation."
excerpt: "Velocity vectors, tangent spaces of vector spaces, and tangent covectors"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/examples_of_differentials
sidebar: 
    nav: "manifolds-en"

date: 2022-06-16
weight: 6
translated_at: 2026-06-01T06:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Having studied differentials in some depth in the previous post, we now look at examples.

## Curves and Velocity Vectors on Manifolds

::: Definition 1
A $C^\infty$ function $\gamma:(a,b)\rightarrow M$ into a manifold $M$ is called a $C^\infty$ curve on $M$. For any $t\in (a,b)$, we call

$$\dd{\gamma_t}\left(\frac{d}{\dd{r}}\bigg\vert_t\right)$$

the *velocity vector* of this curve at the point $\gamma(t)$, and denote it by $\gamma'(t)$.
:::

As an element of $T_{\gamma(t)}M$, the vector $\gamma'(t)$ acts on each element $f$ of $\mathcal{C}^\infty_{M,\gamma(t)}$. Unwinding the definition of the differential, we get

$$\gamma'(t)f=\dd{\gamma_t}\left(\frac{d}{\dd{r}}\bigg\vert_t\right)f=\frac{d}{\dd{r}}\bigg\vert_t (f\circ\gamma)=\frac{\dd{(f\circ \gamma)}}{\dd{r}}(t)=(f\circ\gamma)'(t)$$

In fact, $T_pM$ could just as well be defined as the collection of $C^\infty$ curves passing through $p$[^1]. The following proposition is part of this claim, and we prove it because it will be used often.

::: Proposition 2
Fix a manifold $M$ and a point $p\in M$. For any nonzero $v\in T_pM$, there exists a $C^\infty$ curve $\gamma$ passing through $p$ whose velocity vector at $p$ is $v$.
:::
::: Proof
It suffices to find a coordinate system $(U,\varphi)$ centered at $p$ and satisfying

$$v=\dd{\varphi}^{-1}_{\varphi(p)}\left(\frac{\partial}{\partial r^1}\bigg\vert_0\right)$$

since $v$ is then the velocity vector at $t=0$ of the $C^\infty$ curve

$$\gamma: t\mapsto \varphi^{-1}(t, 0,\cdots, 0)$$

Finding such a coordinate system is very easy. Choose any coordinate system $(U,\psi)$, form a new basis of $\mathbb{R}^n$ containing the vector $\dd{\psi_p}(v)$, and compose $\psi$ with the resulting change of basis.
:::

In the special case $M=\mathbb{R}^m$, a basis of $T_{\gamma(t)}M$ is given by

$$\frac{\partial}{\partial r^1}\bigg\vert_{\gamma(t)},\cdots,\frac{\partial}{\partial r^m}\bigg\vert_{\gamma(t)}$$

so we have

$$\gamma'(t)=\sum_{i=1}^m\frac{\dd{(r^i\circ \gamma)}}{\dd{r}}(t)\frac{\partial}{\partial r^i}\bigg\vert_{\gamma(t)}=\frac{\dd{\gamma}^1}{\dd{r}}\frac{\partial}{\partial r^1}\bigg\vert_{\gamma(t)}+\cdots+\frac{\dd{\gamma}^m}{\dd{r}}\frac{\partial}{\partial r^m}\bigg\vert_{\gamma(t)}$$

In Euclidean space, $\partial/\partial r^i$ is the same as the $i$th standard basis vector, so we can regard this as

$$\left(\frac{\dd{\gamma}^1}{\dd{r}},\ldots, \frac{\dd{\gamma}^m}{\dd{r}}\right)$$

This is the same as the usual derivative

$$\gamma'(t)=\lim_{h\rightarrow 0}\frac{\gamma(t+h)-\gamma(t)}{h}$$

so in Euclidean space, our notions of tangent vector and velocity vector agree with the (already familiar) velocity vector of a curve.

Now let $F:M\rightarrow N$ be a $C^\infty$ function between two manifolds $M,N$, and consider a $C^\infty$ function $\gamma:(a,b)\rightarrow M$. The differential of $F\circ\gamma$ at $t$ is

$$\dd{(F\circ\gamma)_t}=\dd{F_{\gamma(t)}}\circ \dd{\gamma_t}$$

and therefore

$$\dd{(F\circ\gamma)_t}\left(\frac{d}{\dd{r}}\bigg\vert_t\right)=(\dd{F_{\gamma(t)}}\circ \dd{\gamma_t})\left(\frac{d}{\dd{r}}\bigg\vert_t\right)=\dd{F_{\gamma(t)}}(\gamma'(t))$$

The left-hand side is the velocity vector at time $t$ of the $C^\infty$ curve $F\circ\gamma$ in $N$, so we can write this equation as

$$(F\circ\gamma)'(t)=\dd{F_{\gamma(t)}}(\gamma'(t))$$

With a slight change of viewpoint, this tells us how to compute the value $\dd{F_p}(v)$ of the differential of a given $C^\infty$ function $F:M\rightarrow N$ at any $v\in T_pM$. We choose any curve $\gamma$ whose velocity vector at $p$ is $v$[^2] and find the velocity vector of $F\circ\gamma$ at time $t$. That is, the following holds.

::: Proposition 3
Let $M,N$ be manifolds and $F:M\rightarrow N$ a $C^\infty$ function. For any $v\in T_pM$, if a $C^\infty$ curve $\gamma:(a,b)\rightarrow M$ satisfies $\gamma(0)=p$ and $\gamma'(0)=v$, then

$$\dd{F_p}(v)=(F\circ\gamma)'(0)$$
:::

## Tangent Spaces of Vector Spaces

In [§Examples of Differentiable Manifolds, ⁋Example 2](/en/math/manifolds/examples_of_manifolds#ex2){: data-lid="bxjdg" }, we saw that any $m$-dimensional $\mathbb{R}$-vector space $V$ carries an $m$-dimensional manifold structure. For any point $x\in V$, the tangent space $T_xV$ at $x$ has the same dimension as the manifold $V$, so $\dim T_xV=m$. Therefore we must have $V\cong T_xV$. 

This essentially comes from the fact that, in Euclidean space, the standard basis vectors of $\mathbb{R}^m$ are the same as the basis vectors

$$\frac{\partial}{\partial r^1}\bigg\vert_x,\cdots,\frac{\partial}{\partial r^m}\bigg\vert_x$$

of $T_x\mathbb{R}^m$. In fact, this isomorphism does not depend on the choice of basis, because it sends each $v\in V$ to the directional derivative defined by

$$D_v\vert_x: f\mapsto \lim_{t\rightarrow 0}\frac{f(x+tv)-f(x)}{t}$$

::: Proposition 4
Let $V$ be an $m$-dimensional $\mathbb{R}$-vector space equipped with its manifold structure. For any point $x\in V$, there exists an isomorphism $V\cong T_xV$ that does not depend on the choice of basis. Moreover, if $V,W$ are two $\mathbb{R}$-vector spaces and $L:V\rightarrow W$ is a linear map, then the following diagram commutes.

{% diagram Math/Manifolds/Examples_of_Differentials-1.svg width="9.42em" alt="tangent_space_of_vector_space" %}
:::
::: Proof
For the first part, we use the directional derivative

$$(D_v\vert_x)f=\lim_{t\rightarrow 0}\frac{f(x+tv)-f(x)}{t}$$

introduced above. Under the correspondence $v\mapsto D_v\vert_x$, the image of $v+w$ is given by

$$\begin{aligned}(D_{v+w}\vert_x)f&=\lim_{t\rightarrow 0}\frac{f(x+t(v+w))-f(x)}{t}\\
&=\lim_{t\rightarrow 0}\left(\frac{f((x+tw)+tv)-f(x+tw)}{t}+\frac{f(x+tw)-f(x)}{t}\right)\\
&=(D_v\vert_x)f+(D_w\vert_x)f
\end{aligned}$$

and similarly the image of $\alpha v$ by

$$(D_{\alpha v}\vert_x)f=\lim_{t\rightarrow 0}\frac{f(x+t\alpha v)-f(x)}{t}=\alpha\lim_{t\rightarrow 0}\frac{f(x+t\alpha v)-f(x)}{\alpha t}=\alpha(D_v\vert_x)f$$

Therefore $v\mapsto D_v\vert_x$ is linear. 

To see that it is injective, take $f$ to be each of $x^1,\ldots, x^m$. Since the two vector spaces have the same dimension, it must be an isomorphism. This gives the isomorphism $V\cong T_xV$. 

We now show the second part. Along $V\rightarrow W\rightarrow T_{L(x)}W$, any $v\in V$ is sent as

$$v\mapsto L(v)\mapsto D_{L(v)}\vert_{L(x)}$$

Along $V\rightarrow T_xV\rightarrow T_{L(x)}W$, the first map $V\rightarrow T_xV$ gives

$$v\mapsto D_v\vert_x$$

and then [Proposition 3](#prop3){: data-lid="j3yl9" }, applied to $\gamma(t)=x+tv$, gives

$$\dd{L_x}(D_v\vert_x)=(L\circ \gamma)'(0)$$

Since

$$(L\circ\gamma)(t)=L(x+tv)=L(x)+tL(v)$$

we have, for any $f$,

$$(L\circ\gamma)'(0)f=\lim_{t\rightarrow 0}\frac{f(L(x)+tL(v))-f(L(x))}{t}=(D_{L(v)}\vert_{L(x)})f$$

Therefore the diagram commutes.
:::

The isomorphism $V\cong T_xV$ constructed in this proposition does not depend on the choice of basis. If we are given a basis $e_1,\ldots, e_m$ of $V$ and its dual basis $r^1,\ldots, r^m$, however, one can verify that it is the same as

$$\sum a_ie_i\leftrightarrow\sum a_i\frac{\partial}{\partial r^i}\bigg\vert_x$$

::: Example 5
The collection $\Mat_n(\mathbb{R})$ of $n\times n$ matrices is an $n^2$-dimensional $\mathbb{R}$-vector space. Therefore the tangent space at any point of $\Mat_n(\mathbb{R})$ is the same as $\Mat_n(\mathbb{R})$. 

In particular, consider the open submanifold $\GL(n;\mathbb{R})$ of $\Mat_n(\mathbb{R})$. The tangent space at any element of $\GL(n;\mathbb{R})$ is the same as the tangent space at that element viewed as an element of $\Mat_n(\mathbb{R})$, and is therefore equal to $\Mat_n(\mathbb{R})$. 
:::

## Tangent covector

Let $M$ be a manifold and $f:M\rightarrow\mathbb{R}$ a $C^\infty$ function. At every point $p\in M$ we have the differential $\dd{f_p}:T_pM\rightarrow T_{f(p)}\mathbb{R}$. By [Proposition 4](#prop4){: data-lid="sjvhv" }, there is an isomorphism between the 1-dimensional $\mathbb{R}$-vector space $\mathbb{R}$ and its tangent space $T_{f(p)}\mathbb{R}$. Via

$$T_pM\overset{\dd{f_p}}{\rightarrow}T_{f(p)}\mathbb{R}\overset{\sim}{\rightarrow}\mathbb{R}$$

we can thus view $\dd{f_p}$ as an element of $(T_pM)^\ast$.

::: Definition 6
Let $M$ be a manifold and $p\in M$ a point. The dual space $(T_pM)^\ast$ of the $\mathbb{R}$-vector space $T_pM$ is called the *cotangent space* and is written simply as $T_p^\ast M$. The elements of $T_p^\ast M$ are called *tangent covectors*, or simply *covectors*.
:::

In these terms, any $C^\infty$ function $f:M\rightarrow\mathbb{R}$ determines a tangent covector.

Since $T_p^\ast M$ is the dual space of $T_pM$, and $T_pM$ is a finite-dimensional $\mathbb{R}$-vector space, each basis of $T_pM$ defines a *dual basis* of $T_p^\ast M$. 

Let $(U,\varphi)$ be a coordinate system containing $p$, and write $\varphi=(x^i)_{i=1}^m$. Then the $m$ tangent vectors

$$\frac{\partial}{\partial x^1}\bigg\vert_p,\cdots\frac{\partial}{\partial x^m}\bigg\vert_p$$

form a basis of $T_pM$. For the moment, we denote their dual basis by $\xi^i \vert_p$. That is, $\xi^i \vert_p$ is the linear map from $T_pM$ to $\mathbb{R}$ uniquely determined by

$$(\xi^i \vert_p)\left(\frac{\partial}{\partial x^j}\bigg\vert_p\right)=\delta_{ij}\tag{1}$$

where $\delta_{ij}$ denotes the Kronecker delta. 

::: Proposition 7
In the situation above, $\xi^i\vert_p=\dd{x}^i\vert_p$. That is, the dual basis $(\xi^i \vert_p)$ arising from the coordinate system $(U,\varphi)$ consists of the differentials at $p$ of the coordinate functions $x^i$.
:::
::: Proof
It suffices to show that the $\dd{x}^i$ satisfy equation (1). By definition, we have

$$\dd{x}^i\vert_p\left(\frac{\partial}{\partial x^j}\bigg\vert_p\right)=\frac{\partial}{\partial x^j}\bigg\vert_p x^i=\delta_{ij}$$
:::

This proof looks more natural if we recall [§Cotangent Space, ⁋Lemma 1](/en/math/manifolds/cotangent_space#lem1){: data-lid="urxro" }, which we proved when we first introduced the tangent space. The first equality is the definition of the differential $\dd{x}^i\vert_p$, but through

$$T_p^\ast M\cong (\mathfrak{m}_p/\mathfrak{m}_p^2)^{\ast\ast}\cong\mathfrak{m}_p/\mathfrak{m}^2_p$$

it is at the same time the natural identification of the finite-dimensional $\mathbb{R}$-vector space $\mathfrak{m}_p/\mathfrak{m}^2_p$ with its double dual.

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---

[^1]: More precisely, we must take equivalence classes, identifying curves that have the same velocity vector at $p$.
[^2]: By [Proposition 2](#prop2){: data-lid="ywv6h" }, at least one such curve exists.
