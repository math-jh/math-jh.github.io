---
title: "Dual Spaces"
description: "We define dual modules for modules over a given ring and discuss the Kronecker pairing and orthogonality between submodules. We then explain the transpose of a linear map, dual bases, and double dual spaces."
excerpt: "Hom of modules, dual modules, transposes of linear maps, dual bases, and double dual spaces"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/dual_spaces
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-08-23
weight: 4
translated_at: 2026-08-19T19:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-23T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Module $\Hom_\lMod{A}(M,N)$

Fix arbitrary left $A$-modules $M,N$. Then $\Hom_\lMod{A}(M,N)$ is an abelian group, but in general it does not have the structure of a left $A$-module. That is, for $\alpha\in A$ and $u\in\Hom_\lMod{A}(M,N)$, the function $\alpha u: M \rightarrow N$ defined by

$$x\mapsto \alpha u(x)$$

is not $A$-linear in general. This can be seen from the following computation for arbitrary $\beta\in A$ and $x\in M$:

$$(\alpha u)(\beta x)=\alpha u(\beta x)=\alpha \beta u(x)\neq \beta\alpha u(x)=\beta\cdot ((\alpha u)(x))$$

The same computation, however, shows that $\alpha u$ is an $A$-linear map if $\alpha$ belongs to the center of $A$. That is, $\Hom_\lMod{A}(M,N)$ is a left module over the center $Z(A)$ of $A$. By a similar argument, for arbitrary right $A$-modules $M,N$, $\Hom_\rMod{A}(M,N)$ is a right $Z(A)$-module.

Now consider left $A$-modules $M,N$ for which $N$ also carries a compatible right $B$-module structure, that is, for which $N$ is an $(A,B)$-bimodule. For arbitrary $\beta\in B$ and $u\in\Hom_\lMod{A}(M,N)$, define a function $u\beta: M \rightarrow N$ by

$$x\mapsto u(x)\beta$$

Then $u\beta$ is an $A$-linear map, as the following computation shows:

$$(u\beta)(\alpha x)=u(\alpha x)\beta=\alpha u(x)\beta=\alpha((u\beta)(x))$$

A similar argument works for a right $A$-module $M$ and a $(B,A)$-bimodule $N$.

## Definition of the Dual Space

Any ring $A$ has a natural $(A,A)$-bimodule structure given by its multiplication. Therefore, by the preceding argument, $\Hom_{\lMod{A}}(M, A)$ can be regarded as a right $A$-module.

::: Definition 1
The right $A$-module $\Hom_{\lMod{A}}(M, A)$ defined above is called the *dual module* of $M$, and is denoted by $M^\ast$.
:::

Similarly, for a right $A$-module $M$, $\Hom_{\rMod{A}}(M,A)$ can be viewed as a left $A$-module, and we call this the dual module of $M$. In the special case $M=A$, we avoid confusion by writing $A_l$ for $A$ viewed as a left $A$-module and $A_r$ for $A$ viewed as a right $A$-module; one can then verify that $A_l^\ast=A_r$ and $A_r^\ast=A_l$.

By definition, any pair of elements $x\in M$ and $\xi\in M^\ast$ determines an element $\xi(x)\in A$. We write this element as $\langle x, \xi\rangle$, and call this notation the *Kronecker pairing*.

::: Definition 2
For an arbitrary $A$-module $M$ and its dual $M^\ast$, we say that $x\in M$ and $\xi\in M^\ast$ are *orthogonal* if $\langle x,\xi\rangle=0$.
:::

We say that a subset of $M$ and a subset of $M^\ast$ are orthogonal if every pair of elements from the two is orthogonal. Now fix an arbitrary $x\in M$, and let $\xi,\xi_1,\xi_2\in M^\ast$ be orthogonal to $x$ and let $\alpha\in A$. Since

$$\langle x, \xi_1+\xi_2\rangle=\langle x, \xi_1\rangle+\langle x,\xi_2\rangle=0,\qquad \langle x,\xi\cdot\alpha\rangle=\langle x,\xi\rangle\alpha=0$$

for any fixed subset $S$ of $M$, the elements of $M^\ast$ orthogonal to the elements of $S$ form a submodule of $M^\ast$.

::: Definition 3
The submodule of $M^\ast$ defined above is called the submodule orthogonal to $S$, and is denoted by $S^\perp$.
:::

Similarly, for an arbitrary subset $T\subseteq M^\ast$, we can define $T^\perp$ by

$$T^\perp=\{x\in M\mid \langle x, \xi\rangle=0\text{ for all $\xi\in T$}\}$$

Note that $T^\perp$ is defined here as a submodule of $M$, not of $M^{\ast\ast}$.

## Transpose of a Linear Map

