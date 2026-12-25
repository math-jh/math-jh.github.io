---
title: "Group Isomorphisms"
description: "We discuss the first, second, third, and fourth isomorphism theorems for groups. Using the canonical decomposition, we study properties of normal subgroups and quotient groups, and we also look at coequalizers of homomorphisms."
excerpt: "The first, second, third, and fourth isomorphism theorems and coequalizers of homomorphisms"

categories: [Math / Algebraic Structures]
permalink: /en/math/algebraic_structures/isomorphism_theorems
sidebar: 
    nav: "algebraic_structures-en"

date: 2022-11-30
weight: 6
translated_at: 2026-08-16T11:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-05T15:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## The first isomorphism theorem

We begin with an easy lemma.

::: Lemma 1
For any homomorphism $f:G\rightarrow G'$, $\ker f$ is a normal subgroup of $G$.
:::
::: Proof
For any $g\in G$ and $x\in \ker f$,

$$f(gxg^{-1})=f(g)f(x)f(g^{-1})=f(g)e'f(g)^{-1}=f(g)f(g)^{-1}=e'.$$
:::

Now consider the equivalence relation defined by $\ker f$:

$$x\sim y\iff xy^{-1}\in\ker f$$

The equation

$$f(y)=e'f(y)=f(xy^{-1})f(y)=f(xy^{-1}y)=f(x)$$

