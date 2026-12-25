---
title: "Line Integrals"
description: "Defines scalar line integrals and vector line integrals (work) along curves. Shows the fundamental theorem of line integrals for conservative fields and equivalent conditions for path independence, and examines the angle field, which is irrotational but not conservative."
excerpt: "Scalar and vector line integrals, work, fundamental theorem, path independence, conservative fields"

categories: [Math / Calculus]
permalink: /en/math/calculus/line_integrals
sidebar: 
    nav: "calculus-en"

date: 2026-07-06
weight: 17
translated_at: 2026-12-10T19:18:45+00:00
translation_source: antigravity-gemini-3.8-flash-high
last_polished_at: 2026-12-12T15:15:06+00:00
translation_polish_source: antigravity-gemini-3.8-flash-high
---
We now turn to the integration of vector-valued functions. The first step is the line integral: we move along a curve in the space $\mathbb{R}^n$ where the vector field is defined and accumulate the forces contributed by the vectors at each point. Interestingly, if the vector field is conservative, this integral is *independent* of the path and depends only on the endpoints. This can be regarded as a higher-dimensional version of [§Fundamental Theorem of Calculus](/en/math/calculus/fundamental_theorem_of_calculus){: data-lid="rz832" }.

## Line Integrals

::: Definition 1
For a $C^1$ curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$, the *line integral* of a scalar field $f$ continuous on the curve is

$$\int_C f\dd{s}=\int_a^b f(\mathbf{r}(t))\lVert \mathbf{r}'(t)\rVert \dd{t}$$

where $\dd{s}=\lVert \mathbf{r}'(t)\rVert \dd{t}$ is the arc length element.
:::

