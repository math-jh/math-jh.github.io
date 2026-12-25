---
title: "Cardinals"
description: "After reviewing the axiom of choice and the well-ordering theorem, we compare the sizes of sets using equipotence, explain what cardinals are, and define operations on them. We also treat the Cantor-Bernstein lemma."
excerpt: "The definition of cardinals, equipotence, and the Cantor-Bernstein lemma"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/cardinals
sidebar: 
    nav: "set_theory-en"

date: 2021-09-04
weight: 23
translated_at: 2026-06-02T17:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-03T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Review

We begin with a brief summary of the main topics of the previous posts. We gave a brief construction of the natural numbers, and then defined ordinal numbers and examined their properties. One topic not closely tied to ordinal numbers was well-ordering, which is defined as follows.

::: definition Definition {#def-3}
A totally ordered set $R$ defined on a set $A$ is a *well-ordering* if every non-empty subset $X$ of $A$ has a least element. 
:::

We proved that in fact every set can be given a well-order, and the proof relied on the following *Axiom of Choice*. 

::: misc The Axiom of Choice. {#axiom-choice}
Every set has a choice function.
:::


::: proposition Theorem (Zermelo) {#thm-2}
Every set $A$ can be given a well-order.
:::

::: proposition Theorem (Zorn's lemma) {#thm-1}
Every inductive set has a maximal element.
:::

Of the results proved using these, the one we need in this post is the following.

::: proposition Proposition {#prop-0}
Let $A,B$ be two well-ordered sets. Then at least one of the following holds.
1. There exists an order isomorphism from $A$ to a segment of $B$, or
2. There exists an order isomorphism from $B$ to a segment of $A$.
:::

Finally, we saw that the size of a set can be defined rigorously using ordinal numbers.

In this post, we define the size of a set in a somewhat less rigorous way, and define operations on these sizes. 

## Basic Definitions

Let us begin. The cardinal of a set is its size, that is, a generalization of the number of its elements. However, we have not even defined the natural numbers yet, so we must take a different point of view. Even if we cannot define how large a given set is, we can define when two sets have the same size, as follows.

::: Definition 1
A set $A$ is *equipotent* to a set $B$ if there exists a bijection from $A$ to $B$.
:::

Then

1. For any set $A$, $\id_A$ is a bijection from $A$ to $A$.
2. If there is a bijection $f:A\rightarrow B$ between sets $A,B$, then its inverse $f^{-1}:B\rightarrow A$ is a bijection from $B$ to $A$.
3. The composition of two bijections is also a bijection.

Thus the only condition in the definition of an equivalence relation that fails is that the relation be reflexive *on a specific set $U$*. If we could only get around the fact that there is no universal set, we could regard this relation as an equivalence relation defined on the universal set. 

This is not a rigorous solution, but from now on we proceed as if this problem had been resolved. (See: [Wikipedia, Class](https://en.wikipedia.org/wiki/Class_(set_theory)))

::: Definition 2
A representative of the equivalence class of a set $A$ is called the *cardinal* of $A$, denoted by $\card A$.
:::

Since the empty set is unique, $\card\emptyset$ is precisely $\emptyset$. When dealing with cardinals, we write this set as $\mathbf{0}$. Sets with a single element, such as $\{a\}$ and $\{b\}$, are all equipotent to one another, since $\{(a,b)\}$ is a bijection from $\{a\}$ to $\{b\}$. We write their cardinal as $\mathbf{1}$. These are not yet natural numbers, but we will soon define operations on cardinals and treat them like natural numbers.

Before defining operations, we first define the order relation between cardinals.

::: Definition 3
The relation among cardinals

> $\mathfrak{a}$ is equipotent to a subset of $\mathfrak{b}$.

is an order relation, and we write it as $\mathfrak{a}\leq\mathfrak{b}$.
:::

Of course, we have not verified that this is indeed an order relation, but the only non-trivial part is antisymmetry.

::: Lemma 4 (Cantor-Bernstein)
The relation $\leq$ above is antisymmetric.
:::
::: Proof
Suppose that two cardinals $\mathfrak{a}$ and $\mathfrak{b}$ satisfy $\mathfrak{a}\leq\mathfrak{b}$ and $\mathfrak{b}\leq\mathfrak{a}$.  

Let $i$ be a bijection from $\mathfrak{a}$ to a subset of $\mathfrak{b}$. Then $i(\mathfrak{a})\subseteq\mathfrak{b}$, and $\mathfrak{a}$ and $i(\mathfrak{a})$ are equipotent. It therefore suffices to show that there exists a bijection between $i(\mathfrak{a})$ and $\mathfrak{b}$.  
Since $\mathfrak{b}\leq\mathfrak{a}$, there exists a bijection from $\mathfrak{b}$ to a subset of $\mathfrak{a}$, which can be viewed as an injection from $\mathfrak{b}$ to $\mathfrak{a}$. Since $\mathfrak{a}$ is equipotent to $i(\mathfrak{a})$, composing this injection with a bijection between the two yields an injection from $\mathfrak{b}$ to $i(\mathfrak{a})$. Call it $f$. Now let $C_0=\mathfrak{b}\setminus i(\mathfrak{a})$, define $C_{n+1}=f(C_n)$ inductively, and set $C=\bigcup C_n$. We define $h:\mathfrak{b}\rightarrow i(\mathfrak{a})$ by

$$h(x)=\begin{cases} f(x)&x\in C\\ x&x\not\in C\end{cases}$$

and show that it is a bijection from $\mathfrak{b}$ to $i(\mathfrak{a})$.

{% diagram Math/Set_Theory/Cardinals-1.svg width="25.71em" alt="C_n and f in the proof of the Cantor-Bernstein theorem" %}

First, $h$ is a function from $\mathfrak{b}$ to $i(\mathfrak{a})$. Clearly $h$ is well defined, so we need only verify that its target is $i(\mathfrak{a})$. If $x\in C$, this is clear since $h(x)=f(x)\in i(\mathfrak{a})$. If $x\not\in C$, then $x\not\in C_0$, that is, $x\not\in\mathfrak{b}\setminus i(\mathfrak{a})$, so $x\in i(\mathfrak{a})$ in this case as well.

Moreover, $h$ is injective. Suppose $h(x)=h(y)$. If $x,y\in C$, then $f(x)=f(y)$, and since $f$ is injective, $x=y$. If $x,y\not\in C$, then clearly $x=y$.  
The non-trivial case is when one of them is an element of $C$ and the other is not. Suppose $x\in C$ and $y\not\in C$. Then $x\in C_n$ for some $n$, and in particular $h(x)=f(x)\in C_{n+1}\subseteq C$, so $h(x)\in C$. On the other hand, $h(y)=y$ and $y\not\in C$ by assumption, which contradicts $h(x)=h(y)$. Therefore $x=y$ always holds, and $h$ is injective.

Finally, we show that $h$ is surjective. For any $y\in i(\mathfrak{a})$, either $y\in C$ or $y\not\in C$. If $y\not\in C$, then $h(y)=y$ by the definition of $h$. If $y\in C$, then $y\in C_{n}$ for some $n\geq 1$ (since $y\in C_0=\mathfrak{b}\setminus i(\mathfrak{a})$ is impossible). Thus $y\in f(C_{n-1})$, so there exists $x\in C_{n-1}$ such that $y=f(x)$. This $x$ is also an element of $C$, so $h(x)=f(x)=y$, and therefore $h$ is surjective.
:::

Furthermore, any set of cardinals is a well-ordered set.

::: Theorem 5
Any non-empty set $E$ of cardinals has a least element.
:::
::: Proof
Consider the set $A=\bigcup_{\mathfrak{a}\in E}\mathfrak{a}$. Then every cardinal $\mathfrak{a}\in E$ is a subset of $A$.

By the well-ordering principle, there exists a well-ordering on this set; denote it by $\leq$. Every subset of $A$ is equipotent to a segment of $A$ ([Proposition](#prop-0){: data-lid="md6h3" } in Review). Thus for any cardinal $\mathfrak{a}\in E$, the set of segments of $A$ equipotent to it is non-empty. Since the set $A^\ast$ of all segments of $A$ is well-ordered with respect to $\subseteq$ ([§Properties of Well-Ordered Sets, ⁋Proposition 1](/en/math/set_theory/well_ordering#prop1){: data-lid="ywgfe" }), there is a least such segment. Denote it by $\varphi(\mathfrak{a})$.  
If we show that $\mathfrak{a}\leq\mathfrak{b}$ is equivalent to $\varphi(\mathfrak{a})\subseteq\varphi(\mathfrak{b})$, the proof will be complete, since $A^\ast$ is well-ordered. 

The latter condition clearly implies the former. Conversely, suppose $\mathfrak{a}\leq\mathfrak{b}$, that is, $\mathfrak{a}$ is equipotent to a subset of $\mathfrak{b}=\varphi(\mathfrak{b})$ (equality as cardinals). If $\varphi(\mathfrak{b})\subseteq\varphi(\mathfrak{a})$ and $\varphi(\mathfrak{a})\neq\varphi(\mathfrak{b})$, then some segment of $\varphi(\mathfrak{b})$ would be equipotent to $\mathfrak{a}$, which contradicts the minimality of $\varphi(\mathfrak{a})$; therefore, the two conditions are equivalent.
:::

---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
