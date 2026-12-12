---
title: "Divergence Theorem and Stokes' Theorem"
description: "We prove the divergence theorem and Stokes' theorem, generalizing Green's theorem to space. We relate the flux across a closed surface to the divergence integral, connect the line integral along a boundary curve to the curl integral, and examine the conservativeness of irrotational vector fields on simply connected three-dimensional domains."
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
When introducing Green's theorem, we saw that it is the two-dimensional analogue of the fundamental theorem of calculus. The final part of calculus extends this to higher dimensions, and again the spirit they share is that an integral over the interior of a region is linked to an integral over its boundary.

## The Divergence Theorem

We first prove the divergence theorem. This is a theorem about integration where a $2$-dimensional boundary encloses a $3$-dimensional space.

::: Theorem 1 (Divergence theorem)
If $E$ is a solid in space bounded by a piecewise smooth closed surface $\partial E$, and $\mathbf{F}$, defined on an open set containing $E$, is a $C^1$ vector field, then when $\partial E$ is oriented outward, we have

$$\iint_{\partial E} \mathbf{F} \cdot d\mathbf{S}=\iiint_E \divergence \mathbf{F}\dd{V}$$
:::

::: Proof
Write $\mathbf{F}=(P, Q, R)$. If we show for the $z$-component that

$$\iint_{\partial E} (0,0,R)\cdot d\mathbf{S}=\iiint_E \frac{\partial R}{\partial z}\dd{V}$$

then $P, Q$ are handled symmetrically, and adding the three equations yields the theorem.

Suppose $E$ is a solid that is simple in all three coordinate directions, and in particular in the $z$-direction is given by

$$E=\{(x,y,z) \mid (x,y) \in D, \quad u_1(x,y) \leq z \leq u_2(x,y)\}$$

