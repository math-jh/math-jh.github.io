---
title: "Derived Functors"
description: "We introduce derived functors in homological algebra. We define homological and cohomological δ-functors through their long exact sequence and naturality conditions, and look at the morphisms between them."
excerpt: "Definition of right and left derived functors via δ-functors"

categories: [Math / Homological Algebra]
permalink: /en/math/homological_algebra/derived_functors
sidebar: 
    nav: "homological_algebra-en"

date: 2024-11-03
weight: 5
translated_at: 2026-05-31T14:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-11T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## $\delta$-functor

We proved earlier that any short exact sequence in $\Ch(\mathcal{A})$

$$0\rightarrow A_\bullet\rightarrow B_\bullet\rightarrow C_\bullet\rightarrow 0$$

gives rise to a long exact sequence

$$\cdots\rightarrow H_n(A)\rightarrow H_n(B)\rightarrow H_n(C)\rightarrow H_{n-1}(A)\rightarrow \cdots$$

The heart of the proof was the definition of the connecting map $\delta$. Generalizing this construction, we make the following definition.

::: Definition 1
Let $\mathcal{A},\mathcal{B}$ be abelian categories. A *homological $\delta$-functor* from $\mathcal{A}$ to $\mathcal{B}$ consists of additive functors $T_n:\mathcal{A}\rightarrow\mathcal{B}$ ($n\geq 0$), together with morphisms $\delta_n:T_n(C)\rightarrow T_{n-1}(A)$ defined for each short exact sequence

$$0\rightarrow A\rightarrow B\rightarrow C\rightarrow 0$$

satisfying the following conditions. For $n<0$, we set $T_n$ to be $0$.

1. (Long exact sequence) The sequence
    
    $$\cdots\rightarrow T_{n+1}(C)\overset{\delta}{\rightarrow}T_n(A)\rightarrow T_n(B)\rightarrow T_n(C)\overset{\delta}{\rightarrow}T_{n-1}(A)\rightarrow \cdots$$

    is exact.
2. (Naturality) Given a homomorphism between short exact sequences
    
    {% diagram Math/Homological_Algebra/Derived_Functors-1.svg width="18.99em" alt="morphism_of_short_exact_sequence" %}

    the following diagram

    {% diagram Math/Homological_Algebra/Derived_Functors-2.svg width="34.64em" alt="naturality_of_delta_functor" %}

    commutes.
:::

Rewriting this definition with functors $T^n$ and morphisms $\delta^n:T^n(C)\rightarrow T^{n+1}(A)$ gives the definition of a *cohomological $\delta$-functor*. Since we agreed that $T_n$ and $T^n$ are both $0$ for $n<0$, the first condition for a homological $\delta$-functor includes in particular the exactness of

$$\cdots\rightarrow T_0(A)\rightarrow T_0(B)\rightarrow T_0(C)\rightarrow0\rightarrow 0\rightarrow\cdots, $$

that is, $T_0$ is a right exact functor. Similarly, the first condition for a cohomological $\delta$-functor makes $T^0$ a left exact functor.

As for the second condition, naturality, regard $T_i(C)$ and $T_{i-1}(A)$ as two functors from the collection $\mathbf{S}(\mathcal{A})$ of short exact sequences to $\mathcal{B}$. The condition then says that $\delta_i$ is a natural transformation between them.

As always, the case of cohomological $\delta$-functors follows easily from that of homological $\delta$-functors, so from now on we consider only homological $\delta$-functors.

::: Definition 2
Let $S,T$ be $\delta$-functors. A *morphism* $S\rightarrow T$ from $S$ to $T$ is a collection of natural transformations from $S_n$ to $T_n$ that commute with $\delta$.
:::

In other words, a morphism is a collection of $\alpha_n:S_n\Rightarrow T_n$ such that, for every short exact sequence

$$0\rightarrow A\rightarrow B\rightarrow C\rightarrow 0$$

the following diagram commutes.

{% diagram Math/Homological_Algebra/Derived_Functors-3.svg width="41.20em" alt="morphism_of_delta_functor" %}

::: Definition 3
A $\delta$-functor $T$ is called a *universal $\delta$-functor* if, for any $\delta$-functor $S$ and any natural transformation $\alpha_0:S_0\rightarrow T_0$, there exists a unique morphism of $\delta$-functors $(\alpha_n:S_n\Rightarrow T_n)$ extending $\alpha_0$.
:::

## Derived Functors

Consider a right exact functor $F: \mathcal{A}\rightarrow \mathcal{B}$ between two abelian categories $\mathcal{A},\mathcal{B}$. Then $F$ does not in general preserve left exactness. For example, if $F$ is covariant, then for a short exact sequence

$$0 \rightarrow A_1 \rightarrow A_2 \rightarrow A_3 \rightarrow 0$$

only the exactness of

$$F(A_1) \rightarrow F(A_2) \rightarrow F(A_3)\rightarrow 0$$

is preserved. Likewise, a left exact functor does not in general preserve right exactness.

