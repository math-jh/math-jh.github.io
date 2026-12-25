---
title: "Krull Dimension"
description: "We define the Krull dimension of a ring and the codimension of an ideal. We then discuss the Principal Ideal Theorem, dimension in graded rings, and regular local rings."
excerpt: "Krull dimension via prime chains and its basic properties"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/Krull_dimension
sidebar: 
    nav: "commutative_algebra-en"

date: 2025-01-16
weight: 16
translated_at: 2026-08-27T21:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-06T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Dimension

Over the next few posts, we define the dimension of a ring and examine its properties. The definition itself is not difficult.

::: Definition 1
The *Krull dimension* of a ring $A$, denoted by $\dim A$, is the supremum of the lengths $r$ of descending chains

$$\mathfrak{p}_r\supsetneq \mathfrak{p}_{r-1}\supsetneq\cdots\supsetneq \mathfrak{p}_1\supsetneq \mathfrak{p}_0$$

of prime ideals of $A$. If no such $r$ exists, we define $\dim A=\infty$.
:::

We simply call the Krull dimension of a ring $A$ the dimension of $A$. For example, the only prime ideal of a field $\mathbb{K}$ is $(0)$, so $\mathbb{K}$ is always $0$-dimensional.

More generally, we define the following.

::: Definition 2
For an ideal $\mathfrak{a}$ of a ring $A$, the dimension of $\mathfrak{a}$ is defined by

$$\dim \mathfrak{a}=\dim A/\mathfrak{a}$$

For a prime ideal $\mathfrak{p}$ of $A$, the *codimension* $\codim \mathfrak{p}$ of $\mathfrak{p}$ is defined as the dimension of $A_\mathfrak{p}$; for a general ideal $\mathfrak{a}$, $\codim \mathfrak{a}$ is the minimum of the codimensions of the prime ideals containing $\mathfrak{a}$.

Finally, the dimension and codimension of an arbitrary $A$-module $M$ are defined as the dimension and codimension of $\ann(M)$, respectively.
:::

