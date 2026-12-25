---
title: "Fano Varieties"
description: "We define reflexive polytopes, study the properties of dual polytopes, and use the bipolar theorem to understand the geometric structure of Fano varieties."
excerpt: "Reflexive polytopes and Gorenstein Fano toric varieties"

categories: [Math / Toric Geometry]
permalink: /en/math/toric_geometry/reflexive_polytope_fano

sidebar:
    nav: "toric_geometry-en"

date: 2026-05-18
weight: 4
translated_at: 2026-06-03T11:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-11-11T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Definition of Toric Varieties](/en/math/toric_geometry/toric_varieties){: data-lid="9o805" }, we saw how to construct a projective toric variety $X_P$ from a lattice polytope $P \subseteq M_{\mathbb{R}}$ via its normal fan $\Sigma_P$. The geometric properties of $P$ translate into algebro-geometric properties of $X_P$ in several ways, and in this picture *reflexive polytopes* occupy a special position.

## Reflexive Polytopes

Fix a lattice $M$ and its dual lattice $N = \Hom(M, \mathbb{Z})$, and let $\langle -, - \rangle : M_{\mathbb{R}} \times N_{\mathbb{R}} \rightarrow \mathbb{R}$ be the natural dual pairing. Through this pairing, we can transport a given polytope to the dual side. By definition, a *reflexive polytope* is one for which the result is again a lattice polytope.

::: Definition 1
A $d$-dimensional *lattice polytope* $\Delta$ in $M_{\mathbb{R}}$ is called a *reflexive polytope* if the following two conditions are satisfied:

1. The origin $0$ is contained in the interior of $\Delta$.
2. The *dual polytope* of $\Delta$,

$$\Delta^\circ = \{ v \in N_{\mathbb{R}} \mid \langle u, v \rangle \ge -1 \text{ for all } u \in \Delta \}$$

is again a lattice polytope. That is, every vertex of $\Delta^\circ$ belongs to the lattice $N$.
:::

The meaning of the second condition is quite transparent, but the first may seem somewhat superfluous. Intuitively, if $\Delta$ does not contain the origin in its interior, then some vector in $\Delta$ has no vector of $\Delta$ in the *opposite direction*. If we choose a dual vector that pairs positively with this vector and keep scaling it up, it continues to satisfy the condition defining $\Delta^\circ$, so $\Delta^\circ$ is unbounded. This is why both of the conditions above are needed.

True to the name, the most basic property of reflexive polytopes is that the dual operation $\Delta \mapsto \Delta^\circ$ is an involution on the collection of reflexive polytopes.

::: Proposition 2 (Bipolar theorem)
If $\Delta \subseteq M_{\mathbb{R}}$ is a reflexive polytope, then $\Delta^\circ \subseteq N_{\mathbb{R}}$ is also a reflexive polytope, and $(\Delta^\circ)^\circ = \Delta$.
:::

::: Proof
Since $\Delta$ is reflexive, $\Delta^\circ$ is a lattice polytope by definition. For every $u$ in $\Delta$, the inequality $\langle u, v \rangle \ge -1$ holds for all $v \in \Delta^\circ$, so $\Delta \subseteq (\Delta^\circ)^\circ$ follows directly from the definition.

For the reverse inclusion, let $w \in (\Delta^\circ)^\circ$, so that $\langle w, v \rangle \ge -1$ for all $v \in \Delta^\circ$. Consider a facet $\Theta$ of $\Delta$, that is, a $(d-1)$-dimensional face on the boundary of $\Delta$. By the definition of a reflexive polytope, $\Theta$ is given by the equation $\langle u, v_\Theta \rangle = -1$, where $v_\Theta \in N$ is the primitive inner normal vector corresponding to $\Theta$. Since $v_\Theta$ is a vertex of $\Delta^\circ$, we have $\langle w, v_\Theta \rangle \ge -1$. Thus $w$ lies in the intersection of the half-spaces defined by all the facets of $\Delta$, and therefore $w \in \Delta$. This proves $(\Delta^\circ)^\circ = \Delta$. Finally, since $(\Delta^\circ)^\circ = \Delta$ is a lattice polytope, $\Delta^\circ$ is also reflexive.
:::

