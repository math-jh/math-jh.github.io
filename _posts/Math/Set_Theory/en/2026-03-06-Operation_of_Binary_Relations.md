---
title: "Operations on Binary Relations"
description: "We define inverses, preimages, symmetric relations and composition for binary relations, prove properties of the inverse and the associativity of composition, and describe the inverse of a composition of two binary relations."
excerpt: "Inverses and composition of binary relations"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/operation_of_binary_relations


sidebar: 
    nav: "set_theory-en"

date: 2022-11-22

weight: 4
translated_at: 2026-06-02T19:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-03T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define the inverse of a binary relation and the composition of binary relations.

## Inverse of Binary Relations

::: Definition 1
Let $R$ be a binary relation. The binary relation consisting of all $(y,x)$ such that $(x,y)\in R$ is called the *inverse* of $R$, and is denoted by $R^{-1}$. The set $R^{-1}(X)$ is called the *preimage* of $X$. If $R^{-1}=R$, then $R$ is said to be *symmetric*.
:::

Explicitly, $R^{-1}$ is the set for which

$$(x,y)\in R\iff (y,x)\in R^{-1}$$

holds. 

The set $R^{-1}(X)$ can be viewed either as the preimage of $X$ under the binary relation $R$, or as the image of $X$ under the inverse relation $R^{-1}$. By the definition of $R^{-1}$, both viewpoints yield the same set, so there is no room for confusion.

::: Proposition 2
The inverse of $R^{-1}$ is $R$. Moreover, $\pr_1R^{-1}=\pr_2R$ and $\pr_2R^{-1}=\pr_1R$.
:::
::: Proof
The first claim is immediate from

$$(x,y)\in R\iff (y,x)\in R^{-1}\iff (x,y)\in (R^{-1})^{-1}$$ 

For the second claim, let $x\in\pr_1R^{-1}$. Then there exists some $y$ such that $(x,y)\in R^{-1}$. Since $(y,x)\in R$, it follows that $x\in\pr_2R$. Reversing this argument proves that $\pr_2R\subseteq\pr_1R^{-1}$.

The remaining equality $\pr_2R^{-1}=\pr_1R$ follows by replacing $R$ with $R^{-1}$ in the claim just proved.   
:::

For given sets $A,B$, recall that $A\times B$ is the largest binary relation with source $A$ and target $B$. Thus, from the two equations

$$\pr_1(A\times B)^{-1}=\pr_2(A\times B)=B,\qquad \pr_2(A\times B)^{-1}=\pr_1(A\times B)=A$$

we have $(A\times B)^{-1}\subseteq B\times A$. Conversely, if $(y,x)\in B\times A$, then $x\in A$ and $y\in B$, so $(x,y)\in A\times B$, and therefore $(y,x)\in (A\times B)^{-1}$. Hence $(A\times B)^{-1}=B\times A$.

## Composition of Binary Relations

::: Definition 3
Let $R_1$ and $R_2$ be binary relations. The *composition* $R_2\circ R_1$ of these two binary relations is the set of all ordered pairs $(x,z)$ for which there exists some $y$ with $(x,y)\in R_1$ and $(y,z)\in R_2$.
:::

It is natural to ask how composition defined in this way relates to the inverse defined above.

::: Proposition 4
Let $R_1$, $R_2$ be binary relations. Then the inverse of $R_2\circ R_1$ is $R_1^{-1}\circ R_2^{-1}$.
:::
::: Proof
We have $(z,x)\in (R_2\circ R_1)^{-1}$ if and only if $(x,z)\in R_2\circ R_1$, which in turn holds if and only if there exists some $y$ such that $(x,y)\in R_1$ and $(y,z)\in R_2$. Such a $y$ also satisfies $(y,x)\in R_1^{-1}$ and $(z,y)\in R_2^{-1}$, so by the definition of composition, $(z,x)\in R_1^{-1}\circ R_2^{-1}$. The converse can be shown in the same way.
:::

In addition, the composition of binary relations is associative.

::: Proposition 5
Composition of binary relations is associative. That is, for any three binary relations $R_1,R_2,R_3$, 

$$(R_3\circ R_2)\circ R_1=R_3\circ(R_2\circ R_1)$$

