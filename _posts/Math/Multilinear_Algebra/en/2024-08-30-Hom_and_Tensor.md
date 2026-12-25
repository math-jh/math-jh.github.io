---
title: "Hom and the Tensor Product"
description: "We prove that split exact sequences remain exact after applying the Hom functor, and examine homomorphisms between Hom and tensor products of modules over a commutative ring. We then discuss traces and the trace map."
excerpt: "The Hom functor and split exact sequences, homomorphisms involving tensor products, and the trace map"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/hom_and_tensor
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-08-30
weight: 5
translated_at: 2026-06-01T16:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-23T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we examine $\Hom$ and the tensor product in a bit more detail. 

## Hom functor

We have seen that $\Hom_\lMod{A}(M,-)$ and $\Hom_{\lMod{A}}(-,N)$ are left exact functors, and we called $M$ and $N$ *projective* and *injective* modules, respectively, when these functors are exact. The following two propositions go in a somewhat different direction, showing that any *split* exact sequence remains exact after applying $\Hom$. 

::: Proposition 1
For a split exact sequence

$$0 \rightarrow M \overset{u}{\rightarrow} L \overset{v}{\rightarrow} N \rightarrow 0$$

and any $A$-module $K$, the induced sequence

$$0 \rightarrow \Hom_\lMod{A}(N,K) \rightarrow\Hom_\lMod{A}(L,K) \rightarrow\Hom_\lMod{A}(M,K) \rightarrow 0$$

