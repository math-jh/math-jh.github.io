---
title: "Vector Spaces"
description: "We define vector spaces, which generalize coordinate space, as abelian groups equipped with scalar multiplication. We collect their basic properties and notational conventions, and prove additional properties that come from scalar multiplication."
excerpt: "Definition, basic properties, and examples of vector spaces"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/vector_spaces
sidebar: 
    nav: "linear_algebra-en"


date: 2022-07-28

weight: 2
translated_at: 2026-08-27T23:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-16T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
As mentioned at the beginning of the previous post, the spaces studied in linear algebra are *vector spaces*, which generalize the coordinate space we learn about in high school. It was in preparation for this that we defined abelian groups and fields there.

Many linear algebra textbooks avoid these definitions and consider only $\mathbb{R}$-vector spaces or $\mathbb{C}$-vector spaces, but the general case is no more complicated, so there is no need to restrict our attention to these special cases.

## Definition of a Vector Space

::: Definition 1
Let $\mathbb{K}$ be a field and $V$ an abelian group. We say that $V$ is a *vector space over $\mathbb{K}$*, or simply a *$\mathbb{K}$-vector space*, if it is equipped with an additional operation (*scalar multiplication*) $\cdot:\mathbb{K}\times V\rightarrow V$ satisfying all of the following.

1. $\alpha\cdot(\beta\cdot u)=(\alpha\beta)\cdot u$ for all $\alpha,\beta\in\mathbb{K}$ and all $u\in V$.
2. $\alpha\cdot(u+_{\tiny V}v)=(\alpha\cdot u)+_{\tiny V}(\alpha\cdot v)$ for all $\alpha\in\mathbb{K}$ and all $u,v\in V$.
3. $(\alpha+_{\tiny \mathbb{K}}\beta)\cdot u=(\alpha\cdot u)+_{\tiny V}(\beta\cdot u)$ for all $\alpha,\beta\in\mathbb{K}$ and all $u\in V$.
4. $1\cdot u=u$ for all $u\in V$, where $1\in\mathbb{K}$ is the multiplicative identity of $\mathbb{K}$.

In this case, the elements of $V$ are called *vectors*.
:::

To avoid confusion, from now on we follow the definition above in writing elements of the field $\mathbb{K}$ as $\alpha,\beta,\ldots$ and elements of a $\mathbb{K}$-vector space as $u,v,\ldots$. The definition also distinguished between $+_{\tiny V}$ and $+_{\tiny \mathbb{K}}$, but with this convention it is always clear whether the elements on either side of a $+$ lie in $\mathbb{K}$ or in $V$, so we can write both simply as $+$ without confusion.

Likewise, we will write scalar multiplication as $\alpha u$ rather than $\alpha\cdot u$. The only concern is that $\alpha\beta u$ could mean either $(\alpha\beta)u$ or $\alpha(\beta u)$, but by the first condition of the definition above the two are equal, so this ambiguity is harmless.

