---
title: "Determinant"
description: "We define the determinant through the properties of multilinear and alternating multilinear maps, and introduce its existence proof and computation. We then explore the geometric meaning of the determinant in terms of area and volume."
excerpt: "The definition and geometric meaning of the determinant"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/determinant
sidebar: 
    nav: "linear_algebra-en"


date: 2022-03-07

weight: 13
translated_at: 2026-05-31T20:30:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-15T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The main question before us is which information obtainable from a matrix $A$ uniquely determines $A$ up to similarity, that is, as a linear operator. The answer lies (almost) in the eigenvalues and eigenvectors of the matrix, and to define these we must first define the determinant. 

## Definition of the Determinant

The determinant that we are about to define is a scalar $\det A$ associated to an $n\times n$ matrix $A$. Algebraically, it can be viewed as a scalar that determines whether $A^{-1}$ exists, according to whether its value is $0$. There are several ways to compute the determinant, and some of them are even taken as definitions, but none of them captures its essential meaning. We first define the determinant properly, and then introduce its computation in the course of proving its existence.

The determinant is a function from $\Mat_n(\mathbb{K})$ to $\mathbb{K}$. If we regard each matrix in $\Mat_n(\mathbb{K})$ as a collection of $n$ vectors in $\mathbb{K}^n$, the determinant becomes a function from $(\mathbb{K}^n)^n$, the product of $n$ copies of the vector space $\mathbb{K}^n$, to $\mathbb{K}$. Accordingly, for a matrix $A\in\Mat_n(\mathbb{K})$, we denote the determinant of $A$ by $\det(A)$, and also, in terms of the column vectors of $A$, by $\det(A_1,\ldots, A_n)$. This amounts to identifying the two $n^2$-dimensional $\mathbb{K}$-vector spaces $\Mat_n(\mathbb{K})$ and $(\mathbb{K}^n)^n\cong \mathbb{K}^{n^2}$ via the isomorphism

$$A=(A_1\quad A_2\quad\cdots\quad A_n)\cong (A_1, A_2, \cdots, A_n)\cong \bigl((A_{11}, A_{21}, \ldots, A_{n1}), (A_{12},A_{22},\ldots, A_{n2}),\ldots, (A_{1n},A_{2n},\ldots, A_{nn})\bigr)$$

::: Definition 1
For $\mathbb{K}$-vector spaces $V,W$, a function

$$f:\underbrace{V\times\cdots\times V}_\text{ {\footnotesize $n$} times}\rightarrow W$$

is called a *multilinear map* if $f$ is linear in each component.
:::

In particular, when $n=2$, we call $f$ *bilinear*. 

::: Definition 2
Let $V,W$ be two $\mathbb{K}$-vector spaces, and let 

$$f: \underbrace{V\times\cdots\times V}_\text{ {\footnotesize $n$} times}\rightarrow W$$

be a multilinear map. If for any $v_1,\ldots, v_n$ and any $i\neq j$ we have $f(v_1,\ldots, v_n)=0$ whenever $v_i=v_j$, then $f$ is called an *alternating multilinear map*.
:::

A multilinear map $f:V\times\cdots\times V\rightarrow W$ as above is said to be *antisymmetric* if

$$f(v_1,\ldots, v_i, \ldots, v_j,\ldots, v_n)=-f(v_1,\ldots, v_j,\ldots, v_i,\ldots, v_n)$$

for any $v_1,\ldots, v_n$ and any $i\neq j$.

::: Proposition 3
An alternating multilinear map is antisymmetric.
:::
::: Proof
Let $f$ be alternating. Then for any $v_1,\ldots, v_n$ and any $i\neq j$, we have

$$f(v_1,\ldots, v_i+v_j,\ldots, v_i+v_j,\ldots, v_n)=0$$

where $v_i+v_j$ appears in the $i,j$-th components. By multilinearity, this equation becomes

$$\begin{aligned}0&=f(v_1,\ldots, v_i,\ldots, v_i,\ldots, v_n)+f(v_1,\ldots, v_i,\ldots, v_j,\ldots,v_n)\\&\phantom{==}+f(v_1,\ldots, v_j,\ldots, v_i,\ldots,v_n)+f(v_1,\ldots, v_j,\ldots, v_j,\ldots, v_n)\end{aligned}$$

and, again since $f$ is alternating, the first and last terms, in which $v_i, v_j$ respectively appear twice, are $0$. The desired conclusion follows.
:::

If $\mathbb{K}$ is $\mathbb{R}$ or $\mathbb{C}$, the converse of this proposition also holds. Indeed, if $f$ is antisymmetric, then for any $v_1,\ldots, v_n\in V$ with $v_i=v_j$, we have

$$\begin{aligned}f(v_1,\ldots,v_i,\ldots, v_j,\ldots, v_n)&=f(v_1,\ldots, v_j,\ldots,v_i,\ldots, v_n)\\&=-f(v_1,\ldots, v_i,\ldots, v_j,\ldots, v_n)\end{aligned}$$

