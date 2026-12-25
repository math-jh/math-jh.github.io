---
title: "Direct Product, Direct Sum, and Tensor Product of Algebras"
description: "We define the direct product, direct sum, and tensor product of algebras over a commutative ring and study their natural algebra structures and properties. We prove that the corresponding constructions on modules carry multiplications that make them algebras."
excerpt: "Direct product, direct sum, and tensor product of algebras, defined on top of the module operations"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/operations_of_algebras
sidebar: 
    nav: "algebraic_structures-en"

date: 2024-10-07
weight: 302
translated_at: 2026-09-19T15:15:04+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-09-20T03:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We studied operations on modules in [§Direct Products, Direct Sums, and Tensor Products of Modules](/en/math/algebraic_structures/operations_of_modules){: data-lid="tio4h" } and operations on rings in [§Products, Coproducts, and Tensor Products of Rings](/en/math/algebraic_structures/operations_of_rings){: data-lid="q2gy0" }. Since an $A$-algebra is an $A$-module with an additional bilinear multiplication ([§Algebras, ⁋Definition 1](/en/math/algebraic_structures/algebras#def1){: data-lid="0jrku" }), in this post we examine whether the multiplication carries over to the operations defined on modules. As in [§Algebras](/en/math/algebraic_structures/algebras){: data-lid="h8739" }, $A$ is always a commutative ring.

## Direct Products and Direct Sums of Algebras

Let $(E_i)_{i\in I}$ be a family of $A$-algebras. We can first form the direct product $\prod_{i\in I}E_i$ as an $A$-module, and it is natural to equip it with componentwise multiplication.

::: Proposition 1
Let $(E_i)_{i\in I}$ be a family of $A$-algebras, and define a multiplication on the $A$-module $\prod_{i\in I}E_i$ by

$$(x_i)_{i\in I}(y_i)_{i\in I}=(x_iy_i)_{i\in I}$$

Then $\prod_{i\in I}E_i$ is an $A$-algebra. Moreover, if all $E_i$ are associative (resp. commutative, unital), then so is $\prod_{i\in I}E_i$.
:::
::: Proof
We must show that the above multiplication is $A$-bilinear. For any $\alpha\in A$ and $x=(x_i),y=(y_i),z=(z_i)\in\prod E_i$, since the multiplication of each $E_i$ is $A$-bilinear, we have

$$\bigl((\alpha x+y)z\bigr)_i=(\alpha x_i+y_i)z_i=\alpha(x_iz_i)+y_iz_i=\bigl(\alpha(xz)+yz\bigr)_i$$

and similarly for the second variable. Associativity and commutativity are checked componentwise, and if every $E_i$ has an identity element $1_{E_i}$, then $(1_{E_i})_{i\in I}$ is the identity element of $\prod E_i$.
:::

We give this algebra a name.

::: Definition 2
The $A$-algebra $\prod_{i\in I}E_i$ equipped with the multiplication defined in [Proposition 1](#prop1){: data-lid="nt90p" } is called the *direct product* of the $E_i$. The canonical projections $\pr_i:\prod E_i \rightarrow E_i$ are all $A$-algebra homomorphisms.
:::

This direct product is the product in the category of $A$-algebras; that is, it satisfies the following universal property.

::: Proposition 3
Let $F$ be an $A$-algebra and let $u_i:F \rightarrow E_i$ be $A$-algebra homomorphisms. Then there exists a unique $A$-algebra homomorphism $u:F \rightarrow \prod_{i\in I}E_i$ such that $\pr_i\circ u=u_i$ for all $i$.
:::
::: Proof
By the universal property of the product of $A$-modules ([§Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Theorem 1](/en/math/algebraic_structures/operations_of_modules#thm1){: data-lid="rr8gd" }), there exists a unique $A$-linear map $u:F \rightarrow\prod E_i$ satisfying the condition, namely $u(x)=(u_i(x))_{i\in I}$. Since each $u_i$ preserves multiplication, we have

$$u(xy)=(u_i(xy))_{i\in I}=(u_i(x)u_i(y))_{i\in I}=u(x)u(y)$$

so $u$ preserves multiplication as well.
:::

As with other algebraic structures, we can also consider the finitely supported elements of the direct product.

::: Proposition 4
The $A$-module direct sum $\bigoplus_{i\in I}E_i$ is a two-sided ideal of the direct product $\prod_{i\in I}E_i$. In particular, if $I$ is finite, then $\bigoplus_{i\in I}E_i=\prod_{i\in I}E_i$.
:::
::: Proof
By definition, $\bigoplus E_i$ is a submodule of $\prod E_i$, so we only need to check the absorption condition. Let $x=(x_i)\in\bigoplus E_i$ and $\alpha=(\alpha_i)\in\prod E_i$. The $i$-th component of the componentwise product $\alpha x=(\alpha_ix_i)$ can differ from $0$ only if $x_i\neq 0$, so the support of $\alpha x$ is contained in the support of $x$. The latter is a finite set, so $\alpha x\in\bigoplus E_i$, and the same argument applies to $x\alpha$. Finally, if $I$ is finite, the finite support condition holds automatically, so the two sets coincide.
:::

::: Definition 5
The (possibly non-unital) $A$-algebra $\bigoplus_{i\in I}E_i$ obtained by restricting the multiplication of the direct product is called the *direct sum* of the $E_i$.
:::

Note that this is *not* the coproduct in the category of $A$-algebras. Even for algebras in the general sense of [§Algebras, ⁋Definition 1](/en/math/algebraic_structures/algebras#def1){: data-lid="rs8ki" }, the canonical injections $\iota_j:E_j\hookrightarrow\bigoplus E_i$ do preserve addition, scalar multiplication, and multiplication, but they do not satisfy the universal property. For example, suppose that $E_1=E_2=A$ and that each

$$f_i: E_i\rightarrow A$$

is given by $\id_A$. For $E_1\oplus E_2$ to be a coproduct, the diagram

{% diagram Math/Algebraic_Structures/Operations_of_Algebras-1.svg width="13.74em" alt="coproduct" %}

must commute for some $f: E_1\oplus E_2\rightarrow A$. For any $(a,b)\in E_1\oplus E_2$, we would then have

$$f\bigl((a,b)\bigr)=f\bigl((a,0)+(0,b)\bigr)=f\bigl((a,0)\bigr)+f\bigl((0,b)\bigr)=(f\circ\iota_1)(a)+(f\circ\iota_2)(b)=a+b$$

However, except when $ad+bc$ is $0$, the two expressions

$$f\bigl((a,b)(c,d)\bigr)=ac+bd,\qquad f(a,b)f(c,d)=(a+b)(c+d)$$

do not coincide in general. Therefore, $f$ does not preserve multiplication in general.

In the category $\Alg{A}$ of associative unital $A$-algebras and unital homomorphisms, the canonical injections are also problematic. If $I$ is a finite set and each $E_i$ is unital, the identity element of $\bigoplus E_i=\prod E_i$ is $(1_{E_i})_{i\in I}$, so in general $\iota_j$ does not preserve the identity element. Moreover, if $I$ is an infinite set and every $E_i$ is nonzero, then no element of $\bigoplus E_i$ can act as an identity on all components, so $\bigoplus E_i$ does not have an identity element.

## Tensor Product of Algebras

In the category of commutative associative unital $A$-algebras, the correct notion of coproduct is given by the tensor product. It is the $A$-algebra obtained by equipping the $A$-module $E\otimes_AE'$ ([§Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Proposition 8](/en/math/algebraic_structures/operations_of_modules#prop8){: data-lid="9h7dd" }) with a suitable multiplication, and the multiplication we want is given by the formula

$$(x\otimes x')(y\otimes y')=xy\otimes x'y'\tag{1}$$

However, an element of $E\otimes_AE'$ cannot in general be written uniquely as a sum of elements of the form $x\otimes x'$, so we must first check that this formula gives a well-defined $A$-bilinear map.

::: Proposition 6
For two $A$-algebras $E,E'$, there exists a unique $A$-bilinear map $\mu:(E\otimes_AE')\times(E\otimes_AE') \rightarrow E\otimes_AE'$ satisfying equation $(1)$.
:::
::: Proof
First, fix $(y,y')\in E\times E'$. Then the function

$$E\times E' \rightarrow E\otimes_AE';\qquad (x,x')\mapsto xy\otimes x'y'$$

is $A$-bilinear, since the multiplications on $E,E'$ are $A$-linear in each variable. By the universal property of [§Direct Products, Direct Sums, and Tensor Products of Modules, ⁋Proposition 8](/en/math/algebraic_structures/operations_of_modules#prop8){: data-lid="8vyg4" }, it therefore induces a unique $A$-linear map $m_{(y,y')}:E\otimes_AE' \rightarrow E\otimes_AE'$ such that $x\otimes x'\mapsto xy\otimes x'y'$.

Now consider the assignment $(y,y')\mapsto m_{(y,y')}$. This is a function from $E\times E'$ to $\End_{\lMod{A}}(E\otimes_AE')$, and it is again $A$-bilinear because multiplication is bilinear. For instance, since

$$m_{(\alpha y+z,y')}(x\otimes x')=x(\alpha y+z)\otimes x'y'=\alpha(xy\otimes x'y')+xz\otimes x'y'=\bigl(\alpha m_{(y,y')}+m_{(z,y')}\bigr)(x\otimes x')$$

holds on the generators, we have $m_{(\alpha y+z,y')}=\alpha m_{(y,y')}+m_{(z,y')}$. Applying the universal property once more, we therefore obtain an $A$-linear map $\tilde{m}:E\otimes_AE' \rightarrow \End_{\lMod{A}}(E\otimes_AE')$ such that $y\otimes y'\mapsto m_{(y,y')}$. If we now define

$$\mu(s,t)=\tilde{m}(t)(s)$$

then $\mu$ is $A$-linear in each variable and satisfies equation $(1)$ on the generators. Uniqueness is clear, since $E\otimes_AE'$ is generated by elements of the form $x\otimes x'$.
:::

::: Definition 7
For two $A$-algebras $E,E'$, the $A$-algebra $E\otimes_AE'$ equipped with the multiplication from [Proposition 6](#prop6){: data-lid="ip2ub" } is called the *tensor product* of $E$ and $E'$.
:::

As with direct products, the tensor product inherits the properties of both algebras. For instance, if $E,E'$ are both associative, then

$$\bigl((x\otimes x')(y\otimes y')\bigr)(z\otimes z')=(xy)z\otimes (x'y')z'=x(yz)\otimes x'(y'z')=(x\otimes x')\bigl((y\otimes y')(z\otimes z')\bigr)$$

holds on the generators, so $E\otimes_AE'$ is also associative. In the same way, if $E,E'$ are commutative, then so is $E\otimes_AE'$. If $E,E'$ are unital, then $1_E\otimes 1_{E'}$ is the identity element of $E\otimes_AE'$, and we have two unital $A$-algebra homomorphisms

$$\iota:E \rightarrow E\otimes_AE';\quad x\mapsto x\otimes 1_{E'},\qquad \iota':E' \rightarrow E\otimes_AE';\quad x'\mapsto 1_E\otimes x'$$

whose images commute with each other. That is, $(x\otimes 1)(1\otimes x')=x\otimes x'=(1\otimes x')(x\otimes 1)$.

As mentioned at the beginning of this section, the tensor product is the coproduct in $\cAlg{A}$. This is the content of the following theorem.

::: Theorem 8
Let $E,E',F$ be commutative associative unital $A$-algebras, and let $u:E \rightarrow F$ and $u':E' \rightarrow F$ be unital $A$-algebra homomorphisms. Then there exists a unique unital $A$-algebra homomorphism $w:E\otimes_AE' \rightarrow F$ such that $w\circ\iota=u$ and $w\circ\iota'=u'$.
:::
::: Proof
The function $E\times E' \rightarrow F$ defined by $(x,x')\mapsto u(x)u'(x')$ is $A$-bilinear, so there exists a unique $A$-linear map $w:E\otimes_AE' \rightarrow F$ satisfying $w(x\otimes x')=u(x)u'(x')$. It suffices to check on generators that $w$ preserves multiplication, and there

$$w\bigl((x\otimes x')(y\otimes y')\bigr)=w(xy\otimes x'y')=u(xy)u'(x'y')=u(x)u(y)u'(x')u'(y')=u(x)u'(x')u(y)u'(y')=w(x\otimes x')w(y\otimes y')$$

where the fourth equality uses the assumption that $F$ is associative and commutative. Moreover, $w(1_E\otimes 1_{E'})=u(1_E)u'(1_{E'})=1_F$, and $w\circ\iota=u$ and $w\circ\iota'=u'$ are clear from the definition.

For uniqueness, suppose that $w'$ satisfies the same condition. Then for any generator we have

$$w'(x\otimes x')=w'\bigl((x\otimes 1_{E'})(1_E\otimes x')\bigr)=w'(\iota(x))w'(\iota'(x'))=u(x)u'(x')=w(x\otimes x')$$

and thus $w'=w$.
:::

Thus $E\otimes_AE'$ is the coproduct of $E$ and $E'$ in $\cAlg{A}$. In the proof above, however, the commutativity of $F$ is used only to swap $u(x)$ and $u'(x')$, so all that is really needed in its place is that $u(E)$ and $u'(E')$ commute with each other. We therefore obtain the following more general claim.

> Let $E,E'$ be unital $A$-algebras, and let $F$ be an associative unital $A$-algebra. If the images of two unital $A$-algebra homomorphisms $u:E\rightarrow F$ and $u':E'\rightarrow F$ commute with each other, then there exists a unique unital $A$-algebra homomorphism $w:E\otimes_AE'\rightarrow F$ such that $w\circ\iota=u$ and $w\circ\iota'=u'$.

::: Example 9
The tensor product of polynomial algebras is the polynomial algebra in the combined variables. That is,

$$A[\x]\otimes_AA[\y]\cong A[\x,\y]$$

This follows from the fact that the functor $A[-]:\Set \rightarrow \cAlg{A}$ of [§Algebras, ⁋Proposition 8](/en/math/algebraic_structures/algebras#prop8){: data-lid="vkmfg" } is a left adjoint. Since left adjoints preserve colimits, this functor sends $\{\x\}\sqcup\{\y\}=\{\x,\y\}$, the coproduct of two one-point sets in the category of sets, to a coproduct in $\cAlg{A}$, which by [Theorem 8](#thm8){: data-lid="his3j" } is precisely the tensor product. Of course, one can also verify directly that the isomorphism above is given by the two formulas

$$\x\otimes 1\mapsto \x,\qquad 1\otimes \y\mapsto \y$$
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---
