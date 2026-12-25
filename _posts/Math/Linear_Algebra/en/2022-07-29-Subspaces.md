---
title: "Subspaces"
description: "We define when a subset of a vector space is a subspace, and show that it is enough to check closure under addition and scalar multiplication. We also introduce linear combinations."
excerpt: "Subspaces of vector spaces and linear combinations of vectors"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/subspaces
sidebar: 
    nav: "linear_algebra-en"


date: 2022-07-29

weight: 3
translated_at: 2026-08-27T23:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-15T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Subspaces

As seen in [§Vector Spaces, ⁋Example 6](/en/math/linear_algebra/vector_spaces#ex6){: data-lid="ym3ga" }, a subset of a vector space often forms a vector space in its own right. We give such subsets a name.

::: Definition 1
Let $V$ be a $\mathbb{K}$-vector space. A subset $W$ of $V$ is called a *subspace* of $V$ if the addition and scalar multiplication on $V$, restricted to $W$, make $W$ a $\mathbb{K}$-vector space. We write this as $W\leq V$.
:::

By definition, $C^k(I)$ is a subspace of $C(I)$, and $C(I)$ is a subspace of $\Fun(I,\mathbb{R})$.

To check directly from the definition whether a subset $W$ of $V$ is a subspace, we would have to verify that $W$ is an abelian group under addition, that scalar multiplication satisfies all the conditions of [§Vector Spaces, ⁋Definition 1](/en/math/linear_algebra/vector_spaces#def1){: data-lid="uthr5" }, and so on. However, since the addition and scalar multiplication on $W$ are inherited from $V$, some of these properties need not be checked.

For example, there is no need to check whether

$$w_1+w_2=w_2+w_1$$

for arbitrary $w_1,w_2\in W$. The elements $w_1,w_2$ of $W$ are in the first place elements of $V$, and the addition $+$ on $W$ is just the restriction of the addition on $V$. The properties we do need to check are therefore the following.

1. We must check separately whether $W$ is closed under addition.
2. Similarly, we must check whether $W$ contains the additive identity and additive inverses. Of course $V$ contains $0$ and $-w$, but there is no guarantee that they belong to $W$.
3. Finally, we must check whether $\alpha w\in W$ for every scalar $\alpha\in\mathbb{K}$ and every $w\in W$.

This list can be shortened a little further. As long as $W$ is closed under scalar multiplication, [§Vector Spaces, ⁋Proposition 2](/en/math/linear_algebra/vector_spaces#prop2){: data-lid="aa3m1" } and [§Vector Spaces, ⁋Corollary 3](/en/math/linear_algebra/vector_spaces#cor3){: data-lid="rbr3o" } allow us to omit the second condition entirely. Indeed, closure under scalar multiplication gives $0w\in W$ and $(-1)w\in W$, and these are $0$ and $-w$, respectively. We have thus proved the following proposition.

::: Proposition 2
Let $V$ be a $\mathbb{K}$-vector space. A nonempty subset $W$ of $V$ is a subspace of $V$ if and only if $W$ is closed under addition and scalar multiplication.
:::

However, the easiest way to show that $W$ is nonempty is usually to show that $0\in W$, so in practice this proposition is not much more convenient than the three conditions above.

## Linear Combinations

Let $V$ be a $\mathbb{K}$-vector space and $W$ a subspace of $V$. Since the sum of any two elements of $W$ is again in $W$, by induction so is any *finite* sum of elements of $W$. More generally, the following holds.

::: Proposition 3
Let $V$ be a $\mathbb{K}$-vector space and let $W$ be a subspace of $V$. For elements $w_1,\ldots, w_n$ of $W$ and scalars $\alpha_1,\ldots,\alpha_n$, the finite sum

$$\sum_{i=1}^n\alpha_i w_i=\alpha_1w_1+\alpha_2w_2+\cdots+\alpha_nw_n\tag{1}$$

is an element of $W$.
:::
::: Proof
We proceed by induction. If $n=1$, then $\alpha_1w_1\in W$ by [Proposition 2](#prop2){: data-lid="1oltp" }. If $n=2$, then both $\alpha_1w_1$ and $\alpha_2w_2$ are elements of $W$ by [Proposition 2](#prop2){: data-lid="0wir2" }, and hence so is their sum $\alpha_1w_1+\alpha_2w_2$.

For general $n$, since addition on $W$ is associative, we have

$$\alpha_1w_1+\alpha_2w_2+\cdots+\alpha_nw_n=(\alpha_1w_1+\cdots+\alpha_{n-1}w_{n-1})+\alpha_nw_n$$

By the inductive hypothesis, both $\alpha_1w_1+\cdots+\alpha_{n-1}w_{n-1}$ and $\alpha_nw_n$ are elements of $W$, and therefore so is their sum $\sum_{i=1}^n\alpha_iw_i$.
:::

Vectors of the form (1) in the proposition above have the following name.

::: Definition 4
Let $V$ be a $\mathbb{K}$-vector space. A *linear combination* of elements $v_1,\ldots, v_n$ of $V$ is a vector of the form

$$\alpha_1v_1+\cdots+\alpha_nv_n$$
:::

More generally, a linear combination of infinitely many elements $(v_i)_{i\in I}$ of $V$ is defined to be a vector of the form

$$\sum_{i\in I}\alpha_iv_i\qquad\text{$\alpha_i=0$ for all but finitely many $i$}$$

For example, if we regard $\mathbb{R}$ as a $\mathbb{Q}$-vector space as in [§Vector Spaces, ⁋Example 4](/en/math/linear_algebra/vector_spaces#ex4){: data-lid="z6tsd" }, then $\sqrt{2}-1=0.4142\ldots$ is *not* a linear combination of the vectors

$$0.1,\quad 0.01,\quad0.001,\quad\cdots$$

The decimal expansion lets us write $\sqrt{2}-1=4\cdot0.1+1\cdot0.01+4\cdot0.001+\cdots$ as an infinite sum, but infinitely many of its coefficients are nonzero, so it is not a linear combination in the sense defined above. Moreover, since all the vectors listed are rational, any finite linear combination of them is also rational, so there is no way to express the irrational number $\sqrt{2}-1$ as a linear combination of them. In a similar vein, consider the following example.

::: Example 5
Define $\mathbb{K}[\x]$ to be

> the set of polynomials in $\x$ with coefficients in $\mathbb{K}$.

That is, each element of $\mathbb{K}[\x]$ is of the form

$$p(\x)=\alpha_n\x^n+\alpha_{n-1}\x^{n-1}+\cdots+\alpha_1\x+\alpha_0$$

for some natural number $n$ and $\alpha_i\in\mathbb{K}$. If $\alpha_n\neq0$, we call $n$ the *degree* of $p(\x)$, and in this case $\alpha_n\x^n$ is called the *leading term*. The degree of the zero polynomial $0$ is either left undefined or formally regarded as $-\infty$; accordingly, when we speak of polynomials of degree at most $n$, we include $0$ as well. A polynomial whose leading coefficient is 1 is called a *monic polynomial*. Now let

$$q(\x)=\beta_m\x^m+\beta_{m-1}\x^{m-1}+\cdots+\beta_1\x+\beta_0$$

be another element of $\mathbb{K}[\x]$. The sum of the two is defined, if $m>n$, by

$$\sum_{i=0}^n\alpha_i\x^i+\sum_{i=0}^m\beta_i\x^i=\sum_{i=0}^m \gamma_i\x^i,\qquad \gamma_i=\begin{cases}\alpha_i+\beta_i&\text{if $0\leq i\leq n$}\\ \beta_i&\text{if $n < i\leq m$}\end{cases}$$

and otherwise by

$$\sum_{i=0}^n\alpha_i\x^i+\sum_{i=0}^m\beta_i\x^i=\sum_{i=0}^n \gamma_i'\x^i,\qquad \gamma_i'=\begin{cases}\alpha_i+\beta_i&\text{if $0\leq i\leq m$}\\ \alpha_i&\text{if $m < i\leq n$}\end{cases}$$

and multiplication by a scalar $\gamma\in\mathbb{K}$ is defined by

$$\gamma p(\x)=\gamma\alpha_n\x^n+\gamma\alpha_{n-1}\x^{n-1}+\cdots+\gamma\alpha_1\x+\gamma\alpha_0$$

It is not difficult to verify that these definitions make $\mathbb{K}[\x]$ a $\mathbb{K}$-vector space.

We can then check that the set $$\mathbb{K}[\x]_\text{degree\scriptsize$\leq n$}$$ of polynomials of degree at most $n$ is a subspace of $\mathbb{K}[\x]$. On the other hand, the set of polynomials of degree *exactly* $n$ does not contain $0$ and is therefore not a subspace. If $n\geq1$, adding $0$ to this set does not help: as the sum of $\x^n$ and $1-\x^n$ shows, it is still not closed under addition.
:::

::: Example 6
This time, let $\mathbb{K}[[\x]]$ be

> the set of *formal power series* in $\x$ with coefficients in $\mathbb{K}$.

If we define addition and scalar multiplication in the same way as in [Example 5](#ex5){: data-lid="jtau8" } above, then $\mathbb{K}[[\x]]$ likewise becomes a $\mathbb{K}$-vector space.
:::

By definition, $\mathbb{K}[\x]$ is a subspace of $\mathbb{K}[[\x]]$. Also, every element of $\mathbb{K}[\x]$ can be expressed as a linear combination of vectors in the set $\{1,\x,\x^2,\ldots\}$, but some elements of $\mathbb{K}[[\x]]$ cannot.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
