---
title: "Sheaf Cohomology"
description: "Going beyond global sections of line bundles, we define sheaf cohomology via derived functors to capture finer information about sheaves. We then cover Čech cohomology and spectral sequences."
excerpt: "Definition as a derived functor and Čech cohomology"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/sheaf_cohomology
sidebar:
    nav: "algebraic_varieties-en"

date: 2026-04-05
weight: 13
translated_at: 2026-08-18T23:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-27T11:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We have seen that line bundles give rise to various invariants. For instance, in [§Line Bundles and Vector Bundles](/en/math/algebraic_varieties/line_bundles){: data-lid="8zh7f" }, we defined the global section space $\Gamma(X, \mathcal{L})$ of a line bundle $\mathcal{L}$. In [§Linear Systems, ⁋Definition 9](/en/math/algebraic_varieties/linear_systems#def9){: data-lid="373yx" }, we saw in particular that the dimension of this space plays a key role in determining the dimension of the complete linear system and, further, the projective embedding of the variety.

So far we have mostly used the language of line bundles, for the sake of geometric intuition. As we saw right after [§Canonical Line Bundle, ⁋Definition 1](/en/math/algebraic_varieties/canonical_bundle#def1){: data-lid="wgjdg" }, however, all of this can be rewritten in the language of sheaves by passing to the sheaf of sections of a line bundle. In this post, we define sheaf cohomology.

## Definition as a Derived Functor

Sheaves are a tool that can systematically describe all the information of a topological space. In our discussion so far, however, they have come to the fore only once, when we saw in [§Linear Systems](/en/math/algebraic_varieties/linear_systems){: data-lid="nv806" } that the global section space $\Gamma(X, \mathcal{L})$ determines the projective embedding of the complete linear system.

If global sections were our only concern, there would be no need for sheaves; the global section functor alone would have been enough. In fact, the global section functor does not capture all the information contained in a sheaf. For example, consider the global section functor

$$\Gamma(X, -): \QCoh(X) \rightarrow \Vect_\mathbb{K}; \qquad \mathcal{F} \mapsto \mathcal{F}(X)$$

When we defined quasi-coherent sheaves in [§Canonical Line Bundle, ⁋Definition 1](/en/math/algebraic_varieties/canonical_bundle#def1){: data-lid="sxw6t" }, our motivation was that the category $\Bun(X)$ of vector bundles is not abelian, so we passed to a larger category by adding kernels and cokernels. From this perspective, it is not surprising that $\QCoh(X)$ is an abelian category. [^1]

If $\Gamma(X,-)$ lost no information, it would have to be exact. That is, given a short exact sequence of (quasi-coherent) sheaves

$$0 \rightarrow \mathcal{F}' \rightarrow \mathcal{F} \rightarrow \mathcal{F}'' \rightarrow 0$$

its image under $\Gamma(X,-)$ should also be a short exact sequence. However, this functor is only left exact. That is, the sequence

$$0 \rightarrow \Gamma(X, \mathcal{F}') \rightarrow \Gamma(X, \mathcal{F}) \rightarrow \Gamma(X, \mathcal{F}'')$$

is always exact, but the surjectivity

$$\Gamma(X, \mathcal{F}) \rightarrow \Gamma(X, \mathcal{F}'') \rightarrow 0$$

is not guaranteed in general. For a concrete example, consider the Euler sequence

$$0 \rightarrow \Omega^1_{\mathbb{P}^n} \rightarrow \mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)} \rightarrow \mathcal{O}_{\mathbb{P}^n} \rightarrow 0$$

([§Canonical Line Bundle, ⁋Proposition 7](/en/math/algebraic_varieties/canonical_bundle#prop7){: data-lid="fssau" }). Applying $\Gamma(\mathbb{P}^n, -)$ to this short exact sequence, we obtain

$$0 \rightarrow \Gamma(\mathbb{P}^n, \Omega^1_{\mathbb{P}^n}) \rightarrow \Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)}) \rightarrow \Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n})$$

However, as we saw in [§Line Bundles and Vector Bundles, ⁋Example 16](/en/math/algebraic_varieties/line_bundles#ex16){: data-lid="xniuo" }, the only global section of $\mathcal{O}_{\mathbb{P}^n}(-1)$ is 0, so

$$\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n}(-1)^{\oplus(n+1)}) = 0$$

whereas $\Gamma(\mathbb{P}^n, \mathcal{O}_{\mathbb{P}^n})=\mathbb{K}$. The map on the right therefore cannot be surjective.

