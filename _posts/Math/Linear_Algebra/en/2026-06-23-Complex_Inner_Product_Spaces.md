---
title: "Complex Inner Product Spaces"
description: "We define Hermitian inner products and norms on complex vector spaces and show that the Cauchy-Schwarz inequality holds. We then discuss the adjoint operator, given by the conjugate transpose, and unitary matrices, and prove the QR decomposition of invertible matrices."
excerpt: "Hermitian inner products defined over the complex numbers"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/complex_inner_product_spaces
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-23

weight: 22
translated_at: 2026-07-11T11:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Complex Inner Product and Norm

In [§Inner Product Spaces](/en/math/linear_algebra/inner_product_spaces){: data-lid="d1ekl" }, we defined an inner product on an $\mathbb{R}$-vector space. The key condition there is positive-definiteness, $\langle v,v\rangle\geq 0$, which requires an ordering on $\mathbb{K}$ and thus does not carry over directly to a general field. In particular, if we use the formula $\langle v,w\rangle=\sum_i v_iw_i$ unchanged over $\mathbb{C}$, then $\langle v,v\rangle=\sum_i v_i^2$ is a complex number, and it makes no sense to speak of its sign. The remedy is to take the complex conjugate in one of the variables, since $\sum_i\bar{v}_iv_i=\sum_i\lvert v_i\rvert^2$ is always a non-negative real number. An inner product modified in this way to be conjugate-linear in one variable is called a *Hermitian inner product*, and in this post we examine how the theory of [§Inner Product Spaces](/en/math/linear_algebra/inner_product_spaces){: data-lid="ueu5l" } carries over to $\mathbb{C}$-vector spaces equipped with one.

::: Definition 1
A function $\langle-,-\rangle:V\times V\rightarrow\mathbb{C}$ on a $\mathbb{C}$-vector space $V$ is called a *Hermitian inner product* if it satisfies the following:

1. (Conjugate-symmetry) For any $v,w\in V$, $\langle w,v\rangle=\overline{\langle v,w\rangle}$;
2. (Linearity in the second argument) For any $v,w,w'\in V$ and $\alpha\in\mathbb{C}$, $\langle v,w+w'\rangle=\langle v,w\rangle+\langle v,w'\rangle$ and $\langle v,\alpha w\rangle=\alpha\langle v,w\rangle$;
3. (Positive-definiteness) For any $v\in V$, $\langle v,v\rangle\geq 0$, and equality holds only when $v=0$.

The space $V$ equipped with such a function $\langle-,-\rangle$ is called a *complex inner product space*.
:::

Setting $v=w$ in condition 1 gives $\langle v,v\rangle=\overline{\langle v,v\rangle}$, so $\langle v,v\rangle$ is always real, and the inequality in condition 3 makes sense. By condition 2, the inner product is linear in the second variable. In the first variable, however, it is conjugate-linear: combining conditions 1 and 2 yields

$$\langle \alpha v,w\rangle=\overline{\langle w,\alpha v\rangle}=\overline{\alpha\langle w,v\rangle}=\bar{\alpha}\overline{\langle w,v\rangle}=\bar{\alpha}\langle v,w\rangle$$

so a scalar pulled out of the first variable gets conjugated. A form that is linear in one variable and conjugate-linear in the other is called a *sesquilinear form*. Taking the form to be linear in the second variable is a matter of convention; in the mathematical literature it is common to take it to be linear in the first.

The most basic example is the *standard Hermitian inner product* on $\mathbb{C}^n$,

$$\langle v,w\rangle=\sum_{i=1}^n\bar{v}_iw_i=\bar{v}^tw$$

Conjugate-symmetry follows from $\overline{\bar{v}^tw}=v^t\bar{w}=\overline{w}^tv$, and linearity in the second variable is immediate from the properties of matrix multiplication. The form is positive-definite because $\langle v,v\rangle=\sum_i\lvert v_i\rvert^2$ is positive when $v\neq 0$.

Since $\langle v,v\rangle$ is a non-negative real number by condition 3, we can define the length of a vector in exactly the same way as in the real case.

::: Definition 2
On a complex inner product space $V$, the *norm* $\lVert-\rVert:V\rightarrow\mathbb{R}$ is defined by

$$\lVert v\rVert=\sqrt{\langle v,v\rangle}$$
:::

