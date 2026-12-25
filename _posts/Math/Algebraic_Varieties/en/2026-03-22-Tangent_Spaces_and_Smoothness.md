---
title: "Tangent Spaces and Smoothness"
description: "We generalize the tangent spaces of differential geometry to algebraic varieties and define the Zariski tangent and cotangent spaces. For affine varieties, we describe tangent vectors explicitly in terms of differentials of functions."
excerpt: "Definition of the Zariski tangent space and the Jacobian criterion"

categories: [Math / Algebraic Varieties]
permalink: /en/math/algebraic_varieties/tangent_spaces_and_smoothness
sidebar:
    nav: "algebraic_varieties-en"

date: 2026-03-22
weight: 6
translated_at: 2026-08-18T20:45:04+00:00
translation_source: kimi-cli
last_polished_at: 2026-09-23T19:15:05+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
In algebraic geometry, as in differential geometry, the tangent space is a key tool for understanding the local structure of a variety.

## Definition of the Tangent Space

In differential geometry, we considered the sheaf $\mathcal{C}^\infty_M$ of smooth functions on $M$ and saw that the set of all germs vanishing at a point $x\in M$,

$$\mathfrak{m}_x=\{\mathbf{f}\in \mathcal{C}^\infty_x\mid \mathbf{f}(x)=0\}$$

is a maximal ideal. We then proved that the tangent space can be viewed as

$$(\mathfrak{m}_x/\mathfrak{m}_x^2)^\ast$$

