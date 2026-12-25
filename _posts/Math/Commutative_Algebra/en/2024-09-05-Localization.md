---
title: "Localization"
description: "We define the localization of a ring and local rings, which have a unique maximal ideal, and prove their properties. We also cover the localization of modules and multiplicatively closed subsets."
excerpt: "Localization of rings and modules, and the construction of local rings"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/localization
sidebar: 
    nav: "commutative_algebra-en"

date: 2024-09-05
weight: 2
translated_at: 2026-06-26T14:00:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-03T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Local Rings

In this post we define localization. Roughly speaking, localization is a process that turns a ring $A$ into a local ring.

::: Definition 1
A ring $A$ is a *local ring* if $A$ has a unique maximal ideal.
:::

Local rings can be characterized as follows.

::: Proposition 2
For a ring $A$, the following are equivalent.

1. $A$ is a local ring. 
2. There exists an ideal $\mathfrak{m}\subsetneq A$ such that every non-unit of $A$ belongs to $\mathfrak{m}$.
3. The non-units of $A$ form an ideal.
:::
::: Proof
First assume 1, and let $a\in A$ be a non-unit of $A$. Since $a$ is not a unit, the ideal $(a)$ of $A$ satisfies $(a)\subsetneq A$, so by [\[Algebraic Structures\] §Definition of a Ring, ⁋Theorem 10](/en/math/algebraic_structures/rings#thm10){: data-lid="lt4t7" } it is contained in some maximal ideal. But $A$ has a unique maximal ideal $\mathfrak{m}$, so $(a)\subseteq \mathfrak{m}$, and therefore $a\in \mathfrak{m}$.

Next we assume 2 and prove 3. For this it suffices to show that the set of non-units of $A$ is closed under addition. Since $\mathfrak{m}\neq A$, the ideal $\mathfrak{m}$ contains no units of $A$. Hence the set of all non-units of $A$ must equal $\mathfrak{m}$.

Finally, we assume condition 3 and prove condition 1. By the observation above, any ideal $\mathfrak{a}\subsetneq A$ consists only of non-units, so $\mathfrak{a}$ is contained in the ideal $\mathfrak{m}$ of all non-units of $A$. Moreover, $\mathfrak{m}$ is a maximal ideal: every element of $A\setminus \mathfrak{m}$ is a unit of $A$, so the only ideal containing $\mathfrak{m}$ is $A$.
:::

## Localization of Modules

As in the previous post, we work more generally with modules, and obtain the localization of a ring from the localization of a module.

::: Definition 3
A subset $S$ of a ring $A$ is *multiplicatively closed* if every product of elements of $S$ again belongs to $S$.
:::

In particular, $1\in S$ by definition, since $1$ can be regarded as the product of a family indexed by the empty set.

::: Definition 4
Let $A$ be a ring, $M$ an $A$-module, and $S$ a multiplicative subset of $A$. The *localization* of $M$ at $S$ is the $A$-module $S^{-1}M$ defined as follows.

1. As a set, $S^{-1}M$ is the quotient of $M\times S$ by the equivalence relation
    
    $$(x,s)\sim (x',s')\iff \text{there exists $t\in S$ such that $t(s'x-sx')=0$}$$
  
    The equivalence class of $(x,s)$ is denoted by $x/s$.
2. The $A$-module structure on $S^{-1}M$ is defined by
  
  $$\frac{x}{s}+\frac{x'}{s'}=\frac{s'x+sx'}{ss'},\qquad a\cdot \frac{x}{s}=\frac{ax}{s}.$$
:::

One should verify that the operations in condition 2 really define an $A$-module structure, but this is not difficult. We make a few observations instead. First, for any $t\in S$ and $x/s\in S^{-1}M$, we have

$$\frac{tx}{ts}=\frac{x}{s}$$

simply because $1(txs-tsx)=0$. We can also describe the additive identity and additive inverses in $S^{-1}M$. For any $s,s'\in S$, one can verify that

$$\frac{0}{s}=\frac{0}{s'}$$

and from the equation

$$\frac{0}{s'}+\frac{x}{s}=\frac{x}{s}+\frac{0}{s'}=\frac{0s+s'x}{ss'}=\frac{s'x}{s's}=\frac{x}{s}$$

we see that this element is the additive identity of $S^{-1}M$. A similar calculation shows that the inverse of $x/s$ is $(-x)/s$.

These calculations are no different from the addition and multiplication of fractions that we have been doing since middle school. With this intuition, we can define the canonical map $\epsilon: M \rightarrow S^{-1}M$ from $M$ to $S^{-1}M$ by $x\mapsto x/1$. Unfortunately, $\epsilon$ need not be an inclusion in general. The reason is obvious on reflection, and is contained in the following proposition.

::: Proposition 5
In the above situation, $\epsilon(x)=0$ if and only if there exists $s\in S$ such that $sx=0$. In particular, if $M$ is finitely generated, then $S^{-1}M=0$ if and only if some $s\in S$ annihilates $M$.
:::
::: Proof
If 

$$\epsilon(x)=x/1=0=0/1$$

then there exists $s\in S$ such that 

$$s(1x-0\cdot1)=sx=0$$

This argument can also be reversed.
:::

## Localization of Rings

The simplest example of localization is the ring of fractions that we saw in [\[Algebraic Structures\] §Field of Fractions, ⁋Definition 2](/en/math/algebraic_structures/field_of_fractions#def2){: data-lid="059uz" }, where we took $M=A$. We also saw that if $A$ is an integral domain, then its ring of fractions $\Frac(A)$ is a field. ([\[Algebraic Structures\] §Field of Fractions, ⁋Proposition 6](/en/math/algebraic_structures/field_of_fractions#prop6){: data-lid="ls922" })

For another example, again with $M=A$, we took a prime ideal $\mathfrak{p}$ of $A$, set $S=A\setminus \mathfrak{p}$, and considered $A_\mathfrak{p}=S^{-1}A$. Using [Definition 4](#def4){: data-lid="xoitz" }, we can do the same for any $A$-module $M$, and the resulting $A$-module is denoted by $M_\mathfrak{p}$. 

In both examples there is a multiplication, in addition to the addition and the scalar multiplication by $A$ defined in [Definition 4](#def4){: data-lid="h58hy" }. It is given explicitly by

$$\frac{x}{s}\frac{x'}{s'}=\frac{xx'}{ss'}$$

and thus $S^{-1}A$ can be regarded as an $A$-algebra. 

The localization of a ring has the following universal property.

::: Proposition 6
Fix rings $A,B$ and a multiplicative subset $S$ of $A$. If the image $f(S)\subseteq B$ of $S$ under a ring homomorphism $f:A \rightarrow B$ satisfies $f(S)\subseteq B^\times$, then there exists a unique ring homomorphism $\overline{f}: S^{-1}A \rightarrow B$ such that $\overline{f}\circ\epsilon=f$. 
:::
::: Proof
Let $f$ satisfy the given condition. If a ring homomorphism $\overline{f}: S^{-1}A \rightarrow B$ as in the statement exists, then for any $a/s\in S^{-1}A$ we must have

$$\overline{f}\left(\frac{a}{s}\right)=\overline{f}\left(\frac{a}{1}\frac{1}{s}\right)=\overline{f}(\epsilon(a)\epsilon(s)^{-1})=\overline{f}(\epsilon(a))\overline{f}(\epsilon(s)^{-1})=f(a)f(s)^{-1}$$

so $\overline{f}$ is uniquely determined by this formula if it exists. It remains to show that the map $\overline{f}: S^{-1}A \rightarrow B$ defined by $\overline{f}(a/s)=f(a)f(s)^{-1}$ is a ring homomorphism, which is a simple calculation.
:::

The functoriality of localization also follows from this proposition. 

## Localization and Ideals

Localization and ideals are related in a specific way. To describe this, we first make the following definition.

::: Definition 7
Let $f:A \rightarrow B$ be a ring homomorphism, $\mathfrak{a}$ an ideal of $A$, and $\mathfrak{b}$ an ideal of $B$.

1. The *contraction* of $\mathfrak{b}$ under $f$ is the ideal $f^{-1}(\mathfrak{b})$ of $A$, and is denoted by $\mathfrak{b}^c$.
2. The *extension* of $\mathfrak{a}$ under $f$ is the ideal of $B$ generated by the image $f(\mathfrak{a})$, and is denoted by $\mathfrak{a}^e$.
:::

For the first definition to make sense, one must prove that $f^{-1}(\mathfrak{b})$ is an ideal, but this is easy. The notation above is useful but not very intuitive, so after this post we will write $f^{-1}(\mathfrak{b})$ and $f(\mathfrak{a})B$ instead.

::: Proposition 8
Let $A$ be a ring, $S$ a multiplicative subset, $S^{-1}A$ the localization, and $\epsilon:A \rightarrow S^{-1}A$ the canonical map. Then the following hold.

1. For any ideal $\mathfrak{b}\subseteq S^{-1}A$, we have $\mathfrak{b}=\mathfrak{b}^{ce}$.
2. For any ideal $\mathfrak{a}\subseteq A$, we have
  
    $$\mathfrak{a}^{ec}=\{a\in A\mid\text{there exists $s\in S$ satisfying $sa\in \mathfrak{a}$}\}$$
  
    In particular, $\mathfrak{a}^e=S^{-1}A$ if and only if $\mathfrak{a}\cap S\neq\emptyset$.

Therefore, there is an inclusion-preserving bijection between the prime ideals of $S^{-1}A$ and the prime ideals of $A$ that do not meet $S$.
:::
::: Proof
1. The inclusion $\mathfrak{b}^{ce}\subseteq \mathfrak{b}$ holds for any ring homomorphism. For the reverse inclusion, let $a/s\in \mathfrak{b}$. Then $s(a/s)=a/1$ must belong to $\mathfrak{b}$, so $a\in \mathfrak{b}^c$. Hence $a/1\in \mathfrak{b}^{ce}$, and therefore $a/s=(1/s)(a/1)\in \mathfrak{b}^{ce}$.
2. For convenience, we denote the right-hand side of the given equation by $\mathfrak{a}'$. For any $a'\in \mathfrak{a}'$, there exists $s$ such that $sa'\in \mathfrak{a}$. Then $a'/1=sa'/s\in \mathfrak{a}^e$, so $a'\in \mathfrak{a}^{ec}$. Conversely, for any $a\in \mathfrak{a}^{ec}$, we can find $a'\in \mathfrak{a}$ and $s\in S$ satisfying $a/1=a'/s$. Then there exists $t\in S$ such that $tsa=ta'\in \mathfrak{a}$, and since $ts\in S$, we have $a\in \mathfrak{a}'$ by definition. Also,
  
  $$\mathfrak{a}^e=S^{-1}A\iff 1/1\in \mathfrak{a}^e\iff 1\in \mathfrak{a}^{ec}\iff \text{there exists $s\in S$ s.t. $s1\in \mathfrak{a}$}\iff \mathfrak{a}\cap S\neq \emptyset$$

By the second result, for any prime ideal $\mathfrak{b}\subseteq S^{-1}A$, the contraction $\mathfrak{b}^c$ is a prime ideal of $A$ not meeting $S$. ([\[Algebraic Structures\] §Field of Fractions, ⁋Proposition 10](/en/math/algebraic_structures/field_of_fractions#prop10){: data-lid="w4bhk" }) Conversely, let $\mathfrak{a}\subseteq A$ be a prime ideal of $A$ not meeting $S$. Then $\mathfrak{a}^e$ is a prime ideal of $S^{-1}A$. To see this, suppose $(b/t)(b'/t')\in \mathfrak{a}^e$ for some $b/t,b'/t'$. Then there exist $a\in \mathfrak{a}$ and $s\in S$ such that $(bb')/(tt')=a/s$, and hence there exists $u\in S$ such that $utt'a=usbb'\in \mathfrak{a}$. Since $\mathfrak{a}\cap S=\emptyset$, we have $us\not\in \mathfrak{a}$, and since $\mathfrak{a}$ is a prime ideal, $bb'\in \mathfrak{a}$. Therefore $b\in \mathfrak{a}$ or $b'\in \mathfrak{a}$, and so $\mathfrak{a}^e$ is a prime ideal. That these correspondences are inverse to each other follows from the first and second results.
:::

The following is immediate from this proposition.

::: Corollary 9
The localization of a Noetherian ring is Noetherian.
:::
::: Proof
Given an ascending chain of ideals of $S^{-1}A$

$$\mathfrak{b}_0\subseteq \mathfrak{b}_1\subseteq\cdots$$

the contractions

$$\mathfrak{b}_0^c\subseteq \mathfrak{b}_1^c\subseteq\cdots$$

form an ascending chain of ideals of the Noetherian ring $A$, so there exists $N$ such that $\mathfrak{b}_n^c=\mathfrak{b}_{n+1}^c$ whenever $n>N$. For such $n$, we have

$$\mathfrak{b}_n=\mathfrak{b}_n^{ce}=\mathfrak{b}_{n+1}^{ce}=\mathfrak{b}_{n+1}$$
:::

It is also immediate from [Proposition 8](#prop8){: data-lid="e4606" } that for any prime ideal $\mathfrak{p}$ of $A$, the ideal $\mathfrak{p}^e=\mathfrak{p}A_\mathfrak{p}$ is the unique *maximal* ideal of $A_\mathfrak{p}$. That is, $A_\mathfrak{p}$ is a local ring, and its quotient $A_\mathfrak{p}/\mathfrak{p}A_\mathfrak{p}$ is a field.

::: Definition 10
For a ring $A$ and a prime ideal $\mathfrak{p}$, we call the field $A_\mathfrak{p}/\mathfrak{p}A_\mathfrak{p}$ the *residue field* of $A$ at $\mathfrak{p}$ and denote it by $\kappa(\mathfrak{p})$.
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.

---
