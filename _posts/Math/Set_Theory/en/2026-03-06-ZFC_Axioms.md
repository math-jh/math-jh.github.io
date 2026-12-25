---
title: "ZFC Axioms"
description: "We examine how Cantor's naive set theory leads to contradictions such as Russell's paradox, and introduce the key axioms of the ZFC system proposed to resolve them, including the axiom of existence and the axiom of extensionality."
excerpt: "Russell's paradox and the axioms of axiomatic set theory"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/zfc_axioms
sidebar: 
    nav: "set_theory-en"

date: 2021-08-07
weight: 1
translated_at: 2026-06-02T09:30:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-31T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Historical Background

It is no exaggeration to say that set theory, as the foundation of the mathematics we learn, began with Cantor in the 19th century. Cantor's naive set theory can be summarized by the following philosophy.

> For any property $P$, there exists a set $Y=\{x\mid P(x)\}$ of all elements satisfying $P$.

However, mathematicians came to realize that this approach leads to various contradictions.

::: Example 1 (Russell's Paradox)
Define the set $\mathcal{S}$ to be the collection of all $x$ satisfying $x\not\in x$. Then $\mathcal{S}$ either is or is not an element of itself.

- Suppose $\mathcal{S}$ is an element of itself. Then $\mathcal{S}$ must satisfy the condition defining $\mathcal{S}$ ($x\not\in x$), so $\mathcal{S}\not\in\mathcal{S}$. This contradicts the assumption that $\mathcal{S}$ is an element of itself, so $\mathcal{S}$ cannot be an element of itself.
- Therefore $\mathcal{S}$ is not an element of itself; that is, $\mathcal{S}\not\in\mathcal{S}$. Yet this too is a contradiction: since $\mathcal{S}$ is the collection of all elements satisfying $x\not\in x$, and $\mathcal{S}$ itself satisfies this condition, it must belong to $\mathcal{S}$.

Thus a contradiction arises whether or not $\mathcal{S}$ is an element of itself. This is called *Russell's paradox*.
:::

To prevent such paradoxes, we need a rigorous definition of sets instead of simply regarding them as *collections of elements*. The framework for this is axiomatic set theory.

The posts in the [Set Theory](/en/set_theory) category are not intended as an introduction to axiomatic set theory, but a brief overview of ZFC, the most widely used axiom system, seems a good place to begin.

## ZFC Axiom System

If there were no sets at all, then any proposition we wrote about sets would be true, because the formula $P\implies Q$ is always true when $P$ is false, regardless of the truth value of $Q$. Our first axiom therefore asserts that at least one set exists.

::: misc The Axiom of Existence. {#axiom-existence}
There exists a set with no elements.
:::

Before we can call this *set with no elements* the empty set, we must show that it is unique. The following axiom justifies this.

::: misc The Axiom of Extensionality. {#axiom-extensionality}
For two sets $A,B$, if every element of $A$ is an element of $B$ and every element of $B$ is an element of $A$, then the two sets are equal.
:::

::: Proposition 2
There exists at most one set with no elements.
:::
::: Proof
Let $A$ and $B$ be sets with no elements. Then both statements

$$((x\in A)\implies (x\in B)),\qquad ((x\in B)\implies (x\in A))$$

are true. Therefore, by the axiom of extensionality, $A=B$.
:::

Since the axiom of existence provides at least one such set, both the existence and the uniqueness of the *set with no elements* are guaranteed. We can now call it the *empty set* and denote it by $\emptyset$.

The following axiom is particularly worth remembering, as it rules out [Example 1](#ex1){: data-lid="0o7xn" }.

::: misc The Axiom schema of Comprehension. {#axiom-comprehension}
Given any set $A$ and proposition $P$, there exists a set $B$ such that $x\in B$ if and only if $x\in A$ and $P(x)$.
:::

Formally, the axiom above asserts that something holds for every proposition $P$. This cannot be expressed in first-order logic, so we regard it as a collection of axioms rather than a single axiom, and call it the axiom *schema* of comprehension.

The set $B$ defined by the comprehension schema is unique. If $B'$ is another set satisfying the condition, then

$$x\in B'\iff ((x\in A)\wedge P(x))\iff x\in B$$

and thus $B=B'$. It is then appropriate to write this set as $\{x\in A\mid P(x)\}$.

::: Example 3
The contradiction in naive set theory arose from the following assumption.

> Let $P$ be a proposition about $x$. Then there exists a set $B$ such that $x\in B$ if and only if $P(x)$.

Under the comprehension schema, unlike in [Example 1](#ex1){: data-lid="n6tdz" }, we cannot define $\mathcal{S}=\{x\mid x\not\in x\}$ directly; we can only define

$$B=\{x\in A\mid x\not\in x\}$$

for a set $A$ that already exists. Unlike $\mathcal{S}$, however, this set does not lead to any contradiction. 

- If $B\in B$, then by definition $B\not\in B$ and $B\in A$, which is a contradiction. 
- If $B\not\in B$, then $B\not\in A$ **or** $B\in B$. 

In the second case, $B\in B$ would be a contradiction, so necessarily $B\not\in A$. This is how contradictions such as Russell's paradox are avoided.
:::

::: Example 4
The example above shows that for any set $A$, there always exists a set $B$ not belonging to $A$. In particular, the *set of all sets*, that is, the universal set, does not exist.  
:::

By choosing the proposition $P$ appropriately, we can construct various familiar sets from the comprehension schema. Their uniqueness is obvious from extensionality.

::: Example 5
For any sets $A$ and $B$, let $P$ be the property $x\in B$ of $x$. Then the set

$$\{x\in A\mid P(x)\}$$

is the collection of elements belonging to both $A$ and $B$. We call this set the *intersection* of $A$ and $B$, and denote it by $A\cap B$.
:::

::: Example 6
Given two sets $A$ and $B$, now let $Q$ be the property $x\not\in B$ of $x$. Then the set

$$\{x\in A\mid Q(x)\}$$

is the collection of elements belonging to $A$ but not to $B$. We call this the *difference* of $A$ and $B$, and denote it by $A\setminus B$.
:::

The set $A\setminus B$ is also called the *complement of $B$ relative to $A$*.[^1] 

These two examples are of little use unless sets other than the empty set are guaranteed to exist. The following axioms show how to construct non-empty sets.

::: misc The Axiom of Pair. {#axiom-pair}
For any sets $A$ and $B$, there exists a set $C$ such that $x\in C$ if and only if $x=A$ or $x=B$.
:::

Again, this set is unique by extensionality, and we denote it by $\{A,B\}$. Now set $A=B=\emptyset$. From

$$x\in \{\emptyset\}\iff x=\emptyset\iff (x=\emptyset)\vee(x=\emptyset)\iff x\in \{\emptyset,\emptyset\}$$

we obtain $\{\emptyset, \emptyset\}=\{\emptyset\}$. Also, since $\emptyset\not\in \emptyset$, we have $\emptyset\neq\{\emptyset\}$. 

::: misc The Axiom of Union. {#axiom-union}
For any set $\mathcal{S}$, there exists a set $U$ such that $x\in U$ if and only if $x\in A$ for some $A\in\mathcal{S}$.
:::

For example, if $\mathcal{S}=\{A,B\}$, then $U$ is the set of elements $x$ such that $x\in A$ or $x\in B$, that is, $A\cup B$. It is also written as $\bigcup\mathcal{S}$.

::: misc The Axiom of Power set. {#axiom-powerset}
For any set $S$, there exists a set $\mathcal{P}$ such that $X\in \mathcal{P}$ if and only if $X\subseteq S$.
:::

We call this set the *power set* of $S$ and denote it by $\mathcal{P}(S)$. 

The ZFC axiom system includes several other axioms, which we will introduce as needed.

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki. *Elements of the History of Mathematics*. Springer, 2013
Wikipedia, [Naive set theory](https://en.wikipedia.org/wiki/Naive_set_theory), [Set-theoretic definition of natural numbers](https://en.wikipedia.org/wiki/Set-theoretic_definition_of_natural_numbers).

---

[^1]: In axiomatic set theory, there is no such thing as simply the *complement of $B$*, since defining it would require a universal set.
