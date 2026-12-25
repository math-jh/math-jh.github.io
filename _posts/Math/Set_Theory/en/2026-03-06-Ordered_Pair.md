---
title: "Ordered Pairs"
description: "We examine set inclusion as a binary relation, define ordered pairs as sets so that order can be distinguished, and use the axiom of pair to prove that ordered pairs defined this way exist and are unique."
excerpt: "Set inclusion and the definition of ordered pairs"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/ordered_pair


sidebar: 
    nav: "set_theory-en"

date: 2021-08-09

weight: 2
translated_at: 2026-06-02T10:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-31T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Subset Relations

::: Definition 1
We write $A\subseteq B$ if the proposition $x\in A\implies x\in B$ is true for every $x$.
:::

The following two propositions give two properties of $\subseteq$.

::: Proposition 2
$A\subseteq A$ always holds.
:::
::: Proof
$x\in A\implies x\in A$ is always true.
:::

::: Proposition 3
If $A\subseteq B$ and $B\subseteq C$, then $A\subseteq C$.
:::
::: Proof
The assumption means that for any $x$, the two propositions $x\in A\implies x\in B$ and $x\in B\implies x\in C$ are true. By syllogism, $x\in A\implies x\in C$ is also true, and since $x$ was arbitrary, $A\subseteq C$.
:::