A vector space is an abelian group $V$ with the additional structure of $\mathbb{K}$-scalar multiplication. Therefore, $V$ has all the properties of an abelian group. ([§Abelian Groups and Fields, ⁋Proposition 2](/en/math/linear_algebra/fields#prop2){: data-lid="ope03" } and [§Abelian Groups and Fields, ⁋Corollary 3](/en/math/linear_algebra/fields#cor3){: data-lid="gjx11" })

The following are additional properties that come from the $\mathbb{K}$-scalar multiplication.

::: Proposition 2
Let $V$ be a $\mathbb{K}$-vector space. Then

1. $\alpha0=0$ for every $\alpha\in\mathbb{K}$, and
2. $0v=0$ for every $v\in V$.

Conversely, if $\alpha v=0$, then $\alpha=0$ or $v=0$.
:::
::: Proof
The first two claims are proved in the same way as [§Abelian Groups and Fields, ⁋Proposition 6](/en/math/linear_algebra/fields#prop6){: data-lid="yyqns" }. For example, since

$$\alpha0+\alpha0=\alpha(0+0)=\alpha0$$

we have $\alpha0=0$, and similarly, since

$$0v+0v=(0+0)v=0v$$

we have $0v=0$. Finally, suppose that $\alpha v=0$ and $\alpha\neq 0$. Then there exists $\alpha^{-1}\in\mathbb{K}$ such that $\alpha\alpha^{-1}=1$, and therefore

$$v=1v=(\alpha^{-1}\alpha)v=\alpha^{-1}(\alpha v)=\alpha^{-1}0=0$$

so $v=0$, which proves the proposition.
:::

In the proposition above, every $0$ in part 1 and the $0$ on the right-hand side of part 2 are elements of $V$, while the $0$ on the left-hand side of part 2 is an element of $\mathbb{K}$. Strictly speaking, we should distinguish these as well, writing $0_{\tiny V}$ and $0_{\tiny \mathbb{K}}$, but the context makes it clear which is meant, so we write them all simply as $0$.

::: Corollary 3
For every element $v$ of a $\mathbb{K}$-vector space $V$, we have $(-1)v=-v$.
:::
::: Proof
This is immediate from the identity

$$(-1)v+v=(-1)v+1v=((-1)+1)v=0v=0$$

together with the uniqueness of additive inverses in $V$.
:::

## Examples of Vector Spaces

Let us now look at a few examples of vector spaces.

::: Example 4
The simplest example of a vector space is $\{0\}$. There is only one way to define addition on this set (namely $0+0=0$), and it makes the set an abelian group. Moreover, for any field $\mathbb{K}$ there is only one way to define scalar multiplication on this set (namely $\alpha 0=0$), and this makes $\{0\}$ a $\mathbb{K}$-vector space. It is called the *trivial space*.

A slightly less trivial example is a field itself: every field $\mathbb{K}$ is a $\mathbb{K}$-vector space. Since $\mathbb{K}$ is a field, it is clearly an abelian group under addition, so it remains only to define scalar multiplication, and for this we simply take the multiplication $\mathbb{K}\times \mathbb{K}\rightarrow \mathbb{K}$ of $\mathbb{K}$. One can check that this satisfies all the conditions of [Definition 1](#def1){: data-lid="58x64" }, and therefore $\mathbb{K}$ is a $\mathbb{K}$-vector space in its own right.

More generally, let $\mathbb{K}$ be a field, and let $\mathbb{K}'$ be another field which contains $\mathbb{K}$ as a subset and whose operations, restricted to $\mathbb{K}$, agree with those of $\mathbb{K}$. (Such a $\mathbb{K}'$ is called an *extension* of $\mathbb{K}$.) Then $\mathbb{K}'$ is a $\mathbb{K}$-vector space. As before, $\mathbb{K}'$ is an abelian group under addition because it is a field, and to multiply by a scalar $\alpha\in\mathbb{K}$, we regard $\alpha$ as an element of $\mathbb{K}'$ and use the multiplication of $\mathbb{K}'$. For example, $\mathbb{C}$ is an $\mathbb{R}$-vector space, and $\mathbb{R}$ is a $\mathbb{Q}$-vector space.
:::

::: Example 5
Let $\mathbb{K}$ be a field. *Euclidean $n$-space* is the $\mathbb{K}$-vector space consisting of the $n$-tuples

$$\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix},\qquad a_i\in\mathbb{K}\text{ for all $i$}$$

with addition and scalar multiplication defined respectively by

$$\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix}+\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}=\begin{pmatrix}a_1+b_1\\a_2+b_2\\\vdots\\a_n+b_n\end{pmatrix},\qquad \alpha\begin{pmatrix}a_1\\a_2\\\vdots\\a_n\end{pmatrix}=\begin{pmatrix}\alpha a_1\\\alpha a_2\\\vdots\\\alpha a_n\end{pmatrix}$$

We write this vector space as $\mathbb{K}^n$. When $\mathbb{K}=\mathbb{R}$ and $n=2,3$, this definition recovers the familiar coordinate plane and coordinate space.
:::

Euclidean space is an object we will encounter especially often. In the example above, we wrote its elements as columns rather than as ordered tuples $(a_1, a_2, \ldots, a_n)$, a choice closely related to the fundamental theorem of linear algebra.

But however good the reason, it would be foolish to insist on the notation $\begin{pmatrix}a_1\\a_2\\ \vdots\\a_n\end{pmatrix}$ in running text. There we will instead write $(a_1\quad a_2\quad\cdots\quad a_n)^t$ or, following the high school convention, $(a_1,a_2,\ldots, a_n)$.

The two vector spaces above are fairly concrete. As the next example shows, in general a vector space need not be something we can visualize like the coordinate plane or coordinate space.

::: Example 6
Let $I$ be an interval, and consider the collection $\Fun(I,\mathbb{R})$ of functions from $I$ to $\mathbb{R}$. If we define addition and scalar multiplication on this set by the formulas

$$f+g:t\mapsto f(t)+g(t),\qquad \alpha f:t\mapsto \alpha f(t)$$

we can check that $\Fun(I,\mathbb{R})$ becomes a vector space. That is, $f+g$ is the function sending each $t\in I$ to $f(t)+g(t)$, and $\alpha f$ is the function sending each $t\in I$ to $\alpha f(t)$.

Moreover, various subsets of $\Fun(I,\mathbb{R})$ are also $\mathbb{R}$-vector spaces. For example, the collection $C(I)$ of continuous functions from $I$ to $\mathbb{R}$ is an $\mathbb{R}$-vector space, and more generally, so is the collection $C^k(I)$ of functions whose $k$-th derivative is continuous.
:::

If we think of $\Fun(I,\mathbb{R})$ as the product set $\mathbb{R}^I$, then [Example 6](#ex6){: data-lid="jthiz" } can also be viewed as a natural generalization of [Example 5](#ex5){: data-lid="7wfwt" }. ([\[Set Theory\] §Product of Sets, ⁋Definition 1](/en/math/set_theory/product_of_sets#def1){: data-lid="aznt1" })

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
