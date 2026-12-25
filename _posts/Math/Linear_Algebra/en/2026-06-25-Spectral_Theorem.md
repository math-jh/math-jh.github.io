---
title: "Spectral Theorem"
description: "We define self-adjoint operators on real inner product spaces and show that their eigenvalues are real. We then prove the spectral theorem, which guarantees the existence of an orthonormal basis of eigenvectors, establishing the orthogonal diagonalization of real symmetric matrices."
excerpt: "Orthogonal diagonalization of self-adjoint operators"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/spectral_theorem
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-25

weight: 24
translated_at: 2026-06-26T22:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Eigenspace Decomposition](/en/math/linear_algebra/eigenspace_decomposition){: data-lid="19v4e" }, we examined when a matrix is diagonalizable. If the space also carries an inner product, we can ask whether the eigenvectors can be chosen to be mutually orthogonal, that is, whether the matrix can be diagonalized by an orthonormal basis.

In this post, we show that the answer to this question is given by self-adjoint operators. As we saw in [§Inner Product Spaces](/en/math/linear_algebra/inner_product_spaces){: data-lid="wv2au" }, inner products depend heavily on the base field, so we also split this theorem into the cases where the base field is $\mathbb{R}$ and $\mathbb{C}$, and treat the latter separately in [§Complex Spectral Theorem](/en/math/linear_algebra/complex_spectral_theorem){: data-lid="0rrud" }.

## Self-Adjoint Operator

In [§Inner Product Spaces](/en/math/linear_algebra/inner_product_spaces){: data-lid="7084z" }, we defined the adjoint $L^t:V\rightarrow V$ of a linear operator $L:V\rightarrow V$ on an $\mathbb{R}$-inner product space $V$ by carrying the dual $L^\ast$ over to $V$ via the isomorphism $V\cong V^\ast$ given by the inner product. It is the unique operator satisfying $\langle Lv,w\rangle=\langle v,L^t w\rangle$ for all $v,w\in V$. We are particularly interested in operators that coincide with their own adjoint.

::: Definition 1
A linear operator $L:V\rightarrow V$ on an $\mathbb{R}$-inner product space $V$ is called *self-adjoint* if $L=L^t$, that is,

$$\langle Lv,w\rangle=\langle v,Lw\rangle$$

for all $v,w\in V$.
:::

## Reality of Eigenvalues

The key fact behind the diagonalization of self-adjoint operators is that the eigenvalues of a (real) symmetric matrix are always real.

