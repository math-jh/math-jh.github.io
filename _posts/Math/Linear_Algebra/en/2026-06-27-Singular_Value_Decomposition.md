---
title: "Singular Value Decomposition"
description: "We define the singular values of an arbitrary real matrix through the spectral decomposition of its product with its transpose, and construct the singular value decomposition as a product of orthogonal and diagonal matrices. We then use it to define the pseudoinverse of a general matrix."
excerpt: "The singular value decomposition of arbitrary real matrices and the general pseudoinverse"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/singular_value_decomposition
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-27

weight: 26
translated_at: 2026-06-27T20:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The tools we have discussed so far all apply to $n\times n$ matrices, i.e., to linear operators. A general $m\times n$ matrix is not square, so we cannot speak directly of its eigenvalues or its diagonalization. In this post, we discuss the singular value decomposition, which writes an arbitrary real matrix as a product of two orthogonal matrices and one diagonal matrix. The starting point is the observation that $A^tA$ is a real symmetric matrix for any $A$, so the spectral theorem applies to it.

## Singular Value Decomposition

::: Proposition 1
For any matrix $A\in\Mat_{m\times n}(\mathbb{R})$, the matrix $A^tA\in\Mat_n(\mathbb{R})$ is a positive semidefinite self-adjoint operator. In particular, all eigenvalues of $A^tA$ are non-negative real numbers.
:::
::: Proof
Since $(A^tA)^t=A^t(A^t)^t=A^tA$, the matrix $A^tA$ is symmetric, i.e., a self-adjoint operator on $\mathbb{R}^n$. Moreover, for any $v\in\mathbb{R}^n$,

$$\langle A^tAv,v\rangle=\langle Av,Av\rangle=\lVert Av\rVert^2\geq 0$$

