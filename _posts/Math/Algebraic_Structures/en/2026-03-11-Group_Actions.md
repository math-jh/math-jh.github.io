---
title: "Group Action"
description: "We define left and right actions of monoids and groups on sets and relate the two via the opposite magma. We then cover stabilizers and fixers, inner automorphisms, and the orbit-stabilizer theorem."
excerpt: "Left and right actions, stabilizers and fixers, and the orbit-stabilizer theorem"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/group_actions
sidebar: 
    nav: "algebraic_structures-en"

date: 2023-02-14
weight: 11
translated_at: 2026-08-16T13:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-08T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
An effective strategy for dealing with a complicated algebraic structure is to study how it acts on other algebraic objects instead of analyzing it directly. We are mainly interested in group actions, but as usual we begin with the slightly more general case of a monoid acting on a set.

## Monoid acting on a set

::: Definition 1
Fix a monoidal category $(\mathcal{A},\otimes, I)$ and a monoid object $(A,\cdot, 1)$ in $\mathcal{A}$. A morphism $\rho: A\otimes E\rightarrow E$ is called a *left action* of $A$ on an object $E\in\obj(\mathcal{A})$ if the following two diagrams commute.

{% diagram Math/Algebraic_Structures/Group_Actions-1.svg width="31.95em" alt="left_module" %}

Here $I\otimes E \rightarrow E$ is the left unitor. We denote this situation by $A\circlearrowright E$.

Similarly, a morphism $\rho: E\otimes A\rightarrow E$ is called a *right action* of $A$ on an object $E\in\obj(\mathcal{A})$ if the following two diagrams commute.

{% diagram Math/Algebraic_Structures/Group_Actions-2.svg width="31.95em" alt="right_module" %}

Likewise, $E\otimes I \rightarrow E$ is the right unitor. We denote this situation by $E \circlearrowleft A$.
:::

Fix a monoid object $(M,\cdot,1)$ in the monoidal category $(\Set,\times, I)$. We can then consider left actions of $M$ on an arbitrary set $E$. Interchanging the factors via $M\times E\cong E\times M$ and applying [\[Set Theory\] §Product of Sets, ⁋Proposition 4](/en/math/set_theory/product_of_sets#prop4){: data-lid="ed0je" } yields

$$\Hom_\Set(M\times E,E)\cong\Hom_\Set(M,\Hom_\Set(E,E))\cong\Hom_\Set(M, \End(E))$$

so every left action determines a function $M \rightarrow \End(E)$. The two diagrams in [Definition 1](#def1){: data-lid="v3htj" } commute precisely when this function is a monoid homomorphism.

In other words, $M$ acts on $E$ from the left precisely when the identities

$$(\alpha\beta)\cdot x=\alpha\cdot(\beta\cdot x),\qquad e\cdot x=x$$

hold for all $\alpha,\beta\in M$ and $x\in E$.

We usually consider objects acting from the left, as above, but sometimes it is more natural to act from the right. The following definition shows that the two notions are in fact the same.

::: Definition 2
For an arbitrary magma $(M,\ast)$, the *opposite magma* $(M^\op,\ast^\op)$ of $M$ is the magma defined as follows.

1. As a set, $M^\op=M$.
2. For arbitrary $x,y\in M^\op$, $x\ast^\op y$ is defined to be $y\ast x$.
:::

One checks that a right $M$-action is the same thing as a left $M^\op$-action. Written out, this says

$$x\cdot(\beta\alpha)=(x\cdot\beta)\cdot\alpha,\qquad x\cdot e=x$$

Thus left and right actions differ only in notation, not in substance. When developing the general theory below, we therefore take every action to be a left action.

::: Example 3
Suppose a monoid $M$ acts on a set $E$. Then $\mathcal{P}(E)$ also carries a natural $M$-action. For $\alpha\in M$ and $A\in \mathcal{P}(E)$, define $\alpha\cdot A$ by

$$\alpha\cdot A=\{\alpha\cdot a\mid a\in A\}$$

Then

$$(\alpha\beta)\cdot A=\{(\alpha\beta)\cdot a\mid a\in A\}=\{\alpha\cdot(\beta\cdot a)\mid a\in A\}=\alpha\cdot\{\beta\cdot a\mid a\in A\}=\alpha\cdot(\beta\cdot A)$$

and $e\cdot A=\{e\cdot a\mid a\in A\}=A$, so this defines an $M$-action on $\mathcal{P}(E)$.
:::

For convenience, we introduce the following terminology.

::: Definition 4
When a monoid $M$ acts on a set $E$ from the left, we call $E$ together with this action a (left) $M$-set.
:::

## $M$-set homomorphism

::: Definition 5
Fix a monoid $M$, and let $E,E'$ be $M$-sets. A function $f:E\rightarrow E'$ is called an *$M$-set homomorphism* if

$$f(\alpha\cdot x)=\alpha\cdot f(x)$$

for all $x\in E$ and $\alpha\in M$.
:::

It is easy to verify that a composition of $M$-set homomorphisms is again an $M$-set homomorphism, and that the identity function is an $M$-set homomorphism. Hence (left) $M$-sets form a category, which we denote by $\lset{M}$.

Fix a monoid homomorphism $\phi:M \rightarrow M'$. For any $M'$-set $E$, we can regard $E$ as an $M$-set via the composition

$$M\overset{\phi}{\rightarrow}M'\overset{\rho}{\rightarrow}\End(E)$$

We denote the resulting action by $\phi^\ast\rho$. Explicitly, $\phi^\ast\rho$ is given by

$$(\phi^\ast\rho)(\alpha)(x)=\rho(\phi(\alpha))(x)$$

for $\alpha\in M$ and $x\in E$. Now let $\rho:M' \rightarrow \End(E)$ and $\rho':M' \rightarrow \End(E')$ be two $M'$-actions, and let $f:E \rightarrow E'$ be an $M'$-set homomorphism between them. Then for all $\alpha\in M$ and $x\in E$, we have

$$f((\phi^\ast\rho)(\alpha)(x))=f(\rho(\phi(\alpha))(x))=\rho'(\phi(\alpha))(f(x))=(\phi^\ast\rho')(\alpha)(f(x))$$

