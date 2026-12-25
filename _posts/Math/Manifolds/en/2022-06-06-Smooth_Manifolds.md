---
title: "Smooth Manifolds"
description: "We define differentiable structures on a topological manifold in terms of compatible coordinate charts and use them to introduce smooth manifolds. We then look at the Urysohn lemma and smooth partitions of unity."
excerpt: "Definition of smooth manifolds, partitions of unity, and the Urysohn lemma"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/smooth_manifolds
sidebar: 
    nav: "manifolds-en"

date: 2022-06-06
weight: 1
translated_at: 2026-06-01T04:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Topological manifolds were defined in our posts on topology. This series is about differentiable manifolds, and smooth manifolds in particular.

## Notation

Since we will often work with $m$-dimensional coordinate systems, we fix the following notation. We write $r^i$ for the $i$-th projection $\pr_i$ on $\mathbb{R}^m$. Similarly, for any set $X$ and any function $f:X\rightarrow\mathbb{R}^m$, the $i$-th *component function* of $f$ is defined by $f^i=r^i\circ f$.

Now let $f$ be a function from $\mathbb{R}^m$ to $\mathbb{R}$. We define the partial derivative of $f$ with respect to the $i$-th variable by

$$\frac{\partial}{\partial r^i}\bigg\vert_t f=\frac{\partial f}{\partial r^i}\bigg\vert_t=\lim_{h\rightarrow 0}\frac{f(t^1,\ldots, t^{i-1}, t^i+h, t^{i+1},\ldots, t^m)-f(t^1,\ldots, t^m)}{h}$$

As in this formula, we follow **[Lee]** and write $x^i$ instead of $x_i$ for the $i$-th component.

If each component function can be differentiated $k$ times and the resulting functions are continuous, we say that $f$ is $C^k$. For example, a function $f:\mathbb{R}^2\rightarrow\mathbb{R}$ is $C^2$ if the partial derivatives

$$\frac{\partial^2 f}{\partial x^2},\quad\frac{\partial^2 f}{\partial x\partial y},\quad\frac{\partial^2 f}{\partial y\partial x},\quad\frac{\partial^2 f}{\partial y^2}$$

all exist and are continuous. If $f$ is $C^k$ for every natural number $k$, we say that it is $C^\infty$.

## Differentiable Manifolds

Unlike a general topological space, a topological manifold $M$ locally resembles $\mathbb{R}^n$, so the notion of differentiation on $\mathbb{R}^n$ can be carried over to it. This is possible because differentiability is essentially a local property.

::: Definition 1
Let $M$ be a topological manifold. For $0\leq k\leq\infty$, two coordinate charts $(U,\varphi)$ and $(V,\psi)$ are *$C^k$-compatible* if both *transition maps*

$$\psi\circ\varphi^{-1}:\varphi(U\cap V)\rightarrow\psi(U\cap V),\qquad\varphi\circ\psi^{-1}:\psi(U\cap V)\rightarrow\varphi(U\cap V)$$

are $C^k$. If a collection of $C^k$-compatible charts $\mathcal{A}=\{(U_\lambda, \varphi_\lambda)\}_{\lambda\in\Lambda}$ satisfies $M=\bigcup U_\lambda$, then $\mathcal{A}$ is called a *$C^k$-atlas*.

A $C^k$-atlas on $M$ that is maximal with respect to inclusion is called a *$C^k$-differentiable structure*, and $M$ equipped with such a structure is called a *$C^k$-differentiable manifold*. In particular, when $k=\infty$, $M$ is called a *smooth differentiable manifold*, or more simply a *differentiable manifold*.
:::

{% diagram Math/Manifolds/Smooth_Manifolds-1.svg width="33.89em" alt="transition_map" %}

The definition insists on a *maximal* atlas because two atlases that are not maximal may well give essentially the same differentiable structure. For example, $\mathbb{R}$ has the $C^\infty$-atlas

$$\mathcal{A}=\{(\mathbb{R}, \id_\mathbb{R})\}$$

but it also has the atlas

$$\mathcal{A}'=\{((-\infty, 1), \id_{(-\infty, 1)}), ((-1, \infty),\id_{(-1,\infty)})\}$$

