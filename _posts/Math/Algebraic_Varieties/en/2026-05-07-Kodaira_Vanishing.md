---
title: "Kodaira Vanishing Theorem"
description: "The Kodaira vanishing theorem guarantees that the higher cohomology of the tensor product of the canonical bundle and an ample line bundle always vanishes. We also look at its applications in algebraic geometry, including the Kodaira embedding theorem."
permalink: /en/math/algebraic_varieties/kodaira_vanishing
excerpt: "The Kodaira vanishing theorem and its applications"
categories: [Math / Algebraic Varieties]

sidebar:
    nav: "algebraic_varieties-en"
    
date: 2026-05-07
weight: 18
translated_at: 2026-08-19T02:15:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-28T11:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
Let $\mathcal{L}$ be an ample line bundle and $\mathcal{F}$ a coherent sheaf on a projective variety. The Serre vanishing theorem of [§Cohomology of Projective Space, ⁋Proposition 7](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="oybpy" } guarantees that $H^i(X, \mathcal{F} \otimes \mathcal{L}^{\otimes m}) = 0$ ($i > 0$) for all sufficiently large $m$. This is a purely asymptotic result, however, and says nothing about the value of $m$ at which the vanishing begins.

The Kodaira vanishing theorem is far more precise. It guarantees that the higher cohomology of the tensor product $\omega_X \otimes \mathcal{L}$ of the canonical bundle $\omega_X$ and an ample line bundle $\mathcal{L}$ *always* vanishes. In this post we discuss the Kodaira vanishing theorem and its applications, and see how the theorem is used in algebraic geometry.

## Kodaira Vanishing Theorem

