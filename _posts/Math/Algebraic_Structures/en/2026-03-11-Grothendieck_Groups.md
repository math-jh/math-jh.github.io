---
title: "Grothendieck Group"
description: "We define the Grothendieck group, an abelian group constructed from a commutative semigroup, and prove its existence and uniqueness through a universal mapping problem. We also look at the left adjoint of the forgetful functor and at monoids of fractions."
excerpt: "Definitions of the Grothendieck group and the integers"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/Grothendieck_groups
sidebar: 
    nav: "algebraic_structures-en"

date: 2021-09-04
weight: 3
translated_at: 2026-05-29T16:03:58+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-04T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined monoids; a typical example is given by the natural numbers defined in set theory, which form a commutative monoid under addition. In this post, we explain how to obtain an abelian group from a commutative semigroup. 

Let $\Ab$ be the category of abelian groups. Any abelian group can be viewed as a commutative monoid by forgetting its inverses, so there is a forgetful functor $U: \Ab \rightarrow \cMon$. This functor is known to have a left adjoint $K:\cMon \rightarrow \Ab$, and writing out the adjunction gives

$$\Hom_\Ab(K(M), G)\cong\Hom_\cMon(M, U(G))$$

That is, given a commutative monoid $M$ and a monoid homomorphism $M\rightarrow U(G)$, we must be able to obtain a unique group homomorphism $K(M)\rightarrow G$. 

## Universal mapping problem

We must now show that the left adjoint $K$ described above exists. Following our main reference **\[Bou\]**, we work more generally and describe how to obtain an abelian group from a commutative *semigroup*. The property that $K$ must satisfy can be written out using the unit of the adjunction. 

> The abelian group $K(S)$ and the semigroup homomorphism $\eta_S:S\rightarrow K(S)$ form a pair with the following property.  
>
>{% diagram Math/Algebraic_Structures/Grothendieck_Groups-1.svg width="7.02em" alt="universal_property" %}
>     
>(Universal mapping problem) For any abelian group $G$ and any semigroup homomorphism $f:S\rightarrow G$, there exists a unique *group homomorphism* $\bar{f}:K(S)\rightarrow G$ such that $f=\bar{f}\circ\eta_S$.

Intuitively, $K(S)$ can be thought of as the smallest abelian group obtained from $(S,+)$. 

The group $K(S)$ with this property is unique up to isomorphism.

::: Proposition 1
If an abelian group $H$ and a semigroup homomorphism $\eta_S'$ also solve the universal mapping problem above, then $K(S)\cong H$.
:::
::: Proof
Consider the following diagram.

{% diagram Math/Algebraic_Structures/Grothendieck_Groups-2.svg width="7.02em" alt="uniqueness_1" %}

By the universal property, there exists $\bar{\eta}_S': K(S)\rightarrow H$ such that $\eta_S'= \bar{\eta}_S'\circ\eta_S$. Similarly, applying the universal property of $H$ to the following diagram

{% diagram Math/Algebraic_Structures/Grothendieck_Groups-3.svg width="7.02em" alt="uniqueness_2" %}

we obtain $\bar{\eta}_S:H\rightarrow K(S)$ such that $\eta_S=\bar{\eta}_S\circ\eta_S'$. Then

$$\bar{\eta}_S'\circ\bar{\eta}_S\circ\eta_S'=\bar{\eta}_S'\circ \eta_S=\eta_S'=\id_{H}\circ \eta_S' $$

By the universal property again, the homomorphism $f$ satisfying $f\circ \eta_S'=\eta_S'$ is unique, so $f=\id_H=\bar{\eta}_S'\circ \bar{\eta}_S$. In the language of diagrams, the map $H\rightarrow H$ making the following diagram commute is unique, so we must have $\id_H=\bar{\eta}_S'\circ \bar{\eta}_S$.

{% diagram Math/Algebraic_Structures/Grothendieck_Groups-4.svg width="10.07em" alt="uniqueness_3" %}

Similarly, one can show that $\id_{K(S)}=\bar{\eta}_S\circ \bar{\eta}_S'$, and therefore $K(S)\cong H$.
:::

If $S$ is already an abelian group, then no further elements need to be added, and $K(S)$ should be $S$ itself.

