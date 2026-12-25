---
title: "Union and Intersection"
description: "We rigorously define the union and intersection of a family of sets within the ZFC axiom system. We then discuss associativity and the images of unions and intersections, and prove De Morgan's laws."
excerpt: "Union and intersection of a family of sets, associativity and De Morgan's laws"

categories: [Math / Set Theory]
permalink: /en/math/set_theory/union_and_intersection
sidebar: 
    nav: "set_theory-en"

date: 2021-08-15
weight: 8
translated_at: 2026-06-02T13:00:03+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-01T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Family of sets

Suppose we are given an index set $I$ and a set of sets $\mathcal{S}$. A function $f=(F,I,\mathcal{S})$ from $I$ to $\mathcal{S}$ assigns to each $i\in I$ an element of $\mathcal{S}$, i.e., a set. We previously agreed to write this as $(f_i)_{i\in I}$, but to keep the convention of denoting sets by capital letters, we shall write it as $(F_i)_{i\in I}$.

Suppose every set in a family $(A_i)_{i\in I}$ is a subset of some set $A$. Then we may take the target $\mathcal{S}$ of this function to be $\mathcal{P}(A)$. When we wish to regard the sets $A_i$ as subsets of $A$ in this way, we call $(A_i)_{i\in I}$ a *family of subsets of the set $A$*.

## Union and intersection

In [§ZFC Axioms](/en/math/set_theory/zfc_axioms){: data-lid="lumof" }, we accepted the existence of unions as an axiom. The following notation is used more often than the one we used when introducing that axiom.

::: Definition 1
Let $(A_i)_{i\in I}$ be a family of sets. The set of all $x$ belonging to at least one $A_i$ is called the *union* of this family, and is written $\bigcup_{i\in I}A_i$.
:::

That is, the union is the set of all $x$ satisfying the formula

$$\exists i(i\in I\wedge x\in A_i)$$

and in particular, if $I=\emptyset$, then $\bigcup_{i\in I} A_i=\emptyset$. It is not difficult to verify that the union does not depend on the target $\mathcal{S}$ of $(A_i)_{i\in I}$.

::: Definition 2
Let $(A_i)_{i\in I}$ be a family of sets, and suppose $I$ is nonempty. The set of all $x$ belonging to every $A_i$ is called the *intersection* of this family, and is written $\bigcap_{i\in I}A_i$.
:::

The intersection is the collection of all $x$ satisfying the formula

$$\forall i(i\in I\implies x\in A_i)$$

