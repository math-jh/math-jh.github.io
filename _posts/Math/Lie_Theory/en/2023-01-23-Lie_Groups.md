---
title: "Lie Groups"
description: "We define Lie groups and Lie algebras and discuss the Lie correspondence. We also cover Cartan's closed subgroup theorem, the Baker-Campbell-Hausdorff formula, and the classification of abelian Lie groups."
excerpt: "The definition of a Lie group, Lie algebras, the matrix exponential, and the Lie correspondence"

categories: [Math / Lie Theory]
permalink: /en/math/lie_theory/Lie_groups
sidebar: 
    nav: "Lie_theory-en"

date: 2023-01-23
weight: 1
translated_at: 2026-05-31T16:00:05+00:00
translation_source: kimi-cli
last_polished_at: 2026-10-12T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The posts in this category cover Lie groups and Lie algebras. The definition of a Lie group is very simple.

::: Definition 1
A group $G$ is called a *Lie group* if it carries a manifold structure with respect to which the map

$$G\times G\rightarrow G;\qquad (x,y)\mapsto xy^{-1}$$

is $C^\infty$.
:::

In other words, a Lie group is a group that is at the same time a smooth manifold, with a differentiable structure that makes the two group operations, multiplication and inversion, smooth. More generally, a group with a topology that makes the group operations continuous is called a *topological group*, but we do not need this generalization for now.

A morphism between two Lie groups $G, H$ is a smooth map $f:G \rightarrow H$ that is also a group homomorphism. These data define the category $\LieGrp$, and the notion of isomorphism in it is the obvious one.

Here are some examples of Lie groups.

::: Example 2
Any finite-dimensional $\mathbb{R}$-vector space $\mathbb{R}^n$ is a Lie group under addition. This is clear, since the map

$$\mathbb{R}^n \times \mathbb{R}^n\rightarrow \mathbb{R}^n;\quad (\mathbf{x},\mathbf{y})\mapsto \mathbf{x}-\mathbf{y}$$

is smooth.
:::

::: Example 3
The $1$-torus $S^1$ is a Lie group when viewed as the multiplicative subgroup

$$S^1=\left\{z\in \mathbb{C}: \lvert z\rvert=1\right\}$$

of $\mathbb{C}$. More generally, it is easy to show that $G\times H$ is a Lie group for any Lie groups $G, H$, so any $n$-torus

$$T^n=(S^1)^n$$

is a Lie group. For example, $T^2$ behaves like a vector space in which one chosen point serves as the identity and the two great circles through that point, one in the equatorial direction and one perpendicular to it, serve as the *axes*. This comes from the isomorphism

$$\mathbb{R}/\mathbb{Z}\rightarrow S^1;\quad t\mapsto e^{2\pi i t}$$
:::

The next example is slightly more complicated than the previous two, and more widely used.

::: Example 4
The space $\Mat_{n\times k}(\mathbb{R})$ of all $n\times k$ matrices is an $nk$-dimensional vector space, and hence also a smooth manifold. In the case of $n\times n$ matrices, the smooth function $\det:\Mat_{n\times n}(\mathbb{R})\rightarrow \mathbb{R}$ defines the open submanifold

$$\GL(n; \mathbb{R}) =\left\{A\in \Mat_{n\times n}(\mathbb{R})\mid \det(A)\neq 0\right\}$$

On this submanifold, multiplication and inversion of matrices are well defined. Matrix multiplication is just a polynomial function, and inversion is just a rational function whose denominator does not vanish. Thus $\GL(n; \mathbb{R})$ is a Lie group under multiplication, and it has dimension $n^2$, like the original manifold $\Mat_{n\times n}(\mathbb{R})$.

Consider $\det:\GL(n; \mathbb{R})\rightarrow \mathbb{R}^\times$ again. We can define the subset $\SL(n; \mathbb{R})$ of $\GL(n;\mathbb{R})$ by

$$\SL(n;\mathbb{R})=\left\{A\in \GL(n; \mathbb{R})\mid \det(A)=1\right\}$$

