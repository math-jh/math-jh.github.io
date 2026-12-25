---
title: "Space of Linear Maps"
description: "We define the space of linear maps and prove the theorem on extension by linearity, which shows that a linear map is uniquely determined by its values on a basis. We also introduce the dual space."
excerpt: "Extension by linearity, Hom, and dual spaces"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/space_of_linear_maps
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-05

weight: 10
translated_at: 2026-05-31T23:00:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-15T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Extension by linearity

::: Theorem 1 (Extension by linearity)
Let $V$ be an arbitrary $\mathbb{K}$-vector space with basis $\mathcal{B}$. For any other $\mathbb{K}$-vector space $W$ and any *function* $g:\mathcal{B}\rightarrow W$, there exists a unique *linear map* $G:V\rightarrow W$ such that $g=G\circ\iota$.
:::

Here $\iota:\mathcal{B}\rightarrow V$ denotes the inclusion $\mathcal{B}\hookrightarrow V$.

::: Proof
For a given function $g$, it is clear that there can be at most one linear map $G$ satisfying the condition. Indeed, if $G':V\rightarrow W$ is another such linear map, then for any $v\in V$, writing

$$v=\sum_{x\in \mathcal{B}}v_xx$$

we have

$$\begin{aligned}(G-G')\left(\sum_{x\in \mathcal{B}}v_xx\right)&=\sum_{x\in\mathcal{B}}v_x(G-G')(x)=\sum_{x\in\mathcal{B}}v_x(G-G')(\iota(x))\\&=\sum_{x\in\mathcal{B}}v_x(G\circ \iota-G'\circ\iota)(x)=\sum_{x\in\mathcal{B}}v_x(g-g)(x)=0\end{aligned}$$

It remains to construct $G$. For any $v=\sum_{x\in\mathcal{B}}v_xx$, the natural choice is of course to *define*

$$G(v)=\sum_{x\in\mathcal{B}} v_xg(x)$$

