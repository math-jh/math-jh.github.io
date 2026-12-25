---
title: "Chinese Remainder Theorem"
description: "Starting from congruences of integers, we prove the Chinese remainder theorem in its general form for comaximal ideals. We show that in a commutative ring the intersection of pairwise comaximal ideals equals their product, and also treat the case of noncommutative rings."
excerpt: "The Chinese remainder theorem for comaximal ideals"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/chinese_remainder_theorem
sidebar: 
    nav: "ring_theory-en"

date: 2025-04-11
weight: 3
translated_at: 2026-08-19T20:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-26T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The Chinese remainder theorem is a classical result in number theory, whose essence is the ring isomorphism

$$\mathbb{Z}/mn\mathbb{Z}\cong \mathbb{Z}/m\mathbb{Z}\times \mathbb{Z}/n\mathbb{Z},\qquad \text{$m,n$ coprime}$$

([\[Number Theory\] §Congruences and the Chinese Remainder Theorem, ⁋Theorem 8](/en/math/number_theory/chinese_remainder_theorem#thm8){: data-lid="08w8w" }). In other words, the remainder of an integer modulo $mn$ is completely determined by its remainders modulo $m$ and modulo $n$. The goal of this post is to extend this to an arbitrary ring $A$.

Briefly, the generalization is obtained by replacing $m\mathbb{Z}$ and $n\mathbb{Z}$ by ideals of the ring $A$ and regarding $mn\mathbb{Z}$ as the intersection of these two ideals. This does not work for arbitrary ideals, however, and we also need a condition corresponding to the coprimality of $m,n$ above. The corresponding condition on ideals is that they are *comaximal*. The general theorem in ring theory then states that for pairwise comaximal ideals $\mathfrak{a}_i$ there is a ring isomorphism

$$A\Big/\Big(\bigcap_i \mathfrak{a}_i\Big)\cong \prod_i A/\mathfrak{a}_i$$

If $A$ is a commutative ring, the equality $\bigcap_i\mathfrak{a}_i=\mathfrak{a}_1\cdots\mathfrak{a}_n$, which we prove below, allows us to write this also as $A/\mathfrak{a}_1\cdots\mathfrak{a}_n\cong\prod_i A/\mathfrak{a}_i$.

## Product of Ideals

::: Definition 1
The *product* $\mathfrak{a}\mathfrak{b}$ of two two-sided ideals $\mathfrak{a},\mathfrak{b}$ of a ring $A$ is the set

$$\mathfrak{a}\mathfrak{b}=\{x_1y_1+x_2y_2+\cdots+x_ny_n\mid x_i\in \mathfrak{a}, y_i\in \mathfrak{b}, n\geq 1\}$$
:::

It is clear that $\mathfrak{a}\mathfrak{b}$ is a subgroup of $A$ under addition. Moreover, for any element $x_1y_1+\cdots+x_ny_n$ of $\mathfrak{a}\mathfrak{b}$ and any element $x$ of $A$,

$$x(x_1y_1+\cdots+x_ny_n)=xx_1y_1+\cdots +xx_ny_n$$

and since $xx_i\in \mathfrak{a}$, we have $x(x_1y_1+\cdots+x_ny_n)\in \mathfrak{a}\mathfrak{b}$. A similar argument works for multiplication by $x$ on the right, so $\mathfrak{a}\mathfrak{b}$ is a two-sided ideal of $A$.

::: Proposition 2
Under the multiplication defined above, the two-sided ideals of $A$ form a monoid with identity $A$ ([\[Algebraic Structures\] §Semigroups, Monoids, and Groups, ⁋Definition 3](/en/math/algebraic_structures/groups#def3){: data-lid="a6jg7" }). Moreover, the distributive laws

$$\mathfrak{a}(\mathfrak{b}+\mathfrak{c})=\mathfrak{a}\mathfrak{b}+\mathfrak{a}\mathfrak{c},\quad (\mathfrak{a}+\mathfrak{b})\mathfrak{c}=\mathfrak{a}\mathfrak{c}+\mathfrak{b}\mathfrak{c}$$

also hold.
:::
::: Proof
Let $\mathfrak{a},\mathfrak{b},\mathfrak{c}$ be two-sided ideals. Any element of $(\mathfrak{a}\mathfrak{b})\mathfrak{c}$ can be written in the form

$$\left(\sum_{i=1}^{n_1} x_i^{(1)}y_i^{(1)}\right)z_1+\cdots+\left(\sum_{i=1}^{n_k}x_i^{(k)}y_i^{(k)}\right)z_k$$

and expanding this by the distributive law and then grouping the two right-hand factors of each term, we see that it belongs to $\mathfrak{a}(\mathfrak{b}\mathfrak{c})$. The reverse inclusion is proved in the same way, so multiplication is associative. Also, $A \mathfrak{a}=\mathfrak{a}A=\mathfrak{a}$ clearly holds for any two-sided ideal $\mathfrak{a}$. 

Finally, for arbitrary $b_1+c_1,\ldots, b_n+c_n\in \mathfrak{b}+\mathfrak{c}$, expanding

$$a_1(b_1+c_1)+\cdots +a_n(b_n+c_n)$$

by the distributive law readily shows that $\mathfrak{a}(\mathfrak{b}+\mathfrak{c})\subseteq \mathfrak{a}\mathfrak{b}+\mathfrak{a}\mathfrak{c}$. Conversely, given any

$$a_1b_1+\cdots +a_nb_n + a_1'c_1+\cdots +a_m'c_m\in \mathfrak{a}\mathfrak{b}+\mathfrak{a}\mathfrak{c}$$

the $b_i$ and $c_i$ are all elements of $\mathfrak{b}+\mathfrak{c}$, so this element lies in $\mathfrak{a}(\mathfrak{b}+\mathfrak{c})$. The right distributive law is proved similarly.
:::

For any two two-sided ideals $\mathfrak{a},\mathfrak{b}$, we have

$$\mathfrak{a}\mathfrak{b}\subseteq \mathfrak{a}A\subseteq \mathfrak{a},\quad \mathfrak{a}\mathfrak{b}\subseteq A \mathfrak{b}\subseteq \mathfrak{b}$$

and therefore $\mathfrak{a}\mathfrak{b}\subseteq \mathfrak{a}\cap \mathfrak{b}$. Equality need not hold in general.

::: Definition 3
Two two-sided ideals $\mathfrak{a},\mathfrak{b}$ of a ring $A$ are called *comaximal* if $\mathfrak{a}+\mathfrak{b}=A$. Ideals $\mathfrak{a}_1,\ldots,\mathfrak{a}_n$ are said to be *pairwise comaximal* if $\mathfrak{a}_i+\mathfrak{a}_j=A$ for all $i\ne j$.
:::

The condition $\mathfrak{a}+\mathfrak{b}=A$ holds if and only if the identity element $1$ can be written in the form

$$1=u+v,\qquad\text{$u\in\mathfrak{a}$, $v\in\mathfrak{b}$}$$

which corresponds exactly to the existence of a Bézout identity $mu+nv=1$ for two coprime integers $m,n$ in number theory ([\[Number Theory\] §Division and the Euclidean Algorithm, ⁋Theorem 8](/en/math/number_theory/euclidean_algorithm#thm8){: data-lid="fxjk4" }). Thus the ideals $m\mathbb{Z},n\mathbb{Z}$ of $\mathbb{Z}$ generated by two coprime integers $m,n$ are comaximal. 

If $A$ is commutative, the equality $\mathfrak{a}\mathfrak{b}=\mathfrak{a}\cap\mathfrak{b}$, which fails in general, does hold when the two ideals are comaximal. To show this, we use the following result.

::: Proposition 4
Let $\mathfrak{a},\mathfrak{b}_1,\ldots, \mathfrak{b}_n$ be two-sided ideals of $A$, and assume that $A=\mathfrak{a}+\mathfrak{b}_i$ for all $i$. Then

$$A=\mathfrak{a}+\mathfrak{b}_1\cdots \mathfrak{b}_n=\mathfrak{a}+(\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_n)$$
:::
::: Proof
Since $\mathfrak{b}_1\cdots \mathfrak{b}_n\subseteq \mathfrak{b}_1\cap \cdots\cap \mathfrak{b}_n$, it suffices to show that $A=\mathfrak{a}+\mathfrak{b}_1\cdots \mathfrak{b}_n$. By induction, it is enough to consider the case $n=2$. That is, we assume $A=\mathfrak{a}+\mathfrak{b}_1=\mathfrak{a}+\mathfrak{b}_2$ and show that $A=\mathfrak{a}+\mathfrak{b}_1 \mathfrak{b}_2$. 

Since $A=\mathfrak{a}+\mathfrak{b}_1=\mathfrak{a}+\mathfrak{b}_2$, we can choose $a,a'\in \mathfrak{a}, b_i\in \mathfrak{b}_i$ satisfying $1=a+b_1=a'+b_2$. Then

$$1=a'+b_2=a'+1b_2=a'+(a+b_1)b_2=(a'+ab_2)+b_1b_2\in \mathfrak{a}+\mathfrak{b}_1 \mathfrak{b}_2$$
:::

For commutative rings, we can use this to prove the following. 

::: Proposition 5
Let $\mathfrak{b}_1,\ldots, \mathfrak{b}_n$ be pairwise comaximal ideals of a commutative ring $A$, that is, $\mathfrak{b}_i+\mathfrak{b}_j=A$ for $i\neq j$. Then

$$\mathfrak{b}_1\cap \cdots\cap \mathfrak{b}_n=\mathfrak{b}_1\cdots \mathfrak{b}_n$$
:::
::: Proof
We use induction. Since $\mathfrak{b}_1\cdots\mathfrak{b}_n\subseteq \mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_n$ always holds, it suffices to show the reverse inclusion.

First, let $n=2$ and $\mathfrak{b}_1+\mathfrak{b}_2=A$. Write $1=u+v$ ($u\in\mathfrak{b}_1, v\in\mathfrak{b}_2$). Since $A$ is commutative, for any $x\in\mathfrak{b}_1\cap\mathfrak{b}_2$ we have

$$x=x\cdot 1=x(u+v)=xu+xv\in \mathfrak{b}_2 \mathfrak{b}_1+\mathfrak{b}_1 \mathfrak{b}_2=\mathfrak{b}_1 \mathfrak{b}_2$$

Therefore $\mathfrak{b}_1\cap\mathfrak{b}_2=\mathfrak{b}_1\mathfrak{b}_2$.

Now let $n>2$. The ideal $\mathfrak{a}=\mathfrak{b}_n$ is clearly comaximal with each of $\mathfrak{b}_1,\ldots,\mathfrak{b}_{n-1}$, so [Proposition 4](#prop4){: data-lid="zto05" } gives

$$A=\mathfrak{b}_n+(\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_{n-1})$$

and by the induction hypothesis, $\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_{n-1}=\mathfrak{b}_1\cdots \mathfrak{b}_{n-1}$. Applying the case $n=2$ to the two comaximal ideals $\mathfrak{b}_n$ and $\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_{n-1}$, we obtain

$$\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_n=(\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_{n-1})\cap \mathfrak{b}_n=(\mathfrak{b}_1\cap\cdots\cap \mathfrak{b}_{n-1})\mathfrak{b}_n=\mathfrak{b}_1\cdots \mathfrak{b}_n$$
:::

## Chinese Remainder Theorem

We now turn to the main theorem of this post.

Let $\mathfrak{a}_i$ be two-sided ideals of a ring $A$. The projections $\pi_i:A \rightarrow A/\mathfrak{a}_i$ onto the quotient rings define a ring homomorphism $\pi:A \rightarrow\prod A/\mathfrak{a}_i$. The heart of the Chinese remainder theorem is the question of when this morphism is an isomorphism.

::: Proposition 6
Let $\mathfrak{a}_1,\ldots, \mathfrak{a}_n$ be pairwise comaximal two-sided ideals of a ring $A$. Then the map $\pi:A \rightarrow \prod_1^n A/\mathfrak{a}_i$ defined above is surjective, and its kernel is $\bigcap \mathfrak{a}_i$.
:::
::: Proof
It is almost obvious that $\ker\pi=\bigcap_i \mathfrak{a}_i$, so it suffices to show surjectivity. That is, we must show that any element

$$(x_1+\mathfrak{a}_1,\ldots,x_n+\mathfrak{a}_n)\in\prod A/\mathfrak{a}_i$$

lies in the image of $\pi$, by choosing a suitable representative. 

For this, it suffices to construct, for each index $i$, an element that plays the role of $1$ in the $i$-th component and $0$ in all the others:

$$e_i\equiv 1\pmod{\mathfrak{a}_i},\qquad e_i\equiv 0 \pmod{\mathfrak{a}_j}\quad(j\neq i)$$

The existence of such elements is guaranteed by the assumption that the ideals are pairwise comaximal. Fix $i$. For each $j\ne i$ we have $\mathfrak{a}_i+\mathfrak{a}_j=A$, so we can choose elements with $1=u_{ij}+v_{ij}$ ($u_{ij}\in\mathfrak{a}_i,\ v_{ij}\in\mathfrak{a}_j$). Now set

$$e_i=\prod_{j\ne i}v_{ij}$$

For each $j\neq i$, $e_i$ is a product of $v_{ij}\in \mathfrak{a}_j$ and other elements, so clearly $e_i\in \mathfrak{a}_j$. For the index $i$ itself,

$$v_{ij}=1-u_{ij}\equiv 1\pmod{\mathfrak{a}_i}$$

so $e_i\equiv 1\pmod{\mathfrak{a}_i}$. Now let $x=\sum_i x_ie_i$. Since $x_je_j\in \mathfrak{a}_i$ for each $j\neq i$, we have $x\equiv x_ie_i\equiv x_i\pmod{\mathfrak{a}_i}$, which means that $\pi(x)$ equals the given element. 
:::

Thus, by the first isomorphism theorem, there is a canonical isomorphism

$$A\Big/\left(\bigcap_{i=1}^n \mathfrak{a}_i\right)\cong \prod_{i=1}^n A/\mathfrak{a}_i$$

If $A$ is commutative, then by [Proposition 5](#prop5){: data-lid="kaf7q" } we can replace the intersection by the product, so

$$A/\mathfrak{a}_1\cdots \mathfrak{a}_n\cong\prod_{i=1}^n A/\mathfrak{a}_i$$

In particular, if $\bigcap \mathfrak{a}_i=0$, we obtain an isomorphism $A\cong\prod A/\mathfrak{a}_i$. 

The version for integers mentioned in the introduction is the special case $A=\mathbb{Z}$. For pairwise coprime $n_1,\ldots, n_r$, set $\mathfrak{a}_i=n_i \mathbb{Z}$ and $n=n_1\cdots n_r$. The coprimality condition is then exactly the comaximality condition $\mathfrak{a}_i+\mathfrak{a}_j=\mathbb{Z}$, so the proposition above gives an isomorphism $\mathbb{Z}/n \mathbb{Z}\cong\prod \mathbb{Z}/n_i \mathbb{Z}$. Comparing the unit groups of the two sides, by [§Units and Zero Divisors, ⁋Proposition 8](/en/math/ring_theory/units_and_zero_divisors#prop8){: data-lid="5n0gj" } we have $(\mathbb{Z}/n\mathbb{Z})^\times\cong\prod(\mathbb{Z}/n_i\mathbb{Z})^\times$, and as seen in [§Units and Zero Divisors, ⁋Example 7](/en/math/ring_theory/units_and_zero_divisors#ex7){: data-lid="yh1vg" }, the order of $(\mathbb{Z}/m\mathbb{Z})^\times$ is $\varphi(m)$, so we obtain $\varphi(n)=\varphi(n_1)\cdots\varphi(n_r)$ ([\[Number Theory\] §Fermat's Little Theorem and Euler's Theorem, ⁋Proposition 5](/en/math/number_theory/euler_theorem#prop5){: data-lid="44rsr" }). 

The isomorphism $A\cong\prod A/\mathfrak{a}_i$ obtained when $\bigcap\mathfrak{a}_i=0$ is a strong statement: the ring $A$ decomposes into a product of smaller rings. When $A$ is commutative, the condition is equivalent to $\mathfrak{a}_1\cdots\mathfrak{a}_n=0$ by [Proposition 5](#prop5){: data-lid="ve116" }. 

## The Noncommutative Case

In [Proposition 5](#prop5){: data-lid="zuww4" }, commutativity was assumed in order to guarantee that the intersection $\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_n$ reduces to the single product $\mathfrak{b}_1\cdots\mathfrak{b}_n$. Without this assumption, products taken in different orders can be different ideals, and the intersection becomes the symmetric sum of the products in all possible orders. The following proposition gives this generalized version.

::: Proposition 7
Let $\mathfrak{b}_1,\ldots, \mathfrak{b}_n$ be pairwise comaximal two-sided ideals of a ring $A$. Then

$$\mathfrak{b}_1\cap \cdots\cap \mathfrak{b}_n=\sum_{\sigma\in S_n} \mathfrak{b}_{\sigma(1)}\cdots \mathfrak{b}_{\sigma(n)}$$

In particular, if $A$ is a commutative ring, the products in all orders coincide and we recover [Proposition 5](#prop5){: data-lid="zejo3" }.
:::

::: Proof
We use induction, as in [Proposition 5](#prop5){: data-lid="yy9zf" }. Since $\sum_{\sigma\in S_n}\mathfrak{b}_{\sigma(1)}\cdots\mathfrak{b}_{\sigma(n)}\subseteq\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_n$ always holds, we only need to show the reverse inclusion.

First let $n=2$. Since the ideals are comaximal, we can choose elements with $1=b_1+b_2$ ($b_i\in\mathfrak{b}_i$). Then for any $x\in\mathfrak{b}_1\cap\mathfrak{b}_2$,

$$x=x\cdot 1=x(b_1+b_2)=xb_1+xb_2\in \mathfrak{b}_1\mathfrak{b}_2+\mathfrak{b}_2\mathfrak{b}_1$$

Now let $n>2$. Applying [Proposition 4](#prop4){: data-lid="zlwur" } to $\mathfrak{a}=\mathfrak{b}_n$ and $(\mathfrak{b}_1,\ldots,\mathfrak{b}_{n-1})$, we have $A=\mathfrak{b}_n+(\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_{n-1})$, so the two ideals $\mathfrak{b}_n$ and $\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_{n-1}$ are comaximal. Applying the case $n=2$ to them gives

$$\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_n=(\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_{n-1})\mathfrak{b}_n+\mathfrak{b}_n(\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_{n-1})$$

When we substitute the induction hypothesis $\mathfrak{b}_1\cap\cdots\cap\mathfrak{b}_{n-1}=\sum_{\sigma\in S_{n-1}}\mathfrak{b}_{\sigma(1)}\cdots\mathfrak{b}_{\sigma(n-1)}$, the right-hand side becomes

$$\left(\sum_{\sigma\in S_{n-1}}\mathfrak{b}_{\sigma(1)}\cdots\mathfrak{b}_{\sigma(n-1)}\right)\mathfrak{b}_n+\mathfrak{b}_n\left(\sum_{\sigma\in S_{n-1}}\mathfrak{b}_{\sigma(1)}\cdots\mathfrak{b}_{\sigma(n-1)}\right)$$

Each term here is contained in $\sum_{\sigma\in S_n}\mathfrak{b}_{\sigma(1)}\cdots\mathfrak{b}_{\sigma(n)}$, so we obtain the desired reverse inclusion.
:::

Applying [Proposition 7](#prop7){: data-lid="i4nkn" } to the kernel $\bigcap_i\mathfrak{a}_i$ in [Proposition 6](#prop6){: data-lid="wouhj" }, we obtain the Chinese remainder theorem in the noncommutative case as well, in the form

$$A\Big/\left(\sum_{\sigma\in S_n}\mathfrak{a}_{\sigma(1)}\cdots\mathfrak{a}_{\sigma(n)}\right)\cong \prod_{i=1}^n A/\mathfrak{a}_i$$

This contains essentially the same information as [Proposition 6](#prop6){: data-lid="5dwhh" }. The only difference is that in the commutative case the kernel takes the simpler form of a single product $\mathfrak{a}_1\cdots\mathfrak{a}_n$.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
