---
title: "Primary Decomposition"
description: "We study the primary decomposition of finitely generated modules over Noetherian rings. We define primary and coprimary submodules and prove their properties."
excerpt: "Primary decomposition of modules over Noetherian rings, and Noether's lemma"

categories: [Math / Commutative Algebra]
permalink: /en/math/commutative_algebra/primary_decomposition
sidebar: 
    nav: "commutative_algebra-en"

date: 2024-10-17
weight: 7
translated_at: 2026-08-27T14:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-04T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we assume that $A$ is Noetherian and that $M$ is a finitely generated $A$-module.

## Primary Submodules

::: Definition 1
A submodule $N$ of $M$ is a *primary submodule* if $\Ass(M/N)$ consists of a single prime ideal. If $\Ass(M/N)=\{\mathfrak{p}\}$, we call $N$ a $\mathfrak{p}$-primary submodule. If $\Ass(M)$ consists of a single prime ideal, we call $M$ a *coprimary submodule*.
:::

That is, if $M/N$ is a coprimary module, then $N$ is a primary submodule. Also, by [§Associated Primes, ⁋Lemma 5](/en/math/commutative_algebra/associated_primes#lem5){: data-lid="vg2nc" }, any finite intersection of $\mathfrak{p}$-primary submodules is $\mathfrak{p}$-primary.

Coprimary modules can be characterized as follows.

::: Proposition 2
For a ring $A$, a prime ideal $\mathfrak{p}$, and a nonzero $A$-module $M$, the following are equivalent.

1. The $A$-module $M$ is a $\mathfrak{p}$-coprimary module.
2. $\mathfrak{p}$ is minimal among the prime ideals containing $\ann(M)$, and elements not in $\mathfrak{p}$ are not zero divisors on $M$.
3. For some $k$, $\mathfrak{p}^k$ annihilates $M$, and elements not in $\mathfrak{p}$ are not zero divisors on $M$.
:::
::: Proof
First, suppose the first condition holds. By definition, $\mathfrak{p}$ is the unique associated prime ideal of $M$. By the first result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="l2d21" }, $\mathfrak{p}$ must be minimal among the prime ideals containing $\ann(M)$, and by the second result, elements outside $\mathfrak{p}$ are not zero divisors on $M$.

Next, suppose the second condition holds. Since elements of $A\setminus \mathfrak{p}$ are not zero divisors on $M$, it suffices to prove the claim for the localization $M_\mathfrak{p}$. That is, we may assume that $(A, \mathfrak{p})$ is a local ring. Since $\mathfrak{p}$ is minimal over $\ann(M)$, [§Properties of Localization, ⁋Corollary 8](/en/math/commutative_algebra/properties_of_localization#cor8){: data-lid="z8jwb" } gives $\sqrt{\ann(M)}=\mathfrak{p}$. Since $A$ is Noetherian, $\mathfrak{p}$ is finitely generated, and some power of each generator belongs to $\ann(M)$. Choosing $k$ larger than the sum of these exponents, we obtain $\mathfrak{p}^k\subseteq \ann(M)$.

Finally, suppose the third condition holds. Then $\mathfrak{p}$ is clearly minimal among the prime ideals containing $\ann M$, so by the first result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="kplxr" }, $\mathfrak{p}$ is an associated prime ideal of $M$. Moreover, no element outside $\mathfrak{p}$ is a zero divisor, so by the second result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="j3wu6" }, every associated prime is contained in $\mathfrak{p}$. That is, $\mathfrak{p}$ is the unique associated prime ideal of $M$.
:::

## Primary Decomposition

Our goal in this post is to prove the following theorem.

::: Theorem 3 (Primary decomposition)
Every proper submodule $M'$ of $M$ is an intersection of primary submodules. That is, we can write $M'=\bigcap_{k=1}^n M_k$ for some prime ideals $\mathfrak{p}_1,\ldots, \mathfrak{p}_n$ and $\mathfrak{p}_k$-primary submodules $M_k$. This is called a *primary decomposition*, and the following hold.

