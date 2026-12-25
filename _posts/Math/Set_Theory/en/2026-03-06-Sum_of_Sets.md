---
title: "Sum of Sets"
description: "We define coverings and partitions of a set, and discuss the sum (disjoint union) of sets and its universal property. We also look at finer coverings, images under surjections, and the conditions for partitions to exist."
excerpt: "Coverings and partitions of a set, disjoint unions and the universal property of the sum"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/sum_of_sets
sidebar: 
    nav: "set_theory-en"

date: 2021-08-15
weight: 9
translated_at: 2026-06-02T12:30:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-01T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Covering

::: Definition 1
A family $(A_i)_{i\in I}$ is a *covering* of a set $A$ if $A=\bigcup_{i\in I} A_i$. For two coverings $(A_i)_{i\in I}$ and $(A'_j)_{j\in J}$ of $A$, we say that $(A'_j)_{j\in J}$ is *finer* than $(A_i)_{i\in I}$ if for any $j\in J$ there exists $i\in I$ such that $A'_j\subseteq A_i$.
:::

Let $(A_i)_{i\in I}$ be a covering of a set $A$. Then for any function $f:B \rightarrow A$, the family $(f^{-1}(A_i))_{i\in I}$ of subsets of $B$ is a covering of $B$. We call it the preimage of $(A_i)$ under $f$. For a function $g:A\rightarrow C$, the family $(g(A_i))_{i\in I}$ of subsets of $C$ need not be a covering of $C$, but it does cover $C$ if $g$ is surjective. We call it the image of $(A_i)$ under the surjection $g$. 


::: Proposition 2
Let $(A_i)_{i\in I}$ be a covering of a set $A$, and let $B$ be an arbitrary set.

1. Suppose functions $f,g:A\rightarrow B$ satisfy $f\vert_{A_i}=g\vert_{A_i}$ for every $i\in I$. Then $f=g$. 
2. If a family of functions $(f_i:A_i\rightarrow B)_{i\in I}$ satisfies the condition
    
    $$f_i\vert_{A_i\cap A_j}=f_j\vert_{A_i\cap A_j}$$

    then there exists a function $f:A\rightarrow B$ extending every $f_i$.
:::

::: Proof
For the first claim, let $x\in A$ be arbitrary. Since $(A_i)_{i\in I}$ covers $A$, there exists some $i\in I$ such that $x\in A_i$. Then

$$f(x)=(f\vert_{A_i})(x)=(g\vert_{A_i})(x)=g(x)$$

which proves the first claim.

For the second claim, let $F=\bigcup F_i$, where $f_i=(F_i,A_i,B)$ are the given functions, and consider the new triple $f=(F,A,B)$. Clearly $\pr_1F=A$, so to show that $f$ is a function, it suffices to show that for any $x\in A$, the element $y$ such that $(x,y)\in F$ is unique.

