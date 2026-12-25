---
title: "Least Squares Method"
description: "We derive the normal equation of the least squares method using orthogonal projections in Euclidean and inner product spaces. We then work through an example of fitting a line to points in the plane and discuss the pseudoinverse."
excerpt: "Orthogonal projection and least squares, normal equations and the pseudoinverse, and finding least-squares solutions"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/least_squares_method
sidebar: 
    nav: "linear_algebra-en"


date: 2022-10-09

weight: 23
translated_at: 2026-06-26T20:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-18T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Least Squares Method

We first consider the method of least squares for the Euclidean spaces $\mathbb{R}^n$ equipped with the dot product. It can be generalized to arbitrary $\mathbb{R}$-inner product spaces in the same way as in [§Bilinear Forms, §§Non-degenerate Bilinear Forms](/en/math/linear_algebra/bilinear_form#non-degenerate-bilinear-forms){: data-lid="b8zuu" }.

Consider an arbitrary matrix $A\in\Mat_{m\times n}(\mathbb{R})$ and the system of linear equations $Ax=y$. If $m=n$ and $A$ is invertible, this equation has a unique solution, but in general this need not be so. Consider in particular the case $m>n$. Then $\rank(A)\leq n< m$, so the equation cannot be solved for most $y$, namely for any $y$ outside the image of $A$.

A typical example is the problem of finding a suitable function that represents a given set of data. Using Lagrange interpolation, we can of course choose a suitable basis and find a function of degree $n$ approximating $n+1$ given data points. If we look for a linear function representing the data, however, there is no exact solution unless the $n+1$ points all lie on a single line.

Our approach is to project the given vector $y$ onto $\im A$ and then solve the equation $Ax=\hat{y}$ for the projection $\hat{y}=\proj_{\im(A)}y$. We know from the previous post that $y-\hat{y}\in (\im A)^\perp$, so

$$\langle y-\hat{y}, v\rangle=0\qquad\text{for all $v\in \im A$}$$

and therefore

$$\langle y-\hat{y}, Au\rangle=0\qquad\text{for all $u\in \mathbb{R}^n$}$$

Moving $A$ to the left-hand argument gives

$$\langle A^t(y-\hat{y}), u\rangle=0\qquad\text{for all $u\in\mathbb{R}^n$}$$

and since $\langle-,-\rangle$ is non-degenerate, $A^t(y-\hat{y})=0$. Substituting $\hat{y}=Ax$, we obtain the equation

$$A^tAx=A^ty$$

In summary, we have the following.

::: Proposition 1
For an arbitrary matrix $A\in\Mat_{m\times n}(\mathbb{R})$ and $y\in\mathbb{R}^m$, a vector $x\in\mathbb{R}^n$ minimizes $\lVert Ax-y\rVert$ if and only if

$$A^tAx=A^ty$$
:::

{% diagram Math/Linear_Algebra/Least_Squares_Method-1.svg width="15.12em" alt="y and its orthogonal projection ŷ" %}

The example discussed in the introduction can now be solved as follows.

::: Example 2
Given the three points $(0,1)$, $(1,3)$, $(2,4)$ in the plane, consider the problem of finding the line $y=a\x+b$ that best fits them. If all three points lay on a single line, the system of equations in the unknowns $a,b$

$$\begin{aligned}a\cdot 0+b&=1\\ a\cdot 1+b&=3\\ a\cdot 2+b&=4\end{aligned}$$

would have a solution, but the three points are not collinear, so no exact solution exists. Writing this system in the form $Ax=y$, we have

$$A=\begin{pmatrix}0&1\\ 1&1\\ 2&1\end{pmatrix},\qquad x=\begin{pmatrix}a\\ b\end{pmatrix},\qquad y=\begin{pmatrix}1\\ 3\\ 4\end{pmatrix}$$

where the first column of $A$ contains the $x$-coordinates of the points and the second column consists of the constant $1$. By [Proposition 1](#prop1){: data-lid="hs9wg" }, the pair $(a,b)$ that minimizes $\lVert Ax-y\rVert$ is the solution of the normal equation

$$A^tAx=A^ty$$

Direct computation gives

$$A^tA=\begin{pmatrix}5&3\\ 3&3\end{pmatrix},\qquad A^ty=\begin{pmatrix}11\\ 8\end{pmatrix}$$

and since $\det(A^tA)=5\cdot 3-3\cdot 3=6\neq 0$, the matrix $A^tA$ is invertible. Therefore we obtain

$$\begin{pmatrix}a\\ b\end{pmatrix}=(A^tA)^{-1}A^ty=\frac{1}{6}\begin{pmatrix}3&-3\\ -3&5\end{pmatrix}\begin{pmatrix}11\\ 8\end{pmatrix}=\frac{1}{6}\begin{pmatrix}9\\ 7\end{pmatrix}=\begin{pmatrix}3/2\\ 7/6\end{pmatrix}$$

Thus the line that best represents the three given points in the least-squares sense is $y=\frac{3}{2}\x+\frac{7}{6}$.

{% diagram Math/Linear_Algebra/Least_Squares_Method-2.svg width="17.77em" alt="linear least squares fit" %}
:::

More generally, similar examples can be worked out with other choices of the inner product $\langle-,-\rangle$ in place of the dot product, such as the $L^2$-inner product on a space of functions.

The only fact essential to [Example 2](#ex2){: data-lid="pp22p" } is that the function we are looking for is linear in the unknown coefficients. As long as the model is a linear combination $c_1f_1+\cdots+c_kf_k$ of functions $f_1,\ldots, f_k$ chosen in advance, we can form the matrix $A$ whose $(i,j)$-entry is the value of $f_j$ at the $i$-th data point and solve the same normal equation to obtain the coefficients $c_j$. [Example 2](#ex2){: data-lid="7g4fh" } was the case $f_1(t)=t$, $f_2(t)=1$, and the same method applies directly to general polynomial functions.

::: Example 3
Consider the problem of finding the quadratic function $y=a\x^2+b\x+c$ that best represents the four points $(-2,5)$, $(-1,2)$, $(1,1)$, $(2,4)$ in the plane. Stacking the values of $(\x^2,\x,1)$ at each point as rows gives

$$A=\begin{pmatrix}4&-2&1\\ 1&-1&1\\ 1&1&1\\ 4&2&1\end{pmatrix},\qquad x=\begin{pmatrix}a\\ b\\ c\end{pmatrix},\qquad y=\begin{pmatrix}5\\ 2\\ 1\\ 4\end{pmatrix}$$

Direct computation gives

$$A^tA=\begin{pmatrix}34&0&10\\ 0&10&0\\ 10&0&4\end{pmatrix},\qquad A^ty=\begin{pmatrix}39\\ -3\\ 12\end{pmatrix}$$

The second row decouples and immediately gives $10b=-3$, i.e., $b=-\frac{3}{10}$, and the remaining two unknowns are found by solving

$$\begin{pmatrix}34&10\\ 10&4\end{pmatrix}\begin{pmatrix}a\\ c\end{pmatrix}=\begin{pmatrix}39\\ 12\end{pmatrix}$$

The coefficient matrix has determinant $34\cdot 4-10\cdot 10=36$, so it is invertible, and solving the system gives $a=1$, $c=\frac{1}{2}$. Therefore the parabola that best represents these four points in the least-squares sense is $y=\x^2-\frac{3}{10}\x+\frac{1}{2}$.

{% diagram Math/Linear_Algebra/Least_Squares_Method-3.svg width="19.74em" alt="quadratic least squares fit" %}
:::

Looking back at the derivation of [Proposition 1](#prop1){: data-lid="afcib" }, we see that for the least-squares solution $x$, the vector $Ax$ is exactly the orthogonal projection $\proj_{\im A}y$ of $y$ onto $\im A$; this was the starting point that led to the equation $A^tAx=A^ty$ in the first place. In other words, the approximation $\hat{y}=Ax$ is the foot of the perpendicular from $y$ to $\im A$, and the error $y-\hat{y}$ is perpendicular to $\im A$. In particular, if $A$ has full column rank so that $A^tA$ is invertible, then $x=(A^tA)^{-1}A^ty$, and the approximation is given by

$$\hat{y}=A(A^tA)^{-1}A^ty$$

The matrix $P=A(A^tA)^{-1}A^t$ appearing here represents the orthogonal projection onto $\im A$.

::: Example 4
Returning to [Example 2](#ex2){: data-lid="mlh8m" }, let us compute the error of the approximating function directly. Since $x=(3/2,7/6)$, we have

$$\hat{y}=Ax=\begin{pmatrix}0&1\\ 1&1\\ 2&1\end{pmatrix}\begin{pmatrix}3/2\\ 7/6\end{pmatrix}=\begin{pmatrix}7/6\\ 8/3\\ 25/6\end{pmatrix}$$

and therefore the error is 

$$y-\hat{y}=\begin{pmatrix}1\\ 3\\ 4\end{pmatrix}-\begin{pmatrix}7/6\\ 8/3\\ 25/6\end{pmatrix}=\begin{pmatrix}-1/6\\ 1/3\\ -1/6\end{pmatrix}$$

Taking the inner product of this error with each of the two columns $(0,1,2)$ and $(1,1,1)$ of $A$ gives 

$$0\cdot\left(-\frac{1}{6}\right)+1\cdot\frac{1}{3}+2\cdot\left(-\frac{1}{6}\right)=0,\qquad -\frac{1}{6}+\frac{1}{3}-\frac{1}{6}=0$$

which confirms that the error is perpendicular to $\im A$. The size of the error is $\lVert y-\hat{y}\rVert^2=\frac{1}{36}(1+4+1)=\frac{1}{6}$, which measures how far the three given points are from being collinear.
:::

## Pseudoinverse

We now turn to the opposite case, where the matrix $A\in\Mat_{m\times n}(\mathbb{R})$ has $m< n$.

First, let $A\in\Mat_{m\times n}(\mathbb{R})$ and $y\in\im(A)$ be arbitrary, and suppose that $A$ is not injective. Then there are non-zero vectors $u$ satisfying $Au=0$, so once we have one vector $x$ satisfying $Ax=y$, the vectors $x+u$ are solutions as well. We look for the solution with the smallest norm among these and call it the *minimum-norm solution*. In other words, the solution set of $Ax=y$ is of the form $x_0+\ker A$ for a particular solution $x_0$, and we seek the point of this affine subspace that minimizes the norm.

This is exactly the situation treated by the projection theorem in [§Inner Product Spaces, ⁋Theorem 9](/en/math/linear_algebra/inner_product_spaces#thm9){: data-lid="gqqxl" }. There is a unique point of the affine subspace $x_0+\ker A$ closest to the origin, and the vector from the origin to this point is perpendicular to $\ker A$. Therefore the minimum-norm solution is the unique solution lying in $(\ker A)^\perp$.

{% diagram Math/Linear_Algebra/Least_Squares_Method-4.svg width="19.79em" alt="The solution set x_0+ker A and the minimum-norm solution" %}

Moreover, $(\ker A)^\perp=\im A^t$ by [§Bilinear Forms, ⁋Proposition 10](/en/math/linear_algebra/bilinear_form#prop10){: data-lid="ijhkt" }. We summarize this as follows.

::: Proposition 5
For any matrix $A\in\Mat_{m\times n}(\mathbb{R})$ and $y\in\im A$, there is a unique solution of the equation $Ax=y$ that minimizes the norm, and it is the unique solution belonging to $\im A^t$.
:::
::: Proof
Since $y\in\im A$, there exists $x_0$ satisfying $Ax_0=y$, and the solution set of $Ax=y$ is $x_0+\ker A$. By [§Bilinear Forms, ⁋Proposition 8](/en/math/linear_algebra/bilinear_form#prop8){: data-lid="r4sj1" },

$$\mathbb{R}^n=\ker A\oplus(\ker A)^\perp$$

so we can write $x_0=p+q$ with $p\in (\ker A)^\perp$ and $q\in\ker A$. Then $p=x_0-q$ is also a solution of $Ax=y$. Any solution has the form $x=p+u$ with $u\in\ker A$, and since $p\perp u$, the Pythagorean theorem gives

$$\lVert x\rVert^2=\lVert p\rVert^2+\lVert u\rVert^2\geq \lVert p\rVert^2$$

Equality holds only when $u=0$, i.e., $x=p$, so $p$ is the unique solution minimizing the norm. Also, by [§Bilinear Forms, ⁋Proposition 10](/en/math/linear_algebra/bilinear_form#prop10){: data-lid="ixcnb" }, $(\ker A)^\perp=\im A^t$, so $p\in\im A^t$. Furthermore, if a solution $p+u$ (where $u\in\ker A$) belongs to $\im A^t=(\ker A)^\perp$, then $u=(p+u)-p\in(\ker A)^\perp\cap\ker A=\{0\}$, so $p$ is the unique solution belonging to $\im A^t$.
:::

Let us now consider a case where this minimum-norm solution can be found explicitly. If $A$ has *full row rank*, that is, $\rank A=m$, then $\im A=\mathbb{R}^m$, so $Ax=y$ has a solution for every $y\in\mathbb{R}^m$, and by the proposition above the minimum-norm solution is uniquely determined in $\im A^t$.

::: Proposition 6
If a matrix $A\in\Mat_{m\times n}(\mathbb{R})$ satisfies $\rank A=m$, then $AA^t\in\Mat_m(\mathbb{R})$ is invertible, and for any $y\in\mathbb{R}^m$, the minimum-norm solution of the equation $Ax=y$ is given by

$$x=A^t(AA^t)^{-1}y$$
:::
::: Proof
First we show that $AA^t$ is invertible. Since $AA^t$ is an $m\times m$ square matrix, it suffices to show that $AA^tz=0$ has only $z=0$ as a solution. If $AA^tz=0$, then

$$\lVert A^tz\rVert^2=\langle A^tz, A^tz\rangle=\langle z, AA^tz\rangle=0$$

so $A^tz=0$, i.e., $z\in\ker A^t$. But $\rank A^t=\rank A=m$, so $A^t$ is injective, and therefore $z=0$. This shows that $AA^t$ is invertible.

Now setting $x=A^t(AA^t)^{-1}y$, we have

$$Ax=AA^t(AA^t)^{-1}y=y$$

so $x$ is a solution of $Ax=y$. Moreover, $x=A^t\big((AA^t)^{-1}y\big)\in\im A^t$, so $x$ is the minimum-norm solution by [Proposition 5](#prop5){: data-lid="60mql" }.
:::

As the proof shows, since the minimum-norm solution lies in $\im A^t$, we may write it as $x=A^tz$; substituting this into $Ax=y$ and solving $AA^tz=y$ yields $z=(AA^t)^{-1}y$. The matrix $A^t(AA^t)^{-1}$ is then a *right inverse* of $A$, that is, it satisfies $A\cdot A^t(AA^t)^{-1}=I_m$.

The least-squares problem of the previous section and the minimum-norm problem of this section can be viewed as dual to each other. When $A$ has *full column rank*, that is, $\rank A=n$, the matrix $A^tA$ is invertible and the normal equation of [Proposition 1](#prop1){: data-lid="tk1bn" } gives the unique least-squares solution $x=(A^tA)^{-1}A^ty$; here $(A^tA)^{-1}A^t$ is a left inverse of $A$. When $A$ has full row rank, on the other hand, the right inverse $A^t(AA^t)^{-1}$ gives the minimum-norm solution as above. The following notion unifies these two matrices.

::: Definition 7
The *Moore-Penrose pseudoinverse* of a matrix $A\in\Mat_{m\times n}(\mathbb{R})$ is the matrix $A^+\in\Mat_{n\times m}(\mathbb{R})$ defined by

$$A^+:=(A^tA)^{-1}A^t$$

if $A$ has full column rank, and by

$$A^+:=A^t(AA^t)^{-1}$$

if $A$ has full row rank.
:::

These two formulas cannot be used as they stand when nothing is assumed about the rank of $A$, because both $A^tA$ and $AA^t$ may fail to be invertible. The pseudoinverse of a general matrix is defined using the singular value decomposition, and this definition agrees with the formulas above when $A$ falls into one of the two cases. It is known that $A^+$ is uniquely characterized by the four conditions

$$AA^+ A=A,\quad A^+ AA^+=A^+,\quad (AA^+)^t=AA^+,\quad (A^+ A)^t=A^+ A$$

which shows that $A^+$ is well-defined, depending only on $A$.

::: Remark 8
If $A$ is an invertible square matrix, then $A^+=A^{-1}$. Indeed, both $A^tA$ and $AA^t$ are invertible, so $A^+=(A^tA)^{-1}A^t=A^{-1}(A^t)^{-1}A^t=A^{-1}$. In this sense, the pseudoinverse generalizes the notion of an inverse.
:::

The pseudoinverse unifies the least-squares problem of the previous section and the minimum-norm problem of this section into a single formula. When $A$ has full column rank, $x=A^+ y=(A^tA)^{-1}A^ty$ is the unique least-squares solution minimizing $\lVert Ax-y\rVert$, and when $A$ has full row rank, $x=A^+ y=A^t(AA^t)^{-1}y$ is the minimum-norm solution of $Ax=y$. For a general matrix as well, $x=A^+ y$ is the unique vector of minimum norm among those minimizing $\lVert Ax-y\rVert$, so a single object, the pseudoinverse, naturally solves both of the problems treated separately in the two sections.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