Unlike in the real case, however, the inner product itself takes complex values, so conjugates appear when we verify the properties of the norm. First, for any $v,w\in V$, the sum of $\langle v,w\rangle$ and $\langle w,v\rangle=\overline{\langle v,w\rangle}$ is twice the real part of either, i.e., $\langle v,w\rangle+\langle w,v\rangle=2\Real\langle v,w\rangle$. Hence

$$\lVert v+w\rVert^2=\langle v+w,v+w\rangle=\lVert v\rVert^2+2\Real\langle v,w\rangle+\lVert w\rVert^2$$

The key tool for working with this expansion is the Cauchy-Schwarz inequality.

::: Proposition 3 (Cauchy-Schwarz)
For any vectors $v,w$ in a complex inner product space $V$,

$$\lvert\langle v,w\rangle\rvert\leq\lVert v\rVert\lVert w\rVert$$

Equality holds if and only if $v,w$ are linearly dependent.
:::
::: Proof
If $w=0$, both sides are $0$, so the inequality holds. Suppose $w\neq 0$ and set

$$\lambda=\frac{\langle w,v\rangle}{\langle w,w\rangle}$$

Then $\langle w,v-\lambda w\rangle=\langle w,v\rangle-\lambda\langle w,w\rangle=0$, so $v-\lambda w$ is orthogonal to $w$. Therefore, substituting $v=\lambda w+(v-\lambda w)$, we obtain

$$0\leq\lVert v-\lambda w\rVert^2=\langle v-\lambda w,v-\lambda w\rangle=\lVert v\rVert^2-\bar{\lambda}\langle w,v\rangle=\lVert v\rVert^2-\frac{\lvert\langle v,w\rangle\rvert^2}{\lVert w\rVert^2}$$

The last equality follows from

$$\bar{\lambda}\langle w,v\rangle=\frac{\overline{\langle w,v\rangle}\langle w,v\rangle}{\lVert w\rVert^2}=\frac{\lvert\langle w,v\rangle\rvert^2}{\lVert w\rVert^2}$$

and $\lvert\langle w,v\rangle\rvert=\lvert\langle v,w\rangle\rvert$. Rearranging gives $\lvert\langle v,w\rangle\rvert^2\leq\lVert v\rVert^2\lVert w\rVert^2$, and equality holds precisely when $v-\lambda w=0$, that is, when $v,w$ are linearly dependent.
:::

The triangle inequality follows. Applying $\Real\langle v,w\rangle\leq\lvert\langle v,w\rangle\rvert\leq\lVert v\rVert\lVert w\rVert$ to the expansion $\lVert v+w\rVert^2=\lVert v\rVert^2+2\Real\langle v,w\rangle+\lVert w\rVert^2$ obtained above gives

$$\lVert v+w\rVert^2\leq\lVert v\rVert^2+2\lVert v\rVert\lVert w\rVert+\lVert w\rVert^2=(\lVert v\rVert+\lVert w\rVert)^2$$

