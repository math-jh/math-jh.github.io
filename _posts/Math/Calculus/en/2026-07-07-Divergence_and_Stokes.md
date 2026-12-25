---
title: "Divergence Theorem and Stokes' Theorem"
description: "We prove the divergence theorem and Stokes' theorem, which generalize Green's theorem to space. They relate the flux across a closed surface to the integral of the divergence, and the line integral along a boundary curve to the integral of the curl. We also see that irrotational vector fields on simply connected regions in three dimensions are conservative."
excerpt: "Divergence theorem, Stokes' theorem, irrotational fields, and conservative fields"

categories: [Math / Calculus]
permalink: /en/math/calculus/divergence_and_stokes
sidebar: 
    nav: "calculus-en"

date: 2026-07-07
weight: 20
translated_at: 2026-12-11T03:19:06+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T23:15:07+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
When introducing Green's theorem, we saw that it is the two-dimensional analogue of the fundamental theorem of calculus. The last step in calculus is to extend this to higher dimensions. The theorems again share the idea that an integral over the interior of a region is related to an integral over its boundary.

## The Divergence Theorem

We first prove the divergence theorem, which concerns integrals over a $3$-dimensional region enclosed by a $2$-dimensional boundary.

::: Theorem 1 (Divergence theorem)
Let $E$ be a solid in space bounded by a piecewise smooth closed surface $\partial E$, oriented outward. If $\mathbf{F}$ is a $C^1$ vector field on an open set containing $E$, then

$$\iint_{\partial E} \mathbf{F} \cdot d\mathbf{S}=\iiint_E \divergence \mathbf{F}\dd{V}$$
:::

::: Proof
Write $\mathbf{F}=(P, Q, R)$. It is enough to show, for the $z$-component, that

$$\iint_{\partial E} (0,0,R)\cdot d\mathbf{S}=\iiint_E \frac{\partial R}{\partial z}\dd{V}$$

since $P, Q$ are handled symmetrically and adding the three equations yields the theorem.

Suppose that $E$ is simple in all three coordinate directions, and in particular that in the $z$-direction it is given by

$$E=\{(x,y,z) \mid (x,y) \in D, \quad u_1(x,y) \leq z \leq u_2(x,y)\}$$

