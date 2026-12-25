---
title: "System of Parameters"
description: "We define systems of parameters in Noetherian local rings, discuss their existence, and prove how they relate to dimension. We then study flat morphisms and dimension, including going down for flat extensions."
excerpt: "Systems of parameters of a local ring and their relation to dimension"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/system_of_parameters
sidebar: 
    nav: "commutative_algebra-en"

date: 2025-01-19
weight: 17
translated_at: 2026-09-05T03:15:04+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-06T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## System of parameters

Combining [§Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="jfybw" } and [§Krull Dimension, ⁋Corollary 8](/en/math/commutative_algebra/Krull_dimension#cor8){: data-lid="a7vwh" } from the previous post, we obtain the following.

::: Corollary 1
Let $(A, \mathfrak{m})$ be a Noetherian local ring. Then $\dim A$ is the smallest $d$ satisfying the following condition:

> There exist $d$ elements $a_1,\ldots, a_d\in \mathfrak{m}$ such that $\mathfrak{m}^n\subseteq (a_1,\ldots, a_d)$ for all sufficiently large $n$.
:::
::: Proof
First, assume that $\mathfrak{m}^n\subseteq (a_1,\ldots, a_d)$. Then by [§The Jordan-Hölder Theorem, ⁋Corollary 8](/en/math/commutative_algebra/Jordan-Holder_theorem#cor8){: data-lid="a7utj" }, $\mathfrak{m}$ is minimal among the prime ideals containing $(a_1,\ldots, a_d)$. Therefore, by [§Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="jtvir" }, we have $\codim \mathfrak{m}\leq d$. 

Conversely, suppose that $\dim A=d$. The supremum $d$ is attained by a chain of prime ideals starting at $\mathfrak{m}$, so it is precisely $\codim \mathfrak{m}$. By [§Krull Dimension, ⁋Corollary 8](/en/math/commutative_algebra/Krull_dimension#cor8){: data-lid="97tva" }, we can therefore choose $a_1,\ldots, a_d$ so that $\mathfrak{m}$ is minimal among the primes containing $(a_1,\ldots, a_d)$. Then $\mathfrak{m}$ becomes the unique prime ideal of $A/(a_1,\ldots, a_d)$, so it must be precisely the nilradical of $A/(a_1,\ldots, a_d)$ ([§Properties of Localization, ⁋Corollary 8](/en/math/commutative_algebra/properties_of_localization#cor8){: data-lid="l97sy" }), and the claim follows. 
:::

::: Proposition 2
For a Noetherian local ring $(A, \mathfrak{m})$,

$$\dim_K(\mathfrak{m}/\mathfrak{m}^2) \ge \dim A$$

where $K = A/\mathfrak{m}$.
:::
::: Proof
Let $n=\dim_K(\mathfrak{m}/\mathfrak{m}^2)$, choose a basis of $\mathfrak{m}/\mathfrak{m}^2$, and lift its elements to $y_1,\ldots, y_n\in \mathfrak{m}$. Since $A$ is Noetherian, $\mathfrak{m}$ is finitely generated, and hence by the second part of [§Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="awz6r" }, $y_1,\ldots, y_n$ generate $\mathfrak{m}$. Then for any $k\geq 1$, we have $\mathfrak{m}^k\subseteq \mathfrak{m}=(y_1,\ldots, y_n)$, so by [Corollary 1](#cor1){: data-lid="k03gz" }, $\dim A\leq n$.
:::

We now make the following definition. 

::: definition Proposition–Definition 3 {#prop-def3}
Let $(A,\mathfrak{m})$ be a Noetherian local ring of Krull dimension $d$. For a family $a_1,\ldots, a_d$ of elements of $A$ and the ideal $\mathfrak{a}=(a_1,\ldots, a_d)$, the following are equivalent.

1. $\mathfrak{m}$ is minimal among the prime ideals containing $\mathfrak{a}$.
2. $\mathfrak{m}=\sqrt{\mathfrak{a}}$.
3. Some power of $\mathfrak{m}$ is contained in $\mathfrak{a}$. 
4. $\mathfrak{a}$ is an $\mathfrak{m}$-primary ideal. 

If these conditions hold, we call $a_1,\ldots, a_d$ a *system of parameters* of $A$, and call $\mathfrak{a}$ a *parameter ideal*.

More generally, for a finitely generated $A$-module $M$ of Krull dimension $d$, we call $a_1,\ldots, a_d$ a *system of parameters* of $M$ if the $A$-module $M/\mathfrak{a}M$ has finite length, and call $\mathfrak{a}$ a *parameter ideal* of $M$. 
:::

The equivalence of these conditions was already established in the previous post and the corollary above. Moreover, for a local ring $(A, \mathfrak{m})$, since

$$d=\dim A=\codim \mathfrak{m}$$

generating a parameter ideal $\mathfrak{a}$ of $A$ always requires at least $d$ elements by [§Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="kl744" }. 

For a parameter ideal $\mathfrak{a}$ of an $A$-module $M$, the equivalence between the first and second conditions of [§The Jordan-Hölder Theorem, ⁋Corollary 6](/en/math/commutative_algebra/Jordan-Holder_theorem#cor6){: data-lid="y31hd" } shows that $M/\mathfrak{a}M$ has finite length if and only if all sufficiently high powers of $\mathfrak{m}$ annihilate $M/\mathfrak{a}M$. That is, we must have $\mathfrak{m}^k M \subseteq \mathfrak{a}M$, from which we see that the two definitions agree when $A$ itself is viewed as an $A$-module. In a similar way, our earlier results relating ideals and dimension of a ring carry over to parameter ideals of a module. For this, we first need the following simple lemmas.

::: Lemma 4
For a Noetherian ring $A$, a finitely generated $A$-module $M$, and an ideal $\mathfrak{a}$ of $A$, we have

$$\sqrt{\ann(M/\mathfrak{a}M)}=\sqrt{\mathfrak{a}+\ann(M)}$$
:::
::: Proof
By [§Properties of Localization, ⁋Corollary 8](/en/math/commutative_algebra/properties_of_localization#cor8){: data-lid="y7jbo" }, it suffices to show that a prime ideal contains $\ann(M/\mathfrak{a}M)$ if and only if it contains $\mathfrak{a}+\ann(M)$. By [§Localization, ⁋Proposition 5](/en/math/commutative_algebra/localization#prop5){: data-lid="1w7kd" }, a prime ideal $\mathfrak{p}$ contains $\ann(M/\mathfrak{a}M)$ if and only if $(M/\mathfrak{a}M)_\mathfrak{p}\neq 0$. By [§Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="e93g8" }, we have $(M/\mathfrak{a}M)_\mathfrak{p}=M_\mathfrak{p}/\mathfrak{a}M_\mathfrak{p}\neq 0$ if and only if $M_\mathfrak{p}\neq 0$ and $\mathfrak{a}A_\mathfrak{p}\subseteq \mathfrak{p}A_\mathfrak{p}$. By [§Localization, ⁋Proposition 5](/en/math/commutative_algebra/localization#prop5){: data-lid="mmkq9" } again, this is equivalent to $\mathfrak{p}\supseteq \ann(M)$ and $\mathfrak{p}\supseteq \mathfrak{a}$, that is, to $\mathfrak{p}\supseteq \mathfrak{a}+\ann(M)$.
:::

We also have the following.

::: Lemma 5
For a short exact sequence of $A$-modules

$$0 \rightarrow M' \overset{u}{\rightarrow} M \overset{v}{\rightarrow} M'' \rightarrow  0$$

we have $\ann(M)\subseteq \ann(M')\cap \ann(M'')$.
:::
::: Proof
Let $a\in\ann(M)$. For any $x'\in M'$, we have $u(ax')=au(x')=0$, and since $u$ is injective, it follows that $ax'=0$, so $a\in\ann(M')$.

Similarly, for any $x''\in M''$, since $v$ is surjective, there exists $x\in M$ such that $v(x)=x''$. Then $ax''=av(x)=v(ax)=0$, so $a\in\ann(M'')$.
:::

We can now prove the following proposition.

::: Proposition 6
For a Noetherian local ring $(A,\mathfrak{m})$, an ideal $\mathfrak{a}$ of $A$, and a finitely generated $A$-module $M$, the following hold.

1. The following are equivalent:
  - $M/\mathfrak{a}M$ has finite length. 
  - $(\mathfrak{a}+\ann(M))\supseteq \mathfrak{m}^n$ for all sufficiently large $n$.
  - The $A$-module $A/(\mathfrak{a}+\ann(M))$ has finite length.
2. For a short exact sequence of $A$-modules 
    
    $$0 \rightarrow M' \rightarrow M \rightarrow M'' \rightarrow 0$$

    $M/\mathfrak{a}M$ has finite length if and only if both $M'/\mathfrak{a}M'$ and $M''/\mathfrak{a}M''$ have finite length.
3. $\dim M$ is the smallest natural number $d$ such that $M/\mathfrak{b}M$ has finite length for some ideal $\mathfrak{b}\subseteq\mathfrak{m}$ generated by $d$ elements. 
:::
::: Proof
1. First, suppose that $M/\mathfrak{a}M$ has finite length. By the argument following [Proposition–Definition 3](#prop-def3){: data-lid="i2ceh" }, all sufficiently high powers of $\mathfrak{m}$ annihilate $M/\mathfrak{a}M$. Combining this with [Lemma 4](#lem4){: data-lid="pq3zi" }, we have
    
    $$\mathfrak{m}\subseteq \sqrt{\ann(M/\mathfrak{a}M)}=\sqrt{\mathfrak{a}+\ann(M)}$$

    so $\mathfrak{m}^n\subseteq(\mathfrak{a}+\ann(M))$ for sufficiently large $n$.  
    Now assume the second condition. For sufficiently large $n$, the product $\mathfrak{m}^n$ of maximal ideals annihilates the $A$-module $A/(\mathfrak{a}+\ann(M))$, so by the equivalence of the first and second conditions of [§The Jordan-Hölder Theorem, ⁋Corollary 6](/en/math/commutative_algebra/Jordan-Holder_theorem#cor6){: data-lid="1ecwu" }, $A/(\mathfrak{a}+\ann(M))$ has finite length.  
    The last equivalence is clear from the inclusion

    $$\mathfrak{m}\subseteq \sqrt{\mathfrak{a}+\ann(M)}=\sqrt{\ann(M/\mathfrak{a}M)}$$

2. Suppose $M/\mathfrak{a}M$ has finite length. By the first part, $\mathfrak{m}^n\subseteq \mathfrak{a}+\ann(M)$ for sufficiently large $n$, and since $\ann(M)\subseteq \ann(M')\cap \ann(M'')$ by [Lemma 5](#lem5){: data-lid="pt0g8" }, the same inclusion holds for $M'$ and $M''$. Thus, again by the first part, $M'/\mathfrak{a}M'$ and $M''/\mathfrak{a}M''$ have finite length. Conversely, applying $A/\mathfrak{a}\otimes-$ gives the exact sequence
    
    $$M'/\mathfrak{a}M' \rightarrow M/ \mathfrak{a}M \rightarrow M''/\mathfrak{a}M'' \rightarrow 0$$

    from which we see that if $M'/\mathfrak{a}M'$ and $M''/\mathfrak{a}M''$ have finite length, then so does $M/\mathfrak{a}M$.
3. By definition, $\dim M=\dim A/\ann(M)$, so this is clear from the first part and [§Krull Dimension, ⁋Corollary 8](/en/math/commutative_algebra/Krull_dimension#cor8){: data-lid="vrks6" }. 
:::

::: Corollary 7
Let $(A, \mathfrak{m})$ be a Noetherian local ring and $M$ a finitely generated $A$-module. Then for any $a\in \mathfrak{m}$, we have

$$\dim M/ aM \geq \dim M-1$$
:::
::: Proof
By definition, $\dim M/aM=d$ means that the ring $A/\ann(M/aM)$ has dimension $d$. By [Corollary 1](#cor1){: data-lid="qu4ce" }, $A/\ann(M/aM)$ then has a parameter ideal $\mathfrak{a}=(a_1,\ldots, a_d)$ generated by $d$ elements, and by the first part of [Proposition 6](#prop6){: data-lid="vo9n5" }, this is also a parameter ideal of $M/aM$. Since 

$$\frac{M/aM}{\mathfrak{a}(M/aM)}\cong \frac{M}{((a)+\mathfrak{a})M}=\frac{M}{(a,a_1,\ldots, a_d)M}$$

has finite length, $(a,a_1,\ldots, a_d)$ is an ideal generated by $d+1$ elements such that $M/(a,a_1,\ldots, a_d)M$ has finite length. Therefore, $\dim M\leq 1+d$ by the third part of [Proposition 6](#prop6){: data-lid="8uyqf" }. 
:::

## Flat Morphisms and Dimension

By the definition of dimension, [§Integral Extensions and Ideals, ⁋Proposition 1](/en/math/commutative_algebra/lying_over_and_going_up#prop1){: data-lid="q0oh7" } is essential for comparing the dimensions of $A$ and $B$ via a ring homomorphism $\phi: A \rightarrow B$. The following lemma serves a similar purpose, but it produces prime ideals in the opposite direction. 

::: Lemma 8 (Going down for flat extensions)
Let $\phi: A \rightarrow B$ be a ring homomorphism between Noetherian rings that makes $B$ a flat $A$-module. Let $\mathfrak{p}_2\subseteq\mathfrak{p}_1\subseteq A$ be prime ideals, and let $\mathfrak{q}_1$ be a prime ideal of $B$ with $\phi^{-1}\mathfrak{q}_1=\mathfrak{p}_1$. Then there exists a prime ideal $\mathfrak{q}_2\subseteq \mathfrak{q}_1$ of $B$ such that $\phi^{-1}\mathfrak{q}_2=\mathfrak{p}_2$. 
:::
::: Proof
Applying $A/\mathfrak{p}_2\otimes_A-$ to $\phi: A \rightarrow B$, we obtain the ring homomorphism

$$\phi\otimes_A\id_{A/\mathfrak{p}_2}: A/\mathfrak{p}_2\cong A\otimes_A A/\mathfrak{p}_2 \rightarrow B\otimes_A A/\mathfrak{p}_2\cong B/\mathfrak{p}_2B$$

which is flat because $\phi$ is. We may therefore assume that $\mathfrak{p}_2=0$ and that $A$ is an integral domain. Then by [§Flatness, ⁋Corollary 3](/en/math/commutative_algebra/flatness#cor3){: data-lid="q4at1" }, $\phi$ must map non-zerodivisors of $A$ to non-zerodivisors of $B$. 

By [\[Set Theory\] §Axiom of Choice, ⁋Theorem 4](/en/math/set_theory/axiom_of_choice#thm4){: data-lid="p8rhs" }, there exists a minimal prime ideal $\mathfrak{q}_2$ contained in $\mathfrak{q}_1$. Viewing $B$ as a module over itself, we have $\ann B=0$, so $\mathfrak{q}_2\in \Ass B$ by the first part of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="v5n57" }, and by the second part of that theorem, $\mathfrak{q}_2$ consists entirely of zerodivisors. By the property of $\phi$ observed above, it follows that $\phi^{-1}(\mathfrak{q}_2)=0$. 
:::

Carrying $B/\mathfrak{p}_2B$ through the above proof without this reduction, we see that $\mathfrak{q}_2$ can be chosen to be minimal among the prime ideals contained in $\mathfrak{q}_1$ and containing $\mathfrak{p}_2 B$. 

We then obtain the following.

::: Theorem 9
If $\phi:(A,\mathfrak{m}) \rightarrow (B, \mathfrak{n})$ is a local homomorphism between Noetherian local rings, then

$$\dim B\leq \dim A +\dim B/\mathfrak{m}B$$

and equality holds if $\phi$ makes $B$ a flat $A$-module.
:::
::: Proof
For convenience, let $\dim A=d$ and $e=\dim B/\mathfrak{m}B$. By [Corollary 1](#cor1){: data-lid="qskd6" }, there exist $a_1,\ldots, a_d$ such that $\mathfrak{m}^s\subseteq (a_1,\ldots, a_d)$ for all sufficiently large $s$, and similarly there exist $b_1,\ldots, b_e\in B$ such that $\mathfrak{n}^t\subseteq \phi(\mathfrak{m})B+(b_1,\ldots, b_e)$ for all sufficiently large $t$. Then

$$\mathfrak{n}^{st}=(\mathfrak{n}^t)^s\subseteq (\phi(\mathfrak{m})B+(b_1,\ldots, b_e))^s\subseteq \phi(\mathfrak{m}^s)B+(b_1,\ldots, b_e)\subseteq (\phi(a_1),\ldots, \phi(a_d), b_1,\ldots, b_e)$$

so $\dim B\leq d+e$ by [§Krull Dimension, ⁋Theorem 7](/en/math/commutative_algebra/Krull_dimension#thm7){: data-lid="csrva" }. 

Now assume that $\phi:A \rightarrow B$ makes $B$ a flat $A$-module; we show the reverse inequality. Considering a chain of prime ideals that gives the dimension of $B/\phi(\mathfrak{m})B$, we find a prime ideal $\mathfrak{q}$ of $B$ such that $\dim \mathfrak{q}=\dim B/\phi(\mathfrak{m})B$; in particular, $\mathfrak{q}$ is minimal among the prime ideals containing $\phi(\mathfrak{m})B$. By the inequality

$$\dim B\geq\dim \mathfrak{q}+\codim \mathfrak{q}=\dim B/\phi(\mathfrak{m})B+\codim \mathfrak{q}$$

it remains to show that $\codim \mathfrak{q}\geq\dim A$. By definition $\phi^{-1}(\mathfrak{q})=\mathfrak{m}$, so by [Lemma 8](#lem8){: data-lid="uo96i" }, for every chain of prime ideals of $A$

$$\mathfrak{m}\supseteq \mathfrak{p}_1\supseteq \mathfrak{p}_2\supseteq\cdots$$

starting at $\mathfrak{m}$, there exists a chain of prime ideals of $B$

$$\mathfrak{q}\supseteq \mathfrak{q}_1\supseteq \mathfrak{q}_2\supseteq\cdots$$

starting at $\mathfrak{q}$. This gives the desired inequality. 
:::

The following corollaries are easily obtained from the theorem above. 

::: Corollary 10
Let $(A, \mathfrak{m})$ be a Noetherian local ring and $\widehat{A}$ the completion of $A$ at $\mathfrak{m}$. Then $\dim A=\dim \widehat{A}$.
:::

::: Corollary 11
The following hold.

1. For a field $\mathbb{K}$, $\dim \mathbb{K}[\x_1,\ldots, \x_r]=r$. 
2. For any Noetherian ring $A$, $\dim A[\x]=1+\dim A$.
3. For any prime ideal $\mathfrak{p}$ of a Noetherian ring $A$, there exists a prime ideal $\mathfrak{q}$ of $A[\x]$ satisfying $\mathfrak{q}\cap A=\mathfrak{p}$, and if $\mathfrak{q}$ is maximal among such prime ideals, then $\dim A[\x]_\mathfrak{q}=1+\dim A_\mathfrak{p}$. 
:::


---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995. 

-------
