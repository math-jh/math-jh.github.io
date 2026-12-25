---
title: "Change of Scalars"
description: "We define three functors, restriction, extension, and coextension of scalars, that turn a module over one ring into a module over another via a ring homomorphism, and examine their properties."
excerpt: "Restriction, extension, and coextension of scalars via a ring homomorphism"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/change_of_base_ring
sidebar: 
    nav: "algebraic_structures-en"

date: 2024-08-12
weight: 203
translated_at: 2026-08-18T10:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-09T23:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we look at how to turn an $A$-module into a $B$-module, or a $B$-module into an $A$-module, via a ring homomorphism $\phi:A \rightarrow B$. Since abbreviating scalar multiplication and the other operations as before could cause confusion here, we continue to omit $\cdot$ for multiplication maps but write actions explicitly with $\cdot$ (or $\cdot_A$ and $\cdot_B$).

## Restriction of scalar

Let $\rho_N:B\otimes N \rightarrow N$ be a $B$-module. The composition

{% diagram Math/Algebraic_Structures/Change_of_Base_Ring-1.svg width="14.64em" alt="restriction_of_scalars" %}

gives a map $\phi^\ast\rho_N:A\otimes N \rightarrow N$ that satisfies all the conditions required of an action, and therefore defines an $A$-module structure on $N$. Moreover, the diagram

{% diagram Math/Algebraic_Structures/Change_of_Base_Ring-2.svg width="16.70em" alt="restriction_of_scalars_functoriality" %}

shows that this assignment of $A$-modules is functorial.

::: Definition 1
For a ring homomorphism $\phi:A \rightarrow B$, the functor defined in this way is denoted by $\phi^\ast: \lMod{B} \rightarrow \lMod{A}$ and is called *restriction of scalar*.
:::

In other words, given a $B$-module $\rho_N: B\otimes N \rightarrow N$, we simply use it to define an action of $A$ on $N$ by

$$\alpha\cdot_A y:=\phi(\alpha)\cdot_B y$$

The same construction applies to right modules, in which case we also regard $\phi^\ast$ as a functor $\rMod{B} \rightarrow\rMod{A}$.

Consider the special case $N=B$. Since $\phi^\ast B$ and $B$ coincide as sets, we may ask how the original ring homomorphism $\phi:A \rightarrow B$ is related to the action on $\phi^\ast B$, and one checks that $\phi$ is an $A$-linear map. Also, since $B$ is both a left $B$-module and a right $B$-module over itself, $\phi^\ast B$ becomes a $(B,A)$-bimodule, with $B$ acting on the left by multiplication and $A$ acting on the right via $\beta\cdot_A\alpha=\beta\phi(\alpha)$. From now on, whenever $\phi^\ast B$ appears as the left factor of a tensor product, we use this right $A$-structure.

::: Example 2
The forgetful functor $U: \lMod{B} \rightarrow\Ab$ is induced by the (unique) ring homomorphism $\mathbb{Z}\rightarrow B$.
:::

## Extension of scalar

We now define two functors from $\lMod{A}$ to $\lMod{B}$. For convenience, fix an $A$-module $M$.

Consider the tensor product $\phi^\ast B\otimes_AM$ of the two $A$-modules $\phi^\ast B$ and $M$. We define an action $\cdot_B$ of $B$ on it by

$$\beta'\cdot_B(\beta\otimes_A x)=(\beta'\beta)\otimes_A x$$

It is not difficult to verify by direct computation that this is indeed an action. Alternatively, the composition

$$B\otimes_\mathbb{Z}(\phi^\ast B\otimes_AM)\cong (B\otimes_\mathbb{Z}\phi^\ast B)\otimes_AM \overset{\mu_B\otimes_A\id_M}{\rightarrow} \phi^\ast B\otimes_AM$$

gives the same action.[^1] Moreover, for any $A$-linear map $u:M \rightarrow M'$, one can check that $\id_{\phi^\ast B}\otimes_A u$ defines a $B$-linear map between the two $B$-modules defined in this way.

