---
title: "Definition of Order Relations"
description: "An order relation is an antisymmetric relation that is also reflexive and transitive. We look at ordered sets, which are sets equipped with such a relation, and order isomorphisms, together with preorder relations and strict orders."
excerpt: "Antisymmetric relations, ordered sets and order isomorphisms, preorder relations and strict orders"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/order_relations
sidebar: 
    nav: "set_theory-en"

date: 2021-08-22
weight: 14
translated_at: 2026-06-02T14:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-02T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Order Relations

::: Definition 1
A binary relation $R$ is said to be *antisymmetric* if

> $x\mathrel{R}y$ and $y\mathrel{R}x$ imply $x=y$

always holds.
:::

Order relations are now defined as follows.

::: Definition 2
A binary relation $(R,A,A)$ is called an *order relation* if $R$ is reflexive, transitive, and antisymmetric.
:::

In this case, we say that $A$ is *ordered by* $R$, and we often call $A$ an *ordered set*. As with equivalence relations, we write $x\mathrel{R}y$ as $x\leq_{\tiny R}y$.

::: Example 3
The binary relation $x=y$ is an order relation. The relation $x\subseteq y$ is also an order relation. ([§Ordered Pairs, ⁋Proposition 2](/en/math/set_theory/ordered_pair#prop2){: data-lid="xlgon" } and [§Ordered Pairs, ⁋Proposition 3](/en/math/set_theory/ordered_pair#prop3){: data-lid="fy2i4" }; for antisymmetry, [§ZFC Axioms, ⁋The Axiom of Extensionality](/en/math/set_theory/zfc_axioms#axiom-extensionality){: data-lid="0fiq0" })
:::

Since an ordered set is a set equipped with an additional relation $\leq$, the functions of interest between ordered sets are usually those that also preserve $\leq$. In particular, we make the following definition.

::: Definition 4
Let $(R, A, A)$ and $(R', A',A')$ be two order relations. If there is a bijection $f$ such that $x\leq_{\tiny R}y$ is equivalent to $f(x)\leq_{\tiny R'}f(y)$, then we call $f$ an *order isomorphism*.
:::

From now on, an isomorphism between ordered sets always means an order isomorphism.

Order relations admit a characterization similar to [§Equivalence Relations, ⁋Proposition 3](/en/math/set_theory/equivalence_relations#prop3){: data-lid="ywgxl" }.

::: Proposition 5
A binary relation $(R,A,A)$ is an order relation if and only if the following two conditions hold.

$$R\circ R=R,\qquad R\cap R^{-1}=\Delta_A$$
:::
::: Proof
We already saw in the proof of [§Equivalence Relations, ⁋Proposition 3](/en/math/set_theory/equivalence_relations#prop3){: data-lid="8aehr" } that the first condition is equivalent to transitivity. In the second condition, $\Delta_A\subseteq R\cap R^{-1}$ is reflexivity, and the reverse inclusion $R\cap R^{-1}\subseteq\Delta_A$ is antisymmetry.
:::

## Preorder Relations

We begin with the following example.

::: Example 6
Consider a function $f:A\rightarrow B$, and suppose that an order relation $\leq$ is defined on $B$. Then, just as a function induces an equivalence relation, we can define a relation $\preceq$ on $A$ as follows. ([§Examples of Equivalence Relations, ⁋Definition 2](/en/math/set_theory/examples_of_equivalence#def2){: data-lid="93sml" })

$$x\preceq y\iff f(x)\leq f(y)$$

By definition, $\preceq$ is reflexive and transitive. However, unless $f$ is injective, $\preceq$ is not antisymmetric in general.
:::

Dropping the antisymmetry condition leads to the following definition.

::: Definition 7
A reflexive and transitive relation $R$ is called a *preorder relation*.
:::

If $R$ is a preorder relation, we sometimes write it as $\preceq_{\tiny R}$. Since preorders share many properties with order relations, however, the same symbol $\leq_{\tiny R}$ as for order relations is also often used. We too will use $\leq_{\tiny R}$ unless there is a special reason not to.

To understand preorder relations, we need to look more closely at antisymmetry, a property that order relations have but preorders do not. If $R$ is an order relation, antisymmetry means $(x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x)\implies x=y$. We have seen that this fails for preorders, but the following proposition shows that a *generalized equality*, that is, an equivalence relation, then plays the same role.

::: Proposition 8
Let $R$ be a preorder relation. Then the relation ‘$x\leq_{\tiny R}y$ and $y\leq_{\tiny R}x$’ is an equivalence relation.
:::
::: Proof
Let $S$ be the above relation. We must show that $S$ is reflexive, symmetric, and transitive. It is clearly reflexive, since $R$ is a preorder and hence $x\mathrel{R}x$ for every $x$. Next, suppose $x\mathrel{S}y$ for arbitrary $x$, $y$. Then 

$$x\mathrel{S}y\iff(x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x)\iff(y\leq_{\tiny R}x)\wedge(x\leq_{\tiny R}y)\iff y\mathrel{S}x$$

so $S$ is symmetric. Finally, if $x\mathrel{S}y$ and $y\mathrel{S}z$, then

$$\begin{aligned}  (x\mathrel{S}y)\wedge(y\mathrel{S}z)&\iff((x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x))\wedge((y\leq_{\tiny R}z)\wedge(z\leq_{\tiny R}y))\\
  &\iff(x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x)\wedge(y\leq_{\tiny R}z)\wedge(z\leq_{\tiny R}y)\\
  &\iff(x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}z)\wedge(z\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x)\\
  &\iff((x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}z))\wedge((z\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x))\\
  &\implies(x\leq_{\tiny R}z)\wedge(z\leq_{\tiny R}x)\\
  &\iff x\mathrel{S}z
\end{aligned}$$

so $S$ is transitive. Therefore $S$ is an equivalence relation.
:::

## Strict order

Given an order relation $\leq$, let $<$ be the relation defined by the condition ‘$x\leq y$ and $x\neq y$’. Since $<$ is not reflexive, it can be neither an order relation nor a preorder. Instead, we make the following definition.

::: Definition 9
A relation $R$ is said to be *asymmetric* if $x\mathrel{R}y$ implies $y\not{\mathrel{R}}x$. An asymmetric, transitive relation is called a *strict order*.
:::

We write a strict order as $<_{\tiny S}$. The following then holds.

::: Proposition 10
Let $R$ be an order relation. Then the relation ‘$x\leq_{\tiny R}y$ and $x\neq y$’ is a strict order.  

Conversely, let $S$ be a strict order. Then the relation ‘$x<_{\tiny S}y$ or $x=y$’ is an order relation.
:::

::: Proof
First, let $R$ be an order relation, and define a new relation $S$ by the condition that $x\leq_{\tiny R}y$ and $x\neq y$. To show asymmetry, we must show that $x\mathrel{S}y$ and $y\mathrel{S}x$ cannot hold simultaneously. Written out, $(x\mathrel{S}y)\wedge(y\mathrel{S}x)$ is
  
$$((x\leq_{\tiny R}y)\wedge(x\neq y))\wedge((y\leq_{\tiny R}x)\wedge(y\neq x))$$

which can be rewritten as

$$((x\leq_{\tiny R}y)\wedge(y\leq_{\tiny R}x))\wedge(x\neq y)$$

By the antisymmetry of $R$, this becomes $(x=y)\wedge(x\neq y)$, which is always false. Hence $x\mathrel{S} y$ implies $y\not{\mathrel{S}}x$. To show transitivity, let $x\mathrel{S}y$ and $y\mathrel{S}z$. The transitivity of $\leq_{\tiny R}$ gives $x\leq_{\tiny R}z$. If $x=z$, then $x\leq_{\tiny R}y$ and $y\leq_{\tiny R}x$ both hold, so $x=y$ by the antisymmetry of $R$, contradicting $x\neq y$. Thus $x\neq z$, and therefore $x\mathrel{S}z$.

Conversely, let $S$ be a strict order, and define a new relation $R$ by the condition that $x<_{\tiny S}y$ or $x=y$. First, since $x=x$, the latter condition gives $x\mathrel{R}x$. To show antisymmetry, assume that $x\mathrel{R}y$ and $y\mathrel{R}x$ hold. Then 

$$\begin{aligned}  
(x\mathrel{R}y)\wedge(y\mathrel{R}x)&\iff((x<_{\tiny S}y)\vee(x=y))\wedge((y<_{\tiny S}x)\vee(y=x))\\
   &\iff ((x<_{\tiny S}y)\wedge(y<_{\tiny S}x))\vee(x=y)
\end{aligned}$$

By asymmetry, $(x<_{\tiny S}y)\wedge(y<_{\tiny S}x)$ is impossible, so if $(x\mathrel{R}y)\wedge(y\mathrel{R}x)$ holds then necessarily $x=y$. Finally, to show transitivity, let $x\mathrel{R}y$ and $y\mathrel{R}z$. Then

$$\begin{aligned}
  (x\mathrel{R}y)\wedge(y\mathrel{R}z)&\iff ((x<_{\tiny S}y)\vee(x=y))\wedge((y<_{\tiny S}z)\vee(y=z))\\
  &\iff ((x<_{\tiny S}y)\wedge((y<_{\tiny S}z)\vee(y=z)))\vee((x=y)\wedge((y<_{\tiny S}z)\vee(y=z)))\\
  &\iff ((x<_{\tiny S}y)\wedge(y<_{\tiny S}z))\vee((x<_{\tiny S}y)\wedge(y=z))\\
  &\phantom{asdfghjkl}\vee((x=y)\wedge (y<_{\tiny S}z))\vee((x=y)\wedge(y=z))\\
  &\implies (x<_{\tiny S}z)\vee(x<_{\tiny S}z)\vee(x<_{\tiny S}z)\vee(x=y=z)\\
  &\implies x\mathrel{R}z
\end{aligned}$$

so $R$ is transitive. Therefore $R$ is an order relation.
:::

From now on, we write $<_{\tiny R}$ for the strict order obtained from an order relation $R$, and $\leq_{\tiny S}$ for the order relation obtained from a strict order $S$. We also write $x>y$ to mean $y<x$.

::: Remark 11
In general, $x\not\leq y$ does not imply $x>y$. Let $S=\left\{a,b\right\}$, and let $\leq$ be the relation on $\mathcal{P}(S)$ given by inclusion of subsets. This is obviously an order relation. Here $\left\{a\right\}\not\leq \left\{b\right\}$, but $\left\{a\right\}>\left\{b\right\}$ does not hold either.
:::




---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.  
**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.

---