Note that these definitions assign two dimensions to $\mathfrak{a}$, its dimension as an ideal and its dimension as an $A$-module, and the two may differ. We therefore use the notation $\dim \mathfrak{a}$ only for the dimension of $\mathfrak{a}$ as an ideal of $A$, as defined first in [Definition 2](#def2){: data-lid="fu4uw" }.

By [§Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="kyj3x" }, $\codim \mathfrak{p}$ is equal to the supremum of the lengths of decreasing chains

$$\mathfrak{p}=\mathfrak{p}_r\supsetneq \mathfrak{p}_{r-1}\supsetneq\cdots\supsetneq \mathfrak{p}_1\supsetneq \mathfrak{p}_0$$

starting from the prime ideal $\mathfrak{p}$. Hence we have the inequality

$$\dim \mathfrak{a}+\codim \mathfrak{a}\leq \dim A$$

Despite what the name codimension suggests, the reverse inequality does not hold in general.

For a local ring $(A, \mathfrak{m})$, on the other hand, $\mathfrak{m}$ can always be inserted at the beginning of any chain of prime ideals computing $\dim A$, so we always have $\dim A=\codim \mathfrak{m}$.

## Computing Dimensions

In dimension theory, one mostly considers the case where the ring $A$ is Noetherian. One of the main reasons is that [Theorem 7](#thm7){: data-lid="6waej" } holds only for Noetherian rings. Before computing dimensions in earnest, let us look at a simple example.

The equivalence between the first and third conditions of [§The Jordan-Hölder Theorem, ⁋Theorem 4](/en/math/commutative_algebra/Jordan-Holder_theorem#thm4){: data-lid="yu1m9" } tells us precisely what the $0$-dimensional Noetherian rings are.

::: Corollary 3
For a Noetherian ring $A$, $\dim A =0$ if and only if $A$ is Artinian.
:::

The following proposition shows that, in general, if $\phi:A \rightarrow B$ is integral, then the dimension of an ideal of $B$ is equal to the dimension of its preimage.

::: Proposition 4
Let $\phi: A \rightarrow B$ be integral. Then for any prime ideal $\mathfrak{p}$ of $A$ containing $\ker\phi$, there exists a prime ideal $\mathfrak{q}$ of $B$ such that $\mathfrak{p}=\phi^{-1} \mathfrak{q}$. Moreover, for any ideal $\mathfrak{b}$ of $B$, we have $\dim \mathfrak{b}=\dim \phi^{-1} \mathfrak{b}$.
:::
::: Proof
The first statement is simply [§Integral Extensions and Ideals, ⁋Proposition 1](/en/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="ffffe" }. For the second, since $\phi^{-1}\mathfrak{b}$ is the kernel of the composition $A \rightarrow B \rightarrow B/\mathfrak{b}$, the map $A/\phi^{-1}\mathfrak{b}\hookrightarrow B/\mathfrak{b}$ is also an integral extension. The inequality $\dim \mathfrak{b}\geq \dim \phi^{-1}\mathfrak{b}$ holds by the second statement of [§Integral Extensions and Ideals, ⁋Proposition 1](/en/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="n9pyo" }, and the reverse inequality holds by [§Integral Extensions and Ideals, ⁋Corollary 4](/en/math/commutative_algebra/lying_over_and_going_up#cor4){: data-lid="n2ayk" }.
:::

We now turn our attention to what happens in dimension 1. We first need the following somewhat technical definition.

::: Definition 5
For a prime ideal $\mathfrak{p}\subseteq A$, the *$n$th symbolic power* $\mathfrak{p}^{(n)}$ of $\mathfrak{p}$ is defined by

$$\mathfrak{p}^{(n)}=\{a\in A\mid\text{$ba\in \mathfrak{p}^n$ for some $b\in A\setminus \mathfrak{p}$}\}$$
:::

By definition, $\mathfrak{p}^{(n)}$ is the ideal of $A$ obtained by pulling back $(\mathfrak{p}A_\mathfrak{p})^n$ along the localization $A \rightarrow A_\mathfrak{p}$. Hence elements outside $\mathfrak{p}$ are non-zerodivisors modulo $\mathfrak{p}^{(n)}$, and clearly $\mathfrak{p}^{(n)}A_\mathfrak{p}=(\mathfrak{p}A_\mathfrak{p})^n$. The symbolic powers also form a descending chain

$$A=\mathfrak{p}^{(0)}\supseteq \mathfrak{p}=\mathfrak{p}^{(1)}\supseteq \mathfrak{p}^{(2)}\supseteq \mathfrak{p}^{(3)}\supseteq\cdots$$

We can now prove the following theorem.

::: Theorem 6 (Codimension one Principal Ideal Theorem)
Let $A$ be a Noetherian ring and $a\in A$ any element, and let $\mathfrak{p}$ be minimal among the prime ideals containing the principal ideal $\mathfrak{a}=(a)$. Then $\codim \mathfrak{p}\leq 1$.
:::

::: Proof
It suffices to show that $\codim \mathfrak{q}=0$ for every prime ideal $\mathfrak{q}\subsetneq \mathfrak{p}$. By [§Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="ny1o2" }, this reduces to showing that $\dim A_\mathfrak{q}=0$.

Since $\mathfrak{p}A_\mathfrak{p}$ is the unique maximal ideal of $A_\mathfrak{p}$, it contains the ideals $\mathfrak{q}A_\mathfrak{p}$, $(\mathfrak{q}A_\mathfrak{p})^{(n)}$, and $\mathfrak{a}A_\mathfrak{p}$. In particular, we obtain the two chains

$$\mathfrak{a}A_\mathfrak{p}\subseteq (\mathfrak{q}A_\mathfrak{p})^{(n)}+\mathfrak{a}A_\mathfrak{p}\subseteq \mathfrak{p}A_\mathfrak{p},\qquad \mathfrak{q}A_\mathfrak{p}\subseteq \mathfrak{p}A_\mathfrak{p}$$

Since $\mathfrak{p}A_\mathfrak{p}$ is minimal among the prime ideals containing $\mathfrak{a}A_\mathfrak{p}$, the ring $A_\mathfrak{p}/\mathfrak{a}A_\mathfrak{p}$ is Artinian by [§The Jordan-Hölder Theorem, ⁋Corollary 8](/en/math/commutative_algebra/Jordan-Holder_theorem#cor8){: data-lid="6uki0" }. Hence the descending chain formed from the symbolic powers

$$(\mathfrak{q}A_\mathfrak{p})^{(1)}+\mathfrak{a}A_\mathfrak{p}\supseteq (\mathfrak{q}A_\mathfrak{p})^{(2)}+\mathfrak{a}A_\mathfrak{p}\supseteq\cdots $$

must stabilize, say $(\mathfrak{q}A_\mathfrak{p})^{(n)}+\mathfrak{a}A_\mathfrak{p}= (\mathfrak{q}A_\mathfrak{p})^{(n+1)}+\mathfrak{a}A_\mathfrak{p}$. Then, since

$$(\mathfrak{q}A_\mathfrak{p})^{(n)}\subseteq (\mathfrak{q}A_\mathfrak{p})^{(n)}+\mathfrak{a}A_\mathfrak{p}= (\mathfrak{q}A_\mathfrak{p})^{(n+1)}+\mathfrak{a}A_\mathfrak{p}$$

any $f\in (\mathfrak{q}A_\mathfrak{p})^{(n)}$ can be written in the form

$$f=\alpha a+g,\qquad g\in (\mathfrak{q}A_\mathfrak{p})^{(n+1)}\subseteq (\mathfrak{q}A_\mathfrak{p})^{(n)}$$

so that $\alpha a\in (\mathfrak{q}A_\mathfrak{p})^{(n)}$. Since $\mathfrak{p}$ is minimal among the primes containing $\mathfrak{a}$, we have $a\not\in \mathfrak{q}$, and therefore $\alpha\in (\mathfrak{q}A_\mathfrak{p})^{(n)}$. In other words,

$$(\mathfrak{q}A_\mathfrak{p})^{(n)}=\mathfrak{a}(\mathfrak{q}A_\mathfrak{p})^{(n)}+(\mathfrak{q}A_\mathfrak{p})^{(n+1)}$$

Passing to $A_\mathfrak{p}/(\mathfrak{q}A_\mathfrak{p})^{(n+1)}$, we have

$$(\mathfrak{q}A_\mathfrak{p})^{(n)}=\mathfrak{a}(\mathfrak{q}A_\mathfrak{p})^{(n)}\pmod{(\mathfrak{q}A_\mathfrak{p})^{(n+1)}}$$

and since $a\in \mathfrak{p}A_\mathfrak{p}=J(A_\mathfrak{p})$, [§Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="l8ecd" } gives $(\mathfrak{q}A_\mathfrak{p})^{(n)}=0\pmod{(\mathfrak{q}A_\mathfrak{p})^{(n+1)}}$. That is, $(\mathfrak{q}A_\mathfrak{p})^{(n)}=(\mathfrak{q}A_\mathfrak{p})^{(n+1)}$. Localizing this equality at $\mathfrak{q}$ now gives

$$(\mathfrak{q}A_\mathfrak{q})^{n+1}=(\mathfrak{q}A_\mathfrak{q})^{n}$$

and since $\mathfrak{q}A_\mathfrak{q}=J(A_\mathfrak{q})$, we have $(\mathfrak{q}A_\mathfrak{q})^{n}=0$. By the equivalence of the second and third conditions of [§The Jordan-Hölder Theorem, ⁋Corollary 8](/en/math/commutative_algebra/Jordan-Holder_theorem#cor8){: data-lid="dsjy3" }, the ring $A_\mathfrak{q}=A_\mathfrak{q}/(0)$ is Artinian, and therefore $\dim A_\mathfrak{q}=0$ by [Corollary 3](#cor3){: data-lid="io2lp" }.
:::

Using this, one can prove the following by induction.

::: Theorem 7 (Principal Ideal Theorem)
For a Noetherian ring $A$ and any $a_1,\ldots, a_c\in A$, let $\mathfrak{p}$ be minimal among the prime ideals containing $a_1,\ldots, a_c$. Then $\codim \mathfrak{p}\leq c$. 
:::

Thus the prime ideals of a Noetherian ring satisfy the descending chain condition, and the length of a chain starting at $\mathfrak{p}$ is at most the number of generators of $\mathfrak{p}$. Nevertheless, there exist Noetherian rings of infinite dimension. (**[Nag, Appendix, Example 1]**)

[Theorem 7](#thm7){: data-lid="etgwe" } also has the following converse.

::: Corollary 8
In a Noetherian ring $A$, a prime ideal $\mathfrak{p}$ of codimension $c$ is minimal among the prime ideals containing some ideal generated by $c$ elements. 
:::
::: Proof
Suppose that $\mathfrak{p}$ has codimension $c$. Starting from the zero ideal $(0)$, which is generated by $0$ elements, we construct the desired ideal by choosing elements $x_1,\ldots, x_r$ inductively. Suppose that for some $r$ with $0\leq r< c$ we have constructed the ideal generated by $x_1,\ldots, x_r$. We must then choose some $x_{r+1}\in \mathfrak{p}$ that belongs to none of the minimal prime ideals containing $(x_1,\ldots, x_r)$.

Let $\mathfrak{q}_1,\ldots, \mathfrak{q}_s$ be the minimal prime ideals containing $(x_1,\ldots, x_r)$. By [Theorem 7](#thm7){: data-lid="v73fq" }, each $\mathfrak{q}_i$ has codimension $\leq r$, and since $r< c$, their codimensions are all $< c$. Therefore, $\mathfrak{p}$ cannot be equal to any of them, and in particular $\mathfrak{p}\not\subseteq \bigcup_{i=1}^s \mathfrak{q}_i$. Hence we can choose $x_{r+1}\in \mathfrak{p}\setminus \bigcup_{i=1}^s \mathfrak{q}_i$.

By induction, we obtain $c$ elements $x_1,\ldots, x_c$ of $\mathfrak{p}$. Choose a minimal prime ideal $\mathfrak{q}$ containing $(x_1,\ldots, x_c)$ and contained in $\mathfrak{p}$. Then $\codim \mathfrak{q}\leq c$ by [Theorem 7](#thm7){: data-lid="uypzt" }. On the other hand, since $\mathfrak{q}\subseteq \mathfrak{p}$ and $\codim \mathfrak{p}=c$, we must have $\mathfrak{q}=\mathfrak{p}$.
:::

If $\codim \mathfrak{p}=0$ in the corollary above, then $\mathfrak{p}$ is a minimal prime containing the ideal generated by $0$ elements, that is, the zero ideal. By [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="bdox3" }, such a prime ideal consists only of zerodivisors. Combining this with [Theorem 6](#thm6){: data-lid="u8770" }, we see that if $\mathfrak{p}$ is a minimal prime ideal containing a *non-zerodivisor* $a$, then $\codim \mathfrak{p}=1$. 

In particular, for a minimal prime $\mathfrak{p}$ containing a non-zerodivisor $a$, we have

$$\dim A/\mathfrak{p}+\codim \mathfrak{p}=\dim \mathfrak{p}+\codim \mathfrak{p}\leq \dim A$$

and since $\codim \mathfrak{p}=1$,

$$\dim A/\mathfrak{p}\leq\dim A-1$$

For a Noetherian local ring $(A, \mathfrak{m})$, we have seen that $\dim A=\codim \mathfrak{m}$. Therefore, if $d=\dim A=\codim \mathfrak{m}$, then by [Theorem 7](#thm7){: data-lid="1e8du" } at least $d$ elements are needed to generate $\mathfrak{m}$. 

## Dimension in Graded Rings

We examine some properties that are useful for computing dimension in a graded ring $R = \bigoplus_{d \ge 0} R_d$. Homogeneous ideals were already defined, along with their equivalent characterizations, in [\[Algebraic Structures\] §Graded Rings, ⁋Proposition 6](/en/math/algebraic_structures/graded_rings#prop6){: data-lid="deh0k" }; in particular, a homogeneous ideal contains all homogeneous components of each of its elements. We introduce one more name.

::: Definition 9
A prime ideal $\mathfrak{p}$ of a graded ring $R$ is called a *homogeneous prime ideal* if $\mathfrak{p}$ is a homogeneous ideal.
:::

The key observation for graded rings is that prime ideals containing the irrelevant ideal $\mathfrak{m} = \bigoplus_{d > 0} R_d$ are always homogeneous.

::: Proposition 10
In a graded ring $R$, any prime ideal $\mathfrak{p}$ containing the irrelevant ideal $\mathfrak{m} = \bigoplus_{d > 0} R_d$ is homogeneous.
:::
::: Proof
Let $\mathfrak{p}$ be a prime ideal with $\mathfrak{m} \subseteq \mathfrak{p}$, and consider the *homogenization* of $\mathfrak{p}$

$$\mathfrak{p}^\ast = \langle x \in \mathfrak{p} \mid x \text{ homogeneous}\rangle$$

That this is a graded prime ideal follows immediately from the definition. The key point is that $\mathfrak{p} = \mathfrak{p}^\ast$. Clearly $\mathfrak{m} \subseteq \mathfrak{p}^\ast \subseteq \mathfrak{p}$, so let $x \in \mathfrak{p}$; we show that $x\in \mathfrak{p}^\ast$.

Let $x = \sum_{d} x_d$ be the homogeneous decomposition of $x$. Since $x_+ = \sum_{d > 0} x_d \in \mathfrak{m} \subseteq \mathfrak{p}$, we have $x_0 = x - x_+ \in \mathfrak{p}$. Now $x' = x - x_0 = x_+ \in \mathfrak{p}$, and in the same way one can show that $x_1 \in \mathfrak{p}$. By induction, each $x_d \in \mathfrak{p}$, and therefore $x \in \mathfrak{p}^\ast$.
:::

By [Proposition 10](#prop10){: data-lid="w51kh" }, prime ideals containing the irrelevant ideal $\mathfrak{m}$ are homogeneous. The homogeneous prime ideals not containing $\mathfrak{m}$, on the other hand, correspond to the points of $\operatorname{Proj} R$. We now examine an operation that associates a homogeneous prime ideal to an arbitrary prime ideal.

::: Proposition 11
Let $\mathfrak{p}$ be a prime ideal of a graded ring $R$. The ideal $\mathfrak{p}^\ast$ generated by the homogeneous elements of $\mathfrak{p}$ is the largest homogeneous ideal contained in $\mathfrak{p}$, and it is also a prime ideal.
:::
::: Proof
By definition, $\mathfrak{p}^\ast$ is generated by homogeneous elements, so it is a homogeneous ideal, and since all of its generators belong to $\mathfrak{p}$, we have $\mathfrak{p}^\ast \subseteq \mathfrak{p}$. Now if $\mathfrak{a}\subseteq \mathfrak{p}$ is a homogeneous ideal, then by the third condition of [\[Algebraic Structures\] §Graded Rings, ⁋Proposition 6](/en/math/algebraic_structures/graded_rings#prop6){: data-lid="45e14" }, $\mathfrak{a}$ is generated by homogeneous elements, and since these generators are all homogeneous elements belonging to $\mathfrak{p}$, we have $\mathfrak{a}\subseteq \mathfrak{p}^\ast$. Thus $\mathfrak{p}^\ast$ is the largest homogeneous ideal contained in $\mathfrak{p}$.

We now show that $\mathfrak{p}^\ast$ is prime. First, since $\mathfrak{p}^\ast \subseteq \mathfrak{p}\subsetneq R$, we have $\mathfrak{p}^\ast\neq R$. By the third condition of [§Localization of Graded Rings, ⁋Lemma 2](/en/math/commutative_algebra/localization_of_graded_rings#lem2){: data-lid="1d27h" }, it suffices to show that whenever homogeneous elements $a,b\in R$ satisfy $ab\in \mathfrak{p}^\ast$, either $a\in \mathfrak{p}^\ast$ or $b\in \mathfrak{p}^\ast$. But $ab\in \mathfrak{p}^\ast\subseteq \mathfrak{p}$ and $\mathfrak{p}$ is prime, so $a\in \mathfrak{p}$ or $b\in \mathfrak{p}$; and since $a$ and $b$ are homogeneous, whichever of them lies in $\mathfrak{p}$ is a generator of $\mathfrak{p}^\ast$, and in particular an element of $\mathfrak{p}^\ast$.
:::

For an arbitrary chain of prime ideals $\mathfrak{p}_0 \supsetneq \cdots \supsetneq \mathfrak{p}_s$, we have $\mathfrak{p}_0^\ast \supseteq \cdots \supseteq \mathfrak{p}_s^\ast$, but these inclusions need not be strict. For instance, let $R=\mathbb{K}[\x]$ with the standard grading. Every element of $(\x-1)$ vanishes at $\x=1$, whereas the value of a homogeneous element $c\x^n$ at $\x=1$ is $c$; hence the only homogeneous element belonging to $(\x-1)$ is $0$. Thus both terms of the chain $(\x-1)\supsetneq (0)$ are sent to $(0)$. However, if every term of the chain contains the irrelevant ideal $\mathfrak{m}$, then each term is already homogeneous by [Proposition 10](#prop10){: data-lid="5c40w" }, so the chain is itself a chain of homogeneous prime ideals.

## Regular Local Rings

::: Definition 12
A Noetherian local ring $(A, \mathfrak{m})$ with $d=\dim A$ is called a *regular local ring* if $\mathfrak{m}$ can be generated by exactly $d$ elements.
:::

By [§Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="xkrij" }, the images of $a_1,\ldots, a_d\in \mathfrak{m}$ in $\mathfrak{m}/\mathfrak{m}^2$ generate $\mathfrak{m}/\mathfrak{m}^2$ as an $A/\mathfrak{m}$-vector space if and only if $a_1,\ldots, a_d$ generate $\mathfrak{m}$ as an $A$-module. We will study their properties further at the end of the next post.

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.  
**[Nag]** Masayoshi Nagata. *Local Rings*. Interscience publishers, 1962.

---
