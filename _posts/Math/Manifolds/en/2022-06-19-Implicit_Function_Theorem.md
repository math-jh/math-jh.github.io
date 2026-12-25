---
title: "Implicit Function Theorem"
description: "We extend the implicit function theorem to differentiable manifolds. We show that immersed submanifolds are locally embedded and derive the submersion level set theorem."
excerpt: "The implicit function theorem on differentiable manifolds and its consequences"

categories: [Math / Manifolds]
permalink: /en/math/manifolds/implicit_function_theorem
sidebar: 
    nav: "manifolds-en"

date: 2022-06-19
weight: 9
translated_at: 2026-09-06T07:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-20T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We begin with a definition.

::: Definition 1
Let $M$ be a manifold and $(U,\varphi)$ a coordinate system, with $\varphi=(x^i)_{i=1}^m$, and let $0\leq k\leq m$. For $p\in \varphi(U)$, consider the set

$$S=\{q\in U\mid x^i(q)=r^i(p), k+1\leq i\leq m\}$$

The manifold obtained by giving $S$ the subspace topology and the coordinate system $(S, (x^j\vert_S)_{j=1}^k)$ is called a *slice* of $(U,\varphi)$.
:::

::: Lemma 2
Let $F:M\rightarrow N$ be an immersion between two manifolds. Then for each $p\in M$, there exist a coordinate system $(V,\varphi)$ containing $F(p)$ and an open neighborhood $U$ of $p$ such that $F\vert_U$ is injective and $F(U)$ is a slice of $(V,\varphi)$.
:::
::: Proof
Let $\dim M=k$ and $\dim N=n$. Choose a coordinate system $(V_0,\psi)$, $\psi=(y^i)_{i=1}^n$, containing $F(p)$. Since $\dd{F_p}$ is injective, some subset of $\{y^i\circ F\}$ forms a coordinate system of $M$ near $p$, by [§Submanifolds and the Inverse Function Theorem, ⁋Corollary 10](/en/math/manifolds/submanifolds#cor10){: data-lid="nmpu0" }. After reordering the coordinates, we may assume that the $x^j=y^j\circ F$ ($j=1,\ldots,k$) form a coordinate system $(U_1,x)$, $x=(x^j)_{j=1}^k$, on an open neighborhood $U_1$ of $p$. Shrinking $U_1$ if necessary, we may also assume that $F(U_1)\subseteq V_0$.

First, $F\vert_{U_1}$ is injective. Indeed, if $q,q'\in U_1$ satisfy $F(q)=F(q')$, then $x^j(q)=y^j(F(q))=y^j(F(q'))=x^j(q')$ for each $j\leq k$, and $x$ is injective on $U_1$.

Now let us express $F$ in coordinates on $U_1$. Since $y^j\circ F=x^j$ for $j\leq k$, the first $k$ components of $\psi\circ F\circ x^{-1}:x(U_1) \rightarrow \mathbb{R}^n$ form the identity. Hence there exist $C^\infty$ functions $h^i:x(U_1) \rightarrow \mathbb{R}$ ($i=k+1,\ldots,n$) such that for every $q\in U_1$,

$$\psi(F(q))=\bigl(x^1(q),\ldots,x^k(q),h^{k+1}(x(q)),\ldots,h^n(x(q))\bigr)$$

That is, in $\psi$-coordinates, $F(U_1)$ is the graph of the function $h=(h^{k+1},\ldots,h^n)$.

Consider the open subset

$$V'=\left\{q'\in V_0\mid (y^1(q'),\ldots,y^k(q'))\in x(U_1)\right\}$$

of $V_0$. Then $F(p)\in V'$. On $V'$, define new functions by

$$w^j=y^j\quad (j=1,\ldots,k),\qquad w^i=y^i-h^i(y^1,\ldots,y^k)\quad (i=k+1,\ldots,n)$$

Then at the point $F(p)$,

$$\dd{w}^j=\dd{y}^j\quad(j\leq k),\qquad \dd{w}^i=\dd{y}^i-\sum_{j=1}^k\frac{\partial h^i}{\partial y^j}\dd{y}^j\quad(i>k)$$

so the $\dd{w}^i$ are obtained from the basis $\dd{y}^i$ by a triangular transformation whose diagonal entries are all $1$, and are therefore linearly independent. Hence, by [§Submanifolds and the Inverse Function Theorem, ⁋Corollary 6](/en/math/manifolds/submanifolds#cor6){: data-lid="33231" }, $\varphi=(w^1,\ldots,w^n)$ is a coordinate system on some open neighborhood $V\subseteq V'$ of $F(p)$.

Finally, let $U=U_1\cap F^{-1}(V)$. For any $q\in U$ and $i>k$, we have

$$w^i(F(q))=y^i(F(q))-h^i(x(q))=h^i(x(q))-h^i(x(q))=0$$

Conversely, suppose that $q'\in V$ satisfies $w^i(q')=0$ for all $i>k$. Set $b=(y^1(q'),\ldots,y^k(q'))$. Then $b\in x(U_1)$, and the $\psi$-coordinates $(b,h(b))$ of the point $F(x^{-1}(b))$ coincide with the $\psi$-coordinates of $q'$, so $q'=F(x^{-1}(b))$. In particular, since $q'\in V$, we have $x^{-1}(b)\in U_1\cap F^{-1}(V)=U$, that is, $q'\in F(U)$. Altogether,

