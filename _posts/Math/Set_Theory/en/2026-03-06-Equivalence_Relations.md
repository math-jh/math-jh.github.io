---
title: "Equivalence Relations"
description: "We define equivalence relations as relations that are symmetric, transitive, and reflexive, and study their basic properties. We look at examples of equivalence relations on a set, and prove that three conditions together characterize when a binary relation is an equivalence relation."
excerpt: "The definition of equivalence relations, a characterization by three conditions, and partitions"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/equivalence_relations
sidebar: 
    nav: "set_theory-en"

date: 2021-08-22
weight: 12
translated_at: 2026-06-02T14:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-02T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now turn to equivalence relations.

## Definition of Equivalence Relations

::: Definition 1
A binary relation $(R,A,A)$ is called *symmetric* if $x\mathrel{R}y$ implies $y\mathrel{R}x$. If

$$(x\mathrel{R}y)\wedge(y\mathrel{R}z)\implies  x\mathrel{R}z$$

holds, we call it *transitive*. Finally, if $x\mathrel{R}x$ for all $x$, then $R$ is said to be *reflexive* on $A$. A relation $R$ that is reflexive, symmetric, and transitive is called an *equivalence relation*.
:::

From now on, we write $x\sim_{\tiny R}y$ when $R$ is an equivalence relation. When there is no risk of confusion, we also write $x\sim y$ or $x\equiv y$.

::: Example 2
On a given set $A$, the relation $x=y$ is an equivalence relation, and in this case $R$ equals the set $\Delta_A$. One can also easily check that the relation ‘$x\in A$ and $y\in A$’ is an equivalence relation on $A$. The set representing this relation is exactly $A\times A$.

Now consider an arbitrary equivalence relation $R$ on $A$. Since $R$ is reflexive, $\Delta_A\subseteq R$, and the inclusion $R\subseteq A\times A$ is obvious. Therefore, the first of the two examples above is the smallest equivalence relation that can be defined on $A$, and the second is the largest.
:::

In terms of formulas, equivalence relations can be described as follows.

::: Proposition 3
A binary relation $(R,A,A)$ is an equivalence relation if and only if it satisfies the following three conditions.

$$\pr_1R=A,\qquad R=R^{-1},\qquad R\circ R=R$$
:::
::: Proof
First, assume that $R$ is an equivalence relation.  
- For all $x\in A$, we have $(x,x)\in R$, so $\pr_1R=A$.  
- Since $R$ is symmetric, $x\sim_{\tiny R} y\iff y\sim_{\tiny R}x$, and therefore
    
    $$(x,y)\in R\iff (y,x)\in R\iff (x,y)\in R^{-1}\tag{1}$$

    from which $R=R^{-1}$ follows. 
- Finally, we must show that $R\circ R=R$. First, let $(x,y)\in R$ be arbitrary. Since $R$ is reflexive, $(x,x)\in R$, and from $(x,x)\in R$ and $(x,y)\in R$ we obtain $(x,y)\in R\circ R$. Conversely, let $(x,y)\in R\circ R$ be arbitrary. Then there exists some $z\in A$ such that $(x,z)\in R$ and $(z,y)\in R$, and by the transitivity of $R$, we have $(x,y)\in R$. 

Now suppose that $R$ is a binary relation satisfying the three given conditions.

- Since $R=R^{-1}$, reversing the argument in (1) shows that $R$ is symmetric.
- Assume that $x\mathrel{R}y$ and $y\mathrel{R}z$. Then $(x,z)\in R\circ R=R$, so $R$ is transitive.
- Finally, since $\pr_1R=A$, there exists some $y\in A$ such that $(x,y)\in R$. Since $R$ is symmetric, $y\mathrel{R}x$ also holds, and by transitivity $(x\mathrel{R}y)\wedge(y\mathrel{R}x)\implies x\mathrel{R}x$. That is, $R$ is reflexive.
:::

In this post we study the key properties of equivalence relations, and in the next post we look at equivalence relations that arise in various situations.

## Equivalence Relations and Partitions

::: Definition 4
Consider an equivalence relation $(R,A,A)$. For any $x\in A$, the section $R(x)$ at $x$ is called the *equivalence class* of $x$ in $R$. The collection of these equivalence classes is called the *quotient set* of $R$, and is denoted by $A/R$.
:::

