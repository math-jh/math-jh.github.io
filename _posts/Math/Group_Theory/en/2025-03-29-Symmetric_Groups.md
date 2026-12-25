---
title: "Symmetric Groups"
description: "We define the symmetric group on a set and introduce cycle notation, composition of cycles, and disjoint cycles. We then cover cycle decomposition, the sign, the alternating group, and Cayley's theorem."
excerpt: "Cycle decomposition and sign in the symmetric group, the alternating group, and Cayley's theorem"

categories: [Math / Group Theory]
permalink: /en/math/group_theory/symmetric_groups
sidebar: 
    nav: "group_theory-en"

date: 2025-03-29
weight: 1
translated_at: 2026-05-31T10:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-10T07:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the [Algebraic Structures](/en/algebraic_structures) category we were interested in the properties shared by various algebraic structures. This approach gives a good overall picture of how algebraic theories develop, but it is not well suited to details such as computing with a specific group. In this category we therefore study properties of groups that were not covered in the [Algebraic Structures](/en/algebraic_structures) category. 

## Symmetric Groups

We begin the [Group Theory](/en/group_theory) category by looking at some specific groups. 

::: Definition 1
For the set $[n]=\{1,\ldots, n\}$, the automorphism group $\Aut([n])$ of $[n]$ in $\Set$ is called the *symmetric group* and is denoted by $S_n$. ([\[Category Theory\] §Category, ⁋Definition 9](/en/math/category_theory/categories#def9){: data-lid="394kx" })  
:::

That is, the elements of $S_n$ are bijections from the set $[n]$ to $[n]$, and the operation of $S_n$ is composition of functions. The elements of $S_n$ are called *permutations*.

Let $\sigma: [n] \rightarrow [n]$ be a permutation, and consider the $n+1$ elements

$$1=\sigma^0(1), \quad\sigma(1)=\sigma^1(1),\quad\sigma^2(1),\quad\cdots, \quad\sigma^n(1)\tag{$\ast$}$$

of the set $[n]$. By the pigeonhole principle there exist two distinct integers $0\leq k_1,k_2\leq n$ such that $\sigma^{k_1}(1)=\sigma^{k_2}(1)$. Assuming $k_1< k_2$ for convenience, we obtain $\sigma^{k_2-k_1}(1)=1$. Moreover, if $k$ is the smallest positive integer satisfying $\sigma^k(1)=1$, then the above shows that $k\leq n$, and we can introduce the notation

$$(1\quad \sigma(1)\quad \sigma^2(1)\quad\cdots\quad\sigma^{k-1}(1))$$

By definition this denotes the function sending $1$ to $\sigma(1)$, $\sigma(1)$ to $\sigma^2(1)$, $\ldots$, $\sigma^{k-2}(1)$ to $\sigma^{k-1}(1)$, and $\sigma^{k-1}(1)$ to $\sigma^k(1)=1$. More generally,

$$(a_1\quad a_2\quad\cdots\quad a_{k})$$

denotes the function that sends $a_1$ to $a_2$, $\ldots$, $a_{k-1}$ to $a_{k}$, and $a_k$ to $a_1$ and fixes all the remaining elements. Such a function is called a *cycle* of length $k$. For two cycles $\sigma$, $\tau$, the product $\sigma\tau$ means the composition $\sigma\circ\tau$ of the functions $\sigma$ and $\tau$. 

::: Example 2
Consider the element $\sigma=(1\quad 2\quad 3)$ of $S_3$. This function sends $1$ to $2$, $2$ to $3$, and $3$ to $1$. Now consider the composition

$$\tau_1\tau_2=(2\quad 3)(1\quad 3)$$

First, $\tau_2$ sends $1$ to $3$, $2$ to $2$, and $3$ to $1$. Then $\tau_1$ sends $3$ (which was originally $1$) to $2$, and $2$ to $3$, so $\tau_1\tau_2$ sends $1$ to $2$, $2$ to $3$, and $3$ to $1$. That is, $\sigma=\tau_1\tau_2$ as functions. On the other hand, for the composition

$$\tau_2\tau_1=(1\quad 3)(2\quad 3)$$

we see that $1$ is sent to $3$, $2$ to $1$, and $3$ to $2$. Hence $\tau_1\tau_2\neq\tau_2\tau_1$. 
:::

The above example is to be expected, since elements of $S_n$ are composed as functions, and composition of functions is not commutative in general. In special cases, however, two functions may commute. 

::: Definition 3
Permutations $\sigma_1,\ldots,\sigma_r\in S_n$ are *disjoint* if, whenever $\sigma_i(k)\neq k$ for some $i$, we have $\sigma_j(k)=k$ for all $j\neq i$. 
:::

If $\sigma_i(k)\neq k$ for some $k$, then $\sigma_i(\sigma_i(k))\neq \sigma_i(k)$ because $\sigma_i$ is injective. Thus, by [Definition 3](#def3){: data-lid="1sjh6" }, $\sigma_j$ fixes both $k$ and $\sigma_i(k)$ for every $j$ other than $i$. It follows that the product of disjoint permutations $\sigma_1,\ldots,\sigma_r\in S_n$ does not depend on the order of the factors. Moreover, the following holds.

::: Proposition 4
Any non-identity permutation in $S_n$ can be written as a product of disjoint cycles.
:::
::: Proof
Define an equivalence relation $\sim$ on the set $[n]$ by

$$i\sim j\iff \sigma^m(i)=j\text{ for some $m$}$$

and let its quotient set be

$$[n]/{\sim}=\{C_1, \ldots, C_r\}$$

If for each $1\leq k\leq r$ we define

$$\sigma_k(x)=\begin{cases}\sigma(x)&\text{if $x\in C_k$}\\x&\text{otherwise}\end{cases}$$

then these are disjoint cycles and their product is $\sigma$.
:::

One advantage of writing a permutation as a product of disjoint cycles in this way is that the order of the permutation $\sigma$ is easy to read off. If $\sigma=\sigma_1\cdots\sigma_r$, then the order of $\sigma$ is the least common multiple of the orders of $\sigma_1,\ldots, \sigma_r$, and the orders of the cycles $\sigma_1,\ldots, \sigma_r$ are, of course, their respective lengths.

We call a cycle of length $2$ a *transposition*. It simply swaps the two numbers appearing in the cycle. The above proposition then gives the following.

::: Corollary 5
Any permutation in $S_n$ can be written as a product of transpositions.
:::
::: Proof
By [Proposition 4](#prop4){: data-lid="rifbr" }, it suffices to prove that an arbitrary cycle can be written as a product of transpositions.

$$(k_1\quad k_2\quad \cdots\quad k_r)=(k_{r-1}\quad k_r)(k_{r-2}\quad k_r)\cdots(k_2\quad k_r)(k_1\quad k_r).$$
:::

In fact, just two elements suffice to express every element of $S_n$.

::: Proposition 6
Every element of $S_n$ can be written as a product of copies of $(1\quad 2)$ and $(1\quad 2\quad \cdots\quad n)$.
:::

To prove this, we first need the following.

::: Lemma 7
Let $\sigma\in S_n$. Then $\sigma(1\quad 2)\sigma^{-1}=(\sigma(1)\quad \sigma(2))$.
:::

Of course, $1$ and $2$ may be replaced by any other numbers.

::: Proof (Lemma 7)
For any $i\geq 3$, consider the value of $\sigma(1\quad 2)\sigma^{-1}(\sigma(i))$. First, $\sigma^{-1}$ sends $\sigma(i)$ to $\sigma^{-1}(\sigma(i))=i$. Since $i\geq 3$, this value is unchanged by $(1\quad 2)$, and the final $\sigma$ sends it back to $\sigma(i)$. That is, every $\sigma(i)$ with $i\geq 3$ is fixed by this permutation, so we only need to see where $\sigma(1)$ and $\sigma(2)$ go.

First, $\sigma^{-1}$ sends $\sigma(1)$ to $1$. Then $(1\quad 2)$ sends this to $2$, and finally $\sigma$ sends $2$ to $\sigma(2)$, so $\sigma(1)$ is mapped to $\sigma(2)$. Similarly, one can show that $\sigma(2)$ is mapped to $\sigma(1)$.

Therefore $\sigma(1\quad 2)\sigma^{-1}=(\sigma(1)\quad \sigma(2))$.
:::

Taking $\sigma=(1\quad 2\quad \cdots\quad n)$, $(1\quad 2\quad \cdots\quad n)^2$, $\ldots$ in [Lemma 7](#lem7){: data-lid="iq4mh" }, we obtain $(2\quad 3)$, $(3\quad 4)$, $\ldots$. For any $(a\quad b)$, where we may assume $a<b$ without loss of generality, we have

$$\begin{aligned}
    (a\quad b)&=(a\quad a+1)(a+1\quad b)(a\quad a+1)\\
    &=(a\quad a+1)(a+1\quad a+2)(a+2\quad b)(a+1\quad a+2)(a\quad a+1)\\
    &=\cdots\\
    &=(a\quad a+1)(a+1\quad a+2)\cdots(b-1\quad b)\cdots(a+1\quad a+2)(a\quad a+1)
\end{aligned}$$

so $(a\quad b)$ can be written as a product of cycles of the form $(i\quad i+1)$. Therefore $(1\quad 2)$ and $(1\quad 2\quad \cdots\quad n)$ generate every $(a\quad b)$. Moreover, since any cycle $(a_1\quad a_2\quad \cdots\quad a_k)$ satisfies

$$(a_1\quad a_2\quad \cdots\quad a_k)=(a_1\quad a_2)(a_2\quad a_3)\cdots(a_{k-1}\quad a_k)$$

the elements $(1\quad 2)$ and $(1\quad 2\quad \cdots\quad n)$ generate all cycles, and hence every element of $S_n$. This proves [Proposition 6](#prop6){: data-lid="w83dx" }.

::: Theorem 8 (Cayley)
For any finite group $G$, there exists a natural number $n$ such that $G$ is isomorphic to a subgroup of $S_n$.
:::
::: Proof
In other words, it suffices to find a suitable injective homomorphism $\iota:G\rightarrow S_n$. For each element $g$ of $G$, define the *left translation map*

$$L_g: G\rightarrow G,\qquad x\mapsto gx$$

By the cancellation law, $L_g$ is injective. Since for any $x\in G$ we have

$$x=g(g^{-1}x)=L_g(g^{-1}x)$$

$L_g$ is also surjective. That is, $L_g$ is a bijection on the set $G$. Let $\lvert G\rvert=n$. Then every $L_g$ can be viewed as an element of $S_n$. If we now define $T:G\rightarrow S_n$ by

$$T(g)=L_g$$ 

then for any $x\in G$ we have

$$T(gh)(x)=L_{gh}(x)=(gh)x=g(hx)=L_g(L_h(x))=\big(T(g)\circ T(h)\big)(x)$$

so $T$ is a group homomorphism. Also, if $L_g=L_h$, evaluating at $x=e$ gives $g=h$. Hence $T$ is injective, and we obtain the desired result.  
:::

## Alternating Groups

::: Definition 9
For an element $\sigma$ of $S_n$, a pair $(i,j)$ with $i<j$ but $\sigma(i)>\sigma(j)$ is called an *inversion*. If the number of inversions is odd, $\sigma$ is called an *odd permutation*, and if the number of inversions is even, $\sigma$ is called an *even permutation*.
:::

For example, the identity permutation is even because it has 0 inversions, and $(1\quad 2)$ is an odd permutation because $(1,2)$ is the only pair satisfying the condition. Many algebra books, including Dummit and Hungerford, define an even permutation instead as

> a permutation that can be expressed as a product of an even number of transpositions

The advantage of this definition over ours is that it makes certain properties more intuitive, for example that the product of two even permutations is even and that the product of an odd permutation and an even permutation is odd. Unlike with our definition, however, it is not obvious that the parity (i.e., whether $\sigma$ is even or odd) is well-defined. It is therefore convenient to keep both definitions at hand, and these books use the following lemma to show that their definition agrees with [Definition 9](#def9){: data-lid="uzrn8" }.

::: Lemma 10
A permutation $\sigma$ is even if and only if $\sigma$ can be written as a product of an even number of transpositions.
:::
::: Proof
For $n$ variables $x_1,\ldots, x_n$, define the *Vandermonde polynomial* $\Delta$ by

$$\Delta=\prod_{1\leq i< j\leq n}(x_i-x_j)$$

Clearly $\Delta$ is just the product of the terms $(x_i-x_j)$ over all pairs $(i,j)$ with $i< j$. Now let $\sigma(\Delta)$ be the polynomial obtained from $\Delta$ by precomposition, that is,

$$\sigma(\Delta)=\prod_{1\leq i< j\leq n}(x_{\sigma(i)}-x_{\sigma(j)})$$

Then for each pair $(i,j)$, the term $(x_{\sigma(i)}-x_{\sigma(j)})$ can be rewritten, depending on which of $\sigma(i)$ and $\sigma(j)$ is larger, as

$$(x_{\sigma(i)}-x_{\sigma(j)})=\begin{cases}(x_{\sigma(i)}-x_{\sigma(j)})&\text{if $\sigma(i)<\sigma(j)$}\\-(x_{\sigma(j)}-x_{\sigma(i)})&\text{if $\sigma(i)>\sigma(j)$}\end{cases}\tag{1}$$

Since $\sigma$ is a bijection, rewriting every term in this way shows that $\sigma(\Delta)$ equals $\Delta$ up to sign. Therefore, if we define $\sgn(\sigma)=\sigma(\Delta)/\Delta$, then $\sgn(\sigma)$ is exactly the parity of $\sigma$ in the sense of [Definition 9](#def9){: data-lid="x677c" }.

Let $\sigma$ be the transposition interchanging two numbers $a$ and $b$ with $a<b$. By [Definition 9](#def9){: data-lid="1lor1" }, its inversions are the $b-a-1$ pairs $(a,j)$ with $a<j<b$, the $b-a-1$ pairs $(i,b)$ with $a<i<b$, and the single pair $(a,b)$, for a total of $2(b-a)-1$, so $\sgn(\sigma)=-1$. If we join each $i$ to $\sigma(i)$ by a segment, a pair $(i,j)$ with $i<j$ is an inversion exactly when the two segments starting at $i$ and $j$ cross. For instance, if $n=6$, $a=2$, $b=5$, then as in the following figure

{% diagram Math/Group_Theory/Symmetric_Groups-1.svg width="21.87em" alt="The inversions of the transposition (2 5) and the crossings of segments" %}

the two segments starting at $2$ and $5$ cross each other once and cross each of the segments starting at $3$ and $4$ once, giving $5$ crossings.

Therefore, once we show that $\sgn$ is multiplicative, we will have

$$\text{$\sigma$ odd}\iff\text{$\sgn(\sigma)=-1$}\iff\text{$\sigma$ is a product of odd number of transpositions}$$

and the desired result follows. Let $\sigma$ and $\tau$ be permutations. We must compute $\sgn(\sigma\tau)$. Suppose that $\tau$ has $k$ inversions, so that $\sgn(\tau)=(-1)^k$, where the $k$ factors of $-1$ all come from equation (1). To compute $\sgn(\sigma\tau)$, we start from

$$\prod_{1\leq i< j\leq n}(x_{\tau(i)}-x_{\tau(j)})=(-1)^k\Delta$$

and multiply both sides by $(-1)^k$ to restore each term on the left-hand side to its original form (so that the left-hand side is now $\Delta$ with only the order of the factors changed). We then apply $\sigma$ to this restored polynomial. If $\sigma$ has $l$ inversions, the factor in front of $\Delta$ is therefore $(-1)^{k+l}$, which shows that $\sgn$ is multiplicative.
:::

A closer look at this proof shows that $\sgn$ is not merely a map, but a group homomorphism from $S_n$ to $\{\pm 1\}$. Hence $\ker(\sgn)$ is a normal subgroup of $S_n$.

::: Definition 11
We call the kernel of the group homomorphism $\sgn$ defined above the *alternating group* of degree $n$, and denote it by $A_n$. In other words, $A_n$ is the set of all even permutations.
:::

We also make the following definition.

::: Definition 12
A group $G$ is called *simple* if $G$ has no normal subgroups other than $\{e\}$ and itself.
:::

One notable fact is that $A_5$ is simple.

::: Example 13
$A_5$ is simple. This can be shown somewhat more elegantly using the Sylow theorems, but since $A_5$ is not a very large group, with a little effort we can already prove it with what we know now.

First, the permutations in $A_5$ can be classified into the following types:

- the identity: 1
- 3-cycles (of the form $(123)=(2\quad 3)(1\quad 3)$): $20=\binom{5}{3}\cdot2$
- products of two disjoint 2-cycles (of the form $(12)(34)$): $15=\binom{5}{2}\cdot\binom{3}{2}\cdot\frac{1}{2}$
- 5-cycles (of the form $(12345)=(4\quad 5)(3\quad 5)(2\quad 5)(1\quad 5)$): $24=4!$

These four types are distinguished by the orders of their elements, and the elements within each type can be seen to be distinct by directly comparing their values as functions.

In general, it is immediate from the definition that for a subgroup $N$ of a group $G$ to be normal, $N$ must be a union of conjugacy classes, that is, of classes under inner automorphisms. By [Lemma 7](#lem7){: data-lid="au756" }, permutations of the same form are conjugate in $S_5$. Since $(1\;2\;3)$ commutes with the odd permutation $(4\;5)$, and $(1\;2)(3\;4)$ commutes with the odd permutation $(1\;2)$, we can adjust the parity of the conjugating element, and thus the 3-cycles and the products of two disjoint 2-cycles each form a single conjugacy class in $A_5$ as well. On the other hand, the only elements of $S_5$ that commute with a $5$-cycle are those of the subgroup of size $5$ generated by that $5$-cycle, so its conjugacy class in $A_5$ has size $60/5=12$. Hence the $5$-cycles split into two conjugacy classes of 12 elements each. Now the size of a normal subgroup of $A_5$ must divide $60$, the size of $A_5$. But no non-trivial union of conjugacy classes that contains the identity and is not all of $A_5$ has size dividing $60$, so $A_5$ has no non-trivial normal subgroup.
:::

---
**References**

**[DF]** D.S. Dummit and R.M. Foote. Abstract Algebra. Wiley, 2003.

---