shows that $x\sim y\iff f(x)=f(y)$. That is, $\sim$ is nothing other than the equivalence relation defined by the function $f$ ([\[Set Theory\] §Examples of Equivalence Relations, ⁋Definition 2](/en/math/set_theory/examples_of_equivalence#def2){: data-lid="8z4v8" }), and by the definition of a quotient group, the canonical map $p:G\rightarrow G/\ker f$ is a homomorphism. The canonical decomposition of $f$ now gives a bijection $h:G/\ker f\rightarrow\im f$. For any $[x], [x']\in G/\ker f$, we have

$$h([x][x'])=h([xx'])=f(xx')=f(x)f(x')=h([x])h([x'])$$

so $h$ is a homomorphism, and therefore an isomorphism. 

::: Theorem 2 (The first isomorphism theorem)
For any homomorphism $f:G\rightarrow G'$, we have $G/\ker f\cong \im f$.
:::

Using [\[Set Theory\] §Examples of Equivalence Relations, ⁋Proposition 7](/en/math/set_theory/examples_of_equivalence#prop7){: data-lid="jdu4n" }, we also obtain the following proposition.

::: Proposition 3
For any homomorphism $f:G\rightarrow G'$ and any normal subgroup $N$ of $G$, there exists $\bar{f}:G/N\rightarrow G'$ satisfying $f=\bar{f}\circ p$ if and only if $N\leq \ker f$. In this case, since $p$ is surjective, $\bar{f}$ is uniquely determined. 
:::

## The second isomorphism theorem

To prove the second isomorphism theorem, we need the following lemma. Here $N\vee K$ denotes the smallest subgroup of $G$ containing the union $N\cup K$, that is, $\langle N\cup K\rangle$, and $NK$ denotes the set

$$NK=\{nk\mid n\in N,k\in K\}$$

::: Lemma 4
Let $K$ be a subgroup and $N$ a normal subgroup of a group $G$. Then the following hold.

1. $N\cap K$ is a normal subgroup of $K$.
2. $N$ is a normal subgroup of $N\vee K$.
3. $NK=N\vee K=KN$.
:::
::: Proof
1. Let $n\in N\cap K$ and $k\in K$. Then $knk^{-1}$ lies in $K$ because it is a product of elements of $K$, and it lies in $N$ because $N$ is a normal subgroup of $G$. Therefore, $knk^{-1}\in N\cap K$.
2. It is clear that $N$ is a subgroup of $N\vee K$. Moreover, for any $g\in N\vee K$ and $n\in N$, we have $gng^{-1}\in N$.
3. For any $nk\in NK$, since $n,k\in N\vee K$, we have $nk\in N\vee K$. Thus it remains to show the reverse inclusion. Consider the subset of $G$ consisting of all products $n_1k_1\cdots n_rk_r$ of elements of $N$ and $K$. One can easily verify that this set is a subgroup, and since this subgroup contains both $N$ and $K$, it also contains $N\vee K$.[^1]  
Therefore, every element of $N\vee K$ can be written in the form $n_1k_1\cdots n_rk_r$. Now since $N$ is a normal subgroup of $N\vee K$, we have $k_1n_2=n_2'k_1$ for some $n_2'\in N$. Repeating this process, we can rewrite $n_1k_1\cdots n_rk_r$ as an element of $NK$.
:::

::: Theorem 5 (The second isomorphism theorem)
Let $K$ be a subgroup and $N$ a normal subgroup of a group $G$. Then $K/(N\cap K)\cong NK/N$.
:::
::: Proof
By the preceding lemma, $N$ is a normal subgroup of $NK=N\vee K=KN$. Since $K\subseteq NK$, we can consider the composition of homomorphisms

$$K\overset{\iota}{\hookrightarrow}NK\overset{\pi}{\twoheadrightarrow}NK/N$$ 

Then

$$\ker(\pi\iota)=(\pi\iota)^{-1}(e)=\iota^{-1}(\ker\pi)=\iota^{-1}(N)=K\cap N$$

so applying the first isomorphism theorem to $\pi\iota$ yields

$$K/\ker(\pi\iota)=K/(K\cap N)\cong\im(\pi\iota)$$

Now every element of $NK/N$ is of the form $nkN$, and since there exists some $n'\in N$ such that $nk=kn'$, any element $nkN$ of $NK/N$ satisfies

$$nkN=kn'N=kN=\pi(k)=\pi(\iota(k))\in\im(\pi\iota)$$

and the desired result follows.
:::

The following figure shows the four subgroups appearing in Theorem 5, ordered by inclusion from bottom to top,

{% diagram Math/Algebraic_Structures/Isomorphism_Theorems-1.svg width="13.73em" alt="The four subgroups of the second isomorphism theorem" %}

and Theorem 5 says that the quotients $K/(N\cap K)$ and $NK/N$, which correspond to two opposite edges, are isomorphic.

## The third isomorphism theorem

::: Theorem 6 (The third isomorphism theorem)
Let $H$ and $K$ be normal subgroups of a group $G$ with $K\leq H$. Then $H/K$ is a normal subgroup of $G/K$, and $(G/K)/(H/K)\cong G/H$.  
:::
::: Proof
This is the decomposition given after [\[Set Theory\] §Examples of Equivalence Relations, ⁋Definition 8](/en/math/set_theory/examples_of_equivalence#def8){: data-lid="4rulz" }.
:::

## The fourth isomorphism theorem

The following theorem is one of the most useful of these results. Given a group $G$ and a normal subgroup $N$ of $G$, it shows that the function sending a subgroup $H$ of $G$ containing $N$ to the subgroup $H/N$ of $G/N$ and the function sending a subgroup $\overline{H}$ of $G/N$ to $p^{-1}(\overline{H})$ are inverses of each other. The proof of this takes only one line, but the point is that this bijection preserves intersections, indices, normality, and so on, and each of these facts needs its own proof. Since these proofs are purely technical, we omit them.

::: Theorem 7 (The fourth isomorphism theorem)
Let $G$ be a group and let $N$ be a normal subgroup of $G$. Then there exists an inclusion-preserving bijection between *the set of subgroups of $G$ containing $N$* and *the set of subgroups of $G/N$*. Moreover, this bijection preserves intersections, indices, normality, and so on.
:::

## Coequalizer of homomorphisms

Now let $f,g:G \rightarrow H$ be two group homomorphisms. We saw earlier that the equalizer $\Eq(f,g)$ of $f,g$ is always a subgroup of $G$. Their coequalizer is somewhat more complicated.

By the universal property of the coequalizer, $q:H\rightarrow\CoEq(f,g)$ is initial among the maps satisfying $q\circ f=q\circ g$. In $\Set$, we would take the equivalence relation $\sim$ on $H$ generated by

$$f(x)\sim g(x)\qquad\text{for all $x\in G$}$$

and the projection $H\rightarrow H/{\sim}$ would then be the coequalizer. In $\Grp$, however, we do not know whether the relation $\sim$ defined above is compatible with the group operation of $H$. That is, the subset

$$S=\{f(x)g(x)^{-1}\mid x\in G\}$$

is not a normal subgroup in general, so $H/S$ is not defined.

To resolve this, let $\overline{S}$ be the *normal closure* of $S$, that is, the smallest normal subgroup containing $S$. Then the quotient $H/\overline{S}$ of $H$ by $\overline{S}$ is well-defined.

::: Proposition 8
The quotient $q: H \rightarrow H/\overline{S}$ defined above is a coequalizer.
:::
::: Proof
First, for any $x\in G$, since $f(x)g(x)^{-1}\in S\subseteq\overline{S}=\ker q$, we have $q(f(x))=q(g(x))$, that is, $q\circ f=q\circ g$.

Now let $q': H \rightarrow H'$ be any group homomorphism satisfying $q'\circ f=q'\circ g$. Then $\ker q'$ is a normal subgroup by [Lemma 1](#lem1){: data-lid="7p4x3" }, and the condition $q'\circ f=q'\circ g$ together with

$$q'(f(x))=q'(g(x))\iff q'(f(x)g(x)^{-1})=e$$

shows that $f(x)g(x)^{-1}\in\ker q'$ for all $x\in G$. Therefore $\overline{S}\leq\ker q'$ by the definition of $\overline{S}$, and [Proposition 3](#prop3){: data-lid="7voem" } gives $\overline{q'}:H/\overline{S}\rightarrow H'$ satisfying $q'=\overline{q'}\circ q$. Such a $\overline{q'}$ is unique because $q$ is surjective.
:::

---

**References**

**[Bou]** Bourbaki, N. Algebra I. *Elements of Mathematics*. Springer. 1998.  

---

[^1]: One can also easily show that the reverse inclusion holds.
