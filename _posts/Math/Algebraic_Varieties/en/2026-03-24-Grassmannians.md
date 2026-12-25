---
title: "Grassmann Varieties"
description: "We define the Grassmannian, a space of linear subspaces that generalizes projective space. We give it a variety structure using an affine cover and look at the Plücker embedding and Schubert varieties."
excerpt: "The Plücker embedding and Schubert varieties"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/grassmannians
sidebar: 
    nav: "algebraic_varieties-en"

date: 2026-03-24
weight: 7
translated_at: 2026-08-18T21:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-23T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We conclude our introduction to the basic objects of algebraic geometry with one particular variety.

By definition, the projective space $\mathbb{P}^n$ is the space of lines through the origin in $\mathbb{A}^{n+1}$. The Grassmannian, which we introduce in this post, generalizes this: it is the space of $k$-dimensional linear subspaces through the origin in $\mathbb{A}^n$.

## Definition of the Grassmannian

::: Definition 1
The set of $k$-dimensional subspaces of an $n$-dimensional vector space $V$ is called the *Grassmannian* and is denoted by $\Gr(k, V)$ or $\Gr(k, n)$.
:::

Throughout this post, $V$ is an $n$-dimensional space.

Of course, we still have to show that this set carries a variety structure. The key result is that it not only has such a structure, but has one that faithfully reflects the relative positions of the $k$-planes in $\mathbb{A}^n$, so that it behaves the way we want without our having to worry much about it.

::: Example 2
For instance, $\Gr(1, n+1)$ is the space of lines in the vector space $\mathbb{K}^{n+1}$ of dimension $n+1$, so by definition it coincides with $\mathbb{P}^n$. Once we have defined the variety structure on the Grassmannian, we will see that the two structures agree exactly.

The simplest new example is $\Gr(2,4)$, the collection of $2$-dimensional subspaces of a $4$-dimensional space. It will serve as our toy example for Grassmannians.
:::

As always, to give a variety structure we can take an affine cover and work affine-locally. To this end, we fix a basis $e_1,\ldots, e_n$ of $V$ and define the following.

::: Definition 3
For each choice of $k$ indices $I = \{i_1 < \cdots < i_k\}$, we define the subset $U_I$ of $\Gr(k, V)$ by

$$U_I = \{W \in \Gr(k, V) \mid \text{projection } W \rightarrow \operatorname{span}(e_{i_1}, \ldots, e_{i_k}) \text{ is an isomorphism}\}$$

:::

If we write vectors $w_1,\ldots, w_k$ spanning $W$ in components with respect to this basis, then $W$ is the row space of the $k\times n$ matrix

$$\begin{pmatrix}w_1\\\vdots\\w_k\end{pmatrix}=\begin{pmatrix}w_{1,1}&w_{1,2}&\cdots &w_{1,n}\\ \vdots&\vdots&\ddots&\vdots\\ w_{k,1}&w_{k,2}&\cdots&w_{k,n}\end{pmatrix}$$

The condition defining $U_I$ is then equivalent to requiring that the columns $i_1,\ldots, i_k$ corresponding to the index set $I$ form an invertible $k\times k$ matrix. This gives the following.

::: Proposition 4
For each $I$, we have $U_I \cong \mathbb{A}^{k(n-k)}$.
:::

::: Proof
Without loss of generality, let $I = \{1, 2, \ldots, k\}$. If $W \in U_I$ is represented by a $k \times n$ matrix $A$, then the left $k \times k$ minor of $A$ is nonzero, so row operations bring $A$ into the form

$$A = \begin{pmatrix} I_k & B \end{pmatrix}$$

where $B$ is a $k \times (n-k)$ matrix. The $k(n-k)$ entries of $B$ completely determine $W$, and there are no constraints among them. Therefore $U_I \cong \mathbb{A}^{k(n-k)}$.
:::

As the proof shows, the coordinate system on $U_I$ consists of $k(n-k)$ free parameters. These correspond to the *non-trivial part* of the matrix representing $W$: once the $k \times k$ block defined by $I$ is fixed as the identity, the remaining $k \times (n-k)$ block can vary freely.

Clearly every $W\in \Gr(k,V)$ is contained in some affine open set $U_I$, and one can show that the collection $\{U_I\}$ forms an affine open cover. The transition map from $U_I$ to $U_J$ is also clearly regular, so this endows $\Gr(k,V)$ with a variety structure in which each $U_I$ is open. To show that this variety is quasi-projective, we need an explicit projective embedding, but for now we have the following.

::: Proposition 5
$\dim \Gr(k, V) = k(n - k)$.
:::

## Plücker Embedding