However, by [Proposition 3](#prop3){: data-lid="umryd" } any atlas is contained in a unique maximal atlas, so this difference is not an essential one.

In mathematics, to understand an object it suffices to know the functions defined on it. From now on, every manifold is assumed to be a smooth differentiable manifold.

::: Definition 2
Let $M$ be a manifold and $p\in M$ a point. A function $f$ defined on some open neighborhood $W$ of $p$ is said to be $C^\infty$ at $p$ if there is a coordinate chart $(U,\varphi)$ in the differentiable structure of $M$, with $p\in U$, such that the function $f\circ\varphi^{-1}:\varphi(U\cap W)\rightarrow \mathbb{R}$ is $C^\infty$ at the point $\varphi(p)$.
:::

Let $(V,\psi)$ be another coordinate chart defined on an open neighborhood of $p$. If $f\circ\varphi^{-1}$ could be $C^\infty$ at $\varphi(p)$ while $f\circ\psi^{-1}$ failed to be $C^\infty$ at $\psi(p)$, this would not be a good definition. However, on $\psi(U\cap V\cap W)$ we have

$$f\circ\psi^{-1}=(f\circ\varphi^{-1})\circ(\varphi\circ\psi^{-1})$$

so $f\circ\psi^{-1}$ is $C^\infty$ at $\psi(p)$. A similar argument proves the following.

::: Proposition 3
Let $\mathcal{A}$ be a $C^k$-atlas on a topological manifold $M$. Then there is a unique maximal $C^k$-atlas containing $\mathcal{A}$. Therefore every $C^k$-atlas $\mathcal{A}$ defines a unique $C^k$-differentiable structure on $M$. 
:::

::: Proof
Define $\mathcal{A}'$ by

$$\mathcal{A}'=\{(V,\psi)\mid\psi\circ\varphi_\lambda^{-1}, \varphi_\lambda\circ\psi^{-1}\text{ are $C^k$ for all $\varphi_\lambda\in\mathcal{A}$}\}$$

Then $\mathcal{A}'$ contains $\mathcal{A}$, so its coordinate charts cover $M$. Moreover, if $(V,\psi)$ and $(V',\psi')$ are elements of $\mathcal{A}'$ and $V\cap V'\neq\emptyset$, then the transition map

$$\psi'\circ\psi^{-1}:\psi(V\cap V')\rightarrow\psi'(V\cap V')$$

is $C^k$. To see this, take any $q\in V\cap V'$ and choose $(U,\varphi)\in\mathcal{A}$ with $q\in U$. Then on $\psi(U\cap V\cap V')$ we have

$$\psi'\circ\psi^{-1}=(\psi'\circ\varphi^{-1})\circ(\varphi\circ\psi^{-1})$$

so $\psi'\circ\psi^{-1}$ is $C^k$ at the point $\psi(q)$. Since $q$ was arbitrary, $\psi'\circ\psi^{-1}$ is $C^k$. Exchanging the roles of $(V,\psi)$ and $(V',\psi')$ shows that the transition map in the opposite direction is also $C^k$.

By definition $\mathcal{A}'$ is a maximal $C^k$-atlas, and its uniqueness is easily checked. 
:::

::: Example 4
Consider the two atlases

$$\mathcal{A}_1=\{(\mathbb{R},\id_\mathbb{R})\},\qquad \mathcal{A}_2=\{(\mathbb{R}, x\mapsto x^3)\}$$

on the set of real numbers $\mathbb{R}$. Each consists of a single chart, so both are trivially $C^\infty$, and by [Proposition 3](#prop3){: data-lid="sa09h" } each is contained in a differentiable structure. These two differentiable structures are not equal, because the charts $(\mathbb{R},\id_\mathbb{R})$ and $(\mathbb{R}, x\mapsto x^3)$ are not $C^\infty$-compatible. (The function $x\mapsto x^3$ is $C^\infty$, but its inverse $x\mapsto x^{1/3}$ is not.)
:::

Although the two atlases in [Example 4](#ex4){: data-lid="zz7kp" } do not give the *same* differentiable structure, the differentiable structures they give are *diffeomorphic* to each other. 

## Smooth partition of unity

We have shown that continuous partitions of unity exist on any topological manifold ([\[Topology\] §Paracompact Spaces and Partitions of Unity, ⁋Theorem 11](/en/math/topology/paracompact_spaces#thm11){: data-lid="89v4f" }), but they are of little help on differentiable manifolds. For example, multiplying a $C^\infty$ function by the functions of a partition of unity that is merely continuous immediately destroys some of its differentiability.

We therefore need to construct smooth partitions of unity, and for this it suffices to prove the following lemma.

::: Lemma 5 ($C^\infty$ Urysohn lemma)
Let $a'<a<b<b'$ be real numbers. Then there exists a $C^\infty$ function $\psi:\mathbb{R}\rightarrow[0,1]$ that is equal to $1$ on $[a,b]$ and to $0$ outside $(a',b')$.
:::

::: Proof
Without loss of generality, we may assume that $a'=-2,a=-1,b=1,b'=2$. First define a function $f$ by

$$f(t)=\begin{cases}e^{-1/t}&t>0\\0&t\leq 0\end{cases}$$

Then $f$ is non-negative and $C^\infty$. Now define

$$g(t)=\frac{f(t)}{f(t)+f(1-t)}$$

The denominator $f(t)+f(1-t)$ never vanishes, since $f(1-t)>0$ for $t\leq 0$, $f(t)>0$ for $t\geq 1$, and both terms are positive for $0<t<1$. Therefore $g$ is $C^\infty$. It is also non-negative and never exceeds 1, and it is identically 1 for $t\geq 1$ and identically 0 for $t\leq 0$. Hence it suffices to define $\psi$ by

$$\psi(t)=g(t+2)g(2-t)$$

{% diagram Math/Manifolds/Smooth_Manifolds-2.svg width="35.92em" alt="bump_function" %}
:::

Using this $C^\infty$ Urysohn lemma in place of the general Urysohn lemma, we can construct smooth partitions of unity on a differentiable manifold.

---

**References**

**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012  
**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013

---
