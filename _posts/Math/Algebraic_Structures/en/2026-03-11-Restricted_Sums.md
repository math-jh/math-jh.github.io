---
title: "Restricted Sum"
description: "We define the restricted sum, the weak direct product, and the internal weak direct product of a family of groups, and verify their universal property. We show that for abelian groups, the restricted sum gives a construction of the coproduct."
excerpt: "Restricted sums, weak direct products, and internal weak direct products of groups"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/restricted_sums
sidebar: 
    nav: "algebraic_structures-en"

date: 2023-01-09
weight: 8
translated_at: 2026-08-16T13:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-08T07:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We saw in [§Direct Product of Groups](/en/math/algebraic_structures/direct_products){: data-lid="fya78" } that arbitrary products exist in $\Grp$, and in [§Group Homomorphisms](/en/math/algebraic_structures/group_homomorphisms){: data-lid="mkzxm" } that every pair of parallel morphisms in $\Grp$ has an equalizer. Hence, by the argument following [\[Category Theory\] §Limits, ⁋Example 7](/en/math/category_theory/limits#ex7){: data-lid="e9tag" }, $\Grp$ is a complete category.

Every pair of parallel morphisms in $\Grp$ also has a coequalizer. ([§Group Isomorphisms, ⁋Proposition 8](/en/math/algebraic_structures/isomorphism_theorems#prop8){: data-lid="eaggw" }) Therefore, if $\Grp$ had arbitrary coproducts, then $\Grp$ would be a cocomplete category, and hence a bicomplete category. 

However, there seems to be no obvious way to give the coproduct $\coprod G_i$ in $\Set$ a group structure, as we did for the product in [§Direct Product of Groups, ⁋Lemma 1](/en/math/algebraic_structures/direct_products#lem1){: data-lid="04sw7" }. ([\[Set Theory\] §Sum of Sets, ⁋Proposition 5](/en/math/set_theory/sum_of_sets#prop5){: data-lid="l35q3" })

Instead, we look for the answer inside the product $\prod G_i$, which we already know exists. We view each $G_i$ as a subgroup of $\prod G_i$ and consider the subgroup that they generate together. In this post, we call the resulting group the weak direct product and verify its universal property.

However, this universal property comes with the condition that the images of homomorphisms coming from distinct $G_i$ must commute. As a result, the weak direct product is the construction we are looking for at least in the case of abelian groups, but not for general groups. In the next post, we use a different method to show that a group satisfying the universal property of the coproduct exists for *arbitrary* groups as well.

## Restricted sum

Let $(G_i)$ be a family of groups, and consider their product. For each $i$, let $\iota_i:G_i\rightarrow\prod G_i$ be the map sending $g\in G_i$ to the element whose $i$-th component is $g$ and whose other components are the identity. This is an injective group homomorphism, so each $G_i$ can be viewed via $\iota_i$ as a subgroup of $\prod G_i$. It is natural to ask whether the identity

$$\prod_{i\in I} G_i=\left\langle\bigcup \iota_i(G_i)\right\rangle$$

holds. If $I$ is an infinite set, it almost never does. For the simplest example, take $I=\mathbb{N}$ and let $G_i=\mathbb{Z}/2\mathbb{Z}=\{\bar{0}, \bar{1}\}$. Then the left-hand side contains, for example, the element

$$(\bar{1},\bar{1},\cdots)$$

but the right-hand side contains only elements obtained from the $\iota_i(\bar{1})$ by *finitely many* operations, so it cannot contain the element above.

::: Definition 1
Let $(G_i)$ be a family of groups, and fix a subgroup $H_i$ of each $G_i$. The subgroup consisting of all $x$ such that $\pr_ix\in H_i$ for all but finitely many $i$ is called the *restricted sum* of the $G_i$ with respect to the $H_i$, and is denoted by $\prod^H G_i$.

In particular, if $H_i=\{e\}$ for all $i$, it is called the *weak direct product* of the $G_i$, and is denoted simply by

$${\prod_{i\in I}}^w G_i$$
:::

The notation $\prod^H$ is not particularly good, but fortunately we are only interested in the weak direct product, so we will not need it again. 

By definition, we have

$$\left\langle\bigcup \iota_i(G_i)\right\rangle={\prod_{i\in I}}^w G_i$$

In particular, the image of $\iota_i$ is contained in $\prod^w G_i$, so from now on we regard $\iota_i$ as an injective homomorphism into $\prod^w G_i$. Also, if $I$ is a finite set, the weak direct product coincides with the ordinary direct product.

The weak direct product $\prod^wG_i$ has the following universal property.

::: Theorem 2
Let $(G_i)$ be a family of groups with weak direct product $\prod^w G_i$, and let $H$ be another group. If group homomorphisms $f_i:G_i\rightarrow H$ satisfy the condition

> $f_i(x)f_j(y)=f_j(y)f_i(x)$ for all $x\in G_i$ and $y\in G_j$ whenever $i\neq j$
 
then there exists a unique group homomorphism $f:\prod^w G_i\rightarrow H$ such that $f_i=f\circ\iota_i$ for every $i$. 
:::
::: Proof
We first show uniqueness. If $f, f'$ both satisfy the equation above, then they agree on $\bigcup\iota_i(G_i)$, hence also on $\prod^w G_i$, and therefore $f=f'$.

It remains to show that $f$ exists. For any $x\in \prod^w G_i$, define $f(x)$ by

$$f(x)=\prod_{i\in I} f_i(\pr_ix)$$

Here $\prod$ denotes the ordinary product of elements. Since $x$ is an element of $\prod^w G_i$, all but finitely many of the $f_i(\pr_ix)$ on the right-hand side are the identity. Moreover, the non-identity factors come from distinct indices and hence commute with each other by hypothesis, so the product is well-defined regardless of the order of multiplication. 

The equation $f_i=f\circ\iota_i$ follows from $f(\iota_i(g))=\prod_{j\in I}f_j(\pr_j\iota_i(g))=f_i(g)$. To see that $f$ is a group homomorphism, note that for any $x,y\in\prod^wG_i$, we have

$$f(xy)=\prod_{i\in I}f_i(\pr_i(xy))=\prod_{i\in I}f_i(\pr_ix)f_i(\pr_iy)$$

There are only finitely many indices for which at least one of $\pr_ix$ and $\pr_iy$ is not $e_i$. Labeling them $1,\ldots, n$, we can write this expression as

$$f_1(\pr_1x)f_1(\pr_1y)f_2(\pr_2x)f_2(\pr_2y)\cdots f_n(\pr_nx)f_n(\pr_ny)$$

and since $f_i(\pr_ix)$ and $f_j(\pr_jy)$ commute whenever $i\neq j$, this can be rewritten as

$$f_1(\pr_1x)f_2(\pr_2x)\cdots f_n(\pr_nx)f_1(\pr_1y)f_2(\pr_2y)\cdots f_n(\pr_ny)$$

Therefore $f(xy)=f(x)f(y)$, and $f$ is a group homomorphism.
:::

The condition imposed on the $f_i$,

> $f_i(x)f_j(y)=f_j(y)f_i(x)$ for all $x\in G_i$ and $y\in G_j$ whenever $i\neq j$

is unavoidable, because it is precisely the condition satisfied by the $\iota_i$. This is why [Theorem 2](#thm2){: data-lid="29rat" } answers our question only for abelian groups.

Using the universal property of the weak direct product, one can prove several properties similar to those of the direct product. For example, the following holds.

::: Proposition 3
Let the $G_i$ be groups, and let $H_i$ be a normal subgroup of $G_i$ for each $i$. Then $\prod^w H_i$ is also a normal subgroup of $\prod^w G_i$, and the quotient group is $\prod^w (G_i/H_i)$.
:::
::: Proof
Consider the canonical homomorphisms $p_i:G_i\rightarrow G_i/H_i$. For any $x\in\prod^wG_i$, all but finitely many components of $\bigl(p_i(\pr_ix)\bigr)_{i\in I}$ are the identity, so it is an element of $\prod^w(G_i/H_i)$. The resulting map $p:\prod^wG_i\rightarrow\prod^w(G_i/H_i)$ is a homomorphism because $p_i$ is a homomorphism on each component.

Given an element $y$ of $\prod^w(G_i/H_i)$, we choose $e$ as the representative for each $i$ such that $\pr_iy$ is the identity, and an arbitrary representative for each of the finitely many remaining $i$. This gives an element of $\prod^wG_i$ that maps to $y$, so $p$ is surjective. Also, $p(x)$ is the identity if and only if $\pr_ix\in H_i$ for every $i$, so $\ker p=\prod^wH_i$. Therefore, by [§Group Isomorphisms, ⁋Lemma 1](/en/math/algebraic_structures/isomorphism_theorems#lem1){: data-lid="9ialn" }, $\prod^wH_i$ is a normal subgroup of $\prod^wG_i$, and by [§Group Isomorphisms, ⁋Theorem 2](/en/math/algebraic_structures/isomorphism_theorems#thm2){: data-lid="wq0h3" }, we have

$$\biggl({\prod_{i\in I}}^wG_i\biggr)\bigg/\biggl({\prod_{i\in I}}^wH_i\biggr)\cong{\prod_{i\in I}}^w(G_i/H_i)$$
:::

## Internal weak product

Let $G$ be a group, and let $(H_i)$ be a family of subgroups of $G$. If the elements of $H_i$ commute with the elements of $H_j$ whenever $i\neq j$, then the inclusion homomorphisms $\iota_i:H_i\rightarrow G$ induce a homomorphism $\iota$ from $\prod^w H_i$ to $G$. If we write $\iota^w_i$ for the inclusion homomorphism from $H_i$ to $\prod^wH_i$, then $\iota\circ\iota^w_i=\iota_i$.

We make the following definition.

::: Definition 4
In the situation above, if $\iota$ is an isomorphism, we say that $G$ is the *internal weak direct product* of the $H_i$. 
:::

From the form of the homomorphism $f$ constructed in [Theorem 2](#thm2){: data-lid="5887s" }, one can verify that $G$ is the internal weak direct product of the $H_i$ if and only if the following condition holds.

> Every $x\in G$ can be written uniquely as the product $\prod y_i$ of a finitely supported family $(y_i)_{i\in I}$ with $y_i\in H_i$.

If the subgroups $H_i$ are all normal in $G$, then the following additional conditions suffice for $G$ to be the internal weak direct product of the $H_i$.

::: Proposition 5
If normal subgroups $(H_i)$ of a group $G$ satisfy the two conditions

1. $G=\bigl\langle\bigcup_{i\in I} H_i\bigr\rangle$,
2. for each $k$, $H_k\cap \bigl\langle\bigcup_{i\neq k} H_i\bigr\rangle=\{e\}$

then $G$ is the internal weak direct product of the $H_i$.
:::
::: Proof
First, condition 2 shows in particular that $H_i\cap H_j=\{e\}$ for every pair $i\neq j$. Now for arbitrary $x_i\in H_i,x_j\in H_j$, we have

$$x_ix_jx_i^{-1}x_j^{-1}=x_i\bigl(x_jx_i^{-1}x_j^{-1}\bigr)=\bigl(x_ix_jx_i^{-1}\bigr)x_j^{-1}\in H_i\cap H_j=\{e\}$$

so the elements of $H_i$ and $H_j$ commute. Hence the inclusion homomorphisms $\iota_i$ do induce $\iota$ as in [Theorem 2](#thm2){: data-lid="4dqye" }.

To show that $G$ is the internal weak direct product of the $H_i$, we must show that the induced homomorphism $\iota$ is an isomorphism. First, by condition 1, any $a\in G$ is obtained from elements of $\bigcup H_i$ by *finitely many* operations. Moreover, since the $H_i$ commute with each other, we can write $a$ as

$$a=\prod_{i\in I} h_i,\qquad\text{$\supp(h_i)$ finite and $h_i\in H_i$}$$

Setting $h=\prod_{i\in I} \iota^w_i(h_i)\in\prod^w H_i$, we have

$$\iota(h)=\prod_{i\in I}\iota\bigl(\iota^w_i(h_i)\bigr)=\prod_{i\in I}\iota_i(h_i)=\prod_{i\in I}h_i=a$$

so $\iota$ is surjective.

Now suppose $\iota(a)=e$. We can write $a=(a_i)_{i\in I}$ for a finitely supported family $(a_i)$ whose terms belong to the $H_i$. Then

$$\iota(a)=\prod_{i\in I}\iota_i(a_i)=\prod_{i\in I} a_i=e$$
  
If $\supp(a_i)$ is nonempty and $i\in\supp(a_i)$, then

$$a_i^{-1}=\prod_{j\in I\setminus\{i\}}a_j\in H_i\cap \left\langle\bigcup_{j\neq i} H_j\right\rangle=\{e\}$$

which contradicts the assumption that $i\in\supp(a_i)$. Therefore, $\supp(a_i)$ is the empty set and $a$ is the identity. 
:::


---

**References**

**[Hun]** Thomas W. Hungerford, *Algebra*, Graduate texts in mathematics, Springer, 2003.

---
