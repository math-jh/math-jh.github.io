---
title: "Étale Algebras"
description: "We define étale algebras over a field and characterize them via diagonalizable algebras. We examine the degree of an algebra under field extension and the associated vector space isomorphisms, and also cover the separable degree and Dedekind's corollary."
excerpt: "Étale algebras over a field and their characterization via diagonalizable algebras"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/etale_algebras
sidebar: 
    nav: "field_theory-en"

date: 2025-05-11
weight: 5
translated_at: 2026-05-31T05:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-08T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Let $A$ be a $\mathbb{K}$-algebra and $\mathbb{L}/\mathbb{K}$ a field extension. The set $\Hom_\mathbb{K}(A, \mathbb{L})$ of $\mathbb{K}$-linear maps between these $\mathbb{K}$-vector spaces is a $\mathbb{K}$-vector space, and via the isomorphism

$$\Hom_\mathbb{K}(A,\mathbb{L})\cong\Hom_\mathbb{K}(A, \mathbb{K}\otimes_\mathbb{K}\mathbb{L})\cong\Hom_\mathbb{K}(A, \mathbb{K})\otimes_\mathbb{K}\mathbb{L}=A^\ast\otimes_\mathbb{K}\mathbb{L}$$

it can also be regarded as an $\mathbb{L}$-vector space. ([\[Multilinear Algebra\] §Hom and the Tensor Product, ⁋Proposition 3](/en/math/multilinear_algebra/hom_and_tensor#prop3){: data-lid="ltvqw" })

Let us change the order of this process slightly and consider the dual $(A_{(\mathbb{L})})^\ast$ of $A_{(\mathbb{L})}=\mathbb{L}\otimes_\mathbb{K}A$ (as an $\mathbb{L}$-vector space). The Hom-tensor adjunction gives

$$(A_{(\mathbb{L})})^\ast=\Hom_\mathbb{L}(\mathbb{L}\otimes_\mathbb{K}A, \mathbb{L})\cong\Hom_\mathbb{K}(A, \Hom_\mathbb{L}(\mathbb{L}, \mathbb{L}))\cong\Hom_\mathbb{K}(A, \mathbb{L})$$

and hence isomorphisms of $\mathbb{L}$-vector spaces

$$(A_{(\mathbb{L})})^\ast=\Hom_\mathbb{L}(A_{(\mathbb{L})}, \mathbb{L})\cong\Hom_\mathbb{K}(A,\mathbb{L})\cong A^\ast\otimes_\mathbb{K}\mathbb{L}$$

In particular, if $A$ is finite-dimensional as a $\mathbb{K}$-vector space, then $A^\ast$ is a $\mathbb{K}$-vector space of the same dimension, and therefore $A_{(\mathbb{L})}$ and $A_{(\mathbb{L})}^\ast$ are also $\mathbb{L}$-vector spaces of the same dimension. This gives the equality

$$[A_{(\mathbb{L})}:\mathbb{L}]=\dim_\mathbb{L}A_{(\mathbb{L})}=\dim_\mathbb{L} (A_{(\mathbb{L})})^\ast=\dim_\mathbb{K}A=[A:\mathbb{K}]$$

from which we extract the key ideas of this post.

1. The extension degree $[A:\mathbb{K}]$ behaves well under change of the base field.
2. To compute the extension degree $[A:\mathbb{K}]$, it suffices to take any extension $\mathbb{L}/\mathbb{K}$ and compute the dimension of $\Hom_\mathbb{K}(A,\mathbb{L})$.

The following theorem is related to the second idea and helps us compute the dimension of $\Hom_\mathbb{K}(A,\mathbb{L})$, which is what we are interested in.

::: Theorem 1
Let $\mathbb{L}/\mathbb{K}$ be an extension and $A$ a $\mathbb{K}$-algebra. Then $\Hom_{\Alg{\mathbb{K}}}(A,\mathbb{L})$ is a free subset of the $\mathbb{L}$-vector space $\Hom_\mathbb{K}(A, \mathbb{L})$.
:::
::: Proof
It suffices to show that any finite subset $\{u_1,\ldots, u_n\}$ of $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ is linearly independent. We use induction on $n$. The case $n=0$ is trivial, so assume $n \geq 1$.

Suppose that for elements $u_1,\ldots, u_n$ of $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$, the elements $\alpha_1,\ldots,\alpha_n$ of $\mathbb{L}$ satisfy

$$\sum_{i=1}^{n} \alpha_i u_i = 0$$

Then for $x,y\in A$, the computation

$$\sum_{i=1}^{n-1} \alpha_i(u_i(x) - u_n(x)) u_i(y) = \sum_{i=1}^{n} \alpha_i u_i(xy) - u_n(x) \sum_{i=1}^{n} \alpha_i u_i(y) = 0$$

shows that

$$\sum_{i=1}^{n-1} \alpha_i(u_i(x) - u_n(x)) u_i = 0$$

By the induction hypothesis, the coefficients $\alpha_i(u_i(x)-u_n(x))$ in this equation must all be $0$. Since $u_1,\ldots, u_n$ are all distinct, these coefficients can vanish for every $x$ only if $\alpha_i=0$ for all $i=1,\ldots, n-1$. Substituting this back into the original equation, we see that $\alpha_n$ must also be $0$.
:::

The theorem itself is not so surprising. Take, for instance, $\Hom_\mathbb{K}(\mathbb{K},\mathbb{K})$ and its subset $\Hom_{\Alg{\mathbb{K}}}(\mathbb{K},\mathbb{K})$. For any $\lambda\in \mathbb{K}$, the function

$$x\mapsto \lambda x$$

is always a $\mathbb{K}$-linear map. For it to be a $\mathbb{K}$-algebra homomorphism, however, the equation $\lambda(xy)=\lambda(x)\lambda(y)$ must hold, which forces $\lambda^2=\lambda$. Therefore $\Hom_{\Alg{\mathbb{K}}}(\mathbb{K},\mathbb{K})$ consists of the single element $\id$.

In any case, the theorem gives the inequality

$$\lvert\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})\rvert\leq \dim_\mathbb{L}\Hom_\mathbb{K}(A,\mathbb{L})=[A:\mathbb{K}]$$

