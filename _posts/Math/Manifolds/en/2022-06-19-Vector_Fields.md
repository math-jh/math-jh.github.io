---
title: "Vector Fields"
description: "We define sections of vector bundles and, in particular, vector fields as sections of the tangent bundle, and give equivalent conditions for the smoothness of a vector field in terms of coordinate systems and functions."
excerpt: "Vector fields and their smoothness, local frames, and integral flows"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/vector_fields
sidebar: 
    nav: "manifolds-en"

date: 2022-06-19
weight: 11
translated_at: 2026-06-01T08:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-20T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Vector Fields

We defined vector bundles in the previous post partly for later use, but more immediately because we need them to define vector fields.

::: Definition 1
For any vector bundle $\pi:E\rightarrow M$, a map $\sigma:M\rightarrow E$ satisfying $\pi\circ\sigma=\id_M$ is called a *section* of $E\rightarrow M$. 
:::

This definition merely says that $\sigma$ is a function taking each point $p$ to an element of $E_p$. Since $E$ is itself a manifold, any section $\sigma:M\rightarrow E$ is a map between two manifolds, so it makes sense to ask whether $\sigma$ is smooth. We denote the collection of smooth sections of $E\rightarrow M$ by $\Gamma(E)$. 

In particular, a section $X$ of the tangent bundle $\pi:TM\rightarrow M$ is called a *vector field*, and its value at a point $p$ is often written $X_p$. Since $X_p\in T_pM$, the real number $X_p(f)$ is well-defined for any function $f$ defined near $p$. If $f$ is defined on an open set $U$, we write $X(f)$ for the function $U\rightarrow\mathbb{R}$ sending $p\in U$ to $X_p(f)$.

::: Proposition 2
Let $X$ be a vector field on a manifold $M$. The following are equivalent.

1. $X$ is $C^\infty$.
2. For any coordinate system $(U,\varphi)$ with $\varphi=(x^i)_{i=1}^m$, the functions $a^i:U\rightarrow\mathbb{R}$ defined by
    
    $$(X\vert_U)_p=\sum_{i=1}^m a^i(p)\frac{\partial}{\partial x^i}\bigg\vert_p$$

    are all $C^\infty$ on $U$. 
3. For any open set $V\subseteq M$ and any $C^\infty$ function $f:V\rightarrow\mathbb{R}$, the function $X(f)$ is also $C^\infty$.
:::
::: Proof
First, if $X$ is $C^\infty$, then clearly so is $X\vert_U$. The $\dd{x}^i$, regarded as functions on $TM$, are component functions of the coordinate system $\tilde{\varphi}:\pi^{-1}(U)\rightarrow\mathbb{R}^{2m}$, so they too are $C^\infty$. Therefore the composition

$$a^i(p)=\dd{x}^i\left(\sum_{j=1}^m a^j(p)\frac{\partial}{\partial x^j}\bigg\vert_p\right),\qquad\text{that is,}\quad a^i=\dd{x}^i\circ(X\vert_U)$$

is clearly $C^\infty$ as well. 

Next, assume condition 2. We must show that $X(f)$ is $C^\infty$ at every $p\in V$, and for this it suffices to work in a suitable coordinate system $(U,\varphi)$ containing $p$ with $U\subseteq V$. By condition 2,

$$(X\vert_U)_pf=\sum_{i=1}^m a^i(p)\frac{\partial f}{\partial x^i}(p)$$

and the right-hand side is a $C^\infty$ function on $U$, so $X(f)$ is $C^\infty$.

Finally, we show that condition 3 implies condition 1. To show that $X:M\rightarrow TM$ is $C^\infty$, it suffices to show that $X\circ\varphi^{-1}$ is a $C^\infty$ map from $\varphi(U)$ to $TM$ for any coordinate system $(U,\varphi)$. In terms of the coordinate system on $TM$, this in turn amounts to showing that the functions

$$x^i\circ\pi\circ (X\vert_U),\quad \dd{x}^i\circ(X\vert_U)$$

are $C^\infty$. A direct computation gives

$$x^i\circ\pi\circ (X\vert_U)=x^i\circ\id_U=x^i,\qquad \dd{x}^i\circ(X\vert_U)=X(x^i)$$

so they are all $C^\infty$.
:::