For the triple integral on the right-hand side, applying [§Multiple Integrals, ⁋Theorem 2](/en/math/calculus/multiple_integrals#thm2){: data-lid="sybwn" } to integrate with respect to $z$ first gives

$$\iiint_E \frac{\partial R}{\partial z}\dd{V}=\iint_D \bigl(R(x,y,u_2)-R(x,y,u_1)\bigr)\dd{A}$$

On the other hand, $\partial E$ consists of the top surface $z=u_2$, the bottom surface $z=u_1$, and the lateral surface. On the lateral surface, the outward normal is horizontal, so $(0,0,R)\cdot \mathbf{n}=0$ and it contributes nothing. On the top surface, the outward normal points upward and is $\mathbf{N}=(-u_{2x}, -u_{2y}, 1)$, so $(0,0,R)\cdot\mathbf{N}=R(x,y,u_2)$ and the flux is $+\iint_D R(x,y,u_2)\dd{A}$. The bottom surface is oriented downward and contributes $-\iint_D R(x,y,u_1)\dd{A}$. The sum of these equals the double integral above. For a general solid, we cut it into such pieces and add the results. The flux across each interior boundary surface appears twice, with opposite orientations, so these cancel and the theorem follows.
:::

The divergence theorem says that the amount flowing out through a closed surface equals the total of $\divergence \mathbf{F}$, the amount welling up inside. This turns the intuition of divergence as *outflow per unit volume* into a theorem. It is also useful in practice, since it lets us compute the flux across a closed surface as a volume integral instead of integrating over the surface directly.

::: Example 2 (Reducing flux to a volume integral)
In [§Surface Integrals and Flux, ⁋Example 6](/en/math/calculus/surface_integrals#ex6){: data-lid="1di1u" }, we computed the flux of $\mathbf{F}=(x,y,z)$ across the sphere of radius $R$ directly as a surface integral and obtained $4\pi R^3$. Since $\divergence \mathbf{F}=3$, [Theorem 1](#thm1){: data-lid="bogun" } gives the same value,

$$\iint_{\partial E} \mathbf{F}\cdot d\mathbf{S}=\iiint_E 3\dd{V}=3\cdot\frac{4}{3}\pi R^3=4\pi R^3$$
:::

## Stokes' Theorem

Stokes' theorem is almost the same as Green's theorem. It too is essentially a theorem about integrals over a $2$-dimensional region enclosed by a $1$-dimensional boundary, and it merely adapts Green's theorem to the case where the region of integration sits *curved* inside $3$-dimensional space.

{% diagram Math/Calculus/Divergence_and_Stokes-1.svg width="25.50em" alt="Normal and boundary orientations on a disk and a hemisphere" %}

::: Theorem 3 (Stokes)
Let $S$ be a piecewise smooth oriented surface whose boundary $\partial S$ is a piecewise smooth simple closed curve, oriented compatibly with $S$ (keeping the surface on the left). If $\mathbf{F}$ is $C^1$ on an open set containing $S$, then

$$\int_{\partial S} \mathbf{F} \cdot d\mathbf{r}=\iint_S \curl \mathbf{F} \cdot d\mathbf{S}$$
:::

::: Proof
It suffices to prove the theorem when $S$ is the upward-oriented graph $z=g(x,y)$ of a $C^2$ function $g$, since a general surface can be cut into such pieces and the integrals along the interior boundaries cancel when we add them up. We therefore consider only this case. On the boundary we have $z=g(x,y)$, so $\dd{z}=g_x\dd{x}+g_y\dd{y}$, and hence

$$\int_{\partial S} \mathbf{F}\cdot d\mathbf{r}=\int_{\partial D} P\dd{x}+Q\dd{y}+R\dd{z}=\int_{\partial D} (P+R g_x)\dd{x}+(Q+R g_y)\dd{y}$$

By [§Green's Theorem, ⁋Theorem 1](/en/math/calculus/greens_theorem#thm1){: data-lid="yxboh" } applied to the plane region $D$, this equals

$$\iint_D \bigl[\partial_x(Q+R g_y)-\partial_y(P+R g_x)\bigr]\dd{A}$$

We differentiate by the chain rule, bearing in mind that $P, Q, R$ are evaluated at $(x, y, g(x,y))$. The terms $R g_{xy}$ and $R g_{yx}$ cancel by [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="f0u7b" }, and the integrand simplifies to

$$(Q_x-P_y)+(Q_z-R_y)g_x+(R_x-P_z)g_y$$

Now the upward normal to the graph is $\mathbf{N}=(-g_x, -g_y, 1)$ and $\curl \mathbf{F}=(R_y-Q_z, P_z-R_x, Q_x-P_y)$, so $\curl \mathbf{F} \cdot \mathbf{N}$ is precisely this expression. Therefore, the double integral above is

$$\iint_D \curl \mathbf{F}\cdot \mathbf{N}\dd{A}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}$$
:::

As in the plane ([§Green's Theorem, ⁋Corollary 5](/en/math/calculus/greens_theorem#cor5){: data-lid="2h94c" }), the following holds.

::: Corollary 4
If a $C^1$ vector field $\mathbf{F}$ on a simply connected open region $D \subseteq \mathbb{R}^3$ is irrotational, then $\mathbf{F}$ is conservative.
:::

::: Proof
Since $D$ is simply connected, any closed curve $C$ in $D$ bounds a surface $S$ lying in $D$. By [Theorem 3](#thm3){: data-lid="1xzkf" },

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}=0$$

Since the integral over every closed curve is $0$, $\mathbf{F}$ is conservative by [§Line Integrals, ⁋Theorem 4](/en/math/calculus/line_integrals#thm4){: data-lid="r4tpr" }.
:::

::: Example 5
Let us compute the line integral of the vector field $\mathbf{F}=(-y, x, z)$ along the unit circle

$$C\colon \mathbf{r}(t)=(\cos t, \sin t, 0)$$

We have $\curl \mathbf{F}=(0, 0, 2)$. As a surface with boundary $C$, take the unit disk $S$ in the $xy$-plane with the upward normal $\mathbf{e}_3$. Then [Theorem 3](#thm3){: data-lid="g3x2e" } gives

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}=\iint_S 2\dd{A}=2\pi$$

If we instead compute the integral directly, without [Theorem 3](#thm3){: data-lid="55g6c" }, we have

$$\mathbf{F}(\mathbf{r}(t))\cdot \mathbf{r}'(t)=(-\sin t, \cos t, 0)\cdot(-\sin t, \cos t, 0)=1$$

so $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi} \dd{t}=2\pi$, in agreement with the above. One can also check that the value does not change if we use another surface with the same boundary, such as a hemisphere.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