For the triple integral on the right-hand side, applying [§Multiple Integrals, ⁋Theorem 2](/en/math/calculus/multiple_integrals#thm2){: data-lid="sybwn" } to integrate with respect to $z$ first gives

$$\iiint_E \frac{\partial R}{\partial z}\dd{V}=\iint_D \bigl(R(x,y,u_2)-R(x,y,u_1)\bigr)\dd{A}$$

On the other hand, $\partial E$ consists of the top surface $z=u_2$, the bottom surface $z=u_1$, and the lateral surface. On the lateral surface, the outward normal is horizontal, so $(0,0,R)\cdot \mathbf{n}=0$ and it contributes nothing. On the top surface, the outward normal points upward as $\mathbf{N}=(-u_{2x}, -u_{2y}, 1)$, so $(0,0,R)\cdot\mathbf{N}=R(x,y,u_2)$ and the flux is $+\iint_D R(x,y,u_2)\dd{A}$, while the bottom surface is oriented downward and yields $-\iint_D R(x,y,u_1)\dd{A}$; their sum equals the double integral above. For a general solid, cutting it into such pieces and summing the results causes the fluxes across interior boundary surfaces to appear twice with opposite orientations and cancel, so the theorem holds.
:::

The divergence theorem means that the amount flowing out across a closed surface equals the total of the amount $\divergence \mathbf{F}$ welling up inside. This confirms as a theorem the intuition of divergence as *outflow per unit volume*. It is also practical in that it allows us to compute the flux across a closed surface by converting it into a volume integral rather than integrating over the surface directly.

::: Example 2 (Reducing flux to a volume integral)
In [§Surface Integrals and Flux, ⁋Example 6](/en/math/calculus/surface_integrals#ex6){: data-lid="1di1u" }, we directly evaluated a surface integral to find the flux across the sphere of radius $R$ for $\mathbf{F}=(x,y,z)$, obtaining $4\pi R^3$. By [Theorem 1](#thm1){: data-lid="bogun" }, since $\divergence \mathbf{F}=3$, we have

$$\iint_{\partial E} \mathbf{F}\cdot d\mathbf{S}=\iiint_E 3\dd{V}=3\cdot\frac{4}{3}\pi R^3=4\pi R^3$$

giving the same value.
:::

## Stokes' Theorem

Stokes' theorem is almost the same as Green's theorem: since it is in fact essentially a theorem about integration where a $1$-dimensional boundary encloses a $2$-dimensional region, it is merely a modification so that it works even when the domain of integration in Green's theorem sits *curved* inside $3$-dimensional space.

{% diagram Math/Calculus/Divergence_and_Stokes-1.svg width="25.50em" alt="Normal and boundary orientations on a disk and a hemisphere" %}

::: Theorem 3 (Stokes)
If $S$ is a piecewise smooth oriented surface whose boundary $\partial S$ is a piecewise smooth simple closed curve, and $\mathbf{F}$ is $C^1$ on an open set containing $S$, then when $\partial S$ is oriented compatibly with $S$ (keeping the surface on the left),

$$\int_{\partial S} \mathbf{F} \cdot d\mathbf{r}=\iint_S \curl \mathbf{F} \cdot d\mathbf{S}$$
:::

::: Proof
Once we show the case where $S$ is the upward-oriented graph of a $C^2$ function $g$, given by $z=g(x,y)$, for a general surface it suffices to decompose it into such pieces, sum them, and verify that the interior boundaries cancel. We therefore consider only this special case. First, since $z=g(x,y)$ on the boundary, we have $\dd{z}=g_x\dd{x}+g_y\dd{y}$, and hence

$$\int_{\partial S} \mathbf{F}\cdot d\mathbf{r}=\int_{\partial D} P\dd{x}+Q\dd{y}+R\dd{z}=\int_{\partial D} (P+R g_x)\dd{x}+(Q+R g_y)\dd{y}$$

and applying [§Green's Theorem, ⁋Theorem 1](/en/math/calculus/greens_theorem#thm1){: data-lid="yxboh" } to the planar region $D$, we see that this equals

$$\iint_D \bigl[\partial_x(Q+R g_y)-\partial_y(P+R g_x)\bigr]\dd{A}$$

If we differentiate by the chain rule, bearing in mind that $P, Q, R$ are evaluated at $(x, y, g(x,y))$, the terms $R g_{xy}$ and $R g_{yx}$ cancel by [§Multivariable Functions and Partial Derivatives, ⁋Theorem 7](/en/math/calculus/partial_derivatives#thm7){: data-lid="f0u7b" }, and using this to simplify yields the integrand

$$(Q_x-P_y)+(Q_z-R_y)g_x+(R_x-P_z)g_y$$

On the other hand, the upward normal to the graph is $\mathbf{N}=(-g_x, -g_y, 1)$ and $\curl \mathbf{F}=(R_y-Q_z, P_z-R_x, Q_x-P_y)$, so $\curl \mathbf{F} \cdot \mathbf{N}$ is precisely this expression. Therefore, the double integral above is

$$\iint_D \curl \mathbf{F}\cdot \mathbf{N}\dd{A}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}$$
:::

As with [§Green's Theorem, ⁋Corollary 5](/en/math/calculus/greens_theorem#cor5){: data-lid="2h94c" } in the plane, the following also holds.

::: Corollary 4
On a simply connected open region $D \subseteq \mathbb{R}^3$, if a $C^1$ vector field $\mathbf{F}$ is irrotational, then $\mathbf{F}$ is conservative.
:::

::: Proof
Since $D$ is simply connected, any closed curve in $D$, say $C$, can be filled in as the boundary of a surface in $D$, say $S$. By [Theorem 3](#thm3){: data-lid="1xzkf" },

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}=0$$

and since the integral over every closed curve is $0$, [§Line Integrals, ⁋Theorem 4](/en/math/calculus/line_integrals#thm4){: data-lid="r4tpr" } implies that $\mathbf{F}$ is conservative.
:::

::: Example 5
Let us compute the line integral of the vector field $\mathbf{F}=(-y, x, z)$ over the unit circle

$$C\colon \mathbf{r}(t)=(\cos t, \sin t, 0)$$

We have $\curl \mathbf{F}=(0, 0, 2)$, and if we choose as a surface with boundary $C$ the $xy$-plane unit disk $S$ with the upward normal $\mathbf{e}_3$, then [Theorem 3](#thm3){: data-lid="g3x2e" } gives

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\iint_S \curl \mathbf{F}\cdot d\mathbf{S}=\iint_S 2\dd{A}=2\pi$$

Even if we compute it directly without using [Theorem 3](#thm3){: data-lid="55g6c" }, we have

$$\mathbf{F}(\mathbf{r}(t))\cdot \mathbf{r}'(t)=(-\sin t, \cos t, 0)\cdot(-\sin t, \cos t, 0)=1$$

so the integral agrees, giving $\int_C\mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi} \dd{t}=2\pi$, and we can verify that the value of the integral does not change even if we choose another surface sharing the boundary, such as a hemisphere, to compute it.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