By definition, $R(x)$ is the collection of elements regarded as equivalent to $x$ under the equivalence relation $R$. The equivalence class containing $x$ is often written as $[x]_R$. When there is no risk of confusion, the set $A/R$ of equivalence classes is also denoted by $A/\mathord{\sim}$.

{% diagram Math/Set_Theory/Equivalence_Relations-1.svg width="40em" alt="Quotient_set" %}

<cap>The set $A$ (left), the equivalence relation $R$ defined on it (center), and the quotient set $A/R$ (right). Each element of $A/R$ is the equivalence class $[x]_R$ in the middle diagram.</cap>

::: Example 5
We have already seen that $x=y$ is an equivalence relation on a set $A$. For this relation, the equivalence class of $x$ is the set $\{x\}$. In the same example, the relation ‘$x\in A$ and $y\in A$’ was also an equivalence relation, and in this case the equivalence class of $x$ is the whole of $A$. 

In [Example 2](#ex2){: data-lid="9b85j" } we said that $\Delta_A$ is the *smallest* and $A\times A$ is the *largest*. Rather than comparing them by inclusion as sets, however, it is more common to take the point of view above and say that $\Delta_A$ is the *finest* equivalence relation and $A\times A$ is the *coarsest* equivalence relation. ([§Sum of Sets, ⁋Definition 1](/en/math/set_theory/sum_of_sets#def1){: data-lid="b35w2" })
:::

::: Lemma 6
For an equivalence relation $(R,A,A)$, define $p:A\rightarrow A/R$ by $x\mapsto [x]_R$. Then $p$ is a function, and $x\sim_{\tiny R} y$ if and only if $p(x)=p(y)$.
:::
::: Proof
It is not difficult to show that $p$ defined in this way is indeed a function, so we only prove the equivalence here.

First, assume that $x\sim_{\tiny R} y$. Then $y\in [x]_R=R(x)$, so $\{y\}\subseteq R(x)$, and therefore by [§Binary Relations, ⁋Proposition 5](/en/math/set_theory/binary_relation#prop5){: data-lid="lz312" }, [§Operations on Binary Relations, ⁋Proposition 6](/en/math/set_theory/operation_of_binary_relations#prop6){: data-lid="rgctz" }, and [Proposition 3](#prop3){: data-lid="yynpx" }

$$R(y)\subseteq R(R(x))=(R\circ R)(x)=R(x)$$

holds. Since $R$ is an equivalence relation, we may interchange the roles of $x$ and $y$, and thus $R(x)=R(y)$.

Conversely, if $[x]_R=[y]_R$, then $x\in [x]_R=[y]_R$ gives $y\sim_{\tiny R} x$, which proves the lemma.
:::

The function $p$ above is called the canonical projection. The subset $[x]_R\subseteq A$ is the preimage under $p$ of the element $[x]_R\in A/R$ of the quotient set, so the equivalence classes are disjoint. Moreover, since $R$ is reflexive, every $x\in A$ belongs to $[x]_R$, so the equivalence classes are all nonempty and their union is the whole of $A$. That is, the equivalence relation $(R,A,A)$ induces a partition of $A$. ([§Sum of Sets, ⁋Definition 4](/en/math/set_theory/sum_of_sets#def4){: data-lid="mdpjf" })

The following proposition shows that the converse also holds.

::: Proposition 7
Let $(A_i)_{i\in I}$ be a partition of $A$. Then

> there exists some $i$ such that $x,y\in A_i$

is an equivalence relation in $x$ and $y$.
:::

::: Proof
Denote this relation by $R$. 

- It is obvious that $R$ is reflexive on $A$. 
- If $x$ and $y$ belong to the same set, then so do $y$ and $x$, so $x\mathrel{R}y$ implies $y\mathrel{R}x$. That is, $R$ is symmetric. 
- Finally, if $x\mathrel{R}y$ and $y\mathrel{R}z$, then $x,y\in A_i$ and $y,z\in A_j$ for some $i$ and $j$. Since $y\in A_i\cap A_j$ and $(A_i)_{i\in I}$ is a partition, $i=j$. Therefore $x,z\in A_i$, and the proposition holds.
:::



---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
