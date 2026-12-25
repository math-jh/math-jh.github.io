---
title: "Monotone Functions"
description: "We define the restriction of a preorder relation to a subset and the product of preorder relations, and see how these constructions carry over to order relations. We then treat monotone functions, defining increasing and decreasing functions as well as strictly increasing and strictly decreasing functions."
excerpt: "Operations on ordered sets and monotone functions"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/monotone_functions
sidebar: 
    nav: "set_theory-en"

date: 2021-08-22
weight: 15
translated_at: 2026-06-02T21:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-05T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Restriction of a Preorder Relation

Let $(R,A,A)$ be a preorder relation, and let $A'\subseteq A$ be any subset. Then $R\cap (A'\times A')$ defines a preorder relation on $A'$.

::: Proposition 1
The above set $R\cap (A'\times A')$ is a preorder relation defined on $A'$.
:::
::: Proof
Any $x\in A'$ is also an element of $A$, so $(x,x)\in R$. Moreover $(x,x)\in A'\times A'$, so $(x,x)\in R\cap(A'\times A')$.

Now suppose $(x,y),(y,z)\in R\cap (A'\times A')$. Then $x,y,z\in A'$ and $(x,y),(y,z)\in R$. Since $R$ is transitive, $(x,z)\in R$, and since $x,z\in A'$, we have $(x,z)\in R\cap(A'\times A')$.
:::

Intuitively, this relation is just the restriction of $\leq_R$ to $A'$. By a slight abuse of notation, we also write it as $\leq_R$.

## Product of Preorder Relations

Let $I$ be any index set, and let preorder relations $(R_i,A_i,A_i)$ be given. For two arbitrary elements $x=(x_i)_{i\in I}$ and $y=(y_i)_{i\in I}$ of the product $\prod_{i\in I} A_i$, we can consider the relation

$$x\leq y\iff \forall i((i\in I)\implies(x_i\leq_{\tiny R_i} y_i))$$

::: Proposition 2
The above relation $\leq$ is a preorder relation defined on $\prod A_i$.
:::
::: Proof
For any $(x_i)\in \prod A_i$, since $x_i\leq_{\tiny R_i} x_i$ holds for all $i\in I$, we have $(x_i)\leq (x_i)$.

Now suppose $(x_i)\leq (y_i)$ and $(y_i)\leq (z_i)$. Then for all $i\in I$,

$$x_i\leq y_i\leq z_i\implies x_i\leq z_i$$

holds, and therefore $(x_i)\leq (z_i)$.
:::

::: Example 3
 A function $f$ from any set $A$ to $B$ can be viewed as an element of $B^A=\prod_{a\in A}B$, the product indexed by $A$ with one copy of $B$ for each $a\in A$.

Now suppose that a preorder relation $R$ is defined on $B$. By [Proposition 2](#prop2){: data-lid="avdib" }, the product of preorder relations defines a preorder relation on the set of functions $B^A$. If we write it as $\leq$, then $f\leq g$ means that $f(x)\leq_{\tiny R} g(x)$ for every $x\in A$.
:::

Everything in the preceding two sections remains valid if preorder relations are replaced by order relations throughout. That is, if the given preorder relations are antisymmetric, and hence order relations, then the preorder relations obtained in [Proposition 1](#prop1){: data-lid="gpisb" } and [Proposition 2](#prop2){: data-lid="xv0f2" } are also antisymmetric, and hence order relations.

In this setting, strict orders require some care. For instance, let $R$ be an order relation on a set $B$, and let $S$ be the strict order defined by $R$. The strict order $<$ obtained from the order relation $\leq$ of [Example 3](#ex3){: data-lid="ii8st" } is *different* from the relation defined by

$$f< g\iff\forall x\bigl((x\in A)\implies (f(x)<_{\tiny R}g(x))\bigr)$$

Indeed, $f<g$ holds even if $f(y)<_{\tiny R} g(y)$ for only *a single* $y\in A$ and $f(x)\leq_{\tiny R} g(x)$ for all remaining $x\in A$.

## Monotone Functions

::: Definition 4
Let $A$ and $A'$ be sets equipped with preorders $R,R'$, respectively. A function $f:A\rightarrow A'$ is called an *increasing function* if $x\leq_{\tiny R} y\implies f(x)\leq_{\tiny R'} f(y)$ always holds. If $x\leq_{\tiny R}y\implies f(y)\leq_{\tiny R'} f(x)$ always holds, it is called a *decreasing function*. Increasing and decreasing functions are collectively called *monotone functions*.
:::

::: remark Remark {#rmk}
Any constant function is both increasing and decreasing. However, the converse does not hold. Let $A$ be a set with two or more elements, and consider the order relation $=$ defined on it. Then the identity function from $A$ to $A$ is both increasing and decreasing, but it is not constant.
:::

Replacing $\leq$ with $<$ gives the following definition.

::: Definition 5
Let $A$ and $A'$ be sets equipped with strict orders $S,S'$, respectively. A function $f:A\rightarrow A'$ is a *strictly increasing function* if $x <_{\tiny S} y\implies f(x) <_{\tiny S'} f(y)$ always holds, and a *strictly decreasing function* if $x <_{\tiny S} y\implies f(y)<_{\tiny S'}f(x)$ always holds. Strictly increasing and strictly decreasing functions are collectively called *strictly monotone functions*.
:::

::: remark Remark {#rmk-strict}
By definition, an injective monotone function is always strictly monotone. Here too, the converse does not always hold. For example, define a strict order $\prec$ on $\mathbb{N}$ by

$$m\prec n\iff ((n-m\text{ is even}) \wedge (m<n))$$

and let $A$ be the resulting set. That is, in $A$, even numbers can be compared with even numbers and odd numbers with odd numbers, but an even number and an odd number cannot be compared. Let $B$ be the ordered set of natural numbers $\mathbb{N}$ with the usual strict order $<$. Then the function from $A$ to $B$ given by $m\mapsto \lfloor m/2\rfloor$ is strictly increasing but not injective.

{% diagram Math/Set_Theory/Monotone_Functions-1.svg width="12.99em" alt="A strictly increasing function folding two chains onto one" %}
:::

::: Proposition 6
Let $A$ and $A'$ be ordered sets, let $u:A\rightarrow A'$ and $v:A'\rightarrow A$ be decreasing functions, and suppose that $v(u(x))\geq x$ and $u(v(x'))\geq x'$ hold for all $x\in A$ and $x'\in A'$. Then $u\circ v\circ u=u$ and $v\circ u\circ v=v$.
:::

::: Proof
Since $u$ is decreasing, $v(u(x))\geq x$ gives $u(v(u(x)))\leq u(x)$ for all $x$. On the other hand, the second inequality in the assumption gives $u(v(u(x)))\geq u(x)$. Since $A'$ is an ordered set, antisymmetry yields $u(v(u(x)))=u(x)$, that is, $u\circ v\circ u=u$. The same argument with $u$ and $v$ interchanged gives $v\circ u\circ v=v$.
:::

---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