Thus every monoid homomorphism $\phi:M \rightarrow M'$ defines a functor from $\lset{M'}$ to $\lset{M}$. In particular, when $\iota$ is the inclusion of a submonoid, this amounts to restricting the monoid action.

If $(E_i)$ is a collection of $M$-sets, we can define an action of $M$ on their product $\prod E_i$ by

$$\alpha\cdot(x_i)_{i\in I}=(\alpha\cdot x_i)_{i\in I}$$

and this makes the product an $M$-set. Similarly, if a subset $F$ of an $M$-set $E$ satisfies

$$x\in F\implies \alpha\cdot x\in F\text{ for all $\alpha\in M$}$$

then $F$ is called an $M$-subset. Also, if an equivalence relation $\sim$ on an $M$-set $E$ is compatible with the action of $M$, that is, if

$$x\sim y\implies\alpha\cdot x\sim\alpha\cdot y$$

always holds, then $E/\mathnormal{\sim}$ inherits a natural $M$-set structure.

## Stabilizer, fixer

::: Definition 6
Let $A$ be a subset of an $M$-set $E$.
- The *stabilizer* of $A$, denoted by $\stab (A)$, is the set of all $\alpha$ satisfying $\alpha A\subseteq A$.
- The *strict stabilizer* of $A$, denoted by $\Stab(A)$, is the set of all $\alpha$ satisfying $\alpha A=A$.
- The *fixer* of $A$, denoted by $\Fix(A)$, is the set of all $\alpha$ satisfying $\alpha a=a$ for every $a\in A$.
:::

For any subset $A$, we have $\Fix(A)\subseteq \Stab(A)\subseteq \stab(A)$. Clearly $e\in\Fix(A)$.

::: Proposition 7
Let $A$ be a subset of an $M$-set $E$. Then $\stab(A)$, $\Stab (A)$, and $\Fix(A)$ are submonoids of $M$.
:::
::: Proof
It suffices to show that these sets are closed under the operation. If $\alpha,\beta\in\stab(A)$, then

$$(\alpha\beta)A=\alpha(\beta A)\subseteq \alpha A\subseteq A$$

so $\alpha\beta\in \stab(A)$. Similarly, if $\alpha,\beta\in\Stab(A)$, then

$$(\alpha\beta)A=\alpha(\beta A)=\alpha A=A$$

so $\alpha\beta\in \Stab(A)$, as claimed. Finally, if $\alpha,\beta\in\Fix(A)$, then for any $a\in A$,

$$(\alpha\beta)a=\alpha(\beta a)=\alpha a=a$$

