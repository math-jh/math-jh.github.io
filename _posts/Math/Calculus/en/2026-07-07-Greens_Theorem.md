---
title: "Green's Theorem"
description: "On simple regions, we prove Green's theorem, which converts a line integral around the boundary of a planar region into a double integral. We also examine the area formula and the curl and divergence forms (the planar divergence theorem), and see that irrotational vector fields on simply connected regions are conservative."
excerpt: "Green's theorem, area formula, curl and divergence forms, simple connectivity, conservative fields"

categories: [Math / Calculus]
permalink: /en/math/calculus/greens_theorem
sidebar: 
    nav: "calculus-en"

date: 2026-07-07
weight: 18
translated_at: 2026-12-11T07:19:25+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-13T03:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
The shared spirit of the fundamental theorem of calculus and the fundamental theorem for line integrals is that what happens inside a region is expressed as an integral over its boundary. This can later be seen as the prototype of results such as the divergence theorem and Stokes' theorem, and Green's theorem, which we will examine in this post, can be regarded as the $2$-dimensional version of this spirit.

## Green's Theorem

First, among the two orientations of the boundary curve $\partial D$ of a plane region $D$, we define the *positive orientation* to be the one that keeps the region on the left, that is, going counterclockwise along the outer boundary. Then the following holds.

::: Theorem 1 (Green)
If $D$ is a plane region bounded by a piecewise smooth simple closed curve $C=\partial D$ and $P, Q$ are $C^1$ on an open set containing $D$, then when $C$ is given the positive orientation,

$$\int_C P\dd{x}+Q\dd{y}=\iint_D \left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\dd{A}$$
:::

::: Proof
We first show that when $D$ is a region that is simple with respect to $y$, namely

{% diagram Math/Calculus/Greens_Theorem-1.svg width="16.42em" alt="Positively oriented boundary of a y-simple region" %}

$$D=\{(x,y) \mid a \leq x \leq b, \quad g_1(x) \leq y \leq g_2(x)\}$$

the identity

$$\int_C P\dd{x}=-\iint_D \frac{\partial P}{\partial y}\dd{A}$$

holds.