These two propositions, together with the axiom of extensionality, by which $A\subseteq B$ and $B\subseteq A$ imply $A=B$, show that $\subseteq$ is an order relation between sets. ([§Definition of Order Relations, ⁋Definition 2](/en/math/set_theory/order_relations#def2){: data-lid="kqyue" })

## Ordered Pairs

Binary relations are almost the only tool we will use in set theory, and they are expressed in the language of ordered pairs. For example, the binary relation $\subseteq$ considered above can be thought of as the *set*

$$\subseteq=\{(A,B),(B,C),\cdots\}$$

of ordered pairs $(A,B)$ satisfying $A\subseteq B$.[^1] Similarly, a function $y=f(x)$ can be thought of as the set

$$F=\{(x_1,f(x_1)), (x_2,f(x_2)),\cdots\}$$

and an *equivalence relation*, which we have not yet defined, can also be represented as a set of ordered pairs in this way.

However, none of the sets defined so far can play the role of the ordered pairs we learned about in middle and high school. For instance, since $\{A,B\}=\{B,A\}$, a single use of the axiom of pair does not allow us to distinguish the order of $A$ and $B$.

::: Definition 4
We define the *ordered pair* $(x,y)$ as the set $\big\{\{x\}, \{x,y\}\big\}$.
:::

For this definition to make sense, we must first prove the following lemma.[^2]

::: Lemma 5
For any two sets $x$, $y$, the set $(x,y)$ exists and is unique.
:::
::: Proof
The sets $\{x\}=\{x,x\}$ and $\{x,y\}$ exist by the axiom of pair. Applying the axiom of pair once more, we see that the set $\big\{\{x\}, \{x,y\}\big\}$ also exists.

As for uniqueness, $\{x\}=\{x,x\}$ and $\{x,y\}$ are uniquely determined, and hence so is the set $(x,y)$ obtained by applying the axiom of pair to them; this follows by using extensionality twice.
:::

We have shown that the ordered pair $(x,y)$ is well-defined, but we still have to check whether ordered pairs defined in this way satisfy $(x,y)\neq (y,x)$ for general $x,y$.

::: Proposition 6
For two ordered pairs $(x,y)$, $(x',y')$, we have $(x,y)=(x',y')$ if and only if $x=x'$ and $y=y'$.
:::
::: Proof
If $x=x'$ and $y=y'$, then clearly $(x,y)=(x', y')$, because $\{x\}=\{x'\}$ and $\{x,y\}=\{x', y'\}$.

Conversely, suppose $(x,y)=(x',y')$. By definition,

$$\big\{\{x\},\{x,y\}\big\}=\big\{\{x'\},\{x',y'\}\big\}$$

holds. Exactly one of $x=y$ and $x\neq y$ must hold, so we consider the two cases separately.

- If $x=y$, the left-hand side of this equation becomes

    $$\big\{\{x\},\{x,x\}\big\}=\big\{\{x\},\{x\}\big\}=\big\{\{x\}\big\}$$

    so $\big\{\{x\}\big\}=\big\{\{x'\},\{x',y'\}\big\}$. Hence $\{x\}=\{x'\}=\{x',y'\}$, so $x=x'=y'$ and therefore $x=x'=y=y'$. That is, $x=x'$ and $y=y'$.

- The remaining case is $x\neq y$. Since $\{x,y\}\neq\{x'\}$ in this case, the two ordered pairs can be equal only if $\{x\}=\{x'\}$ and $\{x,y\}=\{x',y'\}$. The first equality gives $x=x'$, and this together with $\{x,y\}=\{x',y'\}$ gives $y=y'$.
:::

For an ordered pair $z=(x,y)$, consider the set

$$\bigcup z=\{x\}\cup\{x,y\}=\{x,y\}$$

and define the property

> $P(s)$: there exists some $t$ such that $z=(s,t)$.

We then obtain a subset

$$\left\{s\in\bigcup z\mid P(s)\right\}$$

of $\bigcup z$, which is the singleton $\{x\}$. Defining a property $Q$ in a similar way, we obtain the singleton $\{y\}$.

::: Definition 7
For the two sets $\{x\}$, $\{y\}$ obtained above, we call the unique element $x$ of $\{x\}$ the *first component* of $z=(x,y)$ and the unique element $y$ of $\{y\}$ the *second component* of $z=(x,y)$, and denote them respectively by

$$x=\pr_1 z,\qquad y=\pr_2 z$$
:::

Here $\pr$ is short for **pr**ojection. We can now define the product $A\times B$ of two sets $A$, $B$ as follows.

::: Definition 8
For two sets $A$, $B$, we call the set

$$\{z\mid(z=(x,y))\wedge (x\in A)\wedge(y\in B)\}$$

the *cartesian product* of $A$ and $B$, and denote it simply by $A\times B$.

As in [Definition 7](#def7){: data-lid="1888f" }, we call the sets $A$ and $B$ the first and second components of $A\times B$.
:::

To find out when two products $A\times B$ and $A'\times B'$ are equal, it suffices to determine when one product is *contained* in the other.

::: Proposition 9
Let $A$, $B$, $A'$, $B'$ be sets, with $A'$ and $B'$ nonempty. Then $A'\times B'\subseteq A\times B$ if and only if $A'\subseteq A$ and $B'\subseteq B$.
:::
::: Proof
First, assume $A'\times B'\subseteq A\times B$. To show that $A'\subseteq A$, let $a'\in A'$ be arbitrary; we must show that $a'\in A$.  
Since $B'$ is nonempty, there exists some element $b'\in B'$. Then $(a',b')\in A'\times B'$, and since $A'\times B'\subseteq A\times B$, we have $(a',b')\in A\times B$ and hence $a'\in A$. The inclusion $B'\subseteq B$ is shown similarly.

Conversely, suppose $A'\subseteq A$ and $B'\subseteq B$. Given an arbitrary $z'\in A'\times B'$, we must show that $z'\in A\times B$.  
Write $z'=(a',b')$, so that $a'\in A'$ and $b'\in B'$. By assumption, $a'$ and $b'$ are also elements of $A$ and $B$, respectively, so $(a',b')\in A\times B$.
:::

When one of $A,B$ is empty, we can apply the following proposition.

::: Proposition 10
For two sets $A$, $B$, we have $A\times B=\emptyset$ if and only if $A=\emptyset$ or $B=\emptyset$.
:::
::: Proof
First, suppose $A\times B=\emptyset$. If $A$ and $B$ were both nonempty, we could pick some $a\in A$ and $b\in B$, and then $(a,b)\in A\times B$, which is a contradiction.

Conversely, assume $A$ or $B$ is empty. Suppose again that the conclusion fails, so that $A\times B$ is nonempty. Then there exists some element $(a,b)\in A\times B$, so $a\in A$ and $b\in B$, contradicting the assumption that $A$ or $B$ is empty.
:::

---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---

[^1]: Of course, this "set" is not a set. ([§ZFC Axioms, ⁋Example 4](/en/math/set_theory/zfc_axioms#ex4){: data-lid="p57o8" })
[^2]: After the proof of this lemma, we will no longer mention which axioms are used in our proofs.
