---
title: "Idempotents and Product Decomposition"
description: "We define idempotents and complete sets of orthogonal idempotents, then prove that central idempotents correspond bijectively to product decompositions of a ring. Finally, we connect this result to the Chinese remainder theorem for general rings."
excerpt: "Central idempotents, ring product decomposition, and Chinese remainder theorem for general rings"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/idempotents
sidebar: 
    nav: "ring_theory-en"

date: 2026-06-20
weight: 6
translated_at: 2026-08-01T12:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-26T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Chinese Remainder Theorem, ⁋Proposition 6](/en/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="sdplk" }, we saw that pairwise comaximal two-sided ideals with intersection $0$ decompose a ring into a product of quotient rings. In that decomposition, the $i$th factor was picked out by the element whose $i$th component is $1$ and whose other components are $0$, and such elements are characterized as *idempotents* lying in the center of the ring.

In this post, we formally define idempotents, prove that complete orthogonal sets of central idempotents correspond bijectively to direct product decompositions of the ring, and then see how the Chinese remainder theorem for general rings is recovered from this.

## Idempotents

We begin with the following definition.

::: Definition 1
An element $e\in A$ of a ring $A$ is called an *idempotent* if $e^2=e$. Two idempotents $e,f$ are said to be *orthogonal* if $ef=fe=0$. An idempotent $e$ that belongs to the center $Z(A)$ of $A$ is called a *central idempotent*.
:::

Every ring has the two idempotents $0$ and $1$, which are always central. We call them the *trivial* idempotents. If $e$ is an idempotent, then so is $1-e$, because

$$(1-e)^2=1-2e+e^2=1-2e+e=1-e$$

Furthermore, since

$$e(1-e)=e-e^2=0,\qquad (1-e)e=e-e^2=0$$

the idempotents $e$ and $1-e$ are orthogonal. We will consider $e$ together with its *complementary idempotent* $1-e$. Note that $e$ is central if and only if $1-e$ is.

::: Example 2
A simple calculation shows that the idempotents of the ring $A=\mathbb{Z}/6\mathbb{Z}$ are $0,1,3,4$, where $3,4$ are complementary to each other, as are $0,1$. Since $A$ is commutative, all four are automatically central. In $\mathbb{Z}/4\mathbb{Z}$, on the other hand, the only elements satisfying $x^2=x$ are $0,1$, so this ring has only the trivial idempotents.
:::

## Complete set of orthogonal idempotents

To handle several idempotents at once, we introduce the following notion.

::: Definition 3
If idempotents $e_1,\ldots, e_n$ of a ring $A$ satisfy both of the conditions

$$e_1+\cdots+e_n=1,\qquad e_ie_j=0\quad\text{for $i\neq j$}$$

then $\{e_1,\ldots, e_n\}$ is called a *complete set of orthogonal idempotents*. If every $e_i$ is central, the complete set is called *central*.
:::