([\[Manifolds\] §Cotangent Space, ⁋Lemma 1](/en/math/manifolds/cotangent_space#lem1){: data-lid="e8oou" }). This point of view does not usually receive much attention in differential geometry, but it is of great help in generalizing the notion to algebraic varieties. Let us restrict to the affine case for convenience. We already know what functions on an algebraic variety are ([§Quasi-Projective Varieties, ⁋Definition 5](/en/math/algebraic_varieties/quasi_projective_varieties#def5){: data-lid="sw2pg" }), and we also know that the functions vanishing at $x\in X$ form the maximal ideal of $\mathbb{K}[X]$ corresponding to this point. We therefore define

$$\mathfrak{m}_x=\{f\in \mathbb{K}[X]\mid f(x)=0\}$$

and consider the localization $\mathbb{K}[X]_{\mathfrak{m}_x}=\mathcal{O}_{X,x}$ of $\mathbb{K}[X]$ at this maximal ideal. ([\[Commutative Algebra\] §Localization, ⁋Definition 4](/en/math/commutative_algebra/localization#def4){: data-lid="jp9uw" }) Geometrically, in view of [§Affine Varieties, ⁋Definition 14](/en/math/algebraic_varieties/affine_varieties#def14){: data-lid="m6r3n" }, its elements can be defined as the germs of regular functions at the point $x$.

::: Definition 1
We define the *Zariski tangent space* $T_x X$ of a variety $X$ at a point $x$ by

$$T_x X = (\mathfrak{m}_x / \mathfrak{m}_x^2)^\ast$$

where $\mathfrak{m}_x$ is the unique maximal ideal of the local ring $\mathcal{O}_{X,x}$ at the point $x$.
:::

The key point of this definition is that the quotient $\mathfrak{m}_x / \mathfrak{m}_x^2$ contains the first-order infinitesimal data at $x$, so we define it to be the *Zariski cotangent space* $T_x^\ast X$. Its dual $T_x X$ is then the space of linear functionals acting on this data, i.e., of directional derivative operators, and this definition agrees with defining $T_xX=\Der_\mathbb{K}(\mathcal{O}_{X,x}, \mathbb{K})$.

We do not use $\epsilon$-$\delta$ differentiation in the style of analysis, but varieties are essentially defined by polynomials, and these can be differentiated formally: the derivative of $\x^n$ is $n\cdot \x^{n-1}$. For affine varieties, this can be written down more explicitly.

::: Proposition 2
Consider an affine variety $X = Z(f_1, \ldots, f_k) \subseteq \mathbb{A}^n$ and the corresponding ideal $I(X) = (f_1, \ldots, f_k)$. Then at a point $x = (x_1, \ldots, x_n)$ of $X$,

$$T_x X \cong \{v \in \mathbb{K}^n \mid (\dd{f_i})_x(v) = 0 \text{ for all } i\}$$

Here, $(\dd{f_i})_x$ is the differential of $f_i$ at $x$, given by

$$(\dd{f_i})_x(v) = \sum_{j=1}^n \frac{\partial f_i}{\partial \x_j}(x) v_j$$
:::

::: Proof
Consider the coordinate ring $\mathbb{K}[X] = \mathbb{K}[\x_1, \ldots, \x_n] / (f_1, \ldots, f_k)$ of $X$. Since $\mathfrak{m}_x = (\x_1 - x_1, \x_2 - x_2, \ldots, \x_n - x_n) / (f_1, \ldots, f_k)$, we have

$$\mathfrak{m}_x / \mathfrak{m}_x^2 \cong (\x_1 - x_1, \x_2 - x_2, \ldots, \x_n - x_n) / \left( (\x_1 - x_1, \x_2 - x_2, \ldots, \x_n - x_n)^2 + (f_1, \ldots, f_k) \right)$$

Taylor expanding each $f_i$ at $x$ gives

$$f_i = \sum_{j=1}^n \frac{\partial f_i}{\partial \x_j}(x) (\x_j - x_j) + \text{higher order terms}$$

and the higher order terms lie in $(\x_1 - x_1, \x_2 - x_2, \ldots, \x_n - x_n)^2$. Thus, in $\mathfrak{m}_x / \mathfrak{m}_x^2$, the linear parts $\sum_j \frac{\partial f_i}{\partial \x_j}(x) (\x_j - x_j)$ of the $f_i$ become zero.

On the other hand, $\mathfrak{m}_x / \mathfrak{m}_x^2$ is spanned by the $\x_j - x_j$, so it can be viewed as a quotient of $\mathbb{K}^n$. The kernel of the differential $(\dd{f_i})_x$ then corresponds exactly to the directions that vanish in $\mathfrak{m}_x / \mathfrak{m}_x^2$. Taking the dual, we obtain

$$T_x X = (\mathfrak{m}_x / \mathfrak{m}_x^2)^\ast \cong \{v \in \mathbb{K}^n \mid (\dd{f_i})_x(v) = 0 \text{ for all } i\}$$
:::

The proof looks complicated because it is written in the language of maximal ideals, but the underlying idea is simple if one considers $X=Z(f_i)$. In this case, $(\dd{f_i})_x(v)=0$ (if we view $\mathbb{K}^n$ as $\mathbb{A}^n$) defines precisely the (ordinary) tangent space of the hypersurface $Z(f_i)$ in $\mathbb{A}^n$. By itself, [Proposition 2](#prop2){: data-lid="al1b1" } applies only to affine varieties, but since any point $x$ of an arbitrary variety $X$ has an affine neighborhood, it essentially applies to all varieties. The same is true of the following proposition on the dimension of the tangent space.

::: Proposition 3
$T_x X$ is a $\mathbb{K}$-vector space, and its dimension is $n - \rank(J_x)$. Here, $J_x$ is the $k \times n$ Jacobian matrix

$$J_x = \left(\frac{\partial f_i}{\partial \x_j}(x)\right)_{1 \le i \le k, 1 \le j \le n}$$
:::
::: Proof
Each $(\dd{f_i})_x: \mathbb{K}^n \rightarrow \mathbb{K}$ is a linear functional. By [Proposition 2](#prop2){: data-lid="7mu28" }, $T_x X$ is the intersection of their kernels, hence a subspace of $\mathbb{K}^n$. The rows of the Jacobian matrix $J_x$ are the coordinate expressions of these linear functionals, so

$$T_x X = \ker(J_x) = \{v \in \mathbb{K}^n \mid J_x v = 0\}$$

By the rank-nullity theorem, $\dim T_x X = n - \rank(J_x)$.
:::

## Smooth Points and Singular Points

In differential geometry, the dimension of the tangent space at any point always equals the dimension of the manifold. However, this is because the definition of a manifold is rather restrictive. In algebraic geometry, even an affine variety defined by a single polynomial may fail to be a manifold (in the classical picture). ([Example 6](#ex6){: data-lid="j68fl" }, [Example 7](#ex7){: data-lid="v3t8c" }) Nevertheless, the dimension of the tangent space is not completely unrelated to that of the variety.

::: Proposition 4
For any point $x$ of an irreducible variety $X$, we have $\dim T_x X \ge \dim X$.
:::

::: Proof
We prove only the affine case. Let $X = Z(f_1, \ldots, f_k) \subseteq \mathbb{A}^n$ be irreducible with $\dim X = d$. Consider the local ring $\mathcal{O}_{X,x} = \mathbb{K}[X]_{\mathfrak{m}_x}$ at the point $x \in X$. Since $X$ is irreducible, $\mathbb{K}[X]$ is a finitely generated $\mathbb{K}$-algebra and a domain, and since $\mathfrak{m}_x$ is a maximal ideal, $\dim \mathbb{K}[X]/\mathfrak{m}_x = 0$. Therefore, the dimension formula of [\[Commutative Algebra\] §Noether Normalization, ⁋Theorem 4](/en/math/commutative_algebra/noether_normalization#thm4){: data-lid="yf6jy" } gives $\codim \mathfrak{m}_x = \dim \mathbb{K}[X]$. Since the codimension of a prime ideal is defined as the dimension of the localization at that ideal ([\[Commutative Algebra\] §Krull Dimension, ⁋Definition 2](/en/math/commutative_algebra/Krull_dimension#def2){: data-lid="9xpt6" }), we obtain

$$\dim \mathcal{O}_{X,x} = \codim \mathfrak{m}_x = \dim \mathbb{K}[X] = \dim X = d$$

Here the third equality follows from [§Dimension, ⁋Proposition 2](/en/math/algebraic_varieties/dimension#prop2){: data-lid="mni2r" }.

In general, for a Noetherian local ring $(R, \mathfrak{m})$, we have $\dim_{\mathbb{K}}(\mathfrak{m}/\mathfrak{m}^2) \ge \dim R$. ([\[Commutative Algebra\] §System of Parameters, ⁋Proposition 2](/en/math/commutative_algebra/system_of_parameters#prop2){: data-lid="1dm9u" }) Therefore,

$$\dim T_x X = \dim_{\mathbb{K}}(\mathfrak{m}_x/\mathfrak{m}_x^2) \ge \dim \mathcal{O}_{X,x} = d = \dim X$$
:::

To build intuition, it is useful to examine when the inequality is strict. Points where this happens are called singular points.

::: Definition 5
A point $x \in X$ is called a *smooth point* (or *nonsingular point*) if $\dim T_x X = \dim X$. Otherwise (i.e., if $\dim T_x X > \dim X$), it is called a *singular point*.
:::

::: Example 6 (Smooth points)
1. Every point of $\mathbb{A}^n$ is a smooth point. Since $\mathbb{A}^n$ has no defining equation, $T_x \mathbb{A}^n = \mathbb{K}^n$, and $\dim T_x \mathbb{A}^n = n = \dim \mathbb{A}^n$.
2. Every point of the parabola $Z(\y - \x^2)$ is a smooth point. For $f = \y - \x^2$, we have $J_{(x,y)} = (-2x, 1)$, which is nonzero at every point. Therefore, $\dim T_x X = 2 - 1 = 1 = \dim X$.
:::

::: Example 7 (Singular points)
1. (Node) Consider $X = Z(\y^2 - \x^2(\x+1)) \subseteq \mathbb{A}^2$. This curve splits into two branches at the origin.

    {% diagram Math/Algebraic_Varieties/Tangent_Spaces_and_Smoothness-1.svg width="23.28em" alt="nodal_curve" %}

    The Jacobian of this curve is

    $$J_{(x,y)} = \begin{pmatrix} -2x - 3x^2 & 2y \end{pmatrix}$$

    so the Jacobian at the origin is $(0,0)$, and thus the origin is a singular point by [Proposition 3](#prop3){: data-lid="8xcpk" }. Geometrically, the fact that the tangent space is 2-dimensional means that it contains the tangent directions of both branches. Concretely, since $\y^2 - \x^2(\x+1) \approx \y^2 - \x^2 = (\y-\x)(\y+\x)$, the curve looks like the union of the two lines $\y = \x$ and $\y = -\x$ near the origin. The node is one of the *mildest* singular points.
2. (Cusp) Now consider $Z(\y^2 - \x^3)\subseteq \mathbb{A}^2$.

    {% diagram Math/Algebraic_Varieties/Tangent_Spaces_and_Smoothness-2.svg width="18.91em" alt="cusp" %}

    The origin is a singular point of this curve. To verify this, we compute the Jacobian

    $$J_{(x,y)}=\begin{pmatrix}-3x^2&2y\end{pmatrix}$$

    and find that $\nabla f(0,0) = (0, 0)$ at the origin. Geometrically, the fact that the tangent space is 2-dimensional here means that every direction is *tangent* at the origin, which indicates that the curve is too sharp to have a tangent line in any direction.
:::

In the examples above, we implicitly used the following proposition.

::: Proposition 8 (Jacobian criterion)
Consider an affine variety $X = Z(f_1, \ldots, f_k) \subseteq \mathbb{A}^n$ and the corresponding ideal $I(X) = (f_1, \ldots, f_k)$. Then a point $x \in X$ is a smooth point if and only if the rank of the Jacobian matrix $J_x$ is $n - \dim X$.
:::

::: Proof
In [Proposition 3](#prop3){: data-lid="m1m08" }, we showed that $\dim T_x X = n - \rank(J_x)$. By [Definition 5](#def5){: data-lid="7lboh" }, $x$ is a smooth point if $\dim T_x X = \dim X$. Therefore, $x$ is a smooth point if and only if

$$n - \rank(J_x) = \dim X$$

that is, $\rank(J_x) = n - \dim X$.
:::

## Existence of Smooth Points

Any algebraic variety is smooth at most of its points. To show this, we need the notion of a *generic point*.

::: Definition 9
The *generic point* $\eta$ of an irreducible variety $X$ is the unique point belonging to every nonempty open subset of $X$.
:::

In the affine case $X = \Spec A$, $\eta$ corresponds to the minimal prime ideal of $A$ (i.e., the ideal $(0)$), and the local ring $\mathcal{O}_{X,\eta}$ is precisely the function field $K(X) = \Frac(A)$. Geometrically, the generic point can be thought of as the *most general point* of $X$, a point that does not have any special property of $X$. This idea is used in the following proof.

::: Proposition 10
For an irreducible variety $X$, the set $X_\sm$ of smooth points is a dense open subset of $X$. In particular, $X_\sm \ne \emptyset$.
:::

::: Proof
Let $X = Z(f_1, \ldots, f_k) \subseteq \mathbb{A}^n$ have dimension $\dim X = d$. By [Proposition 8](#prop8){: data-lid="0bvq4" },

$$X_\sm = \{x \in X \mid \rank(J_x) = n - d\}$$

We now show that this set is a dense open subset. It is relatively clear that $X_\sm$ is open. By [Proposition 3](#prop3){: data-lid="btlno" } and [Proposition 4](#prop4){: data-lid="5z43n" }, we have $n - \rank(J_x) = \dim T_x X \ge d$ at any point of $X$, so $\rank(J_x) \le n-d$ holds automatically. Hence on $X$, the condition that the rank is exactly $n-d$ is equivalent to the condition that it is at least $n-d$. The latter holds if and only if some $(n-d) \times (n-d)$ submatrix has determinant different from $0$, which is an open condition in the Zariski topology. Therefore, $X_\sm$ is an open subset of $X$.

Showing that $X_\sm$ is nonempty is somewhat technical. The idea is that the Jacobian matrix $J=(...)$ has rank $n-d$ over the function field $K(X)$, so some $(n-d)\times (n-d)$ minor is nonzero in $K(X)$, and the (nonempty) open set where this minor does not vanish is contained in $X_\sm$. Therefore, $X_\sm$ is nonempty, and any nonempty open subset is dense by irreducibility.
:::

We can now make the following definition.

::: Definition 11
A variety $X$ is called *smooth* (or *nonsingular*) if every point is a smooth point, i.e., $X_\sm = X$. Otherwise (i.e., if a singular point exists), it is called *singular*.
:::

::: Example 12
The varieties in [Example 6](#ex6){: data-lid="6769r" } are all smooth, and all the varieties in [Example 7](#ex7){: data-lid="ynyr4" } are singular.
:::

## Tangent Cone

At a singular point, the tangent space is too large to accurately reflect the local structure of the variety. In this case, the *tangent cone* provides more precise information. Intuitively, the tangent space is too large when the rank of the Jacobian is too small, which happens, for example, when the linear approximation of the given function alone provides no information. The situation might therefore change if we consider higher-degree approximations of the function.

To this end, for any polynomial $f\in \mathbb{K}[\x_1,\ldots, \x_n]$, we define the *initial term* $\initial(f)$ of $f$ to be the homogeneous component of $f$ of smallest degree. Then, for any ideal $\mathfrak{a}$, we define its *initial ideal* $\initial(\mathfrak{a})$ to be the homogeneous ideal generated by the initial terms $\initial(f)$ of the elements of $\mathfrak{a}$.

::: Definition 13
For any affine variety $X\subseteq \mathbb{A}^n$, the algebraic variety defined by $\initial(I(X))$ is called the *tangent cone* of $X$ at the origin and is denoted by $TC_0 X$.
:::

More generally, one can define the tangent cone at an arbitrary point by writing $f$ as a polynomial in the $\x_i-x_i$ and making an analogous definition. It is called a cone because, as in [§Projective Varieties, ⁋Definition 12](/en/math/algebraic_varieties/projective_varieties#def12){: data-lid="nkvcs" }, it is the zero set of a homogeneous ideal.

Let us now see how this gives a finer classification of singular points.

::: Example 14
For the nodal curve $X = Z(\y^2 - \x^2(\x+1))$ in [Example 7](#ex7){: data-lid="tkpl9" }, the lowest degree term of $f$ is $\y^2 - \x^2 = (\y-\x)(\y+\x)$, so

$$TC_0 X = Z(\y-\x) \cup Z(\y+\x)$$

This shows precisely that the node splits in the directions of the two lines $\y = \x$ and $\y = -\x$.
:::

::: Example 15
For the curve $X = Z(\y^2 - \x^3)$ in [Example 7](#ex7){: data-lid="ympql" }, the lowest degree term of $f$ is $\y^2$, so

$$TC_0 X = Z(\y^2)$$

This is the line $\y = 0$ counted twice, and it shows that the cusp comes to a sharp point in the direction of the $\x$-axis. By comparison, the tangent space $T_0 X = \mathbb{K}^2$ is too large, since it contains all directions.
:::

In general, as [§Rational Maps, ⁋Example 12](/en/math/algebraic_varieties/rational_maps#ex12){: data-lid="7imq3" } suggests, the singularity of a nodal curve can be resolved by a blow-up. That is, after blowing up, the two branch lines $\y-\x$ and $\y+\x$ at the origin are separated by $\mathbb{P}^1$. A cusp, on the other hand, does not split into two branches near the origin, so even after the blow-up only a single point of $\mathbb{P}^1$ lies over the origin. In this sense, a cusp is generally regarded as a worse singularity than a node.

If we remove the origin from the node and the cusp, take their preimages under $\pi_1$, and draw the closures, we get the following picture.

{% diagram Math/Algebraic_Varieties/Tangent_Spaces_and_Smoothness-3.svg width="39.82em" alt="Blowups of the node and the cusp" %}

---

**References**

**[Har]** J. Harris, *Algebraic Geometry: A First Course*, Springer, 1992.  
**[Sha]** I. R. Shafarevich, *Basic Algebraic Geometry I: Varieties in Projective Space*, Springer, 2013.
