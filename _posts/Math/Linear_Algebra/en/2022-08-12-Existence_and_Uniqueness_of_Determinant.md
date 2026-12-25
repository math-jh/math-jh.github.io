---
title: "Existence and Uniqueness of the Determinant"
description: "We classify the permutations in the symmetric group as even or odd, and use the properties of alternating multilinear maps to prove that the determinant exists and is unique. We then look at determinants of triangular and block matrices and at the Laplace expansion."
excerpt: "Existence and uniqueness of the determinant, and how to compute it"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/existence_and_uniqueness_of_determinant
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-12

weight: 14
translated_at: 2026-09-25T03:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-16T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we show that the determinant exists and is unique, and we look at how to compute it.

## Symmetric Groups

In this section, we define the symmetric group. We state the results here without proof; the proofs can be found in [\[Group Theory\] §Symmetric Groups](/en/math/group_theory/symmetric_groups){: data-lid="6sup7" }.

::: Definition 1
The collection of all bijections from the set $\{1,\ldots, n\}$ to itself is called the *symmetric group*, and is denoted by $S_n$. The elements of $S_n$ are called *permutations*.
:::

The elements of $S_n$ form a group under composition of functions, with identity element $\id$. The inverse of $\tau\in S_n$ is the inverse function $\tau^{-1}$.

After $\id$, the simplest elements of $S_n$ are the functions that swap two elements of $\{1,\ldots, n\}$. For example, for $i,j\in \{1,\ldots, n\}$, the function defined by

$$\tau(k)=\begin{cases}i&\text{if $k=j$,}\\j&\text{if $k=i$,}\\k&\text{otherwise.}\end{cases}$$

is of this kind. Such functions are called *transpositions*.

It is well known that every element of $S_n$ can be written as a finite composition of transpositions. Suppose that an element $\tau\in S_n$ is written as a composition of transpositions in two ways, as in

$$\tau=\upsilon_1\circ\upsilon_2\circ\cdots\circ\upsilon_k=\upsilon_1'\circ\upsilon_2'\circ\cdots\circ\upsilon_m'.$$

In general, $m$ and $k$ need not be equal, but $m,k$ always have the same parity. If this number is even, we call $\tau$ an *even permutation*, and if it is odd, an *odd permutation*. We can then define a function $\sgn:S_n\rightarrow\{-1,1\}$ by

$$\sgn(\tau)=\begin{cases}1&\text{if $\tau$ is even}\\-1&\text{if $\tau$ is odd}\end{cases}$$

This function is a group homomorphism. That is, for any $\tau,\tau'\in S_n$, we have

$$\sgn(\tau\circ\tau')=\sgn(\tau)\sgn(\tau')$$

