---
title: "Bilinear Forms"
description: "We review the dual space of a finite-dimensional vector space, define bilinear forms, and look at symmetric and alternating forms. We then cover non-degenerate bilinear forms, the four fundamental subspaces, orthogonal bases, and the Gram matrix."
excerpt: "Dual spaces and non-degenerate bilinear forms, the four fundamental subspaces, orthogonal bases, and the Gram matrix"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/bilinear_form
sidebar: 
    nav: "linear_algebra-en"


date: 2022-09-28

weight: 20
translated_at: 2026-09-25T07:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-17T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined the dual space $V^\ast$ of a vector space $V$, and saw that if $V$ is finite-dimensional, then $V$ is isomorphic to $V^{\ast\ast}$, the dual space of $V^\ast$. The key fact was that a non-degenerate pairing $\langle -,-\rangle:V\times W \rightarrow \mathbb{K}$ defines injective linear maps from $V$ to $W^\ast$ and from $W$ to $V^\ast$. We applied this fact to the canonical pairing

$$\langle -,-\rangle:V\times V^\ast\rightarrow \mathbb{K};\quad (v,f)\mapsto f(v)$$

and compared dimensions to conclude that $V$ and $V^{\ast\ast}$ are isomorphic. The resulting map $V\rightarrow V^{\ast\ast}$ can be described without choosing a basis of $V$.

At the beginning of the previous post, we also noted that $V$ and $V^\ast$ have the same dimension. Unlike the natural isomorphism $V\rightarrow V^{\ast\ast}$ above, however, an isomorphism between these had to be defined by choosing a specific basis $\{x_1,\ldots, x_n\}$, taking its dual basis $\{\xi^1,\ldots, \xi^n\}$, and setting $x_i\mapsto \xi^i$.

## Bilinear Forms

We now focus on the case where $V=W$.

::: Definition 1
A pairing $\langle -,-\rangle:V\times W\rightarrow \mathbb{K}$ with $W=V$ is called a *bilinear form* on $V$. We say that $\langle -,-\rangle$ is a *non-degenerate bilinear form* if $\langle-,-\rangle$ is non-degenerate as a pairing.
:::

Suppose that a bilinear form is given on $V$. By the same argument as above, we obtain linear maps

$$v\mapsto \langle v,-\rangle,\qquad v\mapsto \langle -,v\rangle$$

from $V$ to $V^\ast$. In general, these two need not be the same, but we can make the following definition.

::: Definition 2
A bilinear form $\langle-,-\rangle:V\times V\rightarrow \mathbb{K}$ is said to be *symmetric* if

$$\langle v,w\rangle=\langle w,v\rangle$$

for all $v,w\in V$. It is said to be *alternating* if

$$\langle v,w\rangle=-\langle w,v\rangle$$

for all $v,w\in V$.
:::

## Non-degenerate Bilinear Forms

