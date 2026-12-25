---
title: "Quotient Rings and Ring Isomorphisms"
description: "We define the quotient ring of a ring by a two-sided ideal, and cover its universal property with respect to ring homomorphisms and the ring isomorphism theorems. For any ring homomorphism, the induced homomorphism exists and is unique."
excerpt: "Quotient rings and ring isomorphism theorems"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/quotient_rings
sidebar: 
    nav: "algebraic_structures-en"

date: 2024-05-05
weight: 102
translated_at: 2026-08-18T06:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-08T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we define quotient rings. Recall from [§Quotient Groups](/en/math/algebraic_structures/quotient_groups){: data-lid="h630h" } that for any subgroup $H$ of a group $G$, the quotient $G/H$ is always defined as a set, but it does not always carry a group structure; for that, $H$ had to be a normal subgroup. Likewise, for a ring $A$, there are restrictions on how a quotient can be defined.

## Definition of Quotient Rings

First, if $A$ is an abelian group and $S$ is a subgroup, then $A/S$ has an abelian group structure. For this to carry a ring structure as well, a similar property must hold for multiplication. That is, the product of any two elements $\alpha+S$, $\alpha'+S$ of $A/S$

$$(\alpha+S)(\alpha'+S)\overset{?}{=}\alpha\alpha'+S$$

must be defined as above. For any $x,x'\in S$, we have

$$(\alpha+x)(\alpha'+x')=\alpha\alpha'+x\alpha'+\alpha x'+xx'$$

so for the formula above to hold, we must always have $x\alpha'+\alpha x'+xx'\in S$. In particular, setting $x'=0$ shows that $x\alpha'\in S$ for any $\alpha'\in A$, and setting $x=0$ shows that $\alpha x'\in S$ for any $\alpha\in A$. That is, $S$ must be a two-sided ideal of $A$. Conversely, if $S$ is a two-sided ideal, then the three terms $x\alpha'$, $\alpha x'$, $xx'$ all belong to $S$, so the multiplication above does not depend on the choice of representatives and is well-defined. This leads to the following definition.

::: Definition 1
Let $A$ be a ring and let $\mathfrak{a}$ be a two-sided ideal. The ring $A/\mathfrak{a}$ defined as above is called the *quotient ring of $A$ by $\mathfrak{a}$*.
:::

It satisfies the following.

::: Proposition 2
For a ring $A$ and a two-sided ideal $\mathfrak{a}$, the following hold.

1. The function $\pi:A\rightarrow A/\mathfrak{a}$ defined by $\alpha\mapsto \alpha+\mathfrak{a}$ is a ring homomorphism.
2. If a ring homomorphism $\phi:A \rightarrow B$ satisfies $\phi(\mathfrak{a})=\{0\}$, then there exists a unique ring homomorphism $\bar{\phi}$ from $A/\mathfrak{a}$ to $B$ such that $\phi=\bar{\phi}\circ\pi$.
:::
::: Proof
1. We already know from [§Quotient Groups](/en/math/algebraic_structures/quotient_groups){: data-lid="t4k4c" } that $\pi$ is a homomorphism of abelian groups with respect to addition. That $\pi$ preserves multiplication follows from the calculation
  
    $$\pi(\alpha)\pi(\alpha')=(\alpha+\mathfrak{a})(\alpha'+\mathfrak{a})=\alpha\alpha'+\mathfrak{a}=\pi(\alpha\alpha')$$
    
    and one checks that $1+\mathfrak{a}$ is the identity $1$ of $A/\mathfrak{a}$.