so $A^tA$ is positive semidefinite. ([§Spectral Theorem, ⁋Definition 8](/en/math/linear_algebra/spectral_theorem#def8){: data-lid="ultrl" }) Therefore, by [§Spectral Theorem, ⁋Proposition 9](/en/math/linear_algebra/spectral_theorem#prop9){: data-lid="zkvp6" }, all eigenvalues of $A^tA$ are at least $0$.
:::

Since the eigenvalues of $A^tA$ are all non-negative, we can take their square roots.

::: Definition 2
For a matrix $A\in\Mat_{m\times n}(\mathbb{R})$, write the eigenvalues of $A^tA$, counted with multiplicity, as $\sigma_1^2\geq\sigma_2^2\geq\cdots\geq\sigma_n^2\geq 0$. The non-negative real numbers $\sigma_i=\sqrt{\sigma_i^2}$ are called the *singular values* of $A$.
:::

Our main result is the following.

::: Theorem 3 (Singular Value Decomposition)
For any matrix $A\in\Mat_{m\times n}(\mathbb{R})$, there exist orthogonal matrices $U\in\Mat_m(\mathbb{R})$, $V\in\Mat_n(\mathbb{R})$ and an $m\times n$ diagonal matrix $\Sigma$, whose $(i,i)$-entry is the singular value $\sigma_i$ of $A$ and whose remaining entries are $0$, such that

$$A=U\Sigma V^t$$
:::
::: Proof
By [Proposition 1](#prop1){: data-lid="aqnpm" }, $A^tA$ is self-adjoint, so by [§Spectral Theorem, ⁋Theorem 5](/en/math/linear_algebra/spectral_theorem#thm5){: data-lid="faehg" }, there exists an orthonormal basis $\{v_1,\ldots, v_n\}$ of $\mathbb{R}^n$ consisting of eigenvectors of $A^tA$. Order the eigenvalues as $\sigma_1^2\geq\cdots\geq\sigma_n^2\geq 0$, and suppose $\sigma_1,\ldots,\sigma_r$ are positive and $\sigma_{r+1}=\cdots=\sigma_n=0$. That is, $A^tAv_i=\sigma_i^2v_i$.

For each $1\leq i\leq r$, define

$$u_i=\frac{1}{\sigma_i}Av_i\in\mathbb{R}^m$$

Then for $1\leq i,j\leq r$,

$$\langle u_i,u_j\rangle=\frac{1}{\sigma_i\sigma_j}\langle Av_i,Av_j\rangle=\frac{1}{\sigma_i\sigma_j}\langle A^tAv_i,v_j\rangle=\frac{\sigma_i^2}{\sigma_i\sigma_j}\langle v_i,v_j\rangle=\frac{\sigma_i}{\sigma_j}\delta_{ij}=\delta_{ij}$$

so $\{u_1,\ldots, u_r\}$ is an orthonormal set in $\mathbb{R}^m$, and we can extend it to an orthonormal basis $\{u_1,\ldots, u_m\}$ of $\mathbb{R}^m$. ([§Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="8ff95" }, [§Inner Product Spaces, §§Orthonormal Bases](/en/math/linear_algebra/inner_product_spaces#orthonormal-bases){: data-lid="4wm8i" }) 

On the other hand, for $r<i\leq n$,

$$\lVert Av_i\rVert^2=\langle Av_i,Av_i\rangle=\langle A^tAv_i,v_i\rangle=\sigma_i^2\langle v_i,v_i\rangle=0$$

so $Av_i=0$. Now let $U=(u_1\mid\cdots\mid u_m)$ be the matrix with columns $u_i$ and $V=(v_1\mid\cdots\mid v_n)$ the matrix with columns $v_i$; both are orthogonal matrices since their columns are orthonormal. Let $\Sigma$ be the $m\times n$ diagonal matrix whose $(i,i)$-entry is $\sigma_i$ ($1\leq i\leq r$) and whose remaining entries are $0$. We compare the $i$-th columns of $AV$ and $U\Sigma$. For $1\leq i\leq r$ we have

$$Av_i=\sigma_iu_i$$

and the $i$-th column of $U\Sigma$ is also $\sigma_iu_i$. For $i>r$ we have $Av_i=0$, and the $i$-th column of $U\Sigma$ is also $0$ because the $i$-th column of $\Sigma$ is $0$. Therefore $AV=U\Sigma$, and since $V$ is orthogonal, multiplying both sides on the right by $V^t=V^{-1}$ yields $A=U\Sigma V^t$.
:::

Read geometrically, [§Spectral Theorem, ⁋Corollary 6](/en/math/linear_algebra/spectral_theorem#cor6){: data-lid="t2h1o" } says that a symmetric matrix stretches space along mutually orthogonal eigenvector directions, each by the factor given by its eigenvalue, so it can be thought of as sending the unit ball to an ellipsoid. The singular value decomposition $A=U\Sigma V^t$ extends this picture to arbitrary matrices: any linear map $A$ is the composition of a rotation or reflection with respect to an orthonormal basis, a scaling by $\sigma_i$ along each axis, and another rotation or reflection. Unlike in the symmetric case, however, the stretching directions in the domain and the codomain differ: they are the columns $v_i$ of $V$ in the domain and the columns $u_i$ of $U$ in the codomain. These are called the *right singular vectors* and the *left singular vectors*, and they are eigenvectors of $A^tA$ and $AA^t$, respectively.

{% diagram Math/Linear_Algebra/Singular_Value_Decomposition-1.svg width="41.93em" alt="The unit circle passing through V^t, Σ, U in turn" %}

The singular value decomposition also lets us express the rank of a matrix in terms of its singular values.

::: Corollary 4
The rank of a matrix $A\in\Mat_{m\times n}(\mathbb{R})$ equals the number of its singular values different from $0$.
:::
::: Proof
Write $A=U\Sigma V^t$. Since $U,V$ are invertible, $\rank A=\rank\Sigma$. The only entries of $\Sigma$ different from $0$ are the positive singular values $\sigma_1,\ldots,\sigma_r$, and these lie in distinct rows and columns. Hence exactly $r$ columns of $\Sigma$ are different from $0$, and they are linearly independent. Therefore $\rank A=r$.
:::

## General Pseudoinverse

In [§Least Squares Method, ⁋Definition 7](/en/math/linear_algebra/least_squares_method#def7){: data-lid="fimxb" }, we defined the pseudoinverse when $A$ has full column rank or full row rank, and mentioned that the general definition uses the singular value decomposition. We now give that definition.

::: Definition 5
Let $A=U\Sigma V^t$ be a singular value decomposition of a matrix $A\in\Mat_{m\times n}(\mathbb{R})$. Let $\Sigma^+$ be the $n\times m$ diagonal matrix whose $(i,i)$-entry is $1/\sigma_i$ for each positive singular value $\sigma_i$ in $\Sigma$ and whose remaining entries are $0$. Then the *Moore-Penrose pseudoinverse* of $A$ is defined by

$$A^+=V\Sigma^+U^t$$
:::

For this to make sense, we must check that the definition does not depend on the choice of singular value decomposition. This follows from the next proposition.

::: Proposition 6
The matrix $A^+$ of [Definition 5](#def5){: data-lid="n9ovz" } satisfies all four conditions

$$AA^+A=A,\quad A^+AA^+=A^+,\quad (AA^+)^t=AA^+,\quad (A^+A)^t=A^+A$$
:::
::: Proof
The product $\Sigma\Sigma^+$ is the $m\times m$ diagonal matrix whose $(i,i)$-entry is $1$ for $1\leq i\leq r$ and whose remaining entries are $0$, and $\Sigma^+\Sigma$ is the $n\times n$ diagonal matrix defined in the same way. Both are symmetric, and one checks entry by entry that $\Sigma\Sigma^+\Sigma=\Sigma$ and $\Sigma^+\Sigma\Sigma^+=\Sigma^+$. Since $A=U\Sigma V^t$, $A^+=V\Sigma^+U^t$, and $U^tU=I$, $V^tV=I$, we have

$$AA^+=U\Sigma V^tV\Sigma^+U^t=U(\Sigma\Sigma^+)U^t,\qquad A^+A=V(\Sigma^+\Sigma)V^t$$

Since $\Sigma\Sigma^+$ and $\Sigma^+\Sigma$ are symmetric, $AA^+$ and $A^+A$ are also symmetric, which establishes the third and fourth conditions. Moreover,

$$AA^+A=U(\Sigma\Sigma^+)U^tU\Sigma V^t=U(\Sigma\Sigma^+\Sigma)V^t=U\Sigma V^t=A$$

and similarly

$$A^+AA^+=V(\Sigma^+\Sigma)V^tV\Sigma^+U^t=V(\Sigma^+\Sigma\Sigma^+)U^t=V\Sigma^+U^t=A^+$$

so the first and second conditions also hold.
:::

We saw in [§Least Squares Method, ⁋Definition 7](/en/math/linear_algebra/least_squares_method#def7){: data-lid="j55ph" } that these four conditions uniquely determine $A^+$. Hence the matrix $A^+$ of [Definition 5](#def5){: data-lid="a6ok6" } is well-defined, independently of the choice of singular value decomposition, and the two definitions agree in the full-rank case. For example, if $A$ has full column rank, then $A^tA$ is invertible, and one can verify directly from

$$\bigl((A^tA)^{-1}A^t\bigr)A=I_n,\qquad A\bigl((A^tA)^{-1}A^t\bigr)=A(A^tA)^{-1}A^t$$

that the matrix $(A^tA)^{-1}A^t$ satisfies all four conditions above. Here $\bigl((A^tA)^{-1}\bigr)^t=(A^tA)^{-1}$ because $A^tA$ is symmetric, and thus $A(A^tA)^{-1}A^t$ is symmetric as well.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  

---
