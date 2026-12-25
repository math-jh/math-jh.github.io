---
title: "Jordan Canonical Form"
description: "We introduce generalized eigenspaces for linear operators that are not diagonalizable, and show how to obtain the Jordan canonical form by using a filtration to make up for eigenspaces of insufficient dimension."
excerpt: "Constructing the Jordan canonical form via generalized eigenspace decomposition"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/Jordan_canonical_form
sidebar: 
    nav: "linear_algebra-en"

date: 2026-01-21
weight: 17
translated_at: 2026-06-24T09:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-17T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Generalized Eigenspaces

We saw earlier that a diagonalizable operator $A$ decomposes the space on which it acts into eigenspaces, on each of which $A$ acts as scalar multiplication. However, as we saw in [§Eigenspace Decomposition, ⁋Proposition 6](/en/math/linear_algebra/eigenspace_decomposition#prop6){: data-lid="b8nee" }, not every linear operator is diagonalizable, even if $\mathbb{K}$ is assumed to be algebraically closed (as we always do, following the discussion after that proposition). 

The second condition of [§Eigenspace Decomposition, ⁋Proposition 6](/en/math/linear_algebra/eigenspace_decomposition#prop6){: data-lid="zwl6p" } fails when $A$ has an eigenvalue $\lambda$ whose geometric multiplicity is less than its algebraic multiplicity. ([§Eigenspace Decomposition, ⁋Proposition 5](/en/math/linear_algebra/eigenspace_decomposition#prop5){: data-lid="hkefb" }) Intuitively, this means that the vector space

$$E_\lambda(A)=\ker(A-\lambda I)$$

is *too small*. The following lemma suggests how to fix this. 

::: Lemma 1
Let $L:V\rightarrow V$ be an arbitrary linear operator on a finite-dimensional vector space $V$, and write $L^0=\id_V$ for convenience. Then there exists a filtration

$$0=\ker L^0\subsetneq \ker L^1\subsetneq \ker L^2\subsetneq \cdots \subsetneq \ker L^{k-1}\subsetneq \ker L^k=\ker L^{k+1}$$
:::
::: Proof
First, for any $i$, if $v\in \ker L^{i}$, then

$$L^{i+1}v=L(L^iv)=L(0)=0$$

so clearly $\ker L^i\subseteq \ker L^{i+1}$. Since $V$ is finite-dimensional, this filtration must eventually stop increasing. What we need to show is that if $\ker L^k=\ker L^{k+1}$, then *all* subsequent terms are equal to $\ker L^k$. Let $k$ be the smallest integer satisfying $\ker L^k=\ker L^{k+1}$. If $i<k$, then $\ker L^i\neq \ker L^{i+1}$ by the minimality of $k$, so the inclusions in the filtration above are indeed strict. By definition $\ker L^k=\ker L^{k+1}$, and with this as the base step we show by induction that $\ker L^k=\ker L^{k+j}$ for all $j$. Assume that $\ker L^k=\ker L^{k+j}$; we must show that $\ker L^k=\ker L^{k+j+1}$, for which it suffices to show that $\ker L^{k+j+1}\subseteq \ker L^k$. For any $v\in \ker L^{k+j+1}$, we have $Lv\in \ker L^{k+j}=\ker L^k$, so the desired result follows from the calculation

$$L^{k+1}v=L^k(Lv)=0\implies v\in \ker L^{k+1}$$

together with the base step $\ker L^k=\ker L^{k+1}$. 
:::

Our key observation is that although the eigenspace $E_\lambda(A)$ is of insufficient dimension, enlarging it by applying [Lemma 1](#lem1){: data-lid="8t70t" } to $L=A-\lambda I$ eventually gives a space of the *correct dimension*. 

::: Example 2
Consider the matrix

$$A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$$

In a previous post, we saw that although the characteristic polynomial of this matrix is $(\x-1)^3=0$ (that is, the algebraic multiplicity of the unique eigenvalue $1$ is $3$), the corresponding eigenspace $E_1(A)$ is the $1$-dimensional space spanned by the vector $(1,0,0)$. 

Now let us apply the lemma above to the linear operator

$$A-1I=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$$

As noted above, 

$$\ker (A-I)=\span \{(1,0,0)\}$$

Computing the higher powers, however, we find

$$(A-I)^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$$

so

$$\ker(A-I)^2=\span \{(1,0,0), (0,1,0)\}$$

and

$$(A-I)^3=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$

so

$$\ker (A-I)^3=\span \{(1,0,0), (0,1,0), (0,0,1)\}$$
:::

It may be a bit grandiose to call this intuition, but at least in this example the observation above does hold. For the main discussion, we introduce the following definition.

::: Definition 3
Let $A$ be a linear operator on a finite-dimensional vector space $V$, and let $\lambda$ be an eigenvalue of $A$. We define the *generalized eigenspace* of $A$ for $\lambda$ by

$$G_\lambda(A)=\left\{v\in V\mid (A-\lambda I)^kv=0\text{ for some $k\geq 0$}\right\}$$
:::

[Lemma 1](#lem1){: data-lid="tlklp" } then gives the following.

::: Corollary 4
Let $A:V\rightarrow V$ be a linear operator on a finite-dimensional vector space $V$, and let $\lambda$ be an eigenvalue of $A$. Then there exists a positive integer $k$ such that $G_\lambda(A)=\ker(A-\lambda I)^k$.
:::
::: Proof
Applying [Lemma 1](#lem1){: data-lid="9itkd" } to the linear operator $A-\lambda I$, we see that

$$\ker(A-\lambda I)^k=\ker(A-\lambda I)^{k+1}=\cdots$$

for some $k$. Now let $v\in G_\lambda(A)$ be given. By definition,

$$(A-\lambda I)^lv=0$$

for some $l$. If we set $k'=\max (k,l)$, then $k'\geq l$, so

$$(A-\lambda I)^{k'}v =0$$

That is, $v\in\ker (A-\lambda I)^{k'}$. But $\ker(A-\lambda I)^k=\ker(A-\lambda I)^{k'}$ by the choice of $k$, and hence $v\in \ker (A-\lambda I)^k$. ($k'$ depends on $v$, but $k$ does not.) Since the inclusion $\ker (A-\lambda I)^k\subseteq G_\lambda(A)$ is obvious, the claim follows.
:::

Intuitively, a generalized eigenspace contains not only the genuine eigenvectors, but also the vectors that eventually become $0$ under repeated application of the linear operator $(A-\lambda I)$.

## Primary Decomposition Theorem

Before stating the main result, let us briefly recall the proof of [§Eigenspace Decomposition, ⁋Proposition 12](/en/math/linear_algebra/eigenspace_decomposition#prop12){: data-lid="kim1o" }. To show that $A$ is diagonalizable, we assumed that for a fixed eigenvalue $\lambda$,

$$\ker(A-\lambda I)=\ker(A-\lambda I)^2$$

By [§Eigenspace Decomposition, ⁋Lemma 11](/en/math/linear_algebra/eigenspace_decomposition#lem11){: data-lid="2pmmg" }, it then follows that

$$\ker (A-\lambda I)\cap \im (A-\lambda I)=\{0\}$$

and hence that $V=\ker (A-\lambda I)\oplus \im(A-\lambda I)$. Since $\im (A-\lambda I)$ is $A$-invariant, $A$ can be viewed as a linear operator on this space, and the eigenvalues and eigenvectors match up (because $E_\lambda(A)\cap E_\mu(A)=\{0\}$ by [§Eigenspace Decomposition, ⁋Proposition 4](/en/math/linear_algebra/eigenspace_decomposition#prop4){: data-lid="hvvsf" }). The gist of the proof was to repeat this inductively to obtain the eigenspace decomposition.

Let us now see how to use [Definition 3](#def3){: data-lid="g9sea" } from this point of view. For an arbitrary linear operator $L$ and any $k$ satisfying

$$\ker L^k=\ker L^{k+1}=\cdots$$

we know that

$$\ker L^k=\ker L^{2k}$$

In other words, $L^k:V \rightarrow V$ satisfies the hypothesis of [§Eigenspace Decomposition, ⁋Lemma 11](/en/math/linear_algebra/eigenspace_decomposition#lem11){: data-lid="acd14" }. Applying this to $L=A-\lambda I$, we obtain the first step of the induction, namely the direct sum decomposition $V=\ker (A-\lambda I)^k \oplus \im (A-\lambda I)^k$. As in the proof of [§Eigenspace Decomposition, ⁋Proposition 12](/en/math/linear_algebra/eigenspace_decomposition#prop12){: data-lid="3ilra" }, we write this as

$$V=G_\lambda(A)\oplus W_\lambda(A)$$

It is clear that $W_\lambda(A)$ is $A$-invariant, and therefore that $A\vert_{W_\lambda(A)}$ defines a linear operator $A\vert_{W_\lambda(A)}:W_\lambda(A)\rightarrow W_\lambda(A)$. The part that requires some care is the following lemma.

::: Lemma 5
Let $A:V\rightarrow V$ be a linear operator on a finite-dimensional vector space $V$. For any two distinct eigenvalues $\lambda, \mu$ of $A$, we have $G_\lambda(A)\cap G_\mu(A)=\{0\}$.
:::
::: Proof
Suppose that $v\in G_{\lambda}(A)\cap G_{\mu}(A)$ and $v\neq 0$. By [Corollary 4](#cor4){: data-lid="ssaoz" }, there are integers $k, l$ such that

$$G_{\lambda}(A)=\ker(A-\lambda I)^{k},\qquad G_{\mu}(A)=\ker(A-\mu I)^{l}$$

Let $p$ be the smallest integer $m$ satisfying $(A-\lambda I)^{m}v=0$. Then from

$$(A-\lambda I)^{p}v=0\implies A(A-\lambda I)^{p-1}v=\lambda(A-\lambda I)^{p-1}v$$

we see that $w=(A-\lambda I)^{p-1}v\neq 0$ is an eigenvector of $A$ corresponding to the eigenvalue $\lambda$. Moreover, $(A-\mu I)^{l}v=0$ because $v\in G_{\mu}(A)$, and since $(A-\lambda I)$ and $(A-\mu I)$ commute,

$$(A-\mu I)^{l}w=(A-\mu I)^{l}(A-\lambda I)^{p-1}v=(A-\lambda I)^{p-1}(A-\mu I)^{l}v=0$$

That is, $w\in G_{\mu}(A)$, so $w$ is an eigenvector corresponding to the eigenvalue $\lambda$ that also belongs to $G_{\mu}(A)$. 

We show that this is impossible. Since $w\in G_{\mu}(A)$, by definition $(A-\mu I)^{m}w=0$ for some integer $m$. (For instance, we saw above that $m=l$ works.) Let $q$ be the smallest such integer $m$. Then $w'=(A-\mu I)^{q-1}w\neq 0$ by minimality, and

$$0=(A-\mu I)^{q}w=(A-\mu I)w'$$

so $w'$ is an eigenvector corresponding to the eigenvalue $\mu$. On the other hand, since $w$ is an eigenvector corresponding to the eigenvalue $\lambda$, we have

$$Aw'=A(A-\mu I)^{q-1}w=(A-\mu I)^{q-1}Aw=(A-\mu I)^{q-1}\lambda w=\lambda (A-\mu I)^{q-1}w=\lambda w'$$

so $w'$ is also an eigenvector corresponding to $\lambda$. This contradicts [§Eigenspace Decomposition, ⁋Proposition 4](/en/math/linear_algebra/eigenspace_decomposition#prop4){: data-lid="kmp8q" }, and therefore $G_{\lambda}(A)\cap G_{\mu}(A)=\{0\}$. 
:::

Now consider the decomposition

$$V=G_\lambda(A)\oplus W_\lambda(A)$$

and the restriction $A\vert_{W_\lambda(A)}: W_\lambda(A)\rightarrow W_\lambda(A)$. The eigenvalues of this restriction are precisely the eigenvalues of $A$ other than $\lambda$. Indeed, if $\mu\neq \lambda$ is an eigenvalue of $A$, then for $v\in E_\mu(A)$ we have $(A-\lambda I)^kv=(\mu-\lambda)^kv$, so $v=(A-\lambda I)^k\left((\mu-\lambda)^{-k}v\right)\in \im (A-\lambda I)^k=W_\lambda(A)$, and hence $\mu$ is an eigenvalue of $A\vert_{W_\lambda(A)}$. Furthermore, since $G_\mu(A)$ is $A$-invariant and some power of $A-\mu I$ is $0$ on it, $A-\lambda I=(\mu-\lambda)I+(A-\mu I)$ is invertible on $G_\mu(A)$. Therefore $G_\mu(A)=(A-\lambda I)^k(G_\mu(A))\subseteq\im(A-\lambda I)^k=W_\lambda(A)$, and the generalized eigenspace of $A\vert_{W_\lambda(A)}$ for $\mu$ is equal to $G_\mu(A)$. The induction thus goes through, and we obtain the following.

::: Theorem 6 (First Decomposition Theorem)
Let $A:V\rightarrow V$ be a linear operator on a finite-dimensional vector space $V$, and let $\lambda_1,\ldots,\lambda_m$ be all the eigenvalues of $A$. Then we have the direct sum decomposition

$$V=G_{\lambda_1}(A)\oplus G_{\lambda_2}(A)\oplus\cdots\oplus G_{\lambda_m}(A)$$
:::

## Jordan Canonical Form

We must now compute the dimension of $G_\lambda(A)$ for each $\lambda$. Let $A:V \rightarrow V$ be a linear operator with characteristic polynomial

$$p_A(\x)=\prod_{\lambda\in\sigma(A)}(\x-\lambda)^{d_\lambda}$$

Here $d_\lambda$ is the algebraic multiplicity of $\lambda$, and $\sum d_\lambda$ equals the degree of $p_A$, which is $\dim V$. On the other hand, the decomposition above gives

$$p_A(\x)=\prod_{\lambda\in\sigma(A)} p_{G_\lambda(A)}(\x)$$

([§Existence and Uniqueness of the Determinant, ⁋Corollary 10](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#cor10){: data-lid="z93i9" }) We verified in [Lemma 5](#lem5){: data-lid="nzyj6" } that $\lambda$ is the only eigenvalue of the restriction of $A$ to $G_\lambda(A)$, so each $p_{G_\lambda(A)}(\x)$ can have only $\x-\lambda$ as a factor. For the two expressions above to be equal, $p_{G_\lambda(A)}(\x)$ must therefore be the polynomial

$$p_{G_\lambda(A)}(\x)=(\x-\lambda)^{d_\lambda}$$

of degree exactly $d_\lambda$, and hence $\dim G_\lambda(A)=d_\lambda$. 

We have thus shown that an arbitrary linear operator $A:V \rightarrow V$ gives a decomposition

$$V=\bigoplus_{\lambda\in\sigma(A)}G_\lambda(A)$$

and moreover that for each $\lambda$, $\dim G_\lambda(A)$ is the dimension we expect, namely the algebraic multiplicity of $\lambda$ in the characteristic polynomial of $A$. What remains is to find a suitable basis of $V$ in which an arbitrary matrix takes a form similar to that of [§Eigenspace Decomposition, ⁋Proposition 7](/en/math/linear_algebra/eigenspace_decomposition#prop7){: data-lid="kcdc1" }. 

A useful fact here is that for any eigenvalue $\lambda\in \sigma(A)$ of a linear operator $A:V\rightarrow V$, the restriction

$$N_\lambda:=(A-\lambda I)\vert_{G_\lambda(A)}: G_\lambda(A)\rightarrow G_\lambda(A)$$

to the generalized eigenspace $G_\lambda(A)$ is a nilpotent operator. 

::: Definition 7
A linear operator $N:V \rightarrow V$ on a vector space $V$ is called *nilpotent* if there exists an integer $k$ such that $N^k=0$. The smallest such $k$ is called the *(nilpotency) index* of $N$. 
:::

Thus, if we can find a canonical form for an arbitrary nilpotent operator, then we can put the entire matrix $A$ in canonical form as well. 

Let $N: V\rightarrow V$ be a nilpotent operator of index $k$. Then there exists some $v\in V$ such that $N^{k-1}v\neq 0$. This vector also shows that the inclusions in [Lemma 1](#lem1){: data-lid="5he7w" } are strict, because $N^{k-i}v\in \ker N^i$ but $N^{k-i}v\not\in\ker N^{i-1}$. In other words, $v, Nv, \ldots, N^{k-1}v$ are all distinct. More generally, the following holds.

::: Lemma 8
Suppose that a linear operator $N: V\rightarrow V$ on a vector space $V$ and a vector $v$ satisfy $N^kv=0$ and $N^{k-1}v\neq 0$. Then the vectors

$$v, \quad Nv, \quad\cdots,\quad N^{k-1}v$$

are linearly independent. 
:::
::: Proof
Suppose that

$$a_0v+a_1 Nv+\cdots +a_{k-1}N^{k-1}v=0$$

Applying $N^{k-1}$ to both sides and using $N^kv=0$, we get $a_0N^{k-1}v=0$. Since $N^{k-1}v\neq 0$ by assumption, it follows that $a_0=0$, and thus

$$a_1Nv+\cdots +a_{k-1}N^{k-1}v=0$$

Applying $N^{k-2}$ to both sides now gives $a_1=0$, and repeating this argument yields the desired result. 
:::

That is, the $k$ vectors $v, Nv, \ldots, N^{k-1}v$ form a basis of a $k$-dimensional subspace $U$ of $V$. (A subspace of this form is called the *cyclic subspace* defined by $v$.) This particular basis is of interest because the matrix of $N\vert_U$ with respect to $N^{k-1}v, \ldots, Nv, v$ is

$$\begin{pmatrix}0&1&0&\cdots&0\\ 0&0&1&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\ 0&0&0&\cdots&1\\ 0&0&0&\cdots&0\end{pmatrix}\tag{1}$$

Our idea is to take this as the canonical form of a nilpotent operator. 

Our task is therefore the following: given an arbitrary vector space $V$ and a nilpotent operator $N$ on it, write $V$ as a direct sum of cyclic subspaces. 

::: Theorem 9 (Cyclic Decomposition Theorem, or Second Decomposition Theorem)
For any nilpotent operator $N: V\rightarrow V$ on a finite-dimensional vector space $V$, there exists a decomposition

$$V=U_1\oplus \cdots\oplus U_e$$

into cyclic subspaces.
:::

The proof of this theorem is as follows. Let $k_1$ be the nilpotency index of $N$, and choose a vector $v_1$ such that $N^{k_1}v_1=0$ but $N^{k_1-1}v_1\neq 0$. Consider the cyclic subspace

$$U_1=\span (N^{k_1-1}v_1, \cdots, Nv_1, v_1)$$

defined by this vector. If $U_1=V$, there is nothing more to prove. Otherwise, we find an *$N$-invariant* subspace $W_1$ such that $V=U_1\oplus W_1$. Clearly $N$ is also nilpotent on $W_1$, so we can let $k_2$ be the nilpotency index of $N\vert_{W_1}$ and choose $v_2$ such that $N^{k_2}v_2=0$ but $N^{k_2-1}v_2\neq 0$. This again gives a cyclic subspace

$$U_2=\span (N^{k_2-1}v_2, \cdots, Nv_2, v_2)$$

and we take an $N$-invariant complement of $U_2$ in turn. Repeating this process, we obtain the desired decomposition. 

The crucial point of this proof is that the complement $W$ of $U$ can be chosen to be $N$-invariant. 

::: Lemma 10
Let $N$ be a nilpotent operator of index $k$ on an arbitrary vector space $V$, and choose a vector $v$ satisfying $N^{k-1}v\neq 0$. Then for the cyclic subspace

$$U=\span(v, Nv, \ldots, N^{k-1}v)$$

generated by $v$, there exists an $N$-invariant space $W$ such that $V=U\oplus W$. 
:::

This can be proved by induction on the nilpotency index of $N$, but the proof is somewhat tedious, so we omit it. 

In any case, this process shows that an arbitrary nilpotent operator $N$ can be represented as a direct sum of matrices of the form (1) above (that is, as a block diagonal matrix with such matrices on the diagonal). Since $N$ came from the nilpotent operator $A-\lambda I$ on the generalized eigenspace $G_\lambda(A)$, we make the following definition.

::: Definition 11
The *Jordan block* $J_k(\lambda)$ of size $k$ is the $k\times k$ matrix

$$J_k(\lambda)=\begin{pmatrix}\lambda&1&0&\cdots&0\\0&\lambda&1&\cdots&0\\\vdots&\vdots&\ddots&\ddots&\vdots\\0&0&\cdots&\lambda&1\\0&0&\cdots&0&\lambda\end{pmatrix}$$
:::

Combining [Theorem 6](#thm6){: data-lid="vro9x" } and [Theorem 9](#thm9){: data-lid="uxmzd" }, we obtain the following theorem.

::: Theorem 12 (Jordan canonical form)
Let $A:V\rightarrow V$ be an arbitrary linear operator on a finite-dimensional vector space $V$. With respect to a suitable basis of $V$, the matrix representation of $A$ takes the form

$$J=\begin{pmatrix}J_{k_1}(\lambda_1)&0&\cdots&0\\0&J_{k_2}(\lambda_2)&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&J_{k_m}(\lambda_m)\end{pmatrix}$$

where each $J_{k_i}(\lambda_i)$ is a Jordan block. A matrix of this form is called the *Jordan canonical form* of $A$.
:::

::: Example 13
Let us find the Jordan canonical form of the matrix

$$A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$$

from [Example 2](#ex2){: data-lid="yr2k6" }. The only eigenvalue of $A$ is $\lambda=1$, and we have already computed

$$A-I=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$$

and

$$\ker(A-I)=\span\{(1,0,0)\},\quad \ker(A-I)^2=\span\{(1,0,0),(0,1,0)\},\quad \ker(A-I)^3=\mathbb{R}^3$$

Thus, applied to $A$, [Theorem 6](#thm6){: data-lid="9suiv" } simply says $V=G_1(A)$. 

Next we apply [Theorem 9](#thm9){: data-lid="2ab5v" } on $G_1(A)$. As we saw above, $(A-I)^3=0$ but $(A-I)^2\neq 0$, and indeed $v=(0,0,1)$ satisfies $(A-I)^2 v\neq 0$. Then we have

$$v_1=(A-I)^2v=(1,0,0),\qquad v_2=(A-I)v=(1,1,0),\qquad v_3=v=(0,0,1)$$

and these span $G_1(A)$. Taking $\mathcal{B}=(v_1, v_2, v_3)$ as a basis of $V$, we compute

$$Av_1 = A\begin{pmatrix}1\\0\\0\end{pmatrix} = \begin{pmatrix}1\\0\\0\end{pmatrix} = v_1$$

$$Av_2 = A\begin{pmatrix}1\\1\\0\end{pmatrix} = \begin{pmatrix}2\\1\\0\end{pmatrix} = v_1 + v_2$$

$$Av_3 = A\begin{pmatrix}0\\0\\1\end{pmatrix} = \begin{pmatrix}1\\1\\1\end{pmatrix} = v_2 + v_3$$

Therefore, the matrix representation of $A$ with respect to the basis $\mathcal{B}$ is

$$[A]_{\mathcal{B}} = \begin{pmatrix}1&1&0\\0&1&1\\0&0&1\end{pmatrix} = J_3(1)$$

so the Jordan canonical form of $A$ consists of a single Jordan block of size 3.
:::

The uniqueness of the Jordan canonical form follows from the fact that the sizes of the Jordan blocks are determined by $\dim\ker N^k-\dim\ker N^{k-1}$. Since this is independent of the choice of basis, the Jordan canonical form is uniquely determined up to the order of the Jordan blocks.

## Rational Canonical Form

The Jordan canonical form displays the eigenvalue $\lambda$ explicitly in each block, and therefore depends on the assumption that $\mathbb{K}$ is algebraically closed. There is another canonical form that encodes the same information using only the coefficients of polynomials, without mentioning eigenvalues; its basic unit is the companion matrix.

::: Definition 14
The *companion matrix* $C(p)$ of a monic polynomial $p(\x)=\x^d+c_{d-1}\x^{d-1}+\cdots+c_1\x+c_0$ is the $d\times d$ matrix

$$C(p)=\begin{pmatrix}0&0&\cdots&0&-c_0\\1&0&\cdots&0&-c_1\\0&1&\cdots&0&-c_2\\\vdots&\vdots&\ddots&\vdots&\vdots\\0&0&\cdots&1&-c_{d-1}\end{pmatrix}$$
:::

An operator $T:V\rightarrow V$ is said to be *cyclic* if there exists $v\in V$ such that $\{v,Tv,\ldots,T^{d-1}v\}$ ($d=\dim V$) is a basis of $V$; such a $v$ is called a cyclic vector.

::: Proposition 15
Let $T:V\rightarrow V$ be an operator on a space of dimension $d$ with a cyclic vector $v$. Then the minimal polynomial $p$ of $T$ has degree $d$, and the matrix representation of $T$ with respect to the cyclic basis $\{v,Tv,\ldots,T^{d-1}v\}$ is $C(p)$. In particular, the Jordan block $J_k(\lambda)$ of [Definition 11](#def11){: data-lid="dxeiz" } is similar to the companion matrix of $(\x-\lambda)^k$.
:::
::: Proof
Since $\{v,Tv,\ldots,T^{d-1}v\}$ is linearly independent, we can write $T^dv$ as a linear combination

$$T^dv=-(c_0v+c_1Tv+\cdots+c_{d-1}T^{d-1}v)$$

of these vectors. If we use the coefficients to define $p(\x)=\x^d+c_{d-1}\x^{d-1}+\cdots+c_0$, then $p(T)v=0$. It follows that $p(T)T^iv=T^ip(T)v=0$ for every $T^iv$, and since these vectors span $V$, $p(T)=0$. On the other hand, if $q$ is a nonzero polynomial of degree less than $d$, then $q(T)v$ is a nontrivial linear combination of $\{v,\ldots,T^{d-1}v\}$ and hence nonzero, so $p$ is the minimal polynomial of $T$. In this basis, $T$ acts by $T^iv\mapsto T^{i+1}v$ for $i<d-1$ and sends $T^{d-1}v$ to the combination above, so its matrix representation is exactly $C(p)$.

As for $J_k(\lambda)$, the matrix $N=J_k(\lambda)-\lambda I$ is nilpotent of index $k$, so if we choose $v$ with $N^{k-1}v\neq 0$, then $\{v,Nv,\ldots,N^{k-1}v\}$ is a basis by [Lemma 8](#lem8){: data-lid="04k8g" }. Since $J_k(\lambda)=\lambda I+N$, the set $\{v,J_k(\lambda)v,\ldots,J_k(\lambda)^{k-1}v\}$ spans the same space, so $v$ is a cyclic vector. The minimal polynomial of $J_k(\lambda)$ is $(\x-\lambda)^k$, so by the result above $J_k(\lambda)$ is similar to the companion matrix of $(\x-\lambda)^k$.
:::

The Jordan block and the companion matrix are not actually the same matrix, because the corresponding bases are built from powers of different operators. The basis giving the companion matrix of [Definition 14](#def14){: data-lid="pjzpy" } is $\{v, Tv, \ldots, T^{d-1}v\}$, whereas the basis giving the Jordan block is $\{N^{k-1}v, \ldots, Nv, v\}$ for $N=T-\lambda I$. Only when $\lambda=0$, where the two are the same basis in reverse order, is the discrepancy merely a matter of ordering convention. Both canonical forms are firmly established, however, and adjusting either one to match the other would break with the standard, so we content ourselves with this brief remark. More generally, we obtain the following.

::: Theorem 16 (Rational Canonical Form)
Let $A$ be an arbitrary linear operator on a finite-dimensional vector space $V$ over an algebraically closed field. With respect to a suitable basis of $V$, the matrix representation of $A$ is a block diagonal matrix of companion matrices

$$\begin{pmatrix}C(p_1)&&\\&\ddots&\\&&C(p_r)\end{pmatrix},\qquad p_i=(\x-\lambda_i)^{k_i}$$

where each $(\x-\lambda_i)^{k_i}$ is the *elementary divisor* corresponding to the Jordan block $J_{k_i}(\lambda_i)$ of $A$.
:::
::: Proof
By [Theorem 12](#thm12){: data-lid="l7u21" }, $A$ is similar to a direct sum of Jordan blocks $J_{k_i}(\lambda_i)$, and by [Proposition 15](#prop15){: data-lid="lviva" }, each $J_{k_i}(\lambda_i)$ is similar to $C((\x-\lambda_i)^{k_i})$, so putting these together gives the desired block diagonal form.
:::

Needless to say, the real value of the rational canonical form is that it applies even when $\mathbb{K}$ is *not* algebraically closed. To fit the flow of this post, the proof above used the Jordan form to obtain the companion form of the elementary divisors $(\x-\lambda_i)^{k_i}$. Even when the eigenvalues do not lie in $\mathbb{K}$, however, the irreducible factorization of the minimal polynomial together with a cyclic decomposition puts an arbitrary operator into a standard form consisting of the companion matrices of its *invariant factors* $p_1\mid p_2\mid\cdots\mid p_r$, where $p_r$ is the minimal polynomial. This general form follows from the structure theorem for $\mathbb{K}[\x]$-modules, and gives a canonical form defined entirely over $\mathbb{K}$ without any mention of eigenvalues.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---

[^1]: The most nontrivial part of this proof is that the complement $W_1$ of $U_1$ can be made $N$-invariant, and this must be shown directly by induction.