Let $u:M \rightarrow N$ be an arbitrary $A$-linear map. Then the abelian group homomorphism from [\[Algebraic Structures\] §Modules, ⁋Proposition 8](/en/math/algebraic_structures/modules#prop8){: data-lid="6v0z6" },

$$\Hom(u,A):\Hom_{\lMod{A}}(N,A)\rightarrow\Hom_{\lMod{A}}(M,A)$$

is compatible with the right action of $A$. That is, $\Hom(u,A)$ is a right $A$-module homomorphism.

::: Definition 4
For an $A$-linear map $u:M \rightarrow N$ between left $A$-modules, the right $A$-module homomorphism defined above is called the *transpose* of $u$, and is denoted by $u^t$.
:::

The map $u^t$ is determined by its values $u^t(\xi)\in M^\ast$ at arbitrary $\xi\in N^\ast$, and each $u^t(\xi)\in M^\ast$ is in turn determined by its values

$$u^t(\xi)(x)=\langle x, u^t(\xi)\rangle$$

at arbitrary $x\in M$. By the definition $u^t=\Hom(u,A)$, we have $u^t(\xi)=\xi\circ u$, so the above equation can be written as

$$\langle u(x),\xi\rangle=\langle x, u^t\xi\rangle$$

Conversely, requiring this equation for all $x\in M$ and all $\xi\in N^\ast$ uniquely determines $u^t$.

Moreover, two $A$-linear maps $u,v:M \rightarrow N$ satisfy $\xi((u+v)(x))=\xi(u(x))+\xi(v(x))$ for arbitrary $\xi\in N^\ast$, $x\in M$. Together with the functoriality of $\Hom(-,A)$ and [\[Algebraic Structures\] §Modules, ⁋Proposition 8](/en/math/algebraic_structures/modules#prop8){: data-lid="uvnpc" }, this gives the following proposition.

::: Proposition 5
The following hold.

1. For two $A$-linear maps $u,v:M \rightarrow N$, we have $(u+v)^t=u^t+v^t$.
2. For two $A$-linear maps $u:M \rightarrow N$ and $v:N \rightarrow L$, we have $(v\circ u)^t=u^t\circ v^t$.
3. For any $M$, we have $(\id_M)^t=\id_{M^\ast}$.
4. For any $A$-linear isomorphism $u:M \rightarrow N$, we have $(u^{-1})^t=(u^t)^{-1}$.
:::

## Dual Basis

Suppose that an $A$-module $M$ has a basis $(e_i)_{i\in I}$. ([§Bases, ⁋Definition 1](/en/math/multilinear_algebra/basis_of_free_modules#def1){: data-lid="xtbc7" }) That is, there exists an isomorphism

$$\varepsilon: A^{\oplus I} \rightarrow M$$

Taking the dual of this isomorphism, we obtain an isomorphism of right $A$-modules

$$\varepsilon^t: M^\ast \rightarrow (A_l^{\oplus I})^\ast=\Hom_{\lMod{A}}(A_l^{\oplus I}, A_l)\cong \prod_{i\in I}\left(\Hom_\lMod{A}(A_l,A_l)\right)\cong \prod_{i\in I} A_r$$

Now consider the element of the right-hand side whose $i$-th component is $1$ and whose other components are $0$, and let $e_i^\ast$ be its preimage under $\varepsilon^t$. Then we have

$$\langle e_i, e_j^\ast\rangle=\delta_{ij}$$

These elements are linearly independent, but they do not form a basis of $M^\ast$ if $I$ is an infinite set. If $I$ is a finite set, however, then $\prod_{i\in I} A\cong \bigoplus_{i\in I}A$, so they do form a basis.

::: Definition 6
Fix an arbitrary free module $M$ and a basis $(e_i)_{i\in I}$. The family $(e_i^\ast)_{i\in I}$ of elements of $M^\ast$ defined above is called the *coordinate form* corresponding to $(e_i)_{i\in I}$.  
If $M$ is a finitely generated free module, then this family $(e_i^\ast)_{i\in I}$ is a basis of $M^\ast$, and is called the *dual basis* of $(e_i)$.
:::

## Double Dual Space

For any left $A$-module $M$, its dual $M^\ast$ is a right $A$-module, and the dual $M^{\ast\ast}$ of $M^\ast$ is again a left $A$-module. For each $x\in M$, one can check that the function

$$\langle x,-\rangle: M^\ast \rightarrow A$$

is a right $A$-module homomorphism. This defines a function from $M$ to $M^{\ast\ast}$, and one can also check that this function is linear. In general, it is neither injective nor surjective.

::: Definition 7
If the above function $M \rightarrow M^{\ast\ast}$ is bijective, we call $M$ *reflexive*.
:::

We have the following.

::: Proposition 8
For any free module $M$, the map $M \rightarrow M^{\ast\ast}$ defined above is injective. If, in addition, $M$ is finitely generated, then this map is bijective.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
