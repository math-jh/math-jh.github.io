---
title: "Direct Products, Direct Sums, and Tensor Products of Modules"
description: "We define direct products and direct sums of modules from a categorical perspective, and look at the definitions of free modules and tensor products. The category of modules is bicomplete; direct products preserve kernels, and direct sums preserve cokernels."
excerpt: "Products, coproducts, tensor products, and free modules in the category of modules"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/operations_of_modules
sidebar: 
    nav: "algebraic_structures-en"

date: 2024-05-12
weight: 202
translated_at: 2026-08-18T08:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-09T07:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Direct Products and Direct Sums of Modules

The category $\lMod{A}$ is bicomplete. To show this, we must construct arbitrary products and coproducts in $\lMod{A}$, and for this it suffices to show that products and coproducts in $\Ab$ carry natural $A$-actions.

Let $(M_i)_{i\in I}$ be a family of $A$-modules. To define an action on $\prod M_i$, we first define $A\otimes\left(\prod M_i\right) \rightarrow M_i$ by

$$A\otimes\left(\prod_{i\in I}M_i\right)\overset{\id_A\otimes\pr_i}{\rightarrow} A\otimes M_i \overset{\rho_i}{\rightarrow} M_i $$

The universal property of the product in $\Ab$ then gives a map $A\otimes\left(\prod M_i\right) \rightarrow \prod M_i$, and it remains only to check that this satisfies the conditions for an action.

For the coproduct, the functor $A\otimes-$ from $\Ab$ to $\Ab$ is a left adjoint, so it preserves colimits, and therefore

$$A\otimes\left(\bigoplus_{i\in I} M_i\right)\cong\bigoplus_{i\in I}(A\otimes M_i)\overset{\bigoplus \rho_i}{\rightarrow} \bigoplus_{i\in I}M_i$$

defines an action on $\bigoplus M_i$. The equalizer and coequalizer of two module homomorphisms $u,v:M \rightarrow N$ can be defined by

$$\Eq(u,v)=\{x\in M\mid u(x)=v(x)\}$$

and

$$\CoEq(u,v)=N/N',\qquad N'=\langle u(x)-v(x)\rangle$$

We thus obtain the following.

::: Theorem 1
The category $\lMod{A}$ is bicomplete. In particular, the product of a family $(M_i)$ of $A$-modules is their direct product, and the coproduct is their direct sum.
:::

