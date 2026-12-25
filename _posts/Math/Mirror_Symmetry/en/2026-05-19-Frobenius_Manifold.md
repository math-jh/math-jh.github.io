---
title: "Frobenius Manifolds"
description: "Starting from the definition of a Frobenius algebra, we introduce Frobenius manifolds, which carry a Frobenius algebra structure at each point, and the WDVV equation, and discuss their relation to mirror symmetry, quantum cohomology, and Jacobi rings."
excerpt: "The definition of Frobenius manifolds and the WDVV equation"

categories: [Math / Mirror Symmetry]
permalink: /en/math/mirror_symmetry/frobenius_manifold
sidebar:
    nav: "mirror_symmetry-en"

date: 2026-05-19
weight: 3
translated_at: 2026-06-01T12:30:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-21T23:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In [§Mirror Symmetry: An Overview](/en/math/mirror_symmetry/overview){: data-lid="d668d" }, we saw that mirror symmetry for a toric Fano variety $X_\Sigma$ is summarized by an isomorphism 

$$\Jac(W_q) \cong QH^\ast(X_\Sigma)$$

between the Jacobi ring and quantum cohomology. However, as we also observed in that post, quantum cohomology carries more structure than this ring isomorphism captures, because the product itself deforms as the Novikov parameter $q$ varies. The structure that captures such a deformation is a Frobenius manifold. In this post, we first review the definition of a finite-dimensional Frobenius algebra, and then turn to Dubrovin's notion of a Frobenius manifold and the WDVV equation.

## Frobenius Algebras

Intuitively, a Frobenius manifold is a manifold that has a Frobenius algebra structure at each point.

::: Definition 1
Let $A$ be a finite-dimensional commutative, associative, unital $\mathbb{C}$-algebra equipped with a non-degenerate symmetric bilinear form $\eta: A \otimes A \rightarrow \mathbb{C}$. If for all elements $x,y,z\in A$ the identity

$$\eta(x \cdot y,z) = \eta(x,y \cdot z)$$

holds, then the pair $(A, \eta)$ is called a *Frobenius algebra*.
:::

This condition means that the multiplication $\cdot : A \otimes A \rightarrow A$ and the bilinear form $\eta$ are compatible, so that $c(x,y,z) := \eta(x \cdot y,z)$ defines a trilinear form symmetric in all three arguments. Indeed, commutativity gives

$$c(x,y,z) = \eta(x \cdot y,z) = \eta(y \cdot x,z) = c(y,x,z)$$

and the Frobenius condition gives

$$c(x,y,z) = \eta(x,y \cdot z) = \eta(y \cdot z, x) = c(y,z,x)$$

Therefore $c$ is completely symmetric in its three variables, and this trilinear form encodes all the information of the Frobenius structure.

::: Example 2
The cohomology ring $H^\ast(X, \mathbb{C})$ of a compact Kähler manifold $X$ with $H^{\mathrm{odd}}(X, \mathbb{C}) = 0$ is a Frobenius algebra with respect to the cup product and the Poincaré pairing

$$\eta(\alpha, \beta) = \int_X \alpha \smile \beta$$

That is, the identity

$$\eta(\alpha \smile \beta, \gamma) = \eta(\alpha, \beta \smile \gamma)$$

holds for all $\alpha,\beta,\gamma$, which follows from the associativity of the cup product.
:::

In the examples of [§Mirror Symmetry: An Overview](/en/math/mirror_symmetry/overview){: data-lid="pfswh" }, we introduced Landau-Ginzburg models, each consisting of a holomorphic function $W$ on a manifold $\check{X}$, and saw that the Jacobi ring, which records the critical points of $W$, carries the information of the B-model. Locally, this is described as follows.

::: Definition 3
A holomorphic function $f : \mathbb{C}^n \rightarrow \mathbb{C}$ is said to have an *isolated hypersurface singularity* at the origin if the following two conditions hold.

1. $f(0) = 0$, $\dd{f}(0) = 0$.
2. The origin is *isolated* among the critical points of $f$, that is, in some neighborhood of the origin the only solution of $\dd{f} = 0$ is the origin itself.
:::

The standard example is $f(\x) = \x^{k+1}$ ($k \geq 1$), which we call an $A_k$-type singularity.

Now suppose every critical point of a polynomial $f:\mathbb{C}^n \rightarrow \mathbb{C}$ is isolated. Then we may consider its *Jacobi ring*

$$\Jac(f) = \mathbb{C}[\x_1, \ldots, \x_n]/(\partial_1 f, \ldots, \partial_n f)$$

Its dimension $\mu(f)=\dim \Jac(f)$ is the number of singularities of $f$ counted with multiplicity; intuitively, one may also think of $f$ as acquiring $\mu(f)$ simple critical points after a small perturbation. In singularity theory, $\mu(f)$ is called the *Milnor number* of $f$.