$$F(U)=\left\{q'\in V\mid \text{$w^i(q')=w^i(F(p))=0$ for $i=k+1,\ldots,n$}\right\}$$

so $F(U)$ is a slice of $(V,\varphi)$.
:::

Note carefully that in this lemma it is $F(U)$, for an open set $U$ of $M$, that is a slice of $(V,\varphi)$. For example, $F(M)\cap V$ need not be a slice in general, even when $F$ is a submanifold.

{% diagram Math/Manifolds/Implicit_Function_Theorem-1.svg width="13.62em" alt="counterexample" %}

If $F$ is an embedding, however, we can choose $(V,\varphi)$ so that $F(M)\cap V$ is a slice of $V$. From this point of view, the lemma can be summarized roughly as follows:

> An immersed submanifold is locally embedded.

## Implicit Function Theorem and Its Consequences

We are now ready to extend the implicit function theorem to differentiable manifolds.

::: Theorem 3 (Implicit Function Theorem)
Let $U\subseteq\mathbb{R}^{m-n}\times\mathbb{R}^n$ be an open subset. To tell them apart, write $s^1,\ldots, s^{m-n}$ for the coordinates of $\mathbb{R}^{m-n}$ and $r^1,\ldots, r^n$ for the coordinates of $\mathbb{R}^n$. Let $f:U\rightarrow\mathbb{R}^n$ be $C^\infty$, and suppose that $f(s_0,r_0)=0$ for some point $(s_0,r_0)\in U$. If, in the Jacobian matrix at $(s_0,r_0)$,

$$\begin{pmatrix}\partial f^1/\partial s^1&\partial f^1/\partial s^2&\cdots&\partial f^1/\partial s^{m-n}&\partial f^1/\partial r^1&\partial f^1/\partial r^2&\cdots&\partial f^1/\partial r^n\\\partial f^2/\partial s^1&\partial f^2/\partial s^2&\cdots&\partial f^2/\partial s^{m-n}&\partial f^2/\partial r^1&\partial f^2/\partial r^2&\cdots&\partial f^2/\partial r^n\\ \vdots&\vdots&\ddots&\vdots&\vdots&\vdots&\ddots&\vdots\\\partial f^n/\partial s^1&\partial f^n/\partial s^2&\cdots&\partial f^n/\partial s^{m-n}&\partial f^n/\partial r^1&\partial f^n/\partial r^2&\cdots&\partial f^n/\partial r^n\end{pmatrix}$$

the $n\times n$ submatrix

$$\begin{pmatrix}\partial f^1/\partial r^1&\partial f^1/\partial r^2&\cdots&\partial f^1/\partial r^n\\\partial f^2/\partial r^1&\partial f^2/\partial r^2&\cdots&\partial f^2/\partial r^n\\\vdots&\vdots&\ddots&\vdots\\\partial f^n/\partial r^1&\partial f^n/\partial r^2&\cdots&\partial f^n/\partial r^n\end{pmatrix}$$

is nonsingular, then there exist an open neighborhood $V$ of $s_0$, an open neighborhood $W$ of $r_0$, and a $C^\infty$ function $g:V\rightarrow W$ such that $V\times W\subseteq U$ and, for each $(p,q)\in V\times W$,

$$f(p,q)=0\iff q=g(p)$$
:::

For instance, the upper half of the circle $x^2+y^2=1$ can be written as the graph of the function $y=\sqrt{1-x^2}$.

{% diagram Math/Manifolds/Implicit_Function_Theorem-2.svg width="15.01em" alt="upper_semicircle" %}

The implicit function theorem guarantees that near any point of the circle, the circle can be written in this way as a graph, with one coordinate a function of the other.

::: Corollary 4 (Submersion level set theorem)
Let $F:M\rightarrow N$ be $C^\infty$, fix $q\in F(M)$, and let $P=F^{-1}(q)$. If $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$ is surjective for every $p\in P$, then there exists a unique manifold structure on $P$ for which the canonical injection $\iota:P\hookrightarrow M$ is a submanifold.