so $\alpha\beta\in \Fix(A)$.
:::

::: Corollary 8
Let $G$ be a group, and let $A$ be a subset of a $G$-set $E$. Then $\Stab (A)$ and $\Fix(A)$ are subgroups of $G$, and moreover $\Fix(A)$ is a normal subgroup of $\Stab(A)$.
:::
::: Proof
For the first claim, it suffices to show that these sets are closed under inverses. This is clear, since for any $\alpha\in\Stab(A)$ we have

$$A=(\alpha^{-1}\alpha)A=\alpha^{-1}(\alpha A)=\alpha^{-1}A$$

and for any $\alpha\in\Fix(A)$ and $a\in A$ we have

$$a=(\alpha^{-1}\alpha)a=\alpha^{-1}(\alpha a)=\alpha^{-1}a$$

For the second claim, let $\alpha\in\Fix(A)$ and $\beta\in\Stab(A)$. For any $a\in A$, computing $(\beta\alpha\beta^{-1})a$ gives

$$(\beta\alpha\beta^{-1})a=\beta(\alpha(\beta^{-1}a))=\beta\beta^{-1}a=a$$

so $\beta\alpha\beta^{-1}\in\Fix(A)$, which proves the claim.
:::

When a group $G$ acts on a set $E$, we have $g^{-1}\cdot(g\cdot x)=(g^{-1}g)\cdot x=x$ for every $x\in E$, so $\rho_{g^{-1}}$ is the inverse of $\rho_g$. Therefore $\rho_g$ is always bijective, and hence $\im\rho\subseteq \Aut(E)$.

## Inner automorphisms

We now suppose that the set $E$ carries additional structure. For instance, if $E$ is also a monoid and a given monoid $M$ acts on $E$, then the $M$-action is given by a monoid homomorphism $M \rightarrow\End(E)=\End_\Mon(E)$.

