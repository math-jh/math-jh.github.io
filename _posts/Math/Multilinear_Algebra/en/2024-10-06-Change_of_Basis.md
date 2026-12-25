---
title: "Change of Basis"
description: "We treat change of basis, first defining square matrices and proving that they form an associative algebra. We then explain change-of-basis matrices for modules, together with the notions of equivalent and similar matrices."
excerpt: "Square matrices and change-of-basis matrices, equivalent and similar matrices"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/change_of_basis
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-10-06
weight: 8
translated_at: 2026-09-25T15:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-24T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Square Matrices

::: Definition 1
An $I\times I$ matrix is called a *square matrix*. The collection of these matrices is denoted by $\Mat_I(A)$.
:::

When $I$ is a finite set and $A$ is commutative, $\Mat_{n}(A)$ has a special property: it is not only an $A$-module, but also carries a multiplication. That is, $\Mat_{n}(A)$ is an $A$-algebra. 

::: Proposition 2
In this setting, $\Mat_n(A)$ is a unital associative algebra.
:::
::: Proof
We have already verified in [§Matrices, §§Matrix Multiplication](/en/math/multilinear_algebra/matrices#matrix-multiplication){: data-lid="qpbzv" } that $\Mat_n(A)$ is an associative $A$-algebra. One can check that its multiplicative identity is the identity matrix

$$I_n=\begin{pmatrix}1&0&\cdots&0\\0&1&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&1\end{pmatrix}$$
:::

$\Mat_n(A)$ has a canonical basis $(E_{ij})$, and its structure constants with respect to this basis are given by the formula

$$E_{ij}E_{hk}=\delta_{jh}E_{ik}$$

::: Definition 3
The collection of elements of $\Mat_n(A)$ that have a multiplicative inverse is denoted by $\GL_n(A)$. 
:::

Fix a basis $\mathcal{B}=(e_i)_{i\in I}$ of a free $A$-module $M$, and let $\lvert I\rvert=n$. Then for any $u\in \End_{\lMod{A}}(M)$, we have $[u]_{\mathcal{B}}^\mathcal{B}\in\Mat_n(A)$, and if $u$ is an isomorphism, then $[u]_{\mathcal{B}}^\mathcal{B}\in\GL_n(A)$ by [§Matrices and Linear Maps, ⁋Corollary 4](/en/math/multilinear_algebra/matrices_and_linear_maps#cor4){: data-lid="98wrl" }. By [§Dual Spaces, ⁋Proposition 5](/en/math/multilinear_algebra/dual_spaces#prop5){: data-lid="oze3w" } and [§Matrices and Linear Maps, ⁋Proposition 5](/en/math/multilinear_algebra/matrices_and_linear_maps#prop5){: data-lid="rsngm" }, we then have

$$\bigl([u^{-1}]_{\mathcal{B}}^\mathcal{B}\bigr)^t=\bigl(\bigl[u^t\bigr]_{\mathcal{B}^\ast}^{\mathcal{B}^\ast}\bigr)^{-1}$$

## Change of Basis

::: Proposition 4
Let $M$ be an $A$-module with a finite basis $\mathcal{B}=(e_i)_{i\in I}$. Then the family

$$e_i'=\sum_{j=1}^n a_{ji}e_j,\qquad 1\leq i\leq n$$

is a basis of $M$ if and only if the square matrix $(a_{ji})$ has an inverse.
:::
::: Proof
Let $u\in\End_{\lMod{A}}(M)$ be the linear map defined by

$$u:e_i\mapsto e_i'=\sum_{j=1}^n a_{ji}e_j$$

The given matrix $(a_{ji})$ is simply the matrix representation $[u]_{\mathcal{B}}^\mathcal{B}\in\Mat_n(A)$ of $u$ with respect to $\mathcal{B}$. This matrix has an inverse if and only if $u$ is an isomorphism, which in turn holds if and only if $(u(e_i))_{i\in I}$ is a basis of $M$. 
:::

In contrast to the proof above, the matrix $(a_{ji})$ can also be regarded as the matrix representation of the identity map $\id_M:M \rightarrow M$ with respect to two different bases. Write $\mathcal{B}'$ for the basis $(e_i')$. Since 

$$\id_M(e_i')=\sum_{j=1}^n a_{ji}e_j$$

we have

$$([\id_M]^{\mathcal{B}'}_\mathcal{B})=(\langle \id_M(e_i'), e_j^\ast\rangle)_{(j,i)\in I\times I}=(a_{ji})_{(j,i)\in I\times I}$$

From this point of view, the matrix is also called the *change-of-basis matrix* from $\mathcal{B}'$ to $\mathcal{B}$. 

More generally, the following holds.

::: Proposition 5
Let $M,N$ be two $A$-modules with finite bases $\mathcal{B}=(e_i)_{i\in I}$ and $\mathcal{C}=(f_j)_{j\in J}$ respectively, and let $u:M \rightarrow N$ be an $A$-linear map. For any other bases $\mathcal{B}'=(e_i')_{i\in I}$ of $M$ and $\mathcal{C}'=(f_j')_{j\in J}$ of $N$, the equation

$$[u]_{\mathcal{C}'}^{\mathcal{B}'}=[\id_N]^\mathcal{C}_{\mathcal{C}'}[u]^\mathcal{B}_\mathcal{C}[\id_M]^{\mathcal{B}'}_{\mathcal{B}}$$

holds.
:::

## Similar Matrices

::: Definition 6
Two $m\times n$ matrices $X, X'$ are said to be *equivalent* if there exist square matrices $P\in\GL_m(A)$ and $Q\in\GL_n(A)$ such that $X'=PXQ$. 
:::

In the same vein as the discussion preceding [Definition 6](#def6){: data-lid="uxnic" }, it is better to consider the following equivalence relation, which is finer than equivalence of matrices.

::: Definition 7
Two $n\times n$ matrices $X, X'$ are said to be *similar* if there exists a square matrix $P\in\GL_n(A)$ such that $X'=PXP^{-1}$. 
:::

Setting $M=N$, $\mathcal{B}=\mathcal{C}$, and $\mathcal{B}'=\mathcal{C}'$ in [Proposition 5](#prop5){: data-lid="gde8w" } above, we see that the matrix representations of an element $u$ of $\End_{\lMod{A}}(M)$ with respect to different bases are similar to each other. 

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
