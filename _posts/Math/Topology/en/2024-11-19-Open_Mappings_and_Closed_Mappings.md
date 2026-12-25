---
title: "Open Mappings and Closed Mappings"
description: "We define open and closed mappings between topological spaces and study their basic properties with respect to compositions, surjections, and injections. We also give criteria for a mapping to be open or closed."
excerpt: "Definitions of open and closed mappings and their relationship to quotient maps"

categories: [Math / Topology]
permalink: /en/math/topology/open_mappings_and_closed_mappings
sidebar: 
    nav: "topology-en"

date: 2024-11-19
weight: 12
translated_at: 2026-06-03T06:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-09T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definitions and Basic Properties

::: Definition 1
Let $f:X \rightarrow Y$ be a function between topological spaces $X,Y$.

1. We call $f$ an *open mapping* if $f(U)$ is open in $Y$ for every open set $U$ of $X$.
2. We call $f$ a *closed mapping* if $f(A)$ is closed in $Y$ for every closed set $A$ of $X$.
:::

We have the following.

::: Proposition 2
Let $X,Y,Z$ be topological spaces, and let $f:X \rightarrow Y$, $g:Y \rightarrow Z$ be functions. Then the following hold.

1. If $f, g$ are both open (resp. closed), then $g\circ f$ is also open (resp. closed).
2. If $g\circ f$ is open (resp. closed) and $f$ is a continuous surjection, then $g$ is open (resp. closed). 
3. If $g\circ f$ is open (resp. closed) and $g$ is a continuous injection, then $f$ is open (resp. closed). 
:::
::: Proof
1. Let $U$ be any open (resp. closed) set of $X$. Since $f$ is open (resp. closed), $f(U)$ is open (resp. closed) in $Y$, and since $g$ is open (resp. closed), $g(f(U))$ is open (resp. closed) in $Z$.
2. Let $V$ be an arbitrary open set of $Y$. Since $f$ is continuous, $f^{-1}(V)$ is open in $X$, and therefore
    
    $$(g\circ f)(f^{-1}(V))=g(f(f^{-1}(V)))=g(V)$$

    is open in $Z$. Here $f(f^{-1}(V))=V$ because $f$ is surjective. ([\[Set Theory\] §Retraction and Section, ⁋Definition 2](/en/math/set_theory/retraction_and_section#def2){: data-lid="suv4m" }) For an arbitrary closed set $B$ of $Y$, the same argument applies by [§Continuous Functions, ⁋Theorem 4](/en/math/topology/continuous_functions#thm4){: data-lid="ohmya" }.
3. As in the second proof, it suffices to consider the open case. For any open set $U$ of $X$, $g(f(U))$ is open because $g\circ f$ is open. Since $g$ is continuous, the equation
    
    $$g^{-1}(g(f(U)))=f(U)$$

    shows that $f(U)$ is open, where we again use [\[Set Theory\] §Retraction and Section, ⁋Definition 2](/en/math/set_theory/retraction_and_section#def2){: data-lid="g2zp9" }.
:::

The following proposition helps determine when a function between topological spaces is open or closed.

::: Proposition 3
Let $f:X \rightarrow Y$ be a function between two topological spaces. Then the following hold.

1. If $f$ is open (resp. closed), then $f\vert_{f^{-1}(A)}: f^{-1}(A) \rightarrow A$ is also open (resp. closed) for any subset $A$ of $Y$.
2. Let $(A_i)_{i\in I}$ be a covering of $Y$ such that either (1) it is a locally finite closed covering, or (2) $(\interior A_i)_{i\in I}$ is an open covering of $Y$. If each $f\vert_{f^{-1}(A_i)}$ is open (resp. closed), then so is $f$.
:::
::: Proof
For the first result, any open (resp. closed) set of $f^{-1}(A)$ can be written as $U\cap f^{-1}(A)$ for some open (resp. closed) set $U$ of $X$. Then

$$f\vert_{f^{-1}(A)}(U\cap f^{-1}(A))=f(U)\cap A$$

and $f(U)$ is open (resp. closed) by assumption, so we obtain the desired result.

The second result can be proved similarly. Let $U$ be an open (resp. closed) set of $X$, and define $U_i$ by

$$U_i=U\cap f^{-1}(A_i)$$

Then $f\vert_{f^{-1}(A_i)}(U_i)=f(U)\cap A_i$, so by assumption $f(U)\cap A_i$ is open (resp. closed) in $A_i$ for all $i$. In case (1), each $A_i$ is closed. Hence the sets $f(U)\cap A_i$ (if $U$ is closed) or $A_i\setminus f(U)$ (if $U$ is open) form a locally finite family of closed sets of $Y$, and by [§Interior, Closure, and Boundary, ⁋Proposition 4](/en/math/topology/other_concepts#prop4){: data-lid="ej1v1" } their union, which is $f(U)$ or $Y\setminus f(U)$ respectively, is closed. In case (2), each $\interior A_i$ is open. Hence the sets $f(U)\cap\interior A_i$ (if $U$ is open) or $(\interior A_i)\setminus f(U)$ (if $U$ is closed) are open in $Y$, and so is their union, which is $f(U)$ or $Y\setminus f(U)$ respectively.
:::

## Equivalence Relations

::: Definition 4
An equivalence relation $R$ on a topological space $X$ is said to be *open (resp. closed)* if the canonical map $X \rightarrow X/R$ is open (resp. closed).
:::

The following is easy to show.

::: Proposition 5
Let $f:X \rightarrow Y$ be a continuous function between two topological spaces $X,Y$, and consider the canonical decomposition of $f$

$$X \overset{p}{\rightarrow} X/R \overset{h}{\rightarrow} f(X)\overset{i}{\rightarrow}Y$$

Then the following are all equivalent.

1. $f$ is open (resp. closed).
2. $p,h,i$ are all open (resp. closed).
3. $R$ is open (resp. closed), $h$ is a homeomorphism, and $f(X)$ is an open (resp. closed) subset of $Y$.
:::

## Properties of Open Mappings

We now study the properties of open mappings and of closed mappings, beginning with open mappings.

::: Proposition 6
:::

---

**References**

**[Bou]** N. Bourbaki, <i>General Topology</i>. Elements of mathematics. Springer, 1995.