We denote the collection of $C^\infty$ vector fields on $M$ by $\mathfrak{X}(M)$, and from now on assume that all vector fields are $C^\infty$. Using a partition of unity, we can arrange for a vector field defined only on an open set $U$ of $M$ to agree, on a sufficiently small neighborhood of each point $p\in U$, with a vector field defined on all of $M$. ([§Tangent Space, ⁋footnote 1](/en/math/manifolds/tangent_space#fn:1){: data-lid="h3g4f" })

By [§Tangent Space, ⁋Definition 3](/en/math/manifolds/tangent_space#def3), a vector field $X\in\mathfrak{X}(M)$ defines an $\mathbb{R}$-linear map $C^\infty(M)\rightarrow C^\infty(M)$ satisfying the Leibniz rule

$$X(fg)=fX(g)+gX(f)$$

that is, a *derivation* of $C^\infty(M)$. Conversely, given a derivation $D$, the value $D(f)(p)$ depends only on the values of $f$ near $p$, so setting $X_p(f)=D(f)(p)$ yields a vector field $X$. Thus there is a natural isomorphism between the set $\mathfrak{X}(M)$ of vector fields and the set of derivations of $C^\infty(M)$, and we will therefore identify the two without further comment.

## Local frame

The sum of two elements $X,Y$ of $\mathfrak{X}(M)$ is well-defined by

$$(X+Y)_p=X_p+Y_p$$

If we also define, for any real number $\alpha\in\mathbb{R}$,

$$(\alpha X)_p=\alpha\cdot X_p$$

then $\alpha X$ is again an element of $\mathfrak{X}(M)$, so $\mathfrak{X}(M)$ is an $\mathbb{R}$-vector space. As an $\mathbb{R}$-vector space, however, $\mathfrak{X}(M)$ is far too large.

::: Example 3
Let $M=\mathbb{R}$, with the manifold structure given by the single chart $(\mathbb{R},\id)$. At each point $p$, the tangent space $T_pM$ is the 1-dimensional vector space spanned by $d/\dd{x}\vert_p$, and thus the map

$$X:M\rightarrow TM;\qquad p\mapsto \frac{d}{\dd{x}}\bigg\vert_p$$

is an element of $\mathfrak{X}(M)$. But for any $C^\infty$ function $f:\mathbb{R}\rightarrow\mathbb{R}$,

$$fX:M\rightarrow TM;\qquad p\mapsto f(p)\frac{d}{\dd{x}}\bigg\vert_p$$

also belongs to $\mathfrak{X}(M)$ ([Proposition 2](#prop2){: data-lid="6qzn8" }), and unless $f$ is constant, $fX$ is not a constant multiple of $X$. Moreover, since $C^\infty(M)$ is an infinite-dimensional vector space over $\mathbb{R}$, so is $\mathfrak{X}(M)$.
:::

In situations like this, $\mathfrak{X}(M)$ is relatively easy to handle if we view it as a $C^\infty(M)$-module.

In the example above, $\mathfrak{X}(M)$ was generated by the vector field $d/\dd{x}$. In general, however, $C^\infty(M)$ is not a field, so a $C^\infty(M)$-module may well fail to have a basis. For example, the well-known [hairy ball theorem](https://en.wikipedia.org/wiki/Hairy_ball_theorem) says that any continuous vector field on the unit sphere $S^2$ in 3-dimensional space must be $0$ at some point.

{% interactive Math/Manifolds/Vector_Fields-1 width="15.19em" alt="Hairy_ball" %}

Suppose that two vector fields $X_1,X_2$ on the $2$-manifold $M=S^2$ generate $\mathfrak{X}(M)$ as a $C^\infty(M)$-module. By the hairy ball theorem, $X_1(p)=0$ for some $p\in S^2$. Then $T_pM$ must be spanned by $\{0,X_2(p)\}$, contradicting the fact that $T_pM$ is 2-dimensional. Therefore $\mathfrak{X}(M)$ cannot be generated by two vector fields $\{X_1,X_2\}$.

On the other hand, for a sufficiently small open set $U$, the collection $\mathfrak{X}(U)$ of vector fields on $U$ is a $C^\infty(U)$-module generated by $m$ vector fields. Indeed, if $U$ is small enough, the tangent bundle $\pi: TM\rightarrow M$ has a local trivialization $h:U\times\mathbb{R}^m\rightarrow\pi^{-1}(U)$, and the vector fields $X_1,\ldots, X_m$ defined by

$$X_1(p)=h(p, e_1),\quad X_2(p)=h(p,e_2),\quad\ldots,\quad X_m(p)=h(p,e_m)\tag{1}$$

generate $\mathfrak{X}(U)$.

::: Definition 4
Let $M$ be a manifold with $\dim M=m$.

- Vector fields $X_1,\ldots, X_k$ are *linearly independent* on a subset $A$ of $M$ if for each $p\in A$, the vectors $X_1(p),\ldots, X_k(p)$ in $T_pM$ are linearly independent.
- Vector fields $X_1,\ldots, X_k$ *span* the tangent bundle $TM$ on a subset $A$ of $M$ if for each $p\in A$, the vectors $X_1(p),\ldots, X_k(p)$ span $T_pM$.
- If linearly independent vector fields $X_1,\ldots, X_k$ defined on an open set $U\subseteq M$ span the tangent bundle on $U$, they are called a *local frame* of $M$.
- If we can take $U=M$ in the previous definition, these vector fields are called a *global frame* of $M$.
:::

The discussion above thus shows that a parallelizable manifold has a global frame. Conversely, if a manifold $M$ has a global frame $X_1,\ldots, X_m$, then the map $TM\rightarrow M\times\mathbb{R}^m$ defined by

$$(p,a_1X_1(p)+\cdots+a_mX_m(p))\mapsto (p,a_1e_1+\cdots+a_me_m)$$

shows that $M$ is parallelizable.


## Integral flow

::: Definition 5
A $C^\infty$ curve $\sigma$ in a manifold $M$ is an *integral flow* of $X\in\mathfrak{X}(M)$ if $\sigma'(t)=X(\sigma(t))$ for all $t$.
:::

The following theorem follows easily from the theory of ordinary differential equations, but we omit the proof, as it lies outside our interests. From item 4 onward, the statement also uses some notation that needs further explanation.

::: Theorem 6
Let $M$ be a manifold and $X\in\mathfrak{X}(M)$. For any $p\in M$, there exist constants $a(p), b(p)$ (possibly $\pm\infty$) and a $C^\infty$ curve $\phi_p: \bigl(a(p),b(p)\bigr)\rightarrow M$ satisfying the following conditions. 

1. $0\in \bigl(a(p),b(p)\bigr)$, $\phi_p(0)=p$.
2. $\phi_p$ is an integral flow of $X$.
3. If $\mu:(c,d)\rightarrow M$ is a $C^\infty$ map satisfying the two conditions above, then $(c,d)\subseteq \bigl(a(p),b(p)\bigr)$, and $\mu$ is the restriction of $\phi_p$ to $(c,d)$.
4. For each $p\in M$, there exist an open neighborhood $V$ and a positive number $\epsilon$ such that $(t,p)\mapsto \phi^{t}(p):=\phi_p(t)$ is well-defined and is a $C^\infty$ map from $(-\epsilon,\epsilon)\times V$ to $M$.
5. For any $t$, the set $\mathcal{D}_t=\left\{p\in M\mid t\in\bigl(a(p),b(p)\bigr)\right\}$ is open.
6. $\bigcup_{t>0}\mathcal{D}_t=M$.
7. $\phi^{t}:\mathcal{D}_t\rightarrow\mathcal{D}_{-t}$ is a diffeomorphism, and its inverse is $\phi^{-t}$.
8. The domain of $\phi^s\circ \phi^t$ is contained in $\mathcal{D}_{s+t}$, and when $s$ and $t$ have the same sign, it is exactly $\mathcal{D}_{s+t}$. On this domain, $\phi^s\circ \phi^t=\phi^{t+s}$.
:::

Although we omit the proof, it is essential to understand completely what this theorem means. 

First, items 1 through 3 show that to each $p\in M$ there corresponds one maximal integral flow, unique up to the choice of the time parameter $t$. 

To understand the rest of the theorem, we need to explain the notation further. The function $\phi^{t}(p)$ in item 4 is defined by 

$$\phi^{t}(p)=\phi_p(t)$$

where the initial value at time $0$ is fixed as $\phi_p(0)=p$. We denote the domain of $\phi^{t}$ by  

$$\mathcal{D}_t=\left\{p\in M\mid t\in\bigl(a(p),b(p)\bigr)\right\}$$

That is, $\phi^{t}$ can be thought of as the function giving the position, after $t$ seconds, of a point that starts at $p$ at time $0$ and moves along the integral flow, and $\mathcal{D}_t$ is the set of points that can move along the integral flow for $t$ seconds in this way. 

Setting aside the technical items 4 and 5, we come to item 6, which is merely another way of stating the existence of integral flows. Item 7 shows that integral flows do not mix with one another. 

Item 8 is also somewhat technical. If $s$ and $t$ have different signs, say $s=-2$ and $t=1$, then the domain of $\phi^s\circ\phi^t$ is not simply $\mathcal{D}_{-1}$, but the set of those points of $\mathcal{D}_{-1}$ that can also move along $\phi_p$ for 1 second.


::: Definition 7
A vector field $X\in\mathfrak{X}(M)$ is *complete* if $\mathcal{D}_t=M$ for all $t$. In this case, the $\phi^t$ form a group under $\circ$, called the *one-parameter group* of $X$. 
:::

If $X$ is not complete, the domains of the $\phi^t$ cause the kind of trouble described above, and it is difficult to regard them as a group. A subtler case is when the vector field $X$ itself varies with time, but this does not concern us yet, so we pass over it.


---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
