---
title: "Long Exact Sequences"
description: "We show how a short exact sequence of chain complexes induces a long exact sequence in homology, with a proof using the snake lemma and diagram chasing."
excerpt: "The long exact sequence induced by a short exact sequence"

categories: [Math / Homological Algebra]
permalink: /en/math/homological_algebra/long_exact_sequence
sidebar: 
    nav: "homological_algebra-en"

date: 2023-01-02
weight: 3
translated_at: 2026-08-27T15:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-10T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now show that a short exact sequence in $\Ch(\mathcal{A})$ induces a *long exact sequence*.

## Long exact sequences

We saw earlier that the image and the kernel of a chain map $f_\bullet$ are the chain complexes formed by the images and the kernels of the $f_n$, respectively. It follows that

$$0\rightarrow A_\bullet\rightarrow B_\bullet\rightarrow C_\bullet\rightarrow 0$$

is a *short exact sequence* if and only if

$$0\rightarrow A_n\rightarrow B_n\rightarrow C_n\rightarrow 0$$

is a short exact sequence for every $n$.

The main result of this post is [Theorem 1](#thm1){: data-lid="8gqgm" } below. The snake lemma plays an important role in its proof, and the proof becomes easy once we use the explicit description of the connecting map available in $\lMod{A}$. As in [§Diagram chasing](/en/math/homological_algebra/diagram_chasing){: data-lid="2megj" }, we therefore rely on the Freyd-Mitchell embedding theorem and carry out the proof in $\lMod{A}$.

::: Theorem 1 (The long exact sequence)
Given a short exact sequence

$$0\rightarrow A_\bullet\rightarrow B_\bullet\rightarrow C_\bullet\rightarrow 0$$

there exists a *long exact sequence* in homology

$$\cdots\rightarrow H_n(A)\rightarrow H_n(B)\rightarrow H_n(C)\rightarrow H_{n-1}(A)\rightarrow \cdots$$

:::
::: Proof
Consider the following diagram

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-1.svg width="32.95em" alt="long_exact_sequence" %}

where the maps $\partial$ are all defined by formulas of the form $\partial^A(a+\im d^A_{n+1})=d_n^Aa\in\ker d^A_{n-1}$. One can easily verify that in this diagram, $\ker\partial^A$ equals $H_n(A)=\ker d_n^A/\im(d^A_{n+1})$ and $\coker\partial^A$ equals $H_{n-1}(A)=\ker d^A_{n-1}/\im d^A_n$.

Therefore, once we show that both the top and bottom rows are exact, the snake lemma yields the desired long exact sequence. To show this, consider the following diagram

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-2.svg width="23.09em" alt="long_exact_sequence_exactness" %}

Applying [§Diagram chasing, ⁋Lemma 5](/en/math/homological_algebra/diagram_chasing#lem5){: data-lid="plcik" } to this diagram, we obtain the two exact sequences

$$0\rightarrow \ker(d_n^A)\rightarrow \ker(d_n^B)\rightarrow \ker(d_n^C)$$

and

$$\coker(d_n^A)\rightarrow\coker(d_n^B)\rightarrow\coker(d_n^C)\rightarrow 0$$

The $0$ on the left is there because $\ker(d_n^A)\rightarrow\ker(d_n^B)$ is a restriction of the injective map $A_n\rightarrow B_n$ and hence is also injective. The $0$ on the right is there because $\coker(d_n^B)\rightarrow\coker(d_n^C)$ is induced by the surjective map $B_{n-1}\rightarrow C_{n-1}$ and hence is also surjective.
:::

The long exact sequence constructed above is functorial in the following sense.

::: Proposition 2
Given a chain map between two short exact sequences

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-3.svg width="19.45em" alt="morphism_in_SES" %}

there exists a chain map

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-4.svg width="35.72em" alt="functoriality" %}

between the corresponding long exact sequences.
:::
::: Proof
Write the two short exact sequences as

$$0 \rightarrow A_\bullet\overset{u}{\rightarrow}B_\bullet\overset{v}{\rightarrow}C_\bullet \rightarrow 0,\qquad 0 \rightarrow A_\bullet'\overset{u'}{\rightarrow}B_\bullet'\overset{v'}{\rightarrow}C_\bullet' \rightarrow 0$$

and let $f:A_\bullet \rightarrow A_\bullet'$, $g:B_\bullet \rightarrow B_\bullet'$, $h:C_\bullet \rightarrow C_\bullet'$ be the chain maps between them, so that $u'f=gu$ and $v'g=hv$.

In the diagram we want, the squares not involving the connecting morphism $\partial$ commute immediately by the functoriality of homology. For instance,

$$H_n(g)\circ H_n(u)=H_n(gu)=H_n(u'f)=H_n(u')\circ H_n(f)$$

and likewise for the square involving $v$. Therefore it suffices to show that the following square