::: Proposition 2
If $S$ is an abelian group, then the abelian group $K(S)$ solving the universal mapping problem above satisfies $K(S)\cong S$.
:::
::: Proof
Since $S$ and $\id_S$ trivially satisfy the universal property, [Proposition 1](#prop1){: data-lid="pvr0y" } implies that any abelian group satisfying the universal property must be isomorphic to $S$.
:::

The two propositions above show that the group $K(S)$ solving the universal mapping problem is the abelian group we are looking for, but they do not show that such a $K(S)$ actually exists. 

## Definition of $K(S)$

What may prevent $S$ from being an abelian group is that it need not have an identity element or inverses of its elements. Intuitively, we can fix this by adding $0$ and *negative numbers*.

Given a commutative semigroup $(S,+)$, consider the product semigroup $S\times S$. ([§Algebraic Structures, ⁋Example 5](/en/math/algebraic_structures/algebraic_structures#ex5){: data-lid="syi9h" }) If we think of the second component of $S\times S$ as a negative number, then the equation

$$(a_1, b_1)+(a_2, b_2)=(a_1+a_2, b_1+b_2)$$

can be thought of as expressing

$$(a_1+a_2)-(b_1+b_2)=(a_1-b_1)+(a_2-b_2)$$

Of course, different choices of $a$ and $b$ can give the same difference $a-b$, so we define an equivalence relation $R$ on $S\times S$ as follows:

$$(a_1, b_1)\equiv (a_2, b_2)\pmod{R}\iff a_1+b_2+c=a_2+b_1+c\text{ for some $c\in S$}$$

We must first show that this is indeed an equivalence relation.

::: Lemma 3
The relation $R$ defined above is an equivalence relation compatible with the operation on the product semigroup $S\times S$.
:::
::: Proof
First, we show that $R$ is an equivalence relation. For any $(a,b)\in S\times S$, the equation

$$a+b+c=a+b+c$$

holds for any $c\in S$, so $(a,b)\equiv(a,b)$. Next, suppose $(a_1,b_1)\equiv (a_2,b_2)$, that is,

$$a_1+b_2+c=a_2+b_1+c$$

for some $c\in S$. But this is precisely the condition for $(a_2,b_2)\equiv (a_1,b_1)$, so $R$ is symmetric. Finally, suppose $(a_1,b_1)\equiv(a_2,b_2)$ and $(a_2,b_2)\equiv (a_3,b_3)$. Then

$$a_1+b_2+c=a_2+b_1+c,\qquad a_2+b_3+c'=a_3+b_2+c'$$

for some $c$, $c'$. Adding the two equations gives

$$a_1+b_3+(a_2+b_2+c+c')=a_3+b_1+(a_2+b_2+c+c')$$

so $(a_1,b_1)\equiv(a_3,b_3)$. Hence $R$ is an equivalence relation.

It remains to show that $R$ is compatible with the operation on $S\times S$. To this end, suppose $(a_1, b_1)\equiv(a_1',b_1')$ and $(a_2, b_2)\equiv (a_2',b_2')$. We must show that $(a_1+a_2, b_1+b_2)\equiv(a_1'+a_2', b_1'+b_2')$. By assumption, there exist $c_1$, $c_2$ such that

$$a_1+b_1'+c_1=a_1'+b_1+c_1,\qquad a_2+b_2'+c_2=a_2'+b_2+c_2$$

Adding the two equations gives
$$(a_1+a_2)+(b_1'+b_2')+(c_1+c_2)=(a_1'+a_2')+(b_1+b_2)+(c_1+c_2)$$

so by definition $(a_1+a_2, b_1+b_2)\equiv(a_1'+a_2', b_1'+b_2')\pmod{R}$, and therefore $R$ is compatible with the operation on $S\times S$. 
:::

Hence $(S\times S)/R$ is a commutative semigroup, which we denote by $K(S)$. 

::: Lemma 4
$K(S)$ is an abelian group.
:::
::: Proof
It suffices to show that $K(S)$ has an identity element and inverses. Since we think of $(a,b)$ as $a-b$, the identity element should be $(a,a)$, and the inverse of $(a,b)$ should be $-(a-b)=b-a$, that is, $(b,a)$. Let us prove this.

First, we show that $[(c,c)]$ is the identity element for any $c\in S$. For any $[(a,b)]\in K(S)$, we have

$$[(a,b)]+[(c,c)]=[(a+c, b+c)]$$

But since

$$(a+c)+b+d=(b+c)+a+d$$

for any $d\in S$, we have $(a+c, b+c)\equiv (a,b)$, and therefore $[(a+c, b+c)]=[(a,b)]$. By commutativity, $[(c,c)]+[(a,b)]=[(a,b)]$ as well, so $[(c,c)]$ is the identity element of $K(S)$. 

Next, for any $[(a,b)]\in K(S)$, we have

$$[(a,b)]+[(b,a)]=[(a+b,a+b)]$$

so by the preceding argument, $[(a,b)]+[(b,a)]$ is the identity element of $K(S)$, and the same is true of $[(b,a)]+[(a,b)]$. Therefore every element of $K(S)$ has an inverse, and $K(S)$ is a group. 
:::

This $K(S)$ is the abelian group we were looking for. That is, $K(S)$ solves the universal mapping problem above.

::: Proposition 5
For a commutative semigroup $(S, +)$, the abelian group $K(S)$ constructed as above and the natural semigroup homomorphism $\eta_S:S\rightarrow K(S)$ satisfy the universal property.
:::
::: Proof
We first consider what the *natural semigroup homomorphism* from $S$ to $K(S)$ should be. Since we treat $(a,b)$ as $a-b$ in $K(S)$, the element $a$ corresponds in $K(S)$ to $(a+b)-b$, that is, to $[(a+b, b)]$. We therefore define $\eta_S$ by $a\mapsto[(a+a, a)]$. Of course, choosing any $b$ and defining it by $a\mapsto[(a+b,b)]$ gives the same value.

To prove the universal property, let $G$ be an abelian group and $f:S\rightarrow G$ a semigroup homomorphism. 

First, if a homomorphism $\bar{f}:K(S)\rightarrow G$ with the required property exists, then $\bar{f}$ must be unique. Indeed, for any $[(a,b)]$, we have

$$\begin{aligned}\bar{f}\left([(a,b)]\right)&=\bar{f}\left([(a+(a+b), b+(a+b))]\right)=\bar{f}\left([(a+a,a)]+[(b, b+b)]\right)\\ &=\bar{f}\left([(a+a, a)]\right)+\bar{f}\left([(b,b+b)]\right)=\bar{f}\left(\eta_S(a)\right)-\bar{f}\left(\eta_S(b)\right)\\ &=f(a)-f(b)\end{aligned}$$

so its value at each element is uniquely determined. 

Guided by the uniqueness proof, we now define $\bar{f}([(a,b)])$ to be $f(a)-f(b)$. We first check that this is well-defined, that is, that if $(a_1,b_1)\equiv(a_2,b_2)$, then $f(a_2)-f(b_2)=f(a_1)-f(b_1)$. Since $(a_1,b_1)\equiv(a_2,b_2)$, there exists some $c\in S$ such that $a_1+b_2+c=a_2+b_1+c$, and therefore

$$f(a_1)+f(b_2)+f(c)=f(a_1+b_2+c)=f(a_2+b_1+c)=f(a_2)+f(b_1)+f(c)$$

Subtracting $f(c)$ from both sides and rearranging, we obtain

$$f(a_1)-f(b_1)=f(a_2)-f(b_2)$$

Moreover, $\bar{f}$ is a group homomorphism, because for any $[(a_1, b_1)]$, $[(a_2,b_2)]$, we have

$$\begin{aligned}\bar{f}\left([(a_1,b_1)]+[(a_2, b_2)]\right)&=\bar{f}\left([(a_1+a_2, b_1+b_2)]\right)=f(a_1+a_2)-f(b_1+b_2)\\&=f(a_1)+f(a_2)-f(b_1)-f(b_2)=(f(a_1)-f(b_1))+(f(a_2)-f(b_2))\\&=\bar{f}\left([(a_1, b_1)]\right)+\bar{f}\left([(a_2,b_2)]\right)\end{aligned}$$

Finally, a direct computation shows that $\bar{f}$ satisfies the required condition $f=\bar{f}\circ\eta_S$.
:::

We have thus obtained the abelian group $K(S)$ we wanted. In particular, we can now define the integers rigorously.

::: Definition 6
The abelian group obtained from the monoid $(\mathbb{N},+)$ by the process above is denoted by $(\mathbb{Z},+)$.
:::

{% interactive Math/Algebraic_Structures/Grothendieck_Groups-5 width="16em" alt="The equivalence class in N×N representing an integer k" %}

## Monoid of fractions

In the discussion above, we obtained $K(S)$ by adding inverses of all elements of $S$. In [Definition 6](#def6){: data-lid="q8wgx" }, however, what we actually do is add inverses only for the elements of the subset $\mathbb{N}\setminus\{0\}$ of $\mathbb{N}$. This, too, can be done by slightly modifying the discussion above; we omit the proofs and describe only the construction.

Consider a commutative monoid $E$, a subset $S$ of $E$, and the submonoid $S'$ of $E$ generated by $S$. We write the operation of $E$ multiplicatively. If we define a relation on $E\times S'$ by

$$(a,p)\equiv (b,q)\pmod{R}\iff aqs=bps\text{ for some $s\in S'$}$$

then it is an equivalence relation compatible with the operation on $E\times S'$, and therefore $(E\times S')/R$ is a monoid.

::: Definition 7
The monoid $(E\times S')/R$ obtained as above is called the *monoid of fractions* of $E$ with denominators in $S$ and is denoted by $E_S$. The element of this monoid represented by $(a,p)$ is denoted by $a/p$. 
:::

Here, unlike in the discussion above, $E$ is a monoid and so has an identity element $1$. The canonical morphism corresponding to the homomorphism $\eta_S$ in [Proposition 5](#prop5){: data-lid="rjrka" } can then be written explicitly as

$$\epsilon:E\rightarrow E_S;\quad a\mapsto a/1$$

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
