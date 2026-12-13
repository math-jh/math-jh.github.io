---
title: "Surface Integrals and Flux"
description: "Introduces parametric surfaces described by two parameters and normal vectors given by the cross product of tangent vectors to define surface area and scalar surface integrals. Defines surface orientation and the flux of a vector field, and computes flux on a sphere."
excerpt: "Parametric surfaces, normal vectors, surface area, scalar surface integrals, and flux"

categories: [Math / Calculus]
permalink: /en/math/calculus/surface_integrals
sidebar: 
    nav: "calculus-en"

date: 2026-07-07
weight: 19
translated_at: 2026-12-11T11:18:11+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-13T07:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now add one more variable to line integrals to define integrals over surfaces.

## Parametrized Surfaces

::: Definition 1
On a planar region $D$, a $C^1$ map

$$\mathbf{r}\colon D \rightarrow \mathbb{R}^3;\qquad \mathbf{r}(u, v)=(x(u,v), y(u,v), z(u,v))$$

is called a *parametrized surface*.
:::

If we fix $u$ and vary only $v$, we trace out a curve on the surface whose tangent vector is $\mathbf{r}_v$; likewise, $\mathbf{r}_u$ is the tangent vector to a curve on the surface. The plane spanned by these two tangent vectors is the tangent plane, and $\mathbf{r}_u \times \mathbf{r}_v$, being perpendicular to it, gives the normal direction. That is, the partial derivative vectors $\mathbf{r}_u=\partial \mathbf{r}/\partial u$ and $\mathbf{r}_v=\partial \mathbf{r}/\partial v$ are tangent to the surface, and their cross product

$$\mathbf{N}=\mathbf{r}_u \times \mathbf{r}_v$$

is a normal vector to the surface. We call a parametrized surface *regular* if, on the interior of $D$, it is one-to-one and satisfies $\mathbf{N}(u,v) \neq \mathbf{0}$.

## Surface Area

When we subdivide the surface via small rectangles in the parameter domain as above, each patch is approximated by a small parallelogram in the tangent plane, or more concretely, the parallelogram spanned by $\mathbf{r}_u\Delta u$ and $\mathbf{r}_v\Delta v$. Since its area is $\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert\Delta u\Delta v$, summing these areas and taking the limit allows us to compute the area of the surface.

{% diagram Math/Calculus/Surface_Integrals-1.svg width="31.58em" alt="A small rectangle in the parameter domain, a patch on the surface, and a parallelogram in the tangent plane" %}

::: Definition 2
The *surface area* of a regular parametrized surface $\mathbf{r}\colon D \rightarrow \mathbb{R}^3$ is

$$\iint_D \lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$$

and we write the *area element* as $\dd{S}=\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$.
:::

In particular, if the surface is given as the graph of a $C^1$ function $z=g(x,y)$, we can parametrize it by $\mathbf{r}(x,y)=(x, y, g(x,y))$; then $\mathbf{r}_x=(1, 0, g_x)$ and $\mathbf{r}_y=(0, 1, g_y)$, so the upward normal vector is

$$\mathbf{N}=\mathbf{r}_x\times\mathbf{r}_y=(-g_x, -g_y, 1)$$

and the area element becomes $\dd{S}=\sqrt{1+g_x^2+g_y^2}\dd{x}\dd{y}$.

The area element $\dd{S}$ plays the same role as the Jacobian determinant in multiple integrals, and with the area element $\dd{S}$ defined in this way we can integrate scalar quantities distributed over a surface.

::: Definition 3
For a regular parametrized surface $\mathbf{r}\colon D \rightarrow \mathbb{R}^3$ with image $S=\mathbf{r}(D)$, the *surface integral* of a continuous scalar field $f$ on this image is

$$\iint_S f\dd{S}=\iint_D f(\mathbf{r}(u,v))\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert \dd{u}\dd{v}$$

:::

Just as line integrals are independent of the parametrization of the curve, surface integrals are also independent of the parametrization of the surface because we integrate against the area element. Indeed, if two regular parametrized surfaces $\mathbf{r}(u,v)$ and $\tilde{\mathbf{r}}(s,t)$ give the same image and are related by a $C^1$ change of variables $(u,v) \mapsto (s,t)$, then by the chain rule,

