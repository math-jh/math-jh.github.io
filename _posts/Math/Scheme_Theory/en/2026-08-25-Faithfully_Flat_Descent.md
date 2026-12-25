---
title: "Faithfully Flat Descent"
description: "We define faithfully flat morphisms and prove Grothendieck's descent theorem. The Amitsur complex yields descent for modules, which we extend to quasi-coherent sheaves and morphisms in the fpqc topology."
excerpt: "The Amitsur complex and Grothendieck's descent theorem"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/faithfully_flat_descent
sidebar: 
    nav: "scheme_theory-en"

date: 2026-08-25
weight: 27
translated_at: 2026-09-02T05:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-30T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
One of the most common constructions in algebraic geometry is gluing local objects together into a single object; the most familiar example is gluing sections of a sheaf along an open cover. This essentially uses only one special kind of base change, namely localization, but many situations of interest are more general. For example, the morphism $\Spec \mathbb{L}\rightarrow \Spec \mathbb{K}$ corresponding to a field extension $\mathbb{L}/\mathbb{K}$ cannot be regarded as an open embedding, since the residue fields differ.

The remedy is to allow not only open embeddings but also faithfully flat, quasi-compact morphisms as coverings. We first examine the algebraic reason why these deserve to be called coverings, and then carry the result over to geometry.

## Faithfully Flat Morphisms

As the name suggests, faithful flatness is flatness together with a kind of surjectivity.

::: Definition 1
A ring homomorphism $\phi: A \rightarrow B$ is *faithfully flat* if $B$ is a flat $A$-module and, for every $A$-module $M$, $M\otimes_A B=0$ implies $M=0$.
:::

In other words, faithfulness is the additional requirement that $-\otimes_A B$ never send a nonzero module to $0$. Faithful flatness can be characterized as follows.

::: Proposition 2
For a flat ring homomorphism $\phi: A \rightarrow B$, the following are equivalent.

1. $\phi$ is faithfully flat.
2. A sequence $M' \rightarrow M \rightarrow M''$ of $A$-modules is exact if and only if the sequence $M'\otimes_A B \rightarrow M\otimes_A B \rightarrow M''\otimes_A B$ of $B$-modules is exact.
3. The scheme morphism $\varphi: \Spec B \rightarrow \Spec A$ corresponding to $\phi$ is surjective.
:::
::: Proof
We first show that the first and second conditions are equivalent. Assume the first condition. Since $B$ is flat, applying $-\otimes_A B$ preserves exact sequences, so one direction of the second condition is trivial. The point is the converse. Suppose that

$$M'\otimes_AB \overset{f\otimes_AB}{\rightarrow} M\otimes_AB \overset{g\otimes_AB}{\rightarrow} M''\otimes_AB$$

is exact. Since

$$0=(g\otimes B)\circ(f\otimes B)=(g\circ f)\otimes B$$

the image of the map

$$\im(g\circ f)\otimes_A B \rightarrow M''\otimes_A B$$

induced by the inclusion is also $0$. On the other hand, this map comes from the injection $\im(g\circ f)\hookrightarrow M''$, so it is itself injective because $B$ is flat. Hence $\im(g\circ f)=0$ by faithfulness, i.e., $\im f\subseteq \ker g$. It remains to show that $H=\ker g/\im f$ is $0$. Since $B$ is flat, it is immediate that $H\otimes_A B=0$, so faithfulness again gives $H=0$, and the original sequence is exact.

Conversely, assume the second condition. If $M\otimes_A B=0$, then the sequence $0 \rightarrow M \rightarrow 0$ becomes exact after applying $-\otimes_A B$, so $0 \rightarrow M \rightarrow 0$ is itself exact by assumption. That is, $M=0$, and $\phi$ is faithfully flat.

We now show that the first and third conditions are equivalent. Assume the first condition and let $\mathfrak{p}\in \Spec A$ be arbitrary. Then $\mathfrak{p}$ lies in the image of $\varphi$ if and only if its fiber $\Spec(B\otimes_A \kappa(\mathfrak{p}))$ is nonempty, i.e., $B\otimes_A \kappa(\mathfrak{p})\neq 0$. This holds because $\kappa(\mathfrak{p})\neq 0$, and by faithful flatness its base change $B\otimes_A \kappa(\mathfrak{p})$ is nonzero as well.

Finally, assume the third condition. To prove the first, it suffices to show that $M\otimes_A B\neq 0$ for every $A$-module $M\neq 0$. Pick $0\neq x\in M$; then $Ax\cong A/{\ann(x)}$ is a submodule of $M$. Choose a maximal ideal $\mathfrak{m}$ with $\ann(x)\subseteq \mathfrak{m}$. By assumption $\mathfrak{m}$ lies in the image of $\varphi$, so $\kappa(\mathfrak{m})\otimes_A B\neq 0$. Applying $-\otimes_A B$ to the surjection $A/{\ann(x)}\twoheadrightarrow A/\mathfrak{m}=\kappa(\mathfrak{m})$, we obtain a surjection

$$(A/{\ann(x)})\otimes_A B\twoheadrightarrow \kappa(\mathfrak{m})\otimes_A B$$

and hence $(A/{\ann(x)})\otimes_A B\neq 0$. Moreover, since $B$ is flat, applying $-\otimes_A B$ to the inclusion $A/{\ann(x)}\cong Ax\hookrightarrow M$ gives an inclusion

