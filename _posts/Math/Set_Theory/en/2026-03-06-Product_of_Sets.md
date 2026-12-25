---
title: "Product of Sets"
description: "We define the product of sets in terms of functions, as a generalization of ordered pairs, and study projection functions and the structure of products. We also look at when induced maps are injective or surjective."
excerpt: "The product of sets defined by functions, projection functions, and bijections between sets of functions"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/product_of_sets
sidebar: 
    nav: "set_theory-en"

date: 2021-08-15
weight: 10
translated_at: 2026-06-02T11:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-01T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Product of Sets

The most natural generalization of an ordered pair is a function. For example, an $n$-tuple can be thought of as a function with domain $I=\{1,2,\cdots, n\}$ that, when given $i$, returns the $i$-th component.

For two sets $A_1$ and $A_2$, for instance, $A_1\times A_2$ is the collection of ordered pairs $(x_1,x_2)$. If we view ordered pairs as functions in this way, $A_1\times A_2$ becomes a *collection of functions* $f$ with domain $\{1,2\}$ satisfying $f(1)=x_1\in A_1$ and $f(2)=x_2\in A_2$. 

It is then natural to define the product of a general family as follows.

::: Definition 1
Let $(A_i)_{i\in I}$ be a family of sets. The collection $P$ of all functions $f$ from $I$ to $\bigcup A_i$ satisfying $x_i=f(i)\in A_i$ is called the *product* of this family.

As with families of sets, we write the elements of $P$ as $(x_i)_{i\in I}$, and we call each $x_i$ the *$i$-th component*. The function sending $F\in P$ to $F(i)$ is called the *$i$-th projection function* and is denoted by $\pr_i$.
:::

Thus, considering a product of sets amounts to considering a *set of functions*. 

Let $A,B$ be sets. The graph of a function from $A$ to $B$ is an element of $\mathcal{P}(A\times B)$, so the collection of all such graphs is a subset of $\mathcal{P}(A\times B)$. We denote it by $B^A$. We also write $\Fun(A,B)$ for the set of functions from $A$ to $B$. Then for any $F\in B^A$, $f=(F,A,B)$ is a function from $A$ to $B$, and this correspondence $F\mapsto f$ is a function from $B^A$ to $\Fun(A,B)$. 

In the other direction, we can assign to any function $f=(F,A,B)$ the element $F$ of $B^A$. It is easy to verify that this correspondence is a function, and moreover that it is the inverse of the correspondence defined above. That is, there exists a natural bijection between $B^A$ and $\Fun(A,B)$, so we can regard these two sets as the same.

Given functions $u:A'\rightarrow A$ and $v:B\rightarrow B'$, consider the following diagram.

{% diagram Math/Set_Theory/Product_of_Sets-1.svg width="6.11em" alt="induced_mapping" %}

Each function $f:A\rightarrow B$ in this diagram gives rise to a function $\tilde{f}=v\circ f\circ u$ from $A'$ to $B'$. The correspondence $f\mapsto \tilde{f}$ is a function from $\Fun(A, B)$ to $\Fun(A', B')$.

::: Proposition 2
In the diagram above, if $u$ is surjective and $v$ is injective, then $f\mapsto \tilde{f}$ is injective. If $u$ is injective and $v$ is surjective, then $f\mapsto \tilde{f}$ is surjective.
:::
::: Proof
First, suppose $u$ is surjective and $v$ is injective. To show that the function $f\mapsto\tilde{f}$ is injective, we must show that $\tilde{f}=\tilde{g}$ implies $f=g$. Let $s$ be a section of $u$ and $r$ a retraction of $v$. If $\tilde{f}=\tilde{g}$, then

$$\begin{aligned}
  f&=\id_B\circ f\circ\id_A=(r\circ v)\circ f\circ(u\circ s)=r\circ(v\circ f\circ u)\circ s\\
  &=r\circ\tilde{f}\circ s=r\circ\tilde{g}\circ s\\
  &=r\circ(v\circ g\circ u)\circ s=(r\circ v)\circ g\circ (u\circ s)=\id_B\circ g\circ\id_A=g
