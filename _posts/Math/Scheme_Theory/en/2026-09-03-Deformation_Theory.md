---
title: "Deformation Theory and the Cotangent Complex"
description: "We define deformations and obstructions along square-zero extensions. We then compute deformations of affine algebras and schemes in terms of the difference between the naive and full cotangent complexes."
excerpt: "The naive cotangent complex, obstructions to deformations, and the deformation theorem"

categories: [Math / Scheme Theory]
permalink: /en/math/scheme_theory/deformation_theory
sidebar:
  nav: "scheme_theory-en"

date: 2026-09-03

weight: 22
translated_at: 2026-11-06T15:15:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-11-06T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Naive Cotangent Complex

By [§Smooth and Étale Morphisms, ⁋Theorem 15](/en/math/scheme_theory/smooth_and_etale_morphisms#thm15){: data-lid="pnsu5" }, a morphism of schemes $\varphi:X\rightarrow S$ that is locally of finite presentation is smooth if and only if for every affine $S$-scheme $T=\Spec R$ and every square-zero subscheme $T_0=\Spec R_0$, every $S$-morphism $\varrho_0:T_0\rightarrow X$ extends to a lifting $\varrho:T\rightarrow X$. Here $T_0$ is a *square-zero subscheme* of $T$ if $T_0\hookrightarrow T$ is defined by a square-zero ideal sheaf $\mathcal{I}\subseteq\mathcal{O}_T$. In the affine setting

$$S=\Spec A,\qquad X=\Spec C,\qquad\text{$C$ an $A$-algebra locally of finite presentation}$$

the closed embedding $T_0\hookrightarrow T$ corresponds to a square-zero extension

$$0\rightarrow\mathfrak{b}\rightarrow R\overset{q}{\rightarrow} R_0\rightarrow0\tag{$\ast$}$$

by a square-zero ideal $\mathfrak{b}\subseteq R$, and the $S$-morphism $\varrho_0$ corresponds to an $A$-algebra homomorphism $\rho_0:C\rightarrow R_0$. In this situation, then, $\phi: A\rightarrow C$ is smooth if and only if for every square-zero extension ($\ast$) and every $\rho_0: C\rightarrow R_0$, there exists a lifting $\rho: C\rightarrow R$.
 
Since $C$ is an $A$-algebra locally of finite presentation, we can write $C=B/\mathfrak{a}$ for some polynomial algebra $B=A[\x_1,\ldots,\x_n]$ and some finitely generated ideal $\mathfrak{a}$ of $B$. Consider the composition of the natural projection $\pi:B\twoheadrightarrow C$ and $\rho_0$:

$$\overline{\rho}_0:B\rightarrow C\overset{\rho_0}{\rightarrow}R_0$$

Since $q$ is surjective, for each variable $\x_i$ we can choose $r_i\in R$ satisfying $q(r_i)=\overline{\rho}_0(\x_i)$, and by [\[Algebraic Structures\] §Algebras, ⁋Proposition 8](/en/math/algebraic_structures/algebras#prop8){: data-lid="7rl2f" }, the assignment $\x_i\mapsto r_i$ determines a unique $A$-algebra homomorphism $\widetilde{\rho}: B\rightarrow R$. It satisfies $q\circ \widetilde{\rho}=\overline{\rho}_0$, and each $r_i$ is determined only up to an element of $\ker q=\mathfrak{b}$. 

What we are really after is a lifting $\rho:C\rightarrow R$ defined on $C$. If the chosen $\widetilde{\rho}$ satisfies $\widetilde{\rho}(\mathfrak{a})=0$, then $\widetilde{\rho}$ factors through $C=B/\mathfrak{a}$ and induces the desired lifting $\rho$. But if it does not, the matter is not settled: as we saw above, $\widetilde{\rho}$ depends on the lifts chosen for the individual variables, so a different choice of $\widetilde{\rho}$ might still satisfy $\widetilde{\rho}(\mathfrak{a})=0$. Therefore, to detect the failure of lifting, we must compute a quantity that is independent of the choice of $\widetilde{\rho}$.

To this end, let us first fix $\widetilde{\rho}$ and reformulate the condition $\widetilde{\rho}(\mathfrak{a})=0$. For any $f\in \mathfrak{a}$,

$$q(\widetilde{\rho}(f))=\overline{\rho}_0(f)=\rho_0(\pi(f))=\rho_0(0)=0$$

so clearly $\widetilde{\rho}(\mathfrak{a})\subseteq \ker q=\mathfrak{b}$. Moreover, for any $f,g\in \mathfrak{a}$,

$$\widetilde{\rho}(fg)=\widetilde{\rho}(f)\widetilde{\rho}(g)\in\mathfrak{b}^2=0$$

so the map

$$\delta: \mathfrak{a}/\mathfrak{a}^2\rightarrow \mathfrak{b};\qquad \bar{f}\mapsto \widetilde{\rho}(f)$$

is well-defined. Furthermore, this $\delta$ is $C$-linear. Here $\mathfrak{a}/\mathfrak{a}^2$ is a module over $C=B/\mathfrak{a}$ because the ideal $\mathfrak{a}$ of $B$ acts on it by $0$ when $\mathfrak{a}$ is regarded as a $B$-module. As for $\mathfrak{b}$, since $\mathfrak{b}^2=0$, its $R$-module structure descends to an $R_0=R/\mathfrak{b}$-module structure, and we regard it as a $C$-module via $\rho_0$. Thus, for a fixed $\widetilde{\rho}$, the condition $\widetilde{\rho}(\mathfrak{a})=0$ holds exactly when the $C$-linear map $\delta\in\Hom_C(\mathfrak{a}/\mathfrak{a}^2, \mathfrak{b})$ defined in this way is $0$. 

We can now quantify how $\delta$ changes with the choice of $\widetilde{\rho}$. Let $\widetilde{\rho}$ and $\widetilde{\rho}'$ be two lifts of $\overline{\rho}_0$. Since $q\circ\widetilde{\rho}=q\circ\widetilde{\rho}'$, their difference $D=\widetilde{\rho}'-\widetilde{\rho}$ is an $A$-linear map from $B$ to $\ker q=\mathfrak{b}$. Now

$$D(fg)=\widetilde{\rho}'(f)\widetilde{\rho}'(g)-\widetilde{\rho}(f)\widetilde{\rho}(g)=\left(\widetilde{\rho}(f)+D(f)\right)\left(\widetilde{\rho}(g)+D(g)\right)-\widetilde{\rho}(f)\widetilde{\rho}(g)=\widetilde{\rho}(f)D(g)+D(f)\widetilde{\rho}(g)+D(f)D(g)$$

and since $D(f),D(g)\in\mathfrak{b}$ and $\mathfrak{b}^2=0$, the last term $D(f)D(g)$ vanishes. Meanwhile, the $R$-module structure on $\mathfrak{b}$ factors through $q: R\rightarrow R_0$, so

$$\widetilde{\rho}(f)D(g)=q(\widetilde{\rho}(f))\cdot D(g)=\overline{\rho}_0(f)\cdot D(g)$$

Therefore, if we regard $\mathfrak{b}$ as a $B$-module via $\overline{\rho}_0$, the remaining two terms in the expression above are given by the actions $f\cdot D(g)$ and $D(f)\cdot g$. In other words, $D$ satisfies the Leibniz rule

$$D(fg)=f\cdot D(g)+g\cdot D(f)$$

and is therefore an $A$-derivation. Conversely, for any $D\in \Der_A(B, \mathfrak{b})$, the map $\widetilde{\rho}+D$ is also an $A$-algebra homomorphism satisfying $q\circ(\widetilde{\rho}+D)=\overline{\rho}_0$, so the freedom in choosing a lift of $\overline{\rho}_0$ is captured precisely by $\Der_A(B,\mathfrak{b})=\Hom_C(\Omega_{B/A}\otimes_BC,\mathfrak{b})$.

Let $h:\Omega_{B/A}\otimes_BC\rightarrow\mathfrak{b}$ be the $C$-linear map corresponding to the derivation $D=\widetilde{\rho}'-\widetilde{\rho}\in\Der_A(B,\mathfrak{b})$ above. Then for any $f\in\mathfrak{a}$,

$$\delta'(\bar{f})-\delta(\bar{f})=D(f)=h(\dd{f}\otimes1)=h(\bar{d}(\bar{f}))$$

Here $\bar{d}: \mathfrak{a}/\mathfrak{a}^2\rightarrow\Omega_{B/A}\otimes_BC$ is the conormal morphism of [§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="r4obf" }, and we see that $\delta'-\delta$ lies in the image of $\bar{d}^\ast$. More importantly, some choice of lift kills $\mathfrak{a}$ if and only if there exists $h:\Omega_{B/A}\otimes_BC\rightarrow \mathfrak{b}$ such that $\delta+\bar{d}^\ast(h)=0$, that is, if and only if $\delta$ lies in the image of $\bar{d}^\ast$. To check this, it suffices to consider the class of $\delta$

$$[\delta]\in\coker\left(\Hom_C(\Omega_{B/A}\otimes_BC,\mathfrak{b})\overset{\bar{d}^{\ast}}{\rightarrow}\Hom_C(\mathfrak{a}/\mathfrak{a}^2,\mathfrak{b})\right)$$

which does not depend on the choice of $\widetilde{\rho}$, since the difference $\delta'-\delta=\bar{d}^\ast(h)$ between two lifts lies in $\im\bar{d}^\ast$. 

More generally, this cokernel is the first cohomology of the complex $\Hom_C(\NL_{C/A}, \mathfrak{b})$ obtained by dualizing the complex

$$\NL_{C/A}=\left[\mathfrak{a}/\mathfrak{a}^2\overset{\bar{d}}{\rightarrow}\Omega_{B/A}\otimes_BC\right]$$

into $\mathfrak{b}$. Hence $H^1(\Hom_C(\NL_{C/A}, \mathfrak{b}))$ is the obstruction space for the lifting problem along a square-zero extension ($\ast$) with kernel $\mathfrak{b}$, and if it is $0$ for every $\mathfrak{b}$, then $A\rightarrow C$ is smooth. In these terms, the proof of [§Smooth and Étale Morphisms, ⁋Theorem 15](/en/math/scheme_theory/smooth_and_etale_morphisms#thm15){: data-lid="6hgti" } settled the problem already at the level of the naive cotangent complex, by showing that the conormal sequence is split exact. 

We now name the objects that have appeared so far.

::: Definition 1
For an $A$-algebra $C$ and a presentation $C=B/\mathfrak{a}$ by a polynomial algebra $B$ over $A$, we call the above complex

$$\NL_{C/A}=\Bigl[\at{1}{\mathfrak{a}/\mathfrak{a}^2}\overset{\bar{d}}{\rightarrow}\at{0}{\Omega_{B/A}\otimes_BC}\Bigr]$$

the *naive cotangent complex* of $C$, and write its homology as

$$H_1(\NL_{C/A})=\ker\bar{d},\qquad H_0(\NL_{C/A})=\coker\bar{d}$$

For a $C$-module $M$, we also write the cohomology of the cochain complex obtained by dualizing into $M$,

$$\Hom_C(\NL_{C/A},M):\quad \at{0}{\Hom_C(\Omega_{B/A}\otimes_BC,M)}\overset{\bar{d}^\ast}{\rightarrow}\at{1}{\Hom_C(\mathfrak{a}/\mathfrak{a}^2,M)}$$

as

$$T^0(C/A,M)=\ker\bar{d}^\ast,\qquad T^1(C/A,M)=\coker\bar{d}^\ast$$

:::

These objects are already familiar to us. First, reading the conormal exact sequence of [§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="2n5wj" } in degree $0$, we obtain

$$H_0(\NL_{C/A})\cong\Omega_{C/A}$$

Moreover, $H_0$ and $H_1$ do not depend on the choice of presentation $C=B/\mathfrak{a}$. As for $T^0$, a degree $0$ cocycle is a derivation $B\rightarrow M$ that kills $\mathfrak{a}$ and hence descends to $C=B/\mathfrak{a}$, so $T^0(C/A,M)\cong\Der_A(C,M)\cong\Hom_C(\Omega_{C/A},M)$. Finally, $T^1$ is by definition the cokernel in which $[\delta]$ lies, that is, the obstruction space obtained earlier with $\mathfrak{b}$ replaced by $M$.  

## Naive Cotangent Complex and Smoothness

In [§Smooth and Étale Morphisms, ⁋Proposition 8](/en/math/scheme_theory/smooth_and_etale_morphisms#prop8){: data-lid="34xje" }, smoothness appeared as the splitting of the conormal sequence, and at the beginning of this post we saw that the obstruction to lifting lies in $T^1$. These two descriptions are related as follows.

::: Proposition 2
A finitely presented $A$-algebra $C$ is smooth over $A$ if and only if

$$H_1(\NL_{C/A})=0,\qquad \Omega_{C/A}\text{ is a finitely generated projective }C\text{-module}$$

This is also equivalent to the condition that $T^1(C/A,M)=0$ for every $C$-module $M$.
:::
::: Proof
If $C$ is smooth, then by [§Smooth and Étale Morphisms, ⁋Proposition 8](/en/math/scheme_theory/smooth_and_etale_morphisms#prop8){: data-lid="odapy" }, the conormal sequence

$$0\rightarrow\mathfrak{a}/\mathfrak{a}^2\overset{\bar{d}}{\rightarrow}\Omega_{B/A}\otimes_BC\rightarrow\Omega_{C/A}\rightarrow0$$

is a split short exact sequence. Therefore, $H_1(\NL_{C/A})=\ker\bar{d}=0$, and since $\Omega_{C/A}$ is a direct summand of the finitely generated free module $\Omega_{B/A}\otimes_BC$, it is finitely generated projective.

Now suppose that $H_1(\NL_{C/A})=0$ and $\Omega_{C/A}$ is projective. The conormal sequence for a presentation $C=B/\mathfrak{a}$

$$\mathfrak{a}/\mathfrak{a}^2\overset{\bar{d}}{\rightarrow}\Omega_{B/A}\otimes_BC\rightarrow\Omega_{C/A}\rightarrow0$$

is always right exact ([§Differentials and Cotangent Sheaves, ⁋Proposition 2](/en/math/scheme_theory/sheaf_of_differentials#prop2){: data-lid="1fipr" }), and since $H_1(\NL_{C/A})=\ker\bar{d}=0$ by assumption, adding $0$ on the left gives a short exact sequence. Furthermore, since $\Omega_{C/A}$ is projective, the surjection $\Omega_{B/A}\otimes_BC\rightarrow\Omega_{C/A}$ splits ([\[Multilinear Algebra\] §Projective, Injective, and Flat Modules, ⁋Proposition 4](/en/math/multilinear_algebra/various_modules#prop4){: data-lid="dqrmi" }). Thus, by [§Smooth and Étale Morphisms, ⁋Proposition 8](/en/math/scheme_theory/smooth_and_etale_morphisms#prop8){: data-lid="sj7py" }, $C$ is smooth over $A$.

Finally, we show that smoothness is equivalent to $T^1(C/A,M)=0$ for every $C$-module $M$. If $C$ is smooth, the splitting obtained above gives a retraction $r:\Omega_{B/A}\otimes_BC\rightarrow\mathfrak{a}/\mathfrak{a}^2$ satisfying $r\circ\bar{d}=\id$. For any $C$-module $M$ and any $\delta:\mathfrak{a}/\mathfrak{a}^2\rightarrow M$, setting $h=\delta\circ r$ gives $h\circ\bar{d}=\delta$, so $\bar{d}^\ast$ is surjective and $T^1(C/A,M)=0$. Conversely, suppose that $T^1(C/A,M)=0$ for every $M$. Then in every lifting problem as at the beginning of this post, the class $[\delta]\in T^1(C/A,\mathfrak{b})$ is $0$, so a lifting exists. Since $C$ is finitely presented, by [§Smooth and Étale Morphisms, ⁋Theorem 15](/en/math/scheme_theory/smooth_and_etale_morphisms#thm15){: data-lid="71hn7" }, $C$ is smooth over $A$.
:::

In particular, if $C$ is smooth, the splitting obtained in the proof above yields a splitting of the naive cotangent complex

$$\NL_{C/A}\cong \Bigl[\at{1}{\mathfrak{a}/\mathfrak{a}^2}\overset{\id}{\rightarrow}\at{0}{\mathfrak{a}/\mathfrak{a}^2}\Bigr]\oplus\Bigl[\at{1}{0}\rightarrow\at{0}{\Omega_{C/A}}\Bigr]$$

Writing $p$ for the projection onto the second summand, we have a short exact sequence

$$0\rightarrow\ker p\rightarrow\NL_{C/A}\overset{p}{\rightarrow}[0\rightarrow\Omega_{C/A}]\rightarrow0$$

and since

$$\ker p\cong\Bigl[\mathfrak{a}/\mathfrak{a}^2\overset{\id}{\rightarrow}\mathfrak{a}/\mathfrak{a}^2\Bigr]$$

we have $H_n(\ker p)=0$ for all $n$. Applying [\[Homological Algebra\] §Long Exact Sequences, ⁋Theorem 1](/en/math/homological_algebra/long_exact_sequence#thm1){: data-lid="wwnua" } to the short exact sequence above, we see that $H_n(p)$ is an isomorphism in every degree, so $p$ is a quasi-isomorphism from $\NL_{C/A}$ to the projective module $\Omega_{C/A}$ in degree $0$. In this case, then, $\Omega_{C/A}$ alone suffices to compute the differences between liftings $T^0(C/A,M)=\Hom_C(\Omega_{C/A},M)$, and the obstruction space $T^1$ always vanishes.

For a general $C$, however, one must first examine the kernel of the conormal morphism and determine whether its image is a direct summand. Since $\Omega_{C/A}$ is only the cokernel of this morphism, addressing these two conditions directly requires $\NL_{C/A}$, which retains the preceding term and the morphism itself. The representative example is the lci case. ([§Complete Intersections, ⁋Definition 1](/en/math/scheme_theory/complete_intersections#def1){: data-lid="cd9vj" }) In a general non-lci setting, one may need the full cotangent complex to carry out similar computations, but in the lci case the naive cotangent complex is quasi-isomorphic to the full one. From this viewpoint, lci is the representative case in which the necessary cotangent data can be read off directly from the naive cotangent complex.

For a concrete example, let $B=A[\x_1,\ldots,\x_n]$ and $C=B/\mathfrak{a}$, and suppose that $\mathfrak{a}=(f_1,\ldots,f_r)$ is generated by a $B$-regular sequence. The $C$-linear morphism given by the classes of the $f_j$

$$C^r\rightarrow\mathfrak{a}/\mathfrak{a}^2,\qquad e_j\mapsto\bar{f}_j$$

is an isomorphism by [§Complete Intersections, ⁋Proposition 5](/en/math/scheme_theory/complete_intersections#prop5){: data-lid="6laqx" } and its proof, so in this case the naive cotangent complex is given via the Jacobian by

$$\NL_{C/A}\cong\left[C^r\overset{\bar{d}}{\rightarrow}C^n\right],\qquad\bar{d}(e_j)=\sum_i\overline{\frac{\partial f_j}{\partial\x_i}}\dd{\x_i}$$

and both terms are finitely generated free (hence finitely generated projective) $C$-modules. For a general lci algebra, the morphism between these two free modules remains, whereas in the smooth case examined above, $\bar{d}$ is in addition a split injection, and the complex reduces to a single projective module in degree $0$.

## First-Order Deformation Theory

We have seen how the naive cotangent complex records the infinitesimal lifting property of smooth morphisms. This complex also plays a central role in deformation theory.

Geometrically, deformation theory starts with a fixed $A$-scheme $X_0$ and asks for a family $\pi:X\rightarrow T$ over a pointed $A$-scheme $(T,\t_0)$, equipped with a section $\t_0:\Spec A\rightarrow T$, together with an identification $X\times_T\Spec A\cong X_0$ of the central fiber. If we view a morphism of schemes $\pi:X\rightarrow T$ as a family parametrized by $T$, as in [§Morphisms of Schemes, ⁋Example 10](/en/math/scheme_theory/morphism_of_schemes#ex10){: data-lid="dohnh" }, this amounts to considering a family of schemes varying over $T$ whose fiber along the section $\t_0$ is $X_0$. From this perspective it is reasonable to require $\pi$ to be flat ([§Flat Morphisms](/en/math/scheme_theory/flat_morphisms){: data-lid="bjqez" }), and under this assumption we compare the fibers as varying forms of a single object $X_0$.

As the simplest example, consider the node $X_0=\Spec\bigl(A[\x,\y]/(\x\y)\bigr)$, in which two lines meet at the origin. The simplest way to deform it is to change the equation $\x\y=0$ to $\x\y=\t$ and consider the family

$$\pi:X=\Spec\bigl(A[\t,\x,\y]/(\x\y-\t)\bigr)\rightarrow\Spec A[\t]$$

Its fiber at $\t=0$ is $X_0$, and on the open set where $\t$ is inverted, both $\x$ and $\y$ become invertible and the family is smooth. Moreover, by the relation $\x\y=\t$, every monomial reduces uniquely to one of $\t^n$, $\t^n\x^i$, or $\t^n\y^j$, so the coordinate ring is a free $A[\t]$-module with basis $\{1\}\cup\{\x^i\mid i\geq1\}\cup\{\y^j\mid j\geq1\}$. Therefore, $\pi$ is flat. This family thus shows how the singularity at the origin of $X_0$ disappears as the parameter $\t$ varies.

The first step in finding deformations of a general scheme $X_0$ is to examine the infinitesimal directions at the central section $\t_0$ of the base one at a time. If we set $A[\epsilon]=A[\t]/(\t^2)$, a tangent direction of $(T,\t_0)$ relative to $A$ is represented by an $A$-morphism $\Spec A[\epsilon]\rightarrow T$ that restricts to $\t_0$ at $\t=0$ ([§Smooth and Étale Morphisms, §§Infinitesimal lifting criterion](/en/math/scheme_theory/smooth_and_etale_morphisms#infinitesimal-lifting-criterion){: data-lid="5bh3o" }). Pulling back $\pi:X\rightarrow T$ along this yields a family over $\Spec A[\epsilon]$, which intuitively records how $X_0$ varies up to first order along that tangent direction.

In practice, however, neither the parameter scheme $T$ nor the family $\pi:X\rightarrow T$ over it is given in advance, and finding them is where the problem begins. All we are given at the outset is the structure morphism $X_0\rightarrow S$ of the $S$-scheme $X_0$. Our strategy is therefore to define the parameter scheme by extending the base $S$ in *all possible directions*. The infinitesimal thickenings of the base along the way are precisely the square-zero extensions, and together with the parameter space we define the fibers lying over the base $S$ thickened in this way.

::: Definition 3
For a flat $A$-algebra $C$ and an arbitrary square-zero extension of $A$

$$0\rightarrow \mathfrak{b}\rightarrow A'\rightarrow A\rightarrow0$$

we define the following. 

1. A *deformation* of $C$ over $A'$ is a pair $(C',\iota)$ satisfying the following two conditions:
   - $C'$ is a flat $A'$-algebra.
   - $\iota:C'\otimes_{A'}A\xrightarrow{\sim} C$ is an $A$-algebra isomorphism.

   {% diagram Math/Scheme_Theory/Deformation_Theory-1.svg width="5.71em" alt="deformation of algebra" %}

2. Two deformations $(C',\iota)$ and $(C'',\iota')$ are *isomorphic* if there exists an $A'$-algebra isomorphism $\psi:C'\rightarrow C''$ satisfying $\iota'\circ(\psi\otimes\id_A)=\iota$.

   {% diagram Math/Scheme_Theory/Deformation_Theory-2.svg width="10.65em" alt="isomorphism of deformations" %}

In particular, a deformation over $A'=A[\epsilon]=A[\t]/(\t^2)$ is called a *first-order deformation* of $C$ over $A$.
:::

In general, given a square-zero extension 

$$0\rightarrow \mathfrak{b}\rightarrow A'\rightarrow A\rightarrow0$$

and a deformation $(C',\iota)$ of an $A$-algebra $C$, applying $-\otimes_{A'}C'$ to the extension gives the exact sequence

$$0\rightarrow \mathfrak{b}\otimes_A C\rightarrow C'\overset{\bar{\iota}}{\rightarrow} C\rightarrow0$$

Here $\bar{\iota}$ is the composition of the quotient $C'\rightarrow C'\otimes_{A'}A$ and $\iota$, and we have used $\mathfrak{b}\otimes_{A'} C'\cong \mathfrak{b}\otimes_A(A\otimes_{A'} C')\cong \mathfrak{b}\otimes_A C$. Since $\mathfrak{b}^2=0$, $\mathfrak{b}\otimes_A C$ is a square-zero ideal of $C'$, and thus this exact sequence is a square-zero extension of $C$. 

More generally, we can treat this classification problem for an arbitrary $A$-algebra $C$ and $C$-module $M$. The (square-zero) extensions

$$0\rightarrow M\rightarrow E\overset{p}{\rightarrow} C\rightarrow0$$

form a category $\Ext_{\Alg{A}}(C,M)=\operatorname{Exal}_A(C,M)$, whose morphisms are the commutative diagrams

{% diagram Math/Scheme_Theory/Deformation_Theory-3.svg width="18.85em" alt="morphism of extensions" %}

By [\[Homological Algebra\] §Diagram chasing, ⁋Corollary 3](/en/math/homological_algebra/diagram_chasing#cor3){: data-lid="mj4ii" }, all these morphisms are isomorphisms. Hence this category is a groupoid, and two square-zero extensions belong to the same isomorphism class exactly when there is a morphism between them. Now let

$$0\rightarrow M\rightarrow E\overset{p}{\rightarrow} C\rightarrow0$$

be an arbitrary object of this category. If we write $C$ as $B/\mathfrak{a}$ for a polynomial ring $B$ and choose a lift $B\rightarrow E$, then exactly as in the lifting calculation just before [Definition 1](#def1){: data-lid="x4ncd" }, we obtain a class $[\delta_E]\in T^1(C/A,M)$, which is well-defined since it does not depend on the chosen lift $B\rightarrow E$.

This correspondence also works in the opposite direction. Given a class $[\delta]\in T^1(C/A,M)$ represented by a $C$-linear map $\delta:\mathfrak{a}/\mathfrak{a}^2\rightarrow M$, if we define in the trivial extension $B\oplus M$ the ideal

$$\mathfrak{a}_\delta=\{(f,-\delta(\bar{f}))\in B\oplus M\mid f\in\mathfrak{a}\}$$

then the quotient algebra $E_\delta=(B\oplus M)/\mathfrak{a}_\delta$ defines, via the natural morphisms $m\mapsto\overline{(0,m)}$ and $\overline{(b,m)}\mapsto b+\mathfrak{a}$, a square-zero extension of $C$ by $M$. One can verify that the isomorphism class of this extension does not depend on the choice of representative $\delta$ and that this construction is inverse to the previous one. We therefore have a one-to-one correspondence between the collection $\pi_0(\operatorname{Exal}_A(C,M))$ of isomorphism classes of square-zero extensions of $C$ by $M$ and $T^1(C/A,M)$, under which the split extension corresponds to $0$. In other words, $T^1(C/A,M)$ classifies square-zero extensions of $C$ by $M$.

From this perspective, let us return to the original lifting problem. The pullback of the given data $q:R\rightarrow R_0$ and $\rho_0:C\rightarrow R_0$

$$E=R\times_{R_0}C=\{(r,c)\in R\times C\mid q(r)=\rho_0(c)\}$$

defines, via the projection $p:E\rightarrow C$, a square-zero extension of $C$ by $\mathfrak{b}$

$$0\rightarrow\mathfrak{b}\rightarrow E\overset{p}{\rightarrow}C\rightarrow0$$

A lifting $\rho:C\rightarrow R$ of $\rho_0$ exists if and only if $s(c)=(\rho(c),c)$ gives an $A$-algebra section of $p$, that is, if and only if this extension splits. This is why the vanishing of $[\delta]$ is equivalent to the existence of a lifting of $\rho_0$.

As we have seen, finding a deformation of a scheme $X_0$ means infinitesimally thickening the base $S=\Spec A$ through square-zero extensions while simultaneously defining the fiber over it. The first-order deformations introduced above correspond to the case where the extension of the base is the simplest one, given by the dual numbers $A[\epsilon]$. We must now see in which directions the fiber $X_0=\Spec C$ lying over it thickens to form a flat family $X=\Spec C'$.

Let us examine this in terms of concrete equations. In our setting, $X$ is an $S$-scheme locally of finite presentation, so in this affine case we can write $C$ as the quotient $C=B/\mathfrak{a}$ of a polynomial ring $B=A[\x_1,\ldots,\x_n]$ in finitely many variables by a finitely generated ideal $\mathfrak{a}=(f_1,\ldots,f_m)$. In $B[\epsilon]=A[\epsilon][\x_1,\ldots,\x_n]$, the coordinates $\x_i$ in the fiber direction and the $\epsilon$-direction are naturally separated. The candidates for extending each defining equation $f_j\in B$ of the fiber to a neighborhood of the central fiber are of the form $F_j=f_j+\epsilon g_j$, and the resulting deformed family is $C'=B[\epsilon]/(F_1,\ldots,F_m)$. The only condition is that this family must actually be flat.

::: Proposition 4
In the situation above, suppose that $C$ is flat over $A$. Then $C'$ is flat over $A[\epsilon]$ if and only if every relation $(a_1,\ldots,a_m)$ of $(f_1,\ldots,f_m)$, that is, every $(a_j)\in B^m$ with $\sum_ja_jf_j=0$, satisfies

$$\sum_{j}a_jg_j\in \mathfrak{a}$$

When this condition holds, the original relation $(a_j)$ lifts to a relation of $(F_1,\ldots,F_m)$.
:::
::: Proof
Since $C$ is flat over $A$, the algebra $C'$ is flat over $A[\epsilon]$ if and only if the sequence given by multiplication by $\epsilon$ and reduction

$$0\rightarrow C\overset{\epsilon}{\rightarrow}C'\rightarrow C\rightarrow0$$

is exact, that is, $C'$ is a square-zero extension of $C$ by $C$. Since $\ker(C'\rightarrow C)$ is $\bigl(\epsilon B[\epsilon]+(F_1,\ldots,F_m)\bigr)/(F_1,\ldots,F_m)$, under $\epsilon B[\epsilon]\cong B$ this kernel becomes

$$\ker(C'\rightarrow C)\cong\epsilon B[\epsilon]\big/\bigl(\epsilon B[\epsilon]\cap(F_1,\ldots,F_m)\bigr)$$

so the sequence above is exact if and only if $\epsilon B[\epsilon]\cap(F_1,\ldots,F_m)=\epsilon\mathfrak{a}$. To compute this intersection, write an element of $(F_1,\ldots,F_m)$ with $a_j,b_j\in B$ as

$$\sum_j(a_j+\epsilon b_j)F_j=\sum_ja_jf_j+\epsilon\Bigl(\sum_ja_jg_j+\sum_jb_jf_j\Bigr)$$

This belongs to $\epsilon B[\epsilon]$ if and only if $\sum_ja_jf_j=0$, that is, $(a_j)$ is a relation of $(f_1,\ldots,f_m)$. Since $\sum_jb_jf_j$ ranges over all of $\mathfrak{a}$, the intersection $\epsilon B[\epsilon]\cap(F_1,\ldots,F_m)$ is $\epsilon$ times the ideal generated by $\mathfrak{a}$ together with the values $\sum_ja_jg_j$ of the relations. Hence it equals $\epsilon\mathfrak{a}$ if and only if $\sum_ja_jg_j\in\mathfrak{a}$ for every relation $(a_j)$. Finally, under this condition, if we write $\sum_ja_jg_j=\sum_jc_jf_j$ ($c_j\in B$), then for $A_j=a_j-\epsilon c_j$ we have

$$\sum_jA_jF_j=\sum_ja_jf_j+\epsilon\Bigl(\sum_ja_jg_j-\sum_jc_jf_j\Bigr)=0$$

so the original relation $(a_j)$ lifts.
:::

The proof of this proposition shows how a flat family arises in the setting of first-order deformations. Suppose we are given relations among the equations defining the central fiber, that is,

$$\sum a_jf_j=0$$

If we perturb the equations to $F_j=f_j+\epsilon g_j$, then in the resulting expression

$$\sum a_j(f_j+\epsilon g_j)=\epsilon\sum a_j g_j$$

the term $\sum a_jg_j$ is absorbed into $\mathfrak{a}$, so it can be rewritten in terms of the $f_j$ as $\sum a_jg_j=\sum c_jf_j$. Substituting this back into the original expression, for $A_j=a_j-\epsilon c_j$ we obtain

$$\sum_j A_j F_j=0$$

which is precisely the equation in the thickening.

If this condition holds, the assignment $\bar{f}_j\mapsto\bar{g}_j$ gives a well-defined $C$-module homomorphism

$$\varphi:\mathfrak{a}/\mathfrak{a}^2\rightarrow C$$

and conversely, any $\varphi\in\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)$ gives a first-order deformation by choosing $g_j\in B$ such that $\varphi(\bar{f}_j)=\bar{g}_j$. Thus first-order deformations together with a lift $B\rightarrow C'$ of the presentation $B\twoheadrightarrow C$ correspond naturally to elements of $\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)$. This is the homomorphism $\delta\in\Hom_C(\mathfrak{a}/\mathfrak{a}^2,\mathfrak{b})$ that we first obtained from the extension data, now expressed in the language of equations in the case $\mathfrak{b}=C$.

It remains to determine which of these give trivial deformations. A first-order deformation is called *trivial* if it is isomorphic to $C'=C[\epsilon]$. The simplest case is when all $g_j=0$, so that $F_j=f_j$; this merely copies the equations defining the central fiber in the $\epsilon$-direction without deforming them.

However, even when $g_j\neq0$ and the equations appear to be deformed, the deformation may in fact be trivial. Take a derivation $\theta\in\Der_A(B,C)$, and choose a representative $\widetilde{\theta}(\x_i)\in B$ of each $\theta(\x_i)\in C$. This choice determines a unique $A$-derivation $\widetilde{\theta}:B\rightarrow B$, and it satisfies $\pi\circ\widetilde{\theta}=\theta$. Under the coordinate change $\x_i\mapsto\x_i+\epsilon\widetilde{\theta}(\x_i)$ of $B[\epsilon]$, the original equations $f_j$ become

$$f_j+\epsilon\sum_i\widetilde{\theta}(\x_i)\frac{\partial f_j}{\partial\x_i}=f_j+\epsilon\widetilde{\theta}(f_j)$$

Therefore, the equations $F_j=f_j+\epsilon g_j$ with $g_j=\widetilde{\theta}(f_j)\in B$ are obtained from a coordinate change of the ambient space, and the family they define is isomorphic to the original trivial family $C'=C[\epsilon]$. Since $\bar{g}_j=\theta(f_j)\in C$, the corresponding $\varphi$ is given by $\bar{f}_j\mapsto\theta(f_j)$. More generally, a deformation is trivial precisely when $\varphi$ comes from a derivation, that is, when it lies in the image of the composition

$$\Der_A(B,C)=\Hom_C(\Omega_{B/A}\otimes_BC,C)\overset{\bar{d}^\ast}{\rightarrow}\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)$$

This is the same phenomenon as in the calculation just before [Definition 1](#def1){: data-lid="peajb" }, where the freedom in choosing a lift $\widetilde{\rho}$ was captured by $\Der_A(B,\mathfrak{b})$.

We now collect the results of this section into a single classification theorem.

::: Theorem 5
For a finitely presented $A$-algebra $C=B/\mathfrak{a}$, there is an exact sequence

$$0\rightarrow T^0(C/A,C)\rightarrow\Der_A(B,C)\overset{\bar{d}^\ast}{\rightarrow}\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)\rightarrow T^1(C/A,C)\rightarrow0$$

whose terms have the following meaning in deformation theory:
1. $\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)$ classifies first-order deformations of $C$ together with a lift $B\rightarrow C'$ of the presentation $B\twoheadrightarrow C$.
2. Since two deformations are isomorphic if and only if their difference lies in the space of trivial deformations $\im\bar{d}^\ast$, the set of first-order deformations up to isomorphism is in natural bijection with the quotient
$$\Hom_C(\mathfrak{a}/\mathfrak{a}^2,C)\big/\im\bar{d}^\ast=T^1(C/A,C)$$
Under this correspondence, the trivial deformation corresponds to $0\in T^1$.
3. The infinitesimal automorphism group of any deformation $C'$ is isomorphic to $\ker\bar{d}^\ast$, the stabilizer of coordinate changes, namely $T^0(C/A,C)=\Der_A(C,C)$.
:::

::: Example 6 (Nodal curve)
Let us carry out the computation rigorously for the node $\x\y=0$ examined earlier. Let $B=A[\x,\y]$, $f(\x,\y)=\x\y$, $\mathfrak{a}=(f)$, and let $C=B/\mathfrak{a}$, $X_0=\Spec C$. In this case, a first-order deformation is given by

$$F=f+\epsilon g\in B[\epsilon],\qquad C'=B[\epsilon]/(F)$$

for some $g\in B$. Intuitively, we extend $\Spec A$ in an infinitesimal direction to the fat point $\Spec A'=\Spec A[\epsilon]$, and $\Spec C'$ is the extension of $X_0$ along it; how $X_0$ is extended is encoded in the choice of $g$. More precisely, we saw in [Theorem 5](#thm5){: data-lid="059xx" } that the $C$-linear map

$$\varphi:\mathfrak{a}/\mathfrak{a}^2\rightarrow C,\qquad \bar{f}\mapsto\bar{g}$$

given by this choice carries exactly the information of the first-order deformation. That is, the choice of $g$ determines the deformation. 

For example, if we choose $g=\x$, then

$$F=\x\y+\epsilon\x=\x(\y+\epsilon)$$

so this is the original equation $f=\x\y$ transformed by the coordinate change $\y\mapsto\y+\epsilon$. Since this coordinate change restricts to the identity at $\epsilon=0$ and induces $C[\epsilon]\cong C'$, $g=\x$ defines a trivial deformation.

{% interactive Math/Scheme_Theory/Deformation_Theory-4 width="16em" alt="A trivial deformation of the node" %}

More generally, by [Theorem 5](#thm5){: data-lid="l61ff" }, a deformation is trivial when it comes from an infinitesimal coordinate change of the ambient space $B[\epsilon]$, that is, when $\varphi\in\im\bar{d}^\ast$. As we saw just before [Theorem 5](#thm5){: data-lid="33mif" }, such a coordinate change is determined by a derivation $\theta\in\Der_A(B,C)$, which deforms each equation by the value $\theta(f_j)$. In our example, $B=A[\x,\y]$ is a polynomial ring, so any derivation $\theta\in\Der_A(B,C)$ is uniquely determined by its values on the two variables

$$\theta(\x)=a,\qquad \theta(\y)=b\qquad(a,b\in C)$$

and the resulting variation of the equation $f=\x\y$ is

$$\theta(f)=\theta(\x\y)=\theta(\x)\y+\x\theta(\y)=a\y+b\x\tag{$\ast\ast$}$$

Now $\bar{d}^\ast(\theta)$ sends the (unique) basis element $\bar{f}$ of $\mathfrak{a}/\mathfrak{a}^2$ to this value $\theta(f)\in C$, so $\varphi$ lies in $\im \bar{d}^\ast$ if and only if $\bar{g}$ is of the form ($\ast\ast$). In particular, the case $g=\x$ examined earlier corresponds to $a=0$ and $b=1$. 

Conversely, choosing $\bar{g}$ outside this image yields a nontrivial deformation, and by the calculation above, any $g$ with a nonzero constant term will do. For instance, choosing $g=-1$, we obtain

$$F=\x\y-\epsilon,\qquad C'=A[\epsilon][\x,\y]/(\x\y-\epsilon),\qquad X'=\Spec C'$$

This corresponds to $-1\in T^1(C/A,C)\cong A$, so it is nontrivial whenever $A\neq0$.

{% interactive Math/Scheme_Theory/Deformation_Theory-5 width="16em" alt="A smoothing of the node" %}

An intuitive calculation also shows why the latter deformation is nontrivial. The origin of the nodal curve $X_0=\Spec C$ is given by the ring homomorphism sending both $\x$ and $\y$ to $0$. In a trivial deformation, this ring homomorphism extends to $C[\epsilon]\rightarrow A[\epsilon]$. In the case of

$$C'=A[\epsilon][\x,\y]/(\x\y-\epsilon)$$

however, any $A[\epsilon]$-algebra homomorphism $C'\rightarrow A[\epsilon]$ extending $\x,\y\mapsto 0$ would have to be of the form $\x\mapsto \epsilon u$, $\y\mapsto \epsilon v$. Such a map gives

$$\x\y\mapsto (\epsilon u)(\epsilon v)=0$$

so it does not factor through the quotient of $A[\epsilon,\x,\y]$ by the ideal $\x\y-\epsilon$. That is, no $A[\epsilon]$-algebra homomorphism from $C'$ to $A'=A[\epsilon]$ extends the homomorphism corresponding to the origin. This is the algebraic explanation of the phenomenon seen above, where the hyperbolas miss the origin. 
:::

## Obstructions to Deformation and Higher-Order Deformation Theory

So far, we have constructed first-order deformations of an $A$-algebra $C$ and classified their isomorphism classes by $T^1(C/A,C)$. We now turn to the problem of lifting a given first-order deformation to a deformation of higher order. 

The role of higher-order terms can be understood through the problem of moving a point inside a space. For example, to move the point $(1,0)$ on the circle $\x^2+\y^2=1$ over the real numbers with velocity $(0,1)$, to first order we may set $\x=1$, $\y=\t$. The problem is that substituting this in yields $\x^2+\y^2-1=\t^2$, so the equation is satisfied over $\mathbb{R}[\t]/(\t^2)$, but no longer over $\mathbb{R}[\t]/(\t^3)$. Intuitively, the point leaves the circle the moment it moves in the $(0,1)$ direction. To stay on the circle, the path must curve to the left while keeping its initial velocity, and this is what the higher-order terms accomplish. Indeed, if we correct the path to $\x=1-\t^2/2$, $\y=\t$, then

$$\left(1-\frac{\t^2}{2}\right)^2+\t^2-1=\frac{\t^4}{4}$$

so the equation is satisfied up to second order. This correction term determines the acceleration without changing the initial velocity, and in general the Taylor expansion of $\x=\sqrt{1-\t^2}$, $\y=\t$ at $\t=0$ gives a correction satisfying the equation to all orders.

The following is an example where such a correction is impossible.

::: Example 7 (Point on a node)
In [Example 6](#ex6){: data-lid="dx6hj" }, we deformed the node $C=A[\x,\y]/(\x\y)$ itself. This time, let us move its origin $\x,\y\mapsto0$, viewed as a lifting problem as in the discussion just before [Definition 1](#def1){: data-lid="0r607" }. To first order, since $(a\t)(b\t)=0$, the assignment $\x\mapsto a\t$, $\y\mapsto b\t$ defines a homomorphism $C\rightarrow A[\t]/(\t^2)$ for any $a,b\in A$.

Suppose first that we fix the curve and move only the point. For the lift $\x\mapsto a\t+a'\t^2$, $\y\mapsto b\t+b'\t^2$ to $A[\t]/(\t^3)$, we have

$$\x\y\mapsto(a\t+a'\t^2)(b\t+b'\t^2)\equiv ab\t^2\pmod{\t^3}$$

The corrections $a',b'$ do not appear in the coefficient of $\t^2$, because the coefficients $\x,\y$ of $\bar{d}(\overline{\x\y})=\y\dd{\x}+\x\dd{\y}$ act as $0$ on $\mathfrak{b}=(\t^2)$, so that $\bar{d}^\ast=0$. Therefore, the obstruction is $ab\in T^1(C/A,\mathfrak{b})\cong A$, and the velocity $(a,b)$ extends to second order if and only if $ab=0$.

Now let us move the curve as well, along the family $\x\y=\s$. This is the problem of moving the origin of $\widetilde{C}=A[\s,\x,\y]/(\x\y-\s)$, and setting $\s\mapsto c\t+c'\t^2$ yields

$$\x\y-\s\mapsto-c\t+(ab-c')\t^2\pmod{\t^3}$$

If $c\neq0$ at first order, the curve becomes $\x\y=c\t$, the nontrivial deformation of [Example 6](#ex6){: data-lid="o3v5z" }, and as we saw there, no point on it extends the origin. Therefore, $c=0$ is forced at first order. At second order, however, choosing $c'=ab$ makes the error vanish. Indeed, a new term $-\dd{\s}$ appears in $\bar{d}(\overline{\x\y-\s})$, so $\bar{d}^\ast$ becomes surjective and $T^1(\widetilde{C}/A,\mathfrak{b})=0$.

In other words, on a fixed curve the corrections $a',b'$ cannot change the error $ab\t^2$, but the second-order deformation $c'\t^2$ of the curve cancels it exactly. For example, $(\x,\y)=(\t,\t)$ does not extend to second order on $\x\y=0$, nor can it lie on the hyperbola $\x\y=c\t$, which is smoothed at first order. It does, however, lie to all orders on the hyperbola $\x\y=\t^2$, which is smoothed at second order.
:::

To study the problem of extending deformations of $C$ itself, let us return to the presentation

$$C=B/\mathfrak{a},\qquad B=A[\x_1,\ldots,\x_n],\qquad \mathfrak{a}=(f_1,\ldots,f_m)$$

fixed earlier. The equations of a first-order deformation were of the form

$$F_j=f_j+\t g_j\in B[\t]/(\t^2)$$

with $g_j$ satisfying the flatness condition. To go up one order, we must choose $h_j\in B$ and construct

$$F_j^{(2)}=f_j+\t g_j+\t^2h_j\in B[\t]/(\t^3)$$

The essential requirement is that the $h_j$ be chosen so that the resulting algebra

$$C^{(2)}=\bigl(B[\t]/(\t^3)\bigr)/(F_1^{(2)},\ldots,F_m^{(2)})$$

is flat over $A[\t]/(\t^3)$. This condition can be computed as follows.

Recall that in [Proposition 4](#prop4){: data-lid="a75je" }, flatness appeared as the condition that the relations among the original equations lift along with the equations. Specifically, given a relation $\sum_j a_jf_j=0$ among the equations defining $C$, we lifted the equations to

$$F_j=f_j+\epsilon g_j$$

and obtained

$$\sum_j a_j(f_j+\epsilon g_j)=\epsilon\sum_j a_j g_j$$

If $\sum_j a_jg_j$ can be rewritten in terms of the $f_j$ as $\sum_j a_jg_j=\sum_j c_jf_j$, then this error can be absorbed into the $a_j$: setting $A_j=a_j-\epsilon c_j$, we have $\sum_j A_j F_j=0$.

If we replace $\epsilon$ by $\t$ in the proof of [Proposition 4](#prop4){: data-lid="5adhy" } and repeat the same ideal-theoretic computation in $B[\t]/(\t^{n+1})$, flatness at each step again amounts to the condition that the relations lift along with the equations. Therefore, to extend the deformation to second order, we must choose suitable $d_j\in B$ and construct the coefficients of the relation

$$A_j^{(2)}=a_j-\t c_j+\t^2d_j\in B[\t]/(\t^3)$$

To find the condition these must satisfy, we expand the product of the two expressions in $B[\t]/(\t^3)$:

$$\begin{aligned}\sum_j A_j^{(2)}F_j^{(2)}&=\sum_j(a_j-\t c_j+\t^2d_j)(f_j+\t g_j+\t^2h_j)\\
&=\sum_j a_jf_j+\t\Bigl(\sum_j a_jg_j-\sum_j c_jf_j\Bigr)+\t^2\Bigl(\sum_j a_jh_j-\sum_j c_jg_j+\sum_j d_jf_j\Bigr)\end{aligned}$$

On the right-hand side, the $\t^0$ term is $0$ because it is the original relation, and the $\t^1$ term is $0$ because the $c_j$ were already chosen to satisfy flatness at first order. For the whole expression to be $0$ in $B[\t]/(\t^3)$, only the $\t^2$ term remains, and since $\sum_j d_jf_j\in\mathfrak{a}$, the condition is the congruence

$$\sum_j a_jh_j\equiv\sum_j c_jg_j\pmod{\mathfrak{a}}$$

The issue is that the right-hand side of this congruence has already been determined by the first-order deformation and need not be $0$. For this reason, it is in general impossible to choose the $h_j$ so that the congruence is satisfied *for every* relation $(a_1, \ldots, a_m)$. This is the difference from first-order deformations. There, the right-hand side of the congruence

$$\sum_j a_j g_j\equiv 0\pmod{\mathfrak{a}}$$

was $0$, so the congruence could always be satisfied, if only by setting all $g_j$ to $0$ and taking the trivial deformation. Once a nontrivial first-order deformation is given, however, the right-hand side is a fixed nonzero residual term, and a choice like $h_j=0$ no longer works. The algebraic record of this failure, which cannot be cancelled even if all possible corrections $h_j$ are allowed, is precisely the *obstruction class*.

We saw earlier that the information about first-order deformations is contained in the cohomologies $T^0$ and $T^1$ of the naive cotangent complex. It is then natural to ask in which space this obstruction class lives. The naive cotangent complex, however, essentially gives only $T^0$ and $T^1$, so to obtain information about the terms of order $2$, we need an object with more terms.

To this end, let us look more closely at the role of the relations in the preceding calculation. A *relation* among the equations $f_1, \ldots, f_m$ defining $C$, a notion we have already used several times, is an $m$-tuple of coefficients $(a_1, \ldots, a_m)\in B^m$ satisfying $\sum_j a_jf_j=0$. Formally, relations are the elements of the kernel $\Rel$ of the surjection

$$B^m\rightarrow\mathfrak{a};\qquad e_j\mapsto f_j$$

The *trivial relations* among these equations are those that must hold by the commutativity of $B$, such as $f_if_j-f_jf_i=0$. In $B^m$, this relation corresponds to the element $f_ie_j-f_je_i\in\Rel$, whose $j$-th component is $f_i$, whose $i$-th component is $-f_j$, and whose other components are $0$. Let $\TrivRel\subseteq\Rel$ be the submodule generated by such elements. Since these trivial relations always hold by the commutativity of $B$, they play no role in producing obstructions. It therefore suffices to consider the quotient module $\Rel/\TrivRel$, in which they are removed.

::: Definition 8
For a finitely presented $A$-algebra $C=B/\mathfrak{a}$, the *Lichtenbaum–Schlessinger complex* $\operatorname{LS}_{C/A}$ is defined by

$$\operatorname{LS}_{C/A}=\Bigl[\at{2}{\Rel/\TrivRel}\overset{d_2}{\rightarrow}\at{1}{B^m\otimes_BC}\overset{d_1}{\rightarrow}\at{0}{\Omega_{B/A}\otimes_BC}\Bigr]$$

with differentials given by

$$d_2\bigl(\overline{(a_1,\ldots,a_m)}\bigr)=\sum_j\overline{a_j}e_j,\qquad d_1(e_j)=\dd{f_j}\otimes1$$

For each $i=0,1,2$, the functor

$$T^i(C/A,M)=H^i\bigl(\Hom_C(\operatorname{LS}_{C/A},M)\bigr)$$

is called the *Lichtenbaum–Schlessinger functor* of $C$.
:::

It is not difficult to see that $T^0$ and $T^1$ in this definition agree with those of [Definition 1](#def1){: data-lid="3ydkr" }. We claim that the obstruction class lives in $T^2$. Given a first-order deformation $\xi$, choose for each relation $(a_1,\ldots,a_m)\in\Rel$, as in the previous calculation, elements $c_j\in B$ satisfying $\sum_ja_jg_j=\sum_jc_jf_j$. We then obtain

$$\eta(a_1,\ldots, a_m)=\overline{\sum_jc_jg_j}\in C$$

Any two choices of the $c_j$ differ by an element of $\Rel$, so by the flatness condition on the $g_j$ the resulting values agree in $C$. Since $\eta$ also vanishes on $\TrivRel$, we obtain a well-defined $C$-linear map $\eta: \Rel/\TrivRel\rightarrow C$, and we can define its class $\ob(\xi)=[\eta]\in T^2(C/A,C)$. Moreover, $\ob(\xi)$ depends neither on the choice of $g_j$ nor on the choice of the presentation $C=B/\mathfrak{a}$, and is therefore an invariant of $\xi$ alone.

As the previous calculation shows, a second-order deformation over $A[\t]/(\t^3)$ exists if and only if there exist $h_j\in B$ such that the congruence

$$\sum_jc_jg_j\equiv\sum_ja_jh_j\pmod{\mathfrak{a}}$$

holds for every relation $a$. The right-hand side is the value at $a$ of the coboundary of $h=(\bar{h}_1,\ldots,\bar{h}_m)\in\Hom_C(B^m\otimes_BC,C)$ along the differential $d_2$. Therefore, such $h_j$ exist if and only if $\eta$ is a coboundary, that is, $[\eta]=0\in T^2(C/A,C)$, and it is precisely then that a second-order deformation exists. We have thus shown the following.

::: Theorem 9
A first-order deformation $\xi\in T^1(C/A,C)$ extends to a flat deformation over $A[\t]/(\t^3)$ if and only if $\ob(\xi)=0$.
:::

For a general square-zero extension $0\rightarrow \mathfrak{b}\rightarrow R'\rightarrow R\rightarrow0$ as well, we obtain an obstruction class by repeating the same calculation, perturbing in the direction of $\mathfrak{b}$ instead of powers of $\t$. When an extension exists, applying the argument of [Theorem 5](#thm5){: data-lid="mmtec" } to the difference between two extensions shows that their isomorphism classes form a torsor under $T^1$.

The calculations so far generalize to the full cotangent complex. Instead of presenting the $A$-algebra $C$ just once as a quotient of a polynomial algebra, we choose a free simplicial resolution whose terms are polynomial $A$-algebras

$$P_\bullet\overset{\sim}{\rightarrow}C$$

and take the Kähler differentials in each degree. The resulting simplicial $C$-module

$$\LL_{C/A}=\Omega_{P_\bullet/A}\otimes_{P_\bullet}C$$

viewed as a chain complex, is the *cotangent complex* of $C$ over $A$. As with the preceding two complexes, we write $\LL_{C/A}$ in homological degrees, and in the derived category with its cohomological convention we read it as $(\LL_{C/A})^{-i}=(\LL_{C/A})_i$. Thus the homological truncation $\tau_{\leq r}$ below corresponds to $\tau_{\geq-r}$ in cohomological notation. In this post, we do not use any explicit construction of a free simplicial resolution, only the properties of truncations and deformations that follow from this definition. The essential property of $\LL_{C/A}$ is that it generalizes the two complexes defined earlier, which appear as truncations of $\LL_{C/A}$:

$$\tau_{\leq1}\LL_{C/A}\simeq\NL_{C/A},\qquad \tau_{\leq2}\LL_{C/A}\simeq\operatorname{LS}_{C/A}$$

Therefore, if for any $C$-module $M$ we set

$$T^i(C/A,M)=\Ext^i_C(\LL_{C/A},M)$$

then $T^0$ represents infinitesimal automorphisms, $T^1$ represents first-order deformations and, when an extension exists, the differences between the possible choices ([Theorem 5](#thm5){: data-lid="5kmzi" }), and $T^2$ controls obstructions to extensions ([Theorem 9](#thm9){: data-lid="gqa0w" }). Applying the smoothness criterion of [Proposition 2](#prop2){: data-lid="h13ib" } to the full cotangent complex, we obtain the following conclusion in all degrees.

::: Proposition 10
If $C$ is smooth over $A$, then for every $C$-module $M$,

$$T^i(C/A,M)=0\qquad(i>0)$$

In particular, the problem of deforming $C$ along a square-zero extension is unobstructed and has a solution that is unique up to isomorphism. In the case of first-order deformations, this class is that of the trivial deformation, and the infinitesimal automorphisms of each deformation are classified by $T^0(C/A,C)=\Der_A(C,C)$.
:::
::: Proof
For smooth $C$, the cotangent complex $\LL_{C/A}$ is quasi-isomorphic to $\Omega_{C/A}$ in degree $0$, and since this module is projective, for all $i>0$ we have

$$T^i(C/A,M)=\Ext^i_C(\LL_{C/A},M)=\Ext^i_C(\Omega_{C/A},M)=0$$

:::

As we saw earlier, for an affine lci $A$-algebra $C$, the cotangent complex $\LL_{C/A}$ is quasi-isomorphic to the naive cotangent complex, which consists of two projective modules, so $T^i(C/A,M)=0$ for all $i\geq2$. Therefore, the obstructions vanish at each step and we can keep extending a first-order deformation to a formal deformation. In such cases we say that the deformation is *unobstructed*, in the sense that there is no obstruction class. For a general non-lci algebra, $\LL_{C/A}$ may have higher homology. Of this, the Lichtenbaum–Schlessinger complex shows the part up to degree $2$, which is what classical deformations and obstructions require, while the full cotangent complex also retains the higher relations beyond it.

## General Deformation Theory

So far, we have treated deformations of affine schemes. In the computation immediately following [Definition 3](#def3){: data-lid="d6dgx" }, we saw that if we deform $C$ along an arbitrary square-zero extension

$$0\rightarrow M\rightarrow A'\rightarrow A\rightarrow0$$

then the reduction of the deformation $C'$ to the central fiber gives a square-zero extension

$$0\rightarrow M_C\rightarrow C'\rightarrow C\rightarrow0$$

whose kernel is identified with the $C$-module $M_C=M\otimes_AC$. The problem of finding a deformation of $C$ over $A'$ thus became that of finding a square-zero extension $C'$ of $C$ by $M_C$ compatible with the extension of the base.

As we saw in the previous section, whether such an extension exists is measured by an *obstruction class*. Concretely, choose a presentation $C=B/(f_1,\ldots,f_m)$ and candidate lifts $F_j$ of the equations over $A'$. Lifting each relation $\sum_ja_jf_j=0$ leaves an error in the direction of the kernel, and collecting these errors yields a $C$-linear map

$$\eta:\Rel/\TrivRel\rightarrow M_C$$

Changing the presentation and the lifts alters $\eta$ by a coboundary, so its class $[\eta]\in T^2(C/A,M_C)$ is well-defined. This is the obstruction class, and $[\eta]=0$ if and only if such a square-zero extension $C'$ exists. From this perspective, [Theorem 9](#thm9){: data-lid="orkga" } was the special case of lifting a first-order deformation $\xi$ to second order. Once the obstruction vanishes, the isomorphism classes of deformations form a torsor under $T^1(C/A,M_C)$, and the infinitesimal automorphisms of each deformation are classified by $T^0(C/A,M_C)$.

It remains to carry this computation over to general schemes. For this, we must first fix a square-zero thickening of the base, construct a flat family on each affine piece, and then choose isomorphisms identifying these families on the overlaps of pairs of pieces. Only when these isomorphisms satisfy the cocycle condition on triple overlaps do we finally obtain a deformation of the scheme. The cotangent complex must likewise be computed on each affine piece and glued compatibly with restriction. In this section, rather than carrying out this entire process again, we explain which data and obstructions appear at which level and how they are assembled into a single global $\Ext$.

The simplest step is to allow the base space $S$ to be a general scheme rather than an affine one. For a quasi-coherent module $\mathcal{I}$ on $S$, the multiplication

$$(a,u)(b,v)=(ab,av+bu)$$

makes $\mathcal{O}_S\oplus\mathcal{I}$ into an $\mathcal{O}_S$-algebra with $\mathcal{I}^2=0$. Its relative spectrum $S[\mathcal{I}]=\rSpec_S(\mathcal{O}_S\oplus\mathcal{I})$ is a split square-zero thickening of $S$, and in the particular case $\mathcal{I}=\mathcal{O}_S$ we denote it by $S[\epsilon]$. If $S=\Spec A$, this is the $\Spec(A[\epsilon])$ used earlier. More generally, the closed embedding $S\hookrightarrow S'$ defined by a square-zero ideal sheaf $\mathcal{I}=\ker(\mathcal{O}_{S'}\rightarrow\mathcal{O}_S)$ can be used as a thickening of the base.

::: Definition 11
Given a flat morphism $f:X_0\rightarrow S$ and a closed embedding $i:S\hookrightarrow S'$ defined by a square-zero ideal sheaf $\mathcal{I}$, a *deformation* of $X_0$ over $S'$ is a pair $(X,\iota)$ consisting of a flat $S'$-scheme $X$ and an $S$-isomorphism

$$\iota:X\times_{S'}S\xrightarrow{\sim}X_0$$

Two deformations $(X,\iota)$ and $(X',\iota')$ are *isomorphic* if there exists an $S'$-isomorphism $\psi:X\rightarrow X'$ satisfying $\iota'\circ(\psi\times_{S'}S)=\iota$. In particular, a deformation over $S'=S[\epsilon]$ is called a *first-order deformation* of $X_0$ over $S$.
:::

This is simply [Definition 3](#def3){: data-lid="jsfdd" } rewritten in terms of the infinitesimal thickenings of general schemes described above. Indeed, since a square-zero thickening does not change the underlying topological space, $S$ and $S'$ have the same open sets. In particular, for an affine open $V=\Spec A\subseteq S$, the corresponding $V'\subseteq S'$ is also affine, and writing $V'=\Spec A'$, the map $A'\twoheadrightarrow A$ is a square-zero extension. Intuitively, then, an infinitesimal thickening of $S$ can be thought of as compatible infinitesimal thickenings of the affine pieces glued together. Similarly, a deformation $X$ has the same underlying space as the central fiber $X_0$, so each open $U\subseteq X_0$ also determines an open set of $X$. The flatness of the deformation and the condition on the central fiber can therefore be checked on affine open sets, and on each affine piece we are reduced to the case of [Definition 3](#def3){: data-lid="x7z35" }. In particular, let $U'=\Spec C'\subseteq X$ be an affine open over $V'=\Spec A'$ and set $I=\ker(A'\rightarrow A)$. Since $C'$ is flat over $A'$, tensoring $0\rightarrow I\rightarrow A'\rightarrow A\rightarrow0$ with $C'$ yields an exact sequence

$$0\rightarrow I\otimes_{A'}C'\rightarrow C'\rightarrow C'/IC'\rightarrow0$$

Moreover, since $I^2=0$, we have $I\otimes_{A'}C'\cong I\otimes_A(C'/IC')$, so the ideal sheaf of $X_0\hookrightarrow X$ is identified with $\mathcal{G}=f^\ast\mathcal{I}$. When everything is affine, with $S=\Spec A$, $X_0=\Spec C$, and $\mathcal{I}=\widetilde{M}$, we have

$$\mathcal{G}=f^\ast\mathcal{I}\cong\widetilde{M\otimes_A C}=\widetilde{M_C}$$

Thus $\mathcal{G}$ is the sheafification of the coefficient module $M_C$ from the earlier affine case. In particular, for first-order deformations, $M=A$, so $\mathcal{G}=\mathcal{O}_{X_0}$.

Now choose an affine open cover $X_0=\bigcup_iU_i$ of $X_0$. By the discussion above, we can construct a deformation $U_i'$ on each $U_i$, but the problem of gluing them together remains. First, on each overlap $U_{ij}=U_i\cap U_j$ we must choose an $S'$-isomorphism

$$\varphi_{ij}:U_i'\vert_{U_{ij}}\xrightarrow{\sim}U_j'\vert_{U_{ij}}$$

that restricts to the identity on the central fiber, and on each triple overlap $U_{ijk}$ the condition $\varphi_{jk}\circ\varphi_{ij}=\varphi_{ik}$ must hold. Under these conditions, the $U_i'$ glue into a single scheme $X$, and their structure morphisms glue to a morphism $X\rightarrow S'$, which is flat since flatness is local on the source and the base. In this way we obtain a deformation. Conversely, every deformation clearly gives rise to such data.

These three kinds of data, namely the local deformations on the affine pieces, the isomorphisms on the overlaps of two pieces, and the cocycle condition on triple overlaps, are controlled all at once by the cotangent complex. To see this, we must first transfer the complex defined in the affine setting to schemes. If $U=\Spec C\subseteq X_0$ and $V=\Spec A\subseteq S$ satisfy $f(U)\subseteq V$, then sheafifying each term and differential of $\LL_{C/A}$ gives a complex of quasi-coherent $\mathcal{O}_U$-modules.

The problem is that the model of the naive cotangent complex on each of these affine pieces depends on the presentation of $C$, and passing to the full cotangent complex involves the choice of a resolution as well. For this reason, these complexes do not agree term by term on overlaps, and are identified only via the canonical quasi-isomorphism

$$\widetilde{\LL_{C/A}}\xrightarrow{\sim}\LL_{X_0/S}\vert_U$$

The gluing therefore has to take place, strictly speaking, in the derived category $D(\mathcal{O}_{X_0})$ ([\[Homological Algebra\] §Derived Categories, ⁋Definition 2](/en/math/homological_algebra/derived_categories#def2){: data-lid="983qj" }), and we write the result as $\LL_{X_0/S}$.

Since $\LL_{X_0/S}$ is an object of the derived category, the degree $i$ data with coefficients in a quasi-coherent module $\mathcal{G}$ on $X_0$ is computed by

$$\Hom_{D(\mathcal{O}_{X_0})}(\LL_{X_0/S},\mathcal{G}[i])\cong H^i\bigl(R\Hom_{\mathcal{O}_{X_0}}(\LL_{X_0/S},\mathcal{G})\bigr)=\Ext^i_{\mathcal{O}_{X_0}}(\LL_{X_0/S},\mathcal{G})$$

Here the single complex $R\Hom_{\mathcal{O}_{X_0}}(\LL_{X_0/S},\mathcal{G})$ contains the coefficient data in all degrees at once, and the shift $\mathcal{G}[i]$ is notation for reading its $i$-th cohomology as a set of morphisms in the derived category ([\[Homological Algebra\] §Derived Categories, ⁋Proposition 10](/en/math/homological_algebra/derived_categories#prop10){: data-lid="bz5fv" }). We write

$$T^i(X_0/S,\mathcal{G})=\Ext^i_{\mathcal{O}_{X_0}}(\LL_{X_0/S},\mathcal{G}),\qquad T^i(X_0/S)=T^i(X_0/S,\mathcal{O}_{X_0})$$

The following theorem then brings together what we observed for affine schemes in a single statement.

::: Theorem 12 (Deformation theorem)
Let $f:X_0\rightarrow S$ be a flat, separated morphism locally of finite presentation, let $S\hookrightarrow S'$ be the extension defined by a square-zero ideal sheaf $\mathcal{I}$ on $S$, and let $\mathcal{G}=f^\ast\mathcal{I}$. Then there exists a canonical obstruction class

$$\ob(X_0/S')\in T^2(X_0/S,\mathcal{G})$$

such that a deformation over $S'$ exists if and only if $\ob(X_0/S')=0$. In this case, the isomorphism classes of deformations form a torsor under $T^1(X_0/S,\mathcal{G})$, and the infinitesimal automorphisms of each deformation are classified by $T^0(X_0/S,\mathcal{G})$.
:::

In particular, when $S'=S[\epsilon]$, the isomorphism classes of first-order deformations are naturally in one-to-one correspondence with $T^1(X_0/S)$, and the trivial deformation corresponds to $0$.

Since the invariants $T^i(X_0/S)$ of [Theorem 12](#thm12){: data-lid="z7f7e" } are defined as the global $\Ext$ of the cotangent complex, to read off the information on each affine piece directly we must look at the *sheaf Ext*

$$\sExt^q_{\mathcal{O}_{X_0}}(\mathcal{F},\mathcal{G})=R^q\sHom_{\mathcal{O}_{X_0}}(\mathcal{F},\mathcal{G})$$

This is the sheafification of the presheaf that assigns $\Ext^q_{\mathcal{O}_U}(\mathcal{F}\vert_U,\mathcal{G}\vert_U)$ to each open set $U$. In particular, the sheaf

$$\mathcal{T}_{X_0/S}^q=\sExt^q_{\mathcal{O}_{X_0}}(\LL_{X_0/S},\mathcal{O}_{X_0})$$

defined for $\mathcal{K}=\LL_{X_0/S}$ satisfies $\mathcal{T}_{X_0/S}^q(U)\cong T^q(C/A,C)$ on an affine open $U=\Spec C$, recovering the $T^i$ of the preceding sections.

To relate the two, let us apply [\[Sheaf Theory\] §Derived Category of Sheaves and Derived Functors, ⁋Corollary 11](/en/math/sheaf_theory/derived_category_of_sheaves#cor11){: data-lid="dndnd" } to $\mathcal{G}=\mathcal{O}_{X_0}$ and the truncation $\mathcal{K}=\tau_{\leq2}\LL_{X_0/S}$ of the cotangent complex. Since $\mathcal{K}$ is a bounded complex with terms only in homological degrees $0,1,2$, that is, cohomological degrees $-2,-1,0$, it is an object of $D^+(\mathcal{O}_{X_0})$. The first term of the triangle $\tau_{\geq3}\LL_{X_0/S}\rightarrow\LL_{X_0/S}\rightarrow\mathcal{K}$ contributes to $\Ext$ only in degrees $3$ and higher, so $\mathcal{K}$ already computes $T^i(X_0/S)$ and $\mathcal{T}^i_{X_0/S}$ for $i\leq2$. Also, since $\LL_{X_0/S}$ is concentrated in non-negative homological degrees, we have $\mathcal{T}_{X_0/S}^q=0$ for $q<0$. We therefore obtain a first-quadrant spectral sequence

$$E_2^{p,q}=H^p(X_0,\mathcal{T}_{X_0/S}^q)\Rightarrow T^{p+q}(X_0/S)$$

Reading off the low-degree terms of this spectral sequence yields the following.

::: Theorem 13 (Local-to-global exact sequence)
Let $X_0$ be a scheme that is flat, separated, and locally of finite presentation over $S$. Then there is an exact sequence

$$0\rightarrow H^1(X_0,\mathcal{T}_{X_0/S}^0)\rightarrow T^1(X_0/S)\rightarrow H^0(X_0,\mathcal{T}_{X_0/S}^1)\overset{d_2}{\rightarrow}H^2(X_0,\mathcal{T}_{X_0/S}^0)\rightarrow T^2(X_0/S)$$

:::
::: Proof
By [\[Homological Algebra\] §Spectral Sequences, ⁋Proposition 10](/en/math/homological_algebra/spectral_sequences#prop10){: data-lid="e2vso" }, the filtration of $T^1(X_0/S)$ given by convergence yields the short exact sequence $0\rightarrow E_\infty^{1,0}\rightarrow T^1(X_0/S)\rightarrow E_\infty^{0,1}\rightarrow0$. By the first-quadrant condition, $E_\infty^{1,0}=E_2^{1,0}$ and $E_\infty^{0,1}=\ker(d_2:E_2^{0,1}\rightarrow E_2^{2,0})$. In total degree $2$, we have $E_\infty^{2,0}=E_2^{2,0}/\im d_2$, which is isomorphic to the first term $F^2T^2(X_0/S)\subseteq T^2(X_0/S)$ of the convergence filtration. Splicing these together and substituting $E_2^{p,q}=H^p(X_0,\mathcal{T}_{X_0/S}^q)$, we obtain the given exact sequence.
:::

The terms of this five-term exact sequence correspond exactly to the three kinds of data examined earlier. First, the canonical morphism $T^1(X_0/S)\rightarrow H^0(X_0,\mathcal{T}_{X_0/S}^1)$ in the middle forgets the gluing data of a global deformation and retains only the local deformation classes on the affine pieces. Its codomain $H^0(X_0,\mathcal{T}_{X_0/S}^1)$ thus consists of the families of local deformation classes on the pieces whose restrictions to the overlaps are compatible.

The kernel of this morphism, the term $H^1(X_0,\mathcal{T}_{X_0/S}^0)$ on the left, classifies the *locally trivial deformations*, which are trivial on each affine piece but are obtained by twisting the gluing isomorphisms on the overlaps by infinitesimal automorphisms in $\mathcal{T}_{X_0/S}^0$. In the other direction, the differential $d_2:H^0(X_0,\mathcal{T}_{X_0/S}^1)\rightarrow H^2(X_0,\mathcal{T}_{X_0/S}^0)$ is the obstruction that determines whether, once representatives of compatible local deformations and isomorphisms on the overlaps have been chosen, the cocycle condition can be met on triple overlaps. That is, only the local classes with $d_2=0$ can be glued into an actual deformation of the scheme, an element of $T^1(X_0/S)$.

Moreover, in degree $0$, since $E_2^{0,0}=E_\infty^{0,0}$, there is a natural isomorphism $T^0(X_0/S)\cong H^0(X_0,\mathcal{T}_{X_0/S}^0)$, which shows that the global infinitesimal automorphisms are precisely the global sections of the local automorphisms on the pieces.

::: Corollary 14
If $X_0$ is smooth over $S$, then for all $i$,

$$T^i(X_0/S)\cong H^i(X_0,\mathcal{T}_{X_0/S})$$

In particular, the isomorphism classes of first-order deformations are classified by $H^1(X_0,\mathcal{T}_{X_0/S})$.
:::
::: Proof
In the smooth case, $\LL_{X_0/S}\simeq\Omega_{X_0/S}$, and since $\Omega_{X_0/S}$ is locally free, we have $\mathcal{T}_{X_0/S}^q=0$ for $q>0$ and $\mathcal{T}_{X_0/S}^0=\sHom_{\mathcal{O}_{X_0}}(\Omega_{X_0/S},\mathcal{O}_{X_0})=\mathcal{T}_{X_0/S}$. Therefore, the spectral sequence of [Theorem 13](#thm13){: data-lid="51og8" } degenerates to the single row $q=0$.
:::

---

**References**

**[Har]** R. Hartshorne, *Deformation theory*, Graduate Texts in Mathematics 257, Springer, 2010.  
**[Ill]** L. Illusie, *Complexe cotangent et déformations I, II*, Lecture Notes in Mathematics 239, 283, Springer, 1971--1972.  
**[Stacks]** The Stacks project authors, *The Stacks project*, [stacks.math.columbia.edu](https://stacks.math.columbia.edu).