1. Every associated prime of $M/M'$ is one of the $\mathfrak{p}_k$.
2. If no $M_k$ is redundant in the expression for $M'$, then the $\mathfrak{p}_i$ are precisely the associated primes of $M/M'$.
3. If $M'$ cannot be expressed using fewer $M_k$, then the associated primes of $M/M'$ are precisely the $\mathfrak{p}_k$, one for each index. If moreover $\mathfrak{p}_i$ is minimal among the prime ideals containing the annihilator ideal of $M/M'$, then $M_i/M'$ equals the kernel of $M/M' \rightarrow (M/M')_{\mathfrak{p}_i}$, and hence $M_i$ is determined by $M'$ and $\mathfrak{p}_i$ alone.
4. Given a minimal primary decomposition and a multiplicative subset $S$ of $A$, let $\mathfrak{p}_1,\ldots, \mathfrak{p}_m$ be the prime ideals that do not meet $S$. Then
    
    $$S^{-1}M'=\bigcap_{i=1}^m S^{-1}M_i$$

    is a minimal primary decomposition of $S^{-1}M'$ over $S^{-1}A$.
:::

In particular, consider the third result of [Theorem 3](#thm3){: data-lid="m1mg4" } when $M=A$ and $M'=\mathfrak{a}$ is an ideal of $A$. The prime ideals that are minimal with respect to inclusion among those containing $\mathfrak{a}$ are called the *minimal prime ideals* of $\mathfrak{a}$. When $\mathfrak{a}=(0)$, we simply call them the minimal prime ideals of $A$.

To prove the theorem, we first define the irreducible decomposition of a module.

::: Definition 4
A proper submodule $N$ of an $A$-module $M$ is *irreducible* if there are no $N_1,N_2\supsetneq N$ such that $N=N_1\cap N_2$.
:::

The following lemma then holds.

::: Lemma 5 (Noether)
Every proper submodule of $M$ is an intersection of irreducible submodules.
:::
::: Proof
Suppose not. Since $M$ is Noetherian, we can choose a submodule $N$ that is maximal among the proper submodules that are not intersections of irreducible submodules. Then $N$ is not irreducible, so $N=N_1\cap N_2$ for some $N_1,N_2\supsetneq N$. If $N_1=M$, then $N=N_2$, contradicting $N_2\supsetneq N$, and the case $N_2=M$ is similar. Hence $N_1,N_2$ are both proper submodules. By the maximality of $N$, both $N_1,N_2$ are intersections of irreducible submodules, and therefore so is $N$, which is a contradiction.
:::

Thus every proper submodule $M'$ of $M$ has an *irreducible decomposition*

$$M'=\bigcap_{k=1}^n M_k,\qquad \text{$M_k$ irreducible}$$

::: Lemma 6
The irreducible decomposition above is a primary decomposition.
:::
::: Proof
It suffices to show that any irreducible submodule $P$ is a primary submodule, or equivalently, that $M/P$ is a coprimary submodule. Since $P$ is a proper submodule, $M/P\neq 0$, so $\Ass(M/P)$ is nonempty by the first result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="ff37b" }. Suppose, then, for contradiction that $M/P$ has two distinct associated primes $\mathfrak{p},\mathfrak{q}$. Then $M/P$ has submodules isomorphic to $A/\mathfrak{p}$ and $A/\mathfrak{q}$, respectively. By definition, every nonzero element of $A/\mathfrak{p}$ has annihilator $\mathfrak{p}$, and every nonzero element of $A/\mathfrak{q}$ has annihilator $\mathfrak{q}$, so the two submodules have only $0$ in common. That is, the zero submodule $0$ of $M/P$ is reducible. It follows that $P$ is a reducible submodule of $M$, which is a contradiction.
:::