::: Example 4
Let $f : \mathbb{C}^n \rightarrow \mathbb{C}$ be a polynomial all of whose critical points are isolated. The *residue pairing* $\eta$ on its Jacobi ring $\Jac(f)$ is defined by the formula

$$\eta(g, h) := \frac{1}{(2\pi i)^n} \oint_{\Gamma_\epsilon} \frac{g(\x) h(\x) \dd{\x_1} \wedge \cdots \wedge \dd{\x_n}}{\partial_1 f \cdots \partial_n f}$$

Here $\Gamma_\epsilon$ is a small contour surrounding all points of $\Crit(f)=\{\dd{f}=0\}$. If we view the critical points as fat points carrying multiplicity information, this integral can be thought of as an integral over those points.

Intuitively, then, this localizes the integral $\int_X$ over the entire manifold in [Example 2](#ex2){: data-lid="z4ug9" } to integrals at the (finitely many) points of the critical scheme. That $(\Jac(f), \eta)$ is indeed a Frobenius algebra can also be shown much as in that example.

In general, when all critical points of $f$ are *non-degenerate*, that is, when the Hessian $\Hess_p(f) = (\partial_i \partial_j f(p))_{ij}$ is invertible at each $p \in \Crit(f)$, the integral above simplifies to

$$\eta(g, h) = \sum_{p \in \Crit(f)} \frac{g(p) h(p)}{\det \Hess_p(f)}$$

More fundamentally, $\Jac(f)$ itself decomposes as

$$\Jac(f)=\bigoplus_{p\in \Crit(f)}\mathbb{C}$$

and one can verify that in the corresponding basis, indexed by the critical points, the residue pairing is the diagonal matrix $\operatorname{diag}(1/\det \Hess_p(f))$.

As a special example, consider the Hori-Vafa superpotential of $\mathbb{P}^1$ from [§Mirror Symmetry: An Overview, ⁋Example 5](/en/math/mirror_symmetry/overview#ex5){: data-lid="qz850" }

$$W_q = \x + \frac{q}{\x}$$

Its critical points are the two points $\x_\pm = \pm\sqrt{q}$.

Note that the ambient space $\check{X}$ is not an affine space but an algebraic torus, so the differential form on it is not simply $\dd{\x}$. In fact, it is $\dd{\x}/\x$ by [\[Toric Geometry\] §Logarithmic Differential Forms on Toric Varieties, ⁋Definition 1](/en/math/toric_geometry/logarithmic_differentials#def1){: data-lid="v44ef" }; in other words, we use $\u=\log\x$ as the coordinate on the torus. Then $d\u=\dd{\x}/\x$ and $\partial_\u=\x\partial_\x$. To compute the Hessian, we take successive derivatives of $W_q$ in this coordinate,

$$\partial_\u W_q = \x \partial_\x W_q = \x - q/\x, \qquad \partial_\u^2 W_q = \partial_\u(\x - q/\x) = \x + q/\x$$

and at the critical points $\x_\pm = \pm\sqrt{q}$ we get

$$\Hess_{\x_\pm}(W_q)=\partial_\u^2 W_q \big\vert_{\x_\pm} = \x_\pm + q/\x_\pm = 2\x_\pm = \pm 2\sqrt{q}$$

Applying the formula above to the two critical points, we find that the residue pairing is

$$\eta(g, h) = \frac{g(\sqrt{q}) h(\sqrt{q})}{2\sqrt{q}} + \frac{g(-\sqrt{q}) h(-\sqrt{q})}{-2\sqrt{q}}$$

Computing this directly on the basis $\{1, \x\}$ of $\Jac(W_q) = \mathbb{C}[\x^{\pm 1}, q^{\pm 1}]/(\x^2 - q)$, we obtain

$$\eta(1, 1) = \frac{1}{2\sqrt{q}} + \frac{1}{-2\sqrt{q}} = 0, \qquad \eta(1, \x) = \frac{\sqrt{q}}{2\sqrt{q}} + \frac{-\sqrt{q}}{-2\sqrt{q}} = 1, \qquad \eta(\x, \x) = \frac{q}{2\sqrt{q}} + \frac{q}{-2\sqrt{q}} = 0$$

so the matrix of $\eta$ with respect to this basis is $\begin{pmatrix}0&1\\1&0\end{pmatrix}$. This is exactly the classical Poincaré pairing of $\mathbb{P}^1$, which shows that the ring isomorphism $\Jac(W_q) \cong QH^\ast(\mathbb{P}^1)$ is in fact an isomorphism of Frobenius algebras.

In the same way, consider the Hori-Vafa superpotential of $\mathbb{P}^2$ from [§Mirror Symmetry: An Overview, ⁋Example 6](/en/math/mirror_symmetry/overview#ex6){: data-lid="3jl2x" }

$$W_q = \z_1 + \z_2 + \frac{q}{\z_1 \z_2}$$

In the log coordinates $\u_i = \log \z_i$, the derivatives of $W_q$ are

$$\partial_{\u_1} W_q = \z_1 - q/(\z_1 \z_2), \qquad \partial_{\u_2} W_q = \z_2 - q/(\z_1 \z_2)$$

If both vanish, then $\z_1 = \z_2 = \z$ and $\z^3 = q$, so the critical points are the three points

$$\z_k = \omega^k q^{1/3},\qquad k = 0, 1, 2$$

($\omega = e^{2\pi i/3}$), and $\Jac(W_q) \cong \mathbb{C}[\z, q^{\pm 1}]/(\z^3 - q)$ has the basis $\{1, \z, \z^2\}$. Collecting the second derivatives of $W_q$ in the log coordinates, we obtain the Hessian

$$\Hess(W_q) = \begin{pmatrix} \z_1 + \frac{q}{\z_1 \z_2} & \frac{q}{\z_1 \z_2} \\ \frac{q}{\z_1 \z_2} & \z_2 + \frac{q}{\z_1 \z_2} \end{pmatrix}$$

At the critical points, $q/(\z_1 \z_2) = \z^3/\z^2 = \z$, so

$$\Hess_{\z_k}(W_q) = \begin{pmatrix} 2\z_k & \z_k \\ \z_k & 2\z_k \end{pmatrix}, \qquad \det \Hess_{\z_k}(W_q) = 3\z_k^2$$

Applying the formula above to the three critical points, we find that the residue pairing is

$$\eta(\z^a, \z^b) = \sum_{k=0}^{2} \frac{(\omega^k q^{1/3})^{a+b}}{3 (\omega^k q^{1/3})^2} = \frac{q^{(a+b-2)/3}}{3} \sum_{k=0}^{2} \omega^{k(a+b-2)}$$

Here

$$\sum_{k=0}^{2} \omega^{km} = 3\iff m \equiv 0 \pmod{3}$$

and the sum is $0$ in all other cases. Thus, for $0 \leq a, b \leq 2$, the pairing $\eta(\z^a, \z^b)$ equals $1$ when $a + b = 2$ and $0$ otherwise. In this case too, then, the matrix of $\eta$ with respect to this basis agrees with the classical Poincaré pairing of $\mathbb{P}^2$, namely

$$\begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}$$

:::

## Frobenius Manifolds

In the previous section, we defined Frobenius algebras and saw that they upgrade the ring isomorphism $\Jac(W_q) \cong QH^\ast(X_\Sigma)$ of mirror symmetry to the level of Frobenius algebras. However, the mirror symmetry isomorphism

$$\Jac(W_q)\cong QH^\ast(X)$$

is still not stated in full strength, because a key feature of mirror symmetry is that this isomorphism also has a kind of naturality. That is, it defines a family of isomorphisms deforming smoothly as $q$ varies, and to make this precise we must first consider Frobenius algebras parametrized by a variable ($q$).

To this end, we define the notion of a Frobenius manifold. A Frobenius manifold should of course be a manifold whose tangent space at each point is a Frobenius algebra, but this is not enough: the structure must also vary smoothly along the base manifold.

Let $TM$ be the tangent bundle of a Frobenius manifold $M$. Since each fiber of $TM$ must be a Frobenius algebra, at each point $p\in M$ the tangent space $T_pM$ needs an algebra multiplication $\circ$, an identity element $e$ for this multiplication, and the pairing $\eta$ of a Frobenius algebra. For these to form a smooth structure, the multiplications $\circ_p:T_pM\otimes T_pM\rightarrow T_pM$ should vary smoothly with $p$, and $\eta$ should be a smooth non-degenerate bilinear form. In addition, the identity element $e$ must be a (smooth) section of $TM$, that is, a vector field.

In differential geometry, what allows us to compare different tangent spaces is a connection. ([\[Riemannian Geometry\] §Connection, ⁋Definition 1](/en/math/riemannian_geometry/connection#def1){: data-lid="d6d4l" }) Every pseudo-Riemannian manifold $M$ has a compatible Levi-Civita connection $\nabla$ ([\[Riemannian Geometry\] §Levi-Civita Connection, ⁋Theorem 4](/en/math/riemannian_geometry/Levi-Civita_connection#thm4){: data-lid="2re9g" }), so it suffices to use this one.

Recall also that any connection $\nabla$ gives *parallel transport* along a curve $\gamma$ in $M$ from its starting point $x_0$ to its endpoint $x_1$. ([\[Riemannian Geometry\] §Levi-Civita Connection, ⁋Definition 8](/en/math/riemannian_geometry/Levi-Civita_connection#def8){: data-lid="6qqkg" }) To deform a Frobenius algebra with the points of the manifold as parameters, we must use this parallel transport, and it would be undesirable for the deformation to depend on the curve chosen between two points. ([\[Riemannian Geometry\] §Riemann Curvature, ⁋Example 1](/en/math/riemannian_geometry/curvature#ex1){: data-lid="yg2nh" }) We therefore want $\nabla$ to be *flat*. ([\[Riemannian Geometry\] §Riemann Curvature, ⁋Definition 6](/en/math/riemannian_geometry/curvature#def6){: data-lid="8apjy" })

Finally, $QH^\ast(X)$ already comes with a grading, so we need additional data to reflect it. Recall that the grading of $QH^\ast(X)$ combines the grading of the classical cohomology $H^\ast(X)$ with that of the Novikov ring. That is, writing $QH^\ast(X) = H^\ast(X) \otimes_\mathbb{C} \Lambda$, the degree of a generator $T_\alpha \otimes q^\beta$ is $\deg(T_\alpha \otimes q^\beta) = \deg T_\alpha + 2c_1 \cdot \beta$. ([\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 2](/en/math/symplectic_geometry/quantum_cohomology#def2){: data-lid="3rcwi" })

Encoding such grading data as a *vector field* on the manifold $M$ yields the *Euler vector field* $E$. The *infinitesimal deformation* of the multiplication $\circ$ along the flow of $E$ is the Lie derivative $\mathcal{L}_E(\circ)$, and the fact that the quantum product discussed in [\[Symplectic Geometry\] §Quantum Cohomology](/en/math/symplectic_geometry/quantum_cohomology){: data-lid="74fca" } respects degrees can be expressed by saying that this deformation is exactly $\circ$ itself,

$$\mathcal{L}_E(\circ) = \circ$$

Similarly, we think of $\eta$ as the Poincaré pairing ([Example 2](#ex2){: data-lid="341lo" }), which is nonzero only in the top degree, so this degree condition translates to

$$\mathcal{L}_E(\eta) = (2 - d)\eta$$

The Euler vector field is then an *affine* vector field, satisfying $\nabla^2 E=0$, and these two conditions are all that is required of $E$.

We now have all the ingredients needed to define a Frobenius manifold.

::: Definition 5
A tuple $(M, \eta, \circ, e, E)$ is called a *Frobenius manifold* if the following conditions all hold. 

1. The Levi-Civita connection induced by the symmetric non-degenerate bilinear form $\eta$ on $TM$ is flat. 
2. For each $p\in M$, there is a commutative associative product $\circ_p: T_p M \otimes T_p M \rightarrow T_p M$, which varies smoothly with $p$. 
3. There is a vector field $e$ that is the identity element for $\circ$ at every point, and $\nabla e = 0$.
4. There is a vector field $E$ satisfying the affine condition $\nabla^2 E=0$ such that, for a suitable constant $d\in \mathbb{C}$,
    
    $$\mathcal{L}_E(\circ)=\circ,\qquad \mathcal{L}_E(\eta)=(2-d)\eta$$

    holds.
5. The identity $\eta(X \circ Y, Z) = \eta(X, Y \circ Z)$ holds for all vector fields $X,Y,Z$.
6. (Potentiality) The $4$-tensor $\nabla c$ defined by the trilinear form $c(X,Y,Z):=\eta(X\circ Y, Z)$ is symmetric in all four variables. 
:::

## WDVV equation

The last condition of [Definition 5](#def5){: data-lid="zvo4a" } is called potentiality because it lets us express the trilinear form $c$ as the third derivatives of a suitable scalar function $F:M \rightarrow \mathbb{C}$. 

::: Proposition 6
Let $(M, \eta, \circ, e, E)$ be a Frobenius manifold with flat coordinates $t^1, \ldots, t^n$. Then there exists a (locally defined) holomorphic function $F: M \rightarrow \mathbb{C}$ on $M$ such that

$$c_{\alpha\beta\gamma}(t) := \eta(\partial_{t^\alpha} \circ \partial_{t^\beta}, \partial_{t^\gamma}) = \frac{\partial^3 F}{\partial t^\alpha \partial t^\beta \partial t^\gamma}$$

holds for all $\alpha, \beta, \gamma$. 
:::

::: Proof
In flat coordinates $t^\alpha$, the covariant derivative $\nabla_{\partial_{t^\delta}}$ coincides with the ordinary partial derivative $\partial_{t^\delta}$, so the potentiality condition of [Definition 5](#def5){: data-lid="k6ngz" } means that

$$\partial_{t^\delta} c_{\alpha\beta\gamma} = \partial_{t^\alpha} c_{\delta\beta\gamma}$$

holds symmetrically in the four indices. Since $c$ itself is symmetric in its three indices, it follows that the 1-form $\omega_{\beta\gamma} := \sum_\alpha c_{\alpha\beta\gamma} \dd{t}^\alpha$ is closed. By the Poincaré lemma, there exist local functions $G_{\beta\gamma}$ such that $\partial_{t^\alpha} G_{\beta\gamma} = c_{\alpha\beta\gamma}$. By the symmetry of $c$, the difference $G_{\beta\gamma} - G_{\gamma\beta}$ is constant, so by adjusting the constants of integration we may assume $G_{\beta\gamma} = G_{\gamma\beta}$; moreover, $\partial_{t^\alpha} G_{\beta\gamma} = \partial_{t^\beta} G_{\alpha\gamma}$. Applying the Poincaré lemma again, we obtain functions $H_\gamma$ such that $\partial_{t^\beta} H_\gamma = G_{\beta\gamma}$. Finally, the symmetry $\partial_{t^\delta} H_\gamma = \partial_{t^\gamma} H_\delta$ yields a scalar function $F$ such that $\partial_{t^\gamma} F = H_\gamma$. Altogether, $\partial_{t^\alpha} \partial_{t^\beta} \partial_{t^\gamma} F = c_{\alpha\beta\gamma}$.
:::

Such an $F$ is called the *potential* of the Frobenius manifold. If we choose flat coordinates and let $\eta^{\alpha\beta}$ be the inverse matrix of $\eta_{\alpha\beta}$, then the structure constants of the multiplication are given by

$$\partial_{t^\alpha} \circ \partial_{t^\beta} = \sum_{\gamma, \delta} \frac{\partial^3 F}{\partial t^\alpha \partial t^\beta \partial t^\delta} \eta^{\delta\gamma} \partial_{t^\gamma}$$

Since the multiplication $\circ$ is associative, writing out associativity in terms of these structure constants gives the following.

::: Proposition 7 (Witten–Dijkgraaf–Verlinde–Verlinde)
The potential $F$ of [Proposition 6](#prop6){: data-lid="5flln" } satisfies the following equation for all $\alpha, \beta, \gamma, \delta$.

$$\sum_{e, f} \frac{\partial^3 F}{\partial t^\alpha \partial t^\beta \partial t^e} \eta^{ef} \frac{\partial^3 F}{\partial t^f \partial t^\gamma \partial t^\delta} = \sum_{e, f} \frac{\partial^3 F}{\partial t^\alpha \partial t^\gamma \partial t^e} \eta^{ef} \frac{\partial^3 F}{\partial t^f \partial t^\beta \partial t^\delta}$$
:::

::: Proof
We write out the associativity of the multiplication $\circ$, namely $(\partial_{t^\alpha} \circ \partial_{t^\beta}) \circ \partial_{t^\gamma} = \partial_{t^\alpha} \circ (\partial_{t^\beta} \circ \partial_{t^\gamma})$, in terms of structure constants. Defining $C_{\alpha\beta}{}^\gamma := \sum_\delta c_{\alpha\beta\delta} \eta^{\delta\gamma}$, the multiplication is

$$\partial_{t^\alpha} \circ \partial_{t^\beta} = \sum_\gamma C_{\alpha\beta}{}^\gamma \partial_{t^\gamma}\tag{1}$$

and associativity becomes

$$\sum_e C_{\alpha\beta}{}^e C_{e\gamma}{}^\delta = \sum_e C_{\alpha\gamma}{}^e C_{e\beta}{}^\delta$$

Substituting $c_{\alpha\beta\gamma} = \partial_{t^\alpha} \partial_{t^\beta} \partial_{t^\gamma} F$ from [Proposition 6](#prop6){: data-lid="fku6d" }, we obtain

$$\sum_{e, f} \frac{\partial^3 F}{\partial t^\alpha \partial t^\beta \partial t^e} \eta^{ef} \frac{\partial^3 F}{\partial t^f \partial t^\gamma \partial t^\delta} = \sum_{e, f} \frac{\partial^3 F}{\partial t^\alpha \partial t^\gamma \partial t^e} \eta^{ef} \frac{\partial^3 F}{\partial t^f \partial t^\beta \partial t^\delta}$$

Conversely, the multiplication defined by any $F$ satisfying this system of PDEs is automatically associative, so the WDVV equation is equivalent to the associativity of the Frobenius manifold.
:::

The WDVV equation is a quadratic relation among the third derivatives of $F$, that is, a system of third-order nonlinear partial differential equations for $F$ itself. On the A-model side of mirror symmetry, the Gromov-Witten potential of quantum cohomology is a prime example of a solution; this is reflected in the *splitting axiom* ([\[Symplectic Geometry\] §Gromov-Witten Invariants, ⁋Proposition 6](/en/math/symplectic_geometry/gromov_witten#prop6){: data-lid="jjmrt" }).

As the proof above shows, in the language of Frobenius manifolds the WDVV equation is essentially the associativity of $\circ$; note, however, that in the A-model it takes the less obvious form of the splitting axiom. In the B-model, by contrast, the associativity of $\circ$ is immediate because $\Jac(W)$ is a quotient of a ring. Conversely, it is transparent in the A-model that the Gromov-Witten potential plays the role of $F$, whereas constructing such an $F$ in the B-model requires considerable work. This again illustrates the philosophy of mirror symmetry: a difficult problem on one side becomes relatively easy when transferred to the other model through the mirror.

## Examples

The following example is the most basic Frobenius manifold, and serves as a point of comparison for the more complicated quantum cohomology examples below.

::: Example 8
On $M = \mathbb{C}^n$, introduce coordinates $t^1, \ldots, t^n$ and set

$$\eta = \sum_{i=1}^n \dd{t}^i \otimes \dd{t}^i,\qquad \partial_{t^i} \circ \partial_{t^j} = \delta_{ij} \partial_{t^i}$$

This is just the definition of Euclidean space carried over to $\mathbb{C}$. It is almost immediate that $\eta$ is flat, that the $t^i$ form flat coordinates, and that $e=\sum \partial_{t^i}$ is the unit for the multiplication.

The Euler vector field of this manifold is precisely the vector field $\sum_i t^i\partial_{t^i}$ known as the Euler vector field in calculus. Indeed, since $E(t^i)=t^i$ in flat coordinates, the Lie derivatives are

$$\mathcal{L}_E(\dd{t}^i)=\dd{(E(t^i))}=\dd{t}^i,\qquad \mathcal{L}_E(\partial_{t^i})=[E, \partial_{t^i}]=-\partial_{t^i}$$

and hence

$$\mathcal{L}_E(\eta) = \sum_i \bigl( \mathcal{L}_E(\dd{t}^i) \otimes \dd{t}^i + \dd{t}^i \otimes \mathcal{L}_E(\dd{t}^i) \bigr) = 2 \sum_i \dd{t}^i \otimes \dd{t}^i = 2\eta$$

For the multiplication, we write $\circ=\sum \dd{t}^i\otimes \dd{t}^i\otimes\partial_{t^i}$, and a similar computation shows that $\mathcal{L}_E(\circ)=\circ$.

Potentiality is also almost immediate. Working backwards to find a function whose successive derivatives in the $i,j,k$ directions give $\delta_{ijk}$, we see that (of course) we may take

$$F=\frac{1}{6}\sum_i (t^i)^3$$

Since $\circ$ is associative, the WDVV equation holds trivially. To check it by computation nonetheless, note that $\eta^{ef} = \delta_{ef}$ gives the structure constants $C_{\alpha\beta}{}^e = \delta_{\alpha\beta}\delta_{\beta e}$, and we see once more that

$$\sum_e C_{\alpha\beta}{}^e C_{e\gamma}{}^\delta = \delta_{\alpha\beta}\delta_{\alpha\gamma}\delta_{\gamma\delta} = \delta_{\alpha\beta\gamma\delta} = \delta_{\alpha\gamma}\delta_{\alpha\beta}\delta_{\beta\delta} = \sum_e C_{\alpha\gamma}{}^e C_{e\beta}{}^\delta$$

holds trivially.
:::

The coordinates $t^i$ in this example are particularly nice, since the multiplication $\circ$ is diagonal in them. In general, a Frobenius manifold is called *semisimple* if at a generic point the multiplication $\circ_p$ decomposes as a direct sum of idempotents; [Example 8](#ex8){: data-lid="m8lbn" } is the simplest such example.

Let us now turn to the original aim of this post: understanding quantum cohomology as a Frobenius manifold. For a compact Kähler manifold $X$, we take the base to be the cohomology vector space itself,

$$M = H^\ast(X, \mathbb{C})$$

and introduce formal coordinates $t = \sum_\alpha t^\alpha \sigma^\alpha$ dual to a cohomology basis $\{\sigma^\alpha\}$. Since $M$ is itself a vector space, the tangent space $T_tM$ at each point is canonically isomorphic to $H^\ast(X, \mathbb{C})$. Giving $M$ a Frobenius manifold structure therefore amounts to giving a Frobenius product $\circ_t$ on $T_tM\cong H^\ast(X, \mathbb{C})$, and (naturally) we take this to be the multiplication $\circ_t$ of big quantum cohomology, that is, the multiplication defined by the third derivatives of the GW potential $F(t)$. ([\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 12](/en/math/symplectic_geometry/quantum_cohomology#def12){: data-lid="1zrzq" }) The next proposition shows that these data do form a Frobenius manifold.

::: Proposition 9
Let $X$ be a compact Kähler manifold with $H^{\mathrm{odd}}(X, \mathbb{C}) = 0$. Equip $M = H^\ast(X, \mathbb{C})$ with the big quantum product $\circ_t$ ([\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 12](/en/math/symplectic_geometry/quantum_cohomology#def12){: data-lid="rwjtd" }), the Poincaré pairing $\eta$, the unit $e = 1 \in H^0(X)$, and the Euler vector field

$$E = \sum_\alpha \Bigl(1 - \frac{1}{2}\deg \sigma^\alpha\Bigr) t^\alpha \partial_{t^\alpha} + \sum_\alpha r^\alpha \partial_{t^\alpha}, \qquad c_1(X) = \sum_\alpha r^\alpha \sigma^\alpha$$

Then $(M, \eta, \circ_t, e, E)$ is a Frobenius manifold ([Definition 5](#def5){: data-lid="j7emg" }).
:::

::: Proof
We verify the six conditions of [Definition 5](#def5){: data-lid="j1m5q" } in order. 

1. The Poincaré pairing $\eta_{\alpha\beta} = \int_X \sigma_\alpha \smile \sigma_\beta$ is constant in the linear coordinates $t^\alpha$, so its Levi-Civita connection is flat and the $t^\alpha$ form flat coordinates. 
2. The multiplication $\circ_t$ is commutative and associative by [\[Symplectic Geometry\] §Quantum Cohomology, ⁋Theorem 6](/en/math/symplectic_geometry/quantum_cohomology#thm6){: data-lid="o7491" }, and smooth in $t$.
3. The unit for this multiplication is $1 \in H^0(X)$, which is a constant section in flat coordinates, so $\nabla e = 0$. 
4. By [\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 12](/en/math/symplectic_geometry/quantum_cohomology#def12){: data-lid="n3bbi" }, the structure constants are $c_{\alpha\beta\gamma}(t) = \eta(\partial_{t^\alpha} \circ_t \partial_{t^\beta}, \partial_{t^\gamma}) = \partial_{t^\alpha}\partial_{t^\beta}\partial_{t^\gamma} F$. Since these are symmetric in the three indices, we obtain $\eta(X \circ Y, Z) = \eta(X, Y \circ Z)$.
5. Similarly, one checks that $\nabla c$ is symmetric in the four indices. Given this potentiality, associativity is equivalent to the WDVV equation of [Proposition 7](#prop7){: data-lid="6j8s9" }, and in the A-model it is guaranteed by the splitting axiom for GW invariants. 
6. Finally, the grading of [\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 2](/en/math/symplectic_geometry/quantum_cohomology#def2){: data-lid="ufg3k" } translates, as we saw above, into $\mathcal{L}_E(\circ) = \circ$ and $\mathcal{L}_E(\eta) = (2-d)\eta$. The given $E$ is an affine vector field, that is, $\nabla^2 E = 0$, and satisfies these equations.
:::

Let us return to our mirror symmetry statement

$$\Jac(W_q)\cong QH^\ast(X)$$

This ultimately concerns the deformation by the quantum parameter $q$. At this level, then, big quantum cohomology is more than we need, and it is enough to consider the deformation in the $H^2$ direction, that is, small quantum cohomology. One can also study mirror symmetry more generally, with big quantum cohomology and bulk deformations of $W_q$, but this lies outside our primary goal, so we mostly consider only deformations in the $H^2$ direction. In the following example of $\mathbb{P}^1$, the only cohomology besides the unit direction $H^0$ is $H^2$ (there are no $\deg \ge 4$ directions), so big quantum cohomology coincides with small quantum cohomology, and the computation below directly realizes [Proposition 9](#prop9){: data-lid="5xeem" }.

::: Example 10
To verify explicitly that the multiplication $\circ_t$ varies with $t$, let us compute the case $X = \mathbb{P}^1$. The manifold $M = H^\ast(\mathbb{P}^1) = \mathbb{C}\langle 1, H\rangle$ is itself a vector space, so the dual of the cohomology basis $\{1, H\}$ gives coordinates on it, which we denote by $t^0, t^1$, respectively.

The Gromov-Witten potential of $\mathbb{P}^1$ is

$$F(t^0, t^1) = \frac{1}{2}(t^0)^2 t^1 + e^{t^1}$$

([\[Symplectic Geometry\] §Quantum Cohomology, ⁋Definition 12](/en/math/symplectic_geometry/quantum_cohomology#def12){: data-lid="22snw" }). Here the first term is the contribution of the classical cup product, and the second term can be thought of as the contribution $\langle H, H, H\rangle_{0,3,1} = 1$ of the degree-$1$ rational curve from [§Mirror Symmetry: An Overview, ⁋Example 5](/en/math/mirror_symmetry/overview#ex5){: data-lid="xphkx" }, accumulated exponentially in the coordinate $t^1$ of the $H^2$ direction (via the Euler vector field). The metric was already computed in [Example 4](#ex4){: data-lid="p30hw" }, and the third derivatives of $F$ are

$$\partial_{t^0}^3 F = 0,\qquad \partial_{t^0}^2\partial_{t^1} F = 1,\qquad \partial_{t^0}\partial_{t^1}^2 F = 0,\qquad \partial_{t^1}^3 F = e^{t^1}$$

Since $\eta$ is its own inverse matrix, (1) gives

$$\partial_{t^0} \circ_t \partial_{t^\alpha} = \partial_{t^\alpha}, \qquad \partial_{t^1} \circ_t \partial_{t^1} = e^{t^1} \partial_{t^0}$$

The first equation shows that $\partial_{t^0}$ plays the role of the unit $e$, and the dependence of the right-hand side of the second equation on $t^1$ shows that the multiplication deforms over the manifold.

Substituting $\deg 1 = 0$, $\deg H = 2$, and $c_1(\mathbb{P}^1) = 2H$ into the general formula above, we find that the Euler field is

$$E = t^0 \partial_{t^0} + 2\partial_{t^1}$$

Since $E(t^0) = t^0$ and $E(t^1) = 2$, the Lie derivatives of the components are

$$\mathcal{L}_E(\dd{t}^0) = \dd{t}^0, \quad \mathcal{L}_E(\dd{t}^1) = 0, \quad \mathcal{L}_E(\partial_{t^0}) = [E, \partial_{t^0}] = -\partial_{t^0}, \quad \mathcal{L}_E(\partial_{t^1}) = [E, \partial_{t^1}] = 0$$

Applying these to the metric $\eta = \dd{t}^0 \otimes \dd{t}^1 + \dd{t}^1 \otimes \dd{t}^0$, in which each term has weight $1 + 0 = 1$, we get

$$\mathcal{L}_E(\eta) = \mathcal{L}_E(\dd{t}^0)\otimes \dd{t}^1 + \dd{t}^1 \otimes \mathcal{L}_E(\dd{t}^0) = \dd{t}^0 \otimes \dd{t}^1 + \dd{t}^1 \otimes \dd{t}^0 = \eta$$

Hence $2 - d = 1$, and this agrees with the value of $\dim_\mathbb{C}\mathbb{P}^1$. The computation for the multiplication $\circ$ is similar. Its nontrivial part is the tensor $e^{t^1}\dd{t}^1 \otimes \dd{t}^1 \otimes \partial_{t^0}$ (that is, $\partial_{t^1} \circ \partial_{t^1} = e^{t^1}\partial_{t^0}$). Since $\mathcal{L}_E(e^{t^1}) = E(e^{t^1}) = 2e^{t^1}$ (weight $2$), the two factors $\dd{t}^1$ have weight $0$, and $\partial_{t^0}$ has weight $-1$, we obtain

$$\mathcal{L}_E\bigl(e^{t^1}\dd{t}^1 \otimes \dd{t}^1 \otimes \partial_{t^0}\bigr) = (2 + 0 + 0 - 1) e^{t^1}\dd{t}^1 \otimes \dd{t}^1 \otimes \partial_{t^0} = e^{t^1}\dd{t}^1 \otimes \dd{t}^1 \otimes \partial_{t^0}$$

and therefore $\mathcal{L}_E(\circ) = \circ$.

If we now set the Novikov variable to be $q = e^{t^1}$, the second equation becomes $\partial_{t^1} \circ \partial_{t^1} = qe$. In terms of cohomology, this reads $H \star H = q \cdot 1$, which recovers the small quantum ring of [§Mirror Symmetry: An Overview, ⁋Example 5](/en/math/mirror_symmetry/overview#ex5){: data-lid="6xwdd" }. Moreover, the isomorphism is now parametrized by $q=e^{t^1}$, which upgrades our earlier version of mirror symmetry, stated at the level of ring isomorphisms.
:::

Thus Frobenius manifolds provide a setting in which the ring structure of quantum cohomology can be treated consistently as a *function of the deformation parameter $t$*. From the next post onward, we can explore mirror symmetry in earnest.

---

**References**

**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[MS]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.
