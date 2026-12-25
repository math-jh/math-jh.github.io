---
title: "Stiefel-Whitney Characteristic Classes"
description: "We define fiber bundles and vector bundles and, by way of Čech cohomology, discuss our first characteristic classes, the Stiefel-Whitney classes, together with the infinite Grassmannian as a model of their classifying space."
excerpt: "Vector bundles, Stiefel-Whitney characteristic classes, and the infinite Grassmannian"

categories: [Math / Algebraic Topology]
permalink: /en/math/algebraic_topology/stiefel_whitney_classes
sidebar: 
    nav: "algebraic_topology-en"

date: 2025-10-07
weight: 13
translated_at: 2026-08-18T17:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-22T07:15:04+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The map $p:\Spe(\or_M^A)\rightarrow M$, which played an important role in the previous post, is a covering space with the following properties.

1. For any $x\in M$, we have $p^{-1}(x)\cong \{x\}\times A^\times$.
2. Moreover, for any $x\in M$, there exists an open set $U$ such that $p^{-1}(U)\cong U\times A^\times$.

We now generalize this to the case where $p^{-1}(x)$ is not a discrete set but carries additional structure. The most general definition is as follows.

::: Definition 1
Let $p:E \rightarrow B$ be a continuous surjection between topological spaces, and let $F$ be a topological space. We say that $p$ is a *fiber bundle* with fiber space $F$ if for each $x\in B$, there exist an open set $U$ containing $x$ and a homeomorphism $\phi:U\times F\rightarrow p^{-1}(U)$ making the following diagram

{% diagram Math/Algebraic_Topology/Stiefel_Whitney_Classes-1.svg width="10.20em" alt="fiber_bundle" %}

commute.
:::

Here, $B$ is called the *base space*, $E$ the *total space*, and $F$ the *fiber* of this bundle. If we can take $U=B$, then the fiber bundle is called a *trivial bundle*. In the preceding example, $M$ is the base space, $\Spe(\or_M^A)$ is the total space, and $A^\times$ with the discrete topology is the fiber. More generally, any covering space can be regarded as a fiber bundle whose fiber carries the discrete topology.

We are particularly interested in two cases: when the fiber $F$ is a vector space, and when it is a topological group. For convenience, we henceforth assume that $B$ is connected.

## Vector Bundles

