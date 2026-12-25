---
title: "Sheaf Cohomology of Schemes"
description: "We define the sheaf cohomology of schemes and prove that it agrees with Čech cohomology, along with Serre vanishing. We also cover Serre's criterion for ampleness and Hilbert polynomials."
excerpt: "Serre vanishing and the cohomological criterion for ampleness"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/sheaf_cohomology_of_schemes
sidebar: 
    nav: "scheme_theory-en"

date: 2026-06-21
weight: 18
translated_at: 2026-08-02T05:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-29T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [\[Algebraic Varieties\] §Sheaf Cohomology](/en/math/algebraic_varieties/sheaf_cohomology){: data-lid="43wxo" }, we defined sheaf cohomology on (quasi-projective) varieties via derived functors, and saw how to compute the cohomology of quasi-coherent sheaves by comparing it with Čech cohomology and applying Leray's theorem. Now that quasi-coherent sheaves are available in the language of schemes, we can do the same for schemes. The key point is that the quasi-projective hypothesis in that post was stronger than necessary; once we have separatedness and the vanishing theorem for quasi-coherent sheaves on affine schemes, the same results can be proved.

As in the previous few posts, our goal is to lift to schemes the material already treated in [\[Algebraic Varieties\] §Sheaf Cohomology](/en/math/algebraic_varieties/sheaf_cohomology){: data-lid="3yvpf" }. We will carry out some calculations directly, but we leave most of them to the earlier posts and concentrate on translating the results into the new language.

## Cohomology as a Derived Functor

The category $\Sh(X)$ of sheaves of abelian groups on a scheme $X$ is again an abelian category with enough injectives. Thus we can define the derived functors of the global section functor exactly as in [\[Algebraic Varieties\] §Sheaf Cohomology](/en/math/algebraic_varieties/sheaf_cohomology){: data-lid="mokuj" }. As before, we are mainly interested in quasi-coherent sheaves, but both the definition and the resolutions live in $\Sh(X)$.

