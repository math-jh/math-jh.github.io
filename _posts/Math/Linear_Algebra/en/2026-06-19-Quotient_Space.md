---
title: "Quotient Spaces"
description: "We construct the quotient of a vector space by a subspace using cosets, check that its operations are well defined, and prove the dimension formula. We then discuss the natural projection, the universal property, and the first isomorphism theorem."
excerpt: "Quotients by subspaces, cosets, and the first isomorphism theorem"

categories: [Math / Linear Algebra]
permalink: /en/math/linear_algebra/quotient_space
sidebar: 
    nav: "linear_algebra-en"


date: 2026-06-19

weight: 8
translated_at: 2026-08-19T18:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-17T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we define the *quotient space* $V/W$ of a $\mathbb{K}$-vector space $V$ by a subspace $W$. Intuitively, this is the space obtained from $V$ by making all elements of $W$ equal to $0$. But we want what remains to still be a vector space, and simply declaring all elements of $W$ to be $0$ does not achieve this. 

## Cosets

The main problem, as pointed out above, is that if we merely set all elements of $W$ to $0$, there is no guarantee that what remains is a vector space. For instance, a vector space must be closed under its operations. Fix $0\neq w\in W$. Any element $v$ of $V$ can be written as $v=(v-w)+w$, so if $v$ and $v-w$ do not belong to $W$, then treating all elements of $W$ as $0$ gives

$$v-(v-w)=w=0$$

so that the difference of $v$ and $v-w$ becomes $0$ even though they are not equal.

This shows two things. First, to define $V/W$, it is not enough to set all elements of $W$ to $0$ and leave the remaining elements as they are. Second, and more importantly, this simple calculation also hints at how to construct $V/W$: if the difference of two vectors $v,v'$ lies in $W$, then we must treat them as the *same* element of $V/W$. 

::: Definition 1
Let $V$ be a $\mathbb{K}$-vector space and $W\leq V$ a subspace. For any $v\in V$, the set

$$v+W=\{v+w\mid w\in W\}$$

is called the *coset* of $W$ containing $v$.
:::