Let $V$ be a finite-dimensional $\mathbb{K}$-vector space, and consider the canonical pairing $\langle-,-\rangle:V\times V^\ast\rightarrow \mathbb{K}$ mentioned earlier. If $V$ is equipped with a non-degenerate pairing $\langle -,-\rangle:V\times V\rightarrow \mathbb{K}$, then by [§Dual Space, ⁋Proposition 4](/en/math/linear_algebra/dual_space#prop4){: data-lid="73s9i" } and $\dim V=\dim V^\ast$, $\langle -,-\rangle$ defines an isomorphism

$$V\rightarrow V^\ast;\qquad v\mapsto \langle -,v\rangle\tag{1}$$

The isomorphism in equation (1) can be restated as follows.

::: Corollary 3
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space equipped with a non-degenerate bilinear form $\langle -,-\rangle$. For each $f\in V^\ast$, there exists a unique $w\in V$ such that

$$f(v)=\langle v,w\rangle\qquad\text{for all $v\in V$}$$
:::

In particular, this lets us carry the notion of orthogonal complement from the previous post over to $V$, as follows.

::: Definition 4
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space equipped with a non-degenerate bilinear form $\langle -,-\rangle$. For any $v\in V$, the set of all $w\in V$ satisfying $\langle w,v\rangle=0$ is called the *orthogonal complement* of $v$, and is denoted by $v^\perp$. More generally, for any subset $S\subseteq V$, we define the orthogonal complement of $S$ to be the set

$$S^\perp=\bigcap_{v\in S}v^\perp$$
:::

By [Corollary 3](#cor3){: data-lid="xwfq2" }, a vector $v\in V$ uniquely determines an element $f\in V^\ast$. The definition above says that $w$ is regarded as orthogonal to $v$ if it belongs to the orthogonal complement of this $f$ in the sense of [§Dual Space, ⁋Definition 7](/en/math/linear_algebra/dual_space#def7){: data-lid="hvju7" }, and that the orthogonal complement of $v$ is the set of all such $w$. In this way, all the results of [§Dual Space](/en/math/linear_algebra/dual_space){: data-lid="qrjjp" } can be transferred to $V$. In the remainder of this post, we examine this process in detail.

For a general bilinear form, defining $v^\perp$ by $\langle w,v\rangle=0$ and defining it by $\langle v,w\rangle=0$ may give different results, so $W^\perp$ can depend on whether it is defined from the left or from the right. To avoid this, it is sensible to consider the following property.

::: Definition 5
A bilinear form $\langle-,-\rangle$ is said to be *reflexive* if $\langle v,w\rangle=0$ and $\langle w,v\rangle=0$ are equivalent for all $v,w\in V$.
:::

A symmetric form is obviously reflexive, but the converse does not hold. For instance, an alternating form is also reflexive, since

$$\langle v,w\rangle=-\langle w,v\rangle$$

Remarkably, these two kinds, the symmetric and the alternating forms, are the only reflexive forms.

::: Proposition 6
A bilinear form $\langle-,-\rangle$ on a finite-dimensional $\mathbb{K}$-vector space $V$ is reflexive if and only if it is symmetric or alternating.
:::

::: Proof
We have already seen one direction, so it suffices to assume that $\langle-,-\rangle$ is reflexive and prove the other. For any $u,v,w$, we have

$$\langle u,\langle u,w\rangle v-\langle u,v\rangle w\rangle=\langle u,w\rangle\langle u,v\rangle-\langle u,v\rangle\langle u,w\rangle=0$$

so $\langle\langle u,w\rangle v-\langle u,v\rangle w,u\rangle=0$ by reflexivity. Expanding this in the same way yields

$$\langle u,w\rangle\langle v,u\rangle=\langle u,v\rangle\langle w,u\rangle\tag{$\ast$}$$

for all $u,v,w$.

Now, if $\langle u,u\rangle=0$ for all $u$, then

$$0=\langle u+v,u+v\rangle=\langle u,v\rangle+\langle v,u\rangle$$

so $\langle-,-\rangle$ is alternating.

Otherwise, there exists $u_0$ with $\langle u_0,u_0\rangle\neq 0$, and setting $w=u=u_0$ in $(\ast)$ gives

$$\langle u_0,u_0\rangle\bigl(\langle v,u_0\rangle-\langle u_0,v\rangle\bigr)=0$$

so $\langle v,u_0\rangle=\langle u_0,v\rangle$ for all $v$. Setting $v=u_0$ in $(\ast)$ therefore yields

$$\langle u,u_0\rangle\bigl(\langle u,w\rangle-\langle w,u\rangle\bigr)=0$$

Here $u,w$ are arbitrary vectors, and there are two cases. If $\langle u,u_0\rangle\neq 0$, then immediately $\langle u,w\rangle=\langle w,u\rangle$. If $\langle u,u_0\rangle=0$, set $u'=u+u_0$. Then $\langle u', u_0\rangle=\langle u_0,u_0\rangle\neq 0$, and hence $\langle u', w\rangle=\langle w,u'\rangle$ for all $w$. Since we have already shown that $\langle u_0,w\rangle=\langle w,u_0\rangle$ for every vector $w$, the conclusion follows.
:::

Therefore, the forms for which the left and right orthogonal complements agree are precisely the symmetric forms and the alternating forms. From now on, we develop the results on subspaces for non-degenerate reflexive forms, which cover both cases; in particular, they apply verbatim to non-degenerate alternating forms. We add a few definitions.

::: Definition 7
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space equipped with a non-degenerate reflexive bilinear form. For a subspace $W\leq V$, we define the following.

1. The intersection $W\cap W^\perp$ is called the *radical* of $W$.
2. If the radical is $\{0\}$, $W$ is called *non-degenerate*.
3. If $W\subseteq W^\perp$, then the restriction of $\langle-,-\rangle$ to $W$ is identically $0$, and $W$ is said to be *isotropic*.
4. If $W^\perp\subseteq W$, $W$ is said to be *coisotropic*.
5. If $W=W^\perp$, $W$ is said to be *Lagrangian*.
:::

The radical of $W$ is the set of vectors in $W$ orthogonal to all of $W$, so $W$ is non-degenerate precisely when the restriction of $\langle-,-\rangle$ to $W$ is again non-degenerate.

::: Proposition 8
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space equipped with a non-degenerate reflexive bilinear form. For any subspace $W\leq V$, the following hold.

1. $\dim W+\dim W^\perp=\dim V$.
2. $(W^\perp)^\perp=W$.
3. The following are equivalent: $W$ is non-degenerate, $W^\perp$ is non-degenerate, and $V=W\oplus W^\perp$.
:::
::: Proof
The restriction $V^\ast\rightarrow W^\ast$, which is the dual of the inclusion map $W\hookrightarrow V$, is surjective. ([§Dual Space, ⁋Proposition 6](/en/math/linear_algebra/dual_space#prop6){: data-lid="oz8n9" }) Moreover, since $\langle-,-\rangle$ is non-degenerate, $v\mapsto\langle v,-\rangle$ is injective, and since the dimensions are equal, it defines an isomorphism $V\rightarrow V^\ast$. The composition

$$V\rightarrow W^\ast;\qquad v\mapsto\langle v,-\rangle\vert_W$$

of this isomorphism with the restriction above is therefore also surjective, and by definition its kernel is $W^\perp$. Hence $\dim W^\perp=\dim V-\dim W^\ast=\dim V-\dim W$ by [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="t06p5" }, which proves the first equality. For the second claim, reflexivity gives $W\subseteq(W^\perp)^\perp$, and applying the first equality twice yields

$$\dim(W^\perp)^\perp=\dim V-\dim W^\perp=\dim W$$

so the two spaces coincide.

Finally, combining [§Dimension of Vector Spaces, ⁋Example 8](/en/math/linear_algebra/dimension#ex8){: data-lid="rv0el" } with part 1, we have

$$\dim(W+W^\perp)=\dim W+\dim W^\perp-\dim(W\cap W^\perp)=\dim V-\dim(W\cap W^\perp)$$

Therefore the radical $W\cap W^\perp$ of $W$ is $\{0\}$ if and only if $W+W^\perp=V$, and in this case the sum is automatically direct by the dimension count, so $V=W\oplus W^\perp$. On the other hand, by the second claim, $W\cap W^\perp=W^\perp\cap(W^\perp)^\perp$ is also the radical of $W^\perp$, so $W$ is non-degenerate if and only if $W^\perp$ is.
:::

For a non-degenerate subspace, which satisfies the conditions above, the orthogonal complement defined in this way is canonically isomorphic to the quotient space.

::: Proposition 9
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space equipped with a non-degenerate reflexive bilinear form, and let $W\leq V$ be a non-degenerate subspace. Let $p:V\rightarrow V/W$ be the natural projection of [§Quotient Spaces, ⁋Definition 3](/en/math/linear_algebra/quotient_space#def3){: data-lid="azhkf" }. Then its restriction

$$p\vert_{W^\perp}:W^\perp\rightarrow V/W$$

to $W^\perp$ is an isomorphism.
:::
::: Proof
Since $W$ is non-degenerate, $V=W\oplus W^\perp$ by [Proposition 8](#prop8){: data-lid="xualb" }. The natural projection satisfies $\ker p=W$, so the kernel of $p\vert_{W^\perp}$ is $W^\perp\cap W=\{0\}$, and $p\vert_{W^\perp}$ is injective. Since $V=W+W^\perp$, any $v\in V$ can be written as $v=w+w'$ ($w\in W$, $w'\in W^\perp$), and then $p(w')=w'+W=v+W$, so $p\vert_{W^\perp}$ is also surjective. Therefore, $p\vert_{W^\perp}$ is an isomorphism.
:::

In other words, collapsing $W$ in the direct sum $V=W\oplus W^\perp$ makes $W^\perp$ an exact realization of the quotient $V/W$. The quotient space $V/W$ is a canonical object that can be defined without $\langle-,-\rangle$, whereas its realization $W^\perp$ inside $V$ depends on the form, and such a realization is impossible without the non-degeneracy in [Proposition 8](#prop8){: data-lid="cym0t" }. For example, if $W\neq\{0\}$ is isotropic, then $W\cap W^\perp\neq\{0\}$, so $p\vert_{W^\perp}$ fails to be injective.

## Four Fundamental Subspaces

Now suppose that two finite-dimensional $\mathbb{K}$-vector spaces $V,W$ are equipped with non-degenerate bilinear forms $\langle -,-\rangle_V$ and $\langle -,-\rangle_W$. In principle, the contents of this section can be developed for reflexive forms as well, but the results take a cleaner form, as in equation (2) below, when the forms are symmetric, so we assume this. For convenience, we write

$$\varphi_V:V^\ast\rightarrow V,\qquad \varphi_W:W^\ast\rightarrow W$$

for the inverses of the isomorphisms in equation (1) defined by these bilinear forms.

Given bases $\mathcal{B}=\{x_1,\ldots, x_n\}$ and $\mathcal{C}=\{y_1,\ldots, y_m\}$ of $V$ and $W$, respectively, the dual bases

$$\mathcal{B}^\ast=\{\xi^1,\ldots, \xi^n\},\qquad\mathcal{C}^\ast=\{\upsilon^1,\ldots,\upsilon^m\}$$

are well defined. Transferring these along $\varphi_V,\varphi_W$, we obtain the bases

$$\mathcal{B}'=\{\varphi_V(\xi^1),\ldots,\varphi_V(\xi^n)\},\qquad\mathcal{C}'=\{\varphi_W(\upsilon^1),\ldots,\varphi_W(\upsilon^m)\}$$

That is, these are the elements of $V,W$ defined by the equations

$$\langle x_i,\varphi_V(\xi^j)\rangle=\delta_{ij},\qquad\langle y_i,\varphi_W(\upsilon^j)\rangle=\delta_{ij}$$

Now, for any $L:V\rightarrow W$, write

$$\begin{aligned}L(x_1)&=\alpha_{11}y_1+\alpha_{21}y_2+\cdots+\alpha_{m1}y_m\\L(x_2)&=\alpha_{12}y_1+\alpha_{22}y_2+\cdots+\alpha_{m2}y_m\\&\phantom{a}\vdots\\L(x_n)&=\alpha_{1n}y_1+\alpha_{2n}y_2+\cdots+\alpha_{mn}y_m\end{aligned}$$

Using the identifications $\varphi$ above, we can view the dual map $L^\ast:W^\ast\rightarrow V^\ast$ as a map from $W$ to $V$, namely the map $L':W\rightarrow V$ defined by the following diagram.

{% diagram Math/Linear_Algebra/Bilinear_Form-1.svg width="8.38em" alt="identification" %}

One can check that the matrix representation of this linear map with respect to the two bases $\mathcal{C}'$ and $\mathcal{B}'$ is $[L']_{\mathcal{B}'}^{\mathcal{C}'}=\bigl([L]_\mathcal{C}^\mathcal{B}\bigr)^t$.

Moreover, the map $L':W\rightarrow V$ defined in this way satisfies

$$\langle Lv, w\rangle_W=\langle v,L'w\rangle_V\qquad\text{for all $v\in V$ and $w\in W$}\tag{2}$$

This can be verified by the computation

$$\langle Lv,w\rangle=(\varphi^{-1}_W(w))(Lv)=(\varphi^{-1}_W(w)\circ L)(v)=(L^\ast(\varphi^{-1}_W(w)))(v)=(\varphi^{-1}_V(v)\circ L')(w)=(\varphi^{-1}_V(v))(L'w)=\langle v,L'w\rangle$$

The map $L'$ satisfying equation (2) is called the *adjoint* of the linear map $L$, and by a slight abuse of notation we also write it as $L^\ast$.

The results of [§Dual Space, §§Orthogonal Complement](/en/math/linear_algebra/dual_space#orthogonal-complement){: data-lid="pbhto" } were all obtained from the relation $(Lv,f)=(v,L^\ast f)$ for the canonical pairing. Replacing this relation with equation (2) for the non-degenerate bilinear forms $\langle -,-\rangle$, we therefore obtain the following results.

::: Proposition 10
Let $V,W$ be two finite-dimensional $\mathbb{K}$-vector spaces equipped with symmetric non-degenerate bilinear forms, and let $L:V\rightarrow W$ be a linear map with adjoint $L^\ast:W\rightarrow V$. Then the following hold.

1. $L(U)^\perp=(L^\ast)^{-1}(U^\perp)$ for any subspace $U\subseteq V$.
2. $L^\ast(U)^\perp=L^{-1}(U^\perp)$ for any subspace $U\subseteq W$.
3. $(\im L)^\perp=\ker(L^\ast)$.
4. $(\im L^\ast)^\perp=\ker L$.
:::

In particular, the subspaces of $V$ and $W$ appearing in parts 3 and 4,

$$\ker L, \quad(\ker L)^\perp, \quad\im L,\quad(\im L)^\perp$$

are sometimes called the *four fundamental subspaces* determined by $L$. If $\ker L$ and $\im L$ are non-degenerate in the sense of [Definition 7](#def7){: data-lid="0zj3a" }, then by [Proposition 8](#prop8){: data-lid="g0dgy" } we have the orthogonal decompositions

$$V=\ker L\oplus(\ker L)^\perp,\qquad W=\im L\oplus(\im L)^\perp$$

In particular, if $\langle-,-\rangle$ is positive-definite, then every subspace is non-degenerate, so these decompositions always hold.

{% diagram Math/Linear_Algebra/Bilinear_Form-2.svg width="25.77em" alt="The four fundamental subspaces and the maps L, L*" %}

## Orthogonal Basis

Now consider a $\mathbb{K}$-vector space $V$ equipped with a symmetric non-degenerate bilinear form. A subset $\{v_1,\ldots, v_n\}$ of $V$ is called an *orthogonal set* if $\langle v_i,v_j\rangle=0$ whenever $i\neq j$. If a basis $\mathcal{B}$ of $V$ is also an orthogonal set, we call it an *orthogonal basis*.

::: Definition 11
Let $\mathbb{K}$ be a field. If there exists a natural number $p$ satisfying

$$\underbrace{1+1+\cdots+1}_\text{$p$ times}=0$$

then the smallest such $p$ is called the *characteristic* of $\mathbb{K}$, and we write $\ch \mathbb{K}=p$. If no such natural number $p$ exists, we say that $\mathbb{K}$ has characteristic 0.
:::

For example, $\mathbb{R}$ has characteristic 0. If we define addition and multiplication on $\mathbb{F}_2=\{0,1\}$ by

$$0+0=0,\quad 0+1=1,\quad 1+0=1,\quad 1+1=0$$

and

$$0\cdot 0=0,\quad 0\cdot 1=0,\quad 1\cdot 0=0,\quad 1\cdot 1=1$$

respectively, then one can check that $\mathbb{F}_2$ satisfies the field axioms, and $\ch\mathbb{F}_2=2$.

::: Proposition 12
Let $\mathbb{K}$ be a field with $\ch \mathbb{K}\neq 2$. Then any finite-dimensional $\mathbb{K}$-vector space $V$ equipped with a symmetric non-degenerate bilinear form has an orthogonal basis.  
:::
::: Proof
We first prove a simple lemma. For any fixed nonzero $v\in V$, there must exist $u\in V$ such that $\langle u,v\rangle\neq 0$. Then

$$2\langle u,v\rangle=\langle u+v,u+v\rangle-\langle u,u\rangle-\langle v,v\rangle$$

and since $\langle u,v\rangle\neq 0$ and $\ch \mathbb{K}\neq 2$, the left-hand side is not 0. Thus at least one of the three terms $\langle u+v,u+v\rangle, \langle u,u\rangle,\langle v,v\rangle$ on the right-hand side is not 0. This proves the following.

> Every nonzero $\mathbb{K}$-vector space equipped with a non-degenerate symmetric bilinear form contains some $w$ with $\langle w,w\rangle\neq 0$.

We prove the original proposition by induction on the dimension of $V$. There is nothing to prove when $\dim V=0$. Assume that the proposition holds when $\dim V=k$, and let $V$ be an arbitrary vector space with $\dim V=k+1$. Then there exists a vector $w$ with $\langle w,w\rangle\neq 0$. 

Let $W=\span w$. Since $\langle w,w\rangle\neq 0$, we have $w\notin W^\perp$, and since $W$ is $1$-dimensional, $W\cap W^\perp=\{0\}$; that is, $W$ is non-degenerate in the sense of [Definition 7](#def7){: data-lid="2dxia" }. By [Proposition 8](#prop8){: data-lid="i7zbg" }, it follows that $V=W\oplus W^\perp$, that $W^\perp$ is also non-degenerate, and that $\dim W^\perp=\dim V-1=k$. The induction hypothesis, applied to the $k$-dimensional space $W^\perp$ with its non-degenerate form, gives an orthogonal basis $\mathcal{B}$ of $W^\perp$. Since $W=\span w$ is orthogonal to $W^\perp$, $\mathcal{B}\cup\{w\}$ is an orthogonal basis of $V$.
:::

## Gram matrix

Let $\langle-,-\rangle:V\times V\rightarrow \mathbb{K}$ be an arbitrary bilinear form. If we fix a basis $\mathcal{B}=\{x_1,\ldots, x_n\}$ of $V$, then for any $v=\sum v_ix_i, w=\sum w_jx_j$ we have

$$\langle v,w\rangle=\left\langle\sum_{i=1}^nv_ix_i,\sum_{j=1}^n w_jx_j\right\rangle=\sum_{i,j=1}^n v_iw_j\langle x_i,x_j\rangle$$

If we write $G$ for the $n\times n$ matrix whose $(i,j)$-entry is $\langle x_i,x_j\rangle$, this equation can be written simply as

$$\langle v,w\rangle=v^t Gw$$

We call $G$ the *Gram matrix* with respect to the basis $\mathcal{B}$.

Now consider two bases $\mathcal{B},\mathcal{C}$ of $V$, and let $G_\mathcal{B},G_\mathcal{C}$ be the corresponding Gram matrices. Written out precisely, the equation above says that

$$\langle v,w\rangle=[v]^t_\mathcal{B}G_\mathcal{B}[w]_\mathcal{B}=[v]^t_\mathcal{C}G_\mathcal{C}[w]_\mathcal{C}$$

Since $[v]_\mathcal{C}=[\id]_\mathcal{C}^\mathcal{B}[v]_\mathcal{B}$, the rightmost expression becomes

$$[v]_\mathcal{C}^tG_\mathcal{C}[w]_\mathcal{C}=\left([\id]_\mathcal{C}^\mathcal{B}[v]_\mathcal{B}\right)^tG_\mathcal{C}\left([\id]_\mathcal{C}^\mathcal{B}[w]_\mathcal{B}\right)=[v]_\mathcal{B}^t\left(([\id]_\mathcal{C}^\mathcal{B})^t G_\mathcal{C}[\id]_\mathcal{C}^\mathcal{B}\right)[w]_\mathcal{B}$$

---

**References**

**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.  
**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
