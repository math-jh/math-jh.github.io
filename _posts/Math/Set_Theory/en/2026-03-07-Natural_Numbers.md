---
title: "Natural Numbers and Infinite Sets"
description: "We define natural numbers as finite cardinals and study the well-ordering of the set of natural numbers, the basis for induction, and the order relation. We then turn to the definition and properties of infinite sets, and look at Bézout's lemma."
excerpt: "Definition of natural numbers and properties of infinite sets"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/natural_numbers
sidebar: 
    nav: "set_theory-en"

date: 2021-09-04
weight: 25
translated_at: 2026-06-02T17:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-03T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## An Alternative Definition of Natural Numbers

Instead of following the approach of [§Ordinals and Well-Ordered Sets](/en/math/set_theory/ordinals){: data-lid="wvue3" }, we now construct the natural numbers from the cardinals we have already defined, and study their structure using the operations and the order relation on cardinal numbers.

::: Definition 1
A cardinal $\mathfrak{a}$ is *finite* if $\mathfrak{a}\neq\mathfrak{a}+\mathbf{1}$. A finite cardinal is called a *natural number*. A set $E$ is called finite if the cardinal $\card E$ is finite, and in this case $\card E$ is called the *number of elements* of $E$.
:::

The natural numbers form a subset of the set of cardinals, so they are well-ordered. ([§Cardinals, ⁋Theorem 5](/en/math/set_theory/cardinals#thm5){: data-lid="yfzlc" }) We can therefore use induction on natural numbers. ([§Properties of Well-Ordered Sets, ⁋Lemma 7](/en/math/set_theory/well_ordering#lem7){: data-lid="01vqd" })

::: Proposition 2
A cardinal $\mathfrak{a}$ is finite if and only if $\mathfrak{a}+\mathbf{1}$ is finite.
:::

::: Proof
By [§Operations on Cardinals, ⁋Proposition 6](/en/math/set_theory/operation_of_cardinals#prop6){: data-lid="1bf64" }, $\mathfrak{a}=\mathfrak{b}$ if and only if $\mathfrak{a}+\mathbf{1}=\mathfrak{b}+\mathbf{1}$. Now take $\mathfrak{b}=\mathfrak{a}+\mathbf{1}$. By assumption $\mathfrak{a}\neq\mathfrak{b}$, and therefore

$$\mathfrak{b}=\mathfrak{a}+\mathbf{1}\neq\mathfrak{b}+\mathbf{1}$$

Hence $\mathfrak{a}$ is finite if and only if $\mathfrak{b}=\mathfrak{a}+\mathbf{1}$ is finite.
:::

From now on, we write natural numbers with ordinary letters such as $m$ and $n$ instead of the blackletter $\mathfrak{a}$ and $\mathfrak{b}$, and we write the cardinal numbers $\mathbf{0}$ and $\mathbf{1}$ simply as $0$ and $1$. We denote the set of all natural numbers by $\mathbb{N}$.

## Order Relations Between Natural Numbers

::: Lemma 3
Let $\mathfrak{a}$ and $\mathfrak{b}$ be cardinals. Then $\mathfrak{a}\geq\mathfrak{b}$ if and only if there exists a cardinal $\mathfrak{c}$ such that $\mathfrak{a}=\mathfrak{b}+\mathfrak{c}$.
:::
::: Proof
The inequality $\mathfrak{a}\geq\mathfrak{b}$ holds if and only if there exist sets $A$ and $B$ with cardinals $\mathfrak{a}$ and $\mathfrak{b}$, respectively, such that $A\supset B$. Now write $A=B\cup(A\setminus B)$.
:::

::: Proposition 4
Let $n$ be a natural number. Then every cardinal $\mathfrak{a}$ satisfying $\mathfrak{a}\leq n$ is also a natural number. If $n\neq 0$, then there exists a unique natural number $m$ such that $n=m+1$. In this case, the unary relation $a<n$ in $a$ is equivalent to $a\leq m$.
:::
::: Proof
To prove the first claim, let $\mathfrak{a}$ be a cardinal satisfying $\mathfrak{a}\leq n$. Then there exists a cardinal $\mathfrak{b}$ such that $n=\mathfrak{a}+\mathfrak{b}$. Now

$$(\mathfrak{a}+1)+\mathfrak{b}=(\mathfrak{a}+\mathfrak{b})+1=n+1\neq n$$

so $(\mathfrak{a}+1)+\mathfrak{b}\neq\mathfrak{a}+\mathfrak{b}$. Hence $\mathfrak{a}+1\neq\mathfrak{a}$, and $\mathfrak{a}$ is a natural number.

If $n\neq 0$, then $n\geq 1$, so by the previous lemma we have $n=m+1$ for some cardinal $m$, and $m$ is a natural number by what we just proved. It remains to show that $a<n$ is equivalent to $a\leq m$.

First suppose $a<n$. Then there exists a unique natural number $b$ such that $n=a+b$. Since $b\neq 0$, we have $b=c+1$ for some $c$. Then

$$m+1=n=a+b=a+(c+1)=(a+c)+1$$

so $m=a+c$, and therefore $a\leq m$. Conversely, if $a\leq m$, then

$$a\leq m+1=n$$

Here $a\neq n$, since $a=n=m+1>m$ would be a contradiction. Therefore $a<n$.
:::

::: Proposition 5
Let $a$ and $b$ be natural numbers. Then $a<b$ if and only if there exists a natural number $c>0$ such that $b=a+c$.
:::
::: Proof
This is a direct consequence of [Lemma 3](#lem3){: data-lid="rldhh" }. Since $a\leq b$, such a $c\geq 0$ exists, and $c\neq 0$ because $c=0$ would give $a=b$.
:::

Putting together what we have done so far, we obtain the following.

::: Proposition 6
Let $a$ and $b$ be natural numbers. Then the function $x\mapsto a+x$ is a strictly increasing order isomorphism from the interval $[0,b]$ to $[a,a+b]$.
:::

We can therefore treat any interval $[a,b]$ as a set with $b-a+1$ elements. A function with finite domain is called a *finite sequence*. By the proposition above, every finite set can be identified with $[1,n]$, so we can always regard a finite sequence as defined on the natural numbers from $1$ to $n$.

::: Proposition 7
Let $(a_i)_{i\in I}$ be a finite sequence taking values in the natural numbers. Then both $\sum a_i$ and $\prod a_i$ are natural numbers.
:::
::: Proof
Since $I$ is finite, it suffices to show that $a+b$ and $ab$ are natural numbers for any natural numbers $a$ and $b$. We use induction on $b$. First, $a+0=a$ is a natural number, and if $a+k$ is a natural number, then so is $a+(k+1)=(a+k)+1$. The argument for multiplication is the same.
:::

## Properties of the Set of Natural Numbers

::: Definition 8
Let $A$ be a non-empty set and $X$ a subset of $A$. The *characteristic function* of $X$ is the function $\chi_X:A\rightarrow \{0,1\}$ given by

$$\chi_X(x)=\begin{cases}1&\text{if $x\in X$}\\ 0&\text{if $x\in A\setminus X$}\end{cases}$$
:::

The following is obvious.

::: Proposition 9
For any two subsets $X$ and $Y$ of a set $A$,

$$\begin{aligned}
\chi_{A\setminus X}(x)&=1-\chi_X(x)\\
\chi_{X\cap Y}(x)&=\chi_X(x)\chi_Y(x)\\
\chi_{X\cup Y}(x)+\chi_{X\cap Y}(x)&=\chi_X(x)+\chi_Y(x)
\end{aligned}$$
:::

Before moving on, let us collect some properties of the natural numbers that are used less in set theory than in various other places. The first is the division algorithm known as Euclidean division.

::: Theorem 10
Let $a$ and $b$ be natural numbers satisfying $b>0$. Then there exist unique natural numbers $q$ and $r$ such that $a=bq+r$ and $r< b$.
:::

::: Proof
If such a pair exists, then $q$ must be the smallest natural number satisfying $a<b(q+1)$, since otherwise we would have

$$r=a-bq<0\quad\text{or}\quad r=a-bq\geq b$$

To show existence, note that $a<a+1\leq b(a+1)$, so the set of all $p$ satisfying $a<bp$ is non-empty. By well-ordering, this set has a least element $m$. Writing $m=q+1$, we see that $q$ satisfies the given conditions.
:::

As in the proof above, the operations we have defined on natural numbers can be used to define concepts such as remainders, multiples, and divisors. The following corollary is also easy to prove in the same way, but we do not give a proof here because we have not yet defined the integers.

::: Corollary 11 (Bézout's lemma)
Let $a$, $b$ be any two integers, with greatest common divisor $d$. Then there exist integers $x$ and $y$ such that $ax+by=d$.
:::

## Definition and Properties of Infinite Sets

::: Definition 12
A set is *infinite* if it is not finite.
:::

We now turn to the properties of infinite cardinals. Finite cardinals were those satisfying $\mathfrak{a}\neq\mathfrak{a}+1$, and the following proposition gives a similar property of infinite cardinals.

::: Proposition 13
Every infinite cardinal $\mathfrak{a}$ satisfies $\mathfrak{a}^2=\mathfrak{a}$.
:::

To prove this, we first need the following lemmas.

::: Lemma 14
Every infinite set $A$ contains a subset equipotent to $\mathbb{N}$.
:::
::: Proof
There exists a well-ordering of $A$. Since every segment of $\mathbb{N}$ other than $\mathbb{N}$ itself is finite, $A$ cannot be isomorphic to a segment of $\mathbb{N}$. Therefore, $\mathbb{N}$ is isomorphic to a segment of $A$. ([§Order Relations Between Ordinals, ⁋Proposition 1](/en/math/set_theory/order_relations_between_ordinals#prop1){: data-lid="y55gn" })
:::
::: Lemma 15
The set $\mathbb{N}\times\mathbb{N}$ is equipotent to $\mathbb{N}$.
:::

::: Proof
This is clear from the sequence

$$(0,0),\quad (0,1),(1,0),\quad (0,2),(1,1),(2,0),\quad \cdots$$

{% diagram Math/Set_Theory/Natural_Numbers-1.svg width="13.98em" alt="Diagonal enumeration of N×N" %}
:::

::: Proof (Proposition 13)
Let $A$ be a set with cardinal $\mathfrak{a}$. By the first lemma, some $B\subseteq A$ is equipotent to $\mathbb{N}$, and hence by the second lemma there exists a bijection between $B$ and $B\times B$. Call it $f$.

Let $\mathfrak{M}$ be the collection of all pairs $(X,\psi)$, where $X$ is a subset of $A$ containing $B$ and $\psi:X\rightarrow X\times X$ is a bijection extending $f$. For any non-empty chain in $\mathfrak{M}$, the union of the domains together with the union of the functions is an upper bound, and the empty chain has $(B,f)$ as an upper bound. Thus $\mathfrak{M}$ is an inductive set, and by Zorn's lemma it has a maximal element $(F, \tilde{f})$.

It now suffices to show that $\card F=\mathfrak{a}$. Suppose $\card F=\mathfrak{b}<\mathfrak{a}$. The bijection $\tilde{f}$ gives $\mathfrak{b}=\mathfrak{b}^2$, so from

$$\mathfrak{b}\leq 2\mathfrak{b}\leq 3\mathfrak{b}\leq \mathfrak{b}^2=\mathfrak{b}$$

we get $\mathfrak{b}=2\mathfrak{b}=3\mathfrak{b}$. Since $\mathfrak{b}<\mathfrak{a}$, it follows that $\card(A\setminus F)>\mathfrak{b}$, for otherwise

$$\mathfrak{a}=\card A=\card(F\cup(A\setminus F))\leq\card F+\card(A\setminus F)\leq\mathfrak{b}+\mathfrak{b}=2\mathfrak{b}=\mathfrak{b}$$

which is a contradiction. Therefore there exists $Y\subseteq A\setminus F$ such that $\card Y=\mathfrak{b}$. Let $Z=F\cup Y$. Then

$$Z\times Z=(F\times F)\cup(F\times Y)\cup(Y\times F)\cup (Y\times Y)$$

and the four sets on the right-hand side are pairwise disjoint. Since $F$ and $Y$ are equipotent, 

$$\card(F\times Y)=\card(Y\times F)=\card(F\times F)=\mathfrak{b}^2=\mathfrak{b}$$

and therefore

$$\card((F\times Y)\cup(Y\times F)\cup(Y\times Y))=3\mathfrak{b}=\mathfrak{b}=\card Y$$

Hence there exists a bijection from $Y$ to the union of these three sets. Using $\tilde{f}:F\rightarrow F\times F$ on $F$ and this bijection on $Y$, we obtain a bijection from $Z=F\cup Y$ to $Z\times Z$. This contradicts the maximality of $F$, so $\card F=\mathfrak{a}$.
:::

The following is now easy to show.

::: Corollary 16
If $\mathfrak{a}$ is an infinite cardinal, then $\mathfrak{a}^n=\mathfrak{a}$ for any $n\geq 1$. Given a finite family $(\mathfrak{a}_i)_{i\in I}$ of non-zero cardinals, if the largest among them is an infinite cardinal $\mathfrak{a}$, then their product and sum are both $\mathfrak{a}$.
:::

An infinite set equipotent to $\mathbb{N}$ is called *countable*.


---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