The simplest complete set is $\{1\}$, with $n=1$. The sets $\{0,1\}$ and $\{3,4\}$ in $\mathbb{Z}/6\mathbb{Z}$ from [Example 2](#ex2){: data-lid="0dm9h" } are central complete sets with $n=2$. More generally, for any idempotent $e$, the set $\{e,1-e\}$ is a complete set of orthogonal idempotents. A complete set can thus be viewed as a generalization in which an idempotent is partitioned into several pieces. We now examine how this partition decomposes the ring.

::: Proposition 4
Let $\{e_1,\ldots, e_n\}$ be a complete set of orthogonal idempotents of a ring $A$. Then $A$ decomposes as a left $A$-module as

$$A=Ae_1\oplus\cdots\oplus Ae_n$$

Moreover, if each $e_i$ is central, then each $Ae_i$ is a two-sided ideal of $A$.
:::
::: Proof
For any $x\in A$, from $e_1+\cdots+e_n=1$ we have

$$x=x\cdot 1=xe_1+\cdots+xe_n$$

and since each $xe_i\in Ae_i$, we have $A=Ae_1+\cdots+Ae_n$. It remains to show that this sum is direct.

To this end, suppose some element has two expressions; that is, suppose $a_1e_1+\cdots+a_ne_n=0$. Multiply this equation on the right by $e_j$. Since $e_ie_j=0$ for $i\neq j$ and $e_j^2=e_j$, we obtain

$$0=(a_1e_1+\cdots+a_ne_n)e_j=\sum_{i=1}^n a_i(e_ie_j)=a_je_j$$

Thus the $j$th component $a_je_j$ is $0$, and since this holds for every $j$, the sum is direct.

For the last part, assume that each $e_i$ is central. By definition $Ae_i$ is a left ideal, so it suffices to show that it is a right ideal, i.e. that $(ae_i)x\in Ae_i$ for any $ae_i\in Ae_i$ and $x\in A$. Since $e_i$ is central,

$$(ae_i)x=a(e_ix)=a(xe_i)=(ax)e_i\in Ae_i$$

so $Ae_i$ is a two-sided ideal.
:::

When each $e_i$ is central, $Ae_i$ is itself a ring, with identity element $e_i$. Indeed, for any $ae_i\in Ae_i$, since $e_i$ is idempotent and central,

$$e_i\cdot(ae_i)=(e_ia)e_i=(ae_i)e_i=ae_i^2=ae_i$$

and likewise $(ae_i)\cdot e_i=ae_i$.

## Central idempotents and product decomposition

By the argument above, each $Ae_i$ is a ring with identity $e_i$, and $A$ is their direct sum. The following theorem shows that this direct sum is in fact a direct product of rings, and moreover that such decompositions correspond bijectively to central complete sets.

::: Theorem 5
For a ring $A$, there is a one-to-one correspondence between the following two data:

1. A central complete set of orthogonal idempotents $\{e_1,\ldots, e_n\}$ of $A$.
2. A decomposition of $A$ as a direct product of $n$ two-sided ideals $A=\mathfrak{a}_1\times\cdots\times\mathfrak{a}_n$.

This correspondence is given by $\mathfrak{a}_i=Ae_i$.
:::
::: Proof
First, suppose the first datum is given, and set $\mathfrak{a}_i:=Ae_i$ as the correspondence prescribes. By [Proposition 4](#prop4){: data-lid="7gqke" }, each $\mathfrak{a}_i$ is a two-sided ideal and $A=\mathfrak{a}_1\oplus\cdots\oplus\mathfrak{a}_n$ is a direct sum of left modules. It remains to show that this direct sum is also a direct product of rings. Consider the morphism

$$\varphi:A\rightarrow \prod_{i=1}^n Ae_i;\quad x\mapsto (xe_1,\ldots, xe_n)$$

It preserves addition, and since the $e_i$ are central and orthogonal,

$$\varphi(x)\varphi(y)=(xe_1\cdot ye_1,\ldots, xe_n\cdot ye_n)=(xye_1,\ldots, xye_n)=\varphi(xy)$$

so it also preserves multiplication. Moreover, $\varphi(1)=(e_1,\ldots, e_n)$ and each $e_i$ is the identity element of $Ae_i$, so $\varphi$ is a ring homomorphism. It is an isomorphism because the direct sum decomposition of [Proposition 4](#prop4){: data-lid="7am4x" } is an isomorphism.

Conversely, suppose the second datum is given. A direct product decomposition gives in particular an additive direct sum $A=\mathfrak{a}_1\oplus\cdots\oplus\mathfrak{a}_n$, so the identity element can be written uniquely as

$$1=e_1+\cdots+e_n,\qquad e_i\in\mathfrak{a}_i$$

For any $x\in\mathfrak{a}_j$, we have $xe_i\in\mathfrak{a}_i$ since $\mathfrak{a}_i$ is an ideal, so

$$x=x\cdot 1=xe_1+\cdots+xe_n$$

is the decomposition of $x$, which is unique. But the decomposition of $x\in\mathfrak{a}_j$ has $j$th component $x$ and all other components $0$, so by uniqueness $xe_j=x$, and $xe_i=0$ for $i\neq j$. In particular, taking $x=e_j$ gives $e_j^2=e_j$ and $e_je_i=0$ for all $i\neq j$. Thus $\{e_1,\ldots, e_n\}$ is a complete set of orthogonal idempotents, and only centrality remains to be shown. Write an arbitrary $y\in A$ as

$$y=y_1+\cdots+y_n,\qquad y_i\in\mathfrak{a}_i$$

By the above, $y_ie_j$ equals $y_i$ when $i=j$ and $0$ otherwise, and the same holds for $e_jy_i$, so $ye_j=y_j=e_jy$. Therefore each $e_j$ commutes with every $y$, i.e. it is central.

Finally, let us verify that these two constructions are inverse to each other. If we start from the first datum and set $\mathfrak{a}_i=Ae_i$, then $1=e_1+\cdots+e_n$ is the unique expression of $1$ in this decomposition, so the second construction returns the same idempotents $e_i$. Conversely, if we start from the second datum, then $e_i\in\mathfrak{a}_i$ gives $Ae_i\subseteq\mathfrak{a}_i$, and the equation $x=xe_i$ obtained above for any $x\in\mathfrak{a}_i$ gives the reverse inclusion, so $\mathfrak{a}_i=Ae_i$. Therefore the correspondence is one-to-one.
:::

By [Theorem 5](#thm5){: data-lid="towpc" }, a ring has no nontrivial central idempotents if and only if it does not decompose as a product of two nonzero rings. Such a ring is called *connected* or *indecomposable*. For instance, a division ring $A$ is always indecomposable: if $A$ decomposed as a product of two nonzero rings, then the elements $(1,0)$ and $(0,1)$ corresponding to the identity elements of the factors would both be nonzero with product $0$, so $A$ would have zero divisors.

The next example shows in particular what happens when the centrality condition is dropped. In this case [Theorem 5](#thm5){: data-lid="yjn5d" } does not apply as it stands, but [Proposition 4](#prop4){: data-lid="67u4y" } still guarantees the decomposition as a module.

::: Example 6
For a ring $A$, consider the $n\times n$ matrix ring $\Mat_n(A)$. Let $E_{ij}$ be the matrix unit whose $(i,j)$ entry is $1$ and whose other entries are $0$. The diagonal ones $E_{11},\ldots, E_{nn}$ satisfy

$$E_{ii}^2=E_{ii},\qquad E_{ii}E_{jj}=0\ (i\neq j),\qquad E_{11}+\cdots+E_{nn}=I$$

and thus form a complete set of orthogonal idempotents. Hence by [Proposition 4](#prop4){: data-lid="fwck4" } we obtain the left module decomposition

$$\Mat_n(A)=\Mat_n(A)E_{11}\oplus\cdots\oplus \Mat_n(A)E_{nn}$$

where $\Mat_n(A)E_{ii}$ is the set of matrices supported in the $i$th column.

Note that if $n\geq 2$, then the $E_{ii}$ are not central. For example, when $n=2$,

$$E_{11}E_{12}=E_{12}\neq 0=E_{12}E_{11}$$

so $E_{11}$ does not commute with $E_{12}$. Therefore this decomposition does not give a direct product decomposition of the ring.

In fact, for any ring $A$ one can compute the center of $\Mat_n(A)$ directly. If a matrix $M$ commutes with all matrix units, then

$$(E_{kl}M)_{i,j}=\delta_{ik}M_{lj},\qquad (ME_{kl})_{i,j}=M_{ik}\delta_{lj}$$

must be equal. Taking $i=k$, we get

$$M_{lj}=M_{kk}\delta_{lj}$$

so $M_{lj}=0$ if $j\neq l$, and $M_{ll}=M_{kk}$ if $j=l$. Hence $M$ must be of the form $cI$. Such an $M$ must commute not only with the matrix units but also with matrices of the form $aI$, so the coefficient $c$ must belong to the center $Z(A)$ of $A$. Conversely, if $c\in Z(A)$, then for any $M$ we have $(cIM)_{i,j}=cM_{i,j}=M_{i,j}c=(McI)_{i,j}$, so $cI$ commutes with all matrices, and therefore

$$Z(\Mat_n(A))=\{cI\mid c\in Z(A)\}$$

Since $(cI)^2=c^2I$, the central idempotents of $\Mat_n(A)$ are the matrices $cI$ for $c\in Z(A)$ with $c^2=c$. In other words, they are just the central idempotents of $A$ carried over to $\Mat_n(A)$. In particular, if $A$ is a division ring, then its only central idempotents are $0,1$, so the only central idempotents of $\Mat_n(A)$ are $0$ and $I$.
:::

Whether an idempotent is central depends on the ring in which it is viewed. Take a partition $n=n_1+\cdots+n_r$, and consider the subring of block-diagonal matrices, whose diagonal blocks have sizes $n_1\times n_1$, $n_2\times n_2$, and so on:

$$B=\left\{\diag(M_1,\ldots, M_r)\mid M_k\in \Mat_{n_k}(A)\right\}\cong\prod_{k=1}^r \Mat_{n_k}(A)$$

In $B$, the element $P_k$ with the identity matrix in the $k$th block and zeros elsewhere is central, so these elements give the direct product decomposition above under the correspondence of [Theorem 5](#thm5){: data-lid="n6odi" }. We have already seen, however, that $P_k$ is not central in the ring $\Mat_n(A)$ of the example above.

## Connection with the Chinese Remainder Theorem

Even before [Theorem 5](#thm5){: data-lid="ibt51" }, we had already seen a way of decomposing a ring as a direct product. ([§Chinese Remainder Theorem, ⁋Proposition 6](/en/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="fv0uf" }) These two results are not independent, and in the remainder of this post we examine how they are related. The key point is that the pairwise comaximal condition pulls the natural idempotents of the product ring back into $A$. In the following theorem, $\pi:A\rightarrow\prod_{i=1}^n A/\mathfrak{a}_i$ denotes the morphism

$$x\mapsto (x+\mathfrak{a}_1,\ldots, x+\mathfrak{a}_n)$$

induced by the projections onto the quotients.

::: Theorem 7
Let $A$ be a ring and let $\mathfrak{a}_1,\ldots, \mathfrak{a}_n$ be two-sided ideals of $A$. The following are equivalent.

1. $\pi:A\rightarrow\prod_{i=1}^n A/\mathfrak{a}_i$ is an isomorphism.
2. $\mathfrak{a}_i+\mathfrak{a}_j=A$ for all $i\neq j$, and $\bigcap_i\mathfrak{a}_i=0$.
3. There exists a central complete set of orthogonal idempotents $\{e_1,\ldots, e_n\}$ of $A$ such that $\mathfrak{a}_i=A(1-e_i)$ for all $i$.
:::
::: Proof
We first show that the first condition implies the second. If $\pi$ is an isomorphism, then $\bigcap_i\mathfrak{a}_i=\ker\pi=0$. For a fixed pair $i\neq j$, let $e_i\in A$ be the preimage of the element whose $i$th component is $1+\mathfrak{a}_i$ and whose other components are all $0$. Then the $j$th component gives $e_i\in\mathfrak{a}_j$ and the $i$th component gives $1-e_i\in\mathfrak{a}_i$, so

$$1=(1-e_i)+e_i\in\mathfrak{a}_i+\mathfrak{a}_j$$

and therefore $\mathfrak{a}_i+\mathfrak{a}_j=A$.

Next we show that the second condition implies the third. Since the ideals are pairwise comaximal and $\bigcap_i\mathfrak{a}_i=\ker\pi=0$, [§Chinese Remainder Theorem, ⁋Proposition 6](/en/math/ring_theory/chinese_remainder_theorem#prop6){: data-lid="l8z4r" } implies that $\pi$ is an isomorphism. In the product ring $\prod_i A/\mathfrak{a}_i$, consider the elements

$$\bar{e}_i=(0,\ldots, 0,1,0,\ldots, 0)$$

whose $i$th component is $1+\mathfrak{a}_i$ and whose other components are $0$. A componentwise calculation shows that they form a central complete set of orthogonal idempotents, and since $\pi$ is a ring isomorphism, the elements $e_i:=\pi^{-1}(\bar{e}_i)$ form a central complete set of orthogonal idempotents of $A$. It remains to prove $\mathfrak{a}_i=A(1-e_i)$. Since the $i$th component of $\bar{e}_i$ is $1+\mathfrak{a}_i$, we have $1-e_i\in\mathfrak{a}_i$, and since $\mathfrak{a}_i$ is an ideal, clearly $A(1-e_i)\subseteq\mathfrak{a}_i$. Conversely, let $a\in\mathfrak{a}_i$. The $i$th component of $\pi(a)$ is $0$, and all components of $\bar{e}_i$ except the $i$th are $0$, so $\pi(ae_i)=\pi(a)\bar{e}_i=0$, and since $\pi$ is injective, $ae_i=0$. Therefore

$$a=ae_i+a(1-e_i)=a(1-e_i)\in A(1-e_i)$$

Finally, we show that the third condition implies the first. By [Theorem 5](#thm5){: data-lid="cy95o" }, the central complete set $\{e_1,\ldots, e_n\}$ gives the direct product decomposition $A\cong\prod_i Ae_i$ via the ring isomorphism $x\mapsto (xe_1,\ldots, xe_n)$. For each $i$, the morphism

$$A\rightarrow Ae_i;\quad a\mapsto ae_i$$

is clearly surjective. If $ae_i=0$ then $a=a(1-e_i)$, and conversely $a(1-e_i)e_i=0$, so its kernel is $A(1-e_i)=\mathfrak{a}_i$. Hence $A/\mathfrak{a}_i\cong Ae_i$ via $x+\mathfrak{a}_i\mapsto xe_i$, and composing this isomorphism with the direct product decomposition above yields exactly $\pi$. Therefore $\pi$ is an isomorphism.
:::

Let us apply this to the most familiar case, the ring of integers.

::: Example 8
Let $n=p_1^{a_1}\cdots p_r^{a_r}$ be the prime factorization of $n\geq 2$ (with distinct primes $p_k$), and consider the ideals $\mathfrak{a}_k=p_k^{a_k}\mathbb{Z}/n\mathbb{Z}$ of $A=\mathbb{Z}/n\mathbb{Z}$. In $\mathbb{Z}$, the ideals $p_k^{a_k}\mathbb{Z}$ are pairwise comaximal with intersection $n\mathbb{Z}$, so in $A$ the $\mathfrak{a}_k$ are pairwise comaximal and $\bigcap_k\mathfrak{a}_k=0$. Hence [Theorem 7](#thm7){: data-lid="stdzj" } applies and yields the classical Chinese remainder theorem

$$\mathbb{Z}/n\mathbb{Z}\cong\prod_{k=1}^r\mathbb{Z}/p_k^{a_k}\mathbb{Z}$$

together with the central complete set of orthogonal idempotents of $\mathbb{Z}/n\mathbb{Z}$ corresponding to this decomposition.

Concretely, for $n=6=2\cdot 3$ we have $\mathbb{Z}/6\mathbb{Z}\cong\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/3\mathbb{Z}$. Pull back the two idempotents $\bar{e}_1=(1,0)$, $\bar{e}_2=(0,1)$ of the product ring $\mathbb{Z}/2\mathbb{Z}\times\mathbb{Z}/3\mathbb{Z}$ along this isomorphism. The element of $\mathbb{Z}/6\mathbb{Z}$ corresponding to $(1,0)$ is $3$, and the one corresponding to $(0,1)$ is $4$. Indeed, $3\equiv 1\ (\mathrm{mod}\ 2)$, $3\equiv 0\ (\mathrm{mod}\ 3)$ and $4\equiv 0\ (\mathrm{mod}\ 2)$, $4\equiv 1\ (\mathrm{mod}\ 3)$. These are exactly the idempotents $3,4$ found by hand in [Example 2](#ex2){: data-lid="2w9ke" }.

For a prime $p$ and $a\geq 1$, on the other hand, the ring $\mathbb{Z}/p^a\mathbb{Z}$ has no idempotents other than $0,1$. Indeed, $x^2\equiv x\ (\mathrm{mod}\ p^a)$ is equivalent to $x(x-1)\equiv 0\ (\mathrm{mod}\ p^a)$, and since $x$ and $x-1$ are coprime, $p^a$ must divide exactly one of them. Hence each factor in the above decomposition is indecomposable in the sense of [Theorem 5](#thm5){: data-lid="oe3vf" }, and the direct product decomposition given by the prime factorization is the finest one, which cannot be split any further. That $\mathbb{Z}/4\mathbb{Z}$ has only trivial idempotents, as seen in [Example 2](#ex2){: data-lid="srqzs" }, is a special case of this.
:::

---

**References**

**[AM]** M. F. Atiyah and I. G. Macdonald, *Introduction to commutative algebra*, Addison–Wesley, 1969.  
**[DF]** D. S. Dummit and R. M. Foote, *Abstract algebra*, 3rd ed., Wiley, 2004.  
**[Lam]** T. Y. Lam, *A first course in noncommutative rings*, 2nd ed., Graduate Texts in Mathematics 131, Springer, 2001.