$$\begin{aligned}H_n(C)&\overset{\partial}{\rightarrow} H_{n-1}(A)\\ H_n(h)\downarrow\quad&\qquad\quad\downarrow H_{n-1}(f)\\ H_n(C')&\overset{\partial'}{\rightarrow}H_{n-1}(A')\end{aligned}$$

commutes. Following the construction in the proof of [Theorem 1](#thm1){: data-lid="aja6h" }, $\partial$ is computed as follows. Let $[c]\in H_n(C)$. Since $v_n$ is surjective, there exists $b\in B_n$ such that $v_n(b)=c$. Since $v_{n-1}(d_n^Bb)=d_n^Cv_n(b)=d_n^Cc=0$, exactness gives a unique $a\in A_{n-1}$ such that $u_{n-1}(a)=d_n^Bb$, and then $\partial[c]=[a]$. This value is independent of the choice of the lift $b$: if $v_n(b)=v_n(\tilde{b})=c$, then there exists $\alpha\in A_n$ such that $b-\tilde{b}=u_n(\alpha)$, and the corresponding elements $a,\tilde{a}$ satisfy $u_{n-1}(a-\tilde{a})=d^B_n(b-\tilde{b})=u_{n-1}(d^A_n\alpha)$. By the injectivity of $u_{n-1}$ we have $a-\tilde{a}=d_n^A\alpha$, and hence $[a]=[\tilde{a}]$.

Now fix $[c]\in H_n(C)$ and the elements $b,a$ appearing in the construction above. We may take $g_n(b)$ as a lift of $h_n(c)\in C_n'$, since

$$v_n'(g_n(b))=h_n(v_n(b))=h_n(c)$$

We then have

$$d_n^{B'}(g_n(b))=g_{n-1}(d_n^Bb)=g_{n-1}(u_{n-1}(a))=u_{n-1}'(f_{n-1}(a))$$

so by the definition of $\partial'$,

$$\partial'[h_n(c)]=[f_{n-1}(a)]=H_{n-1}(f)(\partial[c])$$

That is, the square above commutes.
:::

## Quasi-isomorphic chain complexes

It is clear how to define an isomorphism between chain complexes.

::: Definition 3
Two chain complexes $C_\bullet$ and $D_\bullet$ are *isomorphic* if there exist chain maps $f:C_\bullet\rightarrow D_\bullet$, $g:D_\bullet\rightarrow C_\bullet$ such that $fg=\id_D$ and $gf=\id_C$. In this case, we call $f,g$ *isomorphisms* between the two chain complexes.
:::

This is equivalent to the existence of a chain map $(f_n)_{n\in\mathbb{Z}}$ in which each $f_n$ is an isomorphism.

In homological algebra, however, homology is the only tool available to us, so we may weaken the notion of isomorphism as follows.

::: Definition 4
Two chain complexes $C_\bullet$ and $D_\bullet$ are *quasi-isomorphic* if there exists a chain map $f:C_\bullet\rightarrow D_\bullet$ such that $H_n(f)$ is an isomorphism for every $n$. In this case, $f$ is called a *quasi-isomorphism*.[^1]
:::

By definition, isomorphic chain complexes are also quasi-isomorphic, but the converse does not hold. The only chain complex isomorphic to the sequence

$$\cdots\rightarrow 0\rightarrow 0\rightarrow 0\rightarrow\cdots$$

all of whose components are 0 is the sequence itself. On the other hand, if $C_\bullet$ is any exact sequence, then all of its homology modules are 0, so the zero map $C_\bullet\rightarrow 0$ is a quasi-isomorphism.

## Chain homotopy

If we weaken the notion of equivalence between chain complexes to quasi-isomorphism in this way, then by the same reasoning it makes sense to identify two chain maps whenever they define the same maps on homology. This leads to the following definition.

::: Definition 5
Let $f,g:C\rightarrow D$ be chain maps between two chain complexes $C,D$. A *chain homotopy* between $f$ and $g$ is a collection of maps $h_n:C_n\rightarrow D_{n+1}$ in the diagram

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-5.svg width="30.72em" alt="chain_homotopy" %}

such that $f_n-g_n=d_{n+1}^Dh_n+h_{n-1}d_n^C$. If there exists a chain homotopy between $f$ and $g$, we say that the chain maps $f$ and $g$ are *homotopic*.
:::

If a chain map $f$ satisfies $f=\dd{h}+hd$ for some $h$, then $h$ can be regarded as a chain homotopy between $f$ and $0$. When such an $h$ exists, we therefore say that $f$ is *null homotopic*.

::: Proposition 6
Homotopic chain maps $f,g:C\rightarrow D$ induce the same maps on homology.
:::
::: Proof
Let $[a]\in H_n(C)=\ker(d^C_{n})/\im(d^C_{n+1})$ with representative $a\in\ker(d_{n}^C)$. We must show that

$$f_n(a)-g_n(a)\in\im(d_{n+1}^D)$$

We have

$$(d_{n+1}^D\circ h_n)(a)+(h_{n-1}\circ d_n^C)(a)=f_n(a)-g_n(a)$$

and since $a\in \ker(d_n^C)$, we obtain

$$f_n(a)-g_n(a)=d_{n+1}^D(h_n(a))\in\im(d_{n+1}^D)$$
:::

A chain map $f:C\rightarrow D$ is called a *chain homotopy equivalence* if there exists a chain map $g:D\rightarrow C$ such that $gf$ is homotopic to $\id_C$ and $fg$ is homotopic to $\id_D$.

## Homotopy category

In view of [Proposition 6](#prop6){: data-lid="fh6iy" }, we can define the *homotopy category* $\mathbf{K}(\mathcal{A})$ as follows. We start with the following immediate lemma.

::: Lemma 7
Homotopy of chain maps is an equivalence relation.
:::

This gives an equivalence relation on $\Hom_{\Ch(\mathcal{A})}(C_\bullet,D_\bullet)$, and we define $\Hom_{\mathbf{K}(\mathcal{A})}(C_\bullet,D_\bullet)$ to be the resulting quotient set.

The category $\mathbf{K}(\mathcal{A})$ has the same objects as $\Ch(\mathcal{A})$, and its sets of morphisms are the $\Hom_{\mathbf{K}(\mathcal{A})}$ just defined. One can check that these sets have the structure of an abelian group.

Let $f,g:C\rightarrow D$ be homotopic chain maps. For any $u:B\rightarrow C$ and $v:D\rightarrow E$, consider the two maps $vfu$ and $vgu$. From the following diagram

{% diagram Math/Homological_Algebra/Long_Exact_Sequence-6.svg width="30.72em" alt="composition_in_homotopy_category" %}

we have

$$\begin{aligned}v_nf_nu_n-v_ng_nu_n&=v_n(f_n-g_n)u_n\\&=v_n(d_{n+1}h_n+h_{n-1}d_n)u_n\\&=d_{n+1}v_{n+1}h_nu_n+v_nh_{n-1}u_{n-1}d_n\end{aligned}$$

so

$$(h'_n=v_{n+1}h_nu_n)_{n\in\mathbb{Z}}$$

is a chain homotopy between $vfu$ and $vgu$. In other words, the equivalence relation defined above is compatible with composition in $\Ch(\mathcal{A})$.

By similar reasoning, one can show that $\mathbf{K}(\mathcal{A})$ is an additive category, and that the trivial functor $\Ch(\mathcal{A})\rightarrow\mathbf{K}(\mathcal{A})$ is an additive functor.

However, in general $\mathbf{K}(\mathcal{A})$ is not an abelian category.

## Mapping cone

In [Definition 4](#def4){: data-lid="pkm8l" }, we called two chain complexes quasi-isomorphic if they are connected by a chain map inducing isomorphisms on homology, and agreed to treat such complexes as the same. The mapping cone is a tool for determining whether a given chain map $f:C_\bullet \rightarrow D_\bullet$ is a quasi-isomorphism.

::: Definition 8
The *mapping cone* $\Cone(f)$ of a chain map $f:C_\bullet\rightarrow D_\bullet$ is the following chain complex

$$\cdots\rightarrow\underbrace{C_n\oplus D_{n+1}}_{\Cone(f)_{n+1}}\overset{d_{n+1}}{\rightarrow}\underbrace{C_{n-1}\oplus D_n}_{\Cone(f)_n}\overset{d_n}{\rightarrow}\underbrace{C_{n-2}\oplus D_{n-1}}_{\Cone(f)_{n-1}}\rightarrow\cdots$$

with differential given by

$$d_n(x,y)=(-d_{n-1}(x), d_n(y)-f_{n-1}(x))\qquad (x\in C_{n-1},y\in D_n)$$

:::

Let $f: C_\bullet \rightarrow D_\bullet$ be a chain map with mapping cone $\Cone(f)$, and consider the sequence of chain complexes

$$0 \rightarrow D \rightarrow \Cone(f) \overset{\delta}{\rightarrow} C[-1] \rightarrow0$$

where $D \rightarrow\Cone(f)$ sends $y$ to $(0,y)$ and $\delta$ sends $(x,y)$ to $-x$. It is immediate from the definitions of these maps that this is a short exact sequence, so [Theorem 1](#thm1){: data-lid="nxgqc" } gives the long exact sequence

$$\cdots \rightarrow H_{n+1}(\Cone(f)) \rightarrow H_n(C) \rightarrow H_n(D) \rightarrow H_n(\Cone(f)) \rightarrow H_{n-1}(C) \rightarrow \cdots$$

A closer look at the proof of the theorem shows that the connecting maps $H_n(C) \rightarrow H_n(D)$ here are precisely $H_n(f)$. Hence we obtain the following.

::: Corollary 9
A chain map $f: C_\bullet \rightarrow D_\bullet$ is a quasi-isomorphism if and only if $\Cone(f)$ is an exact sequence.
:::


---

**References**

**[Wei]** C.A. Weibel. *An Introduction to Homological Algebra*. Cambridge Studies in Advanced Mathematics. Cambridge University Press, 1995.

---

[^1]: In Korean, the natural translation of the prefix quasi- seems to be *jun-* (준-), but homomorphism is already translated as *jun-donghyeong-sasang* (준동형사상), so for quasi-isomorphism we had no choice but to coin the new term *yusa-donghyeong-sasang* (유사동형사상).