It follows that direct products preserve kernels and direct sums preserve cokernels. ([\[Category Theory\] §Limits, ⁋Proposition 10](/en/math/category_theory/limits#prop10){: data-lid="o8dw5" }) They also satisfy the following.

::: Proposition 2
Let $(M_i)_{i\in I},(N_i)_{i\in I}$ be two families of $A$-modules, let $u_i: M_i \rightarrow N_i$ be linear maps between them, and consider the induced functions $\bigoplus u_i:\bigoplus M_i \rightarrow \bigoplus N_i$ and $\prod u_i: \prod M_i \rightarrow \prod N_i$. Then the following hold.

1. $\prod u_i$ is surjective if and only if each $u_i$ is surjective.
2. $\bigoplus u_i$ is injective if and only if each $u_i$ is injective.
:::

This is proved by writing out $\prod u_i$ and $\bigoplus u_i$ coordinatewise. In particular, this proposition shows that direct products also preserve cokernels and that direct sums also preserve kernels.

We saw earlier that $\Hom_{\lMod{A}}(M,N)$ is an abelian group for any $M,N\in\lMod{A}$. It is easy to check that this addition is compatible with composition, and that $\lMod{A}$ is an additive category with the zero module $0$ as its zero object. ([\[Category Theory\] §Abelian Categories, ⁋Definition 1](/en/math/category_theory/abelian_categories#def1){: data-lid="w9t5q" })

Moreover, $\lMod{A}$ is an abelian category. ([\[Category Theory\] §Abelian Categories, ⁋Definition 3](/en/math/category_theory/abelian_categories#def3){: data-lid="4vrt6" }) To verify this, one only needs to check that every monomorphism $u:M \rightarrow N$ is the kernel of its cokernel $N \rightarrow N/M$, and that every epimorphism $v:M \rightarrow N$ is the cokernel $M \rightarrow M/\ker v$ of its kernel $\ker v$.

## Free module

In [§Modules, ⁋Example 5](/en/math/algebraic_structures/modules#ex5){: data-lid="8gr6i" }, we saw that a ring $A$ is itself an $A$-module. Any $A$-module homomorphism $u:A \rightarrow M$ is then uniquely determined by $u(1)$, because for any $\alpha\in A$ we have

$$u(\alpha)=u(\alpha\cdot 1)=\alpha\cdot u(1)$$

In other words, we have an isomorphism

$$\Hom_A(A, M)\cong\Hom_\Set(\ast, U(M))$$

where $U:\lMod{A} \rightarrow \Set$ is the forgetful functor. That is, $A$ represents the forgetful functor $U$.

We have already verified that $\lMod{A}$ has the coproduct $\bigoplus$, so if $U$ has a left adjoint $F: \Set \rightarrow \lMod{A}$, then we must have

$$F(X)=F\left(\coprod_{x\in X} \{x\}\right)\cong\bigoplus_{x\in X} F(\{x\})$$

and the representation above shows that we must define $F(X)=\bigoplus_{x\in X}Ax$. Conversely, define $F(X)$ in this way, and for a function $u:X\rightarrow Y$, let $F(u)$ be the linear map sending each generator to the corresponding one. The universal property of the coproduct and the representation above then give, for any $A$-module $M$, an isomorphism

$$\Hom_A\biggl(\bigoplus_{x\in X}Ax,M\biggr)\cong\prod_{x\in X}\Hom_A(A,M)\cong\prod_{x\in X}U(M)\cong\Hom_\Set(X,U(M))$$

Each correspondence here is given only by composing linear maps and composing functions, so it is natural in both $X$ and $M$. We thus obtain the following.

::: Proposition 3
For the forgetful functor $U:\lMod{A} \rightarrow\Set$ and the free functor $F:\Set \rightarrow\lMod{A}$ defined above, there is an adjunction $F\dashv U$.
:::

An $A$-module isomorphic to $F(X)$ for some set $X$ is called a *free $A$-module*.

## Tensor Product of Modules

We can also define the tensor product of $A$-modules. We begin with the following definition.

::: Definition 4
Let $A$ be a ring, $M$ a right $A$-module, and $N$ a left $A$-module. For an abelian group $L$, a function $f:M\times N \rightarrow L$ is called *$A$-balanced* if $f$ is bilinear as a function between abelian groups and, in addition, satisfies

$$f(x\alpha, y)=f(x,\alpha y)$$
:::

For fixed $M\in\obj(\rMod{A}),N\in\obj(\lMod{A})$, define the set $\Balan_A(M,N;L)$ by

$$\Balan_A(M,N;L)=\{\text{$A$-balanced maps from $M\times N$ to $L$}\}$$

We then have the following.

::: Theorem 5
The functor $\Balan_A(M,N;-):\lMod{\mathbb{Z}}=\Ab\rightarrow\Set$ is representable.
:::
::: Proof
Define a subgroup $M'$ of the free abelian group $F(M\times N)$ by

$$M'=\left\langle (x, y_1+y_2)-(x,y_1)-(x,y_2), (x_1+x_2,y)-(x_1,y)-(x_2,y), (x\alpha,y)-(x,\alpha y)\right\rangle$$

By the universal property of the free abelian group, every function $f:M\times N \rightarrow L$ induces a group homomorphism $\hat{f}:F(M\times N)\rightarrow L$. If $f$ is $A$-balanced, then the kernel of this $\hat{f}$ contains $M'$, so $\hat{f}$ defines a group homomorphism from $F(M\times N)/M'$ to $L$.

One must also show that the isomorphism $\Balan_A(M,N;L)\cong\Hom_\Ab(F(M\times N)/M',L)$ is natural, but this is a straightforward calculation, so we omit it.
:::

We denote the representing object obtained in this way by $M\otimes_AN$. Then the following holds.

::: Theorem 6 ($\otimes\dashv\Hom$)
There is an adjunction

$$\Hom_\mathbb{Z}(M\otimes_A N, L)\cong\Hom_{\rMod{A}}(M,\Hom_\mathbb{Z}(N, L))\cong\Hom_{\lMod{A}}(N,\Hom_\mathbb{Z}(M, L))$$
:::

To prove this, associate to an $A$-balanced map $f:M\times N\rightarrow L$ the map $x\mapsto f(x,-)$. This satisfies $\tilde{f}(x\alpha)=\tilde{f}(x)\alpha$, so we obtain $\Balan_A(M,N;L)\cong\Hom_{\rMod{A}}(M,\Hom_\mathbb{Z}(N,L))$. Fixing the second variable similarly yields $\Hom_{\lMod{A}}(N,\Hom_\mathbb{Z}(M,L))$.

Therefore $\otimes$ commutes with colimits, and $\Hom$ commutes with limits. In particular, we obtain the isomorphisms of abelian groups

$$M\otimes_A\left(\bigoplus_{i\in I} N_i\right)\cong \bigoplus_{i\in I} M\otimes_AN_i,\qquad \left(\bigoplus_{i\in I} M_i\right)\otimes_A N\cong\bigoplus_{i\in I} M_i\otimes_AN\tag{1}$$

and

$$\Hom_{\lMod{A}}\left(M,\prod_{i\in I} N_i\right)\cong\prod_{i\in I}\Hom_{\lMod{A}}(M, N_i),\qquad \Hom_{\lMod{A}}\left(\bigoplus_{i\in I} M_i, N\right)\cong \prod_{i\in I}\Hom_{\lMod{A}}(M_i,N)\tag{2}$$

In the special case $A=\mathbb{Z}$, this recovers the results of [§Abelian Groups, §§Tensor Product](/en/math/algebraic_structures/abelian_groups#tensor-product){: data-lid="u9eaz" }; the isomorphisms above were omitted from that post for reasons of length.

## Tensor Products of Modules over Commutative Rings

The tensor product $M\otimes_A N$ defined above does not have an $A$-module structure. If we tried to define an action of $A$ on $M\otimes_A N$, it would be natural to define $\alpha(x\otimes_Ay)$ to be the element

$$(x\alpha)\otimes_A y=x\otimes_A(\alpha y)$$

but then computing $(\alpha\beta)(x\otimes_Ay)$ and $\alpha(\beta(x\otimes_Ay))$ would give

$$(x\alpha\beta)\otimes_A y,\qquad (x\beta\alpha)\otimes_A y$$

respectively, which are different elements. It is for a similar reason that in the definition of the tensor product, $M$ is taken to be a right module and $N$ a left module.

If $M$ has not only a right $A$-module structure but also a compatible left $B$-module structure, we call $M$ a $(B,A)$-bimodule. That is, we require

$$(\beta\cdot_B x)\cdot_A\alpha=\beta\cdot_B(x\cdot_A\alpha)$$

for all $\alpha\in A$, $\beta\in B$, $x\in M$. One can then verify that the formula

$$\beta(x\otimes_A y)=(\beta x)\otimes_Ay$$

gives a left $B$-module structure on $M\otimes_AN$.

We are mostly interested in the case where $A$ is a commutative ring. In this case, every left $A$-module is also a right $A$-module, and vice versa. Moreover, if we regard a left $A$-module as a right $A$-module in this way, the two structures make it an $(A,A)$-bimodule. Therefore, there is a natural $A$-action on $M\otimes_AN$:

$$\alpha(x\otimes_Ay)=(\alpha x)\otimes_Ay=x\otimes_A(\alpha y)$$

The resulting module also represents a suitable functor.

::: Definition 7
Let $A$ be a commutative ring and let $M,N,L$ be three $A$-modules. A function $f:M\times N \rightarrow L$ is called *$A$-bilinear* if $f$ is bilinear as a function between abelian groups and, in addition, satisfies

$$\alpha f(x,y)=f(\alpha x,y)=f(x,\alpha y)$$
:::

Define the set $\Bilin_A(M,N;L)$ by

$$\Bilin_A(M,N;L)=\{\text{$A$-bilinear maps from $M\times N$ to $L$}\}$$

::: Proposition 8
The functor $\Bilin_A(M,N;-):\lMod{A}\rightarrow\Set$ is representable, and it is represented by the *$A$-module* $M\otimes_AN$ defined above.
:::

Since an $A$-bilinear map is in particular $A$-balanced, the correspondence of [Theorem 5](#thm5){: data-lid="kd8a3" } applies directly, and under this correspondence $f$ is $A$-bilinear if and only if $\hat{f}$ is $A$-linear. Indeed, we have

$$\hat{f}(\alpha(x\otimes_Ay))=\hat{f}((\alpha x)\otimes_Ay)=f(\alpha x,y)=\alpha f(x,y)=\alpha\hat{f}(x\otimes_Ay)$$

and since $M\otimes_AN$ is generated by elements of the form $x\otimes_Ay$, the converse also holds. That is, $\Bilin_A(M,N;L)\cong\Hom_A(M\otimes_AN,L)$.

For a general ring $A$, we saw that $\Hom_{\lMod{A}}(M,M')$ does not have an $A$-module structure, but if $A$ is a commutative ring, then $\Hom_{\lMod{A}}(M,M')$ does have one. That is, $\Hom_A$ is an internal $\Hom$, and we can therefore refine the adjunction of [Theorem 6](#thm6){: data-lid="jq10a" } to prove the following.

::: Theorem 9
For a commutative ring $A$, there is an adjunction

$$\Hom_A(M\otimes_AN, L)\cong\Hom_A(M,\Hom_A(N,L))\cong\Hom_A(N,\Hom_A(M,L))$$
:::

In particular, the isomorphisms (1) and (2) above are all isomorphisms of $A$-modules. One can also verify that $(\lMod{A},\otimes_A,A)$ is a symmetric monoidal category.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
