---
title: "Group Homomorphisms"
description: "We define group homomorphisms and isomorphisms, and show that a magma homomorphism is an isomorphism if and only if it is bijective. We also show that the equalizer of two homomorphisms is a subgroup."
excerpt: "Definitions and properties of group homomorphisms, their kernels and images"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/group_homomorphisms
sidebar: 
    nav: "algebraic_structures-en"
    
date: 2021-09-08
weight: 4
translated_at: 2026-08-16T09:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-04T23:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
For the time being, we study the properties of groups, so we will simply call group homomorphisms homomorphisms.

[§Algebraic Structures, ⁋Definition 6](/en/math/algebraic_structures/algebraic_structures#def6){: data-lid="8yaqr" } also tells us what a (group) isomorphism is, and it is clear from this definition and [\[Set Theory\] §Operations on Functions, ⁋Proposition 5](/en/math/set_theory/operation_of_functions#prop5){: data-lid="831ij" } that any isomorphism must be a bijection. In many cases, the converse also holds.

::: Proposition 1
A magma homomorphism $f:A\rightarrow A'$ is an isomorphism if and only if $f$ is bijective. 

If $A$ has an identity element $e$ and $f:A\rightarrow A'$ is a bijective homomorphism, then $f(e)$ is the identity element of $A'$, and thus $f^{-1}$ is a magma homomorphism sending the identity element of $A'$ to the identity element of $A$.
:::

::: Proof
It suffices to prove the converse. Since $f$ is bijective, it has an inverse $f^{-1}:A'\rightarrow A$ as a function. Once we know that $f^{-1}$ is a homomorphism, $f$ is an isomorphism by definition.

Let $y, y'\in  A'$ be arbitrary. Since $f$ is bijective, there exist unique $x$, $x'$ such that $f(x)=y$ and $f(x')=y'$. Now

$$f^{-1}(yy')=f^{-1}(f(x)f(x'))=f^{-1}(f(xx'))=xx'=f^{-1}(y)f^{-1}(y')$$

so $f^{-1}$ is a homomorphism, and therefore $f$ is an isomorphism. 

For the second claim, let $f:A\rightarrow A'$ be a bijection. Then for any $y\in A'$, there exists a unique $x\in A$ such that $f(x)=y$. Now

$$y=f(x)=f(xe)=f(x)f(e),\qquad y=f(x)=f(ex)=f(e)f(x)$$

so $f(e)$ is the identity element of $A'$.
:::

## Equalizer of Homomorphisms

The following holds.

::: Proposition 2
Let $f,g:G \rightarrow H$ be group homomorphisms. Then

$$\Eq(f,g)=\{x\in G\mid f(x)=g(x)\}$$

is a subgroup of $G$.
:::
::: Proof
Let $x,y\in \Eq(f,g)$. By the argument immediately following [§Semigroups, Monoids, and Groups, ⁋Definition 11](/en/math/algebraic_structures/groups#def11){: data-lid="qjsvp" }, a monoid homomorphism between groups preserves inverses, so

$$f(xy^{-1})=f(x)f(y)^{-1}=g(x)g(y)^{-1}=g(xy^{-1})$$

and thus $xy^{-1}\in\Eq(f,g)$. We also saw after [§Semigroups, Monoids, and Groups, ⁋Definition 11](/en/math/algebraic_structures/groups#def11){: data-lid="wchiy" } that a monoid homomorphism between groups preserves the identity element, and since the identity element of $H$ is unique, $\Eq(f,g)$ is nonempty. The desired result now follows from [§Semigroups, Monoids, and Groups, ⁋Proposition 15](/en/math/algebraic_structures/groups#prop15){: data-lid="fyyhe" }. 
:::

With $\Eq(f,g)$ defined in this way, the inclusion $i:\Eq(f,g)\rightarrow G$ has the following property.

> If a group homomorphism $j:G' \rightarrow G$ satisfies $f\circ j=g\circ j$, then there exists a unique homomorphism $j': G' \rightarrow \Eq(f,g)$ such that $i\circ j'=j$.

This is because the image of $j$ is contained in $\Eq(f,g)$ by definition. Thus any pair of parallel morphisms in $\Grp$ has an equalizer. ([\[Category Theory\] §Limits, ⁋Example 7](/en/math/category_theory/limits#ex7){: data-lid="so9fn" }) In fact, any pair of parallel morphisms in $\Grp$ also has a coequalizer, but to define it we first need normal subgroups and quotient groups.

## Kernel and Image of a Homomorphism

The group $\{e\}$ is a zero object in the category $\Grp$. Therefore, for any groups $G,H$, the zero map $e:G \rightarrow H$ is defined as the composite $G\rightarrow\{e\}\rightarrow H$. 

The injectivity of a group homomorphism $f$ can be characterized as follows.

::: Proposition 3
A homomorphism $f:G\rightarrow G'$ is injective if and only if $f^{-1}(e')=\{e\}$.
:::
::: Proof
If $f$ is injective, then clearly $f^{-1}(e')=\{e\}$.

Conversely, assume that $f^{-1}(e')=\{e\}$. If $f(x)=f(y)$ for $x,y\in G$, then

$$e'=f(x)f(y)^{-1}=f(xy^{-1})$$

so $xy^{-1}=e$ by assumption, and hence $x=y$.
:::

For any homomorphism $f:G\rightarrow G'$, the set $f^{-1}(e')$ above shows how far $f$ is from being injective. We give this set a name.

::: Definition 4
The *kernel* of a homomorphism $f:G\rightarrow G'$ is defined as the set $f^{-1}(e')$, and is denoted $\ker f$.
:::

In fact, $f^{-1}(e')$ is not merely a set but a subgroup of $G$.

::: Proposition 5
For any homomorphism $f:G\rightarrow G'$, $\ker f$ is a subgroup of $G$.
:::
::: Proof
By definition, $\ker f=\Eq(f,e)$.
:::

We have also seen that for any magma homomorphism $f:A\rightarrow A'$, the image $\im f$ is a submagma of $A'$. (See the calculation before [§Algebraic Structures, ⁋Definition 8](/en/math/algebraic_structures/algebraic_structures#def8){: data-lid="2uxb0" }.) However, a submagma of a group need not be a subgroup in general, so the following proposition requires a separate proof. 

::: Proposition 6
For any homomorphism $f:G\rightarrow G'$, $\im f$ is a subgroup of $G'$.
:::
::: Proof
We already know that $\im f$ is a submagma of $G'$, so by [§Semigroups, Monoids, and Groups, ⁋Proposition 15](/en/math/algebraic_structures/groups#prop15){: data-lid="akd5c" } it suffices to show that $\im f$ is closed under taking inverses. Let $y\in\im f$, and choose $x\in G$ such that $f(x)=y$. Then

$$f(x^{-1})=f(x)^{-1}=y^{-1}$$

so $y^{-1}\in\im f$.
:::


---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