We first consider the case where $F$ is a vector space. When the fiber $F$ is a topological group, $F$ already comes with a topology, so the topology on the product space $U\times F$ in [Definition 1](#def1){: data-lid="8she4" } is clear. For a vector space, it is somewhat ambiguous. In the most general setting, one could use topological vector spaces $V$ acted on by a topological ring $\mathbb{K}$. For convenience, however, we shall for now consider only the case where the base field of $F$ is $\mathbb{R}$ and $F$ carries the metric topology arising from the canonical inner product.

::: Definition 2
A fiber bundle $p:E \rightarrow B$ is called a *vector bundle* if the fiber space $F$ is an $\mathbb{R}$-vector space with the topology described above, and moreover for each $x\in B$ there exist an open set $U$ containing $x$ and a homeomorphism $\phi:U\times  F\rightarrow p^{-1}(U)$ as in [Definition 1](#def1){: data-lid="uhl5r" } such that the function

$$\phi(x,-):F \rightarrow p^{-1}(x);\qquad v\mapsto \phi(x,v)$$

is an isomorphism of vector spaces.
:::

In this way, each fiber $p^{-1}(x)$ inherits a vector space structure from $F$. In general, given two vector bundles $p_1:E_1 \rightarrow B_1$ and $p_2:E_2\rightarrow B_2$, a *morphism* between them is a commutative diagram of continuous functions

{% diagram Math/Algebraic_Topology/Stiefel_Whitney_Classes-2.svg width="7.26em" alt="morphism_of_bundles" %}

where, for each $x\in B_1$, the restriction $p_1^{-1}(x)\rightarrow p_2^{-1}(f(x))$ of $g$ must be a linear map of vector spaces. It is then clear how to define an isomorphism of vector bundles.

In [Definition 2](#def2){: data-lid="ymnjl" }, we considered only the case where $F$ is an $\mathbb{R}$-vector space, and we gave it a topology using the inner product on $\mathbb{R}^n$ and the topology on $\mathbb{R}$. Strictly speaking, however, the only information needed here is the topology on the vector space $F$. When we view $F$ as an inner product space, the bundle is called a *Euclidean bundle*. Since we will mostly consider $\mathbb{R}$-vector spaces anyway, we shall ignore this distinction.

::: Example 3
An example of a bundle that is not trivial is the Möbius strip, regarded as a line bundle over $S^1$. In [§Poincaré Duality, ⁋Example 5](/en/math/algebraic_topology/Poincare_duality#ex5){: data-lid="foz9f" } we also considered a non-trivial cover of $S^1$, which can be generalized geometrically as follows.

The space of lines through the origin in the $n+1$-dimensional vector space $\mathbb{R}^{n+1}$ is called the *projective $n$-space* and is denoted by $\RP^n$. On each line through the origin, there are exactly two points at distance $1$ from the origin, and they specify the same line. We can therefore think of $\RP^n$ as the quotient space obtained from the unit $n$-sphere $S^n$ by identifying antipodal points.

Now take $\RP^n$ as the base space $B$, and define a vector bundle $E(\gamma_n^1)$ over it as follows. As a set,

$$E(\gamma_n^1)=\{(x,v)\in \RP^n\times \mathbb{R}^{n+1}\mid v\in \span(x)\}$$

and $\gamma_n^1:E(\gamma_n^1)\rightarrow \RP^n$ is the projection onto the first coordinate. That is, $\gamma_n^1$ attaches to each point $x\in \RP^n$ the very line in $\mathbb{R}^{n+1}$ that $x$ came from.

When $n\geq 1$, this is not a trivial bundle. If it were, there would exist a non-vanishing continuous section $\RP^n\rightarrow E(\gamma_n^1)$, for instance the function sending every point of $B$ to $1$ in the fiber. Now let $s:\RP^n \rightarrow E(\gamma_n^1)$ be an arbitrary section, and consider the following composition with the quotient map $q:S^n \rightarrow \RP^n$:

$$S^n \overset{q}{\rightarrow} \RP^n \overset{s}{\rightarrow} E\overset{\pr_2}{\rightarrow} \mathbb{R}^{n+1}$$

This function sends $\mathbf{x}\in S^n\subseteq\mathbb{R}^{n+1}$ to a scalar multiple of $\mathbf{x}$. If we denote this scalar by $t(\mathbf{x})$, then $t$ is a continuous function from $S^n$ to $\mathbb{R}$, and since the composition factors through $q$, it satisfies

$$t(-\mathbf{x})=-t(\mathbf{x})$$

Since $S^n$ is connected, the intermediate value theorem then gives a point $\mathbf{x}_0\in S^n$ such that $t(\mathbf{x}_0)=0$.
:::

More generally, the following holds.

::: Proposition 4
A vector bundle $E$ of rank $n$ over a topological space $B$ is trivial if and only if there exist $n$ everywhere linearly independent sections $s_1,\ldots, s_n$ of $E$.
:::
::: Proof
If $E$ is a trivial bundle, choose an isomorphism $\psi:B\times\mathbb{R}^n\rightarrow E$ and set $s_i(x)=\psi(x,e_i)$. Since $\psi(x,-)$ is an isomorphism for each $x$, these sections are everywhere linearly independent.

Conversely, suppose such sections are given and set

$$\varphi:B\times\mathbb{R}^n\rightarrow E;\qquad (x,a)\mapsto \sum_i a_is_i(x)$$

Then $\varphi$ is a continuous function covering $\id_B$ and is linear on each fiber. Since $s_1(x),\ldots,s_n(x)$ are linearly independent, they form a basis of $p^{-1}(x)$, and so $\varphi(x,-)$ is an isomorphism. It remains to show that $\varphi^{-1}$ is continuous. Choose a local trivialization $\phi:U\times\mathbb{R}^n \rightarrow p^{-1}(U)$ as in [Definition 2](#def2){: data-lid="lnpcm" }. Then $\phi^{-1}\circ\varphi$ has the form $(x,a)\mapsto (x,A(x)a)$, where $A:U\rightarrow \GL(n;\mathbb{R})$ is continuous. Since matrix inversion is continuous, $x\mapsto A(x)^{-1}$ is also continuous, and therefore $\varphi^{-1}$ is continuous over each $U$.
:::

Given any vector bundle $p:E \rightarrow B$ and any continuous map $f:B'\rightarrow B$, we can define a new vector bundle $f^\ast E \rightarrow B'$ by setting

$$f^\ast E=\{(x,v)\in B'\times E\mid f(x)=p(v)\}\subseteq B'\times E$$

We call this the *pullback bundle*. It is not difficult to see that for any vector bundle $E' \rightarrow B'$, a bundle map $E'\rightarrow E$ covering $f$ factors uniquely as $E'\rightarrow f^\ast E \rightarrow E$.

Next, given any two vector bundles $p_1:E_1\rightarrow B_1$, $p_2:E_2\rightarrow B_2$, their product

$$p_1\times p_2: E_1\times E_2 \rightarrow B_1\times B_2$$

is a vector bundle over $B_1\times B_2$. If $B_1=B_2=B$, then as usual we can use the diagonal map

$$\Delta: B\rightarrow B\times B$$

to obtain the pullback bundle $\Delta^\ast(p_1\times p_2)$, which is a bundle over $B$. We call this the *Whitney sum* of the two vector bundles $E_1\rightarrow B$, $E_2\rightarrow B$ and denote it by $p_1\oplus p_2:E_1\oplus E_2\rightarrow B$. As the notation suggests, its fibers are the direct sums of the fibers of the two vector bundles $E_1,E_2$.

Although we have not given a detailed proof, operations defined on the fibers (that is, on vector spaces) can be carried over to vector bundles in a similar manner. For instance, given two vector bundles $E_1\rightarrow B$, $E_2 \rightarrow B$, we can form their tensor product bundle $E_1\otimes E_2 \rightarrow B$, and we can also use operations such as $\Hom$ or $\bigwedge$.

## Čech Cohomology

At this point we introduce another cohomology theory. Like the sheaf cohomology of [§Poincaré Duality, ⁋Definition 15](/en/math/algebraic_topology/Poincare_duality#def15){: data-lid="bcqji" }, it is a cohomology of sheaves on a topological space. It plays an important role in our story because, via the étalé space construction, a sheaf whose stalks are vector spaces can be identified with a vector bundle.

As we saw with sheaf cohomology, cohomology encodes the obstruction to the existence of global sections of a sheaf. The Čech cohomology we now examine does much the same, but it approaches the question through the process of patching local sections together into a global section. In any case, in nice situations, including manifolds, Čech cohomology agrees with sheaf cohomology, and thus the Čech cohomology of a constant sheaf recovers the cohomology we already know.

Consider a topological space $X$, a sheaf $\mathcal{F}$ on it, and an open cover $\mathcal{U}=\{U_i\}_{i\in I}$ of $X$. For each $p\geq 0$, the group of *Čech $p$-cochains* is defined by

$$\check{C}^p(\mathcal{U},\mathcal{F})=\prod_{i_0,\ldots,i_p}\mathcal{F}(U_{i_0}\cap \cdots\cap U_{i_p})$$

That is, it is the collection of sections defined over all $(p+1)$-fold intersections. The differential

$$\check{C}^p(\mathcal{U},\mathcal{F})\rightarrow \check{C}^{p+1}(\mathcal{U}, \mathcal{F})$$

is given by

$$(\delta c)_{i_0,\ldots, i_{p+1}}=\sum_{k=0}^{p+1} (-1)^k c_{i_0,\ldots,\hat{i}_k,\ldots,i_{p+1}}\vert_{U_{i_0}\cap\cdots\cap U_{i_{p+1}}}$$

and *Čech cohomology* is then given by

$$\check{H}^p(\mathcal{U}, \mathcal{F})=\frac{\ker(\check{C}^p\rightarrow \check{C}^{p+1})}{\im(\check{C}^{p-1}\rightarrow \check{C}^{p})}$$

If $\mathcal{U}$ is a sufficiently good cover (for instance, if every finite intersection is contractible, or is acyclic for $\mathcal{F}$), then we obtain a canonical isomorphism

$$H^p(X,\mathcal{F})\cong \check{H}^p(\mathcal{U},\mathcal{F})$$

Now any rank $n$ vector bundle is determined by how its fibers are glued over an open cover, that is, by functions

$$g_{ij}:U_{ij}=U_i\cap U_j \rightarrow \GL(n;\mathbb{R})$$

These must satisfy the condition

$$g_{ij}\cdot g_{jk}\cdot g_{ki}=\id$$

The meaning of this condition is as follows. On a triple intersection $U_i\cap U_j\cap U_k$, we can carry the local trivialization of $U_i$ to $U_j$ via $g_{ij}$, then to $U_k$ via $g_{jk}$, and then back to $U_i$ via $g_{ki}$. Without the condition, we could end up with a different trivialization, and the condition says that this does not happen. The transition functions $g_{ij}$ thus form a Čech 1-cocycle. If we change the local trivialization over each $U_i$ by a function $h_i:U_i\rightarrow \GL(n;\mathbb{R})$, then $g_{ij}$ changes to $h_ig_{ij}h_j^{-1}$, so cocycles giving the same vector bundle must be identified under this relation. Hence there is a one-to-one correspondence between isomorphism classes of rank $n$ vector bundles trivializable over the open cover $\mathcal{U}$ and $\check{H}^1(\mathcal{U}, \GL(n;\mathbb{R}))$. However, since $\GL(n;\mathbb{R})$ is a non-abelian group, the $\check{H}^1$ here is not the cohomology group defined by the differential above, but a pointed set defined separately by the cocycle condition $g_{ij}g_{jk}g_{ki}=\id$ and the equivalence relation just mentioned.

Earlier, in [§Poincaré Duality, ⁋Proposition 7](/en/math/algebraic_topology/Poincare_duality#prop7){: data-lid="cio1x" }, we saw that the $A$-orientability of a manifold $M$ is defined by the group homomorphism

$$\pi_1(M,x)\rightarrow A^\times$$

Since $A$ is a commutative ring, this group homomorphism factors through the abelian group homomorphism

$$H_1(M)\rightarrow A^\times$$

which is an element of $H^1(M;A^\times)$ by [§Cohomology, ⁋Proposition 3](/en/math/algebraic_topology/cohomology#prop3){: data-lid="t4r1e" }. This element is $0$ precisely when the monodromy action is trivial, which in turn means that $\Spe(\or_M^A)$ is a trivial covering space, so that $M$ is an $A$-orientable manifold. Now let $A$ be any commutative ring. Since $\mathbb{Z}$ is the initial object of $\cRing$, once a $\mathbb{Z}$-orientation $H_1(M)\rightarrow \mathbb{Z}^\times$ of a manifold $M$ is determined, composing it with $\mathbb{Z}^\times\rightarrow A^\times$ determines an $A$-orientation $H_1(M)\rightarrow A^\times$. Thus the essential information about whether $\Spe(\or_M^A)$ is a trivial cover is contained in $H^1(M;\mathbb{Z}/2)$. If we think of $\mathbb{Z}/2$ as $\GL(1;\mathbb{Z})$, this is an example of how the first cohomology contains information about covering spaces.

In the same way, the information about a vector bundle $E\rightarrow B$ of rank $k$ can be regarded as being contained in $\check{H}^1(B; \underline{\GL(k;\mathbb{R})})$. However, the cohomology of $B$ that we use has coefficients in $\mathbb{Z}$, so it does not hold all the data contained there. Our goal is instead to find weaker substitutes, namely invariants, in the cohomology ring $H^\bullet(B)$.

## Stiefel-Whitney Classes

The first characteristic class we examine is the *Stiefel-Whitney class*. It assigns to every vector bundle $p:E\rightarrow B$ an element $w(p)$ of the cohomology ring $H^\bullet(B;\mathbb{Z}/2)$, and just as above, $w(p)=1$ if $E$ is a trivial bundle. By [Proposition 4](#prop4){: data-lid="di3od" }, a trivial bundle has $n=\rank(E)$ everywhere linearly independent continuous sections, and the extent to which $w(p)$ deviates from $1$ measures the obstruction to choosing such sections. To see this, decompose $w(p)$ by degree in the cohomology ring as

$$w(p)=w_0(p)+w_1(p)+\cdots$$

Each $w_i(p)$ is then an *obstruction class* to choosing $n-i+1$ everywhere linearly independent sections. That is, if $w_i(p)\neq 0$, then there cannot exist $n-i+1$ everywhere linearly independent sections. In particular, if $w_n(p)\neq 0$, then not even $1$ everywhere linearly independent section can exist, so every section must vanish somewhere.

For convenience, when the projection map $p$ and the base $B$ are clear, we also write $w(E)$ instead of $w(p)$. We now present the axioms that $w(E)$ satisfies.

::: Definition 5
For a vector bundle $E \rightarrow B$ of rank $n$ and a vector bundle $F\rightarrow B$, the cohomology classes $w_i(E)\in H^i(B;\mathbb{Z}/2)$ satisfying the following axioms are called the *Stiefel-Whitney classes*.

1. (Rank) $w_0(E)=1$, and $w_i(E)=0$ if $i>n$.
2. (Naturality) For any $f:B'\rightarrow B$, we have $w(f^\ast E)=f^\ast w(E)$.
3. (Whitney product formula) $w(E\oplus F)=w(E)w(F)$.
4. (Normalization) For the tautological line bundle $\gamma_1^1:E(\gamma_1^1)\rightarrow \RP^1$ of [Example 3](#ex3){: data-lid="q8ttw" }, we have $w_1(\gamma_1^1)\neq 0$.
:::

We then obtain the following results.

::: Proposition 6
Let $p_1:E_1\rightarrow B$, $p_2:E_2\rightarrow B$ be two vector bundles over a topological space $B$. If $p_1,p_2$ are isomorphic, then $w(E_1)=w(E_2)$. In particular, if $p:E\rightarrow B$ is a trivial bundle, then $w(E)=1$.
:::

For the first claim, an isomorphism between $E_1$ and $E_2$ gives $E_1\cong \id_B^\ast E_2$, so we have $w(E_1)=\id_B^\ast w(E_2)=w(E_2)$ by the naturality in [Definition 5](#def5){: data-lid="5lk8j" }. For the second claim, it suffices to verify that a trivial bundle is given by the following pullback

{% diagram Math/Algebraic_Topology/Stiefel_Whitney_Classes-3.svg width="5.45em" alt="trivial_bundle" %}

Interestingly, there are only two isomorphism classes of line bundles over $S^1$, namely the trivial line bundle and the line bundle of [Example 3](#ex3){: data-lid="ux9ve" }. Indeed, one can verify that the line bundle over $S^1$ obtained by *twisting twice* is isomorphic to the trivial line bundle. This is to some extent predictable from [Proposition 6](#prop6){: data-lid="grzu1" }, because the Stiefel-Whitney class of a line bundle over $S^1$ must lie in $H^1(S^1;\mathbb{Z}/2)$, which is isomorphic to $\mathbb{Z}/2$.

Another observation is that both are pullbacks of the tautological line bundle over $\RP^1$. The trivial line bundle over $S^1$ is its pullback along a continuous map sending every point of $S^1$ to a fixed point of $\RP^1$, while the nontrivial line bundle is its pullback along a homeomorphism $S^1 \rightarrow \RP^1$.

## Grassmannians

More generally, any rank $k$ vector bundle over a paracompact space is a pullback of the universal bundle $\gamma^k_\infty:E(\gamma_\infty^k)\rightarrow \Gr(k,\mathbb{R}^\infty)$ over the *infinite Grassmannian* $\Gr(k,\mathbb{R}^\infty)$. That is, given any vector bundle $p:E \rightarrow B$ over a paracompact space $B$, there exists a bundle map from $p$ to $\gamma^k_\infty$, unique up to homotopy, making the following diagram

{% diagram Math/Algebraic_Topology/Stiefel_Whitney_Classes-4.svg width="8.97em" alt="universality" %}

commute, and this diagram is isomorphic to the following pullback diagram

{% diagram Math/Algebraic_Topology/Stiefel_Whitney_Classes-5.svg width="10.74em" alt="universality-2" %}

Moreover, the Stiefel-Whitney class of the vector bundle $E$ is likewise the pullback of the Stiefel-Whitney class $w(\gamma^k_\infty)$ of the universal bundle $\gamma^k_\infty$.

Because it realizes every rank $k$ bundle as a pullback of itself, $\gamma^k_\infty$ is called the *universal family* of rank $k$ vector bundles. In other words, this single bundle parametrizes all rank $k$ bundles, and isomorphism classes of bundles correspond one-to-one with homotopy classes of classifying maps $B\rightarrow\Gr(k,\mathbb{R}^\infty)$.

We must therefore study the (infinite) Grassmannian and the universal bundle over it, as well as the cohomology ring $H^\bullet(\Gr(k,\mathbb{R}^\infty), \mathbb{Z}/2)$ of the infinite Grassmannian, in which the Stiefel-Whitney class of this bundle lives. Rigorous proofs of all the properties of Grassmannians would be involved, so in this section we shall content ourselves with introducing these properties and, where possible, giving simple explanations.

We begin with the basic properties and the cohomology ring of $\Gr(k,\mathbb{R}^n)$. By definition, $\Gr(k,\mathbb{R}^{n})$ is the space of all $k$-dimensional linear subspaces of $\mathbb{R}^{n}$. For example, $\Gr(1,\mathbb{R}^{n+1})$ is by definition the projective space $\RP^n$. Since each point of $\Gr(k,\mathbb{R}^{n})$ is a subspace of $\mathbb{R}^{n}$, we know intuitively how close two points (that is, two $k$-dimensional subspaces of $\mathbb{R}^{n}$) are to each other. For example, two lines in $\mathbb{R}^{n+1}$ with similar *slopes* correspond to nearby points of $\RP^n$. This notion can be defined rigorously using $n\times k$ matrices, and with the resulting topology $\Gr(k,\mathbb{R}^{n})$ is a compact topological manifold of dimension $k(n-k)$.

Let us now examine the cohomology ring. Since we are using $\mathbb{Z}/2$-coefficients anyway, [§Poincaré Duality, ⁋Theorem 11](/en/math/algebraic_topology/Poincare_duality#thm11){: data-lid="xj32j" } allows us to work with homology cycles of $\Gr(k,\mathbb{R}^n)$ instead.

To this end, fix a full flag of $\mathbb{R}^n$

$$F_\bullet:\qquad 0=F_0\subseteq F_1\subseteq F_2\subseteq\cdots\subseteq F_n=\mathbb{R}^n$$

Any $k$-plane $X$ in $\mathbb{R}^n$ then defines a sequence

$$0=\dim (X\cap F_0)\leq\dim(X\cap F_1)\leq\cdots\leq \dim(X\cap F_n)=k$$

which shows how $X$ sits inside $\mathbb{R}^n$. To keep track of this, we define a *Schubert symbol* $\sigma=(\sigma_1,\ldots, \sigma_k)$ to be a sequence satisfying the condition

$$1\leq \sigma_1<\sigma_2<\cdots<\sigma_k\leq n$$

The $\sigma_i$ tell us when the space $X\cap F_i$ grows. That is, they record where the dimension jumps, via

$$\dim(X\cap F_{\sigma(i)})=i, \qquad \dim(X\cap F_{\sigma(i)-1})=i-1$$

Turning this around, we can capture the same information by a partition

$$\lambda:\qquad \lambda_1\geq\lambda_2\geq\cdots\geq\lambda_k,\qquad \lambda_1\leq n-k$$

on which we impose the condition

$$\dim(X\cap F_{n-k+i-\lambda_i})\geq i$$

Once the flag

$$F_0\subseteq F_1\subseteq\cdots\subseteq F_n$$

is fixed, these partitions show how early the dimension of $X\cap F_i$ jumps. That is, $\lambda_i=n-k+i-\sigma_i$ measures how much earlier the $i$-th jump occurs than its latest possible position $\sigma_i=n-k+i$. Consequently $\lambda_i-\lambda_{i+1}=\sigma_{i+1}-\sigma_i-1\geq 0$, so $\lambda$ is automatically a decreasing sequence. For example, $\lambda=(0,0,\ldots,0)$ is the generic case where all jumps occur as late as possible, and since the condition $\dim(X\cap F_{n-k+i})\geq i$ is satisfied by every $k$-plane, $\Omega_{(0,\ldots,0)}$ is the entire Grassmannian. At the other extreme, when $X=F_k$, we have $\dim(F_k\cap F_j)=\min(k,j)$ and hence $\sigma_i=i$, that is, $\lambda_i=n-k$. The corresponding partition is the full rectangle $(n-k,\ldots,n-k)$, which is the smallest case, corresponding to a single point of the Grassmannian.

Based on this, consider the following subsets

$$\Omega_\lambda^\circ(F_\bullet)=\left\{V\in\Gr(k,F_n)\mid\text{$\dim(V\cap F_{n-k+i-\lambda_i})= i$ and $\dim(V\cap F_{n-k+i-\lambda_i-1})= i-1$ for all $1\leq i\leq k$}\right\}$$

Each of these is a dense open subset of its closure

$$\Omega_\lambda(F_\bullet)=\left\{V\in\Gr(k,F_n)\mid\text{$\dim(V\cap F_{n-k+i-\lambda_i})\geq i$ for all $1\leq i\leq k$}\right\}$$

and pushing the mod $2$ fundamental class of $\Omega_\lambda(F_\bullet)$ forward along the inclusion

$$\Omega_\lambda(F_\bullet)\hookrightarrow \Gr(k,\mathbb{R}^n)$$

defines a homology class in $H_\bullet(\Gr(k,\mathbb{R}^n);\mathbb{Z}/2)$. We call the subspace $\Omega_\lambda(F_\bullet)$ a *Schubert cycle*, and the Poincaré dual $\sigma_\lambda$ of the resulting homology class a *Schubert class*. The latter is a cohomology class of degree $\lvert \lambda\rvert=\sum \lambda_i$. Although the Schubert cycle itself depends on the choice of flag $F_\bullet$, the Schubert class it defines does not depend on the choice of $F_\bullet$. Moreover, the Schubert classes $\sigma_\lambda$ of the partitions $\lambda$ satisfying the above conditions form a basis of $H^\bullet(\Gr(k,\mathbb{R}^n);\mathbb{Z}/2)$ as a $\mathbb{Z}/2$-module, so it suffices to understand the cup products among them.

::: Example 7
Let us look at $H^\bullet(\Gr(2,\mathbb{R}^4);\mathbb{Z}/2)$. We shall examine the square of the Schubert class $\sigma_{(1,0)}$ corresponding to the partition $(1,0)$:

$$\sigma_{(1,0)}\smile\sigma_{(1,0)}=\sigma_{(1,1)}+\sigma_{(2,0)}$$

To make use of our geometric intuition, let us think of this as an intersection of Schubert cycles, as in [§Poincaré Duality, ⁋Example 16](/en/math/algebraic_topology/Poincare_duality#ex16){: data-lid="lk0ni" }. For this, we need two subspaces in general position that both represent the homology class corresponding to $\sigma_{(1,0)}$, and we can obtain them by changing the choice of flag.

For a fixed flag $F_\bullet$, the condition represented by the partition $\lambda=(1,0)$ is explicitly

$$\dim(X\cap F_{4-2+1-1})=\dim(X\cap F_2)\geq 1,\qquad \dim(X\cap F_{4-2+2-0})=\dim (X\cap F_4)\geq 2$$

The only effective condition here is $\dim(X\cap F_2)\geq 1$. It says that $X$ meets $F_2$ in dimension at least 1, or in other words, that there is a line $L$ contained in $F_2$ such that $X$ contains $L$.

To compute the cup product $\sigma_{(1,0)}\smile\sigma_{(1,0)}$, we need two flags $F_\bullet$ and $F_\bullet'$ in general position. For instance, we may take

$$F_\bullet:\quad \langle e_1\rangle\subseteq \langle e_1,e_2\rangle\subseteq \langle e_1,e_2,e_3\rangle,\qquad F_\bullet':\quad \langle e_4\rangle\subseteq \langle e_3,e_4\rangle\subseteq \langle e_2,e_3,e_4\rangle$$

The subspaces $V$ to consider must then meet both $\langle e_1,e_2\rangle$ and $\langle e_3,e_4\rangle$ in dimension $1$. For this, consider another flag

$$G_\bullet:\quad \langle e_1+e_4\rangle\subseteq\langle e_1+e_4,e_2+e_3\rangle\subseteq \langle e_1+e_4,e_2+e_3,e_2-e_3\rangle$$

Since $F_2\cap F_2'=0$, the $2$-dimensional subspaces satisfying both $\dim(V\cap F_2)\geq 1$ and $\dim(V\cap F_2')\geq 1$ are exactly the sums of a line $L$ in $F_2$ and a line $L'$ in $F_2'$. That is, the intersection of the two Schubert cycles is

$$S=\left\{L\oplus L'\mid L\subseteq F_2,\ L'\subseteq F_2'\right\}\cong \mathbb{P}^1\times\mathbb{P}^1$$

The two terms on the right-hand side of the formula for the square each have coefficient $1$ because $S$ meets each of the two Schubert cycles determined by $G_\bullet$ in exactly one point.

Indeed, the condition for $\Omega_{(1,1)}(G)$ is $V\subseteq G_3=\left\{x\mid x_1=x_4\right\}$, so if $L\oplus L'$ satisfies it, then $x_1=x_4=0$ on each of $L$ and $L'$, leaving only $L=\span(e_2)$ and $L'=\span(e_3)$. On the other hand, the condition for $\Omega_{(2,0)}(G)$ is $G_1=\langle e_1+e_4\rangle\subseteq V$. Decomposing $e_1+e_4$ along $F_2\oplus F_2'$ gives $e_1$ and $e_4$, so this time we must have $L=\span(e_1)$ and $L'=\span(e_4)$. Thus there is a single intersection point in each case, namely $\span(e_2,e_3)$ and $\span(e_1,e_4)$ respectively, and this is why $\sigma_{(1,1)}$ and $\sigma_{(2,0)}$ appear with coefficient $1$.
:::

More generally, these partitions can be represented by *Young diagrams*, which we can use to compute the coefficient of $\sigma_\nu$ in the cup product $\sigma_\lambda\smile\sigma_\mu$ of two Schubert classes, for each $\nu$ satisfying $\lvert\nu\rvert=\lvert\lambda\rvert+\lvert\mu\rvert$. The rule for reading off this coefficient from the Young diagrams is called the *Littlewood-Richardson rule*.

We must now define $\Gr(k,\mathbb{R}^\infty)$ and the universal bundle over it. For this, we first define the tautological bundle over $\Gr(k,\mathbb{R}^n)$. As in [Example 3](#ex3){: data-lid="s85co" }, we attach to each point of $\Gr(k,\mathbb{R}^{n+k})$ the vector space corresponding to that point, and obtain the bundle

$$E(\gamma^k_n)=\left\{([V], x)\in \Gr(k,\mathbb{R}^{n+k})\times \mathbb{R}^{n+k}\mid \text{$V$ a $k$-dimensional subspace of $\mathbb{R}^{n+k}$ and $x\in V$}\right\}$$

which we call the *tautological bundle* over $\Gr(k,\mathbb{R}^{n+k})$.

For each $n$, the formula

$$\mathbb{R}^{k+n} \rightarrow \mathbb{R}^{k+n+1};\qquad (x_1,\ldots,x_{k+n}) \mapsto (x_1,\ldots,x_{k+n},0)$$

defines an inclusion of $\mathbb{R}^{k+n}$ into $\mathbb{R}^{k+n+1}$, through which we can view a $k$-dimensional subspace of $\mathbb{R}^{k+n}$ as a $k$-dimensional subspace of $\mathbb{R}^{k+n+1}$. This induces an inclusion $\Gr(k,\mathbb{R}^{k+n})\rightarrow \Gr(k,\mathbb{R}^{k+n+1})$ between Grassmannians. The direct limit of the directed system

$$\Gr(k,\mathbb{R}^k)\hookrightarrow \Gr(k,\mathbb{R}^{k+1})\hookrightarrow\cdots$$

namely

$$\Gr(k,\mathbb{R}^\infty)=\varinjlim_{n\geq 0}\Gr(k,\mathbb{R}^{k+n})$$

is called the *infinite Grassmannian*. In the same manner, we define the direct limit of the total spaces

$$E(\gamma_\infty^k)=\varinjlim_{n\geq 0} E(\gamma^k_{n})$$

which gives a rank $k$ vector bundle over $\Gr(k,\mathbb{R}^\infty)$. Of course, these do not depend on the choice of the inclusion $\mathbb{R}^{k+n}\hookrightarrow \mathbb{R}^{k+n+1}$.

Intuitively, we can think of $\Gr(k,\mathbb{R}^\infty)$ as a complex obtained by gluing together the various $\Gr(k,\mathbb{R}^{k+n})$. The tautological bundles $E(\gamma^k_{n})$ are also glued together compatibly with this structure.

Carrying the Schubert cycles of finite Grassmannians over to the infinite Grassmannian goes in the wrong direction. In our convention, $\Omega_\lambda(F_\bullet)$ has codimension $\lvert\lambda\rvert$, so its dimension grows with $n$. However, as explained above, the infinite Grassmannian contains the finite Grassmannians as subcomplexes, and the Schubert classes constructed above behave well under these inclusions. To see this, add a new direction at the bottom of the flag, letting $F'_1$ be that direction and $F'_{j+1}=F'_1\oplus F_j$. For elements of $\Gr(k,\mathbb{R}^{k+i})$, the condition defining $\Omega_\lambda(F'_\bullet)$ is then the same as the condition defining $\Omega_\lambda(F_\bullet)$, so for the inclusion $\iota:\Gr(k,\mathbb{R}^{k+i})\hookrightarrow \Gr(k,\mathbb{R}^{k+i+1})$ we have $\iota^\ast\sigma_\lambda=\sigma_\lambda$. In this way, each $\lambda$ determines a cohomology class $\sigma_\lambda$ of $\Gr(k,\mathbb{R}^\infty)$.

Now consider the $k$ partitions

$$\lambda_1=(1,0,\cdots, 0),\quad \lambda_2=(1,1,0,\cdots,0),\qquad \lambda_k=(1,\cdots,1)$$

and the corresponding Schubert classes

$$w_1\in H^1(\Gr(k,\mathbb{R}^\infty);\mathbb{Z}/2),\cdots, w_k\in H^k(\Gr(k,\mathbb{R}^\infty);\mathbb{Z}/2)$$

In $\Gr(k,\mathbb{R}^n)$, the condition imposed by $\lambda_i$ reduces to the single condition $\dim(V\cap F_{n-k+i-1})\geq i$. This describes the locus where $k-i+1$ sections of the tautological bundle fail to be independent, which is exactly our earlier reading of $w_i$ as the obstruction class to choosing such sections. On the other hand, the Schubert class of the single-row partition $(i,0,\cdots,0)$ is the degree $i$ component of the formal inverse $\bar{w}$ of $w(\gamma^k_\infty)$, so it differs from $w_i$ for $i\geq 2$, as in $\bar{w}_2=w_1^2+w_2$.

Then $H^\bullet(\Gr(k,\mathbb{R}^\infty);\mathbb{Z}/2)$ is generated by these $w_i$ *as a polynomial algebra*. For instance, the monomials

$$w_1^{a_1}w_2^{a_2}\cdots w_k^{a_k}$$

form an (infinite) basis of this ring *as a $\mathbb{Z}/2$-module*, and so do the Schubert classes $\sigma_\lambda$ constructed above. The two bases have the same number of elements in each degree, but they are different, so we cannot match $\sigma_\lambda$ with a monomial simply by reading the parts of the partition as exponents. The cup products of the $\sigma_\lambda$ are instead computed by the Littlewood-Richardson rule mentioned above. Finally, these $w_i$ satisfy all the axioms for Stiefel-Whitney classes, and since the axioms are preserved under pullback, this proves existence.

---

**References**

**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.  
**[MS]** J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Annals of Mathematics Studies 76, Princeton University Press, 1974.
