---
title: "Functions"
description: "We define functions as binary relations using singletons, and explain domains, values, and the notation for images and preimages. We then cover constant functions, family notation, commutative diagrams, and extensions and restrictions of functions."
excerpt: "The definition of functions, constant functions, commutative diagrams, extensions and restrictions"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/functions
sidebar: 
    nav: "set_theory-en"

date: 2021-08-15
weight: 5
translated_at: 2026-06-02T11:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-01T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We defined binary relations in the preceding posts. According to that definition, the binary relation $<$ on the set of natural numbers $\mathbb{N}$ is the following set.

$${<}=\{(0,1),(0,2),\ldots, (1,2),(1,3),\ldots\}$$

{% diagram Math/Set_Theory/Functions-1.svg width="12.67em" alt="elements" %}

In the notation of [§Binary Relations, ⁋Definition 6](/en/math/set_theory/binary_relation#def6){: data-lid="0h5zg" }, ${<}(1)$ is the collection of all $n\in\mathbb{N}$ such that $(1,n)\in{<}$, and thus

$${<}(1)=\{2,3,\ldots\}$$

Conversely, if we know the set ${<}(k)$ for every natural number $k$, we can recover the set $<$.

The same discussion applies to a general binary relation $(R,A,B)$, so giving a binary relation $R$ is precisely the same as giving a rule that assigns to each $a\in A$ the set $R(a)$. From this point of view, a function can be thought of as a binary relation such that $R(a)$ is a singleton for every $a\in A$.

## Definition of a Function

::: Definition 1
For a nonempty set $A$, a binary relation $f=(F,A,B)$ is called a *function* if $A=\pr_1F$ and $F(\{x\})$ is a singleton[^1] for each $x\in A$.
:::

The condition $A=\pr_1F$ means that every element $x$ of $A$ corresponds to *at least* one $y\in B$, and the second condition means that every $x\in A$ corresponds to *at most* one $y\in B$. Therefore, $f=(F,A,B)$ is a function if and only if the following holds.

> For every $x\in A$, there exists a *unique* $y\in B$ such that $(x,y)\in F$.

This $y$ is called the *value* of $f$ at $x$, and the unique element of the set $F(\{x\})$ is denoted by $f(x)$. The set $A=\pr_1F$ is called the *domain* of $f$.

In line with this notation, we write $f(X)$ instead of $F(X)$ for the image of a set $X\subseteq A$ under the binary relation $F$, and $f^{-1}(Y)$ instead of $F^{-1}(Y)$ for the preimage of a set $Y\subseteq B$. ([§Binary Relations, ⁋Definition 4](/en/math/set_theory/binary_relation#def4){: data-lid="7awyn" } and [§Operations on Binary Relations, ⁋Definition 1](/en/math/set_theory/operation_of_binary_relations#def1){: data-lid="858xe" }) The triple $f=(F,A,B)$ is written simply as $f:A\rightarrow B$.

The set

$$F=\{(x,y)\mid (y=f(x))\wedge(x\in A)\}$$

representing the function $f=(F,A,B)$ can also be thought of as the *graph of the function* drawn on the *coordinate plane* $A\times B$. More generally, a binary relation $R$ can be thought of as the *graph of the binary relation*. A function $f$ is a *constant function* if $f(x)=f(x')$ for all $x,x'\in \pr_1 F$.

In special cases, the values of a function are also written as $f_x$ or the like. When this notation is used, the domain of $f$ is called an *index set*, and $F$ is called a *family*. When $f=(F,I,A)$ is regarded as a family, $F$ is denoted by $(f_i)_{i\in I}$.

If $f$ is a function from a set $A$ to itself, then $x\in A$ is said to be *fixed* by $f$ if $f(x)=x$. 

::: Definition 2
For any set $A$, we define the *identity function* $\id_A$ to be the triple $(\Delta_A,A,A)$. That is, $\id_A$ is the function defined by $\id_A(x)=x$ for all $x\in A$.
:::

By definition, $\id_A$ fixes every element of $A$.

## Commutative diagram

When dealing with many functions at once, it is convenient to use *diagrams* such as the following.

{% diagram Math/Set_Theory/Functions-2.svg width="14.35em" alt="commutative_diagram" %}

Here $A\overset{f}{\rightarrow}B$ is shorthand for $f:A\rightarrow B$.  

In this situation, if $(i\circ g)(x)=(j\circ h)(x)$ for every $x\in B$, then the square

{% diagram Math/Set_Theory/Functions-3.svg width="9.95em" alt="commuting_square" %}

is said to *commute*. Similarly, the diagram

{% diagram Math/Set_Theory/Functions-4.svg width="5.73em" alt="commuting_triangle" %}

is a *commutative diagram* if $h(x)=(f\circ g)(x)$ holds for all $x$. We also write this simply as $h=f\circ g$, a notation which implies not only that $H=F\circ G$ but also that the two sides have the same source and the same target.

When dealing with diagrams, we regard the function $\id_A$ from $A$ to $A$ as drawn for each object $A$, even if no arrow for it is shown explicitly. Strictly speaking, therefore, the commutativity of the triangle above includes not only $h=f\circ g$ but also

$${\id_B}\circ h=f\circ g,\qquad h\circ{\id_C}=f\circ{\id_A}\circ g,\quad\cdots$$

and so on. By the properties of the identity function in [§Operations on Binary Relations, ⁋Definition 9](/en/math/set_theory/operation_of_binary_relations#def9){: data-lid="rj8bp" }, however, these equations are all the same as $h=f\circ g$. On the other hand, the diagram

{% diagram Math/Set_Theory/Functions-5.svg width="5.73em" alt="commuting_triangle_2" %}

commutes if and only if the three conditions

$${\id_A}=g\circ h\circ f,\quad {\id_B}=f\circ g\circ h,\quad {\id_C}=h\circ f\circ g$$

all hold. In particular, the diagram

{% diagram Math/Set_Theory/Functions-6.svg width="5.39em" alt="inverses" %}

commutes if and only if $g\circ f=\id_A$ and $f\circ g=\id_B$.

## Extension and Restriction of Functions

::: Definition 3
Two functions $f=(F,A,B),f'=(F',A',B')$ are *compatible* on a set $S$ if $S$ is contained in the domains of both $f$ and $f'$, and $f(x)=f'(x)$ for all $x\in S$.
:::

Let $f$ and $f'$ be two functions, and suppose $S=\pr_1 F\cap\pr_1 F'$ is nonempty. If the two functions are compatible on $S$, then we can define a new function $g$ with domain $\pr_1F\cup\pr_1F'$ by

$$g(x)=\begin{cases}f(x)&x\in \pr_1F\setminus\pr_1F'\\ f(x)=f'(x)&x\in \pr_1F\cap\pr_1F'\\ f'(x)&x\in\pr_1F'\setminus\pr_1F\end{cases}$$

We give this situation a name as follows.

::: Definition 4
Let $f=(F,A,B)$ and $f'=(F',A',B')$ be two functions. If $F\subseteq F'$ and $B\subseteq B'$, then $f'$ is called an *extension* of $f$, and we say that $f'$ extends $f$.
:::

In the other direction, we can restrict a function to a smaller domain. Let $f=(F,A,B)$ be a function and let $X\subseteq A$. If we define a relation $R$ by

> $(x\mathrel{R} y)$ if and only if $((x\in X)\wedge(y=f(x)))$

then the collection $R$ of all $(x,y)$ satisfying this is a function with domain $X$. We can therefore define a new function as follows.

::: Definition 5
The function $R$ defined above is called the *restriction* of $f$ to $X$, and is denoted by $f\vert_{X}$.
:::



---
**References**

**[Bou]** N. Bourbaki, *Theory of Sets*. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---

[^1]: Strictly speaking, we have not yet defined the size of a set, but this condition can be expressed, for instance, as $x,y\in R(a)\implies x=y$.
