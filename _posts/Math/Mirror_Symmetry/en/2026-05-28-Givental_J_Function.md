---
title: "Givental J-function and Mirror Theorem"
description: "We define the Givental J-function and prove its properties as a fundamental solution of the quantum differential equation. We also cover the I-function, the mirror theorem, and the extension to the big J-function."
excerpt: "The fundamental solution of the QDE and the I-function"

categories: [Math / Mirror Symmetry]
permalink: /en/math/mirror_symmetry/givental_j_function
sidebar: 
    nav: "mirror_symmetry-en"

date: 2026-05-28
weight: 6
translated_at: 2026-07-14T10:30:02+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-22T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Dubrovin Connection, §§D-module](/en/math/mirror_symmetry/dubrovin_connection#d-module){: data-lid="5xb2j" }, we showed that the quantum differential equation (QDE) on the quantum cohomology side has a $\dim_\mathbb{C} H^\ast(X)$-dimensional space of flat sections as its solution space, and announced that its fundamental solution is captured explicitly by *Givental's $J$-function*. Meanwhile, in [§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="9t8qb" }, we saw that on the B-side, the period matrix $\mathcal{I}^a_p$ forms the fundamental solution matrix of the B-model connection $\nabla^z_B$. The mirror theorem we announced will ultimately take the form of the statement that the fundamental solution captured by the A-side $J$-function and the B-side period matrix are fundamental solutions of the same $D$-module. This post fills in the missing A-side of that claim.

## Descendant Gromov-Witten invariant

Before defining the $J$-function, let us briefly review the *descendant* invariants used throughout this post ([\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Definition 2](/en/math/symplectic_geometry/gromov_witten#def2){: data-lid="hpa7f" }), adapted to the notation of this post. On the moduli space of genus $0$, $(n+1)$-marked, class $\beta$ stable maps

$$\overline{\mathcal{M}}_{0, n+1}(X, \beta)$$

there are, for each marked point $i$, an evaluation map $\ev_i: \overline{\mathcal{M}}_{0, n+1}(X, \beta) \rightarrow X$ and a universal cotangent line bundle $\mathbb{L}_i$. Intuitively, $\mathbb{L}_i$ is obtained by gluing together the cotangent lines at the $i$-th marked points over the moduli space, and its first Chern class

$$\psi_i := c_1(\mathbb{L}_i) \in H^2(\overline{\mathcal{M}}_{0, n+1}(X, \beta))$$

is called the *$\psi$-class*.

::: Definition 1 (Descendant Gromov-Witten invariant)
For arbitrary cohomology classes $\gamma_i \in H^\ast(X)$ and $k_i \geq 0$, the *descendant Gromov-Witten invariant* is defined by

$$\left\langle \tau_{k_1}(\gamma_1), \ldots, \tau_{k_{n+1}}(\gamma_{n+1})\right\rangle_{0, n+1, \beta} := \int_{[\overline{\mathcal{M}}_{0, n+1}(X, \beta)]^{\mathrm{vir}}} \prod_{i=1}^{n+1} \psi_i^{k_i} \smile \ev_i^\ast \gamma_i$$

When $k_i = 0$, it is called a *primary* invariant; if at least one $k_i \geq 1$, it is called a *gravitational descendant*.
:::

The language is slightly more sophisticated because we are working with moduli spaces, but intuitively the Chern class on a stack means essentially the same thing as that of an ordinary line bundle: it measures how twisted $\mathbb{L}_i$ is over the moduli space. More concretely, given a $2$-cycle $\Sigma$ in the moduli base, the pairing of $\psi_i$ with this cycle

$$\int_\Sigma \psi_i\in \mathbb{Z}$$

records the monodromy action, that is, how much $\mathbb{L}_i$ is twisted before being glued back to the original fiber when it is carried once around $\Sigma$. In the simplest case, this value being $1$ means that the restriction of $\mathbb{L}_i$ to $\Sigma$ has degree $1$; more intuitively, we can think of the phase factor, that is, the monodromy, as concentrated at a single virtual point on $\Sigma$ and picked up each time we pass through that point. Of course, there is freedom in choosing this point, but it corresponds exactly to the choice of a representative of the cohomology class $\psi_i$. More generally, then, $\int_\Sigma\psi_i$ being $n$ amounts to placing $n$ such points.

It is well known that these $n$ points can in fact be thought of as the intersections of $\Sigma$ with the boundary divisors of the moduli space, that is, the loci where the source curve degenerates. In this way, $\psi_i$ can be thought of as carrying information about the degeneration of the source curve.

It is then clear that in [Definition 1](#def1){: data-lid="tlyw3" }, the factors $\psi_i^{k_i}$ determine the degeneration of the source curve, while $\ev_i^\ast\gamma_i$ determines the incidence condition on the target. The latter simply says that the image of the $i$-th marked point $p_i$ passes through $\gamma_i$. The former is somewhat less intuitive, so let us spell out its meaning.

We have seen above that $\psi_i$ can essentially be represented as a sum of degenerations of the source curve. More concretely, suppose the source curve degenerates into two components, splitting the marked points $1,\ldots, n$ into $S$ and $S^c$, and let $D_S$ be the corresponding boundary divisor. Here we assume $i\in S$, and call the component containing $i$ the *tail*. Since three points are needed to make $\mathbb{P}^1$ stable, both $S$ and $S^c$ must contain at least two points.

Intuitively, $\psi_i$ can be thought of as the sum $\sum_{i\in S} D_S$ of boundary divisors arising in this manner, but as it stands this counts the same cohomology class multiple times, so a reference choice is needed to eliminate the redundancy. That is, we fix $j,k$ and use them, together with the nodal point, to kill the automorphisms of the $\mathbb{P}^1$ corresponding to $S^c$.

{% diagram Math/Mirror_Symmetry/Givental_J_Function-1.svg width="19.54em" alt="A general source curve in the boundary divisor D_S" %}

::: Proposition 2 (Genus 0 Topological Recursion Relation)
For three fixed distinct indices $i,j,k$ of $\{1, \ldots, n\}$ ($n\geq 4$), the $\psi$-class $\psi_i$ is given by the following sum of boundary divisors:

$$\psi_i=\sum_{\substack{S \subseteq \{1, \ldots, n\} \\ i \in S, j, k \notin S, \lvert S\rvert \geq 2}} D_S \in H^2(\overline{\mathcal{M}}_{0, n})$$

:::

::: Proof
When $n = 4$, we have $\overline{\mathcal{M}}_{0,4} \cong \mathbb{P}^1$, and $\psi_i$ is a point class of degree $1$. This is linearly equivalent to the unique boundary divisor $D_{\{i, l\}}$ separating $i$ from $j, k$ ($l$ is the fourth index), so it agrees with the right-hand side for $n = 4$. For general $n$, consider the forgetful morphism $\pi: \overline{\mathcal{M}}_{0,n} \rightarrow \overline{\mathcal{M}}_{0,4}$ that keeps only $i, j, k$ and one other point. Comparing cotangent line classes, we find that $\psi_i$ differs from $\pi^\ast \psi_i$ by the boundary where $i$ is separated from $j, k$; applying this repeatedly yields the boundary sum on the right-hand side. This is a standard fact about $\overline{\mathcal{M}}_{0,n}$ ([CK, §10]).
:::

For a given target $X$, the above formula can also be carried over to the moduli space of stable maps $\overline{\mathcal{M}}_{0, n}(X, \beta)$ by pulling back along the forgetful morphism $\overline{\mathcal{M}}_{0, n}(X, \beta) \rightarrow \overline{\mathcal{M}}_{0, n}$.

We can now understand $\psi_i^{k_i}$ more clearly. From the viewpoint above, $\psi_i^{k_i}$ simply represents a degenerate cycle in which the part corresponding to the marked point $p_i$ degenerates $k_i$ times and so lies on a tail. A descendant GW invariant can therefore be thought of as a virtual count of stable maps satisfying two conditions simultaneously: *target incidence* and *depth-$k_i$ tail degeneration of the source*.

To handle all these gravitational invariants at once, we consider the formal geometric series

$$\frac{1}{z - \psi} = \frac{1}{z}\cdot\frac{1}{1 - \psi/z} = \sum_{k \geq 0} z^{-k-1}\psi^k$$

For example, inserting the $\psi$ class only into the last factor gives

$$\begin{aligned}\left\langle \gamma_1, \ldots, \gamma_n, \frac{\gamma_{n+1}}{z - \psi}\right\rangle_{0, n+1, \beta}&=\left\langle \gamma_1, \ldots, \gamma_n, \sum_{k \geq 0} z^{-k-1}\psi^k\gamma_{n+1}\right\rangle_{0, n+1, \beta}=\sum_{k\geq 0}z^{-k-1}\left\langle \gamma_1, \ldots, \gamma_n, \psi^k\gamma_{n+1}\right\rangle_{0, n+1, \beta}\\&=\sum_{k \geq 0} z^{-k-1} \left\langle \gamma_1, \ldots, \gamma_n, \tau_k(\gamma_{n+1})\right\rangle_{0, n+1, \beta}\end{aligned}$$

so all the descendant invariants are captured at once, with the one at depth $k$ appearing as the coefficient of $z^{-k-1}$. For now this is just a way of packaging the infinite sum on the right-hand side, but once we introduce the $J$-function in the next section, we will see that the $z$ on the right-hand side also acquires a specific meaning.

## Introduction of the $J$-Function

We now introduce the $J$-function using the gravitational invariants discussed above. Consider a smooth projective variety $X$, a homogeneous basis $\{ T_a \}_{a=0,\ldots,s}$ of $H^\ast(X, \mathbb{C})$ ($T_0 = 1$), and its Poincaré dual basis $\{ T^a \}$. To simplify notation, let $\{ T_a \}_{a=1,\ldots,r}$ be the part of the basis lying in $H^2$. Then the flat coordinates $t^a$ and Novikov variables $q_a := e^{t^a}$ ($a = 1, \ldots, r$) introduced in [§Dubrovin Connection, §§D-module](/en/math/mirror_symmetry/dubrovin_connection#d-module){: data-lid="bn8vu" } are defined. For convenience, setting

$$t_{(2)} := \sum_{b=1}^r t^b T_b$$

we have $q^\beta = e^{t_{(2)} \cdot \beta}$. The Dubrovin connection was defined by

$$\nabla^z = \partial + z^{-1}\mathcal{C}$$

but in this post, to match signs with the oscillating integral side, we consider its *dual Dubrovin connection*

$$\nabla^{z, \vee} := \nabla^{-z} = \partial - z^{-1}\mathcal{C}$$

and the horizontal section equation of this connection

$$z q_a\partial_{q_a} s = T_a \qtimes s \qquad (a = 1, \ldots, r)\tag{$\ast$}$$

To solve this equation, we first look at the limit $z\rightarrow \infty$. As $z\rightarrow\infty$, the $z^{-1}\mathcal{C}$ term vanishes and the connection degenerates to the standard differential $\partial$, so the leading-order horizontal section of ($\ast$) is a horizontal section of $\partial$, that is, a constant section independent of $q$. More generally, a solution whose correction terms vanish in the limit $z\rightarrow \infty$ has the form

$$s=s_0+\frac{s_1}{z}+\frac{s_2}{z^2}+\cdots$$

and we have just seen that the $0$-th order term $s_0$ can be taken to be a constant section. Substituting

$$s=1+\frac{s_1}{z}+\frac{s_2}{z^2}+\cdots$$

directly into ($\ast$), we can then find the $s_i$ recursively. Specifically, we expand both sides of ($\ast$) in powers of $z$. Since $s_0$ is constant, the left-hand side is

$$z \cdot \sum_k z^{-k} q_a\partial_{q_a} s_k = \sum_k z^{-k} q_a\partial_{q_a} s_{k+1}$$

and the right-hand side is $\sum_k z^{-k} T_a\qtimes s_k$, so comparing the coefficients of each $z^{-k}$ yields the general recursion

$$q_a\partial_{q_a} s_{k+1} = T_a \qtimes s_k \qquad (a = 1, \ldots, r, k \geq 0)$$

At the first step $k = 0$ of the recursion, we have $T_a \qtimes 1 = T_a$, so $q_a\partial_{q_a} s_1 = T_a$ holds without any quantum correction. Integrating both sides with respect to $q_a$ gives

$$s_1=t_{(2)} + C_1,\qquad C_1\in H^\ast(X)$$

The interesting case is $k=1$, where quantum corrections first appear. In the recursion formula

$$q_a\partial_{q_a} s_2 = T_a \qtimes t_{(2)}=T_a\qtimes \left(\sum_{b=1}^r t^b T_b\right)$$

the right-hand side now contains, in addition to the classical cup product $T_a\smile t_{(2)}$, the quantum correction

$$\sum_{\beta \neq 0} q^\beta \sum_c \left(\sum_{b=1}^r t^b \langle T_a, T_b, T^c\rangle_{0, 3, \beta}\right) T_c$$

Since $T_b \in H^2$, applying the result of [\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Proposition 4](/en/math/symplectic_geometry/gromov_witten#prop4){: data-lid="oad7k" }

$$\langle T_a, T_b, T^c\rangle_{0, 3, \beta} = (T_b \cdot \beta)\langle T_a, T^c\rangle_{0, 2, \beta}$$

gives

$$T_a \qtimes t_{(2)} = T_a \smile t_{(2)} + \sum_{\beta \neq 0} q^\beta (t_{(2)} \cdot \beta) \sum_c \langle T_a, T^c\rangle_{0, 2, \beta} T_c$$

We now integrate this with respect to $q_a$. The antiderivative of the classical part $T_a \smile t_{(2)}$ is $(t_{(2)})^2/2$, which can be directly verified using $q_a\partial_{q_a} = \partial_{t^a}$:

$$\partial_{t^a}\bigl((t_{(2)})^2/2\bigr) = \partial_{t^a}\left(\frac{1}{2}\sum_{b, c} t^b t^c T_b \smile T_c\right) = \sum_c t^c T_a \smile T_c = T_a \smile t_{(2)}$$

The antiderivative of the quantum part can be found $\beta$ by $\beta$ using the relation $q_a\partial_{q_a} q^\beta = (T_a \cdot \beta) q^\beta$ coming from $q^\beta = e^{t_{(2)}\cdot \beta}$. For each $\beta$, the result is an $H^\ast(X)$-valued correction determined by the factor $q^\beta$ and the *primary* GW invariants (descendant invariants without $\psi$-class insertions) $\langle T_a, T^c\rangle_{0, 2, \beta}$. Thus $s_2$ is the sum of the classical part $(t_{(2)})^2/2$ and this quantum correction. In the higher degrees $z^{-k}$ ($k \geq 2$), the same recursion successively accumulates *gravitational descendants* of the form $\tau_{k-1}(T_a)$. As we will see below, collecting the solutions forced in this way gives the fundamental solution matrix of ($\ast$), and the $J$-function simply collects the $T^0$-components of these solutions explicitly into a single row.

::: Definition 3
The (small) *Givental $J$-function* $J_X: (\mathbb{C}^\ast)^r \times \mathbb{C}^\ast \rightarrow H^\ast(X)$ of $X$ is defined by

$$J_X(q, z) := e^{t_{(2)}/z}\left( 1 + \sum_{\substack{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}} \\ \beta \neq 0}} \sum_{a=0}^s q^\beta \left\langle \frac{T_a}{z(z - \psi)} \right\rangle_{0, 1, \beta} T^a \right)$$
:::

Here $H_2(X, \mathbb{Z})_{\mathrm{eff}}$ is the set of effective curve classes (defined in [\[Symplectic Geometry\] §Quantum Cohomology, §§Novikov Ring](/en/math/symplectic_geometry/quantum_cohomology#novikov-ring){: data-lid="dzj23" }), over which $\beta$ ranges, and each $\beta \neq 0$ contributes to the instanton correction of degree $q^\beta$.

Since we have already verified that

$$\left\langle \gamma_1, \ldots, \gamma_n, \frac{\gamma_{n+1}}{z - \psi}\right\rangle_{0, n+1, \beta}=\sum_{k \geq 0} z^{-k-1} \left\langle \gamma_1, \ldots, \gamma_n, \tau_k(\gamma_{n+1})\right\rangle_{0, n+1, \beta}$$

the above $J$-function can be expanded as

$$J_X(q, z) = e^{t_{(2)}/z}\left(\mathbf{1} + \sum_{\substack{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}} \\ \beta \neq 0}}\sum_{a = 0}^s \sum_{k \geq 0} q^\beta z^{-k-2} \langle\tau_k(T_a)\rangle_{0, 1, \beta} T^a\right)$$

Thus, this function can essentially be thought of as a generating function obtained by attaching the single marked point descendant invariants

$$\bigl\{\langle\tau_k(T_a)\rangle_{0, 1, \beta}\bigr\}_{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}} \setminus \{0\}, a = 0, \ldots, s, k \geq 0}$$

to the Novikov parameter $q^\beta$, the spectral parameter $z^{-k-2}$, and the cohomology basis elements $T^a$.

Note that while the descendant invariants we defined above generally involve multiple marked points,

$$\left\langle \tau_{k_1}(\gamma_1), \ldots, \tau_{k_{n+1}}(\gamma_{n+1})\right\rangle_{0, n+1, \beta}$$

only invariants with a single marked point enter the formula above. These make sense because $\beta\neq 0$: the target is then large enough to guarantee stability regardless of the stability of the source. They suffice essentially because we are primarily considering deformations in the $H^2$ direction, that is, small quantum cohomology.

More concretely, we already saw in [\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Proposition 4](/en/math/symplectic_geometry/gromov_witten#prop4){: data-lid="0c0wa" } that inserting a divisor $D\in H^2(X)$ into a Gromov-Witten invariant has the effect of multiplying it by $D\cdot \beta$. Expanding this as a power series, we saw that including the $H^2$ direction amounts to nothing more than multiplying by $e^{t_{(2)}\cdot \beta}$, that is, reparametrizing the Novikov variable as $q^\beta \mapsto e^{t_{(2)}\cdot \beta}q^\beta$. In [Definition 3](#def3){: data-lid="j60mv" }, we also multiplied the $T_a/(z-\psi)$ term by an additional $z^{-1}$,[^1] and once this $z$-shift is taken into account, the overall factor in front of the $J$-function becomes $e^{t_{(2)}/z}$. With all the dependence on the $H^2$ direction absorbed into $e^{t_{(2)}/z}$ and the Novikov variable, the Gromov-Witten information is concentrated at the one remaining marked point, so it suffices to look at invariants with a single marked point.

Recall that our motivation for introducing the $J$-function was to find the fundamental solution of the QDE ($\ast$). In [§Dubrovin Connection, §§D-module](/en/math/mirror_symmetry/dubrovin_connection#d-module){: data-lid="0sgqy" }, we saw that the A-model $D$-module is a bundle with fiber $H^\ast(X)$ at each point $(q, z)$ of the base $M_A = (\mathbb{C}^\ast)^r \times \mathbb{C}^\ast_z$, that the connection 1-form $\mathcal{C}_a = T_a \qtimes -$ on it is an endomorphism of this fiber, and that its solutions are precisely the horizontal sections of ($\ast$). The solution space is $\dim_\mathbb{C}H^\ast(X)$-dimensional, and solving the equation with the $T_a$ as initial values gives exactly all of the solutions. This process yields the following fundamental solution matrix.

::: Proposition 4 (A-side fundamental solution matrix)
Define the endomorphism $S(q, z) \in \End(H^\ast(X))$ by the matrix elements

$$\eta\bigl(T_a, S(q,z)T_b\bigr) := \eta(T_a, T_b) + \sum_{\beta \neq 0} q^\beta \left\langle \frac{T_a}{z - \psi}, T_b \right\rangle_{0, 2, \beta}$$

where $\eta$ is the Poincaré pairing. Moreover, regarding $e^{t_{(2)}/z}$ as the endomorphism acting by cup product, let $\mathcal{S}(q, z)$ be the adjoint of $e^{t_{(2)}/z}S(q, z)$ with respect to $\eta$; that is, $\eta\bigl(\mathcal{S}(q, z)x, y\bigr) = \eta\bigl(x, e^{t_{(2)}/z}S(q, z)y\bigr)$. Then the following hold. 

1. *(Flat section property)* For any $\gamma \in H^\ast(X)$,
   
   $$z q_a\partial_{q_a} \bigl(e^{t_{(2)}/z}S(q,z)\gamma\bigr) = e^{t_{(2)}/z}S(q,z)\bigl(T_a \qtimes \gamma\bigr)\qquad (a = 1, \ldots, r)$$

   In particular, each column $\mathcal{S}(q, z) T_b$ of $\mathcal{S}(q, z)$ is a horizontal section of the dual small Dubrovin connection $\nabla^{z, \vee}$, and $\mathcal{S}$ is the fundamental solution matrix of ($\ast$).
2. *($J$ = $T^0$ row)* We have $J_X(q, z) = e^{t_{(2)}/z} S(q, z) T_0$. That is, each component $\eta(T_b, J_X) = \eta\bigl(\mathcal{S}(q, z)T_b, T_0\bigr)$ of $J_X$ is the $T^0$-component of the horizontal section $\mathcal{S}(q, z)T_b$, and $J_X$ forms the row of $\mathcal{S}$ collecting these.
:::

::: Proof
We first show that substituting $T_b = T_0 = 1$ into the second argument in the defining equation of $S$ yields $J_X = e^{t_{(2)}/z}S(q, z)T_0$. Throughout this post we follow the convention $1/(z - \psi) = \sum_{k \geq 0} z^{-k-1}\psi^k$, and accordingly take the correction term in the divisor equation with a $+$ sign (some of the literature uses $1/(z + \psi)$ with the opposite sign). The 2-point descendant in the definition now has $T_0 = 1$ inserted, and expanding it as a geometric series gives

$$\left\langle \frac{T_a}{z - \psi}, 1\right\rangle_{0, 2, \beta} = \sum_{k \geq 0} z^{-k-1}\langle \tau_k(T_a), 1\rangle_{0, 2, \beta}$$

Applying [\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Proposition 3](/en/math/symplectic_geometry/gromov_witten#prop3){: data-lid="1slnq" } to each term, we have

$$\langle \tau_k(T_a), 1\rangle_{0, 2, \beta} = \langle \tau_{k-1}(T_a)\rangle_{0, 1, \beta}$$

for all $k\geq 1$. For $k = 0$, there is no $\psi$ to lower, so the right-hand side of the string equation is an empty sum and the term $\langle T_a, 1\rangle_{0, 2, \beta} = 0$ ($\beta \neq 0$) vanishes (this is none other than the fact that a marked point evaluating the fundamental class does not contribute when $\beta \neq 0$). Thus the degree of the power series shifts down by one, and we get

$$\sum_{k \geq 1} z^{-k-1}\langle \tau_{k-1}(T_a)\rangle_{0, 1, \beta} = \sum_{m \geq 0} z^{-m-2}\langle \tau_m(T_a)\rangle_{0, 1, \beta} = \left\langle \frac{T_a}{z(z - \psi)}\right\rangle_{0, 1, \beta}$$

This is precisely the term appearing in the small $J$ formula of [Definition 3](#def3){: data-lid="rydx7" }, and multiplying this by the prefactor $e^{t_{(2)}/z}$ gives $J_X = e^{t_{(2)}/z} S(q, z) T_0$. This is the origin of the additional $z^{-1}$ that may have appeared somewhat awkward in [Definition 3](#def3){: data-lid="xcnad" }.

We now show the first result. Setting $\tilde{T}_c := e^{t_{(2)}/z}T_c$, we have by definition

$$\eta\bigl(T_c, e^{t_{(2)}/z}S(q,z)\gamma\bigr) = \eta(\tilde{T}_c, \gamma) + \sum_{\beta \neq 0} q^\beta \left\langle \frac{\tilde{T}_c}{z - \psi}, \gamma \right\rangle_{0, 2, \beta}$$

When we apply $z q_a\partial_{q_a}$ to this, $e^{t_{(2)}/z}$ produces the cup product with $T_a$ and $q^\beta$ produces $z(T_a \cdot \beta)$; by [\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Proposition 4](/en/math/symplectic_geometry/gromov_witten#prop4){: data-lid="kvm71" }, in the terms with $\beta \neq 0$ the sum of these two equals $z$ times the 2-point invariant with $T_a$ inserted at a third marked point. That is, applying $z q_a\partial_{q_a}$ to the right-hand side gives

$$\eta(\tilde{T}_c, T_a \smile \gamma) + \sum_{\beta \neq 0} q^\beta \left\langle \frac{z\tilde{T}_c}{z - \psi}, \gamma, T_a \right\rangle_{0, 3, \beta}$$

Since $z/(z - \psi) = 1 + \psi/(z - \psi)$, the net effect of $z q_a\partial_{q_a}$ is to insert $T_a$ at one point and, through the factor of $z$, to lower the degree of $\psi$ in $1/(z - \psi)$ at the distinguished marked point by one. The part corresponding to $1$ consists of primary 3-point invariants, so together with the cup product in the first term it forms exactly $\eta(\tilde{T}_c, T_a \qtimes \gamma)$.

In the remaining terms, this lowered $\psi$ can be decomposed into a sum of boundary divisors $\sum_S D_S$ using [Proposition 2](#prop2){: data-lid="86lym" } (more precisely, the version of [Proposition 2](#prop2){: data-lid="7czpj" } that retains the target), with the two marked points carrying $\gamma$ and $T_a$ fixed. On each $D_S$, the source curve splits into two components, with effective class split as $\beta = \beta_1 + \beta_2$, and the diagonal class $\sum_e T_e \otimes T^e$ is inserted at the node between them. The newly inserted $T_a$ lies on the same component as $\gamma$ and gives the 3-point invariant $\langle \gamma, T_a, T^e\rangle_{0, 3, \beta_2}$, namely the structure constant expressing $T_a \qtimes \gamma$ in the basis. The other component carries the distinguished marked point and, together with $T_e$ at the node, gives the $\beta_1$ part $\langle \tilde{T}_c/(z - \psi), T_e\rangle_{0, 2, \beta_1}$ of $S(q, z)$. For this component, which has only the distinguished marked point and the node, to be stable, we need $\beta_1 \neq 0$. Thus, summing over all $e$ and all splittings $\beta = \beta_1 + \beta_2$, the remaining terms become $\sum_{\beta_1 \neq 0} q^{\beta_1}\langle \tilde{T}_c/(z - \psi), T_a \qtimes \gamma\rangle_{0, 2, \beta_1}$, and adding the previous part we obtain

$$z q_a\partial_{q_a} \eta\bigl(T_c, e^{t_{(2)}/z}S(q,z)\gamma\bigr) = \eta\bigl(\tilde{T}_c, S(q, z)(T_a \qtimes \gamma)\bigr) = \eta\bigl(T_c, e^{t_{(2)}/z}S(q,z)(T_a \qtimes \gamma)\bigr)$$

Finally, since $QH^\ast(X)$ is a Frobenius algebra, $T_a \qtimes$ is self-adjoint with respect to $\eta$, so taking the adjoint of the equation above shows that $z q_a\partial_{q_a}\bigl(\mathcal{S}(q, z)x\bigr) = T_a \qtimes \bigl(\mathcal{S}(q, z)x\bigr)$ for any $x \in H^\ast(X)$. As we will see below, the classical limit of $S$ is $\id$, so $\mathcal{S}$ is invertible, and hence its columns form a basis of the solution space of ($\ast$). The component expression in the second result follows directly from the definition of $\mathcal{S}$.
:::

Since all $q^\beta$ terms vanish as $q\rightarrow 0$, the classical limit of $S$ is $\id$. On the A-side, this can be thought of as a consequence of the fact that the classical limit of the quantum cup product is the ordinary cup product.

[Proposition 4](#prop4){: data-lid="z6qjz" } shows that the $J$-function is more than a mere package of enumerative data: it forms a row of the fundamental solution matrix $\mathcal{S}$ on the A-model side (specifically, the row collecting the $T^0$-component of each horizontal section). This is the exact counterpart of the fact that the period matrix $\mathcal{I}$ in [§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="j6twp" } forms the fundamental solution matrix of $\nabla^z_B$ trivialized by the frame $\{e_a\}$.

In particular, when $H^\ast(X)$ is generated by $H^2(X)$, such as when $X = \mathbb{P}^n$ or for most toric Fano varieties, this single row $J$, namely the $T_0$ column of $e^{t_{(2)}/z}S(q, z)$, in fact determines all of $\mathcal{S}$. Indeed, putting $\gamma = T_0$ into the first equation of [Proposition 4](#prop4){: data-lid="tbw2f" } gives $z q_a\partial_{q_a} J = e^{t_{(2)}/z}S(q, z)T_a$, and applying this repeatedly, we find that the derivatives of $J$ are $e^{t_{(2)}/z}S(q, z)$ applied to the quantum products $T_{a_1} \qtimes \cdots \qtimes T_{a_k}$ of $H^2$ classes, plus correction terms with positive powers of $z$ coming from derivatives of the structure constants. When $H^\ast(X)$ is generated by $H^2$, these quantum products run through all $T_b$ as a basis of cohomology, so the remaining columns $e^{t_{(2)}/z}S(q, z) T_b$, and hence the whole adjoint $\mathcal{S}$, are recovered from derivatives of $J$. This justifies the fact that our *Mirror theorem* in [Conjecture 5](#conj5){: data-lid="bm9fg" } makes a claim only about the single row $J$.

This calculation is also related to the treatment of the integration constants that arose when we repeatedly integrated ($\ast$) above: $\mathcal{S}$ in [Proposition 4](#prop4){: data-lid="tp9qj" } collects the solutions for which these integration constants are set to $0$ in every degree. That is, it is the fundamental solution chosen so that, once the components coming from $t_{(2)}$ are separated off as $e^{t_{(2)}/z}$, all remaining corrections in $S$ have only instanton degrees $q^\beta$ with $\beta \neq 0$, and we therefore obtain the classical limit above as $q \rightarrow 0$.

## Mirror theorem

We have now constructed the A-side fundamental solution matrix $\mathcal{S}$ ([Proposition 4](#prop4){: data-lid="91det" }) and the B-side period matrix $\mathcal{I}$ ([§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="pmkrs" }) independently of each other. One of the insights of the mirror theorem is precisely that the two matrices coincide.

::: misc Conjecture 5 (Mirror theorem, $J$-function form) {#conj5}
For a mirror pair $(X, \check{X})$, the components of the $J$-function of $X$ in the cohomology basis $\{T^b\}$ are given by oscillating integrals of the frame element $e_0$ corresponding to the $T_0 = 1$ normalization, that is, of $e^{W_q/z}\omega$ itself. In other words,

$$J_X(q, z) = \sum_b J_b(q, z) T^b,\qquad J_b(q, z) \propto \mathcal{I}^0_{\Gamma_b}(q, z) = \int_{\Gamma_b} e^{W_q/z}\omega$$

holds up to normalization for suitable linear combinations $\Gamma_b$ of Lefschetz thimbles. Here the right-hand side is the $a = 0$ row of the period matrix $\mathcal{I}^a_p$ introduced in [§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="bsfx2" }.
:::

[Conjecture 5](#conj5){: data-lid="o1kl2" } above is one of the strongest expressions of mirror symmetry: it says that all A-side descendant Gromov-Witten invariants are recovered from B-side period integrals. In particular, the classical version of ring-level mirror symmetry $QH^\ast(X) \cong \Jac(W_q)$ is recovered at leading order as $z\rightarrow 0$. Specifically, the $z \rightarrow 0$ stationary phase asymptotics ([§Gauss-Manin Connection, ⁋Proposition 3](/en/math/mirror_symmetry/gauss-manin_connection#prop3){: data-lid="57wes" }) expand into a sum over the critical points of $W_q$, and the leading-order critical values $\{W_q(p)\}$ recover the canonical coordinates of quantum cohomology.

This claim is not merely a repetition of [§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="elv3y" }. To prove it, we must first show that the QDE satisfied by the $J$-function ([Proposition 4](#prop4){: data-lid="nka6z" }) and the Gauss-Manin system satisfied by the period matrix ([§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="bz0fa" }) define the same $D$-module; this is the content of [§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="l6n5r" }. We must then verify that when the $J$-function, i.e., the $T^0$ row of the matrix $\mathcal{S}$, is mapped to the $e_0$ row under the isomorphism of [§Dubrovin Connection, ⁋Conjecture 4](/en/math/mirror_symmetry/dubrovin_connection#conj4){: data-lid="3rjq3" }, each of its components is mapped not to an arbitrary linear combination of thimble periods, but specifically to the oscillating integral over a particular integral cycle $\Gamma_b$. This requires the additional claim that the *integral structures* on the two sides match; these are given on the A-side by the lattice defined by $K$-theory and the $\hat{\Gamma}$-class, and on the B-side by the lattice generated by Lefschetz thimbles.

For Calabi-Yau hypersurfaces in toric varieties, this was proven by Givental and Lian-Liu-Yau. For toric Fano varieties, our main object of interest, the *$I = J$* theorem in the next section provides an explicit and computable form of this claim.

## Givental's Mirror Theorem

For toric Fano varieties, the B-side oscillating integral can be computed in an explicit *hypergeometric* form. The object defined in this way is the *$I$-function*, which serves as the toric mirror counterpart of the $J$-function.

::: Definition 6 (Givental's $I$-function)
Let $X$ be a smooth projective toric Fano variety, $D_1, \ldots, D_m$ the toric divisors, and $\beta \in H_2(X, \mathbb{Z})$ an effective curve class. The *$I$-function* of $X$ is defined by

$$I_X(q, z) := e^{t_{(2)}/z} \sum_{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}}} q^\beta \prod_{i=1}^m \frac{\prod_{k=-\infty}^{0} (D_i + kz)}{\prod_{k=-\infty}^{D_i \cdot \beta}(D_i + kz)}$$
:::

The formal infinite products down to $-\infty$ cancel exactly between the numerator and the denominator, so this is in fact a well-defined expression that reduces to a finite product (or its inverse) depending on the sign of $D_i \cdot \beta$. The product is determined entirely by the toric divisors $D_i$ and the intersection numbers $D_i \cdot \beta$, and these carry the same information as the *charge matrix* $Q = (Q_{ji}) \in \Mat_{r \times m}(\mathbb{Z})$ of $X$ introduced in [§Mirror Symmetry: An Overview, ⁋Definition 1](/en/math/mirror_symmetry/overview#def1){: data-lid="e3y4h" }.

Let $X$ be a smooth projective toric variety, and consider the short exact sequence

$$0 \rightarrow H_2(X, \mathbb{Z}) \xrightarrow{\ \iota\ } \mathbb{Z}^m \xrightarrow{\ e_i \mapsto v_i\ } \mathbb{Z}^n \rightarrow 0$$

Here $m$ is the number of rays, and $\mathbb{Z}^n$ is the cocharacter lattice. That is, $H_2$ is identified with the set of relations among the rays

$$\{(a_i)_i \in \mathbb{Z}^m \mid \sum_i a_i v_i = 0\}$$

By definition, the rows of the charge matrix are $r$ such relations, so it contains exactly the information of a basis of $H_2(X, \mathbb{Z})$. That is, the preimages $\beta_j=\iota^{-1}(Q_{j\bullet})$ of the rows $(Q_{j\bullet})$ in $\mathbb{Z}^m$ form a basis of $H_2(X, \mathbb{Z})$. In this setting, intersecting with the toric divisor $D_i$ simply reads off the $i$-th coordinate of $\beta=(a_i)_i$, so $D_i\cdot\beta_j=Q_{ji}$.

The formula for $I_X$ originates in oscillating integrals on the Hori-Vafa mirror $\check{X}$ of $X$. More precisely, expanding the integrals $\int_{\Gamma_b}e^{W_q/z}\omega$ over the cycles $\Gamma_b$ of [Conjecture 5](#conj5){: data-lid="la0me" } in terms of the charge data and combining them into a single cohomology-valued function gives exactly $I_X$. That is, $I_X$ is nothing more than an explicit expression for the $e_0$ row of the period matrix $\mathcal{I}$ of [§Gauss-Manin Connection, ⁋Proposition 7](/en/math/mirror_symmetry/gauss-manin_connection#prop7){: data-lid="q9q6n" }. We defer the detailed expansion to [Example 8](#ex8){: data-lid="1uav0" }, and first translate this into a claim about the $J$-function.

::: Proposition 7 (Givental's mirror theorem)
If $X$ is a smooth projective toric Fano variety, then its $I$-function and $J$-function satisfy the relation

$$J_X(\tau(q), z) = I_X(q, z)$$

Here $\tau(q)$ is the mirror map defined from the asymptotic expansion of the $I$-function:

$$I_X(q, z) = 1 + \tau(q)/z + O(z^{-2})$$
:::

For the proof, let us look at each side in turn. As seen in [Proposition 4](#prop4){: data-lid="hrtk6" }, the components of $J_X$ are the $T^0$-components of the horizontal sections of the small QDE ($\ast$), while $I_X$ is the hypergeometric function given explicitly by the charge data in [Definition 6](#def6){: data-lid="gr46f" }. The key to the proof is to verify directly that the components of this explicit $I_X$ are solutions of the same $D$-module as those of $J_X$, that is, solutions of the differential equation obtained by writing ($\ast$) for the $T^0$-component. If $X$ is toric Fano, then $H^\ast(X)$ is generated by $H^2(X)$, so ($\ast$) reduces to a differential equation for a single component of $I_X$. Applying $z q_a\partial_{q_a}$ directly to the hypergeometric product of $I_X$, we can confirm that each factor of the product satisfies this equation term by term. Moreover, both $I_X$ and $J_X$ have the normalization $1 + O(z^{-1})$ as $z \rightarrow \infty$. The differential equation above and the form of the hypergeometric product show that $I_X$ is a combination of derivatives of $J_X$ at some point $\tau$ with polynomials in $z$ as coefficients, and the only such combination with this normalization is $J_X(\tau, z)$ itself. Here $\tau = \tau(q)$ is read off from the $z^{-1}$ coefficient, so we obtain $J_X(\tau(q), z) = I_X(q, z)$. We will carry out the concrete calculation for $X = \mathbb{P}^n$. ([Example 8](#ex8){: data-lid="0i1tk" })

Note that the mirror map is well-defined thanks to the Fano property of $X$. If $X$ is Fano, then $-K_X \cdot \beta > 0$ for every non-zero effective curve class $\beta$, so all $q^\beta$ corrections appear only in degrees $z^{-1}$ and below. The $z^0$ term of $I_X$ is therefore exactly $1$ ($I_X = 1 + O(z^{-1})$), and $\tau(q)$ can be read off from the $z^{-1}$ coefficient. More generally, in the *semi-positive* case where $-K_X$ is merely nef, directions with $-K_X \cdot \beta = 0$ produce a correction $I_0(q) \neq 1$ in degree $z^0$, and the relation is modified to $J_X(\tau(q), z) = I_X(q, z)/I_0(q)$.

In a similar vein, consider the case where the Fano index of $X$ is at least $2$. Here, the *Fano index* $r_X$ is the largest positive integer such that $-K_X = r_X H$ for some $H \in \Pic(X)$. In this case $H = -K_X / r_X$ is also ample, so $H \cdot \beta \geq 1$ for any non-zero effective curve class $\beta$, and thus

$$-K_X \cdot \beta = r_X (H \cdot \beta) \geq 2$$

so that all $q$-dependent corrections are pushed to degrees $z^{-2}$ and below. As a result, no $q$-correction remains in the mirror map $\tau(q)$, and $J_X(q, z) = I_X(q, z)$ holds directly without a coordinate change. The space $\mathbb{P}^n$ ($-K = (n+1)H$, Fano index $n+1 \geq 2$) in [Example 8](#ex8){: data-lid="n85pz" } below is such a case.

::: Example 8 ($X = \mathbb{P}^n$)
The fan of $\mathbb{P}^n$ is the normal fan of the standard simplex, with $n+1$ rays

$$v_0 = -e_1 - \cdots - e_n,\qquad v_i = e_i\quad (i = 1, \ldots, n)$$

([\[Toric Geometry\] §Definition of Toric Varieties, ⁋Example 10](/en/math/toric_geometry/toric_varieties#ex10){: data-lid="lln8e" }). The toric divisors are $D_0, \ldots, D_n$, corresponding to the respective coordinate hyperplanes; since they are all linearly equivalent, they define a single hyperplane class $H\in H^2(\mathbb{P}^n)$. Furthermore, the cohomology computation of $\mathbb{P}^n$ showed that this hyperplane class generates the entire cohomology of $\mathbb{P}^n$.

Let us now work out, for $\mathbb{P}^n$, the data entering the $I$-function formula of [Definition 6](#def6){: data-lid="z1y4k" }. First, since $H^2(\mathbb{P}^n)$ is generated by $H$ alone, we have $t_{(2)} = tH$, and the Novikov variable is given by $q = e^t$. That is, $t = \ln q$, and we can write $e^{t_{(2)}/z} = e^{H \ln q / z}$.

Next, the effective curve classes are the non-negative multiples $\beta = d H^\vee$ ($d \geq 0$) of the line class $H^\vee$, so $q^\beta = q^d$. Moreover, on $\mathbb{P}^n$, all $n+1$ toric divisors $D_0, \ldots, D_n$ ([\[Toric Geometry\] §Torus-Invariant Divisors and Line Bundles, ⁋Example 11](/en/math/toric_geometry/toric_divisors#ex11){: data-lid="wg0d3" }) satisfy $D_i \cdot \beta = H \cdot d H^\vee = d$. Substituting this, the infinite products down to $-\infty$ cancel, and each factor reduces to

$$\frac{\prod_{k=-\infty}^{0}(D_i + kz)}{\prod_{k=-\infty}^{D_i \cdot \beta}(D_i + kz)} = \frac{\prod_{k=-\infty}^{0}(H + kz)}{\prod_{k=-\infty}^{d}(H + kz)} = \frac{1}{\prod_{j=1}^{d}(H + jz)}$$

Since there are $n+1$ such factors, one for each toric divisor, we raise this to the $(n+1)$-st power to obtain the $I$-function

$$I_{\mathbb{P}^n}(q, z) = e^{H \ln q /z} \sum_{d \geq 0} \frac{q^d}{\prod_{j=1}^d (H + jz)^{n+1}}$$

Since $H^{n+1} = 0$, we can expand the denominator terms $(H + jz)^{-(n+1)}$ as power series in $z^{-1}$ and Taylor-expand $e^{H\ln q/z}$. Grouping by degree then gives the expansion

$$I_{\mathbb{P}^n}(q, z) = 1 + \frac{H \ln q}{z} + \frac{(H \ln q)^2}{2 z^2} + \cdots + q \frac{1}{(H+z)^{n+1}} + \cdots$$

Since $-K_{\mathbb{P}^n} = (n+1) H$, the Fano index of $\mathbb{P}^n$ is $n+1 \geq 2$. In the expansion above, the $q$-dependent corrections (the $q^d$ terms with $d \geq 1$) appear only in degrees $z^{-(n+1)}$ and below, so the $z^{-1}$ coefficient of $I_{\mathbb{P}^n}$ is just the $H \ln q$ (namely $t_{(2)}$) coming from the prefactor. Therefore, as discussed immediately after [Proposition 7](#prop7){: data-lid="1122m" }, the mirror map is the identity, and we must have

$$J_{\mathbb{P}^n}(q, z) = I_{\mathbb{P}^n}(q, z)$$

Let us verify this directly.

The B-side calculation was largely done in [§Gauss-Manin Connection, ⁋Example 8](/en/math/mirror_symmetry/gauss-manin_connection#ex8){: data-lid="9ozqh" }. There we saw that, for the fundamental solution matrix $\mathcal{I}_p^a(q,z)$ of $\mathbb{P}^n$, the first component $\mathcal{I}_p^0(q,z)$ of the vector corresponding to the Lefschetz thimble basis $\Gamma_p$ must satisfy the equation

$$(z\partial_q)(qz\partial_q)^n\mathcal{I}_p^0=\mathcal{I}_p^0 \tag{$\ast\ast$}$$

We now show that the above $I$-function with $H=0$ satisfies this equation. According to ($\ast$), applying $qz\partial_q$ is the same as taking the quantum product with $H$, and this corresponds exactly to computing the $\mathcal{I}_p^a$ inductively from $\mathcal{I}_p^0$ on the B-side. Showing that the two are solutions of the same ODE when $H=0$ therefore completes the verification of [Proposition 7](#prop7){: data-lid="kughb" }.

When $H=0$, the prefactor in the product formula of [Definition 6](#def6){: data-lid="8ebju" } becomes $e^0 = 1$ and each factor becomes $(H + jz) \mapsto jz$, so we obtain

$$\Phi_0(q, z) := I_{\mathbb{P}^n}(q, z)\big\vert_{H=0} = \sum_{d \geq 0} \frac{q^d}{(d!)^{n+1}z^{(n+1)d}}$$

Let us check directly that this $\Phi_0$ satisfies ($\ast\ast$). Applying $qz\partial_q$ brings down a factor of $d$ in each term and multiplies it by $z$, so

$$(qz\partial_q)^n\Phi_0 = \sum_{d\geq 0}\frac{d^n q^d}{(d!)^{n+1}z^{(n+1)d - n}},$$

and applying $z\partial_q$ brings down $d$ once more and shifts $d$ to $d - 1$, so that

$$(z\partial_q)(qz\partial_q)^n\Phi_0 = \sum_{d \geq 1}\frac{d^{n+1}q^{d-1}}{(d!)^{n+1}z^{(n+1)d - n - 1}} = \sum_{d' \geq 0}\frac{(d'+1)^{n+1}q^{d'}}{((d'+1)!)^{n+1}z^{(n+1)d'}} = \Phi_0$$

holds exactly.

The stationary phase aspect of [Conjecture 5](#conj5){: data-lid="f93ro" } was also already computed in [§Gauss-Manin Connection, ⁋Example 8](/en/math/mirror_symmetry/gauss-manin_connection#ex8){: data-lid="ahx9a" }, but we omit it here since it lies slightly outside the main focus of this post.
:::

This example shows mirror symmetry realized not as an abstract isomorphism, but as the concrete coincidence of two hypergeometric series. For a general toric Fano variety, a similar explicit calculation proceeds from the charge matrix, and in all such cases the $I = J$ theorem of [Proposition 7](#prop7){: data-lid="ou3u9" } provides a practical verification of mirror symmetry.

## Extension to Big Quantum Cohomology

The small $J$-function treated so far was the fundamental solution for the small quantum $D$-module of [§Dubrovin Connection, §§D-module](/en/math/mirror_symmetry/dubrovin_connection#d-module){: data-lid="vmh1u" }, whose base consists of deformations only in the $H^2$ directions. As we saw earlier in the same post, the Dubrovin connection itself is actually defined on big quantum cohomology, whose base consists of deformations in all of $H^\ast(X)$, and the small version is its specialization to the $H^2$ directions. The $J$-function can be upgraded in the same way, and the result is the *big $J$-function*.

To set up the big version, we need the general deformation parameter $t = \sum_{a=0}^s t^a T_a$ of $H^\ast(X)$. As seen in [§Dubrovin Connection, §§D-module](/en/math/mirror_symmetry/dubrovin_connection#d-module){: data-lid="i1yoq" }, the big quantum product $\star_t$ for an arbitrary $t \in H^\ast(X)$ determines the connection $1$-form of the Dubrovin connection by $\mathcal{C}_\alpha = T_\alpha \star_t -$. Its dual horizontal section equation is

$$z\partial_{t^a} s = T_a \star_t s\qquad (a = 0, 1, \ldots, \dim_\mathbb{C} H^\ast(X) - 1)$$

and this is the *big QDE*, which extends ($\ast$) of the small case to all directions of $H^\ast$.

::: Definition 9 (Big $J$-function)
The *big Givental $J$-function* $J_X^{\mathrm{big}}: H^\ast(X) \times \mathbb{C}^\ast \rightarrow H^\ast(X)$ of $X$ is defined by

$$J_X^{\mathrm{big}}(t, z) := 1 + \frac{t}{z} + \sum_{\substack{\beta \in H_2(X, \mathbb{Z})_{\mathrm{eff}}, n \geq 0 \\ (\beta, n) \neq (0, 0), (0, 1)}} \sum_{a=0}^s \frac{Q^\beta}{n!} \left\langle \frac{T_a}{z(z - \psi)}, t, \ldots, t \right\rangle_{0, n+1, \beta} T^a$$

Here $Q^\beta$ is a Novikov variable independent of $t$. The class $T_a/(z(z-\psi))$ is inserted at the first marked point (i.e., the pullback of $T_a$ together with $\psi^k$ of all degrees in generating function form), and $t \in H^\ast(X)$ is inserted at each of the remaining $n$ marked points, for a total of $n+1$ marked points.
:::

That the components of the big $J$-function are the $T^0$-components of the horizontal sections of the big QDE follows by the same argument as in the small version, [Proposition 4](#prop4){: data-lid="ah3k7" }. The small $J$-function is recovered as the specialization of the big $J$-function to $t = t_{(2)} \in H^2(X)$. For the terms with $\beta=0$, we have $\langle \tau_{n-2}(T_a), t_{(2)},\ldots,t_{(2)}\rangle_{0,n+1,0}=\int_X T_a t_{(2)}^n$ for $n\geq 2$, so together with $1+t_{(2)}/z$ they form $e^{t_{(2)}/z}$. For the terms with $\beta\neq 0$, applying the divisor equation (with its descendant correction term) $n$ times to the $H^2$ insertions turns the $t_{(2)}$ insertions into the factor $(t_{(2)} \cdot \beta)^n$ and $\psi$-shift corrections. The former sum to $\sum_n (t_{(2)}\cdot \beta)^n/n! = e^{t_{(2)}\cdot\beta}$ and combine with the Novikov variable to form $Q^\beta e^{t_{(2)}\cdot\beta}$, while the latter collect into the prefactor $e^{t_{(2)}/z}$, which acts by cup product. Consequently, setting $Q^\beta e^{t_{(2)}\cdot\beta}$ equal to $q^\beta$ recovers exactly the small $J$-function of [Definition 3](#def3){: data-lid="fm5qj" }, with the number of marked points reduced to $1$.

The additional information contained in the big $J$-function consists of all descendant invariants determined by arbitrary cohomology classes. On this basis, [Conjecture 5](#conj5){: data-lid="6vh4q" } can also be upgraded to a big version, a stronger statement asserting that the *full* fundamental solution matrix $\mathcal{S}$ coincides with the *full* period matrix. Likewise, $I = J$ ([Proposition 7](#prop7){: data-lid="7kav7" }) has richer content in the big version, where the mirror map $\tau(q)$ is generally non-trivial.

---

**References**

**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[MS]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.

---

[^1]: Its origin is examined in the proof of [Proposition 4](#prop4){: data-lid="os9n8" }.