By the substitution rule, a change of $C^1$ parametrization preserves the value of this integral, so it does not depend on how the curve is parametrized. In the special case $f \equiv 1$, the integral $\int_C \dd{s}$ gives the length of the curve. ([§Curves and Vector Functions, ⁋Definition 5](/en/math/calculus/vector_functions#def5){: data-lid="12a7g" })

To extend this to vector-valued functions, we must take the orientation of the curve into account, which leads to the following definition.

::: Definition 2
For a $C^1$ curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$, the *line integral* of a continuous vector field $\mathbf{F}$ on the curve is

$$\int_C \mathbf{F} \cdot d\mathbf{r}=\int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\dd{t}$$
:::

If $C$ is a *piecewise $C^1$* curve, that is, one formed by joining finitely many $C^1$ curves, we define both of these line integrals as the sum of the line integrals over the pieces.

If $\mathbf{F}$ represents a force, the integral above is the *work* done by that force on an object moving along $C$. Indeed, a force $\mathbf{F}$ acting over a displacement $\mathbf{d}$ does work $\mathbf{F}\cdot \mathbf{d}$, and the definition adds up this work along the entire curve. Unlike scalar line integrals, vector line integrals depend on the orientation of the curve: by the substitution rule, integrating along the same curve in the opposite direction reverses the sign.

If $\mathbf{r}$ is a continuously differentiable regular curve with unit tangent vector $\mathbf{T}=\mathbf{r}'/\lVert \mathbf{r}'\rVert$, one can check that

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_C (\mathbf{F}\cdot \mathbf{T})\dd{s}$$

In the plane, when $\mathbf{F}=(P, Q)$ and $\mathbf{r}(t)=(x(t), y(t))$, the notation

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_C P\dd{x}+Q\dd{y}$$

is also common. The symbol $\oint$ is sometimes used for an integral along a closed curve, but this is only a matter of notation, and we will not use it.

## Fundamental Theorem of Line Integrals

As announced above, our main theorem states that the line integral of a conservative vector field reduces to the difference between the values of a function at the endpoints.

::: Theorem 3 (Fundamental Theorem of Line Integrals)
If $f$ is $C^1$ and $C$ is a piecewise $C^1$ curve from $\mathbf{r}(a)=\mathbf{p}$ to $\mathbf{r}(b)=\mathbf{q}$, then

$$\int_C \nabla f \cdot d\mathbf{r}=f(\mathbf{q})-f(\mathbf{p})$$

In particular, the line integral of a conservative vector field depends only on the endpoints of the curve.
:::
::: Proof
First suppose $C$ is a $C^1$ curve. By [§Multivariable Functions and Partial Derivatives, ⁋Theorem 6](/en/math/calculus/partial_derivatives#thm6){: data-lid="vuire" }, we have $\frac{d}{\dd{t}} f(\mathbf{r}(t))=\nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t)$. Applying [§Fundamental Theorem of Calculus, ⁋Theorem 4](/en/math/calculus/fundamental_theorem_of_calculus#thm4){: data-lid="59ek9" } therefore yields

$$\int_C \nabla f \cdot d\mathbf{r}=\int_a^b \nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\dd{t}=\int_a^b \frac{d}{\dd{t}} f(\mathbf{r}(t))\dd{t}=f(\mathbf{r}(b))-f(\mathbf{r}(a))$$

In the general case, we apply this formula to each piece and add the results. The function values at the joining points cancel, and we obtain the same formula.
:::

[Theorem 3](#thm3){: data-lid="p22mi" } says that the line integral of a conservative vector field is independent of the path. Remarkably, the converse also holds.

::: Theorem 4
Let $\mathbf{F}$ be continuous on a connected open domain $D$. The following are equivalent.

1. $\mathbf{F}$ is conservative on $D$.
2. For every piecewise $C^1$ closed curve $C$ in $D$, $\int_C \mathbf{F} \cdot d\mathbf{r}=0$.
3. For every piecewise $C^1$ curve $C$ in $D$, $\int_C \mathbf{F}\cdot d\mathbf{r}$ depends only on the endpoints of $C$ and not on the path.
:::
::: Proof
We first show that the second and third statements are equivalent. Two distinct points on a closed curve divide it into two paths, and conversely, following one path and then another in reverse gives a closed curve. Since reversing a path changes the sign of the integral, the integral over the closed curve is $0$ exactly when the integrals along the two paths are equal.

The first statement implies the third by [Theorem 3](#thm3){: data-lid="pxo9x" }, so the key claim is that the third implies the first. For this we construct a potential function directly. Fix a base point $\mathbf{x}_0 \in D$. Since $D$ is a connected open domain, any $\mathbf{x}\in D$ can be joined to $\mathbf{x}_0$ by a piecewise $C^1$ curve in $D$. Define $f(\mathbf{x})$ to be the line integral of $\mathbf{F}$ along this curve; by the third condition, it does not depend on the choice of path. Since $D$ is open, for sufficiently small $h$ the line segment joining $\mathbf{x}$ and $\mathbf{x}+h\mathbf{e}_i$ lies in $D$. The difference quotient

$$\frac{f(\mathbf{x}+h \mathbf{e}_i)-f(\mathbf{x})}{h}$$

is then the integral along the line segment from $\mathbf{x}$ to $\mathbf{x}+h \mathbf{e}_i$, divided by $h$, so it converges to $F_i(\mathbf{x})$ as $h \rightarrow 0$. Hence $\partial f/\partial x_i=F_i$, that is, $\nabla f=\mathbf{F}$.
:::

Let us check this in an example.

::: Example 5 (Example of a conservative field)
Let us integrate $\mathbf{F}=(y, x)$ from $(0,0)$ to $(1,1)$ along the parabola $\mathbf{r}(t)=(t, t^2)$ ($0 \leq t \leq 1$). Since

$$\mathbf{F}(\mathbf{r}(t))=(t^2, t),\qquad \mathbf{r}'(t)=(1, 2t)$$

we have

$$\mathbf{F}\cdot \mathbf{r}'=t^2+2t^2=3t^2$$

and integrating gives

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^1 3t^2\dd{t}=1$$

Indeed, since $\mathbf{F}=\nabla(xy)$, [Theorem 3](#thm3){: data-lid="r0jnd" } gives the same value as the difference $1\cdot 1-0\cdot 0=1$ between the values of $xy$ at the two endpoints. The integral depends only on the endpoints. For instance, if we take $\mathbf{r}(t)=(t,t)$ ($0 \leq t \leq 1$), then

$$\mathbf{F}(\mathbf{r}(t))=(t,t),\qquad \mathbf{r}'(t)=(1,1)$$

so $\mathbf{F}\cdot \mathbf{r}'=2t$, and again

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^1 2t\dd{t}=1$$
:::

We saw in [§Vector Fields, ⁋Proposition 7](/en/math/calculus/vector_fields#prop7){: data-lid="7o9p2" } that a conservative field must be irrotational. By [Theorem 4](#thm4){: data-lid="oq6bx" }, on the other hand, a vector field is conservative if and only if its integral over every closed curve is $0$. So even an irrotational vector field fails to be conservative if its integral over a single closed curve is not $0$.

::: Example 6
Consider the vector field defined on the punctured plane $\mathbb{R}^2 \setminus \{0\}$ by

$$\mathbf{F}=\left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right)$$

Differentiating directly yields

$$\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}=\frac{y^2-x^2}{(x^2+y^2)^2}$$

so this vector field is irrotational. However, along the unit circle $\mathbf{r}(t)=(\cos t, \sin t)$ we have $\mathbf{F}(\mathbf{r}(t))=(-\sin t, \cos t)=\mathbf{r}'(t)$, so going around once gives

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi} (\sin^2 t+\cos^2 t)\dd{t}=2\pi \neq 0$$

By [Theorem 4](#thm4){: data-lid="hqwyz" }, $\mathbf{F}$ is not conservative on this region. The reason is that, although this vector field is locally the gradient of the polar angle $\theta=\arctan(y/x)$, the angle increases by $2\pi$ as we go around the origin, so it cannot be defined as a single-valued function.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