::: Definition 1
For a sheaf $\mathcal{F}$ on a scheme $X$, we take the right derived functors of the global section functor $\Gamma(X, -):\Sh(X) \rightarrow \Ab$ ([\[Homological Algebra\] §Derived Functors, ⁋Definition 9](/en/math/homological_algebra/derived_functors#def9){: data-lid="9hwny" }) and define the $i$-th *sheaf cohomology* of $\mathcal{F}$ by

$$H^i(X, \mathcal{F})=R^i\Gamma(X, -)(\mathcal{F})=\frac{\ker\bigl(\Gamma(X, \mathcal{I}^i) \rightarrow \Gamma(X, \mathcal{I}^{i+1})\bigr)}{\im\bigl(\Gamma(X, \mathcal{I}^{i-1}) \rightarrow \Gamma(X, \mathcal{I}^i)\bigr)}$$

where $0 \rightarrow \mathcal{F} \rightarrow \mathcal{I}^\bullet$ is an injective resolution in $\Sh(X)$.
:::

This is simply [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Definition 1](/en/math/algebraic_varieties/sheaf_cohomology#def1){: data-lid="bdg58" } carried over to an arbitrary scheme, and its formal properties, including independence of the choice of $\mathcal{I}^\bullet$, all follow from standard arguments in homological algebra. In particular, $H^0(X, \mathcal{F})=\Gamma(X, \mathcal{F})$, and a short exact sequence of sheaves induces a long exact sequence.

Since $\Gamma(X, -)$ is a functor on $\Sh(X)$, the cohomology $H^i(X, \mathcal{F})$ is a priori only an abelian group. When $\mathcal{F}$ is an $\mathcal{O}_X$-module, however, it acquires a $\Gamma(X, \mathcal{O}_X)$-module structure. For each $a\in\Gamma(X, \mathcal{O}_X)$, multiplication by $a$ is an endomorphism of $\mathcal{F}$ in $\Sh(X)$, so by functoriality it induces an endomorphism of $H^i(X, \mathcal{F})$, and this assignment preserves multiplication. Since $R^i\Gamma(X, -)$ is an additive functor, the map $a\mapsto H^i(m_a)$ also preserves addition. It is therefore a ring homomorphism $\Gamma(X, \mathcal{O}_X) \rightarrow \End_\mathbb{Z}\bigl(H^i(X, \mathcal{F})\bigr)$, which gives the desired module structure.

::: Proposition 2
For a short exact sequence of sheaves

$$0 \rightarrow \mathcal{F}' \rightarrow \mathcal{F} \rightarrow \mathcal{F}'' \rightarrow 0$$

there exists a long exact sequence

$$0 \rightarrow H^0(X, \mathcal{F}') \rightarrow H^0(X, \mathcal{F}) \rightarrow H^0(X, \mathcal{F}'') \xrightarrow{\delta} H^1(X, \mathcal{F}') \rightarrow H^1(X, \mathcal{F}) \rightarrow \cdots$$
:::
::: Proof
Since $\Gamma(X, -)$ is a left exact functor and $\Sh(X)$ has enough injectives, this is just the long exact sequence of the $\delta$-functor defined by the right derived functors.
:::

## Cohomology of Affine Schemes

We also introduced Čech cohomology in [\[Algebraic Varieties\] §Sheaf Cohomology](/en/math/algebraic_varieties/sheaf_cohomology){: data-lid="5pgvu" }. Its definition makes sense for any topological space, so it applies to schemes without modification. As in that post, [Definition 1](#def1){: data-lid="rlbuq" } captures precisely what sheaf cohomology is, but for actual computations one usually passes to Čech cohomology. What made this possible was [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Proposition 12](/en/math/algebraic_varieties/sheaf_cohomology#prop12){: data-lid="fjzpr" }, which states that the higher cohomology of a quasi-coherent sheaf on an affine variety vanishes. The scheme version is as follows.

::: Theorem 3 (Serre)
Let $A$ be a Noetherian ring. For the affine scheme $X=\Spec A$ and a quasi-coherent sheaf $\mathcal{F}=\widetilde{M}$ on it,

$$H^i(X, \mathcal{F})=0 \qquad (i>0)$$

holds.
:::
::: Proof
By [§Quasi-Coherent Sheaves, ⁋Theorem 9](/en/math/scheme_theory/quasicoherent_sheaves#thm9){: data-lid="wzd4l" }, $\QCoh(\Spec A)$ is equivalent to $\rMod{A}$, so $\mathcal{F}=\widetilde{M}$ for some $A$-module $M$. Since $\rMod{A}$ has enough injectives, we may take an injective resolution

$$0 \rightarrow M \rightarrow I^0 \rightarrow I^1 \rightarrow \cdots$$

of $M$. Since the associated sheaf functor $\widetilde{(-)}$ is exact ([§Quasi-Coherent Sheaves, ⁋Proposition 6](/en/math/scheme_theory/quasicoherent_sheaves#prop6){: data-lid="zglxv" }),

$$0 \rightarrow \widetilde{M} \rightarrow \widetilde{I^0} \rightarrow \widetilde{I^1} \rightarrow \cdots$$

is a resolution of sheaves on $\Spec A$. We claim that each $\widetilde{I^k}$ is $\Gamma(\Spec A, -)$-acyclic. Granting this, by [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Proposition 17](/en/math/algebraic_varieties/sheaf_cohomology#prop17){: data-lid="9uyp8" } we obtain

$$H^i(\Spec A, \widetilde{M})\cong H^i\bigl(\Gamma(\Spec A, \widetilde{I^\bullet})\bigr)=H^i(I^\bullet)$$

Here the second equality holds because the global sections of the associated sheaf recover the original module ([§Quasi-Coherent Sheaves, ⁋Definition 4](/en/math/scheme_theory/quasicoherent_sheaves#def4){: data-lid="n4vfi" }), and since $M \rightarrow I^\bullet$ is a quasi-isomorphism, the cohomology on the right vanishes for all $i>0$. Thus $H^i(\Spec A, \widetilde{M})=0$ ($i>0$).

It remains to show that the associated sheaf $\widetilde{I}$ of an injective $A$-module $I$ is acyclic. For this, we show that $\widetilde{I}$ is flasque. ([\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Proposition 16](/en/math/algebraic_varieties/sheaf_cohomology#prop16){: data-lid="togdz" }) Every open subset of $\Spec A$ is of the form $U=\Spec A\setminus Z(\mathfrak{a})$, so it suffices to show that the restriction $\widetilde{I}(\Spec A)=I\rightarrow\widetilde{I}(U)$ is surjective for each such $U$. The sections of a quasi-coherent sheaf are related to local cohomology by an exact sequence

$$I\rightarrow\widetilde{I}(U)\rightarrow H^1_{\mathfrak{a}}(I)\rightarrow 0$$

where $H^i_{\mathfrak{a}}(M)=\varinjlim_n\Ext^i_A(A/\mathfrak{a}^n,M)$. Since $I$ is injective, $\Ext^1_A(A/\mathfrak{a}^n,I)=0$ for all $n$, so $H^1_{\mathfrak{a}}(I)=0$ and the restriction above is surjective. For any two open subsets $V\subseteq U$, the map $I \rightarrow \widetilde{I}(V)$ factors through $\widetilde{I}(U)$, so $\widetilde{I}(U) \rightarrow \widetilde{I}(V)$ is also surjective. Hence $\widetilde{I}$ is flasque.
:::

The Noetherian hypothesis in [Theorem 3](#thm3){: data-lid="97nig" } is there only to simplify the proof; the result in fact holds for an arbitrary ring $A$. The general proof is beyond the scope of this post, so we omit it, and we use the general form only in [Corollary 4](#cor4){: data-lid="purjn" } and [Corollary 5](#cor5){: data-lid="qk3lk" } below and in [Theorem 7](#thm7){: data-lid="vrria" }, which deals with projective space over an arbitrary ring.

In any case, the point of this theorem is that affine schemes are *simple* spaces from the viewpoint of cohomology. All the information about a quasi-coherent sheaf on an affine scheme is contained in $H^0$, that is, in its module of global sections, and higher cohomology contributes nothing new. This is the algebro-geometric counterpart of a topological space being contractible from the viewpoint of Čech cohomology.

The relative form of [Theorem 3](#thm3){: data-lid="y8v8g" } is the following.

::: Corollary 4
For an affine morphism $f:X\rightarrow Y$ and a quasi-coherent sheaf $\mathcal{F}$ on $X$,

$$R^qf_\ast\mathcal{F}=0\qquad(q>0)$$

and for every $i$,

$$H^i(Y,f_\ast\mathcal{F})\cong H^i(X,\mathcal{F})$$

:::
::: Proof
The sheaf $R^qf_\ast\mathcal{F}$ is the sheafification of the presheaf $V\mapsto H^q(f^{-1}(V),\mathcal{F}\vert_{f^{-1}(V)})$. If $V\subseteq Y$ is affine, then $f^{-1}(V)$ is also affine because $f$ is an affine morphism. Since $\mathcal{F}\vert_{f^{-1}(V)}$ is quasi-coherent, this cohomology vanishes for $q>0$ by [Theorem 3](#thm3){: data-lid="ndyjr" }. The affine open subsets form a base for $Y$, so $R^qf_\ast\mathcal{F}=0$. Therefore, in the Leray spectral sequence of [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Proposition 19](/en/math/algebraic_varieties/sheaf_cohomology#prop19){: data-lid="ayoz9" }, only the row $q=0$ remains, which gives the second isomorphism.
:::

We immediately obtain Leray's theorem for affine covers of schemes. [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Theorem 11](/en/math/algebraic_varieties/sheaf_cohomology#thm11){: data-lid="lun3p" } states that if $\mathcal{F}$ is acyclic on all finite intersections of the cover $\mathcal{U}$, then $\check{H}^p(\mathcal{U}, \mathcal{F})\cong H^p(X, \mathcal{F})$; since this is a theorem about topological spaces, it applies directly to schemes. The only hypothesis we need to add is separatedness, which ensures that intersections of affines are again affine. ([§Valuation Rings, ⁋Definition 3](/en/math/scheme_theory/valuative_criteria#def3){: data-lid="v66wp" })

::: Corollary 5
For a separated scheme $X$, a quasi-coherent sheaf $\mathcal{F}$ on it, and an affine open cover $\mathcal{U}=\{U_i\}$, we have

$$\check{H}^p(\mathcal{U}, \mathcal{F})\cong H^p(X, \mathcal{F})$$

for all $p$.
:::
::: Proof
By [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Theorem 11](/en/math/algebraic_varieties/sheaf_cohomology#thm11){: data-lid="6k1yz" }, it suffices to show that $\mathcal{F}$ is acyclic on every finite intersection $U_{i_0}\cap\cdots\cap U_{i_p}$ of members of $\mathcal{U}$. Since $X$ is separated, the diagonal morphism $\Delta:X \rightarrow X\times_{\Spec \mathbb{Z}}X$ is a closed embedding, and therefore the intersection $U_i\cap U_j$ of any two affine open subsets $U_i, U_j$ is again affine. Indeed, $U_i\cap U_j$ is the fiber product $U_i\times_X U_j$, which is isomorphic to the closed subscheme $\Delta^{-1}(U_i\times U_j)$ of the affine scheme $U_i\times_{\Spec \mathbb{Z}}U_j$, hence affine. Repeating this argument shows that the finite intersection $U_{i_0}\cap\cdots\cap U_{i_p}$ is also affine. The restriction of $\mathcal{F}$ to it is then a quasi-coherent sheaf on an affine scheme, so it is acyclic by [Theorem 3](#thm3){: data-lid="018pe" }, and the hypothesis of [\[Algebraic Varieties\] §Sheaf Cohomology, ⁋Theorem 11](/en/math/algebraic_varieties/sheaf_cohomology#thm11){: data-lid="dp5vn" } is satisfied.
:::

Therefore, on a separated scheme, we obtain derived functor cohomology simply by choosing one affine cover and computing its Čech complex. A morphism between affine schemes is always separated ([§Valuation Rings, ⁋Lemma 5](/en/math/scheme_theory/valuative_criteria#lem5){: data-lid="3xnxl" }), and projective schemes, including $\mathbb{P}^n$, are also separated, so this corollary applies to most schemes we actually deal with.

## Line Bundles on Projective Space

We now treat the cohomology of the line bundle $\mathcal{O}(d)$ on projective space at the level of schemes, using a Čech calculation for an affine cover. Just as we used the *graded* ring $A[\x_0,\ldots, \x_n]$ to define projective space over a ring $A$ as $\mathbb{P}^n_A=\Proj A[\x_0,\ldots, \x_n]$ ([§Projective Space and the Proj Construction, ⁋Definition 1](/en/math/scheme_theory/projective_schemes#def1){: data-lid="e9177" }), we must first define $\mathcal{O}(d)$ in the language of graded modules.

::: Definition 6
Let $S_\bullet=A[\x_0,\ldots, \x_n]$ with the standard grading, and let $S(d)$ be the degree $d$ shift of $S_\bullet$, that is, the graded $S_\bullet$-module with grading given by

$$S(d)_m=S_{d+m}$$

On each chart of the standard affine cover

$$\mathcal{U}=\{D_+(\x_i)=\Spec S_{(\x_i)}\}$$

of $\mathbb{P}_A^n=\Proj S_\bullet$, we regard the degree $0$ part

$$M_i=\bigl(S(d)_{\x_i}\bigr)_0=\x_i^d\cdot S_{(\x_i)}$$

of the localization $S(d)_{\x_i}$ as an $S_{(\x_i)}$-module and take its associated sheaf $\widetilde{M_i}$. The quasi-coherent sheaf on $\mathbb{P}^n_A$ obtained by gluing these sheaves via the natural identifications on overlaps is called the *twisting sheaf* $\mathcal{O}(d)$.
:::

In [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Example 12](/en/math/algebraic_varieties/line_bundles#ex12){: data-lid="yjpdw" }, we described $\mathcal{O}(d)$ by specifying a trivialization $\phi_i(s)=s\cdot\x_i^{-d}$ on each standard open set $D_+(\x_i)$, where $\x_i\neq 0$, and taking as data the transition functions $(\x_i/\x_j)^d$ obtained by comparing the two trivializations on overlaps. In this description, the space of sections over $D_+(\x_i)$ was $\x_i^d\cdot\mathcal{O}(D_+(\x_i))$. [Definition 6](#def6){: data-lid="r4i46" } takes this space itself as the starting point, working directly with the module $M_i=\x_i^d\cdot S_{(\x_i)}$ over the coordinate ring $S_{(\x_i)}$ of $D_+(\x_i)$. To see that the two descriptions agree, it is enough to check, using [§Quasi-Coherent Sheaves, ⁋Definition 4](/en/math/scheme_theory/quasicoherent_sheaves#def4){: data-lid="2vj2s" }, that the sections of the sheaf in [Definition 6](#def6){: data-lid="32cq6" } are exactly $\mathcal{O}(d)(D_+(\x_i))=M_i$. The shift in grading to $S(d)$ is a notational device that moves the degree $d$ part of $S_{\x_i}$ to degree $0$, the part each chart takes as its functions.

As we saw in [\[Algebraic Varieties\] §Line Bundles and Vector Bundles, ⁋Example 12](/en/math/algebraic_varieties/line_bundles#ex12){: data-lid="m6702" }, the basic motivation is as follows. Homogeneous polynomials of degree $d$ are needed to describe closed subschemes of projective space, but they cannot be regarded as actual functions, because only their zero sets are well defined, not their values. One way around this is to restrict to the open set $D_+(\x_i)$ where the coordinate $\x_i$ is nonzero, divide the polynomial by $\x_i^d$ so that it has degree $0$, and treat the result as a function on this open set. However, this amounts to choosing a non-canonical trivialization on each chart $D_+(\x_i)$. These choices differ from chart to chart and are not compatible on overlaps, so the resulting functions still do not define a global section of $\mathcal{O}_{\mathbb{P}^n_A}$. If we define $\mathcal{O}(d)$ as above, however, these *functions* on the various charts together give a global section of this sheaf, and that section is the original polynomial itself. Moreover, since $M_i$ is a free $S_{(\x_i)}$-module of rank $1$ generated by $\x_i^d$ and the transition functions $(\x_i/\x_j)^d$ are invertible, this sheaf is an invertible sheaf ([§Quasi-Coherent Sheaves, ⁋Definition 12](/en/math/scheme_theory/quasicoherent_sheaves#def12){: data-lid="17r16" }), and can thus be viewed as the line bundle $\mathcal{O}(d)$. Describing an object by data on each chart together with comparisons on overlaps is precisely what goes into a Čech complex. Therefore, how these data glue is determined exactly by the (Čech) cohomology of $\mathcal{O}(d)$.

::: Theorem 7 (Bott)
The cohomology of the line bundle $\mathcal{O}(d)$ on the projective space $\mathbb{P}^n_A$ over a ring $A$ is given by

$$H^q(\mathbb{P}^n_A, \mathcal{O}(d))=\begin{cases}A[\x_0,\ldots, \x_n]_d & q=0,\ d\geq 0 \\ A[\x_0^{-1},\ldots, \x_n^{-1}]_{-d-n-1} & q=n,\ d\leq -n-1 \\ 0 & \text{otherwise}\end{cases}$$

In particular, for $0<q<n$ it vanishes for every $d$.
:::
::: Proof
Since $\mathbb{P}^n_A$ is a separated scheme, by [Corollary 5](#cor5){: data-lid="uih9d" } its Čech cohomology with respect to the standard affine cover $\mathcal{U}=\{D_+(\x_i)\}$ is the derived functor cohomology. This Čech complex is literally the same as the one in the proof of [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="347fd" }. That is, on each intersection $D_+(\x_{i_0}\cdots\x_{i_p})$, the sections of $\mathcal{O}(d)$ are generated over $A$ by the degree $d$ monomials in which only $\x_{i_0},\ldots, \x_{i_p}$ may appear in the denominator,

$$\x_0^{a_0}\cdots\x_n^{a_n}, \qquad \sum_{j=0}^n a_j=d,\quad a_j\geq 0\ \text{for}\ j\not\in\{i_0,\ldots, i_p\}$$

and the coboundary map is given by the same alternating sum. The proof there starts from the observation that the coboundary map does not change the exponent vector $a=(a_0,\ldots, a_n)$ of a monomial, and splits the Čech complex into subcomplexes indexed by $a$. Let $N_{<0}(a)$ denote the set of positions with negative exponents. The condition above says that $\x^a$ is regular on $D_+(\x_{i_0}\cdots\x_{i_p})$ if and only if $N_{<0}(a)\subseteq\{i_0,\ldots, i_p\}$, so the subcomplex corresponding to $a$ is the cochain complex of the simplex formed by the subsets of indices containing $N_{<0}(a)$. This subcomplex contributes only to $q=0$ when $N_{<0}(a)$ is empty, only to $q=n$ when it is the entire set, and nothing otherwise, which gives all three cases at once. The argument never uses that the coefficients form a field, only that each subcomplex consists of free $A$-modules, so the same proof read with coefficients in $A$ yields the result.

Finally, the reason for writing the space obtained for $q=n$, $d\leq -n-1$ as $A[\x_0^{-1},\ldots, \x_n^{-1}]_{-d-n-1}$ is the one explained right after [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="7jzn4" }. Under the substitution $\y_j=\x_j^{-1}$, the monomials of degree $d$ with all exponents at most $-1$ become monomials of degree $\lvert d\rvert$ with all exponents at least $1$. Removing the common factor $\y_0\cdots\y_n$ then gives a one-to-one correspondence with the space of *negative degree* monomials of degree $\lvert d\rvert-(n+1)=-d-n-1$.
:::

## Coherent Sheaves on Noetherian Projective Schemes

We now turn to the more general case of the cohomology of a coherent sheaf $\mathcal{F}$ on a Noetherian projective scheme $X$. There are two key results. One is that each $H^i(X, \mathcal{F})$ is finite-dimensional, and the other is Serre vanishing, which states that the higher cohomology vanishes once $\mathcal{F}$ is twisted sufficiently.

One of our tools is the line bundle $\mathcal{O}_X(1)$ on a projective scheme. By definition, a projective scheme $X$ comes with a closed embedding $\iota: X\hookrightarrow \mathbb{P}^n$, and we can pull back the line bundle $\mathcal{O}_{\mathbb{P}^n}(1)$ on $\mathbb{P}^n$ to define

$$\mathcal{O}_X(1)=\mathcal{O}_{\mathbb{P}^n}(1)\vert_X=\iota^\ast \mathcal{O}_{\mathbb{P}^n}(1)$$

The restrictions $\x_0\vert_X,\ldots, \x_n\vert_X$ of the coordinates globally generate $\mathcal{O}_X(1)$, and the morphism they define is precisely the inclusion $X\hookrightarrow\mathbb{P}^n_\mathbb{K}$, so we may think of this line bundle as essentially the embedding itself. That is, $\mathcal{O}_X(1)$ is a very ample invertible sheaf ([§Divisors and Linear Systems, ⁋Definition 17](/en/math/scheme_theory/divisors_and_linear_systems#def17){: data-lid="kzhf5" }), and for any coherent sheaf $\mathcal{F}$ we write $\mathcal{F}(d)=\mathcal{F}\otimes_{\mathcal{O}_X}\mathcal{O}_X(d)$.

The key observation is that cohomology is preserved along the closed embedding $\iota:X\hookrightarrow\mathbb{P}^n$. That is, for any quasi-coherent sheaf $\mathcal{F}$ on $X$, we have

$$H^i(X, \mathcal{F})\cong H^i(\mathbb{P}^n, \iota_\ast\mathcal{F})\tag{$\ast$}$$

This is because the two sides are computed by the same Čech complex. Indeed, since a closed embedding is an affine morphism ([§Closed Subschemes, ⁋Proposition 3](/en/math/scheme_theory/closed_subschemes#prop3){: data-lid="3j7fw" }), each $U_i=\iota^{-1}(D_+(\x_i))$ is an affine scheme and $\{U_i\}$ is an affine open cover of $X$. By the definition of pushforward,

$$(\iota_\ast\mathcal{F})(D_+(\x_{i_0}\cdots\x_{i_p}))=\mathcal{F}\bigl(\iota^{-1}(D_+(\x_{i_0})\cap\cdots\cap D_+(\x_{i_p}))\bigr)=\mathcal{F}(U_{i_0}\cap\cdots\cap U_{i_p})$$

and the restriction maps also correspond, so the Čech complex of $\mathcal{F}$ with respect to $\{U_i\}$ and the Čech complex of $\iota_\ast\mathcal{F}$ with respect to $\mathcal{U}$ are the same. Now $X$ and $\mathbb{P}^n$ are both projective schemes, hence separated, and $\iota_\ast\mathcal{F}$ is also quasi-coherent ([§Quasi-Coherent Sheaves, ⁋Theorem 16](/en/math/scheme_theory/quasicoherent_sheaves#thm16){: data-lid="3iyb5" }), so by [Corollary 5](#cor5){: data-lid="30nfy" } the cohomology of this single complex computes both sides, which gives the isomorphism above.

The two theorems below both start from the fact that a coherent sheaf becomes generated by its global sections after sufficient twisting, so we establish this first.

::: Lemma 8
Let $\mathcal{F}$ be a coherent sheaf on the projective space $\mathbb{P}^n_\mathbb{K}$ over a field $\mathbb{K}$. Then $\mathcal{F}(d)$ is globally generated for all sufficiently large $d\gg 0$.
:::
::: Proof
Let $S_\bullet=\mathbb{K}[\x_0,\ldots, \x_n]$ and consider the graded $S_\bullet$-module

$$\Gamma_\ast(\mathcal{F})=\bigoplus_{m\in\mathbb{Z}}\Gamma(\mathbb{P}^n, \mathcal{F}(m))$$

We first show that on each standard affine chart

$$\Gamma(D_+(\x_j), \mathcal{F})=\Gamma_\ast(\mathcal{F})_{(\x_j)}$$

This requires showing that every section on $D_+(\x_j)$ comes from a global twisted section. In other words, given any section on $D_+(\x_j)$, its product with a sufficiently large power of $\x_j$ comes from a global section on $\mathbb{P}^n$.

We check this chart by chart and then glue. To shorten notation, write $U_i=D_+(\x_i)$. Fix $s\in\Gamma(U_j, \mathcal{F})$ and consider each $i$. Since $U_i\cap U_j$ is the principal open set in $U_i=\Spec S_{(\x_i)}$ obtained by inverting $\x_j/\x_i$, [§Quasi-Coherent Sheaves, ⁋Proposition 5](/en/math/scheme_theory/quasicoherent_sheaves#prop5){: data-lid="d6vgv" } gives

$$\Gamma(U_i\cap U_j, \mathcal{F})=\Gamma(U_i, \mathcal{F})_{\x_j/\x_i}$$

That is, $s\vert_{U_i\cap U_j}$ is $t_i\vert_{U_i\cap U_j}$ divided by $(\x_j/\x_i)^{e_i}$ for suitable $e_i\geq0$ and $t_i\in\Gamma(U_i, \mathcal{F})$. Multiplying both sides by $\x_i^{e_i}(\x_j/\x_i)^{e_i}=\x_j^{e_i}$ gives

$$\x_j^{e_i}\cdot s\vert_{U_i\cap U_j}=(\x_i^{e_i}t_i)\vert_{U_i\cap U_j}$$

Both sides of this equation are sections of $\mathcal{F}(e_i)$, and the right-hand side is the restriction of the section $\x_i^{e_i}t_i\in\Gamma(U_i, \mathcal{F}(e_i))$, which is defined on all of $U_i$. Thus $\x_j^{e_i}s$ extends to $U_i$. Since there are finitely many charts, we may let $e=\max e_i$. Setting

$$u_i=\x_j^{e-e_i}\x_i^{e_i}t_i\in\Gamma(U_i, \mathcal{F}(e))$$

we have $u_i\vert_{U_i\cap U_j}=\x_j^es\vert_{U_i\cap U_j}$ for all $i$. What remains is the cocycle condition, that is, whether the sections $u_i$ and $u_{i'}$ obtained from two different charts agree on $U_i\cap U_{i'}$. Their difference is $0$ on $U_i\cap U_{i'}\cap U_j$, and this open set is again obtained from $U_i\cap U_{i'}$ by inverting a ratio of $\x_j$, so by the same localization equality a suitable power of $\x_j$ annihilates the difference. Since there are finitely many such pairs, we can choose a sufficiently large common integer $f$ such that the sections $\x_j^fu_i$ agree and glue to a single $t\in\Gamma(\mathbb{P}^n, \mathcal{F}(e+f))$, with $t\vert_{U_j}=\x_j^{e+f}s$.

Conversely, suppose that $t/\x_j^m$ is $0$ on $U_j$ for some $t\in\Gamma(\mathbb{P}^n, \mathcal{F}(m))$. Then for each $i$, the restriction of $t\vert_{U_i}$ to $U_i\cap U_j$ is $0$, so by the localization equality above there exists $q_i$ such that $(\x_j/\x_i)^{q_i}t\vert_{U_i}=0$. Since there are finitely many charts, letting $q=\max q_i$ gives $\x_j^qt=0$, and therefore $t/\x_j^m$ is already $0$ in $\Gamma_\ast(\mathcal{F})_{(\x_j)}$. This proves the equality.

Now the right-hand side $\Gamma_\ast(\mathcal{F})_{(\x_j)}$ is a finitely generated module over $S_{(\x_j)}$, so for each chart its generators can be written in the form

$$m_{jk}/\x_j^{e_{jk}},\qquad m_{jk}\in\Gamma(\mathbb{P}^n, \mathcal{F}(e_{jk}))$$

Since there are finitely many charts and finitely many generators, $d_0=\max_{j,k}e_{jk}$ is well defined. Multiplying each $m_{jk}$ by $\x_j^{d_0-e_{jk}}$ gives sections $m_{jk}\x_j^{d_0-e_{jk}}\in\Gamma(\mathbb{P}^n, \mathcal{F}(d_0))$, which generate the stalks of $\mathcal{F}(d_0)$ on each $D_+(\x_j)$. These charts cover $\mathbb{P}^n$, so $\mathcal{F}(d_0)$ is globally generated, and if $d\geq d_0$, then $\mathcal{F}(d)=\mathcal{F}(d_0)\otimes\mathcal{O}(d-d_0)$ is also globally generated.
:::

::: Theorem 9
For a Noetherian projective scheme $X$ over a field $\mathbb{K}$ and a coherent sheaf $\mathcal{F}$ on it, each $H^i(X, \mathcal{F})$ is a finite-dimensional $\mathbb{K}$-vector space, and is $0$ for sufficiently large $i$.
:::
::: Proof
By the isomorphism $(\ast)$ above, we may assume $X=\mathbb{P}^n_{\mathbb{K}}$ once we check that the quasi-coherent sheaf $\iota_\ast\mathcal{F}$ ([§Quasi-Coherent Sheaves, ⁋Theorem 16](/en/math/scheme_theory/quasicoherent_sheaves#thm16){: data-lid="hcown" }) is a coherent sheaf on $\mathbb{P}^n$. For this, we only need to check the finite type condition affine-locally. Since $\iota$ is a closed embedding, on each chart $\iota_\ast\mathcal{F}$ is a finitely generated module over the $A$-algebra $A/I$, viewed as an $A$-module. Because $A \rightarrow A/I$ is surjective, elements that generate this module over $A/I$ also generate it over $A$.

Thus it suffices to prove the statement for a coherent sheaf $\mathcal{F}$ on $\mathbb{P}^n$. First, $H^i=0$ in all cohomological degrees $i>n$: since $\mathbb{P}^n$ is covered by $n+1$ open sets, these terms are already $0$ in the Čech complex.

We now prove the finiteness of the remaining terms by descending induction on $i$. Since we have just shown that the cohomology is $0$ in large degrees, it suffices to prove the inductive step. For any coherent sheaf $\mathcal{F}$, by [Lemma 8](#lem8){: data-lid="zl32s" }, $\mathcal{F}(d)$ is globally generated for a suitable $d\gg 0$, so finitely many global sections give a surjection

$$\mathcal{O}_{\mathbb{P}^n}^{\oplus r} \twoheadrightarrow \mathcal{F}(d)$$

and twisting this by $\mathcal{O}(-d)$ yields $\mathcal{O}(-d)^{\oplus r}\twoheadrightarrow\mathcal{F}$. Since $\mathbb{P}^n$ is Noetherian, on each affine chart a submodule of a finitely generated module is again finitely generated ([\[Commutative Algebra\] §Basic Notions, ⁋Theorem 3](/en/math/commutative_algebra/basic_notions#thm3){: data-lid="edtzn" }). The kernel $\mathcal{K}$ of this surjection is therefore also of finite type, hence coherent. The short exact sequence of coherent sheaves

$$0 \rightarrow \mathcal{K} \rightarrow \mathcal{O}(-d)^{\oplus r} \rightarrow \mathcal{F} \rightarrow 0$$

gives a long exact sequence containing

$$H^i(\mathbb{P}^n, \mathcal{O}(-d)^{\oplus r}) \rightarrow H^i(\mathbb{P}^n, \mathcal{F}) \rightarrow H^{i+1}(\mathbb{P}^n, \mathcal{K})$$

Here the left term is finite-dimensional by [Theorem 7](#thm7){: data-lid="0kuk5" }, and the right term is finite-dimensional by the induction hypothesis, so the middle term $H^i(\mathbb{P}^n, \mathcal{F})$ is also finite-dimensional.
:::

The key step in the proof above is to twist a coherent sheaf until it is globally generated and then cover it by a free sheaf. The finiteness of cohomology on $\mathbb{P}^n$ then passes along the long exact sequence and gives the theorem. But [Theorem 7](#thm7){: data-lid="fk91z" } shows not only that the cohomology is finite-dimensional in every degree, but also that it vanishes entirely in high degrees. Pursuing the argument in this direction yields the following result.

::: Theorem 10 (Serre Vanishing)
Let $X$ be a Noetherian projective scheme over a field $\mathbb{K}$ and $\mathcal{F}$ a coherent sheaf on it. Then for all sufficiently large $d\gg 0$,

$$H^i(X, \mathcal{F}(d))=0 \qquad (i>0)$$

holds. Moreover, $\mathcal{F}(d)$ is globally generated for such $d$.
:::
::: Proof
As in [Theorem 9](#thm9){: data-lid="3uri2" }, by $(\ast)$ we may reduce to the case where $X=\mathbb{P}^n_{\mathbb{K}}$ and $\mathcal{O}_X(1)=\mathcal{O}(1)$. Since the statement involves twisting, this reduction also requires

$$\iota_\ast(\mathcal{F}(d))\cong(\iota_\ast\mathcal{F})(d)$$ 

which, since $\mathcal{O}_X(1)=\iota^\ast\mathcal{O}(1)$, follows immediately from [§Quasi-Coherent Sheaves, ⁋Proposition 17](/en/math/scheme_theory/quasicoherent_sheaves#prop17){: data-lid="kgf0g" }.

Global generation also carries over under this reduction. Indeed, for a closed embedding we have $(\iota_\ast\mathcal{G})_{\iota(x)}=\mathcal{G}_x$ at each $x\in X$ and $\Gamma(\mathbb{P}^n, \iota_\ast\mathcal{G})=\Gamma(X, \mathcal{G})$, so if $(\iota_\ast\mathcal{F})(d)$ is globally generated, then so is $\mathcal{F}(d)$. Now [Lemma 8](#lem8){: data-lid="8rh3g" } provides a $d_0$ such that $\mathcal{F}(d)$ is globally generated for every $d\geq d_0$, so only the vanishing remains.

We prove the vanishing by descending induction on $i$, just as in [Theorem 9](#thm9){: data-lid="93fvo" }. For $i>n$ we have $H^i=0$ by the number of charts, so it suffices to prove the inductive step. Let $i\geq1$. By global generation, we can choose a surjection $\mathcal{O}^{\oplus r}\twoheadrightarrow\mathcal{F}(d_0)$ and obtain a short exact sequence

$$0 \rightarrow \mathcal{K} \rightarrow \mathcal{O}^{\oplus r} \rightarrow \mathcal{F}(d_0) \rightarrow 0$$

where the kernel $\mathcal{K}$ is coherent for the same reason as in the proof of [Theorem 9](#thm9){: data-lid="v7phl" }. Twisting this by $\mathcal{O}(d-d_0)$ gives

$$0 \rightarrow \mathcal{K}(d-d_0) \rightarrow \mathcal{O}(d-d_0)^{\oplus r} \rightarrow \mathcal{F}(d) \rightarrow 0$$

whose long exact sequence contains

$$H^i(\mathbb{P}^n, \mathcal{O}(d-d_0)^{\oplus r}) \rightarrow H^i(\mathbb{P}^n, \mathcal{F}(d)) \rightarrow H^{i+1}(\mathbb{P}^n, \mathcal{K}(d-d_0))$$

By [Theorem 7](#thm7){: data-lid="k0b9j" }, the left-hand term is $0$ if $d-d_0\gg0$ and $i>0$. The right-hand term vanishes for sufficiently large twists by the induction hypothesis in degree $i+1$ applied to $\mathcal{K}$. Therefore, if $d$ is large enough to make both of these $0$, the middle term $H^i(\mathbb{P}^n, \mathcal{F}(d))$ vanishes. Since only the finitely many values of $i$ from $1$ to $n$ matter, we can choose a common $d_1$ that guarantees vanishing for all $i>0$ at once, and for $d\geq d_1$ we have $H^i(\mathbb{P}^n, \mathcal{F}(d))=0$ ($i>0$).
:::

This is the scheme version of the Serre vanishing in [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Proposition 7](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="3si0f" }. The global generation obtained along with it allows us to write any coherent sheaf as a quotient of a finite direct sum of copies of $\mathcal{O}(-d)$, and repeating this yields a resolution by such sheaves.

## Cohomological Criterion for Ampleness

The results of the preceding section relied crucially on the fact that $\mathcal{O}_X(1)$ comes from an embedding of $X$ into projective space, that is, on its being very ample. We already know from [\[Algebraic Varieties\] §Linear Systems, ⁋Definition 10](/en/math/algebraic_varieties/linear_systems#def10){: data-lid="6gv63" } that very ampleness and ampleness are closely related, so we expect the (scheme version of) ampleness defined in [§Divisors and Linear Systems](/en/math/scheme_theory/divisors_and_linear_systems){: data-lid="43faj" } to be related to these results as well. First, the following holds.

::: Corollary 11
A very ample invertible sheaf $\mathcal{L}$ on a Noetherian projective scheme $X$ over a field $\mathbb{K}$ is ample. ([§Divisors and Linear Systems, ⁋Definition 18](/en/math/scheme_theory/divisors_and_linear_systems#def18){: data-lid="gyrt7" })
:::
::: Proof
Since $\mathcal{L}$ is very ample, it is globally generated by finitely many sections that define a locally closed embedding $\iota:X \rightarrow \mathbb{P}^N_\mathbb{K}$, and $\mathcal{L}\cong\iota^\ast\mathcal{O}(1)$. ([§Divisors and Linear Systems, §§Ample invertible sheaf](/en/math/scheme_theory/divisors_and_linear_systems#ample-invertible-sheaf){: data-lid="17hfi" }) Since $X$ is projective over $\mathbb{K}$, the image $\iota(X)$ is closed ([§Valuation Rings, ⁋Corollary 16](/en/math/scheme_theory/valuative_criteria#cor16){: data-lid="gbzpz" }), and hence $\iota$ is a closed embedding. Then $\mathcal{L}$ can play exactly the role of $\mathcal{O}_X(1)$ in [Theorem 10](#thm10){: data-lid="ha2g2" }, so for any coherent sheaf $\mathcal{F}$ and all sufficiently large $d$, the sheaf $\mathcal{F}\otimes\mathcal{L}^{\otimes d}$ is globally generated. This is the definition of ampleness.
:::

The converse of this corollary does not hold. An ample invertible sheaf may have too few sections to give an embedding, in which case we must pass to a tensor power to obtain more. The following theorem says that this is always possible.

::: Theorem 12
Let $\mathcal{L}$ be an invertible sheaf on a Noetherian projective scheme $X$ over a field $\mathbb{K}$. Then $\mathcal{L}$ is ample if and only if $\mathcal{L}^{\otimes m}$ is very ample for some $m>0$.
:::
::: Proof
Suppose $\mathcal{L}^{\otimes m}$ is very ample. By [Corollary 11](#cor11){: data-lid="rs41o" }, $\mathcal{L}^{\otimes m}$ is ample, and by the second result of [§Divisors and Linear Systems, ⁋Proposition 19](/en/math/scheme_theory/divisors_and_linear_systems#prop19){: data-lid="i7n98" }, $\mathcal{L}$ is also ample.

Conversely, suppose $\mathcal{L}$ is ample. We must construct a locally closed embedding defined by global sections of a suitable power of $\mathcal{L}$. By definition, a suitable power of $\mathcal{L}$ is globally generated, and generating sections always give a morphism $X \rightarrow \mathbb{P}^M$, so what we actually need to show is that this morphism is an embedding.

Let $s_0,\ldots, s_M\in\Gamma(X, \mathcal{L}^{\otimes k})$ be sections globally generating $\mathcal{L}^{\otimes k}$, and consider the morphism $\varphi:X \rightarrow \mathbb{P}^M$ they define. This morphism pulls back the coordinates $\x_i$ of $\mathbb{P}^M$ to $s_i$, so the preimage of the standard chart $D_+(\x_i)$ is precisely the open set $X_{s_i}$ where $s_i$ does not vanish. Since being a closed embedding is local on the target, it suffices to show that the morphisms

$$\varphi\vert_{X_{s_i}}: X_{s_i} \rightarrow D_+(\x_i)$$

are closed embeddings. We claim that if the sections are chosen carefully enough, then each $X_{s_i}$ is affine. The morphism above is then a morphism between affine schemes, and whether it is a closed embedding comes down to the surjectivity of the corresponding ring homomorphism. The coordinate ring of $D_+(\x_i)$ is the polynomial ring generated by the ratios $\x_j/\x_i$, and the ring homomorphism corresponding to $\varphi\vert_{X_{s_i}}$ sends them to $s_j/s_i\in\Gamma(X_{s_i}, \mathcal{O}_X)$, so surjectivity means that these ratios generate $\Gamma(X_{s_i}, \mathcal{O}_X)$ as a $\mathbb{K}$-algebra.

Our first goal is therefore to find sections globally generating $\mathcal{L}^{\otimes k}$ for which all the $X_{s_i}$ are affine. To this end, we construct for each closed point $x\in X$ an affine open set $X_s$ containing $x$. First, choose an affine open neighborhood $U$ of $x$ trivializing $\mathcal{L}$. If a section $s$ satisfies $X_s\subseteq U$, then $X_s$ is affine, since it is the principal open set in $U$ defined by the function $s$. Hence we need a section $s$ that does not vanish at $x$ but vanishes identically on $Y=X\setminus U$.

To find one, give $Y$ the reduced closed subscheme structure and consider its ideal sheaf $\mathcal{I}_Y$. As the kernel of $\mathcal{O}_X \rightarrow \iota_\ast\mathcal{O}_Y$, it is quasi-coherent, and on each affine chart $\Spec A$ it corresponds to an ideal of $A$. Since $X$ is Noetherian, so is $A$, and this ideal is finitely generated ([\[Commutative Algebra\] §Basic Notions, ⁋Theorem 3](/en/math/commutative_algebra/basic_notions#thm3){: data-lid="pl8j7" }), so $\mathcal{I}_Y$ is coherent. By the ampleness of $\mathcal{L}$, the sheaf $\mathcal{I}_Y\otimes\mathcal{L}^{\otimes n}$ is globally generated for some $n>0$. Since $x\not\in Y$, we have $(\mathcal{I}_Y)_x=\mathcal{O}_{X,x}$, and hence there exists a section $s\in\Gamma(X, \mathcal{I}_Y\otimes\mathcal{L}^{\otimes n})\subseteq\Gamma(X, \mathcal{L}^{\otimes n})$ not vanishing at $x$. In this way we obtain for each closed point an affine open set $X_s$ containing it. Moreover, since $X$ is of finite type over $\mathbb{K}$, the coordinate ring of each affine chart is a Jacobson ring ([\[Commutative Algebra\] §The Nullstellensatz, ⁋Theorem 4](/en/math/commutative_algebra/nullstellensatz#thm4){: data-lid="7sbm5" }), and therefore every nonempty closed subset of $X$ contains a closed point of $X$. The union of the open sets obtained from the closed points is thus all of $X$, because its complement is a closed set containing no closed point, and since $X$ is quasi-compact, finitely many of them, say $X_{s_1},\ldots, X_{s_q}$, already cover $X$. However, the sections $s_i\in\Gamma(X, \mathcal{L}^{\otimes n_i})$ belong to sheaves with different exponents. For them to define a single morphism, they must be sections of the same sheaf, so we let $m$ be the least common multiple of the exponents and replace each $s_i$ with $s_i^{m/n_i}$, so that $s_i\in \Gamma(X, \mathcal{L}^{\otimes m})$. This is justified because $X_{s^e}=X_s$ for any $e\geq1$.

Since $X_{s_i}$ is affine and $X$ is of finite type over $\mathbb{K}$, each $B_i=\Gamma(X_{s_i}, \mathcal{O}_X)$ is a finitely generated $\mathbb{K}$-algebra, and we can choose generators $b_{i1},\ldots, b_{ir_i}$. We now claim that there exist a common $N$ and global sections $t_{ij}$ satisfying

$$b_{ij}=t_{ij}/s_i^N, \qquad t_{ij}\in\Gamma(X, \mathcal{L}^{\otimes mN})$$

such that $s_1^N,\ldots, s_q^N$ and the $t_{ij}$ globally generate $\mathcal{L}^{\otimes mN}$. Granting this, the ratios they give on the chart of $s_i^N$ include $t_{ij}/s_i^N=b_{ij}$, which proves the desired surjectivity, that is, that $\varphi$ becomes a closed embedding when restricted to these affine schemes. We have only checked the charts corresponding to the $s_i^N$, but since the $X_{s_i}$ cover $X$, this means that $\varphi$ is a closed embedding into the union of these charts, that is, a locally closed embedding.

To prove the claim, choose an affine open cover $V_1,\ldots, V_p$ trivializing $\mathcal{L}^{\otimes m}$, and fix a trivialization on each $V_l=\Spec A_l$. Then $s_i$ corresponds to a function $g_{il}\in A_l$, and $X_{s_i}\cap V_l=D(g_{il})$. The restriction to $D(g_{il})$ of the function $b_{ij}$ on $X_{s_i}$ is an element of $(A_l)_{g_{il}}$, so multiplying it by a suitable power of $g_{il}$ gives an element of $A_l$. Only finitely many exponents arise as $i$, $j$, and $l$ vary, so we may take their maximum $N_0$. Then for all $l$, $s_i^{N_0}b_{ij}$ extends on $V_l$ to a section of $\mathcal{L}^{\otimes mN_0}$. It remains to show that these can be glued into a global section $t_{ij}$.

The extensions obtained from two charts $V_l$ and $V_{l'}$ agree on $X_{s_i}\cap V_l\cap V_{l'}$, but there is no reason for them to agree on all of $V_l\cap V_{l'}$. To resolve this, cover $V_l\cap V_{l'}$ by affine open sets on which $\mathcal{L}^{\otimes m}$ and $\mathcal{L}^{\otimes mN_0}$ are both trivial. Since $X$ is Noetherian, finitely many such affine open sets suffice. On such an affine open set $\Spec C$, the section $s_i$ corresponds to a function $g\in C$, and the difference of the two extensions on $V_l$ and $V_{l'}$ is an element $h\in C$ vanishing on $D(g)$. Then $h=0$ in $C_g$, so $g^ch=0$ for some exponent $c$, which means that the two extensions agree on all of $V_l\cap V_{l'}$ after multiplication by $s_i^c$. There are again finitely many such exponents, so we take their maximum $c_0$ and set $N=N_0+c_0$. The extensions of $s_i^{N_0}b_{ij}$ on the various charts, multiplied by $s_i^{c_0}$, then agree with one another and glue to a single $t_{ij}\in\Gamma(X, \mathcal{L}^{\otimes mN})$. By construction, the restriction of $t_{ij}$ to $X_{s_i}$ is $s_i^Nb_{ij}$, and since the $X_{s_i}$ already cover $X$, it is clear that these sections globally generate $\mathcal{L}^{\otimes mN}$.
:::

By part 2 of [§Divisors and Linear Systems, ⁋Proposition 19](/en/math/scheme_theory/divisors_and_linear_systems#prop19){: data-lid="0sa6k" }, for any $m\geq1$, $\mathcal{L}$ is ample if and only if $\mathcal{L}^{\otimes m}$ is ample, so [Theorem 12](#thm12){: data-lid="y51eu" } tells us that the two notions differ only by taking powers. Combining this with [Theorem 10](#thm10){: data-lid="g0md4" }, we can detect ampleness by the vanishing of cohomology alone.

::: Theorem 13 (Serre criterion)
For an invertible sheaf $\mathcal{L}$ on a Noetherian projective scheme $X$ over a field $\mathbb{K}$, the following are equivalent.

1. $\mathcal{L}$ is ample.
2. For any coherent sheaf $\mathcal{F}$, there exists $n_0$ such that $H^i(X, \mathcal{F}\otimes_{\mathcal{O}_X}\mathcal{L}^{\otimes n})=0$ for all $i>0$ and $n\geq n_0$.
:::
::: Proof
We begin with the easy direction, that the first condition implies the second. If $\mathcal{L}$ is ample, then by [Theorem 12](#thm12){: data-lid="7pnsh" } there exists $m>0$ such that $\mathcal{L}^{\otimes m}$ is very ample. As in the proof of [Corollary 11](#cor11){: data-lid="d4pc2" }, the embedding defined by $\mathcal{L}^{\otimes m}$ is a closed embedding, so we can apply [Theorem 10](#thm10){: data-lid="b9dmh" } with $\mathcal{L}^{\otimes m}$ as the twisting sheaf. Applying this to each of the finitely many coherent sheaves

$$\mathcal{F}\otimes\mathcal{L}^{\otimes q},\qquad q=0,1,\ldots, m-1$$

we obtain for each $q$ an integer $p_q$ such that for all $p>p_q$,

$$H^i\bigl(X, \mathcal{F}\otimes\mathcal{L}^{\otimes q}\otimes(\mathcal{L}^{\otimes m})^{\otimes p}\bigr)=0 \qquad (i>0)$$

If we set $n_0=m(\max p_q+1)$, then any $n\geq n_0$ satisfies

$$n\geq n_0>m p_q+ q$$

for all $q$, and the desired result follows.

The heart of the theorem is thus the converse, where we assume the second condition and prove the first. That is, given an arbitrary coherent sheaf $\mathcal{F}$, we must show that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is globally generated for all sufficiently large $n$.

Fix a closed point $x\in X$, and let $\mathcal{I}_x$ be the ideal sheaf obtained by giving $\{x\}$ the reduced closed subscheme structure. That is, $\mathcal{I}_x$ is the kernel of $\mathcal{O}_X \rightarrow \iota_\ast\mathcal{O}_{\{x\}}$ given by the closed embedding $\iota:\{x\} \rightarrow X$ ([§Closed Subschemes, ⁋Definition 5](/en/math/scheme_theory/closed_subschemes#def5){: data-lid="ofc91" }). Since $x$ is a closed point, on any open set $U$ not meeting $\{x\}$ we have $(\iota_\ast\mathcal{O}_{\{x\}})(U)=\mathcal{O}_{\{x\}}(U\cap\{x\})=0$, so $\mathcal{I}_x$ is simply $\mathcal{O}_X$ on the open set $X\setminus \{x\}$. Now let $\mathcal{I}_x\mathcal{F}$ be the image of the multiplication map $\mathcal{I}_x\otimes\mathcal{F} \rightarrow \mathcal{F}$. On each affine chart $\Spec A$, $\mathcal{I}_x$ and $\mathcal{F}$ correspond to an ideal $I\subseteq A$ and a finitely generated $A$-module $M$, and since the associated sheaf functor is exact ([§Quasi-Coherent Sheaves, ⁋Proposition 6](/en/math/scheme_theory/quasicoherent_sheaves#prop6){: data-lid="58hx0" }), $\mathcal{I}_x\mathcal{F}$ is the associated sheaf of the submodule $IM\subseteq M$ on each chart. Since $X$ is Noetherian, $IM$ is also finitely generated ([\[Commutative Algebra\] §Basic Notions, ⁋Theorem 3](/en/math/commutative_algebra/basic_notions#thm3){: data-lid="327vv" }), so $\mathcal{I}_x\mathcal{F}$ is a coherent sheaf. We thus obtain a short exact sequence

$$0 \rightarrow \mathcal{I}_x\mathcal{F} \rightarrow \mathcal{F} \rightarrow \mathcal{F}/\mathcal{I}_x\mathcal{F} \rightarrow 0$$

We have just seen that $\mathcal{I}_x$ is all of $\mathcal{O}_X$ outside $\{x\}$, so the stalks of the last term $\mathcal{F}/\mathcal{I}_x\mathcal{F}$ vanish away from $x$. Since $\mathcal{I}_x$ is the ideal sheaf of the reduced structure at $x$, this term is precisely the skyscraper sheaf at $x$ with value

$$(\mathcal{F}/\mathcal{I}_x\mathcal{F})_x=\mathcal{F}_x/\mathfrak{m}_x\mathcal{F}_x=\mathcal{F}_x\otimes_{\mathcal{O}_{X,x}}\kappa(x)$$

Now tensor the exact sequence above with $\mathcal{L}^{\otimes n}$. Being invertible, $\mathcal{L}^{\otimes n}$ is locally isomorphic to $\mathcal{O}_X$, so exactness is preserved. Hence

$$0 \rightarrow \mathcal{I}_x\mathcal{F}\otimes\mathcal{L}^{\otimes n} \rightarrow \mathcal{F}\otimes\mathcal{L}^{\otimes n} \rightarrow (\mathcal{F}/\mathcal{I}_x\mathcal{F})\otimes\mathcal{L}^{\otimes n} \rightarrow 0$$

is also exact, and the last term becomes the skyscraper sheaf at $x$ with value

$$(\mathcal{F}\otimes\mathcal{L}^{\otimes n})_x\otimes_{\mathcal{O}_{X,x}}\kappa(x)$$

Applying the hypothesis to the coherent sheaf $\mathcal{I}_x\mathcal{F}$, we obtain $n_1$ such that $H^1(X, \mathcal{I}_x\mathcal{F}\otimes\mathcal{L}^{\otimes n})=0$ for all $n\geq n_1$, so the portion

$$\Gamma(X, \mathcal{F}\otimes\mathcal{L}^{\otimes n}) \rightarrow (\mathcal{F}\otimes\mathcal{L}^{\otimes n})_x\otimes_{\mathcal{O}_{X,x}}\kappa(x) \rightarrow 0$$

of the long exact sequence is exact. That is, the global sections of $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ surject onto the fiber at $x$. From this we obtain global generation in a neighborhood of $x$.

Indeed, the stalk $M=(\mathcal{F}\otimes\mathcal{L}^{\otimes n})_x$ is a finitely generated module over the Noetherian local ring $\mathcal{O}_{X,x}$, and the fiber of the skyscraper sheaf above is $M/\mathfrak{m}_xM$. We can therefore choose finitely many global sections $s_1,\ldots, s_c$ whose germs generate $M/\mathfrak{m}_xM$, and by the second result of [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="w3y3a" } they generate $M$ itself. Then the cokernel $\mathcal{Q}$ of the map $\mathcal{O}_X^{\oplus c} \rightarrow \mathcal{F}\otimes\mathcal{L}^{\otimes n}$ defined by $s_1,\ldots, s_c$ is a coherent sheaf satisfying $\mathcal{Q}_x=0$. Take an affine open set $\Spec A$ containing $x$, and let $N$ be the finitely generated $A$-module corresponding to $\mathcal{Q}$ on it and $\mathfrak{p}$ the prime ideal corresponding to $x$. Since $N_\mathfrak{p}=0$, each generator of $N$ is annihilated by some element outside $\mathfrak{p}$. As $N$ has finitely many generators, we may let $f$ be the product of these elements, and then $N_f=0$. Hence $\mathcal{Q}$ vanishes on the open neighborhood $D(f)$ of $x$, which means that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is generated by $s_1,\ldots, s_c$ on $D(f)$.

We have thus shown that each closed point $x$ has an open neighborhood $D(f)$ such that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is globally generated at each point of $D(f)$. A somewhat subtle point is that this $D(f)$ depends on $n$. To finish the proof we need a single neighborhood that works for all sufficiently large $n$ at once, so we must first find a way to increase the exponent of $\mathcal{L}$ on a fixed neighborhood. Applying the argument so far to $\mathcal{F}=\mathcal{O}_X$, we find $e\geq1$ such that $\mathcal{L}^{\otimes e}$ and $\mathcal{L}^{\otimes(e+1)}$ are each globally generated on some open neighborhood of $x$, and hence both are globally generated on the intersection $W$ of the two neighborhoods. The tensor product of two globally generated sheaves is again globally generated, by the tensors of the stalk generators, so $\mathcal{L}^{\otimes(ae+b(e+1))}$ is globally generated on $W$ for all $a,b\geq0$. Given an integer $k\geq e^2$, let $s$ be the quotient and $b$ the remainder when $k$ is divided by $e$. Then $s\geq e>b\geq0$, so $a=s-b$ is nonnegative and $ae+b(e+1)=se+b=k$. Thus $\mathcal{L}^{\otimes k}$ is globally generated on $W$ for all $k\geq e^2$. Returning to $\mathcal{F}$ itself, choose some $n_2\geq n_1$. Then $\mathcal{F}\otimes\mathcal{L}^{\otimes n_2}$ is globally generated on some open neighborhood $V$ of $x$, so for all $n\geq n_2+e^2$,

$$\mathcal{F}\otimes\mathcal{L}^{\otimes n}\cong(\mathcal{F}\otimes\mathcal{L}^{\otimes n_2})\otimes\mathcal{L}^{\otimes(n-n_2)}$$

is globally generated on $W\cap V$. Thus, for each closed point $x$ we obtain an open neighborhood $U_x=W\cap V$ and a lower bound $n_x=n_2+e^2$ such that $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is globally generated on $U_x$ whenever $n\geq n_x$.

It remains to cover $X$ by these neighborhoods. As we saw in the proof of [Theorem 12](#thm12){: data-lid="tzhwq" }, since $X$ is of finite type over $\mathbb{K}$, the coordinate ring of each affine chart is a Jacobson ring, so every nonempty closed subset of $X$ contains a closed point. The complement of the union of the $U_x$ is a closed set containing no closed point, so the union is all of $X$, and since $X$ is quasi-compact, finitely many $U_{x_1},\ldots, U_{x_r}$ suffice to cover $X$. Setting $n_0=\max_jn_{x_j}$, we see that for every $n\geq n_0$ the sheaf $\mathcal{F}\otimes\mathcal{L}^{\otimes n}$ is generated by global sections at every point of $X$. Since $\mathcal{F}$ was an arbitrary coherent sheaf, $\mathcal{L}$ is ample.
:::

It is worth noting that although the second condition of [Theorem 13](#thm13){: data-lid="siiyj" } requires vanishing for all $i>0$, the proof that 2 implies 1 used only the vanishing of $H^1$. This is because the obstruction to lifting a section of the quotient sheaf to a global section lies in the $H^1$ term of the long exact sequence.

## Euler Characteristic and Hilbert Polynomial

By [Theorem 9](#thm9){: data-lid="gyecm" }, a coherent sheaf on a projective scheme has only finitely many nonzero cohomology groups, all finite-dimensional, so we can take the alternating sum of their dimensions.

::: Definition 14
For a Noetherian projective scheme $X$ over a field $\mathbb{K}$ and a coherent sheaf $\mathcal{F}$ on it, we define the *Euler characteristic* of $\mathcal{F}$ by the formula

$$\rchi(X, \mathcal{F})=\sum_{i\geq 0}(-1)^i\dim_\mathbb{K}H^i(X, \mathcal{F})$$
:::

By [Theorem 9](#thm9){: data-lid="kfevo" }, the right-hand side is a finite sum and each term is finite, so $\rchi(X, \mathcal{F})$ is an integer; when $X$ is clear from context, we abbreviate it as $\rchi(\mathcal{F})$. This carries [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Definition 2](/en/math/algebraic_varieties/cohomology_of_projective_spaces#def2){: data-lid="6xhig" } over to schemes. While the individual dimensions $\dim_\mathbb{K}H^i(X, \mathcal{F})$ can jump even under a slight perturbation of the sheaf, their alternating sum is far more stable. This stability comes from the following additivity.

::: Proposition 15
The following hold for coherent sheaves on a Noetherian projective scheme $X$ over a field $\mathbb{K}$.

1. For a short exact sequence $0 \rightarrow \mathcal{F}' \rightarrow \mathcal{F} \rightarrow \mathcal{F}'' \rightarrow 0$, we have $\rchi(\mathcal{F})=\rchi(\mathcal{F}')+\rchi(\mathcal{F}'')$.
2. For a finite exact sequence $0 \rightarrow \mathcal{F}_k \rightarrow \cdots \rightarrow \mathcal{F}_1 \rightarrow \mathcal{F}_0 \rightarrow 0$, we have $\sum_{j=0}^k(-1)^j\rchi(\mathcal{F}_j)=0$.
:::
::: Proof
First consider an exact sequence $0 \rightarrow V_0 \rightarrow V_1 \rightarrow \cdots \rightarrow V_t \rightarrow 0$ of finite-dimensional vector spaces. If we denote the rank of the $j$-th linear map by $r_j$ ($r_{-1}=r_t=0$), exactness gives $\dim V_j=r_{j-1}+r_j$, so adjacent terms in the alternating sum $\sum_j(-1)^j\dim V_j$ cancel and the sum is $0$.

For (1), the long exact sequence given by [Proposition 2](#prop2){: data-lid="yriwc" }

$$0 \rightarrow H^0(X, \mathcal{F}') \rightarrow H^0(X, \mathcal{F}) \rightarrow H^0(X, \mathcal{F}'') \rightarrow H^1(X, \mathcal{F}') \rightarrow \cdots$$

consists of finite-dimensional vector spaces by [Theorem 9](#thm9){: data-lid="wg5k2" } and terminates in sufficiently high degree, so it is finite. By the observation above, the alternating sum of the dimensions of the cohomology of the three sheaves is $0$, and rearranging signs gives the desired formula.

For (2), let $\mathcal{Z}_j=\ker(\mathcal{F}_j \rightarrow \mathcal{F}_{j-1})$ for $j\geq1$, and let $\mathcal{Z}_0=\mathcal{F}_0$. Since the kernel of a morphism between coherent sheaves is again coherent, each $\mathcal{Z}_j$ is coherent. By exactness $\mathcal{Z}_k=0$, and for each $j\geq1$ we obtain a short exact sequence

$$0 \rightarrow \mathcal{Z}_j \rightarrow \mathcal{F}_j \rightarrow \mathcal{Z}_{j-1} \rightarrow 0$$

By (1), this gives $\rchi(\mathcal{F}_j)=\rchi(\mathcal{Z}_j)+\rchi(\mathcal{Z}_{j-1})$. Summing these with alternating signs, all intermediate terms cancel and we obtain $\sum_{j=1}^k(-1)^j\rchi(\mathcal{F}_j)=-\rchi(\mathcal{Z}_0)=-\rchi(\mathcal{F}_0)$.
:::

In particular, if a coherent sheaf $\mathcal{F}$ has a finite resolution $0 \rightarrow \mathcal{E}_k \rightarrow \cdots \rightarrow \mathcal{E}_0 \rightarrow \mathcal{F} \rightarrow 0$, then part 2 of [Proposition 15](#prop15){: data-lid="ctund" } gives $\rchi(\mathcal{F})=\sum_{j=0}^k(-1)^j\rchi(\mathcal{E}_j)$. This is the standard way to compute the Euler characteristic in practice, and it starts from line bundles on projective space.

::: Corollary 16
For the projective space $\mathbb{P}^n_\mathbb{K}$ over a field $\mathbb{K}$ and any integer $d$,

$$\rchi(\mathbb{P}^n_\mathbb{K}, \mathcal{O}(d))=\binom{n+d}{n}$$

holds. Here $\binom{n+d}{n}$ is understood as the value of the polynomial $t(t-1)\cdots(t-n+1)/n!$ at $t=n+d$.
:::
::: Proof
Setting $A=\mathbb{K}$ in [Theorem 7](#thm7){: data-lid="ph85s" }, there are three cases. If $d\geq0$, only $H^0$ survives and its dimension is the number of degree $d$ monomials in $n+1$ variables, $\binom{n+d}{n}$. If $-n\leq d\leq-1$, all cohomology vanishes. In this range $t=n+d$ is an integer between $0$ and $n-1$, so one of the factors of the product $t(t-1)\cdots(t-n+1)$ is $0$, giving $\binom{n+d}{n}=0$. If $d\leq -n-1$, only $H^n$ survives and its dimension is the number of degree $d$ monomials with all exponents negative, $\binom{-d-1}{n}$, so

$$\rchi(\mathbb{P}^n_\mathbb{K}, \mathcal{O}(d))=(-1)^n\binom{-d-1}{n}=\binom{n+d}{n}$$

holds. The last equality follows from $t(t-1)\cdots(t-n+1)=(-1)^n(n-t-1)(n-t-2)\cdots(-t)$ for $t=n+d$.
:::

This value is a polynomial of degree $n$ in $d$, in agreement with the variety version, [\[Algebraic Varieties\] §Cohomology of Projective Space, ⁋Corollary 3](/en/math/algebraic_varieties/cohomology_of_projective_spaces#cor3){: data-lid="e65jg" }. That is, as we twist $\mathcal{O}(d)$, the alternating sum follows a single polynomial, regardless of the three phases that the individual cohomology groups go through. The following theorem says that this also holds for general coherent sheaves. To state it, we define the *support* of a coherent sheaf $\mathcal{F}$ as $\supp\mathcal{F}=\{x\in X\mid \mathcal{F}_x\neq0\}$. On an affine chart this is the zero set of the annihilator ideal of the corresponding module, hence a closed set.

::: Theorem 17 (Hilbert)
Let $X$ be a closed subscheme of the projective space $\mathbb{P}^n_\mathbb{K}$ over a field $\mathbb{K}$, and $\mathcal{F}$ a coherent sheaf on $X$. Then there exists a unique numerical polynomial $P_\mathcal{F}$ ([\[Commutative Algebra\] §Hilbert–Samuel Function, ⁋Definition 1](/en/math/commutative_algebra/hilbert-samuel_function#def1){: data-lid="l3v24" }) such that for every integer $d$,

$$\rchi(\mathcal{F}(d))=P_\mathcal{F}(d)$$

holds. Moreover, if $\mathcal{F}\neq0$, then the degree of $P_\mathcal{F}$ equals $\dim\supp\mathcal{F}$, and for sufficiently large $d$, we have $P_\mathcal{F}(d)=\dim_\mathbb{K}\Gamma(X, \mathcal{F}(d))$.
:::
::: Proof
The last claim follows immediately from [Theorem 10](#thm10){: data-lid="mpsf6" }, since $H^i(X, \mathcal{F}(d))=0$ ($i>0$) for sufficiently large $d$ and only $H^0$ remains in the alternating sum. Uniqueness holds because two distinct polynomials cannot agree at infinitely many integers.

We first reduce to the case $X=\mathbb{P}^n_\mathbb{K}$. For the closed embedding $\iota:X\hookrightarrow\mathbb{P}^n_\mathbb{K}$, combining the isomorphism $(\ast)$ just before [Theorem 9](#thm9){: data-lid="qoq9c" } with the isomorphism $\iota_\ast(\mathcal{F}(d))\cong(\iota_\ast\mathcal{F})(d)$ from the proof of [Theorem 10](#thm10){: data-lid="qj82d" } gives $H^i(X, \mathcal{F}(d))\cong H^i(\mathbb{P}^n, (\iota_\ast\mathcal{F})(d))$. We also have $\supp\iota_\ast\mathcal{F}=\iota(\supp\mathcal{F})$. Hence we may replace $\mathcal{F}$ by $\iota_\ast\mathcal{F}$, which is coherent as we saw in the proof of [Theorem 9](#thm9){: data-lid="o8jy6" }.

We may also assume that the field $\mathbb{K}$ is *infinite*. The conclusion of the theorem involves only the dimensions of cohomology and the dimension of $\supp\mathcal{F}$, so it suffices to show that these invariants are preserved under an extension $\mathbb{K}\hookrightarrow \mathbb{L}$ to an infinite field. For the dimensions of cohomology, the Čech complex for the standard affine cover is just $\check{C}^\bullet(\mathcal{U}, \mathcal{F})\otimes_\mathbb{K}\mathbb{L}$, with only the coefficients changed, and $-\otimes_\mathbb{K}\mathbb{L}$ is exact, so by [Corollary 5](#cor5){: data-lid="kum72" } we have $\dim_\mathbb{L}H^i(\mathbb{P}^n_\mathbb{L}, \mathcal{F}_\mathbb{L}(d))=\dim_\mathbb{K}H^i(\mathbb{P}^n_\mathbb{K}, \mathcal{F}(d))$. For the dimension of the support, we first check that the support itself is compatible with field extension. On each affine chart $\Spec A$, choose generators $m_1,\ldots, m_r$ of the finitely generated module $M$ corresponding to $\mathcal{F}$. Then $\ann M$ is the kernel of the map $A \rightarrow M^{\oplus r}$ given by $a\mapsto(am_1,\ldots, am_r)$. ([\[Commutative Algebra\] §Basic Notions, ⁋Definition 1](/en/math/commutative_algebra/basic_notions#def1){: data-lid="vv6fy" }) Since the $m_k\otimes1$ generate $M\otimes_\mathbb{K}\mathbb{L}$ and $-\otimes_\mathbb{K}\mathbb{L}$ preserves kernels, we have $\ann(M\otimes_\mathbb{K}\mathbb{L})=(\ann M)\otimes_\mathbb{K}\mathbb{L}$. Thus $\supp\mathcal{F}$ is $\Spec(A/\ann M)$ on each chart, and $\supp\mathcal{F}_\mathbb{L}$ is correspondingly $\Spec\bigl((A/\ann M)\otimes_\mathbb{K}\mathbb{L}\bigr)$. The dimension of a finitely generated $\mathbb{K}$-algebra does not change under field extension ([\[Commutative Algebra\] §Noether Normalization, ⁋Proposition 5](/en/math/commutative_algebra/noether_normalization#prop5){: data-lid="piea1" }), so both invariants are preserved, and we may assume from the outset that $\mathbb{K}$ is infinite.

The overall structure of the proof is the same dévissage as in the proofs of [Theorem 9](#thm9){: data-lid="w99ne" } and [Theorem 10](#thm10){: data-lid="w2ayd" }. We construct a short exact sequence

$$0 \rightarrow \mathcal{F}(-1) \rightarrow \mathcal{F} \rightarrow \mathcal{F}'' \rightarrow 0\tag{$\ast\ast$}$$

and transfer the desired properties along it. Here $\mathcal{F}(-1) \rightarrow \mathcal{F}$ is multiplication by a degree $1$ element $\ell\in S_1$ of the homogeneous coordinate ring $S_\bullet=\mathbb{K}[\x_0,\ldots, \x_n]$, and $\mathcal{F}''$ is its cokernel. Intuitively, $\mathcal{F}''$ is the restriction of $\mathcal{F}$ to the hyperplane $V_+(\ell)$, that is, a hyperplane section of $\mathcal{F}$. The difference is that the earlier proofs ran the induction by covering a coherent sheaf with a free sheaf and computing with the long exact sequence, whereas here we use the additivity in [Proposition 15](#prop15){: data-lid="6ho2r" } and induct on the dimension $r=\dim\supp \mathcal{F}$ of the support.

For such a short exact sequence to exist, we cannot choose $\ell$ arbitrarily. The issue is the injectivity of $\times \ell$. If $\ell$ belongs to some associated prime of $\mathcal{F}$, that is, a prime $\mathfrak{p}=\ann(m)$ arising as the annihilator of a nonzero section $m$, then $\ell m=0$ and injectivity fails. Conversely, since the set of zerodivisors is the union of the associated primes, these are the only obstructions to injectivity. Geometrically, the point $\mathfrak{p}$ lies on the hyperplane $V_+(\ell)$ exactly when $\ell\in\mathfrak{p}$, so the condition says that $V_+(\ell)$ does not pass through any of the finitely many points given by the associated primes of $\mathcal{F}$. These points include the generic point of each irreducible component of $\supp\mathcal{F}$ ([§Algebraic Structure of Schemes, §§Associated Primes](/en/math/scheme_theory/algebra_of_schemes#associated-primes){: data-lid="5fswh" }), so such a hyperplane does not contain any component of $\supp\mathcal{F}$ and meets each one only in a proper subset. Therefore $\ell$ must avoid all the points given by the associated primes of $\mathcal{F}$. The idea is to exploit the fact that there are only finitely many associated primes, while $\mathbb{K}$ has been arranged to be infinite.

If $\mathcal{F}=0$, then all cohomology vanishes and the theorem is trivial, so assume $\mathcal{F}\neq0$. On each chart $D_+(\x_j)=\Spec S_{(\x_j)}$, the sheaf $\mathcal{F}$ corresponds to a finitely generated module $M_j$ ([§Quasi-Coherent Sheaves, ⁋Theorem 10](/en/math/scheme_theory/quasicoherent_sheaves#thm10){: data-lid="tw0fl" }, [§Quasi-Coherent Sheaves, ⁋Definition 11](/en/math/scheme_theory/quasicoherent_sheaves#def11){: data-lid="3iopp" }), and each $\Ass M_j$ is a finite set. ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="m7yvp" }, part 1) Altogether these correspond to finitely many points of $\mathbb{P}^n$, which give homogeneous prime ideals $\mathfrak{p}_1,\ldots, \mathfrak{p}_t\subseteq S$ not containing the irrelevant ideal. Since $\mathfrak{p}_k$ is homogeneous, if $S_1\subseteq\mathfrak{p}_k$, then $\mathfrak{p}_k$ would contain the irrelevant ideal, so each $\mathfrak{p}_k\cap S_1$ is a proper subspace of $S_1$. Since $\mathbb{K}$ is infinite, the vector space $S_1$ cannot be the union of finitely many proper subspaces, and therefore there exists an element $\ell\in S_1$ belonging to none of the $\mathfrak{p}_k$.

The element $\ell$ chosen in this way avoids the homogeneous primes $\mathfrak{p}_k$ of $S$, whereas injectivity in the short exact sequence is obstructed by the associated primes on each chart. We must therefore transfer the condition to $S_{(\x_j)}$ via the correspondence of [§Projective Space and the Proj Construction, ⁋Lemma 8](/en/math/scheme_theory/projective_schemes#lem8){: data-lid="ifzsy" }. On the chart $D_+(\x_j)$, the morphism $\mathcal{F}(-1) \rightarrow \mathcal{F}$ given by multiplication by $\ell$ acts on $M_j$ as multiplication by $\ell/\x_j$. We claim that $\ell/\x_j$ is not a zerodivisor on $M_j$, which guarantees injectivity. For this, we must show that $\ell/\x_j$ does not belong to any associated prime of $M_j$. ([\[Commutative Algebra\] §Associated Primes, ⁋Theorem 7](/en/math/commutative_algebra/associated_primes#thm7){: data-lid="7pp8p" }, part 2) Indeed, each associated prime of $M_j$ is the prime $\mathfrak{p}_kS_{\x_j}\cap S_{(\x_j)}$ corresponding to some $\mathfrak{p}_k$ lying in $D_+(\x_j)$. If $\ell/\x_j$ belonged to such a prime, then $\ell=\x_j\cdot(\ell/\x_j)$ would belong to $\mathfrak{p}_kS_{\x_j}\cap S=\mathfrak{p}_k$, contradicting the choice of $\ell$. Hence this morphism is injective. Writing $\mathcal{F}''$ for its cokernel, we obtain for each $d$ a short exact sequence

$$0 \rightarrow \mathcal{F}(d-1) \rightarrow \mathcal{F}(d) \rightarrow \mathcal{F}''(d) \rightarrow 0$$

and $\supp\mathcal{F}''=\supp\mathcal{F}\cap V_+(\ell)$. Indeed, the stalk at a point $\mathfrak{p}$ is $\mathcal{F}''_\mathfrak{p}=\mathcal{F}_\mathfrak{p}/\ell\mathcal{F}_\mathfrak{p}$. If $\ell\notin\mathfrak{p}$, then $\ell$ is a unit in the local ring, so this is $0$, and if $\ell\in\mathfrak{p}$ while $\mathcal{F}_\mathfrak{p}\neq0$, then by part 1 of [\[Commutative Algebra\] §Integral Extensions, ⁋Lemma 8](/en/math/commutative_algebra/integral_extension#lem8){: data-lid="5ltub" } we have $\mathcal{F}_\mathfrak{p}/\ell\mathcal{F}_\mathfrak{p}\neq0$.

As announced, what remains is to induct on the dimension using the short exact sequence ($\ast\ast$) thus obtained. For this, we must first show that taking a hyperplane section really does lower the dimension of the support by exactly one. Since minimal primes are always associated primes, $\ell$ does not vanish identically on any irreducible component of $\supp\mathcal{F}$. Give each component $Z$ its reduced structure, and consider the dimension of its intersection with $V_+(\ell)$. Since $Z$ is irreducible and of finite type over $\mathbb{K}$, for each chart meeting $Z$ we have $Z\cap D_+(\x_j)=\Spec A_j$, where $A_j$ is a finitely generated $\mathbb{K}$-algebra and an integral domain, and its fraction field is the function field of $Z$, independent of the chart. Hence, by [§Dimension, ⁋Proposition 10](/en/math/scheme_theory/dimension#prop10){: data-lid="f372n" }, $\dim A_j$ is the same across all charts, and by [§Dimension, ⁋Proposition 2](/en/math/scheme_theory/dimension#prop2){: data-lid="jrlg6" }, this common value is $\dim Z$. If $\dim Z=0$, then $Z$ is a single point and $\ell$ does not vanish on it, so $Z\cap V_+(\ell)=\emptyset$. Conversely, if $Z\cap V_+(\ell)= \emptyset$, then necessarily $\dim Z=0$. This is because $Z$ is then a closed subscheme of the affine scheme $D_+(\ell)$, hence affine. Its coordinate ring is a finite-dimensional $\mathbb{K}$-vector space by [Theorem 9](#thm9){: data-lid="cj6rm" } and an integral domain by the integrality of $Z$, hence a field by [\[Field Theory\] §Algebraic Extensions, ⁋Proposition 3](/en/math/field_theory/algebraic_extensions#prop3){: data-lid="b3hip" }. Therefore, if $\dim Z\geq 1$, then $Z\cap V_+(\ell)$ is nonempty. Choose a chart $D_+(\x_j)$ containing one of its points. The element $\ell/\x_j\in A_j$ is not $0$, and since it vanishes at that point it is not a unit either. Hence by [§Dimension, ⁋Proposition 12](/en/math/scheme_theory/dimension#prop12){: data-lid="96m5d" },

$$\dim\bigl(Z\cap V_+(\ell)\cap D_+(\x_j)\bigr)=\dim A_j-1=\dim Z-1$$

holds. Since this value is the same across all charts meeting $Z\cap V_+(\ell)$, by [§Dimension, ⁋Proposition 2](/en/math/scheme_theory/dimension#prop2){: data-lid="7xg7w" } we have $\dim(Z\cap V_+(\ell))=\dim Z-1$. Thus, if $r=0$, no component meets $V_+(\ell)$, so $\mathcal{F}''=0$. If $r\geq1$, the components of dimension $r$ contribute dimension $r-1$, so $\dim\supp\mathcal{F}''=r-1$.

We now carry out the induction. First, consider the case $r=0$. Since $\mathcal{F}''=0$, the short exact sequence obtained by twisting ($\ast\ast$) by $d$ gives an isomorphism $\mathcal{F}(d-1)\cong\mathcal{F}(d)$, so $g(d)=\rchi(\mathcal{F}(d))$ is a constant independent of $d$. Denoting this constant by $P$, we obtain a numerical polynomial $P$ satisfying $\rchi(\mathcal{F}(d))=P(d)$ for all integers $d$. Moreover, by [Theorem 10](#thm10){: data-lid="yle5s" }, $\mathcal{F}(d)$ is globally generated for sufficiently large $d$, and since $\mathcal{F}\neq0$, we have $\Gamma(X, \mathcal{F}(d))\neq0$. By the last claim of the theorem this gives $P>0$, so $\deg P=0=r$.

Now let $r\geq1$, and suppose that the theorem holds when the dimension of the support is $r-1$. As we saw above, $\dim\supp\mathcal{F}''=r-1$ and in particular $\mathcal{F}''\neq0$, so by the induction hypothesis $\rchi(\mathcal{F}''(d))$ coincides for all $d$ with some numerical polynomial $Q$, and $\deg Q=r-1$. By part 1 of [Proposition 15](#prop15){: data-lid="o8cpl" }, for all integers $d$ we have $g(d)-g(d-1)=Q(d)$, so $g(d+1)-g(d)=Q(d+1)$ is a numerical polynomial. By the second result of [\[Commutative Algebra\] §Hilbert–Samuel Function, ⁋Lemma 2](/en/math/commutative_algebra/hilbert-samuel_function#lem2){: data-lid="59vf3" }, there then exists a numerical polynomial $P$ agreeing with $g$ for sufficiently large $d$. Here $Q\neq0$ because $\deg Q=r-1\geq0$, so $\deg P=\deg Q+1=r$. For sufficiently large $d$, we have $P(d+1)-P(d)=g(d+1)-g(d)=Q(d+1)$, so this equality also holds as an identity of polynomials. Lowering $d$ one step at a time, we therefore obtain

$$g(d)=g(d+1)-Q(d+1)=P(d+1)-Q(d+1)=P(d)$$

and $g$ and $P$ agree at all integers.
:::

The polynomial $P_\mathcal{F}$ is called the *Hilbert polynomial* of $\mathcal{F}$. [Corollary 16](#cor16){: data-lid="ryqxu" } is the case $\mathcal{F}=\mathcal{O}_{\mathbb{P}^n}$, where $P_{\mathcal{O}_{\mathbb{P}^n}}(t)=\binom{n+t}{n}$ and its degree is $\dim\mathbb{P}^n=n$. The last claim of [Theorem 17](#thm17){: data-lid="55rnx" } says that in sufficiently large degrees, this polynomial measures the dimension of the space of global sections of $\mathcal{F}(d)$. This is the point of contact with the classical approach, which introduces the Hilbert polynomial via the Hilbert function of the homogeneous coordinate ring. ([\[Commutative Algebra\] §Hilbert–Samuel Function, ⁋Definition 4](/en/math/commutative_algebra/hilbert-samuel_function#def4){: data-lid="esb2n" }) In particular, when $\mathcal{F}=\mathcal{O}_X$, this polynomial is an invariant of $X$ itself.

::: Definition 18
Let $X$ be a nonempty $r$-dimensional closed subscheme of the projective space $\mathbb{P}^n_\mathbb{K}$ over a field $\mathbb{K}$, and let $a_r$ be the leading coefficient of the Hilbert polynomial $P_{\mathcal{O}_X}$. We define the *degree* of $X$ by

$$\deg X=r!\cdot a_r$$

and the *arithmetic genus* of $X$ by $p_a(X)=(-1)^r\bigl(P_{\mathcal{O}_X}(0)-1\bigr)$.
:::

Since $\supp\mathcal{O}_X=X$, [Theorem 17](#thm17){: data-lid="kldo5" } shows that $P_{\mathcal{O}_X}$ is a polynomial of degree $r$, and $P_{\mathcal{O}_X}(d)=\dim_\mathbb{K}\Gamma(X, \mathcal{O}_X(d))>0$ for sufficiently large $d$, so $a_r$ is positive. Moreover, writing a numerical polynomial as an integer linear combination of binomial coefficients (the first result of [\[Commutative Algebra\] §Hilbert–Samuel Function, ⁋Lemma 2](/en/math/commutative_algebra/hilbert-samuel_function#lem2){: data-lid="2fgkq" }), we see that $r!$ times the leading coefficient is an integer. Thus $\deg X$ is a positive integer. Since $P_{\mathcal{O}_X}(0)=\rchi(\mathcal{O}_X)$, the arithmetic genus is a reformulation of the Euler characteristic of the structure sheaf, and the sign $(-1)^r$ is chosen so that for curves we recover the familiar definition $p_a=1-\rchi(\mathcal{O}_X)$.

The simplest example is projective space itself. By [Corollary 16](#cor16){: data-lid="kwsot" }, $P_{\mathcal{O}_{\mathbb{P}^n}}(t)=\binom{n+t}{n}$, so the leading coefficient is $1/n!$ and therefore $\deg\mathbb{P}^n_\mathbb{K}=1$, and $P_{\mathcal{O}_{\mathbb{P}^n}}(0)=1$ gives $p_a(\mathbb{P}^n_\mathbb{K})=0$. For a less trivial example, consider the hypersurface $X=V_+(f)\subseteq\mathbb{P}^n_\mathbb{K}$ defined by a nonzero homogeneous polynomial $f$ of positive degree $e$. Since $f$ can be a constant multiple of $\x_j^e$ for at most one $j$, if $n\geq1$ there must be a chart $D_+(\x_j)$ for which $f$ is not a constant multiple of $\x_j^e$. On this chart, $X$ is the zero set of the dehomogenization $f/\x_j^e$, which is neither $0$ nor a unit, so this zero set is nonempty. Thus $X$ is a nonempty closed subscheme and [Definition 18](#def18){: data-lid="n5nm9" } applies. To compute its degree, note that $\mathbb{K}[\x_0,\ldots, \x_n]$ is an integral domain, so multiplication by $f$ is injective on each chart, and we have a short exact sequence

$$0 \rightarrow \mathcal{O}_{\mathbb{P}^n}(-e)\overset{\times f}{\rightarrow}\mathcal{O}_{\mathbb{P}^n} \rightarrow \mathcal{O}_X \rightarrow 0$$

Twisting this by $\mathcal{O}(d)$ and applying part 1 of [Proposition 15](#prop15){: data-lid="0fc3w" } and [Corollary 16](#cor16){: data-lid="t1piu" }, we obtain

$$P_{\mathcal{O}_X}(t)=\binom{n+t}{n}-\binom{n+t-e}{n}$$

On the right-hand side the $t^n$ terms cancel, leaving $e/(n-1)!$ as the coefficient of $t^{n-1}$, so together with $\dim X=n-1$ we obtain $\deg X=e$. This recovers, in the language of Hilbert polynomials, the classical fact that the degree of a hypersurface in $\mathbb{P}^n$ is the degree of its defining polynomial.

---

**References**

**[Har]** R. Hartshorne, *Algebraic geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[Vak]** R. Vakil, *The rising sea: Foundations of algebraic geometry*. Available [online](https://math.stanford.edu/~vakil/216blog/).
