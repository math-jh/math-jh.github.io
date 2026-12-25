---
title: "Diagram chasing"
description: "We prove the five lemma and the snake lemma, two key lemmas of homological algebra, by diagram chasing, and discuss how they generalize via the Freyd-Mitchell embedding theorem."
excerpt: "Proofs of the five lemma and the snake lemma"

categories: [Math / Homological Algebra]
permalink: /en/math/homological_algebra/diagram_chasing
sidebar: 
    nav: "homological_algebra-en"

date: 2022-09-10
weight: 1
translated_at: 2026-05-31T12:00:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-10T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Homological algebra is, as the name says, the study of chain complexes through their homology. ([\[Category Theory\] §Abelian Categories, ⁋Definition 4](/en/math/category_theory/abelian_categories#def4){: data-lid="yy10y" }) Chain complexes are defined in an arbitrary abelian category, but by the Freyd-Mitchell embedding theorem, every such category can be embedded as a full subcategory of a suitable $\lMod{A}$. ([\[Category Theory\] §Abelian Categories, ⁋Theorem 8 (Freyd-Mitchell embedding theorem)](/en/math/category_theory/abelian_categories#thm8){: data-lid="0tnor" }) 

In this post, we prove the five lemma and the snake lemma, two indispensable tools of homological algebra. They can be proved using only the universal properties of kernels and cokernels, but this can make the arguments unnecessarily long, so we carry out all proofs in $\lMod{A}$. In particular, we are free to pick elements of each object. This style of proof is called diagram chasing, and working in $\lMod{A}$ instead of an arbitrary abelian category is justified by the Freyd-Mitchell embedding theorem mentioned above.

## The Five Lemma

::: Proposition 1 (The four lemma)
Consider a commutative diagram with exact rows

{% diagram Math/Homological_Algebra/Diagram_Chasing-1.svg width="15.65em" alt="Four_lemma" %}

in which $\alpha$ is surjective and $\delta$ is injective. Then the following hold.

1. If $\gamma$ is surjective, then $\beta$ is also surjective.
2. If $\beta$ is injective, then $\gamma$ is also injective.
:::
::: Proof
1. Let $b'\in B'$. We must find $b\in B$ such that $\beta(b)=b'$. Since $\gamma$ is surjective by assumption, there exists $c\in C$ such that $\gamma(c)=g'(b')\in C'$. Now
  
    $$\delta(h(c))=h'(\gamma(c))=h'(g'(b'))=0$$

    so $h(c)\in\ker\delta$, and since $\delta$ is injective, $h(c)=0$. Thus $c\in\ker(h)=\im(g)$, so there exists $b_0\in B$ such that $g(b_0)=c$. Consider the element $b'-\beta(b_0)\in B'$. We have

    $$g'(b'-\beta(b_0))=g'(b')-g'(\beta(b_0))=\gamma(c)-\gamma(g(b_0))=\gamma(c)-\gamma(c)=0$$

    so $b'-\beta(b_0)\in\ker(g')=\im(f')$. Therefore, there exists $a'\in A'$ such that $f'(a')=b'-\beta(b_0)$. Since $\alpha$ is surjective, there exists $a\in A$ satisfying $\alpha(a)=a'$. Then

    $$\beta(f(a))=f'(\alpha(a))=f'(a')=b'-\beta(b_0)$$

    and therefore $b=b_0+f(a)$ satisfies $\beta(b)=b'$.
2. Suppose that $c\in C$ satisfies $\gamma(c)=0$. We must show that $c=0$. First,

    $$0=h'(0)=h'(\gamma(c))=\delta(h(c))$$

    and since $\delta$ is injective, $h(c)=0$. Thus $c\in\ker(h)=\im(g)$, so there exists $b_0\in B$ such that $g(b_0)=c$. The element $\beta(b_0)$ of $B'$ satisfies

    $$g'(\beta(b_0))=\gamma(g(b_0))=\gamma(c)=0$$

    so $\beta(b_0)\in\ker(g')=\im(f')$. Therefore, there exists $a'\in A'$ such that $f'(a')=\beta(b_0)$, and since $\alpha$ is surjective, there also exists $a\in A$ satisfying $\alpha(a)=a'$. Let $b=b_0-f(a)$. Then

    $$g(b)=g(b_0-f(a))=g(b_0)-g(f(a))=g(b_0)=c$$

    holds. Moreover, 

    $$\beta(b)=\beta(b_0-f(a))=\beta(b_0)-\beta(f(a))=\beta(b_0)-f'(\alpha(a))=\beta(b_0)-f'(a')=\beta(b_0)-\beta(b_0)=0$$

    so $b\in\ker(\beta)$, and since $\beta$ is injective, $b=0$. Therefore $c=g(b)=0$, and $\gamma$ is injective.
:::

The proposition has the following two immediate corollaries.

::: Corollary 2 (The five lemma)
Consider a commutative diagram with exact rows

{% diagram Math/Homological_Algebra/Diagram_Chasing-2.svg width="20.37em" alt="five_lemma" %}

If $\alpha,\beta,\delta,\epsilon$ are all bijective, then $\gamma$ is also bijective.
:::

::: Corollary 3 (The short five lemma)
Consider a commutative diagram with exact rows

{% diagram Math/Homological_Algebra/Diagram_Chasing-3.svg width="18.99em" alt="short_five_lemma" %}

If $\alpha,\gamma$ are both injective, then $\beta$ is also injective, and if $\alpha,\gamma$ are both surjective, then $\beta$ is also surjective.
:::

## The Snake Lemma

Our main goal in the rest of this post is to prove the snake lemma, for which we need two preliminary lemmas.

::: Lemma 4
Consider a commutative square

{% diagram Math/Homological_Algebra/Diagram_Chasing-4.svg width="6.33em" alt="induced_morphism" %}

Then $\xi$ sends $\ker(h)$ into $\ker(h')$ and $\eta$ sends $\im(h)$ into $\im(h')$. In particular, the following maps

$$\xi^\sharp:\ker(h)\rightarrow\ker(h'),\quad \eta^\sharp:\im(h)\rightarrow\im(h'),\quad\xi^\ast:X/\ker(h)\rightarrow X'/\ker(h'),\quad \eta^\ast:\coker(h)\rightarrow\coker(h')$$

are well-defined.
:::
::: Proof
Consider the composition $\xi\circ i:\ker h\rightarrow X'$ of $i:\ker(h)\rightarrow X$ and $\xi$. Then

$$h'\circ(\xi\circ i)=(\eta\circ h)\circ i=\eta\circ 0=0$$

so the universal property of the kernel gives a unique $\xi^\sharp:\ker(h)\rightarrow\ker(h')$.

{% diagram Math/Homological_Algebra/Diagram_Chasing-5.svg width="13.31em" alt="induced_morphism_kernel" %}

Similarly, for $p'\circ\eta:Y\rightarrow \coker (h')$ we have

$$(p'\circ\eta)\circ h=p'\circ(h'\circ\xi)=(p'\circ h')\circ\xi=0\circ\xi=0$$

so the universal property of $\coker(h)$ allows us to define $\eta^\ast$.

{% diagram Math/Homological_Algebra/Diagram_Chasing-6.svg width="14.34em" alt="induced_morphism_cokernel" %}

By definition $\coker(h)=Y/\im(h), \coker(h')=Y'/\im(h')$, so $\eta^\sharp$ is also well-defined because $\eta^\ast$ sends $0$ to $0$. Finally, for $\xi^\ast$, let $q:X'\rightarrow X'/\ker(h')$ be the quotient map. Then

$$\ker(h)\subseteq\ker(q\circ\xi)$$

and therefore $q\circ\xi$ induces $\xi^\ast:X/\ker(h)\rightarrow X'/\ker(h')$.
:::

This allows us to prove the following lemma.

::: Lemma 5
Consider a commutative diagram with exact rows

{% diagram Math/Homological_Algebra/Diagram_Chasing-7.svg width="10.95em" alt="induced_exact_sequence" %}

Then $f,g$ and $f',g'$ respectively induce the following two sequences:

$$\ker(\alpha)\rightarrow\ker(\beta)\rightarrow\ker(\gamma),\qquad \coker(\alpha)\rightarrow\coker(\beta)\rightarrow\coker(\gamma)$$

Moreover, if $f':A'\rightarrow B'$ is injective, then the first sequence is exact, and if $g:B\rightarrow C$ is surjective, then the second sequence is exact.
:::
::: Proof
By [Lemma 4](#lem4){: data-lid="yt1hi" }, $f,g$ and $f',g'$ respectively induce the two sequences

$$\ker(\alpha)\overset{f^\sharp}{\rightarrow}\ker(\beta)\overset{g^\sharp}{\rightarrow}\ker(\gamma),\qquad \coker(\alpha)\overset{(f')^\ast}{\rightarrow}\coker(\beta)\overset{(g')^\ast}{\rightarrow}\coker(\gamma)$$

in the statement. Let $i_A, i_B, i_C$ be the canonical maps from the kernels to $A,B,C$, respectively. Then

$$i_C\circ g^\sharp\circ f^\sharp=g\circ i_B\circ f^\sharp=g\circ f\circ i_A=0$$

and since $i_C$ is injective, $g^\sharp\circ f^\sharp=0$. Similarly, let $p_A,p_B,p_C$ be the canonical maps from $A',B',C'$ to the respective cokernels. Then

$$(g')^\ast\circ(f')^\ast\circ p_A=(g')^\ast\circ p_B\circ f'=p_C\circ g'\circ f'=0$$

and since $p_A$ is surjective, $(g')^\ast\circ(f')^\ast=0$. It therefore remains to show that $\ker(g^\sharp)\subseteq\im(f^\sharp)$ if $f':A'\rightarrow B'$ is injective, and that $\ker((g')^\ast)\subseteq\im((f')^\ast)$ if $g:B\rightarrow C$ is surjective.

First assume that $f'$ is injective. If $b\in\ker(\beta)$ satisfies $g^\sharp(b)=0$, then $g(b)=0$ by the definition of $g^\sharp$, so $b\in\ker(g)=\im(f)$. Thus there exists $a\in A$ such that $f(a)=b$. Now

$$(f'\circ\alpha)(a)=(\beta\circ f)(a)=\beta(f(a))=\beta(b)=0$$

and since $f'$ is injective, $a\in\ker(\alpha)$. Hence $f(a)=f^\sharp(a)=b$, so $b\in\im(f^\sharp)$.

Now assume that $g$ is surjective. Let $b'\in\coker(\beta)$ be an element of $\ker((g')^\ast)$, that is, $((g')^\ast)(b')=g'(b')+\im(\gamma)=0$. Since $g'(b')\in\im(\gamma)$, there exists $c\in C$ such that $\gamma(c)=g'(b')$, and since $g$ is surjective, there exists $b\in B$ such that $g(b)=c$. Then

$$g'(b')=\gamma(c)=(\gamma\circ g)(b)=(g'\circ\beta)(b)$$

so $b'-\beta(b)\in\ker(g')=\im(f')$. Choose $a'\in A'$ satisfying $f'(a')=b'-\beta(b)$. Since $f'(a')-b'\in\im(\beta)$, we have

$$f'(a')+\im(\beta)=b'+\im(\beta)$$

and therefore

$$((f')^\ast)(a'+\im(\alpha))=b'+\im(\beta)$$

holds.
:::

We can now finally prove the snake lemma.

::: Theorem 6 (The snake lemma)
Consider a commutative diagram

{% diagram Math/Homological_Algebra/Diagram_Chasing-8.svg width="18.99em" alt="snake_diagram" %}

where both the top and the bottom row are exact. Then there exists $\delta:\ker(\gamma)\rightarrow\coker(\alpha)$ connecting the two exact sequences

$$\ker(\alpha)\rightarrow\ker(\beta)\rightarrow\ker(\gamma),\qquad \coker(\alpha)\rightarrow\coker(\beta)\rightarrow\coker(\gamma)$$

obtained from [Lemma 5](#lem5){: data-lid="ug6c6" }, such that the resulting sequence

$$\ker(\alpha)\rightarrow\ker(\beta)\rightarrow\ker(\gamma)\rightarrow\coker(\alpha)\rightarrow\coker(\beta)\rightarrow\coker(\gamma)$$

is exact. 
:::
::: Proof
It suffices to construct $\delta$ and then show that the sequence above is exact at $\ker(\gamma)$ and at $\coker(\alpha)$. 

Let $c\in\ker(\gamma)$. Since $g$ is surjective, there exists $b\in B$ such that $g(b)=c$, and this $b$ satisfies

$$0=\gamma(c)=\gamma(g(b))=(\gamma\circ g)(b)=(g'\circ\beta)(b)=g'(\beta(b))$$

That is, $\beta(b)\in\ker(g')=\im(f')$. Hence there exists a unique $a'$ such that $f'(a')=\beta(b)$, and we set $\delta(c)=a'+\im(\alpha)\in \coker(\alpha)$. 

For $\delta$ to be well-defined, this value must not depend on the choice of $b$. Let $b_1\in B$ be another element satisfying $g(b_1)=c$, and choose $a_1'\in A'$ satisfying $f'(a_1')=\beta(b_1)$ in the same way. Then 

$$g(b_1-b)=g(b_1)-g(b)=c-c=0$$

so $b_1-b\in\ker(g)=\im(f)$. Choose $a\in A$ such that $f(a)=b_1-b$. Then

$$f'(\alpha(a))=\beta(f(a))=\beta(b_1)-\beta(b)=f'(a_1'-a')$$

and since $f'$ is injective, $\alpha(a)=a_1'-a'$. That is, $a_1'\equiv a' \mod{\im}(\alpha)$, so $\delta$ is well-defined. It is not difficult to show that $\delta$ is a homomorphism of $A$-modules.

We must show that, with this $\delta$, the sequence

$$\ker(\beta)\rightarrow\ker(\gamma)\rightarrow\coker(\alpha)\rightarrow\coker(\beta)$$ 

is exact. First let $b\in \ker(\beta)$ and write $\delta(g^\sharp(b))=a'+\im(\alpha)$, where $a'$ is determined by the equation $f'(a')=\beta(b)$. Since $b\in\ker(\beta)$, we have $f'(a')=0$, and since $f'$ is injective, $a'=0$. That is, $\delta\circ g^\sharp=0$. Similarly, for any $c\in\ker(\gamma)$, if we write $\delta(c)=a'+\im(\alpha)$, then 

$$((f')^\ast)(a'+\im(\alpha))=f'(a')+\im(\beta)=\beta(b)+\im(\beta)=0$$

holds. Therefore, it suffices to show that $\ker(\delta)\subseteq\im(g^\sharp)$ and $\ker((f')^\ast)\subseteq\im(\delta)$.

First let $c\in\ker(\delta)$. Take $b$ satisfying $g(b)=c$ and the element $a'$ defined by $f'(a')=\beta(b)$. Then $a'\in\im(\alpha)$. Choose $a\in A$ satisfying $\alpha(a)=a'$. Then

$$\beta(b)=f'(a')=f'(\alpha(a))=\beta(f(a))$$

so $b-f(a)\in\ker(\beta)$. Now

$$g^\sharp(b-f(a))=g(b-f(a))=g(b)-g(f(a))=g(b)=c$$

so $c\in\im g^\sharp$. 

Similarly, let $a'\in\ker((f')^\ast)$. Then $f'(a')\in\im(\beta)$, so there exists $b\in B$ such that $\beta(b)=f'(a')$. For this $b$,

$$\gamma(g(b))=(g'\circ\beta)(b)=(g'\circ f')(a')=0$$

holds, so $g(b)\in\ker(\gamma)$. Therefore $\delta(g(b))$ is defined, and since $b$ was chosen precisely so that $f'(a')=\beta(b)$, its value is $a'+\im(\alpha)$.
:::

The snake lemma owes its name to the shape that appears when the connecting map $\delta$ is drawn in the diagram, as follows.

{% diagram Math/Homological_Algebra/Diagram_Chasing-9.svg width="27.57em" alt="connecting_map_of_snake_diagram" %}

The snake lemma is mostly used to construct long exact sequences, as we will do in later posts, but it also has the following corollary.

::: Corollary 7 (The 3×3 lemma)
Consider a commutative diagram with exact rows

{% diagram Math/Homological_Algebra/Diagram_Chasing-10.svg width="19.41em" alt="Nine_lemma" %}

If the first two columns are both short exact sequences, then the last column is also a short exact sequence, and if the last two columns are both short exact sequences, then the first column is also a short exact sequence.
:::

---

**References**

**[Hu]** S.T. Hu, *Introduction to homological algebra*. University Microfilms, 1979.
