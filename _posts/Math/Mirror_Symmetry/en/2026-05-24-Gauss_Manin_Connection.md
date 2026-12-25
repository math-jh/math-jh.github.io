---
title: "Gauss-Manin Connection"
description: "We define the Gauss-Manin connection and the B-model connection on the B-side. We also discuss volume forms on Landau-Ginzburg models and oscillating integrals."
excerpt: "Oscillating integrals and the B-model connection"

categories: [Math / Mirror Symmetry]
permalink: /en/math/mirror_symmetry/gauss-manin_connection
sidebar: 
    nav: "mirror_symmetry-en"

date: 2026-05-24
weight: 5
translated_at: 2026-10-03T15:15:05+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-10-22T07:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In this post, we examine in detail the $D$-module isomorphism asserted in [§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="qcy8y" }. This requires looking at both the A-side and the B-side. Since the A-side was already covered to some extent in [\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 7](/en/math/symplectic_geometry/quantum_cohomology#def7){: data-lid="9rb24" }, we first examine the B-side, namely oscillating integrals and the Gauss-Manin system. 

## Landau-Ginzburg Model and Volume Form

First, we need to set the stage for the B-model. As we saw in [§Mirror Symmetry: An Overview, ⁋Definition 4](/en/math/mirror_symmetry/overview#def4){: data-lid="wafnp" }, the space $\check{X}$ in a Landau-Ginzburg model $(\check{X}, W_q)$ is usually an algebraic torus $(\mathbb{C}^\ast)^N$ or a subvariety of it, and $W_q$ is a holomorphic function parametrized by the *quantum parameter* $q = (q_1, \ldots, q_r) \in (\mathbb{C}^\ast)^r$. Here $r$ is the dimension of the *complexified Kähler moduli* of the A-side mirror $X$, which for a Fano variety is given by

$$r = \rank \operatorname{Pic}(X) = \dim_\mathbb{C} H^2(X; \mathbb{C})$$

To define oscillating integrals on $\check{X}$, we first need a holomorphic volume form $\omega$.

On a compact (in algebraic geometry, complete) space with nontrivial canonical bundle, a holomorphic top form cannot be nowhere vanishing, so to obtain a volume form we must remove the bad points by hand. That is, we view $\check{X}$ as an open subset $\check{X} = Y \setminus D$ of some smooth projective variety $Y$, and choose the divisor $D$ on $Y$ so that it absorbs exactly the bad locus of a rational section of $\mathcal{K}_Y$. Specifically, if we take an effective representative $D \geq 0$ of the anti-canonical class $-K_Y$ (that is, $D \sim -K_Y$), then $\mathcal{K}_Y \otimes \mathcal{O}_Y(D) \cong \mathcal{O}_Y$ is trivial, so there exists a nowhere vanishing global section

$$\Omega\in H^0(Y, \mathcal{K}_Y\otimes \mathcal{O}_Y(D))$$

Viewed as a rational section of $\mathcal{K}_Y$, it satisfies $\divisor(\Omega)=-D$, so $\omega=\Omega\vert_{\check{X}}$ is exactly the volume form we want. This generalizes the construction[^1] in which one removes from a smooth complete toric variety the boundary divisor $D=\sum_\rho D_\rho$, which represents the anti-canonical class, and forms the canonical volume form

$$\omega = d\log \rchi^{m_1} \wedge \cdots \wedge d\log \rchi^{m_N}$$

on the complement. Abstracting the ambient data $(Y, D)$ for which this construction works, we arrive at the following notion of a log Calabi-Yau pair.

::: Definition 1
Let $Y$ be a smooth projective variety and let $D \subseteq Y$ be a reduced SNC divisor ([\[Toric Geometry\] §Logarithmic Differential Forms on Toric Varieties, ⁋Definition 5](/en/math/toric_geometry/logarithmic_differentials#def5){: data-lid="gqq7g" }). The pair $(Y, D)$ is called a *log Calabi-Yau pair* if $K_Y + D \sim 0$. In this case, the non-vanishing volume form $\omega=\Omega\vert_{\check{X}}$ obtained by the construction above is called the *canonical holomorphic volume form* of the log CY pair. 
:::

Geometrically, choosing $\omega$ through a nowhere vanishing global section of $\mathcal{K}_Y\otimes \mathcal{O}_Y(D)\cong \mathcal{O}_Y$ as above is the same as choosing a trivialization $\Omega^N_Y(\log D)\cong\mathcal{O}_Y$. In particular, when $\check{X}=(\mathbb{C}^\ast)^N$, the canonical volume form with respect to the standard affine coordinates $\x_i$ is

$$\omega = \frac{\dd{\x_1} \wedge \cdots \wedge \dd{\x_N}}{\x_1 \cdots \x_N} = d\log \x_1 \wedge \cdots \wedge d\log \x_N$$

## Lefschetz thimble

An oscillating integral is an honest integral, obtained by integrating an actual function along an actual integration path. Specifically, the *oscillating integral* of a superpotential $W_q$ along a path $\Gamma$ called a *Lefschetz thimble* is defined by

$$\mathcal{I}_\Gamma(q,z)=\int_\Gamma e^{W_q/z}\omega$$

Here $\omega$ is the volume form on $\check{X}$ defined above, $q$ is the quantum parameter parametrizing $W_q$, and $z$ is a spectral parameter which, as in the Dubrovin connection, interpolates between the limit $z\rightarrow 0$ and the region away from it. For now, regard $z$ as fixed at a suitable value. For the integral to be well defined, the exponent $W_q/z$ must tend to $-\infty$ along the integration path $\Gamma$, so that the integrand dies off.

To this end, for each point $p\in \Crit(W_q)$, we call the cycle

$$\Gamma_p := \left\{ x(0) \in \check{X} \middle\vert \lim_{t \rightarrow -\infty} x(t) = p, \lim_{t \rightarrow +\infty} \Real \left(\frac{W_q(x(t))}{z}\right) = -\infty \right\}$$

a *Lefschetz thimble*. Here $x(t)$ is a negative gradient flow line of $\Real(W_q/z)$, so $\Gamma_p$ is the unstable manifold of $p$. ([\[Symplectic Geometry\] §Morse Theory and Stationary Phase Approximation, ⁋Definition 14](/en/math/symplectic_geometry/morse_stationary_phase#def14){: data-lid="mn6r9" }) It is known that if $W_q$ is of Morse type, $\Gamma_p$ forms a cycle of real dimension $N$ ([\[Symplectic Geometry\] §Morse Theory and Stationary Phase Approximation, ⁋Proposition 15](/en/math/symplectic_geometry/morse_stationary_phase#prop15){: data-lid="uty75" }). By the ring isomorphism $\Jac(W_q) \cong QH^\ast(X)$ discussed in [§Mirror Symmetry: An Overview](/en/math/mirror_symmetry/overview){: data-lid="cevbm" }, the number of critical points is exactly $\dim_\mathbb{C} H^\ast(X, \mathbb{C})$. The Lefschetz thimbles $\{\Gamma_p\}_{p \in \Crit(W_q)}$ corresponding to these critical points form a $\mathbb{C}$-basis of the *$N$th rapid decay homology*

$$H_N(\check{X}, \{\Real(W_q/z) \ll 0\}; \mathbb{C})$$

To describe the rapid decay homology $H_\ast(\check{X}, \{\Real(W_q/z) \ll 0\}; \mathbb{C})$, consider the *rapid decay zone*

$$S_z=\{x \in \check{X} \mid \Real(W_q(x)/z) \ll 0\}$$

consisting of the points at which $\Real(W_q/z)$ is sufficiently small. We take the $n$-chains $\sigma$ whose boundary $\partial \sigma$ lies in $S_z$, and set the chains lying entirely in $S_z$ to zero in the quotient. More rigorously, we set

$$S_z^M=\{x \in \check{X} \mid \Real(W_q(x)/z) <-M\}$$

and consider the relative singular homology $H_n(\check{X}, S_z^M; \mathbb{C})$. The set $S_z^M$ of course depends on $M$, but it is known that this relative homology stabilizes as $M$ grows, and we define the rapid decay homology to be this stable value.

This also gives some idea of the role of $z$. As $z\rightarrow 0$, $e^{W_q/z}$ oscillates rapidly with the phase of $W_q$, so the dominant contribution to the integral comes only from the point of stationary phase, that is, from near $p$. Since we know that on the B-side the mirror symmetry statement is about the critical points of $W_q$, the role of $z$ is clear.

Note, however, that $z$ is really a complex parameter, not a real one. If the argument of $z$ changes, the real part must be taken with $W_q$ rotated accordingly, so the definition of $\Gamma_p$ above changes slightly. The basis given by the Lefschetz thimbles thus itself changes as $z$ varies. The same is true of the Dubrovin connection on the A-side, although we did not mention it explicitly in that post: the connections $\nabla^z$ also vary with $z$. We simply did not pay attention to this, and viewing them over $\mathbb{C}^\ast$ reveals a richer structure. In short, the stationary phase asymptotics as $z \rightarrow 0^+$ are only one slice of this structure, and we will keep the data over all of $\mathbb{C}^\ast$.

We summarize the discussion so far as follows.

::: Definition 2
Consider a Landau-Ginzburg model $(\check{X}, W_q)$ and a holomorphic volume form $\omega$ on it. For a fixed Lefschetz thimble $\Gamma_p$, we define the *oscillating integral* along $\Gamma_p$ by

$$\mathcal{I}_{\Gamma_p}(q, z) := \int_{\Gamma_p} e^{W_q / z} \omega$$

where the Lefschetz thimble $\Gamma_p$ is chosen so that it can be continuously isotoped as $q$ and $z$ vary.
:::

As $(q,z)$ varies, the critical point moves and the thimble is deformed along with it; requiring that $\Gamma_p$ can be continuously isotoped ensures that this deformation is continuous. In other words, we parallel transport the cycle as the parameters $(q,z)$ vary, and this will be the basis for the Gauss-Manin connection defined shortly. 

As mentioned above, since $e^{W_q/z}$ oscillates rapidly with the phase of $W_q$, the dominant contribution to the integral comes only from near the points where the phase is stationary, that is, near the critical points. The following proposition restates [\[Symplectic Geometry\] §Morse Theory and Stationary Phase Approximation, ⁋Proposition 16](/en/math/symplectic_geometry/morse_stationary_phase#prop16){: data-lid="jbsvn" } in our setting.

::: Proposition 3 (Stationary phase asymptotic)
Let $p$ be a non-degenerate critical point of $W_q$ and let $\Gamma_p$ be the Lefschetz thimble passing through it. Then as $z \rightarrow 0^+$, we have

$$\mathcal{I}_{\Gamma_p}(q, z) \sim (2\pi z)^{N/2} \frac{e^{W_q(p)/z}}{\sqrt{\det(-\Hess_p(W_q))}} \big(1 + O(z)\big)$$

Here $N = \dim_\mathbb{C} \check{X}$, and $\Hess_p$ is the Hessian at $p$ with respect to holomorphic coordinates $y$ near $p$ in which $\omega$ is the standard volume form $\dd{y_1}\wedge\cdots\wedge\dd{y_N}$. The branch of $\sqrt{}$ is determined by the orientation of $\Gamma_p$.
:::

The key step of the proof is to use [\[Symplectic Geometry\] §Morse Theory and Stationary Phase Approximation, ⁋Theorem 6](/en/math/symplectic_geometry/morse_stationary_phase#thm6){: data-lid="ts49d" } to reduce $W_q$ to a quadratic form near $p$ and then apply Gaussian integration. What matters for us is that as $z \rightarrow 0^+$, the oscillating integral is completely determined by the *local data at each critical point*, namely the critical value $W_q(p)$ and the Hessian determinant. In particular, from the viewpoint of the mirror symmetry isomorphism $\Jac(W_q) \cong QH^\ast(X_\Sigma)$, the critical values $\{ W_q(p) \}$ are interpreted on the A-side as the *canonical coordinates* of quantum cohomology.

## Gauss-Manin Connection

To track the $(q, z)$-dependence of oscillating integrals, we introduce the *Gauss-Manin connection* $\nabla^{GM}$. To define it, we must first fix the vector bundle on which it lives. We take the space $B=(\mathbb{C}^\ast)^r\times \mathbb{C}^\ast$ of parameters $(q,z)$ as the base manifold. To each base point $(q, z) \in B$ we assign as fiber the *rapid decay relative cohomology*

$$\mathcal{H}_{(q, z)} := H^N(\check{X}, \{ \Real(W_q/z) \ll 0 \}; \mathbb{C})$$

which is the dual of the rapid decay homology defined above, and we consider the resulting family

$$\{\mathcal{H}_{(q, z)}\}_{(q, z) \in B}$$

The essential feature of an element of the fiber at $(q,z)$ is that, as a cohomology class, it pairs with elements of rapid decay homology to give a number. Since the Lefschetz thimbles form a basis of rapid decay homology, [Definition 2](#def2){: data-lid="j8afh" } suggests taking $[e^{W_q/z}\omega]$ as the natural form of a representative for elements of this cohomology. 

It is known that if $W_q$ is of Morse type, this family defines a vector bundle $\mathcal{H}$ over $B$. The fibers fit together well precisely because we chose the Lefschetz thimbles so that they can be continuously isotoped with $(q,z)$. That is, when a cycle $\Gamma$ moves continuously with $(q, z)$, the cohomology class paired with it can be parallel transported so as to *follow along*, and this parallel transport, expressed as a connection, is the *Gauss-Manin connection*.

::: Definition 4 (Gauss-Manin connection)
The *Gauss-Manin connection* $\nabla^{GM}$ on the vector bundle $\mathcal{H} \rightarrow (\mathbb{C}^\ast)^r \times \mathbb{C}^\ast$ is the flat connection uniquely determined by the following condition.

> A section $\mathbf{s}: (q, z) \mapsto [\alpha(q, z)] \in \mathcal{H}_{(q,z)}$ is *$\nabla^{GM}$-flat* if and only if, for *any* family of cycles $\{\Gamma(q, z)\}$ continuously isotoped in the sense explained right after [Definition 2](#def2){: data-lid="ojmda" }, the *period*
> 
> $\Pi_\Gamma(q, z) := \int_{\Gamma(q, z)} \alpha(q, z)$
> 
> is a locally constant function of $(q, z)$.
:::

As mentioned above, an element of the cohomology fiber $\mathcal{H}_{(q,z)}$ is completely determined by its integral pairing with cycles in the dual rapid decay homology, and in the local system structure above, the canonical identification between fibers is exactly the dual of the parallel transport of cycles. Therefore, to check whether a section of the bundle is locally constant under this identification, it suffices to check whether its pairings with all parallel transported cycles are locally constant, and these pairings are precisely the periods. A short computation shows that $\nabla^{GM}$ is uniquely determined in this way, and that it is flat.

At the level of representative forms, $\nabla^{GM}$ is computed as follows.

::: Proposition 5
On the class $[e^{W_q/z} \omega] \in \mathcal{H}_{(q,z)}$, the Gauss-Manin connection acts by

$$\nabla^{GM}_{\partial_{q_i}} [e^{W_q/z} \omega] = \left[\frac{\partial_{q_i} W_q}{z} e^{W_q/z} \omega\right],\qquad \nabla^{GM}_{z \partial_z}[e^{W_q/z} \omega] = \left[-\frac{W_q}{z} e^{W_q/z} \omega\right]$$
:::

::: Proof
At the cochain level, the chain rule gives

$$\partial_{q_i} \left(e^{W_q/z} \omega\right) = \frac{\partial_{q_i} W_q}{z} e^{W_q/z} \omega,\qquad z\partial_z \left(e^{W_q/z} \omega\right) = -\frac{W_q}{z} e^{W_q/z} \omega$$

since $\omega$ is independent of $q, z$. The connection $\nabla^{GM}$ is well defined because changing the cocycle representative only adds a coboundary, that is, because $\dd{(e^{W_q/z}\beta)} = e^{W_q/z}(\dd{\beta} + z^{-1} \dd{W_q} \wedge \beta)$ is exact for every $(N-1)$-form $\beta$. The flatness $[\nabla^{GM}_{\partial_{q_i}}, \nabla^{GM}_{\partial_{q_j}}] = 0$ is immediate from the commutativity of partial derivatives.
:::

## B-model connection

To allow a direct comparison with the A-model Dubrovin connection $\nabla^z$ of [§Dubrovin Connection, ⁋Definition 1](/en/math/mirror_symmetry/dubrovin_connection#def1){: data-lid="9zxab" }, we define the *B-model connection* by rescaling the Gauss-Manin connection by $z$.

::: Definition 6 (B-model connection)
We define the *B-model connection* $\nabla^z_B$ on $\mathcal{H}$ by

$$\nabla^z_B := z\nabla^{GM}$$

:::

Explicitly, applying the B-model connection to the frame $[e^{W_q/z}\omega]$ and using [Proposition 5](#prop5){: data-lid="1w2bv" }, we obtain

$$\nabla^z_{B, \partial_{q_i}}[e^{W_q/z}\omega] = \partial_{q_i} W_q \cdot [e^{W_q/z}\omega],\qquad \nabla^z_{B, z\partial_z}[e^{W_q/z}\omega] = -W_q \cdot [e^{W_q/z}\omega]$$

Since the rescaling absorbs the factor $1/z$ in [Proposition 5](#prop5){: data-lid="7ptbo" }, in the limit $z \rightarrow 0$ the connection 1-form of the B-model connection becomes exactly multiplication by $\partial_{q_i} W_q$ on cohomology classes. This parallels what we saw in [§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="oi5ma" }: it is the same phenomenon by which, for the Frobenius manifold $M\times \mathbb{C}^\ast$, letting $z\rightarrow 0$ recovers the product structure of the Frobenius algebra.

The formulas above are statements about cohomology classes. To compute with them concretely, we pair them with arbitrary Lefschetz thimbles (that is, with a basis of rapid decay homology) and evaluate the actual integrals. The result is

$$z \partial_{q_i}\mathcal{I}_\Gamma = \int_\Gamma \partial_{q_i}W_q\cdot e^{W_q/z} \omega,\qquad z^2 \partial_z\mathcal{I}_\Gamma = -\int_\Gamma W_q\cdot e^{W_q/z} \omega \tag{$\ast$}$$

The right-hand sides of ($\ast$), however, are not of the form in [Definition 2](#def2){: data-lid="ukqwy" }. To deal with this, we must allow integrands of the more general form $f e^{W_q/z}\omega$, as long as $f$ does not break the decay condition of rapid decay homology. Since $\lvert e^{W_q/z}\rvert = e^{\Real(W_q/z)}$ decays exponentially to $0$ near the boundary of the thimble $\Gamma$, any $f$ of at most polynomial growth can be controlled, so the natural function space is the space $\mathcal{O}(\check{X})$ of regular functions. 

The problem is that the space of regular functions is infinite-dimensional (as a vector space), so we cannot add all of them. To resolve this, we observe that when the pairing is defined by period integrals, its value depends only on the cohomology class. Indeed, suppose that $f, g \in \mathcal{O}(\check{X})$ define the same cohomology class, that is, $(f-g)\cdot e^{W_q/z}\omega = \dd{\alpha}$ for some rapid decay form $\alpha$. Then Stokes' theorem gives

$$\int_\Gamma (f-g)\cdot e^{W_q/z}\omega = \int_\Gamma \dd{\alpha} = \int_{\partial\Gamma}\alpha = 0$$

so the value of $\mathcal{I}^f_\Gamma$ depends only on the cohomology class $[f\cdot e^{W_q/z}\omega] \in \mathcal{H}_{(q,z)}$ of $f$. The space of unknowns we need to deal with is thus in effect not $\mathcal{O}(\check{X})$ but $\mathcal{H}_{(q,z)}$, and the problem is resolved as long as $\mathcal{H}_{(q,z)}$ is finite-dimensional. This is indeed the case: if $W_q$ is of Morse type, the rapid decay homology $H_N(\check{X}, S_z;\mathbb{C})$ has the thimble basis $\{[\Gamma_p]\}_{p\in\Crit(W_q)}$ and is dual to $\mathcal{H}_{(q,z)}$, so

$$\dim_\mathbb{C}\mathcal{H}_{(q,z)} = \lvert\Crit(W_q)\rvert$$

There is another natural basis of $\mathcal{H}_{(q,z)}$, namely the one coming from $\Jac(W_q)$. Consider the natural map

$$\Jac(W_q) \rightarrow \mathcal{H}_{(q,z)},\qquad T \mapsto [T\cdot e^{W_q/z}\omega]$$

A dimension count shows that this is an isomorphism, so a basis $\{T_a\}$ of $\Jac(W_q)$ yields a basis

$$\bigl\{ e_a := [T_a e^{W_q/z}\omega] \bigr\}_{a=0,\ldots,\mu-1}$$

of $\mathcal{H}_{(q,z)}$. We now have a basis $\{e_a\}$ on the rapid decay cohomology side and a basis $\{[\Gamma_p]\}_{p=0,\ldots,\mu-1}$ on the rapid decay homology side (with thimbles indexed by critical points), and using these we can define the *period matrix*

$$\mathcal{I}^a_p(q, z) := \langle e_a, [\Gamma_p]\rangle = \int_{\Gamma_p} T_a e^{W_q/z} \omega$$

In terms of this matrix, ($\ast$) takes the following form.

::: Proposition 7 (Fundamental solution matrix)
In the setup above, define the multiplication matrices in $\Jac(W_q)$ by

$$T_a\cdot \partial_{q_i}W_q = \sum_b (M_i)^a_b T_b,\qquad T_a\cdot W_q = \sum_b E^a_b T_b\quad\text{in }\Jac(W_q)$$

Then the period matrix $\mathcal{I} = (\mathcal{I}^a_p)$ satisfies the closed ODE system

$$z \partial_{q_i}\mathcal{I}^a_p = \sum_b (M_i)^a_b \mathcal{I}^b_p,\qquad z^2 \partial_z\mathcal{I}^a_p = -\sum_b E^a_b \mathcal{I}^b_p$$

In particular, $\mathcal{I}$ is an invertible matrix-valued function, and is a *fundamental solution matrix* of the B-model connection $\nabla^z_B$ trivialized by the frame $\{e_a\}_a$.
:::

More concretely, the basis $\{f^p\}\subseteq\mathcal{H}_{(q,z)}$ dual to $\{[\Gamma_p]\}$ consists of *horizontal sections* of $\nabla^z_B$ by [Definition 4](#def4){: data-lid="l69xc" }, and the change of basis in $\mathcal{H}$ between the non-flat frame $\{e_a\}$ and the flat frame $\{f^p\}$ is precisely

$$e_a = \sum_p \mathcal{I}^a_p f^p,\qquad f^p = \sum_a (\mathcal{I}^{-1})^p_a e_a$$

Therefore the rows of $\mathcal{I}^{-1}$ are the horizontal sections of $\nabla^z_B$ expressed in the frame $\{e_a\}$, and $\mathcal{I}$ itself encodes all the data of $\nabla^z_B$. The mirror theorem, which we treat in the next post, asserts that this fundamental solution matrix $\mathcal{I}$ coincides with the fundamental solution ($J$-function) of the quantum cohomology $D$-module on the A-side. 

## Example: Oscillating integral of $\mathbb{P}^n$

::: Example 8 ($X = \mathbb{P}^n$)
By [§Mirror Symmetry: An Overview, ⁋Definition 4](/en/math/mirror_symmetry/overview#def4){: data-lid="cqgb3" }, the Hori-Vafa mirror of $\mathbb{P}^n$ is given by

$$\check{X} = (\mathbb{C}^\ast)^n,\qquad W_q = \x_1 + \cdots + \x_n + \frac{q}{\x_1 \cdots \x_n},\qquad \omega = \frac{\dd{\x_1} \wedge \cdots \wedge \dd{\x_n}}{\x_1 \cdots \x_n}$$

To find the critical points, we differentiate and set

$$\partial_{\x_i}W_q =1 - \frac{1}{\x_i}\frac{q}{\x_1\cdots \x_n} = 0$$

Since this must hold for all $i$, all the $\x_i$ must take the same value. The critical points are therefore the points $x_\zeta$ given by $x_i = \zeta q^{1/(n+1)}$ ($i=1,\ldots,n$), where $\zeta$ is an $(n+1)$th root of unity. In terms of the Jacobi ring, the equations for the critical points give

$$\Jac(W_q) \cong \mathbb{C}[\x, \x^{-1}] / (\x^{n+1} - q)$$

and from the computation of $x$ above, we can take the $\x^a$ as a basis of $\Jac(W_q)$. In the Jacobi ring, we have

$$\partial_qW_q = \x^{-n} = \x/q,\qquad W_q = n\x + q\cdot\x/q = (n+1)\x$$

so the multiplication matrices are

$$M_q = \begin{pmatrix} 0 & 1/q & & & \\ & 0 & 1/q & & \\ & & \ddots & \ddots & \\ & & & 0 & 1/q \\ 1 & & & & 0\end{pmatrix},\qquad E = (n+1)qM_q$$

By [Proposition 7](#prop7){: data-lid="lnpcd" }, the period matrix $\mathcal{I}^a_p(q,z)$ satisfies

$$z\partial_q\mathcal{I}^a_p = \sum_b (M_q)^a_b\mathcal{I}^b_p$$

so for each $a<n$ we have

$$z\partial_q\mathcal{I}_p^a=\frac{1}{q}\mathcal{I}_p^{a+1}$$

and hence $\mathcal{I}_p^n=(qz\partial_q)^n \mathcal{I}_p^0$. Combining this with the equation

$$z\partial_q\mathcal{I}_p^n=\mathcal{I}_p^0$$

obtained from the first column, we find that $\mathcal{I}_p^0$ satisfies the ODE of order $(n+1)$

$$(z\partial_q)\bigl(qz\partial_q\bigr)^n \mathcal{I}^0_p = \mathcal{I}^0_p$$

This is the quantum differential equation of $\mathbb{P}^n$, identical to the hypergeometric ODE satisfied by the A-side $J$-function. As for the stationary phase asymptotics, the coordinates in which $\omega$ is the standard volume form are $u_i = \log\x_i$, so the Hessian in [Proposition 3](#prop3){: data-lid="7757y" } must be computed with respect to $u$. At $x_\zeta$, the matrix $\partial_{u_i}\partial_{u_j} W_q$ has diagonal entries $2x_\zeta$ and off-diagonal entries $x_\zeta$, so with $\mathbf{1} := (1,\ldots,1)^\top$ we have

$$\Hess_{x_\zeta}(W_q) = x_\zeta\bigl(I_n + \mathbf{1}\mathbf{1}^\top\bigr),\qquad \det \Hess_{x_\zeta}(W_q) = (n+1) (\zeta q^{1/(n+1)})^{n}$$

Since the critical value is $W_q(x_\zeta) = (n+1) \zeta q^{1/(n+1)}$, it follows from [Proposition 3](#prop3){: data-lid="8s6tr" } that

$$\mathcal{I}_{\Gamma_{x_\zeta}}(q, z) \sim (2\pi z)^{n/2} \frac{\exp\bigl((n+1) \zeta q^{1/(n+1)}/z\bigr)}{\sqrt{(n+1)(-\zeta q^{1/(n+1)})^{n}}} (1 + O(z))$$

:::

---

**References**

**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[MS]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.

---

[^1]: Here $m_1, \ldots, m_N$ is a $\mathbb{Z}$-basis of the character lattice $M$ ([\[Toric Geometry\] §Logarithmic Differential Forms on Toric Varieties, ⁋Proposition 13](/en/math/toric_geometry/logarithmic_differentials#prop13){: data-lid="c34qh" }).