is a split exact sequence. Conversely, if the above sequence is exact for every $K$, then the original exact sequence splits.
:::
::: Proof
The given exact sequence $0 \rightarrow M \rightarrow L \rightarrow N \rightarrow 0$ splits if and only if there exists a retraction $r:L \rightarrow M$. ([§Exact Sequences, ⁋Proposition 10](/en/math/multilinear_algebra/exact_sequences#prop10){: data-lid="fkmny" }) Now consider

$$\Hom_\lMod{A}(r, \id_K):\Hom_\lMod{A}(M,K) \rightarrow\Hom_\lMod{A}(L,K)$$

The equation $r\circ u=\id_M$ shows that $\Hom_\lMod{A}(u,\id_K)$ has a section, and applying [§Exact Sequences, ⁋Proposition 10](/en/math/multilinear_algebra/exact_sequences#prop10){: data-lid="z26zg" } again shows that the second sequence splits. 

For the converse, set $K=M$. From the short exact sequence

$$0 \rightarrow \Hom_\lMod{A}(N,M) \rightarrow \Hom_\lMod{A}(L,M) \rightarrow\Hom_\lMod{A}(M,M) \rightarrow 0$$

we see that there exists $f\in\Hom_\lMod{A}(L,M)$ such that $f\circ u=\id_M$, so applying [§Exact Sequences, ⁋Proposition 10](/en/math/multilinear_algebra/exact_sequences#prop10){: data-lid="44wri" } again completes the proof.
:::

Similarly, the following holds.

::: Proposition 2
For a split exact sequence

$$0 \rightarrow M \overset{u}{\rightarrow} L \overset{v}{\rightarrow} N \rightarrow 0$$

and any $A$-module $K$, the induced sequence

$$0 \rightarrow \Hom_\lMod{A}(K,M) \rightarrow\Hom_\lMod{A}(K,L) \rightarrow\Hom_\lMod{A}(K,N) \rightarrow 0$$

is a split exact sequence. Conversely, if the above sequence is exact for every $K$, then the original exact sequence splits.
:::

## Homomorphism $M^\ast\otimes_AN \rightarrow \Hom_{\rMod{A}}(M,N)$

For convenience, assume that $A$ is a commutative ring. Then $\lMod{A}=\rMod{A}$, so there is no need to distinguish between left and right $A$-modules. In this case we always write $\rMod{A}$, since it looks better as a subscript. Now for $A$-modules $M,N,L$, we can construct an $A$-module homomorphism

$$\nu:\Hom_{\rMod{A}}(M,L)\otimes_A N \rightarrow\Hom_{\rMod{A}}(M,L\otimes_AN)$$

More generally, for (not necessarily commutative) rings $A,B$, a left $A$-module $M$, a left $B$-module $N$, and an $(A,B)$-bimodule $L$, we can construct a $\mathbb{Z}$-module homomorphism

$$\Hom_{\lMod{A}}(M,L)\otimes_BN \rightarrow \Hom_{\lMod{A}}(M, L\otimes_BN)$$

(**[Bou]** II.4.2) 

To construct $\nu$, note that for any $u\in\Hom_{\rMod{A}}(M,L)$ and any $y\in N$, the formula

$$x\mapsto u(x)\otimes_Ay$$

defines an $A$-linear map from $M$ to $L\otimes_AN$. The function sending $(u,y)\in\Hom_{\rMod{A}}(M,L)\times N$ to this element of $\Hom_{\rMod{A}}(M, L\otimes_AN)$ is $A$-balanced, and therefore induces the $A$-linear map $\nu$ above.

::: Proposition 3
The map $\nu$ defined above has the following properties.

1. If $N$ is a projective $A$-module, then $\nu$ is injective. Moreover, if $N$ is finitely generated projective, then $\nu$ is bijective.
2. If $M$ is a finitely generated projective $A$-module, then $\nu$ is bijective.
:::

In particular, setting $L=A$ gives the following corollary.

::: Corollary 4
Let $M,N$ be arbitrary $A$-modules. If either $M$ or $N$ is a finitely generated projective $A$-module, then there exists an isomorphism

$$M^\ast \otimes_AN\cong \Hom_{\rMod{A}}(M,N)$$

:::

Setting $N=\Hom_{\rMod{A}}(M', L')$ instead gives the following corollary.

::: Corollary 5
There exists an $A$-linear map

$$\Hom_\rMod{A}(M,L)\otimes_A\Hom_\rMod{A}(M',L') \rightarrow \Hom_\rMod{A}(M\otimes M', L\otimes L')$$

and it is an isomorphism if one of the pairs

$$(M,M'),\quad (M,L),\quad (M',L')$$

consists of finitely generated projective $A$-modules.
:::

## Trace

We continue to assume that $A$ is a commutative ring. For any $A$-module $M$, the function

$$M^\ast\times M \rightarrow A;\qquad (\xi,x) \mapsto \langle x, \xi\rangle$$

is $A$-balanced, and therefore induces an $A$-linear map

$$\tau: M^\ast\otimes_A M \rightarrow A$$

Now if $M$ is a finitely generated projective $A$-module, then by [Corollary 4](#cor4){: data-lid="4jdz3" } we can identify the left-hand side with $\End_\rMod{A}(M)=\Hom_\rMod{A}(M,M)$, and $\tau$ thus uniquely determines an $A$-linear map from $\End_\rMod{A}(M)$ to $A$.

::: Definition 6
The map defined above is called the *trace map* and is denoted by $\tr$.
:::

Let $u\in\End_\rMod{A}(M)$ be arbitrary. Identifying $\End_\rMod{A}(M)$ with $M^\ast\otimes_AM$, we can write $u$ as a sum

$$\sum_i \xi_i\otimes_A x_i\tag{1}$$

for finitely many $\xi_i\in M^\ast, x_i\in M$. That this element corresponds to $u$ under [Corollary 4](#cor4){: data-lid="7ar8h" } means that

$$u(x)=\sum_i\langle x,\xi_i\rangle x_i\qquad\text{for all $x\in M$}\tag{2}$$

By the definition of the trace map, we then have

$$\tr(u)=\sum_i\langle x_i,\xi_i\rangle$$

In general, there may be infinitely many choices of $\xi_i\in M^\ast, x_i\in M$ satisfying (2), but this only reflects the fact that an element of $M^\ast\otimes_AM$ can be written in the form (1) in infinitely many ways. Since $\tau:M^\ast\otimes_AM \rightarrow A$ is well-defined, $\tr$ does not depend on this choice.

One can also check that $\tr$ is an $A$-linear map, and moreover the following holds.

::: Proposition 7
For any two finitely generated projective $A$-modules $M,N$ and $A$-linear maps $u:M \rightarrow N$, $v:N \rightarrow M$ between them, we have

$$\tr(u\circ v)=\tr(v\circ u)$$

:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