\end{aligned}$$

so $f=g$. Hence the given function is injective. 

Now suppose $u$ is injective and $v$ is surjective. We must show that for any $f'\in\Fun(A',B')$, there exists $f\in\Fun(A,B)$ such that $\tilde{f}=f'$. Let $r'$ be a retraction of $u$ and $s'$ a section of $v$. Then

$$f'=\id_{B'}\circ f'\circ\id_{A'}=(v\circ s')\circ f'\circ(r'\circ u)=v\circ(s'\circ f'\circ r')\circ u$$

so $f=s'\circ f'\circ r'$ is an element of $\Fun(A,B)$ and satisfies $f'=\tilde{f}$. Therefore, the given function is surjective.
:::

In particular, if both $u$ and $v$ are bijections, then $f\mapsto \tilde{f}$ is also a bijection. 

We saw earlier that the sum of sets satisfies a universal property, and the product satisfies a similar one.

::: Theorem 3
Let $P$ be the product of a family of sets $(A_i)$, with projection functions $\pr_i:P\rightarrow A_i$. For any other set $B$ and any functions $f_i:B\rightarrow A_i$, there exists a unique function $f:B\rightarrow P$ satisfying $f_i=\pr_i\circ f$.
:::
::: Proof
First, suppose the functions $f,f'$ both satisfy the condition $f_i=\pr_i\circ f$. We must show that $f(y)=f'(y)$ for any $y\in B$. Since $f(y)$ and $f'(y)$ are elements of $P$, they are functions (ordered pairs), and are therefore determined by their values at each $i$ (their $i$-th coordinates). It thus suffices to show that $\pr_i(f(y))=\pr_i(f'(y))$ for any $y\in B$ and $i\in I$. But

