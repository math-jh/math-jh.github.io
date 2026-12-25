---
title: "Isomorphisms"
description: "We define isomorphisms of vector spaces, the bijective linear maps that preserve their structure. We show that their inverses are also linear, and that being isomorphic is an equivalence relation."
excerpt: "Isomorphisms of vector spaces and the rank-nullity theorem"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/isomorphic_vector_spaces
sidebar: 
    nav: "linear_algebra-en"


date: 2022-08-02

weight: 7
translated_at: 2026-05-31T22:30:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-15T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In mathematics, once we have defined some class of objects, we usually go on to classify them by grouping together those that are *the same*. For example, in set theory, two sets $A,B$ of the same size are regarded as the same, which by definition means that there exists a bijection between $A$ and $B$.

Of course, we cannot simply carry this over to vector spaces. If we regarded two vector spaces as the same whenever they have the same size as sets, then by [\[Set Theory\] §Natural Numbers and Infinite Sets, ⁋Corollary 16](/en/math/set_theory/natural_numbers#cor16){: data-lid="t96ut" }, all finite-dimensional vector spaces over an infinite field $\mathbb{K}$ would have to be regarded as the same. In any case, functions in general do not preserve addition and scalar multiplication, so they are clearly unsuitable for dealing with vector spaces.

## Isomorphic Vector Spaces

We therefore make the following definition.

::: Definition 1
Let $V,W$ be two $\mathbb{K}$-vector spaces. A linear map $L:V\rightarrow W$ is called an *isomorphism* if there exists another linear map $L':W\rightarrow V$ such that $L\circ L'=\id_W$ and $L'\circ L=\id_V$. When there exists an isomorphism between $V$ and $W$, we say that $V,W$ are *isomorphic* and write $V\cong W$.
:::

By definition, any isomorphism is a bijection between the two sets $V,W$. By the following lemma, the converse also holds.

::: Lemma 2
Let $V$, $W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a bijective linear map. Then the inverse function $L^{-1}$ of $L$ exists and is linear.
:::
::: Proof
The existence of $L^{-1}$ is a result from set theory, and it satisfies $L\circ L^{-1}=\id_W$ and $L^{-1}\circ L=\id_V$.

Thus it suffices to show that $L^{-1}$ is linear. First, we must show that $L^{-1}(\alpha w)=\alpha L^{-1}(w)$ for any $\alpha\in\mathbb{K}$ and $w\in W$. Given $w\in W$, there exists a unique $v\in V$ such that $L(v)=w$, and then $L(\alpha v)=\alpha L(v)=\alpha w$. Hence

$$L^{-1}(\alpha w)=L^{-1}(L(\alpha v))=\alpha v=\alpha L^{-1}(w).$$

One shows similarly that $L^{-1}(w_1+w_2)=L^{-1}(w_1)+L^{-1}(w_2)$.
:::

The following proposition raises the same set-theoretic issue that we briefly mentioned after [\[Set Theory\] §Cardinals, ⁋Definition 1](/en/math/set_theory/cardinals#def1){: data-lid="n8s8x" }. Namely, it is not clear whether the collection of all $\mathbb{K}$-vector spaces is actually a set, but we will pass over this without further comment.

::: Proposition 3
The relation $\cong$ of [Definition 1](#def1){: data-lid="k8v3a" } is an equivalence relation.
:::
::: Proof
We must show that the relation $\cong$ is reflexive, symmetric, and transitive.

1. First, $V\cong V$ for any $\mathbb{K}$-vector space $V$, because $\id_V:V\rightarrow V$ is an isomorphism from $V$ to $V$.
2. By [Lemma 2](#lem2){: data-lid="asvhj" } above, $\cong$ is clearly symmetric.    
3. Finally, suppose $U\cong V$ and $V\cong W$. Then there exist isomorphisms $L_1:U\rightarrow V$ and $L_2: V\rightarrow W$, and we write $L_1'$, $L_2'$ for their respective inverses. The map $L_2\circ L_1:U\rightarrow W$ is linear as the composition of two linear maps, and it is an isomorphism because $(L_1'\circ L_2')\circ(L_2\circ L_1)=\id_U$ and $(L_2\circ L_1)\circ(L_1'\circ L_2')=\id_W$. Therefore $U\cong W$.
:::

Although this proposition may seem obvious, it gives us the less obvious part of the classification of finite-dimensional $\mathbb{K}$-vector spaces.

::: Corollary 4
Any two $n$-dimensional $\mathbb{K}$-vector spaces are isomorphic.
:::
::: Proof
[§Linear Maps, ⁋Example 14](/en/math/linear_algebra/linear_map#ex14){: data-lid="wroia" } shows that any $n$-dimensional $\mathbb{K}$-vector space $V$ satisfies $V\cong \mathbb{K}^n$. If $W$ is another $n$-dimensional $\mathbb{K}$-vector space, then $W\cong \mathbb{K}^n$ as well, and since $\cong$ is an equivalence relation, $V\cong W$.
:::

Of course, the converse also holds, so dimension is the only invariant that determines the structure of a finite-dimensional vector space.

::: Proposition 5
Let $V,W$ be two isomorphic $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ an isomorphism. If $\mathcal{B}$ is a basis of $V$, then $L(\mathcal{B})$ is also a basis of $W$.
:::
::: Proof
[§Linear Maps, ⁋Corollary 9](/en/math/linear_algebra/linear_map#cor9){: data-lid="yl7mg" }.
:::

## Rank-nullity theorem

For a linear map $L$, the spaces $\ker L$ and $\im L$ measure how far $L$ is from being injective and surjective, respectively. Since dimension is the only invariant that determines a vector space, as we saw above, it is enough to look at the dimensions of $\ker L$ and $\im L$ rather than at the spaces themselves.

::: Definition 6
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. Then 

1. $\dim\ker L$ is called the *nullity* of $L$, and is denoted by $\nullity L$.
2. $\dim\im L$ is called the *rank* of $L$, and is denoted by $\rank L$.
:::

The following two propositions hardly deserve numbers of their own.

1. $L$ is injective if and only if $\nullity L=0$.
2. If $W$ is finite-dimensional, then $L$ is surjective if and only if $\rank L=\dim W$.

Moreover, the following theorem holds.

::: Theorem 7 (Rank-nullity theorem)
Let $V,W$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow W$ a linear map. If $V$ is finite-dimensional, then we have 

$$\rank L+\nullity L=\dim V$$
:::
::: Proof
For convenience, write $\dim V=n$ and $\nullity L=k$. The following two cases are obvious.

1. If $n=k$, then $\ker L$ is a subspace of the same dimension as $V$, so $\ker L=V$. Therefore $L=0$ and $\im L=0$, so $\rank L=0$ and the theorem holds. 
2. Similarly, if $k=0$, then $\ker L=0$, so $L$ is injective. Restricting the codomain of $L$ from $W$ to $\im L$, we obtain a bijective linear map between $V$ and $\im L$, so $\dim V=\dim\im L=\rank L$.

It remains to treat the case $0 < k < n$. Let $\left\{x_1,x_2,\ldots,x_k\right\}$ be a basis of $\ker L$. Since this set is a linearly independent subset of $V$, we can extend it to a basis $\left\{x_1,x_2,\ldots,x_k,x_{k+1},\ldots,x_n\right\}$ of $V$. We show that the set $\left\{L(x_{k+1}),L(x_{k+2}),\ldots,L(x_n)\right\}$ is a basis of $\im L$.

First, this set is linearly independent. Suppose that 

$$\alpha_{k+1}L(x_{k+1})+\alpha_{k+2}L(x_{k+2})+\cdots+\alpha_nL(x_n)=0$$

Then $L(\sum_{i=k+1}^n \alpha_i x_i)=0$ by linearity, so $\sum_{i=k+1}^n\alpha_ix_i\in\ker L$. Hence there exist $\alpha_1$, $\alpha_2$, $\ldots$, $\alpha_k$ such that

$$\sum_{i=k+1}^n\alpha_ix_i=\alpha_1x_1+\alpha_2x_2+\cdots+\alpha_kx_k$$

or equivalently

$$\alpha_1x_1+\alpha_2x_2+\cdots+\alpha_kx_k-\alpha_{k+1}x_{k+1}-\cdots-\alpha_nx_n=0$$

Since $\left\{x_1,x_2,\ldots,x_k,x_{k+1},\ldots,x_n\right\}$ is linearly independent, we must have $\alpha_1=\alpha_2=\cdots=\alpha_n=0$, and in particular $\alpha_{k+1}=\alpha_{k+2}=\cdots=\alpha_n=0$.

This set also spans $\im L$. Let $w\in \im L$. Then there exists $v\in V$ such that $L(v)=w$, and writing $v=\sum_{i=1}^n \alpha_ix_i$, we have

$$w=L\left(\sum_{i=1}^n\alpha_ix_i\right)=L\left(\sum_{i=1}^k\alpha_ix_i\right)+L\left(\sum_{i=k+1}^n\alpha_i x_i\right)=\sum_{i=k+1}^n\alpha_i L(x_i)$$

Therefore $\rank L=\dim\im L=n-k=\dim V-\nullity L$, which proves the theorem.
:::

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
