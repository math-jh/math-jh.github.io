---
title: "Moduli Spaces"
description: "We define moduli functors and explain the difference between fine and coarse moduli spaces. We also discuss automorphism obstructions and moduli stacks."
excerpt: "Fine and coarse moduli spaces and moduli stacks"

categories: [Math / Stacks]
permalink: /en/math/stacks/moduli_spaces
sidebar: 
    nav: "stacks-en"

date: 2026-09-02
weight: 4
translated_at: 2026-09-02T21:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-06T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now return to moduli problems, our original interest. As we have seen, a moduli problem is a functor

$$F:\Sch^\op\rightarrow \Grpd$$

that assigns to each object $T$ the families of geometric objects defined over $T$. In the preceding posts we studied, among other things, the conditions under which this functor is a sheaf. Building on this preparation, we now turn to the problem of realizing the functor as a geometric object and look at some examples.

## Moduli Functor

We already formulated such a problem as a $\Grpd$-valued pseudofunctor in [§Stacks, ⁋Example 9](/en/math/stacks/fibered_categories_and_stacks#ex9){: data-lid="hf8w3" }, so we begin by naming this functor and fixing notation.

::: Definition 1
A pseudofunctor $\mathcal{M}:\Sch^\op \rightarrow \Grpd$ is called a *moduli functor*. ([§Stacks, ⁋Definition 3](/en/math/stacks/fibered_categories_and_stacks#def3){: data-lid="el7xt" })

For each scheme $T$, an object of the fiber groupoid $\mathcal{M}(T)$ is called a *$T$-family*. The set-valued functor obtained by keeping only the isomorphism classes,

$$\underline{M}:\Sch^\op \rightarrow \Set,\qquad \underline{M}(T)=\obj \mathcal{M}(T)/\cong$$

is called the *coarse moduli functor* or the *set-valued moduli functor* of $\mathcal{M}$.
:::

The essential content of a moduli functor lies in what geometric objects a $T$-family consists of. For example, when classifying curves of genus $g$, a $T$-family should be a smooth projective morphism $X \rightarrow T$ whose geometric fibers are all curves of genus $g$. When classifying vector bundles on a fixed variety $X$, it should be a vector bundle of rank $r$ on $X\times T$. In both cases, pullback along a morphism $f: T' \rightarrow T$ is given by the fiber product, and the compatibility condition of the pseudofunctor comes from the universal property of this fiber product, that is, from the data of canonical isomorphisms. For this reason, $\mathcal{M}$ is a pseudofunctor rather than a functor, and since $\mathcal{M}(T)$ consists of $T$-families as above, one generally works with it in the language of CFGs. ([§Stacks, ⁋Theorem 8](/en/math/stacks/fibered_categories_and_stacks#thm8){: data-lid="keow5" })

These two structures are unified by the notion of a *universal family*. Recall that for a contravariant functor $F:\Sch^\op \rightarrow \Set$ and a scheme $M$, the bijection from the set of all natural transformations $\Hom_\Sch(-, M)\rightarrow F$ to the set $F(M)$ is given explicitly by

$$\alpha\mapsto \alpha_M(\id_M)$$

([\[Category Theory\] §Representable Functors, ⁋Theorem 4](/en/math/category_theory/representable_functors#thm4){: data-lid="ycuek" }) That is, a natural transformation $\alpha$ is completely determined by its single value $\alpha_M(\id_M)$ at the identity morphism. When $\alpha$ is a natural isomorphism, we called the resulting element a *universal element*. ([\[Category Theory\] §Representable Functors, ⁋Definition 5](/en/math/category_theory/representable_functors#def5){: data-lid="h5gek" })

The Yoneda lemma itself concerns $\Set$-valued functors, but it extends to the $\Grpd$-valued setting. As in [§Stacks, ⁋Example 9](/en/math/stacks/fibered_categories_and_stacks#ex9){: data-lid="qjh60" }, view each scheme $T$ as the CFG given by the slice category. The groupoid of morphisms from $T$ to $\mathcal{M}$ and the 2-morphisms between them is then equivalent to the fiber groupoid $\mathcal{M}(T)$, and just as above, the equivalence sends $f:T\rightarrow\mathcal{M}$ to $f(\id_T)$. Therefore $f$ is determined up to isomorphism by the $T$-family $X=f(\id_T)$, and a 2-morphism between two such morphisms is likewise determined by its component at $\id_T$, that is, by an isomorphism between the two $T$-families. Conversely, $X\in\mathcal{M}(T)$ determines a morphism $f_X:T\rightarrow\mathcal{M}$ sending each $u:T'\rightarrow T$ to $u^\ast X$.

We can therefore regard $\id_\mathcal{M}:\mathcal{M}\rightarrow\mathcal{M}$ as the universal family over $\mathcal{M}$. Pulling it back along the morphism $f_X:T\rightarrow\mathcal{M}$ corresponding to a $T$-family $X$ amounts to taking $\id_\mathcal{M}\circ f_X=f_X$, which under the equivalence above is again $X$. That is, *every* family defined by the moduli functor $\mathcal{M}$ is a pullback of the single universal family $\id_\mathcal{M}$. This is a direct generalization of [\[Algebraic Topology\] §Classifying Spaces, ⁋Theorem 8](/en/math/algebraic_topology/classifying_spaces#thm8){: data-lid="cmiry" }.

## Fine Moduli Spaces

The only data a scheme $M$ carries over $\Sch$ is its functor of points $\Hom_\Sch(-, M)$, which is set-valued. If we wish to realize a moduli functor as a scheme, we should therefore consider not $\mathcal{M}$ itself but the coarse moduli functor $\underline{M}$. We took $\mathcal{M}$ to be $\Grpd$-valued in order to remember the automorphisms of each family, so if the classification problem asks only about isomorphism classes, nothing is lost by this weakening. What remains is to determine whether the resulting $\underline{M}$ coincides with the functor of points of some scheme, and whether it has the properties we expect.

::: Definition 2
When the coarse moduli functor $\underline{M}:\Sch^\op \rightarrow \Set$ of a moduli functor $\mathcal{M}$ is *representable* by a scheme $M$, that is, when there exists a natural isomorphism

$$\underline{M}\cong \Hom_{\Sch}(-, M)$$

we call $M$ a *fine moduli space* of $\mathcal{M}$. In this case, the element

$$\mathcal{U}\in \underline{M}(M)$$

corresponding to the identity morphism $\id_M\in \Hom_\Sch(M, M)$ under this natural isomorphism is called the *universal family*.
:::

The universal family is obtained by applying the Yoneda lemma to the $\Set$-valued functor $\underline{M}$. For any scheme $T$ and any $T$-family $X\in \underline{M}(T)$, let $f_X: T \rightarrow M$ be the morphism corresponding to $X$ under the component $\underline{M}(T)\cong \Hom_\Sch(T, M)$ of the natural isomorphism. By the naturality in the Yoneda lemma, $f_X$ is the unique morphism satisfying

$$X\cong f_X^\ast \mathcal{U}$$

and it is called the *classifying morphism* of $X$.

This information is not essentially new. If we regard the scheme $M$ as a representable CFG, then by the 2-Yoneda lemma discussed in the previous section, choosing a morphism $s:M\rightarrow\mathcal{M}$ is the same as choosing an $M$-family. Hence, once we choose a representative in $\mathcal{M}(M)$ of the universal family $\mathcal{U}\in\underline{M}(M)$ of the fine moduli space, the corresponding morphism $s:M\rightarrow\mathcal{M}$ is determined up to 2-isomorphism. Conversely, pulling back the tautological universal family $\id_\mathcal{M}$ over $\mathcal{M}$ along $s$ gives $\id_\mathcal{M}\circ s=s$, and the $M$-family corresponding to this morphism under the 2-Yoneda lemma is precisely $\mathcal{U}$.

This viewpoint also clarifies the relation between the moduli functor $\mathcal{M}$ and the scheme $M$ representing it. On the $\mathcal{M}$ side, a morphism $g:T\rightarrow\mathcal{M}$ determines a $T$-family $X=g(\id_T)$ that remembers automorphisms as well. If we keep only the isomorphism class $[X]\in\underline{M}(T)$, then, since the scheme $M$ represents $\underline{M}$, it also determines a unique morphism $f_X:T\rightarrow M$ on the $M$ side. Now

$$(s\circ f_X)(\id_T)=f_X^\ast s(\id_M)=f_X^\ast\mathcal{U}\cong X=g(\id_T)$$

so $g\simeq s\circ f_X$, again by the 2-Yoneda lemma. In other words, every morphism from a scheme to $\mathcal{M}$ factors through $M$ via $s$ up to $2$-isomorphism. Conversely, any $h:T\rightarrow M$ with $g\simeq s\circ h$ satisfies $X\cong h^\ast\mathcal{U}$, so $h=f_X$. Thus what looked like the universal property of $M$ is in fact the universal property of $\mathcal{M}$ together with the factorization $g\simeq s\circ f_X$. This factorization is unique up to $2$-isomorphism, but the $2$-isomorphism itself need not be unique when $X$ has nontrivial automorphisms.

::: Example 3 (Grassmannian)
In [\[Schemes\] §Functor of Points, ⁋Example 6](/en/math/scheme_theory/functor_of_points#ex6){: data-lid="wh0pe" }, for integers $0<k<n$ we defined the contravariant functor $F_{k,n}:\Sch^\op\rightarrow\Set$ by

$$F_{k,n}(T)=\{\mathcal{O}_T^{\oplus n}\twoheadrightarrow\mathcal{Q}\mid\mathcal{Q}\text{ is locally free of rank }k\}/{\cong}$$

and saw that it is naturally isomorphic to the functor of points $\Gr(k,n)$ of the Grassmannian. We now interpret this in the language of moduli spaces.

If we write the tautological quotient over the Grassmannian as

$$q^{\mathrm{univ}}:\mathcal{O}_{\Gr(k,n)}^{\oplus n}\twoheadrightarrow\mathcal{Q}^{\mathrm{univ}}$$

then the natural isomorphism by which $\Gr(k,n)$ represents $F_{k,n}$ is given explicitly by

$$\Phi_T:\Hom_\Sch(T,\Gr(k,n))\rightarrow F_{k,n}(T),\qquad f\mapsto [f^\ast q^{\mathrm{univ}}]$$

In [Definition 2](#def2){: data-lid="anq7u" }, the universal family is the element corresponding to $\id_{\Gr(k,n)}$ under this natural isomorphism, so

$$\mathcal{U}=\Phi_{\Gr(k,n)}(\id_{\Gr(k,n)})=[\id_{\Gr(k,n)}^\ast q^{\mathrm{univ}}]=[q^{\mathrm{univ}}]$$

Hence the universal family of $\Gr(k,n)$ is precisely the universal quotient $q^{\mathrm{univ}}$. Moreover, a quotient $q:\mathcal{O}_T^{\oplus n}\twoheadrightarrow\mathcal{Q}$ over $T$ determines a unique classifying morphism $f_q:T\rightarrow\Gr(k,n)$, and $q$ is obtained by pulling back $q^{\mathrm{univ}}$ along $f_q$.

Let us extract from the universal family the object represented by a point of this parametrizing scheme. For a geometric point $x:\Spec\mathbb{K}\rightarrow\Gr(k,n)$, pulling back the universal quotient along $x$ gives

$$\mathbb{K}^n\twoheadrightarrow Q_x:=x^\ast\mathcal{Q}^{\mathrm{univ}}$$

Here $Q_x$ is the geometric fiber of $\mathcal{Q}^{\mathrm{univ}}$ at $x$, and the quotient map $\mathbb{K}^n\twoheadrightarrow Q_x$ is the moduli object corresponding to $x$. Since this quotient is uniquely determined by its kernel $S_x\subseteq\mathbb{K}^n$ and $\dim S_x=n-k$, the $\mathbb{K}$-points of $\Gr(k,n)$ parametrize the $(n-k)$-dimensional subspaces of $\mathbb{K}^n$.
:::

A general moduli problem, however, need not have a fine moduli space, and classifying vector bundles on a scheme is exactly such an example. By contrast, the functor $F_{k,n}$ of [Example 3](#ex3){: data-lid="d5y41" } classifies a rank $k$ vector bundle $\mathcal{Q}$ together with a quotient map $q:\mathcal{O}_T^{\oplus n}\twoheadrightarrow\mathcal{Q}$, and it is representable by the Grassmannian $\Gr(k,n)$. In other words, a fine moduli space appeared once we included the quotient map as additional data on the vector bundle. This difference stems from the constraint that the quotient map imposes on automorphisms.

Thinking in terms of families makes it intuitively clear why automorphisms cause trouble. Using an automorphism of a moduli object, one can build a family that is locally constant but not constant over the whole base. If a fine moduli space existed, the classifying morphisms of this family and the constant family would agree locally and hence globally, yet pulling back a single universal family along the same morphism cannot yield two non-isomorphic families.

The essential reason why the moduli problem of vector bundles has no fine moduli space is that a vector bundle $\mathcal{Q}$ can have nontrivial automorphisms. If we include the quotient map $q$ as additional data, however, an automorphism $\theta:\mathcal{Q}\rightarrow\mathcal{Q}$ of the whole datum must preserve $q$, that is, $\theta\circ q=q$. Since $q$ is surjective, this forces $\theta=\id_\mathcal{Q}$. In this way, additional data on the objects being classified gives automorphisms more to preserve and shrinks the automorphism group, and with enough conditions only the identity morphism remains. This effect is called rigidity, and additional data such as the quotient map $q$ of [Example 3](#ex3){: data-lid="285hf" } is called rigidifying data.

The following proposition makes this failure of fine moduli spaces precise.

::: Proposition 4
Let $\mathcal{M}$ be a moduli functor. If there exist a scheme $T$, a surjective étale covering $S\rightarrow T$, a $T$-family $X\in\mathcal{M}(T)$, and a fixed moduli object $E$ such that $X\times_TS\cong E\times S$ but $X\not\cong E\times T$, then $\mathcal{M}$ has no fine moduli space.
:::
::: Proof
Suppose, for contradiction, that a fine moduli space $M$ exists. By [Definition 2](#def2){: data-lid="5tkxe" }, the set-valued moduli functor is the representable functor $\underline{M}\cong \Hom_\Sch(-, M)$. Since a representable functor is a sheaf for the fpqc topology, it is also a sheaf for the étale topology. Among the sheaf conditions, separatedness means that for any covering $S \rightarrow T$ the restriction map

$$\underline{M}(T) \rightarrow \underline{M}(S)$$

is injective.

Now regard the two families $X$ and $E\times T$ of the hypothesis as elements of $\underline{M}(T)$. Since $X\times_T S\cong E\times S\cong (E\times T)\times_T S$, pullback to $S$ sends the two isomorphism classes to the same element of $\underline{M}(S)$. By hypothesis, however, $X$ and $E\times T$ are not isomorphic over $T$, so they are distinct elements of $\underline{M}(T)$. This contradicts the injectivity of the restriction map $\underline{M}(T) \rightarrow \underline{M}(S)$. Hence $\underline{M}$ is not even a separated presheaf, so it is not representable, and no fine moduli space exists.
:::

The isotrivial family of [Proposition 4](#prop4){: data-lid="41h50" } can be constructed by twisting the descent datum of the constant family $E\times S$ by elements of $\Aut(E)$. If this descent datum defines a nontrivial $\Aut(E)$-torsor, the descended family is constant over the covering but not over the base. The existence of automorphisms alone does not guarantee that this happens, however, so the actual obstruction must be checked separately in each moduli problem.

## Elliptic Curves

An elliptic curve over a field $\mathbb{K}$ is a smooth projective genus $1$ curve $(E,0)$ with a specified $\mathbb{K}$-rational point $0$. It is known that every elliptic curve over a field of characteristic $0$ can be given by a short Weierstrass equation

$$E_{a,b}:\y^2=\x^3+a\x+b,\qquad \Delta=-16(4a^3+27b^2)\neq 0$$

In this form, there is a (pointed) isomorphism between two short Weierstrass curves $E_{a,b}$ and $E_{a',b'}$ if and only if

$$(a',b')=(\lambda^4a,\lambda^6b)$$

for some $\lambda\in\mathbb{K}^\times$. The isomorphism is then given by the coordinate change $(\x,\y)\mapsto(\lambda^2\x,\lambda^3\y)$, and the quantity invariant under this coordinate change,

$$j(E_{a,b})=1728\frac{4a^3}{4a^3+27b^2}$$

is called the $j$-invariant. Over an algebraically closed field, two elliptic curves are isomorphic if and only if their $j$-invariants are equal.

{% interactive Math/Stacks/Moduli_Spaces-1 width="36em" alt="An orbit in the coefficient plane and the elliptic curves on it" %}

Pointed automorphisms can be computed directly from this coordinate change. The $\lambda$ corresponding to an automorphism of $E_{a,b}$ satisfies $\lambda^4a=a$ and $\lambda^6b=b$. Therefore $\lambda^2=1$ if $a,b\neq0$, $\lambda^6=1$ if $a=0$, and $\lambda^4=1$ if $b=0$. Over an algebraically closed field of characteristic $0$, these correspond to the cases $j(E)\neq0,1728$, $j(E)=0$, and $j(E)=1728$, respectively, so

$$\Aut(E,0)\cong\begin{cases}\mu_6 & j(E)=0,\\ \mu_4 & j(E)=1728,\\ \mu_2 & j(E)\neq 0,1728\end{cases}$$

In particular, $\mu_2=\{\pm1\}$ remains for every elliptic curve. Writing $\iota_E$ for its nontrivial automorphism, we have

$$\iota_E:(\x,\y)\mapsto(\x,-\y)$$

::: Example 5 (Elliptic curves)
Over an algebraically closed field $\mathbb{K}$ of characteristic $0$, fix an elliptic curve $E=E_{a,b}$ satisfying

$$ab(4a^3+27b^2)\neq0$$

Then in particular $\Delta\neq 0$, and since $a,b\neq 0$ we have $j(E)\neq0,1728$, so $\Aut(E,0)=\mu_2=\{1,\iota_E\}$.

In the moduli problem, we consider families of elliptic curves satisfying these conditions. Here a family of elliptic curves over a scheme $T$ is a pair consisting of a smooth proper morphism $\pi:\mathcal{E}\rightarrow T$ all of whose geometric fibers are smooth projective genus $1$ curves, and a section $0:T\rightarrow\mathcal{E}$.

The purpose of this example is to work out [Proposition 4](#prop4){: data-lid="dlwn9" } in a concrete case. By this proposition, to show that the moduli problem of elliptic curves has no fine moduli space, it suffices to use the nontrivial automorphism $\iota_E$ to construct a family that is locally trivial but not constant. To this end, set $T=\Spec\mathbb{K}(t)$ and consider the extension $\mathbb{K}(t)\subseteq\mathbb{K}(t)[\sqrt{t}]$. Over this extension, the coordinate change for $c=\sqrt{t}$ gives an isomorphism between $E_{a,b}$ and $E_{c^4a,c^6b}=E_{t^2a,t^3b}$, so we define a curve over $T$ by

$$X:\y^2=\x^3+t^2a\x+t^3b$$

The discriminant $\Delta_X=t^6\Delta_E$ is nonzero, so $X$ is an elliptic curve. Over the étale double covering $S=\Spec(\mathbb{K}(t)[\sqrt{t}])\rightarrow T$, the coordinate change $(\x,\y)\mapsto(t\x,t\sqrt{t}\y)$ gives $X\times_TS\cong E\times_{\mathbb{K}}S$. Since the two choices of $\sqrt{t}$ in this isomorphism differ by $\iota_E$, $X$ is the *quadratic twist* obtained from $\iota_E$.

For such an isomorphism to exist over $T$, however, some $c\in\mathbb{K}(t)^\times$ would have to satisfy $c^4=t^2$ and $c^6=t^3$. This would imply $c^2=t$, but $t$ is not a square in $\mathbb{K}(t)$. Thus $X$ is constant over $S$ but not over $T$.

Therefore, by [Proposition 4](#prop4){: data-lid="nfvqs" }, the moduli functor of elliptic curves does not have a fine moduli space. Moreover, the powers of $t$ in the coefficients contribute a factor of $t^6$ to both the numerator and the denominator of the $j$-invariant and cancel, so $j(X)=j(E)$. It follows that no universal family can exist over the affine line $\mathbb{A}^1_j$ either, where geometric isomorphism classes are represented by the value of $j$.
:::

For the Grassmannian, the quotient map eliminated automorphisms, but for elliptic curves $\iota_E$ remains even after fixing the section and produces a nontrivial twist. This difference leads to two approaches: passing to a geometric object that remembers automorphisms, and finding an approximation that discards automorphisms and retains only isomorphism classes.

## Moduli Stacks and Coarse Moduli Spaces

The simplest solution to this problem is one we already have.

::: Definition 6
When a moduli functor $\mathcal{M}$ is an algebraic stack, it is called a *moduli stack*. ([§Algebraic Stacks, ⁋Definition 6](/en/math/stacks/algebraic_stacks#def6){: data-lid="wroxh" })
:::

That is, we use the original moduli problem $\mathcal{M}$ as it is, without weakening it any further, and impose only the minimal condition for it to behave geometrically, namely that it be an algebraic stack. A moduli stack $\mathcal{M}$ is a Deligne–Mumford stack if and only if the diagonal $\Delta:\mathcal{M}\rightarrow\mathcal{M}\times\mathcal{M}$ is unramified, which in turn is equivalent to the stabilizer of every geometric point being unramified. ([§Algebraic Stacks, ⁋Definition 6](/en/math/stacks/algebraic_stacks#def6){: data-lid="pa9p6" })

The other approach is to keep working with the coarse moduli functor, but to give up the universal family and look only at a base space that records isomorphism classes.

::: Definition 7
Let $\underline{M}:\Sch^\op \rightarrow \Set$ be the coarse moduli functor of a moduli functor $\mathcal{M}$. A pair consisting of an algebraic space $M$ and a natural transformation $\Phi:\underline{M} \rightarrow M$ is called a *coarse moduli space* if it satisfies the following two conditions.

1. (Universality) For any algebraic space $N$ and any natural transformation $\Psi:\underline{M} \rightarrow N$, there exists a unique morphism $\pi:M\rightarrow N$ such that $\Psi=\pi\circ \Phi$.

2. (Bijection on geometric points) For any algebraically closed field $\mathbb{K}$, the component $\Phi(\Spec\mathbb{K}):\underline{M}(\Spec\mathbb{K})\rightarrow M(\mathbb{K})$ of $\Phi$ is bijective.
:::

Universality says that every natural transformation from $\underline{M}$ to an algebraic space factors uniquely through $M$, a condition we already discussed at length right after [Definition 2](#def2){: data-lid="9rvj4" }. The second condition is new and guarantees that the geometric points of $M$ correspond exactly to the geometric isomorphism classes of the objects being classified. We used a similar idea in [Example 3](#ex3){: data-lid="b3z9z" }, where a fine moduli space was available, to extract the object lying over a geometric point of the family. The difference is that, in the absence of a universal family, we can no longer see functorially which geometric object such a point represents.

With the requirements weakened in this way, the standard result guaranteeing the existence of a coarse moduli space is the Keel–Mori theorem.

::: Theorem 8 (Keel–Mori)
Let $\mathcal{M}$ be an algebraic stack locally of finite type over a Noetherian base $S$. If the inertia morphism

$$I_\mathcal{M}=\mathcal{M}\times_{\mathcal{M}\times_S\mathcal{M}}\mathcal{M}\rightarrow\mathcal{M}$$

is finite, then a coarse moduli space $\pi:\mathcal{M}\rightarrow M$ exists. Here $M$ is an algebraic space locally of finite type over $S$, and $\pi$ induces a bijection between geometric isomorphism classes and the geometric points of $M$. In particular, a separated Deligne–Mumford stack of finite type has a coarse moduli space.
:::

The geometric fiber of the inertia stack $I_\mathcal{M}$ is the stabilizer group scheme of the corresponding point. Hence [Theorem 8](#thm8){: data-lid="gl6rz" } cannot be applied to $\bB\mathbb{G}_m$ from [§Algebraic Stacks, ⁋Example 11](/en/math/stacks/algebraic_stacks#ex11){: data-lid="i9x0p" } or to $[\mathbb{A}^1/\mathbb{G}_m]$ from [§Algebraic Stacks, ⁋Example 12](/en/math/stacks/algebraic_stacks#ex12){: data-lid="54fkr" }, which have positive-dimensional stabilizers. In such cases the theorem says nothing about whether a coarse moduli space exists.

::: Example 9 (Coarse moduli space of elliptic curves)
Over an algebraically closed field $\mathbb{K}$ of characteristic $0$, let

$$U=\Spec\mathbb{K}[a,b,\Delta^{-1}]$$

be the parameter scheme of Weierstrass coefficients with $\Delta\neq0$. If we view coordinate changes of elliptic curves as the $\mathbb{G}_m$-action $\lambda\cdot(a,b)=(\lambda^4a,\lambda^6b)$, the moduli stack of elliptic curves is the quotient stack

$$\mathcal{M}_{1,1}\cong[U/\mathbb{G}_m]$$

([§Algebraic Stacks, ⁋Definition 7](/en/math/stacks/algebraic_stacks#def7){: data-lid="dx2qe" }) The stabilizer of each point is the group $\Aut(E,0)$ computed earlier. These stabilizers are finite étale in characteristic $0$, so $\mathcal{M}_{1,1}$ is a Deligne–Mumford stack, and since the inertia is finite, [Theorem 8](#thm8){: data-lid="u9kqu" } applies. ([§Algebraic Stacks, ⁋Theorem 10](/en/math/stacks/algebraic_stacks#thm10){: data-lid="i27ki" })

Under this action, $a$ and $b$ have weights $4$ and $6$, respectively, and $\Delta$ has weight $12$. Hence the invariant ring is

$$\mathbb{K}[a,b,\Delta^{-1}]^{\mathbb{G}_m}=\mathbb{K}[j]$$

By this computation, the coarse moduli morphism guaranteed by [Theorem 8](#thm8){: data-lid="7bb6w" } is the natural transformation

$$\Phi:\underline{M}_{1,1}\rightarrow\mathbb{A}^1_j,\qquad(E,0)\mapsto j(E)$$

given by the $j$-invariant. Over an algebraically closed field, the $j$-invariant completely determines the isomorphism class of an elliptic curve, so $\Phi$ is bijective on geometric points. Therefore $(\mathbb{A}^1_j,\Phi)$ is the coarse moduli space of $\mathcal{M}_{1,1}$.

However, no universal family exists over $\mathbb{A}^1_j$. The nontrivial quadratic twist of [Example 5](#ex5){: data-lid="jqsgi" } has constant $j$-invariant, so it determines the same constant morphism to $\mathbb{A}^1_j$ as the constant family, yet the two families are not isomorphic over the base. The classifying morphism to $\mathcal{M}_{1,1}$, by contrast, does distinguish the twist. Moreover, over $j=0$ and $j=1728$, $\mathcal{M}_{1,1}$ remembers the stabilizers $\mu_6$ and $\mu_4$, respectively, while $\mathbb{A}^1_j$ sees only ordinary points. This example shows that a moduli stack and its coarse moduli space carry the same geometric isomorphism classes but preserve different information.
:::

Since an elliptic curve is a smooth projective curve of genus $1$ with one marked point, $\mathcal{M}_{1,1}$ is the case $(g,n)=(1,1)$ of the moduli stack $\mathcal{M}_{g,n}$ of pointed curves. Varying the genus and the number of marked points leads to the moduli of general curves. The questions for the next step are how to preserve automorphisms in a stack, when a coarse moduli space can be obtained, and how to compactify by adding stable curves.

---

**References**

**[FGA]** B. Fantechi, L. Göttsche, L. Illusie, S. L. Kleiman, N. Nitsure, A. Vistoli, *Fundamental algebraic geometry: Grothendieck's FGA explained*, American Mathematical Society, 2005.  
**[Stacks]** The Stacks Project Authors, *The Stacks Project*, https://stacks.math.columbia.edu.