::: Definition 3
The functor $\phi^\ast B\otimes_A-:\lMod{A} \rightarrow \lMod{B}$ above is denoted simply by $\phi_!$ and is called *extension of scalar*.
:::

## Coextension of scalar

As before, fix an $A$-module $M$. This time, we consider homomorphisms between the two $A$-modules $\phi^\ast B$ and $M$. On the abelian group

$$\Hom_A(\phi^\ast B,M)$$

we define a $B$-module structure by

$$\beta\cdot g: (\beta'\mapsto g(\beta'\beta))$$

For any $\alpha\in A$ and any $\beta'\in \phi^\ast B$, we have

$$(\beta\cdot g)(\alpha\cdot \beta')=g(\phi(\alpha)\beta'\beta)=g(\alpha\cdot(\beta'\beta))=\alpha\cdot g(\beta'\beta)=\alpha\cdot (\beta\cdot g)(\beta')$$

so $\beta\cdot g$ is also an $A$-linear map. A short computation shows that this construction is functorial as well, which leads to the following definition.

::: Definition 4
The functor $\Hom_A(\phi^\ast B,-): \lMod{A} \rightarrow \lMod{B}$ is called *coextension of scalar* and is denoted by $\phi_\ast$.
:::

## Adjoint functors

The three functors defined above are related by certain adjunctions. ([\[Category Theory\] §Adjoint Functors, ⁋Definition 1](/en/math/category_theory/adjoints#def1){: data-lid="ssyat" }) First, we prove the following lemma.

::: Lemma 5
Let $N_1$ be a right $B$-module and $N_2$ a left $B$-module, and consider the two abelian groups $\phi^\ast N_1\otimes_A \phi^\ast N_2$ and $N_1\otimes_B N_2$. Then there exists a unique homomorphism $\Phi:\phi^\ast N_1\otimes_A \phi^\ast N_2 \rightarrow N_1\otimes_BN_2$ sending every $y_1\otimes_A y_2\in \phi^\ast N_1\otimes_A\phi^\ast N_2$ to $y_1\otimes_B y_2\in N_1\otimes_BN_2$.

If both $A$ and $B$ are commutative rings, then $\Phi$ is an $A$-linear map $\phi^\ast N_1\otimes_A\phi^\ast N_2 \rightarrow\phi^\ast(N_1\otimes_BN_2)$.
:::
::: Proof
It suffices to define a map from $\phi^\ast N_1\times\phi^\ast N_2$ to $N_1\otimes_B N_2$ by $(y_1,y_2)\mapsto y_1\otimes_B y_2$ and to show that it is compatible with scalar multiplication by $A$. Since the scalar multiplication by $A$ on $\phi^\ast N_1,\phi^\ast N_2$ is defined as the $B$-action through $\phi(\alpha)$, for any $\alpha\in A$ we have

$$(y_1\cdot_A\alpha,y_2)=(y_1\cdot_B\phi(\alpha), y_2)\mapsto (y_1\cdot_B\phi(\alpha))\otimes_B y_2=y_1\otimes_B(\phi(\alpha)\cdot_B y_2)$$

Thus $(y_1\cdot_A\alpha,y_2)$ and $(y_1,\alpha\cdot_Ay_2)$ are sent to the same element, and the claim follows from the universal property of the tensor product.
:::

The following propositions can also be proved in the general case, but for convenience we assume that $A, B$ are both commutative rings.

::: Proposition 6
There is an adjunction $\phi_!\dashv\phi^\ast$.
:::
::: Proof
Fix an $A$-module $M$ and a $B$-module $N$. First, for any $v\in\Hom_B(\phi_!M,N)$, the composition of functions

{% diagram Math/Algebraic_Structures/Change_of_Base_Ring-3.svg width="22.35em" alt="Adjointness-1" %}

gives a map $M \rightarrow N$. Here $M \rightarrow A\otimes_AM \rightarrow \phi^\ast B\otimes_AM$ is a composition of $A$-linear maps, and $v:\phi^\ast B\otimes_A M \rightarrow N$ is a $B$-linear map. For any $\alpha\in A$ and $x\in M$, the composition of the $A$-linear maps is given by

$$\alpha\cdot_Ax\mapsto \alpha\otimes_A x\mapsto \phi(\alpha)\otimes_A x$$

For the $B$-linear map $v$, using

$$\phi(\alpha)\otimes_A x=(\phi(\alpha)1)\otimes_A x=\phi(\alpha)\cdot_B(1\otimes_A x)$$

we obtain

$$v(\phi(\alpha)\otimes_A x)=v(\phi(\alpha)\cdot_B(1\otimes_A x))=\phi(\alpha)\cdot_B v(1\otimes_A x)$$

That is, if we regard $N$ as an $A$-module via restriction of scalar, the composition above is an $A$-linear map.

Conversely, let $u\in\Hom_A(M, \phi^\ast N)$. This time, the composition

{% diagram Math/Algebraic_Structures/Change_of_Base_Ring-4.svg width="30.51em" alt="Adjointness-2" %}

gives a map $\phi_!M \rightarrow N$. For any $\beta'\in B$ and $\beta\otimes_A x\in \phi^\ast B\otimes_AM$, we have

$$\Phi((\id_{\phi^\ast B}\otimes_A u)(\beta'\cdot_B(\beta\otimes_Ax)))=\Phi((\beta'\beta)\otimes_Au(x))=(\beta'\beta)\otimes_B u(x)$$

and the isomorphism $B\otimes_BN\cong N$ sends this to $(\beta'\beta)\cdot_Bu(x)=\beta'\cdot_B(\beta\cdot_Bu(x))$. Hence the map defined above is $B$-linear.

One can now verify that the two constructions above are inverse to each other, and that they define a natural equivalence.
:::

We also have the following adjoint pair.

::: Proposition 7
There is an adjunction $\phi^\ast\dashv\phi_\ast$.
:::
::: Proof
Fix a $B$-module $N$ and an $A$-module $M$; it suffices to show $\Hom_A(\phi^\ast N,M)\cong\Hom_B(N,\phi_\ast M)$. For any $u\in\Hom_A(\phi^\ast N,M)$, define $\tilde{u}(y)$ by $\beta\mapsto u(\beta\cdot_By)$. Then

$$\tilde{u}(y)(\alpha\cdot_A\beta)=u\bigl((\phi(\alpha)\beta)\cdot_By\bigr)=u\bigl(\alpha\cdot_A(\beta\cdot_By)\bigr)=\alpha\cdot_A\tilde{u}(y)(\beta)$$

so $\tilde{u}(y)\in\phi_\ast M$. Moreover, $\tilde{u}(\beta'\cdot_By)(\beta)=u((\beta\beta')\cdot_By)=\tilde{u}(y)(\beta\beta')$, which equals $(\beta'\cdot_B\tilde{u}(y))(\beta)$ by the $B$-action defined just before [Definition 4](#def4){: data-lid="whytw" }. Hence $\tilde{u}\in\Hom_B(N,\phi_\ast M)$.

Conversely, for any $w\in\Hom_B(N,\phi_\ast M)$, setting $u(y)=w(y)(1)$ gives

$$u(\alpha\cdot_Ay)=w(\phi(\alpha)\cdot_By)(1)=w(y)(\phi(\alpha))=w(y)(\alpha\cdot_A1)=\alpha\cdot_Au(y)$$

so $u\in\Hom_A(\phi^\ast N,M)$. These two correspondences are inverse to each other: we have $\tilde{u}(y)(1)=u(1\cdot_By)=u(y)$, and conversely, for the $u$ obtained from $w$, we have $\tilde{u}(y)(\beta)=w(\beta\cdot_By)(1)=w(y)(\beta)$. Finally, both correspondences are given solely by composition with $u$ or $w$, so they are natural in both $M$ and $N$.
:::

Therefore $\phi^\ast:\lMod{B} \rightarrow\lMod{A}$ is both a left adjoint and a right adjoint, and hence commutes with all limits and colimits.

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.

---

[^1]: Strictly speaking, making sense of the first isomorphism in this formula requires the fact that $$B$$ is a $$(\mathbb{Z},A)$$-bimodule.
