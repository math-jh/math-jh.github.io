---
title: "Continuous Functions"
description: "We define continuous functions between topological spaces, show that the composition of two continuous functions is continuous, and discuss equivalent conditions for continuity in terms of open and closed sets."
excerpt: "Definition and properties of continuous functions between topological spaces"

categories: [Math / Topology]
permalink: /en/math/topology/continuous_functions
sidebar: 
    nav: "topology-en"

date: 2022-11-13
weight: 5
translated_at: 2026-06-03T03:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-08T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Continuous Functions

We now define continuous functions. Intuitively, these are the functions that preserve topological structure, just as homomorphisms do in an algebraic setting.

::: Definition 1
A function $f:X\rightarrow Y$ between topological spaces $X$, $Y$ is *continuous* at $x\in X$ if for every neighborhood $V$ of $f(x)\in Y$, there exists a neighborhood $U$ of $x$ such that $f(U)\subseteq V$.
:::

For any function $f:X\rightarrow Y$ between sets $X,Y$ and any $U\subseteq X$, we have $U\subseteq f^{-1}(f(U))$. Hence if a set $V\subseteq Y$ satisfies $f(U)\subseteq V$, then

$$U\subseteq f^{-1}(f(U))\subseteq f^{-1}(V)$$

Therefore, to prove that a function $f:X\rightarrow Y$ between two topological spaces is continuous at $x\in X$, it suffices to show that $f^{-1}(V)$ is a neighborhood of $x$ for every neighborhood $V$ of $f(x)\in Y$. More generally, it suffices to fix a local base $\mathcal{B}(f(x))$ at $f(x)$ and show that $f^{-1}(V)\in\mathcal{N}(x)$ for every $V\in\mathcal{B}(f(x))$.

