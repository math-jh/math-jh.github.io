---
title: "Fractional Ideals"
description: "In preparation for studying regular local rings, we define fractional ideals and examine their relation to invertible modules. We discuss when a fractional ideal of a Noetherian ring is an invertible module."
excerpt: "Fractional ideals, invertible modules, and the Picard group"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/fractional_ideals
sidebar: 
    nav: "commutative_algebra-en"

date: 2025-01-21
weight: 19
translated_at: 2026-09-02T04:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-06T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the next post, we will study the regular local rings of [§Krull Dimension, ⁋Definition 12](/en/math/commutative_algebra/Krull_dimension#def12){: data-lid="0u8nn" }. Before that, we need to define a few concepts.

## Invertible Modules

We begin with the following definition.

::: Definition 1
For a ring $A$, an $A$-module $M$ is *invertible* if $M$ is finitely generated and $M_\mathfrak{p}\cong A_\mathfrak{p}$ for every prime ideal $\mathfrak{p}$ of $A$.
:::

For a prime ideal $\mathfrak{p}$ and a maximal ideal $\mathfrak{m}$ containing $\mathfrak{p}$, if $A_\mathfrak{m}\cong M_\mathfrak{m}$, then $A_\mathfrak{p}\cong M_\mathfrak{p}$, so it suffices to check the above condition for maximal ideals.

Let $M^\ast=\Hom_A(M,A)$. Since $A$ is commutative, $\Hom_A(M, A)$ is also an $A$-module, and there is moreover a trace map $M^\ast\otimes M \rightarrow A$. ([\[Multilinear Algebra\] §Hom and the Tensor Product, ⁋Definition 6](/en/math/multilinear_algebra/hom_and_tensor#def6){: data-lid="q0vo7" })

::: Definition 2
Let $A$ be a ring and $K$ its total ring of fractions. An $A$-submodule $\mathfrak{A}$ of $K$ is a *fractional ideal* of $A$ if there exists a non-zerodivisor $a$ of $A$ such that $a \mathfrak{A}\subseteq A$.
:::

Clearly, $a \mathfrak{A}$ in the definition above is an ideal of $A$. Intuitively, if $\mathfrak{A}$ is finitely generated, the condition $a \mathfrak{A}\subseteq A$ amounts to multiplying $\mathfrak{A}$ by a common denominator of its generators so as to view it as a subset of $A$. In particular, any finitely generated $A$-submodule

$$\left(\frac{a_1}{s_1},\ldots, \frac{a_n}{s_n}\right)A$$

of $K$ is always a fractional ideal via the element $s_1\cdots s_n\in A$, and if $A$ is Noetherian, the converse also holds. As with ordinary ideals, the product of fractional ideals is defined by

$$\mathfrak{A}\mathfrak{B}=\left\{\sum_{i=1}^n a_ib_i\mid a_i\in \mathfrak{A}, b_i\in \mathfrak{B}\right\}$$

In the following theorem, for an arbitrary subset $X$ of $K$, we write

$$X^{-1}=(A:_KX)=\{y\in K\mid yX\subseteq A\}$$

By the intuition above, this can roughly be thought of as the collection of denominators of $X$.

::: Theorem 3
For a Noetherian ring $A$, the following hold.

1. An $A$-module $M$ is invertible if and only if the trace map $M^\ast\otimes_A M \rightarrow A$ is an isomorphism. 
2. Every invertible module is isomorphic to some fractional ideal of $A$. Moreover, every invertible $A$-submodule of $K$ is itself a fractional ideal of $A$, and every invertible fractional ideal obtained in this way contains a non-zerodivisor of $A$.
3. For two invertible $A$-submodules $M,N$ of $K$, the morphisms defined by
    
    $$M\otimes N \rightarrow MN;\quad s\otimes t\mapsto st,\qquad M^{-1}N \rightarrow \Hom_A(M,N);\quad t\mapsto u_t(-)=t-$$

    are isomorphisms. In particular, $M^{-1}\cong M^\ast$.
4. An $A$-submodule $M\subseteq K$ is invertible if and only if $M^{-1}M=A$.
:::
::: Proof
1. One direction is trivial: identify $(M^\ast)_\mathfrak{m}$ with $(M_\mathfrak{m})^\ast$ via [§Properties of Localization, ⁋Proposition 5](/en/math/commutative_algebra/properties_of_localization#prop5){: data-lid="whhgx" } and apply [§Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="2s13p" }.  
    Conversely, suppose the trace map $\tr:M^\ast\otimes_A M \rightarrow A$ is an isomorphism; we must show that $M_\mathfrak{p}\cong A_\mathfrak{p}$. Since $\tr$ is an isomorphism, there exists an element of $M^\ast\otimes M$ such that
    
    $$\tr\left(\sum_{i=1}^n\xi_i\otimes x_i\right)=1$$

    We show that the $x_i$ generate $M_\mathfrak{p}$. It then follows from [§Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="zp1bn" } that $x_1,\ldots, x_n$ generate $M$. 

    By the same proposition, the hypothesis gives an isomorphism
    
    $$\tr_\mathfrak{p}: (M^\ast\otimes_AM)_\mathfrak{p}\cong M^\ast_\mathfrak{p}\otimes_{A_\mathfrak{p}}M_\mathfrak{p} \rightarrow A_\mathfrak{p}$$
    
    for any prime ideal $\mathfrak{p}$. Similarly, localizing $\xi_i:M \rightarrow A$ defines $(\xi_i)_\mathfrak{p}: M_\mathfrak{p}\rightarrow A_\mathfrak{p}$, and these will be the desired isomorphisms.  
    Fix $\mathfrak{p}$. Since $1\not\in \mathfrak{p}$, at least one of the $\xi_i\otimes x_i$ chosen above must satisfy $\tr(\xi_i\otimes x_i)=\xi_i(x_i)\not\in \mathfrak{p}$. This element then has an inverse $\xi_i(x_i)^{-1}$ in $A_\mathfrak{p}$, which we denote by $a_i$ for convenience. The equation

    $$(\xi_i)_\mathfrak{p}(a_i x_i)=1$$

    shows that $(\xi_i)_{\mathfrak{p}}: M_\mathfrak{p} \rightarrow A_\mathfrak{p}$ sends $a_i x_i$ to $1$. The map $A_\mathfrak{p} \rightarrow M_\mathfrak{p}$ defined by $1\mapsto a_ix_i$ is therefore a section of $(\xi_i)_\mathfrak{p}$, so the short exact sequence

    $$0 \rightarrow \ker (\xi_i)_\mathfrak{p}\rightarrow M_\mathfrak{p}\overset{(\xi_i)_\mathfrak{p}}{\rightarrow}A_\mathfrak{p}\rightarrow 0$$

    splits, and $M_\mathfrak{p}\cong A_\mathfrak{p}x_i\oplus\ker(\xi_i)_\mathfrak{p}$. Similarly, viewing $x_i$ as the evaluation map $M^\ast_\mathfrak{p} \rightarrow A_\mathfrak{p};\xi\mapsto \xi(x_i)$, we obtain $M_\mathfrak{p}^\ast\cong A_\mathfrak{p}\xi_i\oplus \ker(x_i)_\mathfrak{p}$, and hence

    $$M^\ast_\mathfrak{p}\otimes M_\mathfrak{p}\cong (A_\mathfrak{p}\xi_i\otimes A_\mathfrak{p}x_i)\oplus ( A_\mathfrak{p}\xi_i\otimes\ker (\xi_i)_\mathfrak{p})\oplus(\ker(x_i)_\mathfrak{p}\otimes A_\mathfrak{p}x_i)\oplus (\ker(x_i)_\mathfrak{p}\otimes \ker(\xi_i)_\mathfrak{p})$$

    However, the first term on the right-hand side already accounts for all of $A_\mathfrak{p}$, so $\tr_\mathfrak{p}$ must send the remaining terms to $0$. In particular, since the second term goes to $0$, we have $(\ker\xi_i)_\mathfrak{p}=\ker(\xi_i)_\mathfrak{p}=0$. That is, $\xi_i$ is an isomorphism from $M_\mathfrak{p}$ to $A_\mathfrak{p}$ as claimed above, and through it we may regard $M_\mathfrak{p}$ as the free $A_\mathfrak{p}$-module generated by $x_i$. 
2. Now let $M$ be an invertible module. To compare it with a fractional ideal of $A$, we first need to embed $M$ into $K$. One can check that the maximal ideals of the total ring of fractions $K$ of $A$ correspond exactly to the maximal associated prime ideals of $A$, and since $\Ass A$ is finite, $K$ is a semilocal ring. Therefore, from [§Integral Extensions, ⁋Proposition 13](/en/math/commutative_algebra/integral_extension#prop13){: data-lid="nahkd" } and the isomorphisms
    
    $$M\otimes K_{\mathfrak{m}K}=M_\mathfrak{m}\cong A_\mathfrak{m}\cong K_{\mathfrak{m}K}$$

    we obtain $M\otimes K\cong K$. Composing this with the localization map $\epsilon: M \rightarrow S^{-1}M=K\otimes M$ yields the desired embedding. To see that $\epsilon$ is injective, apply [§Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="rqaua" } at each maximal ideal $\mathfrak{m}$ of $A$ to obtain the map

    $$\epsilon_\mathfrak{m}: M_\mathfrak{m}\cong A_\mathfrak{m} \rightarrow K\otimes_{A_\mathfrak{m}} A_\mathfrak{m}=S^{-1}A_\mathfrak{m}$$

    which is injective because the elements of $S$ (that is, the non-zerodivisors of $A$) are non-zerodivisors of $A_\mathfrak{m}$.  
    That an invertible $A$-submodule of $K$ is a fractional ideal of $A$ requires a separate argument. By [Definition 1](#def1){: data-lid="8sjnq" }, such a submodule is finitely generated. Write its generators as $a_1/s_1,\ldots, a_n/s_n$. Each $s_i$ is a non-zerodivisor of $A$, and hence so is the product $s_1\cdots s_n$. Multiplication by this product sends each generator into $A$, so it satisfies the condition of [Definition 2](#def2){: data-lid="zssd9" }.  
    Now let $\mathfrak{A}$ be a fractional ideal, and suppose that $\mathfrak{A}\cap A$ consists only of zerodivisors. Since $\mathfrak{A}$ is a (finitely generated) fractional ideal, we can find a common denominator $a$ such that $a \mathfrak{A}\subseteq A$ is an ideal of $A$. This ideal $a\mathfrak{A}$ consists only of zerodivisors, so by [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="eebs8" } it is contained in the union of the associated prime ideals, and [§Associated Primes, ⁋Lemma 2](/en/math/commutative_algebra/associated_primes#lem2){: data-lid="d9p1p" } then shows that $a\mathfrak{A}$ in fact annihilates some $b\in A$. That is, $ab$ annihilates $\mathfrak{A}$, and localizing at a prime ideal $\mathfrak{p}$ containing $\ann(ab)$, we see that $\mathfrak{A}_\mathfrak{p}\not\cong A_\mathfrak{p}$. 
3. Let $M,N$ be two invertible modules. By the second part, we may regard them as fractional ideals contained in $K$, and the maps in the claim are defined in this way. Since we will use [§Properties of Localization, ⁋Proposition 4](/en/math/commutative_algebra/properties_of_localization#prop4){: data-lid="9uo7i" } to show that the given morphisms are isomorphisms, we may assume from the start that $A$ is local. In this reduction, $\Hom_A(M,N)$ commutes with localization by [§Properties of Localization, ⁋Proposition 5](/en/math/commutative_algebra/properties_of_localization#prop5){: data-lid="gskmc" }, because $A$ is Noetherian and $M$ is finitely generated, hence finitely presented. Moreover, $M^{-1}=(A:_KM)$ is the intersection of the $(A:_Km_i)$ for finitely many generators $m_i$ of $M$, and localization, being exact, commutes with finite intersections, while $MN$ is generated by the products of generators of $M,N$; hence these two also commute with localization. By the argument in the second part and the definition of an invertible module, $M,N$ are then both isomorphic to $A$. Let $s,t$ be non-zerodivisors of $K$ generating $M,N$, respectively. The first morphism is an epimorphism by construction. Viewing $M\otimes_A N$ as $A\cong As\otimes_AAt$, the map $M\otimes N \rightarrow MN$ sends $1\otimes1$ to $st$, and since $st$ is a non-zerodivisor, it is also a monomorphism.
  For the second morphism, by the second part we can choose a non-zerodivisor $a\in A\cap M$. For any nonzero $t\in M^{-1}N$ we have $ta\neq 0$, so $u_t$ is not the zero morphism, and thus the morphism in the claim is a monomorphism. It is also an epimorphism, since for any $u\in \Hom_A(M,N)$, setting $u(s)=y$ gives $u=u_{y/s}$. In particular, setting $N=A$ yields the last claim.
4. If $M$ is invertible, then by the third part we may identify $M^{-1}\otimes M \rightarrow M^{-1}M$ with the trace map $M^\ast\otimes M \rightarrow A$. Conversely, suppose an arbitrary $A$-submodule $M$ of $K$ satisfies $M^{-1}M=A$. Then $M$ is finitely generated, as [Definition 1](#def1){: data-lid="9hlaf" } requires: choosing $y_i\in M^{-1}$ and $m_i\in M$ such that $1=\sum_{i=1}^ny_im_i$, for any $m\in M$ we have $y_im\in A$, so $m=\sum_{i=1}^n(y_im)m_i$ is an $A$-linear combination of $m_1,\ldots, m_n$. As above, by localizing we may assume that $(A,\mathfrak{m})$ is a local ring and show that $M\cong A$. Since $M^{-1}M=A$, we can choose some $y\in M^{-1}$ such that $yM\not\subseteq \mathfrak{m}$. By the maximality of $\mathfrak{m}$ we must then have $yM=A$, which gives the isomorphism $y-$ between $M$ and $A$. 
:::

::: Theorem 4
For a Noetherian UFD $R$, we have $\Pic(R)=0$. That is, every invertible module over $R$ is free.
:::
::: Proof
Let $R$ be a Noetherian UFD. By the second part of [Theorem 3](#thm3){: data-lid="m38ya" }, every invertible $R$-module is isomorphic to some fractional ideal of $R$, so it suffices to show that every invertible fractional ideal $I$ of $R$ is principal. Without loss of generality, assume $I \subseteq R$ (otherwise, choose a suitable $s \in R$ so that $sI \subseteq R$; if $sI$ is principal, then so is $I$).

Since $I$ is invertible, we have $I_\mathfrak{p} \cong R_\mathfrak{p}$ at every prime $\mathfrak{p}$ by [Definition 1](#def1){: data-lid="cgxcs" }. Thus $I$ is *locally principal*. For any height 1 prime $\mathfrak{p}$, the localization $R_\mathfrak{p}$ is a DVR (since $R$ is a UFD, $R_\mathfrak{p}$ is a $1$-dimensional normal local ring). Every nonzero fractional ideal of a DVR is principal, so $I_\mathfrak{p} = (p_\mathfrak{p}^{v_\mathfrak{p}(I)})$ for some $v_\mathfrak{p}(I) \in \mathbb{Z}$. Here, since $R$ is a UFD, every height 1 prime $\mathfrak{p}$ is of the form $\mathfrak{p}=(p_\mathfrak{p})$ for a prime element $p_\mathfrak{p}\in R$, and we take this $p_\mathfrak{p}$ as a uniformizer of $R_\mathfrak{p}$; $v_\mathfrak{p}$ is the normalized valuation of $R_\mathfrak{p}$. Since $I \subseteq R$, we have $v_\mathfrak{p}(I) \ge 0$.

Moreover, $v_\mathfrak{p}(I) > 0$ for only finitely many $\mathfrak{p}$ (since $I$ is finitely generated). Let $a = \prod_\mathfrak{p} p_\mathfrak{p}^{v_\mathfrak{p}(I)}$. This is a finite product of prime elements of $R$, hence an element of $R$, and each $(p_\mathfrak{p}^{v_\mathfrak{p}(I)})$ is also an ideal of $R$. Then

$$I = \bigcap_{\mathfrak{p}} I_\mathfrak{p} \cap R = \bigcap_{\mathfrak{p}} (p_\mathfrak{p}^{v_\mathfrak{p}(I)}) = (a)$$

In the first equality, the inclusion $\subseteq$ is obvious. The reverse inclusion holds because if $x \in R$ satisfies $v_\mathfrak{p}(x) \ge v_\mathfrak{p}(I)$ for every height 1 prime $\mathfrak{p}$, then comparing valuations at each $\mathfrak{p}$ in the UFD gives $x/a \in R$, i.e., $x \in (a)$. In the last equality, $\bigcap_{\mathfrak{p}} (p_\mathfrak{p}^{v_\mathfrak{p}(I)})$ is the set of $x \in R$ satisfying $v_\mathfrak{p}(x) \ge v_\mathfrak{p}(I)$ for all $\mathfrak{p}$, so it coincides with $(a)$. Therefore $I$ is a principal ideal.
:::

Consider the collection of isomorphism classes of invertible modules over a Noetherian ring $A$. Since $\otimes$ respects isomorphism classes, it defines a binary operation on this collection, which is associative and commutative with identity element $A$. Furthermore, by the first part of [Theorem 3](#thm3){: data-lid="fs5hv" }, every invertible module $M$ has an inverse $M^\ast$ with respect to $\otimes$. Hence this collection forms an abelian group.

Similarly, the invertible $A$-submodules of $K$ (i.e., the invertible fractional ideals of $A$) also form a group under the ideal product, and the fourth part of [Theorem 3](#thm3){: data-lid="t62y2" } shows that the inverse of $M$ is $M^{-1}$. We name these groups as follows.

::: Definition 5
For a Noetherian ring $A$, we define the following.

1. The *Picard group* $\Pic(A)$ of $A$ is the group of isomorphism classes of invertible $A$-modules under $\otimes$.
2. The group $\CaDiv(A)$ of *Cartier divisors* of $A$ is the group of invertible $A$-submodules of $K$, that is, the group of invertible fractional ideals of $A$.
:::

The following is then immediate from [Theorem 3](#thm3){: data-lid="9jfz3" }.

::: Corollary 6
For a Noetherian ring $A$, the following hold.

1. The function $\CaDiv(A) \rightarrow \Pic(A)$ sending an invertible $A$-submodule of $K$ to its isomorphism class is surjective, and its kernel is isomorphic to $K^\times/A^\times$.
2. $\CaDiv(A)$ is the abelian group generated by the invertible ideals of $A$.
:::
::: Proof
1. Surjectivity is the second part of [Theorem 3](#thm3){: data-lid="2ja9j" }. For any unit $x$ of $K$, $Ax\subseteq K$ is an invertible module that this function sends to $A$. Moreover, if two invertible submodules $M,N$ are isomorphic, then $M=xN$ for some $x\in K^\times$, and the claim about the kernel follows.
2. For any invertible fractional ideal $\mathfrak{A}$, the second and fourth parts of [Theorem 3](#thm3){: data-lid="g4h06" } show that $\mathfrak{A}^{-1}$ is also an invertible fractional ideal. By the second part of [Theorem 3](#thm3){: data-lid="xrdaz" } again, $\mathfrak{A}^{-1}$ contains a non-zerodivisor $a$ of $A$. Since $a \mathfrak{A}\subseteq A$, we have $\mathfrak{A}=a \mathfrak{A}\cdot (a)^{-1}$.
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995. 

---
