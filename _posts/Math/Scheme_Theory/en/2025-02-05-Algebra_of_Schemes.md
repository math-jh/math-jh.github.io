---
title: "Algebraic Structure of Schemes"
description: "We study the algebraic structure of schemes, defining reduced and integral schemes and proving that reducedness is a stalk-local property. We also cover normal schemes, associated primes, and rational functions."
excerpt: "Definitions and properties of reduced and integral schemes"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/algebra_of_schemes
sidebar: 
    nav: "scheme_theory-en"

date: 2025-02-05
weight: 7
translated_at: 2026-09-26T11:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-28T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Schemes are both geometric and algebraic objects, so to understand them well we must consider their algebraic structure together with the topological structure examined in the previous post. We already saw briefly in that post how this philosophy is reflected, and here we develop it further. 

## Reduced Schemes and Integral Schemes

::: Definition 1
A scheme $X$ is a *reduced scheme* if $\mathcal{O}_X(U)$ is reduced for every open set $U$. ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 12](/en/math/algebraic_structures/field_of_fractions#def12){: data-lid="e4nuc" }) Similarly, $X$ is *integral* if $X\neq\emptyset$ and $\mathcal{O}_X(U)$ is an integral domain for every nonempty open set $U$. ([\[Algebraic Structures\] §Field of Fractions, ⁋Definition 5](/en/math/algebraic_structures/field_of_fractions#def5){: data-lid="e8cts" })
:::

The following holds.

::: Lemma 2
A scheme $X$ is reduced if and only if $\mathcal{O}_{X, x}$ is a reduced ring for every $x\in X$.
:::
::: Proof
First, let $X$ be a reduced scheme. Given any point $x\in X$, choose an affine open subscheme $U=\Spec A$ containing $x$, and let $\mathfrak{p}$ be the prime ideal in $\Spec A$ corresponding to $x$. Then

$$\mathcal{O}_{X,x}=(\mathcal{O}_X\vert_U)_x\cong \mathcal{O}_{\Spec A, \mathfrak{p}}\cong A_\mathfrak{p}$$

and since $\mathcal{O}_X(U)\cong A$ is reduced by assumption, $A_\mathfrak{p}$ is also reduced. 

Conversely, suppose that $\mathcal{O}_{X,x}$ is reduced for every $x\in X$. Then for any open set $U$, the inclusion

$$\mathcal{O}_X(U)\hookrightarrow\prod_{x\in U} \mathcal{O}_{X,x}$$

shows that $\mathcal{O}_X(U)$ is reduced. 
:::

Thus reducedness is a stalk-local property. ([§The Topology of Schemes, ⁋Proposition 16](/en/math/scheme_theory/topology_of_schemes#prop16){: data-lid="jn7hv" }) Moreover, it is easy to show that any localization of a reduced ring $A$ is again reduced, and it follows that the spectrum of a reduced ring is reduced. 

Similarly, the spectrum of an integral domain is an integral scheme. This is not difficult to show directly, but in [Proposition 4](#prop4){: data-lid="yx1e6" } we will prove that a scheme $X$ is integral if and only if $X$ is irreducible and reduced. For an integral domain $A$, the spectrum $\Spec A$ is then

1. a reduced scheme since $A$ is a reduced ring, and
2. irreducible since $A$ has the unique minimal prime ideal $\{0\}$.

Accepting this result, we see that the spectrum of an integral domain is an integral scheme. 

To prove [Proposition 4](#prop4){: data-lid="h8chk" }, it is useful to rephrase irreducibility in algebraic terms.

::: Lemma 3
An affine scheme $\Spec A$ is irreducible if and only if the nilradical $\mathfrak{N}(A)$ is a prime ideal.
:::
::: Proof
The space $\Spec A$ is irreducible if and only if, for any two basic open sets $D(f),D(g)\neq\emptyset$, we have $D(fg)\neq\emptyset$. By the equivalence

$$D(f)\neq\emptyset\iff f\not\in \mathfrak{p}\text{ for some $\mathfrak{p}$}\iff f\not\in \mathfrak{N}(A)$$

([\[Algebraic Structures\] §Field of Fractions, ⁋Proposition 15](/en/math/algebraic_structures/field_of_fractions#prop15){: data-lid="d7i7i" }), the statement $D(f),D(g)\neq\emptyset\implies D(fg)\neq\emptyset$ is equivalent to

$$f,g\not\in \mathfrak{N}(A)\implies fg\not\in \mathfrak{N}(A)$$
:::

We now obtain the following.

::: Proposition 4
$X$ is integral if and only if $X$ is reduced and irreducible.
:::
::: Proof
First, suppose that $X$ is integral. Since every integral domain is reduced, $X$ is a reduced scheme. If $X$ were not irreducible, there would exist two disjoint nonempty open sets $U_1,U_2\neq\emptyset$. For the open set $U_1\cup U_2$ we would then have

$$\mathcal{O}_X(U_1\cup U_2)=\mathcal{O}_X(U_1)\times \mathcal{O}_X(U_2)$$

and since the right-hand side is not an integral domain, this contradicts the assumption that $X$ is integral.

Conversely, let $X$ be an irreducible reduced scheme. To show that $X$ is integral, we must show that $\mathcal{O}_X(U)$ is an integral domain for any open set $U$ of $X$. We begin with the following claim.

> **Claim.** For any affine open subset $\Spec A\cong V\subseteq X$, $\mathcal{O}_X(V)\cong A$ is an integral domain.  
> **Proof.** Since $X$ is reduced, $A$ must be a reduced ring. On the other hand, since $X$ is an irreducible closed subset of $X$, $V$ is also irreducible ([\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="sfrt1" }), so $\mathfrak{N}(A)=0$ is a prime ideal by [Lemma 3](#lem3){: data-lid="e92g1" }, and $A$ is an integral domain. 

We now show that $\mathcal{O}_X(U)$ is an integral domain for an arbitrary open set $U$ of $X$. Suppose that $f,g\in \mathcal{O}_X(U)$ satisfy $fg=0$. Then for the two open subsets of $U$

$$D_U(f)=\{x\in U\mid f_x\not\in \mathfrak{m}_x\},\qquad D_U(g)=\{x\in U\mid g_x\not\in \mathfrak{m}_x\}$$

and their complements $Z_U(f), Z_U(g)$, we have $U=Z_U(f)\cup Z_U(g)$. Since $X$ is irreducible, its open subset $U$ is also irreducible by [\[Topology\] §Dimension, ⁋Proposition 15](/en/math/topology/dimension#prop15){: data-lid="e4aa0" }, and thus either $Z_U(f)=U$ or $Z_U(g)=U$. Without loss of generality, assume $Z_U(f)=U$. For any affine open subset $V$ of $U$, define

$$D_V(f)=\{x\in V\mid f_x\not\in \mathfrak{m}_x\}$$

in $V$. Then $D_V(f)=D_U(f)\cap V$, and since this is empty, $f\vert_V$ must be a nilpotent element of $\mathcal{O}_X(V)$. But $\mathcal{O}_X(V)$ is an integral domain by the claim above, so $f\vert_V=0$, and since this holds for every affine open subset $V$ of $U$, it follows that $f=0$. 
:::

As [§The Topology of Schemes, ⁋Example 6](/en/math/scheme_theory/topology_of_schemes#ex6){: data-lid="bydim" } shows, the irreducibility of an arbitrary scheme $X$ cannot be determined from the stalks alone. For instance, $Z(\x(\x-1))$ decomposes into two components, and a point of one component carries no information about the points of the other. Therefore, integrality cannot be determined from the stalks alone either. 

However, if $X$ is a *connected* scheme, its irreducible components must meet somewhere, and the stalk at such a point may allow us to determine irreducibility. The following proposition makes this idea rigorous.

::: Proposition 5
A Noetherian scheme $X$ is integral if and only if $X$ is nonempty, connected, and each $\mathcal{O}_{X,x}$ is an integral domain. 
:::
::: Proof
If $X$ is integral, then $X$ is irreducible and hence connected, and a localization of an integral domain is an integral domain, so one direction is clear.

For the converse, the scheme $X$ is reduced because every integral domain is reduced and reducedness is a stalk-local property. By [Proposition 4](#prop4){: data-lid="pm5t4" }, it therefore suffices to show that $X$ is irreducible under the given conditions.

Since $X$ is a Noetherian scheme, there exist Noetherian rings $A_1,\ldots, A_r$ such that $X=\bigcup \Spec A_i$. Moreover, $X$ is Noetherian as a topological space, and hence has finitely many irreducible components by [\[Topology\] §Dimension, ⁋Proposition 13](/en/math/topology/dimension#prop13){: data-lid="h9alj" }. If

$$X=\bigcup_{j=1}^s X_j\tag{$\ast$}$$

is the decomposition of $X$ into irreducible components, then for a fixed $i$, the nonempty sets among

$$X_1\cap \Spec A_i,\quad X_2\cap \Spec A_i,\quad\ldots,\quad X_s\cap \Spec A_i$$

are the irreducible components of $\Spec A_i$. By [§The Spectrum, ⁋Corollary 17](/en/math/scheme_theory/spectrums#cor17){: data-lid="a5n1s" }, each of these defines a minimal prime ideal $\mathfrak{q}_j=I(X_j\cap \Spec A_i)$, and conversely, any minimal prime ideal of $A_i$ uniquely determines an irreducible component $X_j\cap \Spec A_i$.

If $s=1$, then $X$ is already irreducible and there is nothing to prove. So assume $s\geq 2$, and consider the two closed sets

$$X_1,\qquad \bigcup_{j=2}^s X_j$$

obtained from the irreducible decomposition ($\ast$). An irreducible component is always a nonempty closed set ([\[Topology\] §Dimension, ⁋Definition 9](/en/math/topology/dimension#def9){: data-lid="sn5z9" }), and a finite union of closed sets is closed, so these are both nonempty closed sets. If they were disjoint, $X$ would be the union of two disjoint closed sets, so each of them would also be open, contradicting the assumption that $X$ is connected. Therefore, there exist some $j$ and a point $x$ such that $x\in X_1\cap X_j$. Let $\Spec A_i$ be a member of the affine cover of $X$ containing $x$, and let $\mathfrak{p}$ be the prime ideal corresponding to $x$. That is,

$$x\in \Spec A_i\cap X_1\cap X_j=(\Spec A_i\cap X_1)\cap (\Spec A_i\cap X_j)$$

By the previous argument, $\Spec A_i\cap X_1$ has generic point $\mathfrak{q}_1$ and $\Spec A_i\cap X_j$ has generic point $\mathfrak{q}_j$, and both are minimal prime ideals of $A_i$. Now consider the stalk $\mathcal{O}_{X,x}\cong (A_i)_\mathfrak{p}$ at $x$. Since $x$ belongs to both $X_1$ and $X_j$, we have $\mathfrak{q}_1,\mathfrak{q}_j\subseteq \mathfrak{p}$, and therefore by [\[Commutative Algebra\] §Localization, ⁋Proposition 8](/en/math/commutative_algebra/localization#prop8){: data-lid="bvwya" }, $\mathfrak{q}_1(A_i)_\mathfrak{p}$ and $\mathfrak{q}_j(A_i)_\mathfrak{p}$ are distinct minimal prime ideals of $(A_i)_\mathfrak{p}\cong\mathcal{O}_{X,x}$. But an integral domain has a unique minimal prime ideal $(0)$, so this contradicts the assumption that $\mathcal{O}_{X,x}$ is an integral domain.
:::

The key steps of the proof above are as follows:

1. since $X$ is connected, each irreducible component in the decomposition of $X$ must meet another irreducible component;[^1]
2. if $x$ is a point where two irreducible components meet, any open neighborhood of $x$ contains the generic point of each of them ([§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="ae6cb" }); and
3. these generic points therefore survive in the stalk $\mathcal{O}_{X,x}$ at $x$, but this is impossible since $\mathcal{O}_{X,x}$ is an integral domain.

We will examine this property of generic points at the end of this post.

## Normal Schemes

As with integral schemes, we can make the following definition.

::: Definition 6
A scheme $X$ is *normal* if $\mathcal{O}_{X,x}$ is a normal domain for every $x\in X$. ([\[Commutative Algebra\] §Integral Extensions, ⁋Definition 3](/en/math/commutative_algebra/integral_extension#def3){: data-lid="vse57" })
:::

In general, any localization of a normal domain is a normal domain. ([\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 12](/en/math/commutative_algebra/integral_extension#prop12){: data-lid="popqy" }) It follows that the spectrum $\Spec A$ of a normal domain $A$ is a normal scheme. 

Every integral domain is reduced, and since reducedness can be checked on stalks by [Lemma 2](#lem2){: data-lid="y4iu0" }, every normal scheme is reduced. On the other hand, integrality is not a stalk-local property, so a normal scheme need not be integral in general. However, if $X$ is a connected, nonempty Noetherian scheme, normality implies integrality by [Proposition 5](#prop5){: data-lid="54xij" }. 

We also know that every unique factorization domain is a normal domain. ([\[Commutative Algebra\] §Integral Extensions, ⁋Proposition 9](/en/math/commutative_algebra/integral_extension#prop9){: data-lid="grefg" }) This motivates the following definition.

::: Definition 7
A scheme $X$ is *factorial* if $\mathcal{O}_{X,x}$ is a unique factorization domain for every $x\in X$.
:::

Every factorial scheme is therefore normal. Moreover, since a localization of a unique factorization domain is a unique factorization domain, the spectrum $\Spec A$ of a unique factorization domain $A$ is factorial. 

## Associated Primes

By [§The Spectrum, ⁋Corollary 17](/en/math/scheme_theory/spectrums#cor17){: data-lid="ig8xj" }, there is a one-to-one correspondence between the irreducible components of a scheme $X=\Spec A$ and the minimal prime ideals of the ring $A$. This was crucial in [Proposition 5](#prop5){: data-lid="xer9g" } above.

Algebraically, a minimal prime ideal of a Noetherian ring $A$ is always an associated prime ideal. To see this, view $A$ as a module over itself, so that $\ann A=\{0\}$, and apply [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="hfvnw" }. The Noetherian hypothesis is essential. For instance, $A=\mathbb{K}[\x_1,\x_2,\ldots]/(\x_1^2,\x_2^2,\ldots)$ has a unique prime ideal $\mathfrak{m}=(\x_1,\x_2,\ldots)$, but any nonzero element $f$ of $A$ involves only finitely many variables, so $\x_jf\neq 0$ for any $\x_j$ not appearing in it. Hence $\ann(f)=\mathfrak{m}$ is impossible, and therefore $\Ass(A)=\emptyset$.

However, associated prime ideals carry more information than minimal primes. By the second result of [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="x17sx" }, the union of the associated primes of a Noetherian ring $A$ is precisely the set consisting of $0$ and the zero-divisors of $A$. For instance, in the case of $Z(\x\y)$ from [§The Topology of Schemes, ⁋Example 6](/en/math/scheme_theory/topology_of_schemes#ex6){: data-lid="kiqwh" }, the zero-divisors $\x,\y$ are functions vanishing on different irreducible components, and this zero-divisor relation is already completely explained by the minimal primes $(\x),(\y)$, which are the generic points of the two components. As we will see in [Example 11](#ex11){: data-lid="4ju2l" } below, this is not always the case, and associated points capture even those locations of zero-divisors that are missed by the minimal primes, that is, by the generic points of the irreducible components.

::: Definition 8
Let $X$ be a locally Noetherian scheme, $x$ a point of $X$, and $U\cong \Spec A$ an affine open neighborhood of $x$. We say that $x$ is an *associated point* of $X$ if the prime ideal $\mathfrak{p}_x\subseteq A$ corresponding to $x$ is an associated prime ideal of $A$. 
:::

This definition does not depend on the choice of $U$, and it can even be stated stalk-locally. Indeed, let $\Spec A$ be an affine open neighborhood of $x$, where we may assume that $A$ is a Noetherian ring since $X$ is locally Noetherian. By the third condition of [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="z089f" }, there is a bijection between the associated prime ideals of $A$ contained in $\mathfrak{p}_x$ and the associated prime ideals of $A_{\mathfrak{p}_x}$, and this bijection allows us to rewrite [Definition 8](#def8){: data-lid="jj4wu" } as follows.

> A point $x$ of a locally Noetherian scheme $X$ is an *associated point* of $X$ if $\mathfrak{m}_x$ is an associated prime ideal of $\mathcal{O}_{X,x}$.

The first condition of [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="80ka0" } also guarantees that there are only finitely many associated points when $X$ is a quasicompact locally Noetherian scheme, that is, when $X$ is a Noetherian scheme. Since [Definition 8](#def8){: data-lid="w94sj" } can be restated in terms of the stalk alone, independently of the choice of $U$, we can restrict our attention to the spectrum $\Spec A$ of a Noetherian ring. 

::: Definition 9
An associated point of the spectrum $\Spec A$ of a Noetherian ring is called an *embedded point* if it is not the generic point of an irreducible component of $\Spec A$. 
:::

That is, the embedded points are precisely the locations of zero-divisors missed by the generic points of the irreducible components, which we mentioned before introducing [Definition 8](#def8){: data-lid="1t6oc" }. We will see this concretely in [Example 11](#ex11){: data-lid="85tve" }. Intuitively, an embedded point already belongs to another (larger) irreducible component, yet it records that $A$ locally carries additional information in a nilpotent direction there. Near that point, the scheme contains strictly more information than the reduced structure determined by that component alone.

The following holds by definition.

::: Proposition 10
Every associated point of the spectrum $\Spec A$ of a Noetherian ring is the generic point of an irreducible component of the support $\supp(f)$ ([§Schemes, ⁋Definition 6](/en/math/scheme_theory/schemes#def6){: data-lid="7ho94" }) for some $f\in A$, and conversely.
:::
::: Proof
First, for any $g\in A$ and prime ideal $\mathfrak{q}\in \Spec A$, we have

$$\mathfrak{q}\in \supp(g)\iff g_\mathfrak{q}\neq 0\text{ in $A_\mathfrak{q}$}\iff \ann(g_\mathfrak{q})\neq A_\mathfrak{q}$$

But by [\[Commutative Algebra\] §Localization, ⁋Proposition 5](/en/math/commutative_algebra/localization#prop5){: data-lid="9j5jb" },

$$\ann(g_\mathfrak{q})=\ann(g)A_\mathfrak{q}$$

so the last condition is equivalent to $\ann(g)\setminus \mathfrak{q}=\emptyset$, that is, to $\mathfrak{q}\in Z(\ann(g))$. Hence for any $g\in A$ we have

$$\supp(g)=Z(\ann(g))$$

and therefore there is a one-to-one correspondence between the irreducible components of $\supp(g)$ and the minimal prime ideals containing $\ann(g)$.

Now let $\mathfrak{p}$ be an arbitrary associated point of $\Spec A$. By definition, there exists some $f\in A$ such that $\mathfrak{p}=\ann(f)$. Then

$$\supp(f)=Z(\ann(f))=Z(\mathfrak{p})$$

and since $\mathfrak{p}$ is clearly a minimal prime of $\ann(f)=\mathfrak{p}$, it is the generic point of $\supp f$.

Conversely, suppose that $\mathfrak{p}$ is the generic point of $\supp(g)$ for some $g\in A$, that is, a minimal prime ideal containing $\ann(g)$. Since the kernel of the morphism $A \rightarrow Ag$, $a\mapsto ag$ is precisely $\ann(g)$, we have $Ag\cong A/\ann(g)$, and in particular $\ann(A/\ann(g))=\ann(g)$. Applying the first result of [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="p3r2e" } to the $A$-module $A/\ann(g)$, we obtain $\mathfrak{p}\in \Ass(A/\ann(g))=\Ass(Ag)$. But since $Ag$ is a submodule of $A$, the first inclusion of [\[Commutative Algebra\] §Associated Primes, ⁋Lemma 5](/en/math/commutative_algebra/associated_primes#lem5){: data-lid="j6ipp" } gives $\Ass(Ag)\subseteq \Ass(A)$, and thus $\mathfrak{p}\in \Ass(A)$. That is, $\mathfrak{p}$ is an associated point of $\Spec A$.
:::

The equation

$$\supp(f)=Z(\ann(f))$$

used in the proof above shows that the associated point $\mathfrak{p}=\ann(f)$ records precisely the set of elements whose product with $f$ is $0$, that is, the location of the zero-divisor relations involving $f$. If $A$ is an integral domain, no such zero-divisor relations exist in the first place, so $\ann(f)$ is all of $A$ when $f=0$ and is $0$ otherwise. In this case $\supp(f)$ is empty when $f$ is $0$ and is all of $\Spec A$ otherwise, and since $\Spec A$ is irreducible by [Proposition 4](#prop4){: data-lid="kot7r" }, the only associated point of $\Spec A$ is the generic point $(0)$.

Therefore, to find an example of an embedded point, we must look at a ring $A$ that is not an integral domain, where $\ann(f)$ can be neither $0$ nor $A$.

::: Example 11
Consider the affine scheme $X=\Spec \mathbb{K}[\x_1,\x_2]/(\x_2^2, \x_1\x_2)$. Then by [§The Spectrum, ⁋Proposition 9](/en/math/scheme_theory/spectrums#prop9){: data-lid="vwjdf" }, we have $X=Z(\x_2^2,\x_1\x_2)$ as a set, and since $\sqrt{(\x_2^2,\x_1\x_2)}=(\x_2)$, this is $Z(\x_2)$, that is, the $\x_1$-axis $\Spec\mathbb{K}[\x_1]$. 

Following [Proposition 10](#prop10){: data-lid="zs8ws" }, let us find the associated points directly in the form $\ann(f)$. Any element of the ring $A=\mathbb{K}[\x_1,\x_2]/(\x_2^2,\x_1\x_2)$ can be written uniquely in the form

$$p(\x_1)+c\x_2,\qquad p\in \mathbb{K}[\x_1],\quad c\in \mathbb{K}$$ 

and since $\x_1\x_2=0$, we have

$$\x_1\cdot(p(\x_1)+c\x_2)=p(\x_1)\x_1$$

That is, $\ann(\x_1)=(\x_2)$, which is the generic point of the unique irreducible component of $X$. 

On the other hand, from $\x_2^2=0$ and $\x_1\x_2=0$, we have

$$\x_2\cdot(p(\x_1)+c\x_2)=p(0)\x_2$$

so $\ann(\x_2)=(\x_1,\x_2)$. This ideal properly contains $\ann(\x_1)=(\x_2)$ and corresponds geometrically to the origin. Unlike the previous point, it is not the generic point of an irreducible component of $X$, so it is an embedded point. 

In fact, these two points are all the associated points of $X$. For $f=p(\x_1)+c\x_2$ and $g=q(\x_1)+d\x_2$, from $\x_1\x_2=\x_2^2=0$, we have

$$fg=p(\x_1)q(\x_1)+\bigl(dp(0)+cq(0)\bigr)\x_2$$

If $p=0$ and $c\neq 0$, the annihilator $\ann(f)$ is therefore the collection of $g$ satisfying $q(0)=0$, that is, $(\x_1,\x_2)$. If $p\neq 0$ and $p(0)=0$, then $q=0$ is forced, so $\ann(f)=(\x_2)$, and if $p(0)\neq 0$, then both $q=0$ and $d=0$ are forced, so $\ann(f)=0$. Thus the only prime ideals obtained as the annihilator of a nonzero element are $(\x_2)$ and $(\x_1,\x_2)$. 

Note that, unlike $Z(\x\y)$ in [§The Topology of Schemes, ⁋Example 6](/en/math/scheme_theory/topology_of_schemes#ex6){: data-lid="jzc1u" }, this zero-divisor relation does not arise from the product of two irreducible components. The relation $\x_2\in \ann(\x_1)$ is already visible at the generic point $(\x_2)$. The relation $\x_1\in \ann(\x_2)$, on the other hand, expresses the fact that $\x_2$ vanishes everywhere except at the origin, as $\supp(\x_2)=Z(\ann(\x_2))=\{(\x_1,\x_2)\}$ shows, so it is captured as an associated prime only at the embedded point. 

This can also be seen from the shape of $X$. Since $(\x_2^2,\x_1\x_2)=(\x_2)\cap(\x_1,\x_2^2)$, the scheme $X$ is the union of the $\x_1$-axis and a fat point at the origin pointing in the $\x_2$-direction, and $\x_2$ is nonzero only on the fat point.

{% diagram Math/Scheme_Theory/Algebra_of_Schemes-1.svg width="36.66em" alt="The union of the x_1-axis and a fat point at the origin" %}
:::

## Rational Functions

We now define rational functions on a scheme. By the second result of [\[Commutative Algebra\] §Associated Primes, ⁋Corollary 4](/en/math/commutative_algebra/associated_primes#cor4){: data-lid="2i9rw" }, the map

$$A \rightarrow \prod_\text{\scriptsize $\mathfrak{p}$ associated prime} A_\mathfrak{p}$$

is injective. Therefore, for any open subset $U$ of a locally Noetherian scheme $X$, the map

$$\Gamma(U, \mathcal{O}_X) \rightarrow \prod_\text{\scriptsize $x$ associated in $U$} \mathcal{O}_{X,x}\tag{$\ast$}$$

is injective. This holds even when $U$ is not affine. Indeed, cover $U$ with affine open subsets $V_k$ that are spectra of Noetherian rings. By the reformulation immediately following [Definition 8](#def8){: data-lid="0v5xr" }, the associated points of $V_k$ are precisely the associated points of $U$ belonging to $V_k$, so applying injectivity in the affine case to each $V_k$, we obtain $f\vert_{V_k}=0$.

::: Definition 12
For a locally Noetherian scheme $X$ and an open set $U$ containing all associated points of $X$, the image of an element of $\Gamma(U, \mathcal{O}_X)$ under ($\ast$) is called a *rational function* on $X$.
:::

By definition, then, a rational function on $X$ is given by (1) an open set $U$ containing all associated points of $X$, called its *domain*, and (2) a function $f\in \Gamma(U, \mathcal{O}_X)$ on it, and two such pairs $(U, f)$ and $(U',f')$ are the same function if $f$ and $f'$ define the same function on $U\cap U'$. These pairs and this equivalence relation have exactly the same form as in the definition of a rational function on a variety in [\[Algebraic Varieties\] §Rational Maps, ⁋Definition 1](/en/math/algebraic_varieties/rational_maps#def1){: data-lid="e7mph" }. The only difference is that the domain $U$ must now contain all associated points, which is not so surprising since associated points were not visible in classical algebraic geometry.

To understand [Definition 12](#def12){: data-lid="xd0bi" }, it is essential to see where this condition comes from. By [Proposition 10](#prop10){: data-lid="ynexj" }, for any associated point $\mathfrak{p}$ of $X=\Spec A$ there exists a nonzero function $f\in \Gamma(X, \mathcal{O}_X)$ such that

$$\mathfrak{p}=\ann(f),\qquad \supp(f)=Z(\mathfrak{p})$$

Since this satisfies the condition of [Definition 12](#def12){: data-lid="5bskc" }, the pair $(X, f)$ defines a nonzero rational function via ($\ast$).

Now consider an open set $U$ that misses this associated point $\mathfrak{p}$. Since $Z(\mathfrak{p})$ is an irreducible closed subset with generic point $\mathfrak{p}$ ([§The Spectrum, ⁋Proposition 16](/en/math/scheme_theory/spectrums#prop16){: data-lid="4rsgv" }), every nonempty open subset of $Z(\mathfrak{p})$ contains $\mathfrak{p}$, and thus we must have $U\cap Z(\mathfrak{p})=\emptyset$. Hence the germ of $f$ must be $0$ at every point of $U$, and in particular at the associated points contained in $U$. The problem is that if we allow such an open set $U$ as the domain of a rational function, $f$ becomes indistinguishable from $0$ by the injectivity of ($\ast$) above.

The simplest example is that of a generic point. When $\mathfrak{p}$ is the generic point of some irreducible component $C$, we have $Z(\mathfrak{p})=C$. Thus, if $f$ is not defined at $\mathfrak{p}$ (intuitively, if it has a pole at this point), the above argument means that $U$ misses $C$ entirely, so that $f\vert_U=0$. When $\mathfrak{p}$ is an embedded point, $Z(\mathfrak{p})$ is a smaller closed set rather than an entire component, but the same kind of loss still occurs.

For example, consider $Z(\x\y)=\Spec \mathbb{K}[\x,\y]/(\x\y)$ from [§The Topology of Schemes, ⁋Example 6](/en/math/scheme_theory/topology_of_schemes#ex6){: data-lid="udwon" }. This scheme has two irreducible components, the $y$-axis $Z(\x)$ and the $x$-axis $Z(\y)$, whose generic points are $(\x)$ and $(\y)$, respectively. Since $\ann(\y)=(\x)$, the function $f$ obtained from [Proposition 10](#prop10){: data-lid="22qna" } is precisely $\y$, and indeed $\supp(\y)=Z(\x)$ is the entire $y$-axis. Now consider an open set that excludes the generic point $(\x)$, such as $U=D(\x)$. From $\x\y=0$ we obtain

$$\y=\x^{-1}(\x\y)=0\qquad\text{in $A_\x$}$$

so $\y\vert_U=0$. That is, the moment we take $U$ as the domain, the function $\y$, which carries the information about the $y$-axis, becomes indistinguishable from the rational function $0$. This precisely reflects the fact that $U$ misses an entire component, the $y$-axis.

::: Example 13
Let us see concretely what rational functions look like on $X=\Spec \mathbb{K}[\x_1,\x_2]/(\x_2^2,\x_1\x_2)$ from [Example 11](#ex11){: data-lid="t3ugt" }. By the second result of [\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="fgdns" }, the set of all zero-divisors of $A=\mathbb{K}[\x_1,\x_2]/(\x_2^2,\x_1\x_2)$ is equal to the union of the associated primes

$$(\x_2)\cup(\x_1,\x_2)=(\x_1,\x_2)$$

so the non-zerodivisors are precisely the elements that do not vanish at the origin, that is, elements of the form $s=q(\x_1)+c'\x_2$ with $q(0)\ne0$. Such an $s$ belongs to neither of the two associated primes $(\x_2),(\x_1,\x_2)$, so $D(s)$ contains both associated points of $X$ and is a valid domain satisfying the condition of [Definition 12](#def12){: data-lid="hwdbq" }. By [§Affine Scheme, ⁋Lemma 6](/en/math/scheme_theory/affine_schemes#lem6){: data-lid="raedx" }, the functions on it are given by $A_s$.

We claim that the rational functions defined on these domains $D(s)$ already give all rational functions on $X$. Let $U$ be an arbitrary domain, and write $X\setminus U=Z(I)$. Since $U$ must contain the associated points, $I$ must contain a function that does not vanish at the origin, that is, an element not contained in the ideal $(\x_1,\x_2)$. Such an element is precisely a non-zerodivisor $s$ as above, and from $s\in I$ we obtain $D(s)\subseteq U$. Thus every domain contains such a $D(s)$, and we can restrict a function defined on $U$ to $D(s)$. Since $D(s)$ already contains all associated points, the injectivity of ($\ast$) implies that distinct functions on $U$ remain distinct on $D(s)$. For the same reason, the map ($\ast$) for $U$ factors as this restriction followed by the map ($\ast$) for $D(s)$, so restricting a function on $U$ to $D(s)$ does not change its image, that is, the rational function it defines.

It follows that the total quotient ring $K(X)$ formed by all rational functions on $X$, in the notation of [Example 11](#ex11){: data-lid="p3s3r" }, takes the form

$$K(X)=\left\{\frac{p(\x_1)+c\x_2}{q(\x_1)+c'\x_2} \mid q(0)\neq0\right\}$$

This parallels the classical case, where the fraction field is the collection of rational expressions whose denominator is not $0$, except that the denominator is now required not to vanish at the origin either (and not just at the generic point).

Unlike the classical function field, this $K(X)$ contains nonzero nilpotents, and this is precisely due to the embedded point. Specifically, $\x_2$ is nilpotent, satisfying $\x_2^2=0$, yet it is a nonzero function in $K(X)$. If [Definition 12](#def12){: data-lid="7yy9s" } did not require the domain to contain this embedded point, then $D(\x_1)$, which excludes the origin, would also be allowed as a domain. As we saw in [Example 11](#ex11){: data-lid="o1sue" }, $\x_2$ is already $0$ there, so $\x_2$ would vanish in $K(X)$, and $K(X)$ would fail to detect the thickening of $X$ in the nilpotent direction.
:::

More generally, the rational functions on a locally Noetherian scheme $X$ form the *total quotient ring* $K(X)$, constructed in the same way as above. If $X$ is an integral scheme, then $X$ is in particular irreducible and thus has a unique generic point $\xi$, which must correspond, for any affine open subset $U\cong\Spec A$, to the unique minimal prime ideal $(0)$ of the integral domain $A$. The localization at this point is obtained by inverting all nonzero elements of $A$, so it equals $\Frac(A)$, and hence $K(X)\cong \mathcal{O}_{X,\xi}\cong \Frac(A)$. This shows that the fraction field of $A$, already familiar as the field of rational functions when $X$ is a single affine open $\Spec A$, plays the same role for general integral schemes.

---
**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).

---
[^1]: Here we used the fact that $X$ has only finitely many irreducible components. This ensures that the union of the remaining components is again closed, so if the two closed sets did not meet, both would also be open, contradicting connectedness.