By definition, the coset $v+W$ is the set of all vectors whose difference from $v$ belongs to $W$, that is, of all vectors that we agreed above to treat as equal to $v$ in $V/W$. This is an example of an equivalence class in the sense of set theory ([\[Set Theory\] §Equivalence Relations, ⁋Definition 4](/en/math/set_theory/equivalence_relations#def4){: data-lid="vzbna" }), but all we need is the following fact, already suggested above, which decides whether two cosets are equal by looking at the difference of their representatives.

::: Lemma 2
Let $V$ be a $\mathbb{K}$-vector space and $W\leq V$ a subspace. For any two vectors $v,v'\in V$, we have

$$v+W=v'+W\iff v-v'\in W$$
:::
::: Proof
First, if $v-v'\in W$, then for any representative $v+w\in v+W$ we have $v+w=v'+\bigl((v-v')+w\bigr)\in v'+W$, and the reverse inclusion follows in the same way, so $v+W=v'+W$. 

Conversely, if $v+W=v'+W$, then $v=v+0\in v'+W$, so there exists $w\in W$ such that $v=v'+w$, and therefore $v-v'=w\in W$.
:::

In particular, $v+W=W$ if and only if $v\in W$, and from this we see that two distinct cosets are always disjoint.

## Definition of the Quotient Space

We now give the cosets a vector space structure. 

::: Definition 3
Let $V$ be a $\mathbb{K}$-vector space and $W\leq V$ a subspace. We denote the set of all cosets of $W$ by $V/W$ and call it the *quotient space* of $V$ by $W$. Addition and scalar multiplication on $V/W$ are defined respectively by

$$(v+W)+(v'+W)=(v+v')+W,\qquad \alpha(v+W)=(\alpha v)+W$$

The linear map $p: V\rightarrow V/W$ sending each $v\in V$ to $v+W$ is called the *natural projection*. 
:::

The definition above describes addition and scalar multiplication in terms of a vector $v$ representing the coset, so we must check that they do not depend on the choice of representative. That is, if $v+W=v_1+W$ and $v'+W=v_1'+W$, then we must have 

$$(v+v')+W=(v_1+v_1')+W,\qquad (\alpha v)+W=(\alpha v_1)+W$$

By assumption, $v-v_1\in W$ and $v'-v_1'\in W$. Since $W$ is closed under addition, we have

$$(v+v')-(v_1+v_1')=(v-v_1)+(v'-v_1')\in W$$

and since $W$ is closed under scalar multiplication, we have

$$(\alpha v)-(\alpha v_1)=\alpha(v-v_1)\in W$$

By [Lemma 2](#lem2){: data-lid="sig9k" }, these are precisely the equalities we wanted. Therefore, the two operations on $V/W$ are well defined.

{% diagram Math/Linear_Algebra/Quotient_Space-1.svg width="26.13em" alt="Coset addition is independent of the choice of representatives" %}

::: Proposition 4
Equipped with the operations of [Definition 3](#def3){: data-lid="5wsju" }, $V/W$ is a $\mathbb{K}$-vector space. Its additive identity is $0+W=W$, and the additive inverse of $v+W$ is $(-v)+W$.
:::
::: Proof
All the vector space axioms follow immediately from the fact that the operations on $V/W$ are induced on cosets by those on $V$. For example, the associativity of addition holds because

$$\bigl((v+W)+(v'+W)\bigr)+(v''+W)=\bigl((v+v')+v''\bigr)+W=\bigl(v+(v'+v'')\bigr)+W=(v+W)+\bigl((v'+W)+(v''+W)\bigr)$$

for any $v,v',v''\in V$, which is a direct consequence of the associativity of addition in $V$. Commutativity, distributivity, and the axioms for scalar multiplication are verified in the same way. Finally, for any $v\in V$, we have

$$(v+W)+(0+W)=(v+0)+W=v+W,\qquad (v+W)+((-v)+W)=(v-v)+W=0+W$$

so $0+W$ is the additive identity and $(-v)+W$ is the inverse of $v+W$.
:::

## Dimension of the Quotient Space

The only invariant of a vector space is its dimension. If $V$ is finite-dimensional, then the dimension of $V/W$ is determined immediately by the dimensions of $V$ and $W$.

::: Theorem 5
Let $V$ be a finite-dimensional $\mathbb{K}$-vector space and $W\leq V$ a subspace. Then

$$\dim(V/W)=\dim V-\dim W$$
:::
::: Proof
Let $\dim W=k$ and $\dim V=n$, and choose a basis $\{x_1,\ldots, x_k\}$ of $W$. Since this is a linearly independent subset of $V$, by [§Dimension of Vector Spaces, ⁋Proposition 5](/en/math/linear_algebra/dimension#prop5){: data-lid="68z3f" } we can extend it to a basis $\{x_1,\ldots, x_k, x_{k+1},\ldots, x_n\}$ of $V$. We show that the cosets

$$x_{k+1}+W,\quad\ldots,\quad x_n+W$$

form a basis of $V/W$.

First, they span $V/W$. Given $v\in V$, write $v=\sum_{i=1}^n\alpha_ix_i$. Then

$$v+W=\sum_{i=1}^n\alpha_i(x_i+W)=\sum_{i=k+1}^n\alpha_i(x_i+W)$$

where the last equality holds because for $i\leq k$ we have $x_i\in W$, so $x_i+W=W$ is the zero vector of $V/W$.

Next, to show that they are linearly independent, suppose that scalars $\alpha_{k+1},\ldots,\alpha_n$ satisfy

$$\sum_{i=k+1}^n\alpha_i(x_i+W)=0+W$$

Then, as seen above, $\sum_{i=k+1}^n\alpha_ix_i+W=W=0+W$, so by [Lemma 2](#lem2){: data-lid="karqj" } we have $\sum_{i=k+1}^n\alpha_ix_i\in W$. Expressing this vector in terms of the basis of $W$, we find scalars $\beta_1,\ldots,\beta_k$ such that

$$\sum_{i=k+1}^n\alpha_ix_i=\sum_{i=1}^k\beta_ix_i$$

which rearranges to

$$-\sum_{i=1}^k\beta_ix_i+\sum_{i=k+1}^n\alpha_ix_i=0$$

The left-hand side is a linear combination of $\{x_1,\ldots, x_n\}$, which is linearly independent as a basis of $V$, so all the coefficients must be $0$; in particular, $\alpha_{k+1}=\cdots=\alpha_n=0$.

Therefore, $\{x_{k+1}+W,\ldots, x_n+W\}$ is a basis of $V/W$, and since it has $n-k$ elements, $\dim(V/W)=n-k=\dim V-\dim W$.
:::

## First Isomorphism Theorem

One reason for devoting a separate post to quotient spaces is to give a deeper meaning to [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="xyiwg" }. We do so in this final section.

For any $\mathbb{K}$-vector space $V$ and subspace $W\leq V$, consider the function $p:V\rightarrow V/W$ defined by

$$p(v)=v+W$$

The operations of [Definition 3](#def3){: data-lid="iuq5d" } are defined precisely so that $p$ satisfies the two identities

$$p(\alpha v)=(\alpha v)+W=\alpha(v+W)=\alpha  p(v),\qquad p(v+v')=(v+v')+W=(v+W)+(v'+W)=p(v)+p(v')$$

That is, $p$ is a linear map, called the *natural projection* from $V$ to $V/W$. By definition, $p$ is surjective, and we have

$$\ker p=\{v\in V\mid v+W=W\}=W$$

In particular, every subspace is the kernel of some linear map.

The most important property of the natural projection is the following universal property, which says that any linear map sending $W$ to $0$ factors uniquely through $V/W$.

::: Proposition 6
Let $V$ be a $\mathbb{K}$-vector space and $W\leq V$ a subspace, and let $L:V\rightarrow U$ be a linear map to another $\mathbb{K}$-vector space $U$ satisfying $W\subseteq\ker L$. Then the formula

$$\bar{L}(v+W)=L(v)$$

defines a linear map $\bar{L}:V/W\rightarrow U$, which is the unique linear map satisfying $L=\bar{L}\circ p$.
:::
::: Proof
First we show that $\bar{L}$ is well defined. If $v+W=v'+W$, then $v-v'\in W\subseteq\ker L$, so

$$L(v)-L(v')=L(v-v')=0$$

and hence $L(v)=L(v')$. Thus the value of $\bar{L}(v+W)$ is independent of the choice of representative. That $\bar{L}$ is linear follows from

$$\bar{L}\bigl(\alpha(v+W)+(v'+W)\bigr)=\bar{L}\bigl((\alpha v+v')+W\bigr)=L(\alpha v+v')=\alpha L(v)+L(v')=\alpha\bar{L}(v+W)+\bar{L}(v'+W)$$

Also, for any $v\in V$ we have $(\bar{L}\circ p)(v)=\bar{L}(v+W)=L(v)$, so $L=\bar{L}\circ p$. Finally, if a linear map $L':V/W\rightarrow U$ satisfies $L=L'\circ p$, then since $p$ is surjective, for any $v+W\in V/W$ we have $L'(v+W)=L'(p(v))=L(v)=\bar{L}(v+W)$, and therefore $L'=\bar{L}$.
:::

In particular, applying this universal property to the case $W=\ker L$ yields the following theorem, which is central to classifying vector spaces.

::: Theorem 7 (First Isomorphism Theorem)
Let $V,U$ be two $\mathbb{K}$-vector spaces and $L:V\rightarrow U$ a linear map. Then the linear map $\bar{L}:V/\ker L\rightarrow \im L$ defined by

$$\bar{L}(v+\ker L)=L(v)$$

is an isomorphism. That is, $V/\ker L\cong\im L$.
:::
::: Proof
Setting $W=\ker L$ in [Proposition 6](#prop6){: data-lid="hbvay" }, we see that the linear map $\bar{L}:V/\ker L\rightarrow U$ given by $\bar{L}(v+\ker L)=L(v)$ is well defined, and its image equals $\im L$. Hence, restricting the codomain to $\im L$, we get a surjective map $\bar{L}:V/\ker L\rightarrow\im L$. On the other hand, if $\bar{L}(v+\ker L)=0$, then $L(v)=0$, that is, $v\in\ker L$, so $v+\ker L=\ker L$ is the zero vector of $V/\ker L$. Hence $\ker\bar{L}=\{0\}$, and therefore $\bar{L}$ is injective. ([§Linear Maps, ⁋Proposition 8](/en/math/linear_algebra/linear_map#prop8){: data-lid="o5uu6" }) Thus $\bar{L}$ is a bijective linear map, hence an isomorphism. ([§Isomorphisms, ⁋Lemma 2](/en/math/linear_algebra/isomorphic_vector_spaces#lem2){: data-lid="8qnn6" })
:::

Combining [Theorem 7](#thm7){: data-lid="3upyz" } and [Theorem 5](#thm5){: data-lid="10mfu" } above, we recover the rank-nullity theorem. Indeed, for finite-dimensional $V$ we have

$$\rank L=\dim\im L=\dim(V/\ker L)=\dim V-\dim\ker L=\dim V-\nullity L$$

which is exactly the formula of [§Isomorphisms, ⁋Theorem 7](/en/math/linear_algebra/isomorphic_vector_spaces#thm7){: data-lid="nhl7t" }. In other words, the rank-nullity theorem is nothing more than a translation into the language of dimensions of the fact that $L$ becomes injective once $\ker L$ is *collapsed*.

---

**References**

**[Goc]** M.S. Gockenbach, *Finite-dimensional linear algebra*, Discrete Mathematics and its applications, Taylor&Francis, 2011.

---