2. First regard $\phi$ as an abelian group homomorphism. By assumption, the subgroup $\mathfrak{a}$ of $A$ is contained in $\ker \phi$, so there exists a unique *group* homomorphism $\bar{\phi}:A/\mathfrak{a}\rightarrow B$ from $A/\mathfrak{a}$ to $B$ such that $\phi=\bar{\phi}\circ\pi$. ([§Group Isomorphisms, ⁋Proposition 3](/en/math/algebraic_structures/isomorphism_theorems#prop3){: data-lid="jj706" })  
    Now let $\alpha+\mathfrak{a}, \beta+\mathfrak{a}$ be arbitrary elements of $A/\mathfrak{a}$. Since

    $$(\alpha+\mathfrak{a})(\beta+\mathfrak{a})=\alpha\beta+\mathfrak{a}=\pi(\alpha\beta)$$

    we have

    $$\bar{\phi}((\alpha+\mathfrak{a})(\beta+\mathfrak{a}))=\bar{\phi}(\pi(\alpha)\pi(\beta))=\bar{\phi}(\pi(\alpha\beta))=\phi(\alpha\beta)=\phi(\alpha)\phi(\beta)=\bar{\phi}(\pi(\alpha))\bar{\phi}(\pi(\beta))=\bar{\phi}(\alpha+\mathfrak{a})\bar{\phi}(\beta+\mathfrak{a})$$

    so $\bar{\phi}$ preserves multiplication. Similarly, $\bar{\phi}(1+\mathfrak{a})=\bar{\phi}(\pi(1))=\phi(1)=1$, so $\bar{\phi}$ sends $1$ to $1$. 
:::

The following theorem is the analogue for ring homomorphisms of the results in [§Group Isomorphisms](/en/math/algebraic_structures/isomorphism_theorems){: data-lid="litlx" }.

::: Theorem 3
Let $\phi:A \rightarrow B$ be a ring homomorphism with kernel $\ker \phi$ and image $\im\phi$. Then the following hold.

1. $\ker \phi$ is a two-sided ideal of $A$, and $\alpha+\ker \phi \mapsto \phi(\alpha)$ gives a well-defined isomorphism $A/\ker \phi \rightarrow \im \phi$.
2. For a subring $S$ of $A$, the set $S+\ker \phi=\{\alpha+x\mid\alpha\in S, x\in\ker \phi\}$ is a subring of $A$, $S\cap\ker \phi$ is a two-sided ideal of $S$, and there is an isomorphism $(S+\ker \phi)/\ker \phi\cong S/(S\cap \ker \phi)$. 
3. If two-sided ideals $\mathfrak{a}, \mathfrak{b}$ of $A$ satisfy $\mathfrak{b}\subseteq \mathfrak{a}$, then $\mathfrak{a}/\mathfrak{b}$ is a two-sided ideal of $A/\mathfrak{b}$ and $(A/\mathfrak{b})/(\mathfrak{a}/\mathfrak{b})\cong A/\mathfrak{a}$.
4. For a two-sided ideal $\mathfrak{a}$ of $A$, there is an inclusion-preserving bijection between the set of two-sided ideals of $A/\mathfrak{a}$ and the set of two-sided ideals of $A$ containing $\mathfrak{a}$.
:::
::: Proof
The proofs of parts 1 and 3 are almost identical to those in [§Group Isomorphisms](/en/math/algebraic_structures/isomorphism_theorems){: data-lid="r7xvb" }; one only needs to check, in the same way as in part 2 of [Proposition 2](#prop2){: data-lid="xwl8y" }, that the group homomorphisms obtained there are in fact ring homomorphisms.

For part 2, the proof that $S+\ker \phi$ is a subgroup under addition is the same as for groups. For any $\alpha,\alpha'\in S$ and $x,x'\in\ker \phi$, consider the product

$$(\alpha+x)(\alpha'+x')=\alpha\alpha'+(x\alpha'+\alpha x'+xx')$$

Here $\alpha\alpha'\in S$, and since $\ker \phi$ is a two-sided ideal by part 1, the three terms in parentheses all belong to $\ker \phi$. Together with $1\in S$, this shows that $S+\ker \phi$ is a subring of $A$. Also, $S\cap\ker \phi$ is a subgroup of $S$ under addition, and for any $\alpha\in S$ and $y\in S\cap\ker \phi$, both $\alpha y$ and $y\alpha$ belong to $S$ and to $\ker \phi$, so it is a two-sided ideal of $S$. Now the composition

$$S\hookrightarrow S+\ker \phi\rightarrow (S+\ker \phi)/\ker \phi$$

is surjective with kernel $S\cap\ker \phi$, so part 1 yields the desired isomorphism.

For part 4, it follows from [§Group Isomorphisms, ⁋Theorem 7](/en/math/algebraic_structures/isomorphism_theorems#thm7){: data-lid="274kd" } that the two correspondences $\bar{\mathfrak{b}}\mapsto\pi^{-1}(\bar{\mathfrak{b}})$ and $\mathfrak{b}\mapsto\pi(\mathfrak{b})$ are inverse to each other and preserve inclusions. It remains to show that they send two-sided ideals to two-sided ideals. First, for any $\alpha\in A$ and $x\in\pi^{-1}(\bar{\mathfrak{b}})$, we have

$$\pi(\alpha x)=\pi(\alpha)\pi(x)\in\bar{\mathfrak{b}}$$

so $\alpha x\in\pi^{-1}(\bar{\mathfrak{b}})$, and thus $\pi^{-1}(\bar{\mathfrak{b}})$ is closed under left multiplication. Similarly, since $\pi$ is surjective, any element of $A/\mathfrak{a}$ is of the form $\pi(\alpha)$, and therefore 

$$\pi(\alpha)\pi(x)=\pi(\alpha x)\in\pi(\mathfrak{b})$$

which shows that $\pi(\mathfrak{b})$ is closed under left multiplication. Right multiplication is handled in the same way, and hence these are two-sided ideals.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
