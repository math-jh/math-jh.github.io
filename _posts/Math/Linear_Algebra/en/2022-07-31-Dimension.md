---
title: "Dimension of Vector Spaces"
description: "We introduce the dimension of a vector space and explain why any two bases have the same number of elements. Bases are not unique, but we prove a lemma showing that finite bases have the same number of elements."
excerpt: "The dimension of a vector space and the number of elements in a finite basis"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/dimension
sidebar: 
    nav: "linear_algebra-en"


date: 2022-07-31

weight: 5
translated_at: 2026-06-26T19:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-16T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Dimension of a Vector Space

From [§Basis of a Vector Space, ⁋Example 9](/en/math/linear_algebra/basis#ex9){: data-lid="jomic" } and [§Basis of a Vector Space, ⁋Example 11](/en/math/linear_algebra/basis#ex11){: data-lid="uvnhd" }, we see that a basis of a vector space $V$ need not be unique. In these examples, however, all bases of the same space have the same number of elements. This is not a coincidence.

::: Theorem 1
Let $V$ be a $\mathbb{K}$-vector space. If $\mathcal{B}_1$ and $\mathcal{B}_2$ are two bases of $V$, then $\lvert \mathcal{B}_1\rvert=\lvert \mathcal{B}_2\rvert$.
:::

This theorem includes the case where $\mathcal{B}_1$ and $\mathcal{B}_2$ are infinite. The proof takes three steps.

1. First, if *some* basis of $V$ is infinite, then every other basis is also infinite and has the same cardinality.
2. Therefore, if some basis of $V$ is finite, then all other bases must also be finite.
3. Finally, any two finite bases of $V$ have the same number of elements.

We could prove this theorem now, but just as with [§Basis of a Vector Space, ⁋Theorem 10](/en/math/linear_algebra/basis#thm10){: data-lid="8kb3u" }, the proof requires some set theory, so we leave it to a separate post. The last step, however, can be proved without any special background.

::: Lemma 2
Let $V$ be a $\mathbb{K}$-vector space. If $\mathcal{B}_1$ and $\mathcal{B}_2$ are both finite bases of $V$, then $\lvert \mathcal{B}_1\rvert=\lvert \mathcal{B}_2\rvert$.
:::
::: Proof
Let $\mathcal{B}_1=\{x_1,x_2,\ldots, x_m\}$ and $\mathcal{B}_2=\{y_1,y_2,\ldots, y_n\}$; we must show that $m=n$. Suppose, to the contrary, that $m>n$.

First, since $x_1\in V$, we can write $x_1$ as a linear combination of $y_1$, $y_2$, $\ldots$, $y_n$. Thus, by [§Basis of a Vector Space, ⁋Proposition 6](/en/math/linear_algebra/basis#prop6){: data-lid="3rk0z" }, the set $\{x_1,y_1,y_2,\ldots, y_n\}$ is linearly dependent. That is, there exist scalars $\beta_1$, $\alpha_1$, $\alpha_2$, $\ldots$, $\alpha_n$, not all zero, such that

$$\beta_1x_1+\alpha_1y_1+\alpha_2y_2+\cdots+\alpha_n y_n=0\tag{1}$$

Clearly $\beta_1$ cannot be zero, for if $\beta_1=0$, then the equation above becomes

$$\alpha_1y_1+\alpha_2y_2+\cdots+\alpha_ny_n=0$$

which contradicts the assumption that $y_1$, $y_2$, $\ldots$, $y_n$ are linearly independent. Also, if all $\alpha_i$ are zero, then $\beta_1x_1=0$, and since $\beta_1\neq 0$, we have $x_1=0$. In this case $\{x_1, x_2, \ldots, x_m\}$ would trivially be linearly dependent, so we may assume that some $\alpha_i$ is nonzero. Rearranging equation (1), we obtain

$$y_i=-\frac{\beta_1}{\alpha_i}x_1-\frac{\alpha_1}{\alpha_i}y_1-\cdots-\frac{\alpha_{i-1}}{\alpha_i}y_{i-1}-\frac{\alpha_{i+1}}{\alpha_i}y_{i+1}-\cdots-\frac{\alpha_n}{\alpha_i}y_n$$

Therefore, the set $\{x_1, y_1, y_2, \ldots, y_n\}$ still spans $V$ after we remove $y_i$.

The resulting set is also linearly independent. Suppose that

$$\beta_1'x_1+\alpha_1'y_1+\alpha_2'y_2+\cdots+\alpha_{i-1}'y_{i-1}+\alpha_{i+1}'y_{i+1}+\cdots+\alpha_n'y_n=0$$

for scalars $\beta_1'$, $\alpha_1'$, $\ldots$, $\alpha_{i-1}'$, $\alpha_{i+1}'$, $\ldots$, $\alpha_n'$, not all zero. Then $\beta_1'\neq 0$ for the same reason as above, and substituting

$$x_1=-\frac{\alpha_1'}{\beta_1'}y_1-\frac{\alpha_2'}{\beta_1'}y_2-\cdots-\frac{\alpha_{i-1}'}{\beta_1'}y_{i-1}-\frac{\alpha_{i+1}'}{\beta_1'}y_{i+1}-\cdots-\frac{\alpha_n'}{\beta_1'}y_n$$

into the earlier equation for $y_i$ gives

$$0=\left(\frac{\alpha_1'\beta_1}{\alpha_i\beta_1'}-\frac{\alpha_1}{\alpha_i}\right)y_1+\cdots+\left(\frac{\alpha_{i-1}'\beta_1}{\alpha_i\beta_1'}-\frac{\alpha_{i-1}}{\alpha_i}\right)y_{i-1}-y_i+\left(\frac{\alpha_{i+1}'\beta_1}{\alpha_i\beta_1'}-\frac{\alpha_{i+1}}{\alpha_i}\right)y_{i+1}+\cdots+\left(\frac{\alpha_n'\beta_1}{\alpha_i\beta_1'}-\frac{\alpha_n}{\alpha_i}\right)y_n$$

Since the coefficient of $y_i$ is not $0$, this contradicts the assumption that $\{y_1,y_2,\ldots,y_n\}$ is linearly independent.

We have thus obtained a new basis $\{x_1,y_1,y_2,\ldots,y_{i-1}, y_{i+1},\ldots, y_n\}$ of $V$. Without loss of generality, we may assume that the vector we removed was $y_n$, so that the new basis is $\{x_1, y_1, \ldots, y_{n-1}\}$. Now add $x_2$ to this basis and consider $\{x_2, x_1, y_1, y_2, \ldots, y_{n-1}\}$. Suppose that

$$\beta_2x_2+\beta_1x_1+\alpha_1y_1+\alpha_2y_2+\ldots+\alpha_{n-1}y_{n-1}=0$$

By the same argument as above, $\beta_2\neq 0$, and excluding the case $x_2=0$, at least one of $\beta_1$, $\alpha_1$, $\ldots$, $\alpha_{n-1}$ is nonzero.

If $\beta_1$ is the only nonzero one among these, then the equation above becomes $\beta_2x_2+\beta_1x_1=0$, so $\{x_1,x_2\}$ is linearly dependent and the proof is complete.

Otherwise, some $\alpha_i$ is nonzero, and repeating the process above gives another new basis $\{x_2,x_1,y_1,y_2,\ldots,y_{n-2}\}$.

As we continue in this way, there are two possibilities.

1. If the process stops at some point, then we have

    $$\beta_kx_k+\beta_{k-1}x_{k-1}+\cdots+\beta_1x_1=0$$
    
    so $\{x_1,x_2,\ldots,x_m\}$ is linearly dependent.
2. Otherwise, after $n$ repetitions the original basis $\{y_1,y_2,\ldots, y_n\}$ is completely replaced by a new basis $\{x_1, x_2, \ldots, x_n\}$. In this case, since $x_{n+1}\in V$ can be expressed as a linear combination of $\{x_1, x_2, \ldots, x_n\}$, the set $\{x_1,x_2,\ldots, x_{n+1}\}$ is linearly dependent, and hence so is $\{x_1,x_2,\ldots, x_m\}$.

In either case, $\{x_1,x_2,\ldots, x_m\}$ is linearly dependent and therefore cannot be a basis, which is a contradiction.
:::

In fact, the proof above establishes the following slightly stronger statement.

> Suppose a $\mathbb{K}$-vector space $V$ has a finite basis $\mathcal{B}$. Then any subset of $V$ with more elements than $\mathcal{B}$ is linearly dependent.

In any case, by [Theorem 1](#thm1){: data-lid="7p5f3" }, all bases of $V$ have the same size, so the following definition makes sense.

::: Definition 3
The cardinality of a basis of a $\mathbb{K}$-vector space $V$ is called the *dimension* of $V$ and is denoted by $\dim V$, or by $\dim_\mathbb{K}V$ when we need to emphasize $\mathbb{K}$. If $\dim V$ is finite, $V$ is a *finite-dimensional* vector space; otherwise, $V$ is an *infinite-dimensional* vector space.
:::

::: Example 4
1. The basis of the trivial vector space $\{0\}$ is $\emptyset$, so the dimension of this space is $\lvert\emptyset\rvert=0$.
2. Any field $\mathbb{K}$ is itself a 1-dimensional $\mathbb{K}$-vector space.
3. For any field $\mathbb{K}$, the dimension of Euclidean $n$-space $\mathbb{K}^n$ is $\dim \mathbb{K}^n=n$.
4. $\dim_\mathbb{R}\mathbb{C}=2$. 
5. $\mathbb{K}[\x]$ is an infinite-dimensional vector space.
:::

::: remark Remark {#rmk}
From now on, we always assume that the vector spaces under consideration are finite-dimensional.
:::

Results about finite-dimensional vector spaces may or may not carry over to infinite dimensions. For example, the following proposition extends to the infinite-dimensional case, but in this post we restrict ourselves to finite dimensions.

::: Proposition 5
Let $V$ be a $\mathbb{K}$-vector space and $S$ a linearly independent subset of $V$. Then there exists a basis $\mathcal{B}$ of $V$ containing $S$.
:::
::: Proof
If $\langle S\rangle=V$, there is nothing to prove. Otherwise, there exists $v\in V$ with $v\not\in\langle S\rangle$. Let $S_1=S\cup\{v\}$. We claim that $S_1$ is linearly independent. Clearly $v\neq0$. Now suppose that some linear combination of $S_1$ satisfies

$$\sum_{x\in S_1} \alpha_xx=\sum_{x\in S}\alpha_xx+\alpha_vv=0$$  

If $\alpha_v\neq 0$, then moving $\alpha_vv$ to the other side and multiplying by $-\alpha_v^{-1}$ expresses $v$ as a linear combination of elements of $S$, which contradicts the choice of $v$. Therefore $\alpha_v=0$, and since the elements of $S$ are linearly independent, $\alpha_x=0$ for all $x\in S$. Thus $\alpha_x=0$ for all $x\in S_1$.

If $\langle S_1\rangle=V$, the proof is again complete. Otherwise, we can repeat the process, defining $S_2=S_1\cup\{v'\}$ in the same way. Of course, we must show that $S_2$ is linearly independent, but since $v'$ was chosen from $V\setminus\langle S_1\rangle$, exactly the same argument applies.

By [Lemma 2](#lem2){: data-lid="byovf" } above, this process terminates in at most $\dim V$ steps, and when it does, we obtain the desired basis $S_n$.
:::

A basis of $V$ is a set that is linearly independent and spans $V$. The proposition above says that a linearly independent set can be enlarged by suitable vectors until it spans $V$. Conversely, given a set spanning $V$, we can remove suitable redundant elements so that it also becomes linearly independent. The basic idea of the proof is the same as that of [Proposition 5](#prop5){: data-lid="xejg2" }, but since $S$ may be infinite, simply removing elements from $S$ one by one does not work.

::: Proposition 6
Let $V$ be a $\mathbb{K}$-vector space and $S$ a subset spanning $V$. Then some subset of $S$ is a basis of $V$.
:::
::: Proof
Let $S_0=\emptyset$. Then $\langle S_0\rangle=\{0\}$. Choose an element $x_1$ of $S\setminus\langle S_0\rangle$ and let $S_1=\{x_1\}=S_0\cup\{x_1\}$. Similarly, choose an element $x_2$ of $S\setminus\langle S_1\rangle$ and let $S_2=\{x_1,x_2\}=S_1\cup \{x_2\}$, and continue in this way.

By construction, the sets $S_i$ are linearly independent, and as long as $S\setminus\langle S_i\rangle$ is nonempty, $S_{i+1}$ has exactly one more element than $S_i$. By [Lemma 2](#lem2){: data-lid="ol09y" }, this process terminates in at most $\dim V$ steps, so it suffices to show that $\langle S_m\rangle=V$ at the step $m$ where it terminates.

Let $m$ be a natural number such that $S\setminus\langle S_m\rangle=\emptyset$, that is, $S\subseteq\langle S_m\rangle$. By [§Basis of a Vector Space, ⁋Lemma 4](/en/math/linear_algebra/basis#lem4){: data-lid="egvx8" }, taking $\span$ preserves inclusions between sets, so

$$\langle S\rangle\subseteq\span\bigl(\langle S_m\rangle\bigr)$$

Since $\langle S_m\rangle$ on the right-hand side is already a subspace of $V$, [§Basis of a Vector Space, ⁋Definition 2](/en/math/linear_algebra/basis#def2){: data-lid="gxq0q" } gives $\span\bigl(\langle S_m\rangle\bigr)=\langle S_m\rangle$. Therefore, from

$$V=\langle S\rangle\subseteq\span\bigl(\langle S_m\rangle\bigr)=\langle S_m\rangle$$

we conclude that $\langle S_m\rangle=V$.
:::

Finally, let us look at two somewhat more general examples.

::: Example 7
Let $V$ and $W$ be two $\mathbb{K}$-vector spaces. Their *product* $V\times W$ is the vector space of vectors of the form $(v,w)$ with $v\in V$ and $w\in W$. Its operations are given by

$$(v_1, w_1)+(v_2,w_2)=(v_1+v_2,w_1+w_2),\quad\alpha(v,w)=(\alpha v,\alpha w)$$

It is not difficult to verify that if $\mathcal{B}_1$ and $\mathcal{B}_2$ are bases of $V$ and $W$, respectively, then the subset

$$\mathcal{B}=\{(x, 0)\mid x\in \mathcal{B}_1\}\cup\{(0, y)\mid y\in \mathcal{B}_2\}$$

of $V\times W$ is a basis of $V\times W$. In particular, if both $V$ and $W$ are finite-dimensional, then so is $V\times W$, and $\dim(V\times W)$ is equal to $(\dim V)+(\dim W)$.
:::

::: Example 8
Now let $V$ be a $\mathbb{K}$-vector space, and let $W_1$ and $W_2$ be two subspaces of $V$. The subspace $W_1+W_2$ of $V$ is defined to be

> the smallest subspace of $V$ containing the two subspaces $W_1$ and $W_2$.

In symbols, $W_1+W_2=\span(W_1\cup W_2)$.

If $W_1,W_2$ are both finite-dimensional, then we have

$$\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)$$
:::
::: Proof
Let $W_1,W_2$ be $m$- and $n$-dimensional, respectively, and let $W_1\cap W_2$ be $k$-dimensional. Then $W_1\cap W_2$ has a basis $\mathcal{B}_0=\{x_1,\ldots, x_k\}$. Since this is a linearly independent subset of both $W_1$ and $W_2$, there exist bases $\mathcal{B}_1$ of $W_1$ and $\mathcal{B}_2$ of $W_2$ containing it. We may write

$$\mathcal{B}_1=\{y_1,\ldots, y_m\},\quad \mathcal{B}_2=\{z_1,\ldots, z_n\},\qquad y_1=z_1=x_1,\ldots, y_k=z_k=x_k$$

Now the set

$$\mathcal{B}_1\cup\mathcal{B}_2=\{x_1=y_1,\ldots, x_k=y_k, \quad y_{k+1}, \ldots, y_m,\quad z_{k+1},\ldots, z_n\}$$

spans $W_1+W_2$. It is also linearly independent. To show this, suppose that

$$\alpha_1x_1+\cdots+\alpha_kx_k+\beta_{k+1}y_{k+1}+\cdots+\beta_{m}y_m+\gamma_{k+1}z_{k+1}+\cdots+\gamma_{n}z_n=0\tag{2}$$

Let $\beta_i$, $\gamma_i$ ($i\leq k$) be any scalars satisfying $\alpha_i=\beta_i+\gamma_i$. If we rewrite the equation as

$$\beta_1y_1+\cdots+\beta_ky_k+\beta_{k+1}y_{k+1}+\cdots+\beta_{m}y_m=-\gamma_1z_1-\cdots-\gamma_kz_k-\gamma_{k+1}z_{k+1}-\cdots-\gamma_{n}z_n$$

then the left-hand side is an element of $W_1$ and the right-hand side is an element of $W_2$, so this common vector lies in $W_1\cap W_2$. Since $\mathcal{B}_0$ is a basis of $W_1\cap W_2$, there are scalars $\alpha_i'$ such that

$$\beta_1y_1+\cdots+\beta_my_m=\alpha_1'x_1+\cdots+\alpha_k'x_k=-\gamma_1z_1-\cdots-\gamma_nz_n$$

In the first equality, moving the $\alpha_i'x_i$ to the left-hand side and combining them with the $\beta_iy_i$ gives

$$(\beta_1-\alpha_1')y_1+\cdots+(\beta_k-\alpha_k')y_k+\beta_{k+1}y_{k+1}+\cdots+\beta_my_m=0$$

so by the linear independence of $\mathcal{B}_1$ all the coefficients are 0, and in particular $\beta_{k+1}=\cdots=\beta_m=0$. Similarly, the second equality gives $\gamma_{k+1}=\cdots=\gamma_n=0$. All that remains of (2) is then $\alpha_1x_1+\cdots+\alpha_kx_k=0$, and since $x_1,\ldots,x_k$ form a basis of $W_1\cap W_2$, linear independence again shows that these coefficients are all 0 as well. Thus $\mathcal{B}_1\cup\mathcal{B}_2$ is a linearly independent subset that spans $W_1+W_2$, and is therefore a basis of $W_1+W_2$. Now

$$\dim(W_1+W_2)=\lvert\mathcal{B}_1\cup\mathcal{B}_2\rvert=\lvert\mathcal{B}_1\rvert+\lvert\mathcal{B}_2\rvert-\lvert\mathcal{B}_0\rvert=\dim W_1+\dim W_2-\dim(W_1\cap W_2).$$
:::


---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
