---
title: "Blowup Algebras"
description: "We define the associated graded ring and the blowup algebra of an ideal of a ring. Using filtrations and stable filtrations, we prove the Artin-Rees lemma and the Krull intersection theorem."
excerpt: "Associated graded rings and the Artin-Rees lemma"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/blowup_algebra
sidebar: 
    nav: "commutative_algebra-en"

date: 2024-10-20
weight: 11
translated_at: 2026-08-27T20:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-05T19:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we fix an ideal $\mathfrak{a}$ of a ring $A$ and define two graded $A$-algebras built from it.

## Associated graded module

::: Definition 1
The *associated graded ring* of a ring $A$ with respect to $\mathfrak{a}$ is defined by

$$\gr_\mathfrak{a}A= A/\mathfrak{a}\oplus \mathfrak{a}/\mathfrak{a}^2\oplus\cdots$$
:::

The multiplication on $\gr_\mathfrak{a}A$ is defined as follows. Given $a\in \mathfrak{a}^k/\mathfrak{a}^{k+1}$ and $b\in \mathfrak{a}^l/\mathfrak{a}^{l+1}$, choose representatives $\tilde{a}\in \mathfrak{a}^k, \tilde{b}\in \mathfrak{a}^l$ of $a,b$, respectively. The product $ab$ is then the class of $\tilde{a}\tilde{b}$ in $\mathfrak{a}^{k+l}/\mathfrak{a}^{k+l+1}$.

::: Lemma 2
The multiplication on $\gr_\mathfrak{a}A$ defined above is well defined.
:::
::: Proof
Suppose we choose different representatives $\tilde{a}',\tilde{b}'$, and write $\tilde{a}'=\tilde{a}+x,\tilde{b}'=\tilde{b}+y$ for some $x\in \mathfrak{a}^{k+1}$ and $y\in \mathfrak{a}^{l+1}$. Then

$$\tilde{a}'\tilde{b}'=\tilde{a}\tilde{b}+y\tilde{a}+x\tilde{b}+xy$$

where $x\tilde{b},y\tilde{a}\in \mathfrak{a}^{k+l+1}$ and $xy\in \mathfrak{a}^{k+l+2}\subseteq \mathfrak{a}^{k+l+1}$, so both products represent the same class.
:::

To generalize this to $A$-modules, we make the following definition.

::: Definition 3
Let $A$ be a ring, $\mathfrak{a}$ an ideal of $A$, and $M$ an $A$-module. A filtration

$$M=M_0\supseteq M_1\supseteq\cdots$$

is called an *$\mathfrak{a}$-filtration* if $\mathfrak{a}M_k\subseteq M_{k+1}$ for every $k$. If in addition there exists some $n$ such that $\mathfrak{a}M_k=M_{k+1}$ whenever $k>n$, the filtration is said to be *$\mathfrak{a}$-stable*.

For an $\mathfrak{a}$-filtration

$$\mathcal{J}:\quad M=M_0\supseteq M_1\supseteq\cdots$$

the *associated graded module* of $M$ with respect to $\mathcal{J}$ is defined by

$$\gr_\mathcal{J}M=M/M_1\oplus M_1/M_2\oplus\cdots$$
:::

