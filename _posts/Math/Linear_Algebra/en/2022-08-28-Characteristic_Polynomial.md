---
title: "Characteristic Polynomial"
description: "We define the characteristic polynomial of matrices and linear maps, and use it to introduce eigenvalues and the spectrum. We also show that the characteristic polynomial of a linear map does not depend on the choice of basis, using the fact that similar matrices have the same characteristic polynomial."
excerpt: "The characteristic polynomial of a matrix, eigenvalues and eigenvectors, and algebraic and geometric multiplicity"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/characteristic_polynomial
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-28

weight: 15
translated_at: 2026-06-01T01:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-16T23:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now study the characteristic polynomial of a matrix and of a linear map, and use it to define eigenvalues.

## Characteristic Polynomial and Eigenvalues

::: Definition 1
For a square matrix $A$ of order $n$, the *characteristic polynomial* of $A$ is the polynomial $\det(\x I-A)$ in $\x$.
:::

From the formula

$$\det(\x I-A)=\sum_{\tau\in S_n}\sgn(\tau)(\x I-A)_{\tau(1),1}\cdots(\x I-A)_{\tau(n),n}\tag{1}$$

we see that the characteristic polynomial of $A$ has degree at most $n$. Indeed, each summand on the right-hand side is a product of $n$ factors, and the factor $(\x I-A)_{\tau(k),k}$ is linear in $\x$ when $\tau(k)=k$ and constant otherwise. Hence, if the characteristic polynomial does have degree $n$, the degree-$n$ term can come *only* from the $\tau$ with $\tau(k)=k$ for every $k$, that is, from $\tau=\id_{S_n}$. The corresponding summand is

$$(\x I-A)_{1,1}\cdots(\x I-A)_{n,n}=(\x-A_{11})\cdots(\x-A_{nn})\tag{2}$$

and when this is expanded, the coefficient of $\x^n$ is $1$. The degree of the characteristic polynomial is therefore always $n$.

If $\tau(i)\neq i$ for some $i$, then by the pigeonhole principle we also have $\tau(j)\neq j$ for some other $j$. Hence no summand on the right-hand side of equation (1) is a polynomial of degree $n-1$. That is, the degree-($n-1$) term of the characteristic polynomial comes only from equation (2), and its coefficient is

$$-(A_{1,1}+\cdots+A_{n,n})$$

Finally, we find the constant term of the characteristic polynomial by substituting $\x=0$. The result is

$$\det(0I-A)=\det(-A)=(-1)^n\det(A)$$

We have thus proved the following proposition.

::: Proposition 2
The characteristic polynomial of a square matrix of order $n$ always has degree $n$. The coefficient of its degree-($n-1$) term is $-\tr A$, and its constant term is $(-1)^n\det A$.
:::

The roots of the characteristic polynomial carry important information about the matrix.

::: Definition 3
For an $n\times n$ matrix $A$, the roots of the characteristic polynomial $\det(\x I-A)=0$ of $A$ are called the *eigenvalues* of $A$. The set of eigenvalues of $A$ is called the *spectrum* of $A$ and is denoted by $\Spec(A)$.
:::

Let $A,B$ be two similar $n\times n$ matrices. Then from $A=PBP^{-1}$, we obtain

$$\det(\x I-A)=\det(\x I-PBP^{-1})=\det(P(\x I-B)P^{-1})=\det P\det(\x I-B)\det P^{-1}=\det(\x I-B)$$

Therefore, $A$ and $B$ have the same characteristic polynomial. This gives the following corollaries.

