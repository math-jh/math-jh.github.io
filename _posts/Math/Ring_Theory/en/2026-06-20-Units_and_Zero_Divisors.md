---
title: "Units and Zero Divisors"
description: "We define units, zero divisors, and regular elements of a ring and show that a unit is never a zero divisor. Using the injectivity of multiplication maps, we prove that every regular element of a finite commutative ring is a unit, and deduce that every finite integral domain is a field."
excerpt: "Units, regular elements, and why regular elements are units in finite commutative rings"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/units_and_zero_divisors
sidebar: 
    nav: "ring_theory-en"

date: 2026-06-20


weight: 1
translated_at: 2026-09-26T07:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-26T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post we discuss the two most basic classes of elements in the multiplicative structure of a ring: *units*, which have multiplicative inverses, and *zero divisors*, which can be multiplied by some partner to give $0$. Both concepts have already been used implicitly in several places. An integral domain was defined as a commutative ring with no zero divisors ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="94w7a" }), and a field was a commutative ring in which every nonzero element is a unit ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 3](/en/math/algebraic_structures/field_of_fractions#def3){: data-lid="p7nwo" }). Here we define units properly, verify that they form a group, show that no element is both a unit and a zero divisor, and then prove that in a finite ring every element that is not a zero divisor is automatically a unit. It follows directly that a finite integral domain is a field.

Unless otherwise specified, $A$ is a ring with identity $1\neq 0$, and commutativity is stated explicitly where it is needed.

## Units

::: Definition 1
An element $u\in A$ of a ring $A$ is a *unit* if there exists an element $v$ of $A$ satisfying $uv=vu=1$. Such a $v$ is unique if it exists; it is called the *inverse* of $u$ and written $u^{-1}$. We denote the set of all units of $A$ by $A^\times$.
:::

The uniqueness of the inverse follows immediately from the associativity of multiplication. Indeed, if $vu=1$ and $uw=1$, then

$$v=v\cdot 1=v(uw)=(vu)w=1\cdot w=w$$

so any left inverse coincides with any right inverse, and therefore an element with inverses on both sides has only one inverse.

Moreover, $A^\times$ is closed under multiplication. It is closed under the empty product, that is, $1\in A^\times$, because $1\cdot 1=1$. If $u,u'\in A^\times$, then

$$(uu')(u'^{-1}u^{-1})=u(u'u'^{-1})u^{-1}=uu^{-1}=1$$

and similarly $(u'^{-1}u^{-1})(uu')=1$, so $uu'\in A^\times$ with inverse $u'^{-1}u^{-1}$. Finally, if $u\in A^\times$, then $u^{-1}$ has $u$ as its inverse, so $u^{-1}\in A^\times$. Therefore $A^\times$ is a group under the multiplication of $A$, which we call the *unit group* of $A$.

::: Example 2
In the ring $\mathbb{Z}$, the only integers $u,v$ satisfying $uv=1$ are $u=v=1$ and $u=v=-1$, so $\mathbb{Z}^\times=\{1,-1\}$.

In any division ring $A$, every element except $0$ has an inverse by definition, so $A^\times=A\setminus\{0\}$ ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 3](/en/math/algebraic_structures/field_of_fractions#def3){: data-lid="8hpq8" }). In particular, if $\mathbb{K}$ is a field, then $\mathbb{K}^\times=\mathbb{K}\setminus\{0\}$ is an abelian group under multiplication.

Note that a unit of a ring need not be a unit in a given subring. For example, $2\in\mathbb{Q}$ is an element of $\mathbb{Q}^\times$, but no integer $v$ satisfies $2v=1$, so $2\not\in\mathbb{Z}^\times$.
:::

## Zero Divisors and Regular Elements

In the multiplicative structure of a ring, $0$ can be regarded as the opposite extreme from the units. More generally, we consider elements whose product is $0$, namely zero divisors. ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="xqcr3" }) We begin by refining the definition slightly.

::: Definition 3
For an element $a\in A$ of a ring $A$, we define the following.

1. $a$ is a *left zero divisor* if there exists a nonzero element $b\neq 0$ such that $ab=0$.
2. Similarly, $a$ is a *right zero divisor* if $ba=0$ for some $b\neq 0$.
3. An element that is not a zero divisor is called a *regular element* or a non-zero-divisor.
:::

[\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="wdywa" } does not distinguish left zero divisors from right zero divisors, and covers both. In a commutative ring the distinction disappears, so nothing is ambiguous if the side is not specified.

By definition, $0$ itself is a zero divisor as long as $A\neq 0$, since its product with a nonzero element (for instance, $1$) is always $0$. By the contrapositive, a regular element must be nonzero.

We are interested in how regular elements and units are related. One direction holds in every ring.

