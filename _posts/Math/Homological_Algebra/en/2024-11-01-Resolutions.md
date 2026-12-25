---
title: "Resolutions"
description: "We define projective and injective objects in an abelian category, and explain left and right resolutions, including projective and injective resolutions."
excerpt: "Projective and injective resolutions and their uniqueness"

categories: [Math / Homological Algebra]
permalink: /en/math/homological_algebra/resolutions
sidebar: 
    nav: "homological_algebra-en"

date: 2024-11-01
weight: 4
translated_at: 2026-07-14T00:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-11T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Projective and Injective Resolutions

We defined projective and injective modules in [\[Multilinear Algebra\] §Projective, Injective, and Flat Modules, ⁋Definition 3](/en/math/multilinear_algebra/various_modules#def3){: data-lid="r6nwy" }. Rephrasing the definitions in terms of diagrams gives the notions of projective and injective objects in a general abelian category.

::: Definition 1
Fix an abelian category $\mathcal{A}$.

1. An object $P$ of $\mathcal{A}$ is called a *projective object* if, for every diagram
    
    {% diagram Math/Homological_Algebra/Resolutions-1.svg width="9.55em" alt="Projective_object-1" %}

    there exists at least one $P \rightarrow B$ making the following diagram

    {% diagram Math/Homological_Algebra/Resolutions-2.svg width="9.55em" alt="Projective_object-2" %}

    commute.  
    We say that $\mathcal{A}$ has *enough projectives* if for every object $A$ of $\mathcal{A}$ there exist a projective object $P$ and an exact sequence $P \rightarrow A \rightarrow 0$. 
2. An object $I$ of $\mathcal{A}$ is called an *injective object* if, for every diagram
    
    {% diagram Math/Homological_Algebra/Resolutions-3.svg width="9.51em" alt="Injective_object-1" %}

    there exists at least one $B \rightarrow I$ making the following diagram

    {% diagram Math/Homological_Algebra/Resolutions-4.svg width="9.51em" alt="Injective_object-2" %}

    commute.  
    We say that $\mathcal{A}$ has *enough injectives* if for every object $A$ of $\mathcal{A}$ there exist an injective object $I$ and an exact sequence $0 \rightarrow A \rightarrow I$. 
:::

We also need the following definition.

::: Definition 2
Let $M$ be an object of an abelian category $\mathcal{A}$.

1. A *left resolution* of $M$ consists of a chain complex $P_\bullet$ and an *augmentation map* $\epsilon: P_0 \rightarrow M$ such that the chain complex
    
    $$\cdots \rightarrow P_2 \rightarrow P_1 \rightarrow P_0 \overset{\epsilon}{\rightarrow} M \rightarrow 0$$

    is exact. If all the $P_i$ are projective objects, we call it a *projective resolution*.
2. A *right resolution* of $M$ consists of a cochain complex $I^\bullet$ and an *augmentation map* $\eta: M \rightarrow I^0$ such that the cochain complex
    
    $$0 \rightarrow M \overset{\eta}{\rightarrow} I^0 \rightarrow I^1 \rightarrow I^2 \rightarrow \cdots$$

    is exact. If all the $I^i$ are injective objects, we call it an *injective resolution*.
:::

A projective object of $\mathcal{A}$ is an injective object of $\mathcal{A}^\op$, so if $\mathcal{A}$ has enough projectives, then $\mathcal{A}^\op$ has enough injectives. Moreover, a projective resolution of $M$ in $\mathcal{A}$ is the same as an injective resolution of $M$ in $\mathcal{A}^\op$. It therefore suffices to prove the following proposition for projective resolutions.

::: Proposition 3
If an abelian category $\mathcal{A}$ has enough projectives, then every object $M$ of $\mathcal{A}$ has a projective resolution. Similarly, if an abelian category $\mathcal{A}$ has enough injectives, then every object $M$ of $\mathcal{A}$ has an injective resolution.
:::
::: Proof
Since $\mathcal{A}$ has enough projectives, we can choose a surjection $\epsilon_0:P_0 \rightarrow M$ with $P_0$ projective. Let $M_0=\ker \epsilon_0$. In the same way, we can choose a surjection $\epsilon_1:P_1 \rightarrow M_0$ with $P_1$ projective. Let $d_1=\iota_0\circ\epsilon_1$ be the composition of $\epsilon_1: P_1 \rightarrow M_0$ with the inclusion $\iota_0: M_0 \rightarrow P_0$. The situation so far is shown in the following diagram.

{% diagram Math/Homological_Algebra/Resolutions-5.svg width="20.08em" alt="splicing-1" %}

Continuing in this way, setting $M_n=\ker \epsilon_n$ whenever $\epsilon_n:P_n \rightarrow M_{n-1}$ is given, we obtain the following commutative diagram

{% diagram Math/Homological_Algebra/Resolutions-6.svg width="39.96em" alt="splicing-2" %}

In the middle row

$$\cdots \overset{d_3}{\rightarrow} P_2 \overset{d_2}{\rightarrow} P_1 \overset{d_1}{\rightarrow} P_0 \overset{\epsilon_0}{\rightarrow} M \rightarrow 0$$

we have, for $n\geq 2$,

$$\im(d_n)=\im(\iota_{n-1}\circ\epsilon_n)=\im(\iota_{n-1})=\ker(\epsilon_{n-1})=\ker(\iota_{n-2}\circ\epsilon_{n-1})=\ker(d_{n-1})$$

and for $n=1$ we also have $\im(d_1)=\im(\iota_0\circ\epsilon_1)=\im(\iota_0)=\ker(\epsilon_0)$. Here, $\im(\iota_{n-1}\circ\epsilon_n)=\im(\iota_{n-1})$ holds because $\epsilon_n$ is surjective, and $\ker(\epsilon_{n-1})=\ker(d_{n-1})$ holds because $\iota_{n-2}$ is injective. Therefore $P_\bullet$ is a projective resolution of $M$.
:::

One of our goals in this post is to prove that every $A$-module has a projective resolution and an injective resolution. By [Proposition 3](#prop3){: data-lid="f3ivp" }, it suffices to prove that $\lMod{A}$ has enough projectives and enough injectives. The case of projectives is easy.

::: Proposition 4
The category $\lMod{A}$ has enough projectives.
:::
::: Proof
For any $M\in\lMod{A}$, [\[Multilinear Algebra\] §Bases, ⁋Proposition 2](/en/math/multilinear_algebra/basis_of_free_modules#prop2){: data-lid="39ptc" } gives a free module $F$ and a surjection $F \rightarrow M$, and by [\[Multilinear Algebra\] §Projective, Injective, and Flat Modules, ⁋Proposition 4](/en/math/multilinear_algebra/various_modules#prop4){: data-lid="vumg5" }, $F$ is projective.
:::

However, since we know nothing about $\lMod{A}^\op$, this result does not imply that $\lMod{A}$ has enough injectives. The following proposition therefore needs its own proof.

::: Proposition 5
The category $\lMod{A}$ has enough injectives.
:::
::: Proof
It is not difficult to show that a functor with an exact left adjoint preserves injective objects. The coextension of scalars $\Ab \rightarrow \lMod{A}$ along the ring homomorphism $\mathbb{Z}\rightarrow A$ is a right adjoint of the restriction of scalars, which is exact, so it sends injective objects of $\Ab$ to injective objects of $\lMod{A}$. ([\[Algebraic Structures\] §Change of Scalars, ⁋Proposition 7](/en/math/algebraic_structures/change_of_base_ring#prop7){: data-lid="r62ex" }) Now let $M$ be any $A$-module, regarded as an abelian group, and choose an injection $j:M\rightarrow I$ into an injective object $I$ of $\Ab$. The $A$-module homomorphism $M\rightarrow\Hom_\mathbb{Z}(A,I)$ obtained by adjunction is given by $m\mapsto(a\mapsto j(am))$. Evaluating it at $a=1$ gives back $j$, so it is also an injection. Therefore, it suffices to prove that $\Ab$ has enough injectives. For this, given any $G\in\Ab$, we set

$$I(G)=\prod_{f\in\Hom_\Ab(G, \mathbb{Q}/\mathbb{Z})} \mathbb{Q}/\mathbb{Z}$$

and define $e_G:G \rightarrow I(G)$ by $g\mapsto (f(g))_{f\in\Hom(G, \mathbb{Q}/\mathbb{Z})}$.
:::

## Uniqueness of Resolutions

The uniqueness of projective and injective resolutions follows from the following stronger theorem.

::: Theorem 6
Let $P_\bullet \rightarrow M$ be a projective resolution and let $u:M \rightarrow N$ be any morphism. Then for any left resolution $Q_\bullet \rightarrow N$, there exists a chain map $f:P_\bullet \rightarrow Q_\bullet$ making the following diagram

{% diagram Math/Homological_Algebra/Resolutions-7.svg width="20.13em" alt="comparison_proj" %}

commute, and it is unique up to homotopy.  
Similarly, let $N \rightarrow I^\bullet$ be an injective resolution and let $u: M \rightarrow N$ be any morphism. Then for any right resolution $M \rightarrow J^\bullet$, there exists a chain map $f:J^\bullet \rightarrow I^\bullet$ making the following diagram

{% diagram Math/Homological_Algebra/Resolutions-8.svg width="19.82em" alt="comparison_inj" %}

commute, and it is unique up to homotopy.
:::
::: Proof
We begin with the first claim. Let $\varepsilon:P_0 \rightarrow M$ and $\varepsilon':Q_0 \rightarrow N$ be the augmentations of the two resolutions.

**(Existence of a chain map)** We construct the $f_n$ inductively. Since $\varepsilon'$ is surjective and $P_0$ is projective, the morphism $u\circ\varepsilon:P_0 \rightarrow N$ lifts to some $f_0:P_0 \rightarrow Q_0$ with $\varepsilon'\circ f_0=u\circ \varepsilon$. Now suppose that $f_0,\ldots,f_{n-1}$ have been constructed so that the diagram commutes, and consider the composition $\varphi=f_{n-1}\circ d_n^P:P_n \rightarrow Q_{n-1}$. Then for $n\geq 2$,

$$d_{n-1}^Q\circ\varphi=d_{n-1}^Q\circ f_{n-1}\circ d_n^P=f_{n-2}\circ d_{n-1}^P\circ d_n^P=0$$

and for $n=1$ we also have $\varepsilon'\circ f_0\circ d_1^P=u\circ\varepsilon\circ d_1^P=0$. Therefore $\im\varphi$ is contained in $\ker d_{n-1}^Q$ (or $\ker\varepsilon'$ when $n=1$), which equals $\im d_n^Q$ since $Q_\bullet \rightarrow N$ is a resolution. Since $P_n$ is projective and $d_n^Q:Q_n \rightarrow \im d_n^Q$ is surjective, there exists $f_n:P_n \rightarrow Q_n$ such that $d_n^Q\circ f_n=\varphi$.

**(Uniqueness up to homotopy)** Let $f,f'$ be two chain maps making the diagram commute, and let $g=f-f'$. Then $g$ is a chain map satisfying $\varepsilon'\circ g_0=u\circ\varepsilon-u\circ\varepsilon=0$. We inductively construct a homotopy $s_n:P_n \rightarrow Q_{n+1}$ such that $g_n=d_{n+1}^Q\circ s_n+s_{n-1}\circ d_n^P$ holds for all $n$, where $s_{-1}=0$.

First, $\varepsilon'\circ g_0=0$ gives $\im g_0\subseteq \ker\varepsilon'=\im d_1^Q$, so by the projectivity of $P_0$ there exists $s_0:P_0 \rightarrow Q_1$ such that $d_1^Q\circ s_0=g_0$. Now suppose that $s_0,\ldots,s_{n-1}$ have been constructed, and let $\psi=g_n-s_{n-1}\circ d_n^P$. Then

$$d_n^Q\circ\psi=d_n^Q\circ g_n-(d_n^Q\circ s_{n-1})\circ d_n^P=g_{n-1}\circ d_n^P-(g_{n-1}-s_{n-2}\circ d_{n-1}^P)\circ d_n^P=s_{n-2}\circ d_{n-1}^P\circ d_n^P=0$$

so $\im\psi\subseteq\ker d_n^Q=\im d_{n+1}^Q$, and again by the projectivity of $P_n$ there exists $s_n:P_n \rightarrow Q_{n+1}$ such that $d_{n+1}^Q\circ s_n=\psi$. Then $g_n=d_{n+1}^Q\circ s_n+s_{n-1}\circ d_n^P$ by definition.

For the second claim, we simply dualize the proof of the first. Let $\eta:M \rightarrow J^0$ and $\eta':N \rightarrow I^0$ be the augmentations of the two resolutions. Since $\eta$ is injective and $I^0$ is an injective object, the morphism $\eta'\circ u:M \rightarrow I^0$ extends to some $f^0:J^0 \rightarrow I^0$ with $f^0\circ\eta=\eta'\circ u$. Now suppose that $f^0,\ldots,f^{n-1}$ have been constructed, and consider the composition $d_I^{n-1}\circ f^{n-1}:J^{n-1} \rightarrow I^n$. By the same computation as above, this map is $0$ on $\im d_J^{n-2}=\ker d_J^{n-1}$, so it induces a morphism from $J^{n-1}/\ker d_J^{n-1}$ to $I^n$, where $J^{n-1}/\ker d_J^{n-1}\hookrightarrow J^n$ is an injective morphism. Since $I^n$ is an injective object, this morphism extends to all of $J^n$, giving $f^n:J^n \rightarrow I^n$, and by construction $f^n\circ d_J^{n-1}=d_I^{n-1}\circ f^{n-1}$.
:::

We conclude by proving a lemma that will play an important role in the next post.

::: Lemma 7
Consider a short exact sequence

$$0 \rightarrow A'\overset{i}{\rightarrow}A\overset{p}{\rightarrow}A'' \rightarrow 0$$

and let $P_\bullet'$, $P_\bullet''$ be projective resolutions of $A'$, $A''$. Then the chain complex $P_\bullet$ defined by $P_n=P_n'\oplus P_n''$ is a projective resolution of $A$, and there exists an exact sequence

$$0 \rightarrow P' \rightarrow P \rightarrow P'' \rightarrow 0$$

between these complexes.
:::
::: Proof
The given data can be drawn as follows.

{% diagram Math/Homological_Algebra/Resolutions-9.svg width="20.45em" alt="horseshoe-initial" %}

Since $P_0''$ is projective, we can define $P_0'' \rightarrow A$. We already have $P_0' \rightarrow A$ as the composition of $i$ and $\epsilon'$, so taking the direct sum of the two gives $\epsilon:P_0 \rightarrow A$. By [§Diagram chasing, ⁋Theorem 6](/en/math/homological_algebra/diagram_chasing#thm6){: data-lid="4wu4j" } we then obtain the following diagram

{% diagram Math/Homological_Algebra/Resolutions-10.svg width="20.95em" alt="horseshoe-induction" %}

and in particular the following diagram

{% diagram Math/Homological_Algebra/Resolutions-11.svg width="21.71em" alt="horseshoe-finish" %}

Repeating this process, we obtain $P_\bullet$.
:::

---

**References**

**[Wei]** C.A. Weibel. *An Introduction to Homological Algebra*. Cambridge Studies in Advanced Mathematics. Cambridge University Press, 1995.