If $I=\emptyset$, then $i\in I$ is false, so the whole formula is true regardless of $x$, and $\bigcap_{i\in\emptyset} A_i$ would have to be the universal set, which is a contradiction. ([§ZFC Axioms, ⁋Example 4](/en/math/set_theory/zfc_axioms#ex4){: data-lid="qcd9n" }) By specifying the target $\mathcal{S}$ of $(A_i)_{i\in I}$ appropriately, we can avoid this contradiction and still define the intersection.

::: Definition 3
Let $(A_i)_{i\in I}$ be a family of subsets of a set $A$. The set of all $x$ in $A$ that belong to every $A_i$ is called the *intersection* of this family, and is written $\bigcap_{i\in I}A_i$.
:::

The condition is now

$$(x\in A)\wedge (\forall i(i\in I\implies x\in A_i))$$

so that $\bigcap_{i\in I} A_i=A$ when $I=\emptyset$. From now on, whenever a proposition involves the intersection of a family of sets, we assume either that $I$ is nonempty or that the given family is a family of subsets of some set.

::: Proposition 4
Consider a family of sets $(A_i)_{i\in I}$ and a surjective function $f:K\rightarrow I$. Then the two equalities

$$\bigcup_{k\in K}A_{f(k)}=\bigcup_{i\in I}A_i,\qquad \bigcap_{k\in K}A_{f(k)}=\bigcap_{i\in I}A_i$$

hold.
:::

::: Proof
First, let $x\in\bigcup_{i\in I} A_i$. That is, $x\in A_{i_0}$ for some $i_0\in I$. Since $f$ is surjective, there exists some $k_0\in K$ such that $i_0=f(k_0)$, and therefore $x\in A_{f(k_0)}$, so $x\in\bigcup_{k\in K}A_{f(k)}$.  

Conversely, if $x\in\bigcup_{k\in K}A_{f(k)}$, then $x\in A_{f(k_0)}$ for some $k_0\in K$. Since $f(k_0)\in I$, the set $A_{f(k_0)}$ is one of the members of $(A_i)_{i\in I}$, and therefore $x\in \bigcup_{i\in I} A_{i}$.

We now prove the second equality. First, let $x\in\bigcap_{i\in I}A_i$. Then $x\in A_i$ for every $i\in I$. Since $f(k_0)\in I$ for any $k_0\in K$, we have $x\in A_{f(k)}$ for every $k\in K$, and therefore $x\in \bigcap_{k\in K}A_{f(k)}$.  
Conversely, if $x\in A_{f(k)}$ for every $k\in K$, then since $f$ is surjective, we also have $x\in A_i$ for every $i\in I$.
:::

In particular, suppose $(A_k)_{k\in K}$ satisfies $A_k=A_{k'}$ for all $k,k'\in K$. Choose any $k_0\in K$, let $I=\{k_0\}$, and apply the proposition above to the surjective function $f:K\rightarrow I$. Since $A_k=A_{k_0}=A_{f(k)}$ for every $k$, we obtain

$$\bigcup_{k\in K} A_k=\bigcup_{k\in K} A_{f(k)}=\bigcup_{i\in I}A_i=A_{k_0},\qquad \bigcap_{k\in K}A_k=\bigcap_{k\in K}A_{f(k)}=\bigcap_{i\in I}A_i=A_{k_0}$$

Let us now look at a few more properties of unions and intersections. If two families $(A_i)_{i\in I}$ and $(B_i)_{i\in I}$ with the same index set satisfy $B_i\subseteq A_i$ for every $i\in I$, then clearly

$$\bigcup_{i\in I} B_i\subseteq\bigcup_{i\in I} A_i,\qquad \bigcap_{i\in I} B_i\subseteq\bigcap_{i\in I} A_i$$

Also, for a given family $(A_i)_{i\in I}$ and a subset $J$ of $I$, it is almost obvious that

$$\bigcup_{j\in J}A_j\subseteq\bigcup_{i\in I} A_i,\qquad\bigcap_{j\in J}A_j\supset\bigcap_{i\in I} A_i$$

## Associativity

These set operations are associative.

::: Proposition 5
 Let $(A_i)_{i\in I}$ be a family of sets, and suppose the index set $I$ is the union of a family $(J_k)_{k\in K}$. Then

$$\bigcup_{i\in I} A_i=\bigcup_{k\in K}\left(\bigcup_{j\in J_k} A_j\right),\quad \bigcap_{i\in I}A_i=\bigcap_{k\in K}\left(\bigcap_{j\in J_k} A_j\right)$$

hold.
:::
::: Proof
We first prove the equality for unions. If $x\in \bigcup_{i\in I}A_i$, then $x\in A_{i_0}$ for some $i_0\in I$. Since $I=\bigcup_{k\in K} J_k$, there exists some $k_0$ such that $i_0\in J_{k_0}$. Then

$$A_{i_0}=\bigcup_{i\in \{i_0\}}A_i\subseteq\bigcup_{j\in J_{k_0}} A_j=\bigcup_{k\in\left\{k_0\right\}}\left(\bigcup_{i\in J_k} A_i\right)\subseteq \bigcup_{k\in K}\left(\bigcup_{j\in J_k} A_j\right)$$

so $x\in A_{i_0}\subseteq \bigcup_{k\in K}\left(\bigcup_{j\in J_k} A_j\right)$.  

Conversely, if $x\in \bigcup_{k\in K}\left(\bigcup_{j\in J_k} A_j\right)$, then $x\in \bigcup_{j\in J_{k_0}}A_j$ for some $k_0\in K$, and thus $x\in A_{i_0}$ for some $i_0\in J_{k_0}$. Since $i_0\in I$, we have $x\in\bigcup_{i\in I} A_i$. 

The second equality can be shown similarly. If $x\in\bigcap_{i\in I} A_i$, then $x\in A_i$ for every $i\in I$. For any $k\in K$ we have $J_{k}\subseteq I$, so in particular $x\in A_j$ for every $j\in J_{k}$. Since $k$ was arbitrary, this means precisely that $x\in\bigcap_{k\in K}\left(\bigcap_{j\in J_{k}}A_j\right)$. Conversely, let $x\in\bigcap_{k\in K}\left(\bigcap_{j\in J_{k}}A_j\right)$ and $i\in I$. Since $I=\bigcup_{k\in K} J_k$, we have $i\in J_k$ for some $k\in K$, and therefore $x\in A_i$. That is, $x\in\bigcap_{i\in I}A_i$.
:::

## Image of a union or intersection

We can also consider the image of a union or intersection.

::: Proposition 6
 Let $(A_i)_{i\in I}$ be a family of subsets of a set $A$, and let $(R,A,B)$ be a binary relation. Then

$$R\left(\bigcup_{i\in I} A_i\right)=\bigcup_{i\in I}R(A_i),\quad R\left(\bigcap_{i\in I} A_i\right)\subseteq\bigcap_{i\in I}R(A_i)$$

hold.
:::
::: Proof
We first prove the first equality. If $y\in R\left(\bigcup_{i\in I}A_i\right)$, then there exists some $x\in \bigcup_{i\in I}A_i$ such that $(x,y)\in R$. If $x\in A_j$, say, then $y\in R(A_j)$, so $y\in\bigcup_{i\in I}R\left(A_i\right)$. Conversely, if $y\in \bigcup_{i\in I}R\left(A_i\right)$, then $y\in R\left(A_j\right)$ for some $j$, so there exists some $x\in A_j$ such that $(x,y)\in R$. Therefore, $y\in R\left(\bigcup_{i\in I} A_i\right)$.

For the second formula, there is only one direction to show. Suppose $y\in R\left(\bigcap_{i\in I}A_i\right)$. Then there exists some $x\in\bigcap_{i\in I}A_i$ such that $(x,y)\in R$. Since $x$ belongs to every $A_i$, we have $y\in R(A_i)$ for all $i\in I$. That is, $y\in \bigcap_{i\in I}R\left(A_i\right)$.
:::

The reverse of the inclusion in this proposition does not hold in general, but equality holds if $R$ is the inverse relation of a function.

::: Proposition 7
 Let $f:A\rightarrow B$ be a function, and let $(B_i)_{i\in I}$ be a family of subsets of $B$. Then
  
  $$f^{-1}\left(\bigcap_{i\in I} B_i\right)=\bigcap_{i\in I} f^{-1}(B_i)$$

holds. 
:::

::: Proof
One inclusion was already proved in greater generality, so it suffices to prove the reverse inclusion.

Let $x\in\bigcap_{i\in I} f^{-1}(B_i)$ be arbitrary. Then $x\in f^{-1}(B_i)$ for every $i$. That is, for every $i$ there exists $y_i\in B_i$ such that $(x,y_i)\in F$. Since $f$ is a function, such a $y_i$ is unique. Let $y$ be this common value. Then $y\in B_i$ for all $i\in I$, so $y\in\bigcap_{i\in I} B_i$, and since $f(x)=y$, we obtain $x\in f^{-1}\left(\bigcap_{i\in I} B_i\right)$.
:::

## De Morgan's laws

::: Proposition 8 (De Morgan's law)
For a set $A$ and a family $(A_i)_{i\in I}$ of its subsets, 
  
$$A\setminus \left(\bigcup_{i\in I}A_i\right)=\bigcap_{i\in I}(A\setminus A_i),\quad A\setminus\left(\bigcap_{i\in I} A_i\right)=\bigcup_{i\in I} (A\setminus A_i)$$

hold.
:::

::: Proof
For the first equality, suppose first that $x\in A\setminus\left(\bigcup_{i\in I} A_i\right)$. Then $x\in A$ and $x\not\in\left(\bigcup_{i\in I} A_i\right)$. Hence $x\not\in A_i$ for all $i$, so $x\in (A\setminus A_i)$ for all $i$. That is, $x\in\bigcap_{i\in I}(A\setminus A_i)$.  
Conversely, if $x\in\bigcap_{i\in I} (A\setminus A_i)$, then $x\in A\setminus A_i$ for any $i\in I$, and therefore $x\not\in A_i$ for all $i\in I$. Hence $x\not\in\bigcup_{i\in I} A_i$, so $x\in A\setminus\bigcup_{i\in I} A_i$.

The second equality follows immediately from the first, since $A\setminus(A\setminus X)=X$ for all $X\subseteq A$.
:::


---
**References**

**[Bou]** N. Bourbaki, <i>Theory of Sets</i>. Elements of mathematics. Springer Berlin-Heidelberg, 2013.

---
