---
title: "Algebraic Closure"
description: "An algebraically closed field is one over which every non-constant polynomial has a root, or equivalently, one whose algebraic extensions all have degree one. We also discuss the definition and properties of relatively algebraically closed fields."
excerpt: "Algebraically closed fields and the existence of algebraic closures"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/algebraically_closed_extensions
sidebar: 
    nav: "field_theory-en"

date: 2025-05-05
weight: 3
translated_at: 2026-09-24T18:20:46+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-07T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined algebraic extensions. We begin with the following proposition.

::: Proposition 1
For a field $\mathbb{K}$, the following are all equivalent. 

1. Every non-constant polynomial in $\mathbb{K}[\x]$ is a product of linear polynomials. 
2. Every non-constant polynomial in $\mathbb{K}[\x]$ has at least one root. 
3. The only irreducible polynomials in $\mathbb{K}[\x]$ are the linear polynomials. 
4. Every algebraic extension of $\mathbb{K}$ has degree $1$. 
:::
::: Proof
The first and second conditions are clearly equivalent, and the first clearly implies the third. Moreover, by [\[Ring Theory\] §Polynomial Rings, ⁋Proposition 6](/en/math/ring_theory/polynomial_rings#prop6){: data-lid="9tk6w" }, any element of $\mathbb{K}[\x]$ can be factored into a product of irreducible polynomials, and linear polynomials obviously have roots in $\mathbb{K}$, so the third condition implies the second. Therefore, the first three conditions are all equivalent.

We now show that the third and fourth conditions are equivalent. First assume the third condition, and let $\mathbb{L}/\mathbb{K}$ be an algebraic extension. The minimal polynomial of any element $x$ of $\mathbb{L}$ is irreducible ([§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="a70tu" }), so by the third condition it must be linear. 

Conversely, assume the fourth condition. For an irreducible polynomial $f$ in $\mathbb{K}[\x]$, the quotient $\mathbb{K}[\x]/(f)$ is an algebraic extension of $\mathbb{K}$ of degree $\deg f$. By assumption this degree must be $1$, which gives the third condition. 
:::

::: Definition 2
A field $\mathbb{K}$ satisfying the above equivalent conditions is called an *algebraically closed field*. 
:::

Given a field extension $\Omega/\mathbb{K}$, if every element of $\Omega$ that is algebraic over $\mathbb{K}$ belongs to $\mathbb{K}$, we say that $\mathbb{K}$ is a *relatively algebraically closed field* in $\Omega$. In general, a relatively algebraically closed field need not be algebraically closed, but the following holds. 

::: Proposition 3
Let $\Omega$ be an algebraically closed field and $\mathbb{K}$ a subfield. Then the relative algebraic closure $\overline{\mathbb{K}}$ of $\mathbb{K}$ in $\Omega$ is an algebraically closed field. 
:::

Indeed, any non-constant $f\in \overline{\mathbb{K}}[\x]$ may also be viewed as an element of $\Omega[\x]$. Since $\Omega$ is algebraically closed, $f$ has a root in $\Omega$, and this root must belong to $\overline{\mathbb{K}}$. The proof of the following fact is modeled on Euclid's proof that there are infinitely many primes. 

::: Proposition 4
Every algebraically closed field is infinite. 
:::
::: Proof
Suppose to the contrary that $\Omega$ is a finite algebraically closed field, and consider the polynomial

$$1+\prod_{a\in \Omega}(\x-a)$$

No $a$ is a root of this polynomial. 
:::

::: Theorem 5
Let $\mathbb{L}/\mathbb{K}$ be an algebraic extension, and let $\Omega$ be an algebraically closed extension of $\mathbb{K}$. Then there exists a morphism from $\mathbb{L}/\mathbb{K}$ to $\Omega/\mathbb{K}$. 
:::

This follows from [§Algebraic Extensions, ⁋Proposition 8](/en/math/field_theory/algebraic_extensions#prop8){: data-lid="cuvhf" }, which gives a composite field $\mathbb{M}$ of $\mathbb{L}$ and $\Omega$ together with extensions $u_1: \mathbb{L}\rightarrow \mathbb{M}$, $u_2: \Omega\rightarrow \mathbb{M}$. Since $\mathbb{L}/\mathbb{K}$ is algebraic, $\mathbb{M}/u_2(\Omega)$ is also algebraic. Since $u_2(\Omega)\cong\Omega$ is algebraically closed, the fourth condition of [Proposition 1](#prop1){: data-lid="w5aet" } gives $\mathbb{M}=u_2(\Omega)$, and hence $u_2^{-1}\circ u_1$ is the desired morphism. 

## Splitting Extensions

To construct the algebraically closed extensions considered above explicitly, we need the following definition. 

::: Definition 6
For a field $\mathbb{K}$ and non-constant polynomials $f_i\in \mathbb{K}[\x]$, a *splitting extension* of these polynomials is a field extension $\mathbb{L}/\mathbb{K}$ satisfying the following conditions. 

1. Every $f_i$ factors into a product of linear polynomials in $\mathbb{L}[\x]$.  
2. If $R_i$ denotes the set of roots of $f_i$ in $\mathbb{L}$ for each $i$, then $\mathbb{L}=\mathbb{K}(\bigcup_{i\in I} R_i)$. 
:::

We must first prove that splitting extensions exist. 

::: Proposition 7
For a field $\mathbb{K}$ and non-constant polynomials $f_i\in \mathbb{K}[\x]$, there exists a splitting extension of these polynomials. 
:::
::: Proof
Only the roots of the polynomials matter when forming an algebraic extension, so we may assume that the given polynomials $f_i$ are all monic. Let $d_i$ be the degree of $f_i$. By the construction in [\[Multilinear Algebra\] §Symmetric Tensors, §§Symmetric Functions](/en/math/multilinear_algebra/symmetric_tensors#symmetric-functions){: data-lid="c7n2q" }, for each $i$ we can choose a $\mathbb{K}$-algebra $A_i$ and elements $\xi_{i,1},\ldots, \xi_{i, d_i}\in A_i$ satisfying the following two conditions. 

1. $A_i$ is generated as a $\mathbb{K}$-algebra by $\xi_{i,1},\ldots, \xi_{i, d_i}$. 
2. In $A_i[\x]$, we have $f_i(\x)=\prod_{k=1}^{d_i} (\x-\xi_{i,k})$. 

We now use these to construct an extension of $\mathbb{K}$. Let

$$A=\bigotimes_{i\in I} A_i$$

By Krull's theorem, $A$ has a maximal ideal $\mathfrak{m}$ ([\[Algebraic Structures\] §Definition of a Ring, ⁋Theorem 10](/en/math/algebraic_structures/rings#thm10){: data-lid="4v96p" }), and $\mathbb{L}=A/\mathfrak{m}$ is the desired splitting extension. 
:::

Moreover, the splitting extension is unique in the following sense. 

::: Proposition 8
Let $\mathbb{K}$ be a field, let $f_i\in \mathbb{K}[\x]$ be polynomials, and fix an extension $\Omega/\mathbb{K}$. If two subextensions $\mathbb{L}_1$, $\mathbb{L}_2$ are splitting extensions of these polynomials, then $\mathbb{L}_1=\mathbb{L}_2$. 
:::

## Algebraic Closure

We now make the following definition. 

::: Definition 9
An *algebraic closure* of a field $\mathbb{K}$ is an algebraic extension of $\mathbb{K}$ that is itself algebraically closed. 
:::

To show that an algebraic closure exists, it is natural to consider the splitting extension $\Omega$ of all (non-constant) polynomials in $\mathbb{K}[\x]$. To show that $\Omega$ is algebraically closed, however, we would have to show that $\Omega$ also contains the roots of polynomials whose coefficients are the roots newly adjoined to $\mathbb{K}$, and this is not so simple. The following proposition shows that we need not worry about this.

::: Proposition 10
An algebraic extension $\Omega/\mathbb{K}$ is algebraically closed if and only if every non-constant polynomial in $\mathbb{K}[\x]$ factors into a product of linear polynomials in $\Omega[\x]$. 
:::
::: Proof
Only one direction needs proof. Let $\Omega'$ be an arbitrary algebraic extension of $\Omega$, and let $x\in\Omega'$. We must show that $x\in \Omega$. Since $x$ is algebraic over $\Omega$ and $\Omega/\mathbb{K}$ is algebraic, $x$ is also algebraic over $\mathbb{K}$ by [§Algebraic Extensions, ⁋Proposition 19](/en/math/field_theory/algebraic_extensions#prop19){: data-lid="l04wy" }. Let $u\in \mathbb{K}[\x]$ be the minimal polynomial of $x$. Then $u$ splits into a product of linear polynomials in $\Omega[\x]$, and hence $x\in \Omega$. 
:::

Therefore, to find an algebraic closure of a given field $\mathbb{K}$, it suffices to take a splitting extension of all non-constant polynomials over $\mathbb{K}$. 

::: Proposition 11
For an algebraic extension $\Omega/\mathbb{K}$ of a field $\mathbb{K}$, the following hold.

1. If $\Omega$ is algebraically closed, then every algebraic extension of $\mathbb{K}$ is isomorphic to some subextension of $\Omega/\mathbb{K}$.
2. Conversely, if every finite degree algebraic extension of $\mathbb{K}$ is isomorphic to a subextension of $\Omega$, then $\Omega$ is algebraically closed. 
:::

Therefore, an algebraic closure of $\mathbb{K}$ exists and is unique up to isomorphism. Given one or more algebraic extensions of $\mathbb{K}$, we can compare them by embedding them into (any) common algebraic closure. Since there is no need to choose a specific algebraic closure of $\mathbb{K}$ in such situations, we simply write $\overline{\mathbb{K}}$ for it. As always, we treat isomorphic fields as the same, so by a slight abuse of language we will regard all algebraic extensions of $\mathbb{K}$ as subextensions of $\overline{\mathbb{K}}$.

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
