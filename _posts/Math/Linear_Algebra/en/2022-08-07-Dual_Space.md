---
title: "Dual Space"
description: "We define dual spaces and dual bases, compare the dimensions of a space and its dual in the finite- and infinite-dimensional cases, and discuss the natural injective map into the double dual. We also look at bilinear maps and non-degenerate pairings."
excerpt: "Dual spaces, double duals, dual maps, and orthogonal complements"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/dual_space
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-05

weight: 19
translated_at: 2026-05-31T23:30:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-16T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Dual Basis

Let $V$ be a finite-dimensional $\mathbb{K}$-vector space. Taking $W=\mathbb{K}$ in [§Space of Linear Maps, ⁋Proposition 5](/en/math/linear_algebra/space_of_linear_maps#prop5){: data-lid="uyyak" }, we see that $V^\ast=\Hom(V,\mathbb{K})$ has the same dimension as $V$. More specifically, if $\mathcal{B}=\{x_1,\ldots, x_n\}$ is a basis of $V$ and $\xi^i$ is the linear map sending $x_i$ to 1 and every other $x_j$ to 0, then the collection

$$\mathcal{B}^\ast=\{\xi^1,\ldots, \xi^n\}$$

is a basis of $V^\ast$. We call this the *dual basis* of $\mathcal{B}$.

Even when $V$ is infinite-dimensional, the proof of [§Space of Linear Maps, ⁋Proposition 5](/en/math/linear_algebra/space_of_linear_maps#prop5){: data-lid="uwc13" } applies without modification to show that, for a basis $\mathcal{B}$, the set $\mathcal{B}^\ast$ defined as above is linearly independent. Hence $\dim V\leq\dim V^\ast$ always holds. However, if $V$ is infinite-dimensional, $\mathcal{B}^\ast$ is not a basis of $V^\ast$. To see this, it suffices to check that the linear extension of the function sending every element of $\mathcal{B}$ to $1$ is not a linear combination of elements of $\mathcal{B}^\ast$. In fact, in this case we always have $\dim V<\dim V^\ast$.

## Double Dual Space

When $V$ is finite-dimensional, $V$ and $V^\ast$ have the same dimension, and therefore the dual space $V^{\ast\ast}$ of $V^\ast$ is also a $\mathbb{K}$-vector space of the same dimension as $V^\ast$. We call it the *double dual* of $V$.

To show that $V$ and $V^\ast$ are isomorphic, we had to choose a specific basis. By contrast, we can construct an injective linear map from $V$ to $V^{\ast\ast}$ that *does not depend on the choice of basis*. Since $V$ and $V^{\ast\ast}$ have the same dimension, this injective linear map must be an isomorphism.

::: Definition 1
Let $U,V,W$ be $\mathbb{K}$-vector spaces. A function $f:U\times V\rightarrow W$ is called *bilinear* if

$$f(u_1+u_2,v)=f(u_1,v)+f(u_2,v),\qquad f(u,v_1+v_2)=f(u,v_1)+f(u,v_2),\qquad f(\alpha u,v)=\alpha f(u,v)=f(u,\alpha v)$$

for all $u,u_1,u_2\in U$, $v,v_1,v_2\in V$, and scalars $\alpha$.
:::

In other words, the function $f(u,-):V\rightarrow W$ is linear for every $u\in U$, and $f(-,v):U\rightarrow W$ is linear for every $v\in V$.

::: Definition 2
A *pairing* of two $\mathbb{K}$-vector spaces $V$ and $W$ is a bilinear map $(-,-):V\times W\rightarrow \mathbb{K}$. If for every nonzero $v\in V$ the linear map

$$(v,-): W\rightarrow \mathbb{K}$$

is not the zero function, we say that the pairing is *non-degenerate on the left*. Similarly, if for every nonzero $w\in W$ the map

$$(-,w):V\rightarrow \mathbb{K}$$

is not the zero function, we say that the pairing is *non-degenerate on the right*. A pairing that is non-degenerate on both the left and the right is simply called a *non-degenerate pairing*.
:::

The notation $(-,-)$ is the same as that for ordered pairs, which may cause some confusion, but we use it because it is convenient and the two are easy to tell apart from context.

For example, the dot product $(-,-):\mathbb{R}^n\times\mathbb{R}^n\rightarrow\mathbb{R}$ on $V=W=\mathbb{R}^n$ is a non-degenerate pairing. The identities

$$(v,w_1+w_2)=(v,w_1)+(v,w_2),\qquad (v_1+v_2,w)=(v_1,w)+(v_2,w),\qquad (\alpha v,w)=\alpha(v,w)=(v,\alpha w)$$

are obvious, so the dot product is a pairing. Moreover, $(v,v)=\lVert v\rVert^2\neq 0$ for any nonzero vector $v$, so the non-degeneracy condition is also satisfied.

When $V=W$, as here, a pairing is also called a *bilinear form*. The example we will use in this post is the following.

::: Example 3
Let $V$ be any $\mathbb{K}$-vector space and $V^\ast$ its dual space. If we define $(-,-):V\times V^\ast\rightarrow \mathbb{K}$ by

$$(v,f)=f(v)$$

then $(-,-)$ is a non-degenerate pairing. First, for fixed $v\in V$ and arbitrary $f,g\in V^\ast$,

$$(v,f+g)=(f+g)(v)=f(v)+g(v)=(v,f)+(v,g)$$

and for fixed $f\in V^\ast$ and arbitrary $v_1,v_2\in V$,

$$(v_1+v_2,f)=f(v_1+v_2)=f(v_1)+f(v_2)=(v_1,f)+(v_2,f)$$

Similarly, for any scalar $\alpha$,

$$(\alpha v,f)=f(\alpha v)=\alpha f(v)=(\alpha f)(v)=(v,\alpha f)$$

so $(-, -)$ is a pairing.

Furthermore, $(-,-)$ is non-degenerate. If $f\in V^\ast$ is not 0, then $f(v)\neq 0$ for some $v$, so $(-,-)$ is clearly non-degenerate on the right. Next, given any nonzero vector $v$, choose a basis $\mathcal{B}$ containing $v$ and construct the dual basis as above. The element $\xi$ of the dual basis corresponding to $v$ then satisfies $(v,\xi)=1$, so $(-,-)$ is also non-degenerate on the left.

Hence $(-,-)$ is a non-degenerate pairing. We call it the *canonical pairing*.
:::

::: Proposition 4
Let $(-,-):V\times W\rightarrow \mathbb{K}$ be a non-degenerate pairing of two $\mathbb{K}$-vector spaces $V,W$. Then the function $V\rightarrow W^\ast$ defined by

$$v\mapsto (v,-)$$

is an injective linear map. Similarly, the function $W\rightarrow V^\ast$ defined by

$$w\mapsto (-,w)$$

is also an injective linear map.
:::
::: Proof
These functions are linear because $(-,-)$ is linear in each component. Their injectivity is exactly the statement that $(-,-)$ is non-degenerate on the left and on the right.
:::

::: Corollary 5
If there is a non-degenerate pairing $(-,-):V\times W\rightarrow \mathbb{K}$ of two *finite-dimensional* $\mathbb{K}$-vector spaces $V,W$, then $V$ and $W$ are isomorphic.
:::
::: Proof
This is immediate from the two inequalities

$$\dim V\leq\dim W^\ast=\dim W,\qquad \dim W\leq\dim V^\ast=\dim V$$
:::

For this reason, a non-degenerate pairing between two finite-dimensional vector spaces is sometimes called a *perfect pairing*. In particular, applying this corollary to the canonical pairing of [Example 3](#ex3){: data-lid="df5k7" }, where $W=V^\ast$, we obtain an isomorphism from $V$ to $V^{\ast\ast}$. Explicitly, this function can be thought of in terms of the *evaluation map*

$$\ev_v:f\mapsto f(v)$$

defined for $f\in V^\ast$. The discussion above shows that the map $V\rightarrow V^{\ast\ast}$ defined by $v\mapsto \ev_v$ is an isomorphism.

## Dual Map

Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$. Then we can define a function $L^\ast:W^\ast\rightarrow V^\ast$ by

$$L^\ast(f)=f\circ L$$

As a diagram, this is the following.

{% diagram Math/Linear_Algebra/Dual_Space-1.svg width="5.95em" alt="dual_map" %}

Alternatively, in terms of the canonical pairing defined above, we can say that $L^\ast$ is defined by

$$(Lv, f)=(v,L^\ast f)\qquad\text{for all $v\in V$ and $f\in W^\ast$}\tag{1}$$

Of course, the $(-,-)$ on the left-hand side is the canonical pairing for $W$, and the $(-,-)$ on the right-hand side is the canonical pairing for $V$.

Now suppose in particular that $V,W$ are both finite-dimensional $\mathbb{K}$-vector spaces. Let $\mathcal{B}=\{x_1,\ldots, x_n\}$ be a basis of $V$ and $\mathcal{C}=\{y_1,\ldots, y_m\}$ a basis of $W$, with dual bases

$$\mathcal{B}^\ast=\{\xi^1,\ldots,\xi^n\},\qquad\mathcal{C}^\ast=\{\upsilon^1,\ldots,\upsilon^m\}$$

By [§Fundamental Theorem of Linear Algebra](/en/math/linear_algebra/ftla){: data-lid="6p4pa" }, every linear map can be represented by a matrix once bases are chosen, so we can write $L^\ast$ as a matrix with respect to the bases $\mathcal{C}^\ast$ and $\mathcal{B}^\ast$. Suppose that, with respect to the bases $\mathcal{B},\mathcal{C}$, $L$ is represented by the matrix

$$[L]_\mathcal{C}^\mathcal{B}=\begin{pmatrix}\alpha_{11}&\alpha_{12}&\cdots&\alpha_{1n}\\\alpha_{21}&\alpha_{22}&\cdots&\alpha_{2n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m1}&\alpha_{m2}&\cdots&\alpha_{mn}\end{pmatrix}$$

That is,

$$\begin{aligned}L(x_1)&=\alpha_{11}y_1+\alpha_{21}y_2+\cdots+\alpha_{m1}y_m\\L(x_2)&=\alpha_{12}y_1+\alpha_{22}y_2+\cdots+\alpha_{m2}y_m\\&\phantom{a}\vdots\\L(x_n)&=\alpha_{1n}y_1+\alpha_{2n}y_2+\cdots+\alpha_{mn}y_m\end{aligned}$$

To write $L^\ast$ as a matrix, it suffices to know where each element of $\mathcal{C}^\ast$ is sent. For any $\upsilon^k\in\mathcal{C}^\ast$, we have $L^\ast(\upsilon^k)=\upsilon^k\circ L$, and as an element of $V^\ast$ this function is a linear combination of the elements of $\mathcal{B}^\ast$. Write

$$\begin{aligned}L^\ast(\upsilon^1)&=\beta_{11}\xi^1+\beta_{21}\xi^2+\cdots+\beta_{n1}\xi^n\\L^\ast(\upsilon^2)&=\beta_{12}\xi^1+\beta_{22}\xi^2+\cdots+\beta_{n2}\xi^n\\&\phantom{a}\vdots\\L^\ast(\upsilon^m)&=\beta_{1m}\xi^1+\beta_{2m}\xi^2+\cdots+\beta_{nm}\xi^n\end{aligned}$$

To find the coefficients $\beta_{lk}$, we evaluate both sides of

$$L^\ast(\upsilon^k)=\beta_{1k}\xi^1+\cdots+\beta_{lk}\xi^l+\cdots+\beta_{nk}\xi^n$$

at $x_l$. The right-hand side gives $\beta_{lk}$, while the left-hand side is

$$L^\ast(\upsilon^k)(x_l)=\upsilon^k(L(x_l))=\upsilon^k(\alpha_{1l}y_1+\cdots+\alpha_{ml}y_m)=\alpha_{kl}$$

Thus $\beta_{lk}=\alpha_{kl}$, and the matrix representation of $L^\ast$ satisfies

$$[L^\ast]_{\mathcal{B}^\ast}^{\mathcal{C}^\ast}=\begin{pmatrix}\alpha_{11}&\alpha_{21}&\cdots&\alpha_{m1}\\\alpha_{12}&\alpha_{22}&\cdots&\alpha_{m2}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{1n}&\alpha_{2n}&\cdots&\alpha_{mn}\end{pmatrix}=\begin{pmatrix}\alpha_{11}&\alpha_{12}&\cdots&\alpha_{1n}\\\alpha_{21}&\alpha_{22}&\cdots&\alpha_{2n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m1}&\alpha_{m2}&\cdots&\alpha_{mn}\end{pmatrix}^t=\bigl([L]_\mathcal{C}^\mathcal{B}\bigr)^t$$

In other words, the transpose is nothing other than the matrix representing the dual map.

## Orthogonal Complement

We begin with the following proposition.

::: Proposition 6
Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$, and let $L^\ast:W^\ast\rightarrow V^\ast$ be its dual.

1. If $L$ is injective, then $L^\ast$ is surjective.
2. If $L$ is surjective, then $L^\ast$ is injective.
:::
::: Proof
Both claims are immediate from [§Space of Linear Maps, ⁋Corollary 2](/en/math/linear_algebra/space_of_linear_maps#cor2){: data-lid="tuwru" }.

1. If $L$ is injective, then there exists $R:W\rightarrow V$ such that $R\circ L=\id_V$. For any $f\in V^\ast$, the composition $f\circ R$ is then a function from $W$ to $\mathbb{K}$, i.e., an element of $W^\ast$, and satisfies

    $$L^\ast(f\circ R)=(f\circ R)\circ L=f\circ(R\circ L)=f\circ\id_V=f$$
    
    so $L^\ast$ is surjective.
2. If $L$ is surjective, then there exists $S:W\rightarrow V$ such that $L\circ S=\id_W$. Therefore, if $f\in W^\ast$ satisfies $L^\ast(f)=0$, then

    $$L^\ast(f)=f\circ L=0\implies 0=(f\circ L)\circ S=f\circ(L\circ S)=f\circ\id_W=f$$

    so $L^\ast$ is injective.
:::

This proposition suggests a relationship between $\ker L$ and $\im L^\ast$, and between $\im L$ and $\ker L^\ast$. To describe it, we make the following definition.

::: Definition 7
Let $V$ be a $\mathbb{K}$-vector space with the canonical pairing $(-,-)$, and let $S\subseteq V$ be an arbitrary subset. The set of all $f\in V^\ast$ satisfying $(v,f)=0$ for every $v\in S$ is called the *orthogonal complement* or *annihilator* of $S$, and is denoted by $S^\perp$.

Similarly, for an arbitrary subset $T\subseteq V^\ast$, the set of all $v\in V$ satisfying $(v,f)=0$ for every $f\in T$ is called the orthogonal complement of $T$ and is denoted by $T^\perp$.
:::

When $S$ or $T$ is a singleton, we also write $v^\perp$ or $f^\perp$.

For any $v\in V$, it is obvious from the bilinearity of $(-,-)$ that $v^\perp$ is a subspace of $V^\ast$. Using the equality

$$S^\perp=\bigcap_{v\in S}v^\perp$$

and [§Basis of a Vector Space, ⁋Lemma 3](/en/math/linear_algebra/basis#lem3){: data-lid="ymlyq" }, we see that $S^\perp$ is a subspace of $V^\ast$. Similarly, $T^\perp$ is a subspace of $V$ for any $T\subseteq V^\ast$.

::: Proposition 8
Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$, and let $L^\ast:W^\ast\rightarrow V^\ast$ be its dual. For any subspace $U\subseteq V$ with orthogonal complement $U^\perp$, we have

$$L(U)^\perp=(L^\ast)^{-1}(U^\perp)$$
:::
::: Proof
By equation (1), which defines the dual map $L^\ast$ via the canonical pairing, for any $\upsilon\in W^\ast$ we have

$$\upsilon\in L(U)^\perp\iff (L(u),\upsilon)=0\text{ for all $u\in U$}\iff (u, L^\ast(\upsilon))=0\text{ for all $u\in U$}\iff L^\ast(\upsilon)\in U^\perp$$
:::

::: Corollary 9
Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$, and let $L^\ast:W^\ast\rightarrow V^\ast$ be its dual. Then $(\im L)^\perp=\ker(L^\ast)$.
:::
::: Proof
Take $U=V$ in [Proposition 8](#prop8){: data-lid="xy9rh" }. Since the canonical pairing $(-,-)$ is non-degenerate, $U^\perp=\{0\}$, which gives the desired result.
:::

In [Proposition 8](#prop8){: data-lid="dbwpx" }, we could have started with $U\subseteq W^\ast$ instead of $U\subseteq V$. This gives the following proposition.

::: Proposition 10
Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$, and let $L^\ast:W^\ast\rightarrow V^\ast$ be its dual. For any subspace $U\subseteq W^\ast$ with orthogonal complement $U^\perp$, we have

$$\bigl(L^\ast(U)\bigr)^\perp=L^{-1}(U^\perp)$$
:::
::: Proof
This too is immediate from equation (1), since for any $x\in V$,

$$x\in \bigl(L^\ast(U)\bigr)^\perp\iff (x, L^\ast(\upsilon))=0\text{ for all $\upsilon\in U$}\iff (L(x),\upsilon)=0\text{ for all $\upsilon\in U$}\iff L(x)\in U^\perp$$
:::

::: Corollary 11
Let $L:V\rightarrow W$ be a linear map between two $\mathbb{K}$-vector spaces $V,W$, and let $L^\ast:W^\ast\rightarrow V^\ast$ be its dual. Then $\bigl(\im L^\ast\bigr)^\perp=\ker L$.
:::
::: Proof
Take $U=W^\ast$ in [Proposition 10](#prop10){: data-lid="jzl2f" }. Since the canonical pairing $(-,-)$ is non-degenerate, $U^\perp=\{0\}$, which gives the desired result.
:::

---

**References**

**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.  
**[Bou]** Bourbaki, N. *Algebra I*, Elements of Mathematics. Springer-Verlag Berlin, 1998.

---