For the double integral, integrating the inner integral first using the iterated integral formula in [§Multiple Integrals, §§Fubini's Theorem](/en/math/calculus/multiple_integrals#fubinis-theorem){: data-lid="6lxbz" } gives

$$\iint_D \frac{\partial P}{\partial y}\dd{A}=\int_a^b \bigl(P(x, g_2(x))-P(x, g_1(x))\bigr)\dd{x}$$

On the other hand, the horizontal direction of the boundary $C$ consists of the bottom curve $y=g_1(x)$, the top curve $y=g_2(x)$, and the vertical sides on both sides; on the vertical sides, $x$ is constant, so the integral is $0$. Therefore,

$$\int_C P\dd{x}=\int_a^b P(x, g_1(x))\dd{x}+\int_b^a P(x, g_2(x))\dd{x}=-\int_a^b \bigl(P(x,g_2)-P(x,g_1)\bigr)\dd{x}$$

and comparing the two equations yields

$$\int_C P\dd{x}=-\iint_D \frac{\partial P}{\partial y}\dd{A}$$

Symmetrically, if $D$ is a region that is simple with respect to $x$, then

$$\int_C Q\dd{y}=\iint_D \frac{\partial Q}{\partial x}\dd{A}$$

For a general region, cutting it into such pieces and summing causes the integrals along the interior boundaries to cancel as two integrals with opposite orientations, so the theorem holds.

{% diagram Math/Calculus/Greens_Theorem-2.svg width="12.26em" alt="Cancellation of interior boundaries in a region cut into two pieces" %}
:::

In particular, if we choose $P, Q$ so that the integrand of the double integral is $1$, we can compute the area of the region as a line integral over its boundary.

::: Corollary 2
The area of $D$ is given as a boundary integral by

$$\area(D)=\int_C x\dd{y}=-\int_C y\dd{x}=\frac{1}{2}\int_C (x\dd{y}-y\dd{x})$$
:::

::: Proof
Setting $(P, Q)=(0, x)$ in [Theorem 1](#thm1){: data-lid="9tuky" } gives $Q_x-P_y=1$, so

$$\int_C x\dd{y}=\iint_D 1\dd{A}=\area(D)$$

and setting $(P, Q)=(-y, 0)$ gives

$$\int_C -y\dd{x}=\area(D)$$

The third equation is the average of these two.
:::

::: Example 3 (Area of an ellipse)
For the ellipse $D=\{(x,y)\mid x^2/a^2+y^2/b^2\leq 1\}$ ($a, b>0$), let us parametrize its boundary $C$ with the positive orientation by $\mathbf{r}(t)=(a\cos t, b\sin t)$ ($0\leq t\leq 2\pi$). Then $\dd{x}=-a\sin t\dd{t}$ and $\dd{y}=b\cos t\dd{t}$, so

$$x\dd{y}-y\dd{x}=ab(\cos^2 t+\sin^2 t)\dd{t}=ab\dd{t}$$

and therefore, by [Corollary 2](#cor2){: data-lid="o4w6l" }, the area of the ellipse is

$$\area(D)=\frac{1}{2}\int_C (x\dd{y}-y\dd{x})=\frac{1}{2}\int_0^{2\pi} ab\dd{t}=ab\pi$$
:::

On the other hand, Green's theorem can be rewritten in two forms, each interpreting one of the two differential quantities of a plane vector field $\mathbf{F}=(P, Q)$ as a boundary integral. Here, just as in the case of curl, the divergence of a plane vector field is obtained by viewing $\mathbf{F}$ as the $z$-independent vector field $(P, Q, 0)$, giving $\divergence \mathbf{F}=\partial P/\partial x+\partial Q/\partial y$. ([§Vector Fields, ⁋Definition 4](/en/math/calculus/vector_fields#def4){: data-lid="3mz82" })

::: Proposition 4
If $D$ has a positively oriented boundary $C$ and $\mathbf{F}=(P, Q)$ is $C^1$, then for the unit tangent $\mathbf{T}$ and the outward unit normal $\mathbf{n}$, we have

$$\int_C \mathbf{F} \cdot \mathbf{T}\dd{s}=\iint_D \left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\dd{A}, \qquad \int_C \mathbf{F} \cdot \mathbf{n}\dd{s}=\iint_D \divergence \mathbf{F}\dd{A}$$
:::

::: Proof
The first identity follows because

$$\int_C \mathbf{F}\cdot \mathbf{T}\dd{s}=\int_C P\dd{x}+Q\dd{y}$$

is precisely the left-hand side of [Theorem 1](#thm1){: data-lid="mcima" }, and the integrand $Q_x-P_y$ on the right-hand side is the curl of a plane vector field ([§Vector Fields, ⁋Definition 4](/en/math/calculus/vector_fields#def4){: data-lid="yu4mu" }).

For the second identity, in an arc length parametrization of the boundary $C$ given by $\mathbf{r}(s)=(x(s), y(s))$, with unit tangent

$$\mathbf{T}=(x'(s), y'(s))$$

if we set $\mathbf{n}=(y'(s), -x'(s))$, then $\mathbf{T}\cdot\mathbf{n}=0$, $\lVert\mathbf{n}\rVert=\lVert\mathbf{T}\rVert=1$, and $\mathbf{T}\times\mathbf{e}_3=(y', -x', 0)$, so $\mathbf{n}$ is the unit normal pointing to the right of $\mathbf{T}$, that is, outward from the region. Hence $\mathbf{n}\dd{s}=(\dd{y}, -\dd{x})$, which gives

$$\int_C \mathbf{F}\cdot \mathbf{n}\dd{s}=\int_C P\dd{y}-Q\dd{x}$$

and applying [Theorem 1](#thm1){: data-lid="wt54t" } to $(-Q, P)$ shows that this equals

$$\iint_D (P_x+Q_y)\dd{A}=\iint_D \divergence \mathbf{F}\dd{A}$$

as desired.
:::

The first identity is identical to Green's theorem, and only the second is new, yet its intuitive meaning is also clear. That is, integrating the function $\mathbf{F}$ along the boundary in the *outward* direction is precisely what is captured by the divergence. Meanwhile, we already saw in [§Line Integrals, ⁋Example 6](/en/math/calculus/line_integrals#ex6){: data-lid="5glh2" } that if a region has a hole, a curl-free field may fail to be conservative; we can state this rigorously as follows.

A region is said to be *simply connected* if any closed curve in it can be continuously shrunk to a point without leaving the region; intuitively, we can think of it as a region with no holes. For instance, a disk is simply connected, whereas a disk with its center removed is not, since shrinking a circle around the center to a point requires passing through the missing center.

::: Corollary 5
If a $C^1$ vector field $\mathbf{F}=(P, Q)$ defined on a simply connected open region satisfies $\partial Q/\partial x=\partial P/\partial y$, then $\mathbf{F}$ is conservative.
:::

::: Proof
Since the region is simply connected, any simple closed curve $C$ in it encloses a region $D$ that lies entirely within the region. Now

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\iint_D (Q_x-P_y)\dd{A}=0$$

and since the integral over every closed curve is $0$, it follows from [§Line Integrals, ⁋Theorem 4](/en/math/calculus/line_integrals#thm4){: data-lid="4j2cz" } that $\mathbf{F}$ is conservative.
:::

::: Example 6 (Simple connectedness)
In [§Line Integrals, ⁋Example 6](/en/math/calculus/line_integrals#ex6){: data-lid="lmd1r" }, the vector field

$$\mathbf{F}=\frac{(-y, x)}{x^2+y^2}$$

is irrotational, yet its integral along the unit circle encircling the origin was $2\pi$. By [Corollary 5](#cor5){: data-lid="8s5z6" }, this is only possible if the region on which this vector field is defined is not simply connected, and indeed the domain $\mathbb{R}^2\setminus\{0\}$ is not simply connected. Moreover, since the integral of $\mathbf{F}$ over every closed curve not enclosing the origin is $0$, we can also confirm that the only issue is the origin, where the vector field is not defined.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
