---
title: "Properties of Galois Groups"
description: "We define the Krull topology on a Galois group and explain the correspondence between the lattice of closed subgroups and the lattice of subextensions. We then discuss Galois cohomology and Hilbert's Theorem 90."
excerpt: "Structure of infinite Galois groups with the Krull topology, and Galois cohomology"

categories: [Math / Field Theory]
permalink: /en/math/field_theory/properties_of_galois_extensions
sidebar: 
    nav: "field_theory-en"

date: 2025-06-18
weight: 9
translated_at: 2026-08-09T18:45:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-09T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we defined Galois extensions and Galois groups. The central result of Galois theory is that for a Galois extension $\mathbb{L}/\mathbb{K}$, there is an inclusion-reversing bijection between the lattice of closed subgroups of the Galois group $\Gal(\mathbb{L}/\mathbb{K})$ and the lattice of subextensions of $\mathbb{L}/\mathbb{K}$. This result is often treated only when $\Gal(\mathbb{L}/\mathbb{K})$ is finite, but we will also consider the case where $\Gal(\mathbb{L}/\mathbb{K})$ is infinite, and for this we must equip $\Gal(\mathbb{L}/\mathbb{K})$ with a suitable topology.

## Topology of the Galois Group

Let $\mathbb{L}/\mathbb{K}$ be a Galois extension with Galois group $\Gal(\mathbb{L}/\mathbb{K})$. The Galois group is, after all, a set of functions from $\mathbb{L}$ to $\mathbb{L}$, so a topology on the set $\Fun(\mathbb{L},\mathbb{L})=\mathbb{L}^\mathbb{L}$ of all such functions gives a topology on its subset $\Gal(\mathbb{L}/\mathbb{K})$. ([\[Topology\] §Subspaces, ⁋Definition 1](/en/math/topology/subspaces#def1){: data-lid="kk314" })

We therefore give $\mathbb{L}$ the discrete topology. ([\[Topology\] §Open Sets, ⁋Example 2](/en/math/topology/open_sets#ex2){: data-lid="3oua0" }) Then, by the discussion following [\[Topology\] §Product Spaces, ⁋Definition 1](/en/math/topology/product_spaces#def1){: data-lid="pfywy" }, the sets of the form $\pr_x^{-1}(U)$ for the projections $\pr_x:\mathbb{L}^\mathbb{L}\rightarrow\mathbb{L}$ form a subbase of $\mathbb{L}^\mathbb{L}$. Since $\mathbb{L}$ is discrete, we still obtain a subbase if we only allow $U$ to be a singleton. In other words, the sets of the form

$$U_{x,y}=\left\{\sigma\mid\sigma(x)=y \right\}$$

form a subbase of $\mathbb{L}^\mathbb{L}$. Viewing $\Gal(\mathbb{L}/\mathbb{K})$ as a subspace, we see that for any $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$, the collection of sets of the form

$$U_{x_1,\ldots,x_n}(\sigma)=\left\{\tau\in\Gal(\mathbb{L}/\mathbb{K})\mid \text{$\tau(x_i)=\sigma(x_i)$ for all $i$}\right\}$$

is a local base at $\sigma$. ([\[Topology\] §Bases of a Topological Space, ⁋Definition 4](/en/math/topology/topological_bases#def4){: data-lid="okdxw" })

The functions satisfying this condition are precisely those that agree with $\sigma$ on the finite subextension $\mathbb{M}=\mathbb{K}(x_1,\ldots,x_n )$ of $\mathbb{L}$. Conversely, every finite subextension $\mathbb{M}/\mathbb{K}$ defines an element of the local base at $\sigma$ in this way. Let $\Ext_{\fin}(\mathbb{L}/\mathbb{K})$ be the collection of *finite* subextensions of $\mathbb{L}/\mathbb{K}$, and for $\mathbb{M}/\mathbb{K}\in \Ext_{\fin}(\mathbb{L}/\mathbb{K})$ and $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$, define a subset $U_\mathbb{M}(\sigma)$ of $\Gal(\mathbb{L}/\mathbb{K})$ by

$$U_\mathbb{M}(\sigma)=\left\{\tau\in \Gal(\mathbb{L}/\mathbb{K})\mid \sigma\vert_\mathbb{M}=\tau\vert_\mathbb{M}\right\}$$

This set belongs to the local base at $\sigma$, and the family $(U_\mathbb{M}(\sigma))_{\mathbb{M}\in\Ext_{\fin}(\mathbb{L}/\mathbb{K})}$ is precisely this local base. The topology on $\Gal(\mathbb{L}/\mathbb{K})$ obtained in this way is called the *Krull topology*.

::: Example 1
Consider the special case where $\mathbb{L}/\mathbb{K}$ is a Galois extension of finite degree. By the discussion following [§Galois Extensions, ⁋Definition 12](/en/math/field_theory/galois_extension#def12){: data-lid="4hrt0" }, $\Gal(\mathbb{L}/\mathbb{K})$ is a finite set. Moreover, $\mathbb{L}/\mathbb{K}$ is itself an element of $\Ext_{\fin}(\mathbb{L}/\mathbb{K})$, so for any $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$ the set

$$U_\mathbb{L}(\sigma)=\left\{\tau\in\Gal(\mathbb{L}/\mathbb{K})\mid \sigma\vert_\mathbb{L}=\tau\vert_\mathbb{L}\right\}=\left\{\sigma\right\}$$

belongs to the local base at $\sigma$ described above. Every singleton $\left\{\sigma\right\}$ is therefore open, and $\Gal(\mathbb{L}/\mathbb{K})$ has the discrete topology in this case.
:::

The topological space $\Gal(\mathbb{L}/\mathbb{K})$ is also a group under composition of $\mathbb{K}$-automorphisms, and it is not difficult to show that composition is compatible with this topology.

::: Proposition 2
The group $\Gal(\mathbb{L}/\mathbb{K})$ with the topology defined above is a topological group.
:::
::: Proof
We must show that the two maps

$$\Gal(\mathbb{L}/\mathbb{K})\times\Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{L}/\mathbb{K});\quad (\sigma,\sigma')\mapsto \sigma\sigma',\qquad \Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{L}/\mathbb{K});\quad \sigma\mapsto \sigma^{-1}$$

are continuous. Let $U_\mathbb{M}(\sigma\sigma')$ be an arbitrary element of the local base at $\sigma\sigma'$. By definition

$$U_\mathbb{M}(\sigma\sigma')=\left\{\tau\in\Gal(\mathbb{L}/\mathbb{K})\mid \tau\vert_\mathbb{M}=\sigma\sigma'\vert_\mathbb{M}\right\}$$

Since $\sigma'$ is a $\mathbb{K}$-automorphism of $\mathbb{L}$, $\sigma'(\mathbb{M})$ is also a finite subextension of $\mathbb{L}$. If $\tau\in U_{\sigma'(\mathbb{M})}(\sigma)$ and $\tau'\in U_\mathbb{M}(\sigma')$, then for any $x\in \mathbb{M}$ we have $\tau'(x)=\sigma'(x)\in\sigma'(\mathbb{M})$, and hence $\tau\tau'(x)=\sigma\sigma'(x)$. Thus the open set $U_{\sigma'(\mathbb{M})}(\sigma)\times U_\mathbb{M}(\sigma')$ of $\Gal(\mathbb{L}/\mathbb{K})\times\Gal(\mathbb{L}/\mathbb{K})$ is contained in the preimage of the above set, and therefore multiplication is continuous.

Similarly, an element $U_\mathbb{M}(\sigma^{-1})$ of the local base at $\sigma^{-1}$ is given by

$$U_\mathbb{M}(\sigma^{-1})=\left\{\tau\in\Gal(\mathbb{L}/\mathbb{K})\mid \tau\vert_\mathbb{M}=\sigma^{-1}\vert_\mathbb{M}\right\}$$

Since $\sigma^{-1}(\mathbb{M})$ is also a finite subextension, we can consider $U_{\sigma^{-1}(\mathbb{M})}(\sigma)$. Let $\tau\in U_{\sigma^{-1}(\mathbb{M})}(\sigma)$. For any $x\in \mathbb{M}$ we have $\sigma^{-1}(x)\in\sigma^{-1}(\mathbb{M})$, so $\tau(\sigma^{-1}(x))=\sigma(\sigma^{-1}(x))=x$, that is, $\tau^{-1}(x)=\sigma^{-1}(x)$. Therefore $U_{\sigma^{-1}(\mathbb{M})}(\sigma)$ is contained in the preimage of the above set.
:::

In particular, the local base at any $\sigma$ is the left translate of the local base at the identity $\id_\mathbb{L}$. That is, for any $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$ we have

$$U_\mathbb{M}(\sigma)=\sigma U_\mathbb{M}(\id_\mathbb{L})$$

It therefore suffices to consider only the sets

$$U_\mathbb{M}(\id_\mathbb{L})=\left\{\tau\in \Gal(\mathbb{L}/\mathbb{K})\mid \tau\vert_\mathbb{M}=\id_\mathbb{M}\right\}$$

By definition,

$$U_\mathbb{M}(\id_\mathbb{L})=\Gal(\mathbb{L}/\mathbb{M})$$

as sets. Here $\mathbb{L}/\mathbb{M}$ is also a Galois extension, since the third condition of [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="jo2v7" } still holds when $\mathbb{K}$ is replaced by $\mathbb{M}$, and the inclusion of the group on the right into $\Gal(\mathbb{L}/\mathbb{K})$ is obtained simply by viewing an $\mathbb{M}$-automorphism as a $\mathbb{K}$-automorphism. Moreover, the topology of $\Gal(\mathbb{L}/\mathbb{M})$ coincides with the subspace topology that $U_\mathbb{M}(\id_\mathbb{L})$ inherits from $\Gal(\mathbb{L}/\mathbb{K})$. By the first condition of the same theorem we have $\mathbb{L}^{\Gal(\mathbb{L}/\mathbb{M})}=\mathbb{M}$, and hence

$$U_\mathbb{M}(\id_\mathbb{L})\subseteq U_\mathbb{N}(\id_\mathbb{L})\iff \mathbb{M}\supseteq \mathbb{N}$$

The right-to-left direction is immediate from the definition, and the left-to-right direction follows from $\mathbb{N}=\mathbb{L}^{\Gal(\mathbb{L}/\mathbb{N})}\subseteq\mathbb{L}^{\Gal(\mathbb{L}/\mathbb{M})}=\mathbb{M}$.

Now consider the collection $\Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})$ of finite degree *Galois* subextensions. By [§Galois Extensions, ⁋Proposition 11](/en/math/field_theory/galois_extension#prop11){: data-lid="pljwz" }, this is a cofinal subset of $\Ext_{\fin}(\mathbb{L}/\mathbb{K})$, so $(U_\mathbb{M}(\id_\mathbb{L}))_{\mathbb{M}\in\Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})}$ is also a local base at $\id_\mathbb{L}$. For any $\mathbb{M}\in \Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})$, consider the restriction homomorphism $\rho:\Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{M}/\mathbb{K})$ from [§Galois Extensions, ⁋Proposition 13](/en/math/field_theory/galois_extension#prop13){: data-lid="72rks" }. Since every finite degree subextension of $\mathbb{M}$ is also a finite degree subextension of $\mathbb{L}$, this homomorphism is continuous with respect to the topologies defined above. Thus $\rho$ is a continuous map from $\Gal(\mathbb{L}/\mathbb{K})$ to the finite discrete space $\Gal(\mathbb{M}/\mathbb{K})$ ([Example 1](#ex1){: data-lid="ij77y" }), and $\ker\rho$ is a closed subgroup of $\Gal(\mathbb{L}/\mathbb{K})$. But by definition

$$\sigma\in\ker\rho\iff \sigma\vert_\mathbb{M}=\id\vert_\mathbb{M}\iff\sigma\in U_\mathbb{M}(\id_\mathbb{L})$$

so each $U_\mathbb{M}(\id_\mathbb{L})$ is clopen. Every clopen set is a union of connected components, so any nonempty intersection of clopen sets must contain a connected component. However, the following holds.

::: Proposition 3
In the above situation, we have

$$\{\id_\mathbb{L}\}=\bigcap_{\mathbb{M}\in \Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})}U_\mathbb{M}(\id_\mathbb{L})$$

:::
::: Proof
Let $\sigma\in \Gal(\mathbb{L}/\mathbb{K})$. If $\sigma\neq\id_\mathbb{L}$, then there exists $x\in \mathbb{L}$ such that $\sigma(x)\neq x$, and for $\mathbb{M}=\mathbb{K}(x)$ we have $\sigma\not\in U_\mathbb{M}(\id_\mathbb{L})$. Since $\Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})$ is a cofinal subset of $\Ext_{\fin}(\mathbb{L}/\mathbb{K})$, as observed earlier, we obtain the desired result.
:::

It follows from this proposition that the connected component containing $\id_\mathbb{L}$ is $\left\{\id_\mathbb{L}\right\}$. By [Proposition 2](#prop2){: data-lid="tbehr" }, left translation by any $\sigma$ is a homeomorphism, so the connected component of every point is also a singleton. Thus $\Gal(\mathbb{L}/\mathbb{K})$ is totally disconnected. ([\[Topology\] §Connected Spaces, ⁋Definition 7](/en/math/topology/connected_spaces#def7){: data-lid="qk2i3" }) Moreover, the following holds.

::: Proposition 4
$\Gal(\mathbb{L}/\mathbb{K})$ is compact.
:::
::: Proof
Since $\mathbb{L}/\mathbb{K}$ is an algebraic extension, each $x\in \mathbb{L}$ is algebraic and hence has only finitely many conjugates. ([§Galois Extensions, ⁋Proposition 3](/en/math/field_theory/galois_extension#prop3){: data-lid="gm9dq" }) In other words, the map

$$\Gal(\mathbb{L}/\mathbb{K})\hookrightarrow \prod_{x\in \mathbb{L}}\mathbb{L}\overset{\pr_x}{\rightarrow}\mathbb{L};\qquad \sigma\mapsto \sigma(x)$$

has finite image. Therefore $\Gal(\mathbb{L}/\mathbb{K})$ is a subset of a product of finite sets, and since finite sets are compact, this product is also compact. ([\[Topology\] §Compactness and Convergence of Filters, ⁋Theorem 19 (Tychonoff)](/en/math/topology/filter_convergence#thm19){: data-lid="fa6xx" }) It thus remains to show that $\Gal(\mathbb{L}/\mathbb{K})$ is closed in $\mathbb{L}^\mathbb{L}$.

Suppose that a function $u$ belongs to the closure of $\Gal(\mathbb{L}/\mathbb{K})$ in $\mathbb{L}^\mathbb{L}$. First note that a field homomorphism $u:\mathbb{L}\rightarrow\mathbb{L}$ fixing $\mathbb{K}$ is always an element of $\Gal(\mathbb{L}/\mathbb{K})$. Indeed, $u$ is injective, and for any $x\in \mathbb{L}$ it maps the finite set of roots in $\mathbb{L}$ of the minimal polynomial of $x$ to itself. It is therefore bijective on this set, so $x$ belongs to the image of $u$. Hence if $u$ is not an element of $\Gal(\mathbb{L}/\mathbb{K})$, then either $u$ is not a field homomorphism or $u$ does not fix $\mathbb{K}$. In the first case, suppose for instance that there exist $x,y\in\mathbb{L}$ such that $u(x+y)\neq u(x)+u(y)$. The set

$$\left\{f\in \mathbb{L}^\mathbb{L}\mid f(x)=u(x),f(y)=u(y),f(x+y)=u(x+y)\right\}$$

is a basic open set of $\mathbb{L}^\mathbb{L}$ containing $u$, that is, an open neighborhood of $u$. But for every $f$ in this set, the assumption gives

$$f(x+y)=u(x+y)\neq u(x)+u(y)=f(x)+f(y)$$

so $f$ is not a field homomorphism either. Thus this open neighborhood does not meet $\Gal(\mathbb{L}/\mathbb{K})$, which contradicts the assumption that $u$ belongs to the closure of $\Gal(\mathbb{L}/\mathbb{K})$. All other cases can be ruled out by similar arguments, and hence $\Gal(\mathbb{L}/\mathbb{K})$ is closed in $\mathbb{L}^\mathbb{L}$.
:::

Now let $\mathbb{L}/\mathbb{K}$ be a Galois extension, and let $\mathbb{L}_i/\mathbb{K}$ be Galois subextensions such that $\mathbb{L}=\bigcup_{i\in I}\mathbb{L}_i$ and such that for any $i,j\in I$ there exists $k\in I$ with $\mathbb{L}_i\cup\mathbb{L}_j\subseteq \mathbb{L}_k$. We define a partial order on the index set by

$$i\leq j \iff \mathbb{L}_i\subseteq \mathbb{L}_j$$

With respect to this order we have the restriction maps

$$\rho_{ij}:\Gal(\mathbb{L}_j/\mathbb{K}) \rightarrow \Gal(\mathbb{L}_i/\mathbb{K})\qquad \text{whenever $i\leq j$}$$

These are continuous homomorphisms, so we obtain their inverse limit

$$\varprojlim_{i\in I}\Gal(\mathbb{L}_i/\mathbb{K})=\left\{(\sigma_i)\in\prod_{i\in I}\Gal(\mathbb{L}_i/\mathbb{K})\mid\text{$\rho_{ij}(\sigma_j)=\sigma_i$ whenever $i\leq j$}\right\}$$

together with canonical morphisms $\rho_i:\varprojlim \Gal(\mathbb{L}_i/\mathbb{K})\rightarrow\Gal(\mathbb{L}_i/\mathbb{K})$. ([\[Category Theory\] §Limits, ⁋Example 5](/en/math/category_theory/limits#ex5){: data-lid="vherg" })

On the other hand, the restriction maps

$$\lambda_i:\Gal(\mathbb{L}/\mathbb{K})\rightarrow\Gal(\mathbb{L}_i/\mathbb{K})$$

satisfy $\lambda_i=\rho_{ij}\circ\lambda_j$, so they induce a continuous homomorphism $\lambda:\Gal(\mathbb{L}/\mathbb{K})\rightarrow\varprojlim\Gal(\mathbb{L}_i/\mathbb{K})$.

::: Proposition 5
The map $\lambda$ defined above is an isomorphism of topological groups.
:::
::: Proof
Each $\Gal(\mathbb{L}_i/\mathbb{K})$ is a subspace of the Hausdorff space $\mathbb{L}_i^{\mathbb{L}_i}$ and hence is Hausdorff. Since products and subspaces of Hausdorff spaces are again Hausdorff, the inverse limit $\varprojlim \Gal(\mathbb{L}_i/\mathbb{K})$ is also Hausdorff. On the other hand, $\Gal(\mathbb{L}/\mathbb{K})$ is compact by [Proposition 4](#prop4){: data-lid="39hru" }, so by [\[Topology\] §Compact Spaces, ⁋Proposition 9](/en/math/topology/compact_spaces#prop9){: data-lid="jimmm" } it suffices to show that $\lambda$ is bijective.

If $\lambda(\sigma)$ is the identity, then $\sigma\vert_{\mathbb{L}_i}=\id_{\mathbb{L}_i}$ for every $i$, and since $\mathbb{L}=\bigcup_i\mathbb{L}_i$, we have $\sigma=\id_\mathbb{L}$. That is, $\lambda$ is injective. Now let $(\sigma_i)\in\varprojlim\Gal(\mathbb{L}_i/\mathbb{K})$ be given, and define $\sigma(x)=\sigma_i(x)$ for $x\in \mathbb{L}_i$. If $x$ belongs to both $\mathbb{L}_i$ and $\mathbb{L}_j$, choose $k$ such that $\mathbb{L}_i\cup\mathbb{L}_j\subseteq \mathbb{L}_k$. Then $\sigma_i(x)=\rho_{ik}(\sigma_k)(x)=\sigma_k(x)$, and likewise $\sigma_j(x)=\sigma_k(x)$, so $\sigma$ is well defined. Moreover, any two elements of $\mathbb{L}$ lie in a common $\mathbb{L}_k$, so $\sigma$ is a field homomorphism fixing $\mathbb{K}$. Since the $\rho_{ij}$ are homomorphisms, $(\sigma_i^{-1})$ is also an element of $\varprojlim\Gal(\mathbb{L}_i/\mathbb{K})$, and the function obtained from it in the same way is the inverse of $\sigma$. Thus $\sigma\in\Gal(\mathbb{L}/\mathbb{K})$ and $\lambda(\sigma)=(\sigma_i)$, so $\lambda$ is surjective.
:::

In particular, the family $\Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})$ of finite degree Galois subextensions satisfies the conditions of this proposition. Indeed, the compositum of two members of this family is again a finite degree Galois subextension by [§Galois Extensions, ⁋Proposition 10](/en/math/field_theory/galois_extension#prop10){: data-lid="dbv05" }, and every element $x$ of $\mathbb{L}$ lies in some member of $\Ext_{\fin,\gal}(\mathbb{L}/\mathbb{K})$ containing $\mathbb{K}(x)$. That is, the Galois group of any Galois extension is an inverse limit of finite groups, namely a *profinite group*.

## Galois Cohomology

The Galois group is not merely a group, but a group acting on $\mathbb{L}$, and in particular on the multiplicative group $\mathbb{L}^\times$. The standard tool for extracting the arithmetic information contained in this action is *Galois cohomology*. We conclude this post with the classical theorem at its starting point, Hilbert's Theorem 90. In this section, $\mathbb{L}/\mathbb{K}$ is a finite degree Galois extension and $G=\Gal(\mathbb{L}/\mathbb{K})$.

::: Definition 6
A function $\varphi:G \rightarrow \mathbb{L}^\times$ is called a *1-cocycle* if

$$\varphi(\sigma\tau)=\varphi(\sigma)\cdot\sigma\bigl(\varphi(\tau)\bigr)$$

for all $\sigma,\tau\in G$. In particular, a 1-cocycle of the form $\varphi(\sigma)=\sigma(c)/c$ for some $c\in\mathbb{L}^\times$ is called a *1-coboundary*.
:::

We first verify that a 1-coboundary is indeed a 1-cocycle. We have

$$\varphi(\sigma)\cdot\sigma(\varphi(\tau))=\frac{\sigma(c)}{c}\cdot\sigma\left(\frac{\tau(c)}{c}\right)=\frac{\sigma(c)}{c}\cdot\frac{\sigma\tau(c)}{\sigma(c)}=\frac{\sigma\tau(c)}{c}=\varphi(\sigma\tau)$$

Moreover, since $\mathbb{L}^\times$ is abelian, the 1-cocycles form an abelian group under pointwise multiplication, and since $c\mapsto(\sigma\mapsto\sigma(c)/c)$ is a group homomorphism, the 1-coboundaries form a subgroup. We denote the quotient group by $H^1(G,\mathbb{L}^\times)$. Hilbert's Theorem 90 states that this group carries no information at all.

::: Theorem 7 (Hilbert 90)
For a finite degree Galois extension $\mathbb{L}/\mathbb{K}$, every 1-cocycle $\varphi:G \rightarrow \mathbb{L}^\times$ is a 1-coboundary. That is, $H^1(G,\mathbb{L}^\times)$ is trivial.
:::
::: Proof
The elements of $G$ are distinct homomorphisms from $\mathbb{L}$ to $\mathbb{L}$, so by [§Étale Algebras, ⁋Corollary 3](/en/math/field_theory/etale_algebras#cor3){: data-lid="kcojb" } they are linearly independent over $\mathbb{L}$. Since the values of $\varphi$ are all nonzero, the linear combination

$$\sum_{\tau\in G}\varphi(\tau)\tau$$

is not the zero map, and therefore for some $x\in\mathbb{L}$ we have

$$b=\sum_{\tau\in G}\varphi(\tau)\tau(x)\neq0$$

Now for any $\sigma\in G$, writing the cocycle condition as $\sigma(\varphi(\tau))=\varphi(\sigma)^{-1}\varphi(\sigma\tau)$, we compute

$$\sigma(b)=\sum_{\tau\in G}\sigma(\varphi(\tau))\sigma\tau(x)=\varphi(\sigma)^{-1}\sum_{\tau\in G}\varphi(\sigma\tau)\sigma\tau(x)=\varphi(\sigma)^{-1}b$$

The last equality holds because as $\tau$ ranges over all of $G$, $\sigma\tau$ also ranges over all of $G$. Therefore, setting $c=b^{-1}$, we have

$$\varphi(\sigma)=\frac{b}{\sigma(b)}=\frac{\sigma(c)}{c}$$

so $\varphi$ is a 1-coboundary.
:::

The classical form of Hilbert 90 concerns cyclic extensions. Let $G=\langle\sigma\rangle$ be a cyclic group of order $n$, and define the *norm* of $x\in\mathbb{L}$ by

$$N_{\mathbb{L}/\mathbb{K}}(x)=\prod_{i=0}^{n-1}\sigma^i(x)$$

Applying $\sigma$ merely permutes the factors, so $N_{\mathbb{L}/\mathbb{K}}(x)$ is $G$-invariant, and since $\mathbb{L}/\mathbb{K}$ is Galois, by [§Galois Extensions, ⁋Theorem 8](/en/math/field_theory/galois_extension#thm8){: data-lid="0c0mf" } we have $N_{\mathbb{L}/\mathbb{K}}(x)\in\mathbb{K}$.

::: Corollary 8
Let $\mathbb{L}/\mathbb{K}$ be a finite degree Galois extension and let $G=\Gal(\mathbb{L}/\mathbb{K})=\langle\sigma\rangle$ be cyclic. Then for $x\in\mathbb{L}^\times$, the following are equivalent.

1. $N_{\mathbb{L}/\mathbb{K}}(x)=1$.
2. There exists $y\in\mathbb{L}^\times$ such that $x=\sigma(y)/y$.
:::
::: Proof
First, assuming the second condition, we have

$$N_{\mathbb{L}/\mathbb{K}}\bigl(\sigma(y)/y\bigr)=\prod_{i=0}^{n-1}\frac{\sigma^{i+1}(y)}{\sigma^i(y)}=\frac{\sigma^n(y)}{y}=1$$

The middle equality follows by telescoping, and the last one holds because $\sigma^n=\id_\mathbb{L}$.

Conversely, assume that $N_{\mathbb{L}/\mathbb{K}}(x)=1$. Define a function $\varphi:G \rightarrow \mathbb{L}^\times$ by

$$\varphi(\sigma^i)=\prod_{k=0}^{i-1}\sigma^k(x)\qquad(0\leq i\leq n-1)$$

When $i=0$, this is the empty product, so $\varphi(\id)=1$. We verify that $\varphi$ is a 1-cocycle. For $0\leq a,b\leq n-1$, we have

$$\varphi(\sigma^a)\cdot\sigma^a\bigl(\varphi(\sigma^b)\bigr)=\prod_{k=0}^{a-1}\sigma^k(x)\cdot\prod_{k=0}^{b-1}\sigma^{a+k}(x)=\prod_{k=0}^{a+b-1}\sigma^k(x)$$

If $a+b\leq n-1$, then by definition this is $\varphi(\sigma^{a+b})=\varphi(\sigma^a\sigma^b)$. If $a+b\geq n$, then since $\sigma^k=\sigma^{k-n}$ ($k\geq n$),

$$\prod_{k=0}^{a+b-1}\sigma^k(x)=\prod_{k=0}^{n-1}\sigma^k(x)\cdot\prod_{k=n}^{a+b-1}\sigma^k(x)=N_{\mathbb{L}/\mathbb{K}}(x)\cdot\prod_{k=0}^{a+b-n-1}\sigma^k(x)=\varphi(\sigma^{a+b-n})$$

and since $\sigma^a\sigma^b=\sigma^{a+b-n}$, the cocycle condition holds in this case as well. The last equality uses the assumption $N_{\mathbb{L}/\mathbb{K}}(x)=1$.

Now by [Theorem 7](#thm7){: data-lid="85it1" }, $\varphi$ is a 1-coboundary. That is, for some $c\in\mathbb{L}^\times$ we have $\varphi(\sigma^i)=\sigma^i(c)/c$, and in particular for $i=1$,

$$x=\varphi(\sigma)=\frac{\sigma(c)}{c}$$

so we may set $y=c$.
:::

---

**References**

**[Bou]** N. Bourbaki. *Algebra II: Chapters 4–7*. Springer, 2003.  

---
