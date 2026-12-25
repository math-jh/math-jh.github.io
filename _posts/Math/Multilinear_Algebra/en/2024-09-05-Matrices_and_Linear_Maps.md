---
title: "Matrices and Linear Maps"
description: "We define matrices as coordinate representations of linear maps and show that matrix multiplication corresponds to composition of linear maps. We treat the relationship between linear maps on free modules and their matrix representations systematically."
excerpt: "Matrix representations of linear maps between free modules, and coordinate representations"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/matrices_and_linear_maps
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-09-05
weight: 7
translated_at: 2026-06-01T17:00:07+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-23T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Coordinate Representation

We now examine the relationship between matrices and linear maps. This can be regarded as a generalization of [\[Linear Algebra\] §Fundamental Theorem of Linear Algebra, ⁋Theorem 5](/en/math/linear_algebra/ftla#thm5){: data-lid="5u97v" }.

Let $M$ be a free $A$-module, and fix a basis $\mathcal{B}=(e_i)_{i\in I}$ of $M$. Then any $x\in M$ can be written as

$$x=\sum_{i\in I} x_i e_i,\qquad x_i\in A$$

The column vector $(x_{i0})_{(i,0)\in I\times\{0\}}$ formed by the coefficients $x_i$ of the $e_i$ in this linear combination is called the *coordinate representation of $x$ with respect to $\mathcal{B}$* and is denoted by $[x]_\mathcal{B}$. It is also worth noting that, in terms of the coordinate forms, $x_i$ is given simply by the formula

$$x_i=\langle x,e_i^\ast\rangle\tag{1}$$

(See [§Dual Spaces, ⁋Definition 6](/en/math/multilinear_algebra/dual_spaces#def6){: data-lid="y8nzd" }.)

## Matrix Representation of Linear Maps

For the remainder of this post, let $M,N$ be two free $A$-modules, and fix bases $\mathcal{B}=(e_i)_{i\in I}$, $\mathcal{C}=(f_j)_{j\in J}$ of $M$ and $N$ respectively.

::: Definition 1
In the above setting, let $u:M \rightarrow N$ be an arbitrary $A$-linear map. The *matrix representation* of $u$ is the matrix

$$[u]_\mathcal{C}^\mathcal{B}=(f_j^\ast(u(e_i)))_{(j,i)\in J\times I}=(\langle u(e_i), f_j^\ast\rangle)_{(j,i)\in J\times I}$$

:::

We begin with the following.

::: Proposition 2
The $i$-th column of the matrix representation $[u]_\mathcal{C}^\mathcal{B}$ of a linear map $u:M \rightarrow N$ equals the coordinate representation $[u(e_i)]_\mathcal{C}$ of $u(e_i)$ with respect to $\mathcal{C}$.
:::
::: Proof
By definition, the $i$-th column of $[u]_\mathcal{C}^\mathcal{B}$ is

$$(f_j^\ast(u(e_i)))_{j\in J}=(\langle u(e_i), f_j^\ast\rangle)_{j\in J}$$

By equation (1), the $j$-th component of this column vector is precisely the coefficient of $f_j$ when $u(e_i)$ is expressed as a linear combination of the basis $\mathcal{C}$.
:::

If $v:M \rightarrow N$ is another $A$-linear map, one can check that

$$[u+v]_\mathcal{C}^\mathcal{B}=[u]_\mathcal{C}^\mathcal{B}+[v]_\mathcal{C}^\mathcal{B}$$

Also, if $\alpha$ lies in the center of $A$, then $\alpha u$ is an $A$-linear map, and its matrix representation is given by

$$[\alpha u]_\mathcal{C}^\mathcal{B}=\alpha[u]_\mathcal{C}^\mathcal{B}$$

In summary, $u\mapsto [u]_\mathcal{C}^\mathcal{B}$ is a $Z(A)$-module homomorphism from $\Hom_{\lMod{A}}(M,N)$ to $\Mat_{J\times I}(A)$. This $Z(A)$-linear map is injective, since $u=0$ if and only if $u(e_i)=0$ for all $i\in I$. Moreover, if $J$ is a finite set, then it is a $Z(A)$-isomorphism: its inverse sends an arbitrary element $(x_{ji})$ of $\Mat_{J\times I}(A)$ to the map $u\in\Hom_\lMod{A}(M,N)$ defined by

$$u(e_i)=\sum_{j\in J} x_{ji} f_j$$

## Product of Matrix Representations

We have already seen how to define the product of two matrices. As in [\[Linear Algebra\] §Fundamental Theorem of Linear Algebra, ⁋Theorem 5](/en/math/linear_algebra/ftla#thm5){: data-lid="21nb7" }, this product corresponds to the composition of linear maps. We first prove the following proposition.

::: Proposition 3
If $A$ is commutative and $I,J$ are finite sets, then for any linear map $u:M \rightarrow N$ and any $x\in M$, the equation

$$[u(x)]_\mathcal{C}=[u]_\mathcal{C}^\mathcal{B}[x]_\mathcal{B}$$

holds.
:::
::: Proof
The right-hand side is a column vector, and by equation (2) of [§Matrices, §§Matrix Multiplication](/en/math/multilinear_algebra/matrices#matrix-multiplication){: data-lid="e123n" }, its $j$-th component is

$$\left([u]_\mathcal{C}^\mathcal{B}[x]_\mathcal{B}\right)_{j0}=\sum_{i\in I}\left([u]_\mathcal{C}^\mathcal{B}\right)_{ji}\left([x]_\mathcal{B}\right)_{i0}=\sum_{i\in I}\left\langle u(e_i),f_j^\ast\right\rangle \left\langle x,e_i^\ast\right\rangle$$

As for the left-hand side, since $x=\sum_{i\in I}x_i e_i$, the $j$-th component of $[u(x)]_\mathcal{C}$ is

$$\langle u(x),f_j^\ast\rangle=\left\langle u\left(\sum_{i\in I} x_i e_i\right), f_j^\ast\right\rangle=\left\langle \sum_{i\in I} x_i u(e_i), f_j^\ast\right\rangle=\sum_{i\in I}x_i\langle u(e_i),f_j^\ast\rangle=\sum_{i\in I}\left\langle u(e_i),f_j^\ast\right\rangle \left\langle x,e_i^\ast\right\rangle$$

which gives the desired result.
:::

Combining this with [Proposition 2](#prop2){: data-lid="3b8cl" }, we obtain the following.

::: Corollary 4
Suppose $A$ is commutative, let $M,N,L$ be three $A$-modules, and fix finite bases $\mathcal{B}=(e_i)_{i\in I},\mathcal{C}=(f_j)_{j\in J},\mathcal{D}=(g_k)_{k\in K}$ of them. Then for any linear maps $u:M \rightarrow N$, $v:N \rightarrow L$, the equation

$$[v \circ u]_\mathcal{D}^\mathcal{B}=[v]_\mathcal{D}^\mathcal{C}[u]_\mathcal{C}^\mathcal{B}$$

holds.
:::
::: Proof
For any $x\in M$, we have

$$[v \circ u]_\mathcal{D}^\mathcal{B}[x]_\mathcal{B}=[(v \circ u)(x)]_\mathcal{D}=[v(u(x))]_\mathcal{D}=[v]_\mathcal{D}^\mathcal{C}[u(x)]_\mathcal{C}=[v]_\mathcal{D}^\mathcal{C}[u]_\mathcal{C}^\mathcal{B}[x]_\mathcal{B}$$

so the desired result follows from the $Z(A)$-isomorphism $\Mat_{K\times I}(A)\cong\Hom_\lMod{A}(M,L)$.
:::

## Transpose of Matrix Representations

The transpose of a matrix also has a counterpart for linear maps.

::: Proposition 5
If $I,J$ are finite sets, then for any linear map $u:M \rightarrow N$, the equation

$$\left([u]_\mathcal{C}^\mathcal{B}\right)^t=\left[u^t\right]_{\mathcal{B}^\ast}^{\mathcal{C}^\ast}$$

holds. Here $\mathcal{B}^\ast$ and $\mathcal{C}^\ast$ are the dual bases of $\mathcal{B},\mathcal{C}$ respectively.
:::
::: Proof
By [§Dual Spaces, ⁋Proposition 8](/en/math/multilinear_algebra/dual_spaces#prop8){: data-lid="d8nlt" }, we may identify $M$ with $M^{\ast\ast}$, and under this identification $\mathcal{B}$ corresponds to the dual basis $\mathcal{B}^{\ast\ast}$ of $\mathcal{B}^\ast$. Now

$$\left(\left[u^t\right]_{\mathcal{B}^\ast}^{\mathcal{C}^\ast}\right)_{ij}=\langle u^t(f_j^\ast), e_i^{\ast\ast}\rangle=\langle e_i, u^t(f_j^\ast)\rangle=\langle u(e_i), f_j^\ast\rangle=\left([u]_\mathcal{C}^\mathcal{B}\right)_{ji}=\left(\left([u]_\mathcal{C}^\mathcal{B}\right)^t\right)_{ij} $$

which is the desired result.
:::

## Matrix Representations and Trace

In this section we assume that $A$ is a commutative ring. We defined the trace of a linear map in [§Hom and the Tensor Product, ⁋Definition 6](/en/math/multilinear_algebra/hom_and_tensor#def6){: data-lid="odc8j" }. We now define the trace of an arbitrary $n\times n$ matrix $X$ by

$$\tr(X)=\sum_{i=1}^n x_{ii}$$

For any $u\in\End_\rMod{A}(M)$, fix a basis $\mathcal{B}=(e_i)_{1\leq i\leq n}$ and consider $[u]_\mathcal{B}^\mathcal{B}$. Then

$$\tr([u]_\mathcal{B}^\mathcal{B})=\sum_{i=1}^n ([u]_\mathcal{B}^\mathcal{B})_{ii}=\sum_{i=1}^n\langle u(e_i), e_i^\ast\rangle$$

On the other hand, we clearly have

$$u(x)=\sum_{i=1}^n \langle x, e_i^\ast\rangle u(e_i)$$

and hence $\tr(u)=\tr([u]_\mathcal{B}^\mathcal{B})$. It follows that for $X\in\Mat_{m\times n}(A)$ and $Y\in\Mat_{n\times m}(A)$,

$$\tr(XY)=\tr(YX)$$

## Block Matrices

Finally, we consider the more general case where two free $A$-modules $M,N$ are each written as a direct sum of submodules

$$M=\bigoplus_{i\in I}M_i,\qquad N=\bigoplus_{j\in J} N_j$$

If all of the $M_i$ and $N_j$ are $A$, this is exactly the situation above. Any $x$ can be written uniquely in the form

$$x=\sum_{i\in I} x_i,\qquad x_i\in M_i$$

and we define the coordinate representation of $x$ with respect to this decomposition by

$$[x]_I=(x_{i0})_{i\in I}$$

Also, given any $A$-linear map $u: M \rightarrow N$, if we write

$$u(x_i)=\sum_{j\in J} u_{ji}(x_i),\qquad u_{ji}(x_i)\in N_j$$

then the matrix

$$[u]^I_J=(u_{ji})_{(j,i)\in J\times I}$$

is well-defined. It can be regarded as a $J\times I$ matrix whose $(j,i)$ entry is an element of $\Hom_{\lMod{A}}(M_i,N_j)$.

One can check that all the propositions above remain valid in this generality. Matrix multiplication deserves particular attention. Suppose that $I,J$ are both finite, and that each $M_i$ and each $N_j$ has a finite basis, $\mathcal{B}_i$ and $\mathcal{C}_j$ respectively. Collecting these bases gives bases $\mathcal{B},\mathcal{C}$ of $M$ and $N$. One can check that the matrix of the linear map $u:M \rightarrow N$ with respect to these bases is obtained from $[u]_J^I$ above by replacing each entry $u_{ji}$ with its matrix representation with respect to the bases $\mathcal{B}_i$, $\mathcal{C}_j$, and that this description is compatible with matrix multiplication. That is, given another direct sum $L=\bigoplus_{k\in K} L_k$ with basis $\mathcal{D}=\bigcup \mathcal{D}_k$, if we write $v:N \rightarrow L$ in the same way, then the matrix representation of $v\circ u$ with respect to the bases $\mathcal{B}, \mathcal{D}$ is the matrix whose $(k,i)$ entry is the matrix

$$\sum_{j\in J}[v_{kj}]_{\mathcal{D}_k}^{\mathcal{C}_j}[u_{ji}]_{\mathcal{C}_j}^{\mathcal{B}_i}$$

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
