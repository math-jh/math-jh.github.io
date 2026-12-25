---
title: "Polynomial Rings"
description: "We define polynomial rings over commutative rings and examine the degree of a polynomial and homogeneous polynomials. We cover monomials and the expression of polynomials in terms of them, properties of the degree, leading terms, and monic polynomials."
excerpt: "Factorization in polynomial rings over commutative rings and Gauss's lemma"

categories: [Math / Ring Theory]
permalink: /en/math/ring_theory/polynomial_rings
sidebar: 
    nav: "ring_theory-en"

date: 2025-05-06
weight: 4
translated_at: 2026-06-26T23:00:01+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-26T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
::: remark Remark {#rmk}
In this post, $A$ is always a commutative ring.
:::

In [\[Algebraic Structures\] §Algebras, ⁋Definition 7](/en/math/algebraic_structures/algebras#def7){: data-lid="80gl1" }, we defined the polynomial algebra $A[\x_i]_{i\in I}$ over any (commutative) ring $A$. It carries an $A$-algebra structure, but the scalar multiplication by $A$ on $A[\x_i]_{i\in I}$ already comes from the inclusion $A\hookrightarrow A[\x_i]_{i\in I}$ when we regard $A[\x_i]_{i\in I}$ as a ring. To study the properties of $A[\x_i]_{i\in I}$, it is therefore enough to consider $A[\x_i]_{i\in I}$ as a ring.

## Degree of Polynomials

Before studying polynomials in earnest, we define the tools needed to handle them. A *polynomial* over $A$ is an element of the polynomial ring $P=A[\x_i]_{i\in I}$. Let $\mathbb{N}^{(I)}$ be the set of finitely supported functions from $I$ to $\mathbb{N}$:

$$\mathbb{N}^{(I)}=\{\nu:I \rightarrow \mathbb{N}\mid\text{$\nu(i)=0$ for all but finitely many $i\in I$}\}$$

For any $\nu\in \mathbb{N}^{(I)}$, we set

$$\x^\nu=\prod_{i\in I} \x_i^{\nu_i}$$

so that $\x^\nu$ is an element of $P$. We call elements of the form

$$a\x^\nu$$

*monomials*. Any polynomial $u$ can then be expressed as a finite sum of monomials

$$u(\x)=\sum_{\nu\in \mathbb{N}^{(I)}} a_\nu \x^\nu,\qquad\text{$a_\nu=0$ for all but finitely many $\nu$}$$

If we define

$$\lvert\nu\rvert=\sum_{i\in I} \nu_i$$

for any $\nu\in \mathbb{N}^{(I)}$, we can view $P=A[\x_i]_{i\in I}$ as an $\mathbb{N}$-graded ring

$$P=\bigoplus_{n\in \mathbb{N}}\bigoplus_{\lvert\nu\rvert=n}(A[\x_i]_{i\in I})_\nu=\bigoplus_{n\in \mathbb{N}} P_n$$

For each $n$, we call the elements of $P_n$ *homogeneous polynomials* of degree $n$. For any polynomial $u\in P$, we also write $u_n$ for the degree $n$ component of $u$ in this homogeneous decomposition.

::: Definition 1
Let

$$u(\x)=\sum_{\nu\in \mathbb{N}^{(I)}} a_\nu \x^\nu,\qquad\text{$a_\nu=0$ for all but finitely many $\nu$}$$

be an element of the polynomial ring $P=A[\x_i]_{i\in I}$. The largest $n$ satisfying $u_n\neq 0$ is called the *degree* of $u$ and denoted by $\deg(u)$. By definition, a polynomial with only a constant term has degree $0$, but for the additive identity $0$ of $P$ we define $\deg(0)=-\infty$.
:::

The following proposition is then clear.

::: Proposition 2
For two polynomials $u,v$, the following hold.

1. If $\deg (u)\neq\deg(v)$, then $u+v\neq 0$ and

    $$\deg(u+v)=\sup(\deg(u), \deg(v))$$

    If $\deg(u)=\deg(v)$, then $\deg(u+v)\leq\deg(u)$.
2. $\deg(uv)\leq\deg(u)+\deg(v)$.
:::

The second statement of this proposition fails to be an equality because of $A$. To examine this more closely, consider the polynomial ring $A[\x]$ in one variable. Any polynomial in $A[\x]$ can be written in the form

$$u(\x)=\sum_{i=0}^n a_i\x^i\qquad\text{($a_n\neq 0$)}$$

and we call $a_n\x^n$ the *leading term* of the polynomial $u$ and its coefficient $a_n$ the *leading coefficient* of $u$. If the leading coefficient of $u$ is $1$, we call $u$ a *monic polynomial*.

The product of two (univariate) polynomials

$$u(\x)=\sum_{i=0}^n a_i\x^i,\qquad v(\x)=\sum_{j=0}^m b_j \x^j$$

is given explicitly by

$$u(\x)v(\x)=\sum_{k=0}^{n+m}\left(\sum_{i=0}^k a_ib_{k-i}\right)\x^k$$

so the coefficient of its highest-degree term is $a_nb_m$. If $A$ is not an integral domain, however, the product of two nonzero elements $a_n$, $b_m$ can be $0$, and then $uv$ is not a polynomial of degree $m+n$. This discussion gives the following.

::: Lemma 3
For an integral domain $A$, the following hold.

1. For any $u,v\in A[\x]$, we have $\deg(uv)=\deg(u)+\deg(v)$. 
2. The units of $A[\x]$ are exactly the units of $A$.
3. $A[\x]$ is an integral domain. 
:::

We now return to the general case. Only finitely many indeterminates appear in two given polynomials $u,v\in A[\x_i]_{i\in I}$, so to compute $uv$ we can choose a finite set $J\subseteq I$ and work in $A[\x_j]_{j\in J}$ instead of $A[\x_i]_{i\in I}$. That $A[\x_j]_{j\in J}$ is an integral domain then follows from [Lemma 3](#lem3){: data-lid="z7kwa" } and the isomorphism

$$A[\x_1,\x_2]\cong (A[\x_1])[\x_2]$$

We therefore have the following. 

::: Proposition 4
For an integral domain $A$ and the polynomial ring $P=A[\x_i]_{i\in I}$, the following hold. 

1. For any $u,v\in P$, we have $\deg(uv)=\deg(u)+\deg(v)$. 
2. The units of $P$ are exactly the units of $A$.
3. $P$ is an integral domain. 
:::

## Univariate Polynomials

We now examine univariate polynomials in a little more detail. 

::: Proposition 5
Let $u(\x)$ and $v(\x)$ be polynomials in $A[\x]$ of degree $m$ and $n$, respectively, and let $b_n$ be the leading coefficient of $v$. If $k=\sup(m-n+1,0)$, then there exist $q,r\in A[\x]$ satisfying

$$b_n^k u=qv+r,\qquad \deg r < n$$
:::

::: Proof
If $n>m$, then $k=0$ and the equation is satisfied by $q=0$, $r=u$, so there is nothing to prove. We may therefore assume $n\leq m$.  

We use induction on $m$. Let $a_m$ be the leading coefficient of $u$. If

$$v(\x)=\sum_{j=0}^n b_j\x^j$$

then there exists a polynomial $u_1\in A[\x]$ of degree less than $m$ such that

$$b_n^k u(\x)=b_n^{k-1}a_m\x^{m-n}v(\x)+b_n^{k-1}u_1(\x)$$

To see this, we simply multiply $v(\x)$ by $a_m\x^{m-n}$ to match its leading term with that of $b_n u$, which gives

$$b_nu(\x)=a_m\x^{m-n}v(\x)+u_1(\x)$$

and then multiply both sides by $b_n^{k-1}$. By the induction hypothesis, there exist polynomials $q_1,r\in A[\x]$ such that

$$b_n^{k-1}u_1(\x)=q_1(\x)v(\x)+r(\x),\qquad \deg(r) < n$$

Strictly speaking, the induction hypothesis for $u_1$ gives an equation with $k_1=\sup(\deg(u_1)-n+1,0)$ in place of $k-1$, but $\deg(u_1)\leq m-1$ and $n\leq m$ imply $k_1\leq k-1$, so multiplying both sides by $b_n^{(k-1)-k_1}$ yields the equation above. Substituting this into the earlier equation, we obtain

$$b_n^k u(\x)=(b_n^{k-1}a_m\x^{m-n}+q_1(\x))v(\x)+r(\x)$$
:::

The coefficient $b_n^k$ arises because we multiply $v$ by powers of $\x$ to match the leading terms, lowering the degree of the remainder one step at a time. If $b_n$ is invertible, for instance, one can verify that the $q$ and $r$ satisfying the equation above are uniquely determined. In particular, if every nonzero element of $A$ is invertible, that is, if $A=\mathbb{K}$, then in the situation above there are unique $q,r$ satisfying

$$u=qv+r,\qquad \deg r < n$$

Moreover, in this case the polynomial ring $\mathbb{K}[\x]$ is an integral domain by [Lemma 3](#lem3){: data-lid="ebkzt" }, so defining $N:\mathbb{K}[\x] \rightarrow \mathbb{Z}_{\geq 0}$ by

$$N: u\mapsto \deg(u)\qquad \text{where $N(0)=0$}$$

we see that $\mathbb{K}[\x]$ is a Euclidean domain.

::: Proposition 6
For any field $\mathbb{K}$, $\mathbb{K}[\x]$ is a Euclidean domain. 
:::

In particular, greatest common divisors are well-defined over a Euclidean domain, and Bézout's lemma also holds. ([§Integral Domains, ⁋Theorem 7](/en/math/ring_theory/integral_domains#thm7){: data-lid="g0mdk" })

We saw above that the images of the (nonzero) elements of $\mathbb{K}$ are units of $\mathbb{K}[\x]$. ([Lemma 3](#lem3){: data-lid="ug3hj" }) Since the Euclidean algorithm tells us whether one element of a Euclidean domain divides another, a non-constant $u\in \mathbb{K}[\x]$ is irreducible if and only if it is not divisible by any $v\in \mathbb{K}[\x]$ with $1\leq \deg(v)<\deg(u)$. 

By [Proposition 6](#prop6){: data-lid="hq18v" } and [§Integral Domains, ⁋Theorem 19](/en/math/ring_theory/integral_domains#thm19){: data-lid="98whq" }, $\mathbb{K}[\x]$ is a UFD, so we can speak of irreducible elements of $\mathbb{K}[\x]$ and so on. Since the units of $\mathbb{K}[\x]$ are precisely the units of $\mathbb{K}$, any irreducible polynomial $u$ satisfies (by definition) $\deg(u)\geq 1$, and if $v\mid u$, then $v$ is either a constant polynomial or a constant multiple of $u$, because $u$ is irreducible. In particular, two irreducible polynomials with a non-constant common factor must be constant multiples of each other, so two distinct *monic* irreducible polynomials are coprime. Thus every nonzero polynomial in $\mathbb{K}[\x]$ can be written uniquely as the product of its leading coefficient and monic irreducible polynomials. 

::: Proposition 7
For any polynomial $u\in A[\x]$ and any $a\in A$, the remainder when $u(\x)$ is divided by $\x-a$ is $u(a)$. Therefore $a$ is a root of $u$ if and only if $\x-a$ divides $u$ in $A[\x]$. 
:::

To prove this, apply [Proposition 5](#prop5){: data-lid="k9qhn" } to the monic polynomial $v(\x)=\x-a$. The result is in fact familiar from middle school. It also follows that if $a$ is a root of $u$, then $u$ must have the form

$$u(\x)=(\x-a)^p v(\x),\qquad v(a)\neq 0$$

In this case we call $p$ the *multiplicity* of the root $a$. The following then holds. 

::: Proposition 8
Suppose that two polynomials $u,v\in A[\x]$ have a common root $a$, whose multiplicities in $u$ and $v$ are $p,q$, respectively. Then the following hold.

1. The multiplicity of $a$ in the polynomial $u+v$ is at least $\inf(p,q)$, and equality holds when $p\neq q$.
2. The multiplicity of $a$ in the polynomial $uv$ is at least $p+q$, and equality holds when $A$ is an integral domain.
:::
::: Proof
Write $u(\x) = (\x-a)^p u_1(\x)$, $v(\x) = (\x-a)^q v_1(\x)$ with $u_1(a) \neq 0$, $v_1(a) \neq 0$. Assuming $p \leq q$ without loss of generality, we have

$$u(\x) + v(\x) = (\x-a)^p (u_1(\x) + (\x-a)^{q-p}v_1(\x))$$

which gives the desired inequality. If $p < q$, then $a$ is not a root of $u_1(\x) + (\x-a)^{q-p}v_1(\x)$, so equality holds. 

For the second statement, under the same assumptions we have

$$u(\x)v(\x) = (\x-a)^{p+q}u_1(\x)v_1(\x)$$

If $A$ is an integral domain, then $u_1(a)v_1(a) \neq 0$, and the second statement follows. 
:::

Furthermore, if $A$ is an integral domain, we can show the following by induction.

::: Proposition 9
Fix an integral domain $A$. Suppose that a nonzero element $u$ of $A[\x]$ has distinct roots $a_1,\ldots, a_r$ with multiplicities $p_1,\ldots, p_r$, respectively. Then

$$u(\x)=(\x-a_1)^{p_1}\cdots(\x-a_r)^{p_r}v(\x),\qquad v(a_1),\ldots, v(a_r)\neq0$$

for some $v\in A[\x]$. 
:::
::: Proof
We use induction on $r$. The case $r=1$ is trivial. Given $r$ roots $a_1,\ldots, a_r$ of $u$, apply the induction hypothesis to the first $r-1$ roots to write

$$u(\x)=u_1(\x)u_2(\x)=(\x-a_1)^{p_1}\cdots(\x-a_{r-1})^{p_{r-1}}u_2(\x)$$

Since $A$ is an integral domain, $u_1(a_r)\neq 0$, so we must have $u_2(a_r)=0$, and the multiplicity of $a_r$ in $u_2$ must be $p_r$. The desired claim follows. 
:::

In particular, a polynomial of degree $n$ in $A[\x]$ over an integral domain $A$ has at most $n$ roots (counted with multiplicity). Therefore, if two polynomials $f,g\in A[\x]$ of degree at most $n$ satisfy $f(a_i)=g(a_i)$ for $n+1$ distinct elements $a_1,\ldots, a_{n+1}$, then $f=g$. This gives the following result. 

::: Proposition 10
Fix $n$ distinct elements $a_1,\ldots, a_n$ of a field $\mathbb{K}$. Given arbitrary elements $b_1,\ldots, b_n$ of $\mathbb{K}$, define for each $i$

$$u_i(\x)=\prod_{j\neq i}\frac{\x-a_j}{a_i-a_j}$$

Then 

$$u=b_1 u_1 + \cdots + b_n u_n$$

is the unique polynomial of degree less than $n$ that satisfies $u(a_i)=b_i$ for each $i$. 
:::
::: Proof
Uniqueness is clear from the argument above, and it only remains to verify that $u$ takes the value $b_i$ at each $a_i$. If $j\neq i$, the numerator of $u_j$ contains the factor $\x-a_i$, so $u_j(a_i)=0$. Since $u_i(a_i)=1$, we obtain $u(a_i)=b_i$. 
:::

A useful way to find multiple roots is to differentiate the given polynomial. Derivations can be defined algebraically ([\[Multilinear Algebra\] §Derivations](/en/math/multilinear_algebra/derivations){: data-lid="dhqm2" }), but in this category we skip that discussion and simply define $D: A[\x] \rightarrow A[\x]$ by

$$D:\left(u(\x)=\sum_{i=0}^n a_i\x^i\right)\mapsto \left((Du)(\x)=\sum_{i=1}^n i.a_i\x^{i-1}\right)\tag{$\ast$}$$

Here $i.a_i$ is the element of $A$ defined by 

$$i.a_i=\underbrace{a_i+\cdots+a_i}_\text{\scriptsize$i$ times}$$

The only property we will use in what follows is the Leibniz rule

$$D(uv)=(Du)v+u(Dv)$$

In [\[Multilinear Algebra\] §Derivations](/en/math/multilinear_algebra/derivations){: data-lid="34nqu" } this is the definition of a derivation, but if we take the formula ($\ast$) above as the definition, it can be verified by direct computation. 

::: Proposition 11
Let $u \in A[\x]$ be a polynomial and $a \in A$ a root of $u$. Then $a$ is not a multiple root of $u$ if and only if $a$ is not a root of $Du$. 
:::
::: Proof
Since $a$ is a root of $u$, we have $u = (\x - a)v$ for some $v \in A[\x]$, and $a$ is not a multiple root of $u$ if and only if $v(a) \neq 0$. Since $Du = v + (\x - a)Dv$, we have $(Du)(a) = v(a)$.
:::

More generally, we can show the following by induction.

::: Proposition 12
Let $u \in A[\x]$ be a polynomial. If a root $a \in A$ of $u$ has multiplicity $k$, then $a$ is a root of $Du$ of multiplicity $\geq k-1$. If $k \cdot 1$ is cancellable in $A$, then $a$ has order $k-1$ with respect to $Du$.
:::
::: Proof
As in the previous proposition, write $u=(\x-a)^k v$ with $v(a)\neq 0$. Then

$$Du=k(\x-a)^{k-1}v+(\x-a)^k Dv=(\x - a)^{k-1}(kv + (\x - a)Dv)$$

which gives the first claim. If $k\cdot 1$ is cancellable in $A$, then the value $k.v(a)$ of $kv+(\x-a)Dv$ at $\x=a$ is nonzero, and the second claim follows.
:::

::: Proposition 13
Let $A$ be an integral domain and $I$ a set, and let $(H_i)_{i\in I}$ be a family of infinite subsets of $A$ indexed by $I$. Let $H=\prod_{i\in I} H_i\subseteq A^I$. If $u$ is a nonzero element of $A[\x_i]_{i\in I}$, then $H$ and the set

$$H_u=\{(x_i)\in H\mid u(x_i)\neq 0\}$$

have the same cardinality.
:::
::: Proof
When $I$ is a finite set, we use induction on $n$, where $\lvert I\rvert=n$. For $n=0$ there is nothing to prove. For the induction step, we simplify the notation by letting $I=\{1,\ldots, n\}$, $J=\{1,\ldots, n-1\}$, and $B=A[\x_i]_{i\in J}$. Since $u\neq 0$, we can write

$$u=\sum_{k=0}^m v_k\x_n^k$$

for some $v_k\in B$ with $v_m\neq 0$. By the induction hypothesis, the set

$$H_{v_m}=\{(x_i)\in \prod_{i\in J} H_i\mid v_m(x_i)\neq 0\}$$

has the same cardinality as $\prod_{i\in J} H_i$. For any element $(x_i)_{i\in J}$ of $H_{v_m}$,

$$w(\x)=\sum_{k=0}^mv_k(x_1,\ldots, x_{n-1})\x_n^k$$

is a nonzero polynomial. Now consider the set

$$\{a\in H_n\mid w(a)\neq 0\}$$

Since $H_n$ is infinite, the argument following [Proposition 9](#prop9){: data-lid="yw1c8" } together with [\[Set Theory\] §Natural Numbers and Infinite Sets, ⁋Proposition 13](/en/math/set_theory/natural_numbers#prop13){: data-lid="z3cnq" } gives

$$\lvert H\rvert\geq \lvert H_u\rvert\geq \lvert H_{v_m}\rvert\lvert H_n\rvert=\lvert H\rvert$$

When $I$ is infinite, we can reduce to the finite case by considering the polynomial ring in only those indeterminates that appear in $u$.
:::

In particular, if $I$ is not empty, $H_u$ is an infinite set.

## Factorization

Given a ring homomorphism $\phi:A \rightarrow B$, any $u\in A[\x_i]_{i\in I}$ can be viewed via $\phi$ as an element of $B[\x_i]_{i\in I}$.

In particular, consider the case where $A$ is an integral domain and $\phi$ is the canonical inclusion $A \hookrightarrow \Frac(A)$. Since $\Frac(A)$ is a field, $(\Frac A)[\x]$ is a Euclidean domain by [Proposition 6](#prop6){: data-lid="7uocn" }, so any $u\in A[\x]$ can be factored at least when viewed in $(\Frac A)[\x]$. The natural next step is to examine how this factorization is reflected in $A[\x]$.

::: Proposition 14 (Gauss)
Let $A$ be a UFD with field of fractions $\Frac(A)$, and let $u$ be an element of $A[\x]$. If $u$ is reducible in $(\Frac A)[\x]$, then $u$ is also reducible in $A[\x]$.
:::
::: Proof
Suppose that the polynomial $u$ is a product of two polynomials in $(\Frac A)[\x]$

$$u(\x)=\tilde{v}_1(\x)\tilde{v}_2(\x),\qquad \tilde{v}_i\in (\Frac A)[\x]$$

Multiplying both sides by the least common multiples of the denominators of the coefficients of $\tilde{v}_1$ and $\tilde{v}_2$, we obtain

$$a u(\x)=v_1(\x)v_2(\x)$$

for some $a\in A$ and $v_i\in A[\x]$. If $a$ is a unit, there is nothing more to prove, so assume that $a$ is not a unit. Then $a=p_1\cdots p_r$ for some irreducible elements $p_i\in A$. By [§Integral Domains, ⁋Proposition 17](/en/math/ring_theory/integral_domains#prop17){: data-lid="iken1" }, $(p_i)$ is a prime ideal of $A$, and thus

$$(A/p_iA)[\x]\cong A[\x]/p_iA[\x]$$

is an integral domain by [Proposition 4](#prop4){: data-lid="s1jyj" }. Reducing the equation $au=v_1v_2$ modulo $p_iA[\x]$, we therefore see that either $v_1$ or $v_2$ must be $0$ in $(A/p_iA)[\x]$. That is, the coefficients of one of $v_1$ and $v_2$ are all multiples of $p_i$, so we can cancel this $p_i$ to obtain another polynomial in $A[\x]$. Applying this to every $p_i$ gives the desired result.
:::

From this we obtain the following.

::: Corollary 15
Let $A$ be a UFD with field of fractions $\Frac A$, and let $u(\x) \in A[\x]$ be a polynomial whose coefficients have greatest common divisor $1$. Then $u(\x)$ is irreducible in $A[\x]$ if and only if $u(\x)$ is irreducible in $(\Frac A)[\x]$.
:::
::: Proof
By [Proposition 14](#prop14){: data-lid="6deee" }, if $u(\x)$ is reducible in $(\Frac A)[\x]$, then it is also reducible in $A[\x]$.

Conversely, suppose that the coefficients of $u(\x)$ have greatest common divisor 1 and that $u(\x)$ is reducible in $A[\x]$. That is, we can write

$$u(\x) = v_1(\x) v_2(\x)$$

The coefficients of $v_1(\x)$ and of $v_2(\x)$ must then also have greatest common divisor 1, so in particular neither of $v_1,v_2$ is constant. Hence $u=v_1v_2$ shows that $u$ is also reducible when viewed in $(\Frac A)[\x]$.
:::

One of the key results on factorization is the following theorem.

::: Theorem 16
$A$ is a UFD if and only if $A[\x]$ is a UFD.
:::
::: Proof
If $A[\x]$ is a UFD, then $A$ is clearly also a UFD, so it suffices to show the converse.

Let $A$ be a UFD, let $u(\x)$ be a nonzero element of $A[\x]$, and let $d$ be the greatest common divisor of the coefficients of $u(\x)$. Writing $u(\x)=du_0(\x)$, we obtain a polynomial $u_0\in A[\x]$ whose coefficients have greatest common divisor $1$, so we may assume without loss of generality that the coefficients of $u$ have greatest common divisor $1$.

By [Proposition 6](#prop6){: data-lid="99ytv" } and [§Integral Domains, ⁋Theorem 19](/en/math/ring_theory/integral_domains#thm19){: data-lid="c035k" }, $u$ factors uniquely in $(\Frac A)[\x]$, and applying [Proposition 14](#prop14){: data-lid="zly8u" } to this factorization, we can factor $u$ in $A[\x]$. Since the coefficients of $u$ have greatest common divisor $1$, so do the coefficients of each factor of $u$ obtained in this way, and therefore these factors are irreducible in $A[\x]$ by [Corollary 15](#cor15){: data-lid="3l40r" }. This gives a factorization of $u$ in $A[\x]$, and uniqueness is clear from the fact that each of the factors is a $\Frac A$-multiple of the corresponding factor in $(\Frac A)[\x]$.
:::

## Ring of Rational Functions

We now define rational function rings and power series rings, which are variants of polynomial rings. In [Proposition 4](#prop4){: data-lid="u4tvs" } we proved that $\mathbb{K}[\x_i]_{i\in I}$ is an integral domain for any field $\mathbb{K}$. Therefore the field of fractions of $\mathbb{K}[\x_i]_{i\in I}$ is well-defined.

::: Definition 17
The field of fractions of the polynomial ring $\mathbb{K}[\x_i]_{i\in I}$ over a field $\mathbb{K}$ is called the *field of rational functions* and denoted by $\mathbb{K}(\x_i)_{i\in I}$.
:::

We saw earlier that a polynomial ring can be viewed as an $\mathbb{N}$-graded ring using the multidegree. We define a degree on $\mathbb{K}(\x_i)_{i\in I}$ in a similar way. The natural choice is to set

$$\deg(u/v)=\deg(u)-\deg(v)$$

for any element $u/v$ of $\mathbb{K}(\x_i)_{i\in I}$, and one can verify that this is well-defined. As with polynomials, we define $\deg(0)=-\infty$.

The following proposition is then the analogue of [Proposition 2](#prop2){: data-lid="exzkm" }.

::: Proposition 18
For two rational fractions $r, s$, the following hold.

1. If $\deg r \ne \deg s$, then
    
    $$r + s \ne 0 \quad \text{and} \quad \deg(r + s) = \sup(\deg r, \deg s)$$
    
    If $\deg r = \deg s$, then $\deg(r + s) \leq \deg r$.
2. $\deg(rs) = \deg r + \deg s$.
:::
::: Proof
For both claims, it suffices to consider the case $r, s \ne 0$. Let $r =u/v$, $s = w/z$, where $u, v, w, z$ are all nonzero polynomials. In each case, the idea is to compute the given expression first and then apply [Proposition 2](#prop2){: data-lid="0skil" } and [Lemma 3](#lem3){: data-lid="ffcyl" }.

1. We have $r + s = (uz+vw)/(vz)$. First, suppose $\deg r \ne \deg s$, that is, $\deg u + \deg z \ne \deg w + \deg v$. Then $uz + vw \ne 0$, and
    
    $$\begin{aligned}\deg(r + s) &= \deg(uz + vw) - \deg(vz) \\
    &= \sup(\deg(uz), \deg(vw)) - \deg(vz) \\
    &= \sup(\deg(uz) - \deg(vz), \deg(vw) - \deg(vz)) \\
    &= \sup(\deg r, \deg s).\end{aligned}$$
    
    Now suppose $\deg r = \deg s$, that is, $\deg u + \deg z = \deg w + \deg v$. If $r + s \ne 0$, then
    
    $$\deg(r + s) = \deg(uz + vw) - \deg(vz)\leq \deg(uz) - \deg(vz) = \deg r$$

    so the claim holds.
    
2. We have $rs = (uw)/(vz)$, and therefore

    $$\deg(rs) = \deg(uw) - \deg(vz) = \deg u - \deg v + \deg w - \deg z = \deg r + \deg s.$$
:::

## Power Series Ring

The power series ring is another variant of the polynomial ring. It consists of the infinite sums of monomials

$$u(\x)=\sum_{\nu\in \mathbb{N}^{(I)}} a_\nu \x^\nu,\qquad\text{$a_\nu$ need not satisfy finiteness condition}$$

We write it as $A[[\x_i]]_{i\in I}$ and call it the *ring of formal power series*.

Apart from the fact that formal power series are *infinite* sums of monomials, we can define notions analogous to those for polynomials. For example, we can define the degree $p$ component $u_p$ of a formal power series $u$. The (total) degree of $u$, however, would be $+\infty$ for every element that is not a polynomial, so there is no reason to use it in $A[[\x_i]]_{i\in I}$. Instead, we define the *order* $\omega(u)$ of a formal power series $u$ to be the *smallest* $p$ such that $u_p\neq 0$. If we likewise set $\omega(0)=\infty$, then we have

$$\omega(u+v)\geq \inf(\omega(u),\omega(v)),\quad\text{equality if $\omega(u)\neq\omega(v)$}$$

and

$$\omega(uv)\geq \omega(u)+\omega(v)$$

For the degree, the equality corresponding to the second formula held when $A$ was an integral domain. ([Proposition 4](#prop4){: data-lid="oe147" }) Similarly, the following holds.

::: Proposition 19
For an integral domain $A$, the following hold.

1. $A[[\x_i]]_{i\in I}$ is an integral domain.
2. For two nonzero elements $u,v\in A[[\x_i]]_{i\in I}$, we have $\omega(uv)=\omega(u)+\omega(v)$.
:::

Note, however, that unlike in [Proposition 4](#prop4){: data-lid="vn0u0" }, $A[[\x_i]]_{i\in I}$ has more units than $A$. For example, consider

$$(1-\x)\left( \sum_{n=0}^\infty \x^n\right)=1$$

More generally, the following holds.

::: Proposition 20
An element $u\in A[[\x_i]]_{i\in I}$ is invertible in $A[[\x_i]]_{i\in I}$ if and only if the constant term of $u$ is invertible in $A$.
:::

---

**References**

**[DF]** D. S. Dummit and R. M. Foote, *Abstract algebra*, 3rd ed., Wiley, 2004.