::: Corollary 4
For a finite-dimensional vector space $V$ and a linear map $L:V\rightarrow V$, the characteristic polynomial of $L$ is well-defined as the characteristic polynomial of the matrix $[L]_\mathcal{B}^\mathcal{B}$.
:::
::: Proof
We must show that the characteristic polynomial of $L$ does not change when we choose another basis $\mathcal{C}$ of $V$ instead of $\mathcal{B}$. By the argument above, it suffices to observe that the two matrix representations $[L]_\mathcal{B}^\mathcal{B}$ and $[L]_\mathcal{C}^\mathcal{C}$ are similar, which follows from the formula after [\[Multilinear Algebra\] §Change of Basis, ⁋Proposition 5](/en/math/multilinear_algebra/change_of_basis#prop5){: data-lid="3xukk" }.
:::

For convenience, we phrase everything below in terms of matrices, but by the corollary above, the same results can be proved for any linear map $L$.

::: Corollary 5
Similar matrices have the same trace and determinant.
:::
::: Proof
By the argument above, $A$ and $B$ have the same characteristic polynomial, and by [Proposition 2](#prop2){: data-lid="zij1p" } the trace and determinant of a matrix are determined by its characteristic polynomial.
:::

In particular, given a linear map $L:V\rightarrow V$, we can decompose $V$ into the eigenspaces of $L$ by decomposing $[L]_\mathcal{B}^\mathcal{B}$ through matrix diagonalization, which we will cover in the next post.

## Algebraic Multiplicity

Eigenvalues are all roots of the characteristic polynomial, but some may have greater multiplicity than others, in the following sense.

::: Definition 6
Let $p(\x)$ be a nonzero polynomial in $\mathbb{K}[\x]$, and let $a\in\mathbb{K}$ be a root of $p(\x)=0$. If $(\x-a)^k$ divides $p(\x)$ but $(\x-a)^{k+1}$ does not divide $p(\x)$, then the *multiplicity* of $a$ is defined to be $k$.
:::

Let $p_A(\x)$ be the characteristic polynomial of an $n\times n$ matrix $A$, and let $\lambda$ be an eigenvalue of $A$. The multiplicity of $\lambda$ as a root of $p_A$ is called the *algebraic multiplicity* of $\lambda$, to distinguish it from the *geometric multiplicity*, which we will define shortly.

Let $p(\x)$ be an element of $\mathbb{K}[\x]$. If $p$ has degree $n$, then $p$ has at most $n$ roots, but it need not have exactly $n$ roots.

::: Example 7
For example, let $\mathbb{K}=\mathbb{R}$ and consider the $2\times 2$ matrix

$$J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$$

The characteristic polynomial of $J$ is $\x^2+1$, which has no roots in $\mathbb{R}$.
:::

A field in which this does not happen, that is, a field in which every nonconstant polynomial has a root, is called an *algebraically closed field*. The following *Fundamental Theorem of Algebra* can be proved algebraically or by analysis, but either approach is difficult at our current level, so we accept it as fact and move on.

::: Theorem 8 (Fundamental Theorem of Algebra)
The set of complex numbers $\mathbb{C}$ is an algebraically closed field.
:::

The characteristic equation of the matrix $J$ in [Example 7](#ex7){: data-lid="fvymc" } has no roots in $\mathbb{R}$, but it has two roots in $\mathbb{C}$. From now on, too, it will be important to keep track of the field over which the roots of a polynomial are taken.

## Eigenvectors and Geometric Multiplicity

Let $\lambda$ be an eigenvalue of an $n\times n$ matrix $A$. By definition, the matrix $\lambda I-A$ is singular, and therefore the equation

$$(\lambda I-A)v=0$$

is satisfied by some nonzero vector $v$.

::: Definition 9
For an $n\times n$ matrix $A$ and an eigenvalue $\lambda$, a nonzero vector $v$ satisfying $Av=\lambda v$ is called an *eigenvector* of $A$ corresponding to $\lambda$.
:::

For a matrix $A$, let $E_\lambda$ be the set consisting of all eigenvectors corresponding to $\lambda$ together with the zero vector. One easily checks that $E_\lambda$ is a vector space, called the *eigenspace* corresponding to $\lambda$. Since $E_\lambda$ always contains a nonzero vector, $\dim E_\lambda$ is always greater than $0$.

::: Definition 10
For an $n\times n$ matrix $A$ and an eigenvalue $\lambda$, the dimension $\dim E_\lambda$ of $E_\lambda$ is called the *geometric multiplicity* of $\lambda$.
:::



---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
