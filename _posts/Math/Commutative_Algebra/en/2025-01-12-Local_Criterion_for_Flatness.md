---
title: "Flatness and Localization"
description: "We discuss a criterion for a finitely generated module over a Noetherian local ring to be flat, showing that it suffices to check flatness at the maximal ideal."
excerpt: "The local criterion for flatness, which looks only at the maximal ideal"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/local_criterion_for_flatness
sidebar: 
    nav: "commutative_algebra-en"

date: 2025-01-12
weight: 13

toc: false
translated_at: 2026-09-02T03:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-06T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we looked at several criteria for an $A$-module $M$ to be flat. In this post, we study such a criterion over a Noetherian local ring $(A, \mathfrak{m})$. The following theorem shows that, for a finitely generated module over a local Noetherian $A$-algebra $(E, \mathfrak{n})$ satisfying $\mathfrak{m}E\subseteq \mathfrak{n}$, it suffices to check [§Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="u4swn" } for the maximal ideal alone.

::: Theorem 1
Fix a Noetherian local ring $(A, \mathfrak{m})$, and let $(E, \mathfrak{n})$ be a local Noetherian $A$-algebra satisfying $\mathfrak{m}E\subseteq \mathfrak{n}$. Then a finitely generated $E$-module $M$ is a flat $A$-module if and only if $\Tor_1^A(A/\mathfrak{m}, M)=0$.
:::
::: Proof
If $M$ is a flat $A$-module, then $\Tor_1^A(A/\mathfrak{m}, M)=0$ is precisely the content of [§Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="71ut0" }, so it suffices to show the converse.

Assume the given condition. By [§Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="dlrn0" } again, it suffices to show that the multiplication map $m:\mathfrak{a}\otimes_AM \rightarrow M$ is injective for every ideal $\mathfrak{a}$ of $A$. Let $x\in \mathfrak{a}\otimes_AM$ be an element of the kernel $\ker m$; we show that $x=0$. The $E$-module structure on $M$ induces a natural $E$-module structure on $\mathfrak{a}\otimes_AM$, and the assumption $\mathfrak{m}E\subseteq \mathfrak{n}$ implies that

$$\mathfrak{m}^n(\mathfrak{a}\otimes_AM )\subseteq \mathfrak{n}^n(\mathfrak{a}\otimes_AM)$$	 