and hence $\lVert v+w\rVert\leq\lVert v\rVert+\lVert w\rVert$. The identity $\lVert\alpha v\rVert=\lvert\alpha\rvert\lVert v\rVert$ is clear from $\langle\alpha v,\alpha v\rangle=\bar{\alpha}\alpha\langle v,v\rangle=\lvert\alpha\rvert^2\lVert v\rVert^2$, so $\lVert-\rVert$ is indeed a norm. ([§Inner Product Spaces, ⁋Definition 2](/en/math/linear_algebra/inner_product_spaces#def2){: data-lid="mkgoq" })

## Orthonormal basis

As in the real case, two vectors $v,w$ in a complex inner product space are said to be orthogonal when $\langle v,w\rangle=0$, and a basis whose vectors all have norm $1$ and are pairwise orthogonal is called an orthonormal basis. The Gram-Schmidt process also works just as before: given a basis $\{x_1,\ldots,x_n\}$, if we set $\hat{x}_1=x_1$ and define

$$\hat{x}_k=x_k-\sum_{i=1}^{k-1}\frac{\langle\hat{x}_i,x_k\rangle}{\langle\hat{x}_i,\hat{x}_i\rangle}\hat{x}_i$$

then one checks inductively that $\langle\hat{x}_j,\hat{x}_k\rangle=0$ ($j<k$), so $\{\hat{x}_1,\ldots,\hat{x}_n\}$ is an orthogonal basis. Some care is needed here, as the numerator is $\langle\hat{x}_i,x_k\rangle$ and not $\langle x_k,\hat{x}_i\rangle$; to subtract the correct projection, we must place $\hat{x}_i$ in the first variable, that is, on the conjugate-linear side.

If $\mathcal{B}=\{x_1,\ldots,x_n\}$ is an orthonormal basis, then the coefficients of any $v=\sum_iv_ix_i$ are obtained by applying $\langle x_i,-\rangle$:

$$\langle x_i,v\rangle=\sum_jv_j\langle x_i,x_j\rangle=v_i$$

That is,

$$v=\sum_{i=1}^n\langle x_i,v\rangle x_i$$

Since the inner product is linear in the second variable, the order in $\langle x_i,v\rangle$ matters when we extract coefficients; $\langle v,x_i\rangle$ gives the conjugate instead.

Orthogonal decomposition with respect to a subspace also carries over. If $U\leq V$ is a subspace of a complex inner product space $V$, the restriction of the inner product to $U$ is again a Hermitian inner product, so $U$ has an orthonormal basis $\{x_1,\ldots,x_k\}$, which can be extended to an orthonormal basis of $V$. Set $U^\perp=\{v\in V\mid\langle u,v\rangle=0\text{ for all }u\in U\}$.

::: Proposition 4
For any subspace $U\leq V$ of a complex inner product space $V$,

$$V=U\oplus U^\perp,\qquad\dim U^\perp=\dim V-\dim U$$

Furthermore, let $p:V\rightarrow V/U$ be the natural projection of [§Quotient Spaces, ⁋Definition 3](/en/math/linear_algebra/quotient_space#def3){: data-lid="3akqh" }. Its restriction $p\vert_{U^\perp}:U^\perp\rightarrow V/U$ to $U^\perp$ is an isomorphism, so $U^\perp$ canonically realizes the quotient space $V/U$.
:::
::: Proof
Since the orthonormal basis $\{x_1,\ldots,x_n\}$ of $V$ above extends the orthonormal basis $\{x_1,\ldots,x_k\}$ of $U$, the remaining vectors $\{x_{k+1},\ldots,x_n\}$ are orthogonal to $U$ and span $U^\perp$. Hence $V=U\oplus U^\perp$ and $\dim U^\perp=\dim V-\dim U$. Now $\ker p=U$, so the kernel of $p\vert_{U^\perp}$ is $U^\perp\cap U=\{0\}$ and $p\vert_{U^\perp}$ is injective. It is surjective because $V=U+U^\perp$, and hence it is an isomorphism.
:::

Positive-definiteness is decisive here. If the inner product is positive-definite, then any element $u$ of $U\cap U^\perp$ satisfies $\langle u,u\rangle=0$, so $u=0$; thus every subspace $U$ automatically satisfies $U\cap U^\perp=\{0\}$. For a general symmetric bilinear form, this orthogonal decomposition and canonical isomorphism require the subspace to be non-degenerate ([§Bilinear Forms, ⁋Proposition 9](/en/math/linear_algebra/bilinear_form#prop9){: data-lid="sokdr" }), but in the positive-definite case, including Hermitian inner products, they hold without any condition.

## Adjoint Operators and Unitary Matrices

As in the real case, we define the *adjoint* $L^\ast$ of a linear operator $L:V\rightarrow V$ on a complex inner product space $V$ to be the unique operator satisfying

$$\langle Lv,w\rangle=\langle v,L^\ast w\rangle\qquad\text{for all }v,w\in V$$

To see that such an operator exists, take an orthonormal basis $\{x_1,\ldots,x_n\}$ and set $L^\ast w=\sum_i\langle Lx_i,w\rangle x_i$. Since $\langle Lx_i,w\rangle$ is linear in $w$, so is $L^\ast$, and the defining identity holds because $\langle Lv,w\rangle$ and $\langle v,L^\ast w\rangle$ are both conjugate-linear in $v$ and agree at $v=x_j$. Uniqueness follows from positive-definiteness. The matrix representation with respect to an orthonormal basis tells us what $L^\ast$ is.

::: Proposition 5
Let $\mathcal{B}=\{e_1,\ldots,e_n\}$ be an orthonormal basis of a complex inner product space $V$, and let $A=[L]_\mathcal{B}^\mathcal{B}$. Then the matrix representation of $L^\ast$ is the *conjugate transpose* $A^\ast=\bar{A}^t$ of $A$.
:::
::: Proof
Since $Le_i=\sum_kA_{ki}e_k$, we have $\langle e_j,Le_i\rangle=\sum_kA_{ki}\langle e_j,e_k\rangle=A_{ji}$. By the definition of the adjoint and conjugate-symmetry,

$$[L^\ast]_{ij}=\langle e_i,L^\ast e_j\rangle=\langle Le_i,e_j\rangle=\overline{\langle e_j,Le_i\rangle}=\overline{A_{ji}}$$

so the matrix representation of $L^\ast$ has $(i,j)$-entry $\overline{A_{ji}}$; that is, it is $A^\ast=\bar{A}^t$.
:::

Thus the adjoint, which was given by the transpose in a real inner product space, is given by the conjugate transpose in a complex one.

In the real case, operators preserving the inner product were represented by orthogonal matrices. Their complex counterparts are unitary matrices.

::: Definition 6
A matrix $U\in\Mat_n(\mathbb{C})$ is called a *unitary matrix* if

$$U^\ast U=UU^\ast=I$$

An operator $L$ on a complex inner product space is called a *unitary operator* if it satisfies $L^\ast L=I$.
:::

By [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="0gvw9" }, $U^\ast U=I$ automatically implies $UU^\ast=I$, so one of the two conditions suffices. Unitary operators are precisely the operators that preserve the inner product. Indeed, if $L$ preserves the inner product, then $\langle v,w\rangle=\langle Lv,Lw\rangle=\langle v,L^\ast Lw\rangle$ for all $v,w$, and since this holds for every $v$, we have $L^\ast L=I$. Conversely, if $L^\ast L=I$, then

$$\langle Lv,Lw\rangle=\langle v,L^\ast Lw\rangle=\langle v,w\rangle$$

so $L$ preserves the inner product. The same computation as in the real case shows that the change-of-basis matrix between two orthonormal bases is always unitary, except that, because of conjugate-symmetry, each of the two change-of-basis matrices is now the conjugate transpose of the other. Unitary matrices and the adjoint as conjugate transpose form the foundation for the spectral theorem for normal operators, which generalize self-adjoint operators.

## QR Decomposition

Combining the Gram-Schmidt process with unitary matrices yields a standard decomposition of invertible matrices. The columns $a_1,\ldots,a_n$ of an invertible matrix $A\in\Mat_n(\mathbb{C})$ form a basis of $\mathbb{C}^n$, so we can apply the Gram-Schmidt process to them, and the $k$th vector it produces is built from the first $k$ columns alone. The matrix relating the orthogonalized vectors to the original columns must therefore be upper triangular, and we obtain the following.

::: Proposition 7 (QR decomposition)
Any invertible matrix $A\in\Mat_n(\mathbb{C})$ decomposes uniquely as the product of a unitary matrix $Q$ and an upper triangular matrix $R$ whose diagonal entries are all positive real numbers:

$$A=QR$$
:::
::: Proof
Since $A$ is invertible, its columns $a_1,\ldots,a_n$ form a basis of $\mathbb{C}^n$. Apply the Gram-Schmidt process with respect to the standard Hermitian inner product to obtain an orthogonal basis $\hat{a}_1,\ldots,\hat{a}_n$, and normalize by setting $q_k=\hat{a}_k/\lVert\hat{a}_k\rVert$. Solving the Gram-Schmidt formula for $a_k$ gives

$$a_k=\hat{a}_k+\sum_{i=1}^{k-1}\frac{\langle\hat{a}_i,a_k\rangle}{\langle\hat{a}_i,\hat{a}_i\rangle}\hat{a}_i=\lVert\hat{a}_k\rVert q_k+\sum_{i=1}^{k-1}\langle q_i,a_k\rangle q_i$$

Therefore, if we let $Q$ be the matrix with columns $q_1,\ldots,q_n$ and define the matrix $R$ by

$$R_{kk}=\lVert\hat{a}_k\rVert,\qquad R_{ik}=\langle q_i,a_k\rangle\quad(i<k),\qquad R_{ik}=0\quad(i>k)$$

then the equation above says precisely that $A=QR$. Since the columns of $Q$ form an orthonormal basis, $(Q^\ast Q)_{ij}=\langle q_i,q_j\rangle$ equals $1$ when $i=j$ and $0$ otherwise, so $Q^\ast Q=I$; that is, $Q$ is unitary. The matrix $R$ is upper triangular with diagonal entries $\lVert\hat{a}_k\rVert>0$.

To show uniqueness, let $A=Q_1R_1=Q_2R_2$ be two decompositions satisfying the conditions, and set $T=Q_2^\ast Q_1=R_2R_1^{-1}$. The invertible upper triangular matrices are precisely the invertible matrices that map the subspace $\span(e_1,\ldots,e_k)$ onto itself for each $k=1,\ldots,n$, so inverses and products of such matrices are again upper triangular. Moreover, the diagonal entries of a product of two upper triangular matrices are the products of the corresponding diagonal entries. Thus the diagonal entries of $R_1^{-1}$ are $(R_1)_{kk}^{-1}$, and those of $T=R_2R_1^{-1}$ are $(R_2)_{kk}/(R_1)_{kk}$, which are all positive real numbers. On the other hand, $T=Q_2^\ast Q_1$ is a product of unitary matrices and hence unitary, so $T^{-1}=T^\ast$. The left-hand side is upper triangular, being the inverse of an upper triangular matrix, while the right-hand side is lower triangular, being the conjugate transpose of an upper triangular matrix. Therefore $T^{-1}$, and hence $T$, is diagonal. The diagonal entries of a unitary diagonal matrix have absolute value $1$, and those of $T$ are positive real numbers, so they are all $1$ and $T=I$. Hence $Q_1=Q_2$ and $R_1=R_2$.
:::

This decomposition is called the *QR decomposition*. As the proof shows, it is the Gram-Schmidt process rewritten in the language of matrices: the columns of $Q$ record the result of the orthogonalization, and $R$ records the coefficients used along the way. In particular, if the columns of $A$ are already orthonormal, that is, if $A$ is already unitary, then the decomposition degenerates to $Q=A$, $R=I$. The same proof works verbatim in the real case: any invertible matrix $A\in\Mat_n(\mathbb{R})$ decomposes uniquely as the product of an orthogonal matrix ([§Inner Product Spaces, §§Orthogonal Matrices](/en/math/linear_algebra/inner_product_spaces#orthogonal-matrices){: data-lid="twz70" }) and an upper triangular matrix whose diagonal entries are all positive real numbers. Since every step of the proof uses only arithmetic operations on the entries of $A$, inner products, and norms, the two factors $Q,R$ depend continuously on $A$.

One can also arrive at the same decomposition using reflections instead of the Gram-Schmidt process. For a vector $0\neq v\in\mathbb{C}^n$, the *Householder reflection*

$$H_v=I-2\frac{vv^\ast}{v^\ast v}$$

satisfies $H_v^\ast=H_v$ and $H_v^2=I$ and is therefore unitary. It fixes the vectors in $v^\perp$ and sends $v$ to $-v$; that is, it is the reflection across the hyperplane $v^\perp$. If $x\neq y$ are two vectors of equal norm with $\langle y,x\rangle$ real, a direct computation shows that $H_vx=y$ for $v=x-y$. Thus, given the first column $a_1$ of an invertible matrix $A$, if we choose $\alpha$ so that $\lvert\alpha\rvert=\lVert a_1\rVert$ and $\langle\alpha e_1,a_1\rangle$ is real, we obtain a Householder reflection $H_1$ sending $a_1$ to $\alpha e_1$.

{% diagram Math/Linear_Algebra/Complex_Inner_Product_Spaces-1.svg width="14.02em" alt="Householder reflection sending x to y" %}

Write the first entry of $a_1$ as $re^{i\theta}$ (with $r\geq 0$, and $\theta=0$ if $r=0$) and take $\alpha=-e^{i\theta}\lVert a_1\rVert$. Then $\langle\alpha e_1,a_1\rangle=-r\lVert a_1\rVert$ is real, and the first entry $-e^{i\theta}\lVert a_1\rVert$ of $\alpha e_1$ differs from the first entry $re^{i\theta}$ of $a_1$, which ensures that $v=a_1-\alpha e_1\neq 0$. The first column of $H_1A$ is now a multiple of $e_1$. Repeating the process on the remaining lower-right block, where a reflection of the block is extended to a reflection of $\mathbb{C}^n$ that fixes the earlier coordinates, we find that $H_{n-1}\cdots H_1A$ is upper triangular. Setting $Q=H_1\cdots H_{n-1}$ then gives $A=QR$. The diagonal entries of the $R$ obtained this way may differ from positive real numbers by complex factors of absolute value $1$, and correcting them by a diagonal unitary matrix recovers the form of [Proposition 7](#prop7){: data-lid="ktidb" }. In floating-point arithmetic this construction is numerically more stable than the Gram-Schmidt process, so it is the standard method for computing the $QR$ decomposition in practice.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---