$$(A/{\ann(x)})\otimes_A B\hookrightarrow M\otimes_A B$$

Therefore $M\otimes_A B\neq 0$, and $B$ is a faithful $A$-module.
:::

The second condition is particularly noteworthy: it says that exactness may be checked after base change. The third condition shows that this algebraically defined property corresponds exactly to the surjectivity of the morphism $\Spec B \rightarrow \Spec A$, so a faithfully flat ring homomorphism can be thought of as an affine faithfully flat morphism in the sense of [§Flat Morphisms, ⁋Definition 1](/en/math/scheme_theory/flat_morphisms#def1){: data-lid="zkkau" }.

A special example is the homomorphism $A \rightarrow \prod_i A_{f_i}$ for elements $f_1,\ldots, f_n$ of $A$ that generate the unit ideal. Each $A_{f_i}$ is flat, hence so is their product, and the corresponding morphism is surjective because $\Spec \prod A_{f_i}=\coprod D(f_i)$ covers $\Spec A$. This is precisely a Zariski cover of an affine scheme, so the notion above includes the usual gluing of sheaves. It also includes the field extensions $\mathbb{L}/\mathbb{K}$, which open embeddings could not account for: $\mathbb{L}$ is (of course) free as a $\mathbb{K}$-vector space, and the corresponding geometric morphism sends one point to one point and is thus surjective, so the extension is faithfully flat.

## Amitsur complex

A ring homomorphism $\phi: A \rightarrow B$ gives rise to two morphisms

$$d^0, d^1: B \rightrightarrows B\otimes_A B,\qquad d^0(b)=b\otimes 1,\quad d^1(b)=1\otimes b$$

which are the two ways of putting $B$ into $B\otimes_AB$. Their difference $d=d^1-d^0$ is a morphism $d: B\rightarrow B\otimes_AB$, and by the properties of the tensor product, elements coming from $A$ belong to the kernel of $d$. We therefore have a sequence

$$0\rightarrow A \overset{\phi}{\rightarrow}B\overset{d}{\rightarrow}B\otimes_AB$$

More generally, write $C^n=B^{\otimes (n+1)}$ for the $(n+1)$-st tensor power of $B$, and consider the following morphism from $C^n$ to $C^{n+1}$:

$$\delta_i: C^n \rightarrow C^{n+1};\qquad \delta_i(b_0\otimes \cdots \otimes b_n)=b_0\otimes \cdots \otimes b_{i-1}\otimes 1\otimes b_i\otimes \cdots \otimes b_n$$

That is, $\delta_i$ inserts $1$ into the $i$-th position. The alternating sum of these morphisms,

$$\partial^n=\sum_{i=0}^{n+1}(-1)^i\delta_i: C^n \rightarrow C^{n+1}$$

is again a morphism from $C^n$ to $C^{n+1}$. A short calculation shows that these form a complex, and the sequence obtained by adjoining $\phi$ as above,

$$0 \rightarrow A \overset{\phi}{\rightarrow} B \overset{\partial^0}{\rightarrow} B\otimes_A B \overset{\partial^1}{\rightarrow} B\otimes_A B\otimes_A B \rightarrow \cdots$$

is called the *Amitsur complex* of $\phi$.

The key observation is that if $\phi$ is faithfully flat, then this complex is exact, so that $C^\bullet$ is a resolution of $A$. In this post, however, we use only the first two morphisms rather than the entire resolution, so we claim only the following.

::: Lemma 3
For a ring homomorphism $\phi: A \rightarrow B$, the sequence of $B$-modules obtained by applying $-\otimes_A B$ to the above sequence,

$$0 \rightarrow B \overset{\phi\otimes B}{\rightarrow} B\otimes_A B \overset{d\otimes B}{\rightarrow} B\otimes_A B\otimes_A B$$

is split exact. In particular, if $\phi$ is faithfully flat, then the sequence

$$0 \rightarrow A \overset{\phi}{\rightarrow} B \overset{d}{\rightarrow} B\otimes_A B$$

is exact.
:::
::: Proof
Consider the sequence obtained by applying $-\otimes_A B$,

$$0 \rightarrow B \overset{\phi\otimes B}{\rightarrow} B\otimes_A B \overset{d\otimes B}{\rightarrow} B\otimes_A B\otimes_A B$$

We claim that this sequence is split exact.

To verify this, consider the two maps

$$s: B\otimes_AB \rightarrow B;\quad b\otimes b'\mapsto bb',\qquad t: B\otimes_AB\otimes_AB\rightarrow B\otimes_AB;\quad b\otimes b'\otimes b''\mapsto b\otimes b'b''$$

If $B$ acts on $B\otimes_AB$ and $B\otimes_AB\otimes_AB$ through the rightmost factor, then these two maps are $B$-linear, and it is immediate that

$$s\circ(\phi\otimes B)=\id_B$$

In particular, $\phi\otimes B$ is injective. Moreover, if $b\otimes b'\in\ker(d\otimes B)$, then by definition

$$0=(d\otimes B)(b\otimes b')=1\otimes b\otimes b'-b\otimes 1\otimes b'$$

so $1\otimes b\otimes b'=b\otimes 1\otimes b'$. Applying $t$ yields

$$b\otimes b'=t(b\otimes 1\otimes b')=t(1\otimes b\otimes b')=1\otimes bb'=(\phi\otimes B)(s(b\otimes b'))$$

and hence $\ker(d\otimes B)\subseteq \im(\phi\otimes B)$. The reverse inclusion is immediate from $d\circ \phi=0$, so the base-changed sequence is exact. In particular, if $\phi$ is faithfully flat, then the original sequence is also exact by [Proposition 2](#prop2){: data-lid="dyxo8" }.

To complete the proof of split exactness, we return to $t$. For any $b\otimes b'$ we have $t((d\otimes B)(b\otimes b'))=1\otimes bb'-b\otimes b'$, so

$$(\phi\otimes B)\circ s-t\circ (d\otimes B)=\id_{B\otimes_AB}$$

which, together with $s\circ (\phi\otimes B)=\id_B$, shows that $(s,-t)$ is a contracting homotopy for this sequence.
:::

The Zariski open cover of an affine scheme considered above makes it clear why this lemma is the engine of gluing. Let $A=(f_1,\ldots, f_n)$ and $B=\prod_i A_{f_i}$. Then

$$B\otimes_AB=\left(\prod_i A_{f_i}\right)\otimes_A \left(\prod_j A_{f_j}\right)$$

and since the products are finite, they can be combined to give

$$B\otimes_AB \cong\prod_{i,j} A_{f_i}\otimes A_{f_j}\cong\prod_{i,j} A_{f_if_j}$$

([\[Commutative Algebra\] §Properties of Localization, ⁋Lemma 1](/en/math/commutative_algebra/properties_of_localization#lem1){: data-lid="yja2l" }) Under this identification, $d^0$ places an element of $B$ into the first component, indexed by $i$, and $d^1$ places it into the second component, indexed by $j$.

Geometrically, since $D(f_i)\cap D(f_j)=D(f_if_j)$, we can think of $B\otimes_AB$ as the ring of functions on the overlaps $D(f_i)\cap D(f_j)$, and $d^0$ and $d^1$ are then the restrictions

$$d^0\bigl((s_i)_i\bigr)=\bigl(s_i\vert_{D(f_if_j)}\bigr)_{i,j},\qquad d^1\bigl((s_i)_i\bigr)=\bigl(s_j\vert_{D(f_if_j)}\bigr)_{i,j}$$

The two morphisms thus differ in whether we look at $s_i$ or at $s_j$ on the overlap $D(f_if_j)$, and an element $(s_i)_i$ of $B$ belongs to the kernel of $d$ precisely when $s_i$ and $s_j$ agree on that overlap for all $i,j$. This is the gluing condition for the sections $s_i$ defined on the $D(f_i)$. Moreover, the injectivity of $\phi$ says precisely that an element of $A$ that is $0$ on every $D(f_i)$ is $0$, which is the identity condition of a sheaf. Hence [Lemma 3](#lem3){: data-lid="2h6ci" } is nothing but the sheaf condition of $\mathcal{O}_{\Spec A}$ for the open cover $\{D(f_i)\}_i$. More generally, the remaining terms of the Amitsur complex become the Čech complex of this cover.

## Ingredients of Descent

[Lemma 3](#lem3){: data-lid="luzqe" } tells us exactly how $A$ is recovered from the data of $B$; the slogan is that the elements of $B$ on which the two base changes agree form exactly $A$.

Descent lifts this principle to modules. Given a $B$-module $N$, we obtain a $B\otimes_AB$-module by applying either $-\otimes_AB$ or $B\otimes_A-$. As in the case of rings, the two resulting $B\otimes_AB$-modules $N\otimes_AB$ and $B\otimes_AN$ differ in whether $N$ enters as the first factor or the second, and our goal is to compare the two and take their equalizer. The problem is that, unlike in the case of rings, $N\otimes_AB$ and $B\otimes_AN$ are *genuinely* different[^1] objects. To compare them and compute the equalizer we therefore need an additional input, namely an identification between $N\otimes_AB$ and $B\otimes_AN$, and this is precisely a descent datum.

Let us fix notation. We define the morphisms

$$p_1: B\rightarrow B\otimes_AB;\quad b\mapsto b\otimes 1, \qquad p_2: B\rightarrow B\otimes_AB;\quad b\mapsto 1\otimes b$$

and, similarly, we let

$$p_{12}, p_{13}, p_{23}: B\otimes_A B \rightarrow B\otimes_A B\otimes_A B$$

be the morphisms that map into the two factors, out of the three, designated by the indices. Then $p_1^\ast N=N\otimes_A B$ and $p_2^\ast N=B\otimes_A N$ for a $B$-module $N$.

::: Definition 4
A *descent datum* for a ring homomorphism $\phi: A \rightarrow B$ is a pair $(N, \Phi_N)$ of a $B$-module $N$ and a $B\otimes_A B$-module isomorphism

$$\Phi_N: p_1^\ast N=N\otimes_A B \overset{\sim}{\rightarrow} B\otimes_A N=p_2^\ast N$$

satisfying the *cocycle condition*

$$p_{13}^\ast \Phi_N=p_{23}^\ast \Phi_N\circ p_{12}^\ast \Phi_N$$

over $B\otimes_A B\otimes_A B$. A *morphism* between two descent data $(N, \Phi_N)$ and $(N', \Phi_{N'})$ is a $B$-module homomorphism $g: N \rightarrow N'$ satisfying $\Phi_{N'}\circ(g\otimes B)=(B\otimes g)\circ \Phi_N$. We write $\Desc(B/A)$ for the resulting category.
:::

The cocycle condition says that the gluing is consistent over triple intersections; it can be represented by the diagram

{% diagram Math/Scheme_Theory/Faithfully_Flat_Descent-1.svg width="16.05em" alt="cocycle condition" %}

where, for instance, the morphism $p_{12}^\ast \Phi_N: p_1^\ast N\rightarrow p_2^\ast N$ is given by the formula

$$N\otimes_A B\otimes_A B \rightarrow B\otimes_A N\otimes_A B;\qquad n\otimes b\otimes b'\mapsto \Phi_N(n\otimes b)\otimes b'$$

In studying the Amitsur complex for rings, we first observed that the kernel of $d=d^1-d^0$ already contains $A$. The analogue for modules is the case where the $B$-module $N$ is the base change $M\otimes_A B$ of some $A$-module $M$, and here the identification required above as an extra input comes for free. The two base changes are

$$p_1^\ast N=M\otimes_A B\otimes_A B,\qquad p_2^\ast N=B\otimes_A M\otimes_A B$$

which, as in the general case above, are distinct $B\otimes_AB$-modules. In both of them, however, the first factor of $B\otimes_AB$ acts on the left $B$-factor and the second acts on the right $B$-factor. Since $A$ is commutative, moving the $M$-factor of $p_2^\ast N$ to the front is therefore a $B\otimes_AB$-module isomorphism, and it allows us to compare $p_1^\ast N$ and $p_2^\ast N$.

::: Example 5
For an $A$-module $M$, set $N=M\otimes_A B$. The $B\otimes_A B$-module isomorphism between the two base changes $p_1^\ast N=M\otimes_A B\otimes_A B$ and $p_2^\ast N=B\otimes_A M\otimes_A B$ above,

$$\sigma_M: M\otimes_A B\otimes_A B \overset{\sim}{\rightarrow} B\otimes_A M\otimes_A B;\qquad m\otimes x\otimes y\mapsto x\otimes m\otimes y$$

defines a descent datum $(M\otimes_A B, \sigma_M)$. We call this the *canonical descent datum* attached to $M$.

More generally, base change turns an $A$-module homomorphism $M \rightarrow M'$ into a morphism of canonical descent data, so the assignment $M\mapsto (M\otimes_A B, \sigma_M)$ defines a functor

$$\rMod{A} \rightarrow \Desc(B/A)$$
:::

## Faithfully Flat Descent

We are now ready to state the main result of this post. It is essentially a restatement of the principle verified in [Lemma 3](#lem3){: data-lid="5tnkp" }.

::: Theorem 6 (Grothendieck)
If a ring homomorphism $\phi: A \rightarrow B$ is faithfully flat, then the functor of [Example 5](#ex5){: data-lid="leuea" }

$$\rMod{A} \rightarrow \Desc(B/A);\qquad M\mapsto (M\otimes_A B, \sigma_M)$$

is an equivalence of categories. Its inverse functor sends a descent datum $(N, \Phi_N)$ to

$$N^\Phi=\{n\in N\mid \Phi_N(n\otimes 1)=1\otimes n\}$$
:::
::: Proof
First, let $M$ be an $A$-module and consider its canonical descent datum $(M\otimes_A B, \sigma_M)$. Applying the inverse functor above, we obtain

$$(M\otimes_AB)^\sigma=\{x\in M\otimes_A B\mid \sigma_M(x\otimes 1)=1\otimes x\}$$

Since $\sigma_M$ merely moves the $M$-factor, we may move the $M$-factors on both sides back to the front and read the condition inside $M\otimes_A B\otimes_A B$, where it becomes $x\otimes 1=1\otimes x$. We must therefore show the exactness of the sequence

$$0 \rightarrow M \rightarrow M\otimes_A B \rightarrow M\otimes_A B\otimes_A B$$

and this follows by repeating the proof of [Lemma 3](#lem3){: data-lid="ywx2f" } verbatim with coefficients in $M$.

The real content lies in the opposite direction: given a descent datum $(N, \Phi_N)$, we set $M=N^\Phi$ and must show that the $B$-module morphism

$$u: M\otimes_A B \rightarrow N;\qquad m\otimes b\mapsto bm$$

is an isomorphism from the descent datum $(M\otimes_AB, \sigma_M)$ to $(N, \Phi_N)$.

We now construct an inverse $v: N\rightarrow M\otimes_AB$ of $u$. To send an element $n$ of $N$ into $M\otimes_AB$, we have essentially no choice but to send it to something like $n\otimes 1$. With this in mind, a little computation shows that we must use the descent datum and define $n\mapsto \Phi_N^{-1}(1\otimes n)$. Writing $\Psi=\Phi_N^{-1}$ for convenience, we claim that the image of this assignment $n\mapsto \Psi(1\otimes n)$ lies in $M\otimes_AB$.

To check this, let $\Psi(1\otimes n)=\sum_j n_j\otimes c_j$. By the cocycle condition, $p_{13}^\ast \Psi=p_{12}^\ast \Psi\circ p_{23}^\ast \Psi$, and evaluating both sides at the element $1\otimes 1\otimes n\in B\otimes_A B\otimes_A N$, we have

$$p_{13}^\ast \Psi(1\otimes 1\otimes n)=\sum_j n_j\otimes 1\otimes c_j,\qquad (p_{12}^\ast \Psi\circ p_{23}^\ast \Psi)(1\otimes 1\otimes n)=\sum_j \Psi(1\otimes n_j)\otimes c_j$$

Setting these equal and applying $p_{12}^\ast \Phi_N$ to both sides, we obtain

$$\sum_j \Phi_N(n_j\otimes 1)\otimes c_j=\sum_j (1\otimes n_j)\otimes c_j$$

Therefore, if we define $d_N: N \rightarrow B\otimes_A N$ by $d_N(n)=\Phi_N(n\otimes 1)-1\otimes n$, then $(d_N\otimes B)\bigl(\sum_j n_j\otimes c_j\bigr)=0$. It now suffices to show that $\ker(d_N\otimes B)=M\otimes_AB$, for then the above assignment lands in $M\otimes_AB$. By the definition of $M$, the sequence $0 \rightarrow M \rightarrow N \overset{d_N}{\rightarrow} B\otimes_A N$ is exact, and since $B$ is flat, applying $-\otimes_AB$ yields the sequence

$$0 \rightarrow M\otimes_A B \rightarrow N\otimes_A B \overset{d_N\otimes B}{\rightarrow} B\otimes_A N\otimes_A B$$

which is also exact. That is, inside $N\otimes_A B$, we have $M\otimes_A B=\ker(d_N\otimes B)$.

It remains to show that the map $v: n\mapsto \Psi(1\otimes n)$ constructed this way is indeed the inverse of $u$. First, it is clear that

$$v(u(m\otimes b))=\Psi(1\otimes bm)=(1\otimes b)\Psi(1\otimes m)=(1\otimes b)(m\otimes 1)=m\otimes b$$

To see that $u(v(n))=n$, note that $v(n)$ is an element of $M\otimes_A B$, so we can write $v(n)=\sum_k m_k\otimes b_k$ for some $m_k\in M$. Since $\Phi_N(v(n))=\Phi_N(\Psi(1\otimes n))=1\otimes n$, applying $\Phi_N$ gives

$$1\otimes n=\sum_k (1\otimes b_k)\Phi_N(m_k\otimes 1)=\sum_k (1\otimes b_k)(1\otimes m_k)=1\otimes \sum_k b_km_k$$

Now [Lemma 3](#lem3){: data-lid="0wt20" } (in its version with coefficients in $M$) shows that $n\mapsto n\otimes 1$ is injective, and so is the map $n\mapsto 1\otimes n: N \rightarrow B\otimes_A N$, which differs from it only in the order of the factors. Hence $u(v(n))=\sum_k b_km_k=n$.

Finally, that $u$ is actually an isomorphism of descent data can be checked by applying the two compositions to $m\otimes b\otimes b'$, and naturality also follows from a short computation.
:::

The equivalence of categories in [Theorem 6](#thm6){: data-lid="ivkb7" } contains two logically distinct claims. Full faithfulness means that when two $A$-modules $M,M'$ are already given, a compatible $B$-module morphism $M\otimes_A B\rightarrow M'\otimes_A B$ between canonical descent data comes from a unique $A$-module morphism $M\rightarrow M'$. Here the source and target are given globally, and we glue only the morphism between them. This is descent for morphisms.

For essential surjectivity, no global $A$-module is given in advance. Starting from an arbitrary descent datum $(N,\Phi_N)$, we must find an $A$-module $M$ with $(N,\Phi_N)\cong(M\otimes_A B,\sigma_M)$; in the proof above, we constructed this $M$ as $N^\Phi$. This is effective descent for objects. Since essential surjectivity does not follow from full faithfulness, the ability to glue morphisms does not by itself imply that objects can be glued.

As a direct consequence of this theorem, various properties of an $A$-module $M$ may be checked on its base change $M\otimes_A B$ rather than on $M$ itself. For instance, if $M\otimes_A B$ is a finitely generated $B$-module, then $M$ is also finitely generated; if $M\otimes_A B$ is finitely presented, then so is $M$; and if $M\otimes_A B$ is flat, then so is $M$. The reason in each case is that the property is expressed by an exact sequence, and [Proposition 2](#prop2){: data-lid="wi1ec" } reflects that exactness back to $A$.

::: Proposition 7
Let a ring homomorphism $\phi: A \rightarrow B$ be faithfully flat and let $M$ be an $A$-module. Then $M$ is finitely generated (resp. finitely presented, flat, locally free of finite rank) if and only if $M\otimes_A B$ is finitely generated (resp. finitely presented, flat, locally free of finite rank) as a $B$-module.
:::
::: Proof
If $M$ has one of these properties, then so does $M\otimes_A B$, since each property is preserved under base change; the content of the proposition is the converse.

First, suppose $M\otimes_AB$ is generated by $y_1,\ldots, y_n$. Each $y_i$ is a sum of finitely many $m_{ij}\otimes b_{ij}$, and all the $m_{ij}$ together generate a finitely generated submodule $M_0\subseteq M$. Then $M_0\otimes_AB\rightarrow M\otimes_AB$ is surjective, so $(M/M_0)\otimes_A B=0$, and $M/M_0=0$ by faithfulness. That is, $M=M_0$ is finitely generated.

Now suppose $M\otimes_AB$ is finitely presented. We already know from the above that $M$ is finitely generated, so it suffices to show that the kernel $K$ of $A^n \twoheadrightarrow M$ is finitely generated. Base-changing the exact sequence

$$0 \rightarrow K \rightarrow A^n \rightarrow M \rightarrow 0$$

to $B$ gives an exact sequence

$$0 \rightarrow K\otimes_A B \rightarrow B^n \rightarrow M\otimes_A B \rightarrow 0$$

and since $M\otimes_A B$ is finitely presented, $K\otimes_A B$ is finitely generated (see the discussion following [\[Commutative Algebra\] §Flatness, ⁋Corollary 6](/en/math/commutative_algebra/flatness#cor6){: data-lid="eoyr6" }). Applying the finitely generated case to $K$, we see that $K$ is also finitely generated, and hence $M$ is finitely presented.

For flatness, it suffices to show that $M'\otimes_A M \rightarrow M''\otimes_A M$ is injective for every injective $A$-module morphism $M' \hookrightarrow M''$. Again we apply $-\otimes_AB$ and obtain a morphism $M'\otimes_A M\otimes_A B \rightarrow M''\otimes_A M\otimes_A B$. This can be regarded as the result of tensoring the injective homomorphism $M'\otimes_A B \rightarrow M''\otimes_A B$ with the flat $B$-module $M\otimes_A B$, so it is again injective.

Finally, being locally free of finite rank is equivalent to being finitely presented and flat ([\[Commutative Algebra\] §Flatness, ⁋Corollary 6](/en/math/commutative_algebra/flatness#cor6){: data-lid="fnjx1" }), so there is nothing more to prove.
:::

## Descent of Quasi-coherent Sheaves

We now have all the tools needed for gluing, and it only remains to give things their proper names. We have seen that gluing still works when open embeddings are generalized to faithfully flat morphisms, so we may as well redefine the notion of *open set* itself in terms of faithfully flat morphisms.

::: Definition 8
A *Grothendieck pretopology* on a category $\mathcal{C}$ with fiber products assigns to each object $U$ a collection of families $\{f_i: U_i \rightarrow U\}_{i\in I}$ of morphisms with codomain $U$, called the *coverings* of $U$, subject to the following three conditions.

1. If $f: V \rightarrow U$ is an isomorphism, then $\{f: V \rightarrow U\}$ is a covering.
2. If $\{f_i: U_i \rightarrow U\}$ is a covering and $g: V \rightarrow U$ is an arbitrary morphism, then the family $\{U_i\times_U V \rightarrow V\}_{i\in I}$ obtained by base change is also a covering.
3. If $\{f_i: U_i \rightarrow U\}$ is a covering and $\{g_{ij}: U_{ij} \rightarrow U_i\}_{j\in J_i}$ is a covering for each $i$, then the family $\{f_i\circ g_{ij}: U_{ij} \rightarrow U\}_{i, j}$ obtained by composition is also a covering.
:::

In particular, this definition applies to $\Sch$, which has fiber products ([§Fiber Products, ⁋Theorem 8](/en/math/scheme_theory/fiber_products#thm8){: data-lid="so5ht" }). An open cover $\{U_i\}$ of a topological space, read as the family of inclusions $\{U_i\hookrightarrow U\}$, satisfies the three conditions above, with $U_i\times_U V$ being the intersection $U_i\cap V$. The three conditions thus merely require that an object cover itself, that the restriction of a covering be a covering, and that a covering of a covering be a covering. The topology we will use consists of coverings by faithfully flat morphisms satisfying a quasi-compactness condition; it is called the fpqc topology, short for *fidèlement plat quasi-compact*.

::: Definition 9
A family $\{\psi_i: U_i \rightarrow X\}_{i\in I}$ of morphisms over a scheme $X$ is an *fpqc cover* if each $\psi_i$ is flat, $\coprod_i U_i \rightarrow X$ is surjective, and the following quasi-compactness condition holds: each affine open $V\subseteq X$ is covered by the images of affine opens $W_{ij}$ of finitely many $U_i$. The Grothendieck topology on $\Sch$ defined by these coverings is called the *fpqc topology*.
:::

The simplest fpqc covering of an affine scheme $\Spec A$ is $\{\Spec B \rightarrow \Spec A\}$, given by a single faithfully flat ring homomorphism $A \rightarrow B$.

The reason we took the trouble to lift [Lemma 3](#lem3){: data-lid="a9g5h" } to modules is, of course, to deal with quasi-coherent sheaves ([§Quasi-Coherent Sheaves, ⁋Definition 8](/en/math/scheme_theory/quasicoherent_sheaves#def8){: data-lid="qetah" }).

::: Theorem 10
For any scheme $X$ and any quasi-coherent sheaf $\mathcal{F}$ on $X$, the presheaf

$$T\mapsto \Gamma(T, \psi^\ast \mathcal{F})\qquad (\psi: T \rightarrow X)$$

is a sheaf for the fpqc topology. That is, for every fpqc cover $\{T_i \rightarrow T\}$, the sequence

$$\Gamma(T, \psi^\ast\mathcal{F}) \rightarrow \prod_i \Gamma(T_i, \psi_i^\ast\mathcal{F}) \rightrightarrows \prod_{i,j}\Gamma(T_i\times_T T_j, \psi_{ij}^\ast\mathcal{F})$$

is exact.
:::
::: Proof
The problem is local, and the quasi-compactness condition reduces it to finite coverings, so it suffices to treat the case where $T=\Spec A$ is affine and the covering is a single faithfully flat morphism $\{\Spec B \rightarrow \Spec A\}$. In this case, choose an $A$-module $M$ with $\mathcal{F}=\widetilde{M}$. Since pullback is given by base change ([§Quasi-Coherent Sheaves, ⁋Proposition 15](/en/math/scheme_theory/quasicoherent_sheaves#prop15){: data-lid="o1q8g" }), the above sequence is

$$M \rightarrow M\otimes_A B \rightrightarrows M\otimes_A B\otimes_A B$$

The claim then amounts to the exactness of the sequence in [Lemma 3](#lem3){: data-lid="393qf" } with coefficients in $M$,

$$0 \rightarrow M \rightarrow M\otimes_A B \rightarrow M\otimes_A B\otimes_A B$$

which was already shown in the proof of [Theorem 6](#thm6){: data-lid="7ip7v" }. That $M$ is the equalizer of the two morphisms $d^0, d^1$ is precisely the sheaf condition above, so the conclusion follows.
:::

[Theorem 10](#thm10){: data-lid="mcyrs" } allows us to compute global sections of a quasi-coherent sheaf on a faithfully flat covering. From this we obtain descent for quasi-coherent sheaves themselves.

::: Theorem 11
Let $\{\psi_i: U_i \rightarrow X\}$ be an fpqc cover. Then giving a quasi-coherent sheaf on $X$ is equivalent to giving a quasi-coherent sheaf $\mathcal{F}_i$ on each $U_i$, together with isomorphisms $\Phi_{ij}: \pr_2^\ast \mathcal{F}_j\cong \pr_1^\ast \mathcal{F}_i$ on $U_i\times_X U_j$ satisfying the cocycle condition.
:::
::: Proof
Since the problem is local, it suffices to consider the case where $X=\Spec A$ and the covering is a single faithfully flat morphism $\Spec B \rightarrow \Spec A$. Then $U_i\times_X U_j$ is $\Spec(B\otimes_A B)$, and the given data is precisely a $B$-module $N=\Gamma(\Spec B, \mathcal{F}_1)$ together with a $B\otimes_A B$-module isomorphism $\Phi_N$ satisfying the cocycle condition, that is, a descent datum in the sense of [Definition 4](#def4){: data-lid="k73f1" }. Since this data is exactly an object of $\Desc(B/A)$, by [Theorem 6](#thm6){: data-lid="1sigy" } it comes from a unique $A$-module $M$, that is, a unique quasi-coherent sheaf $\widetilde{M}$, and this correspondence extends to morphisms.

For a general fpqc cover, we can use the quasi-compactness condition to choose a finite subcover, combine it into a single affine faithfully flat morphism by taking the disjoint union, apply the affine case above, and then glue the results over the affine opens of $X$. The consistency of the gluing is guaranteed by the sheaf property in [Theorem 10](#thm10){: data-lid="aem78" }.
:::

Once again, the essential point of [Theorem 11](#thm11){: data-lid="cukfi" } is that a descent datum $(\mathcal{F}_i, \Phi)$ of the above form can actually be glued into a single sheaf $\mathcal{F}$.

## Descent of Morphisms

We now turn to gluing objects one step more geometric than quasi-coherent sheaves. Our first goal is to glue schemes. Suppose we are given an fpqc cover $\{\psi_i:U_i\rightarrow S\}$, a $U_i$-scheme $V_i\rightarrow U_i$ for each $i$, and, on each overlap $U_i\times_SU_j$, an identification of these schemes via isomorphisms satisfying the cocycle condition. We wish to glue these $U_i$-schemes into an $S$-scheme $V\rightarrow S$ that extends the $V_i$, in the sense that there are isomorphisms

$$V\times_SU_i\cong V_i$$

Such a construction is not always possible in general, and the most basic condition that makes it possible is that the $V_i\rightarrow U_i$ be affine.

::: Theorem 12
Suppose we are given an fpqc cover $\{\psi_i:U_i \rightarrow S\}$, an affine morphism $V_i \rightarrow U_i$ for each $i$, and cocycle isomorphisms identifying these over the intersections $U_i\times_S U_j$. Then there exist an affine morphism $V\rightarrow S$ and isomorphisms $V\times_SU_i\cong V_i$ compatible with the given cocycle isomorphisms, and such a $V$ is unique up to unique isomorphism.
:::
::: Proof
Our strategy is to use the gluing of quasi-coherent sheaves, which we already have. To this end, we regard the affine morphisms $\varphi_i: V_i\rightarrow U_i$ as quasi-coherent $\mathcal{O}_{U_i}$-algebras

$$\mathcal{A}_i=(\varphi_i)_\ast\mathcal{O}_{V_i}$$

([§Quasi-Coherent Sheaves, ⁋Theorem 20](/en/math/scheme_theory/quasicoherent_sheaves#thm20){: data-lid="99jdw" }). That is, we think of $V_i$ as the relative spectrum $\rSpec_{U_i}(\mathcal{A}_i)$; it then suffices to glue these quasi-coherent algebras into a single one and turn the result back into an affine morphism.

In this language, the cocycle isomorphisms among the $V_i$ become cocycle isomorphisms among the pullbacks of the $\mathcal{A}_i$, so applying [Theorem 11](#thm11){: data-lid="tm87y" } yields a quasi-coherent sheaf $\mathcal{A}$ on $S$ and isomorphisms

$$\psi_i^\ast\mathcal{A}\cong\mathcal{A}_i$$

We must now endow $\mathcal{A}$ with an algebra structure. As we saw in the proof of [§Quasi-Coherent Sheaves, ⁋Proposition 22](/en/math/scheme_theory/quasicoherent_sheaves#prop22){: data-lid="sr0n7" }, pullback is compatible with tensor products and $\psi_i^\ast\mathcal{O}_S\cong\mathcal{O}_{U_i}$, so the multiplication and unit of each $\mathcal{A}_i$,

$$\mu_i:\mathcal{A}_i\otimes\mathcal{A}_i\rightarrow\mathcal{A}_i,\qquad \eta_i:\mathcal{O}_{U_i}\rightarrow\mathcal{A}_i$$

can be viewed as morphisms from the pullback of $\mathcal{A}\otimes\mathcal{A}$ to that of $\mathcal{A}$, and from the pullback of $\mathcal{O}_S$ to that of $\mathcal{A}$, respectively. Since these are compatible with the given algebra isomorphisms, the correspondence for morphisms in [Theorem 11](#thm11){: data-lid="qduz0" } yields unique morphisms

$$\mu:\mathcal{A}\otimes\mathcal{A}\rightarrow\mathcal{A},\qquad \eta:\mathcal{O}_S\rightarrow\mathcal{A}$$

whose pullbacks agree with $\mu_i$ and $\eta_i$, respectively. Associativity and the unit law hold after pulling back over the $U_i$, and sheaf morphisms that agree on an fpqc cover also agree on $S$, so $\mathcal{A}$ is a quasi-coherent $\mathcal{O}_S$-algebra. We can therefore define

$$V=\rSpec_S(\mathcal{A})$$

which is affine over $S$. By [§Quasi-Coherent Sheaves, ⁋Proposition 22](/en/math/scheme_theory/quasicoherent_sheaves#prop22){: data-lid="3om0m" }, the relative spectrum is compatible with base change, so

$$V\times_SU_i\cong\rSpec_{U_i}(\psi_i^\ast\mathcal{A})\cong\rSpec_{U_i}(\mathcal{A}_i)\cong V_i$$

and these isomorphisms recover the cocycle data given at the start. Moreover, since $\mathcal{A}$ and its algebra structure are unique up to unique isomorphism by [Theorem 11](#thm11){: data-lid="syv1u" }, and an affine morphism is recovered from its quasi-coherent algebra, $V$ is also unique in the same sense.
:::

More generally, a quasi-compact, quasi-separated scheme morphism $\varphi:V\rightarrow U$ is *quasi-affine* if the canonical morphism $V\rightarrow\rSpec_U(\varphi_\ast\mathcal{O}_V)$ is a quasi-compact open embedding. The conclusion of [Theorem 12](#thm12){: data-lid="xmu2q" } holds in this case as well. Another generalization concerns quasi-projective morphisms. Here quasi-projectivity alone is not enough: we must also be given an ample line bundle together with a compatible descent datum on it. Roughly, the proof descends the section algebra of the ample line bundle to form a relative Proj; the original schemes then appear as open subschemes of it and can be glued together.

The essential property of faithfully flat base change is that it is not only an exact functor but also lets us bring exactness verified after base change back down to the original, and [Proposition 7](#prop7){: data-lid="of2xw" } used this to descend flatness and finiteness conditions on modules. Applying the same argument affine-locally, we can also check properties of a given scheme morphism $\psi:X\rightarrow Y$ over a cover. For an fpqc cover $\{Y_i\rightarrow Y\}$ of $Y$, the morphism $\psi$ defines morphisms

$$\psi_i:X\times_YY_i\rightarrow Y_i$$

The scheme-theoretic version of [Proposition 7](#prop7){: data-lid="s5gjn" } then yields the flatness and finiteness parts of the following proposition, while surjectivity and affineness can be handled in the same way as [Theorem 12](#thm12){: data-lid="l2bv6" }.

::: Proposition 13
Let $\psi: X\rightarrow Y$ be a scheme morphism and let $\{Y_i \rightarrow Y\}$ be an fpqc cover of $Y$. Then $\psi$ has one of the following properties if and only if each base change $\psi_i: X\times_Y Y_i \rightarrow Y_i$ has that property.

> Flat, faithfully flat, affine, locally of finite type, locally of finite presentation, surjective.
:::

---

**References**

**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).  
**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*. Mathematical Surveys and Monographs. American Mathematical Society, 2005.  

---

[^1]: For rings, both of these objects were $B\otimes_AB$.
