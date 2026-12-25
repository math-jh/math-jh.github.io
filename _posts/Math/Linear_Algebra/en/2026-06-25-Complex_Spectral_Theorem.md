---
title: "Complex Spectral Theorem"
description: "We define normal operators on complex inner product spaces and prove the complex spectral theorem, which shows that they are diagonalized by an orthonormal basis. We also show that the eigenvalues of self-adjoint operators are real and that those of unitary operators lie on the unit circle."
excerpt: "The Schur decomposition and unitary diagonalization of normal operators"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/complex_spectral_theorem
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-25

weight: 25
translated_at: 2026-06-26T21:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Spectral Theorem](/en/math/linear_algebra/spectral_theorem){: data-lid="osc4r" }, we saw that the self-adjoint operators on an $\mathbb{R}$-inner product space are precisely the ones diagonalized by an orthonormal basis, and that the proof required passing to $\mathbb{C}$. We now examine what the spectral theorem says for complex matrices.

## Self-Adjoint and Normal Operators

As in the real case, the first step is to give a name to operators that coincide with their own adjoint.

::: Definition 1
A linear operator $L:V\rightarrow V$ on a complex inner product space $V$ is called *self-adjoint*, or *Hermitian*, if $L=L^\ast$, that is, $\langle Lv,w\rangle=\langle v,Lw\rangle$ for all $v,w\in V$.
:::

In other words, when we carry $V^\ast$ over to $V$ via the isomorphism given by the inner product, the dual operator $L^\ast: V^\ast\rightarrow V^\ast$ becomes $L$ itself. For real matrices this condition gave symmetric matrices; the only difference in the complex case is that the transpose is replaced by the conjugate transpose. It may be somewhat confusing that $L^\ast$ now denotes both the conjugate transpose and the dual map. As we saw above, however, the two really do coincide once we identify $V$ with $V^\ast$ via the isomorphism given by the complex inner product, so this does little harm.

One difference from the real case is that self-adjoint operators are *not* the only operators diagonalized by an orthonormal basis. To capture all of them, we need the following generalization.

::: Definition 2
A linear operator $L:V\rightarrow V$ on a complex inner product space $V$ is called a *normal operator* if

$$LL^\ast=L^\ast L$$
:::