::: Proposition 4
Every unit of a ring $A$ is a regular element.
:::
::: Proof
Let $u\in A^\times$, and suppose for contradiction that $ub=0$ for some $b\neq 0$. Multiplying both sides on the left by $u^{-1}$ gives

$$b=1\cdot b=(u^{-1}u)b=u^{-1}(ub)=u^{-1}\cdot 0=0$$

so $b=0$, which contradicts $b\neq 0$. The same argument works if we assume $bu=0$, and therefore $u$ is a regular element.
:::

[Proposition 4](#prop4){: data-lid="yqlgq" } shows that every unit is regular, but the converse fails in general. For instance, it is easy to check that $2$ is a regular element of $\mathbb{Z}$, but $2$ is not a unit of $\mathbb{Z}$. ([Example 2](#ex2){: data-lid="cx3y6" })

If the ring is *finite*, however, the converse holds. The underlying reason is that, by the definition of a finite set ([\[Set Theory\] §Natural Numbers and Infinite Sets, ⁋Definition 1](/en/math/set_theory/natural_numbers#def1){: data-lid="gkwn4" }), a function from a finite set to itself is automatically bijective as soon as it is surjective or injective.

::: Theorem 5
An element $a$ of a finite ring $A$ is a regular element if and only if it is a unit.
:::
::: Proof
By [Proposition 4](#prop4){: data-lid="o9enb" }, a unit is always a regular element, so it suffices to show that a regular element is a unit. Let $a\in A$ be a regular element, and consider the multiplication map

$$\lambda_a:A\rightarrow A;\qquad x\mapsto ax$$

If $\lambda_a(x)=\lambda_a(y)$, then $a(x-y)=0$, and since $a$ is a regular element, $x-y=0$, that is, $x=y$. Thus $\lambda_a$ is injective. Since $A$ is a finite set, and an injective map from a finite set to itself is surjective, $\lambda_a$ is surjective. Therefore $\lambda_a(v)=1$ for some $v\in A$, which means $av=1$. In the same way, the surjectivity of the right multiplication map yields a left inverse of $a$, and by the argument immediately following [Definition 1](#def1){: data-lid="ivfgz" }, the two inverses must coincide.
:::

The most important consequence of this theorem concerns integral domains.

::: Corollary 6
Every finite integral domain is a field.
:::
::: Proof
By definition, a finite integral domain $A$ is commutative and satisfies $0\neq 1$. ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="lia9q" }) To show that $A$ is a field, it remains to show that every nonzero element is a unit. Since an integral domain has no zero divisors other than $0$, every nonzero element $a$ is a regular element, and hence a unit by [Theorem 5](#thm5){: data-lid="y5bb5" }.
:::

## Examples

Let us look at some examples of the results above.

::: Example 7
For $n\geq 1$, consider the ring $\mathbb{Z}/n\mathbb{Z}$. An element $a+n\mathbb{Z}$ of this ring is a unit if there exists some $x+n\mathbb{Z}$ such that

$$(a+n\mathbb{Z})(x+n\mathbb{Z})=1+n\mathbb{Z}$$

that is, if $ax-kn=1$ for some integers $x,k$. By [\[Number Theory\] §Division and the Euclidean Algorithm, ⁋Theorem 8](/en/math/number_theory/euclidean_algorithm#thm8){: data-lid="svu88" }, such $x,k$ exist if and only if $\gcd(a,n)=1$, that is, $a$ is coprime to $n$, so

$$(\mathbb{Z}/n\mathbb{Z})^\times=\{a+n\mathbb{Z}\mid\gcd(a,n)=1\}$$

and the order of this group is $\varphi(n)$, the number of integers between $1$ and $n$ that are coprime to $n$ ([\[Number Theory\] §Fermat's Little Theorem and Euler's Theorem, ⁋Definition 1](/en/math/number_theory/euler_theorem#def1){: data-lid="g583e" }). Hence if $\gcd(a,n)=1$, the order of the cyclic subgroup generated by $a+n\mathbb{Z}$ divides $\varphi(n)$ by [\[Algebraic Structures\] §Quotient Groups, ⁋Proposition 5](/en/math/algebraic_structures/quotient_groups#prop5){: data-lid="wmkcd" }, which gives $(a+n\mathbb{Z})^{\varphi(n)}=1+n\mathbb{Z}$, that is, $a^{\varphi(n)}\equiv 1\pmod{n}$. ([\[Number Theory\] §Fermat's Little Theorem and Euler's Theorem, ⁋Theorem 3](/en/math/number_theory/euler_theorem#thm3){: data-lid="qq63x" })

On the other hand, if $\gcd(a,n)=d>1$ and $a+n\mathbb{Z}\neq 0+n\mathbb{Z}$, then $a+n\mathbb{Z}$ is a zero divisor. This is because $n/d+n\mathbb{Z}\neq 0+n\mathbb{Z}$ and

$$(a+n\mathbb{Z})(n/d+n\mathbb{Z})=a\cdot(n/d)+n\mathbb{Z}=(a/d)n+n\mathbb{Z}=0+n\mathbb{Z}$$

Therefore every nonzero element of $\mathbb{Z}/n\mathbb{Z}$ is either a unit or a zero divisor, which again illustrates [Theorem 5](#thm5){: data-lid="27kkl" }.

In particular, if $n=p$ is prime, then $1,\ldots,p-1$ are all coprime to $p$, so $(\mathbb{Z}/p\mathbb{Z})^\times=\mathbb{Z}/p\mathbb{Z}\setminus\{0+p\mathbb{Z}\}$, and $\mathbb{Z}/p\mathbb{Z}$ is a finite integral domain, with no zero divisors other than $0$. By [Corollary 6](#cor6){: data-lid="4o12k" } it is a field, namely the *prime field* $\mathbb{F}_p$ with $p$ elements ([\[Field Theory\] §Fields, §§Prime Fields](/en/math/field_theory/fields#prime-fields){: data-lid="w7bat" }).
:::

The unit group of a product ring is determined componentwise, because multiplication in a product ring is computed componentwise.

::: Proposition 8
Let $A=A_1\times\cdots\times A_n$ be the product of rings $A_1,\ldots,A_n$. An element $(a_1,\ldots,a_n)$ is a unit of $A$ if and only if each $a_i$ is a unit of $A_i$. That is, as groups,

$$A^\times=A_1^\times\times\cdots\times A_n^\times$$
:::
::: Proof
Multiplication in $A$ is componentwise, and the identity is $(1,\ldots,1)$. If an element $a=(a_1,\ldots,a_n)$ is a unit, then $ab=ba=(1,\ldots,1)$ for some $b=(b_1,\ldots,b_n)$. This means that $a_ib_i=b_ia_i=1$ in each component, so each $a_i$ is a unit and $b_i=a_i^{-1}$.

Conversely, if each $a_i$ is a unit, then $b=(a_1^{-1},\ldots,a_n^{-1})$ satisfies $ab=ba=(1,\ldots,1)$, so $a$ is a unit. Therefore $a\in A^\times$ if and only if each $a_i\in A_i^\times$, and the morphism

$$A^\times\rightarrow A_1^\times\times\cdots\times A_n^\times;\quad (a_1,\ldots,a_n)\mapsto(a_1,\ldots,a_n)$$

is a well-defined bijection by this equivalence. Since multiplication is componentwise, it is also a group homomorphism, and hence an isomorphism.
:::

For matrix rings, the unit group is the general linear group.

::: Example 9
Consider the ring $\Mat_n(R)$ of $n\times n$ matrices with entries in a ring $R$. By definition, a unit of $\Mat_n(R)$ is a matrix with a two-sided multiplicative inverse, that is, an invertible matrix. The set of all such matrices is called the *general linear group* and denoted by $\GL(n;R)$. That is,

$$\Mat_n(R)^\times=\GL(n;R)$$

([\[Multilinear Algebra\] §Change of Basis, ⁋Definition 3](/en/math/multilinear_algebra/change_of_basis#def3){: data-lid="l6ryk" }). If $R$ is a commutative ring, it is known that a matrix $M\in \Mat_n(R)$ is invertible if and only if its determinant $\det M$ is an element of $R^\times$ ([\[Multilinear Algebra\] §Determinants, ⁋Corollary 3](/en/math/multilinear_algebra/determinants#cor3){: data-lid="o6xrr" }). In this case, therefore,

$$\GL(n;R)=\{M\in \Mat_n(R)\mid\det M\in R^\times\}$$

For example, if $R=\mathbb{Z}$, then $\mathbb{Z}^\times=\{1,-1\}$, so $\GL(n;\mathbb{Z})$ consists of the integer matrices with determinant $\pm 1$.

When $n\geq 2$, the ring $\Mat_n(R)$ has nontrivial zero divisors, so the distinction between units and zero divisors is meaningful. For instance, when $n=2$, the matrix units

$$E_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad E_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix}$$

satisfy $E_{12}E_{11}=0$, but since $E_{12}\neq 0$ and $E_{11}\neq 0$, both are zero divisors and therefore not invertible by [Proposition 4](#prop4){: data-lid="40rtx" }.
:::

---

**References**

**[AM]** M. F. Atiyah and I. G. Macdonald, *Introduction to commutative algebra*, Addison–Wesley, 1969.  
**[DF]** D. S. Dummit and R. M. Foote, *Abstract algebra*, 3rd ed., Wiley, 2004.  
**[Lam]** T. Y. Lam, *A first course in noncommutative rings*, 2nd ed., Graduate Texts in Mathematics 131, Springer, 2001.
