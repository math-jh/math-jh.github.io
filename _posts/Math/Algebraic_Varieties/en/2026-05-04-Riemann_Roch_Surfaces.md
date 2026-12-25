---
title: "The Riemann–Roch Theorem for Surfaces"
description: "In the course of generalizing the Riemann–Roch theorem from curves to surfaces, we define intersection numbers, prove the Hodge index theorem, and examine the geometric meaning of the intersection form."
excerpt: "Intersection numbers on surfaces, a proof of the Hodge index theorem, and the genus formula"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/riemann_roch_surfaces
sidebar: 
    nav: "algebraic_varieties-en"

date: 2026-05-04
weight: 17
translated_at: 2026-08-19T01:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-28T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post we studied the Riemann–Roch theorem for curves. In essence, the Riemann–Roch theorem computes the Euler characteristic in terms of other numerical quantities. It generalizes to arbitrary cases, but in this post we treat only surfaces.

Let us look again at the Riemann–Roch formula for a curve $C$ ([§The Riemann–Roch Theorem for Curves, ⁋Proposition 3](/en/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="surlk" })

$$\ell(D) - \ell(K_C - D) = \deg D + 1 - g$$

The left-hand side is essentially the Euler characteristic of $\mathcal{O}_C(D)$, and [§The Riemann–Roch Theorem for Curves, ⁋Lemma 2](/en/math/algebraic_varieties/riemann_roch_theorem#lem2){: data-lid="f4nkc" } guarantees that it has only two terms. When we pass to surfaces, the dimension of the base space goes up by one, so an additional term appears on the left, and the right-hand side must acquire additional terms accordingly.

Intuitively, the term $\deg D$ on the right-hand side can be thought of as linear, whereas on surfaces we also have to consider *quadratic terms* such as $D\cdot D$ and $D\cdot K_S$. These quantities record how much two divisors on a surface intersect. They arise because divisors on a curve are points, which generally do not meet inside the curve, whereas divisors on a surface are curves, which generally meet at finitely many points inside the surface.

In this post, we define the intersection number and discuss its basic properties, derive the Riemann–Roch formula rigorously, and then use it to prove the Hodge index theorem.

## Intersection Number

Our starting point is a definition in terms of the Euler characteristic, which may look somewhat abstract. Its advantage is that invariance under linear equivalence is immediate, and right after the definition we will verify that it does count intersection points.

::: Definition 1
The *intersection number* $C \cdot D$ of two divisors $C, D$ on a smooth projective surface $S$ is defined by

$$C \cdot D = \rchi(\mathcal{O}_S(C + D)) - \rchi(\mathcal{O}_S(C)) - \rchi(\mathcal{O}_S(D)) + \rchi(\mathcal{O}_S)$$
:::

To see its geometric meaning, suppose that $C$ and $D$ are effective divisors defined by global sections $s \in H^0(\mathcal{O}(C))$ and $t \in H^0(\mathcal{O}(D))$, respectively. Then their common zero locus is $C \cap D$, and there is an exact sequence

$$0 \rightarrow \mathcal{O} \xrightarrow{(t,-s)} \mathcal{O}(D) \oplus \mathcal{O}(C) \xrightarrow{(s,t)} \mathcal{O}(C+D) \rightarrow \mathcal{O}_{C \cap D} \rightarrow 0$$

where the first arrow is $h \mapsto (ht, -hs)$, the second is $(f, g) \mapsto fs + gt$, and the last is the natural restriction of $\mathcal{O}(C+D)$ to $C \cap D$. By additivity of the Euler characteristic,

$$C \cdot D = \rchi(\mathcal{O}_{C \cap D})$$

Since $C\cap D$ is the intersection of two curves, it consists of points, so the Euler characteristic on the right-hand side counts precisely the points of $C\cap D$. A somewhat subtle point is that for this to be well-defined, $C$ and $D$ must be in general position. To make this precise, we say that two curves $C,D$ *intersect transversally* at a point $p$ if

$$T_pC\oplus T_pD = T_pS$$

Here $T_pC$ and $T_pD$ are viewed as subspaces of $T_pS$, so the condition refers to an internal direct sum in $T_pS$, that is, $T_pC + T_pD = T_pS$ and $T_pC\cap T_pD = 0$. For instance, in $\mathbb{A}^2$, the line $\x=0$ does not intersect itself transversally, and $\y=\x^3$ does not intersect $\y=0$ transversally. On the other hand, $\y=\x$ and $\y=-\x$ meet transversally. These examples also provide some intuition for intersection multiplicity. The intersection multiplicity of $\y=\x$ and $\y=-\x$ (at the origin) is $1$, whereas that of $\y=\x^3$ and $\y=0$ is $3$. In the general case, where $C$ and $D$ may fail to meet transversally, we have

$$\rchi(\mathcal{O}_{C \cap D}) = \sum_{p \in C \cap D} (C \cdot D)_p$$

where $(C \cdot D)_p$ is the local intersection multiplicity at $p$. In this formula we assume that $C,D$ have no common component, so that $C\cap D$ is a finite set of points and not a curve (as it would be if $C=D$, for instance).

::: Proposition 2
For divisors on a smooth projective surface $S$, the following hold. 

1. *Symmetry.* $C \cdot D = D \cdot C$.
2. *Bilinearity.* $(aC_1 + bC_2) \cdot D = a(C_1 \cdot D) + b(C_2 \cdot D)$. 
3. *Linear invariance.* If $C \sim C'$ are linearly equivalent, then $C \cdot D = C' \cdot D$.
:::

Symmetry is immediate, since the formula in [Definition 1](#def1){: data-lid="uknj0" } is symmetric in $C$ and $D$. Linear invariance also follows directly, because if $C\sim C'$, then $\mathcal{O}_S(C)\cong\mathcal{O}_S(C')$ and $\mathcal{O}_S(C+D)\cong\mathcal{O}_S(C'+D)$, so the four terms in the definition agree one by one. Surprisingly, the least trivial property is bilinearity, which is usually explained by Snapper's theorem. Snapper's theorem states that for any coherent sheaf $\mathcal{F}$ and line bundles $L_1, \ldots, L_k$ on a projective variety, the Euler characteristic 

$$\rchi(\mathcal{F} \otimes L_1^{\otimes n_1} \otimes \cdots \otimes L_k^{\otimes n_k})$$

is a polynomial in $n_1, \ldots, n_k$. In particular, the term $\rchi(\mathcal{O}_S(aC_1 + bC_2 + D))$ in the definition of the intersection number is a polynomial in $a, b$, and comparing its quadratic coefficients yields bilinearity.

## Riemann–Roch Theorem for Surfaces

We now have all the language needed to extend the Riemann–Roch theorem to surfaces. Before doing so, we need to see how to read the intersection number as the degree of a line bundle on a curve. For a smooth irreducible curve $D$ on $S$ and any divisor $C$, we have

$$\deg(\mathcal{O}_S(C)\vert_D) = C \cdot D$$

To see this, note that $D$ is an effective divisor, so multiplication by the section of $\mathcal{O}_S(D)$ defining $D$ gives a short exact sequence

$$0 \rightarrow \mathcal{O}_S(C) \rightarrow \mathcal{O}_S(C+D) \rightarrow \mathcal{O}_S(C+D)\vert_D \rightarrow 0$$

By additivity of the Euler characteristic, $\rchi(\mathcal{O}_S(C+D)\vert_D) = \rchi(\mathcal{O}_S(C+D)) - \rchi(\mathcal{O}_S(C))$. If we subtract from this the same equality for $C=0$, the right-hand side becomes exactly $C \cdot D$ by [Definition 1](#def1){: data-lid="rsree" }. By [§The Riemann–Roch Theorem for Curves, ⁋Proposition 3](/en/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="qzitc" } applied to the line bundles on $D$, the left-hand side becomes

$$\big(\deg(\mathcal{O}_S(C+D)\vert_D) + 1 - g(D)\big) - \big(\deg(\mathcal{O}_S(D)\vert_D) + 1 - g(D)\big) = \deg(\mathcal{O}_S(C)\vert_D)$$

and the desired equality follows. What we need now is the following lemma. 

::: Lemma 3 (Genus formula)
For a smooth irreducible curve $D$ on a smooth projective surface $S$,

$$2g(D) - 2 = D^2 + D \cdot K_S$$

:::

::: Proof
By the adjunction formula in [§Canonical Line Bundle, ⁋Proposition 9](/en/math/algebraic_varieties/canonical_bundle#prop9){: data-lid="s254n" },

$$\omega_D \cong (\omega_S \otimes \mathcal{O}_S(D))\vert_D$$

Taking degrees on both sides, we get

$$\deg(\omega_D) = \deg(\omega_S\vert_D) + \deg(\mathcal{O}_D(D))$$

We have already derived $\deg(\omega_D)=2g-2$ from [§The Riemann–Roch Theorem for Curves, ⁋Proposition 3](/en/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="i83nq" }, so it remains only to interpret the two terms on the right-hand side as intersection numbers. The divisor corresponding to $\omega_S$ is the canonical divisor $K_S$, so $\omega_S\vert_D = \mathcal{O}_S(K_S)\vert_D$, and setting $C=K_S$ in the equality established above gives $\deg(\omega_S\vert_D) = K_S \cdot D$. Similarly, $\mathcal{O}_D(D) = \mathcal{O}_S(D)\vert_D$, so setting $C=D$ in the same equality gives $\deg(\mathcal{O}_D(D)) = D^2$. The latter is also the degree of the normal bundle $\mathcal{N}_{D/S}$ of $D$, and geometrically it measures how much $D$ meets itself inside $S$. Combining these, we obtain

$$2g(D) - 2 = D \cdot K_S + D^2$$

:::

The Riemann–Roch theorem for surfaces is then as follows.

::: Proposition 4 (Riemann–Roch for surfaces)
For a divisor $D$ on a smooth projective surface $S$,

$$\rchi(\mathcal{O}_S(D)) = \frac{1}{2} D \cdot (D - K_S) + \rchi(\mathcal{O}_S)$$

:::

::: Proof
First consider the case where $D$ is a smooth irreducible effective divisor. Applying additivity of the Euler characteristic to the short exact sequence

$$0 \rightarrow \mathcal{O}_S \rightarrow \mathcal{O}_S(D) \rightarrow \mathcal{O}_D(D) \rightarrow 0$$

we get

$$\rchi(\mathcal{O}_S(D)) = \rchi(\mathcal{O}_S) + \rchi(\mathcal{O}_D(D))$$

Since $\mathcal{O}_D(D)$ is a line bundle on $D$, [§The Riemann–Roch Theorem for Curves, ⁋Proposition 3](/en/math/algebraic_varieties/riemann_roch_theorem#prop3){: data-lid="w854z" } gives

$$\rchi(\mathcal{O}_D(D)) = D^2 + 1 - g(D)$$

By [Lemma 3](#lem3){: data-lid="ctg6o" },

$$g(D) = \frac{1}{2}(D^2 + D \cdot K_S) + 1$$

and substituting this yields

$$\rchi(\mathcal{O}_D(D)) = D^2 + 1 - \frac{1}{2}(D^2 + D \cdot K_S) - 1 = \frac{1}{2}D \cdot (D - K_S)$$

Therefore

$$\rchi(\mathcal{O}_S(D)) = \rchi(\mathcal{O}_S) + \frac{1}{2}D \cdot (D - K_S)$$

We now generalize this to an arbitrary divisor $D$. Fix an ample divisor $H$ on $S$. By [§Cohomology of Projective Space, ⁋Proposition 7](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="gmqk8" }, for sufficiently large $n$ we have

$$H^1(S, \mathcal{O}_S(D + nH)) = H^2(S, \mathcal{O}_S(D + nH)) = 0$$

and therefore

$$\rchi(\mathcal{O}_S(D + nH)) = h^0(\mathcal{O}_S(D + nH))$$

Increasing $n$ further, we may also assume that $D+nH$ is very ample by [§Cohomology of Projective Space, ⁋Proposition 13](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop13){: data-lid="z9uos" }, so that the linear system $\lvert D+nH\rvert$ is nonempty. By [§Linear Systems, ⁋Corollary 12](/en/math/algebraic_varieties/linear_systems#cor12){: data-lid="m1tx5" }, a general member $D'$ of this linear system is a smooth irreducible curve. Since $D' \sim D+nH$, we have $\mathcal{O}_S(D')\cong\mathcal{O}_S(D+nH)$, so the two divisors have the same Euler characteristic, and by the linear invariance in [Proposition 2](#prop2){: data-lid="g2c1u" } they also have the same intersection numbers. Applying the preceding argument to $D'$, we see that the desired equality holds for $D+nH$ as well. Hence the two functions $f(n) = \rchi(\mathcal{O}(D+nH))$ and $g(n) = \frac{1}{2}(D+nH)\cdot(D+nH-K_S) + \rchi(\mathcal{O}_S)$ of $n$ agree for all sufficiently large $n$. By Snapper's theorem, mentioned above, $\rchi(\mathcal{O}_S(D+nH))$ is a polynomial in $n$, and two polynomials that agree at infinitely many points are equal, so $f$ and $g$ are in fact the same polynomial. That is, $f(n) = g(n)$ for all $n$, and setting $n = 0$ gives

$$\rchi(\mathcal{O}(D)) = \frac{1}{2}D\cdot(D-K_S) + \rchi(\mathcal{O}_S)$$

:::

As in the case of curves, if $D$ is sufficiently *positive*, then $h^1$ and $h^2$ vanish, so that $\rchi(\mathcal{O}_S(D)) = h^0(S, \mathcal{O}_S(D))$. This is closely related to the notion of ampleness defined in [§Linear Systems, ⁋Definition 10](/en/math/algebraic_varieties/linear_systems#def10){: data-lid="19vsc" }.

::: Example 5 ($\mathbb{P}^2$)
Let $H$ be the hyperplane class on $\mathbb{P}^2$. We know that

$$K_{\mathbb{P}^2} = -3H, \qquad \rchi(\mathcal{O}_{\mathbb{P}^2}) = 1$$

([§Canonical Line Bundle, §§Canonical Bundle of $\mathbb{P}^n$](/en/math/algebraic_varieties/canonical_bundle#canonical-bundle-of-mathbbpn){: data-lid="e71wa" }, [§Cohomology of Projective Space, ⁋Corollary 3](/en/math/algebraic_varieties/cohomology_of_projective_spaces#cor3){: data-lid="xg5w6" }). Two general lines in $\mathbb{P}^2$ meet at one point, so the self-intersection number of $H$ is 1, and therefore for any divisor $D = dH$,

$$\rchi(\mathcal{O}_{\mathbb{P}^2}(d)) = \frac{1}{2}dH \cdot (dH + 3H) + 1 = \frac{1}{2}d(d+3) + 1$$

This indeed agrees with [§Cohomology of Projective Space, ⁋Corollary 3](/en/math/algebraic_varieties/cohomology_of_projective_spaces#cor3){: data-lid="37hxy" }. In particular, for $d \ge 0$ we know that $h^0 = \binom{d+2}{2}$ and $h^1 = h^2 = 0$, which is a direct example of the vanishing of $h^1, h^2$ mentioned above. 
:::

::: Example 6 (Blow-up of $\mathbb{P}^2$)
Next, consider the blow-up $\pi: \widetilde{\mathbb{P}}^2 \rightarrow \mathbb{P}^2$ of $\mathbb{P}^2$ at a point $p$. By [§Canonical Line Bundle, ⁋Proposition 12](/en/math/algebraic_varieties/canonical_bundle#prop12){: data-lid="pzmw0" }, the canonical bundle is given by

$$K_{\widetilde{\mathbb{P}}^2} = \pi^\ast K_{\mathbb{P}^2} + E = -3H + E$$

The hyperplane class $H$ on $\mathbb{P}^2$ can be represented by a line avoiding $p$, so $H \cdot E = 0$. On the other hand, $E \cong \mathbb{P}^1$, and its normal bundle $\mathcal{N}_{E/\widetilde{\mathbb{P}}^2}$ is isomorphic to $\mathcal{O}_{\mathbb{P}^1}(-1)$, so its self-intersection number is $E^2 = \deg(\mathcal{N}_{E/\widetilde{\mathbb{P}}^2}) = -1$. Geometrically, this means that $E$, which collapses to a point, is *folded inward* relative to its surroundings and thus acquires negativity. Therefore, for an arbitrary divisor $D = dH - kE$, we compute

$$\rchi(\mathcal{O}_{\widetilde{\mathbb{P}}^2}(dH - kE)) = \frac{1}{2}(dH - kE) \cdot (dH - kE + 3H - E) + 1 = \frac{1}{2}d(d+3) - \frac{1}{2}k(k+1) + 1$$
:::

For curves, the Riemann–Roch theorem was obtained by applying [§Serre Duality](/en/math/algebraic_varieties/serre_duality){: data-lid="awlcy" } to a formula for the Euler characteristic, turning the $h^1$ term into an $h^0$ term. For surfaces we can likewise apply it to [Proposition 4](#prop4){: data-lid="koib0" } and write $h^2(\mathcal{O}(D)) = h^0(\omega_S(-D))$, so that the Riemann–Roch formula becomes

$$h^0(\mathcal{O}(D)) - h^1(\mathcal{O}(D)) + h^0(\omega_S(-D)) = \rchi(\mathcal{O}_S) + \frac{1}{2}(D^2 - D \cdot K_S)$$

In general, $h^1(\mathcal{O}(D))$ is difficult to compute directly, but if we can assume that it is 0 or sufficiently small, then we can show that at least one of $h^0(\mathcal{O}(D))$ and $h^0(\omega_S(-D))$ is sufficiently large. One powerful tool for this is the Kodaira vanishing theorem.

::: Proposition 7 (Kodaira Vanishing Theorem)
For a smooth projective variety $X$ and an ample line bundle $L$,

$$H^i(X, \omega_X \otimes L) = 0$$

for all $i > 0$.
:::

We leave serious applications of the Kodaira vanishing theorem to the next post. To see why the formula above is useful, let us consider two extreme cases. If $D$ is *sufficiently positive*, that is, if $D \cdot H$ is sufficiently large for an ample divisor $H$, then $K_S - D$ is *negative*, so $h^0(\omega_S(-D)) = 0$ and Riemann–Roch gives a lower bound for $h^0$. Conversely, if $D$ is *sufficiently negative*, then $h^0(\mathcal{O}(D)) = 0$ and we obtain information about $K_S - D$. This *symmetry between positive and negative* is a manifestation of Serre duality.

We have already carried out the Riemann–Roch computation for $\mathbb{P}^2$ in [Example 5](#ex5){: data-lid="2z7ju" }. Here we look at another fundamental example.

::: Example 8 ($\mathbb{P}^1 \times \mathbb{P}^1$)
Consider $\mathbb{P}^1 \times \mathbb{P}^1$. The divisor class group of this surface is $\mathbb{Z} \oplus \mathbb{Z}$, generated by the hyperplane classes $H_1, H_2$ of the two factors, which are obtained by fixing a point in the first and second factor, respectively, and attaching a copy of $\mathbb{P}^1$. Geometrically, $H_1$ is the class of the *horizontal* fibers corresponding to points of the first factor, and $H_2$ is the class of the *vertical* fibers corresponding to points of the second factor. Two horizontal fibers are parallel and do not meet, so $H_1^2 = 0$, and similarly $H_2^2 = 0$. On the other hand, a horizontal fiber and a vertical fiber always meet at one point, so $H_1 \cdot H_2 = 1$.

The canonical divisor is $K = -2H_1 - 2H_2$, which comes from the canonical divisor $-2H$ of $\mathbb{P}^1$. For the Euler characteristic of the structure sheaf, the Künneth formula gives

$$\rchi(\mathcal{O}) = \rchi(\mathcal{O}_{\mathbb{P}^1}) \cdot \rchi(\mathcal{O}_{\mathbb{P}^1}) = 1 \cdot 1 = 1$$

This formula is similar to [\[Algebraic Topology\] §Cohomology, ⁋Corollary 10](/en/math/algebraic_topology/cohomology#cor10){: data-lid="rnobz" }, but we omit the proof, which is somewhat technical. Applying the Riemann–Roch formula to a divisor $D = aH_1 + bH_2$ of bidegree $(a, b)$, we obtain

$$\rchi(\mathcal{O}(D)) = 1 + \frac{1}{2}(D^2 - D \cdot K)$$

Here $D^2 = (aH_1 + bH_2)^2 = 2ab$ and $D \cdot K =  -2a - 2b$, so

$$\rchi(\mathcal{O}(D)) = 1 + \frac{1}{2}(2ab + 2a + 2b) = (a+1)(b+1)$$

This agrees with the number of parameters of bihomogeneous polynomials of bidegree $(a, b)$. For example, $D = H_1 + H_2$ is a curve of bidegree $(1,1)$ with $\rchi = 4$, which is consistent with the fact that a $(1,1)$-curve on $\mathbb{P}^1 \times \mathbb{P}^1$ is equivalent to a conic.
:::

## Hodge Index Theorem

For a fixed smooth projective variety $X$, we know that the group $\Pic(X)$ of divisors on $X$ corresponds to the cohomology of $\mathcal{O}_X^\times$ in degree $1$. ([§Sheaf Cohomology, ⁋Proposition 22](/en/math/algebraic_varieties/sheaf_cohomology#prop22){: data-lid="63yth" }) On the other hand, a divisor is a cycle in $X$ of complex codimension $1$, that is, real codimension $2$, so by Poincaré duality it gives a class in topological cohomology of degree $2$, and under this correspondence the cup product is exactly the intersection of two cycles. ([\[Algebraic Topology\] §Poincaré Duality, ⁋Example 16](/en/math/algebraic_topology/Poincare_duality#ex16){: data-lid="b5b31" }) Since we are studying surfaces, $X$ has real dimension $4$, so the cup product of the degree $2$ classes of two divisors lands in the top degree $4$ and is a single number. Thus the multiplicative structure generated by divisors is described entirely by this intersection product.

We can therefore study the multiplicative structure of the cohomology ring by collecting the divisors and examining their intersection product. To this end, we first make the following definition.

::: Definition 9
Two divisors $D_1, D_2$ are said to be *numerically equivalent*, written $D_1 \equiv D_2$, if $D_1 \cdot E = D_2 \cdot E$ for every divisor $E$. The set of numerical equivalence classes is denoted by

$$\Num(S) = \Div(S) / \{\text{numerical equivalence}\}$$

and the quadratic form on the real vector space $\Num(S) \otimes \mathbb{R}$ induced by the intersection product is called the *intersection form*.
:::

There is nothing special about this equivalence relation. It simply identifies divisors that give the same values under the intersection product. In general, numerical equivalence is weaker than linear equivalence, so two numerically equivalent divisors need not be linearly equivalent.

An ample divisor $H$, that is, a divisor corresponding to an ample line bundle ([§Linear Systems, ⁋Definition 10](/en/math/algebraic_varieties/linear_systems#def10){: data-lid="2s3o4" }), plays a special role in the intersection product. This ultimately comes from the fact that the intersection number of a (very) ample divisor with an effective divisor is always positive, which can be proved by using a very ample divisor to embed the projective variety in projective space and considering the actual intersection of the two divisors. Using this, we obtain the following.

::: Proposition 10 (Hodge Index Theorem)
Fix a smooth projective surface $S$ and an ample divisor $H$. If a divisor $D$ satisfies $D \cdot H = 0$ and $D \not\equiv 0$, then $D^2 < 0$.
:::

::: Proof
First suppose that $D^2>0$. By [§Cohomology of Projective Space, ⁋Proposition 13](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop13){: data-lid="7en9r" }, we can choose $n$ so that $H_n=D+nH$ is very ample. Then

$$D \cdot H_n = D^2 + n(D \cdot H) = D^2 > 0$$

On the other hand, by Serre duality $h^2(\mathcal{O}(mD)) = h^0(\omega_S(-mD))$, and when $m \gg 0$,

$$(K_S - mD) \cdot H_n = K_S \cdot H_n - m(D \cdot H_n) = K_S \cdot H_n - mD^2 < 0$$

Since $H_n$ is very ample, this inequality shows that $K_S-mD$ is not effective, that is, $h^0(\omega_S(-mD)) = 0$. Thus $h^2 = 0$ in $\rchi(\mathcal{O}(mD)) = h^0(\mathcal{O}(mD)) - h^1(\mathcal{O}(mD)) + h^2(\mathcal{O}(mD))$, so for $m \gg 0$ we have

$$h^0(\mathcal{O}(mD)) \geq \rchi(\mathcal{O}(mD))$$

But by [Proposition 4](#prop4){: data-lid="pznui" },

$$\rchi(\mathcal{O}(mD)) = \rchi(\mathcal{O}_S) + \frac{m^2 D^2 - m D \cdot K_S}{2}$$

and since we are assuming $D^2 > 0$, $\rchi(\mathcal{O}(mD))$ grows without bound as $\lvert m\rvert$ increases. Hence $mD$ is an effective divisor for sufficiently large $m > 0$, and by the discussion above, $mD \cdot H > 0$. This contradicts $D \cdot H = 0$, and therefore $D^2 \leq 0$.

To complete the proof, we show that $D^2\neq 0$. Suppose for contradiction that $D^2 = 0$, $D \cdot H = 0$, and $D \not\equiv 0$. Since $D \not\equiv 0$, there is a divisor $E$ with $D \cdot E \ne 0$. Define

$$E' = (H^2)E - (E \cdot H)H$$

Then $E' \cdot H = (H^2)(E \cdot H) - (E \cdot H)(H^2) = 0$, and since $D \cdot H = 0$,

$$D \cdot E' = (H^2)(D \cdot E) - (E \cdot H)(D \cdot H) = (H^2)(D \cdot E) \ne 0$$

As in the previous argument, set $F_n := nD + E'$. Then $F_n \cdot H = n(D \cdot H) + (E' \cdot H) = 0$ and

$$F_n^2 = n^2 D^2 + 2n(D \cdot E') + E'^2 = 2n(D \cdot E') + E'^2$$

Since $D \cdot E' \ne 0$, we can make $F_n^2 > 0$ by choosing the sign of $n$ suitably and taking $\lvert n \rvert$ large. But $F_n \cdot H = 0$, so the previous argument applied to $D=F_n$ gives $F_n^2 \le 0$, a contradiction.
:::

This gives the following corollary.

::: Corollary 11
The intersection form on $\Num(S) \otimes \mathbb{R}$ has signature $(1, \rho - 1)$, where $\rho$ is the dimension of $\Num(S) \otimes \mathbb{R}$.
:::

::: Proof
Since an ample divisor $H$ satisfies $H^2 > 0$, the intersection form has at least one positive direction. By [Proposition 10](#prop10){: data-lid="ce2n7" }, every nonzero direction orthogonal to $H$ has negative self-intersection, which completes the proof.
:::

Thus a surface has essentially only one *positive* direction, and all other directions can be thought of as *negative* in some sense. This leads to deep results in the birational geometry of surfaces, such as the uniqueness of minimal models.

## Plurigenera

For curves, the genus $g$ is the most basic birational invariant. For surfaces the situation is more complicated, because birational equivalence does not preserve all cohomology dimensions. However, the dimensions of the spaces of global sections of tensor powers of the canonical bundle are birational invariants, and they provide essential information about the birational type of a surface.

::: Definition 12
The *$m$-th plurigenus* of a surface $S$ is

$$P_m(S) = h^0(S, \omega_S^{\otimes m})$$
:::

Here $\omega_S$ is the canonical bundle defined in [§Canonical Line Bundle, ⁋Definition 5](/en/math/algebraic_varieties/canonical_bundle#def5){: data-lid="wiw7d" }. In particular, for $m = 1$, $P_1(S) = h^0(\omega_S) = p_g(S)$ is the geometric genus, and the sequence $\{P_m(S)\}_{m \ge 1}$ of plurigenera can in some sense be regarded as an extension of it. This sequence is an important invariant that determines the birational equivalence class of a surface.

In the next post, we discuss the Kodaira vanishing theorem and see how it is used in computing plurigenera and in the classification of surfaces.

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
**[BHPV]** W. Barth, K. Hulek, C. Peters, A. Van de Ven, *Compact Complex Surfaces*, Springer, 2004.  
**[Huy]** D. Huybrechts, *Lectures on K3 Surfaces*, Cambridge University Press, 2016.