In particular, self-adjoint operators are normal since $LL^\ast=L^2=L^\ast L$, and so are unitary operators. ([§Complex Inner Product Spaces, ⁋Definition 6](/en/math/linear_algebra/complex_inner_product_spaces#def6){: data-lid="5btee" }) *Skew-Hermitian* operators, which satisfy $L^\ast=-L$, are also normal since $LL^\ast=-L^2=L^\ast L$. Normal operators thus form a broad class containing many special cases, and the goal of this post is to show that they are precisely the operators diagonalized by an orthonormal basis.

## Schur Decomposition

On a complex inner product space, every linear operator can be brought to upper triangular form by an orthonormal basis. This is the Schur decomposition. For a normal operator the upper triangular matrix is automatically diagonal, which recovers the complex spectral theorem.

::: Theorem 3 (Schur)
For any linear operator $L:V\rightarrow V$ on a complex inner product space $V$, there exists an orthonormal basis of $V$ with respect to which the matrix representation of $L$ is upper triangular. In the language of matrices, for any $A\in\Mat_n(\mathbb{C})$ there exist a unitary matrix $U$ and an upper triangular matrix $T$ such that $A=UTU^\ast$.
:::
::: Proof
We proceed by induction on $\dim V$. We need to show that $V$ has an orthonormal basis $\{e_1,\ldots,e_n\}$ such that $Le_j\in\span(e_1,\ldots,e_j)$ for each $j$. The case $\dim V\leq 1$ is trivial, so let $\dim V=n\geq 2$.

The characteristic polynomial of $L^\ast$ has degree at least $1$, so by [§Characteristic Polynomial, ⁋Theorem 8](/en/math/linear_algebra/characteristic_polynomial#thm8){: data-lid="xqzr1" } it has a root. Thus $L^\ast$ has an eigenvector $e_n$ with $\lVert e_n\rVert=1$ for some eigenvalue $\mu$. Let $W=(\span e_n)^\perp$ be the orthogonal complement in $V$ of the line spanned by $e_n$. For $w\in W$,

$$\langle Lw,e_n\rangle=\langle w,L^\ast e_n\rangle=\langle w,\mu e_n\rangle=\mu\langle w,e_n\rangle=0$$

so $Lw\in W$. That is, $W$ is invariant under $L$, and we may view $L\vert_W$ as a linear operator on $W$. By the induction hypothesis, $W$ has an orthonormal basis $\{e_1,\ldots,e_{n-1}\}$ such that $Le_j\in\span(e_1,\ldots,e_j)$ for each $j\leq n-1$.

Then $\{e_1,\ldots,e_n\}$ is an orthonormal basis of $V$. We have $Le_j\in\span(e_1,\ldots,e_j)$ for $j<n$, and for $j=n$ we trivially have $Le_n\in V=\span(e_1,\ldots,e_n)$. Thus the matrix representation of $L$ with respect to this basis is upper triangular. If $U$ is the matrix whose columns are the vectors of this basis, then $U$ is unitary ([§Complex Inner Product Spaces, ⁋Definition 6](/en/math/linear_algebra/complex_inner_product_spaces#def6){: data-lid="m9l4l" }) and $U^\ast AU=T$ is upper triangular, so $A=UTU^\ast$.
:::

The upper triangular matrix $T$ is similar to $A$, so it has the same characteristic polynomial, and the characteristic polynomial of an upper triangular matrix is $\prod_i(\x-T_{ii})$; thus the diagonal entries $T_{11},\ldots,T_{nn}$ of $T$ are exactly the eigenvalues of $A$, counted with multiplicity. The Schur decomposition says that a unitary transformation alone suffices to display the eigenvalues of any complex matrix on the diagonal.

If the given matrix is moreover normal, this upper triangular matrix is in fact diagonal.

::: Corollary 4
A normal matrix $A\in\Mat_n(\mathbb{C})$ is diagonalized by a unitary matrix.
:::
::: Proof
By [Theorem 3](#thm3){: data-lid="scc8a" }, we can write $A=UTU^\ast$ with $T$ upper triangular, and we need to show that $T$ is diagonal if $A$ is normal. Since $U$ is unitary, $T=U^\ast AU$ is also normal, and we show by induction on the rows of $T$ that an upper triangular normal matrix $T$ is diagonal.

Since $T$ is upper triangular, its first column is $(T_{11},0,\ldots,0)^t$, and thus $\lVert Te_1\rVert^2=\lvert T_{11}\rvert^2$. On the other hand, the first column of $T^\ast$ is the conjugate of the first row of $T$, so $\lVert T^\ast e_1\rVert^2=\sum_{j}\lvert T_{1j}\rvert^2$. Since $T$ is normal,

$$\lVert Te_1\rVert^2=\langle Te_1,Te_1\rangle=\langle e_1,T^\ast Te_1\rangle=\langle e_1,TT^\ast e_1\rangle=\langle T^\ast e_1,T^\ast e_1\rangle=\lVert T^\ast e_1\rVert^2$$

and thus $\lvert T_{11}\rvert^2=\sum_{j}\lvert T_{1j}\rvert^2$, so $T_{1j}=0$ for $j>1$. That is, every entry of the first row other than the diagonal one is $0$. Removing the first row and the first column of $T$ therefore leaves an $(n-1)\times(n-1)$ upper triangular normal matrix, which is diagonal by induction, and hence $T$ itself is diagonal. Therefore $A=UTU^\ast$ is a unitary diagonalization.
:::

The Schur decomposition contrasts nicely with [§Jordan Canonical Form](/en/math/linear_algebra/Jordan_canonical_form){: data-lid="blwr3" }. The Jordan canonical form uses a change of basis that is generally not unitary to put a matrix into a canonical block form, whereas the Schur decomposition insists on a unitary change of basis, giving up the canonical form and settling for an upper triangular one. The latter has the advantage of numerical stability, because orthonormality is preserved, and is frequently used in applications.

## Complex Spectral Theorem

The unitary diagonalization of normal matrices is a direct consequence of [Theorem 3](#thm3){: data-lid="kot0j" }. More precisely, the complex version of the spectral theorem shows that normal operators are exactly the operators diagonalized by an orthonormal basis.

::: Theorem 5 (Complex Spectral Theorem)
A linear operator $L:V\rightarrow V$ on a complex inner product space $V$ is normal if and only if there exists an orthonormal basis of $V$ consisting of eigenvectors of $L$.
:::
::: Proof
If $L$ is normal, then it is clear from [Corollary 4](#cor4){: data-lid="sibgn" } that $L$ is diagonalized by an orthonormal basis, so the point is the converse. Suppose there exists an orthonormal basis $\{v_1,\ldots,v_n\}$ consisting of eigenvectors of $L$, with $Lv_i=\lambda_i v_i$. Then by [§Complex Inner Product Spaces, ⁋Proposition 5](/en/math/linear_algebra/complex_inner_product_spaces#prop5){: data-lid="8mdl2" }, the matrix representation of $L^\ast$ with respect to this basis is $\diag(\bar{\lambda}_1,\ldots,\bar{\lambda}_n)$. Since diagonal matrices commute, $LL^\ast=L^\ast L$, and therefore $L$ is normal.
:::

In the language of matrices, this theorem is, as the proof shows, a statement about the unitary diagonalization of normal matrices.

::: Corollary 6
A matrix $A\in\Mat_n(\mathbb{C})$ is normal if and only if there exist a unitary matrix $U$ and a diagonal matrix $D$ such that

$$A=UDU^\ast$$

In this case, the diagonal entries of $D$ are the eigenvalues of $A$, and the columns of $U$ are the corresponding orthonormal eigenvectors.
:::

## Special Cases

As explained above, self-adjoint operators and unitary operators are normal operators, so by [Theorem 5](#thm5){: data-lid="k5fdw" } they are all diagonalized by an orthonormal basis. What sets them apart is the special form of the resulting diagonal matrix.

::: Proposition 7
All eigenvalues of a self-adjoint operator on a complex inner product space are real, and all eigenvalues of a unitary operator have absolute value $1$.
:::
::: Proof
Let $L$ be self-adjoint and let $Lv=\lambda v$ with $v\neq 0$. We can compute $\langle Lv,v\rangle=\langle v, Lv\rangle$ in two ways. First, using linearity in the second variable,

$$\langle v,Lv\rangle=\langle v,\lambda v\rangle=\lambda\lVert v\rVert^2$$

On the other hand, using conjugate-linearity in the first variable,

$$\langle Lv,v\rangle=\langle\lambda v,v\rangle=\bar{\lambda}\lVert v\rVert^2$$

Comparing the two expressions gives $\lambda\lVert v\rVert^2=\bar{\lambda}\lVert v\rVert^2$, and since $\lVert v\rVert^2>0$ we get $\lambda=\bar{\lambda}$, i.e., $\lambda$ is real.

For the second statement, let $L$ be unitary and let $Lv=\lambda v$ with $v\neq 0$. A unitary operator preserves the inner product, so

$$\lVert v\rVert^2=\langle Lv,Lv\rangle=\langle\lambda v,\lambda v\rangle=\bar{\lambda}\lambda\lVert v\rVert^2=\lvert\lambda\rvert^2\lVert v\rVert^2$$

and since $\lVert v\rVert^2>0$ we get $\lvert\lambda\rvert^2=1$, i.e., $\lvert\lambda\rvert=1$.
:::

The complex spectral theorem contains the real version, [§Spectral Theorem, ⁋Theorem 5](/en/math/linear_algebra/spectral_theorem#thm5){: data-lid="x8ljq" }, as a special case. Indeed, a real symmetric matrix $A$ has real entries, so $A^\ast=\bar{A}^t=A^t=A$ when it is regarded as a complex matrix. It is therefore self-adjoint over the complex numbers as well, and all its eigenvalues are real by [Proposition 7](#prop7){: data-lid="71nsi" }. For a real eigenvalue $\lambda$, the matrix $A-\lambda I$ is real, so its kernel has the same dimension over the real numbers, and we can choose real eigenvectors to form an orthonormal basis.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---