holds.
:::
::: Proof
It suffices to show that an arbitrary $(x,w)$ is an element of $(R_3\circ R_2)\circ R_1$ if and only if it is an element of $R_3\circ(R_2\circ R_1)$.  

First, $(x,w)\in (R_3\circ R_2)\circ R_1$ if and only if there exists some $y$ such that $(x,y)\in R_1$ and $(y,w)\in R_3\circ R_2$. The latter condition is in turn equivalent to the existence of some $z$ such that $(y,z)\in R_2$ and $(z,w)\in R_3$, so the whole condition is equivalent to $(x,z)\in R_2\circ R_1$ and $(z,w)\in R_3$. This is equivalent to $(x,w)\in R_3\circ(R_2\circ R_1)$.
:::

We may therefore write the common result $(R_3\circ R_2)\circ R_1=R_3\circ(R_2\circ R_1)$ without parentheses as $R_3\circ R_2\circ R_1$. 

The remaining propositions describe how images of sets behave under the inverse and the composition of binary relations defined above.

::: Proposition 6
Let $R_1$, $R_2$ be binary relations and let $A$ be a set. Then

$$(R_2\circ R_1)(A)=R_2(R_1(A))$$

holds.
:::
::: Proof
We proceed as in the preceding proposition. 

For any $z$, we have $z\in (R_2\circ R_1)(A)$ if and only if there exists some $x\in A$ such that $(x,z)\in R_2\circ R_1$, which in turn holds if and only if there exists some $y$ such that $(x,y)\in R_1$ and $(y,z)\in R_2$. Since $y\in R_1(A)$, we have $z\in R_2(R_1(A))$. Reversing this argument proves the opposite direction.
:::

::: Proposition 7
Let $(R,A,B)$ be a binary relation, and let $X\subseteq A$, $Y\subseteq B$. Then the following hold. 

1. $R^{-1}(R(X))\supset X\cap\pr_1R$  
2. $R(R^{-1}(Y))\supset Y\cap\pr_2R$  
:::
::: Proof
Before beginning the proof, note that since these two inclusions are to hold for *all* $R$, they must also hold with $R^{-1}$ in place of $R$. Hence, once we prove 1, 2 is immediate from [Proposition 2](#prop2){: data-lid="0ektm" }.  

Now let $x\in X\cap\pr_1R$. Since $x\in\pr_1R$, there exists some $y$ such that $(x,y)\in R$, and since $x\in X$, this $y$ satisfies $y\in R(X)$. Now $(y,x)\in R^{-1}$, so $x\in R^{-1}(R(X))$.
:::

::: Proposition 8
Let $R_1$, $R_2$ be binary relations. Then the following two equations hold.

$$\pr_1(R_2\circ R_1)=R_1^{-1}(\pr_1R_2),\quad \pr_2(R_2\circ R_1)=R_2(\pr_2R_1).$$
:::
::: Proof
The first equation is immediate from the following chain of equivalences.

$$\begin{aligned}
    x\in\pr_1(R_2\circ R_1)&\iff \exists z\big((x,z)\in R_2\circ R_1\big)\\
    &\iff\exists y,z\big(((x,y)\in R_1)\wedge((y,z)\in R_2)\big)\\
    &\iff\exists y\big(((x,y)\in R_1)\wedge(y\in\pr_1R_2)\big)\\
    &\iff x\in R_1^{-1}(\pr_1 R_2).
\end{aligned}$$

The second equation can be shown similarly.
:::

Finally, we introduce a special binary relation.

::: Definition 9
For a set $A$, we write $\Delta_A$ for the binary relation

$$\Delta_A=\{(x,x)\mid x\in A\}$$

and call it the *diagonal* of $A\times A$.
:::

By definition $\pr_1\Delta_A=\pr_2\Delta_A=A$, so we may regard it as the binary relation

$$\left(\Delta_A,A,A\right)$$

In the next post, we will be able to show that this relation is a function; it is called the *identity function* on the set $A$. For any binary relation $R_1$ with source $A$ and any binary relation $R_2$ with target $A$, the equations

$$R_1\circ\Delta_A=R_1,\qquad \Delta_A\circ R_2=R_2$$

always hold, so the name identity function is a natural one for $(\Delta_A,A,A)$.

---
**References**

**[Bou]** N. Bourbaki, *Theory of Sets*. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