The philosophy of derived functors is to use infinitely many terms to make up for the information lost in this way on the left or on the right. That is, for a right exact functor $F$, our goal is to find homological $\delta$-functors with $T_0=F$, and similarly for a left exact functor, our goal is to find cohomological $\delta$-functors.

::: Definition 4
Let $F:\mathcal{A}\rightarrow \mathcal{B}$ be a right exact functor, and suppose that $\mathcal{A}$ has enough projectives. The *left derived functors* $L_iF$ of $F$ are defined by

$$(L_iF)(A)=H_i(F(P_\bullet)),\qquad\text{$P_\bullet$ a projective resolution of $A$}$$
:::

For this definition to make sense, $L_iF(A)$ must not depend on the choice of $P_\bullet$.

::: Lemma 5
$L_iF(A)$ does not depend on the choice of $P_\bullet$.
:::
::: Proof
Take two projective resolutions and apply [§Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="ah953" } to the identity map.
:::

Let us now examine left derived functors in a little more detail. First, since $F$ is right exact, the sequence

$$F(P_1) \overset{Fd_1}{\rightarrow} F(P_0) \overset{F\epsilon_0}{\rightarrow} F(A) \rightarrow 0$$

is exact. Therefore, we obtain

$$L_0F(A)=H_0(F(P_\bullet))=\frac{F(P_0)}{\im Fd_1}=\frac{F(P_0)}{\ker F\epsilon_0}\cong F(A)$$

To show that the $L_\bullet F$ form a homological $\delta$-functor, we must first show that they are additive functors, and then construct the connecting maps $\delta$. We do this in two steps.

::: Lemma 6
The $L_iF$ are additive functors.
:::
::: Proof
Given a morphism $f: A' \rightarrow A$ and projective resolutions of $A'$ and $A$, we obtain $L_nF(f)$ by applying [§Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="i37s0" }. Any two lifts of $f$ are chain homotopic and the additive functor $F$ preserves chain homotopies, so $L_nF(f)$ does not depend on the choice of lift and is functorial. Moreover, if $f_\bullet,g_\bullet$ are lifts of two morphisms $f,g:A'\rightarrow A$, then $f_\bullet+g_\bullet$ is a lift of $f+g$, which gives additivity.
:::

::: Lemma 7
The $L_iF$ form a homological $\delta$-functor.
:::
::: Proof
Consider a short exact sequence

$$0 \rightarrow A \rightarrow B \rightarrow C \rightarrow 0$$

and let $P_\bullet$ and $R_\bullet$ be projective resolutions of $A$ and $C$. Then [§Resolutions, ⁋Lemma 7](/en/math/homological_algebra/resolutions#lem7){: data-lid="s9agy" } gives a projective resolution $Q_\bullet \rightarrow B$. Since each $R_n$ is projective, the sequence

$$0 \rightarrow P_n \rightarrow Q_n \rightarrow R_n \rightarrow 0$$

is split exact. It follows that

$$0 \rightarrow F(P_\bullet) \rightarrow F(Q_\bullet) \rightarrow F(R_\bullet) \rightarrow 0$$

is also a short exact sequence ([\[Multilinear Algebra\] §Hom and the Tensor Product, ⁋Proposition 1](/en/math/multilinear_algebra/hom_and_tensor#prop1){: data-lid="hbaz7" }), and its homology sequence gives the desired connecting maps and the long exact sequence of left derived functors

$$\cdots\overset{\delta}{\rightarrow}L_iF(A)\rightarrow L_iF(B)\rightarrow L_iF(C)\overset{\delta}{\rightarrow}L_{i-1}F(A)\rightarrow L_{i-1}F(B)\rightarrow L_{i-1}F(C)\overset{\delta}{\rightarrow}\cdots$$

That these data satisfy the second condition of [Definition 1](#def1){: data-lid="7kyzg" } follows from [§Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="zwx4w" }.
:::

Moreover, they define a *universal* homological $\delta$-functor in the sense of [Definition 3](#def3){: data-lid="ejbqi" }. We omit the proof.

::: Proposition 8
Let $\mathcal{A}$ be an abelian category with enough projectives, and let $F: \mathcal{A}\rightarrow \mathcal{B}$ be a right exact functor. Then the derived functors $L_nF$ form a universal $\delta$-functor.
:::

In the same way, we can define right derived functors for a left exact functor. The definition is the *dual* of [Definition 4](#def4){: data-lid="2m78g" }.

::: Definition 9
Let $F:\mathcal{A}\rightarrow \mathcal{B}$ be a left exact functor, and suppose that $\mathcal{A}$ has enough injectives. The *right derived functors* $R^i F$ of $F$ are defined by

$$(R^iF)(A)=H^i(F(I^\bullet)),\qquad\text{$I^\bullet$ an injective resolution of $A$}$$
:::

One can also show that these form a universal cohomological $\delta$-functor. We use superscripts, unlike in [Definition 4](#def4){: data-lid="jy33o" }, because the $R^iF$ are, as the name says, a *cohomological* $\delta$-functor, and they arise mainly in connection with cohomology.

---

**References**

**[Wei]** C.A. Weibel. *An Introduction to Homological Algebra*. Cambridge Studies in Advanced Mathematics. Cambridge University Press, 1995.