Moreover, in this case $\iota$ is an embedding, and the codimension $\dim M-\dim P$ of $P$ is equal to $\dim N$.
:::
::: Proof
Let $\dim M=m$ and $\dim N=n$. Fix an arbitrary $p\in P$, and choose a coordinate system $(Y,\psi)$, $\psi=(y^j)_{j=1}^n$, containing $q=F(p)$ such that $\psi(q)=0$. Since $\dd{F_p}$ is surjective, by [§Submanifolds and the Inverse Function Theorem, ⁋Corollary 9](/en/math/manifolds/submanifolds#cor9){: data-lid="fmsff" } there exist functions $x^{n+1},\ldots,x^m$ such that

$$x^1=y^1\circ F,\quad\ldots,\quad x^n=y^n\circ F,\qquad x^{n+1},\quad\ldots,\quad x^m$$

form a coordinate system on an open neighborhood $W$ of $p$. Shrinking $W$ if necessary, we may assume that $F(W)\subseteq Y$. Since $\psi$ is injective, a point $w\in W$ satisfies $F(w)=q$ if and only if $y^j(F(w))=0$ for all $j\leq n$, and therefore

$$P\cap W=\left\{w\in W\mid x^1(w)=\cdots=x^n(w)=0\right\}$$

That is, after reordering the coordinates, $P\cap W$ is a slice of the coordinate system $(W,(x^i)_{i=1}^m)$.

Now give $P$ the subspace topology of $M$, and equip each slice obtained above with the function

$$\varphi_p=(x^{n+1},\ldots,x^m)\big\vert_{P\cap W}$$

Since $x=(x^i)_{i=1}^m$ is a homeomorphism from $W$ to the open set $x(W)\subseteq\mathbb{R}^m$, $\varphi_p$ is a homeomorphism from $P\cap W$ to the open set $\{a\in\mathbb{R}^{m-n}\mid (0,a)\in x(W)\}$. Moreover, the transition map between two charts $(P\cap W,\varphi_p)$, $(P\cap W',\varphi_{p'})$ is

$$\varphi_{p'}\circ\varphi_p^{-1}:a\mapsto \bigl(\text{the last $m-n$ components of $x'\circ x^{-1}(0,a)$}\bigr)$$

This is $C^\infty$, because it is obtained by composition and restriction from the $C^\infty$ transition maps between two coordinate systems of $M$. Since $P$ is Hausdorff and second countable as a subspace of $M$, these charts make $P$ into an $(m-n)$-dimensional manifold.

With respect to this structure, $\iota:P\hookrightarrow M$ has the form $a\mapsto(0,a)$ in coordinates, so it is $C^\infty$ and $\dd{\iota}$ is injective at every point. That is, $\iota$ is an injective immersion and hence a submanifold. Since we gave $P$ the subspace topology from the start, it is also an embedding. Counting dimensions, the codimension of $P$ is $\dim M-\dim P=m-(m-n)=n=\dim N$.

Finally, the uniqueness of this manifold structure follows from [§Uniqueness of Submanifolds, ⁋Proposition 5](/en/math/manifolds/uniqueness_of_submanifold#prop5){: data-lid="dwve6" }. With the subspace topology, $(P,\iota)$ has a differentiable structure making it a submanifold of $M$, so this is the unique manifold structure making $(P,\iota)$ a submanifold of $M$.
:::

The following corollary requires only that $\dd{F_p}$ have constant rank, not that it be surjective, so it can be used even when the previous corollary does not apply.

::: Corollary 5 (Constant-rank level set theorem)
Let $F:M\rightarrow N$ be $C^\infty$, and suppose that $\dd{F_p}:T_pM\rightarrow T_{F(p)}N$ has the same rank $r$ at every point $p\in M$. Fix $q\in F(M)$ and let $P=F^{-1}(q)$. Then there exists a unique manifold structure on $P$ for which the canonical injection $\iota:P\hookrightarrow M$ is a submanifold.

Moreover, in this case $\iota$ is an embedding, and the codimension $\dim M-\dim P$ of $P$ is equal to $r$.
:::

These theorems can be used to show that particular subsets of a given manifold $M$ are embedded submanifolds. A typical argument runs as follows.

::: Example 6
Consider the function

$$f(x)=\lvert x\rvert^2=\sum_{i=1}^{n+1} r^i(x)^2$$

from $\mathbb{R}^{n+1}$ to $\mathbb{R}$. For any point $x\in \mathbb{R}^{n+1}$ and any $v\in T_x\mathbb{R}^{n+1}$, we have

$$\dd{f_x}(v)=v(f)=\sum v^i\frac{\partial f}{\partial r^i}\bigg\vert_{x}=2\sum r^i(x) v^i$$

so if $x$ is not the origin, we can make $\dd{f_x}(v)$ take any real value by adjusting $v$. That is, $\dd{f_x}$ is surjective everywhere except at the origin, so there exists a unique manifold structure on $f^{-1}(1)$ making it a submanifold of $\mathbb{R}^{n+1}$. By uniqueness, this structure coincides with the manifold structure given to $S^n$, and again by [Corollary 4](#cor4){: data-lid="zeyal" }, it is an embedded submanifold of $\mathbb{R}^{n+1}$.
:::

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  
**[Lee]** John M. Lee. *Introduction to Smooth Manifolds*, Graduate texts in mathematics, Springer, 2012

---
