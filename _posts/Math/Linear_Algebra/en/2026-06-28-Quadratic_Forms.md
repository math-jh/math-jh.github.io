---
title: "Quadratic Forms and Sylvester's Law of Inertia"
description: "We define quadratic forms from symmetric bilinear forms and show that over the real numbers, a suitable choice of basis reduces them to diagonal form. We then prove Sylvester's law of inertia, which asserts that the signature is independent of the choice of basis."
excerpt: "Classification of real symmetric bilinear forms, the polarization identity, congruence, and positive definiteness"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/quadratic_forms
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-28

weight: 27
translated_at: 2026-06-27T21:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-19T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
So far we have studied various theorems derived from inner products, and in doing so we have seen how useful inner products, and more generally bilinear forms, are. We now change direction slightly and examine how simple a symmetric bilinear form becomes in a suitable basis when $\mathbb{K}=\mathbb{R}$. All bilinear forms in this post are assumed to be symmetric.

## Quadratic Forms

A symmetric bilinear form takes two vectors as input, but if we feed it the same vector twice, we obtain a function of a single vector.

::: Definition 1
For a symmetric bilinear form $\langle -,-\rangle$ on an $\mathbb{R}$-vector space $V$, the function $Q:V\rightarrow\mathbb{R}$ defined by

$$Q(v)=\langle v,v\rangle$$

is called the *quadratic form* corresponding to $\langle-,-\rangle$.
:::

The quadratic form retains all the information in the original bilinear form. Indeed, for any $v,w\in V$ we have

$$Q(v+w)=\langle v+w,v+w\rangle=\langle v,v\rangle+2\langle v,w\rangle+\langle w,w\rangle=Q(v)+2\langle v,w\rangle+Q(w)$$

and therefore

$$\langle v,w\rangle=\frac{1}{2}\bigl(Q(v+w)-Q(v)-Q(w)\bigr)\tag{1}$$