The associated graded module $\gr_\mathcal{J}M$ carries a $\gr_\mathfrak{a}A$-module structure. Given $a\in \mathfrak{a}^k/\mathfrak{a}^{k+1}$ and $x\in M_l/M_{l+1}$, choose representatives $\tilde{a}\in \mathfrak{a}^k$, $\tilde{x}\in M_l$ and take the class of $\tilde{a}\tilde{x}$ in $M_{k+l}/M_{k+l+1}$. A computation similar to that of [Lemma 2](#lem2){: data-lid="xnj0s" } shows that this is well defined. In particular, when $M=A$ and the $M_i$ are ideals of $A$ satisfying $M_iM_j\subseteq M_{i+j}$ for all $i,j$, $\gr_\mathcal{J}A$ also carries a ring structure, just as in [Definition 1](#def1){: data-lid="va2wz" }. This ring is likewise called the associated graded ring with respect to the filtration $\mathcal{J}$.

The following now holds.

::: Proposition 4
Let $M$ be a finitely generated module with an $\mathfrak{a}$-stable filtration $\mathcal{J}$, and suppose that every term $M_k$ of $\mathcal{J}$ is a finitely generated submodule of $M$. Then $\gr_\mathcal{J}M$ is a finitely generated $\gr_\mathfrak{a}A$-module.
:::
::: Proof
Since $\mathcal{J}$ is an $\mathfrak{a}$-stable filtration, there exists some $n$ such that $\mathfrak{a}M_k=M_{k+1}$ for all $k>n$. For such $k$, we have $(\mathfrak{a}/\mathfrak{a}^2)(M_k/M_{k+1})=M_{k+1}/M_{k+2}$. Therefore generators of the components

$$M_0/M_1, M_1/M_2,\ldots, M_{n+1}/M_{n+2}$$

of $\gr_\mathcal{J}M$ together generate all of $\gr_\mathcal{J}M$. The claim now follows from the assumption that each $M_i$ is finitely generated.
:::

## Blowup algebras

::: Definition 5
For a ring $A$ and an ideal $\mathfrak{a}$, the *blowup algebra* of $\mathfrak{a}$ in $A$ is the graded $A$-algebra

$$\Bl_\mathfrak{a}A=A\oplus \mathfrak{a}\oplus \mathfrak{a}^2\oplus\cdots\cong A[t \mathfrak{a}]\subseteq A[t]$$
:::

Then $\mathfrak{a}\Bl_\mathfrak{a}A=\bigoplus_{n\geq 0}\mathfrak{a}^{n+1}$, so $\Bl_\mathfrak{a}A/\mathfrak{a}\Bl_\mathfrak{a}A=\gr_\mathfrak{a}A$. More generally, for any $A$-module $M$ and any $\mathfrak{a}$-filtration $\mathcal{J}: M_0\supseteq M_1\supseteq\cdots$, define

$$\Bl_\mathcal{J}M =M\oplus M_1\oplus\cdots$$

Since $\mathfrak{a}^kM_l\subseteq M_{k+l}$, $\Bl_\mathcal{J}M$ is a graded $\Bl_\mathfrak{a}A$-module. The following holds.

::: Proposition 6
Let $A$ be a Noetherian ring and let $M$ be a finitely generated $A$-module. An $\mathfrak{a}$-filtration $\mathcal{J}$ of $M$ is $\mathfrak{a}$-stable if and only if $\Bl_\mathcal{J}M$ is finitely generated as a $\Bl_\mathfrak{a}A$-module.
:::
::: Proof
First, suppose that $\Bl_\mathcal{J}M$ is finitely generated. Then there exists some $n$ such that the generators are all contained in the first $n$ terms of $\Bl_\mathcal{J}M$. Writing each generator as a sum of homogeneous elements, we see that $\Bl_\mathcal{J}M$ is generated by these homogeneous elements, and hence that $\mathcal{J}$ is $\mathfrak{a}$-stable. The argument also works in the opposite direction.
:::

## Artin-Rees Lemma

We now prove the Artin-Rees lemma, which is very useful.

::: Lemma 7 (Artin-Rees)
Fix a Noetherian ring $A$, an ideal $\mathfrak{a}\subseteq A$, a finitely generated $A$-module $M$, and a submodule $M'$ of $M$. If

$$\mathcal{J}:\quad M=M_0\supseteq M_1\supseteq\cdots$$

is an $\mathfrak{a}$-stable filtration, then the induced filtration

$$\mathcal{J}':\quad M'\supseteq M'\cap M_1\supseteq M'\cap M_2\supseteq\cdots$$

is also $\mathfrak{a}$-stable.
:::
::: Proof
Since $\mathcal{J}$ is $\mathfrak{a}$-stable, $\Bl_\mathcal{J}M$ is finitely generated as a $\Bl_\mathfrak{a}A$-module. On the other hand, $\Bl_\mathfrak{a}A$ is a finitely generated $A$-algebra and $A$ is Noetherian, so $\Bl_\mathfrak{a}A$ is also Noetherian by [§Basic Notions, ⁋Corollary 13](/en/math/commutative_algebra/basic_notions#cor13){: data-lid="6z38n" }. Therefore the submodule $\Bl_{\mathcal{J}'}M'$ of $\Bl_\mathcal{J}M$ is also finitely generated, and applying [Proposition 6](#prop6){: data-lid="eqdco" } again yields the desired result.
:::

::: Corollary 8 (Krull intersection theorem)
Fix a Noetherian ring $A$, an ideal $\mathfrak{a}$ of $A$, and a finitely generated $A$-module $M$. Then the following hold.

1. There exists $a\in \mathfrak{a}$ such that $(1-a)\left(\bigcap_1^\infty \mathfrak{a}^i M\right)=0$.
2. If $\mathfrak{a}$ is a proper ideal and $A$ is a domain or a local ring, then $\bigcap \mathfrak{a}^i=0$.
:::
::: Proof
Consider the $\mathfrak{a}$-stable filtration

$$M\supseteq \mathfrak{a}M \supseteq \mathfrak{a}^2 M\supseteq\cdots$$

of $M$. By [Lemma 7](#lem7){: data-lid="yb442" }, the filtration

$$\left(\bigcap \mathfrak{a}^iM\right) \cap M\supseteq \left(\bigcap \mathfrak{a}^iM\right)\cap \mathfrak{a}M \supseteq \left(\bigcap \mathfrak{a}^iM\right) \cap \mathfrak{a}^2 M\supseteq\cdots$$

is also $\mathfrak{a}$-stable. That is, there exists some $n$ such that for all $p>n$,

$$\mathfrak{a}\left(\left(\bigcap \mathfrak{a}^iM\right)\cap \mathfrak{a}^p M\right)=\left(\bigcap \mathfrak{a}^iM\right)\cap \mathfrak{a}^{p+1} M$$

holds. Simplifying both sides, we obtain

$$\mathfrak{a}\left(\bigcap \mathfrak{a}^iM\right)=\left(\bigcap \mathfrak{a}^iM\right)$$

Since $A$ is Noetherian and $M$ is finitely generated, $\bigcap \mathfrak{a}^iM$ is also finitely generated, so the first result follows from [§Integral Extensions, ⁋Lemma 7](/en/math/commutative_algebra/integral_extension#lem7){: data-lid="yt9m7" }.

To prove the second result, set $M=A$. It suffices to show that $1-a$ is not a zerodivisor for the element $a$ obtained in the first result. Since $\mathfrak{a}$ is a proper ideal of $A$, we have $1-a\neq 0$, so there is nothing more to prove when $A$ is a domain. If $A$ is a local ring, then $\mathfrak{a}$ is contained in the (unique) maximal ideal $\mathfrak{m}$ of $A$, so $a\in \mathfrak{m}$ and $1-a$ must be a unit.
:::

Finally, we make the following definition.

::: Definition 9
Suppose we are given an $\mathfrak{a}$-filtration

$$\mathcal{J}:\qquad M=M_0\supseteq M_1\supseteq\cdots$$

on an $A$-module $M$, and its associated graded module $\gr_\mathcal{J}M$. Then for any $x\in M$, the *initial form* $\initial(x)$ of $x$ is defined by

$$\initial(x)=x+M_{k+1}\quad\text{in $M_k/M_{k+1}$,}\qquad\text{where $k$ is the greatest integer satisfying $x\in M_k$}$$

If $x\in\bigcap_k M_k$, no such $k$ exists, and in this case we set $\initial(x)=0$.
:::

In this situation, let $M'\subseteq M$ be an arbitrary $A$-submodule. Viewing $\gr_\mathcal{J}M$ as a $\gr_\mathfrak{a}A$-module, we define $\initial(M')$ to be the $\gr_\mathfrak{a}A$-submodule of $\gr_\mathcal{J}M$ generated by the elements $\initial(x)$ for $x\in M'$.

::: Example 10
Let $A=\mathbb{K}[\x,\y]$ and $\mathfrak{a}=(\x,\y)$. Then $\gr_\mathfrak{a}A$ is a graded ring whose grading is given by the degree of polynomials. Now set $M=A$, and consider the $A$-submodule (that is, the ideal of $A$) $\mathfrak{b}=(\x^2, \y^2)$ of $M$. Every element of $\mathfrak{b}$ is of the form

$$f(\x,\y)\x^2+g(\x,\y)\y^2$$

and therefore $\initial(\mathfrak{b})$ is the homogeneous ideal of $\gr_\mathfrak{a}A$ generated by $\x^2, \y^2$.
:::

In general, however, $\initial(M')$ is not generated by the initial forms of the generators of $M'$. For instance, with $A$ and $\mathfrak{a}$ as above, let $\mathfrak{c}=(\x^2-\y^3, \x\y)$. The initial forms of the two generators are $\x^2$ and $\x\y$, respectively. Since $\x(\x\y)-\y(\x^2-\y^3)=\y^4$, we have $\y^4\in \mathfrak{c}$, and therefore $\initial(\y^4)=\y^4$ belongs to $\initial(\mathfrak{c})$. But every element of $(\x^2,\x\y)$ is divisible by $\x$, so $\y^4$ does not belong to this ideal.

::: Corollary 11
Let $A$ be a Noetherian local ring and let $\mathfrak{a}$ be a proper ideal of $A$. If $\gr_\mathfrak{a}A$ is a domain, then so is $A$.
:::
::: Proof
Suppose that $ab=0$ in $A$; it suffices to show that $a=0$ or $b=0$. We must have $\initial(a)\initial(b)=0$ in $\gr_\mathfrak{a}A$, so $\initial(a)$ or $\initial(b)$ is $0$. Since $\bigcap \mathfrak{a}^n=0$ by [Corollary 8](#cor8){: data-lid="n7v5o" }, it follows that $a=0$ or $b=0$.
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.

---