Therefore every proper submodule of $M$ has a primary decomposition. It remains to prove the other parts of [Theorem 3](#thm3){: data-lid="wdw5i" }. As in the proof of the preceding lemma, it suffices to prove them for $M/M'$, so we may assume without loss of generality that $M'=0$.

::: Proof (Theorem 3)
For the first result, let

$$0=\bigcap_{k=1}^n M_k$$

be a primary decomposition of the zero submodule $0$ of $M$. Generalizing the exact sequence of [\[Multilinear Algebra\] §Exact Sequences, ⁋Proposition 7](/en/math/multilinear_algebra/exact_sequences#prop7){: data-lid="alqlt" }, we have

$$M\subseteq \bigoplus_{k=1}^n M/M_k$$

so by [§Associated Primes, ⁋Lemma 5](/en/math/commutative_algebra/associated_primes#lem5){: data-lid="9djk7" }, every prime in $\Ass M$ is one of the $\mathfrak{p}_k$.

For the second result, the assumption means that for each $j$ we have

$$\bigcap_{k\neq j} M_k\neq 0$$

Since $M_j\cap \bigcap_{k\neq j}M_k=0$, we have

$$\bigcap_{k\neq j} M_k=\left(\bigcap_{k\neq j} M_k\right)\bigg/\left(M_j\cap \bigcap_{k\neq j}M_k\right)\cong \left(\bigcap_{k\neq j} M_k + M_j\right)\bigg/M_j\subseteq M/M_j$$

so $\bigcap_{k\neq j} M_k$ is $\mathfrak{p}_j$-coprimary. The desired result follows.

We now prove the third result. Since an intersection of $\mathfrak{p}$-primary submodules is again $\mathfrak{p}$-primary, the given condition forces the $\mathfrak{p}_k$ to be distinct prime ideals. Now suppose that the $\mathfrak{p}_k$ are minimal among those containing the annihilator ideal. We must show that $M_k$ is determined by $M$ and $\mathfrak{p}_k$ alone. By [§Localization, ⁋Proposition 5](/en/math/commutative_algebra/localization#prop5){: data-lid="ezwzm" }, the kernel of $\varepsilon: M \rightarrow M_{\mathfrak{p}_k}$ consists of the elements $x$ such that $sx=0$ for some $s\in A\setminus \mathfrak{p}_k$, so it is determined by $M$ and $\mathfrak{p}_k$ alone. It therefore suffices to show that the kernel of $\varepsilon$ is $M_k$.

Consider the commutative diagram

{% diagram Math/Commutative_Algebra/Primary_Decomposition-1.svg width="11.84em" alt="injective" %}

Since the kernel of $M \rightarrow M/M_k$ is $M_k$, it suffices to show that $M_{\mathfrak{p}_k}\rightarrow (M/M_k)_{\mathfrak{p}_k}$ and $M/M_k \rightarrow (M/M_k)_{\mathfrak{p}_k}$ are both injective. The injectivity of $M/M_k \rightarrow (M/M_k)_{\mathfrak{p}_k}$ is immediate from the fact that $M_k$ is $\mathfrak{p}_k$-primary. For the other map, recall from the proof of the first result that

$$M \rightarrow \bigoplus_{k=1}^n M/M_k$$

is injective, and therefore its localization

$$M_{\mathfrak{p}_k} \rightarrow \left(\bigoplus_{k=1}^n M/M_k\right)_{\mathfrak{p}_k} $$

is also injective. For each $j\neq k$, the module $M/M_j$ is $\mathfrak{p}_j$-coprimary, and by minimality $\mathfrak{p}_j$ cannot be contained in $\mathfrak{p}_k$, so $(M/M_j)_{\mathfrak{p}_k}=0$. Thus the localized map is precisely $M_{\mathfrak{p}_k}\rightarrow (M/M_k)_{\mathfrak{p}_k}$, and the desired result follows.

Finally, we prove the fourth result. Since localization is an exact functor ([§Properties of Localization, ⁋Proposition 2](/en/math/commutative_algebra/properties_of_localization#prop2){: data-lid="fktau" }), it commutes with finite intersections, and therefore $0=\bigcap_{k=1}^n S^{-1}M_k$. As in the statement, let $\mathfrak{p}_1,\ldots, \mathfrak{p}_m$ be the only prime ideals that do not meet $S$. Suppose that $\mathfrak{p}_j\cap S\neq\emptyset$. Since $M/M_j$ is $\mathfrak{p}_j$-coprimary, the third condition of [Proposition 2](#prop2){: data-lid="c0xi4" } shows that $\mathfrak{p}_j^t$ annihilates $M/M_j$ for some $t$. If we choose $s\in \mathfrak{p}_j\cap S$, then $s^t\in \mathfrak{p}_j^t$ also annihilates $M/M_j$, so by [§Localization, ⁋Proposition 5](/en/math/commutative_algebra/localization#prop5){: data-lid="bv6d6" } we have $S^{-1}(M/M_j)=0$, that is, $S^{-1}M_j=S^{-1}M$. These components therefore play no role in the intersection above, and

$$0=\bigcap_{i=1}^m S^{-1}M_i$$

For each $i$ appearing here, $\Ass(M/M_i)=\{\mathfrak{p}_i\}$ and $\mathfrak{p}_i\cap S=\emptyset$, so by the third result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="ms995" }, $\Ass_{S^{-1}A}S^{-1}(M/M_i)=\{\mathfrak{p}_iS^{-1}A\}$. Thus $S^{-1}M_i$ is a $\mathfrak{p}_iS^{-1}A$-primary submodule.

It remains to show that this decomposition is minimal. By [§Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="u2w6f" }, the prime ideals of $A$ not meeting $S$ are in one-to-one correspondence with the prime ideals of $S^{-1}A$, so $\mathfrak{p}_1S^{-1}A,\ldots, \mathfrak{p}_mS^{-1}A$ are $m$ distinct prime ideals. By the first result of the same proposition, any ideal $\mathfrak{b}$ of $S^{-1}A$ is generated by the image of the preimage of $\mathfrak{b}$ in $A$. Since $A$ is Noetherian, it follows that $S^{-1}A$ is also Noetherian, and since the images of the generators of $M$ generate $S^{-1}M$, the $S^{-1}A$-module $S^{-1}M$ is finitely generated. By the third result of [§Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="0ybta" } and the second result proved above, $\Ass_{S^{-1}A}S^{-1}M$ then consists of precisely these $m$ prime ideals. Applying the first result over $S^{-1}A$, we see that every primary decomposition of the zero submodule of $S^{-1}M$ must have all of them among its prime ideals, so it has at least $m$ components. That is, the decomposition above is minimal.
:::

## Primary Decomposition and Factorization

The following theorem shows that primary decomposition generalizes the familiar notion of factorization.

::: Theorem 7
For a Noetherian domain $A$, the following hold.

1. Suppose $f\in A$ factors as $f=u p_1^{e_1}\cdots p_n^{e_n}$, where $u$ is a unit, $e_i\geq 1$, and the $p_i$ are prime elements such that the $(p_i)$ are distinct prime ideals. Then $(f)=\bigcap(p_i^{e_i})$ is a minimal primary decomposition of $(f)$.
2. $A$ is a UFD if and only if every prime ideal minimal over a principal ideal is principal.
:::
::: Proof
We begin with the first claim, and check first that $(p_i^{e_i})$ is $(p_i)$-primary for each $i$. Clearly $(p_i)^{e_i}=(p_i^{e_i})$ annihilates $A/(p_i^{e_i})$, so by the third condition of [Proposition 2](#prop2){: data-lid="z73ba" } it suffices to show that elements outside $(p_i)$ are not zero divisors on $A/(p_i^{e_i})$. For this, we show by induction on $e_i$ that whenever $x\not\in (p_i)$ and $a\in A$ satisfy $xa\in (p_i^{e_i})$, then $a\in(p_i^{e_i})$. The case $e_i=0$ is trivial. If $e_i\geq 1$, then $xa\in(p_i^{e_i})\subseteq (p_i)$, and since $(p_i)$ is prime and $x\not\in(p_i)$, we have $a\in (p_i)$. Write $a=p_ib$ and $xa=p_i^{e_i}c$. Then $p_i(xb-p_i^{e_i-1}c)=0$, and since $A$ is a domain and $p_i\neq 0$, this gives $xb=p_i^{e_i-1}c\in (p_i^{e_i-1})$. By the induction hypothesis $b\in (p_i^{e_i-1})$, and therefore $a=p_ib\in(p_i^{e_i})$.

We now show that $(f)=\bigcap_{i=1}^n (p_i^{e_i})$. Since $f\in (p_i^{e_i})$ for each $i$, one inclusion is trivial. Conversely, let $g\in\bigcap_{i=1}^n (p_i^{e_i})$. We show that $g\in (p_1^{e_1}\cdots p_j^{e_j})$ by induction on $j$. The case $j=0$ is trivial. Now assume that $g=p_1^{e_1}\cdots p_j^{e_j}h$. We first check that $p_i\not\in (p_k)$ for any two distinct indices $i\neq k$. If $p_i=cp_k$, then since the prime element $p_i$ is irreducible ([\[Ring Theory\] §Integral Domains, ⁋Proposition 12](/en/math/ring_theory/integral_domains#prop12){: data-lid="69ht2" }) and $p_k$ is not a unit, $c$ must be a unit. This gives $(p_i)=(p_k)$, contradicting the assumption that the $(p_i)$ are distinct. Since $(p_{j+1})$ is prime, it follows that $p_1^{e_1}\cdots p_j^{e_j}\not\in (p_{j+1})$. As $p_1^{e_1}\cdots p_j^{e_j}h=g\in (p_{j+1}^{e_{j+1}})$, the previous paragraph gives $h\in (p_{j+1}^{e_{j+1}})$. That is, $g\in (p_1^{e_1}\cdots p_{j+1}^{e_{j+1}})$, and by induction we obtain $g\in (p_1^{e_1}\cdots p_n^{e_n})=(f)$. The last equality holds because $u$ is a unit.

To show that this decomposition is minimal, we first check that no component can be omitted. For each $i$, the product $\prod_{j\neq i} p_j^{e_j}$ lies in $\bigcap_{j\neq i}(p_j^{e_j})$ but not in $(p_i^{e_i})$. If it did lie there, then in particular $\prod_{j\neq i}p_j^{e_j}\in (p_i)$, and since $(p_i)$ is prime, we would have $p_j\in (p_i)$ for some $j\neq i$, contradicting what we checked in the previous paragraph. Therefore, by the second result of [Theorem 3](#thm3){: data-lid="mph6k" }, $\Ass(A/(f))=\{(p_1),\ldots,(p_n)\}$, and in particular these are $n$ distinct prime ideals. By the first result of [Theorem 3](#thm3){: data-lid="8400g" }, every primary decomposition of $(f)$ must have all the elements of $\Ass(A/(f))$ among its primes, so it must have at least $n$ components. That is, the decomposition above is minimal.

We now prove the second claim. First, suppose $A$ is a UFD. Let $(f)$ be a principal ideal, and let $\mathfrak{p}$ be minimal among the prime ideals containing $(f)$. If $f=0$, then since $A$ is a domain, $(0)$ is prime, and hence $\mathfrak{p}=(0)$ is principal. If $f$ is a unit, there is no prime ideal containing $(f)=A$, so there is nothing to prove. Now suppose $f$ is a nonzero non-unit, and factor it as $f=up_1^{e_1}\cdots p_n^{e_n}$. Then $f\in\mathfrak{p}$, and since $\mathfrak{p}$ is prime, $p_i\in \mathfrak{p}$ for some $i$. That is, $(f)\subseteq (p_i)\subseteq \mathfrak{p}$, and since $(p_i)$ is prime, the minimality of $\mathfrak{p}$ forces $\mathfrak{p}=(p_i)$, which is principal.

Conversely, suppose that every prime ideal minimal over a principal ideal is principal. Since $A$ is Noetherian, every nonzero non-unit element is a product of irreducible elements. To see this, suppose otherwise, and consider the collection of principal ideals $(a)$ generated by nonzero non-unit elements $a$ that are not products of irreducible elements. This collection is nonempty, so by the Noetherian condition it has a maximal element $(a)$. Then $a$ is not irreducible, so we can write $a=bc$ for non-units $b,c$. If $(a)=(b)$, then $b=ad$ for some $d$, so $a=adc$, and since $A$ is a domain, $c$ is a unit, which is a contradiction. Hence $(a)\subsetneq (b)$, and for the same reason $(a)\subsetneq(c)$. By the maximality of $(a)$, both $b,c$ are products of irreducible elements, and therefore so is $a=bc$, which is a contradiction.

Next, we show that every irreducible element $p$ is prime. Since $A$ is Noetherian, there exists a prime ideal $\mathfrak{p}$ minimal among those containing $(p)$, and by assumption $\mathfrak{p}=(q)$ is principal. Since $p\in (q)$, we can write $p=qc$, and since $p$ is irreducible and $q$ is a non-unit, $c$ must be a unit. Therefore $(p)=(q)=\mathfrak{p}$ is a prime ideal, that is, $p$ is a prime element.

Finally, we prove the uniqueness of factorization. Suppose $up_1\cdots p_m=vq_1\cdots q_k$, where the $p_i$ and $q_i$ are irreducible elements and $u,v$ are units. We use induction on $m$. If $m=0$, then the left-hand side is a unit, so we must have $k=0$. If $m\geq 1$, then since $p_m$ is prime, $p_m\mid q_j$ for some $j$, and since $q_j$ is irreducible and $p_m$ is a non-unit, there exists a unit $w$ such that $q_j=wp_m$. Since $A$ is a domain, we can cancel $p_m$ from both sides and apply the induction hypothesis to conclude that, after a suitable rearrangement, $p_i$ and $q_i$ are associates for each $i$. Therefore $A$ is a UFD. ([\[Ring Theory\] §Integral Domains, ⁋Definition 16](/en/math/ring_theory/integral_domains#def16){: data-lid="oay8k" })
:::

---

**References**

**[Eis]** David Eisenbud. *Commutative Algebra: with a view toward algebraic geometry*. Springer, 1995.

---
