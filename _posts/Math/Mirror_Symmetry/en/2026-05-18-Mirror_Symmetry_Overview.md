---
title: "Mirror Symmetry: An Overview"
description: "We introduce mirror symmetry, which originates in superstring theory, and define mirror pairs. We discuss the duality between Type IIA and Type IIB, which exchanges Kähler and complex structures, and the Hori-Vafa mirror."
excerpt: "Historical background and the Hori-Vafa mirror"

categories: [Math / Mirror Symmetry]
permalink: /en/math/mirror_symmetry/overview
sidebar: 
    nav: "mirror_symmetry-en"

date: 2026-05-18
weight: 1
translated_at: 2026-08-19T19:15:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-21T19:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
## Historical Background

Mirror symmetry did not arise naturally from within mathematics; its foundation is superstring theory. Superstring theory starts from a single assumption: the fundamental degrees of freedom of the world we live in are not *point particles* but *1-dimensional strings*. The trajectory that a particle traces out in spacetime as it moves along the time axis is then no longer a $1$-dimensional worldline but a $2$-dimensional worldsheet, and its equation of motion is determined by a specific action-minimizing solution, just as in [\[Symplectic Geometry\] §Classical Mechanics, §§Principle of Least Action](/en/math/symplectic_geometry/classical_mechanics#principle-of-least-action){: data-lid="c1tlf" }. Making this picture consistent with quantum mechanics forces spacetime to be $10$-dimensional, so physicists regard it as the product of a $4$-dimensional Minkowski spacetime and a compact manifold $X$ that accounts for the remaining $6$ dimensions. Writing out the physical conditions on $X$, one finds that it must be a *Calabi-Yau threefold*.

There are five types of 10-dimensional superstring theory, depending on the choice of boundary conditions and quantum-mechanical conditions imposed on the worldsheet. The ones directly relevant to mirror symmetry are Type IIA and Type IIB, which, as their names suggest, are closely related. Type IIA superstring theory gives a Kähler structure and a complex structure on a Calabi-Yau threefold $X$, while Type IIB superstring theory interchanges these two structures and defines a new Calabi-Yau threefold $\check{X}$.

Therefore, if two distinct Calabi-Yau threefolds $X$ and $\check{X}$ arise as the Type IIA and Type IIB sides of a single theory, this should relate the Kähler structure of $X$ to the complex structure of $\check{X}$. We call such a pair $(X, \check{X})$ a *mirror pair*, and the symmetry between them *mirror symmetry*.

This relationship was supported almost entirely by physical intuition and was not formulated in mathematical language, so at first it attracted little interest from mathematicians outside mathematical physics. The situation changed with the mirror symmetry workshop held at MSRI in May 1991. Assuming mirror symmetry, Candelas, de la Ossa, Green, and Parkes translated the problem of counting degree $d$ rational curves on a quintic Calabi-Yau threefold into a computation on $\check{X}$, and carried it out. There is an interesting anecdote here: the numbers they predicted initially disagreed with those that algebraic geometers had obtained by intersection theory. A bug was later found in the algebraic geometers' code, and the corrected computation showed that the physicists had been right. Mirror symmetry then emerged as a central research area in mathematics as well.

However, the physicists' intuition ultimately came from results in quantum mechanics and could not itself be formalized mathematically, so bringing it into mathematics required a suitable formalism. The standard framework, universally accepted by mathematicians, is the Givental formalism. Briefly, one packages the Gromov-Witten invariants, which are the invariants of the A-model, into the $J$-function, and similarly packages the oscillating integrals, which are the invariants of the B-model, into the $I$-function; the two functions then agree after an appropriate change of variables.

In the posts of this category, we explain the A-model and the B-model in turn, and then use them to explore topics in mirror symmetry. As motivation, the rest of this post examines duality for toric varieties.

## Hori-Vafa Mirror Construction

For toric varieties ([\[Toric Geometry\] §Definition of Toric Varieties, ⁋Definition 3](/en/math/toric_geometry/toric_varieties#def3){: data-lid="s27qv" }), mirror symmetry takes a very concrete form, so before starting the main discussion we look at how it works in this setting.

Let $X=X_\Sigma$ be a smooth projective toric variety with fan $\Sigma$, and let $v_1, \ldots, v_m \in \mathbb{Z}^n$ be the primitive generators of the 1-dimensional cones of $\Sigma$. If $\Sigma$ is a complete fan, then the $v_i$ span $\mathbb{R}^n$. However, since $m>n$, they are $\mathbb{Z}$-linearly dependent, and hence satisfy $r=m-n$ integral relations.

::: Definition 1
The *charge matrix* of $X_\Sigma$ is the integer matrix formed by the coefficients of the integral relations among these rays,

$$\sum_{i=1}^m Q_{ji} v_i = 0,\qquad j = 1, \ldots, r$$

namely,

$$Q = (Q_{ji}) \in \Mat_{r \times m}(\mathbb{Z})$$

Here the rows of $Q$ are chosen to form a $\mathbb{Z}$-basis of the relation lattice, that is, the kernel of the morphism $\mathbb{Z}^m \rightarrow \mathbb{Z}^n$ defined by the $v_i$. Hence $Q$ is uniquely determined up to left multiplication by $\GL_r(\mathbb{Z})$.
:::

The charge matrix merely collects the coefficients of the relations among the rays. However, if we write $X_\Sigma$ as a GIT quotient via the Cox construction

$$X_\Sigma = \big(\mathbb{C}^m \setminus Z\big) \big// (\mathbb{C}^\ast)^r$$

then the $j$-th $(\mathbb{C}^\ast)$ factor acts on the Cox ring variable $\x_i$ with weight $Q_{ji}$, so these coefficients are important numbers that determine the geometry of the toric variety.

::: Example 2
Write the rays of $\mathbb{P}^n$ as

$$v_0=-e_1-\cdots-e_n,\quad v_i=e_i\qquad (i=1,\ldots, n)$$

There is a unique relation $v_0 + v_1 + \cdots + v_n = 0$ among them, and therefore the charge matrix is the $1\times(n+1)$ matrix

$$Q = (1, 1, \ldots, 1) \in \Mat_{1 \times (n+1)}(\mathbb{Z}).$$

By the discussion above, this encodes the standard scaling action of the torus on $\mathbb{C}^{n+1}$,

$$t\cdot(\x_0,\ldots, \x_n)=(t \x_0, \ldots, t \x_n)$$

For a slightly less trivial example, consider $\mathbb{P}^1\times \mathbb{P}^1$. Its rays are $(\pm 1, 0)$ and $(0, \pm 1)$, which satisfy the two relations $(1,0)+(-1,0)=0$ and $(0,1)+(0,-1)=0$, so the charge matrix is

$$Q = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 1 \end{pmatrix}$$

This records the fact that the torus acts by the standard scaling action on the first and second $\mathbb{P}^1$ factors separately.
:::

From the perspective of mirror symmetry, the charge matrix contains the data of the $B$-model. Note that the present setting is more general than that of the Calabi-Yau manifolds described in the introduction. A smooth projective toric variety $X_\Sigma$ can never be Calabi-Yau, and in this post we treat the Fano case. The mirror dual of $X_\Sigma$ is then not a Calabi-Yau manifold but a *Landau-Ginzburg model*.

::: Definition 3
A *Landau-Ginzburg model* is a pair $(\check{X}, W)$ consisting of a complex manifold $\check{X}$ and a holomorphic function $W : \check{X} \rightarrow \mathbb{C}$. The function $W$ is called the *superpotential*.
:::

The purpose of this post is to observe mirror symmetry through light computations before properly defining the concepts involved. We therefore do not describe the data on the two sides precisely, but rely on brief ideas and intuition instead. On the $B$-model side, the charge matrix defines the *Jacobi ring* $\Jac(W_q)$, which can be viewed as the classical limit of the oscillating integral mentioned above. The Jacobi ring of a Landau-Ginzburg model $(\check{X}, W)$ is defined by

$$\Jac(W) = \frac{\mathcal{O}(\check{X})}{(\partial_1 W, \ldots, \partial_n W)}$$

Here $\x_1, \ldots, \x_n$ are local coordinates on $\check{X}$ and the $\partial_i$ are the corresponding partial derivatives. Geometrically, $\Jac(W)$ is the coordinate ring of the *critical scheme* $\Crit(W) = \{\dd{W} = 0\} \subseteq \check{X}$ of $W$. The mirror symmetry statement is then that the Jacobi ring of the Hori-Vafa mirror in [Definition 4](#def4){: data-lid="5bbc3" } recovers the data of the original A-side model.

::: Definition 4
Given a smooth projective toric Fano variety $X_\Sigma$ and additional data $q=(q_1,\ldots, q_r)\in (\mathbb{C}^\ast)^r$, the associated *Hori-Vafa mirror* is the following Landau-Ginzburg model.

1. The *mirror domain* $\check{X}$ is the submanifold of the algebraic torus $(\mathbb{C}^\ast)^m$ consisting of the points that satisfy the $r$ constraints imposed by the charge matrix $Q$,
    
    $$\x_1^{Q_{j1}} \cdots \x_m^{Q_{jm}} = q_j\in \mathbb{C}^\ast \qquad (j = 1, \ldots, r)$$

2. The *superpotential* on $\check{X}$ is the sum of the local coordinates,
    
    $$W_q : \check{X} \rightarrow \mathbb{C}, \qquad W_q(\x_1, \ldots, \x_m) = \x_1 + \x_2 + \cdots + \x_m$$

:::

Here $q = (q_1, \ldots, q_r) \in (\mathbb{C}^\ast)^r$ is the parameter carrying the complex structure of the mirror LG model. As a complex manifold, the mirror domain $\check{X}$ is always the same affine torus $(\mathbb{C}^\ast)^n$, but the superpotential $W_q$ on it is determined by $q$. Thus each value of $q$ determines a unique LG model $(\check{X}, W_q)$, and it is more accurate to say that the mirror of $X_\Sigma$ is the entire family $\{(\check{X}, W_q)\}_q$. On the A-model side, the complex structure parameter $q$ appears as the Novikov parameter $q$.

Earlier we described mirror symmetry as a symmetry between complex and symplectic structures, and the Novikov parameter is precisely what carries the symplectic structure. Given a compact Kähler manifold $X$, we take its *Kähler form* $\omega\in H^2(X, \mathbb{R})$ as the symplectic form of $X$. Since this is a real form, it is somewhat awkward to consider its moduli space, so we choose $B\in H^2(X, \mathbb{R})$ and form the *complexified Kähler class*

$$t = B + i\omega \in H^2(X, \mathbb{C})$$

Intuitively, this complexifies the Kähler form $\omega$ by filling in the other real direction; physically, the added part is the $B$-field of superstring theory. The Novikov parameter is precisely the exponential of this $t$: for a curve class $\beta_0 \in H_2(X)$, it is given by

$$q^{\beta_0} = e^{2\pi i \int_{\beta_0} t} = e^{2\pi i \int_{\beta_0} B} e^{-2\pi \int_{\beta_0} \omega}$$

The magnitude $\lvert q^{\beta_0}\rvert = e^{-2\pi \int_{\beta_0} \omega}$ of $q^{\beta_0}$ then carries the *symplectic volume* $\int_{\beta_0} \omega$ of the curve class $\beta_0$, and the phase $\arg q^{\beta_0} = 2\pi \int_{\beta_0} B$ carries the $B$-field. As the symplectic volume goes to $0$, the magnitude of $q$ goes to $1$ and quantum effects appear in full; as the symplectic volume goes to infinity, the magnitude of $q$ goes to $0$ and quantum effects disappear.

In the computation above, fixing a value of $q$ amounts to fixing the complexified Kähler class $t$, that is, both the $B$-field and $\omega$. By the formula above, $B$ has period $1$, and $\omega$ determines the radius in the direction set by $B$, so the moduli space of $q$ (or of $t$) is the algebraic torus $(\mathbb{C}^\ast)^r$ with $r=\dim_\mathbb{R} H^2(X, \mathbb{R})$. However, since $\omega$ is a Kähler form, it must lie inside the *Kähler cone* (that is, $\int_{\beta_0} \omega > 0$, or equivalently $\lvert q^{\beta_0}\rvert < 1$, for every effective curve class $\beta_0$). Strictly speaking, then, the moduli space is not the entire torus but an open region near the large volume limit $q = 0$, and $(\mathbb{C}^\ast)^r$ is the ambient algebraic torus containing it.

On the B-side, as we saw above, $q$ appears as a coefficient of the superpotential. For intuition, suppose that the resulting equation for the critical points has the form $\x^k=q$. Then its solutions, that is, the critical points, degenerate to a single point as $q$ goes to $0$, and otherwise they are separate singularities.

To formulate the mirror symmetry statement properly, we need to define the (small) *quantum cohomology* of $X$. One of the tools needed for studying the symplectic and complex structures of $X$ is the notion of a $J$-holomorphic curve. Using such curves, we can define the *quantum cup product* on the cohomology $H^\ast(X, \mathbb{C})$ of $X$ by the formula

$$\alpha \star_q \beta = \alpha \smile \beta + \sum_{\beta_0 \neq 0} q^{\beta_0} \sum_\gamma \langle \alpha, \beta, \gamma^\vee \rangle_{0, 3, \beta_0} \gamma$$

and this structure gives the (small) *quantum cohomology* $QH^\ast(X)$ of $X$. Intuitively, $\alpha\smile \beta$ in the formula above carries information about the intersection of the two classes $\alpha, \beta$, while the remaining terms account for *quantum* intersections, in which the classes do not actually meet but are connected through a curve of class $\beta_0$.

The mirror symmetry statement asserts that

$$\Jac(W_q) \cong QH^\ast(X_\Sigma)$$

This statement fits the picture we already have in several respects. For example, in the *classical limit* $q\rightarrow 0$, the quantum cohomology ring reduces to the classical cohomology ring; on the $\Jac(W_q)$ side, this corresponds to the singularities coming together and degenerating to a non-reduced singularity. Conversely, introducing quantum effects can be thought of as deforming the classical cohomology by the Novikov variable $q$ on the A-side, and as spreading the merged singularities apart on the B-side.

In general, studying the right-hand side $QH^\ast(X_\Sigma)$ of this isomorphism means counting curves that pass through several given classes simultaneously, which is regarded as a relatively complicated and difficult problem; mirror symmetry reduces it to a simple ring computation. Let us verify that the isomorphism does hold in the two simple cases $\mathbb{P}^1$ and $\mathbb{P}^2$.

::: Example 5 ($\mathbb{P}^1$ case)
In [Example 2](#ex2){: data-lid="m391m" }, we saw that the charge matrix of $\mathbb{P}^1$ is $Q = (1, 1)$. Therefore, the domain $\check{X}$ of the Hori-Vafa mirror is the submanifold of $(\mathbb{C}^\ast)^2$ satisfying the equation

$$\x_0 \x_1 = q$$

Since $\x_0 = q/\x_1$ on $\check{X}$, the superpotential can be written as

$$W_q(\x_1) = \x_1 + \frac{q}{\x_1}$$

and its critical points are the solutions of

$$\partial_{\x_1} W_q = 1 - \frac{q}{\x_1^2} = 0$$

namely the two points $\x_1 = \pm\sqrt{q}$. Hence the Jacobi ring is given by

$$\Jac(W_q) = \mathbb{C}[\x_1^\pm, q^\pm] / (\partial_{\x_1} W_q) \cong \mathbb{C}[H, q^\pm]/(H^2 - q),\qquad H := \x_1$$

The small quantum cohomology on the A-side is also simple. There is exactly one $\mathbb{P}^1$ passing through three points, so $\langle H, H, H \rangle_{0,3,1}^{\mathbb{P}^1} = 1$, while the classical cup product $H\smile H$ is $0$ for dimensional reasons. Thus $H \star_q H = q$, and the quantum cohomology is the graded $\mathbb{C}[q]$-polynomial algebra

$$QH^\ast(\mathbb{P}^1) = \mathbb{C}[H, q] \big/ (H^2 - q), \qquad \deg H = 2, \quad \deg q = 4$$

If we forget the grading and make $q$ invertible, this is exactly the same $\mathbb{C}$-algebra as the Jacobi ring above.
:::

As $q\rightarrow 0$, the two critical points $\pm\sqrt{q}$ come together at $\x_1=0$; this is the degeneration in the classical limit mentioned above. The curves in the following figure are the level curves of $\operatorname{Re}W_q$ through the two critical points, and each of them crosses itself at the critical point.

{% interactive Math/Mirror_Symmetry/Mirror_Symmetry_Overview-1 width="32em" alt="q and the two critical points of W_q" %}

As a slightly more complicated example, let us look at $\mathbb{P}^2$.

::: Example 6 ($\mathbb{P}^2$ case)
The mirror dual of $\mathbb{P}^2$ is defined by the equation

$$\x_0 \x_1 \x_2 = q$$

and the superpotential is given by

$$W_q(\x_1, \x_2) = \x_1 + \x_2 + \frac{q}{\x_1 \x_2}$$

The critical points are obtained by solving

$$\partial_{\x_1} W_q = 1 - \frac{q}{\x_1^2 \x_2} = 0, \qquad \partial_{\x_2} W_q = 1 - \frac{q}{\x_1 \x_2^2} = 0$$

and the solutions are the three points satisfying $\x_1=\x_2$, $\x_1^3=q$. Computing the Jacobi ring explicitly, we get

$$\Jac(W_q) = \mathbb{C}[\x_1^\pm, \x_2^\pm, q^\pm] \big/ (\partial_{\x_1} W_q, \partial_{\x_2} W_q) \cong \mathbb{C}[H, q^\pm]/(H^3 - q)$$

To compute the quantum cohomology in the A-model, we use the Gromov-Witten invariant

$$\langle H, H^2, H^2 \rangle_{0,3,1}^{\mathbb{P}^2} = 1$$

Geometrically, this reflects the facts that (i) there exists a unique line $L \cong \mathbb{P}^1 \subseteq \mathbb{P}^2$ passing through two generic points $P_1, P_2 \in \mathbb{P}^2$, (ii) this line meets a generic line $H_1 \subseteq \mathbb{P}^2$ at exactly one point, and (iii) the three points obtained in this way uniquely determine $f : \mathbb{P}^1 \xrightarrow{\sim} L$. It follows that the quantum cohomology is the graded $\mathbb{C}[q]$-polynomial algebra

$$QH^\ast(\mathbb{P}^2) = \mathbb{C}[H, q] \big/ (H^3 - q), \qquad \deg H = 2, \quad \deg q = 6$$

Here too, the expected isomorphism holds.
:::

More generally, what we saw in these two examples holds for every smooth projective toric Fano variety. In the next post, we examine the Batyrev mirror, which extends this to Calabi-Yau hypersurfaces in toric varieties.

---

**References**

**[CK]** D. A. Cox, S. Katz, *Mirror Symmetry and Algebraic Geometry*, Mathematical Surveys and Monographs **68**, AMS, 1999.  
**[MS]** K. Hori, S. Katz, A. Klemm, R. Pandharipande, R. Thomas, C. Vafa, R. Vakil, E. Zaslow, *Mirror Symmetry*, Clay Mathematics Monographs **1**, AMS, 2003.
