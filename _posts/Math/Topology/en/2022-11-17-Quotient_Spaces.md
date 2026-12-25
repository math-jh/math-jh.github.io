---
title: "Quotient Spaces"
description: "We define quotient spaces by introducing the quotient topology on a set with an equivalence relation, prove equivalent conditions for a subspace to be locally closed, and describe the basic structure of quotient spaces."
excerpt: "Definition of the quotient topology and properties of locally closed subspaces"

categories: [Math / Topology]
permalink: /en/math/topology/quotient_spaces
sidebar: 
    nav: "topology-en"

date: 2022-11-17
weight: 10
translated_at: 2026-06-03T04:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-08T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now discuss how to define a topology on a quotient set. ([\[Set Theory\] §Equivalence Relations, ⁋Definition 4](/en/math/set_theory/equivalence_relations#def4){: data-lid="gqeyf" })

## Locally closed subspace

::: Definition 1
Let $X$ be a topological space. A subset $A$ is said to be *locally closed* at $x\in A$ if there is a neighborhood $V$ of $x$ in $X$ such that $A\cap V$ is closed in $V$. If $A$ is locally closed at every $x\in A$, then we call $A$ itself locally closed.
:::

::: Proposition 2
For a topological space $X$ and a subset $A$, the following are all equivalent.

1. $A$ is locally closed in $X$.
2. $A$ is the intersection of an open set and a closed set in $X$.
3. $A$ is open in its closure $\cl A$ (in $X$).
:::
::: Proof
First, suppose that $A$ is locally closed. For any $x\in A$, let $V$ be a neighborhood of $x$ in $X$ satisfying the condition of [Definition 1](#def1){: data-lid="ovwee" }. Choose an open set $W$ with $x\in W\subseteq V$. Since $A\cap W=(A\cap V)\cap W$, the set $A\cap W$ is also closed in $W$. Hence $x$ has an open neighborhood satisfying the same condition, which we denote by $V_x$. Then $U=\bigcup_{x\in A} V_x$ is open, and $A$ is closed in $U$ by [§Subspaces, ⁋Proposition 6](/en/math/topology/subspaces#prop6){: data-lid="q5kvx" }. Therefore $A=U\cap C$ for a suitable closed set $C$ of $X$, so the second condition holds.

Now suppose that $A=U\cap C$ for an open set $U$ and a closed set $C$ of $X$. Then $\cl A\subseteq C$, so

$$A\subseteq U\cap\cl A\subseteq U\cap C=A$$

and in particular $A=U\cap\cl A$. Hence $A$ is open in $\cl A$.

Finally, if there is an open set $U$ of $X$ satisfying $A=U\cap\cl A$, then $A$ is closed in $U$ and is therefore locally closed.
:::

In particular, condition 2 shows that if $f:X\rightarrow Y$ is a continuous function and $B$ is a locally closed subset of $Y$, then $f^{-1}(B)$ is also locally closed in $X$.

## Quotient space

::: Definition 3
Let $X$ be a topological space and let $R$ be an equivalence relation on the set $X$. The *quotient space* of $X$ by $R$ is the space $X/R$ equipped with the final topology defined by the canonical projection $p:X\rightarrow X/R$.
:::

By [§Initial and Final Topology, ⁋Proposition 5](/en/math/topology/initial_and_final_topology#prop5){: data-lid="x7lvw" }, the open sets of $X/R$ are precisely the sets $U$ such that $p^{-1}(U)$ is open in $X$.[^1] In the language of [\[Set Theory\] §Examples of Equivalence Relations, ⁋Definition 5](/en/math/set_theory/examples_of_equivalence#def5){: data-lid="2ey4z" }, the open sets of $X/R$ correspond bijectively to the open sets of $X$ that are *saturated* with respect to $R$.

By [§Initial and Final Topology, ⁋Proposition 6](/en/math/topology/initial_and_final_topology#prop6){: data-lid="aon9j" }, the following holds.

::: Proposition 4
Let $X$ be a topological space, let $X/R$ be a quotient space, and let $p:X\rightarrow X/R$ be the canonical projection. For any topological space $Y$, a function $f:X/R\rightarrow Y$ is continuous if and only if $f\circ p$ is a continuous function from $X$ to $Y$.
:::

::: Proposition 5
Let $R,S$ be two equivalence relations on a topological space $X$. If $S$ is finer than $R$, then for the equivalence relation $R/S$ on $X/S$, the bijection $(X/S)/(R/S)\rightarrow X/R$ is a homeomorphism.
:::
::: Proof
That $(X/S)/(R/S)\rightarrow X/R$ is a bijection was already shown in [\[Set Theory\] §Examples of Equivalence Relations, §§Quotient of an equivalence relation](/en/math/set_theory/examples_of_equivalence#quotient-of-an-equivalence-relation){: data-lid="l9ose" }. By [Proposition 4](#prop4){: data-lid="47l8f" }, this function is continuous if and only if $X/S\rightarrow X/R$ is continuous, and the continuity of the latter in turn follows from that of $X\rightarrow X/R$.

Similarly, the continuity of $X/R\rightarrow(X/S)/(R/S)$ follows from that of $X\rightarrow(X/S)/(R/S)$, which is continuous because it equals the composition of two continuous functions

$$X\rightarrow X/S\rightarrow (X/S)/(R/S)$$
:::

Now let $f:X\rightarrow Y$ be a continuous function between topological spaces $X,Y$, and consider the equivalence relation $R$ defined by $f$. ([\[Set Theory\] §Examples of Equivalence Relations, ⁋Definition 2](/en/math/set_theory/examples_of_equivalence#def2){: data-lid="6g5g9" }) We then have the canonical decomposition of $f$

$$X\overset{p}{\rightarrow}X/R\overset{\bar{f}}{\rightarrow}f(X)\overset{i}{\rightarrow}Y$$

If we give $f(X)$ the subspace topology, it is immediate from [Proposition 4](#prop4){: data-lid="3jxc4" } and [§Initial and Final Topology, ⁋Proposition 3](/en/math/topology/initial_and_final_topology#prop3){: data-lid="ofld1" } that $\bar{f}$ is continuous. Moreover, $\bar{f}$ is a bijection by the definition of the canonical decomposition. In general $\bar{f}$ need not be a homeomorphism ([§Continuous Functions, ⁋Example 5](/en/math/topology/continuous_functions#ex5){: data-lid="aad2g" }), but the following holds.

::: Proposition 6
For the diagram above, the following are equivalent.

1. $\bar{f}$ is a homeomorphism from $X/R$ onto $f(X)$.
2. For every $R$-saturated open set $U\subseteq X$, $f(U)$ is open in $f(X)$.
3. For every $R$-saturated closed set $C\subseteq X$, $f(C)$ is closed in $f(X)$.
:::

This is clear, since the second and the third conditions each say exactly that $\bar{f}^{-1}$ is also continuous.

In the same situation, suppose that $f$ has a *continuous* section $s:Y\rightarrow X$. Then $f$ is surjective, so $i=\id_Y$. Both $\bar{f}$ and $p\circ s$ are continuous, and

$$\bar{f}\circ(p\circ s)=f\circ s=\id_Y$$

Composing this equation with $\bar{f}^{-1}$ on the left and $\bar{f}$ on the right, we obtain

$$(p\circ s)\circ\bar{f}=\id_{X/R}$$

Therefore $\bar{f}$ is a homeomorphism in this case.

## Quotient Spaces and Subspaces

Now let $A$ be a subset of a topological space $X$, and let $R$ be an equivalence relation on $X$. If $p:X\rightarrow X/R$ is the canonical projection, then $p\vert_A:A\rightarrow X/R$ has the canonical decomposition

$$A\overset{q}{\rightarrow}A/(R\vert_A)\overset{\overline{(p\vert_A)}}{\rightarrow} p(A)\overset{j}{\rightarrow}X/R$$

and by the same argument as above, $\overline{(p\vert_A)}$ is a continuous bijection. The following proposition is also nearly obvious.

::: Proposition 7
In the decomposition above, the following are all equivalent.

1. $\overline{(p\vert_A)}$ is a homeomorphism.
2. Every $R\vert_A$-saturated open set $U\subseteq A$ is the intersection of $A$ with an $R$-saturated open set of $X$.
3. Every $R\vert_A$-saturated closed set $C\subseteq A$ is the intersection of $A$ with an $R$-saturated closed set of $X$.
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.

---

[^1]: As in [§Subspaces](/en/math/topology/subspaces){: data-lid="98s74" }, **[Mun]** takes this as the definition of the quotient topology.