::: Lemma 2
All eigenvalues of a real symmetric matrix $A$ are real. That is, all roots of the characteristic polynomial of $A$ are real.
:::
::: Proof
The characteristic polynomial of $A$ is a polynomial of degree $n$ with real coefficients, and by [§Characteristic Polynomial, ⁋Theorem 8](/en/math/linear_algebra/characteristic_polynomial#thm8){: data-lid="ox2uu" }, it has $n$ roots $\lambda$ over $\mathbb{C}$.

Let $z\in\mathbb{C}^n$ be an eigenvector corresponding to such a root, let $\bar{z}$ be the vector obtained by conjugating each component of $z$, and consider the complex number

$$s=\bar{z}^tAz$$

First, since $Az=\lambda z$,

$$s=\bar{z}^t(\lambda z)=\lambda(\bar{z}^tz)=\lambda\sum_{i=1}^n\lvert z_i\rvert^2$$

On the other hand, $s$ is a $1\times 1$ matrix and hence equal to its own transpose, and $A=A^t=\bar{A}$ because $A$ is a real symmetric matrix. The complex conjugate of $s$ is therefore

$$\bar{s}=\overline{\bar{z}^tAz}=z^t\bar{A}\bar{z}=z^tA\bar{z}=(z^tA\bar{z})^t=\bar{z}^tA^tz=\bar{z}^tAz=s$$

so $s$ is real. Since $z\neq 0$, the sum $\sum_i\lvert z_i\rvert^2$ is a positive real number, and for $s=\lambda\sum_i\lvert z_i\rvert^2$ to be real, $\lambda$ must be real as well.
:::

Passing to $\mathbb{C}$ is unavoidable in the proof of this lemma, and in the next post we will in fact prove a complex version of the spectral theorem. The lemma implies in particular that a self-adjoint operator always has an eigenvalue (and hence an eigenvector).

::: Corollary 3
A self-adjoint operator $L:V\rightarrow V$ on a non-$0$ $\mathbb{R}$-inner product space $V$ always has an eigenvector.
:::
::: Proof
With respect to an orthonormal basis of $V$, the matrix representation $A$ of $L$ is a real symmetric matrix. Since $\dim V\geq 1$, the characteristic polynomial of $A$ has degree at least $1$, and by the fundamental theorem of algebra it has a root in $\mathbb{C}$. By [Lemma 2](#lem2){: data-lid="28c8g" }, this root is real, so $A$ has a real eigenvalue $\lambda$. Then $\lambda I-A$ is singular, so there is a nonzero $v\in\mathbb{R}^n$ satisfying $(\lambda I-A)v=0$, and this is an eigenvector of $L$.
:::

## Spectral Theorem

We now prove that if a self-adjoint operator $L$ preserves a subspace $U$ of $V$, that is, if $L(U)\subseteq U$, then the orthogonal complement of $U$ is also invariant under $L$. This is, of course, essential for constructing the *orthogonal* basis mentioned in the introduction one vector at a time.

::: Lemma 4
Let $L:V\rightarrow V$ be a self-adjoint operator on an $\mathbb{R}$-inner product space $V$, and let $U\leq V$ be a subspace satisfying $L(U)\subseteq U$. Then $L(U^\perp)\subseteq U^\perp$.
:::
::: Proof
Let $w\in U^\perp$. For any $u\in U$, since $L$ is self-adjoint,

$$\langle Lw,u\rangle=\langle w,Lu\rangle$$

Here $Lu\in U$ because $L(U)\subseteq U$, and $w\in U^\perp$, so $\langle w,Lu\rangle=0$. Thus $\langle Lw,u\rangle=0$ for all $u\in U$, and $Lw\in U^\perp$.
:::

We are now ready to prove the spectral theorem.

::: Theorem 5 (Spectral Theorem)
For any self-adjoint operator $L:V\rightarrow V$ on an $\mathbb{R}$-inner product space $V$, there exists an orthonormal basis of $V$ consisting of eigenvectors of $L$. In particular, the corresponding eigenvalues are all real.
:::
::: Proof
We proceed by induction on $\dim V$. If $\dim V=0$, there is nothing to show. Suppose $\dim V\geq 1$. By [Corollary 3](#cor3){: data-lid="x5zd0" }, $L$ has an eigenvector, and dividing it by its norm, we obtain an eigenvector $v_1$ with $\lVert v_1\rVert=1$. Its eigenvalue $\lambda_1$ is real by [Lemma 2](#lem2){: data-lid="g4eay" }.

Let $U=\span v_1$. Then $L(U)\subseteq U$, so by [Lemma 4](#lem4){: data-lid="io0z1" }, $L(U^\perp)\subseteq U^\perp$. Since the inner product restricted to $U$ is non-degenerate, [§Bilinear Forms, ⁋Proposition 8](/en/math/linear_algebra/bilinear_form#prop8){: data-lid="mjjrs" } gives $V=U\oplus U^\perp$ and $\dim U^\perp=\dim V-1$. The restriction $L\vert_{U^\perp}:U^\perp\rightarrow U^\perp$ still satisfies $\langle Lw,w'\rangle=\langle w,Lw'\rangle$ for all $w,w'\in U^\perp$, so it is again self-adjoint on $U^\perp$. By the inductive hypothesis, there exists an orthonormal basis $\{v_2,\ldots, v_n\}$ of $U^\perp$ consisting of eigenvectors of $L\vert_{U^\perp}$.

These vectors are also eigenvectors of $L$, and $v_1$ is orthogonal to all of them because $v_1\in U$ and $v_2,\ldots, v_n\in U^\perp$. Therefore, $\{v_1,v_2,\ldots, v_n\}$ is an orthonormal basis of $V$ consisting of eigenvectors of $L$.
:::

In the language of matrices, the spectral theorem says that real symmetric matrices are orthogonally diagonalizable.

::: Corollary 6
For any real symmetric matrix $A$, there exist an orthogonal matrix $Q$ and a real diagonal matrix $D$ such that 

$$A=QDQ^t$$

Here, the diagonal entries of $D$ are the eigenvalues of $A$, and the columns of $Q$ are the corresponding orthonormal eigenvectors. 
:::
::: Proof
View $A$ as a self-adjoint operator on $\mathbb{R}^n$. By [Theorem 5](#thm5){: data-lid="w9szm" }, there exists an orthonormal basis $\{v_1,\ldots, v_n\}$ consisting of eigenvectors of $A$. Let $Av_i=\lambda_iv_i$, and consider the matrix $Q=(v_1\mid\cdots\mid v_n)$ whose columns are the $v_i$. Since the columns of $Q$ are orthonormal, $Q$ is an orthogonal matrix. ([§Inner Product Spaces, ⁋Definition 7](/en/math/linear_algebra/inner_product_spaces#def7){: data-lid="q6oue" }) Then 

$$AQ=(Av_1\mid\cdots\mid Av_n)=(\lambda_1v_1\mid\cdots\mid\lambda_nv_n)=QD$$

where $D=\diag(\lambda_1,\ldots,\lambda_n)$. Multiplying both sides on the right by $Q^t=Q^{-1}$, we obtain $A=QDQ^t$. 
:::

[Corollary 6](#cor6){: data-lid="a719k" } can be read geometrically. The matrix $Q^t$ passes to coordinates with respect to the orthonormal basis $\{v_1,\ldots,v_n\}$, $D$ multiplies the coordinates by the respective $\lambda_i$, and $Q$ returns to the original coordinates. Thus $A$ can be thought of as stretching by a factor of $\lambda_i$ along each of the mutually orthogonal directions $v_1,\ldots,v_n$; in this picture the $v_i$ are the eigenvectors of $A$ and the $\lambda_i$ are the corresponding eigenvalues. In particular, if $\lambda_i\neq 0$ for all $i$, this transformation sends the unit ball to an ellipsoid of the same dimension, and the product of the eigenvalues, $\det A$, is the (signed) factor by which the volume changes.

{% interactive Math/Linear_Algebra/Spectral_Theorem-1 width="18em" alt="The ellipse to which a symmetric matrix sends the unit circle" %}

In the figure above, the two axes remain orthogonal no matter how we change $b$, and this is no coincidence.

::: Corollary 7
Let $L$ be a self-adjoint operator on an $\mathbb{R}$-inner product space $V$, and let $v,w$ be eigenvectors corresponding to two distinct eigenvalues $\lambda\neq\mu$. Then $\langle v,w\rangle=0$. Therefore, $V$ decomposes into an orthogonal direct sum of eigenspaces.
:::
::: Proof
Since $L$ is self-adjoint, 

$$\lambda\langle v,w\rangle=\langle Lv,w\rangle=\langle v,Lw\rangle=\mu\langle v,w\rangle$$

and thus $(\lambda-\mu)\langle v,w\rangle=0$. Since $\lambda\neq\mu$, we have $\langle v,w\rangle=0$. Grouping the vectors of the orthonormal basis from [Theorem 5](#thm5){: data-lid="xih5t" } by their eigenvalues, we obtain an orthonormal basis for each eigenspace, and by the orthogonality just shown, distinct eigenspaces are orthogonal. 
:::

## Positive definite operator

Among self-adjoint operators, those whose eigenvalues are all positive deserve a separate name. 

::: Definition 8
A self-adjoint operator $L:V\rightarrow V$ on an $\mathbb{R}$-inner product space $V$ is said to be *positive semidefinite* if $\langle Lv,v\rangle\geq 0$ for all $v\in V$, and *positive definite* if $\langle Lv,v\rangle> 0$ for all $0\neq v\in V$.
:::

::: Proposition 9
A self-adjoint operator $L$ on an $\mathbb{R}$-inner product space $V$ is positive semidefinite if and only if all eigenvalues of $L$ are at least $0$, and positive definite if and only if all eigenvalues of $L$ are positive.
:::
::: Proof
By [Theorem 5](#thm5){: data-lid="sbxff" }, we can choose an orthonormal basis $\{v_1,\ldots, v_n\}$ of eigenvectors of $L$. Let $Lv_i=\lambda_iv_i$. For any $v=\sum_i a_iv_i$, we have 

$$\langle Lv,v\rangle=\left\langle\sum_i a_i\lambda_iv_i,\sum_j a_jv_j\right\rangle=\sum_i\lambda_ia_i^2$$

where the last equality follows from $\langle v_i,v_j\rangle=\delta_{ij}$. If all $\lambda_i\geq 0$, this value is always at least $0$. Conversely, if some $\lambda_i<0$, then taking $v=v_i$ gives $\langle Lv_i,v_i\rangle=\lambda_i<0$. Thus $L$ is positive semidefinite if and only if all its eigenvalues are at least $0$. The same argument shows that $\sum_i\lambda_ia_i^2>0$ for all $0\neq v$ if and only if all $\lambda_i>0$, which proves the assertion for positive definiteness.
:::

The matrix of a positive definite operator also has a concise decomposition in terms of triangular matrices. It is the form that the LU decomposition of a general square matrix, defined in [§Gaussian Elimination, ⁋Definition 8](/en/math/linear_algebra/Gaussian_elimination#def8){: data-lid="5e5z4" }, takes for symmetric positive definite matrices, where it becomes even simpler: only $L$ needs to be computed and the $U$ part comes for free, which cuts the amount of computation in half.

::: Proposition 10 (Cholesky Decomposition)
For a positive definite real symmetric matrix $A$, there exists a unique lower triangular matrix $L$ whose diagonal entries are all positive such that $A=LL^t$.
:::
::: Proof
We show existence by induction on the size $n$ of $A$. If $n=1$, then $A=(a)$ with $a>0$ by positive definiteness, so we may take $L=(\sqrt{a})$. Suppose $n\geq 2$ and write $A$ in block form as

$$A=\begin{pmatrix}\alpha&b^t\\ b&A'\end{pmatrix}$$

Here $\alpha=A_{11}>0$ by positive definiteness. The *Schur complement* $A''=A'-\alpha^{-1}bb^t$ is also positive definite, because for any $0\neq y\in\mathbb{R}^{n-1}$, setting $x=-\alpha^{-1}(b^ty)$ gives

$$\begin{pmatrix}x&y^t\end{pmatrix}A\begin{pmatrix}x\\ y\end{pmatrix}=\alpha x^2+2x(b^ty)+y^tA'y=y^tA''y$$

and the left-hand side is positive by the positive definiteness of $A$. By the inductive hypothesis, $A''=L'L'^t$ for some lower triangular matrix $L'$ with positive diagonal entries, and setting

$$L=\begin{pmatrix}\sqrt{\alpha}&0\\ \alpha^{-1/2}b&L'\end{pmatrix}$$

gives

$$LL^t=\begin{pmatrix}\alpha&b^t\\ b&\alpha^{-1}bb^t+L'L'^t\end{pmatrix}=\begin{pmatrix}\alpha&b^t\\ b&A'\end{pmatrix}=A$$

and the diagonal entries of $L$ are all positive. Uniqueness follows because the first column is forced to consist of $\sqrt{\alpha}$ and $\alpha^{-1/2}b$, and $L'$ is unique by induction.
:::


---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---
