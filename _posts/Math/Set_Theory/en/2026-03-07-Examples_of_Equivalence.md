---
title: "Examples of Equivalence Relations"
description: "We look at equivalence relations that arise naturally from functions and define saturation with respect to an equivalence relation. We also treat the canonical decomposition, preimages, quotients, and products of equivalence relations, and the isomorphism theorems."
excerpt: "Examples of equivalence relations, saturation of equivalence relations, and isomorphism theorems"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/examples_of_equivalence
sidebar: 
    nav: "set_theory-en"

date: 2021-08-22
weight: 13
translated_at: 2026-06-27T01:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-04T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we examine examples of equivalence relations that appear in various contexts. 

## Equivalence relation defined by a function

In the previous post, we saw that an equivalence relation $(R,A,A)$ gives rise to a well-defined canonical function $p:A\rightarrow A/R$. The converse also holds: any function can be used to construct an equivalence relation.

::: Proposition 1
Let $A$ be a set and let $f$ be a function with domain $A$. Then the relation ‘$x,y\in A$ and $f(x)=f(y)$’ between $x$ and $y$ is an equivalence relation on $A$.
:::

::: Proof
The given relation is clearly reflexive on $A$. If $f(x)=f(y)$ then $f(y)=f(x)$, and if $f(x)=f(y)$ and $f(y)=f(z)$ then $f(x)=f(z)$, so it is also symmetric and transitive.
:::

::: Definition 2
The equivalence relation in the above proposition is called the *equivalence relation defined by $f$*.
:::

Given an equivalence relation $(R,A,A)$ and the induced map $p:A\rightarrow A/R$, one can verify that applying [Definition 2](#def2){: data-lid="6xbs8" } to $p$ recovers exactly the equivalence relation $R$.

## Equivalence relations compatible with a unary relation

::: Definition 3
Let $(R,A,A)$ be an equivalence relation. A unary relation $P$ is *compatible* with $R$ if $P(x)\wedge (x\sim_{\tiny R}y)\implies P(y)$.
:::

For example, the unary relation 

>$x$ is even

is compatible with the equivalence relation 

>$x-y$ is a multiple of 4.

In terms of equivalence classes, the above definition can be restated as follows.

::: Proposition 4
Let $R$ be an equivalence relation on a set $A$, and let $P$ be a unary relation compatible with $R$. Then the condition that $t\in A/R$ and $P(x)$ holds for some $x\in t$ is equivalent to the condition that $t\in A/R$ and $P(x)$ holds for all $x\in t$.
:::

::: Proof
In other words, 

> When $P$ is compatible with $R$, if even a single element of an equivalence class satisfies $P$, then so does every element of that class.

This is exactly the definition of a compatible unary relation. 

The converse is obvious. Suppose that $P(a)$ holds for some $a\in t$, where $t\in A/R$. Every $x\in t$ satisfies $a\sim_{\tiny R}x$, so $P(x)$ holds.
:::

## Saturation of an equivalence relation

::: Definition 5
Let $R$ be an equivalence relation on $A$ and let $X$ be a subset of $A$. We say that $X$ is *saturated* with respect to $R$ if the unary relation $x\in X$ is compatible with $R$.
:::

{% diagram Math/Set_Theory/Examples_of_Equivalence-1.svg width="28.8em" alt="saturated_set" %}

<cap>A saturated subset (left) and a non-saturated subset (right) for a given quotient set (above)</cap>

By the above definition, a set $X$ can be $R$-saturated only if $x\in X$ implies $R(x)\subseteq X$. Therefore, an $R$-saturated subset $X$ is a set that can be written as $\bigcup_{x\in B}R(x)$ for some subset $B\subseteq A$. The following two results are easily verified from this.

1. If $(A_i)_{i\in I}$ is a family of $R$-saturated subsets, then so are $\bigcup_{i\in I} A_i$ and $\bigcap_{i\in I} A_i$.
2. If $X\subseteq A$ is $R$-saturated, then so is $A\setminus X$.

Now consider the canonical projection $p:A\rightarrow A/R$ and $X\subseteq A$. By [§Operations on Binary Relations, ⁋Proposition 7](/en/math/set_theory/operation_of_binary_relations#prop7){: data-lid="vuhuz" }, we obtain

$$p^{-1}(p(X))\supseteq X$$

The reverse inclusion does not hold in general, but it does when $X$ is $R$-saturated. In that case $p^{-1}(\left\{p(x)\right\})\subseteq X$ for each $x\in X$, so

$$p^{-1}(p(X))=\bigcup_{x\in X}p^{-1}(\left\{p(x)\right\})\subseteq X$$

holds.

Even if $X$ is not $R$-saturated, the set $p^{-1}(p(X))$ is. To see this, let $x\in p^{-1}(p(X))$ be arbitrary, and let $x'$ be any element satisfying $x\sim_{\tiny R} x'$. Then

$$x\sim_{\tiny R} x'\iff p(x)=p(x')$$

and since $p(x)\in p(X)$ by assumption, we obtain $x'\in p^{-1}(p(X))$. Moreover, if $X'$ is an $R$-saturated subset containing $X$, then

$$X'=p^{-1}(p(X'))\supseteq p^{-1}(p(X))$$

