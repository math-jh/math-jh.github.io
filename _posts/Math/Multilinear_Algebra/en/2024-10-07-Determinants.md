---
title: "Determinants"
description: "We define the determinant on free modules and prove its basic properties. We cover the multiplication formula, the relationship with invertibility of linear maps, minors and characteristic polynomials, and the Cayley-Hamilton proposition."
excerpt: "Determinants of endomorphisms of free modules, minors, characteristic polynomials, and the Cayley-Hamilton proposition"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/determinants
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-10-07
weight: 11
translated_at: 2026-06-01T18:30:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-24T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Determinant

In an earlier post, we saw that if a free $A$-module $M$ has a basis $(e_i)_{i\in I}$, then the elements $e_J$ of the form

$$e_J=e_{j_1}\wedge e_{j_2}\wedge\cdots\wedge e_{j_k},\qquad j_1<\cdots < j_k, \quad J=\{j_1,\ldots, j_k\}$$

form a basis of $\bigwedge(M)$. ([§Tensor Algebra, ⁋Proposition 13](/en/math/multilinear_algebra/tensor_algebras#prop13){: data-lid="2tgfs" }) In particular, those with $\lvert J\rvert=n$ form a basis of $\bigwedge^n(M)$.

Now suppose $M$ has a finite basis $e_1,\ldots, e_n$. Then the basis of $\bigwedge^n(M)$ consists of the single element $e_1\wedge\cdots\wedge e_n$. For any $u\in\End_\rMod{A}(M)$, the functoriality of $\bigwedge$ induces a linear map $\bigwedge^n(u):\bigwedge^n(M)\rightarrow\bigwedge^n(M)$, and by the above it must have the form $x\mapsto \alpha x$.

::: Definition 1
Let $M$ be a free $A$-module with a finite basis $e_1,\ldots, e_n$. For any $u\in\End_\rMod{A}(M)$, the element $\alpha\in A$ obtained above is called the *determinant* of $u$ and is denoted by $\det u$.
:::

The following proposition is immediate from the definition.

::: Proposition 2
The following hold.

1. For any $u,v\in\End_\rMod{A}(M)$, we have $\det(u\circ v)=(\det u)(\det v)$.
2. $\det(\id_M)=1$.
3. For any $u\in\Aut_\rMod{A}(M)$, $\det u$ has a multiplicative inverse in $A$, given by $\det(u)^{-1}=\det(u^{-1})$.
:::

::: Corollary 3
For a finite-dimensional free $A$-module $M$ and $u\in\End_\rMod{A}(M)$, the following are equivalent.

1. $u$ is bijective.
2. $\det u$ is invertible in $A$.
:::
::: Proof
It suffices to show that condition 2 implies condition 1. Setting $x_i=u(e_i)$, we obtain

$$x_1\wedge \cdots\wedge x_n=\det(u) e_1\wedge\cdots\wedge e_n$$

Now multiply both sides by $\det(u)^{-1}$ and consider the change of basis obtained from the resulting equation.
:::

Fix a free $A$-module $M$ and a basis $e_1,\ldots, e_n$ of $M$. For any elements $x_1,\ldots, x_n$ of $M$, there exists $\alpha$ such that

$$x_1\wedge \cdots\wedge x_n=\alpha e_1\wedge\cdots\wedge e_n$$

and we denote it by $\det(x_1,\ldots, x_n)$. To compute this value in practice, we express each $x_i$ as a linear combination of $e_1,\ldots, e_n$ and simplify using $e_i\wedge e_i=0$ and $e_i\wedge e_j=-e_j\wedge e_i$. For $A=\mathbb{K}$, we have already seen this in [\[Linear Algebra\] §Existence and Uniqueness of the Determinant](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#lem2){: data-lid="15kx7" }. In a little more detail, write an arbitrary $X\in\Mat_n(A)$ in terms of its column vectors as $X=(x_1,\ldots, x_n)$. Then $\det(u)$ is well-defined for the unique $u\in\End_\rMod{A}(M)$ satisfying $u(e_i)=x_i$, and comparing with the formula in the proof of [Corollary 3](#cor3){: data-lid="drqhn" } shows that $\det (x_1,\ldots, x_n)=\det(u)$. This allows us to formulate a matrix version of [Proposition 2](#prop2){: data-lid="ovhgw" }, and the process of computing it is precisely [\[Linear Algebra\] §Existence and Uniqueness of the Determinant](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#lem2){: data-lid="5o46g" }. In particular, we see that $\det(u^\ast)=\det(u)$.

## Minors of a Matrix

One method for computing determinants was [\[Linear Algebra\] §Existence and Uniqueness of the Determinant, ⁋Theorem 12](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#thm12){: data-lid="kgoj2" }, which uses the Laplace expansion. We have already covered this computation and will not repeat it, but the $\det A^{(i,j)}$ that appeared there can be generalized.

Let $X=(\xi_{ij})\in\Mat_{I\times J}$ be arbitrary. If we fix total orderings on $I$ and $J$, then for any finite subsets $H\subseteq I$ and $K\subseteq J$, the indices of the corresponding submatrix $X_{H,K}=(\xi_{i,j})_{i\in H,j\in K}$ are also totally ordered. Consider in particular the case $\lvert H\rvert=\lvert K\rvert$. The following lemma is then clear.

::: Lemma 4
Let $M$ be a free $A$-module with basis $(e_i)_{i\in I}$, and fix a total ordering on $I$. For any natural number $p$, consider the basis

$$(e_J=e_{j_1}\wedge\cdots\wedge e_{j_p})_{\lvert J\rvert=p}$$

of $\bigwedge^p(M)$. Given any $p$ elements $x_1,\ldots, x_p$ of $M$, write them in the form

$$x_j=\sum_{i\in I} \xi_{ij}e_i$$

and define the matrix $X=(\xi_{ij})_{(i,j)\in I\times p}\in\Mat_{I\times p}(A)$. Then the equation

$$x_1\wedge x_2\wedge\cdots\wedge x_p=\sum_{\lvert J\rvert=p}\det X_{J,\{1,\ldots, p\}}e_J$$

holds.
:::

::: Proposition 5
Let $M,N$ be two free $A$-modules with finite bases $(e_i)_{1\leq i\leq m}$, $(f_j)_{1\leq j\leq n}$ respectively, and let $X$ be the matrix representation of an $A$-linear map $u:M\rightarrow N$ with respect to these bases. Then for any natural number $p$ less than or equal to $\min(m,n)$, the matrix representation of $\bigwedge^p(u):\bigwedge^p(M) \rightarrow\bigwedge^p(N)$ with respect to the bases $(e_I)_{\lvert I\rvert=p}$ and $(f_J)_{\lvert J\rvert=p}$ is given by $(\det(X_{J,I}))$.
:::
::: Proof
List the elements of $I$ in increasing order as $i_1<\cdots< i_p$. By the definition of $\bigwedge^p(u)$, we have

$${\bigwedge}^p(u)(e_I)=u(e_{i_1})\wedge\cdots\wedge u(e_{i_p})$$

so it suffices to apply the preceding lemma.
:::

::: Corollary 6
Let $M$ be a free $A$-module with a finite basis $(e_i)_{1\leq i\leq n}$. Then for any $u\in\End_\rMod{A}(M)$ and $\alpha,\beta\in A$, we have

$$\det(\alpha\cdot\id_M+\beta u)=\sum_{k=0}^n\tr\left({\bigwedge}^k(u)\right)\alpha^{n-k}\beta^k$$
:::
::: Proof
The left-hand side is obtained by writing the wedge product

$$(\alpha e_1+\beta u(e_1))\wedge\cdots\wedge(\alpha e_n+\beta u(e_n))$$

as a multiple of $e_1\wedge\cdots\wedge e_n$. For each integer $p$ with $0\leq p\leq n$ and each subset $P$ of $\{1,\ldots, n\}$ with $\lvert P\rvert=p$, set

$$x_i=\begin{cases}u(e_i)&\text{if $i\in P$}\\e_i&\text{otherwise}\end{cases}$$

and define the element $x_P=x_1\wedge\cdots\wedge x_n$ of $\bigwedge^n(M)$. Expanding the wedge product above completely, we see that it equals the sum of all the terms $\alpha^{n-p}\beta^p x_P$.

To simplify $x_P$, let $\{1,\ldots, n\}\setminus P=Q$, and list the elements of $P$ and $Q$ in increasing order as

$$P=\{i_1< i_2<\cdots< i_p\},\qquad Q=\{j_1< j_2<\cdots < j_{n-p}\}$$

Interchanging the factors indexed by $P$ with those indexed by $Q$, we can write

$$x_P=\gamma_{P,Q}e_{j_1}\wedge\cdots\wedge e_{j_{n-p}}\wedge u(e_{i_1})\wedge\cdots\wedge u(e_{i_p})$$

Here $\gamma_{P,Q}$ is the sign arising from this reordering, given explicitly by

$$\gamma_{P,Q}=(-1)^{\lvert S\rvert},\qquad S=\{(i,j)\in P\times Q\mid i< j\}$$

By the definition of $X$ and [Lemma 4](#lem4){: data-lid="vgovz" }, we have

$$u(e_{i_1})\wedge\cdots\wedge u(e_{i_p})=\sum_{\lvert I\rvert=p}\det(X_{I,P})e_I$$

and substituting this yields

$$x_P=\gamma_{P,Q}\sum_{\lvert I\rvert=p}\det X_{I,P} e_Q\wedge e_I$$

Since $\lvert I\rvert=p$ and $\lvert Q\rvert=n-p$, the elements $e_Q$ and $e_I$ always share some factor $e_i$ unless $I=P$, so the above expression becomes

$$x_P=\det (X_{P,P} )e_1\wedge e_2\wedge\cdots\wedge e_n$$

By [Proposition 5](#prop5){: data-lid="j25m6" }, for a fixed $p$, the sum of $\det(X_{P,P})$ over all $P$ with $\lvert P\rvert=p$ is $\tr\left(\bigwedge^p(u)\right)$, which completes the proof.
:::

In particular, setting $\alpha=\beta=1$ yields $\tr(\bigwedge(u))=\det(\id_M+u)$.

## Characteristic Polynomial

We now define the characteristic polynomial.

Consider the polynomial algebra $A[\x]$ and the canonical inclusion $\iota: A \hookrightarrow A[\x]$. Extension of scalars gives $\iota_!M=A[\x]\otimes_A M$ the structure of an $A[\x]$-module. ([\[Algebraic Structures\] §Change of Scalars, ⁋Definition 3](/en/math/algebraic_structures/change_of_base_ring#def3){: data-lid="qq5fc" }) Moreover, any $u\in\End_\rMod{A}(M)$ determines $\iota_!u\in\End_\rMod{A[\x]}(\iota_!M)$.

For any $u\in\End_\rMod{A}(M)$, we introduce the notation

$$u^k=\underbrace{u\circ\cdots\circ u}_\text{$k$ times}$$

Then for any $p\in A[\x]$, we can regard $p(u)$ as an element of $\End_\rMod{A}(M)$, and for any $p,q\in A[\x]$ we have

$$(pq)(u)=p(u)\circ q(u)=q(u)\circ p(u)$$

Therefore, the $A[\x]$-action on $M$ defined by

$$p\bullet x=p(u)(x)$$

makes $M$ into an $A[\x]$-module. This scalar multiplication defines a map

$$\rho: A[\x]\otimes_A M \rightarrow M;\qquad p\otimes_A x\mapsto p\bullet x\tag{1}$$

which is $A$-linear. In fact, $\rho$ is $A[\x]$-linear, since for any $p\in A[\x]$ and $q\otimes x\in \iota_!M$ we have

$$\rho(p(q\otimes_Ax))=\rho((pq)\otimes_Ax)=(pq)\bullet x=(pq)(u)(x)=p(u)(q(u)x)=p\bullet\rho(q\otimes_Ax)$$

To avoid confusion, we write $M_u$ for $M$ regarded as an $A[\x]$-module. If we view $u$ as a function from $M_u$ to $M_u$, then

$$u(p\bullet x)=u(p(u)(x))=(\x p)\bullet x=(p\x)\bullet x=p\bullet(u(x))$$

so $u$ is an $A[\x]$-module endomorphism. From this equation and (1), we see that

$$\rho\circ(\iota_!u)=u\circ\rho$$

::: Proposition 7
In the above setting, define the $A[\x]$-endomorphism $\psi=\x-\iota_!u$ by

$$\psi(p\otimes_Ax)=(\x p)\otimes_Ax -p\otimes_A u(x)$$

Then the following sequence of $A[\x]$-modules

$$\iota_!M\overset{\psi}{\rightarrow}\iota_!M\overset{\rho}{\rightarrow}M_u\rightarrow 0$$

is exact.
:::
::: Proof
It suffices to show that $\ker\rho\subseteq \im\psi$. Let $z\in\ker\rho$ be arbitrary. Write $z$ as a sum of elements of the form $p\otimes_A x$, expand each $p$ as a linear combination of $1,\x,\x^2,\ldots$, and collect the terms by powers $\x^k$. This gives

$$z=\sum_k \x^k\otimes_A x_k,\qquad x_k\in M$$

The condition $z\in\ker\rho$ then says that

$$\rho(z)=\sum_k u^k(x_k)=0$$

Hence $\sum 1\otimes u^k(x_k)=0$, and therefore

$$z=\sum_k (\x^k\otimes_A x_k-1\otimes_A u^k(x_k))=\sum_k (\x^k-\iota_!u^k)(1\otimes x_k)$$

In $\iota_!M=A[\x]\otimes_A M$, $\x$ acts on the $A[\x]$ factor and $\iota_!u$ acts on $M$, so the two commute. Thus the above expression can be written as

$$\sum_k (\x-\iota_!u)\circ\left(\sum_{j=0}^{k-1} \x^j (\iota_!u)^{k-j-1}\right)(1\otimes_A x_k)$$

which completes the proof.
:::

Applying [Corollary 6](#cor6){: data-lid="xhn59" } to the determinant of $\psi$, we obtain

$$\det (\x-\iota_!u)=\sum_{k=0}^n (-1)^k\tr\left({\bigwedge}^k(\iota_!u)\right)\x^{n-k}$$

The matrix representation $[u]_\mathcal{B}^\mathcal{B}$ of $u$ is equal to the matrix representation $[\iota_!u]_{\mathcal{B}'}^{\mathcal{B}'}$ of $\iota_!u$ with respect to the $A[\x]$-basis $\mathcal{B}'=(1\otimes e_i)_{1\leq i\leq n}$ of $\iota_!M$, so the above formula can be written as

$$\det (\x-\iota_!u)=\sum_{k=0}^n (-1)^k\tr\left({\bigwedge}^k(u)\right)\x^{n-k}$$

::: Definition 8
The polynomial $\det(\x-\iota_!u)$ defined above is called the *characteristic polynomial* of $u$ and is denoted by $\chi_u(\x)$.
:::

From the preceding formula, we see that in the characteristic polynomial the coefficient of $\x^n$ is $1$, the coefficient of $\x^{n-1}$ is $-\tr(u)$, and the constant term is $(-1)^n\det(u)$.

::: Proposition 9 (Cayley-Hamilton)
$\chi_u(u)=0$.
:::
::: Proof
We must show that $\chi_u(u)(x)=0$ for any $x\in M$. By (1), $\chi_u(u)(x)$ is equal to $\rho(\chi_u(\x)\otimes_Ax)$. Now we have

$$\chi_u(\x)\otimes_Ax=\chi_u(\x)(1\otimes_Ax)=\det(\x-\iota_!u)(1\otimes_Ax)$$

By the Laplace expansion, any matrix $X$ and its cofactor matrix $Y$ satisfy $XY^t=(\det X)I$, so there exists some $v\in\End_\rMod{A[\x]}(\iota_!M)$ such that

$$\det(\x-\iota_!u)(1\otimes_Ax)=(\x-\iota_!u)(v(1\otimes_A x))$$

The desired result now follows from [Proposition 7](#prop7){: data-lid="6lztw" }.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