$$\pr_i(f(y))=f_i(y)=\pr_i(f'(y))$$

so such a function $f$ must be unique.

For existence, we again take a hint from the uniqueness proof and define the value of $f(y)$ as

> the function satisfying $(f(y))(i)=f_i(y)$ (or the ordered pair whose $i$-th coordinate is $f_i(y)$)

It then suffices to show that this correspondence $y\mapsto f(y)$ is indeed a function.
:::

Since at least one $(P, \pr_i)$ satisfies the conditions of [Theorem 3](#thm3){: data-lid="b2jpu" } ([Definition 1](#def1){: data-lid="nv6h6" }), we may also take these conditions as the definition of the product. That is, the product of $(A_i)_{i\in I}$ consists of a set $\prod_{i\in I} A_i$ and functions $\pr_i:\prod_{i\in I}A_i\rightarrow A_i$ satisfying the following universal property.

{% diagram Math/Set_Theory/Product_of_Sets-2.svg width="13.48em" alt="universal_property_of_product" %}

Exactly the same argument as in [§Sum of Sets, ⁋Corollary 9](/en/math/set_theory/sum_of_sets#cor9){: data-lid="uzl6x" } shows that the object satisfying this universal property, together with the $\pr_i$, is also unique up to bijection.

::: Proposition 4
Let $A$, $B$, $C$ be sets and let $f:B\times C\rightarrow A$. If $\tilde{f}$ is the function from $C$ to $\Fun(B,A)$ given by $y\mapsto f(-,y)$, then $f\mapsto\tilde{f}$ is a bijection. That is, there exists a bijection between $\Fun(B\times C,A)$ and $\Fun(C, \Fun(B, A))$.
:::

::: Proof
Since $\tilde{f}$ is a function from $C$ to $\Fun(B,A)$, we have $\tilde{f}\in\Fun(C,\Fun(B,A))$, so $f\mapsto\tilde{f}$ is a function from $\Fun(B\times C, A)$ to $\Fun(C, \Fun(B,A))$. To show that it is bijective, we construct its inverse.

Let $g\in\Fun(C, \Fun(B,A))$. Then $g(y)$ is an element of $\Fun(B, A)$ for any $y\in C$, and we define $\bar{g}:B\times C\rightarrow A$ to be the function sending $(x, y)$ to $g(y)(x)$. Sending each $g\in \Fun(C,\Fun(B,A))$ to $\bar{g}$ then defines a function

$$\begin{aligned}
-:\Fun(C, \Fun(B,A))&\rightarrow\Fun(B\times C,A)\\
g\phantom{function}&\mapsto\phantom{function}\bar{g}
\end{aligned}$$

As mentioned above, we must show that $-$ is the inverse of the original function

$$\begin{aligned}
{\sim}:\Fun(B\times C,A)&\rightarrow\Fun(C, \Fun(B,A))\\
f\phantom{function}&\mapsto\phantom{function}\tilde{f}
\end{aligned}$$

For any $f:B\times C\rightarrow A$, we have $\tilde{f}\in \Fun(C, \Fun(B, A))$. Sending this back to $\Fun(B\times C,A)$ via $-$, we obtain the function $\bar{\tilde{f}}$ that sends $(x, y)$ to $\tilde{f}(y)(x)$. Since $\tilde{f}(y)$ is the function $f(-, y)$, we have $\bar{\tilde{f}}=f$.  
In the other direction, for any $g\in\Fun(C, \Fun(B, A))$, we first take $\bar{g}$ and then look at $\tilde{\bar{g}}$, which is the function given by $y\mapsto \bar{g}(-,y)$. By the definition of $\bar{g}$, this is in turn the function sending $y$ to $g(y)(-)$. That is, $\tilde{\bar{g}}$ is again $g$. Since $\bar{\tilde{f}}=f$ and $\tilde{\bar{g}}=g$, the two functions are inverse to each other. In other words, we have shown the following.

$$\begin{aligned}
  f\overset{\sim}{\rightarrow}&\tilde{f}\overset{-}{\rightarrow}\bar{\tilde{f}}=f,\\
  g\overset{-}{\rightarrow}&\bar{g}\overset{\sim}{\rightarrow}\tilde{\bar{g}}=g
\end{aligned}$$

Therefore ${\sim}:f\mapsto\tilde{f}$ is a bijection.
:::

Right after defining unions, we saw in [§Union and Intersection, ⁋Proposition 4](/en/math/set_theory/union_and_intersection#prop4){: data-lid="kwrbs" } that changing the index set via a surjection has no effect. For products of sets, changing the index set via a bijection has no effect.

::: Proposition 5
Let $(A_i)_{i\in I}$ be a family of sets and let $u:K\rightarrow I$ be a bijection. The function $F\mapsto F\circ u$ sending each $F\in\prod_{i\in I}A_i$ to $F\circ u\in\prod_{k\in K}A_{u(k)}$ is a bijection.
:::

::: Proof
Consider the following diagram.

{% diagram Math/Set_Theory/Product_of_Sets-3.svg width="12.89em" alt="induced_bijection" %}

This is the diagram used above to define $\tilde{f}=v\circ f\circ u$, with $A'=K$, $A=I$, $B=B'=\bigcup_{i\in I}A_i$, and $v$ the identity function. Since $u$ and $v$ are both bijections, [Proposition 2](#prop2){: data-lid="8lx5z" } shows that $F\mapsto F\circ u$ is a bijection from $\Fun(I,\bigcup_{i\in I}A_i)$ to $\Fun(K,\bigcup_{k\in K}A_{u(k)})$. Moreover, since $u$ is a bijection, $F(i)\in A_i$ holds for all $i\in I$ if and only if $(F\circ u)(k)\in A_{u(k)}$ holds for all $k\in K$. Therefore this bijection restricts to a bijection between $\prod_{i\in I}A_i$ and $\prod_{k\in K}A_{u(k)}$.
:::



---
**References**

**[HJJ]** K. Hrbacek, T.J. Jeck, and T. Jech. *Introduction to Set Theory*. Lecture Notes in Pure and Applied Mathematics. M. Dekker, 1978.  
**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