The standard remedy is to consider right derived functors ([\[Homological Algebra\] §Derived Functors, ⁋Definition 9](/en/math/homological_algebra/derived_functors#def9){: data-lid="j8feh" }). The category $\Sh(X)$ of sheaves of abelian groups on $X$ can be shown to have enough injectives, by choosing an injective abelian group for each stalk and taking the product of the corresponding skyscraper sheaves. Every sheaf $\mathcal{F}$ therefore has an injective resolution $\mathcal{I}^\bullet$, and the complex

$$0 \rightarrow \Gamma(X, \mathcal{I}^0) \rightarrow \Gamma(X, \mathcal{I}^1) \rightarrow \Gamma(X, \mathcal{I}^2) \rightarrow \cdots$$

allows us to define sheaf cohomology as follows.

::: Definition 1
For a sheaf $\mathcal{F}$ on a variety $X$, we define the $i$th *sheaf cohomology* $H^i(X, \mathcal{F})$ by

$$H^i(X, \mathcal{F}) = \frac{\ker(\Gamma(X, \mathcal{I}^i) \rightarrow \Gamma(X, \mathcal{I}^{i+1}))}{\im(\Gamma(X, \mathcal{I}^{i-1}) \rightarrow \Gamma(X, \mathcal{I}^i))}$$

where $\mathcal{I}^\bullet$ is an injective resolution of $\mathcal{F}$ in $\Sh(X)$.
:::

Independence of the choice of $\mathcal{I}^\bullet$ and similar properties all follow from standard arguments in homological algebra.

When we introduced the global section space $\Gamma(X, \mathcal{L})$, we mentioned that $H^0(X, \mathcal{L})$ is another common notation for it. The definition above justifies this notation.

The following proposition is also standard and follows directly from homological algebra. ([\[Homological Algebra\] §Derived Functors](/en/math/homological_algebra/derived_functors){: data-lid="v0qc5" })

::: Proposition 2
For a short exact sequence of sheaves

$$0 \rightarrow \mathcal{F}' \rightarrow \mathcal{F} \rightarrow \mathcal{F}'' \rightarrow 0$$

there exists a long exact sequence

$$0 \rightarrow H^0(X, \mathcal{F}') \rightarrow H^0(X, \mathcal{F}) \rightarrow H^0(X, \mathcal{F}'') \xrightarrow{\delta} H^1(X, \mathcal{F}') \rightarrow \cdots$$

Here $\delta$ is the *connecting homomorphism*.
:::

## Čech Cohomology

[Definition 1](#def1){: data-lid="tmrot" } is a rigorous definition of sheaf cohomology, but it is generally very difficult to construct an injective resolution explicitly. In actual computations we therefore use the Čech approach, which defines cohomology from a different perspective.

Intuitively, Čech cohomology $\check{H}^i(X, \mathcal{F})$ is a tool that measures the failure of gluing local information. That is, $\check{H}^0(X, \mathcal{F})$ is precisely the global section space, and $\check{H}^1(X, \mathcal{F})$ tells us how badly the process of gluing local sections into a global section can fail. To define this rigorously, we begin with the following.

::: Definition 3
Let $\mathcal{U} = \{U_i\}_{i \in I}$ be an open cover of a topological space $X$ and $\mathcal{F}$ a sheaf on $X$, and fix an arbitrary total order $<$ on $I$. The *Čech complex* $\check{C}^\bullet(\mathcal{U}, \mathcal{F})$ of this data is defined by

$$\check{C}^p(\mathcal{U}, \mathcal{F}) = \prod_{i_0 < \cdots < i_p} \mathcal{F}(U_{i_0} \cap \cdots \cap U_{i_p})$$

The *coboundary map* $d: \check{C}^p \rightarrow \check{C}^{p+1}$ is given by the formula

$$(\dd{\alpha})_{i_0 \cdots i_{p+1}} = \sum_{k=0}^{p+1} (-1)^k \alpha_{i_0 \cdots \hat{i_k} \cdots i_{p+1}}\vert_{U_{i_0}\cap \cdots \cap U_{i_{p+1}}}$$

where $\hat{i_k}$ means that the index $i_k$ is omitted.
:::

For this to be well-defined, that is, for $\check{C}^\bullet(\mathcal{U}, \mathcal{F})$ to be a complex, the coboundary map must deserve its name: we need $d^2=0$. This can be checked directly by expanding the formula above and comparing signs. Hence $\check{C}^\bullet(\mathcal{U}, \mathcal{F})$ is a cochain complex, and we can make the following definition.

::: Definition 4
The *Čech cohomology* $\check{H}^p(\mathcal{U}, \mathcal{F})$ of the above data is defined to be the cohomology of the Čech complex:

$$\check{H}^p(\mathcal{U}, \mathcal{F}) = H^p(\check{C}^\bullet(\mathcal{U}, \mathcal{F}))$$
:::

We said earlier that Čech cohomology measures the failure of gluing. This is encoded in the coboundary map, whose intuitive meaning we now examine in the low degrees $p = 0, 1$.

::: Example 5 ($p = 0$)
By the definition of the Čech complex, $\check{C}^0(\mathcal{U}, \mathcal{F}) = \prod_i \mathcal{F}(U_i)$, and the coboundary map from $\check{C}^0$ to $\check{C}^1$ is

$$(\dd{s})_{ij} = s_j\vert_{U_i \cap U_j} - s_i\vert_{U_i \cap U_j}$$

Therefore,

$$\check{H}^0(\mathcal{U}, \mathcal{F}) = \ker(d: \check{C}^0 \rightarrow \check{C}^1) = \left\{(s_i) \in \prod_i \mathcal{F}(U_i) \mid s_i\vert_{U_i \cap U_j} = s_j\vert_{U_i \cap U_j} \text{ for all } i, j\right\}$$

By the gluing condition of [\[Topology\] §Sheaves, ⁋Definition 1](/en/math/topology/sheaves#def1){: data-lid="zrxe8" }, such families of sections are exactly the sections over all of $X$, that is, the elements of $\Gamma(X, \mathcal{F})$. Thus $\check{H}^0(\mathcal{U}, \mathcal{F}) = H^0(X, \mathcal{F})$, independently of the choice of open cover.
:::

We will soon show that, in favorable situations, Čech cohomology and sheaf cohomology always agree in this way. For now, let us see how Čech cohomology measures the failure of gluing in the case $p=1$.

::: Example 6 ($p = 1$)
A 1-cochain is a collection of sections $s_{ij} \in \mathcal{F}(U_i \cap U_j)$, one over each $U_i \cap U_j$, and a 1-cocycle is one satisfying the cocycle condition

$$s_{ij} + s_{jk} = s_{ik} \qquad\text{on}\quad U_i \cap U_j \cap U_k$$

A 1-coboundary is one induced by a 0-cochain $(t_i)$, that is, one of the form $s_{ij} = t_j\vert_{U_i \cap U_j} - t_i\vert_{U_i \cap U_j}$.

Thus a nontrivial element of $\check{H}^1(\mathcal{U}, \mathcal{F})$ reflects the discrepancy that appears when we try to glue the three pieces of data $s_{ij}, s_{jk}, s_{ik}$ together, and this can be regarded as the failure of gluing mentioned above.
:::

So far, we have defined the Čech cohomology $\check{H}^p(\mathcal{U}, \mathcal{F})$ for a single open cover $\mathcal{U}$. In general, however, different open covers can give different Čech cohomologies. For example, for the cover consisting of the single open set $U_0 = X$, all intersections are $X$, so $\check{H}^p$ is nonzero only at $p = 0$. Finer covers capture more topological information, so we need to understand how open covers are related and combine the information from all of them. To this end, we order *all* open covers by refinement. Given a refinement $\mathcal{V} = \{V_j\}_{j \in J} \preceq \mathcal{U} = \{U_i\}_{i \in I}$, choose a function $\lambda: J \rightarrow I$ such that $V_j \subseteq U_{\lambda(j)}$ for each $j$. This yields a map $\lambda^\ast: \check{C}^p(\mathcal{U}, \mathcal{F}) \rightarrow \check{C}^p(\mathcal{V}, \mathcal{F})$ at the cochain level, defined by

$$(\lambda^\ast\alpha)_{j_0 \cdots j_p} = \alpha_{\lambda(j_0) \cdots \lambda(j_p)}\vert_{V_{j_0} \cap \cdots \cap V_{j_p}}$$

This map depends on the choice of $\lambda$, but for another $\mu: J \rightarrow I$ satisfying the same condition,

$$h(\alpha)_{j_0 \cdots j_{p-1}} = \sum_{k=0}^{p-1} (-1)^k \alpha_{\lambda(j_0) \cdots \lambda(j_k) \mu(j_k) \cdots \mu(j_{p-1})}\vert_{V_{j_0} \cap \cdots \cap V_{j_{p-1}}}$$

gives a chain homotopy between $\lambda^\ast$ and $\mu^\ast$, so at the cohomology level we get a single map $\check{H}^p(\mathcal{U}, \mathcal{F}) \rightarrow \check{H}^p(\mathcal{V}, \mathcal{F})$ that does not depend on the choice. For the same reason, these maps are compatible with composition of refinements, so the groups $\check{H}^p(\mathcal{U}, \mathcal{F})$ form a direct system indexed by all open covers. This leads to the following definition.

::: Definition 7
We define the *Čech cohomology* of $X$ to be the direct limit over all open covers:

$$\check{H}^p(X, \mathcal{F}) = \varinjlim_{\mathcal{U}} \check{H}^p(\mathcal{U}, \mathcal{F})$$
:::

Put more simply, we take finer and finer open covers, collect all the cohomology data added along the way, and define the result to be $\check{H}(X, \mathcal{F})$.

In general, $\check{H}^p(X, \mathcal{F})$ of [Definition 7](#def7){: data-lid="n8o30" } and $H^p(X, \mathcal{F})$ of [Definition 1](#def1){: data-lid="9mwzo" } are not guaranteed to be isomorphic, but fortunately the two coincide for most sheaves that arise in algebraic geometry. Showing this requires some technical preparation.

::: Definition 8
For a sheaf $\mathcal{F}$ on a variety $X$, we define the following.

1. The sheaf $\mathcal{F}$ is *acyclic* if $H^i(X, \mathcal{F}) = 0$ for all $i > 0$.
2. An injective object $\mathcal{F}$ of $\Sh(X)$ is called an *injective sheaf*.
3. If the restriction map $\mathcal{F}(U) \rightarrow \mathcal{F}(V)$ is surjective for all open sets $V\subseteq U$, then $\mathcal{F}$ is called a *flasque sheaf*.
:::

At the cohomology level, the condition we want is of course the first one. We begin by examining how these notions are related.

::: Lemma 9
An injective sheaf $\mathcal{F}$ is flasque.
:::

::: Proof
By definition, $\mathcal{F}$ being injective means that for any monomorphism $\mathcal{A} \hookrightarrow \mathcal{B}$, the map $\Hom_{\Sh(X)}(\mathcal{B}, \mathcal{F}) \rightarrow \Hom_{\Sh(X)}(\mathcal{A}, \mathcal{F})$ is surjective. ([\[Homological Algebra\] §Resolutions, ⁋Definition 1](/en/math/homological_algebra/resolutions#def1){: data-lid="z0js2" }) We now show that for any open sets $V \subseteq U \subseteq X$, the restriction $\mathcal{F}(U) \rightarrow \mathcal{F}(V)$ is surjective.

This map is a morphism of abelian groups, not of sheaves. Since the tools we have concern sheaf morphisms, we must recast the condition in those terms. To do this, consider the open embeddings

$$i^U: U \hookrightarrow X,\qquad i^V: V \hookrightarrow X$$

and the sheaves $i^U_!\mathbb{Z}_U, i^V_!\mathbb{Z}_V$ obtained from them by extension by zero. Here $\mathbb{Z}_U, \mathbb{Z}_V$ are the constant sheaves, and since $V \subseteq U$ by assumption, there is a natural monomorphism $i^V_!\mathbb{Z}_V \rightarrow i^U_!\mathbb{Z}_U$.

First, let us verify that $\Hom_{\Sh(X)}(i^U_!\mathbb{Z}_U, \mathcal{F}) \cong \mathcal{F}(U)$. Since extension by zero $i^U_!$ is left adjoint to restriction $\mathcal{G} \mapsto \mathcal{G}\vert_U$ ([\[Topology\] §Sheaves, ⁋Example 14](/en/math/topology/sheaves#ex14){: data-lid="bbfh1" }), we have

$$\Hom_{\Sh(X)}(i^U_!\mathbb{Z}_U, \mathcal{F}) \cong \Hom_{\Sh(U)}(\mathbb{Z}_U, \mathcal{F}\vert_U)$$

Now $\mathbb{Z}_U$ is the sheafification of the constant presheaf $\underline{\mathbb{Z}}$ assigning $\mathbb{Z}$ to each open set, and sheafification is left adjoint to the inclusion $\Sh(U) \rightarrow \PSh(U)$, so

$$\Hom_{\Sh(U)}(\mathbb{Z}_U, \mathcal{F}\vert_U) \cong \Hom_{\PSh(U)}(\underline{\mathbb{Z}}, \mathcal{F}\vert_U)$$

Since the restriction maps of $\underline{\mathbb{Z}}$ are all the identity on $\mathbb{Z}$, a presheaf morphism $\varphi: \underline{\mathbb{Z}} \rightarrow \mathcal{F}\vert_U$ must satisfy $\varphi_W(1) = \varphi_U(1)\vert_W$ for each $W \subseteq U$, and is thus completely determined by $\varphi_U(1) \in \mathcal{F}(U)$. Conversely, for any $s \in \mathcal{F}(U)$, the maps $n \mapsto n \cdot s\vert_W$ for $W \subseteq U$ define a presheaf morphism. Therefore

$$\Hom_{\Sh(U)}(\mathbb{Z}_U, \mathcal{F}\vert_U) \cong \mathcal{F}(U)$$

Similarly, $\Hom_{\Sh(X)}(i^V_!\mathbb{Z}_V, \mathcal{F}) \cong \mathcal{F}(V)$, and by naturality the map between them is exactly the restriction $\mathcal{F}(U)\rightarrow \mathcal{F}(V)$. Since $\mathcal{F}$ is injective by assumption, this map is surjective, which completes the proof.
:::

::: Lemma 10
A flasque sheaf $\mathcal{F}$ is Čech-acyclic for any open cover $\mathcal{U}$. That is, $\check{H}^p(\mathcal{U}, \mathcal{F}) = 0$ for all $p > 0$.
:::

::: Proof
We lift the Čech complex to the level of sheaves. Let $\mathcal{C}^p$ be the sheaf defined for each open set $V \subseteq X$ by

$$\mathcal{C}^p(V) = \prod_{i_0 < \cdots < i_p} \mathcal{F}(V \cap U_{i_0} \cap \cdots \cap U_{i_p})$$

By definition $\Gamma(X, \mathcal{C}^p) = \check{C}^p(\mathcal{U}, \mathcal{F})$, and the Čech coboundary map, defined by the same formula on each $V$, gives a sheaf morphism $\mathcal{C}^p \rightarrow \mathcal{C}^{p+1}$. Taking the collection of restrictions $\epsilon : \mathcal{F} \rightarrow \mathcal{C}^0$ as the augmentation, we obtain the complex

$$0 \rightarrow \mathcal{F} \xrightarrow{\epsilon} \mathcal{C}^0 \xrightarrow{d^0} \mathcal{C}^1 \xrightarrow{d^1} \cdots$$

We need to show that applying $\Gamma(X,-)$ to this complex yields something exact for $p>0$.

First, let us show that the complex itself is exact. Fix an index $i_0 \in I$ and consider only open sets $V \subseteq U_{i_0}$. We define a map $s^p : \mathcal{C}^p(V) \rightarrow \mathcal{C}^{p-1}(V)$ by setting, for each $t \in \mathcal{C}^p(V)$,

$$s^p(t)_{j_0 < \cdots < j_{p-1}} = t_{i_0 j_0 \cdots j_{p-1}}\tag{$\ast$}$$

The right-hand side is a section over $V \cap U_{i_0} \cap U_{j_0} \cap \cdots \cap U_{j_{p-1}}$. Since $V \subseteq U_{i_0}$, this set equals $V \cap U_{j_0} \cap \cdots \cap U_{j_{p-1}}$, which is where the left-hand side should live, so formula ($\ast$) involves no extension of sections. A direct computation shows that $s^p$ is a chain homotopy: the terms of $d^{p-1}s^p$ omitting $i_0$ and the terms of $s^{p+1}d^p$ inserting $i_0$ have opposite signs and cancel. Thus the sections over $V$ of the above complex form an exact complex, and since $\mathcal{U}$ covers $X$, every point has such a $V$ as a neighborhood, which gives exactness at every stalk. There is a slight technical issue, namely that the fixed index $i_0$ might appear among $j_0<\cdots< j_{p-1}$. To handle this, we replace the usual Čech complex by the *non-alternating* Čech complex, whose coordinates are indexed by arbitrary $p+1$ elements $i_0,\ldots, i_p\in I$. This is quasi-isomorphic to the original Čech complex, so the detour is justified.

Now we use the assumption that $\mathcal{F}$ is flasque. The restriction maps of each $\mathcal{C}^p$ are products of restriction maps of $\mathcal{F}$ and hence surjective, so $\mathcal{C}^p$ is also flasque. Thus $\mathcal{C}^\bullet$ is a flasque resolution of $\mathcal{F}$. Each of its terms is $\Gamma(X,-)$-acyclic by [Proposition 16](#prop16){: data-lid="s5x68" }, and [Proposition 17](#prop17){: data-lid="lyjc0" } gives

$$\check{H}^p(\mathcal{U}, \mathcal{F}) = H^p(\Gamma(X, \mathcal{C}^\bullet)) \cong H^p(X, \mathcal{F})$$

Again since $\mathcal{F}$ is flasque, the right-hand side vanishes for $p>0$ by [Proposition 16](#prop16){: data-lid="x20ht" }. The proofs of the two propositions used here do not depend on this lemma.
:::

::: Theorem 11 (Leray)
Let $\mathcal{F}$ be a sheaf on a topological space $X$ and $\mathcal{U} = \{U_i\}$ an open cover. If $\mathcal{F}$ is acyclic on every finite intersection

$$U_{i_0 \cdots i_p}=U_{i_0}\cap \cdots\cap U_{i_p}$$

then there exists an isomorphism

$$\check{H}^p(\mathcal{U}, \mathcal{F}) \rightarrow H^p(X, \mathcal{F})$$
:::

::: Proof
Fix an injective resolution $0 \rightarrow \mathcal{F} \rightarrow \mathcal{I}^0 \rightarrow \mathcal{I}^1 \rightarrow \cdots$ of the sheaf $\mathcal{F}$, and form the double complex

$$K^{p,q} = \check{C}^p(\mathcal{U}, \mathcal{I}^q)$$

Its horizontal differential $d_h$ is the Čech differential, and its vertical differential $d_v$ comes from the injective resolution. As we saw in [\[Homological Algebra\] §Spectral Sequences, ⁋Example 11](/en/math/homological_algebra/spectral_sequences#ex11){: data-lid="70p2x" }, the two filtrations

$$F_v^p\Tot(K)^\bullet,\qquad F_h^p\Tot(K)^\bullet$$

on the total complex $\Tot(K)^\bullet$ of this double complex converge to the same filtered homology $H^\bullet(\Tot(K))$.

We consider the spectral sequences given by these two filtered complexes. For the vertical filtration, the $E_1$ page is $E_1^{p,q} = H^q(K^{p,\bullet})$, where $K^{p,\bullet} = \check{C}^p(\mathcal{U}, \mathcal{I}^\bullet)$. In each component, this amounts to restricting the injective resolution to the intersection $U_{i_0 \cdots i_p}$ and then taking cohomology, which gives the $q$th sheaf cohomology of $\mathcal{F}$ on $U_{i_0\cdots i_p}$. Since $\mathcal{F}$ is acyclic there by assumption, $E_1^{p,q}=0$ for all $q>0$. Also, by definition, $E_1^{p,0}=\check{C}^p(\mathcal{U}, \mathcal{F})$. The $E_2$ page is the cohomology of $E_1^{p,0}$ with respect to the horizontal differential $d_h$, so

$$E_2^{p,q}=\begin{cases}\check{H}^p(\mathcal{U}, \mathcal{F})&\text{$q=0$}\\0&\text{otherwise}\end{cases}$$

and $E_2^{p,q}=E_\infty^{p,q}$.

For the horizontal filtration, the $E_1$ page is $E_1^{p,q} = \check{H}^p(\mathcal{U}, \mathcal{I}^q)$. We showed in [Lemma 9](#lem9){: data-lid="4c0dj" } and [Lemma 10](#lem10){: data-lid="xgmwo" } that injective sheaves are Čech-acyclic, so $E_1^{p,q} = 0$ for $p > 0$. In the remaining column $p=0$, the cohomology with respect to the vertical differential is sheaf cohomology, so

$$E_2^{p,q}=\begin{cases}H^q(X, \mathcal{F})&\text{$p=0$}\\0&\text{otherwise}\end{cases}$$

and $E_2^{p,q}=E_\infty^{p,q}$. Since the two spectral sequences converge to the same $H^\bullet(\Tot(K))$, we conclude that

$$\check{H}^n(\mathcal{U}, \mathcal{F}) \cong H^n(X, \mathcal{F})$$
:::

The only remaining obstacle to our intuition is how demanding this acyclicity condition is. Fortunately, it is less restrictive than one might think.

::: Proposition 12
For a quasi-coherent sheaf $\mathcal{F} = \widetilde{M}$ on an affine variety $X$, we have $H^i(X, \mathcal{F}) = 0$ for all $i > 0$.
:::

To prove this, let $A$ be the coordinate ring of $X$. An injective resolution $I^\bullet$ of $M$ in the category $\lMod{A}$ gives a resolution $\widetilde{I^\bullet}$ by sheaves on $X$. Since $A$ is a finitely generated $\mathbb{K}$-algebra, it is Noetherian, and the sheaf associated to an injective module over a Noetherian ring is always flasque. By [Proposition 16](#prop16){: data-lid="swaxp" } and [Proposition 17](#prop17){: data-lid="kpqv8" } below, this flasque resolution therefore computes $H^i(X, \mathcal{F})$. The proofs of the two propositions cited here do not use this proposition.

Now let $\mathcal{F}$ be a quasi-coherent sheaf on an arbitrary variety $X$, and let $\mathcal{U}$ be an affine open cover of $X$. For these data to satisfy the hypotheses of [Theorem 11](#thm11){: data-lid="j8xt7" }, every finite intersection of members of $\mathcal{U}$ must again be affine. This condition can be shown to hold if the diagonal

$$\Delta_X\hookrightarrow X\times X$$

is a *closed* embedding into $X\times X$, in which case we call $X$ a *separated* variety. As the definition suggests, this is the analogue of the Hausdorff condition for the Zariski topology, and it is just as reasonable. Moreover, if we take varieties to be quasi-projective varieties, as in our present definition, the condition is automatically satisfied. In our present language, then, this argument says that Čech cohomology and sheaf cohomology agree for quasi-coherent sheaves on an arbitrary variety. It also shows that, once we choose an open cover $\mathcal{U}$ satisfying the hypotheses of [Theorem 11](#thm11){: data-lid="1gqve" }, it suffices to compute the Čech cohomology for that cover, with no need to compute the direct limit.

## Godement Resolution

In [Definition 1](#def1){: data-lid="6im7c" } we defined sheaf cohomology via injective resolutions. Since injective resolutions are generally difficult to compute directly, we then looked at one way around this, namely the isomorphism between Čech cohomology and sheaf cohomology given by [Theorem 11](#thm11){: data-lid="czunm" }.

The Godement resolution, the subject of this section, addresses the same problem: computing sheaf cohomology is in general very complicated, so [Definition 1](#def1){: data-lid="g68m8" }, though conceptually clean, is not very practical. We now define a concrete resolution. It is not injective, but it is flasque, and this is sufficient for our purposes.

::: Definition 13
For a sheaf $\mathcal{F}$ on a topological space $X$, the *Godement sheaf* $C^0(\mathcal{F})$ is defined for each open set $U \subseteq X$ by

$$C^0(\mathcal{F})(U) = \prod_{x \in U} \mathcal{F}_x$$

where $\mathcal{F}_x$ is the stalk of $\mathcal{F}$ at $x$.
:::

The identity $\mathcal{F}_x\rightarrow \mathcal{F}_x$ on the stalk at each $x\in X$ then gives a well-defined canonical morphism $\mathcal{F}\rightarrow C^0(\mathcal{F})$. That $C^0(\mathcal{F})$ is a sheaf is almost immediate.

Intuitively, $C^0(\mathcal{F})$ can be thought of as the collection of functions that choose an element of $\mathcal{F}_x$ at each point $x\in X$, with no constraints whatsoever. For this reason it is sometimes called the *sheaf of discontinuous sections*. The following is a basic property of this sheaf.

::: Proposition 14
The Godement sheaf $C^0(\mathcal{F})$ is a flasque sheaf. Moreover, $\mathcal{F} \mapsto C^0(\mathcal{F})$ is an exact functor.
:::

::: Proof
We first show that $C^0(\mathcal{F})$ is flasque. For open sets $V \subseteq U$, the restriction map $C^0(\mathcal{F})(U) = \prod_{x \in U} \mathcal{F}_x \rightarrow \prod_{x \in V} \mathcal{F}_x = C^0(\mathcal{F})(V)$ is a projection, hence surjective. Therefore $C^0(\mathcal{F})$ is flasque.

Exactness is obvious because the stalk functor $\mathcal{F} \mapsto \mathcal{F}_x$ is exact and $C^0(\mathcal{F})$ is merely a product of stalks.
:::

Now consider the cokernel exact sequence induced by the canonical map $0\rightarrow\mathcal{F}\rightarrow C^0(\mathcal{F})$:

$$0\rightarrow \mathcal{F}\rightarrow C^0(\mathcal{F})\rightarrow \mathcal{Q}^1\rightarrow 0$$

Intuitively, $\mathcal{Q}^1$ collects the purely discontinuous parts, and repeating this construction captures finer and finer information about discontinuity. Applying $C^0$ to the sheaf $\mathcal{Q}^1$, we obtain another cokernel exact sequence

$$0 \rightarrow \mathcal{Q}^1\rightarrow C^0(\mathcal{Q}^1)\rightarrow\mathcal{Q}^2\rightarrow 0$$

and by splicing we obtain the complex

$$0 \rightarrow C^0(\mathcal{F}) \rightarrow C^0(\mathcal{Q}^1) \rightarrow C^0 (\mathcal{Q}^2)\rightarrow \cdots$$

We call this complex the *Godement resolution* of $\mathcal{F}$, and denote its terms by

$$0 \rightarrow \mathcal{F} \rightarrow \mathcal{G}^0(\mathcal{F}) \rightarrow \mathcal{G}^1(\mathcal{F}) \rightarrow \cdots$$

The following then holds by [Proposition 14](#prop14){: data-lid="lm8wi" }.

::: Proposition 15
The Godement resolution $\mathcal{G}^\bullet(\mathcal{F})$ is a flasque resolution of $\mathcal{F}$.
:::

The key advantage of this construction is that it involves no choices, so it is in some sense canonical. This is also visible in the functoriality of the Godement resolution. In general, to show that sheaf cohomology is functorial, one argues that a sheaf morphism at the $0$-th stage of an augmented complex induces sheaf morphisms at the stages $i>0$, giving a chain map, and that any two such chain maps agree up to chain homotopy equivalence and hence induce the same map on cohomology. ([\[Homological Algebra\] §Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="mm0qw" }) For the Godement resolution, by contrast, the maps are induced purely at the chain level, without passing to any kind of equivalence. Nevertheless, the Godement resolution captures exactly the information of sheaf cohomology.

To show this, we prove more generally that flasque resolutions compute the same sheaf cohomology as injective resolutions. We begin with the following.

::: Proposition 16
A flasque sheaf $\mathcal{F}$ is $\Gamma(X, -)$-acyclic. That is, $H^i(X, \mathcal{F}) = 0$ for all $i > 0$.
:::

::: Proof
We proceed by induction on $i$, starting with the case $i=1$. Embed $\mathcal{F}$ into an injective sheaf $\mathcal{I}$ and consider the cokernel exact sequence

$$0 \rightarrow \mathcal{F}\rightarrow\mathcal{I}\rightarrow\mathcal{Q}\rightarrow0$$

We claim that the map $\mathcal{I}(V)\rightarrow \mathcal{Q}(V)$ is surjective for any open set $V$, and that $\mathcal{Q}$ is consequently also flasque. Granting the first claim, the second follows from a diagram chase in the following commutative diagram for any open sets $V\subseteq U$:

{% diagram Math/Algebraic_Varieties/Sheaf_Cohomology-1.svg width="23.18em" alt="Commutative diagram" %}

Here $\mathcal{F}$ is flasque by hypothesis, and $\mathcal{I}$ is injective, hence flasque. Given any $s\in \mathcal{Q}(V)$, the claimed surjectivity lets us lift $s$ to $t\in \mathcal{I}(V)$. Since $\mathcal{I}$ is flasque, we can extend $t$ to $\overline{t}\in\mathcal{I}(U)$, and we define $\overline{s}\in \mathcal{Q}(U)$ to be the image of $\overline{t}$ in $\mathcal{Q}$. Since $\overline{t}$ extends $t$, we have $\overline{t}\vert_V=t$, so $\overline{s}\vert_V$ is the image of $t$ in $\mathcal{Q}(V)$, namely $s$. Thus $\overline{s}$ restricts precisely to $s\in \mathcal{Q}(V)$, which shows that $\mathcal{Q}$ is flasque.

Applying $\Gamma(X, -)$, we obtain the long exact sequence

$$0 \rightarrow \Gamma(X, \mathcal{F}) \rightarrow \Gamma(X, \mathcal{I}) \rightarrow \Gamma(X, \mathcal{Q}) \xrightarrow{\delta} H^1(X, \mathcal{F}) \rightarrow H^1(X, \mathcal{I}) = 0$$

where $H^1(X, \mathcal{I}) = 0$ because $\mathcal{I}$ is injective. Therefore

$$H^1(X, \mathcal{F}) \cong \coker(\Gamma(X, \mathcal{I}) \rightarrow \Gamma(X, \mathcal{Q}))$$

and to show that this is $0$, we must show that $\Gamma(X, \mathcal{I})\rightarrow \Gamma(X, \mathcal{Q})$ is surjective. We show this for an arbitrary open set. Let $U\subseteq X$ be open and let $s\in \mathcal{Q}(U)$. Consider the collection $P$ of pairs $(V, t)$, where $V$ is an open subset of $U$ and $t\in \mathcal{I}(V)$ maps to $s\vert_V$ in $\mathcal{Q}(V)$. Then $P$ is a partially ordered set if we let $(V, t)\leq (V', t')$ mean that $V\subseteq V'$ and $t'\vert_V=t$. Since $\mathcal{I}\rightarrow \mathcal{Q}$ is surjective at the stalk level, $s$ has a lift on a suitable neighborhood of each point, so $P$ is nonempty. Given a chain in $P$, the sections $t$ of its members agree on overlaps, so gluing them by the gluing axiom of $\mathcal{I}$ yields an upper bound of the chain. By Zorn's lemma, $P$ therefore has a maximal element $(V, t)$.

It now suffices to show that $V=U$. Suppose there exists $x\in U\setminus V$. We can choose a suitable neighborhood $W\subseteq U$ of $x$ and an element $t'\in \mathcal{I}(W)$ that maps to $s\vert_W$. Then $t\vert_{V\cap W}-t'\vert_{V\cap W}$ maps to $0$ in $\mathcal{Q}(V\cap W)$, so it comes from some $f\in \mathcal{F}(V\cap W)$, and since $\mathcal{F}$ is flasque, we can extend $f$ to $\widetilde{f}\in \mathcal{F}(W)$. If we replace $t'$ with $t'+\widetilde{f}$, it still maps to $s\vert_W$ and now agrees with $t$ on $V\cap W$, so gluing the two yields a lift of $s$ on $V\cup W$. This contradicts the maximality of $(V, t)$, so $V=U$. In particular, the case $U=X$ is the surjectivity of $\Gamma(X, \mathcal{I})\rightarrow \Gamma(X, \mathcal{Q})$ that we needed, and we also obtain the flasqueness of $\mathcal{Q}$ that was deferred above.

Finally, let $i\geq 2$. The terms $H^{i-1}(X, \mathcal{I})$ and $H^i(X, \mathcal{I})$ on either side in the long exact sequence vanish by the injectivity of $\mathcal{I}$, so

$$H^i(X, \mathcal{F})\cong H^{i-1}(X, \mathcal{Q})$$

and since $\mathcal{Q}$ is flasque, the result follows by induction.
:::

In particular, each term $\mathcal{G}^p(\mathcal{F})$ of the Godement resolution is flasque and hence $\Gamma(X, -)$-acyclic by [Proposition 16](#prop16){: data-lid="8104t" }. That is, $H^i(X, \mathcal{G}^p(\mathcal{F})) = 0$ for all $i > 0$. To reach the conclusion, we now need the following result.

::: Proposition 17 (Acyclic Resolution)
Given a $\Gamma(X, -)$-acyclic resolution $0 \rightarrow \mathcal{F} \rightarrow \mathcal{A}^0 \rightarrow \mathcal{A}^1 \rightarrow \cdots$, we have

$$H^q(\Gamma(X, \mathcal{A}^\bullet)) \cong H^q(X, \mathcal{F})$$

for all $q \geq 0$.
:::

::: Proof
Fix an injective resolution $0 \rightarrow \mathcal{F} \rightarrow \mathcal{I}^\bullet$ of $\mathcal{F}$. By [\[Homological Algebra\] §Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="p7hq1" }, there exists a chain map $f\colon \mathcal{A}^\bullet \rightarrow \mathcal{I}^\bullet$ from the acyclic resolution to the injective resolution. Consider the *mapping cone* $C(f)^\bullet$ of $f$. In each degree,

$$C(f)^n = \mathcal{A}^{n+1} \oplus \mathcal{I}^n$$

and since $\mathcal{I}^n$ is injective, it is flasque by [Lemma 9](#lem9){: data-lid="bwpel" }, hence in particular $\Gamma(X, -)$-acyclic. In the canonical short exact sequence

$$0 \rightarrow \mathcal{I}^n \rightarrow C(f)^n \rightarrow \mathcal{A}^{n+1} \rightarrow 0$$

both outer terms are therefore $\Gamma(X, -)$-acyclic, and the long exact sequence shows that $C(f)^n$ is also $\Gamma(X, -)$-acyclic.

Meanwhile, since $f$ is a quasi-isomorphism, $C(f)^\bullet$ is an exact complex. ([\[Homological Algebra\] §Long Exact Sequences, ⁋Corollary 9](/en/math/homological_algebra/long_exact_sequence#cor9){: data-lid="9h6b9" }) As we have just seen, $C(f)^\bullet$ is also $\Gamma(X,-)$-acyclic, so applying $\Gamma(X,-)$ yields an exact complex $\Gamma(X, C(f)^\bullet)$. By [\[Homological Algebra\] §Long Exact Sequences, ⁋Corollary 9](/en/math/homological_algebra/long_exact_sequence#cor9){: data-lid="glpcn" } again, this means that the chain map

$$\Gamma(X, f)\colon \Gamma(X, \mathcal{A}^\bullet) \rightarrow \Gamma(X, \mathcal{I}^\bullet)$$

is a quasi-isomorphism, and we obtain

$$H^q(\Gamma(X, \mathcal{A}^\bullet)) \cong H^q(\Gamma(X, \mathcal{I}^\bullet)) = H^q(X, \mathcal{F})$$
:::

[Proposition 17](#prop17){: data-lid="zqd90" }, together with [Proposition 16](#prop16){: data-lid="pq5eq" }, guarantees that the Godement resolution is indeed sufficient for computing sheaf cohomology. That is, taking global sections of the flasque resolution $\mathcal{G}^\bullet(\mathcal{F})$ yields the complex $\Gamma(X, \mathcal{G}^\bullet(\mathcal{F}))$, whose cohomology agrees with $H^\bullet(X, \mathcal{F})$.

## Spectral Sequence

One of the most powerful applications of sheaf cohomology is the computation of cohomology via spectral sequences. We conclude this post with concrete computations of this kind. The results below hold in a general topological setting, but we have placed them in this category because we mainly have in mind applications to varieties and quasi-coherent sheaves.

Fix a continuous map $f : X \rightarrow Y$ and a sheaf $\mathcal{F}$. By [\[Topology\] §Sheaves, ⁋Lemma 11](/en/math/topology/sheaves#lem11){: data-lid="5r71v" } and [\[Category Theory\] §Adjoint Functors, ⁋Theorem 9](/en/math/category_theory/adjoints#thm9){: data-lid="7bq5d" }, the direct image functor $f_\ast: \Sh(X)\rightarrow \Sh(Y)$ is left exact. Hence, just as in [\[Homological Algebra\] §Derived Functors](/en/math/homological_algebra/derived_functors){: data-lid="vr02n" }, we can define the right derived functors of $f_\ast$ by

$$R^q f_\ast \mathcal{F} := H^q(f_\ast \mathcal{I}^\bullet)$$

where $\mathcal{I}^\bullet$ is an injective resolution of $\mathcal{F}$. By definition, $R^0 f_\ast \mathcal{F}=f_\ast \mathcal{F}$ when $q=0$. If $\mathcal{F}$ is injective, then $\mathcal{F}$ is its own injective resolution, so $R^qf_\ast \mathcal{F}=0$ for all $q>0$.

Now consider the Godement resolution $\mathcal{G}^\bullet(\mathcal{F})$ of $\mathcal{F}$. Intuitively, we want to choose an injective resolution of each $\mathcal{G}^p(\mathcal{F})$, and then use [\[Homological Algebra\] §Resolutions, ⁋Theorem 6](/en/math/homological_algebra/resolutions#thm6){: data-lid="9d7bm" } to define the horizontal differential from the differential $\mathcal{G}^p(\mathcal{F})\rightarrow \mathcal{G}^{p+1}(\mathcal{F})$ of the Godement resolution.

::: Definition 18 (Cartan-Eilenberg Resolution)
In an abelian category, a *Cartan-Eilenberg resolution* of a cochain complex $K^\bullet$ consists of a double complex $I^{p,q}$ and an augmentation $K^\bullet \rightarrow I^{\bullet,0}$ satisfying the following conditions.

1. Each column $I^{p,\bullet}$ is an injective resolution of $K^p$.
2. The cohomology $H^p(I^{\bullet,q})$ of each row forms an injective resolution of $H^p(K^\bullet)$. That is, the chain complex

    $$0 \rightarrow H^p(K^\bullet) \rightarrow H^p(I^{\bullet,0}) \rightarrow H^p(I^{\bullet,1}) \rightarrow \cdots$$

    is an injective resolution of $H^p(K^\bullet)$.
3. Likewise, for each $p$, the objects $B^p(I^{\bullet,q})$ and $Z^p(I^{\bullet,q})$, arranged along $q$, form injective resolutions of $B^p(K^\bullet)$ and $Z^p(K^\bullet)$, respectively.
:::

The point of this definition is that the intuition described above is not enough by itself to produce a Cartan-Eilenberg resolution. In particular, the requirement that the cohomology of each row form a horizontal resolution of $H^p(K^\bullet)$ is a key element in the proof of existence. We do not prove the existence of Cartan-Eilenberg resolutions here, but it can essentially be obtained by repeatedly applying [\[Homological Algebra\] §Resolutions, ⁋Lemma 7](/en/math/homological_algebra/resolutions#lem7){: data-lid="bk3u3" }.

The third condition ensures that the left-hand terms $Z^p(I^{\bullet,q})$ and $B^p(I^{\bullet,q})$ of the two short exact sequences

$$0\rightarrow Z^p(I^{\bullet,q})\rightarrow I^{p,q}\rightarrow B^{p+1}(I^{\bullet,q})\rightarrow 0$$

$$0\rightarrow B^p(I^{\bullet,q})\rightarrow Z^p(I^{\bullet,q})\rightarrow H^p(I^{\bullet,q})\rightarrow 0$$

for each row are injective. Both sequences therefore split, and each row decomposes into a direct sum of injective objects. This is what will allow a left exact functor to commute with row-wise cohomology below.

Now fix a Cartan-Eilenberg resolution $\mathcal{I}^{p,q}$ of the complex $f_\ast\mathcal{G}^\bullet(\mathcal{F})$. By definition, each column $\mathcal{I}^{p,\bullet}$ is an injective resolution of $f_\ast\mathcal{G}^p(\mathcal{F})$, and the horizontal cohomology $H^p(\mathcal{I}^{\bullet,q})$ of the rows forms an injective resolution of $H^p(f_\ast\mathcal{G}^\bullet(\mathcal{F})) = R^p f_\ast\mathcal{F}$.

Since the associated spectral sequence lies in the first quadrant, it converges to the cohomology of the total complex $\Tot(\mathcal{I})^\bullet$. To compute it concretely, we first filter by $p$, the Godement direction. The $E_1$ page can then be written as

$$\mathcal{H}^{p,q} := H^p(\mathcal{I}^{\bullet, q})$$

Here the vertical differential is the morphism $\mathcal{H}^{p,q}\rightarrow \mathcal{H}^{p,q+1}$ that the differential of the injective resolution induces on cohomology, and the $E_2$ page is the cohomology sheaf of this vertical complex:

$$E_2^{p,q} = H^q(\mathcal{H}^{p,\bullet})$$

Since $\mathcal{I}^{\bullet,\bullet}$ is a Cartan-Eilenberg resolution, each $\mathcal{H}^{p,\bullet}$ is an injective resolution of $R^p f_\ast \mathcal{F}$.

Next, consider the spectral sequence arising from the filtration in the $q$ direction. Its $E_1$ page is

$$E_1^{p,q} = H^q(\mathcal{I}^{p,\bullet})$$

For each $p$, $\mathcal{I}^{p,\bullet}$ is an injective resolution of $f_\ast \mathcal{G}^p(\mathcal{F})$, so the exactness of injective resolutions gives

$$E_1^{p,q} = \begin{cases} f_\ast \mathcal{G}^p(\mathcal{F}) & \text{if $q = 0$} \\ 0 & \text{if $q > 0$} \end{cases}$$

The $d_1$-differential is the morphism from $E_1^{p,0} = f_\ast \mathcal{G}^p(\mathcal{F})$ to $E_1^{p+1,0} = f_\ast \mathcal{G}^{p+1}(\mathcal{F})$ corresponding to the differential $f_\ast \mathcal{G}^p(\mathcal{F}) \rightarrow f_\ast \mathcal{G}^{p+1}(\mathcal{F})$ of the Godement resolution. That is, the $E_2$ page is the cohomology sheaf of the complex

$$0 \rightarrow f_\ast \mathcal{G}^0(\mathcal{F}) \rightarrow f_\ast \mathcal{G}^1(\mathcal{F}) \rightarrow \cdots$$

which, by the definition of $R^q f_\ast$, is

$$E_2^{p,q} = \begin{cases} R^p f_\ast \mathcal{F} & \text{if $q = 0$} \\ 0 & \text{if $q > 0$} \end{cases}$$

Therefore the cohomology of the total complex of $\mathcal{I}^{\bullet,\bullet}$ must converge to $R^n f_\ast \mathcal{F}$.

Now let us apply the global section functor $\Gamma(Y,-)$ and go through the discussion above once more. That is, we consider the double complex

$$\mathcal{J}^{p,q}=\Gamma(Y, \mathcal{I}^{p,q})$$

and its total complex $\Tot(\mathcal{J})^\bullet$. By the same computation as above, the $E_1$ page of the filtration in the $p$ direction is

$$E_1^{p,q}=H^p(\mathcal{J}^{\bullet, q})=\Gamma(Y, \mathcal{H}^{p,q})$$

The second equality holds because each row splits into injective objects by the third condition of [Definition 18](#def18){: data-lid="kfhav" }, so that $\Gamma(Y,-)$ commutes with row-wise cohomology. Moreover, since $\mathcal{H}^{p,q}$ is an injective resolution of $R^pf_\ast \mathcal{F}$, its cohomology is $H^q(Y, R^p f_\ast \mathcal{F})$.

For the filtration in the $q$ direction, on the other hand, the $E_1$ page is

$$E_1^{p,q}=H^q(\Gamma(Y, \mathcal{I}^{p,\bullet}))$$

By the definition of a Cartan-Eilenberg resolution, each $\mathcal{I}^{p,\bullet}$ is an injective resolution of $f_\ast \mathcal{G}^p(\mathcal{F})$, so $E_1^{p,q}=H^q(Y, f_\ast \mathcal{G}^p(\mathcal{F}))$. Since $\mathcal{G}^p(\mathcal{F})$ is flasque and $f_\ast$ preserves flasqueness, $f_\ast \mathcal{G}^p(\mathcal{F})$ is also flasque. Hence the terms with $q>0$ vanish by [Proposition 16](#prop16){: data-lid="zqwu3" }, and what remains is

$$E_1^{p,0}=\Gamma(Y, f_\ast \mathcal{G}^p (\mathcal{F}))=\Gamma(X, \mathcal{G}^p(\mathcal{F}))$$

with the Godement differential. Therefore the $E_2$ page is

$$E_2^{n,0}=H^n(\Gamma(X, \mathcal{G}^\bullet(\mathcal{F})))=H^n(X, \mathcal{F})$$

The $E_2$ page obtained earlier from the filtration in the $p$ direction was $E_2^{p,q}=H^q(Y, R^p f_\ast \mathcal{F})$. In what follows, we interchange the names of the two indices to match standard notation. The resulting spectral sequence is called the *Leray spectral sequence*, and we have proved the following.

::: Proposition 19 (Leray Spectral Sequence)
For a continuous map $f : X \rightarrow Y$ and a sheaf $\mathcal{F}$, there exists a spectral sequence with $E_2$ page

$$E_2^{p,q} = H^p(Y, R^q f_\ast \mathcal{F}) \Rightarrow H^{p+q}(X, \mathcal{F}).$$
:::

Geometrically, the meaning of this is clearest when $f:X\rightarrow Y$ is a fibration. In this case, the spectral sequence says that to compute the cohomology of $X$, we first compute the cohomology of $Y$, record the cohomology of the fiber over each point in the higher sheaf $R^q f_\ast \mathcal{F}$, and then assemble these over $Y$.

In the lowest degrees, the Leray spectral sequence yields the following exact sequence.

::: Corollary 20 (Five-Term Exact Sequence)
For a continuous map $f : X \rightarrow Y$ and a sheaf $\mathcal{F}$, the Leray spectral sequence gives an exact sequence

$$0 \rightarrow H^1(Y, f_\ast \mathcal{F}) \rightarrow H^1(X, \mathcal{F}) \rightarrow H^0(Y, R^1 f_\ast \mathcal{F}) \overset{d_2}{\rightarrow} H^2(Y, f_\ast \mathcal{F}) \rightarrow H^2(X, \mathcal{F})$$
:::

::: Proof
Consider the terms with $p+q \leq 2$ on the $E_2$ page of the Leray spectral sequence $E_2^{p,q} = H^p(Y, R^q f_\ast \mathcal{F}) \Rightarrow H^{p+q}(X, \mathcal{F})$. By [\[Homological Algebra\] §Spectral Sequences, ⁋Definition 5](/en/math/homological_algebra/spectral_sequences#def5){: data-lid="bv2sl" }, we have

$$E_\infty^{p,q} \cong \gr^p H^{p+q} = F^p H^{p+q}/F^{p+1}H^{p+q}$$

In particular, since this is a first quadrant spectral sequence, we have $E_r^{p,q} = E_\infty^{p,q}$ for sufficiently large $r$. ([\[Homological Algebra\] §Spectral Sequences, ⁋Proposition 6](/en/math/homological_algebra/spectral_sequences#prop6){: data-lid="ezytt" })

There are only two terms with $p+q = 1$, namely $E_2^{1,0}$ and $E_2^{0,1}$. For degree reasons, all differentials entering or leaving $E_2^{1,0}$ are zero, so $E_2^{1,0} = E_\infty^{1,0}$. On the other hand, $d_2$ from $E_2^{0,1}$ to $E_2^{2,0}$ may be nontrivial, so $E_\infty^{0,1} = \ker(d_2: E_2^{0,1} \rightarrow E_2^{2,0})$. The filtration then gives an exact sequence

$$0 \rightarrow E_\infty^{1,0} \rightarrow H^1(X, \mathcal{F}) \rightarrow E_\infty^{0,1} \rightarrow 0$$

Since $E_\infty^{1,0} = E_2^{1,0}$ and $E_\infty^{0,1} = \ker(d_2) \hookrightarrow E_2^{0,1}$, we obtain the exact sequence

$$0 \rightarrow E_2^{1,0} \rightarrow H^1(X, \mathcal{F}) \rightarrow E_2^{0,1} \xrightarrow{d_2} E_2^{2,0}$$

To complete the proof, consider the terms $E_2^{2,0}$, $E_2^{1,1}$, $E_2^{0,2}$ with $p+q = 2$. For the same reason, $d_2 : E_2^{0,1} \rightarrow E_2^{2,0}$ is the only nontrivial differential, and on the $E_3$ page defined by this differential we have

$$E_3^{0,2} = \ker(d_2 : E_2^{0,2} \rightarrow E_2^{2,1}), \qquad E_3^{2,0} = \coker(d_2 : E_2^{0,1} \rightarrow E_2^{2,0})$$

Again for degree reasons, $E_3^{p,q} = E_\infty^{p,q}$, so

$$E_\infty^{2,0} = E_3^{2,0} = \coker(d_2 : E_2^{0,1} \rightarrow E_2^{2,0})$$

So far we have shown that there is an exact sequence

$$0 \rightarrow E_2^{1,0} \rightarrow H^1(X, \mathcal{F}) \rightarrow E_2^{0,1} \xrightarrow{d_2} E_2^{2,0}$$

and the computation above gives

$$E_\infty^{2,0} = E_3^{2,0} = \coker(d_2: E_2^{0,1} \rightarrow E_2^{2,0})$$

Including this via the filtration as $F^2 H^2 \hookrightarrow H^2(X, \mathcal{F})$, we see that

$$E_2^{0,1} \overset{d_2}{\rightarrow} E_2^{2,0} \rightarrow H^2(X, \mathcal{F})$$

is exact. Combining these gives the desired result.
:::

This exact sequence shows how the $d_2$-differential constrains the computation of cohomology, and in good cases it justifies the intuition that $H^i(X, \mathcal{F}) \cong H^i(Y, f_\ast \mathcal{F})$.

Finally, we can describe the relationship between Čech cohomology and derived functor cohomology via a spectral sequence.

::: Proposition 21 (Čech-to-Derived Functor Spectral Sequence)
For a sheaf $\mathcal{F}$ on a topological space $X$ and an open cover $\mathcal{U}$, there exists a spectral sequence

$$E_2^{p,q} = \check{H}^p(\mathcal{U}, \mathcal{H}^q(\mathcal{F})) \Rightarrow H^{p+q}(X, \mathcal{F})$$

where $\mathcal{H}^q(\mathcal{F})$ is the presheaf $U \mapsto H^q(U, \mathcal{F})$.
:::

::: Proof
Take the Godement resolution $\mathcal{G}^\bullet(\mathcal{F})$ of $\mathcal{F}$ and form the double complex $C^{p,q} = \check{C}^p(\mathcal{U}, \mathcal{G}^q(\mathcal{F}))$. By [\[Homological Algebra\] §Spectral Sequences, ⁋Example 11](/en/math/homological_algebra/spectral_sequences#ex11){: data-lid="259se" }, the two spectral sequences obtained from the two filtrations converge to the same total cohomology $H^{p+q}(X, \mathcal{F})$. Here the Godement sheaf $\mathcal{G}^q(\mathcal{F})$ is flasque and hence Čech-acyclic by [Lemma 10](#lem10){: data-lid="7ukmj" }, so the same vanishing as in the computation above applies.
:::

This spectral sequence lets us understand [Theorem 11](#thm11){: data-lid="07flk" } in a broader context. If $\mathcal{F}$ is acyclic on all finite intersections of members of $\mathcal{U}$, then $\check{C}^\bullet(\mathcal{U}, \mathcal{H}^q(\mathcal{F})) = 0$ for all $q > 0$. All terms with $q > 0$ on the $E_2$ page therefore vanish, and we obtain $E_2^{p,0} = \check{H}^p(\mathcal{U}, \mathcal{F}) \cong H^p(X, \mathcal{F})$. That is, the Čech-to-derived functor spectral sequence is a more general result that includes [Theorem 11](#thm11){: data-lid="13man" }.

## Classification of Line Bundles

Earlier we saw that a line bundle is determined by transition functions $g_{ij} \in \mathcal{O}_X^\times(U_i \cap U_j)$ ([§Line Bundles and Vector Bundles, ⁋Proposition 2](/en/math/algebraic_varieties/line_bundles#prop2){: data-lid="s5ryd" }). The transition functions satisfy the cocycle condition $g_{ij}g_{jk} = g_{ik}$, which is precisely the Čech 1-cocycle condition written in multiplicative notation. Moreover, an isomorphism of line bundles changes the transition functions by $g_{ij} \mapsto h_i g_{ij} h_j^{-1}$ for functions $h_i \in \mathcal{O}_X^\times(U_i)$ on each $U_i$, and this is again the equivalence relation given by Čech 1-coboundaries. That is, isomorphism classes of line bundles correspond naturally to elements of $\check{H}^1(X, \mathcal{O}_X^\times)$.

Making this observation precise yields the following. Note that $\mathcal{O}_X^\times$ is a sheaf of (abelian) groups written multiplicatively, so the coboundary relation in Čech cohomology is expressed multiplicatively rather than additively. Specifically, a 1-coboundary is of the form $(g_{ij}) = (h_i \cdot h_j^{-1})$.

::: Proposition 22
$\check{H}^1(X, \mathcal{O}_X^\times) \cong \Pic(X)$.
:::

::: Proof
First we define a map from $\check{H}^1(X, \mathcal{O}_X^\times)$ to $\Pic(X)$. Given a Čech 1-cocycle $(g_{ij}) \in \check{Z}^1(\mathcal{U}, \mathcal{O}_X^\times)$, we construct a line bundle $\mathcal{L}$ with these as transition functions. To do this, we take the trivial bundle $U_i \times \mathbb{A}^1$ over each $U_i$ and glue these over $U_i \cap U_j$ by $(p, t) \mapsto (p, g_{ij}(p)t)$. The cocycle condition $g_{ij}g_{jk} = g_{ik}$ ensures that this gluing is consistent, so we obtain a well-defined line bundle.

Given two cocycles related by a coboundary, $g_{ij}^{\mathcal{L}} = h_i g_{ij}^{\mathcal{M}} h_j^{-1}$, we can define an isomorphism between the two corresponding line bundles by $\varphi_i: \mathcal{L}\vert_{U_i} \rightarrow \mathcal{M}\vert_{U_i}$, $v \mapsto h_i^{-1} v$. The compatibility of $\varphi_i$ and $\varphi_j$ on $U_i \cap U_j$ follows from

$$g_{ij}^{\mathcal{M}} \cdot \varphi_j(v) = g_{ij}^{\mathcal{M}} h_j^{-1} v = h_i^{-1} (h_i g_{ij}^{\mathcal{M}} h_j^{-1}) v = h_i^{-1} g_{ij}^{\mathcal{L}} v = \varphi_i(g_{ij}^{\mathcal{L}} v)$$

so the map $\check{H}^1(\mathcal{U}, \mathcal{O}_X^\times) \rightarrow \Pic(X)$ is well-defined.

Conversely, by [§Line Bundles and Vector Bundles, ⁋Definition 1](/en/math/algebraic_varieties/line_bundles#def1){: data-lid="2et1k" }, any line bundle $\mathcal{L}$ is represented by transition functions $g_{ij}$ on a suitable open cover, and these form a Čech 1-cocycle. Since isomorphisms of line bundles correspond exactly to the equivalence relation given by coboundaries, the kernel of this map consists of the coboundaries. Therefore $\check{H}^1(\mathcal{U}, \mathcal{O}_X^\times) \rightarrow \Pic(X)$ is injective. Taking the direct limit now yields $\check{H}^1(X, \mathcal{O}_X^\times) \cong \Pic(X)$.
:::

This proposition shows that the classification of line bundles reduces to a cohomology computation. The problem of classifying the elements of $\Pic(X)$ becomes the problem of classifying $\mathcal{O}_X^\times$-valued Čech 1-cocycles, which is encouraging in that it can, after all, be computed explicitly. In the next post [§Cohomology of Projective Space](/en/math/algebraic_varieties/cohomology_of_projective_spaces){: data-lid="ski5z" }, we compute the cohomology of the line bundle $\mathcal{O}(d)$ on $\mathbb{P}^n$.

---

**References**

**[Hart]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.  
**[God]** R. Godement, *Topologie algébrique et théorie des faisceaux*, Hermann, 1958.  
**[Wei]** C. A. Weibel, *An Introduction to Homological Algebra*, Cambridge Studies in Advanced Mathematics 38, Cambridge University Press, 1994.

---

[^1]: More generally, as seen in [\[Topology\] §Sheaves, §§Abelian Category of Sheaves](/en/math/topology/sheaves#abelian-category-of-sheaves){: data-lid="efvi0" }, the category $\Sh(X)$ of sheaves defined on an arbitrary topological space $X$ is an abelian category.
