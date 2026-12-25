---
title: "Dubrovin Connection"
description: "We define the Dubrovin connection, which unifies the Levi-Civita connection and the quantum product of a Frobenius manifold into a flat pencil of connections, and examine its flatness and its meaning in topological quantum field theory."
excerpt: "A flat connection on a Frobenius manifold"

categories: [Math / Mirror Symmetry]
permalink: /en/math/mirror_symmetry/dubrovin_connection
sidebar: 
    nav: "mirror_symmetry-en"

date: 2026-05-21
weight: 4
translated_at: 2026-06-01T13:00:06+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-22T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In the previous post, we saw that quantum cohomology $QH^\ast(X)$ and the Jacobi ring $\Jac(W_q)$ carry Frobenius algebra structures, and we organized these into Frobenius manifolds in order to capture the naturality of the isomorphisms between them in the $q$-parameter direction. A Frobenius manifold $M$ carries the following data:

- the metric $\eta$ (for $QH^\ast(X)$, the Poincaré pairing) and the Levi-Civita connection arising from it,
- the product $\circ$ of the Frobenius algebra (for $QH^\ast(X)$, the quantum cup product),
- the Euler vector field $E$ (degree information).

We also verified that the associativity of $\circ$ is expressed by the WDVV equation. ([§Frobenius Manifolds, ⁋Proposition 7](/en/math/mirror_symmetry/frobenius_manifold#prop7){: data-lid="7yny0" }) The Dubrovin connection, the subject of this post, goes further and shows that $\eta$ and $\circ$, or more precisely $\nabla$ and $\circ$, are deeply related.

## Dubrovin Connection

According to Dubrovin, $\nabla$ and $\circ$ are linked by a flat connection $\nabla^z$ on $M\times \mathbb{C}^\ast$ called the *Dubrovin connection*, which recovers $\circ$ as $z\rightarrow 0$ and $\nabla$ as $z\rightarrow\infty$. For this to make sense, we need some justification for treating $\circ$ like a connection.

In general, a connection has the form $\nabla_{\partial_\alpha} = \partial_\alpha + A_\alpha$ in a local frame. Here $A_\alpha$ is the connection $1$-form, an endomorphism of the fiber whose components are the connection coefficients of [\[Riemannian Geometry\] §Connection, ⁋Definition 3](/en/math/riemannian_geometry/connection#def3){: data-lid="livj4" }. The key observation is that for each direction $\partial_\alpha$, the product $\circ$ gives an endomorphism $\mathcal{C}_\alpha = \partial_\alpha \circ -$, *multiplication by $\partial_\alpha$*, whose matrix entries are precisely the structure constants $c_{\alpha\beta}^\gamma$ of the product. Strictly speaking, then, $\circ$ itself is not a connection; rather, its structure constants play the role of Christoffel symbols. ([\[Riemannian Geometry\] §Levi-Civita Connection, ⁋Proposition 6](/en/math/riemannian_geometry/Levi-Civita_connection#prop6){: data-lid="0dhqm" })

Indeed, in (flat) coordinates $\{ t^\alpha \}$, we immediately see that

$$\mathcal{C}_\alpha(\partial_\beta) = \partial_\alpha \circ \partial_\beta = \sum_\gamma c_{\alpha\beta}^\gamma \partial_\gamma$$

Thus the connection

$$\nabla^z_{\partial_\alpha} = \partial_\alpha + \frac{1}{z} \mathcal{C}_\alpha$$

joins the two into a single family, which converges to the Levi-Civita connection $\nabla$ as $z \rightarrow \infty$ and diverges as $z \rightarrow 0$, with multiplication by $\circ$ as the dominant part. In actual computations with $z\rightarrow 0$, one rescales and extracts $\circ$ as the leading term of $z\nabla^z_{\partial_\alpha} = z\partial_\alpha + \mathcal{C}_\alpha$ as $z \rightarrow 0$. In this sense, $\nabla^z$ is a *flat pencil of connections* joining the two structures, and its parameter is interpreted physically as the string coupling constant.

::: Definition 1
Let $M$ be a Frobenius manifold and let $z \in \mathbb{C}^\ast$ be an auxiliary complex parameter. The *Dubrovin connection* $\nabla^z$ is the connection on the pullback bundle $\pr_1^\ast TM$ along the projection

$$\pr_1: M\times \mathbb{C}^\ast \rightarrow M$$

given in flat coordinates $\{ t^\alpha \}$ on $M$ by

$$\nabla^z_{\partial_\alpha} = \partial_\alpha + \frac{1}{z} \mathcal{C}_\alpha, \qquad \mathcal{C}_\alpha(X) := \partial_\alpha \circ X$$

Here $\mathcal{C}_\alpha$ is the endomorphism $\partial_\alpha\circ-$ defined above. The component of the connection in the remaining direction, the $z$-direction, is given by

$$\nabla^z_{\partial_z} = \partial_z - \frac{1}{z^2}E\circ(-) + \frac{1}{z}\mu$$

Here $E$ is the Euler vector field of [§Frobenius Manifolds, ⁋Definition 5](/en/math/mirror_symmetry/frobenius_manifold#def5){: data-lid="cgb1z" }, and $\mu$ is the *grading operator*, defined by $\mu(\partial_\alpha) = (d_\alpha - d/2) \partial_\alpha$, where $d_\alpha = (\deg\sigma^\alpha)/2$ is half the degree of the cohomology class $\sigma^\alpha$ corresponding to the flat coordinate $t^\alpha$, and $d$ is the conformal dimension.
:::

Recall that when we defined Frobenius manifolds in [§Frobenius Manifolds, ⁋Definition 5](/en/math/mirror_symmetry/frobenius_manifold#def5){: data-lid="klvpt" }, we introduced $E$ to encode the grading of the Frobenius algebra at each point. The two equations

$$\mathcal{L}_E(\circ)=\circ,\qquad \mathcal{L}_E(\eta)=(2-d)\eta$$

reflect, respectively, the facts that the quantum product respects degrees and that the Poincaré pairing is concentrated in the top degree. In the case of [§Frobenius Manifolds, ⁋Proposition 9](/en/math/mirror_symmetry/frobenius_manifold#prop9){: data-lid="dipji" }, which is the one we are interested in, the Euler vector field $E$ is the grading viewed as the generator of coordinate rescalings on the base $M$, while $\mu$ is the same grading viewed as an endomorphism of the fiber $T_tM \cong H^\ast(X)$. The two are related by

$$\mu = \frac{2-d}{2}I - \nabla E$$

where $I$ is the identity matrix on $H^\ast(X)$. To see this more concretely, we write everything out in flat coordinates for $\nabla$. We have

$$E = \sum_\alpha (1-d_\alpha)t^\alpha \partial_\alpha + \text{(constant terms)}$$

so $\partial_\alpha$ is an eigenvector of $\nabla E$ with eigenvalue $1-d_\alpha$. Substituting this into $\mu = \frac{2-d}{2}I - \nabla E$ gives

$$\mu(\partial_\alpha) = \left(\frac{2-d}{2} - (1-d_\alpha)\right)\partial_\alpha = (d_\alpha - d/2)\partial_\alpha$$

so $\mu$ indeed has the eigenvalue $d_\alpha-d/2$. The shift by $\frac{2-d}{2}$ makes $\mu$ skew-symmetric with respect to $\eta$; it comes from the fact that $\eta$ pairs a class of degree $d_\alpha$ with one of degree $d - d_\alpha$.

The most important property of the Dubrovin connection is that it is flat for all $z$. To verify this, let us compute the curvature $[\nabla^z_{\partial_\alpha}, \nabla^z_{\partial_\beta}]$. In flat coordinates, $\nabla^z_{\partial_\alpha} = \partial_\alpha + z^{-1}\mathcal{C}_\alpha$. Moreover, $[\partial_\alpha, \partial_\beta] = 0$, and $[\partial_\alpha, \mathcal{C}_\beta] = \partial_\alpha \mathcal{C}_\beta$ by the Leibniz rule, where the right-hand side is the endomorphism obtained by differentiating the components of $\mathcal{C}_\beta$. The curvature therefore expands as

$$[\nabla^z_{\partial_\alpha}, \nabla^z_{\partial_\beta}] = [\partial_\alpha + z^{-1}\mathcal{C}_\alpha,\ \partial_\beta + z^{-1}\mathcal{C}_\beta] = \frac{1}{z}(\partial_\alpha \mathcal{C}_\beta - \partial_\beta \mathcal{C}_\alpha) + \frac{1}{z^2}[\mathcal{C}_\alpha, \mathcal{C}_\beta]$$

For this curvature to vanish for all $z$, the coefficients of $z^{-1}$ and $z^{-2}$ must each vanish. The $z^{-1}$ term vanishes by the *potentiality* $\partial_\alpha\mathcal{C}_\beta = \partial_\beta\mathcal{C}_\alpha$ of $\mathcal{C}$, and the $z^{-2}$ term vanishes by the *associativity* $[\mathcal{C}_\alpha, \mathcal{C}_\beta] = 0$ of the product.

Furthermore, the following proposition shows that the flatness of these connections is *exactly* equivalent to these two conditions. These are axioms of a Frobenius manifold ([§Frobenius Manifolds, ⁋Definition 5](/en/math/mirror_symmetry/frobenius_manifold#def5){: data-lid="b2dwj" }), so the flatness of $\nabla^z$ in the $M$-directions is not merely a consequence of matching up moduli, but is in effect the Frobenius structure itself.

::: Proposition 2
Consider the connection $\nabla^z$ on a Frobenius manifold $M$ ([Definition 1](#def1){: data-lid="td83y" }). Assuming that the product $\circ$ is commutative, $\nabla^z$ is flat in the $M$-directions (that is, among the $\partial_\alpha$ directions) for every $z$ if and only if the following two conditions both hold.

1. *Potentiality*: $\partial_\alpha c_{\beta\gamma}^\delta = \partial_\beta c_{\alpha\gamma}^\delta$. That is, the $c_{\alpha\beta}^\delta$ are third derivatives of some potential $F$.
2. *Associativity (WDVV)*: $[\mathcal{C}_\alpha, \mathcal{C}_\beta] = 0$, or in components $\sum_\delta c_{\alpha\beta}^\delta c_{\delta\gamma}^\epsilon = \sum_\delta c_{\beta\gamma}^\delta c_{\alpha\delta}^\epsilon$. That is, $\circ$ is associative.
:::

::: Proof
We have already shown one direction above, so we need only check the converse. Suppose $\nabla^z$ is flat for all $z \in \mathbb{C}^\ast$. The curvature

$$[\nabla^z_{\partial_\alpha}, \nabla^z_{\partial_\beta}] = \frac{1}{z}(\partial_\alpha\mathcal{C}_\beta - \partial_\beta\mathcal{C}_\alpha) + \frac{1}{z^2}[\mathcal{C}_\alpha, \mathcal{C}_\beta]$$

is a Laurent polynomial with terms in $z^{-1}$ and $z^{-2}$, so it vanishes for all $z$ if and only if the two coefficients vanish separately. The vanishing of the $z^{-1}$ coefficient is exactly the first condition $\partial_\alpha\mathcal{C}_\beta = \partial_\beta\mathcal{C}_\alpha$. The vanishing of the $z^{-2}$ coefficient, $[\mathcal{C}_\alpha, \mathcal{C}_\beta] = 0$, reads $\sum_\delta (c_{\alpha\delta}^\epsilon c_{\beta\gamma}^\delta - c_{\beta\delta}^\epsilon c_{\alpha\gamma}^\delta) = 0$ in components, and since $\circ$ is assumed commutative, this is equivalent to associativity, that is, to the WDVV equation. ([§Frobenius Manifolds, ⁋Proposition 7](/en/math/mirror_symmetry/frobenius_manifold#prop7){: data-lid="y6o0z" })
:::

Flatness in the $z$-direction, $[\nabla^z_{\partial_z}, \nabla^z_{\partial_\alpha}] = 0$, requires in addition that the Euler vector field $E$ and the grading operator $\mu$ be compatible with the product; this is the homogeneity (or conformal) condition on a Frobenius manifold. Since it is already built into our definition as the fourth condition of [§Frobenius Manifolds, ⁋Definition 5](/en/math/mirror_symmetry/frobenius_manifold#def5){: data-lid="aseki" }, the connection $\nabla^z$ is flat in all directions, including the $z$-direction.

## D-module

A connection $\nabla$ is essentially a tool for *differentiating* sections. When we view a vector bundle as an $\mathcal{O}_X$-module, the only operation available is multiplication by functions. Once we can also differentiate, the bundle carries an action of differential operators as well as functions, that is, it becomes a *$\mathcal{D}_X$-module*; for this to be well defined, the connection must be flat.

::: Definition 3
Let $B$ be a complex manifold. The sheaf of rings $\mathcal{D}_B$ of differential operators on $B$ is the sheaf of operators generated by the structure sheaf $\mathcal{O}_B$ and the vector fields, that is, the derivations on $\mathcal{O}_B$ ([\[Commutative Algebra\] §Differentials, ⁋Definition 1](/en/math/commutative_algebra/differentials#def1){: data-lid="gk2xq" }). Here, a vector field $\partial$ and a function $f$ satisfy the relation

$$[\partial, f] = \partial(f)$$

An $\mathcal{O}_B$-module $\mathcal{M}$ equipped with a $\mathcal{D}_B$-action is called a *$\mathcal{D}_B$-module*.
:::

The $\mathcal{O}_B$-module structure on $\mathcal{M}$ is usually thought of as multiplication by functions $f\in \mathcal{O}_B$. For a section $s\in \mathcal{M}$, the relation $[\partial, f]=\partial(f)$ then becomes the Leibniz rule

$$\partial(f s) = (\partial f) s + f \partial s \qquad (f \in \mathcal{O}_B,\ s \in \mathcal{M})$$

As a concrete example, let $V\rightarrow B$ be a vector bundle with a flat connection $\nabla$. Letting a vector field $\partial$ act by $\nabla_\partial$ makes $V$ a $\mathcal{D}_B$-module, and the flatness $[\nabla_\partial, \nabla_{\partial'}] = \nabla_{[\partial, \partial']}$ of $\nabla$ is precisely the commutator relation required by the definition of a $\mathcal{D}_B$-module.

In particular, since we have seen that the Dubrovin connection $\nabla^z$ is flat ([Proposition 2](#prop2){: data-lid="0jlyp" }), $\pr_1^\ast TM$ becomes a $\mathcal{D}_{M\times \mathbb{C}^\ast}$-module, called the *quantum $D$-module*. If we write a horizontal section of this $\mathcal{D}$-module, that is, a section satisfying $\nabla^z s=0$, as $s=\sum_\alpha s^\alpha\partial_\alpha$ in flat coordinates, we obtain the differential equation

$$\partial_\alpha s^\beta + \frac{1}{z} \sum_\gamma c_{\alpha\gamma}^\beta s^\gamma = 0$$

which is called the *quantum differential equation* (QDE). Since this is a first-order linear ODE, a base point $b_0$ and an initial condition $s(b_0)$ determine the solution uniquely along any path. Since $\nabla^z$ is flat, this parallel transport is independent of the path and gives a well-defined horizontal section on a simply connected neighborhood of $b_0$. The solution space of the QDE therefore has dimension $\dim_\mathbb{C} M$, the rank of the bundle, and the fundamental group $\pi_1$ of the base $M \times \mathbb{C}^\ast$ acts on it by parallel transport, which gives a monodromy representation. In particular, the loop in the $z$-direction $\mathbb{C}^\ast$ ($\pi_1 \cong \mathbb{Z}$) gives the monodromy around the irregular singularity at $z = 0$ and the regular singularity at $z = \infty$, while the loop in the $q$-direction, which appears once the $H^2$ direction is exponentiated by the Novikov parameter $q = e^t$, gives the quantum monodromy.

Our main example of a Frobenius manifold was $M = H^\ast(X, \mathbb{C})$, which encodes the deformations of quantum cohomology. ([§Frobenius Manifolds, ⁋Proposition 9](/en/math/mirror_symmetry/frobenius_manifold#prop9){: data-lid="gxlnt" }) Let us examine the Dubrovin connection in this case in detail. The base manifold is $M \times \mathbb{C}^\ast$, whose points we write as $(t,z)\in M\times \mathbb{C}^\ast$. By definition, the fiber over $(t,z)$ is $(\pr_1^\ast TM)_{(t,z)}\cong T_tM$, and since $M$ is itself a vector space, this fiber is canonically isomorphic to $H^\ast(X, \mathbb{C})$. The Frobenius manifold structure endows each fiber with the big quantum product $\circ_t$ determined by $t$. The Dubrovin connection on this bundle is $\nabla^z_{\partial_\alpha} = \partial_\alpha + z^{-1}\mathcal{C}_\alpha$, where $\mathcal{C}_\alpha = \partial_\alpha \circ_t -$ is multiplication in the big quantum product. Taking the whole of $M = H^\ast(X)$ as the base in this way gives the quantum $D$-module corresponding to big quantum cohomology. As we saw in the previous post, our primary interest is the deformation in the $H^2$ direction, which corresponds to small quantum cohomology. If $\{T_a\}$ is a basis of $H^2(X)$, the connection matrices in these directions are $\mathcal{C}_a=T_a\qtimes -$, and the QDE becomes

$$z q_a \partial_{q_a} s = -(T_a \qtimes s), \qquad a = 1, \ldots, r$$

As we saw above, the solution space of this equation has dimension $\dim_\mathbb{C} H^\ast(X)$. The fundamental solution of this system, written out explicitly, is Givental's $J$-function, which contains the A-side data. The quantum $D$-module of the Dubrovin connection $\nabla^z$ thus contains the A-model data of $X$, and so it is also called the *A-model $D$-module*.

Since we have kept only the torus in the $H^2$ direction of $M$ inside $M\times \mathbb{C}^\ast$, the effective base on the A-side is now the $(r+1)$-dimensional algebraic torus

$$M_A := (\mathbb{C}^\ast)^r \times \mathbb{C}^\ast_z = \Spec\mathbb{C}[q_1^{\pm}, \ldots, q_r^\pm, z^\pm]$$

The fibers over $M_A$ are still those of $\pr_1^\ast TM$, namely $H^\ast(X)$, so the bundle over it is given by

$$H_A=H^\ast(X)\otimes_\mathbb{C}\mathbb{C}[q^\pm, z^\pm]=H^\ast(X, \mathbb{C}[z^\pm, q^\pm])$$

This is called the *A-model state space*.

Similarly, in the next post we show that the Jacobi rings $\Jac(W_q)$ defined by the mirror dual $\check{X}$ of $X$ can also be realized as the fibers of a bundle over a suitable manifold $M_B$. Moreover, we will prove that there is a *Gauss-Manin connection* $\nabla^{GM}$ making this bundle into a $\mathcal{D}$-module, and that the sections of this $D$-module form the B-model state space $H_B$. Our mirror symmetry statement is then upgraded to the following claim.

::: misc Claim 4 (Mirror theorem, $D$-module form) {#conj4}
For a mirror pair $(X, \check{X})$, there exists a *mirror isomorphism*

$$\Phi: H_A \xrightarrow{\sim} H_B$$

between the A-model state space $H_A$ and the B-model state space $H_B$ introduced above, and $\Phi$ intertwines the Dubrovin connection and the Gauss-Manin connection, that is,

$$\Phi \circ \nabla^z = \nabla^{GM} \circ \Phi$$
:::

Note that, strictly speaking, this claim is not a theorem but a guiding philosophy; it has been proved separately for various mirror pairs. Historically, the first case to be proved was that of Calabi-Yau hypersurfaces in toric varieties, due to Givental; this was later extended to toric Fano varieties, and then to toric stacks by Coates-Corti-Iritani-Tseng. A generalization in a slightly different direction replaces toric varieties by homogeneous spaces, in particular partial flag varieties $G/P$. In this direction, LG superpotentials for Grassmannians and flag varieties were first constructed in physics by Eguchi-Hori-Xiong, and were then studied Lie-theoretically by Rietsch. Exploring this direction is one of the main purposes of this category.

Mirror symmetry also takes several forms other than this $\mathcal{D}$-module isomorphism. A leading example is Kontsevich's *homological mirror symmetry*, which formulates mirror pairs in terms of an equivalence of two derived categories $D^b\mathrm{Fuk}(X) \simeq D^b\Coh(\check{X})$, and which has been proved for elliptic curves, abelian varieties, K3 surfaces, Calabi-Yau hypersurfaces, and other cases. *SYZ mirror symmetry* realizes this geometrically, with mirror pairs given by dual special Lagrangian torus fibrations.


---

**References**

**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[MS]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.
