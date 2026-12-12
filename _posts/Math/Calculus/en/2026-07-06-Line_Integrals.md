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
We now turn to the integration of vector-valued functions. The first step is the line integral, which moves along a curve in the space $\mathbb{R}^n$ where the vector field is defined, summing and accumulating the forces contributed by the vector at each point. Interestingly, if the vector field is conservative, this integral becomes *independent* of the path and depends only on the endpoints, which can be regarded as a higher-dimensional version of [§Fundamental Theorem of Calculus](/en/math/calculus/fundamental_theorem_of_calculus){: data-lid="rz832" }.

## Line Integrals

::: Definition 1
For a $C^1$ curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$, the *line integral* of a scalar field $f$ continuous on the curve is

$$\int_C f\dd{s}=\int_a^b f(\mathbf{r}(t))\lVert \mathbf{r}'(t)\rVert \dd{t}$$

where $\dd{s}=\lVert \mathbf{r}'(t)\rVert \dd{t}$ is the arc length element.
:::

The integral above does not depend on the parametrization of the curve, since its value is preserved by substitution under a change of $C^1$ parametrization. In the special case $f \equiv 1$, $\int_C \dd{s}$ gives the length of the curve ([§Curves and Vector Functions, ⁋Definition 5](/en/math/calculus/vector_functions#def5){: data-lid="12a7g" }).

Now, to extend this to the integration of vector-valued functions, we must take the orientation of the curve into account and define it as follows.

::: Definition 2
For a $C^1$ curve $\mathbf{r}\colon [a, b] \rightarrow \mathbb{R}^n$, the *line integral* of a continuous vector field $\mathbf{F}$ on the curve is

$$\int_C \mathbf{F} \cdot d\mathbf{r}=\int_a^b \mathbf{F}(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\dd{t}$$
:::

When a curve $C$ is formed by joining finitely many $C^1$ curves, that is, a *piecewise $C^1$* curve, we define the two line integrals above as the sum of the line integrals over each piece.

When $\mathbf{F}$ is a vector field representing a force, the integral above is the *work* done by that force on an object moving along the curve $C$. This is because the definition above sums along the entire curve the work at each instant when the force is $\mathbf{F}$ and the displacement is $\mathbf{d}$, namely $\mathbf{F}\cdot \mathbf{d}$. Unlike scalar line integrals, vector line integrals depend on the orientation of the curve, so integrating along the same curve in the opposite direction reverses the sign of the integral by substitution.

When $\mathbf{r}$ is a continuously differentiable regular curve, using the unit tangent vector $\mathbf{T}=\mathbf{r}'/\lVert \mathbf{r}'\rVert$, we can verify that

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_C (\mathbf{F}\cdot \mathbf{T})\dd{s}$$

holds. In particular, in the plane, when $\mathbf{F}=(P, Q)$ and $\mathbf{r}(t)=(x(t), y(t))$, the notation

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_C P\dd{x}+Q\dd{y}$$

is also commonly used. Moreover, $\oint$ is sometimes used to indicate an integral along a closed curve, but this is a matter of notation and we will not use it.

## Fundamental Theorem of Line Integrals

Our main theorem, as foreshadowed above, states that the line integral of a conservative vector field reduces to the difference of the function values at the endpoints.

::: Theorem 3 (Fundamental Theorem of Line Integrals)
If $f$ is $C^1$ and $C$ is a piecewise $C^1$ curve from $\mathbf{r}(a)=\mathbf{p}$ to $\mathbf{r}(b)=\mathbf{q}$, then

$$\int_C \nabla f \cdot d\mathbf{r}=f(\mathbf{q})-f(\mathbf{p})$$

In particular, the line integral of a conservative vector field depends only on its endpoints.
:::
::: Proof
First suppose $C$ is a $C^1$ curve. By [§Multivariable Functions and Partial Derivatives, ⁋Theorem 6](/en/math/calculus/partial_derivatives#thm6){: data-lid="vuire" }, we have $\frac{d}{\dd{t}} f(\mathbf{r}(t))=\nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t)$. Applying [§Fundamental Theorem of Calculus, ⁋Theorem 4](/en/math/calculus/fundamental_theorem_of_calculus#thm4){: data-lid="59ek9" } therefore yields

$$\int_C \nabla f \cdot d\mathbf{r}=\int_a^b \nabla f(\mathbf{r}(t)) \cdot \mathbf{r}'(t)\dd{t}=\int_a^b \frac{d}{\dd{t}} f(\mathbf{r}(t))\dd{t}=f(\mathbf{r}(b))-f(\mathbf{r}(a))$$

In the general case, if we apply this formula to each piece and sum them, the function values at the joining points cancel out, yielding the same result.
:::

[Theorem 3](#thm3){: data-lid="p22mi" } states that the line integral of a conservative vector field is independent of the path. Remarkably, the converse also holds.

::: Theorem 4
When $\mathbf{F}$ is continuous on a connected open domain $D$, the following are equivalent.

1. $\mathbf{F}$ is conservative on $D$.
2. Within $D$, every piecewise $C^1$ closed curve $C$ satisfies $\int_C \mathbf{F} \cdot d\mathbf{r}=0$.
3. For any piecewise $C^1$ curve $C$ in $D$, $\int_C \mathbf{F}\cdot d\mathbf{r}$ depends only on the endpoints of $C$ and is independent of the path.
:::
::: Proof
The equivalence between the third and second statements follows from the fact that choosing two distinct points on a closed curve divides it into two paths, and joining one path in reverse forms a closed curve. Since the integral along the oppositely oriented path is the negative of the original integral, the integral along a closed curve being $0$ is equivalent to the integrals along the two paths being equal.

That the first statement implies the third is [Theorem 3](#thm3){: data-lid="pxo9x" }, so the key claim is that the third statement implies the first. To do so, we must construct a potential function directly. Fix a base point $\mathbf{x}_0 \in D$. Since $D$ is a connected open domain, any $\mathbf{x}\in D$ can be joined to $\mathbf{x}_0$ by a curve in $D$ that is piecewise $C^1$; if we define $f(\mathbf{x})$ to be the line integral of $\mathbf{F}$ along this curve, then by the third condition this definition is independent of the choice of path. Now, since $D$ is an open set, for sufficiently small $h$ the line segment joining $\mathbf{x}$ and $\mathbf{x}+h\mathbf{e}_i$ lies in $D$. Then the difference quotient

$$\frac{f(\mathbf{x}+h \mathbf{e}_i)-f(\mathbf{x})}{h}$$

is the integral along the straight line segment from $\mathbf{x}$ to $\mathbf{x}+h \mathbf{e}_i$ divided by $h$, so as $h \rightarrow 0$ it converges to $F_i(\mathbf{x})$; hence $\partial f/\partial x_i=F_i$, that is, $\nabla f=\mathbf{F}$.
:::

For instance, let us check this in the following example.

::: Example 5 (Example of a conservative field)
Let us integrate $\mathbf{F}=(y, x)$ from $(0,0)$ to $(1,1)$ along the parabola $\mathbf{r}(t)=(t, t^2)$ ($0 \leq t \leq 1$). Since

$$\mathbf{F}(\mathbf{r}(t))=(t^2, t),\qquad \mathbf{r}'(t)=(1, 2t)$$

we have

$$\mathbf{F}\cdot \mathbf{r}'=t^2+2t^2=3t^2$$

and therefore integrating gives

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^1 3t^2\dd{t}=1$$

Indeed, since $\mathbf{F}=\nabla(xy)$, applying [Theorem 3](#thm3){: data-lid="r0jnd" } to compute the difference in the values of $xy$ at the two endpoints, $1\cdot 1-0\cdot 0=1$, recovers the calculation above. This depends only on the endpoints; for instance, if we take $\mathbf{r}(t)=(t,t)$ ($0 \leq t \leq 1$), then

$$\mathbf{F}(\mathbf{r}(t))=(t,t),\qquad \mathbf{r}'(t)=(1,1)$$

so $\mathbf{F}\cdot \mathbf{r}'=2t$, and we can verify that

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^1 2t\dd{t}=1$$
:::

On the other hand, we saw in [§Vector Fields, ⁋Proposition 7](/en/math/calculus/vector_fields#prop7){: data-lid="7o9p2" } that being irrotational is a necessary condition for a vector field to be conservative. Meanwhile, by [Theorem 4](#thm4){: data-lid="oq6bx" }, being conservative is equivalent to having integral $0$ over every closed curve; hence, even if a vector field is irrotational, it is not conservative if there is at least one closed curve over which its integral is not $0$.

::: Example 6
Consider the vector field defined on the punctured plane $\mathbb{R}^2 \setminus \{0\}$ by

$$\mathbf{F}=\left(\frac{-y}{x^2+y^2}, \frac{x}{x^2+y^2}\right)$$

Differentiating directly yields

$$\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}=\frac{y^2-x^2}{(x^2+y^2)^2}$$

so this vector field is irrotational. However, going once around the unit circle $\mathbf{r}(t)=(\cos t, \sin t)$, we have $\mathbf{F}(\mathbf{r}(t))=(-\sin t, \cos t)=\mathbf{r}'(t)$, so

$$\int_C \mathbf{F}\cdot d\mathbf{r}=\int_0^{2\pi} (\sin^2 t+\cos^2 t)\dd{t}=2\pi \neq 0$$

By [Theorem 4](#thm4){: data-lid="hqwyz" }, $\mathbf{F}$ is not conservative on this region. The reason is that although this vector field can be expressed locally as the gradient of the polar angle $\theta=\arctan(y/x)$, the angle increases by $2\pi$ when going around the origin and thus cannot be defined as a single-valued function.
:::

---

**References**

**[Ste]** J. Stewart, *Calculus*, 8th ed., Cengage Learning, 2016.  
**[Kim]** 김홍종, *미적분학 1·2*, 제3개정판, 서울대학교출판문화원, 2020.
