---
title: "Galois Extensions"
description: "We study the definition and properties of Galois extensions and their Galois groups, and define conjugacy of algebraic extensions. We also give several equivalent conditions for quasi-Galois extensions and characterize Galois extensions using minimal polynomials."
excerpt: "Galois extensions as extensions that are both normal and separable, and their Galois groups"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/galois_extension
sidebar: 
    nav: "field_theory-en"

date: 2025-05-29
weight: 8
translated_at: 2026-06-11T06:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-08T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We are now ready to define Galois extensions, but we first prove the following proposition. 


::: Proposition 1
Consider an algebraic extension $\mathbb{L}/\mathbb{K}$ and an injective $\mathbb{K}$-homomorphism $u:\mathbb{L}\rightarrow \overline{\mathbb{K}}$. 

1. If $u(\mathbb{L})\subseteq \mathbb{L}$, then $u$ is a $\mathbb{K}$-automorphism of $\mathbb{L}$. 
2. There exists a $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$ extending $u$. 
:::
::: Proof
1. Let $x\in \mathbb{L}$ be arbitrary, with minimal polynomial $f$, and let $\Phi$ be the set of roots of $f$ in $\mathbb{L}$. Then $\Phi$ is finite. Moreover, if $\alpha\in\Phi$, then

    $$0=u(0)=u(f(\alpha))=f(u(\alpha))$$
    
    so $u(\Phi)\subseteq\Phi$. Since $u$ is not the zero map, it is injective ([§Fields, ⁋Proposition 2](/en/math/field_theory/fields#prop2){: data-lid="swwn3" }), and therefore it restricts to a bijection from $\Phi$ to $\Phi$. Thus $x\in\Phi=u(\Phi)\subseteq u(\mathbb{L})$, and hence $u(\mathbb{L})=\mathbb{L}$.

2. Since $\overline{\mathbb{K}}$ is an algebraic closure of both $u(\mathbb{L})$ and $\mathbb{L}$, the universal property in [§Algebraic Closure, ⁋Theorem 5](/en/math/field_theory/algebraically_closed_extensions#thm5){: data-lid="gn9n1" } gives a $\mathbb{K}$-endomorphism $w$ of $\overline{\mathbb{K}}$ extending $u$. Since $w$ is injective, $w(\overline{\mathbb{K}})$ is isomorphic to $\overline{\mathbb{K}}$ and hence algebraically closed. Moreover, since $\overline{\mathbb{K}}/\mathbb{K}$ is algebraic, $\overline{\mathbb{K}}$ is an algebraic extension of $w(\overline{\mathbb{K}})$. By the fourth condition of [§Algebraic Closure, ⁋Proposition 1](/en/math/field_theory/algebraically_closed_extensions#prop1){: data-lid="69vuw" }, we therefore have $w(\overline{\mathbb{K}})=\overline{\mathbb{K}}$, that is, $w$ is an automorphism. 
:::

Our goal is to study all algebraic extensions of a fixed field $\mathbb{K}$, or more precisely, their equivalence classes.  

::: Definition 2
Let $\overline{\mathbb{K}}$ be an algebraic closure of a field $\mathbb{K}$. Two algebraic extensions $\mathbb{L}$, $\mathbb{M}$ in $\overline{\mathbb{K}}$ are said to be *conjugate* if there exists a $\mathbb{K}$-automorphism $u:\overline{\mathbb{K}}\rightarrow \overline{\mathbb{K}}$ such that $u(\mathbb{L})=\mathbb{M}$. Two elements $x,y\in\overline{\mathbb{K}}$ are *conjugate* if there exists a $\mathbb{K}$-automorphism $u: \overline{\mathbb{K}}\rightarrow \overline{\mathbb{K}}$ such that $u(x)=y$. 
:::

By [Proposition 1](#prop1){: data-lid="a8sf9" }, $\mathbb{K}$-isomorphic extensions $\mathbb{M}$ and $\mathbb{L}$ are conjugate, and by definition conjugate extensions are isomorphic. Moreover, the following holds.

::: Proposition 3
Fix two elements $x,y$ of $\overline{\mathbb{K}}$. The following are all equivalent. 

1. $x,y$ are conjugate elements. 
2. There exists a $\mathbb{K}$-isomorphism $v: \mathbb{K}(x) \rightarrow \mathbb{K}(y)$ satisfying $v(x)=y$. 
3. $x$ and $y$ have the same minimal polynomial. 
:::
::: Proof
First assume the first condition, and choose a $\mathbb{K}$-automorphism $u$ of $\overline{\mathbb{K}}$ such that $u(x)=y$. If $f$ is the minimal polynomial of $x$, then 

$$f(y)=f(u(x))=u(f(x))=u(0)=0$$

so the minimal polynomial of $y$ divides $f$. By the same argument, the minimal polynomial of $x$ divides that of $y$, and therefore the two are equal. 

Next, if $x,y$ have the same minimal polynomial $f$, then by the first isomorphism theorem 

$$\mathbb{K}(x)\cong \mathbb{K}[\x]/(f)\cong \mathbb{K}(y)$$

The two isomorphisms out of $\mathbb{K}[\x]/(f)$ send the class of $\x$ to $x$ and $y$ respectively, so composing them gives a $\mathbb{K}$-isomorphism $\mathbb{K}(x)\rightarrow \mathbb{K}(y)$ sending $x$ to $y$. Thus the third condition implies the second. Finally, assume the second condition. By [Proposition 1](#prop1){: data-lid="gtjwc" } there exists a $\mathbb{K}$-isomorphism $u:\overline{\mathbb{K}}\rightarrow\overline{\mathbb{K}}$ extending $v$, and therefore $x$, $y$ are conjugate. 
:::

It follows that if $x\in \overline{\mathbb{K}}$ is an algebraic element of degree $n$, then every conjugate of $x$ is a root of its minimal polynomial, and hence $x$ has at most $n$ conjugates. Moreover, $x$ has *fewer* than $n$ conjugates precisely when its minimal polynomial is not separable. Now let $\Aut_\mathbb{K}(\overline{\mathbb{K}})$ denote the group of $\mathbb{K}$-automorphisms of $\overline{\mathbb{K}}$, and let $\Aut_\mathbb{K}\overline{\mathbb{K}}$ act on $\overline{\mathbb{K}}$ in the natural way. Then the set $\overline{\mathbb{K}}^{\Aut_{\mathbb{K}}(\overline{\mathbb{K}})}$ of elements fixed by this action is exactly $\mathbb{K}^{p^{-\infty}}$, where $p$ is the characteristic exponent of $\mathbb{K}$. In particular, when $\ch(\mathbb{K})=0$, this set is $\mathbb{K}$ itself. Indeed, an element $x\in\overline{\mathbb{K}}$ is fixed by every $\mathbb{K}$-automorphism if and only if its only conjugate is itself, that is, its minimal polynomial $f$ has a unique root in $\overline{\mathbb{K}}$. This in turn is equivalent to $f=(\x-x)^{p^e}=\x^{p^e}-x^{p^e}$ for some $e\geq 0$, that is, to $x$ being $p$-radical over $\mathbb{K}$. ([§Purely Inseparable Extensions, ⁋Lemma 3](/en/math/field_theory/purely_inseparable_extensions#lem3){: data-lid="4a13s" } and [§Purely Inseparable Extensions, ⁋Proposition 2](/en/math/field_theory/purely_inseparable_extensions#prop2){: data-lid="wpkaf" }) 

## Galois Extensions

::: Definition 4
A field extension $\mathbb{L}/\mathbb{K}$ is called a *quasi-Galois extension* or *normal extension* if $\mathbb{L}/\mathbb{K}$ is algebraic and every irreducible polynomial $f\in \mathbb{K}[\x]$ having a root in $\mathbb{L}$ splits into a product of linear factors in $\mathbb{L}[\x]$. 
:::

A *splitting field* of a family $(f_i)$ of non-constant polynomials in $\mathbb{K}[\x]$ is an extension of $\mathbb{K}$ in which every $f_i$ splits into a product of linear factors and which is generated by the roots of the $f_i$. A quasi-Galois extension is then essentially just another name for a splitting field.

::: Proposition 5
For an algebraic extension $\mathbb{L}/\mathbb{K}$, the following are all equivalent.

1. $\mathbb{L}/\mathbb{K}$ is quasi-Galois.
2. For every $x\in \mathbb{L}$, all the conjugates of $x$ (in $\overline{\mathbb{K}}$) belong to $\mathbb{L}$.
3. Every $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$ sends $\mathbb{L}$ to $\mathbb{L}$.
4. Every $\mathbb{K}$-homomorphism from $\mathbb{L}$ to $\overline{\mathbb{K}}$ has image in $\mathbb{L}$.
5. $\mathbb{L}$ is the splitting field of some family of non-constant polynomials $(f_i\in \mathbb{K}[\x])$.
:::
::: Proof
The equivalence of the third and fourth conditions follows from [Proposition 1](#prop1){: data-lid="4yhl5" }. A quasi-Galois extension can be viewed as the splitting field of the minimal polynomials of its elements, so the first condition implies the last. If the last condition holds, then by the argument of [Proposition 1](#prop1){: data-lid="t8ojs" }, every $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$ sends roots of $f_i$ to roots of $f_i$, and hence sends $\mathbb{L}$ to $\mathbb{L}$, so the third condition holds. If the third condition holds, then the conjugates of $x\in \mathbb{L}$, being the images of $x$ under $\mathbb{K}$-automorphisms of $\overline{\mathbb{K}}$, all belong to $\mathbb{L}$, and the second condition holds. We therefore have

$$(1)\implies (5)\implies (3)\iff (4)\implies (2)$$

and it remains to show $(2)\implies (1)$. Let $f\in \mathbb{K}[\x]$ be a (monic) irreducible polynomial having a root in $\mathbb{L}$. Since $\overline{\mathbb{K}}$ is algebraically closed, $f$ factors over $\overline{\mathbb{K}}$ as

$$f(\x)=\prod_{i=1}^d (\x- a_i), \qquad a_i\in \overline{\mathbb{K}}$$

The $a_i$ are conjugate to one another, so by assumption they all belong to $\mathbb{L}$. That is, $f$ splits into a product of linear factors in $\mathbb{L}[\x]$.
:::

This has the following consequences.

::: Corollary 6
The following hold. 

1. An algebraic extension $\mathbb{L}/\mathbb{K}$ is quasi-Galois if and only if the only conjugate of $\mathbb{L}$ is itself. 
2. For algebraic extensions $\mathbb{K}\subseteq \mathbb{L}\subseteq \mathbb{M}$, if $\mathbb{M}/\mathbb{K}$ is quasi-Galois, then so is $\mathbb{M}/\mathbb{L}$. 
3. Let $\mathbb{M}/\mathbb{K}$ be a quasi-Galois extension and $\mathbb{L}/\mathbb{K}$ a subextension. Then every $\mathbb{K}$-homomorphism $u: \mathbb{L}\rightarrow \overline{\mathbb{K}}$ satisfies $u(\mathbb{L})\subseteq \mathbb{M}$, and there exists a $\mathbb{K}$-automorphism $v$ of $\mathbb{M}$ extending it. 
4. For a field extension $\mathbb{K}'/\mathbb{K}$ and a quasi-Galois extension $\mathbb{L}/\mathbb{K}$ lying in a common extension, the compositum $\mathbb{K}'(\mathbb{L})$ is quasi-Galois over $\mathbb{K}'$. 
:::
::: Proof
1. By [Proposition 5](#prop5){: data-lid="kipxl" }, $\mathbb{L}/\mathbb{K}$ is quasi-Galois if and only if every $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$ sends $\mathbb{L}$ to $\mathbb{L}$. 
2. Suppose that $\mathbb{M}/\mathbb{K}$ is quasi-Galois. Since $\overline{\mathbb{K}}$ is also an algebraic closure of $\mathbb{L}$, by [Proposition 5](#prop5){: data-lid="sc1wv" } it suffices to show that $u(\mathbb{M})=\mathbb{M}$ for every $\mathbb{L}$-automorphism $u: \overline{\mathbb{K}}\rightarrow\overline{\mathbb{K}}$. But an $\mathbb{L}$-automorphism $u$ is automatically a $\mathbb{K}$-automorphism, and $\mathbb{M}$ is a quasi-Galois extension of $\mathbb{K}$, so $u$ satisfies the desired condition. 
3. By [Proposition 1](#prop1){: data-lid="58z28" }, there exists a $\mathbb{K}$-automorphism $v:\overline{\mathbb{K}}\rightarrow\overline{\mathbb{K}}$ extending $u$. Since $\mathbb{M}$ is quasi-Galois, $v(\mathbb{M})=\mathbb{M}$, and the restriction of $v$ to $\mathbb{M}$ gives the desired claim. 
4. By [Proposition 5](#prop5){: data-lid="204xd" }, $\mathbb{L}$ is the splitting field of some polynomials $f_i\in \mathbb{K}[\x]$. Then $\mathbb{K}'(\mathbb{L})$ is the splitting field of the same polynomials viewed as elements of $\mathbb{K}'[\x]$, so by [Proposition 5](#prop5){: data-lid="4ysfx" } again, it is quasi-Galois over $\mathbb{K}'$. 
:::

As the proof of this corollary shows, the most important property characterizing a quasi-Galois extension $\mathbb{L}/\mathbb{K}$ is that every $\mathbb{K}$-automorphism sends $\mathbb{L}$ to $\mathbb{L}$. The next proposition is also immediate from this fact.

::: Proposition 7
Let $\mathbb{L}_i$ be quasi-Galois extensions of $\mathbb{K}$ in an algebraic closure $\overline{\mathbb{K}}$. Then both $\bigcap \mathbb{L}_i$ and $\mathbb{K}(\bigcup \mathbb{L}_i)$ are also quasi-Galois.
:::
::: Proof
Both are subextensions of $\overline{\mathbb{K}}$ and hence algebraic, so we only need to verify the third condition of [Proposition 5](#prop5){: data-lid="9i14v" }. Let $u$ be an arbitrary $\mathbb{K}$-automorphism of $\overline{\mathbb{K}}$. Since each $\mathbb{L}_i$ is quasi-Galois, by [Proposition 5](#prop5){: data-lid="z76jn" } again we have $u(\mathbb{L}_i)=\mathbb{L}_i$.

First, since $u$ is bijective, we have

$$u\left(\bigcap_i\mathbb{L}_i\right)=\bigcap_iu(\mathbb{L}_i)=\bigcap_i\mathbb{L}_i$$

On the other hand, since $u$ is a field automorphism fixing $\mathbb{K}$, we have $u(\mathbb{K}(S))=\mathbb{K}(u(S))$ for any subset $S\subseteq\overline{\mathbb{K}}$. Applying this to $S=\bigcup_i\mathbb{L}_i$ gives

$$u\left(\mathbb{K}\left(\bigcup_i\mathbb{L}_i\right)\right)=\mathbb{K}\left(\bigcup_iu(\mathbb{L}_i)\right)=\mathbb{K}\left(\bigcup_i\mathbb{L}_i\right)$$

so we obtain the desired result.
:::

In particular, for any set $S$ of elements of $\overline{\mathbb{K}}$, there is a smallest quasi-Galois extension containing it. By definition, this is the extension of $\mathbb{K}$ generated by all the conjugates of the elements of $S$. We call it the quasi-Galois extension generated by $S$.

In the definition of a quasi-Galois extension in [Definition 4](#def4){: data-lid="0v1we" }, we required the irreducible polynomial $f$ to split into a product of linear factors, but these factors did not need to be distinct. Galois extensions are obtained by adding a separability condition.

::: Theorem 8
Let $\mathbb{L}/\mathbb{K}$ be an algebraic extension, and let $\Gamma$ be the group of $\mathbb{K}$-automorphisms of $\mathbb{L}$. The following are all equivalent. 

1. Every $\Gamma$-invariant element of $\mathbb{L}$ belongs to $\mathbb{K}$. 
2. $\mathbb{L}$ is a separable quasi-Galois extension of $\mathbb{K}$. 
3. For every $x\in \mathbb{L}$, the minimal polynomial $f\in \mathbb{K}[\x]$ of $x$ splits into a product of distinct linear factors in $\mathbb{L}[\x]$. 
:::
::: Proof
The equivalence of the second and third conditions follows from [Definition 4](#def4){: data-lid="teezh" } and [§Separable Extensions, ⁋Proposition 12](/en/math/field_theory/separable_extensions#prop12){: data-lid="tn7xi" }. If $\mathbb{L}/\mathbb{K}$ is quasi-Galois, then the minimal polynomial $f$ of $x\in \mathbb{L}$ splits into a product of linear factors in $\mathbb{L}[\x]$; if $\mathbb{L}/\mathbb{K}$ is also separable, then $f$ is separable by the first result of the same proposition, so these linear factors are distinct. Conversely, suppose that the third condition holds. An irreducible polynomial having a root in $\mathbb{L}$ is a scalar multiple of the minimal polynomial of that root, so it splits in $\mathbb{L}[\x]$. Moreover, every element of $\mathbb{L}$ is separable, so $\mathbb{L}/\mathbb{K}$ is separable by the second result of the same proposition. It remains to show that these two conditions are equivalent to the first. 

First assume the first condition. We must show that for every $x\in \mathbb{L}$, the minimal polynomial $f\in \mathbb{K}[\x]$ of $x$ splits into a product of distinct linear factors in $\mathbb{L}[\x]$. Let $S$ be the set of all roots of $f$ in $\mathbb{L}$, and define a new polynomial 

$$g(\x)=\prod_{a\in S}(\x-a)$$

Then $g$ is an element of $\mathbb{L}[\x]$, and for any $\sigma\in\Gamma$ we have 

$$(\sigma\cdot g)(\x)=\prod_{a\in S}(\x-\sigma(a))=\prod_{a\in S}(\x-a)$$

Thus the coefficients of $g$ are invariant under $\sigma$, and the first condition gives $g\in\mathbb{K}[\x]$. Since $g(x)=0$, $f$ divides $g$ by [§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="5zras" }. On the other hand, $S$ consists of some of the roots of $f$, so the degree of $g$ does not exceed that of $f$, and therefore the monic polynomials $f$ and $g$ are equal. That is, the third condition holds. 

Conversely, assume the third condition. To prove the first, we must show that if $x\in\mathbb{L}$ does not belong to $\mathbb{K}$, then some $\sigma\in\Gamma$ sends $x$ to a different element. Let $f$ be the minimal polynomial of $x$. Since $x\not\in\mathbb{K}$, $f$ has degree at least 2, and by assumption it splits as 

$$f(\x)=\prod_{a\in R}(\x-a), \qquad \text{$R$ the set of conjugates of $x$ in $\overline{\mathbb{K}}$}$$

Hence there exists a $\mathbb{K}$-automorphism $u$ of $\overline{\mathbb{K}}$ sending $x$ to some $a\in R$ different from $x$. Since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, $u$ gives a $\mathbb{K}$-automorphism of $\mathbb{L}$ by [Proposition 5](#prop5){: data-lid="d9ops" }, and we obtain the desired result.
:::

We can now make the following definition.

::: Definition 9
An algebraic extension $\mathbb{L}/\mathbb{K}$ is said to be *Galois* if it satisfies the conditions of [Theorem 8](#thm8){: data-lid="lmkjf" }. 
:::

From [Proposition 7](#prop7){: data-lid="zi8sx" } and the results on separable extensions, we obtain the following two propositions.

::: Proposition 10
Let $(\mathbb{L}_i)$ be a non-empty family of Galois extensions of $\mathbb{K}$ in an algebraic closure $\overline{\mathbb{K}}$. Then both $\bigcap \mathbb{L}_i$ and $\mathbb{K}(\bigcup \mathbb{L}_i)$ are also Galois. 
:::
::: Proof
By the second condition of [Theorem 8](#thm8){: data-lid="j455g" }, a Galois extension is the same as a separable quasi-Galois extension. We saw in [Proposition 7](#prop7){: data-lid="m1370" } that both extensions are quasi-Galois, so it suffices to check that they are separable.

First, $\bigcap_i\mathbb{L}_i$ is a subextension of a separable extension $\mathbb{L}_{i_0}/\mathbb{K}$, so it is separable. ([§Separable Extensions, ⁋Proposition 15](/en/math/field_theory/separable_extensions#prop15){: data-lid="6euhy" }) On the other hand, each element of $\bigcup_i\mathbb{L}_i$ belongs to a separable extension and is therefore separable over $\mathbb{K}$ (the first result of [§Separable Extensions, ⁋Proposition 12](/en/math/field_theory/separable_extensions#prop12){: data-lid="vb0b2" }). Thus $\mathbb{K}(\bigcup_i\mathbb{L}_i)$ is generated by separable elements, and it is separable by the second result of the same proposition.
:::

::: Proposition 11
Let $\mathbb{L}/\mathbb{K}$ be a Galois extension and $\mathbb{M}/\mathbb{K}$ a finite degree subextension. Then there exists a subextension $\mathbb{N}/\mathbb{K}$ of $\mathbb{L}/\mathbb{K}$ that contains $\mathbb{M}$ and is Galois of finite degree.
:::
::: Proof
Since $\mathbb{M}/\mathbb{K}$ has finite degree, we can write $\mathbb{M}=\mathbb{K}(x_1,\ldots,x_n)$. Let $S$ be the set of all conjugates of $x_1,\ldots,x_n$ (in $\overline{\mathbb{K}}$). Each $x_i$ is algebraic, so it has only finitely many conjugates ([Proposition 3](#prop3){: data-lid="nq39i" }), and since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, they all belong to $\mathbb{L}$ by the second condition of [Proposition 5](#prop5){: data-lid="od971" }. Thus $S$ is a finite subset of $\mathbb{L}$, and $\mathbb{N}=\mathbb{K}(S)$, being generated by finitely many algebraic elements, is a finite degree subextension containing $\mathbb{M}$.

We now show that $\mathbb{N}/\mathbb{K}$ is Galois. Every $\mathbb{K}$-automorphism $u$ of $\overline{\mathbb{K}}$ sends conjugates to conjugates, so $u(S)=S$. Therefore $u(\mathbb{N})=\mathbb{K}(u(S))=\mathbb{N}$, and $\mathbb{N}/\mathbb{K}$ is quasi-Galois by [Proposition 5](#prop5){: data-lid="0zuhg" }. Moreover, $\mathbb{N}$ is separable because it is a subextension of the separable extension $\mathbb{L}/\mathbb{K}$ ([§Separable Extensions, ⁋Proposition 15](/en/math/field_theory/separable_extensions#prop15){: data-lid="xr9mi" }), and hence it is Galois by the second condition of [Theorem 8](#thm8){: data-lid="0b681" }.
:::

## Galois Group

As we have already seen, the $\mathbb{K}$-automorphisms of $\mathbb{L}$ play an important role in the study of a Galois extension $\mathbb{L}/\mathbb{K}$.

::: Definition 12
For a Galois extension $\mathbb{L}/\mathbb{K}$, the group of $\mathbb{K}$-automorphisms of $\mathbb{L}$ is called the *Galois group* and is denoted by $\Gal(\mathbb{L}/\mathbb{K})$.
:::

In particular, fix a field $\mathbb{K}$ and an algebraic closure $\overline{\mathbb{K}}$. Let $f$ be a separable polynomial in $\mathbb{K}[\x]$ and $A$ the set of its roots. Then $\mathbb{L}=\mathbb{K}(A)$ is the splitting field of $f$, and is thus quasi-Galois by [Proposition 5](#prop5){: data-lid="fsmgn" }. Moreover, the minimal polynomial of each element of $A$ divides $f$ and hence has distinct roots ([§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="iyncw" }), so $\mathbb{L}$ is separable by the second result of [§Separable Extensions, ⁋Proposition 12](/en/math/field_theory/separable_extensions#prop12){: data-lid="hpe3j" }. That is, $\mathbb{L}$ is a Galois extension of $\mathbb{K}$. Since $\mathbb{L}$ is generated by $A$, every $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$ is completely determined by its values on $A$, and this induces an injective group homomorphism 

$$\Gal(\mathbb{L}/\mathbb{K})\rightarrow S_A$$

In general, this homomorphism need not be surjective. First, two elements $x,y$ of $A$ may fail to be conjugate, which by [Proposition 3](#prop3){: data-lid="h15xq" } means that they have different minimal polynomials. Since $x,y$ are roots of $f$, their minimal polynomials both divide $f$ by [§Algebraic Extensions, ⁋Theorem 15](/en/math/field_theory/algebraic_extensions#thm15){: data-lid="w6apq" }, so $x$ and $y$ fail to be conjugate exactly when they are roots of different irreducible factors of $f$. Thus if $A_1,\ldots,A_r$ are the sets of roots of the irreducible factors of $f$, then these are precisely the orbits of $\Gal(\mathbb{L}/\mathbb{K})$ on $A$, and the image of the above homomorphism is contained in the subgroup $S_{A_1}\times\cdots\times S_{A_r}$.

This inclusion is not an equality in general either: even when $f$ is irreducible, the image need not be all of $S_A$. For instance, $f=\x^3-3\x+1\in \mathbb{Q}[\x]$ has no rational roots and is therefore irreducible, so its three roots are conjugate to one another. For a root $\alpha$ of $f$, however, a computation using $\alpha^3=3\alpha-1$ shows that $\alpha^2-2$ is also a root of $f$, and since the three roots sum to $0$, the remaining one also belongs to $\mathbb{Q}(\alpha)$. That is, $\mathbb{L}=\mathbb{Q}(\alpha)$ is already the splitting field of $f$. Since every $\sigma\in\Gal(\mathbb{L}/\mathbb{Q})$ is determined by $\sigma(\alpha)$, the group $\Gal(\mathbb{L}/\mathbb{Q})$ has at most three elements, and its image cannot be all of $S_A$, which has six.

Now let $\mathbb{L}/\mathbb{K}$ be a Galois extension, and let $\mathbb{M}/\mathbb{K}$ be another Galois extension that is a subextension of $\mathbb{L}$. From [Proposition 1](#prop1){: data-lid="wsb8k" } we obtain the following result.

::: Proposition 13
In the above situation, the restriction homomorphism

$$\Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{M}/\mathbb{K});\qquad \sigma\mapsto \sigma\vert_\mathbb{M}$$

is surjective.
:::
::: Proof
We first verify that this map is well defined. For any $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$, [Proposition 1](#prop1){: data-lid="akrwl" } gives a $\mathbb{K}$-automorphism $v$ of $\overline{\mathbb{K}}$ extending $\sigma$. Since $\mathbb{M}/\mathbb{K}$ is quasi-Galois, we have $v(\mathbb{M})=\mathbb{M}$ by [Proposition 5](#prop5){: data-lid="8ndjx" }, and therefore $\sigma\vert_\mathbb{M}=v\vert_\mathbb{M}$ is a $\mathbb{K}$-automorphism of $\mathbb{M}$, that is, an element of $\Gal(\mathbb{M}/\mathbb{K})$.

To show surjectivity, let $\tau\in\Gal(\mathbb{M}/\mathbb{K})$ be arbitrary. Regarding $\tau$ as a $\mathbb{K}$-homomorphism from $\mathbb{M}$ to $\overline{\mathbb{K}}$ and applying [Proposition 1](#prop1){: data-lid="teanw" } again, we obtain a $\mathbb{K}$-automorphism $u$ of $\overline{\mathbb{K}}$ extending $\tau$. Since $\mathbb{L}/\mathbb{K}$ is quasi-Galois, $u(\mathbb{L})=\mathbb{L}$, and $\sigma=u\vert_\mathbb{L}$ is an element of $\Gal(\mathbb{L}/\mathbb{K})$ with $\sigma\vert_\mathbb{M}=u\vert_\mathbb{M}=\tau$.
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
