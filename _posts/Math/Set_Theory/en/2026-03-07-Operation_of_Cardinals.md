---
title: "Operations on Cardinals"
description: "We define the sum and product of cardinals, which measure the size of sets. We then see how the properties of sums and products of sets carry over to cardinal arithmetic, and look at Cantor's theorem."
excerpt: "Cardinal sums and products, and Cantor's theorem"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/operation_of_cardinals
sidebar: 
    nav: "set_theory-en"

date: 2021-09-04
weight: 24
translated_at: 2026-06-02T22:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-05T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Operations Between Cardinals

As promised, we now define operations on cardinals.

::: Definition 1
Let $(\mathfrak{a}_i)_{i\in I}$ be a family of cardinals. The cardinal of the product (resp. sum) of the sets $\mathfrak{a}_i$ is called their *cardinal product* (resp. *cardinal sum*) and is denoted by $\prod_{i\in I}\mathfrak{a}_i$ (resp. $\sum_{i\in I}\mathfrak{a}_i$).
:::

This is why, when we first defined the sum of sets, we used the term *sum* rather than the more intuitive name *disjoint union*.

First, these operations are well-defined: if $A_i$ and $\mathfrak{a}_i$ are equipotent for each $i$, then there is also a bijection between $\prod_{i\in I} A_i$ and $\prod_{i\in I}\mathfrak{a}_i$. A sum of sets is not itself uniquely determined, but by [§Sum of Sets, ⁋Corollary 9](/en/math/set_theory/sum_of_sets#cor9){: data-lid="haqzj" } there is always a bijection between any two such sums, so its cardinal is. The properties of sums and products of sets now translate into properties of these operations on cardinals, as follows.

::: Proposition 2
Let $(\mathfrak{a}_i)_{i\in I}$ be a family of cardinals, and let $f$ be a bijection from $K$ to $I$. Then

$$\sum_{k\in K}\mathfrak{a}_{f(k)}=\sum_{i\in I}\mathfrak{a}_i,\quad \prod_{k\in K}\mathfrak{a}_{f(k)}=\prod_{i\in I}\mathfrak{a}_i$$ 

Moreover, if $(J_l)_{l\in L}$ is a partition of $I$, then

$$\sum_{i\in I}\mathfrak{a}_{i}=\sum_{l\in L}\sum_{i\in J_l}\mathfrak{a}_i,\quad \prod_{i\in I}\mathfrak{a}_{i}=\prod_{l\in L}\prod_{i\in J_l}\mathfrak{a}_i$$
:::
::: Proof
By [§Sum of Sets, ⁋Proposition 7](/en/math/set_theory/sum_of_sets#prop7){: data-lid="1u144" }, we may regard the sum of cardinals as the union of a pairwise disjoint family. The first two equations then follow from [§Union and Intersection, ⁋Proposition 4](/en/math/set_theory/union_and_intersection#prop4){: data-lid="cx0l9" } and [§Product of Sets, ⁋Proposition 5](/en/math/set_theory/product_of_sets#prop5){: data-lid="udxxv" }, respectively, and the last two from [§Union and Intersection, ⁋Proposition 5](/en/math/set_theory/union_and_intersection#prop5){: data-lid="gbo4a" } and [§Properties of Products, ⁋Proposition 3](/en/math/set_theory/property_of_products#prop3){: data-lid="c6f2y" }.
:::

::: Proposition 3
Let $(\mathfrak{a}_i)_{i\in I}$ be a family of cardinals, and let $J$ (resp. $K$) be a subset of $I$ satisfying $\mathfrak{a}_i=\mathbf{0}$ for all $i\not\in J$ (resp. $\mathfrak{a}_i=\mathbf{1}$ for all $i\not\in K$). Then

$$\sum_{i\in I}\mathfrak{a}_i=\sum_{i\in J}\mathfrak{a}_i,\quad \prod_{i\in I}\mathfrak{a}_i=\prod_{i\in K}\mathfrak{a}_i$$
:::
::: Proof
Taking the union with the empty set or the product with a singleton does not change the cardinal. (The map $x\mapsto (x,i)$ defines a bijection from $A$ to $A\times\{i\}$.)
:::

Beyond these obvious results, the distributive law between products and unions yields the following proposition ([§Properties of Products, ⁋Proposition 7](/en/math/set_theory/property_of_products#prop7){: data-lid="w8k31" }).

::: Proposition 4
Let $((\mathfrak{a}_{k,j})_{j\in J_k})_{k\in K}$ be a doubly indexed family of cardinals, and let $I=\prod_{k\in K}J_k$. Then

$$\prod_{k\in K}\left(\sum_{j\in J_k}\mathfrak{a}_{k,j}\right)=\sum_{f\in I}\left(\prod_{k\in K}\mathfrak{a}_{k, f(k)}\right)$$
:::

In the finite case, the propositions above give results such as the following.

- The order in which we take the union of two sets $A$ and $B$ does not matter, so $\mathfrak{a}+\mathfrak{b}=\mathfrak{b}+\mathfrak{a}$, and there is a natural bijection between $A\times B$ and $B\times A$, so $\mathfrak{a}\mathfrak{b}=\mathfrak{b}\mathfrak{a}$.
- By the associativity of sums and products of sets, $\mathfrak{a}+(\mathfrak{b}+\mathfrak{c})=(\mathfrak{a}+\mathfrak{b})+\mathfrak{c}$ and $\mathfrak{a}(\mathfrak{b}\mathfrak{c})=(\mathfrak{a}\mathfrak{b})\mathfrak{c}$.
- Finally, the distributive law in the finite case reads $\mathfrak{a}(\mathfrak{b}+\mathfrak{c})=\mathfrak{a}\mathfrak{b}+\mathfrak{a}\mathfrak{c}$.

Any set can also be written as a sum of singletons, since $B=\bigcup_{x\in B}\{x\}$ always holds. Hence if $I$ is a set with cardinal $\mathfrak{b}$, then

$$\mathfrak{b}=\sum_{i\in I} \mathfrak{c}_i,\qquad \mathfrak{c}_i=\mathbf{1}\text{ for all $i\in I$}$$

and multiplying both sides by $\mathfrak{a}$ and applying [Proposition 4](#prop4){: data-lid="hdhtc" } gives

$$\mathfrak{a}\mathfrak{b}=\mathfrak{a}\left(\sum_{i\in I}\mathfrak{c}_i\right)=\sum_{i\in I}\mathfrak{a}\mathfrak{c}_i=\sum_{i\in I}\mathfrak{a}$$

::: Proposition 5
Let $(\mathfrak{a}_i)_{i\in I}$ be a family of cardinals. Then $\prod_{i\in I}\mathfrak{a}_i\neq \mathbf{0}$ if and only if $\mathfrak{a}_i\neq \mathbf{0}$ for all $i\in I$.
:::
::: Proof
This extends [§Ordered Pairs, ⁋Proposition 10](/en/math/set_theory/ordered_pair#prop10){: data-lid="5h0nt" } to arbitrary products, and the same proof works. The only difference is that, for an arbitrary family, we need the choice function $f$ given by [§Axiom of Choice, ⁋The Axiom of Choice.](/en/math/set_theory/axiom_of_choice#axiom-choice){: data-lid="7zjwo" } to pick an element from every $\mathfrak{a}_i$ at once; the values $f(i)\in\mathfrak{a}_i$ then specify an element of the product.
:::

::: Proposition 6
If $\mathfrak{a}$ and $\mathfrak{b}$ are cardinals satisfying $\mathfrak{a}+\mathbf{1}=\mathfrak{b}+\mathbf{1}$, then $\mathfrak{a}=\mathfrak{b}$.
:::
::: Proof
Let $X$ be a set of cardinal $\mathfrak{a}+\mathbf{1}=\mathfrak{b}+\mathbf{1}$. Then $X$ has subsets $A$ and $B$ of cardinal $\mathfrak{a}$ and $\mathfrak{b}$, respectively, such that $X\setminus A$ and $X\setminus B$ are singletons. Writing $X\setminus A=\{a\}$ and $X\setminus B=\{b\}$, we define a bijection from $A$ to $B$ by

$$f(x)=\begin{cases}a&\text{if }x=b\\ x&\text{otherwise}\end{cases}$$
:::

We can even define exponentiation of cardinals, using the set of functions $B^A$.

::: Definition 7
Let $\mathfrak{a}$ and $\mathfrak{b}$ be cardinals. The cardinal of the set of functions from $\mathfrak{a}$ to $\mathfrak{b}$ is denoted by $\mathfrak{b}^\mathfrak{a}$.
:::

Strictly speaking, of course, the representative of the equivalence class of $\mathfrak{b}^\mathfrak{a}$ may differ from the set of functions above, so this is a slight abuse of notation,[^2] but the meaning will be clear from context.

::: Proposition 8
Let $\mathfrak{a}$ and $\mathfrak{b}$ be cardinals, and let $I$ be a set satisfying $\card I=\mathfrak{b}$. If $\mathfrak{a}_i=\mathfrak{a}$ for all $i\in I$, then $\mathfrak{a}^\mathfrak{b}=\prod_{i\in I}\mathfrak{a}_i$.
:::
::: Proof
An element of the product $\prod_{i\in I}\mathfrak{a}_i$ specifies, for each $i\in I$, an element of $\mathfrak{a}_i=\mathfrak{a}$. It is therefore a function from $I$ to $\mathfrak{a}$, so the product is equal to the set of functions $\mathfrak{a}^I$. Since $\card I=\mathfrak{b}$, the cardinal of this set is $\mathfrak{a}^\mathfrak{b}$ by [Definition 7](#def7){: data-lid="3gfyp" }.
:::

It is easy to prove properties of the cardinals $\mathbf{0}$ and $\mathbf{1}$ such as $\mathfrak{a}^\mathbf{0}=\mathbf{1}$, $\mathfrak{a}^\mathbf{1}=\mathfrak{a}$, $\mathbf{1}^\mathfrak{a}=\mathbf{1}$, and, when $\mathfrak{a}\neq\mathbf{0}$, $\mathbf{0}^\mathfrak{a}=\mathbf{0}$. One of the most important results here is the following.

::: Proposition 9
Let $A$ be a set and $\mathfrak{a}$ its cardinal. Then the cardinal of $\mathcal{P}(A)$ is $\mathbf{2}^\mathfrak{a}$.
:::
::: Proof
Write $\mathbf{2}=\{\alpha, \beta\}$ with $\alpha\neq\beta$. Each $X\in\mathcal{P}(A)$ gives a function $f_X:A\rightarrow \mathbf{2}$ sending $x\mapsto\alpha$ if $x\in X$ and $x\mapsto\beta$ otherwise. Conversely, any function $f:A\rightarrow \mathbf{2}$ determines an element $f^{-1}(\alpha)$ of $\mathcal{P}(A)$.
:::

The following is a famous theorem of Cantor.

::: Proposition 10 (Cantor)
For any cardinal $\mathfrak{a}$, we have $\mathbf{2}^\mathfrak{a}>\mathfrak{a}$.
:::
::: Proof
Since $x\mapsto \{x\}$ is an injection from $\mathfrak{a}$ into its power set, $\mathfrak{a}\leq \mathbf{2}^\mathfrak{a}$ is obvious. It therefore suffices to show that $\mathfrak{a}\neq\mathbf{2}^\mathfrak{a}$, that is, that for any function $f:\mathfrak{a}\rightarrow\mathcal{P}(\mathfrak{a})$ there is always some element outside the image of $\mathfrak{a}$.

Let $X$ be the set of all $x\in\mathfrak{a}$ satisfying $x\not\in f(x)$. If $x\in X$, then $x\not\in f(x)$, so $f(x)\neq X$; conversely, if $x\not\in X$, then $x\in f(x)$, so again $f(x)\neq X$. Therefore $X\not\in f(\mathfrak{a})$, and the proof is complete.
:::

For the function $f:\mathfrak{a}\rightarrow\mathcal{P}(\mathfrak{a})$ in the proof above, label the rows and the columns of a table by the elements $x_1,x_2,\ldots$ of $\mathfrak{a}$, and in the cell where the row of $f(x_i)$ meets the column of $x_j$, write $1$ if $x_j\in f(x_i)$ and $0$ otherwise. Then the row of $X$ is the diagonal of this table with every entry flipped, so for every $i$ it differs from the row of $f(x_i)$ in the $i$-th cell.

{% diagram Math/Set_Theory/Operation_of_Cardinals-1.svg width="16.23em" alt="Table for Cantor's diagonal argument" %}

We listed the elements of $\mathfrak{a}$ as $x_1,x_2,\ldots$ only for convenience. Even if $\mathfrak{a}$ is uncountable, we can let the rows and columns run over all elements of $\mathfrak{a}$ and define $X$ in the same way; the proof above is precisely this argument written out.

If $\mathfrak{a}$ is a finite set and $\mathfrak{a}\geq\mathbf{2}$, there is always some cardinal strictly between $\mathfrak{a}$ and $\mathbf{2}^\mathfrak{a}$. In the infinite case, this is far less obvious. For example, the proposition above shows at once that the power set of $\mathbb{N}$ is larger than the set $\mathbb{N}$ of natural numbers, but it is not easy to predict whether any cardinal lies between the two.

More precisely, recall that we defined $\aleph_0,\aleph_1,\ldots$ as initial ordinals. If we define a new sequence of cardinals by

$$\beth_0=\aleph_0,\quad \beth_{\alpha+1}=\mathbf{2}^{\beth_\alpha}$$

then $\beth_1$ is strictly larger than $\beth_0=\aleph_0$, so $\aleph_1\leq \beth_1$ by the definition of $\aleph$. Cantor proved that the set $\mathbb{R}$ of real numbers has size $\beth_1$, and proposed the *continuum hypothesis*, which asserts that in fact $\aleph_1=\beth_1$. If this hypothesis holds, the size of the set of real numbers is the next one after that of the natural numbers. More generally, the generalized continuum hypothesis asserts that $\aleph_\alpha=\beth_\alpha$.

The hypothesis remained open until Gödel and Cohen showed that it can be neither proved nor disproved from the ZFC axioms. Gödel showed relatively early that ZFC cannot disprove CH, and Cohen later showed that ZFC cannot prove it.


---

**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