::: Proposition 2
Let $f:X\rightarrow Y$ be a function between two topological spaces $X,Y$ that is continuous at a point $x$. If $x\in\cl(A)$ for some $A\subseteq X$, then $f(x)\in\cl(f(A))$.
:::
::: Proof
Let $V$ be any neighborhood of $f(x)\in Y$. Since $f^{-1}(V)$ is a neighborhood of $x$, we have $f^{-1}(V)\cap A\neq\emptyset$. ([§Interior, Closure, and Boundary, ⁋Proposition 6](/en/math/topology/other_concepts#prop6){: data-lid="8n9ux" }) If $x'\in f^{-1}(V)\cap A$, then $f(x')\in V\cap f(A)$. In particular $V\cap f(A)\neq\emptyset$, so applying [§Interior, Closure, and Boundary, ⁋Proposition 6](/en/math/topology/other_concepts#prop6){: data-lid="gko4r" } again, we obtain $f(x)\in\cl(f(A))$.
:::

::: Proposition 3
Let $X,Y,Z$ be topological spaces. If $f:X\rightarrow Y$ is continuous at a point $x\in X$ and $g:Y\rightarrow Z$ is continuous at $f(x)$, then the composition $g\circ f$ is also continuous at $x$.
:::
::: Proof
Let $W$ be any neighborhood of $(g\circ f)(x)$. Since $g$ is continuous at $f(x)$, the set $g^{-1}(W)$ is a neighborhood of $f(x)$. Since $f$ is continuous at $x$, the set $f^{-1}(g^{-1}(W))$ is in turn a neighborhood of $x$. ([\[Set Theory\] §Operations on Binary Relations, ⁋Proposition 6](/en/math/set_theory/operation_of_binary_relations#prop6){: data-lid="kek67" })
:::

If $f$ is continuous at every point of $X$, we call $f$ a *continuous function*. The following theorem gives several ways to define continuous functions.

::: Theorem 4
For a function $f:X\rightarrow Y$ between two topological spaces $X,Y$, the following are equivalent.

1. $f$ is continuous.
2. $f(\cl A)\subseteq\cl f(A)$ for any subset $A$ of $X$.
3. $f^{-1}(C)$ is closed in $X$ for any closed set $C$ in $Y$.
4. $f^{-1}(V)$ is open in $X$ for any open set $V$ in $Y$.
:::
::: Proof
That the first condition implies the second follows from [Proposition 2](#prop2){: data-lid="ifvfg" }.

Now assume the second condition. For any closed set $C$ in $Y$, we have

$$f(\cl(f^{-1}(C)))\subseteq \cl(f(f^{-1}(C)))\subseteq\cl(C)=C$$

and therefore

$$\cl(f^{-1}(C))\subseteq f^{-1}(f(\cl(f^{-1}(C))))\subseteq f^{-1}(C)$$

so $f^{-1}(C)$ is closed. This proves the third condition. The fourth is then clear, since $(f^{-1}(A))^c=f^{-1}(A^c)$ for any subset $A\subseteq Y$.

It remains to assume the fourth condition and show the first. Let $x\in X$ be arbitrary, and let $V$ be any neighborhood of $f(x)\in Y$. Then there exists an *open neighborhood* $V'$ of $f(x)$ satisfying $f(x)\in V'\subseteq V$. By the fourth condition, $f^{-1}(V')$ is an open neighborhood of $x\in X$, and since $f^{-1}(V')\subseteq f^{-1}(V)$, it follows that $f^{-1}(V)$ is a neighborhood of $x$.
:::

By [Proposition 3](#prop3){: data-lid="1cr1z" }, if $f:X\rightarrow Y$ and $g:Y\rightarrow Z$ are continuous functions, then $g\circ f$ is also continuous.

Let $f:X\rightarrow Y$ be a continuous function between two topological spaces $(X,\mathcal{T}_X), (Y,\mathcal{T}_Y)$. For any $V\in\mathcal{T}_Y$, we have $f^{-1}(V)\in\mathcal{T}_X$, so the formula

$$f^\mathcal{T}(V):=f^{-1}(V),\qquad V\in\mathcal{T}_Y$$

gives a well-defined function $f^\mathcal{T}:\mathcal{T}_Y\rightarrow\mathcal{T}_X$.

Now assume that $f$ is a bijection, and let $V_1,V_2$ be two distinct elements of $\mathcal{T}_Y$. Without loss of generality, we may choose $y\in V_1\setminus V_2$. Then

$$f^{-1}(y)\in f^\mathcal{T}(V_1)\setminus f^\mathcal{T}(V_2)$$

so $f^{\mathcal{T}}$ is injective.

::: Example 5
In general, $f^{\mathcal{T}}$ need not be surjective. For instance, let $X_1$ be $\mathbb{N}$ with the discrete topology $\mathcal{T}_1$, and let $X_2$ be $\mathbb{N}$ with the trivial topology $\mathcal{T}_2$. The identity function of sets $\id:\mathbb{N}\rightarrow\mathbb{N}$ is then a continuous bijection from $X_1$ to $X_2$, but the function

$$\id^\mathcal{T}:\mathcal{T}_2\rightarrow\mathcal{T}_1$$

cannot be surjective. ([\[Set Theory\] §Operations on Cardinals, ⁋Proposition 10](/en/math/set_theory/operation_of_cardinals#prop10){: data-lid="kuoq3" })
:::

However, if the inverse $f^{-1}$ of a bijection $f$ is also continuous, then $(f^{-1})^\mathcal{T}:\mathcal{T}_X\rightarrow\mathcal{T}_Y$ is well-defined. It is clear from the definition that

$$f^\mathcal{T}\circ (f^{-1})^\mathcal{T}=\id_{\mathcal{T}_X},\qquad (f^{-1})^\mathcal{T}\circ f^\mathcal{T}=\id_{\mathcal{T}_Y}$$

so $f^\mathcal{T}$ is also a bijection. We give this situation a name.

::: Definition 6
A continuous function $f:X\rightarrow Y$ is called a *homeomorphism* if there exists another continuous function $g:Y\rightarrow X$ such that $f\circ g=\id_Y$ and $g\circ f=\id_X$.
:::

That is, two topological spaces $X,Y$ are homeomorphic when there is not merely a bijection between them as sets, but one under which their topological structures, namely their open sets, also behave in exactly the same way. [Example 5](#ex5){: data-lid="zi95m" } above is an example of a continuous bijection that is not a homeomorphism.

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.

---
