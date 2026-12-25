---
title: "Differentials"
description: "We define smooth functions between two differentiable manifolds and their differentials, prove that smooth functions are continuous, and look at examples. We also examine how they act on tangent spaces and describe differentials in terms of bases of tangent spaces."
excerpt: "The differential between two tangent spaces"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/differentials
sidebar: 
    nav: "manifolds-en"

date: 2022-06-15
weight: 5
translated_at: 2026-06-01T05:30:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
So far we have defined the tangent space $T_pM$ of a manifold $M$, shown that its dimension equals that of $M$, and found a natural basis of $T_pM$. In this post, we define functions between two manifolds and examine how they act on tangent spaces.

## Functions between Smooth Manifolds

::: Definition 1
Let $M,N$ be manifolds. A function $F:M\rightarrow N$ is said to be $C^\infty$ at a point $p\in M$ if there exist a coordinate system $(U,\varphi)$ containing $p$ and a coordinate system $(V,\psi)$ with $F(U)\subseteq V$ such that $\psi\circ F\circ\varphi^{-1}$ is $C^\infty$.

{% diagram Math/Manifolds/Differentials-1.svg width="33.76em" alt="smooth_map" %}

If $F$ is $C^\infty$ at every point, we simply call it a $C^\infty$ function.
:::