Our basic setup is as follows. Let $X$ be an $n$-dimensional smooth projective variety, $\mathcal{L}$ an ample line bundle on $X$, and $\omega_X = \det \Omega_X^1 = \Omega_X^n$ the canonical line bundle. ([§Canonical Line Bundle, ⁋Definition 5](/en/math/algebraic_varieties/canonical_bundle#def5){: data-lid="2g869" }) The Kodaira vanishing theorem can then be stated as follows.

::: Proposition 1 (Kodaira vanishing)
Suppose $\operatorname{char}\mathbb{K} = 0$, and let $X$ be an $n$-dimensional smooth projective variety and $\mathcal{L}$ an ample line bundle. Then
 
$$H^p(X, \omega_X \otimes \mathcal{L}) = 0$$

for all $p > 0$. More generally,

$$H^p(X, \Omega^q\otimes \mathcal{L})=0$$

for all $p,q$ with $p+q>n$.
:::

The first statement is the case $q=n$ of the second, and we have already seen it in [§The Riemann–Roch Theorem for Surfaces, ⁋Proposition 7](/en/math/algebraic_varieties/riemann_roch_surfaces#prop7){: data-lid="cptbb" }. The second statement extends it to arbitrary form degree $q$ and is called Akizuki–Nakano vanishing. The proof of this proposition is quite technical, so in this post we focus on how it is used in algebraic geometry rather than giving a rigorous proof.

As the statement shows, Kodaira vanishing eliminates higher cohomology after a twist by the canonical bundle. Serre duality turns this into the following equivalent statement.

::: Proposition 2
Under the hypotheses of [Proposition 1](#prop1){: data-lid="difla" },

$$H^p(X, \mathcal{L}^{-1}) = 0$$

for all $p < n$.
:::

::: Proof
By the Serre duality of [§Serre Duality](/en/math/algebraic_varieties/serre_duality){: data-lid="nniht" }, we have

$$H^p(X, \mathcal{L}^{-1}) \cong H^{n-p}(X, \omega_X \otimes \mathcal{L})^\vee$$

If $p < n$, then $n - p > 0$, so the right-hand side is $0$ by [Proposition 1](#prop1){: data-lid="7zppm" }.
:::

As the proof shows, the two formulations are completely equivalent via Serre duality, so we may use whichever is more convenient in a given situation.

The simplest nontrivial example of Kodaira vanishing is projective space $X = \mathbb{P}^n$.

::: Example 3
From the Euler exact sequence of [§Canonical Line Bundle, ⁋Proposition 7](/en/math/algebraic_varieties/canonical_bundle#prop7){: data-lid="s1t2w" } we obtained

$$\omega_{\mathbb{P}^n} \cong \mathcal{O}(-n-1)$$

and in [§Line Bundles and Vector Bundles, ⁋Example 12](/en/math/algebraic_varieties/line_bundles#ex12){: data-lid="j1xc3" } we saw that every line bundle on $\mathbb{P}^n$ is of the form $\mathcal{O}(d)$. The ample ones are the $\mathcal{O}(d)$ with $d>0$. Kodaira vanishing therefore asserts that

$$H^p(\mathbb{P}^n, \mathcal{O}(d - n - 1)) = 0$$

for all $d>0$ and all $p>0$.

We can verify this directly, since [§Cohomology of Projective Space, ⁋Proposition 1](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop1){: data-lid="b57uc" } gives the cohomology of every line bundle:

$$H^q(\mathbb{P}^n, \mathcal{O}(k)) = \begin{cases}
\mathbb{K}[\x_0, \ldots, \x_n]_k & q = 0, k \geq 0 \\
\mathbb{K}[\x_0^{-1}, \ldots, \x_n^{-1}]_{-k-n-1} & q = n, k \leq -n-1 \\
0 & \text{otherwise}
\end{cases}$$

The cohomology vanishes automatically for $q\neq 0, n$, so the only case to consider is $q=n$. By the formula above, this group is nonzero only if $k\leq -n-1$. In our situation $k=d-n-1$ with $d>0$, so this is impossible, and we recover the Kodaira vanishing theorem.
:::

## Applications of the Kodaira Vanishing Theorem

As promised, we now turn to applications of the Kodaira vanishing theorem. For a divisor $D$ on a surface $S$, the Riemann–Roch theorem from the previous post gives

$$\rchi(\mathcal{O}_S(D)) = \frac{1}{2} D \cdot (D - K_S) + \rchi(\mathcal{O}_S)$$

([§The Riemann–Roch Theorem for Surfaces, ⁋Proposition 4](/en/math/algebraic_varieties/riemann_roch_surfaces#prop4){: data-lid="wvvyf" }) The strength of this formula is that it computes $\rchi$ purely from algebraic and topological data. The problem is that $\rchi$ is the alternating sum of $h^0, h^1, h^2$. If we only want $h^0(S, \mathcal{O}_S(D))$, we must determine the higher cohomology separately, so the Riemann–Roch formula alone does not give a direct answer.

To use the Kodaira vanishing theorem in this situation, let $\mathcal{L}\cong \mathcal{O}_S(L)$ be an ample line bundle. Then

$$\omega_S\otimes \mathcal{L}\cong \mathcal{O}_S(K_S+L)$$

Substituting this into the formula above and using $h^1(S, \omega_S \otimes \mathcal{L}) = h^2(S, \omega_S \otimes \mathcal{L}) = 0$ from [Proposition 1](#prop1){: data-lid="jyw93" }, we obtain

$$\rchi(S, \omega_S \otimes \mathcal{L}) = h^0(S, \omega_S \otimes \mathcal{L})$$

so computing the right-hand side of the Riemann–Roch formula immediately gives $h^0(S, \omega_S \otimes \mathcal{L})$.

Another application is the computation of plurigenera. The plurigenus $P_m(X)$ of a smooth projective variety $X$ generalizes the geometric genus $p_g(X)$ and is a birational invariant of surfaces. ([§The Riemann–Roch Theorem for Surfaces, ⁋Definition 12](/en/math/algebraic_varieties/riemann_roch_surfaces#def12){: data-lid="xcg60" }) Kodaira vanishing can be used directly to compute these invariants.

For a curve $C$, for example, we know that the plurigenera are determined by the genus; indeed, $P_m(g)$ is a function of $g$ (and $m$). For curves, then, the plurigenera are essentially not interesting invariants. They become interesting in higher dimensions, starting with surfaces, where the birational invariants are not determined by a single number and all of the plurigenera are genuinely needed.

As we saw in [§The Riemann–Roch Theorem for Surfaces](/en/math/algebraic_varieties/riemann_roch_surfaces){: data-lid="tbmti" }, the Riemann–Roch formula for a divisor $D$ on a surface $S$ is

$$\rchi(\mathcal{O}_S(D)) = \frac{1}{2} D \cdot (D - K_S) + \rchi(\mathcal{O}_S)$$

To compute the plurigenera, we use $\omega_S^{\otimes m} \cong \mathcal{O}_S(mK_S)$ and substitute $D = mK_S$ to get

$$\rchi(\mathcal{O}_S(mK_S)) = \frac{m(m-1)}{2} K_S^2 + \rchi(\mathcal{O}_S)$$

If $m \geq 2$ and $K_S$ is ample, then $(m-1)K_S$ is also ample, so applying [Proposition 1](#prop1){: data-lid="tx4ui" } to $mK_S = K_S + (m-1)K_S$ yields $h^1 = h^2 = 0$. The formula then gives $P_m(S) = h^0(S, \mathcal{O}_S(mK_S))$ directly.

In this case the plurigenera grow quadratically in $m$ asymptotically. This leads to the following definition.

::: Definition 4
The *Kodaira dimension* $\kappa(X)$ of a smooth projective variety $X$ is defined as follows. If $P_m(X) = 0$ for all $m \geq 1$, then $\kappa(X) = -\infty$. Otherwise, $\kappa(X)$ is the smallest integer $\kappa \geq 0$ such that $P_m(X) = O(m^\kappa)$. That is,

$$\kappa(X) = \min\{k \in \mathbb{Z}_{\geq 0} \mid P_m(X) = O(m^k)\}$$

Equivalently,

$$\kappa(X) = \limsup_{m \rightarrow \infty} \frac{\log P_m(X)}{\log m}$$
:::

The set over which the minimum is taken is nonempty because $P_m(X) = O(m^{\dim X})$ for any smooth projective variety. Hence $\kappa(X)$ is well-defined, and $\kappa(X) \leq \dim X$ always holds. For surfaces, therefore, $\kappa \in \{-\infty, 0, 1, 2\}$. The [Enriques–Kodaira classification](https://en.wikipedia.org/wiki/Enriques-Kodaira_classification) divides surfaces broadly by Kodaira dimension and then refines the cases $\kappa=0$ and $\kappa=-\infty$ using the geometric genus $p_g$ and the irregularity $q$.

In [§Linear Systems, ⁋Definition 9](/en/math/algebraic_varieties/linear_systems#def9){: data-lid="qw9z5" }, we defined a line bundle $\mathcal{L}$ to be very ample if the morphism $\varphi_{\mathcal{L}}: X \rightarrow \mathbb{P}(\Gamma(X, \mathcal{L}))$ defined by the complete linear system $\lvert \mathcal{L} \rvert$ is a closed embedding. At that point we did not have the language of sheaf cohomology. Now that we do, we can make better use of this notion.

Let $\mathcal{L}$ be a very ample line bundle, and consider the closed embedding $\varphi_\mathcal{L}: X\rightarrow \mathbb{P}^N$ that it defines. Since $\varphi$ is an embedding, $\varphi_\mathcal{L}(p)\neq \varphi_\mathcal{L}(q)$. Moreover, since $\varphi_\mathcal{L}$ is a closed embedding, $\dd{\varphi_\mathcal{L}}$ is injective, and hence the dual map $\mathfrak{m}_{\varphi_{\mathcal{L}}(p)}/\mathfrak{m}_{\varphi_{\mathcal{L}}(p)}^2 \rightarrow \mathfrak{m}_p/\mathfrak{m}_p^2$ on cotangent spaces is surjective. This yields the following two properties.

1. *$\varphi_\mathcal{L}$ separates points.* That is, for any two distinct closed points $p, q \in X$, there is a global section $s \in H^0(X, \mathcal{L})$ with $s(p) = 0$ and $s(q) \neq 0$.
2. *$\varphi_\mathcal{L}$ separates tangent vectors.* That is, for any closed point $p \in X$, the sections vanishing at $p$, $\{ s \in H^0(X, \mathcal{L}) \mid s(p) = 0 \}$, span the vector space $\mathfrak{m}_p\mathcal{L}_p / \mathfrak{m}_p^2\mathcal{L}_p$ corresponding to the cotangent space.

The first condition means that the evaluation map

$$H^0(X, \mathcal{L}) \rightarrow \mathcal{L}_p \oplus \mathcal{L}_q$$

is surjective, and the second means that the image of the restriction map on sections vanishing at $p$,

$$\{s \in H^0(X, \mathcal{L}) \mid s(p) = 0\} \rightarrow \mathfrak{m}_p\mathcal{L}_p / \mathfrak{m}_p^2\mathcal{L}_p$$

spans all of $\mathfrak{m}_p\mathcal{L}_p / \mathfrak{m}_p^2\mathcal{L}_p$. It is not difficult to check that the converse also holds, which gives the following.

::: Proposition 5
Let $X$ be a projective variety over an algebraically closed field. A line bundle $\mathcal{L}$ on $X$ is very ample if and only if it satisfies both of the separation conditions above.
:::

Now let $\mathcal{L}$ be an ample line bundle, and let us see how cohomology can be used to verify these separation conditions for $\mathcal{L}^{\otimes m}$. For (1), take two points $p \neq q$ and consider the closed subset $Z = \{p\} \cup \{q\}$. The ideal sheaf $\mathcal{I}_Z$ defining $Z$ gives the short exact sequence

$$0 \rightarrow \mathcal{I}_Z \otimes \mathcal{L}^{\otimes m} \rightarrow \mathcal{L}^{\otimes m} \rightarrow \mathcal{L}^{\otimes m} \otimes \mathcal{O}_Z \rightarrow 0$$

Here $\mathcal{L}^{\otimes m} \otimes \mathcal{O}_Z$ is a line bundle on $Z$, and

$$H^0(Z, \mathcal{L}^{\otimes m}\rvert_Z) \cong \mathcal{L}^{\otimes m}_p \oplus \mathcal{L}^{\otimes m}_q$$

From the induced long exact sequence

$$H^0(X, \mathcal{L}^{\otimes m}) \rightarrow H^0(Z, \mathcal{L}^{\otimes m}\rvert_Z) \rightarrow H^1(X, \mathcal{I}_Z \otimes \mathcal{L}^{\otimes m})$$

we see that if $H^1(X, \mathcal{I}_Z \otimes \mathcal{L}^{\otimes m}) = 0$, then the evaluation map is surjective, and points are separated.

Similarly, for (2) we consider the first infinitesimal neighborhood $\Spec(\mathcal{O}_{X,p}/\mathfrak{m}_p^2)$ of the point $p$. Let $\mathcal{I}_p$ be the ideal sheaf of $p$. The short exact sequence

$$0 \rightarrow \mathcal{I}_p^2 \otimes \mathcal{L}^{\otimes m} \rightarrow \mathcal{L}^{\otimes m} \rightarrow \mathcal{L}^{\otimes m} \otimes (\mathcal{O}_X / \mathcal{I}_p^2) \rightarrow 0$$

induces the long exact sequence

$$H^0(X, \mathcal{L}^{\otimes m}) \rightarrow H^0(X, \mathcal{L}^{\otimes m} \otimes (\mathcal{O}_X / \mathcal{I}_p^2)) \rightarrow H^1(X, \mathcal{I}_p^2 \otimes \mathcal{L}^{\otimes m})$$

which shows that if $H^1(X, \mathcal{I}_p^2 \otimes \mathcal{L}^{\otimes m}) = 0$, then tangent vectors are separated.

Since $\mathcal{I}_Z$ and $\mathcal{I}_p^2$ are coherent sheaves, we can apply [§Cohomology of Projective Space, ⁋Proposition 7](/en/math/algebraic_varieties/cohomology_of_projective_spaces#prop7){: data-lid="upowc" } to $\mathcal{F} = \mathcal{I}_Z$ and $\mathcal{F} = \mathcal{I}_p^2$ to conclude that both of the $H^1$ above vanish for sufficiently large $m$. The sections of $\mathcal{L}^{\otimes m}$ then satisfy both separation conditions, so $\mathcal{L}^{\otimes m}$ is very ample by [Proposition 5](#prop5){: data-lid="7k0ct" }. Moreover, the relative version of the Serre vanishing theorem shows that $m$ can be chosen independently of $Z$ and $p$, so for an ample line bundle, $\mathcal{L}^{\otimes m}$ is very ample for *all* sufficiently large $m$.

Kodaira vanishing enters the classical proof of [Proposition 6](#prop6){: data-lid="hld30" } in a different way. There one passes to the blow-up $\pi: \widetilde{X} \rightarrow X$ at $p$ and $q$ and applies vanishing to a line bundle whose twist has been lowered by the exceptional divisor. The sheaf whose cohomology must vanish is then again a line bundle, which reduces the problem to the form of [Proposition 1](#prop1){: data-lid="467qy" }. One can go further and ask not only that $\mathcal{L}^{\otimes m}$ be very ample but also that the embedding it defines be projectively normal. Conditions for this can be obtained by verifying the surjectivity of the multiplication map

$$S^\mu H^0(X, \mathcal{L}^{\otimes m}) \rightarrow H^0(X, \mathcal{L}^{\otimes \mu m})$$

Here the necessary vanishing, together with a concrete range of $m$, is supplied by the Castelnuovo–Mumford regularity of [§Cohomology of Projective Space, §§Regularity](/en/math/algebraic_varieties/cohomology_of_projective_spaces#regularity){: data-lid="orywe" }. Such vanishing guarantees that higher cohomology does not obstruct the generation of sections, which makes it possible to measure quantitatively how rich a linear system is.


## Kodaira Embedding Theorem

The most famous application of Kodaira vanishing is the Kodaira embedding theorem. Since it takes us somewhat into the realm of complex manifolds, we introduce it only briefly. A compact complex manifold $X$ is a *Kähler manifold* if it carries a Riemannian metric, a symplectic form, and a complex structure that are mutually compatible. A Hermitian metric $h$ on a line bundle $\mathcal{L}$ determines a curvature form $\Theta_h$, and $\mathcal{L}$ is called *positive* if $\frac{i}{2\pi}\Theta_h$ is a positive definite $(1,1)$-form. We then have the following.

::: Proposition 6 (Kodaira embedding)
Let $X$ be a compact Kähler manifold and $\mathcal{L}$ a positive line bundle. Then $\mathcal{L}^{\otimes k}$ is very ample for sufficiently large $k$; in particular, $\mathcal{L}$ is an ample line bundle. Hence $X$ is a projective variety.
:::

This proposition can thus be used to show that a Kähler manifold is a projective variety.

---

**References**

**[Hart]** R. Hartshorne, *Algebraic Geometry*, Graduate Texts in Mathematics, Springer, 1977.  
