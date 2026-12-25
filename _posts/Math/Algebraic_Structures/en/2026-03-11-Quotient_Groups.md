---
title: "Quotient Groups"
description: "We define normal subgroups and cosets, and construct quotient groups using equivalence relations. We show that when an equivalence relation is compatible with the group operation, the quotient set carries a natural group structure."
excerpt: "Definitions of normal subgroups, quotient groups, and cosets, and Lagrange's proposition"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/quotient_groups
sidebar: 
    nav: "algebraic_structures-en"

date: 2022-11-30
weight: 5
translated_at: 2026-08-16T11:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-07T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Algebraic Structures, §§Quotient Structures](/en/math/algebraic_structures/algebraic_structures#quotient-structures){: data-lid="irc4h" }, we proved that when an equivalence relation $R$ is compatible with the operation of a magma $A$, the quotient set $A/R$ carries a magma structure in a natural way. Moreover, at the end of [§Semigroups, Monoids, and Groups](/en/math/algebraic_structures/groups){: data-lid="x680l" }, we saw that when $A$ is a group, the magma $A/R$ constructed in this way is also a group. In this case, the group $A/R$ is called a *quotient group*.

## Normal Subgroups

By [\[Set Theory\] §Equivalence Relations](/en/math/set_theory/equivalence_relations){: data-lid="4mlmd" }, the following two are the same.

Giving an equivalence relation $R$ on a set $G$ $\iff$ Choosing a partition $(G_i)_{i\in I}$ of the set $G$
{: .text-center}

We can therefore ask what it means, on the right-hand side, to require the equivalence relation $R$ to be compatible with the operation of $G$.

First, assume that $R$ is compatible with the operation of $G$. Then the elements of $G/R$ form a partition of $G$, and in particular, the only set among them containing the identity is $[e]$.

::: Proposition 1
For a quotient group $G/R$, the class $[e]$ is a subgroup of $G$.
:::
::: Proof
Let $a,b\in [e]$, that is, $a\sim e\sim b$. Since $R$ is compatible with the operation of $G$, multiplying both sides of $a\sim b$ on the right by $b^{-1}$ gives $ab^{-1}\sim e$. Hence $ab^{-1}\in[e]$, and $[e]$ is a subgroup by [§Semigroups, Monoids, and Groups, ⁋Proposition 15](/en/math/algebraic_structures/groups#prop15){: data-lid="i4ig9" }.
:::

Conversely, let $H$ be an arbitrary subgroup of $G$. Replacing $[e]$ in the proof above with $H$, we can define the following relation.

$$a\sim_{\tiny r}b\iff ab^{-1}\in H$$

It is easy to show that the relation $\sim_{\tiny r}$ defined in this way is an equivalence relation. For it to define a quotient group, it must be compatible with the operation of $G$. Let $a,b,c\in G$ be arbitrary. First, if $a\sim_{\tiny r}b$, then

$$(ac)(bc)^{-1}=acc^{-1}b^{-1}=ab^{-1}\in H$$

so $ac\sim_{\tiny r} bc$. Thus $\sim_{\tiny r}$ is right compatible with the operation of $G$. However,

$$(ca)(cb)^{-1}=cab^{-1}c^{-1}$$

so $\sim_{\tiny r}$ need not be left compatible with the operation of $G$ in general. But if $cxc^{-1}\in H$ for every $x\in H$ and all $c\in G$, then the right-hand side is an element of $H$, and thus $\sim_{\tiny r}$ defines a compatible equivalence relation on $G$.

::: remark Remark {#rmk}
If instead of the equivalence relation $\sim_r$ we had defined the relation

$$a\sim_{\tiny l} b\iff a^{-1}b\in H$$

then $\sim_{\tiny l}$ would be left compatible, but since

$$(ac)^{-1}(bc)=c^{-1}(a^{-1}b)c$$

it would not be right compatible. For this relation to be right compatible, we would need $c^{-1}xc\in H$ for every $c\in G$ and every $x\in H$, which is the same as the condition obtained above.
:::

::: Definition 2
A subgroup $H$ of a group $G$ is called a *normal subgroup* if $ghg^{-1}\in H$ for every $g\in G$ and every $h\in H$.
:::

Since $g$ can be chosen arbitrarily, one can show that $H$ is a normal subgroup if and only if $gHg^{-1}=H$ for every $g$. By the discussion above, every normal subgroup $H$ of $G$ gives rise to a corresponding quotient group, which we denote by $G/H$.

In [Proposition 1](#prop1){: data-lid="svcy9" }, for any $a\in [e]$, the formula

$$a\sim e\implies gag^{-1}\sim geg^{-1}=e$$

shows that $[e]$ is a normal subgroup. Moreover, if we set $H=[e]$, then the corresponding $\sim_{\tiny r}$ is exactly the original equivalence relation $\sim$, so $G/H$ and $G/R$ coincide. Conversely, for any normal subgroup $H$, the relation $\sim_{\tiny r}$ defined from it also satisfies $G/H=G/{\sim_{\tiny r}}$. Thus giving a compatible equivalence relation on $G$ is the same as choosing a normal subgroup of $G$.

## Cosets

Now consider a group $G$ and an arbitrary subgroup $H$. Even if $H$ is not normal, the relations $\sim_{\tiny r}$ and $\sim_{\tiny l}$ obtained above are still equivalence relations, so we can ask what the quotient sets $G/{\sim_{\tiny r}}$ and $G/{\sim_{\tiny l}}$ look like.

First, consider the elements of $G/{\sim_{\tiny r}}$. For any $a\in G$ and its equivalence class $[a]_{\tiny r}$, we have

$$x\in [a]_{\tiny r}\iff x\sim_{\tiny r} a\iff xa^{-1}\in H$$

Therefore, if we define the set $Ha$ by

$$Ha:=\{ha\mid h\in H\}$$

then $[a]_{\tiny r}=Ha$. Similarly, for $G/{\sim_{\tiny l}}$, we have $[a]_{\tiny l}=aH$. Of course, if the operation of $G$ is written additively, these are customarily denoted by $H+a$ and $a+H$, respectively.

::: Definition 3
The two sets $Ha$ and $aH$ defined above are called a *right coset* and a *left coset*, respectively.
:::

Therefore, for any subgroup $H$ of $G$, the two equivalence relations $\sim_{\tiny r}$ and $\sim_{\tiny l}$ partition $G$ into right cosets and left cosets, respectively. The quotient set of $G$ by $\sim_{\tiny r}$ is denoted by $H\setminus G$, and the quotient set of $G$ by $\sim_{\tiny l}$ is denoted by $G/H$.[^1] In general, $Ha\neq aH$, but one can easily verify that $Ha=aH$ holds for all $a\in G$ if and only if $H$ is normal.

Moreover, for any $a\in G$, the maps

$${a\cdot}: H\rightarrow aH;\quad h\mapsto ah,\qquad {a^{-1}\cdot}: aH\rightarrow H;\quad ah\mapsto h$$

are inverses of each other, so all right cosets and left cosets have the same cardinality as $H$. Also, one can easily check that the function $H\setminus G\rightarrow G/H$ defined by

$$Ha\mapsto a^{-1}H$$

is bijective. Hence $\lvert H\setminus G\rvert=\lvert G/H\rvert$.

::: Definition 4
The *index* $[G:H]$ of a subgroup $H$ of a group $G$ is defined to be $\lvert G/H\rvert$.
:::

The following proposition is clear from the structure of $G/H$ described above and the size of each element of $G/H$.

::: Proposition 5 (Lagrange)
For a group $G$ and a subgroup $H$, we have $\lvert G\rvert=[G:H]\lvert H\rvert$.
:::

This proposition holds even when $G$ or $H$ is infinite. When they are finite, it shows in particular that $\lvert H\rvert$ divides $\lvert G\rvert$ for any subgroup $H$ of a group $G$.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---

[^1]: The notation for right cosets conflicts with that for set difference, but since we will rarely use right cosets, we do not introduce a separate notation.
