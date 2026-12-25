---
title: "Fundamental Theorem of Linear Algebra"
description: "We prove the fundamental theorem of linear algebra, which says that the space of linear maps and the space of matrices are the same space via a natural isomorphism. We treat Euclidean spaces, the general case, and change-of-basis matrices."
excerpt: "A proof of the fundamental theorem of linear algebra, and change-of-basis matrices"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/ftla
sidebar: 
    nav: "linear_algebra-en"


date: 2021-10-16

weight: 11
translated_at: 2026-09-24T23:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-14T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we saw that if $V,W$ are $\mathbb{K}$-vector spaces of dimension $n$ and $m$, respectively, then $\Hom(V,W)$ is an $mn$-dimensional $\mathbb{K}$-vector space. The space $\Mat_{m\times n}(\mathbb{K})$ of $m\times n$ matrices is also an $mn$-dimensional $\mathbb{K}$-vector space, so the two are isomorphic by [§Isomorphisms, ⁋Corollary 4](/en/math/linear_algebra/isomorphic_vector_spaces#cor4){: data-lid="vpa9k" }.

The fundamental theorem of linear algebra[^1], which we prove in this post, says more: the two spaces are not isomorphic merely because their dimensions agree, but there is a *natural* isomorphism between them, so that they are in fact the same space.

## Fundamental Theorem: Euclidean Spaces

In [§Space of Linear Maps](/en/math/linear_algebra/space_of_linear_maps){: data-lid="wljxb" }, we agreed to think of the linear map $L$ satisfying

$$\begin{aligned}L(x_1)&=\alpha_{11}y_1+\alpha_{21}y_2+\cdots+\alpha_{m1}y_m\\L(x_2)&=\alpha_{12}y_1+\alpha_{22}y_2+\cdots+\alpha_{m2}y_m\\&\phantom{a}\vdots\\L(x_n)&=\alpha_{1n}y_1+\alpha_{2n}y_2+\cdots+\alpha_{mn}y_m\end{aligned}$$

as the correspondence

$$v=\sum_{i=1}^n v_ix_i\quad\mapsto\quad \sum_{j=1}^m\left(\sum_{i=1}^n\alpha_{ji}v_i\right)y_j=L(v)\tag{1}$$

In particular, if $V=\mathbb{K}^n$ and $W=\mathbb{K}^m$ are equipped with their standard bases $\mathcal{E}_n=\{e_1,\ldots, e_n\},\mathcal{E}_m=\{e_1,\ldots,e_m\}$, then this correspondence can be written as

$$\begin{pmatrix}v_1\\v_2\\\vdots\\v_n\end{pmatrix}\quad\mapsto\quad\begin{pmatrix}\sum_{i=1}^n\alpha_{1i}v_i\\\sum_{i=1}^n\alpha_{2i}v_i\\\vdots\\\sum_{i=1}^n\alpha_{mi}v_i\end{pmatrix}$$

The right-hand side is precisely the matrix-vector product

$$\begin{pmatrix}\alpha_{11}&\alpha_{12}&\cdots&\alpha_{1n}\\\alpha_{21}&\alpha_{22}&\cdots&\alpha_{2n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m1}&\alpha_{m2}&\cdots&\alpha_{mn}\end{pmatrix}\begin{pmatrix}v_1\\v_2\\\vdots\\v_n\end{pmatrix}\tag{2}$$

The $m\times n$ matrix above is called the *matrix representation* of $L$ with respect to $\mathcal{E}_n,\mathcal{E}_m$, and is denoted by $[L]^{\mathcal{E}_n}_{\mathcal{E}_m}$.

Conversely, an $m\times n$ matrix determines a linear map in exactly the same way.

::: Example 1
Consider the Euclidean $n$-space $\mathbb{K}^n$ and a matrix $A\in\Mat_{m\times n}(\mathbb{K})$. If we define $L_A(x)$ for each $x\in\mathbb{K}^n$ by

$$L_A(x)=Ax$$

then $L_A$ is a linear map from $\mathbb{K}^n$ to $\mathbb{K}^m$. 
:::

For any linear map $L$ from $\mathbb{K}^n$ to $\mathbb{K}^m$, it is not difficult to check that $L=L_{[L]^{\mathcal{E}_n}_{\mathcal{E}_m}}$. We therefore have a correspondence

$$\{\text{linear maps from $\mathbb{K}^n$ to $\mathbb{K}^m$}\}\leftrightarrow\Mat_{m\times n}(\mathbb{K})$$
  
More precisely, $L\mapsto [L]^{\mathcal{E}_n}_{\mathcal{E}_m}$ and $A\mapsto L_A$ (as defined in [Example 1](#ex1){: data-lid="ol3cg" }) are mutually inverse bijections. 

Since the set on the left is $\Hom(\mathbb{K}^n, \mathbb{K}^m)$, we can ask whether this bijection is also linear, that is, whether it is an isomorphism. It is, and this result, together with [Theorem 3](#thm3){: data-lid="e4c78" } below, is called the fundamental theorem of linear algebra.

::: Theorem 2
$$\Hom(\mathbb{K}^n,\mathbb{K}^m)\cong\Mat_{m\times n}(\mathbb{K})$$
:::
::: Proof
We must show that the map $L\mapsto[L]^{\mathcal{E}_n}_{\mathcal{E}_m}$ is linear.

Let $L_1,L_2$ be elements of $\Hom(\mathbb{K}^n,\mathbb{K}^m)$. Then, for each $e_i\in\mathcal{E}_n$,

$$\begin{aligned}L_1(e_1)&=\alpha_{1,1}e_1+\alpha_{2,1}e_2+\cdots+\alpha_{m,1}e_m\\L_1(e_2)&=\alpha_{1,2}e_1+\alpha_{2,2}e_2+\cdots+\alpha_{m,2}e_m\\&\vdots\\L_1(e_n)&=\alpha_{1,n}e_1+\alpha_{2,n}e_2+\cdots+\alpha_{m,n}e_m\end{aligned}$$

and

$$\begin{aligned}L_2(e_1)&=\beta_{1,1}e_1+\beta_{2,1}e_2+\cdots+\beta_{m,1}e_m\\L_2(e_2)&=\beta_{1,2}e_1+\beta_{2,2}e_2+\cdots+\beta_{m,2}e_m\\&\vdots\\L_2(e_n)&=\beta_{1,n}e_1+\beta_{2,n}e_2+\cdots+\beta_{m,n}e_m\end{aligned}$$

for some families of scalars $(\alpha_{i,j})$ and $(\beta_{i,j})$. Now

$$\begin{aligned}(L_1+L_2)(e_1)&=(\alpha_{1,1}+\beta_{1,1})e_1+(\alpha_{2,1}+\beta_{2,1})e_2+\cdots+(\alpha_{m,1}+\beta_{m,1})e_m\\(L_1+L_2)(e_2)&=(\alpha_{1,2}+\beta_{1,2})e_1+(\alpha_{2,2}+\beta_{2,2})e_2+\cdots+(\alpha_{m,2}+\beta_{m,2})e_m\\&\vdots\\(L_1+L_2)(e_n)&=(\alpha_{1,n}+\beta_{1,n})e_1+(\alpha_{2,n}+\beta_{2,n})e_2+\cdots+(\alpha_{m,n}+\beta_{m,n})e_m\end{aligned}$$

and hence the matrix representation $[L_1+L_2]^{\mathcal{E}_n}_{\mathcal{E}_m}$ of $L_1+L_2$ is precisely $[L_1]^{\mathcal{E}_n}_{\mathcal{E}_m}+[L_2]^{\mathcal{E}_n}_{\mathcal{E}_m}$. The argument for scalar multiplication is similar.
:::

The product of matrices also has a special meaning in $\Hom(\mathbb{K}^n,\mathbb{K}^m)$.

::: Theorem 3
Let $\mathbb{K}^n,\mathbb{K}^m,\mathbb{K}^k$ be three Euclidean spaces. Then for any $L_1:\mathbb{K}^n\rightarrow \mathbb{K}^m$ and $L_2:\mathbb{K}^m\rightarrow \mathbb{K}^k$, we have

$$[L_2\circ L_1]^{\mathcal{E}_n}_{\mathcal{E}_k}=[L_2]^{\mathcal{E}_m}_{\mathcal{E}_k}[L_1]^{\mathcal{E}_n}_{\mathcal{E}_m}$$

That is, composition of linear maps is the same as multiplication of matrices. 
:::
::: Proof
To determine $[L_2\circ L_1]^{\mathcal{E}_n}_{\mathcal{E}_k}$ on the left-hand side, we only need to check where $L_2\circ L_1$ sends the elements $e_i$ of $\mathcal{E}_n$. Suppose that $L_1$ and $L_2$ are given by

$$[L_1]^{\mathcal{E}_n}_{\mathcal{E}_m}=\begin{pmatrix}\alpha_{1,1}&\alpha_{1,2}&\cdots&\alpha_{1,n}\\\alpha_{2,1}&\alpha_{2,2}&\cdots&\alpha_{2,n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m,1}&\alpha_{m,2}&\cdots&\alpha_{m,n}\end{pmatrix},\quad[L_2]^{\mathcal{E}_m}_{\mathcal{E}_k}=\begin{pmatrix}\beta_{1,1}&\beta_{1,2}&\cdots&\beta_{1,m}\\\beta_{2,1}&\beta_{2,2}&\cdots&\beta_{2,m}\\\vdots&\vdots&\ddots&\vdots\\\beta_{k,1}&\beta_{k,2}&\cdots&\beta_{k,m}\end{pmatrix}$$

A short calculation gives

$$\begin{aligned}(L_2\circ L_1)(e_i)&=L_2(\alpha_{1,i}e_1+\cdots+\alpha_{m,i}e_m)\\&=\alpha_{1,i}L_2(e_1)+\alpha_{2,i}L_2(e_2)+\cdots+\alpha_{m,i}L_2(e_m)\\&=\alpha_{1,i}(\beta_{1,1}e_1+\beta_{2,1}e_2+\cdots+\beta_{k,1}e_k)\\&\phantom{==}+\alpha_{2,i}(\beta_{1,2}e_1+\beta_{2,2}e_2+\cdots+\beta_{k,2}e_k)\\&\phantom{===}+\cdots\\&\phantom{====}+\alpha_{m,i}(\beta_{1,m}e_1+\beta_{2,m}e_2+\cdots+\beta_{k,m}e_k)\end{aligned}$$

Collecting the coefficients of the basis vectors $e_1,\ldots, e_k$ of $\mathbb{K}^k$, we obtain

$$(L_2\circ L_1)(e_i)=\left(\sum_{l=1}^m\alpha_{l,i}\beta_{1,l}\right)e_1+\cdots+\left(\sum_{l=1}^m\alpha_{l,i}\beta_{k,l}\right)e_k.$$

The $i$-th column of $[L_2\circ L_1]^{\mathcal{E}_n}_{\mathcal{E}_k}$ is the image of $e_i$ under $L_2\circ L_1$, so the entry of $[L_2\circ L_1]^{\mathcal{E}_n}_{\mathcal{E}_k}$ in row $j$ and column $i$ is the $j$-th component $\sum_{l=1}^m\alpha_{l,i}\beta_{j,l}$ of this vector. By the calculation immediately following [§Matrices, ⁋Definition 2](/en/math/linear_algebra/matrices#def2){: data-lid="km9ia" }, this is the $(j,i)$ entry of the product of the two matrices $[L_2]_{\mathcal{E}_k}^{\mathcal{E}_m}$ and $[L_1]_{\mathcal{E}_m}^{\mathcal{E}_n}$.
:::

## Fundamental Theorem: General Case

The fundamental theorem as proved above applies only to Euclidean spaces, but with a very small modification it holds for general finite-dimensional $\mathbb{K}$-vector spaces. The following diagram summarizes how this works.

{% diagram Math/Linear_Algebra/Fundamental_Theorem_of_Linear_Algebra-1.svg width="14.13em" alt="FTLA" %}

For a finite-dimensional $\mathbb{K}$-vector space $V$ with basis $\mathcal{B}=\{x_1,\ldots, x_n\}$, the *coordinate representation* is the isomorphism

$$v=\sum_{i=1}^n v_ix_i\mapsto [v]_\mathcal{B}=\begin{pmatrix}v_1\\v_2\\\vdots\\v_n\end{pmatrix}\in\mathbb{K}^n$$

Similarly, let $W$ be another finite-dimensional $\mathbb{K}$-vector space with basis $\mathcal{C}=\{y_1,\ldots, y_m\}$, and suppose that a linear map $L:V\rightarrow W$ is determined by the equations

$$\begin{aligned}L(x_1)&=\alpha_{1,1}y_1+\alpha_{2,1}y_2+\cdots+\alpha_{m,1}y_m\\L(x_2)&=\alpha_{1,2}y_1+\alpha_{2,2}y_2+\cdots+\alpha_{m,2}y_m\\&\vdots\\L(x_n)&=\alpha_{1,n}y_1+\alpha_{2,n}y_2+\cdots+\alpha_{m,n}y_m\end{aligned}$$

This time we define the *matrix representation* $[L]^\mathcal{B}_\mathcal{C}$ of $L$ with respect to $\mathcal{B},\mathcal{C}$ by

$$[L]^\mathcal{B}_\mathcal{C}=\begin{pmatrix}\alpha_{1,1}&\alpha_{1,2}&\cdots&\alpha_{1,n}\\\alpha_{2,1}&\alpha_{2,2}&\cdots&\alpha_{2,n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m,1}&\alpha_{m,2}&\cdots&\alpha_{m,n}\end{pmatrix}$$

Comparing equations (2) and (1), we see that for any $v\in V$, the coordinate representation of $L(v)$ with respect to $\mathcal{C}$ is given by

$$[L(v)]_\mathcal{C}=[L]^\mathcal{B}_\mathcal{C}[v]_\mathcal{B}\tag{3}$$

The general version of [Theorem 2](#thm2){: data-lid="ty7pq" } is then the following.

::: Theorem 4
For an $n$-dimensional $\mathbb{K}$-vector space $V$ and an $m$-dimensional $\mathbb{K}$-vector space $W$, $\Hom(V,W)\cong \Mat_{m\times n}(\mathbb{K})$.
:::
::: Proof
Fix bases $\mathcal{B}$ and $\mathcal{C}$ of $V$ and $W$, respectively. We must show that the map $L\mapsto[L]^\mathcal{B}_\mathcal{C}$ is linear.

Let $L_1,L_2$ be elements of $\Hom(V,W)$. Then, for each $x_i\in\mathcal{B}$, 

$$\begin{aligned}L_1(x_1)&=\alpha_{1,1}y_1+\alpha_{2,1}y_2+\cdots+\alpha_{m,1}y_m\\L_1(x_2)&=\alpha_{1,2}y_1+\alpha_{2,2}y_2+\cdots+\alpha_{m,2}y_m\\&\vdots\\L_1(x_n)&=\alpha_{1,n}y_1+\alpha_{2,n}y_2+\cdots+\alpha_{m,n}y_m\end{aligned}$$

and

$$\begin{aligned}L_2(x_1)&=\beta_{1,1}y_1+\beta_{2,1}y_2+\cdots+\beta_{m,1}y_m\\L_2(x_2)&=\beta_{1,2}y_1+\beta_{2,2}y_2+\cdots+\beta_{m,2}y_m\\&\vdots\\L_2(x_n)&=\beta_{1,n}y_1+\beta_{2,n}y_2+\cdots+\beta_{m,n}y_m\end{aligned}$$

for some families of scalars $(\alpha_{i,j})$ and $(\beta_{i,j})$. Now we have

$$\begin{aligned}(L_1+L_2)(x_1)&=(\alpha_{1,1}+\beta_{1,1})y_1+(\alpha_{2,1}+\beta_{2,1})y_2+\cdots+(\alpha_{m,1}+\beta_{m,1})y_m\\(L_1+L_2)(x_2)&=(\alpha_{1,2}+\beta_{1,2})y_1+(\alpha_{2,2}+\beta_{2,2})y_2+\cdots+(\alpha_{m,2}+\beta_{m,2})y_m\\&\vdots\\(L_1+L_2)(x_n)&=(\alpha_{1,n}+\beta_{1,n})y_1+(\alpha_{2,n}+\beta_{2,n})y_2+\cdots+(\alpha_{m,n}+\beta_{m,n})y_m\end{aligned}$$

and hence the matrix representation $[L_1+L_2]^\mathcal{B}_\mathcal{C}$ of $L_1+L_2$ is precisely $[L_1]^\mathcal{B}_\mathcal{C}+[L_2]^\mathcal{B}_\mathcal{C}$. The argument for scalar multiplication is similar.
:::

[Theorem 3](#thm3){: data-lid="y9mfy" } generalizes in a similar way.

::: Theorem 5
Let $V_1,V_2,V_3$ be three $\mathbb{K}$-vector spaces with bases $\mathcal{B}_1=\{x_1,\ldots,x_n\}$, $\mathcal{B}_2=\{y_1,\ldots, y_m\}$, and $\mathcal{B}_3=\{z_1,\ldots, z_k\}$, respectively. Then for any $L_1:V_1\rightarrow V_2$ and $L_2:V_2\rightarrow V_3$, we have

$$[L_2\circ L_1]^{\mathcal{B}_1}_{\mathcal{B}_3}=[L_2]^{\mathcal{B}_2}_{\mathcal{B}_3}[L_1]^{\mathcal{B}_1}_{\mathcal{B}_2}$$

That is, composition of linear maps is the same as multiplication of matrices. 
:::
::: Proof
To determine $[L_2\circ L_1]^{\mathcal{B}_1}_{\mathcal{B}_3}$ on the left-hand side, we only need to check where $L_2\circ L_1$ sends the elements of $\mathcal{B}_1$. Suppose that $L_1$ and $L_2$ are given by

$$[L_1]^{\mathcal{B}_1}_{\mathcal{B}_2}=\begin{pmatrix}\alpha_{1,1}&\alpha_{1,2}&\cdots&\alpha_{1,n}\\\alpha_{2,1}&\alpha_{2,2}&\cdots&\alpha_{2,n}\\\vdots&\vdots&\ddots&\vdots\\\alpha_{m,1}&\alpha_{m,2}&\cdots&\alpha_{m,n}\end{pmatrix},\quad[L_2]^{\mathcal{B}_2}_{\mathcal{B}_3}=\begin{pmatrix}\beta_{1,1}&\beta_{1,2}&\cdots&\beta_{1,m}\\\beta_{2,1}&\beta_{2,2}&\cdots&\beta_{2,m}\\\vdots&\vdots&\ddots&\vdots\\\beta_{k,1}&\beta_{k,2}&\cdots&\beta_{k,m}\end{pmatrix}$$

A short calculation gives

$$\begin{aligned}(L_2\circ L_1)(x_i)&=L_2(\alpha_{1,i}y_1+\cdots+\alpha_{m,i}y_m)\\&=\alpha_{1,i}L_2(y_1)+\alpha_{2,i}L_2(y_2)+\cdots+\alpha_{m,i}L_2(y_m)\\&=\alpha_{1,i}(\beta_{1,1}z_1+\beta_{2,1}z_2+\cdots+\beta_{k,1}z_k)\\&\phantom{==}+\alpha_{2,i}(\beta_{1,2}z_1+\beta_{2,2}z_2+\cdots+\beta_{k,2}z_k)\\&\phantom{===}+\cdots\\&\phantom{====}+\alpha_{m,i}(\beta_{1,m}z_1+\beta_{2,m}z_2+\cdots+\beta_{k,m}z_k)\end{aligned}$$

Collecting the coefficients of the $z$'s, we obtain

$$(L_2\circ L_1)(x_i)=\left(\sum_{l=1}^m\alpha_{l,i}\beta_{1,l}\right)z_1+\cdots+\left(\sum_{l=1}^m\alpha_{l,i}\beta_{k,l}\right)z_k$$

We saw above that the $i$-th column of $[L_2\circ L_1]^{\mathcal{B}_1}_{\mathcal{B}_3}$ is precisely the coordinate representation, with respect to $\mathcal{B}_3$, of the image of $x_i$ under $L_2\circ L_1$. Thus the entry of $[L_2\circ L_1]^{\mathcal{B}_1}_{\mathcal{B}_3}$ in row $j$ and column $i$ is the $j$-th component $\sum_{l=1}^m\alpha_{l,i}\beta_{j,l}$ of this vector. As in [Theorem 3](#thm3){: data-lid="of699" }, this is the $(j,i)$ entry of the matrix product $[L_2]^{\mathcal{B}_2}_{\mathcal{B}_3}[L_1]^{\mathcal{B}_1}_{\mathcal{B}_2}$, which completes the proof.
:::

[Theorem 4](#thm4){: data-lid="pbgw2" } shows that once we choose bases for $V,W$, we can identify $\Hom(V,W)$ with $\Mat_{m\times n}(\mathbb{K})$. For example, the $mn$ basis elements of $\Mat_{m\times n}(\mathbb{K})$ correspond to the $mn$ basis elements examined in [§Space of Linear Maps, ⁋Proposition 5](/en/math/linear_algebra/space_of_linear_maps#prop5){: data-lid="3646q" }. The following corollary is also a consequence of the fundamental theorem.

::: Corollary 6
Let $V,W$ be $n$-dimensional $\mathbb{K}$-vector spaces, and fix bases $\mathcal{B},\mathcal{C}$ of them. Then for any isomorphism $L\in\Hom(V,W)$, the matrix representation $[L^{-1}]^{\mathcal{C}}_{\mathcal{B}}$ of $L^{-1}\in\Hom(W,V)$ with respect to the bases $\mathcal{C},\mathcal{B}$ is the inverse of the matrix $[L]^{\mathcal{B}}_\mathcal{C}$.
:::
::: Proof
Applying [Theorem 5](#thm5){: data-lid="5kwom" } to $L^{-1}\circ L=\id_V$ and $L\circ L^{-1}=\id_W$, we obtain $[L^{-1}]^{\mathcal{C}}_{\mathcal{B}}[L]^{\mathcal{B}}_{\mathcal{C}}=[\id_V]^{\mathcal{B}}_{\mathcal{B}}=I$ and $[L]^{\mathcal{B}}_{\mathcal{C}}[L^{-1}]^{\mathcal{C}}_{\mathcal{B}}=[\id_W]^{\mathcal{C}}_{\mathcal{C}}=I$.
:::

In this way, most of the concepts defined in [§Matrices](/en/math/linear_algebra/matrices){: data-lid="9v4wc" } can be carried over to $\Hom(V,W)$. One that cannot be carried over immediately is the transpose $A^t$, whose meaning will become clear later when we look at dual spaces.

## Change-of-Basis Matrix

In short, [Theorem 4](#thm4){: data-lid="ganzk" } says that once we fix bases $\mathcal{B}, \mathcal{C}$ of an $n$-dimensional vector space $V$ and an $m$-dimensional vector space $W$, respectively, a linear map from $V$ to $W$ can be represented by an $m\times n$ matrix, and conversely any $m\times n$ matrix can be viewed as a linear map. A natural question is then what happens when we change the bases, and the answer is in fact already contained in [Theorem 5](#thm5){: data-lid="5ds63" }.

::: Definition 7
For a finite-dimensional $\mathbb{K}$-vector space $V$ and two bases $\mathcal{B},\mathcal{B}'$ of $V$, the *change-of-basis matrix* from $\mathcal{B}$ to $\mathcal{B}'$ is the matrix

$$[\id_V]_{\mathcal{B}'}^\mathcal{B}$$

:::

Since the dimension of a vector space is well-defined, such a matrix is clearly square. Moreover, from the equation

$$I=[\id_V]^{\mathcal{B}}_{\mathcal{B}}=[\id_V]_{\mathcal{B}}^{\mathcal{B}'}[\id_V]^\mathcal{B}_{\mathcal{B}'}$$

we see that it is always invertible.

To see how the change-of-basis matrix works, fix a finite-dimensional $\mathbb{K}$-vector space $V$ and two bases $\mathcal{B},\mathcal{B}'$ of $V$. The fundamental theorem of linear algebra says that the following diagram commutes.

{% diagram Math/Linear_Algebra/Change_of_Basis-1.svg width="6.53em" alt="change_of_basis" %}

Here the two vertical maps are $v\mapsto [v]_\mathcal{B}$ and $v\mapsto[v]_{\mathcal{B}'}$, respectively. We can therefore think of the change-of-basis matrix as the matrix that turns the coordinate representation of $v\in V$ with respect to $\mathcal{B}$ into its coordinate representation with respect to $\mathcal{B}'$. More generally, given a linear map $L:V\rightarrow W$, bases $\mathcal{B},\mathcal{C}$ of $V,W$, and another pair of bases $\mathcal{B}',\mathcal{C}'$, the fundamental theorem of linear algebra gives

$$[L]_{\mathcal{C}'}^{\mathcal{B}'}=[\id_W]_{\mathcal{C}'}^\mathcal{C}[L]_{\mathcal{C}}^\mathcal{B}[\id_V]^{\mathcal{B}'}_{\mathcal{B}}$$

Now let $A,B$ be two $m\times n$ matrices. In view of the equation above, it is tempting to regard $A$ and $B$ as the same whenever there exist invertible matrices $P,Q$ satisfying

$$B=PAQ$$

This amounts to fixing a linear map $L$ and identifying all the matrix representations of $L$ obtained by choosing bases of its domain and codomain.

Plausible as this motivation is, the outcome is not very satisfactory. Suppose that we are free to change the bases of both the domain and the codomain of $L$. We can then choose a basis $\{x_1,\ldots, x_n\}$ of the domain whose last elements form a basis of $\ker L$. In the codomain, we take the linearly independent elements $L(x_1),\ldots, L(x_k)$ among $L(x_1),\ldots, L(x_n)$ and extend them to a basis using [§Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="bv9hg" }. With respect to these bases, the linear map is always represented by a block matrix of the form

$$\begin{pmatrix}I&O\\O&O\end{pmatrix}$$

That is, if we classify the matrix representations of $L$ in this way, the only thing that matters is the rank of $L$.

We must therefore define a relation finer than this equivalence relation.

::: Definition 8
Two $n\times n$ matrices $A,B$ are said to be *similar* if there exists an invertible matrix $P$ such that $A=PBP^{-1}$.
:::

In other words, $A,B$ are similar if, when we fix a vector space $V$ and regard $A$ as *the matrix representation of a linear transformation $L:V\rightarrow V$ with respect to a basis $\mathcal{B}$*, there exists a suitable basis $\mathcal{C}$ such that $B$ is *the matrix representation of $L$ with respect to $\mathcal{C}$*. In this case we have

$$A=[L]_{\mathcal{B}}^\mathcal{B}=[\id_V]^\mathcal{C}_\mathcal{B}[L]^\mathcal{C}_\mathcal{C}[\id_V]^\mathcal{B}_\mathcal{C}=PBP^{-1}$$

---

**References**

**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---

[^1]: Unlike the fundamental theorem of calculus or the fundamental theorem of algebra, the *fundamental theorem of linear algebra* can mean entirely different theorems depending on the author. For example, **[Goc]** uses the name for the rank-nullity theorem from the previous post, and Gilbert Strang uses it for the theorems on orthogonal complements covered in the next post. We follow **[Lee]** and use it for the theorem of this post.