Now let $f:(\mathbb{K}^n)^n\rightarrow \mathbb{K}$ be an alternating multilinear map. By [§Determinant, ⁋Proposition 3](/en/math/linear_algebra/determinant#prop3){: data-lid="vypfd" } and the definition of $\sgn$, we have

$$f(v_1,v_2,\ldots, v_n)=\sgn(\tau)f(v_{\tau(1)},v_{\tau(2)},\ldots, v_{\tau(n)})$$

## Existence and Uniqueness of the Determinant

::: Lemma 2
There exists a unique function $D$ satisfying [§Determinant, ⁋Definition 4](/en/math/linear_algebra/determinant#def4){: data-lid="z5mif" }.
:::
::: Proof
Let $f$ be an alternating multilinear map. For any $v_1,\ldots, v_n\in \mathbb{K}^n$, if we write

$$v_i=v_1^ie_1+\cdots+v_n^ie_n,\qquad i=1,\ldots, n$$

then we have

$$\begin{aligned}f(v_1,\ldots, v_n)&=\sum_{i_1=1}^nv_{i_1}^1f(e_{i_1},v_2,\ldots, v_n)\\
&=\sum_{i_1,i_2=1}^n v_{i_1}^1v_{i_2}^2f(e_{i_1},e_{i_2},v_3,\ldots, v_n)\\&=\cdots\\&=\sum_{i_1,\ldots, i_n=1}^nv_{i_1}^1v_{i_2}^2\ldots v_{i_n}^nf(e_{i_1},\ldots, e_{i_n})\end{aligned}$$

By [§Determinant, ⁋Definition 2](/en/math/linear_algebra/determinant#def2){: data-lid="zj3f0" }, $f(e_{i_1},\ldots,e_{i_n})$ is 0 whenever two of $i_1,\ldots, i_n$ coincide, so the equation becomes

$$f(v_1,\ldots, v_n)=\sum_{\tau\in S_n}v^1_{\tau(1)}v^2_{\tau(2)}\cdots v^n_{\tau(n)}f(e_{\tau(1)},\ldots, e_{\tau(n)})$$

By the property of $\sgn$ that we saw above, this can be rewritten as

$$f(v_1,\ldots, v_n)=\sum_{\tau\in S_n}\sgn(\tau)v^1_{\tau(1)}v^2_{\tau(2)}\cdots v^n_{\tau(n)}f(e_1,e_2,\ldots, e_n)\tag{1}$$

Therefore, if $D,D'$ are two functions satisfying the definition of the determinant, then

$$D(e_1,\ldots, e_n)=D'(e_1,\ldots, e_n)=1$$

and equation (1) forces $D=D'$.

For existence, we again take our cue from equation (1) and define

$$D(v_1,\ldots, v_n)=\sum_{\tau\in S_n}\sgn(\tau)v^1_{\tau(1)}v^2_{\tau(2)}\cdots v^n_{\tau(n)}$$

It suffices to show that $D$ is indeed an alternating multilinear map. Since each term contains exactly one component of each $v_k$, $D$ is multilinear. Now suppose that $v_i=v_j$ for some $i\neq j$, and let $\upsilon$ be the transposition swapping $i$ and $j$. The elements of $S_n$ then split into pairs $\tau$ and $\tau\circ\upsilon$. Since $v_i=v_j$, the terms corresponding to these two permutations have the same product of components, while $\sgn(\tau\circ\upsilon)=-\sgn(\tau)$. Hence they cancel, and $D(v_1,\ldots, v_n)=0$.
:::

The determinant is therefore well-defined, and we denote it by $\det$. The proof above also gives an explicit formula for the determinant $\det A$. If we denote the $i$-th column vector of a matrix $A$ by $A_i$, then the $j$-th component of $A_i$ is $A_{ji}$, and therefore

$$\det A=\sum_{\tau\in S_n}\sgn(\tau)A_{\tau(1)1}A_{\tau(2)2}\cdots A_{\tau(n)n}\tag{2}$$

For example, when $n=2$, the two elements of $S_2$ are $\id$ and the function $\tau$ swapping $1$ and $2$, so the determinant is

$$\det A=\sum_{\tau\in S_n}\sgn(\tau)A_{\tau(1)1}A_{\tau(2)2}\cdots A_{\tau(n)n}=\sgn(\id)A_{11}A_{22}+\sgn(\tau)A_{21}A_{12}=A_{11}A_{22}-A_{21}A_{12}$$

In general, computing the determinant directly from this formula is cumbersome when $n$ is large, but the formula is very helpful in proving various properties of the determinant.

::: Corollary 3
For any matrix $A\in\Mat_n(\mathbb{K})$, we have $\det(A^t)=\det A$.
:::
::: Proof
First, if $\tau=\upsilon_1\circ\ldots\upsilon_k$ for transpositions $\upsilon_i$, then $\tau^{-1}=\upsilon_k^{-1}\circ\cdots\circ\upsilon_1^{-1}$, so we always have $\sgn(\tau)=\sgn(\tau^{-1})$. By the definition of $A^t$, we have $A_{ij}=(A^t)_{ji}$, and hence

$$\det(A^t)=\sum_{\tau\in S_n}\sgn(\tau)A_{1\tau(1)}\cdots A_{n\tau(n)}=\sum_{\tau\in S_n}\sgn(\tau^{-1})A_{\tau^{-1}(1)1}\cdots A_{\tau^{-1}(n)n}$$

which gives the desired result.
:::

The formula also shows that the determinant is multiplicative.

::: Lemma 4
For any matrices $A,B\in\Mat_n(\mathbb{K})$, we have $\det(AB)=\det(A)\det(B)$.
:::
::: Proof
The $i,j$-entry of the matrix $AB$ is given by

$$(AB)_{ij}=\sum_{k=1}^nA_{ik}B_{kj}$$

Therefore, 

$$\begin{aligned}\det(AB)&=\det((AB)_1, (AB)_2,\ldots, (AB)_n)\\&=\sum_{\tau\in S_n}\sgn(\tau)(AB)_{\tau(1)1}(AB)_{\tau(2)2}\cdots(AB)_{\tau(n)n}\\&=\sum_{\tau\in S_n}\sgn(\tau)\left(\sum_{i_1=1}^nA_{\tau(1)i_1}B_{i_11}\right)\cdots\left(\sum_{i_n=1}^nA_{\tau(n)i_n}B_{i_nn}\right)\\&=\sum_{\tau\in S_n}\sum_{i_1,\ldots, i_n=1}^n\sgn(\tau)A_{\tau(1)i_1}\cdots A_{\tau(n)i_n}B_{i_11}\cdots B_{i_nn}\\&=\sum_{i_1,\ldots, i_n=1}^nB_{i_11}\cdots B_{i_nn}\left(\sum_{\tau\in S_n}\sgn(\tau)A_{\tau(1)i_1}\cdots A_{\tau(n)i_n}\right)\\&=\sum_{i_1,\ldots, i_n=1}^n\det(A_{i_1},\ldots, A_{i_n})B_{i_11}\cdots B_{i_nn}\end{aligned}$$

By [§Determinant, ⁋Definition 2](/en/math/linear_algebra/determinant#def2){: data-lid="1kgu4" }, $\det(A_{i_1},\ldots, A_{i_n})$ is 0 whenever two of $i_1,\ldots, i_n$ coincide, so only the terms with $i_1,\ldots, i_n$ distinct remain on the right-hand side. For each such term, let $\upsilon\in S_n$ be the element satisfying

$$\upsilon(1)=i_1,\ldots, \upsilon(n)=i_n$$

The right-hand side then becomes

$$\sum_{\upsilon\in S_n}\sgn(\upsilon)\det(A)B_{\upsilon(1)1}\cdots B_{\upsilon(n)n}=\det(A)\det(B)$$

which completes the proof.
:::

In the previous post, we explained geometrically why a matrix $A$ is invertible if and only if $\det A\neq 0$. We can now prove this rigorously using [Lemma 4](#lem4){: data-lid="mh6o9" }.

::: Proposition 5
For any matrix $A\in\Mat_n(\mathbb{K})$, $\det A\neq 0$ if and only if $A$ is invertible.
:::
::: Proof
By [§Fundamental Theorem of Linear Algebra](/en/math/linear_algebra/ftla){: data-lid="ga49b" }, $A$ is invertible if and only if the linear map $L_A:\mathbb{K}^n\rightarrow \mathbb{K}^n$ defined by $A$ is invertible. Since $\mathbb{K}^n$ is finite-dimensional, this is equivalent to $L_A$ being surjective, that is, to $\col(A)=\mathbb{K}^n$, and this in turn is equivalent to the linear independence of the $n$ column vectors $A_1,\ldots, A_n$ that span $\col(A)$. If $A_1,\ldots, A_n$ are not linearly independent, then $\det A=0$ by [§Determinant, ⁋Definition 2](/en/math/linear_algebra/determinant#def2){: data-lid="zcri0" }. That is, if $\det A\neq 0$, then $A$ is invertible.

Conversely, assume that $A$ is invertible. Then the equation

$$1=\det(I)=\det(A^{-1}A)=\det(A^{-1})\det(A)\tag{3}$$

shows that $\det A\neq 0$.
:::

Equation (3) in this proof gives the following corollary.

::: Corollary 6
For an invertible matrix $A\in\Mat_n(\mathbb{K})$, we have $\det(A^{-1})=(\det A)^{-1}$.
:::

## Triangular Matrices and the Determinant

The formula above is an inefficient way to find the determinant, since it requires computing $n!$ numbers. In certain cases, however, it is quite useful.

::: Definition 7
A matrix $A\in\Mat_n(\mathbb{K})$ is called an *upper triangular matrix* if $A_{ij}=0$ whenever $i>j$. Similarly, $A$ is called a *lower triangular matrix* if $A_{ij}=0$ whenever $i < j$. A matrix that is either upper or lower triangular is simply called a *triangular matrix*.

The entries $A_{ii}$ of a matrix $A$ are called the *diagonal entries* of $A$, and $A$ is called a *diagonal matrix* if $A_{ij}=0$ whenever $i\neq j$. 
:::

In particular, every $n\times n$ row echelon matrix is upper triangular. ([§Gaussian Elimination, ⁋Definition 4](/en/math/linear_algebra/Gaussian_elimination#def4){: data-lid="bogif" })

::: Proposition 8
For any triangular matrix $A$, $\det(A)$ is equal to the product of its diagonal entries.
:::
::: Proof
Consider again the formula for the determinant

$$\det A=\sum_{\tau\in S_n}\sgn(\tau)A_{\tau(1)1}A_{\tau(2)2}\cdots A_{\tau(n)n}$$

Since any $\tau\in S_n$ is a bijection, if $\tau(i)>i$ for some $i$, then $\tau(j)<j$ for some $j$. Therefore, every term in this sum is 0 except the one with $\tau=\id$. 
:::

By [§Gaussian Elimination](/en/math/linear_algebra/Gaussian_elimination){: data-lid="kek14" }, any matrix can be turned into a row echelon matrix by repeated elementary row operations. Since every row echelon matrix is upper triangular, the proposition above makes the determinant of the resulting matrix very easy to compute. Moreover, applying elementary row operations is the same as multiplying by elementary matrices. Therefore, if a row echelon matrix $A'$ is obtained from a matrix $A$ by successive elementary row operations $E_1,\ldots, E_k$, then

$$A'=E_kE_{k-1}\cdots E_1 A$$

and hence 

$$\det(A')=\det(E_k)\det(E_{k-1})\cdots\det(E_1)\det(A)$$

It remains to look at the determinants of the elementary matrices $E_{i,j}$, $E'_{i,r}$, and $E''_{i,j,r}$. For $E_{i,j}$ and $E'_{i,r}$, it is easy to see from the definition of the determinant that 

$$\det E_{i,j}=-1,\quad \det E'_{i,r}=r$$

Moreover, $E''_{i,j,r}$ is always a triangular matrix, and the product of its diagonal entries is 1, so $\det E''_{i,j,r}=1$. 

## Determinant of a Block Matrix

Formula (2) also allows us to compute the determinant of a block matrix. 

::: Proposition 9
Let $A\in\Mat_k(\mathbb{K})$, and let $I$ be the $l\times l$ identity matrix. Then the determinant of the block matrix

$$\begin{pmatrix}A&O\\O&I\end{pmatrix}$$

is equal to $\det A$.
:::
::: Proof
The proof is almost identical to that of [Proposition 8](#prop8){: data-lid="dbzx9" }. Computing the determinant of the given matrix using equation (2), we have

$$\det \begin{pmatrix}A&O\\O&I\end{pmatrix}=\sum_{\tau\in S_{k+l}}\sgn(\tau)A_{\tau(1)1}A_{\tau(2)2}\cdots A_{\tau(k)k}B_{\tau(k+1)(k+1)}\cdots B_{\tau(k+l)(k+l)}$$

Here $B_{k+i}$ is the element of $\mathbb{K}^{k+l}$ whose $k+i$-th component is $1$ and whose other components are all $0$. The terms on the right-hand side are therefore 0 unless

$$\tau(k+1)=k+1,\ldots,\tau(k+l)=k+l$$

so we only need to sum over those $\tau$ that fix the last $l$ elements. The determinant of the given matrix is then exactly the expression in equation (2), which proves the proposition. 
:::

::: Corollary 10
For $A\in\Mat_k(\mathbb{K}),B\in\Mat_l(\mathbb{K}), C\in\Mat_{l\times k}(\mathbb{K})$, the determinant of the block matrix

$$\begin{pmatrix}A&O\\C&B\end{pmatrix}$$

is equal to $\det A\det B$.
:::
::: Proof
This is immediate from the identity

$$\begin{pmatrix}A&O\\C&B\end{pmatrix}=\begin{pmatrix}A&O\\O&I\end{pmatrix}\begin{pmatrix}I&O\\C&I\end{pmatrix}\begin{pmatrix}I&O\\O&B\end{pmatrix}$$

together with [Proposition 9](#prop9){: data-lid="l13qf" } and [Lemma 4](#lem4){: data-lid="ausxq" }. The middle matrix is a lower triangular matrix whose diagonal entries are all 1, so its determinant is 1 by [Proposition 8](#prop8){: data-lid="283r5" }. For the last matrix, $kl$ row swaps move the bottom $l$ rows above the top $k$ rows, and $kl$ column swaps do the same for the columns. The sign changes $2kl$ times in all, so the determinant of this matrix is equal to $\det B$.
:::

These results extend easily by induction. That is, we have

$$\det\begin{pmatrix}A_{11}&A_{12}&\cdots&A_{1n}\\O&A_{22}&\cdots&A_{2n}\\\vdots&\vdots&\ddots&\vdots\\O&O&\cdots&A_{nn}\end{pmatrix}=\det A_{11}\det A_{22}\cdots\det A_{nn}$$

However, no similar formula holds for a block matrix that is *not* block triangular. For example, the determinant of the block matrix

$$\begin{pmatrix}A&B\\C&D\end{pmatrix}$$

is in general different from $\det A\det D-\det B\det C$.


## Laplace Expansion

One of the easiest ways to compute the determinant of an $n\times n$ matrix $A$ is the Laplace expansion, which we now introduce. For this, we need a definition.

::: Definition 11
Let $A\in\Mat_n(\mathbb{K})$. For $1\leq i,j\leq n$, we denote by $A^{(i,j)}$ the square matrix of order $(n-1)$ obtained from $A$ by deleting the $i$-th row and the $j$-th column.
:::

The Laplace expansion expresses the determinant of $A$ in terms of the $\det A^{(i,j)}$.

::: Theorem 12
For any matrix $A\in\Mat_n(\mathbb{K})$ and any $1\leq i\leq n$, we have

$$\det A=\sum_{j=1}^n(-1)^{i+j}A_{ij}\det (A^{(i,j)})$$

:::
::: Proof
First, fix $i,j$. Let $B_j$ be the matrix obtained from $A$ by replacing every entry of the $i$-th row except the $j$-th by $0$. Let $B_j'$ be the matrix obtained from $B_j$ by moving the $i$-th row to the top with $i-1$ row swaps and the $j$-th column to the front with $j-1$ column swaps. Then

$$B_j'=\begin{pmatrix}A_{ij}&0&\cdots&0\\A_{1j}&&&\\\vdots&&A^{(i,j)}&\\A_{nj}&&&\end{pmatrix}$$

By [Corollary 10](#cor10){: data-lid="zo1sz" }, the determinant of this matrix is $A_{ij}\det A^{(i,j)}$, and hence

$$\det B_j=(-1)^{i+j-2}\det B_j'=(-1)^{i+j-2}A_{ij}\det A^{(i,j)}=(-1)^{i+j}A_{ij}\det A^{(i,j)}$$

By [Corollary 3](#cor3){: data-lid="k303y" }, the determinant is also multilinear in the rows. By multilinearity in the $i$-th row, the determinants of the $B_j$ sum to the determinant of $A$, and we obtain the desired identity

$$\det A=\sum_{j=1}^n\det B_j=\sum_{j=1}^n (-1)^{i+j}A_{ij}\det A^{(i,j)}$$
:::

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