We now show that the Grassmannian is a quasi-projective variety by defining an embedding of it into a suitable projective space.

::: Definition 6
The *Plücker embedding* $\iota: \Gr(k, V) \rightarrow \mathbb{P}(\bigwedge^k V)$ is the map that sends a $k$-dimensional subspace $W = \operatorname{span}(v_1, \ldots, v_k)$ to the element

$$\iota(W) = [v_1 \wedge v_2 \wedge \cdots \wedge v_k]$$

([\[Multilinear Algebra\] §Tensor Algebra, ⁋Definition 10](/en/math/multilinear_algebra/tensor_algebras#def10){: data-lid="qkj8g" })
:::

This map has the following properties.

::: Proposition 7
The Plücker embedding is well-defined and injective.
:::

::: Proof
For the Plücker embedding to be well-defined, the value above must not depend on the choice of basis of $W$. Choosing a different basis of $W$ only scales $v_1\wedge\cdots\wedge v_k$ by the determinant of the change-of-basis matrix, so it determines the same point of $\mathbb{P}(\bigwedge^k V)$. For injectivity, let $\omega = v_1\wedge\cdots\wedge v_k$. Then $W = \{v \in V \mid v\wedge\omega = 0\}$, so $W$ is recovered from $[\omega]$, and hence $\iota$ is injective.
:::

Moreover, $\iota$ realizes $\Gr(k,V)$ as a *closed* subvariety of $\mathbb{P}(\bigwedge^kV)$. To see this, note that the image of $\iota$ consists exactly of the *decomposable* vectors, that is, those of the form

$$v_1\wedge\cdots\wedge v_k$$

With respect to the fixed basis $e_1,\ldots,e_n$, the elements $e_{i_1}\wedge\cdots\wedge e_{i_k}$ with $i_1<\cdots<i_k$ form a basis of $\bigwedge^kV$. Hence $\dim\bigwedge^kV=\binom{n}{k}$, and therefore $\mathbb{P}(\bigwedge^kV)\cong\mathbb{P}^{\binom{n}{k}-1}$. In the expansion

$$v_1\wedge\cdots\wedge v_k=\sum_{i_1<\cdots<i_k}p_{i_1\cdots i_k}e_{i_1}\wedge\cdots\wedge e_{i_k}$$

with respect to this basis, the coefficients $p_{i_1\cdots i_k}$ are called the *Plücker coordinates* of $W$. Each is the $k\times k$ minor formed from columns $i_1,\ldots,i_k$ of the $k\times n$ matrix representing $W$. As we saw in the proof of [Proposition 7](#prop7){: data-lid="xsm5g" }, changing the basis of $W$ multiplies all of them by the same scalar, so they are homogeneous coordinates on $\mathbb{P}^{\binom{n}{k}-1}$. When the indices are not in increasing order, we extend $p$ antisymmetrically in the indices, and we set it to $0$ if an index is repeated.

To show that the image of $\iota$ is a closed subvariety, it therefore suffices to find polynomials whose zero set is this image. These are given by the *Plücker relations*, which follow from the properties of the wedge product:

$$\sum_{r=1}^{k+1} (-1)^r p_{i_1 \cdots i_{k-1} j_r} p_{j_1 \cdots \widehat{j_r} \cdots j_{k+1}} = 0\tag{$\ast$}$$

Here $i_1 < \cdots < i_{k-1}$ and $j_1 < \cdots < j_{k+1}$ are arbitrary subsets of $\{1, \ldots, n\}$, and $\widehat{j_r}$ means that $j_r$ is omitted. These equations hold for all possible choices of the $i$'s and $j$'s, and we obtain the following.

::: Proposition 8
The image of the Plücker embedding is a closed subvariety of $\mathbb{P}^{\binom{n}{k}-1}$, and therefore $\Gr(k,V)$ is a projective variety. 
:::

::: Example 9
Let us examine the Plücker relation ($\ast$) for $\Gr(2,4)$. The Plücker coordinates are $p_{12}, p_{13}, p_{14}, p_{23}, p_{24}, p_{34}$, which are the homogeneous coordinates of $\mathbb{P}^5$. In this case there is a single Plücker relation, with three terms:

$$p_{12} p_{34} - p_{13} p_{24} + p_{14} p_{23} = 0$$

Since this is a quadratic equation, $\Gr(2, 4)$ is a quadric hypersurface in $\mathbb{P}^5$. As the dimension of $V$ increases, more such equations appear, and as $k$ increases, each equation has more terms.
:::

## Schubert Varieties

The Grassmannian carries a kind of cell structure, which lets us study it combinatorially. To describe it, we first define flags and partitions.

::: Definition 10
A *flag* in an $n$-dimensional vector space $V$ is a chain of subspaces

$$F_\bullet:\qquad 0 = F_0 \subseteq F_1 \subseteq F_2 \subseteq \cdots \subseteq F_n = V$$

where $\dim F_i = i$.
:::

::: Example 11
For $V = \mathbb{K}^n$ with the standard basis $e_1, \ldots, e_n$, the *standard flag* is defined by

$$F_i = \operatorname{span}(e_1, \ldots, e_i)$$
:::

Given an element of $\Gr(k, V)$, that is, a $k$-dimensional subspace $W$, we can track step by step how $W$ meets the flag $F_\bullet$. In the sequence

$$0 = \dim(W \cap F_0) \leq \dim(W \cap F_1) \leq \cdots \leq \dim(W \cap F_n) = k$$

the dimension increases by at most $1$ at each step. To record this information concisely, we use partitions.

::: Definition 12
A sequence of $k$ integers $\lambda = (\lambda_1, \ldots, \lambda_k)$ satisfying the condition

$$\lambda_1 \geq \lambda_2 \geq \cdots \geq \lambda_k \geq 0,\qquad \lambda_1 \leq n - k$$

is called a *partition*. The *size* of a partition $\lambda$ is defined as $\lvert \lambda \rvert = \sum_{i=1}^{k} \lambda_i$.
:::

A partition can be visualized geometrically as a *Young diagram*, which has $\lambda_1$ boxes in the first row, $\lambda_2$ boxes in the second row, ..., and $\lambda_k$ boxes in the $k$-th row. Young diagrams simplify the computations known as Schubert calculus, but these are needed only for intersections, or for multiplication in cohomology, so we do not introduce them yet. Instead, we define the following.

::: Definition 13
For a flag $F_\bullet$ and a partition $\lambda = (\lambda_1, \ldots, \lambda_k)$, the *Schubert variety* $\Omega_\lambda(F_\bullet)$ is the set of $W \in \Gr(k, V)$ satisfying the condition

$$\dim(W \cap F_{n - k + i - \lambda_i}) \geq i \quad\text{for all } 1 \leq i \leq k$$

:::

This condition says that the dimensions of the intersections of $W$ with the flag follow a specific pattern: $W$ must meet $F_{n-k+i-\lambda_i}$ in dimension at least $i$. The partition condition $\lambda_1 \leq n - k$ ensures that in the first inequality $\dim(W \cap F_{n - k + 1 - \lambda_1}) \geq 1$, we have $n - k + 1 - \lambda_1 \geq 1$.

::: Proposition 14
The Schubert variety $\Omega_\lambda(F_\bullet)$ is a closed subvariety of $\Gr(k, V)$, and its dimension is $k(n-k) - \lvert \lambda \rvert$.
:::

::: Proof
$\Omega_\lambda(F_\bullet)$ is closed because the defining conditions describe it as the zero set of regular functions.

To compute the dimension, we consider the (open) *Schubert cell* $\Omega_\lambda^\circ(F_\bullet)$ of $\Omega_\lambda(F_\bullet)$. It is obtained by turning the inequalities in the defining conditions into equalities and further requiring that the dimension jump exactly at the indices $n-k+i-\lambda_i$:

$$\dim(W \cap F_{n - k + i - \lambda_i}) = i,\qquad \dim(W \cap F_{n - k + i - \lambda_i - 1}) = i-1 \quad\text{for all } 1 \leq i \leq k$$

This is an open dense subset of $\Omega_\lambda(F_\bullet)$. A computation shows that this cell has dimension $k(n-k) - (\lambda_1 + \cdots + \lambda_k) = k(n-k) - \lvert \lambda \rvert$, and therefore the dimension of $\Omega_\lambda(F_\bullet)$ is also $k(n-k) - \lvert \lambda \rvert$.
:::

The Schubert varieties provide a *cell decomposition* of the Grassmannian. That is, the Schubert cells $\Omega_\lambda^\circ(F_\bullet)$ corresponding to the different partitions $\lambda$ give $\Gr(k, V)$ the structure of a cell complex, and each cell is isomorphic to the affine space $\mathbb{A}^{k(n-k) - \lvert \lambda \rvert}$. This makes it possible to study the topological and combinatorial properties of the Grassmannian.

---

**References**

**[Har]** J. Harris, *Algebraic Geometry: A First Course*, Springer, 1992.  
**[GH]** P. Griffiths and J. Harris, *Principles of Algebraic Geometry*, Wiley, 1978.  
**[Ful]** W. Fulton, *Young Tableaux*, Cambridge University Press