so $p^{-1}(p(X))$ is the smallest $R$-saturated subset containing $X$. We call this the *saturation* of $X$.

## Canonical decomposition

::: Definition 6
For an equivalence relation $(R,A,A)$ and a function $f$ with domain $A$, we say that $f$ is *compatible* with $R$ if the unary relation $y=f(x)$ in $x$ is compatible with $R$.
:::

That is, for $f$ to be compatible with $R$, its restriction to each equivalence class must be constant. Applying [§Retraction and Section, ⁋Proposition 4](/en/math/set_theory/retraction_and_section#prop4){: data-lid="sb26q" }, we obtain the following.

::: Proposition 7
Consider an equivalence relation $(R,A,A)$ and the canonical map $p:A\rightarrow A/R$. Then $f:A\rightarrow B$ is compatible with $R$ if and only if $f=h\circ p$ for some $h:A/R\rightarrow B$.
:::

That is, the following diagram commutes.

{% diagram Math/Set_Theory/Examples_of_Equivalence-2.svg width="6.78em" alt="induced_injection" %}

Here $h$ is uniquely determined by $h=f\circ s$, where $s$ is a section of $p$.

In particular, suppose $R$ is the equivalence relation defined by $f$. ([Definition 2](#def2){: data-lid="mo9f0" }) We can then consider the following diagram.

{% diagram Math/Set_Theory/Examples_of_Equivalence-3.svg width="12.68em" alt="canonical_decomposition" %}

Here $\tilde{f}$ is the function obtained by restricting the codomain $B$ of $f$ to $f(A)$, and $j$ is the canonical injection. Since the diagram commutes, we obtain the equation

$$f=j\circ\tilde{f}=j\circ h\circ p$$

If $h(t)=h(t')$ for some $t, t'\in A/R$, then for $x\in t$ and $x'\in t'$ we have $f(x)=f(x')$, so $x\sim_{\tiny R}x'$ and hence $t=t'$. Thus $h$ is injective. Since the codomain of $h$ has been restricted to the image of $f$, $h$ is also surjective. Therefore $h$ is bijective, and we call the above equation the *canonical decomposition* of $f$.

Suppose in addition that an equivalence relation $S$ is given on the codomain $B$. Then we first obtain the following diagram.

{% diagram Math/Set_Theory/Examples_of_Equivalence-4.svg width="8.06em" alt="induced_mapping_of_equivalence" %}

If $q\circ f$ is compatible with $R$, then we say that $f$ is *$(R,S)$-compatible*. By [Proposition 7](#prop7){: data-lid="t2li2" }, this is in turn equivalent to the existence of $h:A/R\rightarrow B/S$ such that $h\circ p=q\circ f$.

## Preimage of an equivalence relation

Let $f:A\rightarrow B$ be a function, and consider an equivalence relation $(S,B,B)$ and the canonical map $p:B\rightarrow B/S$.

{% diagram Math/Set_Theory/Examples_of_Equivalence-5.svg width="6.67em" alt="inverse_image_of_equivalence" %}

This naturally defines a function $p\circ f:A\rightarrow B/S$, and the equivalence relation that it defines via [Definition 2](#def2){: data-lid="nzq4s" } is called the *preimage* of $S$ under $f$.

## Quotient of an equivalence relation

The following definition was already mentioned in [§Equivalence Relations, ⁋Example 5](/en/math/set_theory/equivalence_relations#ex5){: data-lid="hgmn7" }.

::: Definition 8
For two equivalence relations $R,S$ defined on a set $A$, we say that $S$ is *finer* than $R$ if $x\sim_{\tiny S}y\implies x\sim_{\tiny R}y$ always holds.
:::

Let $R,S$ be two equivalence relations on a set $A$, and suppose that $S$ is finer than $R$.

{% diagram Math/Set_Theory/Examples_of_Equivalence-6.svg width="8.22em" alt="third_iso_1" %}

Then the function $p_S$ is surjective, and $p_S(x)=p_S(y)\implies p_R(x)=p_R(y)$ always holds. Therefore, there exists a unique $h:A/S \rightarrow A/R$ such that $p_R=h\circ p_S$. ([§Retraction and Section, ⁋Proposition 4](/en/math/set_theory/retraction_and_section#prop4){: data-lid="5ctdq" }) We call the equivalence relation that $h$ defines on $A/S$ the *quotient* of $R$ by $S$, and denote it by $R/S$. The canonical decomposition of $h$ gives the diagram

{% diagram Math/Set_Theory/Examples_of_Equivalence-7.svg width="18.16em" alt="third_iso_2" %}

in which, in particular, $k$ is a bijection.

## Product of equivalence relations

Finally, let $(R,A,A)$ and $(R',A',A')$ be two equivalence relations, and define the relation $(S, A\times A', A\times A')$ as follows.

> $u\sim_{\tiny S}v$ means that there exist $x$, $x'$, $y$, $y'$ such that $u=(x,x')$, $v=(y,y')$ and $x\sim_{\tiny R}y$, $x'\sim_{\tiny R'}y'$.

Let $u=(x,x'),v=(y,y'),w=(z,z')$ be elements of $A\times A'$. Then

- Clearly $u\sim_{\tiny S}u$ always holds, since $x\sim_{\tiny R}x$ and $x'\sim_{\tiny R'}x'$.
- If $u\sim_{\tiny S}v$, then $x\sim_{\tiny R}y$ and $x'\sim_{\tiny R'}y'$, so $y\sim_{\tiny R}x$ and $y'\sim_{\tiny R'}x'$, and therefore $v\sim_{\tiny S}u$.
- Suppose $u\sim_{\tiny S}v$ and $v\sim_{\tiny S}w$. Then $x\sim_{\tiny R}y,x'\sim_{\tiny R'}y',y\sim_{\tiny R}z,y'\sim_{\tiny R'}z'$ all hold. From $x\sim_{\tiny R}y$ and $y\sim_{\tiny R}z$ we get $x\sim_{\tiny R}z$, and from $x'\sim_{\tiny R'}y'$ and $y'\sim_{\tiny R'}z'$ we get $x'\sim_{\tiny R'}z'$. That is, $u\sim_{\tiny S}w$ holds.

Therefore $S$ is an equivalence relation. We call it the *product* of $R$ and $R'$, and denote it by $R\times R'$.

Now let $f:A\rightarrow B$ and $f':A'\rightarrow B'$ be functions, and let $R$ and $R'$ be the equivalence relations induced by $f$ and $f'$, respectively. Then $f\times f':A\times A'\rightarrow B\times B'$ is well defined, and this function defines an equivalence relation on $A\times A'$. If we temporarily denote this equivalence relation by $S$, then for any $u=(x,x'),v=(y,y')\in A\times A'$,

$$\begin{aligned}u\sim_{\tiny S}v&\iff (f\times f')(u)=(f\times f')(v)\iff (f(x),f'(x'))=(f(y),f'(y'))\\
&\iff (f(x)=f(y))\wedge(f'(x')=f'(y'))\iff (x\sim_{\tiny R}y)\wedge(x'\sim_{\tiny R'}y')\\&\iff u\sim_{\tiny R\times R'}v\end{aligned}$$

so $S=R\times R'$. The image of $A\times A'$ under $f\times f'$ equals $f(A)\times f'(A')$, so the canonical decomposition of $f\times f'$ gives a bijection between $(A\times A')/(R\times R')$ and $f(A)\times f'(A')$.

{% diagram Math/Set_Theory/Examples_of_Equivalence-8.svg width="26.10em" alt="canonical_bijection_between_product" %}

Next, consider the following diagram.

{% diagram Math/Set_Theory/Examples_of_Equivalence-9.svg width="20.61em" alt="canonical_bijection_between_product_2" %}

Here, $A/R\rightarrow f(A)$ and $A'/R'\rightarrow f'(A')$ are the bijections obtained from the canonical decompositions of $f$ and $f'$, respectively. Therefore, the function $(A/R)\times (A'/R')\rightarrow f(A)\times f'(A')$ induced by them is also a bijection.

Suitable compositions of the two bijections obtained above and their inverses give bijections between $(A\times A')/(R\times R')$ and $(A/R)\times(A'/R')$. These bijections are also called canonical.

---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