In particular, we obtain the following two corollaries.

::: Corollary 2
Fix a monoid $\Gamma$ and a field $\mathbb{L}$, and let $X$ be the set of homomorphisms from $\Gamma$ to $\mathbb{L}^\times$. Then $X$ is a free subset of the $\mathbb{L}$-vector space $\mathbb{L}^\Gamma$ of functions from $\Gamma$ to $\mathbb{L}$.
:::
::: Proof
Consider the monoid algebra $A=\mathbb{L}\Gamma$ and its canonical basis $(e_\gamma)_{\gamma\in\Gamma}$.

By a generalization of [\[Algebraic Structures\] §Algebras, ⁋Proposition 6](/en/math/algebraic_structures/algebras#prop6){: data-lid="lgpkb" }, there is a bijection between $X$ and $\Hom_\mathbb{L}(A,\mathbb{L})$, so the claim follows immediately from [Theorem 1](#thm1){: data-lid="pdcbe" }.
:::

::: Corollary 3 (Dedekind)
For two extensions $\mathbb{L}/\mathbb{K}$ and $\mathbb{M}/\mathbb{K}$, the set of morphisms from $\mathbb{M}$ to $\mathbb{L}$ is free over $\mathbb{L}$. In particular, if $\mathbb{M}/\mathbb{K}$ is a finite degree extension, then this set has at most $[\mathbb{M}:\mathbb{K}]$ elements.
:::
::: Proof
Apply [Theorem 1](#thm1){: data-lid="l0e4f" } with $A=\mathbb{M}$. The second claim is obvious because $\Hom_\mathbb{K}(\mathbb{M},\mathbb{L})$ is an $\mathbb{L}$-vector space of dimension $[\mathbb{M}:\mathbb{K}]$.
:::

If $\mathbb{K}$ is infinite, these homomorphisms are even *algebraically independent*.

::: Theorem 4
Let $\mathbb{K}$ be an infinite field, $\mathbb{L}/\mathbb{K}$ an extension, and $A$ a $\mathbb{K}$-algebra. Let $u_1,\ldots, u_n:A \rightarrow \mathbb{L}$ be distinct $\mathbb{K}$-algebra homomorphisms. If a polynomial $f\in \mathbb{L}[\x_1,\ldots, \x_n]$ satisfies $f(u_1,\ldots, u_n)=0$ identically, then $f=0$.
:::
::: Proof
Let $B$ be the subset of $\mathbb{L}^n$ consisting of the elements of the form $(u_1(x), \dots, u_n(x))$. By [Theorem 1](#thm1){: data-lid="3c12m" }, there is no nonzero $(\alpha_1,\ldots, \alpha_n)$ satisfying

$$\sum_{i=1}^n\alpha_i u_i(x)=0$$

for all $x\in A$. In other words, if we define a bilinear pairing $B\times \mathbb{L}^n \rightarrow \mathbb{L}$ by

$$\bigl((u_1(x),\cdots, u_n(x)), (\alpha_1,\ldots, \alpha_n)\bigr) \mapsto \sum_{i=1}^n \alpha_iu_i(x)$$

then the induced map $\mathbb{L}^n\rightarrow B^\ast$ is injective, and it follows that $B$ generates $\mathbb{L}^n$. Therefore there exist elements $a_j\in A$ such that the $n\times n$ matrix $(u_i(a_j))$ is invertible.

Now define a polynomial $g \in \mathbb{L}[\y_1,\ldots, \y_n]$ by

$$g(\y_1, \ldots, \y_n) = f\left( \sum_{j=1}^n u_1(a_j)\y_j, \ldots, \sum_{j=1}^n u_n(a_j)\y_j \right)$$

Substituting arbitrary elements $y_i\in \mathbb{K}$ and setting $x=\sum_{i=1}^n a_iy_i$, we have

$$g(y_1, \dots, y_n) = f(u_1(x), \dots, u_n(x)) = 0$$

so $g(y_1,\ldots, y_n)=0$ by the hypothesis on $f$. Since $\mathbb{K}$ is infinite, $g$ must be identically $0$. If $(v_{ij})$ denotes the inverse matrix of $(u_i(a_j))$, then

$$f(\x_1,\ldots, \x_n)=g\left(\sum_{j=1}^n v_{1j}\x_j, \dots, \sum_{j=1}^n v_{nj}\x_j \right)$$

and therefore $f$ is also identically $0$.
:::

## Étale Algebras

::: Definition 5
A $\mathbb{K}$-algebra $A$ is *diagonalizable* if there exists a $\mathbb{K}$-algebra isomorphism $A\cong \mathbb{K}^n$ for some $n\geq 0$. If $\mathbb{L}/\mathbb{K}$ is an extension for which there exists an $\mathbb{L}$-algebra isomorphism $A_{(\mathbb{L})}\cong \mathbb{L}^n$ for some $n\geq 0$, we say that this extension *diagonalizes* $A$. If some extension $\mathbb{L}/\mathbb{K}$ diagonalizes $A$, we call $A$ an *étale algebra*.
:::

A diagonalizable algebra is useful in that its extension degree $[A:\mathbb{K}]$ is well defined. By the first key idea stated at the beginning of this post, étale algebras are just as useful.

We begin with the following characterization of diagonalizable algebras.

::: Proposition 6
For a $\mathbb{K}$-algebra $A$ of finite degree $n$, the following are all equivalent. 

1. $A$ is diagonalizable. 
2. $A$ has a basis $(e_1,\ldots, e_n)$ such that $e_i^2=e_i$, and $e_ie_j=0$ for $i\neq j$. 
3. The $\mathbb{K}$-algebra homomorphisms from $A$ to $\mathbb{K}$ generate $A^\ast$. 
4. Every $A$-module decomposes as a direct sum of submodules that are one-dimensional over $\mathbb{K}$. 
:::
::: Proof
The equivalence of the first two conditions follows immediately from the multiplication on $\mathbb{K}^n$. Moreover, the $n$ projections from $\mathbb{K}^n$ to $\mathbb{K}$ are $\mathbb{K}$-algebra homomorphisms, so these conditions imply the third.

Conversely, assume the third condition, and choose a basis $u_1,\ldots, u_n$ from among the $\mathbb{K}$-algebra homomorphisms generating $A^\ast$. One can show that $x\mapsto (u_i(x))$ is a $\mathbb{K}$-algebra isomorphism from $A$ to $\mathbb{K}^n$, so the first three conditions are all equivalent.

It remains to show that the fourth condition is equivalent to these. Assume the second condition, and let $M$ be an arbitrary $A$-module. Considering the $A$-endomorphisms of $M$ defined by $x\mapsto e_ix$, we see that $M$ is the direct sum of the $e_iM$, from which the fourth condition follows. Conversely, if the fourth condition holds, then in particular $A$ itself is an internal direct sum of one-dimensional $\mathbb{K}$-vector spaces, and one can verify that the resulting basis satisfies the second condition. 
:::

The fourth condition in particular gives some justification for calling $A$ *diagonalizable*. The following corollary tells us when the set $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ of [Theorem 1](#thm1){: data-lid="fix6z" } is a *basis*. 

::: Corollary 7
Let $\mathbb{L}/\mathbb{K}$ be a field extension and $A$ a finite degree $\mathbb{K}$-algebra, and consider the set $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ of $\mathbb{K}$-algebra homomorphisms $A \rightarrow \mathbb{L}$. Then equality holds in 

$$\lvert \Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})\rvert \leq [A:\mathbb{K}]$$

if and only if $A$ is diagonalized by $\mathbb{L}$, and in this case $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ is a basis of $\Hom_\mathbb{K}(A,\mathbb{L})$. 
:::

::: Proof
We already know that $\dim_\mathbb{L}\Hom_\mathbb{K}(A,\mathbb{L})=\dim_\mathbb{K}A$, and by [Theorem 1](#thm1){: data-lid="n96uv" } $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ is a free subset of $\Hom_\mathbb{K}(A,\mathbb{L})$. The inequality is therefore obvious, and equality holds only when $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ is a basis of $\Hom_\mathbb{K}(A,\mathbb{L})$. 

The $\mathbb{L}$-vector space isomorphism $\Hom_\mathbb{K}(A,\mathbb{L}) \rightarrow (A_{(\mathbb{L})})^\ast$ sends the subset $\Hom_\Alg{\mathbb{K}}(A, \mathbb{L})$ to the set $\Hom_\Alg{\mathbb{L}}(A_{(\mathbb{L})}, \mathbb{L})$ of algebra homomorphisms $A_{(\mathbb{L})} \rightarrow \mathbb{L}$. By the third equivalent condition of [Proposition 6](#prop6){: data-lid="g11br" }, this set $\Hom_\Alg{\mathbb{L}}(A_{(\mathbb{L})}, \mathbb{L})$ generates $(A_{(\mathbb{L})})^\ast$ if and only if $A$ is diagonalized by $\mathbb{L}$, which yields the desired result.
:::

That is, if $A$ is an étale algebra, then the extension degree of $A$ over $\mathbb{K}$ equals the number of elements of $\Hom_{\Alg{\mathbb{K}}} (A, \mathbb{L})$. A closer look at the proof shows that what we are really computing in this way is $[A_{(\mathbb{L})}:\mathbb{L}]$ for an extension $\mathbb{L}/\mathbb{K}$ that diagonalizes $A$. From this perspective, the following holds.

::: Proposition 8
For a $\mathbb{K}$-algebra $A$, the following are all equivalent.

1. $A$ is étale.  
2. There exists a finite degree extension that diagonalizes $A$.  
3. $\overline{\mathbb{K}}/\mathbb{K}$ diagonalizes $A$.
:::

::: Proof
Assume the first condition. Let $n=[A:\mathbb{K}]$, and suppose that $\mathbb{L}/\mathbb{K}$ diagonalizes $A$. By [Corollary 7](#cor7){: data-lid="4nkxj" }, $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ has $n$ elements. For any $u\in \Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ we obviously have $[u(A):\mathbb{K}]\leq n$, so the subextension $\mathbb{L}'$ of $\mathbb{L}$ generated by the images of the elements of $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$ has finite degree over $\mathbb{K}$. Since there are $n$ distinct homomorphisms from $A$ to $\mathbb{L}'$, it follows, again by [Corollary 7](#cor7){: data-lid="9rfo6" }, that $\mathbb{L}'$ diagonalizes $A$.

The second condition implies the third because any finite degree extension $\mathbb{L}/\mathbb{K}$ can be viewed as a subextension of $\overline{\mathbb{K}}$, and the third implies the first by definition.
:::

The finiteness in the next proposition justifies the name étale.

::: Proposition 9
An étale $\mathbb{K}$-algebra $A$ has only finitely many subalgebras and ideals. Moreover, any extension that diagonalizes $A$ also diagonalizes the subalgebras and quotient algebras of $A$, and therefore every subalgebra and quotient algebra of $A$ is étale.
:::

::: Proof
It suffices to show that $\mathbb{K}^n$ has only finitely many subalgebras and ideals, and that its subalgebras and quotient algebras are diagonalizable.

Let $(e_1, \dots, e_n)$ be the canonical basis of $\mathbb{K}^n$, let $A$ be a subalgebra of $\mathbb{K}^n$, and let $v_1,\ldots, v_n$ be the restrictions to $A$ of the projection maps $\mathbb{K}^n \rightarrow \mathbb{K}$. The intersection of their kernels is $0$, so the $v_i$ generate $A^\ast$ (as a $\mathbb{K}$-vector space), and therefore $A$ is diagonalizable.

Thus every subalgebra of $A$ is also diagonalizable, and so must have a basis satisfying the second condition of [Proposition 6](#prop6){: data-lid="fmqxm" }. However, the idempotents of $\mathbb{K}^n$ are precisely the elements $e_I=\sum_{i\in I} e_i$ for subsets $I$ of $\{1,\ldots, n\}$, and these satisfy $e_Ie_J=e_{I\cap J}$. Hence there are at most as many families of idempotents satisfying the second condition as there are partitions of $\{1,\ldots, n\}$, and therefore $\mathbb{K}^n$ has only finitely many subalgebras.

Similarly, letting $\mathfrak{a}_I$ be the subspace of $\mathbb{K}^n$ with basis $(e_i)_{i\in I}$, we can show that there are only finitely many ideals, and the diagonalizability of $\mathbb{K}^n/\mathfrak{a}_I$ can also be shown using [Proposition 6](#prop6){: data-lid="18aun" }.
:::

## Separable Degree

Before looking further into the properties of étale algebras, we introduce a useful notion. The set $\Hom_{\Alg{\mathbb{K}}}(A, \mathbb{L})$, which first appeared in [Theorem 1](#thm1){: data-lid="p0owb" }, has played an important role so far. Fix a commutative $\mathbb{K}$-algebra $A$ of finite degree, and for any extension $\mathbb{L}/\mathbb{K}$ define the natural number $h(\mathbb{L})=\lvert \Hom_{\Alg{\mathbb{K}}}(A,\mathbb{L})\rvert$. We know that the inequality

$$h(\mathbb{L})\leq [A:\mathbb{K}]=n$$

always holds. Moreover, by the third condition of [Proposition 8](#prop8){: data-lid="5o0qw" }, if equality holds for some $\mathbb{L}$, then it must also hold for $h(\overline{\mathbb{K}})$. Motivated by this, we make the following definition.

::: Definition 10
The natural number $h(\overline{\mathbb{K}})$ is called the *separable degree* of $A$ and is denoted by $[A:\mathbb{K}]_s$. 
:::

Of course, for this to be well-defined, the value must not depend on the choice of $\overline{\mathbb{K}}$. This is a consequence of the following lemma. 

::: Lemma 11
Fix an algebraic closure $\Omega$ of $\mathbb{K}$. Then for any extension $\mathbb{L}/\mathbb{K}$, we have $h(\mathbb{L})\leq h(\Omega)$. 
:::
::: Proof
Let $\mathbb{L}'$ be the algebraic closure of $\mathbb{K}$ in $\mathbb{L}$. For any homomorphism $u:A \rightarrow \mathbb{L}$, we have

$$[u(A):\mathbb{K}]\leq n$$

so $u(A)$ is an algebraic extension and is thus contained in $\mathbb{L}'$. It follows that $h(\mathbb{L}')=h(\mathbb{L})$. 

On the other hand, by [§Algebraic Closure, ⁋Proposition 11](/en/math/field_theory/algebraically_closed_extensions#prop11){: data-lid="32jrt" }, $\mathbb{L}'$ is isomorphic to a subextension of $\Omega$, and therefore

$$h(\mathbb{L})=h(\mathbb{L}')\leq h(\Omega)$$

holds. 
:::

If $\mathbb{L}$ is algebraically closed, we can interchange the roles of $\mathbb{L}$ and $\Omega$, so equality must hold, and therefore [Definition 10](#def10){: data-lid="sjw47" } is well-defined. The separable degree has the following basic properties. 

::: Proposition 12
The following hold. 

1. For any finite degree $\mathbb{K}$-algebras $A,B$, we have $[A\otimes_\mathbb{K}B:\mathbb{K}]_s=[A:\mathbb{K}]_s[B:\mathbb{K}]_s$. 
2. For any extension $\mathbb{K}'/\mathbb{K}$ and any finite degree $\mathbb{K}$-algebra $A$, we have $[A_{(\mathbb{K}')}:\mathbb{K}']_s=[A:\mathbb{K}]_s$. 
3. For any finite degree extension $\mathbb{K}'/\mathbb{K}$ and any finite degree $\mathbb{K}'$-algebra $A'$, we have $[A':\mathbb{K}]_s=[A':\mathbb{K}']_s[\mathbb{K}':\mathbb{K}]_s$. 
:::
::: Proof
1. Fix an algebraic closure $\mathbb{L}$ of $\mathbb{K}$ and consider the three sets
    
    $$\Hom_\Alg{\mathbb{K}}(A, \mathbb{L}),\qquad \Hom_\Alg{\mathbb{K}}(B, \mathbb{L}),\qquad \Hom_\Alg{\mathbb{K}}(A\otimes_\mathbb{K}B, \mathbb{L})$$

    The claim is then clear from the fact that the map

    $$\Hom_\Alg{\mathbb{K}}(A,\mathbb{L})\times \Hom_\Alg{\mathbb{K}}(B, \mathbb{L}) \rightarrow \Hom_\Alg{\mathbb{K}}(A\otimes_\mathbb{K}B,\mathbb{L}); (u,v)\mapsto u\otimes v$$

    is a bijection. 
2. Let $\mathbb{L}$ be an algebraic closure of $\mathbb{K}'$. Then the formula
    
    $$\bar{u}(x) = u(1 \otimes x) \quad (x \in A)$$
    
    defines a bijection between the set of $\mathbb{K}'$-algebra homomorphisms $u$ and the set of $\mathbb{K}$-algebra homomorphisms $\bar{u}$. Therefore the equality holds.
3. Again let $\mathbb{L}$ be an algebraic closure of $\mathbb{K}'$, and consider the two sets $\Hom_{\Alg{\mathbb{K}}}(\mathbb{K}', \mathbb{L})$, $\Hom_\Alg{\mathbb{K}}(A', \mathbb{L})$. The sets
    
    $$\Hom_\Alg{\mathbb{K}}(A', \mathbb{L})_u=\left\{v\in \Hom_{\Alg{\mathbb{K}}}(A', \mathbb{L})\mid\text{$v(x.1)=u(x)$ for all $x\in \mathbb{K}'$}\right\}$$

    defined for each $u\in\Hom_{\Alg{\mathbb{K}}}(\mathbb{K}', \mathbb{L})$ give the partition 

    $$\Hom_\Alg{\mathbb{K}}(A', \mathbb{L})=\bigsqcup_{u\in \Hom_\Alg{\mathbb{K}}(\mathbb{K}', \mathbb{L})} \Hom_\Alg{\mathbb{K}}(A', \mathbb{L})_u$$

    For each fixed $u$, since $\mathbb{L}$ is an algebraic closure of $\mathbb{K}'$, the set $\Hom_\Alg{\mathbb{K}}(A', \mathbb{L})_u$ has $[A':\mathbb{K}']_s$ elements by definition. This gives the desired equality. 
:::

In this language, [Corollary 7](#cor7){: data-lid="422f2" } translates as follows. 

::: Proposition 13
For a finite degree commutative $\mathbb{K}$-algebra $A$, we have $[A:\mathbb{K}]_s\leq [A:\mathbb{K}]$, and equality holds when $A$ is an étale algebra. 
:::

Combining this with [Proposition 12](#prop12){: data-lid="577cy" }, we obtain the following corollary.

::: Corollary 14
The following hold.

1. For any two finite degree commutative $\mathbb{K}$-algebras $A,B$, the algebra $A\otimes_\mathbb{K}B$ is étale if and only if both $A$ and $B$ are étale.
2. For any extension $\mathbb{K}'/\mathbb{K}$, a finite degree $\mathbb{K}$-algebra $A$ is étale if and only if $A_{(\mathbb{K}')}$ is étale.
3. For any extension $\mathbb{K}'/\mathbb{K}$ and any finite degree $\mathbb{K}'$-algebra $A'$, the algebra $A'$ is étale over $\mathbb{K}$ if and only if $A'$ is étale over $\mathbb{K}'$ and $\mathbb{K}'$ is étale over $\mathbb{K}$.
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.
