---
title: "Group Schemes"
description: "We define group schemes as group objects and show that this agrees with the description via the functor of points. We also cover the anti-equivalence between affine group schemes and commutative Hopf algebras, comodules, and torsors."
excerpt: "Group schemes, Hopf algebras, comodules, and torsors"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/group_schemes
sidebar: 
    nav: "scheme_theory-en"

date: 2026-08-27
weight: 28
translated_at: 2026-09-02T06:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-31T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now define *group schemes*, that is, group objects of $\Sch_{/S}$.

## Group Schemes

Classically, an algebraic group was defined as a variety equipped with a group structure whose multiplication and inversion are morphisms. ([\[Algebraic Varieties\] §Algebraic Groups, ⁋Definition 1](/en/math/algebraic_varieties/algebraic_groups#def1){: data-lid="c1bsq" }) To carry this over to schemes, we use the categorical product and terminal object of $\Sch_{/S}$; that is, we view $\Sch_{/S}$ as a cartesian monoidal category and consider its group objects.

::: Definition 1
A *group scheme* over a scheme $S$ is a group object of $\Sch_{/S}$. That is, a group scheme is an $S$-scheme $G$, with structure morphism $\vartheta: G \rightarrow S$, together with three $S$-morphisms

$$\mu_G: G\times_SG \rightarrow G,\qquad \iota_G: G \rightarrow G,\qquad \epsilon_G: S \rightarrow G$$

satisfying all the conditions of [\[Category Theory\] §Monoid Objects, ⁋Definition 3](/en/math/category_theory/monoid_objects#def3){: data-lid="o700d" }. A *homomorphism* between two group schemes $G, H$ is an $S$-morphism preserving this structure.
:::

[Definition 1](#def1){: data-lid="69byc" } describes a group scheme as a structure internal to $\Sch_{/S}$. Using [§Functor of Points](/en/math/scheme_theory/functor_of_points){: data-lid="kz1ly" }, we can also pass to actual groups, since the set $G(T)$ of $T$-points is a group for any test scheme $T$.

::: Proposition 2
An $S$-scheme $G$ is a group scheme if and only if there is a functor $\widetilde{h}_G:(\Sch_{/S})^\op\rightarrow\Grp$ whose composition with the forgetful functor $U:\Grp\rightarrow\Set$ equals the functor of points $h_G$ of $G$. Moreover, an $S$-morphism $\varphi:G\rightarrow H$ between two group schemes $G,H$ is a group scheme homomorphism if and only if $\varphi_T:G(T)\rightarrow H(T)$ is a group homomorphism for each $T$.
:::
::: Proof
By [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="bouri" }, the Yoneda embedding $h_{(-)}:\Sch_{/S}\rightarrow\Fun((\Sch_{/S})^\op,\Set)$ is fully faithful, and by [§Functor of Points, ⁋Proposition 7](/en/math/scheme_theory/functor_of_points#prop7){: data-lid="xxi85" } it preserves finite products. Group object structures in a functor category are given pointwise, so a group object structure on $h_G$ is the same data as a functor $\widetilde{h}_G:(\Sch_{/S})^\op\rightarrow\Grp$ with $U\circ\widetilde{h}_G=h_G$. The full faithfulness of the Yoneda embedding therefore puts group object structures on $G$ in one-to-one correspondence with such functors $\widetilde{h}_G$, and applying the same argument to morphisms between group objects yields the final claim.
:::

The following examples occur frequently.

::: Example 3
All of the following are group schemes over $\Spec \mathbb{Z}$.

1. *Additive group* $\mathbb{G}_a=\Spec \mathbb{Z}[\x]=\mathbb{A}^1$. By [§Functor of Points, ⁋Proposition 1](/en/math/scheme_theory/functor_of_points#prop1){: data-lid="osfhl" }, we have $\mathbb{G}_a(T)\cong \Gamma(T, \mathcal{O}_T)$, which is a group under the addition of the ring $\Gamma(T, \mathcal{O}_T)$. The map induced by any morphism is a ring homomorphism and hence preserves addition, so this is functorial.

2. *Multiplicative group* $\mathbb{G}_m=\Spec \mathbb{Z}[\x, \x^{-1}]$. By [§Functor of Points, ⁋Proposition 3](/en/math/scheme_theory/functor_of_points#prop3){: data-lid="tv663" }, we have $\mathbb{G}_m(T)\cong \Gamma(T, \mathcal{O}_T)^\times$, which we equip with the multiplication of units.

3. *$n$-th roots of unity* $\mu_n=\Spec \mathbb{Z}[\x]/(\x^n-1)$. By the adjunction of [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="mgudh" },
    
    $$\mu_n(T)\cong \{a\in \Gamma(T, \mathcal{O}_T)\mid a^n=1\}$$
    
    and since $a^n=1$ implies that $a$ is invertible, this is a subgroup of $\mathbb{G}_m(T)$.

4. *General linear group* $\GL_n=\Spec \mathbb{Z}[\x_{11},\ldots, \x_{nn}, \det{}^{-1}]$. Here $\det$ is the determinant of the matrix $(\x_{ij})$, and we localize to make it invertible. A matrix is invertible if and only if its determinant is invertible, so

   $$\GL_n(T)=\GL(n;\Gamma(T,\mathcal{O}_T))$$

   ([\[Ring Theory\] §Units and Zero Divisors, ⁋Example 9](/en/math/ring_theory/units_and_zero_divisors#ex9){: data-lid="1efqf" }) In particular, when $T=\Spec A$, we have $\GL_n(T)=\GL(n; A)$.

5. *Special linear group* $\SL_n=\Spec \mathbb{Z}[\x_{11},\ldots, \x_{nn}]/(\det-1)$. For each $T$ we have

   $$\SL_n(T)=\SL(n;\Gamma(T,\mathcal{O}_T))$$

   As above, when $T=\Spec A$ this becomes $\SL_n(T)=\SL(n; A)$.

6. *Constant group scheme*. For any finite group $\Gamma$, consider the disjoint union of copies of $\Spec \mathbb{Z}$ indexed by the elements of $\Gamma$,

   $$\underline{\Gamma}=\coprod_{\gamma\in\Gamma}\Spec\mathbb{Z}=\Spec\Bigl(\prod_{\gamma\in\Gamma}\mathbb{Z}\Bigr)$$

   For any scheme $T$, $\underline{\Gamma}(T)$ is then the group of locally constant functions from the topological space $\lvert T\rvert$ to $\Gamma$, regarded as a topological group with the discrete topology. In particular, when $T$ is connected, $\underline{\Gamma}(T)\cong \Gamma$.
:::

In each of these examples the group scheme structure was obtained from [Proposition 2](#prop2){: data-lid="cyfsi" }, which demonstrates the usefulness of that proposition. Moreover, although the examples are defined over $\Spec \mathbb{Z}$, they are essentially defined over every base $S$. As we saw after [§Morphisms of Schemes, ⁋Example 4](/en/math/scheme_theory/morphism_of_schemes#ex4){: data-lid="c4a8f" }, $\Spec \mathbb{Z}$ is the terminal object of $\Sch$, so every scheme $S$ has a unique structure morphism $p: S\rightarrow \Spec \mathbb{Z}$. This induces the base change

$$p^\ast: \Sch\rightarrow \Sch_{/S};\qquad X\mapsto X\times_\mathbb{Z}S$$

which carries a group scheme $G$ over $\mathbb{Z}$ to the $S$-scheme $G_S=p^\ast G$. From the viewpoint of [Proposition 2](#prop2){: data-lid="jg4vc" }, this amounts to defining $\widetilde{h}_{G_S}=\widetilde{h}_G\circ p_\ast^\op$ by precomposing $\widetilde{h}_G: \Sch^\op\rightarrow \Grp$ with the opposite functor $p_\ast^\op$ of the functor

$$p_\ast: \Sch_{/S}\rightarrow \Sch;\qquad (T\rightarrow S)\mapsto (T\rightarrow S\rightarrow \Spec\mathbb{Z})$$

and the two descriptions agree by the adjunction

$$\Hom_S(T, p^\ast G)\cong \Hom_\mathbb{Z}(p_\ast T, G)$$

We denote the relative group schemes over $S$ obtained in this way by subscripts, as in $\mathbb{G}_{a,S}, \mathbb{G}_{m,S},\underline{\Gamma}_S,\mu_{n,S},\GL_{n,S},\SL_{n,S}$, and when the base is clear from context we drop the subscript and write $\mathbb{G}_a, \mathbb{G}_m, \underline{\Gamma}$ and so on.

The examples above are all affine group schemes with explicit definitions, and it is easy to see that those other than $\mu_n$ are smooth over affine space. For $\mathbb{G}_a$, which is the affine line itself, there is nothing to prove, and $\GL_n$ is the open subscheme $D(\det)$ of the $n^2$-dimensional affine space defined by $\det$, with $\mathbb{G}_m$ as the special case $n=1$. Finally, for $\SL_n$, the Laplace expansion in [\[Linear Algebra\] §Existence and Uniqueness of the Determinant, ⁋Theorem 12](/en/math/linear_algebra/existence_and_uniqueness_of_determinant#thm12){: data-lid="ihnd7" } shows that the partial derivative of $f=\det-1$ with respect to $\x_{ij}$ is the $(i,j)$ cofactor $C_{ij}$. Therefore, by [§Smooth and Étale Morphisms, ⁋Theorem 4](/en/math/scheme_theory/smooth_and_etale_morphisms#thm4){: data-lid="zns7j" }, the Jacobian is the $1\times n^2$ matrix

$$J_f=(\partial f/\partial\x_{ij})_{i,j}=(C_{ij})_{ij}$$

For any matrix in $\SL_n$, Laplace expansion along a fixed $i$-th row gives the identity $\sum_j\x_{ij}C_{ij}=1$. Hence the entries $C_{i1},\ldots, C_{in}$ of the Jacobian already generate the unit ideal, so the Jacobian has full rank at every point, and $\SL_n$ is smooth of relative dimension $n^2-1$ over its base.

As for $\mu_n$, it is finite étale if $n$ is invertible in the base. Over a field $\mathbb{K}$ of characteristic $p$, however, $\mu_p$ and $\alpha_p=\ker(\Frob:\mathbb{G}_a\rightarrow\mathbb{G}_a)$ are nonreduced *infinitesimal* group schemes whose underlying topological space is a single point. This is the same phenomenon as in [§Smooth and Étale Morphisms, ⁋Example 14](/en/math/scheme_theory/smooth_and_etale_morphisms#ex14){: data-lid="nj4sn" }, where an inseparable extension failed to be étale because a nontrivial thickening remained in its geometric fiber, and it is another example of behavior peculiar to characteristic $p$.

## Subgroup Schemes

In general, a *subgroup scheme* of a group scheme $G$ over $S$ is a group scheme $H$ together with a monomorphism $\iota:H\rightarrow G$ that is a group scheme homomorphism; if $\iota$ is a closed embedding, it is called a *closed subgroup scheme*. Just as [\[Lie Theory\] §Lie Groups, ⁋Theorem 5](/en/math/lie_theory/Lie_groups#thm5){: data-lid="92rut" } endows a closed subgroup of a Lie group with a canonical Lie group structure, the algebraic subgroups of main interest in the setting of group schemes appear as closed subgroup schemes. For instance, once group scheme homomorphisms are defined, the first thing to examine is the kernel. The kernel of a group homomorphism is the preimage of the identity element, so in the language of schemes it becomes the fiber product along the identity morphism.

::: Definition 4
The *kernel* of a group scheme homomorphism $\varphi:G\rightarrow H$ over $S$ is the fiber product

$$\ker \varphi=G\times_{\varphi, H, \epsilon_H}S$$

where $\epsilon_H:S\rightarrow H$ is the identity morphism of [Definition 1](#def1){: data-lid="32z1w" }.
:::

By [§Functor of Points, ⁋Proposition 7](/en/math/scheme_theory/functor_of_points#prop7){: data-lid="nv7n4" }, for each $S$-scheme $T$ we have

$$(\ker \varphi)(T)=G(T)\times_{H(T)}S(T)=\{g\in G(T)\mid \varphi_T(g)=\epsilon_{H,T}\}$$

so this is a direct translation of the usual definition of the kernel. Since the right-hand side is a subgroup of $G(T)$ and is natural in $T$, [Proposition 2](#prop2){: data-lid="cy4kf" } implies that $\ker \varphi$ is a group scheme. It remains to ask whether $\ker \varphi \rightarrow G$ is a closed embedding; this depends on whether $\epsilon_H$ is a closed embedding, and the condition for that is precisely separatedness. ([§Valuation Rings, ⁋Definition 3](/en/math/scheme_theory/valuative_criteria#def3){: data-lid="r5dil" })

::: Proposition 5
For a group scheme homomorphism $\varphi: G \rightarrow H$ over $S$, if $H \rightarrow S$ is separated, then $\ker \varphi$ is a closed subgroup scheme of $G$.
:::
::: Proof
Recall that closed embeddings are preserved under base change. ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="004ns" }) Now let $\vartheta_H:H\rightarrow S$ be the structure morphism, and consider the following diagram.

{% diagram Math/Scheme_Theory/Group_Schemes-1.svg width="11.33em" alt="section_as_base_change" %}

Since $\epsilon_H$ is a section of $\vartheta_H$, we have $\vartheta_H\circ\epsilon_H=\id_S$, and therefore

$$(\epsilon_H\circ \vartheta_H,\id_H)\circ\epsilon_H=(\epsilon_H\circ \vartheta_H\circ\epsilon_H,\epsilon_H)=(\epsilon_H,\epsilon_H)=\Delta_{H/S}\circ\epsilon_H$$

so the square commutes. Moreover, for any scheme $T$ and morphisms $a,b:T\rightarrow H$,

$$(\epsilon_H\circ \vartheta_H,\id_H)\circ a=\Delta_{H/S}\circ b \iff(\epsilon_H\circ \vartheta_H\circ a,a)=(b,b) \iff a=b=\epsilon_H\circ \vartheta_H\circ a$$

so the morphism $t$ with $a=b=\epsilon_H\circ t$ is uniquely determined as $\vartheta_H\circ a$. That is, the diagram above is Cartesian, and the $\epsilon_H$ on the left is the base change of $\Delta_{H/S}$. Since $\vartheta_H$ is separated, $\Delta_{H/S}$ is a closed embedding, and hence so is $\epsilon_H$. In turn, $\ker\varphi\rightarrow G$ is a closed embedding, being the base change of $\epsilon_H$ along $\varphi$. We have already seen that $\ker\varphi$ is a group scheme, so it is a closed subgroup scheme of $G$.
:::

Since morphisms between affine schemes are always separated ([§Valuation Rings, ⁋Lemma 5](/en/math/scheme_theory/valuative_criteria#lem5){: data-lid="xvyyd" }), the hypothesis of [Proposition 5](#prop5){: data-lid="mdqyr" } holds automatically for affine group schemes over an affine base. One of the most important examples is the $n$-th power morphism $(-)^n:\mathbb{G}_m \rightarrow \mathbb{G}_m$, namely the homomorphism given by $a\mapsto a^n$ on each $T$. If $\y$ denotes the coordinate on the codomain, this corresponds on rings to $\y\mapsto \x^n$, and the identity morphism corresponds to the counit $\y\mapsto 1$, so

$$\ker(-)^n=\Spec\left(\mathbb{Z}[\x,\x^{-1}]\otimes_{\mathbb{Z}[\y,\y^{-1}]}\mathbb{Z}\right)=\Spec \mathbb{Z}[\x,\x^{-1}]/(\x^n-1)=\Spec \mathbb{Z}[\x]/(\x^n-1)=\mu_n$$

([§Fiber Products, ⁋Lemma 2](/en/math/scheme_theory/fiber_products#lem2){: data-lid="dzsxf" }) Here $\mathbb{Z}=\mathbb{Z}[\y,\y^{-1}]/(\y-1)$, so the tensor product is the quotient by the ideal generated by $\x^n-1$, and since $\x$ is already invertible in this quotient, the localization can be dropped. That is, $\mu_n$ is a closed subgroup scheme of $\mathbb{G}_m$.

## Hopf Algebras

We now consider the case where both the base and the group scheme itself are affine. Let $G=\Spec B$ and $S=\Spec A$. Since $\Spec$ is contravariant, the three morphisms $\mu_G,\epsilon_G,\iota_G$ of [Definition 1](#def1){: data-lid="fbov6" } correspond to $A$-algebra homomorphisms of coordinate rings in the opposite direction,

$$\Delta:B\rightarrow B\otimes_AB,\qquad \epsilon:B\rightarrow A,\qquad \iota:B\rightarrow B$$

The associativity, identity, and inverse conditions of a group object likewise turn into the coassociativity, counit, and antipode conditions, respectively, and as it happens, we have already defined such objects. ([\[Category Theory\] §Monoid Objects, ⁋Definition 7](/en/math/category_theory/monoid_objects#def7){: data-lid="04omd" }) A Hopf monoid object of the symmetric monoidal category $(\rMod{A},\otimes_A,A)$ is called a *Hopf algebra*, and for our purposes it suffices to assume that $B$ is a commutative ring. It is then natural to expect the following.

::: Theorem 6
For a ring $A$, $\Spec$ gives an anti-equivalence between the category of commutative Hopf $A$-algebras and the category of affine group schemes over $\Spec A$. Under this correspondence, $\Delta,\epsilon,\iota$ correspond to $\mu_G,\epsilon_G,\iota_G$, respectively.
:::
::: Proof
By [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="c0ejv" }, the categories of commutative $A$-algebras and of affine schemes over $\Spec A$ are anti-equivalent, and this correspondence carries tensor products and $A$ to fiber products and the terminal object, respectively. ([§Fiber Products, ⁋Lemma 2](/en/math/scheme_theory/fiber_products#lem2){: data-lid="ou4ia" }) Hence the data $\mu_G,\epsilon_G,\iota_G$ of [Definition 1](#def1){: data-lid="3pxc9" } become the data $\Delta,\epsilon,\iota$ above upon reversing the arrows. Since this equivalence preserves composition and identity morphisms, the three axioms of a group object are carried to the three axioms of a Hopf algebra, and applying the same argument to structure-preserving morphisms yields the claimed anti-equivalence.
:::

In particular, for an affine group scheme $G=\Spec B$ and an arbitrary $A$-algebra $E$, the structure of the group $G(E)=\Hom_{\cAlg{A}}(B,E)$ of $E$-points of $G$ is described completely by the Hopf algebra structure of $B$. The multiplication is $g\ast h=\mu_E\circ(g\otimes h)\circ\Delta$, the identity element is $\eta_E\circ\epsilon$, and the inverse is $g\mapsto g\circ\iota$, where $\mu_E:E\otimes_AE\rightarrow E$ is the multiplication and $\eta_E:A\rightarrow E$ is the structure morphism.

## Representation Theory of Group Schemes

Representation theory is a useful tool for studying group objects. In [\[Representation Theory\] §Representation Theory of Finite Groups, ⁋Proposition 4](/en/math/representation_theory/representations_of_finite_groups#prop4){: data-lid="tndox" }, we interpreted a representation of an ordinary group $G$ as a module over the group algebra, that is, a $G$-module, and this point of view was useful for representations of Lie groups as well. It is reasonable to do the same for group schemes.

As in [Example 3](#ex3){: data-lid="dlpnk" }, we want to consider, for each $S$-scheme $p:T\rightarrow S$, an action on some $\mathcal{O}_T$-module $\mathcal{E}_T$, compatibly with pullback along $S$-morphisms $\varphi: T'\rightarrow T$. To tie these modules together, we fix a single $\mathcal{O}_S$-module $\mathcal{E}$ and set $\mathcal{E}_T=p^\ast \mathcal{E}$ for all $p:T\rightarrow S$.

A $G(T)$-module structure on $\mathcal{E}_T$ is then a group homomorphism

$$\varrho_T:G(T)\rightarrow \Aut_{\mathcal{O}_T}(\mathcal{E}_T)$$

and compatibility with pullback in the above sense means that these homomorphisms are natural in $T$. To state this condition properly, for a group scheme $G$ over $S$ and an $\mathcal{O}_S$-module $\mathcal{E}$, we consider the group-valued functor

$$\rAut(\mathcal{E}): (\Sch_{/S})^\op\rightarrow\Grp,\qquad T\mapsto\Aut_{\mathcal{O}_T}(\mathcal{E}_T)$$

It then suffices to give a morphism of functors (that is, a natural transformation) $\widetilde{\rho}: \widetilde{h}_G\Rightarrow\rAut(\mathcal{E})$, whose $T$-component is precisely the group homomorphism $\varrho_T$ required above.

In order to apply the results of [\[Category Theory\] §Representable Functors](/en/math/category_theory/representable_functors){: data-lid="htxpf" }, we compose both functors with the forgetful functor $U: \Grp\rightarrow\Set$ and view $\widetilde{\rho}:\widetilde{h}_G\Rightarrow \rAut(\mathcal{E})$ as a natural transformation $\rho: h_G \Rightarrow F$ between the two $\Set$-valued functors $h_G = \Hom_S(-, G)$ and $F = U \circ \rAut(\mathcal{E})$. That is, for each $S$-scheme $T$, $\rho_T$ is the group homomorphism $\widetilde{\rho}_T:G(T)\rightarrow \Aut_{\mathcal{O}_T}(\mathcal{E}_T)$ regarded as a function between the underlying sets. Then by [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="ufnrt" }, $\rho$ is completely determined by its value at the universal element $\id_G\in h_G(G)$,

$$\lambda:=\rho_G(\id_G)\in F(G)=\Aut_{\mathcal{O}_G}(\mathcal{E}_G)$$

where $\mathcal{E}_G=\vartheta^\ast\mathcal{E}$ for $\vartheta:G\rightarrow S$. Indeed, for any $S$-scheme $T$ and any $T$-point $g\in G(T)=\Hom_S(T, G)$, the diagram

{% diagram Math/Scheme_Theory/Group_Schemes-2.svg width="9.34em" alt="naturality" %}

gives

$$\varrho_T(g)=\rho_T(g)=\rho_T(g^\ast\id_G)=g^\ast(\rho_G(\id_G))=g^\ast\lambda$$

so the action $\varrho_T(g)$ of any $g\in G(T)$ is recovered as a pullback of the single automorphism $\lambda$.

The problem is that [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="etxqm" } is a result about $\Set$-valued functors, so for an *arbitrary* $\lambda\in\Aut_{\mathcal{O}_G}(\mathcal{E}_G)$, the function $\varrho_T: G(T)\rightarrow \Aut_{\mathcal{O}_T}(\mathcal{E}_T)$ defined as above is merely a map of sets and not automatically a group homomorphism. Fortunately, the condition that $\varrho_T$ be a group homomorphism can be written out explicitly, and it translates into the following two conditions on $\lambda$.

1. For any $g, h\in G(T)$, since $gh=\mu_G\circ(g, h)$, the condition $\varrho_T(gh)=\varrho_T(g)\circ\varrho_T(h)$ is equivalent to the condition
    
    $$(g, h)^\ast(\mu_G^\ast\lambda)=(g, h)^\ast(\pr_1^\ast\lambda\circ\pr_2^\ast\lambda)$$
    
    Since this must hold for all $T$ and $(g, h)$, we may substitute the universal pair $(g, h)=\id_{G\times_S G}$ and find that
    
    $$\mu_G^\ast\lambda=\pr_1^\ast\lambda\circ\pr_2^\ast\lambda$$
    
    must hold over $G\times_SG$.
2. Since the identity element of $G(T)$ is $e_T=\epsilon_G\circ \vartheta_T$, the condition $\varrho_T(e_T)=\id_{\mathcal{E}_T}$ is equivalent to the condition
    
    $$\vartheta_T^\ast(\epsilon_G^\ast\lambda)=\id_{\mathcal{E}_T}$$
    
    Substituting $T=S, \vartheta_T=\id_S$, we find that
    
    $$\epsilon_G^\ast\lambda=\id_\mathcal{E}$$
    
    must hold over $S$.

An $\mathcal{O}_G$-module automorphism

$$\lambda:\vartheta^\ast\mathcal{E}\xrightarrow{\sim}\vartheta^\ast\mathcal{E}$$

satisfying these two conditions is called a *$G$-linearization* of $\mathcal{E}$. The two conditions were obtained from the universal pair $\id_{G\times_S G}$ and from $\id_S$, respectively, so for any $S$-scheme $T$ and $g, h\in G(T)$, pulling back by $(g, h)^\ast$ and $\vartheta_T^\ast$ recovers the original conditions for a group homomorphism. That is, a $G$-linearization is exactly the same data as a representation of $G$. In particular, when $\mathcal{E}$ is finite locally free, $\rAut(\mathcal{E})$ is represented by the general linear group scheme $\GL(\mathcal{E})$, so this data is the same as a group scheme homomorphism $G\rightarrow\GL(\mathcal{E})$, which is the reason for the name *linearization*.

We now specialize to $S=\Spec A$. A quasi-coherent $\mathcal{O}_S$-module $\mathcal{E}$ then comes from some $A$-module $V$, so we can write $\mathcal{E}=\widetilde{V}$. In this situation, for an affine test scheme $\vartheta_T:T=\Spec E\rightarrow S$ we have

$$\vartheta_T^\ast\mathcal{E}\cong\widetilde{V\otimes_AE},\qquad \Aut_{\mathcal{O}_T}(\vartheta_T^\ast\mathcal{E})\cong\Aut_E(V\otimes_AE)$$

and the definitions above can be spelled out algebraically as follows.

::: Definition 7
Let $A$ be a ring, $V$ an $A$-module, and $G$ a group scheme over $\Spec A$. A *linear representation* of $G$ on $V$ consists of a group homomorphism

$$\varrho_E: G(E) \rightarrow \Aut_E(V\otimes_AE)$$

for each $A$-algebra $E$, natural in $E$. A *morphism* between two representations $(V, \varrho)$ and $(W, \varrho')$ is an $A$-linear map $u: V \rightarrow W$ such that $\varrho'_E(g)\circ(u\otimes\id_E)=(u\otimes\id_E)\circ\varrho_E(g)$ for each $E$ and $g\in G(E)$.
:::

Here, the naturality of $\varrho$ means that for any $A$-algebra homomorphism $\phi: E \rightarrow E'$, the diagram

{% diagram Math/Scheme_Theory/Group_Schemes-3.svg width="36.27em" alt="naturality of representation" %}

commutes.

If $G=\Spec B$, then the $G$-module structure in the above definition can be expressed algebraically, that is, in terms of $B$. Since $\Spec$ is contravariant, what we obtain is of course a *comodule* structure.

::: Definition 8
For a Hopf $A$-algebra $B$, a $B$-*comodule* is an $A$-module $V$ together with an $A$-linear map $\rho: V \rightarrow V\otimes_AB$ satisfying the following two conditions.

1. $(\rho\otimes\id_B)\circ\rho=(\id_V\otimes\Delta)\circ\rho$.
2. Under the identification $V\otimes_AA\cong V$, $(\id_V\otimes\epsilon)\circ\rho=\id_V$.

A *morphism* between two comodules is an $A$-linear map $u: V \rightarrow W$ such that $\rho_W\circ u=(u\otimes\id_B)\circ\rho_V$.
:::

These two conditions translate the coassociativity and counit conditions of the Hopf algebra into a form adapted to $V$, and the case where $V=B$ and $\rho=\Delta$ is an obvious example. The following theorem is then also to be expected.

::: Theorem 9
Let $G=\Spec B$ be an affine group scheme over a ring $A$, and let $V$ be an $A$-module. Then linear representations of $G$ on $V$ are in one-to-one correspondence with $B$-comodule structures on $V$. Furthermore, this gives an equivalence between the corresponding categories.
:::
::: Proof
By [§Affine Scheme, ⁋Theorem 13](/en/math/scheme_theory/affine_schemes#thm13){: data-lid="79hkg" }, for any $A$-algebra $E$ we have $G(E)=\Hom_{\cAlg{A}}(B, E)$, and as noted immediately after [Theorem 6](#thm6){: data-lid="jynm1" }, its group structure is given by the product $g\ast h=\mu_E\circ(g\otimes h)\circ\Delta$, the identity $\eta_E\circ\epsilon$, and the inverse $g\circ\iota$.

Suppose a representation $\{\varrho_E\}_E$ is given. Take the universal element $\id_B\in G(B)$, set $\sigma=\varrho_B(\id_B)$, and define

$$\rho: V \rightarrow V\otimes_AB;\qquad \rho(v)=\sigma(v\otimes 1)$$

Any $g\in G(E)$ is an $A$-algebra homomorphism $g:B\rightarrow E$ with $G(g)(\id_B)=g$, so by naturality we obtain

$$\varrho_E(g)(v\otimes 1)=(\id_V\otimes g)(\rho(v))\tag{$\ast$}$$

and hence the whole representation is recovered from $\rho$ alone. When we apply this formula to the identity element $\epsilon\in G(A)$ and to the product of the two universal elements $b\mapsto b\otimes 1,1\otimes b$, the identity and associativity conditions of the group action become the counit condition and coassociativity of $\rho$, respectively.

Conversely, given a comodule structure $\rho$, we can define $\varrho_E(g)$ by the right-hand side of $(\ast)$ and extend it to an $E$-linear map. Coassociativity and the counit condition yield $\varrho_E(g)\circ\varrho_E(h)=\varrho_E(g\ast h)$ and $\varrho_E(\eta_E\circ\epsilon)=\id$, respectively, and by the antipode condition, $\varrho_E(g\circ\iota)$ is the inverse of $\varrho_E(g)$. Naturality also follows directly from $(\ast)$, so $\{\varrho_E\}_E$ is a representation. The same formula shows that the two constructions are mutually inverse and that the conditions for morphisms correspond.
:::

The most basic case is the following.

::: Example 10
Using [Theorem 9](#thm9){: data-lid="cocju" }, we classify the linear representations of the torus $\mathbb{G}_m=\Spec A[\x,\x^{-1}]$. We claim that representations of $\mathbb{G}_m$ on $V$ are in one-to-one correspondence with $\mathbb{Z}$-gradings

$$V=\bigoplus_{n\in \mathbb{Z}}V_n$$

of $V$.

First, any $A$-linear map $\rho: V \rightarrow V\otimes_AB$ expands uniquely with respect to the basis $\{\x^n\}_{n\in \mathbb{Z}}$ of $B$ as

$$\rho(v)=\sum_{n\in\mathbb{Z}}\rho_n(v)\otimes\x^n$$

where each $\rho_n: V \rightarrow V$ is an $A$-linear map and, for each $v\in V$, only finitely many $\rho_n(v)$ are nonzero.

We now find a necessary and sufficient condition for $\rho$ to satisfy the comodule conditions of [Definition 8](#def8){: data-lid="i0qy2" }. For the counit condition, under the identification $V\otimes_AA\cong V$ we must have $(\id_V\otimes\epsilon)\circ\rho=\id_V$, so

$$v=(\id_V\otimes\epsilon)(\rho(v))=(\id_V\otimes\epsilon)\left(\sum_{n\in\mathbb{Z}}\rho_n(v)\otimes\x^n\right)=\sum_{n\in\mathbb{Z}}\rho_n(v)\epsilon(\x^n)=\sum_{n\in\mathbb{Z}}\rho_n(v)$$

for all $v\in V$, that is, $\sum_{n\in\mathbb{Z}}\rho_n=\id_V$. For the coassociativity condition $(\rho\otimes\id_B)\circ\rho=(\id_V\otimes\Delta)\circ\rho$, the two sides are

$$\begin{aligned}(\rho\otimes\id_B)(\rho(v))&=(\rho\otimes\id_B)\left(\sum_{n\in\mathbb{Z}}\rho_n(v)\otimes\x^n\right)=\sum_{m, n\in\mathbb{Z}}\rho_m(\rho_n(v))\otimes\x^m\otimes\x^n,\\ (\id_V\otimes\Delta)(\rho(v))&=(\id_V\otimes\Delta)\left(\sum_{k\in\mathbb{Z}}\rho_k(v)\otimes\x^k\right)=\sum_{k\in\mathbb{Z}}\rho_k(v)\otimes\x^k\otimes\x^k\end{aligned}$$

Since the basis $\{\x^m\otimes\x^n\}_{m, n\in\mathbb{Z}}$ of $B\otimes_AB$ is linearly independent, comparing coefficients gives $\rho_n\circ\rho_n=\rho_n$ for $m=n$ and $\rho_m\circ\rho_n=0$ for $m\neq n$. That is, $\{\rho_n\}_{n\in\mathbb{Z}}$ is a family of pairwise orthogonal idempotents summing to $\id_V$. If we set $V_n:=\rho_n(V)=\{v\in V\mid \rho(v)=v\otimes\x^n\}$ for each $n\in\mathbb{Z}$, then $V$ has the direct sum decomposition

$$V=\bigoplus_{n\in\mathbb{Z}}V_n$$

Conversely, given such a $\mathbb{Z}$-grading, define $\rho(v)=\sum_n v_n\otimes\x^n$ for each $v=\sum_n v_n$ ($v_n\in V_n$); running the computation above in reverse shows that $\rho$ gives a $B$-comodule structure.

This completely classifies the $B$-comodule structures, and it remains to translate the result into the geometric language of $\varrho$. We have already seen that for any $A$-algebra $E$,

$$\mathbb{G}_m(E)=\Hom_{\cAlg{A}}(A[\x,\x^{-1}], E)\cong E^\times$$

where a unit $u\in E^\times$ corresponds to the $A$-algebra homomorphism $g_u: A[\x,\x^{-1}]\rightarrow E$ defined by $\x\mapsto u$. Since $g_u(\x^n)=u^n$, for $v\in V_n$ the formula $(\ast)$ becomes

$$\varrho_E(u)(v\otimes 1)=(\id_V\otimes g_u)(\rho(v))=(\id_V\otimes g_u)(v\otimes\x^n)=v\otimes g_u(\x^n)=u^n(v\otimes 1)$$

Hence, by $E$-linearity, $u\in\mathbb{G}_m(E)=E^\times$ acts on $V_n\otimes_AE$ exactly as multiplication by $u^n$.
:::

We call $V_n$ in [Example 10](#ex10){: data-lid="58yhu" } the part of weight $n$; this decomposition is a standard tool in the study of torus actions. For the torus $\mathbb{G}_m^r$, the same computation shows that the grading is indexed by $\mathbb{Z}^r$, with each component corresponding to a character of the torus.

## Torsor

The reason we consider group schemes is (of course) to define group actions on schemes.

::: Definition 11
Let $G$ be a group scheme over $S$ and let $X$ be an $S$-scheme. A *left action* of $G$ on $X$ is an $S$-scheme morphism $\varrho: G\times_SX \rightarrow X$ such that, for each $S$-scheme $T$, the induced map

$$\varrho_T: G(T)\times X(T) \rightarrow X(T)$$

is an action of $G(T)$ on the set $X(T)$.
:::

Again in the spirit of [Proposition 2](#prop2){: data-lid="8btsu" }, this is equivalent to the two conditions required of a group action,

$$\varrho\circ(\mu_G\times\id_X)=\varrho\circ(\id_G\times\varrho),\qquad \varrho\circ(\epsilon_G\circ p, \id_X)=\id_X$$

where $p: X \rightarrow S$ is the structure morphism.

Given a group action on a scheme, the next natural step geometrically is to construct the space of orbits, namely the quotient $\overline{X}=X/G$ with the quotient morphism $\varpi: X \rightarrow \overline{X}$, and to understand its structure. Even for topological spaces, however, this cannot always be expected to work, and we want the action at least to be free and simply transitive on each orbit. In this case, the fiber $\varpi^{-1}(\overline{x})$ over the point $\overline{x}\in \overline{X}$ of each orbit has the same shape as $G$, and $X\rightarrow \overline{X}$ can be viewed as a collection of fibers shaped like $G$. The problem, much as in [\[Algebraic Topology\] §Classifying Spaces, ⁋Definition 1](/en/math/algebraic_topology/classifying_spaces#def1){: data-lid="wslig" }, is that we cannot choose in each orbit a basepoint corresponding to the identity element of $G$, so each fiber is not $G$ itself but remembers only the way $G$ acts.

::: Definition 12
Let $G$ be a group scheme over $S$ and let $P$ be an $S$-scheme with a left action $\varrho: G\times_SP \rightarrow P$. We call $P$ a *$G$-torsor* if the following two conditions hold.

1. $P \rightarrow S$ is faithfully flat and locally of finite presentation. ([§Flat Morphisms, ⁋Definition 1](/en/math/scheme_theory/flat_morphisms#def1){: data-lid="mzil0" }, [§Properties of Scheme Morphisms, ⁋Definition 18](/en/math/scheme_theory/properties_of_scheme_morphisms#def18){: data-lid="jzixt" })
2. The morphism induced by the action and the projection

   $$(\varrho, \pr_2): G\times_SP \rightarrow P\times_SP$$

   is an isomorphism.

A $G$-torsor $P$ is *trivial* if there is a $G$-equivariant isomorphism of $S$-schemes between $P$ and $G$ itself equipped with the left translation action.
:::

The second condition expresses simple transitivity: for each test scheme, the map

$$G(T)\times P(T) \rightarrow P(T)\times P(T);\qquad (g, q)\mapsto (g\cdot q, q)$$

is a bijection. The first condition is needed, roughly speaking, to formulate local triviality properly: as we saw in [§Faithfully Flat Descent](/en/math/scheme_theory/faithfully_flat_descent){: data-lid="j0jce" }, in algebraic geometry a Zariski open cover alone does not carry enough information, so we require $P \rightarrow S$ itself to play the role of an *fppf covering*. Here fppf stands for *fidèlement plat de présentation finie*.

Just as in [\[Algebraic Topology\] §Classifying Spaces, ⁋Proposition 2](/en/math/algebraic_topology/classifying_spaces#prop2){: data-lid="6s4c9" }, the (global) triviality of a torsor is equivalent to the existence of a global section.

::: Proposition 13
A $G$-torsor $P$ over $S$ is trivial if and only if $P(S)\neq \emptyset$, that is, if and only if $P \rightarrow S$ admits a section.
:::
::: Proof
If $P$ is trivial, then the identity element $\epsilon_G\in G(S)$ of $G$ corresponds to an element of $P(S)$, so a section exists.

Conversely, suppose a section $s\in P(S)$ is given. As in [\[Algebraic Topology\] §Classifying Spaces, ⁋Proposition 2](/en/math/algebraic_topology/classifying_spaces#prop2){: data-lid="s1qf1" }, consider the composition

$$\varphi: G\cong G\times_SS\xrightarrow{\ \id_G\times s\ }G\times_SP\xrightarrow{\ \varrho\ }P$$

For each $S$-scheme $T$ we have $\varphi_T(g)=g\cdot s_T$. By the second condition of [Definition 12](#def12){: data-lid="2sif3" }, $g\mapsto g\cdot s_T$ is a bijection from $G(T)$ to $P(T)$, so by [\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="6jd0r" }, $\varphi$ is an isomorphism. Moreover, $\varphi_T(g'g)=(g'g)\cdot s_T=g'\cdot\varphi_T(g)$, so $\varphi$ is $G$-equivariant, and therefore $P$ is trivial.
:::

[Proposition 13](#prop13){: data-lid="i48xq" } says that whether a torsor is trivial over the original base $S$ depends solely on the existence of a global section $S \rightarrow P$. Thus a torsor without a global section is never trivial over $S$. On the other hand, if we base change a torsor $P$ to itself along the morphism $P \rightarrow S$, then the diagonal morphism $\Delta: P \rightarrow P\times_SP$ always serves as a section, so the torsor always becomes trivial over $P$, with $P\times_SP \cong G\times_SP$. The same phenomenon occurs in topology, where a principal bundle always becomes trivial when pulled back to its total space.

::: Proposition 14
The following hold for a $G$-torsor $P$ over $S$.

1. The second projection $P\times_SP \rightarrow P$ is a torsor over $P$ for the group scheme $G_P=G\times_SP$, and it is trivial. In other words, $P$ becomes trivial over the fppf covering $\{P \rightarrow S\}$.
2. If $G \rightarrow S$ is affine and $P \rightarrow S$ is quasi-compact ([§Properties of Scheme Morphisms, ⁋Definition 2](/en/math/scheme_theory/properties_of_scheme_morphisms#def2){: data-lid="ffcd6" }), then $P \rightarrow S$ is also affine.
:::
::: Proof
We first prove 1. Flatness, local finite presentation, surjectivity, and isomorphisms of fiber products are all preserved under base change ([§Flat Morphisms, ⁋Proposition 3](/en/math/scheme_theory/flat_morphisms#prop3){: data-lid="c3pz8" }, [§Fiber Products, ⁋Proposition 16](/en/math/scheme_theory/fiber_products#prop16){: data-lid="e0x2l" }), so the second projection $P\times_SP \rightarrow P$ is a $G_P$-torsor over $P$. Since the diagonal morphism $\Delta: P \rightarrow P\times_SP$ is a section of this projection, this torsor is trivial by [Proposition 13](#prop13){: data-lid="s0qpt" }. That is, $P\times_SP\cong G\times_SP$ over $P$. Moreover, $P \rightarrow S$ is an fppf covering by definition.

We now prove 2. An affine open subset $V$ of $S$ is quasi-compact ([§The Spectrum, ⁋Lemma 12](/en/math/scheme_theory/spectrums#lem12){: data-lid="d8dob" }), and since $P \rightarrow S$ is quasi-compact, its preimage is also quasi-compact. Hence $\{P \rightarrow S\}$ is an fpqc covering in the sense of [§Faithfully Flat Descent, ⁋Definition 9](/en/math/scheme_theory/faithfully_flat_descent#def9){: data-lid="ebg2p" }. Since affineness is preserved under base change, $G\times_SP \rightarrow P$ is affine, and hence so is $P\times_SP \rightarrow P$ by 1. Since affineness is fpqc-local on the base ([§Faithfully Flat Descent, ⁋Proposition 13](/en/math/scheme_theory/faithfully_flat_descent#prop13){: data-lid="rwjml" }), $P \rightarrow S$ itself is affine.
:::

As the proof shows, the quasi-compactness assumption in the second part of [Proposition 14](#prop14){: data-lid="myorv" } serves to promote the fppf covering $\{P \rightarrow S\}$ to an fpqc covering; in general, a quasi-compact fppf covering is always an fpqc covering. If $P$ is a Noetherian scheme, then by [§Properties of Scheme Morphisms, ⁋Proposition 4](/en/math/scheme_theory/properties_of_scheme_morphisms#prop4){: data-lid="zorj2" } the fppf morphism is automatically quasi-compact, so this assumption always holds. 

More generally, a covering family $\{f_i: U_i \rightarrow X\}$ of a scheme $X$ is called a *Zariski covering* if the $f_i$ are open embeddings, an *étale covering* if they are flat and unramified, an *fppf covering* if they are flat and locally of finite presentation, and an *fpqc covering* if they are flat and quasi-compact. By definition, these properties of a covering satisfy the implications

$$\text{Zariski}\implies\text{étale}\implies\text{fppf}$$

[Proposition 14](#prop14){: data-lid="jsgbz" } above partially illustrates how these implications are used. As we saw in its proof, a quasi-compact fppf covering is an fpqc covering, and we used this fact to transfer the affineness statement for fpqc coverings in [§Faithfully Flat Descent, ⁋Proposition 13](/en/math/scheme_theory/faithfully_flat_descent#prop13){: data-lid="e8516" } to the fppf setting. 

Intuitively, [Proposition 14](#prop14){: data-lid="lkqwz" } shows that although a torsor $P$ may differ from $G$ over the base $S$, once we pass to the fppf covering $\{P \rightarrow S\}$ it becomes the trivial torsor $G\times_SP$. In other words, a torsor can be understood as an object obtained by gluing $G$ along an fppf covering via a descent datum in the sense of [§Faithfully Flat Descent, ⁋Definition 4](/en/math/scheme_theory/faithfully_flat_descent#def4){: data-lid="frq5r" }, and when $G$ is affine, such data actually gives a scheme over $S$ by [§Faithfully Flat Descent, ⁋Theorem 12](/en/math/scheme_theory/faithfully_flat_descent#thm12){: data-lid="9ds15" }.

::: Example 15
1. Consider the $S=\Spec\mathbb{R}$-scheme $p:P=\Spec \mathbb{C}\rightarrow S$, and let $\vartheta:G\rightarrow S$ be the constant group $S$-scheme defined by the finite group $\mathbb{Z}/2$, 
    
    $$G=\underline{(\mathbb{Z}/2)}_S=S\amalg S=\Spec(\mathbb{R}\times\mathbb{R})$$
    
    ([Example 3](#ex3){: data-lid="9rzq2" }) This group scheme consists of two points, each carrying a copy of $\mathbb{R}$. We let it act on $\Spec \mathbb{C}$, which is a one-point set. Writing $c$ for complex conjugation, we define the group scheme action $\varrho: G\times_SP\rightarrow P$ by the diagram

    {% diagram Math/Scheme_Theory/Group_Schemes-4.svg width="14.03em" alt="action_definition" %}

    Intuitively, $\varrho$ maps one copy of $P$ by $\id_P$ and the other by the map induced by $c$. 

    We claim that this makes $P$ a $G$-torsor, and check the conditions of [Definition 12](#def12){: data-lid="wu14g" }. First, since $\mathbb{C}$ is a free module of rank $2$ over $\mathbb{R}$, $P \rightarrow S$ is faithfully flat and locally of finite presentation. For the second condition, we have $G\times_SP=\Spec(\mathbb{C}\times\mathbb{C})$ and $P\times_SP=\Spec(\mathbb{C}\otimes_\mathbb{R}\mathbb{C})$, and the algebra homomorphism corresponding to $\varrho$ is
    
    $$\rho:\mathbb{C}\rightarrow\mathbb{C}\times\mathbb{C};\qquad z\mapsto(z,\bar{z})$$
    
    Algebraically, $(\varrho, \pr_2)$ is therefore

   $$\mathbb{C}\otimes_\mathbb{R}\mathbb{C} \rightarrow \mathbb{C}\times\mathbb{C};\qquad z\otimes w\mapsto (zw, \bar{z}w)$$

   and since this is an $\mathbb{R}$-algebra isomorphism, the second condition of [Definition 12](#def12){: data-lid="d85yd" } holds. 
   
   On the other hand, there is no $\mathbb{R}$-algebra homomorphism $\mathbb{C} \rightarrow \mathbb{R}$, so $P(S)=\emptyset$, and by [Proposition 13](#prop13){: data-lid="onbgb" } this torsor is not trivial.

2. Consider the multiplicative group scheme $G=\mathbb{G}_{m, S}=\Spec_S \mathcal{O}_S[\x, \x^{-1}]$ and an invertible sheaf $\mathcal{L}$ over a base scheme $S$. Just as we collected the bases (frames) of the fibers of a vector bundle to form a principal bundle in [\[Algebraic Topology\] §Classifying Spaces, ⁋Proposition 4](/en/math/algebraic_topology/classifying_spaces#prop4){: data-lid="4dwbf" }, in algebraic geometry we can likewise construct from $\mathcal{L}$ a $\mathbb{G}_m$-torsor $P_\mathcal{L}$, a kind of frame bundle. First, since $\mathcal{L}$ is by definition Zariski-locally free of rank $1$, there exist local trivializations $\varphi_i: \mathcal{L}\vert_{U_i} \xrightarrow{\sim} \mathcal{O}_{U_i}$ over some affine Zariski open cover $\{U_i\}$. Let the transition functions be
    
    $$g_{ij} = \varphi_i\circ \varphi_j^{-1}\in \Gamma(U_i\cap U_j, \mathcal{O}_S^\times)=\mathbb{G}_m(U_i\cap U_j)$$
    
    If we glue the schemes $P_i = \mathbb{G}_{m, U_i} = \Spec \mathcal{O}_S(U_i)[\x, \x^{-1}]$ over the $U_i$ along the overlaps $U_i\cap U_j$ via multiplication by $g_{ij}$,
    
    $$(t, u)\sim (g_{ij}(u)t, u)$$
    
    then we obtain a well-defined $S$-scheme $p:P_\mathcal{L}\rightarrow S$ by [§Schemes, ⁋Lemma 9](/en/math/scheme_theory/schemes#lem9){: data-lid="fj9r7" }. The group scheme action $\varrho: \mathbb{G}_m\times_S P_\mathcal{L} \rightarrow P_\mathcal{L}$ is defined over each $U_i$ by the multiplication of $\mathbb{G}_m$,
    
    $$\mathbb{G}_{m, U_i}\times_{U_i} \mathbb{G}_{m, U_i} \rightarrow \mathbb{G}_{m, U_i};\qquad (a, t)\mapsto at$$
    
    We claim that this is a $G$-torsor. 

    Locally, $P_\mathcal{L}\vert_{U_i}\cong \mathbb{G}_{m, U_i} \rightarrow U_i$ is faithfully flat and of finite presentation. Since these properties are local on the base, $p:P_\mathcal{L}\rightarrow S$ is faithfully flat and locally of finite presentation. The morphism $(\varrho, \pr_2): \mathbb{G}_m\times_S P_\mathcal{L} \rightarrow P_\mathcal{L}\times_S P_\mathcal{L}$ in the second condition of [Definition 12](#def12){: data-lid="9xkno" } corresponds over each $U_i$ to the morphism
      
    $$\mathbb{G}_{m, U_i}\times_{U_i}\mathbb{G}_{m, U_i} \rightarrow \mathbb{G}_{m, U_i}\times_{U_i}\mathbb{G}_{m, U_i};\qquad (a, t)\mapsto (at, t)$$
      
    which is given algebraically by the map of coordinate rings
      
    $$\mathcal{O}(U_i)[\x^{\pm 1}, \y^{\pm 1}]\rightarrow \mathcal{O}(U_i)[\x^{\pm 1}, \y^{\pm 1}];\qquad \x\mapsto \x\y, \y\mapsto \y$$
      
    Since this is an isomorphism with inverse $\x\mapsto \x\y^{-1}$, $\y\mapsto \y$, the morphism $(\varrho, \pr_2)$ is an isomorphism.

    Therefore $P_\mathcal{L}$ is a $\mathbb{G}_m$-torsor over $S$, and using [Proposition 13](#prop13){: data-lid="jgz71" } one can verify that $P_\mathcal{L}$ is trivial if and only if $\mathcal{L}\cong \mathcal{O}_S$. 

    From the viewpoint of cohomology, the transition data $g_{ij}\in \Gamma(U_i\cap U_j, \mathcal{O}_S^\times)$ used to glue $P_\mathcal{L}$ satisfies precisely the Čech 1-cocycle condition $g_{ij}g_{jk}=g_{ik}$ over $U_i\cap U_j\cap U_k$. Moreover, if we change the basis of the local trivialization $\varphi_i$ over each $U_i$ by a nowhere vanishing function $c_i\in \Gamma(U_i, \mathcal{O}_S^\times)$, the new transition data becomes $c_i g_{ij} c_j^{-1}$, so a different choice of trivializations changes the data exactly by a Čech 1-coboundary. Thus the transition data determines a Čech cohomology class $[g_{ij}]\in \check{H}^1(\{U_i\}, \mathcal{O}_S^\times)$, whose image in sheaf cohomology corresponds to the isomorphism class $[\mathcal{L}]\in H^1_\Zar(S, \mathcal{O}_S^\times)\cong \Pic(S)$ of $\mathcal{L}$.

    Note that this gluing was carried out at the level of Zariski open sets. To make the distinction, we write $H^1_\Zar(S, \mathcal{O}_S^\times)$ for the (ordinary) sheaf cohomology with respect to Zariski open sets. Every Zariski covering is an fppf covering, and it is known that there is a natural inclusion

    $$H^1_\Zar(S, \mathcal{O}_S^\times)\hookrightarrow H^1_\fppf(S, \mathbb{G}_m)$$

    In particular, if $H^1_\fppf(S, \mathbb{G}_m)=0$, then $H^1_\Zar(S, \mathcal{O}_S^\times)=0$ as well. Interestingly, for a general group scheme $G$ the inclusion $H^1_\Zar(S, G)\hookrightarrow H^1_\fppf(S, G)$ can be strict. In other words, there may be $G$-torsors that are more twisted, being locally trivial over an fppf covering but not trivial over any Zariski open cover, and the $\mathbb{Z}/2$-torsor $P=\Spec \mathbb{C}\rightarrow \Spec \mathbb{R}$ of the first example is precisely such a case. There we have $H^1_\Zar(\Spec \mathbb{R}, \mathbb{Z}/2)=0$ but $H^1_\fppf(\Spec \mathbb{R}, \mathbb{Z}/2)\cong \mathbb{Z}/2$, so the inclusion $H^1_\Zar \subsetneq H^1_\fppf$ is strict.

    In the special case $G=\mathbb{G}_m$, on the other hand, Grothendieck's version of Hilbert's Theorem 90 states that $H^1_\fppf(X, \mathbb{G}_m)\cong \Pic(X)$ for any scheme $X$. In particular, since every invertible module over a local ring is free of rank $1$, we have $H^1_\fppf(\Spec \mathcal{O}_{S,s}, \mathbb{G}_m)=0$ for each point $s\in S$. Since the trivialization at each point extends to some Zariski open neighborhood, any fppf $\mathbb{G}_m$-torsor is already trivialized over some Zariski open cover and is therefore isomorphic to the frame bundle $P_\mathcal{L}$ of an invertible sheaf. That is, for $\mathbb{G}_m$ the above inclusion is an isomorphism rather than strict, and

    $$H^1_\fppf(S, \mathbb{G}_m)\cong H^1_\Zar(S, \mathcal{O}_S^\times)\cong \Pic(S)$$
    
:::

As [Example 15](#ex15){: data-lid="6vmg1" } shows, for an affine group scheme $G$, the equivalence classes of transition data gluing a $G$-torsor over a covering form the first cohomology set $H^1(S, G)$ (in the fppf topology, $H^1_\fppf(S, G)$). When $G$ is not abelian, $H^1(S, G)$ is only a pointed set without a group structure, but it still classifies all isomorphism classes of $G$-torsors over $S$. Instead of merely counting torsors as a set, we can also treat the groupoid they form as a single geometric object. Quotient stacks such as $[\Spec \mathbb{K}/\mathbb{G}_m]$, which classifies $\mathbb{G}_m$-torsors over a field $\mathbb{K}$, are precisely the objects obtained in this way, and they are the starting point of the theory of stacks.

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*. Graduate texts in mathematics. Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundation of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