By [§Basis of a Vector Space, ⁋Proposition 6](/en/math/linear_algebra/basis#prop6){: data-lid="7rkvp" }, there is only one way to write $v$ as a linear combination of elements of $\mathcal{B}$, so $G$ is well-defined. Moreover, for $v=\sum_{x\in\mathcal{B}}v_xx$, $w=\sum_{x\in\mathcal{B}}w_xx$, and $\alpha\in\mathbb{K}$, we have $v+\alpha w=\sum_{x\in\mathcal{B}}(v_x+\alpha w_x)x$, so $G(v+\alpha w)=\sum_{x\in\mathcal{B}}(v_x+\alpha w_x)g(x)=G(v)+\alpha G(w)$, and therefore $G$ is a linear map.
:::

That is, we can always find $G:V\rightarrow W$ making the following diagram commute.

{% diagram Math/Linear_Algebra/Space_of_Linear_Maps-1.svg width="5.99em" alt="extend_by_linearity" %}

Conversely, any linear map $G:V\rightarrow W$ can be restricted to $\mathcal{B}$ to give a function $g=G\circ\iota$, and by the uniqueness part of the theorem above, $G$ is the only linear map satisfying this equation. Thus there is a bijection between the following two sets.

$$\{\text{functions from $\mathcal{B}$ to $W$}\}\leftrightarrow\{\text{linear maps from $V$ to $W$}\}$$

In other words, a linear map $L$ from $V$ to $W$ is completely determined by how it acts on the basis $\mathcal{B}$. If $V$ is finite-dimensional, this means that $L$ is determined by its values at only *finitely many* elements.

In particular, assume that the codomain $W$ is also a finite-dimensional $\mathbb{K}$-vector space, and fix a basis $\mathcal{B}=\{x_1,\ldots, x_n\}$ of $V$ and a basis $\mathcal{C}=\{y_1,\ldots,y_m\}$ of $W$. By the argument above, a linear map $L$ from $V$ to $W$ is completely determined by the $n$ vectors

$$L(x_1),L(x_2),\ldots, L(x_n)$$

of $W$, and these can in turn be expressed as linear combinations of elements of $\mathcal{C}$

$$\begin{aligned}L(x_1)&=\alpha_{11}y_1+\alpha_{21}y_2+\cdots+\alpha_{m1}y_m\\L(x_2)&=\alpha_{12}y_1+\alpha_{22}y_2+\cdots+\alpha_{m2}y_m\\&\phantom{a}\vdots\\L(x_n)&=\alpha_{1n}y_1+\alpha_{2n}y_2+\cdots+\alpha_{mn}y_m\end{aligned}\tag{1}$$

The value of $L$ at an arbitrary element of $V$ can then be written as a linear combination of the basis $\mathcal{C}$, using the scalars $\alpha_{ji}$ and the scalars $v_1,\ldots, v_n$ appearing in the coordinate representation $v=\sum_{i=1}^n v_ix_i$. Indeed, we have

$$\begin{aligned}L(v_1x_1)&=\alpha_{11}v_1y_1+\alpha_{21}v_1y_2+\cdots+\alpha_{m1}v_1y_m\\L(v_2x_2)&=\alpha_{12}v_2y_1+\alpha_{22}v_2y_2+\cdots+\alpha_{m2}v_2y_m\\&\phantom{a}\vdots\\L(v_nx_n)&=\alpha_{1n}v_ny_1+\alpha_{2n}v_ny_2+\cdots+\alpha_{mn}v_ny_m\end{aligned}$$

Adding these equations, the left-hand side becomes

$$L(v_1x_1)+L(v_2x_2)+\cdots+L(v_nx_n)=L(v_1x_1+v_2x_2+\cdots+v_nx_n)=L(v)$$

and the right-hand side becomes

$$(\alpha_{11}v_1+\alpha_{12}v_2+\cdots+\alpha_{1n}v_n)y_1+(\alpha_{21}v_1+\alpha_{22}v_2+\cdots+\alpha_{2n}v_n)y_2+\cdots+(\alpha_{m1}v_1+\alpha_{m2}v_2+\cdots+\alpha_{mn}v_n)y_m$$

Therefore $L$ can be viewed as the map

$$v=\sum_{i=1}^n v_ix_i\quad\mapsto\quad \sum_{j=1}^m\left(\sum_{i=1}^n\alpha_{ji}v_i\right)y_j=L(v)$$

Using the theorem above, we can prove the following analogue of [\[Set Theory\] §Retraction and Section, ⁋Proposition 1](/en/math/set_theory/retraction_and_section#prop1){: data-lid="7jn0o" }.

::: Corollary 2
Let $V,W$ be two finite-dimensional $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map.

1. If $L$ is injective, then there exists a linear map $R:W\rightarrow V$ such that $R\circ L=\id_V$.
2. If $L$ is surjective, then there exists a linear map $S:W\rightarrow V$ such that $L\circ S=\id_W$.
:::
::: Proof
1. First suppose $L$ is injective, and choose a basis $x_1,\ldots,x_n$ of $V$. Then $L(x_1),\ldots, L(x_n)$ are linearly independent, so by [§Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="q0iky" } there is a basis $\mathcal{B}$ of $W$ containing them. Define a function $r:\mathcal{B}\rightarrow V$ by
    
    $$r(v)=\begin{cases}x_i&\text{if $v=L(x_i)$}\\0&\text{otherwise}\end{cases}$$

    and let $R$ be the linear map obtained by applying [Theorem 1](#thm1){: data-lid="a3qxb" } to it. Then $(R\circ L)(x_i)=x_i$ for every element $x_i$ of the basis $\{x_1,\ldots,x_n\}$ of $V$, and hence $R\circ L=\id_V$ by the uniqueness part of Theorem 1.

2. Suppose $L$ is surjective, and choose a basis $x_1,\ldots,x_n$ of $V$. Then $L(x_1),\ldots, L(x_n)$ span $W$, so by [§Dimension of Vector Spaces, ⁋Proposition 6](/en/math/linear_algebra/dimension#prop6){: data-lid="5ghj2" } some of these vectors form a basis $\mathcal{B}$ of $W$. Without loss of generality, let $\mathcal{B}=\{L(x_1),\ldots, L(x_m)\}$ ($m\leq n$). Define a function $s:\mathcal{B}\rightarrow V$ by
    
    $$s(v)=x_k\qquad v=L(x_k)$$

    and let $S$ be the linear map obtained by applying [Theorem 1](#thm1){: data-lid="jlj1s" } to it. Then $(L\circ S)(L(x_k))=L(x_k)$ for every element $L(x_k)$ of the basis $\mathcal{B}$ of $W$, so again $L\circ S=\id_W$ by the uniqueness part of Theorem 1.
:::

## Space of Linear Maps

::: Lemma 3
Let $V$ and $W$ be two $\mathbb{K}$-vector spaces. If $L,L_1,L_2$ are linear maps from $V$ to $W$ and $\alpha\in\mathbb{K}$, then

$$L_1+L_2:v\mapsto L_1(v)+L_2(v),\qquad \alpha L:v\mapsto \alpha L(v)$$

are also linear.
:::
::: Proof
Let $v, v_1,v_2\in V$ and $\alpha\in\mathbb{K}$. Then

$$\begin{aligned}
        (L_1+L_2)(v_1+v_2)&=L_1(v_1+v_2)+L_2(v_1+v_2)\\
        &=L_1(v_1)+L_1(v_2)+L_2(v_1)+L_2(v_2)\\
        &=L_1(v_1)+L_2(v_1)+L_1(v_2)+L_2(v_2)\\
        &=(L_1+L_2)(v_1)+(L_1+L_2)(v_2)
    \end{aligned}$$

and

$$\begin{aligned}
        (L_1+L_2)(\alpha v)&=L_1(\alpha v)+L_2(\alpha v)=\alpha L_1(v)+\alpha L_2(v)\\
        &=\alpha(L_1(v)+L_2(v))\\
        &=\alpha (L_1+L_2)(v).
    \end{aligned}$$
    
so $L_1+L_2$ is a linear map. Also, for any $\beta\in\mathbb{K}$, we have $(\alpha L)(v_1+v_2)=\alpha L(v_1+v_2)=\alpha L(v_1)+\alpha L(v_2)=(\alpha L)(v_1)+(\alpha L)(v_2)$ and $(\alpha L)(\beta v)=\alpha L(\beta v)=\alpha\beta L(v)=\beta(\alpha L)(v)$, so $\alpha L$ is also a linear map.
:::

We can therefore make the following definition.

::: Definition 4
Let $V,W$ be two $\mathbb{K}$-vector spaces. The set of linear maps from $V$ to $W$, equipped with the operations of [Lemma 3](#lem3){: data-lid="sg0kl" }, is a $\mathbb{K}$-vector space, which we denote by $\Hom_\mathbb{K}(V,W)$, or by $\Hom(V,W)$ when the field $\mathbb{K}$ is clear from context.

In particular, when $W=\mathbb{K}$, we call $\Hom(V,\mathbb{K})$ the *dual space* of $V$ and denote it by $V^\ast$. The elements of $V^\ast$ are called *linear functionals*.
:::

The zero vector of $\Hom(V,W)$ is the function $0$ sending every element to 0. ([§Linear Maps, ⁋Example 10](/en/math/linear_algebra/linear_map#ex10){: data-lid="a7fkx" }) For convenience, we call it the zero function.

Suppose both spaces $V,W$ are finite-dimensional, and let $\mathcal{B}=\{x_1,\ldots, x_n\}$ and $\mathcal{C}=\{y_1,\ldots, y_m\}$ be bases of $V,W$, respectively. Consider the $mn$ functions from $\mathcal{B}$ to $W$ given by

$$f_i^j(x)=\begin{cases}y_j&\text{if $x=x_i$}\\0&\text{otherwise}\end{cases}$$

That is, $f_i^j$ sends *only* $x_i$ to $y_j$ and everything else to 0. By [Theorem 1](#thm1){: data-lid="bbbep" }, there exists a unique linear map $B_i^j$ such that $f_i^j=B_i^j\circ\iota$.

::: Proposition 5
Let $V,W$ be two finite-dimensional $\mathbb{K}$-vector spaces with bases $\{x_1,\ldots,x_n\}$ and $\{y_1,\ldots,y_m\}$, respectively. Then $\Hom(V,W)$ is an $mn$-dimensional vector space, and the $mn$ linear maps $B_i^j$ above form a basis of $\Hom(V,W)$.
:::
::: Proof
It suffices to prove the claim about the basis.

First, the $B_i^j$ are linearly independent. Suppose that scalars $\alpha_{11},\ldots,\alpha_{mn}$ satisfy

$$\alpha_{11}B_1^1+\alpha_{12}B_2^1+\cdots+\alpha_{mn}B_n^m=0$$

That is, both sides are the zero function from $V$ to $W$, and therefore for any $v\in V$ we have

$$\alpha_{11}B_1^1(v)+\alpha_{12}B_2^1(v)+\cdots+\alpha_{mn}B_n^m(v)=0$$

In particular, this holds for $v=x_1,\ldots, x_n$, which gives

$$\alpha_{11}B_1^1(x_k)+\alpha_{12}B_2^1(x_k)+\cdots+\alpha_{mn}B_n^m(x_k)=0$$

But by the definition of $B_i^j$, the value $B_i^j(x_k)$ is $y_j$ when $i=k$ and zero otherwise, so the equation above becomes

$$\alpha_{1k}y_1+\alpha_{2k}y_2+\cdots+\alpha_{mk}y_m=0$$

Since $y_1,\ldots,y_m$ are linearly independent, $\alpha_{1k},\ldots,\alpha_{mk}$ are all $0$. As $k$ was arbitrary, $\alpha_{11},\ldots,\alpha_{mn}$ are all 0, and hence the $B_i^j$ are linearly independent.

The $B_i^j$ also span $\Hom(V,W)$. Let $L\in\Hom(V,W)$. Then there exist scalars $\alpha_{11},\ldots,\alpha_{mn}$ satisfying equation (1) above. The function $L'$ defined by

$$L'(v)=\sum_{i,j}\alpha_{ji}B_i^j(v)$$

is a linear map, and substituting $v=x_k$ gives

$$L'(x_k)=\sum_{i,j}\alpha_{ji}B_i^j(x_k)=\sum_{j=1}^m\alpha_{jk}B_k^j(x_k)=\sum_{j=1}^m\alpha_{jk}y_j=L(x_k)$$

By the uniqueness part of [Theorem 1](#thm1){: data-lid="nfvf9" }, it follows that $L'=L$.
:::

---

**References**

**[Lee]** 이인석, *선형대수와 군*, 서울대학교 출판문화원, 2005.

---
