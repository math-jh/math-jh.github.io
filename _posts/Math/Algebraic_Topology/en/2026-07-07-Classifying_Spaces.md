---
title: "Classifying Spaces"
description: "We define principal bundles whose structure group is an arbitrary topological group, and classify them in terms of homotopy theory via universal bundles and classifying spaces. We also discuss the classifying spaces of linear groups and their cohomology."
excerpt: "Definition and classification of principal bundles, and the construction of universal bundles and classifying spaces"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/classifying_spaces
sidebar: 
    nav: "algebraic_topology-en"

date: 2026-07-07
weight: 16
translated_at: 2026-08-18T17:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-22T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In previous posts we introduced characteristic classes to classify vector bundles. An interesting feature of the theory is how their existence is shown. We saw that there is a *universal* bundle over a certain large space such that every bundle arises as a pullback of it. For real vector bundles, for instance, the tautological $k$-plane bundle over the infinite real Grassmannian

$$E(\gamma^k_\infty)\rightarrow \Gr(k, \mathbb{R}^\infty)$$

played this role ([§Stiefel-Whitney Characteristic Classes, §§Grassmannians](/en/math/algebraic_topology/stiefel_whitney_classes#grassmannians){: data-lid="2d8w9" }), and there was a similar construction for complex vector bundles ([§Characteristic Classes of Vector Bundles, ⁋Example 8](/en/math/algebraic_topology/characteristic_classes#ex8){: data-lid="7mwe2" }). Since the pullback of a vector bundle depends only on the homotopy class of the map, the isomorphism classes of rank $k$ vector bundles over a fixed space $B$ are given by the set $[B, \Gr(k, \mathbb{R}^\infty)]$ (or $[B, \Gr(k, \mathbb{C}^\infty)]$) of homotopy classes of maps into these spaces.

We also looked at vector bundles from another perspective, as collections of transition functions. To give a vector bundle, it was enough to specify

$$g_{ij}: U_i\cap U_j\rightarrow \GL(k;\mathbb{R})$$

on the overlaps of the open sets in a trivializing open cover. This perspective was powerful in that, for instance, replacing $\GL(k;\mathbb{R})$ with $\GL^+(k;\mathbb{R})$ also accounted for *oriented* vector bundles.

The goal of this post is to connect these two perspectives. Working more generally, we define *principal $G$-bundles*, which arise when the structure group is a (topological) group $G$, and the *classifying space* $\B G$, which classifies them. Throughout this post, $G$ always denotes a topological group, and unless otherwise stated, the base space is assumed to be paracompact Hausdorff.

## Definition of Principal Bundle

The fibers of a vector bundle are vector spaces, and its transition functions are linear automorphisms preserving this structure, namely elements of $\GL(k;\mathbb{R})$. For a general structure group $G$, it is natural to take the fiber to be $G$ itself, with transitions given by left translations of $G$. One difference is that the fiber then has no distinguished point, since an element that is the identity in one chart corresponds, via left translation, to a different element in another chart. In other words, these elements should be thought of as *$G$-torsors*, and to describe this without reference to coordinates we use a $G$-action on the total space.

::: Definition 1
Let $G$ be a topological group, and suppose we are given a fiber bundle $p:P\rightarrow X$ with a continuous right action $P\times G\rightarrow P$. This data is called a *principal $G$-bundle* if the following three conditions hold.

1. The $G$-action preserves fibers. That is, $p(y\cdot g)=p(y)$ for all $y\in P$ and $g\in G$.
2. The $G$-action is free and transitive on each fiber. That is, for any $x\in X$, once we fix a point $y\in p^{-1}(x)$, the map $g\mapsto y\cdot g$ is a bijection from $G$ onto $p^{-1}(x)$.
3. ($G$-equivariant local triviality) Each $x\in X$ has an open neighborhood $U$ and a $G$-equivariant homeomorphism $\varphi:p^{-1}(U)\rightarrow U\times G$ over $U$ that is compatible with $p$. Here $G$ acts on $U\times G$ by $(u,h)\cdot g=(u,hg)$.
:::

Thus, locally, a copy of $G$ is attached over each point of the base space in the fiber direction, and $G$ acts on each of these fibers by right translation.

A *morphism* between two principal $G$-bundles $P,P'\rightarrow X$ is a continuous map $f:P\rightarrow P'$ that satisfies $p'\circ f=p$ and is compatible with the $G$-actions. If $f$ is a homeomorphism, we call it an *isomorphism* of principal bundles. Once we fix local trivializations $\varphi_i:p^{-1}(U_i)\rightarrow U_i\times G$, the equation $\varphi_i\circ\varphi_j^{-1}(u,h)=(u,g_{ij}(u)h)$ over $U_i\cap U_j$ determines a continuous map $g_{ij}:U_i\cap U_j\rightarrow G$. These transition functions satisfy the same cocycle condition as for vector bundles,

$$g_{ij}(x)g_{jk}(x)=g_{ik}(x),\qquad g_{ii}(x)=e$$

and two cocycles $(g_{ij})$ and $(g_{ij}')$ give the same bundle if and only if there exist continuous maps $\lambda_i:U_i\rightarrow G$ such that $g_{ij}'=\lambda_i g_{ij}\lambda_j^{-1}$. Therefore, isomorphism classes of principal $G$-bundles that are trivialized over an open cover $\mathcal{U}=\{U_i\}$ are classified by the (nonabelian) Čech cohomology $\check{H}^1(\mathcal{U};G)$. When $G=\GL(k;\mathbb{R})$, this coincides exactly with the classification of vector bundles in the previous post.

A vector bundle always has a zero section. The fiber of a principal bundle, however, is not $G$ but a $G$-torsor, so there is no obvious section to play this role. In fact, the following proposition shows that a principal bundle is trivial precisely when it has a section.

::: Proposition 2
A principal $G$-bundle $p:P\rightarrow X$ is isomorphic to the trivial bundle if and only if there exists a continuous global section $s:X\rightarrow P$.
:::
::: Proof
The trivial bundle $X\times G$ has the section $x\mapsto(x,e)$, so if $P$ is trivial, an isomorphism gives a section of $P$. Conversely, suppose there is a section $s:X\rightarrow P$, and consider the map

$$\Phi:X\times G\rightarrow P,\qquad (x,g)\mapsto s(x)\cdot g$$

Since the $G$-action is simply transitive on each fiber (condition (2) of [Definition 1](#def1){: data-lid="h5dcq" }), the restriction of $\Phi$ to the fiber $\{x\}\times G\rightarrow p^{-1}(x)$ is bijective, and hence $\Phi$ is bijective. By definition $\Phi$ satisfies $p\circ\Phi=\pr_1$ and is compatible with the $G$-action, so it is a morphism over $X$. Finally, whether $\Phi$ is a homeomorphism can be checked locally. If $s$ is written as $x\mapsto(x,\sigma(x))$ ($\sigma:U\rightarrow G$ continuous) in a trivialization $\varphi:p^{-1}(U)\rightarrow U\times G$, then $\Phi$ becomes $(x,g)\mapsto(x,\sigma(x)g)$, and its inverse $(x,h)\mapsto(x,\sigma(x)^{-1}h)$ is continuous.
:::

This proposition reveals a decisive difference between principal bundles and vector bundles. To relate the two, we therefore need an object that connects them.

The simplest reason a principal $G$-bundle cannot be a vector bundle is that the fiber of a vector bundle is a vector space, not a group. To get around this, we make the following definition.

::: Definition 3
Let $p:P\rightarrow X$ be a principal $G$-bundle, and let $F$ be a topological space on which $G$ acts continuously from the left. We define a $G$-action on $P\times F$ by

$$(y,f)\cdot g=(y\cdot g,\ g^{-1}\cdot f)$$

and write its orbit space as $P\times_G F=(P\times F)/G$. The morphism $P\times_G F\rightarrow X$ induced by $(y,f)\mapsto p(y)$ is a fiber bundle with fiber $F$, called the *associated bundle* of $P$.
:::

Intuitively, this construction glues together copies of the fiber $F$ along the *twisted* structure of the principal $G$-bundle. For instance, applied to the trivial $G$-bundle $X\times G$ and the fiber $F$, it yields the trivial fiber bundle $X\times F$. Similarly, applied to a slightly twisted (that is, non-trivial) principal $G$-bundle $P$ and the fiber $F$, it yields a fiber bundle with fiber $F$ that inherits its twisting data from $P$.

The most transparent example is that of vector bundles, so let us follow the definition step by step in this case. The topological group $G=\GL(k;\mathbb{R})$ acts from the left on a $k$-dimensional real vector space $F=V$. For convenience, let $P=X\times G$ be the trivial $G$-bundle. The $G$-action on the product space $P\times F=(X\times G)\times V$ is then

$$\bigl((x,g),v\bigr)\cdot h=\bigl((x, gh),h^{-1}v\bigr)$$

and its orbit space is nothing but $X\times V$. Indeed, acting on any element $((x,g),v)$ by $h=g^{-1}$ gives

$$((x,g),v)\cdot g^{-1}=\bigl((x,e),gv\bigr)$$

Here we identify $(x,e)$ in $X\times G$ with the element $x$ of $X$, and use the fact that

$$[((x,g),v)]\mapsto(x,gv)$$

is a well-defined homeomorphism. Thus the associated bundle of a trivial $G$-bundle is also trivial.

More generally, if $P$ is given over $\{U_i\}$ by transition functions $g_{ij}$, then $P\times_G F$ is the bundle with fiber $F$ whose transitions over the same $U_i$ are given by the action of $g_{ij}$ on $F$.

There is also a construction in the reverse direction. Given a rank $n$ vector bundle $E\rightarrow X$, consider the space of all ordered bases, or *frames*, of the fibers $E_x$ over the points $x$,

$$\Fr(E)=\{(x,b)\mid x\in X,b\text{ an ordered basis of $E_x$}\}$$

The group $\GL(n;\mathbb{R})$ acts on this space by changing ordered bases through matrix multiplication on the right. This makes it a principal $\GL(n;\mathbb{R})$-bundle, called the *frame bundle* of $E$. The following proposition shows that these two constructions are inverse to each other.

::: Proposition 4
Over a topological space $X$, there is a natural one-to-one correspondence between isomorphism classes of principal $\GL(n;\mathbb{R})$-bundles and isomorphism classes of rank $n$ real vector bundles. This correspondence assigns to a principal bundle $P$ the associated bundle $P\times_{\GL(n;\mathbb{R})}\mathbb{R}^n$, and to a vector bundle $E$ the frame bundle $\Fr(E)$.
:::
::: Proof
It suffices to verify that the two correspondences are mutually inverse.

By definition, a point of the frame bundle $\Fr(E)$ is an ordered basis of a fiber $E_x$. Since a linear map from the standard Euclidean space $\mathbb{R}^n$ is determined by the images of the standard basis vectors, this is exactly the same data as a linear isomorphism $b:\mathbb{R}^n\rightarrow E_x$. The resulting morphism

$$\Fr(E)\times_{\GL(n;\mathbb{R})}\mathbb{R}^n\rightarrow E,\qquad [(b,v)]\mapsto b(v)$$

is well defined, since replacing $(b,v)$ with $(b\circ A, A^{-1}v)$ gives the same value $(b\circ A)(A^{-1}v)=b(v)$. As it is a linear isomorphism on each fiber, it is an isomorphism of vector bundles.

Conversely, if we start from a principal bundle $P$, the frame bundle of $P\times_G\mathbb{R}^n$ is again isomorphic to $P$. This can be verified by checking in a local trivialization that the transition functions $g_{ij}$ agree on both sides.

Both constructions preserve transition functions, hence isomorphism classes, and the naturality of the morphism follows from compatibility with pullback.
:::

This equivalence translates every classification problem for vector bundles into one for principal $\GL(n;\mathbb{R})$-bundles. In the same way, complex vector bundles correspond to principal $\GL(n;\mathbb{C})$-bundles, and oriented real vector bundles to principal $\GL^+(n;\mathbb{R})$-bundles. If we can classify principal $G$-bundles for an arbitrary structure group $G$, all these cases are therefore settled at once.

As with vector bundles, a continuous map $f:X'\rightarrow X$ and a principal $G$-bundle $p:P\rightarrow X$ define the *pullback bundle*

$$f^\ast P=\{(x',y)\in X'\times P\mid f(x')=p(y)\}$$

With the action $(x',y)\cdot g=(x',y\cdot g)$, $f^\ast P\rightarrow X'$ is again a principal $G$-bundle. In terms of transition functions, this corresponds to pulling back $g_{ij}$ to $g_{ij}\circ f$. The crucial fact is that this pullback depends only on the homotopy class of $f$.

::: Theorem 5 (Homotopy Invariance of Pullback)
Suppose $X$ is paracompact Hausdorff and $f_0,f_1:X\rightarrow Y$ are homotopic ([§Homotopy, ⁋Definition 2](/en/math/algebraic_topology/homotopy#def2){: data-lid="2jqj7" }). Then for any principal $G$-bundle $p:P\rightarrow Y$, $f_0^\ast P$ and $f_1^\ast P$ are isomorphic over $X$.
:::
::: Proof
The key is the following fact.

> When $X$ is paracompact Hausdorff, a principal $G$-bundle $Q$ over $X\times[0,1]$ is isomorphic to the pullback of its restriction to $X\times\{0\}$ along the projection $X\times[0,1]\rightarrow X\times\{0\}$.

This is the covering homotopy property of bundles, and it follows from the fact that a trivializing cover of a paracompact Hausdorff base admits a locally finite partition of unity. The idea of the proof is to divide $[0,1]$ into small intervals, connect the trivializations over each interval, and patch these local isomorphisms together using a partition of unity.

Now let $H:X\times[0,1]\rightarrow Y$ be a homotopy connecting $f_0,f_1$, and let $Q=H^\ast P$. By the fact above, $Q$ is isomorphic to the pullback of $Q\vert_{X\times\{0\}}=f_0^\ast P$ along the projection, and repeating the argument at the other end $X\times\{1\}$ shows that $Q\vert_{X\times\{1\}}=f_1^\ast P$ is also isomorphic to the same bundle.
:::

In particular, if $X$ is contractible, then the identity map is homotopic to a constant map, so every principal $G$-bundle over $X$ is trivial. Since CW complexes are always paracompact Hausdorff, the hypothesis of the theorem is automatically satisfied for the base spaces we will work with.

## Universal Bundle and Classifying Space

By [Theorem 5](#thm5){: data-lid="38hey" }, the bundle $f^\ast P$ assigned to a function $f$ depends only on the homotopy class of $f$. If there is a single fixed principal $G$-bundle from which every other bundle can be obtained by pullback, then classifying principal $G$-bundles reduces to counting homotopy classes of maps into its base space. This generalizes the case of vector bundles, where the universal bundle over $\Gr(k,\mathbb{R}^\infty)$ was such a source.

::: Definition 6
For a topological group $G$, a principal $G$-bundle $p:\E G\rightarrow \B G$ is called a *universal bundle* if the total space $\E G$ is contractible, that is, homotopy equivalent to a point ([§Homotopy, ⁋Definition 4](/en/math/algebraic_topology/homotopy#def4){: data-lid="axe33" }). In this case the base space $\B G$ is called the *classifying space* of $G$.
:::

In other words, a universal $G$-bundle is a free $G$-action on a contractible space, with the orbit space $\B G=\E G/G$ as the base space and the projection onto it as the bundle map. The contractibility of $\E G$ will play an important role in [Theorem 8](#thm8){: data-lid="gspp9" }. Before turning to that theorem, we note the following existence result.

::: Theorem 7 (Milnor)
For any topological group $G$, there exists a universal bundle $\E G\rightarrow \B G$.
:::

The proof uses the infinite join of $G$,

$$\E G=G\ast G\ast G\ast\cdots$$

and the point is that this space is $n$-connected for every $n$, hence weakly contractible, and therefore contractible under a CW structure.

Universal bundles are also essentially unique. Let $\E G\rightarrow \B G$ and $\E G'\rightarrow \B G'$ be two universal bundles. Since $\E G'\rightarrow\B G'$ is universal, [Theorem 8](#thm8){: data-lid="nj2fv" } below gives a map $u:\B G\rightarrow \B G'$ classifying the principal $G$-bundle $\E G$ over $\B G$, so that $\E G\cong u^\ast\E G'$. Swapping the roles of the two bundles, we likewise obtain $v:\B G'\rightarrow \B G$ with $\E G'\cong v^\ast\E G$. Then $(v\circ u)^\ast\E G\cong u^\ast\E G'\cong\E G$. The identity map also classifies $\E G$, so by the injectivity in the same theorem, $v\circ u$ is homotopic to the identity map of $\B G$. For the same reason, $u\circ v$ is homotopic to the identity map of $\B G'$. Thus $\B G$ is well defined up to homotopy equivalence, and we call $\B G$ *the* classifying space.

Quite apart from its use in this argument, the following theorem is of course the central result of this post.

::: Theorem 8 (Classification Theorem)
For a paracompact Hausdorff space $X$ and a topological group $G$, let $[X,\B G]$ denote the set of free homotopy classes of maps from $X$ to $\B G$. Then the map given by pulling back the universal bundle $\E G\rightarrow \B G$,

$$[X,\B G]\rightarrow\{\text{principal $G$-bundles over $X$}\}/{\cong};\qquad [f]\mapsto f^\ast \E G$$

is a well-defined bijection, and it is natural in the sense that it is compatible with pullback along a morphism $X'\rightarrow X$.

{% diagram Math/Algebraic_Topology/Classifying_Spaces-1.svg width="8.32em" alt="Pullback square of the classifying map" %}

:::
::: Proof
By [Theorem 5](#thm5){: data-lid="trx2f" }, $[f]\mapsto f^\ast \E G$ does not depend on the choice of representative of $[f]$. We briefly verify that it is a bijection.

First, let $P$ be a principal $G$-bundle over $X$. Since $X$ is paracompact Hausdorff, by [\[Topology\] §Paracompact Spaces and Partitions of Unity, ⁋Theorem 11](/en/math/topology/paracompact_spaces#thm11){: data-lid="193ik" } we may choose an open cover $\{U_i\}$ trivializing $P$ together with a locally finite partition of unity $\{\rho_i\}$ subordinate to it. The trivialization over each $U_i$ gives a $G$-equivariant map $\psi_i:p^{-1}(U_i)\rightarrow G$. Taking $\E G$ to be the join from [Theorem 7](#thm7){: data-lid="pn3t6" } and writing its points in the form $\sum_i t_ig_i$, we see that

$$\widetilde{f}:P\rightarrow \E G,\qquad y\mapsto \sum_i \rho_i(p(y))\psi_i(y)$$

is a well-defined $G$-equivariant map. It descends to a morphism $f:X\rightarrow \B G$ of base spaces, and since $\widetilde{f}$ is an isomorphism on each fiber, we obtain $P\cong f^\ast\E G$.

To show injectivity, suppose that $f_0^\ast \E G\cong f_1^\ast \E G=:P$ for $f_0,f_1:X\rightarrow \B G$. We must show that $f_0$ and $f_1$ are homotopic. Each $f_i$ comes with a bundle map $P\cong f_i^\ast \E G\rightarrow \E G$, that is, a $G$-equivariant bundle map $\Phi_i:P\rightarrow \E G$ from $P$ to the universal bundle. Since $\E G$ is contractible, any two $G$-equivariant maps to $\E G$ from a principal bundle $P$ over a paracompact space are $G$-equivariantly homotopic. Hence there is a $G$-equivariant homotopy $P\times[0,1]\rightarrow \E G$ connecting $\Phi_0$ and $\Phi_1$. It descends to a homotopy between $f_0$ and $f_1$ on the base, so $[f_0]=[f_1]$.
:::

This theorem translates the geometric classification of principal $G$-bundles into the purely homotopy-theoretic data $[X,\B G]$. Combined with [Proposition 4](#prop4){: data-lid="a4ua3" }, it shows that rank $n$ real vector bundles are classified by $[X,\B\GL(n;\mathbb{R})]$, and complex ones by $[X,\B\GL(n;\mathbb{C})]$. We will soon see that $\B\GL(n; \mathbb{R})$ and $\B\GL(n; \mathbb{C})$ are in fact (real/complex) Grassmannians.

::: Lemma 9
The construction of classifying spaces is functorial in $G$. Given a continuous group homomorphism $\phi:G\rightarrow H$, we use $\phi$ to turn the $G$-action on $\E G$ into an $H$-action, which yields the associated bundle $\E G\times_G H$. The morphism classifying this bundle induces $\B\phi:\B G\rightarrow \B H$. It satisfies $\B(\psi\circ\phi)\simeq \B\psi\circ \B\phi$, making $G\mapsto \B G$ a functor to the homotopy category. For instance, the inclusion $\Umat(n)\hookrightarrow\GL(n;\mathbb{C})$ induces a map $\B\Umat(n)\rightarrow \B\GL(n;\mathbb{C})$, which is used below.
:::
::: Proof
The space $\B G$ from [Theorem 7](#thm7){: data-lid="ki47o" } is a CW complex, hence paracompact Hausdorff, so we may apply [Theorem 8](#thm8){: data-lid="61sgl" } to principal bundles over $\B G$. The map $\B\phi$ is determined by $\B\phi^\ast\E H\cong\E G\times_G H$, and forming associated bundles commutes with pullback. For a continuous group homomorphism $\psi:H\rightarrow K$, we therefore obtain

$$(\B\psi\circ\B\phi)^\ast\E K\cong\B\phi^\ast\left(\E H\times_H K\right)\cong\left(\B\phi^\ast\E H\right)\times_H K\cong\left(\E G\times_G H\right)\times_H K\cong \E G\times_G K$$

In the last term, $G$ acts on $K$ via $\psi\circ\phi$, so this is exactly the bundle classified by $\B(\psi\circ\phi)$. Hence $\B\psi\circ\B\phi$ and $\B(\psi\circ\phi)$ classify the same principal $K$-bundle over $\B G$, and by the injectivity in [Theorem 8](#thm8){: data-lid="u7vnh" }, they are homotopic.
:::

## Examples of Classifying Spaces

In practice, what matters most in this post is less the existence of classifying spaces than what they actually look like. The simplest case is the following.

::: Example 10
Let $G$ be a discrete group. A principal $G$-bundle over any base $B$ then has discrete fibers, so it is a covering space of $B$. From this point of view, the right action of $G$ is by Deck transformations, and since the Deck group acts transitively on the fibers, this is a *regular* covering space.

Now apply this to the universal bundle $\E G \rightarrow \B G$. Since $\E G$ is contractible, it is the universal cover of $\B G$. Moreover, the space $\B G$ of [Theorem 7](#thm7){: data-lid="70jyz" } is a connected CW complex, so it is path-connected, locally path-connected, and semi-locally simply connected, as covering space theory requires. As we saw in [§Covering Spaces, §§Fundamental Theorem of Covering Spaces](/en/math/algebraic_topology/covering_spaces#fundamental-theorem-of-covering-spaces){: data-lid="2xkvi" }, the Deck transformation group of this covering space is isomorphic to $\pi_1(\B G)$. Since this Deck group must be $G$ by the above, we have $\pi_1(\B G)\cong G$. Also, the universal cover $\E G$ of $\B G$ is contractible, so $\pi_n(\B G)=0$ ($n\geq 2$). That is, $\B G$ is the Eilenberg–MacLane space $K(G,1)$.

For more concrete examples, consider $G=\mathbb{Z}/2$ and $G=\mathbb{Z}$. For $\mathbb{Z}/2$, we need a contractible space on which $\mathbb{Z}/2$ acts freely, and $S^\infty$ with the antipodal action satisfies both conditions. The orbit space of this action is $\RP^\infty$. For $\mathbb{Z}$, an already familiar example will do, namely the covering $\mathbb{R}\rightarrow S^1$ introduced right after [§Covering Spaces, ⁋Definition 3](/en/math/algebraic_topology/covering_spaces#def3){: data-lid="kvibe" } as the standard example of a covering space.
:::

We now turn to the classifying spaces of the groups we are really interested in. The most basic non-discrete group is $G=S^1$, usually thought of as the set of complex numbers $e^{2\pi it}$ of length $1$ in $\mathbb{C}^\times$. It acts freely on $\mathbb{C}^\infty\setminus\{0\}$ by scalar multiplication.

Each $\mathbb{C}^n\setminus 0$ deformation retracts radially onto the unit sphere

$$S^{2n-1}\subseteq\mathbb{C}^n\cong\mathbb{R}^{2n}$$

and the canonical inclusions

$$\mathbb{C}^n\hookrightarrow\mathbb{C}^{n+1}\hookrightarrow \mathbb{C}^{n+2}\hookrightarrow \cdots$$

induce inclusions $S^{2n-1}\hookrightarrow S^{2n+1}$ sending each unit sphere into the equator of the next. Therefore, if we view $\mathbb{C}^\infty\setminus \{0\}$ as the colimit $\varinjlim (\mathbb{C}^n\setminus \{0\})$, it deformation retracts onto the colimit $\varinjlim S^{2n-1}$. These spheres form a cofinal subsequence of the inclusions

$$S^1\subseteq S^2\subseteq S^3\cdots $$

used to define $S^\infty$, so the result is again $S^\infty$. Since scalar multiplication by $S^1$ preserves the norm, the action restricts to a free action on the unit sphere $S^\infty\subseteq\mathbb{C}^\infty\setminus\{0\}$. We may therefore take $\E S^1=S^\infty$, a contractible space on which $S^1$ acts freely. Each complex line in $\mathbb{C}^\infty$ meets $S^\infty$ in exactly one $S^1$-orbit, namely the unit circle in that line, so the orbit space is the complex projective space

$$\B S^1=S^\infty/S^1=\CP^\infty$$

To see what this means in the language of vector bundles, let us return to the associated bundle of [Definition 3](#def3){: data-lid="k1i8i" }. Since $S^1$ acts on $\mathbb{C}$ by scalar multiplication, every principal $S^1$-bundle $P\rightarrow X$ has an associated bundle

$$P\times_{S^1}\mathbb{C}\rightarrow X$$

As we saw earlier, this is the bundle with fiber $\mathbb{C}$ whose transitions, over the same open cover as for $P$, are given by the action of $g_{ij}$ on $\mathbb{C}$. Since scalar multiplication is $\mathbb{C}$-linear, these transitions are linear automorphisms given by elements of $S^1\subseteq\mathbb{C}^\times=\GL(1;\mathbb{C})$, and hence $P\times_{S^1}\mathbb{C}$ is a complex line bundle. Thus a principal $S^1$-bundle naturally becomes a line bundle simply by attaching $\mathbb{C}$. Conversely, given a line bundle $L\rightarrow X$, paracompactness allows us to choose a Hermitian metric, and the sphere bundle $S(L)\subseteq L$ of unit vectors in each fiber is a principal $S^1$-bundle under scalar multiplication by $S^1$. The argument of [Proposition 4](#prop4){: data-lid="3ons8" }, with ordered bases replaced by unit vectors, shows that these two constructions are inverse to each other. This is why the structure group of a line bundle can be reduced from $\GL(1;\mathbb{C})$ to $S^1=\Umat(1)$.

Applying this to the universal bundle $\E S^1=S^\infty\rightarrow\CP^\infty$, we obtain the line bundle

$$S^\infty\times_{S^1}\mathbb{C}\rightarrow\CP^\infty$$

In the fiber over a point $[\ell]\in\CP^\infty$, the equivalence class $[e,z]$ corresponds to the element $ze\in\ell$ of the line $\ell=\mathbb{C}e$ determined by the unit vector $e$. This is therefore the tautological line bundle $\gamma$, whose fiber over each line is the line itself. In other words, $\gamma$ was the universal family of complex line bundles in [§Characteristic Classes of Vector Bundles, ⁋Example 8](/en/math/algebraic_topology/characteristic_classes#ex8){: data-lid="c2e55" } because attaching $\mathbb{C}$ to the universal principal $S^1$-bundle gives precisely $\gamma$. Conversely, the space $S^\infty$ that appeared there as the sphere bundle of $\gamma$ is precisely $\E S^1$.

::: Example 11 (Classifying Spaces of Linear Groups)
The above discussion generalizes to bundles of arbitrary rank $n$. First, observe that given a continuous representation

$$G\rightarrow\GL(n;\mathbb{C})$$

of a topological group $G$, the associated bundle $P\times_G\mathbb{C}^n$ of any principal $G$-bundle $P$ is a rank $n$ complex vector bundle. Since line bundles were obtained by attaching the standard representation $\mathbb{C}$ to principal $\Umat(1)=S^1$-bundles, it is natural to expect rank $n$ complex vector bundles to be obtained by attaching the standard representation $\mathbb{C}^n$ to principal $\Umat(n)$-bundles.

For this we need a universal principal $\Umat(n)$-bundle. It is given by the *complex Stiefel manifold*

$$V_n(\mathbb{C}^\infty)=\varinjlim_k V_n(\mathbb{C}^k)$$

the space of all orthonormal $n$-frames in $\mathbb{C}^\infty$, on which $\Umat(n)$ acts from the right by matrix multiplication with orbit space $\Gr(n,\mathbb{C}^\infty)$. An orthonormal $1$-frame is just a unit vector, so for $n=1$ this is exactly the bundle $\E S^1=S^\infty\rightarrow\CP^\infty$ from the main text. For general $n$, the same argument as for $S^\infty$ shows that $V_n(\mathbb{C}^\infty)$ deformation retracts to a point and is thus contractible, so this principal bundle is universal.

Attaching the canonical representation $\mathbb{C}^n$ to it yields the associated bundle

$$V_n(\mathbb{C}^\infty)\times_{\Umat(n)}\mathbb{C}^n\rightarrow\Gr(n,\mathbb{C}^\infty)$$

In the fiber over a point $[V]$, the equivalence class $[(e_1,\ldots,e_n),z]$ for $z=(z_1,\ldots,z_n)\in\mathbb{C}^n$ corresponds to the element $z_1e_1+\cdots+z_ne_n\in V$ of the subspace $V$ spanned by the frame. Just as for line bundles, this is therefore the tautological $n$-plane bundle $\gamma^n$, whose fiber over each subspace is the subspace itself. Conversely, again as for line bundles, collecting all orthonormal frames of the fibers of $\gamma^n$ recovers $V_n(\mathbb{C}^\infty)$. That is,

$$\B\Umat(n)=\Gr(n,\mathbb{C}^\infty)$$

and the universal bundle over it is the tautological $n$-plane bundle.

Strictly speaking, however, [Proposition 4](#prop4){: data-lid="az4g7" }, or more precisely its complex version, relates rank $n$ complex vector bundles to principal $\GL(n;\mathbb{C})$-bundles via associated bundles. For the above computation to classify arbitrary complex vector bundles, $\B\GL(n;\mathbb{C})$ and $\B\Umat(n)$ must therefore be the same, and indeed they are. By [\[Linear Algebra\] §Complex Inner Product Spaces, ⁋Proposition 7](/en/math/linear_algebra/complex_inner_product_spaces#prop7){: data-lid="2gqo8" }, every element of $\GL(n;\mathbb{C})$ decomposes uniquely as the product of a unitary matrix and an upper-triangular matrix with positive diagonal entries, and one can show that this decomposition is continuous. Contracting the upper-triangular factor to the identity then gives a deformation retraction of $\GL(n;\mathbb{C})$ onto $\Umat(n)$. Hence the inclusion $\Umat(n)\hookrightarrow\GL(n;\mathbb{C})$ is a homotopy equivalence, and by the functoriality of classifying spaces in [Lemma 9](#lem9){: data-lid="ctqeu" },

$$\B\GL(n;\mathbb{C})\simeq \B\Umat(n)=\Gr(n,\mathbb{C}^\infty)$$

Repeating the whole argument for $\Omat(n)$, the real Stiefel manifold $V_n(\mathbb{R}^\infty)$ of all orthonormal $n$-frames in $\mathbb{R}^\infty$, and Gram–Schmidt orthogonalization, we obtain

$$\B\GL(n;\mathbb{R})\simeq \B\Omat(n)=\Gr(n,\mathbb{R}^\infty)$$
:::

## Cohomology of Classifying Spaces

By [Theorem 8](#thm8){: data-lid="f709n" }, characteristic classes of bundles with structure group $G$ are pullbacks of cohomology classes of $\B G$ along classifying maps. The theory of characteristic classes thus amounts to computing the cohomology ring of $\B G$, and we carry this out for the most basic groups.

The starting point is the cohomology ring of complex projective space. In [§Characteristic Classes of Vector Bundles, ⁋Example 8](/en/math/algebraic_topology/characteristic_classes#ex8){: data-lid="vsvit" } we saw that

$$H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[t],\qquad \lvert t\rvert=2$$

where the generator $t$ is the first Chern class of the tautological line bundle. Since $\B S^1=\CP^\infty$ as shown above, this means

$$H^\bullet(\B S^1;\mathbb{Z})=\mathbb{Z}[t],\qquad \lvert t\rvert=2$$

The case of the torus follows from the cohomology of product spaces.

::: Corollary 12
For the $n$-dimensional torus $T=(S^1)^n$,

$$H^\bullet(\B T;\mathbb{Z})=\mathbb{Z}[t_1,\ldots,t_n],\qquad \lvert t_i\rvert=2$$

is a polynomial ring in $n$ generators of degree $2$. Moreover, the degree $2$ part $H^2(\B T;\mathbb{Z})$ is canonically isomorphic to $\Hom(T,S^1)$.
:::
::: Proof
We have $\B T=(\CP^\infty)^n$. Let $\pi_i:\B T\rightarrow\CP^\infty$ be the projection onto the $i$-th factor. By the computation $\B S^1=\CP^\infty$ in the previous section, the cohomology $H^\bullet(\CP^\infty;\mathbb{Z})=\mathbb{Z}[t]$ of each factor is a free abelian group of finite rank in each degree. Hence the $\Tor$ and $\Ext$ terms all vanish in the Künneth formula for cohomology obtained by combining [§Cohomology, ⁋Corollary 10](/en/math/algebraic_topology/cohomology#cor10){: data-lid="ilv15" } and [§Cohomology, ⁋Theorem 5](/en/math/algebraic_topology/cohomology#thm5){: data-lid="cazbh" }. The cross product is therefore an isomorphism in each degree, and by [§Cup Product, ⁋Proposition 3](/en/math/algebraic_topology/cup_products#prop3){: data-lid="9oypy" } it is a graded algebra homomorphism. By induction on the number of factors, we obtain the ring isomorphism

$$H^\bullet(\B T;\mathbb{Z})\cong\bigotimes_{i=1}^n \mathbb{Z}[t_i]=\mathbb{Z}[t_1,\ldots,t_n]$$

where the generator $t_i$ is the pullback of the generator $t$ of the $i$-th factor along $\pi_i$, that is, $t_i=\pi_i^\ast t$.

Now consider the degree $2$ part. By functoriality, a *character* $\rchi:T\rightarrow S^1$ induces a map

$$\B\rchi:\B T\rightarrow \B S^1=\CP^\infty$$

and hence determines a class $(\B\rchi)^\ast t\in H^2(\B T;\mathbb{Z})$ by pulling back the generator $t$. One can verify that the correspondence $\rchi\mapsto(\B\rchi)^\ast t$ is a homomorphism $\Hom(T,S^1)\rightarrow H^2(\B T;\mathbb{Z})$. The crucial point is that, as we saw above, it sends the $i$-th coordinate projection $\pr_i:T\rightarrow S^1$ exactly to $t_i$. Indeed, $\B\pr_i$ is exactly the $i$-th projection $\pi_i$, and therefore

$$(\B\pr_i)^\ast t=\pi_i^\ast t=t_i$$

Thus the standard basis $\{\pr_1,\ldots,\pr_n\}$ of $\Hom(T,S^1)\cong\mathbb{Z}^n$ maps to the basis $\{t_1,\ldots,t_n\}$ of $H^2(\B T;\mathbb{Z})=\bigoplus_i\mathbb{Z}t_i$, so this correspondence is an isomorphism.
:::

This isomorphism allows us to read polynomials on the character lattice as cohomology classes of $\B T$, and it plays a central role in the study of invariants of spaces with a torus action. The case of the unitary group requires going one step further, but we have already seen the result in the previous post.

::: Proposition 13
For the unitary group $\Umat(n)$,

$$H^\bullet(\B\Umat(n);\mathbb{Z})=\mathbb{Z}[c_1,\ldots,c_n],\qquad \lvert c_i\rvert=2i$$

is the polynomial ring generated by the Chern classes $c_i$ of the universal complex bundle.
:::
::: Proof
We have $\B\Umat(n)=\Gr(n,\mathbb{C}^\infty)$. After [§Characteristic Classes of Vector Bundles, ⁋Example 8](/en/math/algebraic_topology/characteristic_classes#ex8){: data-lid="1kr19" }, we already discussed the fact that its cohomology ring is the polynomial ring generated by the Chern classes of the universal bundle,

$$H^\bullet(\Gr(n,\mathbb{C}^\infty);\mathbb{Z})=\mathbb{Z}[c_1,\ldots,c_n]$$

Thus it suffices to show that the generators are Chern classes and that $\lvert c_i\rvert=2i$.

This computation is essentially the same as that of [Corollary 12](#cor12){: data-lid="zjlut" }. As before, the key is the map $\B T\rightarrow\B\Umat(n)$ obtained by including the maximal torus $T=(S^1)^n\subseteq\Umat(n)$ diagonally. When restricted to $T$, the canonical representation $\mathbb{C}^n$ of $\Umat(n)$ splits along the coordinate axes as

$$\mathbb{C}^n=L_1\oplus\cdots\oplus L_n$$

and $T$ acts on the $i$-th line $L_i$ exactly by the character $\pr_i$. Therefore the pullback of the universal bundle $E$ to $\B T$ is the sum $\bigoplus_i\mathcal{L}_i$ of the line bundles associated to these characters, and its $i$-th summand is precisely the line bundle for which we already computed $c_1(\mathcal{L}_i)=(\B\pr_i)^\ast t=t_i$ in [Corollary 12](#cor12){: data-lid="nopk0" }. Applying the Whitney formula gives

$$c(E)\vert_{\B T}=\prod_{i=1}^n(1+t_i);\qquad c_i\vert_{\B T}=e_i(t_1,\ldots,t_n)$$

Here $e_i$ is the $i$-th elementary symmetric polynomial, and since $\lvert t_i\rvert=2$, we have $\lvert c_i\rvert=2i$. What remains is that $H^\bullet(\B\Umat(n);\mathbb{Z})\rightarrow H^\bullet(\B T;\mathbb{Z})=\mathbb{Z}[t_1,\ldots,t_n]$ is injective with image the ring $\mathbb{Z}[t_1,\ldots,t_n]^{S_n}$ of invariants of the Weyl group $S_n$. Symmetric polynomials with integer coefficients are freely generated by the elementary symmetric polynomials, so $\mathbb{Z}[t_1,\ldots,t_n]^{S_n}=\mathbb{Z}[e_1,\ldots,e_n]=\mathbb{Z}[c_1,\ldots,c_n]$. In the end, the cohomology of $\B\Umat(n)$ is exactly the $S_n$-symmetric part of the polynomial ring in [Corollary 12](#cor12){: data-lid="d781o" }. We refer to [MS] for the detailed computation.
:::

Since the cohomology of $\B\Umat(n)$ thus consists precisely of the polynomials in the Chern classes, every characteristic class of a complex vector bundle is a polynomial in its Chern classes. In the same way, $H^\bullet(\B\Omat(n);\mathbb{Z}/2)=\mathbb{Z}/2[w_1,\ldots,w_n]$ gives the Stiefel-Whitney classes, and for oriented bundles $\B\SO(n)$ gives the Euler class. When we study spaces with a $G$-action rather than a single space $X$, $\B G$ and the homotopy quotients over it become the foundation of equivariant cohomology, which takes this cohomology as its base.

---

**References**

**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.  
**[MS]** J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Annals of Mathematics Studies 76, Princeton University Press, 1974.