This proposition shows the symmetry of reflexive polytopes. Although $\Delta$ and $\Delta^\circ$ lie in different vector spaces $M_{\mathbb{R}}$ and $N_{\mathbb{R}}$, they are two aspects of the same combinatorial object.

## Fano Varieties

In algebraic geometry, a *Fano variety* is a normal projective variety $X$ whose anticanonical divisor $-K_X$ is ample. Here the canonical divisor $K_X$ is the divisor class corresponding to the canonical bundle ([\[Algebraic Varieties\] §Canonical Line Bundle, ⁋Definition 6](/en/math/algebraic_varieties/canonical_bundle#def6){: data-lid="llhbq" }), and $-K_X$ is its inverse. If $-K_X$ is also a Cartier divisor, then $X$ is called a *Gorenstein Fano variety*. For toric varieties, this condition translates into a very explicit combinatorial one.

As we saw in [§Definition of Toric Varieties, ⁋Proposition 8](/en/math/toric_geometry/toric_varieties#prop8){: data-lid="b7hh1" }, a lattice polytope $P \subseteq M_{\mathbb{R}}$ defines a normal fan $\Sigma_P$, and hence a projective toric variety $X_P = X_{\Sigma_P}$. Now assume that $P = \Delta$ is a reflexive polytope.

::: Proposition 3
The anticanonical divisor $-K_{X_\Sigma}$ of a toric variety $X_\Sigma$, that is, the inverse of its canonical divisor, is the sum of all boundary divisors:

$$-K_{X_\Sigma} = \sum_{\rho \in \Sigma(1)} D_\rho.$$

Here $\Sigma(1)$ is the set of 1-dimensional cones of $\Sigma$, and each $D_\rho$ is the torus-invariant prime divisor corresponding to $\rho$.
:::

::: Proof
In [\[Algebraic Varieties\] §Canonical Line Bundle, ⁋Definition 6](/en/math/algebraic_varieties/canonical_bundle#def6){: data-lid="xd579" }, the canonical divisor $K_X$ was defined as the divisor class corresponding to the canonical bundle $\omega_X = \det \Omega^1_X$. We show that $K_{X_\Sigma} = -\sum_\rho D_\rho$, so that its inverse has the form above.

If we choose a basis $m_1, \ldots, m_n$ of $M$, then on the open dense torus $T_N = \Spec \mathbb{C}[M] \subseteq X_\Sigma$ the characters $\rchi^{m_i}$ become coordinates on the torus, and the top form

$$\omega = \frac{d\rchi^{m_1}}{\rchi^{m_1}} \wedge \cdots \wedge \frac{d\rchi^{m_n}}{\rchi^{m_n}}$$

trivializes $\Omega^n_{T_N}$. This is a $T_N$-invariant top form that does not depend on the choice of basis of $M$, and it extends naturally to a rational $n$-form on $X_\Sigma$.

Let us now compute the order of vanishing of $\omega$ along each boundary divisor $D_\rho$. For a ray $\rho \in \Sigma(1)$, choose a basis of $N$ whose first vector is the primitive generator $v_\rho \in N$ of $\rho$, and let $m_1, \ldots, m_n$ be the dual basis of $M$. In an affine chart $U_\sigma$ such that $\rho$ is a face of $\sigma$, the local equation of $D_\rho$ is then $\rchi^{m_1} = 0$. In the expression above, the factor $d\rchi^{m_1}/\rchi^{m_1}$ has exactly a simple pole along $D_\rho$, and the other factors are regular near $D_\rho$, so $\omega$ has exactly a simple pole along $D_\rho$. Therefore

$$\divisor(\omega) = -\sum_{\rho \in \Sigma(1)} D_\rho$$

and since $K_{X_\Sigma}$ is the class of this divisor, $-K_{X_\Sigma} = \sum_\rho D_\rho$.
:::

The equality itself makes sense for any fan, but the *ample* condition that we are interested in (and hence the Fano condition) is meaningful only when $X_\Sigma$ is complete, so from now on we assume that $\Sigma$ is a complete fan.

When the anticanonical divisor $-K_{X_\Sigma}$ is Cartier, the corresponding piecewise linear function $\psi_{-K} \in \PL(\Sigma, M)$ is precisely the function satisfying $\psi_{-K}(v_\rho) = -1$ for all $\rho \in \Sigma(1)$. Moreover, we saw in [§Torus-Invariant Divisors and Line Bundles, ⁋Proposition 6](/en/math/toric_geometry/toric_divisors#prop6){: data-lid="xz57e" } not only that it suffices to check this condition on maximal cones, but also that it is exactly the condition for the given divisor to be Cartier. The key point of the following proposition is that this condition matches precisely the condition on the vertices of the dual $\Delta^\circ$ of a reflexive polytope.

::: Proposition 4
For a reflexive polytope $\Delta \subseteq M_{\mathbb{R}}$, let $\Sigma_\Delta$ be the normal fan of $\Delta$, and write $X_\Delta = X_{\Sigma_\Delta}$ for the corresponding toric variety. Then $X_\Delta$ is a Gorenstein Fano variety. Conversely, if a complete toric variety $X_\Sigma$ is Gorenstein Fano, then $\Sigma$ is the normal fan of some reflexive polytope.
:::

::: Proof
Suppose $\Delta$ is a reflexive polytope. By [§Definition of Toric Varieties, ⁋Definition 6](/en/math/toric_geometry/toric_varieties#def6){: data-lid="qi0g8" }, each maximal cone $\sigma$ of $\Sigma_\Delta$ corresponds to some vertex $u_\sigma$ of $\Delta$, and the ray generators $v_\rho$ of $\sigma$ are precisely the primitive inner normals of the facets containing $u_\sigma$. Since the facets of $\Delta$ are given by equations $\langle u, v_\Theta \rangle = -1$, the minimum of $\langle -, v_\rho\rangle$ on $\Delta$ is exactly $-1$ and is attained at $u_\sigma$. That is,

$$\langle u_\sigma, v_\rho\rangle = -1 \le \langle u, v_\rho\rangle \quad \text{for all } u \in \Delta, \rho \in \sigma(1)$$

and equality holds only when $u$ lies in the facet $F_\rho$. Therefore $m_\sigma = u_\sigma \in M$ satisfies the Cartier compatibility of [§Torus-Invariant Divisors and Line Bundles, ⁋Proposition 6](/en/math/toric_geometry/toric_divisors#prop6){: data-lid="jqygk" }, and $-K_{X_\Delta}$ is Cartier.

To show that $-K_{X_\Delta}$ is ample, it suffices to verify that the piecewise linear function $\psi_{-K}$ is strictly convex ([§Torus-Invariant Divisors and Line Bundles, ⁋Proposition 9](/en/math/toric_geometry/toric_divisors#prop9){: data-lid="oeakt" }). That is, for two distinct maximal cones $\sigma, \sigma'$ and the corresponding $u_\sigma, u_{\sigma'}$, we must show that $\langle u_{\sigma'}, v\rangle$ is an upper bound for $\psi_{-K}(v) = \langle u_\sigma, v\rangle$ for $v \in \sigma$, with equality precisely when $v \in \sigma \cap \sigma'$.

Write $v \in \sigma$ as $v = \sum_{\rho \in \sigma(1)} c_\rho v_\rho$ ($c_\rho \ge 0$). For each $\rho \in \sigma(1)$, we have $\langle u_{\sigma'}, v_\rho \rangle \ge -1$ since $u_{\sigma'} \in \Delta$, and $\langle u_\sigma, v_\rho\rangle = -1$ since $u_\sigma \in F_\rho$. Therefore

$$\langle u_{\sigma'}, v\rangle = \sum_{\rho \in \sigma(1)} c_\rho \langle u_{\sigma'}, v_\rho\rangle \ge -\sum_{\rho \in \sigma(1)} c_\rho = \langle u_\sigma, v\rangle$$

and equality holds precisely when $\langle u_{\sigma'}, v_\rho\rangle = -1$, that is, $u_{\sigma'} \in F_\rho$, for every $\rho$ with $c_\rho > 0$. By the vertex structure of the facets, $u_{\sigma'} \in F_\rho$ is equivalent to $\rho \in \sigma'(1)$, so equality holds exactly when $v$ is a combination of the rays of $\sigma \cap \sigma'$ alone, that is, when $v \in \sigma \cap \sigma'$. This proves strict convexity.

Conversely, assume that $X_\Sigma$ is Gorenstein Fano. Since $-K_{X_\Sigma}$ is Cartier, for each maximal cone $\sigma$ there exists $m_\sigma \in M$ such that $\langle m_\sigma, v_\rho \rangle = -1$ for all $\rho \in \sigma(1)$. If we define

$$\Delta = \{ u \in M_{\mathbb{R}} \mid \langle u, v_\rho \rangle \ge -1 \text{ for all } \rho \in \Sigma(1) \}$$

then $\Delta$ is a lattice polytope and $0 \in \interior(\Delta)$. The dual of $\Delta$ is $\Delta^\circ = \operatorname{conv}\{v_\rho \mid \rho \in \Sigma(1)\}$, and since this is a lattice polytope, $\Delta$ is reflexive. That $\Sigma$ is the normal fan of $\Delta$ can be verified from the definition.
:::

The correspondence between a reflexive polytope $\Delta$ and the Gorenstein Fano variety $X_\Delta$ goes beyond the existence of the variety and extends to the sections of a line bundle on it. Specifically, the global sections of the line bundle $\mathcal{O}_{X_\Delta}(-K_{X_\Delta})$ corresponding to the anticanonical divisor $-K_{X_\Delta}$ are in one-to-one correspondence with the lattice points of the reflexive polytope $\Delta$.

::: Proposition 5
For a reflexive polytope $\Delta \subseteq M_{\mathbb{R}}$ and the corresponding toric variety $X_\Delta$, there is an isomorphism of $\mathbb{C}$-vector spaces

$$H^0\bigl(X_\Delta, \mathcal{O}_{X_\Delta}(-K_{X_\Delta})\bigr) \cong \bigoplus_{u \in \Delta \cap M} \mathbb{C} \cdot \rchi^u.$$
:::

::: Proof
On a toric variety, the polytope $P_D$ corresponding to a $T_N$-invariant Cartier divisor $D$ is defined by

$$P_D = \{ u \in M_{\mathbb{R}} \mid \langle u, v_\rho \rangle \ge -a_\rho \text{ for all } \rho \in \Sigma(1) \}$$

and as shown in [§Torus-Invariant Divisors and Line Bundles, ⁋Proposition 7](/en/math/toric_geometry/toric_divisors#prop7){: data-lid="718q1" }, a basis of $H^0(X_\Sigma, \mathcal{O}_{X_\Sigma}(D))$ is given by the characters $\rchi^u$ corresponding to the elements of $P_D \cap M$. For the anticanonical divisor $-K_{X_\Delta}$, since $a_\rho = 1$ for all $\rho$, we have

$$P_{-K} = \{ u \in M_{\mathbb{R}} \mid \langle u, v_\rho \rangle \ge -1 \text{ for all } \rho \in \Sigma_\Delta(1) \}$$

Since $\Sigma_\Delta$ is the normal fan of $\Delta$, the polytope defined by these inequalities is exactly $\Delta$. Therefore $P_{-K} = \Delta$, and we obtain the desired isomorphism.
:::

This result means that the number of lattice points of a reflexive polytope determines the dimension of the space of sections of the anticanonical line bundle of the Gorenstein Fano variety. In particular, the number of elements of $\Delta \cap M$ equals $h^0(X_\Delta, \mathcal{O}(-K_{X_\Delta}))$.

Once again, the most basic example of a reflexive polytope is a simplex corresponding to projective space $\mathbb{P}^n$. In [§Definition of Toric Varieties, ⁋Example 10](/en/math/toric_geometry/toric_varieties#ex10){: data-lid="vtm2m" }, we saw that the normal fan of the standard simplex $\Delta_n$ is the standard fan of $\mathbb{P}^n$. However, one of the vertices of $\Delta_n$ is the origin, so $0 \notin \interior(\Delta_n)$, and $\Delta_n$ itself is not a reflexive polytope. Instead, we can consider a (similar) polytope obtained by suitably lengthening the edges of this one so that the origin lies in the interior.

::: Example 6
For the lattice $M = \mathbb{Z}^n$, define the polytope

$$\Delta = \{ (x_1, \ldots, x_n) \in \mathbb{R}^n \mid x_i \ge -1 \text{ for all } i, \quad x_1 + x_2 + \cdots + x_n \le 1 \}$$

This polytope is the standard simplex expanded in the direction of the origin, and its vertices are $(-1, -1, \ldots, -1)$ and $(n, -1, \ldots, -1), \ldots, (-1, \ldots, -1, n)$. Each facet is given by the equation $x_i = -1$ or $x_1 + \cdots + x_n = 1$, and the corresponding primitive inner normal vectors are $e_i \in N$ and $-(e_1 + \cdots + e_n) \in N$, respectively. Therefore the dual polytope of $\Delta$ is

$$\Delta^\circ = \operatorname{conv}\{ e_1, e_2, \ldots, e_n, -(e_1 + e_2 + \cdots + e_n) \}$$

which is again a lattice polytope. That is, $\Delta$ is a reflexive polytope. Moreover, the normal fan of $\Delta$ coincides with the standard fan of $\mathbb{P}^n$ found in [§Definition of Toric Varieties, ⁋Example 10](/en/math/toric_geometry/toric_varieties#ex10){: data-lid="y3bwq" }, so $X_\Delta \cong \mathbb{P}^n$.

Because we have enlarged the simplex, $\Delta$ can now have several lattice points in its interior and on its boundary besides the vertices. For instance, when $n=2$, the lattice points of $\Delta = \operatorname{conv}\{(-1,-1), (2,-1), (-1,2)\}$ are

$$(-1,-1), (-1,0), (-1,1), (-1,2), (0,-1), (0,0), (0,1), (1,-1), (1,0), (2,-1)$$

There are $10$ of them in total, which agrees with $h^0(\mathbb{P}^2, \mathcal{O}_{\mathbb{P}^2}(3)) = 10$.

{% diagram Math/Toric_Geometry/Reflexive_Polytope_and_Fano_Variety-1.svg width="35.23em" alt="The reflexive polytope of the projective plane and its dual" %}
:::

## Mirror Symmetry

Looking back at [Example 6](#ex6){: data-lid="8srko" } above, we notice an interesting phenomenon. Although $\Delta$ and $\Delta^\circ$ are two aspects of the same reflexive data, the toric varieties $X_\Delta$ and $X_{\Delta^\circ}$ constructed from them are generally very different from each other. For example, for the modified standard simplex with $n=2$, we have $X_\Delta \cong \mathbb{P}^2$. In contrast, the determinants of adjacent rays in the normal fan of $\Delta^\circ = \mathrm{conv}\{(1,0), (0,1), (-1,-1)\}$ are $\pm3$, so $X_{\Delta^\circ}$ is not even smooth. ([§Definition of Toric Varieties, ⁋Proposition 11](/en/math/toric_geometry/toric_varieties#prop11){: data-lid="8id7w" }) In fact, $X_{\Delta^\circ}$ is the singular Gorenstein Fano surface $\mathbb{P}^2/(\mathbb{Z}/3)$, with a $\mathbb{Z}/3$ quotient singularity for each of its three maximal cones.

It is natural to ask whether there is a geometric relationship between the two varieties $X_\Delta$ and $X_{\Delta^\circ}$. As the simple example above shows, there is in general no direct morphism or birational isomorphism between $X_\Delta$ and $X_{\Delta^\circ}$. Instead, the true connection between the two is revealed through their anticanonical hypersurfaces. The starting point is the following classical adjunction result.

::: Proposition 7
Let $X$ be a smooth Fano variety. Then any smooth divisor $V \subseteq X$ in the anticanonical linear system $\lvert -K_X \rvert$ has trivial canonical bundle. That is, $K_V = 0$.
:::

::: Proof
We use the adjunction formula $K_V = (K_X + V)\vert_V$ from [\[Algebraic Varieties\] §Canonical Line Bundle](/en/math/algebraic_varieties/canonical_bundle){: data-lid="qj8gk" }. Since $V \in \lvert -K_X \rvert$, we have $V \sim -K_X$, and therefore

$$K_V = (K_X + V)\vert_V = (K_X - K_X)\vert_V = 0$$
:::

As mentioned above, the relationship between $X_\Delta$ and $X_{\Delta^\circ}$ is not easy to see, and explaining it rigorously is beyond what we can do in the rest of this post. The two are related through mirror symmetry, which is, in short, the conjecture that two (usually non-isomorphic) Calabi-Yau varieties are *paired* through a certain symmetry of Hodge data.

The conclusion $K_V = 0$ of [Proposition 7](#prop7){: data-lid="cmxaq" } is (almost) exactly the algebraic condition characterizing a *Calabi-Yau variety*, and this opens the way for $V$ to enter the setting of mirror symmetry. Repeating the same construction for $X_{\Delta^\circ}$, we should then also be able to define the *mirror pair* $V^\circ$ of $V$.

In general, however, the variety $X_\Delta$ constructed from a reflexive polytope $\Delta$ is singular, and this gives rise to two subtle problems.

1. When $V$, which has codimension $1$, meets the singular locus of $X_\Delta$, $V$ itself becomes singular at those points. In our example $\mathbb{P}^2/(\mathbb{Z}/3)$, the singular locus consists of three isolated points, so a generic cubic curve $V$ can be chosen to avoid them and be smooth. As the dimension grows, however, the singular locus becomes positive-dimensional and $V$ necessarily crosses it. Therefore the conclusion of [Proposition 7](#prop7){: data-lid="cmlt1" } cannot be applied directly to a *singular* $V$.
2. To obtain a genuine smooth Calabi-Yau from a singular $V$, we thus need a suitable resolution $\pi: \widetilde{V} \rightarrow V$, but a general resolution does not preserve the canonical class. Specifically, any resolution of a normal Gorenstein variety $V$ is known to satisfy the following *discrepancy formula*:
    
    $$K_{\tilde{V}} = \pi^\ast K_V + \sum_i a_i E_i$$
    
    Here the $E_i$ are the exceptional divisors of $\pi$, and the $a_i \in \mathbb{Q}$ are rational numbers called *discrepancies*. The terms $a_i E_i$ correct for the failure of $\pi^\ast K_V$ to capture exactly the zeros and poles of differential forms on $\tilde{V}$, and the signs and magnitudes of the $a_i$ are standard invariants that classify the types of singular points of $V$.
    
    Even if $V$ satisfies $K_V \sim 0$ by adjunction, for an arbitrary resolution we have
    
    $$K_{\tilde{V}} = \pi^\ast \cdot 0 + \sum_i a_i E_i = \sum_i a_i E_i$$
    
    and generically some $a_i$ is positive, so $K_{\tilde{V}} \not\sim 0$, that is, $\tilde{V}$ loses the Calabi-Yau property.

The only resolutions that *preserve* the Calabi-Yau property are therefore those with all $a_i = 0$, and we define them as follows.

::: Definition 8
A resolution of singularities $\pi: \tilde{X} \rightarrow X$ of a normal Gorenstein variety $X$ (that is, $\tilde{X}$ is smooth and $\pi$ is a proper birational morphism) satisfying

$$K_{\tilde{X}} = \pi^\ast K_X$$

is called a *crepant resolution*.
:::

That is, a crepant resolution is a resolution with no dis-crepancy. One sees immediately that this is exactly the condition needed to carry the conclusion of [Proposition 7](#prop7){: data-lid="5ftqb" } over to the singular setting, and that it makes $\widetilde{V}$ a genuine (smooth) Calabi-Yau.

In the toric setting, crepant resolutions translate into very explicit lattice data. We already saw in the discussion following [§Definition of Toric Varieties, ⁋Proposition 11](/en/math/toric_geometry/toric_varieties#prop11){: data-lid="wj05d" } that a general toric resolution is given by a refinement of the fan (that is, a finer fan with the same support). The real question is then when such a resolution is crepant, and this too can be expressed in terms of the combinatorics of the fan. Specifically, a birational morphism $\pi: X_{\Sigma'} \rightarrow X_\Delta$ is crepant if and only if the newly added rays $v$ are all lattice points on the *boundary* of $\Delta^\circ$.

Intuitively, this says that the anticanonical piecewise linear function $\psi_{-K}$ introduced right after [Proposition 3](#prop3){: data-lid="illur" } must still satisfy $\psi_{-K}(v) = -1$ for each new ray $v$. Indeed, if $v$ lies in the interior of a cone $\sigma$ (with vertex $u_\sigma$), then $\psi_{-K}(v) = \langle u_\sigma, v\rangle = -1$ holds precisely when $v$ lies on the facet $F_{u_\sigma}$ of $\Delta^\circ$. For example, if we add to the fan of $\mathbb{P}^2/(\mathbb{Z}/3)$ the boundary lattice points of $\Delta$ other than its vertices, $(0,-1), (1,-1), (1,0), (0,1), (-1,0), (-1,1)$, as new rays, then the three $\mathbb{Z}/3$ singular points are resolved simultaneously, and the result is a smooth fan with nine rays.

However, crepant resolutions do not always exist. For toric Gorenstein varieties, it is known that a crepant resolution always exists when $n \le 3$, but when $n \ge 4$ it is in general impossible to resolve all singular points simultaneously. The *stringy* Hodge numbers appearing in the mirror statement below were introduced to absorb the contributions of the remaining quotient singular points to cohomology. Thanks to this correction, mirror symmetry can be expressed cleanly in terms of the reflexive data, regardless of the singularities that remain.

Batyrev's key insight is that the two Calabi-Yau families $V, V^\circ$ are *mirror dual* to each other. More precisely, consider the two families constructed from a reflexive pair $(\Delta, \Delta^\circ)$:

$$\bigl\{ V \subseteq X_\Delta : V \in \lvert -K_{X_\Delta}\rvert \bigr\}, \qquad \bigl\{ V^\circ \subseteq X_{\Delta^\circ} : V^\circ \in \lvert -K_{X_{\Delta^\circ}}\rvert \bigr\}$$

When $n \ge 4$, the stringy Hodge numbers of their generic members satisfy the mirror symmetry

$$h^{p,q}_{\mathrm{st}}(V) = h^{n-1-p, q}_{\mathrm{st}}(V^\circ)$$

This does not mean that $X_\Delta$ and $X_{\Delta^\circ}$ themselves are equivalent. Rather, the geometric content of reflexive duality is that the families of Calabi-Yau hypersurfaces in them are paired through mirror symmetry.

---

**References**

**[Bat]** V. V. Batyrev, *Dual polyhedra and mirror symmetry for Calabi-Yau hypersurfaces in toric varieties*, J. Algebraic Geom. 3 (1994), 493--535.  
**[CLS]** David Cox, John Little, Hal Schenck, *Toric Varieties*, Graduate Studies in Mathematics, American Mathematical Society, 2011.  
**[Ful]** William Fulton, *Introduction to Toric Varieties*, Annals of Mathematics Studies, Princeton University Press, 1993.