As with $C^\infty$ functions from a manifold to $\mathbb{R}$, one must show that this definition does not depend on the choice of coordinate systems. The argument is essentially the same as the one given after [§Smooth Manifolds, ⁋Definition 2](/en/math/manifolds/smooth_manifolds#def2){: data-lid="ppfgm" }, so we omit it.

::: Proposition 2
Let $M,N$ be manifolds. If $F:M\rightarrow N$ is $C^\infty$ at a point $p\in M$, then it is continuous at $p$.
:::
::: Proof
In the notation of [Definition 1](#def1){: data-lid="4inbc" }, the function $\psi\circ F\circ\varphi^{-1}:\varphi(U)\rightarrow\psi(V)$ between Euclidean spaces is $C^\infty$. It is therefore differentiable, and in particular continuous. Since $\varphi$ and $\psi$ are both homeomorphisms,

$$F=\psi^{-1}\circ(\psi\circ F\circ\varphi^{-1})\circ\varphi$$

is continuous as a composition of continuous functions.
:::


::: Example 3
The identity $\id_M:M\rightarrow M$ is clearly a $C^\infty$ function. More generally, if an open subset $U\subseteq M$ is given the open submanifold structure ([§Examples of Differentiable Manifolds, ⁋Definition 3](/en/math/manifolds/examples_of_manifolds#def3){: data-lid="83oiz" }), the inclusion map $U\hookrightarrow M$ is a $C^\infty$ function.
:::

::: Example 4
For any two manifolds $M,N$, the constant function sending every point $p\in M$ to a fixed point $q\in N$ is $C^\infty$.
:::

We have now defined our objects of study, manifolds, and the functions between them. The following proposition is not difficult to verify.

::: Proposition 5
Let $M,N,P$ be manifolds. If $F:M\rightarrow N$ and $G:N\rightarrow P$ are both $C^\infty$, then so is their composition $G\circ F$.
:::

It is then clear how isomorphisms between manifolds should be defined.

::: Definition 6
Let $M,N$ be manifolds. If there exist $C^\infty$ functions $F:M\rightarrow N$ and $G:N\rightarrow M$ such that $G\circ F=\id_M$ and $F\circ G=\id_N$, then $F$ and $G$ are each called a *diffeomorphism*, and $M$ and $N$ are said to be *diffeomorphic*.
:::

Thus manifolds and smooth functions form a category $\Man$.

::: remark Remark {#rmk}
The same topological manifold $M$ can carry differentiable structures that are diffeomorphic but not equal. Let $\mathcal{A}_1$, $\mathcal{A}_2$ be the differentiable structures defined by the single charts $(\mathbb{R},\id_\mathbb{R})$, $(\mathbb{R}, x\mapsto x^{3})$, respectively. Then $\mathcal{A}_1$ and $\mathcal{A}_2$ are different. ([§Smooth Manifolds, ⁋Example 4](/en/math/manifolds/smooth_manifolds#ex4){: data-lid="7fwon" })  
For convenience, we write $M_1$ for $(M,\mathcal{A}_1)$ and $M_2$ for $(M,\mathcal{A}_2)$, and let $\varphi=\id_\mathbb{R}$ and $\psi=(x\mapsto x^3)$. 

The two manifolds $M_1, M_2$ are diffeomorphic. Define a function $F$ from $M_1$ to $M_2$ by $x\mapsto x^{1/3}$, so that $F^{-1}$ is given by $y\mapsto y^3$. Then $F$ is $C^\infty$ by definition. Indeed, for any point $p\in M_1$, take the coordinate systems $(\mathbb{R},\varphi)$ on $M_1$ and $(\mathbb{R},\psi)$ on $M_2$. Clearly $p\in\mathbb{R}$ and $F(\mathbb{R})\subseteq\mathbb{R}$, and since

$$(\psi\circ F\circ \varphi^{-1})(t)=t$$

the function $\psi\circ F\circ\varphi^{-1}$ is $C^\infty$.  
The inverse $F^{-1}$ is also $C^\infty$. For any point $q\in M_2$, taking the same coordinate systems as above, we have $q\in\mathbb{R}$ and $F^{-1}(\mathbb{R})\subseteq\mathbb{R}$, as well as

$$(\varphi\circ F^{-1}\circ \psi^{-1})(s)=s$$
:::

## Differentials

A manifold is first of all a space on which we can differentiate. To understand a function between manifolds, we must therefore know how it transforms derivations, that is, elements of the tangent space. 

Let $F:M\rightarrow N$ be a $C^\infty$ function between two manifolds, and fix an arbitrary point $p\in M$. The formula

$$g\mapsto g\circ F$$

defines a function $F^\ast:\mathcal{C}_{N,F(p)}^\infty\rightarrow \mathcal{C}_{M,p}^\infty$ naturally induced by $F$. Moreover, for any $f,g\in \mathcal{C}_{N,F(p)}^\infty$ and any real number $\alpha\in\mathbb{R}$, we have

$$F^\ast(f+g)=(f+g)\circ F=f\circ F+g\circ F=F^\ast(f)+F^\ast(g),\quad F^\ast(\alpha f)=(\alpha f)\circ F=\alpha(f\circ F)=\alpha F^\ast(f)$$

so $F^\ast$ is a linear map between $\mathbb{R}$-vector spaces. 

Now $T_pM$ and $T_{F(p)}N$ consist of the linear maps from $\mathcal{C}^\infty_{M,p}$ and $\mathcal{C}^\infty_{N,F(p)}$ to $\mathbb{R}$ that satisfy the Leibniz rule, so they are subspaces of the dual spaces $(\mathcal{C}^\infty_{M,p})^\ast$ and $(\mathcal{C}^\infty_{N,F(p)})^\ast$, respectively. We can therefore consider the dual map $(F^\ast)^\ast:(\mathcal{C}^\infty_{M,p})^\ast\rightarrow(\mathcal{C}^\infty_{N,F(p)})^\ast$ of the linear map $F^\ast:\mathcal{C}^\infty_{N,F(p)}\rightarrow \mathcal{C}^\infty_{M,p}$ obtained above. 

{% diagram Math/Manifolds/Differentials-2.svg width="18.63em" alt="differential" %}

Explicitly, this map is defined for any linear map $L\in (\mathcal{C}^\infty_{M,p})^\ast$ by

$$(F^\ast)^\ast(L)=L\circ F^\ast$$

Restricting it to $T_pM$ gives the definition we want.

Before stating it, let us rephrase the discussion in terms of elements. The map $(F^\ast)^\ast\vert_{T_pM}$ sends any $v\in T_pM$ to $v\circ F^\ast\in (\mathcal{C}^\infty_{N,F(p)})^\ast$. As an element of $(\mathcal{C}^\infty_{N,F(p)})^\ast$, $v\circ F^\ast$ is determined by how it acts on each $g\in \mathcal{C}^\infty_{N,F(p)}$, and this action is given by

$$(v\circ F^\ast)(g)=v(F^\ast(g))=v(g\circ F)$$

Moreover, $v\circ F^\ast$ actually belongs to $T_{F(p)}N$, that is, it satisfies the Leibniz rule, since

$$\begin{aligned}(v\circ F^\ast)(fg)&=v(F^\ast(fg))=v((f\circ F)(g\circ F))\\
&=(f\circ F)(p)v(g\circ F)+(g\circ F)(p) v(f\circ F)\\
&=f(F(p))(v\circ F^\ast)(g)+g(F(p))(v\circ F^\ast)(f)\end{aligned}$$

We summarize this discussion as follows.

::: Definition 7
Let $F:M\rightarrow N$ be a $C^\infty$ function between two manifolds. For any $p\in M$, the *differential* $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$ of $F$ at $p$ is the linear map defined, for any $v\in T_pM$ and any $g\in \mathcal{C}^\infty_{N,F(p)}$, by

$$(\dd{F_p}(v))g=v(g\circ F)$$
:::

Several consequences are immediate from the definition. First, for $\id_M:M\rightarrow M$, $\dd{(\id_M)_p}$ is always the identity $\id_{T_pM}$ from $T_pM$ to $T_pM$. This is clear from the formula in [Definition 7](#def7){: data-lid="esjrg" }. Also, for manifolds $M,N,P$ and $C^\infty$ functions $F:M\rightarrow N$ and $G:N\rightarrow P$, we have

$$\dd{(G\circ F)_p}=(\dd{G_{F(p)}})\circ (\dd{F_p})$$

This follows from the fact that the pullback used to define the differential is compatible with composition, or by substituting $G\circ F$ directly into the formula in [Definition 7](#def7){: data-lid="rpk1o" }. It implies, among other things, that if $F$ is a diffeomorphism, then $\dd{F_p}$ is always an isomorphism of vector spaces.

However, there are many $C^\infty$ functions whose differentials are isomorphisms but which are not diffeomorphisms.

::: Proposition 8
Let $U$ be an open submanifold of a manifold $M$. Then the inclusion map $\iota:U\hookrightarrow M$ induces an isomorphism between tangent spaces at every $p\in U$. That is, $\dd{\iota_p}$ is always an isomorphism.
:::
::: Proof
Since germs are determined on arbitrarily small neighborhoods of a point, the map $\iota^\ast:\mathcal{C}^\infty_{M,\iota(p)}\rightarrow\mathcal{C}^\infty_{U,p}$ given by restriction is an isomorphism of $\mathbb{R}$-algebras. Its dual is therefore also an isomorphism, and it preserves the Leibniz rule in both directions, so $\dd{\iota_p}:T_pU\rightarrow T_{\iota(p)}M$ is an isomorphism. In fact, there is no harm in regarding the two vector spaces as the same from the outset.
:::

## Bases of Tangent Spaces and Differentials

If we view $\mathbb{R}^m$ as an $m$-dimensional manifold, tangent vectors as we have defined them are exactly the same thing as direction vectors in $\mathbb{R}^m$. In this case, for any $p\in\mathbb{R}^m$, the $m$ standard vectors of $\mathbb{R}^m$ based at $p$ define directional derivatives in their respective directions, which we agreed to write as

$$\frac{\partial}{\partial r^1}\bigg\vert_p,\cdots,\frac{\partial}{\partial r^m}\bigg\vert_p$$

For a general manifold, we chose a coordinate system $(U,\varphi)$ containing $p\in M$ and used the component functions $x^1,\ldots, x^m$ of $\varphi$ to express tangent vectors in terms of

$$\frac{\partial}{\partial x^1}\bigg\vert_p,\cdots,\frac{\partial}{\partial x^m}\bigg\vert_p$$

where, for any $f\in \mathcal{C}^\infty_{M,p}$,

$$\frac{\partial}{\partial x^i}\bigg\vert_pf=\frac{\partial}{\partial r^i}\bigg\vert_{\varphi(p)} (f\circ\varphi^{-1})$$

Looking at this formula again with [Definition 7](#def7){: data-lid="42cgj" } in mind, we see that it has the same form as the differential of $\varphi^{-1}:\varphi(U)\rightarrow U$.[^1] That is, this basis of the tangent space is nothing but the image of the $m$ basis vectors of the tangent space $T_{\varphi(p)}\mathbb{R}^m$ of $\mathbb{R}^m$ under the differential $\dd{\varphi}^{-1}_{\varphi(p)}$.

In terms of linear algebra, let $\mathcal{B}$ be the standard basis of $\mathbb{R}^m$ and let $\mathcal{C}$ be the basis of $T_pM$ consisting of the $\partial/\partial x^i$. Then the matrix representation of the linear map $\dd{\varphi}^{-1}_{\varphi(p)}$ from $(T_{\varphi(p)}\mathbb{R}^m, \mathcal{B})$ to $(T_pM, \mathcal{C})$ is precisely the identity matrix.

More generally, let $M,N$ be manifolds of dimensions $m,n$ respectively, and let $F:M\rightarrow N$ be any $C^\infty$ function. For a fixed $p\in M$, there exist a coordinate system $(U,\varphi)$ containing $p$ and a coordinate system $(V,\psi)$ containing $F(U)$ such that $\psi\circ F\circ\varphi^{-1}$ is $C^\infty$. Write $\varphi=(x^i)_{i=1}^{m}$ and $\psi=(y^j)_{j=1}^n$. As before, bases of the tangent spaces $T_pM$ and $T_{F(p)}N$ are given respectively by

$$\frac{\partial}{\partial x^1}\bigg\vert_p,\cdots,\frac{\partial}{\partial x^m}\bigg\vert_p,\quad\text{and}\quad\frac{\partial}{\partial y^1}\bigg\vert_{F(p)},\cdots\frac{\partial}{\partial y^n}\bigg\vert_{F(p)}$$

Let us now write $\dd{F_p}$ as a matrix with respect to these bases. To do this, we express the image of each $\partial/\partial x^i$ under $\dd{F_p}$ as a linear combination of the $\partial/\partial y^j$. That is, we need to find the coefficients $a_{ji}$ in

$$\dd{F_p}\left(\frac{\partial}{\partial x^i}\bigg\vert_p\right)=a_{1i}\frac{\partial}{\partial y^1}\bigg\vert_{F(p)}+\cdots+a_{ni}\frac{\partial}{\partial y^n}\bigg\vert_{F(p)}$$

Let $\mathfrak{n}$ be the maximal ideal of $\mathcal{C}^\infty_{N,F(p)}$. As we saw in [§Cotangent Space, ⁋Definition 3](/en/math/manifolds/cotangent_space#def3){: data-lid="6g66l" }, the $\partial/\partial y^j$ are the dual basis of the elements $y^j+\mathfrak{n}^2$ of $\mathfrak{n}/\mathfrak{n}^2$, so it suffices to apply both sides to the function $y^j$.[^2] In

$$\dd{F_p}\left(\frac{\partial}{\partial x^i}\bigg\vert_p\right)y^j=a_{1i}\frac{\partial}{\partial y^1}\bigg\vert_{F(p)}y^j+\cdots+a_{ji}\frac{\partial}{\partial y^j}\bigg\vert_{F(p)}y^j+\cdots+a_{ni}\frac{\partial}{\partial y^n}\bigg\vert_{F(p)}y^j$$

only $a_{ji}$ remains on the right-hand side, by the definition of the dual basis, so

$$\dd{F_p}\left(\frac{\partial}{\partial x^i}\bigg\vert_p\right)y^j=a_{ji}$$

It follows that the matrix representation of $\dd{F_p}$ with respect to the two bases $\partial/\partial x^i$, $\partial/\partial y^j$ is

$$\begin{pmatrix}\partial(y^1\circ F)/\partial x^1&\partial(y^1\circ F)/\partial x^2&\cdots&\partial(y^1\circ F)/\partial x^m\\\partial(y^2\circ F)/\partial x^1&\partial(y^2\circ F)/\partial x^2&\cdots&\partial(y^2\circ F)/\partial x^m\\\vdots&\vdots&\ddots&\vdots\\\partial(y^n\circ F)/\partial x^1&\partial(y^n\circ F)/\partial x^2&\cdots&\partial(y^n\circ F)/\partial x^m\end{pmatrix}$$

This is nothing but the Jacobian of the function $\psi\circ F\circ\varphi^{-1}$ between Euclidean spaces.

In particular, if $M=N$ and $F=\id_M$ but we choose different coordinate systems $(U, \varphi)$ and $(V,\psi)$, we get the Jacobian matrix of the transition map $\psi\circ\varphi^{-1}$.


---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---

[^1]: This requires $\varphi^{-1}$ to be $C^\infty$, of course. But the differentiable structure on $U$ was carried over from $\varphi(U)$ in the first place, so $\varphi^{-1}$ is even a diffeomorphism.
[^2]: For convenience, we assume that $\psi(F(p))=0$.
