---
title: "Minimal Polynomial"
description: "We define the minimal polynomial of a matrix and prove the Cayley-Hamilton theorem. We then give a criterion for diagonalizability and construct the Jordan-Chevalley decomposition, which splits an operator into a diagonalizable part and a nilpotent part."
excerpt: "The Cayley-Hamilton theorem and the minimal polynomial"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/minimal_polynomial
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-28

weight: 18
translated_at: 2026-06-27T20:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The Jordan canonical form decomposes an arbitrary linear operator into Jordan blocks on its generalized eigenspaces. This structure is also useful for studying the relationship between polynomials and linear operators. In this post, we define the evaluation of a polynomial at a matrix, and use it to treat the Cayley-Hamilton theorem and the minimal polynomial. 

## Polynomials in Matrices

Since powers, scalar multiples, and sums of matrices are all well defined, there is a natural way to evaluate a polynomial at a matrix. In this post, $\mathbb{K}[\x]$ denotes the space of (finite-degree) polynomials defined in [§Subspaces, ⁋Example 5](/en/math/linear_algebra/subspaces#ex5){: data-lid="scwtm" }.

::: Definition 1
For an $n\times n$ matrix $A$ and a polynomial $p(\x)=\sum_{i=0}^d a_i\x^i\in\mathbb{K}[\x]$, we define the *evaluation* of $p$ at $A$ to be the matrix

$$p(A)=\sum_{i=0}^d a_iA^i=a_dA^d+\cdots+a_1A+a_0I$$

with the convention $A^0=I$. We define $p(L)$ for a linear operator $L:V\rightarrow V$ in the same way.
:::

Evaluation carries the addition and multiplication of polynomials to those of matrices. In particular, the following proposition will be used frequently below.

::: Proposition 2
For an $n\times n$ matrix $A$ and any two polynomials $p,q\in\mathbb{K}[\x]$, we have

$$(p+q)(A)=p(A)+q(A),\qquad (pq)(A)=p(A)q(A)$$

In particular, $p(A)$ and $q(A)$ commute.
:::
::: Proof
The identity for addition is obvious from the definition. For multiplication, let $p(\x)=\sum_i a_i\x^i$ and $q(\x)=\sum_j b_j\x^j$. The coefficient of $\x^k$ in $pq$ is $\sum_{i+j=k}a_ib_j$, so

$$(pq)(A)=\sum_k\left(\sum_{i+j=k}a_ib_j\right)A^k=\sum_{i,j}a_ib_jA^{i+j}=\left(\sum_i a_iA^i\right)\left(\sum_j b_jA^j\right)=p(A)q(A)$$

Here we used $A^iA^j=A^{i+j}=A^jA^i$. Finally, since multiplication of polynomials is commutative, $p(A)q(A)=(pq)(A)=(qp)(A)=q(A)p(A)$.
:::

## Cayley–Hamilton Theorem

We now prove the remarkable fact that substituting any matrix into its characteristic polynomial always yields the zero matrix. Before that, let us note the (obvious) fact that the nilpotency index of a nilpotent operator cannot exceed the dimension of the space. 

::: Lemma 3
If $N:V\rightarrow V$ is a nilpotent operator on an $m$-dimensional vector space $V$, then $N^m=0$. 
:::
::: Proof
By [§Jordan Canonical Form, ⁋Lemma 1](/en/math/linear_algebra/Jordan_canonical_form#lem1){: data-lid="te1dg" }, there exists a filtration

$$0=\ker N^0\subsetneq\ker N^1\subsetneq\cdots\subsetneq\ker N^k=\ker N^{k+1}=\cdots$$

where $k$ is the nilpotency index of $N$. Since $N$ is nilpotent, we must have $\ker N^k=V$ at some point, and since the inclusions above are all strict, the dimension increases by at least $1$ at each step of

$$0=\dim\ker N^0<\dim\ker N^1<\cdots<\dim\ker N^k=m$$

Therefore $k\leq m$, and in particular $N^m=0$.
:::

We can now prove the following.

::: Theorem 4 (Cayley-Hamilton)
For any linear operator $A:V\rightarrow V$ on a finite-dimensional vector space $V$ with characteristic polynomial $p_A$, we have $p_A(A)=0$.
:::
::: Proof
Assume that $\mathbb{K}$ is algebraically closed, and let $\lambda_1,\ldots,\lambda_r$ be the distinct eigenvalues of $A$. By [§Jordan Canonical Form, ⁋Theorem 6](/en/math/linear_algebra/Jordan_canonical_form#thm6){: data-lid="y20bl" }, $V$ decomposes as

$$V=G_{\lambda_1}(A)\oplus\cdots\oplus G_{\lambda_r}(A)$$

By the results of [§Jordan Canonical Form](/en/math/linear_algebra/Jordan_canonical_form){: data-lid="7vvtl" }, for each $\lambda=\lambda_i$ the operator $(A-\lambda I)\vert_{G_\lambda(A)}$ is nilpotent on $G_\lambda(A)$, and $\dim G_\lambda(A)=d_\lambda$, where $d_\lambda$ is the algebraic multiplicity of $\lambda$. Therefore, by [Lemma 3](#lem3){: data-lid="rgtwr" },

$$(A-\lambda I)^{d_\lambda}v=0\qquad\text{for all $v\in G_\lambda(A)$}$$

Now $p_A(\x)=\prod_{i=1}^r(\x-\lambda_i)^{d_{\lambda_i}}$, and the factors commute by [Proposition 2](#prop2){: data-lid="stetb" }, so for any $v\in G_\lambda(A)$ we have

$$p_A(A)v=\left(\prod_{\mu\neq\lambda}(A-\mu I)^{d_\mu}\right)(A-\lambda I)^{d_\lambda}v=0$$

Since $V$ is the direct sum of the $G_\lambda(A)$, we have $p_A(A)v=0$ for every $v\in V$, and therefore $p_A(A)=0$.
:::

We have only considered the case where $\mathbb{K}$ is algebraically closed. If it is not, we may take any algebraically closed field $\mathbb{L}$ containing $\mathbb{K}$ (for instance $\mathbb{C}$ in the case of $\mathbb{R}$) and view $p_A$ as a polynomial over $\mathbb{L}$. The characteristic polynomial of $A$ over $\mathbb{L}$ is still $p_A$, so the proof above shows that $p_A(A)=0$. Although we regarded $p_A$ as a polynomial over $\mathbb{L}$, all of its coefficients lie in $\mathbb{K}$, so this equality also holds over $\mathbb{K}$. Proving that such an $\mathbb{L}$ exists is difficult at our present level, however, which is why we have only sketched this argument outside the proof. In any case, the intuition behind the Cayley-Hamilton theorem is that the characteristic polynomial contains every eigenvalue of $A$ with high enough multiplicity that substituting $A$ annihilates even the nilpotent part on each generalized eigenspace.

## Minimal Polynomial

The Cayley-Hamilton theorem shows that there always exists a nonzero polynomial $p$ satisfying $p(A)=0$. Let us give a name to the simplest such polynomial.

::: Definition 5
For an $n\times n$ matrix $A$, the monic polynomial of smallest degree among those satisfying $p(A)=0$ is called the *minimal polynomial* of $A$ and is denoted by $m_A$.
:::

We have $p_A(A)=0$ by [Theorem 4](#thm4){: data-lid="bvjgj" }, and dividing $p_A$ by its leading coefficient yields a monic polynomial, so a monic polynomial of smallest degree as in the definition certainly exists. The following proposition shows that this minimal polynomial is unique and divides every polynomial that annihilates $A$.

::: Proposition 6
Let $A$ be an $n\times n$ matrix. If a polynomial $p$ satisfies $p(A)=0$, then $m_A\mid p$. In particular, the minimal polynomial of $A$ is unique, and $m_A\mid p_A$.
:::
::: Proof
By the division algorithm for polynomials, there exist polynomials $q,r$ such that $p=qm_A+r$ and either $r=0$ or $\deg r<\deg m_A$. By [Proposition 2](#prop2){: data-lid="53tlz" },

$$r(A)=p(A)-q(A)m_A(A)=0-q(A)\cdot 0=0$$

If $r\neq 0$, then dividing $r$ by its leading coefficient yields a monic polynomial that annihilates $A$ and has smaller degree than $m_A$, contradicting the minimality of $m_A$. Therefore $r=0$ and $m_A\mid p$.

To show uniqueness, suppose that $m_A'$ also satisfies the definition of a minimal polynomial. Then $m_A\mid m_A'$ and $m_A'\mid m_A$ by the argument above, and since both are monic polynomials of the same degree, $m_A=m_A'$. Finally, $p_A(A)=0$ by [Theorem 4](#thm4){: data-lid="un5f8" }, so $m_A\mid p_A$.
:::

The minimal polynomial has exactly the same roots as the characteristic polynomial. Its degree may be smaller, but the degree can only drop by lowering the multiplicities of repeated eigenvalues, so no eigenvalue is lost in the process.

::: Proposition 7
For an $n\times n$ matrix $A$, the set of roots of $m_A$ equals the set of eigenvalues of $A$.
:::
::: Proof
First, let $p$ be any polynomial, $\lambda$ an eigenvalue, and $v$ a corresponding eigenvector. Since $A^iv=\lambda^iv$, we have $p(A)v=p(\lambda)v$. Now if $\lambda$ is an eigenvalue of $A$ and $v\neq 0$ is a corresponding eigenvector, then

$$0=m_A(A)v=m_A(\lambda)v$$

and since $v\neq 0$, we have $m_A(\lambda)=0$. Thus every eigenvalue is a root of $m_A$. Conversely, if $\lambda$ is a root of $m_A$, then since $m_A\mid p_A$ by [Proposition 6](#prop6){: data-lid="b2myk" }, $\lambda$ is a root of $p_A$, i.e., an eigenvalue of $A$.
:::

The Jordan canonical form now lets us determine the exact form of the minimal polynomial. In the following theorem, $e_\lambda$ is the nilpotency index of the nilpotent operator $(A-\lambda I)\vert_{G_\lambda(A)}$ on the generalized eigenspace $G_\lambda(A)$, i.e., the size of the largest Jordan block corresponding to $\lambda$.

::: Theorem 8
Assume that $\mathbb{K}$ is algebraically closed. If $\lambda_1,\ldots,\lambda_r$ are the distinct eigenvalues of an $n\times n$ matrix $A$, then

$$m_A(\x)=\prod_{i=1}^r(\x-\lambda_i)^{e_{\lambda_i}}$$
:::
::: Proof
Fix $\lambda=\lambda_i$, and let $e_\lambda$ be the nilpotency index of $N_\lambda=(A-\lambda I)\vert_{G_\lambda(A)}$. If we expand an arbitrary monic polynomial $p$ about $\lambda$ as

$$p(\x)=\sum_{j\geq 0}c_j(\x-\lambda)^j$$

then, since $(A-\lambda I)\vert_{G_\lambda(A)}=N_\lambda$ on $G_\lambda(A)$, [Proposition 2](#prop2){: data-lid="c9xto" } gives

$$p(A)\vert_{G_\lambda(A)}=\sum_{j\geq 0}c_jN_\lambda^j=\sum_{j=0}^{e_\lambda-1}c_jN_\lambda^j$$

The last equality holds because $N_\lambda^j=0$ for $j\geq e_\lambda$. On the other hand, since $N_\lambda^{e_\lambda-1}\neq 0$, there exists $w\in G_\lambda(A)$ with $N_\lambda^{e_\lambda-1}w\neq 0$, and by [§Jordan Canonical Form, ⁋Lemma 8](/en/math/linear_algebra/Jordan_canonical_form#lem8){: data-lid="vmbf5" }, $w, N_\lambda w,\ldots, N_\lambda^{e_\lambda-1}w$ are linearly independent. Therefore $\sum_{j=0}^{e_\lambda-1}c_jN_\lambda^jw=0$ only if $c_0=\cdots=c_{e_\lambda-1}=0$, and consequently

$$p(A)\vert_{G_\lambda(A)}=0\iff (\x-\lambda)^{e_\lambda}\mid p$$

By the decomposition $V=\bigoplus_i G_{\lambda_i}(A)$ of [§Jordan Canonical Form, ⁋Theorem 6](/en/math/linear_algebra/Jordan_canonical_form#thm6){: data-lid="vysey" }, we have $p(A)=0$ if and only if $p(A)\vert_{G_{\lambda_i}(A)}=0$ for all $i$. This is in turn equivalent to $(\x-\lambda_i)^{e_{\lambda_i}}\mid p$ for all $i$, that is, to $\prod_i(\x-\lambda_i)^{e_{\lambda_i}}\mid p$. The monic polynomial of smallest degree with this property is $\prod_i(\x-\lambda_i)^{e_{\lambda_i}}$ itself, so this is precisely $m_A$.
:::

In particular, the minimal polynomial gives a concise criterion for diagonalizability.

::: Corollary 9
Assume that $\mathbb{K}$ is algebraically closed. An $n\times n$ matrix $A$ is diagonalizable if and only if $m_A$ is a product of distinct linear factors, that is, of the form

$$m_A(\x)=\prod_{i=1}^r(\x-\lambda_i)$$
:::
::: Proof
The matrix $A$ is diagonalizable if and only if $\ker(A-\lambda I)^2=\ker(A-\lambda I)$ for every eigenvalue $\lambda$, that is, $G_\lambda(A)=\ker(A-\lambda I)$. ([§Eigenspace Decomposition, ⁋Proposition 12](/en/math/linear_algebra/eigenspace_decomposition#prop12){: data-lid="1hb0o" }) This in turn means that $N_\lambda=0$, that is, $e_\lambda=1$, for all $\lambda$, which by [Theorem 8](#thm8){: data-lid="c3klb" } is equivalent to $m_A$ being a product of distinct linear factors.
:::

::: Example 10
Consider the matrix

$$A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$$

from [§Jordan Canonical Form, ⁋Example 2](/en/math/linear_algebra/Jordan_canonical_form#ex2){: data-lid="kyvq8" }. Its characteristic polynomial is $(\x-1)^3$, and for the only eigenvalue $1$ we have $(A-I)^2\neq 0$ but $(A-I)^3=0$, so $e_1=3$. Therefore $m_A(\x)=(\x-1)^3=p_A(\x)$, and since this is a power of a linear factor, $A$ is not diagonalizable by [Corollary 9](#cor9){: data-lid="hcgtd" }. On the other hand, the matrix

$$B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$

has characteristic polynomial $\x^2-1=(\x-1)(\x+1)$, and since $B^2=I$, we have $(B-I)(B+I)=B^2-I=0$. Hence $m_B\mid(\x-1)(\x+1)$ by [Proposition 6](#prop6){: data-lid="n8xc3" }. Since $\pm 1$ are both eigenvalues of $B$, both must be roots of $m_B$ by [Proposition 7](#prop7){: data-lid="8753k" }. Therefore $m_B(\x)=(\x-1)(\x+1)$, which is a product of two distinct linear factors, so $B$ is diagonalizable by [Corollary 9](#cor9){: data-lid="5ewaz" }. What determines diagonalizability is thus not the characteristic polynomial but whether repeated factors remain in the minimal polynomial; $A$ fails to be diagonalizable because $m_A=(\x-1)^3$ still has a repeated factor.
:::

## Jordan–Chevalley Decomposition

In the discussion so far, the Jordan form has served as both the central tool and the motivation. Each Jordan block splits into two pieces, namely a diagonal part containing the eigenvalue and a nilpotent part consisting of the superdiagonal entries. We close this post by using what we have developed to extend this decomposition to the whole space.

We first record three facts needed for the uniqueness of the decomposition.

1. The only operator that is both diagonalizable and nilpotent is $0$. All eigenvalues of such an operator are $0$ because it is nilpotent, and since it is diagonalizable, in a suitable basis it is a diagonal matrix all of whose diagonal entries are $0$.
2. The difference of two commuting diagonalizable operators is again diagonalizable. By [§Eigenspace Decomposition, ⁋Proposition 10](/en/math/linear_algebra/eigenspace_decomposition#prop10){: data-lid="ier4b" }, two commuting diagonalizable operators are simultaneously diagonalizable, so in a common eigenbasis both operators are diagonal, and hence so is their difference.
3. The difference of two commuting nilpotent operators $N,M$ is again nilpotent. If $N^a=M^b=0$, then since $N,M$ commute, the binomial theorem gives $(N-M)^{a+b}=0$.

::: Theorem 11 (Jordan–Chevalley Decomposition)
Let $\mathbb{K}$ be algebraically closed. For any linear operator $A:V\rightarrow V$ on a finite-dimensional vector space $V$, there exist a unique diagonalizable operator $A_s$ and a unique nilpotent operator $A_n$ satisfying

$$A=A_s+A_n,\qquad A_sA_n=A_nA_s.$$

Moreover, $A_s$ and $A_n$ can be expressed as polynomials in $A$ with no constant term. We call $A_s$ the diagonalizable part of $A$, and $A_n$ the nilpotent part.
:::

::: Proof
We first show existence. Let $\lambda_1,\ldots,\lambda_r$ be the distinct eigenvalues of $A$. By [§Jordan Canonical Form, ⁋Theorem 6](/en/math/linear_algebra/Jordan_canonical_form#thm6){: data-lid="jf61k" }, $V$ decomposes as

$$V=G_{\lambda_1}(A)\oplus\cdots\oplus G_{\lambda_r}(A)$$

As in [Theorem 8](#thm8){: data-lid="630iw" }, let $e_i$ be the nilpotency index of $(A-\lambda_iI)\vert_{G_{\lambda_i}(A)}$. Then $(A-\lambda_iI)^{e_i}=0$ on $G_{\lambda_i}(A)$, and

$$m_A(\x)=\prod_{i=1}^r(\x-\lambda_i)^{e_i}$$

On each $G_{\lambda_i}(A)$, $A$ is the sum of the scalar $\lambda_iI$ and the nilpotent operator $A-\lambda_iI$. To assemble these over the whole space, define $A_s$ to be $\lambda_iI$ on each $G_{\lambda_i}(A)$ and set $A_n=A-A_s$. Then $A_s$ is diagonalizable, $A_n$ is nilpotent, and the two commute because $A_s$ is scalar on each piece, so we obtain the decomposition $A=A_s+A_n$.

The heart of the claim is therefore the rest, and in particular the statement about polynomials. For distinct $\lambda_i$, the polynomials $(\x-\lambda_i)^{e_i}$ are pairwise coprime, and our starting point is that there consequently exists a polynomial $p$ satisfying all of the conditions

$$p(\x)\equiv\lambda_i\pmod{(\x-\lambda_i)^{e_i}}\quad(i=1,\ldots,r),\qquad p(\x)\equiv 0\pmod{\x}$$

This is a generalization of the Chinese remainder theorem, whose precise statement and proof will be treated separately in ring theory. Here, if $0$ is not an eigenvalue, then $\x$ is also coprime to the other moduli, and if $0=\lambda_j$ is an eigenvalue, then $p\equiv 0\pmod{\x^{e_j}}$ already implies $p\equiv 0\pmod{\x}$, so the last condition is redundant. Granting this, $p(\x)-\lambda_i$ is divisible by $(\x-\lambda_i)^{e_i}$ for each $i$. Since $(A-\lambda_iI)^{e_i}=0$ on $G_{\lambda_i}(A)$, [Proposition 2](#prop2){: data-lid="glhff" } gives $p(A)-\lambda_iI=0$, i.e., $p(A)=\lambda_iI=A_s$, on $G_{\lambda_i}(A)$. Therefore $A_s=p(A)$, and since $p(0)=0$, $p$ has no constant term; moreover $A_n=A-p(A)=q(A)$ ($q(\x)=\x-p(\x)$) is also a polynomial in $A$ with no constant term.

Finally, to show uniqueness, suppose that $A=S+N$ satisfies the same conditions, i.e., $S$ is diagonalizable, $N$ is nilpotent, and $SN=NS$. Then $S$ and $N$ commute with $S+N=A$, and hence also with $A_s=p(A)$ and $A_n=q(A)$, which are polynomials in $A$. Now $A=A_s+A_n=S+N$ gives

$$A_s-S=N-A_n$$

On the left-hand side, $A_s$ and $S$ are two commuting diagonalizable operators, so their difference is diagonalizable; on the right-hand side, $N$ and $A_n$ are two commuting nilpotent operators, so their difference is nilpotent. Therefore $A_s-S$ is both diagonalizable and nilpotent, hence $0$, and consequently $A_s=S$ and $A_n=N$.
:::

As the proof shows, the key content of this theorem is that the two parts $A_s$ and $A_n$ of the decomposition are polynomials in $A$. Their construction follows almost directly from the Jordan canonical form, whereas the fact that they are polynomials in $A$ is both the most nontrivial and the most useful part. For example, the following holds.

::: Corollary 12
$A_s$ and $A_n$ commute with every operator $B$ that commutes with $A$. In particular, $A$-invariant subspaces are also $A_s$-invariant and $A_n$-invariant.
:::

::: Proof
By [Theorem 11](#thm11){: data-lid="uvetq" }, $A_s=p(A)$ and $A_n=q(A)$ are polynomials in $A$. If $AB=BA$, then $A^iB=BA^i$, so $p(A)B=Bp(A)$ and $q(A)B=Bq(A)$. Also, if $W$ is $A$-invariant, i.e., $A(W)\subseteq W$, then $A^i(W)\subseteq W$ for all $i$, so $p(A)(W)\subseteq W$, i.e., $A_s(W)\subseteq W$, and similarly $A_n(W)\subseteq W$.
:::

::: Example 13
Consider the matrix

$$A=\begin{pmatrix}2&1&0\\0&2&0\\0&0&3\end{pmatrix}$$

The generalized eigenspace for the eigenvalue $2$ is the $2$-dimensional space spanned by $e_1,e_2$, on which the nilpotency index of $A-2I$ is $2$; the generalized eigenspace for the eigenvalue $3$ is spanned by $e_3$. Setting $p(\x)=\x^2-4\x+6$, we have $p(2)=2$, $p'(2)=0$, $p(3)=3$, so $p$ satisfies the congruences $p\equiv 2\pmod{(\x-2)^2}$, $p\equiv 3\pmod{\x-3}$ of [Theorem 11](#thm11){: data-lid="t8on0" }, and

$$A_s=p(A)=A^2-4A+6I=\begin{pmatrix}2&0&0\\0&2&0\\0&0&3\end{pmatrix},\qquad A_n=A-A_s=\begin{pmatrix}0&1&0\\0&0&0\\0&0&0\end{pmatrix}$$

Here $A_s$ is diagonalizable, $A_n$ is nilpotent, the two operators commute, and $A=A_s+A_n$.
:::

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---
