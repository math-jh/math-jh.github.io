---
title: "Torus Actions"
description: "We define finite-dimensional representations of Lie groups and discuss the Haar measure on compact Lie groups and torus actions. We also look at maximal tori, the weight decomposition, and Weyl chambers."
excerpt: "Actions of a torus and weight space decomposition"

categories: [Math / Lie Theory]
permalink: /en/math/lie_theory/torus_action
sidebar: 
    nav: "Lie_theory-en"

date: 2026-02-24
weight: 2
translated_at: 2026-05-31T17:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-12T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
One way to study a finite group $G$ is to look at its finite-dimensional representations

$$\rho:G\rightarrow \Aut(V)$$

Once we choose a basis for $V$, working with the image of $G$ under $\rho$ is just linear algebra, which makes the structure of $G$ much easier to determine.

This representation-theoretic perspective is even more helpful for Lie groups, because Lie groups, like $\GL(n;\mathbb{R})$ or $\Diff(M)$, by nature act on other objects.

However, if we define representations of $G$ as in [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Definition 1](/en/math/representation_theory/representations_of_finite_groups#def1){: data-lid="qmibx" }, we lose the smooth structure on the Lie group $G$, so we need the following definition instead.

::: Definition 1
For a Lie group $G$, a *representation* of $G$ consists of a finite-dimensional vector space $V$ and a smooth homomorphism

$$\rho:G\rightarrow \Aut(V)$$
:::

If we regard $G$ as a Lie group equipped with the discrete topology and the trivial smooth structure, this definition can be viewed as a generalization of [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Definition 1](/en/math/representation_theory/representations_of_finite_groups#def1){: data-lid="11bya" }. Similarly, all the definitions in [\[Representation Theory\] §Representation Theory of Finite Groups, §§Basic Notions of Representation Theory](/en/math/representation_theory/representations_of_finite_groups#basic-notions-of-representation-theory){: data-lid="mqls6" } carry over to Lie groups.

The finiteness of the group $G$ played an important role in that post. The idea of averaging over all elements of $G$, for instance, depended on it. To generalize this to Lie groups, we must impose some kind of finiteness on $G$.

For this reason, we often restrict to the case where $G$ is a *compact* Lie group. As a locally compact Hausdorff space, $G$ then carries a Haar measure, so sums over the elements of $G$ can be replaced by integrals over all of $G$. This does require properly defining the $\delta_x$ function and generalizing the function space to a suitable one, but this is not our present purpose, so we omit it. The important point is that the representation theory of Lie groups can be approached with the same methods as that of finite groups. In particular, any finite-dimensional representation can be expressed as a direct sum of irreducible decompositions.

The best thing about a finite-dimensional representation $G\rightarrow\Aut(V)$ is that the images $\rho(g)$ can be regarded as matrices once we choose a basis. We can therefore study them with our tools for matrices and linear maps.

One of the most important of these tools is diagonalization. Given a Lie group action $\rho:G \rightarrow \Aut(V)$, we would like to choose a basis of $V$ for which the matrix of $\rho(g)$ is diagonal. If $G$ were finite, we could find such a basis for each $g$, but this is difficult now that $G$ is infinite. We are thus naturally led to consider elements that are simultaneously diagonalizable. By [\[Linear Algebra\] §Eigenspace Decomposition, ⁋Proposition 10](/en/math/linear_algebra/eigenspace_decomposition#prop10){: data-lid="uaxjr" }, two commuting diagonalizable matrices are simultaneously diagonalizable, which makes the following definition reasonable.

::: Definition 2
A subgroup $T$ of a compact, connected Lie group $G$ is called a *maximal torus* if $T$ is a torus and is maximal with respect to inclusion.
:::

For any element $X$ of the Lie algebra $\mathfrak{g}$, the closure of the one-parameter subgroup traced out by the exponential map in the direction of $X$ is a torus. The existence of a maximal torus is therefore immediate from [\[Set Theory\] §Axiom of Choice, ⁋Theorem 4](/en/math/set_theory/axiom_of_choice#thm4){: data-lid="7t2xc" }.

Note that although it is tempting to think that the one-parameter group $\exp(tX)$ above forms a one-dimensional torus, this is not always the case. For example, in the two-dimensional torus

$$T^2\cong \mathbb{R}^2/\mathbb{Z}^2$$

the one-parameter subgroup that has direction $(1,\sqrt{2})$ before we take the quotient is dense in $T^2$, so the closure of its image is all of $T^2$.

{% interactive Math/Lie_Theory/Torus_Action-1 width="18em" alt="One-parameter subgroups on T^2" %}

An element $t\in T$ satisfying

$$T=\overline{\langle t\rangle}$$

in this way is called a *generator* of $T$.

## Weight decomposition

Our claim is that $\rho(T)$ is simultaneously diagonalizable. For this, it suffices to show that each element of $\rho(T)$ is diagonalizable. Consider an arbitrary finite-dimensional representation $\rho:G\rightarrow \Aut(V)$ and its restriction $\rho\vert_T$ to the maximal torus $T$. We first observe that $T$ is a compact Lie group. Therefore, both [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Proposition 6](/en/math/representation_theory/representations_of_finite_groups#prop6){: data-lid="r86tg" } and [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="i0it7" } hold.

Let us spell this out in more detail. First, since $\rho\vert_T$ is a unitary representation, we have an irreducible decomposition

$$V=\bigoplus_i V_i$$

where each $V_i$ is an irreducible $T$-representation. Since $T$ is abelian, $\rho(t)$ commutes with the $T$-action for any $t\in T$, and thus $\rho(t)$ restricts to a $T$-automorphism of each $V_i$. By the second result of [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Lemma 8](/en/math/representation_theory/representations_of_finite_groups#lem8){: data-lid="tzupu" }, $\rho(t)$ is then multiplication by a scalar

$$\rho(t)(v)=\lambda_i(t)v\qquad \lambda_i(t)\in \mathbb{C}^\times$$

But if $T$ acts on $V_i$ by scalars, then every subspace of $V_i$ is $T$-invariant, so $V_i$ can be irreducible only if $\dim V_i=1$.

Since $\dim V_i=1$, we have $\Aut(V_i)\cong \mathbb{C}^\times$, and the map $\lambda_i: T\rightarrow \mathbb{C}^\times$ above is precisely the character of $V_i$. We can therefore think of the irreducible decomposition as being parametrized directly by the characters $\lambda_i$, that is, as being given by

$$V=\bigoplus_\lambda V_\lambda;\qquad V_\lambda=\{v\in V\mid t\cdot v=\lambda(t)v\text{ for all $t\in T$}\}$$

This decomposition diagonalizes $\rho(t)$ for each $t\in T$, and the eigenvalue on each eigenspace $V_\lambda$ is $\lambda(t)$. Choosing a different $t$ leaves the decomposition unchanged and changes only the eigenvalue on each $V_\lambda$.

Intuitively, we can think of $t\mapsto e^{2\pi i t\lambda_i(X)}$ as a rotation with angular velocity $\lambda_i(X)$. From this perspective, the torus action is described by specifying, for each $X\in \mathfrak{t}$, the angular velocity $\lambda_i(X)$ in that direction. We call each $\lambda_i$ a *weight*. For each weight $\lambda_i$, there is then a corresponding $V_i$ on which the torus acts by $t\cdot v=\rchi_{\lambda_i}(t)v$. Such a $V_i$ is called a *weight space*.

::: Example 3
As a special example, consider the one-dimensional torus

$$S^1\cong T \cong \mathbb{R}/\mathbb{Z}$$

We can view $S^1$ as the set

$$S^1=\left\{e^{2\pi i t}\mid t\in \mathbb{R}/\mathbb{Z}\right\}$$

Suppose that it acts on the two-dimensional vector space $\mathbb{C}^2$ by

$$e^{2\pi i t}\cdot (z_1,z_2)=(e^{4\pi i t}z_1, e^{-2\pi i t}z_2)$$

This action may look artificial, but by the discussion above, every torus action takes this form in a suitable basis. Given any torus $T$ and any representation $V$, we only need to take the irreducible decomposition of $V$ and choose a basis $e_i$ for each irreducible component.

In matrix form, the above action is given by the element (or rather, the family of elements)

$$\begin{pmatrix}e^{4\pi i t}&0\\0&e^{-2\pi i t}\end{pmatrix}$$

of $\GL(2;\mathbb{C})$. The trace $e^{4\pi i t}+e^{-2\pi i t}$ of this matrix is precisely the character of this representation.

The weight spaces of this action are obviously $\span(e_1), \span(e_2)$. The weight corresponding to $\span(e_1)$, for example, is the linear functional $\lambda_1:\mathfrak{t}\rightarrow \mathbb{R}$ satisfying

$$\rchi_{\lambda_1}(\exp (X))=e^{2\pi i \lambda_1(X)}\qquad\text{for all $X\in \mathfrak{t}$}$$

This is of course the functional $\lambda_1(t)=2t$, which sends $1\in \mathbb{R}$ to $2$, so with a slight abuse of notation we can say that the weight of this weight space is $2$. Since $e^{2\pi i}=1$, a functional $\lambda$ can satisfy the above equation only if $\lambda(1)\in \mathbb{Z}$.

More generally, for an action of an $r$-dimensional torus, $\mathfrak{t}$ is $\mathbb{R}^r$. If we write the torus $T$ as

$$T^r=\left\{(e^{2\pi i t_1}, \ldots e^{2\pi i t_r})\mid t_i\in \mathbb{R}/\mathbb{Z}\right\}$$

then the elements of the dual $\mathfrak{t}^\ast\cong \mathbb{R}^r$ of its Lie algebra that can occur as weights are those in $\mathbb{Z}^r$. A weight $\lambda$ is thus given by an $r$-tuple

$$\lambda=(n_1, \ldots, n_r)$$

Explicitly, this weight is the linear functional that sends $X=(x_1,\ldots, x_r)\in \mathfrak{t}$ to $n_1x_1+\cdots+n_rx_r$.
:::

As with the eigenspace decomposition in linear algebra, the multiplicity of a weight need not be $1$. For example, under the torus action

$$e^{2\pi i t}\cdot(z_1, z_2)=(e^{4\pi i t}z_1, e^{4\pi i t} z_2)$$

$T$ acts with weight $2$ on the whole two-dimensional space $\mathbb{C}^2$. Collecting the components with the same weight $\lambda$ into a single space $V_\lambda$, we obtain the *weight space decomposition* $V=\bigoplus V_\lambda$. We now state the discussion so far as a precise definition.

::: Definition 4
Let $T$ be a torus and $V$ a complex $T$-module. For an irreducible character $\rchi_\lambda: T \rightarrow S^1$ and the corresponding linear functional $\lambda:\mathfrak{t}\rightarrow\mathbb{R}$, we say that $\lambda$ is a *weight* of $V$ if the set

$$V_\lambda=\left\{v\in V\mid t\cdot v=\rchi_\lambda(t)v\text{ for all $t\in T$}\right\}$$

is nontrivial. In this case, $V_\lambda$ is called the *weight space* of $\lambda$, and the decomposition

$$V=\bigoplus_\lambda V_\lambda$$

is called the *weight decomposition* of $V$.
:::

## Maximal tori

In this section, we show that every element of a compact connected Lie group $G$ is contained in some maximal torus, and that all maximal tori are conjugate to each other.

Our claim is that for a compact connected Lie group $G$ and a maximal torus $T$, the map

$$q: G/T\times T\rightarrow G; \qquad (g,t)\mapsto gtg^{-1}$$

is surjective. In particular, for any other torus $T'$ with generator $t'$, we can then find $t\in T$ satisfying $gtg^{-1}=t'$, and the two claims above follow from the maximality of $T$ and of $T'$.

Besides showing that this map is surjective, we can compute its mapping degree explicitly. For this purpose, we make the following definition.

::: Definition 5
Let $G$ be a compact, connected Lie group, $T$ a maximal torus, and

$$N=\{g\in G\mid gTg^{-1}=T\}$$

the normalizer of $T$. The group $W=N/T$ is called the *Weyl group* of $G$.
:::

The following then holds.

::: Proposition 6
The Weyl group $W=N/T$ is always finite.
:::
::: Proof
By definition, $N$ acts on $T$ by conjugation

$$N\rightarrow\Aut(T);\qquad n\mapsto (t\mapsto ntn^{-1})$$

An element of $\Aut(T)$ is determined by where it sends the lattice of the torus $T=\mathbb{R}^k/\mathbb{Z}^k$, and this is recorded in $\GL(k;\mathbb{Z})$ through $\Ad(n)$. We can thus regard the action as a continuous map from $N$ to $\GL(k;\mathbb{Z})$. Since $\GL(k;\mathbb{Z})$ is discrete, the whole identity component $N_0$ of $N$ must be sent to the identity matrix. That is, $N_0$ acts trivially on $T$.

Now let $\alpha:\mathbb{R}\rightarrow N_0$ be an arbitrary one-parameter subgroup. Since the elements of $\alpha(\mathbb{R})$ commute with all elements of $T$, the closure of $\alpha(\mathbb{R})T$ is a connected compact abelian subgroup containing $T$, that is, a torus. The maximality of $T$ then gives $\alpha(\mathbb{R})\subseteq T$. But by [\[Differential Manifolds\] §Vector Fields, ⁋Theorem 6](/en/math/manifolds/vector_fields#thm6){: data-lid="ddgfb" }, these one-parameter subgroups cover some open neighborhood of the identity in $N_0$, and therefore generate $N_0$. Hence $N_0=T$.

Therefore $N/T$ counts exactly the connected components of $N$. Since $N$ is a closed subspace of the compact Lie group $G$, it is also compact, so there cannot be infinitely many of them.
:::

Our claim is now the following.

::: Lemma 7
For a compact, connected Lie group $G$, a maximal torus $T$, and the map

$$q:G/T\times T\rightarrow G;\qquad (gT, s)\mapsto gsg^{-1}$$

the mapping degree of $q$ is $\lvert W\rvert$.
:::
::: Proof
To compute the mapping degree, it suffices to choose one regular value, find all of its preimages, and compute the sign of the differential at each preimage.

First choose a generator $t$ of $T$ and consider its preimage $q^{-1}(t)$. For $(gT,s)\in G/T\times T$, the condition $q(gT,s)=t$ means that $gsg^{-1}=t$. Then $g^{-1}tg=s\in T$, and

$$\overline{\langle s\rangle}=g^{-1}\overline{\langle t\rangle}g=g^{-1}Tg$$

Since $s\in T$, we have $g^{-1}Tg\subseteq T$. But conjugation is a homeomorphism, so $g^{-1}Tg$ is a torus isomorphic to $T$, and it follows that $g^{-1}Tg=T$ and $g\in N=N_G(T)$. Also, since $s=g^{-1}tg=(gT)^{-1}\cdot t$, we have

$$q^{-1}(t)=\{(gT, (gT)^{-1}\cdot t)\mid gT\in W\}$$

where $W$ is the Weyl group $N/T$. Hence $q^{-1}(t)$ is in one-to-one correspondence with $W$.

It remains to show that all of these preimages have the same sign, so that the mapping degree is exactly $\lvert W\rvert$. For this, we identify the tangent spaces of both $G/T\times T$ and $G$ with $\mathfrak{g}$. Specifically, if we decompose the Lie algebra $\mathfrak{g}$ into the direct sum of $\mathfrak{t}$ and its orthogonal complement $\mathfrak{f}=\mathfrak{t}^\perp$

$$\mathfrak{g}=\mathfrak{t}\oplus\mathfrak{f}$$

then near the origin the tangent space of $T$ is $\mathfrak{t}$ and that of $G/T$ is $\mathfrak{f}$. Thus the tangent space of $G/T\times T$ is $\mathfrak{t}\oplus\mathfrak{f}\cong\mathfrak{g}$.

For arbitrary $X\in\mathfrak{t}$ and $Y\in\mathfrak{f}$, the differential of $q$ at $(eT,t)$ is computed as follows. In the direction of $X$, that is, varying in the $T$ direction, we have

$$\dd{q_{(eT,t)}}(X,0)=\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}q(eT, t\exp(\epsilon X))=\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}t\exp(\epsilon X)=X$$

Here we used that $T$ is abelian, so that $t$ and $\exp(\epsilon X)$ commute. Next, in the direction of $Y$, that is, varying in the $G/T$ direction, we have

$$\dd{q_{(eT,t)}}(0,Y)=\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}q(\exp(\epsilon Y)T, t)=\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}\exp(\epsilon Y)t\exp(-\epsilon Y)$$

By the product rule, this equals

$$\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}\exp(\epsilon Y)t\exp(-\epsilon Y)=Yt-tY=t\cdot(\Ad_t^{-1}(Y)-Y)$$

Since $t\in T$, $\Ad_t$ fixes $\mathfrak{t}$ and preserves its orthogonal complement $\mathfrak{f}$, and therefore $\Ad_t^{-1}(Y)-Y\in\mathfrak{f}$. Thus, under an appropriate identification,

$$\dd{q_{(eT,t)}}=\begin{pmatrix} I & 0 \\ 0 & \Ad_t^{-1}\vert_\mathfrak{f}-I \end{pmatrix}$$

where the first block corresponds to the $\mathfrak{t}$ direction and the second block to the $\mathfrak{f}$ direction.

We now show that $\Ad_t^{-1}\vert_\mathfrak{f}-I$ is invertible and that the signs agree at all preimages. Suppose that $(\Ad_t^{-1}-I)Y=0$ for some $Y\in\mathfrak{f}$. Then $\Ad_t(Y)=Y$, so $\Ad_{t^m}(Y)=Y$ for any integer $m$, and since $t$ is a generator, $\Ad_s(Y)=Y$ for all $s\in T$. Now for any $H\in\mathfrak{t}$,

$$[H,Y]=\frac{d}{\dd{\epsilon}}\bigg\vert_{\epsilon=0}\Ad_{\exp(\epsilon H)}(Y)=0$$

so $Y$ commutes with all elements of $\mathfrak{t}$. But $\mathfrak{t}$ is a maximal abelian subalgebra, so $Y\in\mathfrak{t}$, and therefore $Y\in\mathfrak{f}\cap\mathfrak{t}=\{0\}$. Hence $\Ad_t^{-1}\vert_\mathfrak{f}-I$ is invertible.

Finally, we verify that the determinant of $\dd{q}$ has the same sign at all points of $q^{-1}(t)$. Let $w\in W$ be arbitrary, represented by $x\in N$. Since $q(xT,x^{-1}tx)=t$, we have $(xT, x^{-1}tx)\in q^{-1}(t)$. To compute the differential at this point, recall that $q$ is defined by

$$q(gT, s)=gsg^{-1}$$

Using left translation by $x$ and conjugation by $x$, we obtain

$$\dd{q_{(xT, x^{-1}tx)}}=\Ad_x\circ \dd{q_{(eT, t)}}\circ (\text{left translation})$$

In particular, both $\Ad_x\vert_\mathfrak{f}$ and $\Ad_x\vert_\mathfrak{t}$ are linear maps with determinant $1$ (the former because it is an orthogonal map, the latter because $x\in N$ and hence $\Ad_x$ preserves $\mathfrak{t}$), and therefore the determinant of $\dd{q_{(xT, x^{-1}tx)}}$ equals that of $\dd{q_{(eT,t)}}$.

Moreover, $\det(\Ad_t^{-1}\vert_\mathfrak{f}-I)$ does not change if we replace $t$ by $w\cdot t$. Indeed, since

$$\Ad_{wt^{-1}w^{-1}}\vert_\mathfrak{f}-I=\Ad_w\circ(\Ad_t^{-1}\vert_\mathfrak{f}-I)\circ\Ad_w^{-1}$$

these two operators are similar and thus have the same determinant.

We have now verified that $t$ is a regular value of $q$, that $q^{-1}(t)$ has $\lvert W\rvert$ elements, and that the determinant of $\dd{q}$ has the same sign at every preimage. Therefore, with an appropriate choice of orientation, $\deg q=\lvert W\rvert$.
:::

As mentioned above, the main result of this section follows immediately from this lemma.

::: Theorem 8
For a compact connected Lie group $G$, the following hold.

1. Any element of $G$ is contained in some maximal torus.
2. Any two maximal tori of $G$ are conjugate.
:::

Therefore, for any compact connected Lie group $G$ and maximal torus $T$, we obtain the decomposition

$$G=\bigcup_{g\in G}gTg^{-1}$$

This is called the *Cartan decomposition*.

## Weyl group parametrization

The Cartan decomposition tells us that each element of $G$ belongs to some maximal torus, but we can describe this decomposition more explicitly. The key is that the map

$$q:G/T\times T\rightarrow G;\qquad (gT,t)\mapsto gtg^{-1}$$

defined in [Lemma 7](#lem7){: data-lid="g8ycq" } becomes a $\lvert W\rvert$-to-1 covering when restricted to the regular elements, which we will define in [Definition 12](#def12){: data-lid="b1vee" }. That is, if we denote the set of regular elements of $T$ by $T_{\text{reg}}$ and the union of its conjugates by $G_{\text{reg}}$, then $q:G/T\times T_{\text{reg}}\rightarrow G_{\text{reg}}$ is a $\lvert W\rvert$-to-1 covering. Each element of $G_{\text{reg}}$ thus has $\lvert W\rvert$ preimages, and the Weyl group describes exactly how they are related.

Specifically, define a $W$-action on $G/T\times T$ by

$$w\cdot(gT, t)=(gw^{-1}T, wtw^{-1})$$

Since

$$q(w\cdot(gT,t))=q(gw^{-1}T, wtw^{-1})=gw^{-1}(wtw^{-1})wg^{-1}=gtg^{-1}=q(gT,t)$$

$q$ is $W$-invariant, and thus it induces a map

$$(G/T\times T)/W\rightarrow G$$

from the orbit space $(G/T\times T)/W$ to $G$. By the same argument as in the proof of [Lemma 7](#lem7){: data-lid="tszxp" }, the restriction $(G/T\times T_{\text{reg}})/W\rightarrow G_{\text{reg}}$ of this map to the regular elements is a bijection.

Now let $\Conj(G)$ be the space of conjugacy classes of $G$. Each conjugacy class

$$[g]=\{hgh^{-1}\mid h\in G\}$$

can be described in terms of $T$ and $W$ as follows.

::: Proposition 9
Two elements of a maximal torus $T$ are conjugate in $G$ if and only if they belong to the same orbit under the Weyl group action.
:::
::: Proof
Suppose that two elements $x,y$ of $T$ are conjugate, that is, $gxg^{-1}=y$ for some $g\in G$. Then $T$ and $gTg^{-1}$ are both maximal tori of the centralizer $Z_G(y)$ of $y$. Therefore, $T=h(gTg^{-1})h^{-1}$ for some $h\in Z_G(y)$, which gives $(hg)x(hg)^{-1}=y$ and $hg\in N_G(T)$. That is, $y=(hgT)\cdot x$, so $x$ and $y$ belong to the same $W$-orbit.

Conversely, if $x,y$ belong to the same $W$-orbit, they are obviously conjugate in $G$.
:::

It follows that $[g]\cap T$ is exactly one $W$-orbit for each conjugacy class $[g]$. We therefore obtain the following one-to-one correspondence.

::: Proposition 10
There is a natural one-to-one correspondence between $T/W$ and $\Conj(G)$.
:::

Under this one-to-one correspondence, the conjugation action on $G$ acts trivially on $T/W$. That is, conjugation by each element of $G$ sends every conjugacy class to itself.

## Decomposition of the conjugation action

We now examine the action of $G$ on itself by conjugation. For each $h\in G$, define the conjugation map

$$c_{h}:G\rightarrow G;\qquad g\mapsto hgh^{-1}$$

Our goal is to transfer this to $(G/T\times T)/W$ and see concretely how it acts there.

First, observe that

$$c_{h}(gtg^{-1})=h(gtg^{-1})h^{-1}=(hg)t(hg)^{-1}=q(hgT, t)$$

for any $(gT, t)\in G/T\times T$ and $h\in G$. That is, when we transfer $c_h$ to $G/T\times T$ via $(G/T\times T)/W\cong G$, it sends $(gT, t)$ to $(hgT, t)$, so we can think of $G$ as acting on $G/T\times T$ by

$$h\cdot(gT,t)=(hgT,t)$$

This action obviously commutes with the $W$-action, so it induces a well-defined action of $G$ on the quotient $(G/T\times T)/W$ as well. This gives the following proposition.

::: Proposition 11
Under the identification $(G/T\times T)/W\cong G$, the conjugation action is given by

$$h\cdot[(gT,t)]=[(hgT,t)]$$

That is, it acts by left multiplication on the $G/T$ component and preserves the $T$ component.
:::

By [Proposition 10](#prop10){: data-lid="n1578" }, there is a one-to-one correspondence between $T/W$ and $\Conj(G)$. By definition, $c_h$ does not change conjugacy classes in $G$, and in the proposition above this is reflected in the fact that nothing changes in the $T$ direction. The conjugation action can instead be thought of as acting precisely on $G/T$.

To understand the $G$-action on $G/T$ in more detail, we rewrite this space using the Weyl group. For $N=N(T)$, consider the projection map

$$\pi: G/T\rightarrow G/N;\qquad gT\mapsto gN$$

The fiber over each coset $gN\in G/N$ is

$$\pi^{-1}(gN)=\{hT\mid h\in gN\}=\{gxT\mid x\in N\}$$

and since $g$ is fixed, this fiber is essentially $\{xT\mid x\in N\}$, that is, $N/T$. Furthermore, one can verify that $\pi$ is topologically a $\lvert W\rvert$-fold covering map. ([\[Algebraic Topology\] §Covering Spaces, ⁋Definition 3](/en/math/algebraic_topology/covering_spaces#def3){: data-lid="0nuau" }) More precisely, it is a principal $W$-bundle, with each fiber being $W$. 

## Example: $\SU(2)$

Let us check the discussion so far for the compact connected Lie group

$$\SU(2)=\{A\in\GL(2;\mathbb{C})\mid A^\dagger A=I,\det A=1\}=\left\{\begin{pmatrix}\alpha&-\overline{\beta}\\\beta&\overline{\alpha}\end{pmatrix} : \alpha,\beta\in \mathbb{C},\lvert\alpha\rvert^2+\lvert\beta\rvert^2=1\right\}$$

First, we need to find a maximal torus of $\SU(2)$. Our claim is that the set

$$T=\left\{\begin{pmatrix}e^{i\theta}&0\\0&e^{-i\theta}\end{pmatrix}\middle\vert \theta\in\mathbb{R}/2\pi\mathbb{Z}\right\}$$

is a maximal torus of $\SU(2)$. Clearly $T$ is a $1$-dimensional torus, so it suffices to show maximality. Let $A$ be an abelian subgroup of $\SU(2)$ containing $T$. Then any element

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\in A$$

must commute with all elements of $T$, and in particular with 

$$\begin{pmatrix}i&0\\0&-i\end{pmatrix}$$

Computing both products, we get

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}i&0\\0&-i\end{pmatrix}=\begin{pmatrix}ai&-bi\\ci&-di\end{pmatrix},\qquad \begin{pmatrix}i&0\\0&-i\end{pmatrix}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}ai&bi\\-ci&-di\end{pmatrix}$$

so $b=c=0$, and hence $A\subseteq T$. 

To compute the Weyl group, we show that the normalizer $N=N_{\SU(2)}(T)$ of $T$ is given by

$$N=T\cup \begin{pmatrix}0&1\\-1&0\end{pmatrix}T$$

Writing an arbitrary $g\in \SU(2)$ as

$$g=\begin{pmatrix}a&b\\c&d\end{pmatrix}$$

we have

$$g \begin{pmatrix}e^{i\theta}&0\\0&e^{-i\theta}\end{pmatrix}g^{-1} = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} e^{i\theta} & 0 \\ 0 & e^{-i\theta} \end{pmatrix} \begin{pmatrix} \overline{a} & \overline{c} \\ \overline{b} & \overline{d} \end{pmatrix} = \begin{pmatrix} \lvert a\rvert^2 e^{i\theta} + \lvert b\rvert^2 e^{-i\theta} & a\overline{c}e^{i\theta} + b\overline{d}e^{-i\theta} \\ c\overline{a}e^{i\theta} + d\overline{b}e^{-i\theta} & \lvert c\rvert^2 e^{i\theta} + \lvert d\rvert^2 e^{-i\theta} \end{pmatrix}$$

For this to belong to $T$, we must have

$$a\overline{c}e^{i\theta}+b\overline{d}e^{-i\theta}=0$$

for all $\theta$, which forces $a\overline{c}=0$ and $b\overline{d}=0$. If $a\neq 0$, then $\overline{c}=0$, so $c=0$. From $ad-bc=1$ we get $d=\overline{a}$, and then $b\overline{d}=0$ gives $b=0$. Hence $g\in T$ in this case. If $a=0$, then $\lvert a\rvert^2+\lvert b\rvert^2=1$ gives $\lvert b\rvert=1$, and from $ad-bc=1$ we get $c=-\overline{b}$. Similarly, $d=0$. Thus $g$ must be of the form

$$\begin{pmatrix}0&e^{i\alpha}\\ -e^{-i\alpha}&0\end{pmatrix}$$

and this shows that $N$ is given by the above formula. Furthermore, the nontrivial element of the Weyl group $W\cong\mathbb{Z}_2$ corresponds to $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, and it acts on $T$ by

$$\begin{pmatrix}0&1\\-1&0\end{pmatrix}\begin{pmatrix}e^{i\theta}&0\\0&e^{-i\theta}\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}e^{-i\theta}&0\\0&e^{i\theta}\end{pmatrix}$$

which corresponds to the reflection $\theta\mapsto -\theta$ on the torus $S^1$.

Now consider the standard representation of $\SU(2)$ on $\mathbb{C}^2$. Since $\Aut(\mathbb{C}^2)=\GL(2;\mathbb{C})$, the representation $\rho:\SU(2)\rightarrow \GL(2;\mathbb{C})$ is the inclusion, and so is its restriction to the torus $T$. The weights of $T$ are therefore $1, -1$, with weight spaces $\mathbb{C}e_1$, $\mathbb{C}e_2$ respectively, and the weight decomposition is $\mathbb{C}e_1\oplus \mathbb{C}e_2$. One can verify that the Weyl group acts here by interchanging the weights.

## Weyl chamber

Finally, we look at a definition that gives a taste of the motivation for root systems, the subject of the next post. In [Lemma 7](#lem7){: data-lid="6nmdd" }, we computed the preimage under $q$ of a generator $t$ of $T$ and checked that it has $\lvert W\rvert$ elements. Now that we know that $W$ acts on $T$, we can state this condition as follows.

::: Definition 12
An element $t$ of a maximal torus $T$ is called *regular* if $w=e$ is the only $w\in W$ satisfying $wtw^{-1}=t$. Conversely, if $wtw^{-1}=t$ for some $w\neq e$, then $t$ is called *singular*.
:::

That is, an element is regular if its stabilizer under the Weyl group action is trivial, and singular if its stabilizer is nontrivial. In general, the mapping degree of $q$ is computed at a regular value of $q$, and by the orbit-stabilizer theorem, there can be $\lvert W\rvert$ preimages as above only if the stabilizer is trivial. It is therefore natural to call such elements regular.

::: Example 13
For $\SU(2)$, we have $T=\{\text{diag}(e^{i\theta}, e^{-i\theta})\}$, and $W=\mathbb{Z}_2$ acts by $\theta\mapsto -\theta$. Therefore:

- **Regular:** Elements with $\theta \neq 0, \pi$. These are not fixed points of the reflection.
- **Singular:** $\theta=0$ (the identity) and $\theta=\pi$ ($\text{diag}(-1,-1)$). These are fixed by the reflection.

On the torus $T\cong S^1$, there are exactly two singular elements, and the regular elements form their complement.
:::

In general, the following holds.

::: Proposition 14
For a compact connected Lie group $G$ and a maximal torus $T$:

1. The regular elements form a dense open subset of $T$.
2. The singular elements form a closed subset of $T$ of codimension $\geq 1$.
3. The set of singular elements is a union of finitely many subgroups.
:::
::: Proof
(1) and (2): For each $w\in W$ with $w\neq e$, the fixed point set $\{t\in T\mid wtw^{-1}=t\}$ is a proper closed subgroup of $T$. The set of singular elements is a finite union of these, so it is closed, and its complement, the set of regular elements, is open and dense.

(3): For each $w\neq e$, the fixed point set is a closed subgroup of $T$. Since $W$ is finite, the set of singular elements is a union of finitely many subgroups.
:::

The singular elements of $T$ divide the torus into several pieces. For $\SU(2)$, for example, the two singular elements divide $S^1$ into two semicircles. The Weyl group action interchanges these two semicircles and is free on the regular elements.

From this perspective, the quotient $T_{\text{reg}}/W$ of the set of regular elements of $T$ is a connected space, and it is related to the concept of a *Weyl chamber*. For $\SU(2)$, $T_{\text{reg}}/W \cong (0,\pi)$ is a one-dimensional interval, which is precisely a one-dimensional Weyl chamber.

For more general Lie groups, the singular elements divide the torus into several chambers, and each chamber serves as a fundamental domain for the Weyl group action. This is the geometric foundation for the root systems and Weyl chambers covered in the next post.

---

**References**

**[Bro]** Armand Borel, *Linear Algebraic Groups*, Graduate texts in mathematics, Springer, 1991.  
**[BtD]** Theodor Bröcker, Tammo tom Dieck, *Representations of Compact Lie Groups*, Graduate texts in mathematics, Springer, 1985.
