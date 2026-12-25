---
title: "Eigenspace Decomposition"
description: "We discuss when a vector space decomposes into a direct sum of eigenspaces, and the diagonalization of matrices. We also explain necessary and sufficient conditions for a vector space to be a direct sum of subspaces, and the role that bases play."
excerpt: "Direct sums, diagonalization of matrices, and the eigenspace decomposition of a vector space"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/eigenspace_decomposition
sidebar: 
    nav: "linear_algebra-en"


date: 2022-09-18

weight: 16
translated_at: 2026-06-26T20:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-17T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Direct Sums of Spaces

Let $\lambda$ be an eigenvalue of an $n\times n$ matrix $A$. By definition, any vector $v$ in the eigenspace $E_\lambda$ corresponding to $\lambda$ satisfies

$$Av=\lambda v$$

Thus, when restricted to $E_\lambda$, $A$ becomes the very tractable map $v\mapsto \lambda v$.

More generally, regard $A$ as a linear map from $\mathbb{K}^n$ to $\mathbb{K}^n$, and assume that the domain $\mathbb{K}^n$ can be covered by the eigenspaces $E_\lambda$. That is, suppose that

$$\mathbb{K}^n=\span\left(\bigcup_{\lambda\in\sigma(A)}E_\lambda\right)$$

Then any $v\in\mathbb{K}^n$ can be written as

$$v=\sum_{\lambda\in\sigma(A)}v_\lambda$$

for some $v_\lambda\in E_\lambda$, and therefore

$$Av=A\left(\sum_{\lambda\in\sigma(A)}v_\lambda\right)=\sum_{\lambda\in\sigma(A)}Av_\lambda$$

Since $Av_\lambda=\lambda v_\lambda$ by the argument above, we obtain

$$Av=\sum_{\lambda\in\sigma(A)}\lambda v_\lambda$$

Of course, for this calculation to make sense, there must be only one way to write $v$ as a sum of the $v_\lambda$. This leads to the following definition.

::: Definition 1
A $\mathbb{K}$-vector space $V$ is the *direct sum* of its subspaces $(W_i)_{i\in I}$ if for every $v\in V$ there exists a *unique* family $(v_i)_{i\in I}$ of elements $v_i\in W_i$ whose sum is $v$, that is,[^1]

$$v=\sum_{i\in I} v_i$$

In this case, we write $V=\bigoplus_{i\in I}W_i$.
:::

The simplest nontrivial case is when $I$ has two elements.

::: Proposition 2
For two subspaces $W_1,W_2$ of a $\mathbb{K}$-vector space $V$, we have $V=W_1\oplus W_2$ if and only if $V=W_1+W_2$ and $W_1\cap W_2=\{0\}$.
:::
::: Proof
First, assume that $V=W_1\oplus W_2$. By definition, $W_1+W_2\subseteq V$ is obvious. Conversely, any $v\in V$ can be written as $v=w_1+w_2$ for some $w_i\in W_i$, so $V\subseteq W_1+W_2$ as well. Hence $V=W_1+W_2$. If $W_1\cap W_2\neq \{0\}$, then for a nonzero $w\in W_1\cap W_2$ we have

$$w=0+w=w+0$$

