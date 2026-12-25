---
title: "Norms and Traces"
description: "We define the trace, norm, and characteristic polynomial of an element of an algebra over a commutative ring, and examine the properties of the trace and its relationship with matrix representations. We also prove a multiplicative formula for descending chains of submodules."
excerpt: "The norm and trace defined by elements of an algebra"

categories: [Math / Multilinear Algebra]
permalink: /en/math/multilinear_algebra/norms_and_traces
sidebar: 
    nav: "multilinear_algebra-en"

date: 2024-10-13
weight: 12
translated_at: 2026-06-01T19:00:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-24T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Definition of Norms and Traces

As always, let $A$ be a commutative ring, and this time let $E$ be a unital associative $A$-algebra. Then any $E$-module can be regarded as an $A$-module via restriction of scalars.

::: Definition 1
Let $M$ be an $E$-module that has a finite basis as an $A$-module. For any $\alpha\in E$, consider the $A$-module endomorphism

$$\alpha_M: x\mapsto \alpha x$$

The trace, determinant, and characteristic polynomial of $\alpha_M$ are called the *trace*, *norm*, and *characteristic polynomial* of $\alpha$, respectively, and are denoted by

$$\tr_{M/A}(\alpha)=\tr(\alpha_M),\qquad N_{M/A}(\alpha)=\det(\alpha_M),\qquad \chi_{M/A,\alpha}(\x)=\chi_{\alpha_M}(\x)$$
:::

From the properties of the trace and the determinant, we obtain

$$\tr_{M/A}(\alpha+\beta)=\tr_{M/A}(\alpha)+\tr_{M/A}(\beta),\qquad \tr_{M/A}(\alpha\beta)=\tr_{M/A}(\beta\alpha),\qquad N_{M/A}(\alpha\beta)=N_{M/A}(\alpha)N_{M/A}(\beta)$$

We also saw in earlier posts that these can be viewed as the trace, determinant, and characteristic polynomial of a matrix.

In particular, let $A'$ be a commutative $A$-algebra, and set $M'=A'\otimes_AM$ and $E'=A'\otimes_AE$. Then $M'$ is an $E'$-module, with a basis obtained by tensoring $1\in A'$ with an $A$-basis of $M$, so the matrix representation again shows that

$$\tr_{M'/A'}(1 \otimes \alpha) = \tr_{M/A}(\alpha) \cdot 1,\qquad N_{M'/A'}(1 \otimes \alpha) = N_{M/A}(\alpha) \cdot 1,\qquad\chi_{M'/A',1 \otimes \alpha}(\x) = \chi_{M/A,\alpha}(\x) \cdot 1
$$

In particular, when $A' = A[\x]$, we have

$$\chi_{M/A,\alpha}(\x) = N_{M[\x]/A[\x]}(\x - \alpha)$$

It is worth noting that these quantities depend only on the isomorphism class of $M$. Indeed, an $E$-module isomorphism from $M$ to $M'$ carries a basis of $M$ to a basis of $M'$, and the matrix of $\alpha_{M'}$ with respect to this basis is the same as the matrix of $\alpha_M$ with respect to the original basis. The following proposition can be proved in a similar way.

::: Proposition 2
Let

$$M = M_0 \supset M_1 \supset \cdots \supset M_r = \{0\}$$

be a decreasing sequence of submodules of an $E$-module $M$, and suppose that each $P_i := M_{i-1}/M_i$ has a finite basis as an $A$-module.

Then $M$ also has a finite basis as an $A$-module, and for all $\alpha \in E$, the formulas

$$\tr_{M/A}(\alpha) = \sum_{i=1}^r \tr_{P_i/A}(\alpha),\qquad
N_{M/A}(\alpha) = \prod_{i=1}^r N_{P_i/A}(\alpha),\qquad
\chi_{M/A,\alpha}(\x) = \prod_{i=1}^r \chi_{P_i/A,\alpha}(\x)$$

hold.
:::

::: Proof
Let $\mathcal{B}_i'$ be an $A$-basis of $P_i$. Lifting it gives a basis $\mathcal{B}_i$ of a supplementary $A$-submodule in $M_{i-1}$, and the union $\mathcal{B} = \bigcup \mathcal{B}_i$ is an $A$-basis of $M$. For each $\alpha \in E$, let $X_{ii}$ be the matrix of the endomorphism $\alpha_{P_i}$ with respect to $\mathcal{B}_i'$. Then the full matrix of $\alpha_M$

$$\alpha_M \sim
\begin{pmatrix}
X_{rr} & \ast  & \cdots & \ast  \\
0 & X_{r-1,r-1} & \cdots & \ast  \\
\vdots & \ddots & \ddots & \vdots \\
0 & \cdots & 0 & X_{11}
\end{pmatrix}$$

is block upper triangular with diagonal blocks $X_{ii}$. The trace is the sum of the traces of the diagonal blocks, the determinant is the product of their determinants, and the characteristic polynomial is the product of their characteristic polynomials, so the proposition follows.
:::

By the same principle, the following holds.

::: Proposition 3
Let $E, E'$ be $A$-algebras, and let $M$ and $M'$ be an $E$-module and an $E'$-module, respectively.  
Suppose that $M$ and $M'$ are free as $A$-modules, of ranks $n$ and $n'$, respectively. If we regard $M \otimes_A M'$ as an $E \otimes_A E'$-module, then for any $\alpha \in E$ and $\alpha' \in E'$, the formulas

$$\tr_{M \otimes M'/A}(\alpha \otimes \alpha') = \tr_{M/A}(\alpha) \cdot \tr_{M'/A}(\alpha'),\qquad N_{M \otimes M'/A}(\alpha \otimes \alpha') = N_{M/A}(\alpha)^{n'} \cdot N_{M'/A}(\alpha')^n$$

hold.
:::

The norm is essentially a determinant, and the determinant is a tool for deciding whether a matrix is invertible, so the following result is not surprising.

::: Proposition 4
Let $E$ be an $A$-algebra with a finite $A$-basis.  
An element $\alpha \in E$ is invertible if and only if $N_{E/A}(\alpha)$ is invertible in $A$.
:::
::: Proof
Suppose that $\alpha$ has an inverse $\alpha' \in E$. Then

$$N_{E/A}(\alpha)N_{E/A}(\alpha') = N_{E/A}(\alpha\alpha') = N_{E/A}(1) = 1$$

so $N_{E/A}(\alpha)$ is invertible in $A$.

Conversely, suppose that $N_{E/A}(\alpha)$ is invertible in $A$. Then the $A$-module endomorphism

$$h : x \mapsto \alpha x$$

has determinant $N_{E/A}(\alpha)$, which is invertible in $A$, so $h$ is bijective. Now choose $\alpha' \in E$ with $\alpha\alpha' = 1$. Then

$$h(\alpha'\alpha- 1) = \alpha\alpha'\alpha - \alpha = (\alpha\alpha' - 1)\alpha = 0$$

so $\alpha'\alpha = 1$, and $\alpha'$ is the inverse of $\alpha$.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.