Suppose $y,y'\in B$ satisfy $(x,y)\in F$ and $(x,y')\in F$. Then there exist $i,j$ such that $(x,y)\in F_i$ and $(x,y')\in F_j$, respectively. Now 

$$y=(f_i)(x)=(f_i\vert_{A_i\cap A_j})(x)=(f_j\vert_{A_i\cap A_j})(x)=(f_j)(x)=y'$$

so the second claim also holds.
:::

The function $f$ in part 2 of this proposition is unique by the first claim. Moreover, the assumption of the second claim is always satisfied if $A_i\cap A_j=\emptyset$ for all $i,j$ with $i\neq j$. We give this situation a name.

::: Definition 3
Sets $A$ and $B$ are *disjoint* if $A\cap B=\emptyset$. More generally, $(A_i)_{i\in I}$ is *pairwise disjoint* if for any $i, j\in I$, $i\neq j$ implies $A_i\cap A_j=\emptyset$.
:::

::: Definition 4
A *partition* of a set $A$ is a pairwise disjoint covering of $A$.
:::

Since $\emptyset$ generally plays no role as a member of such a family, we assume that all members of a partition are nonempty. 

## Sum of Sets

::: Proposition 5
Let $(A_i)_{i\in I}$ be a family of sets. Then there exists a set $S$ such that 

- $S$ is the union of a pairwise disjoint family $(S_i)_{i\in I}$, and 
- for every $i\in I$, there exists a bijection from $A_i$ to $S_i$.
:::
::: Proof
Let $S_i$ be the set of all pairs $(x, i)$ with $x\in A_i$. Then $(S_i)_{i\in I}$ is pairwise disjoint. Also, for each $i$, the map $x\mapsto (x,i)$ is a bijection from $A_i$ to $S_i$. Therefore $S=\bigcup_{i\in I} S_i$ satisfies the given conditions.
:::

::: Definition 6
A set $S$ satisfying the conditions above is called the *sum* of the family $(A_i)_{i\in I}$, and is denoted by $\sum_{i\in I} A_i$.
:::

This set is often called the *disjoint union*, and is also written as $\bigsqcup_{i\in I} A_i$. The following proposition shows that this name is quite reasonable as well.

::: Proposition 7
Consider a pairwise disjoint family $(A_i)_{i\in I}$. Let $A$ be their union and $S$ their sum. Then there exists a bijection between $A$ and $S$.
:::
::: Proof
Let $f_i:A_i\rightarrow S_i$ be bijections satisfying the conditions of [Proposition 5](#prop5){: data-lid="ci10x" }. By [Proposition 2](#prop2){: data-lid="badww" }, we can extend $(f_i)_{i\in I}$ to $\bigcup_{i\in I} A_i=A$. The resulting function $f:A\rightarrow S$ is injective because each $x\in A$ belongs to a unique $A_i$, $(S_i)_{i\in I}$ is pairwise disjoint, and each $f_i$ is injective. It is surjective because $S=\bigcup_{i\in I} S_i$ and each $f_i$ is surjective onto $S_i$.
:::

The intuition for calling this the sum of sets will come later. ([§Operations on Cardinals, ⁋Definition 1](/en/math/set_theory/operation_of_cardinals#def1){: data-lid="4w61m" })

## Universal property

There is something we did not mention in [Definition 6](#def6){: data-lid="3dyzo" }: the sum $S$ of a family of sets $(A_i)$ is not unique. There are infinitely many sets satisfying the conditions of [Proposition 5](#prop5){: data-lid="tv6c6" }. For example, in the proof of that proposition we took $S$ to be the set of pairs $(x,i)$, but the set of pairs $(i,x)$ also satisfies the definition of the sum. Strictly speaking, therefore, the notation $\sum A_i$ for the sum of the $A_i$ is not well-defined.

Let us first look at the *universal property* of the sum.

::: Theorem 8 (Universal property of sum)
Let $(A_i)$ be a family of sets, let $S$ be the set defined in [Proposition 5](#prop5){: data-lid="42b2o" }, and let $\iota_i:A_i\rightarrow S$ be the functions obtained by composing the bijections $A_i\rightarrow S_i$ of that proposition with the inclusions $S_i\subseteq S$. Then, for any other set $B$ and any functions $f_i:A_i\rightarrow B$, there exists a unique $f:S\rightarrow B$ such that $f_i=f\circ\iota_i$. 
:::
::: Proof
We first show that such a function $f$ is unique (if it exists). For this, it suffices to show that the value $f(x)$ is uniquely determined for any $x\in S$. Since $S$ is the union of the pairwise disjoint family $(S_i)$, there exists a unique $i\in I$ such that $x\in S_i$. Since $\iota_i:A_i\rightarrow S_i$ is a bijection, there is in turn a unique element $x_i$ of $A_i$ such that $\iota_i(x_i)=x$. Now

$$f(x)=f(\iota_i(x_i))=(f\circ\iota_i)(x_i)=f_i(x_i)$$

so the value $f(x)$ at $x$ must equal $f_i(x_i)$, and therefore $f$ is uniquely determined.

Taking a hint from the uniqueness proof, we now show that $f$ exists. It suffices to *define* $f(x)$ to be $f_i(x_i)$ as in the equation above, and to prove that $f$ is actually a function. With this definition, $f$ is defined for every element of $S$, and as discussed above, each $x$ determines only one value.
:::


The sum of the $A_i$ is often defined to be the set $S$ in the proof of [Proposition 5](#prop5){: data-lid="cm7az" }, but this definition in fact puts the cart before the horse. In many areas we think of $S$ as the sum of the $A_i$ for notational convenience, not because the set $S$ itself has any special meaning. The properties of the sum come not from the set $S$ but from the universal property above.

We could therefore have defined the sum as follows from the start.

::: definition Definition 6$'$ {#def6-1}
The *sum* of a given family of sets $(A_i)$ consists of a set $\sum A_i$ and functions $\iota_i:A_i\rightarrow \sum A_i$ satisfying the following condition.
 
> For any set $B$ and any $f_i:A_i\rightarrow B$, there exists a unique function $f:\sum A_i\rightarrow B$ such that $f_i=f\circ\iota_i$.

{% diagram Math/Set_Theory/Sum_of_Sets-1.svg width="13.60em" alt="universal_property_of_sum" %}
:::

Of course, to use this as a definition we must show that at least one object satisfying the universal property exists, and [Theorem 8](#thm8){: data-lid="jqxjl" } does exactly that. 

We mentioned earlier that the set $\sum A_i$ is, strictly speaking, not well-defined. Nevertheless, there exists a bijection between any two such sets. In this situation, we say that the set is *unique up to bijection*. Using [Definition 6$'$](#def6-1){: data-lid="3tabr" }, we can show that the sum of sets is unique up to bijection.

::: Corollary 9
For a family of sets $(A_i)$, the sum $\sum A_i$ is unique up to bijection.
:::
::: Proof
Let $S$ and $S'$ be two sums, and let $\iota_i$ and $\iota_i'$ be the functions from $A_i$ to $S$ and $S'$, respectively. Applying the universal property of $S$ to the functions $\iota_i':A_i\rightarrow S'$ yields a unique $\phi':S\rightarrow S'$ such that $\iota_i'=\phi'\circ\iota_i$. Similarly, applying the universal property of $S'$ to the functions $\iota_i$ yields a unique $\phi:S'\rightarrow S$ such that $\iota_i=\phi\circ\iota_i'$. Then

$$\iota_i'=\phi'\circ\iota_i=\phi'\circ(\phi\circ\iota_i')=(\phi'\circ\phi)\circ\iota_i'$$

Now apply the universal property of $S'$ to the functions $\iota_i':A_i\rightarrow S'$. There exists a unique function $\psi:S'\rightarrow S'$ satisfying $\iota_i'=\psi\circ\iota_i'$. Since $\psi=\id_{S'}$ obviously satisfies this equation, by uniqueness every function $\psi$ satisfying it equals $\id_{S'}$. Therefore $\phi'\circ\phi=\id_{S'}$, and since $\id_{S'}$ is bijective, $\phi'$ is surjective and $\phi$ is injective. ([§Retraction and Section, ⁋Proposition 3](/en/math/set_theory/retraction_and_section#prop3){: data-lid="dc4gm" })

Likewise, one can show that $\phi\circ\phi'=\id_S$, which implies that $\phi$ is surjective and $\phi'$ is injective. Both are therefore bijections, so there exists a bijection between $S$ and $S'$. 
:::


---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