for every $n$. Since these are finitely generated $E$-modules, part 1 of [§Blowup Algebras, ⁋Corollary 8](/en/math/commutative_algebra/blowup_algebra#cor8){: data-lid="s00rk" } gives an element $a\in \mathfrak{n}$ such that $(1-a)(\bigcap \mathfrak{n}^n(\mathfrak{a}\otimes_AM))=0$. Since $E$ is a local ring, $1-a$ is a unit, so

$$\bigcap \mathfrak{m}^n(\mathfrak{a}\otimes_AM)=\bigcap \mathfrak{n}^n(\mathfrak{a}\otimes_AM)=0$$

Therefore, to show that $x=0$, it suffices to show that $x\in \mathfrak{m}^n(\mathfrak{a}\otimes_AM)$ for every $n$. Now $\mathfrak{m}^n(\mathfrak{a}\otimes_AM)$ can be identified with $(\mathfrak{m}^n \mathfrak{a})\otimes_AM$. Applying [§Blowup Algebras, ⁋Lemma 7](/en/math/commutative_algebra/blowup_algebra#lem7){: data-lid="nv2j6" } to the $\mathfrak{m}$-stable filtration

$$\mathfrak{m}\supseteq \mathfrak{m}^2\supseteq\cdots$$

and $M'=\mathfrak{a}$, we see that the filtration

$$\mathfrak{m}\cap \mathfrak{a}\supseteq \mathfrak{m}^2 \cap\mathfrak{a}\supseteq\cdots$$

is also $\mathfrak{m}$-stable. Hence there exists an $N$ such that

$$\mathfrak{m}^{m+i}\cap \mathfrak{a}=\mathfrak{m}^i(\mathfrak{m}^m\cap \mathfrak{a})$$

for all $m>N$ and all $i$. Thus, given any $n$, choosing $t>N+n$ gives

$$\mathfrak{m}^t\cap \mathfrak{a}=\mathfrak{m}^n(\mathfrak{m}^{t-n}\cap \mathfrak{a})\subseteq \mathfrak{m}^n \mathfrak{a}$$

so instead of showing that $x\in (\mathfrak{m}^n\mathfrak{a})\otimes_AM$ for every $n$, we may show that $x\in (\mathfrak{m}^t\cap \mathfrak{a})\otimes_AM$ for every $t$.

Applying $-\otimes_AM$ to the short exact sequence

$$0 \rightarrow \mathfrak{m}^t\cap \mathfrak{a} \rightarrow \mathfrak{a} \rightarrow \frac{\mathfrak{a}}{\mathfrak{m}^t\cap \mathfrak{a}} \rightarrow 0$$

we obtain the exact sequence

$$(\mathfrak{m}^t\cap \mathfrak{a})\otimes_AM \rightarrow \mathfrak{a}\otimes_AM \rightarrow \frac{\mathfrak{a}}{\mathfrak{m}^t\cap \mathfrak{a}}\otimes_AM \rightarrow 0$$

so it suffices to show that the image of $x$ in $(\mathfrak{a}/\mathfrak{m}^t\cap \mathfrak{a})\otimes_AM$ is $0$. Consider the commutative diagram

{% diagram Math/Commutative_Algebra/Local_Criterion_for_Flatness-1.svg width="9.45em" alt="inclusions" %}

and the commutative diagram obtained by applying $-\otimes_AM$ to it:

{% diagram Math/Commutative_Algebra/Local_Criterion_for_Flatness-2.svg width="16.50em" alt="trick" %}

The left map $\mathfrak{a}\otimes_AM \rightarrow M$ is the multiplication map $m$, so the composition in the $\llcorner$ direction sends $x\in\ker m$ to $0$. Therefore it suffices to show that the right map $(\mathfrak{a}/(\mathfrak{m}^t\cap \mathfrak{a}))\otimes_AM \rightarrow (A/\mathfrak{m}^t)\otimes_AM$ is injective. This map is induced by $\mathfrak{a}/(\mathfrak{m}^t\cap \mathfrak{a}) \rightarrow A/\mathfrak{m}^t$, which under the isomorphism

$$\frac{\mathfrak{a}}{\mathfrak{m}^t\cap \mathfrak{a}}\cong \frac{\mathfrak{a}+\mathfrak{m}^t}{\mathfrak{m}^t}$$

is precisely the first map in the short exact sequence

$$0 \rightarrow \frac{\mathfrak{a}+\mathfrak{m}^t}{\mathfrak{m}^t} \rightarrow \frac{A}{\mathfrak{m}^t}\rightarrow \frac{A}{\mathfrak{a}+\mathfrak{m}^t} \rightarrow 0$$

By the $\Tor$ long exact sequence

$$\cdots \Tor_1^A(A/(\mathfrak{a}+\mathfrak{m}^t), M) \rightarrow \frac{\mathfrak{a}+\mathfrak{m}^t}{\mathfrak{m}^t}\otimes_AM \rightarrow \frac{A}{\mathfrak{m}^t}\otimes_AM \rightarrow$$

it remains to show that $\Tor_1^A(A/(\mathfrak{a}+\mathfrak{m}^t), M)=0$.

Since $A/(\mathfrak{a}+\mathfrak{m}^t)$ is annihilated by $\mathfrak{m}^t$ and $\mathfrak{m}^t$ is finitely generated, $A/(\mathfrak{a}+\mathfrak{m}^t)$ has finite length. It is therefore enough to show, more generally, that $\Tor_1^A(N, M)=0$ for every $A$-module $N$ of finite length.

We proceed by induction on the length. If $N$ has length $1$, then the argument following [§The Jordan-Hölder Theorem, ⁋Definition 1](/en/math/commutative_algebra/Jordan-Holder_theorem#def1){: data-lid="rlgxq" } shows that $N=A/\mathfrak{m}$, so $\Tor_1^A(N, M)=0$ is exactly the hypothesis of the theorem. Now let $N$ be an $A$-module of finite length and let $N'$ be any nonzero proper submodule of $N$. The $\Tor$ long exact sequence associated with the exact sequence

$$0 \rightarrow N' \rightarrow N \rightarrow N/N' \rightarrow 0$$

is

$$\cdots \rightarrow\Tor_1^A(N', M) \rightarrow \Tor_1^A(N, M) \rightarrow \Tor_1^A(N/N', M) \rightarrow \cdots$$

By the inductive hypothesis, $\Tor_1^A(N', M)=\Tor_1^A(N/N',M)=0$, and the desired result follows.
:::

If $M$ is a flat $A$-module, then for any $A/(a)$-module $N$ we have

$$(M/aM)\otimes_{A/(a)}N=(A/(a)\otimes_A M)\otimes_{A/(a)} N\cong M\otimes_AN$$

so $M/aM$ is a flat $A/(a)$-module without any further conditions. In [Corollary 3](#cor3){: data-lid="ouck5" }, we prove the converse of this claim under the assumptions of [Theorem 1](#thm1){: data-lid="a42b0" }. For this, we first need the following lemma.

::: Lemma 2
Let $M$ be an $A$-module, and suppose that $a\in A$ is a non-zerodivisor on both $A$ and $M$. Then for any $A/(a)$-module $N$,

$$\Tor_i^{A/(a)}(N, M/aM)=\Tor_i^A(N,M)$$

holds.
:::
::: Proof
Consider a free resolution

$$\cdots \rightarrow F_2 \rightarrow F_1 \rightarrow F_0\tag{1}$$

of the $A$-module $M$. By definition, the $i$-th homology of the chain complex

$$\cdots \rightarrow N\otimes_A F_2 \rightarrow N\otimes_AF_1 \rightarrow N\otimes_A F_0$$

is $\Tor_i^A(M,N)$. Now consider the complex

$$\cdots \rightarrow F_2/aF_2 \rightarrow F_1/aF_1 \rightarrow F_0/aF_0 \rightarrow M/aM \rightarrow 0\tag{2}$$

obtained by applying $A/(a)\otimes_A-$ to (1). Since the homology of this complex is given by

$$\Tor_i^A(A/(a), M)=\begin{cases} M/aM&\text{if $i=0$}\\ 0&\text{otherwise}\end{cases}$$

it is a free resolution of $M/aM$. We may therefore compute $\Tor_i^{A/(a)}(N, M/aM)$ using (2), and the isomorphism

$$N\otimes_{A/(a)} F_i/aF_i=N\otimes_{A/(a)} ((A/(a))\otimes_A F_i)\cong N\otimes_A F_i$$

gives the desired result.
:::

This lemma allows us to prove the following.

::: Corollary 3
Fix a Noetherian local ring $(A, \mathfrak{m})$, and let $(E, \mathfrak{n})$ be a local Noetherian $A$-algebra satisfying $\mathfrak{m}E\subseteq \mathfrak{n}$. If $a\in \mathfrak{m}$ is a non-zerodivisor both on $A$ and on a finitely generated $E$-module $M$, then $M$ is a flat $A$-module if and only if $M/aM$ is a flat $A/(a)$-module.
:::
::: Proof
Suppose $M/aM$ is a flat $A/(a)$-module. The residue field of $A/(a)$ is $A/\mathfrak{m}$, so the assumption gives

$$\Tor_1^{A/(a)}(A/\mathfrak{m}, M/aM)=0$$

By [Lemma 2](#lem2){: data-lid="84lc7" }, it follows that $\Tor_1^A(A/\mathfrak{m}, M)=0$. Therefore, by [Theorem 1](#thm1){: data-lid="88cwf" }, $M$ is a flat $A$-module.
:::

[Corollary 3](#cor3){: data-lid="m4ivn" } essentially cuts by an element of the base. The following version, which instead cuts by an element on the fiber side, is used to lift flatness from the fiber toward the base.

::: Corollary 4
Fix a Noetherian local ring $(A, \mathfrak{m})$, and let $(E, \mathfrak{n})$ be a local Noetherian $A$-algebra satisfying $\mathfrak{m}E\subseteq \mathfrak{n}$. Let $M$ be a finitely generated $E$-module that is flat as an $A$-module, and let $f\in \mathfrak{n}$. If the image of $f$ is a non-zerodivisor on $M/\mathfrak{m}M$, then $f$ is a non-zerodivisor on $M$ and $M/fM$ is a flat $A$-module. In particular, if the images of $f_1,\ldots, f_r\in \mathfrak{n}$ form a regular sequence on $M/\mathfrak{m}M$, then $f_1,\ldots, f_r$ form a regular sequence on $M$ and $M/(f_1,\ldots, f_r)M$ is a flat $A$-module.
:::
::: Proof
For convenience, write $\kappa=A/\mathfrak{m}$, and let $K$ be the kernel and $C=M/fM$ the cokernel of $\times f:M \rightarrow M$.

Applying $-\otimes_A\kappa$ to the exact sequence 

$$0 \rightarrow K \rightarrow M \rightarrow fM \rightarrow 0$$

we see that $M\otimes_A\kappa \rightarrow fM\otimes_A\kappa$ is surjective. Composing this with the map $fM\otimes_A\kappa \rightarrow M\otimes_A\kappa$ induced by the inclusion $fM\hookrightarrow M$ gives precisely multiplication by $f$ on $M\otimes_A\kappa=M/\mathfrak{m}M$. This composition is injective by assumption, so $M\otimes_A\kappa \rightarrow fM\otimes_A\kappa$ is also injective, and hence an isomorphism. In particular, $fM\otimes_A\kappa \rightarrow M\otimes_A\kappa$ is injective as well.

Now apply the long exact sequence of $\Tor^A_\bullet(\kappa, -)$ to the exact sequence 

$$0 \rightarrow fM \rightarrow M \rightarrow C \rightarrow 0$$

Since $M$ is flat, $\Tor_1^A(\kappa, M)=0$ ([§Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="qhjtw" }), and therefore

$$0 \rightarrow \Tor_1^A(\kappa, C) \rightarrow fM\otimes_A\kappa \rightarrow M\otimes_A\kappa$$

is exact. We saw above that the right-hand morphism is injective, so $\Tor_1^A(\kappa, C)=0$. Since $C$ is a finitely generated $E$-module, $C=M/fM$ is a flat $A$-module by [Theorem 1](#thm1){: data-lid="qkffy" }.

It remains to show that $K=0$. Let $N$ be any $A$-module, and compute $\Tor_i^A(N, C)$ using a projective resolution of $N$. Since $C$ is flat, $-\otimes_AC$ is exact, so $\Tor_i^A(N, C)$ vanishes for $i\geq 1$. Likewise, $\Tor_1^A(N,M)=0$. The long exact sequence of $0 \rightarrow fM \rightarrow M \rightarrow C \rightarrow 0$ then contains

$$0=\Tor_2^A(N,C) \rightarrow \Tor_1^A(N, fM) \rightarrow \Tor_1^A(N,M)=0$$

so $\Tor_1^A(N, fM)=0$, and by [§Flatness, ⁋Proposition 1](/en/math/commutative_algebra/flatness#prop1){: data-lid="5azxb" }, $fM$ is also a flat $A$-module. Therefore the sequence obtained by applying $-\otimes_A\kappa$ to $0 \rightarrow K \rightarrow M \rightarrow fM \rightarrow 0$ is exact on the left as well, so $K\otimes_A\kappa \rightarrow M\otimes_A\kappa$ is injective. Its image is the kernel of $M\otimes_A\kappa \rightarrow fM\otimes_A\kappa$, which is zero because this morphism is an isomorphism. Hence $K\otimes_A\kappa=K/\mathfrak{m}K=0$. Since $K$ is a finitely generated $E$-module and $\mathfrak{m}K\subseteq \mathfrak{n}K$, Nakayama's lemma ([§Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="a4xpd" }) gives $K=0$.

The final claim is obtained by induction on $r$. We saw above that $M/f_1M$ is a flat $A$-module, and since

$$(M/f_1M)/\mathfrak{m}(M/f_1M)=(M/\mathfrak{m}M)/f_1(M/\mathfrak{m}M)$$

the images of $f_2,\ldots, f_r$ form a regular sequence on this quotient, so the same argument can be repeated.
:::

## Rees algebra

::: Definition 5
For a ring $A$ and an ideal $\mathfrak{a}$, the *Rees algebra* is

$$A[\mathfrak{a}t]=\bigoplus_{n=0}^\infty \mathfrak{a}^n t^n\subseteq A[t]$$

In the same setting, the *extended Rees algebra* is defined by

$$A[\mathfrak{a}t, t^{-1}]=\bigoplus_{n=-\infty}^\infty \mathfrak{a}^nt^n\subseteq A[t, t^{-1}]$$

Here we adopt the convention that $\mathfrak{a}^n=A$ for $n\leq 0$.
:::

If $A$ is an algebra over a field $\mathbb{K}$, then the extended Rees algebra contains $t^{-1}$ and is therefore a $\mathbb{K}[t^{-1}]$-algebra. In this case the following holds.

::: Proposition 6
Fix a field $\mathbb{K}$, a $\mathbb{K}$-algebra $A$, and an ideal $\mathfrak{a}$ of $A$, and write $R=A[\mathfrak{a}t, t^{-1}]$. Then the extended Rees algebra $R$ is a flat $\mathbb{K}[t^{-1}]$-module. Moreover, if $\bigcap \mathfrak{a}^i=0$, then all elements of the form $1-t^{-1}s$ ($s\in R$) are non-zerodivisors in $R$.
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.