This formula is called the *polarization identity*. Thus over $\mathbb{R}$, symmetric bilinear forms and quadratic forms uniquely determine each other, and since we can move freely between the two, they are essentially the same thing. Formula (1) depends essentially on being able to divide by $2$, that is, on the fact that $\ch\mathbb{R}\neq 2$. We have already met this situation, for instance in [§Bilinear Forms, ⁋Proposition 12](/en/math/linear_algebra/bilinear_form#prop12){: data-lid="w7f4i" }.

## Congruence and Diagonal Form

Let $\langle -,-\rangle$ be a symmetric bilinear form on $V$, and choose a basis $\mathcal{B}=\{x_1,\ldots, x_n\}$ of $V$. As we saw in [§Bilinear Forms, §§Gram Matrix](/en/math/linear_algebra/bilinear_form#gram-matrix){: data-lid="tw4ac" }, the Gram matrix $G_\mathcal{B}$, whose $(i,j)$-entry is $\langle x_i,x_j\rangle$, satisfies $\langle v,w\rangle=[v]_\mathcal{B}^tG_\mathcal{B}[w]_\mathcal{B}$, and it is symmetric because $\langle-,-\rangle$ is symmetric. We also saw that if $\mathcal{C}$ is another basis and $P=[\id]_\mathcal{B}^\mathcal{C}$ is the change-of-basis matrix, then

$$G_\mathcal{C}=P^tG_\mathcal{B}P$$

Two symmetric matrices $G,G'$ related in this way, by $G'=P^tGP$ for an invertible matrix $P$, are said to be *congruent*. Thus the Gram matrices of the same bilinear form with respect to different bases are congruent. Our goal is to find the simplest representative among congruent matrices.

::: Proposition 2
For any symmetric bilinear form $\langle-,-\rangle$ on an $n$-dimensional $\mathbb{R}$-vector space $V$, there exists a basis $\{e_1,\ldots, e_n\}$ of $V$ such that $\langle e_i,e_j\rangle=0$ for $i\neq j$ and each $\langle e_i,e_i\rangle$ is one of $1$, $-1$, or $0$.
:::
::: Proof
First, we show the existence of an orthogonal basis by induction on $\dim V$. If $\dim V=0$ or $\langle-,-\rangle$ is identically $0$, then any basis of $V$ satisfies the condition, so there is nothing to show. Otherwise, there exist $u,v$ with $\langle u,v\rangle\neq 0$, and in

$$2\langle u,v\rangle=\langle u+v,u+v\rangle-\langle u,u\rangle-\langle v,v\rangle$$

the left-hand side is not $0$, so at least one of the three terms on the right-hand side is not $0$. That is, there exists $w\in V$ with $\langle w,w\rangle\neq 0$. Now let $W=\span w$. Since $\langle w,w\rangle\neq 0$, we can write any $v\in V$ as

$$v=\frac{\langle v,w\rangle}{\langle w,w\rangle}w+\left(v-\frac{\langle v,w\rangle}{\langle w,w\rangle}w\right)$$

and so $V=W+w^\perp$, where $w^\perp=\{v\mid\langle v,w\rangle=0\}$. (This is the same argument as in the proof of [§Bilinear Forms, ⁋Proposition 12](/en/math/linear_algebra/bilinear_form#prop12){: data-lid="s35h0" }.) Also, if $cw\in w^\perp$, then $c\langle w,w\rangle=0$, and since $\langle w,w\rangle\neq 0$, we have $c=0$; hence $W\cap w^\perp=\{0\}$ and $V=W\oplus w^\perp$. The restriction of the bilinear form to $w^\perp$ is also symmetric, so $w^\perp$ has an orthogonal basis by the inductive hypothesis, and adding $w$ to it gives an orthogonal basis $\{f_1,\ldots,f_n\}$ of $V$.

Now we rescale each $f_i$ so that $\langle f_i,f_i\rangle$ becomes one of $1$, $-1$, or $0$. If $\langle f_i,f_i\rangle=0$, set $e_i=f_i$. Otherwise, set $e_i=f_i/c$ with $c=\sqrt{\lvert\langle f_i,f_i\rangle\rvert}$, so that

$$\langle e_i,e_i\rangle=\frac{\langle f_i,f_i\rangle}{\lvert\langle f_i,f_i\rangle\rvert}=\pm 1$$

Scalar multiplication preserves orthogonality, so $\{e_1,\ldots,e_n\}$ is a basis satisfying all the desired conditions.
:::

The Gram matrix with respect to the basis of [Proposition 2](#prop2){: data-lid="4b5sy" } is a diagonal matrix with diagonal entries $1$, $-1$, or $0$. After reordering the basis, we can bring it to the following form, where $1$ appears $p$ times, $-1$ appears $q$ times, and $0$ appears $r$ times:

$$\begin{pmatrix}I_p&&\\&-I_q&\\&&0_r\end{pmatrix}$$

Therefore, any real symmetric matrix is congruent to a matrix of this form. In terms of the coordinates $v=\sum a_ie_i$ with respect to this basis, the quadratic form is

$$Q(v)=a_1^2+\cdots+a_p^2-a_{p+1}^2-\cdots-a_{p+q}^2$$

## Sylvester's law of inertia

[Proposition 2](#prop2){: data-lid="hm0bv" } shows that a quadratic form can be reduced to a sum of signed squares by a suitable choice of basis, but it is not yet clear whether the numbers $p,q,r$ that arise depend on that choice. The following theorem shows that these three numbers are in fact invariants of the bilinear form itself.

::: Theorem 3 (Sylvester's law of inertia)
Let $\langle-,-\rangle$ be a symmetric bilinear form on an $n$-dimensional $\mathbb{R}$-vector space $V$. For a basis as in [Proposition 2](#prop2){: data-lid="fiz6d" }, let $p$, $q$, and $r$ be the numbers of the values $\langle e_i,e_i\rangle$ equal to $1$, $-1$, and $0$, respectively. Then $p$, $q$, and $r$ do not depend on the choice of basis.
:::
::: Proof
Let $\{e_1,\ldots, e_n\}$ be a basis as in [Proposition 2](#prop2){: data-lid="vgm5i" }, ordered so that the values are $p$ copies of $+1$, then $q$ copies of $-1$, then $r$ copies of $0$. The rank of the Gram matrix is invariant under congruence (since $\rank(P^tGP)=\rank G$ if $P$ is invertible), and in this basis the rank is $p+q$, so $p+q$ is independent of the choice of basis. Hence so is $r=n-(p+q)$. If we now show that $p$ is invariant, it follows that $q$ is invariant as well.

We show that $p$ can be characterized by the formula

$$p=\max\{\dim U\mid U\leq V,\ Q(v)>0\text{ for all nonzero }v\in U\}$$

This is enough, since the right-hand side does not depend on a basis by definition.

First, consider $U_+=\span\{e_1,\ldots, e_p\}$. For any $0\neq v=\sum_{i=1}^p a_ie_i\in U_+$,

$$Q(v)=\sum_{i=1}^p a_i^2>0$$

so $Q$ is positive definite on $U_+$, and $\dim U_+=p$. Thus the maximum above is at least $p$. Conversely, let $U$ be any subspace on which $Q$ is positive definite, and let $U_-=\span\{e_{p+1},\ldots, e_n\}$. For any $v=\sum_{i=p+1}^n a_ie_i\in U_-$,

$$Q(v)=-\sum_{i=p+1}^{p+q}a_i^2\leq 0$$

so if there were some $0\neq v\in U\cap U_-$, we would have both $Q(v)>0$ and $Q(v)\leq 0$, a contradiction. Therefore $U\cap U_-=\{0\}$, and by [§Dimension of Vector Spaces, ⁋Example 8](/en/math/linear_algebra/dimension#ex8){: data-lid="i1j0s" },

$$\dim U+\dim U_-=\dim(U+U_-)\leq n$$

Since $\dim U_-=n-p$, we have $\dim U\leq p$. Thus the maximum is $p$, and $p$ is independent of the basis.
:::

The following definition therefore makes sense.

::: Definition 4
For a symmetric bilinear form $\langle-,-\rangle$ on an $\mathbb{R}$-vector space $V$, the three numbers $(p,q,r)$ determined by [Theorem 3](#thm3){: data-lid="qzj7n" } are called the *signature* of $\langle-,-\rangle$.
:::

In the signature, $p+q$ is the rank of the Gram matrix, and $r$ measures how degenerate $\langle-,-\rangle$ is: it is the dimension of the subspace of vectors orthogonal to every vector. In particular, $\langle-,-\rangle$ is non-degenerate if and only if $r=0$.

Geometrically, a symmetric bilinear form on $\mathbb{R}^2$ can be pictured through the level sets $Q(v)=\pm1$ of its quadratic form. Since a change of basis is a linear operation, it can stretch or rotate an ellipse but cannot turn it into a hyperbola. From this point of view, [Theorem 3](#thm3){: data-lid="0rrqa" } says that the type of this curve is determined by the signature, which does not depend on the basis. For example, the figure below shows the case $Q(x,y)=x^2+2bxy+y^2$, whose Gram matrix is $\begin{pmatrix}1&b\\b&1\end{pmatrix}$. In this case

$$Q(x,y)=(x+by)^2+(1-b^2)y^2$$

so the signature is determined by the sign of $1-b^2$. If $\lvert b\rvert<1$, the signature is $(2,0,0)$ and $Q=1$ is an ellipse; if $\lvert b\rvert>1$, the signature is $(1,1,0)$ and $Q=1$ is a hyperbola. In the borderline case $\lvert b\rvert=1$, we have $Q=(x+by)^2$ with signature $(1,0,1)$, and $Q=1$ degenerates into the two parallel lines $x+by=\pm1$.

{% interactive Math/Linear_Algebra/Quadratic_Forms-1 width="16em" alt="Level sets of the quadratic form" %}

Sylvester's law immediately gives a complete classification of real symmetric matrices up to congruence.

::: Corollary 5
Two real symmetric matrices are congruent if and only if the bilinear forms they define have the same signature.
:::
::: Proof
If two matrices $G,G'$ are congruent, they represent the same bilinear form with respect to different bases, so their signatures are the same. Conversely, suppose both signatures are $(p,q,r)$. By [Proposition 2](#prop2){: data-lid="cmtw8" }, both $G$ and $G'$ are congruent to the same diagonal matrix, with $1$ appearing $p$ times, $-1$ appearing $q$ times, and $0$ appearing $r$ times. Since congruence is an equivalence relation, $G$ and $G'$ are congruent.
:::

## Positive definiteness

The case of signature $(n,0,0)$, where $\langle v,v\rangle>0$ for all $0\neq v\in V$, is particularly important. This is equivalent to the Gram matrix being positive definite in the sense of [§Spectral Theorem, ⁋Definition 8](/en/math/linear_algebra/spectral_theorem#def8){: data-lid="e4w9e" }, and in this case we call $\langle-,-\rangle$ itself positive definite.

::: Proposition 6
For a symmetric bilinear form $\langle-,-\rangle$ on an $n$-dimensional $\mathbb{R}$-vector space $V$, the following are equivalent:

1. $\langle-,-\rangle$ is positive definite.
2. The signature of $\langle-,-\rangle$ is $(n,0,0)$.
3. $\langle-,-\rangle$ is an inner product on $V$.
:::
::: Proof
With respect to the basis $\{e_1,\ldots, e_n\}$ of [Proposition 2](#prop2){: data-lid="qc1qa" }, if $v=\sum a_ie_i$ then $Q(v)=\sum_i\langle e_i,e_i\rangle a_i^2$. If some $\langle e_i,e_i\rangle$ is $-1$ or $0$, then taking $v=e_i$ gives $Q(e_i)\leq 0$, so the form is not positive definite. Conversely, if all $\langle e_i,e_i\rangle$ are $1$, that is, if the signature is $(n,0,0)$, then for any $0\neq v$ we have $Q(v)=\sum a_i^2>0$. Thus 1 and 2 are equivalent.

An inner product is by definition a symmetric bilinear form such that $\langle v,v\rangle\geq 0$ for all $v$, with equality only when $v=0$ ([§Inner Product Spaces, ⁋Definition 1](/en/math/linear_algebra/inner_product_spaces#def1){: data-lid="607wh" }), and this is exactly the condition of being positive definite. Thus 1 and 3 are equivalent.
:::

An inner product is thus nothing but a symmetric bilinear form of signature $(n,0,0)$, and from the viewpoint of Sylvester's law, inner product spaces correspond to the most special point among all possible signatures.

---

**References**

**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.  
**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
