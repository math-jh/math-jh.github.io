---
title: "Gaussian Elimination"
description: "We compute the inverse of a matrix by Gaussian elimination and prove equivalent conditions for a matrix to be invertible. Using the relationship between matrices and linear maps, we analyze the equivalence relation determined by rank."
excerpt: "Gaussian elimination and inverse matrices"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/Gaussian_elimination
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-19

weight: 12
translated_at: 2026-06-25T12:30:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-16T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we saw that linear maps between vector spaces are essentially the same thing as matrices. From this point of view, if two $m\times n$ matrices $A,B$ satisfy

$$B=PAQ\tag{1}$$

for some invertible matrices $P,Q$, we would like to regard $A,B$ as essentially the same matrix. However, we saw that if we allow complete freedom in choosing bases of the two vector spaces $V,W$ on which the corresponding maps $L_A, L_B: V\rightarrow W$ act, then any two matrices of the same rank must be regarded as the same. This is why we had to define a finer equivalence relation in [§Fundamental Theorem of Linear Algebra, ⁋Definition 8](/en/math/linear_algebra/ftla#def8){: data-lid="tfpmi" }. Roughly speaking, if the only information carried by the matrix $A$ in equation (1) is its rank, then the remaining information must be contained in the matrices $P,Q$, that is, in *linear operators* from $V$ to $V$ or from $W$ to $W$. If we think of fixing a single basis of $V$ (or $W$) in order to study these operators, the finer relation no longer looks so strange. For the time being, then, we work with a fixed vector space $V$ and a fixed basis $\mathcal{B}$. In other words, we study $n\times n$ matrices. A powerful tool for this is the determinant, which we will define in the next post.

Using the trace, we proved that an invertible matrix $A$ must be square ([§Matrices, ⁋Definition 6](/en/math/linear_algebra/matrices#def6){: data-lid="7uqd9" }). Now that we know that matrices and linear maps are the same, this is obvious from [§Isomorphisms, ⁋Proposition 5](/en/math/linear_algebra/isomorphic_vector_spaces#prop5){: data-lid="hn2bn" }. We have not yet discussed, however, how to compute the inverse matrix. The method is simple enough that we could have treated it right after [§Matrices](/en/math/linear_algebra/matrices){: data-lid="gs9hn" }, but we introduce it briefly here, now that we are beginning to study $n\times n$ matrices in earnest.

We first prove a simple lemma.

::: Lemma 1
For a matrix $A\in\Mat_n(\mathbb{K})$, the following three conditions are equivalent.

1. $A$ is invertible.
2. There exists $B\in\Mat_n(\mathbb{K})$ such that $AB=I$.
3. There exists $B\in\Mat_n(\mathbb{K})$ such that $BA=I$.

Moreover, if the second or third condition holds, then $B=A^{-1}$.
:::
::: Proof
The first condition obviously implies the second and the third, so it suffices to show the converses.

First, assume that there exists $B\in\Mat_n(\mathbb{K})$ such that $AB=I$. By the fundamental theorem of linear algebra, we have

$$L_A\circ L_B=\id_{\mathbb{K}^n}$$

Since $\id_{\mathbb{K}^n}$ is bijective, $L_A:\mathbb{K}^n\rightarrow \mathbb{K}^n$ is surjective. ([\[Set Theory\] §Retraction and Section, ⁋Proposition 3](/en/math/set_theory/retraction_and_section#prop3){: data-lid="c8um4" }) It then follows from the equation ([§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="f57r3" })

$$\rank L_A+\nullity L_A=\dim \mathbb{K}^n=n$$

that $\nullity L_A=0$. That is, $L_A$ is also injective, so $L_A$ is bijective and the matrix $A$ is invertible. Multiplying both sides of $AB=I$ on the left by $A^{-1}$, we obtain $B=A^{-1}$.

The proof that the third condition implies the first is similar.
:::

Of course, if we recall once more that matrices and linear maps are the same, this is obvious, because the inverse of a function has the same property.

Now let $A$ be an invertible $n\times n$ matrix. Viewed as a linear map from $\mathbb{K}^n$ to $\mathbb{K}^n$, $A$ is completely determined by where it sends the basis $e_1,\ldots, e_n$ of $\mathbb{K}^n$. Therefore, to compute the matrix $A^{-1}$, it suffices to know where $A^{-1}$ sends each basis vector $e_i$. If we call this image $v_i$, then $A^{-1}$ is given by $(v_1\mid v_2\mid\cdots\mid v_n)$, where each $v_i$ is defined by

$$v_i=A^{-1}e_i\iff Av_i=e_i\tag{2}$$

## Gauss-Jordan Elimination

Consider the system of linear equations

$$\begin{aligned}a_{11}x_{1}+a_{12}x_2+\cdots+a_{1n}x_n&=b_1\\a_{21}x_1+a_{22}x_2+\cdots+a_{2n}x_n&=b_2\\\hspace{10pt}\vdots&\\a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n&=b_m\end{aligned}\tag{3}$$

By [§Matrices, ⁋Definition 1](/en/math/linear_algebra/matrices#def1){: data-lid="tgs86" }, in terms of the matrices

$$A=\begin{pmatrix}a_{11}&a_{12}&\cdots&a_{1n}\\a_{21}&a_{22}&\cdots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\cdots&a_{mn}\end{pmatrix},\quad x=\begin{pmatrix}x_1\\x_2\\\vdots\\x_n\end{pmatrix},\quad b=\begin{pmatrix}b_1\\b_2\\\vdots\\b_m\end{pmatrix}$$

the system can be written as $Ax=b$. If $m=n$ and the matrix $A$ has an inverse, then the solution of this system is uniquely determined by

$$x=A^{-1}b\iff Ax=b$$

and this is precisely the equation we need in order to find the inverse matrix. If $m\neq n$ or $A$ has no inverse, the system above may have no solution, or it may have infinitely many. We now look at *Gaussian elimination*, which is useful even in this case.

Suppose that for some $1\leq i\leq n$, the coefficients of equation (3) satisfy $a_{ji}=0$ for all $j$. In this case, if

$$x_1=c_1,\quad x_2=c_2,\quad \ldots,\quad x_i=c_i,\quad\ldots,\quad x_n=c_n$$

is a solution of equation (3), then the tuple

$$x_1=c_1,\quad x_2=c_2,\quad\ldots,\quad x_i=d_i,\quad\ldots,\quad x_n=c_n$$

obtained by changing the value of $x_i$ to an arbitrary $d_i$ is also a solution of equation (3). In particular, if all the $a_{ij}$ are $0$, then every tuple in $\mathbb{K}^n$ is a solution of equation (3) when $b$ is the zero vector, and there is no solution otherwise. To avoid such trivial cases, we assume that at least one $a_{ij}$ is not 0.

Let $k$ be the smallest integer for which $a_{jk}\neq 0$ for some $1\leq j\leq m$, and, with this $k$ fixed, let $j$ be the smallest integer satisfying $a_{jk}\neq 0$. If we move the $j$-th equation

$$a_{j1}x_1+a_{j2}x_2+\cdots+a_{jk}x_k+\cdots+a_{jn}x_n=b_j$$

to the top of the system and write

$$\begin{aligned}a_{j1}x_{1}+a_{j2}x_2+\cdots+a_{jn}x_n&=b_j\\a_{11}x_1+a_{12}x_2+\cdots+a_{1n}x_n&=b_1\\\hspace{10pt}\vdots&\\a_{m1}x_1+a_{m2}x_2+\cdots+a_{mn}x_n&=b_m\end{aligned}$$

then by the choice of $a_{jk}$, the coefficients $a_{j1},a_{j2},\ldots, a_{j,(k-1)}$ and all the coefficients below them must be $0$. Now to each equation

$$a_{i1}x_1+a_{i2}x_2+\cdots+a_{in}x_n=b_i$$

we add $-a_{ik}/a_{jk}$ times the first equation to obtain

$$\left(a_{i1}-\frac{a_{ik}}{a_{jk}}a_{j1}\right)x_1+\left(a_{i2}-\frac{a_{ik}}{a_{jk}}a_{j2}\right)x_2+\cdots+\left(a_{ik}-\frac{a_{ik}}{a_{jk}}a_{jk}\right)x_k+\cdots+\left(a_{in}-\frac{a_{ik}}{a_{jk}}a_{jn}\right)x_n=b_i-\frac{a_{ik}}{a_{jk}}b_j$$

Here the coefficients of $x_1,\ldots, x_{k-1}$ were all 0 to begin with, and the operation just performed makes the coefficient of $x_k$ equal to 0 as well. Thus, after this process, the coefficients of $x_1,\ldots, x_{k-1}$ are all 0, and the only nonzero coefficient of $x_k$ is in the first row.

We now repeat this process for the $m-1$ equations from the second row to the last, then for the $m-2$ equations from the third row to the last, and so on. When we reach the last row, the system (3) has been brought into a form satisfying the following two conditions (\*).

1. Any equation whose coefficients are all 0 is at the bottom of the system.
2. In each equation whose coefficients are not all 0, the first nonzero coefficient lies to the right of the first nonzero coefficient of the equation above it.

::: Example 2
The following system of equations satisfies the two conditions above.

$$\begin{aligned}x_1+2x_2+4x_3+3x_4&=2\\\phantom{x_1+}3x_2\phantom{+2x_3}+6x_4&=3\\\phantom{x_1+2x_2+}x_3+5x_4&=1\end{aligned}$$

With a little more manipulation, we can read off the solution directly. Let us call the first nonzero coefficient of each equation its *leading coefficient*. In the system above, the leading coefficient of the first equation is 1, the coefficient of $x_1$; that of the second equation is 3, the coefficient of $x_2$; and that of the last equation is 1, the coefficient of $x_3$.

Now, for each row, we eliminate all the coefficients above the leading coefficient. That is, we must eliminate the term $4x_3$ above the leading coefficient of the last equation, and the term $2x_2$ above the leading coefficient of the second equation. To do this, we subtract 4 times the last equation and $2/3$ times the second equation from the first equation. If we also multiply both sides of the second equation by $1/3$ to clean it up, the result is as follows.

$$\begin{aligned}x_1\phantom{+2x_2+4x_3}-21x_4&=-4\\\phantom{x_1+}x_2\phantom{+2x_3}+\phantom{1}2x_4&=1\\\phantom{x_1+2x_2+}x_3+\phantom{1}5x_4&=1\end{aligned}$$

Hence the general solution of the system is

$$x_1=-4+21x_4,\quad x_2=1-2x_4,\quad x_3=1-5x_4$$
:::

This method of solving a system of equations is called *Gaussian elimination* or *Gauss-Jordan elimination*.

## Elementary Row Operations and Gaussian Elimination

In terms of matrices, the original system (3) could be written simply as $Ax=b$. Gaussian elimination shows that, by changing the matrices $A$ and $b$ appropriately, we can rewrite this equation as $A'x=b'$, where the matrix $A'$ satisfies the two conditions (\*).

::: Definition 3
For a given matrix $A$, an *elementary row operation (ERO)* is one of the following three operations.

1. Interchanging two rows,
2. Multiplying a row by a nonzero constant,
3. Adding a multiple of one row to another row.
:::

[Example 2](#ex2){: data-lid="jh5b2" }, which we worked out in detail, started from a system of linear equations already satisfying condition (\*) and put it into a particular form. It is worth noting, however, that the calculations before it are also essentially elementary row operations (or rather, the corresponding manipulations of equations).

We also make the following definition.

::: Definition 4
Let $A$ be an $m\times n$ matrix. For $1\leq i\leq m$, if the integer $j_0(i)=\min\{j\leq n\mid a_{ij}\neq 0\}$ is well-defined, we call $a_{i,j_0(i)}$ the *leading coefficient* of the $i$-th row. We call $A$ a *row echelon matrix* if it satisfies the following two conditions.

1. If $a_{i1}, a_{i2},\ldots, a_{in}=0$, then $a_{k1}, a_{k2},\ldots, a_{kn}=0$ for all $k$ satisfying $i < k$.
2. If $i < i'$ and the integers $j_0(i), j_0(i')$ are both well-defined, then $j_0(i) < j_0(i')$.

If, in addition,

1. $a_{i, j_0(i)}$ is always 1, and
2. $a_{i', j_0(i)}=0$ for all $i'\neq i$,

then we call $A$ a *reduced row echelon matrix*.
:::

In these terms, Gaussian elimination as discussed in the previous section is the process of turning a matrix $A$ into a row echelon matrix, or further into a reduced row echelon matrix, by elementary row operations. In general, a given matrix $A$ can lead to several different row echelon matrices, but it is well known that the reduced row echelon matrix is uniquely determined. We will have no occasion to use this uniqueness, so we do not prove it.

Let us return to the system (3). Reordering the equations, multiplying both sides of an equation by a constant, and adding a multiple of one equation to another are steps familiar from our first encounter with systems of equations, so there is nothing strange about them. But if we write the same system in matrix form as $Ax=b$, it is not clear why the elementary row operations applied to $A$ should affect $b$ in the same way. To see this, let an $m\times n$ matrix be given, and consider the following $m\times m$ matrices.

First, $E_{i,j}$ is the matrix obtained from the $m\times m$ identity matrix $I$ by swapping the $i$-th and $j$-th rows. For example, $E_{1,2}$ is the matrix

$$E_{1,2}=\begin{pmatrix}0&1&0&\cdots&0\\1&0&0&\cdots&0\\ 0&0&1&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\ 0&0&0&\cdots&1\end{pmatrix}$$

Next, $E'_{i,r}$ is the matrix obtained from the $m\times m$ identity matrix $I$ by multiplying the $i$-th row by a nonzero constant $r$. For example, $E'_{1,r}$ is the matrix

$$E'_{1,r}=\begin{pmatrix}r&0&0&\cdots&0\\0&1&0&\cdots&0\\ 0&0&1&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\ 0&0&0&\cdots&1\end{pmatrix}$$

Finally, $E''_{i,j,r}$ is the matrix obtained from the $m\times m$ identity matrix $I$ by changing the entry in row $j$ and column $i$ to $r$. For example, $E''_{1,2,r}$ is the matrix

$$E''_{1,2,r}=\begin{pmatrix}1&0&0&\cdots&0\\r&1&0&\cdots&0\\ 0&0&1&\cdots&0\\\vdots&\vdots&\vdots&\ddots&\vdots\\ 0&0&0&\cdots&1\end{pmatrix}$$

Collectively, these are also called *elementary matrices*. Computing $E_{ij}A$, $E'_{i,r}A$, and $E''_{i,j,r}A$, one easily checks the following.

1. $E_{ij}A$ is the matrix obtained from $A$ by swapping the $i$-th and $j$-th rows.
2. $E'_{i,r}A$ is the matrix obtained from $A$ by multiplying the $i$-th row by the constant $r$.
3. $E''_{i,j,r}A$ is the matrix obtained from $A$ by adding ($i$-th row)$\times r$ to the $j$-th row.

That is, performing an elementary row operation on a matrix $A$ is the same as multiplying it by one of the matrices $E_{ij}$, $E_{i,r}'$, $E_{i,j,r}''$ defined above, and applying the corresponding manipulation to the system $Ax=b$ is the same as multiplying both sides on the left by the corresponding elementary matrix $E$ to obtain $(EA)x=(Eb)$.

Every elementary matrix $E$ is invertible. This is obvious, since after performing the elementary row operation corresponding to an elementary matrix, we can recover the original matrix by another elementary row operation.

## Augmented Matrix

We can now solve any system of linear equations by manipulating it in this way. As we saw at the beginning of this post, finding the inverse of an invertible $n\times n$ matrix amounts to solving $n$ systems of linear equations, namely those in equation (2). Hence we can also find the inverse by applying the method above $n$ times. The augmented matrix that we now introduce serves only to simplify the notation, and thereby the computation.

The basic idea is that the columns do not mix with one another during Gaussian elimination. If we think of elementary row operations as multiplication by the elementary matrices above, this is also obvious from the definition of matrix multiplication. Moreover, the constants on the right-hand side undergo the same operations as the left-hand side, so we can append the entries of the right-hand side to the matrix and compute everything at once.

::: Example 5
Consider again the system of equations from [Example 2](#ex2){: data-lid="cgq0t" }.

$$\begin{aligned}x_1+2x_2+4x_3+3x_4&=2\\\phantom{x_1+}3x_2\phantom{+2x_3}+6x_4&=3\\\phantom{x_1+2x_2+}x_3+5x_4&=1\end{aligned}$$

To this system we associate the *augmented matrix*

$$\begin{pmatrix} 1&2&4&3&2\\ 0&3&0&6&3\\ 0&0&1&5&1\end{pmatrix}$$

The rightmost column of this matrix corresponds to the right-hand side of the system, and the remaining columns to the coefficients of the variables. Now let us apply the same operations as in [Example 2](#ex2){: data-lid="ookai" } to this matrix. First, subtracting 4 times the last row from the first row gives

$$\begin{pmatrix}1&2&0&-17&-2\\ 0&3&0&6&3\\0&0&1&5&1\end{pmatrix}$$

Next, subtracting $2/3$ times the second row from the first row gives

$$\begin{pmatrix}1&0&0&-21&-4\\0&3&0&6&3\\0&0&1&5&1\end{pmatrix}$$

and multiplying the second row by $1/3$ gives

$$\begin{pmatrix}1&0&0&-21&-4\\0&1&0&2&1\\0&0&1&5&1\end{pmatrix}$$

Converting this augmented matrix back into a system of equations, we recover exactly the system obtained in [Example 2](#ex2){: data-lid="31ihf" }.

$$\begin{aligned}x_1\phantom{+2x_2+4x_3}-21x_4&=-4\\\phantom{x_1+}x_2\phantom{+2x_3}+\phantom{1}2x_4&=1\\\phantom{x_1+2x_2+}x_3+\phantom{1}5x_4&=1\end{aligned}$$
:::

This calculation is essentially no different from the one in [Example 2](#ex2){: data-lid="joj2h" }, even in terms of convenience. Augmented matrices make a real difference when we use them to find inverse matrices. To see this, consider the case where the matrix $A$ defining the system (3) is an invertible $n\times n$ matrix. First, the following lemma is obvious.

::: Lemma 6
Any $n\times n$ reduced row echelon matrix is either the identity matrix or has a row consisting only of $0$s.
:::

As mentioned above, elementary matrices are all invertible, and we can recover the original matrix from its reduced row echelon form by multiplying by the inverses of the elementary row operations we performed, in order. An $n\times n$ matrix with a row consisting only of $0$s is not invertible, so if the reduced row echelon form has such a row, the original matrix cannot be invertible either. In other words, the reduced row echelon form of an invertible $n\times n$ matrix is the identity matrix.

Now, given an invertible $n\times n$ matrix, we can use an augmented matrix to solve the $n$ systems of equations $Av_i=e_i$ all at once. That is, if we append $e_1,\ldots, e_n$ simultaneously to form the $n\times 2n$ matrix $(A\mid I_n)$ and bring it to reduced row echelon form, the $n\times n$ matrix on the right is the inverse of the original matrix.

::: Example 7
Let us find the inverse of the matrix

$$A=\begin{pmatrix}1&2&4\\ 0&3&0\\ 0&0&1\end{pmatrix}$$

The augmented matrix is

$$(A\mid I_3)=\begin{pmatrix}1&2&4&1&0&0\\0&3&0&0&1&0\\ 0&0&1&0&0&1\end{pmatrix}$$

First, subtracting 4 times the last row from the first row gives

$$\begin{pmatrix}1&2&0&1&0&-4\\ 0&3&0&0&1&0\\0&0&1&0&0&1\end{pmatrix}$$

Next, subtracting $2/3$ times the second row from the first row gives

$$\begin{pmatrix}1&0&0&1&-2/3&-4\\0&3&0&0&1&0\\0&0&1&0&0&1\end{pmatrix}$$

and finally, multiplying the second row by $1/3$ gives

$$\begin{pmatrix}1&0&0&1&-2/3&-4\\0&1&0&0&1/3&0\\0&0&1&0&0&1\end{pmatrix}$$

Hence the inverse of $A$ is

$$A^{-1}=\begin{pmatrix}1&-2/3&-4\\0&1/3&0\\0&0&1\end{pmatrix}$$
:::

## LU Decomposition

So far we have viewed Gaussian elimination in terms of elementary row operations. If we rephrase the same process in terms of matrix multiplication, we find that a matrix for which elimination can be carried out without row exchanges decomposes into a product of two triangular matrices.

::: Definition 8
Let $A$ be a square matrix. A decomposition $A=LU$, where $L$ is a lower triangular matrix whose diagonal entries are all $1$ and $U$ is an upper triangular matrix, is called an *LU decomposition* of $A$.
:::

Consider a matrix for which Gaussian elimination can be performed without row exchanges and without multiplying a row by a constant. That is, suppose that we can obtain an upper triangular matrix $U$ using only elementary row operations that *add a multiple of an upper row to a lower row*. If the elementary matrices used in this process are $E_1,E_2,\ldots,E_k$, in this order, then

$$E_k\cdots E_2E_1A=U$$

Here each $E_i$ is a lower triangular elementary matrix with diagonal entries equal to $1$. Its inverse $E_i^{-1}$ is then also lower triangular with diagonal entries equal to $1$, and products of such matrices are again of this form. Therefore, we can write

$$A=(E_1^{-1}\cdots E_k^{-1})U$$

and setting $L=E_1^{-1}\cdots E_k^{-1}$ gives $A=LU$.

Of course, for Gaussian elimination to proceed in this way, the entry used as the pivot at each step must not be $0$. That is, an LU decomposition exists only when this condition is satisfied. We summarize the result as follows.

::: Theorem 9
For a square matrix $A$, the following hold.

1. If Gaussian elimination can be performed without row exchanges and without multiplying a row by a constant, then $A$ has an LU decomposition.
2. If $A$ is invertible and both $A=LU$ and $A=L'U'$ are LU decompositions in which the diagonal entries of $L,L'$ are $1$, then $L=L'$ and $U=U'$.
:::
::: Proof
Existence is obvious from the discussion above. For uniqueness, suppose that $LU=L'U'$. Since $L$ and $L'$ are lower triangular matrices with diagonal entries equal to $1$, they are invertible, and since $A$ is invertible by assumption, $U=L^{-1}A$ is also invertible. Therefore, we obtain

$$(L')^{-1}L=U'(U)^{-1}$$

The left-hand side is a product of two lower triangular matrices, hence lower triangular, while the right-hand side is a product of two upper triangular matrices, hence upper triangular. Thus both sides are diagonal. Moreover, since the diagonal entries of $L$ and $(L')^{-1}$ are all $1$, so are those of the left-hand side. That is, both sides are the identity matrix, and we obtain $L=L'$, $U=U'$.
:::

The LU decomposition is particularly useful for solving a system of linear equations $Ax=b$. Once we have a decomposition $A=LU$, we can write $Ax=b$ as $L(Ux)=b$ and split it into

$$Ly=b,\qquad Ux=y$$

Each of these is a system whose matrix is lower or upper triangular, so it can be solved simply by successive substitution.

::: Example 10
Consider the matrix

$$A=\begin{pmatrix}2&1&1\\4&3&3\\8&7&9\end{pmatrix}$$

Adding $-2$ times the first row to the second row and $-4$ times the first row to the third row, we obtain

$$U_1=\begin{pmatrix}2&1&1\\0&1&1\\0&3&5\end{pmatrix}$$

Next, adding $-3$ times the second row to the third row gives

$$U=\begin{pmatrix}2&1&1\\0&1&1\\0&0&2\end{pmatrix}$$

Multiplying the inverses of the elementary matrices used here yields

$$L=\begin{pmatrix}1&0&0\\2&1&0\\4&3&1\end{pmatrix}$$

and we can check that $A=LU$.
:::

Applying Gaussian elimination every time we want to decide whether a matrix is invertible can sometimes be inefficient, however, mostly when the matrix is small. The determinant, which we will study in the next post, tells us whether a given $n\times n$ matrix is invertible. Even so, Gaussian elimination remains one of the easiest ways to compute the determinant, especially for complicated matrices. ([§Existence and Uniqueness of the Determinant, ⁋Proposition 8](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#prop8){: data-lid="9pxst" })

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