which contradicts the uniqueness in [Definition 1](#def1){: data-lid="yef1w" }.

Conversely, suppose that $V=W_1+W_2$ and $W_1\cap W_2=\{0\}$. Since $V=W_1+W_2$, any $v\in V$ can be written as $v=w_1+w_2$ for some $w_i\in W_i$. This expression is unique, because if

$$v=w_1+w_2=w_1'+w_2'$$

then in

$$w_1-w_1'=w_2'-w_2$$

the left-hand side is an element of $W_1$ and the right-hand side is an element of $W_2$, so $w_1-w_1'=w_2'-w_2=0$ by the condition $W_1\cap W_2=\{0\}$.
:::

One direction of this proposition holds even when $I$ has three or more elements. That is, if $V=\bigoplus_{i\in I}W_i$, then $V=\sum_{i\in I}W_i$ and $W_i\cap W_j=\{0\}$ whenever $i\neq j$, and the proof is the same as above. The converse, however, does not hold in general.

For example, let $V=\mathbb{R}^2$ and take the two standard basis vectors $e_1,e_2$ of $V$. If we set $W_1=\mathbb{R}e_1$, $W_2=\mathbb{R}e_2$, and $W_3=\mathbb{R}(e_1+e_2)$, then $V=W_1+W_2+W_3$ and $W_i\cap W_j=\{0\}$ whenever $i\neq j$, but $V\neq W_1\oplus W_2\oplus W_3$. Indeed, as the equation

$$e_1+e_2=e_1+e_2+0=0+0+(e_1+e_2)$$

shows, there is more than one way to represent $e_1+e_2\in V$.

As another example, take a basis $\mathcal{B}=\{x_1,\ldots, x_n\}$ of $V$. If we set $W_i=\mathbb{K}x_i$, then the condition that $\mathcal{B}$ is a basis is exactly the condition that $V$ is the direct sum of the $W_i$. More generally, the following holds.

::: Proposition 3
Let $V$ be a $\mathbb{K}$-vector space with subspaces $(W_i)_{i\in I}$, and let $\mathcal{B}_i$ be a basis of each $W_i$. Then $V=\bigoplus_{i\in I} W_i$ if and only if $\mathcal{B}_i\cap\mathcal{B}_j=\emptyset$ whenever $i\neq j$ and $\bigcup_{i\in I}\mathcal{B}_i$ is a basis of $V$.
:::
::: Proof
First, assume that $V=\bigoplus W_i$ and choose bases $\mathcal{B}_i$ of the $W_i$. If $\mathcal{B}_i\cap\mathcal{B}_j\neq\emptyset$, then $W_i\cap W_j\neq\{0\}$, which contradicts the discussion after [Proposition 2](#prop2){: data-lid="9o3uf" }, so we must have $\mathcal{B}_i\cap\mathcal{B}_j=\emptyset$. Since $V=\bigoplus W_i$, for any $v\in V$ there exist unique $w_i$ satisfying

$$v=\sum_{i\in I} w_i$$

Within each $W_i$, moreover, $w_i$ can be written uniquely as a linear combination of elements of $\mathcal{B}_i$. Hence $\bigcup\mathcal{B}_i$ is a basis of $V$.

Reversing this argument proves the converse.
:::

It follows that $\dim V=\sum_{i\in I}\dim W_i$.

## Diagonalization

We now look at how to decompose $\mathbb{K}^n$ into eigenspaces. By [Proposition 3](#prop3){: data-lid="b59wj" }, decomposing the vector space $\mathbb{K}^n$ into the eigenspaces $E_\lambda$ is the same as putting together bases of the $E_\lambda$ to form a basis of $\mathbb{K}^n$. If a nonzero vector $x_1$ is an eigenvector corresponding to an eigenvalue $\lambda_1$, then for another eigenvalue $\lambda_2$ we have

$$Ax_1=\lambda_1x_1\neq\lambda_2 x_1$$

so $x_1\not\in E_{\lambda_2}$. Therefore, however we choose bases of the $E_\lambda$, the bases of $E_{\lambda_1}, E_{\lambda_2}$ never overlap for distinct $\lambda_1,\lambda_2$. In fact, more is true.

::: Proposition 4
For a matrix $A$, let $x_1,\ldots, x_m$ be eigenvectors corresponding to distinct eigenvalues $\lambda_1,\ldots,\lambda_m$, respectively. Then the set $\{x_1,\ldots,x_m\}$ is linearly independent.
:::
::: Proof
Suppose for contradiction that the set $\{x_1,x_2,\ldots, x_m\}$ is linearly dependent. That is, there exist scalars $\alpha_i$, not all zero, satisfying

$$\alpha_1x_1+\alpha_2x_2+\cdots+\alpha_mx_m=0\tag{1}$$

Among all such $(\alpha_i)_{1\leq i\leq m}$, choose one for which $\supp(\alpha_i)$ is smallest and call it $(\beta_i)_{1\leq i\leq m}$. That is, if $\beta_i\neq0$ for exactly $k$ indices $i$, then no $(\alpha_i)_{1\leq i\leq m}$ with $\alpha_i\neq 0$ for fewer than $k$ indices $i$ satisfies equation (1).

If $\beta_i\neq0$ for only one $i$, then $\beta_ix_i=0$ gives $x_i=0$, contradicting the fact that $x_i$ is an eigenvector. Hence $\beta_i\neq 0$ for at least two of the $\beta_i$, and we may assume without loss of generality that $\beta_m\neq 0$. Then

$$x_m=\sum_{i=1}^{m-1}\left(-\frac{\beta_i}{\beta_m}\right)x_i$$

For convenience, we write this as $x_m=\sum_{i=1}^{m-1}\beta'_ix_i$. Multiplying both sides by $A$, we have

$$Ax_m=\sum_{i=1}^{m-1}\beta'_i(Ax_i)$$

and since the $x_m$ are eigenvectors,

$$\lambda_mx_m=\sum_{i=1}^{m-1}\beta'_i\lambda_i x_i$$

On the other hand, multiplying both sides of $x_m=\sum_{i=1}^{m-1}\beta'_ix_i$ by $\lambda_m$ gives

$$\lambda_mx_m=\sum_{i=1}^{m-1}\beta_i'\lambda_mx_i$$

Combining the last two equations, we obtain

$$0=\sum_{i=1}^{m-1}\beta_i'(\lambda_i-\lambda_m)x_i$$

and since $\beta_i'=-(\beta_i/\beta_m)$, multiplying both sides by $\beta_m$ and simplifying gives

$$0=\sum_{i=1}^{m-1}\beta_i(\lambda_i-\lambda_m)x_i$$

If we define $(\beta''_i)_{1\leq i\leq m}$ by

$$\beta_i''=\begin{cases}\beta_i(\lambda_i-\lambda_m)&1\leq i\leq m-1\\0&i=m\end{cases}$$

then this equation becomes

$$\beta_1''x_1+\beta_2''x_2+\cdots+\beta_m''x_m=0$$

By assumption, $\lambda_i-\lambda_m\neq 0$, so for $1\leq i\leq m-1$ we have $\beta_i''=0$ if and only if $\beta_i=0$. Therefore, $\beta_i''\neq 0$ for exactly $k-1$ of the indices $1\leq i\leq m-1$, and since $\beta_m''=0$, the size of $\supp(\beta_i'')_{1\leq i\leq m}$ is $k-1$. This contradicts the minimality of $(\beta_i)_{1\leq i\leq m}$, so the set $\{x_1,x_2,\ldots, x_m\}$ is linearly independent.
:::

Now let $A$ be any matrix, and for each eigenvalue $\lambda\in\sigma(A)$ let $\mathcal{B}_\lambda$ be a basis of the corresponding eigenspace $E_\lambda$. By the proposition above, $\mathcal{B}=\bigcup_{\lambda\in\sigma(A)}\mathcal{B}_\lambda$ is a linearly independent subset of $\mathbb{K}^n$. In general, however, there is no reason for $\mathcal{B}$ to be a basis of $\mathbb{K}^n$. For instance, in [§Characteristic Polynomial, ⁋Example 7](/en/math/linear_algebra/characteristic_polynomial#ex7){: data-lid="rshvj" }, where $\mathbb{K}=\mathbb{R}$, we have $\sigma(J)=\emptyset$ and hence $\mathcal{B}=\emptyset$. A similar problem can arise even if we assume that the characteristic polynomial of $A$ has exactly $n$ roots. For example, the matrix

$$A=\begin{pmatrix}1&1&1\\0&1&1\\0&0&1\end{pmatrix}$$

has characteristic polynomial $(\mathbf{x}-1)^3=0$, but the only eigenvector corresponding to the eigenvalue $1$ is $(1,0,0)$. In the language of the previous post, the eigenvalue $1$ has algebraic multiplicity $3$ and geometric multiplicity $1$.

The following proposition shows that the geometric multiplicity of an eigenvalue of a matrix can *never* exceed its algebraic multiplicity.

::: Proposition 5
For an eigenvalue $\lambda\in\mathbb{K}$ of an $n\times n$ matrix $A$, the geometric multiplicity of $\lambda$ never exceeds the algebraic multiplicity of $\lambda$.
:::
::: Proof
Let $k$ be the geometric multiplicity of $\lambda$, and let $x_1,\ldots, x_k$ be $k$ linearly independent vectors spanning $E_\lambda(A)$. Adding $(n-k)$ vectors $x_{k+1},\ldots, x_n$ to these, we can form a new basis $\{x_1,\ldots, x_n\}$ of $\mathbb{K}^n$. If we define the matrix $X$ by

$$X=(x_1\vert x_2\vert \cdots\vert x_n)$$

then the columns of $X$ are linearly independent, so $X^{-1}$ exists. Let $y_i$ denote the rows of $X^{-1}$. From $X^{-1}X=XX^{-1}=I$, we have

$$y_i\cdot x_j=\begin{cases}1&i=j\\ 0&i\neq j\end{cases}$$

Therefore, if we set $A'=X^{-1}AX$, we have

$$\begin{aligned}A'&=X^{-1}(AX)=\begin{pmatrix}y_1\\ y_2\\ \vdots\\ y_n\end{pmatrix}(Ax_1\vert Ax_2\vert \cdots\vert Ax_n)\\
&=\begin{pmatrix}y_1\cdot Ax_1&y_1\cdot Ax_2&\cdots& y_1\cdot Ax_k&\cdots&y_1\cdot Ax_n\\ y_2\cdot Ax_1&y_2\cdot Ax_2&\cdots &y_2\cdot Ax_k&\cdots &y_2\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ y_k\cdot Ax_1&y_k\cdot Ax_2&\cdots&y_k\cdot Ax_k&\cdots&y_k\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ y_n\cdot Ax_1&y_n\cdot Ax_2&\cdots &y_n\cdot Ax_k&\cdots&y_n\cdot Ax_n \end{pmatrix}\\
&=\begin{pmatrix}y_1\cdot (\lambda x_1)&y_1\cdot (\lambda x_2)&\cdots& y_1\cdot (\lambda x_k)&\cdots&y_1\cdot Ax_n\\ y_2\cdot (\lambda x_1)&y_2\cdot (\lambda x_2)&\cdots &y_2\cdot (\lambda x_k)&\cdots &y_2\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ y_k\cdot (\lambda x_1)&y_k\cdot (\lambda x_2)&\cdots&y_k\cdot (\lambda x_k)&\cdots&y_k\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ y_n\cdot (\lambda x_1)&y_n\cdot (\lambda x_2)&\cdots &y_n\cdot (\lambda x_k)&\cdots&y_n\cdot Ax_n \end{pmatrix}\\
&=\begin{pmatrix}\lambda&0&\cdots& 0&\cdots&y_1\cdot Ax_n\\ 0&\lambda&\cdots &0&\cdots &y_2\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ 0&0&\cdots&\lambda&\cdots&y_k\cdot Ax_n\\ \vdots&\vdots&\ddots&\vdots&\ddots&\vdots\\ 0&0&\cdots &0&\cdots&y_n\cdot Ax_n \end{pmatrix}\\
&=\begin{pmatrix}\lambda I_k&B\\ 0&C\end{pmatrix}\end{aligned}$$

Let $p_A(\mathbf{x})$ be the characteristic polynomial of $A$. By [§Characteristic Polynomial, ⁋Corollary 4](/en/math/linear_algebra/characteristic_polynomial#cor4){: data-lid="mzo2m" }, we have $p_A(\mathbf{x})=p_{A'}(\mathbf{x})$, and therefore

$$p_A(\mathbf{x})=p_{A'}(\mathbf{x})=\det(\mathbf{x}I-A')=(\mathbf{x}-\lambda)^k\det(\mathbf{x}I_{n-k}-C)$$

That is, the algebraic multiplicity of $\lambda$ in $p_A$ is at least $k$.
:::

Let $A$ be an $n\times n$ matrix with characteristic polynomial $p_A$. The sum of the algebraic multiplicities of the eigenvalues $\lambda$ cannot exceed $n$, the degree of $p_A$. Moreover, by the proposition above, the geometric multiplicity of each eigenvalue $\lambda$ cannot exceed its algebraic multiplicity. Finally, by the argument after [Proposition 4](#prop4){: data-lid="3u17g" }, $\mathbb{K}^n$ decomposes into eigenspaces only if the geometric multiplicities of the $\lambda$ add up to $n$. Putting all this together, we obtain the following proposition.

::: Proposition 6
For any $n\times n$ matrix $A$, $\mathbb{K}^n$ can be expressed as a direct sum of the eigenspaces of $A$ if and only if

1. the characteristic polynomial of $A$ has $n$ roots counted with multiplicity, and
2. the geometric multiplicity of each eigenvalue is equal to its algebraic multiplicity.
:::

In particular, if $\mathbb{K}$ is an algebraically closed field, the first condition is always satisfied, so we only need to consider the second.

While dealing with the diagonalization of matrices, we assume that the field $\mathbb{K}$ is algebraically closed. This is purely for convenience. If $\mathbb{K}$ is not algebraically closed, we simply pass to a field extension obtained by adjoining the roots of the characteristic polynomial of the matrix of interest. ([\[Field Theory\] §Algebraic Extensions](/en/math/field_theory/algebraic_extensions){: data-lid="f84fk" }) This is exactly how one obtains $\mathbb{C}$ from $\mathbb{R}$, for example, by adjoining the imaginary root $i$ of the equation $\x^2+1=0$.

## Diagonalization of Matrices

We have seen how to decompose $\mathbb{K}^n$ using the eigenvalues and eigenspaces of an $n\times n$ matrix $A$, and [Proposition 6](#prop6){: data-lid="ev2so" } tells us when such a decomposition is possible. Let us look again at the proof of [Proposition 5](#prop5){: data-lid="hcskw" }, which we used to prove this. There we added $n-k$ arbitrary vectors to a basis $x_1,\ldots, x_k$ of $E_\lambda$, used them to define the matrix $X=(x_1\mid\cdots\mid x_n)$, and saw by calculation that in

$$X^{-1}AX=\begin{pmatrix}\lambda I_k&B\\0&C\end{pmatrix}$$

the upper-left $k\times k$ block is the diagonal matrix $\lambda I_k$. If $A$ satisfies all the conditions of [Proposition 6](#prop6){: data-lid="k8eaf" }, however, we need not add the $n-k$ vectors $x_{k+1},\ldots, x_n$ haphazardly: we can choose them so that the $n$ vectors $x_1,\ldots, x_n$ are all made up of bases of the eigenspaces of $A$. Then the equation

$$y_i\cdot x_j=\begin{cases}1&i=j\\0&i\neq j\end{cases}$$

in the proof of [Proposition 5](#prop5){: data-lid="vq7ry" } shows that $C$ is also a diagonal matrix and that $B$ is the zero matrix. Therefore, the following holds.

::: Proposition 7
Let $A$ be an $n\times n$ matrix satisfying all the conditions of [Proposition 6](#prop6){: data-lid="wv88r" }, and let $x_1,\ldots, x_n$ be a basis of $\mathbb{K}^n$ made up of bases of the eigenspaces. If $Ax_i=\lambda_ix_i$ and $X=(x_1\mid\cdots\mid x_n)$, then for the diagonal matrix

$$D=\begin{pmatrix}\lambda_1&0&\cdots&0\\ 0&\lambda_2&\cdots&0\\ \vdots&\vdots&\ddots&\vdots\\0&0&\cdots&\lambda_n\end{pmatrix}$$

we have $A=XDX^{-1}$.
:::

A matrix $A$ satisfying these conditions therefore deserves a name.

::: Definition 8
An $n\times n$ matrix $A$ satisfying all the conditions of [Proposition 6](#prop6){: data-lid="k64zd" } is called *diagonalizable*.
:::

Alternatively, since [Proposition 6](#prop6){: data-lid="n8ii6" } gives a necessary and sufficient condition, we may just as well define a diagonalizable matrix to be one that is similar to a diagonal matrix. In other words, the similarity class of a diagonalizable matrix is completely determined by its eigenvalues, counted with multiplicity.

We have already seen that diagonalizable matrices are conceptually important, but they are also very convenient for computation. For example, if a matrix $A$ is diagonalizable with $A=XDX^{-1}$, then the powers of $A$ are given by $A^k=XD^kX^{-1}$. Since a power of a diagonal matrix is just the diagonal matrix formed by the powers of its entries, the powers of $A$ are very easy to compute.

More generally, if matrices $A_1,\ldots, A_k$ are diagonalizable by the same matrix $X$, that is, if

$$A_i=XD_iX^{-1}$$

then

$$A_1A_2\cdots A_k =XD_1D_2\cdots D_kX^{-1}$$

and since a product of diagonal matrices is just the diagonal matrix formed by the products of the diagonal entries, $A_1A_2\cdots A_k$ may not be very difficult to compute either. This situation has a name.

::: Definition 9
A family of matrices $\{A_i\}$ is called *simultaneously diagonalizable* if there exists an invertible matrix $X$ such that $X^{-1}A_iX$ is a diagonal matrix for every $i$.
:::

If two matrices $A,B$ are simultaneously diagonalizable by a fixed matrix $X$, then the equation

$$AB=XD_AX^{-1}XD_BX^{-1}=XD_AD_BX^{-1}=XD_BD_AX^{-1}=BA$$

shows that $A, B$ commute. The following proposition shows that the converse also holds (for diagonalizable matrices).

::: Proposition 10
If two diagonalizable matrices $A,B$ satisfy $AB=BA$, then $A, B$ are simultaneously diagonalizable.
:::
::: Proof
Essentially, it suffices to show that the two matrices $A,B$ give the same eigenspace decomposition. Consider the eigenspace decomposition

$$V=\bigoplus_{\lambda}E_\lambda(A)$$

given by $A$. For any $v\in E_\lambda(A)$, the equation

$$A(Bv)=ABv=BAv=B(\lambda v)=\lambda(Bv)$$

shows that $Bv\in E_\lambda(A)$. We can therefore view $B$ as a linear operator on the vector space $E_\lambda(A)$. Since the original linear operator $B$ is diagonalizable, $B$ is also diagonalizable on $E_\lambda(A)$, and hence $E_\lambda(A)$ has a basis consisting of eigenvectors of $B$. Since any element of $E_\lambda(A)$ is an eigenvector of $A$ (corresponding to the eigenvalue $\lambda$), these basis vectors are eigenvectors of $A$ as well.
:::

## Eigenspace Decomposition of Linear Operators

So far we have studied how to diagonalize a given matrix, which is essentially the same as decomposing a vector space into the eigenspaces of a given (diagonalizable) linear operator. Our proofs relied heavily on bases of the eigenspaces. A description that does not involve a choice of basis will be helpful when we study the Jordan canonical form in the next post.

For a finite-dimensional vector space $V$ and a linear operator $L:V\rightarrow V$, we saw in [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="q7q8n" } that

$$\rank L +\nullity L=\dim V$$

Here $\rank L=\dim\im L$ and $\nullity L=\dim\ker L$. However, this does not mean that $V$ is the direct sum of $\im L$ and $\ker L$. For example, let $A$ be the non-diagonalizable matrix that we saw after [Proposition 4](#prop4){: data-lid="lc5f4" }. For the operator defined by

$$A-I=\begin{pmatrix}0&1&1\\0&0&1\\0&0&0\end{pmatrix}$$

we have $\ker (A-I)\cap \im(A-I)\neq \{0\}$. But as long as $\ker L\cap \im L=\{0\}$, [§Dimension of Vector Spaces, ⁋Example 8](/en/math/linear_algebra/dimension#ex8){: data-lid="t3a6l" } and [Proposition 2](#prop2){: data-lid="r7k64" } imply that $V=\ker L\oplus \im L$. The following lemma gives an equivalent form of this condition.

::: Lemma 11
In the situation above, $\ker L\cap \im L=\{0\}$ if and only if $\ker L^2=\ker L$.
:::
::: Proof
A little thought shows that $\ker L^2=\ker L$ is equivalent to $\ker L^2\subseteq \ker L$. Therefore, we need to show that

$$\ker L\cap \im L=\{0\}\iff \ker L^2\subseteq\ker L$$

First, assume that $\ker L\cap \im L=\{0\}$ and let $v\in\ker L^2$. Then $0=L^2 v=L(Lv)$, so $Lv\in\ker L$, and hence $Lv=0$ by assumption. That is, $v\in\ker L$. Conversely, assume that $\ker L^2\subseteq \ker L$ and let $v\in \ker L\cap \im L$. Since $v\in \im L$, there exists $w\in V$ such that $v=Lw$. Since $v\in\ker L$ as well, we have

$$0=Lv=L(Lw)=L^2w\implies w\in\ker(L^2)\subseteq \ker L$$

so $w\in \ker L$. That is, $v=Lw=0$.
:::

Returning to our original discussion, we are particularly interested in the case where $L$ has the form $A-\lambda I$ for some linear operator and one of its eigenvalues. The following proposition uses [Lemma 11](#lem11){: data-lid="uav98" } to give a concise characterization of diagonalizability.

::: Proposition 12
A linear operator $A:V\rightarrow V$ is diagonalizable if and only if

$$\ker(A-\lambda I)^2=\ker(A-\lambda I)$$

for every eigenvalue $\lambda\in\sigma(A)$.
:::
::: Proof
First, suppose that $A$ is diagonalizable. Then $V=\bigoplus_{\mu\in\sigma(A)} E_\mu(A)$. Any $v\in\ker(A-\lambda I)^2$ can be written uniquely as $v=\sum_{\mu\in\sigma(A)}v_\mu$, and we have

$$(A-\lambda I)^2v=\sum_{\mu\in\sigma(A)}(A-\lambda I)^2v_\mu=\sum_{\mu\in\sigma(A)}(\mu-\lambda)^2v_\mu=0$$

By the uniqueness of the eigenspace decomposition, $(\mu-\lambda)^2v_\mu=0$ for all $\mu$. Hence $v_\mu=0$ whenever $\mu\neq\lambda$, and

$$v=v_\lambda\in E_\lambda(A)=\ker(A-\lambda I)$$

Conversely, suppose that $\ker(A-\lambda I)^2=\ker(A-\lambda I)$ for every eigenvalue $\lambda$. By [Lemma 11](#lem11){: data-lid="l2y9s" }, for each $\lambda$ we have

$$\ker(A-\lambda I)\cap\im(A-\lambda I)=\{0\}$$

and by [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="dowus" },

$$\dim\ker(A-\lambda I)+\dim\im(A-\lambda I)=\dim V$$

so $V=\ker(A-\lambda I)\oplus\im(A-\lambda I)$. For convenience, we write $\ker(A-\lambda I)=E_\lambda(A)$ and $\im (A-\lambda I)=W_\lambda(A)$. For any $v\in W_\lambda(A)$, if we write $v=(A-\lambda I)w$, then

$$Av=A(A-\lambda I)w=(A-\lambda I)Aw\in W_\lambda(A)$$

so $W_\lambda(A)$ is an $A$-invariant subspace. That is, the restriction

$$A\vert_{W_\lambda(A)}: W_\lambda(A) \rightarrow W_\lambda(A)$$

is well-defined. If $w\in W_\lambda(A)$ is an eigenvector of $A\vert_{W_\lambda(A)}$ with eigenvalue $\mu$, then $w$, viewed as an element of $V$, is also an eigenvector of $A$ (corresponding to the eigenvalue $\mu$). Conversely, by [Proposition 4](#prop4){: data-lid="jvkku" }, an eigenvalue $\mu\neq \lambda$ of $A$ together with a corresponding eigenvector can be viewed as an eigenvalue and eigenvector of $A\vert_{W_\lambda(A)}$. Moreover, for any eigenvalue $\mu$ of $A\vert_{W_\lambda(A)}$, the equation

$$\ker (A\vert_{W_\lambda(A)}-\mu I)=\ker (A\vert_{W_\lambda(A)}-\mu I)^2$$

holds on $W_\lambda(A)$ for a similar reason, so we can repeat this process inductively. Since we are assuming that $\mathbb{K}$ is algebraically closed, any linear operator $W \rightarrow W$ has an eigenvalue as long as $W$ is not $0$-dimensional. It follows that this induction gives *exactly* the eigenspace decomposition of $A$.
:::

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  
**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---

[^1]: Of course, as always, this sum is in fact assumed to be a finite sum. That is, we assume that $(v_i)_{i\in I}$ is finitely supported.