so $2f(v_1,\ldots, v_n)=0$, and dividing both sides by $2$ gives $f(v_1,\ldots, v_n)=0$. (The first equality uses $v_i=v_j$, and the second uses the antisymmetry of $f$.)

Now suppose that $f$ is an alternating multilinear map in $n$ variables and that one of $v_1,\ldots, v_n$ is a linear combination of the other $n-1$ vectors. By multilinearity, $f(v_1,\ldots, v_n)$ is then a sum of terms in which some vector appears twice, so $f(v_1,\ldots, v_n)=0$ because $f$ is alternating.

We are now ready to define the determinant.

::: Definition 4
An alternating multilinear map $D:(\mathbb{K}^n)^n\rightarrow \mathbb{K}$ satisfying $D(e_1,\ldots, e_n)=1$ is called the *determinant*.
:::

We have written $D$ instead of $\det$ because we have not yet shown that the determinant exists or that it is unique. We prove both in the next post, where we also introduce the computation of the determinant, and from then on we use the standard notation $\det$.

## Area and Volume

The area of a parallelogram is the length of its base multiplied by its height. Similarly, the volume of a parallelepiped is the area of its base multiplied by its height, and it is not difficult to generalize this to higher dimensions. For convenience, we also use the word volume for the *hypervolume* of figures in four or more dimensions.

These definitions, too, are merely one way of computing the areas of such figures. It is the correct definition of area and volume that gives the determinant its geometric meaning.

Let $n$ linearly independent vectors in $n$-dimensional space be given. They span an $n$-dimensional parallelepiped. For example, when $n=3$, three vectors $v_1,v_2,v_3$ span a parallelepiped as follows.

{% diagram Math/Linear_Algebra/Determinant-1.svg width="16.09em" alt="parallelepiped" %}

For ease of exposition, we phrase everything below in terms of area in two dimensions, but it is not difficult to generalize all of it to $n$-dimensional space.

First, we must decide which parallelogram has unit area 1. There is of course considerable freedom here, but the most reasonable choice is the square of side length 1.

{% diagram Math/Linear_Algebra/Determinant-2.svg width="5.11em" alt="Square" %}

It is clear that, starting from this square, we can obtain all[^1] parallelograms by applying the following two rules.

1. Shear: fix one side of the parallelogram and translate the endpoint of the other side in the direction of the fixed side.
2. Scaling: fix one side and scale the length of the other side by a factor of $k>0$.

{% diagram Math/Linear_Algebra/Determinant-3.svg width="22em" alt="Transformation" %}

Therefore, to define the area of every parallelogram, it is enough to specify how the area changes when a parallelogram is transformed by rules 1 and 2. We declare that rule 1 leaves the area unchanged and that rule 2 multiplies it by $k$. With this definition, the area of every parallelogram agrees with the area we already know.[^2]

## Geometric Meaning of the Determinant

To give some geometric intuition for the determinant, we take $\mathbb{K}=\mathbb{R}$ in this section. Except that $D$ can be negative, we may view $D$ as an area function, and the sign of $D$ then represents *orientation*.

The first condition that $D$ must satisfy, namely that the area of the unit square is 1, comes from the condition $D(e_1,\ldots, e_n)=1$ in the definition of the determinant.

In the usual notion of area, multiplying the length of one side of a parallelogram by $-1$ still yields a positive area. However, if we regard the resulting figure as having the opposite orientation, we can also take its area to be negative. We can then check that $D$ preserves multiplication of the length of one side by an arbitrary scalar. Moreover, by considering shears, we see that $D$ also preserves the sum of two vectors along one side, as in the following figure.

{% diagram Math/Linear_Algebra/Determinant-4.svg width="12em" alt="Multilinearity" %}

Shears also show that, for a fixed side $v_n$, the value of $D$ does not change when we add to $v_n$ a linear combination of the $n-1$ vectors $v_1,\ldots, v_{n-1}$ forming the base. This means that $D(v_1,\ldots, v_n)=0$ whenever $v_n$ is a linear combination of $v_1,\ldots, v_{n-1}$, which is equivalent to $D$ being alternating.

We have not yet proved that the determinant is unique, but one can check that [Definition 4](#def4){: data-lid="8h1fc" } determines it completely, so we may think of the determinant as a signed volume. This picture also explains why the determinant is $0$ if and only if $A$ is not invertible: in $n$-dimensional space, a parallelepiped of dimension less than $n$ always has volume 0.

In the next post, we show that the determinant does exist and is unique. In doing so, we will also learn several ways to compute it.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.  

---

[^1]: Congruent parallelograms are treated as identical.
[^2]: Strictly speaking, we have not verified that area is well-defined. For example, there may be several ways to produce a given parallelogram from the unit square by rules 1 and 2, and we must check that they all give the same area. We leave this to intuition and move on.