In particular, suppose a group $G$ acts on itself through a homomorphism $\rho:G\rightarrow\End(G)=\End_\Grp(G)$. Since a bijective group homomorphism is always a group isomorphism ([§Algebraic Structures, ⁋Definition 6](/en/math/algebraic_structures/algebraic_structures#def6){: data-lid="ro98s" }), any such action must take the form of a group homomorphism $G \rightarrow \Aut(G)$.

Among the actions of a group on itself, the following example is particularly worth remembering.

::: Proposition 9
Let $G$ be a group. For each element $g$, define $\rho_g\in\Aut(G)$ by

$$\rho_g(x)=gxg^{-1}$$

Then the map $\rho:g\mapsto \rho_g$ is a group homomorphism.
:::
::: Proof
For any $x,y\in G$, we have

$$\rho_g(xy)=g(xy)g^{-1}=(gxg^{-1})(gyg^{-1})=\rho_g(x)\rho_g(y)$$

so $\rho_g$ is a group homomorphism.

Moreover, for any $g,h\in G$ and $x\in G$, we have

$$\rho_{gh}(x)=(gh)x(gh)^{-1}=g(hxh^{-1})g^{-1}=(\rho_g\circ\rho_h)(x)$$

so $\rho_{gh}=\rho_g\circ\rho_h$. In particular, setting $h=g^{-1}$ gives $\rho_g\circ\rho_{g^{-1}}=\rho_e=\id_G$, so each $\rho_g$ is bijective, and therefore $\im\rho\subseteq\Aut(G)$. Thus $\rho:g\mapsto \rho_g$ is a group homomorphism from $G$ to $\Aut(G)$.
:::

::: Definition 10
Let $G$ be a group. The automorphism $\rho_g$ of [Proposition 9](#prop9){: data-lid="wsmg0" } is called the *inner automorphism* defined by $g$, and the set of all inner automorphisms is denoted by $\Inn(G)$.
:::

::: Proposition 11
For any group $G$, the set $\Inn(G)$ of inner automorphisms is a normal subgroup of $\Aut(G)$.
:::
::: Proof
Since $\Inn(G)$ is the image of the group homomorphism $\rho:G\rightarrow\Aut(G)$, it is clearly a subgroup of $\Aut(G)$, so it suffices to show that $\Inn(G)$ is *normal*.

Let $f\in\Aut(G)$ and $g\in G$ be arbitrary. We must show that $f\circ\rho_g\circ f^{-1}\in \Inn(G)$, which is clear since

$$(f\circ\rho_g\circ f^{-1})(x)=f(gf^{-1}(x)g^{-1})=f(g)xf(g^{-1})=\rho_{f(g)}(x)$$

for every $x\in G$.
:::

Moreover, $\rho:G\rightarrow\Inn(G)$ is surjective, so [§Group Isomorphisms, ⁋Theorem 2](/en/math/algebraic_structures/isomorphism_theorems#thm2){: data-lid="5j8xp" } gives

$$G/\ker\rho\cong\Inn(G)$$

The kernel $\ker\rho$ also has a special name.

::: Definition 12
Let $G$ be a group, and let $\rho:G\rightarrow\Inn(G)$ be the group homomorphism defined in [Proposition 9](#prop9){: data-lid="6hbsz" }. We call $\ker\rho$ the *center* of $G$ and denote it by $Z(G)$.
:::

By definition, we have

$$g\in\ker\rho\iff\rho_g=\id_G\iff gxg^{-1}=x\quad\text{for all $x\in G$}$$

so when $G$ acts on itself by inner automorphisms, the fixer $\Fix(G)$ is precisely $Z(G)$. More generally, for any subset $A\subseteq G$, we define the *centralizer* $C_G(A)$ of $A$ to be the fixer $\Fix(A)$ of $A$. Similarly, we define the *normalizer* $N_G(A)$ of $A$ to be $\Stab(A)$.

## Orbit-stabilizer theorem

We now return to group actions on a general set $E$, beginning with the following definition.

::: Definition 13
Suppose a group $G$ acts on a set $E$. The *orbit* of an element $x\in E$ is the set

$$G\cdot x=\{g\cdot x\mid g\in G\}$$
:::

The relation on $E$ defined by

$$x\sim y\iff G\cdot x=G\cdot y\tag{$\ast$}$$

is an equivalence relation, so we may form the quotient set $E/{\sim}$, which is the set of orbits.

::: Theorem 14 (Orbit-stabilizer theorem)
Suppose a group $G$ acts on a set $E$. Then the identity

$$\lvert G\cdot x\rvert=[G:\Stab(x)]$$

holds.
:::
::: Proof
Define a function $p:G \rightarrow G\cdot x$ by $g\mapsto g\cdot x$. By the definition of $G\cdot x$, this function is surjective. Since $p(g_1)=p(g_2)\iff g_1^{-1}g_2\in \Stab(x)$, the desired result follows from the canonical decomposition given after [\[Set Theory\] §Examples of Equivalence Relations, ⁋Proposition 7](/en/math/set_theory/examples_of_equivalence#prop7){: data-lid="7mdn8" }.
:::

Therefore, if $G$ is finite, [§Quotient Groups, ⁋Proposition 5](/en/math/algebraic_structures/quotient_groups#prop5){: data-lid="xlv46" } gives

$$\lvert G\cdot x\rvert=\frac{\lvert G\rvert}{\lvert\Stab(x)\rvert}\tag{$\ast\ast$}$$

Suppose again that $G$ is finite and that $G$ acts on a finite set $E$. Let $E^g$ be the set of elements fixed by $g$, that is,

$$E^g=\{x\in E\mid g\cdot x=x\}$$

Then we have

$$\sum_{g\in G}\lvert E^g\rvert=\# \{(g, x)\in G\times E\mid g\cdot x=x\}=\sum_{x\in E}\lvert \Stab(x)\rvert$$

It follows from ($\ast\ast$) that

$$\sum_{x\in E}\lvert \Stab(x)\rvert=\sum_{x\in E}\frac{\lvert G\rvert}{\lvert G\cdot x\rvert}$$

Using the quotient set $E/{\sim}$ defined by ($\ast$), we can rewrite this sum as

$$\sum_{x\in E}\frac{\lvert G\rvert}{\lvert G\cdot x\rvert}=\lvert G\rvert\sum_{O\in E/{\sim}}\sum_{x\in O}\frac{1}{\lvert O\rvert}=\lvert G\rvert\sum_{O\in E/{\sim}} 1=\lvert G\rvert\lvert E/{\sim}\rvert$$

This gives the following lemma.

::: Lemma 15
Suppose a finite group $G$ acts on a finite set $E$, and let $E/{\sim}$ be the quotient set of $E$ consisting of the orbits. Then the identity

$$\lvert E/{\sim}\rvert=\frac{1}{\lvert G\rvert}\sum_{g\in G}\lvert E^g\rvert$$

holds.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
