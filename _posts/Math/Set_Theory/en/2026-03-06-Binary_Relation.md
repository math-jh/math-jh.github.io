---
title: "Binary Relations"
description: "We define a binary relation as a set of ordered pairs, and discuss the existence of the two sets that make up the relation, along with projections, source and target, and domain and image."
excerpt: "The definition of binary relations, projections, domain and image"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/binary_relation


sidebar: 
    nav: "set_theory-en"

date: 2021-08-14

weight: 3
translated_at: 2026-06-02T10:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-31T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Binary Relations

We begin with the definition. There is nothing special about it; it merely gives a name to the *sets of ordered pairs* that appeared in [§Ordered Pairs](/en/math/set_theory/ordered_pair#ordered-pairs){: data-lid="v0g57" } when we explained why ordered pairs are needed.

::: Definition 1
A set $R$ is called a *binary relation* if every element of $R$ is an ordered pair.[^1]
:::

With this definition, equality ($=$) between sets, considered as follows, can no longer be called a binary relation.

::: Example 2
If $=$ were a binary relation between sets, then the set

$$E=\{(A,A)\mid\text{$A$ any set}\}$$

representing it would exist.
:::

If such an $E$ existed, then by the following proposition a universal set would also have to exist, contradicting [§ZFC Axioms, ⁋Example 4](/en/math/set_theory/zfc_axioms#ex4){: data-lid="zvv91" }. Therefore, $=$ defined between all sets cannot be a binary relation.

::: Proposition 3
Let $R$ be a binary relation. Then there exist unique sets $A$, $B$ such that

<ul>
<li> $x\in A$ if and only if there exists some $y$ such that $(x,y)\in R$, and</li>
<li> $y\in B$ if and only if there exists some $x$ such that $(x,y)\in R$.</li>
</ul>
:::
::: Proof
Let $R$ be a binary relation and consider $\bigcup(\bigcup R)$. A direct computation shows that $(x,y)\in R\implies x,y\in\bigcup(\bigcup R)$. Defining $P$ by

> $P(s)$: there exists some $t$ such that $(s,t)\in R$.

we obtain the set

$$A=\left\{x\mid\left(x\in\bigcup\left(\bigcup R\right)\right)\wedge P(x)\right\}$$

which proves the first claim. Similarly, defining the property $Q$ by

> $Q(t)$: there exists some $s$ such that $(s,t)\in R$.

we obtain the set $B$. Moreover, any two sets satisfying one of the conditions above have the same elements, so by extensionality $A$ and $B$ are unique.
:::

As in [§Ordered Pairs, ⁋Definition 7](/en/math/set_theory/ordered_pair#def7){: data-lid="97c39" }, we call these the first and second *projections*, respectively, and write them as $\pr_1R$ and $\pr_2R$.

Sometimes we need to make clear which sets the first and second components of a binary relation belong to. For this purpose, given two sets $A,B$ and a binary relation $R$ satisfying $\pr_1R\subseteq A$, $\pr_2R\subseteq B$, we may regard $R$ as a triple $(R,A,B)$. We then call $A$ the *source* of $R$ and $B$ the *target* of $R$, and we regard $(R,A,B)$ and $(R,A',B')$ as different even though the set $R$ is the same.

::: remark Remark {#rmk}
Let $R$ be a binary relation satisfying the conditions $\pr_1R\subseteq A$, $\pr_2R\subseteq B$ above. By [§Ordered Pairs, ⁋Proposition 9](/en/math/set_theory/ordered_pair#prop9){: data-lid="f7fdx" },

$$R\subseteq \pr_1 R\times\pr_2R\subseteq A\times B$$

so the cartesian product $A\times B$ is the largest binary relation with source $A$ and target $B$.
:::

## Domain and Image of a Binary Relation

::: Definition 4
Consider a binary relation $(R,A,B)$ and a subset $A'\subseteq A$. Then the set of all elements to which elements of $A'$ are related by $R$ is called the *image* of $A'$ under $R$, and is denoted by $R(A')$.
:::

Written as a formula, this definition reads

$$R(A')=\bigcup_{x\in A'} \{y\in B\mid(x,y)\in R\}$$

Strictly speaking, if the target $B$ of the binary relation $R$ is not given, the set $\{y\in B\mid(x,y)\in R\}$ on the right-hand side takes the form

$$\{y\mid(x,y)\in R\}$$

in which, unlike above, the bounding set required by the comprehension schema does not appear in the notation.

One must always watch for issues of this kind when studying set theory. However, our purpose is not to study set theory itself but to prove propositions that will be useful elsewhere, so from now on we will pass over such minor expository issues.

::: Proposition 5
Let $R$ be a binary relation, $A$ any set, and $X$ a subset of $A$. Then $R(X)\subseteq R(A)$.
:::

::: Proof
Let $y\in R(X)$. Then there exists some $x\in X$ such that $(x,y)\in R$. Since $X\subseteq A$, we have $x\in A$, and thus $y\in R(A)$.
:::

By this proposition, for any $A$ we have 

$$R(A)=\pr_2\{z\in R\mid\text{$\pr_1z\in A$}\}\subseteq\pr_2R$$

and therefore $R(A)\subseteq\pr_2R$. In particular, if $A=\emptyset$ then $R(A)=\emptyset$, and more generally if $A\cap\pr_1R=\emptyset$ then $R(A)=\emptyset$. 

If $A=\{x\}$ for some $x$, we can think of $R(A)$ as if it were the value of $R$ at $x$. 

::: Definition 6
For a binary relation $R$, the set $R(\{x\})$ is called the *section* of $R$ at $x$.
:::

This set is also written as $R(x)$, as if it were the value of $R$ at $x$. This *value* is not unique, so $R(x)$ may contain more than one element.

{% interactive Math/Set_Theory/Binary_Relation-1 width="18.56em" alt="Projection, image, and section of R inside A×B" %}

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---

[^1]: In **[Bou]**, such a set is called a *graph*, and a distinction is made between binary relations that have a graph and those that do not. This is not a very common definition, so we follow **[HJJ]** and use the definition above as it stands. This leaves the meaning of the word *relation* somewhat ambiguous, but we will not define it separately.