The determinant is a polynomial in the entries of the matrix, hence smooth, and a short calculation shows that it is regular at every point. By [\[Differential Manifolds\] §Implicit Function Theorem, ⁋Corollary 4](/en/math/manifolds/implicit_function_theorem#cor4){: data-lid="g6h91" }, $\SL(n;\mathbb{R})$ is an $n^2-1$-dimensional manifold. The multiplication and inversion of $\GL(n;\mathbb{R})$ restrict to $\SL(n;\mathbb{R})$, so $\SL(n; \mathbb{R})$ is also a Lie group.

One can verify in a similar way that the classical matrix groups $\Omat(n)$, $\SO(n)$, $\Umat(n)$, $\SU(n)$, and so on also carry Lie group structures. More generally, [Theorem 5](#thm5){: data-lid="tie8d" } below shows that any closed subgroup of $\GL(n;\mathbb{R})$ is automatically a Lie group.
:::

Even if we do not know what the determinant looks like, linear algebra tells us what $\SL(n;\mathbb{R})$ looks like as a group. The following theorem shows, more generally, that any *closed* subgroup of an arbitrary Lie group $G$ is an embedded submanifold.

::: Theorem 5 (Cartan's closed subgroup theorem)
Let $G$ be a Lie group and $H \subseteq G$ a closed subgroup. Then $H$ carries a natural structure of an embedded smooth submanifold of $G$, and $H$ is itself a Lie group under this structure.
:::

## Lie Algebras

As mentioned above, the concept of a Lie group is itself quite simple. The interesting properties of Lie groups concern how they interact with one another. One of the simplest results is that a Lie group has nontrivial diffeomorphisms to itself that are easy to find.

::: Definition 6
For a Lie group $G$ and an element $g\in G$, the *left translation* $L_g$ by $g$ is the $C^\infty$ map defined by

$$L_g:G\rightarrow G;\qquad x\mapsto gx$$

Similarly, the right translation $R_g$ is defined by

$$R_g:G\rightarrow G;\qquad x\mapsto xg$$
:::

These maps are not Lie group homomorphisms, but they are smooth by definition and have inverses $L_{g^{-1}}$ and $R_{g^{-1}}$ respectively, so they are diffeomorphisms.

Among the vector fields on a Lie group, we are interested only in those preserved by these left translations. This leads to the following definition.

::: Definition 7
A vector field $X$ on a Lie group $G$ is called *left invariant* if $X$ is $L_g$-related to itself for every $g\in G$.
:::

That is, the equation

$$\dd{(L_g)}\circ X=X\circ L_g$$

holds, or more explicitly,

$$\left(\dd{(L_g)}\right)(X_p)=X_{gp}$$

for every $p\in G$. This equation shows that a left-invariant vector field $X$ on $G$ is determined by its value $X_p$ at *just one point* $p\in G$, and of course the most natural choice of $p$ is the identity element $e$ of $G$. Moreover, since the value of $X$ at each point arises in this way, one can also guess that the left invariance of $X$ implies its smoothness.

In other words, left-invariant vector fields on $G$ are precisely the same thing as elements of the tangent space $T_eG$ of $G$ at the identity. In [\[Differential Manifolds\] §Lie Derivative, ⁋Definition 5](/en/math/manifolds/Lie_derivative#def5){: data-lid="vayua" }, we defined an operation $[-,-]$ that makes $\mathfrak{X}(G)$ a Lie algebra over $\mathbb{R}$, so we may also ask whether the left-invariant vector fields form a subalgebra under this operation. We begin with the following definition, which generalizes $[-,-]$.

::: Definition 8
An $\mathbb{R}$-vector space $\mathfrak{g}$ is called a *Lie algebra* over $\mathbb{R}$ if it is equipped with an $\mathbb{R}$-bilinear *Lie bracket* $[-,-]:\mathfrak{g}\times\mathfrak{g}\rightarrow\mathfrak{g}$ satisfying the following two conditions.

1. (anticommutativity) $[x,y]=-[y,x]$,
2. (Jacobi identity) $[[x,y],z]+[[y,z],x]+[[z,x],y]=0$
:::

The following proposition then holds.

::: Proposition 9
Let $G$ be a Lie group, and let $\mathfrak{g}$ be the collection of all left-invariant vector fields on $G$.

1. $\mathfrak{g}$ is an $\mathbb{R}$-vector space, and the map $\alpha:\mathfrak{g} \rightarrow T_eG$ defined by
    
    $$\alpha(X)=X_e$$
    
    is an isomorphism.
2. Any $X\in\mathfrak{g}$ is $C^\infty$.
3. For any $X,Y\in\mathfrak{g}$, the Lie bracket $[X,Y]$ of $X$ and $Y$ is also left invariant, and therefore $\mathfrak{g}$ is a Lie algebra over $\mathbb{R}$.
:::
::: Proof
1. It is obvious that $\mathfrak{g}$ is an $\mathbb{R}$-vector space under addition and scalar multiplication of vector fields, and that $\alpha$ is linear. It remains to show that $\alpha$ is an isomorphism, and since $T_eG$ is a finite-dimensional vector space, it suffices to show that $\alpha$ is bijective. First, suppose that $\alpha(X)=\alpha(Y)$ for some $X,Y\in\mathfrak{g}$. Then for any $g\in G$,
  
    $$X_g=(\dd{L_g})_e(X_e)=(\dd{L_g})_e(Y_e)=Y_g$$

    so $X=Y$. Conversely, given any $v\in T_eG$, define $X_g$ to be $(\dd{L_g})_e(v)$. Then $X$ is obviously a left-invariant vector field with $\alpha(X)=v$.
2. To show that $X\in\mathfrak{g}$ is $C^\infty$, it suffices to show that $Xf$ is $C^\infty$ for an arbitrary function $f$. ([\[Differential Manifolds\] §Vector Fields, ⁋Proposition 2](/en/math/manifolds/vector_fields#prop2){: data-lid="xu8xk" }) For any $p\in G$,
    
    $$(Xf)(p)=X_pf=(\dd{L_p})_e(X_e)f=X_e(f\circ L_p)$$
    
    so this amounts to showing that the function $p\mapsto X_e(f\circ L_p)$ is $C^\infty$. Write the multiplication of $G$ as $m:G\times G\rightarrow G$, and write the two natural embeddings of $G$ into $G\times G$ as

    $$\iota_1^p: x\mapsto (x,p),\qquad \iota_2^p:x\mapsto (p,x)$$

    Choose a $C^\infty$ vector field satisfying $Y_e=X_e$, and consider the new vector field $(0,Y)$ on $G\times G$. Since $f\circ m$ is a $C^\infty$ function and $(0,Y)$ is a $C^\infty$ vector field, $(0,Y)(f\circ m)$ is a $C^\infty$ function, and therefore the composition $\bigl((0,Y)(f\circ m)\bigr)\circ\iota_1^e$ is also $C^\infty$. Now for any $p\in G$, under the isomorphism

    $$T_{(x,y)}(M\times N)\cong T_xM\oplus T_yN$$

    we have

    $$\begin{aligned}\bigl((0,Y)(f\circ m)\bigr)(\iota_1^e(p))&=(0,Y)_{(p,e)}(f\circ m)=0_p(f\circ m\circ\iota_1^e)+Y_e(f\circ m\circ\iota_2^p)\\&=X_e(f\circ m\circ\iota_2^p)=X_e(f\circ L_p)\end{aligned}$$

    which gives the desired result.
3. This is obvious by [\[Differential Manifolds\] §Lie Derivative, ⁋Proposition 9](/en/math/manifolds/Lie_derivative#prop9){: data-lid="zhs7c" }.
:::

The Lie algebra $\mathfrak{g}$ obtained in this way is called the *Lie algebra of $G$*. It is customary to denote the Lie algebra of a Lie group $G$ by the corresponding lowercase Fraktur letter $\mathfrak{g}$.

As a special example, the group $\Diff(M)$ of diffeomorphisms of an arbitrary manifold $M$ to itself can be regarded as an infinite-dimensional Lie group. Its tangent space at the identity $\id_M$ consists of suitable equivalence classes of curves in $\Diff(M)$ passing through $\id_M$, and in view of [\[Differential Manifolds\] §Vector Fields, ⁋Theorem 6](/en/math/manifolds/vector_fields#thm6){: data-lid="aymg8" }, this information is contained precisely in $\mathfrak{X}(M)$. In this way, the Lie algebra $\mathfrak{g}$ of a Lie group $G$ defines the infinitesimal action of $G$ on itself.

::: Example 10
[Example 2](#ex2){: data-lid="hqbds" }, [Example 3](#ex3){: data-lid="427al" }, and $\GL(n;\mathbb{R})$ from [Example 4](#ex4){: data-lid="be31p" } all come from vector spaces, so their tangent spaces are isomorphic to the original vector spaces. The tangent space of $\mathbb{R}^n$ is $\mathbb{R}^n$ itself, and similarly the tangent space of the $n$-torus $T^n\cong \mathbb{R}^n/\mathbb{Z}^n$ at each point is the space $\mathbb{R}^n$ we had before taking the quotient topology. Likewise, $\GL(n;\mathbb{R})$ is an open submanifold of the vector space $\Mat_n(\mathbb{R})$, so its tangent space at each point is $\Mat_n(\mathbb{R})$.
:::

Finding the Lie algebra of $\SL(n;\mathbb{R})$, however, requires a slightly more complicated calculation. Specifically, we need to know the differential of the determinant map $\GL(n; \mathbb{R})\rightarrow \mathbb{R}$.

## Matrix Exponential

On any finite-dimensional vector space over $\mathbb{R}$, all norms are topologically equivalent, and each of them defines a complete metric by the completeness of $\mathbb{R}$. In particular, the operator norm on $\Mat_n(\mathbb{R})$ satisfies

$$\lVert XY\rVert\leq\lVert X\rVert\lVert Y\rVert$$

Combining these facts, we see that for any $X\in\Mat_n(\mathbb{R})$ the *matrix exponential*

$$\exp(X)=\sum_{k=0}^\infty\frac{X^k}{k!}$$

is well defined.

The following proposition is essentially a result of linear algebra and calculus.

::: Proposition 11
For any $X\in\Mat_n(\mathbb{R})$,

$$\frac{d}{\dd{t}}\exp(tX)=X\exp(tX)=\exp(tX)X$$

holds.
:::

Since matrix multiplication is not commutative, the formula

$$\exp(A)\exp(B)=\exp(A+B)$$

does *not* hold in general. It does hold, however, if the two matrices $A,B$ commute. In particular, the calculation

$$\exp(tX)\exp(-tX)=\exp(tX-tX)=\exp(O)=I$$

shows that $\exp(tX)$ is always invertible. Thus

$$t\mapsto \exp(tX)$$

is a curve in $\GL(n; \mathbb{R})$, and by the preceding proposition its derivative at $t=0$ is clearly

$$\frac{d}{\dd{t}}\exp(tX)\bigg\vert_{t=0}=X$$

Geometrically, this means that given an arbitrary tangent vector

$$X\in T_I\GL(n;\mathbb{R})=\Mat_n(\mathbb{R})$$

at $I=\exp(O)$, $t\mapsto \exp(tX)$ is a curve whose velocity at the point $I$ is $X$.

Finding the tangent vectors of $\SL(n;\mathbb{R})$ now amounts to singling out the matrices $X$ for which this curve stays in $\SL(n;\mathbb{R})$, at least for a short time. For this, we can use the following proposition.

::: Proposition 12
For any $X\in\Mat_n(\mathbb{R})$, $\det(\exp X)=\exp(\tr X)$ holds.
:::

This too can be proved using elementary linear algebra. From

$$\det(\exp tX)=\exp(\tr(tX))=\exp(t\cdot\tr X)$$

we see that the matrices $X$ we want are exactly those with $\tr X=0$. That is, the tangent space of $\SL(n;\mathbb{R})$ consists of the matrices satisfying $\tr X=0$, and this condition defines an $n^2-1$-dimensional vector space.

The following definition generalizes the left-invariant vector fields examined above.

::: Definition 13
A form $\omega$ on a Lie group $G$ is called *left invariant* if $L_g^\ast\omega=\omega$ for every $g\in G$. The collection of left-invariant $k$-forms on $G$ is denoted by $\Omega_\text{l.inv}^k(G)$, and the collection of all left-invariant forms on $G$ is denoted by $\Omega_\text{l.inv}^\ast(G)$.
:::

In particular, the elements of $\Omega_\text{l.inv}^1(G)$ are called *Maurer-Cartan forms*.

The following proposition can be proved in the same way as [Proposition 9](#prop9){: data-lid="agqg2" }.

::: Proposition 14
For a Lie group $G$ and $\Omega_\text{l.inv}^\ast(G)$, the following hold.

1. Any element of $\Omega_\text{l.inv}^\ast(G)$ is $C^\infty$. 
2. $\Omega_\text{l.inv}^\ast(G)$ is an $\mathbb{R}$-subalgebra of $\Omega^\ast(G)$, and the map $\omega\mapsto\omega_e$ is an $\mathbb{R}$-algebra isomorphism from $\Omega_\text{l.inv}^\ast(G)$ to $\bigwedge(T_e^\ast G)$.
3. For any $\omega\in\Omega_\text{l.inv}^1(G)$ and any left-invariant vector field $X$, $\omega(X)$ is a constant function on $G$.
4. For any $\omega\in\Omega_\text{l.inv}^1(G)$ and $X,Y\in\mathfrak{g}$,
    
    $$\dd{\omega}(X,Y)=-\omega[X,Y]$$

    holds.
5. Given a basis $X_1,\ldots, X_d$ of $\mathfrak{g}$ and its dual basis $\omega_1,\ldots,\omega_d$, there exist $d^3$ constants $c_{ij}^k$ satisfying
    
    $$[X_i,X_j]=\sum_{k=1}^d c_{ij}^kX_k$$

    They satisfy the two conditions

    $$c_{ij}^k+c_{ji}^k=0,\qquad\sum_r (c_{ij}^rc_{rk}^s+c_{jk}^rc_{ri}^s+c_{ki}^rc_{rj}^s)=0\quad\text{for all $s$}$$

    and therefore

    $$\dd{\omega_i}=\sum_{j < k} c_{jk}^i\omega_k\wedge\omega_j$$

    holds.
:::

## Lie Correspondence

As above, the tangent space of any manifold can be thought of in terms of germs of curves. Hence, for any Lie group $G$ with Lie algebra $\mathfrak{g}$, we can associate a curve in $G$ to each element of $\mathfrak{g}$. In this way, the Lie algebra can reveal all the information about the Lie group. More precisely, to read off information about $G$ through curves, there must be a way of associating these curves, and it must be unique (up to homotopy), so the Lie algebra contains all the information about simply connected Lie groups. In this section, we examine this correspondence in a little more detail, though without proofs.

The Lie correspondence is a collection of results relating Lie groups and Lie algebras in the following way.

::: Theorem 15
The following hold.

1. Let $G,H$ be Lie groups with Lie algebras $\mathfrak{g},\mathfrak{h}$, and let $L:\mathfrak{g} \rightarrow \mathfrak{h}$ be a homomorphism. If $G$ is simply connected, then there exists a unique homomorphism $F:G \rightarrow H$ satisfying $\dd{F}=L$.
2. For any finite-dimensional real Lie algebra $\mathfrak{g}$, there exists a simply connected Lie group $G$ whose Lie algebra is $\mathfrak{g}$.
:::

In other words, the functor $\Lie:\LieGrp \rightarrow \LieAlg$ from $\LieGrp$ to $\LieAlg$ gives an equivalence of categories when restricted to the full subcategory of $\LieGrp$ consisting of simply connected Lie groups.

Apart from its category-theoretic consequences, this theorem allows us, for example, to define an exponential map similar to the matrix exponential for any Lie group $G$ with Lie algebra $\mathfrak{g}$. Since $(\mathbb{R},+)$ is a 1-dimensional simply connected Lie group, its Lie algebra is also 1-dimensional, and thus a Lie algebra homomorphism from it to another Lie algebra is uniquely determined by the image of the basis $d/\dd{t}$. If $d/\dd{t}$ is sent to $X\in \mathfrak{g}$, applying [Theorem 15](#thm15){: data-lid="n81nj" } to this Lie algebra homomorphism yields a Lie group homomorphism $\gamma: \mathbb{R}\rightarrow G$, which defines the desired curve.

::: Definition 16
Let $G$ be a Lie group with Lie algebra $\mathfrak{g}$. For an element $X\in \mathfrak{g}$, denote by $\gamma_X$ the curve obtained by the above process. We define $\exp:\mathfrak{g}\rightarrow G$ by $X\mapsto \gamma_X(1)$.
:::

In particular, when $G$ is a matrix Lie group as above, one can verify that this definition gives the matrix exponential.

Intuitively, the Lie algebra reads off information about the Lie group through the exponential. To say that it really knows the Lie group, we must be able to recover the group operation of the Lie group from it, at least locally. The following result makes this possible.

::: Theorem 17 (Baker-Campbell-Hausdorff)
For a Lie group $G$ with Lie algebra $\mathfrak{g}$ and $X,Y\in \mathfrak{g}$, the formula

$$\exp(X)\exp(Y)=\exp\left(X+Y+\frac{1}{2}[X,Y]+\frac{1}{12}[X,[X,Y]]+\frac{1}{12}[Y,[Y,X]]+\cdots\right)$$

holds.
:::

Strictly speaking, the above *theorem* says nothing about the coefficients of the terms hidden in $\cdots$, but these are rarely needed explicitly. What matters is that when we multiply two elements of the Lie group lying in the directions specified by $X,Y$ in the Lie algebra, the product lies in the direction given by the sum of a linear combination of $X,Y$ and their Lie brackets, and that this series converges if $X,Y$ are sufficiently small. Since any element of $G$ near the identity $e$ can be written in the form $g=\exp(X)$, this theorem contains exactly all the information about the group operation of $G$ (near the identity). More concretely, we can view the Lie algebra $\mathfrak{g}$ as a manifold and $\exp: \mathfrak{g}\rightarrow G$ as a smooth map between manifolds, whose differential at $0\in \mathfrak{g}$ is precisely $\id_\mathfrak{g}$. Hence there is a suitable neighborhood $U$ of $0$ in $\mathfrak{g}$ such that $\exp$ defines a diffeomorphism between $U$ and $\exp(U)$ (in particular, this local diffeomorphism has an inverse $\log$), but we cannot say how the exponential map behaves outside this $U$.

In light of [Theorem 15](#thm15){: data-lid="e1oh4" } above, it is natural to ask whether, given a Lie group $G$ with Lie algebra $\mathfrak{g}$ and a Lie subalgebra $\mathfrak{h}$ of $\mathfrak{g}$, there exists a Lie subgroup $H$ of $G$ whose tangent space at the identity is $\mathfrak{h}$. By definition, a Lie subalgebra is closed under the Lie bracket, so by [\[Differential Manifolds\] §Distribution, ⁋Theorem 3](/en/math/manifolds/distribution#thm3){: data-lid="nl83g" } it defines a submanifold of $G$. This submanifold should also have a group operation by [Theorem 17](#thm17){: data-lid="sqt1y" } above, but the problem is that, as pointed out earlier, that theorem works only locally. If $G$ is simply connected, however, there is no topological obstacle to extending this to all of $G$, so the following theorem holds.

::: Theorem 18
Let $G$ be a simply connected Lie group with Lie algebra $\mathfrak{g}$, and let $\mathfrak{h}$ be a Lie subalgebra of $\mathfrak{g}$. Then there exists a Lie subgroup $H$ of $G$ whose Lie algebra is $\mathfrak{h}$.
:::

## Classification of Abelian Lie Groups

Finally, we classify abelian Lie groups. By definition, an abelian Lie group is one whose group operation is commutative. Consider the inner automorphism

$$\rho_g: G \rightarrow G; \quad h\mapsto \rho_g(h)=ghg^{-1}$$

([\[Algebraic Structures\] §Group Action, ⁋Proposition 9](/en/math/algebraic_structures/group_actions#prop9){: data-lid="tnvix" }). This is a Lie group automorphism, so differentiating it at the identity $h=e$ gives a map $\dd{\rho_g}: \mathfrak{g}\rightarrow \mathfrak{g}$, which is a Lie algebra automorphism.

::: Definition 19
For a Lie group $G$, the map

$$\Ad:G\rightarrow \Aut(\mathfrak{g});\quad g\mapsto \dd{\rho_g}$$

is called the *adjoint representation* of $G$. The map

$$\ad: \mathfrak{g}\rightarrow \Lie(\Aut(\mathfrak{g}))$$

obtained by differentiating this is called the *adjoint representation* of $\mathfrak{g}$.
:::

The flow of a left-invariant vector field $X$ is given by the right translations $R_{\exp(tX)}$, so on a sufficiently small scale the adjoint representation of $G$ amounts exactly to the Lie derivative. Therefore, by [\[Differential Manifolds\] §Lie Derivative, ⁋Proposition 4](/en/math/manifolds/Lie_derivative#prop4){: data-lid="1jly4" }, the formula

$$\ad(X)Y =[X,Y]$$

holds. We also have the following theorem.

::: Theorem 20
For a connected compact Lie group $G$, the following hold.

1. $\dd{\exp}_0=\id_\mathfrak{g}$
2. $\Ad\circ\exp=\exp_{\GL(\mathfrak{g})}\circ \ad$
3. $\rho_x\circ\exp=\exp\circ\Ad(x)$
:::

If $G$ is abelian, then $\rho_g$ is simply the identity map, so $\Ad_g(X)=X$ for any $g\in G$ and any $X\in \mathfrak{g}$. Hence the adjoint representation of $\mathfrak{g}$, being the differential of $\Ad$, is $0$. That is, the Lie bracket on the Lie algebra of any abelian Lie group is always $0$, and we call such a Lie algebra *abelian*. The name is fitting, because by [Definition 8](#def8){: data-lid="teexh" } this is the only way for an anticommutative Lie bracket to be commutative as well.

In particular, when $G$ is abelian, [Theorem 17](#thm17){: data-lid="d6029" } gives $\exp(X+Y)=\exp(X)\exp(Y)$, so $\exp$ is a group homomorphism. Moreover, in this case the expression inside $\exp$ on the right-hand side of [Theorem 17](#thm17){: data-lid="ocmgz" } always converges, and as a result $\exp$ is a *surjective* group homomorphism (when $G$ is connected). Therefore, by the first isomorphism theorem,

$$G\cong \mathfrak{g}/\ker(\exp)$$

Now $\mathfrak{g}$ is an $n$-dimensional $\mathbb{R}$-vector space, and since $\exp$ is a local diffeomorphism, $\ker(\exp)$ is a *discrete* additive subgroup. It is well known that such a subgroup is $\mathbb{Z}^k$, and therefore

$$G\cong \mathfrak{g}/\ker(\exp)\cong \mathbb{R}^n/\mathbb{Z}^k\cong T^k\times \mathbb{R}^{n-k}$$

Thus a connected abelian Lie group is necessarily a product of a torus and $\mathbb{R}^{n-k}$, and in particular a compact connected abelian Lie group is necessarily a torus.

---

**References**

**[War]** Frank W. Warner. *Foundations of Differentiable Manifolds and Lie Groups*, Graduate texts in mathematics, Springer, 2013  

---
