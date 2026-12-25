---
title: "Deformations of Nodal Curves"
description: "We compute the deformations and infinitesimal automorphisms of prestable curves using the local-to-global exact sequence. The difference of the two dimensions follows from the local deformation sheaf, which smooths the nodes, and Riemann-Roch."
excerpt: "Node smoothing, the local deformation sheaf, and the dimension count by Riemann-Roch"

categories: [Math / Gromov-Witten Theory]
permalink: /en/math/gromov-witten_theory/deformations_of_nodal_curves
sidebar: 
    nav: "gromov-witten_theory-en"

date: 2026-09-13
weight: 1
translated_at: 2026-10-13T19:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-14T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In Gromov--Witten theory, we study stable maps $\mu: C\rightarrow X$ into a target space $X$. The domain $C$ of $\mu$ is a nodal curve together with a choice of special points, so we begin this category with a post on nodal curves. More specifically, we will compute how nodal curves deform and what automorphisms they have. 

The typical, and essentially the only, example of a nodal curve is $\x\y=0$. This is the union of the two coordinate axes $\{\x=0\}$ and $\{\y=0\}$, and the point where they meet, namely the origin, is called a *node* or *nodal point*. A key property of nodes is that they are singular points. ([\[Algebraic Varieties\] §Tangent Spaces and Smoothness, ⁋Example 7](/en/math/algebraic_varieties/tangent_spaces_and_smoothness#ex7){: data-lid="qnd3m" }) An effective strategy for dealing with a space with singular points is to consider a deformation that has the space as its central fiber and whose nearby fibers are all smooth. As we saw in [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Example 6](/en/math/scheme_theory/deformation_theory#ex6){: data-lid="nwt79" }, introducing a parameter $\t$ and replacing $\x\y=0$ by $\x\y=\t$ gives such a deformation.

More generally, we call a curve $C$ a *nodal curve* if its only singular points are nodes, that is, if every singular point is étale-locally of the form $\x\y=0$. All schemes appearing in this post, including these nodal curves, are assumed to be separated and of finite type over an algebraically closed field $\mathbb{K}$. For intuition, it is generally harmless to take $\mathbb{K}=\mathbb{C}$ and to think of most schemes as varieties (except when fat points are needed).

## Prestable Curves and Normalization

First, we define the following.

::: Definition 1
Let $C$ be a connected projective nodal curve with distinct smooth points $p_1,\ldots,p_n$. Each of these points is called a *marked point* of $C$, and the pair $(C,p_1,\ldots,p_n)$ is called a *prestable curve* of genus $g=h^1(C,\mathcal{O}_C)$ with $n$ marked points.
:::

That is, a prestable curve is nothing more than a nodal curve together with a choice of several points away from the nodes. 

Given a nodal curve, there is a way to separate the two branches joined at a node. This is the normalization, defined in the discussion immediately following [\[Schemes\] §Dimension, ⁋Proposition 5](/en/math/scheme_theory/dimension#prop5){: data-lid="o8zf6" }, applied to nodal curves. In this concrete situation, the *normalization* of $C$ is a smooth projective curve $\widetilde{C}$ and a finite morphism $\nu:\widetilde{C}\rightarrow C$ that is an isomorphism outside the nodes and has exactly two points lying over each node. 

{% diagram Math/Gromov_Witten_Theory/Deformations_of_Nodal_Curves-1.svg width="7.37em" alt="normalization separates the two branches of a node" %}

As in the figure above, in the local model at a node, normalization replaces $Z(\x\y)$ with the disjoint union of the two lines $\mathbb{A}^1_\x$ and $\mathbb{A}^1_\y$. At the level of rings, it is given by the inclusion

$$A=\mathbb{K}[\x,\y]/(\x\y)\rightarrow \widetilde{A}=\mathbb{K}[\x]\times\mathbb{K}[\y];\qquad f(\x,\y)\mapsto (f(\x,0), f(0,\y))$$

Here $f(\x,0)$ and $f(0,\y)$ must have the same constant term $c$. Conversely, given a pair $(f(\x),g(\y))$ with this property, the class of $f+g-c$ in $\mathbb{K}[\x,\y]/(\x\y)$ is its preimage under this inclusion. That is, the image of the inclusion consists precisely of the pairs whose two components have the same constant term. Therefore, defining $\widetilde{A}\rightarrow \mathbb{K}$ by $(f,g)\mapsto f(0)-g(0)$, we have a short exact sequence

$$0 \rightarrow A \rightarrow \widetilde{A}\rightarrow \mathbb{K}\rightarrow 0$$

Now we sheafify this. Since $\nu$ is an isomorphism away from the node and the above computation at $p$ shows that the cokernel is $\kappa(p)=\mathbb{K}$, we obtain

$$0\rightarrow\mathcal{O}_C\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}}\rightarrow\kappa(p)\rightarrow0$$

For a general nodal curve, normalization performs this process at all nodes simultaneously, so we obtain the short exact sequence

$$0\rightarrow\mathcal{O}_C\rightarrow\nu_\ast\mathcal{O}_{\widetilde{C}}\rightarrow\bigoplus_{p\in\Sing C}\kappa(p)\rightarrow0$$

Suppose now that $C$ has $d$ nodes and $c$ irreducible components, and that the components of $\widetilde{C}$ have genera $g_1,\ldots,g_c$. Since $\nu$ is an affine morphism, by [\[Schemes\] §Sheaf Cohomology of Schemes, ⁋Corollary 4](/en/math/scheme_theory/sheaf_cohomology_of_schemes#cor4){: data-lid="prlmv" }, we have $H^i(C,\nu_\ast\mathcal{G})=H^i(\widetilde{C},\mathcal{G})$. Therefore, the short exact sequence above gives

$$\rchi(C,\nu_\ast\mathcal{O}_{\widetilde{C}})=\rchi(C,\mathcal{O}_C)+\sum_{p\in\Sing C}\rchi(C,\kappa(p))$$

Each $\kappa(p)$ is a skyscraper sheaf with global sections $\mathbb{K}$ and vanishing higher cohomology, so the last sum is $d$. Rearranging, we obtain the following proposition.

::: Proposition 2
Let $C$ be a connected nodal curve with $d$ nodes and $c$ irreducible components, and suppose that the components of its normalization have genera $g_1,\ldots, g_c$. Then

$$g=\sum_{j=1}^c g_j+d-c+1$$
:::

Since a projective nodal curve $C$ is étale-locally a hypersurface, it is Cohen–Macaulay, and therefore has a dualizing sheaf $\omega_C$. ([\[Algebraic Varieties\] §Serre Duality, §§Generalizations of Serre Duality](/en/math/algebraic_varieties/serre_duality#generalizations-of-serre-duality){: data-lid="jenro" }) Since this is isomorphic to $\Omega_C$ away from the nodes, it suffices to describe the sections $\omega_C(U)$ for each open subset $U\subseteq C$ containing a node.

To this end, consider the normalization $\nu:\widetilde{C}\rightarrow C$ of $C$, and let $p_1,p_2$ be the two preimages of a node $p$ under the normalization. In the étale-local model $A=\mathbb{K}[\x,\y]/(\x\y)$ of the node, the sections of $\omega_C$ are the pairs $(\eta_1,\eta_2)$ of rational 1-forms on the two branches of the form

$$\eta_1=\Bigl(\frac{a}{\x}+f_1(\x)\Bigr)\dd{\x},\qquad\eta_2=\Bigl(-\frac{a}{\y}+f_2(\y)\Bigr)\dd{\y}$$

for some $a\in\mathbb{K}$, $f_1\in\mathbb{K}[\x]$, and $f_2\in\mathbb{K}[\y]$.

Every such pair can be written uniquely as an element of $A$ times $(\dd{\x}/\x,-\dd{\y}/\y)$, so $\omega_C$ is a line bundle near the node with this pair as a basis, and its pullback by $\nu$ has local bases $\dd{\x}/\x$ and $-\dd{\y}/\y$ on the two branches. These are bases of the line bundle of 1-forms that are allowed simple poles at the preimages of the node. Hence, if $D$ denotes the divisor consisting of the preimages of the nodes, then

$$\nu^\ast\omega_C\cong\omega_{\widetilde{C}}(D)$$

Let $D_j$ be the divisor consisting of the points of $D$ on the component $\widetilde{C}_j$, and let $m_j$ be the number of these points. Restricting the above isomorphism to $\widetilde{C}_j$, we see that the pullback of $\omega_C$ to this component is isomorphic to $\omega_{\widetilde{C}_j}(D_j)$. The canonical bundle of the smooth curve $\widetilde{C}_j$ has degree $2g_j-2$, and twisting by a divisor adds its degree, so

$$\deg\omega_{\widetilde{C}_j}(D_j)=\deg\omega_{\widetilde{C}_j}+\deg D_j=2g_j-2+m_j$$

Since each node has two preimages in the normalization, we have $\sum_{j=1}^c m_j=2d$, and therefore by [Proposition 2](#prop2){: data-lid="lhuop" }, the sum of these degrees is

$$\sum_{j=1}^c(2g_j-2)+2d=2(g-d+c-1)-2c+2d=2g-2$$

Similarly, if we add marked points $p_1,\ldots,p_n$, the degrees of the pullback of $\omega_C(p_1+\cdots+p_n)$ sum to $2g-2+n$.

## Deformations of Semistable Curves

We now turn to the deformation theory of nodal curves. We write $T_p^1$ for the space of first-order local deformations at a node $p$. For the affine node $Z(\x\y)$, we already computed in [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Example 6](/en/math/scheme_theory/deformation_theory#ex6){: data-lid="y2bip" } that $T_p^1\cong\mathbb{K}$, with a generator represented by $\x\y-\epsilon$. Since every node has this local model, while local deformations at a smooth point are trivial, we obtain the following.

::: Proposition 3
At each node $p$ of a nodal curve $C$, the space $T_p^1$ of first-order local deformations is $1$-dimensional.
:::

Geometrically, this one dimension is represented by the family $\x\y=\t$.

{% diagram Math/Gromov_Witten_Theory/Deformations_of_Nodal_Curves-2.svg width="51.79em" alt="the local fibers xy=t over the deformation space" %}

A prestable curve is a nodal curve $C$ equipped with marked points $p_1,\ldots,p_n$ on its smooth locus. If we add these marked points to the picture above, they move along with the curve as it deforms and define a section passing through each $p_i$. Since the marked points cannot coincide with one another, these sections are disjoint. Thus a first-order deformation of a prestable curve consists of a deformation of the underlying curve together with these marked sections. An isomorphism between two such data is an isomorphism of families over $\Spec\mathbb{K}[\epsilon]$ that is the identity on the central fiber and sends each marked section to the corresponding marked section. We denote the $\mathbb{K}$-vector space of the resulting isomorphism classes by $T^1(C,p_\bullet)$. This is the $T^1$ of [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 12](/en/math/scheme_theory/deformation_theory#thm12){: data-lid="fqff9" } applied to marked curves. In the same way, we denote the $\mathbb{K}$-vector space of infinitesimal automorphisms preserving all marked sections by $T^0(C,p_\bullet)$. 

Both $T^0(C,p_\bullet)$ and $T^1(C,p_\bullet)$ are determined by the additional conditions that the marked points impose on the underlying nodal curve, so it is reasonable to consider the two separately. We begin with deformations. We have already seen that $T_p^1$ arises only at the nodes, and since the marked points are smooth points by definition, they do not affect it. That is, the $T_p^1$ computed at the nodes remains the same for prestable curves. 

The marked points do affect the automorphisms, since an infinitesimal automorphism must now preserve the marked sections. Locally, an automorphism $\Phi$ must act on a function $f$ on $C$ by

$$\Phi(f)=f+\epsilon v(f)$$

and for this to preserve multiplication, we must have $v(fg)=fv(g)+gv(f)$. That is, $v$ is a $\mathbb{K}$-derivation of $\mathcal{O}_C$, and conversely, any such derivation defines an automorphism by the formula above. As mentioned above, the infinitesimal automorphisms of a prestable curve differ from those of the nodal curve only near the marked sections, so we work near each marked point $p_i$. Suppose that $p_i$ is locally given by $\z=0$. By [\[Schemes\] §Smooth and Étale Morphisms, ⁋Theorem 7](/en/math/scheme_theory/smooth_and_etale_morphisms#thm7){: data-lid="x011e" }, $\Omega_{C/\mathbb{K}}$ is a locally free sheaf of rank $1$ in this neighborhood with local basis $\dd{\z}$, so by the universal property of differentials, any derivation is determined by the image $v(\z)$ of $\dd{\z}$. The corresponding automorphism is given by

$$\z\mapsto\z+\epsilon v(\z)$$

Since $\z=0$ was chosen to represent the marked section (locally), this automorphism preserves the marked section only if $v(\z)$ vanishes at the marked point. That is, we must have $v(\z)\in(\z)$. If we set $\Sigma=p_1+\cdots+p_n$, its ideal sheaf is $\mathcal{I}_\Sigma=\mathcal{O}_C(-\Sigma)$, so the sheaf of derivations satisfying this condition is

$$\sHom(\Omega_{C/\mathbb{K}},\mathcal{I}_\Sigma)=\mathcal{T}_{C/\mathbb{K}}\otimes\mathcal{I}_\Sigma=\mathcal{T}_{C/\mathbb{K}}(-\Sigma)$$

and this computes the infinitesimal automorphisms of the marked curve. 

It remains to compute $\mathcal{T}_{C/\mathbb{K}}=\sHom(\Omega_{C/\mathbb{K}}, \mathcal{O}_C)$. To do this, we take the local model $R=\mathbb{K}[\x,\y]/(\x\y)$ and examine derivations on it. Any derivation $v$ is determined by its values $a=v(\x)$ and $b=v(\y)$ on the generators, and as in the computation of [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Example 6](/en/math/scheme_theory/deformation_theory#ex6){: data-lid="7kwur" }, to preserve the relation $\x\y=0$ we must have

$$0=v(\x\y)=\y a+\x b$$

Here $\y a=-\x b$ belongs to both $(\y)$ and $(\x)$, and since $(\x)\cap(\y)=0$ in $R$, we have $\y a=\x b=0$. Furthermore, because $\ann(\y)=(\x)$ and $\ann(\x)=(\y)$, we have $a\in\x\mathbb{K}[\x]$ and $b\in\y\mathbb{K}[\y]$. 

Geometrically, this reflects the fact that the two branches are separated in the normalization of $R$. That is, if we write the normalization of $R$ as $\widetilde{R}=\mathbb{K}[\x]\oplus\mathbb{K}[\y]$, then $a$ and $b$ above define derivations on the two branches of the normalization, and they are functions vanishing at the respective origins. 

Now consider the entire nodal curve. If we denote the two preimages of a node $p$ in the normalization $\nu:\widetilde{C}\rightarrow C$ by $p',p''$, these are derivations vanishing at $p'$ and $p''$, respectively, and since $\nu$ is an isomorphism away from the nodes, these local identifications glue canonically. Therefore, if we let $D$ be the divisor consisting of the two preimages of all the nodes, this computation is summarized as follows.

::: Proposition 4
Let $C$ be a nodal curve with normalization $\nu:\widetilde{C}\rightarrow C$, and let $D$ be the divisor on $\widetilde{C}$ consisting of the preimages of the nodes. Then

$$\mathcal{T}_{C/\mathbb{K}}\cong\nu_\ast\bigl(\mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D)\bigr)$$

Similarly, if we denote the preimage of the marked points by $\widetilde{\Sigma}$, then $\mathcal{T}_{C/\mathbb{K}}(-\Sigma)\cong\nu_\ast(\mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D-\widetilde{\Sigma}))$.
:::

Indeed, the second isomorphism is obtained from the first by adding the vanishing condition at the marked points. Taking global sections, we have

$$T^0(C,p_\bullet)\cong H^0\bigl(C,\nu_\ast\mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D-\widetilde{\Sigma})\bigr)=H^0\bigl(\widetilde{C},\mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D-\widetilde{\Sigma})\bigr)$$

where the last equality holds because $H^0(C,\nu_\ast\mathcal{F})=H^0(\widetilde{C},\mathcal{F})$ by definition of the pushforward. Thus infinitesimal automorphisms are computed as derivations on the normalization that vanish at all preimages of the nodes and at the marked points.

In the standard language of deformation theory, this calculation finds the tangent space of the automorphism group of a nodal curve, or more generally of a prestable curve. ([\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 5](/en/math/scheme_theory/deformation_theory#thm5){: data-lid="u7v2l" }) Let $G=\Aut(C,p_\bullet)$ be this automorphism group and $e$ its identity element. The elements of the tangent space $T_eG$ at the identity are the $\mathbb{K}[\epsilon]$-valued points $\Spec\mathbb{K}[\epsilon]\rightarrow G$ that send the closed point to the identity. ([\[Schemes\] §From Varieties to Schemes, ⁋Example 4](/en/math/scheme_theory/from_varieties_to_schemes#ex4){: data-lid="jhbqv" }) Intuitively, such a point is a family of automorphisms that restricts to the identity map on the central fiber, and from this we obtain the identification

$$T_eG\cong T^0(C,p_\bullet)\cong H^0\bigl(\widetilde{C},\mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D-\widetilde{\Sigma})\bigr)$$

By the calculation above, every such automorphism is locally of the form $f\mapsto f+\epsilon v(f)$. Since the derivation $v$ is a vector field on the smooth curve $\widetilde{C}$, this expression says that the directions in which an automorphism can move infinitesimally away from the identity are represented by vector fields on the normalization.

Let us rephrase the calculations so far in the language of [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 12](/en/math/scheme_theory/deformation_theory#thm12){: data-lid="6chlh" }. This will allow us to glue the local calculations in the preceding propositions into deformations of the entire curve, and also to compute $T^2$, where the obstructions to higher-order deformations lie. For convenience, set $\LL_C=\LL_{C/\mathbb{K}}$ and $\Omega_C=\Omega_{C/\mathbb{K}}$. In the absence of marked points, the spaces

$$T^i(C)=\Ext^i_C(\LL_C,\mathcal{O}_C)$$

given by this theorem have the following geometric interpretations for $i=0,1,2$.

- $T^1(C)$ measures the isomorphism classes of flat families over $\Spec\mathbb{K}[\epsilon]$ whose central fiber is $C$, namely the first-order deformations of $C$. Here, the trivial deformation $C\times\Spec\mathbb{K}[\epsilon]$ corresponds to $0$.
- $T^0(C)$ measures the automorphisms of the trivial deformation that restrict to the identity on the central fiber, namely the infinitesimal automorphisms of $C$. As we saw earlier, these are locally of the form $f\mapsto f+\epsilon v(f)$, so $T^0(C)$ is the space of global vector fields on $C$, and it is the tangent space of $\Aut(C)$ at the identity.
- $T^2(C)$ controls the obstruction to extending such deformations to higher order.

In general, $\LL_C$ is a complex with terms in degrees $0$ and above, and for a general singular scheme there is no way to transfer the information contained in this complex to $\Omega_C$. For nodal curves, however, $\LL_C$ is quasi-isomorphic to $\Omega_C$ placed in degree $0$. As we will see below, this is because the local model of a node is a hypersurface and is reduced. To verify this, we first define a map $\LL_C\rightarrow H_0(\LL_C)$ as the quotient map $(\LL_C)_0\rightarrow H_0(\LL_C)$ in degree $0$ and as $0$ in all other degrees. One can verify that this map is well defined, independently of the choice of complex representing $\LL_C$. Furthermore, as we saw just before [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Proposition 10](/en/math/scheme_theory/deformation_theory#prop10){: data-lid="cj6r9" }, we have $H_0(\LL_C)=\Omega_C$, so this map is a morphism $\LL_C\rightarrow\Omega_C$, which by definition is an isomorphism on $H_0$.

We claim that moreover $H_i(\LL_C)=0$ for all $i\geq1$. Since this is a local condition, it suffices to check it in a neighborhood of each point. In a neighborhood of a smooth point of $C$, the cotangent complex is quasi-isomorphic to the single locally free sheaf $\Omega_C$, as in the proof of [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Proposition 10](/en/math/scheme_theory/deformation_theory#prop10){: data-lid="xoabf" }, so there is nothing more to show. The only possible problem is near the nodes. There $C$ is étale-locally given by the local model $R=\mathbb{K}[\x,\y]/(\x\y)$, and since the cotangent complex is compatible with pullback along étale morphisms, it suffices to check the claim on $R$. Since $R$ is the quotient of $\mathbb{K}[\x,\y]$ by a single nonzerodivisor, it is a local complete intersection ([\[Schemes\] §Complete Intersections, ⁋Definition 1](/en/math/scheme_theory/complete_intersections#def1){: data-lid="9arnl" }), and hence, as we saw in [\[Schemes\] §Deformation Theory and the Cotangent Complex, §§Naive Cotangent Complex and Smoothness](/en/math/scheme_theory/deformation_theory#naive-cotangent-complex-and-smoothness){: data-lid="mc2dh" }, $\LL_R$ is quasi-isomorphic to the naive cotangent complex $\NL_R$ associated with the presentation $\mathbb{K}[\x,\y]\rightarrow R$. Since the conormal module $(\x\y)/(\x\y)^2$ of this presentation is a free $R$-module with the class of $\x\y$ as a basis, substituting $f=\x\y$ into the Jacobian calculation given there yields

$$\LL_R\simeq \NL_R\cong\Bigl[\at{1}{R}\overset{\bar{d}}{\rightarrow}\at{0}{R\dd{\x}\oplus R\dd{\y}}\Bigr],\qquad\bar{d}(1)=\y\dd{\x}+\x\dd{\y}$$

All that remains is to show that $H_1(\NL_R)=\ker\bar{d}$ is $0$. If

$$\bar{d}(c)=c(\y\dd{\x}+\x\dd{\y})=0$$

then since $R\dd{\x}\oplus R\dd{\y}$ is free, we have $c\y=c\x=0$. As we saw earlier,

$$\ann(\y)=(\x),\qquad \ann(\x)=(\y)$$

and since $(\x)\cap(\y)=0$, we have $c=0$. Moreover, since $\NL_R$ has terms only in degrees $0$ and $1$, we also have $H_i(\LL_R)=0$ for $i\geq2$. We have thus verified that $H_i(\LL_C)=0$ for $i\geq1$ both near smooth points and near nodes, so $\LL_C\rightarrow\Omega_C$ is a quasi-isomorphism. Since $T^i(C)=\Ext^i_C(\LL_C,\mathcal{O}_C)$ and $\mathcal{T}^q_{C/\mathbb{K}}=\sExt^q(\LL_C,\mathcal{O}_C)$ are by definition objects of the derived category $D(\mathcal{O}_C)$, we may now replace $\LL_C$ by $\Omega_C$ when computing them. That is,

$$T^i(C)=\Ext^i_C(\Omega_C,\mathcal{O}_C),\qquad\mathcal{T}^q_{C/\mathbb{K}}=\sExt^q(\Omega_C,\mathcal{O}_C)$$

Here $\mathcal{T}^q_{C/\mathbb{K}}$ is the local data of [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 13](/en/math/scheme_theory/deformation_theory#thm13){: data-lid="6d3kc" }, and in particular $\mathcal{T}^0_{C/\mathbb{K}}$ is the $\mathcal{T}_{C/\mathbb{K}}$ calculated earlier.

Since the marked points lie on the smooth locus, $\mathcal{O}_C(\Sigma)$ is a line bundle. We now compute the sheaf Ext of the twist $\Omega_C(\Sigma)=\Omega_C\otimes\mathcal{O}_C(\Sigma)$ of $\Omega_C$ by this line bundle. We will show that

$$\sHom(\Omega_C(\Sigma),\mathcal{O}_C)=\mathcal{T}_{C/\mathbb{K}}(-\Sigma),\qquad\sExt^1(\Omega_C(\Sigma),\mathcal{O}_C)=\bigoplus_{p\in\Sing C}T_p^1,\qquad\sExt^q(\Omega_C(\Sigma),\mathcal{O}_C)=0\quad(q\geq2)$$

In a neighborhood of a smooth point, $\Omega_C(\Sigma)=\Omega_C\otimes\mathcal{O}_C(\Sigma)$ is a line bundle, so $\sExt^q=0$ for $q\geq1$, and $\sHom$ is its dual $\mathcal{T}_{C/\mathbb{K}}\otimes\mathcal{O}_C(-\Sigma)=\mathcal{T}_{C/\mathbb{K}}(-\Sigma)$, namely the sheaf of infinitesimal automorphisms preserving the marked points. The nontrivial part is near the nodes. Since the marked points are away from the nodes, we have $\Omega_C(\Sigma)=\Omega_C$ there, and as before, it suffices to compute $\Ext^q_R(\Omega_R,R)$ in the local model $R=\mathbb{K}[\x,\y]/(\x\y)$. Since we showed above that $\bar{d}$ is injective,

$$0\rightarrow R\overset{\bar{d}}{\rightarrow}R\dd{\x}\oplus R\dd{\y}\rightarrow\Omega_R\rightarrow0$$

is a two-term free resolution of $\Omega_R$. Applying $\Hom_R(-,R)$, we can compute $\Ext^q_R(\Omega_R,R)$ as the $q$-th cohomology of the complex

$$\at{0}{\Hom_R(R\dd{\x}\oplus R\dd{\y},R)}\overset{\bar{d}^\ast}{\rightarrow}\at{1}{\Hom_R(R,R)}$$

In particular, it is $0$ for $q\geq 2$, so there is no local obstruction near the nodes either. An element of the left term of the above complex is determined by its values $(a,b)$ on $\dd{\x}$, $\dd{\y}$, and an element of the right term by its value on $1$. Since $\bar{d}(1)=\y\dd{\x}+\x\dd{\y}$, we can write $\bar{d}^\ast$ as

$$R^2\rightarrow R,\qquad(a,b)\mapsto a\y+b\x$$

We can now compute the cohomology directly from this explicit map. The degree $0$ cohomology $\ker\bar{d}^\ast$ consists of the $(a,b)$ satisfying $a\y+b\x=0$. This is the same as the condition $v(\x\y)=\y a+\x b=0$ obtained for a derivation $v$ before [Proposition 4](#prop4){: data-lid="4akca" }, so $\Hom_R(\Omega_R,R)=\Der_\mathbb{K}(R,R)$, and we recover the sheaf $\mathcal{T}_{C/\mathbb{K}}$ of infinitesimal automorphisms in this neighborhood. The degree $1$ cohomology is $\coker\bar{d}^\ast$, and since the image of $\bar{d}^\ast$ is the ideal generated by $\x$ and $\y$, this is $R/(\x,\y)=\mathbb{K}$. This gives a $1$-dimensional space supported at the node, and by the identification $\mathcal{T}^1_{C/\mathbb{K}}=\sExt^1(\Omega_C,\mathcal{O}_C)$, it is precisely the deformation space $T_p^1$ of the node. In other words, when we examined the effect of the marked points on $T^0$ and $T^1$ separately, we were computing the sheaf Ext of $\Omega_C(\Sigma)$.

In fact, $\Omega_C(\Sigma)$ is the object that measures deformations in the presence of marked points. To see this, first consider the short exact sequence

$$0\rightarrow\Omega_C\rightarrow\Omega_C(\Sigma)\rightarrow\bigoplus_{j=1}^n\kappa(p_j)\rightarrow0$$

Applying $\Hom_C(-,\mathcal{O}_C)$ to this, we obtain the long exact sequence

$$0\rightarrow\Ext^0_C(\Omega_C(\Sigma),\mathcal{O}_C)\rightarrow\Ext^0_C(\Omega_C,\mathcal{O}_C)\rightarrow\bigoplus_{j=1}^nT_{p_j}C\rightarrow\Ext^1_C(\Omega_C(\Sigma),\mathcal{O}_C)\rightarrow\Ext^1_C(\Omega_C,\mathcal{O}_C)\rightarrow0$$

and the isomorphism $\Ext^2_C(\Omega_C(\Sigma),\mathcal{O}_C)\cong\Ext^2_C(\Omega_C,\mathcal{O}_C)$. Here, we used the isomorphism

$$\Ext^q_C(\kappa(p_j),\mathcal{O}_C)\cong\begin{cases}T_{p_j}C&q=1\\0&q\neq1\end{cases}$$

On the other hand, if we trace the process of forgetting the marked points directly in terms of deformations, we obtain the exact sequence

$$0\rightarrow T^0(C,p_\bullet)\rightarrow T^0(C)\rightarrow\bigoplus_{j=1}^nT_{p_j}C\rightarrow T^1(C,p_\bullet)\rightarrow T^1(C)\rightarrow0$$

Here $T^0(C)\rightarrow\bigoplus_{j=1}^nT_{p_j}C$ sends a vector field to its values at the points $p_j$, $\bigoplus_{j=1}^nT_{p_j}C\rightarrow T^1(C,p_\bullet)$ moves only the marked points while leaving the curve fixed, and $T^1(C,p_\bullet)\rightarrow T^1(C)$ forgets the marked points. We compare this with the long exact sequence above. We have $T^0(C,p_\bullet)=\Ext^0_C(\Omega_C(\Sigma),\mathcal{O}_C)$ and $T^i(C)=\Ext^i_C(\Omega_C,\mathcal{O}_C)$, and the evaluation maps also agree, so the remaining two terms $T^1(C,p_\bullet)$ and $\Ext^1_C(\Omega_C(\Sigma),\mathcal{O}_C)$ have the same dimension and are in fact canonically isomorphic. That is, the long exact sequence above expresses the process of forgetting the marked points in terms of $\Ext$. Accordingly, from now on we write $T^i(C,p_\bullet)=\Ext^i_C(\Omega_C(\Sigma),\mathcal{O}_C)$ for $i=0,1,2$. For $i=2$, this is equal to $T^2(C)$ by the isomorphism above.

## Dimension Computation

The deformation space $T^1(C,p_\bullet)$ represents the directions in which the point given by a marked prestable curve $(C,p_\bullet)$ can move to neighboring points, so it plays the role of a tangent space to the space of prestable curves. We must, however, subtract the degrees of freedom $T^0(C,p_\bullet)$ of the infinitesimal automorphisms, which represent the same point, and our goal is to compute this difference.

For this we need a cohomology vanishing result for prestable curves. Choose a projective embedding $C\subseteq\mathbb{P}^N$ and a linear subspace $\Lambda=H_1\cap H_2$ of codimension $2$ that does not meet $C$. Then each $U_i=C\setminus H_i$ is affine and $U_1\cup U_2=C$, so computing the sheaf cohomology of any quasi-coherent sheaf $\mathcal{F}$ on $C$ by Čech cohomology shows that $H^i(C, \mathcal{F})=0$ in degrees $2$ and above. Using this, we can show the following.

::: Theorem 5
Let $(C, p_\bullet)$ be a prestable curve with $n$ marked points, and let $\Sing C$ be the set of nodes of $C$. Then there is an exact sequence

$$0 \rightarrow H^1\bigl(C, \mathcal{T}_{C/\mathbb{K}}(-\Sigma)\bigr) \rightarrow T^1(C, p_\bullet) \rightarrow \bigoplus_{p\in\Sing C}\mathbb{K} \rightarrow 0$$

and moreover $T^0(C, p_\bullet)=H^0(C, \mathcal{T}_{C/\mathbb{K}}(-\Sigma))$.
:::
::: Proof
As computed earlier, the marked points twist the automorphism sheaf by $(-\Sigma)$, but do not change the local deformation space $T_p^1$ of the nodes. Therefore, from [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 13](/en/math/scheme_theory/deformation_theory#thm13){: data-lid="940xu" }, we obtain

$$0\rightarrow H^1\bigl(C,\mathcal{T}_{C/\mathbb{K}}(-\Sigma)\bigr)\rightarrow T^1(C,p_\bullet)\rightarrow\bigoplus_{p\in\Sing C}T_p^1\rightarrow H^2\bigl(C,\mathcal{T}_{C/\mathbb{K}}(-\Sigma)\bigr)$$

where the last term is $0$ by the vanishing above. Also, by [Proposition 3](#prop3){: data-lid="8ouk8" }, we have $T_p^1\cong\mathbb{K}$, which gives the desired short exact sequence. The last claim is the degree $0$ part of this long exact sequence.
:::

Intuitively, this exact sequence splits the deformations of a prestable curve into two layers. The left term represents the freedom to deform the components of the normalization, together with the positions on them of the preimages of the nodes and of the marked points, while preserving the local models of all nodes. The right term represents the freedom to choose which nodes to smooth. Our key claim is then the following.

::: Corollary 6
For a prestable curve $(C, p_\bullet)$ of genus $g$ with $n$ marked points, we have

$$\dim T^1(C, p_\bullet)-\dim T^0(C, p_\bullet)=3g-3+n$$
:::
::: Proof
For convenience, write $\mathcal{H}=\mathcal{T}_{C/\mathbb{K}}(-\Sigma)$, and let $d$ be the number of nodes of $C$. Then by [Theorem 5](#thm5){: data-lid="c3l1e" },

$$\dim T^1=h^1(\mathcal{H})+d,\qquad \dim T^0=h^0(\mathcal{H})$$

so the value to be computed is $d-\rchi(C, \mathcal{H})$. Now by [Proposition 4](#prop4){: data-lid="arwum" } and [\[Schemes\] §Sheaf Cohomology of Schemes, ⁋Corollary 4](/en/math/scheme_theory/sheaf_cohomology_of_schemes#cor4){: data-lid="tpsgt" },

$$\rchi(C, \mathcal{H})=\rchi\bigl(\widetilde{C}, \mathcal{T}_{\widetilde{C}/\mathbb{K}}(-D-\widetilde{\Sigma})\bigr)$$

We compute the right-hand side component by component. Applying [\[Algebraic Varieties\] §The Riemann–Roch Theorem for Curves, ⁋Proposition 3](/en/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="khrzv" } to the canonical divisor $K_{\widetilde{C}_j}$ of a component $\widetilde{C}_j$ of genus $g_j$, we obtain $\deg\omega_{\widetilde{C}_j}=2g_j-2$. Therefore, $\mathcal{T}_{\widetilde{C}_j/\mathbb{K}}\cong\omega_{\widetilde{C}_j}^\vee$ is a line bundle of degree $2-2g_j$. If $s_j$ is the number of points of $D+\widetilde{\Sigma}$ lying on this component, then the twisted line bundle has degree $2-2g_j-s_j$, and by the same proposition,

$$\rchi\bigl(\widetilde{C}_j, \mathcal{T}_{\widetilde{C}_j/\mathbb{K}}(-D-\widetilde{\Sigma})\bigr)=(2-2g_j-s_j)+1-g_j=3-3g_j-s_j$$

Since each node contributes two preimages and each marked point contributes one, we have $\sum_js_j=2d+n$. Summing over the $c$ components, we get

$$\rchi(C, \mathcal{H})=\sum_{j=1}^c(3-3g_j-s_j)=3c-3\sum_jg_j-2d-n$$

Substituting $\sum_jg_j=g-d+c-1$ from [Proposition 2](#prop2){: data-lid="b8s52" }, we obtain

$$\rchi(C, \mathcal{H})=3c-3(g-d+c-1)-2d-n=-3g+d+3-n$$

which gives the desired result.
:::

The key point of this calculation is that the right-hand side does not depend on $d$ and $c$. Creating one more node adds one local deformation, but reduces the freedom in gluing by the same amount, so the difference between the two dimensions is determined solely by the topological data $g$ and $n$ of the curve.

## Vanishing of Obstructions

We saw above that $T^1(C,p_\bullet)$ plays the role of the tangent space to the space of prestable curves. If the stack is smooth, its dimension is $\dim T^1(C,p_\bullet)-\dim T^0(C,p_\bullet)$. In general, however, moduli spaces are very singular, so we cannot expect smoothness. To verify it, we therefore examine whether a given deformation can always be extended further over thicker bases. For this purpose, we replace $\mathbb{K}[\epsilon]$ with a general local Artin $\mathbb{K}$-algebra $A$ with residue field $\mathbb{K}$.

For a local Artin $\mathbb{K}$-algebra $A$, a *deformation* of $(C,p_\bullet)$ over $A$ consists of a flat proper family $\pi_A:\mathcal{C}_A\rightarrow\Spec A$, an identification $\mathcal{C}_A\times_{\Spec A}\Spec\mathbb{K}\cong C$ of the central fiber, and mutually disjoint sections $\sigma_{j,A}:\Spec A\rightarrow\mathcal{C}_A$ restricting to $p_j$ under this identification. The first-order deformations discussed earlier are the special case $A=\mathbb{K}[\epsilon]$. To extend such a deformation along a surjection $A'\rightarrow A$ is to find a deformation over $A'$ together with an isomorphism

$$\mathcal{C}_{A'}\times_{\Spec A'}\Spec A\cong\mathcal{C}_A$$

that preserves the identification of the central fiber and the marked sections. In other words, we add higher-order data while keeping the deformation already given.

Let $J$ be the kernel of the surjection $A'\rightarrow A$ above, and let $\mathfrak{m}$ be the maximal ideal of $A'$. Since $A'$ is a local Artin ring, we have $\mathfrak{m}^N=0$ for some $N$, and therefore this surjection factors as

$$A'=A'/\mathfrak{m}^NJ\rightarrow\cdots\rightarrow A'/\mathfrak{m}J\rightarrow A'/J=A$$

The kernel $\mathfrak{m}^rJ/\mathfrak{m}^{r+1}J$ at each stage is annihilated by the maximal ideal of the source ring, so it suffices to show that deformations extend along surjections $A'\rightarrow A$ whose kernel $I$ satisfies $\mathfrak{m}_{A'}I=0$. In this case $I^2=0$, so $A'\rightarrow A$ is a square-zero extension, and we can apply [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 12](/en/math/scheme_theory/deformation_theory#thm12){: data-lid="cmkkl" }. The coefficient sheaf is $\mathcal{O}_C\otimes_\mathbb{K}I$ on the central fiber, so by flat base change and $L_C\simeq\Omega_C$, the obstruction lies in

$$\ob(\mathcal{C}_A/A')\in\Ext^2_C(\Omega_C,\mathcal{O}_C\otimes_\mathbb{K}I)\cong T^2(C)\otimes_\mathbb{K}I$$

and it vanishes if and only if an extension exists. Once the curve has been extended, the marked sections always extend by smoothness near $p_j$, so what we need to show is that $T^2(C)\cong\Ext^2_C(\Omega_C(\Sigma),\mathcal{O}_C)$ is $0$. To verify this, we look at the total degree $2$ part of the spectral sequence

$$E_2^{p,q}=H^p\bigl(C,\sExt^q(\Omega_C(\Sigma),\mathcal{O}_C)\bigr)\Rightarrow\Ext^{p+q}_C(\Omega_C(\Sigma),\mathcal{O}_C)$$

given by [\[Sheaf Theory\] §Derived Category of Sheaves and Derived Functors, ⁋Corollary 11](/en/math/sheaf_theory/derived_category_of_sheaves#cor11){: data-lid="r5mnh" }, and obtain the following.

::: Proposition 7
For a prestable curve $(C,p_\bullet)$ with $n$ marked points, we have $\Ext^2_C(\Omega_C(\Sigma),\mathcal{O}_C)=0$. Therefore, deformations of $(C,p_\bullet)$ are *unobstructed*. 
:::
::: Proof
As we saw before [Theorem 5](#thm5){: data-lid="suizo" }, the cohomology of any quasi-coherent sheaf on $C$ vanishes in degrees $2$ and above, so 

$$E_2^{2,0}=H^2\bigl(C,\sExt^0(\Omega_C(\Sigma),\mathcal{O}_C)\bigr)=H^2(C,\mathcal{T}_{C/\mathbb{K}}(-\Sigma))=0$$

Also, we verified there that $\sExt^1(\Omega_C(\Sigma),\mathcal{O}_C)$ is a skyscraper sheaf supported at the nodes, so its higher cohomology vanishes and 

$$E_2^{1,1}=H^1\bigl(C,\sExt^1(\Omega_C(\Sigma),\mathcal{O}_C)\bigr)=0$$

and finally, since $\sExt^2(\Omega_C(\Sigma),\mathcal{O}_C)=0$, we have $E_2^{0,2}=0$. Since all $E_2$ terms of total degree $2$ are $0$, we have $\Ext^2_C(\Omega_C(\Sigma),\mathcal{O}_C)=0$.
:::

Consider the formal neighborhood of the point $[(C,p_\bullet)]$. It is given by a complete local $\mathbb{K}$-algebra $S$ with residue field $\mathbb{K}$. Intuitively, $S/\mathfrak{m}_S^{k+1}$ is the $k$-th infinitesimal neighborhood of the point, that is, the point thickened only up to order $k$. Since $S$ is the inverse limit of these, working with $S$ means letting the order increase and passing to the limit, so that all orders are seen at once. Now suppose that for each $k$ we are given a $k$-th order deformation $\mathcal{C}_k$ of $(C,p_\bullet)$ over $S/\mathfrak{m}_S^{k+1}$. If these are compatible with the inverse system, that is, if the base change of $\mathcal{C}_{k+1}$ to $S/\mathfrak{m}_S^{k+1}$ is isomorphic to $\mathcal{C}_k$ as a deformation, then we call them a *formal deformation* over $S$. For example, if $S=\mathbb{K}[[\t]]$, this is a collection of compatible families obtained by extending successively to higher order in $\t$. If $S$ is a local Artin $\mathbb{K}$-algebra, then $S/\mathfrak{m}_S^{k+1}=S$ for sufficiently large $k$, so a formal deformation over $S$ is simply a deformation over $S$. That is, a deformation over a local Artin $\mathbb{K}$-algebra is the special case of a formal deformation in which the thickness is required to be finite.

Now fix a complete local $\mathbb{K}$-algebra $R$ with residue field $\mathbb{K}$. A formal deformation $\mathcal{X}$ over $R$ is said to be *versal* if every formal deformation arises as a pullback of $\mathcal{X}$. More precisely, we require that any formal deformation over any complete local $\mathbb{K}$-algebra $S$ with residue field $\mathbb{K}$ can be obtained by pulling back $\mathcal{X}$ along some local homomorphism $R\rightarrow S$, and additionally that this local homomorphism is *uniquely* determined when $S=\mathbb{K}[\epsilon]$. Intuitively, a local homomorphism $R\rightarrow\mathbb{K}[\epsilon]$ is a tangent vector of $R$, and since the deformations over $\mathbb{K}[\epsilon]$ form $T^1(C, p_\bullet)$, this condition identifies the tangent space of $R$ with $T^1(C, p_\bullet)$. 

It is known that $(C,p_\bullet)$ has a versal formal deformation. Intuitively, with $N=\dim T^1(C,p_\bullet)$, we take coordinates $\s_1,\ldots,\s_N$ corresponding to a basis of $T^1(C,p_\bullet)$, start from the first-order deformation over $\mathbb{K}[[\s_1,\ldots,\s_N]]/(\s_1,\ldots,\s_N)^2$, and extend it order by order. By [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Theorem 12](/en/math/scheme_theory/deformation_theory#thm12){: data-lid="lqfm6" }, the obstruction to extension at each step is controlled by $T^2(C)$, so to extend we must impose relations among $\s_1,\ldots,\s_N$ that make these obstructions vanish. If $J$ is the ideal generated by these relations, the result is

$$R\cong\mathbb{K}[[\s_1,\ldots,\s_N]]/J\tag{$\ast$}$$

where the number of relations required is at most $\dim T^2(C)$. In our case, $T^2(C)=0$ by [Proposition 7](#prop7){: data-lid="ctbij" }, so $J=0$ and hence $R\cong\mathbb{K}[[\s_1,\ldots,\s_N]]$. This means that the formal neighborhood of the point $[(C,p_\bullet)]$ is smooth. ([\[Commutative Algebra\] §Regular Local Rings, ⁋Proposition 4](/en/math/commutative_algebra/regular_local_rings#prop4){: data-lid="v5ayc" }, [\[Schemes\] §Smooth and Étale Morphisms, ⁋Definition 1](/en/math/scheme_theory/smooth_and_etale_morphisms#def1){: data-lid="fzprr" }) We call this $R$ the *versal base* of $(C,p_\bullet)$. In particular, if $T^0(C,p_\bullet)=0$, the above local homomorphism is unique not only for $S=\mathbb{K}[\epsilon]$ but for all $S$, and in this case we call the versal formal deformation *universal*. 

## Moduli Stack of Prestable Curves

The calculations so far were carried out in a neighborhood of a single curve $(C,p_\bullet)$, that is, over its versal base. Since the argument applies to any prestable curve $(C,p_\bullet)$, however, the moduli of prestable curves should be smooth at every point. To define this moduli space, it suffices to specify the families over an arbitrary scheme $T$. ([\[Stacks\] §Moduli Spaces, ⁋Definition 1](/en/math/stacks/moduli_spaces#def1){: data-lid="lvrdq" })

::: Definition 8
A *prestable curve* of genus $g$ with $n$ marked points over a scheme $T$ is a pair consisting of a flat proper morphism $\pi:\mathcal{C}\rightarrow T$ and sections $\sigma_1,\ldots,\sigma_n:T\rightarrow\mathcal{C}$ such that for each geometric point $\bar{t}$ of $T$, the fiber $(\mathcal{C}_{\bar{t}},\sigma_1(\bar{t}),\ldots,\sigma_n(\bar{t}))$ is a prestable curve of genus $g$ with $n$ marked points. We denote by $\mathfrak{M}_{g,n}$ the moduli functor that assigns to each scheme $T$ the groupoid of these curves and the $T$-isomorphisms between them that preserve the sections.
:::

It is well known that this moduli functor is an algebraic stack locally of finite type, that is, a moduli stack in the sense of [\[Stacks\] §Moduli Spaces, ⁋Definition 6](/en/math/stacks/moduli_spaces#def6){: data-lid="fvex6" }. An object of $\mathfrak{M}_{g,n}$ over $\Spec\mathbb{K}$ is a prestable curve in the sense of [Definition 1](#def1){: data-lid="9o4n7" }. Its stabilizer is the automorphism group $\Aut(C,p_\bullet)$, whose tangent space, as we saw earlier, is $T^0(C,p_\bullet)$. Also, a deformation of $(C,p_\bullet)$ over $A$ is a morphism $\Spec A\rightarrow\mathfrak{M}_{g,n}$ together with an identification of the central fiber with $(C,p_\bullet)$. An algebraic stack is smooth at a point if and only if the versal base at that point is a power series ring. Since we showed in the previous section that the versal base at each point $[(C,p_\bullet)]$ is a power series ring, $\mathfrak{M}_{g,n}$ is smooth. Therefore, the following holds.

::: Theorem 9
$\mathfrak{M}_{g,n}$ is a smooth algebraic stack of dimension $3g-3+n$.
:::
::: Proof
As we saw above, $\mathfrak{M}_{g,n}$ is a smooth algebraic stack locally of finite type, so it suffices to prove the claim about the dimension. Choose a smooth atlas $W\rightarrow\mathfrak{M}_{g,n}$ around the point representing $(C,p_\bullet)$ and a closed point $w\in W$ lying over this point. The dimension at this point is given by $\dim_wW-r$, where $r$ is the relative dimension of $W\rightarrow\mathfrak{M}_{g,n}$ at $w$. ([\[Stacks\] §Algebraic Stacks, ⁋Definition 6](/en/math/stacks/algebraic_stacks#def6){: data-lid="5ac8a" }) The fiber $W_0=W\times_{\mathfrak{M}_{g,n}}\Spec\mathbb{K}$ over the point $\Spec\mathbb{K}\rightarrow\mathfrak{M}_{g,n}$ representing $(C,p_\bullet)$ is a smooth scheme of dimension $r$, and at the point corresponding to $w$ there is an exact sequence of tangent spaces

$$0\rightarrow T^0(C,p_\bullet)\rightarrow T_wW_0\rightarrow T_wW\rightarrow T^1(C,p_\bullet)\rightarrow0$$

Here a point of $W_0$ can be regarded as a pair consisting of a point of $W$ and an isomorphism identifying the curve over it with $(C, p_\bullet)$. The first map $T^0\rightarrow T_wW_0$ changes this identification by an infinitesimal automorphism, the second is the differential of the map $W_0\rightarrow W$ forgetting the identification, and the third sends a tangent vector $\Spec\mathbb{K}[\epsilon]\rightarrow W$ of $W$ to the first-order deformation obtained by pulling back the family over $W$ along it. From this exact sequence we obtain

$$\dim_wW-r=\dim T_wW-\dim T_wW_0=\dim T^1(C,p_\bullet)-\dim T^0(C,p_\bullet)=3g-3+n$$

where the last equality follows from [Corollary 6](#cor6){: data-lid="a0i84" }.
:::

In the proof above, $T^0(C,p_\bullet)$ appeared as the space of infinitesimal automorphisms changing the identification, that is, as the tangent space of the stabilizer of the point $[(C,p_\bullet)]$. Thus the stabilizer is not unramified at points where $T^0(C,p_\bullet)\neq0$, and hence $\mathfrak{M}_{g,n}$ is not, in general, a Deligne–Mumford stack. ([\[Stacks\] §Algebraic Stacks, ⁋Definition 6](/en/math/stacks/algebraic_stacks#def6){: data-lid="z8p7i" })

## Smoothing parameter

We saw above that, by [Proposition 7](#prop7){: data-lid="wetkp" }, the versal base in ($\ast$) can be written as

$$R\cong\mathbb{K}[[\s_1,\ldots,\s_N]]$$

By definition, each coordinate of $R$ represents a direction in which the prestable curve deforms, but $\s_1,\ldots, \s_N$ were merely chosen to correspond to a basis of $T^1(C,p_\bullet)$ and carried no geometric meaning.

In this section, we examine these directions in more detail. Specifically, for each node $p$ we define a smoothing parameter $\t_p$ that measures how much the node is smoothed, as in [§§Deformations of Semistable Curves](#deformations-of-semistable-curves){: data-lid="9wb6j" }. We then show that these parameters are independent of one another in $R$, so that they can be taken as some of the coordinates $\s_1,\ldots, \s_N$ above.

The complete local ring of $C$ at a node $p$ is the completion of the local model $\mathbb{K}[\x,\y]/(\x\y)$ of a node seen earlier, and is given by

$$\widehat{\mathcal{O}}_{C,p}\cong\mathbb{K}[[\u,\v]]/(\u\v)$$

Here $\u$ and $\v$ are coordinates on the branches containing the two preimages of the node in the normalization, respectively. As in the definition of deformations above, a deformation of $\widehat{\mathcal{O}}_{C,p}$ over a local Artin $\mathbb{K}$-algebra $A$ is a pair consisting of a flat $A$-algebra $B$ and an identification $B\otimes_A\mathbb{K}\cong\widehat{\mathcal{O}}_{C,p}$ on each fiber. By [Proposition 3](#prop3){: data-lid="p1den" }, the space $T_p^1$ of first-order deformations is $1$-dimensional, and just before that proposition we saw that its elements can be written in the form $\u\v=c\epsilon$.

The versal formal deformation of the node is given by the family

$$\mathbb{K}[[\u,\v,\t]]/(\u\v-\t)$$

over $\mathbb{K}[[\t]]$. Indeed, for a suitable choice of coordinates, any formal deformation of $\widehat{\mathcal{O}}_{C,p}$ over a complete local $\mathbb{K}$-algebra $S$ with residue field $\mathbb{K}$ is of the form $S[[\u,\v]]/(\u\v-f)$ for some $f\in\mathfrak{m}_S$. To see this, note that such a deformation is cut out by a single equation lifting $\u\v$. If we organize this equation by order in $\mathfrak{m}_S$, then at each order the part of the error term of the form $\u a+\v b$ is absorbed by changing the coordinates to $\u+b$ and $\v+a$, and only the constant term remains. This repeats at each order the calculation in [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Example 6](/en/math/scheme_theory/deformation_theory#ex6){: data-lid="orqq8" }, where a first-order deformation $\u\v=\epsilon h$ was determined by $h(0)$ alone. That is, any formal deformation is the pullback of the family above along the local homomorphism $\t\mapsto f$, and if $S=\mathbb{K}[\epsilon]$, this homomorphism $\t\mapsto c\epsilon$ is uniquely determined by the element $\u\v=c\epsilon$ of $T_p^1$.

Now, restricting the versal formal deformation of $(C,p_\bullet)$ to a neighborhood of the node $p$ yields a formal deformation of $\widehat{\mathcal{O}}_{C,p}$ over $R$. By the versality above, this is the pullback of the versal family of the node along some local homomorphism $\mathbb{K}[[\t]]\rightarrow R$. We write $\t_p\in\mathfrak{m}_R$ for the image of $\t$ under this homomorphism. The map between tangent spaces

$$T^1(C,p_\bullet)\rightarrow\bigoplus_{p\in\Sing C}T_p^1$$

then restricts a deformation to the local deformations near the nodes, so it coincides with the right-hand map in [Theorem 5](#thm5){: data-lid="zx1zj" }, and hence is surjective. The following proposition says that this first-order information extends to the entire versal base.

::: Proposition 10
Let $(C,p_\bullet)$ be a prestable curve with $n$ marked points and $d$ nodes, let $R$ be its versal base, and let $N=\dim T^1(C,p_\bullet)$. Then for the elements $\t_p$ ($p\in\Sing C$) above and suitable $\s_1,\ldots,\s_{N-d}\in\mathfrak{m}_R$, we have

$$R=\mathbb{K}[[\{\t_p\}_{p\in\Sing C},\s_1,\ldots,\s_{N-d}]]$$

That is, the smoothing parameters $\t_p$ of the nodes can be taken as part of the coordinates of the versal base, and in these coordinates, the complete local ring of the versal family near the node $p$ is $R[[\u_p,\v_p]]/(\u_p\v_p-\t_p)$.
:::
::: Proof
The map between tangent spaces $T^1(C,p_\bullet)\rightarrow\bigoplus_pT_p^1$ is dual to the map between cotangent spaces, namely the map sending each $\t_p$ to its class in $\mathfrak{m}_R/\mathfrak{m}_R^2$. Therefore, the surjectivity of this map, given by [Theorem 5](#thm5){: data-lid="38w02" }, is equivalent to the classes of the $\t_p$ being linearly independent in $\mathfrak{m}_R/\mathfrak{m}_R^2$. Choose $\s_1,\ldots,\s_{N-d}\in\mathfrak{m}_R$ extending them to a basis. Since $R$ is a power series ring in $N$ variables, any $N$ elements whose classes form a basis of $\mathfrak{m}_R/\mathfrak{m}_R^2$ can be taken as the variables of $R$. The last claim follows from the definition of $\t_p$, by which the restriction near the node $p$ is the pullback of the local versal family $\mathbb{K}[[\u,\v,\t]]/(\u\v-\t)$ along $\t\mapsto\t_p$.
:::

By [Proposition 10](#prop10){: data-lid="s6m44" }, the nodes are smoothed independently of one another. Near each node $p$, the versal family is of the form $\u_p\v_p=\t_p$, and away from this node it is smooth like $C$, so the locus where $p$ remains a node without being smoothed is defined precisely by $\t_p=0$. Thus, the locus of curves having at least one node is given by

$$\prod_{p\in\Sing C}\t_p=0$$

This is a union of distinct coordinate hyperplanes, namely a normal crossings divisor, whose components correspond bijectively to the nodes of $C$. In particular, consider the locus $\{\t_p=0\}_{p\in\Sing C}$ where all the nodes of $C$ remain. Its tangent space is the kernel of the right-hand map in [Theorem 5](#thm5){: data-lid="7y4l8" }, namely $H^1(C,\mathcal{T}_{C/\mathbb{K}}(-\Sigma))$. This agrees with our interpretation of this term, after [Theorem 5](#thm5){: data-lid="i6j6b" }, as the deformations preserving the local models of all nodes.

For instance, the union of three lines $\y(\x^2-1)=0$ has two nodes $p=(1,0)$ and $q=(-1,0)$. The family

$$\y(\x^2-1)=\t_p(\x+1)+\t_q(\x-1)$$

takes the form $\u\v=\t_p$ near $p$ if we put $\u=\x-1$ and $\v=\y-\t_q/(\x+1)$, and the form $\u\v=\t_q$ near $q$ if we put $\u=\x+1$ and $\v=\y-\t_p/(\x-1)$. Hence $p$ remains a node over $\t_p=0$, $q$ remains a node over $\t_q=0$, and both nodes remain over the origin.

{% interactive Math/Gromov_Witten_Theory/Deformations_of_Nodal_Curves-3 width="32em" alt="The smoothing parameters of two nodes and the curve over them" %}

The results so far concern the versal base $R$. To lift this to the stack, we must pass through a smooth atlas $W\rightarrow\mathfrak{M}_{g,n}$. The issue is that a smooth atlas is a scheme that has *unfolded* the isomorphisms remembered by the stack, so there may be additional directions that do not change the isomorphism class of the curve. Therefore, at a point $w\in W$ representing $(C,p_\bullet)$, $\widehat{\mathcal{O}}_{W,w}$ can be larger than $R$, and we must check separately whether the $\t_p$ remain coordinates on $W$. To do so, we return to the proof of [Theorem 9](#thm9){: data-lid="iq442" }. By versality, the family over $W$ is the pullback of the versal formal deformation along some local homomorphism $R\rightarrow\widehat{\mathcal{O}}_{W,w}$. Since $T_wW\rightarrow T^1(C,p_\bullet)$ is surjective in the exact sequence of that proof, the same argument as in the proof of [Proposition 10](#prop10){: data-lid="ds93e" } shows that the variables of $R$ become part of the variables of $\widehat{\mathcal{O}}_{W,w}$. That is, the smoothing parameters $\t_p$ are part of the local coordinates on the smooth atlas as well, the locus of curves with nodes in $\mathfrak{M}_{g,n}$ is a normal crossings divisor, and the locus of curves with exactly $k$ nodes has codimension $k$.

The discussion above concerns the versal family, so to use it in practice, we must be able to compute on an arbitrary family. Suppose we are given a formal deformation of $(C,p_\bullet)$ over a complete local $\mathbb{K}$-algebra $S$ with residue field $\mathbb{K}$. By versality, it is the pullback of the versal formal deformation along a suitable local homomorphism $\phi:R\rightarrow S$, and the complete local ring at the node $p$ is $S[[\u,\v]]/(\u\v-\phi(\t_p))$. In particular, if a prestable curve over a scheme $T$ has $(C,p_\bullet)$ as its fiber over a closed point $t$, its completion at $t$ is a formal deformation over $\widehat{\mathcal{O}}_{T,t}$, so we can apply the above result with $S=\widehat{\mathcal{O}}_{T,t}$. Thus, where the node remains and how it is smoothed are determined by a single function $\phi(\t_p)\in\widehat{\mathcal{O}}_{T,t}$, the pullback of $\t_p$.

We now determine the normal bundle of the boundary divisor. By the above, the boundary consists of the loci $\{\t_p=0\}$. Consider the directions leading away from such a locus. Since $\t_p$ is the pullback of the coordinate of the versal base $\mathbb{K}[[\t]]$ of the node, the normal direction to $\{\t_p=0\}$ in the versal base is identified with $T_p^1$ via $T^1(C,p_\bullet)\rightarrow T_p^1$. That is, moving away from the boundary corresponds to smoothing the node $p$ to first order. If we measure the amount of smoothing by the number $c$ in $\u\v=c\epsilon$, the result depends on the coordinates. Indeed, under the change of coordinates $\u'=\lambda\u$, $\v'=\mu\v$, the same deformation is written as $\u'\v'=\lambda\mu c\epsilon$. This change is exactly cancelled by $\partial_{\u}\otimes\partial_{\v}=\lambda\mu(\partial_{\u'}\otimes\partial_{\v'})$, so sending the deformation $\u\v=c\epsilon$ to $c(\partial_{\u}\otimes\partial_{\v})$ yields a coordinate-independent isomorphism

$$T_p^1\cong T_{p'}\widetilde{C}\otimes T_{p''}\widetilde{C}$$

The same holds for general coordinates $\u'=\u\alpha(\u)$, $\v'=\v\beta(\v)$, since by [\[Schemes\] §Deformation Theory and the Cotangent Complex, ⁋Example 6](/en/math/scheme_theory/deformation_theory#ex6){: data-lid="j127z" } a first-order deformation is determined by the constant term alone, so only $\lambda=\alpha(0)$ and $\mu=\beta(0)$ matter. That is, the amount by which the node is smoothed can be measured by a tensor product of tangent vectors to the two branches. Since this isomorphism is canonical, the isomorphisms at the points of the boundary glue together to give the normal line bundle of the boundary component $\{\t_p=0\}$. Moreover, since exchanging the two branches does not change $\t_p$ in $\u\v=\t_p$, this does not depend on the order of the two branches either.

Finally, let us look at an example of how automorphisms act on the smoothing directions. An automorphism $\sigma$ of $(C,p_\bullet)$ acts on $T^1(C,p_\bullet)$ by sending a first-order deformation $(X,\iota)$ to $(X,\sigma\circ\iota)$, and $\sigma$ fixes an element of $T^1$ if and only if $\sigma$ extends to the deformation represented by that element.

::: Example 11
Let $C$ be the genus $2$ curve obtained from two elliptic curves $E_1$, $E_2$ by gluing their origins $p'$, $p''$ into a single node $p$, and assume that the characteristic of $\mathbb{K}$ is not $2$. Since the tangent sheaf of an elliptic curve is trivial, by [Proposition 4](#prop4){: data-lid="6wm2c" }, $\mathcal{T}_{C/\mathbb{K}}$ is the pushforward of $\mathcal{O}_{E_1}(-p')\oplus\mathcal{O}_{E_2}(-p'')$, where each summand satisfies $h^0=0$ and $h^1=1$. Therefore, by [Theorem 5](#thm5){: data-lid="qqbud" }, $T^0(C)=0$, and $T^1(C)$ consists of $2$ dimensions that deform $(E_1,p')$ and $(E_2,p'')$, respectively, and the $1$ dimension of $T_p^1$, which smooths the node.

Let $\sigma_1$ be the automorphism obtained by gluing the inversion $[-1]$ of $E_1$ and the identity map of $E_2$. Since a deformation of $(E_1,p')$ is a group scheme with origin $p'$, $[-1]$ extends over it, and therefore $\sigma_1$ acts trivially on the first $2$ dimensions. On the other hand, since $[-1]$ acts on $T_{p'}E_1$ by $-1$, $\sigma_1$ acts on $T_p^1\cong T_{p'}E_1\otimes T_{p''}E_2$ by $-1$. That is, $\sigma_1=\operatorname{diag}(1,1,-1)$, and since the same is true of the inversion $\sigma_2$ on the $E_2$ side, $\sigma_1\sigma_2$ acts trivially on $T^1(C)$.
:::

In this example $T^0(C)=0$, but $\sigma_1$ interchanges the deformation smoothing the node by $\epsilon$ and the one smoothing it by $-\epsilon$, so different directions in the versal base yield the same curve. The stack $\mathfrak{M}_{2,0}$ of [Theorem 9](#thm9){: data-lid="o3ctj" } remembers this redundancy through the stabilizer $\Aut(C)$.

---

**References**

**[HKK+]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.
