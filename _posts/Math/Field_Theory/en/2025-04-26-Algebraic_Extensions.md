---
title: "Algebraic Extensions"
description: "We define field extensions, algebraic extensions, and the degree of an extension. Extensions and subextensions are introduced via injective maps between fields, and field extensions are also viewed as associative algebras."
excerpt: "Algebraic extensions of fields and their degree"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/algebraic_extensions
sidebar: 
    nav: "field_theory-en"

date: 2025-04-26
weight: 2
translated_at: 2026-05-31T04:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-07T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Field Extensions

By [§Fields, ⁋Proposition 2](/en/math/field_theory/fields#prop2){: data-lid="ysg0g" }, a morphism between fields is either injective or the zero map. In this post we study the former case. 

We call an injective field morphism a *field extension*. For a fixed field $\mathbb{K}\in\Field$, the under category of $\mathbb{K}$ is then the category of extensions of $\mathbb{K}$. 

We often write a field extension $\mathbb{K}\rightarrow \mathbb{L}$ as $\mathbb{L}/\mathbb{K}$, although this differs slightly from the notation of [\[Category Theory\] §Category, ⁋Example 13](/en/math/category_theory/categories#ex13){: data-lid="1xd6q" }. Given a field extension $\mathbb{L}/\mathbb{K}$, we can identify $\mathbb{K}$ with a subfield of $\mathbb{L}$ via the injective map $\mathbb{K}\hookrightarrow\mathbb{L}$. However, if $\mathbb{L}=\mathbb{K}$ and $\mathbb{K}\hookrightarrow\mathbb{L}=\mathbb{K}$ is an endomorphism, this identification may cause confusion, so in this case we do not identify $\mathbb{K}$ with a subfield of $\mathbb{L}$.  

By definition, a morphism between two extensions $\mathbb{K} \rightarrow \mathbb{L}_1$ and $\mathbb{K} \rightarrow \mathbb{L}_2$ is a commutative diagram

{% diagram Math/Field_Theory/Algebraic_Extensions-1.svg width="10.50em" alt="morphism_of_field_extensions" %}

Since $\mathbb{L}_1$ and $\mathbb{L}_2$ are both fields, the morphism $\mathbb{L}_1 \rightarrow \mathbb{L}_2$ must be injective. In this case, subject to the caution above, we call $\mathbb{L}_1$ a *subextension* of $\mathbb{L}_2$. 

Thus any field extension $\mathbb{L}/\mathbb{K}$ can be regarded as an associative unital $\mathbb{K}$-algebra (which is itself a field). 

::: remark Remark {#rmk}
We consider $\mathbb{K}$-algebras and homomorphisms between them in order to treat situations like the one above, so from now on the category $\Alg{\mathbb{K}}$ will always be the category of unital associative $\mathbb{K}$-algebras. That is, a $\mathbb{K}$-algebra will always mean a unital associative $\mathbb{K}$-algebra, and a $\mathbb{K}$-algebra homomorphism will always mean a unital $\mathbb{K}$-algebra homomorphism. 
:::

Every $\mathbb{K}$-algebra is also a $\mathbb{K}$-module, so its dimension is well-defined. ([\[Multilinear Algebra\] §Bases, ⁋Proposition 6](/en/math/multilinear_algebra/basis_of_free_modules#prop6){: data-lid="4yolo" })

::: Definition 1
For any $\mathbb{K}$-algebra $A$, we call $\dim_{\mathbb{K}}A$ the *degree* of $A$ and denote it by $[A:\mathbb{K}]$. 
:::

The following is obvious from the definition. 

::: Proposition 2
For a field extension $\mathbb{L}_2/\mathbb{L}_1/\mathbb{K}$, we have $[\mathbb{L}_2:\mathbb{K}]=[\mathbb{L}_2:\mathbb{L}_1][\mathbb{L}_1:\mathbb{K}]$. 
:::

More generally, for a field $\mathbb{K}$ and any $\mathbb{K}$-algebra $E$, we can define $[E:\mathbb{K}]$ as $\dim_\mathbb{K}E$. The following proposition is then simple linear algebra.

::: Proposition 3
Let $E$ be a $\mathbb{K}$-algebra of finite degree. If $x\in E$ is a non-zerodivisor of $E$, then $x$ is an invertible element of $E$. 
:::
::: Proof
By assumption, $E$ is a finite-dimensional $\mathbb{K}$-algebra, and since $x$ is a non-zerodivisor of $E$, the function

$$E \rightarrow E;\qquad y\mapsto xy$$

is injective. Since $E$ is finite-dimensional, this linear map is injective if and only if it is surjective, and therefore $xy=1$ for some $y\in E$. Define $L_x, L_y$ by $z\mapsto xz$ and $z\mapsto yz$ respectively. Then $L_x$ is bijective and $L_x\circ L_y=\id$, so $L_y=L_x^{-1}$. Evaluating $L_y\circ L_x=\id$ at $z=1$ now gives $yx=1$, which proves the claim. 
:::

In particular, if a finite-dimensional $\mathbb{K}$-algebra $E$ is an integral domain, then $E$ is necessarily a field. 

For any ring $A$, we denoted by $A[\x]$ the polynomial ring in the variable $\x$ with coefficients in $A$, which can be thought of as the smallest algebra containing $A$ and the variable $\x$. To adjoin an element $\x$ to a field $\mathbb{K}$ in a similar way, we must also adjoin inverses.

::: Definition 4
For a field extension $\mathbb{L}/\mathbb{K}$ and a subset $A\subseteq \mathbb{L}$, we denote by $\mathbb{K}(A)$ the smallest subextension of $\mathbb{L}$ containing $A$.
:::

In this definition, $\mathbb{L}$ is needed only to define $A$, and $\mathbb{K}(A)$ will be the same field up to isomorphism whatever $\mathbb{L}$ actually is. For this reason, we often fix a (very large) field extension $\Omega$ of $\mathbb{K}$ (without worrying about what $\Omega$ is) and consider subsets $M,N$ of this extension.

::: Proposition 5
For two subsets $M,N$ of a suitable extension of $\mathbb{K}$, the equality

$$\mathbb{K}(M \cup N) = \mathbb{K}(M)(N) = \mathbb{K}(N)(M)$$

holds.
:::

This is almost immediate from the minimality in the definition.

To obtain the field $\mathbb{K}(A)$ of [Definition 4](#def4){: data-lid="7v7xb" }, one can fix an extension $\mathbb{L}$ of $\mathbb{K}$ and take the intersection of all subextensions of $\mathbb{L}$ containing $A$. Moreover, since we have shown that the only morphisms in the category of extensions of $\mathbb{K}$ are extensions, the following holds.

::: Proposition 6
Let $\mathcal{F}$ be a set of subfields of a field $E$. Then $\mathcal{F}$ is a directed set under the inclusion relation $\subseteq$. In particular, the union $L$ of the fields belonging to $\mathcal{F}$ is a field.
:::

If $\mathbb{L}=\mathbb{K}(A)$ for some finite set $A$, we call the extension $\mathbb{L}/\mathbb{K}$ a *finite extension*. In particular, a finite degree field extension is a finite extension, because a basis of $\mathbb{L}$ as a $\mathbb{K}$-vector space generates $\mathbb{L}$ as a field.

Now let $\mathbb{L}_1/\mathbb{K}$, $\mathbb{L}_2/\mathbb{K}$ be two extensions of $\mathbb{K}$. We can then consider the smallest extension containing both $\mathbb{L}_1$ and $\mathbb{L}_2$.

::: Definition 7
Let $\mathbb{L}_1/\mathbb{K}$, $\mathbb{L}_2/\mathbb{K}$ be two $\mathbb{K}$-extensions. A $\mathbb{K}$-extension $\mathbb{K} \rightarrow \mathbb{M}$ is called their *composite* if there exist $\mathbb{K}$-algebra homomorphisms $u_1:\mathbb{L}_1 \rightarrow \mathbb{M}$ and $u_2:\mathbb{L}_2 \rightarrow \mathbb{M}$ making the diagram

{% diagram Math/Field_Theory/Algebraic_Extensions-2.svg width="10.68em" alt="composite_field" %}

commute, and $\mathbb{M}=\mathbb{K}(u_1(\mathbb{L}_1)\cup u_2(\mathbb{L}_2))$.
:::

Concretely, composites can be described as follows.

::: Proposition 8
Let $\mathbb{L}_1, \mathbb{L}_2$ be two $\mathbb{K}$-extensions.

1. For a composite field $\mathbb{M}$ of $\mathbb{L}_1, \mathbb{L}_2$ and extensions $u_i: \mathbb{L}_i \rightarrow \mathbb{M}$, the formula
    
    $$\mathbb{L}_1\otimes_\mathbb{K} \mathbb{L}_2 \rightarrow \mathbb{M};\qquad x_1\otimes x_2\mapsto u_1(x_1)u_2(x_2)$$

    defines a function $u_1\ast u_2: \mathbb{L}_1\otimes_\mathbb{K} \mathbb{L}_2 \rightarrow \mathbb{M}$ whose kernel $\ker (u_1\ast u_2)$ is a prime ideal.
2. Conversely, for any prime ideal $\mathfrak{p}$ of $\mathbb{L}_1\otimes_\mathbb{K} \mathbb{L}_2$, there exist a composite field $\mathbb{M}$ and extensions $u_i: \mathbb{L}_i \rightarrow \mathbb{M}$ such that $\mathfrak{p}$ is the kernel of $u_1\ast u_2$.
:::
::: Proof
1. The image $\im(u_1\ast u_2)$ of $u_1\ast u_2$ is a subring of the field $\mathbb{M}$, and hence an integral domain. The claim is now obvious from [\[Algebraic Structures\] §Field of Fractions, ⁋Proposition 9](/en/math/algebraic_structures/field_of_fractions#prop9){: data-lid="kkli6" } and [\[Algebraic Structures\] §Quotient Rings and Ring Isomorphisms, ⁋Theorem 3](/en/math/algebraic_structures/quotient_rings#thm3){: data-lid="vb5so" }.

2. Conversely, let $\mathfrak{p}$ be a prime ideal of $\mathbb{L}_1\otimes_\mathbb{K}\mathbb{L}_2$, and let $\mathbb{M}=\Frac((\mathbb{L}_1\otimes_\mathbb{K}\mathbb{L}_2)/\mathfrak{p})$ be the field of fractions of the integral domain $(\mathbb{L}_1\otimes_\mathbb{K}\mathbb{L}_2)/\mathfrak{p}$. For each $x_1\in \mathbb{L}_1$ and $x_2\in \mathbb{L}_2$, define $u_1(x_1)$ to be the image of $x_1\otimes 1$ in $\mathbb{M}$ and $u_2(x_2)$ to be the image of $1\otimes x_2$ in $\mathbb{M}$. These maps satisfy the required conditions.
:::

It is also obvious that the composite field obtained in the second part is unique up to isomorphism. Moreover, for any two $\mathbb{K}$-extensions $\mathbb{L}_1, \mathbb{L}_2$, the ring $\mathbb{L}_1\otimes_\mathbb{K} \mathbb{L}_2$ always has a prime ideal ([\[Algebraic Structures\] §Definition of a Ring, ⁋Theorem 10](/en/math/algebraic_structures/rings#thm10){: data-lid="1u585" }), so any two $\mathbb{K}$-extensions have a composite field.

## Algebraic Extensions

Fix a suitable extension $\Omega$ of $\mathbb{K}$. Unless stated otherwise, all field extensions are assumed to be subextensions of $\Omega$.

For any two $\mathbb{K}$-subalgebras $E,F$ of $\Omega$, the image $G$ of the multiplication map $\mu: E\otimes_\mathbb{K}F \rightarrow \Omega$ is the subring of $\Omega$ generated by $E\cup F$.

::: Definition 9
In the above situation, if the multiplication map $\mu: E\otimes_\mathbb{K}F \rightarrow G$ is an isomorphism, we say that $E$ and $F$ are *linearly disjoint*.
:::

It is not difficult to see that, given $\mathbb{K}$-bases $(x_i)_{i\in I}$ and $(y_j)_{j\in J}$ of $E$ and $F$, this is equivalent to $(x_iy_j)_{i\in I,j\in J}$ being linearly independent.

In particular, when $E,F$ are $\mathbb{K}$-extensions, we obtain the following proposition.

::: Proposition 10
For two $\mathbb{K}$-extensions $\mathbb{L}_1, \mathbb{L}_2$, the following hold.

1. If $\mathbb{L}_2$ has finite degree, then the subring of $\Omega$ generated by $\mathbb{L}_1 \cup \mathbb{L}_2$ is a field and coincides with $\mathbb{L}_1(\mathbb{L}_2)$. Moreover, the degree of $\mathbb{L}_1(\mathbb{L}_2)$ over $\mathbb{L}_1$ is also finite, and
    
    $$[\mathbb{L}_1(\mathbb{L}_2) : \mathbb{L}_1] \leq [\mathbb{L}_2 : \mathbb{K}]$$
    
    with equality when $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint. In this case, $\mathbb{L}_1(\mathbb{L}_2)$ is $\mathbb{L}_1$-isomorphic to $\mathbb{L}_1 \otimes_\mathbb{K} \mathbb{L}_2$.
2. Suppose in addition that $\mathbb{L}_1$ also has finite degree. Then $\mathbb{L}_1(\mathbb{L}_2) = \mathbb{K}(\mathbb{L}_1 \cup \mathbb{L}_2)$ has finite degree as well, and

    $$[\mathbb{K}(\mathbb{L}_1 \cup \mathbb{L}_2) : \mathbb{K}] \leq [\mathbb{L}_1 : \mathbb{K}][\mathbb{L}_2 : \mathbb{K}]$$

    with equality when $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint.
:::

::: Proof
1. Let $G$ be the subring of $\Omega$ generated by $\mathbb{L}_1 \cup \mathbb{L}_2$. If $(y_j)_{1 \leq j \leq n}$ is a basis of $\mathbb{L}_2$ over $\mathbb{K}$, then the $y_j$ generate $G$ as an $\mathbb{L}_1$-vector space, so $G$ is an $\mathbb{L}_1$-algebra of finite rank $\leq n$. Since $G$ is contained in the field $\Omega$, it is an integral domain, and therefore a field by [Proposition 3](#prop3){: data-lid="ocv0h" }. Consequently, $G=\mathbb{L}_1(\mathbb{L}_2)$, and
    
    $$[\mathbb{L}_1(\mathbb{L}_2) : \mathbb{L}_1] \leq [\mathbb{L}_2 : \mathbb{K}]$$

    holds.  
    Moreover, if $[\mathbb{L}_1(\mathbb{L}_2) : \mathbb{L}_1] = [\mathbb{L}_2 : \mathbb{K}]$, then the $y_j$ must be linearly independent over $\mathbb{L}_1$; that is, $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint. 
2. This is obvious from the formula
    
    $$[\mathbb{L}_1(\mathbb{L}_2) : \mathbb{K}] = [\mathbb{L}_1(\mathbb{L}_2) : \mathbb{L}_1][\mathbb{L}_1 : \mathbb{K}]$$
:::

As mentioned earlier, for two $\mathbb{K}$-extensions $\mathbb{L}_1,\mathbb{L}_2$ the ring $\mathbb{K}[\mathbb{L}_1\cup \mathbb{L}_2]$ is not a field in general. However, the formula

$$\Frac(\mathbb{K}[\mathbb{L}_1\cup\mathbb{L}_2])=\mathbb{K}(\mathbb{L}_1\cup\mathbb{L}_2)$$

holds. More generally, let $S_i\subseteq \mathbb{L}_i$ be subsets satisfying $\Frac(\mathbb{K}[S_i])=\mathbb{L}_i$. If $G$ is the ring generated by $\mathbb{K}\cup S_1\cup S_2$, we obtain an isomorphism

$$\Frac(G)\cong \mathbb{K}(\mathbb{L}_1\cup\mathbb{L}_2)$$

The following proposition extends this observation to the setting of linearly disjoint extensions. 

::: Proposition 11
Let $E_1$, $E_2$ be $\mathbb{K}$-subalgebras of $\Omega$, and let $\mathbb{L}_i=\Frac(E_i)$. Then $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint if and only if $E_1$ and $E_2$ are linearly disjoint. 
:::
::: Proof
One direction is obvious, so assume that $E_1, E_2$ are linearly disjoint. We first see that $E_1$ and $\mathbb{L}_2$ are linearly disjoint, because any $E_2$-free family in $\Omega$ is also $\mathbb{L}_2$-free. By the same argument, $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint. 
:::

Since a linear combination of a family is always a finite sum (even if the family is infinite), the following holds.

::: Proposition 12
Let $\mathbb{L}_1$, $\mathbb{L}_2$ be two extensions of a field $\mathbb{K}$. If $\mathbb{L}_1$ and $\mathbb{L}_2$ are linearly disjoint, then every subextension of $\mathbb{L}_1$ and every subextension of $\mathbb{L}_2$ are also linearly disjoint over $\mathbb{K}$. Conversely, if $\mathbb{L}_1'$ and $\mathbb{L}_2'$ are linearly disjoint for all finitely generated subextensions $\mathbb{L}_i'$ of the $\mathbb{L}_i$, then $\mathbb{L}_1$ and $\mathbb{L}_2$ are also linearly disjoint.
:::

In other words, whether two extensions are linearly disjoint can be checked on their finite subextensions.

::: Proposition 13
Let $\mathbb{L},\mathbb{M}_1,\mathbb{M}_2$ be three $\mathbb{K}$-extensions with $\mathbb{M}_1 \subseteq \mathbb{M}_2$. Then $\mathbb{L}$ and $\mathbb{M}_2$ are linearly disjoint if and only if $\mathbb{L}$ and $\mathbb{M}_1$ are linearly disjoint and, in addition, $\mathbb{L}(\mathbb{M}_1)$ and $\mathbb{M}_2$ are linearly disjoint over $\mathbb{M}_1$.
:::

::: Proof
First assume that $\mathbb{L}$ and $\mathbb{M}_2$ are linearly disjoint. Then by [Proposition 12](#prop12){: data-lid="pgho1" }, $\mathbb{L}$ and $\mathbb{M}_1$ are also linearly disjoint. Moreover, a basis of $\mathbb{L}$ over $\mathbb{K}$ is also a basis of $\mathbb{M}_1[\mathbb{L}]$ over $\mathbb{M}_1$. By assumption this basis is $\mathbb{M}_2$-free, so $\mathbb{M}_1[\mathbb{L}]$ and $\mathbb{M}_2$ are linearly disjoint over $\mathbb{M}_1$. By [Proposition 11](#prop11){: data-lid="3303o" }, $\mathbb{L}(\mathbb{M}_1) = \mathbb{M}_1(\mathbb{L})$ and $\mathbb{M}_2$ are then linearly disjoint over $\mathbb{M}_1$ as well.

We now show the converse. Let $B$ again be a basis of $\mathbb{L}$ over $\mathbb{K}$. By hypothesis $B$ is $\mathbb{M}_1$-free, so $B$ is a basis of $\mathbb{M}_1[\mathbb{L}]$ over $\mathbb{M}_1$. Again by hypothesis, $\mathbb{M}_1[\mathbb{L}]$ and $\mathbb{M}_2$ are linearly disjoint over $\mathbb{M}_1$, and the desired result follows.
:::

Consider a field $\mathbb{K}$ and a $\mathbb{K}$-algebra $E$. For any $x\in E$, exactly one of the following holds.

1. $(x^n)_{n\geq 0}$ is $\mathbb{K}$-free.
2. $1,x,\cdots, x^{n-1}$ are $\mathbb{K}$-linearly dependent for some $n$.

::: Definition 14
In the above situation, we call $x\in E$ *transcendental* in the first case and *algebraic* in the second case.

Now suppose $x\in E$ is algebraic. The smallest $n$ for which $1,x,\ldots, x^{n}$ are $\mathbb{K}$-linearly dependent is called the *degree* of $x$. Given the corresponding linear relation

$$a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0=0$$

the polynomial

$$f(\x)=\x^n+\sum_{k=0}^{n-1}\frac{a_k}{a_n}\x^k$$

is called the *minimal polynomial* of $x$.
:::

The following theorem holds, and its proof is not very difficult.

::: Theorem 15
Let $E$ be a $\mathbb{K}$-algebra and let $x\in E$ be an algebraic element of degree $n$ with minimal polynomial $f$. Then the following hold. 

1. For $g \in \mathbb{K}[\x]$, we have $g(x) = 0$ if and only if $g$ is a multiple of $f$.
2. Define $\mathbb{K}[\x] \rightarrow \mathbb{K}[x]$ by $g\mapsto g(x)$. This morphism factors through the quotient algebra $\mathbb{K}[\x]/(f)$, and the resulting map $\mathbb{K}[\x]/(f) \rightarrow \mathbb{K}[x]$ is an isomorphism. Moreover, $1, x, \dots, x^{n-1}$ form a basis of $\mathbb{K}[x]$ over $\mathbb{K}$, and therefore $[\mathbb{K}[x] : \mathbb{K}] = n$.
3. If $E$ is an integral domain, then $\mathbb{K}[x]$ is a field, and $f\in \mathbb{K}[\x]$ is the unique monic irreducible polynomial satisfying $f(x) = 0$.
4. The element $x$ is invertible in $E$ if and only if $f(0) \neq 0$, in which case $x^{-1} \in \mathbb{K}[x]$.
:::

Also, given an extension $\mathbb{K}\hookrightarrow \mathbb{L}$ and an $\mathbb{L}$-algebra $E$, if an element $x\in E$ is algebraic over $\mathbb{K}$, then $x$ is also algebraic over $\mathbb{L}$, and its degree over $\mathbb{L}$ does not exceed its degree over $\mathbb{K}$. 

::: Definition 16
A field extension $\mathbb{L}/\mathbb{K}$ in which every element is algebraic is called an *algebraic extension*. A field extension that is not algebraic is called a *transcendental extension*. 
:::

It is not difficult to see that an extension $\mathbb{L}/\mathbb{K}$ is algebraic if and only if every $\mathbb{K}$-subalgebra of $\mathbb{L}$ is a field. The following proposition is also obvious. 

::: Proposition 17
A $\mathbb{K}$-extension $\mathbb{L}$ of degree $n$ is necessarily an algebraic extension, and the degree of any element of $\mathbb{L}$ divides $n$. 
:::
::: Proof
$$[\mathbb{L}:\mathbb{K}]=[\mathbb{L}:\mathbb{K}(x)][\mathbb{K}(x):\mathbb{K}].$$
:::

Extending this inductively, we obtain the following. 

::: Theorem 18
Suppose that a finitely generated $\mathbb{K}$-extension $\mathbb{L}$ is generated by algebraic elements $a_1, \dots, a_m$. Then $\mathbb{L}/\mathbb{K}$ is a finite degree extension. Moreover, if $n_i$ denotes the degree of $a_i$ over $\mathbb{K}(a_1, \dots, a_{i-1})$ for each $i$, then the degree of $\mathbb{L}$ over $\mathbb{K}$ is $n_1 n_2 \cdots n_m$, and the elements

$$a_1^{\nu_1} a_2^{\nu_2} \cdots a_m^{\nu_m}\qquad (0 \leq \nu_i \leq n_i - 1)$$

form a basis of $\mathbb{L}$ over $\mathbb{K}$. 
:::

In particular, $\mathbb{K}(A)=\mathbb{K}[A]$ for any set $A$ consisting only of algebraic elements. Algebraic extensions are also transitive, in the following sense. 

::: Proposition 19
Let $\mathbb{M}/\mathbb{L}/\mathbb{K}$ be a field extension. Then $\mathbb{M}$ is algebraic over $\mathbb{K}$ if and only if $\mathbb{L}$ is algebraic over $\mathbb{K}$ and $\mathbb{M}$ is algebraic over $\mathbb{L}$.
:::

::: Proof
One direction is obvious, so it suffices to show the converse. Assume that $\mathbb{L}$ is algebraic over $\mathbb{K}$ and $\mathbb{M}$ is algebraic over $\mathbb{L}$, and let $x$ be an arbitrary element of $\mathbb{M}$. We must show that $x$ is algebraic over $\mathbb{K}$. 

By assumption, $x$ is algebraic over $\mathbb{L}$. Let $g \in \mathbb{L}[\x]$ be the minimal polynomial of $x$, and let $A$ be the set of coefficients of $g$. Then $g \in \mathbb{K}(A)[\x]$, and therefore $x$ is algebraic over $\mathbb{K}(A)$.

It follows that $\mathbb{K}(A \cup \{x\}) = \mathbb{K}(A)(x)$ has finite degree over $\mathbb{K}(A)$. On the other hand, $A$ is a finite subset of $\mathbb{L}$, and $\mathbb{L}$ is algebraic over $\mathbb{K}$, so $\mathbb{K}(A)$ has finite degree over $\mathbb{K}$ by [Theorem 18](#thm18){: data-lid="im3pw" }. Hence $\mathbb{K}(A \cup \{x\})$ has finite degree over $\mathbb{K}$, and therefore $x$ is algebraic over $\mathbb{K}$. 
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