$$\mathbf{r}_u \times \mathbf{r}_v=\frac{\partial(s,t)}{\partial(u,v)}(\tilde{\mathbf{r}}_s \times \tilde{\mathbf{r}}_t)$$

so taking norms and applying [§Multiple Integrals, ⁋Theorem 4](/en/math/calculus/multiple_integrals#thm4){: data-lid="b0fw2" } shows that the double integrals produced by the two parametrizations are equal.

## Flux

On the other hand, we can also consider integrating a vector-valued function rather than a scalar function over a surface. As in the previous post, this requires specifying which side of the surface is the *outside*. For a surface, a continuous choice at each point of one of the two unit normals $\pm \mathbf{N}/\lVert \mathbf{N}\rVert$ is called an *orientation* of the surface.

::: Definition 4
Given a unit normal $\mathbf{n}$ orienting a surface $S$, the *flux* of a continuous vector field $\mathbf{F}$ on the surface is

$$\iint_S \mathbf{F} \cdot d\mathbf{S}=\iint_S \mathbf{F} \cdot \mathbf{n}\dd{S}=\iint_D \mathbf{F}(\mathbf{r}(u,v)) \cdot (\mathbf{r}_u \times \mathbf{r}_v)\dd{u}\dd{v}$$

where we assume that $\mathbf{n}=(\mathbf{r}_u \times \mathbf{r}_v)/\lVert \mathbf{r}_u \times \mathbf{r}_v\rVert$ agrees with the orientation of the surface.
:::

Flux is the amount flowing across a surface per unit time. For instance, if $\mathbf{F}$ is the velocity of a fluid, then $\iint_S \mathbf{F}\cdot d\mathbf{S}$ can be thought of as the amount of fluid passing through the surface. It is then intuitively obvious that only the normal component $\mathbf{F}\cdot \mathbf{n}$ contributes to the flow while the component tangent to the surface does not contribute to this quantity, and it is also easy to verify that reversing the orientation flips $\mathbf{n}$ and changes the sign of the flux.

Here are two examples of surface integrals.

::: Example 5 (Surface area of a sphere)
Let us parametrize a sphere of radius $R$ using spherical coordinates:

$$\mathbf{r}(\phi, \theta)=(R\sin\phi\cos\theta, R\sin\phi\sin\theta, R\cos\phi),\qquad 0 \leq \phi \leq \pi,\quad 0 \leq \theta \leq 2\pi$$

Computing the cross product of the tangent vectors gives the magnitude

$$\lVert \mathbf{r}_\phi \times \mathbf{r}_\theta\rVert=R^2\sin\phi$$

and hence the area of the surface is

$$\iint_S \dd{S}=\int_0^{2\pi} \int_0^\pi R^2\sin\phi \dd{\phi} \dd{\theta}=R^2 \cdot 2\pi \cdot 2=4\pi R^2$$

which is the familiar value.
:::

Next is an example of integrating a vector-valued function.

::: Example 6
Let us endow the sphere in [Example 5](#ex5){: data-lid="o78pm" } with the outward orientation. In this example, our goal is to find the flux of

$$\mathbf{F}(x,y,z)=(x,y,z)$$

Similarly, in the spherical parametrization, we have

$$\mathbf{r}_\phi \times \mathbf{r}_\theta=R(\sin\phi) \mathbf{r}$$

and since $\mathbf{F}(\mathbf{r})=\mathbf{r}$, we obtain

$$\mathbf{F}\cdot(\mathbf{r}_\phi\times \mathbf{r}_\theta)=\mathbf{r} \cdot R\sin\phi \mathbf{r}=R\sin\phi\lVert \mathbf{r}\rVert^2=R^3\sin\phi$$

Therefore,

$$\iint_S \mathbf{F}\cdot d\mathbf{S}=\int_0^{2\pi} \int_0^\pi R^3\sin\phi \dd{\phi} \dd{\theta}=4\pi R^3$$
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
